// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/generators6e.js, js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
window.MathsGenerators.registerCollege({
getPythagoreanTriple(allowDecimals = true) {
const primitiveTriples = [
[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]
];
const scales = allowDecimals
? [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]
: [1, 2, 3, 4, 5, 6, 8, 10];
const pool = [];
for (const base of primitiveTriples) {
for (const k of scales) {
const c = base[2] * k;
if (c > 60) continue;
if (!Number.isInteger(k) && c > 30) continue;
pool.push([base, k]);
}
}
const [base, k] = this.randChoice(pool);
const a = +(base[0] * k).toFixed(2);
const b = +(base[1] * k).toFixed(2);
const c = +(base[2] * k).toFixed(2);
return { a, b, c };
},
generateN3(tier = 1, mastery = 0) {
return this._h3a_run('N3', tier, mastery, {
1: [[2, 'L'], 'sci1', 'dec1', 'sign1'],
2: [[2, 'L'], 'sci2', 'pref2', 'rules2'],
3: ['L', 'ctx3', 'prod3', 'mixb3'],
4: ['L', 'comp4', 'eq4', 'data4']
});
},
generate4N1(tier = 1, mastery = 0) {
return this._h4_run('4N1', tier, mastery);
},
generate4N3(tier = 1, mastery = 0) {
return this._h4_run('4N3', tier, mastery);
},
generate4N4(tier = 1, mastery = 0) {
return this._h4_run('4N4', tier, mastery);
},
generate5N1(tier = 1, mastery = 0) {
return this._h5_run('5N1', tier, mastery);
},
generate5N2(tier = 1, mastery = 0) {
return this._h5_run('5N2', tier, mastery);
},
_h4_cfg4N1() {
const SIG = "**Règle des signes** : le produit (ou le quotient) de deux nombres de même signe est positif ; de deux nombres de signes contraires, il est négatif.";
const PRIO = "**Priorités opératoires** : parenthèses, puis puissances, puis multiplications et divisions (de gauche à droite), puis additions et soustractions.";
return {
bw: [3, 3, 3, 1],
h2: SIG,
patch: [
[/Produit de deux nombres|Quotient de deux nombres relatifs/, { h2: SIG, pre: '**Méthode.** On détermine le signe avec la règle des signes, puis on calcule le produit (ou le quotient) des distances à zéro.' }],
[/Carré d'un nombre négatif entre parenthèses/, { h1: 'Le carré d\'un nombre est le produit de ce nombre par lui-même : écris ce produit en gardant les parenthèses.', h2: '$(-a)^2 = (-a) \\times (-a)$ : produit de deux nombres négatifs, donc positif.' }],
[/Opposé d'un carré/, { h1: 'Sans parenthèses, l\'exposant ne porte que sur le nombre, pas sur le signe « $-$ ».', h2: 'Les puissances sont prioritaires : $-a^2 = -(a \\times a)$, alors que $(-a)^2 = (-a) \\times (-a)$.' }],
[/Facteur manquant/, { h1: 'Pour trouver un facteur manquant, on divise le produit par le facteur connu.', h2: `Si $a \\times x = b$ (avec $a \\neq 0$), alors $x = \\frac{b}{a}$. ${SIG}`, pre: '**Méthode.** On cherche le nombre qui, multiplié par le facteur connu, donne le produit : c\'est un quotient.' }],
[/Produit de trois nombres/, { h1: 'Avec trois facteurs : compte combien sont négatifs pour fixer le signe, puis multiplie les trois distances à zéro.', h2: 'Un produit de nombres relatifs non nuls est positif si le nombre de facteurs négatifs est pair, négatif s\'il est impair.' }],
[/Produit de quatre nombres/, { h1: 'Regroupe les facteurs deux par deux : chaque paire de facteurs négatifs donne un produit positif. Il ne reste qu\'à regarder s\'il reste un signe « $-$ » isolé.', h2: 'Un produit de nombres relatifs non nuls est positif si le nombre de facteurs négatifs est pair, négatif s\'il est impair.' }],
[/facteur nul/, { h2: 'Propriété : si l\'un des facteurs d\'un produit est nul, alors le produit est nul.' }],
[/Signe d'un produit/, { h1: 'Les facteurs sans signe « $-$ » n\'influencent pas le signe du produit : concentre-toi uniquement sur les facteurs précédés d\'un signe « $-$ ».', h2: 'Regroupe ces facteurs deux par deux et applique la règle des signes à chaque paire ; regarde ensuite s\'il reste un facteur seul à la fin.' }],
[/différence de deux produits/, { h1: 'Calcule séparément chacun des deux produits (attention aux signes), puis soustrais le second du premier.', h2: `Soustraire un nombre relatif, c'est ajouter son opposé : $a - (-b) = a + b$. ${PRIO}` }],
[/addition et produit/, { h1: 'Le produit est prioritaire sur l\'addition : calcule-le d\'abord, puis ajoute le premier nombre.', h2: `${PRIO} ${SIG}` }],
[/avec parenthèses/, { h1: 'Commence par la différence entre parenthèses, puis multiplie le résultat obtenu.', h2: `Soustraire un nombre, c'est ajouter son opposé. ${SIG}` }],
[/Somme de deux produits/, { h1: 'Calcule séparément les deux produits en appliquant la règle des signes, puis additionne les deux résultats.', h2: `Pour additionner deux nombres de signes contraires, on soustrait les distances à zéro et on garde le signe de celui qui a la plus grande distance à zéro. ${PRIO}` }],
[/Chaîne complexe/, { h1: 'Sépare l\'expression en deux blocs : la fraction d\'un côté, le produit de puissances de l\'autre. Pour chaque bloc, commence par le signe.', h2: `Puissances : $(-1)^n$ vaut $1$ si $n$ est pair et $-1$ si $n$ est impair. ${SIG}` }]
]
};
},
_h4_cfg4N3() {
const P10 = 'Pour $n$ entier positif : $10^n = 1\\underbrace{0\\dots0}_{n \\text{ zéros}}$ et $10^{-n} = \\frac{1}{10^n}$, dont l\'écriture décimale a son chiffre 1 au $n$-ième rang après la virgule.';
const R10 = 'Règles de calcul : $10^n \\times 10^m = 10^{n+m}$, $\\frac{10^n}{10^m} = 10^{n-m}$ et $(10^n)^m = 10^{n \\times m}$.';
const SCI = 'Écriture scientifique : $a \\times 10^k$ avec $1 \\le a < 10$ et $k$ entier relatif.';
return {
bw: [4, 2.5, 2, 1],
h2: R10,
patch: [
[/Écriture décimale d'une puissance/, { h1: 'Regarde le signe de l\'exposant : positif, on écrit des zéros après le 1 ; négatif, le 1 se place après la virgule.', h2: P10 , pre: '**Méthode.** Pour $n > 0$, $10^n$ s\'écrit avec un 1 suivi de $n$ zéros et $10^{-n} = \\frac{1}{10^n}$ a son chiffre 1 au $n$-ième rang après la virgule.' }],
[/Puissance d'un nombre entier/, { h1: 'L\'exposant indique combien de fois le nombre est écrit comme facteur : écris le produit puis calcule-le étape par étape.', h2: 'Pour $n$ entier positif, $a^n = a \\times a \\times \\dots \\times a$ ($n$ facteurs égaux à $a$).' , pre: '**Méthode.** On écrit la puissance comme un produit de facteurs égaux, puis on calcule de proche en proche.' }],
[/Nombre de zéros/, { h1: 'Écris quelques puissances de 10 simples ($10^1$, $10^2$…) et observe le lien entre l\'exposant et le nombre de zéros.', h2: P10 , pre: '**Méthode.** Pour $n$ entier positif, $10^n$ s\'écrit avec un 1 suivi de $n$ zéros.' }],
[/Exposant 0 ou 1/, { h1: 'Pense à la suite des puissances : chaque fois que l\'exposant diminue de 1, on divise par le nombre. Que se passe-t-il quand on descend jusqu\'aux petits exposants ?', h2: 'Une puissance d\'exposant $n$ est un produit de $n$ facteurs égaux. Avec un seul facteur, le nombre reste inchangé ; pour l\'exposant zéro, on prolonge la suite des puissances en divisant encore une fois par le nombre (la convention vaut pour tout nombre non nul).' }],
[/Puissance d'un nombre négatif/, { h1: 'Écris la puissance comme un produit de facteurs négatifs et compte-les pour trouver le signe.', h2: 'Un produit de facteurs négatifs est positif si leur nombre est pair, négatif s\'il est impair. Attention : $(-a)^n$ n\'est pas $-a^n$.' , pre: '**Méthode.** On écrit le produit des facteurs négatifs ; le signe dépend de la parité de l\'exposant.' }],
[/Regrouper des facteurs 2 et 5/, { h1: 'Écris chaque puissance sous forme développée, puis forme des paires $2 \\times 5$ : chaque paire vaut 10.', h2: 'Un produit de facteurs tous égaux à 10 s\'écrit comme une puissance de 10 : l\'exposant est le nombre de facteurs.' }],
[/Puissance d'une puissance de/, { h1: 'Écris la puissance extérieure comme un produit de puissances de 10 identiques.', h2: R10 }],
[/Calcul combiné de puissances/, { h1: 'Traite d\'abord le numérateur (produit de puissances de 10), puis la division.', h2: R10 }],
[/Produit de puissances de/, { h1: 'Même base 10 : seuls les exposants se combinent. Attention aux exposants négatifs.', h2: R10 }],
[/Quotient de puissances de/, { h1: 'Même base 10 : on soustrait l\'exposant du dénominateur à celui du numérateur, avec des parenthèses si l\'exposant est négatif.', h2: R10 }],
[/Écriture décimale à partir/, { h1: 'Multiplier par une puissance de 10 d\'exposant positif revient à décaler la virgule vers la droite (en ajoutant des zéros).', h2: P10 , pre: '**Méthode.** Multiplier par $10^n$ ($n > 0$) décale la virgule de $n$ rangs vers la droite.' }],
[/petit nombre décimal/, { h1: 'Repère le premier chiffre non nul : c\'est lui qui doit se retrouver seul avant la virgule. Compte de combien de rangs la virgule se déplace.', h2: `${SCI} Un nombre compris entre 0 et 1 a un exposant $k$ négatif.` , pre: '**Méthode.** On place la virgule après le premier chiffre non nul et on compte de combien de rangs elle s\'est déplacée vers la droite : l\'exposant est l\'opposé de ce nombre.' }],
[/grand nombre/, { h1: 'Place la virgule juste après le premier chiffre et compte de combien de rangs elle s\'est déplacée vers la gauche.', h2: `${SCI} Un nombre supérieur à 10 a un exposant $k$ positif.` , pre: '**Méthode.** On place la virgule après le premier chiffre et on compte de combien de rangs elle s\'est déplacée vers la gauche : c\'est l\'exposant.' }],
[/Grand quotient de puissances/, { h1: 'Regroupe les nombres décimaux d\'un côté et les puissances de 10 de l\'autre, puis normalise l\'écriture obtenue.', h2: `${R10} ${SCI}` }]
]
};
},
_h4_cfg4N4() {
const DEF = 'Définition : pour $a \\ge 0$, $\\sqrt{a}$ est le nombre positif dont le carré vaut $a$. Ainsi $(\\sqrt{a})^2 = a$ et, pour $b \\ge 0$, $\\sqrt{b^2} = b$.';
const CAR = 'Le carré d\'un nombre $a$ est $a^2 = a \\times a$ ; il est toujours positif ou nul.';
return {
bw: [3, 3, 2, 1],
h2: DEF,
patch: [
[/Carré d'un nombre entier/, { h1: 'Élever au carré, c\'est multiplier le nombre par lui-même.', h2: CAR , pre: '**Méthode.** Le carré d\'un nombre est le produit de ce nombre par lui-même.' }],
[/Carré d'une dizaine/, { h1: 'Écris le nombre comme un produit par 10, puis élève chaque facteur au carré.', h2: `${CAR} De plus $(a \\times b)^2 = a^2 \\times b^2$ et $10^2 = 100$.` , pre: '**Méthode.** $(a \\times 10)^2 = a^2 \\times 10^2 = a^2 \\times 100$.' }],
[/Carré d'un nombre négatif/, { h1: 'Écris le carré sous forme de produit de deux facteurs égaux, en gardant les parenthèses, puis applique la règle des signes.', h2: `${CAR} Le produit de deux nombres négatifs est positif.` , pre: '**Méthode.** $(-a)^2 = (-a) \\times (-a)$ : produit de deux nombres négatifs, donc positif.' }],
[/Carré d'un nombre décimal/, { h1: 'Multiplie comme des entiers, puis place la virgule : le résultat a deux fois plus de chiffres après la virgule que le nombre de départ.', h2: CAR , pre: '**Méthode.** On multiplie comme des entiers puis on place la virgule (deux fois plus de décimales).' }],
[/carré d'une racine carrée/, { h1: 'Relis la définition de la racine carrée : quel est le carré du nombre $\\sqrt{a}$ ?', h2: DEF , pre: '**Méthode.** Par définition, $\\sqrt{a}$ est le nombre positif dont le carré vaut $a$ : donc $(\\sqrt{a})^2 = a$.' }],
[/Racine carrée exacte/, { h1: 'Cherche parmi les carrés que tu connais celui qui est égal au nombre sous le radical.', h2: DEF , pre: '**Méthode.** On cherche le nombre positif dont le carré est égal au nombre sous le radical.' }],
[/centaine entière/, { h1: 'Le nombre sous la racine se termine par deux zéros : sa racine est un nombre terminé par un zéro. Utilise la table des carrés.', h2: `${DEF} Le carré d'un nombre terminé par un zéro se termine par deux zéros.` , pre: '**Méthode.** On cherche le nombre positif dont le carré est égal au nombre sous le radical (un multiple de 10).' }],
[/somme de carrés/, { h1: 'Calcule d\'abord l\'expression sous le radical (carrés puis somme), puis cherche sa racine carrée.', h2: `${DEF} Attention : $\\sqrt{a^2 + b^2} \\neq a + b$.` }],
[/Encadrement d'une racine/, { h1: 'Encadre le nombre sous le radical par deux carrés parfaits consécutifs.', h2: 'Pour des nombres positifs, $a^2 < N < b^2$ entraîne $a < \\sqrt{N} < b$.' }],
[/Somme et différence de racines/, { h1: 'Chaque radical contient un carré parfait : remplace chaque racine par sa valeur entière, puis calcule de gauche à droite.', h2: `${DEF} Attention : $\\sqrt{a} + \\sqrt{b} \\neq \\sqrt{a + b}$.` }],
[/différence de carrés/, { h1: 'Calcule les deux carrés, fais la différence sous le radical, puis cherche la racine carrée du résultat.', h2: `${DEF} Attention : $\\sqrt{a^2 - b^2} \\neq a - b$.` }],
[/Opérations combinées sous le radical/, { h2: `${DEF} Priorités : on calcule sous le radical avant d'extraire la racine, puis les produits avant les sommes.` }]
]
};
},
_h4_base4N1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['prod_two_neg', 'prod_neg_pos', 'quotient_rel', 'square_rel', 'missing_factor']);
if (subType === 'prod_two_neg') {
const a = this.randInt(2, 9);
const b = this.randInt(2, 9);
const ans = a * b;
return {
chapterId: '4N1',
tier: 1,
title: "Produit de deux nombres négatifs",
statement: `Calculer le produit suivant :\n$$P = (-${a}) \\times (-${b})$$`,
type: "exact",
answer: String(ans),
hint1: "Les deux facteurs sont de même signe : le produit est positif. Multiplie ensuite les distances à zéro.",
solution: `$$(-${a}) \\times (-${b}) = +(${a} \\times ${b}) = ${ans}$$`
};
} else if (subType === 'prod_neg_pos') {
const a = this.randInt(2, 9);
const b = this.randInt(2, 9);
const ans = -(a * b);
const firstNeg = Math.random() > 0.5;
const expr = firstNeg ? `(-${a}) \\times (+${b})` : `(+${b}) \\times (-${a})`;
return {
chapterId: '4N1',
tier: 1,
title: "Produit de deux nombres de signes contraires",
statement: `Calculer le produit suivant :\n$$P = ${expr}$$`,
type: "exact",
answer: String(ans),
hint1: "Règle des signes : le produit de deux nombres de signes différents est TOUJOURS négatif.",
solution: `$$${expr} = -(${a} \\times ${b}) = ${ans}$$`
};
} else if (subType === 'quotient_rel') {
const b = this.randInt(2, 8);
const q = this.randInt(2, 9);
const a = b * q;
const bothNeg = Math.random() > 0.5;
const num = -a;
const den = bothNeg ? -b : b;
const ans = bothNeg ? q : -q;
return {
chapterId: '4N1',
tier: 1,
title: "Quotient de deux nombres relatifs",
statement: `Calculer le quotient suivant :\n$$Q = \\frac{${num}}{${den}}$$`,
type: "exact",
answer: String(ans),
hint1: `Pour un quotient, le signe se détermine comme pour un produit : ${bothNeg ? 'les deux nombres sont de même signe, le quotient est positif' : 'les deux nombres sont de signes contraires, le quotient est négatif'}.`,
solution: `$$Q = \\frac{${num}}{${den}} = ${ans}$$`
};
} else if (subType === 'square_rel') {
const par = Math.random() > 0.5, forme = this.randInt(0, 3), fd = (x) => this.formatDecimal(x);
const a = forme === 0 && Math.random() < 0.4 ? this.randChoice([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 20, 30, 40, 50]) : this.randInt(3, 12);
const c = this.roundNum(a * a), k = this.randInt(2, 30, [a, 2 * a, c, 2 * c]), moins = !par || Math.random() < 0.5;
const base = par ? `(-${fd(a)})` : fd(a), signe = par ? '' : '-';
const ans = forme === 3 ? (par ? -a : a) : forme === 1 ? (moins ? k - c : k + c) : par ? c : -c;
const PORTE = par ? 'Les parenthèses sont là : le carré porte aussi sur le signe $-$. Écris le produit des deux facteurs égaux.' : 'Il n\'y a pas de parenthèses autour du nombre et de son signe : le carré ne porte que sur le nombre, et le signe $-$ reste devant.';
const DOUBLE = 'Tu as multiplié par $2$. Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même.';
const carre = par ? `(-${fd(a)}) \\times (-${fd(a)}) = ${fd(c)}` : `${fd(a)} \\times ${fd(a)} = ${fd(c)}`;
const q = [
() => ({ s: `Calculer la valeur exacte du nombre suivant :\n$$C = ${signe}${base}^2$$`, r: par ? `$$C = ${carre}$$` : `On calcule d'abord le carré : $${carre}$. Le signe $-$ reste devant :\n$$C = -${fd(c)}$$`, f: [{ a: -ans, m: PORTE }, { a: 2 * a, m: DOUBLE }, { a: -2 * a, m: DOUBLE }] }),
() => ({ s: `Calculer la valeur exacte du nombre suivant :\n$$C = ${k} ${moins ? '-' : '+'} ${base}^2$$`, r: `Le carré est prioritaire : $${carre}$.\n$$C = ${k} ${moins ? '-' : '+'} ${c} = ${ans}$$`,
f: [{ a: moins ? k + c : k - c, m: par ? 'Calcule d\'abord le carré tout seul, en écrivant ses deux facteurs : quel est son signe ? Fais ensuite l\'opération écrite devant.' : 'Le carré est soustrait : relis le signe écrit devant lui, puis termine le calcul.' },
{ a: (k + (par ? (moins ? a : -a) : -a)) ** 2, m: 'Le carré est prioritaire et ne porte que sur le dernier nombre. Calcule-le avant de faire l\'opération écrite devant.' },
{ a: c, m: 'C\'est la valeur du carré. Il reste à faire l\'opération avec le premier nombre.' }, { a: moins ? k - 2 * a : k + 2 * a, m: DOUBLE }] }),
() => ({ s: `Calculer la valeur de $${signe}x^2$ pour $x = ${par ? -a : a}$.`, r: par ? `On remplace $x$ par $-${a}$, avec des parenthèses :\n$$x^2 = ${carre}$$` : `On remplace $x$ par $${a}$ : $x^2 = ${carre}$.\nLe signe $-$ est devant le carré :\n$$-x^2 = -${c}$$`, f: [{ a: -ans, m: par ? 'On remplace $x$ par un nombre négatif : il faut des parenthèses. Écris alors le produit des deux facteurs égaux.' : PORTE }, { a: 2 * a, m: DOUBLE }, { a: -2 * a, m: DOUBLE }] }),
() => ({ s: par ? `Quel nombre **négatif** a pour carré $${c}$ ?` : `Trouver le nombre **positif** $x$ tel que $-x^2 = -${c}$.`, r: par ? `$${carre}$ : le nombre négatif dont le carré est $${c}$ est $-${a}$.` : `Si $-x^2 = -${c}$, alors $x^2 = ${c}$. Or $${carre}$, et $x$ est positif.\n**Conclusion :** $x = ${a}$.`,
f: [{ a: -ans, m: 'Relis la condition écrite en gras dans l\'énoncé : ta réponse la respecte-t-elle ?' }, { a: c / 2, m: 'Tu as pris la moitié. On cherche un nombre qui, multiplié par lui-même, donne ce carré.' }, { a: -c / 2, m: 'Tu as pris la moitié. On cherche un nombre qui, multiplié par lui-même, donne ce carré.' }] })
][forme]();
return this._h4_Q('4N1', 1, {
title: par ? "Carré d'un nombre négatif entre parenthèses" : "Opposé d'un carré sans parenthèses",
statement: q.s, answer: String(ans),
hint1: forme === 3 ? 'Récite les carrés que tu connais, puis pense au signe demandé.' : par ? 'Le carré d\'un nombre est le produit de ce nombre par lui-même : écris les deux facteurs, chacun entre parenthèses.' : 'Sur quoi porte le carré : sur le nombre seul, ou sur le nombre et son signe ?',
hint2: forme === 1 ? 'Un carré se calcule avant une addition ou une soustraction.' : par ? 'Le produit de deux nombres négatifs est positif.' : `$-a^2$ est l'opposé de $a^2$ : on calcule d'abord le carré, puis on écrit le signe $-$ devant.`,
solution: q.r, fautes: q.f.filter((x) => Math.abs(x.a - ans) > 1e-9 && x.a !== 0).map((x) => ({ a: this.roundNum(x.a), m: x.m })), _v: { k: '4N1.carre' }
});
} else {
const a = this.randInt(2, 9);
const xVal = this.randInt(-8, 8, [0]);
const b = -a * xVal;
return {
chapterId: '4N1',
tier: 1,
title: "Facteur manquant avec des relatifs",
statement: `Trouver le nombre relatif $x$ vérifiant l'égalité :\n$$(-${a}) \\times x = ${b}$$`,
type: "exact",
answer: String(xVal),
hint1: `Divise le résultat par $-${a}$ : $x = \\frac{${b}}{-${a}}$.`,
solution: `$$x = \\frac{${b}}{-${a}} = ${xVal}$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['prod_three', 'prod_four', 'prod_zero', 'sign_rule']);
if (subType === 'prod_three') {
const a = this.randInt(-5, -2);
const b = this.randInt(-4, -2);
const c = this.randChoice([this.randInt(-4, -2), this.randInt(2, 5)]);
const ans = a * b * c;
const negCount = (a < 0 ? 1 : 0) + (b < 0 ? 1 : 0) + (c < 0 ? 1 : 0);
return {
chapterId: '4N1',
tier: 2,
title: "Produit de trois nombres relatifs",
statement: `Calculer le produit suivant :\n$$P = (${a}) \\times (${b}) \\times (${c})$$`,
type: "exact",
answer: String(ans),
hint1: `Compte le nombre de facteurs négatifs ($${negCount}$). Comme ce nombre est ${negCount % 2 === 1 ? 'impair, le résultat est négatif' : 'pair, le résultat est positif'}.`,
solution: `1. Signe : il y a $${negCount}$ facteur${negCount > 1 ? 's' : ''} négatif${negCount > 1 ? 's' : ''} : ce nombre est ${negCount % 2 === 1 ? 'impair, donc le produit est négatif' : 'pair, donc le produit est positif'}.\n2. Distances à zéro : $${Math.abs(a)} \\times ${Math.abs(b)} \\times ${Math.abs(c)} = ${Math.abs(ans)}$.\n$$P = ${ans}$$`
};
} else if (subType === 'prod_four') {
let a, b, c, d;
do {
a = this.randChoice([-2, -3, 2, 3]);
b = this.randChoice([-2, -3, 2, 3]);
c = this.randChoice([-2, -3, 2, 3]);
d = this.randChoice([-2, -3, 2, 3]);
} while (a > 0 && b > 0 && c > 0 && d > 0);
const ans = a * b * c * d;
const negCount = (a < 0 ? 1 : 0) + (b < 0 ? 1 : 0) + (c < 0 ? 1 : 0) + (d < 0 ? 1 : 0);
return {
chapterId: '4N1',
tier: 2,
title: "Produit de quatre nombres relatifs",
statement: `Calculer le produit suivant :\n$$P = (${a}) \\times (${b}) \\times (${c}) \\times (${d})$$`,
type: "exact",
answer: String(ans),
hint1: `Il y a $${negCount}$ facteur${negCount > 1 ? 's' : ''} négatif${negCount > 1 ? 's' : ''}. Un nombre ${negCount % 2 === 0 ? 'pair de facteurs négatifs donne un signe +' : 'impair donne un signe -'}.`,
solution: `Il y a $${negCount}$ facteur${negCount > 1 ? 's' : ''} négatif${negCount > 1 ? 's' : ''} : ce nombre est ${negCount % 2 === 0 ? 'pair, donc le produit est positif' : 'impair, donc le produit est négatif'}.\nOn multiplie les distances à zéro :\n$$${Math.abs(a)} \\times ${Math.abs(b)} \\times ${Math.abs(c)} \\times ${Math.abs(d)} = ${Math.abs(ans)}$$\nDonc $P = ${ans}$.`
};
} else if (subType === 'prod_zero') {
const a = this.randInt(-9, -2);
const b = this.randInt(3, 8);
const c = this.randInt(-7, -3);
const e = this.randInt(-9, 9);
return {
chapterId: '4N1',
tier: 2,
title: "Produit comportant un facteur nul",
statement: `Calculer l'expression suivante :\n$$A = (${a}) \\times (${b}) \\times 0 \\times (${c})${e ? (e < 0 ? ` - ${-e}` : ` + ${e}`) : ''}$$`,
type: "exact",
answer: String(e),
hint1: "Regarde tous les facteurs du produit avant de commencer à calculer.",
solution: `Le produit comporte le facteur $0$ : il est égal à $0$.\n$$A = ${e ? (e < 0 ? `0 - ${-e} = ${e}` : `0 + ${e} = ${e}`) : '0'}$$`
};
} else {
const nbNeg = this.randInt(3, 26);
const nbPos = this.randInt(4, 18);
const isPair = nbNeg % 2 === 0;
const ans = isPair ? "positif" : "négatif";
const other = isPair ? "négatif" : "positif";
const opts = this.shuffle(["positif", "négatif", "nul", "on ne peut pas savoir"]);
return {
chapterId: '4N1',
tier: 2,
title: "Signe d'un produit de nombreux facteurs",
statement: `Un produit est composé de $${nbNeg}$ facteurs négatifs non nuls et de $${nbPos}$ facteurs positifs.\n**Quel est le signe du résultat ?**`,
type: "mcq",
options: opts,
answer: ans,
correctIndex: opts.indexOf(ans),
hint1: `Seul le nombre de facteurs négatifs compte ($${nbNeg}$). $${nbNeg}$ est-il pair ou impair ?`,
solution: `Il y a $${nbNeg}$ facteurs négatifs. Comme $${nbNeg}$ est un nombre **${isPair ? 'pair' : 'impair'}**, le résultat est **${ans}**.`
};
}
} else if (t === 3) {
const subType = this.randChoice(['prod_sub_prod', 'add_prod', 'par_mult', 'prod_add_prod']);
if (subType === 'prod_sub_prod') {
const a = this.randInt(-8, -2);
const b = this.randInt(3, 7);
const c = this.randInt(-6, -2);
const d = this.randInt(-5, -2);
const prod1 = a * b;
const prod2 = c * d;
const ans = prod1 - prod2;
return {
chapterId: '4N1',
tier: 3,
title: "Priorités opératoires : différence de deux produits",
statement: `Calculer l'expression numérique suivante :\n$$E = (${a}) \\times ${b} - (${c}) \\times (${d})$$`,
type: "exact",
answer: String(ans),
hint1: "La multiplication est prioritaire sur la soustraction. Calcule d'abord les deux produits séparément.",
solution: `1. Premier produit : $(${a}) \\times ${b} = ${prod1}$.\n2. Deuxième produit : $(${c}) \\times (${d}) = ${prod2}$.\n3. Différence finale :\n$$E = ${prod1} - (${prod2}) = ${ans}$$`
};
} else if (subType === 'add_prod') {
let a, b, c;
do {
a = this.randInt(-15, 15, [0]);
b = this.randInt(-6, 6, [0, 1, -1]);
c = this.randInt(-5, 5, [0, 1, -1]);
} while (a > 0 && b > 0 && c > 0);
const ans = a + b * c;
return {
chapterId: '4N1',
tier: 3,
title: "Priorités opératoires : addition et produit relatif",
statement: `Calculer l'expression numérique suivante :\n$$F = ${a} + (${b}) \\times (${c})$$`,
type: "exact",
answer: String(ans),
hint1: `La multiplication est prioritaire : calcule d'abord $(${b}) \\times (${c}) = ${b * c}$.`,
solution: `$$F = ${a} + (${b * c}) = ${ans}$$`
};
} else if (subType === 'par_mult') {
const a = this.randInt(-8, -1);
const b = this.randInt(2, 9);
const c = this.randInt(-5, -2);
const parVal = a - b;
const ans = parVal * c;
return {
chapterId: '4N1',
tier: 3,
title: "Priorités opératoires avec parenthèses",
statement: `Calculer l'expression numérique suivante :\n$$G = (${a} - ${b}) \\times (${c})$$`,
type: "exact",
answer: String(ans),
hint1: `Calcule d'abord l'opération entre parenthèses : $${a} - ${b} = ${parVal}$.`,
solution: `1. Parenthèse : $${a} - ${b} = ${parVal}$.\n2. Produit : $(${parVal}) \\times (${c}) = ${ans}$.`
};
} else {
const a = this.randInt(-6, -2);
const b = this.randInt(-5, -2);
const c = this.randInt(-4, -2);
const d = this.randInt(2, 6);
const ans = a * b + c * d;
return {
chapterId: '4N1',
tier: 3,
title: "Somme de deux produits signés",
statement: `Calculer l'expression numérique suivante :\n$$H = (${a}) \\times (${b}) + (${c}) \\times ${d}$$`,
type: "exact",
answer: String(ans),
hint1: `Calcule les deux produits : $(${a}) \\times (${b}) = ${a * b}$ et $(${c}) \\times ${d} = ${c * d}$.`,
solution: `$$H = (${a * b}) + (${c * d}) = ${ans}$$`
};
}
} else {
const rel = (v) => (v < 0 ? `(${v})` : `${v}`);
let q1, q2, p1, p2, p3, Q;
do {
Q = this.randInt(-9, 9, [0, 1, -1]);
q1 = this.randChoice([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
q2 = this.randChoice([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 10, 15]);
p1 = this.randChoice([-10, -9, -8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8, 9, 10]);
p2 = this.randChoice([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]);
p3 = (Q * q1 * q2) / (p1 * p2);
} while (!Number.isInteger(p3) || Math.abs(p3) < 2 || Math.abs(p3) > 15 || (p1 < 0) + (p2 < 0) + (p3 < 0) === 0);
const numVal = p1 * p2 * p3;
const denVal = q1 * q2;
const base = this.randChoice([-4, -3, -2, 2, 3]);
const n = base === -4 || base === 3 ? 2 : this.randChoice([2, 3]);
const m = this.randInt(2, 5);
const powerVal = Math.pow(base, n) * Math.pow(-1, m);
const op = this.randChoice(['+', '-']);
const ans = op === '+' ? Q + powerVal : Q - powerVal;
const numStr = `${rel(p1)} \\times ${rel(p2)} \\times ${rel(p3)}`;
const denStr = `${rel(q1)} \\times ${rel(q2)}`;
const powerPart = `${rel(base)}^${n} \\times (-1)^${m}`;
const textExpr = `\\frac{${numStr}}{${denStr}} ${op} ${powerPart}`;
return {
chapterId: '4N1',
tier: 4,
title: "Défi : Chaîne complexe de relatifs avec puissances et quotient",
statement: `Calculer la valeur exacte de l'expression suivante :\n$$A = ${textExpr}$$`,
type: "exact",
answer: String(ans),
hint1: `Calcule la fraction en conservant l'égalité complète : $\\frac{${numStr}}{${denStr}} = \\frac{${numVal}}{${denVal}} = ${Q}$. Puis calcule le terme avec puissances : $${powerPart} = ${powerVal}$.`,
solution: `$$A = ${textExpr} = \\frac{${numVal}}{${denVal}} ${op} ${rel(powerVal)} = ${Q} ${op} ${rel(powerVal)} = ${ans}$$`
}; }
},
_h4_fams4N1(t) {
const Q = o => this._h4_Q('4N1', t, o);
const r = v => this._h4_r(v);
const fd = v => this.formatDecimal(v);
const H2_SIGNES = "**Règle des signes** : le produit (ou le quotient) de deux nombres de même signe est positif ; de deux nombres de signes contraires, il est négatif. On calcule ensuite le produit (ou le quotient) des distances à zéro.";
const H2_PRIO = "**Priorités opératoires** : on effectue d'abord les calculs entre parenthèses (ou crochets), ensuite les puissances, puis les multiplications et divisions de gauche à droite, et enfin les additions et soustractions de gauche à droite.";
const T = {
1: [
() => {
const a = this.randChoice([0.5, 0.2, 0.25, 1.5, 2.5, 0.1]) * this.randChoice([1, -1]);
const mult = { 0.5: [2, 4, 6, 8, 10, 12], 0.2: [5, 10, 15, 20], 0.25: [4, 8, 12, 16], 1.5: [2, 4, 6, 8], 2.5: [2, 4, 6], 0.1: [3, 7, 20, 30] }[Math.abs(a)];
const b = this.randChoice(mult) * (a > 0 ? -1 : this.randChoice([1, -1]));
const p = this.roundNum(a * b);
const same = (a < 0) === (b < 0);
return Q({
title: 'Produit de deux décimaux relatifs',
statement: `Calculer le produit suivant :\n$$P = ${r(a)} \\times ${r(b)}$$`,
answer: String(p),
hint1: 'Détermine d\'abord le signe du résultat, puis multiplie les distances à zéro.',
hint2: H2_SIGNES,
solution: `**Étape 1 (signe).** Les deux facteurs sont ${same ? 'de même signe' : 'de signes contraires'}, donc le produit est ${same ? 'positif' : 'négatif'}.\n**Étape 2 (distance à zéro).** $${fd(Math.abs(a))} \\times ${fd(Math.abs(b))} = ${fd(Math.abs(p))}$.\n**Conclusion :** $$P = ${r(a)} \\times ${r(b)} = ${fd(p)}$$`,
_v: { k: '4N1.prodDec', a, b }
});
},
() => {
const sd = this.randChoice([1, -1]);
const sq = sd > 0 ? -1 : this.randChoice([1, -1]);
const d = this.randInt(2, 12) * sd;
const qv = this.randInt(2, 12) * sq;
const n = d * qv;
const same = (n < 0) === (d < 0);
return Q({
title: 'Quotient de deux relatifs (énoncé en mots)',
statement: `Calculer le quotient de $${fd(n)}$ par $${fd(d)}$.`,
answer: String(qv),
hint1: `« Le quotient de $a$ par $b$ » s'écrit $\\frac{a}{b}$ : le premier nombre cité est au numérateur.`,
hint2: H2_SIGNES,
solution: `**Étape 1 (écriture).** Le quotient de $${fd(n)}$ par $${fd(d)}$ est $\\frac{${fd(n)}}{${fd(d)}}$.\n**Étape 2 (signe).** Les deux nombres sont ${same ? 'de même signe : le quotient est positif' : 'de signes contraires : le quotient est négatif'}.\n**Étape 3 (distance à zéro).** $${Math.abs(n)} \\div ${Math.abs(d)} = ${Math.abs(qv)}$.\n**Conclusion :** $$\\frac{${fd(n)}}{${fd(d)}} = ${qv}$$`,
_v: { k: '4N1.quotMots', n, d }
});
}
],
2: [
() => {
let a, b, c;
do {
a = this.randInt(2, 9) * this.randChoice([1, -1]);
b = this.randInt(2, 9) * this.randChoice([1, -1]);
c = this.randChoice([2, 3, 4, 5, 6]) * this.randChoice([1, -1]);
} while ((a * b) % c !== 0 || Math.abs(a * b / c) < 2 || (a > 0 && b > 0 && c > 0));
const v = a * b / c;
const nNeg = (a < 0) + (b < 0) + (c < 0);
return Q({
title: 'Quotient d\'un produit de relatifs',
statement: `Calculer :\n$$Q = \\frac{${r(a)} \\times ${r(b)}}{${fd(c)}}$$`,
answer: String(v),
hint1: 'Calcule d\'abord le produit au numérateur, puis divise par le dénominateur (ou compte directement les signes « $-$ »).',
hint2: `${H2_SIGNES} Dans un produit ou un quotient de plusieurs nombres, le résultat est négatif si le nombre de signes « $-$ » est impair.`,
solution: `**Étape 1 (numérateur).** $${r(a)} \\times ${r(b)} = ${a * b}$.\n**Étape 2 (division).** $\\frac{${a * b}}{${fd(c)}} = ${v}$ (il y a ${nNeg} signe${nNeg > 1 ? 's' : ''} « $-$ », nombre ${nNeg % 2 ? 'impair : résultat négatif' : 'pair : résultat positif'}).\n**Conclusion :** $$Q = ${v}$$`,
_v: { k: '4N1.quotProd', a, b, c }
});
},
() => {
if (Math.random() < 0.6) {
const forme = this.randChoice(['facteur', 'facteur', 'somme', 'somme', 'oppose', 'decimal', 'inverse']);
const a = forme === 'decimal' ? this.randChoice([0.1, 0.2, 0.3, 0.4, 0.5, 20, 30]) : this.randChoice(forme === 'facteur' || forme === 'somme' ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 6, 10]);
const k = forme === 'facteur' ? this.randInt(-5, 5, [-1, 0, 1]) : forme === 'somme' ? this.randInt(1, 20) : 0, moins = forme === 'somme' && Math.random() < 0.5;
const c = this.roundNum(-(a ** 3)), cube = `(-${fd(a)})^3`, T = (x) => this.formatDecimal(x, { text: true });
const expr = forme === 'facteur' ? `${k} \\times ${cube}` : forme === 'somme' ? `${k} ${moins ? '-' : '+'} ${cube}` : forme === 'oppose' ? `-${cube}` : cube;
const v = forme === 'inverse' ? -a : forme === 'facteur' ? k * c : forme === 'somme' ? (moins ? k - c : k + c) : forme === 'oppose' ? -c : c;
const avec = (x) => (forme === 'facteur' ? k * x : forme === 'somme' ? (moins ? k - x : k + x) : forme === 'oppose' ? -x : x);
const SIGNE = forme === 'decimal' ? 'Vérifie le signe du cube : écris les trois facteurs égaux, puis compte ceux qui sont négatifs.' : 'Vérifie les signes en deux temps : d\'abord celui du cube, en écrivant ses trois facteurs, puis celui du calcul complet.';
return Q({
title: 'Cube d\'un nombre négatif',
statement: forme === 'inverse' ? `On cherche un nombre relatif dont le cube est égal à $${c}$.\n**Quel est ce nombre ?**` : `Calculer :\n$$C = ${expr}$$`,
answer: T(v),
hint1: forme === 'inverse' ? 'Un nombre et son cube ont-ils toujours le même signe ? Essaie avec un nombre positif, puis avec un nombre négatif.' : forme === 'decimal' ? 'Écris la puissance comme un produit de 3 facteurs égaux, puis compte les facteurs négatifs.' : 'La puissance est prioritaire : calcule d\'abord le cube, à part, puis termine le calcul.',
hint2: forme === 'inverse' ? 'Le cube d\'un nombre est le produit de trois facteurs égaux à ce nombre. Cherche d\'abord un entier positif dont le cube a la bonne distance à zéro.' : 'Un produit de facteurs négatifs est **positif** si le nombre de facteurs est **pair**, **négatif** s\'il est **impair**. Ici, le cube a trois facteurs égaux.',
solution: forme === 'inverse'
? `**Étape 1 (signe).** Le cube est négatif : le nombre cherché est négatif, car un produit de trois facteurs positifs est positif.\n**Étape 2.** $${a} \\times ${a} \\times ${a} = ${a ** 3}$, donc $(-${a})^3 = ${c}$.\n**Conclusion :** le nombre cherché est $-${a}$.`
: `**Étape 1 (cube).** $${cube} = (-${fd(a)}) \\times (-${fd(a)}) \\times (-${fd(a)}) = ${this.formatThousands(c).includes('.') ? fd(c) : this.formatThousands(c)}$ : trois facteurs négatifs, nombre impair, donc le cube est négatif.\n${forme === 'decimal' ? '' : `**Étape 2.** $${forme === 'facteur' ? `${k} \\times (${this.formatThousands(c)})` : forme === 'somme' ? `${k} ${moins ? '-' : '+'} (${this.formatThousands(c)})` : `-(${this.formatThousands(c)})`} = ${this.formatThousands(v)}$${forme === 'oppose' ? ' : c\'est l\'opposé du cube' : ''}.\n`}**Conclusion :** $$C = ${Number.isInteger(v) ? this.formatThousands(v) : fd(v)}$$`,
fautes: (forme === 'inverse' ? [
{ a: T(a), m: 'Calcule le cube de ta réponse : trois facteurs positifs donnent-ils un produit négatif ?' },
{ a: [T(c / 3)].filter(() => a % 3 === 0), m: 'Tu as divisé par $3$. On cherche un nombre écrit trois fois comme facteur, pas comme terme d\'une somme.' }
] : [
{ a: T(avec(-c)), m: SIGNE },
{ a: [T(avec(-3 * a)), T(avec(3 * a))], m: a === 3 ? 'Tu as pris $3 \\times 3$ à la place du cube : cela ne fait que deux facteurs. Le cube est un produit de trois facteurs égaux.' : 'Tu as remplacé le cube par une multiplication par $3$. Le cube est un produit de trois facteurs égaux.' },
{ a: [T(avec(a * a)), T(avec(-a * a))].filter(() => a !== 3), m: 'Compte les facteurs : avec deux facteurs égaux, on obtient le carré. Ici, l\'exposant est $3$.' },
...(forme === 'facteur' ? [{ a: [T((k * a) ** 3), T(-((k * a) ** 3))], m: `L'exposant porte seulement sur la parenthèse : le nombre $${k}$ n'est pas élevé au cube.` }] : []),
...(forme === 'somme' ? [{ a: T((moins ? k + a : k - a) ** 3), m: 'La puissance est prioritaire : on calcule le cube avant d\'ajouter ou de soustraire.' }] : []),
...(forme === 'decimal' ? [{ a: [10, 100, 0.1].flatMap((z) => [T(this.roundNum(c * z)), T(this.roundNum(-c * z))]), m: a < 1 ? 'Vérifie la place de la virgule : chacun des trois facteurs a un chiffre après la virgule.' : 'Compte les zéros : chacun des trois facteurs se termine par un zéro.' }] : [])
]).map((f) => ({ a: [].concat(f.a).filter((x) => x !== T(v)), m: f.m })).filter((f) => f.a.length),
_v: { k: '4N1.cube' }
});
}
const cube = Math.random() < 0.6;
const a = cube ? this.randChoice([2, 3, 4, 5, 6, 10]) : 1;
const n = cube ? 3 : this.randInt(5, 20);
const v = Math.pow(-a, n);
const expr = cube ? `(-${a})^3` : `(-1)^{${n}}`;
return Q({
title: cube ? 'Cube d\'un nombre négatif' : 'Puissance de $-1$',
statement: `Calculer :\n$$C = ${expr}$$`,
answer: String(v),
hint1: `Écris la puissance comme un produit de ${n} facteurs égaux, puis compte les facteurs négatifs.`,
hint2: 'Un produit de facteurs négatifs est **positif** si le nombre de facteurs est **pair**, **négatif** s\'il est **impair**.',
solution: cube
? `**Étape 1.** $(-${a})^3 = (-${a}) \\times (-${a}) \\times (-${a})$ : trois facteurs négatifs, nombre impair, donc le résultat est négatif.\n**Étape 2.** $${a} \\times ${a} \\times ${a} = ${a * a * a}$.\n**Conclusion :** $$C = ${v}$$`
: `$(-1)^{${n}}$ est le produit de $${n}$ facteurs égaux à $-1$. Comme $${n}$ est ${n % 2 ? 'impair' : 'pair'}, le résultat est ${n % 2 ? 'négatif' : 'positif'}.\n**Conclusion :** $$C = ${v}$$`,
_v: { k: '4N1.puis', a, n }
});
}
],
3: [
() => {
let a, b, c, d;
do {
a = this.randInt(-12, 12, [0]);
b = this.randInt(2, 9) * this.randChoice([1, -1]);
c = this.randInt(2, 9) * this.randChoice([1, -1]);
d = this.randInt(2, 6) * this.randChoice([1, -1]);
} while (c === d || (b * c) % d !== 0 || (a > 0 && b > 0 && c > 0 && d > 0));
const p = b * c, qd = p / d, v = a - qd;
return Q({
title: 'Enchaînement : soustraction, produit et quotient',
statement: `Calculer en respectant les priorités opératoires :\n$$E = ${fd(a)} - ${r(b)} \\times ${r(c)} \\div ${r(d)}$$`,
answer: String(v),
hint1: 'La soustraction attend : effectue d\'abord la multiplication puis la division, de gauche à droite.',
hint2: H2_PRIO,
solution: `**Étape 1 (produit).** $${r(b)} \\times ${r(c)} = ${p}$.\n**Étape 2 (quotient).** $${r(p)} \\div ${r(d)} = ${qd}$.\n**Étape 3 (soustraction).** $${fd(a)} - ${r(qd)} = ${v}$.\n**Conclusion :** $$E = ${v}$$`,
_v: { k: '4N1.chaine', a, b, c, d }
});
},
() => {
const T0 = this.randInt(-2, 9, [0]);
const b = this.randInt(1, 3);
const n = this.randInt(3, 6);
const v = T0 + n * -b;
const city = this.randChoice(['Briançon', 'Chamonix', 'Strasbourg', 'Besançon', 'Clermont-Ferrand']);
return Q({
title: 'Problème : baisse de température',
statement: `À ${city}, à 18 h, la température est de $${fd(T0)}$ °C. Elle baisse ensuite de $${b}$ °C par heure pendant $${n}$ heures.\n**Quelle est la température (en °C) au bout de ces ${n} heures ?**`,
answer: String(v),
hint1: `Une baisse de ${b} °C par heure correspond à une variation de $-${b}$ à chaque heure : calcule la variation totale, puis ajoute-la à la température de départ.`,
hint2: `Variation totale = (nombre d'heures) $\\times$ (variation par heure). ${H2_SIGNES}`,
solution: `**Étape 1 (variation totale).** $${n} \\times (-${b}) = ${-n * b}$ : la température baisse de $${n * b}$ °C.\n**Étape 2 (température finale).** $${fd(T0)} + (${-n * b}) = ${v}$.\n**Conclusion :** au bout de ${n} heures, il fait $${v}$ °C.`,
_v: { k: '4N1.temp', T0, b, n }
});
},
() => {
let a, b, c, d;
do {
a = this.randInt(-15, 15, [0]); b = this.randInt(-15, 15, [0]);
c = this.randInt(-9, 9, [0]); d = this.randInt(-9, 9, [0]);
} while (Math.abs(c - d) < 2 || (a - b) === 0 || (a - b) % (c - d) !== 0 || Math.abs((a - b) / (c - d)) < 2 || (a > 0 && b > 0 && c > 0 && d > 0));
const nu = a - b, de = c - d, v = nu / de;
return Q({
title: 'Quotient de deux différences',
statement: `Calculer :\n$$F = \\frac{${fd(a)} - ${r(b)}}{${fd(c)} - ${r(d)}}$$`,
answer: String(v),
hint1: 'Le trait de fraction joue le rôle de parenthèses : calcule séparément le numérateur et le dénominateur.',
hint2: `Soustraire un nombre, c'est ajouter son opposé : $a - (-b) = a + b$. ${H2_SIGNES}`,
solution: `**Étape 1 (numérateur).** $${fd(a)} - ${r(b)} = ${nu}$.\n**Étape 2 (dénominateur).** $${fd(c)} - ${r(d)} = ${de}$.\n**Étape 3 (quotient).** $\\frac{${nu}}{${de}} = ${v}$.\n**Conclusion :** $$F = ${v}$$`,
_v: { k: '4N1.quotDiff', a, b, c, d }
});
}
],
4: [
() => {
let a, b, c, d, e, inner, v;
do {
a = this.randInt(-20, 20, [0]); b = this.randInt(2, 6) * this.randChoice([1, -1]);
c = this.randInt(-8, 8, [0]); d = this.randInt(-8, 8, [0]);
e = this.randInt(2, 7) * this.randChoice([1, -1]);
inner = a - b * (c - d); v = inner / e;
} while (c === d || !Number.isInteger(v) || v === 0 || (a > 0 && b > 0 && c > 0 && d > 0 && e > 0));
return Q({
title: 'Défi : expression avec crochets',
statement: `Calculer en détaillant les étapes :\n$$G = \\left[${fd(a)} - ${r(b)} \\times (${fd(c)} - ${r(d)})\\right] \\div ${r(e)}$$`,
answer: String(v),
hint1: 'Travaille de l\'intérieur vers l\'extérieur : parenthèses, puis produit, puis le crochet, et enfin la division.',
hint2: H2_PRIO,
solution: `**Étape 1 (parenthèses).** $${fd(c)} - ${r(d)} = ${c - d}$.\n**Étape 2 (produit).** $${r(b)} \\times ${r(c - d)} = ${b * (c - d)}$.\n**Étape 3 (crochet).** $${fd(a)} - ${r(b * (c - d))} = ${inner}$.\n**Étape 4 (division).** $${r(inner)} \\div ${r(e)} = ${v}$.\n**Conclusion :** $$G = ${v}$$`,
_v: { k: '4N1.crochets', a, b, c, d, e }
});
},
() => {
let vals, s;
do {
vals = Array.from({ length: 5 }, () => this.randInt(-9, 4));
s = vals.reduce((x, y) => x + y, 0);
} while (s % 5 !== 0 || s >= 0);
const m = s / 5;
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'];
return Q({
title: 'Problème : moyenne de températures relatives',
statement: `Températures relevées à 7 h une semaine d'hiver (en °C) :\n\n${jours.map((j, i) => `${j} : $${fd(vals[i])}$`).join(' ; ')}.\n\n**Calculer la température moyenne (en °C) sur ces cinq jours.**`,
answer: String(m),
hint1: 'Additionne les cinq températures (regroupe les positives d\'un côté, les négatives de l\'autre), puis divise la somme par le nombre de jours.',
hint2: `Moyenne = (somme des valeurs) $\\div$ (nombre de valeurs). Le quotient d'un nombre négatif par un nombre positif est négatif.`,
solution: `**Étape 1 (somme).** $${vals.map((v, i) => (i ? (v < 0 ? `- ${-v}` : `+ ${v}`) : fd(v))).join(' ')} = ${s}$.\n**Étape 2 (division).** $${s} \\div 5 = ${m}$.\n**Conclusion :** la température moyenne est $${m}$ °C.`,
_v: { k: '4N1.moyTemp', vals }
});
},
() => {
const a = this.randInt(2, 4), b = this.randInt(2, 7), c = this.randInt(-9, 9, [0]);
const x = this.randInt(-5, -2);
const v = a * x * x - b * x + c;
const cs = c < 0 ? `- ${-c}` : `+ ${c}`;
return Q({
title: 'Défi : valeur d\'une expression pour un nombre négatif',
statement: `Calculer la valeur de l'expression $A = ${a}x^2 - ${b}x ${cs}$ pour $x = ${x}$.`,
answer: String(v),
hint1: `Remplace chaque $x$ par $(${x})$ **avec des parenthèses**, puis respecte les priorités : le carré d'abord.`,
hint2: `Le carré d'un nombre négatif est positif : $(${x})^2 = (${x}) \\times (${x})$. De même, $-${b} \\times (${x})$ est le produit de deux nombres négatifs. Les puissances passent avant les multiplications.`,
solution: `**Étape 1 (substitution).** $A = ${a} \\times (${x})^2 - ${b} \\times (${x}) ${cs}$.\n**Étape 2 (carré).** $(${x})^2 = ${x * x}$, donc $${a} \\times ${x * x} = ${a * x * x}$.\n**Étape 3 (produit).** $-${b} \\times (${x}) = ${-b * x}$.\n**Étape 4 (somme).** $${a * x * x} + ${-b * x} ${cs} = ${v}$.\n**Conclusion :** pour $x = ${x}$, $A = ${v}$.`,
_v: { k: '4N1.subst', a, b, c, x }
});
}
]
};
return T[t];
},
_h4_base4N3(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['power_of_10', 'power_small_int', 'power_neg_base', 'power_one_zero', 'count_zeros']);
if (subType === 'power_of_10') {
const dec = (e) => (e < 0 ? `0,${'0'.repeat(-e - 1)}1` : `1${'0'.repeat(e)}`), forme = this.randInt(0, 2);
const [u, eu, w] = this.randChoice([
['Un kilooctet', 3, 'octets'], ['Un mégaoctet', 6, 'octets'], ['Un gigaoctet', 9, 'octets'], ['Un hectare', 4, 'mètres carrés'], ['Un kilomètre carré', 6, 'mètres carrés'], ['Un hectomètre', 2, 'mètres'],
['Un mètre cube', 6, 'centimètres cubes'], ['Une tonne', 6, 'grammes'], ['Un mètre carré', 4, 'centimètres carrés'], ['Un kilomètre', 5, 'centimètres'], ['Un décilitre', -1, 'litre'], ['Un centimètre', -2, 'mètre'],
['Un millilitre', -3, 'litre'], ['Un litre', -3, 'mètre cube'], ['Un centimètre carré', -4, 'mètre carré'], ['Un micromètre', -6, 'mètre'], ['Un milligramme', -6, 'kilogramme'], ['Un mètre', -3, 'kilomètre'], ['Un centimètre', -5, 'kilomètre']]);
const e = forme === 1 ? eu : forme === 2 ? -this.randInt(1, 6) : this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, -1, -2, -3, -4, -5, -6]), n = Math.abs(e), neg = e < 0;
return this._h4_Q('4N3', 1, {
title: "Écriture décimale d'une puissance de 10",
statement: forme === 1 ? `${u} vaut $10^{${e}}$ ${w}.\nÉcrire cette puissance de $10$ sous forme décimale.` : `Écrire sous forme décimale le nombre suivant :\n$$N = ${forme === 2 ? `\\frac{1}{10^{${n}}}` : `10^{${e}}`}$$`,
answer: dec(e).replace(',', '.'), placeholder: neg ? 'Ex : 0,01' : 'Ex : 1000',
hint1: neg ? 'Ce nombre est-il plus grand ou plus petit que $1$ ? Pense à une division par $10$, répétée plusieurs fois.' : 'Pense à un produit de facteurs tous égaux à $10$ : chaque facteur ajoute un zéro.',
hint2: neg ? `On divise $1$ par $10$, $${n}$ fois de suite : le chiffre $1$ est au rang $${n}$ après la virgule.` : `On écrit un $1$, puis $${n}$ zéros.`,
solution: neg ? `${forme === 2 ? '' : `Un exposant négatif annonce un inverse : $10^{${e}} = \\dfrac{1}{10^{${n}}}$.\n`}Le chiffre $1$ est au rang $${n}$ après la virgule :\n$$${forme === 2 ? `\\frac{1}{10^{${n}}}` : `10^{${e}}`} = ${dec(e).replace(',', '{,}')}$$` : `On écrit un $1$ suivi de $${n}$ zéros :\n$$10^{${n}} = ${this.formatThousands(10 ** n)}$$`,
fautes: neg ? [
{ a: [`-${dec(n)}`, `-${dec(e)}`], m: 'Le résultat n\'est pas un nombre négatif : on divise $1$ par $10$ plusieurs fois, et on obtient un petit nombre positif.' },
{ a: dec(n), m: forme === 2 ? 'C\'est la valeur du dénominateur. On divise $1$ par ce nombre.' : 'Tu as oublié le signe de l\'exposant. Il annonce un inverse : on divise $1$ par ce nombre.' },
{ a: [dec(e - 1), dec(e + 1)], m: 'Le chiffre $1$ n\'est pas au bon rang. Compte les divisions par $10$, une par une, en partant de $1$.' },
...(forme === 2 || n === 1 ? [] : [{ a: String(10 * e), m: `Tu as multiplié $10$ par $${e}$. Une puissance n'est pas un produit par l'exposant.` }])]
: [{ a: String(10 * n), m: `Tu as multiplié $10$ par $${n}$. Ici, $10$ est multiplié par lui-même.` }, { a: [dec(n + 1), dec(n - 1)], m: 'Compte les zéros écrits après le $1$ : leur nombre est égal à l\'exposant.' }],
_v: { k: '4N3.ecrDec' }
});
} else if (subType === 'power_small_int') {
const pairs = [
{ a: 2, n: this.randInt(2, 6) },
{ a: 3, n: this.randInt(2, 4) },
{ a: 4, n: this.randInt(2, 3) },
{ a: 5, n: this.randInt(2, 3) },
{ a: 6, n: 2 },
{ a: 7, n: 2 },
{ a: 8, n: 2 },
{ a: 9, n: 2 },
{ a: 10, n: this.randInt(2, 4) },
{ a: 11, n: 2 },
{ a: 12, n: 2 },
{ a: 15, n: 2 }
];
const c = this.randChoice(pairs);
const ans = Math.pow(c.a, c.n);
return {
chapterId: '4N3',
tier: 1,
title: "Puissance d'un nombre entier",
statement: `Calculer la valeur du nombre suivant :\n$$A = ${c.a}^{${c.n}}$$`,
type: 'exact',
answer: String(ans),
hint1: `$${c.a}^{${c.n}}$ est le produit de ${c.n} facteurs tous égaux à ${c.a}.`,
solution: `$$${c.a}^{${c.n}} = ${Array(c.n).fill(c.a).join(' \\times ')} = ${ans}$$`
};
} else if (subType === 'power_neg_base') {
const [b, n] = this.randChoice([[2, 3], [2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [4, 2], [4, 3], [5, 2], [5, 3], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [10, 3], [10, 4], [10, 5], [1, this.randInt(5, 20)]]);
const pair = n % 2 === 0, val = (pair ? 1 : -1) * Math.pow(b, n), fT = (x) => this.formatThousands(x), forme = b > 1 && n < 4 ? this.randInt(0, 2) : this.randInt(0, 1), ans = forme === 2 ? -b : val;
const NOM = { 2: 'carré', 3: 'cube' }[n], prod = n > 6 ? '' : `${Array(n).fill(`(-${b})`).join(' \\times ')}`;
return this._h4_Q('4N3', 1, {
title: "Puissance d'un nombre négatif",
statement: forme === 2 ? `Quel nombre **négatif** a pour ${NOM} $${fT(val)}$ ?` : forme === 1 ? `Calculer la valeur de $x^{${n}}$ pour $x = -${b}$.` : `Calculer la valeur de :\n$$B = (-${b})^{${n}}$$`,
answer: String(ans),
hint1: forme === 2 ? `Le ${NOM} d'un nombre est un produit de ${n === 2 ? 'deux' : 'trois'} facteurs égaux. Essaie quelques nombres négatifs.` : 'Écris un produit de facteurs négatifs, puis compte-les pour trouver le signe.',
hint2: 'Un produit est positif si le nombre de facteurs négatifs est pair, et négatif si ce nombre est impair.',
solution: `${prod ? `$$${prod} = ${fT(val)}$$` : `Il y a $${n}$ facteurs égaux à $-1$ : leur produit est $${val}$.`}\nIl y a $${n}$ facteurs négatifs, un nombre ${pair ? 'pair' : 'impair'} : le résultat est ${pair ? 'positif' : 'négatif'}.\n**Conclusion :** ${forme === 2 ? `le nombre cherché est $-${b}$.` : `$(-${b})^{${n}} = ${fT(val)}$.`}`,
fautes: (forme === 2 ? [
{ a: b, m: 'Relis la condition écrite en gras dans l\'énoncé, puis calcule la puissance de ton nombre pour contrôler.' },
{ a: val / n, m: `Tu as divisé par $${n}$. Le produit de $${n}$ facteurs égaux au nombre cherché doit donner le résultat de l'énoncé.` }]
: [{ a: -val, m: 'Écris le produit en entier et compte les facteurs négatifs : leur nombre est-il pair ou impair ? Relis la règle des signes d\'un produit.' },
{ a: -b * n, m: `Tu as multiplié par $${n}$. L'exposant compte les facteurs : on multiplie le nombre par lui-même.` }, { a: b * n, m: `Tu as multiplié par $${n}$. L'exposant compte les facteurs : on multiplie le nombre par lui-même.` }]).filter((x) => x.a !== ans).map((x) => ({ a: this.roundNum(x.a, 4), m: x.m })),
_v: { k: '4N3.puisNeg' }
});
} else if (subType === 'power_one_zero') {
const a = this.randInt(3, 19);
const isZero = Math.random() > 0.5;
const exp = isZero ? 0 : 1;
const b = this.randInt(2, 9), ans = isZero ? b : b * a;
return {
chapterId: '4N3',
tier: 1,
title: "Exposant 0 ou 1",
statement: `Calculer la valeur de :\n$$C = ${b} \\times ${a}^{${exp}}$$`,
type: 'exact',
answer: String(ans),
hint1: isZero ? "Règle : pour tout nombre non nul $a$, on a $a^0 = 1$." : "Règle : pour tout nombre $a$, on a $a^1 = a$.",
solution: isZero ? `**Méthode.** Par convention, $a^0 = 1$ pour tout nombre $a$ non nul.\n\n$$${b} \\times ${a}^{0} = ${b} \\times 1 = ${b}$$` : `**Méthode.** Par convention, $a^1 = a$ pour tout nombre $a$ (un seul facteur égal à $a$).\n\n$$${b} \\times ${a}^{1} = ${b} \\times ${a} = ${b * a}$$`
};
} else {
const forme = this.randChoice(['zeros', 'mots', 'produit', 'produit', 'chiffres']);
const MOTS = { 4: 'dix mille', 5: 'cent mille', 6: 'un million', 7: 'dix millions', 8: 'cent millions', 9: 'un milliard', 10: 'dix milliards', 11: 'cent milliards' };
const exp = forme === 'mots' ? this.randInt(4, 11) : this.randInt(3, 12);
const k = forme === 'produit' ? this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 24, 36, 45]) : 1;
const ecrit = this.formatThousands(k * 10 ** exp);
const ans = forme === 'chiffres' ? exp + 1 : exp;
const base = exp - exp % 3;
return {
chapterId: '4N3',
tier: 1,
title: "Nombre de zéros d'une puissance de 10",
statement: forme === 'mots' ? `On écrit en chiffres le nombre « ${MOTS[exp]} ».\n**Combien de zéros comporte cette écriture ?**`
: forme === 'chiffres' ? `On écrit en entier le nombre $10^{${exp}}$.\n**Combien de chiffres comporte cette écriture en tout ?**`
: `Combien de zéros comporte l'écriture décimale du nombre $${forme === 'produit' ? `${k} \\times ` : ''}10^{${exp}}$ ?`,
type: 'exact',
answer: String(ans),
hint1: forme === 'mots' ? 'Écris d\'abord « mille », « un million » ou « un milliard » en chiffres, puis occupe-toi du mot placé devant.'
: forme === 'produit' ? `Que se passe-t-il quand on multiplie un nombre entier par $10$, puis encore par $10$, et ainsi de suite ?`
: 'Écris quelques puissances de 10 simples ($10^1$, $10^2$…) et observe le lien entre l\'exposant et le nombre de zéros.',
hint2: forme === 'mots' ? 'Un million, c\'est mille fois mille. Un milliard, c\'est mille fois un million. Chaque « fois mille » écrit trois zéros de plus.'
: `Exemple : $${k > 1 ? '4 \\times ' : ''}10^2 = ${k > 1 ? 4 : 1}00$. Combien l'exposant $2$ a-t-il fait écrire de zéros ?${forme === 'chiffres' ? ' Et combien y a-t-il de chiffres ?' : ''}`,
solution: forme === 'mots' ? `En chiffres, ${MOTS[exp]} s'écrit $${ecrit}$, c'est-à-dire $10^{${exp}}$.\n**Conclusion :** cette écriture comporte $${exp}$ zéros.`
: `**Méthode.** Pour $n$ entier positif, $10^n$ s'écrit avec un 1 suivi de $n$ zéros.\n\n$$${k > 1 ? `${k} \\times ` : ''}10^{${exp}} = ${ecrit}$$\n**Conclusion :** ${forme === 'chiffres' ? `il y a un $1$ et $${exp}$ zéros, soit $${exp + 1}$ chiffres en tout.` : `il y a $${exp}$ zéros.`}`,
fautes: [
...(forme === 'chiffres' ? [{ a: String(exp), m: 'Tu as compté seulement les zéros. On demande tous les chiffres de l\'écriture.' }]
: [{ a: String(exp + String(k).length), m: 'C\'est le nombre de chiffres en tout. On demande seulement les zéros.' }]),
...(forme === 'mots' ? (exp % 3 ? [{ a: String(base), m: `Ce sont les zéros de « mille », « million » ou « milliard » seulement. Le mot « ${exp % 3 === 1 ? 'dix' : 'cent'} » en ajoute.` }] : [])
: [{ a: String(10 * exp), m: 'Tu as fait une multiplication par l\'exposant. Écris plutôt le nombre en entier, puis compte.' }])
],
_v: { k: '4N3.zeros' }
};
}
} else if (t === 2) {
const subType = this.randChoice(['prod_10', 'quot_10', 'pow_pow_10', 'prod_quot_mixed', 'same_exp_prod']);
if (subType === 'prod_10') {
const a = this.randInt(-5, 6);
const b = this.randInt(-5, 6, [0]);
const ansExp = a + b;
return {
chapterId: '4N3',
tier: 2,
title: "Produit de puissances de 10",
statement: `Écrire sous la forme d'une seule puissance de 10 : $10^n$.\n**Donner la valeur de l'exposant $n$** pour :\n$$10^{${a}} \\times 10^{${b}}$$`,
type: 'exact',
answer: String(ansExp),
hint1: "Formule : $10^a \\times 10^b = 10^{a + b}$.",
solution: `$$10^{${a}} \\times 10^{${b}} = 10^{${a} + (${b})} = 10^{${ansExp}}$$\nDonc $n = ${ansExp}$.`
};
} else if (subType === 'quot_10') {
const a = this.randInt(-5, 6);
const b = this.randInt(-5, 6, [0]);
const ansExp = a - b;
return {
chapterId: '4N3',
tier: 2,
title: "Quotient de puissances de 10",
statement: `Écrire sous la forme d'une seule puissance de 10 : $10^n$.\n**Donner la valeur de l'exposant $n$** pour :\n$$\\frac{10^{${a}}}{10^{${b}}}$$`,
type: 'exact',
answer: String(ansExp),
hint1: "Formule : $\\frac{10^a}{10^b} = 10^{a - b}$.",
solution: `$$\\frac{10^{${a}}}{10^{${b}}} = 10^{${a} - (${b})} = 10^{${ansExp}}$$\nDonc $n = ${ansExp}$.`
};
} else if (subType === 'pow_pow_10') {
const a = this.randInt(2, 5);
const b = this.randInt(2, 4);
const sign = Math.random() > 0.5 ? 1 : -1;
const actualA = a * sign;
const ansExp = actualA * b;
return {
chapterId: '4N3',
tier: 2,
title: "Puissance d'une puissance de 10",
statement: `Écrire sous la forme $10^n$.\n**Donner la valeur de l'exposant $n$** pour :\n$$(10^{${actualA}})^{${b}}$$`,
type: 'exact',
answer: String(ansExp),
hint1: "Formule : $(10^a)^b = 10^{a \\times b}$.",
solution: `$$(10^{${actualA}})^{${b}} = 10^{${actualA} \\times ${b}} = 10^{${ansExp}}$$\nDonc $n = ${ansExp}$.`
};
} else if (subType === 'prod_quot_mixed') {
const a = this.randInt(2, 6);
const b = this.randInt(2, 5);
const c = this.randInt(1, 4);
const ansExp = (a + b) - c;
return {
chapterId: '4N3',
tier: 2,
title: "Calcul combiné de puissances de 10",
statement: `Écrire sous la forme $10^n$ et donner la valeur de l'exposant $n$ pour :\n$$\\frac{10^{${a}} \\times 10^{${b}}}{10^{${c}}}$$`,
type: 'exact',
answer: String(ansExp),
hint1: `Conserve la fraction dans les étapes : $\\frac{10^{${a}} \\times 10^{${b}}}{10^{${c}}} = \\frac{10^{${a + b}}}{10^{${c}}} = 10^{${a + b} - ${c}}$.`,
solution: `$$\\frac{10^{${a}} \\times 10^{${b}}}{10^{${c}}} = \\frac{10^{${a + b}}}{10^{${c}}} = 10^{${a + b} - ${c}} = 10^{${ansExp}}$$\nDonc $n = ${ansExp}$.`
};
} else {
const forme = this.randInt(0, 2), n = this.randInt(forme ? 2 : 3, forme === 2 ? 7 : 9), p = this.randInt(2, 6, [n]), g = this.randInt(1, 3);
const [b1, b2] = Math.random() < 0.5 ? [2, 5] : [5, 2], k = forme === 1 ? n + p : n, reste = Math.pow(b1, g);
const E = forme === 2 ? `${b1}^{${n + g}} \\times ${b2}^{${n}}` : `${forme === 1 ? `10^{${p}} \\times ` : ''}${b1}^{${n}} \\times ${b2}^{${n}}`;
return this._h4_Q('4N3', 2, {
title: "Regrouper des facteurs 2 et 5",
statement: forme === 2 ? `Le nombre $${E}$ peut s'écrire sous la forme $${reste} \\times 10^k$.\n**Quelle est la valeur de l'exposant $k$ ?**` : `Écrire sous la forme d'une puissance de 10 : $10^k$.\n**Quelle est la valeur de l'exposant $k$** pour le produit :\n$$${E}$$`,
answer: String(k),
hint1: 'Imagine chaque puissance écrite en entier, puis forme des paires $2 \\times 5$ : chaque paire vaut $10$.',
hint2: forme === 2 ? 'Les deux exposants sont différents : quand un des deux facteurs est épuisé, on ne peut plus former de paire.' : forme === 1 ? 'Compte les paires $2 \\times 5$, sans oublier les facteurs $10$ déjà écrits au début.' : 'Le produit a autant de facteurs $2$ que de facteurs $5$ : combien de paires peut-on former ?',
solution: `Il y a $${b1 === 2 && forme === 2 ? n + g : n}$ facteurs $2$ et $${b1 === 5 && forme === 2 ? n + g : n}$ facteurs $5$ : on forme $${n}$ paires $2 \\times 5$, chacune égale à $10$.\nLeur produit est $10^{${n}}$.\n${forme === 2 ? `Il reste ${g === 1 ? 'un facteur' : `$${g}$ facteurs`} $${b1}$ : $${b1}^{${g}} = ${reste}$.\n$$${E} = ${reste} \\times 10^{${n}}$$` : forme === 1 ? `Il y a déjà $${p}$ facteurs $10$, donc en tout $${p} + ${n} = ${k}$ facteurs $10$.\n$$${E} = 10^{${k}}$$` : `$$${E} = 10^{${n}}$$`}\n**Conclusion :** $k = ${k}$.`,
fautes: [
{ a: forme === 1 ? p + 2 * n : 2 * n + (forme === 2 ? g : 0), m: 'Tu as ajouté les exposants, mais les facteurs ne sont pas tous égaux. Forme des paires $2 \\times 5$ et compte les paires.' },
{ a: forme === 2 ? n + g : forme === 1 ? n : 0, m: forme === 2 ? 'Peut-on vraiment former autant de paires ? Compte les facteurs $2$ et les facteurs $5$ séparément.' : 'Tu as compté les paires $2 \\times 5$. Le produit commence par une autre puissance, à compter aussi.' },
{ a: forme === 1 ? p : 0, m: 'Les facteurs $2$ et $5$ comptent aussi : forme des paires $2 \\times 5$ et ajoute-les.' },
{ a: forme === 2 ? n * (n + g) : n * n, m: 'Tu as multiplié les exposants. Forme des paires $2 \\times 5$ et compte les paires.' }
].filter((x, i, l) => x.a && x.a !== k && l.findIndex((y) => y.a === x.a) === i), _v: { k: '4N3.paires' }
});
}
} else if (t === 3) {
const subType = this.randChoice(['large_sci', 'small_sci', 'dec_from_sci']);
if (subType === 'large_sci') {
const a = this.randInt(2, 9);
const exp = this.randChoice([3, 4, 5, 6]);
const val = this.formatThousands(a * Math.pow(10, exp));
return {
chapterId: '4N3',
tier: 3,
title: "Notation scientifique d'un grand nombre",
statement: `Donner l'écriture scientifique du nombre $N = ${val}$.\nQuelle est la valeur de l'exposant $k$ dans l'écriture $${a} \\times 10^k$ ?`,
type: 'exact',
answer: String(exp),
hint1: "La notation scientifique s'écrit $a \\times 10^k$ avec $1 \\le a < 10$. Compte de combien de rangs on décale la virgule.",
solution: `$$${val} = ${a} \\times 10^{${exp}}$$\nDonc $k = ${exp}$.`
};
} else if (subType === 'small_sci') {
const a = this.randInt(2, 9);
const exp = this.randChoice([-2, -3, -4, -5]);
const val = (a * Math.pow(10, exp)).toFixed(Math.abs(exp));
return {
chapterId: '4N3',
tier: 3,
title: "Notation scientifique d'un petit nombre décimal",
statement: `Donner l'écriture scientifique du nombre $M = ${val}$.\nQuelle est la valeur de l'exposant $k$ dans l'écriture $${a} \\times 10^k$ ?`,
type: 'exact',
answer: String(exp),
hint1: "Déplace la virgule vers la droite jusqu'au premier chiffre non nul. L'exposant sera négatif.",
solution: `$$${val} = ${a} \\times 10^{${exp}}$$\nDonc $k = ${exp}$.`
};
} else {
const a = this.randInt(2, 8);
const exp = this.randInt(2, 4);
const ans = a * Math.pow(10, exp);
return {
chapterId: '4N3',
tier: 3,
title: "Écriture décimale à partir de la notation scientifique",
statement: `Écrire sous forme décimale entière le nombre :\n$$S = ${a} \\times 10^{${exp}}$$`,
type: 'exact',
answer: String(ans),
hint1: `Multiplie $${a}$ par $10^{${exp}} = ${Math.pow(10, exp)}$.`,
solution: `$$${a} \\times 10^{${exp}} = ${a} \\times ${Math.pow(10, exp)} = ${ans}$$`
};
}
} else {
let a, b, c, m;
do {
a = this.randInt(2, 9);
b = this.randChoice([2, 3, 4, 5, 6, 8, 12, 15, 25]);
c = this.randChoice([2, 3, 4, 5, 6, 8, 12]);
m = a * b / c;
} while (Math.round(m * 100) / 100 !== m || m === 1);
const p = this.randInt(2, 8);
const q = this.randInt(-6, 4, [0, 1]);
const r = this.randChoice([-2, -1, 2, 3]);
const sExp = this.randChoice([2, 3]);
const e10 = p + q - r * sExp;
let k = 0;
let M = m;
while (M >= 10) { M = this.roundNum(M / 10); k++; }
while (M < 1) { M = this.roundNum(M * 10); k--; }
const finalExp = e10 + k;
const pw = (x) => `10^{${x}}`;
const fd = (x) => this.formatDecimal(x);
const expr = `\\frac{${a} \\times ${pw(p)} \\times ${b} \\times ${pw(q)}}{${c} \\times (${pw(r)})^{${sExp}}}`;
const norm = k === 0 ? '' : ` = ${fd(M)} \\times ${pw(k)} \\times ${pw(e10)} = ${fd(M)} \\times ${pw(finalExp)}`;
return {
chapterId: '4N3',
tier: 4,
title: "Défi : Grand quotient de puissances (Notation scientifique)",
statement: `On donne l'expression suivante :\n$$C = ${expr}$$\n\nL'écriture scientifique de $C$ est de la forme $a \\times 10^k$ avec $1 \\le a < 10$.\n**Donner la valeur de l'exposant entier $k$.**`,
type: 'exact',
answer: String(finalExp),
hint1: "Regroupe les nombres d'un côté et les puissances de 10 de l'autre, puis écris le résultat en notation scientifique.",
hint2: `Nombres : $\\frac{${a} \\times ${b}}{${c}} = ${fd(m)}$. Puissances : $\\frac{${pw(p)} \\times ${pw(q)}}{${pw(r * sExp)}} = ${pw(e10)}$.`,
solution: `$$C = \\frac{${a} \\times ${b}}{${c}} \\times \\frac{${pw(p)} \\times ${pw(q)}}{${pw(r * sExp)}} = ${fd(m)} \\times ${pw(e10)}${norm}$$\nL'exposant est donc : $$k = ${finalExp}$$`
}; }
},
_h4_fams4N3(t) {
const Q = o => this._h4_Q('4N3', t, o);
const fd = v => this.formatDecimal(v);
const sg = n => (n < 0 ? `(${n})` : `${n}`);
const H2_PROD_PAL = 'Pour tout nombre $a$ et tous entiers positifs $n$ et $m$ : $a^n \\times a^m = a^{n+m}$ (on ajoute les exposants, la base reste la même).';
const H2_PP = 'Puissance d\'une puissance : $(a^n)^m = a^{n \\times m}$ (on multiplie les exposants).';
const H2_R10 = 'Avec les puissances de 10 : $10^n \\times 10^m = 10^{n+m}$ et $(10^n)^m = 10^{n \\times m}$.';
const H2_SCI = 'L\'écriture scientifique d\'un nombre est $a \\times 10^k$ avec $1 \\le a < 10$ et $k$ entier relatif. Avec les puissances de 10 : $10^n \\times 10^m = 10^{n+m}$.';
const SAISIE_SCI = '\n*(Saisir par exemple `4,2*10^5`.)*';
const T = {
1: [
() => {
const forme = this.randChoice(['nombre', 'nombre', 'contexte', 'une', 'intrus']);
const CTX = [
['La distance entre la Terre et le Soleil est d\'environ $150\\,000\\,000$ km.', 1.5, 8], ['La distance entre la Terre et la Lune est d\'environ $384\\,000$ km.', 3.84, 5],
['En 2025, la population mondiale est d\'environ $8\\,200\\,000\\,000$ habitants.', 8.2, 9], ['Le rayon de la Terre est d\'environ $6\\,400$ km.', 6.4, 3],
['La lumière parcourt environ $300\\,000$ km par seconde.', 3, 5], ['Un cheveu a une épaisseur d\'environ $0{,}00007$ m.', 7, -5],
['Un globule rouge a un diamètre d\'environ $0{,}000007$ m.', 7, -6], ['Une bactérie mesure environ $0{,}000002$ m.', 2, -6], ['Une fourmi a une masse d\'environ $0{,}000003$ kg.', 3, -6]
];
const ctx = this.randChoice(CTX);
const mant = () => { const d = this.randInt(1, 9), u = this.randInt(1, 9); return this.roundNum(Math.random() < 0.6 ? d + u / 10 : d + this.randInt(0, 9) / 10 + u / 100); };
const expo = () => this.randChoice([-7, -6, -5, -4, -3, 3, 4, 5, 6, 7, 8]);
const [m, k0] = forme === 'contexte' ? [ctx[1], ctx[2]] : [mant(), expo()];
const k = Math.max(k0, (String(m).split('.')[1] || '').length - 6);
const ecr = (c, e, b = 10) => `$${fd(this.roundNum(c))} \\times ${b}^{${e}}$`;
const entier = k > 0 ? this.formatThousands(Math.round(m * 10 ** k)) : (m * 10 ** k).toFixed(2 - k).replace(/0+$/, '').replace('.', '{,}');
const PETIT = 'Le nombre placé devant est plus petit que $1$ : son chiffre avant la virgule est $0$.';
const GRAND = 'Le nombre placé devant vaut $10$ ou plus : il doit avoir un seul chiffre avant la virgule.';
const BASE = 'Regarde le nombre qui porte l\'exposant : une écriture scientifique utilise les puissances de $10$.';
const OUI = 'Cette écriture convient : un seul chiffre avant la virgule, différent de $0$, puis une puissance de $10$. Le signe de l\'exposant ne compte pas.';
const o = {
title: 'Reconnaître une écriture scientifique',
hint1: 'Dans chaque écriture, regarde le nombre placé devant, puis le nombre qui porte l\'exposant.',
hint2: 'Une écriture scientifique est de la forme $a \\times 10^k$ avec $1 \\le a < 10$ et $k$ entier relatif : le nombre $a$ a un seul chiffre avant la virgule, et ce chiffre n\'est pas 0.',
_v: { k: '4N3.estSci' }
};
if (forme === 'intrus') {
const [c, e, b, regle] = this.randChoice([[m * 10, k, 10, 'n\'est pas plus petit que $10$'], [m / 10, k, 10, 'est plus petit que $1$'], [10, k, 10, 'est égal à $10$, et non strictement plus petit que $10$'], [m, Math.abs(k), 100, '']]);
const intrus = ecr(c, e, b), justes = [ecr(this.randInt(1, 9), expo())];
while (justes.length < 3) { const x = ecr(mant(), expo()); if (!justes.includes(x)) justes.push(x); }
return this._h4_mcq('4N3', t, Object.assign(o, {
statement: 'Trois de ces écritures sont scientifiques.\n**Laquelle ne l\'est pas ?**',
solution: `${regle ? `Dans l'écriture ${intrus}, le nombre placé devant ${regle}.` : `Dans l'écriture ${intrus}, l'exposant porte sur $100$, et non sur $10$.`}\nDans les trois autres, le nombre placé devant est compris entre 1 (inclus) et 10 (exclu), et il est multiplié par une puissance de 10.\n**Conclusion :** ${intrus} n'est pas une écriture scientifique.`,
fautes: justes.map((a) => ({ a, m: OUI }))
}), intrus, justes);
}
const bon = ecr(m, k);
const faux = forme === 'une' ? this.shuffle([ecr(mant() * 10, expo()), ecr(mant() / 10, expo()), ecr(mant(), this.randInt(2, 6), this.randChoice([2, 100])), ecr(10, expo())]).slice(0, 3)
: [ecr(m * 10, k - 1), ecr(m / 10, k + 1), ecr(m * 100, k - 2)];
return this._h4_mcq('4N3', t, Object.assign(o, {
statement: forme === 'une' ? 'Une seule de ces écritures est une écriture scientifique.\n**Laquelle ?**'
: `${forme === 'contexte' ? `${ctx[0]}\nLes quatre écritures proposées sont égales à ce nombre.` : `Les quatre écritures proposées sont égales à $${entier}$.`}\n**Laquelle est son écriture scientifique ?**`,
solution: `Dans une écriture scientifique, le nombre placé devant la puissance de 10 est compris entre 1 (inclus) et 10 (exclu).\nParmi les quatre écritures, seule ${bon} convient : $1 \\le ${fd(m)} < 10$${forme === 'une' ? ', et l\'exposant porte sur 10' : ''}.\n**Conclusion :** l'écriture scientifique est ${bon}.`,
fautes: [{ a: /^0\{,\}/, m: PETIT }, { a: /^\d{2,}/, m: GRAND }, { a: /times (2|100)\^/, m: BASE }]
}), bon, faux);
},
() => {
const a = this.randChoice([3.7, 4.2, 1.5, 6.4, 8.1, 2.9, 5.6, 7.3, 9.5, 1.08, 2.35]);
const k = this.randInt(3, 7);
const N = Math.round(a * Math.pow(10, k));
return Q({
title: 'Trouver le nombre placé devant la puissance de 10',
statement: `On veut écrire le nombre $${this.formatThousands(N)}$ en écriture scientifique. L'exposant est $${k}$.\n**Quel nombre $a$, compris entre 1 et 10, vérifie $${this.formatThousands(N)} = a \\times 10^{${k}}$ ?**`,
answer: String(a),
hint1: `Multiplier par $10^{${k}}$ décale la virgule de $${k}$ rangs vers la droite : fais le trajet inverse en partant du nombre donné.`,
hint2: `Le nombre $a$ a un seul chiffre avant la virgule : ici, ce chiffre est $${Math.floor(a)}$.`,
solution: `En décalant la virgule de $${k}$ rangs vers la gauche, on obtient $${fd(a)}$, et $1 \\le ${fd(a)} < 10$.\n$$${this.formatThousands(N)} = ${fd(a)} \\times 10^{${k}}$$\n**Conclusion :** $a = ${fd(a)}$.`,
_v: { k: '4N3.mantisse', x: N }
});
}
],
2: [
() => {
const a = this.randChoice([2, 3, 5, 7, 'a', 'x']);
const n = this.randInt(2, 4), m = this.randInt(2, 4);
const third = Math.random() < 0.4 ? this.randInt(2, 3) : 0;
const k = n + m + third;
const expr = `${a}^{${n}} \\times ${a}^{${m}}${third ? ` \\times ${a}^{${third}}` : ''}`;
const dev = e => `(${Array(e).fill(a).join(' \\times ')})`;
return Q({
title: 'Produit de puissances d\'un même nombre',
statement: `Écrire sous la forme d'une seule puissance de $${a}$ :\n$$${expr}$$\n**Quel est l'exposant obtenu ?**`,
answer: String(k),
hint1: `Écris chaque puissance comme un produit de facteurs égaux à $${a}$ et compte le nombre total de facteurs.`,
hint2: `$${a}^{${n}}$ contient $${n}$ facteurs égaux à $${a}$, et $${a}^{${m}}$ en contient $${m}$.${third ? ` Pense aussi à ceux de $${a}^{${third}}$.` : ''}`,
solution: `**Méthode.** On écrit chaque puissance sous forme développée, puis on compte les facteurs.\n$$${expr} = ${dev(n)} \\times ${dev(m)}${third ? ` \\times ${dev(third)}` : ''}$$\nIl y a $${n} + ${m}${third ? ` + ${third}` : ''} = ${k}$ facteurs égaux à $${a}$, donc ce produit vaut $${a}^{${k}}$.\n**Conclusion :** l'exposant est $${k}$.`,
_v: { k: '4N3.prodA', e: [n, m, third] }
});
},
() => {
if (Math.random() < 0.5) {
const EXP = { téra: 12, giga: 9, méga: 6, kilo: 3, '': 0, milli: -3, micro: -6, nano: -9 }, SYM = { téra: 'T', giga: 'G', méga: 'M', kilo: 'k', '': '', milli: 'm', micro: 'µ', nano: 'n' };
const [u, s, l] = this.randChoice([['mètre', 'm', ['kilo', 'milli', 'micro', 'nano']], ['gramme', 'g', ['kilo', 'milli', 'micro']], ['watt', 'W', ['kilo', 'méga', 'giga']], ['octet', 'o', ['kilo', 'méga', 'giga', 'téra']], ['seconde', 's', ['milli', 'micro', 'nano']], ['hertz', 'Hz', ['kilo', 'méga', 'giga']]]);
const x = this.randChoice(l), y = this.randChoice([...l.filter((z) => z !== x), '', '']);
const [de, vers] = Math.random() < 0.5 ? [x, y] : [y, x], n = EXP[de] - EXP[vers];
const enU = (p) => `$1$ ${SYM[p]}${s} $= 10^{${EXP[p]}}$ ${s}`;
return Q({
title: 'Préfixes : retrouver la puissance de 10',
statement: `On convertit $1$ ${de}${u} (${SYM[de]}${s}) en ${vers}${u}${u === 'hertz' ? '' : 's'} (${SYM[vers]}${s}).\nOn écrit : $1$ ${SYM[de]}${s} $= 10^n$ ${SYM[vers]}${s}.\n**Quelle est la valeur de l'entier relatif $n$ ?**`,
answer: String(n),
hint1: 'Laquelle de ces deux unités est la plus grande ? Faut-il donc un grand nombre ou un petit nombre de la seconde pour faire la première ?',
hint2: 'Du plus petit au plus grand : nano, micro, milli, l\'unité seule, kilo, méga, giga, téra. À chaque pas, l\'unité devient mille fois plus grande. Compte les pas.',
solution: de && vers
? `On écrit les deux unités avec l'unité seule : ${enU(de)} et ${enU(vers)}.\nOn cherche $n$ tel que $10^{${EXP[de]}} = 10^n \\times 10^{${EXP[vers]}}$ : les exposants s'ajoutent, donc $n = ${EXP[de]} - ${this._h4_r(EXP[vers])} = ${n}$.\n**Conclusion :** $1$ ${SYM[de]}${s} $= 10^{${n}}$ ${SYM[vers]}${s}, donc $n = ${n}$.`
: `Le préfixe ${x} correspond à $10^{${EXP[x]}}$ : ${enU(x)}.${de ? '' : `\nDans l'autre sens, $1$ ${s} $= \\frac{1}{10^{${EXP[x]}}}$ ${SYM[x]}${s} $= 10^{${n}}$ ${SYM[x]}${s}.`}\n**Conclusion :** $n = ${n}$.`,
fautes: [
{ a: String(-n), m: `Compare les deux unités : combien faut-il ${/^o/.test(vers + u) ? 'd\'' : 'de '}${vers}${u}${u === 'hertz' ? '' : 's'} pour faire $1$ ${de}${u}, un très grand nombre ou une toute petite partie ?` },
...(vers && de ? [{ a: [EXP[de], EXP[vers]].filter((z) => Math.abs(z) !== Math.abs(n)).map(String), m: 'C\'est l\'exposant d\'un seul des deux préfixes, par rapport à l\'unité seule. Ici, on passe d\'un préfixe à l\'autre.' }] : []),
{ a: [3, 6, 9, 12, -3, -6, -9, -12].filter((z) => Math.abs(z) !== Math.abs(n) && !(vers && de && [EXP[de], EXP[vers]].includes(z))).map(String), m: 'Range les préfixes du plus petit au plus grand, sans oublier l\'unité seule, puis compte les pas : l\'exposant change de trois à chaque pas.' }
].filter((f) => f.a.length),
_v: { k: '4N3.prefDeux' }
});
}
const P = this.randChoice([
{ p: 'giga', s: 'G', e: 9, txt: 'Une clé USB a une capacité de', u: 'Go', base: 'octets' },
{ p: 'méga', s: 'M', e: 6, txt: 'Une éolienne a une puissance de', u: 'MW', base: 'watts' },
{ p: 'kilo', s: 'k', e: 3, txt: 'Un sentier de randonnée mesure', u: 'km', base: 'mètres' },
{ p: 'milli', s: 'm', e: -3, txt: 'Un comprimé contient', u: 'mg', base: 'grammes' },
{ p: 'micro', s: 'µ', e: -6, txt: 'Une cellule mesure environ', u: 'µm', base: 'mètres' },
{ p: 'nano', s: 'n', e: -9, txt: 'Une molécule mesure environ', u: 'nm', base: 'mètres' }
]);
const v = this.randInt(2, 9);
const conv = Math.random() < 0.5;
const repere = P.p === 'kilo' ? 'Le préfixe milli correspond à $10^{-3}$' : 'Le préfixe kilo correspond à $10^3$';
return Q({
title: conv ? 'Préfixes : convertir avec une puissance de 10' : 'Préfixes : retrouver la puissance de 10',
statement: conv
? `${P.txt} $${v}$ ${P.u}.\nCette valeur s'écrit $${v} \\times 10^n$ ${P.base}.\n**Quelle est la valeur de l'entier $n$ ?**`
: `Le préfixe **${P.p}** (symbole ${P.s}) correspond à la puissance $10^n$.\n**Quelle est la valeur de l'entier $n$ ?**`,
answer: String(P.e),
hint1: 'Les préfixes vont de trois en trois dans cet ordre : nano, micro, milli, puis (après l\'unité) kilo, méga, giga.',
hint2: `${repere} : à partir de lui, on ajoute 3 à l'exposant à chaque préfixe vers giga et on retire 3 à chaque préfixe vers nano.`,
solution: `Du plus petit au plus grand : nano ($10^{-9}$), micro ($10^{-6}$), milli ($10^{-3}$), kilo ($10^3$), méga ($10^6$), giga ($10^9$).\nLe préfixe ${P.p} (symbole ${P.s}) correspond donc à $10^{${P.e}}$.${conv ? `\nAinsi $${v}$ ${P.u} $= ${v} \\times 10^{${P.e}}$ ${P.base}.` : ''}\n**Conclusion :** $n = ${P.e}$.`,
_v: { k: '4N3.prefixe', p: P.p }
});
}
],
3: [
() => {
let n, m;
do { n = this.randInt(-4, 5, [0]); m = this.randInt(1, 5); } while (n + m === 0);
const p = this.randInt(2, 3);
const q = Math.random() < 0.5 ? this.randInt(2, 5) : 0;
const s = n + m, k = s * p + q;
const expr = `\\left(10^{${n}} \\times 10^{${m}}\\right)^{${p}}${q ? ` \\times 10^{${q}}` : ''}`;
return Q({
title: 'Calcul combiné avec des puissances de 10',
statement: `Écrire sous la forme d'une seule puissance de 10 :\n$$${expr}$$\n**Quel est l'exposant obtenu ?**`,
answer: String(k),
hint1: `Commence par simplifier le produit entre parenthèses, puis élève le résultat ${p === 2 ? 'au carré' : 'au cube'}.`,
hint2: H2_R10,
solution: `**Étape 1 (parenthèse).** $10^{${n}} \\times 10^{${m}} = 10^{${n} + ${m}} = 10^{${s}}$.\n**Étape 2 (puissance).** $\\left(10^{${s}}\\right)^{${p}} = 10^{${sg(s)} \\times ${p}} = 10^{${s * p}}$.${q ? `\n**Étape 3 (produit).** $10^{${s * p}} \\times 10^{${q}} = 10^{${s * p} + ${q}} = 10^{${k}}$.` : ''}\n**Conclusion :** l'exposant est $${k}$.`,
_v: { k: '4N3.combi', n, m, p, q }
});
},
() => {
const m = this.randChoice([4.2, 3.7, 5.16, 8.4, 1.25, 6.03, 9.1, 2.75, 1.4, 7.08]);
const big = Math.random() < 0.5;
const e = big ? this.randInt(3, 8) : -this.randInt(2, 4);
const x = big ? Math.round(m * Math.pow(10, e)) : +(m * Math.pow(10, e)).toFixed(-e + 2);
const aff = big ? this.formatThousands(x) : fd(x);
return Q({
title: big ? 'Écrire un grand nombre en écriture scientifique' : 'Écrire un petit nombre en écriture scientifique',
statement: `Donner l'écriture scientifique du nombre :\n$$N = ${aff}$$${SAISIE_SCI}`,
answer: `${m}*10^${e}`,
placeholder: 'Ex : 4,2*10^5',
hint1: big
? 'Place la virgule juste après le premier chiffre, puis compte de combien de rangs elle s\'est déplacée vers la gauche : c\'est l\'exposant.'
: 'Place la virgule juste après le premier chiffre non nul, puis compte de combien de rangs elle s\'est déplacée vers la droite : l\'exposant est l\'opposé de ce nombre.',
hint2: `Le nombre placé devant la puissance de 10 commence par le chiffre $${Math.floor(m)}$ et il est compris entre 1 et 10 : écris-le, puis trouve l'exposant.`,
solution: `**Étape 1.** On place la virgule après le premier chiffre${big ? '' : ' non nul'} : on obtient $${fd(m)}$, et $1 \\le ${fd(m)} < 10$.\n**Étape 2.** La virgule s'est déplacée de $${Math.abs(e)}$ rangs vers la ${big ? 'gauche : l\'exposant est' : 'droite : l\'exposant est'} $${e}$.\n**Conclusion :**\n$$N = ${fd(m)} \\times 10^{${e}}$$`,
_v: { k: '4N3.sciComplet', x }
});
},
() => {
const [c, s] = this.randChoice([[34, 1], [125, 2], [78, 1], [0.6, -1], [0.045, -2], [1200, 3], [46, 1], [0.32, -1], [250, 2]]);
const m = this.roundNum(c / Math.pow(10, s));
let e; do { e = this.randInt(-6, 8, [0]); } while (e + s === 0);
const k = e + s;
return Q({
title: 'Transformer en écriture scientifique',
statement: `On donne $A = ${fd(c)} \\times 10^{${e}}$. Cette écriture n'est pas une écriture scientifique.\n**Donner l'écriture scientifique de $A$.**${SAISIE_SCI}`,
answer: `${m}*10^${k}`,
placeholder: 'Ex : 4,2*10^5',
hint1: `Écris d'abord $${fd(c)}$ comme le produit d'un nombre compris entre 1 et 10 par une puissance de 10.`,
hint2: `$${fd(c)} = ${fd(m)} \\times 10^{${s}}$ : il reste à regrouper les puissances de 10.`,
solution: `**Étape 1.** Le nombre $${fd(c)}$ n'est pas compris entre 1 et 10 : on l'écrit $${fd(c)} = ${fd(m)} \\times 10^{${s}}$.\n**Étape 2.** $A = ${fd(m)} \\times 10^{${s}} \\times 10^{${e}} = ${fd(m)} \\times 10^{${s} + ${sg(e)}} = ${fd(m)} \\times 10^{${k}}$.\n**Conclusion :**\n$$A = ${fd(m)} \\times 10^{${k}}$$`,
_v: { k: '4N3.sciNorm', c, e }
});
},
() => {
const digits = this.randChoice([347, 52, 1205, 89, 6, 4031, 75]);
const dec = this.randInt(1, 3);
const d = digits / Math.pow(10, dec);
const k = this.randChoice([-4, -3, -2, -1, 1, 2, 3, 4, 5]);
const v = +(d * Math.pow(10, k)).toFixed(Math.max(0, dec - k));
if (dec - k > 5 || v > 1e7) return null;
return Q({
title: 'Multiplier un décimal par une puissance de 10',
statement: `Donner l'écriture décimale du nombre :\n$$N = ${fd(d)} \\times 10^{${k}}$$`,
answer: String(v),
hint1: k > 0 ? `Multiplier par $10^{${k}}$, c'est multiplier par 10 à ${k} reprise${k > 1 ? 's' : ''} : la virgule se déplace vers la droite.` : `Multiplier par $10^{${k}}$, c'est diviser par 10 à ${-k} reprise${k < -1 ? 's' : ''} : la virgule se déplace vers la gauche.`,
hint2: 'Pour $n$ entier positif : $10^n = 1\\underbrace{0\\dots0}_{n \\text{ zéros}}$ et $10^{-n} = \\frac{1}{10^n} = 0{,}0\\dots01$ (le chiffre 1 au $n$-ième rang après la virgule).',
solution: `**Méthode.** ${k > 0 ? `On décale la virgule de $${k}$ rang${k > 1 ? 's' : ''} vers la droite (en complétant par des zéros si nécessaire).` : `On décale la virgule de $${-k}$ rang${k < -1 ? 's' : ''} vers la gauche (en complétant par des zéros si nécessaire).`}\n$$N = ${fd(d)} \\times 10^{${k}} = ${fd(v)}$$`,
_v: { k: '4N3.decal', d, e: k }
});
}
],
4: [
() => {
const a = this.randChoice([1.2, 2, 2.5, 3, 4, 5, 6, 7.5, 8]);
const b = this.randChoice([2, 3, 4, 1.5, 5, 6]);
const n = this.randInt(-6, 9, [0]), m = this.randInt(-6, 9, [0]);
const p = this.roundNum(a * b);
const big = p >= 10;
const mant = big ? this.roundNum(p / 10) : p;
const k = n + m + (big ? 1 : 0);
const complet = k !== 0 && mant !== 1 && Math.random() < 0.5;
return Q({
title: 'Défi : produit en écriture scientifique',
statement: complet
? `On donne $A = ${fd(a)} \\times 10^{${n}}$ et $B = ${fd(b)} \\times 10^{${m}}$.\n**Donner l'écriture scientifique du produit $A \\times B$.**${SAISIE_SCI}`
: `On donne $A = ${fd(a)} \\times 10^{${n}}$ et $B = ${fd(b)} \\times 10^{${m}}$.\nL'écriture scientifique du produit $A \\times B$ est de la forme $c \\times 10^k$.\n**Quelle est la valeur de l'exposant $k$ ?**`,
answer: complet ? `${mant}*10^${k}` : String(k),
...(complet ? { placeholder: 'Ex : 4,2*10^5' } : {}),
hint1: 'Regroupe les nombres décimaux d\'un côté et les puissances de 10 de l\'autre ; vérifie ensuite que le nombre devant la puissance de 10 est bien compris entre 1 et 10.',
hint2: `${H2_SCI} Si le produit des nombres décimaux est supérieur ou égal à 10, on l'écrit lui-même sous la forme $c \\times 10^1$.`,
solution: `**Étape 1 (regroupement).** $A \\times B = (${fd(a)} \\times ${fd(b)}) \\times (10^{${n}} \\times 10^{${m}}) = ${fd(p)} \\times 10^{${n + m}}$.\n${big ? `**Étape 2 (normalisation).** Le nombre $${fd(p)}$ ${p === 10 ? 'est égal à 10, alors qu\'il doit être strictement inférieur à 10' : 'n\'est pas compris entre 1 et 10'} : on l'écrit $${fd(p)} = ${fd(mant)} \\times 10^1$, donc $A \\times B = ${fd(mant)} \\times 10^{${n + m} + 1} = ${fd(mant)} \\times 10^{${k}}$.` : `**Étape 2.** $1 \\le ${fd(p)} < 10$ : l'écriture est déjà scientifique.`}\n**Conclusion :** ${complet ? `$A \\times B = ${fd(mant)} \\times 10^{${k}}$.` : `$k = ${k}$.`}`,
_v: complet ? { k: '4N3.sciProd', a, b, n, m } : { k: '4N3.sci', a, b, n, m }
});
},
() => {
const ctx = this.randChoice([
{ txt: 'La lumière parcourt environ $3 \\times 10^5$ km par seconde. Elle met environ $5 \\times 10^2$ secondes pour aller du Soleil à la Terre.', q: 'la distance Terre-Soleil (en km)', a: 3, n: 5, b: 5, m: 2 },
{ txt: 'Une goutte d\'eau contient environ $1{,}5 \\times 10^{21}$ molécules d\'eau. Un verre contient environ $4 \\times 10^3$ gouttes.', q: 'le nombre de molécules d\'eau dans le verre', a: 1.5, n: 21, b: 4, m: 3 },
((b, m) => ({ txt: `Une bactérie mesure environ $2 \\times 10^{-3}$ mm. On en aligne $${b} \\times 10^${m}$ bout à bout.`, q: 'la longueur obtenue (en mm)', a: 2, n: -3, b, m }))(this.randChoice([3, 4, 6, 7, 8, 9]), this.randInt(4, 7)),
((b) => ({ txt: `Un gros grain de sable a une masse d'environ $3 \\times 10^{-6}$ kg. Un camion transporte environ $${b} \\times 10^9$ grains.`, q: 'la masse transportée (en kg)', a: 3, n: -6, b, m: 9 }))(this.randInt(4, 9)),
((b, m) => ({ txt: `Un globule rouge a un diamètre d'environ $7 \\times 10^{-3}$ mm. On en aligne $${b} \\times 10^${m}$.`, q: 'la longueur obtenue (en mm)', a: 7, n: -3, b, m }))(this.randInt(2, 9), this.randInt(5, 8))
]);
const p = this.roundNum(ctx.a * ctx.b), big = p >= 10, mant = big ? this.roundNum(p / 10) : p, k = ctx.n + ctx.m + (big ? 1 : 0);
const complet = Math.random() < 0.5;
return Q({
title: 'Défi : puissances de 10 en contexte',
statement: complet
? `${ctx.txt}\n**Donner ${ctx.q} en écriture scientifique.**${SAISIE_SCI}`
: `${ctx.txt}\nOn écrit ${ctx.q} en écriture scientifique $c \\times 10^k$.\n**Quelle est la valeur de $k$ ?**`,
answer: complet ? `${mant}*10^${k}` : String(k),
...(complet ? { placeholder: 'Ex : 4,2*10^5' } : {}),
hint1: 'Traduis la situation par un produit de deux nombres écrits avec des puissances de 10, puis regroupe les puissances de 10.',
hint2: H2_SCI,
solution: `**Étape 1 (modélisation).** On calcule $${fd(ctx.a)} \\times 10^{${ctx.n}} \\times ${fd(ctx.b)} \\times 10^{${ctx.m}}$.\n**Étape 2 (regroupement).** $= ${fd(p)} \\times 10^{${ctx.n + ctx.m}}$.\n${big ? `**Étape 3 (écriture scientifique).** Le nombre $${fd(p)}$ ${p === 10 ? 'est égal à 10, alors qu\'il doit être strictement inférieur à 10' : 'n\'est pas compris entre 1 et 10'} : on l'écrit $${fd(p)} = ${fd(mant)} \\times 10^1$, donc le résultat est $${fd(mant)} \\times 10^{${k}}$.` : `**Étape 3.** $1 \\le ${fd(p)} < 10$ : c'est l'écriture scientifique.`}\n**Conclusion :** ${complet ? `$${fd(mant)} \\times 10^{${k}}$.` : `$k = ${k}$.`}`,
_v: complet ? { k: '4N3.sciProd', a: ctx.a, b: ctx.b, n: ctx.n, m: ctx.m } : { k: '4N3.sci', a: ctx.a, b: ctx.b, n: ctx.n, m: ctx.m }
});
},
() => {
const kind = this.randChoice(['prod', 'val']);
if (kind === 'val') {
const forme = this.randInt(0, 2), fT = (x) => this.formatThousands(x);
const [b, n] = this.randChoice(forme === 1 ? [[2, 4], [2, 5], [2, 6], [2, 7], [2, 8], [2, 9], [2, 10], [3, 3], [3, 4], [3, 5], [3, 6], [4, 3], [4, 4], [5, 3], [5, 4], [6, 3]]
: forme === 2 ? [[2, 4], [2, 5], [2, 6], [2, 7], [2, 8], [3, 3], [3, 4], [3, 5], [4, 3], [5, 3], [10, 4], [10, 6]]
: [[2, 6], [2, 7], [2, 8], [2, 9], [2, 10], [3, 4], [3, 5], [3, 6], [4, 3], [4, 4], [5, 3], [5, 4], [6, 3], [7, 3], [10, -2], [10, -3], [10, -4], [10, -5], [10, -6], [10, 6], [10, 7], [10, 8]]);
const P = Math.pow(b, n), c = forme === 2 ? this.randInt(2, 7, [b, 4, 6]) : 1, val = n < 0 ? fd(P) : fT(c * P), LET = ['deux', 'trois', 'quatre', 'cinq', 'six'][b - 2];
const sit = forme === 1 ? this.randChoice([
...(b === 2 ? [`À chaque tour d'un tournoi, la moitié des joueurs est éliminée. Il y a $${val}$ joueurs au départ.\n**Après combien de tours ne reste-t-il que le vainqueur ?**`,
`Une cellule se divise en deux toutes les heures, et les nouvelles cellules font de même. On part d'une seule cellule.\n**Au bout de combien d'heures y a-t-il $${val}$ cellules ?**`] : []),
...(b <= 4 ? [`Une rumeur part d'une seule personne. À la première étape, cette personne prévient ${LET} personnes nouvelles ; ensuite, chaque personne prévenue à une étape en prévient ${LET} nouvelles à l'étape suivante.\n**À quelle étape prévient-on $${val}$ personnes ?**`] : []),
`Un code secret est une suite de symboles, choisis parmi ${LET} symboles différents ; un symbole peut être utilisé plusieurs fois. Il y a $${val}$ codes possibles.\n**Combien de symboles un code contient-il ?**`]) : '';
const c10 = b === 10 && forme === 0;
return Q({
title: 'Défi : retrouver un exposant',
statement: sit || `Trouver l'entier $n$ tel que :\n$$${c > 1 ? `${c} \\times ` : ''}${b}^n = ${val}$$`,
answer: String(n),
hint1: c10 ? 'Compte les zéros (ou le rang du chiffre 1 après la virgule).' : forme === 2 ? 'Commence par trouver la valeur de la puissance toute seule.' : forme === 1 ? 'Que se passe-t-il à chaque étape : on ajoute, ou on multiplie toujours par le même nombre ?' : `Multiplie $${b}$ par lui-même plusieurs fois et compte les facteurs jusqu'à obtenir le nombre voulu.`,
hint2: forme === 2 ? `Divise d'abord les deux membres par $${c}$, puis cherche combien de facteurs $${b}$ contient le résultat.` : forme === 1 ? `${/code/.test(sit) ? 'Chaque symbole ajouté' : 'Chaque étape'} multiplie ou divise le nombre par $${b}$. Divise plusieurs fois $${val}$ par $${b}$, jusqu'à obtenir $1$, et compte les divisions.` : `$${b}^n$ est le produit de $n$ facteurs égaux à $${b}$${c10 ? ' ; et $10^{-n} = \\frac{1}{10^n}$' : ' : divise plusieurs fois par ce nombre, et compte les divisions'}.`,
solution: c10 ? `${n < 0 ? `$${val}$ a son chiffre $1$ au rang $${-n}$ après la virgule` : `$${val}$ s'écrit avec un $1$ suivi de $${n}$ zéros`}, donc $${val} = 10^{${n}}$.\n**Conclusion :** $n = ${n}$.`
: `${forme === 1 ? `${/code/.test(sit) ? `Chaque symbole ajouté multiplie le nombre de codes par $${b}$` : /tournoi/.test(sit) ? 'Le nombre de joueurs est divisé par $2$ à chaque tour, jusqu\'à $1$' : `Le nombre est multiplié par $${b}$ à chaque étape`} : on cherche $n$ tel que $${b}^n = ${val}$.\n` : ''}${c > 1 ? `**Étape 1.** $${val} \\div ${c} = ${fT(P)}$, donc $${b}^n = ${fT(P)}$.\n**Étape 2.** ` : ''}$${Array(n).fill(b).join(' \\times ')} = ${fT(P)}$ : il y a $${n}$ facteurs.\n**Conclusion :** ${forme === 1 ? `le nombre cherché est $${n}$.` : `$n = ${n}$.`}`,
fautes: (c10 ? [{ a: -n, m: 'Le nombre donné est-il plus grand ou plus petit que $1$ ? Calcule $10^1$ et $10^{-1}$, puis compare.' }]
: [{ a: c * P / b, m: c > 1 ? `Occupe-toi d'abord du facteur $${c}$ : divise les deux membres par $${c}$. Cherche ensuite combien de facteurs $${b}$ contient le résultat.` : `Tu as divisé une seule fois par $${b}$. Continue à diviser par $${b}$ jusqu'à $1$, et compte les divisions.` },
{ a: c > 1 ? P : 0, m: 'C\'est la valeur de la puissance. On demande l\'exposant : combien y a-t-il de facteurs ?' }, { a: c > 1 ? P / b : 0, m: 'Tu as divisé une seule fois par ce nombre. Continue jusqu\'à obtenir $1$, et compte toutes les divisions.' }]).filter((x) => x.a && x.a !== n),
_v: { k: '4N3.expo', b, sit: forme === 1 }
});
}
const a = this.randChoice([2, 3, 5, 7]);
const p = this.randInt(2, 8), x = this.randInt(2, 9), s = p + x;
return Q({
title: 'Défi : exposant inconnu dans un produit',
statement: `Trouver l'entier $n$ tel que :\n$$${a}^n \\times ${a}^{${p}} = ${a}^{${s}}$$`,
answer: String(x),
hint1: `Une puissance de $${a}$ est un produit de facteurs égaux à $${a}$ : compte les facteurs de chaque côté de l'égalité.`,
hint2: `À gauche, il y a $n + ${p}$ facteurs égaux à $${a}$ ; à droite, il y en a $${s}$.`,
solution: `**Étape 1.** Le membre de gauche contient $n$ facteurs égaux à $${a}$, puis $${p}$ autres : $n + ${p}$ facteurs en tout.\n**Étape 2.** Le membre de droite en contient $${s}$, donc $n + ${p} = ${s}$.\n**Conclusion :** $n = ${s} - ${p} = ${x}$.`,
_v: { k: '4N3.eqProd', p, s }
});
},
() => {
const note = '**Pour aller plus loin** (formule générale, non exigible au collège).\n';
const kind = this.randChoice(['pp', 'combi', 'eqPP']);
if (kind === 'pp') {
const a = this.randChoice([2, 3, 5, 'a', 'y']);
const n = this.randInt(2, 6), m = this.randInt(2, 5);
return Q({
title: 'Pour aller plus loin : puissance d\'une puissance',
statement: `${note}Écrire sous la forme d'une seule puissance de $${a}$ :\n$$\\left(${a}^{${n}}\\right)^{${m}}$$\n**Quel est l'exposant obtenu ?**`,
answer: String(n * m),
hint1: `$\\left(${a}^{${n}}\\right)^{${m}}$ est un produit de $${m}$ facteurs tous égaux à $${a}^{${n}}$.`,
hint2: H2_PP,
solution: `**Étape 1.** $\\left(${a}^{${n}}\\right)^{${m}} = ${Array(m).fill(`${a}^{${n}}`).join(' \\times ')}$.\n**Étape 2.** On ajoute les $${m}$ exposants égaux à $${n}$, c'est-à-dire qu'on multiplie : $${n} \\times ${m} = ${n * m}$.\n**Conclusion :** $\\left(${a}^{${n}}\\right)^{${m}} = ${a}^{${n * m}}$, l'exposant est $${n * m}$.`,
_v: { k: '4N3.pp', n, m }
});
}
if (kind === 'combi') {
const a = this.randChoice([2, 3, 'a', 'x']);
const n = this.randInt(2, 6), m = this.randInt(2, 6), p = this.randInt(2, 4);
const q = Math.random() < 0.5 ? this.randInt(2, 5) : 0;
const k = (n + m) * p + q;
const expr = `\\left(${a}^{${n}} \\times ${a}^{${m}}\\right)^{${p}}${q ? ` \\times ${a}^{${q}}` : ''}`;
return Q({
title: 'Pour aller plus loin : calcul combiné avec les formules générales',
statement: `${note}Écrire sous la forme d'une seule puissance de $${a}$ :\n$$${expr}$$\n**Quel est l'exposant obtenu ?**`,
answer: String(k),
hint1: 'Commence par simplifier le produit entre parenthèses, puis applique la règle de la puissance d\'une puissance.',
hint2: `${H2_PROD_PAL} ${H2_PP}`,
solution: `**Étape 1 (parenthèse).** $${a}^{${n}} \\times ${a}^{${m}} = ${a}^{${n + m}}$.\n**Étape 2 (puissance d'une puissance).** $\\left(${a}^{${n + m}}\\right)^{${p}} = ${a}^{${(n + m) * p}}$.${q ? `\n**Étape 3 (produit).** $${a}^{${(n + m) * p}} \\times ${a}^{${q}} = ${a}^{${k}}$.` : ''}\n**Conclusion :** l'exposant est $${k}$.`,
_v: { k: '4N3.combi', n, m, p, q }
});
}
const a = this.randChoice([2, 3, 5, 7]);
const m = this.randInt(2, 5), x = this.randInt(2, 6), s = m * x;
return Q({
title: 'Pour aller plus loin : exposant inconnu dans une puissance de puissance',
statement: `${note}Trouver l'entier $n$ tel que :\n$$\\left(${a}^n\\right)^{${m}} = ${a}^{${s}}$$`,
answer: String(x),
hint1: 'Applique la règle de la puissance d\'une puissance au membre de gauche, puis compare les exposants.',
hint2: H2_PP,
solution: `**Étape 1.** $\\left(${a}^n\\right)^{${m}} = ${a}^{${m}n}$.\n**Étape 2.** On veut $${m}n = ${s}$.\n**Conclusion :** $n = ${s} \\div ${m} = ${x}$.`,
_v: { k: '4N3.eqPP', m, s }
});
}
]
};
return T[t];
},
_h4_base4N4(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['square_int', 'square_tens', 'square_neg', 'square_decimal', 'square_root_prop']);
if (subType === 'square_int') {
const forme = this.randInt(0, 2), dbl = Math.random() < 0.5, a = forme === 2 ? this.randInt(3, 9) : this.randInt(3, 15);
const ans = forme < 2 ? a * a : dbl ? 4 * a * a : 2 * a * a;
const sit = this.randChoice([
`Un parking a $${a}$ rangées de $${a}$ places.\n**Combien de places a-t-il ?**`, `Un verger a $${a}$ rangées de $${a}$ pommiers.\n**Combien de pommiers y a-t-il ?**`,
`Une mosaïque a $${a}$ lignes de $${a}$ carreaux.\n**Combien de carreaux contient-elle ?**`, `Une salle a $${a}$ rangs de $${a}$ chaises.\n**Combien de chaises y a-t-il ?**`]);
return this._h4_Q('4N4', 1, {
title: "Carré d'un nombre entier",
statement: forme === 0 ? `Calculer le carré du nombre $${a}$ :\n$$C = ${a}^2$$` : forme === 1 ? sit : dbl ? `Calculer le carré du double de $${a}$.` : `Calculer le double du carré de $${a}$.`,
answer: String(ans),
hint1: forme === 2 ? 'Lis l\'expression en partant de la fin : quel est le premier calcul à faire sur le nombre ?' : 'Élever au carré, c\'est multiplier le nombre par lui-même.',
hint2: forme === 2 ? (dbl ? 'On cherche d\'abord le double du nombre, puis on multiplie ce double par lui-même.' : 'On cherche d\'abord le carré du nombre, puis on le multiplie par $2$.') : `Ici, il faut calculer $${a} \\times ${a}$.`,
solution: forme < 2 ? `$$${a}^2 = ${a} \\times ${a} = ${a * a}$$` : dbl ? `**Le double.** $2 \\times ${a} = ${2 * a}$.\n**Le carré de ce double.** $${2 * a}^2 = ${2 * a} \\times ${2 * a} = ${ans}$.` : `**Le carré.** $${a}^2 = ${a * a}$.\n**Le double de ce carré.** $2 \\times ${a * a} = ${ans}$.`,
fautes: forme < 2 ? [{ a: 2 * a, m: forme ? 'Tu as additionné les deux nombres. Chaque ligne en contient autant : quelle opération donne le total ?' : 'Tu as multiplié par $2$. Mettre un nombre au carré, c\'est le multiplier par lui-même.' }, ...(forme && a !== 4 ? [{ a: 4 * a, m: 'As-tu compté ce qui est au bord ? On cherche le nombre total : une multiplication suffit.' }] : [])]
: [{ a: dbl ? 2 * a * a : 4 * a * a, m: 'Les deux calculs ne sont pas faits dans le bon ordre : relis la phrase en commençant par la fin.' }, { a: a * a, m: 'C\'est le carré du nombre. Il manque une étape : relis la phrase.' }, { a: 4 * a, m: 'Tu as multiplié deux fois par $2$. Un carré, c\'est un nombre multiplié par lui-même.' }].filter((x, i, l) => x.a !== ans && l.findIndex((y) => y.a === x.a) === i),
_v: { k: '4N4.lire', f: forme < 2 ? 'carre' : dbl ? 'carreDouble' : 'doubleCarre' }
});
} else if (subType === 'square_tens') {
const forme = this.randInt(0, 2), d = forme === 2 ? this.randInt(13, 35, [20, 30]) : this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, ...(forme ? [] : [20, 30, 40, 50, 60])]), k = 10 * d, ans = k * k, fT = (x) => this.formatThousands(x);
return this._h4_Q('4N4', 1, {
title: "Carré d'une dizaine entière",
statement: forme === 0 ? `Calculer le carré du nombre $${k}$ :\n$$D = ${k}^2$$` : forme === 1 ? `Un ${this.randChoice(d < 6 ? ['terrain', 'jardin'] : ['terrain', 'champ', 'parc'])} carré a un côté de $${k}$ m.\n**Quelle est son aire, en m² ?**` : `On sait que $${d}^2 = ${fT(d * d)}$.\n**En déduire la valeur de $${k}^2$.**`,
answer: String(ans),
hint1: 'Écris le nombre comme un produit par $10$, puis élève chaque facteur au carré.',
hint2: `$${k} \\times ${k} = ${d} \\times ${d} \\times 10 \\times 10$. Que vaut $10 \\times 10$ ?`,
solution: `$$${k}^2 = (${d} \\times 10)^2 = ${d}^2 \\times 100 = ${fT(d * d)} \\times 100 = ${fT(ans)}$$${forme === 1 ? `\nL'aire est $${fT(ans)}$ m².` : ''}`,
fautes: [...(d === 2 ? [] : [{ a: 2 * k, m: 'Tu as multiplié par $2$. Mettre un nombre au carré, c\'est le multiplier par lui-même.' }]), { a: ans / 10, m: 'Compte les zéros : chacun des deux facteurs se termine par un zéro.' }, { a: d * d, m: 'C\'est le carré du nombre sans son zéro. Chacun des deux facteurs contient aussi un facteur $10$.' }, ...(forme === 1 ? [{ a: 4 * k, m: 'C\'est le périmètre du carré. On demande son aire.' }] : [])].filter((x, i, l) => x.a !== ans && l.findIndex((y) => y.a === x.a) === i),
_v: { k: '4N4.lire', f: 'dizaine' }
});
} else if (subType === 'square_neg') {
const forme = this.randInt(0, 2), a = forme === 0 && Math.random() < 0.5 ? this.randChoice([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 20, 30, 40, 50]) : this.randInt(3, 12);
const c = this.roundNum(a * a), ans = forme === 2 ? -a : c, fd = (x) => this.formatDecimal(x);
return this._h4_Q('4N4', 1, {
title: "Carré d'un nombre négatif",
statement: forme === 0 ? `Calculer le nombre suivant (attention aux parenthèses) :\n$$N = (-${fd(a)})^2$$` : forme === 1 ? `Calculer $x^2$ pour $x = -${a}$.` : `Deux nombres ont pour carré $${c}$.\n**Donner celui qui est négatif.**`,
answer: String(ans),
hint1: forme === 2 ? 'Cherche d\'abord un nombre positif qui convient. Un autre nombre a le même carré : lequel ?' : 'Écris le carré sous forme de produit de deux facteurs égaux, en gardant les parenthèses.',
hint2: forme === 2 ? 'Deux nombres opposés ont le même carré.' : 'Le produit de deux nombres négatifs est positif.',
solution: `$$(-${fd(a)})^2 = (-${fd(a)}) \\times (-${fd(a)}) = ${fd(c)}$$${forme === 2 ? `\nLes deux nombres dont le carré est $${c}$ sont $${a}$ et $-${a}$ ; celui qui est négatif est $-${a}$.` : ''}`,
fautes: (forme === 2 ? [{ a, m: 'Ce nombre a bien ce carré. Relis la question en gras : quel nombre demande-t-on ?' }, { a: c / 2, m: 'Tu as pris la moitié. On cherche un nombre qui, multiplié par lui-même, donne ce carré.' }, { a: -c / 2, m: 'Tu as pris la moitié. On cherche un nombre qui, multiplié par lui-même, donne ce carré.' }]
: [{ a: -c, m: 'Le nombre négatif est multiplié par lui-même : quel est le signe du produit de deux nombres négatifs ?' }, { a: this.roundNum(2 * a), m: 'Tu as multiplié par $2$. Mettre un nombre au carré, c\'est le multiplier par lui-même.' }, { a: this.roundNum(-2 * a), m: 'Tu as multiplié par $2$. Mettre un nombre au carré, c\'est le multiplier par lui-même.' }]).filter((x) => x.a !== ans),
_v: { k: '4N4.lire', f: forme === 2 ? 'racineNeg' : 'carre' }
});
} else if (subType === 'square_decimal') {
const forme = this.randInt(0, 2), [objet, tailles] = this.randChoice([['Un carreau de carrelage', [0.2, 0.3, 0.4, 0.6]], ['Une dalle de jardin', [0.4, 0.5, 0.6]], ['Une table', [0.7, 0.8, 0.9, 1.1, 1.2]], ['Un tapis', [0.8, 0.9, 1.1, 1.2, 1.5, 2.5]], ['Un foulard', [0.5, 0.6, 0.7, 0.9]], ['Une fenêtre', [0.4, 0.6, 0.8, 1.2]]]);
const a = this.randChoice(forme === 1 ? tailles : [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 1.3, 1.5, ...(forme ? [] : [0.01, 0.03, 0.05, 0.11, 0.12, 2.5])]), c = this.roundNum(a * a), ans = forme === 2 ? a : c, fd = (x) => this.formatDecimal(x), dec = String(a).split('.')[1].length;
return this._h4_Q('4N4', 1, {
title: "Carré d'un nombre décimal",
statement: forme === 0 ? `Calculer la valeur exacte de :\n$$M = ${fd(a)}^2$$` : forme === 1 ? `${objet} de forme carrée a un côté de $${fd(a)}$ m.\n**Quelle est son aire, en m² ?**` : `Quel est le nombre positif dont le carré est égal à $${fd(c)}$ ?`,
answer: String(ans),
hint1: forme === 2 ? 'Oublie la virgule un instant : de quel nombre entier reconnais-tu le carré ? Place ensuite la virgule.' : 'Multiplie comme avec des entiers, puis place la virgule.',
hint2: forme === 2 ? `Contrôle ta réponse en la multipliant par elle-même : tu dois retrouver $${fd(c)}$.` : `Chaque facteur a ${dec > 1 ? 'deux chiffres' : 'un chiffre'} après la virgule : combien le produit en a-t-il ?`,
solution: forme === 2 ? `$${fd(a)} \\times ${fd(a)} = ${fd(c)}$ et $${fd(a)}$ est positif.\n**Conclusion :** le nombre cherché est $${fd(a)}$.` : `$$${fd(a)}^2 = ${fd(a)} \\times ${fd(a)} = ${fd(c)}$$${forme === 1 ? `\nL'aire est $${fd(c)}$ m².` : ''}`,
fautes: (forme === 2 ? [{ a: c / 2, m: 'Tu as pris la moitié. On cherche un nombre qui, multiplié par lui-même, donne ce carré.' }, { a: a * 10, m: 'Multiplie ta réponse par elle-même, en comptant les chiffres après la virgule : retrouves-tu le nombre de l\'énoncé ?' }, { a: a / 10, m: 'Multiplie ta réponse par elle-même, en comptant les chiffres après la virgule : retrouves-tu le nombre de l\'énoncé ?' }]
: [{ a: 2 * a, m: a === 0.2 ? 'Un carré est le produit de deux facteurs égaux. Calcule sans la virgule, puis compte les chiffres après la virgule dans les deux facteurs.' : 'Tu as multiplié par $2$. Mettre un nombre au carré, c\'est le multiplier par lui-même.' }, ...(forme ? [{ a: 4 * a, m: 'C\'est le périmètre du carré. On demande son aire.' }] : []), ...[10, 100, 0.1].map((x) => ({ a: c * x, m: 'Vérifie la place de la virgule : le produit a autant de chiffres après la virgule que les deux facteurs réunis.' }))]).map((x) => ({ a: this.roundNum(x.a), m: x.m })).filter((x, i, l) => x.a !== ans && l.findIndex((y) => y.a === x.a) === i),
_v: { k: '4N4.lire', f: forme === 2 ? 'racine' : 'carre' }
});
} else {
const a = this.randInt(7, 35);
return {
chapterId: '4N4',
tier: 1,
title: "Propriété du carré d'une racine carrée",
statement: `Calculer la valeur exacte du nombre suivant :\n$$P = (\\sqrt{${a}})^2$$`,
type: "exact",
answer: String(a),
hint1: "Pour tout nombre positif $a$, la racine carrée $\\sqrt{a}$ au carré redonne $a$ : $(\\sqrt{a})^2 = a$.",
solution: `$$(\\sqrt{${a}})^2 = ${a}$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['exact_sqrt', 'sqrt_tens', 'sqrt_pythagorean', 'sqrt_framing']);
if (subType === 'exact_sqrt') {
const forme = this.randChoice([0, 0, 1, 2]), [m, n] = this.randChoice([[2, 3], [2, 5], [2, 7], [3, 4], [3, 5], [2, 9], [4, 5], [2, 8], [3, 7], [5, 6], [2, 6], [3, 10], [4, 10]]);
const r = forme === 0 ? this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 20, 25, 30]) : forme === 1 ? this.randInt(17, 49) : m * n, sq = r * r;
return this._h4_Q('4N4', 2, {
title: "Racine carrée exacte",
statement: `Calculer la racine carrée exacte suivante :\n$$R = \\sqrt{${forme === 0 ? sq : forme === 1 ? `${r}^2` : `${m * m} \\times ${n * n}`}}$$`,
answer: String(r),
hint1: forme === 0 ? 'Cherche parmi les carrés que tu connais celui qui est égal au nombre sous le radical.' : forme === 1 ? 'Inutile de calculer ce carré : relis la définition de la racine carrée.' : 'Le trait du radical joue le rôle de parenthèses : calcule d\'abord le produit, ou reconnais deux carrés.',
hint2: 'La racine carrée d\'un nombre positif est le nombre positif dont le carré est égal à ce nombre.',
solution: forme === 0 ? `Comme $${r}^2 = ${sq}$ et que $${r}$ est positif, on a :\n$$\\sqrt{${sq}} = ${r}$$` : forme === 1 ? `$\\sqrt{${r}^2}$ est le nombre positif dont le carré est $${r}^2$ : c'est $${r}$.\n$$\\sqrt{${r}^2} = ${r}$$` : `$${m * m} \\times ${n * n} = ${sq}$, et $${r}^2 = ${sq}$ :\n$$\\sqrt{${m * m} \\times ${n * n}} = \\sqrt{${sq}} = ${r}$$`,
fautes: [
...(forme === 1 ? [{ a: r * r, m: 'C\'est le nombre écrit sous le radical. Il reste à prendre sa racine carrée.' }, { a: 2 * r, m: 'L\'exposant $2$ ne veut pas dire « multiplié par $2$ ». Et la racine carrée défait le carré.' }, { a: r / 2, m: 'Prendre la racine carrée, ce n\'est pas diviser par $2$. Relis la définition.' }]
: [{ a: sq / 2, m: 'Tu as pris la moitié. La racine carrée est le nombre positif qui, multiplié par lui-même, donne le nombre de départ.' }, { a: sq / 4, m: 'Tu as divisé par $4$. On cherche le nombre positif qui, multiplié par lui-même, donne le nombre de départ.' }]),
...(forme === 2 ? [{ a: sq, m: 'C\'est le nombre écrit sous le radical. Il reste à prendre sa racine carrée.' }, { a: m + n, m: 'Tu as additionné les deux racines carrées, mais le signe sous le radical est $\\times$.' }] : []),
{ a: -r, m: 'Son carré convient, mais une racine carrée n\'est jamais négative.' }
].filter((x, i, l) => x.a !== r && l.findIndex((y) => y.a === x.a) === i), _v: { k: '4N4.lire', f: 'exacte' }
});
} else if (subType === 'sqrt_tens') {
const forme = this.randInt(0, 2), d = forme === 2 ? this.randInt(13, 35, [20, 30]) : this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, ...(forme ? [] : [1, 20, 30])]), r = 10 * d, sq = r * r, fT = (x) => this.formatThousands(x);
return this._h4_Q('4N4', 2, {
title: "Racine carrée d'une centaine entière",
statement: forme === 0 ? `Calculer la racine carrée exacte :\n$$K = \\sqrt{${fT(sq)}}$$` : forme === 1 ? `Un ${this.randChoice(d < 6 ? ['terrain', 'jardin'] : ['terrain', 'champ', 'parc'])} carré a une aire de $${fT(sq)}$ m².\n**Quelle est la longueur de son côté, en mètres ?**` : `On sait que $${d}^2 = ${fT(d * d)}$.\n**En déduire la valeur de $\\sqrt{${fT(sq)}}$.**`,
answer: String(r),
hint1: 'Cherche un nombre terminé par un zéro : son carré se termine par deux zéros.',
hint2: `$${fT(sq)} = ${fT(d * d)} \\times 100$, et $100 = 10 \\times 10$.`,
solution: `$${fT(sq)} = ${fT(d * d)} \\times 100 = ${d}^2 \\times 10^2 = ${r}^2$, et $${r}$ est positif :\n$$\\sqrt{${fT(sq)}} = ${r}$$${forme === 1 ? `\nLe côté mesure $${r}$ m.` : ''}`,
fautes: [{ a: sq / 2, m: 'Tu as pris la moitié. La racine carrée est le nombre positif qui, multiplié par lui-même, donne le nombre de départ.' }, { a: d, m: 'Mets ta réponse au carré : retrouves-tu les deux zéros du nombre de départ ?' }, { a: r * 10, m: 'Mets ta réponse au carré : elle se termine par deux zéros, donc son carré se termine par quatre zéros.' }, ...(forme === 1 ? [{ a: sq / 4, m: 'Tu as divisé l\'aire par $4$. On divise par $4$ quand on connaît le périmètre, pas l\'aire.' }] : [])].filter((x, i, l) => x.a !== r && l.findIndex((y) => y.a === x.a) === i),
_v: { k: '4N4.lire', f: 'exacte' }
});
} else if (subType === 'sqrt_pythagorean') {
const trip = this.getPythagoreanTriple(false);
return {
chapterId: '4N4',
tier: 2,
title: "Racine carrée d'une somme de carrés",
statement: `Calculer la valeur exacte de l'expression :\n$$H = \\sqrt{${trip.a}^2 + ${trip.b}^2}$$`,
type: "exact",
answer: String(trip.c),
hint1: `Calcule d'abord chaque carré sous la racine : $${trip.a}^2 = ${trip.a * trip.a}$ et $${trip.b}^2 = ${trip.b * trip.b}$, puis additionne.`,
solution: `$$H = \\sqrt{${trip.a * trip.a} + ${trip.b * trip.b}} = \\sqrt{${trip.c * trip.c}} = ${trip.c}$$`
};
} else {
let val = this.randInt(5, 120);
while (Number.isInteger(Math.sqrt(val))) {
val = this.randInt(5, 120);
}
const low = Math.floor(Math.sqrt(val));
const high = low + 1;
const correct = `Entre ${low} et ${high}`;
const wrong1 = `Entre ${low - 1} et ${low}`;
const wrong2 = `Entre ${high} et ${high + 1}`;
const wrong3 = `Entre ${low + 2} et ${high + 2}`;
const opts = this.shuffle([correct, wrong1, wrong2, wrong3]);
return {
chapterId: '4N4',
tier: 2,
title: "Encadrement d'une racine carrée",
statement: `Entre quels entiers consécutifs se situe le nombre $\\sqrt{${val}}$ ?`,
type: "mcq",
options: opts,
answer: correct,
correctIndex: opts.indexOf(correct),
hint1: `Trouve les carrés parfaits encadrant ${val} : $${low}^2 = ${low * low} < ${val} < ${high * high} = ${high}^2$.`,
solution: `Comme $${low}^2 = ${low * low} < ${val} < ${high * high} = ${high}^2$, on en déduit que $${low} < \\sqrt{${val}} < ${high}$.`
};
}
} else if (t === 3) {
const subType = this.randChoice(['sum_diff', 'diff_under_root']);
if (subType === 'sum_diff') {
const a = this.randInt(2, 12);
const b = this.randInt(3, 15);
const c = this.randInt(1, a + b - 1);
const ans = a + b - c;
return {
chapterId: '4N4',
tier: 3,
title: "Somme et différence de racines carrées",
statement: `Calculer la valeur exacte de l'expression :\n$$S = \\sqrt{${a * a}} + \\sqrt{${b * b}} - \\sqrt{${c * c}}$$`,
type: "exact",
answer: String(ans),
hint1: `Calcule séparément chaque racine carrée : $\\sqrt{${a * a}} = ${a}$, $\\sqrt{${b * b}} = ${b}$, $\\sqrt{${c * c}} = ${c}$.`,
solution: `$$S = \\sqrt{${a * a}} + \\sqrt{${b * b}} - \\sqrt{${c * c}} = ${a} + ${b} - ${c} = ${a + b} - ${c} = ${ans}$$`
};
} else {
const trip = this.getPythagoreanTriple(false);
return {
chapterId: '4N4',
tier: 3,
title: "Racine carrée d'une différence de carrés",
statement: `Calculer la valeur exacte de l'expression :\n$$D = \\sqrt{${trip.c}^2 - ${trip.a}^2}$$`,
type: "exact",
answer: String(trip.b),
hint1: `Calcule $${trip.c}^2 = ${trip.c * trip.c}$ et $${trip.a}^2 = ${trip.a * trip.a}$, puis la différence sous la racine.`,
solution: `$$D = \\sqrt{${trip.c * trip.c} - ${trip.a * trip.a}} = \\sqrt{${trip.b * trip.b}} = ${trip.b}$$`
};
}
} else {
const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [15, 20, 25], [7, 24, 25], [10, 24, 26]];
const [l1, l2, A] = this.randChoice(triples);
const swap = Math.random() < 0.5;
const R = swap ? l1 : l2;
const B = swap ? l2 : l1;
const s1 = this.randInt(2, 15);
const s2 = this.randInt(2, 15, [s1]);
const k1 = this.randInt(1, 3);
const k2 = this.randInt(2, 4);
const op1 = this.randChoice(['+', '-']);
const op2 = this.randChoice(['+', '-']);
const t1 = k1 * s1;
const t2 = k2 * s2;
const ans = R + (op1 === '+' ? t1 : -t1) + (op2 === '+' ? t2 : -t2);
const kStr = (k) => (k === 1 ? '' : `${k}`);
const expr = `\\sqrt{${A}^2 - ${B}^2} ${op1} ${kStr(k1)}\\sqrt{${s1 * s1}} ${op2} ${kStr(k2)}\\sqrt{${s2 * s2}}`;
const t1Str = k1 === 1 ? `${s1}` : `${k1} \\times ${s1}`;
return {
chapterId: '4N4',
tier: 4,
title: "Défi : Opérations combinées sous le radical et priorités",
statement: `Calculer la valeur exacte du nombre :\n$$E = ${expr}$$`,
type: "exact",
answer: String(ans),
hint1: "Calcule d'abord l'opération à l'intérieur du premier radical avant d'en extraire la racine carrée.",
solution: `1. Calcul sous le premier radical :\n$$\\sqrt{${A}^2 - ${B}^2} = \\sqrt{${A * A} - ${B * B}} = \\sqrt{${R * R}} = ${R}$$\n2. Autres termes : $\\sqrt{${s1 * s1}} = ${s1}$ et $\\sqrt{${s2 * s2}} = ${s2}$.\n$$E = ${R} ${op1} ${t1Str} ${op2} ${k2} \\times ${s2} = ${R} ${op1} ${t1} ${op2} ${t2} = ${ans}$$`
}; }
},
_h4_fams4N4(t) {
const Q = o => this._h4_Q('4N4', t, o);
const fd = v => this.formatDecimal(v);
const DEF = 'Définition : pour un nombre $a \\ge 0$, $\\sqrt{a}$ est le nombre **positif** dont le carré est égal à $a$ : $(\\sqrt{a})^2 = a$.';
const SQ = 'Les carrés parfaits sont les carrés des nombres entiers : il faut connaître par cœur ceux des entiers de zéro à douze.';
const nonCarre = (min, max) => { let N; do { N = this.randInt(min, max); } while (Number.isInteger(Math.sqrt(N))); return N; };
const ecran = x => (Math.floor(x * 1000) / 1000).toFixed(3).replace('.', '{,}');
const T = {
1: [
() => {
const forme = this.randChoice(['cherche', 'entre', 'entre', 'situation', 'situation', 'situation', 'intrus']);
const r = this.randInt(forme === 'cherche' ? 2 : 3, 12), N = r * r;
const carre = (x) => Number.isInteger(Math.sqrt(x));
const encadre = (x) => { const a = Math.floor(Math.sqrt(x)); return `$${a * a} < ${x} < ${(a + 1) * (a + 1)}$`; };
const AUCUN = 'Récite les carrés parfaits : ce nombre tombe entre deux carrés qui se suivent. Il n\'est donc le carré d\'aucun entier.';
const hint1 = 'Pour chaque nombre, cherche un entier qui, multiplié par lui-même, le donne : compare-le aux carrés que tu connais.';
if (forme === 'intrus') {
const trois = this.shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 3).map((x) => x * x);
const x = this.randChoice([8, 10, 12, 15, 18, 20, 24, 27, 32, 40, 48, 50, 63, 72, 80, 90, 99, 110, 120, 125, 140]);
return this._h4_mcq('4N4', t, {
title: 'Reconnaître un carré parfait',
statement: 'Trois de ces nombres sont des carrés parfaits (des carrés de nombres entiers).\n**Lequel n\'en est pas un ?**',
hint1, hint2: SQ,
solution: `${trois.map((n) => `$${n} = ${Math.sqrt(n)}^2$`).join(' ; ')} : ces trois nombres sont des carrés parfaits.\nEn revanche, ${encadre(x)} : $${x}$ est strictement compris entre les carrés de deux entiers consécutifs.\n**Conclusion :** $${x}$ n'est pas un carré parfait.`,
fautes: trois.map((n) => ({ a: String(n), m: 'Ce nombre est un carré parfait : trouve l\'entier qui, multiplié par lui-même, le donne.' })),
_v: { k: '4N4.estCarre', non: true }
}, String(x), trois.map(String));
}
let lo = 0, hi = 0;
if (forme !== 'cherche') do { lo = this.randInt((r - 1) * (r - 1) + 1, N - 1); hi = this.randInt(N + 1, (r + 1) * (r + 1) - 1); } while (hi - lo < 4);
const dedans = Array.from({ length: Math.max(0, hi - lo + 1) }, (_, i) => lo + i);
const pieges = this.shuffle((forme === 'cherche' ? [N - 1, N + 1, N + 2, N + r, 2 * r, 10 * r] : dedans).filter((x, i, a) => x > 1 && x !== N && !carre(x) && a.indexOf(x) === i)).slice(0, 3);
const [cadre, demande, quoi] = this.randChoice([
['Un carreleur assemble des carreaux carrés identiques pour former un grand carré plein, sans en couper.', 'Combien de carreaux peut-il avoir utilisés ?', 'carreaux'],
['Des élèves se rangent en carré dans la cour : il y a autant de rangs que d\'élèves par rang.', 'Combien d\'élèves peut-il y avoir ?', 'élèves'],
['Un jardinier plante des salades en carré : il y a autant de rangées que de salades par rangée.', 'Combien de salades peut-il avoir plantées ?', 'salades'],
['Un jeu se joue sur un plateau carré, avec autant de lignes que de colonnes. Chaque croisement d\'une ligne et d\'une colonne est une case.', 'Combien de cases ce plateau peut-il avoir ?', 'cases'],
['Un pâtissier range des macarons en carré sur un plateau : il y a autant de rangées que de macarons par rangée.', 'Combien de macarons peut-il avoir rangés ?', 'macarons']
]);
return this._h4_mcq('4N4', t, {
title: 'Reconnaître un carré parfait',
statement: forme === 'cherche' ? 'Parmi ces nombres, lequel est un carré parfait (c\'est-à-dire le carré d\'un nombre entier) ?'
: forme === 'entre' ? `Entre $${lo}$ et $${hi}$, il y a un seul carré parfait (carré d'un nombre entier).\n**Lequel ?**`
: `${cadre} Le nombre ${quoi === 'élèves' ? 'd\'' : 'de '}${quoi} est compris entre $${lo}$ et $${hi}$.\n**${demande}**`,
hint1: forme === 'situation' ? 'Le nombre total est le produit de deux nombres entiers. Que sait-on de ces deux nombres ?' : hint1,
hint2: SQ,
solution: `$${r} \\times ${r} = ${N}$, donc $${N} = ${r}^2$ : **$${N}$ est un carré parfait** et $\\sqrt{${N}} = ${r}$.\nLes autres nombres proposés sont strictement compris entre les carrés de deux entiers consécutifs : ${pieges.map(encadre).join(' ; ')}. Aucun n'est donc le carré d'un entier.${forme === 'situation' ? `\n**Conclusion :** il peut y avoir $${N}$ ${quoi}, en $${r}$ rangées de $${r}$.` : ''}`,
fautes: pieges.map((x) => ({ a: String(x), m: forme === 'situation' ? 'Essaie de former un carré avec ce nombre : trouves-tu un entier qui, multiplié par lui-même, le donne ?' : AUCUN })),
_v: { k: '4N4.estCarre', N }
}, String(N), pieges.map(String));
},
() => {
const forme = this.randInt(0, 2), r = forme === 1 ? this.randChoice([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2]) : this.randInt(forme ? 3 : 1, forme ? 15 : 12), N = this.roundNum(r * r), ans = forme === 2 ? N : r;
return Q({
title: 'Définition de la racine carrée',
statement: forme === 2 ? `La racine carrée d'un nombre positif $a$ est égale à $${r}$ : $\\sqrt{a} = ${r}$.\n**Quel est ce nombre $a$ ?**` : `Quel est le nombre positif dont le carré est égal à $${fd(N)}$ ?\n(On le note $\\sqrt{${fd(N)}}$.)`,
answer: String(ans),
hint1: forme === 2 ? 'Relis la définition : quel lien y a-t-il entre un nombre positif et le carré de sa racine carrée ?' : forme === 1 ? 'Oublie la virgule un instant : de quel entier reconnais-tu le carré ? Place ensuite la virgule.' : `Cherche dans la liste des carrés parfaits quel entier, multiplié par lui-même, donne $${N}$.`,
hint2: forme === 2 ? DEF : `${DEF} ${SQ}`,
solution: forme === 2 ? `Par définition, $\\sqrt{a}$ est le nombre positif dont le carré est $a$ :\n$$a = (\\sqrt{a})^2 = ${r}^2 = ${N}$$` : `On cherche le nombre positif $x$ tel que $x^2 = ${fd(N)}$.\nComme $${fd(r)} \\times ${fd(r)} = ${fd(N)}$ et que $${fd(r)}$ est positif, on a $$\\sqrt{${fd(N)}} = ${fd(r)}$$`,
fautes: (forme === 2 ? [{ a: Math.sqrt(r), m: `Tu as pris la racine carrée de $${r}$. Or $${r}$ est déjà la racine carrée du nombre cherché.` }, { a: 2 * r, m: 'Tu as multiplié par $2$. Ici, il faut défaire une racine carrée : quelle opération le permet ?' }, { a: r / 2, m: 'Tu as pris la moitié. Ici, il faut défaire une racine carrée : quelle opération le permet ?' }]
: [{ a: N / 2, m: 'Tu as pris la moitié. La racine carrée est le nombre positif qui, multiplié par lui-même, donne le nombre de départ.' }, { a: N * N, m: 'Tu as mis ce nombre au carré. Ici, il faut faire le chemin inverse.' }, { a: -r, m: 'Son carré convient, mais relis l\'énoncé : une racine carrée n\'est jamais négative.' }, ...(forme ? [{ a: r * 10, m: 'Multiplie ta réponse par elle-même, en comptant les chiffres après la virgule : retrouves-tu le nombre de l\'énoncé ?' }, { a: r / 10, m: 'Multiplie ta réponse par elle-même, en comptant les chiffres après la virgule : retrouves-tu le nombre de l\'énoncé ?' }] : [])]).map((x) => ({ a: this.roundNum(x.a, 4), m: x.m })).filter((x, i, l) => x.a !== ans && Number.isInteger(1000 * x.a) && l.findIndex((y) => y.a === x.a) === i),
_v: { k: '4N4.lire', f: forme === 2 ? 'aDeRacine' : 'racine' }
});
},
() => {
const N = nonCarre(5, 150), r = Math.floor(Math.sqrt(N));
return Q({
title: 'Trouver le carré parfait juste en dessous',
statement: `Quel est le plus grand carré parfait inférieur à $${N}$ ?`,
answer: String(r * r),
hint1: `Récite les carrés parfaits dans l'ordre et arrête-toi juste avant de dépasser $${N}$.`,
hint2: `Tu cherches l'entier $n$ tel que $n^2 < ${N} < (n + 1)^2$ : la réponse est alors $n^2$. ${SQ}`,
solution: `$${r}^2 = ${r * r}$ et $${r + 1}^2 = ${(r + 1) * (r + 1)}$.\nComme $${r * r} < ${N} < ${(r + 1) * (r + 1)}$, il n'y a aucun carré parfait entre $${r * r}$ et $${N}$.\n**Conclusion :** le plus grand carré parfait inférieur à $${N}$ est $${r * r}$.`,
_v: { k: '4N4.carrePrec', N }
});
}
],
2: [
() => {
let N; do { N = this.randInt(5, 150); } while (Number.isInteger(Math.sqrt(N)));
const n = Math.floor(Math.sqrt(N));
return Q({
title: 'Encadrer une racine carrée entre deux entiers',
statement: `Le nombre $\\sqrt{${N}}$ est compris entre deux entiers consécutifs $n$ et $n + 1$ :\n$$n < \\sqrt{${N}} < n + 1$$\n**Quelle est la valeur de $n$ ?**`,
answer: String(n),
hint1: `Cherche les deux carrés parfaits consécutifs qui encadrent $${N}$.`,
hint2: `Si $a^2 < N < b^2$ avec $a$ et $b$ positifs, alors $a < \\sqrt{N} < b$ (la racine carrée conserve l'ordre). ${SQ}`,
solution: `**Étape 1.** $${n}^2 = ${n * n}$ et $${n + 1}^2 = ${(n + 1) * (n + 1)}$, donc $${n * n} < ${N} < ${(n + 1) * (n + 1)}$.\n**Étape 2.** On en déduit $${n} < \\sqrt{${N}} < ${n + 1}$.\n**Conclusion :** $n = ${n}$.`,
_v: { k: '4N4.encadrer', N }
});
},
() => {
const N = nonCarre(5, 150);
const approx = this.roundNum(Math.sqrt(N), 1);
const cm = s => `$${s}$ cm`;
return this._h4_mcq('4N4', t, {
title: 'Valeur exacte du côté d\'un carré',
statement: `Un carré a une aire de $${N}$ cm².\n**Quelle est la valeur exacte de la longueur de son côté ?**`,
hint1: 'Le côté d\'un carré est le nombre positif dont le carré est égal à l\'aire.',
hint2: 'L\'aire n\'est pas ici un carré parfait : la valeur exacte s\'écrit avec le symbole racine carrée. Un nombre arrondi n\'est qu\'une valeur approchée.',
solution: `Le côté $c$ est positif et $c^2 = ${N}$, donc $c = \\sqrt{${N}}$ cm.\nComme $${N}$ n'est pas un carré parfait, $${fd(approx)}$ cm n'est qu'une valeur approchée : $${fd(approx)}^2 = ${fd(this.roundNum(approx * approx, 2))}$, qui n'est pas égal à $${N}$.\n**Conclusion :** la valeur exacte du côté est $\\sqrt{${N}}$ cm.`,
_v: { k: '4N4.coteExact', N }
}, cm(`\\sqrt{${N}}`), [cm(fd(this.roundNum(N / 2))), cm(fd(this.roundNum(N / 4))), cm(fd(approx))]);
},
() => {
const N = nonCarre(5, 150), r = Math.floor(Math.sqrt(N));
const n = this.randChoice([r, r + 1]);
const plusGrand = N > n * n;
const opt = s => `$\\sqrt{${N}} ${s} ${n}$`;
return this._h4_mcq('4N4', t, {
title: 'Comparer une racine carrée et un entier',
statement: `Comparer les nombres $\\sqrt{${N}}$ et $${n}$.`,
hint1: 'Deux nombres positifs sont rangés dans le même ordre que leurs carrés : compare les carrés de ces deux nombres.',
hint2: `Par définition, $(\\sqrt{${N}})^2 = ${N}$ : il reste à calculer le carré de $${n}$ et à comparer.`,
solution: `On compare les carrés de ces deux nombres positifs : $(\\sqrt{${N}})^2 = ${N}$ et $${n}^2 = ${n * n}$.\nOr $${N} ${plusGrand ? '>' : '<'} ${n * n}$, et deux nombres positifs sont rangés dans le même ordre que leurs carrés.\n**Conclusion :** $\\sqrt{${N}} ${plusGrand ? '>' : '<'} ${n}$.`,
_v: { k: '4N4.comparer', N, n }
}, opt(plusGrand ? '>' : '<'), [opt(plusGrand ? '<' : '>'), opt('=')]);
}
],
3: [
() => {
const c = this.randInt(3, 15), A = c * c;
const what = this.randChoice(['côté', 'périmètre']);
const v = what === 'côté' ? c : 4 * c;
return Q({
title: 'Problème : du carré à son côté',
statement: `Un jardin carré a une aire de $${A}$ m².\n**${what === 'côté' ? 'Quelle est la longueur de son côté' : 'Quel est son périmètre'} (en m) ?**`,
answer: String(v),
hint1: `Si le côté mesure $c$, l'aire vaut $c \\times c$ : cherche le nombre positif dont le carré est $${A}$.${what === 'périmètre' ? ' Calcule ensuite le périmètre.' : ''}`,
hint2: `Aire d'un carré de côté $c$ : $c^2$, donc $c = \\sqrt{\\text{aire}}$. Périmètre d'un carré : $4 \\times c$.`,
solution: `**Étape 1 (côté).** $c^2 = ${A}$ et $c > 0$, donc $c = \\sqrt{${A}} = ${c}$ m.${what === 'périmètre' ? `\n**Étape 2 (périmètre).** $4 \\times ${c} = ${4 * c}$ m.` : ''}\n**Conclusion :** ${what === 'côté' ? `le côté mesure ${c} m` : `le périmètre est ${4 * c} m`}.`,
_v: { k: '4N4.carre', A, what }
});
},
() => {
const a = this.randInt(2, 60), b = a + this.randInt(30, 120);
let cnt = 0; const list = [];
for (let k = 0; k * k <= b; k++) if (k * k >= a) { cnt++; list.push(k * k); }
return Q({
title: 'Compter les carrés parfaits d\'un intervalle',
statement: `Combien y a-t-il de carrés parfaits compris entre $${a}$ et $${b}$ (bornes incluses) ?`,
answer: String(cnt),
hint1: `Encadre $\\sqrt{${a}}$ et $\\sqrt{${b}}$ : les carrés cherchés sont les carrés des entiers situés entre ces deux racines.`,
hint2: 'Pour des nombres positifs, $a \\le n^2 \\le b$ équivaut à $\\sqrt{a} \\le n \\le \\sqrt{b}$ : on compte les entiers $n$ dans cet intervalle.',
solution: `Les carrés parfaits compris entre $${a}$ et $${b}$ sont : $${list.join(' ; ')}$.\n**Conclusion :** il y en a $${cnt}$.`,
_v: { k: '4N4.compte', a, b }
});
},
() => {
const N = nonCarre(5, 150), n = Math.floor(Math.sqrt(N));
return Q({
title: 'Problème : encadrer le côté d\'un carré',
statement: `Une dalle carrée a une aire de $${N}$ dm². La longueur $c$ de son côté, en dm, vérifie :\n$$n < c < n + 1 \\quad \\text{avec } n \\text{ entier}$$\n**Quelle est la valeur de $n$ ?**`,
answer: String(n),
hint1: `Le côté est le nombre positif tel que $c^2 = ${N}$ : cherche entre quels carrés parfaits consécutifs se trouve $${N}$.`,
hint2: `On a $c = \\sqrt{${N}}$. Si $a^2 < ${N} < b^2$ avec $a$ et $b$ entiers positifs, alors $a < \\sqrt{${N}} < b$.`,
solution: `**Étape 1.** $c^2 = ${N}$ et $c > 0$, donc $c = \\sqrt{${N}}$ dm.\n**Étape 2.** $${n}^2 = ${n * n}$ et $${n + 1}^2 = ${(n + 1) * (n + 1)}$, donc $${n * n} < ${N} < ${(n + 1) * (n + 1)}$.\n**Étape 3.** On en déduit $${n} < \\sqrt{${N}} < ${n + 1}$.\n**Conclusion :** $n = ${n}$.`,
_v: { k: '4N4.encadrer', N }
});
},
() => {
let N, v;
do { N = nonCarre(2, 200); v = Math.round(Math.sqrt(N) * 10) / 10; } while (Number.isInteger(v));
const s = Math.sqrt(N), c = Math.floor(s * 100) % 10;
return Q({
title: 'Valeur approchée d\'une racine carrée à la calculatrice',
statement: `À l'aide de la calculatrice, donner la valeur approchée de $\\sqrt{${N}}$ **arrondie au dixième**.`,
answer: String(v),
hint1: 'Affiche la racine carrée à la calculatrice, puis regarde le chiffre des centièmes pour savoir comment arrondir.',
hint2: 'Si le chiffre des centièmes est 5 ou plus, on ajoute 1 au chiffre des dixièmes ; sinon, on le garde. On ne garde qu\'un seul chiffre après la virgule.',
solution: `La calculatrice affiche $\\sqrt{${N}} \\approx ${ecran(s)}\\ldots$\nLe chiffre des centièmes est $${c}$ : ${c >= 5 ? `il est supérieur ou égal à 5, donc on ajoute 1 au chiffre des dixièmes` : `il est inférieur à 5, donc on garde le chiffre des dixièmes`}.\n**Conclusion :** $\\sqrt{${N}} \\approx ${fd(v)}$ (arrondi au dixième).`,
_v: { k: '4N4.arrondi', N }
});
}
],
4: [
() => {
let N, a;
do { N = this.randInt(3, 99); a = Math.floor(Math.sqrt(N) * 10) / 10; } while (Number.isInteger(Math.sqrt(N)) || Number.isInteger(a));
const lo = this.roundNum(a * a, 4), hi = this.roundNum((a + 0.1) * (a + 0.1), 4);
return Q({
title: 'Défi : encadrer une racine carrée au dixième',
statement: `On cherche le nombre décimal $a$, avec **un seul chiffre après la virgule**, tel que :\n$$a < \\sqrt{${N}} < a + 0{,}1$$\n**Donner $a$** (la calculatrice est autorisée pour calculer des carrés, mais pas la touche racine).`,
answer: String(a),
hint1: `Commence par encadrer $\\sqrt{${N}}$ entre deux entiers, puis teste les carrés des nombres à un chiffre après la virgule compris entre ces deux entiers.`,
hint2: `Pour des nombres positifs, $a < b$ équivaut à $a^2 < b^2$. Il suffit donc de trouver $a$ tel que $a^2 < ${N} < (a + 0{,}1)^2$.`,
solution: `**Étape 1.** $${Math.floor(a)}^2 = ${Math.floor(a) ** 2}$ et $${Math.floor(a) + 1}^2 = ${(Math.floor(a) + 1) ** 2}$, donc $\\sqrt{${N}}$ est entre $${Math.floor(a)}$ et $${Math.floor(a) + 1}$.\n**Étape 2.** On teste les dixièmes : $${fd(a)}^2 = ${fd(lo)}$ et $${fd(this.roundNum(a + 0.1))}^2 = ${fd(hi)}$.\n**Étape 3.** Comme $${fd(lo)} < ${N} < ${fd(hi)}$, on a $${fd(a)} < \\sqrt{${N}} < ${fd(this.roundNum(a + 0.1))}$.\n**Conclusion :** $a = ${fd(a)}$.`,
_v: { k: '4N4.dixieme', N }
});
},
() => {
const forme = this.randInt(0, 3), L = this.randChoice(forme === 3 ? [[2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 5, 14, 15], [2, 10, 11, 15], [8, 9, 12, 17], [4, 6, 12, 14], [6, 10, 15, 19], [4, 5, 20, 21]]
: [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [10, 24, 26], [15, 20, 25], [20, 21, 29], [12, 35, 37], [18, 24, 30]]);
const r = L[L.length - 1], c = L.slice(0, -1), A = c.map((x) => x * x), ans = forme === 2 ? c[0] : r, som = A.reduce((x, y) => x + y, 0), plus = (l) => l.join(' + ');
const fT = (x) => this.formatThousands(x), naif = forme === 2 ? r - c[1] : c.reduce((x, y) => x + y, 0), aire = forme === 2 ? A[0] : som, tous = forme === 3 ? 'trois' : 'deux';
return Q({
title: 'Défi : carré dont l\'aire est une somme d\'aires',
statement: forme === 2 ? `L'aire d'un grand carré est égale à la **somme** des aires de deux carrés plus petits. Le grand carré a une aire de $${fT(r * r)}$ cm², et l'un des petits a une aire de $${fT(A[1])}$ cm².\n**Quelle est la longueur (en cm) du côté de l'autre petit carré ?**`
: `${forme === 3 ? 'Trois' : 'Deux'} carrés ont pour ${forme === 1 ? 'côtés' : 'aires'} ${(forme === 1 ? c : A).slice(0, -1).map((x) => `$${fT(x)}$`).join(forme === 1 ? ' cm, ' : ' cm², ')} ${forme === 1 ? 'cm' : 'cm²'} et $${fT((forme === 1 ? c : A)[c.length - 1])}$ ${forme === 1 ? 'cm' : 'cm²'}. On construit un nouveau carré dont l'aire est égale à la **somme** des aires des ${tous} premiers.\n**Quelle est la longueur (en cm) du côté de ce nouveau carré ?**`,
answer: String(ans),
hint1: forme === 2 ? 'Calcule d\'abord l\'aire du carré cherché, puis le nombre positif dont le carré est égal à cette aire.' : 'Calcule d\'abord l\'aire du nouveau carré, puis cherche le nombre positif dont le carré est égal à cette aire.',
hint2: `${DEF} Attention : les aires s'ajoutent, pas les côtés.`,
solution: `**Étape 1 (aire).** ${forme === 2 ? `$${r * r} - ${A[1]} = ${A[0]}$ cm².` : `${forme === 1 ? `$${plus(c.map((x) => `${x}^2`))} = ` : '$'}${plus(A)} = ${som}$ cm².`}\n**Étape 2 (côté).** $\\sqrt{${aire}} = ${ans}$ cm, car $${ans}^2 = ${aire}$.\n**Remarque :** on n'${forme === 2 ? `enlève pas les côtés : $${r} - ${c[1]} = ${naif}$, et non $${ans}$` : `ajoute pas les côtés : $${plus(c)} = ${naif}$, et non $${ans}$`}.\n**Conclusion :** le côté mesure $${ans}$ cm.`,
fautes: [{ a: naif, m: 'Tu as fait le calcul sur les côtés. Ce sont les aires qui s\'additionnent.' }, { a: aire, m: 'C\'est l\'aire du carré cherché. On demande son côté.' }, { a: aire / 2, m: 'Tu as pris la moitié de l\'aire. Le côté est le nombre positif qui, multiplié par lui-même, donne l\'aire.' }, { a: aire / 4, m: 'Tu as divisé l\'aire par $4$. Le côté est le nombre positif qui, multiplié par lui-même, donne l\'aire.' }].filter((x, i, l) => x.a !== ans && l.findIndex((y) => y.a === x.a) === i),
_v: { k: '4N4.sommeAires' }
});
},
() => {
let N, v;
do { N = nonCarre(5, 200); v = Math.round(4 * Math.sqrt(N) * 10) / 10; } while (Number.isInteger(v));
return Q({
title: 'Défi : valeur exacte puis valeur approchée d\'un périmètre',
statement: `Un carré a une aire de $${N}$ cm².\n**Donner son périmètre, arrondi au dixième de cm.**`,
answer: String(v),
hint1: 'Écris d\'abord la valeur exacte du côté, puis celle du périmètre. N\'arrondis qu\'à la toute fin du calcul.',
hint2: `Le côté mesure exactement $\\sqrt{${N}}$ cm, et le périmètre d'un carré est égal à $4$ fois son côté.`,
solution: `**Étape 1 (valeur exacte du côté).** $c^2 = ${N}$ et $c > 0$, donc $c = \\sqrt{${N}}$ cm.\n**Étape 2 (valeur exacte du périmètre).** $P = 4 \\times \\sqrt{${N}}$ cm.\n**Étape 3 (valeur approchée).** La calculatrice affiche $4 \\times \\sqrt{${N}} \\approx ${ecran(4 * Math.sqrt(N))}\\ldots$\n**Conclusion :** $P \\approx ${fd(v)}$ cm (arrondi au dixième). On arrondit à la fin, pas le côté avant de le multiplier.`,
_v: { k: '4N4.perimArrondi', N }
});
},
() => {
const noteEq = '**Pour aller plus loin** (équation étudiée en 3e, non exigible en 4e).\n';
const noteProp = '**Pour aller plus loin** (propriété non exigible au collège).\n';
const kind = this.randChoice(['eqSimple', 'eqCarre', 'prod', 'quot']);
if (kind === 'eqSimple') {
const r = this.randInt(3, 25), sq = r * r;
return Q({
title: 'Pour aller plus loin : solution positive de $x^2 = a$',
statement: `${noteEq}On considère l'équation $x^2 = ${sq}$.\n**Quelle est la solution positive de cette équation ?**`,
answer: String(r),
hint1: 'Une solution positive de cette équation est un nombre positif dont le carré est égal au second membre : pense à la définition de la racine carrée.',
hint2: 'Si $a > 0$, l\'équation $x^2 = a$ a deux solutions opposées : $\\sqrt{a}$ et $-\\sqrt{a}$.',
solution: `Le nombre positif dont le carré est $${sq}$ est $\\sqrt{${sq}} = ${r}$, car $${r}^2 = ${sq}$.\nL'équation a aussi une solution négative : $-${r}$.\n**Conclusion :** la solution positive est $x = ${r}$.`,
_v: { k: '4N4.eqSimple', sq }
});
}
if (kind === 'eqCarre') {
const r = this.randInt(2, 12), a = this.randInt(2, 5), c = this.randInt(-20, 20, [0]);
const d = a * r * r + c;
const cs = c < 0 ? `- ${-c}` : `+ ${c}`;
return Q({
title: 'Pour aller plus loin : équation du type $ax^2 + c = d$',
statement: `${noteEq}Résoudre l'équation $${a}x^2 ${cs} = ${d}$ et donner sa solution **positive**.`,
answer: String(r),
hint1: `Isole $x^2$ : enlève d'abord le terme constant des deux membres, puis divise par $${a}$.`,
hint2: 'Si $x^2 = k$ avec $k > 0$, l\'équation a deux solutions : $\\sqrt{k}$ et $-\\sqrt{k}$.',
solution: `**Étape 1.** $${a}x^2 = ${d} ${c < 0 ? `+ ${-c}` : `- ${c}`} = ${a * r * r}$.\n**Étape 2.** $x^2 = ${a * r * r} \\div ${a} = ${r * r}$.\n**Étape 3.** Les solutions sont $\\sqrt{${r * r}} = ${r}$ et $-${r}$.\n**Conclusion :** la solution positive est $x = ${r}$.`,
_v: { k: '4N4.eqCarre', a, c, d }
});
}
if (kind === 'prod') {
let k, m, n, a, b;
do { k = this.randChoice([2, 3, 5, 6, 7, 10]); m = this.randInt(1, 5); n = this.randInt(1, 7, [m]); a = k * m * m; b = k * n * n; } while (k * m * n > 60 || a > 150 || b > 150);
const prod = a * b, root = k * m * n, inv = Math.random() < 0.4;
return Q({
title: 'Pour aller plus loin : produit de racines carrées',
statement: inv ? `${noteProp}Trouver le nombre positif $x$ tel que :\n$$\\sqrt{${a}} \\times \\sqrt{x} = ${root}$$` : `${noteProp}Calculer la valeur exacte du produit suivant :\n$$P = \\sqrt{${a}} \\times \\sqrt{${b}}$$`,
answer: String(inv ? b : root),
hint1: inv ? 'Regroupe les deux nombres sous un même radical : quel nombre doit-on trouver sous ce radical ?' : 'Regroupe les deux nombres sous un même radical, puis reconnais un carré parfait.',
hint2: 'Pour $a \\ge 0$ et $b \\ge 0$ : $\\sqrt{a} \\times \\sqrt{b} = \\sqrt{a \\times b}$.',
solution: `**Méthode.** Pour $a \\ge 0$ et $b \\ge 0$ : $\\sqrt{a} \\times \\sqrt{b} = \\sqrt{a \\times b}$.\n${inv ? `Donc $\\sqrt{${a} \\times x} = ${root}$, c'est-à-dire $${a} \\times x = ${root}^2 = ${prod}$.\n**Conclusion :** $x = ${prod} \\div ${a} = ${b}$.` : `$$P = \\sqrt{${a} \\times ${b}} = \\sqrt{${prod}} = ${root}$$`}`,
fautes: (inv ? [{ a: root / a, m: 'Tu as divisé par le nombre écrit sous le radical, sans tenir compte des racines carrées.' }, { a: prod, m: 'C\'est le nombre à obtenir sous le radical. Il reste à trouver le facteur manquant.' }, { a: root, m: 'C\'est le résultat du produit. On cherche le nombre écrit sous le second radical.' }]
: [{ a: prod, m: 'C\'est le nombre à écrire sous le radical. Il reste à prendre sa racine carrée.' }, { a: a + b, m: 'Tu as additionné les deux nombres. Ici, on les multiplie sous un seul radical.' }, { a: prod / 2, m: 'Prendre la racine carrée, ce n\'est pas diviser par $2$. Reconnais plutôt un carré parfait.' }]).filter((x, i, l) => x.a !== (inv ? b : root) && Number.isInteger(x.a) && l.findIndex((y) => y.a === x.a) === i),
_v: { k: '4N4.prodRac' }
});
}
const forme = this.randInt(0, 2), k = this.randChoice([2, 3, 5, 6, 7]); let m, n;
do { m = this.randInt(1, 10); n = forme === 1 ? this.randInt(2, 7) : 1; } while (m === n || this.gcd(m, n) > 1 || k * m * m > 400 || (forme !== 1 && m < 2) || (forme === 2 && m === k));
const a = k * m * m, b = k * n * n, ans = forme === 2 ? String(a) : n === 1 ? String(m) : `${m}/${n}`;
return Q({
title: 'Pour aller plus loin : quotient de racines carrées',
statement: forme === 2 ? `${noteProp}Trouver le nombre positif $x$ tel que :\n$$\\frac{\\sqrt{x}}{\\sqrt{${b}}} = ${m}$$` : `${noteProp}Calculer la valeur exacte du quotient${forme === 1 ? ' (écrire une fraction irréductible)' : ''} :\n$$Q = \\frac{\\sqrt{${a}}}{\\sqrt{${b}}}$$`,
answer: ans,
hint1: forme === 2 ? 'Regroupe le quotient sous un seul radical : quel nombre doit-on trouver sous ce radical ?' : 'Regroupe le quotient sous un seul radical, simplifie la fraction, puis reconnais un carré parfait.',
hint2: 'Pour $a \\ge 0$ et $b > 0$ : $\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$.',
solution: `**Méthode.** Pour $a \\ge 0$ et $b > 0$ : $\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$.\n${forme === 2 ? `Donc $\\sqrt{\\dfrac{x}{${b}}} = ${m}$, c'est-à-dire $\\dfrac{x}{${b}} = ${m}^2 = ${m * m}$.\n**Conclusion :** $x = ${m * m} \\times ${b} = ${a}$.` : forme === 1 ? `$$Q = \\sqrt{\\frac{${a}}{${b}}} = \\sqrt{\\frac{${m * m}}{${n * n}}} = \\frac{${m}}{${n}}$$\nEn effet, $\\left(\\dfrac{${m}}{${n}}\\right)^2 = \\dfrac{${m * m}}{${n * n}}$.` : `$$Q = \\sqrt{\\frac{${a}}{${b}}} = \\sqrt{${m * m}} = ${m}$$`}`,
fautes: (forme === 2 ? [{ a: m * b, m: 'Tu as multiplié sans tenir compte des racines carrées. Sous le radical, on doit trouver le carré du résultat.' }, { a: m * m, m: 'C\'est la valeur du quotient écrit sous le radical. Il reste à trouver son numérateur.' }]
: forme === 1 ? [{ a: `${m * m}/${n * n}`, m: 'C\'est le nombre à écrire sous le radical. Il reste à prendre sa racine carrée.' }, { a: `${n}/${m}`, m: 'Compare le numérateur et le dénominateur de $Q$ : le quotient doit-il être plus grand ou plus petit que $1$ ?' }]
: [{ a: m * m, m: 'C\'est le nombre à écrire sous le radical. Il reste à prendre sa racine carrée.' }, { a: a - b, m: 'Tu as soustrait les deux nombres. Ici, on les divise sous un seul radical.' }]).filter((x) => String(x.a) !== ans),
_v: { k: '4N4.quotRac' }
});
}
]
};
return T[t];
},
_h3a_cnt(B, num, den) {
const pw = e => `${B}^{${e}}`;
const prod = l => (l.length ? l.map(pw).join(' \\times ') : '1');
const frac = (n, d) => (d.length ? `\\dfrac{${prod(n)}}{${prod(d)}}` : prod(n));
const N = num.filter(e => e > 0).concat(den.filter(e => e < 0).map(e => -e));
const D = den.filter(e => e > 0).concat(num.filter(e => e < 0).map(e => -e));
const moved = num.some(e => e < 0) || den.some(e => e < 0);
const sN = N.reduce((s, e) => s + e, 0), sD = D.reduce((s, e) => s + e, 0);
const k = sN - sD;
const pl = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
const steps = [frac(num, den)];
if (moved) steps.push(frac(N, D));
if (N.length > 1 || D.length > 1) steps.push(frac(sN ? [sN] : [], sD ? [sD] : []));
if (k > 0) steps.push(pw(k));
else if (k < 0) steps.push(`\\dfrac{1}{${pw(-k)}}`, pw(k));
else steps.push('1', pw(0));
const tex = steps.filter((s, i) => i === 0 || s !== steps[i - 1]).join(' = ');
let expl = moved ? `Un exposant négatif place les facteurs $${B}$ de l'autre côté de la fraction : $${pw(-2)} = \\dfrac{1}{${pw(2)}}$ et $\\dfrac{1}{${pw(-2)}} = ${pw(2)}$. ` : '';
if (sD === 0) expl += `On compte ${pl(sN, 'facteur')} $${B}$ : le résultat est $${pw(k)}$.`;
else if (sN === 0) expl += `On compte ${pl(sD, 'facteur')} $${B}$ au dénominateur et aucun au numérateur : le résultat est $\\dfrac{1}{${pw(sD)}} = ${pw(k)}$.`;
else {
const s = Math.min(sN, sD);
expl += `On compte ${pl(sN, 'facteur')} $${B}$ au numérateur et ${sD} au dénominateur ; on en simplifie ${s}, `
+ (k > 0 ? `il en reste ${k} au numérateur : $${pw(k)}$.` : k < 0 ? `il en reste ${-k} au dénominateur : $\\dfrac{1}{${pw(-k)}} = ${pw(k)}$.` : `il n'en reste aucun : le quotient vaut $1 = ${pw(0)}$.`);
}
return { k, tex, expl };
},
_h3a_N3_sci(m, e) {
return { tex: `${this.formatDecimal(m)} \\times 10^{${e}}`, ans: `${this.roundNum(m)}*10^${e}` };
},
_h3a_N3_sci1(t) {
const digits = this.randChoice([[4, 5], [3, 2], [1, 2, 5], [7], [6, 0, 8], [2, 7], [9, 1]]);
const e = this.randInt(digits.length + 1, 8);
const m = this.roundNum(+(digits.join('')) / Math.pow(10, digits.length - 1));
const N = Math.round(m * Math.pow(10, e));
const s = this._h3a_N3_sci(m, e);
return {
title: "Notation scientifique d'un grand nombre",
statement: `Donner la notation scientifique du nombre $${this.formatThousands(N)}$.\n*(Saisir par exemple \`4,2*10^5\`.)*`,
answer: s.ans,
placeholder: 'Ex : 4,2*10^5',
hint1: "Place la virgule juste après le premier chiffre non nul, puis compte de combien de rangs elle s'est déplacée.",
hint2: "Rappel : la notation scientifique d'un nombre positif est $a \\times 10^n$ avec $1 \\leq a < 10$ et $n$ entier relatif.",
solution: `On place la virgule après le premier chiffre : $${this.formatDecimal(m)}$. Elle s'est déplacée de ${e} rangs vers la gauche, donc on multiplie par $10^{${e}}$.\n$$${this.formatThousands(N)} = ${s.tex}$$\n**Conclusion** : la notation scientifique est $${s.tex}$.`,
_v: { k: '3N3.sci', x: N }
};
},
_h3a_N3_dec1(t) {
const m = this.randChoice([2.5, 3.7, 1.2, 4.08, 6.3, 9.1, 7.25, 5.06]);
const e = this.randChoice([-4, -3, -2, -1, 2, 3, 4]);
const val = this.roundNum(m * Math.pow(10, e));
return {
title: "Écriture décimale d'un nombre en notation scientifique",
statement: `Donner l'écriture décimale du nombre $${this.formatDecimal(m)} \\times 10^{${e}}$.`,
answer: this.formatDecimal(val, { text: true }),
placeholder: 'Ex : 0,042',
hint1: e > 0 ? `Multiplier par $10^{${e}}$, c'est décaler la virgule de ${e} rangs vers la droite.` : `Multiplier par $10^{${e}}$, c'est diviser par $10^{${-e}}$ : décale la virgule de ${-e} rangs vers la gauche.`,
hint2: "Rappel : $10^n$ ($n > 0$) s'écrit 1 suivi de $n$ zéros ; $10^{-n} = \\dfrac{1}{10^n}$ s'écrit avec le chiffre 1 en $n$-ième position après la virgule.",
solution: `${e > 0 ? `On décale la virgule de ${e} rangs vers la droite` : `On décale la virgule de ${-e} rangs vers la gauche`} : $$${this.formatDecimal(m)} \\times 10^{${e}} = ${this.formatDecimal(val)}$$\n**Conclusion** : l'écriture décimale est $${this.formatDecimal(val)}$.`,
_v: { k: '3N3.dec', m, e }
};
},
_h3a_N3_sign1(t) {
const a = this.randInt(2, 5), n = this.randInt(2, a === 2 ? 6 : 4);
const form = this.randChoice(['par', 'nopar']);
const val = form === 'par' ? Math.pow(-a, n) : -Math.pow(a, n);
const tex = form === 'par' ? `(-${a})^{${n}}` : `-${a}^{${n}}`;
return {
title: "Puissance d'un nombre négatif : attention aux parenthèses",
statement: `Calculer $${tex}$.`,
answer: `${val}`,
hint1: form === 'par' ? `Ici, c'est le nombre $-${a}$ tout entier qui est élevé à la puissance ${n} : compte le nombre de facteurs négatifs.` : `Sans parenthèses, l'exposant ne porte que sur ${a} : calcule d'abord $${a}^{${n}}$, puis prends l'opposé.`,
hint2: "Rappel : $(-a)^n$ est le produit de $n$ facteurs égaux à $-a$ (positif si $n$ est pair, négatif si $n$ est impair) ; $-a^n$ est l'opposé de $a^n$.",
solution: form === 'par'
? `$$(-${a})^{${n}} = ${Array(n).fill(`(-${a})`).join(' \\times ')} = ${val}$$\nIl y a ${n} facteurs négatifs (nombre ${n % 2 ? 'impair : résultat négatif' : 'pair : résultat positif'}).\n**Conclusion** : $${tex} = ${val}$.`
: `$$-${a}^{${n}} = -(${Array(n).fill(a).join(' \\times ')}) = ${val}$$\nL'exposant ne s'applique qu'à ${a}.\n**Conclusion** : $${tex} = ${val}$.`,
_v: { k: '3N3.sign', a, n, form }
};
},
_h3a_N3_sci2(t) {
if (Math.random() < 0.5) {
const digits = this.randChoice([[5, 2], [3], [7, 5], [1, 2, 5], [8, 4], [6]]);
const z = this.randInt(1, Math.min(5, 7 - digits.length));
const m = this.roundNum(+(digits.join('')) / Math.pow(10, digits.length - 1));
const expo = -z;
const val = this.roundNum(m * Math.pow(10, expo));
const s = this._h3a_N3_sci(m, expo);
return {
title: "Notation scientifique d'un petit nombre",
statement: `Donner la notation scientifique du nombre $${this.formatDecimal(val)}$.\n*(Saisir par exemple \`4,2*10^-3\`.)*`,
answer: s.ans,
placeholder: 'Ex : 4,2*10^-3',
hint1: "Place la virgule juste après le premier chiffre non nul ; elle se déplace vers la droite, donc l'exposant sera négatif.",
hint2: "Rappel : $a \\times 10^n$ avec $1 \\leq a < 10$ ; décaler la virgule de $n$ rangs vers la droite revient à multiplier par $10^n$, il faut donc compenser par $10^{-n}$.",
solution: `La virgule se place après le premier chiffre non nul : $${this.formatDecimal(m)}$ ; elle s'est déplacée de ${z} rang${z > 1 ? 's' : ''} vers la droite.\n$$${this.formatDecimal(val)} = ${s.tex}$$\n**Conclusion** : $${s.tex}$.`,
_v: { k: '3N3.sci', x: val }
};
}
const m = this.randChoice([3.4, 4.5, 2.7, 8.1, 1.6, 5.25]);
const sh = this.randChoice([-2, -1, 1, 2, 3]);
const e0 = this.randInt(-6, 6, [0]);
const coef = this.roundNum(m * Math.pow(10, sh)), e1 = e0 - sh;
const s = this._h3a_N3_sci(m, e0);
return {
title: 'Rendre une écriture scientifique normalisée',
statement: `Le nombre $${this.formatDecimal(coef)} \\times 10^{${e1}}$ n'est pas écrit en notation scientifique. Donner sa notation scientifique.\n*(Saisir par exemple \`4,2*10^-3\`.)*`,
answer: s.ans,
placeholder: 'Ex : 4,2*10^-3',
hint1: `Écris d'abord $${this.formatDecimal(coef)}$ lui-même sous la forme $a \\times 10^p$ avec $1 \\leq a < 10$, puis regroupe les puissances de 10.`,
hint2: "Rappel : pour regrouper deux puissances de 10, compte les facteurs $10$ (un exposant négatif les place au dénominateur) ; dans la notation scientifique $a \\times 10^n$, on doit avoir $1 \\leq a < 10$.",
solution: `$$${this.formatDecimal(coef)} = ${this.formatDecimal(m)} \\times 10^{${sh}}$$ donc $$${this.formatDecimal(coef)} \\times 10^{${e1}} = ${this.formatDecimal(m)} \\times 10^{${sh}} \\times 10^{${e1}} = ${this.formatDecimal(m)} \\times 10^{${e0}}$$\n**Conclusion** : $${s.tex}$.`,
_v: { k: '3N3.sci2', c: coef, e: e1 }
};
},
_h3a_N3_pref2(t) {
const P = [['giga', 'G', 9], ['méga', 'M', 6], ['kilo', 'k', 3], ['milli', 'm', -3], ['micro', 'µ', -6], ['nano', 'n', -9]];
const U = [['mètre', 'm', -9, 3], ['gramme', 'g', -9, 3], ['watt', 'W', -3, 9], ['octet', 'o', 3, 9], ['hertz', 'Hz', 3, 9], ['seconde', 's', -9, -3]];
const [pn, ps, pe] = this.randChoice(P);
const [un, us] = this.randChoice(U.filter((u) => pe >= u[2] && pe <= u[3]));
const m = this.randChoice([2.5, 4.7, 3, 1.8, 6.2, 7.5, 9]);
const s = this._h3a_N3_sci(m, pe);
return {
title: "Préfixes et puissances de 10",
statement: `Convertir $${this.formatDecimal(m)}$ ${ps}${us} (${pn}${un}${m >= 2 && un !== 'hertz' ? 's' : ''}) en ${un}${un !== 'hertz' ? 's' : ''} (${us}).\nDonner le résultat en notation scientifique. *(Saisir par exemple \`4,2*10^-3\`.)*`,
answer: s.ans,
placeholder: 'Ex : 4,2*10^-3',
hint1: `Remplace le préfixe « ${pn} » par la puissance de 10 qui lui correspond.`,
hint2: "Rappel des préfixes : giga $= 10^9$, méga $= 10^6$, kilo $= 10^3$, milli $= 10^{-3}$, micro $= 10^{-6}$, nano $= 10^{-9}$.",
solution: `Le préfixe ${pn} (${ps}) signifie $\\times 10^{${pe}}$.\nDonc $${this.formatDecimal(m)}$ ${ps}${us} $= ${s.tex}$ ${us}.\n**Conclusion** : $${s.tex}$ ${us}.`,
_v: { k: '3N3.pref', m, pe }
};
},
_h3a_N3_rules2(t) {
const a = this.randChoice([2, 3, 5, 7]);
const n = this.randInt(2, 5), m = this.randInt(2, 3, n === 2 ? [2] : []), p = this.randInt(-4, 6, [0, 1]), q = this.randInt(-3, 7, [0, 1]);
const k = n * m + p - q;
return {
title: "Puissances d'un même nombre",
statement: `On écrit $$A = \\dfrac{(${a}^{${n}})^{${m}} \\times ${a}^{${p}}}{${a}^{${q}}}$$ sous la forme $${a}^k$. **Donner la valeur de $k$.**`,
answer: `${k}`,
hint1: 'Commence par la puissance de puissance, puis le produit au numérateur, et termine par le quotient.',
hint2: `Rappel : $(${a}^{${n}})^{${m}}$ est le produit de ${m} puissances égales à $${a}^{${n}}$. Compte ensuite les facteurs $${a}$ : un exposant négatif les place au dénominateur, et un quotient en simplifie.`,
solution: `**Étape 1** : $(${a}^{${n}})^{${m}}$ est le produit de ${m} puissances égales à $${a}^{${n}}$, soit $${n} \\times ${m} = ${n * m}$ facteurs : $(${a}^{${n}})^{${m}} = ${a}^{${n * m}}$.\n**Étape 2** : $$A = ${this._h3a_cnt(a, [n * m, p], [q]).tex}$$\n${this._h3a_cnt(a, [n * m, p], [q]).expl}\n**Conclusion** : $k = ${k}$.`,
_v: { k: '3N3.rules', n, m, p, q }
};
},
_h3a_N3_ctx3(t) {
const kind = this.randInt(0, 2);
if (kind === 0) {
const tt = this.randInt(4, 30) * 50;
const d = 3 * tt;
const e = 5 + Math.floor(Math.log10(d));
const m = this.roundNum(d / Math.pow(10, Math.floor(Math.log10(d))));
return {
title: 'Problème : vitesse de la lumière',
statement: `La lumière se déplace à environ $3 \\times 10^{5}$ km/s. Une sonde spatiale se trouve à $${this.formatDecimal(m)} \\times 10^{${e}}$ km de la Terre.\n**Combien de secondes met un signal lumineux pour aller de la sonde à la Terre ?**`,
answer: `${tt}`,
hint1: 'Utilise la relation durée = distance ÷ vitesse, en traitant séparément les nombres et les puissances de 10.',
hint2: "Rappel : divise les nombres entre eux, puis simplifie les facteurs $10$ communs au numérateur et au dénominateur.",
solution: `$$t = \\dfrac{${this.formatDecimal(m)} \\times 10^{${e}}}{3 \\times 10^{5}} = \\dfrac{${this.formatDecimal(m)}}{3} \\times 10^{${e - 5}} = ${tt}$$\n**Conclusion** : le signal met ${tt} secondes.`,
_v: { k: '3N3.ctx', kind, a: m * Math.pow(10, e), b: 3e5 }
};
}
if (kind === 1) {
const s = this.randChoice([10, 20, 25, 40, 50, 80]), L = this.randChoice([1, 2, 3, 4, 5, 6]);
const n = L * 1e4 / s;
return {
title: 'Problème : cellules alignées',
statement: `Une cellule mesure $${s}$ µm (micromètres) de diamètre. On aligne des cellules identiques, côte à côte, sur une longueur de $${L}$ cm.\n**Combien de cellules peut-on aligner ?**`,
answer: `${n}`,
hint1: `Convertis les deux longueurs dans la même unité (le mètre) à l'aide des puissances de 10, puis divise.`,
hint2: "Rappel : 1 cm $= 10^{-2}$ m et 1 µm $= 10^{-6}$ m ; divise les nombres entre eux, puis les puissances de 10 entre elles.",
solution: `$${L}$ cm $= ${L} \\times 10^{-2}$ m et $${s}$ µm $= ${s} \\times 10^{-6}$ m.\n$$\\dfrac{${L} \\times 10^{-2}}{${s} \\times 10^{-6}} = \\dfrac{${L}}{${s}} \\times 10^{4} = ${this.formatThousands(n)}$$\n**Conclusion** : on peut aligner $${this.formatThousands(n)}$ cellules.`,
_v: { k: '3N3.ctx', kind, a: L * 1e-2, b: s * 1e-6 }
};
}
const C = this.randChoice([250, 500, 128, 256, 64]), ph = this.randChoice([2, 4, 5, 8]);
const n = C * 1e3 / ph;
return {
title: 'Problème : stockage numérique',
statement: `Une carte mémoire a une capacité de $${C}$ Go (gigaoctets). Une photo occupe $${ph}$ Mo (mégaoctets).\n**Combien de photos peut-on stocker au maximum sur la carte ?**`,
answer: `${n}`,
hint1: 'Exprime les deux capacités en octets avec des puissances de 10, puis divise.',
hint2: "Rappel : giga (G) $= 10^9$ et méga (M) $= 10^6$ ; dans le quotient, simplifie les facteurs $10$ communs.",
solution: `$${C}$ Go $= ${C} \\times 10^{9}$ o et $${ph}$ Mo $= ${ph} \\times 10^{6}$ o.\n$$\\dfrac{${C} \\times 10^{9}}{${ph} \\times 10^{6}} = \\dfrac{${C}}{${ph}} \\times 10^{3} = ${this.formatThousands(n)}$$\n**Conclusion** : on peut stocker $${this.formatThousands(n)}$ photos.`,
_v: { k: '3N3.ctx', kind, a: C * 1e9, b: ph * 1e6 }
};
},
_h3a_N3_prod3(t) {
let a, b;
do { a = this.randChoice([2, 2.5, 3, 4, 5, 6, 8, 1.5]); b = this.randChoice([2, 3, 4, 5, 6, 8, 1.2, 7]); } while (a * b < 10);
const n = this.randInt(-8, 9, [0]), m = this.randInt(-8, 9, [0]);
const p = this.roundNum(a * b), mm = this.roundNum(p / 10), e = n + m + 1;
const s = this._h3a_N3_sci(mm, e);
return {
title: 'Produit en notation scientifique',
statement: `Calculer et donner le résultat en notation scientifique :\n$$B = ${this.formatDecimal(a)} \\times 10^{${n}} \\times ${this.formatDecimal(b)} \\times 10^{${m}}$$\n*(Saisir par exemple \`4,2*10^-3\`.)*`,
answer: s.ans,
placeholder: 'Ex : 4,2*10^-3',
hint1: `Regroupe les nombres $${this.formatDecimal(a)}$ et $${this.formatDecimal(b)}$ d'un côté et les puissances de 10 de l'autre. Vérifie ensuite que le premier facteur est bien compris entre 1 et 10.`,
hint2: "Rappel : en multipliant des puissances de 10, on compte tous les facteurs $10$ (un exposant négatif les place au dénominateur) ; la notation scientifique est $a \\times 10^n$ avec $1 \\leq a < 10$.",
solution: `**Étape 1** : $$B = (${this.formatDecimal(a)} \\times ${this.formatDecimal(b)}) \\times (10^{${n}} \\times 10^{${m}}) = ${this.formatDecimal(p)} \\times 10^{${n + m}}$$\nPour les puissances de 10 : $${this._h3a_cnt(10, [n, m], []).tex}$. ${this._h3a_cnt(10, [n, m], []).expl}\n**Étape 2** : $${this.formatDecimal(p)} = ${this.formatDecimal(mm)} \\times 10^{1}$, donc $B = ${this.formatDecimal(mm)} \\times 10^{${e}}$.\n**Conclusion** : $B = ${s.tex}$.`,
_v: { k: '3N3.prod', a, b, n, m }
};
},
_h3a_N3_mixb3(t) {
const C = this.randChoice([[2, 4, 2], [2, 8, 3], [3, 9, 2], [5, 25, 2], [2, 16, 4], [3, 27, 3]]);
const [a, B, r] = C;
const n = this.randInt(2, 6), m = this.randInt(2, 5, r === 2 ? [2] : []);
const op = this.randChoice(['mul', 'div']);
const k = op === 'mul' ? n + r * m : n - r * m;
return {
title: 'Puissances de bases différentes',
statement: `On écrit $$C = ${op === 'mul' ? `${a}^{${n}} \\times ${B}^{${m}}` : `\\dfrac{${a}^{${n}}}{${B}^{${m}}}`}$$ sous la forme $${a}^k$. **Donner la valeur de $k$.**`,
answer: `${k}`,
hint1: `Écris d'abord $${B}$ comme une puissance de $${a}$.`,
hint2: `Rappel : $${B}^{${m}}$ contient ${m} facteurs égaux à $${B}$ ; remplace chacun par une puissance de $${a}$, puis compte les facteurs $${a}$.`,
solution: `$${B} = ${a}^{${r}}$ donc $${B}^{${m}} = (${a}^{${r}})^{${m}}$ : ce sont ${m} puissances égales à $${a}^{${r}}$, soit $${r} \\times ${m} = ${r * m}$ facteurs $${a}$, et $${B}^{${m}} = ${a}^{${r * m}}$.\n$$C = ${this._h3a_cnt(a, op === 'mul' ? [n, r * m] : [n], op === 'mul' ? [] : [r * m]).tex}$$\n${this._h3a_cnt(a, op === 'mul' ? [n, r * m] : [n], op === 'mul' ? [] : [r * m]).expl}\n**Conclusion** : $k = ${k}$.`,
_v: { k: '3N3.mixb', a, B, n, m, op }
};
},
_h3a_N3_comp4(t) {
const [A, a, n, B, b, m, u] = this.randChoice([
['la masse de la Terre', 6, 24, 'la masse de la Lune', 7.3, 22, 'kg'],
['le diamètre du Soleil', 1.4, 6, 'le diamètre de la Terre', 1.3, 4, 'km'],
['la distance Terre-Soleil', 1.5, 8, 'la distance Terre-Lune', 3.8, 5, 'km'],
['la population mondiale', 8.2, 9, 'la population de la France', 6.8, 7, 'habitants'],
["l'épaisseur d'un cheveu", 7, -5, "le diamètre d'un globule rouge", 7, -6, 'm'],
["la taille d'une bactérie", 2, -6, "la taille d'un virus", 1.2, -7, 'm'],
['la masse de Jupiter', 1.9, 27, 'la masse de la Terre', 6, 24, 'kg'],
['le diamètre de Jupiter', 1.4, 5, 'le diamètre de la Terre', 1.3, 4, 'km'],
['la superficie de la Terre', 5.1, 8, 'la superficie de la France métropolitaine', 5.5, 5, 'km²'],
["la hauteur de l'Everest", 8.8, 3, 'la hauteur de la tour Eiffel', 3.3, 2, 'm'],
["la longueur d'une baleine bleue", 3, 1, "la longueur d'une fourmi", 5, -3, 'm']
]);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const q = a / b * Math.pow(10, n - m), r = Math.round(q);
const p = Math.floor(Math.log10(q) + 1e-9), c = q / Math.pow(10, p);
const ogExp = c < 5 ? p : p + 1, og = Math.pow(10, ogExp);
const juste = this.randChoice([true, false]);
const claimExp = juste ? ogExp : (ogExp > 1 && this.randChoice([true, false]) ? ogExp - 1 : ogExp + 1);
const who = this.randChoice(['Léa', 'Tom', 'Nina', 'Noah', 'Jade', 'Sacha']);
const fa = this.formatDecimal(a), fb = this.formatDecimal(b);
const exact = Math.abs(q - r) < 1e-9, ce = this.formatDecimal(this.roundNum(r / Math.pow(10, p)));
return {
title: 'Défi : comparer deux ordres de grandeur',
statement: `${cap(A)} est d'environ $${fa} \\times 10^{${n}}$ ${u} et ${B} d'environ $${fb} \\times 10^{${m}}$ ${u}.\n${who} affirme : « ${cap(A)} est de l'ordre de $${this.formatThousands(Math.pow(10, claimExp))}$ fois ${B}. »\n**Pour vérifier cette affirmation, donner le quotient de la première quantité par la seconde, arrondi à l'unité.** Conclure ensuite : l'affirmation est-elle juste ?`,
answer: `${r}`,
hint1: 'Calcule le quotient de la première quantité par la seconde, en séparant les nombres et les puissances de 10.',
hint2: `Divise $${fa}$ par $${fb}$, puis simplifie les facteurs $10$ communs. Pour conclure, écris le quotient sous la forme $c \\times 10^p$ avec $1 \\leq c < 10$ : son ordre de grandeur est $10^p$ si $c < 5$ et $10^{p+1}$ sinon.`,
solution: `$$\\dfrac{${fa} \\times 10^{${n}}}{${fb} \\times 10^{${m}}} = \\dfrac{${fa}}{${fb}} \\times 10^{${n - m}} ${exact ? '=' : '\\approx'} ${this.formatThousands(r)}$$\nLe quotient s'écrit ${exact ? '' : 'environ '}$${ce} \\times 10^{${p}}$ ; comme $${ce} ${c < 5 ? '<' : '\\geq'} 5$, son ordre de grandeur est $10^{${ogExp}}$, soit $${this.formatThousands(og)}$.\n**Conclusion** : le quotient vaut ${exact ? '' : 'environ '}$${this.formatThousands(r)}$ et l'affirmation de ${who} est **${juste ? 'juste' : 'fausse'}**${juste ? '' : ` (il faudrait dire « de l'ordre de $${this.formatThousands(og)}$ fois »)`}.`,
_v: { k: '3N3.comp', a, n, b, m }
};
},
_h3a_N3_eq4(t) {
const kind = this.randInt(0, 2);
const x = this.randInt(-3, 6, [0]);
if (kind === 0) {
const a = this.randInt(2, 3), b = this.randInt(-4, 4);
const e = a * x + b;
return {
title: 'Défi : équation sur les exposants',
statement: `Déterminer le nombre $x$ tel que $$10^{${this.formatPoly([a, b])}} = 10^{${e}}$$`,
answer: `${x}`,
hint1: 'Deux puissances de 10 sont égales si et seulement si leurs exposants sont égaux : écris l\'équation sur les exposants.',
hint2: "Rappel : $10^n = 10^m \\iff n = m$ ; pour résoudre $ax + b = c$, on soustrait $b$ puis on divise par $a$.",
solution: `On égale les exposants : $${this.formatPoly([a, b])} = ${e}$, donc $${a}x = ${e - b}$ et $x = ${x}$.\n**Conclusion** : $x = ${x}$.`,
_v: { k: '3N3.eq', kind, a, b, e }
};
}
const base = this.randChoice([2, 3]);
const B = base === 2 ? this.randChoice([4, 8]) : 9, r = B === 4 || B === 9 ? 2 : 3;
const c = this.randInt(2, 3);
const xx = Math.abs(x) + 1;
const e = xx + r * c;
return {
title: 'Défi : retrouver un exposant',
statement: `Déterminer l'entier $x$ tel que $$${base}^{x} \\times ${B}^{${c}} = ${base}^{${e}}$$`,
answer: `${xx}`,
hint1: `Écris $${B}^{${c}}$ comme une puissance de $${base}$, puis compare les exposants.`,
hint2: `Rappel : $${B}^{${c}}$ contient ${c} facteurs égaux à $${B}$ ; remplace chacun par une puissance de $${base}$, puis compte les facteurs $${base}$ de chaque côté de l'égalité.`,
solution: `$${B} = ${base}^{${r}}$ donc $${B}^{${c}} = ${base}^{${r * c}}$. L'égalité devient $${base}^{x + ${r * c}} = ${base}^{${e}}$, donc $x + ${r * c} = ${e}$ et $x = ${xx}$.\n**Conclusion** : $x = ${xx}$.`,
_v: { k: '3N3.eq', kind: 1, r, c, e }
};
},
_h3a_N3_data4(t) {
const C = this.randChoice([1, 2, 4]), s = this.randChoice([1.5, 3, 4.5, 6, 7, 2.4]);
const n = Math.floor(C * 1000 / s + 1e-9);
return {
title: 'Défi type brevet : disque dur et vidéos',
statement: `Un disque dur a une capacité de $${C}$ To (téraoctets, $1$ To $= 10^{12}$ octets). Une heure de vidéo occupe $${this.formatDecimal(s)}$ Go.\n**Combien d'heures complètes de vidéo peut-on enregistrer au maximum sur ce disque ?**`,
answer: `${n}`,
hint1: 'Exprime les deux quantités en octets avec des puissances de 10, divise, puis interprète le résultat (on veut un nombre entier d\'heures complètes).',
hint2: "Rappel : giga (G) $= 10^9$ ; divise les nombres entre eux, puis simplifie les facteurs $10$ communs.",
solution: `$${C}$ To $= ${C} \\times 10^{12}$ octets et $${this.formatDecimal(s)}$ Go $= ${this.formatDecimal(s)} \\times 10^{9}$ octets.\n$$\\dfrac{${C} \\times 10^{12}}{${this.formatDecimal(s)} \\times 10^{9}} = \\dfrac{${C}}{${this.formatDecimal(s)}} \\times 10^{3} ${this.eqOrApprox(C * 1000, s, 2)}$$\nOn ne garde que les heures complètes : on prend la partie entière.\n**Conclusion** : on peut enregistrer ${n} heures complètes de vidéo.`,
_v: { k: '3N3.data', C, s }
};
},
_h3a_origN3(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['prod_10', 'quot_10', 'pow_pow_10', 'small_base', 'prefix']);
if (subType === 'prod_10') {
const n = this.randInt(2, 7);
const m = this.randInt(2, 6, n === 2 ? [2] : []);
const sum = n + m;
return {
chapterId: 'N3',
tier: 1,
title: "Produit de puissances de 10",
statement: `Écrire sous la forme d'une seule puissance de 10 :\n$$A = 10^{${n}} \\times 10^{${m}}$$`,
type: 'exact',
answer: `10^${sum}`,
placeholder: "Ex: 10^7",
hint1: `Écris les facteurs : $10^{${n}}$ contient ${n} facteurs $10$ et $10^{${m}}$ en contient ${m}. Compte-les tous.`,
solution: `Il y a $${n} + ${m} = ${sum}$ facteurs $10$ :\n$$A = 10^{${n} + ${m}} = 10^{${sum}}$$`
};
} else if (subType === 'quot_10') {
const n = this.randInt(5, 9);
const m = this.randInt(2, n - 1);
const diff = n - m;
return {
chapterId: 'N3',
tier: 1,
title: "Quotient simple de puissances de 10",
statement: `Écrire sous la forme d'une seule puissance de 10 :\n$$Q = \\frac{10^{${n}}}{10^{${m}}}$$`,
type: 'exact',
answer: `10^${diff}`,
placeholder: "Ex: 10^3",
hint1: `Écris les facteurs : ${n} facteurs $10$ au numérateur, ${m} au dénominateur. Simplifie les facteurs communs.`,
solution: `On simplifie ${m} facteurs $10$, il en reste $${n} - ${m} = ${diff}$ :\n$$Q = 10^{${n} - ${m}} = 10^{${diff}}$$`
};
} else if (subType === 'pow_pow_10') {
let n, m; do { n = this.randInt(2, 12); m = this.randInt(2, 6); } while (n * m > 40 || n === 2 && m === 2);
const prod = n * m, sorte = this.randChoice(['direct', 'direct', 'trou', 'figure']), base = { chapterId: 'N3', tier: 1, title: "Puissance d'une puissance de 10", type: 'exact' };
const AJOUT = 'Tu as ajouté les deux exposants. Écris le produit en entier, puis compte tous les facteurs $10$.', groupes = `${m} groupes de ${n}`;
const E10 = (l, bon, dix) => { const vus = [bon]; return l.filter(([x]) => Number.isInteger(x) && x > 0 && x < 1e6 && !vus.includes(x) && vus.push(x)).map(([x, msg]) => ({ a: dix ? `10^${x}` : String(x), m: msg })); };
if (sorte === 'trou') {
const dehors = Math.random() < 0.5, bon = dehors ? m : n;
return Object.assign(base, {
statement: `Dans cette égalité, un exposant est remplacé par la lettre $n$ :\n$$${dehors ? `(10^{${n}})^{n}` : `(10^{n})^{${m}}`} = 10^{${prod}}$$\n**Quel nombre entier faut-il mettre à la place de $n$ ?**`,
answer: String(bon), placeholder: 'Un nombre entier',
hint1: dehors ? `$10^{${prod}}$ est un produit de ${prod} facteurs $10$. Combien de groupes de ${n} facteurs peut-on faire ?` : `$10^{${prod}}$ est un produit de ${prod} facteurs $10$. On les partage en ${m} groupes égaux : combien y en a-t-il dans chaque groupe ?`,
solution: `$10^{${prod}}$ compte ${prod} facteurs $10$.\n${dehors ? `Chaque groupe $10^{${n}}$ en compte ${n} : il faut $${prod} \\div ${n} = ${m}$ groupes.` : `On les partage en ${m} groupes égaux : chaque groupe en compte $${prod} \\div ${m} = ${n}$.`}\nDonc $n = ${bon}$. On vérifie : $${n} \\times ${m} = ${prod}$.`,
fautes: E10([[prod - (dehors ? n : m), `Tu as soustrait les exposants. Écris le produit avec des groupes de facteurs : combien de facteurs cela fait-il en tout ?`], [prod, 'Tu as recopié l\'exposant du résultat. Il compte tous les facteurs : comment sont-ils groupés ?'], [prod * (dehors ? n : m), 'Tu as multiplié les deux exposants visibles. Or celui du résultat compte déjà tous les facteurs : il faut les partager en groupes.']], bon)
});
}
if (sorte === 'figure') {
const cube = Math.random() < 0.5, e = cube ? 3 : 2, c = this.randInt(cube ? 2 : 3, 9), [nom, grandeur, unite] = cube ? ['Un cube a des arêtes', 'son volume', 'm³'] : ['Un carré a des côtés', 'son aire', 'm²'];
return Object.assign(base, {
statement: `${nom} de $10^{${c}}$ m.\n**${cube ? 'Quel' : 'Quelle'} est ${grandeur}, en ${unite} ?** *(Écrire une seule puissance de 10.)*`,
answer: `10^${c * e}`, placeholder: 'Ex: 10^6',
hint1: cube ? `Le volume est $(10^{${c}})^{3}$ : écris ce produit en entier, puis compte les facteurs $10$.` : `L'aire est $(10^{${c}})^{2}$ : écris ce produit en entier, puis compte les facteurs $10$.`,
solution: `$$${`(10^{${c}})^{${e}}`} = ${Array(e).fill(`10^{${c}}`).join(' \\times ')} = 10^{${c * e}}$$\nIl y a $${c} \\times ${e} = ${c * e}$ facteurs $10$ : ${cube ? 'le volume' : 'l\'aire'} est de $10^{${c * e}}$ ${unite}.`,
fautes: E10([[c + e, AJOUT], [c, `C'est la longueur ${cube ? 'd\'une arête' : 'd\'un côté'}. On demande ${cube ? 'le volume' : 'l\'aire'}.`], [cube ? 2 * c : 3 * c, cube ? 'C\'est l\'aire d\'une face. On demande le volume du cube.' : 'Tu as calculé comme pour un cube. Un carré n\'a que deux dimensions.'], [c ** e, `L'exposant n'est pas $${c}^${e}$. Compte plutôt les facteurs $10$ : ${e} groupes de ${c}.`]], c * e, true)
});
}
return Object.assign(base, {
statement: `Écrire sous la forme d'une seule puissance de 10 :\n$$P = (10^{${n}})^{${m}}$$`,
answer: `10^${prod}`,
placeholder: "Ex: 10^6",
hint1: `$(10^{${n}})^{${m}}$ est le produit de ${m} puissances égales à $10^{${n}}$ : compte le nombre total de facteurs $10$.`,
solution: `$$P = ${Array(m).fill(`10^{${n}}`).join(' \\times ')} = 10^{${prod}}$$\nIl y a $${n} \\times ${m} = ${prod}$ facteurs $10$.`,
fautes: E10([[n + m, AJOUT], [n ** m, `Tu as calculé $${n}^{${m}}$ pour trouver l'exposant. Compte plutôt les facteurs $10$ : ${groupes}.`], [n, `C'est un seul facteur du produit. Combien de fois $10^{${n}}$ est-il écrit ?`]], prod, true)
});
} else if (subType === 'small_base') {
const [a, n] = this.randChoice([[2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [5, 3], [7, 2], [9, 2], [-1, 5], [-1, 8], [-2, 2], [-2, 3], [-2, 4], [-2, 5], [-2, 6], [-3, 2], [-3, 3], [-3, 4], [-4, 2], [-4, 3], [-5, 2], [-5, 3], [-6, 2], [-7, 2], [-9, 2]]);
const base = a < 0 ? `(${a})` : `${a}`;
return {
chapterId: 'N3',
tier: 1,
title: "Puissance d'un nombre relatif",
statement: `Calculer :\n$$N = ${base}^{${n}}$$`,
type: 'exact',
answer: String(a ** n),
hint1: `L'exposant $${n}$ indique un produit de ${n} facteurs égaux à $${a}$. Écris ce produit.`,
solution: `$$${base}^{${n}} = ${Array(n).fill(base).join(' \\times ')} = ${a ** n}$$\n${a < 0 ? `Il y a ${n} facteurs négatifs. Ce nombre est ${n % 2 ? 'impair : le produit est négatif' : 'pair : le produit est positif'}.` : `L'exposant compte les facteurs : on ne calcule pas $${a} \\times ${n}$.`}`
};
} else {
const prefixes = [
{ name: "kilo (k)", e: 3 },
{ name: "méga (M)", e: 6 },
{ name: "giga (G)", e: 9 },
{ name: "milli (m)", e: -3 },
{ name: "micro (µ)", e: -6 },
{ name: "nano (n)", e: -9 }
];
const p = this.randChoice(prefixes);
if (this.randInt(0, 1)) {
const [u, nom] = this.randChoice([['m', 'mètres', -9, 3], ['g', 'grammes', -9, 3], ['W', 'watts', -3, 9], ['s', 'secondes', -9, -3], ['Hz', 'hertz', 3, 9], ['o', 'octets', 3, 9]].filter((x) => p.e >= x[2] && p.e <= x[3]));
const a = this.randInt(2, 9); const sym = p.name.match(/\((.+)\)/)[1];
const tx = e => `$${a} \\times 10^{${e}}$ ${u}`;
const good = tx(p.e);
const wrongE = [...new Set([-p.e, p.e + 3, p.e - 3, p.e > 0 ? p.e + 6 : p.e - 6])].filter(e => e !== p.e && e !== 0).slice(0, 3);
const opts = this.shuffle([good, ...wrongE.map(tx)]);
return {
chapterId: 'N3',
tier: 1,
title: "Préfixes d'unités et puissances de 10",
statement: `Exprimer $${a}$ ${sym}${u} en ${nom} (${u}).`,
type: 'mcq',
options: opts,
answer: good,
correctIndex: opts.indexOf(good),
hint1: "Rappel : kilo = mille ($10^3$), méga = million ($10^6$), milli = millième ($10^{-3}$)...",
solution: `Le préfixe **${p.name}** correspond à $10^{${p.e}}$, donc $${a}$ ${sym}${u} $= ${a} \\times 10^{${p.e}}$ ${u}.`
};
}
const texOf = (e) => `$10^{${e}}$`;
const good = texOf(p.e);
const wrongChoices = prefixes.filter(x => x.name !== p.name).map(x => texOf(x.e));
const opts = this.shuffle([good, ...this.shuffle(wrongChoices).slice(0, 3)]);
return {
chapterId: 'N3',
tier: 1,
title: "Préfixes d'unités et puissances de 10",
statement: `À quelle puissance de 10 correspond le préfixe **${p.name}** ?`,
type: 'mcq',
options: opts,
answer: good,
correctIndex: opts.indexOf(good),
hint1: "Rappel : kilo = mille ($10^3$), méga = million ($10^6$), milli = millième ($10^{-3}$)...",
solution: `Le préfixe **${p.name}** correspond à **${good}**.`
};
}
} else if (t === 2) {
const subType = this.randChoice(['quot_neg', 'prod_quot_comb', 'pow_pow_quot', 'same_base']);
if (subType === 'quot_neg') {
const n = this.randInt(-4, 7);
const m = this.randInt(-5, 6, [n, 0]);
const diff = n - m;
const C = this._h3a_cnt(10, [n], [m]);
return {
chapterId: 'N3',
tier: 2,
title: "Quotient de puissances de 10 avec exposants relatifs",
statement: `Écrire sous la forme $10^k$ :\n$$B = \\dfrac{10^{${n}}}{10^{${m}}}$$`,
type: 'exact',
answer: `10^${diff}`,
placeholder: "Ex: 10^3",
hint1: "Écris le quotient en comptant les facteurs $10$ : un exposant négatif les place de l'autre côté de la fraction. Attention aux signes !",
solution: `$$B = ${C.tex}$$\n${C.expl}`
};
} else if (subType === 'prod_quot_comb') {
const a = this.randInt(2, 6);
const b = this.randInt(-4, 5, [0]);
const c = this.randInt(-3, 4, [0]);
const ansExp = a + b - c;
const C = this._h3a_cnt(10, [a, b], [c]);
return {
chapterId: 'N3',
tier: 2,
title: "Produit et quotient combinés de puissances de 10",
statement: `Écrire sous la forme d'une seule puissance de 10 : $10^n$ :\n$$E = \\dfrac{10^{${a}} \\times 10^{${b}}}{10^{${c}}}$$`,
type: 'exact',
answer: `10^${ansExp}`,
hint1: "Compte les facteurs $10$ : un exposant négatif place les facteurs de l'autre côté de la fraction ($10^{-3} = \\dfrac{1}{10^{3}}$). Simplifie ensuite les facteurs communs au numérateur et au dénominateur.",
solution: `$$E = ${C.tex}$$\n${C.expl}`
};
} else if (subType === 'pow_pow_quot') {
const a = this.randInt(2, 4);
const b = this.randInt(2, 3, a === 2 ? [2] : []);
const c = this.randInt(1, 5);
const ansExp = a * b - c;
return {
chapterId: 'N3',
tier: 2,
title: "Puissance de puissance et quotient",
statement: `Écrire sous la forme $10^k$ :\n$$F = \\dfrac{(10^{${a}})^{${b}}}{10^{${c}}}$$`,
type: 'exact',
answer: `10^${ansExp}`,
hint1: `$(10^{${a}})^{${b}}$ est le produit de ${b} puissances égales à $10^{${a}}$ : compte ses facteurs $10$, puis simplifie ceux du dénominateur.`,
solution: `$(10^{${a}})^{${b}}$ est le produit de ${b} puissances égales à $10^{${a}}$, soit $${a} \\times ${b} = ${a * b}$ facteurs $10$.\n$$F = \\dfrac{(10^{${a}})^{${b}}}{10^{${c}}} = ${this._h3a_cnt(10, [a * b], [c]).tex}$$\n${this._h3a_cnt(10, [a * b], [c]).expl}`
};
} else {
const base = this.randChoice([2, 3, 5, 7]);
const a = this.randInt(2, 6);
const b = this.randInt(2, 5, a === 2 ? [2] : []);
const sum = a + b;
return {
chapterId: 'N3',
tier: 2,
title: "Produit de puissances d'un même nombre entier",
statement: `Écrire sous la forme $${base}^k$.\n**Quelle est la valeur de l'exposant $k$ pour le calcul :**\n$$${base}^{${a}} \\times ${base}^{${b}}$$`,
type: 'exact',
answer: String(sum),
hint1: `Écris les facteurs de chaque puissance, puis compte tous les facteurs $${base}$.`,
solution: `Il y a $${a} + ${b} = ${sum}$ facteurs $${base}$ :\n$$${base}^{${a}} \\times ${base}^{${b}} = ${base}^{${sum}}, \\text{ donc } k = ${sum}$$`
};
}
} else if (t === 3) {
let a, b, c, m;
do {
a = this.randInt(2, 9);
b = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 12, 15]);
c = this.randChoice([2, 4, 5, 8]);
m = a * b / c;
} while (Number.isInteger(m) && m % 10 === 0 || Math.round(m * 1000) / 1000 !== m || String(m).replace('.', '').replace(/^0+/, '').length > 4);
const p = this.randInt(2, 6);
const q = this.randInt(-5, 2, [0]);
const r = this.randInt(-3, 4, [0, 1]);
const exp10 = (p + q) - r;
let k = 0;
let M = m;
while (M >= 10) { M = this.roundNum(M / 10); k++; }
while (M < 1) { M = this.roundNum(M * 10); k--; }
const finalExp = exp10 + k;
const fd = (x) => this.formatDecimal(x);
const pow = (e) => `10^{${e}}`;
const normStep = k === 0
? ''
: ` = ${fd(M)} \\times ${pow(k)} \\times ${pow(exp10)}`;
return {
chapterId: 'N3',
tier: 3,
title: "Calcul scientifique type Brevet",
statement: `Donner la notation scientifique de :\n$$C = \\frac{${a} \\times ${pow(p)} \\times ${b} \\times ${pow(q)}}{${c} \\times ${pow(r)}}$$\n*(Réponse sous la forme $a \\times 10^n$ avec $1 \\leq a < 10$ ; saisir par exemple \`2,5*10^-3\`.)*`,
type: 'exact',
answer: `${M}*10^${finalExp}`,
hint1: "Regroupe d'une part les nombres décimaux et d'autre part les puissances de 10.",
hint2: `Nombres : $\\frac{${a} \\times ${b}}{${c}} = ${fd(m)}$. Puissances : $\\frac{${pow(p)} \\times ${pow(q)}}{${pow(r)}} = 10^{${p} + (${q}) - (${r})} = ${pow(exp10)}$. Vérifie enfin que le premier facteur est compris entre 1 et 10.`,
solution: `$$C = \\left(\\frac{${a} \\times ${b}}{${c}}\\right) \\times \\left(\\frac{${pow(p)} \\times ${pow(q)}}{${pow(r)}}\\right)$$\nNombres : $\\dfrac{${a} \\times ${b}}{${c}} = ${fd(m)}$.\nPuissances de 10 : $${this._h3a_cnt(10, [p, q], [r]).tex}$. ${this._h3a_cnt(10, [p, q], [r]).expl}\n$$C = ${fd(m)} \\times ${pow(exp10)}${normStep} = ${fd(M)} \\times ${pow(finalExp)}$$`
};
} else {
const p = this.randInt(2, 4);
const q = this.randInt(2, 3, p === 2 ? [2] : []);
const r = this.randInt(-6, -2);
const s = this.randInt(-4, 3, [0]);
const finalExp = p * q + r - s;
const a = this.randChoice([2, 5, 8]);
const b = this.randChoice([4, 6, 9]);
const c = this.randChoice([3, 12, 15]);
const [sN, sD] = this.simplifyFraction(a * b, c);
const coeff = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: 'N3',
tier: 4,
title: "Défi Seconde : Puissances imbriquées et exposants négatifs",
statement: `Simplifier sous la forme d'une seule puissance de 10 :\n$$D = \\dfrac{(10^{${p}})^{${q}} \\times 10^{${r}}}{10^{${s}}}$$`,
type: 'exact',
answer: `10^${finalExp}`,
placeholder: "Ex: 10^5 ou 10^-3",
hint1: `Commence par la puissance de puissance : $(10^{${p}})^{${q}}$ est le produit de ${q} puissances égales à $10^{${p}}$.`,
hint2: `Garde la fraction complète : $D = \\frac{10^{${p * q}} \\times 10^{${r}}}{10^{${s}}} = \\frac{10^{${p * q + r}}}{10^{${s}}} = 10^{${p * q + r} - (${s})}$.` ,
solution: `$(10^{${p}})^{${q}}$ est le produit de ${q} puissances égales à $10^{${p}}$, soit $${p} \\times ${q} = ${p * q}$ facteurs $10$.\n$$D = \\dfrac{(10^{${p}})^{${q}} \\times 10^{${r}}}{10^{${s}}} = ${this._h3a_cnt(10, [p * q, r], [s]).tex}$$\n${this._h3a_cnt(10, [p * q, r], [s]).expl}`
};
}
},
_h5_spec5N1({ M, m, OP }) {
return [
[/Vocabulaire fondamental/, () => { const w = (m(/\b(somme|différence|produit|quotient)\b/i)[1] || '').toLowerCase(); return OP[w] ? `Le mot « ${w} » indique que l'on ${OP[w]} les deux nombres : écris ce calcul, puis effectue-le.` : null; }],
[/Nommer les termes/, () => { const w = (m(/\b(somme|différence|produit|quotient|division)\b/i)[1] || '').toLowerCase(); return OP[w] ? `Il s'agit d'une ${w} : cherche le nom donné aux nombres que l'on ${OP[w]}.` : null; }],
[/Nature d'un calcul/, () => M[0] ? `Dans $${M[0]}$, repère ce qui est prioritaire, puis demande-toi quelle opération reste à faire tout à la fin.` : null],
[/Placer des parenthèses/, () => { const n = m(/donne \*\*(-?\d+)\*\*/)[1]; return M[0] && n ? `Ici, calcule d'abord $${M[0]}$ sans parenthèses : obtiens-tu $${n}$ ? Sinon, essaie d'entourer une addition ou une soustraction : quelle opération se fait alors en premier ?` : null; }]
];
},
_h5_spec5N2({ title, st, M, m }) {
return [
[/Somme de deux nombres opposés/, () => { const d = m(/\d+/)[0]; return d ? `Deux nombres opposés ont la même distance à zéro, ici $${d}$, et des signes contraires.` : null; }],
[/Opposé d'un nombre/, () => { const d = m(/\d+/)[0]; return d ? `L'opposé a la même distance à zéro, ici $${d}$ : seul le signe change.` : null; }],
[/Comparaison de nombres relatifs \(le plus (grand|petit)\)/, () => {
const g = /grand/.test(title), n = [...st.matchAll(/\$([+-]?\d+)\$/g)].map(x => x[1]);
if (n.length < 2) return null;
if (n[0][0] === '-' && n[1][0] === '-') return `Les distances à zéro sont $${n[0].slice(1)}$ et $${n[1].slice(1)}$. Entre deux nombres négatifs, le plus ${g ? 'grand est le plus proche' : 'petit est le plus éloigné'} de zéro.`;
return `Regarde d'abord les signes de $${n[0]}$ et $${n[1]}$ : un nombre négatif est toujours plus petit qu'un nombre positif.`;
}],
[/Comparaison à l'aide de la distance à zéro/, () => { const n = [...st.matchAll(/\$-(\d+)\$/g)].map(x => x[1]); return n.length >= 2 ? `Les distances à zéro sont $${n[0]}$ et $${n[1]}$ : lequel des deux nombres est le plus proche de zéro, donc le plus à droite ?` : null; }],
[/Chaîne de calculs de relatifs/, () => { const c = m(/\[([^\]]+)\]/)[1]; return c ? `Commence par l'intérieur du crochet : $${c.trim()}$. Remplace chaque soustraction par l'addition de l'opposé, puis reporte le résultat.` : null; }],
[/Comparer à un nombre donné/, () => { const k = m(/strictement (inférieurs|supérieurs) à \$(-?[\d{},]+)\$/); return k[2] ? `Ici, compare chaque nombre à $${k[2]}$, un par un : coche ceux qui lui sont strictement ${k[1]} (un nombre égal à $${k[2]}$ ne compte pas), puis compte les coches.` : null; }],
[/Le plus (petit|grand) de quatre relatifs/, () => {
const ns = M[0] ? M[0].split(/\\; ; \\;/).map(x => x.trim()) : [];
if (ns.length < 2) return null;
const l = ns.map(x => `$${x}$`), liste = `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}`;
return `Ici, classe ${liste} en deux groupes : les négatifs d'un côté, les positifs de l'autre. ${/petit/.test(title) ? "S'il y a plusieurs négatifs, compare leurs distances à zéro." : "S'il y a plusieurs positifs, compare-les entre eux."}`;
}]
];
},
_h5_p(x) {
return x < 0 ? `(${this._h5_n(x)})` : this._h5_n(x);
},
_h5_axis(start, step, n, lab, pts) {
const x0 = 20, x1 = 320, y = 50, px = i => x0 + (i / n) * (x1 - x0);
let s = this._h5_ln(x0 - 10, y, x1 + 12, y, { w: 2 }) + `<polygon points="${x1 + 12},${y - 4} ${x1 + 18},${y} ${x1 + 12},${y + 4}" fill="var(--text-main, #334155)"/>`;
for (let i = 0; i <= n; i++) {
s += this._h5_ln(px(i), y - 6, px(i), y + 6, { w: 1.4 });
if (lab.includes(i)) s += this._h5_tx(px(i), y + 22, this._h5_a(start + i * step), { weight: 500 });
}
for (const p of pts) {
s += `<circle cx="${px(p.i).toFixed(1)}" cy="${y}" r="3.5" fill="#dc2626"/>` + this._h5_tx(px(p.i), y - 12, p.name, { fill: '#dc2626', size: 13 });
}
return this._h5_svg(340, 82, s).replace('<svg ', `<svg role="img" aria-label="Droite graduée, ${n} intervalles égaux. Nombres écrits : ${lab.filter((i) => i <= n).map((i) => `${this._h5_a(start + i * step)} à la graduation ${i}`).join(' ; ')}. ${pts.map((p) => `Point ${p.name} : graduation ${p.i}`).join(' ; ')}. Les graduations sont numérotées à partir de 0, de gauche à droite." `);
},
_h5_grid(m, pts) {
const u = Math.floor(260 / (2 * m)), c = 32 + m * u, W = 64 + 2 * m * u;
let s = '';
for (let k = -m; k <= m; k++) {
s += this._h5_ln(c + k * u, c - m * u, c + k * u, c + m * u, { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 });
s += this._h5_ln(c - m * u, c + k * u, c + m * u, c + k * u, { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 });
}
s += this._h5_ln(c - m * u - 8, c, c + m * u + 10, c, { w: 1.8 }) + this._h5_ln(c, c + m * u + 8, c, c - m * u - 10, { w: 1.8 });
s += this._h5_tx(c - 8, c + 15, '0', { size: 13 }) + this._h5_tx(c + u, c + 15, '1', { size: 13 }) + this._h5_tx(c - 9, c - u + 5, '1', { size: 13 });
s += this._h5_tx(c + m * u + 17, c + 4, 'x', { size: 13 }) + this._h5_tx(c + 11, c - m * u - 12, 'y', { size: 13 });
for (const p of pts) {
const X = c + p.x * u, Y = c - p.y * u;
s += `<circle cx="${X}" cy="${Y}" r="3.5" fill="#dc2626"/>` + this._h5_tx(X + 9, Y - 7, p.name, { fill: '#dc2626', size: 13 });
}
const pas = (n, plus, moins) => (n ? `${String(Math.abs(n)).replace('.', ',')} vers ${n > 0 ? plus : moins}` : ''), lieu = (p) => [pas(p.x, 'la droite', 'la gauche'), pas(p.y, 'le haut', 'le bas')].filter(Boolean).join(' et ') || 'à l\'origine';
return this._h5_svg(W, W, s, 300).replace('<svg ', `<svg role="img" aria-label="Repère gradué de 1 en 1. Graduations comptées à partir de l'origine : ${pts.map((p) => `point ${p.name}, ${lieu(p)}`).join(' ; ')}." `);
},
_h5_old5N1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['add_mult', 'mult_add', 'sub_mult', 'mult_sub', 'add_div', 'sub_div', 'nom_calcul', 'vocabulaire_operation']);
if (subType === 'add_mult') {
const a = this.randInt(2, 25);
const b = this.randInt(2, 12);
const c = this.randInt(2, 12);
const ans = a + b * c;
return {
chapterId: '5N1',
tier: 1,
title: "Priorité de la multiplication : $a + b \\times c$",
statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} + ${b} \\times ${c}$$`,
type: "exact",
answer: String(ans),
hint1: "La multiplication est prioritaire sur l'addition : calcule d'abord le produit.",
solution: `$$A = ${a} + (${b} \\times ${c}) = ${a} + ${b * c} = ${ans}$$`
};
} else if (subType === 'mult_add') {
const a = this.randInt(2, 12);
const b = this.randInt(2, 12);
const c = this.randInt(2, 35);
const ans = a * b + c;
return {
chapterId: '5N1',
tier: 1,
title: "Priorité opératoire : $a \\times b + c$",
statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} \\times ${b} + ${c}$$`,
type: "exact",
answer: String(ans),
hint1: "Effectue d'abord la multiplication, puis ajoute le terme final.",
solution: `$$A = (${a} \\times ${b}) + ${c} = ${a * b} + ${c} = ${ans}$$`
};
} else if (subType === 'sub_mult') {
const b = this.randInt(2, 12);
const c = this.randInt(2, 12);
const a = b * c + this.randInt(3, 30);
const ans = a - b * c;
return {
chapterId: '5N1',
tier: 1,
title: "Priorité opératoire : $a - b \\times c$",
statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} - ${b} \\times ${c}$$`,
type: "exact",
answer: String(ans),
hint1: `Calcule d'abord le produit $${b} \\times ${c} = ${b * c}$, puis soustrais-le de $${a}$.`,
solution: `$$A = ${a} - (${b} \\times ${c}) = ${a} - ${b * c} = ${ans}$$`
};
} else if (subType === 'mult_sub') {
const a = this.randInt(3, 12);
const b = this.randInt(3, 12);
const c = this.randInt(2, a * b - 3);
const ans = a * b - c;
return {
chapterId: '5N1',
tier: 1,
title: "Priorité opératoire : $a \\times b - c$",
statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} \\times ${b} - ${c}$$`,
type: "exact",
answer: String(ans),
hint1: `Effectue d'abord la multiplication $${a} \\times ${b}$, puis soustrais $${c}$.`,
solution: `$$A = (${a} \\times ${b}) - ${c} = ${a * b} - ${c} = ${ans}$$`
};
} else if (subType === 'add_div') {
const c = this.randInt(2, 9);
const q = this.randInt(2, 15);
const b = c * q;
const a = this.randInt(2, 35);
const ans = a + q;
return {
chapterId: '5N1',
tier: 1,
title: "Priorité de la division : $a + b \\div c$",
statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} + ${b} \\div ${c}$$`,
type: "exact",
answer: String(ans),
hint1: `La division est prioritaire sur l'addition : effectue d'abord $${b} \\div ${c}$.`,
solution: `$$A = ${a} + (${b} \\div ${c}) = ${a} + ${q} = ${ans}$$`
};
} else if (subType === 'sub_div') {
const c = this.randInt(2, 9);
const q = this.randInt(2, 15);
const b = c * q;
const a = q + this.randInt(3, 30);
const ans = a - q;
return {
chapterId: '5N1',
tier: 1,
title: "Priorité de la division : $a - b \\div c$",
statement: `Calculer la valeur de l'expression numérique :\n$$A = ${a} - ${b} \\div ${c}$$`,
type: "exact",
answer: String(ans),
hint1: `La division est prioritaire : calcule $${b} \\div ${c} = ${q}$, puis effectue la soustraction.`,
solution: `$$A = ${a} - (${b} \\div ${c}) = ${a} - ${q} = ${ans}$$`
};
} else if (subType === 'nom_calcul') {
const u = this.randInt(12, 96);
const div = this.randInt(2, 9);
const m1 = this.randInt(2, 9);
const m2 = this.randInt(2, 9);
const a = this.randInt(8, 75);
const b = this.randInt(2, 12);
const c = this.randInt(2, 9);
const d = this.randInt(2, 9);
const variants = [
{ expr: `${u} - ${div * this.randInt(2, 10)} \\div ${div}`, ans: "Une différence", lastOp: "la soustraction", reason: "la division est prioritaire, la soustraction est faite en dernier" },
{ expr: `${a} + ${m1} \\times ${m2}`, ans: "Une somme", lastOp: "l'addition", reason: "la multiplication est prioritaire, l'addition est faite en dernier" },
{ expr: `(${a} - ${b}) \\times ${c}`, ans: "Un produit", lastOp: "la multiplication", reason: "la parenthèse est prioritaire, la multiplication est faite en dernier" },
{ expr: `(${c * d} + ${u}) \\div ${c}`, ans: "Un quotient", lastOp: "la division", reason: "la parenthèse est prioritaire, la division est faite en dernier" }
];
const v = this.randChoice(variants);
const opts = ["Une somme", "Une différence", "Un produit", "Un quotient"];
return {
chapterId: '5N1',
tier: 1,
title: "Nature d'un calcul (règle du cours)",
statement: `On considère l'expression suivante :\n$$E = ${v.expr}$$\n**Quelle est la nature de cette expression numérique ?**\n*(Règle du cours : on nomme toujours un calcul par l'opération effectuée en dernier)*`,
type: "mcq",
options: opts,
answer: v.ans,
correctIndex: opts.indexOf(v.ans),
hint1: "Détermine quelle opération est effectuée en dernier en respectant les priorités opératoires.",
solution: `En respectant les priorités, ${v.reason}.\nComme la dernière opération effectuée est ${v.lastOp}, l'expression est donc **${v.ans.toLowerCase()}**.`
};
} else {
const vocab = [
{ op: "une addition", res: "Une somme" },
{ op: "une soustraction", res: "Une différence" },
{ op: "une multiplication", res: "Un produit" },
{ op: "une division", res: "Un quotient" }
];
const v = this.randChoice(vocab);
const opts = ["Une somme", "Une différence", "Un produit", "Un quotient"];
const md = this.randInt(0, 3);
if (md > 0) {
const ops = [['La somme', '+', (a, b) => a + b], ['La différence', '-', (a, b) => a - b], ['Le produit', '\\times', (a, b) => a * b], ['Le quotient', '\\div', (a, b) => a / b]];
let st, ans, dis, sol, title = "Vocabulaire fondamental des 4 opérations";
if (md === 1) {
const i = this.randInt(0, 3), b = this.randInt(2, 9), a = i === 3 ? b * this.randInt(2, 12) : (i === 1 ? b + this.randInt(2, 40) : this.randInt(2, 15));
const val = ops[i][2](a, b);
const all = ops.map(o => o[2](a, b));
st = `${ops[i][0]} de $${a}$ et de $${b}$ est égal${i === 0 || i === 1 ? 'e' : ''} à :`;
ans = String(val); dis = [...new Set(all.filter(x => x !== val && Number.isInteger(x) && x > 0).map(String))];
for (let c = 1; dis.length < 3; c++) if (!dis.includes(String(val + c))) dis.push(String(val + c));
dis = dis.slice(0, 3);
sol = `${ops[i][0]} de $${a}$ et de $${b}$ est le résultat de $${a} ${ops[i][1]} ${b} = ${val}$.`;
} else if (md === 2) {
const i = this.randInt(0, 3), names = ['une addition', 'une soustraction', 'une multiplication', 'une division'];
st = `${ops[i][0]} est le résultat de quelle opération ?`;
ans = names[i].charAt(0).toUpperCase() + names[i].slice(1); dis = names.filter((x, j) => j !== i).map(x => x.charAt(0).toUpperCase() + x.slice(1));
sol = `${ops[i][0]} est le résultat d'${names[i]}.`;
} else {
const a = this.randInt(12, 99), b = this.randInt(2, 9), w = this.randChoice(['div', 'fac', 'som']);
title = "Nommer les termes d'une opération";
if (w === 'div') {
const p = this.randInt(0, 1);
st = `Dans la division $${a * b} \\div ${b}$, comment s'appelle le nombre $${p ? b : a * b}$ ?`;
ans = p ? 'Le diviseur' : 'Le dividende'; dis = [p ? 'Le dividende' : 'Le diviseur', 'Le quotient', 'Le reste'];
sol = `Dans $${a * b} \\div ${b} = ${a}$ : $${a * b}$ est le **dividende**, $${b}$ est le **diviseur** et $${a}$ est le **quotient**.`;
} else if (w === 'fac') {
st = `Dans le produit $${a} \\times ${b}$, comment s'appellent les nombres $${a}$ et $${b}$ ?`;
ans = 'Les facteurs'; dis = ['Les termes', 'Les dividendes', 'Les quotients'];
sol = `Les nombres que l'on multiplie s'appellent les **facteurs** du produit (les termes sont les nombres que l'on additionne ou que l'on soustrait).`;
} else {
st = `Dans la somme $${a} + ${b}$, comment s'appellent les nombres $${a}$ et $${b}$ ?`;
ans = 'Les termes'; dis = ['Les facteurs', 'Les dividendes', 'Les quotients'];
sol = `Les nombres que l'on additionne s'appellent les **termes** de la somme (les facteurs sont les nombres que l'on multiplie).`;
}
}
const o2 = this.shuffle([ans, ...dis]);
return { chapterId: '5N1', tier: 1, title, statement: st, type: "mcq", options: o2, answer: ans, correctIndex: o2.indexOf(ans),
hint1: md === 3 ? "Repère d'abord l'opération : le nom des nombres dépend de l'opération effectuée." : "Chaque opération a un mot pour son résultat. Cherche d'abord les mots dont tu es sûr.",
solution: `${sol}\n**Conclusion** : ${ans}.` };
}
return {
chapterId: '5N1',
tier: 1,
title: "Vocabulaire fondamental des 4 opérations",
statement: `Comment s'appelle le résultat d'**${v.op}** ?`,
type: "mcq",
options: opts,
answer: v.res,
correctIndex: opts.indexOf(v.res),
hint1: "Chaque opération a un mot pour son résultat. Cherche d'abord les trois mots dont tu es sûr.",
solution: `Le résultat d'${v.op} s'appelle **${v.res.toLowerCase()}**.`
};
}
} else if (t === 2) {
const subType = this.randChoice(['par_mult', 'mult_par', 'par_sub', 'par_div', 'distrib']);
if (subType === 'par_mult') {
const a = this.randInt(2, 15);
const b = this.randInt(2, 15);
const c = this.randInt(2, 9);
const ans = (a + b) * c;
return {
chapterId: '5N1',
tier: 2,
title: "Parenthèses prioritaires : $(a + b) \\times c$",
statement: `Calculer la valeur de l'expression suivante :\n$$B = (${a} + ${b}) \\times ${c}$$`,
type: "exact",
answer: String(ans),
hint1: "Les calculs entre parenthèses sont prioritaires sur toutes les autres opérations.",
solution: `$$B = (${a + b}) \\times ${c} = ${ans}$$`
};
} else if (subType === 'mult_par') {
const a = this.randInt(2, 9);
const b = this.randInt(8, 25);
const c = this.randInt(2, b - 2);
const ans = a * (b - c);
return {
chapterId: '5N1',
tier: 2,
title: "Parenthèses prioritaires : $a \\times (b - c)$",
statement: `Calculer la valeur de l'expression suivante :\n$$B = ${a} \\times (${b} - ${c})$$`,
type: "exact",
answer: String(ans),
hint1: `Calcule d'abord la soustraction entre parenthèses : $${b} - ${c} = ${b - c}$.`,
solution: `$$B = ${a} \\times (${b} - ${c}) = ${a} \\times ${b - c} = ${ans}$$`
};
} else if (subType === 'par_sub') {
const a = this.randInt(25, 95);
const b = this.randInt(2, 12);
const c = this.randInt(2, 9);
if (a - b * c < 1) return this._h5_old5N1(t);
const ans = a - (b * c);
return {
chapterId: '5N1',
tier: 2,
title: "Priorité des parenthèses : $a - (b \\times c)$",
statement: `Calculer la valeur de l'expression suivante :\n$$B = ${a} - (${b} \\times ${c})$$`,
type: "exact",
answer: String(ans),
hint1: `Effectue le calcul entre parenthèses en premier : $${b} \\times ${c} = ${b * c}$.`,
solution: `$$B = ${a} - ${b * c} = ${ans}$$`
};
} else if (subType === 'par_div') {
const c = this.randInt(2, 9);
const q = this.randInt(3, 15);
const total = c * q;
const a = this.randInt(2, total - 2);
const b = total - a;
return {
chapterId: '5N1',
tier: 2,
title: "Parenthèses et division : $(a + b) \\div c$",
statement: `Calculer la valeur de l'expression suivante :\n$$B = (${a} + ${b}) \\div ${c}$$`,
type: "exact",
answer: String(q),
hint1: `Calcule la somme entre parenthèses en premier : $${a} + ${b} = ${total}$.`,
solution: `$$B = (${total}) \\div ${c} = ${q}$$`
};
} else {
const k = this.randInt(2, 15);
const a = this.randInt(11, 99);
const b = (a < 45 ? this.randChoice([50, 100]) : this.randChoice([100, 200])) - a;
const ans = k * (a + b);
return {
chapterId: '5N1',
tier: 2,
title: "Distributivité et calcul astucieux",
statement: `Calculer astucieusement en factorisant par $${k}$ :\n$$B = ${k} \\times ${a} + ${k} \\times ${b}$$`,
type: "exact",
answer: String(ans),
hint1: `Formule de factorisation : $k \\times a + k \\times b = k \\times (a + b) = ${k} \\times (${a} + ${b})$.`,
solution: `$$B = ${k} \\times (${a} + ${b}) = ${k} \\times ${a + b} = ${ans}$$`
};
}
} else if (t === 3) {
const subType = this.randChoice(['prod_prod', 'prod_par_par', 'chain_4', 'bracket_simple']);
if (subType === 'prod_prod') {
const a = this.randInt(2, 12);
const b = this.randInt(2, 12);
const c = this.randInt(2, 12);
const d = this.randInt(2, 12);
const isPlus = Math.random() < 0.5;
if (!isPlus && a * b - c * d < 1) return this._h5_old5N1(t);
const ans = isPlus ? (a * b + c * d) : (a * b - c * d);
return {
chapterId: '5N1',
tier: 3,
title: `Somme/différence de deux produits : $a \\times b ${isPlus ? '+' : '-'} c \\times d$`,
statement: `Calculer la valeur exacte de l'expression :\n$$C = ${a} \\times ${b} ${isPlus ? '+' : '-'} ${c} \\times ${d}$$`,
type: "exact",
answer: String(ans),
hint1: `Les multiplications sont prioritaires : calcule $${a} \\times ${b} = ${a * b}$ et $${c} \\times ${d} = ${c * d}$.`,
solution: `$$C = ${a} \\times ${b} ${isPlus ? '+' : '-'} ${c} \\times ${d} = ${a * b} ${isPlus ? '+' : '-'} ${c * d} = ${ans}$$`
};
} else if (subType === 'prod_par_par') {
const a = this.randInt(12, 35);
const b = this.randInt(2, 12);
const c = this.randInt(2, 12);
const d = this.randInt(2, 12);
const ans = (a - b) * (c + d);
return {
chapterId: '5N1',
tier: 3,
title: "Produit de deux parenthèses : $(a - b) \\times (c + d)$",
statement: `Calculer la valeur de l'expression :\n$$C = (${a} - ${b}) \\times (${c} + ${d})$$`,
type: "exact",
answer: String(ans),
hint1: "Calcule séparément l'intérieur de chaque parenthèse avant de multiplier les deux résultats.",
solution: `$$C = (${a} - ${b}) \\times (${c} + ${d}) = ${a - b} \\times ${c + d} = ${ans}$$`
};
} else if (subType === 'chain_4') {
const a = this.randInt(30, 95);
const b = this.randInt(2, 9);
const c = this.randInt(2, 9);
const d = this.randInt(2, 20);
if (a - b * c < 1) return this._h5_old5N1(t);
const ans = a - b * c + d;
return {
chapterId: '5N1',
tier: 3,
title: "Enchaînement d'opérations : $a - b \\times c + d$",
statement: `Calculer la valeur de l'expression numérique :\n$$C = ${a} - ${b} \\times ${c} + ${d}$$`,
type: "exact",
answer: String(ans),
hint1: `Effectue d'abord la multiplication $${b} \\times ${c} = ${b * c}$, puis les additions/soustractions de gauche à droite.`,
solution: `1. Multiplication prioritaire : $${b} \\times ${c} = ${b * c}$.\n2. De gauche à droite :\n$$C = ${a} - ${b * c} + ${d} = ${a - b * c} + ${d} = ${ans}$$`
};
} else {
const c = this.randInt(2, 9);
const d = this.randInt(2, 9);
const b = c + d + this.randInt(2, 12);
const a = this.randInt(2, 9);
const ans = a * (b - (c + d));
return {
chapterId: '5N1',
tier: 3,
title: "Parenthèses et crochets imbriqués",
statement: `Calculer la valeur de l'expression :\n$$C = ${a} \\times [${b} - (${c} + ${d})]$$`,
type: "exact",
answer: String(ans),
hint1: `Effectue d'abord la parenthèse intérieure $(${c} + ${d}) = ${c + d}$, puis le crochet $${b} - ${c + d}$.`,
solution: `$$C = ${a} \\times [${b} - (${c} + ${d})] = ${a} \\times [${b} - ${c + d}] = ${a} \\times ${b - (c + d)} = ${ans}$$`
};
}
} else {
const d = this.randInt(2, 8);
const q = this.randInt(5, 18);
const innerMul = this.randInt(3, 9);
const innerSub = this.randInt(2, 12);
const inner = innerMul * this.randInt(2, 6) - innerSub;
const bracketStart = inner + d * this.randInt(2, 10);
const left = (bracketStart - inner) / d;
const m = this.randInt(2, 8);
const p = this.randInt(3, 10);
const r = this.randInt(2, p - 1);
const right = p - r;
const add = this.randInt(8, 60);
const bracketValue = bracketStart - inner;
const rightProduct = m * right;
const subtotal = left + rightProduct;
const ans = left + m * right + add;
const cfg = {
expr: `[${bracketStart} - (${innerMul} \\times ${Math.round((inner + innerSub) / innerMul)} - ${innerSub})] \\div ${d} + ${m} \\times (${p} - ${r}) + ${add}`,
step1: `${innerMul} \\times ${Math.round((inner + innerSub) / innerMul)} - ${innerSub} = ${inner}`,
step2: `${bracketStart} - ${inner} = ${bracketStart - inner}`,
step3: `${bracketStart - inner} \\div ${d} = ${left}`,
step4: `${p} - ${r} = ${right}`,
step5: `${left} + ${m} \\times ${right} + ${add} = ${ans}`,
ans
};
return {
chapterId: '5N1',
tier: 4,
title: "Défi : Expression complexe avec crochets et parenthèses imbriquées",
statement: `Calculer la valeur exacte de l'expression :\n$$E = ${cfg.expr}$$`,
type: "exact",
answer: String(cfg.ans),
hint1: "Règle des priorités imbriquées : on commence par les parenthèses les plus intérieures, puis les crochets, puis les multiplications/divisions, et enfin les additions/soustractions.",
solution: `1. Calcule la parenthèse intérieure : $${cfg.step1}$.\n2. Effectue la soustraction dans le crochet : $${cfg.step2}$.\n3. Effectue la division : $${cfg.step3}$.\n4. Calcule la seconde parenthèse : $${cfg.step4}$.\n5. Termine les opérations en conservant toute l'expression à chaque étape :\n$$E = [${bracketStart} - (${innerMul} \\times ${Math.round((inner + innerSub) / innerMul)} - ${innerSub})] \\div ${d} + ${m} \\times (${p} - ${r}) + ${add}$$\n$$E = [${bracketStart} - ${inner}] \\div ${d} + ${m} \\times (${p} - ${r}) + ${add}$$\n$$E = ${bracketValue} \\div ${d} + ${m} \\times (${p} - ${r}) + ${add}$$\n$$E = ${left} + ${m} \\times (${p} - ${r}) + ${add}$$\n$$E = ${left} + ${m} \\times ${right} + ${add}$$\n$$E = ${left} + ${rightProduct} + ${add}$$\n$$E = ${subtotal} + ${add} = ${cfg.ans}$$`
};
}
},
_h5_old5N2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['two_neg', 'pos_neg_easy', 'opposites', 'opp_def', 'zero_dist', 'compare_rel']);
if (subType === 'two_neg') {
const a = this.randInt(2, 25);
const b = this.randInt(2, 25);
const ans = -(a + b);
return {
chapterId: '5N2',
tier: 1,
title: "Addition de deux nombres relatifs négatifs",
statement: `Calculer la somme de deux nombres de même signe :\n$$S = (-${a}) + (-${b})$$`,
type: "exact",
answer: String(ans),
hint1: "On recule deux fois sur la droite graduée. Que fait-on des deux distances à zéro ?",
solution: `$$S = -(${a} + ${b}) = ${ans}$$`
};
} else if (subType === 'pos_neg_easy') {
const isPosFirst = Math.random() < 0.5;
const pos = this.randInt(5, 30);
const neg = this.randInt(2, 25);
const ans = pos - neg;
return {
chapterId: '5N2',
tier: 1,
title: "Addition d'un nombre positif et d'un nombre négatif",
statement: isPosFirst
? `Calculer la somme suivante :\n$$S = ${pos} + (-${neg})$$`
: `Calculer la somme suivante :\n$$S = (-${neg}) + ${pos}$$`,
type: "exact",
answer: String(ans),
hint1: "Ajouter un nombre négatif revient à reculer sur la droite graduée : cela équivaut à soustraire sa distance à zéro.",
solution: isPosFirst
? `$$S = ${pos} - ${neg} = ${ans}$$`
: `$$S = (-${neg}) + ${pos} = ${pos} - ${neg} = ${ans}$$`
};
} else if (subType === 'opposites') {
const forme = this.randInt(1, 4);
if (forme > 1) {
const n = this.randInt(3, 40), e = Math.random() < 0.5 ? -n : n;
let m = this.randInt(2, 30); if (m === n) m += 1;
if (Math.random() < 0.5) m = -m;
const par = (x) => (x < 0 ? `(${x})` : `${x}`);
return Object.assign({ chapterId: '5N2', tier: 1, title: "Somme de deux nombres opposés", type: "exact" }, forme === 2 ? {
statement: `Quel nombre complète cette égalité ?\n$$${par(e)} + \\ldots = 0$$`,
answer: String(-e),
hint1: "Sur la droite graduée, comment revenir à zéro ? De combien faut-il se déplacer, et dans quel sens ?",
solution: `$$${par(e)} + ${par(-e)} = 0$$\nLa somme de deux nombres opposés est égale à $0$ : le nombre cherché est l'opposé de $${e}$, c'est-à-dire $${-e}$.`
} : {
statement: `Calculer la somme suivante :\n$$S = ${par(e)} + ${par(m)} + ${par(-e)}$$`,
answer: String(m),
hint1: "On peut changer l'ordre des termes d'une somme. Deux de ces nombres ont une somme très simple : lesquels ?",
solution: `Les nombres $${e}$ et $${-e}$ sont opposés : leur somme est égale à $0$.\n$$S = 0 + ${par(m)} = ${m}$$`
});
}
const a = this.randInt(3, 40);
return {
chapterId: '5N2',
tier: 1,
title: "Somme de deux nombres opposés",
statement: `Calculer la somme suivante :\n$$S = (-${a}) + (+${a})$$`,
type: "exact",
answer: "0",
placeholder: "Ex: 0",
hint1: "Deux nombres opposés ont des signes contraires et la même distance à zéro. Leur somme est toujours nulle.",
solution: `$$(-${a}) + (+${a}) = 0$$\nLa somme de deux nombres opposés est toujours égale à $0$.`
};
} else if (subType === 'opp_def') {
const isNeg = Math.random() < 0.5;
const n = this.randInt(3, 50);
const numStr = isNeg ? `-${n}` : `+${n}`;
const ans = isNeg ? String(n) : `-${n}`;
return {
chapterId: '5N2',
tier: 1,
title: "Opposé d'un nombre relatif",
statement: `**Quel est l'opposé du nombre relatif $${numStr}$ ?**`,
type: "exact",
answer: ans,
hint1: "Deux nombres opposés ont la même distance à zéro mais des signes contraires.",
solution: `L'opposé de $${numStr}$ est **$${ans}$** car $(${numStr}) + (${ans}) = 0$.`
};
} else if (subType === 'zero_dist') {
const x = this.randInt(2, 40);
const y = x + this.randInt(1, 25);
const [p, q] = Math.random() < 0.5 ? [x, y] : [y, x];
const ans = `$-${x} > -${y}$, car $-${x}$ est le plus proche de zéro`;
const opts = this.shuffle([
ans,
`$-${x} < -${y}$, car $-${x}$ est le plus proche de zéro`,
`$-${y} > -${x}$, car $-${y}$ est le plus loin de zéro`,
`$-${x} < -${y}$, car $${x} < ${y}$`
]);
return {
chapterId: '5N2',
tier: 1,
title: "Comparaison à l'aide de la distance à zéro",
statement: `On compare les nombres négatifs $-${p}$ et $-${q}$.\n**Quelle affirmation est juste ?**`,
type: "mcq",
options: opts,
answer: ans,
correctIndex: opts.indexOf(ans),
hint1: "Place les deux nombres sur une droite graduée : le plus proche de zéro est-il à gauche ou à droite de l'autre ?",
solution: `Les distances à zéro sont $${x}$ et $${y}$, et $${x} < ${y}$ : $-${x}$ est le plus proche de zéro, donc le plus à droite sur la droite graduée. Ainsi, $-${x} > -${y}$.`
};
} else {
const isTwoNeg = Math.random() < 0.6;
let n1, n2;
if (isTwoNeg) {
n1 = -this.randInt(2, 35);
do { n2 = -this.randInt(2, 35); } while (n1 === n2);
} else {
n1 = -this.randInt(1, 30);
n2 = this.randInt(1, 30);
}
const maxVal = Math.max(n1, n2);
const minVal = Math.min(n1, n2);
const askMax = Math.random() < 0.5;
const target = askMax ? maxVal : minVal;
const label = askMax ? "le plus grand" : "le plus petit";
const n1Str = n1 > 0 ? `+${n1}` : `${n1}`;
const n2Str = n2 > 0 ? `+${n2}` : `${n2}`;
const targetStr = target > 0 ? `+${target}` : `${target}`;
const opts = [`$${n1Str}$`, `$${n2Str}$`];
return {
chapterId: '5N2',
tier: 1,
title: `Comparaison de nombres relatifs (${label})`,
statement: `Entre les deux nombres relatifs $${n1Str}$ et $${n2Str}$ :\n**Quel est le nombre ${label} ?**`,
type: "mcq",
options: opts,
answer: `$${targetStr}$`,
correctIndex: opts.indexOf(`$${targetStr}$`),
hint1: isTwoNeg
? "Entre deux nombres négatifs, le plus grand est celui qui est le plus proche de zéro (la plus petite distance à zéro)."
: "Tout nombre positif est toujours strictement supérieur à tout nombre négatif.",
solution: `Sur la droite graduée, $${minVal} < ${maxVal}$.\nLe nombre ${label} est donc **$${targetStr}$**.`
};
}
} else if (t === 2) {
const subType = this.randChoice(['neg_dominant', 'pos_dominant', 'sub_easy', 'trou']);
if (subType === 'neg_dominant') {
const a = this.randInt(7, 35);
const b = this.randInt(2, a - 1);
const ans = -a + b;
return {
chapterId: '5N2',
tier: 2,
title: "Addition de signes contraires (résultat négatif)",
statement: `Calculer la somme suivante :\n$$S = (-${a}) + ${b}$$`,
type: "exact",
answer: String(ans),
hint1: `Les signes sont contraires. Lequel des deux nombres, $-${a}$ ou $${b}$, est le plus loin de zéro ?`,
solution: `$$(-${a}) + ${b} = -(${a} - ${b}) = ${ans}$$`
};
} else if (subType === 'pos_dominant') {
const a = this.randInt(3, 25);
const b = a + this.randInt(3, 25);
const ans = -a + b;
return {
chapterId: '5N2',
tier: 2,
title: "Addition de signes contraires (résultat positif)",
statement: `Calculer la somme suivante :\n$$S = (-${a}) + ${b}$$`,
type: "exact",
answer: String(ans),
hint1: `Les signes sont contraires. Lequel des deux nombres, $-${a}$ ou $${b}$, est le plus loin de zéro ?`,
solution: `$$(-${a}) + ${b} = ${b} - ${a} = ${ans}$$`
};
} else if (subType === 'sub_easy') {
const a = this.randInt(2, 25);
const diff = this.randInt(3, 25);
const b = a + diff;
const ans = -diff;
return {
chapterId: '5N2',
tier: 2,
title: "Soustraction simple aboutissant à un nombre négatif",
statement: `Calculer la différence suivante :\n$$D = ${a} - ${b}$$`,
type: "exact",
answer: String(ans),
hint1: `On part de $${a}$ et on recule de $${b}$ sur la droite graduée : de quel côté de zéro arrive-t-on ?`,
solution: `$$D = ${a} - ${b} = -(${b} - ${a}) = ${ans}$$`
};
} else {
const a = this.randInt(3, 25);
const ans = this.randInt(-15, 25);
const b = -a + ans;
return {
chapterId: '5N2',
tier: 2,
title: "Compléter une égalité avec un nombre relatif",
statement: `Trouver le nombre manquant $x$ qui vérifie l'égalité :\n$$(-${a}) + x = ${b}$$`,
type: "exact",
answer: String(ans),
hint1: "On cherche un terme d'une somme : quelle opération permet de le retrouver ?",
solution: `$$x = ${b} - (-${a}) = ${b} + ${a} = ${ans}$$`
};
}
} else if (t === 3) {
const subType = this.randChoice(['sub_neg', 'sub_pos_from_neg', 'sub_two_neg', 'sum_three']);
if (subType === 'sub_neg') {
const a = this.randInt(2, 30);
const b = this.randInt(3, 30);
const ans = a + b;
return {
chapterId: '5N2',
tier: 3,
title: "Soustraction d'un nombre négatif : $a - (-b)$",
statement: `Calculer la différence suivante :\n$$D = ${a} - (-${b})$$`,
type: "exact",
answer: String(ans),
hint1: "Soustraire un nombre relatif revient à ajouter son opposé : $a - (-b) = a + b$.",
solution: `$$D = ${a} - (-${b}) = ${a} + ${b} = ${ans}$$`
};
} else if (subType === 'sub_pos_from_neg') {
const a = this.randInt(3, 25);
const b = this.randInt(4, 25);
const ans = -a - b;
return {
chapterId: '5N2',
tier: 3,
title: "Soustraction d'un nombre positif à un négatif : $(-a) - b$",
statement: `Calculer la différence suivante :\n$$D = (-${a}) - ${b}$$`,
type: "exact",
answer: String(ans),
hint1: `Soustraire $${b}$ revient à ajouter $-${b}$ : $(-${a}) + (-${b})$.`,
solution: `$$D = (-${a}) - ${b} = (-${a}) + (-${b}) = -(${a} + ${b}) = ${ans}$$`
};
} else if (subType === 'sub_two_neg') {
const a = this.randInt(3, 30);
const b = this.randInt(3, 30);
const ans = -a + b;
return {
chapterId: '5N2',
tier: 3,
title: "Soustraction de deux nombres négatifs : $(-a) - (-b)$",
statement: `Calculer la différence suivante :\n$$D = (-${a}) - (-${b})$$`,
type: "exact",
answer: String(ans),
hint1: `Transforme la soustraction en addition de l'opposé : $(-${a}) + (+${b})$.`,
solution: `$$D = (-${a}) - (-${b}) = (-${a}) + ${b} = ${ans}$$`
};
} else {
const a = this.randInt(2, 25);
const b = this.randInt(2, 25);
const c = this.randInt(2, 25);
const ans = -a + b - c;
return {
chapterId: '5N2',
tier: 3,
title: "Enchaînement d'additions et soustractions de relatifs",
statement: `Calculer :\n$$E = (-${a}) + ${b} - (+${c})$$`,
type: "exact",
answer: String(ans),
hint1: `Effectue les calculs de gauche à droite : commence par $(-${a}) + ${b} = ${-a + b}$.`,
solution: `1. Première somme : $(-${a}) + ${b} = ${-a + b}$.\n2. Soustraction finale :\n$$E = (${-a + b}) - ${c} = ${ans}$$`
};
}
} else {
const a = this.randChoice([-30, -25, -20, -15, 15, 20, 25, 30, 35, 40]);
const x1 = this.randInt(5, 22);
const x2 = this.randInt(4, 20);
const x3 = this.randInt(3, 18, [x1 - x2]);
const valCrochet = -x1 + x2 + x3;
const c = this.randChoice([-20, -15, -12, -10, 10, 12, 15, 20]);
const ans = a - valCrochet + c;
const cStr = c < 0 ? `+ (${c})` : `- (-${c})`;
const expr = `${a < 0 ? `(${a})` : a} - [(-${x1}) + ${x2} - (-${x3})] ${cStr}`;
const stepCrochet = `(-${x1}) + ${x2} + ${x3} = ${valCrochet}`;
const stepFinal = `${a < 0 ? `(${a})` : a} - (${valCrochet}) ${cStr} = ${ans}`;
return {
chapterId: '5N2',
tier: 4,
title: "Défi : Chaîne de calculs de relatifs avec crochets",
statement: `Calculer la valeur exacte de l'expression numérique :\n$$A = ${expr}$$`,
type: "exact",
answer: String(ans),
hint1: "Étape 1 : Calcule d'abord la valeur entre crochets en transformant toutes les soustractions en additions d'opposés.\nÉtape 2 : Effectue la suite d'additions de gauche à droite.",
solution: `1. Calcul de l'intérieur des crochets :\n$$${stepCrochet}$$\n2. Remplacement et calcul final :\n$$A = ${stepFinal}$$`
};
}
},
_h5_cfg5N1() {
const PRIO = "**Priorités opératoires** : on effectue d'abord les calculs entre parenthèses (les plus intérieures d'abord), puis les multiplications et divisions de gauche à droite, enfin les additions et soustractions de gauche à droite.";
return {
old: [4, 3, 2, 1],
h2: [
[/Nature d'un calcul/, "On nomme une expression d'après la **dernière opération effectuée** : somme (+), différence (−), produit (×), quotient (÷)."],
[/Nommer les termes/, "Les nombres d'une somme ou d'une différence sont des **termes**, ceux d'un produit des **facteurs** ; dans une division, on divise le **dividende** par le **diviseur** pour obtenir le **quotient**."],
[/Vocabulaire/, "Le résultat d'une addition est une somme, d'une soustraction une différence, d'une multiplication un produit, d'une division un quotient."],
[/Distributivité/, "**Distributivité** : $k \\times a + k \\times b = k \\times (a + b)$ ; on regroupe pour obtenir un calcul plus simple."],
[/crochets|Crochets/, "Avec des parenthèses et des crochets, on commence par les parenthèses **les plus intérieures**, puis les crochets ; ensuite × et ÷, enfin + et −."]
],
h2def: [PRIO, PRIO, PRIO, PRIO],
h1: [
[/deux produits/, "Calcule chacun des deux produits séparément, puis effectue l'opération qui les relie."],
[/Enchaînement d'opérations/, "Effectue d'abord la multiplication, puis les additions et soustractions de gauche à droite."],
[/crochets/, "Commence par la parenthèse la plus intérieure, puis termine le calcul du crochet avant de multiplier."],
[/Parenthèses et division/, "Calcule d'abord la somme entre parenthèses, puis divise le résultat."],
[/Priorité des parenthèses/, "Commence par le produit écrit entre parenthèses, puis effectue la soustraction."],
[/Produit de deux parenthèses/, "Calcule séparément le contenu de chaque parenthèse, puis multiplie les deux résultats."],
[/a \\times \(b - c\)|\(a \+ b\) \\times c/, "Calcule d'abord l'intérieur de la parenthèse, puis multiplie le résultat."],
[/a - b \\times c|a \\times b - c|a \\times b \+ c|a \+ b \\times c/, "Repère l'opération prioritaire (la multiplication), calcule-la, puis termine par l'addition ou la soustraction."],
[/division/, "Repère la division : elle est prioritaire sur l'addition et la soustraction. Effectue-la en premier."]
],
f: {
1: ['decimaux', 'erreur', 'div_dec'],
2: ['traduire_qcm', 'trait_fraction', 'erreur2', 'div_dec'],
3: ['probleme', 'trait_fraction', 'traduire_calc', 'missing', 'div_dec'],
4: ['probleme4', 'parenth_place', 'missing4', 'traduire_calc', 'div_dec']
}
};
},
_h5_gen5N1(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
const PRIO = "**Priorités opératoires** : d'abord les calculs entre parenthèses, ensuite les multiplications et divisions de gauche à droite, enfin les additions et soustractions de gauche à droite.";
if (fam === 'decimaux') {
const a = R(2, 30), b = R(11, 49) / 10, c = R(2, 9), op = this.randChoice(['+', '-']);
const p = +(b * c).toFixed(2);
const A = op === '+' ? a : Math.ceil(p) + R(1, 20), res = op === '+' ? +(A + p).toFixed(2) : +(A - p).toFixed(2);
return this._h5_q({
title: 'Priorités avec des nombres décimaux',
statement: `Calculer :\n$$A = ${N(A)} ${op} ${N(b)} \\times ${c}$$`,
answer: this._h5_a(res),
hint1: `Repère l'opération prioritaire : ce n'est pas ${op === '+' ? "l'addition" : 'la soustraction'}.`,
hint2: PRIO,
solution: `**Étape 1** : la multiplication est prioritaire : $${N(b)} \\times ${c} = ${N(p)}$.\n**Étape 2** : $A = ${N(A)} ${op} ${N(p)} = ${N(res)}$.\n**Conclusion** : $A = ${N(res)}$.`,
_v: { k: '5N1.lin', a: A, op, b, c }
});
}
if (fam === 'div_dec') {
const H1 = "Multiplie le dividende et le diviseur par un même nombre (10 ou 100) pour que le diviseur devienne entier : le quotient ne change pas.";
const H2 = (b, m, d) => `Ici, le diviseur $${N(b)}$ a ${m === 10 ? 'un chiffre' : 'deux chiffres'} après la virgule : on multiplie les deux nombres par $${m}$, et le diviseur devient $${d}$.`;
const STEP = (b, m) => `**Étape 1** : le diviseur $${N(b)}$ a ${m === 10 ? 'un chiffre' : 'deux chiffres'} après la virgule : on multiplie le dividende et le diviseur par $${m}$, ce qui ne change pas le quotient.`;
if (t === 2 && Math.random() < 0.5) {
const d = this.randChoice([4, 5, 6, 8, 12, 15, 25, 35, 45, 75]), q = R(2, 13), D = q * d;
const m = 100, a = D / m, b = d / m;
const opt = (x, y) => `$${N(x)} \\div ${N(y)}$`;
const correct = opt(D, d);
return this._h5_mcq({
title: 'Rendre le diviseur entier',
statement: `On veut calculer $${N(a)} \\div ${N(b)}$ en se ramenant à un diviseur entier.\n**Quelle division a le même quotient ?**`,
hint1: H1,
hint2: H2(b, m, d),
solution: `${STEP(b, m)}\n**Étape 2** : $${N(a)} \\div ${N(b)} = ${N(D)} \\div ${N(d)}$.\n**Conclusion** : la bonne réponse est $${N(D)} \\div ${N(d)}$ (les deux nombres ont été multipliés par $${m}$).`,
_v: { k: '5N1.divdecq', D, d }
}, correct, [opt(D, b), opt(a, d), opt(D, d * 10)]);
}
if (t === 4) {
const d = this.randChoice([2, 4, 5, 8, 12, 15, 16, 25]);
let n; do { n = R(11, 99); } while (n % 10 === 0);
const m = 10, a = n * d / 100, b = d / m, D = n * d / 10, res = n / 10;
return this._h5_q({
title: 'Diviser par un décimal : quotient décimal',
statement: `Calculer l'écriture décimale exacte de :\n$$Q = ${N(a)} \\div ${N(b)}$$`,
answer: this._h5_a(res),
hint1: H1,
hint2: H2(b, m, d),
solution: `${STEP(b, m)}\n**Étape 2** : $Q = ${N(a)} \\div ${N(b)} = ${N(D)} \\div ${N(d)}$.\n**Étape 3** : on pose la division par l'entier $${N(d)}$ : $${N(D)} \\div ${N(d)} = ${N(res)}$.\n**Conclusion** : $Q = ${N(res)}$.`,
_v: { k: '5N1.divdec', a, b }
});
}
if (t === 3) {
const [d, m] = this.randChoice([[2, 10], [25, 100], [3, 10], [4, 10], [5, 10], [6, 10], [75, 100], [8, 10], [12, 10], [15, 10]]);
const q = R(4, 24), D = q * d, a = D / m, b = d / m;
const [st, unit] = this.randChoice([
[`Un rouleau de ruban mesure $${N(a)}$ m. On le coupe, sans chute, en morceaux de $${N(b)}$ m.\n**Combien de morceaux obtient-on ?**`, 'morceaux'],
[`Un fût contient $${N(a)}$ L de jus de pomme. On le répartit entièrement dans des bouteilles de $${N(b)}$ L.\n**Combien de bouteilles remplit-on ?**`, 'bouteilles'],
[`Un boulanger dispose de $${N(a)}$ kg de farine. Chaque fournée en utilise $${N(b)}$ kg, et toute la farine est utilisée.\n**Combien de fournées peut-il préparer ?**`, 'fournées'],
[`Une planche de $${N(a)}$ m est découpée, sans perte, en lattes de $${N(b)}$ m.\n**Combien de lattes obtient-on ?**`, 'lattes']
]);
return this._h5_q({
title: 'Problème : diviser par un décimal',
statement: st,
answer: String(q),
hint1: H1,
hint2: H2(b, m, d),
solution: `${STEP(b, m)}\n**Étape 2** : $${N(a)} \\div ${N(b)} = ${N(D)} \\div ${N(d)}$.\n**Étape 3** : $${N(D)} \\div ${N(d)} = ${q}$.\n**Conclusion** : on obtient $${q}$ ${unit}.`,
_v: { k: '5N1.divdec', a, b }
});
}
const m = t === 1 ? 10 : 100;
const d = t === 1 ? this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 25]) : this.randChoice([4, 5, 6, 8, 12, 15, 25, 35, 45, 75]);
const q = t === 1 ? R(2, 12) : R(2, 13), D = q * d, a = D / m, b = d / m;
return this._h5_q({
title: 'Diviser par un nombre décimal',
statement: `Calculer :\n$$Q = ${N(a)} \\div ${N(b)}$$`,
answer: String(q),
hint1: H1,
hint2: H2(b, m, d),
solution: `${STEP(b, m)}\n**Étape 2** : $Q = ${N(a)} \\div ${N(b)} = ${N(D)} \\div ${N(d)}$.\n**Étape 3** : $${N(D)} \\div ${N(d)} = ${q}$.\n**Conclusion** : $Q = ${q}$.`,
_v: { k: '5N1.divdec', a, b }
});
}
if (fam === 'erreur') {
const a = R(3, 15), b = R(2, 9), c = R(2, 9), wrong = (a + b) * c, res = a + b * c;
return this._h5_q({
title: "Repérer l'erreur de priorité",
statement: `Pour calculer $${a} + ${b} \\times ${c}$, Léo écrit : $${a} + ${b} = ${a + b}$ puis $${a + b} \\times ${c} = ${wrong}$.\n**Léo a fait une erreur. Quelle est la valeur correcte de l'expression ?**`,
answer: String(res),
hint1: "Léo a effectué les opérations de gauche à droite sans respecter les priorités. Quelle opération aurait-il dû faire en premier ?",
hint2: "Sans parenthèses, la **multiplication est prioritaire** sur l'addition.",
solution: `**Étape 1** : la multiplication est prioritaire : $${b} \\times ${c} = ${b * c}$.\n**Étape 2** : $${a} + ${b * c} = ${res}$.\n**Conclusion** : la valeur correcte est $${res}$ (et non $${wrong}$ : Léo a calculé $(${a} + ${b}) \\times ${c}$).`,
_v: { k: '5N1.lin', a, op: '+', b, c }
});
}
if (fam === 'erreur2') {
const a = R(30, 80), b = R(5, 15), c = R(2, 9), res = a - (b + c), wrong = a - b + c;
return this._h5_q({
title: 'Erreur de parenthèses',
statement: `Pour calculer $${a} - (${b} + ${c})$, Inès « enlève » les parenthèses et écrit $${a} - ${b} + ${c} = ${wrong}$.\n**Quelle est la valeur correcte de l'expression ?**`,
answer: String(res),
hint1: 'Commence par le calcul entre parenthèses, puis effectue la soustraction.',
hint2: "Les calculs **entre parenthèses** sont effectués en premier. Soustraire une somme, c'est soustraire chacun de ses termes.",
solution: `**Étape 1** : parenthèses : $${b} + ${c} = ${b + c}$.\n**Étape 2** : $${a} - ${b + c} = ${res}$.\n**Conclusion** : la valeur correcte est $${res}$. Inès a calculé $(${a} - ${b}) + ${c}$, ce qui n'est pas la même expression.`,
_v: { k: '5N1.subpar', a, b, c }
});
}
const phrases = [
{ id: 'prod_somme', ph: (a, b, c) => `le produit de ${a} par la somme de ${b} et ${c}`, tex: (a, b, c) => `${a} \\times (${b} + ${c})`, v: (a, b, c) => a * (b + c), bad: (a, b, c) => [`${a} \\times ${b} + ${c}`, `${a} + ${b} \\times ${c}`, `(${a} + ${b}) \\times ${c}`] },
{ id: 'somme_prod', ph: (a, b, c) => `la somme de ${a} et du produit de ${b} par ${c}`, tex: (a, b, c) => `${a} + ${b} \\times ${c}`, v: (a, b, c) => a + b * c, bad: (a, b, c) => [`(${a} + ${b}) \\times ${c}`, `${a} \\times ${b} + ${c}`, `${a} + ${b} + ${c}`] },
{ id: 'diff_quot', ph: (a, b, c) => `la différence entre ${a} et le quotient de ${b} par ${c}`, tex: (a, b, c) => `${a} - ${b} \\div ${c}`, v: (a, b, c) => a - b / c, bad: (a, b, c) => [`(${a} - ${b}) \\div ${c}`, `${b} \\div ${c} - ${a}`, `${a} - ${b} \\times ${c}`] },
{ id: 'quot_somme', ph: (a, b, c) => `le quotient de la somme de ${a} et ${b} par ${c}`, tex: (a, b, c) => `(${a} + ${b}) \\div ${c}`, v: (a, b, c) => (a + b) / c, bad: (a, b, c) => [`${a} + ${b} \\div ${c}`, `${c} \\div (${a} + ${b})`, `${a} \\div ${c} + ${b}`] },
{ id: 'triple_diff', ph: (a, b) => `le triple de la différence entre ${a} et ${b}`, tex: (a, b) => `3 \\times (${a} - ${b})`, v: (a, b) => 3 * (a - b), bad: (a, b) => [`3 \\times ${a} - ${b}`, `${a} - 3 \\times ${b}`, `3 + (${a} - ${b})`] }
];
const pickPhrase = () => {
const f = this.randChoice(phrases);
let a, b, c;
if (f.id === 'diff_quot') { c = R(2, 9); b = c * R(2, 9); a = b / c + R(3, 40); }
else if (f.id === 'quot_somme') { c = R(2, 9); const s = c * R(3, 12); a = R(1, s - 1); b = s - a; }
else if (f.id === 'triple_diff') { b = R(2, 20); a = b + R(2, 20); c = 0; }
else { a = R(2, 12); b = R(2, 12); c = R(2, 12); }
return { f, a, b, c };
};
if (fam === 'traduire_qcm') {
const { f, a, b, c } = pickPhrase();
const good = `$${f.tex(a, b, c)}$`;
return this._h5_mcq({
title: 'Traduire une phrase par une expression',
statement: `Quelle expression traduit la phrase : « **${f.ph(a, b, c)}** » ?`,
hint1: "Repère d'abord la **dernière opération** citée par la phrase (« le produit de… », « la somme de… ») : c'est elle qui donne la nature de l'expression.",
hint2: "Quand un terme ou un facteur est lui-même un calcul (« la somme de… », « la différence entre… »), il faut souvent l'écrire **entre parenthèses** pour qu'il soit calculé en premier.",
solution: `La phrase décrit ${f.ph(a, b, c)}.\n**Étape 1** : on écrit l'opération principale.\n**Étape 2** : on place des parenthèses si nécessaire pour que le calcul intérieur soit fait en premier.\n**Conclusion** : l'expression est $${f.tex(a, b, c)}$, qui vaut $${N(f.v(a, b, c))}$.`,
_v: { k: '5N1.trad', id: f.id, a, b, c, mode: 'tex' }
}, good, f.bad(a, b, c).map(s => `$${s}$`));
}
if (fam === 'traduire_calc') {
const { f, a, b, c } = pickPhrase();
const v = f.v(a, b, c);
return this._h5_q({
title: 'Traduire puis calculer',
statement: `Écrire en une seule expression, puis calculer : « **${f.ph(a, b, c)}** ».`,
answer: this._h5_a(v),
hint1: "Écris d'abord l'expression en utilisant des parenthèses si une somme ou une différence doit être calculée en premier.",
hint2: PRIO,
solution: `**Étape 1** : traduction : $${f.tex(a, b, c)}$.\n**Étape 2** : calcul en respectant les priorités : $${f.tex(a, b, c)} = ${N(v)}$.\n**Conclusion** : le résultat est $${N(v)}$.`,
_v: { k: '5N1.trad', id: f.id, a, b, c, mode: 'val' }
});
}
if (fam === 'trait_fraction') {
if (t <= 2) {
const c = R(2, 9), q = R(3, 15), a = R(2, c * q - 2), b = c * q - a;
return this._h5_q({
title: 'Le trait de fraction regroupe',
statement: `Calculer :\n$$B = \\frac{${a} + ${b}}{${c}}$$`,
answer: String(q),
hint1: 'Calcule le numérateur en entier avant de diviser.',
hint2: 'Le **trait de fraction** joue le rôle de parenthèses : $\\frac{a + b}{c} = (a + b) \\div c$.',
solution: `**Étape 1** : numérateur : $${a} + ${b} = ${a + b}$.\n**Étape 2** : $B = \\frac{${a + b}}{${c}} = ${a + b} \\div ${c} = ${q}$.\n**Conclusion** : $B = ${q}$.`,
_v: { k: '5N1.frac', a, b, c, d: 0, e: 0, f2: 1 }
});
}
let a, b, c, d, e, num, den;
do { a = R(3, 12); b = R(3, 12); d = R(2, 9); e = R(1, 9); den = d + e; c = R(1, 30); num = a * b - c; } while (num <= 0 || num % den !== 0);
return this._h5_q({
title: 'Quotient avec trait de fraction',
statement: `Calculer :\n$$C = \\frac{${a} \\times ${b} - ${c}}{${d} + ${e}}$$`,
answer: String(num / den),
hint1: 'Calcule séparément le numérateur puis le dénominateur, et divise à la fin.',
hint2: 'Le **trait de fraction** joue le rôle de parenthèses : numérateur et dénominateur se calculent d\'abord, en respectant les priorités.',
solution: `**Étape 1** : numérateur : $${a} \\times ${b} - ${c} = ${a * b} - ${c} = ${num}$.\n**Étape 2** : dénominateur : $${d} + ${e} = ${den}$.\n**Étape 3** : $C = \\frac{${num}}{${den}} = ${num / den}$.\n**Conclusion** : $C = ${num / den}$.`,
_v: { k: '5N1.frac', a, b, c, d, e, f2: 2 }
});
}
if (fam === 'probleme') {
const v = R(0, 2);
if (v === 0) {
const n1 = R(2, 5), pA = R(7, 12), n2 = R(2, 6), pE = R(4, 7), tot = n1 * pA + n2 * pE, B = Math.ceil((tot + 1) / 10) * 10 + this.randChoice([0, 10, 20]);
return this._h5_q({
title: 'Problème : une seule expression',
statement: `Au cinéma, une famille achète $${n1}$ places adultes à $${pA}$ € et $${n2}$ places enfants à $${pE}$ €. Elle paie avec $${B}$ €.\nÉcrire **une seule expression** donnant la somme rendue, puis la calculer. **Quelle somme est rendue (en €) ?**`,
answer: String(B - tot),
hint1: 'Calcule le prix total des places, puis retire-le de la somme donnée : utilise des parenthèses pour regrouper le prix total.',
hint2: PRIO,
solution: `**Étape 1** : expression : $${B} - (${n1} \\times ${pA} + ${n2} \\times ${pE})$.\n**Étape 2** : parenthèses : $${n1 * pA} + ${n2 * pE} = ${tot}$.\n**Étape 3** : $${B} - ${tot} = ${B - tot}$.\n**Conclusion** : on lui rend $${B - tot}$ €.`,
_v: { k: '5N1.pb', v, n1, pA, n2, pE, B }
});
}
if (v === 1) {
const k = R(3, 9), r = R(4, 12), tl = R(3, 9);
return this._h5_q({
title: 'Problème : une seule expression',
statement: `Un fleuriste prépare $${k}$ bouquets identiques composés chacun de $${r}$ roses et de $${tl}$ tulipes.\nÉcrire **une seule expression** du nombre total de fleurs, puis la calculer. **Combien de fleurs utilise-t-il ?**`,
answer: String(k * (r + tl)),
hint1: 'Combien de fleurs y a-t-il dans un bouquet ? Combien de bouquets ?',
hint2: 'Une somme qui doit être multipliée s\'écrit **entre parenthèses** : $k \\times (a + b)$.',
solution: `**Étape 1** : expression : $${k} \\times (${r} + ${tl})$.\n**Étape 2** : $${r} + ${tl} = ${r + tl}$ fleurs par bouquet.\n**Étape 3** : $${k} \\times ${r + tl} = ${k * (r + tl)}$.\n**Conclusion** : il utilise $${k * (r + tl)}$ fleurs.`,
_v: { k: '5N1.pb', v, n1: k, pA: r, n2: tl }
});
}
const n = R(3, 6), s = n * R(8, 25), a = R(10, s - 5), b = s - a;
return this._h5_q({
title: 'Problème : une seule expression',
statement: `Pour un cadeau commun, ${n} amis ont réuni $${a}$ € d'économies, et leurs parents ont ajouté $${b}$ €. La somme est partagée en $${n}$ parts égales pour acheter ${n} cadeaux.\nÉcrire **une seule expression**, puis la calculer. **Quel est le montant d'une part (en €) ?**`,
answer: String(s / n),
hint1: 'Il faut d\'abord connaître la somme totale avant de la partager : pense aux parenthèses.',
hint2: PRIO,
solution: `**Étape 1** : expression : $(${a} + ${b}) \\div ${n}$.\n**Étape 2** : $${a} + ${b} = ${s}$.\n**Étape 3** : $${s} \\div ${n} = ${s / n}$.\n**Conclusion** : une part vaut $${s / n}$ €.`,
_v: { k: '5N1.pb', v, n1: a, pA: b, n2: n }
});
}
if (fam === 'probleme4') {
let n, e, T, C, tot;
do { n = R(20, 30); e = R(4, 9); T = R(15, 40) * 10; C = R(5, 20) * 10; tot = T + n * e - C; } while (C >= T - 20 || tot <= 0 || tot % n !== 0);
return this._h5_q({
title: 'Problème à plusieurs étapes',
statement: `Pour une sortie, une classe de $${n}$ élèves doit payer le car ($${T}$ €) et une entrée au musée à $${e}$ € par élève. Le foyer du collège verse $${C}$ € et le reste est partagé équitablement entre les élèves.\nÉcrire **une seule expression** donnant la somme payée par chaque élève, puis la calculer (en €).`,
answer: String(tot / n),
hint1: 'Calcule le coût total, retire l\'aide du foyer, puis partage entre les élèves. Tout le numérateur doit être calculé avant la division.',
hint2: PRIO,
solution: `**Étape 1** : expression : $(${T} + ${n} \\times ${e} - ${C}) \\div ${n}$.\n**Étape 2** : dans la parenthèse, la multiplication d'abord : $${n} \\times ${e} = ${n * e}$, puis $${T} + ${n * e} - ${C} = ${tot}$.\n**Étape 3** : $${tot} \\div ${n} = ${tot / n}$.\n**Conclusion** : chaque élève paie $${tot / n}$ €.`,
_v: { k: '5N1.pb4', n, e, T, C }
});
}
if (fam === 'missing' || fam === 'missing4') {
if (fam === 'missing') {
const a = R(2, 9), b = R(2, 12), x = R(2, 15), res = a * (x + b);
return this._h5_q({
title: 'Retrouver un nombre manquant',
statement: `Quel nombre faut-il écrire à la place de $\\square$ pour que l'égalité soit vraie ?\n$$${a} \\times (\\square + ${b}) = ${res}$$`,
answer: String(x),
hint1: `Que doit valoir la parenthèse pour que $${a} \\times (\\dots) = ${res}$ ?`,
hint2: 'On « remonte » les calculs : la dernière opération effectuée est la première que l\'on défait (opération inverse : ÷ pour ×, − pour +).',
solution: `**Étape 1** : la parenthèse vaut $${res} \\div ${a} = ${x + b}$.\n**Étape 2** : $\\square + ${b} = ${x + b}$, donc $\\square = ${x + b} - ${b} = ${x}$.\n**Vérification** : $${a} \\times (${x} + ${b}) = ${a} \\times ${x + b} = ${res}$.`,
_v: { k: '5N1.miss', a, b, res, form: 1 }
});
}
const a = R(5, 30), b = R(2, 9), c = R(2, 9), x = c + R(1, 9), res = a + b * (x - c);
return this._h5_q({
title: 'Retrouver un nombre manquant (défi)',
statement: `Quel nombre faut-il écrire à la place de $\\square$ pour que l'égalité soit vraie ?\n$$${a} + ${b} \\times (\\square - ${c}) = ${res}$$`,
answer: String(x),
hint1: `Commence par la dernière opération effectuée : l'addition de $${a}$. Que vaut alors $${b} \\times (\\square - ${c})$ ?`,
hint2: 'On défait les opérations dans l\'ordre inverse des priorités, en utilisant les opérations réciproques.',
solution: `**Étape 1** : $${b} \\times (\\square - ${c}) = ${res} - ${a} = ${res - a}$.\n**Étape 2** : $\\square - ${c} = ${res - a} \\div ${b} = ${x - c}$.\n**Étape 3** : $\\square = ${x - c} + ${c} = ${x}$.\n**Vérification** : $${a} + ${b} \\times (${x} - ${c}) = ${a} + ${b} \\times ${x - c} = ${res}$.`,
_v: { k: '5N1.miss', a, b, c, res, form: 2 }
});
}
let a, b, c, d, vals;
const forms = [
(a, b, c, d) => [`${a} + ${b} \\times ${c} - ${d}`, a + b * c - d],
(a, b, c, d) => [`(${a} + ${b}) \\times ${c} - ${d}`, (a + b) * c - d],
(a, b, c, d) => [`${a} + ${b} \\times (${c} - ${d})`, a + b * (c - d)],
(a, b, c, d) => [`(${a} + ${b}) \\times (${c} - ${d})`, (a + b) * (c - d)]
];
do { a = R(2, 9); b = R(2, 9); c = R(4, 9); d = R(1, c - 1); vals = forms.map(f => f(a, b, c, d)[1]); } while (new Set(vals).size < 4);
const k = R(1, 3), [texK, target] = forms[k](a, b, c, d);
return this._h5_mcq({
title: 'Placer des parenthèses',
statement: `On veut que le calcul $${a} + ${b} \\times ${c} - ${d}$ donne **${target}**.\n**Quelle écriture avec parenthèses convient ?**`,
hint1: 'Calcule la valeur de chaque proposition en respectant les priorités.',
hint2: PRIO,
solution: `On calcule chaque écriture :\n${forms.map(f => { const [s, v] = f(a, b, c, d); return `- $${s} = ${v}$`; }).join('\n')}\n**Conclusion** : seule $${texK}$ donne $${target}$.`,
_v: { k: '5N1.par', a, b, c, d, target }
}, `$${texK}$`, forms.filter((f, i) => i !== k).map(f => `$${f(a, b, c, d)[0]}$`));
},
_h5_cfg5N2() {
const ADD = "**Addition de deux relatifs** : de même signe, on garde le signe et on additionne les distances à zéro ; de signes contraires, on prend le signe de celui qui a la plus grande distance à zéro et on soustrait les distances à zéro.";
const SUB = "**Soustraire un nombre relatif, c'est ajouter son opposé** : $a - b = a + (\\text{opposé de } b)$.";
return {
old: [4, 3, 2, 1],
force1: /opposés|Comparaison/,
h1: [
[/Comparaison.*grand/, "Place mentalement les deux nombres sur une droite graduée : le plus grand est le plus à droite."],
[/Comparaison.*petit/, "Place mentalement les deux nombres sur une droite graduée : le plus petit est le plus à gauche."],
[/Opposé/, "L'opposé d'un nombre a la même distance à zéro, mais le signe contraire."],
[/négatifs$/, "Les deux nombres sont négatifs : le résultat garde ce signe."],
[/opposés/, "Que vaut la somme de deux nombres opposés ? Comment les reconnaît-on ?"],
[/positif et d'un nombre négatif/, "Ajouter un nombre négatif revient à reculer sur la droite graduée."],
[/résultat positif/, "Compare les distances à zéro : c'est le nombre positif qui « l'emporte »."],
[/résultat négatif/, "Compare les distances à zéro : c'est le nombre négatif qui « l'emporte »."],
[/Compléter une égalité/, "Pour trouver le terme manquant d'une somme, on soustrait le terme connu au résultat."],
[/Soustraction simple/, "Le nombre soustrait est plus grand que le premier : le résultat sera négatif."],
[/\(-a\) - b/, "Transforme la soustraction en addition de l'opposé, puis additionne deux nombres de même signe."],
[/a - \(-b\)/, "Soustraire un nombre négatif revient à ajouter son opposé, qui est positif."],
[/Enchaînement/, "Transforme chaque soustraction en addition de l'opposé, puis calcule de gauche à droite."],
[/\(-a\) - \(-b\)/, "Transforme la soustraction en addition de l'opposé avant de calculer."],
[/crochets/, "Calcule d'abord l'intérieur des crochets, puis transforme les soustractions en additions de l'opposé."]
],
h2: [
[/Comparaison/, "**Comparer des relatifs** : un nombre positif est plus grand que tout nombre négatif ; entre deux négatifs, le plus grand est celui qui a la plus petite distance à zéro."],
[/opposés/, "**Deux nombres opposés** ont la même distance à zéro et des signes contraires : sur la droite graduée, ajouter l'un puis l'autre revient à faire un aller-retour depuis l'origine."],
[/Opposé/, "**Deux nombres opposés** ont la même distance à zéro et des signes contraires (ils sont symétriques par rapport à l'origine)."],
[/Soustraction|Enchaînement|crochets/, SUB],
[/Compléter/, "Si $a + x = b$, alors $x = b - a$ (et soustraire, c'est ajouter l'opposé)."]
],
h2def: [ADD, ADD, ADD, ADD],
f: {
1: ['lire_abscisse', 'ranger_min'],
2: ['coord_lire', 'abscisse_pas', 'compter_inf'],
3: ['temperature', 'somme_regroupe', 'coord_point'],
4: ['compte', 'trou_sous', 'carre_magique']
}
};
},
_h5_gen5N2(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x), P = x => this._h5_p(x);
const ADD = "**Addition de deux relatifs** : de même signe, on garde le signe et on additionne les distances à zéro ; de signes contraires, on prend le signe de celui qui a la plus grande distance à zéro et on soustrait les distances à zéro.";
if (fam === 'lire_abscisse' || fam === 'abscisse_pas') {
const step = fam === 'lire_abscisse' ? 1 : this.randChoice([0.5, 2, 5]);
const k = R(3, 7), start = -k * step, n = 10;
let i; do { i = R(0, n); } while (i === k || Math.abs(i - k) === 1 && fam === 'abscisse_pas');
const lab = fam === 'lire_abscisse' ? [k, k + 1] : [k, k + 2];
const val = start + i * step;
return this._h5_q({
title: fam === 'lire_abscisse' ? "Lire l'abscisse d'un point" : "Lire une abscisse (trouver le pas)",
statement: `Sur la droite graduée ci-dessous, **quelle est l'abscisse du point $A$ ?**\n${this._h5_axis(start, step, n, lab, [{ name: 'A', i }])}`,
answer: this._h5_a(val),
hint1: fam === 'lire_abscisse' ? "Repère l'origine (zéro), puis compte les graduations jusqu'au point A, en tenant compte du sens." : "Commence par trouver la valeur d'une graduation à partir des deux nombres écrits, puis compte à partir de zéro.",
hint2: "**Repérage** : sur une droite graduée, les nombres positifs sont à droite de l'origine, les négatifs à gauche ; l'abscisse d'un point est le nombre relatif qui lui correspond.",
solution: `**Étape 1** : une graduation vaut $${N(step)}$.\n**Étape 2** : le point $A$ est à $${Math.abs(i - k)}$ graduation${Math.abs(i - k) > 1 ? 's' : ''} ${i < k ? 'à gauche' : 'à droite'} de l'origine, soit à ${step === 1 || Math.abs(i - k) === 1 ? `$${N(Math.abs(val))}$` : `$${Math.abs(i - k)} \\times ${N(step)} = ${N(Math.abs(val))}$`} de zéro.\n**Conclusion** : l'abscisse de $A$ est $${N(val)}$.`,
_v: { k: '5N2.axis', start, step, i }
});
}
if (fam === 'ranger_min') {
const vals = new Set(); while (vals.size < 4) vals.add(this.randChoice([R(-15, 15), R(-150, 150) / 10]));
const L = [...vals], mx = Math.random() < 0.5;
const ans = mx ? Math.max(...L) : Math.min(...L);
return this._h5_q({
title: mx ? 'Le plus grand de quatre relatifs' : 'Le plus petit de quatre relatifs',
statement: `On considère les nombres : $${L.map(N).join(' \\; ; \\; ')}$.\n**Quel est le plus ${mx ? 'grand' : 'petit'} de ces nombres ?**`,
answer: this._h5_a(ans),
hint1: mx ? "Cherche d'abord parmi les nombres positifs (s'il y en a) : ce sont les plus grands." : "Cherche d'abord parmi les nombres négatifs (s'il y en a) : ce sont les plus petits.",
hint2: "**Comparer des relatifs** : tout positif est plus grand que tout négatif ; entre deux négatifs, le plus petit est celui qui a la plus grande distance à zéro.",
solution: `**Étape 1** : rangement dans l'ordre croissant : $${[...L].sort((a, b) => a - b).map(N).join(' < ')}$.\n**Conclusion** : le plus ${mx ? 'grand' : 'petit'} est $${N(ans)}$.`,
_v: { k: '5N2.minmax', L, mx }
});
}
if (fam === 'coord_lire') {
let x, y; do { x = R(-5, 5); y = R(-5, 5); } while (x === 0 || y === 0 || x === y);
return this._h5_q({
title: "Lire les coordonnées d'un point",
statement: `Dans le repère ci-dessous, **quelles sont les coordonnées du point $M$ ?** (écrire sous la forme $(x;y)$)\n${this._h5_grid(5, [{ name: 'M', x, y }])}`,
answer: `(${x};${y})`,
hint1: "Descends (ou monte) verticalement jusqu'à l'axe horizontal pour lire l'abscisse, puis horizontalement jusqu'à l'axe vertical pour l'ordonnée.",
hint2: "**Coordonnées** : on écrit d'abord l'**abscisse** (axe horizontal), puis l'**ordonnée** (axe vertical) : $M(x ; y)$.",
solution: `**Étape 1** : abscisse (lecture sur l'axe horizontal) : $${x}$.\n**Étape 2** : ordonnée (lecture sur l'axe vertical) : $${y}$.\n**Conclusion** : $M(${x} ; ${y})$.`,
_v: { k: '5N2.coord', x, y }
});
}
if (fam === 'coord_point') {
let x, y; do { x = R(-5, 5); y = R(-5, 5); } while (x === 0 || y === 0 || Math.abs(x) === Math.abs(y));
const cand = [[x, y], [y, x], [-x, y], [x, -y]], names = this.shuffle(['E', 'F', 'G', 'H']);
const pts = cand.map((c, i) => ({ name: names[i], x: c[0], y: c[1] }));
return this._h5_mcq({
title: 'Retrouver un point à partir de ses coordonnées',
statement: `**Quel point du repère a pour coordonnées $(${x} ; ${y})$ ?**\n${this._h5_grid(5, pts)}`,
hint1: "Le premier nombre se lit sur l'axe horizontal, le second sur l'axe vertical. Attention aux signes.",
hint2: "**Coordonnées** $(x ; y)$ : $x$ est l'abscisse (horizontal), $y$ l'ordonnée (vertical). Abscisse négative : à gauche de l'origine ; ordonnée négative : en dessous.",
solution: `On part de l'origine, on se déplace de $${x}$ horizontalement (${x > 0 ? 'vers la droite' : 'vers la gauche'}) puis de $${y}$ verticalement (${y > 0 ? 'vers le haut' : 'vers le bas'}).\n**Conclusion** : c'est le point $${names[0]}$. (Les autres points correspondent à des erreurs classiques : coordonnées inversées ou signe oublié.)`,
_v: { k: '5N2.pt', x, y, pts }
}, names[0], names.slice(1));
}
if (fam === 'compter_inf') {
let L, k, cnt;
do {
L = []; while (L.length < 6) { const v = this.randChoice([R(-12, 12), R(-99, 99) / 10]); if (!L.includes(v)) L.push(v); }
k = R(-6, 3); cnt = L.filter(v => v < k).length;
} while (cnt === L.filter(v => v < 0).length || cnt === L.filter(v => v > k).length || (k < 0 && cnt === L.filter(v => v < 0 && v > k).length));
return this._h5_q({
title: 'Comparer à un nombre donné',
statement: `Parmi les nombres $${L.map(N).join(' \\; ; \\; ')}$, **combien sont strictement inférieurs à $${N(k)}$ ?**`,
answer: String(cnt),
hint1: `Imagine la droite graduée : les nombres strictement inférieurs à $${N(k)}$ sont ceux situés à sa gauche.`,
hint2: "**Comparer des relatifs** : entre deux négatifs, le plus petit est celui qui a la plus grande distance à zéro ; tout négatif est inférieur à tout positif.",
solution: `Nombres strictement inférieurs à $${N(k)}$ : ${cnt ? L.filter(v => v < k).map(v => `$${N(v)}$`).join(', ') : 'aucun'}.\n**Conclusion** : il y en a $${cnt}$.`,
_v: { k: '5N2.cnt', L, kk: k }
});
}
if (fam === 'temperature') {
const v = R(0, 2), a = -R(2, 9), b = R(1, 7), c = R(2, 9);
if (v === 0) return this._h5_q({
title: 'Problème : écart de températures',
statement: `Un matin d'hiver, le thermomètre indique $${a}$ °C à 7 h et $${b}$ °C à 15 h.\n**De combien de degrés la température a-t-elle augmenté ?**`,
answer: String(b - a),
hint1: "L'écart entre deux valeurs se calcule par une différence : valeur d'arrivée moins valeur de départ.",
hint2: "**Soustraire un nombre relatif, c'est ajouter son opposé** : $a - (-b) = a + b$.",
solution: `**Étape 1** : écart $= ${b} - (${a})$.\n**Étape 2** : $${b} - (${a}) = ${b} + ${-a} = ${b - a}$.\n**Conclusion** : la température a augmenté de $${b - a}$ °C.`,
_v: { k: '5N2.temp', v, a, b }
});
if (v === 1) return this._h5_q({
title: 'Problème : baisse de température',
statement: `Il fait $${b}$ °C à 18 h. Pendant la nuit, la température baisse de $${b + c}$ °C.\n**Quelle température (en °C) fait-il au lever du jour ?**`,
answer: String(-c),
hint1: 'Une baisse se traduit par une soustraction (ou l\'ajout d\'un nombre négatif).',
hint2: ADD,
solution: `**Étape 1** : $${b} - ${b + c} = ${b} + (${-(b + c)})$.\n**Étape 2** : signes contraires, la distance à zéro de $${-(b + c)}$ est la plus grande : résultat négatif, $-(${b + c} - ${b}) = ${-c}$.\n**Conclusion** : il fait $${-c}$ °C.`,
_v: { k: '5N2.temp', v, a: b, b: b + c }
});
const alt = R(2, 9) * 100, prof = R(1, 9) * 10;
return this._h5_q({
title: 'Problème : altitudes',
statement: `Un randonneur est au sommet d'une colline d'altitude $${alt}$ m. Un plongeur explore une grotte sous-marine à l'altitude $${-prof}$ m (sous le niveau de la mer).\n**Quelle est la différence d'altitude entre les deux (en m) ?**`,
answer: String(alt + prof),
hint1: "Calcule la différence entre l'altitude la plus haute et la plus basse.",
hint2: "**Soustraire un nombre relatif, c'est ajouter son opposé** : $a - (-b) = a + b$.",
solution: `**Étape 1** : différence $= ${alt} - (${-prof})$.\n**Étape 2** : $= ${alt} + ${prof} = ${alt + prof}$.\n**Conclusion** : la différence d'altitude est de $${alt + prof}$ m.`,
_v: { k: '5N2.temp', v, a: -prof, b: alt }
});
}
if (fam === 'somme_regroupe') {
const L = this.shuffle([-R(2, 19), R(2, 19), -R(2, 19), R(2, 19), -R(2, 19)]);
const s = L.reduce((x, y) => x + y, 0), pos = L.filter(x => x > 0), neg = L.filter(x => x < 0);
const sp = pos.reduce((x, y) => x + y, 0), sn = neg.reduce((x, y) => x + y, 0);
const expr = L.map((x, i) => (i === 0 ? N(x) : `+ ${P(x)}`)).join(' ');
return this._h5_q({
title: 'Somme de plusieurs relatifs',
statement: `Calculer astucieusement :\n$$S = ${expr}$$`,
answer: String(s),
hint1: 'Regroupe d\'un côté les nombres positifs, de l\'autre les nombres négatifs.',
hint2: ADD,
solution: `**Étape 1** : positifs : $${pos.join(' + ')} = ${sp}$.\n**Étape 2** : négatifs : $${neg.map(P).join(' + ')} = ${sn}$.\n**Étape 3** : $S = ${sp} + ${P(sn)} = ${s}$.\n**Conclusion** : $S = ${s}$.`,
_v: { k: '5N2.sum', L }
});
}
if (fam === 'compte') {
const s = R(5, 30) * 10, d1 = R(5, 25) * 10, d2 = R(3, 20) * 10, v = R(2, 15) * 10, f = s - d1 - d2 + v;
return this._h5_q({
title: 'Problème : solde d\'un compte',
statement: `Le compte d'une association affiche un solde de $${s}$ €. On paie une facture de $${d1}$ €, puis une autre de $${d2}$ €, et on reçoit un don de $${v}$ €.\n**Quel est le nouveau solde (en €) ?** (un solde négatif s'écrit avec le signe −)`,
answer: String(f),
hint1: 'Traduis chaque opération par l\'ajout d\'un nombre relatif : dépense = nombre négatif, recette = nombre positif.',
hint2: ADD,
solution: `**Étape 1** : $${s} + (${-d1}) + (${-d2}) + ${v}$.\n**Étape 2** : dépenses : $(${-d1}) + (${-d2}) = ${-(d1 + d2)}$ ; recettes : $${s} + ${v} = ${s + v}$.\n**Étape 3** : $${s + v} + (${-(d1 + d2)}) = ${f}$.\n**Conclusion** : le nouveau solde est de $${f}$ €.`,
_v: { k: '5N2.compte', s, d1, d2, v }
});
}
if (fam === 'trou_sous') {
const a = R(-15, 15), x = R(-15, 15, [0]), b = a - x;
return this._h5_q({
title: 'Trouver le nombre manquant (soustraction)',
statement: `Quel nombre relatif $x$ vérifie l'égalité :\n$$${N(a)} - x = ${N(b)}$$`,
answer: String(x),
hint1: `On enlève $x$ à $${N(a)}$ et on obtient $${N(b)}$ : $x$ est donc l'écart entre ces deux nombres. Pense à vérifier ta réponse.`,
hint2: "Si $a - x = b$, alors $x = a - b$. **Soustraire un relatif, c'est ajouter son opposé.**",
solution: b === 0
? `**Étape 1** : on enlève $x$ à $${N(a)}$ et on obtient $0$ : $x$ est donc égal à $${N(a)}$ lui-même.\n**Vérification** : $${N(a)} - ${P(x)} = 0$.\n**Conclusion** : $x = ${x}$.`
: `**Étape 1** : $x = ${N(a)} - ${P(b)}$.\n**Étape 2** : $x = ${N(a)} + ${P(-b)} = ${x}$.\n**Vérification** : $${N(a)} - ${P(x)} = ${N(b)}$.\n**Conclusion** : $x = ${x}$.`,
_v: { k: '5N2.trou', a, b }
});
}
const base = this.randChoice([[2, 7, 6, 9, 5, 1, 4, 3, 8], [6, 1, 8, 7, 5, 3, 2, 9, 4], [4, 9, 2, 3, 5, 7, 8, 1, 6]]);
const off = this.randChoice([9, 11, 13, 15]), g = base.map(v => 2 * v - off), S = 30 - 3 * off;
const h1 = this.randChoice([0, 2, 6, 8].filter(i => g[i] !== S)), h2 = this.randChoice([1, 3, 5, 7].filter(i => Math.floor(i / 3) !== Math.floor(h1 / 3) && i % 3 !== h1 % 3));
const cell = i => (i === h1 ? '$x$' : i === h2 ? '$\\dots$' : `$${N(g[i])}$`);
const tab = `| | | |\n|:-:|:-:|:-:|\n| ${cell(0)} | ${cell(1)} | ${cell(2)} |\n| ${cell(3)} | ${cell(4)} | ${cell(5)} |\n| ${cell(6)} | ${cell(7)} | ${cell(8)} |`;
const row = Math.floor(h1 / 3), others = [0, 1, 2].map(c => row * 3 + c).filter(i => i !== h1);
const full = [0, 1, 2].map(r => [r * 3, r * 3 + 1, r * 3 + 2]).find(rw => !rw.includes(h1) && !rw.includes(h2));
return this._h5_q({
title: 'Carré magique de relatifs',
statement: `Dans ce carré magique, les sommes des nombres de chaque ligne, de chaque colonne et de chaque diagonale sont égales.\n\n${tab}\n\n**Quelle est la valeur de $x$ ?**`,
answer: String(g[h1]),
hint1: 'Commence par calculer la somme « magique » à l\'aide d\'une ligne complète, puis utilise la ligne qui contient $x$.',
hint2: ADD,
solution: `**Étape 1** : somme magique (ligne complète) : $${full.map(i => P(g[i])).join(' + ')} = ${S}$.\n**Étape 2** : sur la ligne de $x$ : $x + ${P(g[others[0]])} + ${P(g[others[1]])} = ${S}$, et $${P(g[others[0]])} + ${P(g[others[1]])} = ${g[others[0]] + g[others[1]]}$.\n**Étape 3** : ${g[others[0]] + g[others[1]] === 0 ? `les deux autres nombres de la ligne sont opposés et s'annulent, donc $x = ${S}$.` : `$x = ${S} - ${P(g[others[0]] + g[others[1]])} = ${g[h1]}$.`}\n**Conclusion** : $x = ${g[h1]}$.`,
_v: { k: '5N2.magic', g: g.map((v, i) => (i === h1 || i === h2 ? null : v)), h1 }
});
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-03': ['5N1', '5N2', '4N1', '4N3', '4N4', 'N3']
};
const STATIC_SHARE = { 1: 0.1, 2: 0.15, 3: 0.4, 4: 0.55 };
const TITLE_FIXES = [
[/^Pour aller plus loin\s*:\s*/, ''],
[/^Défi,\s*pour aller plus loin\s*:\s*/, 'Défi : '],
[/\s*\(pour aller plus loin\)/gi, ''],
[/^Complément \(utile en seconde\)\s*:\s*/, ''],
[/^Défi\s+(?:[3-6](?:ème|e)|Seconde|seconde)\s*:\s*/, 'Défi : '],
[/^Problème type [Bb]revet\s*:\s*/, 'Problème en plusieurs étapes : '],
[/^Défi type [Bb]revet\s*:\s*/, 'Défi : '],
[/\s*\((?:[3-6](?:ème|e)|[Bb]revet|[Ss]econde)\)/g, ''],
[/\s+type [Bb]revet\b/g, ''],
[/\s+(?:en|de) [3-6](?:ème|e)\b/g, '']
];
const upperFirst = s => s.replace(/^([a-zàâçéèêëîïôûù])/, c => c.toUpperCase());
const adaptTitle = s => upperFirst(TITLE_FIXES.reduce((acc, [re, by]) => acc.replace(re, by), String(s)).trim());
const adaptStatement = s => {
const out = String(s)
.replace(/^\*\*Pour aller plus loin — Complément \(utile en seconde\)\.\*\*\s*/, '')
.replace(/^\*\*Pour aller plus loin\*\*\s*(?:\([^()]*\))?\s*(?:[.:]\s*)?/, '');
return out === s ? s : upperFirst(out);
};
const adaptText = s => String(s)
.replace(/\*\*Pour aller plus loin\*\*\s*(?:\([^()]*\))?\s*:\s*([a-zàâçéèêëîïôûù])/g, (m, c) => c.toUpperCase())
.replace(/\(relation démontrée dans le cours, rubrique « Pour aller plus loin »\)/g, '(conséquence du théorème de Pythagore dans le triangle rectangle)')
.replace(/Formule directe de Seconde\s*:/g, 'Formule directe :');
const VOUS_ER = ('abaisse additionne affiche ajoute analyse applique arrête arrange associe barre calcule cherche colorie commence compare '
+ 'compte confronte considère continue contrôle coche cumule décale décide découpe décompose démontre dessine détermine '
+ 'développe distribue divise échange écarte effectue élimine encadre enlève essaie estime étudie évalue examine exécute exprime '
+ 'factorise ferme garde identifie imagine indique interprète inverse isole justifie laisse liste marque mesure mime multiplie nomme note '
+ 'observe oublie ouvre partage passe pense place plie pose précise procède raisonne ramène range rappelle rapporte rassemble recompte '
+ 'recopie recommence recule regarde regroupe relève remarque remonte remplace renverse repère répète reporte représente respecte '
+ 'retire retourne retrouve sépare simplifie situe souligne superpose supprime tape termine teste trace transforme travaille traite '
+ 'trie trouve utilise vérifie appelle avance cite complète déplace déroule donne double entoure explique forme cache monte montre '
+ 'parle prolonge prouve récite tourne visualise amène élève classe occupe demande dresse aide concentre').split(' ');
const VOUS = { rappelle: 'rappelez', appelle: 'appelez', essaie: 'essayez', élève: 'élevez' };
VOUS_ER.forEach(v => { if (!VOUS[v]) VOUS[v] = v.replace(/è([a-z]+)e$/, (m, c) => (/^(?:enl|rel|ram|am)/.test(v) ? 'e' : 'é') + c + 'e') + 'z'; });
('fais faites|refais refaites|défais défaites|dis dites|écris écrivez|réécris réécrivez|décris décrivez|inscris inscrivez|lis lisez|relis relisez|'
+ 'choisis choisissez|convertis convertissez|remplis remplissez|réfléchis réfléchissez|rétablis rétablissez|arrondis arrondissez|agrandis agrandissez|'
+ 'définis définissez|établis établissez|réunis réunissez|finis finissez|traduis traduisez|réduis réduisez|déduis déduisez|construis construisez|'
+ 'reconstruis reconstruisez|soustrais soustrayez|reconnais reconnaissez|résous résolvez|mets mettez|suis suivez|parcours parcourez|rends rendez|'
+ 'descends descendez|réponds répondez|confonds confondez|étends étendez|prends prenez|reprends reprenez|pars partez|repars repartez|souviens souvenez|retiens retenez|'
+ 'reviens revenez|obtiens obtenez|sers servez|vois voyez|rabats rabattez|joins joignez|conclus concluez').split('|').forEach(p => { const [a, b] = p.split(' '); VOUS[a] = b; });
const VOUS_NOM = /^(?:note|compte|trace|place|range|marque|liste|double|forme|mesure|remarque|partage|échange|passe|pose|monte|garde|barre|tape|coche|cache|estime|rabats|suis|recule|élève|classe|demande|aide|contrôle)$/;
const VOUS_DET = /^(?:[ -](?:l[ae]s?|une?|vos|votre|t(?:on|a|es|oi)|chaque|cet?|cett?e|ces|combien|que|tous|toutes?|sur|dans|deux|trois|à|au|aux|en|entre|bien|par|jusqu'au|jusqu'à|de combien|pos|ceux|celui|celles?|direction|d'abord|ensuite|[a-zéèê]+ment|ainsi|comme|plutôt|son|sa|ses|leurs?)(?![a-zà-ÿ])| (?:l'|«|\(|\u0001|\d|[A-Z]\b))/;
const vousVerb = (verb, after, strict) => {
const low = verb.toLowerCase(), out = Object.prototype.hasOwnProperty.call(VOUS, low) ? VOUS[low] : null;
if (!out || /^-tu/.test(after) || (/^\s*:/.test(after) && VOUS_NOM.test(low)) || ((strict || VOUS_NOM.test(low)) && !VOUS_DET.test(after))) return null;
if (low === 'note' && /^ (?:\d|\u0001\d+\u0002(?! (?:l[ae]s? |l'|une? )))/.test(after)) return null;
return verb[0] === low[0] ? out : out[0].toUpperCase() + out.slice(1);
};
const vousTu = v => {
const known = { as: 'avez', es: 'êtes', peux: 'pouvez', veux: 'voulez', dois: 'devez', sais: 'savez', vas: 'allez', connais: 'connaissez', arrives: 'arrivez', lis: 'lisez', saurais: 'sauriez' };
if (Object.prototype.hasOwnProperty.call(known, v)) return known[v];
if (Object.prototype.hasOwnProperty.call(VOUS, v)) return VOUS[v];
const er = v.replace(/s$/, '');
return Object.prototype.hasOwnProperty.call(VOUS, er) ? VOUS[er] : null;
};
const LETTRE = 'A-Za-zÀ-ÖØ-öø-ÿ';
const vouvoie = s => {
const kept = [];
const masked = String(s).replace(/<svg[\s\S]*?<\/svg>|```[\s\S]*?```|\$\$[\s\S]*?\$\$|\$[^$]*\$|`[^`]*`|<[^>]+>/g, m => { kept.push(m); return '\u0001' + (kept.length - 1) + '\u0002'; });
let lost = false;
const out = masked.split(/((?:[.!?…]+(?=[\s*]|$)|\n)[\s*•)]*)/).map((part, i) => {
if (i % 2) return part;
let imp = false;
let t = part.replace(new RegExp(`^([\\s*•(–—-]*(?:(?:Puis|Ensuite|Enfin|D'abord|ou|et|Étape \\d+|Astuce|Méthode|Conseil|Rappel)\\s*(?:\\*\\*)?\\s*[,:]?\\s+(?:\\*\\*)?)?)((?:N[e'] ?)?)([${LETTRE}]+)`), (m, pre, neg, verb, pos, all) => {
const v = vousVerb(verb, all.slice(pos + m.length));
if (!v) return m;
imp = true;
return pre + neg + v;
});
const next = new RegExp(`((?:\\b(?:puis|et|ou|sinon|donc|ensuite|enfin|alors|d'abord),? (?:ne |n')?|[,;:»)] ?(?:\\*\\*)?(?:(?:puis|et|ou|sinon|donc|ensuite|enfin|alors|d'abord) )?(?:ne |n')?))([${LETTRE}]+)`, 'g');
const opened = imp || new RegExp('^[\\s*•(]*(?:Pour|Si|Quand|Avant|Après|Puis|Ensuite|Enfin|D\'abord|Dans|Avec|Au|À|Sur|Sous|Ici|Une fois|Lorsque)(?=[\\s,])').test(t);
t = t.replace(next, (m, pre, verb, pos, all) => {
if (verb[0] !== verb[0].toLowerCase()) { const w = /:/.test(pre) && vousVerb(verb, all.slice(pos + m.length)); return w ? pre + w : m; }
if (!(imp || /[:;]|donc/.test(pre) || (opened && /^,/.test(pre)))) return m;
const v = vousVerb(verb, all.slice(pos + m.length), !imp);
if (!v) return m;
imp = true;
return pre + v;
});
return t
.replace(new RegExp(`([${LETTRE}]+)-toi(?![${LETTRE}])`, 'g'), (m, verb) => { const v = VOUS[verb.toLowerCase()]; if (!v) { if (!/ez$/.test(verb)) lost = true; return m; } return (verb[0] === verb[0].toLowerCase() ? v : v[0].toUpperCase() + v.slice(1)) + '-vous'; })
.replace(new RegExp(`(^|[^${LETTRE}'-])([Tt])u ((?:ne |n'|le |la |les |l'|en |y )*)((?:t'|te )?(?:en )?)(« )?([${LETTRE}]+)`, 'g'), (m, a, T, neg, refl, guil, verb) => {
const v = vousTu(verb);
if (!v) { lost = true; return m; }
return `${a}${T === 'T' ? 'V' : 'v'}ous ${neg}${refl ? 'vous ' + refl.replace(/^(?:t'|te )/, '') : ''}${guil || ''}${v}`;
})
.replace(new RegExp(`([${LETTRE}]+)-tu(?![${LETTRE}])`, 'g'), (m, verb) => { const v = vousTu(verb.toLowerCase()); if (!v) { lost = true; return m; } return (verb[0] === verb[0].toLowerCase() ? v : v[0].toUpperCase() + v.slice(1)) + '-vous'; })
.replace(new RegExp(`(^|[^${LETTRE}'])(ton|ta|tes|te|toi|Ton|Ta|Tes)(?![${LETTRE}'\u2019])`, 'g'), (m, a, w) => a + { ton: 'votre', ta: 'votre', tes: 'vos', te: 'vous', toi: 'vous', Ton: 'Votre', Ta: 'Votre', Tes: 'Vos' }[w])
.replace(new RegExp(`(^|[^${LETTRE}'-])t'(?=[aeiouyhéèê])`, 'g'), '$1vous ');
}).join('');
return lost ? String(s) : out.replace(/\u0001(\d+)\u0002/g, (m, i) => kept[Number(i)]);
};
const api = {
CRPE_SOURCES: Object.assign({}, window.MathsGenerators.CRPE_SOURCES, SOURCES),
_crpeFromCollege(chapterId, tier, mastery) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
const sources = (SOURCES[chapterId] || []).filter(s => typeof this['generate' + s] === 'function');
if (!sources.length) return null;
const src = sources[Math.floor(Math.random() * sources.length)];
const srcTier = t < 4 && Math.random() < 0.5 ? t + 1 : t;
let q = null;
try {
q = this['generate' + src](srcTier, mastery);
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
if (q.title) q.title = adaptTitle(q.title);
q.statement = vouvoie(adaptStatement(q.statement));
['hint1', 'hint2', 'solution'].forEach(k => { if (typeof q[k] === 'string') q[k] = vouvoie(adaptText(q[k])); });
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${src}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach(id => {
api['generate' + id] = function (tier, mastery) {
return api._crpeFromCollege.call(this, id, tier, mastery);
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
const net = (x) => +Number(x).toFixed(8);
const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
const rep = (x) => String(net(x)).replace('.', ',');
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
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
const ELEVE_03 = [
{
consigne: 'On demande de calculer une puissance.', tirer: () => [rnd(2, 6), rnd(2, 5)], valide: ([a, n]) => a !== n && a ** (n + 1) < 20000, montre: ([a, n]) => `${a}^{${n}}`,
juste: { f: ([a, n]) => a ** n, t: 'L\'exposant donne le nombre de facteurs égaux.' },
regles: [
{ t: 'Il multiplie la base par l\'exposant.', f: ([a, n]) => a * n, o: 'Il prend l\'exposant pour un facteur. On lui fait écrire tous les facteurs avant de calculer.' },
{ t: 'Il échange la base et l\'exposant.', f: ([a, n]) => n ** a, o: 'Il sait que c\'est un produit répété, mais ne sait plus quel nombre se répète. On lui fait dire : « exposant 4 : quatre facteurs ».' },
{ t: 'Il additionne la base et l\'exposant.', f: ([a, n]) => a + n, o: 'L\'écriture n\'a pas encore de sens pour lui. On peut partir de pliages : la feuille double d\'épaisseur à chaque pli.' },
{ t: 'Il écrit un facteur de trop.', f: ([a, n]) => a ** (n + 1), o: 'Il compte les signes de multiplication au lieu des facteurs. On lui fait compter les facteurs écrits.' }
], piste: r`Pour chaque réponse, essayez $a \times n$, $a + n$ et des produits de facteurs égaux.`
},
{
consigne: 'On demande de calculer une expression, à la main.', tirer: () => [rnd(2, 9), rnd(2, 9), rnd(2, 9)], montre: ([a, b, c]) => r`${a} + ${b} \times ${c}`,
juste: { f: ([a, b, c]) => a + b * c, t: 'La multiplication est prioritaire sur l\'addition.' },
regles: [
{ t: 'Il calcule de gauche à droite, sans tenir compte des priorités.', f: ([a, b, c]) => (a + b) * c, o: 'Il lit le calcul comme une phrase. Un problème concret aide : « 3 € de sac et 4 livres à 5 € ».' },
{ t: 'Il remplace la multiplication par une addition.', f: ([a, b, c]) => a + b + c, o: 'Il ne lit qu\'un signe, ou les confond. On lui fait nommer chaque opération avant de calculer.' },
{ t: 'Il remplace l\'addition par une multiplication.', f: ([a, b, c]) => a * b * c, o: 'Il applique partout la dernière opération lue. On lui fait entourer chaque signe.' },
{ t: 'Il multiplie les deux premiers nombres, puis ajoute le troisième.', f: ([a, b, c]) => a * b + c, o: 'Il a retenu qu\'il faut multiplier d\'abord, mais déplace le signe. On lui fait placer des parenthèses autour du produit.' }
], piste: 'Essayez de placer des parenthèses à différents endroits.'
},
{
consigne: 'On demande d\'enchaîner deux opérations sur des nombres relatifs.', tirer: () => [rnd(2, 12), rnd(2, 12)], valide: ([a, b]) => a !== b, montre: ([a, b]) => `-${a} - ${b}`,
juste: { f: ([a, b]) => -a - b, t: r`On part d'un nombre négatif et on recule encore : le résultat est plus loin de zéro.` },
regles: [
{ t: 'Il pense que « moins et moins font plus » : il additionne et répond un nombre positif.', f: ([a, b]) => a + b, o: 'Il applique à une somme la règle des signes du produit. La droite graduée ou un thermomètre le détrompent.' },
{ t: 'Il ignore le premier signe moins.', f: ([a, b]) => a - b, o: 'Il lit le premier « moins » comme un tiret. On lui fait dire : « il fait moins 3 degrés, puis on perd 4 degrés ».' },
{ t: 'Il remplace la soustraction par une addition.', f: ([a, b]) => -a + b, o: 'Il se trompe de sens sur la droite. On lui fait dire dans quel sens on se déplace.' },
{ t: 'Il multiplie les deux nombres et répond un nombre négatif.', f: ([a, b]) => -a * b, o: 'Il lit le signe entre les deux nombres comme une multiplication de relatifs. On lui fait raconter la situation.' }
], piste: 'Regardez séparément le signe de la réponse et le nombre obtenu.'
}
];
const AFFIRM_03 = {
titre: 'Relatifs, puissances et racines : juger des affirmations', sujet: 'Les lettres désignent des nombres quelconques, sauf indication contraire.', indice2: r`Essayez avec $0{,}5$, avec un nombre négatif, puis avec $9$ et $16$ pour les racines.`,
vrais: [
[r`Un nombre et son opposé ont toujours le même carré.`, r`$(-a)^2 = (-a) \times (-a) = a^2$.`],
[r`$10^{-3}$ est un nombre positif.`, r`$10^{-3} = \frac{1}{1\,000} = 0{,}001$.`],
[r`$2^5 \times 2^3 = 2^8$.`, r`Cinq facteurs $2$, puis trois autres : huit facteurs en tout.`],
[r`Si $a$ et $b$ sont positifs, alors $\sqrt{a \times b} = \sqrt{a} \times \sqrt{b}$.`, r`Le carré du membre de droite est $a \times b$, et ce membre est positif ou nul.`],
[r`Soustraire un nombre revient à ajouter son opposé.`, r`$a - b = a + (-b)$ : c'est la règle de la soustraction des relatifs.`],
[r`Le quotient de deux nombres négatifs est positif.`, r`La règle des signes du quotient est la même que celle du produit.`]
],
faux: [
[r`Si $a$ et $b$ sont positifs, alors $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$.`, r`Contre-exemple : $\sqrt{9 + 16} = 5$, mais $\sqrt{9} + \sqrt{16} = 7$.`],
[r`Le carré d'un nombre est toujours plus grand que ce nombre.`, r`Contre-exemple : $0{,}5^2 = 0{,}25$.`],
[r`La somme de deux nombres négatifs est positive.`, r`Contre-exemple : $-3 + (-4) = -7$. La règle des signes concerne le produit.`],
[r`$-5^2 = 25$.`, r`La puissance est prioritaire : $-5^2 = -(5 \times 5) = -25$.`],
[r`$2^3 + 2^4 = 2^7$.`, r`$8 + 16 = 24$, alors que $2^7 = 128$. La règle des exposants concerne le produit.`],
[r`Si $a^2 = b^2$, alors $a = b$.`, r`Contre-exemple : $3^2 = (-3)^2$.`]
]
};
const PREUVES_03 = [
{
titre: 'Ordonner une preuve : la racine carrée de 2 (Voie bac+5)', sujet: r`On veut démontrer que $\sqrt{2}$ n'est pas un nombre rationnel. On admet que si le carré d'un entier est pair, alors cet entier est pair.`,
etapes: [
r`On raisonne par l'absurde : on suppose que $\sqrt{2}$ s'écrit comme une fraction irréductible $\frac{p}{q}$.`,
r`On élève cette égalité au carré, puis on multiplie par $q^2$ : $p^2 = 2q^2$.`,
r`On lit que $p^2$ est pair, donc $p$ est pair : $p = 2k$, avec $k$ entier.`,
r`On remplace $p$ par $2k$ : $4k^2 = 2q^2$, donc $q^2 = 2k^2$.`,
r`À son tour, $q^2$ est pair, donc $q$ est pair.`,
r`Les deux termes de la fraction sont pairs : elle n'était pas irréductible. C'est absurde.`
],
retenir: r`La contradiction porte sur le mot « irréductible » : il ne faut pas l'oublier dans l'hypothèse de départ.`
},
{
titre: 'Ordonner une preuve : « moins par moins »', sujet: r`On veut expliquer pourquoi $(-1) \times (-1) = 1$, à partir de la distributivité.`,
etapes: [
r`On part d'une somme nulle : $1 + (-1) = 0$.`,
r`On multiplie par $-1$ les deux membres de cette égalité : $(-1) \times (1 + (-1)) = 0$.`,
r`On développe le membre de gauche : $(-1) \times 1 + (-1) \times (-1) = 0$.`,
r`Le premier de ces deux produits vaut $-1$, donc $-1 + (-1) \times (-1) = 0$.`,
r`Le nombre à ajouter à $-1$ pour obtenir $0$ est $1$ : donc $(-1) \times (-1) = 1$.`
],
retenir: r`La règle des signes n'est pas un caprice : c'est la seule qui respecte la distributivité.`
},
{
titre: 'Ordonner une preuve : racine carrée d\'un produit', sujet: r`Soit $a$ et $b$ deux nombres positifs. On veut démontrer que $\sqrt{ab} = \sqrt{a} \times \sqrt{b}$.`,
etapes: [
r`On pose $p = \sqrt{a} \times \sqrt{b}$.`,
r`On calcule le carré de ce nombre : $p^2 = (\sqrt{a})^2 \times (\sqrt{b})^2 = ab$.`,
r`De plus, $p$ est positif ou nul, comme produit de deux nombres positifs ou nuls.`,
r`Ainsi, $p$ est positif ou nul et son carré est $ab$ : c'est la définition de $\sqrt{ab}$.`
],
indice: r`La première étape donne un nom au nombre étudié. Le carré se calcule avant de parler du signe : le mot « De plus » s'enchaîne sur ce calcul.`,
retenir: r`Pour prouver qu'un nombre est $\sqrt{ab}$, il faut vérifier deux choses : son carré et son signe.`
}
];
const valAbs = () => {
const a = rnd(2, 15), b = rnd(2, 15, [a]), [e, v, t] = pick([
[r`\lvert -${a} \rvert + \lvert ${b} \rvert`, a + b, r`$\lvert -${a} \rvert = ${a}$ et $\lvert ${b} \rvert = ${b}$ : la somme est $${a} + ${b}$.`],
[r`\lvert -${a} \rvert - \lvert -${b} \rvert`, a - b, r`$\lvert -${a} \rvert = ${a}$ et $\lvert -${b} \rvert = ${b}$ : la différence est $${a} - ${b}$.`],
[r`\lvert ${a} - ${a + b} \rvert`, b, r`On calcule d'abord à l'intérieur : $${a} - ${a + b} = -${b}$, et la distance de $-${b}$ à zéro est $${b}$.`],
[r`\lvert -${a} + ${b} \rvert`, Math.abs(b - a), r`On calcule d'abord à l'intérieur : $-${a} + ${b} = ${b - a}$, dont la distance à zéro est $${Math.abs(b - a)}$.`]
]);
return exo({
title: 'Calculer avec des valeurs absolues', skill: 'Interpréter la valeur absolue comme une distance à zéro',
statement: r`**Calculer** $A = ${e}$.`, answer: String(v), placeholder: 'Un entier',
hint1: 'La valeur absolue d\'un nombre est sa distance à zéro.', hint2: r`Par exemple, $\lvert -5 \rvert = 5$ et $\lvert 5 \rvert = 5$. Ce qui est entre les barres se calcule en premier.`,
solution: r`${t}

Donc $A = ${v}$.`
});
};
const ordreGrandeur = (tier) => {
const un = (dec) => { let n; do { n = rnd(11, 899); } while (n % (n < 100 ? 10 : 100) === 0 || /^.[45]/.test(String(n)) || (/^9/.test(String(n)))); return dec ? net(n / pick([10, 100, 1000])) : n; };
const arr = (x) => { const e = Math.floor(Math.log10(x) + 1e-9), p = 10 ** e; return net(Math.round(x / p) * p); };
let a, b; do { a = un(false); b = un(tier > 1); } while (a === b || a < 20 && b < 20 || (tier > 1 && Number.isInteger(b)));
const A = arr(a), B = arr(b);
return exo({
title: 'Ordre de grandeur d\'un produit', skill: 'Contrôler un calcul par un ordre de grandeur',
statement: r`Pour contrôler $${nb(a)} \times ${nb(b)}$, on arrondit chaque facteur en ne gardant qu'un seul chiffre non nul. Par exemple, $387$ est remplacé par $400$${tier > 1 ? r` et $0{,}062$ par $0{,}06$` : ''}.

**Quel ordre de grandeur obtient-on pour le produit ?**`, answer: rep(A * B), placeholder: 'Un nombre',
hint1: r`Par quel nombre remplace-t-on $${nb(a)}$ ? Et $${nb(b)}$ ?`, hint2: r`$${nb(a)}$ est proche de $${nb(A)}$.`,
solution: r`$${nb(a)} \approx ${nb(A)}$ et $${nb(b)} \approx ${nb(B)}$. Donc le produit est proche de $${nb(A)} \times ${nb(B)} = ${nb(A * B)}$.

**Contrôle.** Le produit exact est $${nb(a * b)}$ : le même ordre de grandeur.`
});
};
const pyramide = (tier) => {
let x, y, z; do { [x, y, z] = [rnd(-9, 9, [0]), rnd(-9, 9, [0]), rnd(-9, 9, [0])]; } while (x + y === 0 || y + z === 0);
const g = x + y, d = y + z, h = g + d;
const vu = tier === 1 ? ['?', '', '', x, y, z] : tier === 2 ? [h, g, '', '', '?', z] : [h, '', '', x, '?', z], res = tier === 1 ? h : y, W = 74, H = 34;
const s = (v) => (v === '' ? 'vide' : String(v)), bloc = (cx, y0, v) => `<rect x="${cx - W / 2}" y="${y0}" width="${W}" height="${H}" fill="${v === '?' ? C.r : C.b}" fill-opacity="0.1" stroke="${C.t}" stroke-width="1.6"/>` + (v === '' ? '' : tx(cx, y0 + 22.5, String(v).replace('-', '−'), v === '?' ? C.r : C.t, 'middle', 16));
const fig = svg(240, 116, `Pyramide de trois étages. En haut : ${s(vu[0])}. Au milieu : ${s(vu[1])} et ${s(vu[2])}. En bas : ${s(vu[3])}, ${s(vu[4])} et ${s(vu[5])}.`, bloc(120, 6, vu[0]) + bloc(83, 40, vu[1]) + bloc(157, 40, vu[2]) + bloc(46, 74, vu[3]) + bloc(120, 74, vu[4]) + bloc(194, 74, vu[5]));
return exo({
title: 'Pyramide de nombres relatifs', skill: tier === 3 ? 'Mettre en équation une situation' : 'Additionner et soustraire des relatifs',
statement: `Chaque case contient la **somme** des deux cases sur lesquelles elle repose.${fig}**Quel nombre se cache derrière le point d'interrogation ?**`, answer: String(res), placeholder: 'Un entier relatif',
hint1: tier === 1 ? 'Complétez d\'abord les deux cases du milieu.' : tier === 2 ? 'Quelle case du milieu peut-on trouver par une soustraction ?' : r`Notez $y$ le nombre cherché et écrivez les cases du milieu avec $y$.`,
hint2: tier === 1 ? 'Case de gauche : somme des deux premières cases du bas.' : tier === 2 ? 'La case du haut moins la case de gauche donne la case de droite.' : r`Le nombre cherché est utilisé deux fois : le nombre du haut est $${par(x)} + 2y ${pm(z)}$.`,
solution: tier === 1 ? r`Cases du milieu : $${x} + ${par(y)} = ${g}$ et $${y} + ${par(z)} = ${d}$. En haut : $${g} + ${par(d)} = ${h}$.`
: tier === 2 ? r`Case du milieu, à droite : $${h} - ${par(g)} = ${d}$. Elle est la somme du nombre cherché et de $${z}$ : il vaut $${d} - ${par(z)} = ${y}$.`
: r`Avec $y$ pour le nombre cherché, les cases du milieu contiennent $${x} + y$ et $y ${pm(z)}$. En haut, on lit $${h} = ${x} + 2y ${pm(z)}$.

Donc $2y = ${h} - ${par(x)} - ${par(z)} = ${2 * y}$ et $y = ${y}$.

**Contrôle.** Au milieu : $${g}$ et $${d}$, dont la somme est $${h}$.`
});
};
const virgule = () => {
let a, b; do { a = rnd(12, 98); b = rnd(12, 98); } while (a % 10 === 0 || b % 10 === 0 || a * b % 10 === 0); const i = rnd(0, 2), j = rnd(1, 3), x = net(a / 10 ** i), y = net(b / 10 ** j), p = net(a * b / 10 ** (i + j));
return exo({
title: 'Placer la virgule sans poser l\'opération', skill: 'Relier un produit de décimaux à un produit d\'entiers',
statement: r`On sait que $${a} \times ${b} = ${nb(a * b)}$.

**Sans poser d'opération, combien vaut $${nb(x)} \times ${nb(y)}$ ?**`, answer: rep(p), placeholder: 'Un nombre décimal',
hint1: r`Par quelle puissance de $10$ a-t-on divisé chaque facteur ?`, hint2: 'Contrôlez avec un ordre de grandeur : le résultat est-il plus grand ou plus petit que 1 ?',
solution: r`${i ? r`$${nb(x)} = ${a} \div ${nb(10 ** i)}$ et ` : ''}$${nb(y)} = ${b} \div ${nb(10 ** j)}$. Le produit est donc divisé par $${nb(10 ** (i + j))}$ : $${nb(a * b)} \div ${nb(10 ** (i + j))} = ${nb(p)}$.

**Contrôle.** $${nb(x)} \times ${nb(y)}$ est proche de $${nb(+x.toPrecision(1))} \times ${nb(+y.toPrecision(1))} = ${nb(+x.toPrecision(1) * +y.toPrecision(1))}$.`
});
};
const doublements = () => {
const c = pick(['papier', 'bacterie', 'rumeur']), n = rnd(6, 11);
const [st, v, so, ph] = c === 'papier' ? [r`Une feuille de papier a une épaisseur de $0{,}1$ mm. On la plie en deux, puis encore en deux, et ainsi de suite, $${n}$ fois en imaginant que c'est possible.

**Quelle est l'épaisseur obtenue, en millimètres ?**`, 0.1 * 2 ** n, r`À chaque pli, l'épaisseur est multipliée par $2$. Après $${n}$ plis, elle est de $0{,}1 \times 2^{${n}} = 0{,}1 \times ${nb(2 ** n)} = ${nb(0.1 * 2 ** n)}$ mm.`, 'Un nombre décimal']
: c === 'bacterie' ? [r`Dans un yaourt, le nombre de bactéries d'une certaine espèce double toutes les $20$ minutes. Il y en a $50$ au départ.

**Combien y en a-t-il au bout de $${Math.floor(n / 3)}$ h ${n % 3 ? `$${20 * (n % 3)}$ min ` : ''}?**`, 50 * 2 ** n, r`Il y a $3$ doublements par heure, donc $${n}$ doublements en tout. Le nombre de bactéries est $50 \times 2^{${n}} = 50 \times ${nb(2 ** n)} = ${nb(50 * 2 ** n)}$.`, 'Un entier']
: [r`Une chaîne de messages : le premier jour, une personne envoie un message à $3$ autres. Chaque jour suivant, chaque personne qui vient de recevoir le message l'envoie à $3$ nouvelles personnes.

**Combien de personnes reçoivent le message le $${n - 2}$e jour ?**`, 3 ** (n - 2), r`Le premier jour, $3$ personnes ; le deuxième, $3 \times 3$ ; le troisième, $3 \times 3 \times 3$. Le $${n - 2}$e jour, elles sont $3^{${n - 2}} = ${nb(3 ** (n - 2))}$.`, 'Un entier'];
return exo({
title: 'Multiplier encore et encore : modéliser par une puissance', skill: 'Reconnaître une situation multiplicative répétée', statement: st, answer: rep(v), placeholder: ph,
hint1: 'Par combien multiplie-t-on à chaque étape ? Combien y a-t-il d\'étapes ?', hint2: 'Une multiplication répétée par le même nombre s\'écrit avec une puissance.',
solution: so + '\n\n**Attention.** Il ne faut pas multiplier par le nombre d\'étapes : la quantité est multipliée à chaque fois, elle n\'augmente pas d\'une quantité fixe.'
});
};
const entreRacines = () => {
let a, b; do { a = rnd(5, 60); b = rnd(61, 400); } while (Number.isInteger(Math.sqrt(a)) || Number.isInteger(Math.sqrt(b)));
const i = Math.ceil(Math.sqrt(a)), j = Math.floor(Math.sqrt(b));
return exo({
title: 'Compter les entiers entre deux racines carrées', skill: 'Encadrer des racines carrées',
statement: r`**Combien y a-t-il de nombres entiers compris entre $\sqrt{${a}}$ et $\sqrt{${b}}$ ?**`, answer: String(j - i + 1), placeholder: 'Un entier',
hint1: r`Entre quels carrés parfaits se trouve $${a}$ ? Et $${b}$ ?`, hint2: r`Un entier positif $n$ convient quand $${a} < n^2 < ${b}$.`,
solution: r`On cherche les entiers $n$ positifs tels que $${a} < n^2 < ${b}$.

$${(i - 1) ** 2} < ${a} < ${i * i}$ : le premier entier est $${i}$. $${j * j} < ${b} < ${(j + 1) ** 2}$ : le dernier est $${j}$.

De $${i}$ à $${j}$ compris, il y a $${j} - ${i} + 1 = ${j - i + 1}$ entiers.`
});
};
const nbChiffres = () => {
const m = rnd(5, 14), k = rnd(1, 6), deux = pick([true, false]), a = deux ? m + k : m, b = deux ? m : m + k, f = (deux ? 2 : 5) ** k, n = m + String(f).length;
return exo({
title: 'Combien de chiffres a ce produit ?', skill: 'Regrouper des puissances de 2 et de 5',
statement: r`On calcule $N = 2^{${a}} \times 5^{${b}}$. La calculatrice n'affiche pas tous les chiffres.

**Avec combien de chiffres le nombre entier $N$ s'écrit-il ?**`, answer: String(n), placeholder: 'Un entier',
hint1: r`Regroupez autant de facteurs $2$ que de facteurs $5$.`, hint2: r`$2^{${m}} \times 5^{${m}} = 10^{${m}}$. Que reste-t-il ?`,
solution: r`On regroupe $${m}$ facteurs $2$ et $${m}$ facteurs $5$ : $N = 10^{${m}} \times ${deux ? 2 : 5}${k > 1 ? `^{${k}}` : ''} = ${nb(f)} \times 10^{${m}}$.

$N$ s'écrit donc $${nb(f)}$ suivi de $${m}$ zéros : $${String(f).length} + ${m} = ${n}$ chiffres.`
});
};
const chiffreUnites = () => {
const [a, cyc] = pick([[2, [2, 4, 8, 6]], [3, [3, 9, 7, 1]], [7, [7, 9, 3, 1]], [8, [8, 4, 2, 6]], [4, [4, 6]], [9, [9, 1]], [12, [2, 4, 8, 6]], [13, [3, 9, 7, 1]]]), n = pick([rnd(20, 99), rnd(100, 400), rnd(2020, 2040)]), l = cyc.length, re = n % l, u = cyc[(n - 1) % l];
return exo({
title: 'Chiffre des unités d\'une grande puissance', skill: 'Utiliser une régularité et une division euclidienne',
statement: r`**Quel est le chiffre des unités de $${a}^{${n}}$ ?**`, answer: String(u), placeholder: 'Un chiffre',
hint1: r`Calculez le chiffre des unités des premières puissances de $${a}$ : il se répète.`, hint2: r`La suite des chiffres des unités est $${cyc.join('$, $')}$, puis elle recommence. Divisez $${n}$ par $${l}$.`,
solution: r`Le chiffre des unités d'un produit ne dépend que des chiffres des unités des facteurs. Pour les puissances de $${a}$, on trouve successivement $${cyc.join('$, $')}$, puis cela recommence : la période est $${l}$.

$${n} = ${l} \times ${Math.floor(n / l)}${re ? ` + ${re}` : ''}$. ${re ? `Le reste est $${re}$ : on prend le ${re === 1 ? 'premier' : re === 2 ? 'deuxième' : 'troisième'} chiffre de la liste` : 'La division tombe juste : on prend le dernier chiffre de la liste'}, soit $${u}$.`
});
};
const seuil = () => {
const b = pick([2, 3, 5]), s = pick([1000, 5000, 10000, 50000, 100000, 1000000]); let n = 1; while (b ** n <= s) n++;
return exo({
title: 'Dépasser un seuil avec des puissances', skill: 'Chercher un exposant par essais organisés',
statement: r`**Quel est le plus petit entier $n$ tel que $${b}^n > ${nb(s)}$ ?**`, answer: String(n), placeholder: 'Un entier',
hint1: r`Calculez les puissances de $${b}$ l'une après l'autre, ou partez d'une puissance connue.`, hint2: r`$${b}^{${n - 3}} = ${nb(b ** (n - 3))}$. Multipliez encore par $${b}$.`,
solution: r`$${b}^{${n - 1}} = ${nb(b ** (n - 1))} \leq ${nb(s)}$ et $${b}^{${n}} = ${nb(b ** n)} > ${nb(s)}$. Comme les puissances de $${b}$ augmentent, le plus petit entier est $${n}$.`
});
};
const quotient = () => {
const [f, u, v] = pick([
() => { const s = pick([4, 5, 8, 12, 15, 20, 25]), d = rnd(45, 480); return [r`Une commune de $${s}$ km² compte $${nb(s * d)}$ habitants. **Quelle est sa densité de population, en habitants par kilomètre carré ?**`, r`On divise le nombre d'habitants par l'aire : $${nb(s * d)} \div ${s} = ${d}$ habitants par km².`, d]; },
() => { const s = pick([4, 5, 8, 12, 16]), d = pick([6.5, 7, 7.5, 8, 5.5, 9]); return [r`Un champ de $${s}$ hectares a produit $${nb(s * d)}$ tonnes de blé. **Quel est son rendement, en tonnes par hectare ?**`, r`On divise la masse récoltée par l'aire du champ : $${nb(s * d)} \div ${s} = ${nb(d)}$ t/ha.`, d]; },
() => { const s = pick([3, 4, 5, 6]), d = rnd(85, 190); return [r`Un élève lit un texte de $${nb(s * d)}$ mots en $${s}$ minutes. **Quelle est sa vitesse de lecture, en mots par minute ?**`, r`On divise le nombre de mots par la durée : $${nb(s * d)} \div ${s} = ${d}$ mots par minute.`, d]; }
])();
return exo({
title: 'Calculer une grandeur quotient', skill: 'Lire une unité composée', statement: f, answer: rep(v), placeholder: 'Un nombre',
hint1: 'Le mot « par » de l\'unité indique une division.', hint2: 'L\'unité écrite avant « par » se met au numérateur, celle écrite après au dénominateur.',
solution: `${u}\n\nC'est une grandeur quotient : elle dit combien il y en a pour **une** unité de la grandeur écrite après « par ».`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-03'(tier) {
return tire(tier, {
1: [valAbs, ordreGrandeur, pyramide], 2: [pyramide, ordreGrandeur, virgule, () => prevoir(ELEVE_03)],
3: [() => analyser(ELEVE_03), () => juger(AFFIRM_03, 3), () => ordonner(pick(PREUVES_03)), pyramide, doublements, entreRacines], 4: [nbChiffres, chiffreUnites, seuil, () => juger(AFFIRM_03, 4), () => ordonner(pick(PREUVES_03))]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-03"] = "af9d8d";
