// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/generators6e.js, js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateOrg1(tier = 1, mastery = 0) {
return this._h3a_run('Org1', tier, mastery, {
1: ['L', 'tab1', 'graph1', 'vocab1'],
2: ['L', 'tabant2', 'graphant2', 'formsq2'],
3: ['L', 'count3', 'ctx3', 'prog3'],
4: ['L', 'ant4', 'comp4', 'sym4']
});
},
generateOrg3(tier = 1, mastery = 0) {
return this._h3a_run('Org3', tier, mastery, {
1: ['L', 'readb1', 'lin1', 'point1', 'nature1'],
2: ['L', 'reada2', 'pct2', 'tab2', 'taux2', 'ratio2', 'const2'],
3: ['L', 'expr3', 'graphexpr3', 'ctx3', 'assoc3'],
4: ['L', 'inter4', 'tarif4', 'para4', 'ginter4']
});
},
generate5P2(tier = 1, mastery = 0) {
return this._h5_run('5P2', tier, mastery);
},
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
_h3a_d(u, v) {
return v === 0 ? this.formatDecimal(u) : `${this.formatDecimal(u)} - ${this._h3a_p(v)}`;
},
_h3a_m(k, xs, lead = true) {
if (k === 1) return lead ? xs.replace(/^\((.*)\)$/, '$1') : xs;
if (k === -1) return lead ? `-${xs}` : `(-${xs})`;
return `${this.formatDecimal(k)} \\times ${xs}`;
},
_h3a_sd(u, v, r) {
const s = v === 0 ? this.formatDecimal(u) : u === 0 ? (v < 0 ? `-${this._h3a_p(v)}` : this.formatDecimal(-v)) : `${this.formatDecimal(u)} - ${this._h3a_p(v)}`;
const rs = this.formatDecimal(r);
return s === rs ? rs : `${s} = ${rs}`;
},
_h3a_graphSvg({ xmin = -5, xmax = 5, ymin = -4, ymax = 6, curves = [], lines = [], pts = [], step = 1, labels = [] }) {
const u = 26, pad = 24;
const W = (xmax - xmin) * u + 2 * pad, H = (ymax - ymin) * u + 2 * pad;
const X = x => +(pad + (x - xmin) * u).toFixed(1), Y = y => +(pad + (ymax - y) * u).toFixed(1);
let g = '';
for (let x = xmin; x <= xmax; x++) g += `<line x1="${X(x)}" y1="${Y(ymin)}" x2="${X(x)}" y2="${Y(ymax)}" stroke="#cbd5e1" stroke-width="0.7"/>`;
for (let y = ymin; y <= ymax; y++) g += `<line x1="${X(xmin)}" y1="${Y(y)}" x2="${X(xmax)}" y2="${Y(y)}" stroke="#cbd5e1" stroke-width="0.7"/>`;
const ax = 'var(--text-main, #334155)';
if (ymin <= 0 && ymax >= 0) g += `<line x1="${X(xmin)}" y1="${Y(0)}" x2="${X(xmax)}" y2="${Y(0)}" stroke="${ax}" stroke-width="1.4"/>`;
if (xmin <= 0 && xmax >= 0) g += `<line x1="${X(0)}" y1="${Y(ymin)}" x2="${X(0)}" y2="${Y(ymax)}" stroke="${ax}" stroke-width="1.4"/>`;
const tx = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="system-ui, sans-serif" font-size="10" fill="${ax}">${s}</text>`;
const y0 = Math.min(Math.max(0, ymin), ymax), x0 = Math.min(Math.max(0, xmin), xmax);
for (let x = xmin; x <= xmax; x += step) if (x !== 0) g += tx(X(x), Y(y0) + 12, x);
for (let y = ymin; y <= ymax; y += step) if (y !== 0) g += tx(X(x0) - 4, Y(y) + 3.5, y, 'end');
g += tx(X(x0) - 4, Y(y0) + 12, '0', 'end');
const col = ['var(--primary, #2563eb)', '#dc2626', '#059669'];
curves.forEach((c, i) => {
g += `<polyline points="${c.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="${col[i % 3]}" stroke-width="2.2" stroke-linejoin="round"/>`;
});
lines.forEach(([a, b], i) => {
let x1 = xmin, x2 = xmax;
if (a !== 0) {
const xa = (ymin - b) / a, xb = (ymax - b) / a;
x1 = Math.max(xmin, Math.min(xa, xb)); x2 = Math.min(xmax, Math.max(xa, xb));
}
g += `<line x1="${X(x1)}" y1="${Y(a * x1 + b)}" x2="${X(x2)}" y2="${Y(a * x2 + b)}" stroke="${col[(i + curves.length) % 3]}" stroke-width="2.2"/>`;
});
labels.forEach(([x, y, n, i]) => {
g += `<text x="${X(x)}" y="${Y(y)}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="${col[(i + curves.length) % 3]}">${n}</text>`;
});
pts.forEach(([x, y, n]) => {
g += `<circle cx="${X(x)}" cy="${Y(y)}" r="3.2" fill="${ax}"/>`;
if (n) g += `<text x="${X(x) + 6}" y="${Y(y) - 6}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="${ax}">${n}</text>`;
});
const n = v => this.formatDecimal(v, { text: true }).replace('-', '−'), liste = l => l.map(([x, y, nom]) => `${nom || ''}(${n(x)} ; ${n(y)})`).join(', ');
const entiers = Array.from({ length: xmax - xmin + 1 }, (_, i) => xmin + i);
const dit = [`Repère gradué de 1 en 1, x de ${n(xmin)} à ${n(xmax)}, y de ${n(ymin)} à ${n(ymax)}`, ...curves.map(c => `Courbe formée de segments qui relient les points ${liste(c)}`),
...lines.map(([a, b], i) => {
const nom = (labels.find(l => l[3] === i) || [])[2];
return `Droite ${nom ? nom + ' ' : ''}passant par les points ${liste(entiers.map(x => [x, +(a * x + b).toFixed(9)]).filter(([, y]) => Number.isInteger(y) && y >= ymin && y <= ymax))}`;
}), ...(pts.length ? [`Points marqués : ${liste(pts)}`] : [])];
return this._h3a_svgWrap(W, H, g, 360).replace('<svg ', () => `<svg role="img" aria-label="${dit.join('. ')}." `);
},
_h3a_Org1_walk(mono) {
for (;;) {
const pts = []; let y = this.randInt(-3, 2);
const dir = this.randChoice([1, -1]);
if (mono && dir < 0) y = this.randInt(2, 5);
for (let x = -4; x <= 4; x++) {
pts.push([x, y]);
const st = mono ? dir * this.randInt(0, 2) : this.randChoice([-2, -1, 0, 1, 2]);
y = Math.max(-3, Math.min(5, y + st));
}
if (mono) {
const ys = pts.map(p => p[1]);
if (new Set(ys).size === ys.length) return pts;
continue;
}
const ys = pts.map(p => p[1]);
if (Math.max(...ys) - Math.min(...ys) >= 4) return pts;
}
},
_h3a_Org1_tabTex(xs, ys) {
return `$$\\begin{array}{|c|${xs.map(() => 'c').join('|')}|}\\hline x & ${xs.join(' & ')} \\\\ \\hline f(x) & ${ys.map(v => this.formatDecimal(v)).join(' & ')} \\\\ \\hline \\end{array}$$`;
},
_h3a_Org1_tab1(t) {
const xs = [-3, -2, -1, 0, 1, 2, 3];
const ys = xs.map(() => this.randInt(-9, 12));
const i = this.randInt(0, 6);
if (ys[xs.indexOf(ys[i])] === xs[i]) return this._h3a_Org1_tab1(t);
return {
title: 'Lire une image dans un tableau de valeurs',
statement: `Voici un tableau de valeurs d'une fonction $f$ :\n${this._h3a_Org1_tabTex(xs, ys)}\n**Quelle est l'image de $${xs[i]}$ par la fonction $f$ ?**`,
answer: `${ys[i]}`,
hint1: `Repère la colonne où $x$ vaut $${xs[i]}$ (première ligne), puis lis la valeur située en dessous.`,
hint2: "Rappel : dans un tableau de valeurs, la première ligne contient les nombres $x$ et la seconde leurs images $f(x)$.",
solution: `Dans la colonne $x = ${xs[i]}$, la seconde ligne indique $${ys[i]}$ : $f(${xs[i]}) = ${ys[i]}$.\n**Conclusion** : l'image de $${xs[i]}$ est $${ys[i]}$.`,
_v: { k: '3Org1.tab', xs, ys, x: xs[i], mode: 'img' }
};
},
_h3a_Org1_graph1(t) {
let pts, choix;
do {
pts = this._h3a_Org1_walk(false);
choix = pts.slice(1, -1).filter(([x, y]) => !pts.some(([u, v]) => u === y && v === x));
} while (!choix.length);
const [x0, y0] = this.randChoice(choix);
return {
title: 'Lire une image sur un graphique',
statement: `On a tracé ci-dessous la courbe représentative d'une fonction $f$, pour $x$ compris entre $-4$ et $4$.${this._h3a_graphSvg({ xmin: -4, xmax: 4, ymin: -3, ymax: 5, curves: [pts] })}**Lire graphiquement l'image de $${x0}$ par $f$.**`,
answer: `${y0}`,
hint1: `Place-toi sur l'axe des abscisses en $${x0}$, monte (ou descends) verticalement jusqu'à la courbe, puis lis l'ordonnée du point atteint.`,
hint2: "Rappel : l'image de $a$ par $f$ est l'ordonnée du point de la courbe d'abscisse $a$. On part donc toujours de l'axe horizontal.",
solution: `Le point de la courbe d'abscisse $${x0}$ a pour ordonnée $${y0}$.\n**Conclusion** : $f(${x0}) = ${y0}$.`,
_v: { k: '3Org1.graph', pts, x: x0, mode: 'img' }
};
},
_h3a_Org1_vocab1(t) {
const a = this.randInt(-9, 9), b = this.randInt(-15, 15, [a]);
const kind = this.randInt(0, 2);
const st = kind === 0 ? `On sait que $f(${a}) = ${b}$. **Donner un antécédent de $${b}$ par $f$.**`
: kind === 1 ? `On sait que $f(${a}) = ${b}$. **Quelle est l'image de $${a}$ par $f$ ?**`
: `Le point $M(${a} ; ${b})$ appartient à la courbe représentative de la fonction $f$. **Quelle est l'image de $${a}$ par $f$ ?**`;
const ans = kind === 0 ? a : b;
return {
title: kind === 2 ? 'Point d\'une courbe et image' : 'Vocabulaire : image et antécédent',
statement: st,
answer: `${ans}`,
hint1: kind === 2 ? 'Un point de la courbe a pour coordonnées $(x ; f(x))$ : l\'abscisse est le nombre de départ, l\'ordonnée est son image.' : 'Dans l\'écriture $f(a) = b$, repère le nombre de départ (entre parenthèses) et le nombre d\'arrivée.',
hint2: "Rappel : si $f(a) = b$, on dit que $b$ est l'image de $a$ et que $a$ est un antécédent de $b$.",
solution: kind === 0 ? `$f(${a}) = ${b}$ signifie que $${a}$ a pour image $${b}$, donc $${a}$ est un antécédent de $${b}$.\n**Conclusion** : $${a}$.`
: kind === 1 ? `$f(${a}) = ${b}$ se lit « l'image de $${a}$ par $f$ est $${b}$ ».\n**Conclusion** : $${b}$.`
: `$M(${a} ; ${b})$ est sur la courbe, donc $f(${a}) = ${b}$.\n**Conclusion** : l'image de $${a}$ est $${b}$.`,
_v: { k: '3Org1.vocab', a, b, kind }
};
},
_h3a_Org1_tabant2(t) {
const xs = [-3, -2, -1, 0, 1, 2, 3];
const ys = xs.map(() => this.randInt(-9, 12));
const i = this.randInt(0, 6);
for (let j = 0; j < 7; j++) if (j !== i && ys[j] === ys[i]) ys[j] = ys[i] + this.randChoice([1, -1]) * this.randInt(1, 4);
if (ys.filter(v => v === ys[i]).length !== 1 || ys[xs.indexOf(ys[i])] === xs[i]) return this._h3a_Org1_tabant2(t);
return {
title: 'Lire un antécédent dans un tableau de valeurs',
statement: `Voici un tableau de valeurs d'une fonction $f$ :\n${this._h3a_Org1_tabTex(xs, ys)}\n**D'après ce tableau, quel est l'antécédent de $${ys[i]}$ par $f$ ?**`,
answer: `${xs[i]}`,
hint1: `Cherche $${ys[i]}$ dans la **seconde** ligne du tableau (celle des images), puis lis le nombre $x$ correspondant.`,
hint2: "Rappel : un antécédent de $b$ est un nombre $x$ tel que $f(x) = b$ ; il se lit dans la ligne des $x$.",
solution: `La valeur $${ys[i]}$ apparaît dans la ligne $f(x)$ sous $x = ${xs[i]}$ : $f(${xs[i]}) = ${ys[i]}$.\n**Conclusion** : l'antécédent de $${ys[i]}$ est $${xs[i]}$.`,
_v: { k: '3Org1.tab', xs, ys, y: ys[i], mode: 'ant' }
};
},
_h3a_Org1_graphant2(t) {
let pts, seuls;
do {
pts = this._h3a_Org1_walk(false);
seuls = pts.slice(1, -1).filter(([x, y]) => pts.every(([u, v], i) => !(u === y && v === x) && (u === x || (v !== y && (i === 0 || pts[i - 1][0] === x || (pts[i - 1][1] - y) * (v - y) > 0)))));
} while (!seuls.length);
const [x0, y0] = this.randChoice(seuls);
return {
title: 'Lire un antécédent sur un graphique',
statement: `On a tracé la courbe représentative d'une fonction $f$, pour $x$ compris entre $-4$ et $4$.${this._h3a_graphSvg({ xmin: -4, xmax: 4, ymin: -3, ymax: 5, curves: [pts] })}**Lire graphiquement l'antécédent de $${y0}$ par $f$.**`,
answer: `${x0}`,
hint1: `Place-toi sur l'axe des ordonnées en $${y0}$, trace mentalement une droite horizontale jusqu'à la courbe, puis lis l'abscisse du point d'intersection.`,
hint2: "Rappel : un antécédent de $b$ est l'abscisse d'un point de la courbe d'ordonnée $b$. On part donc de l'axe vertical.",
solution: `La droite horizontale d'ordonnée $${y0}$ coupe la courbe en un seul point, d'abscisse $${x0}$.\n**Conclusion** : $f(${x0}) = ${y0}$, l'antécédent de $${y0}$ est $${x0}$.`,
_v: { k: '3Org1.graph', pts, y: y0, mode: 'ant' }
};
},
_h3a_Org1_formsq2(t) {
const a = this.randChoice([1, 2, 3, -1, -2]), b = this.randInt(-6, 6, [0]), c = this.randInt(-9, 9);
const x = this.randInt(-5, -1);
const v = a * x * x + b * x + c;
const f = this.formatPoly([a, b, c]);
return {
title: 'Calculer une image par une formule du second degré',
statement: `Soit la fonction $f$ définie par $f(x) = ${f}$.\n**Calculer l'image de $${x}$ par $f$.**`,
answer: `${v}`,
hint1: `Remplace chaque $x$ par $(${x})$, avec les parenthèses, puis calcule d'abord le carré.`,
hint2: "Rappel : $(-a)^2 = a^2$ (un carré n'est jamais négatif) ; on respecte les priorités : puissance, puis produits, puis sommes.",
solution: `$$f(${x}) = ${a === 1 ? '' : a === -1 ? '-' : `${a} \\times `}(${x})^2 ${b > 0 ? '+' : '-'} ${Math.abs(b)} \\times (${x})${c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c)}`}$$\n$$f(${x}) = ${a === 1 ? '' : a === -1 ? '-' : `${a} \\times `}${x * x} ${b * x >= 0 ? '+' : '-'} ${Math.abs(b * x)}${c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c)}`} = ${v}$$\n**Conclusion** : $f(${x}) = ${v}$.`,
_v: { k: '3Org1.poly', co: [a, b, c], x }
};
},
_h3a_Org1_count3(t) {
const pts = this._h3a_Org1_walk(false);
const ys = pts.map(p => p[1]);
const hauteurs = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5, 4.5].map(h => [h, ys.filter((y, i) => i && (ys[i - 1] - h) * (y - h) < 0).length]);
const voulu = this.randChoice([...new Set(hauteurs.map(h => h[1]))].filter(v => v || this.randInt(0, 1)));
const k = this.randChoice(hauteurs.filter(h => h[1] === voulu))[0];
let n = 0;
for (let i = 0; i < pts.length - 1; i++) if ((pts[i][1] - k) * (pts[i + 1][1] - k) < 0) n++;
const ks = this.formatDecimal(k);
return {
title: "Nombre d'antécédents lu sur un graphique",
statement: `On a tracé la courbe représentative d'une fonction $f$, pour $x$ compris entre $-4$ et $4$.${this._h3a_graphSvg({ xmin: -4, xmax: 4, ymin: -3, ymax: 5, curves: [pts] })}**Combien le nombre $${ks}$ a-t-il d'antécédents par $f$ ?** (autrement dit : combien de solutions l'équation $f(x) = ${ks}$ a-t-elle ?)`,
answer: `${n}`,
hint1: `Trace (au crayon) la droite horizontale d'ordonnée $${ks}$ et compte ses points d'intersection avec la courbe.`,
hint2: "Rappel : les antécédents de $k$ sont les abscisses des points d'intersection de la courbe avec la droite horizontale qui passe par $k$ sur l'axe des ordonnées ; un nombre peut avoir zéro, un ou plusieurs antécédents.",
solution: n
? `La droite horizontale d'ordonnée $${ks}$ coupe la courbe en ${n} point${n > 1 ? 's' : ''}.\n**Conclusion** : $${ks}$ a ${n} antécédent${n > 1 ? 's' : ''} par $f$.`
: `La droite horizontale d'ordonnée $${ks}$ ne rencontre pas la courbe.\n**Conclusion** : $${ks}$ n'a aucun antécédent par $f$ : la réponse est $0$.`,
_v: { k: '3Org1.count', pts, kk: k }
};
},
_h3a_Org1_ctx3(t) {
const ctx = this.randChoice([
{ n: 'Une course en taxi', u: 'km', a: this.randChoice([1.2, 1.5, 2]), b: this.randChoice([3, 4, 5]), what: 'la distance parcourue (en km)', v: 'd' },
{ n: 'Une location de vélo', u: 'h', a: this.randChoice([2.5, 3, 4]), b: this.randChoice([5, 6, 8]), what: 'la durée de location (en heures)', v: 'd' },
{ n: 'Un forfait téléphonique', u: 'Go', a: this.randChoice([1.5, 2, 2.5]), b: this.randChoice([10, 12, 15]), what: 'le nombre de Go supplémentaires', v: 'd' }
]);
const d = this.randInt(4, 20);
const P = this.roundNum(ctx.a * d + ctx.b);
const A = this.formatDecimal(ctx.a), B = this.formatDecimal(ctx.b), Ps = this.formatDecimal(P);
return {
title: 'Fonction et contexte : retrouver un antécédent',
statement: `${ctx.n} coûte $f(d) = ${A}d + ${B}$ euros, où $d$ désigne ${ctx.what}.\nUne personne a payé $${Ps}$ €. **Quelle est la valeur de $d$ ?**`,
answer: `${d}`,
hint1: `Il s'agit de trouver l'antécédent de $${Ps}$ par $f$ : résous l'équation $${A}d + ${B} = ${Ps}$.`,
hint2: "Rappel : chercher un antécédent de $b$ par $f$, c'est résoudre l'équation $f(x) = b$.",
solution: `$$${A}d + ${B} = ${Ps} \\iff ${A}d = ${this.formatDecimal(P - ctx.b)} \\iff d = \\dfrac{${this.formatDecimal(P - ctx.b)}}{${A}} = ${d}$$\n**Conclusion** : $d = ${d}$ ${ctx.u}.`,
_v: { k: '3Org1.ctx', a: ctx.a, b: ctx.b, P }
};
},
_h3a_Org1_prog3(t) {
const m = this.randInt(-5, 5, [0, 1, -1]), a = this.randInt(-9, 9, [0]), x = this.randInt(-6, 6, [0]);
const mid = m * x + a, v = mid * mid;
if ((mid >= 0 && mid <= 2) || v === (m * x) ** 2 + a) return this._h3a_Org1_prog3(t);
return {
title: 'Programme de calcul et fonction',
statement: `On considère le programme de calcul :\n- Choisir un nombre.\n- Le multiplier par $${m}$.\n- ${a > 0 ? `Ajouter $${a}$` : `Soustraire $${-a}$`} au résultat.\n- Élever le résultat au carré.\n\nOn note $f(x)$ le résultat obtenu à partir du nombre $x$. **Calculer $f(${x})$.**`,
answer: `${v}`,
hint1: `Applique les étapes dans l'ordre au nombre $${x}$ en notant chaque résultat intermédiaire. Une expression de $f(x)$ est $(${this.formatPoly([m, a])})^2$.`,
hint2: "Rappel : $f(a)$ est le nombre obtenu en appliquant le programme (ou la formule) au nombre de départ $a$ ; un carré est toujours positif ou nul.",
solution: `$${this._h3a_p(x)} \\times ${this._h3a_p(m)} = ${m * x}$ ; $${m * x} ${a > 0 ? '+' : '-'} ${Math.abs(a)} = ${mid}$ ; $${this._h3a_p(mid)}^2 = ${v}$.\n**Conclusion** : $f(${x}) = ${v}$.`,
_v: { k: '3Org1.prog', m, a, x }
};
},
_h3a_Org1_ant4(t) {
const a = this.randInt(1, 5), b = this.randInt(-9, 9, [0]), c = this.randInt(-9, 9, [0]);
const r1 = [-b, a], r2 = [c, 1];
const small = r1[0] / r1[1] < c ? r1 : r2;
if (r1[0] === c * a || -b * c * small[1] === small[0]) return this._h3a_Org1_ant4(t);
return {
title: 'Défi : antécédents de 0',
statement: `Soit $f$ la fonction définie par $f(x) = (${this.formatPoly([a, b])})(${this.formatPoly([1, -c])})$.\n**Déterminer le plus petit antécédent de 0 par $f$** (entier ou fraction irréductible).`,
answer: this.fracAnswer(small[0], small[1]),
placeholder: 'Ex : -3/2',
hint1: "Chercher les antécédents de 0, c'est résoudre $f(x) = 0$ : ici $f(x)$ est déjà un produit.",
hint2: "Rappel : un produit est nul si et seulement si l'un au moins de ses facteurs est nul.",
solution: `$f(x) = 0 \\iff ${this.formatPoly([a, b])} = 0$ ou $${this.formatPoly([1, -c])} = 0 \\iff x = ${this._h3a_fr(-b, a)}$ ou $x = ${c}$.\n**Conclusion** : le plus petit antécédent de 0 est $${this._h3a_fr(small[0], small[1])}$.`,
_v: { k: '3Org1.ant4', a, b, c }
};
},
_h3a_Org1_comp4(t) {
let pts, x0, y1, y2;
for (;;) {
pts = this._h3a_Org1_walk(false);
const cand = pts.filter(([x, y]) => y >= -4 && y <= 4 && y !== x);
if (!cand.length) continue;
[x0, y1] = this.randChoice(cand);
y2 = pts.find(p => p[0] === y1)[1];
if (y2 === y1 || y2 === 2 * y1 || pts.some(([x, y]) => x === y2 && y === y1)) continue;
break;
}
return {
title: 'Défi : lire deux fois sur un graphique',
statement: `On a tracé la courbe représentative d'une fonction $f$, pour $x$ compris entre $-4$ et $4$.${this._h3a_graphSvg({ xmin: -4, xmax: 4, ymin: -3, ymax: 5, curves: [pts] })}**Lire $f(${x0})$, puis en déduire la valeur de $f\\big(f(${x0})\\big)$.**`,
answer: `${y2}`,
hint1: `Commence par lire l'image de $${x0}$. Ce nombre devient ensuite le nouveau nombre de départ : lis son image à son tour.`,
hint2: "Rappel : pour lire une image sur un graphique, on part de l'abscisse sur l'axe horizontal, on rejoint la courbe, puis on lit l'ordonnée.",
solution: `**Étape 1** : $f(${x0}) = ${y1}$.\n**Étape 2** : $f\\big(f(${x0})\\big) = f(${y1}) = ${y2}$.\n**Conclusion** : $f\\big(f(${x0})\\big) = ${y2}$.`,
_v: { k: '3Org1.comp', pts, x: x0 }
};
},
_h3a_Org1_sym4(t) {
const L = this.randInt(8, 20), r = this.randInt(1, Math.floor(L / 2) - 1);
const A = r * (L - r);
return {
title: 'Défi : aire d\'un rectangle de périmètre fixé',
statement: `Un rectangle a un périmètre de $${2 * L}$ cm. On note $x$ la longueur d'un de ses côtés (en cm) et $A(x)$ son aire : $A(x) = x(${L} - x)$.\nOn sait que $A(${r}) = ${A}$. **Sans résoudre d'équation du second degré, donner une autre valeur de $x$ ayant pour image $${A}$** (en cm).`,
answer: `${L - r}`,
hint1: `Si un côté mesure $${r}$ cm, combien mesure l'autre côté ? Échanger longueur et largeur ne change pas l'aire.`,
hint2: "Rappel : un même nombre peut avoir plusieurs antécédents ; ici le demi-périmètre est la somme de la longueur et de la largeur.",
solution: `Le demi-périmètre vaut $${L}$ cm, donc si un côté mesure $${r}$ cm, l'autre mesure $${L} - ${r} = ${L - r}$ cm.\n**Vérification** : $A(${L - r}) = ${L - r} \\times (${L} - ${L - r}) = ${L - r} \\times ${r} = ${A}$.\n**Conclusion** : $x = ${L - r}$ est un autre antécédent de $${A}$.`,
_v: { k: '3Org1.sym', L, r }
};
},
_h3a_Org3_line() {
const a = this.randChoice([1, 2, 3, -1, -2, -3, 0.5, -0.5]);
const b = this.randInt(-3, 3);
return { a, b };
},
_h3a_Org3_readb1(t) {
const { a, b } = this._h3a_Org3_line();
return {
title: 'Lire l\'ordonnée à l\'origine sur un graphique',
statement: `La droite ci-dessous représente une fonction affine $f$ définie par $f(x) = ax + b$.${this._h3a_graphSvg({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, lines: [[a, b]] })}**Lire graphiquement la valeur de $b$ (ordonnée à l'origine).**`,
answer: `${b}`,
hint1: 'Repère le point où la droite coupe l\'axe des ordonnées (l\'axe vertical) et lis son ordonnée.',
hint2: "Rappel : pour $f(x) = ax + b$, on a $f(0) = b$ : la droite passe par le point $(0 ; b)$ de l'axe des ordonnées.",
solution: `La droite coupe l'axe des ordonnées au point $(0 ; ${b})$, donc $f(0) = ${b}$.\n**Conclusion** : $b = ${b}$.`,
_v: { k: '3Org3.read', a, b, ask: 'b' }
};
},
_h3a_Org3_lin1(t) {
const a = this.randChoice([2, 3, 4, 5, -2, -3, -4, 1.5, 2.5, -1.5, 0.5]);
const p = this.randChoice([2, 4, 6, 8, 10]);
const q = this.roundNum(a * p);
return {
title: 'Coefficient d\'une fonction linéaire',
statement: `$f$ est une fonction linéaire telle que $f(${p}) = ${this.formatDecimal(q)}$.\n**Quel est le coefficient $a$ de la fonction linéaire $f$, définie par $f(x) = ax$ ?**`,
answer: `${a}`,
hint1: `Écris l'égalité $f(${p}) = a \\times ${p}$, puis isole $a$.`,
hint2: "Rappel : une fonction linéaire s'écrit $f(x) = ax$ ; si $x \\neq 0$, $a = \\dfrac{f(x)}{x}$.",
solution: `$$a \\times ${p} = ${this.formatDecimal(q)} \\iff a = \\dfrac{${this.formatDecimal(q)}}{${p}} = ${this.formatDecimal(a)}$$\n**Conclusion** : $f(x) = ${this.formatCoef(a)}x$, donc $a = ${this.formatDecimal(a)}$.`,
_v: { k: '3Org3.lin', p, q }
};
},
_h3a_Org3_point1(t) {
const title = 'Un point appartient-il à une droite ?', forme = this.randChoice(['oui', 'lequel', 'fonction']);
const H2 = "Rappel : le point $M(x ; y)$ appartient à la droite représentative de $f$ si et seulement si $y = f(x)$.";
const detail = (a, b, x) => { const u = this._h3a_m(a, this._h3a_p(x)), s = `${u}${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}`}`, v = a * x + b; return s === String(v) ? s : `${s} = ${v}`; };
if (forme !== 'oui') {
const lequel = forme === 'lequel';
let a, b, x, y, faux, essais = 0;
do {
a = this.randInt(-5, 5, [0]); b = this.randInt(-9, 9, [0]); x = this.randInt(-6, 6, [0]); y = a * x + b;
const x2 = this.randInt(-5, 5, [0, x]), x3 = this.randInt(-5, 5, [0, x]), a2 = this.randInt(-3, 3, [0, a]), jumeau = ([u, v]) => (lequel ? [v, u] : [u, -v]);
const autres = this.shuffle(lequel ? [[a, b], [x2, a * x2 - b], [x3, a + x3 + b]] : [[x, y], [y, x], [a2, x - a2 * y]]);
faux = this.randInt(0, 1) ? [jumeau(lequel ? [x, y] : [a, b]), autres[0], jumeau(autres[0])] : autres;
} while ((!y || Math.abs(y) > 20 || new Set([lequel ? [x, y] : [a, b], ...faux].map(String)).size < 4
|| faux.some(([u, v]) => Math.abs(u) > 25 || Math.abs(v) > 25 || (lequel ? a * u + b === v : !u || !v || u * x + v === y))) && ++essais < 5000);
faux = this.shuffle(faux);
const ecrit = ([u, v]) => (lequel ? `$(${u} ; ${v})$` : `$f(x) = ${this.formatPoly([u, v])}$`), bon = ecrit(lequel ? [x, y] : [a, b]);
return this._h3a_mcq({
title,
statement: lequel ? `Soit $f(x) = ${this.formatPoly([a, b])}$. **Lequel de ces points appartient à la droite représentative de $f$ ?**`
: `La droite représentative d'une fonction affine $f$ passe par le point $P(${x} ; ${y})$. **Laquelle de ces expressions peut être celle de $f$ ?**`,
hint1: lequel ? 'Pour chaque point, calcule l\'image de son abscisse par $f$ et compare-la à son ordonnée.' : 'Avec chaque expression, calcule l\'image de l\'abscisse de $P$ et compare-la à l\'ordonnée de $P$.',
hint2: H2,
solution: lequel ? `Pour l'abscisse $${x}$, on calcule $f(${x}) = ${detail(a, b, x)}$ : c'est l'ordonnée du point $(${x} ; ${y})$.\nPour les autres points, l'image de l'abscisse n'est pas l'ordonnée :\n${faux.map(([u, v]) => `• $(${u} ; ${v})$ : $f(${u}) = ${a * u + b}$, et $${a * u + b} \\neq ${v}$.`).join('\n')}\n**Conclusion** : c'est le point $(${x} ; ${y})$.`
: `On cherche l'expression pour laquelle l'image de $${x}$ est $${y}$.\nAvec ${bon}, on trouve $f(${x}) = ${detail(a, b, x)}$ : la droite passe par $P$.\nAvec les autres expressions, l'image de $${x}$ n'est pas $${y}$ :\n${faux.map(([u, v]) => `• ${ecrit([u, v])} donne $f(${x}) = ${u * x + v}$.`).join('\n')}`,
fautes: faux.map((w) => ({ a: ecrit(w), m: lequel ? `L'image de $${w[0]}$ par $f$ est $${a * w[0] + b}$. Est-ce l'ordonnée de ce point ?` : `Avec cette expression, l'image de $${x}$ est $${w[0] * x + w[1]}$. Est-ce l'ordonnée de $P$ ?` })),
_v: { k: '3Org3.pointb', forme }
}, bon, faux.map(ecrit));
}
const a = this.randInt(-5, 5, [0]), b = this.randInt(-9, 9);
const x = this.randInt(-6, 6, [0]);
const v = a * x + b, y = v + this.randChoice([0, 0, 0, 1, 2, 3, -1, -2, -3]);
const OU = ['au-dessus de la droite', 'sur la droite', 'au-dessous de la droite'], bon = OU[1 - Math.sign(y - v)], C = `Calcule d'abord $f(${x})$ : c'est l'ordonnée du point de la droite qui a la même abscisse que $A$.`;
return this._h3a_mcq({
title,
statement: `Soit $f(x) = ${this.formatPoly([a, b])}$. **Où se trouve le point $A(${x} ; ${y})$ par rapport à la droite représentative de $f$ ?**`,
hint1: `Calcule l'image de l'abscisse de $A$ par $f$ et compare-la à l'ordonnée de $A$.`,
hint2: `${H2} Sinon, compare les deux ordonnées : la plus grande est celle du point le plus haut.`,
fautes: OU.filter((o) => o !== bon).map((o) => ({ a: o, m: o === OU[1] ? `${C} Est-ce l'ordonnée de $A$ ?` : `${C} Compare-la ensuite à l'ordonnée de $A$ : lequel des deux points est le plus haut ?` })),
solution: `$f(${x}) = ${detail(a, b, x)}$.\nLe point de la droite d'abscisse $${x}$ a donc pour ordonnée $${v}$, et $A$ a pour ordonnée $${y}$ : $${y} ${y === v ? '=' : y > v ? '>' : '<'} ${v}$.\n**Conclusion** : $A$ est **${bon}**${y === v ? '' : ', il n\'appartient pas à cette droite'}.`,
_v: { k: '3Org3.point', a, b, x, y }
}, bon, OU.filter((o) => o !== bon));
},
_h3a_Org3_reada2(t) {
let a, b, x1, x2;
do { ({ a, b } = this._h3a_Org3_line()); x1 = this.randInt(-3, 1); x2 = x1 + (Math.abs(a) >= 2 ? 1 : 2); }
while (!Number.isInteger(a) || Math.abs(a * x1 + b) > 5 || Math.abs(a * x2 + b) > 5);
return {
title: 'Lire le coefficient directeur sur un graphique',
statement: `La droite ci-dessous représente une fonction affine $f$ définie par $f(x) = ax + b$. Les points marqués sont des points de la droite.${this._h3a_graphSvg({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, lines: [[a, b]], pts: [[x1, a * x1 + b, ''], [x2, a * x2 + b, '']] })}**Lire graphiquement le coefficient directeur $a$.**`,
answer: `${a}`,
hint1: 'Pars d\'un point marqué de la droite, avance d\'une unité vers la droite et regarde de combien il faut monter (ou descendre) pour retrouver la droite.',
hint2: `Entre les deux points marqués, $x$ passe de $${x1}$ à $${x2}$ et $y$ passe de $${a * x1 + b}$ à $${a * x2 + b}$. Divise la variation de $y$ par la variation de $x$.`,
solution: (() => {
const diff = (u, v) => (v === 0 ? `${u}` : `${u} - ${this._h3a_p(v)}`);
const pose = `\\dfrac{${diff(a * x2 + b, a * x1 + b)}}{${diff(x2, x1)}}`, simp = `\\dfrac{${a * (x2 - x1)}}{${x2 - x1}}`;
return `Entre les points d'abscisses $${x1}$ et $${x2}$, les ordonnées passent de $${a * x1 + b}$ à $${a * x2 + b}$ : $$a = ${pose === simp ? '' : `${pose} = `}${simp} = ${a}$$\n**Conclusion** : $a = ${a}$.`;
})(),
_v: { k: '3Org3.read', a, b, ask: 'a' }
};
},
_h3a_Org3_pct2(t) {
const up = Math.random() < 0.5;
const p = this.randChoice([5, 10, 15, 20, 25, 30, 40, 2, 8, 12]);
const k = this.roundNum(up ? 1 + p / 100 : 1 - p / 100);
return {
title: 'Pourcentage et coefficient multiplicateur',
statement: `On ${up ? 'augmente' : 'diminue'} tous les prix d'un magasin de $${p}$ %. On note $f(x)$ le nouveau prix d'un article qui coûtait $x$ euros.\n**$f$ est une fonction linéaire, définie par $f(x) = kx$ : donner le coefficient multiplicateur $k$** (nombre décimal).`,
answer: `${k}`,
hint1: `${up ? 'Augmenter' : 'Diminuer'} de $${p}$ %, c'est ${up ? 'ajouter' : 'retirer'} $${p}$ % du prix : écris $x ${up ? '+' : '-'} \\dfrac{${p}}{100}x$ puis factorise par $x$.`,
hint2: `$x ${up ? '+' : '-'} \\dfrac{${p}}{100}x = \\left(1 ${up ? '+' : '-'} \\dfrac{${p}}{100}\\right)x$ : écris le contenu de la parenthèse sous forme décimale.`,
solution: `$$f(x) = x ${up ? '+' : '-'} \\dfrac{${p}}{100}x = \\left(1 ${up ? '+' : '-'} ${this.formatDecimal(p / 100)}\\right)x = ${this.formatDecimal(k)}x$$\n**Conclusion** : le coefficient multiplicateur est $k = ${this.formatDecimal(k)}$.`,
_v: { k: '3Org3.pct', p, up }
};
},
_h3a_Org3_taux2(t) {
const p = this.randChoice([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]);
const up = Math.random() < 0.5;
const Vi = this.randChoice([20, 40, 60, 80, 100, 120, 160, 200, 240, 300, 400]);
const delta = Vi * p / 100;
const Vf = up ? Vi + delta : Vi - delta;
const coef = this.roundNum(Vf / Vi);
const fk = this.formatDecimal(coef);
const [label, unit] = this.randChoice([['Le prix d\'un vélo', ' €'], ['Le loyer d\'un garage', ' €'], ['La facture d\'électricité d\'une famille', ' €'], ['Le nombre d\'adhérents d\'un club', ''], ['Le nombre de spectateurs d\'un petit théâtre', '']]);
const ask = this.randChoice(['coef', 'taux']);
const signed = `${up ? '+' : '-'}${p}`;
const d = up ? delta : -delta;
const dec = this.formatDecimal(this.roundNum(up ? p / 100 : -p / 100));
return {
title: ask === 'coef' ? 'Évolution : coefficient multiplicateur' : 'Évolution : taux d\'évolution',
statement: `${label} passe de $${Vi}$${unit} à $${Vf}$${unit}.\n**${ask === 'coef' ? 'Quel est le coefficient multiplicateur de cette évolution ?** (nombre décimal)' : 'Quel est le taux d\'évolution, en pourcentage ?** (nombre relatif, sans le symbole % : positif pour une hausse, négatif pour une baisse)'}`,
answer: ask === 'coef' ? `${coef}` : `${up ? p : -p}`,
placeholder: ask === 'coef' ? 'Ex : 1,25' : 'Ex : -20',
hint1: ask === 'coef' ? 'Le coefficient multiplicateur est le nombre par lequel on multiplie la valeur initiale pour obtenir la valeur finale.' : 'Calcule la variation (valeur finale moins valeur initiale), divise-la par la valeur initiale, puis exprime le résultat en pourcentage.',
hint2: ask === 'coef' ? `Écris le quotient de la valeur finale par la valeur initiale : le résultat doit être ${up ? 'supérieur' : 'inférieur'} à 1, car c'est une ${up ? 'hausse' : 'baisse'}.` : `La valeur initiale est $${Vi}$ : c'est elle qui se place au dénominateur. Attention au signe, car c'est une ${up ? 'hausse' : 'baisse'}.`,
solution: ask === 'coef'
? `$$k = \\dfrac{V_f}{V_i} = \\dfrac{${Vf}}{${Vi}} = ${fk}$$\n**Conclusion** : le coefficient multiplicateur est $k = ${fk}$, ce qui correspond à un taux d'évolution de $${signed}\\,\\%$.`
: `La variation est $${Vf} - ${Vi} = ${d}$.\n$$\\text{taux} = \\dfrac{${d}}{${Vi}} = ${dec} = ${signed}\\,\\%$$\n**Conclusion** : le taux d'évolution est $${signed}\\,\\%$ (coefficient multiplicateur : $${fk}$).`,
_v: { k: '3Org3.taux', Vi, Vf, ask }
};
},
_h3a_Org3_ratio2(t) {
const c = this.randChoice([
{ p: "d'une boisson", u: 'mL', A: 'de sirop', B: "d'eau", mA: 'du sirop', mB: "de l'eau", R: [[1, 4], [1, 5], [1, 6], [1, 7], [1, 8], [2, 7], [2, 9], [3, 8]] },
{ p: "d'une teinte de peinture verte", u: 'mL', A: 'de peinture bleue', B: 'de peinture jaune', mA: 'de la peinture bleue', mB: 'de la peinture jaune', R: [[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [3, 4], [4, 3], [2, 5], [5, 2]] },
{ p: 'de mortier', u: 'kg', A: 'de ciment', B: 'de sable', mA: 'du ciment', mB: 'du sable', R: [[1, 2], [1, 3], [1, 4], [2, 5], [2, 7], [3, 7]] },
{ p: "d'une vinaigrette", u: 'mL', A: 'de vinaigre', B: "d'huile", mA: 'du vinaigre', mB: "de l'huile", R: [[1, 2], [1, 3], [1, 4], [2, 5], [1, 5], [3, 7]] }
]);
const [a, b] = this.randChoice(c.R), u = this.randInt(2, 15) * 5, tot = (a + b) * u;
const who = this.randChoice([0, 1]);
const label = who ? c.B : c.A, r = (who ? b : a) * u;
return {
title: 'Partage selon un ratio',
statement: `Pour préparer $${this.formatThousands(tot)}$ ${c.u} ${c.p}, on mélange ${c.mA} et ${c.mB} dans le ratio $${a} : ${b}$ ($${a}$ part${a > 1 ? 's' : ''} ${c.A} pour $${b}$ part${b > 1 ? 's' : ''} ${c.B}).\n**Quelle quantité ${label} faut-il, en ${c.u} ?**`,
answer: String(r),
hint1: 'Commence par compter le nombre total de parts, puis calcule la valeur d\'une part.',
hint2: `Il y a $${a} + ${b}$ parts au total : divise la quantité totale par ce nombre pour obtenir une part.`,
solution: `**Étape 1 (nombre de parts).** $${a} + ${b} = ${a + b}$ parts.\n**Étape 2 (valeur d'une part).** $${this.formatThousands(tot)} \\div ${a + b} = ${u}$ ${c.u}.\n**Étape 3.** ${(who ? b : a) === 1 ? `Il en faut une seule part, soit $${this.formatThousands(r)}$ ${c.u}.` : `$${who ? b : a} \\times ${u} = ${this.formatThousands(r)}$ ${c.u}.`}\n**Conclusion :** il faut $${this.formatThousands(r)}$ ${c.u} ${label}.`,
_v: { k: '4P1.ratio', parts: [a, b], tot, i: who }
};
},
_h3a_Org3_tab2(t) {
const a = this.randInt(-6, 6, [0]), b = this.randInt(-10, 10, [0]);
const x0 = this.randInt(1, 3);
const xs = [x0, x0 + 1, x0 + 2, x0 + 3];
const ys = xs.map(x => a * x + b);
return {
title: 'Fonction affine et tableau de valeurs',
statement: `Voici un tableau de valeurs d'une fonction affine $f$ :\n$$\\begin{array}{|c|c|c|c|c|}\\hline x & ${xs.join(' & ')} \\\\ \\hline f(x) & ${ys.join(' & ')} \\\\ \\hline \\end{array}$$\n**Quelle est la valeur de $f(0)$ ?**`,
answer: `${b}`,
hint1: 'Observe de combien varie $f(x)$ quand $x$ augmente de 1 : c\'est le coefficient $a$. Remonte ensuite jusqu\'à $x = 0$.',
hint2: `Entre $x = ${xs[0]}$ et $x = ${xs[1]}$, $f(x)$ passe de $${ys[0]}$ à $${ys[1]}$. Applique cette même variation à l'envers pour redescendre jusqu'à $x = 0$.`,
solution: `Quand $x$ augmente de 1, $f(x)$ ${ys[0] === 0 ? `passe de $0$ à $${ys[1]}$, donc varie de $${a}$` : `varie de $${ys[1]} - ${this._h3a_p(ys[0])} = ${a}$`} : $a = ${a}$.\nDonc $f(0) = f(${x0}) - ${this._h3a_m(x0, this._h3a_p(a), false)} = ${this._h3a_sd(ys[0], a * x0, b)}$.\n**Conclusion** : $f(0) = ${b}$ (ordonnée à l'origine).`,
_v: { k: '3Org3.tab', xs, ys }
};
},
_h3a_Org3_expr3(t) {
const a = this.randInt(-6, 6, [0]), b = this.randInt(-12, 12);
const x1 = this.randInt(-5, 5, [0]), x2 = this.randInt(-5, 5, [0, x1]);
const y1 = a * x1 + b, y2 = a * x2 + b;
const ask = this.randChoice(['a', 'b', 'b']);
return {
title: 'Déterminer l\'expression d\'une fonction affine',
statement: `$f$ est une fonction affine telle que $f(${x1}) = ${y1}$ et $f(${x2}) = ${y2}$. On écrit $f(x) = ax + b$.\n**Donner la valeur de $${ask}$.**`,
answer: `${ask === 'a' ? a : b}`,
hint1: ask === 'a' ? 'Calcule le quotient de la variation des images par la variation des nombres de départ.' : 'Calcule d\'abord le coefficient $a$ avec les deux images, puis utilise l\'une des deux égalités pour trouver $b$.',
hint2: "Rappel : $a = \\dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$ ; puis $b = f(x_1) - a x_1$.",
solution: `**Étape 1** : $$a = \\dfrac{${this._h3a_d(y2, y1)}}{${x2} - ${this._h3a_p(x1)}} = \\dfrac{${y2 - y1}}{${x2 - x1}} = ${a}$$\n**Étape 2** : $f(${x1}) = ${this._h3a_m(a, this._h3a_p(x1))} + b = ${y1}$, donc $b = ${this._h3a_sd(y1, a * x1, b)}$.\n**Conclusion** : $f(x) = ${this.formatPoly([a, b])}$, donc $${ask} = ${ask === 'a' ? a : b}$.`,
_v: { k: '3Org3.expr', x1, y1, x2, y2, ask }
};
},
_h3a_Org3_graphexpr3(t) {
let a, b, x2;
do { ({ a, b } = this._h3a_Org3_line()); x2 = Number.isInteger(a) ? (Math.abs(a) >= 2 ? 1 : 2) : 2; } while (Math.abs(a * x2 + b) > 5);
const X = this.randChoice([10, 20, -10, 100]);
const v = this.roundNum(a * X + b);
const pts = [[0, b, 'B']];
pts.push([x2, a * x2 + b, 'C']);
return {
title: 'Expression d\'une fonction affine à partir de sa droite',
statement: `La droite ci-dessous représente une fonction affine $f$. Elle passe par les points $B$ et $C$.${this._h3a_graphSvg({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, lines: [[a, b]], pts })}**Déterminer l'expression de $f(x)$, puis calculer $f(${X})$.**`,
answer: `${v}`,
hint1: 'Lis l\'ordonnée à l\'origine (point sur l\'axe vertical), puis le coefficient directeur à l\'aide des coordonnées des points $B$ et $C$. Écris $f(x)$ avant de remplacer $x$.',
hint2: "Rappel : $f(x) = ax + b$ avec $b$ l'ordonnée à l'origine et $a = \\dfrac{y_C - y_B}{x_C - x_B}$.",
solution: `$B(0 ; ${b})$ donne $b = ${b}$ ; $C(${x2} ; ${this.formatDecimal(a * x2 + b)})$ donne $a = \\dfrac{${this.formatDecimal(a * x2 + b)}${b === 0 ? '' : ` - ${this._h3a_p(b)}`}}{${x2}} = ${this.formatDecimal(a)}$.\nDonc $f(x) = ${this.formatPoly([a, b])}$ et $f(${X}) = ${this._h3a_m(a, this._h3a_p(X))}${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}`} = ${this.formatDecimal(v)}$.\n**Conclusion** : $f(${X}) = ${this.formatDecimal(v)}$.`,
_v: { k: '3Org3.gexpr', a, b, X }
};
},
_h3a_Org3_ctx3(t) {
const ht = this.randInt(5, 80) * 5;
const ttc = this.roundNum(ht * 1.2);
return {
title: 'Fonction linéaire en contexte : prix hors taxe',
statement: `Le prix toutes taxes comprises (TTC) d'un article s'obtient à partir de son prix hors taxe (HT) $x$ par la fonction $f$ définie par $f(x) = 1{,}2x$ (TVA à 20 %).\nUn article coûte $${this.formatDecimal(ttc)}$ € TTC. **Quel est son prix HT (en €) ?**`,
answer: `${ht}`,
hint1: "Le prix TTC est l'image du prix HT par $f$ : ici, on connaît l'image et on cherche l'antécédent, c'est-à-dire le nombre $x$ tel que $f(x)$ soit égal au prix TTC.",
hint2: `Ici, cela revient à résoudre l'équation $1{,}2x = ${this.formatDecimal(ttc)}$.`,
solution: `$$1{,}2x = ${this.formatDecimal(ttc)} \\iff x = \\dfrac{${this.formatDecimal(ttc)}}{1{,}2} = ${ht}$$\n**Conclusion** : le prix HT est ${ht} €.`,
_v: { k: '3Org3.ctx', ttc }
};
},
_h3a_Org3_inter4(t) {
let a, c;
do { a = this.randInt(-5, 5, [0]); c = this.randInt(-5, 5, [0]); } while (a === c);
const x0 = this.randInt(-6, 6), y0 = this.randInt(-10, 10);
const b = y0 - a * x0, d = y0 - c * x0;
return {
title: 'Défi : coordonnées d\'un point d\'intersection',
statement: `Les droites représentatives des fonctions $f(x) = ${this.formatPoly([a, b])}$ et $g(x) = ${this.formatPoly([c, d])}$ se coupent en un point $K$.\n**Quelle est l'ordonnée du point $K$ ?**`,
answer: `${y0}`,
hint1: 'Trouve d\'abord l\'abscisse de $K$ en résolvant $f(x) = g(x)$, puis calcule son image par $f$ (ou par $g$).',
hint2: "Rappel : les coordonnées $(x ; y)$ du point d'intersection vérifient $f(x) = g(x)$ et $y = f(x)$.",
solution: `$$${this.formatPoly([a, b])} = ${this.formatPoly([c, d])} \\iff ${a - c === 1 ? '' : `${this.formatPoly([a - c, 0])} = ${d - b} \\iff `}x = ${x0}$$\nPuis $y = f(${x0}) = ${this._h3a_m(a, this._h3a_p(x0))}${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}`} = ${y0}$.\n**Conclusion** : $K(${x0} ; ${y0})$, son ordonnée est $${y0}$.`,
_v: { k: '3Org3.inter', a, b, c, d }
};
},
_h3a_Org3_tarif4(t) {
const pA = this.randChoice([4, 5, 6, 7]), pB = pA + this.randChoice([2, 3, 4]), ab = this.randInt(20, 90);
const n = Math.floor(ab / (pB - pA)) + 1;
return {
title: 'Défi : à partir de quand une offre est-elle plus avantageuse ?',
statement: `Un club de sport propose deux formules :\n- **Formule A** : $${ab}$ € d'adhésion, puis $${pA}$ € par séance ;\n- **Formule B** : $${pB}$ € par séance, sans adhésion.\n**À partir de combien de séances la formule A devient-elle strictement moins chère que la formule B ?**`,
answer: `${n}`,
hint1: 'Exprime le prix de chaque formule en fonction du nombre $x$ de séances, puis cherche pour quel nombre de séances les deux prix sont égaux.',
hint2: `Résous $${pA}x + ${ab} = ${pB}x$. Le prix de la formule B augmente plus vite : compare ensuite les deux prix pour les nombres entiers de séances situés juste autour de la solution.`,
solution: `$f_A(x) = ${pA}x + ${ab}$ et $f_B(x) = ${pB}x$.\n**Égalité des prix** : $$${pA}x + ${ab} = ${pB}x \\iff ${ab} = ${pB - pA}x \\iff x = \\dfrac{${ab}}{${pB - pA}}$$\nOr $\\dfrac{${ab}}{${pB - pA}} ${this.eqOrApprox(ab, pB - pA, 2)}$.\n**Comparaison** : le prix de la formule B augmente plus vite ($${pB}$ € par séance contre $${pA}$ €), donc la formule A devient moins chère après cette valeur. Pour ${n - 1} séances : A coûte ${ab + pA * (n - 1)} € et B coûte ${pB * (n - 1)} €. Pour ${n} séances : A coûte ${ab + pA * n} € et B coûte ${pB * n} €.\n**Conclusion** : la formule A est moins chère à partir de ${n} séances.`,
_v: { k: '3Org3.tarif', pA, pB, ab }
};
},
_h3a_Org3_para4(t) {
const a = this.randInt(-5, 5, [0]), b = this.randInt(-9, 9), p = this.randInt(-5, 5, [0]), q = this.randInt(-10, 10);
const b2 = q - a * p;
if (b2 === b) return this._h3a_Org3_para4(t);
return {
title: 'Défi : droite parallèle passant par un point',
statement: `La droite $(d)$ représente la fonction $f$ définie par $f(x) = ${this.formatPoly([a, b])}$. La droite $(d')$ est parallèle à $(d)$ et passe par le point $P(${p} ; ${q})$ ; elle représente une fonction affine $g$ définie par $g(x) = mx + p'$.\n**Quelle est l'ordonnée à l'origine $p'$ de $(d')$ ?**`,
answer: `${b2}`,
hint1: 'Deux droites parallèles (non verticales) ont le même coefficient directeur : tu connais donc $m$. Utilise ensuite les coordonnées de $P$.',
hint2: "Rappel : deux fonctions affines ont des droites parallèles si et seulement si elles ont le même coefficient directeur ; le point $(x_P ; y_P)$ est sur la droite de $g$ si $g(x_P) = y_P$.",
solution: `$(d')$ est parallèle à $(d)$, donc $m = ${a}$.\n$g(${p}) = ${q}$ : $${this._h3a_m(a, this._h3a_p(p))} + p' = ${q}$, donc $p' = ${this._h3a_sd(q, a * p, b2)}$.\n**Conclusion** : $p' = ${b2}$, et $g(x) = ${this.formatPoly([a, b2])}$.`,
_v: { k: '3Org3.para', a, p, q }
};
},
_h3a_Org3_fx(a, b) {
if (a === 0) return this.formatDecimal(b);
const c = a === 1 ? '' : a === -1 ? '-' : this.formatDecimal(a);
return `${c}x${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${this.formatDecimal(Math.abs(b))}`}`;
},
_h3a_Org3_dname(n) {
return typeof n === 'number' ? `(d<tspan font-size="9" dy="3">${n}</tspan><tspan dy="-3">)</tspan>` : `(${n})`;
},
_h3a_Org3_labels(lines, names) {
const out = [];
for (let i = 0; i < lines.length; i++) {
const [a, b] = lines[i];
const xs = [...this.shuffle([-4, -3, 3, 4]), ...this.shuffle([-2, 2])];
let ok = null;
for (const x of xs) {
const y = a * x + b;
const tx = x + 0.3, ty = a > 0 ? y - 0.75 : a < 0 ? y + 0.35 : y + 0.3;
if (tx + 1.2 > 5 || ty < -4.8 || ty + 0.5 > 4.8 || Math.abs(y) > 4.2) continue;
if (ty < 0.25 && ty + 0.5 > -0.75) continue;
const hit = lines.some(([c, d]) => [tx - 0.1, tx + 0.55, tx + 1.2].some((u) => { const v = c * u + d; return v > ty - 0.2 && v < ty + 0.7; }));
if (hit) continue;
if (out.some(([u, v]) => Math.abs(u - tx) < 1.6 && Math.abs(v - ty) < 1)) continue;
ok = [tx, ty]; break;
}
if (!ok) return null;
out.push([ok[0], ok[1], this._h3a_Org3_dname(names[i]), i]);
}
return out;
},
_h3a_Org3_node2(a, b) {
for (const x of Number.isInteger(a) ? [1, -1, 2, -2] : [2, -2, 4, -4]) {
const y = a * x + b;
if (Math.abs(y) <= 4) return [x, y];
}
return null;
},
_h3a_Org3_nature1(t) {
const kind = this.randInt(0, 2);
let a, b;
if (kind === 0) { a = this.randChoice([1, 2, 3, -1, -2, -3, 0.5, -0.5]); b = 0; }
else if (kind === 1) { a = 0; b = this.randInt(-4, 4, [0]); }
else { ({ a, b } = this._h3a_Org3_line()); if (b === 0) b = this.randChoice([-2, -1, 1, 2, 3]); }
const L = ['Une fonction linéaire', 'Une fonction constante', "Une fonction affine qui n'est ni linéaire ni constante"];
const sol = [
`La droite passe par l'origine $O(0 ; 0)$ et n'est pas parallèle à l'axe des abscisses : $f(x) = ${this._h3a_Org3_fx(a, 0)}$ est de la forme $ax$.\n**Conclusion** : $f$ est une fonction linéaire.`,
`La droite est parallèle à l'axe des abscisses : tous ses points ont la même ordonnée $${b}$, donc $f(x) = ${b}$ pour tout nombre $x$.\n**Conclusion** : $f$ est une fonction constante.`,
`La droite n'est pas parallèle à l'axe des abscisses et ne passe pas par l'origine (elle coupe l'axe des ordonnées au point $(0 ; ${b})$) : $f(x) = ${this._h3a_Org3_fx(a, b)}$ avec $a \\neq 0$ et $b \\neq 0$.\n**Conclusion** : $f$ est une fonction affine qui n'est ni linéaire ni constante.`
][kind];
const q = {
title: 'Fonction linéaire, affine ou constante ?',
statement: `La droite ci-dessous représente une fonction affine $f$.${this._h3a_graphSvg({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, lines: [[a, b]] })}**Quelle est la nature de la fonction $f$ ?**`,
hint1: "Regarde d'abord si la droite passe par l'origine du repère, puis si elle est parallèle à l'axe des abscisses (horizontale).",
hint2: "Rappel : une fonction linéaire $f(x) = ax$ est représentée par une droite qui passe par l'origine ; une fonction constante $f(x) = b$ par une droite parallèle à l'axe des abscisses.",
solution: sol,
_v: { k: '3Org3.nature', a, b }
};
return this._h3a_mcq(q, L[kind], [L[(kind + 1) % 3], L[(kind + 2) % 3]], 3);
},
_h3a_Org3_const2(t) {
const k = this.randInt(-4, 4, [0]);
const X = this.randChoice([-50, -7, 12, 25, 100, 1000]);
const [x1, x2] = this.shuffle([-4, -3, -2, 2, 3, 4]).slice(0, 2).sort((u, v) => u - v);
return {
title: 'Fonction constante lue sur un graphique',
statement: `La droite ci-dessous, parallèle à l'axe des abscisses, représente une fonction $f$. Les points $A$ et $B$ sont deux points de cette droite.${this._h3a_graphSvg({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, lines: [[0, k]], pts: [[x1, k, 'A'], [x2, k, 'B']] })}**Lire $f(${x1})$ et $f(${x2})$, puis donner l'image de $${X}$ par $f$.**`,
answer: `${k}`,
hint1: "Lis l'ordonnée des points $A$ et $B$ : ce sont leurs images. Que remarques-tu ?",
hint2: "Rappel : une fonction constante associe le même nombre à tous les nombres $x$ ; sa droite est parallèle à l'axe des abscisses.",
solution: `$A(${x1} ; ${k})$ et $B(${x2} ; ${k})$ donnent $f(${x1}) = ${k}$ et $f(${x2}) = ${k}$. La droite est horizontale : tous ses points ont pour ordonnée $${k}$, donc $f(x) = ${k}$ pour tout $x$ ($f$ est constante).\n**Conclusion** : $f(${X}) = ${k}$.`,
_v: { k: '3Org3.const', c: k }
};
},
_h3a_Org3_assoc3(t) {
let lines, labs, tg;
do {
const { a, b } = this._h3a_Org3_line();
const others = this.shuffle([
[-a, b],
[a, b === 0 ? this.randChoice([-2, 2]) : -b],
[0, b === 0 ? this.randChoice([-3, 3]) : b],
[a === 1 || a === -1 ? 2 * a : a / Math.abs(a), b]
]).slice(0, 2);
lines = this.shuffle([[a, b], ...others]);
tg = lines.findIndex(([u, v]) => u === a && v === b);
labs = this._h3a_Org3_labels(lines, [1, 2, 3]);
} while (!labs || !this._h3a_Org3_node2(...lines[tg]));
const [a, b] = lines[tg];
const svg = this._h3a_graphSvg({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, lines, labels: labs });
const [xn, yn] = this._h3a_Org3_node2(a, b);
const fx = (u, v) => `$f(x) = ${this._h3a_Org3_fx(u, v)}$`;
const sameB = lines.filter(([, v]) => v === b).length > 1;
if (Math.random() < 0.5) {
const q = {
title: 'Associer une fonction affine à sa droite',
statement: `Trois droites $(d_1)$, $(d_2)$ et $(d_3)$ sont tracées ci-dessous.${svg}**Laquelle représente la fonction $f$ définie par ${fx(a, b)} ?**`,
hint1: `Commence par l'ordonnée à l'origine : la droite cherchée passe par le point $(0 ; ${b})$.${sameB ? ` Plusieurs droites passent par ce point : calcule une autre image, par exemple $f(${xn})$.` : ''}`,
hint2: "Rappel : la droite de $f(x) = ax + b$ coupe l'axe des ordonnées au point $(0 ; b)$ ; elle monte si $a > 0$, descend si $a < 0$ et est horizontale si $a = 0$.",
solution: `$f(0) = ${b}$ et $f(${xn}) = ${this.formatDecimal(yn)}$ : la droite cherchée passe par les points $(0 ; ${b})$ et $(${xn} ; ${this.formatDecimal(yn)})$.\nSeule la droite $(d_${tg + 1})$ passe par ces deux points.\n**Conclusion** : $f$ est représentée par $(d_${tg + 1})$.`,
_v: { k: '3Org3.assoc', mode: 'd', L: lines, a, b }
};
return this._h3a_mcq(q, `$(d_${tg + 1})$`, [1, 2, 3].filter(i => i !== tg + 1).map(i => `$(d_${i})$`), 3);
}
const extra = this.shuffle([[b, a], [-a, -b], [a, b + this.randChoice([1, -1])], [2 * a, b]])
.filter(([u, v]) => Number.isInteger(2 * u) && !lines.some(([p, r]) => p === u && r === v) && !(u === 0 && v === 0));
const q = {
title: 'Associer une droite à son expression',
statement: `Trois droites $(d_1)$, $(d_2)$ et $(d_3)$ sont tracées ci-dessous.${svg}**Quelle est l'expression de la fonction $f$ représentée par la droite $(d_${tg + 1})$ ?**`,
hint1: `Lis le point où $(d_${tg + 1})$ coupe l'axe des ordonnées, puis un deuxième point de la droite à coordonnées entières pour trouver le coefficient directeur.`,
hint2: "Rappel : pour $f(x) = ax + b$, la droite passe par $(0 ; b)$, et quand $x$ augmente de 1, $f(x)$ augmente de $a$.",
solution: `$(d_${tg + 1})$ passe par $(0 ; ${b})$, donc $b = ${b}$, et par $(${xn} ; ${this.formatDecimal(yn)})$, donc $a = \\dfrac{${this.formatDecimal(yn)} - ${this._h3a_p(b)}}{${xn}} = ${this.formatDecimal(a)}$.\n**Conclusion** : ${fx(a, b)}.`,
_v: { k: '3Org3.assoc', mode: 'e', L: lines, a, b }
};
return this._h3a_mcq(q, fx(a, b), [...lines.filter((_, i) => i !== tg).map(([u, v]) => fx(u, v)), ...extra.map(([u, v]) => fx(u, v))], 4);
},
_h3a_Org3_ginter4(t) {
let a, b, c, d, x0, y0, labs;
do {
a = this.randChoice([1, 2, 3, -1, -2, -3, 0.5, -0.5]);
c = this.randChoice([1, 2, -1, -2, 0.5, -0.5, 0]);
x0 = this.randInt(-3, 3); y0 = this.randInt(-3, 3);
b = y0 - a * x0; d = y0 - c * x0;
labs = (Math.abs(a - c) >= 1 && Number.isInteger(b) && Number.isInteger(d) && Math.abs(b) <= 6 && Math.abs(d) <= 6)
? this._h3a_Org3_labels([[a, b], [c, d]], ['d', "d'"]) : null;
} while (!labs);
const ask = this.randChoice(['x', 'y']);
const r = ask === 'x' ? x0 : y0;
return {
title: "Lire puis calculer les coordonnées d'un point d'intersection",
statement: `La droite $(d)$ représente la fonction $f(x) = ${this._h3a_Org3_fx(a, b)}$ et la droite $(d')$ représente la fonction $g(x) = ${this._h3a_Org3_fx(c, d)}$. Elles se coupent au point $K$.${this._h3a_graphSvg({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, lines: [[a, b], [c, d]], labels: labs })}**Lire graphiquement les coordonnées de $K$, puis les confirmer par le calcul. Quelle est ${ask === 'x' ? "l'abscisse" : "l'ordonnée"} de $K$ ?**`,
answer: `${r}`,
hint1: 'Repère le nœud du quadrillage où les deux droites se croisent, puis vérifie que ses coordonnées conviennent pour $f$ et pour $g$.',
hint2: "Rappel : les coordonnées $(x ; y)$ du point d'intersection vérifient $f(x) = g(x)$ et $y = f(x)$.",
solution: `Sur le graphique, les droites se coupent au point de coordonnées $(${x0} ; ${y0})$.\n**Vérification** : $f(${x0}) = ${this.formatDecimal(a * x0 + b)}$ et $g(${x0}) = ${this.formatDecimal(c * x0 + d)}$ : les deux images sont égales à $${y0}$, donc $K(${x0} ; ${y0})$.\n**Conclusion** : ${ask === 'x' ? "l'abscisse" : "l'ordonnée"} de $K$ est $${r}$.`,
_v: { k: '3Org3.ginter', a, b, c, d, ask }
};
},
_h3a_origOrg1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const vtype = this.randChoice(['affine_pos', 'linear_pos', 'affine_neg']);
if (vtype === 'affine_pos') {
const a = this.randInt(2, 6);
const b = this.randInt(1, 9);
const sign = this.randChoice(['+', '-']);
const bVal = sign === '+' ? b : -b;
const x = this.randInt(1, 6, [a === 2 ? 2 : 0, -bVal / (a - 1)]);
const img = a * x + bVal;
return {
chapterId: 'Org1',
tier: 1,
title: "Calcul d'image par une fonction affine",
statement: `Soit la fonction affine $f$ définie par $f(x) = ${a}x ${sign} ${b}$.\n**Calculer l'image de $${x}$ par la fonction $f$ (c'est-à-dire $f(${x})$).**`,
type: 'exact',
answer: String(img),
hint1: `Remplace $x$ par $${x}$ dans la formule : $f(${x}) = ${a} \\times ${x} ${sign} ${b}$.`,
solution: `$$f(${x}) = ${a} \\times ${x} ${sign} ${b} = ${a*x} ${sign} ${b} = ${img}$$`
};
} else if (vtype === 'linear_pos') {
const a = this.randInt(3, 8);
const x = this.randInt(2, 7);
const img = a * x;
return {
chapterId: 'Org1',
tier: 1,
title: "Image par une fonction linéaire",
statement: `Soit la fonction linéaire $g$ définie par $g(x) = ${a}x$.\n**Calculer l'image de $${x}$ par la fonction $g$.**`,
type: 'exact',
answer: String(img),
hint1: `Une fonction linéaire modélise la proportionnalité : $g(${x}) = ${a} \\times ${x}$.`,
solution: `$$g(${x}) = ${a} \\times ${x} = ${img}$$`
};
} else {
const a = this.randInt(2, 5);
const b = this.randInt(3, 9);
const x = -this.randInt(1, 4, [b / (a - 1)]);
const img = a * x + b;
return {
chapterId: 'Org1',
tier: 1,
title: "Image d'un nombre négatif",
statement: `Soit la fonction affine $h$ définie par $h(x) = ${a}x + ${b}$.\n**Calculer la valeur de $h(${x})$ :**`,
type: 'exact',
answer: String(img),
hint1: `Attention au produit : $${a} \\times (${x}) = ${a * x}$, puis ajoute $${b}$.`,
solution: `$$h(${x}) = ${a} \\times (${x}) + ${b} = ${a * x} + ${b} = ${img}$$`
};
}
} else if (t === 2) {
const vtype = this.randChoice(['antecedent_std', 'antecedent_zero']);
if (vtype === 'antecedent_std') {
const a = this.randInt(2, 6);
const b = this.randInt(1, 9);
const sign = this.randChoice(['+', '-']);
const bVal = sign === '+' ? b : -b;
const x = this.randInt(-4, 5, [-bVal / (a - 1)]);
const y = a * x + bVal;
return {
chapterId: 'Org1',
tier: 2,
title: "Calcul d'antécédent par une fonction affine",
statement: `Soit la fonction $g$ définie par $g(x) = ${a}x ${sign} ${b}$.\n**Déterminer l'antécédent de $${y}$ par la fonction $g$.**`,
type: 'exact',
answer: String(x),
hint1: `Chercher l'antécédent de $${y}$, c'est résoudre l'équation $g(x) = ${y}$, soit $${a}x ${sign} ${b} = ${y}$.`,
solution: `Pour trouver l'antécédent de $${y}$, on résout l'équation :\n$$${a}x ${sign} ${b} = ${y}$$\n$$${a}x = ${y} ${sign === '+' ? '-' : '+'} ${b} = ${y - bVal}$$\n$$x = \\frac{${y - bVal}}{${a}} = ${x}$$`
};
} else {
const a = this.randChoice([2, 3, 4, 5]);
const x = this.randInt(2, 8);
const b = a * x;
return {
chapterId: 'Org1',
tier: 2,
title: "Antécédent de 0 (Racine)",
statement: `Soit la fonction $f$ définie par $f(x) = ${a}x - ${b}$.\n**Quel est l'antécédent de $0$ par la fonction $f$ ?**`,
type: 'exact',
answer: String(x),
hint1: `Un antécédent de $0$ est un nombre dont l'image est $0$ : résous l'équation $${a}x - ${b} = 0$.`,
solution: `$$${a}x - ${b} = 0 \\iff ${a}x = ${b} \\iff x = \\frac{${b}}{${a}} = ${x}$$`
};
}
} else if (t === 3) {
const vtype = this.randChoice(['point_courbe', 'nombre_manquant']);
if (vtype === 'point_courbe') {
const a = this.randChoice([2, 3, 4, 5, -2, -3]);
const b = this.randInt(-9, 9, [0]);
const x0 = this.randInt(-4, 4, [0, 1, 2]);
const t0 = a * x0 * x0 + b;
const bTxt = `${b > 0 ? '+' : '-'} ${Math.abs(b)}`;
return {
chapterId: 'Org1',
tier: 3,
title: "Point d'une représentation graphique",
statement: `La fonction $f$ est définie par $f(x) = ${this.formatPoly([a, 0, b])}$. Le point $A(${x0} ; t)$ appartient à sa représentation graphique.\n**Quelle est la valeur de $t$ ?**`,
type: 'exact',
answer: String(t0),
hint1: `Si le point $A$ appartient à la représentation graphique de $f$, son ordonnée est l'image de son abscisse : $t = f(${x0})$.`,
solution: `Le point $A$ appartient à la représentation graphique de $f$, donc $t = f(${x0})$.\n$$t = ${a} \\times ${this._h3a_p(x0)}^2 ${bTxt} = ${a} \\times ${x0 * x0} ${bTxt} = ${a * x0 * x0} ${bTxt} = ${t0}$$`
};
} else {
const a = this.randInt(2, 5);
const b = this.randInt(-8, 8, [0]);
const x1 = this.randInt(1, 5, [a === 2 ? 2 : 0, -b / (a - 1)]);
const y1 = a * x1 + b;
return {
chapterId: 'Org1',
tier: 3,
title: "Retrouver un nombre manquant dans une formule",
statement: `Une fonction affine $f$ est définie par $f(x) = ${a}x + b$, où $b$ est un nombre inconnu. On sait que $f(${x1}) = ${y1}$.\n**Quelle est la valeur de $b$ ?**`,
type: 'exact',
answer: String(b),
hint1: `Comme $f(${x1}) = ${y1}$, on a l'équation $${a} \\times ${x1} + b = ${y1}$.`,
solution: `$f(${x1}) = ${y1}$, donc $${a} \\times ${x1} + b = ${y1}$, soit $${a * x1} + b = ${y1}$.\n$$b = ${y1} - ${a * x1} = ${b}$$`
};
}
} else {
const xInt = this.randInt(-4, 5, [0]);
const a1 = this.randInt(2, 5);
const a2 = this.randInt(-4, -1);
const b1 = this.randInt(-5, 5, [xInt - a1 * xInt]);
const yInt = a1 * xInt + b1;
const b2 = yInt - a2 * xInt;
return {
chapterId: 'Org1',
tier: 4,
title: "Défi Seconde : Point d'intersection de deux représentations graphiques",
statement: `On considère deux fonctions affines :\n- $f(x) = ${this.formatPoly([a1, b1])}$\n- $g(x) = ${this.formatPoly([a2, b2])}$\n\nLeurs droites représentatives $d_f$ et $d_g$ se coupent en un point $K(x ; y)$.\n**Quelle est l'abscisse $x$ de ce point d'intersection ?**`,
type: 'exact',
answer: String(xInt),
hint1: `Au point d'intersection, les deux fonctions ont la même valeur : $f(x) = g(x)$.\nRésous l'équation : $${this.formatPoly([a1, b1])} = ${this.formatPoly([a2, b2])}$.`,
solution: `Au point d'intersection $K$, $f(x) = g(x)$ :\n$$${this.formatPoly([a1, b1])} = ${this.formatPoly([a2, b2])}$$\n$$${a1}x - (${a2 === -1 ? '-' : a2}x) = ${b1 === 0 ? b2 : `${b2} - ${this._h3a_p(b1)}`}$$\n$$${a1 - a2}x = ${b2 - b1}$$${a1 - a2 === 1 ? '' : `\n$$x = \\frac{${b2 - b1}}{${a1 - a2}} = ${xInt}$$`}\n*(L'ordonnée vaut alors $y = f(${xInt}) = ${yInt}$, donc $K(${xInt} ; ${yInt})$)*`
};
}
},
_h3a_origOrg3(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['image_lin', 'image_aff', 'ord_origine', 'nature_fonc']);
if (subType === 'image_lin') {
const a = this.randInt(2, 8);
const x = this.randInt(-5, 6, [0]);
const ans = a * x;
return {
chapterId: 'Org3',
tier: 1,
title: "Image par une fonction linéaire",
h2: `$f(${x}) = ${a} \\times ${this._h3a_p(x)}$ : attention au signe du produit.`,
statement: `Soit la fonction linéaire $f$ définie par $f(x) = ${a}x$.\n**Calculer l'image de $${x}$ par $f$ :**`,
type: "exact",
answer: String(ans),
hint1: `Remplace $x$ par $${x}$ dans l'expression de $f$ : $f(${x}) = ${a} \\times (${x})$.`,
solution: `$$f(${x}) = ${a} \\times (${x}) = ${ans}$$`
};
} else if (subType === 'image_aff') {
const a = this.randInt(2, 6);
const b = this.randInt(-9, 9, [0]);
const x = this.randInt(-4, 5);
const ans = a * x + b;
const bStr = b > 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
return {
chapterId: 'Org3',
tier: 1,
title: "Image par une fonction affine",
h2: `$f(${x}) = ${a} \\times ${this._h3a_p(x)} ${bStr}$ : calcule d'abord le produit, puis termine par l'addition ou la soustraction.`,
statement: `Soit la fonction affine $f$ définie par $f(x) = ${a}x ${bStr}$.\n**Calculer l'image de $${x}$ par $f$ :**`,
type: "exact",
answer: String(ans),
hint1: `Remplace $x$ par $${x}$ : effectue la multiplication $${a} \\times (${x})$, puis ajoute ${b}.`,
solution: `$$f(${x}) = ${a} \\times (${x}) ${bStr} = ${a * x} ${bStr} = ${ans}$$`
};
} else if (subType === 'ord_origine') {
const a = this.randInt(-5, 6, [0]);
const b = this.randInt(-9, 9, [0]);
const aStr = a === 1 ? 'x' : (a === -1 ? '-x' : `${a}x`);
const bStr = b > 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
return {
chapterId: 'Org3',
tier: 1,
title: "Ordonnée à l'origine d'une droite affine",
h2: "Remplace $x$ par $0$ dans l'expression : le terme en $x$ s'annule. Que reste-t-il dans $f(0)$ ?",
statement: `On considère la fonction affine $f$ définie par $f(x) = ${aStr} ${bStr}$.\n**Quelle est l'ordonnée à l'origine de sa droite représentative ?**`,
type: "exact",
answer: String(b),
hint1: `Pour une fonction affine définie par $f(x) = ax + b$, l'ordonnée à l'origine est le nombre constant $b$ (valeur en $x = 0$).`,
solution: `L'ordonnée à l'origine est la valeur de $f(0)$ :\n$$b = ${b}$$`
};
} else {
const a = this.randInt(2, 9), b = this.randInt(1, 9), sa = this.randChoice([1, -1]);
const lin = [`${sa * a}x`, `\\frac{x}{${a}}`, `${this.formatDecimal(sa * a / 10)}x`, `-x`, `${a}x \\times ${b}`];
const nonLin = [`${sa * a}x + ${b}`, `${a}(x + ${b})`, `x^2`, `\\frac{${a}}{x}`, `${b} - ${a}x`, `${a}x^2`, `${b}`];
const seulNon = this.randInt(0, 2) === 0;
const [goodE, ...others] = seulNon ? [this.randChoice(nonLin), ...this.shuffle(lin).slice(0, 3)] : [this.randChoice(lin), ...this.shuffle(nonLin).slice(0, 3)];
const exprs = this.shuffle([goodE, ...others]); const noms = ['f', 'g', 'h', 'k'];
const gi = exprs.indexOf(goodE); const good = `La fonction $${noms[gi]}$`;
const opts = noms.map(n => `La fonction $${n}$`);
return {
chapterId: 'Org3',
tier: 1,
title: "Reconnaître une fonction linéaire",
statement: `On considère les fonctions :\n$$${exprs.map((e, i) => `${noms[i]}(x) = ${e}`).join(' \\qquad ')}$$\n**Laquelle ${seulNon ? "n'est pas" : 'est'} une fonction linéaire ?**`,
type: "mcq",
options: opts,
answer: good,
correctIndex: gi,
hint1: "Une fonction linéaire peut s'écrire sous la forme $x \\mapsto ax$ (un nombre fixe multiplié par $x$, sans terme constant ajouté). Pense à développer ou à réécrire chaque expression.",
solution: `Une fonction linéaire s'écrit $x \\mapsto ax$.\n${exprs.map((e, i) => `- $${noms[i]}(x) = ${e}$ : ${lin.includes(e) ? 'linéaire' : 'non linéaire'}${e === `\\frac{x}{${a}}` ? ` ($\\frac{x}{${a}} = \\frac{1}{${a}}x$)` : e === `${a}x \\times ${b}` ? ` ($= ${a * b}x$)` : e === `${a}(x + ${b})` ? ` ($= ${a}x + ${a * b}$ : terme constant)` : e === `${b}` ? ' (fonction constante)' : ''}`).join('\n')}\nLa réponse est donc **${good.replace('La', 'la')}**.`
};
}
} else if (t === 2) {
const subType = this.randChoice(['ant_lin', 'ant_aff', 'sens_var']);
if (subType === 'ant_lin') {
const a = this.randInt(2, 7);
const ans = this.randInt(-6, 7, [0]);
const y = a * ans;
return {
chapterId: 'Org3',
tier: 2,
title: "Antécédent par une fonction linéaire",
h2: `Il faut résoudre l'équation $${a}x = ${y}$ : divise les deux membres par $${a}$.`,
statement: `Soit la fonction linéaire $f$ définie par $f(x) = ${a}x$.\n**Déterminer l'antécédent de $${y}$ par $f$ :**`,
type: "exact",
answer: String(ans),
hint1: `Résous l'équation $f(x) = ${y}$, c'est-à-dire $${a}x = ${y}$. Divise par $${a}$.`,
solution: `$$f(x) = ${y} \\iff ${a}x = ${y} \\iff x = \\frac{${y}}{${a}} = ${ans}$$`
};
} else if (subType === 'ant_aff') {
const a = this.randInt(2, 6);
const b = this.randInt(1, 9);
const ans = this.randInt(-5, 6);
const y = a * ans + b;
return {
chapterId: 'Org3',
tier: 2,
title: "Antécédent par une fonction affine",
h2: `En soustrayant $${b}$ aux deux membres de $${a}x + ${b} = ${y}$, on obtient $${a}x = ${y - b}$. Il reste à diviser par $${a}$.`,
statement: `Soit la fonction affine $f$ définie par $f(x) = ${a}x + ${b}$.\n**Déterminer l'antécédent du nombre $${y}$ par $f$ :**`,
type: "exact",
answer: String(ans),
hint1: `Résous l'équation $${a}x + ${b} = ${y}$ : commence par soustraire $${b}$, puis divise par $${a}$.`,
solution: `$$${a}x + ${b} = ${y} \\iff ${a}x = ${y} - ${b} = ${y - b} \\iff x = \\frac{${y - b}}{${a}} = ${ans}$$`
};
} else {
const signe = this.randChoice([1, 1, -1, -1, 0]), forme = this.randChoice(['lire', 'lire', 'lire', 'situation', 'situation', 'comparer', 'laquelle']);
const pente = (s) => s * this.randChoice([1, 2, 3, 4, 5, 0.5, 1.5, 2.5, 0.2]);
const ecrit = (a, b) => {
const k = Math.abs(a) === 1 ? '' : this.formatDecimal(Math.abs(a));
return !a ? `${b}` : b === 0 ? `${a < 0 ? '-' : ''}${k}x` : this.randInt(0, 2) ? `${a < 0 ? '-' : ''}${k}x ${b > 0 ? '+' : '-'} ${Math.abs(b)}` : `${b} ${a > 0 ? '+' : '-'} ${k}x`;
};
const SENS = { 1: 'Strictement croissante (la droite monte)', '-1': 'Strictement décroissante (la droite descend)', 0: 'Constante (la droite est horizontale)' }, FLOU = 'On ne peut pas savoir sans tracer la courbe';
const pose = (o, bon, faux) => Object.assign({ chapterId: 'Org3', tier: 2, title: "Sens de variation d'une fonction affine", type: 'mcq', options: [bon, ...faux.map((f) => f[0])], answer: bon, correctIndex: 0 },
faux[0][1] ? { fautes: faux.map(([a, m]) => ({ a, m })) } : {}, o, { statement: `**Pour aller plus loin** (étudié en Seconde).\n\n${o.statement}` });
const H1 = "Le sens de variation dépend uniquement du signe du coefficient directeur $a$ devant $x$.";
if (forme === 'situation') {
const A = this.randInt(15, 30), B = this.randInt(2, 4), C = 50 * this.randInt(4, 12), D = this.randInt(5, 20);
const [recit, a, b, raison] = this.randChoice({
1: [[`Un club demande $${A}$ € d'inscription, puis $${B}$ € par séance. On note $f(x)$ le prix total, en euros, pour $x$ séances.`, B, A, `Chaque séance ajoute $${B}$ € au prix`], [`Une plante mesure $${A}$ cm et grandit de $${B}$ cm par semaine. On note $f(x)$ sa hauteur, en cm, au bout de $x$ semaines.`, B, A, `Chaque semaine ajoute $${B}$ cm`]],
'-1': [[`Une bougie de $${A}$ cm raccourcit de $${B}$ cm par heure. On note $f(x)$ sa hauteur, en cm, au bout de $x$ heures, tant qu'elle brûle.`, -B, A, `Chaque heure enlève $${B}$ cm`], [`Une cuve contient $${C}$ L d'eau. On la vide de $${D}$ L par minute. On note $f(x)$ le volume restant, en litres, au bout de $x$ minutes, tant que la cuve n'est pas vide.`, -D, C, `Chaque minute enlève $${D}$ L`]],
0: [[`Un forfait de téléphone coûte $${A}$ € par mois, quel que soit le nombre d'appels. On note $f(x)$ le prix, en euros, d'un mois avec $x$ appels.`, 0, A, 'Le nombre d\'appels ne change pas le prix'], [`Un parking demande $${B + 4}$ € pour la journée, quelle que soit la durée. On note $f(x)$ le prix, en euros, pour $x$ heures dans la journée.`, 0, B + 4, 'La durée ne change pas le prix']]
}[signe]), Q = 'Compare $f(1)$ et $f(2)$ : quand $x$ augmente, que devient $f(x)$ ?';
return pose({
statement: `${recit}\n**Quel est le sens de variation de la fonction affine $f$ ?**`, h2: Q,
hint1: 'Imagine la situation : quand $x$ augmente de 1, que se passe-t-il pour $f(x)$ ?',
solution: `On écrit $f(x) = ${a ? `${b} ${a > 0 ? '+' : '-'} ${Math.abs(a)}x` : b}$. ${raison} : le coefficient directeur est $a = ${a}$.\nLa fonction $f$ est **${SENS[signe].toLowerCase()}**.`
}, SENS[signe], [1, -1, 0].filter((s) => s !== signe).map((s) => [SENS[s], Q]).concat([[FLOU, 'L\'énoncé dit comment $f(x)$ change quand $x$ augmente de 1 : cela suffit pour répondre.']]));
}
if (forme === 'comparer') {
const a = pente(this.randChoice([1, -1])), b = this.randInt(-9, 9, [0]), u = this.randInt(-40, 60, [0]) / 10, v = u + this.randInt(1, 9) / 100, [m, n] = this.shuffle([u, v]).map((x) => this.formatDecimal(Math.round(x * 100) / 100));
const croit = a > 0, avant = this.formatDecimal(Math.round(u * 100) / 100) === m, S = avant === croit ? '<' : '>', dire = (s) => `$f(${m}) ${s} f(${n})$`;
return pose({
statement: `On considère la fonction affine $f$ définie par $f(x) = ${ecrit(a, b)}$.\n**Sans calculer ces images, comparer $f(${m})$ et $f(${n})$.**`,
h2: `Compare d'abord $${m}$ et $${n}$. Ensuite, demande-toi si $f$ est croissante ou décroissante.`, hint1: H1,
solution: `Le coefficient directeur est $a = ${this.formatDecimal(a)}$. Comme $a ${croit ? '> 0' : '< 0'}$, la fonction $f$ est strictement ${croit ? 'croissante : elle range les images dans le même ordre que les nombres' : 'décroissante : elle range les images dans l\'ordre contraire'}.\nOr $${m} ${avant ? '<' : '>'} ${n}$, donc ${dire(S)}.`
}, dire(S), [[dire(S === '<' ? '>' : '<'), `Dans quel ordre sont rangés $${m}$ et $${n}$ ? La fonction garde-t-elle cet ordre ? Regarde le signe du nombre qui multiplie $x$.`], [dire('='), 'Ces deux images seraient égales si $f$ était constante. Ici, $x$ est multiplié par un nombre différent de $0$.'], ['On ne peut pas savoir sans calculer', 'Le sens de variation de $f$ suffit pour ranger deux images.']]);
}
if (forme === 'laquelle') {
const s = this.randChoice([1, -1]), mot = s > 0 ? 'croissante' : 'décroissante', E = (x) => `$f(x) = ${x}$`, w = () => this.randInt(1, 9);
const [p1, p2, p3] = this.shuffle([1, 2, 3, 4, 5, 0.5, 1.5, 2.5]), bon = ecrit(s * p1, -s * w());
const faux = [[ecrit(-s * p2, s * w()), -s * p2], [ecrit(-s * p3, this.randChoice([1, -1]) * w()), -s * p3], [`${s * w()}`, 0]];
return pose({
statement: `**Laquelle de ces expressions définit une fonction strictement ${mot} ?**`,
h2: 'Dans chaque expression, entoure le nombre qui multiplie $x$, avec son signe.', hint1: H1,
solution: `On cherche l'expression où $x$ est multiplié par un nombre ${s > 0 ? 'positif' : 'négatif'}.\nC'est ${E(bon)}, avec $a = ${this.formatDecimal(s * p1)}$ : cette fonction est **strictement ${mot}**.`
}, E(bon), faux.map(([x, a]) => [E(x), a ? `Ici, $x$ est multiplié par $${this.formatDecimal(a)}$. Quand $x$ augmente, que devient $f(x)$ ?` : 'Cette expression ne contient pas $x$ : toutes les images sont égales.']));
}
const a = pente(signe), b = this.randInt(-9, 9, signe ? [] : [0]);
return pose({
statement: `On considère la fonction affine $f$ définie par $f(x) = ${ecrit(a, b)}$.\nQuel est son sens de variation ?`,
h2: signe ? `Ici, le nombre qui multiplie $x$ est $${this.formatDecimal(a)}$. Est-il positif ou négatif ?` : 'Calcule $f(0)$, $f(1)$ et $f(2)$. Que remarques-tu ?', hint1: H1,
solution: signe ? `Le coefficient directeur (le nombre qui multiplie $x$) est $a = ${this.formatDecimal(a)}$${b !== 0 ? ` ; l'ordonnée à l'origine $${b}$ n'intervient pas` : ''}. Comme $a ${signe > 0 ? '> 0' : '< 0'}$, la fonction $f$ est **${SENS[signe].toLowerCase()}**.`
: `L'expression ne contient pas $x$ : tous les nombres ont la même image, $${b}$. Le coefficient directeur est $a = 0$. La fonction $f$ est **${SENS[0].toLowerCase()}**.`
}, SENS[signe], [1, -1, 0].filter((s) => s !== signe).map((s) => [SENS[s]]).concat([[FLOU]]));
}
} else if (t === 3) {
const a = this.randChoice([-3, -2, -1, 2, 3, 4]);
const xA = this.randInt(-3, 3, [0]);
const yA = this.randInt(-4, 6, [0]);
const dx = this.randChoice([2, 3]);
const xB = xA + dx;
const yB = yA + a * dx;
return {
chapterId: 'Org3',
tier: 3,
title: "Calcul du coefficient directeur (Brevet)",
h2: `Au numérateur : $y_B - y_A = ${yB} - ${this._h3a_p(yA)} = ${yB - yA}$. Calcule de même le dénominateur $x_B - x_A$, puis le quotient.`,
statement: `La représentation graphique d'une fonction affine passe par les points $A(${xA} ; ${yA})$ et $B(${xB} ; ${yB})$.\n\n**Calculer le coefficient directeur $a$ de cette droite :**`,
type: "exact",
answer: String(a),
hint1: `Utilise la formule du coefficient directeur : $a = \\frac{y_B - y_A}{x_B - x_A} = \\frac{${yB} - (${yA})}{${xB} - (${xA})}$.`,
solution: `$$a = \\frac{y_B - y_A}{x_B - x_A} = \\frac{${yB} - (${yA})}{${xB} - (${xA})} = \\frac{${yB - yA}}{${xB - xA}} = ${a}$$`
};
} else {
const a = this.randChoice([-4, -3, -2, 2, 3, 5]);
const b = this.randInt(-7, 8, [0]);
const x0 = this.randInt(-3, 4, [0]);
const y0 = a * x0 + b;
return {
chapterId: 'Org3',
tier: 4,
title: "Défi Seconde : Déterminer l'ordonnée à l'origine b",
h2: `L'égalité devient $${a * x0} + b = ${y0}$ : il reste à isoler $b$.`,
statement: `Soit une fonction affine $f$ définie par $f(x) = ax + b$.\nOn sait que son coefficient directeur vaut $a = ${a}$ et que sa droite représentative passe par le point $A(${x0} ; ${y0})$.\n\n**Calculer la valeur exacte de l'ordonnée à l'origine $b$ :**`,
type: "exact",
answer: String(b),
hint1: `Comme $A(${x0} ; ${y0})$ est sur la droite, on a $f(${x0}) = ${y0}$, soit $${a} \\times (${x0}) + b = ${y0}$. Isole $b$.`,
solution: `$$f(${x0}) = ${y0} \\implies ${a} \\times ${this._h3a_p(x0)} + b = ${y0} \\implies ${a * x0} + b = ${y0}$$\n$$b = ${this._h3a_sd(y0, a * x0, b)}$$\nL'expression complète de la fonction est donc $f(x) = ${a}x ${b > 0 ? '+ ' + b : '- ' + Math.abs(b)}$.`
};
}
},
_h5_spec5P2({ sol, m }) {
return [
[/Vitesse en \d+ minutes/, () => { const f = m(/en (\d+) minutes/)[1]; return f ? `Cherche combien de fois $${f}$ minutes sont contenues dans une heure : la distance est multipliée par ce nombre.` : null; }],
[/Point à placer pour tracer/, () => { const k = sol.match(/Pour \$([a-zA-Z]) = ([^$]+)\$/); return k ? `Ici, cherche dans le tableau la colonne où $${k[1]} = ${k[2]}$ : ce nombre donne l'abscisse du point, et celui écrit juste en dessous donne son ordonnée.` : null; }]
];
},
_h5_curve(pts, gx, gy, xLab, yLab, xMax, yMax, nuage = false) {
const L = 46, T = 16, Wp = 270, Hp = 170, X = x => L + (x / xMax) * Wp, Y = y => T + Hp - (y / yMax) * Hp;
let s = '';
for (let x = 0; x <= xMax + 1e-9; x += gx) s += this._h5_ln(X(x), T, X(x), T + Hp, { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 }) + this._h5_tx(X(x), T + Hp + 14, this._h5_a(x), { size: 10, weight: 500 });
for (let y = 0; y <= yMax + 1e-9; y += gy) s += this._h5_ln(L, Y(y), L + Wp, Y(y), { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 }) + this._h5_tx(L - 5, Y(y) + 4, this._h5_a(y), { anchor: 'end', size: 10, weight: 500 });
s += this._h5_ln(L, T + Hp, L + Wp + 8, T + Hp, { w: 1.6 }) + this._h5_ln(L, T + Hp, L, T - 6, { w: 1.6 });
if (nuage) s += pts.map(p => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3.5" fill="#2563eb"/>`).join('');
else s += `<polyline points="${pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`;
s += this._h5_tx(L + Wp + 4, T + Hp + 30, xLab, { anchor: 'end', size: 12 }) + this._h5_tx(4, 10, yLab, { anchor: 'start', size: 12 });
return this._h5_svg(L + Wp + 14, T + Hp + 36, s, 360).replace('<svg ', `<svg role="img" aria-label="Graphique, ${xLab} en abscisse, ${yLab} en ordonnée. ${nuage ? 'Points' : 'Ligne qui joint les points'} ${pts.map((p) => `(${this._h5_a(Math.round(p[0] * 10) / 10)} ; ${this._h5_a(Math.round(p[1] * 10) / 10)})`).join(', ')}." `);
},
_h5_old5P2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const vtype = this.randChoice(['dist_vt', 'speed_dt', 'time_dv', 'fuel_calc']);
if (vtype === 'dist_vt') {
const v = this.randChoice([30, 40, 50, 60, 70, 80, 90, 110]);
const temps = this.randInt(2, 5);
const dist = v * temps;
return {
chapterId: '5P2',
tier: 1,
title: "Calcul de distance (5ème)",
statement: `Un véhicule roule à la vitesse constante de $v = ${v}\\text{ km/h}$.\n**Quelle distance parcourt-il en $${temps}\\text{ heures}$ en km ?**`,
type: "exact",
answer: String(dist),
hint1: "Formule fondamentale : $d = v \\times t$.",
solution: `$$d = ${v} \\times ${temps} = ${dist}\\text{ km}$$`
};
} else if (vtype === 'speed_dt') {
const speed = this.randChoice([45, 55, 60, 75, 80, 90]);
const temps = this.randInt(2, 4);
const dist = speed * temps;
return {
chapterId: '5P2',
tier: 1,
title: "Calcul de vitesse moyenne (5ème)",
statement: `Un motard parcourt une distance de $${dist}\\text{ km}$ en une durée de $${temps}\\text{ heures}$.\n**Quelle est sa vitesse moyenne en km/h ?**`,
type: "exact",
answer: String(speed),
hint1: "Formule : $v = \\frac{d}{t}$.",
solution: `$$v = \\frac{${dist}}{${temps}} = ${speed}\\text{ km/h}$$`
};
} else if (vtype === 'time_dv') {
const v = this.randChoice([40, 50, 60, 80, 100]);
const temps = this.randInt(2, 5);
const dist = v * temps;
return {
chapterId: '5P2',
tier: 1,
title: "Calcul de durée de trajet (5ème)",
statement: `Un camion roule à une vitesse moyenne de $${v}\\text{ km/h}$ pour effectuer un trajet de $${dist}\\text{ km}$.\n**Combien d'heures dure ce trajet ?**`,
type: "exact",
answer: String(temps),
hint1: "Formule : $t = \\frac{d}{v}$.",
solution: `$$t = \\frac{${dist}}{${v}} = ${temps}\\text{ h}$$`
};
} else {
const conso = this.randChoice([5, 6, 7, 8]);
const k = this.randChoice([2, 3, 4, 5]);
const dist = k * 100;
const ans = conso * k;
return {
chapterId: '5P2',
tier: 1,
title: "Consommation proportionnelle de carburant (5ème)",
statement: `Une voiture consomme en moyenne $${conso}\\text{ litres}$ d'essence pour $100\\text{ km}$.\n**Combien de litres consommera-t-elle pour parcourir $${dist}\\text{ km}$ ?**`,
type: "exact",
answer: String(ans),
hint1: `$${dist}\\text{ km}$ correspond à $${k} \\times 100\\text{ km}$. Multiplie la consommation par $${k}$.`,
solution: `$$\\text{Consommation} = ${conso} \\times \\frac{${dist}}{100} = ${conso} \\times ${k} = ${ans}\\text{ litres}$$`
};
}
} else if (t === 2) {
const vtype = this.randChoice(['perim_rect', 'area_rect', 'perim_square', 'tank_flow']);
if (vtype === 'perim_rect') {
const qc = (title, statement, bon, faux, hint1, hint2, solution) => { const options = this.shuffle([bon, ...faux.map(([x]) => x)]); return { chapterId: '5P2', tier: 2, title, type: 'mcq', statement, options, answer: bon, correctIndex: options.indexOf(bon), hint1, hint2, solution, fautes: faux.map(([a, m]) => ({ a, m })), _v: { k: '5P2.lit', f: 1 } }; };
const f = this.randInt(0, 5), T = 'Périmètre en fonction de la longueur (5ème)', TOUR = 'Le périmètre est le tour du rectangle : écris les quatre côtés à la suite.';
const [objet, u] = this.randChoice([['Un rectangle', 'cm'], ['Un potager rectangulaire', 'm'], ['Un enclos rectangulaire', 'm'], ['Une nappe rectangulaire', 'dm']]), l = this.randInt(u === 'dm' ? 8 : 3, 15);
if (f < 3) return qc(T, `${objet} a une largeur fixe de $${l}$ ${u} et une longueur variable, notée $x$ (en ${u}).\n**Quelle expression donne son périmètre en fonction de $x$ ?**`, `$2x + ${2 * l}$`,
[[`$${l}x$`, 'C\'est longueur fois largeur : une aire. Le périmètre est la somme des quatre côtés.'], [`$x + ${2 * l}$`, 'Combien de côtés mesurent $x$ ? Fais un dessin et écris une longueur sur chaque côté.'], [`$2x + ${l}$`, `Combien de côtés mesurent $${l}$ ${u} ? Fais un dessin et écris une longueur sur chaque côté.`]],
TOUR, `Fais un dessin : deux côtés mesurent $x$. Et les deux autres ?`, `On additionne les quatre côtés : $x + ${l} + x + ${l}$.\nIl y a deux fois $x$ et deux fois $${l}$ : le périmètre est $2x + ${2 * l}$.`);
const b = this.randInt(2, 9);
if (f < 5) return qc(T, `La longueur d'${objet.replace(/^U/, 'u')} mesure $${b}$ ${u} de plus que sa largeur. On note $x$ la largeur (en ${u}).\n**Quelle expression donne son périmètre en fonction de $x$ ?**`, `$4x + ${2 * b}$`,
[[`$4x + ${b}$`, 'Combien de côtés mesurent $x$ plus quelque chose ? Écris les quatre longueurs, puis additionne.'], [`$2x + ${b}$`, 'C\'est une largeur plus une longueur : la moitié du tour seulement.'], [`$4x + ${4 * b}$`, 'As-tu ajouté ce nombre aux quatre côtés ? Seules les longueurs sont plus grandes.']],
TOUR, `La largeur mesure $x$ et la longueur mesure $x + ${b}$. Écris maintenant les quatre côtés.`, `La largeur est $x$ et la longueur est $x + ${b}$. On additionne les quatre côtés :\n$$x + x + ${b} + x + x + ${b} = 4x + ${2 * b}$$`);
return qc(T, `${objet} a une longueur variable, notée $x$ (en ${u}). Son périmètre (en ${u}) est donné par l'expression $2x + ${2 * l}$.\n**Quelle est sa largeur (en ${u}) ?**`, `$${l}$`,
[[`$${2 * l}$`, 'Ce nombre correspond aux deux largeurs ensemble.'], ['$2x$', 'Cette partie de l\'expression correspond aux deux longueurs.'], [`$x + ${l}$`, 'C\'est la somme d\'une longueur et d\'une largeur : la moitié du tour.']],
TOUR, `Dans $2x + ${2 * l}$, la partie $2x$ vient des deux longueurs. D'où vient l'autre partie ?`, `Les deux longueurs font $2x$. Les deux largeurs font donc $${2 * l}$ ${u}.\nUne largeur mesure $${2 * l} \\div 2 = ${l}$ ${u}.`);
} else if (vtype === 'area_rect') {
const qc = (title, statement, bon, faux, hint1, hint2, solution) => { const options = this.shuffle([bon, ...faux.map(([x]) => x)]); return { chapterId: '5P2', tier: 2, title, type: 'mcq', statement, options, answer: bon, correctIndex: options.indexOf(bon), hint1, hint2, solution, fautes: faux.map(([a, m]) => ({ a, m })), _v: { k: '5P2.lit', f: 1 } }; };
const f = this.randInt(0, 5), a = this.randInt(3, 15), b = this.randInt(2, 9, [a]), T = 'Aire en fonction de la longueur (5ème)';
const [objet, u] = this.randChoice([['Un rectangle', 'cm'], ['Un potager rectangulaire', 'm'], ['Une bande de tissu rectangulaire', 'dm'], ['Un couloir rectangulaire', 'm']]), l = u === 'm' && /couloir/.test(objet) ? this.randInt(2, 4) : a;
if (f < 3) return qc(T, `${objet} a une largeur fixe de $${l}$ ${u} et une longueur variable, notée $x$ (en ${u}).\n**Quelle expression donne son aire (en ${u}²) en fonction de $x$ ?**`, `$${l}x$`,
[[`$2x + ${2 * l}$`, 'C\'est le périmètre du rectangle, le tour. L\'aire mesure la surface.'], [`$x + ${l}$`, 'Tu as additionné la longueur et la largeur. Quelle opération donne l\'aire d\'un rectangle ?'], [`$${l}x^2$`, 'Un seul côté mesure $x$ : ce nombre n\'est pas multiplié par lui-même.']],
'Quelle opération donne l\'aire d\'un rectangle ?', `Écris le calcul pour une longueur de $10$ ${u}, puis remplace $10$ par $x$.`, `L'aire d'un rectangle est le produit de la longueur par la largeur : $x \\times ${l} = ${l}x$.`);
if (f < 5) return qc(T, `Deux parcelles rectangulaires ont la même longueur, notée $x$ (en m). L'une a une largeur de $${a}$ m, l'autre une largeur de $${b}$ m.\n**Quelle expression donne leur aire totale (en m²) en fonction de $x$ ?**`, `$${a + b}x$`,
[[`$${a * b}x$`, 'Tu as multiplié les deux largeurs. Calcule l\'aire de chaque parcelle, puis additionne.'], [`$${a}x + ${b}$`, 'Tu as calculé l\'aire de la première parcelle, puis ajouté une largeur. Quelle est l\'aire de la seconde ?'], [`$x + ${a + b}$`, 'Tu as additionné des longueurs. Chaque aire est un produit.']],
'Écris l\'aire de chaque parcelle, puis pense à l\'aire totale.', 'Imagine les deux parcelles côte à côte, le long du côté de longueur $x$ : quel rectangle obtient-on ?', `Les aires sont $${a}x$ et $${b}x$. L'aire totale est $${a}x + ${b}x = ${a + b}x$.\nCôte à côte, les deux parcelles forment un rectangle de largeur $${a} + ${b} = ${a + b}$ m.`);
return qc(T, `${objet} a une longueur variable, notée $x$ (en ${u}). Son aire (en ${u}²) est donnée par l'expression $${l}x$.\n**Quelle est sa largeur (en ${u}) ?**`, `$${l}$`,
[[`$${l}x$`, 'C\'est l\'aire elle-même. La largeur est un seul côté du rectangle.'], ['$x$', 'C\'est la longueur, déjà nommée $x$ dans l\'énoncé. On demande l\'autre côté.'], [`$${2 * l}$`, 'Multiplie $x$ par ce nombre : retrouves-tu l\'aire donnée dans l\'énoncé ?']],
'L\'aire est le produit de la longueur par la largeur. Quel est l\'autre facteur ?', `Écris $${l}x$ avec le signe $\\times$, puis repère la longueur.`, `L'aire est $${l}x = ${l} \\times x$. La longueur est $x$, donc la largeur est l'autre facteur : $${l}$ ${u}.`);
} else if (vtype === 'perim_square') {
const isTri = Math.random() > 0.5;
const shape = isTri ? "triangle équilatéral" : "carré";
const nSides = isTri ? 3 : 4;
const sorte = this.randInt(0, 5);
if (sorte > 1) {
const tri = isTri ? 'triangle équilatéral' : 'carré', m = this.randInt(1, 7), c = m > 1 ? `${m}x` : 'x', b = this.randInt(2, 9), g = this.randInt(2, 7), P = nSides * g;
const objet = this.randChoice([['Un massif de fleurs', 'la longueur (en m) de la bordure qui en fait le tour', 'm'], ['Un foulard', 'la longueur (en cm) du galon cousu tout autour', 'cm'], ['Un cadre en bois', 'la longueur totale (en cm) de ses côtés', 'cm']]);
const [enonce, bon, faux, indice, corrige, indice2] = sorte === 2 ? [
`${objet[0]} a la forme d'un ${tri}. Chaque côté mesure $${c}$ (en ${objet[2]}), où $x$ est une longueur variable.\n**Quelle expression donne ${objet[1]} ?**`, `$${nSides * m}x$`,
[[`$${c} + ${nSides}$`, 'Tu as ajouté le nombre de côtés à une longueur. Additionne plutôt les longueurs de tous les côtés.'], [`$${2 * nSides * m}x$`, 'Compte les côtés de la figure, puis additionne leurs longueurs une par une.'], [`$${m > 1 ? Math.pow(m, nSides) : ''}x^${nSides}$`, 'Tu as multiplié des côtés entre eux. Un tour est une somme de longueurs.']],
'Cette longueur est le périmètre de la figure : combien y a-t-il de côtés égaux ?', `C'est le périmètre du ${tri}, qui a $${nSides}$ côtés de $${c}$ ${objet[2]} :\n$$${nSides} \\times ${c} = ${nSides * m}x$$`,
`Écris l'addition des ${nSides} longueurs. Combien y a-t-il de $x$ en tout ?`
] : sorte < 5 ? [
`Chaque côté d'un ${tri} mesure $x + ${b}$, où $x$ est une longueur variable.\n**Quelle est l'expression de son périmètre en fonction de $x$ ?**`, `$${nSides}x + ${nSides * b}$`,
[[`$${nSides}x + ${b}$`, `Tu as compté $x$ pour chaque côté, mais $${b}$ une seule fois. Écris la longueur de chaque côté, puis additionne.`], [`$x + ${nSides * b}$`, `Tu as compté $${b}$ pour chaque côté, mais $x$ une seule fois. Écris la longueur de chaque côté, puis additionne.`], [`$${nSides * b}x$`, `Tu as multiplié $x$ par $${b}$. Or chaque côté mesure $x$ plus $${b}$.`]],
`Écris la somme des ${nSides} côtés, sans rien calculer : $(x + ${b})$ apparaît une fois par côté.`, `On additionne les ${nSides} côtés, égaux à $x + ${b}$. Il y a ${nSides} fois $x$, et ${nSides} fois $${b}$ :\n$$P = ${nSides}x + ${nSides * b}$$`,
'Dans cette somme, compte les $x$ ensemble, puis additionne les nombres ensemble.'
] : [
`Le périmètre d'un ${tri} est égal à $${P}x$, où $x$ est une longueur variable.\n**Quelle est l'expression de la longueur d'un côté ?**`, `$${g}x$`,
[[`$${nSides * P}x$`, 'Tu as multiplié le périmètre. Un côté est plus court que le tour complet.'], [`$${P - nSides}x$`, `Tu as retiré $${nSides}$. Les côtés se partagent le périmètre en parts égales.`], [`$${P}x - ${nSides}$`, 'Tu as retiré le nombre de côtés du périmètre. Les côtés se partagent le périmètre en parts égales.']],
'Les côtés sont tous égaux : ils se partagent le périmètre.', `Le périmètre est la somme de $${nSides}$ côtés égaux, donc on le partage en $${nSides}$. Comme $${nSides} \\times ${g}x = ${P}x$, un côté mesure $${g}x$.`,
`Quelle longueur, additionnée ${nSides} fois, donne $${P}x$ ?`
];
const choix = this.shuffle([bon, ...faux.map(([x]) => x)]);
return { chapterId: '5P2', tier: 2, title: `Périmètre d'un ${shape} (5ème)`, statement: enonce, type: "mcq", options: choix, answer: bon, correctIndex: choix.indexOf(bon), hint1: indice, hint2: indice2, solution: corrige, fautes: faux.map(([a, m]) => ({ a, m })), _v: { k: '5P2.tour' } };
}
const k = this.randInt(1, 6), cote = k > 1 ? `${k}x` : 'x', correct = `$${nSides * k}x$`;
const opts = this.shuffle([correct, `$${cote} + ${nSides}$`, `$${2 * nSides * k}x$`, `$${k > 1 ? Math.pow(k, nSides) : ''}x^${nSides}$`]);
return {
chapterId: '5P2',
tier: 2,
title: `Périmètre d'un ${shape} (5ème)`,
statement: `On considère un ${shape} dont chaque côté mesure $${cote}$, où $x$ est une longueur variable.\n**Quelle est l'expression littérale de son périmètre en fonction de $x$ ?**`,
type: "mcq",
options: opts,
answer: correct,
correctIndex: opts.indexOf(correct),
hint1: `Le ${shape} possède ${nSides} côtés de même longueur, $${cote}$.`,
solution: `Les ${nSides} côtés mesurent $${cote}$ :\n$$P = ${nSides} \\times ${cote} = ${nSides * k}x$$`
};
} else {
const qc = (title, statement, bon, faux, hint1, hint2, solution) => { const options = this.shuffle([bon, ...faux.map(([x]) => x)]); return { chapterId: '5P2', tier: 2, title, type: 'mcq', statement, options, answer: bon, correctIndex: options.indexOf(bon), hint1, hint2, solution, fautes: faux.map(([a, m]) => ({ a, m })), _v: { k: '5P2.lit', f: 1 } }; };
const f = this.randInt(0, 4), d = this.randInt(3, 15), T = "Volume d'eau écoulé en fonction du temps (5ème)", lieu = this.randChoice(['un bac', 'une cuve', 'un petit bassin', 'une citerne']), Q = 'Quelle formule donne le volume d\'eau';
const debit = 'Le volume qui coule est proportionnel au temps : chaque minute apporte la même quantité.';
if (f < 2) return qc(T, `Un robinet remplit ${lieu}, vide au départ, à un débit régulier de $${d}$ L par minute.\n**${Q} $V$ (en L) écoulé au bout de $t$ minutes ?**`, `$V = ${d}t$`,
[[`$V = t + ${d}$`, 'Tu as additionné des minutes et des litres. Le même volume coule à chaque minute.'], [`$V = ${2 * d}t$`, 'Essaie avec $t = 1$ : quel volume a coulé au bout d\'une minute ?'], [`$V = \\dfrac{${d}}{t}$`, 'Avec cette formule, le volume diminue quand le temps passe. Or le robinet coule toujours.']],
debit, 'Calcule le volume au bout de $2$ minutes, puis de $3$ minutes. Quel calcul fais-tu à chaque fois ?', `À chaque minute, il coule $${d}$ L. En $t$ minutes, il coule $${d} \\times t$ L.\nLa formule est $V = ${d}t$.`);
const v0 = f === 4 ? 10 * d * this.randInt(3, 6) : 5 * this.randInt(4, 16);
if (f < 4) return qc(T, `Il y a déjà $${v0}$ L d'eau dans ${lieu}. On ouvre un robinet, qui ajoute $${d}$ L par minute.\n**${Q} $V$ (en L) présent au bout de $t$ minutes ?**`, `$V = ${d}t + ${v0}$`,
[[`$V = ${d}t$`, 'C\'est seulement l\'eau ajoutée par le robinet. Combien y en avait-il au départ ?'], [`$V = ${v0}t + ${d}$`, 'Essaie avec $t = 0$ : trouves-tu le volume de départ ?'], [`$V = ${d + v0}t$`, 'Avec cette formule, l\'eau du départ serait ajoutée à chaque minute. Essaie avec $t = 0$.']],
'Qu\'est-ce qui change avec le temps ? Qu\'est-ce qui est là dès le départ ?', `Calcule le volume au bout de $2$ minutes, sans oublier les $${v0}$ L du départ. Remplace ensuite $2$ par $t$.`, `En $t$ minutes, le robinet ajoute $${d}t$ L. Il y avait déjà $${v0}$ L.\nLa formule est $V = ${d}t + ${v0}$.`);
return qc(T, `Il y a $${v0}$ L d'eau dans ${lieu}. On ouvre la vidange : il s'écoule $${d}$ L par minute.\n**${Q} $V$ (en L) qui reste au bout de $t$ minutes, tant qu'il reste de l'eau ?**`, `$V = ${v0} - ${d}t$`,
[[`$V = ${v0} + ${d}t$`, 'Avec cette formule, le volume augmente. Or on vide le récipient.'], [`$V = ${d}t$`, 'C\'est le volume d\'eau déjà parti. On demande celui qui reste.'], [`$V = ${v0 - d}t$`, 'Essaie avec $t = 0$ : trouves-tu le volume de départ ?']],
'Quel volume est déjà parti au bout de $t$ minutes ?', `Calcule ce qui reste au bout de $2$ minutes, en partant de $${v0}$ L. Remplace ensuite $2$ par $t$.`, `En $t$ minutes, il s'écoule $${d}t$ L. On les retire des $${v0}$ L du départ.\nLa formule est $V = ${v0} - ${d}t$.`);
}
} else if (t === 3) {
const vtype = this.randChoice(['fixed_daily', 'taxi_fare', 'annual_sub']);
if (vtype === 'fixed_daily') {
const fixe = this.randInt(15, 35);
const taux = this.randInt(8, 20);
const j = this.randInt(2, 6);
const total = fixe + taux * j;
return {
chapterId: '5P2',
tier: 3,
title: "Calcul d'un coût avec forfait fixe (5ème)",
statement: `Une location de matériel coûte un forfait fixe de $${fixe}$ € plus $${taux}$ € par jour d'utilisation.\n**Quel est le coût total en euros pour $${j}\\text{ jours}$ ?**`,
type: "exact",
answer: String(total),
hint1: "Quel prix paie-t-on une seule fois ? Quel prix paie-t-on pour chaque jour ?",
solution: `$$\\text{Coût} = ${fixe} + ${taux} \\times ${j} = ${fixe} + ${taux * j} = ${total}\\text{ euros}$$`
};
} else if (vtype === 'taxi_fare') {
const priseEnCharge = this.randInt(4, 8);
const prixKm = 2;
const km = this.randInt(10, 30);
const total = priseEnCharge + prixKm * km;
return {
chapterId: '5P2',
tier: 3,
title: "Course de taxi (5ème)",
statement: `Un taxi facture une prise en charge forfaitaire de $${priseEnCharge}$ € puis $${prixKm}$ € par kilomètre parcouru.\n**Quel est le montant total de la course pour un trajet de $${km}\\text{ km}$ ?**`,
type: "exact",
answer: String(total),
hint1: "Quel prix paie-t-on une seule fois ? Quel prix paie-t-on pour chaque kilomètre ?",
solution: `$$\\text{Total} = ${priseEnCharge} + (${prixKm} \\times ${km}) = ${priseEnCharge} + ${prixKm * km} = ${total}\\text{ euros}$$`
};
} else {
const abonnement = this.randChoice([20, 30, 40]);
const prixSeance = this.randInt(4, 7);
const nbSeances = this.randInt(5, 12);
const total = abonnement + prixSeance * nbSeances;
return {
chapterId: '5P2',
tier: 3,
title: "Abonnement et tarif réduit (5ème)",
statement: `Une carte d'abonnement au cinéma coûte $${abonnement}$ € par an. Avec cette carte, la place ne coûte que $${prixSeance}$ € par séance.\n**Combien dépense un abonné qui assiste à $${nbSeances}\\text{ séances}$ dans l'année ?**`,
type: "exact",
answer: String(total),
hint1: "Quel prix paie-t-on une seule fois ? Quel prix paie-t-on pour chaque séance ?",
solution: `$$\\text{Total} = ${abonnement} + (${prixSeance} \\times ${nbSeances}) = ${abonnement} + ${prixSeance * nbSeances} = ${total}\\text{ euros}$$`
};
}
} else {
const vtype = this.randChoice(['min_30', 'min_15', 'min_45', 'h_1_5']);
if (vtype === 'min_30') {
const dist = this.randInt(35, 95);
const v = dist * 2;
return {
chapterId: '5P2',
tier: 4,
title: "Défi : Vitesse en 30 minutes (5ème)",
statement: `Un train parcourt $${dist}\\text{ km}$ en 30 minutes.\n**Quelle est sa vitesse moyenne en km/h ?**`,
type: "exact",
answer: String(v),
hint1: "30 minutes correspondent à 0,5 heure (la moitié d'une heure). En 1 heure entière, il parcourt le double.",
solution: `$$v = \\frac{${dist}}{0{,}5} = ${dist} \\times 2 = ${v}\\text{ km/h}$$`
};
} else if (vtype === 'min_15') {
const dist = this.randInt(12, 32);
const v = dist * 4;
return {
chapterId: '5P2',
tier: 4,
title: "Défi : Vitesse en 15 minutes (5ème)",
statement: `Un automobiliste parcourt $${dist}\\text{ km}$ en 15 minutes.\n**Quelle est sa vitesse moyenne en km/h ?**`,
type: "exact",
answer: String(v),
hint1: "15 minutes correspondent à un quart d'heure (0,25 h). En 1 heure (4 quarts d'heure), il parcourt 4 fois plus.",
solution: `$$v = ${dist} \\times 4 = ${v}\\text{ km/h}\\quad\\left(\\text{ou } \\frac{${dist}}{0{,}25} = ${v}\\right)$$`
};
} else if (vtype === 'min_45') {
const k = this.randInt(9, 24);
const dist = 3 * k;
const v = 4 * k;
return {
chapterId: '5P2',
tier: 4,
title: "Défi : Vitesse en 45 minutes (5ème)",
statement: `Un car parcourt $${dist}\\text{ km}$ en 45 minutes.\n**Quelle est sa vitesse moyenne en km/h ?**`,
type: "exact",
answer: String(v),
hint1: "45 minutes = 3/4 d'heure = 0,75 heure. $v = d / t$.",
solution: `$$v = \\frac{${dist}}{0{,}75} = \\frac{${dist} \\times 4}{3} = ${v}\\text{ km/h}$$`
};
} else {
const v = 2 * this.randInt(32, 55);
const dist = v * 1.5;
return {
chapterId: '5P2',
tier: 4,
title: "Défi : Distance en 1 heure 30 minutes (5ème)",
statement: `Une voiture roule à $${v}\\text{ km/h}$ pendant 1 heure et 30 minutes.\n**Quelle distance a-t-elle parcourue en km ?**`,
type: "exact",
answer: String(dist),
hint1: `Quelle fraction d'une heure représentent 30 minutes ? Écris d'abord toute la durée en heures.`,
solution: `$$d = ${v} \\times 1{,}5 = ${dist}\\text{ km}$$`
};
}
}
},
_h5_cfg5P2() {
const VIT = "**Vitesse moyenne** : $v = \\dfrac{d}{t}$, donc $d = v \\times t$ et $t = \\dfrac{d}{v}$ (avec des unités cohérentes : km, h, km/h).";
const FCT = "**Grandeur en fonction d'une autre** : une formule permet de calculer la valeur d'une grandeur (par exemple un prix ou une aire) pour chaque valeur de l'autre grandeur (le nombre d'articles, une longueur…).";
return {
old: [2, 2, 2, 1],
h1: [
[/vitesse moyenne/, "La vitesse moyenne est la distance parcourue en une heure : divise la distance par la durée."],
[/Consommation proportionnelle/, "Cherche combien de fois la distance de référence est contenue dans le trajet."],
[/Calcul de distance/, "En une heure, le véhicule parcourt une distance égale à sa vitesse : multiplie par le nombre d'heures."],
[/durée de trajet/, "Cherche combien d'heures il faut pour parcourir la distance, à raison de la vitesse donnée par heure."],
[/Périmètre en fonction de la longueur/, "Écris le périmètre comme la somme des quatre côtés, puis réduis l'expression."],
[/triangle équilatéral/, "Le triangle équilatéral a trois côtés de même longueur."],
[/Aire en fonction/, "L'aire d'un rectangle est le produit de sa longueur par sa largeur."],
[/Périmètre d'un carré/, "Le carré a quatre côtés de même longueur."],
[/Volume d'eau/, "Chaque minute, le volume augmente du débit : multiplie le débit par le nombre de minutes."],
[/Abonnement/, "Ajoute le prix de l'abonnement au prix de toutes les séances."],
[/taxi/, "Ajoute la prise en charge au prix des kilomètres parcourus."],
[/forfait fixe/, "Ajoute le forfait au prix de tous les jours d'utilisation."],
[/Vitesse en/, "Convertis la durée en heures (fraction ou décimal), puis divise la distance par cette durée."],
[/Distance en/, "Convertis la durée en heures décimales, puis multiplie par la vitesse."]
],
h2: [
[/Consommation/, "**Proportionnalité** : quand la distance est multipliée par un nombre, la consommation est multipliée par ce même nombre."],
[/[Vv]itesse|distance|durée|Distance/, VIT]
],
h2def: [FCT, FCT, FCT, VIT],
f: {
1: ['tableau_formule', 'lire_tableau'],
2: ['lire_courbe', 'formule_ctx', 'point_tableau', 'courbe_max'],
3: ['lire_courbe_antecedent', 'comparer_tarifs', 'tableau_formule'],
4: ['seuil_tarifs', 'nuage_prevision', 'formule_trouver']
}
};
},
_h5_gen5P2(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
const FCT = "**Grandeur en fonction d'une autre** : à chaque valeur de la première grandeur correspond une seule valeur de la seconde, calculée par une formule ou lue dans un tableau ou sur un graphique.";
const GR = "**Lecture graphique** : un point de la courbe a pour abscisse une valeur de la grandeur en abscisse (axe horizontal) et pour ordonnée la valeur correspondante de l'autre grandeur (axe vertical).";
if (fam === 'tableau_formule') {
const a = R(2, 9), b = R(1, 15), xs = [1, 2, 3, 4, 5].map(x => x * (t >= 3 ? 2 : 1)), k = R(0, 4), x = xs[k];
const tab = `| $x$ | ${xs.map((v, i) => (i === k ? `$${v}$` : `$${v}$`)).join(' | ')} |\n|:-:|${xs.map(() => ':-:').join('|')}|\n| $y$ | ${xs.map((v, i) => (i === k ? '$?$' : `$${a * v + b}$`)).join(' | ')} |`;
return this._h5_q({
title: 'Compléter un tableau de valeurs',
statement: `La grandeur $y$ est donnée en fonction de $x$ par la formule $y = ${a}x + ${b}$.\n\n${tab}\n\n**Quelle valeur doit remplacer le point d'interrogation ?**`,
answer: String(a * x + b),
hint1: `Remplace $x$ par la valeur de la colonne incomplète dans la formule.`,
hint2: FCT + ' Ici, on remplace $x$ par sa valeur dans la formule (en rétablissant le signe ×).',
solution: `Pour $x = ${x}$ : $y = ${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${a * x + b}$.`,
_v: { k: '5P2.f', a, b, x }
});
}
if (fam === 'lire_tableau') {
const h = [8, 10, 12, 14, 16, 18], T0 = R(3, 13), T = [0, R(1, 3), R(4, 6), R(7, 9), R(5, 8), R(1, 5)].map(v => v + T0), k = R(0, 5), inv = Math.random() < 0.4 && new Set(T).size === 6;
const tab = `| Heure (h) | ${h.map(v => `$${v}$`).join(' | ')} |\n|:-:|${h.map(() => ':-:').join('|')}|\n| Température (°C) | ${T.map(v => `$${v}$`).join(' | ')} |`;
return this._h5_q({
title: inv ? "Lire l'heure pour une température donnée" : 'Lire la température pour une heure donnée',
statement: `Le tableau donne la température relevée au cours d'une journée.\n\n${tab}\n\n${inv ? `**À quelle heure la température était-elle de $${T[k]}$ °C ?**` : `**Quelle était la température à $${h[k]}$ h ?**`}`,
answer: String(inv ? h[k] : T[k]),
hint1: inv ? 'Cherche la valeur de température dans la deuxième ligne, puis lis l\'heure au-dessus.' : 'Cherche l\'heure dans la première ligne, puis lis la température juste en dessous.',
hint2: inv ? `**Tableau de valeurs** : chaque colonne associe une heure à une température. Ici, repère la colonne où figure $${T[k]}$ °C.` : `**Tableau de valeurs** : chaque colonne associe une heure à une température. Ici, repère la colonne de $${h[k]}$ h.`,
solution: inv ? `Dans la ligne des températures, $${T[k]}$ °C est sous $${h[k]}$ h.\n**Conclusion** : à $${h[k]}$ h.` : `Dans la colonne de $${h[k]}$ h, on lit $${T[k]}$ °C.\n**Conclusion** : $${T[k]}$ °C.`,
_v: { k: '5P2.tab', h, T, kk: k, inv }
});
}
const mkCurve = () => { const pts = [], haut = fam === 'courbe_max' ? R(3, 10) : 7; let y = R(2, 6) * 2; for (let x = 0; x <= 12; x++) { pts.push([x, y]); y = Math.max(0, Math.min(24, y + this.randChoice([-2, 0, 2, 2, 4]) * (x < haut ? 1 : -1))); } return pts; };
if (fam === 'lire_courbe' || fam === 'lire_courbe_antecedent' || fam === 'courbe_max') {
let pts = mkCurve();
if (fam === 'courbe_max') {
const top = c => Math.max(...c.map(q => q[1]));
while (pts.filter(p => p[1] === top(pts)).length !== 1 || pts[0][1] === top(pts)) pts = mkCurve();
}
const fig = this._h5_curve(pts, 1, 2, 'Durée (h)', 'Température (°C)', 12, 24);
if (fam === 'lire_courbe') {
const x = R(1, 11);
return this._h5_q({
title: 'Lire la température pour une durée donnée',
statement: `On relève la température dans une serre pendant une demi-journée. La courbe la donne en fonction de la durée écoulée.\n**Quelle est la température au bout de $${x}$ h ?**\n${fig}`,
answer: String(pts[x][1]),
hint1: 'Pars de la durée sur l\'axe horizontal, monte verticalement jusqu\'à la courbe, puis va horizontalement jusqu\'à l\'axe vertical.',
hint2: GR + ` Ici, cherche le point de la courbe d'abscisse $${x}$ et lis son ordonnée (une graduation verticale vaut $2$ °C).`,
solution: `Le point de la courbe d'abscisse $${x}$ a pour ordonnée $${pts[x][1]}$.\n**Conclusion** : la température est de $${pts[x][1]}$ °C au bout de $${x}$ h.`,
_v: { k: '5P2.img', pts, x }
});
}
if (fam === 'lire_courbe_antecedent') {
const cand = pts.filter((p, i) => pts.filter(q => q[1] === p[1]).length === 1 && i > 0);
if (!cand.length) return this._h5_gen5P2(t, 'tableau_formule');
const p = this.randChoice(cand);
return this._h5_q({
title: 'Lire la durée pour une température donnée',
statement: `On relève la température dans une serre pendant une demi-journée. La courbe la donne en fonction de la durée écoulée.\n**Au bout de combien d'heures la température vaut-elle $${p[1]}$ °C ?** (une seule réponse possible)\n${fig}`,
answer: String(p[0]),
hint1: 'Pars cette fois de la température sur l\'axe vertical, va horizontalement jusqu\'à la courbe, puis descends jusqu\'à l\'axe horizontal.',
hint2: GR + ` Ici, cherche le point de la courbe d'ordonnée $${p[1]}$ et lis son abscisse.`,
solution: `La droite horizontale d'ordonnée $${p[1]}$ coupe la courbe au point d'abscisse $${p[0]}$.\n**Conclusion** : au bout de $${p[0]}$ h.`,
_v: { k: '5P2.ant', pts, y: p[1] }
});
}
const M = Math.max(...pts.map(q => q[1])), xm = pts.find(q => q[1] === M)[0];
return this._h5_q({
title: 'Maximum sur un graphique',
statement: `On relève la température dans une serre pendant une demi-journée. La courbe la donne en fonction de la durée écoulée.\n**Au bout de combien d'heures la température est-elle la plus élevée ?**\n${fig}`,
answer: String(xm),
hint1: 'Repère le point le plus haut de la courbe, puis lis son abscisse (et non son ordonnée).',
hint2: GR + " Le maximum correspond au point le plus haut de la courbe : ici, c'est son abscisse qui répond à la question (une graduation horizontale vaut $1$ h).",
solution: `Le point le plus haut de la courbe a pour ordonnée $${M}$ (température maximale) et pour abscisse $${xm}$.\n**Conclusion** : au bout de $${xm}$ h.`,
_v: { k: '5P2.max', pts }
});
}
if (fam === 'nuage_prevision') {
const k = R(2, 8), N2 = R(12, 25), ctx = this.randChoice([
{ d: 'la distance parcourue par un robot en fonction de la durée', x: 'Durée (s)', y: 'Distance (m)', q: (n) => `quelle distance (en m) peut-on prévoir au bout de $${n}$ s`, u: 'm', px: 's' },
{ d: "l'allongement d'un ressort en fonction de la masse accrochée", x: 'Masse accrochée (kg)', y: 'Allongement (mm)', q: (n) => `quel allongement (en mm) peut-on prévoir pour une masse de $${n}$ kg`, u: 'mm', px: 'kg' }
]);
let xs;
do { xs = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5).sort((p, q) => p - q); } while (!xs.slice(1, 4).some(x => x >= 3 && x <= 8));
const io = this.randChoice([1, 2, 3].filter(i => xs[i] >= 3 && xs[i] <= 8)), sg = this.randChoice([-2, 2]);
const pts = xs.map((x, i) => [x, k * x + (i === io ? sg * k : 0)]);
const ref = this.randChoice(xs.filter((x, i) => i !== io));
const fig = this._h5_curve(pts, 1, k, ctx.x, ctx.y, 10, k * 10, true);
return this._h5_q({
title: 'Nuage de points : prévoir une valeur',
statement: `On a mesuré ${ctx.d}. Chaque point du nuage ci-dessous représente une mesure ; l'un d'eux est manifestement une erreur de mesure.\n**En écartant ce point, ${ctx.q(N2)} ?**\n${fig}`,
answer: String(k * N2),
hint1: "Repère le point qui s'écarte des autres et ne t'en sers pas : les autres sont alignés avec l'origine, la situation est donc proportionnelle.",
hint2: `Lis les coordonnées du point d'abscisse $${ref}$, qui est bien aligné avec les autres : divise son ordonnée par $${ref}$ pour obtenir le coefficient de proportionnalité, puis utilise-le pour $${N2}$.`,
solution: `**Étape 1** : le point d'abscisse $${xs[io]}$ s'écarte nettement de la droite formée par les autres : on ne le prend pas en compte.\n**Étape 2** : les autres points sont alignés avec l'origine. Le point $(${ref} ; ${k * ref})$ donne le coefficient $${k * ref} \\div ${ref} = ${k}$.\n**Étape 3** : $${N2} \\times ${k} = ${k * N2}$.\n**Conclusion** : on peut prévoir $${k * N2}$ ${ctx.u}.`,
_v: { k: '5P2.nuage', kk: k, xs, io, sg, N2 }
});
}
if (fam === 'formule_ctx') {
const p = R(3, 9) / 2, f = R(2, 10), n = R(2, 12);
return this._h5_q({
title: 'Calculer avec une formule « en fonction de »',
statement: `Le prix $P$ (en €) d'une commande de $n$ photos est donné en fonction de $n$ par : $P = ${N(p)} \\times n + ${f}$ (frais d'envoi compris).\n**Quel est le prix (en €) de $${n}$ photos ?**`,
answer: this._h5_a(p * n + f),
hint1: 'Remplace $n$ par le nombre de photos dans la formule, puis calcule en respectant les priorités.',
hint2: FCT,
solution: `$P = ${N(p)} \\times ${n} + ${f} = ${N(p * n)} + ${f} = ${N(p * n + f)}$.\n**Conclusion** : $${n}$ photos coûtent $${N(p * n + f)}$ €.`,
_v: { k: '5P2.ctx', p, f, n }
});
}
if (fam === 'point_tableau') {
const a = R(3, 8), xs = [0, 1, 2, 3, 4], ys = xs.map(x => a * x), k = R(1, 4);
const tab = `| Côté $c$ (cm) | ${xs.map(v => `$${v}$`).join(' | ')} |\n|:-:|${xs.map(() => ':-:').join('|')}|\n| Périmètre (cm) | ${ys.map(v => `$${v}$`).join(' | ')} |`;
return this._h5_q({
title: 'Point à placer pour tracer une courbe',
statement: `Le tableau donne le périmètre d'un polygone régulier en fonction de la longueur $c$ de son côté.\n\n${tab}\n\nOn représente le périmètre en fonction du côté dans un repère (côté en abscisse, périmètre en ordonnée).\n**Quelles sont les coordonnées du point associé à la colonne $c = ${xs[k]}$ ?** (sous la forme $(x;y)$)`,
answer: `(${xs[k]};${ys[k]})`,
hint1: 'Chaque colonne du tableau donne un point : la valeur de la première ligne est l\'abscisse, celle de la seconde l\'ordonnée.',
hint2: "**Représentation graphique** : pour représenter une grandeur en fonction d'une autre, on place les points de coordonnées (valeur de la grandeur en abscisse ; valeur correspondante en ordonnée), puis on les relie si cela a du sens.",
solution: `Pour $c = ${xs[k]}$, le périmètre vaut $${ys[k]}$ : on place le point de coordonnées $(${xs[k]} ; ${ys[k]})$.`,
_v: { k: '5P2.pt', x: xs[k], y: ys[k] }
});
}
if (fam === 'comparer_tarifs') {
const pA = R(6, 10), fB = R(10, 40), pB = R(2, pA - 2), n = R(2, 15);
const A = pA * n, B = fB + pB * n;
return this._h5_q({
title: 'Comparer deux tarifs',
statement: `Une piscine propose deux tarifs :\n- **tarif A** : $${pA}$ € l'entrée ;\n- **tarif B** : abonnement de $${fB}$ € puis $${pB}$ € l'entrée.\nLéa compte aller $${n}$ fois à la piscine. **Quelle somme (en €) économise-t-elle en choisissant le tarif le plus avantageux ?** (0 si les deux tarifs sont égaux)`,
answer: String(Math.abs(A - B)),
hint1: 'Calcule le prix payé avec chacun des deux tarifs pour ce nombre d\'entrées, puis compare.',
hint2: "Tarif A : le prix d'une entrée multiplié par le nombre d'entrées. Tarif B : même calcul, puis on ajoute l'abonnement, payé une seule fois.",
solution: `**Étape 1** : tarif A : $${pA} \\times ${n} = ${A}$ €.\n**Étape 2** : tarif B : $${fB} + ${pB} \\times ${n} = ${B}$ €.\n**Conclusion** : ${A === B ? 'les deux tarifs sont égaux : aucune économie' : `le tarif ${A < B ? 'A' : 'B'} est le plus avantageux ; elle économise $${Math.abs(A - B)}$ €`}.`,
_v: { k: '5P2.cmp', pA, fB, pB, n }
});
}
if (fam === 'seuil_tarifs') {
const pA = R(6, 10), pB = R(2, pA - 2), fB = R(10, 50); let n = 1; while (fB + pB * n >= pA * n) n++;
return this._h5_q({
title: 'Défi : à partir de combien ?',
statement: `Un cinéma propose : **tarif A** : $${pA}$ € la séance ; **tarif B** : carte annuelle de $${fB}$ € puis $${pB}$ € la séance.\n**À partir de combien de séances le tarif B devient-il strictement moins cher que le tarif A ?**`,
answer: String(n),
hint1: 'Construis un tableau de valeurs des deux prix en fonction du nombre de séances, ou compare l\'écart gagné à chaque séance avec le prix de la carte.',
hint2: "À chaque séance, le tarif B fait économiser la différence entre les deux prix. Combien de séances faut-il pour que ces économies dépassent le prix de la carte ?",
solution: `**Étape 1** : à chaque séance, le tarif B fait économiser $${pA} - ${pB} = ${pA - pB}$ € par rapport au tarif A.\n**Étape 2** : il faut que ces économies dépassent strictement le prix de la carte ($${fB}$ €) : $${pA - pB} \\times ${n - 1} = ${(pA - pB) * (n - 1)}$ ne suffit pas, $${pA - pB} \\times ${n} = ${(pA - pB) * n}$ convient.\n**Vérification** : pour $${n}$ séances, A $= ${pA * n}$ € et B $= ${fB + pB * n}$ €.\n**Conclusion** : à partir de $${n}$ séances.`,
_v: { k: '5P2.seuil', pA, pB, fB }
});
}
const a = R(2, 9), b = R(3, 30), x1 = R(1, 4), x2 = x1 + R(1, 4);
return this._h5_q({
title: 'Défi : retrouver la part fixe',
statement: `Le prix $P$ (en €) d'une location de vélo est de la forme $P = a \\times h + b$, où $h$ est la durée en heures, $a$ le prix d'une heure et $b$ une part fixe.\nPour $${x1}$ h on paie $${a * x1 + b}$ €, et pour $${x2}$ h on paie $${a * x2 + b}$ €.\n**Quelle est la part fixe $b$ (en €) ?**`,
answer: String(b),
hint1: 'La différence entre les deux prix ne vient que des heures supplémentaires : déduis-en le prix d\'une heure.',
hint2: FCT + " Ici, quand $h$ augmente de 1, le prix augmente toujours de $a$.",
solution: `**Étape 1** : $${x2 - x1}$ ${x2 - x1 > 1 ? 'heures de plus coûtent' : 'heure de plus coûte'} $${a * x2 + b} - ${a * x1 + b} = ${a * (x2 - x1)}$ €, donc $a = ${a * (x2 - x1)} \\div ${x2 - x1} = ${a}$.\n**Étape 2** : $${a * x1 + b} = ${a} \\times ${x1} + b$, donc $b = ${a * x1 + b} - ${a * x1} = ${b}$.\n**Conclusion** : la part fixe est de $${b}$ €.`,
_v: { k: '5P2.b', x1, y1: a * x1 + b, x2, y2: a * x2 + b }
});
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-06': ['5P2', '4P2', 'Org1', 'Org3']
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
const aff = (a, b, x = 'x') => `${a === 1 ? '' : a === -1 ? '-' : nb(a)}${x}${b ? ' ' + pm(b) : ''}`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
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
const lin = ([, b, c]) => `${b}n + ${c}`;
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
const ELEVE_06 = [
{
consigne: r`On demande l'image d'un nombre négatif par une fonction.`, tirer: () => [rnd(2, 6), rnd(1, 9)], texte: true, montre: ([x, b]) => `$f(x) = x^2 + ${b}$, image de $-${x}$`,
juste: { f: ([x, b]) => x * x + b, t: 'Le carré d\'un nombre négatif est positif.' },
regles: [
{ t: 'Il calcule le double au lieu du carré.', f: ([x, b]) => -2 * x + b, o: r`Il lit l'exposant comme un facteur. On lui fait écrire $x^2 = x \times x$.` },
{ t: 'Il garde le signe moins devant le carré.', f: ([x, b]) => -x * x + b, o: r`Il oublie les parenthèses : il calcule $-x^2$ au lieu de $(-x)^2$. On lui fait écrire les deux facteurs négatifs.` },
{ t: 'Il ajoute d\'abord, puis élève au carré.', f: ([x, b]) => (b - x) ** 2, o: 'Il n\'applique pas les priorités : la puissance se calcule avant l\'addition.' },
{ t: 'Il calcule le carré et oublie d\'ajouter le nombre.', f: ([x]) => x * x, o: 'Il s\'arrête avant la fin du calcul. On lui fait écrire l\'expression complète avant de calculer.' }
], piste: r`Écrivez l'expression avec des parenthèses autour du nombre négatif.`
},
{
consigne: r`On demande l'antécédent d'un nombre par une fonction affine.`, tirer: () => { const a = rnd(2, 5), b = a * rnd(1, 4), x = rnd(3, 12); return [a, b, a * x + b]; }, texte: true, montre: ([a, b, y]) => r`$f(x) = ${a}x + ${b}$, antécédent de $${y}$`,
juste: { f: ([a, b, y]) => (y - b) / a, t: r`On résout $f(x) = y$ : on soustrait, puis on divise.` },
regles: [
{ t: 'Il calcule l\'image au lieu de l\'antécédent.', f: ([a, b, y]) => a * y + b, o: r`Il confond ce qui entre dans la machine et ce qui en sort. On lui demande : « Ce nombre, est-ce $x$ ou $f(x)$ ? »` },
{ t: 'Il ajoute la constante au lieu de la soustraire, puis divise.', f: ([a, b, y]) => (y + b) / a, o: 'Il remonte le calcul sans prendre l\'opération contraire. Une vérification en remplaçant $x$ montre l\'erreur.' },
{ t: 'Il divise d\'abord, puis soustrait la constante.', f: ([a, b, y]) => y / a - b, o: 'Il prend les bonnes opérations dans le mauvais ordre. On remonte la machine en partant de la dernière opération.' },
{ t: 'Il soustrait la constante, puis soustrait le coefficient.', f: ([a, b, y]) => y - b - a, o: r`Il lit $3x$ comme $3 + x$. On lui rappelle que la multiplication est sous-entendue.` }
], piste: r`Résolvez d'abord l'équation $f(x) = y$ correctement, puis cherchez l'étape modifiée.`
}
];
const AFFIRM_06 = {
titre: 'Fonctions : juger des affirmations', sujet: 'Les fonctions sont définies pour tous les nombres, sauf indication contraire.', indice2: r`Essayez avec $f(x) = 2x$, $f(x) = x + 1$ et $f(x) = x^2$.`,
vrais: [
[r`Toute fonction linéaire est une fonction affine.`, r`Une fonction linéaire s'écrit $f(x) = ax$ : c'est une fonction affine $ax + b$ avec $b = 0$.`],
[r`Un nombre peut avoir plusieurs antécédents par une même fonction.`, r`Par la fonction carré, $9$ a deux antécédents : $-3$ et $3$.`],
[r`Si $f$ est linéaire, alors $f(2x) = 2f(x)$ pour tout nombre $x$.`, r`$a \times 2x = 2 \times ax$ : c'est la proportionnalité.`],
[r`La courbe d'une fonction affine est une droite.`, r`C'est la droite d'équation $y = ax + b$.`],
[r`Le point $(3 ; 7)$ est sur la courbe de $f$ si et seulement si $f(3) = 7$.`, r`Un point de la courbe a pour coordonnées $(x ; f(x))$.`],
[r`Une fonction constante, comme $f(x) = 5$, est une fonction affine.`, r`$f(x) = 0 \times x + 5$ : c'est le cas $a = 0$.`]
],
faux: [
[r`Toute situation représentée par une droite est une situation de proportionnalité.`, r`Il faut aussi que la droite passe par l'origine. Contre-exemple : un taxi avec une prise en charge.`],
[r`Tout nombre a au moins un antécédent par la fonction carré.`, r`Contre-exemple : $-1$ n'en a aucun, car un carré est positif ou nul.`],
[r`Pour toute fonction affine $f$, $f(a + b) = f(a) + f(b)$.`, r`Contre-exemple : $f(x) = x + 1$ donne $f(1 + 1) = 3$, mais $f(1) + f(1) = 4$.`],
[r`Un nombre peut avoir deux images différentes par une même fonction.`, r`Une fonction associe à chaque nombre une seule image.`],
[r`$f(3)$ signifie « $f$ multiplié par $3$ ».`, r`$f(3)$ est l'image de $3$ par la fonction $f$.`],
[r`Pour tracer la courbe de la fonction carré, il suffit de placer deux points.`, r`Deux points suffisent pour une droite. La courbe de la fonction carré est une parabole.`]
]
};
const PREUVES_06 = [
() => ({
titre: 'Ordonner une preuve : les accroissements d\'une fonction affine', sujet: r`Soit $f(x) = ax + b$. On veut démontrer que, quand $x$ augmente de $1$, $f(x)$ varie toujours de $a$.`,
etapes: [r`On prend un nombre $x$ quelconque : son image est $f(x) = ax + b$.`, r`On calcule aussi l'image du nombre suivant : $f(x + 1) = a(x + 1) + b = ax + a + b$.`, r`On soustrait la première image de la seconde : $f(x + 1) - f(x) = (ax + a + b) - (ax + b)$.`, r`On réduit cette différence : il reste $a$.`, r`Le résultat ne dépend pas de $x$ : la variation est toujours la même, égale à $a$.`],
retenir: r`C'est pour cela que la courbe est une droite : elle monte, ou descend, toujours du même pas, son coefficient directeur.`
}),
() => { const a = rnd(2, 5), b = rnd(1, 9), p = rnd(1, 4), q = p + rnd(2, 5); return {
titre: 'Ordonner une rédaction : trouver une fonction affine', redaction: true, sujet: r`$f$ est une fonction affine telle que $f(${p}) = ${a * p + b}$ et $f(${q}) = ${a * q + b}$. On cherche $f(x)$.`,
etapes: [r`Comme $f$ est affine, il existe deux nombres $a$ et $b$ tels que $f(x) = ax + b$.`, r`Le coefficient $a$ est le quotient des accroissements : $a = \frac{${a * q + b} - ${a * p + b}}{${q} - ${p}} = ${a}$.`, r`On remplace $a$ par cette valeur dans $f(${p}) = ${a * p + b}$ : $${a} \times ${p} + b = ${a * p + b}$.`, r`On en déduit $b = ${a * p + b} - ${a * p} = ${b}$.`, r`Donc $f(x) = ${a}x + ${b}$. On contrôle : $f(${q}) = ${a * q} + ${b} = ${a * q + b}$.`],
retenir: r`On calcule $a$ d'abord, $b$ ensuite, et on contrôle avec la valeur qui n'a pas servi à trouver $b$.` }; },
() => { const p = rnd(6, 9), q = p - rnd(2, 4), k = rnd(6, 20), ab = (p - q) * k; return {
titre: 'Ordonner une rédaction : comparer deux tarifs', redaction: true, sujet: r`Tarif A : $${p}$ € la séance. Tarif B : $${ab}$ € d'abonnement, puis $${q}$ € la séance. On cherche à partir de combien de séances le tarif B est le moins cher.`,
etapes: [r`On note $x$ le nombre de séances.`, r`Pour ce nombre de séances, on paie $${p}x$ avec A et $${q}x + ${ab}$ avec B.`, r`On compare ces deux prix : B est moins cher quand $${q}x + ${ab} < ${p}x$.`, r`On soustrait $${q}x$ aux deux membres de l'inéquation : $${ab} < ${p - q}x$.`, r`On divise par $${p - q}$ : $x > ${k}$.`, r`Le nombre de séances est entier : le tarif B est le moins cher à partir de $${k + 1}$ séances.`],
retenir: r`Une inéquation donne « $x > ${k}$ » ; la question porte sur un nombre entier. Il faut conclure par une phrase.` }; }
];
const cellule = (s) => String.fromCharCode(96) + s + String.fromCharCode(96);
const tableurValeur = (tier) => {
const x0 = rnd(-3, 6), pas = rnd(1, 3), a = rnd(2, 6), b = rnd(1, 9), L = tier === 1 ? 2 : rnd(4, 6), [fo, f, te] = pick([
[(l) => `=${a}*A${l}+${b}`, (x) => a * x + b, (x) => r`${a} \times ${par(x)} + ${b}`], [(l) => `=${a}*(A${l}-${b})`, (x) => a * (x - b), (x) => r`${a} \times (${x} - ${b})`],
[(l) => `=A${l}*A${l}+${b}`, (x) => x * x + b, (x) => r`${par(x)} \times ${par(x)} + ${b}`], [(l) => `=A${l}*(A${l}+${a})`, (x) => x * (x + a), (x) => r`${par(x)} \times (${x} + ${a})`]
]);
const X = (l) => x0 + (l - 2) * pas, x = X(L), v = f(x), lignes = tier === 1 ? [2] : [2, 3, 4, 5, 6];
return exo({
title: tier === 1 ? 'Tableur : prévoir la valeur affichée' : 'Tableur : étirer une formule vers le bas', skill: 'Lire une formule de tableur',
statement: `Voici une feuille de calcul. La cellule B2 contient la formule ${cellule(fo(2))}.${tier === 1 ? '' : ' On l\'étire vers le bas jusqu\'à la cellule B6.'}\n\n| | A | B |\n|:---:|:---:|:---:|\n| **1** | $x$ | $f(x)$ |\n${lignes.map((l) => `| **${l}** | $${X(l)}$ | |`).join('\n')}\n\n**Quel nombre s'affiche dans la cellule B${L} ?**`, answer: String(v), placeholder: 'Un nombre',
hint1: tier === 1 ? 'A2 désigne le contenu de la cellule située colonne A, ligne 2.' : `Quelle formule la cellule B${L} contient-elle après l'étirement ?`, hint2: tier === 1 ? 'L\'étoile est le signe de la multiplication. Les priorités sont les mêmes qu\'en calcul à la main.' : `Quand on étire vers le bas, le numéro de ligne augmente : A2 devient A${L}.`,
solution: `${tier === 1 ? `La cellule A2 contient $${x}$.` : `Dans B${L}, la formule devient ${cellule(fo(L))}, et la cellule A${L} contient $${x}$.`}\n\nLe tableur calcule $${te(x)} = ${v}$.`
});
};
const accroissement = (tier) => {
const a = rnd(-6, 7, [0, 1, -1]), b = rnd(-9, 9, [0]), h = rnd(3, 12), x = rnd(-3, 6), y = a * x + b;
return tier === 1 ? exo({
title: 'Accroissement d\'une fonction affine', skill: 'Interpréter le coefficient directeur', statement: r`Soit $f(x) = ${aff(a, b)}$. Le nombre $x$ augmente de $${h}$.

**De combien ${a > 0 ? 'augmente' : 'diminue'} $f(x)$ ?** *(nombre positif)*`, answer: String(Math.abs(a) * h), placeholder: 'Un entier',
hint1: r`Que se passe-t-il pour $f(x)$ quand $x$ augmente de $1$ ?`, hint2: r`Quand $x$ augmente de $1$, $f(x)$ ${a > 0 ? 'augmente' : 'diminue'} de $${Math.abs(a)}$.`,
solution: r`Le coefficient de $x$ est $${a}$ : quand $x$ augmente de $1$, $f(x)$ ${a > 0 ? 'augmente' : 'diminue'} de $${Math.abs(a)}$. Quand $x$ augmente de $${h}$, la variation est $${h}$ fois plus grande : $${h} \times ${Math.abs(a)} = ${Math.abs(a) * h}$.

Le nombre $${b}$ ne joue aucun rôle : il déplace la droite sans changer sa pente.`
}) : exo({
title: 'Calculer une image sans connaître la formule', skill: 'Utiliser la proportionnalité des accroissements', statement: r`$f$ est une fonction affine de coefficient directeur $${a}$, et $f(${x}) = ${y}$.

**Combien vaut $f(${x + h})$ ?**`, answer: String(y + a * h), placeholder: 'Un entier relatif',
hint1: r`De combien $x$ augmente-t-il quand on passe de $${x}$ à $${x + h}$ ?`, hint2: r`Chaque fois que $x$ augmente de $1$, $f(x)$ varie de $${a}$.`,
solution: r`De $${x}$ à $${x + h}$, $x$ augmente de $${h}$. $f(x)$ varie donc de $${h} \times ${par(a)} = ${a * h}$.

$f(${x + h}) = ${y} ${pm(a * h)} = ${y + a * h}$.

**Contrôle.** La formule est $f(x) = ${aff(a, b)}$ : on retrouve $f(${x + h}) = ${y + a * h}$.`
});
};
const escalier = (tier) => {
const p = [0]; let s = pick([1.5, 2, 2.5]); for (let i = 1; i <= 5; i++) { p.push(s); s = net(s + pick([1, 1.5, 2])); }
const Y = (y) => 168 - y * 140 / p[5], X = (x) => 44 + x * 54, inv = tier > 1, k = rnd(1, 5), mn = pick([10, 20, 30, 40, 50]), entier = !inv && rnd(0, 2) === 0, bud = inv ? net(p[k] + (k < 5 ? pick([0, 0.5]) : 0)) : 0;
const f = (x) => nb(x).replace('{,}', ',');
const fig = svg(345, 208, `Prix d’un parking en fonction de la durée, en marches d’escalier. ${[1, 2, 3, 4, 5].map((i) => `De plus de ${i - 1} h à ${i} h compris : ${f(p[i])} euros`).join('. ')}.`,
[1, 2, 3, 4, 5].map((i) => ln(44, Y(p[i]), X(i), Y(p[i]), C.m, 0.6, '3 4') + tx(39, Y(p[i]) + 4, f(p[i]), C.t, 'end', 12) + ln(X(i), 168, X(i), 173) + tx(X(i), 187, i, C.t, 'middle', 12) + ln(X(i - 1), Y(p[i]), X(i), Y(p[i]), C.b, 3) + `<circle cx="${X(i)}" cy="${f1(Y(p[i]))}" r="4" fill="${C.b}"/><circle cx="${X(i - 1)}" cy="${f1(Y(p[i]))}" r="3.6" fill="var(--bg-card, #ffffff)" stroke="${C.b}" stroke-width="1.6"/>`).join('') + ln(44, 168, 334, 168) + ln(44, 168, 44, 14) + tx(334, 203, 'durée (h)', C.t, 'end', 12) + tx(49, 14, 'prix (€)', C.t, 'start', 12));
return exo({
title: inv ? 'Graphique en escalier : durée maximale' : 'Graphique en escalier : lire un prix', skill: 'Lire une fonction représentée par des segments horizontaux',
statement: `Le graphique donne le prix d'un parking en fonction de la durée. Un point plein appartient à la courbe, un point vide n'y appartient pas.${fig}${inv ? r`**Avec $${nb(bud)}$ €, pendant combien d'heures peut-on se garer, au maximum ?**` : r`**Combien paie-t-on pour ${entier ? `$${k}$ h` : `$${k - 1 ? `${k - 1}$ h $${mn}` : mn}$ min`} ?** *(en euros)*`}`,
answer: inv ? String(k) : rep(p[k]), placeholder: inv ? 'Nombre d\'heures' : 'En euros', hint1: inv ? 'Repérez le budget sur l\'axe vertical.' : 'Repérez la durée sur l\'axe horizontal, puis montez jusqu\'au segment.', hint2: inv ? 'Cherchez la marche la plus haute dont le prix ne dépasse pas le budget, puis regardez où elle s\'arrête.' : 'Pour une durée entière, regardez le point plein : il donne le prix.',
solution: inv ? r`La marche la plus haute qui ne dépasse pas $${nb(bud)}$ € est celle à $${nb(p[k])}$ €. Elle s'arrête à $${k}$ h, et son point de droite est plein : $${k}$ h est compris.

On peut se garer $${k}$ h au maximum.${k < 5 ? r` Au-delà, le prix passe à $${nb(p[k + 1])}$ €.` : ''}` : r`Cette durée est comprise entre $${k - 1}$ h (exclu) et $${k}$ h (inclus). Le segment correspondant est à la hauteur $${nb(p[k])}$ : on paie $${nb(p[k])}$ €.

**Attention.** Le prix n'est pas proportionnel à la durée : il ne change qu'aux heures pleines.`
});
};
const courbes = () => {
let a, b, c, d, x; do { a = pick([1, 2, 3, -1]); c = pick([-2, -1, 1, 0]); x = rnd(1, 4); b = rnd(-4, 5); d = a * x + b - c * x; } while (a === c || [0, 6].some((t) => [a * t + b, c * t + d].some((y) => y < -5 || y > 11)));
const y = a * x + b, X = (u) => 36 + u * 44, Y = (v) => 196 - (v + 5) * 11.5, f = (u) => a * u + b, g = (u) => c * u + d, m = (n) => String(n).replace('-', '−');
const fig = svg(330, 216, `Repère avec deux droites. La courbe de f passe par les points (0 ; ${b}) et (6 ; ${f(6)}). La courbe de g passe par les points (0 ; ${d}) et (6 ; ${g(6)}).`,
Array.from({ length: 7 }, (_, i) => ln(X(i), Y(-5), X(i), Y(11), C.m, 0.45) + (i ? tx(X(i), Y(0) + 15, i, C.t, 'middle', 11) : '')).join('') + Array.from({ length: 17 }, (_, i) => i - 5).map((v) => ln(X(0), Y(v), X(6), Y(v), C.m, 0.45) + (v % 2 ? '' : tx(X(0) - 7, Y(v) + 4, m(v), C.t, 'end', 11))).join('') + ln(X(0), Y(0), X(6) + 8, Y(0)) + ln(X(0), Y(-5), X(0), Y(11) - 6)
+ ln(X(0), Y(b), X(6), Y(f(6)), C.b, 2.6) + ln(X(0), Y(d), X(6), Y(g(6)), C.r, 2.6) + tx(X(6) + 9, Y(f(6)) + 4, '<tspan font-style="italic">f</tspan>', C.b, 'start', 16) + tx(X(6) + 9, Y(g(6)) + 4, '<tspan font-style="italic">g</tspan>', C.r, 'start', 16));
const u = rnd(0, 6), w = rnd(0, 6, [x]), P = [
[`$f(${u}) = ${f(u)}$`, r`On lit l'ordonnée du point d'abscisse $${u}$ sur la droite de $f$.`, true], [`$f(${u}) = ${g(u)}$`, r`$f(${u}) = ${f(u)}$. Le nombre $${g(u)}$ se lit sur l'autre droite.`, f(u) === g(u)],
[r`L'équation $f(x) = g(x)$ a pour solution $${x}$.`, r`Les droites se coupent au point $(${x} ; ${y})$ : la solution est l'abscisse, $${x}$.`, true], [r`L'équation $f(x) = g(x)$ a pour solution $${y}$.`, r`Les droites se coupent au point $(${x} ; ${y})$ : la solution est l'abscisse $${x}$, et non l'ordonnée.`, x === y],
[r`$f(${w}) < g(${w})$`, r`Pour $x = ${w}$, on lit $f(${w}) = ${f(w)}$ et $g(${w}) = ${g(w)}$.`, f(w) < g(w)], [r`Le coefficient directeur de la droite de $g$ est $${c}$.`, r`Quand $x$ augmente de $1$, $g(x)$ varie de $${c}$.`, true],
[r`Le coefficient directeur de la droite de $f$ est $${b}$.`, r`$${b}$ est l'ordonnée à l'origine. Le coefficient directeur est $${a}$.`, a === b], [r`La fonction $f$ est linéaire.`, b ? r`Sa droite ne passe pas par l'origine : $f(0) = ${b}$.` : r`Sa droite passe par l'origine.`, b === 0]
].map(([t, p, v]) => ({ t, p, v }));
let ch; do { ch = G.shuffle(P.slice()).slice(0, 4); } while (!ch.some((q) => q.v) || new Set(ch.map((q) => q.t)).size < 4);
return G._multiQuestion({
titre: 'Deux droites : juger des lectures graphiques', competence: 'Lire images, solutions et coefficients sur un graphique', sujet: `Voici les courbes de deux fonctions affines $f$ et $g$.${fig}`, propositions: ch,
indice: 'Une image se lit sur l\'axe vertical, une solution d\'équation sur l\'axe horizontal.', indice2: r`Les deux droites se coupent au point $(${x} ; ${y})$.`
});
};
const tarifs = () => { let p, q, ab, F, s1, s2; do { p = rnd(6, 12); q = p - rnd(2, 5); s1 = rnd(4, 12); ab = (p - q) * s1; s2 = rnd(s1 + 4, 40); F = ab + q * s2; } while (F > 260 || q < 2); return { p, q, ab, F, s1, s2 }; };
const texteTarifs = ({ p, q, ab, F }) => r`Une piscine propose trois tarifs :

- tarif A : $${p}$ € par entrée ;
- tarif B : un abonnement de $${ab}$ €, puis $${q}$ € par entrée ;
- tarif C : un forfait de $${F}$ €, entrées illimitées.`;
const troisTarifs = () => {
const t = tarifs(), n = pick([rnd(2, t.s1 - 1), rnd(t.s1 + 1, t.s2 - 1), rnd(t.s2 + 1, t.s2 + 15)]), v = [t.p * n, t.ab + t.q * n, t.F], m = Math.min(...v);
return exo({
title: 'Trois tarifs : payer le moins possible', skill: 'Modéliser et comparer trois fonctions', statement: `${texteTarifs(t)}\n\n**Combien paie-t-on, au minimum, pour $${n}$ entrées ?** *(en euros)*`, answer: String(m), placeholder: 'En euros',
hint1: r`Calculez le prix de $${n}$ entrées avec chacun des trois tarifs.`, hint2: r`Avec le tarif B, on paie $${t.q} \times ${n} + ${t.ab}$.`,
solution: r`Tarif A : $${t.p} \times ${n} = ${v[0]}$ €. Tarif B : $${t.ab} + ${t.q} \times ${n} = ${v[1]}$ €. Tarif C : $${t.F}$ €.

Le moins cher est le tarif ${'ABC'[v.indexOf(m)]} : on paie $${m}$ €.`
});
};
const tarifsPlage = () => {
const t = tarifs(), n = t.s2 - t.s1 - 1;
return exo({
title: 'Trois tarifs : quand choisir l\'abonnement ?', skill: 'Résoudre deux inéquations et interpréter', statement: `${texteTarifs(t)}\n\n**Pour combien de nombres d'entrées différents le tarif B est-il strictement le moins cher des trois ?**`, answer: String(n), placeholder: 'Un entier',
hint1: r`Notez $x$ le nombre d'entrées et écrivez les trois prix.`, hint2: r`B doit être moins cher que A : $${t.q}x + ${t.ab} < ${t.p}x$. Il doit aussi être moins cher que C.`,
solution: r`Pour $x$ entrées, A coûte $${t.p}x$, B coûte $${t.q}x + ${t.ab}$ et C coûte $${t.F}$.

B est moins cher que A quand $${t.ab} < ${t.p - t.q}x$, donc $x > ${t.s1}$. B est moins cher que C quand $${t.q}x < ${t.F - t.ab}$, donc $x < ${t.s2}$.

$x$ est un entier strictement compris entre $${t.s1}$ et $${t.s2}$ : de $${t.s1 + 1}$ à $${t.s2 - 1}$, il y a $${n}$ valeurs.`
});
};
const intrus = () => {
const a = rnd(-4, 6, [0, 1, -1]), b = rnd(-6, 9), xs = [rnd(-4, -1)]; while (xs.length < 5) xs.push(xs[xs.length - 1] + rnd(1, 3));
const k = rnd(0, 4), ys = xs.map((x) => a * x + b), faux = ys[k] + pick([-1, 1, 2, -2]) * (Math.abs(a) > 1 ? 1 : 2), aff2 = ys.map((y, i) => (i === k ? faux : y)); if (aff2.filter((y) => y === faux).length > 1) return intrus();
return exo({
title: 'Trouver la valeur fausse d\'un tableau', skill: 'Reconnaître une fonction affine dans un tableau', statement: r`$f$ est une fonction affine. Un élève a complété son tableau de valeurs, avec **une seule erreur** dans la ligne du bas.

| $x$ | ${xs.map((x) => `$${x}$`).join(' | ')} |
|:---:|${':---:|'.repeat(5)}
| $f(x)$ | ${aff2.map((y) => `$${y}$`).join(' | ')} |

**Quelle est la valeur fausse ?**`, answer: String(faux), placeholder: 'Un nombre de la ligne du bas',
hint1: r`Pour une fonction affine, l'accroissement de $f(x)$ est proportionnel à celui de $x$. Attention, les valeurs de $x$ ne sont pas régulières.`, hint2: r`Calculez, d'une colonne à la suivante, le quotient de l'accroissement de $f(x)$ par celui de $x$. Le même quotient doit revenir.`,
solution: r`Le coefficient directeur vaut $${a}$ : c'est le quotient obtenu avec toutes les colonnes qui ne contiennent pas l'erreur. On trouve ensuite $f(x) = ${aff(a, b)}$.

Pour $x = ${xs[k]}$, on devrait lire $${a} \times ${par(xs[k])} ${b ? pm(b) : ''} = ${ys[k]}$, et non $${faux}$. La valeur fausse est $${faux}$.`
});
};
const vidange = () => {
const a = pick([4, 5, 6, 8, 12, 15]), t1 = rnd(3, 10), t2 = t1 + rnd(3, 12), T = t2 + rnd(5, 30), V = (t) => a * (T - t);
return exo({
title: 'Prévoir quand une cuve sera vide', skill: 'Déterminer une fonction affine et l\'utiliser', statement: r`Une cuve se vide régulièrement. Au bout de $${t1}$ minutes, il reste $${V(t1)}$ L. Au bout de $${t2}$ minutes, il reste $${V(t2)}$ L.

**Au bout de combien de minutes, depuis le début, la cuve sera-t-elle vide ?**`, answer: String(T), placeholder: 'En minutes',
hint1: 'Combien de litres s\'écoulent en une minute ?', hint2: r`Entre les deux mesures, $${t2 - t1}$ minutes passent et $${V(t1) - V(t2)}$ L s'écoulent.`,
solution: r`En $${t2} - ${t1} = ${t2 - t1}$ min, il s'écoule $${V(t1)} - ${V(t2)} = ${V(t1) - V(t2)}$ L, soit $${a}$ L par minute.

Au bout de $${t2}$ min, il reste $${V(t2)}$ L : il faut encore $${V(t2)} \div ${a} = ${V(t2) / a}$ min. La cuve est vide au bout de $${t2} + ${V(t2) / a} = ${T}$ minutes.

**Avec une fonction.** Le volume restant est $V(t) = ${V(0)} - ${a}t$, et $V(${T}) = 0$.`
});
};
const rectangleAire = () => {
let a, b; do { a = rnd(3, 14); b = rnd(5, 20); } while (a >= b); const S = a + b;
return exo({
title: 'Retrouver un rectangle par sa fonction aire', skill: 'Modéliser une aire et chercher un antécédent', statement: r`Avec une corde de $${2 * S}$ m, on délimite un rectangle. On note $x$ sa largeur, en mètres, et $\mathcal{A}(x)$ son aire. On veut une aire de $${a * b}$ m².

**Quelle est la longueur (le plus grand côté) de ce rectangle, en mètres ?**`, answer: String(b), placeholder: 'En mètres',
hint1: r`La largeur et la longueur ont pour somme $${S}$. Exprimez la longueur avec $x$.`, hint2: r`On cherche $x$ tel que $x(${S} - x) = ${a * b}$ : dressez un tableau de valeurs.`,
solution: r`Le demi-périmètre est $${S}$ m : la longueur est $${S} - x$ et $\mathcal{A}(x) = x(${S} - x)$.

On cherche les antécédents de $${a * b}$ : deux nombres de somme $${S}$ et de produit $${a * b}$. Un tableau de valeurs donne $${a}$ et $${b}$, car $${a} \times ${b} = ${a * b}$ et $${a} + ${b} = ${S}$.

La largeur est $${a}$ m et la longueur $${b}$ m.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-06'(tier) {
return tire(tier, {
1: [tableurValeur, accroissement, escalier], 2: [tableurValeur, accroissement, escalier, () => prevoir(ELEVE_06)],
3: [courbes, troisTarifs, intrus, () => analyser(ELEVE_06), () => juger(AFFIRM_06, 3), () => ordonner(pick(PREUVES_06)())], 4: [tarifsPlage, vidange, rectangleAire, () => juger(AFFIRM_06, 4), () => ordonner(pick(PREUVES_06)())]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-06"] = "af9d8d";
