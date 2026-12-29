// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSante.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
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
const DEDICATED = {
'sante-05'(t, id) {
const k = t === 1 ? R(0, 1) : t === 2 ? R(0, 2) : R(1, 4);
if (k === 0) {
const T = pick([2, 3, 4, 5, 6, 8, 12]), n = R(2, 5);
const m0 = pick([80, 160, 200, 320, 400, 640, 800]);
const m = rd(m0 / 2 ** n);
return Q(id, t, 'Demi-vie', 'Exploiter la demi-vie d\'un médicament',
`Un médicament a une demi-vie d'élimination de $${T}$ heures. On administre $${m0}\\ \\mathrm{mg}$. Quelle quantité, en $\\mathrm{mg}$, reste-t-il dans l'organisme au bout de $${n * T}$ heures ?`,
`$${D(m)}$`, [`$${D(m0 / (2 * n))}$`, `$${D(m0 - n * m0 / 4)}$`, `$${D(m * 2)}$`],
'À chaque demi-vie, la quantité restante est divisée par $2$.',
`$${n * T}$ heures correspondent à $${n}$ demi-vies.`,
`$${n * T} = ${n} \\times ${T}$, donc la quantité est divisée par $2^{${n}} = ${2 ** n}$ : $\\dfrac{${m0}}{${2 ** n}} = ${D(m)}\\ \\mathrm{mg}$.`, inp(m), 'Saisir le nombre seul, en mg.');
}
if (k === 1) {
const n = R(1, 13);
return Q(id, t, 'pH', 'Calculer un pH à partir de la concentration en ions oxonium',
`Une solution a une concentration en ions oxonium $[\\mathrm{H_3O^+}] = 10^{-${n}}\\ \\mathrm{mol/L}$. Quel est son pH, sachant que $\\mathrm{pH} = -\\log [\\mathrm{H_3O^+}]$ ?`,
`$${n}$`, [`$${-n}$`, `$${14 - n === n ? n + 1 : 14 - n}$`, `$${D(Math.LN10 * n, 2)}$`],
'$\\log(10^{a}) = a$.',
`$-\\log(10^{-${n}}) = -(-${n})$.`,
`$\\mathrm{pH} = -\\log(10^{-${n}}) = ${n}$.`, String(n));
}
if (k === 2) {
const T = pick([2, 3, 4, 5, 6, 8, 10, 12]);
const kk = Math.LN2 / T;
return Q(id, t, 'Constante d\'élimination', 'Relier demi-vie et constante d\'élimination',
`La concentration d'un médicament vérifie $C(t) = C_0\\,e^{-kt}$ ($t$ en heures) et sa demi-vie vaut $${T}$ h. Calculer $k$, en $\\mathrm{h^{-1}}$, arrondi au millième.`,
`$${D(kk, 3)}$`, [`$${D(T / Math.LN2, 3)}$`, `$${D(1 / (2 * T), 3)}$`, `$${D(Math.LN2 * T, 3)}$`],
'À $t = T_{1/2}$, on a $C(t) = \\dfrac{C_0}{2}$.',
`$e^{-k T} = \\dfrac{1}{2}$ donne $kT = \\ln 2$.`,
`$k = \\dfrac{\\ln 2}{${T}} \\approx ${D(kk, 3)}\\ \\mathrm{h^{-1}}$.`, inp(kk, 3));
}
if (k === 4) {
const r = pick([5, 8, 10, 12, 15, 20, 25]), m = pick([2, 3, 5, 10]), cq = rd(1 + r / 100);
let n = 1;
while (cq ** n < m) n++;
const xr = Math.log(m) / Math.log(cq);
return Q(id, t, 'Seuil de croissance bactérienne', 'Résoudre une inéquation $q^n \\geqslant m$ avec le logarithme',
`Une population de bactéries augmente de $${r}\\,\\%$ par heure. Au bout de combien d'heures entières aura-t-elle été multipliée par $${m}$ pour la première fois ?`,
`$${n}$`, [n - 1, n + 1, Math.round(100 * (m - 1) / r)].filter((v, i, a) => v !== n && a.indexOf(v) === i).map((v) => `$${v}$`),
`Chaque heure, la population est multipliée par $${D(cq)}$ : on cherche le plus petit entier $n$ tel que $${D(cq)}^n \\geqslant ${m}$.`,
`La fonction $\\ln$ est croissante : $n\\ln(${D(cq)}) \\geqslant \\ln(${m})$, avec $\\ln(${D(cq)}) > 0$.`,
`$n \\geqslant \\dfrac{\\ln(${m})}{\\ln(${D(cq)})} \\approx ${D(xr, 2)}$, donc la population est multipliée par $${m}$ pour la première fois au bout de $${n}$ heures.`, String(n));
}
const T = pick([2, 3, 4, 5, 6, 8]), p = pick([10, 20, 5]);
const tt = T * Math.log(100 / p) / Math.LN2;
return Q(id, t, 'Durée d\'élimination', 'Résoudre une équation avec le logarithme népérien',
`La concentration d'un médicament vérifie $C(t) = C_0\\,e^{-kt}$ avec une demi-vie de $${T}$ h. Au bout de combien d'heures la concentration ne vaut-elle plus que $${p}\\,\\%$ de $C_0$ ? Arrondir au dixième.`,
`$${D(tt, 1)}$`, [`$${D(T * 100 / p / 2, 1)}$`, `$${D(T * Math.log(p / 100) / -Math.LN2 / 2, 1)}$`, `$${D(tt + T, 1)}$`],
`On cherche $t$ tel que $e^{-kt} = ${D(p / 100)}$, avec $k = \\dfrac{\\ln 2}{${T}}$.`,
`Prendre le logarithme : $-kt = \\ln(${D(p / 100)})$.`,
`$t = \\dfrac{\\ln(${100 / p})}{k} = ${T} \\times \\dfrac{\\ln(${100 / p})}{\\ln 2} \\approx ${D(tt, 1)}$ h.`, inp(tt, 1));
}
};
const THEMES = {};
const LYC_EXCLUDE = {
'sante-05': /[Dd]érivée|dérivé|Croissances comparées|intérêts composés|[Pp]lacement/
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
'sante-05': ['TA5']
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
const arrondi = (d) => `\n\n*Arrondir ${ARR[d]}.*`;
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
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, t, o = {}) => `<text x="${R1(x)}" y="${R1(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 13}" fill="${o.c || INK}">${t}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = BLEU) => `<circle cx="${R1(x)}" cy="${R1(y)}" r="4" fill="${c}"/>`;
const dec = (v) => String(G.roundNum(v, 6)).replace('.', ',');
const repere = (xm, px, ym, py, nomX, nomY) => {
const w = 440, h = 270, X = (x) => 50 + x / xm * 370, Y = (y) => 225 - y / ym * 195;
let b = '';
for (let i = 0; i <= Math.round(xm / px); i++) b += L(X(i * px), Y(0), X(i * px), Y(ym), { c: SOFT, w: 0.5 }) + T(X(i * px), Y(0) + 17, dec(i * px), { c: SOFT });
for (let i = 0; i <= Math.round(ym / py); i++) b += L(X(0), Y(i * py), X(xm), Y(i * py), { c: SOFT, w: 0.5 }) + T(X(0) - 6, Y(i * py) + 4.5, dec(i * py), { a: 'end', c: SOFT });
b += L(X(0), Y(0), X(xm), Y(0)) + L(X(0), Y(0), X(0), Y(ym)) + T(X(xm), Y(0) + 36, nomX, { a: 'end' }) + T(X(0) - 40, 16, nomY, { a: 'start' });
return { X, Y, b, w, h };
};
const courbe = (g, f, a, b, c = BLEU) => { const p = []; for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; p.push(`${i ? 'L' : 'M'}${R1(g.X(x))},${R1(g.Y(f(x)))}`); } return `<path d="${p.join(' ')}" fill="none" stroke="${c}" stroke-width="2.4"/>`; };
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const resteDemiVies = () => {
const T0 = pick([2, 3, 4, 5, 6, 8, 12]), n = rnd(1, 4), D = pick([80, 160, 240, 400, 800]);
return ex('Quantité restante après plusieurs demi-vies', 'Diviser par deux à chaque demi-vie', `La demi-vie d'un médicament A est de $${T0}$ heures. L'organisme en contient $${D}$ mg.\n\n**Combien de milligrammes reste-t-il au bout de $${n * T0}$ heures ?**`, D / 2 ** n,
`Combien de demi-vies y a-t-il dans $${n * T0}$ heures ?`, 'À chaque demi-vie, la quantité est divisée par $2$.',
`$\\dfrac{${n * T0}}{${T0}} = ${n}$ : il s'est écoulé $${n}$ demi-vie${s(n)}.\n\nIl reste $\\dfrac{${D}}{${n > 1 ? `2^{${n}}` : 2}}${n > 1 ? ` = \\dfrac{${D}}{${2 ** n}}` : ''} = ${nb(D / 2 ** n)}$ mg, soit $${nb(100 / 2 ** n)}$ % de la quantité de départ.`);
};
const trouverDemiVie = () => {
const T0 = pick([1.5, 2, 2.5, 3, 4, 5, 6, 8]), n = rnd(2, 5), a = pick([1, 1.5, 2, 2.5, 3, 5]);
return ex('Demi-vie sans calculatrice', 'Compter les demi-vies entre deux dosages', `En $${nb(n * T0)}$ heures, la concentration d'un médicament passe de $${nb(a * 2 ** n)}$ à $${nb(a)}$ mg/L, avec une élimination exponentielle.\n\n**Quelle est la demi-vie, en heures ?**`, T0,
`Par combien la concentration a-t-elle été divisée ?`, `Écris ce nombre comme une puissance de $2$.`,
`$\\dfrac{${nb(a * 2 ** n)}}{${nb(a)}} = ${2 ** n} = 2^{${n}}$ : la concentration a été divisée $${n}$ fois par $2$.\n\nIl s'est donc écoulé $${n}$ demi-vies en $${nb(n * T0)}$ h : $T = \\dfrac{${nb(n * T0)}}{${n}} = ${nb(T0)}$ h.`);
};
const facteurPH = () => {
const dec1 = pick([0, 0.2, 0.4, 0.5]), sens = Math.random() < 0.5, [x, y, a, n] = pick([['le suc gastrique', 'le contenu de l\'intestin', rnd(1, 2), rnd(4, 5)], ['une urine', 'une autre urine', 5, 2], ['un vinaigre', 'une eau minérale', rnd(2, 3), 4], ['une solution A', 'une solution B', rnd(1, 7), rnd(2, 5)]]);
const p1 = arr(a + dec1, 1), p2 = arr(p1 + n, 1);
return ex('Comparer deux pH', 'Relier un écart de pH à un facteur', `On mesure un pH de $${nb(p1)}$ pour ${x} et de $${nb(p2)}$ pour ${y}. On rappelle que $[\\text{H}^{+}] = 10^{-\\text{pH}}$.\n\n${sens ? '**Par combien $[\\text{H}^{+}]$ est-elle divisée quand on passe du premier au second ?**' : '**Combien de fois $[\\text{H}^{+}]$ est-elle plus grande dans le premier que dans le second ?**'}`, 10 ** n,
'Le pH le plus petit correspond à la concentration la plus grande.', 'Une unité de pH correspond à un facteur $10$.',
`$\\dfrac{10^{-${nb(p1)}}}{10^{-${nb(p2)}}} = 10^{${nb(p2)} - ${nb(p1)}} = 10^{${n}} = ${nb(10 ** n)}$.\n\nUn écart de $${n}$ unités de pH correspond à un facteur $${nb(10 ** n)}$, et non à un facteur $${n}$.`, { placeholder: 'Un entier' });
};
const lireT = () => {
const T0 = pick([1, 1.5, 2, 2.5, 3, 4]), C0 = pick([4, 8, 20, 40, 60, 80]), g = repere(12, 1, C0, C0 / 8, 't (h)', 'C (mg/L)'), t1 = T0 < 3 ? pick([0, T0 * 2]) : 0;
const D = pick([100, 200, 500]) * 1, part = pick([2, 3, 4]);
return ex('Demi-vie lue sur une courbe', 'Lire une demi-vie et l\'utiliser', `La courbe donne la concentration d'un médicament après une injection de $${D}$ mg.${svg(g.w, g.h, `Courbe décroissante de concentration : C(0) = ${C0}, C(${dec(T0)}) = ${dec(C0 / 2)}, C(${dec(2 * T0)}) = ${dec(C0 / 4)}. Le temps est en heures, la concentration en mg/L.`, g.b + courbe(g, (t) => C0 * 2 ** (-t / T0), 0, 12) + dot(g.X(T0), g.Y(C0 / 2)))}**Au bout de combien d'heures aura-t-on éliminé $${nb(100 - 100 / 2 ** part)}$ % du médicament ?**`, part * T0,
'Lis d\'abord la demi-vie : au bout de combien de temps la concentration est-elle divisée par $2$ ?', `S'il est éliminé à $${nb(100 - 100 / 2 ** part)}$ %, il en reste $${nb(100 / 2 ** part)}$ %, c'est-à-dire $\\dfrac{1}{${2 ** part}}$.`,
`La concentration passe de $${C0}$ à $${nb(C0 / 2)}$ mg/L en $${nb(T0)}$ h : la demi-vie est de $${nb(T0)}$ h.\n\nIl reste $${nb(100 / 2 ** part)}$ %, soit $\\dfrac{1}{${2 ** part}} = \\left(\\dfrac{1}{2}\\right)^{${part}}$ : il faut $${part}$ demi-vies.\n\n$${part} \\times ${nb(T0)} = ${nb(part * T0)}$ h.`);
};
const jugerDemiVie = (tier) => {
const T0 = pick([2, 3, 4, 5, 6, 8]), C0 = pick([8, 16, 24, 40, 80]), k = arr(Math.log(2) / T0, 3), n = pick([3, 4]);
return juger('Demi-vie : juger des affirmations', 'Raisonner avec une demi-vie', `Un médicament a une demi-vie de $${T0}$ heures. Juste après une injection, sa concentration est de $${C0}$ mg/L. Son élimination est exponentielle.`,
() => [
C((y) => `Au bout de $${n * T0}$ h, la concentration est de $${y}$ mg/L.`, C0 / 2 ** n, [arr(C0 / (2 * n), 2), 0, C0 / 2 ** (n - 1)], `$${n}$ demi-vies : $\\dfrac{${C0}}{2^{${n}}} = ${nb(C0 / 2 ** n)}$ mg/L.`),
C((y) => `La constante d'élimination est $k \\approx ${y}$ h$^{-1}$.`, k, [arr(1 / T0, 3), arr(T0 * Math.log(2), 3)], `$k = \\dfrac{\\ln 2}{${T0}} \\approx ${nb(k)}$ h$^{-1}$.`),
C((y) => `Au bout de $${2 * T0}$ h, on a éliminé $${y}$ % du médicament.`, 75, [100, 50, 25], 'Il reste $\\dfrac{1}{4}$, soit $25$ % : on a éliminé $75$ %.'),
P('Si la dose injectée est doublée, la demi-vie est doublée.', false, 'La demi-vie $\\dfrac{\\ln 2}{k}$ ne dépend pas de la dose.'),
P(`Si la dose injectée est doublée, chaque concentration est atteinte $${T0}$ h plus tard.`, true, `Avec le double, il faut une demi-vie de plus, soit $${T0}$ h, pour revenir à la concentration de départ.`),
P('Un médicament de demi-vie plus courte a une constante d\'élimination plus grande.', true, '$k = \\dfrac{\\ln 2}{T}$ : quand $T$ diminue, $k$ augmente.'),
P(`Entre $${T0}$ h et $${2 * T0}$ h, la concentration baisse du même nombre de mg/L qu'entre $0$ et $${T0}$ h.`, false, `De $0$ à $${T0}$ h, elle baisse de $${C0 / 2}$ mg/L ; ensuite, de $${C0 / 4}$ mg/L seulement.`)
], 'Une demi-vie divise la concentration par $2$, quelle que soit la valeur de départ.', 'Fais un petit tableau : temps $0$, $T$, $2T$, $3T$… et concentrations.', tier === 2 ? 4 : 5);
};
const dilutionPH = () => {
let p, f, v; do { p = pick([1, 1.5, 2, 2.4, 3, 3.5]); f = pick([2, 3, 4, 5, 8, 20, 50, 100]); v = p + Math.log10(f); } while (v > 6 || !clair(v, 1));
return ex('pH après une dilution', 'Utiliser le logarithme décimal', `Une solution d'acide fort a un pH de $${nb(p)}$. On la dilue $${f}$ fois : $[\\text{H}^{+}]$ est divisée par $${f}$. On rappelle que $\\text{pH} = -\\log\\,[\\text{H}^{+}]$.\n\n**Quel est le nouveau pH ?**${f === 100 ? '' : calc(1)}`, arr(v, 1),
'Une dilution rend la solution moins acide : le pH augmente-t-il ou diminue-t-il ?', '$\\log\\dfrac{a}{b} = \\log a - \\log b$.',
`$-\\log\\dfrac{[\\text{H}^{+}]}{${f}} = -\\log\\,[\\text{H}^{+}] + \\log ${f} = ${nb(p)} + \\log ${f} ${eg(v, 1)}$.\n\nLe pH augmente de $\\log ${f} ${eg(Math.log10(f), 2)}$ : on ajoute, on ne multiplie pas.`);
};
const dureeAction = () => {
let T0, A, S, t; do { T0 = pick([2, 2.5, 3, 4, 5, 6, 8]); A = pick([12, 15, 18, 20, 24, 30, 45, 50]); S = pick([2, 3, 4, 5, 8]); t = T0 * Math.log2(A / S); } while (!clair(t, 1) || A / S < 3 || Number.isInteger(Math.log2(A / S)));
return ex('Durée d\'action à partir de la demi-vie', 'Résoudre une inéquation avec le logarithme', `La demi-vie d'un médicament est de $${nb(T0)}$ h. Sa concentration juste après l'injection est de $${A}$ mg/L. Il est efficace tant qu'elle reste supérieure à $${S}$ mg/L.\n\n**Pendant combien d'heures est-il efficace ?**${calc(1)}`, arr(t, 1),
`Écris $C(t) = ${A}\\,e^{-kt}$, avec $k = \\dfrac{\\ln 2}{${nb(T0)}}$.`, `Résous $${A}\\,e^{-kt} = ${S}$ : $t = \\dfrac{\\ln(${A}/${S})}{k}$.`,
`$k = \\dfrac{\\ln 2}{${nb(T0)}} \\approx ${nb(arr(Math.log(2) / T0, 4))}$ h$^{-1}$.\n\n$${A}\\,e^{-kt} > ${S}$ équivaut à $e^{-kt} > \\dfrac{${S}}{${A}}$, puis à $t < \\dfrac{\\ln(${A}/${S})}{k}$.\n\n$t < ${nb(T0)} \\times \\dfrac{\\ln(${nb(A / S)})}{\\ln 2} \\approx ${nb(arr(t, 1))}$ : le médicament est efficace pendant environ $${nb(arr(t, 1))}$ h.\n\n**Contrôle.** $${A}/${S} ${eg(A / S, 2)}$ est entre $2^{${Math.floor(t / T0)}}$ et $2^{${Math.ceil(t / T0)}}$ : la durée est entre $${nb(Math.floor(t / T0) * T0)}$ h et $${nb(Math.ceil(t / T0) * T0)}$ h.`.replace('2^{1}', '2'));
};
const chaineSeuil = () => {
let A, S, k, x; do { A = pick([20, 30, 40, 50, 60, 80]); S = pick([4, 5, 8, 10]); k = pick([0.1, 0.15, 0.2, 0.25, 0.3]); x = Math.log(S / A); } while (!clair(x, 3) || !clair(arr(x, 3) / k, 1) || Math.abs(A / S - arr(A / S, 3)) > 1e-9 || !clair(arr(Math.log(A / S), 3) / k, 1) || S / A > 0.34 || arr(S / A, 3) !== S / A);
return travail({
sujet: 'temps pour atteindre un seuil', corriger: Math.random() < 0.5 && '**Au bout de combien d\'heures la concentration atteint-elle le seuil ?**\n\n*Calculatrice utile. Arrondir au dixième.*',
intro: `La concentration d'un médicament est $C(t) = ${A}\\,e^{-${nb(k)}t}$ ($t$ en heures). On cherche quand elle atteint $${S}$ mg/L.`,
etapes: [
{ juste: () => S / A, faux: () => arr(A / S, 3), dire: (v, f) => (f ? `on isole l'exponentielle : $e^{-${nb(k)}t} = ${A} \\div ${S} = ${nb(v[0])}$` : `on isole l'exponentielle : $e^{-${nb(k)}t} = ${S} \\div ${A} = ${nb(v[0])}$`), pourquoi: `De $${A}\\,e^{-${nb(k)}t} = ${S}$, on tire $e^{-${nb(k)}t} = \\dfrac{${S}}{${A}}$. L'erreur se voit à la fin : on trouve un temps négatif.` },
{ juste: (v) => arr(Math.log(v[0]), 3), faux: (v) => arr(Math.log10(v[0]), 3), dire: (v, f) => (f ? `on prend le logarithme : $-${nb(k)}t = \\log(${nb(v[0])}) \\approx ${nb(v[1])}$` : `on prend le logarithme : $-${nb(k)}t = \\ln(${nb(v[0])}) \\approx ${nb(v[1])}$`), pourquoi: 'La fonction réciproque de $x \\mapsto e^{x}$ est $\\ln$, et non le logarithme décimal.' },
{ juste: (v) => arr(v[1] / -k, 1), faux: (v) => arr(v[1] * -k, 1), dire: (v, f) => (f ? `on calcule $t \\approx ${nb(v[1])} \\times (-${nb(k)})$, soit $t \\approx ${nb(v[2])}$` : `on calcule $t \\approx ${nb(v[1])} \\div (-${nb(k)})$, soit $t \\approx ${nb(v[2])}$`), pourquoi: `Pour isoler $t$, on **divise** par $-${nb(k)}$.` }
],
indice: 'Vérifie d\'abord l\'opération qui isole l\'exponentielle.', indice2: `Forme attendue : $t = \\dfrac{\\ln(S/C_0)}{-k}$.`,
controle: `$C(${nb(arr(arr(x, 3) / -k, 1))}) \\approx ${nb(arr(A * Math.exp(-k * arr(arr(x, 3) / -k, 1)), 1))}$ mg/L : on retrouve le seuil, à l'arrondi près.`
});
};
const ordreDemiVie = () => {
const doubl = Math.random() < 0.5, k = pick(['k', '\\lambda ', 'a']);
return G._orderQuestion(doubl ? {
titre: 'Démontrer la formule du temps de doublement', competence: 'Ordonner une démonstration', sujet: `Une population vérifie $N(t) = N_0\\,e^{${k}t}$, avec $${k} > 0$. On note $D$ le temps de doublement et on veut l'exprimer en fonction de $${k}$.`,
etapes: [`Par définition de $D$, on a $N(D) = 2N_0$.`, `On remplace $N(D)$ par son expression : $N_0\\,e^{${k}D} = 2N_0$.`, `On divise par $N_0$, qui n'est pas nul : $e^{${k}D} = 2$.`, `On prend le logarithme des deux membres : $${k}D = \\ln 2$.`, `On divise par $${k}$, qui n'est pas nul : $D = \\dfrac{\\ln 2}{${k}}$.`],
retenir: 'La population de départ disparaît du calcul : le temps de doublement ne dépend que du taux.', indice: 'On part de la définition, on finit par la formule.'
} : {
titre: 'Démontrer la formule de la demi-vie', competence: 'Ordonner une démonstration', sujet: `Une concentration vérifie $C(t) = C_0\\,e^{-${k}t}$, avec $${k} > 0$. On note $T$ la demi-vie et on veut l'exprimer en fonction de $${k}$.`,
etapes: [`Par définition de $T$, on a $C(T) = \\dfrac{C_0}{2}$.`, `On remplace $C(T)$ par son expression : $C_0\\,e^{-${k}T} = \\dfrac{C_0}{2}$.`, `On divise par $C_0$, qui n'est pas nul : $e^{-${k}T} = \\dfrac{1}{2}$.`, `On prend le logarithme des deux membres : $-${k}T = \\ln\\dfrac{1}{2}$.`, `On utilise $\\ln\\dfrac{1}{2} = -\\ln 2$, puis on divise par $-${k}$ : $T = \\dfrac{\\ln 2}{${k}}$.`],
retenir: '$C_0$ disparaît du calcul : la demi-vie ne dépend pas de la dose injectée.', indice: 'On part de la définition, on finit par la formule.'
});
};
const doublerDose = () => {
let T0, n, f, v, t; do { T0 = pick([2, 3, 4, 5, 6, 8]); f = pick([2, 3, 4, 1.5]); t = pick([4, 5, 6, 8, 10]); v = t + T0 * Math.log2(f); } while (!clair(v, 1));
return ex('Augmenter la dose pour agir plus longtemps', 'Mesurer l\'effet d\'une dose sur une durée', `Avec une certaine dose, un médicament de demi-vie $${T0}$ h reste efficace pendant $${t}$ h. L'élimination est exponentielle et la concentration est proportionnelle à la dose.\n\n**Pendant combien d'heures reste-t-il efficace si on multiplie la dose par $${nb(f)}$ ?**${Number.isInteger(Math.log2(f)) ? '' : calc(1)}`, arr(v, 1),
'Au bout de combien de temps la concentration, plus forte au départ, redescend-elle à la valeur de départ habituelle ?', `Ce temps vérifie $e^{-kt} = \\dfrac{1}{${nb(f)}}$, donc $t = \\dfrac{\\ln ${nb(f)}}{k}$, avec $k = \\dfrac{\\ln 2}{${T0}}$.`,
`Temps gagné : $\\dfrac{\\ln ${nb(f)}}{k} = ${T0} \\times \\dfrac{\\ln ${nb(f)}}{\\ln 2} ${eg(v - t, 1)}$ h.\n\nEnsuite, on retrouve la situation habituelle : $${t}$ h. La durée totale est d'environ $${nb(arr(v, 1))}$ h.\n\nMultiplier la dose par $${nb(f)}$ ne multiplie donc pas la durée par $${nb(f)}$.`);
};
const intervallePrises = () => {
let k, a, b, v; do { k = pick([0.08, 0.1, 0.12, 0.15, 0.2, 0.25]); a = pick([15, 18, 20, 25, 30, 40]); b = pick([2, 4, 5, 6, 8, 10]); v = Math.log(a / b) / k; } while (!clair(v, 1) || v < 4 || v > 24);
return ex('Intervalle entre deux prises', 'Trouver une durée entre deux concentrations', `À l'équilibre, la concentration d'un médicament doit rester entre $${b}$ et $${a}$ mg/L. Entre deux prises, elle vérifie $C(t) = ${a}\\,e^{-${nb(k)}t}$ ($t$ en heures).\n\n**Quel est l'intervalle maximal entre deux prises, en heures ?**${calc(1)}`, arr(v, 1),
`La prise suivante doit avoir lieu au plus tard quand la concentration vaut $${b}$ mg/L.`, `Résous $${a}\\,e^{-${nb(k)}t} = ${b}$.`,
`$e^{-${nb(k)}t} = \\dfrac{${b}}{${a}}$, donc $-${nb(k)}t = \\ln\\dfrac{${b}}{${a}}$ et $t = \\dfrac{\\ln(${a}/${b})}{${nb(k)}} \\approx ${nb(arr(v, 1))}$ h.\n\nEn pratique, on choisit un intervalle commode plus court, par exemple $${[24, 12, 8, 6, 4].find((x) => x <= v)}$ h.`);
};
const tempsGeneration = () => {
let g, h, N, n; do { g = pick([20, 30, 40, 60, 90]); n = rnd(3, 9); N = pick([200, 500, 1000, 1500]); h = g * n / 60; } while (h % 0.5 || h > 10);
return ex('Temps de génération d\'une bactérie', 'Retrouver un temps de doublement par le logarithme', `En $${nb(h)}$ h, une population de bactéries passe de $${nb(N)}$ à $${nb(N * 2 ** n)}$ individus, avec une croissance exponentielle.\n\n**Quel est le temps de génération (durée de doublement), en minutes ?**\n\n*Calculatrice utile.*`, g,
'Par combien la population a-t-elle été multipliée ?', 'Le nombre $n$ de doublements vérifie $2^{n} = \\dfrac{N}{N_0}$, donc $n = \\dfrac{\\ln(N/N_0)}{\\ln 2}$.',
`$\\dfrac{${nb(N * 2 ** n)}}{${nb(N)}} = ${2 ** n}$, donc $n = \\dfrac{\\ln ${2 ** n}}{\\ln 2} = ${n}$ doublements.\n\n$${nb(h)}$ h $= ${nb(h * 60)}$ min, et $\\dfrac{${nb(h * 60)}}{${n}} = ${g}$ min.`);
};
const tableau = (a, la, b, lb) => `| ${la} | ${a.map((x) => `$${x}$`).join(' | ')} |\n|${' --- |'.repeat(a.length + 1)}\n| ${lb} | ${b.map((x) => `$${x}$`).join(' | ')} |`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_sante-05'(tier) {
return tire(tier, { 1: [resteDemiVies, trouverDemiVie, facteurPH], 2: [trouverDemiVie, lireT, jugerDemiVie, dilutionPH], 3: [jugerDemiVie, dilutionPH, dureeAction, chaineSeuil, chaineSeuil, ordreDemiVie], 4: [dureeAction, doublerDose, intervallePrises, tempsGeneration] });
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["sante-05"] = "edeaa3";
