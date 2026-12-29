// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL1.js, js/complementsL1b.js, js/complementsL1c.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_L23_mcq(ch, tier, title, skill, st, ans, distr, h1, h2, sol, exact, instr) {
const q = this.makeMcq(ch, tier, title, skill, st, ans, distr, h1, h2, sol);
if (exact !== undefined && exact !== null) q.exactAnswer = exact;
if (instr) q.exactInstruction = instr;
return q;
},
generateL1_PRF(tier) {
if (Math.random() < 0.3) return null;
const fams = {
1: [this._L1PRF_contraposee, this._L1PRF_negation, this._L1PRF_hypTVI, ...Array(5).fill(this._L1PRF_contreEx), ...Array(5).fill(this._L1PRF_restesPuiss)],
2: [this._L1PRF_recDiv, this._L1PRF_recSomme, this._L1PRF_irrat, this._L1PRF_hypRolle, ...Array(5).fill(this._L1PRF_rangInit), ...Array(4).fill(this._L1PRF_tiroirs)],
3: [this._L1PRF_sophDiv, this._L1PRF_sophRacine, this._L1PRF_sophLimite, this._L1PRF_recSansInit, this._L1PRF_parite, this._L1PRF_parite, this._L1PRF_parite, this._L1PRF_analyseAffine, this._L1PRF_analyseAffine],
4: [this._L1PRF_epsilon, this._L1PRF_gauss, this._L1PRF_bornes, this._L1PRF_log, this._L1PRF_epsRang, this._L1PRF_epsRang, this._L1PRF_epsRang, this._L1PRF_cauchySchwarz, this._L1PRF_cauchySchwarz]
}[tier] || [this._L1PRF_contraposee];
return this.randChoice(fams).call(this);
},
_L1PRF_restesPuiss() {
const k = this.randInt(3, 12), e = this.randChoice([2, 3]);
const res = [];
for (let r = 0; r < k; r++) res.push((r ** e) % k);
const set = [...new Set(res)].sort((x, y) => x - y);
const wr = [...new Set([k, set.length + 1, set.length - 1, set.length + 2, Math.ceil(k / 2)])].filter((x) => x !== set.length && x >= 1).slice(0, 3);
return this._L23_mcq('L1-PRF', 1, 'Disjonction de cas : restes d\'une puissance', 'Raisonner par disjonction de cas',
`Lorsque $n$ parcourt $\\mathbb{Z}$, on considère le reste de la division euclidienne de $n^${e}$ par $${k}$.\n**Combien de valeurs distinctes ce reste peut-il prendre ?**`,
`$${set.length}$`, wr.map((x) => `$${x}$`),
`Fais une disjonction de cas selon le reste $r \\in \\{0, 1, \\dots, ${k - 1}\\}$ de $n$ modulo $${k}$ : $n^${e}$ a le même reste que $r^${e}$.`,
`Pour $r = 0$, $1$ et $2$, les restes de $r^${e}$ modulo $${k}$ sont $${res[0]}$, $${res[1]}$ et $${res[2]}$ ; continue jusqu'à $r = ${k - 1}$.`,
`Pour $r = 0, 1, \\dots, ${k - 1}$, les restes de $r^${e}$ modulo $${k}$ sont successivement $${res.join(', ')}$. L'ensemble des restes possibles est donc $\\{${set.join(', ')}\\}$, qui compte $${set.length}$ éléments.`,
String(set.length), 'Saisir un nombre entier.');
},
_L1PRF_tiroirs() {
const k = this.randInt(3, 12), m = this.randInt(2, 4), N = k * (m - 1) + 1;
const wr = [...new Set([N - 1, k * m, k * m + 1, k + m])].filter((x) => x !== N).slice(0, 3);
return this._L23_mcq('L1-PRF', 2, 'Principe des tiroirs', 'Appliquer le principe des tiroirs',
`**Quel est le plus petit entier $N$ tel que, parmi $N$ entiers quelconques, on soit toujours certain d'en trouver au moins $${m}$ ayant le même reste dans la division euclidienne par $${k}$ ?**`,
`$N = ${N}$`, wr.map((x) => `$N = ${x}$`),
'Applique le principe des tiroirs : si l\'on range strictement plus de $p(m - 1)$ objets dans $p$ tiroirs, l\'un des tiroirs en contient au moins $m$.',
`Les tiroirs sont les $${k}$ restes possibles. Cherche d'abord combien d'entiers tu peux choisir sans en avoir $${m}$ dans un même tiroir.`,
`En prenant $${m - 1}$ entier${m > 2 ? 's' : ''} de chaque reste, on choisit $${k} \\times ${m - 1} = ${N - 1}$ entiers sans en avoir $${m}$ de même reste : $N = ${N - 1}$ ne suffit pas. Avec $${N}$ entiers répartis dans $${k}$ tiroirs, l'un d'eux en contient au moins $${m}$. Donc $N = ${N}$.`,
String(N), 'Saisir un nombre entier.');
},
_L1PRF_analyseAffine() {
const t = this.randChoice([1, 2, 3, -2, -3]), s = this.randInt(1, 3), p = this.randNonZero(-4, 4), q = this.randInt(-5, 5);
const A = (1 + t) * p, B = p * s + (1 + t) * q;
const tf = `${t < 0 ? '-' : '+'} ${Math.abs(t) === 1 ? '' : Math.abs(t)}f(x)`;
const cp = (x, y) => `$(${x} ; ${y})$`;
const wr = [...new Set([cp(-p, q), cp(p, q + 1), cp(p, -q), cp(q, p), cp(p, q - 1)])].filter((s) => s !== cp(p, q)).slice(0, 3);
return this._L23_mcq('L1-PRF', 3, 'Analyse-synthèse : équation fonctionnelle affine', 'Raisonner par analyse-synthèse',
`On cherche les fonctions affines $f : x \\mapsto px + q$ telles que, pour tout réel $x$, $f(x + ${s}) ${tf} = ${this.poly([[A, 'x'], [B, '']])}$. On montre par analyse-synthèse qu'il en existe exactement une.\n**Déterminer $(p ; q)$.**`,
cp(p, q), wr,
'Analyse : suppose $f(x) = px + q$, remplace dans l\'équation et identifie les coefficients des deux polynômes. Synthèse : vérifie que la fonction obtenue convient.',
`En remplaçant, le membre de gauche vaut $${this.coefStr(1 + t, 'p')}\\,x + ${this.poly([[s, 'p'], [1 + t, 'q']])}$ ; identifie-le à $${this.poly([[A, 'x'], [B, '']])}$.`,
`Analyse : $${this.coefStr(1 + t, 'p')} = ${A}$ donne $p = ${p}$, puis $${this.poly([[s, 'p'], [1 + t, 'q']])} = ${B}$ donne $q = ${q}$. Synthèse : $f(x) = ${this.poly([[p, 'x'], [q, '']])}$ vérifie bien l'équation. Donc $(p ; q) = (${p} ; ${q})$.`,
`(${p};${q})`, 'Saisir le couple (p;q), par exemple (2;-1).');
},
_L1PRF_cauchySchwarz() {
const [a0, b0, c] = this.randChoice([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]);
const a = this.randChoice([1, -1]) * a0, b = this.randChoice([1, -1]) * b0, r = this.randInt(1, 4);
const cf = (x, y) => `$\\left(${this.frac(x, c)} ; ${this.frac(y, c)}\\right)$`;
const wr = [cf(-r * a, -r * b), cf(r * b, r * a), cf(r * a, -r * b)];
return this._L23_mcq('L1-PRF', 4, 'Inégalité de Cauchy-Schwarz : cas d\'égalité', 'Exploiter le cas d\'égalité de Cauchy-Schwarz',
`Pour $(x, y)$ réels tels que $x^2 + y^2 = ${r * r}$, l'inégalité de Cauchy-Schwarz montre que $${this.poly([[a, 'x'], [b, 'y']])} \\leq ${r * c}$.\n**Déterminer l'unique couple $(x ; y)$ pour lequel l'égalité est atteinte.**`,
cf(r * a, r * b), wr,
'Dans l\'inégalité $|ax + by| \\leq \\sqrt{a^2 + b^2}\\,\\sqrt{x^2 + y^2}$, il y a égalité avec $ax + by \\geq 0$ si et seulement si $(x, y) = \\lambda (a, b)$ avec $\\lambda \\geq 0$.',
`Cherche $(x, y) = \\lambda (${a}, ${b})$ avec $\\lambda > 0$ ; la contrainte donne $\\lambda^2 \\times ${c * c} = ${r * r}$.`,
`$\\sqrt{${a * a} + ${b * b}} = ${c}$ et $\\sqrt{x^2 + y^2} = ${r}$. L'égalité impose $(x, y) = \\lambda (${a}, ${b})$ avec $\\lambda = ${this.frac(r, c)}$, soit $(x ; y) = (${this.frac(r * a, c)} ; ${this.frac(r * b, c)})$.`,
`(${this._L1in([r * a, c])};${this._L1in([r * b, c])})`, 'Saisir le couple (x;y) en fractions irréductibles, par exemple (3/5;-4/5).');
},
_L1PRF_contraposee() {
const p = this.randChoice([2, 3, 5, 7, 11]), k = this.randInt(2, 3), a = this.randInt(2, 9), c = this.randInt(-5, 5);
const [cadre, A, nonA, B, nonB] = this.randChoice([
['Soit $n$ un entier.', `$n^${k}$ n'est pas divisible par $${p}$`, `$n^${k}$ est divisible par $${p}$`, `$n$ n'est pas divisible par $${p}$`, `$n$ est divisible par $${p}$`],
['Soit $x$ un réel.', `$x^2 \\neq ${a * a}$`, `$x^2 = ${a * a}$`, `$x \\neq ${a}$`, `$x = ${a}$`],
['Soit $x$ un réel.', `$x > ${a}$`, `$x \\leq ${a}$`, `$x^3 > ${a ** 3}$`, `$x^3 \\leq ${a ** 3}$`],
['Soit $f$ une fonction définie sur $\\mathbb{R}$.', `$f$ n'est pas continue en $${c}$`, `$f$ est continue en $${c}$`, `$f$ n'est pas dérivable en $${c}$`, `$f$ est dérivable en $${c}$`]
]);
return this._L23_mcq('L1-PRF', 1, 'Contraposée d\'une implication',
'Former la contraposée d\'une implication',
`${cadre} On considère l'implication : si ${A}, alors ${B}.\n**Quelle est sa contraposée ?**`,
`Si ${nonB}, alors ${nonA}.`,
[`Si ${B}, alors ${A}.`, `Si ${nonA}, alors ${nonB}.`, `${A} et ${nonB}.`],
'La contraposée de « P implique Q » échange les deux propositions et les remplace par leurs négations.',
'Attention à ne pas la confondre avec la réciproque, « Q implique P », qui n\'est pas équivalente à l\'implication de départ.',
`La contraposée de « P implique Q » est « non Q implique non P » ; elle est équivalente à l'implication de départ. Ici, P est « ${A} » et Q est « ${B} », d'où : si ${nonB}, alors ${nonA}. L'énoncé « si ${B}, alors ${A} » est la réciproque, et « ${A} et ${nonB} » est la négation de l'implication.`);
},
_L1PRF_negation() {
const a = this.randInt(1, 9), c = this.randInt(-9, 9), f = this.randChoice(['f', 'g', 'h']);
const I = this.randChoice([`[${a} ; +\\infty[`, `]0 ; ${a}]`, '\\mathbb{R}', `]-\\infty ; ${a}[`]);
const [op, neg, piege] = this.randChoice([['>', '\\leq', '<'], ['\\geq', '<', '\\leq'], ['<', '\\geq', '>'], ['\\leq', '>', '\\geq']]);
const expr = `${f}(x)`;
const double = Math.random() < 0.5;
const P = double ? `\\forall x \\in ${I}, \\ \\exists n \\in \\mathbb{N}, \\ ${expr} < n` : `\\forall x \\in ${I}, \\ ${expr} ${op} ${c}`;
const ans = double ? `$\\exists x \\in ${I}, \\ \\forall n \\in \\mathbb{N}, \\ ${expr} \\geq n$` : `$\\exists x \\in ${I}, \\ ${expr} ${neg} ${c}$`;
const distr = double
? [`$\\exists x \\in ${I}, \\ \\forall n \\in \\mathbb{N}, \\ ${expr} < n$`, `$\\forall x \\in ${I}, \\ \\exists n \\in \\mathbb{N}, \\ ${expr} \\geq n$`, `$\\exists x \\in ${I}, \\ \\exists n \\in \\mathbb{N}, \\ ${expr} \\geq n$`]
: [`$\\exists x \\in ${I}, \\ ${expr} ${piege} ${c}$`, `$\\forall x \\in ${I}, \\ ${expr} ${neg} ${c}$`, `$\\exists x \\notin ${I}, \\ ${expr} ${neg} ${c}$`];
return this._L23_mcq('L1-PRF', 1, 'Négation d\'un énoncé quantifié',
'Écrire la négation d\'un énoncé avec quantificateurs',
`Soit $${f}$ une fonction définie sur $\\mathbb{R}$. **Quelle est la négation de l'énoncé suivant ?**\n$$${P}$$`,
ans, distr,
'On échange $\\forall$ et $\\exists$ sans changer l\'ensemble auquel appartient la variable.',
'La négation d\'une inégalité stricte est une inégalité large de sens contraire, et inversement.',
`Nier un énoncé revient à remplacer chaque $\\forall$ par $\\exists$, chaque $\\exists$ par $\\forall$, et à nier la propriété finale. Les ensembles ne changent pas. On obtient ${ans}.`);
},
_L1PRF_hypTVI() {
const a = this.randInt(-6, 0), c = a + this.randInt(1, 3), b = c + this.randInt(1, 3), m = this.randInt(1, 5), p = this.randInt(1, 5);
const J = `[${a} ; ${b}]`;
return this._L23_mcq('L1-PRF', 1, 'Théorème des valeurs intermédiaires : hypothèse manquante',
'Identifier l\'hypothèse d\'un théorème qui n\'est pas vérifiée',
`Soit $f$ la fonction définie sur $${J}$ par $f(x) = -${m}$ si $x < ${c}$ et $f(x) = ${p}$ si $x \\geq ${c}$. On a $f(${a}) < 0 < f(${b})$, et pourtant $f$ ne s'annule pas sur $${J}$.\n**Quelle hypothèse du théorème des valeurs intermédiaires n'est pas vérifiée ?**`,
`La continuité de $f$ sur $${J}$.`,
[[`Le fait que $0$ soit compris entre $f(${a})$ et $f(${b})$.`, 'Cette condition est vérifiée : les valeurs aux deux bornes sont de signes contraires.'], [`Le fait que $${J}$ soit un intervalle.`, 'Cette condition est vérifiée : un segment est un intervalle.'], [`La dérivabilité de $f$ sur $${J}$.`, 'La fonction n\'est pas dérivable partout, mais le théorème ne le demande pas.']],
`Regarde ce qui se passe en $x = ${c}$.`,
'Le théorème des valeurs intermédiaires demande une fonction continue sur un intervalle ; il ne demande pas la dérivabilité.',
`$f$ saute de $-${m}$ à $${p}$ en $x = ${c}$ : elle n'est pas continue en ce point, donc pas continue sur $${J}$. Les autres conditions sont réunies ($0$ est bien compris entre les valeurs aux bornes, et $${J}$ est un intervalle). La dérivabilité ne fait pas partie des hypothèses du théorème.`);
},
_L1PRF_recDiv() {
const a = this.randInt(3, 20), d = a - 1;
return this._L23_mcq('L1-PRF', 2, 'Récurrence : l\'égalité clé de l\'hérédité',
'Trouver l\'étape manquante d\'une récurrence',
`On démontre par récurrence que, pour tout entier $n \\geq 0$, $${a}^n - 1$ est divisible par $${d}$. Pour l'hérédité, on suppose que $${a}^n - 1$ est divisible par $${d}$.\n**Quelle égalité permet de conclure au rang $n + 1$ ?**`,
`$${a}^{n+1} - 1 = ${a}(${a}^n - 1) + ${d}$`,
[[`$${a}^{n+1} - 1 = ${a}(${a}^n - 1) + 1$`, `Cette égalité est fausse : en développant, le membre de droite est égal à $${a}^{n+1} - ${a} + 1$.`], [`$${a}^{n+1} - 1 = (${a}^n - 1) + ${d}$`, `Cette égalité est fausse en général : pour passer de $${a}^n$ à $${a}^{n+1}$, on multiplie par $${a}$, on n'ajoute pas une constante.`], [`$${a}^{n+1} - 1 = ${a}(${a}^n - 1)$`, `Cette égalité est fausse : en développant, le membre de droite est égal à $${a}^{n+1} - ${a}$.`], [`$${a}^{n+1} - 1 = ${a}(${a}^n - 1) - ${d}$`, `Cette égalité est fausse : en développant, le membre de droite est égal à $${a}^{n+1} - ${a} - ${d}$.`]],
`Fais apparaître $${a}^n - 1$ dans $${a}^{n+1} - 1$ en factorisant par $${a}$.`,
`Développe chaque proposition : une seule redonne exactement $${a}^{n+1} - 1$.`,
`$${a}(${a}^n - 1) + ${d} = ${a}^{n+1} - ${a} + ${d} = ${a}^{n+1} - 1$. Par hypothèse de récurrence, $${d}$ divise $${a}^n - 1$, donc il divise $${a}(${a}^n - 1)$ ; il se divise lui-même : il divise la somme, c'est-à-dire $${a}^{n+1} - 1$.`);
},
_L1PRF_recSomme() {
if (Math.random() < 0.5) {
const a = this.randChoice([3, 5, 7, 9, 11, 13]);
const Fn = `\\frac{${a} n(n+1)}{2}`;
return this._L23_mcq('L1-PRF', 2, 'Récurrence : hérédité d\'une somme',
'Rédiger l\'hérédité d\'une récurrence sur une somme',
`Soit $S_n = \\sum_{k=1}^{n} ${a}k$. On démontre par récurrence que $S_n = ${Fn}$ pour tout entier $n \\geq 1$. On suppose la formule vraie au rang $n$.\n**Quel calcul de $S_{n+1}$ est correct ?**`,
`$S_{n+1} = ${Fn} + ${a}(n+1) = \\frac{${a} (n+1)(n+2)}{2}$`,
[`$S_{n+1} = ${Fn} + ${a}n = \\frac{${a} (n+1)(n+2)}{2}$`, `$S_{n+1} = ${Fn} + ${a}(n+1) = \\frac{${a} (n+1)(n+3)}{2}$`, `$S_{n+1} = ${Fn} + (n+1) = \\frac{${a} (n+1)(n+2)}{2}$`],
'$S_{n+1}$ s\'obtient en ajoutant à $S_n$ le terme de rang $n + 1$.',
`Le terme ajouté est $${a}(n+1)$ ; factorise ensuite par $${a}(n+1)$.`,
`$S_{n+1} = S_n + ${a}(n+1) = ${Fn} + ${a}(n+1) = ${a}(n+1)\\left(\\frac{n}{2} + 1\\right) = \\frac{${a} (n+1)(n+2)}{2}$ : c'est la formule au rang $n + 1$.`);
}
const q = this.randInt(3, 9), d = q - 1;
const Fn = `\\frac{${q}^{n+1} - 1}{${d}}`;
return this._L23_mcq('L1-PRF', 2, 'Récurrence : hérédité d\'une somme géométrique',
'Rédiger l\'hérédité d\'une récurrence sur une somme',
`Soit $S_n = \\sum_{k=0}^{n} ${q}^k$. On démontre par récurrence que $S_n = ${Fn}$ pour tout entier $n \\geq 0$. On suppose la formule vraie au rang $n$.\n**Quel calcul de $S_{n+1}$ est correct ?**`,
`$S_{n+1} = ${Fn} + ${q}^{n+1} = \\frac{${q}^{n+2} - 1}{${d}}$`,
[`$S_{n+1} = ${Fn} + ${q}^{n} = \\frac{${q}^{n+2} - 1}{${d}}$`, `$S_{n+1} = ${Fn} + ${q}^{n+1} = \\frac{${q}^{n+1} - 1}{${d}}$`, `$S_{n+1} = ${Fn} + ${q}^{n+2} = \\frac{${q}^{n+2} - 1}{${d}}$`],
'$S_{n+1}$ s\'obtient en ajoutant à $S_n$ le terme d\'indice $n + 1$.',
`Le terme ajouté est $${q}^{n+1}$ ; réduis ensuite au même dénominateur $${d}$.`,
`$S_{n+1} = S_n + ${q}^{n+1} = \\frac{${q}^{n+1} - 1 + ${d} \\times ${q}^{n+1}}{${d}} = \\frac{${q} \\times ${q}^{n+1} - 1}{${d}} = \\frac{${q}^{n+2} - 1}{${d}}$ : c'est la formule au rang $n + 1$.`);
},
_L1PRF_irrat() {
const p = this.randChoice([2, 3, 5, 7, 11, 13]);
const debut = `On démontre par l'absurde que $\\sqrt{${p}}$ est irrationnel. On suppose $\\sqrt{${p}} = \\frac{a}{b}$, avec $a$ et $b$ entiers strictement positifs et $\\frac{a}{b}$ irréductible. On a donc $a^2 = ${p} b^2$.`;
if (Math.random() < 0.5) {
return this._L23_mcq('L1-PRF', 2, 'Raisonnement par l\'absurde : l\'étape manquante',
'Justifier une étape d\'un raisonnement par l\'absurde',
`${debut}\n**Quelle est l'étape suivante, correctement justifiée ?**`,
`$${p}$ divise $a^2$ et, comme $${p}$ est premier, $${p}$ divise $a$.`,
[`$a = ${p} b$, en prenant la racine carrée des deux membres.`, `$b$ divise $${p}$, car $${p}$ est premier.`, `$a = b$, car $\\frac{a}{b}$ est irréductible.`, `$${p}$ divise $b^2$, car $a^2$ est un multiple de $b^2$.`],
`L'égalité montre que $a^2$ est un multiple de $${p}$.`,
'Le lemme d\'Euclide : si un nombre premier divise un produit, il divise l\'un des facteurs.',
`De $a^2 = ${p} b^2$, on déduit que $${p}$ divise $a^2 = a \\times a$. Comme $${p}$ est premier, le lemme d'Euclide donne que $${p}$ divise $a$. La racine carrée donnerait $a = \\sqrt{${p}} \\, b$, et non $a = ${p} b$.`);
}
return this._L23_mcq('L1-PRF', 2, 'Raisonnement par l\'absurde : la contradiction',
'Identifier la contradiction qui conclut un raisonnement par l\'absurde',
`${debut} On montre ensuite que $a = ${p} c$ avec $c$ entier, d'où $b^2 = ${p} c^2$, puis que $${p}$ divise $b$.\n**Quelle contradiction conclut la preuve ?**`,
`$${p}$ divise à la fois $a$ et $b$, alors que $\\frac{a}{b}$ est irréductible.`,
[`$${p}$ n'est pas premier.`, `$a$ et $b$ sont égaux, alors que $\\sqrt{${p}} \\neq 1$.`, `$b^2$ est négatif, alors qu'un carré est positif.`],
'Regarde l\'hypothèse faite sur la fraction au début de la preuve.',
'Une fraction irréductible n\'a pas de diviseur premier commun à son numérateur et à son dénominateur.',
`L'hypothèse de départ est que $\\frac{a}{b}$ est irréductible. Or $${p}$ divise $a$ et $b$ : c'est impossible. Donc $\\sqrt{${p}}$ est irrationnel.`);
},
_L1PRF_hypRolle() {
const c = this.randInt(-5, 5), r = this.randInt(1, 9), a = c - r, b = c + r;
const expr = this.poly([[1, 'x'], [-c, '']]);
return this._L23_mcq('L1-PRF', 2, 'Théorème de Rolle : hypothèse manquante',
'Identifier l\'hypothèse d\'un théorème qui n\'est pas vérifiée',
`Soit $f(x) = |${expr}|$ sur $[${a} ; ${b}]$. On a $f(${a}) = f(${b}) = ${r}$, et pourtant $f'$ ne s'annule en aucun point où elle est définie.\n**Quelle hypothèse du théorème de Rolle n'est pas vérifiée ?**`,
`La dérivabilité de $f$ sur $]${a} ; ${b}[$.`,
[[`La continuité de $f$ sur $[${a} ; ${b}]$.`, 'La valeur absolue d\'une fonction affine est continue partout, même au point où sa courbe forme un angle.'], [`L'égalité $f(${a}) = f(${b})$.`, 'Cette égalité est vérifiée : l\'énoncé donne la même valeur aux deux bornes.'], [`Le fait que $${a} < ${b}$.`, 'Cette condition est vérifiée : les deux bornes sont distinctes et dans le bon ordre.']],
`Regarde le point où $${expr}$ s'annule.`,
'Le théorème de Rolle demande : continuité sur le segment, dérivabilité sur l\'intervalle ouvert, égalité des valeurs aux bornes.',
`$f$ est continue sur $[${a} ; ${b}]$ et $f(${a}) = f(${b})$. En revanche, $f$ n'est pas dérivable en $${c}$ : le nombre dérivé à gauche vaut $-1$ et à droite $1$. C'est donc la dérivabilité sur $]${a} ; ${b}[$ qui manque.`);
},
_L1PRF_sophDiv() {
const k = this.randInt(2, 20), x = this.randChoice(['x', 'y', 't', 'a']);
const lignes = [
`On pose $${x} = ${k}$.`,
`On multiplie par $${x}$ : $${x}^2 = ${k}${x}$.`,
`On retranche $${k * k}$ : $${x}^2 - ${k * k} = ${k}${x} - ${k * k}$.`,
`On factorise : $(${x} - ${k})(${x} + ${k}) = ${k}(${x} - ${k})$.`,
`On simplifie par $${x} - ${k}$ : $${x} + ${k} = ${k}$.`,
`Comme $${x} = ${k}$, on obtient $${2 * k} = ${k}$, donc $2 = 1$.`
];
return this._L23_mcq('L1-PRF', 3, 'Chasse aux sophismes : où est l\'erreur ?',
'Repérer l\'étape fausse d\'une démonstration',
`Voici une « démonstration » que $2 = 1$ :\n${lignes.map((l, i) => `**Étape ${i + 1}.** ${l}`).join('\n')}\n**Quelle étape est fausse ?**`,
`L'étape 5, car on divise par $${x} - ${k}$, qui est nul.`,
[[`L'étape 4, car la factorisation de $${x}^2 - ${k * k}$ est fausse.`, 'Cette factorisation est juste : c\'est une différence de deux carrés.'], [`L'étape 3, car on ne peut pas retrancher un même nombre aux deux membres.`, 'Retrancher un même nombre aux deux membres d\'une égalité donne toujours une égalité vraie.'], [`L'étape 2, car on ne peut pas multiplier les deux membres par $${x}$.`, 'Multiplier les deux membres d\'une égalité par un même nombre donne toujours une égalité vraie.'], [`L'étape 6, car on ne peut pas remplacer $${x}$ par $${k}$.`, 'Ce remplacement est permis par la définition posée à l\'étape 1 : l\'erreur est ailleurs.']],
`Quelle est la valeur de $${x} - ${k}$ ?`,
'On ne peut simplifier une égalité par un facteur que si ce facteur est non nul.',
`Comme $${x} = ${k}$, on a $${x} - ${k} = 0$. L'égalité de l'étape 4 s'écrit $0 = 0$ ; la simplification de l'étape 5 revient à diviser par $0$, ce qui est interdit. Les étapes 1 à 4 sont justes.`);
},
_L1PRF_sophRacine() {
const a = this.randInt(2, 15);
return this._L23_mcq('L1-PRF', 3, 'Chasse aux sophismes : racine d\'un carré',
'Repérer l\'étape fausse d\'un calcul',
`Un étudiant écrit :\n$$-${a} = \\sqrt{(-${a})^2} = \\sqrt{${a}^2} = ${a}$$\n**Où se trouve l'erreur ?**`,
`À la première égalité : pour tout réel $x$, $\\sqrt{x^2} = |x|$, donc $\\sqrt{(-${a})^2} = ${a}$.`,
[`À la deuxième égalité : $(-${a})^2$ et $${a}^2$ sont différents.`, `À la troisième égalité : $\\sqrt{${a}^2} = -${a}$.`, 'Nulle part : ces égalités sont toutes justes.'],
`Quel est le signe de $\\sqrt{(-${a})^2}$ ?`,
'Une racine carrée est toujours positive ou nulle.',
`Par définition, $\\sqrt{(-${a})^2}$ est le nombre positif dont le carré vaut $${a * a}$ : c'est $${a}$, et non $-${a}$. En général, $\\sqrt{x^2} = |x|$. Les deux autres égalités sont justes.`);
},
_L1PRF_sophLimite() {
const q = this.randInt(2, 9), c = this.randInt(1, 9);
return this._L23_mcq('L1-PRF', 3, 'Chasse aux sophismes : passage à la limite',
'Vérifier les hypothèses d\'un passage à la limite',
`Soit $(u_n)$ la suite définie par $u_0 = ${c}$ et $u_{n+1} = ${q} u_n$. Un étudiant écrit : « Soit $\\ell$ la limite de $(u_n)$. En passant à la limite, $\\ell = ${q} \\ell$, donc $\\ell = 0$. »\n**Que penser de ce raisonnement ?**`,
`Il suppose à tort que $(u_n)$ converge : en fait, $u_n = ${c} \\times ${q}^n$ tend vers $+\\infty$.`,
[['Il est correct : $(u_n)$ converge vers $0$.', 'Calculer $u_1$ et $u_2$ : les termes se rapprochent-ils de $0$ ?'], [`L'équation $\\ell = ${q} \\ell$ a pour solution $\\ell = ${c}$.`, 'Remplacer $\\ell$ par cette valeur dans l\'équation : les deux membres ne sont pas égaux.'], [`Il est correct, car $u_0 \\neq 0$.`, 'Un premier terme non nul ne garantit pas que la suite a une limite, ce que suppose la première phrase.']],
'Passer à la limite dans la relation de récurrence suppose que la limite existe.',
`Calcule quelques termes : que fait $${q}^n$ quand $n$ devient grand ?`,
`$(u_n)$ est géométrique de raison $${q} > 1$ et de premier terme $${c} > 0$ : $u_n = ${c} \\times ${q}^n$ tend vers $+\\infty$. L'égalité $\\ell = ${q} \\ell$ n'est valable que si la suite converge, ce qui n'a pas été montré. Elle montre seulement que $0$ est la seule limite finie possible.`);
},
_L1PRF_recSansInit() {
const a = this.randInt(4, 13), d = a - 1;
return this._L23_mcq('L1-PRF', 3, 'Chasse aux sophismes : récurrence sans initialisation',
'Vérifier les deux étapes d\'une récurrence',
`Soit $P(n)$ la propriété : « $${a}^n + 1$ est divisible par $${d}$ ». Un étudiant montre que $P(n)$ implique $P(n+1)$, en écrivant $${a}^{n+1} + 1 = ${a}(${a}^n + 1) - ${d}$, puis conclut que $P(n)$ est vraie pour tout $n \\in \\mathbb{N}$.\n**Que penser de sa conclusion ?**`,
`Elle est fausse : l'hérédité est juste, mais $P(0)$ est fausse, car $2$ n'est pas divisible par $${d}$.`,
['Elle est vraie : l\'hérédité suffit à conclure.', 'Elle est fausse, car l\'égalité utilisée dans l\'hérédité est inexacte.', `Elle est vraie, car $P(1)$ est vérifiée.`],
'Une récurrence comporte deux étapes : teste la première.',
`Calcule $${a}^0 + 1$ et compare à $${d}$.`,
`L'égalité est juste : $${a}(${a}^n + 1) - ${d} = ${a}^{n+1} + ${a} - ${d} = ${a}^{n+1} + 1$. L'hérédité est donc correcte. Mais $P(0)$ affirme que $${d}$ divise $2$, ce qui est faux. En fait, $${a}^n + 1$ a pour reste $2$ dans la division par $${d}$ : $P(n)$ n'est vraie pour aucun $n$.`);
},
_L1PRF_epsilon() {
const a = this.randNonZero(-9, 9), b = this.randInt(2, 9), plus = Math.random() < 0.5;
const ecart = a < 0 ? `u_n + ${-a}` : `u_n - ${a}`;
const P = (x) => `$N = \\left\\lceil ${x} \\right\\rceil$`;
return this._L23_mcq('L1-PRF', 4, 'Définition de la limite : choix du rang',
'Construire un rang explicite dans une preuve en ε',
`On veut prouver, avec la définition, que $u_n = ${a} ${plus ? '+' : '-'} \\frac{${b}}{n}$ tend vers $${a}$. Soit $\\varepsilon > 0$.\n**Quel rang $N$ garantit $|${ecart}| \\leq \\varepsilon$ pour tout $n \\geq N$ ?**`,
P(`\\frac{${b}}{\\varepsilon}`),
[P(`\\frac{\\varepsilon}{${b}}`), P(`${b} \\varepsilon`), P('\\frac{1}{\\varepsilon}'), P(`${b} - \\varepsilon`)],
`Commence par calculer $|${ecart}|$ en fonction de $n$.`,
`Résous $\\frac{${b}}{n} \\leq \\varepsilon$ en isolant $n$.`,
`$|${ecart}| = \\frac{${b}}{n}$, et $\\frac{${b}}{n} \\leq \\varepsilon$ équivaut à $n \\geq \\frac{${b}}{\\varepsilon}$. Le rang $N = \\left\\lceil \\frac{${b}}{\\varepsilon} \\right\\rceil$ convient donc, quel que soit $\\varepsilon > 0$.`);
},
_L1PRF_gauss() {
const [p, q] = this.pickDistinct([2, 3, 5, 7], 2);
const s = this.randChoice([1, 2, 3, 4, 5, 7].filter((x) => x % q !== 0)), t = this.randChoice([1, 2, 3, 4, 5, 7].filter((x) => x % p !== 0));
const a = p * q, b = p * s, c = q * t;
const bon = this.randChoice([7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61]);
const faux = this.pickDistinct([[3, 3], [3, 5], [3, 7], [5, 5], [3, 9], [3, 11], [5, 7], [3, 13], [7, 7], [3, 17], [5, 11], [3, 19], [7, 13], [2, 13], [2, 17], [2, 19]].filter(([x, y]) => x * y !== a), 3);
return Object.assign(this._L23_mcq('L1-PRF', 4, 'Hypothèse nécessaire : lemme d\'Euclide',
'Reconnaître les entiers pour lesquels le lemme d\'Euclide s\'applique',
`Un étudiant affirme, pour des entiers strictement positifs : « si $a$ divise $bc$, alors $a$ divise $b$ ou $a$ divise $c$ ». Avec $a = ${a}$, $b = ${b}$ et $c = ${c}$, on a $bc = ${b * c}$, multiple de $${a}$, alors que $a$ ne divise ni $b$ ni $c$.\n**Pour laquelle de ces valeurs de $a$ l'affirmation est-elle vraie, quels que soient $b$ et $c$ ?**`,
`$a = ${bon}$`,
faux.map(([x, y]) => `$a = ${x * y}$`),
`Regarde les facteurs premiers de $${a}$, et comment ils se répartissent entre $b$ et $c$.`,
'Quelle hypothèse sur $a$ le lemme d\'Euclide demande-t-il ?',
`Ici, $${a} = ${p} \\times ${q}$ : le facteur $${p}$ se trouve dans $b$ et le facteur $${q}$ dans $c$. C'est impossible si $a$ est **premier** : c'est le lemme d'Euclide. Or $${bon}$ est premier.\n\nLes autres valeurs ne sont pas premières, et chacune a un contre-exemple : ${faux.map(([x, y]) => `$${x * y}$ divise $${x} \\times ${y}$, mais ne divise ni $${x}$ ni $${y}$`.replace(/ni \$(\d+)\$ ni \$\1\$/, 'pas $$$1$$')).join(' ; ')}.`), {
keepMcq: true, fautes: faux.map(([x, y]) => ({ a: `$a = ${x * y}$`, m: 'Décompose ce nombre en facteurs premiers, puis répartis ces facteurs entre $b$ et $c$ : $a$ divise-t-il forcément l\'un des deux ?' }))
});
},
_L1PRF_bornes() {
const a = this.randInt(-5, 5), b = a + this.randInt(2, 8), c = this.randInt(a + 1, b - 1), k = this.randInt(1, 6);
const lin = (r) => this.poly([[1, 'x'], [-r, '']]), K = k === 1 ? '' : k;
const cas = this.randChoice(['ferme', 'borne', 'continue']);
const [f, I, pourquoi] = this.randChoice({
ferme: [
[`f(x) = ${K}x`, `[${a} ; ${b}[`, `$f(x)$ se rapproche de $${k * b}$ quand $x$ tend vers $${b}$, sans jamais l'atteindre`],
[`f(x) = -${K}x`, `]${a} ; ${b}]`, `$f(x)$ se rapproche de $${-k * a}$ quand $x$ tend vers $${a}$, sans jamais l'atteindre`],
[`f(x) = \\frac{${k}}{${lin(a)}}`, `]${a} ; ${b}]`, `$f(x)$ tend vers $+\\infty$ quand $x$ tend vers $${a}$`]
],
borne: [
[`f(x) = ${K}x`, `[${a} ; +\\infty[`, '$f(x)$ tend vers $+\\infty$ quand $x$ tend vers $+\\infty$'],
[`f(x) = -${K}e^{-x}`, `[${a} ; +\\infty[`, '$f(x)$ se rapproche de $0$ quand $x$ tend vers $+\\infty$, sans jamais l\'atteindre'],
[`f(x) = -${K}x`, `]-\\infty ; ${b}]`, '$f(x)$ tend vers $+\\infty$ quand $x$ tend vers $-\\infty$']
],
continue: [
[`f(x) = ${K}x \\text{ si } x < ${c}, \\text{ et } f(x) = ${k * a - 1} \\text{ si } x \\ge ${c}`, `[${a} ; ${b}]`, `$f$ n'est pas continue en $${c}$ : $f(x)$ se rapproche de $${k * c}$ à gauche de $${c}$, sans jamais l'atteindre`],
[`f(x) = \\frac{${k}}{${c === 0 ? 'x^2' : `(${lin(c)})^2`}} \\text{ si } x \\neq ${c}, \\text{ et } f(${c}) = 0`, `[${a} ; ${b}]`, `$f$ n'est pas continue en $${c}$ : $f(x)$ y tend vers $+\\infty$`]
]
}[cas]);
const H = { ferme: `L'intervalle $I$ est fermé.`, borne: `L'intervalle $I$ est borné.`, continue: '$f$ est continue sur $I$.' };
return Object.assign(this._L23_mcq('L1-PRF', 4, 'Théorème des bornes atteintes : hypothèse manquante',
'Identifier l\'hypothèse d\'un théorème qui n\'est pas vérifiée',
`Sur $I = ${I}$, on définit $f$ par $${f}$. Cette fonction n'admet pas de maximum sur $I$.\n**Quelle hypothèse du théorème des bornes atteintes n'est pas vérifiée ?**`,
H[cas],
Object.keys(H).filter((x) => x !== cas).map((x) => H[x]).concat('$f$ est dérivable sur $I$.'),
'Le théorème porte sur une fonction continue sur un segment, c\'est-à-dire un intervalle fermé et borné.',
'Contrôle les trois hypothèses une par une : fermé, borné, continue.',
`Le théorème demande une fonction continue sur un intervalle fermé et borné. Ici, ${cas === 'continue' ? `$I$ est bien un segment, mais ${pourquoi}` : `$f$ est continue, et $I$ est ${cas === 'ferme' ? 'borné, mais pas fermé' : 'fermé, mais pas borné'} : ${pourquoi}`}. La dérivabilité ne fait pas partie des hypothèses.`), {
keepMcq: true, fautes: [
{ a: H.ferme, m: 'Un intervalle est fermé s\'il contient toutes ses bornes finies. Regarde le sens de chaque crochet de $I$ placé à côté d\'un nombre.' },
{ a: H.borne, m: 'Un intervalle est borné si ses deux extrémités sont des nombres réels. Est-ce le cas de $I$ ?' },
{ a: H.continue, m: 'Cherche un point de $I$ où la fonction a un saut ou une limite infinie. Si tu n\'en trouves pas, elle est continue sur $I$.' },
{ a: '$f$ est dérivable sur $I$.', m: 'La dérivabilité ne fait pas partie des hypothèses : $x \\mapsto |x|$ atteint son minimum sur $[-1 ; 1]$ sans être dérivable en $0$.' }
].filter((f) => f.a !== H[cas])
});
},
_L1PRF_spd(n) {
for (let d = 2; d * d <= n; d++) if (n % d === 0) return d;
return n;
},
_L1PRF_contreEx() {
let a, p, n0;
const P = (n) => n * n + a * n + p;
const notPrime = (v) => v < 2 || this._L1PRF_spd(v) !== v;
do {
a = this.randChoice([-1, 0, 1, 2, 3]);
p = this.randChoice([3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41]);
n0 = 0;
while (!notPrime(P(n0))) n0++;
} while (n0 < 2 || n0 > 40);
const v = P(n0), d = this._L1PRF_spd(v);
const expr = this.poly([[1, 'n^2'], [a, 'n'], [p, '']]);
const debut = Array.from({ length: n0 }, (_, n) => n).filter((n) => P(n) !== n0).slice(0, 3).map((n) => `$P(${n}) = ${P(n)}$`).join(', ');
const vals = Array.from({ length: n0 }, (_, n) => `$${P(n)}$`);
const rangs = n0 === 2 ? '$n = 0$ et $n = 1$' : n0 === 3 ? '$n = 0$, $1$ et $2$' : `$n = 0, 1, \\ldots, ${n0 - 1}$`;
const wrong = [n0 - 1, n0 + 1, p, p - 1, n0 + 2].filter((x) => x !== n0 && x >= 0);
return this._L23_mcq('L1-PRF', 1, 'Contre-exemple : plus petit entier qui réfute un énoncé',
'Réfuter un énoncé universel par un contre-exemple',
`On considère l'affirmation : « pour tout entier $n \\geq 0$, le nombre $P(n) = ${expr}$ est premier ».\n**Quel est le plus petit entier $n \\geq 0$ qui fournit un contre-exemple ?**`,
`$n = ${n0}$`,
[...new Set(wrong)].map((x) => `$n = ${x}$`),
'Une affirmation « pour tout » se réfute avec un seul contre-exemple : teste $n = 0$, puis $n = 1$, $n = 2$… dans l\'ordre.',
`Calcule par exemple ${debut} : continue jusqu'à obtenir un nombre qui n'est pas premier.`,
`Pour ${rangs}, on obtient ${n0 > 12 ? `${vals.slice(0, 6).join(', ')}, …, ${vals[n0 - 1]}` : vals.join(', ')}, tous premiers. Pour $n = ${n0}$ : $P(${n0}) = ${v} = ${d} \\times ${v / d}$ n'est pas premier. Le plus petit contre-exemple est donc $n = ${n0}$ : l'affirmation est fausse, même si elle est vraie pour les premières valeurs.`,
String(n0), 'Saisir un entier.'
);
},
_L1PRF_rangInit() {
const K = this.randChoice([
{ t: 'pow', b: 2, k: 2 }, { t: 'pow', b: 2, k: 3 }, { t: 'pow', b: 2, k: 4 },
{ t: 'pow', b: 3, k: 3 }, { t: 'pow', b: 3, k: 4 }, { t: 'pow', b: 3, k: 5 },
{ t: 'fact', a: 2 }, { t: 'fact', a: 3 }, { t: 'fact', a: 4 }, { t: 'fact', a: 5 },
{ t: 'lin', c: 3 }, { t: 'lin', c: 5 }, { t: 'lin', c: 7 }, { t: 'lin', c: 9 }
]);
const B = BigInt;
const fact = (n) => { let r = B(1); for (let i = 2; i <= n; i++) r *= B(i); return r; };
const holds = (n) => (K.t === 'pow' ? B(K.b) ** B(n) > B(n) ** B(K.k)
: K.t === 'fact' ? fact(n) > B(K.a) ** B(n) : B(2) ** B(n) > B(K.c * n));
const val = (n) => (K.t === 'pow' ? [String(B(K.b) ** B(n)), String(B(n) ** B(K.k))]
: K.t === 'fact' ? [String(fact(n)), String(B(K.a) ** B(n))] : [String(B(2) ** B(n)), String(K.c * n)]);
let last = 0;
for (let n = 1; n <= 60; n++) if (!holds(n)) last = n;
const n0 = last + 1;
const ineq = K.t === 'pow' ? `${K.b}^n > n^${K.k}` : K.t === 'fact' ? `n! > ${K.a}^n` : `2^n > ${K.c}n`;
const sp = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const cmp = holds(last) ? '>' : (val(last)[0] === val(last)[1] ? '=' : '<');
const L = val(last).map(sp), R = val(n0).map(sp);
const her = K.t === 'pow'
? `$${K.b}^{n+1} = ${K.b} \\times ${K.b}^n > ${K.b} n^${K.k} \\geq (n+1)^${K.k}$, car $\\left(1 + \\frac{1}{n}\\right)^${K.k} \\leq ${K.b}$ pour $n \\geq ${n0}$`
: K.t === 'fact'
? `$(n+1)! = (n+1) \\times n! > (n+1) \\times ${K.a}^n \\geq ${K.a}^{n+1}$, car $n + 1 \\geq ${K.a}$`
: `$2^{n+1} = 2 \\times 2^n > ${2 * K.c}n \\geq ${K.c}(n+1)$, car $n \\geq 1$`;
const first = (() => { let n = 1; while (!holds(n)) n++; return n; })();
const wrong = [n0 - 1, n0 + 1, n0 + 2, first].filter((x) => x !== n0 && x >= 1);
return this._L23_mcq('L1-PRF', 2, 'Récurrence : choix du rang d\'initialisation',
'Déterminer le rang à partir duquel une récurrence peut démarrer',
`On veut démontrer par récurrence l'inégalité $${ineq}$ pour tout entier $n \\geq n_0$.\n**Quel est le plus petit entier $n_0 \\geq 1$ tel que l'inégalité soit vraie pour tout $n \\geq n_0$ ?**`,
`$n_0 = ${n0}$`,
[...new Set(wrong)].map((x) => `$n_0 = ${x}$`),
'Calcule les deux membres pour les petites valeurs de $n$ et repère le dernier rang où l\'inégalité est fausse.',
`Pour $n = ${last >= 3 ? last - 2 : 1}$ : $${val(last >= 3 ? last - 2 : 1).map(sp)[0]}$ contre $${val(last >= 3 ? last - 2 : 1).map(sp)[1]}$. Continue ainsi rang par rang jusqu'à trouver à partir de quand l'inégalité reste vraie, puis vérifie que l'hérédité fonctionne à partir de ce rang.`,
`Pour $n = ${last}$, on compare $${L[0]}$ et $${L[1]}$ : l'inégalité est fausse ($${L[0]} ${cmp} ${L[1]}$). Pour $n = ${n0}$ : $${R[0]} > ${R[1]}$ (initialisation). Hérédité pour $n \\geq ${n0}$ : ${her}. Donc l'inégalité est vraie pour tout $n \\geq ${n0}$, et $n_0 = ${n0}$ est le plus petit rang possible.`,
String(n0), 'Saisir un entier.'
);
},
_L1PRF_parite() {
const m = this.randChoice([2, 3]), a = this.randNonZero(-4, 4), k = this.randInt(1, 3);
const f = (x) => (x + a) ** m;
const askG = Math.random() < 0.5;
const g = (f(k) + f(-k)) / 2, h = (f(k) - f(-k)) / 2;
const ans = askG ? g : h;
const base = `(x ${a < 0 ? '-' : '+'} ${Math.abs(a)})^${m}`;
const wrong = [f(k), f(-k), askG ? h : g, -ans, f(k) + f(-k)].filter((x) => x !== ans);
const nom = askG ? 'g' : 'h';
return this._L23_mcq('L1-PRF', 3, 'Analyse-synthèse : partie paire et partie impaire',
'Mener un raisonnement par analyse-synthèse',
`On admet (par analyse-synthèse) que toute fonction $f : \\mathbb{R} \\to \\mathbb{R}$ s'écrit de façon unique $f = g + h$, avec $g$ paire et $h$ impaire. Pour $f(x) = ${base}$, calculer $${nom}(${k})$.`,
`$${nom}(${k}) = ${ans}$`,
[...new Set(wrong)].map((x) => `$${nom}(${k}) = ${x}$`),
'Analyse : si $f = g + h$, exprime $f(-x)$ à l\'aide de $g(x)$ et $h(x)$, puis résous le système obtenu.',
`On trouve $g(x) = \\frac{f(x) + f(-x)}{2}$ et $h(x) = \\frac{f(x) - f(-x)}{2}$ ; ici $f(${k}) = ${f(k)}$ et $f(-${k}) = ${f(-k)}$.`,
`Analyse : $f(x) = g(x) + h(x)$ et $f(-x) = g(x) - h(x)$, donc $g(x) = \\frac{f(x) + f(-x)}{2}$ et $h(x) = \\frac{f(x) - f(-x)}{2}$ (unicité). Synthèse : ces fonctions sont bien paire et impaire, de somme $f$. Avec $f(${k}) = ${f(k)}$ et $f(-${k}) = ${f(-k)}$ : $${nom}(${k}) = \\frac{${f(k)} ${askG ? '+' : '-'} ${f(-k) < 0 ? `(${f(-k)})` : f(-k)}}{2} = ${ans}$.`,
String(ans), 'Saisir un entier.'
);
},
_L1PRF_epsRang() {
const a = this.randInt(-5, 5);
let c;
do { c = this.randInt(-9, 9); } while (c === a || Math.abs(c - a) > 9);
const m = Math.abs(c - a);
const p = this.randChoice([1, 1, 2, 3]);
let q;
do { q = this.randChoice([10, 20, 50, 100, 7, 9, 25]); } while (this.gcd(p, q) !== 1 || m * q <= 2 * p);
const ceil = Math.floor((m * q + p - 1) / p);
const N = Math.max(0, ceil - 1);
const eps = this.frac(p, q);
const un = `\\frac{${this.poly([[a, 'n'], [c, '']])}}{n + 1}`;
const wrong = [N - 1, N + 1, ceil + 1, m * q].filter((x) => x !== N && x >= 0);
const ecart = a === 0 ? 'u_n' : a < 0 ? `u_n + ${-a}` : `u_n - ${a}`;
const reduc = a === 0 ? '' : `\\frac{${this.poly([[a, 'n'], [c, '']])} ${a < 0 ? '+' : '-'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}(n + 1)}{n + 1} = `;
return this._L23_mcq('L1-PRF', 4, 'Définition de la limite : rang pour un epsilon donné',
'Calculer un rang explicite dans une preuve en ε',
`Soit $u_n = ${un}$ pour $n \\in \\mathbb{N}$, qui tend vers $${a}$. Pour $\\varepsilon = ${eps}$, déterminer le plus petit entier $N \\geq 0$ tel que $|${ecart}| \\leq \\varepsilon$ pour tout $n \\geq N$.`,
`$N = ${N}$`,
[...new Set(wrong)].map((x) => `$N = ${x}$`),
`Calcule $${ecart}$ en réduisant au même dénominateur : tu dois obtenir une expression simple en $n$.`,
`$|${ecart}| = \\frac{${m}}{n + 1}$ : résous $\\frac{${m}}{n + 1} \\leq ${eps}$.`,
`$${ecart} = ${reduc}\\frac{${c - a}}{n + 1}$, donc $|${ecart}| = \\frac{${m}}{n + 1}$, qui décroît avec $n$. Ainsi $\\frac{${m}}{n + 1} \\leq ${eps} \\iff n + 1 \\geq ${this.frac(m * q, p)} \\iff n \\geq ${N}$${(m * q) % p === 0 ? '' : ` (car $${this.frac(m * q, p)} - 1 ${((m * q - p) * 100) % p === 0 ? `= ${String((m * q - p) / p).replace('.', '{,}')}` : `\\approx ${String((m * q / p - 1).toFixed(2)).replace('.', '{,}')}`}$)`}. Le plus petit rang est $N = ${N}$.`,
String(N), 'Saisir un entier.'
);
},
_L1PRF_log() {
const [a, b] = this.pickDistinct([2, 3, 5, 7, 11], 2);
return this._L23_mcq('L1-PRF', 4, 'Raisonnement par l\'absurde : irrationalité d\'un quotient de logarithmes',
'Traduire une hypothèse dans un raisonnement par l\'absurde',
`On démontre par l'absurde que $\\frac{\\ln ${a}}{\\ln ${b}}$ est irrationnel. On suppose $\\frac{\\ln ${a}}{\\ln ${b}} = \\frac{p}{q}$, avec $p$ et $q$ entiers strictement positifs.\n**Quelle égalité en déduit-on ?**`,
`$${a}^q = ${b}^p$`,
[[`$${a}^p = ${b}^q$`, `Les exposants sont échangés : après le produit en croix, quel entier multiplie $\\ln ${a}$ ?`], [`$${a} q = ${b} p$`, `Le nombre $q \\ln ${a}$ n'est pas le logarithme de $${a} q$ : un facteur devant un logarithme devient un exposant.`], [`$${a}^q \\times ${b}^p = 1$`, 'Le produit en croix donne deux logarithmes égaux. Cette égalité-ci demanderait qu\'ils soient opposés.'], [`$q^{${a}} = p^{${b}}$`, `La base et l'exposant sont échangés : dans $q \\ln ${a}$, le nombre dont on prend le logarithme est $${a}$.`]],
'Fais un produit en croix, puis utilise la propriété $n \\ln x = \\ln(x^n)$.',
'La fonction exponentielle permet ensuite de faire disparaître les logarithmes.',
`Le produit en croix donne $q \\ln ${a} = p \\ln ${b}$, soit $\\ln(${a}^q) = \\ln(${b}^p)$, donc $${a}^q = ${b}^p$. Comme $${a}$ et $${b}$ sont deux nombres premiers distincts, cette égalité contredit l'unicité de la décomposition en facteurs premiers.`);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const lin = (T) => {
let s = '';
for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
return s || '0';
};
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const amorcer = (o) => {
const j = rnd(0, Math.max(0, Math.min(o.fausse - 1, o.lignes.length - 2)));
return j ? Object.assign({}, o, { intro: `${o.intro}\n\n**Déjà vérifié, sans erreur.** ${o.lignes.slice(0, j).join(' ')}`, lignes: o.lignes.slice(j), fausse: o.fausse - j }) : o;
};
const autresLignes = (fausse) => [1, 2, 3, 4, 5, 6].filter((i) => i !== fausse).map((i) => ({ a: String(i), m: 'Reprends les lignes dans l\'ordre, depuis le début. Pour chacune, cherche la règle ou le théorème qui la justifie, puis vérifie toutes ses hypothèses.' }));
const fautive = (o) => (o.amorce ? fautive(Object.assign(amorcer(o), { amorce: false })) : exo({
title: o.titre, skill: o.competence || 'Repérer l\'étape fausse d\'un raisonnement',
statement: `${o.intro}\n\n${o.lignes.map((l, i) => `**Ligne ${i + 1}** : ${l}`).join('\n\n')}\n\nCe raisonnement contient une erreur. **Quelle est la première ligne fausse ?**\n\n*Écrire seulement son numéro.*`,
answer: String(o.fausse), acceptedAnswers: [`ligne ${o.fausse}`], fautes: autresLignes(o.fausse), placeholder: 'Numéro de la ligne', hint1: o.indice, hint2: o.indice2,
solution: `La première ligne fausse est la **ligne ${o.fausse}**. ${o.pourquoi}\n\n**Raisonnement corrigé.** ${o.correction}`
}));
const BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)', VERT = 'var(--fig-vert, #047857)', GRIS = 'var(--text-muted, #64748b)', NOIR = 'var(--text-main, #0f172a)';
const courbe = (X, Y, f, a, b, color = BLEU) => { const p = []; for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120; p.push(`${X(x)},${Y(f(x))}`); } return `<polyline points="${p.join(' ')}" fill="none" stroke="${color}" stroke-width="2.2"/>`; };
const point = (X, Y, x, y, color = ROUGE) => `<circle cx="${X(x)}" cy="${Y(y)}" r="3.6" fill="${color}"/>`;
const D = r`\displaystyle\int`;
const borne = (b) => (b === 1 ? r`{\,1}` : `{${b}}`);
const PREUVES_PRF = {
racine: () => {
const n = pick([2, 3, 5, 7, 11, 13]);
return {
n: 'irrationalité d\'une racine carrée', s: r`On veut démontrer que $\sqrt{${n}}$ est irrationnel.`,
e: [r`Par l'absurde, on suppose $\sqrt{${n}} = \dfrac{p}{q}$, avec $p, q \in \mathbb{N}^*$ et la fraction irréductible.`, r`On élève cette égalité au carré, puis on multiplie par $q^2$ : $p^2 = ${n}q^2$.`, r`Donc $${n}$ divise $p^2$. Comme $${n}$ est premier, il divise $p$ : on écrit $p = ${n}m$, avec $m \in \mathbb{N}^*$.`, r`On remplace $p$ par $${n}m$ : $${n * n}m^2 = ${n}q^2$, soit $q^2 = ${n}m^2$.`, r`Le nombre $${n}$ divise donc aussi $q^2$, puis $q$, par le même argument que pour $p$.`, r`Ainsi $${n}$ divise $p$ et $q$. C'est une contradiction.`],
m: r`On suppose la fraction simplifiée au maximum, et on montre qu'on peut encore la simplifier.`,
u: [
[r`que la fraction est irréductible`, 6, r`Cette hypothèse est posée au départ, mais où sert-elle vraiment ?`, r`Un diviseur commun de $p$ et $q$ n'est une contradiction que si la fraction est irréductible. Sans cette hypothèse, trouver ce diviseur commun n'aurait rien d'absurde.`],
[r`pour la première fois que $${n}$ est premier`, 3, r`Compare avec $4$ : $4$ divise $2^2$, mais pas $2$.`, r`« Si $${n}$ divise $p^2$, alors $${n}$ divise $p$ » est vrai parce que $${n}$ est premier. Pour $4$, ce serait faux : $4$ divise $2^2$, mais pas $2$.`]
]
};
},
premiers: () => ({
n: 'infinité des nombres premiers', s: r`On veut démontrer qu'il existe une infinité de nombres premiers.`,
e: [r`Par l'absurde, on suppose qu'il n'y a que $n$ nombres premiers : $p_1, p_2, \dots, p_n$.`, r`Avec cette liste, on pose $N = p_1p_2 \cdots p_n + 1$.`, r`Cet entier $N$ est supérieur ou égal à $2$ : il a au moins un diviseur premier $p$.`, r`Ce nombre $p$ est l'un des $p_i$, donc $p$ divise le produit $p_1p_2 \cdots p_n$.`, r`$p$ divise alors la différence entre $N$ et ce produit, qui vaut $1$.`, r`Aucun nombre premier ne divise $1$ : c'est une contradiction.`],
m: r`$N$ n'est pas forcément premier. On utilise seulement l'un de ses diviseurs premiers.`,
u: [
[r`que la liste $p_1, \dots, p_n$ contient tous les nombres premiers`, 4, r`Cette hypothèse est posée à l'étape 1. À quelle étape permet-elle de conclure quelque chose sur $p$ ?`, r`$p$ est un nombre premier. Il est dans la liste parce qu'on a supposé la liste complète.`],
[r`que tout entier supérieur ou égal à $2$ a un diviseur premier`, 3, r`Où apparaît un diviseur premier pour la première fois ?`, r`C'est ce résultat, appliqué à $N \ge 2$, qui donne l'existence de $p$.`]
]
}),
geometrique: () => ({
n: 'somme géométrique', s: r`Soit $q \neq 1$ un réel et $n \in \mathbb{N}$. On veut démontrer que $1 + q + \dots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$.`,
e: [r`On pose $S = 1 + q + q^2 + \dots + q^n$.`, r`On multiplie $S$ par $q$ : $qS = q + q^2 + \dots + q^{n+1}$.`, r`On soustrait les deux égalités. Les termes de $q$ à $q^n$ se détruisent : $S - qS = 1 - q^{n+1}$.`, r`On met $S$ en facteur dans cette différence : $(1 - q)S = 1 - q^{n+1}$.`, r`On divise les deux membres par $1 - q$, ce qui donne la formule.`],
m: r`Multiplier par $q$ décale tous les termes d'un cran : la soustraction les fait disparaître.`,
u: [[r`que $q \neq 1$`, 5, r`Que se passerait-il pour $q = 1$, étape par étape ?`, r`On ne peut diviser par $1 - q$ que s'il n'est pas nul. Pour $q = 1$, les étapes précédentes restent vraies, mais elles donnent seulement $0 = 0$.`]]
}),
injective: () => ({
n: 'composée injective', s: r`Soient $f : E \to F$ et $g : F \to G$ telles que $g \circ f$ est injective. On veut démontrer que $f$ est injective.`,
e: [r`Soient $x$ et $x'$ dans $E$ tels que $f(x) = f(x')$.`, r`On applique $g$ aux deux membres de cette égalité : $g(f(x)) = g(f(x'))$.`, r`On reconnaît la composée : $(g \circ f)(x) = (g \circ f)(x')$.`, r`Comme $g \circ f$ est injective, on en déduit $x = x'$.`, r`On a montré que $f(x) = f(x')$ entraîne $x = x'$ : $f$ est injective.`],
m: r`Pour montrer que $f$ est injective, on part toujours de $f(x) = f(x')$.`,
u: [[r`l'hypothèse de l'énoncé, « $g \circ f$ est injective »`, 4, r`À quelle étape passe-t-on d'une égalité d'images à une égalité d'antécédents ?`, r`C'est l'injectivité de $g \circ f$ qui permet de passer de l'égalité des images à $x = x'$. Les étapes 2 et 3 sont vraies pour toutes les applications.`]]
}),
surjective: () => ({
n: 'composée surjective', s: r`Soient $f : E \to F$ et $g : F \to G$ telles que $g \circ f$ est surjective. On veut démontrer que $g$ est surjective.`,
e: [r`Soit $z$ un élément quelconque de $G$. On cherche un antécédent de $z$ par $g$.`, r`Comme $g \circ f$ est surjective, il existe $x \in E$ tel que $(g \circ f)(x) = z$.`, r`Avec cet élément $x$, on pose $y = f(x)$. C'est un élément de $F$.`, r`On calcule $g(y) = g(f(x)) = z$ : $y$ est un antécédent de $z$ par $g$.`, r`Tout élément de $G$ a donc un antécédent par $g$ : $g$ est surjective.`],
m: r`Pour montrer que $g$ est surjective, on part d'un élément quelconque de l'ensemble d'arrivée.`,
u: [[r`l'hypothèse de l'énoncé, « $g \circ f$ est surjective »`, 2, r`À quelle étape affirme-t-on qu'un antécédent existe ?`, r`C'est la surjectivité de $g \circ f$ qui donne l'existence de $x$. La suite n'est qu'un calcul.`]]
}),
triangulaire: () => ({
n: 'inégalité triangulaire', s: r`Soient $x$ et $y$ deux réels. On veut démontrer que $|x + y| \le |x| + |y|$.`,
e: [r`On développe les carrés des deux membres : $(|x| + |y|)^2 = x^2 + 2|xy| + y^2$ et $|x + y|^2 = x^2 + 2xy + y^2$.`, r`On soustrait ces deux expressions : la différence vaut $2(|xy| - xy)$.`, r`Cette différence est positive ou nulle, car $xy \le |xy|$.`, r`On a donc $|x + y|^2 \le (|x| + |y|)^2$.`, r`Comme $|x + y|$ et $|x| + |y|$ sont positifs, ils sont rangés dans le même ordre que leurs carrés : $|x + y| \le |x| + |y|$.`],
m: r`Pour comparer deux nombres positifs, on peut comparer leurs carrés.`,
u: [
[r`que la fonction carré est croissante sur $[0 ; +\infty[$`, 5, r`Où passe-t-on d'une inégalité entre carrés à une inégalité entre nombres ?`, r`On passe des carrés aux nombres. Sans la positivité, ce passage serait faux : $1^2 \le (-2)^2$, mais $1 > -2$.`],
[r`qu'un nombre est toujours inférieur ou égal à sa valeur absolue`, 3, r`De quel signe est $|xy| - xy$, et pourquoi ?`, r`On applique cette propriété au nombre $xy$ : $xy \le |xy|$, donc $|xy| - xy \ge 0$.`]
]
}),
recurrence: () => ({
n: 'principe de récurrence', s: r`On suppose que $P(n_0)$ est vraie et que, pour tout $n \ge n_0$, $P(n)$ entraîne $P(n + 1)$. On veut démontrer que $P(n)$ est vraie pour tout $n \ge n_0$.`,
e: [r`Par l'absurde, on suppose que l'ensemble $A$ des entiers $n \ge n_0$ tels que $P(n)$ soit fausse n'est pas vide.`, r`Une partie non vide de $\mathbb{N}$ a un plus petit élément : on note $m$ celui de $A$.`, r`Comme $P(n_0)$ est vraie, cet entier $m$ n'est pas égal à $n_0$ : $m > n_0$.`, r`On a donc $m - 1 \ge n_0$. De plus, $m - 1 \notin A$, car $m$ est le plus petit élément de $A$ : $P(m - 1)$ est vraie.`, r`$P(m - 1)$ entraîne $P(m)$, donc $P(m)$ est vraie.`, r`Or $m \in A$, donc $P(m)$ est fausse : c'est une contradiction.`],
m: r`On regarde le premier rang où la propriété serait fausse.`,
u: [
[r`l'initialisation`, 3, r`L'initialisation est la propriété $P(n_0)$. Où intervient-elle ?`, r`$P(n_0)$ vraie donne $n_0 \notin A$, donc $m > n_0$. Sans elle, $m = n_0$ serait possible et l'entier $m - 1$ ne serait pas concerné par l'hérédité.`],
[r`l'hérédité`, 5, r`L'hérédité fait passer d'un rang au rang suivant.`, r`On passe de $P(m - 1)$ à $P(m)$ : c'est l'hérédité au rang $m - 1$.`],
[r`que toute partie non vide de $\mathbb{N}$ a un plus petit élément`, 2, r`Où introduit-on un plus petit élément ?`, r`Cette propriété donne $m$. Elle est propre aux entiers naturels : $]0 ; 1]$ n'a pas de plus petit élément.`]
]
}),
unicite: () => ({
n: 'unicité de la limite', s: r`On suppose que $u_n \to \ell$ et $u_n \to \ell'$. On veut démontrer que $\ell = \ell'$.`,
e: [r`Par l'absurde, on suppose $\ell \neq \ell'$, et on pose $\varepsilon = \dfrac{|\ell - \ell'|}{3}$, qui est strictement positif.`, r`On applique les deux définitions avec ce $\varepsilon$ : il existe $N_1$ et $N_2$ tels que $|u_n - \ell| \le \varepsilon$ pour $n \ge N_1$ et $|u_n - \ell'| \le \varepsilon$ pour $n \ge N_2$.`, r`On choisit un entier $n$ qui convient pour les deux : $n = \max(N_1, N_2)$.`, r`Pour ce $n$, l'inégalité triangulaire donne $|\ell - \ell'| \le |\ell - u_n| + |u_n - \ell'| \le 2\varepsilon$.`, r`On remplace $\varepsilon$ par sa valeur dans cette majoration : $|\ell - \ell'| \le \dfrac{2}{3}|\ell - \ell'|$.`, r`On divise par $|\ell - \ell'| > 0$ : on obtient $1 \le \dfrac{2}{3}$. C'est une contradiction.`],
m: r`Un terme de la suite ne peut pas être très près de deux nombres éloignés.`,
u: [
[r`que la suite converge vers $\ell$ et vers $\ell'$`, 2, r`Où apparaissent les rangs $N_1$ et $N_2$ ?`, r`C'est la définition de la limite, appliquée deux fois avec le même $\varepsilon$, qui donne $N_1$ et $N_2$.`],
[r`que $|u_n - \ell| \le \varepsilon$ et $|u_n - \ell'| \le \varepsilon$ pour un même entier $n$`, 4, r`Où ces deux majorations sont-elles ajoutées ?`, r`L'étape 3 choisit $n$ pour que les deux majorations soient vraies. L'étape 4 les ajoute : $\varepsilon + \varepsilon = 2\varepsilon$.`]
]
}),
monotone: () => ({
n: 'limite monotone', s: r`Soit $(u_n)$ une suite réelle croissante et majorée. On veut démontrer qu'elle converge.`,
e: [r`L'ensemble des termes $u_n$ est non vide et majoré : il a une borne supérieure $\ell$.`, r`Soit $\varepsilon > 0$. Comme $\ell$ est le plus petit des majorants, $\ell - \varepsilon$ n'est pas un majorant.`, r`Il existe donc un rang $N$ tel que $u_N > \ell - \varepsilon$.`, r`Pour tout $n \ge N$, on a alors $u_n \ge u_N > \ell - \varepsilon$.`, r`Comme de plus $u_n \le \ell$, on obtient $|u_n - \ell| \le \varepsilon$ pour tout $n \ge N$ : $u_n \to \ell$.`],
m: r`La limite est la borne supérieure de l'ensemble des termes.`,
u: [
[r`que la suite est majorée`, 1, r`Que faut-il pour avoir une borne supérieure ?`, r`Une partie non vide de $\mathbb{R}$ a une borne supérieure si elle est majorée. Sans cette hypothèse, $u_n = n$ tend vers $+\infty$.`],
[r`que la suite est croissante`, 4, r`Où compare-t-on $u_n$ et $u_N$ ?`, r`$n \ge N$ donne $u_n \ge u_N$ parce que la suite est croissante. Sans cette hypothèse, $u_n = (-1)^n$ est majorée mais diverge.`]
]
}),
bornee: () => ({
n: 'suite convergente donc bornée', s: r`Soit $(u_n)$ une suite réelle qui converge vers $\ell$. On veut démontrer qu'elle est bornée.`,
e: [r`On applique la définition de la limite avec $\varepsilon = 1$ : il existe $N \in \mathbb{N}^*$ tel que $|u_n - \ell| \le 1$ pour tout $n \ge N$.`, r`Pour ces indices $n$, l'inégalité triangulaire donne $|u_n| \le |\ell| + 1$.`, r`Il reste les termes $u_0, \dots, u_{N-1}$. On note $K$ la plus grande de leurs valeurs absolues.`, r`On réunit les deux majorations en posant $M = \max(K, |\ell| + 1)$.`, r`Ainsi $|u_n| \le M$ pour tout $n \in \mathbb{N}$ : la suite est bornée.`],
m: r`On contrôle tous les termes à partir d'un rang, et les premiers sont en nombre fini.`,
u: [
[r`qu'il n'y a qu'un nombre fini de termes avant le rang $N$`, 3, r`Où s'occupe-t-on des premiers termes ?`, r`Les termes $u_0, \dots, u_{N-1}$ sont en nombre fini : $K$ existe. Pour une infinité de nombres, le maximum pourrait ne pas exister.`],
[r`que la suite converge`, 1, r`D'où vient le rang $N$ ?`, r`C'est la convergence qui donne le rang $N$, avec le choix $\varepsilon = 1$.`]
]
}),
somme: () => {
const [a, b] = pick([[2, 3], [2, 5], [2, 7], [3, 5], [3, 7], [5, 7]]), P = a * b;
return {
n: 'irrationalité d\'une somme de racines', s: r`On sait que $\sqrt{${P}}$ est irrationnel. On veut démontrer que $\sqrt{${a}} + \sqrt{${b}}$ est irrationnel.`,
e: [r`Par l'absurde, on suppose que $s = \sqrt{${a}} + \sqrt{${b}}$ est rationnel.`, r`On élève $s$ au carré : $s^2 = ${a + b} + 2\sqrt{${P}}$.`, r`On isole la racine dans cette égalité : $\sqrt{${P}} = \dfrac{s^2 - ${a + b}}{2}$.`, r`Le membre de droite est rationnel, comme $s$ : on obtient que $\sqrt{${P}}$ est rationnel.`, r`C'est contraire à ce que l'on sait. Donc $\sqrt{${a}} + \sqrt{${b}}$ est irrationnel.`],
m: r`Une somme de deux irrationnels peut être rationnelle : il faut un vrai argument, ici le carré.`,
u: [
[r`que les sommes, produits et quotients de rationnels sont rationnels`, 4, r`Où affirme-t-on qu'une expression est rationnelle, sans que ce soit une hypothèse ?`, r`$s$ est rationnel, donc $s^2$, $s^2 - ${a + b}$ et sa moitié le sont aussi.`],
[r`que $\sqrt{${P}}$ est irrationnel`, 5, r`Où se trouve la contradiction ?`, r`La preuve aboutit à « $\sqrt{${P}}$ est rationnel ». La contradiction vient de l'irrationalité de $\sqrt{${P}}$.`]
]
};
},
tvi: () => ({
n: 'théorème des valeurs intermédiaires', s: r`Soit $f$ une fonction continue sur $[a ; b]$, avec $f(a) < 0 < f(b)$. On veut démontrer que $f$ s'annule sur $[a ; b]$.`,
e: [r`On pose $a_0 = a$ et $b_0 = b$. On a bien $f(a_0) \le 0 \le f(b_0)$.`, r`À partir de $[a_n ; b_n]$, on coupe en deux et on garde la moitié $[a_{n+1} ; b_{n+1}]$ pour laquelle $f(a_{n+1}) \le 0 \le f(b_{n+1})$.`, r`La longueur est divisée par $2$ à chaque découpage : $b_n - a_n = \dfrac{b - a}{2^n}$, qui tend vers $0$.`, r`Comme $(a_n)$ est croissante, $(b_n)$ décroissante et que leur différence tend vers $0$, elles ont une même limite $c \in [a ; b]$.`, r`En ce point $c$, on a $f(a_n) \to f(c)$ et $f(b_n) \to f(c)$.`, r`On passe à la limite dans $f(a_n) \le 0 \le f(b_n)$ : $f(c) \le 0 \le f(c)$, donc $f(c) = 0$.`],
m: r`On conserve le changement de signe à chaque étape, et la continuité permet de conclure à la limite.`,
u: [
[r`que $f$ est continue`, 5, r`Compare avec $f(x) = -1$ sur $[0 ; 1[$ et $f(1) = 1$ : quelle étape échoue ?`, r`$a_n \to c$ entraîne $f(a_n) \to f(c)$ parce que $f$ est continue en $c$. Les étapes précédentes restent vraies pour une fonction discontinue.`],
[r`le théorème des suites adjacentes`, 4, r`Quelles sont les hypothèses de ce théorème ?`, r`L'étape 4 vérifie les trois hypothèses : une suite croissante, une suite décroissante, une différence qui tend vers $0$. Le théorème donne la limite commune.`],
[r`que les inégalités larges passent à la limite`, 6, r`Où utilise-t-on des inégalités vraies pour tout $n$ ?`, r`$f(a_n) \le 0$ pour tout $n$ donne $f(c) \le 0$. Une inégalité stricte serait devenue large.`]
]
}),
bolzano: () => ({
n: 'théorème de Bolzano-Weierstrass', s: r`Soit $(u_n)$ une suite réelle bornée. On veut démontrer qu'elle a une suite extraite convergente.`,
e: [r`Il existe un segment $[a_0 ; b_0]$ qui contient tous les termes de la suite.`, r`On coupe ce segment en deux. L'une des moitiés contient $u_n$ pour une infinité d'indices $n$. On recommence avec elle : on obtient des segments emboîtés $[a_k ; b_k]$.`, r`Dans chacun de ces segments $[a_k ; b_k]$, on choisit un terme $u_{\varphi(k)}$, avec $\varphi(k + 1) > \varphi(k)$.`, r`La suite extraite ainsi construite vérifie $a_k \le u_{\varphi(k)} \le b_k$.`, r`Les deux suites qui l'encadrent sont adjacentes, car $b_k - a_k = \dfrac{b_0 - a_0}{2^k} \to 0$ : elles ont une même limite $\ell$.`, r`D'après le théorème des gendarmes, $u_{\varphi(k)} \to \ell$.`],
m: r`On coupe en deux et on garde une moitié qui contient une infinité de termes.`,
u: [
[r`que la suite est bornée`, 1, r`Que se passerait-il pour $u_n = n$ ?`, r`Un segment contient tous les termes parce que la suite est bornée. Pour $u_n = n$, on ne pourrait même pas commencer.`],
[r`que chaque segment contient une infinité de termes`, 3, r`Pourquoi peut-on toujours trouver un indice plus grand que le précédent ?`, r`Parmi une infinité d'indices, il y en a toujours un plus grand que $\varphi(k)$ : on peut imposer $\varphi(k + 1) > \varphi(k)$.`]
]
}),
rolle: () => ({
n: 'théorème de Rolle', s: r`Soit $f$ continue sur $[a ; b]$, dérivable sur $]a ; b[$, avec $f(a) = f(b)$. On veut démontrer qu'il existe $c \in\ ]a ; b[$ tel que $f'(c) = 0$.`,
e: [r`$f$ atteint son minimum $m$ et son maximum $M$ sur $[a ; b]$.`, r`Si $m = M$, $f$ est constante et tout $c \in\ ]a ; b[$ convient. On suppose désormais $m < M$.`, r`L'un au moins de ces deux nombres est différent de la valeur commune $f(a) = f(b)$ : il est atteint en un point $c$ **intérieur**. On suppose que c'est $M$ ; l'autre cas est identique.`, r`Comme $f(c)$ est le maximum, $\dfrac{f(x) - f(c)}{x - c}$ est négatif ou nul à droite de $c$, positif ou nul à gauche de $c$.`, r`Ce quotient tend vers $f'(c)$ des deux côtés : $f'(c) \le 0$ et $f'(c) \ge 0$.`, r`Ces deux inégalités donnent $f'(c) = 0$.`],
m: r`À un extremum intérieur, le taux d'accroissement change de signe.`,
u: [
[r`que $f$ est continue sur le segment $[a ; b]$`, 1, r`Quel théorème garantit que $f$ a un maximum ?`, r`C'est le théorème des bornes atteintes. Il demande la continuité sur tout le segment, bornes comprises.`],
[r`que $f(a) = f(b)$`, 3, r`Pour $f(x) = x$ sur $[0 ; 1]$, où se trouvent le minimum et le maximum ?`, r`Comme $f(a) = f(b)$, un extremum différent de cette valeur ne peut pas être atteint au bord. Pour $f(x) = x$ sur $[0 ; 1]$, les deux extremums sont au bord.`],
[r`que $f$ est dérivable en $c$`, 5, r`Pour $f(x) = -|x|$ sur $[-1 ; 1]$, quelle étape échoue ?`, r`La dérivabilité donne une **même** limite à droite et à gauche. Pour $-|x|$ en $0$, on aurait $-1$ d'un côté et $1$ de l'autre.`]
]
}),
taf: () => ({
n: 'théorème des accroissements finis', s: r`Soit $f$ continue sur $[a ; b]$ et dérivable sur $]a ; b[$. On veut démontrer qu'il existe $c \in\ ]a ; b[$ tel que $f(b) - f(a) = f'(c)(b - a)$.`,
e: [r`On note $\tau = \dfrac{f(b) - f(a)}{b - a}$ la pente de la corde.`, r`Avec ce nombre $\tau$, on définit $g(x) = f(x) - \tau(x - a)$ sur $[a ; b]$.`, r`Comme $f$, cette fonction $g$ est continue sur $[a ; b]$ et dérivable sur $]a ; b[$. De plus, $g(a) = f(a)$ et $g(b) = f(b) - \tau(b - a) = f(a)$.`, r`Toutes les hypothèses sont vérifiées : il existe $c \in\ ]a ; b[$ tel que $g'(c) = 0$.`, r`On calcule $g'(c) = f'(c) - \tau$. Ainsi $f'(c) = \tau$, c'est-à-dire $f(b) - f(a) = f'(c)(b - a)$.`],
m: r`On retranche une fonction affine pour se ramener à deux valeurs égales au bord.`,
u: [
[r`le théorème de Rolle`, 4, r`Quelle est la conclusion du théorème de Rolle ?`, r`On applique Rolle à $g$, et non à $f$. L'étape précédente sert à vérifier ses hypothèses.`],
[r`la valeur de $\tau$ pour obtenir deux valeurs égales au bord`, 3, r`Pour quelle égalité ce choix de $\tau$ est-il fait ?`, r`$\tau(b - a) = f(b) - f(a)$ donne $g(b) = g(a)$. C'est la seule valeur de $\tau$ pour laquelle cette égalité est vraie.`]
]
}),
cauchy: () => ({
n: 'inégalité de Cauchy-Schwarz', s: r`Soient $u$ et $v$ deux vecteurs du plan. On veut démontrer que $|\langle u, v \rangle| \le \|u\| \times \|v\|$.`,
e: [r`Si $v = \vec{0}$, les deux membres sont nuls. On suppose désormais $v \neq \vec{0}$.`, r`Pour $t \in \mathbb{R}$, on pose $P(t) = \|u + tv\|^2$ et on développe : $P(t) = \|v\|^2t^2 + 2\langle u, v \rangle t + \|u\|^2$.`, r`Le coefficient de $t^2$ n'est pas nul : $P$ est un trinôme du second degré.`, r`Ce trinôme ne prend que des valeurs positives ou nulles, donc son discriminant vérifie $\Delta \le 0$.`, r`On calcule ce discriminant : $4\langle u, v \rangle^2 - 4\|u\|^2\|v\|^2 \le 0$, soit $\langle u, v \rangle^2 \le \|u\|^2\|v\|^2$.`, r`On prend la racine carrée des deux membres : $|\langle u, v \rangle| \le \|u\| \times \|v\|$.`],
m: r`Un trinôme toujours positif ou nul ne peut pas avoir deux racines distinctes.`,
u: [
[r`que $v \neq \vec{0}$`, 3, r`Que devient $P(t)$ quand $v = \vec{0}$ ?`, r`$\|v\|^2 \neq 0$ parce que $v \neq \vec{0}$. Sinon, $P$ serait constant et n'aurait pas de discriminant.`],
[r`que le carré d'une norme est positif ou nul`, 4, r`Pourquoi $P(t)$ n'est-il jamais strictement négatif ?`, r`$P(t) = \|u + tv\|^2 \ge 0$ pour tout $t$. Un trinôme à discriminant strictement positif prendrait des valeurs strictement négatives.`]
]
}),
rang: () => ({
n: 'théorème du rang', s: r`Soit $E$ un espace vectoriel de dimension finie $n$ et $u : E \to F$ une application linéaire. On veut démontrer que $n = \dim \text{Ker}(u) + \text{rg}(u)$.`,
e: [r`On choisit une base $(e_1, \dots, e_k)$ de $\text{Ker}(u)$.`, r`On la complète en une base $(e_1, \dots, e_n)$ de $E$.`, r`Les images des vecteurs de cette base de $E$ engendrent $\text{Im}(u)$. Les $k$ premières sont nulles : il reste $u(e_{k+1}), \dots, u(e_n)$.`, r`Pour montrer que ces $n - k$ images sont libres, on suppose $\displaystyle\sum_{i=k+1}^{n} \mu_iu(e_i) = 0$. Alors $v = \displaystyle\sum_{i=k+1}^{n} \mu_ie_i$ est dans $\text{Ker}(u)$.`, r`Ce vecteur $v$ est donc aussi une combinaison de $e_1, \dots, e_k$. Par unicité des coordonnées dans la base de $E$, tous les $\mu_i$ sont nuls.`, r`Ces $n - k$ images forment une base de $\text{Im}(u)$, donc $\text{rg}(u) = n - k$.`],
m: r`On part d'une base du noyau et on la complète. Les images des vecteurs ajoutés forment une base de l'image.`,
u: [
[r`le théorème de la base incomplète`, 2, r`Ce théorème agrandit une famille libre.`, r`Une famille libre d'un espace de dimension finie se complète en une base : c'est ici que sert la dimension finie de $E$.`],
[r`que $u(e_1) = \dots = u(e_k) = 0$`, 3, r`Où certaines images disparaissent-elles ?`, r`Les vecteurs $e_1, \dots, e_k$ sont dans le noyau : leurs images sont nulles et n'aident pas à engendrer $\text{Im}(u)$.`],
[r`que la famille $(e_1, \dots, e_n)$ est libre`, 5, r`Où conclut-on que des coefficients sont nuls ?`, r`Les deux écritures de $v$ utilisent des vecteurs différents d'une même famille libre : tous les coefficients sont nuls.`]
]
}),
bornes: () => ({
n: 'fonction continue sur un segment majorée', s: r`Soit $f$ une fonction continue sur le segment $[a ; b]$. On veut démontrer que $f$ est majorée.`,
e: [r`Par l'absurde, on suppose que $f$ n'est pas majorée : pour tout $n \in \mathbb{N}$, il existe $x_n \in [a ; b]$ tel que $f(x_n) \ge n$.`, r`La suite $(x_n)$ ainsi définie est bornée : on peut en extraire une suite $(x_{\varphi(k)})$ qui converge vers un réel $c$.`, r`On a $a \le x_{\varphi(k)} \le b$ pour tout $k$, donc cette limite $c$ est dans $[a ; b]$.`, r`En ce point $c$ de $[a ; b]$, on a alors $f(x_{\varphi(k)}) \to f(c)$ : la suite $\big(f(x_{\varphi(k)})\big)$ est convergente.`, r`Or $f(x_{\varphi(k)}) \ge \varphi(k) \ge k$ : cette même suite tend vers $+\infty$. C'est une contradiction.`],
m: r`Bolzano-Weierstrass donne un point $c$, le segment garantit que $f$ y est définie, la continuité donne la contradiction.`,
u: [
[r`le théorème de Bolzano-Weierstrass`, 2, r`Ce théorème s'applique à une suite bornée.`, r`$(x_n)$ est bornée, puisque ses termes sont dans $[a ; b]$. Le théorème donne une suite extraite convergente.`],
[r`que l'intervalle contient ses bornes $a$ et $b$`, 3, r`Pour $f(x) = \dfrac{1}{x}$ sur $]0 ; 1]$, vers quoi tendrait $(x_n)$ ?`, r`Une limite conserve les inégalités larges : $c \in [a ; b]$. Sur $]0 ; 1]$, la limite pourrait être $0$, où $f(x) = \frac{1}{x}$ n'est pas définie.`],
[r`que $f$ est continue`, 4, r`Où passe-t-on de $x_{\varphi(k)} \to c$ à une limite d'images ?`, r`La continuité de $f$ en $c$ donne $f(x_{\varphi(k)}) \to f(c)$.`]
]
}),
produit: () => ({
n: 'suite bornée fois suite de limite nulle', s: r`On suppose que $u_n \to 0$ et que $(v_n)$ est bornée. On veut démontrer que $u_nv_n \to 0$.`,
e: [r`Comme $(v_n)$ est bornée, il existe $M > 0$ tel que $|v_n| \le M$ pour tout $n$.`, r`Soit $\varepsilon > 0$. À l'aide de ce $M$, on pose $\varepsilon' = \dfrac{\varepsilon}{M}$, qui est strictement positif.`, r`On applique la définition de $u_n \to 0$ avec $\varepsilon'$ : il existe $N$ tel que $|u_n| \le \varepsilon'$ pour tout $n \ge N$.`, r`À partir de ce rang $N$, on a $|u_nv_n| \le \varepsilon' \times M = \varepsilon$.`, r`Un tel rang existe pour tout $\varepsilon > 0$ : $u_nv_n \to 0$.`],
m: r`On choisit $\varepsilon'$ à la fin de la recherche, mais on l'écrit au début de la rédaction.`,
u: [
[r`que $u_n \to 0$`, 3, r`D'où vient le rang $N$ ?`, r`C'est la définition de la limite, avec $\varepsilon'$ à la place de $\varepsilon$, qui donne le rang $N$.`],
[r`que $(v_n)$ est bornée`, 1, r`Avec $u_n = \dfrac{1}{n}$ et $v_n = n^2$, qu'est-ce qui n'existe pas ?`, r`L'existence de $M$ est exactement cette hypothèse. Il faut que $M$ ne dépende pas de $n$ : sinon, $\varepsilon'$ et $N$ en dépendraient aussi.`]
]
})
};
const LISTE_PRF = {
1: ['racine', 'premiers', 'geometrique', 'injective', 'surjective', 'triangulaire'], 2: ['triangulaire', 'recurrence', 'unicite', 'monotone', 'bornee', 'somme', 'produit', 'racine'],
3: ['tvi', 'bolzano', 'rolle', 'taf', 'cauchy', 'unicite', 'monotone'], 4: ['rang', 'bornes', 'bolzano', 'rolle', 'cauchy', 'tvi']
};
const ordrePRF = (tier) => () => { const p = PREUVES_PRF[pick(LISTE_PRF[tier])](); return G._orderQuestion({ titre: `Ordonner une preuve : ${p.n}`, competence: 'Reconstituer une démonstration classique', sujet: p.s, etapes: p.e, retenir: p.m }); };
const usagePRF = (tier) => () => {
const p = PREUVES_PRF[pick(LISTE_PRF[tier])](), [quoi, k, ind, expl] = pick(p.u);
return exo({
title: 'Où sert cette hypothèse ?', skill: 'Repérer l\'étape où une hypothèse est utilisée',
statement: `${p.s} Voici la preuve.\n\n${p.e.map((x, i) => `**Étape ${i + 1}.** ${x}`).join('\n\n')}\n\n**À quelle étape utilise-t-on ${quoi.replace(/,$/, '')} ?**\n\n*Écrire seulement le numéro de l'étape.*`,
answer: String(k), acceptedAnswers: [`étape ${k}`], placeholder: 'Numéro de l\'étape',
hint1: 'Une hypothèse peut être rappelée à une étape et n\'être utilisée que plus loin. Demande-toi quelle étape deviendrait fausse sans elle.', hint2: ind,
solution: `C'est l'**étape ${k}**. ${expl}\n\n**Méthode.** On relit chaque étape en se demandant : « pourquoi a-t-on le droit d'écrire cela ? »`
});
};
const TROUS_PRF = {
racine: () => {
const n = pick([2, 3, 5, 7]);
return {
s: r`On veut démontrer que $\sqrt{${n}}$ est irrationnel.`, t: r`On suppose $\sqrt{${n}} = \dfrac{p}{q}$, avec $p, q \in \mathbb{N}^*$, où l'on peut choisir **(1)**. Alors $p^2 = ${n}q^2$, donc $${n}$ divise $p^2$. On en déduit que $${n}$ divise $p$, car **(2)**. On écrit $p = ${n}m$, d'où $q^2 = ${n}m^2$ : de même, $${n}$ divise $q$. On conclut que **(3)**.`,
j: [r`une fraction irréductible`, r`$${n}$ est un nombre premier`, r`$p$ et $q$ ont un diviseur commun : c'est une contradiction`],
f: [[r`$p$ et $q$ premiers`, r`Une fraction irréductible n'est pas formée de deux nombres premiers : $\frac{4}{9}$ est irréductible.`], [r`$${n}$ n'est pas le carré d'un entier`, r`Cet argument ne suffit pas pour la divisibilité : $12$ n'est pas un carré, $12$ divise $6^2$, mais $12$ ne divise pas $6$.`]]
};
},
premiers: () => ({
s: r`On veut démontrer qu'il existe une infinité de nombres premiers.`, t: r`On suppose que $p_1, \dots, p_n$ sont tous les nombres premiers. On pose $N = p_1 \cdots p_n + 1$. Comme $N \ge 2$, on sait que **(1)**. Ce nombre divise le produit $p_1 \cdots p_n$, car **(2)**. Il divise donc la différence $N - p_1 \cdots p_n$. C'est impossible, car **(3)**.`,
j: [r`$N$ a un diviseur premier`, r`c'est l'un des $p_i$`, r`cette différence vaut $1$`],
f: [[r`$N$ est un nombre premier`, r`C'est faux en général : $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30\,031 = 59 \times 509$.`], [r`cette différence vaut $0$`, r`$N - p_1 \cdots p_n = 1$. D'ailleurs, tout entier divise $0$ : il n'y aurait pas de contradiction.`]]
}),
injective: () => ({
s: r`Soient $f : E \to F$ et $g : F \to G$ telles que $g \circ f$ est injective. On veut démontrer que $f$ est injective.`, t: r`Soient $x$ et $x'$ dans $E$ tels que **(1)**. On applique $g$ : on obtient **(2)**. Comme $g \circ f$ est injective, **(3)**. Donc $f$ est injective.`,
j: [r`$f(x) = f(x')$`, r`$g(f(x)) = g(f(x'))$`, r`on a $x = x'$`],
f: [[r`$x \neq x'$`, r`On ne pourrait rien en tirer en appliquant $g$ : deux éléments différents peuvent avoir la même image.`], [r`$g$ est injective`, r`On ne le sait pas, et c'est faux en général.`]]
}),
monotone: () => ({
s: r`Soit $(u_n)$ une suite croissante et majorée. On veut démontrer qu'elle converge.`, t: r`L'ensemble des termes est non vide et majoré : on note $\ell$ **(1)**. Soit $\varepsilon > 0$. Il existe $N$ tel que $u_N > \ell - \varepsilon$, car **(2)**. Pour $n \ge N$, on a $u_n \ge u_N$, car **(3)**. Ainsi $\ell - \varepsilon < u_n \le \ell$, donc $|u_n - \ell| \le \varepsilon$.`,
j: [r`sa borne supérieure`, r`$\ell - \varepsilon$ n'est pas un majorant`, r`la suite est croissante`],
f: [[r`son plus grand élément`, r`Il n'existe pas toujours : $u_n = 1 - \frac{1}{n + 1}$ n'a pas de plus grand terme.`], [r`$u_n$ tend vers $\ell$`, r`C'est ce que l'on veut démontrer : on ne peut pas l'utiliser.`]]
}),
unicite: () => ({
s: r`On suppose que $u_n \to \ell$, que $u_n \to \ell'$, et que $\ell \neq \ell'$. On cherche une contradiction.`, t: r`On choisit **(1)**. Il existe $N_1$ et $N_2$ tels que $|u_n - \ell| \le \varepsilon$ pour $n \ge N_1$ et $|u_n - \ell'| \le \varepsilon$ pour $n \ge N_2$. Pour avoir les deux inégalités, on prend **(2)**. L'inégalité triangulaire donne **(3)**, ce qui est impossible.`,
j: [r`$\varepsilon = \dfrac{|\ell - \ell'|}{3}$`, r`$n = \max(N_1, N_2)$`, r`$|\ell - \ell'| \le 2\varepsilon = \dfrac{2}{3}|\ell - \ell'|$`],
f: [[r`$\varepsilon = |\ell - \ell'|$`, r`Avec ce choix, on obtiendrait $|\ell - \ell'| \le 2|\ell - \ell'|$, qui est toujours vrai.`], [r`$n = \min(N_1, N_2)$`, r`Avec le minimum, l'une des deux inégalités pourrait être fausse.`]]
}),
tvi: () => ({
s: r`Soit $f$ continue sur $[a ; b]$, avec $f(a) < 0 < f(b)$. Une dichotomie donne $(a_n)$ croissante et $(b_n)$ décroissante, avec $f(a_n) \le 0 \le f(b_n)$ et $b_n - a_n = \dfrac{b - a}{2^n}$.`, t: r`Les deux suites ont une même limite $c$, car **(1)**. De plus, $f(a_n) \to f(c)$ et $f(b_n) \to f(c)$, car **(2)**. En passant à la limite dans $f(a_n) \le 0 \le f(b_n)$, on obtient **(3)**. Donc $f(c) = 0$.`,
j: [r`elles sont adjacentes`, r`$f$ est continue en $c$`, r`$f(c) \le 0$ et $f(c) \ge 0$`],
f: [[r`elles sont bornées`, r`Une suite bornée peut diverger : ce n'est pas assez pour avoir une limite.`], [r`$f$ est croissante`, r`Rien ne le dit dans l'énoncé, et cela ne donnerait pas la limite de $f(a_n)$.`]]
}),
bolzano: () => ({
s: r`Soit $(u_n)$ une suite bornée. On veut démontrer qu'elle a une suite extraite convergente.`, t: r`On part d'un segment qui contient tous les termes. À chaque étape, on le coupe en deux et on garde une moitié qui contient **(1)**. Dans le $k$-ième segment $[a_k ; b_k]$, on choisit un terme $u_{\varphi(k)}$, en imposant **(2)**. Alors $a_k \le u_{\varphi(k)} \le b_k$. Comme **(3)**, le théorème des gendarmes permet de conclure.`,
j: [r`$u_n$ pour une infinité d'indices $n$`, r`$\varphi(k + 1) > \varphi(k)$`, r`$(a_k)$ et $(b_k)$ sont adjacentes`],
f: [[r`au moins un terme de la suite`, r`Avec un seul terme, on ne pourrait pas continuer à choisir des indices de plus en plus grands.`], [r`$u_{\varphi(k+1)} \ge u_{\varphi(k)}$`, r`La suite extraite n'a pas besoin d'être croissante : ce sont les **indices** qui doivent augmenter.`]]
}),
rolle: () => ({
s: r`Soit $f$ continue sur $[a ; b]$, dérivable sur $]a ; b[$, non constante, avec $f(a) = f(b)$. On veut démontrer que $f'$ s'annule sur $]a ; b[$.`, t: r`$f$ atteint son minimum et son maximum, car **(1)**. L'un des deux est atteint en un point $c \in\ ]a ; b[$, car **(2)**. Si c'est le maximum, $\dfrac{f(x) - f(c)}{x - c}$ est positif ou nul à gauche de $c$ et négatif ou nul à droite. Ce quotient tend vers $f'(c)$ des deux côtés. On conclut $f'(c) = 0$, car **(3)**.`,
j: [r`$f$ est continue sur un segment`, r`$f(a) = f(b)$ et $f$ n'est pas constante`, r`$f'(c)$ est à la fois positif ou nul et négatif ou nul`],
f: [[r`$f$ est dérivable sur $]a ; b[$`, r`Cela ne suffit pas pour avoir un maximum : $\frac{1}{x}$ est dérivable sur $]0 ; 1[$ et n'est pas majorée.`], [r`$f'$ est continue`, r`Ce n'est pas supposé, et la preuve n'en a pas besoin.`]]
}),
cauchy: () => ({
s: r`Soient $u$ et $v \neq \vec{0}$ deux vecteurs. On veut démontrer que $|\langle u, v \rangle| \le \|u\| \times \|v\|$.`, t: r`On pose $P(t) = \|u + tv\|^2 = \|v\|^2t^2 + 2\langle u, v \rangle t + \|u\|^2$. C'est un trinôme du second degré, car **(1)**. Pour tout $t$, **(2)**. On en déduit que **(3)**. En calculant $\Delta = 4\langle u, v \rangle^2 - 4\|u\|^2\|v\|^2$, on obtient l'inégalité.`,
j: [r`$\|v\|^2 \neq 0$`, r`$P(t) \ge 0$`, r`$\Delta \le 0$`],
f: [[r`$P(t) > 0$`, r`$P$ peut s'annuler : c'est le cas quand $u$ et $v$ sont colinéaires.`], [r`$\Delta \ge 0$`, r`Un trinôme à discriminant strictement positif change de signe, ce qui est exclu ici.`]]
}),
rang: () => ({
s: r`Soit $E$ de dimension $n$ et $u : E \to F$ linéaire. On complète une base $(e_1, \dots, e_k)$ de $\text{Ker}(u)$ en une base $(e_1, \dots, e_n)$ de $E$.`, t: r`Les vecteurs $u(e_{k+1}), \dots, u(e_n)$ engendrent $\text{Im}(u)$, car **(1)**. Pour montrer qu'ils sont libres, on suppose $\displaystyle\sum_{i=k+1}^{n} \mu_iu(e_i) = 0$. Alors $v = \displaystyle\sum_{i=k+1}^{n} \mu_ie_i$ vérifie **(2)**, donc $v$ est combinaison de $e_1, \dots, e_k$. Tous les $\mu_i$ sont nuls, car **(3)**. Donc $\text{rg}(u) = n - k$.`,
j: [r`les images de $e_1, \dots, e_k$ sont nulles`, r`$u(v) = 0$`, r`la famille $(e_1, \dots, e_n)$ est libre`],
f: [[r`$v = 0$`, r`On ne le sait pas encore : on sait seulement que son image est nulle.`], [r`$u$ est injective`, r`Rien ne le dit. Si c'était le cas, le noyau serait réduit à $\{0\}$ et $k = 0$.`]]
}),
bornes: () => ({
s: r`Soit $f$ continue sur $[a ; b]$. On suppose qu'elle n'est pas majorée et on cherche une contradiction.`, t: r`Pour tout $n \in \mathbb{N}$, on peut choisir $x_n \in [a ; b]$ tel que **(1)**. La suite $(x_n)$ est bornée : d'après **(2)**, une suite extraite $(x_{\varphi(k)})$ converge vers un réel $c \in [a ; b]$. Par continuité, $f(x_{\varphi(k)}) \to f(c)$. C'est une contradiction, car **(3)**.`,
j: [r`$f(x_n) \ge n$`, r`le théorème de Bolzano-Weierstrass`, r`cette suite d'images tend vers $+\infty$`],
f: [[r`$x_n \ge n$`, r`C'est impossible : $x_n$ reste dans $[a ; b]$. Ce sont les images qui sont grandes.`], [r`le théorème de la limite monotone`, r`La suite $(x_n)$ n'a aucune raison d'être monotone.`]]
})
};
const TROUS_LISTE = { 1: ['racine', 'premiers', 'injective'], 2: ['racine', 'monotone', 'unicite', 'premiers'], 3: ['tvi', 'bolzano', 'rolle', 'cauchy', 'monotone'], 4: ['rang', 'bornes', 'rolle', 'bolzano'] };
const trousPRF = (tier) => () => {
const p = TROUS_PRF[pick(TROUS_LISTE[tier])](), L = 'ABCDE', list = G.shuffle([...p.j, ...p.f.map((x) => x[0])]), rep = p.j.map((x) => L[list.indexOf(x)]), F = p.f.map(([t, w]) => [L[list.indexOf(t)], w]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
return exo({
title: 'Compléter une démonstration', skill: 'Justifier chaque étape d\'une preuve',
statement: `${p.s} La preuve a trois trous.\n\n${p.t}\n\n${list.map((x, i) => `**${L[i]}.** ${x}`).join('\n\n')}\n\n**Quelles phrases faut-il mettre à la place de (1), (2) et (3) ?**\n\n*Écrire trois lettres dans l'ordre des trous, par exemple EDC. Deux phrases ne servent pas.*`,
answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: '3 lettres',
hint1: 'Lis d\'abord la preuve en entier. Chaque trou doit justifier ce qui le précède ou permettre ce qui le suit.', hint2: `Le trou (2) se remplit avec la phrase **${rep[1]}**.`,
solution: `La réponse est **${rep.join('')}**.\n\n${p.j.map((x, i) => `**(${i + 1}) ${rep[i]}.** ${x}.`).join('\n\n')}\n\n**Les phrases en trop.**\n\n${F.map(([l, w]) => `**${l}.** ${w}`).join('\n\n')}`
});
};
const FAUX_PRF = {
heredite: () => {
const p = rnd(3, 9);
return {
intro: r`On veut démontrer que $${p}$ divise $${p + 1}^n + 1$ pour tout $n \in \mathbb{N}$.`, lignes: [r`Soit $n$ un entier naturel. On suppose que $${p}$ divise $${p + 1}^n + 1$ : il existe $k \in \mathbb{Z}$ tel que $${p + 1}^n + 1 = ${p}k$.`, r`On a $${p + 1}^{n+1} + 1 = ${p + 1}\left(${p + 1}^n + 1\right) - ${p}$.`, r`Donc $${p + 1}^{n+1} + 1 = ${p}(${p + 1}k - 1)$, qui est un multiple de $${p}$.`, r`La propriété passe du rang $n$ au rang $n + 1$ : elle est donc vraie pour tout $n \in \mathbb{N}$.`, r`En particulier, $${p}$ divise $${p + 1}^{10} + 1$.`], fausse: 4,
indice: r`Teste l'énoncé pour les premières valeurs de $n$.`, indice2: r`Une preuve par récurrence a deux parties. Laquelle manque ?`, pourquoi: r`Il n'y a pas d'**initialisation**. Pour $n = 0$, $${p + 1}^0 + 1 = 2$, qui n'est pas un multiple de $${p}$.`, correction: r`L'hérédité est juste, mais elle ne démarre jamais. L'énoncé est même faux pour tout $n$ : $${p + 1}^n + 1$ a pour reste $2$ dans la division par $${p}$.`
};
},
exemples: () => {
const p = pick([5, 11, 17, 41]), v = (n) => n * n + n + p;
return {
intro: r`On veut démontrer que $P(n) = n^2 + n + ${p}$ est un nombre premier pour tout $n \in \mathbb{N}$.`, lignes: [r`$P(0) = ${v(0)}$ est un nombre premier.`, r`$P(1) = ${v(1)}$, $P(2) = ${v(2)}$ et $P(3) = ${v(3)}$ sont premiers aussi.`, r`La propriété est vérifiée sur les premiers entiers, donc elle est vraie pour tout $n \in \mathbb{N}$.`, r`En particulier, $P(${p - 1})$ est un nombre premier.`], fausse: 3,
indice: r`Combien de valeurs de $n$ ont été testées ?`, indice2: r`Calcule $P(${p - 1})$ en factorisant $n^2 + n = n(n + 1)$.`, pourquoi: r`Des exemples ne prouvent pas un énoncé qui commence par « pour tout ».`, correction: r`L'énoncé est faux : $P(${p - 1}) = ${p - 1} \times ${p} + ${p} = ${p}^2$, qui n'est pas premier. Un seul contre-exemple suffit.`
};
},
minoree: () => {
const a = rnd(1, 9), b = rnd(1, 5);
return {
intro: r`Soit $u_n = ${a} + \dfrac{${b}}{n + 1}$. On étudie sa limite.`, lignes: [r`$(u_n)$ est décroissante, car $n + 1$ augmente avec $n$.`, r`Tous ses termes sont strictement positifs : elle est minorée par $0$, donc elle converge vers un réel $\ell \ge 0$.`, r`Comme $(u_n)$ est décroissante et minorée par $0$, sa limite est $\ell = 0$.`, r`On a donc $u_n \le \dfrac{1}{10}$ à partir d'un certain rang.`], fausse: 3,
indice: r`Calcule $u_n$ pour $n = 1000$.`, indice2: r`Le théorème de la limite monotone donne-t-il la valeur de la limite ?`, pourquoi: r`Le théorème donne l'**existence** de la limite, et $\ell \ge 0$. Un minorant n'est pas forcément la limite.`, correction: r`$\dfrac{${b}}{n + 1} \to 0$, donc $\ell = ${a}$ : c'est la borne inférieure des termes, le plus grand des minorants.`
};
},
ecarts: () => {
const a = rnd(1, 9), A = a === 1 ? '' : a;
return {
intro: r`Soit $u_n = ${A}\sqrt{n}$. On veut démontrer que cette suite converge.`, lignes: [r`Pour tout $n$, $u_{n+1} - u_n = \dfrac{${a}}{\sqrt{n + 1} + \sqrt{n}}$.`, r`Donc $u_{n+1} - u_n \to 0$.`, r`Soit $\varepsilon > 0$. Il existe un rang $N$ tel que $|u_{n+1} - u_n| \le \varepsilon$ pour tout $n \ge N$.`, r`Donc $(u_n)$ est une suite de Cauchy.`, r`Dans $\mathbb{R}$, toute suite de Cauchy converge : $(u_n)$ converge.`], fausse: 4,
indice: r`Quelle est la limite de $${A}\sqrt{n}$ ?`, indice2: r`Dans la définition d'une suite de Cauchy, quels indices compare-t-on ?`, pourquoi: r`Pour une suite de Cauchy, $|u_p - u_q| \le \varepsilon$ pour **tous** $p, q \ge N$, et pas seulement pour deux indices voisins.`, correction: r`$(u_n)$ tend vers $+\infty$. De petits écarts peuvent s'accumuler : $u_{4n} - u_n = ${A}\sqrt{n}$ ne tend pas vers $0$.`
};
},
composee: () => ({
intro: r`Soient $f : E \to F$ et $g : F \to G$ telles que $g \circ f$ est surjective. On veut démontrer que $f$ est surjective.`,
lignes: [r`Soit $y \in F$. On pose $z = g(y)$, qui est un élément de $G$.`, r`Comme $g \circ f$ est surjective, il existe $x \in E$ tel que $g(f(x)) = z$.`, r`On a donc $g(f(x)) = g(y)$, d'où $f(x) = y$.`, r`$y$ a un antécédent par $f$ : $f$ est surjective.`], fausse: 3,
indice: r`Quelle propriété de $g$ permettrait de « simplifier par $g$ » ?`, indice2: r`$g(a) = g(b)$ entraîne $a = b$ seulement si $g$ est injective. Est-ce dans l'énoncé ?`, pourquoi: r`Rien ne dit que $g$ est injective : $g(f(x)) = g(y)$ n'entraîne pas $f(x) = y$.`, correction: r`L'énoncé est faux. Avec $E = \{0\}$, $F = \{0, 1\}$, $G = \{0\}$, $f(0) = 0$ et $g$ constante, $g \circ f$ est surjective, mais $1$ n'a pas d'antécédent par $f$. C'est $g$ qui est surjective.`
}),
somme: () => {
const [a, b] = pick([[2, 3], [2, 5], [3, 5], [5, 7], [3, 7], [2, 7]]);
return {
intro: r`On veut démontrer que $\sqrt{${a}} + \sqrt{${b}}$ est irrationnel.`, lignes: [r`$${a}$ et $${b}$ sont premiers, donc $\sqrt{${a}}$ et $\sqrt{${b}}$ sont irrationnels.`, r`Or la somme de deux nombres irrationnels est irrationnelle.`, r`Donc $\sqrt{${a}} + \sqrt{${b}}$ est irrationnel.`], fausse: 2,
indice: r`La conclusion est vraie, mais cela ne prouve pas que le raisonnement est juste.`, indice2: r`Que vaut $\sqrt{2} + (-\sqrt{2})$ ?`, pourquoi: r`$\sqrt{2}$ et $-\sqrt{2}$ sont irrationnels, et leur somme vaut $0$.`, correction: r`Si $s = \sqrt{${a}} + \sqrt{${b}}$ était rationnel, $s^2 = ${a + b} + 2\sqrt{${a * b}}$ le serait aussi, donc $\sqrt{${a * b}}$ aussi : c'est faux.`
};
},
unicite: () => ({
intro: r`On suppose que $u_n \to \ell$ et $u_n \to \ell'$, avec $\ell \neq \ell'$. On cherche une contradiction.`, lignes: [r`On pose $\varepsilon = \dfrac{|\ell - \ell'|}{2}$, qui est strictement positif.`, r`À partir d'un certain rang, $|u_n - \ell| \le \varepsilon$ et $|u_n - \ell'| \le \varepsilon$.`, r`Pour un tel $n$, $|\ell - \ell'| \le |\ell - u_n| + |u_n - \ell'| \le 2\varepsilon$.`, r`On obtient $|\ell - \ell'| \le |\ell - \ell'|$ : c'est une contradiction.`, r`La limite d'une suite est donc unique.`], fausse: 4,
indice: r`Relis l'inégalité finale : est-elle vraiment impossible ?`, indice2: r`$x \le x$ est toujours vrai. Il faut un $\varepsilon$ un peu plus petit.`, pourquoi: r`L'inégalité $|\ell - \ell'| \le |\ell - \ell'|$ est vraie : elle ne contredit rien.`, correction: r`Avec $\varepsilon = \dfrac{|\ell - \ell'|}{3}$, on obtient $|\ell - \ell'| \le \dfrac{2}{3}|\ell - \ell'|$, qui est faux car $|\ell - \ell'| > 0$.`
}),
produit: () => ({
intro: r`Soit $(u_n)$ une suite qui tend vers $0$ et $(v_n)$ une suite quelconque de réels non nuls. On veut démontrer que $u_nv_n \to 0$.`, lignes: [r`Soit $\varepsilon > 0$. On cherche un rang $N$ tel que $|u_nv_n| \le \varepsilon$ pour tout $n \ge N$.`, r`Il suffit d'avoir $|u_n| \le \dfrac{\varepsilon}{|v_n|}$ pour tout $n \ge N$.`, r`Comme $u_n \to 0$, la définition de la limite appliquée à $\varepsilon' = \dfrac{\varepsilon}{|v_n|} > 0$ donne un tel rang $N$.`, r`Donc $u_nv_n \to 0$.`], fausse: 3,
indice: r`Teste l'énoncé avec $u_n = \dfrac{1}{n}$ et $v_n = n^2$ (pour $n \ge 1$).`, indice2: r`Dans la définition de la limite, $\varepsilon'$ est fixé avant $N$, donc avant $n$.`, pourquoi: r`$\varepsilon'$ dépend de $n$. Or, dans la définition, $\varepsilon'$ est un nombre fixé, choisi avant $n$.`, correction: r`Il faut une borne $M > 0$ avec $|v_n| \le M$ pour tout $n$. On prend alors $\varepsilon' = \dfrac{\varepsilon}{M}$, qui ne dépend pas de $n$. Sans cette hypothèse, l'énoncé est faux : $\dfrac{1}{n} \times n^2 = n$.`
}),
majoree: () => {
const a = rnd(2, 9);
return {
intro: r`Soit $u_n = ${a}(-1)^n$. On veut démontrer que cette suite converge.`, lignes: [r`Pour tout $n$, $u_n \le ${a}$ : l'ensemble des termes a une borne supérieure $\ell$.`, r`Soit $\varepsilon > 0$. Comme $\ell - \varepsilon$ n'est pas un majorant, il existe $N$ tel que $u_N > \ell - \varepsilon$.`, r`Pour tout $n \ge N$, on a $u_n \ge u_N > \ell - \varepsilon$.`, r`Donc $|u_n - \ell| \le \varepsilon$ pour tout $n \ge N$, et la suite converge vers $\ell$.`], fausse: 3,
indice: r`Quelle hypothèse du théorème de la limite monotone n'est pas vérifiée ?`, indice2: r`Compare $u_N$ et $u_{N+1}$.`, pourquoi: r`$u_n \ge u_N$ pour $n \ge N$ demande une suite croissante. Ici, si $u_N = ${a}$, alors $u_{N+1} = -${a}$.`, correction: r`La suite diverge : ses termes de rang pair valent $${a}$ et ses termes de rang impair $-${a}$. Être majorée ne suffit pas, il faut aussi être croissante.`
};
},
bord: () => {
const a = rnd(2, 9), b = rnd(1, 5);
return {
intro: r`Soit $f(x) = ${a}x$ sur $[0 ; ${b}]$. On étudie son maximum.`, lignes: [r`$f$ est continue sur le segment $[0 ; ${b}]$ : elle atteint son maximum.`, r`$f$ est croissante, donc ce maximum est atteint en $c = ${b}$.`, r`$f$ est dérivable et $f(c)$ est un maximum, donc $f'(c) = 0$.`, r`La courbe de $f$ a donc une tangente horizontale au point d'abscisse $${b}$.`], fausse: 3,
indice: r`Calcule $f'(x)$ directement.`, indice2: r`La preuve de Rolle utilise des points des deux côtés de $c$.`, pourquoi: r`« Un extremum annule la dérivée » n'est vrai qu'en un point **intérieur**. Ici, $c$ est au bord, et $f'(c) = ${a}$.`, correction: r`Au bord droit, le quotient $\dfrac{f(x) - f(c)}{x - c}$ n'est défini que pour $x < c$ : on obtient seulement $f'(c) \ge 0$.`
};
},
deuxc: () => ({
intro: r`Soient $f$ et $g$ continues sur $[a ; b]$ et dérivables sur $]a ; b[$, avec $g' \neq 0$ sur $]a ; b[$. On veut démontrer qu'il existe $c$ tel que $\dfrac{f(b) - f(a)}{g(b) - g(a)} = \dfrac{f'(c)}{g'(c)}$.`, lignes: [r`D'après le théorème des accroissements finis appliqué à $f$, il existe $c \in\ ]a ; b[$ tel que $f(b) - f(a) = f'(c)(b - a)$.`, r`En appliquant le même théorème à $g$, on a pour ce même $c$ : $g(b) - g(a) = g'(c)(b - a)$.`, r`On divise les deux égalités membre à membre, ce qui donne le résultat.`], fausse: 2,
indice: r`Le nombre $c$ dépend-il de la fonction ?`, indice2: r`Teste avec $f(x) = x^2$ et $g(x) = x^3$ sur $[0 ; 1]$.`, pourquoi: r`Le théorème donne un $c$ pour $f$ et un $d$ pour $g$, sans raison d'être égaux. Pour $x^2$ et $x^3$ sur $[0 ; 1]$ : $c = \frac{1}{2}$ et $d = \frac{1}{\sqrt{3}}$.`, correction: r`On applique Rolle à $h(x) = \big(f(b) - f(a)\big)g(x) - \big(g(b) - g(a)\big)f(x)$, qui vérifie $h(a) = h(b)$. L'énoncé est vrai, mais il demande cette nouvelle fonction.`
}),
noyau: () => {
const k = rnd(2, 9);
return {
intro: r`Soit $u : \mathbb{R}^2 \to \mathbb{R}^2$ l'application linéaire $u(x, y) = (${k}y, 0)$. On étudie son noyau et son image.`, lignes: [r`$u(x, y) = (0, 0) \iff y = 0$, donc $\dim \text{Ker}(u) = 1$.`, r`D'après le théorème du rang, $\text{rg}(u) = 2 - 1 = 1$.`, r`Comme $\dim \text{Ker}(u) + \dim \text{Im}(u) = 2$, on a $\text{Ker}(u) \cap \text{Im}(u) = \{0\}$.`, r`Donc $\mathbb{R}^2 = \text{Ker}(u) \oplus \text{Im}(u)$.`], fausse: 3,
indice: r`Écris une base du noyau et une base de l'image.`, indice2: r`Le théorème du rang donne une égalité de dimensions, et rien sur l'intersection.`, pourquoi: r`$\text{Ker}(u) = \text{Vect}\big((1, 0)\big)$ et $\text{Im}(u) = \text{Vect}\big((1, 0)\big)$ : l'intersection est une droite.`, correction: r`Le noyau et l'image sont ici égaux : ils ne sont pas supplémentaires. L'égalité des dimensions ne suffit pas, il faut vérifier l'intersection.`
};
},
extraite: () => ({
intro: r`Soit $(u_n)$ une suite bornée. On veut en extraire une suite convergente.`, lignes: [r`Par dichotomie, on construit des segments emboîtés $[a_k ; b_k]$, dont la longueur tend vers $0$, et qui contiennent $u_n$ pour une infinité d'indices $n$.`, r`Pour chaque $k$, on choisit un indice $\varphi(k)$ tel que $u_{\varphi(k)} \in [a_k ; b_k]$.`, r`Les $\varphi(k)$ sont des entiers naturels, donc $(u_{\varphi(k)})$ est une suite extraite de $(u_n)$.`, r`Par encadrement, $(u_{\varphi(k)})$ converge.`], fausse: 3,
indice: r`Quelle est la définition exacte d'une suite extraite ?`, indice2: r`Avec ce choix des indices, a-t-on le droit de prendre $\varphi(k) = 5$ pour plusieurs valeurs de $k$ ?`, pourquoi: r`Il faut que $\varphi$ soit **strictement croissante**. Avec ce choix, on pourrait reprendre plusieurs fois le même indice, ou revenir en arrière.`, correction: r`On impose $\varphi(k + 1) > \varphi(k)$. C'est possible, car il y a une infinité d'indices dans chaque segment.`
}),
dicho: () => {
const a = rnd(1, 9);
return {
intro: r`Soit $f(x) = -${a}$ sur $[0 ; 1[$ et $f(1) = ${a}$. On applique la preuve du théorème des valeurs intermédiaires.`, lignes: [r`$f(0) < 0 < f(1)$. La dichotomie donne $a_n = 1 - \dfrac{1}{2^n}$ et $b_n = 1$, avec $f(a_n) \le 0 \le f(b_n)$.`, r`Ces deux suites sont adjacentes et leur limite commune est $c = 1$.`, r`Comme $a_n \to c$, on a $f(a_n) \to f(c)$.`, r`En passant à la limite, $f(c) \le 0 \le f(c)$, donc $f(c) = 0$.`], fausse: 3,
indice: r`Calcule $f(a_n)$ pour tout $n$, puis $f(c)$.`, indice2: r`Quelle propriété de $f$ faut-il pour écrire $f(a_n) \to f(c)$ ?`, pourquoi: r`$f(a_n) = -${a}$ pour tout $n$, mais $f(c) = f(1) = ${a}$. Ce passage demande que $f$ soit continue en $c$, ce qui est faux ici.`, correction: r`$f$ ne s'annule jamais. Sans la continuité, la dichotomie trouve seulement le point où $f$ change de signe.`
};
},
segment: () => ({
intro: r`Soit $f$ une fonction continue sur $]0 ; 1]$. On veut démontrer qu'elle est majorée.`, lignes: [r`Sinon, pour tout $n \in \mathbb{N}$, il existe $x_n \in\ ]0 ; 1]$ tel que $f(x_n) \ge n$.`, r`La suite $(x_n)$ est bornée : une suite extraite $(x_{\varphi(k)})$ converge vers un réel $c$.`, r`Comme $0 < x_{\varphi(k)} \le 1$, on a $0 < c \le 1$.`, r`$f$ est continue en $c$, donc $f(x_{\varphi(k)}) \to f(c)$. Or $f(x_{\varphi(k)}) \ge k$ : c'est une contradiction.`], fausse: 3,
indice: r`Teste avec $f(x) = \dfrac{1}{x}$ : quelle suite $(x_n)$ peut-on prendre ?`, indice2: r`Que devient une inégalité stricte à la limite ?`, pourquoi: r`Une inégalité stricte devient large à la limite : on a seulement $0 \le c \le 1$. Si $c = 0$, $f$ n'est pas définie en $c$.`, correction: r`L'énoncé est faux : $f(x) = \dfrac{1}{x}$ est continue sur $]0 ; 1]$ et n'est pas majorée. Il faut un segment $[a ; b]$.`
})
};
const FAUX_LISTE = { 1: ['composee', 'somme', 'bord', 'heredite', 'exemples'], 2: ['composee', 'somme', 'unicite', 'majoree', 'bord', 'heredite', 'exemples'], 3: ['unicite', 'produit', 'majoree', 'dicho', 'extraite', 'deuxc', 'minoree'], 4: ['deuxc', 'noyau', 'extraite', 'segment', 'produit', 'ecarts'] };
const fauxPRF = (tier) => () => fautive(Object.assign({ titre: 'Trouver l\'erreur dans une démonstration', competence: 'Contrôler chaque étape d\'une démonstration', amorce: true }, FAUX_PRF[pick(FAUX_LISTE[tier])]()));
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L1-PRF'(tier) {
const t = tier, F = [ordrePRF(t), usagePRF(t), trousPRF(t), fauxPRF(t)];
return tire(tier, { 1: F, 2: F, 3: F, 4: F });
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L1-PRF"] = "93d97c";
