// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/4N2.js, js/familles/4N1.js, js/familles/4N3.js, js/familles/4N4.js, js/familles/4N5.js, js/familles/4G1.js, js/familles/4G2.js, js/familles/4G3.js, js/familles/4G4.js, js/familles/4D1.js, js/familles/4D2.js, js/familles/4P1.js, js/familles/4P2.js, js/familles/4A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4P2(tier = 1, mastery = 0) {
return this._h4_run('4P2', tier, mastery);
},
_h4_svgGrid(pts, polys = [], xmin = -6, xmax = 6, ymin = -5, ymax = 5) {
const u = 22, W = (xmax - xmin) * u, H = (ymax - ymin) * u;
const X = x => (x - xmin) * u, Y = y => (ymax - y) * u;
let s = `<svg viewBox="-20 -20 ${W + 40} ${H + 40}" width="${Math.min(360, W + 40)}" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Repère quadrillé">`;
for (let x = xmin; x <= xmax; x++) s += `<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}" stroke="#cbd5e1" stroke-width="${x === 0 ? 1.6 : 0.6}"/>`;
for (let y = ymin; y <= ymax; y++) s += `<line x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}" stroke="#cbd5e1" stroke-width="${y === 0 ? 1.6 : 0.6}"/>`;
if (xmin <= 0 && xmax >= 0 && ymin <= 0 && ymax >= 0) {
s += `<text x="${X(0) - 10}" y="${Y(0) + 13}" font-size="11" fill="#64748b">0</text><text x="${X(1) - 3}" y="${Y(0) + 13}" font-size="11" fill="#64748b">1</text><text x="${X(0) - 10}" y="${Y(1) + 4}" font-size="11" fill="#64748b">1</text>`;
}
for (const pl of polys) {
const d = pl.p.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ');
s += `<${pl.closed ? 'polygon' : 'polyline'} points="${d}" fill="${pl.fill || 'none'}" stroke="${pl.c || '#2563eb'}" stroke-width="2"${pl.dash ? ' stroke-dasharray="5 4"' : ''}/>`;
}
for (const p of pts) {
s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.5" fill="${p.c || '#0f172a'}"/><text x="${X(p.x) + 5}" y="${Y(p.y) - 6}" font-size="14" font-weight="bold" fill="${p.c || '#0f172a'}">${p.n}</text>`;
}
return s + '</svg>';
},
_h4_svgCurve(pts, xs, ys, xLabel = 'x', yLabel = 'y') {
const W = 300, H = 210, ml = 34, mb = 24, mt = 10, mr = 14;
const X = x => ml + (x - xs.min) / (xs.max - xs.min) * (W - ml - mr);
const Y = y => H - mb - (y - ys.min) / (ys.max - ys.min) * (H - mb - mt);
const fmt = v => String(v).replace('.', ',');
let s = `<svg viewBox="0 0 ${W} ${H}" width="320" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Représentation graphique">`;
for (let x = xs.min; x <= xs.max + 1e-9; x += xs.step) s += `<line x1="${X(x)}" y1="${Y(ys.min)}" x2="${X(x)}" y2="${Y(ys.max)}" stroke="#e2e8f0"/><text x="${X(x)}" y="${H - 8}" font-size="10" text-anchor="middle" fill="#475569">${fmt(+x.toFixed(4))}</text>`;
for (let y = ys.min; y <= ys.max + 1e-9; y += ys.step) s += `<line x1="${X(xs.min)}" y1="${Y(y)}" x2="${X(xs.max)}" y2="${Y(y)}" stroke="#e2e8f0"/><text x="${ml - 4}" y="${Y(y) + 3}" font-size="10" text-anchor="end" fill="#475569">${fmt(+y.toFixed(4))}</text>`;
s += `<line x1="${X(xs.min)}" y1="${Y(ys.min)}" x2="${X(xs.max)}" y2="${Y(ys.min)}" stroke="#334155" stroke-width="1.4"/><line x1="${X(xs.min)}" y1="${Y(ys.min)}" x2="${X(xs.min)}" y2="${Y(ys.max)}" stroke="#334155" stroke-width="1.4"/>`;
if (xs.min < 0 && xs.max > 0) s += `<line x1="${X(0)}" y1="${Y(ys.min)}" x2="${X(0)}" y2="${Y(ys.max)}" stroke="#334155" stroke-width="1.2"/>`;
if (ys.min < 0 && ys.max > 0) s += `<line x1="${X(xs.min)}" y1="${Y(0)}" x2="${X(xs.max)}" y2="${Y(0)}" stroke="#334155" stroke-width="1.2"/>`;
s += `<polyline points="${pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.4"/>`;
s += `<text x="${W - 4}" y="${Y(ys.min) - 4}" font-size="11" text-anchor="end" fill="#0f172a">${xLabel}</text><text x="${ml + 4}" y="${mt + 8}" font-size="11" fill="#0f172a">${yLabel}</text>`;
return s + '</svg>';
},
_h4_cfg4P2() {
const IMG = 'Pour calculer la valeur obtenue à partir d\'une formule, on remplace $x$ par la valeur de départ (entre parenthèses si elle est négative) et on respecte les priorités opératoires.';
const ANT = 'Pour retrouver une valeur de départ, on remplace $y$ par la valeur obtenue dans la formule et on résout l\'équation ; dans un tableau de valeurs, on repère la colonne correspondante.';
const PROG = 'Un programme de calcul s\'effectue étape par étape, dans l\'ordre ; chaque étape porte sur le résultat de l\'étape précédente.';
return {
bw: [2.5, 2, 2, 2],
h2: IMG,
patch: [
[/Calcul direct à partir d'une formule/, { h1: 'Remplace la lettre par le nombre donné, puis effectue d\'abord la multiplication.', h2: IMG }],
[/Formule avec soustraction/, { h1: 'Après avoir remplacé $x$, la multiplication passe avant la soustraction.', h2: IMG }],
[/Formule et valeur de départ négative/, { h1: 'Remplace $x$ par le nombre négatif entre parenthèses, applique la règle des signes au produit, puis ajoute.', h2: IMG }],
[/Formule avec un carré/, { h1: 'Le carré ne porte que sur $x$ : calcule-le d\'abord, puis multiplie par le coefficient.', h2: `${IMG} Les puissances passent avant les multiplications.` }],
[/Programme de calcul : résultat obtenu/, { h1: 'Suis le programme dans l\'ordre : la multiplication porte sur le résultat de l\'addition (pense aux parenthèses).', h2: PROG }],
[/Programme de calcul à deux opérations/, { h1: 'Effectue les deux étapes du programme dans l\'ordre où elles sont écrites.', h2: PROG }],
[/Lecture dans un tableau/, { h1: 'Dans un tableau de valeurs, la valeur obtenue se lit sous la valeur de départ, sur la ligne des $y$.', h2: 'Dans un tableau de valeurs, la première ligne contient les valeurs de départ $x$, la seconde les valeurs obtenues $y$.' }],
[/Carré d'un nombre négatif dans une formule/, { h1: 'Remplace $x$ par le nombre négatif entre parenthèses : le carré d\'un nombre négatif est positif.', h2: `${IMG} Attention : $(-a)^2 = a^2$ alors que $-a^2$ est négatif.` }],
[/parenthèse et carré/, { h1: 'Calcule d\'abord la parenthèse, puis le carré, et ajoute en dernier.', h2: `${IMG} Ordre : parenthèses, puissances, puis additions.` }],
[/Retrouver une valeur de départ$/, { h1: 'Remplace $y$ par la valeur donnée : tu obtiens une équation d\'inconnue $x$ à résoudre.', h2: ANT }],
[/Valeur de départ avec soustraction/, { h1: 'Écris l\'équation « formule = valeur donnée », puis isole $x$ en commençant par le nombre soustrait.', h2: ANT }],
[/Lire une valeur de départ dans un tableau/, { h1: 'Cette fois, cherche le nombre sur la ligne des $y$, puis remonte sur la ligne des $x$.', h2: ANT }],
[/Valeur de départ qui donne 0/, { h1: 'Écris l\'équation « formule = 0 », puis isole $x$.', h2: ANT }]
]
};
},
_h4_base4P2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const vtype = this.randChoice(['image_ax_b', 'image_ax_sub_b', 'image_neg_x', 'image_mapping']);
if (vtype === 'image_ax_b') {
const a = this.randInt(2, 6);
const b = this.randInt(1, 9);
const x = this.randInt(2, 6);
const ans = a * x + b;
return {
chapterId: '4P2',
tier: 1,
title: "Calcul direct à partir d'une formule (4ème)",
statement: `On donne la formule $y = ${a}x + ${b}$.\n**Calculer la valeur de $y$ pour $x = ${x}$ :**`,
type: "exact",
answer: String(ans),
hint1: `Remplace $x$ par ${x} dans la formule : $${a} \\times ${x} + ${b}$.`,
solution: `$$y = ${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${ans}$$`
};
} else if (vtype === 'image_ax_sub_b') {
const a = this.randInt(2, 5);
const b = this.randInt(1, 8);
const x = this.randInt(3, 7);
const ans = a * x - b;
return {
chapterId: '4P2',
tier: 1,
title: "Formule avec soustraction (4ème)",
statement: `On donne la formule $y = ${a}x - ${b}$.\n**Quelle valeur de $y$ obtient-on pour $x = ${x}$ ?**`,
type: "exact",
answer: String(ans),
hint1: `Calcule d'abord $${a} \\times ${x}$, puis soustrais $${b}$.`,
solution: `$$y = ${a} \\times ${x} - ${b} = ${a * x} - ${b} = ${ans}$$`
};
} else if (vtype === 'image_neg_x') {
const a = this.randInt(2, 4);
const b = this.randInt(5, 12);
const x = -this.randInt(1, 4);
const ans = a * x + b;
return {
chapterId: '4P2',
tier: 1,
title: "Formule et valeur de départ négative (4ème)",
statement: `On donne la formule $y = ${a}x + ${b}$.\n**Quelle valeur de $y$ obtient-on si la valeur de départ est $x = ${x}$ ?**`,
type: "exact",
answer: String(ans),
hint1: `Multiplie d'abord $${a}$ par $(${x})$ (attention à la règle des signes), puis ajoute $${b}$.`,
solution: `$$y = ${a} \\times (${x}) + ${b} = ${a * x} + ${b} = ${ans}$$`
};
} else {
const a = this.randInt(2, 5);
const x = this.randInt(2, 6);
const ans = a * x * x;
return {
chapterId: '4P2',
tier: 1,
title: "Formule avec un carré (4ème)",
statement: `La formule $y = ${a}x^2$ donne $y$ en fonction de $x$.\n**Calculer la valeur de $y$ pour $x = ${x}$ :**`,
type: "exact",
answer: String(ans),
hint1: `Calcule d'abord le carré de $${x}$ ($${x}^2 = ${x * x}$), puis multiplie par $${a}$.`,
solution: `$$y = ${a} \\times ${x}^2 = ${a} \\times ${x * x} = ${ans}$$`
};
}
} else if (t === 2) {
const vtype = this.randChoice(['prog_add_mult', 'prog_mult_sub', 'table_reading', 'quad_neg', 'quad_sum_sq']);
if (vtype === 'prog_add_mult') {
const a = this.randInt(2, 5);
const b = this.randInt(1, 6);
const x = this.randInt(2, 6);
const ans = (x + b) * a;
return {
chapterId: '4P2',
tier: 2,
title: "Programme de calcul : résultat obtenu (4ème)",
statement: `On donne le programme : « Choisir un nombre, ajouter $${b}$, multiplier le résultat par $${a}$ ».\n**Quel résultat obtient-on pour le nombre de départ $${x}$ ?**`,
type: "exact",
answer: String(ans),
hint1: `Calcul : $(${x} + ${b}) \\times ${a}$.`,
solution: `$$(${x} + ${b}) \\times ${a} = ${x + b} \\times ${a} = ${ans}$$`
};
} else if (vtype === 'prog_mult_sub') {
const a = this.randInt(3, 6);
const b = this.randInt(2, 7);
const x = this.randInt(3, 8);
const ans = a * x - b;
return {
chapterId: '4P2',
tier: 2,
title: "Programme de calcul à deux opérations (4ème)",
statement: `Programme de calcul : « Prendre un nombre, le multiplier par $${a}$, puis soustraire $${b}$ ».\n**Si le nombre choisi est $${x}$, quel résultat fournit le programme ?**`,
type: "exact",
answer: String(ans),
hint1: `Calcul : $${a} \\times ${x} - ${b}$.`,
solution: `$$${a} \\times ${x} - ${b} = ${a * x} - ${b} = ${ans}$$`
};
} else if (vtype === 'quad_neg') {
const x = this.randInt(-5, -2);
const c = this.randInt(2, 8);
const ans = x * x - c;
return {
chapterId: '4P2',
tier: 2,
title: "Carré d'un nombre négatif dans une formule (4ème)",
statement: `On donne la formule $y = x^2 - ${c}$.\n**Calculer la valeur de $y$ pour $x = ${x}$ :**`,
type: "exact",
answer: String(ans),
hint1: `Attention au carré : $(${x})^2 = ${x * x}$.`,
solution: `$$y = (${x})^2 - ${c} = ${x * x} - ${c} = ${ans}$$`
};
} else if (vtype === 'quad_sum_sq') {
const a = this.randInt(1, 4);
const x = -this.randInt(2, 6);
const b = this.randInt(2, 7);
const ans = (x + a) * (x + a) + b;
return {
chapterId: '4P2',
tier: 2,
title: "Formule avec parenthèse et carré (4ème)",
statement: `On donne la formule $y = (x + ${a})^2 + ${b}$.\n**Calculer la valeur de $y$ pour $x = ${x}$ :**`,
type: "exact",
answer: String(ans),
hint1: `Calcule d'abord l'intérieur de la parenthèse : $${x} + ${a} = ${x + a}$. Élève au carré, puis ajoute $${b}$.`,
solution: `$$y = (${x} + ${a})^2 + ${b} = (${x + a})^2 + ${b} = ${(x + a) * (x + a)} + ${b} = ${ans}$$`
};
} else {
const xList = [-2, 0, 1, 3, 5];
const a = this.randInt(2, 4);
const b = this.randInt(1, 5);
const yList = xList.map(v => a * v + b);
const idxTarget = this.randInt(0, xList.length - 1);
const xTarget = xList[idxTarget];
const yTarget = yList[idxTarget];
return {
chapterId: '4P2',
tier: 2,
title: "Lecture dans un tableau de valeurs (4ème)",
statement: `Voici un extrait d'un tableau de valeurs :\n\n| $x$ | ${xList.join(' | ')} |\n|---|${xList.map(() => '---').join('|')}|\n| $y$ | ${yList.join(' | ')} |\n\n**Quelle valeur de $y$ correspond à $x = ${xTarget}$ ?**`,
type: "exact",
answer: String(yTarget),
hint1: `Repère la colonne où $x = ${xTarget}$ et lis la valeur correspondante sur la ligne des $y$.`,
solution: `Dans le tableau, sous $x = ${xTarget}$, on lit $y = ${yTarget}$.`
};
}
} else if (t === 3) {
const vtype = this.randChoice(['antecedent_plus', 'antecedent_minus', 'table_antecedent', 'zero_antecedent']);
if (vtype === 'antecedent_plus') {
const a = this.randInt(2, 5);
const x = this.randInt(2, 7);
const b = this.randInt(1, 8);
const res = a * x + b;
return {
chapterId: '4P2',
tier: 3,
title: "Retrouver une valeur de départ (4ème)",
statement: `On donne la formule $y = ${a}x + ${b}$.\n**Pour quelle valeur de $x$ obtient-on $y = ${res}$ ?**`,
type: "exact",
answer: String(x),
hint1: `Résous l'équation : $${a}x + ${b} = ${res}$.`,
solution: `$$${a}x + ${b} = ${res} \\implies ${a}x = ${res - b} \\implies x = \\frac{${res - b}}{${a}} = ${x}$$`
};
} else if (vtype === 'antecedent_minus') {
const a = this.randInt(2, 5);
const x = this.randInt(2, 6);
const b = this.randInt(2, 9);
const res = a * x - b;
return {
chapterId: '4P2',
tier: 3,
title: "Valeur de départ avec soustraction (4ème)",
statement: `On donne la formule $y = ${a}x - ${b}$.\n**Quelle valeur de $x$ donne $y = ${res}$ ?**`,
type: "exact",
answer: String(x),
hint1: `Résous l'équation : $${a}x - ${b} = ${res} \\iff ${a}x = ${res} + ${b}$.`,
solution: `$$${a}x - ${b} = ${res} \\implies ${a}x = ${res + b} \\implies x = \\frac{${res + b}}{${a}} = ${x}$$`
};
} else if (vtype === 'zero_antecedent') {
const a = this.randChoice([2, 3, 4, 5]);
const sol = this.randInt(2, 8);
const b = a * sol;
return {
chapterId: '4P2',
tier: 3,
title: "Valeur de départ qui donne 0 (4ème)",
statement: `On donne la formule $y = ${a}x - ${b}$.\n**Pour quelle valeur de $x$ obtient-on $y = 0$ ?**`,
type: "exact",
answer: String(sol),
hint1: `Résous l'équation $${a}x - ${b} = 0$.`,
solution: `$$${a}x - ${b} = 0 \\implies ${a}x = ${b} \\implies x = \\frac{${b}}{${a}} = ${sol}$$`
};
} else {
const xList = [-3, -1, 0, 2, 4];
const a = this.randInt(2, 3);
const b = this.randInt(2, 6);
const yList = xList.map(v => a * v + b);
const idxTarget = this.randInt(0, xList.length - 1);
const xTarget = xList[idxTarget];
const yTarget = yList[idxTarget];
return {
chapterId: '4P2',
tier: 3,
title: "Lire une valeur de départ dans un tableau (4ème)",
statement: `On donne ce tableau de valeurs :\n\n| $x$ | ${xList.join(' | ')} |\n|---|${xList.map(() => '---').join('|')}|\n| $y$ | ${yList.join(' | ')} |\n\n**Pour quelle valeur de $x$ a-t-on $y = ${yTarget}$ ?**`,
type: "exact",
answer: String(xTarget),
hint1: `Cherche la valeur $${yTarget}$ sur la ligne des $y$, puis lis la valeur de $x$ au-dessus.`,
solution: `Sur la ligne des $y$, on repère la valeur $${yTarget}$. La valeur correspondante au-dessus est $x = ${xTarget}$.`
};
}
} else {
const vtype = this.randChoice(['equiv_k', 'equiv_qcm', 'tarif', 'perimetre']);
if (vtype === 'equiv_k') {
let l, m, p, n, k;
do {
l = this.randInt(2, 3); m = this.randInt(2, 4); p = this.randInt(1, 9); n = this.randInt(1, 9);
k = l * m * p - l * n;
} while (k === 0);
const q = l * m;
return this._h4_Q('4P2', 4, {
title: 'Défi : rendre deux programmes équivalents',
statement: `Programme A : « Choisir un nombre ; ajouter $${p}$ ; multiplier le résultat par $${q}$. »\nProgramme B : « Choisir un nombre ; multiplier par $${m}$ ; ajouter $${n}$ ; multiplier le résultat par $${l}$ ; ajouter $k$. »\n**Quelle valeur faut-il donner à $k$ pour que les deux programmes donnent le même résultat, quel que soit le nombre choisi ?**`,
answer: String(k),
hint1: 'Traduis chaque programme par une expression en fonction du nombre choisi $x$, développe, réduis, puis compare les deux expressions.',
hint2: `Le programme A donne $${q}(x + ${p})$ et le programme B donne $${l}(${m}x + ${n}) + k$. Les termes en $x$ étant égaux, il reste à comparer les termes constants.`,
solution: `**Programme A.** $${q}(x + ${p}) = ${q}x + ${q * p}$.\n**Programme B.** $${l}(${m}x + ${n}) + k = ${q}x + ${l * n} + k$.\n**Comparaison.** Les deux expressions ont le même terme en $x$. Elles sont égales pour tout nombre $x$ si et seulement si $${l * n} + k = ${q * p}$, soit $k = ${q * p} - ${l * n} = ${k}$.\n**Vérification.** Pour $x = 1$ : A donne $${1 + p} \\times ${q} = ${(1 + p) * q}$ et B donne $${l} \\times (${m} + ${n}) + ${this._h4_r(k)} = ${l * (m + n) + k}$.\n**Conclusion :** il faut prendre $k = ${k}$.`,
_v: { k: '4P2.equivK', l, m, p, n }
});
} else if (vtype === 'equiv_qcm') {
let p, q;
do { p = this.randInt(2, 9); q = this.randInt(2, 6); } while (p === q);
const sub = this.randChoice([false, true]);
const verbe = sub ? 'soustraire' : 'ajouter', s = sub ? '-' : '+';
const prog = (c, d) => `« Multiplier par $${c}$ ; ${verbe} $${d}$. »`;
const good = prog(q, p * q);
const bad = [prog(q, p), `« ${sub ? 'Soustraire' : 'Ajouter'} $${q}$ ; multiplier le résultat par $${p}$. »`, prog(q, p + q)];
return this._h4_mcq('4P2', 4, {
title: 'Défi : reconnaître un programme équivalent',
statement: `Programme A : « Choisir un nombre ; ${verbe} $${p}$ ; multiplier le résultat par $${q}$. »\n**Parmi les programmes suivants, appliqués au nombre choisi, lequel donne le même résultat que le programme A, quel que soit ce nombre ?**`,
hint1: 'Traduis le programme A par une expression en fonction du nombre choisi $x$ et développe-la. Fais de même pour chaque proposition.',
hint2: `Le programme A donne $${q}(x ${s} ${p})$. En développant, le facteur $${q}$ multiplie les deux termes de la parenthèse.`,
solution: `**Programme A.** $${q}(x ${s} ${p}) = ${q}x ${s} ${p * q}$.\n**Propositions.** Les trois autres propositions donnent $${q}x ${s} ${p}$, $${p}(x ${s} ${q}) = ${p}x ${s} ${p * q}$ et $${q}x ${s} ${p + q}$ : aucune de ces expressions n'est identique à celle du programme A.\n**Conclusion :** le programme équivalent est ${good}`,
_v: { k: '4P2.equivQ', p, q, sub }
}, good, bad);
} else if (vtype === 'tarif') {
const ctx = this.randChoice([
{ qui: 'Une piscine', u: 'entrée', us: 'entrées', de: "d'entrées", ab: 'une carte annuelle', sans: 'sans carte' },
{ qui: 'Une salle d\'escalade', u: 'séance', us: 'séances', de: 'de séances', ab: 'une adhésion annuelle', sans: 'sans adhésion' },
{ qui: 'Un cinéma', u: 'place', us: 'places', de: 'de places', ab: 'une carte annuelle', sans: 'sans carte' },
{ qui: 'Une médiathèque', u: 'film emprunté', us: 'films empruntés', de: 'de films empruntés', ab: 'un abonnement annuel', sans: 'sans abonnement' }
]);
const pb = this.randInt(5, 11), pa = this.randInt(2, pb - 2), d = pb - pa, n0 = this.randInt(5, 15), f = n0 * d;
return this._h4_Q('4P2', 4, {
title: 'Défi : choisir entre deux tarifs',
statement: `${ctx.qui} propose deux tarifs :\n- Tarif A : ${ctx.ab} à $${f}$ €, puis $${pa}$ € par ${ctx.u} ;\n- Tarif B : $${pb}$ € par ${ctx.u}, ${ctx.sans}.\n**À partir de combien ${ctx.de} le tarif A devient-il strictement moins cher que le tarif B ?**`,
answer: String(n0 + 1),
hint1: `Note $n$ le nombre ${ctx.de}, écris le prix payé avec chaque tarif, puis cherche pour quelle valeur de $n$ les deux prix sont égaux.`,
hint2: `Le tarif A coûte $${f} + ${pa}n$ et le tarif B coûte $${pb}n$. Une fois trouvée la valeur de $n$ qui rend les prix égaux, compare les prix juste au-dessus de cette valeur.`,
solution: `**Modélisation.** Pour $n$ ${ctx.us}, le tarif A coûte $${f} + ${pa}n$ € et le tarif B coûte $${pb}n$ €.\n**Égalité des prix.** $${f} + ${pa}n = ${pb}n$, donc $${f} = ${d}n$, soit $n = ${f} \\div ${d} = ${n0}$.\n**Interprétation.** Pour $${n0}$ ${ctx.us}, les deux tarifs coûtent $${pb * n0}$ €. Ensuite, chaque unité supplémentaire revient $${d}$ € moins cher avec le tarif A.\n**Vérification.** Pour $${n0 + 1}$ ${ctx.us} : A coûte $${f + pa * (n0 + 1)}$ € et B coûte $${pb * (n0 + 1)}$ €.\n**Conclusion :** le tarif A est strictement moins cher à partir de $${n0 + 1}$ ${ctx.us}.`,
_v: { k: '4P2.tarif', f, pa, pb }
});
} else {
const x = this.randInt(2, 15), a = this.randInt(1, 9), P = 4 * x + 2 * a;
return this._h4_Q('4P2', 4, {
title: 'Défi : modéliser un périmètre par une formule',
statement: `Un rectangle a pour largeur $x$ cm et pour longueur $x + ${a}$ cm.\n**Pour quelle valeur de $x$ le périmètre de ce rectangle est-il égal à $${P}$ cm ?**`,
answer: String(x),
hint1: 'Exprime le périmètre en fonction de $x$ sous forme réduite, puis écris une équation.',
hint2: `Le périmètre vaut $2 \\times (x + x + ${a})$. Réduis cette expression avant d'écrire l'équation.`,
solution: `**Modélisation.** Le périmètre vaut $2 \\times (x + x + ${a}) = 2(2x + ${a}) = 4x + ${2 * a}$.\n**Équation.** $4x + ${2 * a} = ${P}$, donc $4x = ${P - 2 * a}$, soit $x = ${P - 2 * a} \\div 4 = ${x}$.\n**Vérification.** Largeur $${x}$ cm et longueur $${x + a}$ cm : $2 \\times (${x} + ${x + a}) = ${P}$.\n**Conclusion :** $x = ${x}$.`,
_v: { k: '4P2.perim', P, a }
});
}
}
},
_h4_fams4P2(t) {
const Q = o => this._h4_Q('4P2', t, o);
const fd = v => this.formatDecimal(v);
const GR = 'Sur la représentation graphique d\'une grandeur en fonction d\'une autre, l\'axe horizontal porte la grandeur de départ et l\'axe vertical la grandeur obtenue. Pour lire une valeur, on part de l\'axe concerné, on rejoint la courbe, puis on lit sur l\'autre axe.';
const PROG = 'Pour traduire un programme de calcul par une formule, on appelle $x$ le nombre choisi et on écrit chaque étape à la suite, en utilisant des parenthèses quand une opération porte sur tout le résultat précédent.';
const EQ = 'Pour trouver le nombre de départ, on traduit le programme par une équation (ou on « remonte » le programme en effectuant les opérations inverses dans l\'ordre inverse).';
const PL = '**Pour aller plus loin** (notion étudiée en 3e).\n';
const sg = m => (m > 0 ? `+ ${m}` : `- ${-m}`);
const fm = (a, b) => `${a === 1 ? '' : a === -1 ? '-' : a}x ${sg(b)}`;
const NOMS = ['A', 'B', 'C', 'D'];
const dansRepere = ([x, y]) => x >= -4 && x <= 4 && y >= -6 && y <= 6;
const calcul = (a, b, x) => `${this._h3a_m(a, this._h4_r(x))} ${sg(b)} = ${a * x + b}`;
const curve = () => {
const ctx = this.randChoice([
{ xl: 'durée (h)', yl: 'température (°C)', xs: { min: 0, max: 12, step: 2 }, ys: { min: 0, max: 20, step: 4 }, q: (x) => `la température au bout de ${x} h`, u: '°C', who: 'La courbe donne la température dans une serre en fonction de la durée écoulée depuis le début du relevé.', a: 'heure', xu: 'h' },
{ xl: 'durée (min)', yl: 'distance (km)', xs: { min: 0, max: 60, step: 10 }, ys: { min: 0, max: 25, step: 5 }, q: (x) => `la distance parcourue au bout de ${x} min`, u: 'km', who: 'La courbe donne la distance parcourue par un cycliste en fonction de la durée du trajet.', a: 'durée', xu: 'min' },
{ xl: 'durée (min)', yl: 'volume (L)', xs: { min: 0, max: 50, step: 10 }, ys: { min: 0, max: 100, step: 20 }, q: (x) => `le volume d'eau dans la cuve au bout de ${x} min`, u: 'L', who: 'La courbe donne le volume d\'eau contenu dans une cuve en fonction de la durée de remplissage (le robinet a parfois été fermé).', a: 'volume', xu: 'min' }
]);
const nx = (ctx.xs.max - ctx.xs.min) / ctx.xs.step, ny = (ctx.ys.max - ctx.ys.min) / ctx.ys.step;
let pts;
for (;;) {
pts = []; let y = ctx.a === 'heure' ? this.randInt(0, 2) : 0;
const pas = [];
for (let i = 0; i <= nx; i++) {
pts.push([ctx.xs.min + i * ctx.xs.step, ctx.ys.min + y * ctx.ys.step]);
const d = ctx.a === 'heure' ? this.randChoice([-1, 0, 1, 1]) : this.randChoice([0, 1, 1]);
const y2 = Math.max(0, Math.min(ny, y + d));
if (i < nx) pas.push(y2 - y);
y = y2;
}
if (ctx.a === 'heure') break;
const montees = pas.filter(d => d > 0).length;
if (montees >= 2 && (ctx.a !== 'volume' || pas.includes(0))) break;
}
return { ctx, pts };
};
const T = {
1: [
() => {
const { ctx, pts } = curve();
const [x, y] = this.randChoice(pts.slice(1));
return Q({
title: 'Lire une valeur sur une représentation graphique',
statement: `${ctx.who}\n${this._h4_svgCurve(pts, ctx.xs, ctx.ys, ctx.xl, ctx.yl)}\n**Lire sur le graphique ${ctx.q(x)} (en ${ctx.u}).**`,
answer: String(y),
hint1: `Place-toi sur l'axe horizontal à la graduation $${x}$, monte verticalement jusqu'à la courbe, puis lis la valeur sur l'axe vertical.`,
hint2: GR,
solution: `On part de $${x}$ sur l'axe horizontal, on rejoint la courbe, puis on se déplace horizontalement jusqu'à l'axe vertical : on lit $${y}$.\n**Conclusion :** ${ctx.q(x)} est $${y}$ ${ctx.u}.`,
_v: { k: '4P2.lire', pts, x }
});
}
],
2: [
() => {
const a = this.randInt(2, 9), b = this.randInt(2, 9) * this.randChoice([1, -1]);
return Q({
title: 'Traduire un programme de calcul par une formule',
statement: `Programme de calcul : « Choisir un nombre ; ${b > 0 ? `ajouter $${b}$` : `soustraire $${-b}$`} ; multiplier le résultat par $${a}$. »\nEn notant $x$ le nombre choisi, **écrire le résultat en fonction de $x$, sous forme développée et réduite.**`,
answerType: 'developpement',
answer: `${a}x${a * b > 0 ? '+' : ''}${a * b}`,
hint1: 'Écris le résultat avec des parenthèses (la multiplication porte sur tout le résultat de la première étape), puis développe.',
hint2: `${PROG} Distributivité : $k(x + c) = kx + kc$.`,
solution: `**Étape 1 (traduction).** $(x ${b > 0 ? `+ ${b}` : `- ${-b}`}) \\times ${a} = ${a}(x ${b > 0 ? `+ ${b}` : `- ${-b}`})$.\n**Étape 2 (développement).** $${a}(x ${b > 0 ? `+ ${b}` : `- ${-b}`}) = ${a}x ${a * b > 0 ? `+ ${a * b}` : `- ${-a * b}`}$.\n**Conclusion :** le résultat est $${a}x ${a * b > 0 ? `+ ${a * b}` : `- ${-a * b}`}$.`,
_v: { k: '4P2.formule', a, b }
});
},
() => {
const a = this.randChoice([1, 2, 3, -1, -2]), b = this.randInt(-3, 3, [0]);
const x0 = this.randChoice([-3, -2, -1, 0, 1, 2, 3].filter(v => dansRepere([v, a * v + b])));
const y0 = a * x0 + b;
const faux = [[y0, x0], [x0, y0 + 1], [x0, y0 - 1], [x0, y0 + 2], [x0 + 1, y0], [x0 - 1, y0], [-x0, y0], [x0, -y0]]
.filter(p => dansRepere(p) && p[1] !== a * p[0] + b);
const uniques = [...new Map(faux.map(p => [p.join(), p])).values()];
if (uniques.length < 3) return null;
const pts = this.shuffle([[x0, y0], ...this.shuffle(uniques).slice(0, 3)]).map((p, i) => ({ n: NOMS[i], x: p[0], y: p[1] }));
const juste = pts.find(p => p.x === x0 && p.y === y0);
const detail = pts.map(p => `- $${p.n}(${p.x} ; ${p.y})$ : pour $x = ${p.x}$, la formule donne $y = ${calcul(a, b, p.x)}$${p === juste ? ' : ce point appartient au graphique.' : ` et non $${p.y}$.`}`).join('\n');
return this._h4_mcq('4P2', 2, {
title: 'Construire un graphique : quel point placer ?',
statement: `On veut construire le graphique de la formule $y = ${fm(a, b)}$.\n${this._h4_svgGrid(pts, [], -4, 4, -6, 6)}\n**Parmi les points $A$, $B$, $C$ et $D$, lequel appartient à ce graphique ?**`,
hint1: 'Lis les coordonnées de chaque point (abscisse sur l\'axe horizontal, ordonnée sur l\'axe vertical), puis teste-les dans la formule.',
hint2: 'Un point de coordonnées $(x ; y)$ appartient au graphique si, en remplaçant $x$ dans la formule, on obtient bien $y$.',
solution: `On teste les coordonnées de chaque point dans la formule.\n${detail}\n**Conclusion :** le point $${juste.n}$ appartient au graphique.`,
_v: { k: '4P2.point', a, b, pts }
}, juste.n, NOMS.filter(n => n !== juste.n));
},
() => {
let c; do { c = curve(); } while (c.ctx.a === 'heure');
const { ctx, pts } = c;
const cand = pts.filter((p, i) => i > 0 && pts.filter(q => q[1] === p[1]).length === 1);
if (!cand.length) return null;
const [x, y] = this.randChoice(cand);
return Q({
title: 'Retrouver une valeur de départ sur une représentation graphique',
statement: `${ctx.who}\n${this._h4_svgCurve(pts, ctx.xs, ctx.ys, ctx.xl, ctx.yl)}\n**Pour quelle valeur lue sur l'axe horizontal (en ${ctx.xu}) obtient-on $${y}$ ${ctx.u} ?** (lecture graphique)`,
answer: String(x),
hint1: `Cette fois, on part de l'axe vertical : place-toi à la graduation $${y}$, va horizontalement jusqu'à la courbe, puis descends sur l'axe horizontal.`,
hint2: GR,
solution: `On part de $${y}$ sur l'axe vertical, on rejoint la courbe, puis on descend verticalement jusqu'à l'axe horizontal : on lit $${x}$.\n**Conclusion :** on obtient $${y}$ ${ctx.u} pour la valeur $${x}$ ${ctx.xu}.`,
_v: { k: '4P2.ante', pts, y }
});
}
],
3: [
() => {
const a = this.randInt(2, 6), b = this.randInt(1, 12), c = this.randInt(1, 20), x = this.randInt(-6, 12, [0]);
const r = (x + b) * a - c;
return Q({
title: 'Retrouver le nombre de départ d\'un programme',
statement: `Programme de calcul : « Choisir un nombre ; ajouter $${b}$ ; multiplier le résultat par $${a}$ ; soustraire $${c}$. »\nOn obtient $${r}$.\n**Quel nombre a-t-on choisi au départ ?**`,
answer: String(x),
hint1: 'Remonte le programme en partant de la fin : chaque étape est remplacée par l\'opération inverse, dans l\'ordre inverse.',
hint2: `${EQ} Ici : $${a}(x + ${b}) - ${c} = ${r}$.`,
solution: `**Méthode (équation).** $${a}(x + ${b}) - ${c} = ${r}$.\n**Étape 1.** $${a}(x + ${b}) = ${r} + ${c} = ${r + c}$.\n**Étape 2.** $x + ${b} = ${r + c} \\div ${a} = ${x + b}$.\n**Étape 3.** $x = ${x + b} - ${b} = ${x}$.\n**Conclusion :** le nombre choisi est $${x}$.`,
_v: { k: '4P2.inverse', a, b, c, r }
});
},
() => {
const f = this.randChoice([2, 2.5, 3, 4]), k = this.randChoice([1.5, 2, 1.2, 0.8]), d = this.randInt(3, 25);
const p = this.roundNum(f + k * d);
const ask = this.randChoice(['prix', 'dist']);
return Q({
title: 'Formule d\'une grandeur en fonction d\'une autre',
statement: `Un taxi facture une prise en charge de $${fd(f)}$ €, puis $${fd(k)}$ € par kilomètre parcouru.\n${ask === 'prix' ? `**Quel est le prix (en €) d'une course de $${d}$ km ?**` : `**Une course a coûté $${fd(p)}$ €. Combien de kilomètres ont été parcourus ?**`}`,
answer: String(ask === 'prix' ? p : d),
hint1: 'Écris la formule qui donne le prix $P$ en fonction de la distance $d$ (en km), puis utilise-la.',
hint2: `La dépendance entre deux grandeurs peut s'écrire par une formule : ici $P = ${fd(f)} + ${fd(k)} \\times d$. ${ask === 'dist' ? EQ : ''}`,
solution: ask === 'prix'
? `**Formule.** $P = ${fd(f)} + ${fd(k)} \\times d$.\n**Calcul.** $P = ${fd(f)} + ${fd(k)} \\times ${d} = ${fd(f)} + ${fd(this.roundNum(k * d))} = ${fd(p)}$.\n**Conclusion :** la course coûte $${fd(p)}$ €.`
: `**Formule.** $P = ${fd(f)} + ${fd(k)} \\times d$.\n**Équation.** $${fd(f)} + ${fd(k)}d = ${fd(p)}$, donc $${fd(k)}d = ${fd(this.roundNum(p - f))}$ et $d = ${fd(this.roundNum(p - f))} \\div ${fd(k)} = ${d}$.\n**Conclusion :** la course mesure $${d}$ km.`,
_v: { k: '4P2.taxi', f, k2: k, d, ask }
});
},
() => {
const a = this.randChoice([1, 2, -1, -2]), b = this.randInt(-2, 2, [0]);
const xs = this.shuffle([-3, -2, -1, 0, 1, 2, 3].filter(v => dansRepere([v, a * v + b]))).slice(0, 4).sort((u, v) => u - v);
if (xs.length < 4) return null;
const ys = xs.map(v => a * v + b);
const i = this.randInt(0, 3);
const fauxPossibles = [[ys[i], xs[i]], [xs[i], ys[i] + 1], [xs[i], ys[i] - 1], [xs[i], -ys[i]]].filter(p => dansRepere(p) && p[1] !== a * p[0] + b);
if (!fauxPossibles.length) return null;
const faux = this.randChoice(fauxPossibles);
const pts = this.shuffle(xs.map((v, j) => (j === i ? faux : [v, ys[j]]))).map((p, j) => ({ n: NOMS[j], x: p[0], y: p[1] }));
const mal = pts.find(p => p.x === faux[0] && p.y === faux[1]);
const detail = pts.map(p => `- $${p.n}(${p.x} ; ${p.y})$ : ${p === mal ? `pour $x = ${p.x}$, la formule donne $y = ${calcul(a, b, p.x)}$ et non $${p.y}$.` : 'colonne du tableau, point bien placé.'}`).join('\n');
return this._h4_mcq('4P2', 3, {
title: 'Construire un graphique : repérer le point mal placé',
statement: `Un élève construit le graphique de la formule $y = ${fm(a, b)}$ à partir de ce tableau de valeurs :\n\n| $x$ | ${xs.join(' | ')} |\n|---|${xs.map(() => '---').join('|')}|\n| $y$ | ${ys.join(' | ')} |\n\nIl place les quatre points ci-dessous.\n${this._h4_svgGrid(pts, [], -4, 4, -6, 6)}\n**Quel point a-t-il mal placé ?**`,
hint1: 'Lis les coordonnées de chaque point, puis compare-les aux colonnes du tableau : l\'abscisse se lit sur l\'axe horizontal, l\'ordonnée sur l\'axe vertical.',
hint2: 'Une colonne du tableau, avec une valeur $x$ et la valeur $y$ en dessous, correspond au point d\'abscisse $x$ et d\'ordonnée $y$.',
solution: `On compare les coordonnées de chaque point aux colonnes du tableau.\n${detail}\n**Conclusion :** le point mal placé est $${mal.n}$ ; il fallait placer le point de coordonnées $(${xs[i]} ; ${ys[i]})$.`,
_v: { k: '4P2.malPlace', a, b, pts }
}, mal.n, NOMS.filter(n => n !== mal.n));
},
() => {
let a, b, c, d, x; do { a = this.randInt(2, 7); b = this.randInt(-10, 10, [0]); c = this.randInt(2, 7, [a]); d = this.randInt(-10, 10, [0]); x = (d - b) / (a - c); } while (!Number.isInteger(x) || x === 0);
const st = (k, m) => `multiplier par $${k}$ ; ${m > 0 ? `ajouter $${m}$` : `soustraire $${-m}$`}`;
return Q({
title: 'Deux programmes qui donnent le même résultat',
statement: `- Programme A : « Choisir un nombre ; ${st(a, b)}. »\n- Programme B : « Choisir un nombre ; ${st(c, d)}. »\n**Quel nombre faut-il choisir pour obtenir le même résultat avec les deux programmes ?**`,
answer: String(x),
hint1: 'Traduis chaque programme par une expression en fonction du nombre choisi $x$, puis écris l\'égalité des deux expressions.',
hint2: `${PROG} Pour résoudre une équation avec $x$ dans les deux membres, on regroupe les termes en $x$ d'un côté et les nombres de l'autre.`,
solution: `**Étape 1.** A : $${a}x ${b > 0 ? `+ ${b}` : `- ${-b}`}$ ; B : $${c}x ${d > 0 ? `+ ${d}` : `- ${-d}`}$.\n**Étape 2.** $${a}x ${b > 0 ? `+ ${b}` : `- ${-b}`} = ${c}x ${d > 0 ? `+ ${d}` : `- ${-d}`}$, donc $${a - c}x = ${d - b}$.${a - c === 1 ? '' : `\n**Étape 3.** $x = \\frac{${d - b}}{${a - c}} = ${x}$.`}\n**Vérification :** A donne $${a * x + b}$ et B donne $${c * x + d}$.\n**Conclusion :** il faut choisir $${x}$.`,
_v: { k: '4P2.deux', a, b, c, d }
});
}
],
4: [
() => {
let c; do { c = curve(); } while (c.ctx.a === 'volume');
const { ctx, pts } = c;
const segs = pts.slice(1).map((p, i) => ({ x0: pts[i][0], x1: p[0], y0: pts[i][1], y1: p[1] }));
const plages = garde => {
const r = [];
segs.filter(garde).forEach(g => { const d = r[r.length - 1]; if (d && d[1] === g.x0) d[1] = g.x1; else r.push([g.x0, g.x1]); });
return r;
};
const duree = pl => pl.reduce((m, [u, v]) => m + v - u, 0);
const span = ctx.xs.max - ctx.xs.min;
const redac = (pl, d) => `${pl.map(([u, v]) => `de $${u}$ ${ctx.xu} à $${v}$ ${ctx.xu}`).join(', ').replace(/, ([^,]*)$/, ' et $1')}, soit ${pl.length > 1 ? `$${pl.map(([u, v]) => v - u).join(' + ')} = ${d}$` : `$${d}$`} ${ctx.xu}`;
const svg = this._h4_svgCurve(pts, ctx.xs, ctx.ys, ctx.xl, ctx.yl);
const title = 'Défi : interpréter une représentation graphique';
if (ctx.a === 'durée') {
const pl = plages(g => g.y0 === g.y1), d = duree(pl);
if (!d || d >= span) return null;
return Q({
title,
statement: `${ctx.who}\n${svg}\n**Pendant combien de minutes au total le cycliste s'est-il arrêté ?**`,
answer: String(d),
hint1: 'Lorsque le cycliste est à l\'arrêt, la distance parcourue n\'augmente plus : repère ce que cela donne sur la courbe.',
hint2: 'Les arrêts correspondent aux portions horizontales de la courbe. Pour chacune, lis sur l\'axe horizontal l\'instant où elle commence et celui où elle finit, puis additionne les durées.',
solution: `La distance parcourue reste constante sur les portions horizontales de la courbe.\n**Lecture.** La courbe est horizontale ${redac(pl, d)}.\n**Conclusion :** le cycliste s'est arrêté pendant $${d}$ min au total.`,
_v: { k: '4P2.interp', kind: 'arret', pts }
});
}
const seuils = [...new Set(pts.map(p => p[1]))].filter(s => {
const d = duree(plages(g => g.y0 >= s && g.y1 >= s));
const sansPointIsole = pts.every((p, i) => p[1] < s || (i > 0 && pts[i - 1][1] >= s) || (i < pts.length - 1 && pts[i + 1][1] >= s));
return d > 0 && d < span && sansPointIsole;
});
if (!seuils.length) return null;
const s = this.randChoice(seuils), pl = plages(g => g.y0 >= s && g.y1 >= s), d = duree(pl);
return Q({
title,
statement: `${ctx.who}\n${svg}\n**Pendant combien d'heures au total la température est-elle au moins égale à $${s}$ °C ?**`,
answer: String(d),
hint1: 'Repère sur la courbe les portions situées à la hauteur de la température indiquée ou au-dessus, puis cherche sur l\'axe horizontal où elles commencent et où elles finissent.',
hint2: `Trace la droite horizontale d'ordonnée $${s}$. La durée cherchée est la somme des durées des portions de courbe situées sur cette droite ou au-dessus (il peut y en avoir plusieurs).`,
solution: `On trace la droite horizontale d'ordonnée $${s}$ et on repère les portions de courbe situées sur cette droite ou au-dessus.\n**Lecture.** La température est au moins égale à $${s}$ °C ${redac(pl, d)}.\n**Conclusion :** cela dure $${d}$ h au total.`,
_v: { k: '4P2.interp', kind: 'seuil', s, pts }
});
},
() => {
const kind = this.randChoice(['image', 'antecedent', 'deux']);
if (kind === 'image') {
const k = this.randInt(-9, 9, [0]), x0 = this.randInt(-5, 5, [0]), r = x0 * x0 + k;
let x; do { x = -this.randInt(2, 7); } while (x * x === x0 * x0);
const ans = x * x + k, x0p = this._h4_r(x0);
return Q({
title: 'Pour aller plus loin : calculer une image',
statement: `${PL}Soit la fonction $f$ définie par $f(x) = x^2 + k$, où $k$ est un nombre fixé.\nOn sait que l'image de $${x0}$ par $f$ est $${r}$.\n**Calculer l'image de $${x}$ par $f$.**`,
answer: String(ans),
hint1: 'Commence par déterminer $k$ grâce à l\'image connue, puis calcule l\'image demandée en écrivant le nombre entre parenthèses s\'il est négatif.',
hint2: `L'image connue donne l'équation $${x0p}^2 + k = ${r}$. Une fois $k$ trouvé, écris $f(${x}) = (${x})^2 + k$.`,
solution: `**Étape 1 (valeur de $k$).** $f(${x0}) = ${r}$ s'écrit $${x0p}^2 + k = ${r}$, soit $${x0 * x0} + k = ${r}$, donc $k = ${r} - ${x0 * x0} = ${k}$.\n**Étape 2 (image demandée).** $f(${x}) = (${x})^2 ${sg(k)} = ${x * x} ${sg(k)} = ${ans}$.\n**Conclusion :** l'image de $${x}$ par $f$ est $${ans}$.`,
_v: { k: '4P2.plImage', r, x0, x }
});
}
if (kind === 'antecedent') {
const a = this.randChoice([2, 3, 4, 5, 6, -2, -3, -4]), b = this.randInt(1, 9) * this.randChoice([1, -1]), x1 = this.randInt(2, 5);
const y1 = a * x1 + b, x = this.randInt(-6, 9, [0, x1]), r = a * x + b;
return Q({
title: 'Pour aller plus loin : chercher un antécédent',
statement: `${PL}Soit la fonction $f$ définie par $f(x) = ax ${sg(b)}$, où $a$ est un nombre fixé.\nOn sait que l'image de $${x1}$ par $f$ est $${y1}$.\n**Déterminer un antécédent de $${r}$ par $f$.**`,
answer: String(x),
hint1: 'Commence par déterminer $a$ grâce à l\'image connue. Un antécédent de $' + r + '$ est ensuite une solution de l\'équation $f(x) = ' + r + '$.',
hint2: `L'image connue donne l'équation $${x1}a ${sg(b)} = ${y1}$. Une fois $a$ trouvé, écris l'équation $f(x) = ${r}$ et isole $x$.`,
solution: `**Étape 1 (valeur de $a$).** $f(${x1}) = ${y1}$ s'écrit $${x1}a ${sg(b)} = ${y1}$, donc $${x1}a = ${y1 - b}$ et $a = \\frac{${y1 - b}}{${x1}} = ${a}$. Ainsi $f(x) = ${a}x ${sg(b)}$.\n**Étape 2 (antécédent).** On résout $${a}x ${sg(b)} = ${r}$ : $${a}x = ${r - b}$, puis $x = \\frac{${r - b}}{${a}} = ${x}$.\n**Vérification :** $f(${x}) = ${a} \\times ${this._h4_r(x)} ${sg(b)} = ${r}$.\n**Conclusion :** $${r}$ a pour antécédent le nombre $${x}$ (c'est le seul, car l'équation a une seule solution).`,
_v: { k: '4P2.plAnte', b, x1, y1, r }
});
}
const k = this.randInt(-9, 9, [0]), x0 = this.randInt(-5, 5, [0]), r0 = x0 * x0 + k;
let n; do { n = this.randInt(2, 9); } while (n === Math.abs(x0));
const n2 = n * n, r = n2 + k, x0p = this._h4_r(x0);
return Q({
title: 'Pour aller plus loin : un nombre qui a deux antécédents',
statement: `${PL}Soit la fonction $f$ définie par $f(x) = x^2 + k$, où $k$ est un nombre fixé.\nOn sait que l'image de $${x0}$ par $f$ est $${r0}$.\nLe nombre $${r}$ a deux antécédents par $f$.\n**Quel est celui qui est négatif ?**`,
answer: String(-n),
hint1: 'Commence par déterminer $k$ grâce à l\'image connue, puis cherche les nombres $x$ tels que $f(x)$ soit égal au nombre donné.',
hint2: `L'image connue donne l'équation $${x0p}^2 + k = ${r0}$. Une fois $k$ trouvé, tu obtiens une équation de la forme $x^2 = \\ldots$ : un nombre et son opposé ont le même carré.`,
solution: `**Étape 1 (valeur de $k$).** $f(${x0}) = ${r0}$ s'écrit $${x0p}^2 + k = ${r0}$, soit $${x0 * x0} + k = ${r0}$, donc $k = ${k}$. Ainsi $f(x) = x^2 ${sg(k)}$.\n**Étape 2.** On cherche les nombres $x$ tels que $x^2 ${sg(k)} = ${r}$, c'est-à-dire $x^2 = ${n2}$. Comme $${n}^2 = ${n2}$ et $(${-n})^2 = ${n2}$, les antécédents de $${r}$ par $f$ sont $${n}$ et $${-n}$.\n**Conclusion :** l'antécédent négatif est $${-n}$.`,
_v: { k: '4P2.plDeux', x0, r0, r }
});
}
]
};
return T[t];
},
_h3a_m(k, xs, lead = true) {
if (k === 1) return lead ? xs.replace(/^\((.*)\)$/, '$1') : xs;
if (k === -1) return lead ? `-${xs}` : `(-${xs})`;
return `${this.formatDecimal(k)} \\times ${xs}`;
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4P2() {
const fausse = rnd(1, 3);
let x, b; do { x = -rnd(2, 6); b = rnd(2, 6); } while (b === -x);
const c = x * x, p = -b * x, A = c - p, F = fausse === 1 ? c + b + x : fausse === 2 ? -c - p : A < 0 ? -A : c + p;
return {
type: 'relations', sujet: 'remplacer par un nombre négatif', intro: `${nom()} calcule $A = x^2 + ${b}x$ pour $x = ${x}$.`, fausse, v: { x, A },
lignes: [fausse === 1 ? `$A = (${x})^2 + ${b} - ${-x}$` : `$A = (${x})^2 + ${b} \\times (${x})$`, fausse === 1 ? `$A = ${c} + ${b} - ${-x}$` : `$A = ${fausse === 2 ? '-' : ''}${c} - ${p}$`, `$A = ${F}$`],
pourquoi: [`$${b}x$ veut dire $${b} \\times x$ : on remplace $x$ par $${x}$ dans une multiplication, $${b} \\times (${x})$.`, `$(${x})^2 = (${x}) \\times (${x}) = ${c}$ : le carré d'un nombre négatif est positif.`, `La soustraction est mal calculée : $${c} - ${p} = ${A}$.`][fausse - 1],
correction: `$A = ${c} - ${p} = ${A}$.`,
demande: 'Combien vaut $A$ ?', reponse: A, cible: 'A',
indice: 'Refais le calcul toi-même, puis compare chaque ligne avec la tienne.', indice2: [`Que veut dire $${b}x$ ?`, `Combien de facteurs négatifs y a-t-il dans $(${x}) \\times (${x})$ ?`, 'Contrôle la dernière opération sur une droite graduée.'][fausse - 1]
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
const par = G.atelier.par;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const fleche = G.atelierFigures.fleche;
const repere = G.atelierFigures.repere;
const net = (juste, liste) => {
const vus = [String(juste).replace(',', '.')];
return liste.filter(([a]) => { const c = typeof a === 'number' ? String(Math.round(a * 1e6) / 1e6) : a; if ((typeof a === 'number' && !(Math.abs(a * 100 - Math.round(a * 100)) < 1e-6)) || vus.includes(c)) return false; vus.push(c); return true; })
.map(([a, m]) => ({ a: typeof a === 'number' ? rep(Math.round(a * 1e6) / 1e6) : a, m }));
};
const SENS_X = 'Ce nombre est donné dans l\'énoncé. Que cherche-t-on : la valeur de départ, ou la valeur obtenue ?';
const courbe = (s) => {
const p = s.match(/<polyline points="([^"]*)"/); if (!p) return null;
const lire = (re, k) => [...s.matchAll(re)].map((m) => [Number(m[k]), Number(m[3].replace(',', '.'))]);
const gx = lire(/<text x="([^"]*)" y="([^"]*)" font-size="10" text-anchor="middle"[^>]*>([^<]*)</g, 1), gy = lire(/<text x="([^"]*)" y="([^"]*)" font-size="10" text-anchor="end"[^>]*>([^<]*)</g, 2);
if (gx.length < 2 || gy.length < 2) return null;
const v = (g, z, d) => Math.round((g[0][1] + (z - g[0][0] - d) * (g[1][1] - g[0][1]) / (g[1][0] - g[0][0])) * 100) / 100;
return p[1].split(' ').map((c) => c.split(',').map(Number)).map(([x, y]) => [v(gx, x, 0), v(gy, y, -3)]);
};
const lignesTableau = (s) => s.split('\n').filter((l) => /^\| *\$[xy]\$/.test(l)).map((l) => l.split('|').slice(2, -1).map((c) => Number(c.replace(/[$\s]/g, ''))));
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_4P2(q, o) {
const s = q.statement, R = Number(String(q.answer).replace(',', '.')), N = o.nombres(s.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, ''));
const f = (l) => net(q.answer, l);
const F = s.match(/y = (-?\d*)x ([+-]) (\d+)/), a = F && Number(F[1] === '' || F[1] === '-' ? `${F[1]}1` : F[1]), b = F && Number(F[2] + F[3]);
switch (q.title) {
case 'Calcul à partir d\'une formule': case 'Calcul direct à partir d\'une formule': case 'Formule avec soustraction': case 'Formule et valeur de départ négative': {
const v = Number(s.match(/x = (-?\d+)/)[1]);
return f([
[a * (v + b), `Tu as fait l'addition ou la soustraction en premier. $${a}x$ veut dire $${a} \\times x$, et la multiplication est prioritaire.`],
[a + v + b, `Tu as additionné $${a}$ et la valeur de $x$. Entre $${a}$ et $x$, il y a un signe $\\times$ qu'on n'écrit pas.`],
[a * v, `C'est la valeur de $${a}x$. Il reste une opération à faire.`],
...(v > 0 ? [[Number(`${a}${v}`) + b, `Tu as collé les deux chiffres. $${a}x$ veut dire $${a} \\times x$.`]] : [[a * -v + b, 'Vérifie le signe du produit : la valeur de départ est négative.'], [a * v - b, `La multiplication est juste. Pour la suite, pars de $${a * v}$ et avance vers la droite.`]]),
[a * v - b, 'Relis le signe entre les deux termes de la formule : addition ou soustraction ?'],
[(v - b) / a, `Tu as cherché $x$ pour que $y = ${v}$. Ici, $${v}$ est la valeur de départ : elle remplace $x$.`]
]);
}
case 'Formule avec un carré': {
const c = Number(s.match(/y = (\d+)x\^2/)[1]), v = Number(s.match(/x = (-?\d+)/)[1]);
return f([[c * v * c * v, `Tu as calculé $(${c} \\times ${v})^2$. Le carré ne porte que sur $x$ : il passe avant la multiplication.`], [c * v * 2, 'Tu as multiplié par $2$ au lieu de prendre le carré. Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même.'],
[v * v, `C'est la valeur de $x^2$. Il reste à multiplier par $${c}$.`], [c * v, 'Tu as oublié le carré : il se calcule avant la multiplication.'], [c + v * v, `Entre $${c}$ et $x^2$, le signe caché est $\\times$, pas $+$.`]]);
}
case 'Lire une valeur sur une représentation graphique': {
const P = courbe(s), x = N[N.length - 1]; if (!P) return [];
const i = P.findIndex((p) => p[0] === x), l = [[x, SENS_X]];
for (const k of [i - 1, i + 1]) if (P[k]) l.push([P[k][1], `Tu as peut-être lu la hauteur d'un point voisin. Pars bien de la valeur donnée sur l'axe horizontal, puis rejoins la courbe.`]);
for (const p of P) if (p[1] === x) l.push([p[0], 'Tu es parti de l\'axe vertical. Le nombre donné se place sur l\'axe horizontal.']);
return f(l);
}
case 'Retrouver une valeur de départ sur une représentation graphique': {
const P = courbe(s), y = N[N.length - 1], l = [[y, SENS_X]]; if (!P) return [];
for (const p of P) if (p[0] === y) l.push([p[1], 'Tu es parti de l\'axe horizontal. Le nombre donné se place sur l\'axe vertical.']);
for (const p of P) l.push([p[0], `À cet endroit, la courbe n'est pas à la hauteur demandée. Pars de la valeur donnée sur l'axe vertical et avance horizontalement.`]);
return f(l);
}
case 'Traduire un programme de calcul par une formule': {
const [d, k] = N, c = /soustraire/.test(s) ? -d : d, e = (u, v) => o.polynome([u, v]);
return f([[e(k, c), `Tu as multiplié $x$, mais pas $${Math.abs(c)}$. On multiplie **tout** le résultat de la première étape : mets-le entre parenthèses.`], [e(1, k * c), 'Tu as multiplié un seul des deux termes. $x$ aussi doit être multiplié.'],
[e(k, k + c), 'Tu as ajouté les deux nombres du programme. En développant, on multiplie chaque terme de la parenthèse.'], [e(k, -k * c), 'Relis la première étape : faut-il ajouter ou soustraire ?']]);
}
case 'Construire un graphique : quel point placer ?':
return [{ a: /./, m: 'Lis l\'abscisse de ce point, puis mets-la à la place de $x$ dans la formule. On n\'obtient pas son ordonnée.' }];
case 'Construire un graphique : repérer le point mal placé':
return [{ a: /./, m: 'Ce point correspond bien à une colonne du tableau : $x$ se lit sur l\'axe horizontal, $y$ sur l\'axe vertical.' }];
case 'Programme de calcul : résultat obtenu': {
const M = s.match(/ajouter \$?(\d+)[\s\S]*?par \$?(\d+)/), p = Number(M[1]), k = Number(M[2]), x = N.find((n, i) => /5 au départ/.test(s) ? n === 5 : i === N.length - 1);
return f([[x + p * k, 'Tu as multiplié seulement le nombre ajouté. La multiplication porte sur tout le résultat de la première étape.'], [x * k + p, 'Tu as multiplié avant d\'ajouter. Suis les étapes dans l\'ordre du programme.'],
[x + p, 'C\'est le résultat de la première étape. Il en reste une.'], [x * p * k, 'La première étape est une addition, pas une multiplication.'], [x + p + k, 'La deuxième étape est une multiplication, pas une addition.']]);
}
case 'Programme de calcul à deux opérations': {
const [k, c, x] = N;
return f([[k * (x - c), 'Tu as soustrait avant de multiplier. Suis les étapes dans l\'ordre du programme.'], [k * x, 'C\'est le résultat de la première étape. Il en reste une.'], [k * x + c, 'Relis la dernière étape : c\'est une soustraction, pas une addition.'], [x + k - c, 'La première étape est une multiplication, pas une addition.']]);
}
case 'Formule avec parenthèse et carré': {
const M = s.match(/\(x ([+-]) (\d+)\)\^2 ([+-]) (\d+)/), v = Number(s.match(/x = (-?\d+)/)[1]); if (!M) return [];
const p = Number(M[1] + M[2]), c = Number(M[3] + M[4]), u = v + p;
return f([[v * v + p * p + c, 'Tu as pris le carré de chaque terme. On calcule d\'abord la parenthèse, puis le carré du résultat.'], [2 * u + c, 'Tu as multiplié la parenthèse par $2$. Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même.'],
[u * u, 'C\'est la valeur du carré. Il reste la dernière opération.'], [(u + c) * (u + c), 'Tu as pris le carré trop tard : le dernier nombre est en dehors du carré.'], [(Math.abs(v) + p) ** 2 + c, 'La valeur de $x$ est négative : vérifie le calcul de la parenthèse.'], [-u * u + c, 'Le carré d\'un nombre est toujours positif ou nul.']]);
}
case 'Carré d\'un nombre négatif dans une formule': {
const v = Number(s.match(/x = (-?\d+)/)[1]), M = s.match(/x\^2 ([+-]) (\d+)/), c = Number(M[1] + M[2]);
return f([[-v * v + c, 'Un carré est un nombre multiplié par lui-même. Ici, c\'est le produit de deux nombres négatifs : il est positif.'], [2 * v + c, 'Tu as multiplié par $2$ au lieu de prendre le carré.'], [v * v, 'C\'est la valeur de $x^2$. Il reste une opération.'], [v * v - c, 'Le carré est juste. Relis le signe de la dernière opération.']]);
}
case 'Lecture dans un tableau de valeurs': case 'Lire une valeur de départ dans un tableau': {
const [X, Y] = lignesTableau(s), depart = /départ/.test(q.title), z = Number(s.match(/(?:x|y) = (-?\d+)/)[1]), [A, B] = depart ? [Y, X] : [X, Y], j = B.indexOf(z);
return f([[z, SENS_X], [j < 0 ? NaN : A[j], depart ? 'Tu as cherché le nombre donné sur la ligne des $x$. C\'est une valeur obtenue : elle est sur la ligne des $y$.' : 'Tu as cherché le nombre donné sur la ligne des $y$. C\'est une valeur de départ : elle est sur la ligne des $x$.'],
...B.map((v) => [v, 'Tu as peut-être changé de colonne : les deux nombres sont l\'un au-dessus de l\'autre.'])]);
}
case 'Corriger l\'erreur : remplacer par un nombre négatif': {
const l = [...s.matchAll(/A = (-?\d+)\$/g)].map((m) => Number(m[1]));
return f(l.length ? [[l[l.length - 1], 'C\'est le résultat de l\'élève, et son travail contient une erreur. Refais les calculs un par un.']] : []);
}
case 'Trouver l\'erreur : remplacer par un nombre négatif':
return f([1, 2, 3].map((k) => [k, k > R ? 'Il y a une erreur avant cette ligne : on cherche la **première** ligne fausse.' : 'Refais le calcul de cette ligne : il est juste.']));
case 'Formule d\'une grandeur en fonction d\'une autre': {
const [p0, k, z] = N;
return f(/a coûté/.test(s)
? [[z / k, 'Tu as oublié la prise en charge : enlève-la avant de diviser.'], [z - p0, 'C\'est le prix des kilomètres. Il reste à trouver combien il y en a.'], [z / (p0 + k), 'La prise en charge se paie une seule fois, pas à chaque kilomètre.'], [p0 + k * z, 'Tu as calculé un prix. Le prix est déjà donné : on cherche la distance.']]
: [[(p0 + k) * z, 'La prise en charge se paie une seule fois, pas à chaque kilomètre.'], [k * z, 'C\'est le prix des kilomètres. Il manque la prise en charge.'], [p0 * z + k, 'Tu as échangé les deux tarifs : lequel dépend de la distance ?'], [p0 + k + z, 'Le prix d\'un kilomètre se multiplie par le nombre de kilomètres.']]);
}
case 'Retrouver le nombre de départ d\'un programme': {
const [p, k, c, r] = N;
return f([[(r + p) * k - c, 'Tu as appliqué le programme au résultat. Ce nombre est la sortie : il faut remonter, de la dernière étape à la première.'], [(r + c) / k, 'Il reste une étape à remonter : l\'addition du début.'], [(r + c) / k + p, 'Le début du retour est juste. Pour défaire une addition, on soustrait.'],
[(r - c) / k - p, 'La dernière étape était une soustraction. Pour la défaire, on ajoute.'], [r / k - p, 'Tu as oublié de défaire la dernière étape, la soustraction.'], [r / k + c - p, 'Tu as remonté les étapes dans le mauvais ordre : on commence par défaire la dernière.']]);
}
case 'Deux programmes qui donnent le même résultat': {
const e = [...s.matchAll(/multiplier par \$(\d+)\$ ; (ajouter|soustraire) \$(\d+)\$/g)].map((m) => [Number(m[1]), Number(m[3]) * (m[2] === 'ajouter' ? 1 : -1)]); if (e.length < 2) return [];
const [[k, m], [c, d]] = e;
return f([[k * R + m, 'C\'est le résultat commun des deux programmes. On demande le nombre à choisir au départ.'], [(m + d) / (k - c), 'Quand un terme passe d\'un membre à l\'autre, on fait l\'opération inverse. Revois les nombres sans $x$.'], [d - m, 'Il reste à diviser par le nombre de $x$.'], [(d - m) / (k + c), 'Tu as additionné les $x$ des deux membres. On soustrait les $x$ d\'un membre dans les deux.']]);
}
case 'Retrouver une valeur de départ': case 'Valeur de départ avec soustraction': case 'Valeur de départ qui donne 0': {
const y = Number(s.match(/y = (-?\d+)\$/)[1]);
return f([...(y ? [[a * y + b, `Tu as remplacé $x$ par $${y}$. Or $${y}$ est la valeur obtenue : c'est $y$ qui vaut $${y}$.`]] : [[b, `C'est la valeur de $y$ quand $x = 0$. Ici, c'est $y$ qui vaut $0$.`]]),
[y - b, `C'est la valeur de $${a}x$. Il reste à diviser par $${a}$.`], [(y + b) / a, 'Pour isoler $x$, on fait l\'opération inverse. Revois le nombre ajouté ou soustrait.'], [y / a, 'Tu as divisé tout de suite. On s\'occupe d\'abord du nombre ajouté ou soustrait.'], [y - b - a, `Entre $${a}$ et $x$, il y a une multiplication. Pour la défaire, on divise.`]]);
}
case 'Défi : interpréter une représentation graphique': {
const P = courbe(s); if (!P) return [];
const total = P[P.length - 1][0] - P[0][0], temp = /température/.test(s), pas = P[1][0] - P[0][0];
let nbr = 0; for (let i = 1; i < P.length; i++) if (temp ? P[i][1] === P[i - 1][1] : P[i][1] === P[i - 1][1] && (i === 1 || P[i - 1][1] !== P[i - 2][1])) nbr++;
return f([[total - R, temp ? 'C\'est la durée pendant laquelle la température est plus basse que la valeur donnée.' : 'C\'est la durée pendant laquelle le cycliste roule. On demande celle des arrêts.'], [total, 'C\'est la durée totale du relevé. On demande seulement une partie.'],
...(temp ? [] : [[nbr, 'C\'est peut-être un nombre d\'arrêts. On demande leur durée totale, en minutes.']]), ...P.map((p) => [p[0], 'C\'est peut-être un instant lu sur l\'axe. Une durée se calcule entre le début et la fin de chaque morceau.']), ...[1, 2, 3].map((k) => [R + k * pas, 'Contrôle le début et la fin de chaque morceau de courbe qui convient, puis additionne les durées.']), ...[1, 2, 3].filter((k) => R - k * pas > 0).map((k) => [R - k * pas, 'Contrôle le début et la fin de chaque morceau de courbe qui convient, puis additionne les durées.'])]);
}
case 'Défi : reconnaître un programme équivalent': {
const eff = (t, x) => { const [u, v] = o.nombres(t), g = /soustraire/i.test(t) ? -1 : 1; return /^«\s*Multiplier/.test(t.trim()) ? x * u + g * v : (x + g * u) * v; };
const [p, k] = N, A = (x) => (x + (/soustraire/.test(s) ? -p : p)) * k, bon = q.options[q.correctIndex];
return q.options.filter((t) => t !== bon).map((t) => ({ a: t, m: `Essaie avec $1$ : le programme A donne $${A(1)}$, celui-ci donne $${eff(t, 1)}$. Pour être sûr, traduis chaque programme avec $x$, puis développe.` }));
}
case 'Défi : modéliser un périmètre par une formule': {
const [c] = N, P = N[N.length - 1];
return f([[(P - c) / 2, 'Tu as compté une seule largeur et une seule longueur. Un rectangle a quatre côtés.'], [(P - c) / 4, 'Il y a deux longueurs : le nombre ajouté à $x$ compte donc deux fois.'], [P / 4, 'Tu as fait comme si les quatre côtés étaient égaux.'], [R + c, 'C\'est la longueur du rectangle. On demande $x$, la largeur.'], [P / 2, 'C\'est le demi-périmètre : une largeur plus une longueur.']]);
}
case 'Défi : rendre deux programmes équivalents': {
const M = [...s.matchAll(/(ajouter|multiplier (?:le résultat )?par) \$?(\d+)/g)].map((m) => Number(m[2])); if (M.length < 5) return [];
const [p, k, , n, l] = M;
return f([[p * k - n, `Dans le programme B, $${n}$ est lui aussi multiplié par $${l}$.`], [p - n, 'Tu as comparé les nombres ajoutés. Ils sont ensuite multipliés : développe les deux expressions.'], [p * k, 'C\'est le nombre qui apparaît en développant A. Il y en a déjà une partie dans B.'], [p - l * n, `Dans le programme A, $${p}$ est lui aussi multiplié.`], [p * k + l * n, 'Tu as additionné. On cherche ce qui manque au programme B pour arriver au même nombre.']]);
}
case 'Défi : choisir entre deux tarifs': {
const [c, u, v] = N;
return f([[R - 1, 'Pour ce nombre, les deux prix sont égaux. On veut que A soit **strictement** moins cher.'], [c / v, 'Tu as oublié le prix payé à chaque fois avec le tarif A.'], [c / u, 'Compare les deux tarifs : avec B aussi, on paie à chaque fois.'], [v - u, 'C\'est l\'économie faite à chaque fois avec A. Combien en faut-il pour rembourser la carte ?']]);
}
case 'Pour aller plus loin : calculer une image': {
const M = s.match(/l'image de \$(-?\d+)\$ par \$f\$ est \$(-?\d+)\$/), v = Number(s.match(/Calculer l'image de \$(-?\d+)/)[1]), k = M[2] - M[1] * M[1];
return f([[k, 'C\'est la valeur de $k$. Il reste à calculer l\'image demandée.'], [-v * v + k, `$(${v})^2$ est positif : c'est le produit de deux nombres négatifs.`], [v * v, 'Tu as calculé le carré. Il reste à tenir compte de $k$.'], [2 * v + k, 'Tu as multiplié par $2$ au lieu de prendre le carré.'], [v * v - k, 'Revois le signe de $k$ : remplace-le dans l\'égalité donnée pour le contrôler.']]);
}
case 'Pour aller plus loin : chercher un antécédent': {
const M = s.match(/l'image de \$(-?\d+)\$ par \$f\$ est \$(-?\d+)\$/), c = Number(s.match(/ax ([+-] \d+)/)[1].replace(' ', '')), r = Number(s.match(/antécédent de \$(-?\d+)/)[1]), k = (M[2] - c) / M[1];
return f([[k, 'C\'est la valeur de $a$. Il reste à résoudre l\'équation $f(x) = ' + r + '$.'], [k * r + c, `C'est l'image de $${r}$. Un antécédent est une valeur de départ : c'est $f(x)$ qui vaut $${r}$.`], [r - c, 'Il reste à diviser par la valeur de $a$.'], [(r + c) / k, 'Pour isoler $x$, on fait l\'opération inverse. Revois le nombre ajouté ou soustrait.']]);
}
case 'Pour aller plus loin : un nombre qui a deux antécédents': {
const M = s.match(/l'image de \$(-?\d+)\$ par \$f\$ est \$(-?\d+)\$/), k = M[2] - M[1] * M[1];
return f([[-R, 'C\'est bien un antécédent, mais on demande celui qui est négatif.'], [k, 'C\'est la valeur de $k$. Il reste à chercher les nombres dont l\'image est donnée.'], [R * R, 'C\'est la valeur de $x^2$. Quels nombres ont ce carré ?'], [-R * R, 'Tu as trouvé la valeur de $x^2$, au signe près. Quels nombres ont ce carré ?'], [-R * R / 2, 'Tu as divisé par $2$. On cherche un nombre qui, multiplié par lui-même, donne $x^2$.']]);
}
default: return [];
}
},
familles_4P2() {
return { 1: P1, 2: P2, 3: P3, 4: P4 };
}
});
const machine = (essais, op = '?') => fig(`Machine à une opération. ${essais.map(([e, s]) => `Entrée ${e}, sortie ${s}`).join('. ')}.`,
T(20, -10, 'entrée', { t: 12, c: C.gris }) + T(220, -10, 'sortie', { t: 12, c: C.gris }) + rect(85, 0, 70, 34 * essais.length + 6, { fond: C.bleu, f: 0.14 }) + T(120, 17 * essais.length + 11, op, { t: 22, g: 700 })
+ essais.map(([e, s], i) => T(20, 26 + 34 * i, moins(e), { t: 16, g: 700 }) + T(220, 26 + 34 * i, moins(s), { t: 16, g: 700 }) + fleche([40, 21 + 34 * i], [80, 21 + 34 * i], { w: 1.8 }) + fleche([158, 21 + 34 * i], [198, 21 + 34 * i], { w: 1.8 })).join(''));
const moins = (v) => String(v).replace('-', '−').replace('.', ',');
const titres = (P, x1, y1, nx, ny) => T(P.X(0) + 9, P.Y(y1) - 4, ny, { a: 'start', t: 12, c: C.gris }) + T(P.X(x1) + 10, P.Y(0) + 33, nx, { a: 'end', t: 12, c: C.gris });
const OPS = [['ajouter', (x, k) => x + k, (y, k) => y - k], ['soustraire', (x, k) => x - k, (y, k) => y + k], ['multiplier par', (x, k) => x * k, (y, k) => y / k], ['diviser par', (x, k) => x / k, (y, k) => y * k]];
const en = (t) => t.replace(/ \((.*)\)/, ' en $1');
const P1 = [
() => {
const o = rnd(0, 3), k = o < 2 ? rnd(3, 12) : rnd(2, 6), [mot, aller, retour] = OPS[o], inverse = pick([true, false]);
const X = cherche(() => [0, 0, 0].map(() => (o === 3 ? k : 1) * rnd(o === 1 ? k + 1 : 2, o === 3 ? 9 : o === 1 ? k + 15 : 12)), ([x, y, z]) => {
if (new Set([x, y, z]).size < 3) return false;
const Y = [x, y, z].map((t) => aller(t, k)), [juste, faux] = inverse ? [z, aller(Y[2], k)] : [Y[2], retour(z, k)];
const autre = [Y[0] - x, Y[1] - y].map((d) => (inverse ? Y[2] - d : z + d));
return new Set([...Y, x, y, z]).size === 6 && juste !== k && juste !== faux && (o < 2 || !autre.includes(juste));
});
const Y = X.map((x) => aller(x, k)), [x, y] = [X[2], Y[2]], juste = inverse ? x : y, donne = inverse ? y : x, d = Y[0] - X[0];
const signe = ['+', '-', '\\times', '\\div'][o], adm = (e) => (inverse ? y - e : x + e), op = `${mot} $${k}$`, inv = `${['soustraire', 'ajouter', 'diviser par', 'multiplier par'][o]} $${k}$`;
return exo({
title: 'Deviner ce que fait une machine', skill: 'Comprendre le lien entre la valeur de départ et la valeur obtenue',
statement: `Cette machine fait **toujours la même opération**, avec le même nombre (elle ajoute, soustrait, multiplie ou divise).${machine([[X[0], Y[0]], [X[1], Y[1]], inverse ? ['?', y] : [x, '?']])}${inverse ? `Quel nombre est **entré** quand $${y}$ sort ?` : `Quel nombre **sort** quand $${x}$ entre ?`}`, answer: String(juste),
hint1: 'Cherche une opération qui marche pour les deux premières lignes, pas seulement pour une.', hint2: `La machine sait ${mot} un nombre. Trouve lequel${inverse ? ', puis remonte de la sortie vers l\'entrée' : ''}.`,
solution: `Dans les deux premières lignes, la machine fait « ${op} » : $${X[0]} ${signe} ${k} = ${Y[0]}$ et $${X[1]} ${signe} ${k} = ${Y[1]}$.\n\n${inverse ? `Pour remonter de la sortie à l'entrée, on fait l'opération inverse, « ${inv} » : on trouve $${x}$.` : `On fait la même chose avec $${x}$ : il sort $${y}$.`}`,
fautes: net(juste, [
[inverse ? aller(y, k) : retour(x, k), inverse ? `$${y}$ est une sortie. Tu l'as fait entrer dans la machine : il faut remonter, avec l'opération inverse.` : `$${x}$ est une entrée. Tu es parti de la sortie : lis chaque ligne de gauche à droite.`],
...(o > 1 ? [[adm(d), 'Tu as utilisé l\'écart de la première ligne. Vérifie-le sur la deuxième : cet écart change.'], [adm(Y[1] - X[1]), 'Tu as utilisé l\'écart de la deuxième ligne. Vérifie-le sur la première : cet écart change.']] : []),
[k, 'C\'est le nombre utilisé par la machine. Il reste à faire l\'opération.'], [donne, SENS_X]])
});
},
() => {
const c = pick([
{ x: 'durée (min)', y: 'distance (km)', xs: [10, 60, 10], ys: [2, 14, 2], qui: 'la distance parcourue par un coureur en fonction de la durée', ph: (a, b) => `Au bout de $${a}$ min, il a parcouru $${b}$ km.`, un: (b) => `Il parcourt $${b}$ km chaque minute.` },
{ x: 'âge (semaines)', y: 'hauteur (cm)', xs: [1, 8, 1], ys: [10, 60, 10], qui: 'la hauteur d\'un plant de tomate en fonction de son âge', ph: (a, b) => `À $${a}$ ${pl(a, 'semaine')}, le plant mesure $${b}$ cm.`, un: (b) => `Le plant grandit de $${b}$ cm chaque semaine.` },
{ x: 'temps (min)', y: 'température (°C)', xs: [1, 8, 1], ys: [20, 100, 10], qui: 'la température de l\'eau d\'une casserole en fonction du temps de chauffage', ph: (a, b) => `Après $${a}$ min, l'eau est à $${b}$ °C.`, un: (b) => `L'eau gagne $${b}$ °C chaque minute.` },
{ x: 'quantité (kg)', y: 'prix (€)', xs: [1, 8, 1], ys: [4, 24, 2], qui: 'le prix payé pour des cerises en fonction de la quantité', ph: (a, b) => `Pour $${a}$ kg, on paie $${b}$ €.`, un: (b) => `Un kilogramme coûte $${b}$ €.` }]);
const [x0, x1, px] = c.xs, [y0, y1, py] = c.ys, prix = /prix/.test(c.y), chaud = /temp/.test(c.y), base = chaud ? 20 : 0;
const [a, b] = cherche(() => [rnd(x0 / px + (px === 1 ? 1 : 0), x1 / px) * px, rnd(y0 / py + (chaud ? 1 : 0), y1 / py) * py], ([u, v]) => u !== v && (prix ? v / u >= 3 && v / u <= 9 : px === 10 ? v / u >= 0.15 && v / u <= 0.3 : chaud ? (v - 20) / u >= 6 && (v - 20) / u <= 20 : v / u >= 5 && v / u <= 14));
const f = (x) => Math.min(chaud ? 100 : 1e9, base + (b - base) * (prix || px === 10 ? x / a : Math.pow(x / a, chaud ? 0.9 : 1.2))), X1 = x1 + px * 0.5, Y1 = y1 + py * 0.5, b2 = b + py > y1 ? b - py : b + py;
return qcm({
title: 'Traduire un point par une phrase', skill: 'Interpréter les coordonnées d\'un point d\'un graphique',
statement: `Ce graphique donne ${c.qui}.${repere({ x: [0, X1], y: [0, Y1], pasX: px, pasY: chaud ? 20 : py, courbes: [{ f }], points: [[a, b, 'M']], dit: `Graphique : ${c.x} sur l'axe horizontal, ${c.y} sur l'axe vertical. La courbe passe par le point M, d'abscisse ${a} et d'ordonnée ${b}.`, plus: (P) => titres(P, X1, Y1, c.x, c.y) })}Quelle phrase traduit le point $M$ ?`,
bon: c.ph(a, b),
faux: [[c.ph(b, a), 'Tu as échangé les deux nombres. L\'axe horizontal donne la valeur de départ, l\'axe vertical la valeur obtenue.'],
[c.un(b), 'Un point donne **une** entrée et **une** sortie. Il ne dit pas ce qui se passe pour chaque unité.'],
[c.ph(a, b2), 'Relis la hauteur du point sur l\'axe vertical : à quelle graduation correspond-elle ?']],
hint1: 'Que mesure l\'axe horizontal ? Que mesure l\'axe vertical ?', hint2: 'Descends du point $M$ jusqu\'à l\'axe horizontal : tu lis la valeur de départ.',
solution: `Sur l'axe horizontal (${en(c.x)}), on lit $${a}$ : c'est la valeur de départ.\n\nSur l'axe vertical (${en(c.y)}), on lit $${b}$ : c'est la valeur obtenue.\n\n${c.ph(a, b)}`
});
},
() => {
const [a, b] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([u, v]) => u !== v), m = pick([1, -1]), versFormule = pick([true, false]);
const S = m > 0 ? '+' : '-', mot = m > 0 ? 'ajouter' : 'soustraire', Mot = m > 0 ? 'Ajouter' : 'Soustraire';
const forme = (d, u, v) => (d ? `$y = ${u}(x ${S} ${v})$` : `$y = ${u}x ${S} ${v}$`), prog = (d, u, v) => (d ? `${Mot} $${v}$, puis multiplier le résultat par $${u}$.` : `Multiplier par $${u}$, puis ${mot} $${v}$.`);
const d = pick([true, false]), [donne, choix] = versFormule ? [prog, forme] : [forme, prog];
return qcm({
title: 'Associer un programme et une formule', skill: 'Passer d\'un programme de calcul à une formule, et inversement',
statement: versFormule ? `On choisit un nombre $x$ et on applique ce programme : « ${prog(d, a, b)} » Le résultat est $y$.\n\nQuelle formule traduit ce programme ?` : `On donne la formule ${forme(d, a, b)}. On part du nombre $x$.\n\nQuel programme donne $y$ ?`,
bon: choix(d, a, b),
faux: [[choix(!d, a, b), 'Les nombres sont bons, mais pas l\'ordre des étapes. Les parenthèses montrent ce que l\'on calcule en premier.'],
[choix(d, b, a), `Tu as échangé les deux nombres. Lequel multiplie ? Lequel ${m > 0 ? 'est ajouté' : 'est soustrait'} ?`],
[choix(!d, b, a), 'Ni l\'ordre des étapes, ni la place des nombres ne conviennent. Teste avec $x = 1$.']],
hint1: 'Quelle opération fait-on en premier sur $x$ ?', hint2: 'Une multiplication qui porte sur tout un résultat demande des parenthèses.',
solution: `${d ? `On commence par ${mot} $${b}$ : $x ${S} ${b}$. Puis on multiplie **tout** ce résultat par $${a}$ : $${a}(x ${S} ${b})$, avec des parenthèses.` : `On commence par multiplier par $${a}$ : $${a}x$. Puis on ${m > 0 ? 'ajoute' : 'soustrait'} $${b}$ : $${a}x ${S} ${b}$, sans parenthèses.`}\n\nLa réponse est : ${choix(d, a, b)}`
});
}
];
const FIXE = [
['On connaît le côté d\'un carré. On cherche son aire.', 1, 'on multiplie le côté par lui-même'],
['On connaît l\'aire d\'un carré. On cherche son périmètre.', 1, 'une seule longueur positive a ce carré : on trouve le côté, puis le périmètre'],
['On connaît le rayon d\'un cercle. On cherche sa longueur.', 1, 'on multiplie le rayon par $2\\pi$'],
['On connaît une durée en minutes. On la cherche en secondes.', 1, 'on multiplie par $60$'],
['On connaît un nombre. On cherche son carré.', 1, 'on multiplie le nombre par lui-même'],
['On connaît un nombre. On cherche son opposé.', 1, 'chaque nombre a un seul opposé'],
['On connaît l\'arête d\'un cube. On cherche son volume.', 1, 'le volume est arête × arête × arête'],
['On connaît le périmètre d\'un rectangle. On cherche son aire.', 0, 'avec un périmètre de $12$ cm, on peut avoir $1$ cm sur $5$ cm (aire $5$ cm²) ou $2$ cm sur $4$ cm (aire $8$ cm²)'],
['On connaît le carré d\'un nombre. On cherche ce nombre.', 0, '$9$ est le carré de $3$, mais aussi celui de $-3$'],
['On connaît la longueur d\'un rectangle. On cherche son périmètre.', 0, 'il faut aussi la largeur'],
['On connaît l\'âge d\'une personne. On cherche sa pointure.', 0, 'deux personnes du même âge peuvent avoir des pointures différentes'],
['On connaît l\'arrondi à l\'unité d\'un nombre. On cherche ce nombre.', 0, '$3{,}8$ et $4{,}1$ ont le même arrondi, $4$'],
['On connaît la moyenne de deux notes. On cherche la plus grande.', 0, '$10$ et $12$ ont pour moyenne $11$, comme $8$ et $14$'],
['On connaît le prénom d\'un élève. On cherche sa classe.', 0, 'deux élèves de classes différentes peuvent avoir le même prénom']
];
const P2 = [
() => {
const choix = cherche(() => melange(FIXE).slice(0, 4), (l) => { const n = l.filter((p) => p[1]).length; return n > 0 && n < 4 && !(l.includes(FIXE[0]) && l.includes(FIXE[4])); });
return multi({
titre: 'Un seul résultat possible ?', competence: 'Reconnaître une grandeur qui dépend d\'une autre',
sujet: 'Parfois, connaître une valeur de départ suffit pour trouver **un seul** résultat. Parfois, plusieurs résultats restent possibles.', question: 'Quelles situations donnent un seul résultat possible ?',
propositions: choix.map(([t, v, p]) => ({ t, v: !!v, p: `${p[0].toUpperCase()}${p.slice(1)}.` })),
indice: 'Pour chaque situation, essaie de trouver deux résultats différents avec la même valeur de départ.', indice2: 'Une formule ou une règle de calcul, qui n\'utilise que la valeur donnée, conduit à un seul résultat.'
});
},
() => {
const carre = Math.random() < 0.3, t = cherche(() => {
const X = melange([-2, -1, 1, 2, 3, 4, 5, 6]).slice(0, 4).sort((x, y) => x - y), a = carre ? 1 : pick([2, 3, 4, 5, -2, -3]), b = rnd(-6, 8, [0]), f = carre ? (x) => x * x + b : (x) => a * x + b, x0 = X.find((x) => x > 0), y0 = f(x0);
const lin = (u, v) => ({ s: `$y = ${poly([u, v])}$`, f: (x) => u * x + v }), autre = pick([2, 3, 4, 5].filter((u) => u !== a));
const F = [lin(1, y0 - x0), lin(autre, y0 - autre * x0), ...(y0 % x0 === 0 && y0 ? [lin(y0 / x0, 0)] : []), ...(carre ? [lin(2, b)] : [{ s: `$y = ${poly([1, 0, y0 - x0 * x0])}$`, f: (x) => x * x + y0 - x0 * x0 }]), ...(b > 1 && a > 1 && !carre ? [lin(b, a)] : [])];
return { X, x0, f, b, F, bon: carre ? `$y = ${poly([1, 0, b])}$` : lin(a, b).s };
}, ({ X, f, F, x0 }) => X[0] < 0 && x0 && X.every((x) => Math.abs(f(x)) < 40) && F.every((g) => X.filter((x) => g.f(x) !== f(x)).length >= 2));
return qcm({
title: 'Quelle formule donne ce tableau ?', skill: 'Passer d\'un tableau de valeurs à une formule',
statement: `Ce tableau donne $y$ en fonction de $x$.\n\n${tableau([['$x$', ...t.X.map((x) => `$${x}$`)], ['$y$', ...t.X.map((x) => `$${t.f(x)}$`)]])}\n\nQuelle formule convient ?`,
bon: t.bon, faux: melange(t.F).map((g) => { const x = t.X.find((u) => g.f(u) !== t.f(u)); return [g.s, `Teste toutes les colonnes : pour $x = ${x}$, cette formule donne $${g.f(x)}$, et le tableau $${t.f(x)}$.`]; }),
hint1: 'Une formule doit marcher pour **toutes** les colonnes. Teste chaque formule avec plusieurs valeurs de $x$.', hint2: `Avec $x = ${t.x0}$, plusieurs formules peuvent donner $${t.f(t.x0)}$. Essaie aussi avec $x = ${t.X[0]}$.`,
solution: `On remplace $x$ par chaque nombre de la première ligne. Seule la formule ${t.bon} donne la bonne valeur dans les quatre colonnes :\n\n${t.X.map((x) => `- pour $x = ${x}$, on obtient $${t.f(x)}$${x === t.X[3] ? '.' : '\u202f;'}`).join('\n')}`
});
},
() => {
const v = cherche(() => ({ x: rnd(-5, 8, [0, 1]), a: rnd(2, 6), b: rnd(2, 9), k: rnd(0, 3) }), ({ x, a, b, k }) => { const [f] = calc(k, x, a, b); return Math.abs(f) < 90 && f !== x && f !== 0 && fauxLutin(k, x, a, b).every(([z]) => z !== f); });
const { x, a, b, k } = v, [r, et] = calc(k, x, a, b);
const lignes = [[`mettre R à N + ${b}`, 'mettre R à R × N'], [`mettre R à ${a} × N`, `ajouter ${b} à R`, 'mettre R à R + N'], ['mettre R à N × N', `ajouter ${b} à R`], [`mettre R à N - ${b}`, `mettre R à ${a} × R`, 'mettre R à R + N']][k];
return exo({
title: 'Ce que dit le lutin', skill: 'Exécuter un programme qui réutilise la valeur de départ',
statement: `Voici un programme Scratch, écrit ligne par ligne. N et R sont deux variables.${programme(['demander un nombre et attendre', 'mettre N à réponse', ...lignes, 'dire R'])}On répond $${x}$. Quel nombre le lutin dit-il ?`, answer: String(r),
hint1: 'Écris les valeurs de N et de R après chaque ligne. N garde la valeur de départ.', hint2: `Après la première ligne qui change R, la variable R vaut $${et[0]}$.`,
solution: `N vaut $${x}$ pendant tout le programme. R change à chaque ligne :\n\n${et.map((z, i) => `- « ${lignes[i]} » : R vaut $${z}$${i === et.length - 1 ? '.' : '\u202f;'}`).join('\n')}\n\nLe lutin dit $${r}$.`,
fautes: net(r, [...et.slice(0, -1).reverse().map((z) => [z, 'C\'est la valeur de R avant la dernière ligne qui la change. Continue jusqu\'au bout.']), ...fauxLutin(k, x, a, b), [x, 'C\'est la valeur de N, la réponse donnée au lutin. On demande la valeur finale de R.']])
});
}
];
function calc(k, x, a, b) { const e = [[x + b, (x + b) * x], [a * x, a * x + b, a * x + b + x], [x * x, x * x + b], [x - b, a * (x - b), a * (x - b) + x]][k]; return [e[e.length - 1], e]; }
function fauxLutin(k, x, a, b) {
return [[[(x + b) ** 2, 'Tu as multiplié R par lui-même. N garde la valeur de départ : la dernière ligne multiplie R par N.'], [x + b * x, 'La dernière ligne multiplie toute la valeur de R, pas seulement le nombre ajouté.']],
[[2 * (a * x + b), 'Tu as ajouté R à lui-même. N garde la valeur de départ : la dernière ligne ajoute N.'], [a * (x + b) + x, 'La multiplication se fait avant l\'ajout : suis les lignes dans l\'ordre.']],
[[2 * x + b, 'N × N est le carré de N, pas son double.'], ...(x < 0 ? [[-x * x + b, 'Le produit de deux nombres négatifs est positif.']] : [])],
[[2 * a * (x - b), 'Tu as ajouté R à lui-même. N garde la valeur de départ : la dernière ligne ajoute N.'], [a * x - b + x, 'La multiplication porte sur toute la valeur de R, pas seulement sur N.']]][k];
}
const LIQUIDE = { nom: 'la hauteur d\'eau dans une baignoire', x: 'temps (min)', y: 'hauteur (cm)', U: 'on ouvre le robinet', V: 'l\'eau monte vite', L: 'l\'eau monte lentement', P: 'on ferme le robinet et on attend', D: 'on vide une partie de l\'eau' };
const VELO = { nom: 'la distance entre un cycliste et sa maison', x: 'temps (min)', y: 'distance (km)', U: 'il s\'éloigne de chez lui', V: 'il s\'éloigne vite', L: 'il s\'éloigne lentement', P: 'il s\'arrête', D: 'il revient vers chez lui', cote: { U: 'il monte une côte', V: 'il monte une côte raide', L: 'il monte une côte douce', P: 'il roule sur du plat', D: 'il descend une côte' } };
const SUITES = ['UPD', 'UDP', 'VPL', 'LPV', 'VLD', 'LVD', 'VLP', 'LVP', 'VDL', 'LDV', 'UPU', 'UDU'], SIGNE = { U: 1, V: 1, L: 1, P: 0, D: -1 };
const ordres = (l) => (l.length < 2 ? [l.join(';')] : l.flatMap((x, i) => ordres(l.filter((_, j) => j !== i)).map((s) => `${x};${s}`)));
const signes = (m) => [...m].map((c) => SIGNE[c]).join(), P3 = [
() => {
const trois = pick([true, true, false]), t = cherche(() => {
const c = rnd(-3, 4), R = trois ? [rnd(-4, -1), rnd(-1, 2), rnd(1, 5)] : [rnd(-4, 0), rnd(1, 5)], s = pick([1, -1]);
const f0 = (x) => R.reduce((p, z) => p * (x - z), 1), de = R[0] - (trois ? 0.6 : 1), a = R[R.length - 1] + (trois ? 0.6 : 1);
let M = 0; for (let x = de; x <= a; x += 0.05) M = Math.max(M, Math.abs(f0(x)));
const k = s * (trois ? 2.6 : 3.4) / M; return { c, R, f: (x) => c + k * f0(x), de, a };
}, ({ c, R }) => R.every((z, i) => !i || z - R[i - 1] >= 2) && !R.includes(c) && c !== -1);
const { c, R, f, de, a } = t, juste = R.join(';'), autre = c >= de && c <= a ? Math.round(f(c) * 10) / 10 : null;
return exo({
title: 'Toutes les valeurs de départ sur une courbe', skill: 'Lire sur une courbe les valeurs de départ qui donnent une valeur obtenue',
statement: `Cette courbe donne $y$ en fonction de $x$.${repere({ x: [-5, 6], y: [Math.min(0, c - 4), Math.max(1, c + 4)], pasX: 1, pasY: 1, courbes: [{ f, de, a }], dit: `Courbe tracée pour x entre ${moins(Math.round(de * 10) / 10)} et ${moins(Math.round(a * 10) / 10)}. Elle passe par les points ${R.map((z) => `(${moins(z)} ; ${moins(c)})`).join(', ')}. Elle ne passe par aucun autre point d'ordonnée ${moins(c)}.` })}Quelles sont **toutes** les valeurs de $x$ pour lesquelles $y = ${c}$ ?\n\n*Les écrire de la plus petite à la plus grande, séparées par un point-virgule, par exemple 7;9.*`, answer: juste,
hint1: 'Le nombre donné est une valeur de $y$ : sur quel axe faut-il partir ?', hint2: `Trace l'horizontale qui passe par $${c}$ sur l'axe vertical. Repère tous les points où elle coupe la courbe, puis descends (ou monte) vers l'axe horizontal.`, acceptedAnswers: ordres(R),
solution: `On part de $${c}$ sur l'axe **vertical**. L'horizontale coupe la courbe en ${R.length === 2 ? 'deux' : 'trois'} points. On lit leurs abscisses sur l'axe horizontal : ${R.map((z) => `$${z}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}.\n\nCes ${R.length === 2 ? 'deux' : 'trois'} valeurs de départ donnent la même valeur obtenue, $${c}$.`,
fautes: [...(autre === null || R.includes(autre) ? [] : [{ a: rep(autre), m: `Tu es parti de $${c}$ sur l'axe horizontal. Ici, $${c}$ est une valeur de $y$ : pars de l'axe vertical.` }]),
{ a: R.map(String), m: 'Cette valeur convient. Suis l\'horizontale d\'un bout à l\'autre de la courbe : la rencontre-t-elle ailleurs ?' },
...(trois ? [{ a: [R.slice(0, 2), R.slice(1), [R[0], R[2]]].map((l) => l.join(';')), m: 'Ces valeurs conviennent. Suis l\'horizontale d\'un bout à l\'autre : as-tu regardé toute la courbe ?' }] : []),
{ a: R.map((z) => `(${z};${c})`), m: 'Ce sont les coordonnées d\'un point. On demande seulement les valeurs de $x$.' }]
});
},
() => {
const m = pick(SUITES), c = pick([LIQUIDE, VELO]), eau = c === LIQUIDE, d = [rnd(2, 4), rnd(2, 4), rnd(2, 4)], pente = { U: 2, V: 3, L: 1, P: 0 };
const P = [[0, 0]]; [...m].forEach((k, i) => { const [x, y] = P[i]; P.push([x + d[i], k === 'D' ? Math.max(eau || i < 2 ? 1 : 0, y - 2 * d[i]) : y + pente[k] * d[i]]); });
const X = P[3][0], H = Math.max(...P.map((p) => p[1])), ux = 270 / X, uy = 150 / H, Z = P.map(([x, y]) => [x * ux, 150 - y * uy]);
let s = ''; for (let x = 0; x <= X; x++) s += L(x * ux, 0, x * ux, 150, { c: C.gris, w: 0.4 }) + (x ? T(x * ux, 167, x, { t: 12, c: C.gris }) : '');
s += fleche([-4, 150], [286, 150], { w: 1.6 }) + fleche([0, 154], [0, -14], { w: 1.6 }) + ligne(Z, { c: C.bleu, w: 2.6 }) + T(9, -8, c.y.replace(/ \(.*/, ''), { a: 'start', t: 12, c: C.gris }) + T(286, 184, c.x, { a: 'end', t: 12, c: C.gris }) + T(-8, 164, 0, { t: 12, c: C.gris });
const sens = [...m].map((k, i) => `de ${P[i][0]} à ${P[i + 1][0]} min, elle ${{ U: 'monte', V: 'monte fortement', L: 'monte doucement', P: 'est horizontale', D: 'descend' }[k]}`);
const dire = (n, v = c) => { const w = [...n].map((k) => v[k]); const p = `${w[0]}, puis ${w[1].replace(/^il /, '')}, puis ${w[2].replace(/^il /, '')}`; return `${p[0].toUpperCase()}${p.slice(1)}.`.replace(/puis on ouvre le robinet/g, 'puis on rouvre le robinet').replace(/puis s'éloigne de chez lui/g, 'puis s\'éloigne de nouveau'); };
const faux = melange(SUITES.filter((n) => signes(n) !== signes(m) || ('VL'.includes(m[0]) && 'VL'.includes(n[0]) && n !== m))).map((n) => { const i = [0, 1, 2].find((j) => n[j] !== m[j] && (SIGNE[n[j]] !== SIGNE[m[j]] || (n[j] !== 'U' && m[j] !== 'U'))); return i === undefined ? null : [dire(n), `Regarde la courbe entre $${P[i][0]}$ et $${P[i + 1][0]}$ min. Raconte-t-elle bien « ${(i && n[i] === 'U' ? { U: eau ? 'on rouvre le robinet' : 'il s\'éloigne de nouveau' } : c)[n[i]]} » ?`, signes(n) === signes(m) ? 0 : 1]; }).filter(Boolean).sort((u, v) => u[2] - v[2]).map(([t, w]) => [t, w]);
if (c.cote && m.includes('P')) faux.unshift([dire(m, c.cote), 'La courbe n\'est pas un dessin de la route. Elle donne la **distance** entre le cycliste et sa maison, pas l\'altitude.']);
return qcm({
title: 'L\'histoire racontée par un graphique', skill: 'Interpréter les variations d\'une grandeur sur un graphique',
statement: `Ce graphique donne ${c.nom} en fonction du temps.${fig(`Graphique : temps en minutes sur l'axe horizontal, ${c.y.replace(/ \(.*/, '')} sur l'axe vertical. La courbe est formée de trois segments : ${sens.join(' ; ')}.`, s)}Quelle histoire correspond à ce graphique ?`,
bon: dire(m), faux,
hint1: 'Découpe la courbe en trois morceaux. Sur chacun, la grandeur augmente-t-elle, diminue-t-elle ou reste-t-elle la même ?', hint2: /V|L/.test(m) ? 'Compare aussi les pentes : plus la courbe est raide, plus la grandeur change vite.' : `Un morceau horizontal veut dire que ${eau ? 'la hauteur d\'eau' : 'la distance'} ne change pas.`,
solution: `On lit la courbe de gauche à droite.\n\n${[...m].map((k, i) => `- De $${P[i][0]}$ à $${P[i + 1][0]}$ min, elle ${{ U: 'monte : la grandeur augmente', V: 'monte en pente raide : la grandeur augmente vite', L: 'monte en pente douce : la grandeur augmente lentement', P: 'est horizontale : la grandeur ne change pas', D: 'descend : la grandeur diminue' }[k]}.`).join('\n')}\n\nL'histoire est donc : ${dire(m)}`
});
},
() => {
const k = rnd(0, 2), t = cherche(() => ({ x: rnd(2, 9), p: rnd(2, 9), a: rnd(2, 6), c: rnd(2, 12) }), ({ x, p, a, c }) => { const [r, z] = trou(k, x, p, a, c); return new Set([x, p, a, c]).size === 4 && r > 0 && r <= 90 && !fauxTrou(k, x, p, a, c, r).some(([u]) => Math.abs(u - z) < 1e-9); });
const { x, p, a, c } = t, [r, z] = trou(k, x, p, a, c), T1 = '■';
const etapes = [[`ajouter ${T1}`, `multiplier le résultat par $${a}$`, `soustraire $${c}$`], [`ajouter $${p}$`, `multiplier le résultat par ${T1}`, `soustraire $${c}$`], [`multiplier par $${a}$`, `ajouter ${T1}`, `multiplier le résultat par $${c}$`]][k];
const sol = [`Avant de soustraire $${c}$, on avait $${r} + ${c} = ${r + c}$. Avant de multiplier par $${a}$, on avait $${r + c} \\div ${a} = ${x + p}$.\n\nOn est passé de $${x}$ à $${x + p}$ : on a ajouté $${p}$.`,
`Au départ, $${x} + ${p} = ${x + p}$. À la fin, avant de soustraire $${c}$, on avait $${r} + ${c} = ${r + c}$.\n\nOn est passé de $${x + p}$ à $${r + c}$ par une multiplication : $${r + c} \\div ${x + p} = ${a}$.`,
`Au départ, $${x} \\times ${a} = ${x * a}$. À la fin, avant de multiplier par $${c}$, on avait $${r} \\div ${c} = ${x * a + p}$.\n\nOn est passé de $${x * a}$ à $${x * a + p}$ : on a ajouté $${p}$.`][k];
return exo({
title: 'Un nombre effacé dans un programme', skill: 'Combiner un calcul direct et un retour en arrière',
statement: `Une tache cache un nombre de ce programme. Il est remplacé par ${T1}.\n\n- Choisir un nombre\n${etapes.map((e) => `- ${e[0].toUpperCase()}${e.slice(1)}`).join('\n')}\n\nEn choisissant $${x}$, on obtient $${r}$. Quel est le nombre caché ?`, answer: String(z),
hint1: 'Avance depuis le début, et remonte depuis la fin, jusqu\'à l\'étape cachée.', hint2: k === 2 ? `Juste avant la dernière étape, on avait $${r} \\div ${c}$.` : `Juste avant la dernière étape, on avait $${r} + ${c}$.`,
solution: sol + `\n\nLe nombre caché est $${z}$.`,
fautes: net(z, fauxTrou(k, x, p, a, c, r))
});
}
];
function trou(k, x, p, a, c) { return [[(x + p) * a - c, p], [(x + p) * a - c, a], [(x * a + p) * c, p]][k]; }
function fauxTrou(k, x, p, a, c, r) {
return [
[[x + p, 'C\'est la valeur obtenue après l\'étape cachée. Quel nombre a-t-on ajouté au nombre de départ ?'], [r + c - a * x, 'La multiplication porte sur tout le résultat : le nombre caché est multiplié lui aussi.'], [(r - c) / a - x, 'Pour défaire une soustraction, on ajoute.'], [r / a - x, 'Tu as oublié de défaire la dernière étape, la soustraction.'], [r + c, 'C\'est la valeur avant la dernière étape. Continue à remonter.']],
[[r + c, 'C\'est la valeur avant la dernière étape. Par combien a-t-on multiplié pour y arriver ?'], [r + c - x - p, 'Tu as cherché le nombre à ajouter. L\'étape cachée est une multiplication.'], [(r - c) / (x + p), 'Pour défaire une soustraction, on ajoute.'], [r / (x + p), 'Tu as oublié de défaire la dernière étape, la soustraction.'], [(r + c) / x, 'Tu as oublié l\'addition du début : le nombre choisi ne va pas directement dans la multiplication.'], [x + p, 'C\'est la valeur avant l\'étape cachée. Il faut encore remonter depuis la fin.']],
[[x * a + p, 'C\'est la valeur obtenue après l\'étape cachée. Quel nombre a-t-on ajouté pour y arriver ?'], [r - x * a * c, 'La dernière multiplication porte aussi sur le nombre caché. Commence par diviser le résultat.'], [r - c - x * a, 'Pour défaire une multiplication, on divise.'], [r / c - x, 'Tu as oublié la première étape, la multiplication.'], [x * a, 'C\'est la valeur avant l\'étape cachée. Il faut encore remonter depuis la fin.'], [r - x * a, 'Il y a encore une multiplication après l\'étape cachée. Commence par la défaire.']]
][k];
}
const u = 24, tri = (x, haut) => (haut ? [[x, u], [x + u, u], [x + u / 2, 0]] : [[x + u / 2, 0], [x + 1.5 * u, 0], [x + u, u]]);
const MOTIFS = [
{ nom: 'carrés', a: 3, b: 1, objet: 'allumettes', de: 'd\'allumettes', dit: 'Le motif n est une rangée de n carrés collés.', larg: (n) => n * u, dessin: (n) => Array.from({ length: n }, (_, i) => rect(i * u, 0, u, u, { w: 2.4 })).join(''), pourquoi: 'Le premier carré demande $4$ allumettes. Chaque carré suivant en demande $3$ de plus, car un côté est déjà posé.' },
{ nom: 'triangles', a: 2, b: 1, objet: 'allumettes', de: 'd\'allumettes', dit: 'Le motif n est une rangée de n triangles collés, un sur deux à l\'envers.', larg: (n) => (n + 1) * u / 2, dessin: (n) => Array.from({ length: n }, (_, i) => polygone(tri(Math.floor(i / 2) * u, i % 2 === 0), { w: 2.4 })).join(''), pourquoi: 'Le premier triangle demande $3$ allumettes. Chaque triangle suivant en demande $2$ de plus, car un côté est déjà posé.' },
{ nom: 'croix', a: 4, b: 1, objet: 'carreaux', de: 'de carreaux', dit: 'Le motif n est une croix : un carreau au centre et quatre branches de n carreaux.', larg: (n) => (2 * n + 1) * 11, dessin: (n) => { let s = ''; for (let i = -n; i <= n; i++) s += rect((n + i) * 11, n * 11, 11, 11, { fond: C.bleu, f: 0.3, w: 1.2 }) + (i ? rect(n * 11, (n + i) * 11, 11, 11, { fond: C.bleu, f: 0.3, w: 1.2 }) : ''); return s; }, pourquoi: 'Il y a un carreau au centre. À chaque motif, les quatre branches gagnent un carreau chacune : $4$ de plus.' },
{ nom: 'tables', a: 2, b: 2, objet: 'chaises', de: 'de chaises', dit: 'Le motif n est une rangée de n tables carrées collées, avec une chaise à chaque bord libre.', larg: (n) => n * 22 + 16, dessin: (n) => { const c = (x, y) => rect(x, y, 7, 7, { fond: C.orange, f: 0.6, w: 1 }); let s = c(0, 18) + c(n * 22 + 9, 18); for (let i = 0; i < n; i++) s += rect(8 + i * 22, 10, 22, 22, { w: 1.8, fond: C.bleu, f: 0.15 }) + c(15 + i * 22, 1) + c(15 + i * 22, 34); return s; }, pourquoi: 'Chaque table a une chaise de chaque côté : $2$ par table. Il y a aussi une chaise à chaque bout de la rangée : $2$ en tout.' }
];
const P4 = [
() => {
const M = pick(MOTIFS), { a, b } = M, inverse = pick([true, false]), f = (n) => a * n + b;
let x = 0; const dessin = [1, 2, 3].map((n) => { const w = M.larg(n), s = `<g transform="translate(${x} ${M.nom === 'croix' ? (3 - n) * 11 : 0})">${M.dessin(n)}</g>`, t = T(x + w / 2, M.nom === 'croix' ? 98 : M.nom === 'tables' ? 62 : 46, `motif ${n}`, { t: 13, c: C.gris }); x += Math.max(w, 48) + 24; return s + t; }).join('');
const n = rnd(12, 45), stock = a * n, max = Math.floor((stock - b) / a);
const ouvre = `Voici les trois premiers motifs d'une suite. Les suivants grandissent toujours de la même façon.${fig(`${M.dit} Motif 1 : ${f(1)} ${M.objet}. Motif 2 : ${f(2)} ${M.objet}. Motif 3 : ${f(3)} ${M.objet}.`, dessin)}`;
const formule = `${M.pourquoi} Le motif $n$ compte donc $${a}n + ${b}$ ${M.objet}.`;
return exo({
title: 'Un motif qui grandit', skill: 'Trouver une formule pour prévoir, puis l\'utiliser dans les deux sens',
statement: inverse ? `${ouvre}On a $${stock}$ ${M.objet}. Quel est le numéro du **plus grand** motif que l'on peut construire ?` : `${ouvre}Combien ${M.de} faut-il pour construire le motif $${n}$ ?`, answer: String(inverse ? max : f(n)),
hint1: `Compte les ${M.objet} des trois motifs. Combien y en a-t-il de plus à chaque fois ?`, hint2: inverse ? `Le motif $n$ compte $${a}n + ${b}$ ${M.objet}. Ce nombre ne doit pas dépasser $${stock}$.` : `Il y en a $${f(1)}$ au motif $1$, puis $${a}$ de plus à chaque motif.`,
solution: inverse ? `${formule}\n\nOn a $${stock}$ ${M.objet}. Le motif $${max}$ en demande $${a} \\times ${max} + ${b} = ${f(max)}$ : c'est possible. Le motif $${max + 1}$ en demande $${f(max + 1)}$ : il en manque.\n\nLe plus grand motif possible est le motif $${max}$.` : `${formule}\n\nPour $n = ${n}$, on obtient $${a} \\times ${n} + ${b} = ${f(n)}$ ${M.objet}.`,
fautes: net(inverse ? max : f(n), inverse
? [[stock / a, `Le motif $${stock / a}$ demande un peu plus que $${a} \\times ${stock / a}$ ${M.objet}. Compte bien ceux du motif $1$.`.replace('ceux', M.objet === 'carreaux' ? 'ceux' : 'celles')], [a * stock + b, `$${stock}$ est le nombre ${M.de}, pas le numéro du motif. Ici, on cherche la valeur de départ.`], [Math.floor(stock / f(1)), 'Tu as compté comme si chaque motif ajoutait autant que le premier. Regarde ce qui s\'ajoute entre deux motifs.'], [f(max), `C'est le nombre ${M.de} du plus grand motif. On demande son numéro.`]]
: [[a * n, `Contrôle avec le motif $1$ : ta méthode donne-t-elle bien $${f(1)}$ ?`], [f(1) * n, 'Le nombre d\'objets n\'est pas proportionnel au numéro du motif. Regarde ce qui s\'ajoute entre deux motifs.'], [f(1) + a * n, `Pour aller du motif $1$ au motif $${n}$, combien de fois ajoute-t-on $${a}$ ?`], [f(3) + a * n, `Pour aller du motif $3$ au motif $${n}$, combien de fois ajoute-t-on $${a}$ ?`], [f(3) * n, 'Le nombre d\'objets n\'est pas proportionnel au numéro du motif. Regarde ce qui s\'ajoute entre deux motifs.']])
});
},
() => {
const t = cherche(() => ({ x: rnd(2, 12), a: rnd(2, 6), b: rnd(2, 9), m: pick([1, -1]), d: pick([true, false]) }), ({ x, a, b, m, d }) => { const [s, r] = echange(x, a, b, m, d); return a !== b && s > 0 && r > 0 && ![s, x, a, b].includes(r) && x + m * b > 0; });
const { x, a, b, m, d } = t, [s, r] = echange(x, a, b, m, d), A = `× ${a}`, B = `${m > 0 ? '+' : '−'} ${b}`, [o1, o2] = d ? [A, B] : [B, A], ajoute = m > 0 ? 'ajoute' : 'soustrait', S = m > 0 ? '+' : '-';
const ligne2 = (y, p, q, fin) => rect(56, y, 58, 36, { fond: C.bleu, f: 0.14 }) + T(85, y + 24, p, { t: 16, g: 700 }) + rect(158, y, 58, 36, { fond: C.orange, f: 0.14 }) + T(187, y + 24, q, { t: 16, g: 700 }) + [[26, 52], [118, 154], [220, 246]].map(([i, j]) => fleche([i, y + 18], [j, y + 18], { w: 1.8 })).join('') + T(12, y + 24, 'x', { t: 17, g: 700 }) + T(264, y + 24, fin, { t: 17, g: 700 });
const depart = d ? `On remonte : $${s} ${m > 0 ? '-' : '+'} ${b} = ${a * x}$, puis $${a * x} \\div ${a} = ${x}$. Le nombre entré est $${x}$.` : `On remonte : $${s} \\div ${a} = ${x + m * b}$, puis $${x + m * b} ${m > 0 ? '-' : '+'} ${b} = ${x}$. Le nombre entré est $${x}$.`;
return exo({
title: 'Deux boîtes échangées', skill: 'Remonter un programme, puis en suivre un autre',
statement: `Un nombre $x$ entre dans deux boîtes branchées l'une après l'autre. Il sort $${s}$.${fig(`Premier branchement : x, puis ${o1}, puis ${o2}, sortie ${s}. Deuxième branchement : x, puis ${o2}, puis ${o1}, sortie inconnue.`, ligne2(0, o1, o2, s) + ligne2(58, o2, o1, '?'))}On échange les deux boîtes, et on fait entrer **le même** nombre $x$. Quel nombre sort ?`, answer: String(r),
hint1: 'Le nombre $x$ est le même dans les deux branchements. Commence par le trouver.', hint2: d ? `La dernière boîte du premier branchement ${ajoute} $${b}$ : avant elle, on avait $${m > 0 ? s - b : s + b}$.` : `La dernière boîte du premier branchement multiplie par $${a}$ : avant elle, on avait $${s} \\div ${a}$.`,
solution: `${depart}\n\nDans l'autre sens : ${d ? `$${x} ${S} ${b} = ${x + m * b}$, puis $${x + m * b} \\times ${a} = ${r}$` : `$${x} \\times ${a} = ${a * x}$, puis $${a * x} ${S} ${b} = ${r}$`}.\n\nIl sort $${r}$. L'ordre des boîtes change le résultat.`,
fautes: net(r, [[s, 'Échanger les boîtes change le résultat : on ne multiplie pas la même chose.'], [x, 'C\'est le nombre $x$ entré dans les boîtes. Fais-le maintenant passer dans le deuxième branchement.'], [d ? (s + m * b) * a : s * a + m * b, `Tu as fait entrer $${s}$ dans le deuxième branchement. C'est une sortie : cherche d'abord $x$.`],
[d ? x + m * b : a * x, 'C\'est ce qui sort de la première boîte du deuxième branchement. Il reste une boîte.'], [d ? a * x : x + m * b, 'C\'est un résultat intermédiaire du premier branchement. Continue à remonter pour trouver $x$.']])
});
},
() => {
const L0 = rnd(12, 46), f = (x) => x * (L0 - 2 * x), X = Array.from({ length: Math.ceil(L0 / 2) - 1 }, (_, i) => i + 1), A = Math.max(...X.map(f)), x = X.find((i) => f(i) === A), deux = X.filter((i) => f(i) === A).length > 1, p = prenom(), animal = pick(['des poules', 'des lapins', 'deux chèvres', 'des canards']);
const c = Math.round(L0 / 3), autour = [x - 1, x, x + 1, x + 2].filter((i) => X.includes(i));
return exo({
title: 'Le plus grand enclos contre un mur', skill: 'Modéliser une aire par une formule et chercher la plus grande valeur',
statement: `${p.nom} construit un enclos rectangulaire contre un mur, pour ${animal}. Il faut du grillage sur **trois côtés** seulement. ${p.il[0].toUpperCase()}${p.il.slice(1)} utilise $${L0}$ m de grillage, en tout.${fig(`Enclos rectangulaire. Le côté du haut est un mur, sans grillage. Les deux côtés qui touchent le mur mesurent x. Le côté parallèle au mur n'a pas de longueur indiquée.`, rect(0, 0, 250, 12, { fond: C.gris, f: 0.5, w: 1 }) + T(125, -7, 'mur', { t: 13, c: C.gris }) + ligne([[40, 12], [40, 92], [210, 92], [210, 12]], { c: C.bleu, w: 2.8 }) + T(24, 58, 'x', { t: 16, g: 700 }) + T(226, 58, 'x', { t: 16, g: 700 }) + T(125, 58, 'enclos', { t: 14, c: C.gris }))}La longueur $x$ est un nombre **entier** de mètres. Quelle est la plus grande aire possible, en m² ?`, answer: String(A),
hint1: 'Choisis une valeur de $x$. Combien de grillage reste-t-il pour le troisième côté ? Calcule l\'aire, puis essaie une autre valeur.', hint2: `Le troisième côté mesure $${L0} - 2x$. Fais un tableau de valeurs de l'aire $x \\times (${L0} - 2x)$.`,
solution: `Les deux côtés de longueur $x$ utilisent $2x$ mètres. Le troisième côté mesure $${L0} - 2x$, et l'aire vaut $x \\times (${L0} - 2x)$.\n\nOn calcule des valeurs. L'aire augmente, puis diminue :\n\n${tableau([['$x$', ...autour.map((i) => `$${i}$`)], ['aire', ...autour.map((i) => `$${f(i)}$`)]])}\n\nLa plus grande aire est $${A}$ m², ${deux ? `obtenue pour $x = ${x}$ et pour $x = ${x + 1}$` : `obtenue pour $x = ${x}$`}.`,
fautes: net(A, [[f(c), 'Tu as peut-être pris trois côtés égaux ou presque. Essaie avec une valeur de $x$ plus petite.'], [x, 'C\'est peut-être la valeur de $x$. On demande l\'aire de l\'enclos.'], [L0 * L0 / 16, 'Tu as peut-être pris un carré avec du grillage sur les quatre côtés. Le mur remplace un côté.'], ...[x - 1, deux ? x + 2 : x + 1, x - 2, x + 3].filter((i) => X.includes(i)).map((i) => [f(i), 'Cette aire est possible, mais on peut faire mieux. Essaie les valeurs de $x$ voisines.'])])
});
}
];
function echange(x, a, b, m, d) { const v = a * x + m * b, w = a * (x + m * b); return d ? [v, w] : [w, v]; }
})();
(window.MathsChapitres = window.MathsChapitres || {})["4P2"] = "1b84b3";
