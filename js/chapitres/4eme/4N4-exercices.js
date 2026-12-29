// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/4N2.js, js/familles/4N1.js, js/familles/4N3.js, js/familles/4N4.js, js/familles/4N5.js, js/familles/4G1.js, js/familles/4G2.js, js/familles/4G3.js, js/familles/4G4.js, js/familles/4D1.js, js/familles/4D2.js, js/familles/4P1.js, js/familles/4P2.js, js/familles/4A1.js : ne pas modifier.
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
generate4N4(tier = 1, mastery = 0) {
return this._h4_run('4N4', tier, mastery);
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
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const NOMBRE = 'Quel est le résultat juste ?';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4N4() {
const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]);
const k = rnd(2, 4), sorte = rnd(1, 4);
if (sorte === 1) {
return {
type: 'calcul', sujet: 'racine carrée d\'une somme', intro: calculDe(), fausse: 3,
lignes: [`$\\sqrt{${a * a} + ${b * b}}$`, `$= \\sqrt{${c * c}}$`, `$= ${dec(c * c / 2)}$`],
pourquoi: 'Prendre la racine carrée, ce n\'est pas diviser par $2$ : c\'est chercher le nombre positif dont le carré est écrit sous le radical.',
correction: `$\\sqrt{${c * c}} = ${c}$, car $${c}^2 = ${c * c}$.`,
demande: NOMBRE, reponse: c,
indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne précédente.', indice2: 'Quel nombre positif, multiplié par lui-même, donne le nombre écrit sous le radical ?'
};
}
if (sorte === 2) {
return {
type: 'calcul', sujet: 'somme de racines carrées', intro: calculDe(), fausse: 3,
lignes: [`$\\sqrt{${a * a}} + ${k} \\times \\sqrt{${b * b}}$`, `$= ${a} + ${k} \\times ${b}$`, `$= ${a + k} \\times ${b}$`, `$= ${(a + k) * b}$`],
pourquoi: 'La multiplication est prioritaire : on la calcule avant l\'addition.',
correction: `$${a} + ${k} \\times ${b} = ${a} + ${k * b} = ${a + k * b}$.`,
demande: NOMBRE, reponse: a + k * b,
indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne précédente.', indice2: 'Dans quel ordre calcule-t-on une addition et une multiplication ?'
};
}
if (Math.random() < 0.5) {
return {
type: 'calcul', sujet: 'racine carrée d\'une somme', intro: calculDe(), fausse: 2,
lignes: [`$\\sqrt{${a * a} + ${b * b}}$`, `$= \\sqrt{${a * a}} + \\sqrt{${b * b}}$`, `$= ${a} + ${b}$`, `$= ${a + b}$`],
pourquoi: 'La racine carrée d\'une somme n\'est pas la somme des racines carrées : il faut d\'abord calculer sous la racine.',
correction: `$\\sqrt{${c * c}} = ${c}$.`,
demande: NOMBRE, reponse: c,
indice: 'Le trait de la racine joue le rôle de parenthèses.', indice2: 'Élève le résultat final au carré : retrouves-tu ce qui est sous la racine ?'
};
}
return {
type: 'calcul', sujet: 'somme de racines carrées', intro: calculDe(), fausse: 2,
lignes: [`$\\sqrt{${a * a}} + \\sqrt{${b * b}}$`, `$= \\sqrt{${a * a + b * b}}$`, `$= ${c}$`],
pourquoi: 'On ne regroupe pas deux racines carrées qui s\'ajoutent : on calcule chacune.',
correction: `$${a} + ${b} = ${a + b}$.`,
demande: NOMBRE, reponse: a + b,
indice: 'Calcule chaque racine carrée séparément.', indice2: 'Quel nombre positif a pour carré le nombre sous la racine ?'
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
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const droite = G.atelierFigures.droite;
const net = (x) => Math.round(x * 1e6) / 1e6;
const bas = (n) => Math.floor(Math.sqrt(n));
const parfait = (n) => Number.isInteger(Math.sqrt(n));
const radicaux = (s) => [...s.matchAll(/\\sqrt\{(\d+)\}/g)].map((m) => Number(m[1]));
const MOITIE = 'Tu as pris la moitié. La racine carrée est le nombre positif qui, multiplié par lui-même, donne le nombre de départ.';
const DOUBLE = 'Tu as multiplié par $2$. Mettre un nombre au carré, c\'est le multiplier par lui-même.';
const RADICAL = 'Tu as pris la racine carrée de chaque terme. Le trait du radical joue le rôle de parenthèses : calcule d\'abord ce qui est dessous.';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_4N4(q, o) {
if (q.fautes && /^Reconnaître un carré parfait|^Carré d'un|^Définition de|^Racine carrée (exacte|d'une centaine)|somme d'aires|(produit|quotient) de racines/.test(q.title)) return [];
const N = o.nombres(q.statement), n = N[0], R = Number(String(q.answer).replace(',', '.')), S = radicaux(q.statement), d = (x) => o.decimal(x, 6);
if (/^(Trouver|Corriger) l'erreur/.test(q.title)) {
if (/^Trouver/.test(q.title)) {
return [{ a: '1', m: 'La ligne 1 recopie l\'énoncé : elle ne peut pas être fausse. Compare chaque ligne avec la précédente.' },
{ a: ['2', '3', '4'], m: 'Ce n\'est pas la première ligne fausse. Calcule la valeur de chaque ligne : à quel moment change-t-elle ?' }];
}
const fin = o.nombres(q.statement.split('Ce travail')[0]).pop();
return [{ a: d(fin), m: 'C\'est le résultat écrit dans ce travail, qui est faux. Reprends le calcul à partir de la ligne 1.' }];
}
switch (q.title) {
case 'Trouver le carré parfait juste en dessous':
return [{ a: String(bas(n)), m: 'C\'est la racine carrée du nombre cherché. On demande le carré parfait lui-même.' },
{ a: String((bas(n) + 1) ** 2), m: `C'est bien un carré parfait, mais il est plus grand que $${n}$.` },
{ a: [1, 2, 3].map((k) => String((bas(n) - k) ** 2)), m: `C'est bien un carré parfait plus petit que $${n}$, mais il en existe un plus grand qui convient aussi.` }];
case 'Définition de la racine carrée': case 'Racine carrée exacte': {
const c = S[0] || n;
return [{ a: d(c / 2), m: MOITIE }, { a: d(c / 4), m: 'Tu as divisé par $4$. On cherche le nombre positif qui, multiplié par lui-même, donne le nombre de départ.' },
{ a: String(c * c), m: 'Tu as mis ce nombre au carré. Ici, il faut faire le chemin inverse.' }, { a: String(-R), m: 'Son carré convient, mais une racine carrée n\'est jamais négative.' }];
}
case 'Propriété du carré d\'une racine carrée':
return [{ a: String(S[0] ** 2), m: 'Tu as mis au carré le nombre écrit sous le radical. C\'est sa racine carrée que l\'on met au carré.' },
{ a: d(Math.sqrt(S[0])), m: 'C\'est la racine carrée. Il reste à la mettre au carré.' }, { a: d(S[0] / 2), m: 'Pas de moitié ici : relis la définition. Quel est le carré de $\\sqrt{a}$ ?' }];
case 'Carré d\'un nombre entier': case 'Carré d\'un entier remarquable':
return [{ a: String(2 * n), m: DOUBLE }];
case 'Carré d\'une dizaine entière':
return [{ a: String(2 * n), m: DOUBLE }, { a: [String(n * n / 10), String(n * n / 100)], m: 'Compte les zéros : chacun des deux facteurs se termine par un zéro.' }];
case 'Carré d\'un nombre négatif':
return [{ a: String(-R), m: 'Le nombre négatif est entre parenthèses : on le multiplie par lui-même. Quel est le signe de ce produit ?' },
{ a: [String(2 * Math.sqrt(R)), String(-2 * Math.sqrt(R))], m: DOUBLE }];
case 'Carré d\'un nombre décimal':
return [{ a: d(2 * Math.sqrt(R)), m: DOUBLE }, { a: [d(R * 10), d(R * 100), d(R / 10)], m: 'Les chiffres sont bons, pas la virgule. Chaque facteur a un chiffre après la virgule : combien le produit en a-t-il ?' }];
case 'Reconnaître un carré parfait':
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => ({ a: t, m: 'Récite les carrés parfaits : ce nombre tombe entre deux carrés qui se suivent. Il n\'est donc le carré d\'aucun entier.' }));
case 'Encadrer une racine carrée entre deux entiers': case 'Problème : encadrer le côté d\'un carré': {
const c = S[0] || n;
return [{ a: String(R + 1), m: 'C\'est l\'entier juste au-dessus. On cherche $n$, l\'entier juste en dessous.' },
{ a: [String(R * R), String((R + 1) ** 2)], m: `C'est l'un des carrés parfaits qui encadrent $${c}$. On demande un encadrement de sa racine carrée.` },
{ a: [d(c / 2), String(Math.floor(c / 2)), d(c / 4), String(Math.floor(c / 4))], m: 'La racine carrée n\'est ni la moitié ni le quart. Place le nombre entre deux carrés parfaits qui se suivent.' }];
}
case 'Valeur exacte du côté d\'un carré':
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => {
const [v] = o.nombres(t);
return { a: t, m: v === n / 2 ? 'C\'est la moitié de l\'aire. Le côté est le nombre positif qui, multiplié par lui-même, donne l\'aire.'
: v === n / 4 ? 'Tu as divisé l\'aire par $4$. On divise par $4$ pour trouver le côté quand on connaît le **périmètre**.' : 'C\'est une valeur arrondie : son carré est proche de l\'aire, mais pas égal.' };
});
case 'Comparer une racine carrée et un entier':
return [{ a: /=/, m: 'Calcule le carré de chacun des deux nombres : sont-ils égaux ?' }, { a: /[<>]/, m: 'Le signe est dans le mauvais sens. Calcule le carré de chacun des deux nombres, puis compare ces carrés.' }];
case 'Encadrement d\'une racine carrée':
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => {
const [u, v] = o.nombres(t);
return { a: t, m: `$${u}^2 = ${u * u}$ et $${v}^2 = ${v * v}$ : le nombre $${S[0]}$ est plus ${S[0] > v * v ? 'grand' : 'petit'} que ces deux carrés.` };
});
case 'Racine carrée d\'une somme de carrés': case 'Racine carrée d\'une différence de carrés': {
const [, u, v] = q.statement.match(/\{(\d+)\^2 [+-] (\d+)\^2/).map(Number), s = /somme/.test(q.title) ? 1 : -1;
return [{ a: String(u + s * v), m: RADICAL }, { a: String(u * u + s * v * v), m: 'C\'est le nombre écrit sous le radical. Il reste à prendre sa racine carrée.' },
{ a: d((u * u + s * v * v) / 2), m: MOITIE }];
}
case 'Racine carrée d\'une centaine entière':
return [{ a: String(S[0] / 2), m: MOITIE }, { a: [String(R * 10), d(R / 10)], m: 'Compte les zéros : le carré d\'un nombre terminé par un zéro se termine par deux zéros.' }];
case 'Somme et différence de racines carrées': {
const [u, v, w] = S.map(Math.sqrt), t = S[0] + S[1] - S[2];
return [{ a: String(u + v + w), m: 'Tu as tout additionné : regarde le signe placé devant la dernière racine carrée.' }, { a: String(u + v), m: 'C\'est la somme des deux premières racines carrées. Il reste une opération.' },
...(t > 0 ? [{ a: d(Math.sqrt(t)), m: 'Tu as tout regroupé sous un seul radical. Calcule chaque racine carrée séparément.' }] : []), { a: d(t / 2), m: 'Prendre la racine carrée, ce n\'est pas diviser par $2$. Calcule chaque racine carrée séparément.' }];
}
case 'Valeur approchée d\'une racine carrée à la calculatrice': {
const x = Math.sqrt(S[0]), b = Math.floor(x * 10) / 10;
return [{ a: [d(b), d(b + 0.1)], m: 'C\'est l\'autre dixième voisin. Regarde le chiffre des centièmes pour savoir lequel est le plus proche.' },
{ a: String(Math.round(x)), m: 'Tu as arrondi à l\'unité. On demande un chiffre après la virgule.' }, { a: o.decimal(x, 2), m: 'Tu as gardé deux chiffres après la virgule. On en demande un seul.' }, { a: d(S[0] / 2), m: MOITIE }];
}
case 'Compter les carrés parfaits d\'un intervalle':
return [{ a: String(bas(N[1])), m: `As-tu compté aussi les carrés parfaits plus petits que $${N[0]}$ ? Commence au premier qui est dans l'intervalle.` },
{ a: [String(N[1] - N[0]), String(N[1] - N[0] + 1)], m: 'Tu as compté tous les entiers. On ne compte que les carrés parfaits.' }];
case 'Problème : du carré à son côté': {
const c = Math.sqrt(n), P = /périmètre/.test(q.statement);
return P ? [{ a: String(c), m: 'C\'est la longueur du côté. Il reste à calculer le périmètre.' }, { a: String(4 * n), m: 'Tu as multiplié l\'aire par $4$. Il faut d\'abord trouver le côté.' }, { a: d(n / 4), m: 'Tu as divisé l\'aire par $4$. Cherche d\'abord le côté : quel nombre, multiplié par lui-même, donne l\'aire ?' }, { a: String(c * c), m: 'C\'est l\'aire. Le périmètre est la longueur du tour.' }]
: [{ a: d(n / 4), m: 'Tu as divisé l\'aire par $4$. On divise par $4$ quand on connaît le périmètre, pas l\'aire.' }, { a: d(n / 2), m: MOITIE }, { a: String(4 * c), m: 'C\'est le périmètre. On demande la longueur du côté.' }];
}
case 'Défi : Opérations combinées sous le radical et priorités': {
const m = q.statement.match(/\{(\d+)\^2 - (\d+)\^2\} ([+-]) (\d*)\\sqrt\{(\d+)\} ([+-]) (\d*)\\sqrt\{(\d+)\}/);
if (!m) return [];
const [A, B, k, u, l, v] = [m[1], m[2], m[4] || 1, m[5], m[7] || 1, m[8]].map(Number), e = m[3] === '+' ? 1 : -1, f = m[6] === '+' ? 1 : -1, r = Math.sqrt(A * A - B * B);
return [{ a: String(A - B + e * k * Math.sqrt(u) + f * l * Math.sqrt(v)), m: RADICAL }, { a: String(r + e * Math.sqrt(u) + f * Math.sqrt(v)), m: 'As-tu oublié le nombre placé devant un radical ? $3\\sqrt{a}$ signifie $3 \\times \\sqrt{a}$.' },
{ a: String(r + e * (k * Math.sqrt(u) + f * l * Math.sqrt(v))), m: 'Les racines sont bonnes. Termine les additions et les soustractions de gauche à droite.' }];
}
case 'Défi : encadrer une racine carrée au dixième':
return [{ a: d(R + 0.1), m: 'Calcule le carré de ce nombre : il est trop grand. On cherche $a$, juste en dessous de la racine carrée.' }, { a: String(Math.floor(R)), m: 'L\'encadrement entre deux entiers est bon. Il faut maintenant essayer les dixièmes.' },
{ a: d(R - 0.1), m: 'Ce nombre est bien plus petit que la racine carrée, mais essaie aussi le dixième suivant.' }];
case 'Défi : valeur exacte puis valeur approchée d\'un périmètre': {
const c = Math.sqrt(n), c1 = Math.round(c * 10) / 10;
return [{ a: [d(4 * c1), d(4 * Math.round(c)), o.decimal(4 * Math.round(c * 100) / 100, 1)], m: 'As-tu arrondi le côté avant de multiplier par $4$ ? L\'erreur est alors multipliée par $4$ : arrondis seulement à la fin.' }, { a: d(c1), m: 'C\'est la longueur du côté. On demande le périmètre.' },
{ a: [d(n), String(4 * n)], m: 'Le périmètre se calcule avec le côté, pas avec l\'aire. Cherche d\'abord le côté.' }];
}
case 'Défi : carré dont l\'aire est une somme d\'aires':
return [{ a: String(Math.sqrt(N[0]) + Math.sqrt(N[1])), m: 'Tu as additionné les côtés. Ce sont les aires qui s\'additionnent.' }, { a: String(N[0] + N[1]), m: 'C\'est l\'aire du troisième carré. On demande son côté.' }, { a: d((N[0] + N[1]) / 2), m: MOITIE }, { a: d((N[0] + N[1]) / 4), m: 'Tu as divisé l\'aire par $4$. Le côté est le nombre positif qui, multiplié par lui-même, donne l\'aire.' }];
case 'Pour aller plus loin : solution positive de $x^2 = a$':
return [{ a: String(-R), m: 'C\'est l\'autre solution. On demande celle qui est positive.' }, { a: d(R * R / 2), m: '$x^2$ signifie $x \\times x$, et non $2 \\times x$.' }];
case 'Pour aller plus loin : équation du type $ax^2 + c = d$':
return [{ a: String(R * R), m: 'C\'est la valeur de $x^2$. Il reste à trouver $x$.' }, { a: String(-R), m: 'C\'est l\'autre solution. On demande celle qui est positive.' }, { a: d(R * R / 2), m: '$x^2$ signifie $x \\times x$, et non $2 \\times x$.' }];
case 'Pour aller plus loin : produit de racines carrées':
return [{ a: String(S[0] * S[1]), m: 'C\'est le nombre à écrire sous le radical. Il reste à prendre sa racine carrée.' }, { a: String(S[0] + S[1]), m: 'Tu as additionné les deux nombres. Ici, on les multiplie sous un seul radical.' }];
case 'Pour aller plus loin : quotient de racines carrées':
return [{ a: String(S[0] / S[1]), m: 'C\'est le nombre à écrire sous le radical. Il reste à prendre sa racine carrée.' }, { a: String(S[0] - S[1]), m: 'Tu as soustrait les deux nombres. Ici, on les divise sous un seul radical.' }];
default: return [];
}
},
familles_4N4() {
return {
1: [
() => {
const n = rnd(20, 150, [64]), [su, dem, i] = pick([['aire', 'la longueur de son côté', 0], ['aire', 'la longueur de son côté', 0], ['aire', 'son périmètre', 1], ['côté', 'son aire', 2], ['côté', 'son périmètre', 3], ['périmètre', 'la longueur de son côté', 4]]);
const calc = [`\\sqrt{${n}}`, `4 \\times \\sqrt{${n}}`, `${n}^2`, `4 \\times ${n}`, `${n} \\div 4`, `${n} \\div 2`].map((t) => `$${t}$`);
const RAC = `La racine carrée sert à trouver le côté quand on connaît l'**aire**. Que connaît-on ici ?`;
const M = {
aire: ['Ce calcul donne la longueur du côté. Relis la question.', 'Ce calcul donne le périmètre. Relis la question.', 'Tu as mis l\'aire au carré. On met un côté au carré, pour trouver une aire.', 'Tu as multiplié l\'aire par $4$. C\'est le côté qu\'on multiplie par $4$, pour trouver le périmètre.', 'On divise par $4$ quand on connaît le périmètre. Ici, on connaît l\'aire.', 'Diviser l\'aire par $2$ ne donne pas une longueur : cela donne l\'aire d\'une moitié du carré.'],
'côté': [RAC, RAC, 'Ce calcul donne l\'aire. Relis la question.', 'Ce calcul donne le périmètre. Relis la question.', 'On divise par $4$ quand on connaît le périmètre. Ici, on connaît le côté.', 'Ce calcul donne la moitié du côté. Relis la question.'],
'périmètre': [RAC, RAC, 'Tu as mis le périmètre au carré. Pour trouver une aire, on met le côté au carré.', 'Tu as multiplié le périmètre par $4$. Le périmètre est déjà la somme des quatre côtés.', '', 'Ce calcul donne la longueur de deux côtés mis bout à bout.']
}[su];
const f = fig(su === 'côté' ? `Carré dont le côté mesure ${n} cm.` : `Carré. ${su === 'aire' ? 'Aire' : 'Périmètre'} : ${n} ${su === 'aire' ? 'cm²' : 'cm'}.`,
rect(0, 0, 130, 130, { fond: C.bleu, f: 0.15 }) + (su === 'côté' ? T(65, 152, `${n} cm`, { t: 15 }) : T(65, 60, su, { t: 15 }) + T(65, 82, `${n} ${su === 'aire' ? 'cm²' : 'cm'}`, { t: 15, g: 700 })));
return qcm({
title: 'Choisir le calcul : côté, aire ou périmètre', skill: 'Reconnaître quand une racine carrée est utile',
statement: `On connaît ${su === 'aire' ? 'l\'aire' : su === 'côté' ? 'le côté' : 'le périmètre'} de ce carré.${f}Quel calcul donne ${dem} ?`,
bon: calc[i], faux: melange([0, 1, 2, 3, 4, 5].filter((k) => k !== i)).map((k) => [calc[k], M[k]]),
hint1: 'Que représente le nombre écrit sur la figure : une longueur, le tour du carré ou une surface ?', hint2: 'Si $c$ est le côté, l\'aire est $c^2$ et le périmètre est $4 \\times c$.',
solution: [`Le côté est le nombre positif dont le carré est l'aire : c'est $\\sqrt{${n}}$.`, `Le côté est $\\sqrt{${n}}$ (en cm), car son carré est l'aire. Le périmètre vaut quatre fois le côté.`, 'L\'aire d\'un carré est le carré de son côté.', 'Le périmètre d\'un carré vaut quatre fois son côté.', 'Les quatre côtés sont égaux : on divise le périmètre par $4$. Ici, pas besoin de racine carrée.'][i] + `\n\nLe calcul est ${calc[i]}.`
});
},
() => {
const r = Math.random() < 0.6 ? rnd(3, 15, [4]) : pick([0.3, 0.4, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 1.3, 1.5, 30, 40, 50, 60]), a = net(r * r), p = prenom();
return exo({
title: 'Retrouver le nombre sous la racine', skill: 'Utiliser la définition de la racine carrée',
statement: pick([`La racine carrée d'un nombre est $${nb(r)}$. Quel est ce nombre ?`, `Une tache cache le nombre écrit sous le radical :\n\n$$\\sqrt{\\ \\blacksquare\\ } = ${nb(r)}$$\n\nQuel est le nombre caché ?`, `${p.nom} tape un nombre sur sa calculatrice, puis la touche racine carrée. L'écran affiche exactement $${nb(r)}$. Quel nombre ${p.il === 'elle' ? 'a-t-elle' : 'a-t-il'} tapé ?`]),
answer: rep(a), hint1: 'Quelle opération fait le chemin inverse de la racine carrée ?', hint2: `Le nombre cherché est le carré de $${nb(r)}$, c'est-à-dire $${nb(r)} \\times ${nb(r)}$.`,
solution: `Par définition, le carré de la racine carrée redonne le nombre de départ.\n\n$${nb(r)}^2 = ${nb(r)} \\times ${nb(r)} = ${nb(a)}$. Le nombre cherché est $${nb(a)}$, car $\\sqrt{${nb(a)}} = ${nb(r)}$.`,
fautes: [{ a: rep(net(2 * r)), m: DOUBLE }, { a: rep(net(r / 2)), m: 'Tu as pris la moitié. Le nombre cherché est le carré du nombre donné.' }]
.concat(parfait(r) ? [{ a: rep(Math.sqrt(r)), m: 'Tu as pris encore une racine carrée. Il faut faire le chemin inverse.' }] : [])
.concat(r < 2 || r > 15 ? [{ a: [rep(net(a * 10)), rep(net(a / 10))], m: 'Les chiffres sont bons. Vérifie la place de la virgule ou le nombre de zéros en posant la multiplication.' }] : [])
});
},
() => {
const a = rnd(2, 12), n = rnd(2, 12) ** 2, m = cherche(() => rnd(2, 90), (x) => !parfait(x)), u = rnd(2, 9), v = u + rnd(1, 12), w = rnd(2, 9);
const P = [[`$\\sqrt{-${n}}$`, false, 'aucun nombre n\'a un carré négatif.'], [`$-\\sqrt{${n}}$`, true, `c'est l'opposé de $\\sqrt{${n}}$, donc $-${Math.sqrt(n)}$.`],
[`$\\sqrt{(-${a})^2}$`, true, `$(-${a})^2 = ${a * a}$, un nombre positif. Sa racine carrée est $${a}$.`], [`$\\sqrt{${m}}$`, true, `$${m}$ est positif. Sa racine carrée n'est pas un entier, mais elle existe.`],
[`$\\sqrt{${u} - ${v}}$`, false, `sous le radical, $${u} - ${v} = -${v - u}$ est négatif.`], [`$\\sqrt{${v} - ${u}}$`, true, `sous le radical, $${v} - ${u} = ${v - u}$ est positif.`],
[`$\\sqrt{-${w}^2}$`, false, `seul $${w}$ est au carré : $-${w}^2 = -${w * w}$ est négatif.`]];
return multi({
titre: 'Une racine carrée qui existe ou non', competence: 'Savoir quels nombres ont une racine carrée',
sujet: 'Certaines de ces écritures ne désignent aucun nombre.', question: 'Quelles écritures désignent un nombre qui existe ?',
propositions: cherche(() => melange(P).slice(0, 4), (l) => l.some((x) => x[1]) && l.some((x) => !x[1])).map(([t, vrai, p]) => ({ t, v: vrai, p: p[0].toUpperCase() + p.slice(1) })),
indice: 'Cherche d\'abord le signe du nombre écrit **sous** le radical.', indice2: 'Un signe moins placé devant le radical ne gêne pas : on prend l\'opposé de la racine carrée.'
});
}
],
2: [
() => {
const r = pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 2.1, 2.5]), a = net(r * r), k = rnd(0, 2), u = r < 1 ? 'cm' : 'm';
return exo({
title: 'Racine carrée d\'un nombre décimal', skill: 'Calculer la racine carrée d\'un nombre décimal simple',
statement: k === 0 ? `Calculer $\\sqrt{${nb(a)}}$ sans calculatrice.` : k === 1 ? `Quel nombre positif, multiplié par lui-même, donne $${nb(a)}$ ?` : `${r < 1 ? 'Un petit carreau de mosaïque carré' : 'Un tapis carré'} a une aire de $${nb(a)}$ ${u}². Quelle est la longueur de son côté, en ${u} ?`,
answer: rep(r), hint1: `Oublie d'abord la virgule : de quel entier $${nb(net(a * 100))}$ est-il le carré ?`, hint2: `Le nombre cherché a **un** chiffre après la virgule, car son carré en a deux au plus.`,
solution: `Les chiffres viennent de $${nb(net(r * 10))}^2 = ${nb(net(a * 100))}$.\n\nOn place la virgule, puis on contrôle : $${nb(r)}^2 = ${nb(r)} \\times ${nb(r)} = ${nb(a)}$, et $${nb(r)}$ est positif. ${k === 2 ? `Le côté mesure $${nb(r)}$ ${u}.` : `La réponse est $${nb(r)}$.`}`,
fautes: [{ a: [rep(net(r / 10)), rep(net(r * 10))], m: 'Les chiffres sont bons, pas la virgule. Calcule le carré de ta réponse pour contrôler.' }, { a: rep(net(a / 2)), m: MOITIE }, { a: rep(net(a * a)), m: 'Tu as mis ce nombre au carré. Ici, il faut faire le chemin inverse.' }]
});
},
() => {
const k = rnd(3, 10), m = k - rnd(0, 2), dans = (e, ok = () => true) => cherche(() => rnd(e * e + 1, (e + 1) ** 2 - 1), ok);
const N = dans(k, (x) => { const f = Math.sqrt(x) - k; return f > 0.2 && f < 0.8; }), f = Math.sqrt(N) - k;
const F = [[dans(k - 1, (x) => x !== 2 * k + 1), k, 'petit', 'droite'], [dans(k + 1), k + 1, 'grand', 'gauche']].map(([x, e, taille, cote]) => [x, `Compare $${x}$ et $${e}^2$ : $\\sqrt{${x}}$ est plus ${taille} que $${e}$. Or $M$ est à ${cote} de $${e}$.`]);
if (k > 3) F.push([k, `As-tu pensé à calculer un carré ? $\\sqrt{${k}}$ est bien plus petit que $${k}$.`]);
F.push([2 * k + 1, 'As-tu pensé à la moitié ? La racine carrée d\'un nombre n\'est pas sa moitié : compare des carrés.']);
return qcm({
title: 'Racine carrée placée sur une droite', skill: 'Repérer une racine carrée sur une droite graduée',
statement: `Le point $M$ est placé sur cette droite graduée.${droite({ min: m, max: m + 3, sous: 1, points: [[Math.sqrt(N), 'M']], dit: `Droite graduée de ${m} à ${m + 3}. Le point M est entre ${k} et ${k + 1}${f < 0.4 ? `, plus près de ${k}` : f > 0.6 ? `, plus près de ${k + 1}` : ', vers le milieu'}.` })}Quel nombre peut être l'abscisse de $M$ ?`,
bon: `$\\sqrt{${N}}$`, faux: melange(F).map(([x, t]) => [`$\\sqrt{${x}}$`, t]),
hint1: 'Entre quels entiers consécutifs le point se trouve-t-il ?', hint2: `L'abscisse de $M$ est entre $${k}$ et $${k + 1}$ : son carré est entre $${k}^2$ et $${k + 1}^2$.`,
solution: `Le point $M$ est entre $${k}$ et $${k + 1}$. Le nombre sous le radical est donc entre $${k}^2 = ${k * k}$ et $${k + 1}^2 = ${(k + 1) ** 2}$.\n\nParmi les choix, seul $${N}$ convient : $${k * k} < ${N} < ${(k + 1) ** 2}$, donc l'abscisse peut être $\\sqrt{${N}}$.`
});
},
() => {
const n = rnd(4, 12), N = n * n + rnd(1, 2 * n, [n, n + 1]), reste = N - n * n, manque = (n + 1) ** 2 - N, B = Math.random() < 0.5;
const [qui, des, act] = pick([['Un carreleur', 'carreaux', 'les pose pour former le plus grand carré plein possible'], ['Pour une photo vue du ciel, un photographe', 'élèves', 'les place en carré : autant de rangées que d\'élèves par rangée, le plus possible'], ['Un jardinier', 'salades', 'les plante en carré : autant de rangées que de salades par rangée, le plus possible']]);
const fem = des === 'salades', sport = des === 'élèves', deN = sport ? 'd\'élèves' : `de ${des}`;
return exo({
title: 'Le plus grand carré possible', skill: 'Encadrer un nombre par deux carrés parfaits',
statement: `${qui} a $${N}$ ${des} et ${act}. ${B ? `Combien ${deN} faudrait-il en plus, **au minimum**, pour former un carré avec une rangée de plus et n'en laisser ${fem ? 'aucune' : 'aucun'} ?` : `Combien ${deN} reste-t-il en dehors du carré ?`}`,
answer: String(B ? manque : reste), hint1: `Entre quels carrés parfaits consécutifs se trouve $${N}$ ?`, hint2: `$${n * n} < ${N} ${N < (n + 1) ** 2 ? '<' : '='} ${(n + 1) ** 2}$. Lequel de ces deux carrés faut-il utiliser ?`,
solution: `On encadre $${N}$ par deux carrés parfaits : $${n}^2 = ${n * n}$ et $${n + 1}^2 = ${(n + 1) ** 2}$.\n\n${B ? `Le carré suivant a $${n + 1}$ rangées, donc $${(n + 1) ** 2}$ ${des}. Il en manque $${(n + 1) ** 2} - ${N} = ${manque}$.` : `Le plus grand carré possible a $${n}$ rangées, donc $${n * n}$ ${des}. Il en reste $${N} - ${n * n} = ${reste}$.`}`,
fautes: [B ? { a: String(reste), m: `C'est le nombre ${deN} qui restent en dehors du carré. On demande ce qui manque pour le carré suivant.` } : { a: String(manque), m: `C'est ce qui manque pour former le carré suivant. On demande ce qui reste.` },
{ a: [String(n), String(n + 1)], m: `C'est un nombre de rangées. Combien ${deN} y a-t-il dans tout le carré ?` }, { a: [String(n * n), String((n + 1) ** 2)], m: `C'est le nombre ${deN} dans un carré plein. Compare-le au nombre donné.` }]
});
}
],
3: [
() => {
const [a, b] = cherche(() => [rnd(3, 12), rnd(2, 9)], ([x, y]) => x > y && y / (x + y) > 0.3 && !(x === 4 && y === 3) && !(x === 6 && y === 3)), s = 200, p = s * a / (a + b), k = rnd(0, 2), t = { t: 15 };
return exo({
title: 'Un carré partagé en quatre', skill: 'Passer de l\'aire au côté dans une figure',
statement: `Un grand carré est partagé en deux carrés (en bleu) et deux rectangles. Les aires des deux carrés sont écrites sur la figure.${fig(`Grand carré partagé en quatre. En haut à gauche, un carré bleu d'aire ${a * a} cm². En bas à droite, un carré bleu d'aire ${b * b} cm². Les deux autres parties sont des rectangles.`,
                rect(0, 0, p, p, { fond: C.bleu, f: 0.18 }) + rect(p, p, s - p, s - p, { fond: C.bleu, f: 0.18 }) + rect(0, 0, s, s) + T(p / 2, p / 2 + 5, `${a * a} cm²`, t) + T((p + s) / 2, (p + s) / 2 + 5, `${b * b} cm²`, t))}${['Quelle est l\'aire d\'**un** rectangle, en cm² ?', 'Quelle est l\'aire du **grand** carré, en cm² ?', 'Quel est le périmètre du **grand** carré, en cm ?'][k]}`,
answer: String([a * b, (a + b) ** 2, 4 * (a + b)][k]),
hint1: 'Commence par chercher le côté de chacun des deux carrés bleus.', hint2: `Les côtés des carrés bleus mesurent $\\sqrt{${a * a}} = ${a}$ cm et $\\sqrt{${b * b}} = ${b}$ cm.`,
solution: `Les carrés bleus ont pour côtés $\\sqrt{${a * a}} = ${a}$ cm et $\\sqrt{${b * b}} = ${b}$ cm.\n\n` + [`Chaque rectangle a pour côtés $${a}$ cm et $${b}$ cm. Son aire est $${a} \\times ${b} = ${a * b}$ cm².`, `Le grand carré a pour côté $${a} + ${b} = ${a + b}$ cm. Son aire est $${a + b}^2 = ${(a + b) ** 2}$ cm².`, `Le grand carré a pour côté $${a} + ${b} = ${a + b}$ cm. Son périmètre est $4 \\times ${a + b} = ${4 * (a + b)}$ cm.`][k],
fautes: [[{ a: String(2 * a * b), m: 'C\'est l\'aire des deux rectangles réunis. On demande celle d\'un seul.' }, { a: rep((a * a + b * b) / 2), m: 'C\'est la moyenne des deux aires. Cherche plutôt les dimensions du rectangle.' }, { a: String(2 * (a + b)), m: 'C\'est le périmètre d\'un rectangle. On demande son aire.' }, { a: String(a + b), m: 'Tu as additionné les deux dimensions du rectangle. Pour une aire, on les multiplie.' }],
[{ a: String(a * a + b * b), m: 'C\'est l\'aire des deux carrés bleus. Il manque les deux rectangles.' }, { a: String(a * a + b * b + a * b), m: 'Il y a deux rectangles, et non un seul. Tu peux aussi chercher le côté du grand carré.' }, { a: String(a + b), m: 'C\'est le côté du grand carré. On demande son aire.' }, { a: String(4 * (a + b)), m: 'C\'est le périmètre du grand carré. On demande son aire.' }],
[{ a: String(a + b), m: 'C\'est le côté du grand carré. Il reste à calculer son périmètre.' }, { a: String((a + b) ** 2), m: 'C\'est l\'aire du grand carré. On demande son périmètre.' }, { a: String(a * a + b * b), m: 'C\'est l\'aire des deux carrés bleus. Pour un périmètre, il faut des longueurs.' }, { a: String(4 * (a * a + b * b)), m: 'Tu as utilisé les aires comme si c\'étaient des longueurs. Cherche d\'abord les côtés.' }]][k]
});
},
() => {
const n = rnd(2, 11), carre = (x) => x[1], [A, B] = cherche(() => [rnd(n * n + 1, (n + 1) ** 2 - 1), rnd(n * n + 1, (n + 1) ** 2 - 1)], ([x, y]) => x !== y);
const l = [[`\\sqrt{${A}}`, A], [nb(n + 0.5), (n + 0.5) ** 2], Math.random() < 0.5 ? [`\\sqrt{${B}}`, B] : pick([[String(n), n * n], [String(n + 1), (n + 1) ** 2]])], ord = [...l].sort((x, y) => carre(x) - carre(y));
const ecrit = (t) => `$${t.map((x) => x[0]).join(' < ')}$`, perm = [[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map((p) => p.map((i) => ord[i]));
return qcm({
title: 'Ranger des nombres et des racines carrées', skill: 'Comparer des nombres positifs grâce à leurs carrés',
statement: `Sans calculatrice, ranger ces trois nombres dans l'ordre croissant.\n\n$$${melange(l).map((x) => x[0]).join(' \\quad ; \\quad ')}$$\n\nQuel rangement est juste ?`,
bon: ecrit(ord), faux: melange(perm).map((t) => { const i = carre(t[0]) > carre(t[1]) ? 0 : 1; return [ecrit(t), `Calcule les carrés de $${t[i][0]}$ et de $${t[i + 1][0]}$ : ces deux nombres sont-ils bien rangés ici ?`]; }),
hint1: 'Des nombres positifs sont rangés dans le même ordre que leurs carrés.', hint2: `Par exemple, $${nb(n + 0.5)}^2 = ${nb((n + 0.5) ** 2)}$. Calcule aussi les deux autres carrés.`,
solution: `On calcule les carrés de ces nombres positifs :\n${ord.map((x) => `• $${/sqrt/.test(x[0]) ? `(${x[0]})` : x[0]}^2 = ${nb(carre(x))}$`).join('\n')}\n\nDans l'ordre croissant, les carrés sont $${ord.map((x) => nb(carre(x))).join('$, puis $')}$. Donc ${ecrit(ord)}.`
});
},
() => {
const n = rnd(3, 13), N = cherche(() => rnd(n * n + 1, (n + 1) ** 2 - 1), (x) => Math.abs(x - n * n - n) > 0), haut = N - n * n > (n + 1) ** 2 - N, r = haut ? n + 1 : n;
return exo({
title: 'L\'entier le plus proche', skill: 'Estimer une racine carrée sans calculatrice',
statement: pick([`Sans calculatrice, trouver l'entier le plus proche de $\\sqrt{${N}}$.`, `Un carré a une aire de $${N}$ cm². Sans calculatrice, donner la longueur de son côté, arrondie au centimètre.`]), answer: String(r),
hint1: `Encadre d'abord $\\sqrt{${N}}$ entre deux entiers consécutifs.`, hint2: `$${n * n} < ${N} < ${(n + 1) ** 2}$. Pour choisir, calcule le carré du nombre situé au milieu : $${nb(n + 0.5)}^2$.`,
solution: `$${n * n} < ${N} < ${(n + 1) ** 2}$, donc $${n} < \\sqrt{${N}} < ${n + 1}$.\n\nAu milieu, il y a $${nb(n + 0.5)}$, et $${nb(n + 0.5)}^2 = ${nb((n + 0.5) ** 2)}$. Comme $${N} ${haut ? '>' : '<'} ${nb((n + 0.5) ** 2)}$, $\\sqrt{${N}}$ est plus ${haut ? 'grand' : 'petit'} que $${nb(n + 0.5)}$ : l'entier le plus proche est $${r}$.`,
fautes: [{ a: String(haut ? n : n + 1), m: 'Cet entier fait partie de l\'encadrement, mais l\'autre est plus proche. Compare avec le carré du nombre situé au milieu.' }, { a: [rep(N / 2), String(Math.round(N / 2)), String(Math.floor(N / 2))], m: MOITIE }]
});
},
() => {
if (Math.random() < 0.3) {
const t = pick([0.8, 1.2, 1.4, 1.5, 1.8, 2.2, 2.4, 2.5, 3, 3.5, 4]), h = net(5 * t * t), q = net(t * t);
return exo({
title: 'Diviser avant de prendre la racine carrée', skill: 'Résoudre un problème avec une racine carrée',
statement: `On lâche une bille du haut ${h < 4 ? 'd\'un balcon' : h < 30 ? 'd\'un immeuble' : 'd\'une falaise'}, à $${nb(h)}$ m du sol. On admet que la durée $t$ de sa chute, en secondes, vérifie $t^2 = \\dfrac{h}{5}$, où $h$ est la hauteur en mètres. Combien de secondes dure la chute ?`, answer: rep(t),
hint1: 'Remplace $h$ par la hauteur, puis calcule $t^2$.', hint2: `$t^2 = ${nb(q)}$. Quel nombre positif a ce carré ?`,
solution: `On remplace $h$ par $${nb(h)}$ : $${nb(h)} \\div 5 = ${nb(q)}$, donc $t^2 = ${nb(q)}$.\n\nUne durée est positive, donc $t = \\sqrt{${nb(q)}} = ${nb(t)}$. La chute dure $${nb(t)}$ s.`,
fautes: [{ a: rep(q), m: 'C\'est la valeur de $t^2$. Il reste à trouver $t$.' }, { a: rep(net(q / 2)), m: MOITIE }]
});
}
const r = pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), [N, S] = cherche(() => { const x = rnd(3, 60) * 5; return [x, net(x * r * r)]; }, ([, y]) => y >= 10 && y <= 60 && Number.isInteger(net(y * 10))), q = net(r * r);
return exo({
title: 'Diviser avant de prendre la racine carrée', skill: 'Résoudre un problème avec une racine carrée',
statement: `Une ${pick(['terrasse', 'cour', 'allée'])} de $${nb(S)}$ m² est entièrement recouverte par $${N}$ dalles carrées identiques, sans découpe. Quelle est la longueur du côté d'une dalle, en m ?`, answer: rep(r),
hint1: 'Quelle est l\'aire d\'une seule dalle ?', hint2: `Une dalle a une aire de $${nb(S)} \\div ${N} = ${nb(q)}$ m².`,
solution: `Aire d'une dalle : $${nb(S)} \\div ${N} = ${nb(q)}$ m².\n\nLe côté est le nombre positif dont le carré est $${nb(q)}$ : $\\sqrt{${nb(q)}} = ${nb(r)}$, car $${nb(r)}^2 = ${nb(q)}$. Le côté mesure $${nb(r)}$ m.`,
fautes: [{ a: rep(q), m: 'C\'est l\'aire d\'une dalle, en m². On demande la longueur de son côté.' }, { a: rep(net(q / 2)), m: 'L\'aire d\'une dalle est un bon départ. Cherche ensuite le nombre positif qui, multiplié par lui-même, donne cette aire.' }, { a: [rep(net(r / 10)), rep(net(r * 10))], m: 'Vérifie la place de la virgule : calcule le carré de ta réponse.' }]
});
}
],
4: [
() => {
const [a, b] = melange(pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [2, 7]])), n = a + b, u = Math.min(38, 220 / n), S = a * a + b * b, i = a * b / 2, ent = parfait(S);
let g = polygone([[a, 0], [n, a], [b, n], [0, b]].map(([x, y]) => [x * u, y * u]), { fond: C.bleu, f: 0.25, w: 2.2 });
for (let k = 0; k <= n; k++) g = L(k * u, 0, k * u, n * u, { c: C.gris, w: 1 }) + L(0, k * u, n * u, k * u, { c: C.gris, w: 1 }) + g;
return exo({
title: 'Carré incliné sur un quadrillage', skill: 'Trouver une longueur exacte grâce à une aire',
statement: `Les sommets du carré bleu sont sur les bords d'un quadrillage de $${n}$ carreaux sur $${n}$.${fig(`Quadrillage de ${n} carreaux sur ${n}. Un carré bleu incliné a un sommet sur chaque bord. Dans chaque coin, il reste un triangle rectangle non colorié, dont les côtés de l'angle droit mesurent ${Math.min(a, b)} et ${Math.max(a, b)} carreaux.`, g)}L'unité est le côté d'un carreau. Quelle est la valeur exacte de la longueur du côté du carré bleu ?`,
answer: ent ? String(Math.sqrt(S)) : `√${S}`,
hint1: 'Cherche d\'abord l\'**aire** du carré bleu : c\'est celle du grand carré, moins celle des quatre triangles.', hint2: `Le grand carré a une aire de $${n * n}$, et chaque triangle une aire de $${a} \\times ${b} \\div 2 = ${nb(i)}$.`,
solution: `Le grand carré a une aire de $${n}^2 = ${n * n}$. Chaque triangle est la moitié d'un rectangle de $${a}$ sur $${b}$ : son aire est $${nb(i)}$.\n\nAire du carré bleu : $${n * n} - 4 \\times ${nb(i)} = ${S}$.\n\nSon côté est le nombre positif dont le carré est $${S}$ : c'est $\\sqrt{${S}}${ent ? ` = ${Math.sqrt(S)}` : ''}$.`,
fautes: [{ a: String(S), m: 'C\'est l\'aire du carré bleu. On demande la longueur de son côté.' }, { a: String(n), m: 'C\'est le côté du quadrillage. Le côté du carré bleu, en biais, est plus court.' }, { a: `√${n * n - 2 * i}`, m: 'Il y a quatre triangles à enlever : recompte leur aire totale.' },
{ a: [String(Math.max(a, b)), String(Math.min(a, b))], m: 'C\'est un côté de l\'angle droit d\'un triangle. Le côté du carré bleu, en biais, est plus long.' }, { a: rep(S / 4), m: 'Tu as divisé l\'aire par $4$. Le côté est le nombre positif dont le carré est l\'aire.' }]
});
},
() => {
const som = (x) => [...String(x)].reduce((s, c) => s + Number(c), 0);
const [r, A, B, l] = cherche(() => {
const x = rnd(11, 31), lo = pick([100, 200, 300, 400]), hi = lo + pick([400, 500, 600]), c = [];
for (let k = 10; k * k < hi; k++) if (k * k > lo && k * k % 10 === x * x % 10) c.push(k * k);
return [x, lo, hi, c];
}, ([x, , , c]) => c.length > 1 && c.includes(x * x) && c.filter((y) => som(y) === som(x * x)).length === 1);
const N = r * r, autres = l.filter((y) => y !== N);
return exo({
title: 'Nombre mystère', skill: 'Chercher un carré parfait qui vérifie plusieurs conditions',
statement: `Je suis un carré parfait.\n\n• Je suis compris entre $${A}$ et $${B}$.\n• Mon chiffre des unités est $${N % 10}$.\n• La somme de mes chiffres est $${som(N)}$.\n\nQuel nombre suis-je ?`, answer: String(N),
hint1: `Quels entiers ont un carré compris entre $${A}$ et $${B}$ ? Fais la liste de ces carrés.`, hint2: `Garde les carrés terminés par $${N % 10}$ : il en reste $${l.length}$. Calcule la somme des chiffres de chacun.`,
solution: `On calcule les carrés parfaits compris entre $${A}$ et $${B}$. Ceux qui se terminent par $${N % 10}$ sont :\n${l.map((y) => `• $${Math.sqrt(y)}^2 = ${y}$, somme des chiffres $${som(y)}$ ;`).join('\n').replace(/ ;$/, '.')}\n\nUn seul a pour somme $${som(N)}$ : le nombre mystère est $${N}$.`,
fautes: [{ a: autres.map(String), m: 'Tu as respecté les deux premiers indices. Vérifie maintenant la somme des chiffres.' }, { a: String(r), m: 'C\'est la racine carrée du nombre mystère. On demande le nombre lui-même.' }]
});
},
() => {
const [m, c] = cherche(() => [rnd(2, 5), rnd(3, 12)], ([x, y]) => y !== x && y !== x * x && x * y <= 36), k = m * m, B = Math.random() < 0.4, [qui, u] = pick([['Une affiche carrée', 'dm'], ['Une toile carrée', 'dm'], ['Un potager carré', 'm'], ['Une photo carrée', 'cm']]), fem = /^Une/.test(qui);
return exo({
title: 'Agrandir un carré', skill: 'Relier l\'agrandissement d\'une aire à celui d\'un côté',
statement: `${qui} a une aire de $${c * c}$ ${u}². On en veut ${fem ? 'une autre' : 'un autre'}, ${fem ? 'carrée' : 'carré'} aussi, dont l'aire est **$${k}$ fois plus grande**. ${B ? `De combien de ${u} le côté augmente-t-il ?` : `Quelle est la longueur de son côté, en ${u} ?`}`, answer: String(B ? c * m - c : c * m),
hint1: 'Calcule d\'abord la nouvelle aire.', hint2: `La nouvelle aire est $${k} \\times ${c * c} = ${nb(k * c * c)}$ ${u}². Quel est le côté d'un carré qui a cette aire ?`,
solution: `Nouvelle aire : $${k} \\times ${c * c} = ${nb(k * c * c)}$ ${u}². Nouveau côté : $\\sqrt{${nb(k * c * c)}} = ${c * m}$ ${u}, car $${c * m}^2 = ${nb(k * c * c)}$.\n\n${B ? `L'ancien côté était $\\sqrt{${c * c}} = ${c}$ ${u}. Le côté augmente de $${c * m} - ${c} = ${c * m - c}$ ${u}.` : `L'ancien côté était $\\sqrt{${c * c}} = ${c}$ ${u} : quand l'aire est multipliée par $${k}$, le côté est seulement multiplié par $${m}$.`}`,
fautes: [{ a: [String(c * k), String(c * k - c)], m: `Tu as multiplié le côté par $${k}$. La longueur **et** la largeur changent : l'aire serait alors multipliée par $${k} \\times ${k}$.` }, B ? { a: String(c * m), m: 'C\'est le nouveau côté. On demande de combien il a augmenté.' } : { a: String(c * m - c), m: m === 2 ? 'C\'est le côté de départ. On demande le nouveau côté.' : 'C\'est l\'augmentation du côté. On demande le nouveau côté.' },
{ a: String(k * c * c), m: 'C\'est la nouvelle aire. Il reste à chercher le côté.' }, ...(B || m === 2 ? [] : [{ a: String(c), m: 'C\'est le côté de départ. Relis la question.' }])]
});
},
() => {
const pas = pick([1, 1, 2, 3]), N = rnd(20, 200), fin = rnd(0, 2);
let s = 0; const l = []; while (s * s <= N) { s += pas; l.push(s); }
const v = [s, s - pas, s * s][fin], prec = s - pas, dit = [`dire n`, `dire n - ${pas}`, 'dire n × n'][fin];
return exo({
title: 'Un programme qui cherche une racine carrée', skill: 'Exécuter une boucle qui encadre une racine carrée',
statement: `Voici le programme d'un lutin.\n\n${programme(['mettre n à 0', `répéter jusqu'à ce que n × n > ${N}`, `    ajouter ${pas} à n`, dit])}\n\nQuel nombre le lutin dit-il ?`, answer: String(v),
hint1: `La boucle s'arrête dès que le carré de $n$ dépasse $${N}$. Quelles sont les valeurs prises par $n$ ?`, hint2: `$n$ prend les valeurs $${l.slice(0, 3).join('$, $')}$, … Calcule leurs carrés jusqu'à dépasser $${N}$, puis lis la dernière ligne.`,
solution: `La variable $n$ augmente de $${pas}$ à chaque tour.\n\n• Pour $n = ${prec}$ : $${prec}^2 = ${prec * prec}$ ne dépasse pas $${N}$, la boucle continue.\n• Pour $n = ${s}$ : $${s}^2 = ${s * s}$ dépasse $${N}$, la boucle s'arrête.\n\n${fin === 0 ? `Le lutin dit $${s}$.` : fin === 1 ? `Le lutin dit $${s} - ${pas} = ${prec}$.` : `Le lutin dit $${s} \\times ${s} = ${s * s}$.`}`,
fautes: (fin === 0 ? [{ a: String(prec), m: `Le carré de ce nombre ne dépasse pas $${N}$ : la boucle fait encore un tour.` }, { a: String(s * s), m: 'C\'est le carré de $n$. Relis ce que dit la dernière ligne.' }]
: fin === 1 ? [{ a: String(s), m: 'C\'est bien la valeur de $n$ à la fin de la boucle. Relis la dernière ligne du programme.' }, { a: String(prec - pas), m: `As-tu arrêté la boucle un tour trop tôt ? Le carré de $n$ doit dépasser $${N}$.` }]
: [{ a: String(s), m: 'C\'est bien la valeur de $n$ à la fin de la boucle. Relis la dernière ligne du programme.' }, { a: String(prec * prec), m: `Ce carré ne dépasse pas $${N}$ : la boucle fait encore un tour.` }])
.concat(pas > 1 ? [{ a: fin === 2 ? [bas(N) + 1].filter((x) => x % pas).map((x) => String(x * x)) : [bas(N) + 1, bas(N)].filter((x) => x % pas).map(String), m: `Regarde de combien $n$ augmente à chaque tour : il ne prend pas toutes les valeurs entières.` }] : [])
.concat([{ a: String(N), m: 'Ce nombre sert seulement à arrêter la boucle. Suis les valeurs de $n$, tour par tour.' }])
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4N4"] = "1b84b3";
