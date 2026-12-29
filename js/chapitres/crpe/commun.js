// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/generators6e.js, js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
window.MathsGenerators.registerCollege({
_h3b_fautes(juste, liste) {
const val = (x) => { const [n, d] = String(x).replace(',', '.').split('/'); return d ? n / d : +n; }, vus = [val(juste)];
return liste.filter(([x]) => {
const v = val(x);
if (!(v >= 0) || !Number.isFinite(v) || Math.abs(v * 1e4 - Math.round(v * 1e4)) > 1e-6 && typeof x === 'number' || vus.some((y) => Math.abs(y - v) < 1e-6)) return false;
vus.push(v); return true;
}).map(([x, m]) => ({ a: typeof x === 'number' ? this.formatDecimal(x, { text: true }) : x, m }));
},
_h4_run(ch, tier, mastery) {
const t = this.resolveTier(tier);
const cfg = this['_h4_cfg' + ch]();
const fams = this['_h4_fams' + ch](t) || [];
const wBase = cfg.bw && cfg.bw[t - 1] !== undefined ? cfg.bw[t - 1] : 2;
let q = null;
for (let k = 0; k < 20 && !q; k++) {
const r = Math.random() * (fams.length + wBase);
if (r < wBase) {
q = this['_h4_base' + ch](t, mastery);
if (q && cfg.skip && cfg.skip.test(q.title || '')) q = null;
} else {
q = fams[Math.min(fams.length - 1, Math.floor(r - wBase))].call(this);
}
}
return this._h4_finish(ch, t, q, cfg);
},
_h4_finish(ch, t, q, cfg) {
if (!q) return q;
q.chapterId = ch;
q.tier = t;
if (!q.type) q.type = 'exact';
q.title = String(q.title || '').replace(/\s*\(\d+ème\)\s*$/, '').replace(/^Défi \d+ème\s*:\s*/, 'Défi : ');
q.statement = String(q.statement).replace(/(Résoudre)\s+dans\s+\$\\mathbb\{R\}\$\s+/g, '$1 ');
if (!q._v) {
for (const [re, p] of (cfg.patch || [])) {
if (!re.test(q.title)) continue;
if (p.h1) q.hint1 = typeof p.h1 === 'function' ? p.h1.call(this, q) : p.h1;
if (p.h2) q.hint2 = typeof p.h2 === 'function' ? p.h2.call(this, q) : p.h2;
if (p.pre) q.solution = `${p.pre}\n\n${q.solution}`;
if (p.post) q.solution = `${q.solution}\n\n${typeof p.post === 'function' ? p.post.call(this, q) : p.post}`;
break;
}
}
if (/^(60|100|1000|90|180|360|3600)$/.test(String(q.answer))) q._hintLeakOk = true;
if (!q.hint2 || q.hint2 === q.hint1) q.hint2 = cfg.h2 || 'Relis la propriété du cours correspondant à cette question, puis applique-la étape par étape.';
if ((ch === '4N2' || ch === '4D2') && q.acceptUnreduced !== false) q.acceptUnreduced = true;
if (ch === '4G2' && !/Thalès/.test(q.title) && /milieu|cercle|médiane|centre|inscrit/i.test(q.title)) {
const defi = q.title.startsWith('Défi : ');
const titre = defi ? q.title.slice(7) : q.title;
q.title = (defi ? 'Défi, pour aller plus loin : ' : 'Pour aller plus loin : ') + titre.charAt(0).toLowerCase() + titre.slice(1);
q.statement = '**Pour aller plus loin** (non exigible en 4e).\n' + q.statement;
}
return q;
},
_h4_Q(ch, t, o) {
return Object.assign({ chapterId: ch, tier: t, type: 'exact' }, o);
},
_h4_mcq(ch, t, o, good, bad) {
const options = this.shuffle([good, ...bad]);
return Object.assign({ chapterId: ch, tier: t, type: 'mcq', options, correctIndex: options.indexOf(good), answer: good }, o);
},
_h4_r(v) {
const s = this.formatDecimal(v);
return v < 0 ? `(${s})` : s;
},
_h4_fr(n, d, simp = true) {
if (simp) return this.formatFraction(n, d);
const neg = (n < 0) !== (d < 0) && n !== 0;
return `${neg ? '-' : ''}\\frac{${Math.abs(n)}}{${Math.abs(d)}}`;
},
_h3a_run(chap, tier, mastery, table) {
const t = this.resolveTier(tier);
const list = table[t] || table[1];
let total = 0;
for (const f of list) total += Array.isArray(f) ? f[0] : 1;
let r = Math.random() * total;
let name = Array.isArray(list[0]) ? list[0][1] : list[0];
for (const f of list) {
const w = Array.isArray(f) ? f[0] : 1;
if (r < w) { name = Array.isArray(f) ? f[1] : f; break; }
r -= w;
}
const q = name === 'L' ? this._h3a_legacy(chap, t, mastery) : this['_h3a_' + chap + '_' + name](t);
q.chapterId = chap;
q.tier = t;
if (!q.type) q.type = 'exact';
return q;
},
_h3a_legacy(chap, t, mastery) {
const q = this['_h3a_orig' + chap](t, mastery);
if (chap === 'N2bis' && q.type === 'mcq' && Array.isArray(q.options) && q.correctIndex !== undefined) {
q.type = 'exact';
q.answer = String(q.options[q.correctIndex]).replace(/\$|\s+/g, '');
q.answerType = 'factorisation';
delete q.options; delete q.choices; delete q.correctIndex; delete q.explanations;
}
if (q.type === 'mcq' && t >= 3 && Array.isArray(q.options) && q.correctIndex !== undefined) {
const num = this._h3a_numFromTex(q.options[q.correctIndex]);
if (num !== null) {
q.type = 'exact';
q.answer = num;
delete q.options; delete q.choices; delete q.correctIndex; delete q.explanations;
q.placeholder = /\//.test(num) ? 'Ex : 7/6' : 'Ex : 12';
}
}
q.hint2 = q.h2 || this._h3a_course(chap, `${q.title || ''} ${q.statement || ''}`);
delete q.h2;
return this._h3a_legacyFix(chap, t, q);
},
_h3a_numFromTex(s) {
const t = String(s).replace(/\$/g, '').replace(/\\[dt]?frac/g, '\\frac').replace(/\s+/g, '').replace(/\{,\}/g, '.');
let m = /^(-?)\\frac\{(\d+)\}\{(\d+)\}$/.exec(t);
if (m) return `${m[1]}${m[2]}/${m[3]}`;
m = /^-?\d+(\.\d+)?$/.exec(t);
if (m) return t;
return null;
},
_h3a_course(chap, txt) {
const R = {
N1: [
[/divis|inverse|÷|\\div/i, "Rappel : diviser par une fraction non nulle, c'est multiplier par son inverse : $\\dfrac{a}{b} \\div \\dfrac{c}{d} = \\dfrac{a}{b} \\times \\dfrac{d}{c}$."],
[/étages/i, "Rappel : une fraction « à étages » se calcule en simplifiant séparément le numérateur et le dénominateur, puis en multipliant le numérateur par l'inverse du dénominateur."],
[/priorit|parenth/i, "Rappel des priorités : d'abord les calculs entre parenthèses, puis les multiplications et divisions, enfin les additions et soustractions (de gauche à droite)."],
[/Multiplication|Produit|×|\\times/i, "Rappel : $\\dfrac{a}{b} \\times \\dfrac{c}{d} = \\dfrac{a \\times c}{b \\times d}$ ; simplifie avant de multiplier quand c'est possible."],
[/./, "Rappel : pour additionner ou soustraire deux fractions, on les écrit avec le même dénominateur, puis on additionne (ou soustrait) les numérateurs : $\\dfrac{a}{d} + \\dfrac{b}{d} = \\dfrac{a + b}{d}$."]
],
N2: [
[/(Défi|carrés).*\^2|Différence de deux carrés/i, "Rappel : un carré s'écrit comme un produit, $(a + b)^2 = (a + b)(a + b)$, que l'on développe par double distributivité. Un signe « $-$ » devant une parenthèse change tous les signes à l'intérieur."],
[/somme par une différence/i, "Rappel : $(a - b)(a + b) = a^2 - b^2$, car les deux termes croisés s'annulent."],
[/carré/i, "Rappel : un carré s'écrit comme un produit, $(a + b)^2 = (a + b)(a + b)$, que l'on développe par double distributivité."],
[/identit/i, "Rappel : $(a - b)(a + b) = a^2 - b^2$ ; un carré s'écrit comme un produit, $(a + b)^2 = (a + b)(a + b)$, que l'on développe par double distributivité."],
[/Double/i, "Rappel (double distributivité) : $(a + b)(c + d) = ac + ad + bc + bd$."],
[/valeur/i, "Rappel : pour calculer une expression pour une valeur de $x$, on remplace chaque $x$ par cette valeur (entre parenthèses si elle est négative) et on respecte les priorités."],
[/./, "Rappel : $k(a + b) = ka + kb$ ; un signe « $-$ » devant une parenthèse change le signe de chaque terme quand on la supprime."]
],
N2bis: [
[/commun issu|commun parenth/i, "Rappel : $k \\times a + k \\times b = k(a + b)$, même quand le facteur commun $k$ est une parenthèse, et $k^2 = k \\times k$. Écris le facteur commun une fois, puis ce qui reste de chaque terme entre crochets."],
[/carr/i, "Rappel : $a^2 - b^2 = (a - b)(a + b)$. Repère ce qui est élevé au carré : $a$ et $b$ peuvent être des nombres, des monômes ou des parenthèses."],
[/./, "Rappel : factoriser, c'est transformer une somme en produit : $ka + kb = k(a + b)$. Le facteur commun peut être un nombre, une lettre ou les deux."]
],
N3: [
[/scientifique|Brevet/i, "Rappel : la notation scientifique d'un nombre positif est $a \\times 10^n$ avec $1 \\leq a < 10$ et $n$ entier relatif."],
[/préfixe/i, "Rappel des préfixes : giga $= 10^9$, méga $= 10^6$, kilo $= 10^3$, milli $= 10^{-3}$, micro $= 10^{-6}$, nano $= 10^{-9}$."],
[/./, "Rappel : $a^n$ est le produit de $n$ facteurs égaux à $a$, et $a^{-n} = \\dfrac{1}{a^n}$ (pour $a \\neq 0$). Écris les facteurs et compte-les : un produit les met bout à bout, un quotient en simplifie."]
],
N4: [
[/produit nul|factoris/i, "Rappel : un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul : $A \\times B = 0 \\iff A = 0$ ou $B = 0$."],
[/x\^2|carré/i, "Rappel : si $a > 0$, l'équation $x^2 = a$ a deux solutions $\\sqrt{a}$ et $-\\sqrt{a}$ ; si $a = 0$, une seule solution $0$ ; si $a < 0$, aucune solution."],
[/./, "Rappel : on ne change pas les solutions d'une équation en ajoutant (ou soustrayant) un même nombre aux deux membres, ni en les multipliant (ou divisant) par un même nombre non nul."]
],
N5: [
[/irréductible/i, "Un facteur premier présent en haut et en bas se simplifie : on divise les deux nombres par lui. Compte les répétitions : $2^3$, c'est trois facteurs $2$."],
[/dalle/i, "Divise chaque dimension par le côté d'une dalle. Multiplie ensuite le nombre de rangées par le nombre de dalles d'une rangée."],
[/premier|composé/i, "Rappel : un nombre premier est un entier qui a exactement deux diviseurs : 1 et lui-même (1 n'est donc pas premier)."],
[/divisible|critère/i, "Rappel des critères : divisible par 2 si le chiffre des unités est pair ; par 5 s'il finit par 0 ou 5 ; par 10 s'il finit par 0 ; par 3 (ou 9) si la somme des chiffres est divisible par 3 (ou 9) ; par 4 si ses deux derniers chiffres forment un multiple de 4."],
[/décomposition|irréductible/i, "Rappel : tout entier supérieur ou égal à 2 se décompose de façon unique en produit de facteurs premiers ; pour rendre une fraction irréductible, on supprime les facteurs premiers communs."],
[/./, "Rappel : pour répartir sans reste deux quantités en groupes identiques, le nombre de groupes doit être un diviseur commun des deux quantités ; le plus grand possible est leur plus grand diviseur commun."]
],
Org1: [
[/antécédent/i, "Rappel : un antécédent de $b$ par $f$ est un nombre $x$ tel que $f(x) = b$. Graphiquement, on part de $b$ sur l'axe des ordonnées."],
[/intersection/i, "Rappel : les abscisses des points d'intersection des courbes de $f$ et $g$ sont les solutions de l'équation $f(x) = g(x)$."],
[/nombre manquant/i, "Rappel : dire que $f(x_0) = y_0$, c'est dire qu'en remplaçant $x$ par $x_0$ dans la formule, on obtient $y_0$."],
[/./, "Rappel : l'image de $x$ par $f$ est le nombre $f(x)$ ; on l'obtient en remplaçant $x$ par sa valeur dans la formule (ou en lisant l'ordonnée du point d'abscisse $x$)."]
],
Org2: [
[/médiane/i, "Rappel : la médiane partage la série ordonnée en deux groupes de même effectif. Effectif $N$ impair : valeur de rang $\\dfrac{N + 1}{2}$ ; $N$ pair : moyenne des valeurs de rangs $\\dfrac{N}{2}$ et $\\dfrac{N}{2} + 1$."],
[/étendue/i, "Rappel : étendue = plus grande valeur $-$ plus petite valeur."],
[/./, "Rappel : moyenne pondérée $= \\dfrac{\\text{somme des produits valeur} \\times \\text{coefficient}}{\\text{somme des coefficients}}$."]
],
Org3: [
[/coefficient|variation/i, "Rappel : pour $f(x) = ax + b$, le coefficient directeur est $a = \\dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$ ; si $a > 0$ la droite « monte », si $a < 0$ elle « descend »."],
[/ordonnée/i, "Rappel : l'ordonnée à l'origine $b$ est l'ordonnée du point d'intersection de la droite avec l'axe des ordonnées : $b = f(0)$."],
[/./, "Rappel : une fonction linéaire s'écrit $f(x) = ax$ (situation de proportionnalité) ; une fonction affine s'écrit $f(x) = ax + b$."]
],
Org4: [
[/remise/i, "Rappel : on range les issues dans un tableau à double entrée (diagonale barrée si le tirage est sans remise) ; les cases étant équiprobables, $P = \\dfrac{\\text{nombre de cases favorables}}{\\text{nombre total de cases}}$."],
[/contraire/i, "Rappel : $P(\\overline{A}) = 1 - P(A)$."],
[/./, "Rappel : dans une situation d'équiprobabilité, $P(A) = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre total d'issues}}$."]
],
Algo: [
[/tant que|while/i, "Rappel : une boucle « tant que » répète son bloc tant que la condition est vraie ; la condition est testée avant chaque passage."],
[/si |condition/i, "Rappel : dans « si … alors … sinon … », on teste la condition avec la valeur actuelle de la variable, puis on n'exécute qu'une seule des deux branches."],
[/inverse|départ/i, "Rappel : pour remonter un programme de calcul, on part du résultat et on applique les opérations inverses dans l'ordre inverse (ou on résout une équation)."],
[/./, "Rappel : une variable ne contient qu'une valeur à la fois ; chaque instruction « mettre » remplace l'ancienne valeur. Exécute le script ligne par ligne en notant les valeurs dans un tableau."]
]
};
const list = R[chap] || [[/./, '']];
for (const [re, txt2] of list) if (re.test(txt)) return txt2;
return list[list.length - 1][1];
},
_h3a_mcq(q, correct, wrongs, max = 4) {
const seen = new Set([String(correct).replace(/\s+/g, '')]);
const opts = [correct];
for (const w of wrongs) {
const k = String(w).replace(/\s+/g, '');
if (!seen.has(k) && opts.length < max) { seen.add(k); opts.push(w); }
}
const sh = this.shuffle(opts);
q.type = 'mcq';
q.options = sh;
q.correctIndex = sh.indexOf(correct);
q.answer = correct;
return q;
},
_h3a_p(n) {
const s = this.formatDecimal(n);
return n < 0 ? `(${s})` : s;
},
_h3a_fr(n, d) {
const [a, b] = this.simplifyFraction(n, d);
if (b === 1) return `${a}`;
return `${a < 0 ? '-' : ''}\\dfrac{${Math.abs(a)}}{${b}}`;
},
_h3a_svgWrap(W, H, inner, maxW = 340) {
return `\n<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">` +
`<svg class="geo-svg-figure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="max-width:${Math.min(W, maxW)}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">` +
inner + `</svg></div>\n\n`;
},
_h3a_factors(n) {
const f = [];
let m = Math.abs(n);
for (let p = 2; p * p <= m; p++) while (m % p === 0) { f.push(p); m /= p; }
if (m > 1) f.push(m);
return f;
},
_h3a_legacyFix(chap, t, q) {
const title = q.title || '';
if (chap === 'N3' && /Préfixes/.test(title)) {
q.hint1 = "Demande-toi d'abord si ce préfixe désigne un multiple (plus grand que l'unité) ou une fraction de l'unité : l'exposant sera positif ou négatif.";
q.hint2 = "Rappel : les préfixes usuels vont de trois en trois puissances de 10 : kilo = mille, méga = million, giga = milliard ; milli = millième, micro = millionième, nano = milliardième.";
}
if (chap === 'N3' && /combinés|Puissance de puissance et quotient|Puissances imbriquées/.test(title)) {
q.hint1 = /imbriquées|Puissance de puissance/.test(title)
? "Procède par étapes : d'abord la puissance de puissance, ensuite le produit éventuel au numérateur, enfin le quotient. Attention aux exposants négatifs."
: "Compte les facteurs $10$ : un exposant négatif place les facteurs de l'autre côté de la fraction ($10^{-3} = \\dfrac{1}{10^{3}}$). Simplifie ensuite les facteurs communs au numérateur et au dénominateur.";
}
if (chap === 'N4') {
const H = [
[/\$x \+ a = b\$/, "Pour isoler $x$, soustrais aux deux membres le nombre qui est ajouté à $x$."],
[/\$x - a = b\$/, "Pour isoler $x$, ajoute aux deux membres le nombre qui est soustrait à $x$."],
[/\$a - x = b\$/, "Soustrais d'abord aux deux membres le nombre écrit devant $-x$ pour isoler $-x$, puis passe à l'opposé."],
[/\$ax \+ c = b\$/, "Isole d'abord le terme en $x$ en soustrayant le terme constant aux deux membres, puis divise par le coefficient de $x$."],
[/\$ax - c = b\$/, "Isole d'abord le terme en $x$ en ajoutant aux deux membres le nombre soustrait, puis divise par le coefficient de $x$."],
[/\$c - ax = b\$/, "Soustrais d'abord aux deux membres le nombre seul du membre de gauche, puis divise par le coefficient de $x$ (attention : il est négatif)."],
[/quotient/, "Isole d'abord le quotient en soustrayant le terme constant aux deux membres, puis multiplie les deux membres par le dénominateur."],
[/\(ax - b\)\(x \+ c\)/, "Écris les deux équations du premier degré obtenues en annulant chaque facteur, puis résous chacune d'elles."],
[/terme en \$x\$ négatif/, "Regroupe les termes en $x$ dans un membre et les nombres dans l'autre, en ajoutant ou soustrayant le même terme aux deux membres."]
];
for (const [re, h] of H) if (re.test(title)) { q.hint1 = h; break; }
}
if (chap === 'Org2') {
if (/Rétro-calcul/.test(title)) q.hint1 = "Calcule le total des coefficients (examen final compris), puis le total de points nécessaire pour atteindre la moyenne visée ; la note de l'examen doit combler la différence avec les points déjà obtenus.";
else if (/médiane \(effectif pair\)/.test(title)) q.hint1 = "L'effectif est pair : repère les deux valeurs situées au milieu de la série rangée, puis calcule leur moyenne.";
else if (/médiane \(effectif impair\)/.test(title)) q.hint1 = "L'effectif est impair : repère la valeur située exactement au milieu de la série rangée (autant de valeurs avant qu'après).";
}
if (chap === 'Org4') {
const H = [
[/SANS remise \(Même couleur\)/, "Imagine le tableau à double entrée des boules numérotées (1er tirage en ligne, 2e tirage en colonne) : une boule ne sort pas deux fois, donc la diagonale est barrée. Compte les cases « deux rouges » et les cases « deux vertes », puis divise par le nombre de cases non barrées."],
[/SANS remise \(Couleurs différentes\)/, "Imagine le tableau à double entrée des boules numérotées, diagonale barrée (une boule ne sort pas deux fois). Compte les cases « rouge puis verte » et les cases « verte puis rouge », puis divise par le nombre de cases non barrées."],
[/SANS remise/, "Imagine le tableau à double entrée des boules numérotées, diagonale barrée (une boule ne sort pas deux fois). Compte les cases « deux rouges », puis divise par le nombre de cases non barrées."],
[/deux couleurs différentes/, "Avec remise, toutes les cases du tableau à double entrée des billes numérotées sont possibles. Compte les cases « rouge puis verte » et les cases « verte puis rouge », puis divise par le nombre total de cases."],
[/avec remise/, "Avec remise, toutes les cases du tableau à double entrée des billes numérotées (une ligne et une colonne par bille) sont possibles. Compte les cases qui conviennent, puis divise par le nombre total de cases."],
[/contraire/, "Calcule d'abord la probabilité de l'événement « tirer une boule gagnante », puis déduis celle de son contraire."],
[/tirage dans une urne/, "Compte les boules de la couleur demandée, puis le nombre total de boules : chaque boule a la même chance d'être tirée."],
[/événement simple/, "Écris la liste des faces du dé qui réalisent l'événement (attention à « inférieur ou égal » / « strictement »), puis compare au nombre total de faces."],
[/Probabilit/, "Compte les issues favorables à l'événement, puis le nombre total d'issues possibles (toutes équiprobables), et forme le quotient avant de le simplifier."]
];
for (const [re, h] of H) if (re.test(title)) { q.hint1 = h; break; }
}
const MAP = {
N1: [
[/Addition de fractions \(même/, "Les deux fractions ont déjà le même dénominateur : garde-le et additionne seulement les numérateurs, puis simplifie si possible."],
[/Soustraction de fractions \(même/, "Les deux fractions ont déjà le même dénominateur : garde-le et soustrais seulement les numérateurs, puis simplifie si possible."],
[/Soustraction avec dénominateurs multiples/, "L'un des dénominateurs est un multiple de l'autre : transforme la fraction qui a le plus petit dénominateur pour obtenir le même dénominateur que l'autre."],
[/Addition avec dénominateurs multiples/, "L'un des dénominateurs est un multiple de l'autre : c'est lui le dénominateur commun. Transforme l'autre fraction, puis additionne les numérateurs."],
[/Division de fractions/, "Remplace la division par une multiplication par l'inverse de la seconde fraction, puis simplifie avant de multiplier."],
[/parenthèses prioritaires/, "Commence par le calcul entre parenthèses (mise au même dénominateur), puis effectue la multiplication et simplifie."],
[/Priorité de la multiplication/, "La multiplication est prioritaire : calcule d'abord le produit des deux dernières fractions, puis fais l'addition en mettant au même dénominateur."]
],
Org1: [
[/Calcul d'image par une fonction affine/, "Remplace $x$ par le nombre donné dans la formule, puis calcule en commençant par la multiplication."],
[/Image d'un nombre négatif/, "Le nombre de départ est négatif : écris-le entre parenthèses à la place de $x$ et applique la règle des signes pour le produit avant d'ajouter."],
[/Image par une fonction linéaire/, "Pour une fonction linéaire $g$, définie par $g(x) = ax$, l'image d'un nombre s'obtient en le multipliant par le coefficient $a$."],
[/nombre manquant/, "Remplace $x$ et $f(x)$ par les valeurs connues : tu obtiens une équation d'inconnue $b$, qu'il reste à résoudre."],
[/Point d'une représentation/, "L'abscisse du point est connue : remplace $x$ par cette valeur (entre parenthèses si elle est négative) et calcule le carré avant le produit."],
[/intersection/, "Au point d'intersection, les deux fonctions prennent la même valeur : écris l'équation $f(x) = g(x)$ et résous-la."]
],
Org3: [
[/Image par une fonction affine/, "Remplace $x$ par le nombre donné (entre parenthèses s'il est négatif) : effectue d'abord la multiplication, puis l'addition."],
[/Image par une fonction linéaire/, "Remplace $x$ par le nombre donné dans $f(x) = ax$ : il suffit de le multiplier par le coefficient."],
[/Antécédent par une fonction linéaire/, "Chercher un antécédent, c'est résoudre $f(x) = $ (valeur donnée) : ici, il suffit de diviser par le coefficient."],
[/Antécédent par une fonction affine/, "Résous l'équation $f(x) = $ (valeur donnée) : soustrais d'abord le terme constant aux deux membres, puis divise par le coefficient de $x$."],
[/Calcul du coefficient directeur/, "Utilise les coordonnées des deux points : différence des ordonnées divisée par la différence des abscisses, en gardant le même ordre."],
[/Déterminer l'ordonnée à l'origine/, "Le point donné appartient à la droite : remplace ses coordonnées dans $f(x) = ax + b$ (avec la valeur connue de $a$), puis isole $b$."]
],
Algo: [
[/Programme de calcul Scratch \(Cycle 4\)/, "Applique les instructions du script dans l'ordre au nombre choisi, en notant le résultat après chaque bloc."],
[/Boucle de répétition/, "Compte combien de fois le bloc « ajouter » est exécuté et ce qu'il ajoute à chaque passage, sans oublier la valeur de départ de la variable."],
[/Si \/ Alors \/ Sinon/, "Teste d'abord la condition avec la valeur de départ de la variable : une seule des deux branches est exécutée."],
[/avec relatifs/, "Applique les blocs dans l'ordre au nombre choisi : attention aux règles de signes lors de la soustraction et de la multiplication."],
[/Boucle et calcul de puissances/, "Note la valeur de $x$ après chaque passage dans la boucle : à chaque tour, elle est multipliée par le même nombre."],
[/Égalité de deux programmes/, "Écris l'expression obtenue par chaque programme à partir d'un nombre $x$, puis cherche $x$ pour que les deux expressions soient égales."]
],
N5: [
[/Fraction irréductible via décomposition/, "Décompose le numérateur et le dénominateur en produits de facteurs premiers, puis supprime les facteurs premiers communs."],
[/Pavage/, "Combien de dalles tiennent dans la longueur du rectangle ? Et dans la largeur ?"]
]
};
for (const [re, h] of (MAP[chap] || [])) if (re.test(title)) { q.hint1 = h; break; }
return q;
},
_h5_run(ch, tier, mastery) {
const t = this.resolveTier(tier);
const cfg = this['_h5_cfg' + ch]();
const fams = cfg.f[t] || [];
const wOld = (cfg.old && cfg.old[t - 1]) || 0;
let q = null;
const r = Math.random() * (fams.length + wOld);
if (r >= fams.length) {
for (let i = 0; i < 40 && !q; i++) {
const c = this['_h5_old' + ch](t, mastery);
if (!(cfg.ban && cfg.ban.test(String(c.title || '')))) q = this._h5_fixOld(c, cfg, t, ch);
}
}
if (!q) {
const fam = fams[Math.min(fams.length - 1, Math.floor(r))] || fams[0];
for (let i = 0; i < 25; i++) {
q = this['_h5_gen' + ch](t, fam);
if (!this._h5_hintBad(q.hint1, q) && !this._h5_hintBad(q.hint2, q) && q.hint1 !== q.hint2) break;
}
const h2Txt = String(q.hint2 || '');
const ownH2 = /^\*\*[^*]+\*\*\s*:/.test(h2Txt) && !/\bici\b/i.test(h2Txt) ? this._h5_h2spec(q, ch) : null;
const ownOk = ownH2 && !this._h5_hintBad(ownH2, q) ? ownH2 : null;
if (ownOk || this._h5_h2Bare(q)) {
const spec = ownOk || this._h5_stepHint(q) || this._h5_firstStep(q);
if (spec && spec !== q.hint1) {
if (!/Rappel de cours/.test(String(q.solution || ''))) q.solution = `${q.solution}\n\n**Rappel de cours :** ${q.hint2}`;
q.hint2 = spec;
}
}
}
q.chapterId = ch;
q.tier = t;
if (q.type !== 'mcq' && [10, 12, 24, 60, 90, 100, 180, 360, 1000].includes(+String(q.answer).replace(',', '.'))) q._hintLeakOk = true;
if (!/irréductible/i.test(String(q.statement || ''))) q.acceptUnreduced = true;
return q;
},
_h5_fixOld(q, cfg, t, ch) {
const title = String(q.title || '');
const look = (arr) => { for (const [re, txt] of (arr || [])) if (re.test(title)) return typeof txt === 'function' ? txt(q) : txt; return null; };
const h1 = look(cfg.h1), h2 = look(cfg.h2) || (cfg.h2def ? cfg.h2def[t - 1] : null);
if (h1 && ((cfg.force1 && cfg.force1.test(title)) || this._h5_hintBad(q.hint1, q))) q.hint1 = h1;
if (h2 && (cfg.forceH2 || !q.hint2 || q.hint2 === q.hint1 || this._h5_hintBad(q.hint2, q))) {
const spec = this._h5_h2spec(q, ch) || this._h5_stepHint(q);
q.hint2 = spec && spec !== q.hint1 && !this._h5_hintBad(spec, q) ? spec : h2;
}
if (h2 && !/Propriété|Règle|Rappel/.test(String(q.solution || ''))) q.solution = `${q.solution}\n\n**Rappel de cours :** ${h2}`;
return q;
},
_h5_h2Bare(q) {
const h2 = String(q.hint2 || '');
if (!/^\*\*[^*]+\*\*\s*:/.test(h2) || /\bici\b/i.test(h2)) return false;
const st = new Set(this._h5_nums(q.statement));
return !this._h5_nums(h2).some(n => st.has(n) && !['1', '2', '3', '4', '10', '100', '180', '360'].includes(n));
},
_h5_firstStep(q) {
const sol = String(q.solution || '').replace(/\n\n\*\*Rappel de cours[\s\S]*$/, '');
const lines = sol.split('\n').map(l => l.trim()).filter(l => l && !/Conclusion|^\(|^On suppose\b/.test(l));
if (lines.length < 2) return null;
const s = lines[0].replace(/^\*\*Étape 1\*\*\s*:\s*/, '').replace(/^1\.\s*/, '');
if (/:$/.test(s) || /^[-•|]/.test(s)) return null;
const h = `Commence ainsi : ${s}`;
if (this._h5_hintBad(h, q)) return null;
if (q.type === 'mcq' && q.options) {
const words = x => String(x).toLowerCase().replace(/[$*]/g, ' ').split(/[^a-zà-ÿ0-9]+/).filter(w => w.length >= 4);
const good = words(q.options[q.correctIndex]), inH = new Set(words(h));
if (good.length && good.filter(w => inH.has(w)).length >= 0.6 * good.length) return null;
}
return h;
},
_h5_stepHint(q) {
const sol = String(q.solution || '').replace(/\n\n\*\*Rappel de cours[\s\S]*$/, '');
const maths = [...sol.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$\n]+)\$/g)].map(m => m[1] || m[2]);
const flat = s => String(s).replace(/\s/g, '');
const stFlat = flat(q.statement);
for (let i = 0; i < maths.length; i++) {
const m = maths[i].trim();
if (/\\implies|\\Rightarrow|\\quad|\\text\{ et/.test(m)) continue;
let parts = m.replace(/(^|[^<>\\])=(?!=)/g, '$1\u0001').split('\u0001').map(s => s.trim()).filter(Boolean);
parts = parts.filter((p, j) => j === 0 || p !== parts[j - 1]);
if (parts.length < 4) continue;
parts.splice(-2);
while (parts.length >= 2) {
const h = `Pose le calcul : $${parts.join(' = ')}$. Il te reste à le terminer.`;
if (!stFlat.includes(flat(parts[parts.length - 1])) && !this._h5_hintBad(h, q)) return h;
parts.pop();
}
}
return null;
},
_h5_h2spec(q, ch) {
const title = String(q.title || '');
const st = String(q.statement || '').replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const sol = String(q.solution || '').replace(/\n\n\*\*Rappel de cours[\s\S]*$/, '');
const M = [...st.matchAll(/\$\$?([^$]+)\$\$?/g)].map(x => x[1].trim());
const m = re => st.match(re) || [];
const lens = [...st.matchAll(/= (\d+(?:\{,\}\d+)?)\\text\{ cm\}/g)].map(x => x[1]).sort((a, b) => parseFloat(a.replace('{,}', '.')) - parseFloat(b.replace('{,}', '.')));
const degs = [...st.matchAll(/= (\d+)\^\\circ/g)].map(x => x[1]);
const rows = [...st.matchAll(/^\|(?![:-])[^|]*\|\s*\$([^$]*)\$\s*\|\s*\$([^$]*)\$\s*\|/gm)].map(r => [r[1], r[2]]);
const pows = [...st.matchAll(/(\d+(?:\{,\}\d+)?)\^\{?(\d+)\}?/g)].filter(x => +x[2] >= 2 && +x[2] <= 5).map(x => `$${x[0]} = ${Array(+x[2]).fill(x[1]).join(' \\times ')}$`);
const OP = { somme: 'additionne', différence: 'soustrait', produit: 'multiplie', quotient: 'divise', division: 'divise' };
const T = this['_h5_spec' + ch] ? this['_h5_spec' + ch]({ title, st, sol, M, m, lens, degs, rows, pows, OP }) : [];
for (const [re, fn] of T) if (re.test(title)) return fn();
return null;
},
_h5_nums(s) {
const txt = String(s == null ? '' : s).replace(/<svg[\s\S]*?<\/svg>/g, m => ' ' + (m.match(/>([^<>]+)</g) || []).map(x => x.slice(1, -1)).join(' ') + ' ')
.replace(/<[^>]*>/g, ' ').replace(/\\(?:dfrac|tfrac|frac)\{([^{}]*)\}\{([^{}]*)\}/g, ' $1 / $2 ')
.replace(/\{,\}/g, ',').replace(/(\d)\s(?=\d{3}\b)/g, '$1').replace(/(\d)\\,(?=\d{3}\b)/g, '$1');
return [...txt.matchAll(/(?:^|[^\w,.])(\d+(?:,\d+)?)(?!\w)/g)].map(m => m[1].replace(/^0+(?=\d)/, ''));
},
_h5_hintLeaks(h, q) {
const E = typeof MathsAdaptiveEngine !== 'undefined' ? MathsAdaptiveEngine : null;
if (!E || typeof E.validateAnswer !== 'function' || q.type === 'mcq') return false;
const ans = String(q.answer == null ? '' : q.answer).replace(/\s/g, '');
const fr = ans.match(/^-?(\d+)\/(\d+)$/);
if (fr && String(q.statement || '').replace(/\s/g, '').includes(`\\frac{${fr[1]}}{${fr[2]}}`)) return false;
const tq = Object.assign({}, q, { acceptUnreduced: q.acceptUnreduced || !/irréductible/i.test(String(q.statement || '')) });
const conv = s => String(s).replace(/\\left|\\right/g, '').replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/\{,\}/g, ',').replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/\\,/g, '').replace(/\\text\{[^}]*\}/g, '').trim();
for (const m of String(h).matchAll(/\$\$?([^$]+)\$\$?/g)) {
for (const p of m[1].replace(/([<>\\])=/g, '$1\u0000').split('=').map(s => s.replace(/\u0000/g, '=')).slice(1)) {
const u = conv(p);
if (!u || /[a-zA-Z]/.test(u)) continue;
try { if (E.validateAnswer(u, tq)) return true; } catch (e) { }
}
}
return false;
},
_h5_hintBad(h, q) {
if (!h || !String(h).trim()) return true;
if (this._h5_hintLeaks(h, q)) return true;
const K = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '12', '24', '60', '90', '100', '180', '360', '1000', '3,14', '3600', '0,5', '1,5', '2,5'];
const st = new Set([...this._h5_nums(q.statement), ...this._h5_nums(q.title), ...(q.options || []).flatMap(o => this._h5_nums(o))]);
const num = x => parseFloat(String(x).replace(',', '.'));
const pool = [...st, ...K].map(num).filter(Number.isFinite).filter(x => x !== 0);
for (const x of [...pool]) for (const f of [10, 100, 1000, 0.1, 0.01, 0.001]) pool.push(Math.round(x * f * 1e6) / 1e6);
const eq = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
const deriv = v => pool.some(a => eq(a * a, v) || eq(a * a * a, v) || pool.some(b => eq(a + b, v) || eq(Math.abs(a - b), v) || eq(a * b, v) || eq(a / b, v)));
for (const n of this._h5_nums(h)) {
const v = num(n);
if (v === 0 || st.has(n) || pool.some(x => eq(x, v))) continue;
if (deriv(v)) { pool.push(v); continue; }
return true;
}
const a = String(q.type === 'mcq' && q.options ? q.options[q.correctIndex] : q.answer).replace(/\$/g, '').replace(/\s/g, '').replace('.', ',').replace(/^-/, '');
if (/^\d+(,\d+)?(\/\d+)?$/.test(a) && a.length >= 2 && !st.has(a.split('/')[0])) {
const plain = String(h).replace(/<[^>]*>/g, ' ').replace(/\\(?:dfrac|tfrac|frac)\{([^{}]*)\}\{([^{}]*)\}/g, ' $1 / $2 ').replace(/\{,\}/g, ',').replace(/(\d)\\,(?=\d{3}\b)/g, '$1');
if (new RegExp('(?:^|[^\\d,])' + a.replace('/', '\\s*/\\s*') + '(?![\\d]|,\\d)').test(plain)) return true;
}
return false;
},
_h5_q(o) {
return Object.assign({ type: 'exact' }, o, { answer: String(o.answer) });
},
_h5_mcq(o, correct, distractors, max = 4) {
const opts = [correct];
for (const d of distractors) {
if (opts.length >= max) break;
if (d !== undefined && d !== null && !opts.includes(d)) opts.push(d);
}
const sh = this.shuffle(opts);
return Object.assign({}, o, { type: 'mcq', options: sh, correctIndex: sh.indexOf(correct), answer: correct });
},
_h5_n(x) {
const v = +(+x).toFixed(6);
const neg = v < 0;
const [ip, dp] = String(Math.abs(v)).split('.');
return (neg ? '-' : '') + ip.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (dp ? `{,}${dp}` : '');
},
_h5_a(x) {
const v = +(+x).toFixed(6);
return String(Object.is(v, -0) ? 0 : v).replace('.', ',');
},
_h5_svg(w, h, inner, maxW = 340) {
return `<div class="geo-figure-wrapper" style="text-align:center; margin:0.85rem auto;"><svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:${maxW}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">${inner}</svg></div>\n`;
},
_h5_tx(x, y, s, o = {}) {
return `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${o.anchor || 'middle'}" font-family="system-ui, -apple-system, sans-serif" font-size="${o.size || 12}" font-weight="${o.weight || 600}" fill="${o.fill || 'var(--text-main, #0f172a)'}">${s}</text>`;
},
_h5_ln(x1, y1, x2, y2, o = {}) {
return `<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${o.stroke || 'var(--text-main, #334155)'}" stroke-width="${o.w || 1.6}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
}
});
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6r(x, d = 6) {
const p = Math.pow(10, d);
return Math.round(x * p) / p;
},
_6ans(x) {
const v = this._6r(x);
return String(v).replace('.', ',');
},
_6group(intStr, sep) {
return intStr.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
},
_6tex(x) {
const v = this._6r(x);
const neg = v < 0;
const [ip, dp] = String(Math.abs(v)).split('.');
const s = this._6group(ip, '\\,') + (dp ? `{,}${dp}` : '');
return (neg ? '-' : '') + s;
},
_6txt(x) {
const v = this._6r(x);
const neg = v < 0;
const [ip, dp] = String(Math.abs(v)).split('.');
const s = this._6group(ip, ' ') + (dp ? `,${dp}` : '');
return (neg ? '-' : '') + s;
},
_6mcq(q, correct, distractors, max = 4) {
const opts = [correct];
for (const d of distractors) {
if (opts.length >= max) break;
if (d === undefined || d === null) continue;
if (!opts.includes(d)) opts.push(d);
}
const shuffled = this.shuffle(opts);
q.type = 'mcq';
q.options = shuffled;
q.correctIndex = shuffled.indexOf(correct);
q.answer = correct;
return q;
},
_6svg(w, h, inner, maxW = 320) {
return `<div class="geo-figure-wrapper" style="text-align:center; margin:0.85rem auto;">` +
`<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:${maxW}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">` +
inner + `</svg></div>\n`;
},
_6svgText(x, y, txt, opts = {}) {
const size = opts.size || 12;
const anchor = opts.anchor || 'middle';
const fill = opts.fill || 'var(--text-main, #0f172a)';
const weight = opts.weight || '600';
return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="system-ui, -apple-system, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}">${txt}</text>`;
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6A_q(id, t, skill, o) {
const q = Object.assign({ chapterId: id, tier: t, skill }, o);
if (t === 4 && q.title && !/^Défi/.test(q.title)) q.title = `Défi : ${q.title}`;
return q;
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6D1de(unit) { return (/^[aeiouyàâéèêî]/i.test(unit) ? "d'" : 'de ') + unit; }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const REG = G._6X_reg = G._6X_reg || {};
const slot = (id, t) => {
REG[id] = REG[id] || {};
REG[id][t] = REG[id][t] || { fams: [], w: 3, drop: new Set() };
return REG[id][t];
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6X_add(id, t, fn) { slot(id, t).fams.push(fn); },
_6X_origWeight(id, t, w) { slot(id, t).w = w; }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const net = (x) => +Number(x).toFixed(8);
const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
const rep = (x) => String(net(x)).replace('.', ',');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const casEleve = (sujets) => {
const s = pick(sujets), regle = pick(s.regles), voir = s.affiche || ((v) => nb(v)), calcul = (d) => (s.texte ? s.montre(d) : `$${s.montre(d)}$`), p = [];
for (let k = 0; k < 20000 && p.length < 3; k++) {
const d = s.tirer(), v = [...s.regles.map((x) => x.f(d)), s.juste.f(d)];
if (v.some((x) => typeof x === 'number' && (!Number.isFinite(x) || Math.abs(x - +x.toFixed(4)) > 1e-9 || (!s.decimal && Math.abs(x - Math.round(x)) > 1e-9)))) continue;
if (new Set(v.map(voir)).size < v.length || (s.valide && !s.valide(d)) || p.some((q) => s.montre(q) === s.montre(d))) continue;
p.push(d);
}
if (p.length < 3) throw new Error('règle fausse : données introuvables');
const lignes = p.slice(0, 2).map((d) => `- ${calcul(d)} : il répond **$${voir(regle.f(d))}$**.`).join('\n');
return { s, regle, voir, p, lignes, calcul };
};
const analyser = (sujets) => {
const { s, regle, voir, p, lignes, calcul } = casEleve(sujets), autres = s.regles.filter((x) => x !== regle);
return qcm({
title: 'Trouver la règle fausse d\'un élève', skill: 'Analyser l\'erreur d\'un élève à partir de ses réponses',
statement: `${s.consigne} Voici deux réponses du même élève.\n\n${lignes}\n\n**Quelle règle fausse explique ses deux réponses ?**`,
options: [regle.t, ...autres.map((x) => x.t)],
explanations: ['', ...autres.map((x) => `Avec cette règle, l'élève aurait répondu $${voir(x.f(p[0]))}$, puis $${voir(x.f(p[1]))}$. Comparez avec ses réponses : $${voir(regle.f(p[0]))}$ et $${voir(regle.f(p[1]))}$.`)],
hint1: 'Cherchez d\'abord la réponse juste, puis essayez chaque règle sur le premier calcul.', hint2: s.piste,
solution: `**La règle de l'élève.** ${regle.t} Sur les deux calculs, elle donne bien $${voir(regle.f(p[0]))}$ puis $${voir(regle.f(p[1]))}$. Les autres règles donnent d'autres nombres.\n\n**Réponses justes.** ${p.slice(0, 2).map((d) => `${calcul(d)} : $${voir(s.juste.f(d))}$`).join(' ; ')}. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
});
};
const prevoir = (sujets) => {
const { s, regle, voir, p, lignes, calcul } = casEleve(sujets), v = regle.f(p[2]);
return exo({
title: 'Prévoir la réponse d\'un élève qui se trompe', skill: 'Reproduire une erreur d\'élève pour la comprendre',
statement: `${s.consigne} Un élève applique toujours la même règle, qui est fausse.\n\n${lignes}\n\n**Que répondra-t-il pour ${s.texte ? 'le cas suivant' : calcul(p[2])} ?**${s.texte ? `\n\n- ${calcul(p[2])}` : ''}${s.note ? `\n\n*${s.note}*` : ''}`,
answer: s.saisie ? s.saisie(v) : rep(v), placeholder: 'La réponse de l\'élève', ...(s.plus || {}),
hint1: 'Ne donnez pas la réponse juste : cherchez comment l\'élève a obtenu ses deux réponses.', hint2: s.piste,
solution: `**La règle de l'élève.** ${regle.t}\n\nPour ${s.texte ? 'le dernier cas' : calcul(p[2])}, elle donne $${voir(v)}$. La réponse juste est $${voir(s.juste.f(p[2]))}$. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
});
};
const juger = (b, tier) => {
const n = tier === 4 ? 5 : 4, k = rnd(1, n - 1), prop = (v) => ([t, p]) => ({ t, v, p });
return G._multiQuestion({
titre: b.titre, competence: 'Juger une affirmation et le justifier', sujet: b.sujet,
propositions: G.shuffle(b.vrais.slice()).slice(0, k).map(prop(true)).concat(G.shuffle(b.faux.slice()).slice(0, n - k).map(prop(false))),
indice: b.indice || 'Pour chaque affirmation, cherchez un contre-exemple. Un seul suffit pour montrer qu\'elle est fausse.', indice2: b.indice2
});
};
const ordonner = (o) => G._orderQuestion(Object.assign({ indice: 'Cherchez d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.' }, o));
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_crpeAnalyser(sujets) { return analyser(sujets); },
_crpePrevoir(sujets) { return prevoir(sujets); },
_crpeJuger(banque, tier) { return juger(banque, tier); },
_crpeOrdonner(o) { return ordonner(o); }
});
})();
(window.MathsCommuns = window.MathsCommuns || {})["crpe"] = "af9d8d";
