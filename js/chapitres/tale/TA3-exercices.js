// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_figSlopes(nodes) {
const n = nodes.length;
const sl = [];
const m = [];
for (let i = 0; i < n - 1; i++) sl[i] = (nodes[i + 1].y - nodes[i].y) / (nodes[i + 1].x - nodes[i].x);
m[0] = sl[0];
m[n - 1] = sl[n - 2];
for (let i = 1; i < n - 1; i++) m[i] = sl[i - 1] * sl[i] <= 0 ? 0 : (2 * sl[i - 1] * sl[i]) / (sl[i - 1] + sl[i]);
return m;
},
_figPath(nodes, X, Y) {
const r = (v) => Math.round(v * 100) / 100;
const m = this._figSlopes(nodes);
let d = `M ${r(X(nodes[0].x))} ${r(Y(nodes[0].y))}`;
for (let i = 0; i < nodes.length - 1; i++) {
const h = (nodes[i + 1].x - nodes[i].x) / 3;
d += ` C ${r(X(nodes[i].x + h))} ${r(Y(nodes[i].y + m[i] * h))} ${r(X(nodes[i + 1].x - h))} ${r(Y(nodes[i + 1].y - m[i + 1] * h))} ${r(X(nodes[i + 1].x))} ${r(Y(nodes[i + 1].y))}`;
}
return d;
},
_figDots(nodes, X, Y, color) {
const a = nodes[0];
const b = nodes[nodes.length - 1];
return `<circle cx="${X(a.x)}" cy="${Y(a.y)}" r="3.2" fill="${color}"/><circle cx="${X(b.x)}" cy="${Y(b.y)}" r="3.2" fill="${color}"/>`;
},
_figDom() {
for (;;) {
const a = -this.randInt(3, 6);
const b = this.randInt(3, 6);
if (b - a >= 7 && b - a <= 10) return [a, b];
}
},
_figCurve(xa, xb, tours) {
const n = xb - xa;
const turns = Math.min(tours, Math.floor((n - 4) / 2) + 1);
for (;;) {
const marks = [];
for (let g = 0; g < 60 && marks.length < turns; g++) {
const c = this.randInt(2, n - 2);
if (marks.every((k) => Math.abs(k - c) >= 2)) marks.push(c);
}
if (marks.length < turns) continue;
let up = Math.random() < 0.5;
const ys = [this.randInt(-4, 4)];
let ok = true;
for (let i = 1; i <= n && ok; i++) {
if (marks.includes(i - 1)) up = !up;
const y = ys[i - 1] + (up ? 1 : -1) * this.randChoice([1, 1, 2]);
if (Math.abs(y) > 5) ok = false;
else ys.push(y);
}
if (ok) return ys.map((y, i) => ({ x: xa + i, y }));
}
},
_figTurns(nodes) {
const t = [0];
for (let i = 1; i < nodes.length - 1; i++) if ((nodes[i].y - nodes[i - 1].y) * (nodes[i + 1].y - nodes[i].y) < 0) t.push(i);
t.push(nodes.length - 1);
return t;
},
_figPieces(nodes) {
const t = this._figTurns(nodes);
return t.slice(0, -1).map((k, i) => ({ a: nodes[k].x, b: nodes[t[i + 1]].x, ya: nodes[k].y, yb: nodes[t[i + 1]].y, up: nodes[t[i + 1]].y > nodes[k].y }));
},
_figVarTable(xLabels, vals, levels) {
const c = (v) => (v === '?' ? '**?**' : `$${String(v).replace('\u2212', '-').replace('∞', '\\infty').replace('.', '{,}')}$`), ligne = (l) => `| ${l.join(' | ')} |`;
const x = [], f = [];
xLabels.forEach((v, i) => { if (i) { x.push(''); f.push(levels[i] === 'h' ? '↗' : '↘'); } x.push(c(v)); f.push(c(vals[i])); });
return `\n\n${[ligne(['$x$', ...x]), ligne(['---', ...x.map(() => '---')]), ligne(['$f(x)$', ...f])].join('\n')}\n\n`;
},
gen_TA3(tier) {
const xq = this._lyX('TA3', tier, [2, 3, 2, 3][tier - 1]); if (xq) return xq;
const T = 'TA3';
const PI = '$+\\infty$';
const MI = '$-\\infty$';
if (tier === 1) {
const f = this.randInt(1, 4);
const toPlus = Math.random() < 0.5;
const dir = toPlus ? '+\\infty' : '-\\infty';
const sgn = toPlus ? 1 : -1;
let num; let den; let ans; let sol;
const a = this.randNonZero(-6, 6);
const d = this.randInt(1, 5);
const b = this.randInt(-6, 6);
const c = this.randInt(-6, 6);
const e = this.randInt(1, 6);
if (f === 1 || (f === 2 && Math.random() < 0.5)) {
num = this.poly([[a, 'x^2'], [b, 'x'], [c, '']]);
den = this.poly([[d, 'x^2'], [e, '']]);
ans = `$${this.frac(a, d)}$`;
sol = `En factorisant numérateur et dénominateur par $x^2$, $f(x)$ a même limite que le rapport des coefficients dominants : la limite vaut $${this.frac(a, d)}$.`;
} else if (f === 2) {
num = this.poly([[a, 'x'], [b, '']]);
den = this.poly([[d, 'x^2'], [e, '']]);
ans = '$0$';
sol = `Le degré du numérateur est inférieur à celui du dénominateur : $f(x)$ se comporte comme $\\frac{${this.coefStr(a, 'x')}}{${this.coefStr(d, 'x^2')}}$, qui tend vers $0$.`;
} else if (f === 3) {
num = this.poly([[a, 'x^2'], [b, '']]);
den = this.poly([[d, 'x'], [e, '']]);
const s = Math.sign(a) * sgn;
ans = s > 0 ? PI : MI;
sol = `Pour $x$ assez grand en valeur absolue, $f(x)$ se comporte comme $\\frac{${this.coefStr(a, 'x^2')}}{${this.coefStr(d, 'x')}} = ${this.poly([[this.frac(a, d), 'x']])}$, qui tend vers $${s > 0 ? '+' : '-'}\\infty$ en $${dir}$.`;
} else {
const expr = this.poly([[a, 'x^3'], [b, 'x^2'], [c, '']]);
const s = Math.sign(a) * sgn;
return this._TA_lim(this.makeMcq(T, 1, "Limite d'une fonction polynôme à l'infini",
'Utiliser le terme de plus haut degré',
`Soit $f(x) = ${expr}$. Déterminer $\\lim_{x \\to ${dir}} f(x)$.`,
s > 0 ? PI : MI,
[s > 0 ? MI : PI, '$0$', `$${a}$`, `$${c}$`],
'Une fonction polynôme a la même limite à l\'infini que son terme de plus haut degré.',
`Étudie $\\lim_{x \\to ${dir}} ${this.coefStr(a, 'x^3')}$.`,
`$\\lim\\limits_{x \\to ${dir}} f(x) = \\lim\\limits_{x \\to ${dir}} ${this.coefStr(a, 'x^3')} = ${s > 0 ? '+' : '-'}\\infty$.`
), `\\lim\\limits_{x \\to ${dir}} f(x)`);
}
return this._TA_lim(this.makeMcq(T, 1, "Limite d'une fonction rationnelle à l'infini",
'Comparer les termes de plus haut degré',
`Soit $f(x) = \\frac{${num}}{${den}}$. Déterminer $\\lim_{x \\to ${dir}} f(x)$.`,
ans,
[PI, MI, '$0$', `$${this.frac(a, d)}$`, `$${this.frac(c || b || 1, e)}$`, `$${a}$`].filter((x) => x !== ans),
'Factorise numérateur et dénominateur par leur terme de plus haut degré.',
'Compare les degrés du numérateur et du dénominateur.',
sol
), `\\lim\\limits_{x \\to ${dir}} f(x)`);
}
if (tier === 2) {
const a = this.randNonZero(-5, 5);
const c = this.randNonZero(-5, 5);
let b = this.randInt(-8, 8);
if (a * c + b === 0) b += 1;
const N = a * c + b;
const fx = `\\frac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[1, 'x'], [-c, '']])}}`;
const r2 = Math.random();
if (r2 < 0.3) {
let r = this.randInt(-6, 6); if (r === c) r += 1;
const num = this.poly([[1, 'x^2'], [-(c + r), 'x'], [c * r, '']]);
const L0 = c - r;
return this._TA_lim(this.makeMcq(T, 2, 'Limite en un point : forme indéterminée levée par factorisation',
'Lever une indétermination en factorisant',
`Déterminer $\\ell = \\lim_{x \\to ${c}} \\frac{${num}}{${this.poly([[1, 'x'], [-c, '']])}}$.`,
`$${L0}$`,
['$0$', '$+\\infty$', `$${c + r}$`, `$${c * r}$`, `$${2 * c - r + (2 * c - r === L0 ? 1 : 0)}$`].filter((x) => x !== `$${L0}$`),
`Le numérateur et le dénominateur s'annulent tous les deux en $${c}$ : c'est une forme indéterminée.`,
`$${c}$ est racine du numérateur : factorise-le par $${this.poly([[1, 'x'], [-c, '']])}$.`,
`Pour $x \\neq ${c}$, $${num} = (${this.poly([[1, 'x'], [-c, '']])})(${this.poly([[1, 'x'], [-r, '']])})$, donc la fraction vaut $${this.poly([[1, 'x'], [-r, '']])}$. Ainsi $\\ell = ${r === 0 ? L0 : `${c} ${this.formatSign(-r)} = ${L0}`}$.`
), '\\ell');
}
if (r2 < 0.65) {
const right = Math.random() < 0.5;
const s = Math.sign(N) * (right ? 1 : -1);
return this._TA_lim(this.makeMcq(T, 2, 'Limite en un point : asymptote verticale',
'Étudier le signe du dénominateur pour une limite « $\\frac{k}{0}$ »',
`Soit $f(x) = ${fx}$ définie pour $x \\neq ${c}$. Déterminer la limite de $f(x)$ quand $x$ tend vers $${c}$ avec $x ${right ? '>' : '<'} ${c}$.`,
s > 0 ? PI : MI,
[s > 0 ? MI : PI, '$0$', `$${a}$`, `$${N}$`],
`Le numérateur tend vers $${a} \\times ${this.paren(c)}${b ? ' ' + this.formatSign(b) : ''} = ${N}$.`,
`Quand $x \\to ${c}$ avec $x ${right ? '>' : '<'} ${c}$, le dénominateur tend vers $0$ en restant ${right ? 'positif' : 'négatif'}.`,
`Le numérateur tend vers $${N}$ et le dénominateur vers $0^{${right ? '+' : '-'}}$ : par quotient, la limite est $${s > 0 ? '+' : '-'}\\infty$. La droite d'équation $x = ${c}$ est asymptote verticale.`
), `\\lim\\limits_{x \\to ${c}^{${right ? '+' : '-'}}} f(x)`);
}
return this._Tx(this.makeMcq(T, 2, 'Asymptotes d\'une fonction homographique',
'Interpréter graphiquement des limites',
`Soit $f(x) = ${fx}$ définie pour $x \\neq ${c}$. Quelles sont les asymptotes à la courbe de $f$ ?`,
`$x = ${c}$ et $y = ${a}$`,
[`$x = ${a}$ et $y = ${c}$`, `$x = ${-c}$ et $y = ${a}$`, `$x = ${c}$ et $y = ${b}$`, `$x = ${c}$ et $y = 0$`],
'Une asymptote horizontale provient d\'une limite finie en $\\pm\\infty$ ; une verticale, d\'une limite infinie en un point.',
`Calcule $\\lim_{x \\to \\pm\\infty} f(x)$ puis étudie $f$ au voisinage de $${c}$.`,
`$\\lim_{x \\to \\pm\\infty} f(x) = ${a}$ (rapport des termes de plus haut degré) : asymptote horizontale $y = ${a}$. En $${c}$, le numérateur tend vers $${N} \\neq 0$ et le dénominateur vers $0$ : asymptote verticale $x = ${c}$.`
), [c, a], 'Les asymptotes ont pour équations $x = p$ (verticale) et $y = q$ (horizontale) : saisir (p ; q).');
}
if (tier === 3) {
if (Math.random() < 0.55) {
const p = this.randInt(1, 5);
const k = this.randInt(-3, 2);
const F = (x) => x ** 3 + p * x;
const qmin = -F(k + 1) + 1;
const qmax = -F(k) - 1;
const q = this.randInt(qmin, qmax);
const f = (x) => F(x) + q;
const expr = this.poly([[1, 'x^3'], [p, 'x'], [q, '']]);
const I = (m) => `$[${m} ; ${m + 1}]$`;
return this._Tx(this.makeMcq(T, 3, 'Théorème des valeurs intermédiaires',
'Localiser une solution grâce au corollaire du TVI',
`Soit $f(x) = ${expr}$ sur $\\mathbb{R}$. La fonction $f$ est continue et strictement croissante, et l'équation $f(x) = 0$ admet une unique solution $\\alpha$. Dans quel intervalle se trouve $\\alpha$ ?`,
I(k),
[I(k - 1), I(k + 1), I(k + 2), I(k - 2)],
'Calcule $f(m)$ pour quelques entiers $m$ et cherche deux entiers consécutifs où $f$ change de signe.',
`$f(0) = ${f(0)}$ ${f(0) > 0 ? '> 0 : la solution est négative ; calcule $f(-1)$, $f(-2)$…' : '< 0 : la solution est positive ; calcule $f(1)$, $f(2)$…'}`,
`$f$ est continue et strictement croissante sur $[${k} ; ${k + 1}]$, avec $f(${k}) = ${f(k)} < 0$ et $f(${k + 1}) = ${f(k + 1)} > 0$. D'après le corollaire du TVI, $\\alpha \\in [${k} ; ${k + 1}]$.`
), k, 'L\'intervalle cherché est de la forme $[m ; m + 1]$ avec $m$ entier : saisir l\'entier $m$.');
}
const q = this.randInt(-5, 5); const deg4 = Math.random() < 0.5;
const a = deg4 ? 2 : this.randInt(1, 2); const s = deg4 ? this.randChoice([1, -1]) : 1;
const f = deg4 ? (x) => s * (x ** 4 - 8 * x * x) + q : (x) => x ** 3 - 3 * a * a * x + q;
const X = deg4 ? [-2, 0, 2] : [-a, a]; const Y = X.map(f);
const bas = Math.min(...Y); const haut = Math.max(...Y); const ecart = this.randInt(1, 5);
const z = Math.random();
const m = deg4
? (z < 0.3 ? (s > 0 ? bas - ecart : haut + ecart) : z < 0.6 ? this.randInt(bas + 1, haut - 1) : z < 0.85 ? q : z < 0.92 ? Y[0] : (s > 0 ? haut + ecart : bas - ecart))
: (z < 0.17 ? haut + ecart : z < 0.34 ? bas - ecart : z < 0.5 ? haut : z < 0.66 ? bas : this.randInt(bas + 1, haut - 1));
const expr = deg4 ? this.poly([[s, 'x^4'], [-8 * s, 'x^2'], [q, '']]) : this.poly([[1, 'x^3'], [-3 * a * a, 'x'], [q, '']]);
const L0 = deg4 ? s * Infinity : -Infinity; const L1 = s * Infinity;
const val = [L0, ...Y, L1]; const bt = ['-\\infty', ...X.map(String), '+\\infty'];
const tx = (v) => (v === Infinity ? '+\\infty' : v === -Infinity ? '-\\infty' : String(v));
const I = (i) => `$${i ? '[' : ']'}${bt[i]} ; ${bt[i + 1]}${i === X.length ? '[' : ']'}$`;
const arcs = val.slice(1).map((v, i) => ({ i, up: v > val[i], ok: m > Math.min(v, val[i]) && m < Math.max(v, val[i]) }));
const pics = X.filter((x, i) => Y[i] === m); const oui = arcs.filter((r) => r.ok);
const n = oui.length + pics.length;
const et = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}`);
return this.makeMcq(T, 3, 'Nombre de solutions d\'une équation',
'Combiner tableau de variations et corollaire du TVI',
`Soit $f(x) = ${expr}$. On sait que $f$ est ${arcs.map((r) => `strictement ${r.up ? 'croissante' : 'décroissante'} sur ${I(r.i)}`).join(', ')}, avec ${et(X.map((x, i) => `$f(${x}) = ${Y[i]}$`))}. Combien de solutions réelles l'équation $f(x) = ${m}$ admet-elle ?`,
`$${n}$`,
(deg4 ? ['$0$', '$1$', '$2$', '$3$', '$4$'] : ['$0$', '$1$', '$2$', '$3$']).filter((x) => x !== `$${n}$`),
'Sur chaque intervalle de monotonie, compare $' + m + '$ aux valeurs extrêmes de $f$.',
`$\\lim\\limits_{x \\to -\\infty} f(x) = ${tx(L0)}$ et $\\lim\\limits_{x \\to +\\infty} f(x) = ${tx(L1)}$.`,
`$f$ est continue, strictement monotone sur chacun des ${arcs.length === 3 ? 'trois' : 'quatre'} intervalles, et $\\lim\\limits_{x \\to -\\infty} f(x) = ${tx(L0)}$, $\\lim\\limits_{x \\to +\\infty} f(x) = ${tx(L1)}$. ${oui.length ? `Le nombre $${m}$ est strictement compris entre les valeurs (ou limites) aux bornes sur ${et(oui.map((r) => I(r.i)))} : le corollaire du TVI y donne ${oui.length === 1 ? 'une solution' : 'une solution chaque fois'}. ` : `Sur aucun intervalle, $${m}$ n'est strictement compris entre les valeurs (ou limites) aux bornes. `}${pics.length ? `De plus, $f(x) = ${m}$ pour ${et(pics.map((x) => `$x = ${x}$`))} : ${pics.length === 1 ? 'cet extremum ne compte que pour une solution' : 'chacun de ces extremums compte pour une solution'}. ` : ''}Au total, $${n}$ solution${n > 1 ? 's' : ''}.`
);
}
const f = this.randInt(1, 3);
if (f === 1) {
const a = this.randNonZero(-4, 4);
const b = this.randInt(-6, 6);
const c = this.randInt(-3, 3);
const k = a * c + b - c * c;
return this.makeMcq(T, 4, 'Continuité d\'une fonction définie par morceaux',
'Déterminer un paramètre pour assurer la continuité',
`Soit $f$ définie sur $\\mathbb{R}$ par $f(x) = ${this.poly([[a, 'x'], [b, '']])}$ si $x < ${c}$ et $f(x) = x^2 + k$ si $x \\ge ${c}$, où $k$ est un réel. Pour quelle valeur de $k$ la fonction $f$ est-elle continue sur $\\mathbb{R}$ ?`,
`$k = ${k}$`,
[`$k = ${a * c + b}$`, `$k = ${a * c + b + c * c}$`, `$k = ${k + 1}$`, `$k = ${-k}$`, `$k = ${b}$`],
`Il suffit d'étudier la continuité en $${c}$.`,
`Écris l'égalité $\\lim_{x \\to ${c}, \\, x < ${c}} f(x) = f(${c})$.`,
`À gauche : $${a} \\times ${this.paren(c)}${b ? ' ' + this.formatSign(b) : ''} = ${a * c + b}$. En $${c}$ : $f(${c}) = ${c * c} + k$. Continuité : $${c * c} + k = ${a * c + b}$, soit $k = ${k}$.`
);
}
if (f === 2) {
const a = this.randNonZero(-5, 5);
const b = this.randInt(1, 5);
const useLn = Math.random() < 0.4 && a > 0;
const top = useLn ? `\\ln(1 + ${this.coefStr(a, 'x')})` : `e^{${this.coefStr(a, 'x')}} - 1`;
const lim = this.frac(a, b);
return this._TA_lim(this.makeMcq(T, 4, 'Limite et nombre dérivé',
'Reconnaître un taux d\'accroissement',
`${useLn ? '(Exercice utilisant la fonction $\\ln$ du chapitre TA5.) ' : ''}Déterminer $\\ell = \\lim_{x \\to 0} \\frac{${top}}{${this.coefStr(b, 'x')}}$.`,
`$${lim}$`,
['$0$', '$1$', PI, `$${this.frac(b, a)}$`, `$${a}$`],
useLn ? 'Rappel : $\\lim\\limits_{h \\to 0} \\frac{\\ln(1 + h)}{h} = 1$.' : 'Rappel : $\\lim\\limits_{h \\to 0} \\frac{e^{h} - 1}{h} = 1$ (nombre dérivé de $\\exp$ en $0$).',
`Pose $h = ${this.coefStr(a, 'x')}$.`,
a === b
? `Avec $h = ${this.coefStr(a, 'x')}$, la fraction s'écrit $\\frac{${useLn ? '\\ln(1 + h)' : 'e^{h} - 1'}}{h}$ et $h$ tend vers $0$ quand $x$ tend vers $0$ : la limite vaut $1$.`
: `$\\frac{${top}}{${this.coefStr(b, 'x')}} = ${lim === '1' ? '' : (lim === '-1' ? '-' : lim + ' \\times ')}\\frac{${top}}{${this.coefStr(a, 'x')}}$ et la seconde fraction tend vers $1$ : la limite vaut $${lim}$.`
), '\\ell');
}
const a = this.randNonZero(-6, 6);
const c = this.randInt(1, 5);
const b = this.randInt(-5, 5);
const d = this.randInt(1, 6);
const lim = this.frac(a, c);
const ans = lim === '1' ? '$e$' : `$e^{${lim}}$`;
const ds = [PI, '$1$', '$0$', `$${lim}$`];
if (this.frac(b, d) !== lim) ds.push(this.frac(b, d) === '1' ? '$e$' : this.frac(b, d) === '0' ? '$1$' : `$e^{${this.frac(b, d)}}$`);
return this._TA_lim(this.makeMcq(T, 4, 'Limite d\'une fonction composée',
'Composer des limites',
`Déterminer $\\ell = \\lim_{x \\to +\\infty} e^{\\frac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[c, 'x'], [d, '']])}}}$.`,
ans, ds,
'Calcule d\'abord la limite de l\'exposant.',
'Utilise ensuite la continuité de la fonction exponentielle.',
`$\\lim_{x \\to +\\infty} \\frac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[c, 'x'], [d, '']])}} = ${lim}$ ; par composition avec $\\exp$, continue, la limite vaut ${ans}.`
), '\\ell');
},
_xTA3expl(tier) {
const v = this.randInt(0, 2);
const a = this.randNonZero(-9, 9); const b = this.randNonZero(-6, 6); const c = this.randNonZero(-5, 5);
const k = this.randInt(1, 3);
const sg = (x) => (x < 0 ? '-' : '+');
const ce = (x, e) => `${Math.abs(x) === 1 ? '' : Math.abs(x)}e^{${e}}`;
const xk = k === 1 ? 'x' : `x^${k}`;
let f; let lim; let dom; let ans; let h2; let sol;
if (v === 0) {
f = `${a} ${sg(b)} \\frac{${Math.abs(b)}}{${xk}} ${sg(c)} ${ce(c, '-x')}`; lim = '+\\infty'; dom = ']0 ; +\\infty['; ans = a;
h2 = `Quand $x \\to +\\infty$, $\\frac{${Math.abs(b)}}{${xk}} \\to 0$ et $e^{-x} \\to 0$.`;
sol = `En $+\\infty$, $\\frac{${Math.abs(b)}}{${xk}} \\to 0$ et $e^{-x} = \\frac{1}{e^x} \\to 0$. Par somme, $\\lim\\limits_{x \\to +\\infty} f(x) = ${a}$.`;
} else if (v === 1) {
f = `${c < 0 ? '-' : ''}${ce(c, 'x')} ${sg(a)} ${Math.abs(a)} ${sg(-b)} \\frac{${Math.abs(b)}}{${xk}}`; lim = '-\\infty'; dom = ']-\\infty ; 0['; ans = a;
h2 = `Quand $x \\to -\\infty$, $e^{x} \\to 0$ et $\\frac{${Math.abs(b)}}{${xk}} \\to 0$.`;
sol = `En $-\\infty$, $e^{x} \\to 0$ et $\\frac{${Math.abs(b)}}{${xk}} \\to 0$. Par somme, $\\lim\\limits_{x \\to -\\infty} f(x) = ${a}$.`;
} else {
f = `\\left(${b} ${sg(c)} ${ce(c, '-x')}\\right)\\left(${a} ${sg(k)} \\frac{${k}}{x}\\right)`; lim = '+\\infty'; dom = ']0 ; +\\infty['; ans = a * b;
h2 = 'Détermine séparément la limite de chacun des deux facteurs.';
sol = `En $+\\infty$, $${b} ${sg(c)} ${ce(c, '-x')} \\to ${b}$ et $${a} + \\frac{${k}}{x} \\to ${a}$. Par produit, $\\lim\\limits_{x \\to +\\infty} f(x) = ${this.paren(b)} \\times ${this.paren(a)} = ${a * b}$.`;
}
return this.makeExact('TA3', tier, 'Limite avec l\'exponentielle et la fonction inverse',
'Utiliser les limites de référence de l\'exponentielle et de la fonction inverse',
`Soit $f$ la fonction définie sur $${dom}$ par $f(x) = ${f}$. Déterminer $\\lim\\limits_{x \\to ${lim}} f(x)$.`,
String(ans),
'Utilise les limites de référence : $\\frac{1}{x^k} \\to 0$ en $\\pm\\infty$, $e^{-x} \\to 0$ en $+\\infty$ et $e^{x} \\to 0$ en $-\\infty$, puis les opérations sur les limites.',
h2, sol, { instruction: this._XQ });
},
_xTA3qexp(tier) {
let a; let b; const c = this.randInt(1, 5); const d = this.randInt(1, 6);
do { a = this.randNonZero(-6, 6); b = this.randNonZero(-6, 6); } while (a * d === b * c);
const plus = Math.random() < 0.5;
const num = this.poly([[a, 'e^{x}'], [b, '']]); const den = this.poly([[c, 'e^{x}'], [d, '']]);
const L = plus ? this.frac(a, c) : this.frac(b, d);
return this.makeExact('TA3', tier, 'Limite d\'un quotient d\'exponentielles',
'Lever une indétermination avec l\'exponentielle',
`Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = \\frac{${num}}{${den}}$. Déterminer $\\lim\\limits_{x \\to ${plus ? '+' : '-'}\\infty} f(x)$.`,
plus ? this._Tq(a, c) : this._Tq(b, d),
'En $+\\infty$, factorise par $e^{x}$ au numérateur et au dénominateur ; en $-\\infty$, utilise $\\lim\\limits_{x \\to -\\infty} e^{x} = 0$.',
plus ? `Pour tout réel $x$, $f(x) = \\frac{${this.poly([[a, ''], [b, 'e^{-x}']])}}{${this.poly([[c, ''], [d, 'e^{-x}']])}}$.` : 'Quand $x \\to -\\infty$, chaque terme en $e^{x}$ tend vers $0$.',
plus
? `En divisant numérateur et dénominateur par $e^{x} > 0$ : $f(x) = \\frac{${this.poly([[a, ''], [b, 'e^{-x}']])}}{${this.poly([[c, ''], [d, 'e^{-x}']])}}$. Comme $e^{-x} \\to 0$ en $+\\infty$, $\\lim\\limits_{x \\to +\\infty} f(x) = ${L}$.`
: `Comme $e^{x} \\to 0$ en $-\\infty$, le numérateur tend vers $${b}$ et le dénominateur vers $${d}$, donc $\\lim\\limits_{x \\to -\\infty} f(x) = ${L}$.`,
{ instruction: this._XQ });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA3: { 1: ['_xTA3expl'], 3: ['_xTA3qexp'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
const t = (L._LYX[ch] = L._LYX[ch] || {});
(t[tier] = t[tier] || []).push(name);
};
const cl = (v) => Math.round(v * 1e6) / 1e6;
const lab = (v) => String(cl(v)).replace('.', ',');
const tex = (v) => String(cl(v)).replace('.', '{,}');
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g3TA3tab(tier) {
const but = this.randChoice(tier === 1 ? [0, 1, 1, 2, 2, 3] : [0, 1, 1, 2, 2, 3, 3]);
const np = tier === 1 && but < 3 ? this.randInt(2, 3) : 3;
for (;;) {
const leftInf = Math.random() < 0.6;
const rightInf = Math.random() < 0.6;
const xs = [this.randInt(-5, -1)];
for (let i = 1; i <= np; i++) xs.push(xs[i - 1] + this.randInt(2, 4));
const up0 = Math.random() < 0.5;
const ys = [this.randInt(-4, 4)];
for (let i = 1; i <= np; i++) ys.push(ys[i - 1] + ((i % 2 === 1) === up0 ? 1 : -1) * this.randInt(2, 6));
if (ys.some((y) => Math.abs(y) > 9)) continue;
const ups = [];
for (let i = 0; i < np; i++) ups.push(ys[i + 1] > ys[i]);
const V = ys.map(String);
const xl = xs.map(String);
if (leftInf) { xl[0] = '-∞'; V[0] = ups[0] ? '-∞' : '+∞'; }
if (rightInf) { xl[np] = '+∞'; V[np] = ups[np - 1] ? '+∞' : '-∞'; }
const num = (s) => (s === '-∞' ? -Infinity : s === '+∞' ? Infinity : +s);
const fin = V.filter((s) => !/∞/.test(s)).map(Number);
const k = this.randInt(Math.min(...fin) - 2, Math.max(...fin) + 2);
if (fin.includes(k)) continue;
const per = [];
for (let i = 0; i < np; i++) {
const lo = Math.min(num(V[i]), num(V[i + 1]));
const hi = Math.max(num(V[i]), num(V[i + 1]));
per.push(k > lo && k < hi);
}
const n = per.filter(Boolean).length;
if (n !== but) continue;
const levels = V.map((s, i) => {
if (i === 0) return ups[0] ? 'l' : 'h';
if (i === np) return ups[np - 1] ? 'h' : 'l';
return ups[i - 1] ? 'h' : 'l';
});
const tab = this._figVarTable(xl, V, levels);
const bd = (s) => s.replace('-∞', '-\\infty').replace('+∞', '+\\infty');
const D = leftInf && rightInf ? '$\\mathbb{R}$' : `$${leftInf ? ']' : '['}${bd(xl[0])} ; ${bd(xl[np])}${rightInf ? '[' : ']'}$`;
const ivp = (i) => {
const a = bd(xl[i]);
const b = bd(xl[i + 1]);
return `$${i === 0 && leftInf ? ']' : '['}${a} ; ${b}${i === np - 1 && rightInf ? '[' : ']'}$`;
};
const vv = (s) => `$${bd(s)}$`;
const lines = per.map((ok, i) => {
const lim = (j) => (/∞/.test(V[j]) ? `tend vers ${vv(V[j])}` : `vaut ${vv(V[j])}`);
const sens = ups[i] ? 'strictement croissante' : 'strictement décroissante';
return ok
? `sur ${ivp(i)}, $f$ est continue et ${sens} ; elle ${lim(i)} en ${vv(xl[i])} et ${lim(i + 1)} en ${vv(xl[i + 1])}, et $${k}$ est strictement compris entre ces valeurs : d'après le corollaire du théorème des valeurs intermédiaires, l'équation y admet une unique solution`
: `sur ${ivp(i)}, $f$ prend ses valeurs entre ${vv(V[i])} et ${vv(V[i + 1])} (valeurs ou limites aux bornes), et $${k}$ n'est pas compris entre les deux : aucune solution`;
});
return this.makeExact('TA3', tier, 'Nombre de solutions lu sur un tableau de variations',
'Appliquer le corollaire du théorème des valeurs intermédiaires sur chaque intervalle de monotonie',
`Une fonction $f$ est continue sur ${D} ; son tableau de variations est donné ci-dessous.\n${tab}Combien de solutions l'équation $f(x) = ${k}$ admet-elle sur ${D} ?`,
String(n),
'Découpe l\'ensemble de définition en intervalles sur lesquels $f$ est strictement monotone et applique le corollaire du théorème des valeurs intermédiaires sur chacun.',
`Sur chaque flèche, regarde si $${k}$ est compris entre la valeur (ou la limite) de départ et celle d'arrivée.`,
`${lines.map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join('. ')}. Au total, l'équation $f(x) = ${k}$ ${n === 0 ? 'n\'admet aucune solution' : n === 1 ? 'admet une seule solution' : `admet $${n}$ solutions`} sur ${D}.`,
{ instruction: 'Saisir le nombre de solutions (un entier).' });
}
},
_g3TA3enc(tier) {
for (;;) {
const [xa, xb] = this._figDom();
const nodes = this._figCurve(xa, xb, tier === 3 ? this.randInt(1, 2) : this.randInt(2, 3));
const pieces = this._figPieces(nodes);
const ys = nodes.map((p) => p.y);
const cross = (k) => {
const out = [];
for (let i = 0; i < nodes.length - 1; i++) if ((nodes[i].y - k) * (nodes[i + 1].y - k) < 0) out.push(nodes[i].x);
return out;
};
let k; let P = null; let sols; let target;
if (tier === 3) {
const cand = pieces.filter((p) => Math.abs(p.yb - p.ya) >= 2);
if (!cand.length) continue;
P = this.randChoice(cand);
k = Math.min(P.ya, P.yb) + this.randInt(0, Math.abs(P.yb - P.ya) - 1) + 0.5;
sols = cross(k);
const inP = sols.filter((x) => x >= P.a && x < P.b);
if (inP.length !== 1) continue;
target = inP[0];
} else {
k = this.randInt(Math.min(...ys), Math.max(...ys) - 1) + 0.5;
sols = cross(k);
if (sols.length < 2) continue;
target = sols[sols.length - 1];
}
if (k === -0.5) continue;
const ymin = Math.min(-1, Math.min(...ys) - 1);
const ymax = Math.max(1, Math.max(...ys) + 1);
const label = `Courbe de la fonction f sur l'intervalle [${xa} ; ${xb}], passant par les points ${nodes.map((p) => `(${p.x} ; ${p.y})`).join(', ')}. Droite en pointillés d'équation y = ${lab(k)}.`;
const fig = this._figPlane({ xmin: xa - 1, xmax: xb + 1, ymin, ymax, label },
(X, Y) => `<path d="${this._figPath(nodes, X, Y)}" fill="none" stroke="${this._G3_C1}" stroke-width="2.2"/>${this._figDots(nodes, X, Y, this._G3_C1)}`
+ this._g3Dash(X(xa - 1), Y(k), X(xb + 1), Y(k)));
const ft = (x) => nodes.find((p) => p.x === x).y;
const ans = `(${target};${target + 1})`;
const enc = `$${target} < \\alpha < ${target + 1}$`;
const lect = `on lit $f(${target}) = ${ft(target)}$ et $f(${target + 1}) = ${ft(target + 1)}$, et $${tex(k)}$ est strictement compris entre ces deux valeurs`;
if (tier === 3) {
const sens = P.yb > P.ya ? 'strictement croissante' : 'strictement décroissante';
return this.makeExact('TA3', 3, 'Encadrer une solution par deux entiers consécutifs',
'Justifier l\'existence et l\'unicité d\'une solution puis l\'encadrer par lecture graphique',
`La courbe ci-dessous représente une fonction $f$ continue sur $[${xa} ; ${xb}]$.\n${fig}L'équation $f(x) = ${tex(k)}$ admet une unique solution $\\alpha$ sur $[${P.a} ; ${P.b}]$. Donner un encadrement de $\\alpha$ par deux entiers consécutifs.`,
ans,
`Sur $[${P.a} ; ${P.b}]$, $f$ est continue et strictement monotone : c'est le cadre du corollaire du théorème des valeurs intermédiaires.`,
`Repère le point où la droite d'équation $y = ${tex(k)}$ coupe la courbe sur $[${P.a} ; ${P.b}]$, puis les deux entiers consécutifs qui l'entourent sur l'axe des abscisses.`,
`Sur $[${P.a} ; ${P.b}]$, $f$ est continue et ${sens}, de $f(${P.a}) = ${P.ya}$ à $f(${P.b}) = ${P.yb}$ ; comme $${tex(k)}$ est compris entre ces deux valeurs, l'équation $f(x) = ${tex(k)}$ y admet une unique solution $\\alpha$. De plus ${lect} : donc ${enc}.`,
{ instruction: 'Saisir l\'encadrement sous la forme (n ; n + 1), par exemple (2;3).' });
}
return this.makeExact('TA3', 4, 'Encadrer la plus grande solution d\'une équation',
'Localiser les solutions d\'une équation f(x) = k sur les intervalles de monotonie',
`La courbe ci-dessous représente une fonction $f$ continue sur $[${xa} ; ${xb}]$.\n${fig}L'équation $f(x) = ${tex(k)}$ admet $${sols.length}$ solutions sur $[${xa} ; ${xb}]$ ; on note $\\alpha$ la plus grande. Donner un encadrement de $\\alpha$ par deux entiers consécutifs.`,
ans,
'Chaque intersection de la courbe avec la droite horizontale correspond à une solution ; sur un intervalle où $f$ est strictement monotone, il y en a au plus une.',
`Repère l'intersection la plus à droite de la courbe et de la droite d'équation $y = ${tex(k)}$.`,
`La droite d'équation $y = ${tex(k)}$ coupe la courbe en $${sols.length}$ points ; le plus à droite a une abscisse $\\alpha$ comprise entre $${target}$ et $${target + 1}$ : ${lect}, et $f$ est strictement monotone sur $[${target} ; ${target + 1}]$. Donc ${enc}.`,
{ instruction: 'Saisir l\'encadrement sous la forme (n ; n + 1), par exemple (2;3).' });
}
}
});
reg('TA3', 1, '_g3TA3tab');
reg('TA3', 2, '_g3TA3tab');
reg('TA3', 3, '_g3TA3enc');
reg('TA3', 4, '_g3TA3enc');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TA3() {
if (Math.random() < 0.5) {
const un = Math.random() < 0.35, u = un ? rnd(3, 5) : rnd(2, 3), w = u + 1, z = rnd(1, 5), y = un ? u : w;
const k = rnd(Math.max(y * (3 + z), un ? 0 : u ** 3 + z * u) + 1, y ** 3 + z * y - 1), h = (x) => x ** 3 + z * x - k, F = 3 * y + z * y - k;
return {
type: 'relations', sujet: 'valeurs intermédiaires', intro: `Soit $f(x) = x^3 + ${z === 1 ? '' : z}x - ${k}$, continue et strictement croissante sur $\\mathbb{R}$. ${nom()} étudie l'équation $f(x) = 0$ sur $[${u} ; ${w}]$.`, fausse: un ? 1 : 2, v: { f: h },
lignes: [`$f(${u}) = ${un ? F : h(u)}$`, `$f(${w}) = ${un ? h(w) : F}$`, { t: `$0$ ${un ? 'est' : 'n\'est pas'} compris entre $f(${u})$ et $f(${w})$.`, c: un ? `f(${u}) \\leqslant 0` : `f(${w}) \\leqslant 0` }, { t: `L'équation $f(x) = 0$ ${un ? 'a donc une unique' : 'n\'a donc aucune'} solution dans $[${u} ; ${w}]$.`, c: un ? `f(${u}) \\leqslant 0` : `f(${w}) \\leqslant 0` }],
pourquoi: `Le cube a été calculé comme un triple : $${y}^3 = ${y ** 3}$, et non $${3 * y}$. Donc $f(${y}) = ${h(y)}$.`,
correction: un ? `$f$ est strictement croissante et $f(${u}) = ${h(u)} > 0$ : l'équation n'a aucune solution dans $[${u} ; ${w}]$.` : `$f(${u}) = ${h(u)} < 0$ et $f(${w}) = ${h(w)} > 0$. Comme $f$ est continue et strictement croissante, l'équation a une unique solution dans $[${u} ; ${w}]$.`,
demande: `Combien de solutions l'équation $f(x) = 0$ a-t-elle dans $[${u} ; ${w}]$ ?`, reponse: un ? 0 : 1, cible: un ? '0' : '1',
indice: 'Refais chaque calcul, puis vérifie chaque hypothèse du théorème.', indice2: `Place $f(${u})$, $f(${w})$ et $0$ sur une droite graduée.`
};
}
const cas = Math.random();
if (cas < 0.35) {
const r = rnd(-4, 3), t = r + rnd(2, 4), a = r - rnd(1, 2), b = t + rnd(1, 2), S = r + t, P = r * t, f = (x) => x * x - S * x + P;
const e = `x^2${S ? ` ${S > 0 ? '-' : '+'} ${Math.abs(S) === 1 ? '' : Math.abs(S)}x` : ''}${P ? ` ${P > 0 ? '+' : '-'} ${Math.abs(P)}` : ''}`;
return {
type: 'relations', sujet: 'valeurs intermédiaires', intro: `Soit $f(x) = ${e}$, continue sur $\\mathbb{R}$. ${nom()} étudie l'équation $f(x) = 0$ sur $[${a} ; ${b}]$.`, fausse: 4, v: { f },
lignes: [`$f(${a}) = ${f(a)}$`, `$f(${b}) = ${f(b)}$`, { t: `$0$ n'est pas compris entre $f(${a})$ et $f(${b})$.`, c: `f(${a}) > 0` }, { t: `L'équation $f(x) = 0$ n'a donc aucune solution dans $[${a} ; ${b}]$.`, c: `f(${r}) \\neq 0` }],
pourquoi: `Quand $0$ n'est pas entre $f(${a})$ et $f(${b})$, le théorème ne dit rien. La conclusion serait juste si $f$ était monotone sur $[${a} ; ${b}]$, mais ce n'est pas le cas.`,
correction: `$f(${r}) = 0$ et $f(${t}) = 0$. Un trinôme du second degré a au plus deux racines : l'équation a exactement deux solutions dans $[${a} ; ${b}]$, les nombres $${r}$ et $${t}$.`,
demande: `Combien de solutions l'équation $f(x) = 0$ a-t-elle dans $[${a} ; ${b}]$ ?`, reponse: 2, cible: '2',
indice: 'Vérifie chaque hypothèse du théorème.', indice2: 'La fonction $f$ est-elle monotone sur tout l\'intervalle ? Étudie son signe entre les deux bornes.'
};
}
if (cas < 0.75) {
const m = rnd(1, 4), n = m + 1, f = (x) => x ** 3 - m * m * x, T = m === 1 ? 'x' : `${m * m}x`;
return {
type: 'relations', sujet: 'valeurs intermédiaires', intro: `Soit $f(x) = x^3 - ${T}$, continue sur $\\mathbb{R}$. ${nom()} étudie l'équation $f(x) = 0$ sur $[-${n} ; ${n}]$.`, fausse: 4, v: { f },
lignes: [`$f(-${n}) = ${f(-n)}$`, `$f(${n}) = ${f(n)}$`, { t: `$0$ est compris entre $f(-${n})$ et $f(${n})$.`, c: `f(-${n}) \\leqslant 0 \\leqslant f(${n})` }, { t: `$f$ est continue, donc l'équation $f(x) = 0$ a une unique solution dans $[-${n} ; ${n}]$.`, c: `f(${m}) \\neq 0` }],
pourquoi: 'La continuité donne **au moins** une solution. Pour qu\'elle soit unique, il faut aussi que $f$ soit strictement monotone, et ce n\'est pas le cas ici.',
correction: `$f(x) = x(x - ${m})(x + ${m})$ : l'équation a trois solutions dans $[-${n} ; ${n}]$, les nombres $-${m}$, $0$ et $${m}$.`,
demande: `Combien de solutions l'équation $f(x) = 0$ a-t-elle dans $[-${n} ; ${n}]$ ?`, reponse: 3, cible: '3',
indice: 'Factorise $f(x)$ par $x$.', indice2: 'Quelles sont les hypothèses qui permettent de conclure que la solution est unique ?'
};
}
const p = rnd(1, 5), a = rnd(1, 3), b = a + 1, q = rnd(1, 9);
const f = (x) => x ** 3 + p * x + q;
const T = p === 1 ? 'x' : `${p}x`;
return {
type: 'relations', sujet: 'valeurs intermédiaires', intro: `Soit $f(x) = x^3 + ${T} + ${q}$, continue et strictement croissante sur $\\mathbb{R}$. ${nom()} étudie l'équation $f(x) = 0$ sur $[${a} ; ${b}]$.`, fausse: 3, v: { f },
lignes: [`$f(${a}) = ${f(a)}$`, `$f(${b}) = ${f(b)}$`, { t: `$0$ est compris entre $f(${a})$ et $f(${b})$.`, c: `f(${a}) \\leqslant 0 \\leqslant f(${b})` }, { t: `L'équation $f(x) = 0$ a donc une unique solution dans $[${a} ; ${b}]$.`, c: `f(${a}) \\leqslant 0` }],
pourquoi: `$f(${a})$ et $f(${b})$ sont tous les deux **positifs** : $0$ n'est pas entre eux.`,
correction: `$f$ est croissante et $f(${a}) = ${f(a)} > 0$ : l'équation n'a aucune solution dans $[${a} ; ${b}]$.`,
demande: `Combien de solutions l'équation $f(x) = 0$ a-t-elle dans $[${a} ; ${b}]$ ?`, reponse: 0, cible: '0',
indice: 'Vérifie chaque hypothèse du théorème.', indice2: 'Place $f(' + a + ')$, $f(' + b + ')$ et $0$ sur une droite graduée.'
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
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const fr = G.atelier.fr;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const repere = G.atelierFigures.repere;
const polygone = G.atelierFigures.polygone;
const cercle = G.atelierFigures.cercle;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const point = G.atelierFigures.point;
const TIRETS = { c: C.orange, w: 2, d: '6 4' }, PI = '+\\infty', MI = '-\\infty';
const un = (t) => (t === '' || t === undefined ? 1 : t === '-' ? -1 : +t), net = (t) => +(t || '0').replace(/\s/g, '');
const lim = (ou, f = 'f(x)') => `\\lim\\limits_{x \\to ${ou}} ${f}`;
const asymptotes = (X, Y, c, d, [a, b], [e, g]) => (e < 0 && g > 0 ? L(X(c), Y(e), X(c), Y(0) + 17, TIRETS) + L(X(c), Y(0) + 3, X(c), Y(g), TIRETS) : L(X(c), Y(e), X(c), Y(g), TIRETS)) + (a < 0 && b > 0 ? L(X(a), Y(d), X(0) - 17, Y(d), TIRETS) + L(X(0) - 3, Y(d), X(b), Y(d), TIRETS) : L(X(a), Y(d), X(b), Y(d), TIRETS));
const fin = (v) => new RegExp(`= ${String(v).replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')}$`);
const FLECHES = 'Prends les flèches une par une. Une flèche ne compte que si le nombre cherché est compris entre la valeur de départ et la valeur d\'arrivée.';
const redige = {
'Application du corollaire du TVI': [[/Au moins 2/, 'Une fonction strictement croissante peut-elle prendre deux fois la même valeur ?'], [/^0 /, 'Place $f(1)$, $f(5)$ et $0$ sur une droite graduée. La fonction est continue : peut-elle passer d\'un côté à l\'autre de $0$ sans l\'atteindre ?'], [/infinité/, 'La fonction est strictement croissante : elle ne reste jamais constante. Combien de fois peut-elle passer par $0$ ?']],
'Encadrement de la solution d\'une équation': [[/./, 'Calcule l\'image des deux bornes de cet intervalle. Sont-elles de signes contraires ?']],
'Nombre de solutions sur R': [[/./, 'Trace le tableau de variations, avec les limites en $-\\infty$ et en $+\\infty$. Combien de flèches passent par $0$ ?']],
'Pour aller plus loin : continuité et prolongement': [[fin(1), 'C\'est la limite de $\\frac{\\sin(u)}{u}$ en $0$. Ici, le sinus contient $3x$ et le dénominateur seulement $x$.'], [fin(0), 'Le numérateur tend vers $0$, mais le dénominateur aussi : forme indéterminée. Calcule $g(0{,}01)$ à la calculatrice.'], [/frac/, 'Le quotient est à l\'envers. Calcule $g(0{,}01)$ à la calculatrice (en radians) pour contrôler.']],
'Limite d\'un quotient de polynômes': [[/infty/, 'Le numérateur et le dénominateur ont le même degré : aucun des deux ne l\'emporte. Factorise en haut et en bas par $x^3$.'], [/^0$/, 'Le numérateur tend lui aussi vers l\'infini. Factorise en haut et en bas par $x^3$.'], [/frac/, 'Tu as pris le coefficient de $x^2$ au dénominateur. Le terme de plus haut degré est celui en $x^3$.']],
'Asymptotes verticale et horizontale': [[/^x = 3/, 'Les deux nombres sont échangés. La droite verticale correspond à la valeur de $x$ qui annule le dénominateur.'], [/x = -2/, 'Remplace $x$ par cette valeur dans le dénominateur : s\'annule-t-il ?'], [/3x/, 'Une asymptote horizontale a une équation de la forme $y = $ nombre. Cherche la limite de $f$ en $+\\infty$.']],
'Limite avec radicaux et quantité conjuguée': [[/^0$/, 'Deux infinis ne se compensent pas forcément : c\'est une forme indéterminée. Calcule la valeur pour $x = 1000$.'], [/infty/, 'La racine est à peine plus grande que $x$. Calcule la différence pour $x = 1000$.'], [/^4$/, 'Après la quantité conjuguée et la simplification par $x$, vers quoi tend le dénominateur ?']],
'Croissances comparées usuelles': [[/infty/, 'Écris $f(x) = \\frac{x^3}{e^x}$. Entre $x^3$ et $e^x$, qui l\'emporte à l\'infini ?'], [/^1$/, 'Le numérateur et le dénominateur de $\\frac{x^3}{e^x}$ ne grandissent pas à la même vitesse. Calcule $f(20)$.']],
'Traduire une définition de limite': [[/to 2\}/, '« Pour $x$ assez grand » parle de $x$, et l\'intervalle contenant $2$ parle de $f(x)$. Lequel des deux s\'approche de $2$ ?'], [/to -/, 'Que veut dire « pour $x$ assez grand » : que $x$ va vers $+\\infty$ ou vers $-\\infty$ ?'], [/pour/, 'Une fonction peut s\'approcher de $2$ sans jamais valoir $2$. Pense à $2 + \\frac{1}{x}$.']],
'Seuil à partir duquel les valeurs restent dans un intervalle': [[/./, 'Il faut $\\frac{1}{x} < 0{,}01$. Contrôle ta réponse : calcule $f(x)$ pour un $x$ un peu plus grand que ce nombre, puis pour un $x$ un peu plus petit.']],
'Limite infinie en un point et intervalles': [[/^\]2 ; 2\{,\}01\[$/, 'Le carré $(x - 2)^2$ est le même à gauche et à droite de $2$. As-tu pensé aux $x$ inférieurs à $2$ ?'], [/./, 'Remplace $x$ par la borne la plus éloignée de $2$ : combien vaut $(x - 2)^2$ ? On veut qu\'il soit égal à $10^{-4}$.']],
'Limite infinie sans monotonie': [[/sin\$? ?n'en|sin n/, '$\\sin(x)$ reste compris entre $-1$ et $1$. Encadre $f(x)$, puis cherche ce que devient $x - 2$.'], [/n'a pas/, 'Une fonction peut avoir une limite sans être monotone. Minore $f(x)$ grâce à $\\sin(x) \\geqslant -1$.'], [/croissante/, 'Une limite égale à $+\\infty$ n\'oblige pas la fonction à toujours monter. Étudie le signe de $f\'(x) = 1 + 2\\cos(x)$.']]
};
const tri = (L, bonne, commun) => [...new Set(L.map(([a]) => a))].filter((a) => a !== bonne && a !== 'aucune').map((a) => { const M = L.filter(([e]) => e === a); return [a, M.length > 1 ? commun : M[0][1]]; });
const fautes = (q, o) => liste(q, o).map(([a, t]) => [Array.isArray(a) ? a.filter((e) => e !== q.answer) : a, t]).filter(([a]) => a.length !== 0);
const liste = (q, o) => {
if (redige[q.title]) return redige[q.title];
const s = q.statement, m = (re) => (s.match(re) || []).slice(1), x = (n, d) => o.fraction(n, d), infini = q.options && /infty\$?$/.test(q.options[q.correctIndex]);
switch (q.title) {
case 'Limite d\'une fonction polynôme à l\'infini':
return [[/infty\$?$/, 'Regarde le terme de plus haut degré : quel est le signe de $x^3$ de ce côté, et celui de son coefficient ?'], [fin(0), 'Les termes ne se compensent pas. Calcule $f(x)$ pour un $x$ très grand, positif ou négatif selon la question.'], [/=/, 'Ce nombre est un coefficient de l\'expression. Une fois le terme de plus haut degré très grand, que devient $f(x)$ ?']];
case 'Limite d\'une fonction rationnelle à l\'infini': {
const [a, n, d, p] = m(/\\frac\{(-?\d*)x(?:\^(\d))?.*?\}\{(\d*)x(?:\^(\d))?/), A = un(a), D = un(d), c0 = m(/([+-] \d+)\}\{/)[0], e0 = m(/([+-] \d+)\}\$/)[0];
const degres = 'Compare les degrés : la plus grande puissance est-elle en haut, en bas, ou la même des deux côtés ? Factorise ensuite.';
return q.options ? [[/infty\$?$/, infini ? 'Quel signe a le quotient des termes de plus haut degré, pour $x$ très loin de ce côté ?' : degres], [/=/, degres]]
: tri([[+(n || 1) === +(p || 1) ? '0' : 'aucune', degres], [x(net(c0), net(e0)), 'C\'est $f(0)$, le quotient des termes constants. Quand $x$ est très grand, quels termes comptent le plus ?'],
[x(A, D), 'Tu as divisé les coefficients dominants, mais les deux puissances de $x$ ne sont pas les mêmes. Simplifie aussi les puissances.'], [String(A), 'Le coefficient du dénominateur compte aussi. Factorise en haut et en bas par la plus grande puissance.'], [x(D, A), 'Le quotient est à l\'envers : le coefficient du numérateur se place en haut.']], q.answer, degres);
}
case 'Nombre de solutions lu sur un tableau de variations': return [[['0', '1', '2', '3', '4'], FLECHES]];
case 'Nombre de solutions d\'une équation': return [[q.options ? /^\d$/ : ['0', '1', '2', '3', '4'], 'Trace le tableau de variations avec les limites en $-\\infty$ et en $+\\infty$, puis étudie chaque flèche. Un maximum ou un minimum atteint ne compte qu\'une fois.']];
case 'Limite avec l\'exponentielle et la fonction inverse': {
const [u, v] = m(/\\left\((-?\d+) .*?\\left\((-?\d+)/).map(Number);
if (u) return tri([...[...new Set([u, v])].map((e) => [String(e), 'C\'est la limite d\'un seul des deux facteurs. Que fait-on ensuite ?']), [String(u + v), 'Tu as additionné les deux limites. Quelle opération relie les deux parenthèses ?'], ['0', 'Une seule partie de chaque parenthèse tend vers $0$. Que reste-t-il dans chacune ?']], q.answer, 'Cherche la limite de chaque parenthèse. Quelle opération les relie ?');
const [k = ''] = m(/(?:= |[+-] )?(-?\d*)e\^/), w = +(m(/f\(x\) = (-?\d+) [+-]/)[0] || net(m(/e\^\{x\} ([+-] \d+)/)[0])), t = /- \d*e\^/.test(s) ? -1 : 1;
return tri([['0', 'L\'exponentielle et la fraction tendent bien vers $0$. Regarde le terme qui ne dépend pas de $x$.'], [String(w + t * un(k)), 'Tu as remplacé l\'exponentielle par $1$ : c\'est sa valeur en $0$. Vers quoi tend-elle à l\'infini, de ce côté ?'], [String(-w), 'Relis le signe du terme qui ne dépend pas de $x$.']], q.answer, 'Cherche la limite de chaque terme, un par un, puis additionne-les en gardant les signes.');
}
case 'Asymptotes d\'une fonction homographique': {
const [a, b, c] = [un(m(/\\frac\{(-?\d*)x/)[0]), net(m(/x ([+-] \d+)\}\{/)[0]), -net(m(/x ([+-] \d+)\}\$/)[0])], M = ['Les deux nombres sont échangés : la droite verticale correspond à une valeur de $x$, l\'horizontale à une limite de $f(x)$.', 'Remplace $x$ par ton premier nombre dans le dénominateur : s\'annule-t-il ?', 'Pour l\'asymptote horizontale, cherche la limite de $f(x)$ en $+\\infty$ : factorise en haut et en bas par $x$.'];
return q.options ? [[`$x = ${a}$ et $y = ${c}$`, M[0]], [`$x = ${-c}$ et $y = ${a}$`, M[1]], [/y = /, M[2]]] : tri([[`(${a};${c})`, M[0]], [`(${-c};${a})`, M[1]], ...[...new Set([b, 0, 1])].map((e) => [`(${c};${e})`, M[2]])], q.answer, 'Cherche d\'abord la valeur qui annule le dénominateur, puis la limite de $f(x)$ en $+\\infty$.');
}
case 'Limite en un point : asymptote verticale':
return [[/infty\$?$/, 'Étudie séparément deux signes : celui du numérateur près de ce point, puis celui du dénominateur de ce côté-là.'], [fin(0), 'C\'est le dénominateur qui tend vers $0$. Que devient un quotient quand on divise par un nombre de plus en plus petit ?'], [/=/, 'Le dénominateur tend vers $0$, pas vers $1$. Calcule $f(x)$ pour un $x$ très proche de ce point.']];
case 'Limite en un point : forme indéterminée levée par factorisation': {
const [, B, K] = m(/x\^2(?: ([+-]) (\d*)x)?(?: ([+-] \d+))?/), S = m(/x\^2(?: ([+-] \d*)x)?/)[0], b = S ? un(S.replace(' ', '').replace('+', '')) : 0, k = net(K);
const L = [[['0', fin(0)], 'Le numérateur tend vers $0$, mais le dénominateur aussi : on ne peut pas conclure. Factorise le numérateur, puis simplifie.'], [['aucune', /infty\$?$/], 'Le dénominateur tend vers $0$, mais le numérateur aussi : forme indéterminée. Factorise le numérateur, puis simplifie.'], [[String(-b), fin(-b)], 'Développe ta factorisation pour la contrôler : retrouves-tu le numérateur ? Un signe a pu changer.'], [[String(k), fin(k)], 'C\'est le terme constant du numérateur. Simplifie d\'abord la fraction, puis remplace $x$.']];
const commun = 'Factorise le numérateur, simplifie, puis remplace $x$ dans ce qui reste.';
return q.options ? [...L.map(([[, re], t]) => [re, t]), [/=/, commun]] : B === null ? [] : [...tri(L.filter(([[t]]) => t !== 'aucune').map(([[t], e]) => [t, e]), q.answer, commun), ['aucune', L[1][1]]];
}
case 'Trouver l\'erreur : valeurs intermédiaires': return [[['1', '2', '3', '4'], 'Refais les calculs des premières lignes, puis relis le théorème : quelles hypothèses demande-t-il, et que permet-il de conclure ?']];
case 'Corriger l\'erreur : valeurs intermédiaires': return [[/aucune solution/.test(s) ? '0' : '1', 'C\'est la conclusion du travail, et il contient une erreur. Refais les calculs, puis vérifie chaque hypothèse du théorème.'], [/aucune solution/.test(s) ? ['1', '2', '3'] : ['0', '2', '3'], /x\^2/.test(s) ? 'La fonction n\'est pas monotone sur cet intervalle. Cherche les racines du trinôme, puis regarde lesquelles sont dans l\'intervalle.' : /- \d*x/.test(s) ? 'Factorise $f(x)$ par $x$, puis résous l\'équation $f(x) = 0$.' : 'La fonction est strictement croissante. Recalcule les images des deux bornes, puis compare-les à $0$.']];
case 'Théorème des valeurs intermédiaires': {
const t = 'Calcule l\'image des deux bornes de cet intervalle. Pour conclure, il faut qu\'elles soient de signes contraires.', r = +q.answer;
return [q.options ? [/./, t] : [[-3, -2, -1, 1, 2, 3].map((e) => String(r + e)), 'Appelle $m$ ta réponse, puis calcule $f(m)$ et $f(m + 1)$. Pour conclure, il faut qu\'elles soient de signes contraires.']];
}
case 'Encadrer une solution par deux entiers consécutifs': case 'Encadrer la plus grande solution d\'une équation': {
const lab = (s.match(/aria-label="([^"]*)"/) || ['', ''])[1].replace(/−/g, '-'), P = [...lab.matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((t) => [+t[1], +t[2]]), k = +((lab.match(/y = (-?[\d,]+)/) || ['', '0'])[1].replace(/,$/, '').replace(',', '.')), I = P.slice(1).map((p, i) => [P[i], p]);
const coupe = I.filter(([p, r]) => (p[1] - k) * (r[1] - k) < 0).map(([p]) => `(${p[0]};${p[0] + 1})`), autres = I.map(([p]) => `(${p[0]};${p[0] + 1})`).filter((t) => !coupe.includes(t)), y = `(${k - 0.5};${k + 0.5})`;
return [[coupe.length > 1 || !coupe.includes(y) ? coupe.filter((t) => t !== y) : 'aucune', /grande/.test(q.title) ? 'La courbe coupe bien la droite à cet endroit. Est-ce l\'intersection demandée ? Relis la question.' : 'La courbe coupe bien la droite à cet endroit, mais regarde l\'intervalle imposé par l\'énoncé.'], [[y], 'As-tu lu l\'axe des ordonnées ? La solution est une abscisse : elle se lit sur l\'axe horizontal.'], [autres.length ? autres.filter((t) => t !== y) : 'aucune', 'Entre ces deux abscisses, la courbe reste du même côté de la droite en pointillés. Cherche où elle la traverse.']];
}
case 'Limite d\'un quotient d\'exponentielles': {
const [a, c] = [un(m(/\\frac\{(-?\d*)e/)[0]), un(m(/\}\{(\d*)e/)[0])], [b, d] = [net(m(/e\^\{x\} ([+-] \d+)\}\{/)[0]), net(m(/e\^\{x\} ([+-] \d+)\}\$/)[0])], haut = /to \+/.test(s);
return tri([[haut ? x(b, d) : x(a, c), 'Vers quoi tend $e^x$ de ce côté : vers $0$ ou vers $+\\infty$ ? Tu as peut-être pris l\'autre côté.'], [x(a + b, c + d), 'Tu as remplacé $e^x$ par $1$ : c\'est la valeur en $0$, pas une limite à l\'infini.'], ['0', 'Quels termes subsistent en haut et en bas, une fois que l\'on sait vers quoi tend $e^x$ ?'], [haut ? String(a) : String(b), 'C\'est ce qui reste au numérateur. Que devient le dénominateur ?']], q.answer, 'Cherche d\'abord la limite de $e^x$ de ce côté. En $+\\infty$, factorise ensuite en haut et en bas par $e^x$.');
}
case 'Continuité d\'une fonction définie par morceaux': {
const [E, c0] = m(/f\(x\) = (.*?)\$ si \$x < (-?\d+)\$/), c = +c0, a = un((E.match(/^(-?\d*)x/) || [])[1]), b = net((E.match(/([+-] \d+)$/) || [])[1]), g = a * c + b, f = (v) => (q.options ? fin(v) : String(v));
const commun = 'Écris que les deux morceaux donnent le même nombre au point de raccord, puis résous l\'équation en $k$.';
const L = [[g, 'C\'est la limite du premier morceau. Le second morceau contient aussi $x^2$ : n\'oublie pas sa valeur en ce point.'], [g + c * c, 'Pour isoler $k$, le terme $x^2$ change de côté : que devient son signe ?'], [b, 'C\'est la valeur du premier morceau en $0$. En quel point les deux morceaux se rejoignent-ils ?']].filter(([v]) => v !== g - c * c);
return [...tri(L, null, commun).map(([v, t]) => [f(v), t]), ...(q.options ? [[/=/, commun]] : [])];
}
case 'Limite d\'une fonction composée':
return [[/infty\$?$/, 'L\'exposant tend-il vraiment vers l\'infini ? Cherche d\'abord sa limite.'], [fin(1), 'L\'exposant ne tend pas vers $0$ : son numérateur et son dénominateur ont le même degré.'], [fin(0), 'Une exponentielle ne tend vers $0$ que si son exposant tend vers $-\\infty$. Cherche la limite de l\'exposant.'], [/= e/, 'C\'est la valeur de l\'expression pour $x = 0$. Que devient l\'exposant quand $x$ est très grand ?'], [/=/, 'C\'est la limite de l\'exposant seul. Il reste une étape : appliquer l\'exponentielle.']];
case 'Limite et nombre dérivé': {
const a = un(m(/(?:e\^\{|1 \+ )(-?\d*)x/)[0]), b = un(m(/\}\{(\d*)x\}/)[0]);
const commun = 'Fais apparaître la limite de référence : la même quantité $h$ en haut et en bas. Quel nombre reste devant ?', D = tri([[b, a, 'Le quotient est à l\'envers. Fais apparaître au dénominateur la même quantité que dans la fonction, puis compense.'], [a, 1, 'As-tu tenu compte du coefficient de $x$ au dénominateur ?'], [1, 1, 'La limite de référence demande la même quantité $h$ en haut et en bas. Est-ce le cas ici ?'], [1, b, 'As-tu tenu compte du coefficient de $x$ dans la fonction ?']].map(([n, d, t]) => [q.options ? fr(n, d) : x(n, d), t]), q.options ? fr(a, b) : x(a, b), commun);
return [[q.options ? fin(0) : '0', 'Le numérateur tend vers $0$, mais le dénominateur aussi : forme indéterminée. Contrôle à la calculatrice avec $x = 0{,}001$.'], ...(q.options ? [...D.map(([v, t]) => [fin(v), t]), [/infty\$?$/, 'Le dénominateur tend vers $0$, mais le numérateur aussi : on ne peut pas conclure tout de suite. Fais apparaître la limite de référence.'], [/=/, commun]] : D)];
}
default: return [];
}
};
const lireLimite = () => {
const [c, d, k, carre] = cherche(() => [rnd(-2, 3, [0]), rnd(-2, 3, [0]), pick([-2, -1, 1, 2]), Math.random() < 0.4], ([a, b]) => a !== b && a !== -b);
const f = (x) => d + k / (carre ? (x - c) * (x - c) : x - c), ou = pick([PI, MI, `${c}^{+}`, `${c}^{-}`]), loin = /infty\$?$/.test(ou), droite = /\+/.test(ou), haut = carre ? k > 0 : droite === k > 0;
const P = (l) => l.map((x) => `(${txt(x)} ; ${txt(Math.round(f(x) * 1000) / 1000)})`).join(', ');
const F = repere({
x: [c - 5, c + 5], y: [d - 5, d + 5], pasX: 1, pasY: 1, courbes: [{ f, c: C.bleu, a: c - 0.01 }, { f, c: C.bleu, de: c + 0.01 }],
plus: ({ X, Y }) => asymptotes(X, Y, c, d, [c - 5, c + 5], [d - 5, d + 5]),
dit: `Courbe d'une fonction f, en deux morceaux. Deux droites en pointillés : l'une verticale, d'équation x = ${txt(c)}, l'autre horizontale, d'équation y = ${txt(d)}. À gauche de la droite verticale, la courbe passe par ${P([c - 4, c - 2, c - 1])}. À droite, elle passe par ${P([c + 1, c + 2, c + 4])}.`
});
const bon = loin ? `$${d}$` : `$${haut ? PI : MI}$`, sens = loin ? `vers la ${droite ? 'droite' : 'gauche'}, très loin` : `vers la droite verticale en pointillés, en venant de la ${droite ? 'droite' : 'gauche'}`;
const M = { inf: loin ? 'Ici, c\'est $x$ qui part à l\'infini. Regarde à quelle hauteur se trouve la courbe, très loin de ce côté.' : 'La courbe a deux morceaux. De quel côté faut-il s\'approcher : de la gauche ou de la droite ? Monte-t-elle ou descend-elle de ce côté ?', d: 'Cette hauteur est celle de la droite horizontale : la courbe s\'en rapproche très loin, à gauche et à droite. Où regarde-t-on ici ?', c: 'Ce nombre se lit sur l\'axe des abscisses. Une limite de $f(x)$ se lit en hauteur, sur l\'axe des ordonnées.' };
return qcm({
title: 'Lire une limite sur une courbe', skill: 'Lire une limite sur un graphique',
statement: `Voici la courbe d'une fonction $f$. Les droites en pointillés sont ses asymptotes. ${F}Quelle est la valeur de $${lim(ou)}$ ?`,
bon, faux: [[`$${PI}$`, M.inf], [`$${MI}$`, M.inf], [`$${d}$`, M.d], [`$${c}$`, M.c]].filter(([t]) => t !== bon),
hint1: loin ? 'Suis la courbe avec le doigt jusqu\'au bord de la figure, du bon côté. De quelle hauteur se rapproche-t-elle ?' : 'Repère d\'abord le bon morceau de la courbe, puis approche-toi de la droite verticale.',
hint2: `Déplace-toi sur la courbe ${sens}. Que devient la hauteur ?`,
solution: `On se déplace sur la courbe ${sens}.\n\n${loin ? `La courbe se rapproche de la droite horizontale d'équation $y = ${d}$ : $${lim(ou)} = ${d}$.` : `La courbe ${haut ? 'monte' : 'descend'} sans fin en se rapprochant de la droite d'équation $x = ${c}$ : $${lim(ou)} = ${haut ? PI : MI}$.`}`
});
};
const limiteValeur = () => {
const [a, g, d, v, s, t] = cherche(() => { const l = rnd(-2, 4), r = rnd(-2, 4); return [rnd(-2, 3), l, r, pick([l, r, rnd(-2, 4), rnd(-2, 4)]), pick([-0.5, 0.5]), pick([-0.5, 0.5])]; }, ([x, l, r, y]) => Math.abs(l - r) > 1 && ![l, r, y].includes(x) && (y === l || y === r || (Math.abs(y - l) > 0 && Math.abs(y - r) > 0)) && y !== 0);
const quoi = pick(v === g ? ['g', 'd', 'd'] : v === d ? ['g', 'g', 'd'] : ['g', 'd', 'v']), Q = { g: [`$${lim(`${a}^{-}`)}$`, g], d: [`$${lim(`${a}^{+}`)}$`, d], v: [`$f(${a})$`, v] };
const rond = (X, Y, y) => (y === v ? '' : cercle(X(a), Y(y), 4.5, { fond: C.fond, f: 1, c: C.bleu, w: 2 }));
const F = repere({
x: [a - 4, a + 4], y: [-4, 6], pasX: 1, pasY: 1, courbes: [{ f: (x) => g + s * (x - a), c: C.bleu, a }, { f: (x) => d + t * (x - a), c: C.bleu, de: a }],
plus: ({ X, Y }) => rond(X, Y, g) + rond(X, Y, d) + point([X(a), Y(v)], C.bleu),
dit: `Courbe d'une fonction f, formée de deux morceaux de droites. Le morceau de gauche passe par (${txt(a - 4)} ; ${txt(g - 4 * s)}) et finit en (${txt(a)} ; ${txt(g)}), avec un rond ${v === g ? 'plein' : 'vide'}. Le morceau de droite commence en (${txt(a)} ; ${txt(d)}), avec un rond ${v === d ? 'plein' : 'vide'}, et passe par (${txt(a + 4)} ; ${txt(d + 4 * t)}).${v !== g && v !== d ? ` Un point isolé, marqué d'un rond plein, est placé en (${txt(a)} ; ${txt(v)}).` : ''}`
});
const [nom, r] = Q[quoi], cote = quoi === 'g' ? 'gauche' : 'droite';
return exo({
title: 'Limites et valeur en un point', skill: 'Distinguer une limite à gauche, une limite à droite et une valeur',
statement: `Voici la courbe d'une fonction $f$ définie sur $[${a - 4} ; ${a + 4}]$. ${F}Un rond vide marque un point qui n'est pas sur la courbe. Un rond plein marque un point de la courbe.\n\nCombien vaut ${nom} ?`, answer: String(r),
hint1: quoi === 'v' ? 'On demande une valeur, pas une limite. Quel est le seul point de la courbe à cette abscisse ?' : `Suis le morceau de ${cote}, jusqu'à la verticale d'abscisse $${a}$.`, hint2: quoi === 'v' ? 'C\'est le rond plein qui donne la valeur.' : 'Lis la hauteur dont la courbe se rapproche, même si le rond est vide.',
solution: quoi === 'v' ? `À l'abscisse $${a}$, le seul point de la courbe est le rond plein. Sa hauteur est $${v}$ : $f(${a}) = ${v}$.\n\nLes ronds vides donnent les limites à gauche et à droite, pas la valeur.` : `Quand $x$ se rapproche de $${a}$ par la ${cote}, les hauteurs des points de la courbe se rapprochent de $${r}$ : ${nom.slice(0, -1)} = ${r}$.\n\nLa fonction n'est pas continue en $${a}$, car les limites à gauche ($${g}$) et à droite ($${d}$) sont différentes.`,
fautes: [
...(quoi === 'g' ? [] : [{ a: String(g), m: 'C\'est la hauteur du morceau de gauche, au bord. Relis ce que l\'on demande.' }]), ...(quoi === 'd' ? [] : [{ a: String(d), m: 'C\'est la hauteur du morceau de droite, au bord. Relis ce que l\'on demande.' }]),
...(quoi === 'v' || v === g || v === d ? [] : [{ a: String(v), m: 'C\'est la hauteur du rond plein, donc la valeur de $f$ en ce point. Une limite décrit ce qui se passe juste à côté.' }]), { a: String(a), m: 'C\'est l\'abscisse du point. On demande une hauteur, à lire sur l\'axe des ordonnées.' }]
});
};
const relierAsymptote = () => {
const n = rnd(-6, 6, [0]), p = cherche(() => rnd(-6, 6, [0]), (x) => x !== n && x !== -n), s = pick(['+', '-']), inf = `${s}\\infty`, i2 = pick([PI, MI]), dr = (e) => `La droite d'équation $${e}$`, RIEN = 'Aucune asymptote parallèle à un axe', DEUX = `Les droites d'équations $x = ${n}$ et $y = ${n}$`;
const base = { title: 'Relier une limite et une asymptote', skill: 'Faire le lien entre une limite et une asymptote' };
const H = `Quand $f(x)$ tend vers un nombre à l'infini, la courbe se rapproche d'une droite horizontale.`, V = 'Quand $f(x)$ tend vers l\'infini en un réel, la courbe se rapproche d\'une droite verticale.';
if (Math.random() < 0.4) {
const h = Math.random() < 0.5, A = [`$${lim(inf)} = ${n}$`, 'Ici, c\'est $f(x)$ qui se rapproche d\'un nombre : quelle droite la courbe suit-elle, une verticale ou une horizontale ?'], B = [`$${lim(`${n}^{${s}}`)} = ${i2}$`, 'Ici, c\'est $x$ qui se rapproche d\'un nombre : quelle droite la courbe suit-elle, une verticale ou une horizontale ?'];
return qcm({
...base, statement: `Laquelle de ces limites prouve que la droite d'équation $${h ? 'y' : 'x'} = ${n}$ est asymptote à la courbe de $f$ ?`,
bon: (h ? A : B)[0], faux: [h ? B : A, [`$${lim(String(n))} = ${p}$`, 'Les deux nombres sont finis : la courbe se rapproche d\'un point, pas d\'une droite.'], [`$${lim(inf)} = ${i2}$`, 'La courbe part à l\'infini dans les deux directions à la fois : elle ne suit aucune droite parallèle à un axe.']],
hint1: 'La droite est-elle horizontale ou verticale ? Qu\'est-ce qui devient très grand le long de cette droite : $x$ ou $f(x)$ ?', hint2: h ? 'La droite est horizontale : c\'est $x$ qui devient très grand.' : 'La droite est verticale : c\'est $f(x)$ qui devient très grand.',
solution: `La droite d'équation $${h ? 'y' : 'x'} = ${n}$ est ${h ? 'horizontale' : 'verticale'}. ${h ? H : V}\n\nLa limite qui convient est ${(h ? A : B)[0]}.`
});
}
const [E, bon, faux, pq] = pick([
[`$${lim(inf)} = ${n}$`, dr(`y = ${n}`), [[dr(`x = ${n}`), 'Qui se rapproche de ce nombre : $x$ ou $f(x)$ ? Et sur quel axe lit-on $f(x)$ ?'], [RIEN, 'La courbe se rapproche bien d\'une droite. Que devient la hauteur des points quand on s\'éloigne ?'], [DEUX, 'Une seule limite donne une seule asymptote. Qui se rapproche de ce nombre : $x$ ou $f(x)$ ?']], H],
[`$${lim(`${n}^{${s}}`)} = ${i2}$`, dr(`x = ${n}`), [[dr(`y = ${n}`), 'Qui se rapproche de ce nombre : $x$ ou $f(x)$ ? Et sur quel axe lit-on $x$ ?'], [RIEN, 'Près de cette valeur de $x$, les points partent très haut ou très bas. Le long de quelle droite ?'], [DEUX, 'Une seule limite donne une seule asymptote. Qui se rapproche de ce nombre : $x$ ou $f(x)$ ?']], V],
Math.random() < 0.5 ? [`$${lim(inf)} = ${i2}$`, RIEN, [['L\'axe des abscisses', 'Il faudrait que $f(x)$ se rapproche de $0$. Est-ce le cas ?'], ['L\'axe des ordonnées', 'Il faudrait que $x$ se rapproche de $0$. Est-ce le cas ?'], ['Les deux axes', 'Pour suivre un axe, $x$ ou $f(x)$ doit se rapprocher de $0$. Est-ce le cas ?']], 'Quand $x$ et $f(x)$ partent tous les deux à l\'infini, la courbe ne suit aucune droite parallèle à un axe.']
: [`$${lim(String(n))} = ${p}$`, RIEN, [[dr(`x = ${n}`), 'Pour une asymptote verticale, il faudrait que $f(x)$ parte à l\'infini. Est-ce le cas ?'], [dr(`y = ${p}`), 'Pour une asymptote horizontale, il faudrait que $x$ parte à l\'infini. Est-ce le cas ?'], [`Les droites d'équations $x = ${n}$ et $y = ${p}$`, 'Pour une asymptote, l\'une des deux quantités doit partir à l\'infini. Est-ce le cas ?']], 'Les deux nombres sont finis : la courbe se rapproche seulement d\'un point.']
]);
return qcm({ ...base, statement: `On sait que ${E}.\n\nQuelle asymptote à la courbe de $f$ cette limite donne-t-elle ?`, bon, faux, hint1: 'Dans cette égalité, qui part à l\'infini : $x$, $f(x)$, les deux ou aucun ?', hint2: 'Une asymptote horizontale a pour équation $y = \\dots$ : elle se lit en hauteur. Une asymptote verticale a pour équation $x = \\dots$', solution: `${pq}\n\nRéponse : ${bon[0].toLowerCase()}${bon.slice(1)}.` });
};
const pasDichotomie = () => {
const [a, l, cr, k, y] = cherche(() => [rnd(-3, 5), pick([1, 2, 0.5]), Math.random() < 0.5, pick([0, 0, rnd(-5, 9)]), rnd(-40, 90) / 10], ([, , , u, v]) => Math.abs(u - v) >= 0.3 && Math.abs(u - v) < 4 && v !== 0), b = a + l, m = a + l / 2, gauche = cr === y > k;
const I = (u, v) => `[${rep(u)};${rep(v)}]`, [u, v] = gauche ? [a, m] : [m, b], IL = (g, d) => `[${nb(g)} ; ${nb(d)}]`, s = y > k ? '>' : '<';
return exo({
title: 'Un pas de dichotomie', skill: 'Choisir la moitié d\'intervalle qui contient la solution',
statement: `Une fonction $f$ est continue et strictement ${cr ? 'croissante' : 'décroissante'} sur $${IL(a, b)}$. L'équation $f(x) = ${k}$ y a une unique solution $\\alpha$.\n\nAu milieu, on calcule $f(${nb(m)}) = ${nb(y)}$.\n\nDans quelle moitié de l'intervalle se trouve $\\alpha$ ?\n\n*Écrire l'intervalle avec des crochets, par exemple [7;7,5].*`,
answer: I(u, v), answerType: 'intervalle', acceptedAnswers: [`]${rep(u)};${rep(v)}[`, `[${rep(u)};${rep(v)}[`, `]${rep(u)};${rep(v)}]`],
hint1: `Compare $f(${nb(m)})$ et $${k}$. À droite du milieu, les valeurs de $f$ sont-elles plus grandes ou plus petites que $f(${nb(m)})$ ?`, hint2: `On a $${nb(y)} ${s} ${k}$, donc $f(${nb(m)}) ${s} f(\\alpha)$. La fonction est ${cr ? 'croissante : l\'ordre est conservé' : 'décroissante : l\'ordre est renversé'}.`,
solution: `On a $f(${nb(m)}) = ${nb(y)} ${s} ${k}$, c'est-à-dire $f(${nb(m)}) ${s} f(\\alpha)$.\n\nComme $f$ est strictement ${cr ? 'croissante, $f$ conserve l\'ordre' : 'décroissante, $f$ renverse l\'ordre'} : $${nb(m)} ${gauche ? '>' : '<'} \\alpha$.\n\nDonc $\\alpha$ est dans $${IL(u, v)}$.`,
fautes: [{ a: gauche ? I(m, b) : I(a, m), m: `Trace l'allure d'une fonction ${cr ? 'croissante' : 'décroissante'}, place le point d'abscisse $${nb(m)}$, puis cherche de quel côté la courbe atteint la hauteur $${k}$.` }, { a: I(a, b), m: 'C\'est l\'intervalle de départ. Après une étape, on n\'en garde que la moitié.' }]
});
};
const garantie = () => {
const [X, V, k2] = cherche(() => { const x = [rnd(-3, 0)]; for (let i = 0; i < 3; i++) x.push(x[i] + rnd(1, 3)); const u = pick([1, -1]), v = [rnd(-5, 5)]; for (let i = 0; i < 3; i++) v.push(v[i] + (i % 2 ? -u : u) * rnd(3, 8)); return [x, v, rnd(-7, 7)]; }, ([, v, k]) => v.every((y) => Math.abs(y) < 10 && y !== k) && new Set(v).size === 4 && [0, 1, 2].filter((i) => (v[i] - k) * (v[i + 1] - k) < 0).length > 1);
const J = (i, j = i + 1) => `$[${X[i]} ; ${X[j]}]$`, dans = (i, k) => (V[i] - k) * (V[i + 1] - k) < 0, E = (k) => `l'équation $f(x) = ${k}$`;
const [i, j, l] = melange([0, 1, 2]), k1 = cherche(() => rnd(-9, 9), (k) => dans(i, k) && k !== k2), k3 = cherche(() => rnd(-9, 12), (k) => !dans(j, k) && !V.includes(k) && k !== k1), c = [0, 1, 2].filter((e) => dans(e, k2)).length, vrai = Math.random() < 0.5, n = vrai ? c : c + 1, mots = ['', 'une', 'deux', 'trois', 'quatre'];
const k4 = cherche(() => rnd(-9, 9), (k) => dans(l, k) && k !== k2);
return multi({
titre: 'Ce que garantit le théorème des valeurs intermédiaires', competence: 'Vérifier les hypothèses et la conclusion d\'un théorème',
sujet: `Une fonction $f$ est **continue** sur ${J(0, 3)}. On ne connaît que ces valeurs :\n\n| $x$ | ${X.map((x) => `$${x}$`).join(' | ')} |\n|---|---|---|---|---|\n| $f(x)$ | ${V.map((y) => `$${y}$`).join(' | ')} |`,
question: 'Quelles affirmations sont certaines avec ces seules informations ?',
propositions: [
{ t: `Dans ${J(i)}, ${E(k1)} a au moins une solution.`, v: true, p: `$f$ est continue, et $${k1}$ est compris entre $${V[i]}$ et $${V[i + 1]}$.` },
{ t: `Dans ${J(j)}, ${E(k3)} a au moins une solution.`, v: false, p: `$${k3}$ n'est pas compris entre $${V[j]}$ et $${V[j + 1]}$ : le théorème ne dit rien.` },
{ t: `Dans ${J(0, 3)}, ${E(k2)} a au moins ${mots[n]} solutions.`, v: vrai, p: `Le nombre $${k2}$ est compris entre deux valeurs voisines du tableau sur $${c}$ des trois intervalles : on est sûr d'avoir au moins $${c}$ solutions, pas plus.` },
pick([{ t: `Dans ${J(l)}, ${E(k4)} a une seule solution.`, v: false, p: 'Il y a au moins une solution. Mais on ne sait pas si $f$ est strictement monotone, donc il peut y en avoir plusieurs.' }, { t: `Sur ${J(l)}, $f$ est ${V[l + 1] > V[l] ? 'croissante' : 'décroissante'}.`, v: false, p: 'Deux valeurs ne donnent pas les variations : la fonction peut monter et descendre entre les deux.' }])
],
indice: 'Le théorème demande deux choses : une fonction continue, et un nombre compris entre deux valeurs connues.', indice2: 'Imagine plusieurs courbes continues qui passent par les quatre points du tableau. L\'affirmation est-elle vraie pour toutes ?'
});
};
const oscille = () => {
const t = pick(['sin', 'cos']), S = `\\${t}(x)`, d = rnd(-6, 6, [0]), k = rnd(2, 6), a = rnd(-5, 5, [0]), c = rnd(2, 5), g = pick([1, -1]), sg = g > 0 ? '+' : '-', RIEN = '$f$ n\'a pas de limite en $+\\infty$', E = (v) => `$${lim(PI)} = ${v}$`, A = a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`;
const enc = `$-1 \\leqslant ${S} \\leqslant 1$`, inf = a > 0 ? PI : MI, non = 'Le terme qui oscille n\'a pas de limite, mais il reste entre deux nombres. Encadre toute l\'expression avant de conclure.', trop = 'Un terme qui reste entre deux nombres ne part pas à l\'infini. Regarde les autres termes : lequel devient grand ?';
const [e, bon, sol, faux] = pick([
() => [`${d} ${sg} \\dfrac{${k}${S}}{x}`, E(d), `Pour $x > 0$, ${enc} donne :\n$$${d} - \\frac{${k}}{x} \\leqslant f(x) \\leqslant ${d} + \\frac{${k}}{x}$$\nLes deux bornes tendent vers $${d}$ en $+\\infty$. D'après le théorème des gendarmes, $f(x)$ tend aussi vers $${d}$.`, [[RIEN, non], [E(d + g * k), 'Tu as gardé le coefficient du terme qui oscille. Que devient ce terme, une fois divisé par un très grand nombre ?'], [E(0), 'Le terme qui oscille disparaît bien, mais il y a un autre terme.'], [E(PI), trop]]],
() => [`\\dfrac{${A} ${sg} ${k}${S}}{${c}x}`, E(fr(a, c)), `Pour $x > 0$, on sépare la fraction :\n$$f(x) = ${fr(a, c)} ${sg} \\frac{${k}${S}}{${c}x}$$\nComme ${enc}, le dernier terme est compris entre $-\\dfrac{${k}}{${c}x}$ et $\\dfrac{${k}}{${c}x}$, qui tendent vers $0$. D'après le théorème des gendarmes, $f(x)$ tend vers $${fr(a, c)}$.`, [[RIEN, non], [E(fr(a + g * k, c)), 'Tu as additionné les deux coefficients. Le terme qui oscille n\'est pas multiplié par $x$ : que devient-il après la division ?'], [E(inf), 'Le numérateur part à l\'infini, mais le dénominateur aussi. Sépare la fraction en deux.'], [E(0), 'Le terme qui oscille disparaît bien. Que devient l\'autre terme du numérateur, une fois divisé ?']]],
() => [`${A} ${sg} ${k}${S}`, E(inf), `Comme ${enc}, on a $f(x) ${a > 0 ? `\\geqslant ${A} - ${k}` : `\\leqslant ${A} + ${k}`}$ pour tout réel $x$.\n\nOr $${A} ${a > 0 ? '-' : '+'} ${k}$ tend vers $${inf}$ en $+\\infty$. Par comparaison, $f(x)$ tend aussi vers $${inf}$.`, [[RIEN, non], [E(a > 0 ? MI : PI), 'Quel est le signe du coefficient de $x$ ? C\'est ce terme qui devient grand.'], [E(0), 'Calcule $f(1000)$ à la calculatrice : ce nombre est-il proche de $0$ ?'], [E(a + g * k), 'Tu as additionné les coefficients. L\'un des deux termes grandit sans fin : lequel ?']]],
() => [`${d} ${sg} ${k}${S}`, RIEN, `Quand $x$ augmente, $${S}$ reprend sans fin toutes les valeurs entre $-1$ et $1$.\n\nDonc $f(x)$ reprend sans fin toutes les valeurs entre $${d - k}$ et $${d + k}$ : elle ne se rapproche d'aucun nombre. Elle n'a pas de limite en $+\\infty$.`, [[E(d), 'C\'est la valeur moyenne : la courbe y repasse, mais s\'en éloigne toujours autant. Reste-t-elle dans un petit intervalle autour de ce nombre ?'], [E(d + g * k), 'La fonction peut prendre cette valeur, mais elle s\'en éloigne ensuite. Une limite demande de rester tout près.'], [E(PI), 'Les valeurs de cette fonction restent comprises entre deux nombres. Lesquels ?']]],
() => [`${d} ${sg} ${k}e^{-x}${S}`, E(d), `Comme ${enc} et $e^{-x} > 0$, $f(x)$ est compris entre $${d} - ${k}e^{-x}$ et $${d} + ${k}e^{-x}$.\n\nOr $e^{-x} \\to 0$ en $+\\infty$ : les deux bornes tendent vers $${d}$. D'après le théorème des gendarmes, $f(x)$ tend aussi vers $${d}$.`, [[RIEN, non], [E(d + g * k), 'Tu as remplacé l\'exponentielle par $1$ : c\'est sa valeur en $0$. Vers quoi tend-elle en $+\\infty$ ?'], [E(0), 'Le terme qui oscille disparaît bien, mais il y a un autre terme.'], [E(PI), 'Vers quoi tend $e^{-x}$ quand $x$ devient très grand ? Pense à $\\frac{1}{e^x}$.']]]
])();
return qcm({ title: 'Limite d\'une expression avec un sinus ou un cosinus', skill: 'Encadrer ou comparer pour trouver une limite', statement: `Soit $f(x) = ${e}$ sur $]0 ; +\\infty[$. Quelle est la limite de $f$ en $+\\infty$ ?`, bon, faux: melange(faux), hint1: `$${S}$ n'a pas de limite en $+\\infty$. Entre quels nombres reste-t-il toujours ?`, hint2: `Pars de ${enc}, puis encadre $f(x)$. Que deviennent les deux bornes ?`, solution: sol });
};
const quiGagne = () => {
const n = rnd(1, 5), k = rnd(2, 9), d = rnd(-7, 7, [0]), P = n === 1 ? 'x' : `x^${n}`, CC = `\\frac{${P}}{e^x} \\to 0`, INV = `\\frac{e^x}{${P}} \\to +\\infty`, impair = n % 2 === 1;
const [ou, e, r, s] = pick([
[PI, `\\dfrac{${k}${P}}{e^x}`, '0', `Par croissances comparées, $${CC}$. En multipliant par $${k}$, la limite reste $0$.`],
[PI, `\\dfrac{${k}e^x}{${P}}`, PI, `Par croissances comparées, $${INV}$. En multipliant par $${k} > 0$, la limite reste $+\\infty$.`],
[PI, `${k}${P} - e^x`, MI, `Forme indéterminée $\\infty - \\infty$. On factorise par $e^x$ :\n$$f(x) = e^x\\left(\\frac{${k}${P}}{e^x} - 1\\right)$$\nPar croissances comparées, la parenthèse tend vers $-1$. Par produit, la limite est $-\\infty$.`],
[PI, `e^x - ${k}${P}`, PI, `Forme indéterminée $\\infty - \\infty$. On factorise par $e^x$ :\n$$f(x) = e^x\\left(1 - \\frac{${k}${P}}{e^x}\\right)$$\nPar croissances comparées, la parenthèse tend vers $1$. Par produit, la limite est $+\\infty$.`],
[MI, `${k}${P}e^x`, '0', `Par croissances comparées, $${P}e^x \\to 0$ en $-\\infty$. En multipliant par $${k}$, la limite reste $0$.`],
[PI, `${d} + ${k}${P}e^{-x}`, String(d), `On écrit $${P}e^{-x} = \\frac{${P}}{e^x}$. Par croissances comparées, ce quotient tend vers $0$. Par somme, la limite est $${d}$.`],
[PI, `\\dfrac{${k}e^x + ${P}}{e^x}`, String(k), `On sépare la fraction :\n$$f(x) = ${k} + \\frac{${P}}{e^x}$$\nPar croissances comparées, $${CC}$. La limite est donc $${k}$.`],
[MI, `${k}${P}e^{-x}`, impair ? MI : PI, `Quand $x \\to -\\infty$, $-x \\to +\\infty$, donc $e^{-x} \\to +\\infty$. De plus, $${P} \\to ${impair ? MI : PI}$${n === 1 ? '' : `, car l'exposant $${n}$ est ${impair ? 'impair' : 'pair'}`}.\n\nCe n'est pas une forme indéterminée : par produit, comme $${k} > 0$, la limite est $${impair ? MI : PI}$.`]
]);
const M = { [PI]: 'Contrôle le signe et la taille : calcule $f(x)$ à la calculatrice pour $x = 20$ ou $x = -20$, selon la question.', [MI]: 'Contrôle le signe et la taille : calcule $f(x)$ à la calculatrice pour $x = 20$ ou $x = -20$, selon la question.', 0: 'Écris l\'expression comme un quotient ou un produit. L\'exponentielle est-elle en haut ou en bas ? Que vaut-elle à peu près, de ce côté-là ?', n: 'Calcule $f(x)$ pour un $x$ très loin, du côté demandé. Les valeurs se rapprochent-elles de ce nombre ?' };
return qcm({
title: 'Qui l\'emporte : l\'exponentielle ou la puissance ?', skill: 'Utiliser les croissances comparées', statement: `Quelle est la limite de $f(x) = ${e}$ quand $x$ tend vers $${ou}$ ?`,
bon: `$${r}$`, faux: [[`$${PI}$`, M[PI]], [`$${MI}$`, M[MI]], ['$0$', ['0', PI, MI].includes(r) ? M[0] : 'Calcule $f(20)$ à la calculatrice : ce nombre est-il proche de $0$ ? Cherche la limite de chaque terme, un par un.'], [`$${k}$`, M.n]].filter(([t]) => t !== `$${r}$`),
hint1: 'Cherche d\'abord la limite de chaque morceau. As-tu une forme indéterminée ?', hint2: 'En $+\\infty$, $e^x$ l\'emporte sur toutes les puissances de $x$. En $-\\infty$, $e^x$ tend vers $0$ et $e^{-x}$ vers $+\\infty$.', solution: s
});
};
const tours = () => {
const F = pick([['x**3 + x', 1], ['x**2 + 3*x', 1], ['2*x**3 + 5', 1]]), [a, l, p, n] = cherche(() => { const u = rnd(0, 4), w = pick([1, 2, 3, 4, 5, 6, 8]), e = pick([0.1, 0.05, 0.01, 0.005, 0.001]); let z = 0; while (w / 2 ** z > e) z++; return [u, w, e, z]; }, ([, , , z]) => z > 3);
const f = (x) => (F[0][0] === '2' ? 2 * x ** 3 + 5 : F[0].includes('**3') ? x ** 3 + x : x * x + 3 * x), b = a + l, k = cherche(() => rnd(f(a) + 1, f(b) - 1), () => true);
return exo({
title: 'Nombre de tours d\'une dichotomie', skill: 'Prévoir l\'exécution d\'un programme de dichotomie',
statement: `Ce programme encadre la solution de l'équation $f(x) = ${nb(k)}$.\n\n${programme(['def f(x):', `    return ${F[0]}`, '', `a, b = ${a}, ${b}`, 'n = 0', `while b - a > ${p}:`, '    m = (a + b) / 2', `    if f(m) < ${k}:`, '        a = m', '    else:', '        b = m', '    n = n + 1', 'print(n)'], 'python')}\n\nQuel nombre s'affiche ?`, answer: String(n),
hint1: 'Inutile de calculer des images. À chaque tour, que devient la longueur $b - a$ ?', hint2: `La longueur vaut $${l}$ au départ, et elle est divisée par $2$ à chaque tour. Quand passe-t-elle sous $${nb(p)}$ ?`,
solution: `La longueur de l'intervalle vaut $${l}$ au départ. Elle est divisée par $2$ à chaque tour : après $n$ tours, elle vaut $\\dfrac{${l}}{2^n}$.\n\nLa boucle continue tant que cette longueur dépasse $${nb(p)}$, c'est-à-dire tant que $2^n < ${nb(Math.round(l / p))}$.\n\nOr $2^{${n - 1}} = ${nb(2 ** (n - 1))}$ et $2^{${n}} = ${nb(2 ** n)}$ : le programme affiche $${n}$.`,
fautes: [{ a: String(Math.round(l / p)), m: 'C\'est le nombre de petits morceaux de cette longueur dans l\'intervalle. Ici, chaque tour divise la longueur par $2$ : elle diminue bien plus vite.' }, { a: [n - 2, n - 1, n + 1, n + 2].map(String), m: 'Calcule la longueur de l\'intervalle après ce nombre de tours, puis un tour plus tôt. À quel moment la condition du `while` devient-elle fausse ?' }]
});
};
const condition = () => {
const D = [['x**3 + 2*x', (x) => x ** 3 + 2 * x, 1, 'x^3 + 2x'], ['x**2 + 4*x', (x) => x * x + 4 * x, 1, 'x^2 + 4x'], ['30 - x**3', (x) => 30 - x ** 3, -1, '30 - x^3'], ['40 - 3*x**2', (x) => 40 - 3 * x * x, -1, '40 - 3x^2'], ['12 / x', (x) => 12 / x, -1, '\\frac{12}{x}'], ['x**2 - 1 / x', (x) => x * x - 1 / x, 1, 'x^2 - \\frac{1}{x}']];
const but = (f, a, b, ok) => { for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (ok(m)) a = m; else b = m; } return (a + b) / 2; };
const [[code, f, s, tex], a, b, k, haut] = cherche(() => { const u = rnd(1, 2); return [pick(D), u, u + rnd(1, 2), rnd(1, 30), Math.random() < 0.5]; }, ([[, g, z], u, v, w]) => { const r = but(g, u, v, (m) => (g(m) - w) * z < 0); return Math.abs(g(r) - w) < 0.01 && r > u + 0.15 && r < v - 0.15 && Math.abs(r - w) > 0.15; });
const inf = haut === s > 0, op = inf ? '<' : '>', no = inf ? '>' : '<', c = (t) => `\`${t}\``;
return qcm({
title: 'Condition à compléter dans une dichotomie', skill: 'Adapter un programme de dichotomie au sens de variation',
statement: `Sur $[${a} ; ${b}]$, la fonction $f(x) = ${tex}$ est continue et strictement monotone. Ce programme doit encadrer la solution $\\alpha$ de l'équation $f(x) = ${k}$.\n\n${programme(['def f(x):', `    return ${code}`, '', `a, b = ${a}, ${b}`, 'while b - a > 0.001:', '    m = (a + b) / 2', '    if ..... :', `        ${haut ? 'a' : 'b'} = m`, '    else:', `        ${haut ? 'b' : 'a'} = m`, 'print(a, b)'], 'python')}\n\nPar quoi faut-il remplacer les pointillés ?`,
bon: c(`f(m) ${op} ${k}`),
faux: melange([[c(`f(m) ${no} ${k}`), 'La fonction est-elle croissante ou décroissante ? Avec cette condition, vérifie sur un tour que la moitié gardée contient bien la solution.'], [c(`f(m) ${op} 0`), 'Ce test conviendrait pour résoudre $f(x) = 0$. Relis l\'équation que l\'on veut résoudre.'], [c(`m ${op} ${k}`), 'Ce nombre est une image, pas une abscisse. Que faut-il comparer à lui ?']]),
hint1: `Calcule $f(${a})$ et $f(${b})$ : la fonction est-elle croissante ou décroissante ?`, hint2: `Si la condition est vraie, on garde la moitié ${haut ? 'de droite : il faut que $\\alpha$ soit plus grand que $m$' : 'de gauche : il faut que $\\alpha$ soit plus petit que $m$'}.`,
solution: `On a $f(${a}) ${Number.isInteger(f(a)) ? '=' : '\\approx'} ${nb(Math.round(f(a) * 100) / 100)}$ et $f(${b}) ${Number.isInteger(f(b)) ? '=' : '\\approx'} ${nb(Math.round(f(b) * 100) / 100)}$ : la fonction est strictement ${s > 0 ? 'croissante' : 'décroissante'}.\n\nSi la condition est vraie, $m$ remplace $${haut ? 'a' : 'b'}$ : on garde la moitié ${haut ? 'de droite' : 'de gauche'}. Il faut donc que $m ${haut ? '<' : '>'} \\alpha$.\n\nComme $f$ est ${s > 0 ? 'croissante, cela revient à' : 'décroissante, l\'ordre est renversé : cela revient à'} $f(m) ${op} f(\\alpha)$, c'est-à-dire $f(m) ${op} ${k}$.`
});
};
const demonstration = () => ordre({
titre: 'Démonstration sur les limites ou la continuité à reconstituer', competence: 'Rédiger une démonstration', redaction: true,
...pick([
{ sujet: 'On veut démontrer que $\\lim\\limits_{x \\to +\\infty} e^x = +\\infty$. Les étapes sont mélangées.', etapes: ['On pose $g(x) = e^x - x$, pour tout réel $x$. Sa dérivée est $g\'(x) = e^x - 1$.', 'Cette dérivée est négative avant $0$ et positive après : $g$ a donc un minimum en $0$, égal à $1$.', 'Ce minimum est strictement positif, donc $e^x > x$ pour tout réel $x$.', 'Quand $x$ tend vers $+\\infty$, cette inégalité et la comparaison donnent $e^x \\to +\\infty$.'], retenir: 'On compare l\'exponentielle à une fonction plus simple, dont on connaît la limite.', indice: 'Quelle fonction faut-il étudier pour comparer $e^x$ et $x$ ?' },
{ sujet: 'Soit $f$ une fonction dérivable en $a$. On veut démontrer que $f$ est continue en $a$. Les étapes sont mélangées.', etapes: ['Pour $x \\neq a$, on note $t(x)$ le taux de variation $\\frac{f(x) - f(a)}{x - a}$, d\'où $f(x) - f(a) = (x - a) \\times t(x)$.', 'Quand $x$ tend vers $a$, le premier facteur tend vers $0$ et le second vers $f\'(a)$, car $f$ est dérivable en $a$.', 'Par produit de ces deux limites, $f(x) - f(a)$ tend vers $0 \\times f\'(a) = 0$.', 'Donc $f(x)$ tend vers $f(a)$ : c\'est la définition de la continuité en $a$.'], retenir: 'Dérivable entraîne continue. La réciproque est fausse : pense à la valeur absolue en $0$.', indice: 'La dérivabilité parle du taux de variation. Comment le faire apparaître ?' },
{ sujet: 'On sait que $e^t > t$ pour tout réel $t$. On veut démontrer que $\\lim\\limits_{x \\to +\\infty} \\frac{e^x}{x} = +\\infty$. Les étapes sont mélangées.', etapes: ['Soit $x > 0$. On applique l\'inégalité connue avec $t = \\frac{x}{2}$ : $e^{\\frac{x}{2}} > \\frac{x}{2}$.', 'Les deux membres sont positifs : on les élève au carré, et on obtient $e^x > \\frac{x^2}{4}$.', 'On divise cette nouvelle inégalité par $x > 0$ : $\\frac{e^x}{x} > \\frac{x}{4}$.', 'Le membre de droite tend vers $+\\infty$ : par comparaison, celui de gauche aussi.'], retenir: 'Élever au carré donne une puissance de $x$ de plus que nécessaire : il en reste une après la division.', indice: 'Quelle inégalité fait apparaître $x^2$, et non $x$ ?' },
{ sujet: `On veut démontrer que l'équation $e^x + x = ${rnd(3, 6)}$ a une unique solution dans $[0 ; 2]$. Les étapes sont mélangées.`, etapes: ['On pose $f(x) = e^x + x$ sur $[0 ; 2]$, et on calcule sa dérivée : $f\'(x) = e^x + 1$.', 'Cette dérivée est strictement positive, comme somme de deux nombres strictement positifs.', 'D\'après ce signe, $f$ est strictement croissante ; elle est aussi continue, puisqu\'elle est dérivable.', 'De plus, le second membre de l\'équation est compris entre $f(0) = 1$ et $f(2) \\approx 9{,}4$. Toutes les hypothèses sont réunies.', 'Le corollaire du théorème des valeurs intermédiaires s\'applique : la solution existe et elle est unique.'], retenir: 'Continuité, stricte monotonie, position de $k$ : trois vérifications avant de conclure.', indice: 'Pour conclure, il faut citer le théorème. Que faut-il avoir vérifié avant ?' }
])
});
const contreExemple = () => {
const c = rnd(1, 5), n = rnd(1, 6), k = rnd(2, 4), Z = { a: `$f(x) = |x - ${c}|$`, b: `$f(x) = -1$ si $x < ${c}$, et $f(x) = 1$ si $x \\geqslant ${c}$`, c: `$f(x) = ${n} - e^{-x}$`, d: `$f(x) = x - ${k}\\sin(x)$`, e: `$f(x) = ${k}\\cos(x)$`, f: `$f(x) = (x - ${c})^2$`, g: '$f(x) = e^x$' };
const MONTE = 'elle tend vers $+\\infty$ en $+\\infty$, mais elle commence par descendre sur $[0 ; +\\infty[$', TOUCHE = `elle s'annule seulement en $${c}$, mais elle reste positive des deux côtés`;
const [A, H, p] = pick([
['Toute fonction continue sur $\\mathbb{R}$ est dérivable sur $\\mathbb{R}$', 'acdefg', { a: `elle est continue, mais sa courbe a un angle au point d'abscisse $${c}$ : elle n'y est pas dérivable` }],
['Toute fonction strictement croissante sur $\\mathbb{R}$ tend vers $+\\infty$ en $+\\infty$', 'cg', { c: `elle est strictement croissante, car $f'(x) = e^{-x} > 0$, mais elle tend vers $${n}$` }],
['Toute fonction qui tend vers $+\\infty$ en $+\\infty$ est croissante sur $[0 ; +\\infty[$', 'adfg', { a: MONTE, d: MONTE, f: MONTE }],
['Toute fonction dont les valeurs restent comprises entre deux nombres a une limite en $+\\infty$', 'be', { e: `ses valeurs restent entre $-${k}$ et $${k}$, mais elle oscille sans fin` }],
['Si une fonction prend une valeur négative et une valeur positive, alors elle prend la valeur $0$', 'bcde', { b: `elle prend les valeurs $-1$ et $1$, mais jamais $0$ : elle n'est pas continue en $${c}$` }],
['Si une fonction continue s\'annule une seule fois, alors elle change de signe', 'acf', { a: TOUCHE, f: TOUCHE }],
['Si une fonction continue change de signe, alors elle s\'annule une seule fois', 'cde', { d: 'elle s\'annule trois fois ; elle n\'est pas monotone', e: 'elle s\'annule une infinité de fois' }]
]);
const j = pick(Object.keys(p)), F = 'abcdefg'.split('').filter((e) => !p[e]), H1 = tire(F.filter((e) => H.includes(e)), 1), autres = [...H1, ...tire(F.filter((e) => !H.includes(e)), 3 - H1.length)], reste = autres.length < 3 ? tire(F.filter((e) => !autres.includes(e)), 3 - autres.length) : [];
return qcm({
title: 'Contre-exemple : quelle fonction le prouve ?', skill: 'Montrer qu\'une affirmation est fausse', statement: `${prenom().nom} affirme : « ${A}. »\n\nC'est **faux**.\n\nQuelle fonction, définie sur $\\mathbb{R}$, le prouve ?`,
bon: Z[j], faux: [...autres, ...reste].map((e) => [Z[e], H.includes(e) ? 'Cette fonction vérifie l\'hypothèse, mais aussi la conclusion. Elle est d\'accord avec l\'affirmation : elle ne prouve pas qu\'elle est fausse.' : 'Cette fonction ne vérifie pas l\'hypothèse de l\'affirmation : elle n\'est pas concernée, donc elle ne prouve rien.']),
hint1: 'Un contre-exemple vérifie l\'hypothèse, mais pas la conclusion.', hint2: 'Trace l\'allure des quatre courbes, puis teste d\'abord l\'hypothèse.', solution: `Il faut une fonction qui vérifie l'hypothèse sans vérifier la conclusion.\n\nLa fonction ${Z[j].replace(/^\$f\(x\) = /, 'définie par $f(x) = ')} convient : ${p[j]}.`
});
};
const asymptotesInverse = () => {
const [p, q, u, b, , zero] = cherche(() => { const P = rnd(-4, 4, [0]), Q = rnd(-4, 4, [0]), U = rnd(-5, 5), V = rnd(-6, 6); return [P, Q, U, V * (U - P) - Q * U, V, Math.random() < 0.5]; }, ([P, Q, U, B, V, z]) => { const e = [B, V * (U + P) - Q * U, V * (U - Q) - P * U], l = z ? [-B / Q, B, -B / P, -e[1] / Q, -e[2] / P, B / Q] : [...e, V * (U - P)]; return new Set(l).size === l.length && U !== P && V !== Q && V !== 0 && U !== 0 && B !== 0 && Math.abs(B) < 25 && P !== Q && P !== -Q && U !== V; }), v = (q * u + b) / (u - p);
const D = `x ${plus(-p)}`, f2 = v * (u + p) - q * u, f3 = v * (u - q) - p * u, r = zero ? rep(-b, q) : String(b), R = (z, a = q) => (zero ? rep(-z, a) : String(z));
return exo({
title: 'Fonction retrouvée à partir de ses asymptotes', skill: 'Traduire des asymptotes en équations',
statement: `Soit $f(x) = \\dfrac{ax + b}{x + c}$, où $a$, $b$ et $c$ sont des réels. Sa courbe a pour asymptotes les droites d'équations $x = ${p}$ et $y = ${q}$, et elle passe par le point $A(${u} ; ${v})$.\n\n${zero ? `En quelle abscisse la courbe coupe-t-elle l'axe des abscisses ?\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*` : 'Combien vaut $b$ ?'}`, answer: r,
hint1: 'L\'asymptote verticale donne la valeur qui annule le dénominateur. À quoi correspond l\'asymptote horizontale ?', hint2: `On trouve $f(x) = \\dfrac{${q === 1 ? '' : q === -1 ? '-' : q}x + b}{${D}}$. Utilise maintenant le point $A$.`,
solution: `**Asymptote verticale.** Le dénominateur s'annule en $${p}$, donc $c = ${-p}$.\n\n**Asymptote horizontale.** En $+\\infty$, $f(x)$ tend vers $a$, donc $a = ${q}$.\n\n**Point $A$.** $f(${u}) = ${v}$ s'écrit $\\dfrac{${q * u} + b}{${u - p}} = ${v}$, soit $${q * u} + b = ${v * (u - p)}$. Donc $b = ${b}$, et le numérateur ne s'annule pas en $${p}$ : la droite verticale est bien asymptote.${zero ? `\n\n**Axe des abscisses.** La courbe coupe l'axe quand le numérateur est nul : $${poly([q, b])} = 0$, soit $x = ${fr(-b, q)}$.` : ''}`,
fautes: [...(zero ? [{ a: String(b), m: 'C\'est peut-être $b$. On demande l\'abscisse d\'un point où $f(x) = 0$ : résous cette équation.' }, { a: rep(b, -p), m: 'C\'est l\'image de $0$, donc le point sur l\'axe des ordonnées. Sur l\'axe des abscisses, c\'est $f(x)$ qui vaut $0$.' }] : []), { a: R(f2), m: 'Vérifie $c$ : le dénominateur $x + c$ doit s\'annuler pour la valeur de $x$ donnée par l\'asymptote verticale.' }, { a: R(f3, p), m: 'As-tu échangé les rôles des deux asymptotes ? L\'une fixe le dénominateur, l\'autre la limite à l\'infini.' }, { a: zero ? rep(b, q) : String(v * (u - p)), m: zero ? 'Reprends la résolution de l\'équation « numérateur = 0 », en surveillant le signe.' : 'Il reste à tenir compte du terme $ax$ au numérateur, pour l\'abscisse de $A$.' }]
});
};
const troisSolutions = () => {
const [p, e, c] = cherche(() => [rnd(-3, 2), pick([2, 3]), rnd(-9, 9)], ([P, E, z]) => { const Q = P + E, m = P * P * (3 * Q - P) + z; return z !== 0 && Math.abs(m) < 90 && Math.abs(m) > 1 && Math.abs(m - E ** 3) > 1 && [m, m - 1, m - E ** 3, m - E ** 3 + 1].every((y) => y !== P && y !== Q); }), q = p + e, M = p * p * (3 * q - p) + c, m = M - e ** 3, F = poly([2, -3 * (p + q), 6 * p * q, c]), qui = pick(['n', 'g', 'p', 'g', 'p']);
const r = { n: e ** 3 - 1, g: M - 1, p: m + 1 }[qui];
return exo({
title: 'Pour quelles valeurs de k y a-t-il trois solutions ?', skill: 'Discuter le nombre de solutions selon un paramètre',
statement: `Soit $f(x) = ${F}$ sur $\\mathbb{R}$. On s'intéresse aux entiers $k$ pour lesquels l'équation $f(x) = k$ a **exactement trois** solutions.\n\n${{ n: 'Combien y a-t-il de tels entiers $k$ ?', g: 'Quel est le plus grand de ces entiers $k$ ?', p: 'Quel est le plus petit de ces entiers $k$ ?' }[qui]}`, answer: String(r),
hint1: 'Dresse le tableau de variations de $f$, avec ses limites. À quelle hauteur une droite horizontale coupe-t-elle la courbe trois fois ?', hint2: `$f'(x) = ${poly([6, -6 * (p + q), 6 * p * q])} = ${p * q ? `6(x ${plus(-p)})(x ${plus(-q)})` : `6x(x ${plus(-p - q)})`}$. Calcule les deux extremums.`,
solution: `On calcule $f'(x) = ${poly([6, -6 * (p + q), 6 * p * q])}$. Ce trinôme s'annule en $${p}$ et en $${q}$, et $f(${p}) = ${M}$, $f(${q}) = ${m}$.\n\n${G.atelierTableaux.variations({ x: ['-∞', txt(p), txt(q), '+∞'], v: ['-∞', txt(M), txt(m), '+∞'], nom: 'f(x)', signe: ['+', '-', '+'], derivee: 'f\'(x)' })}\n\nSur chacun des trois intervalles, $f$ est continue et strictement monotone. L'équation $f(x) = k$ a une solution par flèche, donc trois solutions différentes, si et seulement si $${m} < k < ${M}$. Si $k$ est égal à l'un des deux extremums, il n'y en a que deux.\n\n${{ n: `Les entiers qui conviennent vont de $${m + 1}$ à $${M - 1}$ : il y en a $${r}$.`, g: `Le plus grand entier qui convient est $${r}$.`, p: `Le plus petit entier qui convient est $${r}$.` }[qui]}`,
fautes: [...(qui === 'n' ? [{ a: [String(e ** 3), String(e ** 3 + 1)], m: 'Que se passe-t-il quand $k$ est égal au maximum ou au minimum local ? Compte alors les solutions.' }] : [{ a: String(qui === 'g' ? M : m), m: 'Pour ce nombre, la droite horizontale touche la courbe à un extremum. Combien y a-t-il alors de solutions ?' }, { a: String(qui === 'g' ? m + 1 : M - 1), m: 'Ce nombre vérifie bien la condition. Relis la question : cherche-t-on le plus grand ou le plus petit ?' }]), { a: [String(p), String(q)], m: 'C\'est une valeur de $x$ où la dérivée s\'annule. Le nombre $k$ est une hauteur : calcule les images.' }]
});
};
const medicament = () => {
const sol = (a, l, s, u, v) => { for (let i = 0; i < 60; i++) { const m = (u + v) / 2; if ((a * m * Math.exp(-l * m) - s) * (v > 1 / l + 1e-9 ? 1 : -1) > 0) u = m; else v = m; } return u; }, net1 = (z) => { const d = z * 10 - Math.floor(z * 10); return d > 0.62 || d < 0.38; }, ar = (z) => Math.round(z * 10) / 10;
const [l, a, s, t1, t2] = cherche(() => { const L0 = pick([0.5, 0.4, 0.25, 0.2]), A = rnd(8, 40), S = rnd(4, 15); return A / L0 / Math.E > S * 1.3 ? [L0, A, S, sol(A, L0, S, 0, 1 / L0), sol(A, L0, S, 1 / L0, 60)] : [L0, A, S, 0, 0]; }, ([L0, A, , x, y]) => { const pic = A / L0 / Math.E; return pic > 12 && pic < 45 && x > 0.25 && y < 16 && y - x > 1.5 && [x, y, y - x].every(net1) && ar(y) - ar(x) - ar(y - x) < 1e-6 && ar(y) - ar(x) - ar(y - x) > -1e-6 && ar(y) % 1 !== 0 && ar(y - x) % 1 !== 0; });
const duree = Math.random() < 0.5, C1 = (t) => nb(Math.round(a * t * Math.exp(-l * t) * 100) / 100), T1 = ar(t1), T2 = ar(t2), D = ar(t2 - t1), P = nb(1 / l), e = `e^{-${nb(l)}t}`, w = (z) => nb(Math.round(z * 100) / 100), pic = Math.round(a / l / Math.E * 10) / 10;
return exo({
title: 'Concentration d\'un médicament dans le sang', skill: 'Encadrer les solutions d\'une équation dans un problème',
statement: `Un patient avale un comprimé. Au bout de $t$ heures, la concentration du médicament dans son sang, en mg/L, est modélisée par $C(t) = ${a}t${e}$, pour $t \\geqslant 0$. Le médicament agit quand cette concentration dépasse $${s}$ mg/L.\n\n${duree ? 'Pendant combien d\'heures le médicament agit-il ?' : 'Au bout de combien d\'heures cesse-t-il d\'agir ?'} Arrondir au dixième. *Calculatrice autorisée.*`, answer: rep(duree ? D : T2),
hint1: `Étudie d'abord les variations de $C$. Combien de fois la concentration vaut-elle $${s}$ mg/L ?`, hint2: `La concentration augmente jusqu'à $t = ${P}$, puis diminue. Cherche une solution de chaque côté, avec le tableau de valeurs de la calculatrice.`,
solution: `On dérive le produit :\n$$C'(t) = ${a}(1 - ${nb(l)}t)${e}$$\nCette dérivée a le signe de $1 - ${nb(l)}t$.\n\n$C$ est strictement croissante sur $[0 ; ${P}]$, de $0$ à environ $${nb(pic)}$, puis strictement décroissante sur $[${P} ; +\\infty[$, vers $0$ (croissances comparées).\n\n$C$ est continue et $${s}$ est compris entre $0$ et $${nb(pic)}$. D'après le corollaire du théorème des valeurs intermédiaires, la concentration vaut $${s}$ mg/L une seule fois dans chaque intervalle : en $t_1$, puis en $t_2$.\n\nÀ la calculatrice, $C(${w(T1 - 0.05)}) \\approx ${C1(T1 - 0.05)}$ et $C(${w(T1 + 0.05)}) \\approx ${C1(T1 + 0.05)}$, donc $t_1 \\approx ${nb(T1)}$.\n\nDe même, $C(${w(T2 - 0.05)}) \\approx ${C1(T2 - 0.05)}$ et $C(${w(T2 + 0.05)}) \\approx ${C1(T2 + 0.05)}$, donc $t_2 \\approx ${nb(T2)}$.\n\n${duree ? `Le médicament agit entre ces deux instants, pendant environ $${nb(D)}$ h.` : `Le médicament cesse d'agir au bout d'environ $${nb(T2)}$ h.`}`,
fautes: [{ a: rep(T1), m: 'À cet instant, la concentration est en train d\'augmenter : le médicament commence à agir.' }, { a: rep(duree ? T2 : D), m: duree ? 'C\'est l\'instant où le médicament cesse d\'agir. Agissait-il dès le début ?' : 'C\'est une durée d\'action. On demande un instant, compté depuis la prise du comprimé.' }, { a: rep(1 / l), m: 'C\'est l\'instant où la concentration est la plus forte. On cherche quand elle passe par le seuil.' }]
});
};
const CUVE = fig('Coupe d\'une cuve sphérique, représentée par un cercle. Elle contient de l\'eau jusqu\'à une certaine hauteur. Une double flèche verticale, notée h, va du point le plus bas de la cuve au niveau de l\'eau.', polygone([...Array(41).keys()].map((i) => { const a = 0.35 + (Math.PI - 0.7) * i / 40; return [70 + 62 * Math.cos(a), 70 + 62 * Math.sin(a)]; }), { fond: C.bleu, f: 0.25, c: C.bleu, w: 1.5 }) + cercle(70, 70, 62, { w: 2.2 }) + L(150, 132, 150, 91, { c: C.rouge, w: 2 }) + L(145, 97, 150, 91, { c: C.rouge, w: 2 }) + L(155, 97, 150, 91, { c: C.rouge, w: 2 }) + L(145, 126, 150, 132, { c: C.rouge, w: 2 }) + L(155, 126, 150, 132, { c: C.rouge, w: 2 }) + L(128, 91, 158, 91, { c: C.gris, w: 1, d: '3 3' }) + L(70, 132, 158, 132, { c: C.gris, w: 1, d: '3 3' }) + T(166, 117, 'h', { c: C.rouge, a: 'start' }));
const cuve = () => {
const [R, V, h] = cherche(() => { const r = pick([1, 1.2, 1.5, 2]), v = rnd(5, 300) / 10; let u = 0, w = 2 * r; for (let i = 0; i < 50; i++) { const m = (u + w) / 2; if (Math.PI * m * m * (r - m / 3) < v) u = m; else w = m; } return [r, v, u * 100]; }, ([r, v, x]) => { const t = v / (4 / 3 * Math.PI * r ** 3), d = x - Math.floor(x); return t > 0.1 && t < 0.9 && Math.abs(t - 0.5) > 0.12 && (d > 0.6 || d < 0.4) && v % 1 !== 0; });
const r = Math.round(h), vol = (z) => Math.PI * z * z * (R - z / 3), tot = 4 / 3 * Math.PI * R ** 3, n3 = (z) => nb(Math.round(z * 1000) / 1000), nR = nb(R);
return exo({
title: 'Hauteur d\'eau dans une cuve sphérique', skill: 'Résoudre une équation par encadrement dans un problème',
statement: `Une cuve a la forme d'une boule de rayon $${nR}$ m. Quand la hauteur d'eau est $h$, en mètres, le volume d'eau en m³ est donné, pour $0 \\leqslant h \\leqslant ${nb(2 * R)}$, par :\n$$V(h) = \\pi h^2\\left(${nR} - \\dfrac{h}{3}\\right)$$\n${CUVE}Le schéma n'est pas à l'échelle. On verse dans la cuve $${nb(V)}$ m³ d'eau. Quelle est la hauteur d'eau, **en centimètres** ? Arrondir à l'unité. *Calculatrice autorisée.*`, answer: String(r),
hint1: 'La hauteur est la solution de quelle équation ? Est-on sûr qu\'il n\'y en a qu\'une ?', hint2: `La fonction $V$ est strictement croissante. Cherche $h$ avec $V(h) = ${nb(V)}$ : tableau de valeurs de pas $0{,}1$, puis $0{,}01$.`,
solution: `On cherche la hauteur pour laquelle le volume vaut $${nb(V)}$ m³.\n\nOn développe, puis on dérive :\n$$V(h) = \\pi\\left(${nR === '1' ? '' : nR}h^2 - \\dfrac{h^3}{3}\\right)$$\n$$V'(h) = \\pi(${nb(2 * R)}h - h^2) = \\pi h(${nb(2 * R)} - h)$$\nCette dérivée est strictement positive sur $]0 ; ${nb(2 * R)}[$ : $V$ est strictement croissante. Elle est aussi continue.\n\nDe plus, $V(0) = 0$ et $V(${nb(2 * R)}) \\approx ${nb(Math.round(tot * 10) / 10)}$. Comme $${nb(V)}$ est compris entre ces deux valeurs, une seule hauteur convient (corollaire du théorème des valeurs intermédiaires).\n\nÀ la calculatrice, $V(${n3((r - 0.5) / 100)}) \\approx ${n3(vol((r - 0.5) / 100))}$ et $V(${n3((r + 0.5) / 100)}) \\approx ${n3(vol((r + 0.5) / 100))}$.\n\nLa hauteur d'eau est d'environ $${r}$ cm.`,
fautes: [{ a: String(Math.round(200 * R * V / tot)), m: 'Tu as peut-être fait un produit en croix. La cuve est plus large au milieu : le volume n\'est pas proportionnel à la hauteur.' }, { a: [rep(r / 100), rep(Math.round(r / 10) / 10)], m: 'Cette hauteur est en mètres. Relis l\'unité demandée.' }, { a: String(Math.round(200 * R) - r), m: 'Est-ce la hauteur d\'eau, ou la hauteur de la partie vide ? Contrôle en calculant le volume.' }]
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TA3(q, o) { return fautes(q, o).map(([a, m]) => ({ a, m })); },
familles_TA3() {
return { 1: [lireLimite, limiteValeur, relierAsymptote, pasDichotomie], 2: [garantie, oscille, quiGagne], 3: [tours, condition, demonstration, contreExemple], 4: [asymptotesInverse, troisSolutions, medicament, cuve] };
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA3"] = "c4dcac";
