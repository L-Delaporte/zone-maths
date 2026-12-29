// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateN3(tier = 1, mastery = 0) {
return this._h3a_run('N3', tier, mastery, {
1: [[2, 'L'], 'sci1', 'dec1', 'sign1'],
2: [[2, 'L'], 'sci2', 'pref2', 'rules2'],
3: ['L', 'ctx3', 'prod3', 'mixb3'],
4: ['L', 'comp4', 'eq4', 'data4']
});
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
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_N3() {
const dix = (n) => `10^{${n}}`, cas = rnd(1, 4);
if (Math.random() < 0.5) {
const a = rnd(2, 5), b = rnd(2, 4, a === 2 ? [2] : []), p = a * b, moins = cas > 2 && Math.random() < 0.5, c = moins ? -rnd(2, 3) : rnd(2, 4), E = `(${dix(a)})^{${b}}`, P = `\\times ${dix(c)}$`;
const debut = `$A = ${E} ${P}`, faux = `$A = ${dix(a + b)} ${P}`, juste = `$A = ${dix(p)} ${P}`, fin = `$A = ${dix(cas < 3 ? a + b + c : moins ? p - c : p * c)}$`;
return {
type: 'relations', sujet: 'puissance de puissance', intro: `${nom()} écrit ${debut} sous la forme d'une puissance de $10$.`, fausse: cas, v: { A: 10 ** (p + c) },
lignes: { 1: [`$${E} = ${dix(a + b)}$`, faux, fin], 2: [debut, faux, fin], 3: [`$${E} = ${dix(p)}$`, juste, fin], 4: [debut, `$A = ${Array(b).fill(dix(a)).join(' \\times ')} ${P}`, juste, fin] }[cas],
pourquoi: cas < 3 ? `$${E}$ est un produit de $${b}$ facteurs égaux à $${dix(a)}$ : il contient $${b} \\times ${a} = ${p}$ facteurs $10$, et non $${a + b}$.`
: moins ? `$${dix(c)}$ est l'inverse de $${dix(-c)}$ : multiplier par $${dix(c)}$, c'est diviser par $${dix(-c)}$. Il reste donc moins de facteurs $10$.`
: `$${dix(p)}$ contient $${p}$ facteurs $10$ et $${dix(c)}$ en contient $${c}$ : cela fait $${p} + ${c} = ${p + c}$ facteurs $10$, et non $${p * c}$.`,
correction: `$A = ${dix(p)} \\times ${dix(c)} = ${dix(p + c)}$.`,
demande: 'On écrit $A = 10^n$. Combien vaut $n$ ?', reponse: p + c, cible: `${a}*${b}+(${c})`,
indice: 'À chaque ligne, compte les facteurs $10$.', indice2: `Combien de facteurs $10$ y a-t-il dans $${E}$ ? Que fait-on quand on multiplie ensuite par $${dix(c)}$ ?`
};
}
const [x, y] = pick([[3, 4], [3, 5], [4, 6], [5, 7], [6, 8], [7, 8]]), p = rnd(2, 4), q = rnd(2, 3), e = p + q, m = x * y, g = cas > 3 ? rnd(2, 4) : dec(m / 10), n = cas > 3 ? e + 3 : cas < 2 ? e - 1 : e + 1;
const fin = `$A = ${g} \\times ${dix(cas > 3 ? p + 3 - q : cas < 2 ? e + 1 : e - 1)}$`, dizaine = `On a divisé $${m}$ par $10$ : pour garder le même nombre, l'exposant doit **augmenter** de $1$.`;
const [A, valeur, lignes, pourquoi, suite, indice2] = {
1: [`0{,}${m} \\times ${dix(e)}`, m / 100 * 10 ** e, [`$0{,}${m} = ${g} \\times 10$`, fin], `$${g} \\times 10 = ${m}$, et non $0{,}${m}$. Le nombre $${g}$ est dix fois plus grand que $0{,}${m}$ : pour compenser, il faut diviser par $10$.`, `10^{-1} \\times ${dix(e)}`, `Par quel nombre faut-il multiplier $${g}$ pour obtenir $0{,}${m}$ ?`],
2: [`${m} \\times ${dix(e)}`, m * 10 ** e, [`$${m} = ${g} \\times 10$`, fin], dizaine, `10 \\times ${dix(e)}`, '$10 \\times 10^{n} = 10^{n+1}$.'],
3: [`(${x} \\times ${dix(p)}) \\times (${y} \\times ${dix(q)})`, m * 10 ** e, [`$A = ${x} \\times ${y} \\times ${dix(p)} \\times ${dix(q)}$`, `$A = ${m} \\times ${dix(e)}$`, fin], dizaine, `10 \\times ${dix(e)}`, '$10 \\times 10^{n} = 10^{n+1}$.'],
4: [`\\dfrac{${2 * g} \\times ${dix(p + 3)}}{2 \\times ${dix(-q)}}`, g * 10 ** n, [`$\\dfrac{${2 * g}}{2} = ${g}$`, `$\\dfrac{${dix(p + 3)}}{${dix(-q)}} = ${dix(p + 3 - q)}$`, fin], `Diviser par $${dix(-q)}$, c'est multiplier par son inverse, $${dix(q)}$ : le quotient contient plus de facteurs $10$, et non moins.`, `${dix(p + 3)} \\times ${dix(q)}`, `Quel est l'inverse de $${dix(-q)}$ ?`]
}[cas];
return {
type: 'relations', sujet: 'écriture scientifique', intro: `${nom()} cherche l'écriture scientifique de $A = ${A}$.`, fausse: cas > 3 ? 2 : cas, v: { A: valeur }, lignes, pourquoi,
correction: `$A = ${g} \\times ${suite} = ${g} \\times ${dix(n)}$.`,
demande: `L'écriture scientifique est $A = ${g} \\times 10^n$. Combien vaut $n$ ?`, reponse: n, cible: cas > 3 ? `${p + 3}+${q}` : `${e}${cas < 2 ? '-' : '+'}1`,
indice: 'Compare les deux membres de chaque égalité en revenant à l\'écriture décimale.', indice2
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
const nombre = G.atelier.nb;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const trait = G.atelierFigures.L;
const T = G.atelierFigures.T;
const cercle = G.atelierFigures.cercle;
const nb = (x) => nombre(x).replace(/\{,\}(\d{4,})/, (m, d) => `{,}${d.replace(/(\d{3})(?=\d)/g, '$1\\,')}`);
const val = (s) => Number(String(s).replace(/\\,/g, '').replace('{,}', '.'));
const exp10 = (s) => [...s.matchAll(/10\^\{?(-?\d+)\}?/g)].map((m) => Number(m[1]));
const sci = (s) => [...s.matchAll(/(\d[\d\\,{}]*) \\times 10\^\{?(-?\d+)\}?/g)].map((m) => [val(m[1]), Number(m[2])]);
const rang = (x) => Math.floor(Math.log10(Math.abs(x)) + 1e-9);
const rond = (x) => Number(x.toPrecision(12));
const arrondi = (x, n = 1) => rep(Number(x.toFixed(n)));
const p10 = (n) => (n === 0 ? '1' : n === 1 ? '10' : `10^{${n}}`);
const fois10 = (n) => (n ? ` \\times ${p10(n)}` : '');
const nets = (bon, L) => L.map((f, i) => ({ a: [].concat(f.a).filter((x) => x !== String(bon) && !L.some((g, j) => j !== i && [].concat(g.a).includes(x))), m: f.m })).filter((f) => f.a.length);
const sc = (a, n) => `${nb(a)} \\times 10^{${n}}`;
const ecarts = (bon, L, ecrire = (n) => `10^${n}`) => L.filter(([n]) => Number.isInteger(n) && n !== bon && Math.abs(n) < 100 && L.filter(([k]) => k === n).length === 1).map(([n, m]) => ({ a: ecrire(n), m }));
const seul = (bon) => (bon === 1 ? [] : [{ a: String(bon), m: 'C\'est l\'exposant seul. On attend la puissance de $10$ entière, écrite avec sa base.' }]);
const entiere = (x) => ({ a: new RegExp(`^\\s*${x}\\s*\\^`), m: 'On demande seulement l\'exposant, pas la puissance entière.' });
const bas = (b, n) => (n < 0 ? `Attention au dénominateur : diviser par $${b}^{${n}}$, c'est multiplier par son inverse.` : 'Tu as ajouté l\'exposant du dénominateur. Les facteurs du bas simplifient ceux du haut : ils ne s\'ajoutent pas.');
const ARRET = 'Tu t\'es arrêté au numérateur. Il manque la division par la puissance écrite au dénominateur.';
const EMPILE = 'Tu as ajouté les deux exposants de la puissance de puissance. Compte les groupes de facteurs, puis les facteurs dans chaque groupe.';
const croise = (a, b) => `Tu as multiplié les exposants $${a}$ et $${b}$. Un produit met les facteurs bout à bout : on les compte tous.`;
const PREFIXES = { téra: 12, giga: 9, méga: 6, kilo: 3, milli: -3, micro: -6, nano: -9 };
const nomPrefixe = (n) => Object.keys(PREFIXES).find((k) => PREFIXES[k] === n);
const LONGUEURS = [['le diamètre d\'un atome', -10], ['la taille d\'un virus', -7], ['la longueur d\'une bactérie', -6], ['le diamètre d\'un globule rouge', -5], ['l\'épaisseur d\'un cheveu', -4], ['la largeur d\'une tête d\'épingle', -3], ['la largeur d\'un doigt', -2],
['la taille d\'un enfant', 0], ['la longueur d\'un terrain de football', 2], ['la hauteur de l\'Everest', 4], ['la longueur de la France du nord au sud', 6], ['le diamètre de la Terre', 7], ['la distance de la Terre à la Lune', 8], ['le diamètre du Soleil', 9], ['la distance de la Terre au Soleil', 11]];
const EN_CLAIR = { [-10]: '$0{,}1$ nm', [-9]: '$1$ nm', [-8]: '$10$ nm', [-7]: '$0{,}1$ µm', [-6]: '$1$ µm', [-5]: '$10$ µm', [-4]: '$0{,}1$ mm', [-3]: '$1$ mm', [-2]: '$1$ cm', [-1]: '$10$ cm', 0: '$1$ m', 1: '$10$ m', 2: '$100$ m', 3: '$1$ km', 4: '$10$ km', 5: '$100$ km', 6: '$1\\,000$ km', 7: '$10\\,000$ km', 8: '$100\\,000$ km', 9: '$1$ million de km', 10: '$10$ millions de km', 11: '$100$ millions de km' };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const REPERES = [['largeur d\'un brin d\'ADN', -9], ['globule rouge', -5], ['épaisseur d\'une feuille', -4], ['graine de sésame', -3], ['pièce de 1 €', -2], ['téléphone', -1], ['vélo', 0], ['tour Eiffel', 2], ['Champs-Élysées', 3], ['hauteur de l\'Everest', 4], ['Corse du nord au sud', 5], ['diamètre de la Lune', 6], ['tour de la Terre', 7], ['diamètre de Jupiter', 8]];
const haut = (n) => String(n).replace(/-/g, '⁻').replace(/\d/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
const echelle = (lo, hi, points) => {
const y = (e) => (hi - e) * 25, E = Array.from({ length: hi - lo + 1 }, (_, i) => hi - i);
return fig(`Échelle verticale des longueurs en mètres, graduée de 10 exposant ${lo}, en bas, à 10 exposant ${hi}, en haut. On multiplie par 10 à chaque graduation. Points placés : ${points.map(([n, e]) => `${n} sur 10 exposant ${e}`).join(' ; ')}.`,
trait(60, -10, 60, y(lo) + 10, { w: 2.4 }) + E.map((e) => trait(53, y(e), 67, y(e), { w: 1.8 }) + T(46, y(e) + 5, `10${haut(e)} m`, { a: 'end', t: 15 })).join('')
+ points.map(([n, e, c]) => cercle(60, y(e), 6.5, { fond: c, f: 1, c, w: 1 }) + T(80, y(e) + 5, n, { a: 'start', t: 15, g: 700, c })).join(''));
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_N3(q, o) {
if (q.fautes && /^Puissance d'une puissance/.test(q.title)) return [];
const s = q.statement, E = exp10(s), S = sci(s), d = (x, n = 10) => o.decimal(x, n);
switch (q.title) {
case 'Préfixes d\'unités et puissances de 10': {
const t = s.match(/préfixe \*\*(\S+)/), bon = Number(q.options[q.correctIndex].match(/10\^\{(-?\d+)\}/)[1]), nom = t ? t[1] : nomPrefixe(bon);
return nom ? q.options.map((c) => [c, Number((c.match(/10\^\{(-?\d+)\}/) || [])[1])]).filter(([, n]) => n !== bon).map(([c, n]) => ({
a: c,
m: n === -bon ? (bon > 0 ? `Avec un exposant négatif, on obtient un nombre plus petit. Or le préfixe « ${nom} » désigne un grand multiple de l'unité.` : `Avec un exposant positif, on obtient un nombre plus grand. Or le préfixe « ${nom} » désigne une toute petite partie de l'unité.`)
: nomPrefixe(n) ? `$10^{${n}}$ correspond à un autre préfixe : « ${nomPrefixe(n)} ». Relis celui de l'énoncé.`
: `Aucun préfixe du cours ne correspond à $10^{${n}}$. Retrouve d'abord, dans le tableau, la ligne du préfixe « ${nom} ».`
})) : [];
}
case 'Préfixes et puissances de 10': {
const nom = (s.match(/\((téra|giga|méga|kilo|milli|micro|nano)/) || [])[1], p = PREFIXES[nom], v = val((s.match(/Convertir \$([^$]+)\$/) || [])[1]);
return p ? [
{ a: `${d(v)}*10^${-p}`, m: p > 0 ? `Ton résultat est minuscule. Or le préfixe « ${nom} » désigne un grand multiple de l'unité : regarde le signe de l'exposant.` : `Ton résultat est immense. Or le préfixe « ${nom} » désigne une toute petite partie de l'unité : regarde le signe de l'exposant.` },
...Object.keys(PREFIXES).filter((k) => Math.abs(PREFIXES[k]) !== Math.abs(p)).map((k) => ({ a: `${d(v)}*10^${PREFIXES[k]}`, m: `$10^{${PREFIXES[k]}}$ correspond au préfixe « ${k} ». Ici, le préfixe est « ${nom} ».` }))
] : [];
}
case 'Produit de puissances de 10':
return [{ a: /^\s*100\s*\^/, m: 'Tu as aussi multiplié les bases. Tous les facteurs sont des $10$ : la base reste $10$, seul leur nombre change.' }, ...ecarts(E[0] + E[1], [[E[0] * E[1], croise(E[0], E[1])]]), ...seul(E[0] + E[1])];
case 'Quotient simple de puissances de 10':
return [...ecarts(E[0] - E[1], [
[E[0] + E[1], 'Tu as ajouté les exposants, comme pour un produit. Dans un quotient, chaque facteur du bas en simplifie un du haut.'],
[E[1] - E[0], 'Tu as soustrait dans l\'autre sens. Où y a-t-il le plus de facteurs $10$ : en haut ou en bas ?'],
[E[0] / E[1], 'Tu as divisé les exposants. Écris les facteurs $10$ en haut et en bas, puis simplifie-les un par un.']
]), ...seul(E[0] - E[1])];
case 'Puissance d\'une puissance de 10': {
const b = Number(s.match(/\)\^\{(\d+)\}/)[1]);
return [...ecarts(E[0] * b, [[E[0] + b, EMPILE], [E[0] ** b, `Tu as calculé $${E[0]}^{${b}}$ pour trouver l'exposant. Compte plutôt les facteurs $10$ : $${b}$ groupes de $${E[0]}$.`]]), ...seul(E[0] * b)];
}
case 'Produit et quotient combinés de puissances de 10': {
const [a, b, c] = E;
return [...ecarts(a + b - c, [[a * b - c, croise(a, b)], [a + b + c, bas(10, c)], [a + b, ARRET]]), ...seul(a + b - c)];
}
case 'Quotient de puissances de 10 avec exposants relatifs': {
const [a, b] = E;
return [...ecarts(a - b, [[a + b, 'Tu as ajouté les exposants, comme pour un produit. Or diviser par une puissance de $10$, c\'est multiplier par son inverse.'], [b - a, 'Tu as calculé l\'inverse : le numérateur et le dénominateur sont échangés.']]), ...seul(a - b)];
}
case 'Puissance de puissance et quotient': {
const [a, c] = E, b = Number(s.match(/\)\^\{(\d+)\}/)[1]);
return [...ecarts(a * b - c, [[a + b - c, EMPILE], [a * b + c, bas(10, c)], [a * b, ARRET]]), ...seul(a * b - c)];
}
case 'Défi Seconde : Puissances imbriquées et exposants négatifs': {
const [a, c, e] = E, b = Number(s.match(/\)\^\{(\d+)\}/)[1]);
return [...ecarts(a * b + c - e, [[a + b + c - e, EMPILE], [a * b + c + e, bas(10, e)], [a * b - c - e, `Tu as compté $10^{${c}}$ à l'envers. Il multiplie le numérateur : garde le signe de son exposant.`], [a * b + c, ARRET]]), ...seul(a * b + c - e)];
}
case 'Produit de puissances d\'un même nombre entier': {
const [, x, a, b] = s.match(/\$\$(\d+)\^\{(\d+)\} \\times \d+\^\{(\d+)\}/).map(Number);
return [entiere(x), ...ecarts(a + b, [[a * b, croise(a, b)]], String)];
}
case 'Puissances d\'un même nombre': {
const [, x, n, m, p, r] = s.match(/\((\d+)\^\{(-?\d+)\}\)\^\{(-?\d+)\} \\times \d+\^\{(-?\d+)\}\}\{\d+\^\{(-?\d+)\}/).map(Number);
return [entiere(x), ...ecarts(n * m + p - r, [[n + m + p - r, EMPILE], [n * m * p - r, 'Au numérateur, tu as multiplié tous les exposants. Dans un produit de deux puissances, les facteurs se mettent bout à bout : on les compte.'], [n * m + p + r, bas(x, r)], [n * m + p, ARRET]], String)];
}
case 'Puissances de bases différentes': {
const f = s.match(/C = \\dfrac\{(\d+)\^\{(\d+)\}\}\{(\d+)\^\{(\d+)\}\}/), [, x, n, y, m] = (f || s.match(/C = (\d+)\^\{(\d+)\} \\times (\d+)\^\{(\d+)\}/)).map(Number), r = Math.round(Math.log(y) / Math.log(x)), u = f ? -1 : 1;
return [entiere(x), ...ecarts(n + u * r * m, [
[n + u * m, `Tu as compté ensemble des facteurs $${x}$ et des facteurs $${y}$. Écris d'abord $${y}$ comme une puissance de $${x}$.`],
[n + u * (r + m), `Dans $${y}^{${m}}$, chacun des $${m}$ facteurs $${y}$ est lui-même une puissance de $${x}$. Compte tous les facteurs $${x}$.`],
[n - u * r * m, f ? `Tu as ajouté les facteurs du dénominateur. En bas, ils simplifient ceux du haut.` : 'Tu as soustrait, comme pour un quotient. Dans un produit, les facteurs se mettent bout à bout.']
], String)];
}
case 'Défi : retrouver un exposant': {
const [, x, y, c, e] = s.match(/\$\$(\d+)\^\{x\} \\times (\d+)\^\{(\d+)\} = \d+\^\{(\d+)\}/).map(Number), r = Math.round(Math.log(y) / Math.log(x));
return ecarts(e - r * c, [
[e, `$${e}$ est le nombre total de facteurs $${x}$. Une partie vient de $${y}^{${c}}$ : combien ?`],
[e - c, `Tu as compté $${c}$ facteurs $${x}$ dans $${y}^{${c}}$. Or $${y}$ est lui-même une puissance de $${x}$.`],
[e + r * c, `Les facteurs $${x}$ de $${y}^{${c}}$ font déjà partie des $${e}$ : on les retire, on ne les ajoute pas.`]
], String);
}
case 'Défi : équation sur les exposants': {
const f = s.match(/10\^\{(\d*)x(?: ([+-]) (\d+))?\} = 10\^\{(-?\d+)\}/);
if (!f) return [];
const a = Number(f[1] || 1), b = f[3] ? Number(f[2] + f[3]) : 0, c = Number(f[4]), bon = (c - b) / a;
return [
...(a > 1 && c - b !== bon ? [{ a: String(c - b), m: `C'est la valeur de $${a}x$. Il reste une étape pour trouver $x$.` }] : []),
...(b && (c + b) / a !== bon && (c + b) / a !== c - b ? [{ a: o.fraction(c + b, a), m: 'Une erreur de signe s\'est glissée dans l\'équation. Pour supprimer un nombre ajouté, on le retranche des deux côtés ; pour supprimer un nombre retranché, on l\'ajoute.' }] : [])
];
}
case 'Puissance d\'un nombre négatif : attention aux parenthèses': {
const [, p, a, n] = s.match(/\$(\()?-(\d+)\)?\^\{(\d+)\}/), v = a ** n;
return [
{ a: String(-Number(q.answer)), m: `Regarde ce que porte l'exposant : avec les parenthèses, c'est $-${a}$ tout entier ; sans parenthèses, c'est seulement $${a}$. Compte ensuite les signes $-$.` },
...(a * n === v ? [] : [{ a: [String(a * n), String(-a * n)], m: `Tu as multiplié $${p ? '-' : ''}${a}$ par $${n}$. L'exposant compte des facteurs égaux : $${p ? `(-${a})` : a}^{${n}}$ en contient $${n}$.` }])
];
}
case 'Puissance d\'un nombre relatif': {
const [a, n] = s.match(/N = \(?(-?\d+)\)?\^\{(\d+)\}/).slice(1).map(Number), v = a ** n;
return [
...(a < 0 ? [{ a: String(-v), m: 'Vérifie le signe : un produit de facteurs négatifs est positif si leur nombre est pair, négatif si leur nombre est impair.' }] : []),
...(Math.abs(a * n) === Math.abs(v) ? [] : [{ a: [String(a * n), String(-a * n)], m: `Tu as multiplié la base par l'exposant. Or l'exposant compte des facteurs : ici, il y en a $${n}$, égaux à la base, à multiplier entre eux.` }])
];
}
case 'Puissance négative':
return [
{ a: ['-1000', '-0,001', '-30'], m: 'Un exposant négatif ne donne pas un nombre négatif : il annonce un inverse. $10^{-3}$ est l\'inverse de $10^3$.' },
{ a: '1000', m: 'C\'est $10^3$. Le signe $-$ de l\'exposant demande d\'en prendre l\'inverse.' },
{ a: ['0,0001', '0,01'], m: 'Compte les zéros placés avant le $1$. Dans $10^{-1} = 0{,}1$, il y en a un : celui qui précède la virgule compte aussi.' }
];
case 'Écriture décimale d\'un nombre en notation scientifique': {
const [a, e] = S[0], c = (String(a).split('.')[1] || '').length, k = Math.abs(e);
return e > 0 ? [
{ a: d(a * 10 ** -e, 12), m: `Tu as déplacé la virgule vers la gauche. Multiplier par $10^{${e}}$ agrandit le nombre : elle va vers la droite.` },
...(c ? [{ a: d(a * 10 ** (e + c)), m: `Tu as ajouté $${e}$ zéros à la fin. Multiplier par $10^{${e}}$ déplace la virgule de $${e}$ rangs : les chiffres écrits après elle comptent dans ces rangs.` }] : []),
{ a: d(a * 10 * e), m: `Tu as multiplié par $${10 * e}$. Or $10^{${e}}$ est un produit de $${e}$ facteurs $10$, pas $10 \\times ${e}$.` }
] : [
{ a: d(a * 10 ** k), m: `Tu as déplacé la virgule vers la droite. Multiplier par $10^{${e}}$, c'est diviser par $10^{${k}}$ : elle va vers la gauche.` },
{ a: d(a * 10 ** (e - 1), 12), m: `Tu as écrit $${k}$ ${k > 1 ? 'zéros' : 'zéro'} après la virgule. L'exposant compte les rangs franchis par la virgule, pas ces zéros.` },
{ a: [d(-a * 10 ** k), d(-a * 10 ** e, 12)], m: `Un exposant négatif ne donne pas un nombre négatif : $10^{${e}}$ est l'inverse de $10^{${k}}$, un nombre positif.` }
];
}
case 'Notation scientifique d\'un grand nombre': {
const x = val(s.match(/nombre \$([^$]+)\$/)[1]), e = rang(x), z = String(x).match(/0*$/)[0].length;
return ecarts(e, [
[-e, 'Avec un exposant négatif, on obtient un nombre plus petit que $1$. Or celui de l\'énoncé est très grand.'],
...(z ? [[z, 'Tu as compté les zéros. L\'exposant compte les rangs franchis par la virgule, jusqu\'à se placer juste après le premier chiffre.']] : []),
[e + 1, 'Tu as compté tous les chiffres. La virgule s\'arrête juste après le premier : compte seulement les rangs qu\'elle franchit.']
], (n) => `${d(rond(x / 10 ** e))}*10^${n}`);
}
case 'Notation scientifique d\'un petit nombre': {
const x = val(s.match(/nombre \$([^$]+)\$/)[1]), e = rang(x);
return ecarts(e, [
[-e, 'Avec un exposant positif, on obtient un nombre plus grand que $1$. Or celui de l\'énoncé est plus petit que $1$.'],
...(e < -1 ? [[e + 1, 'Tu as compté les zéros après la virgule. L\'exposant compte les rangs franchis par la virgule, jusqu\'à dépasser le premier chiffre non nul.']] : []),
[e - 1, 'Tu as compté un rang de trop. La virgule s\'arrête juste après le premier chiffre non nul.']
], (n) => `${d(rond(x / 10 ** e))}*10^${n}`);
}
case 'Rendre une écriture scientifique normalisée': {
const [f, e] = S[0], r = rang(f), m = rond(f / 10 ** r);
return ecarts(e + r, [
[e, `Tu as remplacé $${nb(f)}$ par $${nb(m)}$ sans changer la puissance de $10$ : la valeur du nombre n'est plus la même.`],
[e - r, r > 0 ? 'Tu as diminué l\'exposant. Le facteur est devenu plus petit : pour compenser, la puissance de $10$ doit devenir plus grande.' : 'Tu as augmenté l\'exposant. Le facteur est devenu plus grand : pour compenser, la puissance de $10$ doit devenir plus petite.'],
...(Math.abs(r) > 1 ? [[e + Math.sign(r), `Tu as changé l'exposant de $1$ seulement. Compte de combien de rangs la virgule se déplace entre $${nb(f)}$ et $${nb(m)}$.`]] : [])
], (n) => `${d(m)}*10^${n}`);
}
case 'Produit en notation scientifique': {
const [[a, m], [b, n]] = S, p = rond(a * b), r = rang(p), f = rond(p / 10 ** r);
return [
...ecarts(m + n + r, [
...(r ? [[m + n, `Tu as remplacé $${nb(p)}$ par $${nb(f)}$ sans changer la puissance de $10$. Or $${nb(p)} = ${nb(f)} \\times 10$.`], [m + n - r, 'Tu as ajusté l\'exposant dans le mauvais sens. Quand le facteur devient plus petit, la puissance de $10$ doit devenir plus grande.']] : []),
[m * n + r, croise(m, n)]
], (k) => `${d(f)}*10^${k}`),
{ a: `${d(rond(a + b))}*10^${m + n}`, m: `Tu as ajouté les facteurs $${nb(a)}$ et $${nb(b)}$. Dans un produit, ils se multiplient ; ce sont les facteurs $10$ que l'on compte.` }
];
}
case 'Calcul scientifique type Brevet': {
const [[a, m], [b, n], [c, p]] = S, v = a * b / c, r = rang(v), f = rond(v / 10 ** r);
return ecarts(m + n - p + r, [
[m + n + p + r, bas(10, p)],
[m * n - p + r, croise(m, n)],
...(r ? [[m + n - p, `Tu as remplacé $${nb(rond(v))}$ par $${nb(f)}$ sans changer la puissance de $10$ : la valeur n'est plus la même.`], [m + n - p - r, 'Tu as ajusté l\'exposant dans le mauvais sens. Quand le facteur devient plus petit, la puissance de $10$ doit devenir plus grande, et inversement.']] : [])
], (k) => `${d(f)}*10^${k}`);
}
case 'Corriger l\'erreur : puissance de puissance': case 'Corriger l\'erreur : écriture scientifique': {
const fin = Number((s.split(/\*\*Ligne \d+\*\*/).pop().split('\n')[0].match(/10\^\{(-?\d+)\}\$/) || [])[1]);
return fin === Number(q.answer) ? [] : [{ a: String(fin), m: 'C\'est la valeur écrite à la dernière ligne, et ce travail contient une erreur. Refais le calcul en partant de l\'énoncé.' }];
}
case 'Problème : cellules alignées': {
const [c, l] = o.nombres(s);
return [
{ a: d(l / c, 6), m: 'Tu as divisé des centimètres par des micromètres. Convertis d\'abord les deux longueurs dans la même unité.' },
{ a: d(l * 1e6 / c, 6), m: 'Ton résultat est cent fois trop grand : tu as compté les centimètres comme des mètres. $1$ cm $= 10^{-2}$ m.' },
{ a: d(l * 1e3 / c, 6), m: 'Ton résultat est dix fois trop petit : le micromètre est mille fois plus petit que le millimètre, et non que le centimètre.' }
];
}
case 'Problème : stockage numérique': {
const [c, p] = o.nombres(s);
return [
{ a: d(c / p, 6), m: 'Tu as divisé des gigaoctets par des mégaoctets. Convertis d\'abord les deux tailles dans la même unité.' },
{ a: d(c * 1e6 / p, 6), m: 'Tu as compté $10^6$ Mo dans $1$ Go. De méga à giga, on multiplie seulement par $10^3$.' },
{ a: d(c * 1000 * p), m: 'Tu as multiplié par la taille d\'une photo. On cherche combien de fois cette taille est contenue dans celle de la carte.' },
{ a: [d(c * 1024 / p, 6), d(Math.floor(c * 1024 / p))], m: 'Tu as compté $1\\,024$ Mo dans $1$ Go. Avec les préfixes du cours, giga $= 10^9$ et méga $= 10^6$.' }
];
}
case 'Problème : vitesse de la lumière': case 'Défi Seconde : Vitesse de la lumière': {
const [v, l] = [S[0], S[1]], t = Number(q.answer);
return [
{ a: [d(t / 60, 1), d(t / 60, 2), d(t / 60, 0)], m: 'C\'est une durée en minutes. Relis l\'unité demandée.' },
{ a: `${d(rond(v[0] * l[0]))}*10^${v[1] + l[1]}`, m: 'Tu as multiplié la distance par la vitesse. Une durée s\'obtient en divisant la distance par la vitesse.' }
];
}
case 'Défi : comparer deux ordres de grandeur': {
const [[a, n], [b, m]] = S, dit = val((s.match(/l'ordre de \$([^$]+)\$ fois/) || [])[1]), r = Number(q.answer);
return [
...(dit === r ? [] : [{ a: String(dit), m: 'C\'est la valeur affirmée dans l\'énoncé. Calcule d\'abord le quotient pour pouvoir la juger.' }]),
...(n - m && Math.round(a / b) !== r ? [{ a: [d(a / b, 2), d(a / b, 1)], m: 'Tu as divisé les deux facteurs, mais pas les deux puissances de dix. Il reste à en tenir compte.' }] : [])
];
}
case 'Défi type brevet : disque dur et vidéos': {
const c = val(s.match(/capacité de \$([^$]+)\$ To/)[1]), h = val(s.match(/occupe \$([^$]+)\$ Go/)[1]), x = c * 1000 / h, n = Math.floor(x + 1e-9);
return [
...(Math.abs(x - Math.round(x)) > 1e-9 ? [{ a: String(n + 1), m: 'Avec une heure de plus, on dépasse la capacité du disque : la dernière heure ne tient pas en entier.' }, { a: [d(x, 1), d(x, 2)], m: 'On demande des heures complètes : un morceau d\'heure ne compte pas.' }] : []),
{ a: [d(c * 1e6 / h, 0), d(Math.floor(c * 1e6 / h))], m: 'Tu as compté $10^6$ Go dans $1$ To. De giga à téra, on multiplie seulement par $10^3$.' },
{ a: d(c * 100 / h, 2), m: 'Tu as compté $100$ Go dans $1$ To. Compare les deux préfixes : $10^{12}$ et $10^9$.' }
];
}
default: return [];
}
},
familles_N3() {
return {
1: [
() => {
const [a, n] = pick([[2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [4, 2], [4, 3], [5, 2], [5, 3], [6, 2], [6, 3], [7, 3], [8, 2], [9, 2], [11, 2], [12, 2]]), v = a ** n, F = Array(n).fill(a).join(' \\times ');
const direct = rnd(0, 2) > 0;
return exo({
title: 'Une puissance d\'exposant négatif', skill: 'Interpréter un exposant négatif',
statement: direct ? `Écrire $${a}^{-${n}}$ sous la forme d'une fraction.` : `On écrit $\\dfrac{1}{${v}}$ sous la forme $${a}^k$. **Donner la valeur de $k$.**`,
answer: direct ? `1/${v}` : String(-n),
hint1: 'Un exposant négatif annonce un inverse : $a^{-n} = \\dfrac{1}{a^n}$.',
hint2: direct ? `$${a}^{-${n}}$ est l'inverse de $${a}^{${n}}$. Calculer d'abord $${a}^{${n}}$.` : `Écrire $${v}$ comme un produit de facteurs égaux à $${a}$, puis les compter.`,
solution: direct ? `Le signe $-$ de l'exposant annonce un inverse : $${a}^{-${n}} = \\dfrac{1}{${a}^{${n}}}$. Or :\n$$${a}^{${n}} = ${F} = ${v}$$\nDonc $${a}^{-${n}} = \\dfrac{1}{${v}}$.` : `On compte les facteurs $${a}$ de $${v}$ :\n$$${v} = ${F} = ${a}^{${n}}$$\nL'inverse de $${a}^{${n}}$ s'écrit avec un exposant négatif : $\\dfrac{1}{${v}} = ${a}^{-${n}}$, donc $k = -${n}$.`,
fautes: direct ? [
{ a: [String(-v), `-1/${v}`], m: `Un exposant négatif ne donne pas un nombre négatif : $${a}^{-${n}}$ est l'inverse de $${a}^{${n}}$, un nombre positif.` },
{ a: String(v), m: `C'est la valeur de $${a}^{${n}}$. Le signe $-$ de l'exposant demande d'en prendre l'inverse.` },
{ a: [`1/${a * n}`, String(-a * n), `-1/${a * n}`], m: `Tu as multiplié $${a}$ par $${n}$. Or $${a}^{${n}}$ est un produit de $${n}$ facteurs égaux à $${a}$.` }
] : [
entiere(a),
{ a: String(n), m: `Ce serait juste pour $${v}$. Ici, $${v}$ est au dénominateur : on cherche l'exposant d'un inverse.` },
{ a: [String(v / a), String(-v / a)].filter((x) => Math.abs(x) !== n), m: `Tu as divisé $${v}$ par $${a}$. On cherche plutôt combien de facteurs $${a}$ il faut multiplier pour obtenir $${v}$.` }
]
});
},
() => {
const k = rnd(2, 6), [a, b, c, e, f] = tire([2, 3, 4, 5, 6, 7, 8, 9], 5), pair = pick([2, 4, 6]), imp = pick([3, 5]), p2 = pick([2, 4]), m = rnd(2, 5), j = rnd(2, 4);
const vrais = tire([
{ t: `$(-${a})^{${imp}}$`, p: `C'est un produit de $${imp}$ facteurs négatifs. $${imp}$ est impair, donc ce nombre est négatif.` },
{ t: `$-${b}^{${p2}}$`, p: `Sans parenthèses, l'exposant ne porte que sur $${b}$ : c'est l'opposé de $${b}^{${p2}}$, donc un nombre négatif.` },
{ t: `$-10^{-${k}}$`, p: `C'est l'opposé de $10^{-${k}}$, qui est positif. Ce nombre est donc négatif : c'est le signe $-$ placé devant qui compte.` }
], rnd(1, 3));
const faux = tire([
{ t: `$10^{-${m}}$`, p: `$10^{-${m}} = \\dfrac{1}{10^{${m}}}$ : c'est l'inverse d'un nombre positif, donc un nombre positif.` },
{ t: `$(-${c})^{${pair}}$`, p: `C'est un produit de $${pair}$ facteurs négatifs. $${pair}$ est pair, donc ce nombre est positif.` },
{ t: `$${e}^{-${j}}$`, p: `$${e}^{-${j}} = \\dfrac{1}{${e}^{${j}}}$ : c'est un nombre positif, plus petit que $1$.` },
{ t: `$(-${f})^{0}$`, p: 'Un nombre non nul à la puissance $0$ vaut $1$ : ce nombre est positif.' }
], vrais.length === 1 ? 3 : 2);
return multi({
titre: 'Des puissances négatives ?', competence: 'Trouver le signe d\'une puissance',
sujet: 'On cherche le signe de chaque nombre, sans calculer sa valeur.', question: 'Quels nombres sont négatifs ?',
propositions: [...vrais.map((x) => ({ ...x, v: true })), ...faux.map((x) => ({ ...x, v: false }))],
indice: 'Un exposant négatif annonce un inverse, pas un nombre négatif. Regarder plutôt la base, et le signe placé devant la puissance.',
indice2: 'Avec des parenthèses, compter les facteurs négatifs : pair ou impair ? Sans parenthèses, l\'exposant ne porte pas sur le signe $-$.'
});
},
() => {
const x = () => rnd(11, 99) / 10, ent = () => rnd(-8, 8, [-1, 0, 1, 2]), dec = () => cherche(x, (v) => v % 1);
const [a, b, c, e, f, g] = [dec(), dec(), dec(), dec(), dec(), dec()], [n, m, p, r, t, u] = [ent(), ent(), ent(), ent(), ent(), ent()], gros = pick([12, 15, 25, 36, 48, 72]), petit = rnd(2, 9) / 10, z = rnd(2, 9);
const vrais = tire([
{ t: `$${sc(a, n)}$`, p: `Il y a un seul chiffre avant la virgule, $${Math.floor(a)}$, et ce n'est pas $0$.` },
{ t: `$${sc(-b, m)}$`, p: `Un nombre négatif a aussi une écriture scientifique : avant la virgule, il y a un seul chiffre, $${Math.floor(b)}$, différent de $0$.` },
{ t: `$${sc(z, p)}$`, p: `$${z}$ est un nombre entier d'un seul chiffre, différent de $0$ : la virgule n'est pas obligatoire.` }
], rnd(1, 3));
const faux = tire([
{ t: `$${sc(gros, r)}$`, p: `Il y a deux chiffres avant la virgule. On écrit $${sc(gros / 10, r + 1)}$.` },
{ t: `$${sc(petit, t)}$`, p: `Le chiffre placé avant la virgule est $0$. On écrit $${sc(rond(petit * 10), t - 1)}$.` },
{ t: `$${sc(10, u)}$`, p: `Il y a deux chiffres avant la virgule. On écrit $1 \\times 10^{${u + 1}}$.` },
{ t: `$${nb(c)} \\times ${pick([2, 5, 9])}^{${rnd(2, 7)}}$`, p: 'Une écriture scientifique contient une puissance de $10$, et ici la base est différente.' },
{ t: `$${nb(e)} + 10^{${rnd(2, 7)}}$`, p: 'C\'est une somme. Une écriture scientifique est un produit : $a \\times 10^n$.' }
], vrais.length === 1 ? 3 : 2);
return multi({
titre: 'Écriture scientifique, ou presque', competence: 'Reconnaître une écriture scientifique',
sujet: 'Voici des nombres écrits de plusieurs façons.', question: 'Quels nombres sont en écriture scientifique ?',
propositions: [...vrais.map((y) => ({ ...y, v: true })), ...faux.map((y) => ({ ...y, v: false }))],
indice: 'Une écriture scientifique a la forme $a \\times 10^n$, avec $n$ entier relatif. Vérifier d\'abord que chaque écriture est bien un produit par une puissance de $10$.',
indice2: 'Regarder ensuite le facteur placé devant la puissance : il doit avoir un seul chiffre avant la virgule, et ce chiffre n\'est pas $0$.'
});
},
() => {
const [nom, e] = pick(LONGUEURS), loin = (n) => Math.abs(n - e), sens = rnd(0, 1);
const trop = (n) => (n > e ? 'beaucoup plus grand' : 'beaucoup plus petit');
const autres = sens
? tire(LONGUEURS.filter(([, n]) => loin(n) > 2).sort((x, y) => loin(x[1]) - loin(y[1])).slice(0, 5), 4).map(([t, n]) => [t, `Cette longueur est de l'ordre de $10^{${n}}$ m, soit ${EN_CLAIR[n]} : c'est ${trop(n)}.`])
: tire(Object.keys(EN_CLAIR).map(Number).filter((n) => n !== 1 && loin(n) > 2 && loin(n) < 8), 4).map((n) => [`$10^{${n}}$ m`, `$10^{${n}}$ m, c'est ${EN_CLAIR[n]} : c'est ${trop(n)}.`]);
return qcm({
title: 'L\'ordre de grandeur d\'une longueur', skill: 'Associer une longueur réelle à une puissance de 10',
statement: sens ? `Quelle longueur est de l'ordre de $10^{${e}}$ m ?` : `Voici une longueur : **${nom}**. Quel est son ordre de grandeur ?`,
bon: sens ? nom : `$10^{${e}}$ m`, faux: autres,
hint1: 'Penser d\'abord à une unité adaptée : le nanomètre, le micromètre, le millimètre, le mètre ou le kilomètre.',
hint2: `Repères : $1$ µm $= 10^{-6}$ m, $1$ mm $= 10^{-3}$ m et $1$ km $= 10^3$ m.${sens ? '' : ' Convertir ensuite en mètres.'}`,
solution: `$10^{${e}}$ m, c'est ${EN_CLAIR[e]}. ${cap(nom)} est bien de cet ordre de grandeur.`
});
}
],
2: [
() => {
const [bas0, [petit, e], [grand, f]] = cherche(() => [rnd(-9, 0), ...tire(REPERES, 2).sort((x, y) => x[1] - y[1])], ([b, x, y]) => y[1] - x[1] > 2 && x[1] >= b && y[1] <= b + 8 && (x[1] === b || y[1] === b + 8 || rnd(0, 1)));
const k = f - e, deux = rnd(0, 2) > 0, plus = rnd(0, 1), sens = plus ? 1 : -1, j = cherche(() => rnd(2, 4), (x) => (plus ? e : f) + sens * x !== 1);
const seul = plus ? [petit, e] : [grand, f], but = seul[1] + sens * j, lo = deux ? bas0 : Math.min(bas0, but), hi = deux ? bas0 + 8 : Math.max(bas0 + 8, but);
const dessin = echelle(lo, hi, deux ? [[petit, e, C.bleu], [grand, f, C.orange]] : [[seul[0], seul[1], C.bleu]]);
const dix = Array(k).fill(10).join(' \\times ');
return exo(Object.assign({
title: 'Lire une échelle en puissances de 10', skill: 'Comparer des longueurs sur une échelle graduée en puissances de 10',
hint1: 'Quand on monte d\'une graduation, on multiplie par $10$. Quand on descend d\'une graduation, on divise par $10$.'
}, deux ? {
statement: `Sur cette échelle, chaque longueur est placée à son ordre de grandeur. En montant d'une graduation, on multiplie par $10$.${dessin}**D'après l'échelle, par combien faut-il environ multiplier la plus petite des deux longueurs pour obtenir la plus grande ?**\n\n*(Saisir un nombre entier ou une puissance, par exemple \`10^2\`.)*`,
answer: `10^${k}`, acceptedAnswers: [`10^${k} fois`, `${10 ** k} fois`],
hint2: 'Compter les pas entre les deux points, d\'une graduation à la suivante. Que devient la longueur après deux pas ? Après trois ?',
solution: `De la graduation $10^{${e}}$ à la graduation $10^{${f}}$, il y a $${k}$ pas. À chaque pas, on multiplie par $10$ :\n$$${k > 4 ? `10^{${k}}` : `${dix} = 10^{${k}}`} = ${nb(10 ** k)}$$\nD'après l'échelle, la plus grande longueur est environ $${nb(10 ** k)}$ fois la plus petite.`,
fautes: [
{ a: String(k), m: 'Tu as compté les graduations. À chacune, on multiplie par $10$ : après deux pas, on a déjà multiplié par $100$.' },
{ a: String(10 * k), m: `Tu as multiplié $10$ par le nombre de pas. Après deux pas, on a multiplié par $10 \\times 10$, et non par $10 + 10$.` },
{ a: `10^${k + 1}`, m: 'Tu as compté les traits, y compris celui du départ. Compte plutôt les pas d\'un trait au suivant.' },
{ a: `10^${k - 1}`, m: 'Tu as compté seulement les traits placés entre les deux points. Compte les pas d\'un trait au suivant.' }
]
} : {
statement: `Sur cette échelle, chaque longueur est placée à son ordre de grandeur. En montant d'une graduation, on multiplie par $10$.${dessin}Une autre longueur est environ $${nb(10 ** j)}$ fois plus ${plus ? 'grande' : 'petite'} que celle qui est déjà placée. **Sur quelle graduation la placer ?**\n\n*(Répondre par une puissance de 10, par exemple \`10^15\`.)*`,
answer: `10^${but}`,
hint2: `$${nb(10 ** j)}$, c'est $10^{${j}}$ : combien de pas faut-il faire, et dans quel sens ?`,
solution: `$${nb(10 ** j)} = 10^{${j}}$ : il faut ${plus ? 'multiplier' : 'diviser'} $${j}$ fois par $10$, donc ${plus ? 'monter' : 'descendre'} de $${j}$ graduations.\n\nOn part de $10^{${seul[1]}}$ et on arrive à $10^{${but}}$.`,
fautes: [
{ a: `10^${seul[1] - sens * j}`, m: `Tu as compté le bon nombre de pas, mais dans l'autre sens. L'autre longueur est plus ${plus ? 'grande' : 'petite'}.` },
{ a: `10^${but - sens}`, m: 'Il manque un pas. On commence à compter à la graduation suivante, et non à celle du point.' },
{ a: `10^${but + sens}`, m: `Il y a un pas de trop. Combien de fois faut-il multiplier par $10$ pour obtenir $${nb(10 ** j)}$ ?` }
]
}));
},
() => {
const forme = rnd(0, 3), [a, b] = forme === 2 ? [rnd(2, 4), -rnd(1, 3)] : cherche(() => [rnd(3, 6), rnd(2, 5)], ([x, y]) => x > y), [c, e] = forme === 0 || forme === 3 ? [1, 1] : cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => x !== y), moins = forme === 3;
const T1 = c > 1 ? `${c} \\times 10^{${a}}` : `10^{${a}}`, T2 = e > 1 ? `${e} \\times 10^{${b}}` : `10^{${b}}`, A = c * 10 ** a, B = rond(e * 10 ** b), v = rond(moins ? A - B : A + B);
const autres = moins ? [{ a: `10^${a - b}`, m: 'Tu as soustrait les exposants : cela convient pour un quotient, pas pour une différence. Calcule chaque puissance, puis soustrais.' }] : [
{ a: [`10^${a + b}`, `${c + e}*10^${a + b}`, `${c * e}*10^${a + b}`].slice(c > 1 ? 1 : 0), m: 'Tu as ajouté les exposants : cela convient pour un produit, pas pour une somme. Calcule chaque terme, puis ajoute.' },
{ a: [`${c + e}*10^${a}`, `${c + e}*10^${b}`], m: c > 1 ? `Tu as ajouté $${c}$ et $${e}$, mais les puissances de $10$ sont différentes. Écris chaque terme en entier avant d'ajouter.` : 'Tu as compté deux fois la même puissance de $10$. Les deux termes sont différents : écris chacun d\'eux en entier avant d\'ajouter.' }
];
return exo({
title: 'Une somme de puissances de 10', skill: 'Calculer une somme ou une différence de puissances',
statement: `Donner l'écriture décimale de $A = ${T1} ${moins ? '-' : '+'} ${T2}$.`, answer: rep(v),
hint1: `C'est une ${moins ? 'différence' : 'somme'}, pas un ${moins ? 'quotient' : 'produit'} : on ne compte pas les facteurs. Calculer d'abord chaque terme.`,
hint2: `$${T1} = ${nb(A)}$. Calculer de même $${T2}$.`,
solution: `Les puissances se calculent d'abord : $${T1} = ${nb(A)}$ et $${T2} = ${nb(B)}$. On ${moins ? 'soustrait' : 'ajoute'} ensuite :\n$$${nb(A)} ${moins ? '-' : '+'} ${nb(B)} = ${nb(v)}$$\nDonc $A$ vaut $${nb(v)}$.`,
fautes: autres
});
},
() => {
const [quoi, col, liste, ordre] = pick([
['tailles', 'Taille (en m)', [['virus de la grippe', 1, -7], ['bactérie', 2, -6], ['levure', 5, -6], ['globule rouge', 7, -6], ['grain de pollen', 3, -5], ['paramécie', 2, -4], ['acarien', 3, -4], ['tardigrade', 5, -4]], 'de la plus petite à la plus grande'],
['diamètres', 'Diamètre (en m)', [['Lune', 3.5, 6], ['Mercure', 4.9, 6], ['Mars', 6.8, 6], ['Vénus', 1.2, 7], ['Terre', 1.3, 7], ['Neptune', 4.9, 7], ['Uranus', 5.1, 7], ['Saturne', 1.2, 8], ['Jupiter', 1.4, 8]], 'du plus petit au plus grand'],
['masses', 'Masse (en kg)', [['Lune', 7.3, 22], ['Mercure', 3.3, 23], ['Mars', 6.4, 23], ['Vénus', 4.9, 24], ['Terre', 6, 24], ['Uranus', 8.7, 25], ['Neptune', 1, 26], ['Saturne', 5.7, 26], ['Jupiter', 1.9, 27]], 'de la plus petite à la plus grande']
]);
const noms = (l) => l.map((x) => x[0]).join(', '), tri = (l, f) => l.slice().sort((x, y) => f(x) - f(y)), exact = (l) => tri(l, (x) => x[1] * 10 ** x[2]);
const L = cherche(() => { const l = tire(liste, 4), i = rnd(0, 3), fois = rnd(0, 1); return l.map((x, j) => (j === i ? [x[0], rond(fois ? x[1] * 10 : x[1] / 10), x[2] + (fois ? -1 : 1), 1] : x)); }, (l) => {
const E = l.filter((x) => !x[3]).map((x) => x[2]), bon = noms(exact(l));
return new Set(E).size < 3 && noms(tri(l, (x) => x[1])) !== bon && noms(tri(l, (x) => x[2] * 1000 + x[1])) !== bon;
});
const bon = exact(L), faible = L.find((x) => x[3]), parFacteur = tri(L, (x) => x[1]), parExposant = tri(L, (x) => x[2] * 1000 + x[1]), sansSigne = tri(L, (x) => -x[2] * 1000 + x[1]);
const egal = cherche(() => rnd(0, 2), (i) => rang(bon[i][1] * 10 ** bon[i][2]) === rang(bon[i + 1][1] * 10 ** bon[i + 1][2])), swap = bon.map((x, i) => (i === egal ? bon[i + 1] : i === egal + 1 ? bon[i - 1] : x));
const norme = (x) => { const v = x[1] * 10 ** x[2], n = rang(v); return sc(rond(v / 10 ** n), n); };
return qcm({
title: 'Ranger des mesures en notation scientifique', skill: 'Comparer et ranger des nombres en écriture scientifique',
statement: `Ces quatre ${quoi} viennent de documents différents.` + tableau([['Nom', col], ...L.map((x) => [x[0], `$${sc(x[1], x[2])}$`])]) + `**Dans quel ordre les ranger, ${ordre} ?**`,
bon: noms(bon),
faux: [
...melange([
[noms(parFacteur), 'Tu as rangé les facteurs écrits devant les puissances. Ce sont d\'abord les puissances de $10$ qui décident de l\'ordre.'],
[noms(parExposant), `Attention : $${sc(faible[1], faible[2])}$ n'est pas en écriture scientifique. Avant de comparer les exposants, écris tous les nombres sous la même forme.`],
...(L[0][2] < 0 ? [[noms(sansSigne), 'Tu as rangé les exposants sans tenir compte de leur signe. Entre $10^{-3}$ et $10^{-8}$, le plus petit est $10^{-8}$.']] : [])
]),
[noms(swap), 'Plusieurs de ces nombres ont la même puissance de $10$ en écriture scientifique. Pour eux, il faut comparer les facteurs.'],
[noms(bon.slice().reverse()), 'C\'est l\'ordre inverse. Relis la question : par quoi faut-il commencer ?']
],
hint1: 'Écrire d\'abord les quatre nombres en écriture scientifique : un seul chiffre avant la virgule, différent de $0$.',
hint2: `$${sc(faible[1], faible[2])} = ${norme(faible)}$. Comparer ensuite les exposants, puis les facteurs quand les exposants sont égaux.`,
solution: `Un seul nombre n'est pas en écriture scientifique (${faible[0]}) :\n$$${sc(faible[1], faible[2])} = ${norme(faible)}$$\nOn compare d'abord les exposants, puis les facteurs :\n\n${bon.map((x) => `• ${x[0]} : $${norme(x)}$`).join('\n')}`
});
}
],
3: [
() => {
const produit = rnd(0, 1), consigne = (x) => `Un seul de ces nombres peut être égal à $${x}$. **Lequel ?**\n\n*Un ordre de grandeur suffit : inutile de poser l'opération.*`;
const commun = { title: 'Un seul résultat possible', skill: 'Contrôler un résultat par un ordre de grandeur' };
if (produit) {
const pres = () => rond(rnd(2, 9) + pick([-0.2, -0.1, 0.1, 0.2])), [a, b] = cherche(() => [pres(), pres()], ([x, y]) => Math.round(x) !== Math.round(y)), p = -rnd(2, 4), n = rnd(3, 6);
const x = rond(a * 10 ** p), y = rond(b * 10 ** n), v = rond(x * y), u = Math.round(a), w = Math.round(b), e = p + n, approx = rond(u * w * 10 ** e);
return qcm(Object.assign(commun, {
statement: consigne(`${nb(x)} \\times ${nb(y)}`), bon: `$${nb(v)}$`,
faux: tire([-2, -1, 1, 2], 4).map((k) => [`$${nb(rond(v * 10 ** k))}$`, `Ce nombre est beaucoup trop ${k > 0 ? 'grand' : 'petit'}. Remplace chaque facteur par un seul chiffre et une puissance de $10$, puis calcule de tête.`]),
hint1: 'Remplacer chaque facteur par une valeur simple : un chiffre multiplié par une puissance de $10$.',
hint2: `$${nb(x)} \\approx ${sc(u, p)}$ et $${nb(y)} \\approx ${sc(w, n)}$. Multiplier les chiffres, puis les puissances de $10$.`,
solution: `On remplace chaque facteur par une valeur simple : $${nb(x)} \\approx ${sc(u, p)}$ et $${nb(y)} \\approx ${sc(w, n)}$.\n\n• Chiffres : $${u} \\times ${w} = ${u * w}$\n• Puissances : $10^{${p}} \\times 10^{${n}} = ${p10(e)}$\n\n${e ? `$${u * w} \\times ${p10(e)} = ${nb(approx)}$ : parmi` : 'Parmi'} les quatre nombres, seul $${nb(v)}$ est proche de $${nb(approx)}$.`
}));
}
const [c, f] = cherche(() => [rnd(2, 9), rnd(11, 49) / 10], ([x, y]) => x * y < 10 && y % 1), a = rond(c * f), n = rnd(6, 9), p = rnd(2, 4), bon = `$${sc(f, n + p)}$`;
return qcm(Object.assign(commun, {
statement: consigne(`\\dfrac{${sc(a, n)}}{${sc(c, -p)}}`), bon,
faux: [
[`$${sc(f, n - p)}$`, `Tu as retiré $${p}$ à l'exposant $${n}$. Or le dénominateur est plus petit que $1$ : le quotient est donc plus grand que le numérateur.`],
...melange([
[`$${sc(f, -n - p)}$`, 'Ce nombre est minuscule. Or on divise un très grand nombre par un nombre plus petit que $1$ : le résultat est encore plus grand.'],
[`$${sc(f, n * p)}$`, `Tu as multiplié $${n}$ par $${p}$. Diviser par une puissance d'exposant négatif, c'est multiplier par son inverse : on compte ensuite tous les facteurs $10$.`],
[`$${sc(f, p - n)}$`, 'Ce nombre est plus petit que $1$. Or on divise un très grand nombre par un nombre plus petit que $1$ : le résultat est encore plus grand.']
])
],
hint1: `Le dénominateur est-il plus grand ou plus petit que $1$ ? Que peut-on en déduire pour le quotient ?`,
hint2: `Diviser par $10^{-${p}}$, c'est multiplier par son inverse, $10^{${p}}$.`,
solution: `Le dénominateur est plus petit que $1$ : le quotient est plus grand que $${sc(a, n)}$. Cela écarte déjà les nombres trop petits.\n\nDiviser par $10^{-${p}}$ revient à multiplier par $10^{${p}}$ :\n$$\\frac{${nb(a)}}{${c}} \\times 10^{${n}} \\times 10^{${p}} = ${sc(f, n + p)}$$`
}));
},
() => {
const [atome, a, n, objet, il, lo, hi] = pick([['de fer', 9.3, -23, 'Un clou en fer pur', 'il', 1, 8], ['d\'aluminium', 4.5, -23, 'Une feuille d\'aluminium pur', 'elle', 2, 15], ['d\'or', 3.3, -22, 'Une bague en or pur', 'elle', 2, 9], ['d\'argent', 1.8, -22, 'Une cuillère en argent pur', 'elle', 20, 60],
['de carbone', 2, -23, 'Un diamant, fait de carbone pur,', 'il', 0.1, 2], ['de plomb', 3.4, -22, 'Un poids de pêche en plomb pur', 'il', 2, 40], ['de zinc', 1.1, -22, 'Une plaque de zinc pur', 'elle', 5, 90]]);
const [k, j] = cherche(() => [pick([1.5, 2, 3, 4, 5, 6, 7, 8, 9]), rnd(21, 23)], ([x, y]) => { const g = a * x * 10 ** (n + y); return g >= lo && g <= hi; });
const m = rond(a * k * 10 ** (n + j)), compter = rnd(0, 1), atomeEst = `La masse d'un atome ${atome} est d'environ $${sc(a, n)}$ g.`, r = rang(m / a), q = rond(m / a), dix = p10(n + j);
return exo(Object.assign({
title: 'Compter des atomes', skill: 'Choisir l\'opération et calculer avec des puissances de 10',
hint1: 'Tous les atomes de l\'objet ont la même masse. Quel lien y a-t-il entre la masse d\'un atome, le nombre d\'atomes et la masse de l\'objet ?'
}, compter ? {
statement: `${atomeEst} ${objet} a une masse de $${nb(m)}$ g.\n\n**Combien d'atomes contient-${il} environ ?** Donner l'écriture scientifique du résultat.\n\n*(Saisir par exemple \`4,2*10^5\`.)*`,
answer: `${rep(k)}*10^${j}`, acceptedAnswers: [`${rep(k)}*10^${j} atomes`],
hint2: `On cherche combien de fois $${sc(a, n)}$ g est contenu dans $${nb(m)}$ g : c'est une division.`,
solution: `On cherche combien de fois la masse d'un atome est contenue dans celle de l'objet : on divise.\n$$\\frac{${nb(m)}}{${sc(a, n)}} = \\frac{${nb(m)}}{${nb(a)}} \\times 10^{${-n}}$$\nOr $${nb(m)} \\div ${nb(a)} = ${nb(q)}$ : il y a environ $${nb(q)} \\times 10^{${-n}}$ atomes${r ? `, soit $${sc(k, j)}$ en écriture scientifique` : ''}.`,
fautes: [
{ a: [`${rep(rond(m * a))}*10^${n}`, `${rep(q)}*10^${n}`], m: 'Ton résultat est plus petit que $1$, alors que l\'objet contient énormément d\'atomes. Faut-il multiplier ou diviser les deux masses ? Vérifie aussi le signe de l\'exposant.' },
...(r ? [{ a: `${rep(k)}*10^${-n}`, m: `Tu as remplacé $${nb(q)}$ par $${nb(k)}$ sans changer la puissance de $10$ : la valeur du nombre n'est plus la même.` }] : [])
]
} : {
statement: `${atomeEst} ${objet} contient environ $${sc(k, j)}$ atomes.\n\n**Quelle est sa masse, en grammes ?** Donner l'écriture décimale du résultat.`,
answer: rep(m),
hint2: `Il y a $${sc(k, j)}$ atomes de $${sc(a, n)}$ g chacun : c'est une multiplication.`,
solution: `Tous les atomes ont la même masse : on multiplie cette masse par le nombre d'atomes.\n\n• Nombres : $${nb(k)} \\times ${nb(a)} = ${nb(rond(k * a))}$\n• Puissances : $10^{${j}} \\times 10^{${n}} = ${dix}$\n\n${n + j ? `$${nb(rond(k * a))} \\times ${dix} = ${nb(m)}$ : la` : 'La'} masse de l'objet est d'environ $${nb(m)}$ g.`,
fautes: [
{ a: `${rep(Number((k / a).toFixed(2)))}*10^${j - n}`, m: 'Tu as divisé. Or chaque atome apporte la même masse : on la prend autant de fois qu\'il y a d\'atomes.' },
{ a: `${rep(rond(k * a))}*10^${j - n}`, m: 'Ton résultat est gigantesque. Vérifie le signe de l\'exposant dans la masse d\'un atome : multiplier par cette puissance rend le nombre plus petit.' }
]
}));
},
() => {
const [debut, surface, tout, le] = pick([['Des nénuphars poussent sur un étang.', 'La surface qu\'ils couvrent', 'l\'étang est entièrement couvert', 'de l\'étang'], ['Une algue se développe dans un bassin.', 'La surface qu\'elle couvre', 'le bassin est entièrement couvert', 'du bassin'], ['Une moisissure pousse sur une tranche de pain.', 'La surface qu\'elle couvre', 'la tranche est entièrement couverte', 'de la tranche']]);
const b = pick([2, 2, 3]), verbe = b === 2 ? 'double' : 'triple', arriere = rnd(0, 1);
const commun = { title: 'Une croissance très rapide', skill: 'Utiliser les puissances dans une évolution répétée' };
if (arriere) {
const k = b === 2 ? rnd(2, 5) : rnd(2, 3), v = b ** k, D = cherche(() => (b === 2 ? rnd(12, 30) : rnd(9, 18)), (x) => x - k !== v);
return exo(Object.assign(commun, {
statement: `${debut} ${surface} **${verbe} chaque jour**. Au bout de $${D}$ jours, ${tout}.\n\n**Au bout de combien de jours la surface couverte n'était-elle que $\\dfrac{1}{${v}}$ de celle ${le} ?**`,
answer: String(D - k),
hint1: `Quand on avance d'un jour, la surface est multipliée par $${b}$. Que se passe-t-il quand on recule d'un jour ?`,
hint2: `En reculant d'un jour, on divise par $${b}$. Combien de fois faut-il diviser par $${b}$ pour arriver à $\\dfrac{1}{${v}}$ ?`,
solution: `En reculant d'un jour, on divise la surface par $${b}$.\n\nOr $\\dfrac{1}{${v}} = \\dfrac{1}{${b}^{${k}}}$ : il faut diviser $${k}$ fois par $${b}$, donc reculer de $${k}$ jours. $${D} - ${k} = ${D - k}$ : c'était au bout de $${D - k}$ jours.`,
fautes: nets(D - k, [
{ a: [1, 2, ...(D > v ? [0] : [])].map((i) => arrondi(D / v, i)), m: `Tu as divisé la durée par $${v}$. Or la surface n'est pas proportionnelle au temps : elle ${verbe} chaque jour.` },
...(D > v ? [{ a: String(D - v), m: `Tu as retiré $${v}$ jours. En reculant d'un seul jour, on divise déjà la surface par $${b}$ : compte plutôt ces divisions.` }] : []),
{ a: String(k), m: 'C\'est le nombre de jours à remonter depuis la fin. La question porte sur la durée écoulée depuis le début.' }
])
}));
}
const i = rnd(2, 9), k = b === 2 ? rnd(4, 8) : rnd(3, 5), j = i + k, v = b ** k, F = Array(k).fill(b).join(' \\times ');
return exo(Object.assign(commun, {
statement: `${debut} ${surface} **${verbe} chaque jour**.\n\n**Par combien cette surface est-elle multipliée entre le jour $${i}$ et le jour $${j}$, à la même heure ?**`,
answer: String(v), acceptedAnswers: [`${v} fois`],
hint1: `D'un jour au suivant, on multiplie par $${b}$. Combien de fois recommence-t-on entre le jour $${i}$ et le jour $${j}$ ?`,
hint2: `Il y a $${j} - ${i} = ${k}$ jours d'écart. Écrire le produit de tous les facteurs $${b}$.`,
solution: `Du jour $${i}$ au jour $${j}$, il y a $${j} - ${i} = ${k}$ jours d'écart. Chaque jour, on multiplie par $${b}$ :\n$$${k > 6 ? '' : `${F} = `}${b}^{${k}} = ${v}$$\nLa surface est multipliée par $${v}$.`,
fautes: nets(v, [
{ a: String(b * k), m: `Tu as multiplié $${b}$ par le nombre de jours. Chaque jour, on multiplie de nouveau par $${b}$ : c'est un produit de facteurs égaux.` },
{ a: String(k), m: `C'est le nombre de jours écoulés. Chaque jour, la surface est multipliée par $${b}$ : que devient-elle après deux jours ?` },
{ a: String(b ** (k + 1)), m: `Tu as compté un jour de trop. Du jour $${i}$ au jour $${i + 1}$, on multiplie une seule fois par $${b}$.` },
{ a: String(b ** (k - 1)), m: `Il manque un jour. Du jour $${i}$ au jour $${i + 1}$, on multiplie déjà une fois par $${b}$.` }
])
}));
}
],
4: [
() => {
const [b, U] = pick([[2, [2, 4, 8, 6]], [3, [3, 9, 7, 1]], [7, [7, 9, 3, 1]], [8, [8, 4, 2, 6]], [3, [3, 9, 7, 1]], [7, [7, 9, 3, 1]], [4, [4, 6]], [9, [9, 1]]]), t = U.length, n = rnd(Math.ceil(16 / Math.log10(b)) + 1, 99), r = n % t, q = Math.floor(n / t), u = U[(n - 1) % t];
const suite = `$${U.join('$, $')}$`, rang1 = ['premier', 'deuxième', 'troisième'][r - 1];
return exo({
title: 'Défi : le chiffre des unités d\'une grande puissance', skill: 'Trouver une régularité dans les puissances d\'un nombre',
statement: `Le nombre $${b}^{${n}}$ s'écrit avec $${Math.floor(n * Math.log10(b)) + 1}$ chiffres : une calculatrice de collège ne les affiche pas tous.\n\n**Quel est son chiffre des unités ?**`,
answer: String(u),
hint1: `Calculer $${b}^2$, $${b}^3$, $${b}^4$, $${b}^5$ et $${b}^6$, puis noter seulement leur chiffre des unités. Que remarque-t-on ?`,
hint2: `Les chiffres des unités reviennent de $${t}$ en $${t}$. Diviser l'exposant $${n}$ par $${t}$ et regarder le reste.`,
solution: `Pour passer d'une puissance à la suivante, on multiplie par $${b}$ : le nouveau chiffre des unités ne dépend que du précédent. On obtient ${suite}, puis de nouveau $${U[0]}$ : la liste se répète de $${t}$ en $${t}$.\n\n${r ? `$${n} = ${t} \\times ${q} + ${r}$ : après $${q}$ listes complètes, on prend le ${rang1} chiffre de la liste.` : `$${n} = ${t} \\times ${q}$ : on s'arrête à la fin d'une liste complète, sur son dernier chiffre.`} Le chiffre des unités de $${b}^{${n}}$ est $${u}$.`,
fautes: [
{ a: U.filter((x) => x !== u).map(String), m: `Ce chiffre est bien dans la liste qui se répète, mais pas à ce rang. Vérifie le reste de la division de $${n}$ par $${t}$.` },
{ a: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => !U.includes(x)).map(String), m: `Aucune puissance de $${b}$ d'exposant positif ne se termine par ce chiffre. Calcule les premières et observe leur dernier chiffre.` }
]
});
},
() => {
const [objet, cm] = pick([['une bille de $1{,}4$ cm', 1.4], ['une balle de $2{,}8$ cm', 2.8], ['une balle de $7$ cm', 7], ['une boule de $14$ cm', 14], ['un ballon de $28$ cm', 28], ['un ballon de $70$ cm', 70]]), F = Math.round(1.4e9 / (cm / 100)), f = rang(F), g = rond(F / 10 ** f), facteur = g === 1 ? `10^{${f}}` : sc(g, f);
const loin = rnd(0, 1), [astre, a, n] = loin ? pick([['Mercure', 5.8, 10], ['Vénus', 1.1, 11], ['La Terre', 1.5, 11], ['Mars', 2.3, 11], ['Jupiter', 7.8, 11], ['Saturne', 1.4, 12], ['Uranus', 2.9, 12], ['Neptune', 4.5, 12]]) : pick([['Mars', 6.8, 6], ['La Terre', 1.3, 7], ['Neptune', 4.9, 7], ['Uranus', 5.1, 7], ['Saturne', 1.2, 8], ['Jupiter', 1.4, 8]]);
const m = rond(a * 10 ** n / F), v = loin ? m : rond(m * 1000), quotient = rond(a / g), nom = astre === 'La Terre' ? 'la Terre' : astre, dm = rond(cm / 100), e = rang(dm);
return exo({
title: 'Défi : le système solaire en modèle réduit', skill: 'Utiliser une échelle avec des puissances de 10',
statement: `Dans une maquette du système solaire, toutes les longueurs réelles sont divisées par le même nombre. Le Soleil a un diamètre d'environ $1{,}4 \\times 10^9$ m. Sur la maquette, c'est ${objet} de diamètre.\n\n${loin ? `${astre} est à environ $${sc(a, n)}$ m du Soleil. **À quelle distance du Soleil, en mètres, faut-il placer cette planète sur la maquette ?**` : `${astre} a un diamètre d'environ $${sc(a, n)}$ m. **Quel est, en millimètres, le diamètre de cette planète sur la maquette ?**`}\n\n*(Calculer avec ces valeurs, sans arrondir.)*`,
answer: rep(v),
hint1: 'Commencer par le Soleil : par quel nombre son diamètre a-t-il été divisé ? Attention aux unités.',
hint2: `$${nb(cm)}$ cm $= ${sc(rond(dm / 10 ** e), e)}$ m. Diviser $1{,}4 \\times 10^9$ par ce nombre, puis faire la même réduction pour ${nom}.`,
solution: `**Le nombre par lequel on divise.** $${nb(cm)}$ cm $= ${sc(rond(dm / 10 ** e), e)}$ m et\n$$\\frac{1{,}4 \\times 10^{9}}{${sc(rond(dm / 10 ** e), e)}} = ${facteur}$$\n**${loin ? 'La distance' : 'Le diamètre'}.** On divise par ce même nombre :\n$$\\frac{${sc(a, n)}}{${facteur}} = ${nb(quotient)}${fois10(n - f)}$$\n${loin ? `Il faut placer cette planète à $${nb(v)}$ m du Soleil.` : `Le diamètre est de $${nb(m)}$ m, soit $${nb(v)}$ mm.`}`,
fautes: nets(rep(v), [
{ a: rep(rond(v * 100)), m: 'Ton résultat est cent fois trop grand. As-tu converti en mètres le diamètre du Soleil de la maquette ?' },
...(loin ? [] : [{ a: rep(m), m: 'C\'est le diamètre en mètres. Relis l\'unité demandée.' }, { a: rep(rond(m * 100)), m: 'C\'est le diamètre en centimètres. Relis l\'unité demandée.' }])
])
});
},
() => {
const forme = rnd(0, 3), a = rnd(12, 40);
const [p, x, y, s] = forme === 0 ? pick([[2, 1, 1, 1], [3, 1, 1, 1], [5, 1, 1, 1]]) : forme === 1 ? [2, 1, 1, 2] : forme === 2 ? pick([[2, 3, 5, 3], [2, 7, 9, 4], [2, 5, 11, 4], [3, 2, 7, 2], [3, 4, 5, 2], [5, 2, 3, 1], [5, 11, 14, 2]]) : [pick([2, 3, 5, 10]), 0, 0, -1];
const P = `${p}^{${a}}`, prec = `${p}^{${a - 1}}`, nombre = forme === 0 ? p : 4, k = a + s;
const A = forme < 2 ? Array(nombre).fill(P).join(' + ') : forme === 2 ? `${x} \\times ${P} + ${y} \\times ${P}` : `${P} - ${p === 2 ? '' : `${p - 1} \\times `}${prec}`;
const total = forme < 2 ? nombre : x + y, mots = { 2: 'Deux', 3: 'Trois', 4: 'Quatre', 5: 'Cinq' };
return exo({
title: 'Défi : une puissance cachée dans une somme', skill: 'Transformer une somme de puissances en un produit',
statement: `On écrit $A = ${A}$ sous la forme $${p}^k$. **Donner la valeur de $k$.**`,
answer: String(k),
hint1: forme === 3 ? `C'est une différence : on ne soustrait pas les exposants. Écrire $${P}$ comme un produit qui contient $${prec}$.` : `C'est une somme : on n'ajoute pas les exposants. Combien de fois le nombre $${P}$ apparaît-il en tout ?`,
hint2: forme === 3 ? `$${P} = ${p} \\times ${prec}$ : on en retire $${p === 2 ? '' : `${p - 1} \\times `}${prec}$. Combien de fois $${prec}$ reste-t-il ?` : `Il y a $${total}$ fois $${P}$, donc $A = ${total} \\times ${P}$. ${s > 1 ? `Écrire $${total}$ avec des facteurs $${p}$.` : `Combien de facteurs $${p}$ ce produit contient-il ?`}`,
solution: forme === 3 ? `$${P} = ${p} \\times ${prec}$. On retire ${p === 2 ? 'une fois' : `$${p - 1}$ fois`} $${prec}$ : il reste une fois $${prec}$.\n\nDonc $A = ${prec}$ et $k = ${k}$.` : `${forme < 2 ? `${mots[nombre]} termes égaux à $${P}$, c'est $${total}$ fois $${P}$` : `$${x}$ fois $${P}$ et encore $${y}$ fois $${P}$, c'est $${total}$ fois $${P}$`} :\n$$${total} \\times ${P} = ${s > 1 ? `${p}^{${s}} \\times ${P} = ` : ''}${p}^{${k}}$$\nIl y a $${s} + ${a} = ${k}$ facteurs $${p}$, donc $k = ${k}$.`,
fautes: [entiere(p), ...nets(k, forme === 3 ? [
{ a: '1', m: 'Tu as soustrait les exposants. Cela convient pour un quotient, pas pour une différence.' },
{ a: String(a), m: `$${P}$ est le premier terme. On lui retire un nombre : le résultat est plus petit.` }
] : [
{ a: String(a * (forme < 2 ? nombre : 2)), m: 'Tu as ajouté les exposants. Cela convient pour un produit de puissances, pas pour une somme.' },
{ a: String(a), m: `C'est l'exposant de $${P}$ seul. Or $A$ contient plusieurs fois ce nombre : il est plus grand.` },
...(total !== s ? [{ a: String(a + total), m: `Tu as ajouté $${total}$ à l'exposant. Il y a bien $${total}$ fois $${P}$, mais $${total}$ n'est pas $${p}^{${total}}$ : combien de facteurs $${p}$ contient-il ?` }] : [])
])]
});
},
() => {
const [duree, J] = pick([['d\'une journée', 1], ['d\'une semaine', 7], ['d\'une année', 365], ['de dix années', 3650], ['d\'un siècle', 36500]]), S = J * 86400;
const t = cherche(() => pick([0.1, 0.2, 0.5, 2, 3, 4, 5, 10]), (y) => S / y / 10 ** rang(S / y) > 1.1), x = rond(S / t), r = rang(x), n = r + 1, arr = Math.round(x / 10 ** (r - 1)) / 10;
return exo({
title: 'Défi : un cadenas assez long', skill: 'Comparer une puissance de 10 et une durée',
statement: `Un cadenas s'ouvre avec un code formé de chiffres de $0$ à $9$. Un robot essaie tous les codes possibles, l'un après l'autre. Chaque essai dure $${nb(t)}$ s.\n\n**Combien de chiffres le code doit-il avoir, au minimum, pour que le robot ait besoin de plus ${duree} pour tout essayer ?**${S > 1e7 ? '\n\n*(On compte $365$ jours par année.)*' : ''}`,
answer: String(n), acceptedAnswers: [`${n} chiffres`],
hint1: 'Avec $2$ chiffres, il y a $100$ codes, de $00$ à $99$. Combien y en a-t-il avec $3$ chiffres ? Avec $n$ chiffres ?',
hint2: `Convertir la durée en secondes, puis chercher combien de codes le robot essaie pendant ce temps.`,
solution: `**Le délai, en secondes.** Une journée dure $24 \\times 3\\,600 = 86\\,400$ s.${J > 1 ? ` Pour $${nb(J)}$ jours :\n$$${nb(J)} \\times 86\\,400 = ${nb(S)}$$\n` : '\n\n'}**Les essais.** On divise le délai par la durée d'un essai :\n$$\\frac{${nb(S)}}{${nb(t)}} = ${nb(x)}$$\nPendant ce temps, le robot essaie $${nb(x)}$ codes, ${rond(arr * 10 ** r) === x ? 'soit' : 'soit environ'} $${sc(arr, r)}$.\n\n**Les codes.** Avec $n$ chiffres, il y a $10^n$ codes. Or $10^{${r}}$ est plus petit que ce nombre d'essais, et $10^{${n}}$ est plus grand : il faut au moins $${n}$ chiffres.`,
fautes: [
{ a: [n - 1, n - 2].filter((i) => i > 0).map(String), m: 'Avec ce nombre de chiffres, le robot a tout essayé avant la fin du délai.' },
{ a: [n + 1, n + 2].map(String), m: 'Ce code est assez long, mais un code plus court suffit déjà : on cherche le nombre minimum de chiffres.' },
{ a: /^\s*10\s*\^/, m: 'C\'est un nombre de codes. On demande le nombre de chiffres du code.' }
]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["N3"] = "4f615e";
