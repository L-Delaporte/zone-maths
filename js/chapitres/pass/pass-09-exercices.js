// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSanteB.js, js/complementsSanteC.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xa(ex, ...args) {
const q = this.makeMcq(...args);
if (ex === 'keep') q.keepMcq = true;
else if (ex) {
const v = this.numValue(`$${String(ex[0]).replace(/^(-?\d+)\/(\d+)$/, '\\frac{$1}{$2}').replace(',', '{,}')}$`);
const clash = v !== null && (q.options || []).some((o) => {
if (o === q.answer) return false;
const r = window.MathsGenUtils.texToInput(o);
const ov = r ? this.numValue(`$${r.input.replace(/^(-?\d+)\/(\d+)$/, '\\frac{$1}{$2}').replace(',', '{,}')}$`) : null;
return ov !== null && Math.abs(ov - v) < 1e-4;
});
if (!clash || ex[3]) {
q.exactAnswer = ex[0];
if (ex[1]) q.exactInstruction = ex[1];
if (ex[2] && ex[2].length) q.acceptedAnswers = ex[2];
if (ex[3]) q.exactAnswerType = ex[3];
}
}
return q;
},
_XQ: 'Saisir la valeur exacte (entier ou fraction irréductible).',
_XDROITE: 'Écrire l\'équation réduite sous la forme $y = mx + p$.',
_xeq(m, p) {
return `y=${this.polyPlain([m, p])}`;
},
_TA_lim(q, lhs) {
const w = (o) => (/^\$[^$]*\$$/.test(o) ? `$${lhs} = ${o.slice(1, -1).replace(/\\frac/g, '\\dfrac')}$` : o);
const opts = q.options.map(w);
q.options = opts;
q.choices = opts;
q.answer = w(q.answer);
q.correctIndex = opts.indexOf(q.answer);
return q;
},
gen_TA5(tier) {
const xq = this._lyX('TA5', tier, [2, 2, 3, 3][tier - 1]); if (xq) return xq;
const T = 'TA5';
if (tier === 1) {
if (Math.random() < 0.55) {
const p = this.randChoice([2, 3, 5]);
let e1; let e2; let e3; let k;
do { e1 = this.randInt(2, 5); e2 = this.randInt(1, 3); e3 = this.randInt(2, 5); k = e1 + e2 - e3; } while (k === 0 || e3 === e1 || e3 === e2 || p ** e3 > 300 || p ** e1 > 300);
const L = `\\ln(${p})`;
const A = `\\ln(${p ** e1}) + \\ln(${p ** e2}) - \\ln(${p ** e3})`;
return this._Tx(this.makeMcq(T, 1, 'Propriétés algébriques du logarithme',
'Utiliser $\\ln(ab) = \\ln(a) + \\ln(b)$ et $\\ln(a^n) = n\\ln(a)$',
`Écrire $A = ${A}$ sous la forme $k\\ln(${p})$.`,
`$A = ${this.coefStr(k, L)}$`,
[`$A = ${this.coefStr(e1 + e2 + e3, L)}$`, `$A = ${this.coefStr(e1 * e2 - e3 || 7, L)}$`, `$A = ${this.coefStr(k + 1, L)}$`, `$A = ${this.coefStr(-k, L)}$`],
`Écris chaque nombre comme une puissance de $${p}$.`,
[e1, e2, e3].filter((e) => e > 1).map((e) => `$${p ** e} = ${p}^{${e}}$`).join(', ') + '.',
`$A = ${e1}\\ln(${p}) + ${e2}\\ln(${p}) - ${e3}\\ln(${p}) = ${this.coefStr(k, L)}$.`.replace(/(^|[^0-9])1\\ln/g, '$1\\ln')
), k, 'Saisir l\'entier $k$.');
}
const a = this.randInt(2, 6);
const k = this.randChoice([2, 3]);
const m = this.randNonZero(-5, 5);
const val = a ** k - m;
return this.makeMcq(T, 1, 'Logarithme et exponentielle',
'Utiliser $e^{\\ln(a)} = a$ et $\\ln(e^{b}) = b$',
`Calculer $B = e^{${k}\\ln(${a})} - \\ln(${this.pow('e', m)})$.`,
`$B = ${val}$`,
[`$B = ${k * a - m}$`, `$B = ${a ** k + m}$`, `$B = ${k * a + m}$`, `$B = ${a - m}$`],
`$${k}\\ln(${a}) = \\ln(${a}^{${k}})$.`,
`$e^{\\ln(x)} = x$ pour $x > 0$ et $\\ln(e^{y}) = y$.`,
`$e^{${k}\\ln(${a})} = e^{\\ln(${a ** k})} = ${a ** k}$ et $\\ln(${this.pow('e', m)}) = ${m}$, donc $B = ${a ** k} ${this.formatSign(-m)} = ${val}$.`
);
}
if (tier === 2) {
const r2 = Math.random();
if (r2 < 0.34) {
const a = this.randInt(2, 5); const k = this.randChoice([2, 3]); const b = this.randInt(2, 7);
const plus = Math.random() < 0.5;
if ((!plus && b === a) || (a === 2 && k === 2)) return this.gen_TA5(2);
const num = plus ? a ** k * b : a ** k; const den = plus ? 1 : b;
const sol = this.frac(num, den);
const ds = [this.frac(k * a + (plus ? b : -b), 1), this.frac(plus ? a ** k + b : a ** k - b, 1), this.frac(plus ? k * a * b : k * a, plus ? 1 : b), this.frac(plus ? a * b : a, plus ? 1 : b)]
.filter((d) => d !== sol && !/^-|^0$/.test(d));
return this.makeMcq(T, 2, 'Équation $\\ln(x) = \\ln(c)$',
'Regrouper des logarithmes puis utiliser $\\ln(x) = \\ln(c) \\iff x = c$',
`Résoudre dans $]0 ; +\\infty[$ l'équation $\\ln(x) = ${k}\\ln(${a}) ${plus ? '+' : '-'} \\ln(${b})$.`,
`$x = ${sol}$`,
ds.map((d) => `$x = ${d}$`),
`Écris le membre de droite comme un seul logarithme : $${k}\\ln(${a}) = \\ln(${a}^{${k}})$.`,
plus ? '$\\ln(a) + \\ln(b) = \\ln(ab)$.' : '$\\ln(a) - \\ln(b) = \\ln\\left(\\frac{a}{b}\\right)$.',
`$${k}\\ln(${a}) ${plus ? '+' : '-'} \\ln(${b}) = \\ln(${a ** k}) ${plus ? '+' : '-'} \\ln(${b}) = ${plus ? `\\ln(${a ** k} \\times ${b}) = ` : this.gcd(a ** k, b) === 1 ? '' : `\\ln(${a ** k} \\div ${b}) = `}\\ln\\left(${sol}\\right)$. Comme $\\ln$ est strictement croissante sur $]0 ; +\\infty[$, l'équation équivaut à $x = ${sol}$, qui est bien strictement positif.`
);
}
if (r2 < 0.67) {
const x0 = this.randInt(-3, 5);
const [a, c] = this.pickDistinct([1, 2, 3, 4, 5], 2);
const valid = Math.random() < 0.75;
const v = valid ? this.randInt(1, 9) : -this.randInt(1, 6);
const b = v - a * x0;
const d = v - c * x0;
const ans = valid ? `$S = \\{${x0}\\}$` : '$S = \\emptyset$';
return this._Tx(this.makeMcq(T, 2, 'Équation avec logarithmes',
'Résoudre $\\ln(u) = \\ln(v)$ en tenant compte du domaine',
`Résoudre dans $\\mathbb{R}$ l'équation $\\ln(${this.poly([[a, 'x'], [b, '']])}) = \\ln(${this.poly([[c, 'x'], [d, '']])})$.`,
ans,
[valid ? '$S = \\emptyset$' : `$S = \\{${x0}\\}$`, `$S = \\{${-x0 === x0 ? x0 + 1 : -x0}\\}$`, `$S = \\{${v}\\}$`, `$S = \\{${x0 + 1}\\}$`],
'Les deux logarithmes doivent être définis : les expressions doivent être strictement positives.',
'$\\ln$ est strictement croissante, donc $\\ln(u) = \\ln(v) \\iff u = v$ (avec $u > 0$).',
`$${this.poly([[a, 'x'], [b, '']])} = ${this.poly([[c, 'x'], [d, '']])} \\iff x = ${x0}$. Pour $x = ${x0}$, les deux expressions valent $${v}$${valid ? ', strictement positif : la solution convient. $S = \\{' + x0 + '\\}$.' : ' : elles ne sont pas strictement positives, donc la valeur est exclue. $S = \\emptyset$.'}`
), valid ? x0 : 'aucune', 'Saisir la solution, ou « aucune » si l\'équation n\'a pas de solution.');
}
const a = this.randInt(1, 6); const r = this.randInt(1, 6); const b = r * (r + a);
return this._Tx(this.makeMcq(T, 2, 'Équation avec logarithmes',
'Résoudre $\\ln(u) + \\ln(v) = \\ln(w)$ sans oublier le domaine',
`Résoudre dans $]0 ; +\\infty[$ l'équation $\\ln(x) + \\ln(x + ${a}) = \\ln(${b})$.`,
`$S = \\{${r}\\}$`,
[`$S = \\{${-r - a} ; ${r}\\}$`, `$S = \\{${-r - a}\\}$`, '$S = \\emptyset$', `$S = \\{${b}\\}$`],
'Sur $]0 ; +\\infty[$, $\\ln(x) + \\ln(x + ' + a + ') = \\ln(x(x + ' + a + '))$.',
`Résous $x^2 + ${this.coefStr(a, 'x')} - ${b} = 0$ puis vérifie le domaine.`,
`L'équation équivaut à $x(x + ${a}) = ${b}$, soit $(x - ${r})(x + ${r + a}) = 0$. Seule $x = ${r} > 0$ convient : $S = \\{${r}\\}$.`
), r, 'Saisir la solution, ou « aucune » si l\'équation n\'a pas de solution.');
}
if (tier === 3) {
const f = this.randInt(1, 3);
if (f === 1) {
const a = this.randInt(1, 5); const b = this.randInt(1, 9);
const u = this.poly([[a, 'x^2'], [b, '']]);
return this._Tx(this.makeMcq(T, 3, 'Dérivée de $\\ln(u)$',
'Appliquer $(\\ln u)\' = \\frac{u\'}{u}$',
`Soit $f(x) = \\ln(${u})$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
`$f'(x) = \\frac{${this.coefStr(2 * a, 'x')}}{${u}}$`,
[`$f'(x) = \\frac{1}{${u}}$`, `$f'(x) = \\frac{${this.coefStr(a, 'x')}}{${u}}$`, `$f'(x) = \\ln(${this.coefStr(2 * a, 'x')})$`, `$f'(x) = \\frac{${u}}{${this.coefStr(2 * a, 'x')}}$`],
'Pour $u > 0$ dérivable, $(\\ln u)\' = \\frac{u\'}{u}$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${this.coefStr(2 * a, 'x')}$.`,
`$f'(x) = \\frac{u'(x)}{u(x)} = \\frac{${this.coefStr(2 * a, 'x')}}{${u}}$.`
), 2 * a, `On écrit $f'(x) = \\frac{kx}{${u}}$ : saisir $k$.`);
}
if (f === 2) {
const a = this.randNonZero(-4, 4); const b = this.randNonZero(-6, 6);
const lin = this.poly([[a, 'x'], [b, '']]);
const ans = `${this.coefStr(a, '\\ln(x)')} + \\frac{${lin}}{x}`;
return this._Tx(this.makeMcq(T, 3, 'Dérivée d\'un produit avec $\\ln$',
'Appliquer $(uv)\' = u\'v + uv\'$',
`Soit $f(x) = (${lin})\\ln(x)$ sur $]0 ; +\\infty[$. Déterminer $f'(x)$.`,
`$f'(x) = ${ans}$`,
[`$f'(x) = \\frac{${a}}{x}$`, `$f'(x) = ${this.coefStr(a, '\\ln(x)')}$`, `$f'(x) = ${this.coefStr(a, '\\ln(x)')} + \\frac{1}{x}$`, `$f'(x) = \\frac{${lin}}{x}$`],
'Produit : $(uv)\' = u\'v + uv\'$.',
`$u(x) = ${lin}$, $v(x) = \\ln(x)$.`,
`$f'(x) = ${a} \\times \\ln(x) + (${lin}) \\times \\frac{1}{x} = ${ans}$.`
), [a, a, b], 'On écrit $f\'(x) = \\alpha\\ln(x) + \\beta + \\frac{\\gamma}{x}$ : saisir (α ; β ; γ).');
}
if (Math.random() < 0.85) {
const p = this.randNonZero(-6, 6); let c = this.randNonZero(-9, 9); if (c === p) c = -c;
const u = this.poly([[p, '\\ln(x)'], [c, '']]); const nm = this.poly([[p - c, ''], [-p, '\\ln(x)']]);
const F = (n) => `$f'(x) = \\frac{${n}}{x^2}$`; const px = this.coefStr(p, '\\ln(x)'); const du = `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{x}`;
return this._Tx(this.makeMcq(T, 3, 'Dérivée d\'un quotient avec $\\ln$',
'Appliquer $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$',
`Soit $f(x) = \\frac{${u}}{x}$ sur $]0 ; +\\infty[$. Déterminer $f'(x)$.`,
F(nm),
[F(this.poly([[p + c, ''], [-p, '\\ln(x)']])), F(this.poly([[p + c, ''], [p, '\\ln(x)']])), F(this.poly([[p, '\\ln(x)'], [c - p, '']]))],
'Quotient : $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$.',
`$u(x) = ${u}$, $u'(x) = ${du}$, $v(x) = x$ et $v'(x) = 1$.`,
`$u'(x)v(x) = ${du} \\times x = ${p}$ et $u(x)v'(x) = ${u}$. Donc $f'(x) = \\frac{${p} - (${px} ${this.formatSign(c)})}{x^2} = \\frac{${nm}}{x^2}$.`
), [p - c, -p], 'On écrit $f\'(x) = \\frac{\\alpha + \\beta\\ln(x)}{x^2}$ : saisir (α ; β).');
}
const a = this.randInt(1, 6);
const num = this.poly([[a, ''], [-a, '\\ln(x)']]);
return this._Tx(this.makeMcq(T, 3, 'Dérivée d\'un quotient avec $\\ln$',
'Appliquer $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$',
`Soit $f(x) = \\frac{${this.coefStr(a, '\\ln(x)')}}{x}$ sur $]0 ; +\\infty[$. Déterminer $f'(x)$.`,
`$f'(x) = \\frac{${num}}{x^2}`.concat('$'),
[`$f'(x) = \\frac{${a}}{x^2}$`, `$f'(x) = \\frac{${this.poly([[a, ''], [a, '\\ln(x)']])}}{x^2}$`, `$f'(x) = \\frac{${this.poly([[a, '\\ln(x)'], [-a, '']])}}{x^2}$`, `$f'(x) = \\frac{${a}}{x}$`],
'Quotient : $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$.',
`$u(x) = ${this.coefStr(a, '\\ln(x)')}$, $u'(x) = \\frac{${a}}{x}$, $v(x) = x$.`,
`$f'(x) = \\frac{\\frac{${a}}{x} \\times x - ${this.coefStr(a, '\\ln(x)')}}{x^2} = \\frac{${num}}{x^2}$.`
), [a, -a], 'On écrit $f\'(x) = \\frac{\\alpha + \\beta\\ln(x)}{x^2}$ : saisir (α ; β).');
}
const f = this.randInt(1, 3);
if (f === 1) {
let Q; let S; let lim;
do {
const q0 = this.randChoice([0.5, 0.6, 0.7, 0.75, 0.8, 0.85, 0.9, 0.92, 0.95, 0.98]); const s0 = this.randChoice([0.1, 0.05, 0.02, 0.01, 0.005, 0.001]);
Q = [this.dec(q0, 3), q0]; S = [this.dec(s0, 3), s0]; lim = Math.log(s0) / Math.log(q0);
} while (Math.abs(lim - Math.round(lim)) < 0.02);
const n = Math.ceil(lim); const pc = this.dec(Q[1] * 100, 1);
const cadre = this.randChoice(['', '', ...(Q[1] < 0.88 ? [`Une vitre teintée laisse passer $${pc}\\,\\%$ de la lumière. On superpose $n$ vitres identiques : la proportion de lumière transmise est $(${Q[0]})^n$. `, `À chaque rebond, une balle remonte à $${pc}\\,\\%$ de la hauteur précédente. Après $n$ rebonds, la hauteur a été multipliée par $(${Q[0]})^n$. `] : [`Un composant fonctionne avec la probabilité $${Q[0]}$. La probabilité que $n$ composants indépendants fonctionnent tous est $(${Q[0]})^n$. `])]);
return this.makeMcq(T, 4, 'Seuil et logarithme',
'Résoudre une inéquation $q^n < s$ avec le logarithme',
`${cadre}Déterminer le plus petit entier naturel $n$ tel que $(${Q[0]})^n < ${S[0]}$.`,
`$n = ${n}$`,
[`$n = ${n - 1}$`, `$n = ${n + 1}$`, `$n = ${n + 2}$`, `$n = ${Math.max(1, Math.round(n / 2))}$`],
'Applique $\\ln$, strictement croissante, aux deux membres.',
`Attention : $\\ln(${Q[0]}) < 0$, le sens de l'inégalité change quand on divise.`,
`$(${Q[0]})^n < ${S[0]} \\iff n\\ln(${Q[0]}) < \\ln(${S[0]}) \\iff n > \\frac{\\ln(${S[0]})}{\\ln(${Q[0]})} \\approx ${this.dec(Math.log(S[1]) / Math.log(Q[1]), 2)}$. Le plus petit entier est $n = ${n}$.`
);
}
if (f === 2 && Math.random() < 0.8) {
let t; let q; let C; let but; let x;
do {
t = this.randChoice([1.5, 1.8, 2, 2.2, 2.4, 2.5, 3, 3.5, 4]); q = 1 + t / 100;
C = this.randInt(5, 40) * 200; but = Math.ceil(C * this.randInt(115, 180) / 50000) * 500; x = Math.log(but / C) / Math.log(q);
} while (Math.abs(x - Math.round(x)) < 0.03);
const n = Math.ceil(x);
const N = (v) => String(v).replace(/(\d)(?=(\d{3})+$)/g, '$1\\,'); const eg = Math.abs(but / C * 1e4 - Math.round(but / C * 1e4)) < 1e-6 ? '=' : '\\approx'; const qf = this.frac(but, C);
return this._Tx(this.makeMcq(T, 4, 'Placement à intérêts composés',
'Déterminer un seuil avec le logarithme',
`${this.randChoice(['Léa', 'Karim', 'Inès', 'Hugo'])} place $${N(C)}$ € à intérêts composés, au taux annuel de $${this.dec(t)}\\,\\%$, et ne retire rien. Au bout de combien d'années (nombre entier minimal) la somme disponible atteindra-t-elle au moins $${N(but)}$ € ?`,
`$${n}$ ans`,
[`$${n - 1}$ ans`, `$${n + 1}$ ans`, `$${Math.ceil(100 * (but / C - 1) / t - 1e-9)}$ ans`, `$${n + 3}$ ans`].filter((x) => x !== `$${n}$ ans`),
`Au bout de $n$ années, la somme en euros est $${N(C)} \\times ${this.dec(q, 3)}^n$.`,
'Isole la puissance, puis applique $\\ln$ aux deux membres.',
`On cherche le plus petit entier $n$ tel que $${N(C)} \\times ${this.dec(q, 3)}^n \\ge ${N(but)}$, c'est-à-dire $${this.dec(q, 3)}^n \\ge ${qf}$${/frac/.test(qf) ? `, avec $${qf} ${eg} ${this.dec(but / C, 4)}$` : ''}. Comme $\\ln$ est strictement croissante et $\\ln(${this.dec(q, 3)}) > 0$, cela équivaut à $n \\ge \\frac{\\ln\\left(${qf}\\right)}{\\ln(${this.dec(q, 3)})}$. Ce quotient vaut environ $${this.dec(Math.log(but / C) / Math.log(q), 2)}$. Il faut donc $${n}$ ans.`
), n, 'Saisir un nombre entier d\'années.');
}
if (f === 2) {
const t = this.randChoice([2, 3, 4, 5, 6, 8]); const k = t === 2 ? 3 : this.randChoice([2, 3]);
const q = 1 + t / 100;
let n = 0; while (q ** n < k) n++;
return this._Tx(this.makeMcq(T, 4, 'Placement à intérêts composés',
'Déterminer un seuil avec le logarithme',
`Un capital est placé à intérêts composés au taux annuel de $${t}\\,\\%$. Au bout de combien d'années (nombre entier minimal) aura-t-il au moins été multiplié par $${k}$ ?`,
`$${n}$ ans`,
[`$${n - 1}$ ans`, `$${n + 1}$ ans`, `$${Math.ceil(100 * (k - 1) / t)}$ ans`, `$${Math.ceil(n / 2)}$ ans`].filter((x) => x !== `$${n}$ ans`),
`Le capital est multiplié par $${this.dec(q)}$ chaque année.`,
`Résous $${this.dec(q)}^n \\ge ${k}$ avec le logarithme.`,
`$${this.dec(q)}^n \\ge ${k} \\iff n \\ge \\frac{\\ln(${k})}{\\ln(${this.dec(q)})} \\approx ${this.dec(Math.log(k) / Math.log(q), 2)}$. Il faut donc $${n}$ ans.`
), n, 'Saisir un nombre entier d\'années.');
}
const g = this.randInt(1, 4);
const a = this.randInt(1, 5); const b = this.randInt(1, 5); const p = this.randInt(1, 3);
let expr; let to; let ans; let sol;
if (g === 1) { expr = `\\left(${b} + \\frac{${this.coefStr(a, '\\ln(x)')}}{${this.pow('x', p)}}\\right)`; to = '+\\infty'; ans = `$${b}$`; sol = `Par croissances comparées, $\\lim\\limits_{x \\to +\\infty} \\frac{\\ln(x)}{${this.pow('x', p)}} = 0$. Il reste $${b}$.`; }
else if (g === 2) { const m = Math.random() < 0.5; const ax = this.coefStr(a, 'x'); const bl = this.coefStr(b, '\\ln(x)'); const bq = this.coefStr(b, '\\frac{\\ln(x)}{x}'); expr = m ? `${bl} - ${ax}` : `${ax} - ${bl}`; to = '+\\infty'; ans = m ? '$-\\infty$' : '$+\\infty$'; sol = `On factorise : $x\\left(${m ? `${bq} - ${a}` : `${a} - ${bq}`}\\right)$ ; comme $\\frac{\\ln(x)}{x} \\to 0$, la parenthèse tend vers $${m ? -a : a}$, donc la limite est ${ans}.`; }
else if (g === 3) { expr = `\\left(${b} - ${this.coefStr(a, this.pow('x', p))}\\ln(x)\\right)`; to = '0^{+}'; ans = `$${b}$`; sol = `Par croissances comparées, $\\lim\\limits_{x \\to 0^{+}} ${this.pow('x', p)}\\ln(x) = 0$. Il reste $${b}$.`; }
else { expr = `x\\ln\\left(1 + \\frac{${a}}{x}\\right)`; to = '+\\infty'; ans = `$${a}$`; sol = `Avec $h = \\frac{${a}}{x} \\to 0$ : $x\\ln(1 + h) = ${a} \\times \\frac{\\ln(1 + h)}{h} \\to ${a} \\times 1 = ${a}$.`; }
return this._TA_lim(this._xa(g !== 2 && Math.random() < 0.35 ? 'keep' : null, T, 4, 'Croissances comparées',
'Lever une indétermination avec les croissances comparées',
`Déterminer $\\ell = \\lim_{x \\to ${to}} ${g === 2 ? '(' + expr + ')' : expr}$.`,
ans,
['$0$', '$+\\infty$', '$-\\infty$', '$1$', `$${a + 1}$`].filter((x) => x !== ans),
g === 4 ? 'Quand $x$ tend vers $+\\infty$, vers quoi tend le logarithme écrit ici ? Et l\'autre facteur ?' : 'Les puissances de $x$ l\'emportent sur le logarithme.',
g === 4 ? 'Pense à $\\lim_{h \\to 0} \\frac{\\ln(1 + h)}{h} = 1$.' : g === 2 ? 'C\'est une forme indéterminée : factorise par $x$.' : 'Cherche la limite de chaque terme : l\'un d\'eux relève des croissances comparées.',
sol
), '\\ell');
},
_TA8_k(c, e) { return c === 1 ? e : c === -1 ? `-${e}` : `${c}${e}`; },
_TA8_fr(c, num, den) { return `${c < 0 ? '-' : ''}\\frac{${num}}{${den}}`; },
gen_TA8(tier) {
const xq = this._lyX('TA8', tier, 3); if (xq) return xq;
const T = 'TA8';
const L = (a, b) => this.poly([[a, 'x'], [b, '']]);
const Q = (a, p, q) => this.poly([[a, 'x^2'], [p, 'x'], [q, '']]);
const K = (c, e) => this._TA8_k(c, e);
const F = (s) => `$f'(x) = ${s}$`;
const F2 = (s) => `$f''(x) = ${s}$`;
const ex = (arg) => `e^{${arg}}`;
if (tier === 1) {
const fam = this.randInt(0, 4);
const a = this.randNonZero(-5, 5); const b = this.randNonZero(-7, 7);
const u = L(a, b);
if (fam === 0) {
const n = this.randInt(2, 5);
const P = (e) => this.pow(`(${u})`, e);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $(ax + b)^n$', 'Dériver $x \\mapsto g(ax + b)$',
`Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(K(n * a, P(n - 1))),
[F(K(n, P(n - 1))), F(K(n * a, P(n))), F(K(a, P(n - 1))), F(K((n - 1) * a, P(n - 1))), F(K(n * a * a, P(n - 1)))],
'Utilise $(u^n)\' = n u\' u^{n-1}$ avec $u(x) = ax + b$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${a}$.`,
`$f'(x) = ${n} \\times ${this.paren(a)} \\times ${P(n - 1)} = ${K(n * a, P(n - 1))}$.`),
[n * a, n - 1], `On écrit $f'(x) = k(${u})^{m}$ : saisir (k ; m).`);
}
if (fam === 1) {
const c = this.randChoice([1, 1, 2, 3, -2]);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $e^{ax + b}$', 'Dériver $x \\mapsto e^{u(x)}$',
`Soit $f(x) = ${K(c, ex(u))}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(K(c * a, ex(u))),
[F(K(c, ex(u))), F(K(c * b, ex(u))), F(`${K(c, `(${u})`)}${ex(L(a, b - 1))}`), F(K(c * a, ex(L(a, b - 1)))), F(K(c * a, ex('x')))],
'Utilise $(e^u)\' = u\' e^u$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${a}$.`,
`$f'(x) = ${c === 1 ? '' : `${this.paren(c)} \\times `}${this.paren(a)} \\times ${ex(u)} = ${K(c * a, ex(u))}$.`),
c * a, `On écrit $f'(x) = k${ex(u)}$ : saisir $k$.`);
}
if (fam === 2) {
const sq = `\\sqrt{${u}}`;
const ans = a % 2 === 0 ? this._TA8_fr(a, Math.abs(a / 2), sq) : this._TA8_fr(a, Math.abs(a), `2${sq}`);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $\\sqrt{ax + b}$', 'Dériver $x \\mapsto \\sqrt{u(x)}$',
`Soit $f(x) = ${sq}$, définie et dérivable sur l'intervalle où $${u} > 0$. Déterminer $f'(x)$.`,
F(ans),
[F(`\\frac{1}{2${sq}}`), F(this._TA8_fr(a, Math.abs(a), sq)), F(`${K(a, sq)}`), F(this._TA8_fr(-a, Math.abs(a), `2${sq}`)), F(`\\frac{${u}}{2${sq}}`)],
'Utilise $(\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}$.',
`Ici $u'(x) = ${a}$.`,
`$f'(x) = \\frac{u'(x)}{2\\sqrt{u(x)}}$ avec $u(x) = ${u}$ et $u'(x) = ${a}$, d'où $f'(x) = ${ans}$.`),
this._Tq(a, 2), `On écrit $f'(x) = \\frac{k}{${sq}}$ : saisir $k$ (entier ou fraction).`);
}
if (fam === 3) {
const ans = this._TA8_fr(-a, Math.abs(a), `(${u})^2`);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $\\frac{1}{ax + b}$', 'Dériver $x \\mapsto \\frac{1}{u(x)}$',
`Soit $f(x) = \\frac{1}{${u}}$, définie et dérivable sur un intervalle où $${u} \\neq 0$. Déterminer $f'(x)$.`,
F(ans),
[F(this._TA8_fr(a, Math.abs(a), `(${u})^2`)), F(`-\\frac{1}{(${u})^2}`), F(this._TA8_fr(-a, Math.abs(a), u)), F(`-\\frac{1}{${u}}`)],
'Utilise $\\left(\\frac{1}{u}\\right)\' = -\\frac{u\'}{u^2}$.',
`Ici $u'(x) = ${a}$.`,
`$f'(x) = -\\frac{u'(x)}{u(x)^2}$ avec $u(x) = ${u}$ et $u'(x) = ${a}$, d'où $f'(x) = ${ans}$.`),
-a, `On écrit $f'(x) = \\frac{k}{(${u})^2}$ : saisir $k$.`);
}
const ans = this._TA8_fr(a, Math.abs(a), u);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $\\ln(ax + b)$', 'Dériver $x \\mapsto \\ln(u(x))$',
`Soit $f(x) = \\ln(${u})$, définie et dérivable sur l'intervalle où $${u} > 0$. Déterminer $f'(x)$.`,
F(ans),
[F(`\\frac{1}{${u}}`), F(this._TA8_fr(-a, Math.abs(a), u)), F(this._TA8_fr(a, Math.abs(a), `(${u})^2`)), F(`${a}\\ln(${u})`)],
'Utilise $(\\ln u)\' = \\frac{u\'}{u}$.',
`Ici $u'(x) = ${a}$.`,
`$f'(x) = \\frac{u'(x)}{u(x)} = ${ans}$.`),
a, `On écrit $f'(x) = \\frac{k}{${u}}$ : saisir $k$.`);
}
if (tier === 2) {
const fam = this.randInt(0, 4);
if (fam === 0) {
const p = this.randNonZero(-6, 6); const q = this.randNonZero(-9, 9); const n = this.randInt(2, 4);
const u = Q(1, p, q); const du = L(2, p);
const P = (e) => this.pow(`(${u})`, e);
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $u^n$', 'Dériver une puissance d\'une fonction',
`Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(`${n}(${du})${P(n - 1)}`),
[F(`${n}${P(n - 1)}`), F(`(${du})${P(n - 1)}`), F(`${n}(${du})${P(n)}`), F(`${n}${this.pow(`(${du})`, n - 1)}`), F(`${n - 1}(${du})${P(n - 1)}`)],
'Utilise $(u^n)\' = n\\,u\'\\,u^{n-1}$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${du}$.`,
`$f'(x) = ${n} \\times (${du}) \\times ${P(n - 1)} = ${n}(${du})${P(n - 1)}$.`),
[2 * n, n * p, n - 1], `On écrit $f'(x) = (\\alpha x + \\beta)(${u})^{m}$ : saisir (α ; β ; m).`);
}
if (fam === 1) {
const a = this.randNonZero(-3, 3); const b = this.randNonZero(-5, 5);
const u = Q(a, b, 0); const du = L(2 * a, b);
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $e^{u}$', 'Dériver $x \\mapsto e^{u(x)}$',
`Soit $f(x) = ${ex(u)}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(`(${du})${ex(u)}`),
[F(ex(u)), F(`(${u})${ex(L(2 * a, b))}`), F(`(${L(a, b)})${ex(u)}`), F(`(${du})${ex(du)}`), F(`(${du})${ex(Q(a, b, -1))}`)],
'Utilise $(e^u)\' = u\'\\,e^u$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${du}$.`,
`$f'(x) = u'(x)e^{u(x)} = (${du})${ex(u)}$.`),
[2 * a, b], `On écrit $f'(x) = (\\alpha x + \\beta)${ex(u)}$ : saisir (α ; β).`);
}
if (fam === 2) {
const a = this.randInt(1, 4); const c = this.randInt(1, 9);
const u = Q(a, 0, c); const sq = `\\sqrt{${u}}`;
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $\\sqrt{u}$', 'Dériver $x \\mapsto \\sqrt{u(x)}$',
`Soit $f(x) = ${sq}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(`\\frac{${this.coefStr(a, 'x')}}{${sq}}`),
[F(`\\frac{${this.coefStr(2 * a, 'x')}}{${sq}}`), F(`\\frac{1}{2${sq}}`), F(`\\frac{${this.coefStr(a, 'x')}}{2${sq}}`), F(`${this.coefStr(2 * a, 'x')}${sq}`), F(`\\frac{${this.coefStr(2 * a, 'x')}}{${u}}`)],
'Utilise $(\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}$.',
`Ici $u(x) = ${u} > 0$ et $u'(x) = ${this.coefStr(2 * a, 'x')}$.`,
`$f'(x) = \\frac{${this.coefStr(2 * a, 'x')}}{2${sq}} = \\frac{${this.coefStr(a, 'x')}}{${sq}}$.`),
a, `On écrit $f'(x) = \\frac{kx}{${sq}}$ : saisir $k$.`);
}
if (fam === 3) {
const a = this.randInt(1, 5); const c = this.randInt(1, 9);
const u = Q(a, 0, c);
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $\\ln(u)$', 'Dériver $x \\mapsto \\ln(u(x))$',
`Soit $f(x) = \\ln(${u})$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(`\\frac{${this.coefStr(2 * a, 'x')}}{${u}}`),
[F(`\\frac{1}{${u}}`), F(`\\frac{${this.coefStr(a, 'x')}}{${u}}`), F(`\\frac{${this.coefStr(2 * a, 'x')}}{(${u})^2}`), F(`${this.coefStr(2 * a, 'x')}\\ln(${u})`)],
'Utilise $(\\ln u)\' = \\frac{u\'}{u}$, valable car $u > 0$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${this.coefStr(2 * a, 'x')}$.`,
`$f'(x) = \\frac{u'(x)}{u(x)} = \\frac{${this.coefStr(2 * a, 'x')}}{${u}}$.`),
2 * a, `On écrit $f'(x) = \\frac{kx}{${u}}$ : saisir $k$.`);
}
const p = this.randNonZero(-6, 6); const qq = Math.floor(p * p / 4) + this.randInt(1, 8);
const u = Q(1, p, qq); const du = L(2, p);
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $\\frac{1}{u}$', 'Dériver l\'inverse d\'une fonction',
`Soit $f(x) = \\frac{1}{${u}}$ sur $\\mathbb{R}$ (le dénominateur ne s'annule pas). Déterminer $f'(x)$.`,
F(`-\\frac{${du}}{(${u})^2}`),
[F(`\\frac{${du}}{(${u})^2}`), F(`-\\frac{1}{(${u})^2}`), F(`-\\frac{${du}}{${u}}`), F(`\\frac{1}{${du}}`)],
'Utilise $\\left(\\frac{1}{u}\\right)\' = -\\frac{u\'}{u^2}$.',
`Ici $u'(x) = ${du}$.`,
`$f'(x) = -\\frac{u'(x)}{u(x)^2} = -\\frac{${du}}{(${u})^2}$.`),
[-2, -p], `On écrit $f'(x) = \\frac{\\alpha x + \\beta}{(${u})^2}$ : saisir (α ; β).`);
}
if (tier === 3) {
const fam = this.randInt(0, 4);
if (fam === 0 || fam === 3) {
const a = this.randNonZero(-3, 3); const b = this.randNonZero(-5, 5); const n = this.randInt(3, 5);
const u = L(a, b);
const P = (e) => this.pow(`(${u})`, e);
if (fam === 0) {
return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $(ax + b)^n$', 'Calculer une dérivée seconde',
`Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Déterminer $f''(x)$.`,
F2(K(n * (n - 1) * a * a, P(n - 2))),
[F2(K(n * (n - 1), P(n - 2))), F2(K(n * a, P(n - 1))), F2(K(n * (n - 1) * a, P(n - 2))), F2(K(n * n * a * a, P(n - 2))), F2(K(n * (n - 1) * a * a, P(n - 1)))],
'Calcule d\'abord $f\'(x)$, puis dérive à nouveau.',
`$f'(x) = ${K(n * a, P(n - 1))}$.`,
`$f'(x) = ${K(n * a, P(n - 1))}$, puis $f''(x) = ${n * a} \\times ${n - 1} \\times ${this.paren(a)} \\times ${P(n - 2)} = ${K(n * (n - 1) * a * a, P(n - 2))}$.`),
[n * (n - 1) * a * a, n - 2], `On écrit $f''(x) = k(${u})^{m}$ : saisir (k ; m).`);
}
let x0; let w;
do { x0 = this.randInt(-3, 3); w = a * x0 + b; } while (Math.abs(w) > 3 || (n - 2 > 1 && w === 0));
const v = n * (n - 1) * a * a * w ** (n - 2);
const A = (val) => `$f''(${x0}) = ${val}$`;
return this.makeMcq(T, 3, 'Valeur d\'une dérivée seconde', 'Calculer $f\'\'(a)$',
`Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Calculer $f''(${x0})$.`,
A(v),
[A(n * a * w ** (n - 1)), A(n * (n - 1) * w ** (n - 2)), A(n * (n - 1) * a * w ** (n - 2)), A(w ** n), A(-v)],
'Exprime $f\'\'(x)$, puis remplace $x$ par la valeur demandée.',
'Dérive deux fois avec $(u^n)\' = n\\,u\'\\,u^{n-1}$, où $u\'$ est constant.',
`$f'(x) = ${K(n * a, P(n - 1))}$ et $f''(x) = ${K(n * (n - 1) * a * a, P(n - 2))}$. En $x = ${x0}$ : $${a} \\times ${this.paren(x0)} ${this.formatSign(b)} = ${w}$, donc $f''(${x0}) = ${n * (n - 1) * a * a} \\times ${this.pow(this.paren(w), n - 2)} = ${v}$.`);
}
if (fam === 1) {
const a = this.randNonZero(-6, 6);
const e = ex(this.coefStr(a, 'x^2'));
const m = Math.abs(a) > 3 ? this.randChoice([1, -1]) : this.randChoice([1, 1, -1, 2, -2, 3, 4]), B = 2 * a * m;
return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $e^{ax^2}$', 'Dériver deux fois une composée',
`Soit $f(x) = ${this.coefStr(m, e)}$ sur $\\mathbb{R}$. Déterminer $f''(x)$.`,
F2(`(${this.poly([[2 * a * B, 'x^2'], [B, '']])})${e}`),
[F2(`${this.coefStr(B, 'x')}${e}`), F2(`(${this.poly([[2 * a * B, 'x^2'], [B, 'x']])})${e}`), F2(`(${this.poly([[a * B, 'x^2'], [B, '']])})${e}`), F2(`${this.coefStr(2 * a * B, 'x^2')}${e}`), F2(`(${this.poly([[2 * a * B, 'x^2'], [-B, '']])})${e}`)],
'Calcule $f\'(x)$ avec $(e^u)\' = u\'e^u$, puis dérive le produit obtenu.',
`$f'(x) = ${this.coefStr(B, 'x')}${e}$.`,
`$f'(x) = ${this.coefStr(B, 'x')}${e}$. Avec $(uv)' = u'v + uv'$ : $f''(x) = ${K(B, e)} + ${B < 0 ? `(${this.coefStr(B, 'x')})` : this.coefStr(B, 'x')} \\times ${a < 0 ? `(${this.coefStr(2 * a, 'x')})` : this.coefStr(2 * a, 'x')}${e} = (${this.poly([[2 * a * B, 'x^2'], [B, '']])})${e}$.`),
[2 * a * B, 0, B], `On écrit $f''(x) = (\\alpha x^2 + \\beta x + \\gamma)${e}$ : saisir (α ; β ; γ).`);
}
if (fam === 2) {
const m = this.randChoice([1, 1, -1, 2, -2, 3, 4, 5]);
const k = this.randNonZero(-7, 7);
const e = ex(this.coefStr(k, 'x'));
return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $xe^{kx}$', 'Dériver deux fois un produit avec une composée',
`Soit $f(x) = ${this.coefStr(m, 'x')}${e}$ sur $\\mathbb{R}$. Déterminer $f''(x)$.`,
F2(`(${this.poly([[m * k * k, 'x'], [2 * m * k, '']])})${e}`),
[F2(`(${this.poly([[m * k, 'x'], [m, '']])})${e}`), F2(`(${this.poly([[m * k * k, 'x'], [m * k, '']])})${e}`), F2(`${this.coefStr(m * k * k, 'x')}${e}`), F2(`(${this.poly([[m * k * k, 'x'], [2 * m, '']])})${e}`), F2(`(${this.poly([[m * k, 'x'], [2 * m * k, '']])})${e}`)],
`Dérive le produit $${m === 1 ? 'x' : m === -1 ? '(-x)' : `${m}x`} \\times e^{kx}$ en utilisant $(e^{kx})' = ke^{kx}$.`,
`$f'(x) = (${this.poly([[m * k, 'x'], [m, '']])})${e}$.`,
`$f'(x) = ${K(m, e)} ${m * k > 0 ? '+' : '-'} ${this.coefStr(Math.abs(m * k), 'x')}${e} = (${this.poly([[m * k, 'x'], [m, '']])})${e}$, puis $f''(x) = ${K(m * k, e)} ${k > 0 ? '+' : '-'} ${K(Math.abs(k), `(${this.poly([[m * k, 'x'], [m, '']])})`)}${e} = (${this.poly([[m * k * k, 'x'], [2 * m * k, '']])})${e}$.`),
[m * k * k, 2 * m * k], `On écrit $f''(x) = (\\alpha x + \\beta)${e}$ : saisir (α ; β).`);
}
const a = this.randInt(1, 4); const b = this.randNonZero(-6, 6);
const u = L(a, b); const sq = `\\sqrt{${u}}`;
const ans = a % 2 === 0 ? `-\\frac{${a * a / 4}}{(${u})${sq}}` : `-\\frac{${a * a}}{4(${u})${sq}}`;
const d1 = a % 2 === 0 ? `\\frac{${a / 2}}{${sq}}` : `\\frac{${a}}{2${sq}}`;
return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $\\sqrt{ax + b}$', 'Dériver deux fois une racine composée',
`Soit $f(x) = ${sq}$, définie sur l'intervalle où $${u} > 0$. Déterminer $f''(x)$.`,
F2(ans),
[F2(a % 2 === 0 ? `\\frac{${a * a / 4}}{(${u})${sq}}` : `\\frac{${a * a}}{4(${u})${sq}}`), F2(`-\\frac{${a}}{(${u})${sq}}`), F2(`-\\frac{${a * a}}{2${sq}}`), F2(`-\\frac{1}{4(${u})${sq}}`), F2(`-\\frac{${a * a}}{2(${u})${sq}}`)],
`On a $f'(x) = ${d1}$ : dérive cette expression de la forme $\\frac{k}{\\sqrt{u}}$.`,
'$\\left(\\frac{1}{\\sqrt{u}}\\right)\' = -\\frac{u\'}{2u\\sqrt{u}}$.',
`$f'(x) = ${d1}$, puis $f''(x) = ${a % 2 === 0 ? (a === 2 ? '' : `${a / 2} \\times `) : `\\frac{${a}}{2} \\times `}\\left(-\\frac{${a}}{2(${u})${sq}}\\right) = ${ans}$.`),
this._Tq(-a * a, 4), `On écrit $f''(x) = \\frac{k}{(${u})${sq}}$ : saisir $k$ (entier ou fraction).`);
}
const fam = this.randInt(0, 3);
if (fam === 0) {
const a = this.randChoice([-3, -2, -1, 1, 2, 3, 4, 5]); const s = this.randInt(1, 5); const x0 = this.randInt(-4, 6);
const b = s * s - a * x0;
if (b === 0) return this.gen_TA8(4);
const u = L(a, b);
const m = this.frac(a, 2 * s); const p = this.frac(2 * s * s - a * x0, 2 * s);
const y = (mm, pp) => `$y = ${this.poly([[mm, 'x'], [pp, '']])}$`;
return this._Tx(this.makeMcq(T, 4, 'Tangente à la courbe d\'une racine composée', 'Utiliser $(\\sqrt{u})\'$ pour une équation de tangente',
`Soit $f(x) = \\sqrt{${u}}$. Déterminer l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $${x0}$.`,
y(m, p),
[y(this.frac(a, s), this.frac(s * s - a * x0, s)), y(m, String(s)), y(this.frac(1, 2 * s), this.frac(2 * s * s - x0, 2 * s)), y(this.frac(a, 2 * s), this.frac(2 * s * s + a * x0, 2 * s))],
'La tangente en $a$ a pour équation $y = f\'(a)(x - a) + f(a)$.',
`$f(${x0}) = \\sqrt{${s * s}} = ${s}$ et $f'(x) = \\frac{${a}}{2\\sqrt{${u}}}$.`,
`$f(${x0}) = ${s}$ et $f'(${x0}) = \\frac{${a}}{2 \\times ${s}} = ${m}$. Donc $y = ${m === '1' ? '' : m === '-1' ? '-' : m}${x0 === 0 ? 'x' : `(x ${this.formatSign(-x0)})`} + ${s}$, soit ${y(m, p)}.`),
this._xeq([a, 2 * s], [2 * s * s - a * x0, 2 * s]), this._XDROITE, null, 'equationDroite');
}
if (fam === 1) {
const a = this.randNonZero(-4, 4); const x0 = this.randNonZero(-4, 4);
const b = -a * x0;
const u = L(a, b);
const y = (mm, pp) => `$y = ${this.poly([[mm, 'x'], [pp, '']])}$`;
return this._Tx(this.makeMcq(T, 4, 'Tangente à la courbe de $e^{ax + b}$', 'Utiliser $(e^u)\'$ pour une équation de tangente',
`Soit $f(x) = ${ex(u)}$. Déterminer l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $${x0}$.`,
y(a, 1 - a * x0),
[y(a, 1), y(1, 1 - x0), y(a, 1 + a * x0), y(a, -a * x0), y(-a, 1 + a * x0)],
`Il faut $f(${x0})$ et $f'(${x0})$, puis l'équation $y = f'(${x0})(x ${this.formatSign(-x0)}) + f(${x0})$.`,
`$${a} \\times ${this.paren(x0)} ${this.formatSign(b)} = 0$, donc $f(${x0}) = e^0 = 1$.`,
`$f'(x) = ${K(a, ex(u))}$, donc $f'(${x0}) = ${a}$ et $f(${x0}) = 1$. La tangente : $y = ${K(a, `(x ${this.formatSign(-x0)})`)} + 1$, soit ${y(a, 1 - a * x0)}.`),
this._xeq(a, 1 - a * x0), this._XDROITE, null, 'equationDroite');
}
if (fam === 2) {
const p = this.randNonZero(-8, 8);
const form = this.randInt(0, 3);
let f; let up;
if (form === 0) { f = ex(Q(1, p, 0)); up = true; } else if (form === 1) { f = ex(Q(-1, p, 0)); up = false; } else {
const q = Math.floor(p * p / 4) + this.randInt(1, 6);
f = form === 2 ? `\\ln(${Q(1, p, q)})` : `\\sqrt{${Q(1, p, q)}}`; up = true;
}
const c = up ? this.frac(-p, 2) : this.frac(p, 2);
const mc = up ? this.frac(p, 2) : this.frac(-p, 2);
const R = (v) => `$[${v} ; +\\infty[$`; const Lf = (v) => `$]-\\infty ; ${v}]$`;
const ans = up ? R(c) : Lf(c);
const du = up ? L(2, p) : L(-2, p);
return this.makeMcq(T, 4, 'Variations d\'une fonction composée', 'Étudier le signe de la dérivée d\'une composée',
`Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${f}$. Sur quel intervalle, le plus étendu possible, $f$ est-elle croissante ?`,
ans,
[up ? Lf(c) : R(c), R(mc), Lf(mc), '$\\mathbb{R}$'],
'Dérive la composée, puis étudie le signe de $f\'(x)$ : seul le facteur $u\'(x)$ peut changer de signe.',
`Le signe de $f'(x)$ est celui de $${du}$.`,
`$f'(x)$ est le produit de $${du}$ par un facteur strictement positif. Or $${du} \\ge 0 \\iff x ${up ? '\\ge' : '\\le'} ${c}$. Donc $f$ est croissante sur ${ans}.`);
}
const a = this.randNonZero(-3, 3); const b = this.randNonZero(-9, 9); const c = this.randInt(-9, 9); const d = this.randInt(-9, 9);
const f = this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']]);
const f2 = this.poly([[6 * a, 'x'], [2 * b, '']]);
const x0 = this.frac(-b, 3 * a);
const R = (v) => `$[${v} ; +\\infty[$`; const Lf = (v) => `$]-\\infty ; ${v}]$`;
const ans = a > 0 ? R(x0) : Lf(x0);
return this.makeMcq(T, 4, 'Dérivée seconde et variations de $f\'$', 'Lire les variations de $f\'$ sur le signe de $f\'\'$',
`Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Sur quel intervalle, le plus étendu possible, la fonction dérivée $f'$ est-elle croissante ?`,
ans,
[a > 0 ? Lf(x0) : R(x0), R(this.frac(b, 3 * a)), Lf(this.frac(b, 3 * a)), R(this.frac(-b, a)), '$\\mathbb{R}$'],
'$f\'\'$ est la dérivée de $f\'$ : $f\'$ est croissante là où $f\'\' \\ge 0$.',
`$f'(x) = ${this.poly([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']])}$ et $f''(x) = ${f2}$.`,
`$f''(x) = ${f2} \\ge 0 \\iff x ${a > 0 ? '\\ge' : '\\le'} ${x0}$. Donc $f'$ est croissante sur ${ans} (on dit que $f$ y est convexe).`);
},
_xTA5dom(tier) {
const a = this.randNonZero(-5, 5); const b = this.randNonZero(-9, 9);
const u = this.poly([[a, 'x'], [b, '']]);
const al = this.frac(-b, a);
return this.makeExact('TA5', tier, 'Ensemble de définition avec le logarithme',
'Déterminer l\'ensemble de définition d\'une fonction $\\ln(u)$',
`Soit $f$ la fonction définie par $f(x) = \\ln(${u})$. Son ensemble de définition est de la forme ${a > 0 ? '$]\\alpha ; +\\infty[$' : '$]-\\infty ; \\alpha[$'}. Déterminer $\\alpha$.`,
this._Tq(-b, a),
'$\\ln(u(x))$ existe si et seulement si $u(x) > 0$.',
`Résous l'inéquation $${u} > 0$.`,
`$${u} > 0 ${a === 1 ? '' : `\\iff ${this.coefStr(a, 'x')} > ${-b} `}\\iff x ${a > 0 ? '>' : '<'} ${al}$${a === 1 ? '' : ` (on divise par $${a}$, ${a > 0 ? 'positif' : 'négatif : le sens de l\'inégalité change'})`}. L'ensemble de définition est $${a > 0 ? `\\left]${al} ; +\\infty\\right[` : `\\left]-\\infty ; ${al}\\right[`}$, donc $\\alpha = ${al}$.`,
{ instruction: this._XQ });
},
_xTA5ineq(tier) {
const a = this.randInt(1, 5); const b = this.randNonZero(-6, 6); const c = this.randInt(1, 9);
const lt = Math.random() < 0.5;
const u = this.poly([[a, 'x'], [b, '']]);
const lo = this.frac(-b, a); const hi = this.frac(c - b, a);
const I = (x, y) => `$\\left]${x} ; ${y}\\right[$`;
const both = I(lo, hi); const right = I(hi, '+\\infty'); const left = I('-\\infty', hi); const dom = I(lo, '+\\infty');
const ans = lt ? both : right;
const q = this.makeMcq('TA5', tier, 'Inéquation avec logarithmes',
'Résoudre une inéquation avec le logarithme en tenant compte de l\'ensemble de définition',
`Résoudre dans $\\mathbb{R}$ l'inéquation $\\ln(${u}) ${lt ? '<' : '>'} \\ln(${c})$.`,
ans, [lt ? right : both, left, dom],
'La fonction $\\ln$ est strictement croissante sur $]0 ; +\\infty[$ : $\\ln(A) < \\ln(B) \\iff A < B$ pour $A > 0$ et $B > 0$. N\'oublie pas la condition d\'existence $' + u + ' > 0$.',
`L'inéquation est définie pour $x > ${lo}$.`,
lt
? `Pour $x > ${lo}$, $\\ln(${u}) < \\ln(${c}) \\iff ${u} < ${c} \\iff x < ${hi}$. L'ensemble des solutions est ${both}.`
: `Pour $x > ${lo}$, $\\ln(${u}) > \\ln(${c}) \\iff ${u} > ${c} \\iff x > ${hi}$ ; ces réels vérifient bien $x > ${lo}$. L'ensemble des solutions est ${right}.`);
return this._Tx(q, this._xIv(ans), this._XIV, null, 'intervalle');
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA5: { 1: ['_xTA5dom'], 2: ['_xTA5ineq'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const rd = (x, d = 6) => U.round(x, d);
const inp = (x, d = 6) => String(rd(x, d));
const D = (x, d = 4) => U.dec(x, d);
function Q(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = exact;
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, tier);
}
const DEDICATED = {};
Object.assign(DEDICATED, {
'pass-09'(t, id) {
const k = t <= 2 ? pick([0, 2, 3]) : R(0, 1);
if (k === 2) {
const diff = Math.random() < 0.5;
const d1 = pick([0.1, 0.2, 0.5]), d2 = pick([0.1, 0.2, 0.3]);
const m1 = rd(R(1200, 3000) / 10, 1), m2 = rd(R(150, 900) / 10, 1);
const ans = rd(d1 + d2);
const enonce = diff
? `La masse d'un prélèvement est obtenue par différence de deux pesées : $m = m_1 - m_2$, avec $m_1 = ${D(m1)} \\pm ${D(d1)}\\ \\mathrm{g}$ (flacon plein) et $m_2 = ${D(m2)} \\pm ${D(d2)}\\ \\mathrm{g}$ (flacon vide).`
: `Un volume total est obtenu en ajoutant deux volumes mesurés : $V = V_1 + V_2$, avec $V_1 = ${D(m1)} \\pm ${D(d1)}\\ \\mathrm{mL}$ et $V_2 = ${D(m2)} \\pm ${D(d2)}\\ \\mathrm{mL}$.`;
return Q(id, t, diff ? 'Incertitude sur une différence' : 'Incertitude sur une somme', 'Propager des incertitudes absolues (somme, différence)',
`${enonce} Les nombres qui suivent $\\pm$ sont des écarts maximaux. Quel est l'écart maximal (incertitude maximale) sur $${diff ? 'm' : 'V'}$, en $\\mathrm{${diff ? 'g' : 'mL'}}$ ?`,
`$${D(ans)}$`, distinct(ans, [rd(Math.abs(d1 - d2)), rd(Math.sqrt(d1 * d1 + d2 * d2), 3), rd(d1 * d2, 3), rd(Math.max(d1, d2))]).slice(0, 3).map((v) => `$${D(v)}$`),
'Dans le cas le plus défavorable, les deux écarts vont dans le même sens : les incertitudes maximales **absolues** s\'ajoutent, $\\Delta(x \\pm y) = \\Delta x + \\Delta y$.',
`${diff ? 'Même pour une différence, on ajoute' : 'On ajoute'} : $\\Delta ${diff ? 'm' : 'V'} = ${D(d1)} + ${D(d2)}$.`,
`Au pire, les deux écarts s'ajoutent : $\\Delta ${diff ? 'm' : 'V'} = ${D(d1)} + ${D(d2)} = ${D(ans)}\\ \\mathrm{${diff ? 'g' : 'mL'}}$${diff ? ' ; une différence ne réduit pas l\'incertitude' : ''}. La formule $\\sqrt{${D(d1)}^2 + ${D(d2)}^2}$ sert à composer des incertitudes-types, pas des écarts maximaux.`, inp(ans), `Saisir le nombre seul, en ${diff ? 'g' : 'mL'}.`);
}
if (k === 3) {
const [lab, formule, ex1, v1, ex2, v2] = pick([
['Le débit sanguin dans un vaisseau suit la loi de Poiseuille', 'Q = k\\,\\dfrac{r^4}{L}', 4, 'r', 1, 'L'],
['Le volume d\'une cellule sphérique vaut', 'V = \\dfrac{4}{3}\\pi r^3', 3, 'r', 0, ''],
['Le volume d\'un segment de vaisseau cylindrique vaut', 'V = \\pi r^2 h', 2, 'r', 1, 'h'],
['L\'énergie cinétique d\'un coureur sur piste vaut', 'E = \\dfrac{1}{2} m v^2', 2, 'v', 1, 'm'],
['L\'aire d\'une section de vaisseau vaut', 'S = \\pi r^2', 2, 'r', 0, '']]);
const r1 = pick([0.5, 1, 1.5, 2, 2.5]), r2 = ex2 ? pick([1, 2, 3]) : 0;
const ans = rd(ex1 * r1 + ex2 * r2);
const donnees = `$${v1}$ est mesuré à $${D(r1)}\\,\\%$ près${ex2 ? ` et $${v2}$ à $${D(r2)}\\,\\%$ près` : ''}`;
return replis(Q(id, t, 'Incertitude et puissance', 'Propager des incertitudes relatives avec une puissance',
`${lab} $${formule}$ (constantes connues exactement). ${donnees.charAt(0).toUpperCase() + donnees.slice(1)}. Quelle est, au premier ordre, l'incertitude relative maximale (majorant) sur $${formule.split(' ')[0]}$, en $\\%$ ?`,
`$${D(ans)}$`, dits(ans, [[rd(r1 + r2), ex2 ? `Les deux incertitudes relatives ont été ajoutées telles quelles. Quel est l'effet de l'exposant de $${v1}$ ?` : `C'est l'incertitude relative sur $${v1}$. Que devient-elle quand on élève $${v1}$ à la puissance $${ex1}$ ?`],
[rd(r1 ** ex1 + r2, 3), `L'incertitude relative sur $${v1}$ a été élevée à la puissance $${ex1}$. Au premier ordre, l'exposant agit autrement : écrire la différentielle logarithmique.`],
[rd(ex1 * (r1 + r2)), `L'exposant $${ex1}$ ne porte que sur $${v1}$ : doit-il multiplier aussi l'incertitude sur $${v2}$ ?`],
[rd(Math.abs(ex1 * r1 - r2)), 'Les deux contributions ont été retranchées. Dans le cas le plus défavorable, se compensent-elles ?']]),
'Différentielle logarithmique : pour $f = k\\,x^a y^b$, $\\dfrac{\\Delta f}{f} = |a|\\dfrac{\\Delta x}{x} + |b|\\dfrac{\\Delta y}{y}$.',
`L'exposant $${ex1}$ multiplie l'incertitude relative sur $${v1}$ : $${ex1} \\times ${D(r1)}\\,\\%$.`,
`$\\dfrac{\\Delta ${formule.split(' ')[0]}}{${formule.split(' ')[0]}} = ${ex1} \\times ${D(r1)}\\,\\%${ex2 ? ` + ${D(r2)}\\,\\%` : ''} = ${D(ans)}\\,\\%$.`, inp(ans), 'Saisir le pourcentage sans le symbole %.'),
`Écrire la différentielle logarithmique : par quel nombre l'incertitude relative sur $${v1}$ est-elle multipliée ?`);
}
if (k === 0) {
const r1 = pick([1, 2, 3, 4, 5]), r2 = pick([0.5, 1, 1.5, 2, 2.5]);
const quot = Math.random() < 0.5;
const ans = rd(r1 + r2);
return replis(Q(id, t, 'Incertitude relative', 'Propager des incertitudes relatives (produit, quotient)',
`Une grandeur est calculée par $G = ${quot ? '\\dfrac{a}{b}' : 'a \\times b'}$. Les incertitudes relatives valent $${D(r1)}\\,\\%$ sur $a$ et $${D(r2)}\\,\\%$ sur $b$ (écarts maximaux). Quelle est, au premier ordre, l'incertitude relative maximale (majorant) sur $G$, en $\\%$ ?`,
`$${D(ans)}$`, [[`$${D(Math.abs(r1 - r2))}$`, 'Les deux incertitudes ont été retranchées. Dans le cas le plus défavorable, se compensent-elles ?'],
[`$${D(r1 * r2)}$`, 'Les deux pourcentages ont été multipliés. Écrire plutôt la différentielle logarithmique de $G$ : quelle opération y apparaît ?'],
[`$${D(Math.sqrt(r1 * r1 + r2 * r2), 2)}$`, 'La racine de la somme des carrés compose des incertitudes-types. Ici, on demande un majorant : que se passe-t-il au pire ?']],
'Différentielle logarithmique : $\\dfrac{\\mathrm{d}G}{G} = \\dfrac{\\mathrm{d}a}{a} ' + (quot ? '-' : '+') + ' \\dfrac{\\mathrm{d}b}{b}$.',
'Au premier ordre et dans le cas le plus défavorable, les incertitudes relatives s\'additionnent, pour un produit comme pour un quotient.',
`$\\dfrac{\\Delta G}{G} = ${D(r1)}\\,\\% + ${D(r2)}\\,\\% = ${D(ans)}\\,\\%$.`, inp(ans), 'Saisir le pourcentage sans le symbole %.'),
'Écrire la différentielle logarithmique de $G$, puis se placer dans le cas le plus défavorable pour les deux erreurs.');
}
const rm = pick([0.5, 1, 2]), rh = pick([0.5, 1, 1.5]);
const ans = rd(rm + 2 * rh);
return Q(id, t, 'Incertitude sur l\'IMC', 'Propager des incertitudes relatives avec une puissance',
`L'indice de masse corporelle vaut $\\mathrm{IMC} = \\dfrac{m}{h^2}$. La masse est mesurée à $${D(rm)}\\,\\%$ près et la taille à $${D(rh)}\\,\\%$ près. Quelle est, au premier ordre, l'incertitude relative maximale (majorant) sur l'IMC, en $\\%$ ?`,
`$${D(ans)}$`, [`$${D(rm + rh)}$`, `$${D(rm + rh * rh)}$`, `$${D(Math.abs(rm - 2 * rh)) === D(ans) ? D(ans + 0.5) : D(Math.abs(rm - 2 * rh))}$`],
'$\\ln(\\mathrm{IMC}) = \\ln m - 2\\ln h$.',
'L\'exposant $2$ multiplie l\'incertitude relative sur $h$.',
`$\\dfrac{\\Delta \\mathrm{IMC}}{\\mathrm{IMC}} = ${D(rm)}\\,\\% + 2 \\times ${D(rh)}\\,\\% = ${D(ans)}\\,\\%$.`, inp(ans), 'Saisir le pourcentage sans le symbole %.');
}
});
const replis = (q, m) => {
if (!q || !Array.isArray(q.options)) return q;
const dits = (q.fautes || []).map((f) => f.a), reste = q.options.filter((o, i) => i !== q.correctIndex && !dits.includes(o));
if (reste.length) q.fautes = (q.fautes || []).concat(reste.map((a) => ({ a, m })));
return q;
};
const dits = (ans, paires, ecrire = D) => paires.filter(([v], i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && paires.findIndex(([w]) => Math.abs(w - v) < 1e-9) === i)
.slice(0, 3).map(([v, m]) => [`$${ecrire(v)}$`, m]);
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
const THEMES = {};
const LYC_EXCLUDE = {
'pass-09': /intérêts composés|[Pp]lacement/
};
const LYC_ONLY = {};
function lyceeDraw(chapterId, t, lycee) {
const L = window.MathsLyceeGenerators, theme = L && THEMES[chapterId];
const saved = {};
if (theme) Object.keys(theme).forEach((k) => { saved[k] = L[k]; L[k] = theme[k]; });
try {
for (let essai = 0; essai < 30; essai++) {
const src = pick(lycee);
const srcTier = t >= 3 && Math.random() < 0.5 ? Math.min(4, t + 1) : t;
let q = null;
try {
q = window.MathsAdvancedGenerators.generate(src, srcTier);
} catch (e) {
q = null;
}
if (!q || !q.statement) continue;
const txt = `${q.title || ''} ${q.statement}`;
const ex = LYC_EXCLUDE[chapterId], only = (LYC_ONLY[chapterId] || {})[src];
if ((ex && ex.test(txt)) || (only && !only.test(txt))) continue;
return q;
}
return null;
} finally {
if (theme) Object.keys(saved).forEach((k) => { L[k] = saved[k]; });
}
}
const SOURCES = {
'pass-09': ['TA8', 'TA5']
};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.4, 4: 0.55 };
const api = {
SANTE_SOURCES: Object.assign({}, window.MathsGenerators.SANTE_SOURCES, SOURCES),
SANTE_DEDICATED: Object.assign({}, window.MathsGenerators.SANTE_DEDICATED, DEDICATED),
_santeGenerate(chapterId, tier) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
const lycee = (SOURCES[chapterId] || []).filter(() => window.MathsAdvancedGenerators);
const ded = DEDICATED[chapterId];
let useDed = ded && (!lycee.length || Math.random() < 0.67);
let q = null;
try {
if (useDed) q = ded(t, chapterId);
else if (lycee.length) {
q = lyceeDraw(chapterId, t, lycee);
if (!q && ded) { useDed = true; q = ded(t, chapterId); }
}
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${useDed ? 'ded' : 'lyc'}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach((id) => {
api['generate' + id] = function (tier) {
return api._santeGenerate(id, tier);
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
const melange = (list) => G.shuffle(list);
const arr = (x, d = 0) => G.roundNum(Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7) / 10 ** d, 8);
const nb = (v) => { const x = G.roundNum(v, 8), [e, f] = String(Math.abs(x)).split('.'); return (x < 0 ? '-' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (f ? `{,}${f}` : ''); };
const txt = (x) => String(G.roundNum(x, 8)).replace('.', ',');
const eg = (x, d = 2) => (Math.abs(arr(x, d) - x) < 1e-9 ? '= ' : r`\approx `) + nb(arr(x, d));
const ARR = ['à l\'unité', 'au dixième', 'au centième', 'au millième'];
const s = (n) => (n >= 2 ? 's' : '');
const ex = (title, skill, statement, answer, hint1, hint2, solution, plus) => Object.assign({ type: 'exact', title, skill, statement, answer: typeof answer === 'number' ? txt(answer) : answer, placeholder: 'Un nombre', hint1, hint2, solution }, plus);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const P = (t, v, p) => ({ t, v, p });
const Ct = (dire, juste, faux, p) => { const f = faux.filter((x) => x !== juste), v = !f.length || Math.random() < 0.5; return { t: dire(v ? juste : pick(f)), v, p }; };
const C = (dire, juste, faux, p) => Ct(dire, nb(juste), faux.filter(Number.isFinite).map(nb), p);
const juger = (titre, competence, sujet, faire, indice, indice2, n = 5) => {
let l, i = 0;
do l = melange(faire()).slice(0, n); while (++i < 60 && (!l.some((x) => x.v) || l.every((x) => x.v)));
return G._multiQuestion({ titre, competence, sujet, propositions: l, indice, indice2 });
};
const travail = (o) => {
const calc = (err) => o.etapes.reduce((v, e, i) => v.concat(i === err ? e.faux(v) : e.juste(v)), []), fin = (err) => calc(err).pop();
const ks = o.etapes.map((e, i) => (e.faux ? i : -1)).filter((i) => i >= 0), utiles = ks.filter((i) => txt(fin(i)) !== txt(fin(-1)));
if (!utiles.length) o.corriger = false;
const k = pick(o.corriger ? utiles : ks);
const dits = calc(k), bons = calc(-1), der = bons[bons.length - 1];
return Object.assign({
type: 'exact', title: `${o.corriger ? 'Corriger' : 'Trouver'} l'erreur : ${o.sujet}`, skill: 'Repérer et corriger une erreur',
statement: `${o.intro}\n\n${o.etapes.map((e, i) => `**Ligne ${i + 1}** : ${e.dire(dits, i === k)}`).join('\n\n')}\n\n${o.corriger ? `Une des lignes est fausse. ${o.corriger}` : 'Une des lignes est fausse, et les suivantes utilisent son résultat. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*'}`,
hint1: o.indice, hint2: o.indice2,
solution: `La première ligne fausse est la **ligne ${k + 1}**. ${o.etapes[k].pourquoi}\n\n**Calcul corrigé.**\n\n${o.etapes.map((e, i) => `• ${e.dire(bons, false)}`).join('\n\n')}${o.controle ? `\n\n**Contrôle.** ${o.controle}` : ''}`
}, o.corriger ? { answer: txt(der), placeholder: 'Le résultat juste' } : { answer: String(k + 1), acceptedAnswers: [`ligne ${k + 1}`], placeholder: 'Numéro de la ligne' });
};
const R1 = (v) => Math.round(v * 10) / 10;
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)';
const T = (x, y, t, o = {}) => `<text x="${R1(x)}" y="${R1(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 13}" fill="${o.c || INK}">${t}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const courbe = (g, f, a, b, c = BLEU) => { const p = []; for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; p.push(`${i ? 'L' : 'M'}${R1(g.X(x))},${R1(g.Y(f(x)))}`); } return `<path d="${p.join(' ')}" fill="none" stroke="${c}" stroke-width="2.4"/>`; };
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const tableau = (a, la, b, lb) => `| ${la} | ${a.map((x) => `$${x}$`).join(' | ')} |\n|${' --- |'.repeat(a.length + 1)}\n| ${lb} | ${b.map((x) => `$${x}$`).join(' | ')} |`;
const contribution = () => {
let O, E, v; do { E = pick([8, 10, 12, 15, 16, 20, 25, 30, 40]); O = E + pick([-1, 1]) * rnd(2, 9); v = (O - E) ** 2 / E; } while (O < 1 || !clair(v, 2));
return ex('Contribution d\'une case au khi-deux', 'Calculer un terme du khi-deux', `Dans une case d'un tableau croisé, on observe $${O}$ patients alors que l'hypothèse d'indépendance en prévoit $${E}$.\n\n**Quelle est la contribution de cette case à la statistique du khi-deux ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
'On compare l\'effectif observé et l\'effectif théorique.', '$\\dfrac{(O - E)^{2}}{E}$ : on divise par l\'effectif **théorique**.',
`$\\dfrac{(${O} - ${E})^{2}}{${E}} = \\dfrac{${(O - E) ** 2}}{${E}} ${eg(v, 2)}$.\n\nL'écart est élevé au carré : un manque et un excès de patients comptent de la même façon. Une grande contribution montre où se trouve le lien entre les variables.`);
};
const absDepuisRel = () => {
let v, p, d; const [q, u, M] = pick([['La masse d\'un comprimé', 'mg', [250, 400, 500, 800]], ['Un volume prélevé', 'mL', [5, 10, 20, 25, 50]], ['Une créatininémie', 'µmol/L', [60, 80, 90, 120]], ['Un débit cardiaque', 'L/min', [4.8, 5, 5.2, 6]]]); do { v = pick(M); p = pick([0.5, 1, 2, 3, 4, 5]); d = v * p / 100; } while (arr(d, 3) !== G.roundNum(d, 8));
const a = arr(v - d, 3), b = arr(v + d, 3), f = /^(La|Une)/.test(q) ? 'mesurée' : 'mesuré';
return ex('De l\'incertitude relative à l\'encadrement', 'Exploiter une incertitude relative', `${q}, ${f} à $${nb(p)}$ % près, vaut $${nb(v)}$ ${u}.\n\n**Donne l'encadrement de la vraie valeur, sous la forme $[a ; b]$ (en ${u}).**`, `[${txt(a)} ; ${txt(b)}]`,
'Transforme d\'abord le pourcentage en une quantité exprimée dans l\'unité de la mesure.', '$\\Delta x = \\text{incertitude relative} \\times x$, puis $[x - \\Delta x ; x + \\Delta x]$.',
`Incertitude absolue : $${nb(p / 100)} \\times ${nb(v)} = ${nb(arr(d, 3))}$ ${u}.\n\nEncadrement : $[${nb(a)} ; ${nb(b)}]$ ${u}.\n\nL'incertitude relative n'a pas d'unité ; l'incertitude absolue a celle de la mesure.`, { placeholder: '[a ; b]' });
};
const GR = { v: ['une vitesse', 'L\\,T^{-1}', 0, 1, -1], q: ['un débit', 'L^{3}\\,T^{-1}', 0, 3, -1], f: ['une force', 'M\\,L\\,T^{-2}', 1, 1, -2], p: ['une pression', 'M\\,L^{-1}\\,T^{-2}', 1, -1, -2], r: ['une masse volumique', 'M\\,L^{-3}', 1, -3, 0], s: ['une aire', 'L^{2}', 0, 2, 0], l: ['une longueur', 'L', 0, 1, 0], t: ['une durée', 'T', 0, 0, 1], w: ['un volume', 'L^{3}', 0, 3, 0], m: ['une masse', 'M', 1, 0, 0] };
const tri = (x) => `(${x.map((y) => txt(y)).join(' ; ')})`;
const produitDim = () => {
const [a, op, b, nom] = pick([['p', 1, 'w', 'le produit « pression par volume », lié au travail du cœur'], ['p', 1, 's', 'le produit « pression par surface », une force'], ['f', 1, 'l', 'le produit « force par déplacement », une énergie'], ['p', 1, 'q', 'le produit « pression par débit », une puissance'], ['p', -1, 'q', 'le quotient « pression sur débit », la résistance d\'un vaisseau'], ['q', -1, 's', 'le quotient « débit sur section », la vitesse du sang'], ['f', -1, 's', 'le quotient « force sur surface », une pression'], ['m', -1, 't', 'le quotient « masse sur durée », le débit massique d\'une perfusion'], ['w', -1, 't', 'le quotient « volume sur durée », une clairance'], ['p', 1, 't', 'le produit « pression par durée », la dimension d\'une viscosité']]), A = GR[a], B = GR[b], res = [0, 1, 2].map((i) => A[i + 2] + op * B[i + 2]);
return ex('Dimension d\'un produit ou d\'un quotient', 'Combiner des dimensions', `On considère ${nom}.\n\nDimensions : ${A[0]}, $${A[1]}$ ; ${B[0]}, $${B[1]}$.\n\n**Écris sa dimension sous la forme $M^{a}\\,L^{b}\\,T^{c}$ et donne le triplet $(a ; b ; c)$.**`, tri(res),
'Traite les dimensions comme des puissances : lettre par lettre.', op > 0 ? 'Dans un produit, les exposants d\'une même lettre s\'additionnent.' : 'Dans un quotient, les exposants du dénominateur se retranchent.',
`Exposants de $(M ; L ; T)$ : $(${[2, 3, 4].map((i) => A[i]).join(' ; ')})$ et $(${[2, 3, 4].map((i) => B[i]).join(' ; ')})$.\n\n${op > 0 ? 'On les additionne' : 'On retranche les seconds aux premiers'} : $(${res.join(' ; ')})$.\n\nUn exposant $0$ signifie que la grandeur de base n'intervient pas.`, { placeholder: '(a ; b ; c)' });
};
const affine = () => {
const k = pick(['r', 'i', 'c', 'l']); let a, h, v, d, t;
if (k === 'r') { const q = pick([3, 4, 5, 6, 10]); a = q * q; h = pick([-1, 1, 0.5, 2]) * 2 * q / 100 * pick([1, 5]); v = q + h / (2 * q); t = ['\\sqrt{x}', `f'(x) = \\dfrac{1}{2\\sqrt{x}}$, donc $f'(${a}) = \\dfrac{1}{${2 * q}}`, q, h / (2 * q)]; }
if (k === 'i') { a = pick([1, 2, 5, 10]); h = a * pick([-0.02, 0.01, 0.02, 0.03, 0.05]); v = 1 / a - h / (a * a); t = ['\\dfrac{1}{x}', `f'(x) = -\\dfrac{1}{x^{2}}$, donc $f'(${a}) = -${nb(1 / a / a)}`, 1 / a, -h / (a * a)]; }
if (k === 'c') { a = pick([2, 3, 4, 5, 10]); h = pick([-0.02, 0.01, 0.02, 0.03, -0.01]); v = a ** 3 + 3 * a * a * h; t = ['x^{3}', `f'(x) = 3x^{2}$, donc $f'(${a}) = ${3 * a * a}`, a ** 3, 3 * a * a * h]; }
if (k === 'l') { a = 1; h = pick([-0.04, -0.03, 0.02, 0.03, 0.05, 0.01]); v = h; t = ['\\ln x', 'f\'(x) = \\dfrac{1}{x}$, donc $f\'(1) = 1', 0, h]; }
v = arr(v, 6); if (arr(v, 6) !== arr(v, 5)) return affine();
return ex('Approcher une valeur par la tangente', 'Utiliser l\'approximation affine', `On pose $f(x) = ${t[0]}$. **Sans calculatrice**, on remplace la courbe de $f$ par sa tangente au point d'abscisse $${a}$.\n\n**Quelle valeur approchée de $f(${nb(arr(a + h, 6))})$ obtient-on ?**`, v,
`Écris $${nb(arr(a + h, 6))} = ${a} ${h < 0 ? '-' : '+'} ${nb(arr(Math.abs(h), 6))}$.`, '$f(a + h) \\approx f(a) + f\'(a)\\,h$.',
`Ici $a = ${a}$ et $h = ${nb(arr(h, 6))}$. $${t[1]}$.\n\n${k === 'l' ? `$f(1) = 0$, donc $f(${nb(arr(a + h, 6))}) \\approx f'(1)\\,h = ${nb(v)}$.` : `$f(${nb(arr(a + h, 6))}) \\approx ${nb(arr(t[2], 6))} ${t[3] < 0 ? '-' : '+'} ${nb(arr(Math.abs(t[3]), 6))} = ${nb(v)}$.`}\n\nL'approximation est bonne parce que $h$ est petit : la courbe et sa tangente sont presque confondues près du point de contact.`);
};
const petiteVar = () => {
const [q, n, R] = pick([['Le débit dans un vaisseau est proportionnel à la puissance $4$ de son rayon', 4, 'rayon'], ['Le volume d\'une cellule sphérique est proportionnel au cube de son rayon', 3, 'rayon'], ['La section d\'une artère est proportionnelle au carré de son rayon', 2, 'rayon'], ['La période d\'oscillation d\'un capteur est proportionnelle à la racine carrée de sa masse', 0.5, 'masse'], ['La résistance d\'un vaisseau est inversement proportionnelle à la puissance $4$ de son rayon', -4, 'rayon']]), d = pick(n === 0.5 ? [2, 4, 6] : [0.5, 1, 1.5, 2]), s = pick([-1, 1]), v = arr(n * d * s, 4), g = q.match(/^(?:Le|La) (\S+)/)[1], fem = /^La/.test(q);
return ex('Effet d\'une petite variation', 'Approcher une variation relative', `${q}. ${R === 'masse' ? 'La masse' : 'Le rayon'} ${s > 0 ? 'augmente' : 'diminue'} de $${nb(d)}$ %.\n\n**D'environ combien de pour cent varie ${fem ? 'la' : 'le'} ${g} ?**\n\n*Utilise l'approximation à l'ordre $1$. Réponse positive pour une hausse, négative pour une baisse.*`, v,
'Une petite variation relative est multipliée par l\'exposant.', '$(1 + x)^{\\alpha} \\approx 1 + \\alpha x$ quand $x$ est proche de $0$.',
`Ici l'exposant est $${nb(n)}$ et la variation relative est $${nb(d * s)}$ %.\n\n$${nb(n)} \\times ${s < 0 ? `(${nb(-d)})` : nb(d)} = ${nb(v)}$ %.\n\nCette règle ne vaut que pour de petites variations : si ${R === 'masse' ? 'la masse' : 'le rayon'} était divisé${R === 'masse' ? 'e' : ''} par deux, il faudrait revenir à la formule exacte.`);
};
const jugerDim = () => juger('Homogénéité d\'une formule : juger des affirmations', 'Contrôler une formule par ses dimensions', 'On note $L$, $M$, $T$ les dimensions d\'une longueur, d\'une masse et d\'une durée. $R$ est un rayon, $v$ une vitesse, $t$ une durée, $V$ un volume, $Q$ un débit (volume par unité de temps).',
() => [
P('La formule $V = \\dfrac{4}{3}\\pi R^{3}$ est homogène.', true, 'Les deux membres sont en $L^{3}$ ; $\\dfrac{4}{3}\\pi$ est sans dimension.'),
P('$\\dfrac{V}{Q}$ est une durée.', true, '$\\dfrac{L^{3}}{L^{3}\\,T^{-1}} = T$ : c\'est le temps nécessaire pour renouveler le volume.'),
P('Dans $C = C_0e^{-kt}$, la constante $k$ a pour dimension $T^{-1}$.', true, 'L\'exposant $kt$ doit être sans dimension.'),
P('$\\pi R^{2}v$ peut être un débit.', true, '$L^{2} \\times L\\,T^{-1} = L^{3}\\,T^{-1}$.'),
P('Une clairance, en L/h, a la même dimension qu\'un débit.', true, 'C\'est un volume par unité de temps : $L^{3}\\,T^{-1}$.'),
P('L\'aire de la surface d\'une sphère peut être donnée par $4\\pi R$.', false, '$4\\pi R$ est une longueur. Une aire est en $L^{2}$ : la formule est $4\\pi R^{2}$.'),
P('On peut additionner $vt$ et $R^{2}$.', false, '$vt$ est une longueur et $R^{2}$ une aire : la somme n\'a pas de sens.'),
P('Si une formule est homogène, elle est forcément juste.', false, 'L\'analyse dimensionnelle ne voit pas les coefficients sans dimension.'),
P('$\\ln(V)$, où $V$ est un volume en litres, a une dimension bien définie : celle d\'un volume.', false, 'L\'argument d\'un logarithme doit être sans dimension : on écrit plutôt $\\ln\\left(\\dfrac{V}{V_0}\\right)$.'),
P('Une accélération a pour dimension $L\\,T^{-1}$.', false, 'C\'est une vitesse divisée par une durée : $L\\,T^{-2}$.')
], 'Remplace chaque grandeur par sa dimension.', 'On n\'additionne que des termes de même dimension ; l\'argument de $\\exp$ et de $\\ln$ est sans dimension.');
const partielle = () => {
const D = pick([100, 200, 300, 400, 500]), V = pick([10, 20, 25, 40, 50]), q = pick([0, 1, 2]);
if (q === 2) { const m = pick([54, 60, 64, 70, 80, 90, 100]), h = pick([1.5, 1.6, 1.7, 1.8, 1.9, 2]), w = -2 * m / h ** 3; if (!clair(w, 1) || m / h ** 2 < 18 || m / h ** 2 > 36) return partielle(); return ex('Dérivée partielle de l\'indice de masse corporelle', 'Calculer une dérivée partielle', `L'indice de masse corporelle est $I(m, h) = \\dfrac{m}{h^{2}}$, avec $m$ en kg et $h$ en m.\n\n**Calcule $\\dfrac{\\partial I}{\\partial h}$ pour $m = ${m}$ et $h = ${nb(h)}$.**${calc(1)}`, arr(w, 1), 'On dérive par rapport à $h$ : $m$ est traitée comme une constante.', '$\\dfrac{1}{h^{2}} = h^{-2}$ a pour dérivée $-2h^{-3}$.', `$\\dfrac{\\partial I}{\\partial h} = -\\dfrac{2m}{h^{3}} = -\\dfrac{2 \\times ${m}}{${nb(h)}^{3}} ${eg(w, 1)}$.\n\nLe signe négatif est logique : à masse égale, une personne plus grande a un indice plus faible.`); }
const v = q ? 1 / V : -D / (V * V); if (arr(v, 4) !== G.roundNum(v, 8)) return partielle();
return ex('Dérivée partielle d\'une concentration', 'Calculer une dérivée partielle', `La concentration après l'injection d'une dose $D$ (en mg) dans un volume $V$ (en L) est $C(D, V) = \\dfrac{D}{V}$.\n\n**Calcule $\\dfrac{\\partial C}{\\partial ${q ? 'D' : 'V'}}$ pour $D = ${D}$ et $V = ${V}$.**`, v,
`On dérive par rapport à $${q ? 'D' : 'V'}$ : l'autre variable est traitée comme une constante.`, q ? '$\\dfrac{D}{V} = \\dfrac{1}{V} \\times D$ : c\'est une fonction linéaire de $D$.' : 'La dérivée de $\\dfrac{1}{V}$ est $-\\dfrac{1}{V^{2}}$.',
q ? `$\\dfrac{\\partial C}{\\partial D} = \\dfrac{1}{V} = \\dfrac{1}{${V}} = ${nb(v)}$.\n\nUn milligramme de plus augmente la concentration de $${nb(v)}$ mg/L, quelle que soit la dose.` : `$\\dfrac{\\partial C}{\\partial V} = -\\dfrac{D}{V^{2}} = -\\dfrac{${D}}{${V}^{2}} = ${nb(v)}$.\n\nLe signe négatif est logique : pour une même dose, un volume plus grand donne une concentration plus faible.`);
};
const quadra = () => {
const [a, b] = pick([[3, 4], [6, 8], [5, 12], [0.3, 0.4], [0.6, 0.8], [1.5, 2], [0.9, 1.2], [8, 15]]), S = arr(Math.hypot(a, b), 4), [q, u, m] = pick([['Un trou anionique simplifié est la différence de deux dosages', 'mmol/L', 'différence'], ['Une masse totale est la somme de deux pesées', 'mg', 'somme'], ['Une durée totale est la somme de deux durées chronométrées', 's', 'somme']]), t = Math.random() < 0.5; if (u === 'mmol/L' && b > 2) return quadra();
return ex(t ? 'Incertitude-type d\'une somme ou d\'une différence' : 'Incertitude maximale ou incertitude-type ?', 'Combiner des incertitudes-types', `${q}, réalisé${/pesées|durées/.test(q) ? 'e' : ''}s indépendamment, d'incertitudes-types (écarts types) $${nb(a)}$ et $${nb(b)}$ ${u}.\n\n**${t ? `Quelle est l'incertitude-type de la ${m} ?` : `Donne le couple (incertitude-type de la ${m} ; somme des deux incertitudes).`}**`, t ? S : `(${txt(S)} ; ${txt(arr(a + b, 4))})`,
'Pour des erreurs indépendantes, ce ne sont pas les écarts types qui s\'additionnent.', `$\\sigma = \\sqrt{\\sigma_x^{2} + \\sigma_y^{2}}$, pour une somme comme pour une différence.`,
`$\\sqrt{${nb(a)}^{2} + ${nb(b)}^{2}} = \\sqrt{${nb(arr(a * a + b * b, 4))}} = ${nb(S)}$ ${u}.\n\nLa somme des deux valeurs, $${nb(arr(a + b, 4))}$ ${u}, est plus grande : elle correspond au cas le plus défavorable, où les deux erreurs vont dans le même sens.`, t ? {} : { placeholder: '(incertitude-type ; somme)' });
};
const dimConst = () => {
const [f, t, res, s] = pick([['F = 6\\pi\\eta Rv', 'force de frottement $F$ sur une petite sphère de rayon $R$ et de vitesse $v$, viscosité $\\eta$', [1, -1, -1], ['\\eta', '\\dfrac{F}{Rv}', '\\dfrac{M\\,L\\,T^{-2}}{L \\times L\\,T^{-1}}']], ['\\Delta P = \\mathcal{R}\\,Q', 'perte de pression $\\Delta P$ dans un vaisseau de débit $Q$, résistance $\\mathcal{R}$', [1, -4, -1], ['\\mathcal{R}', '\\dfrac{\\Delta P}{Q}', '\\dfrac{M\\,L^{-1}\\,T^{-2}}{L^{3}\\,T^{-1}}']], ['x^{2} = 2\\mathcal{D}t', 'distance $x$ parcourue par diffusion en une durée $t$, coefficient de diffusion $\\mathcal{D}$', [0, 2, -1], ['\\mathcal{D}', '\\dfrac{x^{2}}{2t}', '\\dfrac{L^{2}}{T}']], ['\\Delta P = \\dfrac{2\\gamma}{R}', 'surpression $\\Delta P$ dans une alvéole de rayon $R$, tension superficielle $\\gamma$', [1, 0, -2], ['\\gamma', '\\dfrac{R\\,\\Delta P}{2}', 'L \\times M\\,L^{-1}\\,T^{-2}']], ['F = kx', 'force $F$ d\'un ressort allongé de $x$, raideur $k$', [1, 0, -2], ['k', '\\dfrac{F}{x}', '\\dfrac{M\\,L\\,T^{-2}}{L}']], ['P = \\rho gh', 'pression $P$ sous une hauteur $h$ de liquide de masse volumique $\\rho$, pesanteur $g$', [0, 1, -2], ['g', '\\dfrac{P}{\\rho h}', '\\dfrac{M\\,L^{-1}\\,T^{-2}}{M\\,L^{-3} \\times L}']], ['Q = \\mathcal{K}S\\,\\Delta P', 'débit $Q$ filtré à travers une membrane d\'aire $S$ sous une pression $\\Delta P$, perméabilité $\\mathcal{K}$', [-1, 2, 1], ['\\mathcal{K}', '\\dfrac{Q}{S\\,\\Delta P}', '\\dfrac{L^{3}\\,T^{-1}}{L^{2} \\times M\\,L^{-1}\\,T^{-2}}']], ['F = \\mathcal{T}\\ell', 'force $F$ exercée sur le bord d\'une membrane de longueur $\\ell$, tension $\\mathcal{T}$', [1, 0, -2], ['\\mathcal{T}', '\\dfrac{F}{\\ell}', '\\dfrac{M\\,L\\,T^{-2}}{L}']], ['N = \\mathcal{P}S\\,t', 'nombre $N$ de molécules (sans dimension) traversant une aire $S$ pendant $t$, flux $\\mathcal{P}$', [0, -2, -1], ['\\mathcal{P}', '\\dfrac{N}{S\\,t}', '\\dfrac{1}{L^{2} \\times T}']], ['E = \\dfrac{1}{2}\\mathcal{C}P^{2}', 'énergie $E$ stockée dans une artère de compliance $\\mathcal{C}$ sous la pression $P$ ; une énergie est en $M\\,L^{2}\\,T^{-2}$', [-1, 4, 2], ['\\mathcal{C}', '\\dfrac{2E}{P^{2}}', '\\dfrac{M\\,L^{2}\\,T^{-2}}{M^{2}\\,L^{-2}\\,T^{-4}}']]]);
return ex('Dimension d\'une constante physique', 'Déterminer une dimension', `Une formule est donnée : $${f}$ (${t}).\n\nRappel : une force est en $M\\,L\\,T^{-2}$, une pression en $M\\,L^{-1}\\,T^{-2}$, un débit en $L^{3}\\,T^{-1}$.\n\n**La dimension de $${s[0]}$ s'écrit $M^{a}\\,L^{b}\\,T^{c}$. Donne le triplet $(a ; b ; c)$.**`, tri(res),
`Isole d'abord $${s[0]}$ dans la formule.`, 'Remplace ensuite chaque grandeur par sa dimension ; les nombres n\'en ont pas.',
`$${s[0]} = ${s[1]}$, de dimension $${s[2]}$.\n\nEn regroupant les exposants : $(a ; b ; c) = (${res.join(' ; ')})$.\n\nDeux formules homogènes doivent donner la même dimension pour la même constante : c'est un bon moyen de contrôler un formulaire.`, { placeholder: '(a ; b ; c)' });
};
const jugerIncert = () => {
const x = pick([20, 40, 50, 80]), px = pick([1, 2, 3, 4]), y = pick([2, 4, 5, 10]), py = pick([1, 2, 3, 5]), dx = x * px / 100, dy = y * py / 100;
if (px === py) return jugerIncert();
return juger('Propager une incertitude : juger des affirmations', 'Combiner des incertitudes maximales', `On mesure $x = ${x}$ à $${px}$ % près et $y = ${y}$ à $${py}$ % près (même unité). On cherche les incertitudes **maximales**, à l'ordre $1$.`,
() => [
C((z) => `L'incertitude absolue sur $x$ est $${z}$.`, dx, [px, arr(x * px, 3)], `$${nb(px / 100)} \\times ${x} = ${nb(arr(dx, 4))}$.`),
C((z) => `L'incertitude absolue sur $x - y$ est $${z}$.`, arr(dx + dy, 4), [arr(Math.abs(dx - dy), 4), px + py], `Pour une différence, les incertitudes absolues s'ajoutent : $${nb(arr(dx, 4))} + ${nb(arr(dy, 4))} = ${nb(arr(dx + dy, 4))}$.`),
C((z) => `L'incertitude relative sur $xy$ est de $${z}$ %.`, px + py, [px * py, Math.max(px, py)], `Pour un produit, les incertitudes relatives s'ajoutent : $${px} + ${py} = ${px + py}$.`),
C((z) => `L'incertitude relative sur $\\dfrac{x}{y}$ est de $${z}$ %.`, px + py, [Math.abs(px - py), arr(px / py, 1)], `Pour un quotient aussi, elles s'ajoutent : $${px} + ${py} = ${px + py}$.`),
C((z) => `L'incertitude relative sur $x^{3}$ est de $${z}$ %.`, 3 * px, [px, px ** 3 === 3 * px ? px + 1 : px ** 3], `L'exposant multiplie l'incertitude relative : $3 \\times ${px} = ${3 * px}$.`),
C((z) => `L'incertitude relative sur $\\sqrt{y}$ est de $${z}$ %.`, py / 2, [py, 2 * py], `$\\sqrt{y} = y^{1/2}$ : l'incertitude relative est divisée par $2$.`)
], 'Somme ou différence : raisonne en absolu. Produit, quotient ou puissance : raisonne en relatif.', '$\\dfrac{\\Delta f}{f} = |a|\\dfrac{\\Delta x}{x} + |b|\\dfrac{\\Delta y}{y}$ pour $f = k\\,x^{a}y^{b}$.');
};
const chaineIncert = () => {
const D = pick([200, 400, 500, 600]), V = pick([20, 25, 40, 50]), pD = pick([1, 2, 3]), pV = pick([4, 5, 6]), C0 = D / V;
return travail({
sujet: 'incertitude sur une concentration', corriger: Math.random() < 0.5 && '**Quelle est la bonne incertitude absolue sur la concentration, en mg/L ?**',
intro: `On dissout $${D}$ mg de médicament A (à $${nb(D * pD / 100)}$ mg près) dans $${V}$ L (à $${nb(V * pV / 100)}$ L près). On cherche l'incertitude maximale sur $C = \\dfrac{D}{V}$, à l'ordre $1$.`,
etapes: [
{ juste: () => arr(C0, 4), dire: (v) => `concentration : $${D} \\div ${V} = ${nb(v[0])}$ mg/L` },
{ juste: () => pD, faux: () => arr(D * pD / 100, 4), dire: (v, f) => (f ? `incertitude relative sur $D$, en pour cent, lue dans l'énoncé : $${nb(v[1])}$` : `incertitude relative sur $D$, en pour cent : $${nb(D * pD / 100)} \\div ${D} \\times 100 = ${v[1]}$`), pourquoi: `$${nb(D * pD / 100)}$ mg est l'incertitude **absolue** sur $D$. On la divise par $${D}$, puis on multiplie par $100$.` },
{ juste: () => pV, faux: () => arr(V * pV / 100, 4), dire: (v, f) => (f ? `incertitude relative sur $V$, en pour cent, lue dans l'énoncé : $${nb(v[2])}$` : `incertitude relative sur $V$, en pour cent : $${nb(V * pV / 100)} \\div ${V} \\times 100 = ${v[2]}$`), pourquoi: `$${nb(V * pV / 100)}$ L est l'incertitude **absolue** sur $V$. On la divise par $${V}$, puis on multiplie par $100$.` },
{ juste: (v) => arr(v[1] + v[2], 4), faux: (v) => v[2] - v[1], dire: (v, f) => (f ? `incertitude relative sur le quotient, en pour cent : $${nb(v[2])} - ${nb(v[1])} = ${nb(v[3])}$` : `incertitude relative sur le quotient, en pour cent : $${nb(v[1])} + ${nb(v[2])} = ${nb(v[3])}$`), pourquoi: 'Pour un quotient aussi, les incertitudes relatives **s\'ajoutent** : on ne connaît pas le signe des erreurs et l\'on envisage le pire des cas.' },
{ juste: (v) => arr(v[0] * v[3] / 100, 4), faux: (v) => arr(v[3] / 100, 4), dire: (v, f) => (f ? `incertitude absolue : $${nb(v[3])} \\div 100 = ${nb(v[4])}$` : `incertitude absolue : $${nb(v[0])} \\times ${nb(v[3])} \\div 100 = ${nb(v[4])}$`), pourquoi: 'Une incertitude relative doit être multipliée par la **valeur** pour donner une incertitude absolue, en mg/L.' }
],
indice: 'Quotient : raisonne avec les incertitudes relatives.', indice2: '$\\dfrac{\\Delta C}{C} = \\dfrac{\\Delta D}{D} + \\dfrac{\\Delta V}{V}$, puis $\\Delta C = C \\times \\dfrac{\\Delta C}{C}$.',
controle: `Le volume, mesuré à $${pV}$ % près, apporte la plus grande part de l'incertitude : c'est lui qu'il faudrait mesurer plus finement.`
});
};
const exposants = () => {
const [nom, X, Y, Z, a, b, eq] = pick([
['la vitesse $v$ de l\'onde de pouls dépend de la rigidité $E$ de l\'artère (en $M\\,L^{-1}\\,T^{-2}$) et de la masse volumique $\\rho$ du sang (en $M\\,L^{-3}$)', 'v', 'E', '\\rho', 0.5, -0.5, 'Pour $T$ : $-1 = -2a$, donc $a = 0{,}5$. Pour $M$ : $0 = a + b$, donc $b = -0{,}5$. Contrôle avec $L$ : $-a - 3b = -0{,}5 + 1{,}5 = 1$, l\'exposant attendu pour une vitesse.'],
['la période $\\theta$ (en $T$) d\'un capteur à ressort dépend de sa masse $m$ (en $M$) et de sa raideur $k$ (en $M\\,T^{-2}$)', '\\theta', 'm', 'k', 0.5, -0.5, 'Pour $T$ : $1 = -2b$, donc $b = -0{,}5$. Pour $M$ : $0 = a + b$, donc $a = 0{,}5$.'],
['la vitesse $v$ d\'un jet de liquide dépend de la pression $P$ (en $M\\,L^{-1}\\,T^{-2}$) et de la masse volumique $\\rho$ (en $M\\,L^{-3}$)', 'v', 'P', '\\rho', 0.5, -0.5, 'Pour $T$ : $-1 = -2a$, donc $a = 0{,}5$. Pour $M$ : $0 = a + b$, donc $b = -0{,}5$. Contrôle avec $L$ : $-a - 3b = 1$.'],
['la durée $t$ (en $T$) d\'une diffusion dépend de la distance $d$ (en $L$) et du coefficient de diffusion $\\mathcal{D}$ (en $L^{2}\\,T^{-1}$)', 't', 'd', '\\mathcal{D}', 2, -1, 'Pour $T$ : $1 = -b$, donc $b = -1$. Pour $L$ : $0 = a + 2b$, donc $a = 2$.'],
['la durée $t$ (en $T$) d\'une chute dépend de la hauteur $h$ (en $L$) et de la pesanteur $g$ (en $L\\,T^{-2}$)', 't', 'h', 'g', 0.5, -0.5, 'Pour $T$ : $1 = -2b$, donc $b = -0{,}5$. Pour $L$ : $0 = a + b$, donc $a = 0{,}5$.'],
['l\'énergie $E$ (en $M\\,L^{2}\\,T^{-2}$) d\'un objet en mouvement dépend de sa masse $m$ (en $M$) et de sa vitesse $v$ (en $L\\,T^{-1}$)', 'E', 'm', 'v', 1, 2, 'Pour $M$ : $a = 1$. Pour $L$ : $b = 2$. Contrôle avec $T$ : $-b = -2$.'],
['le débit $Q$ (en $L^{3}\\,T^{-1}$) dépend de la vitesse $v$ (en $L\\,T^{-1}$) et du rayon $R$ (en $L$)', 'Q', 'v', 'R', 1, 2, 'Pour $T$ : $-1 = -a$, donc $a = 1$. Pour $L$ : $3 = a + b$, donc $b = 2$.'],
['la pression $P$ (en $M\\,L^{-1}\\,T^{-2}$) due à un écoulement dépend de la masse volumique $\\rho$ (en $M\\,L^{-3}$) et de la vitesse $v$ (en $L\\,T^{-1}$)', 'P', '\\rho', 'v', 1, 2, 'Pour $M$ : $a = 1$. Pour $T$ : $-2 = -b$, donc $b = 2$. Contrôle avec $L$ : $-3a + b = -1$.'],
['la fréquence $f$ (en $T^{-1}$) d\'un capteur à ressort dépend de sa masse $m$ (en $M$) et de sa raideur $k$ (en $M\\,T^{-2}$)', 'f', 'm', 'k', -0.5, 0.5, 'Pour $T$ : $-1 = -2b$, donc $b = 0{,}5$. Pour $M$ : $0 = a + b$, donc $a = -0{,}5$.'],
['l\'accélération $\\gamma$ (en $L\\,T^{-2}$) dans une centrifugeuse dépend de la vitesse $v$ (en $L\\,T^{-1}$) et du rayon $R$ (en $L$)', '\\gamma', 'v', 'R', 2, -1, 'Pour $T$ : $-2 = -a$, donc $a = 2$. Pour $L$ : $1 = a + b$, donc $b = -1$.']]);
return ex('Trouver une loi par ses dimensions', 'Exploiter l\'homogénéité', `On suppose que ${nom}, sous la forme $${X} = k_0\\,${Y}^{a}\\,${Z}^{b}$, où $k_0$ est un nombre sans dimension.\n\n**Donne le couple $(a ; b)$.**`, `(${txt(a)} ; ${txt(b)})`,
'Écris la dimension du membre de droite, avec les exposants inconnus.', 'Les exposants de $M$, de $L$ et de $T$ doivent être les mêmes des deux côtés : cela donne un petit système.',
`${eq}\n\nDonc $(a ; b) = (${nb(a)} ; ${nb(b)})$.\n\nL'analyse dimensionnelle ne donne pas la valeur de $k_0$ : il faut une expérience ou une démonstration.`, { placeholder: '(a ; b)' });
};
const precision = () => {
const [q, n, x] = pick([['le débit d\'un vaisseau, proportionnel à $R^{4}$', 4, 'le rayon $R$'], ['le volume d\'une cellule sphérique, proportionnel à $R^{3}$', 3, 'le rayon $R$'], ['la section d\'une artère, proportionnelle à $R^{2}$', 2, 'le rayon $R$'], ['une énergie cinétique, proportionnelle à $v^{2}$', 2, 'la vitesse $v$']]), p = pick([6, 8, 10, 12, 2, 4]), m = pick([2, 2.5, 3, 4, 5, 8]), U = /vitesse/.test(x) ? 'm/s' : /cellule/.test(q) ? 'µm' : 'mm', v = p / n, d = m * v / 100, a = Math.random() < 0.5;
if (arr(v, 2) !== G.roundNum(v, 8) || arr(d, 4) !== G.roundNum(d, 8)) return precision();
return ex('Précision nécessaire sur une mesure', 'Remonter à la précision d\'une donnée', `On veut connaître ${q}, à $${p}$ % près. On mesure ${x}, qui vaut environ $${nb(m)}$ ${U}.\n\n**${a ? 'Avec quelle précision relative, en pourcentage, faut-il faire cette mesure ?' : `Quelle incertitude absolue maximale, en ${U}, peut-on accepter sur cette mesure ?`}**\n\n*Raisonner à l'ordre $1$.*`, a ? v : d,
'L\'incertitude relative du résultat est un multiple de celle de la mesure.', `$\\dfrac{\\Delta f}{f} = ${n}\\,\\dfrac{\\Delta x}{x}$ : divise l'incertitude voulue par $${n}$.`,
`Incertitude relative acceptable sur la mesure : $\\dfrac{${p}}{${n}} = ${nb(v)}$ %.\n\n${a ? '' : `En valeur absolue : $${nb(v / 100)} \\times ${nb(m)} = ${nb(arr(d, 4))}$ ${U}.\n\n`}Plus l'exposant est grand, plus la mesure doit être fine.`);
};
const jugerFormule = () => {
const [f, a, b, c, nom, X] = pick([['\\dfrac{x^{2}y}{z}', 2, 1, 1, 'x^{2}y/z', 'x'], ['\\dfrac{x\\,y^{2}}{\\sqrt{z}}', 1, 2, 0.5, '', 'y'], ['\\dfrac{x^{4}y}{z}', 4, 1, 1, '', 'x'], ['\\dfrac{x\\,y}{z^{2}}', 1, 1, 2, '', 'z']]), [p, q, s] = melange([1, 2, 3, 4]).slice(0, 3), t = a * p + b * q + c * s, l = [a * p, b * q, c * s], M = Math.max(...l);
if (l.filter((x) => x === M).length > 1) return jugerFormule();
const v = 'xyz'[l.indexOf(M)], val = pick([50, 100, 200]);
return juger('Bilan d\'incertitude : juger des affirmations', 'Analyser les sources d\'incertitude', `Une grandeur biologique se calcule par $f = ${f}$, où $x$, $y$ et $z$ sont strictement positifs et mesurés à $${p}$ %, $${q}$ % et $${s}$ % près. On trouve $f = ${val}$. On cherche l'incertitude **maximale**, à l'ordre $1$.`,
() => [
C((y) => `L'incertitude relative sur $f$ est de $${y}$ %.`, t, [p + q + s, Math.abs(a * p + b * q - c * s)], `$${nb(a)} \\times ${p} + ${nb(b)} \\times ${q} + ${nb(c)} \\times ${s} = ${nb(t)}$.`),
C((y) => `L'incertitude absolue sur $f$ est $${y}$.`, arr(val * t / 100, 4), [t, arr(val * (p + q + s) / 100, 4)], `$${nb(t / 100)} \\times ${val} = ${nb(arr(val * t / 100, 4))}$.`),
Ct((y) => `C'est la mesure de $${y}$ qui apporte la plus grande part de l'incertitude.`, v, 'xyz'.split('').filter((y) => y !== v), `Contributions : $${nb(l[0])}$ % pour $x$, $${nb(l[1])}$ % pour $y$, $${nb(l[2])}$ % pour $z$.`),
P('Comme $z$ est au dénominateur, son incertitude diminue celle de $f$.', false, 'On prend les valeurs absolues : une incertitude s\'ajoute toujours.'),
P('Si toutes les mesures étaient deux fois plus précises, l\'incertitude relative sur $f$ serait divisée par $2$.', true, 'Chaque contribution serait divisée par $2$.'),
P('Répéter la mesure de $x$ corrige aussi un défaut de réglage de l\'appareil.', false, 'Un défaut de réglage est une erreur systématique : la moyenne ne la réduit pas.')
], 'Calcule la contribution de chaque variable, avec son exposant.', '$\\dfrac{\\Delta f}{f} = |a|\\dfrac{\\Delta x}{x} + |b|\\dfrac{\\Delta y}{y} + |c|\\dfrac{\\Delta z}{z}$.');
};
const diffRel = () => {
let a, b, da, db, v; do { a = 10 * rnd(12, 30); b = a - rnd(4, 30); da = pick([1, 2, 3]); db = pick([1, 2, 3]); v = 100 * (da + db) / (a - b); } while (!clair(v, 1) || v > 90);
const [q, u] = pick([['La masse d\'un prélèvement s\'obtient par différence : tube plein, puis tube vide', 'mg'], ['Un volume prélevé s\'obtient par différence entre deux lectures', 'µL']]);
return ex('Une petite différence de grandes valeurs', 'Mesurer une perte de précision', `${q}. On lit $${a} \\pm ${da}$ ${u}, puis $${b} \\pm ${db}$ ${u} (incertitudes maximales).\n\n**Quelle est l'incertitude relative sur la différence, en pourcentage ?**${calc(1)}`, arr(v, 1),
'Pour une différence, travaille d\'abord avec les incertitudes absolues.', 'Les incertitudes absolues s\'ajoutent ; divise ensuite par la valeur de la différence.',
`Différence : $${a} - ${b} = ${a - b}$ ${u}. Incertitude absolue : $${da} + ${db} = ${da + db}$ ${u}.\n\nIncertitude relative : $\\dfrac{${da + db}}{${a - b}} ${eg((da + db) / (a - b), 3)}$, soit $${nb(arr(v, 1))}$ %.\n\nChaque lecture était pourtant précise, à $${nb(arr(100 * da / a, 1))}$ % près environ pour la première. Il vaut mieux mesurer directement une petite quantité quand c'est possible.`);
};
const repeter = () => {
const s = pick([2, 3, 4, 5, 6, 8, 10, 12]), c = pick([0.5, 1, 1.5, 2, 2.5]), x = (s / c) ** 2;
if (x < 3 || x > 150) return repeter();
const n = Math.ceil(x - 1e-9);
return ex('Combien de mesures répéter ?', 'Réduire une incertitude aléatoire', `Une mesure de pression a une incertitude-type de $${s}$ mmHg, due à des erreurs aléatoires indépendantes. On fait la moyenne de $n$ mesures.\n\n**Quel est le plus petit $n$ pour lequel l'incertitude-type de la moyenne est au plus $${nb(c)}$ mmHg ?**`, n,
'L\'incertitude-type d\'une moyenne diminue quand on répète, mais lentement.', '$\\dfrac{\\sigma}{\\sqrt{n}} \\leq c$ équivaut à $n \\geq \\left(\\dfrac{\\sigma}{c}\\right)^{2}$.',
`$n \\geq \\left(\\dfrac{${s}}{${nb(c)}}\\right)^{2} ${eg(x, 2)}$, donc $n = ${n}$ mesures.\n\nPour diviser l'incertitude par $2$, il faut $4$ fois plus de mesures. Une erreur systématique, elle, ne diminuerait pas du tout.`, { placeholder: 'Un entier' });
};
const facteurPH = () => {
const a = arr(rnd(680, 760) / 100, 2), d = pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 1, 2]), b = arr(a - d, 2), v = 10 ** d; if (!clair(v, 1)) return facteurPH();
return ex('Baisse de pH et concentration', 'Utiliser le logarithme décimal', `Dans un liquide biologique, le pH passe de $${nb(a)}$ à $${nb(b)}$.\n\n**Par combien la concentration en ions $\\text{H}_3\\text{O}^{+}$ est-elle multipliée ?**${calc(1)}`, arr(v, 1),
'Exprime chaque concentration à l\'aide du pH.', '$[\\text{H}_3\\text{O}^{+}] = 10^{-\\text{pH}}$ : le quotient des concentrations est $10^{\\text{pH}_1 - \\text{pH}_2}$.',
`$\\dfrac{10^{-${nb(b)}}}{10^{-${nb(a)}}} = 10^{${nb(a)} - ${nb(b)}} = 10^{${nb(d)}} ${eg(v, 1)}$.\n\n${d === 1 || d === 2 ? 'Chaque unité de pH en moins multiplie la concentration par $10$.' : 'L\'échelle est logarithmique : une petite baisse de pH cache une forte hausse de la concentration.'}`.replace(/10\^\{1\}/, '10'));
};
const droite = (a, b) => `y = ${nb(a)}x ${b < 0 ? '-' : '+'} ${nb(Math.abs(b))}`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_pass-09'(tier) {
return tire(tier, { 1: [absDepuisRel, produitDim, affine, petiteVar], 2: [jugerDim, partielle, quadra, dimConst], 3: [jugerIncert, chaineIncert, chaineIncert, exposants, precision], 4: [jugerFormule, diffRel, repeter, facteurPH] });
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["pass-09"] = "b33a1a";
