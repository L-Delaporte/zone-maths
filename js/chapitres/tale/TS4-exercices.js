// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xTS4moy(tier) {
const n = this.randChoice([10, 20, 30, 40, 50, 100]); const p = this.randChoice([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8]);
const N = this.randChoice([1000, 5000, 10000]);
const E = Math.round(n * p * 100) / 100;
const code = ['from random import random', '', 'def echantillon(n, p):', '    s = 0', '    for i in range(n):', '        if random() < p:', '            s = s + 1', '    return s', '', 'def moyenne(N, n, p):', '    t = 0', '    for k in range(N):', '        t = t + echantillon(n, p)', '    return t / N', '', `print(moyenne(${N}, ${n}, ${p}))`];
return this.makeExact('TS4', tier, 'Simulation d\'une loi binomiale : moyenne',
'Interpréter un programme qui simule des échantillons',
`On exécute le programme suivant, où \`random()\` renvoie un nombre aléatoire de $[0 ; 1[$.${this._TS4_py(code)}Autour de quelle valeur le nombre affiché fluctue-t-il ?`,
this._xd(E),
'`echantillon(n, p)` compte les succès obtenus en répétant $n$ fois une épreuve de Bernoulli de paramètre $p$ : identifie la loi de ce nombre.',
`\`echantillon(${n}, ${p})\` simule une variable de loi $\\mathcal{B}(${n} ; ${this.dec(p)})$ ; \`moyenne\` calcule la moyenne de ${N} valeurs simulées.`,
`\`echantillon(${n}, ${p})\` renvoie une valeur de $X$ de loi binomiale $\\mathcal{B}(${n} ; ${this.dec(p)})$, d'espérance $${n} \\times ${this.dec(p)} = ${this.dec(E)}$. La fonction \`moyenne\` renvoie la moyenne de ${N} valeurs simulées : d'après la loi des grands nombres, elle fluctue autour de $E(X) = ${this.dec(E)}$.`,
{ instruction: 'Saisir la valeur exacte (entier ou nombre décimal).' });
},
_xTS4galton(tier) {
const n = this.randInt(3, 6); const k = this.randInt(0, n);
const C = this._TGSX_binom(n, k); const D = 2 ** n;
const code = ['from random import random', '', 'def galton(n):', '    position = 0', '    for i in range(n):', '        if random() < 0.5:', '            position = position + 1', '    return position'];
return this.makeExact('TS4', tier, 'Planche de Galton',
'Simuler une planche de Galton et reconnaître une loi binomiale',
`La fonction suivante simule la chute d'une bille dans une planche de Galton à $n$ rangées de clous, où \`random()\` renvoie un nombre aléatoire de $[0 ; 1[$.${this._TS4_py(code)}Quelle est la probabilité que l'appel \`galton(${n})\` renvoie ${k} ?`,
this._xf(C, D),
'À chaque rangée, la bille va à droite (la position augmente de 1) avec la probabilité $0{,}5$, indépendamment des autres rangées : identifie la loi de la valeur renvoyée.',
`La valeur renvoyée suit la loi binomiale $\\mathcal{B}(${n} ; 0{,}5)$ ; calcule $P(X = ${k}) = \\binom{${n}}{${k}} \\times 0{,}5^{${n}}$.`,
`La valeur renvoyée compte les succès (« aller à droite ») sur $${n}$ épreuves de Bernoulli indépendantes de paramètre $0{,}5$ : elle suit la loi $\\mathcal{B}(${n} ; 0{,}5)$. Donc $P(X = ${k}) = \\binom{${n}}{${k}} \\times 0{,}5^{${n}} = \\frac{${C}}{${D}}${this.gcd(C, D) > 1 ? ` = ${this.frac(C, D)}` : ''}$.`,
{ instruction: this._XQ });
},
_xf(n, d = 1) {
if (d < 0) { n = -n; d = -d; }
const g = this.gcd(Math.abs(n), d) || 1;
n /= g; d /= g;
return d === 1 ? String(n) : `${n}/${d}`;
},
_TGSX_binom(n, k) {
let r = 1;
for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
return Math.round(r);
},
_TS4_py(lines) {
return '\n```python\n' + lines.join('\n') + '\n```\n';
},
_TS4_n(v) {
return `$${Number.isInteger(v) ? v : this.dec(v, 6)}$`;
},
_TS4_pyr(v, isF) {
if (!isF) return String(v);
return Number.isInteger(v) ? v + '.0' : String(v);
},
_TS4_safe(vals, S) {
return vals.every((v) => Math.abs(v - S) > 1e-7 * Math.max(1, Math.abs(S)));
},
gen_TS4(tier) {
const T = 'TS4';
const xq = this._lyX(T, tier, [4, 3, 3, 1][tier - 1]); if (xq) return xq;
const P = (l) => this._TS4_py(l);
const N = (v) => this._TS4_n(v);
if (tier === 1) {
const fam = this.randInt(0, 3);
if (fam === 0) {
const forms = [
['a + b', (a, b) => a + b],
['a + 2 * b', (a, b) => a + 2 * b],
['b - a', (a, b) => b - a],
['2 * a + b', (a, b) => 2 * a + b],
['3 * b - 2 * a', (a, b) => 3 * b - 2 * a]
];
const [ft, ff] = this.randChoice(forms);
const A = this.randInt(0, 4);
const B = this.randInt(1, 5);
const n = this.randInt(3, 6);
const st = [[A, B]];
for (let k = 0; k < n + 1; k++) { const [a, b] = st[k]; st.push([b, ff(a, b)]); }
const which = this.randChoice(['a', 'b']);
const w = which === 'a' ? 0 : 1;
const val = st[n][w];
let a = A; let b = B;
for (let k = 0; k < n; k++) { a = b; b = ff(a, b); }
const seq = which === 'a' ? a : b;
return this.makeMcq(T, 1, 'Affectation simultanée',
'Exécuter une affectation simultanée dans une boucle',
`Qu'affiche le programme Python suivant ?${P([`a, b = ${A}, ${B}`, `for k in range(${n}):`, `    a, b = b, ${ft}`, `print(${which})`])}`,
N(val),
[N(st[n][1 - w]), N(st[n - 1][w]), N(st[n + 1][w]), N(seq)],
'Dans `a, b = b, …`, le membre de droite est entièrement évalué **avant** les affectations.',
`Note le couple (\`a\` ; \`b\`) après chacun des ${n} tours.`,
`Couples (\`a\` ; \`b\`) successifs : ${st.slice(0, n + 1).map(([x, y]) => `(${x} ; ${y})`).join(' → ')}. Le programme affiche ${N(val)}.`
);
}
if (fam === 1) {
const n0 = this.randInt(10, 30);
const d = this.randChoice([2, 3, 4, 5]);
const r = this.randInt(0, d - 1);
const sq = Math.random() < 0.5;
const L = [];
for (let k = 1; k < n0; k++) if (k % d === r) L.push(sq ? k * k : 2 * k);
if (L.length < 3) return this.gen_TS4(1);
const ask = this.randInt(0, 2);
const expr = ['len(L)', 'sum(L)', 'max(L) - min(L)'][ask];
const val = [L.length, L.reduce((x, y) => x + y, 0), Math.max(...L) - Math.min(...L)][ask];
const L2 = [];
for (let k = 1; k <= n0; k++) if (k % d === r) L2.push(sq ? k * k : 2 * k);
const v2 = [L2.length, L2.reduce((x, y) => x + y, 0), Math.max(...L2) - Math.min(...L2)][ask];
return this.makeMcq(T, 1, 'Liste en compréhension filtrée',
'Construire une liste en compréhension avec condition',
`Qu'affiche le programme Python suivant ?${P([`r = range(1, ${n0})`, `L = [${sq ? 'k * k' : '2 * k'} for k in r if k % ${d} == ${r}]`, `print(${expr})`])}`,
N(val),
[N(v2 === val ? val + (sq ? 1 : 2) : v2), N(val - (ask === 0 ? 1 : L[L.length - 1])), N(ask === 1 ? L.length : val + L[0])],
`On garde les entiers $k$ de 1 à ${n0 - 1} dont le reste dans la division par ${d} vaut ${r}.`,
'`sum`, `max`, `min` et `len` s\'appliquent directement à une liste.',
`\`L = [${L.join(', ')}]\`, donc \`${expr}\` vaut ${N(val)}.`
);
}
if (fam === 2) {
const len = this.randChoice([4, 5, 8]);
let L; let s;
do { L = Array.from({ length: len }, () => this.randInt(0, 20)); s = L.reduce((x, y) => x + y, 0); } while (s % len === 0);
return this.makeMcq(T, 1, 'Fonction moyenne',
'Écrire une fonction parcourant une liste',
`Qu'affiche le programme Python suivant ?${P(['def moyenne(L):', '    s = 0', '    for x in L:', '        s = s + x', '    return s / len(L)', '', `L = [${L.join(', ')}]`, 'print(moyenne(L))'])}`,
N(s / len),
[N(Math.floor(s / len)), N(s), N(s / (len - 1)), N(s / (len + 1))],
'`len(L)` est le nombre d\'éléments de la liste.',
'La division `/` donne un résultat décimal.',
`La somme des éléments vaut $${s}$ et la liste en contient $${len}$ : \`moyenne\` renvoie $\\frac{${s}}{${len}} = ${this.dec(s / len, 6)}$.`.replace(`\\frac{${s}}{${len}}`, this.gcd(s, len) > 1 ? `${s} \\div ${len}` : `\\frac{${s}}{${len}}`)
);
}
const L = this.pickDistinct(Array.from({ length: 30 }, (_, i) => i + 1), this.randInt(5, 8));
const absent = Math.random() < 0.25;
let v;
if (absent) { v = this.randInt(1, 30); while (L.includes(v)) v = this.randInt(1, 30); } else v = this.randChoice(L);
const i = L.indexOf(v);
return this.makeMcq(T, 1, 'Recherche dans une liste',
'Comprendre une recherche séquentielle',
`Qu'affiche le programme Python suivant ?${P(['def position(L, v):', '    for i in range(len(L)):', '        if L[i] == v:', '            return i', '    return -1', '', `L = [${L.join(', ')}]`, `print(position(L, ${v}))`])}`,
N(i),
absent ? [N(L.length), N(0), N(L.length - 1)] : [N(i + 1), N(-1), N(v)],
'La fonction renvoie le premier indice où `v` apparaît ; les indices commencent à 0.',
'`return -1` n\'est exécuté que si la boucle se termine sans trouver `v`.',
absent ? `${v} n'apparaît pas dans la liste : la boucle se termine et la fonction renvoie $-1$.` : `${v} est l'élément n° ${i + 1} de la liste, d'indice ${i} : la fonction renvoie ${N(i)}.`
);
}
if (tier === 2) {
const fam = this.randInt(0, 2);
if (fam === 0) {
const a = this.randChoice([0.5, 0.8, 0.9, -0.5, 0.25, 0.75]);
const l = this.randInt(1, 10);
const b = Math.round(l * (1 - a) * 100) / 100;
const u0 = l + this.randNonZero(-20, 20);
const eps = this.randChoice([0.1, 0.01, 0.001]);
let u = u0; let n = 0; const errs = [Math.abs(u - l)];
while (Math.abs(u - l) > eps) { u = a * u + b; n++; errs.push(Math.abs(u - l)); }
if (!this._TS4_safe(errs, eps) || n < 2) return this.gen_TS4(2);
const k = Math.round(-Math.log10(eps));
return this.makeMcq(T, 2, 'Approcher une limite',
'Déterminer un rang à partir duquel une suite approche sa limite',
`La suite définie par $u_0 = ${u0}$ et $u_{n+1} = ${this.dec(a)}u_n + ${this.dec(b)}$ converge vers $${l}$. Qu'affiche le programme suivant ?${P([`u = ${u0}`, 'n = 0', `while abs(u - ${l}) > ${eps}:`, `    u = ${a} * u + ${b}`, '    n = n + 1', 'print(n)'])}`,
N(n),
[N(n - 1), N(n + 1), N(n + k)],
`On a $u_n - ${l} = (u_0 - ${l}) \\times (${this.dec(a)})^n$.`,
`Cherche le premier $n$ tel que $|u_n - ${l}| \\le 10^{-${k}}$.`,
`$|u_n - ${l}| = ${Math.abs(u0 - l)} \\times ${this.dec(Math.abs(a))}^n$. Pour $n = ${n - 1}$, on obtient environ $${this.dec(errs[n - 1], 6)}$, encore strictement supérieur à $${this.dec(eps)}$ ; pour $n = ${n}$, environ $${this.dec(errs[n], 6)}$. Le programme affiche ${N(n)}.`
);
}
if (fam === 1) {
const kinds = [
['1 / n', (k) => 1 / k, [1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 4], 'la somme $1 + \\frac{1}{2} + \\dots + \\frac{1}{n}$ (série harmonique, qui tend vers $+\\infty$)'],
['1 / n ** 2', (k) => 1 / (k * k), [1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6], 'la somme $1 + \\frac{1}{4} + \\dots + \\frac{1}{n^2}$ (qui converge vers $\\frac{\\pi^2}{6} \\approx 1{,}645$)'],
['1 / 2 ** n', (k) => 1 / 2 ** k, [0.6, 0.7, 0.8, 0.9, 0.95, 0.99, 0.999], 'la somme $\\frac{1}{2} + \\frac{1}{4} + \\dots + \\frac{1}{2^n} = 1 - \\frac{1}{2^n}$']
];
const [ft, ff, Ss, desc] = this.randChoice(kinds);
const S = this.randChoice(Ss);
let s = 0; let n = 0; const ss = [];
while (s < S) { n++; s += ff(n); ss.push(s); }
if (!this._TS4_safe(ss, S) || n < 2) return this.gen_TS4(2);
return this.makeMcq(T, 2, 'Seuil pour une somme',
'Programmer une recherche de seuil pour une somme',
`Qu'affiche le programme Python suivant ?${P(['s = 0', 'n = 0', `while s < ${S}:`, '    n = n + 1', `    s = s + ${ft}`, 'print(n)'])}`,
N(n),
[N(n - 1), N(n + 1), N(2 * n)],
`Après le tour où \`n\` vaut $n$, \`s\` contient ${desc}.`,
`Cherche le premier $n$ pour lequel \`s\` atteint ${String(S).replace('.', ',')}.`,
`Pour $n = ${n - 1}$, la somme vaut environ $${this.dec(ss[n - 2], 4)}$, inférieure à $${this.dec(S)}$ ; pour $n = ${n}$, elle vaut environ $${this.dec(ss[n - 1], 4)}$. Le programme affiche ${N(n)}.`
);
}
const q = this.randChoice([2, 3, 5]);
const u0 = this.randInt(1, 5);
const A = this.randChoice([100, 200, 500, 1000, 2000, 5000, 10000, 100000]);
let n = 0; let u = u0; let s = u0; const ss = [s];
while (s < A) { n++; u = q * u; s = s + u; ss.push(s); }
if (n < 2) return this.gen_TS4(2);
return this.makeMcq(T, 2, 'Fonction de seuil',
'Écrire une fonction de seuil pour une somme',
`Qu'affiche le programme Python suivant ?${P(['def rang(A):', '    n = 0', `    u = ${u0}`, '    s = u', '    while s < A:', '        n = n + 1', `        u = ${q} * u`, '        s = s + u', '    return n', '', `print(rang(${A}))`])}`,
N(n),
[N(n - 1), N(n + 1), N(s)],
`\`s\` contient $u_0 + u_1 + \\dots + u_n$ avec $u_k = ${u0} \\times ${q}^k$.`,
`La fonction renvoie le premier $n$ tel que cette somme atteigne ${A}.`,
`Sommes successives : ${ss.join(' ; ')}. La première supérieure ou égale à ${A} est obtenue pour $n = ${n}$ : le programme affiche ${N(n)}.`
);
}
if (tier === 3) {
const kinds = [
['x ** 2', (x) => x * x, 'x^2'],
['x ** 3', (x) => x * x * x, 'x^3'],
['x ** 3 + x', (x) => x * x * x + x, 'x^3 + x']
];
const [ft, ff, fm] = this.randChoice(kinds);
let c; let a0;
for (;;) {
c = this.randInt(2, 40);
a0 = 0; while (ff(a0 + 1) <= c) a0++;
if (ff(a0) !== c && ff(a0 + 1) !== c) break;
}
const f = (x) => ff(x) - c;
const fam = this.randInt(0, 2);
const head = ['def f(x):', `    return ${ft} - ${c}`, ''];
const body = ['    m = (a + b) / 2', '    if f(a) * f(m) <= 0:', '        b = m', '    else:', '        a = m'];
const rootTex = ft === 'x ** 2' ? `\\sqrt{${c}}` : ft === 'x ** 3' ? `\\sqrt[3]{${c}}` : '\\alpha';
const where = `La fonction $f : x \\mapsto ${fm} - ${c}$ est continue et strictement croissante sur $[0 ; +\\infty[$ ; elle s'annule en un unique réel $${rootTex}$${ft === 'x ** 3 + x' ? ' (on note $\\alpha$ ce réel)' : ''}.`;
const run = (a, b, steps) => {
let aF = false; let bF = false; const tr = [];
for (let k = 0; k < steps; k++) {
const m = (a + b) / 2;
if (f(a) * f(m) <= 0) { b = m; bF = true; } else { a = m; aF = true; }
tr.push([a, b, aF, bF]);
}
return { a, b, aF, bF, tr };
};
const pr = (v, isF) => this._TS4_pyr(v, isF);
if (fam === 0) {
const Nst = this.randInt(2, 4);
const r = run(a0, a0 + 1, Nst);
const show = (o) => `« ${pr(o.a, o.aF)} ${pr(o.b, o.bF)} »`;
const prev = run(a0, a0 + 1, Nst - 1);
const next = run(a0, a0 + 1, Nst + 1);
let wa = a0; let wb = a0 + 1; let waF = false; let wbF = false;
for (let k = 0; k < Nst; k++) { const m = (wa + wb) / 2; if (f(wa) * f(m) <= 0) { wa = m; waF = true; } else { wb = m; wbF = true; } }
return this._Tx(this.makeMcq(T, 3, 'Dichotomie : encadrement',
'Exécuter un algorithme de dichotomie',
`${where} Qu'affiche le programme suivant ?${P([...head, `a = ${a0}`, `b = ${a0 + 1}`, `for k in range(${Nst}):`, ...body, 'print(a, b)'])}`,
show(r),
[show(prev), show(next), `« ${pr(wa, waF)} ${pr(wb, wbF)} »`, `« ${pr(r.a, true)} ${pr(r.b + (r.b - r.a), true)} »`],
'À chaque étape, on garde la moitié de l\'intervalle sur laquelle $f$ change de signe : `f(a) * f(m) <= 0` signifie que la solution est dans $[a ; m]$.',
`Calcule $f$ au milieu de l'intervalle à chacune des ${Nst} étapes.`,
`$f(${a0}) = ${f(a0)} < 0$ et $f(${a0 + 1}) = ${f(a0 + 1)} > 0$. Intervalles successifs : ${r.tr.map(([x, y]) => `$[${this.dec(x, 6)} ; ${this.dec(y, 6)}]$`).join(', ')}. Le programme affiche ${show(r)} (un nombre resté entier s'affiche sans « .0 »), d'où $${this.dec(r.a, 6)} \\le ${rootTex} \\le ${this.dec(r.b, 6)}$.`
), [this.dec(r.a, 6).replace('{,}', ','), this.dec(r.b, 6).replace('{,}', ',')], 'Saisir les deux nombres affichés sous la forme (a ; b), avec la virgule décimale.');
}
const w = this.randChoice([1, 2]);
const lo = w === 2 && a0 > 0 && Math.random() < 0.5 ? a0 - 1 : a0;
const hi = lo + w;
const e = this.randChoice([0.2, 0.1, 0.05, 0.01, 0.001]);
let n = 0; let width = w;
while (width > e) { width /= 2; n++; }
if (fam === 1) {
return this.makeMcq(T, 3, 'Dichotomie : nombre d\'étapes',
'Déterminer le nombre d\'étapes d\'une dichotomie',
`${where} Qu'affiche le programme suivant ?${P([...head, `a = ${lo}`, `b = ${hi}`, 'n = 0', `while b - a > ${e}:`, ...body, '    n = n + 1', 'print(n)'])}`,
N(n),
[N(n - 1), N(n + 1), N(Math.round(w / e))],
'À chaque tour, la longueur de l\'intervalle $[a ; b]$ est divisée par 2.',
`Après $n$ tours, $b - a = \\frac{${w}}{2^n}$ : cherche le premier $n$ tel que $\\frac{${w}}{2^n} \\le ${this.dec(e)}$.`,
`Après $n$ tours, $b - a = \\frac{${w}}{2^n}$. Or $\\frac{${w}}{2^{${n - 1}}} ${n - 1 > 6 ? '\\approx' : '='} ${this.dec(w / 2 ** (n - 1), 6)} > ${this.dec(e)}$ et $\\frac{${w}}{2^{${n}}} ${n > 6 ? '\\approx' : '='} ${this.dec(w / 2 ** n, 6)} \\le ${this.dec(e)}$. Le programme affiche ${N(n)}.`
);
}
const Nst = this.randInt(3, 6);
const amp = w / 2 ** Nst;
return this.makeMcq(T, 3, 'Dichotomie : précision',
'Relier le nombre d\'étapes et la précision d\'une dichotomie',
`${where} Qu'affiche le programme suivant ?${P([...head, `a = ${lo}`, `b = ${hi}`, `for k in range(${Nst}):`, ...body, 'print(b - a)'])}`,
N(amp),
[N(w / 2 ** (Nst - 1)), N(w / 2 ** (Nst + 1)), N(w / (2 * Nst))],
'À chaque étape, la longueur de l\'intervalle est divisée par 2, quel que soit le cas du test.',
`La longueur initiale est ${w}.`,
`Après ${Nst} étapes, $b - a = \\frac{${w}}{2^{${Nst}}} = ${this.dec(amp, 6)}$ : le programme affiche ${N(amp)}.`
);
}
const configs = [
['x ** 2', 1, 1, [1, 3], 'x^2'], ['x ** 2', 2, 4, [8, 3], 'x^2'], ['x ** 2', 3, 9, [9, 1], 'x^2'],
['x ** 3', 1, 1, [1, 4], 'x^3'], ['x ** 3', 2, 8, [4, 1], 'x^3'],
['x', 1, 1, [1, 2], 'x'], ['x', 3, 3, [9, 2], 'x'],
['1 - x ** 3', 1, 1, [3, 4], '1 - x^3'], ['x ** 4', 1, 1, [1, 5], 'x^4'], ['x * (2 - x)', 2, 1, [4, 3], 'x(2 - x)'],
['sqrt(x)', 1, 1, [2, 3], '\\sqrt{x}'], ['sqrt(x)', 4, 2, [16, 3], '\\sqrt{x}'],
['4 * x * (1 - x)', 1, 1, [2, 3], '4x(1 - x)'], ['disque', 1, 1, null, '']
];
const [ft, A, M, I, fm] = this.randChoice(configs);
const disk = ft === 'disque';
const scaled = Math.random() < 0.5;
const K = A * M;
const nSim = this.randChoice([1000, 10000, 100000]);
const code = [disk ? 'from random import random' : (ft.includes('sqrt') ? 'from random import random\nfrom math import sqrt' : 'from random import random'), '', 'def monte_carlo(n):', '    c = 0', '    for i in range(n):', `        x = ${A === 1 ? '' : A + ' * '}random()`, `        y = ${M === 1 ? '' : M + ' * '}random()`, `        if ${disk ? 'x ** 2 + y ** 2 <= 1' : `y <= ${ft}`}:`, '            c = c + 1', `    return ${scaled && K !== 1 ? K + ' * ' : (scaled && disk ? '4 * ' : '')}c / n`, '', `print(monte_carlo(${nSim}))`];
let ans; let ds; let expl;
if (disk) {
if (scaled) {
ans = '$\\pi$';
ds = ['$\\frac{\\pi}{4}$', '$2\\pi$', '$\\frac{\\pi}{2}$', '$\\frac{3}{4}$'];
expl = 'La proportion de points tombant dans le quart de disque est proche de son aire $\\frac{\\pi}{4}$ ; le programme renvoie $4 \\times \\frac{c}{n}$, proche de $\\pi$.';
} else {
ans = '$\\frac{\\pi}{4}$';
ds = ['$\\pi$', '$1 - \\frac{\\pi}{4}$', '$\\frac{\\pi}{2}$', '$\\frac{1}{2}$'];
expl = 'Le point $(x ; y)$ est choisi uniformément dans le carré $[0 ; 1]^2$ d\'aire 1 ; la condition $x^2 + y^2 \\le 1$ décrit un quart de disque de rayon 1, d\'aire $\\frac{\\pi}{4}$. La proportion $\\frac{c}{n}$ est donc proche de $\\frac{\\pi}{4}$.';
}
} else {
const val = scaled ? I : [I[0], I[1] * K];
ans = `$${this.frac(val[0], val[1])}$`;
const other = scaled ? [I[0], I[1] * K] : I;
ds = [`$${this.frac(other[0], other[1])}$`, `$${this.frac(val[1] - val[0], val[1])}$`, `$${this.frac(val[0] * 2, val[1])}$`, `$${this.frac(val[0] * 3, val[1] * 4)}$`];
if (scaled) ds[1] = `$${this.frac(K * I[1] - I[0], I[1])}$`;
const area = `\\int_0^{${A}} ${fm.includes(' ') ? `(${fm})` : fm} \\, \\mathrm{d}x = ${this.frac(I[0], I[1])}`;
expl = `Le point $(x ; y)$ est choisi uniformément dans le rectangle $[0 ; ${A}] \\times [0 ; ${M}]$ d'aire ${K}, et la condition $y \\le ${fm}$ décrit le domaine sous la courbe, d'aire $${area}$. La proportion $\\frac{c}{n}$ est donc proche de $\\frac{${this.frac(I[0], I[1])}}{${K}}${K === 1 ? '' : ` = ${this.frac(I[0], I[1] * K)}`}$${scaled && K !== 1 ? `, et le programme renvoie ${K} fois cette proportion, proche de $${this.frac(I[0], I[1])}$` : ''}.`;
if (K === 1) expl = expl.replace(`$\\frac{${this.frac(I[0], I[1])}}{1}$`, `$${this.frac(I[0], I[1])}$`);
}
ds = ds.filter((o) => /^\$-?\d+\$$/.test(ans) || !/^\$-?\d+\$$/.test(o));
return this.makeMcq(T, 4, 'Méthode de Monte-Carlo',
'Interpréter une méthode de Monte-Carlo',
`On exécute le programme suivant, où \`random()\` renvoie un nombre aléatoire de $[0 ; 1[$.${P(code)}Autour de quelle valeur le nombre affiché fluctue-t-il ?`,
ans,
ds,
'Chaque point $(x ; y)$ est tiré au hasard uniformément dans un rectangle : la probabilité que la condition soit vraie est le quotient de deux aires.',
'Identifie le domaine décrit par la condition du `if`, puis calcule son aire.',
`${expl} D'après la loi des grands nombres, la valeur affichée fluctue autour de ${ans}, avec des écarts d'autant plus faibles que n est grand.`
);
},
_xTS4mc(tier) {
const N = this.randChoice([100, 200, 400, 500, 1000]);
const k = Math.round(N * 0.785) + this.randInt(-6, 6);
return this.makeExact('TS4', tier, 'Méthode de Monte-Carlo : estimation de $\\pi$',
'Interpréter une fréquence simulée comme une estimation',
`Un programme tire $${N}$ points au hasard dans le carré $[0 ; 1] \\times [0 ; 1]$ ; $${k}$ d'entre eux vérifient $x^2 + y^2 \\le 1$. Quelle estimation de $\\pi$ cette fréquence fournit-elle ?`,
this._xd(4 * k / N),
'Le quart de disque de centre l\'origine et de rayon $1$ a pour aire $\\frac{\\pi}{4}$ ; la fréquence des points tombés dedans estime cette aire.',
`La fréquence observée vaut $\\frac{${k}}{${N}} = ${this.dec(k / N)}$.`,
`La fréquence $\\frac{${k}}{${N}} = ${this.dec(k / N)}$ estime $\\frac{\\pi}{4}$ ; on estime donc $\\pi$ par $4 \\times ${this.dec(k / N)} = ${this.dec(4 * k / N)}$.`,
{ instruction: this._XDEC });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TS4: { 4: ['_xTS4moy', '_xTS4galton', '_xTS4mc'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const FRACTION = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TS4() {
const n = rnd(3, 6), a = rnd(1, 6), w = [1, 1, 3, 5][rnd(0, 3)], b = a + w, f = rnd(1, 3), D = 2 ** n, d = f === 1 ? b : w, m = f === 2 ? a + b : d;
if (f === 2 && w === 1 && a === 1) return this.erreur_TS4();
return {
type: 'relations', sujet: 'précision d\'une dichotomie', intro: `Une équation a une solution dans $[${a} ; ${b}]$. ${nom()} cherche l'amplitude $h$ de l'intervalle obtenu après $${n}$ étapes de dichotomie.`, fausse: f, v: { h: w / D },
lignes: [{ t: `L'intervalle de départ a pour amplitude $${d}$.`, c: `${b}-${a} = ${d}` }, { t: `Après une étape, l'amplitude est $${fr(m, 2)}$.`, c: `(${b}-${a})/2 = ${m}/2` }, f === 3 ? { t: `Après $${n}$ étapes, $h = ${fr(w, `2 \\times ${n}`)} = ${fr(w, 2 * n)}$.`, c: `h = ${w}/${2 * n}` } : { t: `Après $${n}$ étapes, $h = ${fr(m, `2^{${n}}`)} = ${fr(m, D)}$.`, c: `h = ${m}/${D}` }],
pourquoi: f === 1 ? `L'amplitude de $[${a} ; ${b}]$ est la différence des bornes : $${b} - ${a} = ${w}$.` : f === 2 ? `$${fr(m, 2)}$ est le milieu de $[${a} ; ${b}]$, pas une amplitude. Une étape divise l'amplitude $${w}$ par $2$.` : `Chaque étape divise l'amplitude par $2$ : on divise $${n}$ fois de suite, donc par $2^{${n}}$.`,
correction: `$h = ${fr(w, `2^{${n}}`)} = ${fr(w, D)}$.`,
demande: `Combien vaut $h$ ?${FRACTION}`, reponse: `${w}/${D}`, cible: 'h',
indice: 'Une amplitude est la différence de deux bornes. Que devient-elle à chaque étape ?', indice2: 'Calcule l\'amplitude de départ, puis après une étape, deux étapes, trois étapes.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const ordre = (o) => {
const n = o.etapes.length, place = [...Array(n).keys()];
do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i) || place.every((x, i) => x === n - 1 - i));
const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
return {
type: 'exact', title: o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`,
skill: o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement',
statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} ${o.code ? 'lignes' : 'étapes'} ?**\n\n*Écrire les ${n} lettres à la suite, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
hint1: o.indice || 'Cherche d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
};
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_TS4(tier) {
if (tier < 2 || tier > 3) return null;
const m = rnd(2, 15, [4, 9]), a = Math.floor(Math.sqrt(m)), e = pick(['0.1', '0.01', '0.001']);
return ordre({
code: true, sujet: `La fonction $f$ définie par $f(x) = x^2 - ${m}$ est croissante sur $[${a} ; ${a + 1}]$ et s'y annule une fois. On cherche un encadrement de cette solution par dichotomie, d'amplitude au plus $${e.replace('.', '{,}')}$. Les lignes du programme Python sont mélangées.`,
etapes: [`a, b = ${a}, ${a + 1}`, `while b - a > ${e}:`, '    m = (a + b) / 2', `    if m * m - ${m} < 0: a = m`, '    else: b = m', 'print(a, b)'],
indice: 'Le milieu doit être calculé avant d\'être comparé.',
retenir: 'À chaque tour, on garde la moitié de l\'intervalle où la fonction change de signe : l\'amplitude est divisée par $2$.'
});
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
const fr = G.atelier.fr;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const cercle = G.atelierFigures.cercle;
const T = G.atelierFigures.T;
const repere = G.atelierFigures.repere;
const P2 = '\n\n', ar = (x, d = 6) => Math.round(x * 10 ** d) / 10 ** d;
const py = (l) => programme(l, 'python'), co = (s) => `\`${s}\``, som = (l) => l.reduce((a, b) => a + b, 0);
const ecrit = (l) => co(`[${l.join(', ')}]`);
const ENTFR = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 5/7.*';
const HASARD = `${co('random()')} donne un nombre au hasard dans $[0 ; 1[$`;
const lin = (p, x, q, y) => `${p === 1 ? '' : `${p} * `}${x} ${q < 0 ? '-' : '+'} ${Math.abs(q) === 1 ? '' : `${Math.abs(q)} * `}${y}`;
const lu = (s, re, k = 1) => { const m = s.match(re); return m ? Number(m[k]) : NaN; };
const listeDe = (s) => s.match(/\[([-\d., ]+)\]/)[1].split(',').map(Number);
const rangs = (n, avant, apres) => [{ a: String(n - 1), m: avant }, { a: String(n + 1), m: apres }];
const TROP = 'À ce rang, la condition est remplie. Est-ce la **première** fois ? Regarde les rangs précédents.';
const uniques = (l, juste) => {
const vus = new Set([String(juste).replace('.', ',')]), neuf = (a) => { const c = String(a).replace('.', ','); return a instanceof RegExp || (!vus.has(c) && vus.add(c)); };
return l.map((f) => ({ m: f.m, a: [].concat(f.a).filter(neuf) })).filter((f) => f.a.length).map((f) => (f.a.length === 1 ? { m: f.m, a: f.a[0] } : f));
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TS4(q, o) {
const juste = q.answer || String((q.options || [])[q.correctIndex] || '').replace(/\$|\\,/g, '').replace('{,}', ',');
return uniques(this._fautesTS4(q, o), juste);
},
_fautesTS4(q, o) {
const s = q.statement, t = q.title;
if (t === 'Affectation simultanée') {
const [, A, B] = s.match(/a, b = (-?\d+), (-?\d+)/).map(Number), n = lu(s, /range\((\d+)\)/), i = /print\(a\)/.test(s) ? 0 : 1, e = s.match(/a, b = b, (.*)/)[1].trim();
const f = { 'a + b': (a, b) => a + b, 'a + 2 * b': (a, b) => a + 2 * b, 'b - a': (a, b) => b - a, '2 * a + b': (a, b) => 2 * a + b, '3 * b - 2 * a': (a, b) => 3 * b - 2 * a }[e];
if (!f) return [];
const L = [[A, B]]; for (let k = 0; k <= n; k++) L.push([L[k][1], f(...L[k])]);
let a = A, b = B; for (let k = 0; k < n; k++) { a = b; b = f(a, b); }
return [
{ a: String(L[n][1 - i]), m: 'As-tu relu la dernière ligne ? Vérifie laquelle des deux variables est affichée.' },
{ a: [i ? b : a, i ? a : b].map(String), m: 'C\'est ce qu\'on obtient en changeant $a$ d\'abord, puis $b$ avec le nouveau $a$. Ici, tout le membre de droite se calcule avec les anciennes valeurs.' },
{ a: String(L[i ? n + 1 : n - 1][i]), m: `Compte les tours : ${co(`range(${n})`)} en donne exactement $${n}$. Écris le couple obtenu après chacun.` }
];
}
if (t === 'Fonction moyenne') {
const L = listeDe(s), S = som(L), n = L.length;
return [
{ a: String(S), m: 'C\'est la somme des éléments. Que fait la dernière ligne de la fonction ?' },
{ a: [o.decimal(S / (n - 1), 6), o.decimal(S / (n + 1), 6)], m: 'Recompte les éléments de la liste : c\'est ce nombre qui divise la somme.' },
{ a: String(Math.floor(S / n)), m: 'Tu as gardé la partie entière. En Python, `/` donne le quotient décimal ; c\'est `//` qui donne le quotient entier.' }
];
}
if (t === 'Recherche dans une liste') {
const L = listeDe(s), v = lu(s, /(?:\]|\(L), (\d+)\)\)/), i = L.indexOf(v);
return i < 0
? [{ a: [String(L.length), String(L.length - 1)], m: 'Ce nombre vient de la longueur de la liste. Que renvoie la fonction quand la boucle se termine sans rien trouver ?' }, { a: '0', m: 'L\'indice $0$ désigne le premier élément. Est-ce la valeur cherchée ?' }]
: [{ a: String(i + 1), m: 'Tu as compté les places à partir de $1$. En Python, le premier indice est $0$.' }, ...(v === i || v === i + 1 ? [] : [{ a: String(v), m: `La fonction renvoie ${co('i')}, un indice. Tu as donné la valeur cherchée.` }]), { a: '-1', m: 'On obtient $-1$ seulement si la valeur est absente. Relis la liste.' }, ...(i > 0 ? [{ a: '0', m: 'L\'indice $0$ désigne le premier élément. Est-ce la valeur cherchée ?' }] : [])];
}
if (t === 'Liste en compréhension filtrée') {
const n = lu(s, /range\(1, (\d+)\)/), d = lu(s, /% (\d+)/), r0 = lu(s, /== (\d+)/), f = /k \* k/.test(s) ? (k) => k * k : (k) => 2 * k, L = [], M = [];
for (let k = 1; k <= n; k++) { if (k % d === r0) { M.push(k); if (k < n) L.push(k); } }
const g = /len\(L\)/.test(s) ? (l) => l.length : /sum\(L\)/.test(s) ? som : (l) => Math.max(...l) - Math.min(...l), F = L.map(f);
return [
...(M.length > L.length ? [{ a: String(g(M.map(f))), m: `Tu as gardé $${n}$ : la borne de droite de ${co(`range(1, ${n})`)} est exclue.` }] : []),
...(/len/.test(s) ? [] : [{ a: String(g(L)), m: `Tu as utilisé les valeurs de $k$. La liste contient ${co(/k \* k/.test(s) ? 'k * k' : '2 * k')} : calcule chaque élément.` }]),
...(/sum/.test(s) ? [{ a: String(F.length), m: `C'est le nombre d'éléments. ${co('sum(L)')} les additionne.` }, { a: String(som(F.slice(0, -1))), m: 'Il manque un élément à ta somme : cherche la plus grande valeur de $k$ qui passe le test.' }] : /max/.test(s) ? [{ a: String(Math.max(...F)), m: `C'est ${co('max(L)')}. Il reste une soustraction à faire.` }] : [{ a: String(som(F)), m: `C'est la somme des éléments. ${co('len(L)')} les compte.` }]),
{ a: [g(F) - 1, g(F) + 1, g(F) + 2, g(F) - Math.max(...F), g(F) + F[0]].map(String), m: `Écris toutes les valeurs de $k$, de $1$ à $${n - 1}$, qui passent le test. Calcule ensuite les éléments de la liste.` }
];
}
if (t === 'Approcher une limite' || t === 'Seuil et limite') {
const u0 = lu(s, /\nu = (-?[\d.]+)/), l = lu(s, /abs\(u - ([\d.]+)\)/), e = lu(s, /> ([\d.]+):/), [, a, b] = s.match(/u = (-?[\d.]+) \* u \+ ([\d.]+)/).map(Number);
let u = u0, n = 0, v = u0; while (Math.abs(u - l) > e && n < 500) { v = u; u = a * u + b; n++; }
return [...rangs(n, `Au rang $${n - 1}$, l'écart avec la limite vaut environ $${nb(Number(Math.abs(v - l).toPrecision(3)))}$. Est-il assez petit pour arrêter la boucle ?`, TROP), { a: [String(n + 2), String(n + 3)], m: TROP }, { a: String(Math.round(Math.abs(u0 - l) / e)), m: 'Tu as divisé l\'écart de départ par la précision. L\'écart est multiplié par le même nombre à chaque tour : c\'est une puissance.' }];
}
if (t === 'Seuil pour une somme' || t === 'Fonction de seuil') {
const geo = t === 'Fonction de seuil', S = geo ? lu(s, /rang\((\d+)\)\)/) : lu(s, /s < ([\d.]+)/), g = lu(s, /u = (\d+) \* u/), u0 = lu(s, /\n\s+u = (\d+)\n/);
const terme = geo ? (k) => u0 * g ** k : /n \*\* 2/.test(s) ? (k) => 1 / (k * k) : /2 \*\* n/.test(s) ? (k) => 1 / 2 ** k : (k) => 1 / k;
let x = geo ? u0 : 0, n = 0, v = x; while (x < S && n < 500) { n++; v = x; x += terme(n); }
let r1 = 0; while (geo && terme(r1) < S) r1++;
return [
...(geo ? [{ a: String(x), m: `C'est la valeur finale de ${co('s')}. Quelle variable la fonction renvoie-t-elle ?` }, ...(r1 !== n ? [{ a: String(r1), m: `À ce rang, c'est ${co('u')} qui atteint le seuil. Le test porte sur la somme ${co('s')}.` }] : [])] : []),
...rangs(n, `Au rang $${n - 1}$, la somme vaut ${geo ? '' : 'environ '}$${nb(ar(v, 4))}$. La boucle doit-elle s'arrêter ?`, TROP), ...(geo ? [] : [{ a: String(2 * n), m: TROP }])
];
}
if (t === 'Dichotomie : encadrement' || t === 'Dichotomie') {
const c = lu(s, /- (\d+)\n/), f = /x \*\* 3 \+ x/.test(s) ? (x) => x ** 3 + x - c : /x \*\* 3/.test(s) ? (x) => x ** 3 - c : (x) => x * x - c, a0 = lu(s, /\na = (\d+)/), N = lu(s, /range\((\d+)\)/);
const va = (k, inv) => { let a = a0, b = a0 + 1; for (let i = 0; i < k; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0 !== inv) b = m; else a = m; } return [a, b]; };
const dit = ([a, b]) => { const e = (x) => String(x).replace('.', '[.,]'); return q.options && q.options.length ? new RegExp(`^«?\\s*${e(a)}(?:\\.0)? ${e(b)}(?:\\.0)?\\s*»?$`) : `(${rep(a)};${rep(b)})`; };
return [
{ a: dit(va(N - 1, false)), m: `Compte les tours : ${co(`range(${N})`)} en donne exactement $${N}$. Quelle est l'amplitude finale ?` },
{ a: dit(va(N + 1, false)), m: `Compte les tours : ${co(`range(${N})`)} en donne exactement $${N}$. Quelle est l'amplitude finale ?` },
{ a: dit(va(N, true)), m: 'As-tu gardé la mauvaise moitié à une étape ? Quand $f(a)$ et $f(m)$ sont de signes contraires, la solution est entre $a$ et $m$.' },
...((([a, b]) => [{ a: [dit([b, 2 * b - a]), dit([2 * a - b, a])], m: 'La solution est-elle dans cet intervalle ? Calcule $f$ aux deux bornes : les signes doivent être contraires.' }, { a: dit([a, 2 * b - a]), m: `Cet intervalle n'a pas la bonne amplitude : elle est divisée par $2$ à chacun des $${N}$ tours.` }])(va(N, false)))
];
}
if (/^Dichotomie : (?:nombre|préc)|^Précision d'une dichotomie/.test(t)) {
const red = /^Précision/.test(t), w = red ? 4 : lu(s, /\nb = (\d+)/) - lu(s, /\na = (\d+)/);
if (/préc/.test(t)) {
const N = lu(s, /range\((\d+)\)/), D = (x) => o.decimal(x);
return [
{ a: [D(w / (2 * N)), o.decimal(w / (2 * N), 6)], m: `As-tu divisé par $2 \\times ${N}$ ? À chaque tour, l'amplitude est divisée par $2$ : il y a $${N}$ divisions successives.` },
{ a: [...(N === 4 ? [] : [D(w / 2 ** (N - 1))]), D(w / 2 ** (N + 1)), o.decimal(w / 2 ** (N + 1), 6)], m: `Compte les tours : ${co(`range(${N})`)} en donne exactement $${N}$, et chacun divise l'amplitude par $2$.` },
{ a: String(2 ** N), m: 'C\'est le nombre par lequel on divise. Quelle était l\'amplitude de départ ?' }, { a: D(w / 2 ** N + 1), m: 'Compare avec l\'amplitude de départ : elle est divisée par $2$ à chaque tour.' }
];
}
const e = red ? 0.01 : lu(s, /> ([\d.]+):/); let n = 0; while (w / 2 ** n > e) n++;
return [{ a: String(Math.round(w / e)), m: 'C\'est le quotient de l\'amplitude de départ par la précision. Compare-le aux puissances de $2$.' }, ...(w / e / 2 > n + 2 ? [{ a: String(Math.round(w / e / 2)), m: 'Après $n$ étapes, on a divisé par $2^n$, et non par $2n$.' }] : []), ...rangs(n, `Après $${n - 1}$ étapes, l'amplitude vaut environ $${nb(Number((w / 2 ** (n - 1)).toPrecision(3)))}$. Est-ce assez petit ?`, 'Avec ce nombre d\'étapes, la précision est atteinte. L\'était-elle déjà avant ?')];
}
if (t === 'Méthode de Monte-Carlo' || t === 'Monte-Carlo et intégrale') {
const c = (re) => lu(s, re) || 1, K = c(/x = (\d+) \* random/) * c(/y = (\d+) \* random/), ec = /return \d+ \* c/.test(s);
const v = /π|pi/.test(q.answer || '') || /x \*\* 2 \+ y \*\* 2/.test(s) ? null : String(q.answer || (q.options || [])[q.correctIndex] || '').replace(/\$/g, '').replace(/\\d?frac\{(\d+)\}\{(\d+)\}/, '$1/$2').split('/').map(Number);
if (!v) return [{ a: ec ? 'π/4' : 'π', m: ec ? `C'est l'aire du quart de disque. Relis la ligne du ${co('return')}.` : `Le domaine est un quart de disque. Et que renvoie exactement la fonction ?` }, { a: /^\\frac\{\\pi\}\{4\}$/, m: `C'est l'aire du quart de disque. Relis la ligne du ${co('return')}.` }, { a: /./, m: 'Dessine le carré et le domaine compté : c\'est un quart de disque de rayon $1$. Quelle est son aire, et que renvoie la fonction ?' }];
const [n, d = 1] = v, tot = ec ? K : 1;
return [
...(K > 1 ? [{ a: ec ? rep(n, d * K) : rep(n * K, d), m: ec ? `C'est la proportion de points comptés. Relis la ligne du ${co('return')}.` : `C'est une aire. La fonction renvoie ${co('c / n')}, une proportion.` }] : []),
...(2 * n === tot * d ? [] : [{ a: rep(tot * d - n, d), m: 'As-tu pris les points situés au-dessus de la courbe ? Le programme compte ceux qui vérifient la condition.' }]),
...(q.options && q.options.length ? [{ a: /./, m: 'Écris l\'aire du domaine compté avec une intégrale, puis cherche une primitive.' }] : [])
];
}
if (/estimation de/.test(t)) {
const [N, k] = [lu(s, /tire \$(\d+)\$/), lu(s, /; \$(\d+)\$ d'entre/)];
return [{ a: k / N, m: 'C\'est la fréquence des points dans le quart de disque. Quelle aire estime-t-elle, et quel est le lien avec $\\pi$ ?' }, { a: 4 * (N - k) / N, m: 'Tu as utilisé les points situés en dehors du quart de disque.' }, { a: 2 * k / N, m: 'Le domaine est un **quart** de disque, pas une moitié.' }];
}
if (/loi binomiale : moyenne/.test(t)) {
const [, N, n, p] = s.match(/moyenne\((\d+), (\d+), ([\d.]+)\)\)/).map(Number);
return [{ a: p, m: `C'est la probabilité d'un succès. ${co('echantillon')} compte les succès sur $${n}$ essais.` }, { a: ar(N * p), m: `$${N}$ est le nombre d'échantillons simulés. La moyenne porte sur le nombre de succès dans **un** échantillon.` }, ...(p === 0.5 ? [] : [{ a: ar(n * (1 - p)), m: `Tu as compté les échecs. Quand ${co('random() < p')} est vrai, que devient ${co('s')} ?` }]), { a: ar(n * p * (1 - p)), m: 'C\'est la variance de la loi binomiale. Autour de quoi une moyenne fluctue-t-elle ?' }];
}
if (t === 'Planche de Galton') {
const n = lu(s, /galton\((\d+)\)/), k = lu(s, /renvoie (\d+) \?/);
return [...(k > 0 && k < n ? [{ a: rep(1, 2 ** n), m: 'C\'est la probabilité d\'un seul trajet. Plusieurs trajets mènent à cette position : compte-les.' }] : []), { a: rep(1, n + 1), m: `Les $${n + 1}$ positions possibles n'ont pas la même probabilité : celles du centre sont atteintes par plus de trajets.` }, ...(rep(k, n) === String(q.answer) ? [] : [{ a: k ? rep(k, n) : '0', m: 'Reconnais la loi du nombre de passages à droite : c\'est un schéma de Bernoulli.' }]), ...(k > 0 && k < n ? [{ a: rep(1, 2 ** k), m: `Tu n'as tenu compte que de $${k}$ rangées. Il y en a $${n}$.` }] : [])];
}
if (/^Corriger l'erreur : précision/.test(t)) {
const n = lu(s, /après \$(\d+)\$ étapes/), a = lu(s, /\$\[(\d+) ;/), b = lu(s, /\$\[\d+ ; (\d+)\]/), w = b - a, D = 2 ** n;
return [
{ a: [...new Set([rep(w, 2 * n), rep(b, D), rep(a + b, D)])].filter((x) => x !== rep(w, D)), m: 'Refais chaque étape : l\'amplitude de départ, l\'amplitude après une étape, puis le nombre de divisions par $2$.' },
{ a: [rep(2 * w, D), rep(w, 2 * D)], m: `Compte les divisions par $2$ : il y en a une par étape, donc $${n}$ en tout.` },
...(w > 1 ? [{ a: rep(1, D), m: 'C\'est le résultat pour une amplitude de départ égale à $1$. Relis l\'intervalle de l\'énoncé.' }] : []),
{ a: String(D), m: 'L\'amplitude diminue à chaque étape : elle ne peut pas dépasser celle du départ.' }
].map((x) => ({ ...x, a: [].concat(x.a) })).filter((x, k, l) => (x.a = x.a.filter((y) => !l.slice(0, k).some((z) => z.a.includes(y)))).length);
}
if (/^Trouver l'erreur : précision/.test(t)) return ['1', '2', '3'].filter((a) => a !== String(q.answer)).map((a) => ({ a, m: 'Refais toi-même le calcul de cette ligne à partir de ce qui la précède. Trouves-tu un autre résultat ?' }));
if (t === 'Méthode de la sécante') return [{ a: /^\\d?frac\{4\}\{3\}$/, m: 'C\'est $x_2$. Applique la formule une fois de plus.' }, { a: /^\\d?frac\{3\}\{2\}$/, m: 'C\'est le milieu de $[1 ; 2]$, comme dans une dichotomie. Ici, on suit une droite qui coupe la courbe.' }, { a: /^\\d?frac\{17\}\{12\}$/, m: 'Tu as utilisé la méthode de Newton, avec la tangente. Reprends la formule de l\'énoncé, avec les deux derniers termes.' }];
return [];
},
familles_TS4() {
return {
1: [
() => {
const [L0, ops, etats, j, un] = cherche(() => {
const v = tire([...Array(24).keys()].map((k) => k + 2), 6), L = v.slice(0, 4), E = [], d = rnd(0, 2), autres = tire(['app', 'set', 'rem'], 2), ordre = melange(['del', ...autres]), l = [...L], z = [...L], lignes = [];
ordre.forEach((x) => {
if (x === 'del') { lignes.push(`del L[${d}]`); l.splice(d, 1); z.splice(Math.max(0, d - 1), 1); }
if (x === 'app') { lignes.push(`L.append(${v[4]})`); l.push(v[4]); z.push(v[4]); }
if (x === 'set') { const i = rnd(0, l.length - 1); lignes.push(`L[${i}] = ${v[5]}`); l[i] = v[5]; z[Math.max(0, i - 1)] = v[5]; }
if (x === 'rem') { const w = pick(l); lignes.push(`L.remove(${w})`); l.splice(l.indexOf(w), 1); if (z.includes(w)) z.splice(z.indexOf(w), 1); }
E.push([...l]);
});
const k = rnd(0, l.length - 1); return [L, lignes, E, k, z[Math.max(0, k - 1)]];
}, ([L, , E, k, z]) => { const f = E[2]; return f.length >= 2 && f[k] !== L[k] && f[k] !== z && (k === 0 || f[k - 1] !== L[k]); });
const f = etats[2], x = f[j];
return exo({
title: 'Suivre une liste modifiée pas à pas', skill: 'Ajouter, remplacer et supprimer des éléments d\'une liste',
statement: `Qu'affiche ce programme ?${P2}${py([`L = [${L0.join(', ')}]`, ...ops, `print(L[${j}])`])}`, answer: String(x),
hint1: 'Réécris toute la liste après chaque ligne. Une suppression décale les éléments suivants.', hint2: `Après la première instruction, ${co('L')} vaut ${ecrit(etats[0])}.`,
solution: `${ops.map((c, i) => `• Après ${co(c)}, la liste est ${ecrit(etats[i])}.`).join('\n')}${P2}Les indices commencent à $0$ : ${co(`L[${j}]`)} est l'élément numéro $${j + 1}$. Le programme affiche $${x}$.`,
fautes: [{ a: String(L0[j]), m: `Tu as lu la liste de départ. Il faut d'abord appliquer les trois instructions, dans l'ordre.` }, ...(j > 0 ? [{ a: String(f[j - 1]), m: 'As-tu compté les indices à partir de $1$ ? Le premier élément a pour indice $0$.' }] : []), ...(un !== undefined && un !== L0[j] && un !== f[j - 1] ? [{ a: String(un), m: 'As-tu compté les indices à partir de $1$ ? Le premier élément a pour indice $0$, dans chaque ligne.' }] : []), { a: String(j), m: `C'est un indice. On demande la valeur rangée à cette place.` }].filter((e, i, l) => l.findIndex((y) => y.a === e.a) === i)
});
},
() => {
const c = pick(['somme', 'tours', 'suite', 'liste']), a = rnd(3, 15), n = rnd(4, 14), b = a + n - 1;
const base = { title: 'Choisir la borne d\'un range', skill: 'Écrire une boucle for avec la bonne borne', hint1: `Dans ${co('range(u, v)')}, l'entier ${co('v')} est-il atteint ?` };
const Q = `${P2}Quel nombre faut-il écrire à la place des pointillés ?`;
if (c === 'somme') return exo({ ...base, statement: `Ce programme doit additionner tous les entiers de $${a}$ à $${b}$, bornes comprises.${P2}${py(['s = 0', `for k in range(${a}, ...):`, '    s = s + k', 'print(s)'])}${Q}`, answer: String(b + 1), hint2: `La dernière valeur utile de ${co('k')} est $${b}$, et ${co('range')} s'arrête juste avant sa borne de droite.`,
solution: `La dernière valeur de ${co('k')} doit être $${b}$. La borne de droite est exclue : on écrit ${co(`range(${a}, ${b + 1})`)}.`,
fautes: [{ a: String(b), m: `Avec cette borne, la dernière valeur de ${co('k')} est $${b - 1}$. A-t-on additionné tous les nombres voulus ?` }, { a: String(n), m: `Tu as compté les tours. Avec deux nombres, ${co('range')} attend un départ et une borne de fin.` }] });
if (c === 'tours') return exo({ ...base, statement: `Cette boucle doit faire exactement $${n}$ tours. La première valeur de ${co('k')} est $${a}$.${P2}${py([`for k in range(${a}, ...):`, '    print(k)'])}${Q}`, answer: String(a + n), hint2: `${co('range(u, v)')} donne ${co('v - u')} valeurs.`,
solution: `${co('range(u, v)')} donne $v - u$ valeurs. On veut $v - ${a} = ${n}$, donc $v = ${a + n}$. La dernière valeur affichée est $${b}$.`,
fautes: [{ a: String(b), m: `Écris les valeurs de ${co('k')} avec cette borne, puis compte-les.` }, { a: String(n), m: `C'est le nombre de tours voulu, mais la boucle ne commence pas à $0$.` }, { a: String(a + n + 1), m: `Écris les valeurs de ${co('k')} avec cette borne, puis compte-les.` }] });
if (c === 'suite') return exo({ ...base, statement: `La suite $(u_n)$ est définie par $u_n = ${a}n + 2$. Cette liste doit contenir tous les termes de $u_0$ à $u_{${n}}$.${P2}${py([`L = [${a} * n + 2 for n in range(...)]`])}${Q}`, answer: String(n + 1), hint2: `Avec une seule borne, ${co('range')} part de $0$. La dernière valeur utile de ${co('n')} est $${n}$.`,
solution: `De $u_0$ à $u_{${n}}$, il y a $${n + 1}$ termes. ${co(`range(${n + 1})`)} donne les entiers de $0$ à $${n}$.`,
fautes: [{ a: String(n), m: `Avec cette borne, le dernier terme de la liste est $u_{${n - 1}}$.` }, { a: String(a * n + 2), m: `C'est la valeur du dernier terme. ${co('range')} porte sur les rangs.` }] });
const N = rnd(5, 8), L = tire([...Array(30).keys()].map((k) => k + 10), N);
return exo({ ...base, statement: `Ce programme doit afficher un par un **tous** les éléments de la liste.${P2}${py([`L = [${L.join(', ')}]`, 'for i in range(...):', '    print(L[i])'])}${Q}`, answer: String(N), hint2: `Quel est l'indice du dernier élément ? ${co('range')} s'arrête juste avant sa borne.`,
solution: `La liste a $${N}$ éléments, d'indices $0$ à $${N - 1}$. ${co(`range(${N})`)} donne exactement ces indices. On écrit souvent ${co('range(len(L))')}.`,
fautes: [{ a: String(N - 1), m: `C'est l'indice du dernier élément. Cet indice sera-t-il atteint par la boucle ?` }, { a: String(N + 1), m: `Le dernier tour utiliserait ${co(`L[${N}]`)}. Cet élément existe-t-il ?` }, { a: String(L[N - 1]), m: 'C\'est la valeur du dernier élément. La boucle parcourt des indices.' }] });
},
() => {
const a = rnd(-6, 1), i = rnd(0, 7), al = a + i + pick(i === 0 ? [0.5, 0.6, 0.7] : i === 7 ? [0.3, 0.4, 0.5] : [0.3, 0.4, 0.5, 0.6, 0.7]), s = pick([1, -1]), g = pick([0.7, 0.9, 1.1]), h = pick([0.02, 0.04, 0.06]);
const f = (x) => { const u = x - al; return s * (g * u + h * u ** 3); }, b = a + 8, m = a + 4, q0 = Math.floor(i / 2), u = a + 2 * q0, I = (x, y) => `[${x};${y}]`, J = (x, y) => `$[${x} ; ${y}]$`;
const m2 = al < m ? a + 2 : a + 6, sg = (x) => (f(x) > 0 ? 'positif' : 'négatif'), g1 = al < m ? [a, m] : [m, b];
const w1 = al < m ? [m, b] : [a, m], w2 = [w1, g1].map(([x]) => x);
const F = repere({ x: [a, b], y: [-4, 4], l: 330, h: 190, courbes: [{ f, nom: 'f', c: C.bleu }], dit: `Courbe d'une fonction strictement ${s > 0 ? 'croissante' : 'décroissante'} sur l'intervalle de ${a} à ${b}, gradué de 1 en 1. Elle coupe l'axe des abscisses une seule fois, entre ${a + i} et ${a + i + 1}.`.replace(/-/g, '−') });
return exo({
title: 'Deux étapes de dichotomie sur une courbe', skill: 'Choisir la moitié d\'intervalle qui contient la solution',
statement: `L'équation $f(x) = 0$ a une unique solution dans $[${a} ; ${b}]$. Voici la courbe de $f$.${P2}${F}${P2}On applique **deux étapes** de dichotomie à partir de $[${a} ; ${b}]$. Quel intervalle obtient-on ?${P2}*Écrire l'intervalle avec des crochets, par exemple [10;12].*`,
answer: I(u, u + 2), answerType: 'intervalle', acceptedAnswers: [`]${u};${u + 2}[`, `[${u};${u + 2}[`, `]${u};${u + 2}]`],
hint1: 'Où la courbe coupe-t-elle l\'axe des abscisses ? Coupe ensuite l\'intervalle en deux et garde la bonne moitié.', hint2: `Le premier milieu est $${m}$. Lis le signe de $f(${m})$ sur la courbe.`,
solution: `**Étape 1.** Le milieu est $${m}$. $f(${a})$ est ${sg(a)} et $f(${m})$ est ${sg(m)} : ${(f(a) > 0) === (f(m) > 0) ? 'même signe, la solution est à droite de $' : 'signes contraires, la solution est à gauche de $'}${m}$. On garde ${J(...g1)}.${P2}**Étape 2.** Le milieu est $${m2}$. $f(${g1[0]})$ est ${sg(g1[0])} et $f(${m2})$ est ${sg(m2)} : on garde ${J(u, u + 2)}.${P2}L'amplitude est passée de $8$ à $4$, puis à $2$.`,
fautes: [{ a: I(...g1), m: 'C\'est l\'intervalle obtenu après une seule étape.' }, { a: I(a + i, a + i + 1), m: 'La solution est bien visible, mais on demande l\'intervalle donné par deux étapes : quelle est son amplitude ?' }, { a: w2.flatMap((x) => [I(x, x + 2), I(x + 2, x + 4)]).filter((x) => x !== I(u, u + 2)), m: 'La courbe coupe-t-elle l\'axe dans cet intervalle ? À chaque étape, on garde la moitié où $f$ change de signe.' }, { a: [I(...w1)], m: 'La courbe coupe-t-elle l\'axe dans cet intervalle ? Garde la moitié où $f$ change de signe, deux fois de suite.' }]
});
},
() => {
const [t, x, y] = pick([['Une graine de tomate germe', 14, 18], ['Une basketteuse réussit un lancer franc', 11, 17], ['Au passage d\'une voiture, un feu tricolore est vert', 6, 9], ['Un client paie en espèces', 3, 8], ['Un train arrive en retard', 2, 4]]), k = rnd(x, y), p = ar(k / 20), q = ar(1 - p), pr = (z) => `$${nb(ar(z))}$`;
const vrai = { a: `random() < ${p}`, b: `random() >= ${q}`, c: `randint(1, 20) <= ${k}`, d: `randint(1, 20) > ${20 - k}` }, v = pick(['a', 'b', 'c', 'd']);
const F = [
[`random() > ${p}`, `${co('random()')} dépasse $${nb(p)}$ avec la probabilité ${pr(q)} : mesure l'intervalle $[${nb(p)} ; 1[$.`], [`random() < ${q}`, `Cette condition est vraie avec la probabilité ${pr(q)} : c'est la longueur de $[0 ; ${nb(q)}[$.`],
[`random() == ${p}`, 'Tomber exactement sur un nombre fixé n\'arrive presque jamais. Il faut un intervalle.'], [`randint(1, 20) < ${k}`, `Compte les entiers de $1$ à $20$ qui conviennent : il y en a $${k - 1}$.`],
[`randint(1, 20) == ${k}`, `Un seul entier convient sur $20$ : la probabilité est ${pr(0.05)}.`], [`randint(1, 20) >= ${k}`, `Compte les entiers de $1$ à $20$ qui conviennent : il y en a $${21 - k}$.`]
];
return qcm({
title: 'Simuler un événement de probabilité donnée', skill: 'Écrire une condition vraie avec une probabilité donnée',
statement: `${t} avec la probabilité $${nb(p)}$. On veut simuler cet événement.${P2}${HASARD}. ${co('randint(1, 20)')} donne un entier au hasard de $1$ à $20$.${P2}Quelle condition est vraie avec la probabilité $${nb(p)}$ ?`,
bon: co(vrai[v]), faux: melange(F).map(([c, w]) => [co(c), w]),
hint1: 'Pour chaque condition : quelle longueur de $[0 ; 1[$ convient, ou combien d\'entiers sur $20$ ?', hint2: `$${nb(p)} = \\dfrac{${k}}{20}$. Cherche une longueur égale à $${nb(p)}$, ou $${k}$ entiers.`,
solution: { a: `La condition ${co(vrai.a)} est vraie sur $[0 ; ${nb(p)}[$, un intervalle de longueur $${nb(p)}$.`, b: `La condition ${co(vrai.b)} est vraie sur $[${nb(q)} ; 1[$, un intervalle de longueur $1 - ${nb(q)} = ${nb(p)}$.`, c: `$${k}$ entiers conviennent, de $1$ à $${k}$. La probabilité est $\\dfrac{${k}}{20} = ${nb(p)}$.`, d: `Les entiers qui conviennent vont de $${21 - k}$ à $20$ : il y en a $${k}$. La probabilité est $\\dfrac{${k}}{20} = ${nb(p)}$.` }[v]
});
}
],
2: [
() => {
const { nom } = prenom(), K = pick([
() => { const r = rnd(3, 12) * 5, u = rnd(2, 12) * 10; return [`Une cuve contient $${u}$ L d'eau. On y verse $${r}$ L par minute.`, 'de minutes', 'elle contient', 'L', u, (x) => x + r, `u + ${r}`, 1, rnd(4, 12)]; },
() => { const r = rnd(3, 12) * 5, u = rnd(2, 15) * 10; return [`${nom} a $${u}$ € et met $${r}$ € de côté chaque semaine.`, 'de semaines', 'l\'épargne vaut', '€', u, (x) => x + r, `u + ${r}`, 1, rnd(4, 12)]; },
() => { const u = rnd(3, 9); return [`Une culture contient $${u}$ milliers de bactéries. Ce nombre double chaque heure.`, 'd\'heures', 'elle contient', 'milliers de bactéries', u, (x) => 2 * x, '2 * u', 1, rnd(4, 7)]; },
() => { const r = rnd(4, 15) * 5, m = rnd(4, 9); return [`Un réservoir contient $${r * (m + rnd(3, 6))}$ L. Il perd $${r}$ L par heure.`, 'd\'heures', 'il contient', 'L', 0, (x) => x - r, `u - ${r}`, -1, m]; },
() => { const r = rnd(4, 12) * 5, m = rnd(4, 9); return [`Une cantine a $${r * (m + rnd(3, 6))}$ serviettes en stock et en utilise $${r}$ par jour.`, 'de jours', 'il en reste', 'serviettes', 0, (x) => x - r, `u - ${r}`, -1, m]; },
() => { const m = rnd(3, 6), u = rnd(3, 9) * 10 * 2 ** m; return [`Une source radioactive a une activité de $${nb(u)}$ Bq. Cette activité est divisée par $2$ chaque heure.`, 'd\'heures', 'l\'activité est de', 'Bq', u, (x) => x / 2, 'u / 2', -1, m]; }
])();
const [t, duree, ou, un, u1, f, e, sens, m] = K, u0 = u1 || Number(t.match(/\$(\d+)\$/)[1]); let S = u0; for (let i = 0; i < m; i++) S = f(S);
const strict = Math.random() < 0.5, but = sens > 0 ? (strict ? 'plus de' : 'au moins') : (strict ? 'moins de' : 'au plus'), op = sens > 0 ? (strict ? '<=' : '<') : (strict ? '>=' : '>'), l = (x) => co(`while u ${x} ${S}:`);
const jumeau = { '<': '<=', '<=': '<', '>': '>=', '>=': '>' }[op], vide = sens > 0 ? ['>', '>='] : ['<', '<='];
return qcm({
title: 'Traduire « au moins » dans un while', skill: 'Écrire la condition d\'une boucle de seuil',
statement: `${t}${P2}Ce programme doit afficher le nombre ${duree} au bout duquel, pour la première fois, ${ou} **${but}** $${nb(S)}$ ${un}.${P2}${py([`u = ${u0}`, 'n = 0', 'while .....:', `    u = ${e}`, '    n = n + 1', 'print(n)'])}${P2}Quelle ligne faut-il écrire ?`,
bon: l(op), faux: [[l(jumeau), `Suis le programme jusqu'à ${co('u')} égal à $${nb(S)}$. Avec cette ligne, la boucle s'arrête-t-elle au bon moment pour « ${but} » ?`], ...vide.map((x) => [l(x), `Au départ, ${co('u')} vaut $${nb(u0)}$ : cette condition est fausse, et la boucle ne commence même pas.`])],
hint1: 'La boucle continue tant que le but n\'est **pas** atteint. Quel est le contraire du but ?', hint2: `Le but est « ${but} $${nb(S)}$ ». Quand ${co('u')} est égal à $${nb(S)}$, le but est-il atteint ?`,
solution: `Le but est $u ${sens > 0 ? (strict ? '>' : '\\ge') : (strict ? '<' : '\\le')} ${nb(S)}$. La boucle continue dans le cas contraire : $u ${{ '<': '<', '<=': '\\le', '>': '>', '>=': '\\ge' }[op]} ${nb(S)}$. On écrit donc ${l(op)}.${P2}Au rang $${m}$, ${co('u')} vaut exactement $${nb(S)}$. ${strict ? `Le but n'est pas encore atteint : il faut un tour de plus, et le programme affiche $${m + 1}$.` : `Le but est atteint : la boucle s'arrête et le programme affiche $${m}$.`}`
});
},
() => {
const [L, fin, nom, code, test] = cherche(() => {
const v = rnd(9, 13), [n1, c1, t1] = pick([['pairs', 'x % 2 == 0', (x) => x % 2 === 0], ['impairs', 'x % 2 == 1', (x) => x % 2 === 1], [`supérieurs à $${v}$`, `x > ${v}`, (x) => x > v], [`inférieurs à $${v}$`, `x < ${v}`, (x) => x < v]]);
const l = tire([...Array(20).keys()].map((k) => k + 2), rnd(5, 6)), r = [...l]; for (let i = 0; i < r.length; i++) if (t1(r[i])) r.splice(i, 1);
return [l, r, n1, c1, t1];
}, ([l, r, , , t]) => { const g = l.filter((x) => !t(x)); return r.length > g.length && g.length >= 1 && r.length < l.length - 1 && new Set([som(r), som(g), som(l), som(l) - som(g)]).size === 4; });
const garde = L.filter((x) => !test(x)), tours = []; { const r = [...L]; for (let i = 0; i < r.length; i++) { const x = r[i], d = test(x); if (d) r.splice(i, 1); tours.push([i, x, d, [...r]]); } }
const oublie = fin.filter(test), len = Math.random() < 0.3 && new Set([L.length, fin.length, garde.length, L.length - garde.length]).size === 4, F = len ? (l) => l.length : som;
return exo({
title: 'Supprimer pendant le parcours', skill: 'Prévoir l\'effet d\'une liste modifiée pendant une boucle',
statement: `Un élève veut supprimer les nombres ${nom} d'une liste. Il écrit :${P2}${py([`L = [${L.join(', ')}]`, 'for x in L:', `    if ${code}:`, '        L.remove(x)', `print(${len ? 'len' : 'sum'}(L))`])}${P2}Quel nombre ce programme affiche-t-il vraiment ?`,
answer: String(F(fin)), hint1: 'La boucle regarde l\'indice $0$, puis $1$, puis $2$… Que deviennent les indices après une suppression ?', hint2: `Au premier tour, ${co('x')} vaut $${L[0]}$. Ensuite, la liste est ${ecrit(tours[0][3])} et la boucle passe à l'indice $1$.`,
solution: `Tour par tour :\n${tours.map(([i, x, d, r]) => `• indice $${i}$ : ${co('x')} vaut $${x}$, ${d ? `supprimé. Il reste ${ecrit(r)}.` : 'gardé.'}`).join('\n')}${P2}${oublie.length > 1 ? `Les nombres $${oublie.slice(0, -1).join('$, $')}$ et $${oublie[oublie.length - 1]}$ sont restés` : `Le nombre $${oublie[0]}$ est resté`} : la suppression décale les éléments, et la boucle en saute.${P2}Le programme affiche $${F(fin)}$. Pour bien faire, on crée une nouvelle liste avec les seuls nombres à garder.`,
fautes: [{ a: String(F(garde)), m: 'C\'est ce que l\'élève voulait obtenir. Suis les indices : après une suppression, l\'élément suivant est-il examiné ?' }, { a: String(F(L)), m: 'C\'est le résultat pour la liste de départ. Certains éléments sont pourtant supprimés.' }, { a: String(F(L) - F(garde)), m: `Tu as utilisé les nombres ${nom}. Le programme affiche ce qui reste dans la liste.` }]
});
},
() => {
const [lieu, dans, X, H] = pick([['Un parc rectangulaire', 'un étang', pick([40, 50, 60]), pick([20, 30])], ['Un bois rectangulaire', 'une clairière', pick([300, 400, 500]), pick([200, 250])], ['Une parcelle rectangulaire', 'un potager', pick([20, 30]), pick([10, 15])], ['Une réserve naturelle rectangulaire', 'un lac', pick([800, 900]), pick([500, 600])]]);
const W = 280, V = W * H / X, n = pick([20, 25]);
const [B, P, c] = cherche(() => {
const r = [W * (0.26 + 0.08 * Math.random()), V * (0.34 + 0.06 * Math.random())], [f1, f2] = [6.28 * Math.random(), 6.28 * Math.random()], R = (th) => 1 + 0.13 * Math.cos(2 * th + f1) + 0.09 * Math.cos(3 * th + f2), ctr = [W * (0.4 + 0.2 * Math.random()), V / 2];
const bord = Array.from({ length: 48 }, (_, k) => { const th = k * Math.PI / 24; return [ctr[0] + r[0] * R(th) * Math.cos(th), ctr[1] + r[1] * R(th) * Math.sin(th)]; });
const pts = []; let z = 0;
while (pts.length < n && z++ < 4000) { const p = [10 + (W - 20) * Math.random(), 10 + (V - 20) * Math.random()]; if (pts.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > 15) && bord.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > 9)) pts.push(p); }
const d = ([x, y]) => { const u = (x - ctr[0]) / r[0], v = (y - ctr[1]) / r[1]; return Math.hypot(u, v) < R(Math.atan2(v, u)); };
return [bord, pts, pts.length === n ? pts.filter(d).length : 0];
}, ([b, , k]) => k >= 5 && k <= n - 5 && 2 * k !== n && b.every(([x, y]) => x > 6 && x < W - 6 && y > 5 && y < V - 5));
const S = X * H, A = ar(S * c / n, 4);
return exo({
title: 'Compter des points pour estimer une aire', skill: 'Passer d\'une proportion de points à une aire',
statement: `${lieu} mesure $${X}$ m sur $${H}$ m. On y voit ${dans} (zone coloriée). On a placé $${n}$ points au hasard dans le rectangle.${P2}${fig(`Rectangle de ${X} m sur ${H} m. Une zone coloriée aux bords arrondis se trouve à l'intérieur. ${n} points sont placés au hasard : ${c} dans la zone coloriée et ${n - c} en dehors.`, rect(0, 0, W, V, { w: 1.8 }) + polygone(B.map(([x, y]) => [ar(x, 1), ar(y, 1)]), { fond: C.bleu, f: 0.22, c: C.bleu, w: 1.6 }) + P.map(([x, y]) => cercle(ar(x, 1), ar(y, 1), 3.4, { c: C.encre, fond: C.encre, f: 1 })).join('') + T(W / 2, V + 20, `${X} m`, { t: 14 }) + T(W + 8, V / 2 + 5, `${H} m`, { t: 14, a: 'start' }))}${P2}D'après ces points, quelle aire estime-t-on pour cette zone, en m² ?`,
answer: rep(A), hint1: 'Quelle proportion des points est dans la zone ? De quelle aire totale prend-on cette proportion ?', hint2: `Le rectangle a une aire de $${nb(S)}$ m². Compte les points de la zone, sur $${n}$ en tout.`,
solution: `On compte $${c}$ points dans la zone, sur $${n}$. Leur proportion est $\\dfrac{${c}}{${n}} = ${nb(ar(c / n))}$.${P2}L'aire du rectangle est $${X} \\times ${H} = ${nb(S)}$ m². On estime donc l'aire de la zone par $${nb(S)} \\times ${nb(ar(c / n))} = ${nb(A)}$ m².${P2}D'autres points donneraient une autre estimation : avec $${n}$ points seulement, elle est peu précise.`,
fautes: [{ a: rep(ar(S * (n - c) / n, 4)), m: 'Tu as utilisé les points situés en dehors de la zone.' }, { a: rep(ar(c / n)), m: 'C\'est une proportion. Pour une aire, il faut la multiplier par celle du rectangle.' }, { a: String(c), m: 'C\'est un nombre de points. Quelle part du rectangle représentent-ils ?' }, { a: String(S), m: 'C\'est l\'aire du rectangle entier. La zone n\'en occupe qu\'une partie.' }, { a: rep(ar(S * c / (n - c), 1)), m: 'Tu as comparé les points du dedans à ceux du dehors. On divise par le nombre **total** de points.' }]
});
},
() => {
const [p, q, u, v, N, dr, ch] = cherche(() => {
const p0 = rnd(1, 4), q0 = rnd(-3, 4, [0]), u0 = rnd(0, 4), v0 = rnd(1, 5), n = rnd(5, 9), d = Math.random() < 0.5, g = (x, y) => p0 * x + q0 * y;
const c = d ? [[`b, ${lin(p0, 'b', q0, 'a')}`, ([a, b]) => [b, g(b, a)]], [`b, ${lin(p0, 'a', q0, 'b')}`, ([a, b]) => [b, g(a, b)], 'co'], [`${lin(p0, 'b', q0, 'a')}, b`, ([a, b]) => [g(b, a), b], 'fi'], [`a, ${lin(p0, 'b', q0, 'a')}`, ([a, b]) => [a, g(b, a)], 'fx']]
: [[`${lin(p0, 'a', q0, 'b')}, a`, ([a, b]) => [g(a, b), a]], [`${lin(p0, 'b', q0, 'a')}, a`, ([a, b]) => [g(b, a), a], 'co'], [`a, ${lin(p0, 'a', q0, 'b')}`, ([a, b]) => [a, g(a, b)], 'fi'], [`${lin(p0, 'a', q0, 'b')}, b`, ([a, b]) => [g(a, b), b], 'fx']];
return [p0, q0, u0, v0, n, d, c];
}, ([a, b, x, y, n, d, c]) => a !== b && x !== y && new Set(c.map(([, f]) => { let e = d ? [x, y] : [y, x]; for (let i = 0; i < n; i++) e = f(e); return e[d ? 0 : 1]; })).size === 4);
const r2 = `${p === 1 ? '' : p}u_{n+1} ${q < 0 ? '-' : '+'} ${Math.abs(q) === 1 ? '' : Math.abs(q)}u_n`, w = p * v + q * u, [A, B] = dr ? [u, v] : [v, u], suiv = dr ? [v, w] : [w, v];
const M = { co: `Quelle variable contient $u_{n+1}$, et laquelle contient $u_n$ ? Compare avec les valeurs de départ de ${co('a')} et ${co('b')}.`, fi: `Une des deux variables garde toujours la même valeur, ou reçoit le mauvais terme. Après un tour, ${co('a')} et ${co('b')} doivent avoir avancé d'un rang.`, fx: `Une des deux variables ne change jamais. Après un tour, ${co('a')} et ${co('b')} doivent avoir avancé d'un rang.` };
return qcm({
title: 'Compléter une affectation simultanée', skill: 'Programmer une suite récurrente d\'ordre 2',
statement: `$u_0 = ${u}$, $u_1 = ${v}$ et, pour tout entier $n$ :${P2}$$u_{n+2} = ${r2}$$${P2}Ce programme doit afficher $u_{${N}}$.${P2}${py([`a, b = ${A}, ${B}`, `for k in range(${N}):`, '    a, b = .....', `print(${dr ? 'a' : 'b'})`])}${P2}Que faut-il écrire à la place des pointillés ?`,
bon: co(ch[0][0]), faux: ch.slice(1).map(([t, , m]) => [co(t), M[m]]),
hint1: `Au départ, quel terme de la suite contient ${co('a')} ? Et ${co('b')} ?`, hint2: `$u_2 = ${w}$. Après le premier tour, ${co('a')} doit valoir $${suiv[0]}$ et ${co('b')} doit valoir $${suiv[1]}$.`,
solution: `Au départ, ${co('a')} contient ${dr ? '$u_0$ et `b` contient $u_1$' : '$u_1$ et `b` contient $u_0$'}. À chaque tour, les deux variables avancent d'un rang.${P2}• ${dr ? co('a') : co('b')} reçoit l'ancien $u_{n+1}$, c'est-à-dire ${co(dr ? 'b' : 'a')}.\n• ${dr ? co('b') : co('a')} reçoit $${r2}$, c'est-à-dire ${co(dr ? lin(p, 'b', q, 'a') : lin(p, 'a', q, 'b'))}.${P2}On écrit donc ${co(`a, b = ${ch[0][0]}`)}. Contrôle : après un tour, le couple est $(${suiv[0]} ; ${suiv[1]})$, et $u_2 = ${w}$.`
});
}
],
3: [
() => {
const K = pick(['dicho', 'dicho', 'seuil', 'mini', 'compte']);
let but, L, bugs, autres, cadre = '';
if (K === 'dicho') {
const k = rnd(3, 60, [4, 9, 16, 25, 36, 49]), a = Math.floor(Math.sqrt(k)), e = pick(['0.1', '0.01', '0.001']);
but = `afficher un encadrement de $\\sqrt{${k}}$, d'amplitude au plus $${e.replace('.', '{,}')}$`;
L = [`a, b = ${a}, ${a + 1}`, `while b - a > ${e}:`, '    m = (a + b) / 2', `    if m ** 2 < ${k}:`, '        a = m', '    else:', '        b = m', 'print(a, b)'];
bugs = [[1, `while b - a < ${e}:`, 'Au départ, l\'amplitude est $1$ : la condition est fausse et la boucle ne commence pas.'], [2, '    m = a + b / 2', 'La division est prioritaire : sans parenthèses, `m` n\'est pas le milieu de l\'intervalle.'], [2, '    m = (b - a) / 2', '`(b - a) / 2` est la moitié de l\'amplitude, pas le milieu.'], [3, `    if m ** 2 > ${k}:`, `Si $m^2 > ${k}$, la racine est à gauche de $m$ : c'est \`b\` qu'il faudrait changer.`]];
autres = [[0, `a, b = ${a + 1}, ${a}`, 'Avec ces valeurs, `b - a` est négatif dès le départ.'], [1, `while a - b > ${e}:`, '`a - b` est négatif : la boucle ne commencerait pas.'], [3, `    if m < ${k}:`, `C'est le **carré** de \`m\` qu'il faut comparer à $${k}$.`], [2, '    m = (a - b) / 2', 'Essaie avec les valeurs de départ : ce nombre est-il entre `a` et `b` ?']];
} else if (K === 'seuil') {
const [ct, u, r, h, S, qui] = pick([['le nombre de mois nécessaires pour avoir au moins $S$ abonnés', rnd(3, 9) * 100, pick([1.05, 1.08, 1.1]), rnd(2, 8) * 10, pick([3000, 4000, 5000]), ['Une chaîne a', 'abonnés. Chaque mois']], ['le nombre d\'années nécessaires pour compter au moins $S$ oiseaux', rnd(8, 19) * 10, pick([1.1, 1.15, 1.2]), rnd(1, 4) * 5, pick([800, 1000, 1500]), ['Une colonie compte', 'oiseaux. Chaque année']]]);
cadre = `${qui[0]} $${u}$ ${qui[1]}, ce nombre augmente de $${Math.round(r * 100 - 100)}\\,\\%$, puis de $${h}$.${P2}`;
but = `afficher ${ct.replace('$S$', `$${nb(S)}$`)}`;
L = [`u = ${u}`, 'n = 0', `while u < ${S}:`, `    u = ${r} * u + ${h}`, '    n = n + 1', 'print(n)'];
bugs = [[1, 'n = 1', 'Le compteur commence à $1$ alors qu\'aucun tour n\'a été fait.'], [2, `while u > ${S}:`, 'Au départ, la condition est fausse : la boucle ne commence pas.'], [3, `    u = ${r} * n + ${h}`, 'Le terme suivant se calcule à partir de `u`, pas du compteur `n`.'], [5, 'print(u)', 'Ce programme affiche la dernière valeur de `u`, pas le nombre de tours.']];
autres = [[0, 'u = 0', 'Relis la situation : quelle est la quantité au départ ?'], [2, `while n < ${S}:`, 'La boucle doit s\'arrêter quand `u` atteint le seuil, pas le compteur.'], [4, '    n = n + u', 'Le compteur doit avancer de $1$ à chaque tour.'], [3, `    u = ${r} + u + ${h}`, 'Une augmentation en pourcentage se traduit par une multiplication.']];
} else if (K === 'mini') {
const M = Math.random() < 0.5, T0 = cherche(() => tire([...Array(15).keys()].map((k) => (M ? -k - 1 : k + 11)), 5), (l) => { const x = l.indexOf(M ? Math.max(...l) : Math.min(...l)); return x > 0 && x < 4; }), [s, z] = M ? ['>', '<'] : ['<', '>'];
but = `afficher ${M ? 'la plus haute de ces températures' : 'le plus petit de ces temps, en secondes'}`;
L = [`T = [${T0.join(', ')}]`, 'm = T[0]', 'for t in T:', `    if t ${s} m:`, '        m = t', 'print(m)'];
bugs = [[1, 'm = 0', `Toutes les valeurs sont ${M ? 'négatives : aucune ne dépasse' : 'positives : aucune n\'est inférieure à'} $0$, donc \`m\` ne change jamais.`], [3, `    if t ${z} m:`, `Ce test garde la ${M ? 'plus basse des températures' : 'plus grande des valeurs'}.`], [5, 'print(t)', '`t` est la dernière valeur lue dans la liste, pas celle qu\'on a gardée.'], [4, '        t = m', 'Cette affectation est à l\'envers : `m` ne change jamais.']];
autres = [[1, 'm = len(T)', '`len(T)` est un nombre d\'éléments, pas une valeur de la liste.'], [2, 'for t in range(5):', '`t` prendrait les valeurs $0$ à $4$, pas celles de la liste.'], [3, `    if t ${s} 0:`, 'On compare chaque valeur à la meilleure trouvée jusque-là, pas à $0$.'], [5, 'print(T)', 'On afficherait toute la liste.']];
} else {
const v = rnd(18, 24), T0 = cherche(() => tire([...Array(20).keys()].map((k) => k + 11), 6), (l) => { const c = l.filter((x) => x > v).length; return c >= 2 && c <= 4 && l[5] !== c; });
but = `afficher combien de ces températures dépassent $${v}$ degrés`;
L = [`T = [${T0.join(', ')}]`, 'c = 0', 'for t in T:', `    if t > ${v}:`, '        c = c + 1', 'print(c)'];
bugs = [[4, '        c = c + t', 'Cette ligne additionne les températures. Pour les compter, on ajoute $1$.'], [1, 'c = 1', 'Le compteur commence à $1$ alors qu\'aucune température n\'a été lue.'], [3, `    if c > ${v}:`, 'Le test porte sur le compteur, pas sur la température.'], [5, 'print(t)', '`t` est la dernière température lue, pas le compteur.']];
autres = [[1, 'c = len(T)', 'Avant de lire la liste, combien en a-t-on déjà compté ?'], [3, '    if t > c:', 'La température se compare au seuil donné, pas au compteur.'], [2, 'for t in range(6):', '`t` prendrait les valeurs $0$ à $5$, pas les températures.'], [4, '        c = t', 'Le compteur prendrait la valeur d\'une température.']];
}
const [i, mal, dit] = pick(bugs), D = L.map((l, j) => (j === i ? mal : l)), ch = (x, y) => `Remplacer ${co(x.trim())} par ${co(y.trim())}`;
const F = melange([...autres, ...bugs.filter(([j]) => j !== i)]).filter(([j, y]) => D[j] !== y && y !== L[i]);
return qcm({
title: 'Réparer un programme en changeant une ligne', skill: 'Trouver et corriger une erreur dans un programme',
statement: `${cadre}Ce programme doit ${but}.${P2}${py(D)}${P2}Il contient **une** erreur. Quel changement le corrige ?`,
bon: ch(mal, L[i]), faux: F.map(([j, y, w]) => [ch(D[j], y), w]),
hint1: 'Fais tourner le programme à la main sur les deux premiers tours. À quel endroit s\'écarte-t-il de son but ?', hint2: 'Contrôle dans l\'ordre : les valeurs de départ, la condition, le calcul, puis ce qui est affiché.',
solution: `La ligne fausse est ${co(mal.trim())}. ${dit}${P2}Programme corrigé :${P2}${py(L)}`
});
},
() => {
const { nom } = prenom(), [N, n] = cherche(() => { const x = pick([rnd(20, 99), rnd(100, 300), rnd(301, 900)]); return [x, Math.ceil(Math.log2(x) - 1e-9)]; }, ([x, m]) => x !== 2 ** m && Math.ceil(x / 2) !== m && x - 1 !== m);
const inv = Math.random() < 0.35, m = rnd(5, 10);
const [debut, une, plur, act, faire, max] = pick([
[(x) => `Une canalisation enterrée est formée de ${x} tronçons. L'un d'eux fuit. En ouvrant un regard entre deux tronçons, une technicienne sait si la fuite est avant ou après.`, 'tronçon', 'tronçons', 'regards', 'ouvrir', 'qu\'une canalisation peut avoir'],
[(x) => `Un logiciel a eu ${x} versions. Une erreur est apparue dans l'une d'elles et elle est restée dans toutes les suivantes. En essayant une version, on sait si l'erreur est déjà là.`, 'version', 'versions', 'essais', 'faire', 'qu\'un logiciel peut avoir'],
[(x) => `${nom} choisit en secret une page d'un livre de ${x} pages. À chaque question « la page est-elle après la page … ? », ${nom} répond par oui ou non.`, 'page', 'pages', 'questions', 'poser', 'que le livre peut avoir']]);
const base = { title: 'Une recherche par moitiés', skill: 'Compter les étapes d\'une recherche par dichotomie' }, strat = 'On coupe toujours la zone restante en deux parties aussi égales que possible.', cb = act === 'questions' ? 'Combien de questions' : act === 'essais' ? 'Combien d\'essais' : 'Combien de regards';
if (inv) {
return exo({ ...base, statement: `${debut('plusieurs')}${P2}${strat}${P2}Quel est le plus grand nombre de ${plur} ${max} pour que $${m}$ ${act} suffisent toujours ?`, answer: String(2 ** m),
hint1: `Avec une seule réponse, entre combien de ${plur} peut-on trancher ? Et avec deux ?`, hint2: `Chaque réponse en plus multiplie par $2$ le nombre de ${plur} possibles.`,
solution: `Chaque réponse partage la zone en deux. Avec une réponse, on tranche entre $2$ ${plur} ; avec deux réponses, entre $4$.${P2}Avec $${m}$ réponses, on tranche entre $2^{${m}} = ${2 ** m}$ ${plur} au plus. Au-delà, une des deux moitiés serait trop grande.`,
fautes: [{ a: String(2 * m), m: 'Tu as multiplié par $2$ une seule fois. Chaque réponse double le nombre de cas possibles.' }, { a: String(m * m), m: `Tu as calculé $${m}^2$. Chaque réponse double le nombre de cas : quelle puissance cela donne-t-il ?` }, { a: [String(2 ** (m - 1)), String(2 ** (m + 1))], m: 'Reprends avec une réponse, puis deux, puis trois, et continue la suite obtenue jusqu\'au bout.' }, { a: String(2 ** m - 1), m: 'Essaie avec une seule réponse : entre combien de cas peut-on trancher ?' }] });
}
return exo({ ...base, statement: `${debut(`$${N}$`)}${P2}${strat}${P2}${cb} faut-il ${faire}, au maximum, pour trouver ${une === 'tronçon' ? 'le tronçon qui fuit' : une === 'version' ? 'la première version fautive' : 'la page'} ?`, answer: String(n),
hint1: 'Combien reste-t-il de possibilités, au plus, après une réponse ? Et après deux ?', hint2: `On cherche le plus petit $n$ tel que $2^n \\ge ${N}$.`,
solution: `Chaque réponse divise par $2$, environ, le nombre de possibilités. $n$ réponses suffisent si $2^n \\ge ${N}$.${P2}Or $2^{${n - 1}} = ${2 ** (n - 1)} < ${N}$ et $2^{${n}} = ${2 ** n} \\ge ${N}$. Il faut donc au maximum $${n}$ ${act}.${P2}Avec le logarithme : $\\dfrac{\\ln(${N})}{\\ln(2)} \\approx ${nb(ar(Math.log2(N), 2))}$.`,
fautes: [{ a: String(n - 1), m: `Avec ce nombre de réponses, on ne tranche qu'entre $${2 ** (n - 1)}$ cas au plus.` }, { a: [String(Math.ceil(N / 2)), String(Math.floor(N / 2))], m: 'C\'est ce qui reste après une seule réponse. On recommence ensuite.' }, { a: [String(N - 1), String(N)], m: 'C\'est le nombre de vérifications une par une. Ici, chaque réponse élimine la moitié des cas.' }, { a: String(n + 1), m: 'Ce nombre suffit. Peut-on faire mieux ? Compare avec les puissances de $2$.' }] });
},
() => {
const quoi = pick([['l\'aire d\'un lac', 'km²'], ['une intégrale', ''], ['le nombre $\\pi$', '', 1.6], ['la probabilité de gagner à un jeu', '', 0.4]]), sig = quoi[2], k = pick(sig ? [2, 4, 5, 10] : [2, 3, 4, 5, 10]), k2 = k * k, n = pick(sig ? [100, 400, 1600, 2500] : [100, 200, 400, 500, 1000, 2000]), e2 = sig ? ar(sig / Math.sqrt(n) / k) : pick([1, 2, 3, 4, 5, 6]) * pick([0.001, 0.002]), e = ar(k * e2, 5), un = quoi[1] ? ` ${quoi[1]}` : '';
const base = { title: 'Rendre une simulation plus précise', skill: 'Utiliser la précision en un sur racine de n' }, debut = `Un programme estime ${quoi[0]} par la méthode de Monte-Carlo. L'écart habituel avec la valeur exacte est proportionnel à $\\dfrac{1}{\\sqrt{n}}$, où $n$ est le nombre de tirages.`;
if (Math.random() < 0.6) {
return exo({ ...base, statement: `${debut}${P2}Avec $${nb(n)}$ tirages, l'écart habituel est de $${nb(e)}$${un}. Combien de tirages faut-il pour un écart habituel de $${nb(e2)}$${un} ?`, answer: String(n * k2),
hint1: 'Par combien l\'écart doit-il être divisé ? Que doit alors devenir $\\sqrt{n}$ ?', hint2: `L'écart est divisé par $${k}$, donc $\\sqrt{n}$ est multiplié par $${k}$.`,
solution: `L'écart doit être divisé par $${nb(e)} \\div ${nb(e2)} = ${k}$. Donc $\\sqrt{n}$ doit être multiplié par $${k}$, et $n$ par $${k}^2 = ${k2}$.${P2}Il faut $${k2} \\times ${nb(n)} = ${nb(n * k2)}$ tirages.`,
fautes: [{ a: String(n * k), m: `Avec ce nombre de tirages, $\\sqrt{n}$ n'est pas multiplié par $${k}$. L'écart dépend de la **racine** de $n$.` }, { a: rep(n / k), m: 'Moins de tirages donneraient une estimation moins précise.' }, ...(k === 4 || k === 2 ? [] : [{ a: String(2 * k * n), m: 'Quand $\\sqrt{n}$ est multiplié par un nombre, $n$ est multiplié par le **carré** de ce nombre.' }])] });
}
const e1 = e, m = n * k2;
return exo({ ...base, statement: `${debut}${P2}Avec $${nb(n)}$ tirages, l'écart habituel est de $${nb(e1)}$${un}. Quel est l'écart habituel avec $${nb(m)}$ tirages ?`, answer: rep(e2),
hint1: 'Par combien le nombre de tirages est-il multiplié ? Et sa racine carrée ?', hint2: `$n$ est multiplié par $${k2}$. L'écart est divisé par la racine de ce nombre.`,
solution: `Le nombre de tirages est multiplié par $${nb(m)} \\div ${nb(n)} = ${k2}$. Donc $\\sqrt{n}$ est multiplié par $\\sqrt{${k2}} = ${k}$, et l'écart est divisé par $${k}$.${P2}L'écart habituel devient $${nb(e1)} \\div ${k} = ${nb(e2)}$${un}.`,
fautes: [{ a: rep(ar(e1 / k2, 8)), m: `Tu as divisé l'écart par $${k2}$. Il dépend de la **racine** du nombre de tirages.` }, { a: rep(e1), m: 'Avec plus de tirages, l\'écart habituel diminue.' }, { a: rep(ar(e1 * k, 8)), m: 'Tu as multiplié : avec plus de tirages, l\'estimation serait moins bonne ?' }] });
}
],
4: [
() => {
const t = pick(['entre', 'dessus', 'bande', 'anneau', 'anneau']), k = rnd(2, 5), k3 = k ** 3;
const prog = (x, y, cond, s, plus = []) => py(['c = 0', 'for i in range(n):', `    x = ${x} * random()`, `    y = ${y} * random()`, ...plus, `    if ${cond}:`, '        c = c + 1', `print(${s} * c / n)`]);
const base = { title: 'Quelle aire ce programme estime-t-il ?', skill: 'Relier une condition à un domaine du plan et à son aire' }, debut = `On exécute ce programme, avec une très grande valeur de ${co('n')}. ${HASARD}.`, fin = 'Autour de quelle valeur le nombre affiché fluctue-t-il ? Ne pas arrondir.';
if (t === 'anneau') {
const [r, R] = cherche(() => [rnd(1, 5), rnd(2, 6)], ([a, b]) => a < b && 2 * a !== b && (b * b - a * a) % 4 !== 0), D = R * R - r * r, pi = (n, d) => { const g = G.gcd(n, d); return `${n / g === 1 ? '' : n / g}π${d / g === 1 ? '' : `/${d / g}`}`; };
return exo({ ...base, statement: `${debut}${P2}${prog(R, R, `${r * r} <= d <= ${R * R}`, R * R, ['    d = x ** 2 + y ** 2'])}${P2}${fin}${P2}*Écrire la réponse avec π, par exemple 7π/9.*`, answer: pi(D, 4),
hint1: `${co('d')} est le carré de la distance entre le point $(x ; y)$ et l'origine. Où sont les points comptés ?`, hint2: `Les points comptés sont à une distance de l'origine comprise entre $${r}$ et $${R}$, avec $x \\ge 0$ et $y \\ge 0$.`,
solution: `${co('d')} est le carré de la distance à l'origine. Les points comptés sont donc entre deux quarts de cercle, de rayons $${r}$ et $${R}$.${P2}L'aire du carré est $${R * R}$ : le programme multiplie bien la fréquence par cette aire. Il estime donc l'aire du domaine :${P2}$$\\frac{\\pi \\times ${R}^2}{4} - \\frac{\\pi \\times ${r}^2}{4} = \\frac{${D}\\pi}{4}$$`,
fautes: [{ a: pi(R * R, 4), m: 'C\'est l\'aire du grand quart de disque. La condition a deux parties : que devient la partie centrale ?' }, { a: pi(D, 1), m: 'Tu as pris des disques entiers. Les coordonnées tirées sont toutes positives.' }, { a: pi((R - r) ** 2, 4), m: 'Tu as soustrait les rayons avant de les élever au carré. Calcule deux aires, puis leur différence.' }, { a: pi(D, 4 * R * R), m: 'C\'est la proportion de points comptés. Relis la dernière ligne.' }] });
}
const c3 = (n, d) => rep(n, d), rectangle = `Les points sont tirés dans un rectangle de largeur $${k}$ et de hauteur $${k * k}$, d'aire $${k3}$. Le programme multiplie la fréquence par cette aire : il estime l'aire du domaine où la condition est vraie.`;
const V = {
entre: [`x ** 2 <= y <= ${k} * x`, [k3, 6], `Ce domaine est entre la parabole d'équation $y = x^2$ et la droite d'équation $y = ${k}x$, pour $x$ dans $[0 ; ${k}]$ :`, `$$\\begin{aligned} \\int_0^{${k}} (${k}x - x^2)\\,\\mathrm{d}x &= \\left[\\frac{${k}x^2}{2} - \\frac{x^3}{3}\\right]_0^{${k}} \\\\ &= \\frac{${k3}}{2} - \\frac{${k3}}{3} = ${fr(k3, 6)} \\end{aligned}$$`,
[[c3(k3, 3), 'C\'est l\'aire sous la parabole. La condition demande que le point soit **au-dessus** de la parabole.'], [c3(k3, 2), 'C\'est l\'aire sous la droite. La condition a deux parties.'], [c3(1, 6), 'C\'est la proportion de points comptés. Relis la dernière ligne.']]],
dessus: ['y >= x ** 2', [2 * k3, 3], `Ce domaine est la partie du rectangle située au-dessus de la parabole d'équation $y = x^2$ :`, `$$\\begin{aligned} ${k3} - \\int_0^{${k}} x^2\\,\\mathrm{d}x &= ${k3} - \\left[\\frac{x^3}{3}\\right]_0^{${k}} \\\\ &= ${k3} - ${fr(k3, 3)} = ${fr(2 * k3, 3)} \\end{aligned}$$`,
[[c3(k3, 3), 'C\'est l\'aire sous la parabole. Relis le sens de l\'inégalité.'], [c3(2, 3), 'C\'est la proportion de points comptés. Relis la dernière ligne.']]],
bande: ['1 <= y <= x ** 2', [k3 - 3 * k + 2, 3], `Il faut $y \\ge 1$ et $y \\le x^2$. C'est possible seulement si $x^2 \\ge 1$, donc pour $x$ dans $[1 ; ${k}]$ :`, `$$\\begin{aligned} \\int_1^{${k}} (x^2 - 1)\\,\\mathrm{d}x &= \\left[\\frac{x^3}{3} - x\\right]_1^{${k}} \\\\ &= ${fr(k3 - 3 * k, 3)} - \\left(-\\frac{2}{3}\\right) = ${fr(k3 - 3 * k + 2, 3)} \\end{aligned}$$`,
[[c3(k3, 3), 'C\'est toute l\'aire sous la parabole. La condition demande aussi $y \\ge 1$.'], [c3(k3 - 3 * k, 3), 'As-tu intégré $x^2 - 1$ à partir de $0$ ? Pour quels $x$ le domaine existe-t-il ?'], [c3(k3 - 1, 3), 'As-tu intégré $x^2$ à partir de $1$ ? Il reste à retirer la partie où $y < 1$.']]]
}[t];
return exo({ ...base, statement: `${debut}${P2}${prog(k, k * k, V[0], k3)}${P2}${fin}${ENTFR}`, answer: rep(...V[1]),
hint1: 'Dessine le rectangle où tombent les points, puis le domaine où la condition est vraie.', hint2: `Le rectangle a pour aire $${k3}$, et le programme multiplie la fréquence par $${k3}$. Il reste à calculer l'aire du domaine avec une intégrale.`,
solution: `${rectangle}${P2}${V[2]}${P2}${V[3]}`, fautes: V[4].map(([a, m]) => ({ a, m })) });
},
() => {
const [A, B, t1, t2, E] = cherche(() => { const a = pick([10, 12, 15, 20, 25, 30, 40, 50]), b = rnd(2, 8), x = pick([0.05, 0.1, 0.15, 0.2]), y = ar(x + pick([0.2, 0.25, 0.3, 0.35, 0.4])); return [a, b, x, y, ar(a * x + b * (y - x))]; }, ([a, b, x, y, e]) => Math.abs(e * 10 - Math.round(e * 10)) < 1e-6 && e < a && !(a === 20 && b === 5) && ar(y - x) !== x && e !== ar(a * x + b * y));
const inv = Math.random() < 0.4, d = ar(t2 - t1), code = (g) => py(['def gain():', '    r = random()', `    if r < ${t1}:`, `        return ${g}`, `    if r < ${t2}:`, `        return ${B}`, '    return 0']);
const base = { title: 'Régler un jeu pour qu\'il soit équitable', skill: 'Lire une loi de probabilité dans un programme et calculer une espérance' }, debut = `Cette fonction simule le gain, en euros, d'une partie. ${HASARD}.`;
const pb = `On obtient ${co('r')} dans $[0 ; ${nb(t1)}[$ avec la probabilité $${nb(t1)}$. Le second test ne sert que si $r \\ge ${nb(t1)}$ : il est vrai sur $[${nb(t1)} ; ${nb(t2)}[$, avec la probabilité $${nb(t2)} - ${nb(t1)} = ${nb(d)}$.`;
if (!inv) {
return exo({ ...base, statement: `${debut}${P2}${code(A)}${P2}Quel doit être le prix d'une partie, en euros, pour que le jeu soit équitable ?`, answer: rep(E),
hint1: 'Avec quelle probabilité gagne-t-on chaque somme ? Le prix doit être égal au gain moyen.', hint2: `On gagne $${B}$ € quand ${co('r')} est dans $[${nb(t1)} ; ${nb(t2)}[$. Quelle est la longueur de cet intervalle ?`,
solution: `${pb}${P2}L'espérance du gain est $${A} \\times ${nb(t1)} + ${B} \\times ${nb(d)} = ${nb(E)}$.${P2}Le jeu est équitable si une partie coûte $${nb(E)}$ €.`,
fautes: [{ a: rep(ar(A * t1 + B * t2)), m: `As-tu pris $${nb(t2)}$ comme probabilité du second gain ? Ce test n'est fait que si le premier est faux.` }, { a: rep(ar(A * t1)), m: `As-tu oublié le gain de $${B}$ € ? Il compte aussi dans la moyenne.` }, { a: rep(ar(A * t1 + B * (1 - t1))), m: `As-tu supposé qu'on gagne toujours quelque chose ? Regarde la dernière ligne.` }, { a: rep(ar((A + B) / 3, 2)), m: 'Les trois gains n\'ont pas la même probabilité : lis-les dans les tests.' }, { a: rep(ar((A + B) / 2)), m: 'Ce n\'est pas la moyenne simple des deux gains : chacun a sa probabilité.' }] });
}
return exo({ ...base, statement: `${debut} Le gros lot a été effacé.${P2}${code('...')}${P2}Une partie coûte $${nb(E)}$ €. Quel doit être le gros lot, en euros, pour que le jeu soit équitable ?`, answer: String(A),
hint1: 'Note $x$ le gros lot. Écris le gain moyen en fonction de $x$.', hint2: `On gagne $${B}$ € quand ${co('r')} est dans $[${nb(t1)} ; ${nb(t2)}[$. Quelle est la longueur de cet intervalle ?`,
solution: `${pb}${P2}On note $x$ le gros lot. L'espérance du gain est $${nb(t1)}x + ${B} \\times ${nb(d)} = ${nb(t1)}x + ${nb(ar(B * d))}$.${P2}Le jeu est équitable si $${nb(t1)}x + ${nb(ar(B * d))} = ${nb(E)}$, soit $x = \\dfrac{${nb(ar(E - B * d))}}{${nb(t1)}} = ${A}$. Le gros lot doit être de $${A}$ €.`,
fautes: [{ a: rep(ar((E - B * t2) / t1, 2)), m: `As-tu pris $${nb(t2)}$ comme probabilité du gain de $${B}$ € ? Ce test n'est fait que si le premier est faux.` }, { a: rep(ar(E / t1, 2)), m: `As-tu oublié le gain de $${B}$ € ? Il compte aussi dans la moyenne.` }, { a: rep(ar(E - B * d)), m: 'C\'est la part du gros lot dans le gain moyen. Il reste à tenir compte de sa probabilité.' }] });
},
() => {
const [ct, A, B, x, y, n, lim, f] = cherche(() => {
const z = pick([0, 1, 2]), [a, b, u, v] = z === 0 ? [rnd(40, 90) * 100, rnd(20, 60) * 100, -rnd(1, 4), rnd(1, 4)] : z === 1 ? [rnd(80, 200) * 100, rnd(20, 90) * 100, rnd(1, 3), rnd(5, 9)] : [rnd(120, 400) * 10, rnd(40, 150) * 10, -rnd(2, 8), rnd(2, 6)];
const l = Math.log(a / b), w = l / Math.log((1 + v / 100) / (1 + u / 100)); return [z, a, b, u, v, Math.ceil(w), w, [Math.ceil(l / Math.log(1 + v / 100)), Math.floor((a - b) / (a * -u / 100 + b * v / 100)) + 1]];
}, ([, a, b, , , m, w]) => a > 1.15 * b && m >= 5 && m <= 40 && Math.abs(w - Math.round(w)) > 0.04);
const qa = ar(1 + x / 100), qb = ar(1 + y / 100), ev = (r) => `${r > 0 ? 'augmente' : 'diminue'} de $${Math.abs(r)}\\,\\%$`, duree = ct === 1 ? 'mois' : 'ans';
const t = [`Le village d'Aubrac compte $${nb(A)}$ habitants, et cette population ${ev(x)} par an. Le village de Belval compte $${nb(B)}$ habitants, et cette population ${ev(y)} par an.`, `Une première chaîne a $${nb(A)}$ abonnés, et ce nombre ${ev(x)} par mois. Une seconde chaîne a $${nb(B)}$ abonnés, et ce nombre ${ev(y)} par mois.`, `Dans une forêt, on compte $${nb(A)}$ épicéas, et ce nombre ${ev(x)} par an. On compte aussi $${nb(B)}$ chênes, et ce nombre ${ev(y)} par an.`][ct];
const au = (m) => [A * qa ** m, B * qb ** m].map((v) => nb(Math.round(v)));
return exo({
title: 'Quand l\'une rattrape l\'autre', skill: 'Prévoir le résultat d\'une boucle avec un logarithme',
statement: `${t}${P2}${py([`a, b = ${A}, ${B}`, 'n = 0', 'while b < a:', `    a = ${qa} * a`, `    b = ${qb} * b`, '    n = n + 1', 'print(n)'])}${P2}Quel nombre s'affiche ?`, answer: String(n),
hint1: `Écris ${co('a')} et ${co('b')} après $n$ tours. Quelle inégalité arrête la boucle ?`, hint2: `Regroupe les puissances : à partir de quel $n$ le nombre $\\left(\\dfrac{${nb(qb)}}{${nb(qa)}}\\right)^n$ dépasse-t-il $\\dfrac{${nb(A)}}{${nb(B)}}$ ?`,
solution: `Après $n$ tours, ${co('a')} vaut $${nb(A)} \\times ${nb(qa)}^n$ et ${co('b')} vaut $${nb(B)} \\times ${nb(qb)}^n$. La boucle s'arrête dès que $b \\ge a$ :${P2}$$\\left(\\frac{${nb(qb)}}{${nb(qa)}}\\right)^n \\ge \\frac{${nb(A)}}{${nb(B)}}$$${P2}La fonction $\\ln$ est strictement croissante et $\\ln\\left(\\dfrac{${nb(qb)}}{${nb(qa)}}\\right) > 0$, donc :${P2}$$n \\ge \\frac{\\ln\\left(\\frac{${nb(A)}}{${nb(B)}}\\right)}{\\ln\\left(\\frac{${nb(qb)}}{${nb(qa)}}\\right)} \\approx ${nb(ar(lim, 2))}$$${P2}Le programme affiche $${n}$.${P2}Contrôle : après $${n - 1}$ ${duree}, environ $${au(n - 1)[0]}$ et $${au(n - 1)[1]}$ ; après $${n}$ ${duree}, environ $${au(n)[0]}$ et $${au(n)[1]}$.`,
fautes: [...(f[0] !== n && f[0] !== n - 1 ? [{ a: String(f[0]), m: `C'est le résultat si ${co('a')} ne changeait pas. Or les deux quantités évoluent à chaque tour.` }] : []), { a: String(n - 1), m: `Après $${n - 1}$ tours, ${co('b')} vaut environ $${au(n - 1)[1]}$ et ${co('a')} environ $${au(n - 1)[0]}$. La boucle s'arrête-t-elle ?` }, ...(f[1] > 0 && f[1] < 1000 && f[1] !== n && f[1] !== n - 1 && f[1] !== n + 1 && f[1] !== f[0] ? [{ a: String(f[1]), m: 'As-tu ajouté chaque fois la même quantité ? Un pourcentage constant donne une suite géométrique.' }] : []), { a: String(n + 1), m: TROP.replace('ce rang', 'ce nombre de tours') }]
});
},
() => {
const v = pick(['ij', 'ij', 'ii', 'ne', 'ijk']), inv = v !== 'ijk' && Math.random() < 0.4, n = v === 'ijk' ? rnd(6, 15) : rnd(9, 40), f = { ij: (m) => m * (m - 1) / 2, ii: (m) => m * (m + 1) / 2, ne: (m) => m * (m - 1), ijk: (m) => m * (m - 1) * (m - 2) / 6 }, R = f[v](n);
const corps = { ij: [`for j in range(i + 1, ${inv ? 'n' : n}):`, '    c = c + 1'], ii: [`for j in range(i, ${inv ? 'n' : n}):`, '    c = c + 1'], ne: [`for j in range(${inv ? 'n' : n}):`, '    if i != j:', '        c = c + 1'], ijk: [`for j in range(i + 1, ${n}):`, `    for k in range(j + 1, ${n}):`, '        c = c + 1'] }[v];
const code = py(['c = 0', `for i in range(${inv ? 'n' : n}):`, ...corps.map((l) => `    ${l}`), 'print(c)']);
const dit = { ij: ['chaque paire $\\{i ; j\\}$ d\'indices différents, une seule fois (toujours avec $i < j$)', `\\binom{n}{2} = \\frac{n(n - 1)}{2}`], ii: ['les couples $(i ; j)$ avec $i \\le j$ : quand $i = 0$, il y a $n$ tours ; quand $i = 1$, il y en a $n - 1$, et ainsi de suite jusqu\'à $1$', `n + (n - 1) + \\dots + 1 = \\frac{n(n + 1)}{2}`], ne: ['les couples $(i ; j)$ avec $i \\neq j$ : $n$ choix pour $i$, puis $n - 1$ choix pour $j$', 'n(n - 1)'], ijk: ['chaque ensemble $\\{i ; j ; k\\}$ de trois indices différents, une seule fois (toujours avec $i < j < k$)', '\\binom{n}{3} = \\frac{n(n - 1)(n - 2)}{6}'] }[v];
const base = { title: 'Compter les tours de boucles imbriquées', skill: 'Relier des boucles imbriquées à un dénombrement', hint1: 'Remplace le nombre d\'indices par $3$, puis par $4$, et écris tous les cas comptés. Que compte ce programme ?', hint2: { ij: 'On compte les couples d\'indices avec $i < j$.', ii: 'On compte les couples d\'indices avec $i \\le j$ : le cas $i = j$ est compris.', ne: 'On compte les couples d\'indices avec $i \\neq j$ : $(1 ; 2)$ et $(2 ; 1)$ sont deux cas.', ijk: 'On compte les triplets d\'indices avec $i < j < k$.' }[v] };
if (inv) {
const faux = ['ij', 'ii', 'ne'].filter((w) => w !== v).map((w) => { let m = 1; while (f[w](m) < R) m++; return m; });
return exo({ ...base, statement: `Dans ce programme, ${co('n')} est un entier naturel choisi au départ.${P2}${code}${P2}Le programme affiche $${nb(R)}$. Que vaut ${co('n')} ?`, answer: String(n),
solution: `La variable ${co('c')} compte ${dit[0]}. Le programme affiche donc :${P2}$$${dit[1]}$$${P2}On résout ${v === 'ne' ? `$n(n - 1) = ${nb(R)}$` : `$n(n ${v === 'ij' ? '-' : '+'} 1) = 2 \\times ${nb(R)} = ${nb(2 * R)}$`} : ${v === 'ii' ? `$${n} \\times ${n + 1}$` : `$${n} \\times ${n - 1}$`} convient, donc $n = ${n}$.`,
fautes: [{ a: [String(Math.round(Math.sqrt(R))), ...faux.map(String)].filter((z) => z !== String(n) && z !== String(v === 'ii' ? n + 1 : n - 1)), m: 'Essaie ta formule avec $n = 3$ : fais tourner le programme à la main et compare.' }, { a: String(v === 'ii' ? n + 1 : n - 1), m: 'Remplace `n` par ce nombre et recompte les tours : obtiens-tu le nombre affiché ?' }] });
}
return exo({ ...base, statement: `Quel nombre ce programme affiche-t-il ?${P2}${code}`, answer: String(R),
solution: `La variable ${co('c')} compte ${dit[0]}. Avec $n$ indices, on obtient :${P2}$$${dit[1]}$$${P2}Avec $n = ${n}$, le programme affiche $${nb(R)}$.`,
fautes: v === 'ijk' ? [{ a: String(n ** 3), m: 'Les boucles intérieures ne recommencent pas à $0$ : elles font de moins en moins de tours.' }, { a: String(R * 6), m: 'Tu as compté chaque groupe de trois indices plusieurs fois. Ici, les indices sont toujours dans l\'ordre croissant.' }, { a: String(n * (n - 1) / 2), m: 'C\'est le nombre de tours avec deux boucles. Il y en a une troisième.' }]
: [{ a: String(n * n), m: v === 'ne' ? 'Certains tours ne changent pas le compteur : lesquels ?' : 'La boucle intérieure ne recommence pas à $0$ : elle fait de moins en moins de tours.' }, { a: ['ij', 'ii', 'ne'].filter((w) => w !== v).map((w) => String(f[w](n))), m: 'Essaie ta formule avec trois indices seulement : écris tous les cas comptés, et compare.' }, { a: String(2 * n), m: 'Les deux boucles sont imbriquées : pour chaque valeur de `i`, toute la boucle intérieure s\'exécute.' }] });
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TS4"] = "e7edd9";
