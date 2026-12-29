// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const NZ = (a, b) => U.randNonZero(a, b);
const pick = (arr) => U.randChoice(arr);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = String(exact);
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, t);
}
function Q(n, d) {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
n /= g; d /= g;
return { n, d, tex: U.frac(n, d), txt: d === 1 ? String(n) : `${n}/${d}` };
}
const add = (x, y) => Q(x.n * y.d + y.n * x.d, x.d * y.d);
const sub = (x, y) => Q(x.n * y.d - y.n * x.d, x.d * y.d);
const mul = (x, y) => Q(x.n * y.n, x.d * y.d);
const div = (x, y) => Q(x.n * y.d, x.d * y.n);
const $ = (x) => `$${x.tex}$`;
const wrong = (list, lo, hi) => list.map((x) => (Array.isArray(x) ? x : [x])).filter(([x]) => (lo === undefined || x.n / x.d > lo) && (hi === undefined || x.n / x.d < hi)).map(([x, m]) => (m ? [$(x), m] : $(x)));
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const bin = (n, k) => fact(n) / (fact(k) * fact(n - k));
const dix = (k) => (k === 0 ? '0' : k === 10 ? '1' : `0{,}${k}`);
const sum = (l) => l.reduce((x, y) => x + y, 0);
const DEDICATED = {
'agreg-23'(t, id) {
const fam = {
stationnaire() {
const a = R(1, 9), b = R(1, 6), c = R(1, 9 - b), d = R(1, 9), k = R(1, 3);
const w = [b * d, a * d, a * c], S = sum(w), v = Q(w[k - 1], S);
const P = [[10 - a, a, 0], [b, 10 - b - c, c], [0, d, 10 - d]].map((l) => l.map(dix));
const autre = (j) => [Q(w[j], S), r`C'est la proportion du temps passé dans l'état $${j + 1}$ : l'énoncé demande celle de l'état $${k}$.`];
return ask(id, t, 'Loi stationnaire à trois états', 'Déterminer une loi stationnaire',
r`Une chaîne de Markov sur $\{1, 2, 3\}$ a pour matrice de transition $P = ${mat(P)}$. Vers quelle valeur tend la proportion du temps passé dans l'état $${k}$ ?`,
$(v), wrong([[Q(1, 3), r`La loi uniforme est stationnaire seulement si la somme de chaque colonne de $P$ vaut $1$. Est-ce le cas ici ?`], autre(k % 3), autre((k + 1) % 3),
[Q([10 - a, 10 - b - c, 10 - d][k - 1], 10), r`C'est la probabilité de rester dans l'état $${k}$ en une étape : la proportion du temps dépend aussi des retours depuis les autres états.`],
[Q([10 - a + b, 10 + a - b - c + d, 10 + c - d][k - 1], 30), r`C'est la probabilité d'être dans l'état $${k}$ après une seule étape, en partant de la loi uniforme. L'énoncé demande une limite.`]], 0, 1),
r`La chaîne est irréductible sur un ensemble fini : quel théorème donne cette limite ?`,
r`Les flux s'équilibrent entre états voisins : $${dix(a)}\,\pi_1 = ${dix(b)}\,\pi_2$ et $${dix(c)}\,\pi_2 = ${dix(d)}\,\pi_3$.`,
r`La chaîne est irréductible et finie, donc récurrente positive ; par le théorème ergodique, la proportion cherchée tend presque sûrement vers $\pi_${k}$. L'équation $\pi P = \pi$ équivaut ici à $${dix(a)}\,\pi_1 = ${dix(b)}\,\pi_2$ et $${dix(c)}\,\pi_2 = ${dix(d)}\,\pi_3$, donc $\pi = \frac{1}{${S}}(${w.join(', ')})$ et $\pi_${k} = ${v.tex}$.`, v.txt);
},
ruine() {
const [x, y] = pick([[2, 1], [1, 2], [3, 1], [1, 3], [3, 2], [2, 3]]);
const N = R(3, x + y === 5 ? 5 : 6), a = R(1, N - 1);
const v = Q(y ** (N - a) * (x ** a - y ** a), x ** N - y ** N);
const rho = U.frac(x, y);
return ask(id, t, 'Atteindre un objectif avant la ruine', 'Utiliser un théorème d\'arrêt',
r`Un joueur possède $${a}$ jeton${a > 1 ? 's' : ''}. À chaque partie, indépendamment des autres, il gagne un jeton avec la probabilité $\frac{${y}}{${x + y}}$ et en perd un avec la probabilité $\frac{${x}}{${x + y}}$. Il s'arrête lorsqu'il possède $${N}$ jetons ou lorsqu'il n'en a plus. Quelle est la probabilité qu'il atteigne $${N}$ jetons ?`,
$(v), wrong([Q(a, N), Q(N - a, N), sub(Q(1, 1), v), Q(y, x + y), Q(y ** (N - a), (x + y) ** (N - a))], 0, 1),
r`Cherchez $\rho$ tel que $(\rho^{S_n})$ soit une martingale, où $S_n$ est la fortune après $n$ parties.`,
r`Avec $\rho = \frac{q}{p}$, le théorème d'arrêt donne $\mathbb{E}(\rho^{S_T}) = \rho^{${a}}$, et $S_T$ ne prend que deux valeurs.`,
r`Avec $\rho = \frac{q}{p} = ${rho}$, $(\rho^{S_n})$ est une martingale, bornée jusqu'à l'arrêt, et $T$ est fini presque sûrement. Donc $(1 - u) + u\rho^{${N}} = \rho^{${a}}$, d'où $u = \frac{1 - \rho^{${a}}}{1 - \rho^{${N}}} = ${v.tex}$.`, v.txt);
},
absorption() {
const p12 = R(1, 7), p11 = R(0, 9 - p12), p13 = 10 - p11 - p12;
const p21 = R(1, 5), p22 = R(0, 9 - p21), p23 = 10 - p21 - p22;
const k = R(1, 2);
const det = (10 - p11) * (10 - p22) - p12 * p21;
const h1 = Q(10 * (10 - p22 + p12), det), h2 = Q(10 * (10 - p11 + p21), det);
const v = k === 1 ? h1 : h2, o = k === 1 ? h2 : h1;
const P = [[p11, p12, p13], [p21, p22, p23], [0, 0, 10]].map((l) => l.map(dix));
return ask(id, t, 'Temps moyen avant absorption', 'Conditionner par la première étape',
r`Une chaîne de Markov sur $\{1, 2, 3\}$ a pour matrice de transition $P = ${mat(P)}$. Quel est le temps moyen d'atteinte de l'état $3$ en partant de l'état $${k}$ ?`,
$(v), wrong([o, k === 1 ? Q(10, p13) : Q(10, p23), add(v, Q(1, 1)), Q(10, 10 - (k === 1 ? p11 : p22))], 0),
r`Notez $h_1$ et $h_2$ les temps moyens cherchés, et conditionnez par la première transition.`,
r`On obtient $h_1 = 1 + ${dix(p11)}\,h_1 + ${dix(p12)}\,h_2$ ; écrivez l'équation analogue pour $h_2$ et résolvez.`,
r`En conditionnant par la première étape, $h_1 = 1 + ${dix(p11)}\,h_1 + ${dix(p12)}\,h_2$ et $h_2 = 1 + ${dix(p21)}\,h_1 + ${dix(p22)}\,h_2$ (ces espérances sont finies, car l'état $3$ est accessible depuis $1$ et $2$ et l'espace est fini). La résolution donne $h_1 = ${h1.tex}$ et $h_2 = ${h2.tex}$. La réponse est $${v.tex}$.`, v.txt);
},
khi2() {
const [w, tex] = pick([
[[1, 2, 1], [r`\frac{1}{4}`, r`\frac{1}{2}`, r`\frac{1}{4}`]],
[[1, 1, 1], [r`\frac{1}{3}`, r`\frac{1}{3}`, r`\frac{1}{3}`]],
[[3, 2, 1], [r`\frac{1}{2}`, r`\frac{1}{3}`, r`\frac{1}{6}`]],
[[1, 1, 1, 1], [r`\frac{1}{4}`, r`\frac{1}{4}`, r`\frac{1}{4}`, r`\frac{1}{4}`]],
[[9, 3, 3, 1], [r`\frac{9}{16}`, r`\frac{3}{16}`, r`\frac{3}{16}`, r`\frac{1}{16}`]]
]);
const u = R(10, 25), e = w.map((x) => x * u), n = sum(e);
const dv = w.slice(1).map(() => NZ(-6, 6));
dv.push(-sum(dv));
const o = e.map((x, i) => x + dv[i]);
if (Math.min(...o) < 1) return fam.khi2();
const v = dv.reduce((s, x, i) => add(s, Q(x * x, e[i])), Q(0, 1));
return ask(id, t, 'Statistique du khi-deux d\'ajustement', 'Calculer une statistique de test',
r`Une hypothèse $H_0$ attribue à $${w.length}$ catégories les probabilités $${tex.join('$, $')}$. Sur $${n}$ observations indépendantes, on relève les effectifs $${o.join('$, $')}$. Combien vaut la statistique du $\chi^2$ d'ajustement ?`,
$(v), wrong([dv.reduce((s, x, i) => add(s, Q(x * x, o[i])), Q(0, 1)), Q(sum(dv.map((x) => x * x)), n), Q(sum(dv.map(Math.abs)), u), Q(w.length - 1, 1)], 0),
r`Calculez les effectifs théoriques sous $H_0$.`,
r`Effectifs théoriques : $${e.join('$, $')}$. Divisez chaque écart au carré par l'effectif **théorique**.`,
r`Effectifs théoriques : $${e.join('$, $')}$, d'écarts $${dv.join('$, $')}$ avec les effectifs observés. La statistique vaut $${dv.map((x, i) => r`\frac{${x * x}}{${e[i]}}`).join(' + ')} = ${v.tex}$. On la compare aux quantiles de $\chi^2(${w.length - 1})$.`, v.txt);
},
gaussien() {
const s = R(1, 9), c = NZ(-6, 6), t2 = Math.floor((c * c) / s) + R(1, 5);
const m1 = R(-3, 3), m2 = R(-3, 3), x = m1 + NZ(-4, 4), esp = Math.random() < 0.6;
const E = add(Q(m2, 1), Q(c * (x - m1), s)), V = Q(s * t2 - c * c, s), v = esp ? E : V;
return ask(id, t, 'Conditionnement dans un couple gaussien', 'Utiliser un vecteur gaussien',
r`$(X, Y)$ est un couple gaussien d'espérance $(${m1} ; ${m2})$ et de matrice de covariance $${mat([[s, c], [c, t2]])}$. Quelle est ${esp ? 'l\'espérance' : 'la variance'} de $Y$ sachant $X = ${x}$ ?`,
$(v), esp ? [[`$${m2}$`, r`C'est l'espérance de $Y$ sans tenir compte de $X$. Or la covariance de $X$ et $Y$ n'est pas nulle.`], [$(V), r`C'est la variance de $Y$ sachant $X = ${x}$ : l'énoncé demande l'espérance.`],
[$(add(Q(m2, 1), Q(c * x, s))), r`Il faut multiplier par l'écart entre $${x}$ et l'espérance de $X$, et non par $${x}$.`], [$(add(Q(m2, 1), Q(c * (x - m1), t2))), r`Vous avez divisé la covariance par la variance de $Y$ : c'est $X$ qui est connue.`]]
: [[`$${t2}$`, r`C'est la variance de $Y$ sans tenir compte de $X$. Or connaître $X$ réduit l'incertitude sur $Y$.`], [$(E), r`C'est l'espérance de $Y$ sachant $X = ${x}$ : l'énoncé demande la variance.`],
[$(Q(c * c, s)), r`C'est la part de la variance de $Y$ expliquée par $X$. Que reste-t-il quand $X$ est connue ?`], [$(Q(s * t2 - c * c, t2)), r`C'est la variance de $X$ sachant $Y$ : les rôles des deux variables sont échangés.`]],
r`Cherchez un réel $a$ tel que $Y - aX$ soit non corrélée à $X$.`,
r`Dans un vecteur gaussien, la non-corrélation entraîne l'indépendance. Ici $a = \frac{\operatorname{Cov}(X, Y)}{\operatorname{Var}(X)}$.`,
r`Avec $a = ${U.frac(c, s)}$, $W = Y - aX$ est non corrélée à $X$, donc indépendante de $X$ puisque le couple $(X, W)$ est gaussien. ${esp
              ? r`Sachant $X = ${x}$, l'espérance de $Y$ est $\mathbb{E}(Y) + a(${x} - \mathbb{E}(X)) = ${m2} ${c * (x - m1) < 0 ? '-' : '+'} ${U.frac(Math.abs(c * (x - m1)), s)} = ${v.tex}$.`
              : r`Sachant $X = ${x}$, la variance de $Y$ est celle de $W$ : $\operatorname{Var}(Y) - \frac{\operatorname{Cov}(X, Y)^2}{\operatorname{Var}(X)} = ${t2} - \frac{${c * c}}{${s}} = ${v.tex}$. Elle ne dépend pas de la valeur de $X$.`}`, v.txt);
},
poisson() {
const T = R(2, 6), s = R(1, T - 1), n = R(2, 5), k = R(1, n);
const v = Q(bin(n, k) * s ** k * (T - s) ** (n - k), T ** n);
return ask(id, t, 'Arrivées dans une partie de l\'intervalle', 'Utiliser un processus de Poisson',
r`Des clients arrivent selon un processus de Poisson. On sait qu'il en est arrivé exactement $${n}$ pendant les $${T}$ premières heures. Quelle est la probabilité que $${k}$ exactement d'entre eux soi${k > 1 ? 'en' : ''}t arrivé${k > 1 ? 's' : ''} pendant ${s > 1 ? `les $${s}$ premières heures` : 'la première heure'} ?`,
$(v), wrong([[Q(s ** k * (T - s) ** (n - k), T ** n), r`Vous avez fixé quels clients arrivent dans la première partie. De combien de façons peut-on les choisir ?`], [Q(1, n + 1), r`Les $${n + 1}$ nombres possibles de clients dans la première partie ne sont pas équiprobables.`],
[Q(s, T), r`C'est la probabilité qu'un client donné arrive dans cette partie de l'intervalle. Il faut tenir compte des $${n}$ clients.`],
[Q(bin(n, k) * (T - s) ** k * s ** (n - k), T ** n), r`Vous avez échangé les deux parties de l'intervalle : quelle est la probabilité qu'un client donné arrive dans la première ?`],
[Q(T ** n - (T - s) ** n, T ** n), r`C'est la probabilité qu'au moins un client arrive dans cette partie de l'intervalle, et non un nombre fixé.`]], 0, 1),
r`L'intensité du processus n'est pas donnée : disparaît-elle du résultat ?`,
r`Sachant $N_{${T}} = ${n}$, les instants d'arrivée se comportent comme $${n}$ points uniformes indépendants.`,
r`Sachant $N_{${T}} = ${n}$, $N_{${s}}$ suit la loi $\mathcal{B}\big(${n}, ${U.frac(s, T)}\big)$, quelle que soit l'intensité. La probabilité est $\binom{${n}}{${k}}\big(${U.frac(s, T)}\big)^{${k}}\big(${U.frac(T - s, T)}\big)^{${n - k}} = ${v.tex}$.`, v.txt);
},
rejet() {
const a = R(1, 4), b = R(1, a === 4 ? 2 : 3), m = pick([1, 2, 3, 4, 5, 10]);
const c = Q((fact(a + b + 1) / (fact(a) * fact(b))) * a ** a * b ** b, (a + b) ** (a + b));
const v = mul(c, Q(m, 1)), C = fact(a + b + 1) / (fact(a) * fact(b));
const f = `${C}${a === 1 ? 'x' : `x^{${a}}`}${b === 1 ? '(1 - x)' : `(1 - x)^{${b}}`}`;
return ask(id, t, 'Nombre moyen d\'essais par rejet', 'Simuler une variable aléatoire',
r`On simule la densité $f(x) = ${f}$ sur $[0 ; 1]$ par la méthode du rejet, à partir de la loi uniforme sur $[0 ; 1]$ et avec la plus petite constante possible. Combien d'essais faut-il en moyenne pour obtenir ${m === 1 ? 'une valeur' : `$${m}$ valeurs`} ?`,
$(v), wrong([div(Q(m, 1), c), Q(C * m, 1), Q(C * m, 2 ** (a + b)), add(v, Q(m, 1))].filter((x) => x.n / x.d > m || x.d === 1), 0),
r`La constante optimale est le maximum de $f$ sur $[0 ; 1]$ : où est-il atteint ?`,
r`$f$ est maximale en $\frac{${a}}{${a + b}}$. Chaque essai est accepté avec la probabilité $\frac{1}{c}$.`,
r`$f$ est maximale en $x = ${U.frac(a, a + b)}$ et $c = \max f = ${c.tex}$. Le nombre d'essais pour une valeur suit la loi géométrique de paramètre $\frac{1}{c}$, d'espérance $c$. Pour ${m === 1 ? 'une valeur' : `$${m}$ valeurs`}, il faut en moyenne $${v.tex}$ essais.`, v.txt);
},
censure() {
const tau = pick([10, 12, 15, 20, 24, 30]), d = R(2, 5), reste = R(2, 6), n = d + reste;
const y = [];
for (let i = 0; i < d; i++) y.push(R(1, tau - 1));
const W = sum(y) + reste * tau, v = Q(W, d);
return ask(id, t, 'Vraisemblance de durées censurées', 'Maximiser une vraisemblance',
r`On teste $${n}$ composants identiques, de durées de vie indépendantes de loi exponentielle, pendant $${tau}$ jours. Seuls $${d}$ tombent en panne, aux instants $${y.join('$, $')}$ ; les $${reste}$ autres fonctionnent encore à la fin de l'essai. Quelle est l'estimation, par maximum de vraisemblance, de la durée de vie **moyenne** ?`,
$(v), wrong([Q(sum(y), d), Q(W, n), Q(d, W), Q(sum(y) + tau, d + 1)], 0),
r`Un composant encore en marche contribue à la vraisemblance par $\mathbb{P}(X > ${tau})$, et non par une densité.`,
r`En notant $\lambda$ le paramètre et $W$ la durée totale de fonctionnement observée, la vraisemblance est $\lambda^{${d}}e^{-\lambda W}$.`,
r`Durée totale observée : $W = ${y.join(' + ')} + ${reste} \times ${tau} = ${W}$. La vraisemblance $\lambda^{${d}}e^{-${W}\lambda}$ est maximale en $\hat\lambda = ${U.frac(d, W)}$. La durée de vie moyenne $\frac{1}{\lambda}$ est donc estimée par $${v.tex}$ jours.`, v.txt);
}
};
const byTier = {
1: ['stationnaire', 'khi2', 'rejet'],
2: ['stationnaire', 'ruine', 'khi2', 'poisson'],
3: ['ruine', 'absorption', 'gaussien', 'censure'],
4: ['absorption', 'gaussien', 'poisson', 'censure']
};
return fam[pick(byTier[t])]();
}
};
const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-23': []
};
const EXTERNE = new Set([
'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
]);
const SKIPPED = {};
const VOUS_SURS = {
fais: 'faites', refais: 'refaites', écris: 'écrivez', réécris: 'réécrivez', décris: 'décrivez', résous: 'résolvez', construis: 'construisez',
reconnais: 'reconnaissez', soustrais: 'soustrayez', choisis: 'choisissez', descends: 'descendez', déduis: 'déduisez', réduis: 'réduisez',
prends: 'prenez', mets: 'mettez', lis: 'lisez', retiens: 'retenez', dois: 'devez', peux: 'pouvez', obtiens: 'obtenez', tu: 'vous',
reprends: 'reprenez', relis: 'relisez', pars: 'partez', comprends: 'comprenez', vois: 'voyez', sais: 'savez', viens: 'venez', perds: 'perdez', remets: 'remettez', as: 'avez',
ta: 'votre', ton: 'votre', tes: 'vos', toi: 'vous'
};
const VOUS_VERBES = Object.assign({
essaie: 'essayez', complète: 'complétez', intègre: 'intégrez', procède: 'procédez', considère: 'considérez', sépare: 'séparez', repère: 'repérez'
}, ...('calcule cherche commence développe utilise remplace décompose pose compte factorise divise multiplie identifie passe compare annule isole diagonalise '
+ 'étudie majore minore applique compose pense note exploite vérifie change élimine ajoute reporte trigonalise dérive additionne dresse teste regroupe '
+ 'détermine traite regarde contrôle montre relie recommence oublie trouve simplifie recalcule recopie place garde évalue dessine trace résume rappelle distingue raisonne normalise').split(' ').map((v) => ({ [v]: `${v}z` })));
const SUJETS = new Set('on il elle ils elles qui je nous vous ce cela ça'.split(' '));
function vouvoyer(text) {
const kept = [];
const s = String(text).replace(/-tu(?!\p{L})/gu, '-vous').replace(/(^|[^\p{L}])(as|es|\p{L}+es)-vous/giu, (m, a, v) => `${a}${/^as$/i.test(v) ? (v[0] === 'A' ? 'Avez' : 'avez') : /^es$/i.test(v) ? 'êtes' : v.replace(/es$/, 'ez')}-vous`)
.replace(/(^|[^\p{L}])(tu (?:(?:ne|le|la|les|l'|n'|y|en) ?)*)(\p{L}+)es(?!\p{L})/giu, '$1$2$3ez').replace(/```[\s\S]*?```|`[^`\n]+`|\$\$[\s\S]+?\$\$|\$[^$]+?\$|<[^>]+>/g, (m) => `\uE000${kept.push(m) - 1}\uE001`);
let start = true, link = 0, imperative = false, subject = false;
const out = s.replace(/[\p{L}]+|\uE000\d+\uE001|[^\p{L}\uE000]+/gu, (tok) => {
if (!/^\p{L}/u.test(tok)) {
if (/[.!?:;\n•]/.test(tok)) { start = true; link = 0; imperative = false; subject = false; }
else if (tok[0] === '\uE000') { start = false; link = 0; }
else if (/[,(]/.test(tok)) link = 2;
return tok;
}
const w = tok.toLowerCase();
const v = VOUS_SURS[w] || ((start || (!subject && (link === 2 || (link && imperative)))) && VOUS_VERBES[w]);
if (v) { imperative = true; subject = false; start = false; link = 0; return tok[0] === w[0] ? v : v[0].toUpperCase() + v.slice(1); }
if (SUJETS.has(w)) subject = true;
link = w === 'puis' ? 2 : /^(et|ou|mais|ensuite|enfin)$/.test(w) ? link || 1 : w === 'n' ? link : 0;
start = false;
return tok;
});
return out.replace(/(^|[^\p{L}])te ramener/gu, '$1vous ramener').replace(/\uE000(\d+)\uE001/g, (m, i) => kept[+i]);
}
const NOTATIONS = {};
function licence(chapterId, sources, t) {
const skipped = SKIPPED[chapterId] || [];
let q = null;
for (let i = 0; i < 20 && !q; i++) {
q = window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
if (q && skipped.includes(q.title)) q = null;
}
if (!q) return null;
const notation = NOTATIONS[chapterId];
if (notation) {
const conv = (x) => (typeof x === 'string' ? x.replace(/\$[^$]+\$/g, notation) : Array.isArray(x) ? x.map(conv) : x);
['statement', 'hint1', 'hint2', 'solution', 'answer', 'options', 'explanations'].forEach((k) => { if (q[k]) q[k] = conv(q[k]); });
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: conv(x.a), m: conv(x.m) }));
}
['statement', 'hint1', 'hint2', 'solution'].forEach((k) => {
if (typeof q[k] !== 'string') return;
q[k] = vouvoyer(q[k]);
if (chapterId === 'agreg-08') {
q[k] = q[k].replace(/\\,\{\}\^\{t\}\s*u/g, '\\,u^{\\mathsf T}').replace(/(signature[^.]{0,20}\(\d), (\d\))/gi, '$1 ; $2');
}
});
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, m: vouvoyer(x.m) }));
return q;
}
const STATIC_SHARE = { 1: 0.35, 2: 0.35, 3: 0.45, 4: 0.6 };
const DEDICATED_SHARE = 0.7;
const api = {
AGREG_SOURCES: Object.assign({}, window.MathsGenerators.AGREG_SOURCES, SOURCES),
_agregGenerate(chapterId, tier) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
const ded = (window.MathsGenerators.AGREG_DEDICATED || {})[chapterId];
const sources = t <= 3 && window.MathsAdvancedGenerators ? SOURCES[chapterId] || [] : [];
if (!ded && !sources.length) return null;
if (Math.random() < STATIC_SHARE[t]) return null;
const useDed = ded && (!sources.length || Math.random() < DEDICATED_SHARE);
let q = null;
try {
q = useDed ? ded(t, chapterId) : licence(chapterId, sources, t);
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
if (EXTERNE.has(q.title)) q.statement = `(Programme de l'externe.) ${q.statement}`;
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${useDed ? 'ded' : 'lic'}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach((id) => {
api['generate' + id] = function (tier) {
return api._agregGenerate(id, tier);
};
});
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["agreg-23"] = "a050aa";
