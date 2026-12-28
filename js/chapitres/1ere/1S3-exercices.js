// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js, js/familles/1A1.js, js/familles/1A2.js, js/familles/1A3.js, js/familles/1A4.js, js/familles/1A5.js, js/familles/1A6.js, js/familles/1G1.js, js/familles/1G2.js, js/familles/1G3.js, js/familles/1S1.js, js/familles/1S2.js, js/familles/1S3.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_1S3_py(lines) {
return '\n```python\n' + lines.join('\n') + '\n```\n';
},
_1S3_n(v) {
return `$${Number.isInteger(v) ? v : this.dec(v, 6)}$`;
},
_1S3_list(L) {
return `« [${L.join(', ')}] »`;
},
_1S3_pyf(v) {
return Number.isInteger(v) ? v + '.0' : String(v);
},
_1S3_safe(vals, S) {
return vals.every((v) => Math.abs(v - S) > 1e-6 * Math.max(1, Math.abs(S)));
},
_1S3_txt(lines) {
return '\n```text\n' + lines.join('\n') + '\n```\n';
},
_1S3_c(s) {
return `\`${s}\``;
},
_1S3_fill(tier, title, skill, statement, good, bad, h1, h2, sol) {
return this._xa('keep', '1S3', tier, title, skill, statement, this._1S3_c(good), bad.map((b) => this._1S3_c(b)), h1, h2, sol);
},
_1S3_fillT1() {
const P = (l) => this._1S3_py(l);
const forms = [
['k ** 2', (k) => k * k],
['2 * k + 1', (k) => 2 * k + 1],
['3 * k - 2', (k) => 3 * k - 2],
['k * (k + 1)', (k) => k * (k + 1)],
['10 - k', (k) => 10 - k]
];
const [ft, ff] = this.randChoice(forms);
if (Math.random() < 0.5) {
const a = this.randInt(0, 4);
const b = a + this.randInt(3, 5);
const R = (x, y) => (x === 0 ? `range(${y})` : `range(${x}, ${y})`);
const L = [];
for (let k = a; k < b; k++) L.push(ff(k));
return this._1S3_fill(1, 'Compléter une liste en compréhension',
'Choisir les bornes d\'une liste en compréhension',
`On veut que le programme suivant affiche la liste \`[${L.join(', ')}]\`.${P([`L = [${ft} for k in _____]`, 'print(L)'])}Par quoi faut-il remplacer \`_____\` ?`,
R(a, b),
[R(a, b + 1), R(a + 1, b), R(a, b - 1), R(a + 1, b + 1)],
'La borne de droite de `range` est exclue.',
`La liste doit contenir ${L.length} éléments, et le premier, $${L[0]}$, est obtenu pour \`k = ${a}\`.`,
`Il faut que \`k\` prenne les valeurs de ${a} à ${b - 1}, soit ${L.length} valeurs : on écrit \`${R(a, b)}\`.`
);
}
const s = this.randInt(1, 2);
const n = s + this.randInt(2, 4);
const L = [];
for (let k = s; k <= n; k++) L.push(ff(k));
return this._1S3_fill(1, 'Compléter une construction de liste',
'Construire une liste par ajouts successifs',
`On veut que le programme suivant affiche la liste \`[${L.join(', ')}]\`.${P(['L = []', `for k in range(${s}, ${n + 1}):`, '    _____', 'print(L)'])}Par quelle instruction faut-il remplacer \`_____\` ?`,
`L.append(${ft})`,
[`L = ${ft}`, 'L.append(k)', `L[k] = ${ft}`, `append(L, ${ft})`],
'À chaque tour de boucle, la liste doit s\'allonger d\'un élément.',
`Au premier tour, \`k\` vaut ${s} et l'élément ajouté doit être ${ff(s)}.`,
`La méthode \`append\` ajoute un élément à la fin de la liste : \`L.append(${ft})\` ajoute successivement ${L.join(', ')}. (L'instruction \`L[k] = …\` provoquerait une erreur, car la liste est vide au départ.)`
);
},
_1S3_fillT2() {
const P = (l) => this._1S3_py(l);
const v = this.randInt(0, 2);
if (v === 2) {
const geo = Math.random() < 0.5;
const u0 = this.randInt(1, 6);
const r = geo ? this.randChoice([2, 3]) : this.randInt(1, 5);
const n = this.randInt(3, 6);
const us = [u0];
for (let k = 1; k < n; k++) us.push(geo ? us[k - 1] * r : us[k - 1] + r);
const sum = us.reduce((x, y) => x + y, 0);
const trou = this.randInt(0, 2);
if (trou) {
const dit = `La suite $(u_n)$ est définie par $u_0 = ${u0}$ et ${geo ? `$u_{n+1} = ${r}u_n$` : `$u_{n+1} = u_n + ${r}$`}. On veut que le programme suivant affiche la somme $u_0 + u_1 + \\dots + u_{${n - 1}}$.`;
const maj = geo ? `u = ${r} * u` : `u = u + ${r}`;
const bilan = (f, tours) => { let s = 0; let u = u0; for (let k = 0; k < tours; k++) { s += u; u = f(u, k); } return s; };
const suivant = (u) => (geo ? r * u : u + r);
const bad = (trou === 1
? [[geo ? `u = u + ${r}` : `u = ${r} * u`, bilan((u) => (geo ? u + r : r * u), n)], ['u = u + k', bilan((u, k) => u + k, n)], [`u = ${r} * k`, bilan((u, k) => r * k, n)], [`u = ${r}`, bilan(() => r, n)]]
: [[String(n - 1), bilan(suivant, n - 1)], [String(n + 1), bilan(suivant, n + 1)], [`1, ${n}`, bilan(suivant, n - 1)]]).filter(([, s]) => s !== sum).map(([c]) => c);
return this._1S3_fill(2, 'Compléter un accumulateur',
'Calculer une somme de termes avec un accumulateur',
`${dit}${P(['s = 0', `u = ${u0}`, `for k in range(${trou === 1 ? n : '_____'}):`, '    s = s + u', `    ${trou === 1 ? '_____' : maj}`, 'print(s)'])}Par ${trou === 1 ? 'quelle instruction' : 'quoi'} faut-il remplacer \`_____\` ?`,
trou === 1 ? maj : String(n),
bad,
trou === 1 ? 'La dernière ligne de la boucle prépare le terme suivant de la suite.' : 'À chaque tour, un seul terme est ajouté à `s`.',
trou === 1 ? `Après le premier tour, \`u\` doit valoir $u_1 = ${us[1]}$.` : `Combien de termes y a-t-il de $u_0$ à $u_{${n - 1}}$ ?`,
trou === 1 ? `On passe d'un terme au suivant avec la relation de l'énoncé : \`${maj}\`. On obtient $${us.join(' + ')} = ${sum}$.` : `De $u_0$ à $u_{${n - 1}}$, il y a $${n}$ termes : il faut $${n}$ tours, donc \`range(${n})\`. On obtient $${us.join(' + ')} = ${sum}$.`
);
}
return this._1S3_fill(2, 'Compléter un accumulateur',
'Calculer une somme de termes avec un accumulateur',
`La suite $(u_n)$ est définie par $u_0 = ${u0}$ et ${geo ? `$u_{n+1} = ${r}u_n$` : `$u_{n+1} = u_n + ${r}$`}. On veut que le programme suivant affiche la somme $u_0 + u_1 + \\dots + u_{${n - 1}}$.${P(['s = 0', `u = ${u0}`, `for k in range(${n}):`, '    _____', `    u = ${geo ? `${r} * u` : `u + ${r}`}`, 'print(s)'])}Par quelle instruction faut-il remplacer \`_____\` ?`,
's = s + u',
['s = u', 's = s + k', 'u = s + u', 's + u = s'],
'Un accumulateur ajoute à chaque tour le terme courant au total déjà obtenu.',
`Après le premier tour, \`s\` doit valoir $u_0 = ${u0}$.`,
`À chaque tour, on ajoute le terme courant : \`s = s + u\`. On obtient $${us.join(' + ')} = ${sum}$.`
);
}
const a = this.randChoice([2, 3]);
const b = this.randNonZero(-5, 5);
const u0 = this.randInt(-3, 6);
const n = this.randInt(3, 6);
if (a * u0 + b === u0) return this._1S3_fillT2();
const sg = `${b > 0 ? '+' : '-'} ${Math.abs(b)}`;
const us = [u0];
for (let k = 0; k <= n; k++) us.push(a * us[k] + b);
const rhs = `${a} * u ${sg}`;
const tex = `$u_{n+1} = ${a}u_n ${sg}$`;
if (v === 1) {
return this._1S3_fill(2, 'Compléter le nombre de tours',
'Calculer un terme d\'une suite récurrente avec une boucle',
`La suite $(u_n)$ est définie par $u_0 = ${u0}$ et ${tex}. On veut que le programme suivant affiche $u_{${n}}$.${P([`u = ${u0}`, 'for k in range(_____):', `    u = ${rhs}`, 'print(u)'])}Par quoi faut-il remplacer \`_____\` ?`,
String(n),
[String(n - 1), String(n + 1), `1, ${n}`],
'Chaque tour de boucle fait passer d\'un terme au suivant.',
`Compte le nombre de tours nécessaires pour aller de $u_0$ à $u_{${n}}$.`,
`Il faut ${n} tours pour passer de $u_0$ à $u_{${n}}$ : on écrit \`range(${n})\`, et le programme affiche $u_{${n}} = ${us[n]}$.`
);
}
const bad = [`u = ${a} * (u ${sg})`, `u == ${rhs}`, `${rhs} = u`];
if (a * n + b !== us[n]) bad.push(`u = ${a} * k ${sg}`);
return this._1S3_fill(2, 'Traduire un algorithme en Python',
'Traduire en Python un algorithme écrit en langage naturel',
`Voici un algorithme écrit en langage naturel.${this._1S3_txt([`u ← ${u0}`, `Pour k allant de 1 à ${n}`, `    u ← ${a} × u ${sg}`, 'Fin Pour', 'Afficher u'])}On le traduit en Python. Par quelle instruction faut-il remplacer \`_____\` ?${P([`u = ${u0}`, `for k in range(1, ${n + 1}):`, '    _____', 'print(u)'])}`,
`u = ${rhs}`,
bad,
'Le symbole ← note une affectation : la variable de gauche reçoit la valeur calculée à droite.',
`Au premier tour, \`u\` doit passer de $${u0}$ à $${us[1]}$.`,
`L'affectation « u ← ${a} × u ${sg} » s'écrit en Python \`u = ${rhs}\` (le signe \`==\` est un test d'égalité, pas une affectation). Le programme affiche ${this._1S3_n(us[n])}.`
);
},
_1S3_fillT3() {
const P = (l) => this._1S3_py(l);
const v = this.randInt(0, 2);
if (v === 2) {
const grow = Math.random() < 0.5;
const u0 = this.randChoice([100, 200, 500, 1000]);
const t = this.randChoice([2, 3, 4, 5, 8, 10, 20, 25]);
const A = Math.round(u0 * (grow ? this.randChoice([1.5, 2, 3]) : this.randChoice([0.5, 0.2, 0.1, 0.25])));
const go = (u) => (grow ? u < A : u > A);
const f = (u) => (grow ? u + t * u / 100 : u - t * u / 100);
const run = (step) => { let u = u0; let n = 0; while (go(u) && n < 300000) { u = step(u); n++; } return n; };
const n = run(f);
const vals = [u0];
for (let k = 0; k < n; k++) vals.push(f(vals[k]));
const cands = grow
? [[`u = u + ${t} / 100`, (u) => u + t / 100], [`u = ${100 + t} * u`, (u) => (100 + t) * u], [`u = u + ${t}`, (u) => u + t]]
: [[`u = u - ${t} / 100`, (u) => u - t / 100], [`u = ${t} * u / 100`, (u) => t * u / 100], [`u = u - ${t}`, (u) => u - t]];
const bad = cands.filter((c) => run(c[1]) !== n).map((c) => c[0]);
if (bad.length < 3 || n < 2 || !this._1S3_safe(vals, A)) return this._1S3_fillT3();
const good = `u = u ${grow ? '+' : '-'} ${t} * u / 100`;
const rel = (x) => `${Math.abs(x - Math.round(x * 100) / 100) < 1e-9 ? '' : 'environ '}$${this.dec(x, 2)}$`;
return this._1S3_fill(3, 'Compléter une évolution en pourcentage',
'Programmer un algorithme de seuil à partir d\'une situation',
`Une quantité vaut ${u0} au départ et ${grow ? 'augmente' : 'diminue'} de $${t}\\,\\%$ à chaque étape. On veut que le programme suivant affiche le nombre d'étapes nécessaires pour qu'elle devienne ${grow ? 'supérieure ou égale' : 'inférieure ou égale'} à ${A}.${P([`u = ${u0}`, 'n = 0', `while u ${grow ? '<' : '>'} ${A}:`, '    _____', '    n = n + 1', 'print(n)'])}Par quelle instruction faut-il remplacer \`_____\` ?`,
good,
bad,
`${grow ? 'Augmenter' : 'Diminuer'} une quantité de $${t}\\,\\%$, c'est lui ${grow ? 'ajouter' : 'retirer'} $${t}\\,\\%$ de sa valeur.`,
`Après la première étape, \`u\` doit valoir ${this.dec(vals[1], 2)}.`,
`On écrit \`${good}\`. Après ${n - 1} étape${n - 1 > 1 ? 's' : ''}, \`u\` vaut ${rel(vals[n - 1])}, et après ${n} étapes, ${rel(vals[n])} : le programme affiche ${this._1S3_n(n)}.`
);
}
const grow = Math.random() < 0.5;
const k = this.randInt(3, 6);
let q; let u0; let A; let stepPy; let stepTxt; let stepTex; let f; let wrongs;
if (grow) {
q = this.randChoice([2, 3]);
u0 = this.randInt(1, 9);
A = u0 * q ** k;
stepPy = `u = ${q} * u`;
stepTxt = `u ← ${q} × u`;
stepTex = `$u_{n+1} = ${q}u_n$`;
f = (u) => q * u;
wrongs = [[`u = ${q + 1} * u`, (u) => (q + 1) * u], [`u = u + ${q}`, (u) => u + q], [`${q} * u = u`, null]];
} else {
q = 2;
A = this.randInt(1, 9);
u0 = A * 2 ** k;
stepPy = 'u = u / 2';
stepTxt = 'u ← u / 2';
stepTex = '$u_{n+1} = \\frac{u_n}{2}$';
f = (u) => u / 2;
wrongs = [['u = u / 3', (u) => u / 3], ['u = u - 2', (u) => u - 2], ['u / 2 = u', null]];
}
if (v === 0) {
const strict = Math.random() < 0.5;
const conds = [`u < ${A}`, `u <= ${A}`, `u > ${A}`, `u >= ${A}`];
const good = grow ? conds[strict ? 1 : 0] : conds[strict ? 3 : 2];
const nf = strict ? k + 1 : k;
const vals = [u0];
for (let i = 0; i < nf; i++) vals.push(f(vals[i]));
const cmpTex = grow ? (strict ? '>' : '\\ge') : (strict ? '<' : '\\le');
return this._1S3_fill(3, 'Compléter la condition d\'un seuil',
'Écrire la condition de continuation d\'une boucle while',
`La suite $(u_n)$ est définie par $u_0 = ${u0}$ et ${stepTex}. On veut que le programme suivant affiche le plus petit entier $n$ tel que $u_n ${cmpTex} ${A}$.${P([`u = ${u0}`, 'n = 0', 'while _____:', `    ${stepPy}`, '    n = n + 1', 'print(n)'])}Par quelle condition faut-il remplacer \`_____\` ?`,
good,
conds.filter((c) => c !== good),
'La condition du `while` est la condition pour **continuer** : c\'est le contraire de la condition d\'arrêt.',
`Le terme $u_{${k}}$ vaut exactement ${A} : la boucle doit-elle s'arrêter pour cette valeur ?`,
`La boucle doit continuer tant que l'on n'a pas $u_n ${cmpTex} ${A}$, donc tant que \`${good}\`. Les termes sont $${vals.map((x) => this.dec(x)).join(' ; ')}$ : le programme affiche ${this._1S3_n(nf)}.`
);
}
const line = Math.random() < 0.7;
const code = [`u = ${u0}`, 'n = 0', `while u ${grow ? '<' : '>'} ${A}:`, line ? '    _____' : `    ${stepPy}`, line ? '    n = n + 1' : '    _____', 'print(n)'];
const texte = this._1S3_txt([`u ← ${u0}`, 'n ← 0', `Tant que u ${grow ? '<' : '>'} ${A}`, `    ${stepTxt}`, '    n ← n + 1', 'Fin Tant que', 'Afficher n']);
const run = (step) => { let u = u0; let n = 0; while ((grow ? u < A : u > A) && n < 300000) { u = step(u); n++; } return n; };
const badStep = wrongs.filter((w) => !w[1] || run(w[1]) !== k).map((w) => w[0]);
if (line && badStep.length < 3) return this._1S3_fillT3();
return this._1S3_fill(3, 'Traduire un algorithme de seuil',
'Traduire en Python un algorithme écrit en langage naturel',
`Voici un algorithme écrit en langage naturel.${texte}On le traduit en Python. Par quelle instruction faut-il remplacer \`_____\` ?${P(code)}`,
line ? stepPy : 'n = n + 1',
line ? badStep : ['n = u + 1', `n = n + ${q}`, 'n == n + 1', 'n + 1 = n'],
'Le symbole ← note une affectation : la variable de gauche reçoit la valeur calculée à droite.',
line ? `Au premier tour, \`u\` doit passer de ${u0} à ${this.dec(f(u0))}.` : 'La variable `n` compte le nombre de passages dans la boucle.',
`L'affectation « ${line ? stepTxt : 'n ← n + 1'} » s'écrit en Python \`${line ? stepPy : 'n = n + 1'}\`. Le programme affiche ${this._1S3_n(k)}.`
);
},
_1S3_fillT4() {
const P = (l) => this._1S3_py(l);
const v = this.randInt(0, 2);
if (v === 2) {
const p = this.randChoice([0.5, 0.25, 0.125]);
const cube = Math.random() < 0.35;
let A = cube ? this.randInt(3, 60) : this.randInt(2, 90);
while (cube ? Number.isInteger(Math.round(Math.cbrt(A) * 1e9) / 1e9) : Number.isInteger(Math.sqrt(A))) A++;
const expr = cube ? 'x * x * x' : 'x * x';
const f = (x) => (cube ? x * x * x : x * x);
const run = (go) => { let x = 0; while (go(x)) x += p; return x; };
const xf = run((x) => f(x) < A);
const cands = cube
? [[`x * x * x > ${A}`, (x) => x * x * x > A], [`x * x < ${A}`, (x) => x * x < A], [`x < ${A}`, (x) => x < A], [`x * x * x == ${A}`, (x) => x * x * x === A]]
: [[`x * x > ${A}`, (x) => x * x > A], [`x < ${A}`, (x) => x < A], [`x * x == ${A}`, (x) => x * x === A]];
const bad = cands.filter((c) => run(c[1]) !== xf).map((c) => c[0]);
if (bad.length < 3) return this._1S3_fillT4();
const root = cube ? `\\sqrt[3]{${A}}` : `\\sqrt{${A}}`;
return this._1S3_fill(4, 'Compléter un balayage',
'Approcher une racine par balayage',
`On veut que le programme suivant affiche un encadrement de $${root}$ entre deux multiples consécutifs de $${this.dec(p, 3)}$.${P(['x = 0', 'while _____:', `    x = x + ${p}`, `print(x - ${p}, x)`])}Par quelle condition faut-il remplacer \`_____\` ?`,
`${expr} < ${A}`,
bad,
'`x` doit augmenter tant que l\'on n\'a pas atteint la valeur cherchée.',
`On s'arrête au premier multiple de $${this.dec(p, 3)}$ dont le ${cube ? 'cube' : 'carré'} atteint ${A}.`,
`La boucle continue tant que $x^${cube ? 3 : 2} < ${A}$, donc la condition est \`${expr} < ${A}\`. Elle s'arrête pour $x = ${this.dec(xf, 4)}$ : $${this.dec(xf - p, 4)} < ${root} \\le ${this.dec(xf, 4)}$.`
);
}
const freq = ['', 'def frequence(N):', '    c = 0', '    for i in range(N):', '        c = c + experience()', '    return c / N', '', 'print(frequence(100000))'];
if (v === 0) {
const M = this.randChoice([4, 5, 6, 8, 10]);
const c = this.randChoice(Array.from({ length: M - 2 }, (_, i) => i + 2).filter((x) => 2 * x !== M));
const p = this.frac(c, M);
const fin = Math.random() < 0.5;
const d = M - c;
const bad = fin ? [`a >= ${d}`, `a <= ${d}`, `a == ${d}`] : [`a < ${c}`, `a > ${c}`, `a == ${c}`];
if (fin ? d - 1 !== c && d > 1 : 2 * c !== M + 1) bad.push(fin ? `a < ${d}` : `a >= ${c}`);
return this._1S3_fill(4, 'Compléter une simulation',
'Simuler un événement de probabilité donnée',
`On lance un dé équilibré à ${M} faces, numérotées de 1 à ${M}. On veut que la fonction \`experience\` renvoie 1 avec la probabilité $${p}$.${P(['from random import randint', '', 'def experience():', `    a = randint(1, ${M})`, '    if _____:', '        return 1', '    return 0', ...freq])}Par quelle condition faut-il remplacer \`_____\` ?`,
fin ? `a > ${d}` : `a <= ${c}`,
bad,
`La probabilité s'obtient en comptant les faces favorables parmi les ${M} faces équiprobables.`,
`Il faut exactement ${c} faces favorables.`,
`La condition \`${fin ? `a > ${d}` : `a <= ${c}`}\` est vraie pour ${c === 2 ? `les 2 faces ${fin ? d + 1 : 1} et ${fin ? M : 2}` : `les ${c} faces de ${fin ? d + 1 : 1} à ${fin ? M : c}`}, soit la probabilité $\\frac{${c}}{${M}}${this.gcd(c, M) > 1 ? ` = ${p}` : ''}$.`
);
}
const F = this.randChoice([4, 6, 8, 10]);
const s = this.randInt(4, 2 * F - 2);
const evs = [
[`la somme des deux résultats vaut ${s}`, `a + b == ${s}`, [`a + b = ${s}`, `a + b >= ${s}`, `a * b == ${s}`],
'En Python, `==` teste une égalité, alors que `=` est une affectation.', 'La condition doit porter sur la somme `a + b`.'],
['les deux résultats sont égaux', 'a == b', ['a = b', 'a + b == 2', 'a != b'],
'En Python, `==` teste une égalité, alors que `=` est une affectation.', 'Compare directement les variables `a` et `b`.'],
['le premier résultat est pair', 'a % 2 == 0', ['a / 2 == 0', 'a % 2 == 1', 'a // 2 == 0'],
'Un entier est pair lorsque le reste de sa division par 2 est nul.', '`a % 2` donne le reste de la division de `a` par 2.'],
[`la somme des deux résultats est au moins égale à ${s}`, `a + b >= ${s}`, [`a + b > ${s}`, `a + b <= ${s}`, `a * b >= ${s}`],
'La condition porte sur la somme `a + b`, et « au moins égale » signifie que la valeur limite est comprise.', `La condition doit être vraie lorsque la somme vaut exactement ${s}.`]
];
const [phrase, good, bad, h1, h2] = this.randChoice(evs);
return this._1S3_fill(4, 'Compléter un test sur deux dés',
'Traduire un événement par une condition Python',
`On lance deux dés équilibrés à ${F} faces. On veut que la fonction \`experience\` renvoie 1 lorsque ${phrase}, et 0 sinon.${P(['from random import randint', '', 'def experience():', `    a = randint(1, ${F})`, `    b = randint(1, ${F})`, '    if _____:', '        return 1', '    return 0', ...freq])}Par quelle condition faut-il remplacer \`_____\` ?`,
good,
bad,
h1,
h2,
`L'événement « ${phrase} » se traduit par la condition \`${good}\`.`
);
},
gen_1S3(tier) {
const T = '1S3';
const P = (l) => this._1S3_py(l);
const N = (v) => this._1S3_n(v);
const LS = (L) => this._1S3_list(L);
if (tier === 1) {
const fam = this.randInt(0, 3);
if (fam === 3) return this._1S3_fillT1();
if (fam === 0) {
const L = Array.from({ length: this.randInt(4, 6) }, () => this.randInt(0, 20));
const code = [`L = [${L.join(', ')}]`];
const M = L.slice();
const ops = [];
if (Math.random() < 0.7) { const v = this.randInt(1, 30); code.push(`L.append(${v})`); M.push(v); ops.push(`\`L.append(${v})\` ajoute ${v} à la fin`); }
if (Math.random() < 0.6) { const i = this.randInt(0, M.length - 1); const w = this.randInt(0, 40); code.push(`L[${i}] = ${w}`); M[i] = w; ops.push(`\`L[${i}] = ${w}\` remplace l'élément d'indice ${i}`); }
const ask = this.randInt(0, 3);
let expr; let val; let ds;
if (ask === 0) { const k = this.randInt(1, M.length - 2); expr = `L[${k}]`; val = M[k]; ds = [M[k - 1], M[k + 1], k]; } else if (ask === 1) { expr = 'L[-1]'; val = M[M.length - 1]; ds = [M[0], M[M.length - 2], M.length]; } else if (ask === 2) { expr = 'len(L)'; val = M.length; ds = [M.length - 1, M.length + 1, M[M.length - 1]]; } else { expr = 'L[len(L) - 2]'; val = M[M.length - 2]; ds = [M[M.length - 1], M[M.length - 3], M.length - 2]; }
return this.makeMcq(T, 1, 'Indices et longueur d\'une liste',
'Manipuler les indices, append et len',
`Qu'affiche le programme Python suivant ?${P([...code, `print(${expr})`])}`,
N(val),
ds.map(N),
'Les indices d\'une liste commencent à 0 ; `L[-1]` est le dernier élément.',
'`len(L)` est le nombre d\'éléments de la liste.',
`${ops.length ? ops.join(', puis ') + '. ' : ''}La liste vaut alors \`[${M.join(', ')}]\`. \`${expr}\` vaut ${N(val)}.`
);
}
if (fam === 1) {
const forms = [
['k ** 2', (k) => k * k],
['2 * k + 1', (k) => 2 * k + 1],
['3 * k - 2', (k) => 3 * k - 2],
['k * (k + 1)', (k) => k * (k + 1)],
['10 - k', (k) => 10 - k]
];
const [ft, ff] = this.randChoice(forms);
const a = this.randInt(0, 4);
const b = a + this.randInt(3, 6);
const rng = a === 0 ? `range(${b})` : `range(${a}, ${b})`;
const L = [];
for (let k = a; k < b; k++) L.push(ff(k));
const ask = this.randInt(0, 2);
let expr; let ans; let ds;
if (ask === 0) {
const i = this.randInt(1, L.length - 1);
expr = `L[${i}]`; ans = N(L[i]);
ds = [N(ff(i)), N(L[i - 1]), N(ff(a + i + 1))];
if (a === 0) ds[0] = N(ff(i + 2));
} else if (ask === 1) {
expr = 'len(L)'; ans = N(L.length); ds = [N(b - a + 1), N(b), N(L[L.length - 1])];
} else {
expr = 'L'; ans = LS(L);
ds = [LS([...L, ff(b)]), LS(L.slice(1).concat([ff(b)])), LS(L.map((_, i) => ff(i + (a === 0 ? 1 : 0))))];
}
return this.makeMcq(T, 1, 'Liste en compréhension',
'Construire une liste en compréhension',
`Qu'affiche le programme Python suivant ?${P([`L = [${ft} for k in ${rng}]`, `print(${expr})`])}`,
ans,
ds,
`\`${rng}\` parcourt les entiers de ${a} à ${b - 1}.`,
`L'élément d'indice $i$ est obtenu pour \`k = ${a} + i\`.`,
`Pour \`k\` allant de ${a} à ${b - 1}, on calcule \`${ft}\` : \`L = [${L.join(', ')}]\` (${L.length} éléments). Donc \`${expr}\` vaut ${ans}.`
);
}
const n0 = this.randInt(15, 60);
const d = this.randChoice([3, 4, 5, 6, 7]);
const L = [];
for (let k = 1; k < n0; k++) if (k % d === 0) L.push(k);
if (L.length < 2) return this.gen_1S3(1);
const ask = this.randInt(0, 2);
const sum = L.reduce((x, y) => x + y, 0);
const expr = ['len(L)', 'sum(L)', 'L[-1]'][ask];
const val = [L.length, sum, L[L.length - 1]][ask];
const withEnd = n0 % d === 0 ? [L.length + 1, sum + n0, n0][ask] : [L.length - 1, sum - L[L.length - 1], L[L.length - 2]][ask];
return this.makeMcq(T, 1, 'Liste filtrée',
'Construire une liste en compréhension avec une condition',
`Qu'affiche le programme Python suivant ?${P([`L = [k for k in range(1, ${n0}) if k % ${d} == 0]`, `print(${expr})`])}`,
N(val),
[N(withEnd), N([L[L.length - 1], L.length, val + d][ask]), N(L[0])],
`La liste contient les entiers $k$ de 1 à ${n0 - 1} qui sont multiples de ${d}.`,
'`sum(L)` est la somme des éléments, `L[-1]` le dernier élément.',
`\`L = [${L.join(', ')}]\`. Donc \`${expr}\` vaut ${N(val)}.`
);
}
if (tier === 2) {
const fam = this.randInt(0, 4);
if (fam === 4) return this._1S3_fillT2();
if (fam === 0) {
const a = this.randChoice([2, 3, -2]);
const b = this.randInt(-5, 5);
const u0 = this.randInt(-3, 6);
const n = this.randInt(3, 6);
const dep = Math.random() < 0.3;
const step = (u, k) => (dep ? u + 2 * k + 1 : a * u + b);
const us = [u0];
for (let k = 0; k <= n; k++) us.push(step(us[k], k));
if (us[1] === u0) return this.gen_1S3(2);
const rhs = dep ? 'u + 2 * k + 1' : `${a === -1 ? '-u' : `${a} * u`}${b ? ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}` : ''}`;
return this.makeMcq(T, 2, 'Calculer un terme d\'une suite',
'Calculer un terme d\'une suite récurrente avec une boucle',
`On considère le programme Python suivant.${P([`u = ${u0}`, `for k in range(${n}):`, `    u = ${rhs}`, 'print(u)'])}Quelle valeur affiche-t-il ?`,
N(us[n]),
[N(us[n - 1]), N(us[n + 1]), N(us[n] + 1)],
`La boucle est exécutée ${n} fois : à la fin, \`u\` contient le terme $u_{${n}}$.`,
'Calcule les termes successifs à partir de $u_0$.',
`On obtient successivement $u_0 = ${u0}$${us.slice(1, n + 1).map((v, i) => `, $u_{${i + 1}} = ${v}$`).join('')}. Le programme affiche ${N(us[n])}.`
);
}
if (fam === 1) {
const geo = Math.random() < 0.5;
const u0 = this.randInt(1, 6);
const r = geo ? this.randChoice([2, 3]) : this.randInt(-3, 5) || 2;
const n = this.randInt(4, 7);
const us = [u0];
for (let k = 1; k <= n + 1; k++) us.push(geo ? us[k - 1] * r : us[k - 1] + r);
if (us.slice(0, n).includes(0)) return this.gen_1S3(2);
const s = us.slice(0, n).reduce((x, y) => x + y, 0);
return this.makeMcq(T, 2, 'Somme de termes d\'une suite',
'Calculer une somme de termes avec un accumulateur',
`Qu'affiche le programme Python suivant ?${P(['s = 0', `u = ${u0}`, `for k in range(${n}):`, '    s = s + u', `    u = ${geo ? `${r} * u` : `u ${r < 0 ? '-' : '+'} ${Math.abs(r)}`}`, 'print(s)'])}`,
N(s),
[N(s + us[n]), N(s - u0), N(us[n]), N(us[n - 1])],
`La boucle ajoute ${n} termes à \`s\`, en commençant par $u_0 = ${u0}$.`,
'L\'ajout à `s` a lieu **avant** le calcul du terme suivant.',
`\`s\` reçoit $u_0 + u_1 + \\dots + u_{${n - 1}}$ = $${us.slice(0, n).map((v) => this.paren(v)).join(' + ')} = ${s}$. Le programme affiche ${N(s)}.`
);
}
if (fam === 2) {
const a = this.randChoice([2, 3, -2]);
const b = this.randInt(-4, 4);
const u0 = this.randInt(-2, 5);
const n = 3;
const us = [u0];
for (let k = 0; k < n + 1; k++) us.push(a * us[k] + b);
if (us[1] === u0) return this.gen_1S3(2);
const rhs = `${a} * L[k]${b ? ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}` : ''}`;
const wrong = [u0];
for (let k = 0; k < n; k++) wrong.push(a * (wrong[k] + b));
return this._xa([`(${us.slice(0, 4).join(';')})`, 'Saisir les quatre éléments de la liste affichée sous la forme (a ; b ; c ; d).'], T, 2, 'Liste des premiers termes',
'Stocker les termes d\'une suite dans une liste',
`Qu'affiche le programme Python suivant ?${P([`L = [${u0}]`, `for k in range(${n}):`, `    L.append(${rhs})`, 'print(L)'])}`,
LS(us.slice(0, n + 1)),
[LS(us.slice(1, n + 1)), LS(us.slice(0, n + 2)), LS(wrong), LS(us.slice(0, n))],
'`L[k]` est le terme d\'indice $k$ ; `append` ajoute le terme suivant à la fin de la liste.',
`La liste finale contient ${n + 1} termes : $u_0$ à $u_{${n}}$.`,
`$u_0 = ${u0}$ puis $u_{k+1} = ${a}u_k ${this.formatSign(b).replace('+ 0', '')}$${b ? '' : ''} : ${us.slice(1, n + 1).map((v, i) => `$u_{${i + 1}} = ${v}$`).join(', ')}. Le programme affiche ${LS(us.slice(0, n + 1))}.`
);
}
const a = this.randNonZero(-3, 3);
const b = this.randInt(-5, 5);
const c = this.randInt(-6, 6);
const m = this.randInt(1, 8);
const u = (n) => a * n * n + b * n + c;
const terms = [`${a === 1 ? '' : a === -1 ? '-' : a + ' * '}n ** 2`];
if (b) terms.push(`${b > 0 ? '+' : '-'} ${Math.abs(b) === 1 ? '' : Math.abs(b) + ' * '}n`);
if (c) terms.push(`${c > 0 ? '+' : '-'} ${Math.abs(c)}`);
const d = u(m + 1) - u(m);
return this.makeMcq(T, 2, 'Suite définie explicitement',
'Calculer avec une suite définie par une fonction Python',
`Qu'affiche le programme Python suivant ?${P(['def u(n):', `    return ${terms.join(' ')}`, '', `print(u(${m + 1}) - u(${m}))`])}`,
N(d),
[N(u(m + 1)), N(u(m)), N(-d), N(a + b)],
`\`u(n)\` renvoie $u_n = ${this.polyX([a, b, c], 'n')}$.`,
`Calcule $u_{${m + 1}}$ et $u_{${m}}$ séparément.`,
`$u_{${m + 1}} = ${u(m + 1)}$ et $u_{${m}} = ${u(m)}$, donc le programme affiche ${u(m) === 0 ? N(d) : `$${u(m + 1)} - ${this.paren(u(m))} = ${d}$`}.`
);
}
if (tier === 3) {
const fam = this.randInt(0, 4);
if (fam === 4) return this._1S3_fillT3();
if (fam === 0) {
const grow = Math.random() < 0.55;
const u0 = this.randChoice([100, 200, 500, 1000, 1500, 2000, 5000]);
const q = grow ? this.randChoice([1.02, 1.03, 1.05, 1.1, 1.2, 1.25, 1.5]) : this.randChoice([0.5, 0.75, 0.8, 0.9, 0.95]);
const mult = grow ? this.randChoice([1.5, 2, 3, 5]) : this.randChoice([0.5, 0.2, 0.1, 0.25]);
const S = Math.round(u0 * mult);
let u = u0; let n = 0; const vals = [u];
while (grow ? u < S : u > S) { u = u * q; n++; vals.push(u); }
if (!this._1S3_safe(vals, S) || n < 2) return this.gen_1S3(3);
const qT = String(q);
const lin = Math.ceil(Math.abs(S - u0) / (u0 * Math.abs(q - 1)) - 1e-9);
return this.makeMcq(T, 3, 'Algorithme de seuil',
'Déterminer un seuil avec une boucle while',
`Une quantité vaut ${u0} à l'instant 0 et est multipliée par $${this.dec(q)}$ à chaque étape. Qu'affiche le programme suivant ?${P([`u = ${u0}`, 'n = 0', `while u ${grow ? '<' : '>'} ${S}:`, `    u = u * ${qT}`, '    n = n + 1', 'print(n)'])}`,
N(n),
[N(n - 1), N(n + 1), N(lin === n ? n + 2 : lin)],
`On a $u_n = ${u0} \\times ${this.dec(q)}^n$ ; la boucle s'arrête au premier $n$ tel que $u_n ${grow ? '\\ge' : '\\le'} ${S}$.`,
'Calcule quelques termes à la calculatrice autour du seuil.',
`$u_{${n - 1}} \\approx ${this.dec(vals[n - 1], 2)}$, ${grow ? 'strictement inférieur' : 'strictement supérieur'} à ${S}, et $u_{${n}} \\approx ${this.dec(vals[n], 2)}$, ${grow ? 'supérieur ou égal' : 'inférieur ou égal'} à ${S} : la boucle s'arrête pour $n = ${n}$. Le programme affiche ${N(n)}.`
);
}
if (fam === 1) {
const a = this.randChoice([0.5, 0.8, 0.9, 0.6, 0.75]);
const l = this.randInt(2, 20);
const b = Math.round(l * (1 - a) * 100) / 100;
const down = Math.random() < 0.5;
const u0 = down ? l + this.randInt(5, 40) : l - this.randInt(5, 40);
const eps = this.randChoice([1, 0.5, 0.1, 0.01]);
const S = down ? l + eps : l - eps;
let u = u0; let n = 0; const vals = [u];
while (down ? u > S : u < S) { u = a * u + b; n++; vals.push(u); }
if (!this._1S3_safe(vals, S) || n < 2 || n > 200) return this.gen_1S3(3);
const ST = String(Math.round(S * 100) / 100);
return this.makeMcq(T, 3, 'Seuil pour une suite arithmético-géométrique',
'Interpréter et exécuter un algorithme de seuil',
`On considère la suite définie par $u_0 = ${u0}$ et $u_{n+1} = ${this.dec(a)}u_n + ${this.dec(b)}$, dont les termes se rapprochent de $${l}$. Qu'affiche le programme suivant ?${P([`u = ${u0}`, 'n = 0', `while u ${down ? '>' : '<'} ${ST}:`, `    u = ${a} * u + ${b}`, '    n = n + 1', 'print(n)'])}`,
N(n),
[N(n - 1), N(n + 1), N(n + 2)],
`On a $u_n - ${l} = (u_0 - ${l}) \\times ${this.dec(a)}^n$.`,
`La boucle s'arrête au premier $n$ tel que $u_n ${down ? '\\le' : '\\ge'} ${this.dec(S)}$.`,
`$u_n = ${l} ${down ? '+' : '-'} ${Math.abs(u0 - l)} \\times ${this.dec(a)}^n$. On cherche le premier $n$ tel que $${Math.abs(u0 - l)} \\times ${this.dec(a)}^n \\le ${this.dec(eps)}$ : $u_{${n - 1}} \\approx ${this.dec(vals[n - 1], 4)}$ et $u_{${n}} \\approx ${this.dec(vals[n], 4)}$. Le programme affiche ${N(n)}.`
);
}
if (fam === 2) {
const forms = [
['n ** 2', (k) => k * k, '$1^2 + 2^2 + \\dots + n^2$'],
['2 ** n', (k) => 2 ** k, '$2^1 + 2^2 + \\dots + 2^n$'],
['3 * n', (k) => 3 * k, '$3 \\times (1 + 2 + \\dots + n)$'],
['n ** 3', (k) => k ** 3, '$1^3 + 2^3 + \\dots + n^3$']
];
const [ft, ff, fm] = this.randChoice(forms);
const S = this.randInt(50, 2000);
let s = 0; let n = 0; const ss = [];
while (s < S) { n++; s += ff(n); ss.push(s); }
if (n < 3) return this.gen_1S3(3);
return this.makeMcq(T, 3, 'Seuil pour une somme',
'Programmer une recherche de seuil pour une somme',
`Qu'affiche le programme Python suivant ?${P(['s = 0', 'n = 0', `while s < ${S}:`, '    n = n + 1', `    s = s + ${ft}`, 'print(n)'])}`,
N(n),
[N(n - 1), N(n + 1), N(s)],
`Après le tour où \`n\` prend la valeur $n$, \`s\` vaut ${fm}.`,
`Cherche le premier $n$ pour lequel cette somme atteint ${S}.`,
`Pour $n = ${n - 1}$, la somme vaut $${ss[n - 2]}$, inférieure à $${S}$ ; pour $n = ${n}$, elle vaut $${s}$, supérieure ou égale à $${S}$. Le programme affiche ${N(n)}.`
);
}
const q = this.randChoice([2, 3]);
const c = this.randInt(0, 3);
const u0 = this.randInt(c + 2, c + 6);
const A = this.randChoice([100, 500, 1000, 5000, 10000, 50000, 100000]);
let u = u0; let n = 0; const vals = [u];
while (u <= A) { u = q * u - c; n++; vals.push(u); }
return this.makeMcq(T, 3, 'Fonction seuil',
'Écrire et utiliser une fonction de seuil',
`Qu'affiche le programme Python suivant ?${P(['def seuil(A):', `    u = ${u0}`, '    n = 0', '    while u <= A:', `        u = ${q} * u${c ? ` - ${c}` : ''}`, '        n = n + 1', '    return n', '', `print(seuil(${A}))`])}`,
N(n),
[N(n - 1), N(n + 1), N(u)],
`La fonction renvoie le premier rang $n$ tel que $u_n > ${A}$.`,
'Calcule les termes successifs jusqu\'à dépasser le seuil.',
`Termes successifs : ${vals.join(' ; ')}. Le premier terme strictement supérieur à ${A} est $u_{${n}} = ${u}$ : le programme affiche ${N(n)}.`
);
}
const fam = this.randInt(0, 3);
if (fam === 3) return this._1S3_fillT4();
if (fam === 0) {
const F = this.randChoice([4, 6, 8, 10]);
const two = Math.random() < 0.6;
let cond; let test;
if (!two) {
const k = this.randInt(2, F);
const opts = [
[`a >= ${k}`, (a) => a >= k],
['a % 2 == 0', (a) => a % 2 === 0],
[`a == 1 or a == ${F}`, (a) => a === 1 || a === F],
[`a * a > ${k * 2}`, (a) => a * a > 2 * k],
[`a % 3 == 0`, (a) => a % 3 === 0]
];
[cond, test] = this.randChoice(opts);
} else {
const s = this.randInt(3, 2 * F - 1);
const m = this.randInt(2, F * F - 1);
const opts = [
[`a + b == ${s}`, (a, b) => a + b === s],
[`a + b >= ${s}`, (a, b) => a + b >= s],
['a == b', (a, b) => a === b],
[`a * b > ${m}`, (a, b) => a * b > m],
['a > b', (a, b) => a > b]
];
[cond, test] = this.randChoice(opts);
}
let fav = 0; let tot = 0;
for (let a = 1; a <= F; a++) for (let b = 1; b <= (two ? F : 1); b++) { tot++; if (test(a, b)) fav++; }
if (fav === 0 || fav === tot) return this.gen_1S3(4);
const Nsim = this.randChoice([1000, 10000, 100000]);
const code = ['from random import randint', '', 'def experience():', `    a = randint(1, ${F})`];
if (two) code.push(`    b = randint(1, ${F})`);
code.push(`    if ${cond}:`, '        return 1', '    return 0', '', 'def frequence(N):', '    c = 0', '    for i in range(N):', '        c = c + experience()', '    return c / N', '', `print(frequence(${Nsim}))`);
const p = this.frac(fav, tot);
return this.makeMcq(T, 4, 'Simulation et fréquence',
'Interpréter un programme de simulation',
`On ${two ? `lance deux dés équilibrés à ${F} faces` : `lance un dé équilibré à ${F} faces`} et on simule l'expérience avec le programme suivant.${P(code)}Autour de quelle valeur la valeur affichée fluctue-t-elle d'une exécution à l'autre ?`,
`$${p}$`,
[`$${this.frac(tot - fav, tot)}$`, `$${this.frac(fav + 1, tot)}$`, `$${this.frac(1, F)}$`, `$${this.frac(fav, two ? 2 * F : F + 1)}$`, `$${this.frac(fav - 1, tot)}$`].filter((o) => !/^\$-?\d+\$$/.test(o)),
'`frequence(N)` renvoie la fréquence de l\'événement « la condition est vraie » sur N répétitions.',
`Pour N grand, la fréquence est proche de la probabilité de l'événement : compte les issues favorables parmi les ${tot} issues équiprobables.`,
`Il y a ${tot} issues équiprobables${two ? ' (couples $(a ; b)$)' : ''}, dont ${fav} ${fav > 1 ? 'vérifient' : 'vérifie'} \`${cond}\`. La probabilité vaut $\\frac{${fav}}{${tot}}${this.gcd(fav, tot) > 1 ? ` = ${p}` : ''}$. D'après la loi des grands nombres, la fréquence affichée fluctue autour de $${p}$.`
);
}
if (fam === 1) {
const g1 = this.randInt(5, 20);
const k = this.randInt(3, 5);
const g2 = this.randInt(1, 4);
const c = this.randInt(1, 6);
const E = this.frac(g1 + (6 - k) * g2 - (k - 1) * c, 6);
const Ev = (g1 + (6 - k) * g2 - (k - 1) * c) / 6;
const Nsim = this.randChoice([1000, 10000, 100000]);
return this.makeMcq(T, 4, 'Simulation d\'un gain',
'Relier moyenne simulée et espérance',
`Un jeu consiste à lancer un dé équilibré à 6 faces. On simule ${Nsim} parties avec le programme suivant.${P(['from random import randint', '', 'def gain():', '    d = randint(1, 6)', '    if d == 6:', `        return ${g1}`, `    elif d >= ${k}:`, `        return ${g2}`, '    else:', `        return -${c}`, '', 'def moyenne(N):', '    s = 0', '    for i in range(N):', '        s = s + gain()', '    return s / N', '', `print(moyenne(${Nsim}))`])}Autour de quelle valeur la valeur affichée fluctue-t-elle ?`,
`$${E}$`,
[`$${this.frac(g1 + g2 - c, 3)}$`, `$${this.frac(g1 + (5 - k) * g2 - k * c, 6)}$`, `$${this.frac(g1 + (6 - k) * g2 + (k - 1) * c, 6)}$`, `$${this.frac(g1 + (6 - k) * g2, 6)}$`].filter((o) => Number.isInteger(Ev) || !/^\$-?\d+\$$/.test(o)),
'La moyenne des gains sur un grand nombre de parties est proche de l\'espérance du gain.',
`Gain ${g1} pour la face 6, ${g2} pour ${k === 5 ? 'la face 5' : `les faces ${k} à 5`}, $-${c}$ pour les faces 1 à ${k - 1}.`,
`$E(G) = \\frac{${g1} + ${6 - k} \\times ${g2} - ${k - 1} \\times ${c}}{6} = ${E}$ (chaque face a la probabilité $\\frac{1}{6}$). Pour ${Nsim} parties, la moyenne affichée est proche de $${E}$ (loi des grands nombres).`
);
}
const p = this.randChoice([0.5, 0.25, 0.125]);
const cube = Math.random() < 0.35;
let A = cube ? this.randInt(3, 60) : this.randInt(2, 90);
while (cube ? Number.isInteger(Math.round(Math.cbrt(A) * 1e9) / 1e9) : Number.isInteger(Math.sqrt(A))) A++;
const f = (x) => (cube ? x * x * x : x * x);
let x = 0;
while (f(x) < A) x = x + p;
const both = Number.isInteger(x) || Math.random() < 0.5;
const pf = (v) => this._1S3_pyf(v);
const expr = cube ? 'x * x * x' : 'x * x';
return this.makeMcq(T, 4, 'Méthode par balayage',
'Approcher une racine par balayage',
`Qu'affiche le programme Python suivant ?${P(['x = 0', `while ${expr} < ${A}:`, `    x = x + ${p}`, both ? `print(x - ${p}, x)` : 'print(x)'])}`,
both ? `« ${pf(x - p)} ${pf(x)} »` : N(x),
both ? [`« ${pf(x)} ${pf(x + p)} »`, `« ${pf(x - 2 * p)} ${pf(x - p)} »`, `« 0 ${pf(x)} »`] : [N(x - p), N(x + p), N(Math.round(x / p) * p === x ? x - 2 * p : x + 2 * p)],
`\`x\` augmente de $${this.dec(p, 3)}$ tant que $x^${cube ? 3 : 2} < ${A}$.`,
`Le programme s'arrête au premier multiple de $${this.dec(p, 3)}$ dont le ${cube ? 'cube' : 'carré'} atteint ${A} : il encadre $${cube ? `\\sqrt[3]{${A}}` : `\\sqrt{${A}}`}$.`,
`$${this.dec(x - p, 4)}^${cube ? 3 : 2} = ${this.dec(f(x - p), 6)} < ${A}$ et $${this.dec(x, 4)}^${cube ? 3 : 2} = ${this.dec(f(x), 6)} \\ge ${A}$ : la boucle s'arrête avec \`x = ${pf(x)}\`. On en déduit $${this.dec(x - p, 4)} < ${cube ? `\\sqrt[3]{${A}}` : `\\sqrt{${A}}`} \\le ${this.dec(x, 4)}$. Affichage : ${both ? `« ${pf(x - p)} ${pf(x)} »` : N(x)}.`
);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const python = (lines) => '\n\n```python\n' + lines.join('\n') + '\n```\n\n';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1S3() {
const N = rnd(4, 6), L = Array.from({ length: N }, () => 0); let z = rnd(2, 5);
L.forEach((_, i) => { L[i] = z; z += rnd(2, 5); });
const k = rnd(1, N - 2), f = rnd(1, 3), rang = (i) => (i === 1 ? '1er' : `${i}e`);
const lu = f === 1 ? L[k - 1] : L[k], der = f === 2 ? L[N - 1] : lu + 1, long = f === 3 ? N : N + 1;
return {
type: 'relations', sujet: 'indices d\'une liste', intro: `Voici un programme.${python([`L = [${L.join(', ')}]`, `L.append(L[${k}] + 1)`, 'print(L[-1] + len(L))'])}${nom()} cherche ce qu'il affiche.`, fausse: f,
lignes: [{ t: `L[${k}] est le ${rang(f === 1 ? k : k + 1)} élément : il vaut $${lu}$.`, c: `${lu} = ${L[k]}` },
{ t: f === 2 ? `On ajoute $${lu + 1}$ à la liste. L[-1] vaut $${der}$.` : `On ajoute $${lu} + 1 = ${lu + 1}$ à la fin de la liste : L[-1] vaut $${der}$.`, c: `${der} = ${L[k] + 1}` },
{ t: `La liste contient $${long}$ éléments : len(L) vaut $${long}$.`, c: `${long} = ${N + 1}` },
{ t: `Le programme affiche $${der} + ${long} = ${der + long}$.`, c: `${der + long} = ${L[k] + 1 + N + 1}` }],
pourquoi: [`Les indices commencent à $0$ : L[0] est le premier élément, et L[${k}] est le ${k + 1}e.`, `append place le nouvel élément à la fin : L[-1] est donc $${L[k] + 1}$, et non l'ancien dernier élément.`, `La liste avait $${N}$ éléments, et append en a ajouté un.`][f - 1],
correction: `L[${k}] vaut $${L[k]}$, donc on ajoute $${L[k] + 1}$ à la fin. La liste a maintenant $${N + 1}$ éléments. Le programme affiche $${L[k] + 1} + ${N + 1} = ${L[k] + N + 2}$.`,
demande: 'Quel nombre le programme affiche-t-il ?', reponse: L[k] + N + 2, cible: `${L[k]}+1+${N + 1}`,
indice: 'Écris la liste après append, avec l\'indice de chaque élément.', indice2: 'En Python, le premier indice est $0$, et L[-1] est le dernier élément.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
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
methode_1S3(tier) {
if (tier < 2 || tier > 3) return null;
const u = rnd(2, 9), q = rnd(2, 4), c = rnd(1, 9), n = rnd(5, 12);
return ordre({
code: true, sujet: `La suite $(u_n)$ vérifie $u_0 = ${u}$ et $u_{n+1} = ${q}u_n + ${c}$. On veut afficher la liste des termes de $u_0$ à $u_{${n}}$. Les lignes du programme Python sont mélangées.`,
etapes: [`u = ${u}`, 'termes = [u]', `for i in range(${n}):`, `    u = ${q} * u + ${c}`, '    termes.append(u)', 'print(termes)'],
indice: 'La liste contient déjà le premier terme avant la boucle.',
retenir: `La boucle calcule un nouveau terme avant de l'ajouter. Elle fait ${n} tours : la liste contient alors ${n + 1} termes, avec celui de rang $0$.`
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
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const repere = G.atelierFigures.repere;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const ligne = G.atelierFigures.ligne;
const T = G.atelierFigures.T;
const py = (...l) => programme(l, 'python'), co = (s) => `\`${s}\``, crochets = (l) => `[${l.join(', ')}]`, suite = (n) => Array.from({ length: n }, (_, i) => i);
const et = (b) => (b ? ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}` : '');
const lignes = (q) => ((q.statement.match(/```python\n([\s\S]*?)```/) || [])[1] || '').trimEnd().split('\n');
const val = (e, v = {}) => {
const t = e.match(/\d+\.?\d*|\w+|\*\*|\/\/|[-+*/%()]/g) || []; let i = 0;
const atome = () => { const x = t[i++]; if (x === '(') { const y = somme(); i++; return y; } return x in v ? v[x] : Number(x); };
const puis = () => { const a = atome(); return t[i] === '**' ? (i++, a ** signe()) : a; };
const signe = () => (t[i] === '-' ? (i++, -signe()) : puis());
const produit = () => { let a = signe(); while (['*', '/', '%'].includes(t[i])) { const o = t[i++], b = signe(); a = o === '*' ? a * b : o === '/' ? a / b : a % b; } return a; };
const somme = () => { let a = produit(); while (t[i] === '+' || t[i] === '-') a = t[i++] === '+' ? a + produit() : a - produit(); return a; };
return somme();
};
const vrai = (c, v) => c.split(' or ').some((y) => { const [, a, o, b] = y.match(/^(.*?) ([<>=]=?) (.*)$/), p = val(a, v), q = val(b, v); return { '<': p < q, '<=': p <= q, '>': p > q, '>=': p >= q, '==': p === q }[o]; });
const portee = (t) => { const [a, b] = t.split(',').map(Number), [x, y] = b === undefined ? [0, a] : [a, b]; return suite(Math.max(0, y - x)).map((k) => k + x); };
const suivre = (L, v = {}) => {
const H = [], fait = (t) => { const m = t.trim().match(/^(\w+) = ([^[\]]+)$/); if (m) v[m[1]] = val(m[2], v); };
for (let i = 0; i < L.length; i++) {
const m = L[i].match(/^(?:for (\w) in range\((.*?)\)|while (.*)):$/);
if (!m) { fait(L[i]); continue; }
const corps = []; while (/^ {4}/.test(L[i + 1] || '')) corps.push(L[++i]);
const tour = () => { corps.forEach(fait); H.push({ ...v }); };
H.push({ ...v });
if (m[1]) portee(m[2]).forEach((k) => { v[m[1]] = k; tour(); }); else while (vrai(m[3], v) && H.length < 2000) tour();
}
return H;
};
const TOT = 'À ce rang, la condition du `while` est encore vraie : la boucle continue.', TARD = 'À ce rang, la boucle est déjà arrêtée : dès que la condition est fausse, il n\'y a plus de tour.';
const erreurs = (q, o) => {
const L = lignes(q), code = L.join('\n'), n = (x) => (Number.isFinite(x) ? o.decimal(x, 6) : 'rien');
const choix = (f) => (q.options || []).map((t) => { const m = f(t.replace(/[`$]/g, '')); return m && { a: t, m }; }).filter(Boolean);
const tri = (l) => choix((t) => (l.find(([re]) => re.test(t)) || [])[1]);
switch (q.title) {
case 'Indices et longueur d\'une liste': {
const D = (code.match(/^L = \[(.*)\]$/m) || ['', ''])[1].split(', ').map(Number), M = D.slice(), e = code.match(/print\((.*)\)$/)[1];
L.forEach((t) => { let m; if ((m = t.match(/^L\.append\((\d+)\)/))) M.push(+m[1]); else if ((m = t.match(/^L\[(\d+)\] = (\d+)/))) M[+m[1]] = +m[2]; });
const N = M.length, k = e === 'L[-1]' ? N - 1 : e === 'len(L)' ? -1 : e === 'L[len(L) - 2]' ? N - 2 : Number(e.slice(2, -1));
if (k < 0) return [{ a: n(N - 1), m: D.length < N ? 'Refais la liste après `append`, puis compte ses éléments, et non son dernier indice.' : 'C\'est le dernier indice. `len(L)` compte les éléments, et le premier a pour indice $0$.' }, { a: n(M[N - 1]), m: 'C\'est le dernier élément. `len(L)` donne la longueur de la liste.' }, { a: n(N + 1), m: `Recompte les éléments de la liste finale.${L.some((t) => /^L\[\d+\] = /.test(t)) ? ' `L[i] = x` remplace un élément : la longueur ne change pas.' : ''}` }];
return [
...(D[e === 'L[-1]' ? D.length - 1 : k] === M[k] ? [] : [{ a: n(D[e === 'L[-1]' ? D.length - 1 : e === 'L[len(L) - 2]' ? D.length - 2 : k]), m: 'C\'était vrai dans la liste de départ. Écris la liste après chaque instruction qui la modifie.' }]),
{ a: n(M[k - 1]), m: e === 'L[-1]' ? 'C\'est l\'avant-dernier élément. Relis ce que désigne l\'indice $-1$.' : 'As-tu compté les indices à partir de $1$ ? Le premier élément a pour indice $0$.' },
{ a: n(M[k + 1]), m: 'C\'est l\'élément d\'à côté. Écris les indices $0$, $1$, $2$… sous la liste.' },
{ a: n(k), m: 'C\'est un indice, c\'est-à-dire une place. Le programme affiche la valeur rangée à cette place.' },
{ a: n(N), m: 'C\'est le nombre d\'éléments. Le programme affiche un élément de la liste.' },
{ a: n(M[0]), m: 'C\'est le premier élément. Écris les indices sous la liste.' }
];
}
case 'Liste en compréhension': {
const [, f, , r] = code.match(/\[(.*?) for (\w) in range\((.*?)\)\]/), e = code.match(/print\((.*)\)$/)[1], K = portee(r), F = (k) => val(f, { k }), [a, b] = [K[0], K[K.length - 1] + 1];
if (e === 'len(L)') return [{ a: n(K.length + 1), m: 'As-tu compté la borne de droite ? Elle est exclue de `range`.' }, { a: n(b), m: 'Compte les valeurs de `k` une par une : `range` ne commence pas à $0$ ici.' }, { a: n(F(b - 1)), m: 'C\'est le dernier élément. `len(L)` donne le nombre d\'éléments.' }];
if (e === 'L') return choix((t) => { const V = t.replace(/[«»\s[\]]/g, '').split(',').map(Number); return V[0] !== F(a) ? 'Regarde le premier élément : pour quelle valeur de `k` est-il calculé ?' : V.length > K.length ? 'Cette liste va jusqu\'à la borne de droite, qui est exclue de `range`.' : V.length < K.length ? 'Cette liste est trop courte : compte les valeurs prises par `k`.' : null; });
const i = Number(e.slice(2, -1));
return [{ a: n(F(K[i - 1])), m: 'As-tu compté les indices à partir de $1$ ? L\'élément d\'indice $0$ est le premier.' }, ...(a ? [{ a: n(F(i)), m: 'Tu as remplacé `k` par l\'indice. Écris d\'abord toute la liste : `k` ne commence pas à $0$.' }] : []), { a: n(F(K[i] + 1)), m: 'C\'est l\'élément qui suit. Écris les indices sous la liste, à partir de $0$.' }];
}
case 'Liste filtrée': {
const [, N, d] = code.match(/range\(1, (\d+)\) if k % (\d+)/).map(Number), e = code.match(/print\((.*)\)$/)[1], M = suite(N).filter((k) => k && k % d === 0), s = M.reduce((x, y) => x + y, 0), c = M.length, bord = N % d === 0, B = `$${N}$ est un multiple de $${d}$, mais c'est la borne de droite de \`range\` : elle est exclue.`;
if (e === 'len(L)') return [{ a: n(c + 1), m: bord ? B : `\`k\` part de $1$, et non de $0$. Écris toute la liste, puis compte ses éléments.` }, { a: n(c - 1), m: `Écris toute la liste, du premier multiple de $${d}$ au dernier, puis compte ses éléments.` }, { a: n(d), m: 'C\'est le premier élément. `len(L)` donne le nombre d\'éléments.' }, { a: n(s), m: 'C\'est la somme des éléments. `len(L)` les compte.' }, { a: n(M[c - 1]), m: 'C\'est le dernier élément. `len(L)` donne le nombre d\'éléments.' }, { a: n(N - 1), m: 'C\'est le nombre de valeurs prises par `k`. Seules celles qui vérifient la condition sont gardées.' }];
if (e === 'sum(L)') return [...(bord ? [{ a: n(s + N), m: B }] : []), { a: n(c), m: 'C\'est le nombre d\'éléments. `sum(L)` les additionne.' }, { a: n(d), m: 'C\'est le premier élément. `sum(L)` additionne tous les éléments.' }, { a: n(s - M[c - 1]), m: 'Il manque un élément à ta somme : écris toute la liste avant d\'additionner.' }, { a: n((N * (N - 1)) / 2), m: 'Tu as additionné tous les entiers. La condition ne garde que certains d\'entre eux.' }];
return [...(bord ? [{ a: n(N), m: B }] : [{ a: n(M[c - 1] + d), m: 'Ce multiple dépasse la dernière valeur prise par `k`.' }]), { a: n(M[c - 2]), m: 'C\'est l\'avant-dernier élément. `L[-1]` désigne le dernier.' }, { a: n(M[0]), m: 'C\'est le premier élément. L\'indice $-1$ se compte à partir de la fin.' }, { a: n(N - 1), m: `C'est la dernière valeur de \`k\`, mais elle n'est pas un multiple de $${d}$ : elle n'est pas dans la liste.` }];
}
case 'Compléter une liste en compréhension': {
const f = code.match(/\[(.*?) for k/)[1], but = q.statement.match(/liste `\[(.*?)\]`/)[1].split(', ').map(Number);
return choix((t) => { const K = portee(t.slice(6, -1)); return val(f, { k: K[0] }) !== but[0] ? 'Avec ce `range`, calcule le premier élément : est-ce bien celui de la liste voulue ?' : K.length !== but.length ? 'Compte les éléments obtenus avec ce `range` : la borne de droite est exclue.' : null; });
}
case 'Compléter une construction de liste':
return tri([[/^append\(/, '`append` s\'écrit après le nom de la liste et un point.'], [/^L\[k\]/, 'Cette instruction remplace un élément existant. Au départ, la liste est vide : Python s\'arrête sur une erreur.'], [/^L = /, 'À chaque tour, `L` est remplacée par un seul nombre : ce n\'est plus une liste.'], [/^L\.append\(k\)$/, 'Cette instruction ajoute `k` lui-même. Calcule le premier élément de la liste voulue.']]);
case 'Calculer un terme d\'une suite': case 'Terme d\'une suite récurrente': {
const H = suivre(L), N = H.length - 1, m = code.match(/u = (-?\d*)(?: \* )?u ([+-]) (\d+)$/m), a = m && (m[1] === '-' ? -1 : Number(m[1] || 1)), b = m && Number(m[2] + m[3]);
let x = H[0].u; if (m && b) for (let i = 0; i < N; i++) x = a * (x + b);
return [{ a: n(H[N - 1].u), m: 'Il manque un tour. Écris la valeur de `u` au départ, puis après chaque tour, et compte les tours.' }, { a: H.slice(1, N - 1).map((h) => n(h.u)), m: 'C\'est une valeur de `u` en cours de route. La boucle n\'est pas finie : compte les tours.' }, ...(m && b ? [{ a: n(x), m: 'La multiplication est prioritaire : elle ne porte que sur `u`, pas sur la somme.' }] : []), { a: n(m ? a * H[N].u + (b || 0) : NaN), m: 'Tu as fait un tour de trop. `range(n)` donne $n$ valeurs, en partant de $0$.' }, { a: n(H[0].u), m: 'C\'est la valeur de départ de `u`. Refais les tours un par un, sans en sauter.' }, { a: [n(H[N].u - 1), n(H[N].u + 1)], m: 'Un des calculs est faux. Écris la valeur de `u` après chaque tour, puis vérifie les signes.' }];
}
case 'Suite définie explicitement': {
const f = code.match(/return (.*)/)[1], [x, y] = [...code.matchAll(/u\((\d+)\)/g)].map((m) => +m[1]), u = (k) => val(f, { n: k });
return [{ a: n(u(x)), m: `C'est $u_{${x}}$ seul. Le programme affiche une différence de deux termes.` }, { a: n(u(y)), m: `C'est $u_{${y}}$ seul. Le programme affiche une différence de deux termes.` }, { a: n(u(x - y)), m: `Tu as calculé $u_{${x - y}}$, le terme de rang $${x} - ${y}$. Il faut calculer les deux termes, puis soustraire.` }, { a: n(u(y) - u(x)), m: 'Tu as soustrait dans l\'autre ordre. Relis les parenthèses de `print`.' }, { a: n(u(x) + u(y)), m: 'Tu as additionné les deux termes. Le signe entre eux est un moins.' }, { a: n(u(1) - u(0)), m: 'C\'est $u_1 - u_0$. Ici, l\'écart entre deux termes voisins change : calcule les deux termes demandés.' }];
}
case 'Somme de termes d\'une suite': case 'Somme et ordre des instructions': {
const H = suivre(L), N = H.length - 1, avant = code.indexOf('s = s + u') < code.lastIndexOf('u ='), U = H.map((h) => h.u), S = (l) => l.reduce((x, y) => x + y, 0);
return [{ a: n(avant ? S(U.slice(1)) : S(U.slice(0, N))), m: avant ? 'Tu as changé `u` avant de l\'ajouter. Dans la boucle, quelle ligne vient en premier ?' : 'Tu as ajouté `u` avant de le changer. Dans la boucle, quelle ligne vient en premier ?' }, { a: n(U[N]), m: 'C\'est la dernière valeur de `u`. Le programme affiche `s`, qui additionne les termes.' }, { a: n(U[N - 1]), m: 'C\'est une valeur de `u`. Le programme affiche `s`, qui additionne les termes.' }, { a: n(S(U)), m: 'Tu as ajouté un terme de trop : écris la valeur de `s` après chaque tour.' }, { a: n(H[N - 1].s), m: 'Il manque un tour. Écris la valeur de `s` après chaque tour, et compte les tours.' }, { a: n(H[N].s - U[0]), m: 'La valeur de départ de `u` est-elle ajoutée ? Suis le premier tour ligne par ligne.' }];
}
case 'Liste des premiers termes': {
const [, f] = code.match(/append\((.*)\)/), N = Number(code.match(/range\((\d+)\)/)[1]), g = f.replace('L[k]', 'u'), u0 = Number(code.match(/L = \[(-?\d+)\]/)[1]), m = g.match(/^(-?\d+) \* u ([+-]) (\d+)$/);
const T = (s, k) => { const l = [u0]; for (let i = 1; i < k; i++) l.push(s(l[i - 1])); return l; }, ec = (l) => [`(${l.join(';')})`, `« [${l.join(', ')}] »`], U = T((u) => val(g, { u }), N + 2);
return [{ a: ec(U.slice(1)), m: 'La liste contient déjà un élément avant la boucle : `L` ne commence pas par le premier terme calculé.' }, { a: ec(U.slice(1, N + 1))[1], m: 'La liste contient déjà un élément avant la boucle.' }, { a: ec(U)[1], m: 'Compte les tours : chaque tour ajoute un seul élément.' }, { a: ec(U.slice(0, N))[1], m: 'Il manque un élément : la liste en a déjà un avant la boucle, et chaque tour en ajoute un.' }, ...(m ? [{ a: ec(T((u) => m[1] * (u + Number(m[2] + m[3])), N + 1)), m: 'La multiplication est prioritaire : elle ne porte que sur `L[k]`.' }] : [])];
}
case 'Trouver l\'erreur : indices d\'une liste':
return ['1', '2', '3', '4'].map((a) => ({ a, m: 'Refais cette ligne toi-même : suppose les lignes précédentes justes, et écris les indices sous la liste.' }));
case 'Corriger l\'erreur : indices d\'une liste': {
const D = code.match(/L = \[(.*)\]/)[1].split(', ').map(Number), k = Number(code.match(/L\[(\d)\] \+/)[1]), v = o.nombres(q.statement.split('**Ligne 3**')[1].split('Ce travail')[0]).pop(), plus = /len\(L\)/.test(code);
return [{ a: n(v), m: 'C\'est le résultat du travail faux. Reprends le programme depuis la première ligne.' }, { a: n(D[k]), m: 'C\'est l\'élément lu dans la liste. Il reste une étape avant l\'affichage.' }, ...(plus ? [{ a: n(D[k] + 1), m: 'C\'est l\'élément ajouté. Le programme affiche une somme de deux nombres.' }] : [{ a: n(D[4]), m: 'C\'était le dernier élément avant `append`. La liste a changé.' }])];
}
case 'Remettre un programme dans l\'ordre': {
const l = {}; [...q.statement.matchAll(/\*\*([A-F])\.\*\* `(.*?)`/g)].forEach(([, x, t]) => { l[/append/.test(t) ? 'a' : /^·+u =/.test(t) ? 'c' : /^u =/.test(t) ? 'u' : /^termes/.test(t) ? 't' : /^for/.test(t) ? 'f' : 'p'] = x; });
const s = (t) => [...t].map((x) => l[x]).join('');
return [{ a: s('utfacp'), m: 'À chaque tour, tu ajoutes l\'ancienne valeur de `u` : le premier terme serait deux fois dans la liste.' }, { a: [s('tufcap'), s('tufacp')], m: 'La liste contient `u` dès sa création : `u` doit donc déjà avoir une valeur.' }, { a: [s('utfpca'), s('utfcpa')], m: 'L\'affichage n\'est pas décalé : il vient après toute la boucle.' }];
}
case 'Traduire un algorithme en Python':
return tri([[/==/, '`==` teste une égalité : `u` ne change pas. L\'affectation s\'écrit avec un seul signe égal.'], [/= u$/, 'À gauche du signe égal, on écrit la variable qui reçoit la valeur.'], [/\(/, 'Les parenthèses changent le calcul : dans l\'algorithme, la multiplication ne porte que sur u.'], [/\* k/, 'Le calcul utilise `u`, la valeur précédente, et non le numéro du tour.']]);
case 'Compléter le nombre de tours': {
const N = Number(q.statement.match(/affiche \$u_\{(\d+)\}/)[1]);
return choix((t) => (/,/.test(t) ? `Écris les valeurs données par \`range(${t})\` : combien y en a-t-il ?` : Number(t) === N ? null : 'Chaque tour fait passer d\'un terme au suivant. Sur un petit cas, combien de tours faut-il de $u_0$ à $u_2$ ?'));
}
case 'Compléter un accumulateur':
return tri([[/^s = u$/, '`s` est remplacé à chaque tour : les termes précédents sont perdus.'], [/^s = s \+ k$/, '`k` est le numéro du tour. On veut additionner les termes de la suite.'], [/^u = s \+ u$/, 'C\'est `s` qui est affiché à la fin : avec cette ligne, `s` ne change jamais.'], [/= s$/, 'À gauche du signe égal, on écrit la variable qui reçoit la valeur.'], [/^\d+$/, 'Compte les termes de la somme, sans oublier $u_0$ : chaque tour en ajoute un.'], [/^1, /, 'Écris les valeurs données par ce `range` : combien de tours cela fait-il ?'], [/^u = /, 'Calcule $u_1$ et $u_2$ avec la relation de l\'énoncé, puis avec cette ligne.']]);
case 'Algorithme de seuil': case 'Seuil pour une suite arithmético-géométrique': case 'Fonction seuil': case 'Seuil pour une somme': {
const A = Number((code.match(/print\(seuil\((\d+)\)\)/) || [])[1]), P = A ? L.filter((t) => /^ {4}/.test(t) && !/return/.test(t)).map((t) => t.slice(4)) : L, H = suivre(P, A ? { A } : {}), N = H.length - 1, f = H[N], somme = 's' in f;
const S = somme ? Number(code.match(/s < (\d+)/)[1]) : 0, seul = somme ? H.findIndex((h, i) => i && h.s - H[i - 1].s >= S) : -1;
const pas = !somme && Math.abs(H[1].u - H[0].u), but = !somme && Number((code.match(/while u [<>]=? (\d+\.?\d*)/) || [])[1] || A);
return [{ a: n(N - 1), m: TOT }, { a: [n(N + 1), n(N + 2)], m: TARD }, { a: n(somme ? f.s : f.u), m: 'C\'est la valeur atteinte à la fin. Le programme affiche `n`, le nombre de tours.' }, ...(somme && seul < 0 ? [{ a: n(suite(200).find((i) => i && val(code.match(/s = s \+ (.*)/)[1], { n: i }) >= S)), m: 'À ce rang, c\'est le terme ajouté qui atteint le seuil, à lui seul. La boucle surveille la somme de tous les termes.' }] : []),
...(!somme && pas ? [{ a: n(Math.ceil(Math.abs(but - H[0].u) / pas)), m: 'C\'est ce qu\'on trouve en ajoutant ou en retirant toujours la même quantité. Ici, la variation change à chaque tour.' }] : [])];
}
case 'Compléter la condition d\'un seuil': {
const bon = q.options[q.correctIndex].replace(/`/g, '');
return choix((t) => (t === bon ? null : t.split(' ')[1][0] !== bon.split(' ')[1][0] ? 'C\'est vers le but, et non la condition pour continuer. Avec cette ligne, teste la valeur de départ de `u`.' : 'Que se passe-t-il quand `u` est exactement égal au seuil ? La boucle doit-elle continuer ?'));
}
case 'Traduire un algorithme de seuil':
return tri([[/==/, '`==` teste une égalité : la variable ne change pas. L\'affectation s\'écrit avec un seul signe égal.'], [/= [un]$/, 'À gauche du signe égal, on écrit la variable qui reçoit la valeur.'], [/^n = /, 'La variable `n` compte les tours. De combien augmente-t-elle à chaque tour, dans l\'algorithme ?'], [/^u = /, 'Compare avec la ligne de l\'algorithme : même opération, même nombre ?']]);
case 'Compléter une évolution en pourcentage':
return tri([[/^u = u [+-] \d+ \/ 100$/, 'Tu ajoutes ou retires toujours le même petit nombre. Un pourcentage se prend **de** la quantité `u`.'], [/^u = u [+-] \d+$/, 'Tu ajoutes ou retires toujours le même nombre. Le pourcentage de `u` change à chaque étape.'], [/^u = \d+ \* u$/, 'Teste cette ligne avec la valeur de départ : la quantité devient énorme dès la première étape.'], [/^u = \d+ \* u \/ 100$/, 'Cette ligne garde seulement la partie retirée. Que doit-il rester après une baisse ?']]);
case 'Simulation et fréquence': case 'Simulation de deux dés': {
const F = Number(code.match(/randint\(1, (\d+)\)/)[1]), deux = /b = randint/.test(code), c = code.match(/if (.*):/)[1], cas = suite(F * (deux ? F : 1)).map((i) => ({ a: 1 + (i % F), b: 1 + Math.floor(i / F) })), k = cas.filter((v) => vrai(c, v)).length, N = cas.length, m = c.match(/^(.*) (>=?) (.*)$/);
const k2 = m ? cas.filter((v) => vrai(`${m[1]} ${m[2] === '>' ? '>=' : '>'} ${m[3]}`, v)).length : k;
return [{ a: o.fraction(N - k, N), m: 'C\'est la probabilité de l\'événement contraire. Dans quel cas la fonction renvoie-t-elle $1$ ?' }, ...(deux ? [{ a: [o.fraction(k, 2 * F), o.fraction(k, 2 * F - 1)], m: `Avec deux dés à $${F}$ faces, les issues sont des couples : il y en a $${N}$.` }, ...(c === 'a > b' ? [{ a: '1/2', m: 'Les cas d\'égalité comptent aussi parmi les issues : ils ne vérifient pas `a > b`.' }] : [])] : []), ...(k2 !== k ? [{ a: o.fraction(k2, N), m: 'Regarde le signe de la condition : l\'égalité est-elle acceptée ?' }] : []), { a: o.fraction(1, F), m: 'C\'est la probabilité d\'une seule face. Compte toutes les issues qui vérifient la condition.' }, { a: [o.fraction(k - 1, N), o.fraction(k + 1, N)], m: 'Recompte les issues favorables, par exemple dans un tableau : une issue est mal comptée.' }, { a: n(k), m: 'C\'est le nombre d\'issues favorables. Une fréquence est comprise entre $0$ et $1$.' }, ...(deux ? [{ a: o.fraction(3, 11), m: 'Les onze sommes possibles n\'ont pas la même probabilité : compte les couples.' }].filter(() => F === 6) : [{ a: o.fraction(k, F + 1), m: `Le dé a $${F}$ faces : la probabilité se calcule sur ces $${F}$ issues.` }])];
}
case 'Simulation d\'un gain': {
const [a, b, c] = [...code.matchAll(/return (-?\d+)/g)].map((m) => +m[1]), k = Number(code.match(/elif d >= (\d)/)[1]);
return [{ a: o.fraction(a + b + c, 3), m: 'Les trois gains n\'ont pas la même probabilité : compte les faces du dé qui donnent chacun d\'eux.' }, { a: o.fraction(a + (6 - k) * b - (k - 1) * c, 6), m: 'Le dernier gain est négatif : c\'est une perte, elle se retranche.' }, { a: o.fraction(a + (6 - k) * b, 6), m: 'Tu as oublié les faces qui font perdre : le total porte sur les six faces.' }, { a: o.fraction(a + (7 - k) * b + (k - 1) * c, 6), m: 'La face $6$ est déjà traitée par le premier test : ne la compte pas une deuxième fois.' }, { a: o.fraction(a + (5 - k) * b + k * c, 6), m: `Regarde le test \`d >= ${k}\` : la face $${k}$ le vérifie-t-elle ?` }, { a: n(a + (6 - k) * b + (k - 1) * c), m: 'C\'est le total sur les six faces. Une moyenne demande encore une division.' }];
}
case 'Méthode par balayage': {
const H = suivre(L), x = H[H.length - 1].x, p = Number(code.match(/x \+ (.*)$/m)[1]), S = Number(code.match(/< (\d+)/)[1]), e = /x \* x \* x/.test(code) ? 3 : 2;
if (/print\(x - /.test(code)) return choix((t) => { const [u, v] = t.replace(/[«»]/g, '').trim().split(' ').map(Number); return v < x ? 'Ces deux valeurs vérifient encore la condition du `while` : la boucle ne s\'est pas arrêtée là.' : u === 0 ? '`x` a changé à chaque tour. Le premier nombre affiché n\'est pas la valeur de départ.' : v > x ? 'Le premier de ces nombres ne vérifie déjà plus la condition : la boucle s\'est arrêtée avant.' : null; });
return [{ a: [n(x - p), n(x - 2 * p)], m: 'Cette valeur vérifie encore la condition du `while` : la boucle continue.' }, { a: [n(x + p), n(x + 2 * p)], m: 'La boucle s\'arrête dès que la condition est fausse. Elle l\'est déjà pour une valeur plus petite.' }, { a: [o.decimal(S ** (1 / e), 1), o.decimal(S ** (1 / e), 2), o.decimal(S ** (1 / e), 3)], m: `C'est une valeur approchée de la racine. Le programme, lui, avance de $${nb(p)}$ en $${nb(p)}$.` }, { a: n(H.length - 1), m: 'C\'est le nombre de tours. Le programme affiche `x`.' }];
}
case 'Compléter un test sur deux dés':
return tri([[/^a( \+ b)? = /, 'Un seul signe égal est une affectation : après `if`, Python s\'arrête sur une erreur.'], [/^a \* b/, 'Cette condition porte sur le produit des deux résultats.'], [/^a !=|^a % 2 == 1/, 'Cette condition est vraie exactement quand l\'événement n\'est pas réalisé.'], [/^a \+ b == 2$/, 'Essaie avec deux fois le résultat $3$ : cette condition est fausse, et pourtant les résultats sont égaux.'], [/^a \/+ 2/, 'La parité se lit sur le reste de la division par $2$, et non sur le quotient.'], [/^a \+ b [<>]/, 'Teste cette condition quand la somme vaut exactement le nombre de l\'énoncé, puis une valeur plus grande.']]);
case 'Compléter un balayage':
return tri([[/==/, 'La valeur cherchée n\'est presque jamais atteinte exactement. Au départ, cette condition est fausse : la boucle ne tourne pas.'], [/>/, 'Au départ, `x` vaut $0$ : cette condition est fausse, la boucle ne tourne pas.'], [/^x </, 'Cette condition compare `x` lui-même au nombre, et non sa puissance.'], [/^x \* x </, 'On cherche une racine cubique : quelle puissance de `x` faut-il comparer ?']]);
case 'Compléter une simulation':
return tri([[/==/, 'Cette condition n\'est vraie que pour une seule face.'], [/./, 'Écris la liste des faces qui vérifient cette condition, puis compte-les.']]);
default: return [];
}
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1S3(q, o) {
const vu = new Set([String(q.answer), 'rien']);
return erreurs(q, o).map((f) => (f.a instanceof RegExp ? f : { a: [].concat(f.a).filter((x) => !vu.has(x) && vu.add(x)), m: f.m })).filter((f) => f.a instanceof RegExp || f.a.length);
},
familles_1S3() {
return {
1: [
() => {
const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'], MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const v = rnd(0, 2), N = [7, 12, rnd(6, 8)][v], i = rnd(1, N - 2), V = cherche(() => suite(N).map(() => [rnd(13, 27), rnd(31, 98), rnd(21, 79)][v]), (l) => new Set(l).size === N);
const prog = v === 1 ? ['P = [' + V.slice(0, 6).join(', ') + ',', '     ' + V.slice(6).join(', ') + ']', 'print(P[...])'] : [`${v ? 'L' : 'T'} = ${crochets(V)}`, `print(${v ? 'L' : 'T'}[...])`];
return exo({
title: 'Retrouver l\'indice d\'une valeur', skill: 'Passer d\'une place dans une liste à un indice',
statement: [`La liste \`T\` contient les températures d'une semaine, en °C, du lundi au dimanche. On veut afficher celle du **${JOURS[i]}**.`, `La liste \`P\` contient la hauteur de pluie de chaque mois, en mm, de janvier à décembre. On veut afficher celle du mois **${/^[ao]/.test(MOIS[i]) ? "d'" : 'de '}${MOIS[i]}**.`, `On veut que ce programme affiche $${V[i]}$.`][v] + `${py(...prog)}Quel entier naturel faut-il écrire à la place des trois points ?`,
answer: String(i), hint1: 'Quel est l\'indice du premier élément d\'une liste ?', hint2: `Le premier élément, $${V[0]}$, a pour indice $0$. Compte à partir de lui.`,
solution: `Les indices commencent à $0$. ${v === 2 ? `Le nombre $${V[i]}$ est à la place $${i + 1}$` : `${v ? 'Ce mois' : 'Ce jour'} est à la place $${i + 1}$`} : son indice est $${i + 1} - 1 = ${i}$.\n\nL'élément cherché est $${V[i]}$.`,
fautes: [{ a: String(i + 1), m: 'C\'est sa place en comptant à partir de $1$. Les indices de Python commencent à $0$.' }, { a: String(V[i]), m: 'C\'est la valeur à afficher. Entre les crochets, on écrit son indice.' }, { a: String(i - N), m: 'Cet indice négatif fonctionne aussi. On demande ici un entier naturel : compte depuis le début.' }]
});
},
() => {
const N = rnd(4, 7), V = cherche(() => suite(N).map(() => rnd(0, 9)), (l) => new Set(l).size === N), k = rnd(0, N - 1), w = V[k], dehors = (i) => i >= N || i < -N;
const p = (t, i, d) => ({ t: co(t), v: dehors(i), p: d }), der = `le dernier indice est $${N - 1}$`;
const P = [pick([p(`L[${N}]`, N, `la liste a $${N}$ éléments, mais ${der}.`), p('L[len(L)]', N, `\`len(L)\` vaut $${N}$, et ${der}.`)]), pick([p(`L[${N - 1}]`, N - 1, `c'est le dernier élément, car ${der}.`), p('L[len(L) - 1]', N - 1, `\`len(L) - 1\` vaut $${N - 1}$ : c'est le dernier indice.`)]),
pick([p('L[-1]', -1, 'l\'indice $-1$ désigne le dernier élément.'), p(`L[-${N}]`, -N, `les indices négatifs vont de $-1$ à $-${N}$ : c'est le premier élément.`), p(`L[-${N + 1}]`, -N - 1, `les indices négatifs s'arrêtent à $-${N}$.`)]), p(`L[L[${k}]]`, w, `\`L[${k}]\` vaut $${w}$, donc on cherche l'élément d'indice $${w}$ : ${w < N ? 'il existe' : `${der}, il n'existe pas`}.`)];
return multi({
titre: 'Indices permis et indices hors de la liste', competence: 'Reconnaître un indice qui provoque une erreur',
sujet: `On exécute \`L = ${crochets(V)}\`, puis une seule des instructions ci-dessous.`, question: 'Quelles instructions provoquent une erreur ?',
propositions: P.map((x) => ({ ...x, p: `${x.v ? 'Erreur' : 'Pas d\'erreur'} : ${x.p}` })),
indice: 'Écris les indices sous la liste, à partir de $0$. Quel est le dernier ?', indice2: 'Quand il y a deux paires de crochets, calcule d\'abord ce qui est à l\'intérieur.'
});
},
() => {
const N = rnd(4, 5), i = rnd(1, N - 2), x = rnd(11, 19), V = cherche(() => suite(N).map(() => rnd(2, 9)), (l) => new Set(l).size === N && l[i] !== i), v = rnd(0, 3), W = V.slice();
const PLACE = 'Écris les indices sous la liste de départ, à partir de $0$ : quel élément cette instruction change-t-elle ?', AJOUT = '`append` ajoute un élément : la liste serait plus longue.', RETIRE = 'Cette instruction retire un élément : la liste serait plus courte.', REMP = 'Cette instruction remplace un élément : la liste garde la même longueur.';
let bon, faux;
if (v === 0) { W[i] = x; bon = `L[${i}] = ${x}`; faux = [[`L[${i + 1}] = ${x}`, PLACE], [`L.append(${x})`, AJOUT], [`L.remove(${V[i]})`, RETIRE], [`L[${V[i]}] = ${x}`, 'Entre les crochets, on écrit un indice, et non la valeur à remplacer.']]; } else if (v === 1) { W.splice(i, 1); bon = `del L[${i}]`; faux = [[`del L[${i + 1}]`, PLACE], [`L.remove(${i})`, '`remove` cherche une valeur, et non un indice.'], ['L.pop()', '`pop()` sans nombre retire toujours le dernier élément.'], [`L[${i}] = 0`, REMP]]; } else if (v === 2) { W.push(x); bon = `L.append(${x})`; faux = [[`L[${N}] = ${x}`, 'On ne peut remplacer qu\'un élément qui existe : cet indice est hors de la liste.'], [`L[-1] = ${x}`, REMP], [`L = L + ${x}`, 'Python refuse d\'additionner une liste et un nombre.']]; } else { W.pop(); bon = 'L.pop()'; faux = [[`del L[${N}]`, 'Cet indice est hors de la liste : Python s\'arrête sur une erreur.'], ['del L[0]', PLACE], ['L.remove(-1)', '`remove` cherche une valeur. Le nombre $-1$ n\'est pas dans la liste.']]; }
return qcm({
title: 'Choisir l\'instruction qui transforme une liste', skill: 'Modifier, ajouter ou supprimer un élément',
statement: `Au départ, \`L\` vaut ${co(crochets(V))}.\n\nOn exécute **une seule** instruction.\n\nMaintenant, \`L\` vaut ${co(crochets(W))}.\n\nQuelle est cette instruction ?`,
bon: co(bon), faux: melange(faux.filter(([t]) => t !== `L.remove(${i})` || !V.includes(i))).map(([t, m]) => [co(t), m]),
hint1: 'La liste est-elle devenue plus longue, plus courte, ou de même longueur ?', hint2: 'Repère l\'élément qui a changé, puis son indice, en comptant à partir de $0$.',
solution: [`La longueur n'a pas changé : un élément est remplacé. $${V[i]}$, d'indice $${i}$, devient $${x}$.`, `La liste a perdu un élément : $${V[i]}$, dont l'indice est $${i}$.`, `Un élément, $${x}$, est ajouté à la fin.`, `Le dernier élément, $${V[N - 1]}$, a disparu.`][v] + `\n\nL'instruction est ${co(bon)}.`
});
},
() => {
const [nom, a, b, s0, s1, dit] = pick([['notes', 4, 19, 9, 13, 'Une liste contient les notes d\'un élève, sur $20$.'], ['trajets', 8, 45, 15, 25, 'Une liste contient les durées des trajets d\'une semaine, en minutes.'], ['prix', 3, 40, 12, 25, 'Une liste contient les prix des articles d\'un panier, en euros.'], ['ages', 7, 50, 15, 25, 'Une liste contient les âges des membres d\'un club.']]);
const op = pick(['>', '>=', '<', '<=']), somme = Math.random() < 0.4, f = { '>': (x, y) => x > y, '>=': (x, y) => x >= y, '<': (x, y) => x < y, '<=': (x, y) => x <= y }, tot = (l) => (somme ? l.reduce((x, y) => x + y, 0) : l.length);
const [V, s] = cherche(() => { const z = rnd(s0, s1); return [melange([z, ...suite(5).map(() => rnd(a, b, [z]))]), z]; }, ([l, z]) => { const k = l.filter((x) => f[op](x, z)).length; return k > 1 && k < 5 && new Set(l).size === 6 && k !== 3; });
const bon = V.filter((x) => f[op](x, s)), autre = V.filter((x) => f[op.length > 1 ? op[0] : `${op}=`](x, s)), contre = V.filter((x) => !f[op](x, s));
return exo({
title: 'Compter ou additionner avec une condition', skill: 'Parcourir une liste par élément',
statement: `${dit}${py(`${nom} = [`, `    ${V.join(', ')}`, ']', 'r = 0', `for x in ${nom}:`, `    if x ${op} ${s}:`, `        r = r + ${somme ? 'x' : '1'}`, 'print(r)')}Quel nombre ce programme affiche-t-il ?`, answer: String(tot(bon)),
hint1: 'Entoure les éléments qui vérifient la condition. Que fait le programme pour chacun d\'eux ?', hint2: `Teste aussi $${s}$ lui-même : la condition \`${s} ${op} ${s}\` est-elle vraie ?`,
solution: `Les éléments qui vérifient \`x ${op} ${s}\` sont $${bon.join('$, $')}$.\n\n${somme ? `Le programme les additionne : il affiche $${bon.join(' + ')} = ${tot(bon)}$.` : `Le programme ajoute $1$ pour chacun d'eux : il les compte et affiche $${tot(bon)}$.`}`,
fautes: [{ a: String(tot(autre)), m: 'Regarde le signe de la condition : l\'égalité est-elle acceptée ?' }, { a: String(somme ? bon.length : bon.reduce((x, y) => x + y, 0)), m: `Lis la dernière ligne de la boucle : le programme ${somme ? 'ajoute `x`, il ne compte pas' : 'ajoute $1$ à chaque fois, il ne calcule pas une somme de valeurs'}.` }, { a: String(tot(contre)), m: 'Tu as gardé les éléments qui ne vérifient pas la condition.' }, { a: String(tot(V)), m: 'Tu as pris tous les éléments. Le `if` n\'en garde que certains.' }]
});
}
],
2: [
() => {
const avant = Math.random() < 0.5, surS = Math.random() < 0.7, j = rnd(2, 3), a = pick([1, 2, 3]), suites = (x, y) => { const U = [x]; suite(4).forEach((i) => U.push(a * U[i] + y)); return U; };
const S = (av, U) => { let s = 0; const l = [0]; for (let i = 1; i <= 3; i++) { s += U[av ? i - 1 : i]; l.push(s); } return l; };
const [u0, b] = cherche(() => [rnd(1, 6), rnd(-4, 5, [0])], ([x, y]) => { const U = suites(x, y), s = S(avant, U), z = S(!avant, U); return U[1] > 0 && U[1] !== x && (a > 1 || y > 1) && new Set([s[j], z[j], s[j - 1], U[j], U[j - 1], s[j - 1] + U[avant ? j : j - 1]]).size > 4 && s[j] !== z[j] && s[j] !== U[j] && z[j] !== U[j] && s[j - 1] !== U[j]; });
const U = suites(u0, b), s = S(avant, U), bon = surS ? s[j] : U[j], l1 = 's = s + u', l2 = `u = ${a === 1 ? 'u' : `${a} * u`}${et(b)}`;
const cell = (i, quoi) => (i < 2 ? `$${quoi ? s[i] : U[i]}$` : i === j && quoi === surS ? '?' : '…');
return exo({
title: 'Compléter un tableau d\'exécution', skill: 'Suivre les variables d\'une boucle tour après tour',
statement: `Voici un programme et le début de son tableau d'exécution. Chaque ligne donne les valeurs à la **fin** du tour.${py('s = 0', `u = ${u0}`, 'for k in range(4):', `    ${avant ? l1 : l2}`, `    ${avant ? l2 : l1}`)}\n${tableau([['tour', '`u`', '`s`'], ['départ', cell(0, false), cell(0, true)], ...[1, 2, 3].slice(0, j).map((i) => [`\`k = ${i - 1}\``, cell(i, false), cell(i, true)])])}\n\nQuel nombre faut-il écrire à la place du point d'interrogation ?`, answer: String(bon),
hint1: 'Refais un tour complet : exécute les deux lignes de la boucle, dans l\'ordre.', hint2: `Pars de la ligne \`k = 0\` et calcule la ligne \`k = 1\`.${surS ? ` Quand on calcule \`s\`, \`u\` ${avant ? 'n\'a pas encore' : 'a déjà'} changé.` : ''}`,
solution: suite(j).map((i) => (avant ? `Tour \`k = ${i}\` : \`s\` devient $${s[i]} + ${U[i]} = ${s[i + 1]}$, puis \`u\` devient $${U[i + 1]}$.` : `Tour \`k = ${i}\` : \`u\` devient $${U[i + 1]}$, puis \`s\` devient $${s[i]} + ${U[i + 1]} = ${s[i + 1]}$.`)).join('\n\n') + `\n\nLe nombre cherché est $${bon}$.`,
fautes: surS ? [{ a: String(S(!avant, U)[j]), m: `Regarde l'ordre des deux lignes : quand \`s\` change, \`u\` a-t-il ${avant ? 'déjà' : 'encore'} sa ${avant ? 'nouvelle' : 'ancienne'} valeur ?` }, { a: String(s[j - 1] + U[avant ? j : j - 1]), m: 'Refais le tour depuis le début : quelle est la valeur de `u` au moment où `s` change ?' }, { a: String(s[j - 1]), m: 'C\'est la valeur de `s` à la fin du tour précédent.' }, { a: String(U[j]), m: 'C\'est la valeur de `u`. On demande une valeur de `s`.' }]
: [{ a: String(U[j - 1]), m: 'C\'est la valeur de `u` à la fin du tour précédent.' }, { a: String(s[j]), m: 'C\'est la valeur de `s`. On demande une valeur de `u`.' }, ...(a > 1 ? [{ a: String(a * (U[j - 1] + b)), m: 'La multiplication est prioritaire : elle ne porte que sur `u`.' }] : [])]
});
},
() => {
const [nom, dit, bas, haut, pas] = pick([['A', 'Un randonneur relève son altitude toutes les dix minutes, en mètres.', 620, 900, 60], ['T', 'On relève la température à midi chaque jour, en °C.', 8, 24, 5], ['V', 'Un magasin note le nombre de clients de chaque jour.', 70, 180, 40]]);
const N = pas > 5 ? 6 : 7, cumul = Math.random() < 0.55, sens = cumul ? '>' : pick(['>', '<']), k = pas > 5 ? 10 : 1, ecarts = (l) => l.slice(1).map((x, i) => x - l[i]), nombre = (D, f) => D.filter(f).length, somme = (D) => D.reduce((x, y) => x + y, 0);
const V = cherche(() => { const l = [k * rnd(Math.ceil(bas / k), Math.floor(haut / k))]; while (l.length < N) l.push(l[l.length - 1] + k * rnd(-pas / k, pas / k)); return l; }, (l) => { const D = ecarts(l), h = nombre(D, (x) => x > 0), b = nombre(D, (x) => x < 0); return Math.min(...l) >= bas && Math.max(...l) <= haut && b > 0 && (cumul ? h > 1 && somme(D) > h : h > 0 && h + b === N - 2); });
const D = ecarts(V), plus = D.filter((x) => x > 0), moins = D.filter((x) => x < 0), garde = sens === '>' ? plus : moins, bon = cumul ? somme(plus) : garde.length;
return exo({
title: 'Comparer chaque élément au suivant', skill: 'Parcourir une liste par indice',
statement: `${dit}${py(`${nom} = ${crochets(V)}`, 'r = 0', `for i in range(len(${nom}) - 1):`, ...(cumul ? [`    e = ${nom}[i + 1] - ${nom}[i]`, '    if e > 0:', '        r = r + e'] : [`    if ${nom}[i + 1] ${sens} ${nom}[i]:`, '        r = r + 1']), 'print(r)')}Quel nombre ce programme affiche-t-il ?`, answer: String(bon),
hint1: 'Pour `i = 0`, quels éléments de la liste compare-t-on ?', hint2: 'Écris entre deux éléments voisins leur différence : le second moins le premier.',
solution: `Le programme compare chaque élément au suivant. Les différences successives sont $${D.join('$ ; $')}$.\n\n${cumul ? `Il additionne celles qui sont positives, c'est-à-dire les hausses : il affiche $${plus.join(' + ')} = ${bon}$.` : `Il compte celles qui sont strictement ${sens === '>' ? 'positives, donc les hausses' : 'négatives, donc les baisses'} : il y en a $${bon}$.`}`,
fautes: cumul ? [{ a: String(somme(D)), m: 'C\'est le dernier élément moins le premier. Seules les hausses sont additionnées : le `if` écarte les baisses.' }, { a: String(plus.length), m: 'C\'est le nombre de hausses. À chaque fois, le programme ajoute `e`, et non $1$.' }, { a: String(somme(plus) - somme(moins)), m: 'Tu as aussi additionné les baisses. Le `if` ne garde que les différences positives.' }]
: [{ a: String(garde.length + 1), m: 'Deux éléments voisins sont égaux : la condition est-elle vraie pour eux ?' }, { a: String((sens === '>' ? moins : plus).length), m: 'As-tu soustrait dans le bon ordre ? `i + 1` est la place de l\'élément suivant.' }, { a: String(N - 1), m: 'C\'est le nombre de comparaisons. Le compteur n\'augmente que si la condition est vraie.' }].filter((f, i, l) => f.a !== String(bon) && l.findIndex((g) => g.a === f.a) === i)
});
},
() => {
const u0 = pick([4, 6, 8]), d = pick([2, 3].filter((x) => x < u0 - 1)), v = rnd(0, 3);
const R = [[`u = u + ${d}`, (u) => u + d, 'Avec cette ligne, l\'écart entre deux points voisins serait toujours le même.'], [`u = 2 * u - ${u0 - d}`, (u) => 2 * u - u0 + d, 'Avec cette ligne, l\'écart entre deux points voisins doublerait à chaque rang.'], [`u = 0.5 * u + ${u0 / 2 + d}`, (u) => u / 2 + u0 / 2 + d, 'Avec cette ligne, l\'écart entre deux points voisins serait divisé par deux à chaque rang.'], [`u = u + k + ${d}`, (u, k) => u + k + d, 'Avec cette ligne, l\'écart entre deux points voisins augmenterait de $1$ à chaque rang.']];
const t = [u0]; suite(4).forEach((k) => t.push(R[v][1](t[k], k)));
const haut = Math.max(...t) + 2, e = suite(4).map((i) => t[i + 1] - t[i]);
return qcm({
title: 'Du graphique à l\'instruction', skill: 'Relier un programme au nuage de points d\'une suite',
statement: `Ce programme calcule cinq termes d'une suite, de $u_0$ à $u_4$. Le nuage de points représente la liste \`L\`.${py(`u = ${u0}`, 'L = [u]', 'for k in range(4):', '    _____', '    L.append(u)')}${repere({ x: [0, 5], y: [0, haut], pasX: 1, pasY: haut > 25 ? 5 : haut > 14 ? 2 : 1, points: t.map((y, x) => [x, y, '']), dit: `Nuage de points, rang en abscisse et terme en ordonnée : ${t.map((y, x) => `(${x} ; ${txt(y)})`).join(', ')}.` })}Quelle instruction manque-t-il ?`,
bon: co(R[v][0]), faux: melange(R.filter((_, i) => i !== v)).map(([c, , m]) => [co(c), m]),
hint1: 'De combien monte-t-on d\'un point au suivant ? Cet écart change-t-il ?', hint2: 'Toutes les instructions proposées donnent le même $u_1$. Calcule $u_2$, puis $u_3$.',
solution: `Les écarts entre deux termes voisins sont $${e.map(nb).join('$, $')}$.\n\n${['L\'écart est constant : à chaque tour, on ajoute le même nombre.', 'L\'écart double à chaque rang.', 'L\'écart est divisé par deux à chaque rang : la suite monte de moins en moins vite.', 'L\'écart augmente de $1$ à chaque rang, comme `k`.'][v]} C'est l'instruction ${co(R[v][0])}, qui donne $${t.map(nb).join('$ ; $')}$.`
});
}
],
3: [
() => {
const q = pick([2, 3]), v = pick([0, 0, 1, 1, 2, 2, 3, 4]), r = rnd(4, 6), [u0, b] = cherche(() => [rnd(1, 7), rnd(-3, 5, [0])], ([x, y]) => q * x + y > x), t = [u0]; suite(r).forEach((i) => t.push(q * t[i] + b));
const A = cherche(() => 5 * rnd(Math.ceil((t[r - 1] + 1) / 5), Math.floor((t[r] - 1) / 5)), (x) => x > t[r - 1] && x < t[r]), pas = `${q} * u${et(b)}`;
const P = [['u = ' + u0, 'n = 1', `while u <= ${A}:`, `    u = ${pas}`, '    n = n + 1', 'print(n)'], ['u = ' + u0, 'n = 0', `while u <= ${A}:`, `    u = ${pas}`, '    n = n + 1', 'print(n - 1)'], [`L = [${u0}]`, `while L[-1] <= ${A}:`, `    L.append(${pas.replace('u', 'L[-1]')})`, 'print(len(L))'], ['u = ' + u0, 'n = 0', `while u <= ${A}:`, `    u = ${pas}`, '    n = n + 1', 'print(n)'], [`L = [${u0}]`, `while L[-1] <= ${A}:`, `    L.append(${pas.replace('u', 'L[-1]')})`, 'print(len(L) - 1)']][v];
const bon = r + [1, -1, 1, 0, 0][v], p = prenom();
return exo({
title: 'Contrôler le rang affiché par un programme', skill: 'Détecter un décalage d\'un rang dans un algorithme de seuil',
statement: `La suite $(u_n)$ est définie par $u_0 = ${u0}$ et $u_{n+1} = ${q}u_n ${b > 0 ? '+' : '-'} ${Math.abs(b)}$. ${p.nom} cherche le premier rang $n$ tel que $u_n > ${A}$, et écrit ce programme. Il est peut-être faux.${py(...P)}Quel nombre ce programme affiche-t-il **réellement** ?`, answer: String(bon),
hint1: 'Combien de tours la boucle fait-elle ? Note tous les termes calculés.', hint2: v === 2 || v === 4 ? 'La liste contient déjà un élément avant le premier tour.' : 'Suis `n` depuis sa valeur de départ, puis lis exactement ce qui est affiché.',
solution: `Les termes sont $${t.join('$ ; $')}$. La boucle fait $${r}$ tours et s'arrête sur $u_{${r}} = ${t[r]}$ : le rang cherché est $${r}$.\n\n${[`Mais \`n\` part de $1$ : il est en avance d'un rang. Le programme affiche $${bon}$ : il est faux.`, `À la fin, \`n\` vaut $${r}$, mais le programme affiche \`n - 1\`, c'est-à-dire $${bon}$ : il est faux.`, `La liste contient $u_0$ et les $${r}$ termes ajoutés. Elle a donc $${bon}$ éléments : le programme affiche $${bon}$. Il est faux, car ce n'est pas un rang.`, `\`n\` part de $0$, avec $u_0$ : le programme affiche $${bon}$. Il est juste.`, `La liste a $${r + 1}$ éléments, et le programme retire $1$ : il affiche $${bon}$. Il est juste.`][v]}`,
fautes: [...(bon === r ? [] : [{ a: String(r), m: 'C\'est bien le rang cherché, mais est-ce ce qu\'affiche le programme ? Suis-le ligne par ligne.' }]), { a: String(t[r]), m: 'C\'est le terme atteint. Le programme affiche-t-il un terme ?' }, ...[r - 1, r + 1, r + 2].filter((x) => x !== bon).map((x) => ({ a: String(x), m: 'Compte les tours de boucle un par un, puis regarde la valeur de départ et ce qui est affiché.' }))]
});
},
() => {
const q = pick([2, 3]), r = rnd(3, 5), large = Math.random() < 0.5, grand = Math.random() < 0.5, [u0, b] = cherche(() => [rnd(1, 6), rnd(-4, 7, [0])], ([x, y]) => q * x + y > x), t = [u0]; suite(r).forEach((i) => t.push(q * t[i] + b));
const lo = t[r - 1] + (large ? 0 : 1), hi = t[r] - (large ? 1 : 0), bon = grand ? hi : lo, op = large ? '<=' : '<';
return exo({
title: 'Retrouver le seuil donné à une fonction', skill: 'Remonter d\'un résultat à la donnée d\'un algorithme de seuil',
statement: `On a défini cette fonction.${py('def seuil(A):', `    u = ${u0}`, '    n = 0', `    while u ${op} A:`, `        u = ${q} * u${et(b)}`, '        n = n + 1', '    return n')}Pour un entier $A$, l'appel \`seuil(A)\` a renvoyé $${r}$. Quel est le **plus ${grand ? 'grand' : 'petit'}** entier $A$ possible ?`, answer: String(bon),
hint1: `La fonction a renvoyé $${r}$ : que sait-on de $u_{${r - 1}}$ et de $u_{${r}}$ ?`, hint2: `Au rang $${r - 1}$, \`u ${op} A\` est encore vraie. Au rang $${r}$, elle est fausse.`,
solution: `Les termes sont $${t.join('$ ; $')}$.\n\nLa boucle a continué au rang $${r - 1}$ : $${t[r - 1]} ${large ? '\\leqslant' : '<'} A$. Elle s'est arrêtée au rang $${r}$ : $${t[r]} ${large ? '>' : '\\geqslant'} A$.\n\nLes entiers possibles vont de $${lo}$ à $${hi}$. Le plus ${grand ? 'grand' : 'petit'} est $${bon}$.`,
fautes: [{ a: String(grand ? lo : hi), m: 'Cet entier convient, mais relis la question : on demande l\'autre extrémité.' }, { a: String(grand ? (large ? t[r] : t[r] - 1) : large ? t[r - 1] + 1 : t[r - 1]), m: `Teste l'égalité : quand \`u\` est exactement égal à \`A\`, la condition \`u ${op} A\` est-elle vraie ?` }, { a: String(q * t[r] + b), m: 'Avec ce seuil, la boucle ferait trop de tours. Compte les tours à partir de $u_0$.' }, { a: String(t[r - 2]), m: 'Avec ce seuil, la boucle s\'arrête trop tôt. Compte les tours à partir de $u_0$.' }]
});
},
() => {
const u0 = 2 * rnd(3, 6), l = u0 + 2 * rnd(2, 5), s = rnd(3, 4), c = u0 + s * rnd(4, 7), W = (cond, pas, v, p) => ({ t: `${co(`while ${cond}:`)} puis ${co(pas)}`, v, p: `${v ? 'Elle ne s\'arrête jamais' : 'Elle s\'arrête'} : ${p}` }), a = pick([1, 2]), dec = pick([0, 1, 2]);
const P = [
pick([W(`u < ${l + a}`, `u = 0.5 * u + ${l / 2}`, true, `\`u\` se rapproche de $${l}$ sans le dépasser, donc reste sous $${l + a}$.`), W(`u < ${l - 1}`, `u = 0.5 * u + ${l / 2}`, false, `\`u\` se rapproche de $${l}$, et finit donc par dépasser $${l - 1}$.`)]),
dec ? W(`u != ${c + dec}`, `u = u + ${s}`, true, `\`u\` avance de $${s}$ en $${s}$ et saute par-dessus $${c + dec}$ : l'égalité n'arrive jamais.`) : W(`u != ${c}`, `u = u + ${s}`, false, `$${c} = ${u0} + ${(c - u0) / s} \\times ${s}$ : \`u\` tombe exactement sur $${c}$.`),
pick([W('u > 0', 'u = 2 * u', true, '`u` double et reste toujours positif.'), W('u < 1000', 'u = 2 * u', false, '`u` double et dépasse $1\\,000$ après quelques tours.')]),
pick([W(`u > ${u0 + rnd(20, 60)}`, 'u = u + 1', false, 'au départ, la condition est fausse, donc la boucle ne fait aucun tour.'), W('u > 0', `u = u - ${s}`, false, '`u` diminue du même nombre à chaque tour, et finit par ne plus être strictement positif.'), W(`u > ${u0 - 2}`, 'u = u + 1', true, '`u` augmente, donc la condition reste vraie.')])];
if (P.every((x) => x.v)) P[2] = W('u < 1000', 'u = 2 * u', false, '`u` double et dépasse $1\\,000$ après quelques tours.');
if (P.every((x) => !x.v)) P[0] = W(`u < ${l + a}`, `u = 0.5 * u + ${l / 2}`, true, `\`u\` se rapproche de $${l}$ sans le dépasser, donc reste sous $${l + a}$.`);
return multi({
titre: 'Boucles qui ne s\'arrêtent jamais', competence: 'Vérifier qu\'une boucle while se termine',
sujet: `Au départ, \`u\` vaut $${u0}$. La boucle ne contient qu'une seule instruction, écrite à côté.`, question: 'Quelles boucles ne s\'arrêtent jamais ?', propositions: P,
indice: 'Calcule les premières valeurs de `u` dans chaque cas. La condition finit-elle par devenir fausse ?', indice2: 'Le signe `!=` veut dire « différent de » : la boucle ne s\'arrête que si `u` tombe **exactement** sur la valeur.'
});
},
() => {
const f = (x) => { const l = [x]; while (l[l.length - 1] > 1) { const y = l[l.length - 1]; l.push(y % 2 ? 3 * y + 1 : y / 2); } return l; }, v = rnd(0, 2), i = rnd(3, 5);
const a = cherche(() => pick([3, 5, 10, 11, 12, 13, 17, 20, 21, 22, 24, 26, 34, 40, 42, 44, 48]), (x) => { const l = f(x); return v !== 1 ? l.length > i + 1 : Math.max(...l) !== x; }), L = f(a), M = Math.max(...L), bon = [L.length, M, L[i]][v], e = ['len(L)', 'max(L)', `L[${i}]`][v];
return exo({
title: 'Suite de Syracuse dans une liste', skill: 'Suivre une boucle while avec une instruction conditionnelle',
statement: `Qu'affiche ce programme ?${py(`a = ${a}`, 'L = [a]', 'while a != 1:', '    if a % 2 == 0:', '        a = a // 2', '    else:', '        a = 3 * a + 1', '    L.append(a)', `print(${e})`)}`, answer: String(bon),
hint1: 'Écris la liste : un nombre pair est divisé par $2$, un nombre impair est multiplié par $3$ puis augmenté de $1$.', hint2: `Les premiers éléments sont $${L.slice(0, 3).join('$, $')}$. Continue jusqu'à obtenir $1$.`,
solution: `La liste est ${co(crochets(L))}.\n\n${[`Elle a $${bon}$ éléments, avec le nombre de départ et le $1$ final.`, `Son plus grand élément est $${bon}$.`, `L'élément d'indice $${i}$ est le ${i + 1}e : $${bon}$.`][v]} Le programme affiche $${bon}$.`,
fautes: v === 0 ? [{ a: String(L.length - 1), m: 'As-tu compté le nombre de départ et le $1$ final ? Ils sont tous les deux dans la liste.' }, { a: String(M), m: 'C\'est le plus grand élément. `len(L)` donne le nombre d\'éléments.' }] : v === 1 ? [{ a: String(a), m: 'C\'est le nombre de départ. La suite peut monter plus haut : écris toute la liste.' }, { a: String(L.length), m: 'C\'est le nombre d\'éléments. `max(L)` donne le plus grand.' }] : [{ a: String(L[i - 1]), m: 'As-tu compté les indices à partir de $1$ ? Le nombre de départ a pour indice $0$.' }, { a: String(L[i + 1]), m: 'C\'est l\'élément suivant. Le nombre de départ a pour indice $0$.' }]
});
}
],
4: [
() => {
const [a, b, e, f, dit] = pick([[2, 4, 'x ** 2', (x) => x * x, 'y = x^2'], [3, 9, 'x ** 2', (x) => x * x, 'y = x^2'], [2, 8, 'x ** 3', (x) => x ** 3, 'y = x^3'], [2, 4, '4 - x ** 2', (x) => 4 - x * x, 'y = 4 - x^2'], [3, 9, '9 - x ** 2', (x) => 9 - x * x, 'y = 9 - x^2'], [4, 4, 'x * (4 - x)', (x) => x * (4 - x), 'y = x(4 - x)']]);
const N = pick([500, 1000, 2000]), sous = Math.random() < 0.6, W = 200, H = 150, X = (x) => W * x / a, Y = (y) => H - H * y / b;
let p = 0; for (let k = 0; k < 400; k++) p += f(a * (k + 0.5) / 400) / b / 400;
const c = cherche(() => { const m = N * (sous ? p : 1 - p), s = Math.sqrt(N * p * (1 - p)); return Math.round(m + s * (2.4 * Math.random() - 1.2)); }, (x) => x * a * b % (N / 100) === 0 && x * 2 !== N), aire = Math.round((sous ? c : N - c) * a * b / N * 1000) / 1000, u = c * a * b / N;
const F = fig(`Rectangle de ${a} sur ${b}. La courbe ${dit.replace('^2', '²').replace('^3', '³').replace(/-/g, '−')} le partage en deux. La partie sous la courbe est coloriée.`,
`<path d="M0 ${H} ${suite(41).map((k) => `L${(W * k / 40).toFixed(1)} ${Y(f(a * k / 40)).toFixed(1)}`).join(' ')} L${W} ${H} Z" fill="${C.bleu}" fill-opacity="0.2"/>` + rect(0, 0, W, H, { w: 1.6 }) + ligne(suite(41).map((k) => [X(a * k / 40), Y(f(a * k / 40))]), { c: C.rouge, w: 2.4 }) + T(-10, H + 16, '0', { t: 14 }) + T(W, H + 18, a, { t: 14 }) + T(-10, 8, b, { t: 14 }));
return exo({
title: 'Estimer une aire par Monte-Carlo', skill: 'Passer d\'une fréquence simulée à une aire',
statement: `On place $${nb(N)}$ points au hasard dans ce rectangle, pour estimer l'aire **sous la courbe** d'équation $${dit}$.${F}${py('from random import random', '', 'c = 0', `for i in range(${N}):`, `    x = ${a} * random()`, `    y = ${b} * random()`, `    if y ${sous ? '<=' : '>'} ${e}:`, '        c = c + 1', 'print(c)')}Le programme affiche $${c}$. Quelle estimation de l'aire coloriée obtient-on ? *Ne pas arrondir.*`, answer: rep(aire),
hint1: 'Quels points le programme compte-t-il : ceux de la partie coloriée, ou les autres ?', hint2: `La proportion de points dans une partie est proche de la proportion de l'aire. L'aire du rectangle est $${a * b}$.`,
solution: `${sous ? `Le programme compte les points sous la courbe : $${c}$ sur $${nb(N)}$.` : `Le programme compte les points **au-dessus** de la courbe. Il y a donc $${nb(N)} - ${c} = ${N - c}$ points dessous.`}\n\nLa proportion est $\\dfrac{${sous ? c : N - c}}{${N}} = ${nb((sous ? c : N - c) / N)}$, et l'aire du rectangle est $${a} \\times ${b} = ${a * b}$.\n\nL'estimation est $${nb((sous ? c : N - c) / N)} \\times ${a * b} = ${nb(aire)}$.`,
fautes: [...(sous ? [] : [{ a: rep(Math.round(u * 1000) / 1000), m: 'Lis la condition du `if` : les points comptés sont-ils dans la partie coloriée ?' }]), { a: [rep(c / N), rep((N - c) / N)], m: 'C\'est une proportion de points. L\'aire du rectangle n\'est pas égale à $1$ : il reste une étape.' }, { a: [rep(Math.round((sous ? c : N - c) * a / N * 1000) / 1000), rep(Math.round((sous ? c : N - c) * b / N * 1000) / 1000)].filter((x) => x !== rep(aire)), m: 'Tu as utilisé un seul côté du rectangle. C\'est son aire qu\'il faut partager.' }, ...(sous ? [{ a: rep(Math.round((N - c) * a * b / N * 1000) / 1000), m: 'C\'est l\'estimation de l\'aire de l\'autre partie. Quels points le programme compte-t-il ?' }] : [])]
});
},
() => {
const [p, r, g, h, k] = cherche(() => [rnd(1, 3), rnd(4, 8), rnd(6, 20), rnd(1, 5), rnd(2, 7)], ([x, y, a, b, c]) => { const E = a * x + b * (y - x) - c * (10 - y); return y - x !== x && y - x !== 10 - y && E !== 0 && Math.abs(E) < 40 && y !== 5 && a * x + b * y - c * (10 - y) !== E && new Set([a, b, c]).size === 3 && new Set([E, 10 * (a + b - c) / 3, a * x + b * y - c * (10 - y), a * x + b * (y - x), y, x].map((t) => Math.round(t))).size === 6; });
const E = g * p + h * (r - p) - k * (10 - r), D = (x) => rep(x / 10), N = pick([10000, 50000, 100000]);
return exo({
title: 'De random() à l\'espérance', skill: 'Lire les probabilités cachées dans un programme de simulation',
statement: `La fonction \`gain\` simule une partie d'un jeu, en euros.${py('from random import random', '', 'def gain():', '    x = random()', `    if x < ${p / 10}:`, `        return ${g}`, `    elif x < ${r / 10}:`, `        return ${h}`, '    else:', `        return -${k}`)}On calcule la moyenne des gains de $${nb(N)}$ parties. De quel nombre cette moyenne sera-t-elle très probablement proche ? *Ne pas arrondir.*`, answer: D(E),
hint1: 'Place $x$ sur un segment de longueur $1$. Quelle partie du segment donne chaque gain ?', hint2: `Le deuxième gain est obtenu quand $x$ est entre $${nb(p / 10)}$ et $${nb(r / 10)}$.`,
solution: `Les longueurs des intervalles donnent les probabilités : $${nb(p / 10)}$, puis $${nb(r / 10)} - ${nb(p / 10)} = ${nb((r - p) / 10)}$, puis $1 - ${nb(r / 10)} = ${nb((10 - r) / 10)}$.\n\nL'espérance du gain est :\n$$\\begin{aligned} E &= ${g} \\times ${nb(p / 10)} + ${h} \\times ${nb((r - p) / 10)} - ${k} \\times ${nb((10 - r) / 10)} \\\\ &= ${nb(E / 10)} \\end{aligned}$$\nLa moyenne d'un grand nombre de gains est proche de cette espérance.`,
fautes: [{ a: D(g * p + h * r - k * (10 - r)), m: `Le test \`elif\` n'est fait que si le premier est faux : $${nb(r / 10)}$ n'est pas la probabilité du deuxième gain.` }, { a: D(g * p + h * (r - p) + k * (10 - r)), m: 'Le dernier gain est négatif : c\'est une perte.' }, { a: [rep(g + h - k, 3), o3(g + h - k)], m: 'Les trois gains n\'ont pas la même probabilité : regarde les nombres comparés à `x`.' }, { a: D(g * p + h * (r - p)), m: 'Tu as oublié les parties perdues : elles font baisser la moyenne.' }]
});
},
() => {
const [pas, dit] = pick([[[1, 2], '$1$ ou $2$ marches'], [[1, 3], '$1$ ou $3$ marches'], [[1, 2, 3], '$1$, $2$ ou $3$ marches']]), n = pas.length > 2 ? rnd(5, 8) : pas[1] === 2 ? rnd(5, 9) : rnd(7, 11), p = prenom();
const L = [1]; for (let k = 1; k <= n; k++) L.push(pas.reduce((s, x) => s + (k >= x ? L[k - x] : 0), 0));
const m = Math.max(...pas), der = pas.map((x) => `\`L[${n - x}]\``).join(' et ');
return exo({
title: 'Monter un escalier avec une liste', skill: 'Trouver la relation entre un terme et les précédents',
statement: `${p.nom} monte un escalier de $${n}$ marches. À chaque pas, ${p.il} monte ${dit}. Par exemple, il y a $${L[4]}$ façons de monter $4$ marches.\n\nPour compter les façons, on construit une liste \`L\` : \`L[k]\` est le nombre de façons de monter $k$ marches. On pose \`L[0] = 1\`.\n\nCombien vaut \`L[${n}]\` ?`, answer: String(L[n]),
hint1: 'Regarde le **dernier** pas : de quelles marches peut-on arriver ?', hint2: `\`L[${n}]\` est la somme de ${der}. Le même raisonnement marche pour les marches précédentes.`,
solution: `Pour arriver à la marche $k$, le dernier pas part de la marche ${pas.map((x) => `$k - ${x}$`).join(', ').replace(/, (?!.*, )/, ' ou ')}. On additionne donc les façons d'arriver à ces marches.${py(`L = ${crochets(L.slice(0, m))}`, `for k in range(${m}, ${n + 1}):`, `    s = ${pas.map((x) => `L[k-${x}]`).join(' + ')}`, '    L.append(s)')}On obtient ${co(crochets(L))} : il y a $${L[n]}$ façons.`,
fautes: [{ a: String(L[n - 1]), m: 'C\'est le nombre de façons de monter une marche de moins. Vérifie les indices : la liste commence à `L[0]`.' }, { a: String(L.reduce((s, x) => s + x, 0)), m: 'Tu as additionné toute la liste. Le dernier pas ne peut partir que de quelques marches.' }, { a: String(pas.length ** n), m: 'Le nombre de pas n\'est pas fixé : on ne choisit pas une longueur pour chaque marche.' }, ...(pas[1] === 3 ? [{ a: String(fibo(n)), m: 'Tu as additionné toujours les deux termes précédents. Relis les longueurs de pas permises.' }] : [])]
});
}
]
};
}
});
function o3(x) { return rep(Math.round(x / 3 * 100) / 100); }
function fibo(n) { let a = 1, b = 1; for (let i = 1; i < n; i++) [a, b] = [b, a + b]; return b; }
})();
(window.MathsChapitres = window.MathsChapitres || {})["1S3"] = "816ee0";
