// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/2N1.js, js/familles/2N2.js, js/familles/2N3.js, js/familles/2N4.js, js/familles/2N5.js, js/familles/2A1.js, js/familles/2A2.js, js/familles/2A3.js, js/familles/2G1.js, js/familles/2G2.js, js/familles/2G3.js, js/familles/2S1.js, js/familles/2S2.js, js/familles/2S3.js, js/familles/2S4.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2S3(tier) {
const T = '2S3';
const P = (lines) => this._2S4_py(lines);
const D = (x, k = 4) => this.dec(x, k);
const binom = (n, p) => { let c = 0; for (let i = 0; i < n; i++) if (Math.random() < p) c++; return c; };
if (tier === 1) {
const kind = this.randInt(0, 2);
if (kind === 0) {
const n = this.randChoice([20, 25, 40, 50, 80, 100, 200, 250, 500]);
const ctx = this.randChoice([['une pièce', '« Pile »', 'de « Pile »'], ['un dé à six faces', 'un « 6 »', 'd\'un « 6 »'], ['une punaise', '« pointe en haut »', 'de « pointe en haut »'], ['un dé à quatre faces', 'un « 1 »', 'd\'un « 1 »']]);
const pk = { 'une pièce': 0.5, 'une punaise': 0.6, 'un dé à six faces': 1 / 6, 'un dé à quatre faces': 1 / 4 }[ctx[0]];
let k; do { k = binom(n, pk); } while (k < 2 || k === n);
return this.makeExact(T, 1, 'Fréquence observée',
'Calculer une fréquence observée sur un échantillon',
`On lance $${n}$ fois ${ctx[0]} et on obtient $${k}$ fois ${ctx[1]}. Quelle est la fréquence observée ${ctx[2]} ?`,
this._xd(k / n),
'La fréquence observée est le quotient de l\'effectif par le nombre total de lancers.',
`Calcule $${k} \\div ${n}$ et donne le résultat sous forme décimale.`,
`$f = ${k} \\div ${n} = ${D(k / n)}$.`,
{ instruction: 'Saisir un nombre décimal, par exemple 0,34.' });
}
if (kind === 1) {
const n = this.randChoice([50, 200, 250, 400, 500, 1000]);
const k = this.randInt(n / 25, n - n / 25);
const f = k / n;
return this.makeExact(T, 1, 'Effectif à partir d\'une fréquence',
'Relier fréquence observée et effectif',
`Sur un échantillon de $${n}$ tirages, la fréquence observée de succès est $f = ${D(f)}$. Combien de succès a-t-on obtenus ?`,
String(k),
'$f = \\dfrac{\\text{nombre de succès}}{\\text{nombre de tirages}}$.',
`Multiplie la fréquence par $${n}$.`,
`Nombre de succès $= f \\times n = ${D(f)} \\times ${n} = ${k}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
const a = this.randInt(0, 5);
const b = a + this.randInt(3, 19);
const ask = this.randInt(0, 1);
return this.makeExact(T, 1, 'La fonction randint',
'Comprendre l\'instruction randint de Python',
`En Python, après \`from random import randint\`, l'instruction \`randint(${a}, ${b})\` renvoie un entier choisi au hasard (de façon équiprobable) entre ${a} et ${b}, bornes comprises. ${ask === 0 ? 'Combien de valeurs différentes peut-elle renvoyer ?' : `Quelle est la probabilité qu'elle renvoie ${b} ?`}`,
ask === 0 ? String(b - a + 1) : `1/${b - a + 1}`,
`Les deux bornes ${a} et ${b} sont des valeurs possibles.`,
ask === 0 ? `Compte les entiers de ${a} à ${b}.` : 'Les valeurs possibles sont équiprobables.',
`Les valeurs possibles sont les entiers de ${a} à ${b} : il y en a $${b} - ${a} + 1 = ${b - a + 1}$.${ask === 1 ? ` Elles sont équiprobables, donc la probabilité d'obtenir ${b} est $\\dfrac{1}{${b - a + 1}}$.` : ''}`,
{ instruction: ask === 0 ? 'Saisir un nombre entier.' : 'Saisir une fraction, par exemple 1/8.' });
}
if (tier === 2) {
const kind = this.randInt(0, 2);
if (kind <= 1) {
const faces = this.randChoice([4, 6, 8, 10, 12, 20]);
const n = this.randChoice([1000, 10000, 100000]);
const cond = this.randChoice([0, 0, 0, 1, 1, 1, 2, 3, 3]);
let k;
do { k = this.randInt(2, faces - 1); } while ((cond === 0 && 2 * k === faces) || (cond === 1 && 2 * (k - 1) === faces));
let test; let fav; let desc;
if (cond === 0) { test = `randint(1, ${faces}) <= ${k}`; fav = k; desc = `un résultat inférieur ou égal à ${k}`; }
else if (cond === 1) { test = `randint(1, ${faces}) >= ${k}`; fav = faces - k + 1; desc = `un résultat supérieur ou égal à ${k}`; }
else if (cond === 2) { test = `randint(1, ${faces}) % 2 == 0`; fav = faces / 2; desc = 'un résultat pair'; }
else { test = `randint(1, ${faces}) == ${k}`; fav = 1; desc = `le résultat ${k}`; }
const deDesc = cond === 3 ? `du résultat ${k}` : `d'${desc}`;
if (kind === 1) {
return this.makeMcq(T, 2, 'Lire un programme de simulation',
'Comprendre et analyser un script Python de simulation',
`On considère le programme Python suivant :${P(['from random import randint', 'c = 0', `for i in range(${n}):`, `    if ${test}:`, '        c = c + 1', `print(c / ${n})`])}Que représente le nombre affiché ?`,
`La fréquence ${deDesc} sur ${n} lancers simulés d'un dé à ${faces} faces`,
[`Le nombre de fois où l'on a obtenu ${desc} sur ${n} lancers`, `La probabilité exacte d'obtenir ${desc}`, `Le nombre de lancers nécessaires pour obtenir ${desc}`],
'`c` compte les répétitions où la condition du `if` est vraie.',
`Le programme divise ce compteur par ${n} avant de l'afficher.`,
`La boucle simule ${n} lancers d'un dé équilibré à ${faces} faces ; \`c\` compte les lancers donnant ${desc}. Le programme affiche \`c / ${n}\` : c'est une fréquence observée, qui varie d'une exécution à l'autre (ce n'est pas la probabilité exacte, dont elle se rapproche quand le nombre de lancers est grand).`
);
}
return this.makeExact(T, 2, 'Probabilité estimée par une simulation',
'Interpréter une simulation à l\'aide de la loi des grands nombres',
`On exécute le programme Python suivant :${P(['from random import randint', 'c = 0', `for i in range(${n}):`, `    if ${test}:`, '        c = c + 1', `print(c / ${n})`])}D'après la loi des grands nombres, de quelle valeur exacte le nombre affiché est-il proche ?`,
this._xf(fav, faces),
`\`randint(1, ${faces})\` simule le lancer d'un dé équilibré à ${faces} faces.`,
`Compte les faces qui rendent la condition vraie : ${desc}.`,
`La condition est vraie pour ${fav} face${fav > 1 ? 's' : ''} sur ${faces} équiprobables : sa probabilité vaut $${this.frac(fav, faces)}$. Pour ${n} répétitions, la fréquence affichée est, sauf exception, proche de $${this.frac(fav, faces)}$.`,
{ instruction: 'Saisir une fraction irréductible, par exemple 3/8.' });
}
const n = this.randChoice([50, 100, 200]);
const pv = this.randChoice([0.3, 0.35, 0.4, 0.6, 0.65, 0.7]);
const fs = Array.from({ length: 5 }, () => binom(n, pv));
const tot = fs.reduce((s, x) => s + x, 0);
return this.makeExact(T, 2, 'Regrouper des échantillons',
'Calculer une fréquence observée sur plusieurs échantillons',
`Cinq élèves simulent chacun $${n}$ lancers d'une pièce truquée et obtiennent respectivement $${fs.join('$, $')}$ fois « Pile ». Quelle est la fréquence de « Pile » observée sur l'ensemble des $${5 * n}$ lancers ?`,
this._xd(tot / (5 * n)),
'Regroupe les cinq échantillons en un seul.',
`Additionne les nombres de « Pile » et divise par $${5 * n}$.`,
`Nombre total de « Pile » : $${fs.join(' + ')} = ${tot}$. Fréquence : $\\dfrac{${tot}}{${5 * n}} = ${D(tot / (5 * n))}$. Sur un échantillon plus grand, la fréquence observée fluctue en général moins.`,
{ instruction: 'Saisir un nombre décimal, par exemple 0,415.' });
}
if (tier === 3) {
const kind = this.randInt(0, 2);
if (kind === 0) {
const s = this.randInt(2, 12);
let fav = 0;
for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) fav++;
const n = this.randChoice([10000, 100000]);
return this.makeExact(T, 3, 'Somme de deux dés simulée',
'Simuler une expérience à deux épreuves et interpréter la fréquence',
`On exécute le programme suivant :${P(['from random import randint', 'c = 0', `for i in range(${n}):`, '    s = randint(1, 6) + randint(1, 6)', `    if s == ${s}:`, '        c = c + 1', `print(c / ${n})`])}De quelle valeur exacte le nombre affiché est-il proche ?`,
this._xf(fav, 36),
'Le programme simule le lancer de deux dés équilibrés et la somme des résultats.',
`Dans un tableau à double entrée $6 \\times 6$, compte les cases de somme ${s}.`,
`Il y a $36$ couples équiprobables ; ${fav} ${fav > 1 ? 'donnent' : 'donne'} la somme ${s}. La probabilité vaut $${this.frac(fav, 36)}$ et, d'après la loi des grands nombres, la fréquence affichée en est proche.`,
{ instruction: 'Saisir une fraction irréductible, par exemple 1/12.' });
}
if (kind === 1) {
const n = this.randChoice([50, 100, 200, 500]);
const p = this.randInt(2, 8) / 10;
let k;
do { k = binom(n, p); } while (k === Math.round(n * p) || k <= 0 || k >= n);
const f = k / n;
return this.makeExact(T, 3, 'Écart entre fréquence et probabilité',
'Mesurer l\'écart entre une fréquence observée et une probabilité',
`On simule $${n}$ fois une expérience dont la probabilité de succès est $p = ${D(p)}$ et on obtient $${k}$ succès. Calculer l'écart $|f - p|$ entre la fréquence observée $f$ et $p$.`,
this._xd(Math.abs(f - p)),
`Calcule d'abord $f = ${k} \\div ${n}$.`,
'L\'écart est la distance entre les deux nombres : il est positif.',
`$f = ${k} \\div ${n} = ${D(f)}$, donc $|f - p| = |${D(f)} - ${D(p)}| = ${D(Math.abs(f - p))}$.`,
{ instruction: 'Saisir un nombre décimal, par exemple 0,03.' });
}
const p = this.randChoice([0.25, 0.3, 0.4, 0.5, 0.6, 0.7]);
const sizes = [10, 100, 1000, 10000];
const fr = sizes.map((s) => binom(s, p) / s);
const order = this.shuffleArray([0, 1, 2, 3]);
return this.makeMcq(T, 3, 'Loi des grands nombres',
'Interpréter la variabilité d\'un échantillon selon sa taille',
`Une expérience a une probabilité de succès inconnue $p$. Quatre simulations donnent : ${order.map((i) => `échantillon de taille $${sizes[i] === 10000 ? '10\\,000' : sizes[i]}$ : $f = ${D(fr[i])}$`).join(' ; ')}. Quelle est la meilleure estimation de $p$ ?`,
`$${D(fr[3])}$, obtenue sur l'échantillon de taille $10\\,000$`,
[`$${D(fr[0])}$, obtenue sur l'échantillon de taille $10$`, `$${D((fr[0] + fr[1] + fr[2] + fr[3]) / 4)}$, moyenne simple des quatre fréquences`, `$${D(fr[1])}$, obtenue sur l'échantillon de taille $100$`],
'Plus l\'échantillon est grand, plus la fréquence observée est, en général, proche de la probabilité.',
'Une moyenne simple donnerait le même poids à un échantillon de 10 et à un échantillon de 10 000.',
`D'après la loi des grands nombres, lorsque $n$ est grand, sauf exception, la fréquence observée est proche de la probabilité. L'échantillon de taille $10\\,000$ fournit donc la meilleure estimation : $p \\approx ${D(fr[3])}$.`
);
}
const propres = window.MathsGenerators, libres = tier === 4 && propres._familyRate !== 0 && typeof propres.familles_2S3 === 'function' ? propres.familles_2S3()[4].slice(0, 5) : [];
if (libres.length && Math.random() < 0.55) return propres._polishQuestion(propres.randChoice(libres)());
const kind = this.randInt(0, 2);
if (kind === 0) {
const n = this.randChoice([100, 400]);
const p = this.randChoice([0.3, 0.4, 0.5, 0.6]);
const rayon = this.randChoice(n === 100 ? [5, 8] : [10, 16]);
const e = rayon / n;
const ks = Array.from({ length: 12 }, () => binom(n, p));
const fs = ks.map((k) => k / n);
const inside = ks.filter((k) => Math.abs(k - Math.round(n * p)) <= rayon).length;
return this.makeExact(T, 4, 'Fluctuation d\'échantillonnage',
'Observer la fluctuation des fréquences d\'un échantillon à l\'autre',
`**Pour aller plus loin** : on simule 12 échantillons de taille $${n}$ d'une expérience de probabilité de succès $p = ${D(p)}$. Les fréquences observées sont : $${fs.map((f) => D(f)).join('$ ; $')}$. Combien de ces fréquences sont à une distance au plus $${D(e)}$ de $p$ ?`,
String(inside),
`Une fréquence $f$ convient si $|f - ${D(p)}| \\le ${D(e)}$.`,
`Autrement dit, si $f$ appartient à $[${D(p - e)} ; ${D(p + e)}]$.`,
`On garde les fréquences de $[${D(p - e)} ; ${D(p + e)}]$ : il y en a $${inside}$ sur $12$. Ces écarts illustrent la fluctuation d'échantillonnage : d'un échantillon à l'autre, la fréquence observée varie autour de $p$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (kind === 1) {
const n = this.randChoice([20, 50, 100, 200]);
const N = this.randChoice([10, 30, 50, 100]);
const p = this.randInt(1, 9) / 10;
const e = this.randChoice([0.05, 0.1, 0.15]);
const ask = this.randInt(0, 2);
const prog = P(['from random import random', '', 'def frequence(n):', '    c = 0', '    for i in range(n):', `        if random() < ${String(p)}:`, '            c = c + 1', '    return c / n', '', 'compteur = 0', `for k in range(${N}):`, `    f = frequence(${n})`, `    if abs(f - ${String(p)}) <= ${String(e)}:`, '        compteur = compteur + 1', 'print(compteur)']);
if (ask === 2) {
return this.makeMcq(T, 4, 'Programme simulant des échantillons',
'Analyser un programme qui simule plusieurs échantillons',
`**Pour aller plus loin** : on considère le programme suivant :${prog}Que représente le nombre affiché ?`,
`Le nombre d'échantillons, parmi les $${N}$ simulés, dont la fréquence est à une distance au plus $${D(e)}$ de $${D(p)}$`,
[`La proportion d'échantillons, parmi les $${N}$ simulés, dont la fréquence est à une distance au plus $${D(e)}$ de $${D(p)}$`, `La fréquence moyenne des $${N}$ échantillons simulés`, `Le nombre total de succès obtenus sur les $${N}$ échantillons`],
'`frequence(n)` simule un échantillon de taille `n` et renvoie la fréquence de succès.',
'`compteur` augmente de 1 chaque fois que la condition du `if` est vraie ; il n\'est jamais divisé.',
`Pour chacun des $${N}$ échantillons de taille $${n}$, la condition teste si $|f - ${D(p)}| \\le ${D(e)}$. La variable \`compteur\` compte les échantillons qui vérifient cette condition : le nombre affiché est un effectif (et non une proportion ni une moyenne), compris entre $0$ et $${N}$.`);
}
return this.makeExact(T, 4, 'Programme simulant des échantillons',
'Analyser un programme qui simule plusieurs échantillons',
`**Pour aller plus loin** : on considère le programme suivant :${prog}${ask === 0 ? 'Combien d\'échantillons ce programme simule-t-il ?' : 'Combien de fois la fonction `random()` est-elle appelée au total ?'}`,
String(ask === 0 ? N : n * N),
'`frequence(n)` simule un échantillon de taille `n` et renvoie la fréquence de succès.',
ask === 0 ? 'Chaque passage dans la boucle `for k` appelle une fois la fonction `frequence`.' : `Chaque appel de \`frequence(${n})\` appelle \`random()\` ${n} fois.`,
ask === 0 ? `La boucle \`for k in range(${N})\` s'exécute ${N} fois et chaque passage simule un échantillon de taille ${n} : le programme simule ${N} échantillons.` : `\`frequence(${n})\` est appelée ${N} fois et effectue chaque fois ${n} tirages : au total $${N} \\times ${n} = ${n * N}$ appels à \`random()\`.`,
{ instruction: 'Saisir un nombre entier.' });
}
const n1 = this.randChoice([10, 20, 25, 50]);
const n2 = this.randChoice([500, 1000, 2000, 5000].filter((n) => n >= 20 * n1));
const forme = this.randInt(1, 9);
if (forme <= 4) {
const p = this.randChoice([0.3, 0.4, 0.5, 0.6, 0.7]), petit = Math.random() < 0.5, d = [n1, n2].map((n) => (1.9 + Math.random() * 0.7) * Math.sqrt(p * (1 - p) / n)), pas = [1 / n1, 0.01];
const V = d.map((e, i) => [p - e, p + e].map((f) => this.dec(Math.min(1, Math.max(0, Math.round(f / pas[i]) * pas[i])), 2)));
const L = Math.random() < 0.5 ? [0, 1] : [1, 0], j = L.indexOf(petit ? 0 : 1);
return this.makeMcq(T, 4, 'Taille de l\'échantillon et fluctuation', 'Interpréter la variabilité d\'un échantillon à l\'aide de la loi des grands nombres',
`**Pour aller plus loin** : on répète une expérience de probabilité de succès $${this.dec(p)}$. On simule $50$ échantillons de taille $${n1}$, puis $50$ échantillons de taille $${n2}$. Pour chaque échantillon, on calcule la fréquence de succès.\n\n- Première série : les fréquences vont de $${V[L[0]][0]}$ à $${V[L[0]][1]}$.\n- Seconde série : les fréquences vont de $${V[L[1]][0]}$ à $${V[L[1]][1]}$.\n\nL'ordre des deux séries est inconnu. À quels échantillons attribuer la ${j ? 'seconde' : 'première'} série ?`,
`Aux échantillons de taille $${petit ? n1 : n2}$`,
[`Aux échantillons de taille $${petit ? n2 : n1}$`, 'Aux uns ou aux autres : seule la probabilité $p$ compte', 'Aux uns ou aux autres : il y a $50$ échantillons dans chaque série'],
'Compare l\'étendue des deux séries de fréquences.',
'Quand la taille des échantillons augmente, leurs fréquences se resserrent-elles autour de $p$, ou s\'en écartent-elles ?',
`Les fréquences des petits échantillons sont plus dispersées autour de $p$ que celles des grands. La ${j ? 'seconde' : 'première'} série est la plus ${petit ? 'dispersée' : 'resserrée'} : on l'attribue aux échantillons de taille $${petit ? n1 : n2}$.`
);
}
if (forme <= 8) {
const [debut, quoi, mot] = this.randChoice([['On lance une pièce équilibrée et on note la fréquence de « Pile »', 'pièce', 'lancers'], ['On lance un dé équilibré à six faces et on note la fréquence des nombres pairs', 'dé', 'lancers'], ['On fait tourner une roue dont la moitié est rouge et on note la fréquence du rouge', 'roue', 'tours'], ['On tire une carte d\'un jeu de $52$ cartes, on la remet, on mélange, et ainsi de suite. On note la fréquence des cartes rouges', 'expérience', 'tirages']]);
const loin = Math.random() < 0.5, x = n1 === 10 ? 0.7 : 0.6, cond = loin ? this.randChoice([`supérieure à $${this.dec(x)}$`, `inférieure à $${this.dec(1 - x)}$`]) : 'comprise entre $0{,}45$ et $0{,}55$';
return this.makeMcq(T, 4, 'Taille de l\'échantillon et fluctuation', 'Interpréter la variabilité d\'un échantillon à l\'aide de la loi des grands nombres',
`**Pour aller plus loin** : ${debut[0].toLowerCase()}${debut.slice(1)}. On compare deux échantillons : $${n1}$ ${mot} et $${n2}$ ${mot}.\n\nDans quel cas a-t-on le plus de chances d'obtenir une fréquence ${cond} ?`,
`Avec $${loin ? n1 : n2}$ ${mot}`,
[`Avec $${loin ? n2 : n1}$ ${mot}`, `Autant de chances dans les deux cas : ${quoi === 'dé' ? 'le dé est le même' : `la ${quoi} est la même`}`.replace('la expérience', 'l\'expérience'), 'On ne peut pas comparer les deux cas sans faire l\'expérience'],
'La probabilité vaut $0{,}5$. La fréquence cherchée en est-elle proche ou éloignée ?',
`Quelle est la taille des échantillons dont la fréquence s'écarte facilement de $0{,}5$ ?`,
`La probabilité vaut $0{,}5$. D'après la loi des grands nombres, avec $${n2}$ ${mot}, la fréquence est presque toujours proche de $0{,}5$. Avec $${n1}$ ${mot}, elle fluctue beaucoup plus.\n\n${loin ? `Une fréquence ${cond} est éloignée de $0{,}5$ : elle est plus probable avec $${n1}$ ${mot}.` : `Une fréquence ${cond} est proche de $0{,}5$ : elle est plus probable avec $${n2}$ ${mot}.`}`
);
}
return this.makeMcq(T, 4, 'Taille de l\'échantillon et fluctuation',
'Interpréter la variabilité d\'un échantillon à l\'aide de la loi des grands nombres',
`**Pour aller plus loin** : on simule de nombreux échantillons de taille $${n1}$, puis de nombreux échantillons de taille $${n2}$, d'une même expérience de probabilité de succès $p$. Quelle affirmation est correcte ?`,
`Les fréquences des échantillons de taille $${n2}$ sont en général plus proches de $p$ que celles des échantillons de taille $${n1}$`,
[`Les fréquences des échantillons de taille $${n2}$ sont toutes égales à $p$`, `Les fréquences des échantillons de taille $${n1}$ sont en général plus proches de $p$`, 'La taille de l\'échantillon n\'a aucune influence sur la fluctuation'],
'Pense à la loi des grands nombres.',
'La fluctuation diminue quand la taille de l\'échantillon augmente, mais ne disparaît pas.',
`D'après la loi des grands nombres, lorsque $n$ est grand, sauf exception, la fréquence observée est proche de $p$. Les échantillons de taille $${n2}$ fluctuent donc beaucoup moins que ceux de taille $${n1}$, sans que leurs fréquences soient pour autant exactement égales à $p$.`
);
},
_2S4_py(lines) {
return '\n```python\n' + lines.join('\n') + '\n```\n';
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2S3() {
const forme = rnd(1, 3), n1 = forme === 3 ? pick([100, 200]) : 100, n2 = n1 * (forme === 3 ? pick([3, 4]) : 4), f1 = forme === 2 ? 2 * rnd(15, 30) : rnd(30, 60), f2 = f1 + pick([-20, -15, -10, 10, 15, 20]);
const k1 = n1 * f1 / 100, k2 = n2 * f2 / 100, S = k1 + k2, N = n1 + n2, F = r4(S / N), lancers = forme === 1 ? n2 : N, tetes = forme === 2 ? S / 2 : S;
return {
type: 'relations', sujet: 'réunir deux échantillons', intro: `Un programme simule $${n1}$ lancers d'une punaise, puis $${n2}$ autres. Elle tombe sur la tête $${k1}$ fois, puis $${k2}$ fois. ${nom()} cherche la fréquence $f$ sur l'ensemble des lancers.`, fausse: forme, v: { f: F },
lignes: [
{ t: `Nombre total de lancers : ${forme === 1 ? `$${n2}$` : `$${n1} + ${n2} = ${N}$`}.`, c: `${n1} + ${n2} = ${lancers}` },
{ t: `Nombre total de « tête » : $${forme === 2 ? fr(`${k1} + ${k2}`, 2) : `${k1} + ${k2}`} = ${tetes}$.`, c: `${k1} + ${k2} = ${tetes}` },
forme === 3 ? `$f = ${fr(`${dec(f1 / 100)} + ${dec(f2 / 100)}`, 2)} = ${dec(r4((f1 + f2) / 200))}$` : `$f = ${fr(tetes, lancers)} = ${dec(r4(tetes / lancers))}$`],
pourquoi: ['Les lancers du premier échantillon comptent aussi : on additionne les deux tailles.', 'On réunit les deux échantillons : on additionne les effectifs, sans en prendre la moyenne.', 'C\'est la moyenne des deux fréquences. Mais les deux échantillons n\'ont pas la même taille : le plus grand doit peser davantage.'][forme - 1],
correction: `$f = ${fr(`${k1} + ${k2}`, `${n1} + ${n2}`)} = ${fr(S, N)} = ${dec(F)}$.`,
demande: 'Combien vaut $f$, en écriture décimale ?', reponse: txt(F), cible: 'f',
indice: 'Combien de lancers y a-t-il en tout, et combien de fois la tête ?', indice2: 'Imagine un seul grand échantillon : tous les lancers ensemble, tous les succès ensemble.'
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
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const frac = G.atelier.frac;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const cercle = G.atelierFigures.cercle;
const ellipse = G.atelierFigures.ellipse;
const ligne = G.atelierFigures.ligne;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const ar = (x) => Math.round(x * 1e6) / 1e6, dec = (x) => nb(ar(x)), dr = (x) => rep(ar(x));
const ENTIER = '\n\n*Saisir un nombre entier.*';
const PLUS = '**Pour aller plus loin** : ', bas1 = (t) => t[0].toLowerCase() + t.slice(1);
const df = (a, b) => `\\dfrac{${nb(a)}}{${nb(b)}}`;
const py = (l) => programme(l, 'python');
const bin = (n, p) => { let c = 0; for (let i = 0; i < n; i++) if (rnd(1, 1000) <= 1000 * p) c++; return c; };
const entre = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_2S3(q, o) {
const s = q.statement, x = (n, d) => o.fraction(n, d), d4 = (v) => o.decimal(v, 6);
const lu = (re) => { const m = s.match(re); return m ? m.slice(1).filter(Boolean).map((t) => Number(t.replace(/\\,/g, '').replace('{,}', '.'))) : []; };
const test = s.match(/randint\(1, (\d+)\) (<=|>=|==|% 2 ==) (\d+)/);
switch (q.title) {
case 'Fréquence observée': {
const [n] = lu(/On lance \$(\d+)\$/), [k] = lu(/obtient \$(\d+)\$/), F = /six faces/.test(s) ? 6 : /quatre faces/.test(s) ? 4 : /une pièce/.test(s) ? 2 : 0;
return [
{ a: String(k), m: 'C\'est un effectif : le nombre de succès. Une fréquence le compare au nombre total de lancers.' },
{ a: d4((n - k) / n), m: 'Tu as calculé la fréquence des échecs. On demande celle des succès.' },
{ a: x(n, k), m: 'Le quotient est à l\'envers. Une fréquence est toujours comprise entre $0$ et $1$.' },
{ a: x(k, n - k), m: 'Tu as divisé par le nombre d\'échecs. On divise par le nombre total de lancers.' },
...(F ? [{ a: x(1, F), m: 'C\'est la probabilité donnée par le modèle équilibré. La fréquence observée se calcule avec les résultats obtenus.' }] : [])
];
}
case 'Effectif à partir d\'une fréquence': {
const [n] = lu(/échantillon de \$(\d+)\$/), [f] = lu(/f = ([\d{},]+)\$/), k = Math.round(f * n);
return [
{ a: String(n - k), m: 'C\'est le nombre d\'échecs. On demande le nombre de succès.' },
{ a: d4(n / f), m: 'Tu as divisé par la fréquence. Le nombre de succès est une partie des tirages : il ne peut pas dépasser leur nombre total.' },
{ a: d4(f * 100), m: 'C\'est la fréquence écrite en pourcentage. L\'échantillon n\'a pas forcément $100$ tirages.' }
];
}
case 'La fonction randint': {
const [a, b] = lu(/randint\((\d+), (\d+)\)/);
return /Combien/.test(s)
? [{ a: String(b - a), m: 'Tu as soustrait les deux bornes. Teste cette méthode sur `randint(1, 3)`, qui peut donner $1$, $2$ ou $3$.' },
...(a > 1 ? [{ a: String(b), m: `C'est la plus grande valeur possible. Mais les entiers inférieurs à $${a}$ ne peuvent pas sortir.` }] : [])]
: [{ a: x(1, b - a), m: 'Tu as soustrait les deux bornes pour compter les valeurs. Teste cette méthode sur `randint(1, 3)`, qui peut donner $1$, $2$ ou $3$.' },
...(a > 1 ? [{ a: x(1, b), m: `Les entiers inférieurs à $${a}$ ne peuvent pas sortir : ne les compte pas parmi les valeurs possibles.` }] : []),
{ a: String(b - a + 1), m: 'C\'est le nombre de valeurs possibles. On demande la probabilité d\'une seule de ces valeurs.' }];
}
case 'Regrouper des échantillons': {
const l = o.nombres(s.split('respectivement')[1].split('fois')[0]), [n] = lu(/chacun \$(\d+)\$/), t = l.reduce((u, v) => u + v, 0);
return [
{ a: d4(t / 5), m: 'C\'est le nombre moyen de « Pile » par élève. On demande une fréquence, comprise entre $0$ et $1$.' },
{ a: String(t), m: 'C\'est le nombre total de « Pile ». Il reste à le comparer au nombre total de lancers.' },
{ a: d4(t / n), m: 'Tu as divisé tous les « Pile » par les lancers d\'un seul élève. Il faut compter les lancers des cinq.' },
{ a: l.map((k) => d4(k / n)), m: 'C\'est la fréquence obtenue par un seul élève. On demande celle de tous les lancers réunis.' }
];
}
case 'Probabilité estimée par une simulation': {
if (!test) return [];
const F = +test[1], k = +test[3], op = test[2], fav = op === '<=' ? k : op === '>=' ? F - k + 1 : op === '==' ? 1 : F / 2;
return [
...(op === '<=' ? [{ a: x(k - 1, F), m: `Le signe \`<=\` veut dire « inférieur **ou égal** » : la face $${k}$ convient aussi.` }] : []),
...(op === '>=' ? [{ a: x(F - k, F), m: `Le signe \`>=\` veut dire « supérieur **ou égal** » : la face $${k}$ convient aussi.` }] : []),
...(op === '==' ? [{ a: x(k, F), m: `La condition n'est vraie que pour la face $${k}$, pas pour toutes les faces de $1$ à $${k}$.` }] : []),
{ a: x(F - fav, F), m: 'C\'est la probabilité que la condition soit fausse. Le compteur augmente quand elle est vraie.' },
{ a: x(1, F), m: 'C\'est la probabilité d\'une seule face. Combien de faces rendent la condition vraie ?' },
{ a: String(fav), m: 'C\'est le nombre de faces qui conviennent. Compare-le au nombre total de faces.' }
];
}
case 'Lire un programme de simulation':
return [
{ a: /^Le nombre de fois/, m: 'C\'est ce que contient `c`. Mais regarde la dernière ligne : ce n\'est pas `c` seul qui est affiché.' },
{ a: /^La probabilité exacte/, m: 'Le nombre affiché vient du hasard : il change à chaque exécution. Une probabilité, elle, est fixée par le modèle.' },
{ a: /nécessaires/, m: 'Le nombre de lancers est fixé d\'avance par la boucle `for`. Le programme ne s\'arrête pas au premier succès.' }
];
case 'Trouver l\'erreur : réunir deux échantillons':
return [{ a: ['1', '2', '3'], m: 'Refais cette ligne avec les données de l\'énoncé : elle est juste, ou une ligne placée avant elle est déjà fausse.' }];
case 'Corriger l\'erreur : réunir deux échantillons': {
const [n1, n2] = lu(/simule \$(\d+)\$ lancers d'une punaise, puis \$(\d+)\$/), [k1, k2] = lu(/tête \$(\d+)\$ fois, puis \$(\d+)\$/), S = k1 + k2, N = n1 + n2;
return [
{ a: d4((k1 / n1 + k2 / n2) / 2), m: 'C\'est la moyenne des deux fréquences. Elle donne le même poids aux deux échantillons, alors que leurs tailles sont différentes.' },
{ a: [d4(S / n2), d4(S / n1)], m: 'Tu as bien réuni les succès, mais pas les lancers : ceux des deux échantillons comptent.' },
{ a: d4(S / 2 / N), m: 'Tu as pris la moyenne des deux effectifs. Pour réunir deux échantillons, on additionne.' },
{ a: String(S), m: 'C\'est le nombre total de succès. Il reste à le comparer au nombre total de lancers.' },
{ a: [d4(k1 / n1), d4(k2 / n2)], m: 'C\'est la fréquence d\'un seul des deux échantillons. On la cherche sur l\'ensemble des lancers.' }
];
}
case 'Loi des grands nombres':
return /équilibré/.test(s)
? [{ a: '$0{,}6$', m: 'Le $6$ est le numéro de la face, pas une probabilité. Sur les six faces, combien donnent $6$ ?' },
{ a: '$0{,}5$', m: '« Obtenir $6$ ou non » fait deux cas, mais ils n\'ont pas la même probabilité : une seule face sur six convient.' },
{ a: '$0{,}06$', m: 'Calcule la probabilité d\'une face parmi six en posant la division, puis compare.' }]
: [{ a: /taille 10$/, m: 'Sur un échantillon aussi petit, la fréquence peut s\'éloigner beaucoup de $p$.' },
{ a: /taille 100$/, m: 'Cet échantillon n\'est pas le plus fiable : sa fréquence fluctue encore de plusieurs centièmes.' },
{ a: /moyenne simple/, m: 'Cette moyenne donne le même poids à un échantillon de $10$ et à un échantillon de $10\\,000$.' }];
case 'Écart entre fréquence et probabilité': {
const [n] = lu(/On simule \$(\d+)\$/), [p] = lu(/p = ([\d{},]+)\$/), [k] = lu(/obtient \$(\d+)\$/);
return [
{ a: d4(k / n), m: 'C\'est la fréquence $f$. Il reste à trouver sa distance à $p$.' },
{ a: d4(Math.abs(k - n * p)), m: 'C\'est l\'écart entre deux effectifs. On demande l\'écart entre $f$ et $p$, deux nombres compris entre $0$ et $1$.' },
{ a: d4(k / n + p), m: 'Tu as additionné $f$ et $p$. Un écart est une distance : on soustrait.' },
{ a: d4(-Math.abs(k / n - p)), m: 'Un écart est une distance entre deux nombres : il n\'est jamais négatif. Relis le rôle des deux barres autour de $f - p$.' }
];
}
case 'Somme de deux dés simulée': {
const [t] = lu(/if s == (\d+)/), fav = 6 - Math.abs(7 - t), sans = Math.floor(t / 2) - Math.max(1, t - 6) + 1;
return [
{ a: '1/11', m: 'Il y a bien $11$ sommes possibles, mais elles n\'ont pas toutes la même probabilité. Compte les cases du tableau des deux dés.' },
{ a: [x(sans, 36), x(sans, 21)], m: 'Les deux dés sont différents : $(1 ; 2)$ et $(2 ; 1)$ sont deux cases du tableau. Compte-les toutes les deux.' },
{ a: x(fav, 12), m: 'Tu as compté $6 + 6$ résultats possibles. Pour chaque face du premier dé, il y a six faces du second.' },
{ a: String(fav), m: 'C\'est le nombre de cases favorables. Compare-le au nombre total de cases.' }
];
}
case 'Programme simulant des échantillons': {
const [N] = lu(/for k in range\((\d+)\)/), [n] = lu(/abs\(frequence\((\d+)\)|f = frequence\((\d+)\)/).filter((v) => v), vals = s.match(/frequence\((\d+)\)/);
const m = n || Number(vals && vals[1]);
return [
{ a: /^La proportion/, m: 'Pour une proportion, il faudrait diviser par le nombre d\'échantillons. Le programme affiche `compteur` tel quel.' },
{ a: /^La fréquence moyenne/, m: 'Les fréquences ne sont jamais additionnées. Que fait la ligne placée sous le `if` ?' },
{ a: /^Le nombre total de succès/, m: 'Les succès sont comptés par `c`, dans la fonction. Ici, on affiche une autre variable.' },
...(/Combien d'échantillons/.test(s)
? [{ a: String(m), m: 'C\'est la taille de chaque échantillon. Cherche combien de fois la fonction est appelée.' }, { a: String(m * N), m: 'C\'est le nombre total d\'expériences simulées. On demande le nombre d\'échantillons.' }]
: [{ a: String(N), m: 'C\'est le nombre d\'échantillons. Dans chacun, `random()` est appelée plusieurs fois.' }, { a: String(m), m: 'C\'est le nombre d\'appels pour un seul échantillon. Le programme en simule plusieurs.' }, { a: String(m + N), m: 'Tu as additionné. Le même nombre d\'appels se répète pour chaque échantillon : on multiplie.' }])
].filter((f) => (q.options ? f.a instanceof RegExp : !(f.a instanceof RegExp)));
}
case 'Fluctuation d\'échantillonnage': {
const l = o.nombres(s.split('observées sont')[1].split('Combien')[0]), [p] = lu(/p = ([\d{},]+)\$/), [e] = lu(/au plus \$([\d{},]+)\$/);
const dans = l.filter((f) => Math.abs(f - p) <= e + 1e-9), haut = dans.filter((f) => f >= p).length;
return [
{ a: String(12 - dans.length), m: 'Tu as compté les fréquences trop éloignées de $p$. On demande celles qui en sont proches.' },
{ a: [String(haut), String(dans.filter((f) => f <= p).length)], m: 'As-tu cherché des deux côtés de $p$ ? Une fréquence proche peut être plus petite ou plus grande que $p$.' },
{ a: /./, m: 'Calcule les deux bornes, $p$ moins la distance et $p$ plus la distance, puis reprends la liste, une fréquence à la fois.' }
];
}
case 'Taille de l\'échantillon et fluctuation':
return [
{ a: /toutes égales/, m: '« Proche » ne veut pas dire « égal » : même un grand échantillon s\'écarte un peu de $p$.' },
{ a: /aucune influence/, m: 'Imagine $20$ lancers, puis $2\\,000$. Dans quel cas une fréquence de Pile de $0{,}7$ te surprendrait-elle ?' },
{ a: /plus proches de p$/, m: 'Sur quelques essais, un seul résultat de plus change beaucoup la fréquence : elle s\'écarte facilement de $p$.' },
{ a: /^Aux uns/, m: 'Les deux séries n\'ont pas la même étendue. Sur combien d\'essais un seul succès de plus change-t-il beaucoup la fréquence ?' },
{ a: /^Aux échantillons/, m: 'Compare l\'écart entre la plus petite et la plus grande fréquence de chaque série. Que devient cet écart quand la taille augmente ?' },
{ a: /^Autant de chances/, m: 'À chaque essai, la probabilité est la même. Mais la fréquence, elle, fluctue-t-elle autant sur peu d\'essais que sur beaucoup ?' },
{ a: /^On ne peut pas comparer/, m: 'La loi des grands nombres dit comment la fréquence se comporte quand le nombre d\'essais augmente : on peut prévoir sans expérience.' },
{ a: /^Avec \d+/, m: 'Demande-toi où se placent presque toujours les fréquences quand il y a beaucoup d\'essais, puis compare avec celle de l\'énoncé.' }
];
case 'Simuler une pièce en Python':
return [
{ a: 'randint(0, 2)', m: 'La borne $2$ est comprise : cet appel peut renvoyer $0$, $1$ ou $2$. Une pièce n\'a que deux côtés.' },
{ a: 'randint(1, 2) / 2', m: 'Calcule les deux résultats possibles : on obtient $0{,}5$ ou $1$, et non $0$ ou $1$.' },
{ a: 'range(0, 1)', m: '`range` donne une suite d\'entiers fixée pour une boucle. Rien n\'est tiré au hasard.' }
];
case 'Lire une fonction de simulation':
return [
{ a: '$0{,}7$', m: 'C\'est la probabilité que la condition soit fausse. Que renvoie alors la fonction ?' },
{ a: '$0{,}5$', m: 'Deux résultats possibles ne sont pas forcément équiprobables : regarde le seuil écrit dans la condition.' },
{ a: '$1$', m: 'C\'est la valeur renvoyée en cas de succès, pas la probabilité de ce succès.' }
];
case 'Construire un modèle à partir de fréquences':
return [
{ a: '$0{,}5$', m: 'Il y a deux issues, mais rien ne dit qu\'elles sont équiprobables. Sers-toi des résultats observés.' },
{ a: '$0{,}31$', m: 'Tu as divisé par $10\\,000$. Combien de lancers a-t-on faits ?' },
{ a: '$3\\,100$', m: 'C\'est un effectif. Une probabilité est comprise entre $0$ et $1$.' }
];
default: return [];
}
},
familles_2S3() {
return {
1: [
() => {
const [mot, sujet] = pick([['tirs', '« panier réussi »'], ['lancers', '« Pile »'], ['lancers', '« bouchon à l\'endroit »'], ['tirages', '« boule rouge »']]), u = pick([20, 20, 40]);
const V = cherche(() => {
const p = /Pile/.test(sujet) ? 50 : 5 * rnd(7, 13);
return [pick([-20, -15, -10, 10, 15, 20]), pick([-15, -10, 10, 15]), pick([-10, -5, 5, 10]), pick([-5, 0, 5]), pick([-5, 0, 5]), 0, 0].map((e) => p + e);
}, (l) => l.every((f, i) => Math.abs(f * (i + 1) - (i ? l[i - 1] * i : 0) - l[6]) <= 2.4 * Math.sqrt(l[6] * (100 - l[6]) / u)));
const seuls = V.map((_, i) => i).filter((i) => V.filter((g) => g === V[i]).length === 1), inverse = seuls.length > 1 && rnd(0, 1) === 1, j = inverse ? pick(seuls) : rnd(0, 4), f = V[j] / 100, n = u * (j + 1);
const X = (i) => 38 + 39 * (i + 1), bas = Math.min(...V) - 5, haut = Math.max(...V) + 5, Y = (v) => 160 - (v - bas) * 150 / (haut - bas);
const dessin = entre(bas / 5, haut / 5).map((g) => 5 * g).map((v) => L(38, Y(v), 318, Y(v), { c: C.gris, w: v % 10 ? 0.5 : 1 }) + (v % 10 ? '' : T(32, Y(v) + 5, txt(v / 100), { a: 'end', t: 13 }))).join('')
+ V.map((v, i) => L(X(i), 160, X(i), 165, { w: 1.4 }) + T(X(i), 181, u * (i + 1), { t: 13 })).join('') + L(38, 160, 318, 160, { w: 1.6 })
+ ligne(V.map((v, i) => [X(i), Y(v)]), { c: C.bleu, w: 2.4 }) + V.map((v, i) => cercle(X(i), Y(v), 4.2, { fond: C.bleu, f: 1, w: 0 })).join('') + T(178, 200, `nombre de ${mot}`, { t: 13 });
const figure = fig(`Ligne brisée : fréquence observée selon le nombre de ${mot}. ${V.map((v, i) => `Après ${u * (i + 1)} : ${txt(v / 100)}`).join(' ; ')}.`, dessin);
const autres = V.map((v) => v / 100).filter((v) => v !== f);
return exo(Object.assign({ title: 'Fréquence lue au fil des essais', skill: 'Lire une fréquence observée sur un graphique', statement: '' }, inverse ? {
statement: `Ce graphique donne la fréquence observée de l'issue ${sujet} au fil des ${mot}.${figure}Après combien de ${mot} cette fréquence vaut-elle $${dec(f)}$ ?${ENTIER}`, answer: String(n),
hint1: 'Sur quel axe se lit une fréquence ?', hint2: `Repère $${dec(f)}$ sur l'axe vertical, puis cherche le point placé à cette hauteur.`,
solution: `Le point situé à la hauteur $${dec(f)}$ est au-dessus de $${n}$ : la fréquence vaut $${dec(f)}$ après $${n}$ ${mot}.`,
fautes: [{ a: String(j + 1), m: 'Tu as compté les points. Lis le nombre écrit sous le point, sur l\'axe horizontal.' },
{ a: V.map((_, i) => String(u * (i + 1))).filter((t) => t !== String(n)), m: 'Lis la hauteur de ce point sur l\'axe vertical : elle est différente de la fréquence demandée.' }]
} : {
statement: `Ce graphique donne la fréquence observée de l'issue ${sujet} au fil des ${mot}.${figure}Quelle est la fréquence observée après $${n}$ ${mot} ?`, answer: dr(f),
hint1: `Sur quel axe se lit le nombre de ${mot} ?`, hint2: `Repère $${n}$ sur l'axe horizontal, monte jusqu'au point, puis lis sa hauteur. Entre deux lignes repérées par un nombre, il y a une ligne plus fine.`,
solution: `Au-dessus de $${n}$, le point est à la hauteur $${dec(f)}$ : la fréquence observée après $${n}$ ${mot} est $${dec(f)}$.`,
fautes: [{ a: autres.map(dr), m: 'C\'est la hauteur d\'un autre point de la courbe. Vérifie celui que tu as pris, sur l\'axe horizontal.' },
{ a: [dr(f + 0.05), dr(f - 0.05)].filter((t) => !autres.map(dr).includes(t)), m: 'Regarde bien les lignes : une ligne fine sépare deux dixièmes, elle vaut donc $0{,}05$ de plus que la ligne du dessous.' },
{ a: dr(f * n), m: 'C\'est un nombre de succès. On demande la fréquence, qui se lit directement sur l\'axe vertical.' }]
}));
},
() => {
const [intro, a, b, quoi, de] = pick([['un dé équilibré', 1, 6, 'le $6$', 'du $6$'], ['une pièce équilibrée', 1, 2, 'Pile', 'de Pile'], ['un dé équilibré à $8$ faces', 1, 8, 'le $1$', 'du $1$'], ['un dé équilibré', 2, 6, 'le $5$ ou le $6$', 'du $5$ ou du $6$'], ['un dé équilibré à $10$ faces', 3, 10, 'un multiple de $3$', 'des multiples de $3$']]);
const n = pick([50, 80, 100, 200, 400, 500]), k = cherche(() => bin(n, a / b), (v) => v > 4 && Math.abs(v / n - a / b) > 0.004 && v !== b);
const j = rnd(0, 3), nombre = [frac(a, b), `${frac(k, n)}`, String(k), String(n)][j];
const choix = [`La probabilité d'obtenir ${quoi}`, `La fréquence observée ${de}`, 'Le nombre de succès', 'La taille de l\'échantillon'];
const M = ['Une probabilité vient du modèle : on la connaît avant de lancer. Ce nombre-là utilise-t-il les résultats obtenus, ou le nombre de lancers ?',
'Une fréquence observée est le quotient de deux nombres comptés pendant l\'expérience. Est-ce le cas ici ?',
'Le nombre de succès se lit dans l\'énoncé, après « On obtient ». Est-ce ce nombre ?',
'La taille de l\'échantillon est le nombre total de lancers. Relis l\'énoncé : est-ce ce nombre ?'];
return qcm({
title: 'Fréquence, probabilité ou effectif ?', skill: 'Distinguer probabilité, fréquence observée et effectif',
statement: `On lance $${n}$ fois ${intro}. On obtient $${k}$ fois ${quoi}.\n\nQue représente ici le nombre $${nombre}$ ?`,
bon: choix[j], faux: melange([0, 1, 2, 3].filter((i) => i !== j)).map((i) => [choix[i], M[i]]),
hint1: 'D\'où vient ce nombre : du modèle, ou de l\'expérience ?', hint2: 'La probabilité se connaît avant de lancer ; la fréquence observée se calcule après, avec les résultats.',
solution: [`Avant de lancer, le modèle donne $${a}$ ${a > 1 ? 'issues favorables' : 'issue favorable'} sur $${b}$ : $${frac(a, b)}$ est la **probabilité**.\n\nLa fréquence observée est $${frac(k, n)}$ : elle en est proche, mais ce n'est pas le même nombre.`,
`On a compté $${k}$ succès sur $${n}$ lancers : $${frac(k, n)}$ est la **fréquence observée**.\n\nLa probabilité, elle, vaut $${frac(a, b)}$. Elle ne dépend pas des lancers.`,
`Le résultat est sorti $${k}$ fois : c'est le **nombre de succès**.\n\nEn le divisant par $${n}$, on obtient la fréquence observée.`,
`On a fait $${n}$ lancers en tout : c'est la **taille de l'échantillon**.`][j]
});
},
() => {
const c = 5 * rnd(2, 17, [10]), t = pick(['Une graine germe avec la probabilité', 'Un bus est en retard avec la probabilité', 'Une cliente paie sans contact avec la probabilité', 'Un archer touche le centre de la cible avec la probabilité', 'Un vélo en libre-service est disponible avec la probabilité']);
const k = (t) => `\`${t}\``, s = String(c / 100), forme = rnd(0, 2), v = c / 5;
const bon = k([`random() < ${s}`, `randint(1, 100) <= ${c}`, `randint(1, 20) <= ${v}`][forme]);
const faux = [
[`random() > ${s}`, `Cette condition est vraie pour les nombres de $${dec(c / 100)}$ à $1$ : sa probabilité est la longueur de cet intervalle.`],
[`random() < ${c}`, '`random()` renvoie toujours un nombre inférieur à $1$ : cette condition est donc toujours vraie.'],
[`random() == ${s}`, 'Tomber exactement sur ce nombre n\'arrive presque jamais. On veut une condition vraie sur tout un intervalle.'],
[`randint(1, 100) == ${c}`, 'Un seul entier sur $100$ rend cette condition vraie : la probabilité est $\\dfrac{1}{100}$.'],
[`randint(1, 100) >= ${c}`, `Compte les entiers de $${c}$ à $100$ : la probabilité n'est pas la bonne.`],
[`randint(1, 20) <= ${c}`, c < 20 ? `Le dé simulé a $20$ faces : cette condition est vraie pour $${c}$ faces sur $20$.` : 'Le plus grand résultat possible est $20$ : cette condition est donc toujours vraie.']
];
const genre = forme === 0 ? [1, 2, 0, 4, 3] : forme === 1 ? [0, 1, 4, 3, 5] : [0, 1, 3, 5, 4];
return qcm({
title: 'Quelle condition simule ce hasard ?', skill: 'Simuler en Python un succès de probabilité donnée',
statement: `${t} $${dec(c / 100)}$.\n\nOn rappelle que \`random()\` renvoie un nombre au hasard dans $[0 ; 1[$, et que \`randint(1, m)\` renvoie un entier au hasard de $1$ à $m$.\n\nQuelle condition est vraie avec cette probabilité ?`,
bon, faux: melange(genre).map((i) => [k(faux[i][0]), faux[i][1]]),
hint1: 'Pour chaque condition, cherche tous les résultats qui la rendent vraie.', hint2: 'Avec `random()`, la probabilité est la longueur de l\'intervalle qui convient. Avec `randint(1, m)`, on compte les entiers qui conviennent parmi $m$.',
solution: [`\`random() < ${s}\` est vraie quand le nombre tombe dans $[0 ; ${dec(c / 100)}[$. La longueur de cet intervalle est $${dec(c / 100)}$ : c'est la probabilité voulue.`,
`\`randint(1, 100) <= ${c}\` est vraie pour $${c}$ entiers sur $100$. Sa probabilité est $${frac(c, 100)} = ${dec(c / 100)}$.`,
`\`randint(1, 20) <= ${v}\` est vraie pour $${v}$ entiers sur $20$. Sa probabilité est $${frac(v, 20)} = ${dec(c / 100)}$.`][forme]
});
},
() => {
const [t, fait, a, b] = pick([['On lance $N$ fois un dé équilibré.', 'que le dé donne $6$', 1, 6], ['On lance $N$ fois un dé équilibré.', 'que le dé donne $5$ ou $6$', 2, 6], ['On lance $N$ fois un dé équilibré.', 'que le dé ne donne pas $1$', 5, 6], ['On fait tourner $N$ fois une roue à $8$ secteurs égaux, dont $3$ sont gagnants.', 'qu\'on gagne', 3, 8], ['On tire $N$ fois une boule, en la remettant à chaque fois. L\'urne contient $3$ boules rouges et $7$ boules vertes.', 'qu\'on tire une boule rouge', 3, 10], ['On tire $N$ fois une boule, en la remettant à chaque fois. L\'urne contient $4$ boules rouges et $1$ boule verte.', 'qu\'on tire une boule rouge', 4, 5]]);
const n = b * 10 * rnd(4, 30), r = n * a / b;
return exo({
title: 'Prévoir un nombre de succès', skill: 'Utiliser la loi des grands nombres pour prévoir un effectif',
statement: `${t.replace('$N$', () => `$${nb(n)}$`)}\n\nD'après la loi des grands nombres, combien de fois peut-on s'attendre à ce ${fait} ?${ENTIER}`, answer: String(r),
hint1: 'La fréquence observée devrait être proche d\'une probabilité. Laquelle ?', hint2: `La probabilité est $${frac(a, b)}$. Il reste à l'appliquer aux $${nb(n)}$ essais.`,
solution: `La probabilité est $${frac(a, b)}$. Pour un grand nombre d'essais, la fréquence observée en est proche, sauf exception.\n\nOn s'attend donc à environ $${nb(n)} \\times ${frac(a, b)} = ${nb(r)}$ succès, sans obtenir forcément ce nombre exact.`,
fautes: [{ a: String(n - r), m: 'C\'est le nombre de fois où l\'on s\'attend au résultat contraire. Relis la question.' },
...(a > 1 && b - a > 1 ? [{ a: String(n / b), m: 'Tu as compté une seule issue favorable. Combien y en a-t-il ?' }] : []),
...(b === 10 || b === 5 ? [{ a: rep(n * a, b - a), m: 'Tu as comparé les boules rouges aux boules vertes. On les compare au nombre total de boules.' }] : []),
{ a: String(n / 2), m: '« Ça arrive ou ça n\'arrive pas » ne veut pas dire une chance sur deux : calcule la probabilité.' },
{ a: rep(a, b), m: 'C\'est la probabilité. On demande un nombre de succès.' }]
});
},
() => {
const de = rnd(0, 1) === 1, n = pick([8, 10]), seuil = de ? rnd(3, 5) : pick([3, 4, 6, 7]), quot = rnd(0, 2) > 0;
const tirage = () => entre(1, n).map(() => (de ? rnd(1, 6) : rnd(4, 96)));
const ok = (v) => (de ? v >= seuil : v < 10 * seuil), lim = (v) => (de ? v === seuil : v === 10 * seuil);
const vals = cherche(() => { const l = tirage(); l[rnd(0, n - 1)] = de ? seuil : 10 * seuil; return l; }, (l) => { const c = l.filter(ok).length; return l.filter(lim).length === 1 && (quot ? de || c / n !== seuil / 10 : c !== seuil) && c > 1 && c < n - 1 && 2 * c !== n && (de || l.every((v) => v % 10 || lim(v))); });
const c = vals.filter(ok).length, ec = (v) => (de ? String(v) : dec(v / 100)), sg = String(seuil / 10);
const cond = de ? `randint(1, 6) >= ${seuil}` : `random() < ${sg}`, sortie = quot ? `c / ${n}` : 'c', rp = (k) => (quot ? dr(k / n) : String(k));
return exo({
title: 'Dérouler une simulation à la main', skill: 'Exécuter pas à pas un programme de simulation',
statement: `On exécute ce programme.${py([`from random import ${de ? 'randint' : 'random'}`, 'c = 0', `for i in range(${n}):`, `    if ${cond}:`, '        c = c + 1', `print(${sortie})`])}Les appels à \`${de ? 'randint(1, 6)' : 'random()'}\` donnent, dans l'ordre :\n\n$${vals.map(ec).join('$ ; $')}$.\n\nQuel nombre le programme affiche-t-il ?`, answer: rp(c),
hint1: 'À chaque tour, la condition est-elle vraie ou fausse ? Que devient alors `c` ?', hint2: `Entoure les nombres ${de ? `supérieurs ou égaux à $${seuil}$` : `strictement inférieurs à $${dec(seuil / 10)}$`}.${quot ? ' Lis ensuite la dernière ligne du programme.' : ''}`,
solution: `La condition est vraie pour ces nombres : $${vals.filter(ok).map(ec).join('$ ; $')}$.\n\n${de ? `Le nombre $${seuil}$ convient, car \`>=\` veut dire « supérieur ou égal »` : `Le nombre $${ec(10 * seuil)}$ ne convient pas, car \`<\` veut dire « strictement inférieur »`}. À la fin, \`c\` vaut $${c}$.\n\n${quot ? `Le programme affiche $${c} \\div ${n} = ${dec(c / n)}$ : c'est la fréquence des succès.` : `Le programme affiche $${c}$ : c'est le nombre de succès.`}`,
fautes: [{ a: rp(c + (de ? -1 : 1)), m: de ? `La condition est-elle vraie quand le dé donne exactement $${seuil}$ ? Relis le signe \`>=\`.` : `La condition est-elle vraie quand le nombre est exactement $${ec(10 * seuil)}$ ? Relis le signe \`<\`.` },
{ a: rp(n - c), m: 'C\'est ce qu\'on obtient en comptant les tours où la condition est fausse. Le compteur augmente quand elle est vraie.' },
{ a: quot ? String(c) : dr(c / n), m: quot ? 'C\'est la valeur de `c` à la fin de la boucle. Lis bien ce qu\'affiche la dernière ligne.' : 'C\'est la fréquence des succès. Le programme affiche-t-il un quotient ?' },
{ a: String(n), m: 'C\'est le nombre de tours de boucle. Le compteur n\'augmente que si la condition est vraie.' }]
});
}
],
2: [
() => {
const N = [10, 60, 400, 2500], p = pick([0.3, 0.4, 0.5, 0.6, 0.7]);
const S = cherche(() => N.map((n) => entre(1, 25).map(() => (n > 100 ? Math.round(n * p + (bin(100, 0.5) - 50) / 5 * Math.sqrt(n * p * (1 - p))) : bin(n, p)) / n)),
(l) => l.every((F, i) => !i || (Math.max(...l[i - 1]) - Math.min(...l[i - 1])) > 1.8 * (Math.max(...F) - Math.min(...F))));
const O = melange([0, 1, 2, 3]), but = rnd(0, 3), rang = O.indexOf(but) + 1, X = (f) => 34 + 280 * f;
const dessin = O.map((g, i) => T(10, 34 + 48 * i, i + 1, { t: 16, g: 700 }) + S[g].map((f, j) => cercle(X(f), 14 + 48 * i + (j % 9) * 4, 3.2, { fond: C.bleu, f: 0.55, c: C.bleu, w: 0.8 })).join('') + L(X(0), 54 + 48 * i, X(1), 54 + 48 * i, { c: C.gris, w: 0.6 })).join('')
+ [0, 0.2, 0.4, 0.6, 0.8, 1].map((v) => L(X(v), 198, X(v), 206, { w: 1.4 }) + T(X(v), 222, txt(v), { t: 13 })).join('') + L(X(0), 202, X(1), 202, { w: 1.6 });
const dit = `Quatre nuages de 25 points, numérotés de 1 à 4 de haut en bas, au-dessus d'un axe des fréquences. ${O.map((g, i) => `Nuage ${i + 1} : de ${txt(ar(Math.min(...S[g])))} à ${txt(ar(Math.max(...S[g])))}`).join(' ; ')}.`;
return qcm({
title: 'Reconnaître la taille d\'un échantillon', skill: 'Relier la fluctuation à la taille de l\'échantillon',
statement: `${PLUS}on répète une même expérience. Chaque nuage montre les fréquences observées sur $25$ échantillons de même taille : $10$, $60$, $400$ ou $2\\,500$, dans le désordre.${fig(dit, dessin)}Quel nuage correspond aux échantillons de taille $${nb(N[but])}$ ?`,
bon: `Le nuage ${rang}`,
faux: O.map((g, i) => [`Le nuage ${i + 1}`, g > but ? 'Ce nuage est plus serré que celui qu\'on cherche : ses échantillons sont plus grands.' : 'Ce nuage est plus étalé que celui qu\'on cherche : ses échantillons sont plus petits.']).filter((_, i) => O[i] !== but),
hint1: 'Quand la taille de l\'échantillon augmente, les fréquences sont-elles plus étalées ou plus serrées ?', hint2: 'Range les quatre nuages du plus étalé au plus serré, puis range les quatre tailles.',
solution: `Plus les échantillons sont grands, moins la fréquence fluctue : les points sont plus serrés.\n\nDu plus étalé au plus serré, on trouve les nuages ${[0, 1, 2, 3].map((g) => `$${O.indexOf(g) + 1}$`).join(', ')}. Ils correspondent, dans cet ordre, aux tailles $10$, $60$, $400$ et $2\\,500$.\n\nLa taille $${nb(N[but])}$ correspond au nuage $${rang}$.`
});
},
() => {
const k = (t) => `\`${t}\``, c = 5 * rnd(3, 17, [10]), s = String(c / 100), effectif = rnd(0, 2) === 0, j = effectif ? pick([0, 1, 2, 3, 3]) : rnd(0, 3);
const L6 = ['def simule(n):', '    c = 0', '    for i in range(n):', `        if random() < ${s}:`, '            c = c + 1', effectif ? '    return c' : '    return c / n'], lig = [1, 2, 4, 5][j];
const F = [
[['c = 1', 'Le compteur partirait de $1$ : on compterait un succès avant le premier essai.'], ['c = n', 'Le compteur partirait de $n$, comme si tous les essais étaient déjà réussis.'], ['i = 0', 'La variable `c` n\'existerait pas encore quand la boucle veut l\'augmenter.'], ['n = 0', 'La taille de l\'échantillon deviendrait nulle : la boucle ne ferait aucun tour.']],
[['for i in range(c):', '`c` vaut $0$ à ce moment-là : la boucle ne ferait aucun tour.'], ['for i in range(1, n):', 'Cette boucle va de $1$ à $n - 1$. Compte ses tours pour $n = 3$.'], ['while c < n:', 'La boucle continuerait jusqu\'à obtenir $n$ succès. On veut $n$ essais, réussis ou non.'], [`for i in range(${s}):`, 'Le nombre de tours doit être un entier : c\'est le nombre d\'essais, pas la probabilité.']],
[['c = 1', 'Après plusieurs succès, `c` vaudrait encore $1$. Il doit augmenter à chaque succès.'], ['c = c + i', 'On ajouterait le numéro du tour, et non $1$, à chaque succès.'], ['n = n + 1', 'C\'est la taille qui changerait. Le compteur `c` resterait à $0$.'], ['c = c + n', 'Chaque succès compterait pour $n$, au lieu de compter pour un.']],
effectif ? [['return c / n', 'Ce quotient est une fréquence. La fonction doit renvoyer un nombre de succès.'], ['return n', 'C\'est le nombre d\'essais, réussis ou non.'], ['return n - c', 'C\'est le nombre d\'échecs.'], ['return i', '`i` est le numéro du dernier tour, il ne dit rien des succès.']]
: [['return c', 'C\'est le nombre de succès. La fonction doit renvoyer une fréquence.'], ['return n / c', 'Le quotient est à l\'envers : une fréquence ne dépasse jamais $1$.'], [`return ${s}`, 'C\'est la probabilité du modèle. La fonction doit utiliser les résultats simulés.'], ['return c / i', 'À la fin de la boucle, `i` vaut $n - 1$, et non $n$.']]
][j];
return qcm({
title: 'Compléter une fonction de simulation', skill: 'Comprendre le rôle de chaque ligne d\'une simulation',
statement: `La fonction \`simule(n)\` doit simuler $n$ essais, chacun réussi avec la probabilité $${dec(c / 100)}$, et renvoyer **${effectif ? 'le nombre' : 'la fréquence'}** de${effectif ? '' : 's'} succès. Une ligne a été effacée. Le module \`random\` est déjà importé.${py(L6.map((t, i) => (i === lig ? t.match(/^ */)[0] + '...' : t)))}Par quelle instruction faut-il remplacer les points de suspension ?`,
bon: k(L6[lig].trim()), faux: melange(F).map(([t, m]) => [k(t), m]),
hint1: 'Quel est le rôle de cette ligne : préparer le compteur, répéter, compter, ou donner le résultat ?', hint2: 'Essaie chaque instruction à la main avec $n = 3$ et deux succès.',
solution: [`Avant le premier essai, on n'a encore compté aucun succès : le compteur part de $0$, avec \`c = 0\`.`, 'On répète l\'expérience $n$ fois : `for i in range(n):` fait exactement $n$ tours, de $i = 0$ à $i = n - 1$.', 'Cette ligne est exécutée à chaque succès : elle ajoute $1$ au compteur, avec `c = c + 1`.',
effectif ? 'À la fin de la boucle, `c` est le nombre de succès. On le renvoie tel quel : `return c`.' : 'À la fin de la boucle, `c` est le nombre de succès. La fréquence est `c / n` : on écrit `return c / n`.'][j]
});
},
() => {
const [t, N0, l, a, b, quoi, u] = pick([
['Un lycée compte $N$ élèves. On en interroge $n$ au hasard : $k$ viennent à vélo.', [8, 18], [50, 80], 8, 30, 'd\'élèves du lycée qui viennent à vélo', 'élèves'],
['Un verger compte $N$ pommiers. On en examine $n$ au hasard : $k$ sont malades.', [10, 40], [50, 80, 125], 6, 24, 'de pommiers malades dans le verger', 'pommiers'],
['Une ville compte $N$ foyers. On en interroge $n$ au hasard : $k$ ont un animal de compagnie.', [60, 200], [200, 250, 400], 35, 65, 'de foyers de la ville qui ont un animal', 'foyers'],
['Un entrepôt contient $N$ colis. On en contrôle $n$ au hasard : $k$ ont une étiquette illisible.', [30, 90], [200, 250, 400], 3, 12, 'de colis dont l\'étiquette est illisible', 'colis']]);
const [N, n, k] = cherche(() => { const m = pick(l); return [100 * rnd(N0[0], N0[1]), m, Math.round(m * rnd(a, b) / 100)]; }, ([M, m, v]) => v > 2 && v !== 10 && Number.isInteger(M * v / m) && 2 * v !== m && v * v !== m), r = N * k / n;
return exo({
title: 'Estimer un effectif dans une population', skill: 'Estimer une proportion à l\'aide d\'un échantillon',
statement: `${PLUS}${bas1(t).replace('$N$', () => `$${nb(N)}$`).replace('$n$', () => `$${n}$`).replace('$k$', () => `$${k}$`)}\n\nÀ l'aide de cet échantillon, estimer le nombre ${quoi}.${ENTIER}`, answer: String(r),
hint1: 'Quelle est la fréquence observée dans l\'échantillon ?', hint2: `La fréquence observée est $${k} \\div ${n}$. On suppose que la proportion est à peu près la même parmi les $${nb(N)}$ ${u}.`,
solution: `Dans l'échantillon, la fréquence est $${frac(k, n)} = ${dec(k / n)}$.\n\nOn estime que la proportion est à peu près la même dans la population : $${dec(k / n)} \\times ${nb(N)} = ${nb(r)}$.\n\nOn estime ce nombre à environ $${nb(r)}$. Un autre échantillon donnerait une estimation un peu différente.`,
fautes: [{ a: dr(N * k / 100), m: `Tu as lu $${k}$ comme un pourcentage. Mais l'échantillon ne compte pas $100$ ${u}.` },
{ a: String(N - r), m: 'Tu as estimé le nombre de ceux qui n\'ont pas cette caractéristique.' },
{ a: [dr(N / k), dr(N / n)], m: 'Tu as divisé l\'effectif de la population. Cherche d\'abord quelle part de l\'échantillon est concernée.' },
{ a: dr(k / n), m: 'C\'est la fréquence dans l\'échantillon. Il reste à l\'appliquer à toute la population.' }]
});
}
],
3: [
() => {
const [obj, quoi, b, n1] = pick([['une pièce équilibrée', 'Pile', 2, 10], ['une pièce équilibrée', 'Pile', 2, 20], ['un dé équilibré', 'le $6$', 6, 12], ['un dé équilibré', 'le $6$', 6, 30], ['un dé équilibré à $4$ faces', 'le $1$', 4, 16], ['un dé équilibré à $10$ faces', 'le $7$', 10, 20]]);
const att = n1 / b, k1 = cherche(() => rnd(1, n1), (k) => Math.abs(k - att) >= Math.max(2, 1.5 * Math.sqrt(att * (1 - 1 / b))) && Math.abs(k - att) <= 2.6 * Math.sqrt(att * (1 - 1 / b)) + 1);
const n2 = cherche(() => b * 5 * rnd(2, 40), (m) => m > 2 * n1 && m <= 900), r = k1 + n2 / b, N = n1 + n2;
return exo({
title: 'Après un début exceptionnel', skill: 'Prévoir un effectif sans croire que le hasard compense',
statement: `On lance $${n1}$ fois ${obj} : on obtient $${k1}$ fois ${quoi}, ce qui est ${k1 > att ? 'beaucoup' : 'peu'}. On lance encore $${n2}$ fois.\n\nSur les $${N}$ lancers, combien de fois ${quoi} peut-on s'attendre à obtenir **en tout** ?${ENTIER}`, answer: String(r),
hint1: 'Les premiers lancers changent-ils la probabilité des suivants ?', hint2: `Les $${n1}$ premiers résultats sont déjà connus. Prévois seulement ceux des $${n2}$ lancers suivants.`,
solution: `Le hasard n'a pas de mémoire : à chaque nouveau lancer, la probabilité est toujours $${frac(1, b)}$.\n\nSur les $${n2}$ lancers suivants, on s'attend à environ $${n2} \\times ${frac(1, b)} = ${n2 / b}$ succès. On ajoute les succès du début : $${k1} + ${n2 / b} = ${r}$.\n\nOn s'attend donc à environ $${r}$ succès en tout. Le début n'est pas compensé, mais il pèse de moins en moins : la fréquence passe de $${frac(k1, n1)}$ à $${frac(r, N)}$, plus proche de $${frac(1, b)}$.`,
fautes: [{ a: rep(N, b), m: 'Tu supposes que la suite va compenser le début. Mais les premiers résultats sont déjà là, et le hasard n\'a pas de mémoire.' },
{ a: String(n2 / b), m: 'C\'est ce qu\'on attend pour les nouveaux lancers seulement. On demande le nombre de succès en tout.' },
{ a: dr(k1 * N / n1), m: 'Tu supposes que la suite ressemblera au début. Un petit échantillon ne change pas la probabilité.' },
{ a: dr(k1 * n2 / n1), m: 'Tu as prolongé la fréquence du début. Pour les nouveaux lancers, sers-toi de la probabilité.' }]
});
},
() => {
const [n, q] = pick([[25, 5], [100, 10], [400, 20]]), p = n === 25 ? pick([0.4, 0.6]) : pick([0.3, 0.4, 0.5, 0.6]), Ne = n === 25 ? 20 : pick([20, 25]), dehors = rnd(1, 4), np = Math.round(n * p), g = n === 25 ? 1 : n === 100 ? 2 : 3;
const K = melange(entre(1, Ne).map((i) => cherche(() => bin(n, p), (k) => { const e = Math.abs(k - np); return Math.abs(e - q) >= g && e < 1.9 * q && (i <= dehors ? e > q : e < q); })));
const dans = Ne - dehors, haut = K.filter((k) => k - np > q).length, X = (i) => 48 + 262 * i / (Ne - 1), Y = (f) => 90 - (f - p) * 40 * q;
const dessin = [-2, -1, 0, 1, 2].map((i) => p + i / q).map((v) => L(40, Y(v), 318, Y(v), { c: C.gris, w: 0.8 }) + T(34, Y(v) + 5, txt(ar(v)), { a: 'end', t: 13 })).join('')
+ K.map((k, i) => cercle(X(i), Y(k / n), 3.6, { fond: C.bleu, f: 1, w: 0 })).join('') + T(178, 190, `${Ne} échantillons`, { t: 13 });
const figure = fig(`Fréquences de ${Ne} échantillons, un point par échantillon, dans l'ordre : ${K.map((k) => txt(k / n)).join(' ; ')}.`, dessin);
return exo({
title: 'Part des échantillons proches de p', skill: 'Calculer la proportion des cas où l\'écart entre f et p est au plus 1/√n',
statement: `${PLUS}on a simulé $${Ne}$ échantillons de taille $n = ${n}$, avec $p = ${dec(p)}$. Chaque point est une fréquence observée $f$.${figure}Dans quel pourcentage de ces échantillons l'écart entre $f$ et $p$ est-il au plus $\\dfrac{1}{\\sqrt{n}}$ ? *Répondre en %.*`, answer: dr(100 * dans / Ne),
hint1: `Calcule $\\dfrac{1}{\\sqrt{${n}}}$. Entre quelles valeurs $f$ doit-elle se trouver ?`, hint2: `Compte les points situés entre $${dec(p - 1 / q)}$ et $${dec(p + 1 / q)}$, puis compare à $${Ne}$.`,
solution: `$\\dfrac{1}{\\sqrt{${n}}} = \\dfrac{1}{${q}} = ${dec(1 / q)}$. On cherche donc les points entre $${dec(p - 1 / q)}$ et $${dec(p + 1 / q)}$.\n\nIl y en a $${dans}$ sur $${Ne}$ : $${frac(dans, Ne)} = ${dec(dans / Ne)}$, soit $${dec(100 * dans / Ne)}\\,\\%$ des échantillons.`,
fautes: [{ a: dr(100 * dehors / Ne), m: 'C\'est la part des échantillons trop éloignés de $p$. On demande ceux qui en sont proches.' },
{ a: String(dans), m: `C'est un nombre d'échantillons. Quelle part des $${Ne}$ échantillons cela représente-t-il ?` },
{ a: dr(dans / Ne), m: 'C\'est la proportion écrite en décimal. La réponse est demandée en pourcentage.' },
...(haut && haut < dehors ? [{ a: [dr(100 * (Ne - haut) / Ne), dr(100 * (dans + haut) / Ne)], m: 'As-tu regardé des deux côtés ? $f$ peut être trop grande, mais aussi trop petite.' }] : []),
...(n === 100 ? [] : [{ a: dr(100 * dans / n), m: `Tu as divisé par la taille d'un échantillon. On compare au nombre d'échantillons, $${Ne}$.` }])]
});
},
() => {
const [but, cond, faussesCond] = pick([
...[0.2, 0.35, 0.8].map((v) => [`la fréquence des succès sur $n$ essais, réussis avec la probabilité $${dec(v)}$`, `random() < ${v}`, [`random() > ${v}`, `random() < ${ar(1 - v)}`]]),
['la fréquence du $6$ sur $n$ lancers d\'un dé équilibré', 'randint(1, 6) == 6', ['randint(1, 6) < 6', 'randint(0, 6) == 6']],
['la fréquence d\'un résultat au moins égal à $5$ sur $n$ lancers d\'un dé équilibré', 'randint(1, 6) >= 5', ['randint(1, 6) > 5', 'randint(1, 6) <= 5']]]);
const j = rnd(2, 6), bonnes = ['def simule(n):', '    c = 0', '    for i in range(n):', `        if ${cond}:`, '            c = c + 1', '    return c / n'];
const [mal, dit] = pick({
2: [['    c = 1', 'Le compteur doit partir de $0$ : avant le premier essai, on n\'a compté aucun succès.'], ['    c = n', 'Le compteur doit partir de $0$. Ici, il part de $n$, comme si tous les essais étaient réussis.']],
3: [['    for i in range(1, n):', 'La variable `i` va de $1$ à $n - 1$ : la boucle ne fait que $n - 1$ tours, au lieu de $n$.'], ['    for i in range(c):', 'Au départ, `c` vaut $0$ : la boucle ne fait aucun tour. Il en faut $n$.']],
4: faussesCond.map((f) => [`        if ${f}:`, `Cette condition n'a pas la bonne probabilité. Il faut \`${cond}\`.`]),
5: [['            c = c + i', 'À chaque succès, on doit ajouter $1$, et non le numéro du tour.'], ['            c = 1', 'Après plusieurs succès, `c` vaut toujours $1$. Il faut l\'augmenter de $1$ à chaque succès.']],
6: [['    return n / c', 'Le quotient est à l\'envers : la fréquence est le nombre de succès divisé par $n$.'], ['    return c', 'La fonction renvoie le nombre de succès, et non leur fréquence. Il faut diviser par $n$.']]
}[j]);
const lignes = bonnes.map((t, i) => (i === j - 1 ? mal : t)).map((t, i) => `${t.padEnd(32)}# ${i + 1}`);
return exo({
title: 'La ligne fausse d\'une simulation', skill: 'Corriger une fonction qui simule un échantillon',
statement: `Cette fonction devrait renvoyer ${but}. Le module \`random\` est déjà importé. Une seule ligne est fausse.${py(lignes)}Quel est le numéro de la ligne fausse ?\n\n*Écrire seulement son numéro.*`, answer: String(j),
hint1: 'Cherche le rôle de chaque ligne : préparer, répéter, tester, compter, conclure.', hint2: 'Exécute la fonction à la main avec $n = 3$ et des résultats de ton choix. Où le calcul s\'écarte-t-il de ce qu\'on veut ?',
solution: `La ligne fausse est la **ligne ${j}**. ${dit}\n\nLigne corrigée : \`${bonnes[j - 1].trim()}\``,
fautes: [{ a: ['1', '2', '3', '4', '5', '6'].filter((t) => t !== String(j)), m: 'Cette ligne joue bien son rôle. Compare chaque ligne avec ce que la fonction doit faire : préparer, répéter, tester, compter, conclure.' }]
});
},
() => {
const [l, h, u, quoi, il] = pick([[6, 4, 'km', 'Un lac', 'le lac'], [8, 5, 'km', 'Une île', 'l\'île'], [5, 4, 'km', 'Une forêt', 'la forêt'], [10, 6, 'cm', 'Une tache d\'encre', 'la tache'], [12, 8, 'm', 'Un massif de fleurs', 'le massif']]);
const n = pick([1000, 2000, 5000]), k = n / 100 * rnd(22, 54, [50]), r = ar(l * h * k / n), W = 270, H = W * h / l;
const rx = W * (0.36 + rnd(0, 8) / 100), ry = k / n * W * H / Math.PI / rx, cx = W / 2 + rnd(-8, 8), cy = H / 2;
const D = ([x, y]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2, IN = (M) => D(M) < 1;
const P = entre(1, 60).map(() => cherche(() => [rnd(5, W - 5), rnd(5, Math.round(H) - 5)], (M) => Math.abs(D(M) - 1) > 0.13));
const dessin = rect(0, 0, W, H, { w: 2 }) + ellipse(cx, cy, rx, ry, { fond: C.bleu, f: 0.18, c: C.bleu, w: 1.6 }) + P.map(([x, y]) => (IN([x, y]) ? cercle(x, y, 2.6, { fond: C.bleu, f: 1, w: 0 }) : cercle(x, y, 2.4, { c: C.gris, w: 1.3 }))).join('') + T(W / 2, H + 18, `${l} ${u}`, { t: 14 }) + T(W + 8, H / 2 + 5, `${h} ${u}`, { t: 14, a: 'start' });
return exo({
title: 'Une aire mesurée au hasard', skill: 'Estimer une aire par une simulation',
statement: `${PLUS}${bas1(quoi)} se trouve à l'intérieur d'un rectangle de $${l}$ ${u} sur $${h}$ ${u}. Un programme place $${nb(n)}$ points au hasard sur ce rectangle : $${nb(k)}$ tombent sur ${il}. La figure montre seulement les $60$ premiers points.${fig(`Rectangle de ${l} ${u} sur ${h} ${u}. Une zone ovale colorée représente ${il}. Soixante points sont placés au hasard, les uns dans la zone, les autres en dehors.`, dessin)}Estimer l'aire de cette zone, en ${u}².\n\n*Ne pas arrondir.*`, answer: dr(r),
hint1: 'Si une zone occupe la moitié du rectangle, quelle part des points reçoit-elle, à peu près ?', hint2: `Calcule la fréquence $${nb(k)} \\div ${nb(n)}$ et l'aire du rectangle.`,
solution: `La fréquence des points tombés sur la zone est $${df(k, n)} = ${dec(k / n)}$. Le nombre de points est grand : cette fréquence est proche de la part du rectangle occupée par la zone.\n\nLe rectangle a une aire de $${l} \\times ${h} = ${l * h}$ ${u}². L'aire de la zone est donc d'environ $${dec(k / n)} \\times ${l * h} = ${dec(r)}$ ${u}².`,
fautes: [{ a: dr(l * h - r), m: 'C\'est une estimation de l\'aire du reste du rectangle, en dehors de la zone.' },
{ a: dr(k / n), m: 'C\'est la part du rectangle occupée par la zone. Il reste à en déduire une aire.' },
{ a: String(l * h), m: 'C\'est l\'aire du rectangle entier. La zone n\'en occupe qu\'une partie.' },
{ a: dr(2 * (l + h) * k / n), m: 'Tu as utilisé le périmètre du rectangle. Pour une aire, on multiplie les deux dimensions.' }]
});
}
],
4: [
() => {
const passe = rnd(0, 1) === 1, [mot, quoi, p] = passe ? pick([['lancers francs', 'panier réussi', 0.7], ['lancers d\'un bouchon', 'le bouchon tombe debout', 0.4], ['tirages avec remise dans une urne', 'boule rouge', 0.3]]) : ['lancers d\'une pièce équilibrée', 'Pile', 0.5];
const [n, N, k, K] = cherche(() => { const a = pick([20, 25, 40, 50, 80, 100]), b = pick([100, 125, 200, 250, 400]), c = bin(a, p); return [a, b, c, passe ? c + bin(b - a, p) : b * pick([0.5, 0.5, 0.52, 0.48])]; },
([a, b, c, d]) => b >= 2 * a && Number.isInteger(ar(d)) && Math.abs(c / a - d / b) >= 0.04 && Math.abs((d - c) / (b - a) - p) < 0.08 && d - c !== c && (passe || Math.abs(c / a - 0.5) > Math.abs(d / b - 0.5)));
const m = N - n, r = Math.round(K - k), f = k / n, F = K / N;
return exo({
title: 'Passer d\'une fréquence à une autre', skill: 'Raisonner sur les effectifs pour suivre une fréquence',
statement: passe ? `On note la fréquence observée de l'issue « ${quoi} » au fil de ${mot}. Elle vaut $${dec(f)}$ après $${n}$ essais, puis $${dec(F)}$ après $${N}$ essais.\n\nCombien de fois a-t-on obtenu cette issue entre ces deux moments ?${ENTIER}`
: `Après $${n}$ ${mot}, la fréquence de Pile est $${dec(f)}$. On continue jusqu'à $${N}$ lancers en tout.\n\nCombien de fois Pile doit-on obtenir dans les lancers suivants pour que la fréquence soit exactement $${dec(F)}$ à la fin ?${ENTIER}`, answer: String(r),
hint1: 'Une fréquence porte sur tous les essais depuis le début. Quels nombres peut-on soustraire ?', hint2: `Calcule le nombre de succès après $${n}$ essais, puis après $${N}$ essais.`,
solution: `Après $${n}$ essais, il y a $${dec(f)} \\times ${n} = ${k}$ succès. Après $${N}$ essais, il y en a $${dec(F)} \\times ${N} = ${Math.round(K)}$.\n\nEntre les deux, on compte $${Math.round(K)} - ${k} = ${r}$ succès, sur $${m}$ essais.\n\n${passe ? 'Les fréquences ne se soustraient pas : elles ne portent pas sur le même nombre d\'essais.' : `C'est ${2 * r === m ? 'exactement' : 2 * r > m ? 'un peu plus de' : 'un peu moins de'} la moitié de ces $${m}$ lancers. La fréquence revient vers $0{,}5$ sans que le hasard ait à compenser le début.`}`,
fautes: [{ a: dr(F * m), m: `Tu as appliqué la dernière fréquence aux $${m}$ nouveaux essais seulement. Elle porte sur les $${N}$ essais.` },
{ a: String(Math.round(K)), m: 'C\'est le nombre de succès depuis le début. Certains étaient déjà obtenus.' },
{ a: [dr(Math.abs(F - f) * N), dr(Math.abs(F - f) * m), dr(Math.abs(F - f))], m: 'Tu as soustrait deux fréquences. Elles ne portent pas sur le même nombre d\'essais : passe par les nombres de succès.' },
...(F === 0.5 ? [] : [{ a: dr(m / 2), m: 'C\'est la moitié des nouveaux essais. Tiens compte des succès déjà obtenus.' }])]
});
},
() => {
const [obj, d, l, x, y] = pick([['une pièce équilibrée', 2, rnd(3, 5), 'Pile', 'Face'], ['une pièce équilibrée', 2, rnd(3, 5), 'Face', 'Pile'], ['un dé équilibré à $4$ faces', 4, 2, 'le $1$', 'un autre nombre que $1$'], ['un dé équilibré', 6, 2, 'le $6$', 'un autre nombre que $6$'], ['un dé équilibré à $10$ faces', 10, 2, 'le $3$', 'un autre nombre que $3$']]);
const N = d ** (l + 1) * pick([10, 15, 20, 25, 30, 40, 50]), D = N / d ** l, pareil = rnd(0, 1) === 1, r = pareil ? D / d : D - D / d, seul = rnd(0, 1) === 1, mots = ['', '', 'deux', 'trois', 'quatre', 'cinq'][l];
const pr = pareil ? frac(1, d) : frac(d - 1, d);
return exo({
title: 'Après une série de résultats identiques', skill: 'Prévoir une simulation sans croire que le hasard compense',
statement: `Un programme simule $${nb(N)}$ séries de $${l + 1}$ lancers d${obj.startsWith('une') ? '\'une' : '\'un'}${obj.replace(/^une?/, '')}.\n\n${seul ? `On garde seulement les séries qui commencent par ${mots} fois ${x}. Parmi elles, combien se terminent, environ, par ${pareil ? `${x}, une fois de plus` : y} ?` : `Combien de séries, environ, commencent par ${mots} fois ${x}, puis se terminent par ${pareil ? `${x}, une fois de plus` : y} ?`}${ENTIER}`, answer: String(r),
hint1: 'Le début d\'une série change-t-il la probabilité du dernier lancer ?', hint2: `À chaque lancer, on garde environ une série sur $${d}$ si on veut ${x}. Applique cela lancer après lancer.`,
solution: `À chaque lancer, la probabilité d'obtenir ${x} est $${frac(1, d)}$. Environ $${nb(N)} \\times \\left(${frac(1, d)}\\right)^${l} = ${nb(D)}$ séries commencent donc par ${mots} fois ${x}.\n\nLes lancers sont indépendants : pour le dernier, la probabilité d'obtenir ${pareil ? x : y} est toujours $${pr}$. On attend environ $${nb(D)} \\times ${pr} = ${nb(r)}$ séries.${d === 2 ? '\n\nAprès une telle série, Pile et Face restent aussi probables l\'une que l\'autre.' : ''}`,
fautes: [{ a: String(D), m: `C'est le nombre de séries qui commencent par ${mots} fois ${x}. Il reste à regarder le dernier lancer.` },
{ a: String(N / d * (pareil ? 1 : d - 1)), m: 'Tu as compté toutes les séries d\'après leur dernier lancer. Tiens compte aussi de leur début.' },
...(d > 2 ? [{ a: String(D - r), m: 'C\'est le nombre de séries qui ont ce début, mais l\'autre fin. Relis ce qu\'on demande au dernier lancer.' }] : []),
{ a: '0', m: 'Même après plusieurs résultats identiques, le suivant peut encore être le même : le hasard n\'a pas de mémoire.' }]
});
},
() => {
const R = rnd(2, 7), n = pick([1000, 2000, 5000]), [V, k] = cherche(() => { const v = rnd(3, 13); return [v, bin(n, R / (R + v))]; }, ([v, c]) => v !== R && Math.abs(R * n / c - R - v) < 0.3 && Math.abs(c / n - R / (R + v)) < 0.02 && c * (R + v) !== R * n), t = R + V;
const [obj, a, b, tirer] = pick([['Une urne contient', 'boules rouges', 'boules vertes', 'une boule'], ['Un sac contient', 'jetons noirs', 'jetons blancs', 'un jeton'], ['Une boîte contient', 'cartes gagnantes', 'cartes perdantes', 'une carte']]), d3 = (x) => dec(Math.round(1000 * x) / 1000);
const f = `la fréquence est $${df(k, n)} = ${dec(k / n)}$`;
return exo({
title: 'Retrouver le contenu le plus plausible', skill: 'Relier une fréquence observée à une probabilité',
statement: `${obj} $${R}$ ${a} et des ${b}, dont on ignore le nombre. On tire $${nb(n)}$ fois ${tirer} au hasard, en ${tirer.startsWith('une') ? 'la' : 'le'} remettant à chaque fois. On obtient $${nb(k)}$ fois ${{ b: 'une boule rouge', j: 'un jeton noir', c: 'une carte gagnante' }[a[0]]}.\n\nQuel est le nombre de ${b} le plus plausible ?${ENTIER}`, answer: String(V),
hint1: 'De quelle probabilité la fréquence observée devrait-elle être proche ?', hint2: `S'il y a $T$ objets en tout, cette probabilité est $\\dfrac{${R}}{T}$. Cherche l'entier $T$ qui convient le mieux.`,
solution: `Le nombre de tirages est grand : ${f}, et elle devrait être proche de la probabilité.\n\nAvec $T$ ${{ b: 'boules', j: 'jetons', c: 'cartes' }[a[0]]} en tout, cette probabilité est $\\dfrac{${R}}{T}$. On compare :\n\n${[t - 1, t, t + 1].map((T) => `• $T = ${T}$ : $\\dfrac{${R}}{${T}} ${Number.isInteger(ar(1000 * R / T)) ? '=' : '\\approx'} ${d3(R / T)}$ ;`).join('\n').replace(/ ;$/, '.')}\n\nLa valeur la plus proche est obtenue pour $T = ${t}$. Le nombre de ${b} le plus plausible est $${t} - ${R} = ${V}$. Ce n'est pas une certitude.`,
fautes: [{ a: String(t), m: 'C\'est le nombre total d\'objets. On demande seulement une des deux sortes.' },
{ a: [dr(R * n / k), dr(R * (n - k) / k), dr(Math.round(100 * R * (n - k) / k) / 100)], m: 'Le raisonnement est bon, mais on cherche un nombre entier d\'objets.' },
{ a: [String(n - k), dr((n - k) / n)], m: 'Cela décrit les résultats des tirages, et non le contenu. Combien d\'objets donneraient une telle fréquence ?' },
{ a: String(Math.round(R * k / n)), m: 'Tu as multiplié le nombre connu par la fréquence. Ici, le nombre connu est une partie du total, pas le total.' }]
});
},
() => {
const c2 = (g) => { let u = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (g(a, b)) u++; return u; }, c21 = (g) => { let u = 0; for (let a = 1; a <= 6; a++) for (let b = a; b <= 6; b++) if (g(a, b)) u++; return u; };
const op = { '>=': (x, y) => x >= y, '<=': (x, y) => x <= y, '==': (x, y) => x === y }, z = rnd(0, 5), o = pick(['>=', '<=', '==']);
const s = o === '>=' ? rnd(8, 11) : o === '<=' ? rnd(3, 6) : rnd(3, 11), e = rnd(1, 4), v = rnd(2, 5);
const [test, g, autres] = z < 3 ? [`a + b ${o} ${s}`, (a, b) => op[o](a + b, s), [[`randint(2, 12) ${o} ${s}`, 'Avec `randint(2, 12)`, toutes les sommes auraient la même probabilité. Avec deux dés, $7$ sort plus souvent que $12$.', entre(2, 12).filter((x) => op[o](x, s)).length / 11],
[`2 * randint(1, 6) ${o} ${s}`, 'Ici, un seul dé est lancé, puis doublé : les deux dés donneraient toujours le même résultat.', entre(1, 6).filter((x) => op[o](2 * x, s)).length / 6]]]
: z === 3 ? [`abs(a - b) == ${e}`, (a, b) => Math.abs(a - b) === e, [[`randint(0, 5) == ${e}`, 'Avec `randint(0, 5)`, tous les écarts auraient la même probabilité. Un écart de $5$ est pourtant plus rare qu\'un écart de $1$.', 1 / 6]]]
: z === 4 ? [`max(a, b) == ${v}`, (a, b) => Math.max(a, b) === v, [[`randint(1, 6) == ${v}`, 'Tu ne regardes qu\'un dé. Compte tous les couples dont le plus grand nombre est celui qu\'on veut.', 1 / 6]]]
: [`a == ${v} or b == ${v}`, (a, b) => a === v || b === v, [['randint(1, 6) <= 2', 'Tu as additionné les deux probabilités : le cas où les deux dés donnent ce nombre est compté deux fois.', 1 / 3], [`randint(1, 6) == ${v}`, 'Tu ne regardes qu\'un dé. L\'autre peut aussi donner ce nombre.', 1 / 6]]];
const u = c2(g), q = G.gcd(u, 36), [N, D] = q > 1 && rnd(0, 2) ? [u / q, 36 / q] : [u, 36], w = c21(g), p = u / 36, k = (t) => `\`${t}\``;
const faux = [...autres, [`randint(1, 21) <= ${w}`, 'Les $21$ couples sans ordre ne sont pas équiprobables : $(2 ; 5)$ et $(5 ; 2)$ sont deux résultats différents, mais $(3 ; 3)$ est seul.', w / 21],
[`randint(1, 36) <= ${w}`, 'As-tu oublié des couples ? $(2 ; 5)$ et $(5 ; 2)$ sont deux cases différentes du tableau.', w / 36], [`randint(1, ${D}) < ${N}`, 'Avec le signe `<`, il manque une valeur favorable. Compte-les.', (N - 1) / D], [`randint(1, ${D}) <= ${N + 1}`, 'Reprends le tableau des $36$ couples : tu en as compté trop.', (N + 1) / D]].filter((t) => t[2] > 0 && Math.abs(t[2] - p) > 1e-9);
return qcm({
title: 'Remplacer deux dés par un seul tirage', skill: 'Reconnaître deux simulations de même probabilité',
statement: `Un jeu est simulé par ces lignes.${py(['a = randint(1, 6)', 'b = randint(1, 6)', `gagne = ${test}`])}On rappelle que \`randint(1, m)\` renvoie un entier au hasard de $1$ à $m$.${/abs/.test(test) ? ' `abs(a - b)` est l\'écart entre $a$ et $b$.' : /max/.test(test) ? ' `max(a, b)` est le plus grand des deux nombres.' : ''}\n\nPar quelle condition peut-on remplacer ces trois lignes, sans changer la probabilité de gagner ?`,
bon: k(`randint(1, ${D}) <= ${N}`), faux: [...faux.slice(0, 1), ...melange(faux.slice(1))].map(([t, m]) => [k(t), m]),
hint1: 'Combien de couples $(a ; b)$ sont possibles ? Ont-ils tous la même probabilité ?', hint2: 'Dans un tableau de $6$ lignes et $6$ colonnes, compte les cases gagnantes. Calcule ensuite la probabilité de chaque condition proposée.',
solution: `Il y a $6 \\times 6 = 36$ couples $(a ; b)$ équiprobables. Les couples gagnants sont au nombre de $${u}$ : la probabilité de gagner est $${frac(u, 36)}${q > 1 ? ` = ${frac(u / q, 36 / q)}` : ''}$.\n\nLa condition \`randint(1, ${D}) <= ${N}\` est vraie pour $${N}$ ${N > 1 ? 'entiers' : 'entier'} sur $${D}$ : c'est la même probabilité.`
});
},
() => {
const p = prenom(), [n, k, t, m] = cherche(() => { const a = 5 * rnd(4, 14), T0 = pick([50, 60, 70, 75, 80]), b = Math.round(a * (T0 - rnd(4, 16)) / 100); return [a, b, T0, (T0 * a - 100 * b) / (100 - T0)]; }, ([a, b, T0, v]) => Number.isInteger(v) && v >= 3 && v <= 25 && T0 * a / 100 - b > 0 && Number.isInteger(T0 * (a + v) / 100) && Math.abs(b / a - T0 / 100) > 0.03);
return exo({
title: 'Réussir à la suite pour remonter', skill: 'Mettre en équation une fréquence observée',
statement: `Au basket, ${p.nom} a réussi $${k}$ de ses $${n}$ premiers lancers francs. ${p.il[0].toUpperCase() + p.il.slice(1)} voudrait que sa fréquence de réussite atteigne $${dec(t / 100)}$.\n\nCombien de lancers doit-${p.il} réussir **à la suite**, au minimum, pour y arriver ?${ENTIER}`, answer: String(m),
hint1: 'Quand un lancer de plus est réussi, quels nombres changent dans la fréquence ?', hint2: `Après $x$ réussites de plus, la fréquence est $\\dfrac{${k} + x}{${n} + x}$.`,
solution: `Après $x$ réussites à la suite, il y a $${k} + x$ succès sur $${n} + x$ lancers. On cherche $x$ tel que $\\dfrac{${k} + x}{${n} + x} = ${dec(t / 100)}$.\n\nOn multiplie par $${n} + x$ :\n\n$$\\begin{aligned} ${k} + x &= ${dec(t / 100)}(${n} + x) \\\\ ${k} + x &= ${dec(t * n / 100)} + ${dec(t / 100)}x \\\\ ${dec(1 - t / 100)}x &= ${dec(t * n / 100 - k)} \\\\ x &= ${m} \\end{aligned}$$\n\nAvant, la fréquence est plus basse, car chaque réussite la fait monter. Il faut donc $${m}$ lancers réussis à la suite. On vérifie : $${frac(k + m, n + m)} = ${dec(t / 100)}$.`,
fautes: [{ a: [dr(t * n / 100 - k), String(Math.ceil(t * n / 100 - k))], m: `Tu as gardé $${n}$ lancers au total. Mais chaque nouveau lancer augmente aussi le nombre de lancers.` },
{ a: String(k + m), m: 'C\'est le nombre total de réussites à la fin. On demande le nombre de lancers en plus.' },
{ a: String(n + m), m: 'C\'est le nombre total de lancers à la fin. On demande le nombre de lancers en plus.' }]
});
},
() => {
const p = prenom(), pr = pick([0.4, 0.5, 0.5, 0.6]), N = pick([200, 500]), n = 20;
const [E, obs, haut] = cherche(() => { const e = Array(n + 1).fill(0); for (let i = 0; i < N; i++) e[bin(n, pr)]++; const u = rnd(0, 1) === 1, d = rnd(2, 5); return [e, Math.round(n * pr) + (u ? d : -d), u]; }, ([e, v, u]) => { const l = e.map((x, i) => (x ? i : -1)).filter((i) => i >= 0), t = l.filter((i) => (u ? i >= v : i <= v)).reduce((a, i) => a + e[i], 0); return t !== 2 * e[v] && l.length === l[l.length - 1] - l[0] + 1 && l.length <= 14 && e[v] > 0 && l[l.length - 1] - v > 0 && v - l[0] > 0; });
const I = E.map((x, i) => (x ? i : -1)).filter((i) => i >= 0), S = I.filter((i) => (haut ? i >= obs : i <= obs)).reduce((s, i) => s + E[i], 0), r = ar(100 * S / N), M = Math.max(...E), pas = Math.min(24, 320 / I.length);
const dessin = I.map((v, i) => rect(i * pas + 2, 130 - 115 * E[v] / M, pas - 4, 115 * E[v] / M, { fond: C.bleu, f: 0.45, c: C.bleu, w: 1 }) + T((i + 0.5) * pas, 125 - 115 * E[v] / M, E[v], { t: 12 }) + T((i + 0.5) * pas, 147, v, { t: 13, g: 700 })).join('') + L(0, 130, I.length * pas, 130, { w: 1.6 }) + T(I.length * pas / 2, 166, 'nombre de victoires sur 20 parties', { t: 13 });
const rare = r <= 5;
return exo({
title: 'Une observation face aux simulations', skill: 'Juger un résultat en le comparant à des simulations',
statement: `${PLUS}à un jeu, la notice annonce une probabilité de gagner de $${dec(pr)}$. On simule $${N}$ fois une série de $20$ parties avec ce modèle. Au-dessus de chaque barre est écrit le nombre de simulations.${fig(`Diagramme en barres. Nombre de victoires, puis nombre de simulations : ${I.map((v) => `${v} : ${E[v]}`).join(' ; ')}.`, dessin)}${p.nom} joue $20$ parties et en gagne $${obs}$. Dans quel pourcentage des simulations obtient-on **au ${haut ? 'moins' : 'plus'}** $${obs}$ victoires ? *Répondre en %.*`, answer: dr(r),
hint1: `Quelles barres correspondent à « au ${haut ? 'moins' : 'plus'} $${obs}$ victoires » ?`, hint2: `Additionne les effectifs des barres, de $${haut ? obs : I[0]}$ à $${haut ? I[I.length - 1] : obs}$, puis compare au nombre de simulations.`,
solution: `On additionne les barres de $${haut ? obs : I[0]}$ à $${haut ? I[I.length - 1] : obs}$ : $${I.filter((i) => (haut ? i >= obs : i <= obs)).map((i) => E[i]).join(' + ')} = ${S}$ simulations.\n\n$${frac(S, N)} = ${dec(S / N)}$ : cela arrive dans $${dec(r)}\\,\\%$ des simulations.\n\n${rare ? 'C\'est rare : on peut avoir un doute sur la notice. Mais ce n\'est pas une preuve, et il faudrait jouer beaucoup plus de parties.' : 'Ce n\'est pas exceptionnel : ce résultat ne remet pas en cause la notice.'}`,
fautes: [{ a: dr(100 * E[obs] / N), m: `Tu as lu une seule barre. « Au ${haut ? 'moins' : 'plus'} $${obs}$ » comprend aussi d'autres nombres de victoires.` },
{ a: dr(100 * (S - E[obs]) / N), m: `« Au ${haut ? 'moins' : 'plus'} $${obs}$ » comprend aussi la valeur $${obs}$ elle-même.` },
{ a: dr(100 * (N - S) / N), m: `Tu as pris les autres barres. Traduis « au ${haut ? 'moins' : 'plus'} » : faut-il gagner plus souvent, ou moins souvent, que $${obs}$ fois ?` },
{ a: dr(100 * (N - S + E[obs]) / N), m: `Relis « au ${haut ? 'moins' : 'plus'} » : de quel côté de $${obs}$ faut-il prendre les barres ?` },
{ a: String(S), m: 'C\'est un nombre de simulations. On demande un pourcentage de toutes les simulations.' },
{ a: dr(S / N), m: 'C\'est la fréquence écrite en décimal. La réponse est demandée en pourcentage.' }]
});
},
() => {
const [qui, fait, ceux] = pick([['élèves d\'un lycée', 'Avez-vous déjà triché à un contrôle ?', 'élèves qui ont déjà triché'], ['habitants d\'une ville', 'Avez-vous déjà voyagé sans ticket ?', 'habitants qui ont déjà voyagé sans ticket'], ['salariés d\'une entreprise', 'Avez-vous déjà inventé une excuse pour un retard ?', 'salariés qui ont déjà inventé une excuse']]);
const [obj, cas, sinon, a, b] = pick([['une pièce équilibrée', 'Si elle tombe sur Pile', 'Si elle tombe sur Face', 1, 2], ['une pièce équilibrée', 'Si elle tombe sur Pile', 'Si elle tombe sur Face', 1, 2], ['un dé équilibré', 'Si le dé donne $1$ ou $2$', 'Sinon', 1, 3]]);
const N = b * 100 * rnd(2, b === 2 ? 6 : 4), F = N * a / b, V = N - F, t = rnd(8, 62, [25, 33, 50]), oui = V * t / 100, k = F + oui;
return exo({
title: 'Un sondage qui garde le secret', skill: 'Estimer une proportion en tenant compte du hasard',
statement: `${PLUS}on pose cette question à $${nb(N)}$ ${qui} : « ${fait} » Pour que personne n'ait à avouer, chacun lance ${obj} sans montrer le résultat.\n\n• ${cas}, il répond « oui », quelle que soit la vérité.\n• ${sinon}, il répond la vérité.\n\nOn recueille $${nb(k)}$ « oui ». Estimer le pourcentage d'${ceux}. *Répondre en %.*`.replace('d\'salariés', 'de salariés'), answer: String(t),
hint1: 'Combien de personnes, environ, ont répondu « oui » à cause du hasard seulement ?', hint2: `Environ $${nb(F)}$ « oui » viennent du hasard. Les autres viennent des $${nb(V)}$ personnes qui ont dit la vérité.`,
solution: `La probabilité d'un « oui » imposé par le hasard est $${frac(a, b)}$. Cela fait environ $${nb(N)} \\times ${frac(a, b)} = ${nb(F)}$ « oui ».\n\nIl reste $${nb(k)} - ${nb(F)} = ${nb(oui)}$ « oui » sincères, parmi $${nb(N)} - ${nb(F)} = ${nb(V)}$ personnes qui ont dit la vérité : $${df(oui, V)} = ${dec(t / 100)}$.\n\nOn estime donc la proportion à environ $${t}\\,\\%$. Et pourtant, aucun « oui » n'accuse personne !`,
fautes: [{ a: [dr(100 * k / N), String(Math.round(100 * k / N))], m: 'Tu as compté tous les « oui ». Mais beaucoup sont imposés par le hasard, et ne disent rien de la vérité.' },
{ a: [dr(100 * oui / N), String(Math.round(100 * oui / N))], m: 'Tu as bien retiré les « oui » du hasard. Mais parmi combien de personnes les autres « oui » ont-ils été donnés ?' },
{ a: dr(oui), m: 'C\'est un nombre de personnes. On demande un pourcentage de celles qui ont dit la vérité.' },
{ a: [dr(100 * oui / k), String(Math.round(100 * oui / k))], m: 'Tu as comparé les « oui » sincères à tous les « oui ». Il faut les comparer à toutes les personnes qui ont dit la vérité.' }]
});
},
() => {
const [lieu, du, betes, marque, a, b] = pick([['dans un étang', 'de l\'étang', 'poissons', 'on les marque', 4, 12], ['dans un parc', 'du parc', 'escargots', 'on peint un point sur leur coquille', 4, 12], ['sur une île', 'de l\'île', 'tortues', 'on les marque', 3, 8], ['dans une forêt', 'de la forêt', 'mésanges', 'on les bague', 4, 12]]), f = 'tortues mésanges'.includes(betes), de = betes === 'escargots' ? 'd\'escargots' : `de ${betes}`;
const [M, n, m] = cherche(() => [10 * rnd(a, b), 10 * rnd(a, b), rnd(4, 30)], ([x, y, z]) => Number.isInteger(x * y / z) && z / y >= 0.08 && z / y <= 0.4 && z / y !== 0.1 && x * y / z >= x + y && x !== y), r = M * n / m;
return exo({
title: 'Compter des animaux sans les voir tous', skill: 'Estimer la taille d\'une population par une proportion',
statement: `${PLUS}on étudie les ${betes} ${lieu}. On attrape $${M}$ ${betes}, ${marque}, puis on les relâche. Quelques jours plus tard, on attrape au hasard $${n}$ ${betes} : $${m}$ portent la marque. Entre-temps, la population n'a pas changé.\n\nEstimer le nombre total ${de} ${du}.${ENTIER}`, answer: String(r),
hint1: `Quelle est la fréquence des ${betes} qui portent la marque dans la seconde capture ?`, hint2: `On suppose que cette fréquence, $${frac(m, n)}$, est proche de la proportion dans toute la population. Or on connaît le nombre d'animaux marqués : $${M}$.`,
solution: `Dans la seconde capture, la fréquence des ${betes} qui portent la marque est $${frac(m, n)}$.\n\nSoit $N$ le nombre total ${de}. La proportion de marques dans la population est $\\dfrac{${M}}{N}$. On estime qu'elle est proche de la fréquence observée : $\\dfrac{${M}}{N} = ${frac(m, n)}$.\n\nOn en déduit $N = \\dfrac{${M} \\times ${n}}{${m}} = ${nb(r)}$. Il y a environ $${nb(r)}$ ${betes}.`,
fautes: [{ a: [String(M + n), String(M + n - m)], m: `C'est le nombre d'animaux attrapés. On cherche tous ${f ? 'celles' : 'ceux'} qui vivent là, même jamais ${f ? 'attrapées' : 'attrapés'}.` },
{ a: [dr(M * m / n), String(Math.round(M * m / n))], m: 'Tu as pris une partie des animaux marqués : le total doit être plus grand que ce nombre d\'animaux marqués.' },
{ a: [dr(n * m / M), String(Math.round(n * m / M))], m: 'Vérifie l\'ordre de grandeur : il y a au moins autant d\'animaux que d\'animaux marqués.' }]
});
},
() => {
const [t, w, p] = pick([['Un fabricant affirme que $80\\,\\%$ de ses graines germent.', 'graines germées', 0.8], ['Un service de livraison affirme que $70\\,\\%$ de ses colis arrivent en un jour.', 'colis arrivés en un jour', 0.7], ['Un magasin affirme que $60\\,\\%$ de ses clients sont satisfaits.', 'clients satisfaits', 0.6], ['Une application affirme que $75\\,\\%$ de ses alertes sont utiles.', 'alertes utiles', 0.75]]);
const cible = rnd(0, 3), voulu = [cible === 0 || cible === 2, cible === 1 || cible === 2];
const tailles = [pick([50, 100, 200]), pick([400, 1000, 2000])];
if (rnd(0, 1)) tailles.reverse();
const [A, B] = tailles.map((n, i) => {
const e = Math.ceil(196 * Math.sqrt(p * (1 - p) / n)) / 100, lo = ar(p - e), hi = ar(p + e);
const k = cherche(() => Math.round(n * (p + pick([-1, -1, 1]) * rnd(5, 1000 * e + 60) / 1000)), (v) => { const d = Math.abs(v / n - p); return v < 0.97 * n && Number.isInteger(1000 * v / n) && Math.abs(d - e) >= Math.max(0.01, 0.15 * e) && (d > e) === voulu[i] && d < e + 0.06; });
return { n, lo, hi, k };
});
const noms = ['Le premier seulement', 'Le second seulement', 'Les deux', 'Aucun des deux'];
const M = ['Reprends chaque ligne séparément : calcule $f$, puis place-la par rapport aux deux bornes de sa ligne. Au moins une des deux est mal classée.', 'Reprends chaque ligne séparément : calcule $f$, puis place-la par rapport aux deux bornes de sa ligne. Au moins une des deux est mal classée.', 'Une fréquence différente de la valeur annoncée ne suffit pas pour douter : il faut qu\'elle sorte de l\'intervalle de sa ligne.', 'Calcule la fréquence de chaque contrôle avec sa propre taille, puis compare-la aux bornes de sa ligne.'];
const dit = ({ n, lo, hi, k }) => `la fréquence $${df(k, n)} = ${dec(k / n)}$ est ${k / n < lo ? 'plus petite que' : k / n > hi ? 'plus grande que' : 'entre'} $${dec(k / n < lo ? lo : k / n > hi ? hi : lo)}$${k / n >= lo && k / n <= hi ? ` et $${dec(hi)}$ : ce résultat est courant.` : ' : ce résultat est inhabituel.'}`;
return qcm({
title: 'Deux contrôles, deux verdicts ?', skill: 'Décider en comparant une fréquence à des simulations',
statement: `${PLUS}${bas1(t)} On fait deux contrôles au hasard. On a aussi simulé des milliers d'échantillons de chaque taille avec ce modèle : dans environ $95\\,\\%$ des cas, la fréquence tombe dans l'intervalle indiqué.${tableau([['Contrôle', 'Taille', 'Intervalle', w[0].toUpperCase() + w.slice(1)], ...[A, B].map(({ n, lo, hi, k }, i) => [['1er', '2e'][i], `$${nb(n)}$`, `$[${dec(lo)} ; ${dec(hi)}]$`, `$${nb(k)}$`])])}Quels contrôles donnent une bonne raison de douter de l'affirmation ?`,
bon: noms[cible], faux: [0, 1, 2, 3].filter((i) => i !== cible).map((i) => [noms[i], M[i]]),
hint1: 'Une raison de douter, c\'est un résultat que le modèle ne donne presque jamais.', hint2: `Pour le premier contrôle, calcule $${nb(A.k)} \\div ${nb(A.n)}$, puis compare aux bornes. Fais de même pour le second.`,
solution: `Premier contrôle : ${dit(A)}\n\nSecond contrôle : ${dit(B)}\n\n${['Seul le premier contrôle donne une bonne raison de douter.', 'Seul le second contrôle donne une bonne raison de douter.', 'Les deux contrôles donnent une bonne raison de douter.', 'Aucun des deux contrôles ne donne une bonne raison de douter. Cela ne prouve pas que l\'affirmation est exacte.'][cible]}\n\nL'intervalle est plus étroit pour le grand échantillon : la fréquence y fluctue moins.`
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2S3"] = "e264e4";
