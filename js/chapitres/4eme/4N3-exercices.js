// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/4N2.js, js/familles/4N1.js, js/familles/4N3.js, js/familles/4N4.js, js/familles/4N5.js, js/familles/4G1.js, js/familles/4G2.js, js/familles/4G3.js, js/familles/4G4.js, js/familles/4D1.js, js/familles/4D2.js, js/familles/4P1.js, js/familles/4P2.js, js/familles/4A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4N3(tier = 1, mastery = 0) {
return this._h4_run('4N3', tier, mastery);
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
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4N3() {
const a = rnd(2, 5), b = rnd(3, 6), sorte = pick([1, 1, 2, 3]), k = rnd(2, a + b - 2), c = sorte === 3 ? -k : k, n = a + b - c, m = c < 0 ? `(${c})` : c;
const p = (x) => `10^{${x}}`, haut = `${p(a)} \\times ${p(b)}`, faux = [0, a * b - c, a + b + c, a + b + c][sorte];
return {
type: 'relations', sujet: 'produit de puissances', intro: `${nom()} écrit $A = ${fr(haut, p(c))}$ sous la forme d'une puissance de $10$.`, fausse: sorte === 1 ? 2 : 3, v: { A: 10 ** n },
lignes: [`$A = ${fr(haut, p(c))}$`, `$A = ${fr(p(sorte === 1 ? a * b : a + b), p(c))}$`, `$A = ${p(faux)}$`],
pourquoi: sorte === 1
? `$${haut}$ est un produit de $${a} + ${b}$ facteurs égaux à $10$ : les exposants s'**ajoutent**.`
: `Dans un quotient de puissances de $10$, on **soustrait** l'exposant du bas : $${a + b} - ${m} = ${n}$.`,
correction: `$A = ${fr(p(a + b), p(c))} = ${p(n)}$.`,
demande: 'On écrit $A = 10^n$. Combien vaut $n$ ?', reponse: n, cible: `${a}+${b}-${m}`,
indice: 'Occupe-toi d\'abord du numérateur, puis du quotient.', indice2: 'Pour un produit, les exposants s\'ajoutent. Pour un quotient, on soustrait celui du bas.'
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
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const fleche = G.atelierFigures.fleche;
const point = G.atelierFigures.point;
const S = String;
const SCI = '\n\n*Saisir par exemple `4,2*10^5`.*';
const dec = (D, e) => {
if (e >= 0) return S(D) + '0'.repeat(e);
const t = S(D).padStart(1 - e, '0'), i = t.length + e, f = t.slice(i).replace(/0+$/, '');
return t.slice(0, i) + (f ? ',' + f : '');
};
const tex = (D, e) => { const [a, b] = dec(D, e).split(','); return a.replace(/\B(?=(\d{3})+$)/g, '\\,') + (b ? `{,}${b}` : ''); };
const pw = (e, z = 10) => (e === 1 ? S(z) : `${z}^{${e}}`);
const sci = (m, e) => `${nb(m)} \\times ${pw(e)}`;
const uniq = (l, juste) => { const v = (x) => S(x).replace('.', ','), vus = [v(juste)]; return l.map((f) => { const a = [].concat(f.a).filter((x) => !vus.includes(v(x))); vus.push(...a.map(v)); return { a, m: f.m }; }).filter((f) => f.a.length); };
const net = (x) => Number(x.toPrecision(10));
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const haut = (n) => '10' + S(n).replace(/./g, (c) => SUP[c]);
const LETTRES = { 3: 'mille', 6: 'million', 9: 'milliard', '-1': 'dixième', '-2': 'centième', '-3': 'millième', '-6': 'millionième', '-9': 'milliardième' };
const expos = (t) => [...t.matchAll(/\^\{?(-?\d+)\}?/g)].map((m) => +m[1]);
const TAILLES = [[-10, 'un atome'], [-8, 'la membrane d\'une cellule'], [-7, 'un virus'], [-6, 'une bactérie'], [-5, 'un globule rouge'], [-4, 'l\'épaisseur d\'un cheveu'], [-3, 'une tête d\'épingle'], [-2, 'la largeur d\'un doigt'], [0, 'un grand pas'], [1, 'un autobus'], [2, 'un terrain de football'], [4, 'l\'altitude de l\'Everest'], [7, 'le diamètre de la Terre'], [9, 'le diamètre du Soleil'], [11, 'la distance Terre-Soleil']];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_4N3(q, o) {
if (q.fautes && /^Nombre de zéros|^Reconnaître une écriture|^Préfixes : retrouver|^Écriture décimale d'une|^Puissance d'un nombre négatif|^Regrouper des|retrouver un exposant/.test(q.title)) return [];
const s = q.statement, E = expos(s), [a, b, c] = E, rep = Number(S(q.answer).replace(',', '.')), N = o.nombres(s);
const SIGNE = 'La taille de l\'exposant est bonne, mais pas son signe. Un nombre plus petit que $1$ a un exposant négatif, un nombre plus grand que $10$ a un exposant positif.';
const COEF = 'Le nombre placé devant a-t-il un seul chiffre avant la virgule ?';
const suite = (l) => l.filter(({ a: x }) => x !== null && !Number.isNaN(x));
const liste = () => { switch (q.title) {
case 'Puissance d\'un nombre entier': {
const [x, n] = N;
return [{ a: S(x * n), m: `Tu as multiplié $${x}$ par $${n}$. L'exposant compte les facteurs : on multiplie $${x}$ par lui-même.` },
{ a: S(n ** x), m: 'Tu as échangé le nombre et l\'exposant. C\'est le grand nombre du bas qui est multiplié par lui-même.' },
{ a: S(x ** (n + 1)), m: 'Compte les facteurs : tu en as écrit un de trop pour cet exposant.' }].concat(n > 2 ? [{ a: S(x ** (n - 1)), m: 'Compte les facteurs : il en manque un pour cet exposant.' }] : []);
}
case 'Puissance d\'un nombre négatif': {
const [x, n] = N;
return [{ a: S(-rep), m: 'Le calcul est bon, mais pas le signe. Compte les facteurs négatifs : leur nombre est-il pair ou impair ?' },
{ a: [S(x * n), S(-x * n)], m: `Tu as multiplié par $${n}$. L'exposant compte les facteurs : on multiplie le nombre par lui-même.` }];
}
case 'Exposant 0 ou 1': {
const n = a, x = N[N.length - 2], k = N.length > 2 ? N[0] : 1;
return n === 0
? [{ a: '0', m: 'Un exposant $0$ ne donne pas $0$. Continue la suite des puissances en divisant chaque fois par le nombre : que trouve-t-on juste après l\'exposant $1$ ?' },
{ a: S(k * x), m: 'C\'est le résultat avec l\'exposant $1$. Pour passer à l\'exposant $0$, on divise encore une fois par le nombre.' }]
: [{ a: S(k), m: 'C\'est le résultat avec l\'exposant $0$. Avec l\'exposant $1$, il y a un facteur : le nombre lui-même.' },
{ a: S(k * x * x), m: 'L\'exposant $1$ veut dire un seul facteur : on ne multiplie pas le nombre par lui-même.' }];
}
case 'Écriture décimale d\'une puissance de 10':
return a < 0
? [{ a: [S(-(10 ** -a)), o.decimal(-(10 ** a), 9)], m: 'Un exposant négatif ne donne pas un nombre négatif : il annonce un inverse. Le résultat est un petit nombre positif.' },
{ a: S(10 ** -a), m: 'Tu as oublié le signe de l\'exposant. Il annonce un inverse : on divise $1$ par ce nombre.' },
{ a: S(10 * a), m: `Tu as multiplié $10$ par $${a}$. Une puissance n'est pas un produit par l'exposant.` },
{ a: [o.decimal(10 ** (a + 1), 9), o.decimal(10 ** (a - 1), 9)], m: 'Le chiffre $1$ n\'est pas au bon rang. L\'exposant donne son rang après la virgule.' }]
: [{ a: S(10 * a), m: `Tu as multiplié $10$ par $${a}$. Ici, $10$ est multiplié par lui-même.` },
{ a: [S(10 ** (a + 1)), S(10 ** (a - 1))], m: 'Compte les zéros écrits après le $1$ : leur nombre est égal à l\'exposant.' }];
case 'Nombre de zéros d\'une puissance de 10':
return [{ a: S(a + 1), m: 'C\'est le nombre de chiffres en tout, avec le $1$. On demande seulement les zéros.' },
{ a: S(10 * a), m: 'Tu as multiplié $10$ par l\'exposant. Écris le nombre en entier, puis compte ses zéros.' }];
case 'Trouver le nombre placé devant la puissance de 10': {
const x = S(rep).replace('.', '');
return [{ a: [x, x + '0'], m: 'Ce nombre a les bons chiffres, mais il dépasse $10$. Il faut un seul chiffre avant la virgule.' },
{ a: o.decimal(rep / 10, 4), m: 'Ce nombre est plus petit que $1$. Il faut un chiffre non nul avant la virgule.' }];
}
case 'Reconnaître une écriture scientifique':
return [{ a: /^0\{,\}/, m: 'Le nombre placé devant est plus petit que $1$ : son chiffre avant la virgule est $0$.' }, { a: /^\d{2,}/, m: 'Le nombre placé devant dépasse $10$ : il doit avoir un seul chiffre avant la virgule.' }];
case 'Produit de puissances d\'un même nombre':
return [{ a: S(E.reduce((x, y) => x * y, 1)), m: 'Tu as multiplié les exposants. Écris tous les facteurs : on les compte, donc les exposants s\'ajoutent.' }];
case 'Produit de puissances de 10':
return [{ a: S(a * b), m: 'Tu as multiplié les exposants. Dans un produit, ils s\'ajoutent.' },
{ a: S(a - b), m: 'Tu as soustrait les exposants : c\'est la règle du quotient. Ici, le signe est $\\times$.' }];
case 'Quotient de puissances de 10':
return [{ a: S(a + b), m: 'Tu as ajouté les exposants : c\'est la règle du produit. Dans un quotient, on soustrait celui du bas.' },
{ a: S(b - a), m: 'La soustraction est à l\'envers : on part de l\'exposant du haut et on enlève celui du bas.' }];
case 'Calcul combiné de puissances de 10': case 'Règles de calcul sur les puissances de 10':
return [{ a: S(a + b), m: 'C\'est l\'exposant du numérateur. Il reste à diviser par la puissance du bas.' },
{ a: S(a * b - c), m: 'En haut, tu as multiplié les exposants. Dans un produit, ils s\'ajoutent.' },
{ a: S(a + b + c), m: 'Tu as ajouté les trois exposants. Celui du bas se soustrait, car on divise.' }];
case 'Puissance d\'une puissance de 10':
return [{ a: S(a + b), m: `Tu as ajouté les exposants. Ici, $10^{${a}}$ est écrit $${b}$ fois comme facteur.` }];
case 'Pour aller plus loin : puissance d\'une puissance':
return [{ a: S(a + b), m: `Tu as ajouté les exposants. La parenthèse est écrite $${b}$ fois comme facteur.` }];
case 'Regrouper des facteurs 2 et 5':
return [{ a: S(2 * a), m: 'Tu as ajouté les exposants, mais les facteurs ne sont pas tous égaux. Forme des paires $2 \\times 5$ et compte les paires.' },
{ a: S(a * a), m: 'Tu as multiplié les exposants. Forme des paires $2 \\times 5$ et compte les paires.' }];
case 'Préfixes : convertir avec une puissance de 10': case 'Préfixes : retrouver la puissance de 10':
return [{ a: S(-rep), m: 'Ce préfixe rend-il l\'unité plus grande ou plus petite ?' },
{ a: [3, 6, 9].map((x) => S(Math.sign(rep) * x)).filter((x) => x !== S(rep)), m: 'C\'est l\'exposant d\'un autre préfixe. Récite-les dans l\'ordre, de trois en trois, à partir de l\'unité.' }];
case 'Corriger l\'erreur : produit de puissances':
return uniq([{ a: S(E[E.length - 1]), m: 'C\'est le résultat du travail proposé, qui contient une erreur. Refais toi-même le calcul, ligne par ligne.' },
{ a: S(a + b), m: 'C\'est l\'exposant du numérateur. Il reste à diviser par la puissance du bas.' },
{ a: S(a * b - c), m: 'En haut, tu as multiplié les exposants. Dans un produit, ils s\'ajoutent.' },
{ a: S(a + b + c), m: 'Tu as ajouté les trois exposants. Celui du bas se soustrait, car on divise.' }], S(q.answer));
case 'Trouver l\'erreur : produit de puissances':
return [{ a: '1', m: 'La ligne 1 recopie l\'énoncé. Compare chaque ligne avec celle qui la précède.' },
{ a: /./, m: 'Compare chaque ligne avec la précédente, en comptant les facteurs $10$ en haut, puis en bas. On cherche la première qui ne va pas.' }];
case 'Calcul combiné avec des puissances de 10': case 'Pour aller plus loin : calcul combiné avec les formules générales': {
const [n, m, p, r = 0] = E;
return suite([{ a: S(n * m * p + r), m: 'Dans la parenthèse, tu as multiplié les exposants. Pour un produit, ils s\'ajoutent.' },
{ a: S(n + m + p + r), m: 'Tu as ajouté l\'exposant extérieur. La parenthèse entière est répétée comme facteur : on multiplie.' },
{ a: S(n + m * p + r), m: 'L\'exposant extérieur porte sur toute la parenthèse, donc sur les deux puissances.' },
{ a: r ? S((n + m) * p) : null, m: 'Il reste à multiplier par la dernière puissance.' }]);
}
case 'Notation scientifique d\'un grand nombre': {
return [{ a: S(-rep), m: SIGNE }, { a: S(rep + 1), m: 'C\'est peut-être le nombre de chiffres. Compte plutôt les rangs dont la virgule se déplace, jusqu\'après le premier chiffre.' }];
}
case 'Notation scientifique d\'un petit nombre décimal':
return [{ a: S(-rep), m: SIGNE }, { a: S(rep + 1), m: 'As-tu compté seulement les zéros après la virgule ? Il faut aussi franchir le premier chiffre non nul.' }];
case 'Écrire un grand nombre en écriture scientifique': case 'Écrire un petit nombre en écriture scientifique': case 'Transformer en écriture scientifique': {
const [m, k] = S(q.answer).split('*10^'), M = m.replace('.', ','), t = /^T/.test(q.title);
return suite([{ a: t ? `${M}*10^${2 * a - Number(k)}` : null, m: 'Le nombre placé devant est bon. Vérifie le sens : quand on le rend plus petit, l\'exposant doit augmenter, et inversement.' },
{ a: t ? `${M}*10^${a}` : null, m: 'Tu as changé le nombre placé devant sans changer l\'exposant : la valeur de $A$ n\'est plus la même.' },
{ a: `${M}*10^${-k}`, m: 'Le nombre placé devant est bon. Vérifie le signe de l\'exposant : le nombre est-il plus grand que $10$ ou plus petit que $1$ ?' },
{ a: [`${M}*10^${+k + 1}`, `${M}*10^${k - 1}`], m: 'Le nombre placé devant est bon. Compte de nouveau les rangs dont la virgule se déplace.' }]);
}
case 'Multiplier un décimal par une puissance de 10': {
const x = N[0], k = a;
return [{ a: o.decimal(net(x * 10 ** -k), 9), m: 'La virgule est partie dans le mauvais sens. Un exposant positif agrandit le nombre, un exposant négatif le rend plus petit.' },
{ a: o.decimal(net(x * 10 * k), 6), m: 'Tu as multiplié par $10$, puis par l\'exposant. L\'exposant dit combien de fois on multiplie ou on divise par $10$.' },
{ a: [o.decimal(net(x * 10 ** (k + 1)), 9), o.decimal(net(x * 10 ** (k - 1)), 9)], m: 'Compte de nouveau les rangs : la virgule n\'est pas à la bonne place.' }];
}
case 'Écriture décimale à partir de la notation scientifique': {
const x = N[0], k = a;
return [{ a: S(x * 10 * k), m: 'Tu as multiplié par $10$, puis par l\'exposant. Calcule d\'abord la puissance de $10$.' },
{ a: S((10 * x) ** k), m: 'L\'exposant porte seulement sur $10$, pas sur le nombre placé devant.' },
{ a: [S(x * 10 ** (k + 1)), S(x * 10 ** (k - 1))], m: 'Compte de nouveau les zéros : c\'est l\'exposant qui en donne le nombre.' }];
}
case 'Défi : Grand quotient de puissances (Notation scientifique)': {
const [p, r, u, v] = E, e = p + r - u * v;
return [{ a: S(e), m: 'C\'est l\'exposant avant la dernière étape. Le nombre placé devant a-t-il un seul chiffre avant la virgule ?' },
{ a: S(p + r - (u + v) + rep - e), m: 'Au dénominateur, la puissance d\'une puissance : les exposants se multiplient, ils ne s\'ajoutent pas.' },
{ a: [S(p + r + u * v), S(p + r + u * v + rep - e)], m: 'Tu as ajouté l\'exposant du dénominateur. On divise : il se soustrait.' }];
}
case 'Défi : produit en écriture scientifique': case 'Défi : puissances de 10 en contexte': {
if (/\*10\^/.test(q.answer)) { const [m0, k] = S(q.answer).split('*10^'), M = m0.replace('.', ','), prod = { a: `${M}*10^${a * b}`, m: 'Le nombre placé devant est bon, mais tu as multiplié les exposants. Dans un produit, ils s\'ajoutent.' }; return +k === a + b ? [prod] : [{ a: [`${M}*10^${a + b}`, `${M}*10^${k - 2}`], m: 'Le nombre placé devant est bon. Vérifie l\'exposant : quand on divise ce nombre par $10$, l\'exposant augmente de $1$.' }, prod]; }
return [{ a: S(a + b), m: `C'est l'exposant avant la dernière étape. ${COEF}` }, { a: S(a * b), m: 'Tu as multiplié les exposants. Dans un produit, ils s\'ajoutent.' }];
}
case 'Défi : retrouver un exposant': {
const [x, v] = N.filter((y) => y !== undefined);
return [{ a: S(-rep), m: 'La taille de l\'exposant est bonne, mais pas son signe. Le nombre donné est-il plus grand ou plus petit que $1$ ?' }]
.concat(x !== 10 ? [{ a: S(v / x), m: `Tu as divisé une seule fois par $${x}$. Continue à diviser par $${x}$ jusqu'à $1$, et compte les divisions.` }] : []);
}
case 'Défi : exposant inconnu dans un produit':
return [{ a: S(a + b), m: 'Tu as ajouté les deux exposants connus. À droite, il y a déjà tous les facteurs : enlève ceux que tu connais.' }, { a: o.decimal(b / a, 2), m: 'Tu as divisé les exposants. Dans un produit, ils s\'ajoutent : pour en retrouver un, on soustrait.' }];
case 'Pour aller plus loin : exposant inconnu dans une puissance de puissance':
return [{ a: S(b - a), m: 'Tu as soustrait les exposants : c\'est la règle d\'un produit. Dans la puissance d\'une puissance, ils se multiplient.' }, { a: S(a * b), m: 'Tu as multiplié les deux exposants connus. Celui de droite est déjà le produit.' }];
default: return [];
} };
return q.options || /^Trouver l'erreur/.test(q.title) ? liste() : uniq(liste(), S(q.answer));
},
familles_4N3() {
return {
1: [
() => {
const [k, n] = pick([[2, 3], [2, 5], [3, 2], [5, 2], [4, 3], [6, 2], [2, 6]]), g = rnd(1, 3), p = prenom();
const X = (i, d) => 165 + (i + 0.5 - k ** d / 2) * 320 / k ** d, H = Math.min(52, 170 / n); let s = '';
for (let d = 1; d <= n; d++) for (let i = 0; i < k ** d; i++) s += L(X(Math.floor(i / k), d - 1), (d - 1) * H, X(i, d), d * H, { w: k ** d > 30 ? 1 : 1.6, c: [C.bleu, C.orange][d % 2] });
s += point([X(0, 0), 0]);
const F = fig(`Schéma en arbre à ${n} étages. Du point de départ partent ${k} traits. Au bout de chaque trait, ${k} nouveaux traits partent, et ainsi de suite.`, s);
const [t, quoi] = [
[`Le premier jour, ${p.nom} envoie un message à $${k}$ personnes. Chaque jour suivant, chaque personne qui vient de le recevoir l'envoie à $${k}$ nouvelles personnes. ${F}Combien de personnes reçoivent le message le jour numéro $${n}$ ?`, 'jour'],
[`Un code secret est formé de $${n}$ symboles, choisis parmi $${k}$ symboles différents. On peut répéter un symbole. Chaque chemin du schéma, de haut en bas, donne un code. ${F}Combien de codes peut-on former ?`, 'symbole du code'],
[`Dans un jeu, on traverse $${n}$ salles. Dans chaque salle, il faut choisir une porte parmi $${k}$. ${F}Combien de parcours différents y a-t-il ?`, 'salle']][g - 1];
return qcm({
title: 'Compter avec une puissance', skill: 'Reconnaître une situation qui se traduit par une puissance', statement: t,
bon: `$${k}^{${n}}$`,
faux: melange([[`$${n}^{${k}}$`, 'Le nombre et l\'exposant sont échangés. Quel nombre est répété comme facteur : celui des choix ou celui des étages ?'],
[`$${k} \\times ${n}$`, `À chaque étage du schéma, tout est multiplié par $${k}$ : on n'ajoute pas $${k}$.`],
[`$${k}^{${n + 1}}$`, `Compte les étages du schéma : il y a un facteur $${k}$ par étage.`],
[`$${k} + ${n}$`, `À chaque étage du schéma, on multiplie par $${k}$ : aucune addition ne convient.`]]),
hint1: 'Par quel nombre multiplie-t-on quand on descend d\'un étage dans le schéma ?', hint2: `Au premier étage, il y a $${k}$ traits. Au deuxième, il y en a $${k} \\times ${k}$.`,
solution: `Chaque ${quoi} multiplie le nombre de chemins par $${k}$. On multiplie donc $${n}$ facteurs égaux à $${k}$ :\n$$${Array(n).fill(k).join(' \\times ')} = ${k}^{${n}}$$\nIl y en a $${k}^{${n}}$, c'est-à-dire $${k ** n}$.`
});
},
() => {
const [e1, e2] = [rnd(2, 7), rnd(2, 7)], pair = 2 * rnd(1, 4), imp = 2 * rnd(1, 4) + 1, [b1, b2, b3, b4] = [rnd(2, 9), rnd(2, 9), rnd(2, 9), rnd(2, 9)];
const P = [
[`$10^{${-e1}}$`, false, `L'exposant est négatif, mais $10^{${-e1}} = \\dfrac{1}{10^{${e1}}}$ est positif.`],
[`$-10^{${e2}}$`, true, `C'est l'opposé de $10^{${e2}}$.`],
[`$(-${b1})^{${pair}}$`, false, `Il y a $${pair}$ facteurs négatifs, un nombre pair.`],
[`$(-${b2})^{${imp}}$`, true, `Il y a $${imp}$ facteurs négatifs, un nombre impair.`],
[`$-${b3}^{${pair + 2}}$`, true, `Sans parenthèses, l'exposant porte sur $${b3}$ seulement : c'est l'opposé de $${b3}^{${pair + 2}}$.`],
[`$${b4} \\times 10^{${-e2}}$`, false, 'C\'est le produit de deux nombres positifs.']];
const neg = pick([true, false]), choix = cherche(() => melange(P).slice(0, 4), (l) => l.some((x) => x[1] === neg) && l.some((x) => x[1] !== neg));
return multi({
titre: 'Positif ou négatif ?', competence: 'Trouver le signe d\'une puissance', sujet: 'Voici quatre nombres.', question: `Quels nombres sont ${neg ? 'négatifs' : 'positifs'} ?`,
propositions: choix.map(([t, v, p]) => ({ t, v: v === neg, p })),
indice: 'Pour chaque nombre, regarde sur quoi porte l\'exposant, puis pense au produit écrit en entier.', indice2: 'Le signe « $-$ » d\'un exposant annonce un inverse. Le signe « $-$ » d\'une parenthèse compte dans chaque facteur.'
});
},
() => {
const [t, v, e, u] = pick([
['La Terre compte environ', 8, 9, 'd\'habitants'], ['La France compte environ', 69, 6, 'd\'habitants'], ['Un cerveau humain contient environ', 86, 9, 'de neurones'],
['La distance de la Terre au Soleil est d\'environ', 150, 6, 'de kilomètres'], ['Le cœur bat environ', 100, 3, 'fois par jour'], ['La lumière parcourt environ', 300, 3, 'kilomètres par seconde'],
['La Lune se trouve à environ', 384, 3, 'kilomètres de la Terre'], ['Un cheveu a une épaisseur d\'environ', 70, -6, 'de mètre'], ['Un globule rouge a un diamètre d\'environ', 7, -6, 'de mètre'],
['Une fourmi mesure environ', 5, -3, 'de mètre'], ['Un grain de riz mesure environ', 6, -3, 'de mètre'], ['Un brin d\'ADN a une largeur d\'environ', 2, -9, 'de mètre'], ['Un virus de la grippe mesure environ', 100, -9, 'de mètre'], ['Notre galaxie compte environ', 200, 9, 'd\'étoiles'],
['L\'Univers a environ', 14, 9, 'd\'années'], ['Les dinosaures ont disparu il y a environ', 66, 6, 'd\'années'], ['La température au centre du Soleil est d\'environ', 15, 6, 'de degrés'], ['Le sommet de l\'Everest est à environ', 9, 3, 'mètres d\'altitude'],
['Un sprinteur réagit au signal du départ en environ', 2, -1, 'de seconde'], ['Un clignement d\'œil dure environ', 3, -1, 'de seconde'], ['Une carte bancaire a une épaisseur d\'environ', 8, -1, 'de millimètre'],
['Une balle de tennis de table a un diamètre de', 4, -2, 'de mètre'], ['À l\'arrivée d\'une course, deux nageurs sont séparés par', 7, -2, 'de seconde'], ['Une souris, sans sa queue, mesure environ', 8, -2, 'de mètre'],
['Une pièce de $1$ euro a un diamètre d\'environ', 23, -3, 'de mètre'], ['Une bactérie mesure environ', 2, -6, 'de mètre'], ['Un acarien mesure environ', 300, -6, 'de mètre'], ['Une feuille d\'or a une épaisseur d\'environ', 100, -9, 'de mètre']]);
const mot = LETTRES[e] + (e === 3 ? '' : 's');
return exo({
title: 'Des mots aux puissances de 10', skill: 'Traduire million, milliard, millième… par une puissance de 10',
statement: `${t} $${v}$ **${mot}** ${u}.\n\nOn écrit ce nombre sous la forme $${v} \\times 10^n$. Combien vaut l'entier $n$ ?`, answer: S(e),
hint1: e > 0 ? 'Écris le mot en chiffres, puis compte les zéros.' : 'Écris ce nombre comme une fraction dont le numérateur est $1$, puis compte les zéros du dénominateur.',
hint2: { 3: 'Mille s\'écrit $1\\,000$.', 6: 'Un million, c\'est mille fois mille : $1\\,000\\,000$.', 9: 'Un milliard, c\'est mille millions : $1\\,000\\,000\\,000$.', '-1': 'Un dixième, c\'est $\\dfrac{1}{10}$.', '-2': 'Un centième, c\'est $\\dfrac{1}{100}$.', '-3': 'Un millième, c\'est $\\dfrac{1}{1\\,000}$.', '-6': 'Un millionième, c\'est $\\dfrac{1}{1\\,000\\,000}$.', '-9': 'Un milliardième, c\'est $\\dfrac{1}{1\\,000\\,000\\,000}$.' }[e],
solution: e > 0 ? `${e === 3 ? 'Mille' : `Un ${LETTRES[e]}`} s'écrit $${tex(1, e)}$, avec $${e}$ zéros : c'est $10^{${e}}$.\n\nCe nombre s'écrit donc $${v} \\times 10^{${e}}$, et $n = ${e}$.`
: `Un ${LETTRES[e]}, c'est :\n$$\\frac{1}{${tex(1, -e)}} = ${e === -1 ? '' : `\\frac{1}{10^{${-e}}} = `}10^{${e}}$$\nCe nombre s'écrit donc $${v} \\times 10^{${e}}$, et $n = ${e}$.`,
fautes: [{ a: S(-e), m: e < 0 ? 'Le mot se termine par « -ième » : écris-le comme une fraction de numérateur $1$, puis pense à un inverse.' : 'Un exposant négatif donne un nombre plus petit que $1$. Ici, le nombre est très grand.' },
{ a: (e < 0 ? [1, 2, 3, 6, 9] : [3, 6, 9]).filter((x) => x !== Math.abs(e)).map((x) => S(Math.sign(e) * x)), m: e > -3 && e < 0 ? 'Tu as confondu deux mots proches. En combien de parts égales partage-t-on l\'unité ?' : 'Tu as confondu deux mots proches. Écris le mot de l\'énoncé en chiffres : mille, million et milliard ont chacun trois zéros de plus que le précédent.' },
...(e < 0 && e > -3 ? [] : [{ a: S(e + Math.sign(e)), m: 'On compte les zéros, et non tous les chiffres.' }])]
});
}
],
2: [
() => {
const [A, B] = cherche(() => [pick(TAILLES), pick(TAILLES)], ([x, y]) => y[0] - x[0] >= 2 && y[0] - x[0] <= 9 && x[0] < 1 && x[0] && y[0]), lo = A[0] - 1, hi = B[0] + 1, U = 25, y = (e) => (hi - e) * U;
let s = fleche([60, y(lo) + 8], [60, -26]) + T(60, -34, 'en mètres', { t: 13, c: C.gris });
for (let e = lo; e <= hi; e++) s += L(54, y(e), 66, y(e)) + ((e - lo) % 2 ? '' : T(46, y(e) + 5, haut(e), { a: 'end', t: 15 }));
const vus = TAILLES.filter(([e]) => e >= lo && e <= hi);
s += vus.map((x) => point([60, y(x[0])], x === A || x === B ? C.orange : C.bleu) + T(78, y(x[0]) + 5, x[1], { a: 'start', c: x === A || x === B ? C.orange : C.bleu })).join('');
const n = B[0] - A[0], maj = (t) => t[0].toUpperCase() + t.slice(1);
return exo({
title: 'Lire une échelle de tailles', skill: 'Comparer deux ordres de grandeur avec des puissances de 10',
statement: `Sur cette échelle, chaque graduation multiplie la longueur par $10$. ${fig(`Axe vertical gradué en mètres : chaque graduation est une puissance de 10, de ${haut(lo)} en bas à ${haut(hi)} en haut. ${vus.map((x) => `${maj(x[1])} : ${haut(x[0])}`).join(' ; ')}.`, s)}Pour passer de « ${A[1]} » à « ${B[1]} », on multiplie la longueur par environ $10^n$. Combien vaut l'entier $n$ ?`, answer: S(n),
hint1: 'Compte les pas d\'une graduation à la suivante entre les deux points, ou lis les deux puissances de $10$.', hint2: `« ${maj(A[1])} » est à la graduation $${pw(A[0])}$ et « ${B[1]} » à la graduation $${pw(B[0])}$.`,
solution: `On lit $${pw(A[0])}$ m et $${pw(B[0])}$ m. On cherche combien de fois la première longueur est contenue dans la seconde :\n$$\\frac{${pw(B[0])}}{${pw(A[0])}} = 10^{${B[0]} - ${A[0] < 0 ? `(${A[0]})` : A[0]}} = 10^{${n}}$$\nDonc $n = ${n}$ : on avance bien de $${n}$ graduations d'un point à l'autre.`,
fautes: uniq([{ a: [S(A[0]), S(B[0])], m: 'C\'est l\'exposant de l\'un des deux points de l\'échelle. On demande par combien on multiplie pour passer de l\'un à l\'autre.' },
{ a: S(-n), m: 'On va du plus petit au plus grand : l\'exposant doit être positif.' }, { a: S(Math.abs(A[0] + B[0])), m: 'Pour comparer, on divise la plus grande longueur par la plus petite : les exposants se soustraient.' },
{ a: [S(n + 1), S(n - 1)], m: 'Compte les intervalles entre les deux points, et non les traits.' }], S(n))
});
},
() => {
const [p, r] = [rnd(2, 5), rnd(1, 3)], m = pick([0, 2, 3, 4].filter((x) => x < p)), [a, b, c] = [rnd(2, 9), rnd(2, 9), rnd(2, 9)];
const D = a * 10 ** (p + r) + b * 10 ** (m + r) + c, termes = melange([[a, p], [b, m], [c, -r]]), ecr = (l) => l.map(([x, e]) => `${x} \\times 10^{${e}}`).join(' + ');
const f = (x) => dec(x, -r);
return exo({
title: 'Nombre décomposé avec des puissances de 10', skill: 'Retrouver l\'écriture décimale d\'une somme de puissances de 10',
statement: `Donner l'écriture décimale de ce nombre :\n$$${ecr(termes)}$$`, answer: f(D),
hint1: 'Calcule chaque terme séparément, puis additionne en alignant les virgules.', hint2: `$${a} \\times 10^{${p}} = ${tex(a, p)}$ et $${c} \\times 10^{${-r}} = ${tex(c, -r)}$.`,
solution: `On calcule chaque produit :\n\n${[[a, p], [b, m], [c, -r]].map(([x, e]) => `• $${x} \\times 10^{${e}} = ${tex(x, e)}$`).join('\n')}\n\nOn additionne : le nombre est $${tex(D, -r)}$.${m === 0 ? ' Attention : $10^0 = 1$, et non $0$.' : ''}`,
fautes: [{ a: S(a * 10 ** p + b * 10 ** m - c * 10 ** r), m: 'Tu as compté un nombre négatif. Un exposant négatif donne un petit nombre positif.' },
{ a: S(a * 10 ** p + b * 10 ** m + c * 10 ** r), m: 'Tu as oublié le signe d\'un exposant : l\'un des termes est plus petit que $1$.' },
{ a: `${a}${b}${c}`, m: 'Tu as écrit les chiffres à la suite. Chaque puissance de $10$ donne le rang de son chiffre : mets des zéros aux rangs vides.' },
{ a: `${a}${b},${c}`, m: 'Tu as écrit les chiffres à la suite. Chaque puissance de $10$ donne le rang de son chiffre : mets des zéros aux rangs vides.' }]
.concat(m === 0 ? [{ a: [f(D - b * 10 ** r)], m: 'As-tu compté $0$ pour l\'un des termes ? Reprends la définition de $10^0$.' }] : [])
});
},
() => {
const m = cherche(() => rnd(101, 989), (x) => x % 10 && x % 100 > 9), court = pick([true, false]), M = court ? Math.floor(m / 10) : m, k = court ? 1 : 2, e = pick([-6, -5, -4, -3, 4, 5, 6, 7, 8]), D = S(M);
const ecran = `${D[0]}.${D.slice(1)}E${e}`, p = prenom();
const F = fig(`Écran de calculatrice qui affiche ${ecran}`, rect(0, 0, 210, 70, { fond: C.gris, f: 0.1 }) + T(196, 45, ecran, { a: 'end', t: 27, g: 700 }));
const m10 = `${D[0]}{,}${D.slice(1)}`;
return exo({
title: 'Lire l\'écran d\'une calculatrice', skill: 'Comprendre un résultat affiché en notation scientifique',
statement: `${p.nom} termine un calcul. Voici l'écran de sa calculatrice. ${F}Quel est ce résultat, en écriture décimale ?`, answer: dec(M, e - k),
hint1: 'La calculatrice utilise la notation scientifique. La lettre E est suivie de l\'exposant de $10$.', hint2: `L'écran veut dire $${m10} \\times 10^{${e}}$.`,
solution: `L'écran affiche la notation scientifique $${m10} \\times 10^{${e}}$.\n\nOn décale la virgule de $${Math.abs(e)}$ rangs vers la ${e > 0 ? 'droite' : 'gauche'} :\n$$${m10} \\times 10^{${e}} = ${tex(M, e - k)}$$`,
fautes: [{ a: dec(M, -e - k), m: 'La virgule est partie dans le mauvais sens. Regarde le signe de l\'exposant affiché après la lettre E.' },
{ a: S(net(M / 10 ** k + e)).replace('.', ','), m: 'La lettre E n\'annonce pas une addition ou une soustraction : elle est suivie d\'un exposant de $10$.' },
{ a: S(net(M / 10 ** k * e)).replace('.', ','), m: 'La lettre E n\'annonce pas une multiplication par le nombre qui suit : ce nombre est un exposant de $10$.' },
{ a: ['-' + dec(M, -Math.abs(e) - k), '-' + dec(M, Math.abs(e) - k)], m: 'Le signe « $-$ » d\'un exposant n\'est pas le signe du nombre : le résultat est positif.' },
{ a: [dec(M, e - k + 1), dec(M, e - k - 1)], m: 'Compte de nouveau les rangs dont la virgule se déplace, à partir de sa place sur l\'écran.' }].filter((f) => e < 0 || !Array.isArray(f.a) || f.a[0][0] !== '-')
});
},
() => {
const [a, b] = cherche(() => [rnd(2, 6), rnd(2, 5)], ([x, y]) => x !== y && x > y), z = pick([3, 5, 7]), n = rnd(3, 6);
const P = [
[`$10^{${a}} \\times 10^{${b}} = 10^{${a + b}}$`, true, `Il y a $${a} + ${b}$ facteurs $10$.`],
[`$10^{${b}} \\times 10^{${a}} = 10^{${a * b}}$`, false, `Il y a $${b} + ${a}$ facteurs $10$ : c'est $10^{${a + b}}$.`],
[`$10^{${a}} + 10^{${b}} = 10^{${a + b}}$`, false, `C'est une somme : elle vaut $${tex(10 ** a + 10 ** b, 0)}$.`],
[`$${z}^{${a}} \\times ${z}^{${b}} = ${z}^{${a + b}}$`, true, `Il y a $${a} + ${b}$ facteurs $${z}$.`],
[`$${z}^{${b}} \\times ${z}^{${a}} = ${z * z}^{${a + b}}$`, false, `Les facteurs sont égaux à $${z}$, et non à $${z * z}$ : on les compte, on ne les multiplie pas entre eux.`],
[`$2^{${n}} \\times 5^{${n}} = 10^{${n}}$`, true, `On forme $${n}$ paires $2 \\times 5$.`],
[`$\\dfrac{10^{${a + b}}}{10^{${b}}} = 10^{${a}}$`, true, `On simplifie $${b}$ facteurs $10$ : il en reste $${a}$.`],
[`$2^{${n}} + 2^{${n}} = 2^{${2 * n}}$`, false, `C'est deux fois $2^{${n}}$, donc $2 \\times 2^{${n}} = 2^{${n + 1}}$.`],
[`$${z}^{${n}} \\times ${z} = ${z}^{${n + 1}}$`, true, `Le nombre $${z}$ seul compte pour un facteur.`],
[`$(10^{${a}})^{${b}} = 10^{${a + b}}$`, false, `Il y a $${b}$ fois $${a}$ facteurs $10$ : c'est $10^{${a * b}}$.`]];
const choix = cherche(() => melange(P).slice(0, 4), (l) => { const v = l.filter((x) => x[1]).length; return v >= 1 && v <= 3; });
return multi({
titre: 'Des égalités à juger', competence: 'Vérifier une égalité entre des puissances', sujet: 'On a écrit quatre égalités.', question: 'Quelles égalités sont vraies ?',
propositions: choix.map(([t, v, p]) => ({ t, v, p })),
indice: 'Repère d\'abord les opérations : est-ce un produit, un quotient ou une somme ?', indice2: 'Pour un produit, compte les facteurs. Pour une somme, calcule chaque puissance.'
});
}
],
3: [
() => {
const [sujet, unite, L0] = pick([
['Voici la masse de quelques planètes.', 'Masse (en kg)', [['Mercure', 3.3, 23], ['Mars', 6.4, 23], ['Vénus', 4.9, 24], ['Terre', 6, 24], ['Uranus', 8.7, 25], ['Saturne', 5.7, 26], ['Jupiter', 1.9, 27]]],
['Voici la distance de quelques planètes au Soleil.', 'Distance (en km)', [['Mercure', 5.8, 7], ['Vénus', 1.1, 8], ['Mars', 2.3, 8], ['Jupiter', 7.8, 8], ['Saturne', 1.4, 9], ['Neptune', 4.5, 9]]],
['Voici la taille de quelques objets très petits.', 'Taille (en m)', [['atome', 1.5, -10], ['virus', 1.2, -7], ['bactérie', 2.5, -6], ['globule rouge', 7, -6], ['grain de pollen', 3, -5], ['grain de sable', 2, -4], ['acarien', 3.5, -4], ['puce', 2.4, -3], ['fourmi', 5, -3]]],
['Voici la population de quelques pays.', 'Nombre d\'habitants', [['Islande', 3.9, 5], ['Luxembourg', 6.8, 5], ['Belgique', 1.2, 7], ['France', 6.9, 7], ['Brésil', 2.1, 8], ['Inde', 1.4, 9]]]]);
const V = ([, m, e]) => m * 10 ** e;
const l = cherche(() => { const i = rnd(0, L0.length - 3), j = rnd(i + 1, L0.length - 2), k = rnd(j + 1, L0.length - 1); return [L0[i], L0[j], L0[k]]; }, ([x, y, z]) => (x[2] === y[2] || y[2] === z[2]) && !(x[1] < y[1] && y[1] < z[1]));
const piege = rnd(0, 2), aff = l.map(([n, m, e], i) => (i === piege ? [n, net(m * 10), e - 1] : [n, m, e])), vus = melange(aff), signe = (t) => t.map((x) => x[0]).join(' ; ');
const bon = signe(l), inv = signe([...l].reverse()), coef = signe([...aff].sort((x, y) => x[1] - y[1])), M = 'Écris d\'abord les trois nombres en notation scientifique. Compare ensuite les exposants, puis les nombres placés devant si les exposants sont égaux.';
const autres = [[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1]].map((p) => signe(p.map((i) => l[i]))).filter((t) => t !== coef);
return qcm({
title: 'Ranger des grandeurs réelles', skill: 'Comparer des nombres écrits avec des puissances de 10',
statement: `${sujet}${tableau([['', unite], ...vus.map(([n, m, e]) => [n, `$${sci(m, e)}$`])])}Quel est le rangement dans l'ordre **croissant** ?`,
bon, faux: [[inv, 'C\'est l\'ordre décroissant. Croissant veut dire du plus petit au plus grand.'], ...(coef !== inv && coef !== bon ? [[coef, 'Tu as rangé les nombres placés devant, sans tenir compte des puissances de $10$. C\'est l\'exposant qui compte d\'abord.']] : []), ...melange(autres).map((t) => [t, M])],
hint1: 'Les trois nombres sont-ils tous en notation scientifique ?', hint2: `$${sci(aff[piege][1], aff[piege][2])} = ${sci(l[piege][1], l[piege][2])}$. Compare maintenant les exposants.`,
solution: `Le nombre $${sci(aff[piege][1], aff[piege][2])}$ n'est pas en notation scientifique : on l'écrit $${sci(l[piege][1], l[piege][2])}$. On compare ensuite les exposants, puis les nombres placés devant :\n$$\\begin{aligned} & ${sci(l[0][1], l[0][2])} \\\\ < {} & ${sci(l[1][1], l[1][2])} \\\\ < {} & ${sci(l[2][1], l[2][2])} \\end{aligned}$$\nDans l'ordre croissant : ${bon}.`
});
},
() => {
const div = pick([true, false]), [x, y] = cherche(() => [rnd(12, 97), rnd(12, 97)], ([u, v]) => u % 10 && v % 10 && [u, v].every((w) => w % 10 <= 3 || w % 10 >= 8) && u * v % 10 && (u * v < 900 || u * v > 1050)), [p, r] = [rnd(3, 5), rnd(-5, -3)], pr = x * y;
const [A, B, R] = div ? [[pr, p - 2], [y, r], [x, p - 2 - r]] : [[x, p], [y, r], [pr, p + r]];
const calc = `${tex(...A)} ${div ? '\\div' : '\\times'} ${tex(...B)}`, R0 = tex(...R);
const app = ([D, e]) => { const n = S(D).length - 1, m = Math.round(D / 10 ** n); return m === 10 ? [1, e + n + 1] : [m, e + n]; }, a1 = app(A), b1 = app(B), q0 = div ? a1[0] / b1[0] : a1[0] * b1[0], e0 = div ? a1[1] - b1[1] : a1[1] + b1[1];
const PETIT = 'Ce nombre est trop petit. Remplace chaque nombre par une valeur proche, avec un seul chiffre non nul, puis calcule avec les puissances de $10$.', GRAND = PETIT.replace('petit', 'grand');
return qcm({
title: 'Estimer pour choisir le bon résultat', skill: 'Contrôler un résultat avec un ordre de grandeur',
statement: `Sans calculatrice, trouver le résultat de :\n$$${calc}$$`, bon: `$${R0}$`,
faux: melange([[-3, PETIT], [-2, PETIT], [-1, PETIT], [1, GRAND], [2, GRAND], [3, GRAND]]).map(([k, m]) => [`$${tex(R[0], R[1] + k)}$`, m]),
hint1: 'Les quatre résultats ont les mêmes chiffres. Seule la place de la virgule change : un ordre de grandeur va aider.', hint2: `$${tex(...A)} \\approx ${sci(...a1)}$ et $${tex(...B)} \\approx ${sci(...b1)}$.`,
solution: `On remplace chaque nombre par une valeur proche :\n$$\\begin{aligned} ${tex(...A)} &\\approx ${sci(...a1)} \\\\ ${tex(...B)} &\\approx ${sci(...b1)} \\end{aligned}$$\nLe résultat est donc proche de $${nb(Math.round(q0 * 10) / 10)} \\times ${pw(e0)}$, soit $${tex(Math.round(q0 * 10), e0 - 1)}$.\n\nParmi les quatre nombres, seul $${R0}$ convient.`
});
},
() => {
const [t, v, e, u, f, w, nomU, nomW] = pick([
['Un disque dur a une capacité de', pick([2, 4, 8]), 12, 'To', 6, 'Mo', 'téra', 'méga'], ['Un disque dur a une capacité de', pick([1, 2, 4]), 12, 'To', 3, 'ko', 'téra', 'kilo'],
['Une photo occupe', rnd(3, 9), 6, 'Mo', 3, 'ko', 'méga', 'kilo'], ['Une clé USB a une capacité de', pick([32, 64, 128]), 9, 'Go', 3, 'ko', 'giga', 'kilo'],
['Un barrage a une puissance de', rnd(2, 6), 9, 'GW', 3, 'kW', 'giga', 'kilo'], ['Une éolienne a une puissance de', rnd(2, 8), 6, 'MW', 3, 'kW', 'méga', 'kilo'],
['Un virus mesure', 10 * rnd(5, 20), -9, 'nm', -3, 'mm', 'nano', 'milli'], ['Un transistor mesure', rnd(5, 20), -9, 'nm', -6, 'µm', 'nano', 'micro'], ['Un cheveu a une épaisseur de', 10 * rnd(5, 9), -6, 'µm', -3, 'mm', 'micro', 'milli'],
['Une fourmi mesure', rnd(3, 9), -3, 'mm', -6, 'µm', 'milli', 'micro'], ['Un comprimé contient', 100 * rnd(2, 5), -3, 'mg', 3, 'kg', 'milli', 'kilo'],
['Une étape du Tour de France mesure', rnd(120, 210), 3, 'km', -3, 'mm', 'kilo', 'milli'], ['Une bactérie mesure', rnd(2, 6), -6, 'µm', -9, 'nm', 'micro', 'nano']]), n = e - f, D = n > 0;
const g = (k) => (k < 0 ? `(${k})` : k);
return exo({
title: 'D\'un préfixe à un autre', skill: 'Changer d\'unité avec des puissances de 10',
statement: `${t} $${v}$ ${u}. On veut écrire cette valeur sous la forme $${v} \\times 10^n$ ${w}.\n\nCombien vaut l'entier $n$ ?`, answer: S(n),
hint1: `Quelle est la plus grande unité : ${u} ou ${w} ? Faudra-t-il un nombre plus grand ou plus petit ?`, hint2: `Le préfixe ${nomU} vaut $10^{${e}}$ et le préfixe ${nomW} vaut $10^{${f}}$.`,
solution: `Le préfixe ${nomU} vaut $10^{${e}}$ et le préfixe ${nomW} vaut $10^{${f}}$. On cherche combien de ${w} contient $1$ ${u} :\n$$\\frac{10^{${e}}}{10^{${f}}} = 10^{${e} - ${g(f)}} = 10^{${n}}$$\nDonc $${v}$ ${u} $= ${v} \\times 10^{${n}}$ ${w}, et $n = ${n}$.`,
fautes: uniq([{ a: S(-n), m: `L'exposant n'a pas le bon signe. ${D ? `L'unité ${w} est plus petite que l'unité ${u} : il en faut beaucoup plus.` : `L'unité ${w} est plus grande que l'unité ${u} : le nombre doit devenir plus petit.`}` },
{ a: S(e + f), m: 'Tu as ajouté les exposants des deux préfixes. On cherche combien de fois une unité est contenue dans l\'autre : c\'est un quotient.' },
{ a: S(e), m: `C'est l'exposant du préfixe ${nomU}, pour passer à l'unité sans préfixe. Il reste à passer à l'unité ${w}.` }, { a: S(f), m: `C'est l'exposant du préfixe ${nomW}. Il faut comparer les deux préfixes.` }], S(n))
});
},
() => {
const [x, a, b, m] = cherche(() => { const x0 = pick([2, 3, 4, 5, 6, 7, 8, 9, 25, 36, 48]); return [x0, rnd(2, 12), rnd(2, 12), rnd(0, 1)]; }, ([v, i, j, o]) => { if (i === j || i - j === 1 || Math.abs(i - j) > 5) return false; let y = v; const f = () => { for (let k = 0; k < i; k++) y *= 10; }, h = () => { for (let k = 0; k < j; k++) y /= 10; }; if (o) { h(); f(); } else { f(); h(); } return y === Number(`${v}e${i - j}`); });
const M = [`répéter ${a} fois`, '    mettre x à x * 10'], DV = [`répéter ${b} fois`, '    mettre x à x / 10'], e = a - b;
return exo({
title: 'Deux boucles et des puissances de 10', skill: 'Prévoir l\'effet d\'un programme avec des puissances de 10',
statement: `Voici un programme écrit avec Scratch.${programme([`mettre x à ${x}`, ...(m ? [...DV, ...M] : [...M, ...DV]), 'dire x'], 'scratch')}Quel nombre le lutin dit-il ? Donner son écriture décimale.`, answer: dec(x, e),
hint1: 'Remplace chaque boucle par une multiplication par une puissance de $10$.', hint2: `La boucle qui multiplie revient à multiplier par $10^{${a}}$, l'autre à multiplier par $10^{${-b}}$.`,
solution: `Une boucle multiplie $${a}$ fois par $10$ : c'est multiplier par $10^{${a}}$. L'autre divise $${b}$ fois par $10$ : c'est multiplier par $10^{${-b}}$.\n$$10^{${a}} \\times 10^{${-b}} = 10^{${a} + (${-b})} = 10^{${e}}$$\nLe lutin dit donc $${x} \\times 10^{${e}} = ${tex(x, e)}$.`,
fautes: uniq([{ a: dec(x, -e), m: 'Compare les deux boucles : laquelle est répétée le plus souvent, celle qui multiplie ou celle qui divise ?' }, { a: S(x), m: 'C\'est le nombre de départ. Les deux boucles se compensent-elles vraiment ?' },
{ a: dec(x, a + b), m: 'Tu as multiplié dans les deux boucles. L\'une d\'elles divise par $10$.' }, { a: [dec(x, e + 1), dec(x, e - 1)], m: 'Compte de nouveau : combien de multiplications par $10$, et combien de divisions ?' }], dec(x, e))
});
}
],
4: [
() => {
const [t, k, N, q, quoi] = pick([
() => { const N0 = 10 * rnd(35, 120), k0 = pick([2, 3]); return [`À $8$ h, une seule personne d'un collège connaît une rumeur. Chaque minute, chaque personne qui la connaît la raconte à ${k0 === 2 ? 'une nouvelle personne' : 'deux nouvelles personnes'}. Le nombre de personnes au courant est donc multiplié par $${k0}$ chaque minute.`, k0, N0, `Au bout de combien de minutes, au minimum, plus de $${nb(N0)}$ personnes sont-elles au courant ?`, 'minutes']; },
() => { const N0 = 50 * rnd(3, 40); return [`Des nénuphars couvrent $1$ m² d'un étang. Chaque semaine, la surface couverte double.`, 2, N0, `Au bout de combien de semaines, au minimum, couvrent-ils plus de $${nb(N0)}$ m² ?`, 'semaines']; },
() => { const N0 = 1000 * rnd(3, 90); return [`Dans un jeu, on commence avec $1$ point. À chaque bonne réponse, le nombre de points est multiplié par $3$.`, 3, N0, `Combien de bonnes réponses faut-il, au minimum, pour dépasser $${nb(N0)}$ points ?`, 'bonnes réponses']; },
() => { const [h, n0] = pick([['d\'une table de $75$ cm', 7500], ['d\'une porte de $2$ m', 20000], ['d\'une girafe de $5$ m', 50000], ['d\'une maison de $8$ m', 80000], ['de la tour Eiffel, $330$ m', 3300000]]); return [`Une feuille de papier a une épaisseur de $0{,}1$ mm. Chaque pliage en deux double l'épaisseur. On imagine qu'on peut la plier autant qu'on veut.`, 2, n0, `Combien de pliages faut-il, au minimum, pour que l'épaisseur dépasse la hauteur ${h} ?`, 'pliages']; }])();
let n = 0; while (k ** n <= N) n++;
const papier = /papier/.test(t);
return exo({
title: 'Combien d\'étapes pour dépasser un nombre ?', skill: 'Résoudre un problème avec les puissances successives d\'un nombre',
statement: `${t}\n\n${q}\n\n*La calculatrice est permise.*`, answer: S(n),
hint1: `Après $n$ étapes, on a multiplié $n$ fois par $${k}$ : par quel nombre a-t-on multiplié en tout ?`, hint2: papier ? `Écris la hauteur en millimètres et divise-la par $0{,}1$ : on cherche la première puissance de $2$ qui dépasse $${nb(N)}$.` : `On cherche la première puissance de $${k}$ qui dépasse $${nb(N)}$. Essaie plusieurs exposants.`,
solution: `Après $n$ étapes, on a multiplié $n$ fois par $${k}$, donc par $${k}^n$.\n\n${papier ? `La hauteur vaut $${nb(N / 10)}$ mm, c'est-à-dire $${nb(N)}$ fois l'épaisseur de la feuille. ` : ''}On cherche le plus petit entier $n$ tel que $${k}^n$ dépasse $${nb(N)}$.\n$$\\begin{aligned} ${k}^{${n - 1}} &= ${nb(k ** (n - 1))} \\\\ ${k}^{${n}} &= ${nb(k ** n)} \\end{aligned}$$\nLa première valeur ne suffit pas, la seconde convient : il faut $${n}$ ${quoi}.`,
fautes: [{ a: [S(n - 1), S(n + 1)], m: `Vérifie : calcule $${k}$ puissance ta réponse. Le nombre est-il dépassé ? L'était-il déjà à l'étape d'avant ?` },
{ a: [nb(N / k).replace('\\,', '').replace('{,}', ','), S(Math.ceil(N / k)), S(Math.floor(N / k) + 1)], m: `Tu as divisé par $${k}$. La quantité n'augmente pas toujours du même nombre : elle est multipliée par $${k}$ à chaque étape.` }]
.concat(papier ? [{ a: (() => { const l = []; for (const M of [N / 10, N / 100, N / 1000]) { let i = 0; while (2 ** i <= M) i++; if (i > 0 && Math.abs(i - n) > 1) l.push(S(i)); } return [...new Set(l)]; })(), m: 'Vérifie les unités : la feuille mesure $0{,}1$ mm. Écris aussi la hauteur en millimètres.' }] : [])
});
},
() => {
const d = rnd(1, 4), m = rnd(11, 20), cinq = pick([true, false]), z = cinq ? 5 : 2, R = z ** d, l = S(R).length, [a, b] = cinq ? [m, m + d] : [m + d, m];
return exo({
title: 'Combien de chiffres a ce nombre ?', skill: 'Regrouper des facteurs pour faire apparaître une puissance de 10',
statement: `On écrit en entier le résultat de ce produit, trop grand pour l'écran de la calculatrice :\n$$2^{${a}} \\times 5^{${b}}$$\nCombien de chiffres ce nombre a-t-il ?`, answer: S(m + l),
hint1: 'Que vaut $2 \\times 5$ ? Forme le plus de paires possible.', hint2: `On peut former $${m}$ paires $2 \\times 5$. Il reste $${d}$ ${d > 1 ? 'facteurs' : 'facteur'} $${z}$.`,
solution: `On forme $${m}$ paires $2 \\times 5$, chacune égale à $10$. Il reste $${d}$ ${d > 1 ? 'facteurs' : 'facteur'} $${z}$ :\n$$2^{${a}} \\times 5^{${b}} = ${d > 1 ? `${z}^{${d}}` : z} \\times 10^{${m}}${d > 1 ? ` = ${R} \\times 10^{${m}}` : ''}$$\nCe nombre s'écrit avec ${l === 1 ? `le chiffre $${R}$` : `les $${l}$ chiffres de $${R}$`}, suivi${l === 1 ? '' : 's'} de $${m}$ zéros. Il a donc $${l} + ${m} = ${m + l}$ chiffres.`,
fautes: uniq([{ a: S(m), m: 'C\'est le nombre de zéros à la fin du résultat. Il y a encore quelque chose devant ces zéros.' }, { a: S(a + b), m: 'C\'est le nombre de facteurs du produit. Forme des paires $2 \\times 5$ : chacune ajoute un zéro à la fin du résultat.' },
{ a: S(m + d), m: 'As-tu formé trop de paires ? Il faut un $2$ et un $5$ dans chacune : les facteurs restants se multiplient à part.' }, { a: S(m + l + 1), m: 'Vérifie les facteurs qui restent une fois les paires formées : calcule leur produit et compte ses chiffres.' }], S(m + l))
});
},
() => {
const [A, F] = cherche(() => [pick([2, 4, 5, 8, 2.5, 1.5]), pick([1.2, 1.4, 1.5, 1.6, 2, 2.5, 3, 3.5, 4, 6, 7, 8])], ([x, y]) => x !== y && Math.abs(x * y * 10 - Math.round(x * y * 10)) < 1e-9 && x * y !== 10), [p, k] = cherche(() => [rnd(-9, 9), rnd(-9, 9)], ([x, y]) => Math.abs(x) > 1 && Math.abs(y) > 1 && x !== y && Math.abs(x + y) > 1 && 2 * x + y >= -7);
const P = net(A * F), big = P > 10, c = big ? net(P / 10) : P, e = p + k + (big ? 1 : 0), rep = (m, x) => `${S(m).replace('.', ',')}*10^${x}`, q0 = net(c / A);
return exo({
title: 'Facteur manquant en écriture scientifique', skill: 'Retrouver un facteur avec des puissances de 10',
statement: `Le nombre $N$ vérifie l'égalité :\n$$(${sci(A, p)}) \\times N = ${sci(c, e)}$$\nDonner l'écriture scientifique de $N$.${SCI}`, answer: rep(F, k),
hint1: 'Quelle opération permet de retrouver un facteur quand on connaît le produit et l\'autre facteur ?', hint2: `Calcule séparément $${nb(c)} \\div ${nb(A)}$ et $\\dfrac{10^{${e}}}{10^{${p}}}$.`,
solution: `On divise le produit par le facteur connu :\n$$N = \\frac{${sci(c, e)}}{${sci(A, p)}} = \\frac{${nb(c)}}{${nb(A)}} \\times 10^{${e} - ${p < 0 ? `(${p})` : p}}$$\n$$N = ${nb(q0)} \\times 10^{${e - p}}$$\n${big ? `Or $${nb(q0)}$ est plus petit que $1$, et $${nb(q0)} = ${nb(F)} \\times 10^{-1}$. Donc $N = ${sci(F, k)}$.` : `C'est une écriture scientifique, car $1 \\leqslant ${nb(F)} < 10$.`}`,
fautes: uniq([...(big ? [{ a: rep(F, k + 1), m: 'Le nombre placé devant est bon. Quand on le multiplie par $10$ pour dépasser $1$, l\'exposant doit diminuer de $1$.' }] : []),
{ a: [rep(F, e + p), rep(F, e + p - 1)], m: 'Le nombre placé devant est bon, mais tu as ajouté les exposants. On divise : on soustrait l\'exposant du facteur connu.' },
{ a: rep(F, -k), m: 'La taille de l\'exposant est bonne, mais pas son signe. Vérifie en multipliant ta réponse par le facteur connu.' },
{ a: (() => { const z = net(A * c); return z >= 10 ? rep(net(z / 10), e + p + 1) : rep(z, e + p); })(), m: 'Tu as multiplié les deux nombres de l\'énoncé. Pour retrouver un facteur, on divise le produit par l\'autre facteur.' }], rep(F, k))
});
},
() => {
const J = pick([true, false, false]);
const P = [
['$10^6$ secondes durent environ', ['$12$ jours', '$12$ mois', '$12$ heures'], 'Un jour dure $24 \\times 3\\,600 = 86\\,400$ secondes, et $10^6 \\div 86\\,400 \\approx 12$ jours.'],
['$10^9$ secondes durent environ', ['$32$ ans', '$320$ ans', '$32$ mois'], 'Une année dure environ $3{,}15 \\times 10^7$ secondes, et $10^9 \\div (3{,}15 \\times 10^7) \\approx 32$ ans.'],
['Une pile de $10^9$ feuilles de papier, épaisses de $0{,}1$ mm, a une hauteur de', ['$100$ km', '$10\\,000$ km', '$1$ km'], '$10^9 \\times 10^{-4} = 10^5$, donc la pile mesure $10^5$ m, soit $100$ km.'],
['$10^6$ pas de $70$ cm font une distance de', ['$700$ km', '$7\\,000$ km', '$70$ km'], '$10^6 \\times 0{,}7 = 7 \\times 10^5$, donc la distance est $7 \\times 10^5$ m, soit $700$ km.'],
['$10^6$ gouttes d\'eau de $0{,}05$ mL remplissent', ['$50$ L', '$500$ L', '$5$ L'], '$10^6 \\times 0{,}05 = 50\\,000$, donc le volume est $50\\,000$ mL, soit $50$ L.'],
['$10^9$ grains de riz de $0{,}03$ g ont une masse de', ['$30$ tonnes', '$3\\,000$ tonnes', '$3$ tonnes'], '$10^9 \\times 0{,}03 = 3 \\times 10^7$, donc la masse est $3 \\times 10^7$ g, soit $30\\,000$ kg ou $30$ tonnes.'],
['Un cœur qui bat $70$ fois par minute bat, en un an, environ', ['$3{,}7 \\times 10^7$ fois', '$3{,}7 \\times 10^9$ fois', '$3{,}7 \\times 10^5$ fois'], 'Une année compte $365 \\times 24 \\times 60 = 525\\,600$ minutes, et $70 \\times 525\\,600 \\approx 3{,}7 \\times 10^7$.'],
['$10^5$ fourmis de $3$ mg ont une masse totale de', ['$300$ g', '$3$ kg', '$30$ g'], '$10^5 \\times 3 = 3 \\times 10^5$, donc la masse est $3 \\times 10^5$ mg, soit $300$ g.']];
const l = melange(P).slice(0, 4), v = cherche(() => l.map(() => pick([true, false])), (x) => x.some(Boolean) && x.some((y) => !y));
return multi({
titre: 'Affirmations sur les grands nombres', competence: 'Vérifier un ordre de grandeur', sujet: 'La calculatrice est permise.', question: 'Quelles affirmations sont vraies ?',
propositions: l.map(([t, w, p], i) => ({ t: `${t} ${w[v[i] ? 0 : (i % 2 === 0) === J ? 1 : 2]}.`, v: v[i], p })),
indice: 'Fais chaque calcul avec des puissances de $10$, puis change d\'unité.', indice2: 'Une heure compte $3\\,600$ secondes. $1$ m vaut $1\\,000$ mm, $1$ tonne vaut $10^6$ g et $1$ L vaut $1\\,000$ mL.'
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4N3"] = "1b84b3";
