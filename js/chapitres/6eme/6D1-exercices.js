// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6Ftable(headers, rows) {
const line = cells => `| ${cells.join(' | ')} |`;
const sep = `|${headers.map(() => ':---:').join('|')}|`;
return `\n\n${line(headers)}\n${sep}\n${rows.map(line).join('\n')}\n\n`;
},
_6Fbars(cats, vals, step, yLabel) {
const W = 360, H = 230, x0 = 46, y0 = 190, top = 24;
const maxV = Math.max(...vals);
const nSteps = Math.ceil(maxV / step) + 1;
const yMax = nSteps * step;
const py = v => y0 - (v / yMax) * (y0 - top);
const bw = Math.min(46, (W - x0 - 20) / cats.length - 14);
const gap = (W - x0 - 10) / cats.length;
let inner = '';
for (let i = 0; i <= nSteps; i++) {
const v = i * step;
inner += `<line x1="${x0}" y1="${py(v)}" x2="${W - 8}" y2="${py(v)}" stroke="var(--border-color, #cbd5e1)" stroke-width="${i === 0 ? 1.6 : 0.8}"/>`;
inner += this._6svgText(x0 - 6, py(v) + 4, String(v), { size: 10, anchor: 'end', weight: '500' });
}
cats.forEach((c, i) => {
const cx = x0 + gap * i + gap / 2;
inner += `<rect x="${cx - bw / 2}" y="${py(vals[i])}" width="${bw}" height="${y0 - py(vals[i])}" fill="#f59e0b" fill-opacity="0.75" stroke="#b45309" stroke-width="1.2"/>`;
inner += this._6svgText(cx, y0 + 16, c, { size: 10, weight: '600' });
});
inner += `<line x1="${x0}" y1="${top - 8}" x2="${x0}" y2="${y0}" stroke="var(--text-main, #334155)" stroke-width="1.6"/>`;
inner += this._6svgText(x0 - 4, top - 12, yLabel, { size: 10, anchor: 'start', weight: '700' });
return this._6svg(W, H, inner, 380).replace('<svg ', `<svg role="img" aria-label="Diagramme en barres, ${yLabel}. Axe vertical gradué de ${step} en ${step} à partir de 0. ${cats.map((c, i) => `${c} : ${vals[i]}`).join(' ; ')}." `);
},
_6D1contexts: [
{ theme: "le sport préféré d'élèves interrogés lors d'une enquête", q: "élèves ont choisi", unit: 'élèves', col: 'Sport', cats: ['Football', 'Basket', 'Natation', 'Tennis', 'Judo', 'Danse', 'Escalade'] },
{ theme: "le nombre de livres empruntés au CDI chaque jour", q: "livres ont été empruntés le", unit: 'livres', col: 'Jour', cats: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'] },
{ theme: "le moyen de transport utilisé pour venir au collège", q: "élèves viennent", unit: 'élèves', col: 'Transport', cats: ['À pied', 'Vélo', 'Bus', 'Voiture', 'Trottinette', 'Train'] },
{ theme: "l'animal de compagnie d'élèves interrogés lors d'une enquête", q: "élèves ont comme animal", unit: 'élèves', col: 'Animal', cats: ['Chat', 'Chien', 'Lapin', 'Poisson', 'Hamster', 'Oiseau'] },
{ theme: "le nombre de crêpes vendues à la kermesse selon le parfum", q: "crêpes vendues au parfum", unit: 'crêpes', col: 'Parfum', cats: ['Sucre', 'Chocolat', 'Confiture', 'Caramel', 'Miel', 'Citron'] },
{ theme: "la couleur préférée des élèves interrogés", q: "élèves préfèrent", unit: 'élèves', col: 'Couleur', cats: ['Bleu', 'Rouge', 'Vert', 'Jaune', 'Violet', 'Noir'] },
{ theme: "le nombre de déchets ramassés sur une plage, selon leur type", q: "déchets ramassés", unit: 'déchets', col: 'Déchet', cats: ['Plastique', 'Verre', 'Métal', 'Papier', 'Mégots', 'Tissu'] },
{ theme: "le nombre d'oiseaux observés dans un parc, selon leur espèce", q: "oiseaux observés", unit: 'oiseaux', col: 'Espèce', cats: ['Moineau', 'Mésange', 'Merle', 'Pigeon', 'Rouge-gorge', 'Hirondelle'] },
{ theme: "le nombre d'insectes pollinisateurs comptés dans un jardin, selon leur espèce", q: "insectes comptés", unit: 'insectes', col: 'Insecte', cats: ['Abeille', 'Bourdon', 'Papillon', 'Syrphe', 'Guêpe'] },
{ theme: "le nombre d'orages recensés dans une région, selon le mois", q: "orages recensés", unit: 'orages', col: 'Mois', cats: ['Mai', 'Juin', 'Juillet', 'Août', 'Septembre'] }
],
_6D1pick(nCats, minV, maxV, distinct = false) {
const ctx = this.randChoice(this._6D1contexts);
const idxs = this.shuffle(ctx.cats.map((_, i) => i)).slice(0, nCats).sort((a, b) => a - b);
const cats = idxs.map(i => ctx.cats[i]);
let vals;
do {
vals = cats.map(() => this.randInt(minV, maxV));
} while (distinct && new Set(vals).size !== vals.length);
return { ctx, cats, vals };
},
_6D1students() {
const names = this.shuffle(['Inès', 'Louis', 'Jade', 'Hugo', 'Lina', 'Noah', 'Chloé', 'Adam', 'Emma', 'Sacha', 'Maël', 'Rose', 'Yanis', 'Léa', 'Tom', 'Nina']);
const acts = ['Natation', 'Football', 'Musique', 'Théâtre', 'Judo'];
const n = this.randInt(8, 10);
const list = [];
for (let i = 0; i < n; i++) {
list.push({ name: names[i], age: this.randInt(10, 12), h: this.randInt(132, 158), act: this.randChoice(acts) });
}
return list;
},
_6D1studentTable(list) {
return this._6Ftable(['Prénom', 'Âge (ans)', 'Taille (cm)', 'Activité'], list.map(s => [s.name, String(s.age), String(s.h), s.act]));
},
generate6D1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const base = (title, extra) => Object.assign({ chapterId: '6D1', tier: t, title: t === 4 ? `Défi : ${title}` : title, skill: 'Représenter' }, extra);
if (t === 1) {
const sub = this.randChoice(['lire', 'max', 'total']);
const { ctx, cats, vals } = this._6D1pick(this.randInt(4, 5), 2, 28, sub === 'max');
const table = this._6Ftable([ctx.col, ...cats], [['Effectif', ...vals.map(String)]]);
const intro = `Le tableau ci-dessous présente ${ctx.theme}.${table}`;
if (sub === 'lire') {
const i = this.randInt(0, cats.length - 1);
return base("Lire une donnée dans un tableau", {
statement: `${intro}**Quel est l'effectif de la catégorie « ${cats[i]} » ?**`,
type: 'exact', answer: String(vals[i]), placeholder: 'Ex : 12',
hint1: `Repère la colonne « ${cats[i]} » puis lis le nombre de la ligne « Effectif ».`,
hint2: "L'effectif d'une catégorie est le nombre de fois où elle apparaît.",
solution: `On repère la colonne « ${cats[i]} » dans la première ligne, puis on descend jusqu'à la ligne « Effectif » : on y lit $${vals[i]}$.\nL'effectif de la catégorie « ${cats[i]} » est **$${vals[i]}$**.`,
_v: { k: '6D1.lire', vals, i }
});
}
if (sub === 'max') {
const iMax = vals.indexOf(Math.max(...vals));
const q = base("Catégorie la plus fréquente", {
statement: `${intro}**Quelle catégorie a le plus grand effectif ?**`,
hint1: "Compare tous les effectifs de la deuxième ligne.",
hint2: "Cherche le plus grand nombre du tableau, puis remonte à sa catégorie.",
solution: `Le plus grand effectif est $${vals[iMax]}$ : il correspond à « ${cats[iMax]} ».`,
_v: { k: '6D1.max', vals, cats }
});
return this._6mcq(q, cats[iMax], this.shuffle(cats.filter((_, i) => i !== iMax)));
}
const tot = vals.reduce((a, b) => a + b, 0);
return base("Calculer l'effectif total", {
statement: `${intro}**Quel est l'effectif total ?**`,
type: 'exact', answer: String(tot), placeholder: 'Ex : 60',
hint1: "L'effectif total est la somme de tous les effectifs.",
hint2: "Additionne les nombres de la ligne « Effectif » en les regroupant astucieusement.",
solution: `L'effectif total est la somme des effectifs de toutes les catégories :\n$$${vals.join(' + ')} = ${tot}$$\nL'effectif total est **$${tot}$**.`,
_v: { k: '6D1.total', vals }
});
}
if (t === 2) {
const sub = this.randChoice(['bar', 'diff', 'complete']);
if (sub === 'bar') {
const step = this.randChoice([2, 5, 10]);
const { ctx, cats, vals: raw } = this._6D1pick(this.randInt(4, 5), 1, 9);
const vals = raw.map(v => v * step);
const i = this.randInt(0, cats.length - 1);
return base("Lire un diagramme en barres", {
statement: `Le diagramme en barres ci-dessous représente ${ctx.theme}.\n${this._6Fbars(cats, vals, step, ctx.unit)}\n**Quel est l'effectif de la catégorie « ${cats[i]} » ?**`,
type: 'exact', answer: String(vals[i]), placeholder: 'Ex : 20',
hint1: `Repère le haut de la barre « ${cats[i]} » et suis la ligne horizontale jusqu'à l'axe vertical.`,
hint2: "Dans un diagramme en barres, la hauteur d'une barre donne l'effectif de la catégorie ; lis d'abord de combien en combien l'axe vertical est gradué.",
solution: `**Étape 1.** L'axe vertical est gradué de $${step}$ en $${step}$.\n**Étape 2.** Le haut de la barre « ${cats[i]} » est au niveau de la graduation $${vals[i]}$.\nL'effectif de la catégorie « ${cats[i]} » est **$${vals[i]}$**.`,
_v: { k: '6D1.bar', vals, i }
});
}
if (sub === 'diff') {
const { ctx, cats, vals } = this._6D1pick(this.randInt(4, 5), 3, 45, true);
const idx = this.shuffle(cats.map((_, i) => i)).slice(0, 2).sort((a, b) => vals[b] - vals[a]);
const [a, b] = idx;
const table = this._6Ftable([ctx.col, ...cats], [['Effectif', ...vals.map(String)]]);
return base("Comparer deux effectifs", {
statement: `Le tableau ci-dessous présente ${ctx.theme}.${table}**Combien ${this._6D1de(ctx.unit)} de plus compte la catégorie « ${cats[a]} » par rapport à la catégorie « ${cats[b]} » ?**`,
type: 'exact', answer: String(vals[a] - vals[b]), placeholder: 'Ex : 7',
hint1: "« Combien de plus » : on calcule une différence.",
hint2: "Pour savoir de combien un nombre dépasse un autre, on soustrait le plus petit du plus grand.",
solution: `$$${vals[a]} - ${vals[b]} = ${vals[a] - vals[b]}$$\nLa catégorie « ${cats[a]} » compte $${vals[a] - vals[b]}$ ${vals[a] - vals[b] > 1 ? ctx.unit : ctx.unit.replace(/[sx]$/, '')} de plus.`,
_v: { k: '6D1.diff', vals, a, b }
});
}
const { ctx, cats, vals } = this._6D1pick(this.randInt(4, 5), 3, 30);
const i = this.randInt(0, cats.length - 1);
const tot = vals.reduce((x, y) => x + y, 0);
const shown = vals.map((v, j) => (j === i ? '?' : String(v)));
const table = this._6Ftable([ctx.col, ...cats, 'Total'], [['Effectif', ...shown, String(tot)]]);
const others = vals.filter((_, j) => j !== i);
const sumO = others.reduce((x, y) => x + y, 0);
return base("Compléter un tableau d'effectifs", {
statement: `Le tableau ci-dessous présente ${ctx.theme}, mais une case a été effacée.${table}**Quel nombre doit-on écrire à la place du « ? » ?**`,
type: 'exact', answer: String(vals[i]), placeholder: 'Ex : 9',
hint1: "La somme de tous les effectifs doit être égale au total.",
hint2: `Calcule la somme des effectifs connus, puis soustrais-la de $${tot}$.`,
solution: `Somme des effectifs connus : $${others.join(' + ')} = ${sumO}$.\n$$${tot} - ${sumO} = ${vals[i]}$$`,
_v: { k: '6D1.complete', shown: vals.map((v, j) => (j === i ? null : v)), tot }
});
}
if (t === 3) {
const sub = this.randChoice(['filter', 'double', 'barcompare']);
if (sub === 'filter') {
let list, crit, count;
do {
list = this._6D1students();
const kind = this.randChoice(['hGt', 'hLe', 'age', 'act']);
if (kind === 'hGt') { const s = this.randChoice([140, 142, 145, 148, 150]); crit = { kind, s, txt: `mesurent strictement plus de $${s}$ cm` }; }
else if (kind === 'hLe') { const s = this.randChoice([138, 140, 143, 145, 147]); crit = { kind, s, txt: `mesurent au plus $${s}$ cm` }; }
else if (kind === 'age') { const s = this.randInt(10, 12); crit = { kind, s, txt: `ont exactement $${s}$ ans` }; }
else { const s = this.randChoice(['Natation', 'Football', 'Musique', 'Théâtre', 'Judo']); crit = { kind, s, txt: `pratiquent l'activité « ${s} »` }; }
count = list.filter(st => crit.kind === 'hGt' ? st.h > crit.s : crit.kind === 'hLe' ? st.h <= crit.s : crit.kind === 'age' ? st.age === crit.s : st.act === crit.s).length;
} while (count === 0 || 2 * count === list.length);
const sel = list.filter(st => crit.kind === 'hGt' ? st.h > crit.s : crit.kind === 'hLe' ? st.h <= crit.s : crit.kind === 'age' ? st.age === crit.s : st.act === crit.s);
return base("Filtrer des données selon un critère", {
statement: `Voici des informations sur des élèves d'un club.${this._6D1studentTable(list)}**Combien d'élèves ${crit.txt} ?**`,
type: 'exact', answer: String(count), placeholder: 'Ex : 4',
hint1: "Parcours le tableau ligne par ligne et coche les élèves qui respectent le critère.",
hint2: crit.kind === 'hGt' ? `« Strictement plus de $${crit.s}$ » : $${crit.s}$ ne convient pas.` : crit.kind === 'hLe' ? `« Au plus $${crit.s}$ » : $${crit.s}$ convient.` : "Compte seulement les lignes qui correspondent exactement.",
solution: `Les élèves qui conviennent sont : ${sel.map(s => s.name).join(', ')}.\nIl y en a $${count}$.`,
_v: { k: '6D1.filter', list, crit: { kind: crit.kind, s: crit.s } }
});
}
if (sub === 'double') {
const cols = this.randChoice([['Cantine', 'Externe'], ['Anglais', 'Allemand', 'Espagnol'], ['Chorale', 'Échecs', 'Robotique'], ['Bus', 'Vélo', 'À pied']]);
const rows = ['Filles', 'Garçons'];
const grid = rows.map(() => cols.map(() => this.randInt(3, 18)));
const rT = grid.map(r => r.reduce((a, b) => a + b, 0));
const cT = cols.map((_, j) => grid[0][j] + grid[1][j]);
const all = rT[0] + rT[1];
const hr = this.randInt(0, 1), hc = this.randInt(0, cols.length - 1);
const askTotal = Math.random() < 0.3;
const tableRows = rows.map((rn, i) => [rn, ...grid[i].map((v, j) => (!askTotal && i === hr && j === hc ? '?' : String(v))), askTotal && i === hr ? '?' : String(rT[i])]);
tableRows.push(['Total', ...cT.map(String), String(all)]);
const ans = askTotal ? rT[hr] : grid[hr][hc];
const sol = askTotal
? `Le total de la ligne « ${rows[hr]} » est la somme de ses cases : $${grid[hr].join(' + ')} = ${ans}$.`
: `Dans la colonne « ${cols[hc]} », le total est $${cT[hc]}$ et l'autre case vaut $${grid[1 - hr][hc]}$ :\n$$${cT[hc]} - ${grid[1 - hr][hc]} = ${ans}$$`;
return base("Tableau à double entrée", {
statement: `Le tableau ci-dessous répartit des élèves d'un collège selon leur choix et leur genre.${this._6Ftable(['', ...cols, 'Total'], tableRows)}**Quel nombre doit remplacer le « ? » ?**`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 15',
hint1: "Dans un tableau à double entrée, chaque total est la somme des cases de sa ligne (ou de sa colonne).",
hint2: "Utilise la ligne ou la colonne où il ne manque qu'un seul nombre.",
solution: sol,
_v: { k: '6D1.double', grid: grid.map((r, i) => r.map((v, j) => (!askTotal && i === hr && j === hc ? null : v))), cT, rT: rT.map((v, i) => (askTotal && i === hr ? null : v)), hr, hc, askTotal }
});
}
const step = this.randChoice([2, 5, 10]);
const { ctx, cats, vals: raw } = this._6D1pick(this.randInt(4, 5), 1, 9);
const vals = raw.map(v => v * step);
const mode = this.randChoice(['sum2', 'total']);
let i = 0, j = 1;
if (mode === 'sum2') { [i, j] = this.shuffle(cats.map((_, k) => k)).slice(0, 2); }
const ans = mode === 'sum2' ? vals[i] + vals[j] : vals.reduce((a, b) => a + b, 0);
const question = mode === 'sum2'
? `Combien ${this._6D1de(ctx.unit)} au total pour les catégories « ${cats[i]} » et « ${cats[j]} » réunies ?`
: `Quel est l'effectif total représenté par ce diagramme ?`;
return base("Exploiter un diagramme en barres", {
statement: `Le diagramme en barres ci-dessous représente ${ctx.theme}.\n${this._6Fbars(cats, vals, step, ctx.unit)}\n**${question}**`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 40',
hint1: `Lis d'abord la hauteur de chaque barre utile (graduations de $${step}$ en $${step}$).`,
hint2: "Additionne ensuite les effectifs lus.",
solution: mode === 'sum2'
? `On lit $${vals[i]}$ et $${vals[j]}$ : $${vals[i]} + ${vals[j]} = ${ans}$.`
: `On lit $${vals.join('$, $')}$ puis on additionne : $${vals.join(' + ')} = ${ans}$.`,
_v: { k: '6D1.barcompare', vals, mode, i, j }
});
}
const sub = this.randChoice(['moyenne', 'pourcent', 'filter2', 'etendue']);
if (sub === 'moyenne') {
const k = this.randChoice([4, 5, 5, 8, 10]);
const ctx = this.randChoice([
{ txt: "Voici les notes (sur 20) obtenues par un élève ce trimestre", min: 6, max: 20, u: '' },
{ txt: "Voici les températures (en °C) relevées à midi pendant plusieurs jours", min: 8, max: 26, u: '' },
{ txt: "Voici le nombre de pages lues par Lina chaque soir", min: 5, max: 40, u: '' }
]);
const vals = [];
for (let i = 0; i < k; i++) vals.push(this.randInt(ctx.min, ctx.max));
const sum = vals.reduce((a, b) => a + b, 0);
const mean = this._6r(sum / k);
return base("Calculer une moyenne", {
statement: `${ctx.txt} :\n$$${vals.join(' \\; ; \\; ')}$$\nLa **moyenne** est la somme des valeurs, divisée par le nombre de valeurs.\n\n**Calculer la moyenne de cette série** (valeur exacte).`,
type: 'exact', answer: this._6ans(mean), placeholder: 'Ex : 12,5',
hint1: "Additionne toutes les valeurs (en les regroupant astucieusement), puis compte combien il y a de valeurs.",
hint2: "La moyenne d'une série est égale à la somme de toutes les valeurs divisée par le nombre de valeurs.",
solution: `**Étape 1.** Somme des valeurs : $${vals.join(' + ')} = ${sum}$.\n**Étape 2.** Il y a $${k}$ valeurs : $${sum} \\div ${k} = ${this._6tex(mean)}$.\nLa moyenne de la série est **$${this._6tex(mean)}$**.`,
_v: { k: '6D1.moyenne', vals }
});
}
if (sub === 'pourcent') {
const tot = this.randChoice([20, 25, 50]);
const { ctx, cats } = this._6D1pick(this.randInt(3, 4), 1, 2);
let vals;
do {
vals = cats.map(() => this.randInt(1, tot));
const s = vals.reduce((a, b) => a + b, 0);
vals = vals.map(v => Math.max(1, Math.round((v * tot) / s)));
const diff = tot - vals.reduce((a, b) => a + b, 0);
vals[0] += diff;
} while (vals.some(v => v < 1));
const i = this.randInt(0, cats.length - 1);
const pct = (vals[i] * 100) / tot;
return base("Effectif et pourcentage", {
statement: `Le tableau ci-dessous présente ${ctx.theme}.${this._6Ftable([ctx.col, ...cats, 'Total'], [['Effectif', ...vals.map(String), String(tot)]])}**Quel pourcentage de l'effectif total représente la catégorie « ${cats[i]} » ?** (réponse sans le symbole %)`,
type: 'exact', answer: this._6ans(pct), placeholder: 'Ex : 30',
hint1: 'Repère l\'effectif de la catégorie et l\'effectif total. Quelle fraction du total représente cette catégorie ?',
hint2: "Un pourcentage est une proportion écrite avec le dénominateur 100 : on multiplie le numérateur et le dénominateur par un même nombre pour obtenir 100 en bas.",
solution: `$$\\frac{${vals[i]}}{${tot}} = \\frac{${vals[i]} \\times ${100 / tot}}{${tot} \\times ${100 / tot}} = \\frac{${this._6tex(pct)}}{100}$$\nLa catégorie « ${cats[i]} » représente $${this._6tex(pct)}\\,\\%$ de l'effectif total.`,
_v: { k: '6D1.pourcent', vals, i, tot }
});
}
if (sub === 'etendue') {
const n = this.randInt(6, 9);
const vals = [];
for (let i = 0; i < n; i++) vals.push(this.randInt(118, 175));
const e = Math.max(...vals) - Math.min(...vals);
return base("Étendue d'une série", {
statement: `Voici les sauts en longueur (en cm) réalisés par des élèves de 6e :\n$$${vals.join(' \\; ; \\; ')}$$\n**Quelle est l'étendue de cette série, c'est-à-dire l'écart entre la plus grande et la plus petite valeur ?**`,
type: 'exact', answer: String(e), placeholder: 'Ex : 42',
hint1: "Repère la plus grande valeur et la plus petite valeur de la série.",
hint2: "Étendue = plus grande valeur − plus petite valeur.",
solution: `Plus grande valeur : $${Math.max(...vals)}$ ; plus petite : $${Math.min(...vals)}$.\n$$${Math.max(...vals)} - ${Math.min(...vals)} = ${e}$$`,
_v: { k: '6D1.etendue', vals }
});
}
let list, crit, sel;
do {
list = this._6D1students();
const s1 = this.randChoice([138, 140, 142, 145, 148]);
const s2 = this.randInt(10, 12);
crit = { s1, s2, mode: this.randChoice(['and', 'andNot']) };
sel = list.filter(st => st.h >= s1 && (crit.mode === 'and' ? st.age === s2 : st.age !== s2));
} while (sel.length === 0 || new Set([sel.length, list.filter(st => st.h >= crit.s1).length, list.filter(st => (st.age === crit.s2) === (crit.mode === 'and')).length]).size < 3);
const txt = crit.mode === 'and'
? `mesurent au moins $${crit.s1}$ cm **et** ont $${crit.s2}$ ans`
: `mesurent au moins $${crit.s1}$ cm **et** n'ont pas $${crit.s2}$ ans`;
return base("Filtrer avec deux critères", {
statement: `Voici des informations sur des élèves d'un club.${this._6D1studentTable(list)}**Combien d'élèves ${txt} ?**`,
type: 'exact', answer: String(sel.length), placeholder: 'Ex : 3',
hint1: "Applique d'abord le premier critère, puis garde seulement les élèves qui vérifient aussi le second.",
hint2: `« Au moins $${crit.s1}$ cm » signifie $${crit.s1}$ cm ou plus.`,
solution: `Élèves retenus : ${sel.map(s => s.name).join(', ')}.\nIl y en a $${sel.length}$.`,
_v: { k: '6D1.filter2', list, crit }
});
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6D1'];
const REG = G._6X_reg = G._6X_reg || {};
for (const id of IDS6) {
delete REG[id];
const orig = G['generate' + id];
if (typeof orig !== 'function') continue;
G['generate' + id] = function (tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const s = REG[id] && REG[id][t];
if (!s || !s.fams.length) return orig.call(this, t, mastery);
const r = Math.random() * (s.w + s.fams.length);
if (r >= s.w) {
const q = s.fams[Math.floor(r - s.w)].call(this, mastery);
if (q) return q;
}
for (let i = 0; i < 40; i++) {
const q = orig.call(this, t, mastery);
if (!q || !q._v || !s.drop.has(q._v.k)) return q;
}
return s.fams[Math.floor(Math.random() * s.fams.length)].call(this, mastery);
};
}
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenerators._6X_add) return;
const G = window.MathsGenerators;
const sumOf = a => a.reduce((s, x) => s + x, 0);
const fracTex = (G0, k, n) => {
const g = G0.gcd(k, n);
return g > 1 ? `\\frac{${k}}{${n}} = \\frac{${k / g}}{${n / g}}` : `\\frac{${k}}{${n}}`;
};
G._6X_origWeight('6D1', 1, 3);
G._6X_origWeight('6D1', 2, 3);
G._6X_origWeight('6D1', 3, 3);
G._6X_origWeight('6D1', 4, 4);
G._6X_add('6D1', 1, function () {
const step = this.randChoice([1, 2, 5]);
const { ctx, cats, vals: raw } = this._6D1pick(this.randInt(4, 5), 1, 9, true);
const vals = raw.map(v => v * step);
const mode = this.randChoice(['min', 'max']);
const target = mode === 'min' ? Math.min(...vals) : Math.max(...vals);
const i = vals.indexOf(target);
const q = this._6A_q('6D1', 1, 'Représenter', {
title: 'Lire un diagramme en barres : comparer les catégories',
statement: `Le diagramme en barres ci-dessous représente ${ctx.theme}.\n${this._6Fbars(cats, vals, step, ctx.unit)}\n**Quelle catégorie a le ${mode === 'min' ? 'plus petit' : 'plus grand'} effectif ?**`,
hint1: `Dans un diagramme en barres, la hauteur de chaque barre représente l'effectif de la catégorie.`,
hint2: `Plus l'effectif est ${mode === 'min' ? 'petit' : 'grand'}, plus la barre est ${mode === 'min' ? 'basse' : 'haute'} : compare les sommets des barres avec les graduations.`,
solution: `**Étape 1.** On lit la hauteur de chaque barre : ${cats.map((c, j) => `${c} : $${vals[j]}$`).join(' ; ')}.\n**Étape 2.** La barre la plus ${mode === 'min' ? 'basse' : 'haute'} est celle de « ${cats[i]} » (effectif $${target}$).\nLa catégorie qui a le ${mode === 'min' ? 'plus petit' : 'plus grand'} effectif est **${cats[i]}**.`,
_v: { k: '6D1.barext', vals, cats, mode }
});
return this._6mcq(q, cats[i], cats.filter((_, j) => j !== i));
});
G._6X_add('6D1', 2, function () {
const k = this.randChoice([2, 4, 5, 10]);
const { ctx, cats, vals: raw } = this._6D1pick(this.randInt(4, 5), 2, 16);
const half = k % 2 === 0 && Math.random() < 0.5;
const vals = raw.map(v => (half ? v * (k / 2) : v * k));
const i = this.randInt(0, cats.length - 1);
const h = this._6r(vals[i] / k);
const table = this._6Ftable([ctx.col, ...cats], [['Effectif', ...vals.map(String)]]);
return this._6A_q('6D1', 2, 'Représenter', {
title: 'Construire un diagramme en barres : hauteur d\'une barre',
statement: `Le tableau ci-dessous présente ${ctx.theme}.${table}On veut représenter ces données par un diagramme en barres. Sur l'axe vertical, **$1$ cm représente $${k}$ ${ctx.unit}**.\n**Quelle doit être la hauteur (en cm) de la barre « ${cats[i]} » ?**`,
type: 'exact', answer: this._6ans(h), placeholder: 'Ex : 3,5',
hint1: `Cherche combien de fois $${k}$ ${ctx.unit} « rentrent » dans l'effectif de la catégorie « ${cats[i]} ».`,
hint2: `Dans un diagramme en barres, la hauteur de chaque barre est proportionnelle à l'effectif : ici, hauteur (en cm) = effectif ÷ $${k}$.`,
solution: `**Étape 1.** Dans le tableau, l'effectif de « ${cats[i]} » est $${vals[i]}$.\n**Étape 2.** $1$ cm représente $${k}$ ${ctx.unit}, donc la hauteur est $${vals[i]} \\div ${k} = ${this._6tex(h)}$ cm.\nLa barre « ${cats[i]} » doit mesurer **$${this._6tex(h)}$ cm** de haut.`,
_v: { k: '6D1.hauteur', vals, i, kk: k }
});
});
const DIAG = {
barres: 'Un diagramme en barres',
circ: 'Un diagramme circulaire',
courbe: 'Une courbe (points reliés) en fonction du temps',
double: 'Un tableau à double entrée'
};
const DIAG_CTX = [
['barres', 'On a demandé à chaque élève de la classe son sport préféré. On veut **comparer facilement le nombre d\'élèves** qui ont choisi chaque sport.'],
['barres', 'On a compté les livres empruntés au CDI chaque jour de la semaine. On veut **comparer d\'un coup d\'œil les nombres de livres** empruntés selon le jour.'],
['barres', 'Un club a relevé le nombre d\'inscrits dans chacune de ses cinq activités. On veut **voir quelle activité a le plus d\'inscrits** et comparer les effectifs.'],
['circ', 'Une famille a noté la répartition de son budget mensuel (logement, nourriture, loisirs, transport). On veut **montrer quelle part du budget total** représente chaque poste.'],
['circ', 'Lina a noté comment elle répartit ses 24 heures (sommeil, collège, repas, loisirs). On veut **visualiser la part de la journée** occupée par chaque activité.'],
['circ', 'Lors d\'une élection de délégués, on veut **représenter la part des voix** obtenue par chaque candidat par rapport au total des votants.'],
['courbe', 'On a relevé la température extérieure toutes les heures pendant une journée. On veut **montrer comment la température évolue** au cours de la journée.'],
['courbe', 'On a mesuré la taille d\'une plante chaque semaine pendant deux mois. On veut **observer l\'évolution de sa taille** au fil du temps.'],
['courbe', 'On a noté la population d\'une ville tous les dix ans depuis 1950. On veut **montrer l\'évolution de la population** au cours du temps.'],
['double', 'On a interrogé des élèves sur leur moyen de transport et on veut **croiser deux informations** : le moyen de transport et la classe (6e ou 5e) de chaque élève.'],
['double', 'Au restaurant scolaire, on veut **présenter en même temps** le nombre de repas servis selon le jour de la semaine **et** selon le menu choisi (avec ou sans viande).'],
['barres', 'On a relevé le nombre de médailles obtenues par cinq pays lors d\'une compétition. On veut **comparer les nombres de médailles** des différents pays.'],
['barres', 'Chaque élève de 6e a indiqué son fruit préféré. On veut **comparer les effectifs** obtenus par chaque fruit.'],
['barres', 'Un cinéma a compté le nombre de spectateurs pour chacun de ses six films à l\'affiche. On veut **repérer facilement le film le plus vu** et comparer les fréquentations.'],
['circ', 'Un collège compte des élèves de 6e, 5e, 4e et 3e. On veut **montrer la part de chaque niveau** dans l\'effectif total du collège.'],
['circ', 'Une salade de fruits contient des pommes, des fraises, des bananes et des kiwis. On veut **représenter la part de chaque fruit** dans la masse totale de la salade.'],
['circ', 'Un sondage demande aux habitants d\'une ville leur mode de chauffage. On veut **visualiser la répartition de l\'ensemble des réponses** entre les différents modes.'],
['courbe', 'Une infirmière a relevé la température d\'un malade toutes les quatre heures pendant trois jours. On veut **suivre l\'évolution de sa température**.'],
['courbe', 'On a noté chaque mois la hauteur d\'eau dans un lac pendant une année. On veut **voir comment cette hauteur varie** au fil des mois.'],
['courbe', 'Un cycliste a relevé sa vitesse toutes les cinq minutes pendant sa sortie. On veut **montrer comment sa vitesse évolue** pendant le trajet.'],
['double', 'On a demandé à des élèves s\'ils pratiquent un instrument de musique, en notant aussi s\'il s\'agit de filles ou de garçons. On veut **présenter les effectifs selon ces deux critères** à la fois.'],
['double', 'Une boutique vend des tee-shirts de trois tailles et de quatre couleurs. On veut **présenter le nombre de tee-shirts vendus pour chaque taille et chaque couleur**.']
];
G._6X_add('6D1', 2, function () {
const [type, txt] = this.randChoice(DIAG_CTX);
const q = this._6A_q('6D1', 2, 'Représenter', {
title: 'Choisir une représentation adaptée',
statement: `${txt}\n**${this.randChoice(['Quelle représentation est la plus adaptée ?', 'Quel type de représentation faut-il choisir ?', 'Quelle représentation convient le mieux ?'])}**`,
hint1: 'Repère le mot-clé de la consigne : comparer des catégories ? montrer des parts d\'un tout ? suivre une évolution dans le temps ? croiser deux critères ?',
hint2: 'Diagramme en barres : comparer des effectifs. Diagramme circulaire : parts d\'un tout. Courbe : évolution au cours du temps. Tableau à double entrée : deux critères à la fois.',
solution: {
barres: 'On veut **comparer des effectifs** de différentes catégories : la hauteur des barres permet de les comparer d\'un coup d\'œil. On choisit **un diagramme en barres**.',
circ: 'On veut montrer **la part de chaque catégorie dans un tout** : chaque secteur du disque représente une part du total. On choisit **un diagramme circulaire**.',
courbe: 'On veut suivre **une évolution au cours du temps** : on place les mesures en fonction du temps et on relie les points. On choisit **une courbe**.',
double: 'Chaque donnée dépend de **deux critères** à la fois : un tableau avec un critère en ligne et l\'autre en colonne convient. On choisit **un tableau à double entrée**.'
}[type],
_v: { k: '6D1.choixdiag', type }
});
return this._6mcq(q, DIAG[type], Object.keys(DIAG).filter(t => t !== type).map(t => DIAG[t]));
});
G._6X_add('6D1', 3, function () {
const step = this.randChoice([2, 5, 10]);
const { ctx, cats, vals: raw } = this._6D1pick(this.randInt(4, 5), 2, 8);
const vals = raw.map(v => v * step);
const i = this.randInt(0, cats.length - 1);
const drawn = vals.slice();
drawn[i] = vals[i] + this.randChoice([-1, 1]) * step;
const table = this._6Ftable([ctx.col, ...cats], [['Effectif', ...vals.map(String)]]);
const q = this._6A_q('6D1', 3, 'Représenter', {
title: 'Vérifier un diagramme en barres',
statement: `Le tableau ci-dessous présente ${ctx.theme}.${table}Un élève a construit le diagramme en barres suivant, mais **une barre est fausse**.\n${this._6Fbars(cats, drawn, step, ctx.unit)}\n**Quelle barre est fausse ?**`,
hint1: 'Lis la hauteur de chaque barre et compare-la, une par une, avec l\'effectif du tableau.',
hint2: `Attention à la graduation de l'axe vertical : elle va de $${step}$ en $${step}$.`,
solution: `**Étape 1.** On lit les hauteurs : ${cats.map((c, j) => `${c} : $${drawn[j]}$`).join(' ; ')}.\n**Étape 2.** On compare avec le tableau : la barre « ${cats[i]} » monte à $${drawn[i]}$ alors que l'effectif est $${vals[i]}$.\nLa barre fausse est **${cats[i]}**.`,
_v: { k: '6D1.erreur', vals, drawn, cats }
});
return this._6mcq(q, cats[i], cats.filter((_, j) => j !== i));
});
G._6X_add('6D1', 4, function () {
const C = this.randChoice([
{ cols: ['Anglais', 'Allemand', 'Espagnol'], what: 'la langue vivante choisie' },
{ cols: ['Chorale', 'Échecs', 'Robotique'], what: 'le club choisi' },
{ cols: ['Bus', 'Vélo', 'À pied'], what: 'le moyen de transport' },
{ cols: ['Demi-pension', 'Externat', 'Internat'], what: 'le régime' }
]);
const rows = this.randChoice([['6e', '5e'], ['Filles', 'Garçons']]);
const grid = rows.map(() => C.cols.map(() => this.randInt(4, 25)));
const rT = grid.map(r => sumOf(r));
const cT = C.cols.map((_, j) => grid[0][j] + grid[1][j]);
const all = rT[0] + rT[1];
const hr = this.randInt(0, 1), hc = this.randInt(0, C.cols.length - 1);
const cells = rows.map((rn, i) => [rn, ...grid[i].map((v, j) => (i === hr && j === hc ? '?' : String(v))), String(rT[i])]);
cells.push(['Total', ...cT.map((v, j) => (j === hc ? '…' : String(v))), String(all)]);
const known = grid[hr].filter((_, j) => j !== hc);
const cell = grid[hr][hc];
return this._6A_q('6D1', 4, 'Raisonner', {
title: 'Tableau à double entrée : deux cases effacées',
statement: `Le tableau ci-dessous répartit des élèves d'un collège selon ${C.what}. Deux cases ont été effacées (« ? » et « … »).${this._6Ftable(['', ...C.cols, 'Total'], cells)}**Quel nombre doit-on écrire dans la case « … » (total de la colonne « ${C.cols[hc]} ») ?**`,
type: 'exact', answer: String(cT[hc]), placeholder: 'Ex : 30',
hint1: 'La colonne demandée contient deux nombres inconnus : commence par trouver le « ? » grâce à sa ligne, où il ne manque qu\'un nombre.',
hint2: 'Dans un tableau à double entrée, chaque total de ligne est la somme des cases de la ligne, et chaque total de colonne est la somme des cases de la colonne.',
solution: `**Étape 1 (ligne « ${rows[hr]} »).** $${known.join(' + ')} = ${sumOf(known)}$, donc « ? » $= ${rT[hr]} - ${sumOf(known)} = ${cell}$.\n**Étape 2 (colonne « ${C.cols[hc]} »).** $${grid[0][hc]} + ${grid[1][hc]} = ${cT[hc]}$.\nVérification : la somme des totaux de colonnes donne bien $${all}$.\nLa case « … » contient **$${cT[hc]}$**.`,
_v: { k: '6D1.double2', grid: grid.map((r, i) => r.map((v, j) => (i === hr && j === hc ? null : v))), rT, hr, hc }
});
});
G._6X_add('6D1', 4, function () {
const step = this.randChoice([2, 5, 10]);
let pick, vals, tot, i;
do {
pick = this._6D1pick(this.randInt(3, 4), 1, 8);
vals = pick.vals.map(v => v * step);
tot = sumOf(vals);
i = this.randInt(0, vals.length - 1);
} while (this.gcd(vals[i], tot) === 1 || vals[i] === tot);
const { ctx, cats } = pick;
return this._6A_q('6D1', 4, 'Raisonner', {
title: 'Proportion lue sur un diagramme en barres',
statement: `Le diagramme en barres ci-dessous représente ${ctx.theme}.\n${this._6Fbars(cats, vals, step, ctx.unit)}\n**Quelle fraction de l'effectif total représente la catégorie « ${cats[i]} » ?** (fraction simplifiée au maximum, écrite a/b)`,
type: 'exact', answer: this._6fracAns(vals[i], tot), placeholder: 'Ex : 2/5',
hint1: 'Il faut deux nombres : l\'effectif de la catégorie (une barre) et l\'effectif total (toutes les barres).',
hint2: 'Proportion d\'une catégorie = effectif de la catégorie ÷ effectif total ; on simplifie ensuite la fraction en divisant le numérateur et le dénominateur par un même nombre.',
solution: `**Étape 1.** On lit les effectifs : $${vals.join(' + ')} = ${tot}$ (effectif total).\n**Étape 2.** La catégorie « ${cats[i]} » a un effectif de $${vals[i]}$, d'où la proportion $${fracTex(this, vals[i], tot)}$.\nLa catégorie « ${cats[i]} » représente **$${this.formatFraction(vals[i], tot)}$** de l'effectif total.`,
_v: { k: '6D1.barfrac', vals, i }
});
});
const PIE_COL = ['rgba(37,99,235,0.75)', 'rgba(245,158,11,0.8)', 'rgba(16,185,129,0.75)', 'rgba(168,85,247,0.7)'];
const pieSvg = (G0, cats, parts, denom) => {
const cx = 170, cy = 110, r = 78;
const pt = a => [cx + r * Math.sin(a), cy - r * Math.cos(a)].map(x => Math.round(x * 100) / 100);
let a = 0, inner = '';
parts.forEach((p, i) => {
const a2 = a + (2 * Math.PI * p) / denom;
const [x1, y1] = pt(a), [x2, y2] = pt(a2);
inner += `<path d="M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2} Z" fill="${PIE_COL[i % PIE_COL.length]}" stroke="var(--text-main, #334155)" stroke-width="1.5"/>`;
const m = (a + a2) / 2;
inner += G0._6svgText(Math.round(cx + (r + 10) * Math.sin(m)), Math.round(cy - (r + 10) * Math.cos(m) + 4), cats[i], { size: 12, weight: '700', anchor: Math.sin(m) >= 0 ? 'start' : 'end' });
a = a2;
});
return G0._6svg(340, 220, inner, 340).replace('<svg ', `<svg role="img" aria-label="Diagramme circulaire. ${cats.map((c, i) => `${c} : ${({ 4: 'un demi-disque', 2: 'un quart de disque', 1: 'un huitième de disque' })[parts[i]]}`).join(' ; ')}." `);
};
const CIRC_CTX = [
{ txt: T => `Sur une plage, des bénévoles ont ramassé $${T}$ déchets`, unit: 'déchets', what: 'selon leur type', cats: ['Plastique', 'Verre', 'Métal', 'Papier', 'Mégots'] },
{ txt: T => `Dans un parc, $${T}$ oiseaux ont été observés`, unit: 'oiseaux', what: 'selon leur espèce', cats: ['Moineau', 'Mésange', 'Merle', 'Pigeon', 'Rouge-gorge'] },
{ txt: T => `Dans un jardin, $${T}$ insectes pollinisateurs ont été comptés`, unit: 'insectes', what: 'selon leur espèce', cats: ['Abeille', 'Bourdon', 'Papillon', 'Syrphe'] },
{ txt: T => `Sur une parcelle de forêt, $${T}$ arbres ont été recensés`, unit: 'arbres', what: 'selon leur essence', cats: ['Chêne', 'Hêtre', 'Pin', 'Bouleau', 'Sapin'] },
{ txt: T => `Pendant $${T}$ jours, un élève a noté le temps qu'il faisait à midi`, unit: 'jours', what: 'selon le temps observé', cats: ['Soleil', 'Nuages', 'Pluie', 'Vent'] },
{ txt: T => `$${T}$ élèves ont été interrogés sur leur moyen de transport`, unit: 'élèves', what: 'selon le moyen utilisé', cats: ['À pied', 'Vélo', 'Bus', 'Voiture'] }
];
G._6X_add('6D1', 1, function () {
const ctx = this.randChoice(CIRC_CTX);
const parts = this.shuffle(this.randChoice([[4, 2, 1, 1], [4, 2, 2]]).slice());
const cats = this.shuffle(ctx.cats.slice()).slice(0, parts.length);
const T = this.randChoice([16, 24, 32, 40, 48, 64, 80, 120, 160]);
let mode = this.randChoice(['max', 'moitie', 'quart', 'effectif']);
if (mode === 'quart' && parts.filter(p => p === 2).length !== 1) mode = 'moitie';
const intro = `${ctx.txt(T)}. Le diagramme circulaire ci-dessous montre la répartition de ces ${ctx.unit} ${ctx.what}.\n${pieSvg(this, cats, parts, 8)}\n`;
if (mode === 'effectif') {
const idxs = parts.map((p, j) => (p >= 2 ? j : -1)).filter(j => j >= 0);
const i = this.randChoice(idxs);
const half = parts[i] === 4;
const div = half ? 2 : 4;
const ans = T / div;
return this._6A_q('6D1', 1, 'Représenter', {
title: 'Lire un diagramme circulaire',
statement: `${intro}**Combien y a-t-il ${this._6D1de(ctx.unit)} dans la catégorie « ${cats[i]} » ?**`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 12',
hint1: `Le disque entier représente les $${T}$ ${ctx.unit}. Quelle fraction du disque la part « ${cats[i]} » occupe-t-elle ?`,
hint2: 'Un demi-disque représente la moitié du total ; un quart de disque en représente le quart.',
solution: `La part « ${cats[i]} » est ${half ? 'un demi-disque' : 'un quart de disque'} : elle représente ${half ? 'la moitié' : 'le quart'} du total.\n$$${T} \\div ${div} = ${ans}$$\nIl y a **$${ans}$** ${ctx.unit} dans la catégorie « ${cats[i]} ».`,
_v: { k: '6D1.circ', cats, parts, mode, i, T, denom: 8 }
});
}
const want = mode === 'quart' ? 2 : 4;
const i = parts.indexOf(want);
const question = mode === 'max' ? 'Quelle catégorie occupe la plus grande part du disque ?' : mode === 'moitie' ? 'Quelle catégorie représente la moitié du total ?' : 'Quelle catégorie représente le quart du total ?';
const q = this._6A_q('6D1', 1, 'Représenter', {
title: 'Lire un diagramme circulaire',
statement: `${intro}**${question}**`,
hint1: 'Le disque entier représente le total : chaque part est proportionnelle à son effectif.',
hint2: mode === 'quart' ? 'Un quart de disque est limité par deux rayons perpendiculaires.' : mode === 'moitie' ? 'Un demi-disque est limité par un diamètre.' : 'Compare la place occupée par chaque part sur le disque.',
solution: `La part « ${cats[i]} » est ${want === 4 ? 'un demi-disque' : 'un quart de disque'} : elle représente ${want === 4 ? 'la moitié' : 'le quart'} du total.\nLa réponse est **${cats[i]}**.`,
_v: { k: '6D1.circ', cats, parts, mode, i, T, denom: 8 }
});
return this._6mcq(q, cats[i], cats.filter((_, j) => j !== i));
});
const crbSvg = (G0, labels, vals, step, axe) => {
const x0 = 40, y0 = 185, top = 22;
const m = Math.max(...vals) / step + 1;
const dy = (y0 - top) / m;
const X = i => 65 + i * 50;
const Y = v => Math.round((y0 - (v / step) * dy) * 10) / 10;
let inner = '';
for (let k = 0; k <= m; k++) {
const y = Math.round((y0 - k * dy) * 10) / 10;
if (k) inner += `<line x1="${x0}" y1="${y}" x2="350" y2="${y}" stroke="rgba(100,116,139,0.35)" stroke-width="1"/>`;
inner += G0._6svgText(x0 - 6, y + 4, String(k * step), { size: 11, anchor: 'end', weight: '500' });
}
labels.forEach((l, i) => { inner += G0._6svgText(X(i), 203, l, { size: 11, weight: '700' }); });
inner += `<line x1="${x0}" y1="${y0}" x2="350" y2="${y0}" stroke="var(--text-main, #334155)" stroke-width="2"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="10" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
inner += `<polyline points="${vals.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}" fill="none" stroke="#dc2626" stroke-width="2"/>`;
vals.forEach((v, i) => { inner += `<circle cx="${X(i)}" cy="${Y(v)}" r="3.5" fill="#dc2626"/>`; });
inner += G0._6svgText(46, 14, axe, { size: 11, weight: '700', anchor: 'start' });
return G0._6svg(360, 212, inner, 360).replace('<svg ', `<svg role="img" aria-label="Courbe, ${axe}. Axe vertical gradué de ${step} en ${step} à partir de 0. ${labels.map((l, i) => `${l} : ${vals[i]}`).join(' ; ')}." `);
};
const MOIS_A = [['janv.', 'mars', 'mai', 'juil.', 'sept.', 'nov.'], ['janvier', 'mars', 'mai', 'juillet', 'septembre', 'novembre']];
const MOIS_N = [['nov.', 'déc.', 'janv.', 'févr.', 'mars', 'avr.'], ['novembre', 'décembre', 'janvier', 'février', 'mars', 'avril']];
const MOIS_E = [['avr.', 'mai', 'juin', 'juil.', 'août', 'sept.'], ['avril', 'mai', 'juin', 'juillet', 'août', 'septembre']];
const ANNEES = [['2019', '2020', '2021', '2022', '2023', '2024'], ['2019', '2020', '2021', '2022', '2023', '2024']];
const HEURES = [['8 h', '10 h', '12 h', '14 h', '16 h', '18 h'], ['8 h', '10 h', '12 h', '14 h', '16 h', '18 h']];
const CRB_CTX = [
{ txt: "la température relevée à midi, le 15 de six mois d'une même année", sujet: 'la température', pron: 'elle', axe: 'Température (°C)', u: '°C', steps: [2, 4, 5], t: MOIS_A, prep: 'en', prof: [2, 3, 5, 7, 6, 3] },
{ txt: "la température de l'air relevée au cours d'une journée", sujet: 'la température', pron: 'elle', axe: 'Température (°C)', u: '°C', steps: [2, 4, 5], t: HEURES, prep: 'à', prof: [2, 4, 6, 7, 5, 3] },
{ txt: 'la hauteur de neige mesurée à une station de montagne, le 1er de chaque mois', sujet: 'la hauteur de neige', pron: 'elle', axe: 'Hauteur de neige (cm)', u: 'cm', steps: [10, 20], t: MOIS_N, prep: 'en', prof: [1, 3, 5, 7, 5, 2] },
{ txt: 'le nombre de papillons comptés chaque mois dans un jardin', sujet: 'le nombre de papillons', pron: 'il', axe: 'Papillons', steps: [5, 10], t: MOIS_E, prep: 'en', prof: [1, 3, 5, 7, 5, 2] },
{ txt: 'la masse de déchets ramassés chaque mois sur une plage', sujet: 'la masse de déchets', pron: 'elle', axe: 'Masse (kg)', u: 'kg', steps: [5, 10, 20], t: MOIS_E, prep: 'en' },
{ txt: "le nombre d'hirondelles comptées chaque année dans un village", sujet: "le nombre d'hirondelles", pron: 'il', axe: 'Hirondelles', steps: [2, 5, 10], t: ANNEES, prep: 'en' }
];
G._6X_add('6D1', 2, function () {
const ctx = this.randChoice(CRB_CTX);
const step = this.randChoice(ctx.steps);
const [labels, long] = ctx.t;
let raw;
do {
raw = ctx.prof ? ctx.prof.map(k => Math.min(7, Math.max(1, k + this.randInt(-1, 1)))) : labels.map(() => this.randInt(1, 7));
} while (new Set(raw).size < 3 || raw.filter(x => x === Math.max(...raw)).length !== 1);
const vals = raw.map(k => k * step);
const mode = this.randChoice(['lire', 'ecart', 'max']);
const svg = crbSvg(this, labels, vals, step, ctx.axe);
const intro = `La courbe ci-dessous donne ${ctx.txt}.\n${svg}\n`;
const un = ctx.u ? ` ${ctx.u}` : '';
if (mode === 'max') {
const i = vals.indexOf(Math.max(...vals));
const q = this._6A_q('6D1', 2, 'Représenter', {
title: 'Lire une courbe',
statement: `${intro}**À quel moment la valeur relevée est-elle la plus grande ?**`,
hint1: 'Cherche le point le plus haut de la courbe.',
hint2: 'Descends ensuite de ce point jusqu\'à l\'axe horizontal pour lire le moment.',
solution: `Le point le plus haut de la courbe correspond à **${long[i]}**, à la hauteur $${vals[i]}$${un}.`,
_v: { k: '6D1.courbe', vals, long, mode, a: i, b: i }
});
return this._6mcq(q, long[i], this.shuffle(long.filter((_, j) => j !== i)));
}
if (mode === 'lire') {
const a = this.randInt(0, labels.length - 1);
return this._6A_q('6D1', 2, 'Représenter', {
title: 'Lire une courbe',
statement: `${intro}**Quelle est la valeur relevée ${ctx.prep} ${long[a]} ?** (donne seulement le nombre)`,
type: 'exact', answer: String(vals[a]), placeholder: 'Ex : 12',
hint1: `Repère ${ctx.prep === 'à' ? long[a] : `« ${long[a]} »`} sur l'axe horizontal, monte jusqu'au point, puis lis sa hauteur sur l'axe vertical.`,
hint2: `L'axe vertical est gradué de $${step}$ en $${step}$.`,
_hintLeakOk: vals[a] === step,
solution: `**Étape 1.** L'axe vertical est gradué de $${step}$ en $${step}$.\n**Étape 2.** Pour ${long[a]}, le point est à la hauteur $${vals[a]}$.\nLa valeur relevée ${ctx.prep} ${long[a]} est **$${vals[a]}$${un}**.`,
_v: { k: '6D1.courbe', vals, long, mode, a, b: a }
});
}
let a, b;
do { a = this.randInt(0, labels.length - 2); b = this.randInt(a + 1, labels.length - 1); } while (vals[a] === vals[b]);
const up = vals[b] > vals[a];
const ans = Math.abs(vals[b] - vals[a]);
return this._6A_q('6D1', 2, 'Représenter', {
title: 'Lire une courbe',
statement: `${intro}**De combien ${ctx.sujet} a-t-${ctx.pron} ${up ? 'augmenté' : 'diminué'} entre ${long[a]} et ${long[b]} ?** (donne seulement le nombre)`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 8',
hint1: 'Lis la valeur de chaque point sur l\'axe vertical, puis calcule la différence.',
hint2: `L'axe vertical est gradué de $${step}$ en $${step}$ : compte les graduations qui séparent les deux points.`,
_hintLeakOk: ans === step,
solution: `**Étape 1.** ${ctx.prep === 'à' ? 'À' : 'En'} ${long[a]}, la valeur est $${vals[a]}$ ; ${ctx.prep} ${long[b]}, elle est $${vals[b]}$.\n**Étape 2.** $${Math.max(vals[a], vals[b])} - ${Math.min(vals[a], vals[b])} = ${ans}$.\n${ctx.sujet[0].toUpperCase() + ctx.sujet.slice(1)} a ${up ? 'augmenté' : 'diminué'} de **$${ans}$${un}**.`,
_v: { k: '6D1.courbe', vals, long, mode, a, b }
});
});
const ENQ_BANK = [
{ id: 'pop1', type: 'pop', txt: "Un groupe d'élèves veut savoir quel sport préfèrent les élèves de 6e de son collège.", q: 'Qui faut-il interroger ?', bon: 'Des élèves de chacune des classes de 6e', mauv: ['Seulement les élèves du club de football', 'Seulement ses amis', 'Seulement les élèves de 3e'] },
{ id: 'pop2', type: 'pop', txt: 'Un groupe d\'élèves veut connaître le temps de trajet des élèves pour venir au collège.', q: 'Qui faut-il interroger ?', bon: 'Des élèves venant de différents quartiers, par différents moyens de transport', mauv: ['Seulement les élèves qui viennent à pied', 'Seulement les élèves qui prennent le bus', "Seulement les élèves d'une même rue"] },
{ id: 'pop3', type: 'pop', txt: "Une mairie veut savoir si les habitants d'un quartier souhaitent plus de pistes cyclables.", q: 'Qui faut-il interroger ?', bon: 'Des habitants de tout le quartier, à différents moments de la journée', mauv: ["Seulement des cyclistes, à la sortie d'un magasin de vélos", 'Seulement des automobilistes, sur un parking', 'Seulement les employés de la mairie'] },
{ id: 'pop4', type: 'pop', txt: 'Des élèves veulent savoir si les repas de la cantine plaisent aux élèves du collège.', q: 'Qui faut-il interroger ?', bon: 'Des élèves de tous les niveaux qui mangent à la cantine', mauv: ['Seulement les élèves qui rentrent déjeuner chez eux', 'Seulement les cuisiniers de la cantine', 'Seulement leurs camarades de classe'] },
{ id: 'que1', type: 'que', txt: 'Une classe veut connaître le temps que chaque élève passe devant un écran.', q: 'Quelle question faut-il poser ?', bon: 'Combien de minutes as-tu passées devant un écran hier ?', mauv: ['Passes-tu trop de temps devant les écrans ?', 'Aimes-tu les écrans ?', 'Les écrans sont-ils dangereux ?'] },
{ id: 'que2', type: 'que', txt: 'Une classe veut connaître le nombre de livres lus par chaque élève le mois dernier.', q: 'Quelle question faut-il poser ?', bon: 'Combien de livres as-tu lus le mois dernier ?', mauv: ['Lis-tu beaucoup ?', 'La lecture est-elle importante ?', 'Quel est le meilleur livre du monde ?'] },
{ id: 'que3', type: 'que', txt: 'Une classe veut savoir dans combien de familles on trie le verre à la maison.', q: 'Quelle question faut-il poser ?', bon: 'Chez toi, trie-t-on le verre : oui ou non ?', mauv: ["Que penses-tu de l'environnement ?", 'Les déchets sont-ils un problème ?', 'Le tri est-il une bonne idée ?'] },
{ id: 'que4', type: 'que', txt: 'Un club veut connaître le nombre de trajets faits à vélo par chaque élève la semaine dernière.', q: 'Quelle question faut-il poser ?', bon: 'Combien de trajets as-tu faits à vélo la semaine dernière ?', mauv: ['Aimes-tu le vélo ?', 'Fais-tu souvent du vélo ?', 'Le vélo est-il mieux que la voiture ?'] },
{ id: 'mes1', type: 'mes', txt: "Des élèves veulent comparer, jour après jour, la température de l'air dans la cour.", q: 'Comment doivent-ils faire les mesures ?', bon: 'Chaque jour à la même heure, au même endroit, avec le même thermomètre', mauv: ['À une heure différente chaque jour, pour varier', 'À un endroit différent chaque jour, pour varier', 'En notant les températures de mémoire à la fin de la semaine'] },
{ id: 'mes2', type: 'mes', txt: "Des élèves veulent comparer, d'un jour à l'autre, le nombre d'oiseaux présents dans un jardin.", q: 'Comment doivent-ils faire les comptages ?', bon: 'Chaque jour à la même heure, pendant la même durée, depuis le même endroit', mauv: ['Dix minutes un jour et une heure le lendemain', 'Le matin à un endroit, le soir à un autre', "En ne comptant que les oiseaux qu'ils trouvent jolis"] },
{ id: 'mes3', type: 'mes', txt: 'Une classe veut relever la pluie tombée chaque jour pendant un mois.', q: 'Comment doit-elle faire les mesures ?', bon: "Avec le même pluviomètre, chaque matin à la même heure, en notant aussitôt la hauteur d'eau", mauv: ['Seulement les jours où il pleut fort', 'En estimant à l\'œil la pluie tombée', 'Avec un récipient différent chaque jour'] },
{ id: 'mes4', type: 'mes', txt: 'Des élèves veulent suivre, semaine après semaine, la masse de déchets de la cantine.', q: 'Comment doivent-ils faire les mesures ?', bon: 'Le même jour de chaque semaine, avec la même balance', mauv: ['Seulement quand les poubelles débordent', 'En estimant la masse à l\'œil', 'En changeant de balance chaque semaine'] }, { id: "pop5", type: "pop", txt: "Un club de sport veut savoir si ses adhérents aimeraient s'entraîner plus tôt.", q: "Qui faut-il interroger ?", bon: "Des adhérents de tous les groupes, débutants et confirmés", mauv: ["Seulement les adhérents du premier groupe de la journée","Seulement les entraîneurs","Seulement les habitants de la rue du club"] }, { id: "pop6", type: "pop", txt: "Une bibliothèque veut savoir quels livres ses lecteurs aimeraient trouver en rayon.", q: "Qui faut-il interroger ?", bon: "Des lecteurs de tous les âges, choisis à différents jours de la semaine", mauv: ["Seulement les enfants, le mercredi matin","Seulement les lecteurs du rayon BD","Seulement les bibliothécaires"] }, { id: "que5", type: "que", txt: "Une classe veut connaître l'heure à laquelle chaque élève s'est couché hier.", q: "Quelle question faut-il poser ?", bon: "À quelle heure t'es-tu couché hier soir ?", mauv: ["Te couches-tu tard ?","Dors-tu assez ?","Le sommeil est-il important ?"] }, { id: "que6", type: "que", txt: "Une cantine veut savoir combien d'élèves ont laissé du pain à midi.", q: "Quelle question faut-il poser ?", bon: "As-tu laissé du pain à midi : oui ou non ?", mauv: ["Aimes-tu le pain ?","Gaspille-t-on trop de pain ?","Le pain de la cantine est-il bon ?"] }, { id: "mes5", type: "mes", txt: "Des élèves veulent suivre la croissance d'un plant de haricot, jour après jour.", q: "Comment doivent-ils faire les mesures ?", bon: "Chaque jour avec la même règle, du sol jusqu'au haut de la tige", mauv: ["Un plant différent chaque jour","Seulement quand le plant semble avoir grandi","En estimant la hauteur à l'œil"] }, { id: "mes6", type: "mes", txt: "Des élèves veulent comparer le nombre de vélos garés devant le collège d'un jour à l'autre.", q: "Comment doivent-ils faire les comptages ?", bon: "Chaque jour à dix heures, en comptant tous les vélos du même parking", mauv: ["À huit heures un jour et à midi le lendemain","Un parking différent chaque jour","En ne comptant que les vélos neufs"] }
];
const ENQ_TXT = {
pop: {
title: 'Planifier une enquête : qui interroger ?',
hint1: 'Les personnes interrogées doivent représenter tout le groupe étudié.',
hint2: 'Élimine les choix qui ne retiennent qu\'une partie du groupe ou qui favorisent une réponse.',
sol: 'Pour obtenir des réponses qui valent pour tout un groupe, on interroge des personnes de tout ce groupe, sans favoriser une réponse.'
},
que: {
title: 'Planifier une enquête : choisir la question',
hint1: 'Une bonne question donne des réponses précises, faciles à regrouper et à compter.',
hint2: 'Élimine les questions dont la réponse dépend de l\'avis de chacun (« souvent », « beaucoup », « trop »).',
sol: 'Seule une question précise donne des réponses que l\'on peut regrouper et compter.'
},
mes: {
title: 'Planifier une série de mesures',
hint1: 'Pour comparer des mesures, il faut les faire dans les mêmes conditions.',
hint2: 'Élimine ce qui change d\'une mesure à l\'autre : l\'heure, l\'endroit, l\'instrument ou la durée.',
sol: 'Pour pouvoir comparer les résultats, on garde les mêmes conditions à chaque mesure et on note chaque résultat aussitôt.'
}
};
G._6X_add('6D1', 2, function () {
const s = this.randChoice(ENQ_BANK);
const t = ENQ_TXT[s.type];
const q = this._6A_q('6D1', 2, 'Raisonner', {
title: t.title,
statement: `${s.txt}\n**${s.q}**`,
hint1: t.hint1,
hint2: t.hint2,
solution: `${t.sol}\nLa bonne réponse est : **${s.bon}**`,
_v: { k: '6D1.enquete', id: s.id }
});
return this._6mcq(q, s.bon, s.mauv);
});
const REL_JOURS = ['Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.', 'Dim.'];
const REL_CTX = [
{ id: 'pluie', txt: 'Une classe a relevé chaque matin, avec le même pluviomètre, la hauteur d\'eau tombée en $24$ heures.', col: 'Pluie (mm)', u: 'mm', n: 7, min: 1, max: 14 },
{ id: 'temp', txt: 'Des élèves ont relevé chaque jour à $8$ h, avec le même thermomètre, la température de l\'air dans la cour.', col: 'Température (°C)', n: 5, min: 3, max: 18 },
{ id: 'oiseaux', txt: 'Chaque matin, des élèves ont compté pendant $10$ minutes les oiseaux posés dans le jardin du collège.', col: 'Oiseaux', u: 'oiseaux', n: 5, min: 2, max: 16 }
];
G._6X_add('6D1', 3, function () {
const ctx = this.randChoice(REL_CTX);
const jours = REL_JOURS.slice(0, ctx.n);
let vals;
do {
vals = jours.map(() => (ctx.id === 'pluie' && Math.random() < 0.35 ? 0 : this.randInt(ctx.min, ctx.max)));
} while (new Set(vals).size < 3 || vals.every(v => v === 0) || (ctx.id === 'pluie' && !vals.includes(0)));
const modes = ctx.id === 'pluie' ? ['jours', 'seuil', 'total', 'somme'] : ctx.id === 'temp' ? ['seuil'] : ['seuil', 'total'];
const mode = this.randChoice(modes);
const sorted = [...new Set(vals)].sort((a, b) => a - b);
const cand = sorted.slice(0, mode === 'somme' ? -2 : -1);
const s = this.randChoice(cand.filter(v => v > 0).length ? cand.filter(v => v > 0) : cand);
const table = this._6Ftable(['Jour', ...jours], [[ctx.col, ...vals.map(String)]]);
const intro = `${ctx.txt}${table}`;
const sel = jours.map((j, i) => i).filter(i => vals[i] > s);
const fmt = idx => idx.map(i => `${jours[i]} ($${vals[i]}$)`).join(', ');
const nbJours = k => `**$${k}$** jour${k > 1 ? 's' : ''}`;
const retenus = sel.length > 1 ? 'Jours retenus' : 'Jour retenu';
const total = vals.reduce((a, b) => a + b, 0);
const sumOfSel = sel.reduce((a, i) => a + vals[i], 0);
const common = { title: 'Exploiter une série de mesures', _v: { k: '6D1.releve', vals, mode, s } };
if (mode === 'jours') {
const pluie = jours.map((j, i) => i).filter(i => vals[i] > 0);
return this._6A_q('6D1', 3, 'Représenter', Object.assign(common, {
statement: `${intro}**Pendant combien de jours a-t-il plu ?**`,
type: 'exact', answer: String(pluie.length), placeholder: 'Ex : 4',
hint1: `Dans la ligne « ${ctx.col} », compte les jours dont la valeur n'est pas $0$.`,
hint2: '$0$ mm signifie qu\'il n\'a pas plu ce jour-là.',
solution: `Il a plu : ${fmt(pluie)}.\nCela fait ${nbJours(pluie.length)}.`
}));
}
if (mode === 'total') {
const quest = ctx.id === 'pluie' ? 'Quelle hauteur d\'eau, en mm, est tombée en tout ?' : 'Combien d\'oiseaux ont été comptés en tout ?';
return this._6A_q('6D1', 3, 'Représenter', Object.assign(common, {
statement: `${intro}**${quest}**`,
type: 'exact', answer: String(total), placeholder: 'Ex : 25',
hint1: `Additionne toutes les valeurs de la ligne « ${ctx.col} ».`,
hint2: 'Regroupe les nombres dont la somme est ronde pour calculer plus vite.',
solution: `$$${vals.join(' + ')} = ${total}$$\nLe total est **$${total}$ ${ctx.u}**.`
}));
}
if (mode === 'somme') {
return this._6A_q('6D1', 3, 'Représenter', Object.assign(common, {
statement: `${intro}**Quelle hauteur d'eau, en mm, est tombée au total pendant les jours où il est tombé strictement plus de $${s}$ mm ?**`,
type: 'exact', answer: String(sumOfSel), placeholder: 'Ex : 18',
hint1: `Garde seulement les jours où la valeur est strictement supérieure à $${s}$, puis additionne leurs valeurs.`,
hint2: `« Strictement plus de $${s}$ » : $${s}$ ne convient pas.`,
solution: `${retenus} : ${fmt(sel)}.\n$$${sel.map(i => vals[i]).join(' + ')} = ${sumOfSel}$$\nIl est tombé **$${sumOfSel}$** mm ces jours-là.`
}));
}
const quest = ctx.id === 'pluie' ? `Combien de jours est-il tombé strictement plus de $${s}$ mm d'eau ?`
: ctx.id === 'temp' ? `Combien de jours a-t-on relevé une température strictement supérieure à $${s}$ °C ?`
: `Combien de jours a-t-on compté strictement plus de $${s}$ oiseaux ?`;
return this._6A_q('6D1', 3, 'Représenter', Object.assign(common, {
statement: `${intro}**${quest}**`,
type: 'exact', answer: String(sel.length), placeholder: 'Ex : 3',
hint1: `Parcours la ligne « ${ctx.col} » et repère les cases strictement supérieures à $${s}$.`,
hint2: `« Strictement » : la valeur $${s}$ elle-même ne convient pas.`,
solution: `${retenus} : ${fmt(sel)}.\nCela fait ${nbJours(sel.length)}.`
}));
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6D1() {
const fausse = rnd(1, 3); let f, g, ef, eg, w;
do {
f = rnd(10, 15); g = rnd(10, 15, [f]); ef = rnd(3, 6); eg = rnd(2, 7);
w = fausse === 1 ? f + g - ef - eg - eg : fausse === 2 ? ef : f - eg;
} while (new Set([w, g - eg, f - ef, f + g - ef - eg, eg, g]).size < 6);
const N = f + g, ext = ef + eg, g1 = fausse === 1 ? N - ext : g, e1 = fausse === 2 ? g - ef : eg;
return {
type: 'relations', sujet: 'tableau à double entrée', intro: `Une classe compte $${N}$ élèves, dont $${f}$ filles. Parmi eux, $${ext}$ élèves sont externes, dont $${ef}$ filles. ${nom()} cherche combien de garçons ne sont pas externes.`, fausse,
lignes: [
{ t: fausse === 1 ? `Il y a $${N} - ${ext} = ${g1}$ garçons.` : `Il y a $${N} - ${f} = ${g}$ garçons.`, c: `${g1} = ${g}` },
{ t: fausse === 2 ? `Il y a $${g} - ${ef} = ${e1}$ garçons externes.` : `Il y a $${ext} - ${ef} = ${eg}$ garçons externes.`, c: `${e1} = ${eg}` },
{ t: `Il reste $${fausse === 3 ? f : g1} - ${e1} = ${w}$ garçons non externes.`, c: `${w} = ${g - eg}` }],
pourquoi: [`$${ext}$ est le nombre d'élèves **externes**. Pour trouver les garçons, on retire les filles : $${N} - ${f} = ${g}$.`, `$${ef}$ est le nombre de filles **externes**. Il faut le retirer du nombre d'externes : $${ext} - ${ef} = ${eg}$.`, `$${f}$ est le nombre de **filles**. Il faut partir du nombre de garçons, $${g}$.`][fausse - 1],
correction: `Il y a $${g}$ garçons, dont $${eg}$ externes : $${g} - ${eg} = ${g - eg}$ garçons ne sont pas externes.`,
demande: 'Combien de garçons ne sont pas externes ?', reponse: g - eg, cible: String(g - eg),
indice: 'Range les nombres dans un tableau : filles, garçons, externes, non externes, totaux.', indice2: 'Pour chaque nombre utilisé, dis ce qu\'il compte.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const L = (x1, y1, x2, y2, c = INK, w = 2) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}"/>`;
const somme = (n) => String(n).split('').reduce((s, c) => s + +c, 0);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_6D1(tier) {
if (tier > 3) return null;
const lieux = pick([['CO₂ mesuré dans une classe (en ppm)', ['8 h', '9 h', '10 h', '11 h'], () => 10 * rnd(45, 145), 'ppm'], ['Déchets jetés par une cantine (en kg)', ['lundi', 'mardi', 'jeudi', 'vendredi'], () => rnd(18, 65), 'kg'], ['Pluie tombée dans une station (en mm)', ['mars', 'avril', 'mai', 'juin'], () => rnd(25, 98), 'mm'], ['Espèces d\'oiseaux observées dans un parc', ['hiver', 'printemps', 'été', 'automne'], () => rnd(9, 48), 'espèces']]);
let v; do { v = []; while (v.length < 4) { const x = lieux[2](); if (!v.includes(x)) v.push(x); } } while (Math.abs(v[3] - v[0]) === Math.max(...v) - Math.min(...v));
const tab = `**${lieux[0]}** (données inventées pour l'exercice)\n\n| | ${lieux[1].join(' | ')} |\n|---|---|---|---|---|\n| Valeur | ${v.map((x) => `$${x}$`).join(' | ')} |`;
const M = Math.max(...v), m = Math.min(...v), S = v.reduce((s, x) => s + x, 0);
if (tier === 1) {
return exo({
title: 'Lire un relevé sur l\'environnement', skill: 'Lire un tableau', statement: `${tab}\n\nQuel est l'écart entre la plus grande et la plus petite valeur ?`, answer: String(M - m),
hint1: 'Repère d\'abord la plus grande valeur, puis la plus petite.', hint2: 'Un écart se calcule avec une soustraction.', solution: `La plus grande valeur est $${M}$, la plus petite est $${m}$ : $${M} - ${m} = ${M - m}$. L'écart est de $${M - m}$ ${lieux[3]}.`
});
}
if (tier === 2) {
const i = rnd(0, 3);
return exo({
title: 'Compléter un relevé sur l\'environnement', skill: 'Compléter un tableau',
statement: `${tab.replace(new RegExp(`(Valeur(?: \\| [^|]+){${i}} \\| )[^|]+`), (m0, x) => `${x}? `)}\n\nLa somme des quatre valeurs est $${S}$. Quelle valeur manque ?`, answer: String(v[i]),
hint1: 'Additionne les trois valeurs connues.', hint2: `Compare ta somme à $${S}$.`, solution: `$${v.filter((x, j) => j !== i).join(' + ')} = ${S - v[i]}$, puis $${S} - ${S - v[i]} = ${v[i]}$. La valeur manquante est $${v[i]}$.`
});
}
const k = pick([2, 5, 10]), g = rnd(2, 9), ec = rnd(2, 7, [g]), eleves = pick([300, 400, 500]);
return exo({
title: 'Exploiter un relevé sur l\'environnement', skill: 'Résoudre un problème avec des données',
statement: `Dans un diagramme en bâtons sur la consommation d'eau d'un collège, $1$ carreau représente $${k}$ m³. Le bâton de novembre mesure $${g + ec}$ carreaux et celui de décembre $${g}$ carreaux. Combien de m³ d'eau le collège a-t-il utilisés en moins en décembre ? (données inventées, collège de $${eleves}$ élèves)`, answer: String(ec * k),
hint1: 'Compare d\'abord les hauteurs en carreaux.', hint2: `Chaque carreau vaut $${k}$ m³. Une donnée de l'énoncé est inutile.`,
solution: `Écart en carreaux : $${g + ec} - ${g} = ${ec}$. En m³ : $${ec} \\times ${k} = ${ec * k}$.\n\nLe nombre d'élèves ne sert pas ici.`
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
const tire = G.atelier.tire;
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const liste = G.atelier.liste;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const som = (l) => l.reduce((s, x) => s + x, 0), distincts = (l) => new Set(l).size === l.length;
const COUL = [C.bleu, C.orange, C.vert, C.violet, C.rouge];
const que = (s) => (/^[aeiouyéèêàâîôh]/i.test(s) ? `qu'${s}` : `que ${s}`);
const de = (s) => (/^[aeiouyéèêàâîôh]/i.test(s) ? `d'${s}` : `de ${s}`);
const nets = (...l) => { const vu = new Map(); return l.every((g, i) => [].concat(g).every((x) => { const k = Math.round(x * 100); if (vu.has(k) && vu.get(k) !== i) return false; vu.set(k, i); return true; })); };
const SUJETS = [
['le moyen de transport d\'élèves de plusieurs collèges', 'élèves', 'élève', ['Bus', 'Vélo', 'À pied', 'Voiture', 'Train']],
['le sport choisi par des élèves pour le mercredi', 'élèves', 'élève', ['Judo', 'Basket', 'Danse', 'Natation', 'Tennis']],
['les oiseaux comptés dans les parcs d\'une région', 'oiseaux', 'oiseau', ['Mésange', 'Merle', 'Moineau', 'Pinson', 'Pie']],
['les livres empruntés dans une bibliothèque', 'livres', 'livre', ['Roman', 'BD', 'Manga', 'Conte', 'Poésie']],
['les desserts choisis à la cantine', 'desserts', 'dessert', ['Fruit', 'Yaourt', 'Tarte', 'Glace', 'Crème']]
];
const sujet = (n) => { const [quoi, un, u, c] = pick(SUJETS); return { quoi, un, u, c: tire(c, n) }; };
const batons = (noms, eff) => fig(`Comptage en bâtons. ${noms.map((n, i) => { const p = Math.floor(eff[i] / 5), s = eff[i] % 5; return `${n} : ${[p && `${p} ${pl(p, 'paquet')} de cinq`, s && `${s} ${pl(s, 'bâton')}`].filter(Boolean).join(' et ')}`; }).join(' ; ')}.`,
noms.map((n, i) => T(66, 34 * i + 17, n, { t: 14, a: 'end' }) + Array.from({ length: eff[i] }, (_, k) => {
const x = 88 + 44 * Math.floor(k / 5), y = 34 * i;
return k % 5 < 4 ? L(x + 7 * (k % 5), y, x + 7 * (k % 5), y + 22, { w: 2.4 }) : L(x - 5, y + 18, x + 26, y + 4, { w: 2.4, c: C.rouge });
}).join('')).join('') + L(76, -6, 76, 34 * noms.length - 6, { c: C.gris, w: 1.2 }));
const barres = (noms, h, n, etiq, axe, dit) => {
const u = Math.max(13, Math.min(26, 170 / n)), w = Math.min(66, 270 / noms.length), l = w * noms.length; let s = '';
for (let k = 0; k <= n; k++) { const t = etiq(k); s += L(0, -u * k, l, -u * k, { c: C.gris, w: k ? (t === '' ? 0.6 : 1) : 2 }) + (t === '' ? '' : T(-7, -u * k + 5, t, { t: 13, a: 'end' })); }
s += h.map((v, i) => rect(w * i + w * 0.2, -u * v, w * 0.6, u * v, { fond: C.bleu, f: 0.45, c: C.bleu, w: 1.5 }) + T(w * (i + 0.5), 19, noms[i], { t: 13 })).join('');
return fig(dit, s + T(-26, -u * n - 15, axe, { t: 13, a: 'start', g: 700 }));
};
const Maj = (s) => s[0].toUpperCase() + s.slice(1);
const pt = (deg, R) => [R * Math.sin(deg * Math.PI / 180), -R * Math.cos(deg * Math.PI / 180)];
const disque = (P, total, o) => {
let a = 0, s = ''; const noms = [];
P.forEach(([n, v], i) => {
const d = 360 * v / total, N = Math.max(3, Math.ceil(d / 5));
s += polygone([[0, 0], ...Array.from({ length: N + 1 }, (_, k) => pt(a + d * k / N, 78))], { fond: COUL[i], f: 0.28, c: COUL[i], w: 1.8 });
const [x, y] = pt(a + d / 2, 90), cote = Math.abs(x) < 16 ? 'middle' : x > 0 ? 'start' : 'end';
noms.push(T(x, y + (cote === 'middle' ? (y > 0 ? 12 : -2) : 5), n, { t: 14, a: cote, g: 700 }));
if (o.dedans) { const [e, f] = pt(a + d / 2, 52); noms.push(T(e, f + 5, o.dedans[i], { t: 14 })); }
a += d;
});
if (o.traits) for (let k = 0; k < o.traits; k++) { const [x, y] = pt(360 * k / o.traits, 78); s += L(0, 0, x, y, { c: C.encre, w: 1 }); }
return fig(o.dit, s + noms.join(''));
};
const lignes = (q) => q.statement.split('\n').filter((l) => /^\|/.test(l.trim()) && !/^\|\s*:?-/.test(l.trim())).map((l) => l.trim().split('|').slice(1, -1).map((c) => c.trim().replace(/\$/g, '').replace('{,}', '.').replace(/^(\d+),(\d+)$/, '$1.$2')));
const att = (t, k) => (t.match(new RegExp(` ${k}="([^"]*)"`)) || ['', ''])[1];
const lire = (q) => {
const X = [...q.statement.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].map((m) => [att(m[1], 'text-anchor'), +att(m[1], 'y'), m[2]]);
const [a, b] = X.filter((t) => t[0] === 'end' && /^\d+$/.test(t[2])), pas = b[2] - a[2];
const val = (y) => Math.round((+a[2] + (y + 4 - a[1]) * pas / (b[1] - a[1])) * 2 / pas) * pas / 2;
const R = [...q.statement.matchAll(/<rect([^>]*)\/>/g)].map((m) => val(+att(m[1], 'y'))), P = [...q.statement.matchAll(/<circle([^>]*)\/>/g)].map((m) => val(+att(m[1], 'cy')));
return { v: R.length ? R : P, noms: X.filter((t) => t[0] === 'middle').map((t) => t[2]), pas };
};
const cites = (q) => [...q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').split('**').slice(1).join(' ').matchAll(/« ([^»]+) »/g)].map((m) => m[1]);
const S = (l) => l.map((x) => rep(Math.round(x * 100) / 100));
const AUTRE = 'Cette valeur est dans une autre colonne. Relis le nom demandé, puis descends dans sa colonne.';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6D1(q, o) {
const t = q.title.replace(/^Défi : /, ''), s = q.statement, juste = Number(String(q.answer).replace(',', '.'));
switch (t) {
case 'Lire une donnée dans un tableau':
return [{ a: S(lignes(q)[1].slice(1).map(Number).filter((x) => x !== juste)), m: AUTRE }];
case 'Calculer l\'effectif total': case 'Effectif total d\'une enquête': {
const v = lignes(q)[1].slice(1).map(Number), T = som(v);
return [{ a: S(v), m: 'C\'est l\'effectif d\'une seule catégorie. L\'effectif total les réunit toutes.' }, { a: String(v.length), m: 'C\'est le nombre de catégories. L\'effectif total compte toutes les réponses.' }, { a: S(v.map((x) => T - x)), m: 'As-tu oublié une catégorie dans ton addition ?' }];
}
case 'Catégorie la plus fréquente':
return [{ a: /./, m: 'Compare tous les nombres de la ligne « Effectif » : une autre catégorie en a un plus grand.' }];
case 'Comparer deux effectifs': {
const [c, e] = lignes(q), [a, b] = cites(q).map((n) => Number(e[c.indexOf(n)]));
return [{ a: S([a, b]), m: 'C\'est l\'un des deux effectifs. « Combien de plus » demande l\'écart entre les deux.' }, { a: String(a + b), m: 'Tu as additionné. « Combien de plus » demande un écart, donc une soustraction.' }];
}
case 'Compléter un tableau d\'effectifs': {
const v = lignes(q)[1].slice(1), T = Number(v.pop()), k = v.filter((x) => x !== '?').map(Number);
return [{ a: String(som(k)), m: 'C\'est la somme des effectifs connus. Compare-la au total.' }, { a: String(T), m: 'C\'est l\'effectif total. On cherche une seule case.' }, { a: String(som(k) + T), m: 'Tu as aussi additionné le total. Le total contient déjà toutes les cases.' }, { a: S(k.map((x) => juste + x)), m: 'As-tu oublié de retirer un des effectifs connus ?' }];
}
case 'Lire un relevé sur l\'environnement': {
const v = lignes(q)[1].slice(1).map(Number), M = Math.max(...v), m = Math.min(...v);
return [{ a: S([M, m]), m: 'C\'est l\'une des valeurs du tableau. L\'écart se calcule entre la plus grande et la plus petite.' }, { a: String(Math.abs(v[3] - v[0])), m: 'C\'est l\'écart entre la première et la dernière colonne. Cherche la plus grande et la plus petite valeur, où qu\'elles soient.' }, { a: String(M + m), m: 'Tu as additionné. Un écart se calcule avec une soustraction.' }];
}
case 'Compléter un relevé sur l\'environnement': {
const k = lignes(q)[1].slice(1).filter((x) => x !== '?').map(Number), T = juste + som(k);
return [{ a: String(som(k)), m: 'C\'est la somme des trois valeurs connues. Il reste à la comparer à la somme des quatre.' }, { a: String(T), m: 'C\'est la somme des quatre valeurs. On en cherche une seule.' }, { a: S(k.map((x) => juste + x)), m: 'As-tu oublié de retirer une des trois valeurs connues ?' }];
}
case 'Tableau à double entrée': {
const T = lignes(q), j = T.flatMap((l) => (l.includes('?') ? [l.indexOf('?')] : []))[0];
if (!j) return [{ a: S(T.slice(1).map((l) => +l[2])), m: 'C\'est l\'effectif d\'une seule classe. On demande les deux classes réunies.' }, { a: String(som(T.slice(1).map((l) => +l[1]))), m: 'Tu as additionné l\'autre colonne. Relis le mot écrit en haut.' }, { a: String(som(T.slice(1).flatMap((l) => l.slice(1).map(Number)))), m: 'Tu as additionné tout le tableau. Une seule colonne répond à la question.' }];
const l = T.find((x) => x.includes('?')), n = l.length - 1, k = l.slice(1, n).filter((x) => x !== '?').map(Number);
if (j === n) return [{ a: S(k), m: 'C\'est une seule case de la ligne. Le total les réunit toutes.' }, { a: String(som(T[3].slice(1, n).map(Number))), m: 'C\'est le total de tout le tableau. On demande celui d\'une seule ligne.' }];
return [{ a: String(+l[n]), m: 'C\'est le total de la ligne. Il faut en retirer les cases connues.' }, { a: String(+T[3][j]), m: 'C\'est le total de la colonne. Il faut en retirer l\'autre case.' }, { a: String(+T[3][j] + Number(T.slice(1, 3).find((x) => x !== l)[j])), m: 'Tu as additionné la case et le total de la colonne. Le total contient déjà la case.' }, { a: String(som(k)), m: 'C\'est la somme des cases connues de la ligne. Compare-la au total de la ligne.' }];
}
case 'Tableau à double entrée : deux cases effacées': {
const T = lignes(q), l = T.find((x) => x.includes('?')), j = l.indexOf('?'), n = l.length - 1, x = +l[n] - som(l.slice(1, n).filter((c) => c !== '?').map(Number));
return [{ a: String(x), m: 'Tu as trouvé la case « ? ». On demande l\'autre case, « … ».' }, { a: String(+T.slice(1, 3).find((c) => c !== l)[j]), m: 'C\'est l\'autre nombre de la colonne. Il manque encore la case « ? » pour faire le total.' }, { a: S([+T[3][n], +l[n]]), m: 'C\'est un autre total du tableau. On cherche celui de la colonne où se trouve « … ».' }];
}
case 'Trouver l\'erreur : tableau à double entrée':
return [{ a: ['1', '2', '3'], m: 'Pour cette ligne, dis ce que compte chaque nombre. Puis relis toutes les lignes depuis le début.' }];
case 'Corriger l\'erreur : tableau à double entrée': {
const [N, f, E, ef] = o.nombres(s), g = N - f, eg = E - ef;
return [{ a: [...s.matchAll(/= (\d+)\$ garçons non/g)].map((m) => m[1]), m: 'C\'est le résultat du travail faux. Refais le calcul en disant ce que compte chaque nombre.' }, { a: String(f - ef), m: 'C\'est le nombre de filles non externes. La question porte sur les garçons.' }, { a: String(N - E), m: 'C\'est le nombre d\'élèves non externes, filles et garçons réunis.' }, { a: String(eg), m: 'C\'est le nombre de garçons externes. On demande ceux qui ne le sont pas.' }, { a: String(g), m: 'C\'est le nombre de garçons, externes ou non.' }];
}
case 'Filtrer des données selon un critère': case 'Filtrer selon un critère': {
const T = lignes(q);
if (/secondes/.test(s)) { const v = T[1].slice(1).map(Number), b = v.filter((x) => x > 8.5).length; return [{ a: String(b), m: 'Ce sont les élèves qui ont mis plus de $8{,}5$ s. « Moins de » demande les temps plus petits.' }, { a: String(v.length), m: 'C\'est le nombre total d\'élèves. Teste le critère pour chacun.' }]; }
const L0 = T.slice(1), k = Number((s.split('**')[1].match(/\$(\d+)\$/) || [])[1]), eg = L0.filter((l) => +l[2] === k).length;
return [...(eg && /cm/.test(s.split('**')[1]) ? [{ a: String(/au plus/.test(s) ? juste - eg : juste + eg), m: `Regarde les élèves qui mesurent exactement $${k}$ cm. « Au plus » les garde, « strictement plus » ne les garde pas.` }] : []),
{ a: String(L0.length - juste), m: 'Tu as compté les élèves qui ne respectent pas le critère.' }, { a: String(L0.length), m: 'C\'est le nombre total d\'élèves du tableau. Teste le critère ligne par ligne.' }];
}
case 'Filtrer avec deux critères': {
const L0 = lignes(q).slice(1), f = s.split('**').slice(1).join(' '), [h, a] = o.nombres(f), non = /n'ont pas/.test(f), A = (l) => (+l[1] === a) !== non;
return [{ a: String(L0.filter((l) => +l[2] >= h).length), m: 'Tu as utilisé seulement le critère sur la taille. Il y a aussi un critère sur l\'âge.' }, { a: String(L0.filter(A).length), m: 'Tu as utilisé seulement le critère sur l\'âge. Il y a aussi un critère sur la taille.' }, ...(L0.some((l) => +l[2] === h && A(l)) ? [{ a: String(juste - L0.filter((l) => +l[2] === h && A(l)).length), m: `« Au moins $${h}$ cm » garde aussi la taille $${h}$ cm.` }] : [])];
}
case 'Exploiter une série de mesures': {
const v = lignes(q)[1].slice(1).map(Number), f = s.split('**')[1], k = Number((f.match(/\$(\d+)\$/) || [])[1]), T = som(v), plus = v.filter((x) => x > k);
if (/combien de jours a-t-il plu/.test(f)) return [{ a: String(v.length - juste), m: 'Tu as compté les jours sans pluie. $0$ mm veut dire qu\'il n\'a pas plu.' }, { a: String(v.length), m: 'C\'est le nombre de jours du relevé. Il n\'a pas plu tous les jours.' }, { a: String(T), m: 'C\'est la hauteur d\'eau totale. On demande un nombre de jours.' }];
if (/en tout/.test(f)) return [{ a: S(v.filter((x) => x)), m: 'C\'est la mesure d\'un seul jour. « En tout » demande de réunir tous les jours.' }, { a: String(v.length), m: 'C\'est le nombre de jours du relevé. Additionne les mesures.' }, { a: S(v.filter((x) => x).map((x) => T - x)), m: 'As-tu oublié un jour dans ton addition ?' }];
if (/au total pendant/.test(f)) return [{ a: String(T), m: 'Tu as additionné tous les jours. Garde seulement ceux qui respectent le critère.' }, { a: String(plus.length), m: 'C\'est le nombre de jours retenus. On demande la hauteur d\'eau tombée ces jours-là.' }, { a: String(som(v.filter((x) => x >= k))), m: `« Strictement plus de $${k}$ » ne garde pas la mesure $${k}$.` }];
return [{ a: String(v.filter((x) => x >= k).length), m: `« Strictement plus » : une mesure égale à $${k}$ n'est pas gardée.` }, { a: String(v.length - juste), m: 'Tu as compté les jours qui ne respectent pas le critère.' }, { a: String(som(plus)), m: 'Tu as additionné les mesures. On demande un nombre de jours.' }];
}
case 'Lire un diagramme en barres : comparer les catégories': {
const { v, noms } = lire(q), petit = /plus petit/.test(s), x = petit ? Math.max(...v) : Math.min(...v);
return [{ a: noms[v.indexOf(x)], m: `C'est la barre la plus ${petit ? 'haute' : 'basse'}. Relis la question : cherche-t-on le plus grand ou le plus petit effectif ?` }, { a: /./, m: 'Suis avec le doigt le haut de chaque barre : une autre barre convient mieux.' }];
}
case 'Lire un diagramme en barres': {
const { v, pas } = lire(q);
if (/mercredi/.test(s) && /de plus/.test(s)) return [{ a: S([v[1], v[2]]), m: 'C\'est le nombre de livres d\'un seul jour. « Combien de plus » demande un écart.' }, { a: String((v[1] - v[2]) / pas), m: `Tu as compté les graduations. Ici, l'axe va de $${pas}$ en $${pas}$.` }, { a: String(v[1] + v[2]), m: 'Tu as additionné. « Combien de plus » demande une soustraction.' }];
return [...(pas === juste ? [] : [{ a: String(juste / pas), m: `As-tu compté les graduations, comme si chacune valait $1$ ? L'axe va de $${pas}$ en $${pas}$.` }]), { a: S(v.filter((x) => x !== juste)), m: 'C\'est l\'effectif d\'une autre barre. Relis le nom demandé.' }, { a: S([juste - 1, juste + 1]), m: 'Lis le nombre écrit sur l\'axe, juste à la hauteur de la barre.' }];
}
case 'Exploiter un diagramme en barres': {
const { v, noms, pas } = lire(q), c = cites(q), T = som(v), h = `As-tu compté chaque graduation pour $1$ ? L'axe va de $${pas}$ en $${pas}$.`;
if (/total représenté/.test(s)) return [{ a: S(v), m: 'C\'est l\'effectif d\'une seule barre. L\'effectif total les réunit toutes.' }, { a: String(v.length), m: 'C\'est le nombre de barres. Lis la hauteur de chacune, puis additionne.' }, { a: String(T / pas), m: h }, { a: S(v.map((x) => T - x)), m: 'As-tu oublié une barre dans ton addition ?' }];
const [a, b] = c.map((n) => v[noms.indexOf(n)]);
return [{ a: S([a, b]), m: 'C\'est l\'effectif d\'une seule des deux catégories. « Réunies » demande de les ajouter.' }, { a: String(juste / pas), m: h }, { a: String(T), m: 'Tu as additionné toutes les barres. La question ne porte que sur deux d\'entre elles.' }, ...(a === b ? [] : [{ a: String(Math.abs(a - b)), m: 'Tu as calculé l\'écart entre les deux barres. « Réunies » demande une addition.' }])];
}
case 'Vérifier un diagramme en barres':
return [{ a: /./, m: 'Cette barre a la bonne hauteur : elle s\'arrête au nombre écrit dans le tableau. Compare les autres une par une.' }];
case 'Construire un diagramme en barres : hauteur d\'une barre': {
const [c, e] = lignes(q), x = Number(e[c.indexOf(cites(q).pop())]), k = Number(s.match(/représente \$(\d+)\$/)[1]);
return [{ a: String(x), m: `C'est l'effectif. Un centimètre ne représente pas $1$, mais $${k}$.` }, { a: String(x * k), m: `Tu as multiplié par $${k}$. Cherche plutôt combien de fois $${k}$ est contenu dans l'effectif.` }, { a: S(e.slice(1).map((y) => y / k).filter((y) => y !== juste)), m: 'C\'est la hauteur d\'une autre barre. Relis le nom demandé.' }];
}
case 'Exploiter un relevé sur l\'environnement': {
const [, k] = s.match(/représente \$(\d+)\$/).map(Number), [, a, b] = s.match(/mesure \$(\d+)\$ carreaux et celui de décembre \$(\d+)\$/).map(Number);
return [{ a: String(a - b), m: 'C\'est l\'écart en carreaux. Un carreau ne vaut pas $1$ m³ : relis sa valeur.' }, { a: S([a * k, b * k]), m: 'C\'est l\'eau utilisée pendant un seul mois. On demande l\'écart entre les deux mois.' }, { a: String((a + b) * k), m: 'Tu as réuni les deux mois. « En moins » demande un écart.' }];
}
case 'Proportion lue sur un diagramme en barres': {
const { v, noms } = lire(q), x = v[noms.indexOf(cites(q)[0])], T = som(v);
return [{ a: o.fraction(x, T - x), m: 'Tu as comparé la catégorie au reste. Le dénominateur est l\'effectif total, catégorie comprise.' }, { a: o.fraction(T, x), m: 'La fraction est à l\'envers : l\'effectif total va au dénominateur.' }, { a: `1/${v.length}`, m: 'Les barres n\'ont pas la même hauteur : les catégories ne sont pas des parts égales.' }];
}
case 'Lire un diagramme circulaire': {
if (q.options) return [{ a: /./, m: /moitié/.test(s) ? 'La moitié du total est un demi-disque : sa limite est un trait droit qui passe par le centre.' : /quart/.test(s) ? 'Un quart de disque a un angle droit au centre. Cherche la part qui a cette forme.' : 'Compare la place des parts sur le disque : une autre part est plus grande.' }];
const T = Number(s.match(/\$(\d+)\$/)[1]);
return [{ a: String(T), m: 'C\'est le total, donc le disque entier. On demande une seule part.' }, { a: S([T / 2, T / 4].filter((x) => x !== juste)), m: 'Regarde bien la part : un demi-disque est la moitié du total, un angle droit au centre en donne le quart.' }, { a: S([T / 3, T / 8]), m: 'Les parts n\'ont pas toutes la même taille. Quelle fraction du disque cette part occupe-t-elle ?' }];
}
case 'Lire une courbe': case 'Lire une courbe de températures': {
if (q.options) return [{ a: /./, m: 'Ce point n\'est pas le plus haut de la courbe. Cherche le plus haut, puis descends jusqu\'à l\'axe horizontal.' }];
if (/lac/.test(s)) return [{ a: '3', m: 'Tu as compté les graduations. L\'axe va de $5$ en $5$.' }, { a: ['10', '25'], m: 'C\'est la température d\'un seul relevé. On demande de combien elle a changé entre les deux.' }, { a: '35', m: 'Tu as additionné les deux températures. Une augmentation se calcule avec une soustraction.' }];
const { v, noms, pas } = lire(q), h = `As-tu compté les graduations, comme si chacune valait $1$ ? L'axe va de $${pas}$ en $${pas}$.`;
const grad = pas === juste ? [] : [{ a: String(juste / pas), m: h }], bouts = s.split(' entre ').pop().split('?')[0].split(' et ');
if (/valeur relevée/.test(s)) return [...grad, { a: S(v.filter((x) => x !== juste)), m: 'C\'est la hauteur d\'un autre point. Pars du bon moment sur l\'axe horizontal, puis monte.' }];
return [...grad, { a: S(v.filter((_, i) => bouts.some((x) => x.trim().startsWith(noms[i].replace('.', ''))))), m: 'C\'est la valeur d\'un seul point. On demande de combien la valeur a changé entre deux points.' }];
}
case 'Choisir une représentation adaptée':
return [{ a: /barres/, m: 'Un diagramme en barres compare des effectifs. Est-ce vraiment ce qu\'on veut montrer ici ?' }, { a: /circulaire/, m: 'Un diagramme circulaire montre les parts d\'un tout. Est-ce ce qu\'on veut montrer ici ?' }, { a: /courbe/, m: 'Une courbe suit une évolution. Ici, quelque chose change-t-il au fil du temps ?' }, { a: /double/, m: 'Un tableau à double entrée croise deux critères. Combien y en a-t-il ici ?' }];
case 'Planifier une enquête : qui interroger ?':
return [{ a: /./, m: 'Ce choix ne retient qu\'une partie des personnes concernées. Leur avis peut être différent de celui des autres.' }];
case 'Planifier une enquête : choisir la question':
return [{ a: /./, m: 'Les réponses à cette question seraient des avis. Elles ne donnent pas l\'information cherchée.' }];
case 'Planifier une série de mesures':
return [{ a: /./, m: 'Avec cette façon de faire, on ne pourrait pas comparer les mesures, ou leur faire confiance. Que faut-il garder pareil ?' }];
case 'Effectif et pourcentage': {
const [c, e] = lignes(q), x = Number(e[c.indexOf(cites(q)[0])]), T = Number(e[e.length - 1]);
return [{ a: String(x), m: 'C\'est l\'effectif. Un pourcentage est une part sur $100$.' }, { a: S([(T - x) * 100 / T]), m: 'C\'est le pourcentage de tous les autres. Relis le nom demandé.' }, { a: S([x / T]), m: 'C\'est la part écrite en nombre décimal. Écris-la sur $100$ pour avoir un pourcentage.' }, { a: String(100 / T), m: 'C\'est le pourcentage que représente une seule réponse. Il y en a davantage dans cette catégorie.' }];
}
case 'Étendue d\'une série': {
const v = o.nombres(s.split('$$')[1]), M = Math.max(...v), m = Math.min(...v);
return [{ a: S([M, m]), m: 'C\'est l\'une des valeurs de la série. L\'étendue est un écart entre deux valeurs.' }, { a: String(Math.abs(v[0] - v[v.length - 1])), m: 'Tu as pris la première et la dernière valeur. La série n\'est pas rangée.' }, { a: String(M + m), m: 'Tu as additionné. Un écart se calcule avec une soustraction.' }, { a: String(v.length), m: 'C\'est le nombre de valeurs de la série, pas son étendue.' }];
}
case 'Calculer une moyenne': {
const v = o.nombres(s.split('$$')[1]), T = som(v);
return [{ a: String(T), m: 'C\'est la somme des valeurs. Il reste à la partager en parts égales.' }, { a: S([(Math.max(...v) + Math.min(...v)) / 2]), m: 'C\'est le milieu entre la plus petite et la plus grande valeur. Toutes les valeurs comptent dans une moyenne.' }, { a: S([T / (v.length - 1), T / (v.length + 1)]), m: 'Recompte le nombre de valeurs : c\'est lui qui divise la somme.' }];
}
case 'Deux classes réunies':
return [{ a: '65', m: 'Tu as additionné les deux pourcentages. Ils ne portent pas sur le même nombre d\'élèves : calcule des effectifs.' }, { a: '32,5', m: 'Tu as pris le milieu des deux pourcentages. Les deux classes n\'ont pas le même nombre d\'élèves.' }, { a: '17', m: 'C\'est le nombre d\'élèves qui viennent en bus. Il reste à l\'écrire en pourcentage des deux classes réunies.' }];
default: return [];
}
},
familles_6D1() {
return {
1: [
() => {
const S = sujet(4), [eff, i] = cherche(() => [S.c.map(() => rnd(2, 19)), rnd(0, 3)], ([l, k]) => { const x = l[k], a = Math.floor(x / 5); return distincts(l) && a > 0 && x % 5 > 0 && nets(x, 4 * a + x % 5, 5 * a, a + x % 5, l.filter((y) => y !== x)); }), n = eff[i], p = Math.floor(n / 5), s = n % 5;
return exo({
title: 'Lire un comptage en bâtons', skill: 'Passer d\'un comptage à un effectif',
statement: `On a noté ${S.quoi}. Un bâton correspond à $1$ ${S.u}, et le cinquième bâton barre les quatre premiers.${batons(S.c, eff)}Quel est l'effectif de « ${S.c[i]} » ?`, answer: String(n),
hint1: 'Combien de bâtons y a-t-il dans un paquet barré ? Compte bien celui qui barre.', hint2: 'Compte les paquets de cinq en cinq, puis ajoute les bâtons seuls.',
solution: `Un paquet barré contient $5$ bâtons. Sur la ligne « ${S.c[i]} », il y a $${p}$ ${pl(p, 'paquet')} et $${s}$ ${pl(s, 'bâton seul', 'bâtons seuls')} : $${p} \\times 5 + ${s} = ${n}$.\n\nL'effectif est $${n}$.`,
fautes: [
{ a: String(4 * p + s), m: 'As-tu oublié les bâtons qui barrent ? Un paquet barré contient quatre bâtons droits, plus celui qui les barre.' },
{ a: String(5 * p), m: 'Tu as compté les paquets. Il reste des bâtons seuls, à droite, à ajouter.' },
{ a: String(p + s), m: 'Tu as compté chaque paquet pour $1$. Un paquet barré contient $5$ bâtons.' },
{ a: eff.filter((x) => x !== n).map(String), m: 'C\'est l\'effectif d\'une autre ligne. Suis bien la ligne demandée.' }]
});
},
() => {
const [g, k] = pick([[10, 2], [10, 5], [20, 4], [40, 5], [50, 5], [100, 4], [100, 5], [40, 4], [8, 4], [60, 3], [30, 3], [200, 4], [60, 4], [60, 5], [20, 10], [50, 10], [200, 10], [24, 4], [15, 3], [80, 4], [120, 4], [150, 3]]);
const S = sujet(4), n = k > 5 ? k : 2 * k, h = cherche(() => S.c.map(() => rnd(1, n)), distincts), max = n / k, u = g / k, ecrits = Array.from({ length: max + 1 }, (_, i) => i * g);
return exo({
title: 'Combien vaut une graduation', skill: 'Lire la graduation d\'un axe',
statement: `Ce diagramme représente ${S.quoi}.${barres(S.c, h, n, (x) => (x % k ? '' : x / k * g), `Nombre ${de(S.un)}`, `Diagramme en barres. Sur l'axe vertical, les nombres écrits sont ${liste(ecrits)}. Entre deux nombres écrits, il y a ${k - 1} ${pl(k - 1, 'trait')} sans nombre. Hauteurs des barres, en nombre de graduations : ${S.c.map((c, i) => `${c} ${h[i]}`).join(', ')}.`)}Combien ${de(S.un)} représente l'écart entre deux traits horizontaux qui se suivent ?`, answer: String(u),
hint1: 'Regarde deux nombres écrits qui se suivent. En combien d\'écarts égaux l\'espace entre eux est-il partagé ?', hint2: `De $0$ à $${g}$, on monte de $${k}$ graduations.`,
solution: `De $0$ à $${g}$, on monte de $${k}$ graduations égales. Une graduation vaut $${g} \\div ${k} = ${u}$.\n\nL'écart entre deux traits qui se suivent représente $${u}$ ${S.un}.`,
fautes: [
{ a: String(g), m: 'C\'est l\'écart entre deux nombres écrits. Entre eux, il y a d\'autres traits.' },
{ a: '1', m: 'Une graduation ne vaut pas toujours $1$. Sers-toi des nombres écrits sur l\'axe.' },
{ a: String(k), m: 'C\'est le nombre de graduations entre deux nombres écrits. Cherche combien vaut chacune.' },
...(k === 2 || g % (k - 1) ? [] : [{ a: String(g / (k - 1)), m: 'As-tu compté les traits sans nombre ? Compte plutôt les écarts, comme les espaces entre les barreaux d\'une échelle.' }])]
});
},
() => {
const X = pick([
{ q: 'On a demandé à des élèves combien d\'heures ils ont dormi la nuit dernière', c: 'Durée (h)', v: [7, 8, 9, 10], nom: 'heures de sommeil' },
{ q: 'On a demandé à des élèves combien de frères et sœurs ils ont', c: 'Frères et sœurs', v: [0, 1, 2, 3], nom: 'frères et sœurs' },
{ q: 'On a demandé à des élèves combien de fruits ils ont mangés hier', c: 'Fruits', v: [0, 1, 2, 3], nom: 'fruits' },
{ q: 'On a demandé à des élèves combien de fois ils ont fait du sport cette semaine', c: 'Séances', v: [1, 2, 3, 4], nom: 'séances de sport' },
{ q: 'On a relevé chaque jour le nombre d\'averses', c: 'Averses', v: [0, 1, 2, 3], nom: 'averses', j: 1 }]);
const [eff, i] = cherche(() => [X.v.map(() => rnd(1, 7)), rnd(0, 3)], ([e, k]) => som(e) >= 13 && som(e) <= 18 && e[k] > 2 && nets(e[k], X.v[k], som(e), e.filter((x) => x !== e[k])) && (X.v[k] < 2 || nets(e, X.v[k] * e[k], som(e)))), n = eff[i], tot = som(eff);
const L0 = cherche(() => melange(X.v.flatMap((v, k) => Array(eff[k]).fill(v))), (l) => l.join() !== [...l].sort((a, b) => a - b).join());
return exo({
title: 'Des réponses au tableau', skill: 'Construire un tableau d\'effectifs',
statement: `${X.q}. Voici les ${X.j ? 'relevés' : 'réponses'} :\n\n${L0.map((v) => `$${v}$`).join(' ; ')}\n\nOn range ces nombres dans un tableau.${tableau([[X.c, ...X.v.map(String)], ['Effectif', ...X.v.map((_, k) => (k === i ? '?' : '…'))]])}Quel effectif faut-il écrire à la place du « ? » ?`, answer: String(n),
hint1: 'Quel nombre est écrit au-dessus du « ? » ? L\'effectif dit combien de fois il apparaît.', hint2: `Parcours la liste et trace un bâton à chaque $${X.v[i]}$.`,
solution: `Le « ? » est dans la colonne « $${X.v[i]}$ ». Dans la liste, $${X.v[i]}$ apparaît $${n}$ fois.\n\nL'effectif est $${n}$.`,
fautes: [
{ a: String(X.v[i]), m: 'C\'est le nombre écrit en haut de la colonne. L\'effectif compte combien de fois il apparaît dans la liste.' },
{ a: String(tot), m: 'C\'est l\'effectif total : tu as compté tous les nombres de la liste.' },
...(X.v[i] > 1 ? [{ a: String(n * X.v[i]), m: `As-tu additionné les $${X.v[i]}$ ? On demande seulement combien il y en a.` }] : []),
{ a: eff.filter((x) => x !== n).map(String), m: 'C\'est l\'effectif d\'une autre colonne. Regarde le nombre écrit au-dessus du « ? ».' }]
});
}
],
2: [
() => {
const g = pick([4, 10, 20, 30, 40, 50, 60, 100]), S = sujet(4), [a, b] = tire([0, 1, 2, 3], 2);
const h = cherche(() => S.c.map((_, i) => rnd(1, 6) + (i === a || i === b ? 0.5 : 0)), (l) => distincts(l) && l.some((x) => x > 4) && !l.includes(l[a] - 0.5) && !l.includes(l[a] + 0.5)), m = h[a] - 0.5, n = Math.ceil(Math.max(...h)), v = h[a] * g;
return exo({
title: 'Lire entre deux graduations', skill: 'Lire un diagramme en barres',
statement: `Ce diagramme représente ${S.quoi}. Certaines barres s'arrêtent au milieu entre deux graduations.${barres(S.c, h, n, (k) => k * g, `Nombre ${de(S.un)}`, `Diagramme en barres. Axe vertical gradué de ${g} en ${g}. ${S.c.map((c, i) => `${c} : ${h[i] % 1 ? `au milieu entre ${(h[i] - 0.5) * g} et ${(h[i] + 0.5) * g}` : h[i] * g}`).join(' ; ')}.`)}Quel est l'effectif de « ${S.c[a]} » ?`, answer: String(v),
hint1: 'Entre quels nombres de l\'axe la barre s\'arrête-t-elle ?', hint2: `L'axe est gradué de $${g}$ en $${g}$. Combien vaut une demi-graduation ?`,
solution: `La barre « ${S.c[a]} » s'arrête au milieu entre $${m * g}$ et $${(m + 1) * g}$.\n\nUne demi-graduation vaut $${g} \\div 2 = ${g / 2}$, donc l'effectif est $${m * g} + ${g / 2} = ${v}$.`,
fautes: [
{ a: [String(m * g), String((m + 1) * g)], m: 'C\'est le nombre écrit sur une graduation voisine. La barre s\'arrête entre deux graduations.' },
{ a: [String(m * g + 1), rep(m * g + 0.5)], m: `Le haut de la barre est au milieu de la graduation. Une graduation entière vaut $${g}$ : combien vaut la moitié ?` },
...(g === 10 ? [] : [{ a: String(m * g + 5), m: `As-tu compté $5$ pour une demi-graduation ? Ici, l'axe va de $${g}$ en $${g}$, et une demi-graduation vaut la moitié de cet écart.` }]),
{ a: rep(h[a]), m: 'Tu as compté les graduations. Il faut lire les nombres écrits sur l\'axe.' },
{ a: h.filter((x) => x !== h[a]).map((x) => String(x * g)), m: 'C\'est l\'effectif d\'une autre barre. Relis le nom demandé.' }]
});
},
() => {
const X = pick([
{ q: (t) => `Voici comment ${prenom().nom} a passé les $${t}$ heures d'une journée.`, t: () => 24, c: ['Sommeil', 'Collège', 'Repas', 'Loisirs'], v: () => { const a = rnd(8, 10), b = rnd(5, 7), c = rnd(2, 3); return [a, b, c, 24 - a - b - c]; }, un: 'heures', u: 'heure', f: 'La part' },
{ q: (t) => `Les $${t}$ élèves d'une classe ont choisi une sortie. Chaque élève n'a fait qu'un choix.`, t: () => rnd(24, 30), c: ['Zoo', 'Musée', 'Cinéma', 'Piscine'], un: 'élèves', u: 'élève' },
{ q: (t) => `Un club de sport a $${t}$ adhérents. Chacun pratique un seul sport.`, t: () => 5 * rnd(12, 30), c: ['Judo', 'Basket', 'Tennis', 'Danse'], un: 'adhérents', u: 'adhérent' },
{ q: (t) => `Une station météo a noté le temps à midi pendant $${t}$ jours.`, t: () => pick([30, 31, 60, 61, 90]), c: ['Soleil', 'Nuages', 'Pluie', 'Brume'], un: 'jours', u: 'jour' }]);
const [t, v, i] = cherche(() => { const n = X.t(), a = X.v ? X.v() : (() => { const l = [1, 2, 3].map(() => rnd(Math.ceil(n * 0.12), Math.floor(n * 0.42))); return [...l, n - som(l)]; })(); return [n, a, rnd(0, 3)]; }, ([n, a, k]) => a.every((x) => x >= n * 0.08 && x < n * 0.5) && distincts(a) && (() => { const c = a.filter((_, j) => j !== k); return nets(a[k], n - a[k], n, c.map((x) => a[k] + x), c); })());
const A = v.filter((_, k) => k !== i), r = v[i];
return exo({
title: 'La part manquante du disque', skill: 'Utiliser l\'effectif total d\'un diagramme circulaire',
statement: `${X.q(t)}${disque(X.c.map((c, k) => [c, v[k]]), t, { dedans: v.map((x, k) => (k === i ? '?' : x)), dit: `Diagramme circulaire en quatre parts, avec les effectifs. ${X.c.map((c, k) => `${c} : ${k === i ? 'nombre à trouver' : v[k]}`).join(' ; ')}.` })}Quel nombre ${de(X.un)} faut-il écrire à la place du « ? » ?`, answer: String(r),
hint1: 'Que représente le disque entier ?', hint2: 'Additionne les trois parts connues, puis compare avec le total.',
solution: `Toutes les parts réunies donnent le total, $${t}$.\n\nParts connues : $${A.join(' + ')} = ${t - r}$. Il reste $${t} - ${t - r} = ${r}$.\n\nLa part « ${X.c[i]} » représente $${r}$ ${pl(r, X.u, X.un)}.`,
fautes: [
{ a: String(t - r), m: 'C\'est la somme des trois parts connues. Il faut aller jusqu\'au total.' },
{ a: String(t), m: 'C\'est le total, donc le disque entier. On cherche une seule part.' },
{ a: A.map((x) => String(r + x)), m: 'As-tu oublié de retirer une des trois parts connues ?' },
{ a: A.map(String), m: 'C\'est l\'effectif d\'une autre part. Les parts n\'ont pas la même taille.' }]
});
},
() => {
const X = pick([['Trajet (min)', 'min', () => rnd(4, 40), 'trajet'], ['Pages lues', 'pages', () => rnd(5, 60), 'lecture'], ['Lancer (m)', 'm', () => rnd(12, 38), 'lancer'], ['Sommeil (min)', 'min', () => 10 * rnd(42, 63), 'sommeil'], ['Pas (milliers)', 'milliers de pas', () => rnd(3, 16), 'marche']]);
const N = tire(['Ana', 'Bilal', 'Chloé', 'Dylan', 'Emma', 'Farid', 'Inès', 'Jules', 'Lina', 'Noé'], 6).sort();
const [v, s] = cherche(() => { const l = N.map(X[2]); return [l, pick(l)]; }, ([l, x]) => distincts(l) && l.filter((y) => y < x).length >= 2 && l.filter((y) => y > x).length >= 2);
const CH = [['au moins', (x) => x >= s], ['plus de', (x) => x > s], ['au plus', (x) => x <= s], ['moins de', (x) => x < s]], k = rnd(0, 3), G0 = N.filter((_, i) => CH[k][1](v[i])), qui = N[v.indexOf(s)], garde = CH[k][1](s);
const dit = ([m]) => `${m} $${nb(s)}$ ${X[1]}`, haut = k < 2;
return qcm({
title: 'Retrouver le critère d\'un filtre', skill: 'Comprendre un filtre',
statement: `Voici les résultats de six élèves.${tableau([['Prénom', X[0]], ...N.map((n, i) => [n, `$${nb(v[i])}$`])])}Après un filtre, il reste ${liste(G0)}. Quel critère a-t-on choisi ?`,
bon: dit(CH[k]),
faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [dit(CH[i]), (i < 2) === haut
? `Regarde le cas ${de(qui)}, qui a exactement $${nb(s)}$. Ce critère traite-t-il ce cas comme le filtre l'a fait ?`
: 'Compare les nombres gardés aux nombres retirés : ce critère garde l\'autre côté du tableau.']),
hint1: 'Les élèves gardés ont-ils les plus grands nombres, ou les plus petits ?', hint2: `Regarde ensuite ${qui}, qui a exactement $${nb(s)}$ : est-ce que ce nom est dans la liste ?`,
solution: `Les noms gardés ont ${haut ? 'les plus grands' : 'les plus petits'} nombres. ${qui}, avec exactement $${nb(s)}$, ${garde ? 'est dans' : 'n\'est pas dans'} la liste : le nombre $${nb(s)}$ est ${garde ? 'accepté' : 'refusé'}.\n\nLe critère est donc « ${dit(CH[k])} ».`
});
}
],
3: [
() => {
const age = rnd(9, 13), p = prenom();
const X = pick([
{ c: ['Stage', 'Durée (jours)', 'Prix (€)', 'Âge minimum'], n: ['Voile', 'Cirque', 'Poney', 'Escalade', 'Astronomie'], l: () => [rnd(3, 5), 10 * rnd(9, 16), age], s: [1, -1, -1], d: [1, 10, 1], e: [2, 5, 3],
q: (l) => `${p.nom} a $${l[2]}$ ans. ${Maj(p.il)} cherche un stage d'**au moins $${l[0]}$ jours**, à **$${l[1]}$ € au plus**, et ouvert à son âge.`, m: (n, i, x) => [`« ${n} » ne dure que $${x}$ ${pl(x, 'jour')}.`, `« ${n} » coûte $${x}$ € : c'est trop cher.`, `« ${n} » n'est ouvert qu'à partir de $${x}$ ans.`][i], w: 'Quel stage peut-on choisir ?' },
{ c: ['Balade', 'Longueur (km)', 'Montée (m)', 'Points de vue'], n: ['Le lac', 'La forêt', 'Les crêtes', 'La cascade', 'Le moulin'], l: () => [rnd(7, 12), 50 * rnd(4, 9), rnd(2, 3)], s: [-1, -1, 1], d: [1, 50, 1], e: [4, 4, 1],
q: (l) => `La famille ${p.de} cherche une balade d'**au plus $${l[0]}$ km**, avec **$${l[1]}$ m de montée au plus** et **au moins $${l[2]}$ points de vue**.`, m: (n, i, x) => [`« ${n} » mesure $${x}$ km : c'est trop long.`, `« ${n} » fait monter de $${x}$ m : c'est trop.`, `« ${n} » n'a que $${x}$ ${pl(x, 'point', 'points')} de vue.`][i], w: 'Quelle balade peut-on choisir ?' },
{ c: ['Tente', 'Places', 'Masse (kg)', 'Prix (€)'], n: ['Renard', 'Hibou', 'Castor', 'Lynx', 'Loutre'], l: () => [rnd(3, 5), rnd(6, 9), 10 * rnd(9, 18)], s: [1, -1, -1], d: [1, 1, 10], e: [1, 3, 6],
q: (l) => `Pour camper à $${l[0]}$, ${p.nom} cherche une tente d'**au moins $${l[0]}$ places**, de **$${l[1]}$ kg au plus** et à **$${l[2]}$ € au plus**.`, m: (n, i, x) => [`« ${n} » n'a que $${x}$ places.`, `« ${n} » pèse $${x}$ kg : c'est trop lourd.`, `« ${n} » coûte $${x}$ € : c'est trop cher.`][i], w: 'Quelle tente peut-on choisir ?' }]);
const l = X.l(), noms = melange(X.n), rate = melange([0, 1, 2, rnd(0, 2)]);
const ok = (i, zero) => l[i] + X.s[i] * X.d[i] * (zero ? 0 : rnd(0, Math.max(1, X.e[i] - 1)));
const L0 = noms.map((n, j) => (j === 0 ? [n, null, l.map((_, i) => ok(i, i === rate[0] || i === 2))] : [n, rate[j - 1], l.map((_, i) => (i === rate[j - 1] ? l[i] - X.s[i] * X.d[i] * rnd(1, X.e[i]) : ok(i, false)))]));
const lignes = [...L0].sort((a, b) => X.n.indexOf(a[0]) - X.n.indexOf(b[0])), bon = L0[0];
const CRIT = X.s.map((s, i) => `${X.c[i + 1]} : ${s > 0 ? 'au moins' : 'au plus'} $${l[i]}$`).map((t, i) => (X.c[i + 1] === 'Âge minimum' ? `Âge minimum : $${l[i]}$ ans ou moins` : t));
return qcm({
title: 'Faire un choix avec trois critères', skill: 'Filtrer un tableau pour choisir',
statement: `${X.q(l)}${tableau([X.c, ...lignes.map(([n, , v]) => [n, ...v.map((x) => `$${x}$`)])])}${X.w}`,
bon: bon[0], faux: melange(L0.slice(1)).map(([n, i, v]) => [n, `${X.m(n, i, v[i])} Un choix doit respecter tous les critères.`]),
hint1: 'Prends un critère à la fois, et barre les lignes qui ne conviennent pas.', hint2: `« Au plus » accepte le nombre lui-même, « au moins » aussi. Commence par la colonne « ${X.c[2]} ».`,
solution: `Les critères sont : ${CRIT.join(' ; ')}.\n\nOn barre les lignes qui en ratent un :\n${lignes.filter((x) => x[1] !== null).map(([n, i, v]) => `• ${X.m(n, i, v[i])}`).join('\n')}\n\nIl reste **${bon[0]}**, qui respecte les trois critères.`
});
},
() => {
const k = rnd(0, 2), S = pick([
{ quoi: 'le moyen de transport d\'élèves de 6e', v: 'viennent', c: ['Bus', 'Vélo', 'À pied', 'Voiture'], t: ['en bus', 'à vélo', 'à pied', 'en voiture'], f: ['la durée du trajet des élèves', 'la distance entre le collège et les maisons'] },
{ quoi: 'l\'activité choisie par des élèves de 6e', v: 'ont choisi', c: ['Judo', 'Danse', 'Échecs', 'Chorale'], t: ['le judo', 'la danse', 'les échecs', 'la chorale'], f: ['le prix de chaque activité', 'le jour de chaque activité'] },
{ quoi: 'le petit déjeuner d\'élèves de 6e', v: 'ont pris', c: ['Pain', 'Céréales', 'Fruit', 'Yaourt'], t: ['du pain', 'des céréales', 'un fruit', 'un yaourt'], f: ['l\'heure du petit déjeuner', 'le prix du petit déjeuner'] }]);
const ch = (vrai, faux, nv) => melange([...tire(vrai, nv).map(([t, p]) => ({ t, v: true, p })), ...tire(faux, 4 - nv).map(([t, p]) => ({ t, v: false, p }))]);
const nv = rnd(1, 3), [a, b] = tire([0, 1, 2, 3], 2); let texte, figure, P, quoi;
if (k < 2) {
quoi = k ? 'barres' : 'disque';
const h = cherche(() => S.c.map(() => rnd(2, 9)), (l) => distincts(l) && (k || som(l) <= 24)), m = S.c.map((_, i) => i);
const hors = [[`le nombre de filles qui ${S.v} ${S.t[a]}`, 'Le diagramme ne sépare pas les filles et les garçons.'], [S.f[0], 'L\'enquête ne posait pas cette question.'], [S.f[1], 'L\'enquête ne posait pas cette question.'], [`le nombre d'élèves de 3e qui ${S.v} ${S.t[b]}`, 'On n\'a interrogé que des élèves de 6e.']];
const effectifs = [[`le nombre d'élèves qui ${S.v} ${S.t[a]}`, 1], ['le nombre total d\'élèves interrogés', 2], [`combien d'élèves de plus ${S.v} ${S.t[h[a] > h[b] ? a : b]} ${que(S.t[h[a] > h[b] ? b : a])}`, 3]];
const parts = [['la réponse donnée par le plus d\'élèves', k ? 'C\'est la plus haute barre.' : 'C\'est la plus grande part du disque.'], [`si plus d'élèves ${S.v} ${S.t[b]} ${que(S.t[a])}`, k ? 'On compare les deux barres.' : 'On compare les deux parts du disque.']];
texte = `Ce diagramme montre ${S.quoi}. Chaque élève n'a donné qu'une réponse.`;
if (k) {
figure = barres(S.c, h, 10, (x) => (x % 2 ? '' : 2 * x), 'Nombre d\'élèves', `Diagramme en barres du nombre d'élèves. Axe vertical gradué de 2 en 2. ${m.map((i) => `${S.c[i]} : ${2 * h[i]}`).join(' ; ')}.`);
P = ch([...parts, ...effectifs.map(([t, i]) => [t, ['', 'On lit la hauteur de la barre.', 'On additionne les quatre effectifs.', 'On lit deux barres, puis on soustrait.'][i]])], hors, nv);
} else {
const t = som(h);
figure = disque(S.c.map((c, i) => [c, h[i]]), t, { dit: `Diagramme circulaire sans aucun nombre. Angles des parts, en degrés : ${m.map((i) => `${S.c[i]} ${Math.round(360 * h[i] / t)}`).join(' ; ')}.` });
P = ch([...parts, [`si plus de la moitié des élèves ${S.v} ${S.t[a]}`, 'On compare la part à un demi-disque.']], [...hors.slice(0, 2), ...effectifs.map(([t]) => [t, 'Le disque ne donne que des parts : aucun nombre d\'élèves n\'est écrit.'])], nv);
}
} else {
quoi = 'courbe';
const J = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], v = cherche(() => { const l = [rnd(4, 8)]; while (l.length < 6) l.push(l[l.length - 1] + pick([-2, -1, 1, 2])); return l; }, (l) => l.every((x) => x > 1 && x < 11) && l.filter((x) => x === Math.max(...l)).length === 1), [x, y] = tire([0, 1, 2, 3, 4, 5], 2).sort((i, j) => i - j);
texte = 'Cette courbe donne la température de l\'air relevée à midi, du lundi au samedi, dans la cour d\'un collège.';
const X = (i) => 24 + 46 * i, Y = (t) => -14 * t; let s = '';
for (let i = 0; i <= 11; i++) s += L(0, Y(i), 278, Y(i), { c: C.gris, w: i ? 0.6 : 2 }) + (i % 2 ? '' : T(-7, Y(i) + 5, 2 * i, { t: 13, a: 'end' }));
s += v.map((t, i) => (i ? L(X(i - 1), Y(v[i - 1]), X(i), Y(t), { c: C.bleu, w: 2.2 }) : '')).join('') + v.map((t, i) => rect(X(i) - 4, Y(t) - 4, 8, 8, { fond: C.bleu, f: 1, c: C.bleu }) + T(X(i), 19, `${J[i].slice(0, 3)}.`, { t: 13 })).join('');
figure = fig(`Courbe de la température à midi, en degrés Celsius. Axe vertical gradué de 2 en 2. ${J.map((j, i) => `${j} : ${2 * v[i]}`).join(' ; ')}.`, s + T(-26, Y(11) - 14, 'Température (°C)', { t: 13, a: 'start', g: 700 }));
P = ch([[`la température de ${J[x]} à midi`, 'On lit la hauteur du point.'], ['le jour où la température à midi a été la plus élevée', 'C\'est le jour du point le plus haut.'], [`l'écart entre les températures de ${J[x]} et de ${J[y]} à midi`, 'On lit deux points, puis on soustrait.']],
[[`la température de ${J[y]} à $8$ h`, 'On n\'a mesuré qu\'à midi.'], [`la quantité de pluie tombée ${J[x]}`, 'La courbe ne parle que de température.'], ['la température du dimanche à midi', 'Le relevé s\'arrête au samedi.'], [`le nombre d'heures de soleil de ${J[y]}`, 'La courbe ne parle que de température.']], nv);
}
return multi({
titre: 'Ce qu\'un diagramme permet de savoir', competence: 'Interpréter une représentation',
sujet: `${texte}${figure}`, question: 'Quelles informations peut-on trouver avec ce diagramme ?', propositions: P,
indice: quoi === 'courbe' ? 'Qu\'a-t-on mesuré ? À quelle heure, et quels jours ?' : 'Qu\'a-t-on demandé, et à qui ? Y a-t-il des nombres sur la figure ?', indice2: quoi === 'disque' ? 'Sans aucun nombre, un disque montre seulement des parts plus ou moins grandes.' : 'Pour chaque information, cherche où la lire sur la figure, ou comment la calculer.'
});
},
() => {
const S = sujet(4), E = [2, 5, 10, 20, 50];
const [v, H, s, i] = cherche(() => { const e = pick(E.slice(1)), d = e / pick([1, 2]), l = S.c.map(() => Math.round(d * rnd(3, 24))), m = rnd(8, 12); return [l, m, e, rnd(0, 3)]; },
([l, m, e, j]) => { const M = Math.max(...l), p = E[E.indexOf(e) - 1]; return l.every((x) => Number.isInteger(x) && x % (e / 2) === 0) && distincts(l) && M / e <= m && M / p > m && l[j] !== M && l[j] / e >= 1 && nets(l[j] / e, e, M / e, l[j], ...E.filter((z) => z !== e).map((z) => l[j] / z)); });
const M = Math.max(...v), h = v[i] / s, bas = E.filter((e) => e < s), haut = E.filter((e) => e > s), prec = bas[bas.length - 1];
return exo({
title: 'La meilleure échelle pour un diagramme', skill: 'Préparer la construction d\'un diagramme en barres',
statement: `Ce tableau présente ${S.quoi}.${tableau([['Catégorie', ...S.c], ['Effectif', ...v.map((x) => `$${x}$`)]])}On trace un diagramme en barres. Aucune barre ne doit dépasser $${H}$ cm. Pour $1$ cm, on peut prendre $${E.slice(0, 4).join('$, $')}$ ou $${E[4]}$ ${S.un}. On choisit l'échelle qui donne les barres **les plus hautes possible**.\n\nQuelle est alors la hauteur de la barre « ${S.c[i]} », en cm ?`, answer: rep(h),
hint1: 'Commence par trouver l\'échelle. Quelle barre risque de dépasser la première ?', hint2: `Le plus grand effectif est $${M}$. Divise-le par chaque échelle, de la plus petite à la plus grande, jusqu'à obtenir $${H}$ cm au plus.`,
solution: `On teste avec le plus grand effectif, $${M}$.\n• $1$ cm pour $${prec}$ : $${M} \\div ${prec} = ${nb(M / prec)}$ cm, c'est plus que $${H}$ cm.\n• $1$ cm pour $${s}$ : $${M} \\div ${s} = ${nb(M / s)}$ cm, cela convient.\n\nOn prend donc $1$ cm pour $${s}$ ${S.un}. La barre « ${S.c[i]} » mesure $${v[i]} \\div ${s} = ${nb(h)}$ cm.`,
fautes: [
{ a: String(s), m: 'C\'est l\'échelle. Il reste à calculer la hauteur de la barre demandée.' },
{ a: rep(M / s), m: 'C\'est la hauteur de la plus haute barre. Relis le nom de la barre demandée.' },
...bas.map((e) => ({ a: rep(v[i] / e), m: `As-tu pris $1$ cm pour $${e}$ ? Avec cette échelle, la plus haute barre dépasse $${H}$ cm.` })),
...haut.map((e) => ({ a: rep(v[i] / e), m: `As-tu pris $1$ cm pour $${e}$ ? Une autre échelle donne des barres plus hautes, sans dépasser $${H}$ cm.` })),
{ a: String(v[i]), m: 'C\'est l\'effectif. La hauteur dépend de l\'échelle choisie.' }]
});
}
],
4: [
() => {
const S = sujet(4), [h, u, i] = cherche(() => [S.c.map(() => rnd(1, 8)), rnd(2, 15), rnd(0, 3)], ([l, x, k]) => distincts(l) && !l.includes(1) && nets(x * l[k], l[k], x, som(l), som(l) * x / 4, l.filter((_, j) => j !== k).map((z) => z * x))), t = som(h) * u, n = Math.max(...h) + 1, r = h[i] * u;
return exo({
title: 'Le diagramme sans nombres', skill: 'Raisonner sur la graduation d\'un diagramme',
statement: `Ce diagramme représente ${S.quoi}. On a oublié d'écrire les nombres sur l'axe vertical, qui part de $0$. On sait seulement que l'effectif total est $${t}$.${barres(S.c, h, n, () => '', `Nombre ${de(S.un)}`, `Diagramme en barres sans nombres sur l'axe. Hauteurs des barres, en nombre de graduations : ${S.c.map((c, k) => `${c} ${h[k]}`).join(', ')}.`)}Quel est l'effectif de « ${S.c[i]} » ?`, answer: String(r),
hint1: 'Compte la hauteur de chaque barre, en graduations. Combien de graduations en tout, pour les quatre barres ?', hint2: `Les quatre barres réunies font $${som(h)}$ graduations, pour $${t}$ ${S.un}. Combien vaut une graduation ?`,
solution: `**Compter les graduations.** $${h.join(' + ')} = ${som(h)}$ graduations en tout.\n\n**Valeur d'une graduation.** $${t} \\div ${som(h)} = ${u}$ ${S.un}.\n\n**Conclure.** La barre « ${S.c[i]} » monte de $${h[i]}$ graduations : $${h[i]} \\times ${u} = ${r}$.`,
fautes: [
{ a: String(h[i]), m: 'C\'est la hauteur en graduations. Une graduation ne vaut pas $1$ : sers-toi de l\'effectif total.' },
{ a: String(u), m: 'C\'est la valeur d\'une seule graduation. Regarde la hauteur de la barre demandée.' },
{ a: String(som(h)), m: 'C\'est le nombre total de graduations. Compare-le à l\'effectif total.' },
{ a: rep(t / 4), m: 'Tu as partagé le total en quatre parts égales. Les barres n\'ont pas la même hauteur.' },
{ a: h.filter((x) => x !== h[i]).map((x) => String(x * u)), m: 'Ton calcul marche pour une autre barre. Relis le nom demandé.' }]
});
},
() => {
const S = sujet(3), n = pick([8, 10, 12]), [p, u, [a, b], tot] = cherche(() => { const x = rnd(1, n - 3), y = rnd(1, n - 2); return [[x, y, n - x - y], rnd(3, 15), tire([0, 1, 2], 2), Math.random() < 0.4]; }, ([l, w, [k, j], z]) => { const c = z ? n : l[j]; return l.every((x) => x > 0) && distincts(l) && l[k] > 1 && l[j] > 1 && nets(c * w, w, l[k] * w, l[k] * w + c - l[k], c * l[k] * w, (z ? l[j] : n) * w); });
const r = (tot ? n : p[b]) * u, know = p[a] * u;
return exo({
title: 'Un seul effectif pour tout le disque', skill: 'Raisonner sur les parts d\'un disque',
statement: `Ce diagramme représente ${S.quoi}. Le disque est partagé en $${n}$ parts égales.${disque(S.c.map((c, k) => [c, p[k]]), n, { traits: n, dit: `Diagramme circulaire partagé en ${n} parts égales. ${S.c.map((c, k) => `${c} : ${p[k]} ${pl(p[k], 'part')}`).join(' ; ')}.` })}L'effectif de « ${S.c[a]} » est $${know}$. ${tot ? 'Quel est l\'effectif total ?' : `Quel est l'effectif de « ${S.c[b]} » ?`}`, answer: String(r),
hint1: `Sur le disque, combien de parts égales voit-on pour « ${S.c[a]} » ?`, hint2: `$${p[a]}$ parts représentent $${know}$ ${S.un}. Que représente une seule part ?`,
solution: `« ${S.c[a]} » occupe $${p[a]}$ parts, qui représentent $${know}$ ${S.un}. Une part représente $${know} \\div ${p[a]} = ${u}$ ${S.un}.\n\n${tot ? `Le disque entier a $${n}$ parts : l'effectif total est $${n} \\times ${u} = ${r}$.` : `« ${S.c[b]} » occupe $${p[b]}$ ${pl(p[b], 'part')} : son effectif est $${p[b]} \\times ${u} = ${r}$.`}`,
fautes: [
{ a: String(u), m: 'C\'est la valeur d\'une seule part. Compte ensuite les parts dont tu as besoin.' },
{ a: String(know), m: 'C\'est l\'effectif donné par l\'énoncé. La question porte sur autre chose.' },
{ a: [String(know + (tot ? n : p[b]) - p[a])], m: 'As-tu ajouté ou retiré le nombre de parts ? Une part ne vaut pas $1$ : cherche d\'abord combien elle vaut.' },
{ a: String(tot ? n * know : p[b] * know), m: `L'effectif donné correspond à $${p[a]}$ parts, et non à une seule.` },
{ a: String(tot ? p[b] * u : n * u), m: tot ? 'C\'est l\'effectif d\'une autre catégorie. On demande celui du disque entier.' : 'C\'est l\'effectif total. On demande une seule catégorie.' }]
});
},
() => {
const [quoi, un] = pick([['Une fête de village compare ses visiteurs', 'visiteurs'], ['Un refuge pour animaux compare ses adoptions', 'adoptions'], ['Une école de musique compare ses inscriptions', 'inscriptions'], ['Une course à pied compare ses participants', 'participants']]);
const pas = pick([5, 10, 20, 25]), a = rnd(1, 3), x = rnd(2, a === 1 ? 5 : a === 2 ? 4 : 2), b = a * x, base = pas * rnd(5 * b, Math.min(9 * b + 6, Math.floor(980 / pas) - b)), A = base + a * pas, B = base + b * pas, d = B - A, an = rnd(2023, 2025);
const f = barres([String(an), String(an + 1)], [a, b], b + 1, (k) => base + k * pas, `Nombre ${/^[aeiou]/.test(un) ? 'd\'' : 'de '}${un}`, `Diagramme en barres. L'axe vertical ne part pas de 0 : il commence à ${base} et il est gradué de ${pas} en ${pas}. Le haut de la barre ${an} est à ${A}, celui de la barre ${an + 1} est à ${B}.`);
const q = (v, vrai, faux, p) => ({ t: v ? vrai : faux, v, p }), P = cherche(() => [
q(Math.random() < 0.5, `En $${an + 1}$, il y a eu $${d}$ ${un} de plus qu'en $${an}$.`, `En $${an + 1}$, il y a eu $${pick([b - a, d + pas, B - base].filter((z) => z !== d))}$ ${un} de plus qu'en $${an}$.`, `$${B} - ${A} = ${d}$.`),
q(Math.random() < 0.5, `Sur ce dessin, la barre de $${an + 1}$ est $${x}$ fois plus haute que l'autre.`, `Sur ce dessin, la barre de $${an + 1}$ est $${x > 2 && rnd(0, 1) ? x - 1 : x + 1}$ fois plus haute que l'autre.`, `Les barres montent de $${a}$ et de $${b}$ ${pl(b, 'graduation')} : $${a} \\times ${x} = ${b}$.`),
q(Math.random() < 0.4, `D'une année à l'autre, le nombre ${/^[aeiou]/.test(un) ? 'd\'' : 'de '}${un} a moins que doublé.`, `Il y a eu $${x}$ fois plus ${/^[aeiou]/.test(un) ? 'd\'' : 'de '}${un} en $${an + 1}$ qu'en $${an}$.`, `$2 \\times ${A} = ${nb(2 * A)}$, bien plus que $${B}$. L'axe commence à $${base}$ : les hauteurs ne sont pas proportionnelles aux nombres.`),
q(Math.random() < 0.5, `En $${an}$, il y a eu $${A}$ ${un}.`, `En $${an}$, il y a eu $${a * pas}$ ${un}.`, `Le haut de la barre est à $${A}$. L'axe commence à $${base}$, et non à $0$.`)
], (l) => l.some((z) => z.v) && l.some((z) => !z.v));
return multi({
titre: 'L\'axe qui ne part pas de zéro', competence: 'Garder un œil critique sur un diagramme',
sujet: `${quoi} de deux années.${f}`, question: 'Quelles phrases sont justes ?', propositions: melange(P),
indice: 'Quel nombre est écrit tout en bas de l\'axe ?', indice2: 'Lis les deux nombres sur l\'axe et compare-les entre eux. Ne compare pas seulement les hauteurs.'
});
},
() => {
const X = pick([
{ q: 'À la kermesse, un stand a vendu trois produits.', c: ['Crêpe', 'Gâteau', 'Jus'], n: 'Ventes', y: 'Quantité vendue', l: 'Prix (€)', v: () => [pick([1.5, 2, 2.5]), pick([1, 3]), pick([0.5, 1.2])], w: 'Quelle somme le stand a-t-il reçue, en € ?', u: ' €', g: [5, 10], a: 'produits vendus', s: 'des prix' },
{ q: 'Pendant un match de basket, une équipe a réussi des lancers francs, des tirs proches et des tirs lointains.', c: ['Franc', 'Proche', 'Lointain'], n: 'Paniers', y: 'Nombre de paniers', l: 'Points par panier', v: () => [1, 2, 3], w: 'Combien de points l\'équipe a-t-elle marqués ?', u: ' points', g: [2], a: 'paniers marqués', s: 'des points', r: 1 },
{ q: 'Un club de lecture achète des livres pour sa bibliothèque.', c: ['Roman', 'BD', 'Conte'], n: 'Livres', y: 'Nombre de livres', l: 'Prix (€)', v: () => [pick([6, 7, 8]), pick([11, 12, 13]), pick([4, 5, 9])], w: 'Combien le club paie-t-il en tout, en € ?', u: ' €', g: [2, 4], a: 'livres achetés', s: 'des prix' }]);
const [g, p, h] = cherche(() => [pick(X.g), X.v(), X.c.map(() => rnd(1, 7))], ([e, c, l]) => { const R = l.map((z, i) => z * e * c[i]), T = som(R); return distincts(l) && l.some((z) => z > 3) && nets(T, som(l) * e, som(c), som(c) * som(l) * e, T / e, R, R.map((z) => T - z)); }), N = h.map((z) => z * g), R = N.map((z, i) => Math.round(z * p[i] * 100) / 100), t = Math.round(som(R) * 100) / 100, deux = [0, 1, 2].map((k) => Math.round((t - R[k]) * 100) / 100);
return exo({
title: 'Croiser un diagramme et un tableau', skill: 'Résoudre un problème avec deux documents',
statement: `${X.q}${barres(X.c, h, Math.max(...h) + 1, (k) => k * g, X.y, `Diagramme en barres. Axe vertical gradué de ${g} en ${g}. ${X.c.map((c, i) => `${c} : ${N[i]}`).join(' ; ')}.`)}${tableau([['', ...X.c], [X.l, ...p.map((z) => `$${nb(z)}$`)]])}${X.w}`, answer: rep(t),
hint1: 'Que lit-on sur le diagramme ? Et dans le tableau ? Comment réunir les deux pour une seule catégorie ?', hint2: `Pour « ${X.c[0]} », le calcul est $${N[0]} \\times ${nb(p[0])}$. Fais de même pour les deux autres, puis additionne.`,
solution: `On lit les quantités sur le diagramme, gradué de $${g}$ en $${g}$, puis on multiplie :\n${X.c.map((c, i) => `• ${c} : $${N[i]} \\times ${nb(p[i])} = ${nb(R[i])}$`).join('\n')}\n\nOn additionne : $${R.map(nb).join(' + ')} = ${nb(t)}$.\n\nLe total est $${nb(t)}$${X.u}.`,
fautes: [
{ a: String(som(N)), m: `C'est le nombre total de ${X.a}. Ils n'ont pas tous la même valeur : regarde le tableau.` },
{ a: rep(Math.round(som(p) * 100) / 100), m: `Tu as additionné les nombres du tableau. Il faut aussi tenir compte des quantités lues sur le diagramme.` },
{ a: rep(Math.round(som(p) * som(N) * 100) / 100), m: 'As-tu multiplié le total des quantités par la somme du tableau ? Fais un calcul séparé pour chaque catégorie.' },
{ a: rep(Math.round(som(h.map((z, i) => z * p[i])) * 100) / 100), m: `As-tu compté chaque graduation pour $1$ ? Ici, l'axe va de $${g}$ en $${g}$.` },
{ a: R.map((z) => rep(z)), m: 'C\'est le résultat d\'une seule catégorie. Il faut réunir les trois.' },
{ a: deux.map((z) => rep(z)), m: 'As-tu oublié une catégorie ? Il y en a trois à additionner.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6D1"] = "19e2f1";
