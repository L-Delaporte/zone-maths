// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateOrg2(tier = 1, mastery = 0) {
return this._h3a_run('Org2', tier, mastery, {
1: ['L', 'freq1', 'bar1', 'med1', 'hist1'],
2: ['L', 'wmean2', 'medtab2', 'even2', 'hist2'],
3: ['L', 'medeven3', 'addval3', 'interp3', 'hist3'],
4: ['L', 'merge4', 'missing4', 'vf4', 'hist4']
});
},
_h3a_barSvg(labels, values, unitLabel = 'Effectif') {
const vmax = Math.max(...values);
const step = vmax <= 10 ? 1 : vmax <= 20 ? 2 : vmax <= 50 ? 5 : 10;
const top = Math.ceil(vmax / step) * step;
const bw = 34, gap = 16, left = 40, H = 190, bottom = 160, hTop = 20;
const W = left + labels.length * (bw + gap) + 10;
const Y = v => +(bottom - (v / top) * (bottom - hTop)).toFixed(1);
const ax = 'var(--text-main, #334155)';
let g = '';
for (let v = 0; v <= top; v += step) {
g += `<line x1="${left}" y1="${Y(v)}" x2="${W - 5}" y2="${Y(v)}" stroke="#cbd5e1" stroke-width="0.7"/>`;
g += `<text x="${left - 5}" y="${Y(v) + 3.5}" text-anchor="end" font-family="system-ui, sans-serif" font-size="10" fill="${ax}">${v}</text>`;
}
labels.forEach((lab, i) => {
const x = left + gap / 2 + i * (bw + gap);
g += `<rect x="${x}" y="${Y(values[i])}" width="${bw}" height="${(bottom - Y(values[i])).toFixed(1)}" fill="rgba(37, 99, 235, 0.55)" stroke="var(--primary, #2563eb)" stroke-width="1"/>`;
g += `<text x="${x + bw / 2}" y="${bottom + 14}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="${ax}">${lab}</text>`;
});
g += `<line x1="${left}" y1="${bottom}" x2="${W - 5}" y2="${bottom}" stroke="${ax}" stroke-width="1.3"/><line x1="${left}" y1="${bottom}" x2="${left}" y2="${hTop - 8}" stroke="${ax}" stroke-width="1.3"/>`;
g += `<text x="${left + 4}" y="${hTop - 10}" font-family="system-ui, sans-serif" font-size="10" fill="${ax}">${unitLabel}</text>`;
const dit = `Diagramme en barres. ${unitLabel} de chaque valeur : ${labels.map((l, i) => `${values[i]} pour ${l}`).join(', ')}.`;
return this._h3a_svgWrap(W, H, g, 380).replace('<svg ', () => `<svg role="img" aria-label="${dit}" `);
},
_h3a_histSvg(b, effs, xLabel, hide = -1) {
const shown = effs.filter((_, i) => i !== hide);
const vmax = Math.max(...shown);
const step = vmax > 20 && shown.every(e => e % 5 === 0) ? 5 : vmax > 14 && shown.every(e => e % 2 === 0) ? 2 : 1;
const top = Math.ceil(vmax / step) * step;
const every = top / step > 14 ? 2 : 1;
const k = effs.length, bw = 48, left = 40, H = 205, bottom = 160, hTop = 20;
const W = left + 12 + k * bw + 24;
const Y = v => +(bottom - (v / top) * (bottom - hTop)).toFixed(1);
const X = i => left + 12 + i * bw;
const ax = 'var(--text-main, #334155)', font = 'font-family="system-ui, sans-serif"';
let g = '';
for (let n = 0, v = 0; v <= top; n++, v += step) {
g += `<line x1="${left}" y1="${Y(v)}" x2="${W - 8}" y2="${Y(v)}" stroke="#cbd5e1" stroke-width="0.7"/>`;
if (n % every === 0) g += `<text x="${left - 5}" y="${Y(v) + 3.5}" text-anchor="end" ${font} font-size="10" fill="${ax}">${v}</text>`;
}
effs.forEach((e, i) => {
if (i === hide) {
g += `<text x="${X(i) + bw / 2}" y="${bottom - 8}" text-anchor="middle" ${font} font-size="16" font-weight="700" fill="#d97706">?</text>`;
} else {
g += `<rect x="${X(i)}" y="${Y(e)}" width="${bw}" height="${(bottom - Y(e)).toFixed(1)}" fill="rgba(37, 99, 235, 0.55)" stroke="var(--primary, #2563eb)" stroke-width="1"/>`;
}
});
b.forEach((v, i) => {
g += `<line x1="${X(i)}" y1="${bottom}" x2="${X(i)}" y2="${bottom + 4}" stroke="${ax}" stroke-width="1.1"/>`;
g += `<text x="${X(i)}" y="${bottom + 16}" text-anchor="middle" ${font} font-size="11" fill="${ax}">${v}</text> `;
});
g += `<line x1="${left}" y1="${bottom}" x2="${W - 8}" y2="${bottom}" stroke="${ax}" stroke-width="1.3"/><line x1="${left}" y1="${bottom}" x2="${left}" y2="${hTop - 8}" stroke="${ax}" stroke-width="1.3"/>`;
g += `<text x="${left + 4}" y="${hTop - 10}" ${font} font-size="10" fill="${ax}">Effectif</text>`;
g += `<text x="${X(k / 2)}" y="${bottom + 36}" text-anchor="middle" ${font} font-size="11" fill="${ax}">${xLabel}</text>`;
const dit = `Histogramme. ${xLabel}. ${effs.map((e, i) => `De ${b[i]} à ${b[i + 1]} : ${i === hide ? 'rectangle effacé' : `effectif ${e}`}`).join('. ')}.`;
return this._h3a_svgWrap(W, H, g, 400).replace('<svg ', () => `<svg role="img" aria-label="${dit}" `);
},
_h3a_Org2_table(head, vals, effs, effLabel = 'Effectif') {
return `$$\\begin{array}{|l|${vals.map(() => 'c').join('|')}|}\\hline \\text{${head}} & ${vals.map(v => this.formatDecimal(v)).join(' & ')} \\\\ \\hline \\text{${effLabel}} & ${effs.join(' & ')} \\\\ \\hline \\end{array}$$`;
},
_h3a_Org2_median(sorted) {
const n = sorted.length;
return n % 2 ? sorted[(n - 1) / 2] : this.roundNum((sorted[n / 2 - 1] + sorted[n / 2]) / 2);
},
_h3a_Org2_freq1(t) {
const N = this.randChoice([20, 25, 50]);
const k = this.randChoice([4, 5]);
const vals = this.randChoice([[0, 1, 2, 3, 4], ['A', 'B', 'C', 'D', 'E'], [1, 2, 3, 4, 5]]).slice(0, k);
let effs;
do { effs = []; let r = N; for (let i = 0; i < k - 1; i++) { const e = this.randInt(1, Math.max(1, Math.floor(r / 2))); effs.push(e); r -= e; } effs.push(r); } while (effs.some(e => e <= 0));
const i = this.randInt(0, k - 1);
const pct = effs[i] * 100 / N;
const ctx = typeof vals[0] === 'string' ? 'Réponse choisie' : vals[0] ? 'Note donnée au film' : 'Livres lus ce mois-ci';
const shown = typeof vals[0] === 'string' ? vals.map(v => `\\text{${v}}`) : vals;
return {
title: 'Calculer une fréquence en pourcentage',
statement: `On a interrogé ${N} élèves. Résultats :\n$$\\begin{array}{|l|${vals.map(() => 'c').join('|')}|}\\hline \\text{${ctx}} & ${shown.join(' & ')} \\\\ \\hline \\text{Effectif} & ${effs.join(' & ')} \\\\ \\hline \\end{array}$$\n**Quelle est la fréquence de la valeur « ${vals[i]} », en pourcentage ?** (nombre seul, sans le symbole %)`,
answer: `${this.roundNum(pct)}`,
hint1: `Divise l'effectif de la valeur « ${vals[i]} » par l'effectif total ${N}, puis multiplie par 100.`,
hint2: `Le quotient à calculer est $\\dfrac{${effs[i]}}{${N}}$ : écris-le sous forme décimale, puis multiplie par 100.`,
solution: `On divise l'effectif de la valeur « ${vals[i]} » par l'effectif total, puis on multiplie par $100$ :\n$$\\dfrac{${effs[i]}}{${N}} \\times 100 = ${this.formatDecimal(pct)}$$\n**Conclusion** : la fréquence est de ${this.formatDecimal(pct, { text: true })} %.`,
_v: { k: '3Org2.freq', e: effs[i], N }
};
},
_h3a_Org2_bar1(t) {
const start = this.randInt(8, 12);
const labels = [0, 1, 2, 3, 4, 5].map(i => start + i);
const effs = labels.map(() => this.randInt(1, 9));
const ask = this.randChoice(['N', 'mode']);
const mx = Math.max(...effs);
if (ask === 'mode' && (effs.filter(e => e === mx).length > 1 || effs[5] === mx || labels[effs.indexOf(mx)] === mx)) return this._h3a_Org2_bar1(t);
const N = effs.reduce((a, b) => a + b, 0);
const mode = labels[effs.indexOf(mx)];
return {
title: ask === 'N' ? 'Lire un diagramme en barres : effectif total' : 'Lire un diagramme en barres : valeur la plus fréquente',
statement: `Le diagramme ci-dessous donne les notes (sur 20) obtenues par les élèves d'une classe à un contrôle.${this._h3a_barSvg(labels, effs)}**${ask === 'N' ? 'Combien d\'élèves ont passé ce contrôle ?' : 'Quelle est la note obtenue par le plus grand nombre d\'élèves ?'}**`,
answer: `${ask === 'N' ? N : mode}`,
hint1: ask === 'N' ? 'Lis la hauteur de chaque barre (effectif de chaque note), puis additionne tous ces effectifs.' : 'Repère la barre la plus haute, puis lis la note écrite sous cette barre.',
hint2: ask === 'N' ? `Les deux premières barres donnent $${effs[0]} + ${effs[1]} = ${effs[0] + effs[1]}$ élèves. Ajoute les effectifs des quatre autres barres.` : `L'effectif le plus grand est $${mx}$ : cherche la barre de cette hauteur, puis lis la note écrite sous elle.`,
solution: ask === 'N' ? `Effectifs lus : $${effs.join(' + ')} = ${N}$.\n**Conclusion** : ${N} élèves ont passé le contrôle.` : `La barre la plus haute correspond à la note ${mode} (effectif ${mx}).\n**Conclusion** : la note la plus fréquente est ${mode}.`,
_v: { k: '3Org2.bar', labels, effs, ask }
};
},
_h3a_Org2_med1(t) {
const n = this.randChoice([5, 7, 9]);
let L; do { L = Array.from({ length: n }, () => this.randInt(2, 30)); } while (L[(n - 1) / 2] === this._h3a_Org2_median([...L].sort((a, b) => a - b)));
const S = [...L].sort((a, b) => a - b);
const med = this._h3a_Org2_median(S);
return {
title: 'Médiane d\'une série non rangée (effectif impair)',
statement: `Voici les distances (en km) parcourues à vélo par ${n} élèves pendant un week-end : $${L.join(' ~;~ ')}$.\n**Déterminer la médiane de cette série.**`,
answer: `${med}`,
hint1: 'Commence par ranger les valeurs dans l\'ordre croissant : la médiane ne se lit jamais sur une série non rangée.',
hint2: `L'effectif est $${n}$ : la médiane est la valeur de rang $\\dfrac{${n} + 1}{2} = ${(n + 1) / 2}$. Compte ${(n + 1) / 2} valeurs depuis le début de la série rangée.`,
solution: `Série rangée : $${S.join(' \\leq ')}$.\nL'effectif ${n} est impair : la médiane est la ${(n + 1) / 2}e valeur.\n**Conclusion** : la médiane est ${med} km.`,
_v: { k: '3Org2.med', L }
};
},
_h3a_Org2_wmean2(t) {
let vals, effs, N, S;
do {
const v0 = this.randInt(8, 14);
vals = [v0, v0 + 1, v0 + 2, v0 + 3, v0 + 4];
effs = vals.map(() => this.randInt(1, 8));
N = effs.reduce((a, b) => a + b, 0); S = vals.reduce((a, v, i) => a + v * effs[i], 0);
} while (!Number.isInteger(S * 100 / N) || S === vals[2] * N);
const m = this.roundNum(S / N);
return {
title: 'Moyenne pondérée par les effectifs',
statement: `Le tableau donne l'âge (en années) des participants à un stage :\n${this._h3a_Org2_table('Âge', vals, effs)}\n**Calculer l'âge moyen des participants.**`,
answer: `${m}`,
hint1: 'Multiplie chaque âge par son effectif, additionne ces produits, puis divise par l\'effectif total.',
hint2: "Rappel : moyenne $= \\dfrac{v_1 \\times n_1 + v_2 \\times n_2 + \\ldots}{n_1 + n_2 + \\ldots}$ où $n_i$ est l'effectif de la valeur $v_i$.",
solution: `**Effectif total** : $${effs.join(' + ')} = ${N}$.\n**Somme des produits** : $${vals.map((v, i) => `${v} \\times ${effs[i]}`).join(' + ')} = ${S}$.\n**Moyenne** : $\\dfrac{${S}}{${N}} = ${this.formatDecimal(m)}$.\n**Conclusion** : l'âge moyen est ${this.formatDecimal(m, { text: true })} ans.`,
_v: { k: '3Org2.wmean', vals, effs }
};
},
_h3a_Org2_medtab2(t, even = false) {
let vals, effs, N;
do {
const v0 = this.randInt(0, 3);
vals = [v0, v0 + 1, v0 + 2, v0 + 3, v0 + 4, v0 + 5];
effs = vals.map(() => this.randInt(1, 9));
N = effs.reduce((a, b) => a + b, 0);
} while ((N % 2 === 0) !== even || [vals[effs.indexOf(Math.max(...effs))], vals[0] + 2.5].includes(this._h3a_Org2_median(vals.flatMap((v, i) => Array(effs[i]).fill(v)))));
const S = []; vals.forEach((v, i) => { for (let k = 0; k < effs[i]; k++) S.push(v); });
const med = this._h3a_Org2_median(S);
const cum = []; effs.reduce((a, e) => { cum.push(a + e); return a + e; }, 0);
const r1 = even ? N / 2 : (N + 1) / 2;
return {
title: even ? 'Médiane d\'une série donnée par un tableau (effectif pair)' : 'Médiane d\'une série donnée par un tableau (effectif impair)',
statement: `Le tableau donne le nombre de buts marqués par une équipe lors de ses matchs :\n${this._h3a_Org2_table('Nombre de buts', vals, effs, 'Nombre de matchs')}\n**Déterminer la médiane du nombre de buts.**`,
answer: `${med}`,
hint1: even ? 'Calcule l\'effectif total, puis les effectifs cumulés croissants : repère les deux valeurs « du milieu ».' : 'Calcule l\'effectif total, puis les effectifs cumulés croissants pour repérer la valeur située au rang du milieu.',
hint2: "Rappel : pour $N$ impair, la médiane est la valeur de rang $\\dfrac{N + 1}{2}$ ; pour $N$ pair, c'est la moyenne des valeurs de rangs $\\dfrac{N}{2}$ et $\\dfrac{N}{2} + 1$.",
solution: `**Effectif total** : $N = ${effs.join(' + ')} = ${N}$.\n**Effectifs cumulés** : ${cum.join(' ; ')}.\n` + (even
? `$N$ est pair : on prend les valeurs de rangs ${r1} et ${r1 + 1}, qui sont ${S[r1 - 1]} et ${S[r1]} ; médiane $= \\dfrac{${S[r1 - 1]} + ${S[r1]}}{2} = ${this.formatDecimal(med)}$.`
: `$N$ est impair : la médiane est la valeur de rang ${r1}, c'est-à-dire ${med}.`) + `\n**Conclusion** : la médiane est ${this.formatDecimal(med, { text: true })} but${med > 1 ? 's' : ''}.`,
_v: { k: '3Org2.medtab', vals, effs }
};
},
_h3a_Org2_even2(t) {
const n = this.randChoice([6, 8, 10]);
let L, R; do { L = Array.from({ length: n }, () => this.randInt(5, 40)); R = [...L].sort((a, b) => a - b); } while (R[n / 2 - 1] === R[n / 2] || L[n / 2 - 1] + L[n / 2] === R[n / 2 - 1] + R[n / 2]);
const S = [...L].sort((a, b) => a - b);
const med = this._h3a_Org2_median(S);
return {
title: 'Médiane d\'une série non rangée (effectif pair)',
statement: `Voici les temps (en minutes) passés sur les écrans un mercredi par ${n} élèves : $${L.join(' ~;~ ')}$.\n**Déterminer la médiane de cette série.**`,
answer: `${med}`,
hint1: 'Range d\'abord les valeurs dans l\'ordre croissant. L\'effectif est pair : il y a deux valeurs au milieu.',
hint2: "Rappel : pour un effectif $N$ pair, la médiane est la moyenne des valeurs de rangs $\\dfrac{N}{2}$ et $\\dfrac{N}{2} + 1$ de la série rangée.",
solution: `Série rangée : $${S.join(' \\leq ')}$.\nValeurs de rangs ${n / 2} et ${n / 2 + 1} : ${S[n / 2 - 1]} et ${S[n / 2]}.\nMédiane : $\\dfrac{${S[n / 2 - 1]} + ${S[n / 2]}}{2} = ${this.formatDecimal(med)}$.\n**Conclusion** : la médiane est ${this.formatDecimal(med, { text: true })} min.`,
_v: { k: '3Org2.med', L }
};
},
_h3a_Org2_medeven3(t) {
return this._h3a_Org2_medtab2(t, true);
},
_h3a_Org2_addval3(t) {
const n = this.randInt(3, 7), m = this.randInt(9, 14), x = this.randInt(Math.max(0, m - 6), 20);
const S = n * m + x;
if (S % (n + 1) !== 0 || x === m) return this._h3a_Org2_addval3(t);
const m2 = S / (n + 1);
return {
title: 'Moyenne : retrouver une note manquante',
statement: `Après ${n} contrôles, la moyenne de Lina est de $${m}$ sur 20. Après un contrôle de plus, sa moyenne passe à $${m2}$ sur 20 (tous les contrôles ont le même coefficient).\n**Quelle note a-t-elle obtenue au dernier contrôle ?**`,
answer: `${x}`,
hint1: `Calcule le total des points avant le dernier contrôle (avec ${n} notes), puis le total nécessaire avec ${n + 1} notes ; la différence est la note cherchée.`,
hint2: "Rappel : somme des valeurs $=$ moyenne $\\times$ effectif.",
solution: `Total avant : $${n} \\times ${m} = ${n * m}$ points.\nTotal après : $${n + 1} \\times ${m2} = ${S}$ points.\nNote du dernier contrôle : $${S} - ${n * m} = ${x}$.\n**Conclusion** : Lina a obtenu ${x} sur 20.`,
_v: { k: '3Org2.addval', n, m, m2 }
};
},
_h3a_Org2_interp3(t) {
let L, mean;
const froid = this.randChoice([0.2, 0.3, 0.7, 0.8]);
do { L = []; for (let i = 0; i < 10; i++) L.push(Math.random() < froid ? this.randInt(8, 14) : this.randInt(15, 24)); mean = L.reduce((a, b) => a + b, 0) / 10; } while (L.includes(mean) || L.filter(v => v > mean).length === 5);
const above = L.filter(v => v > mean).length;
return {
title: 'Interpréter une série : comparaison à la moyenne',
statement: `Températures maximales (en °C) relevées pendant 10 jours : $${L.join(' ~;~ ')}$.\n**Pendant quel pourcentage de ces 10 jours la température maximale a-t-elle été strictement supérieure à la moyenne de la série ?** (nombre seul, sans le symbole %)`,
answer: `${above * 10}`,
hint1: 'Calcule d\'abord la moyenne des 10 températures, puis compte les jours où la température la dépasse.',
hint2: "Rappel : moyenne $= \\dfrac{\\text{somme des valeurs}}{\\text{effectif total}}$ ; pourcentage $= \\dfrac{\\text{effectif concerné}}{\\text{effectif total}} \\times 100$.",
solution: `Somme : $${L.join(' + ')} = ${L.reduce((a, b) => a + b, 0)}$ ; moyenne : $${L.reduce((a, b) => a + b, 0)} \\div 10 = ${this.formatDecimal(mean)}$ °C.\nValeurs strictement supérieures : ${L.filter(v => v > mean).join(' ; ') || 'aucune'}, soit ${above} jours sur 10.\n**Conclusion** : $\\dfrac{${above}}{10} \\times 100 = ${above * 10}$, donc ${above * 10} % des jours.`,
_v: { k: '3Org2.interp', L }
};
},
_h3a_Org2_merge4(t) {
let a, b, ma, mb, m;
do { a = this.randInt(15, 30); b = this.randInt(15, 30); ma = this.randInt(90, 150) / 10; mb = this.randInt(90, 150) / 10; m = (a * ma + b * mb) / (a + b); }
while (!Number.isInteger(this.roundNum(m * 100)) || ma === mb || a === b);
m = this.roundNum(m);
return {
title: 'Défi : moyenne de deux groupes réunis',
statement: `Au brevet blanc, les ${a} élèves de 3e A ont obtenu une moyenne de $${this.formatDecimal(ma)}$ sur 20 et les ${b} élèves de 3e B une moyenne de $${this.formatDecimal(mb)}$ sur 20.\n**Quelle est la moyenne de l'ensemble des élèves des deux classes ?** (ne pas arrondir)`,
answer: `${m}`,
hint1: 'Attention, ce n\'est pas la moyenne des deux moyennes : les classes n\'ont pas le même effectif. Calcule le total des points de chaque classe.',
hint2: "Rappel : somme des notes $=$ moyenne $\\times$ effectif ; moyenne globale $= \\dfrac{\\text{total des points}}{\\text{effectif total}}$.",
solution: `Total 3e A : $${a} \\times ${this.formatDecimal(ma)} = ${this.formatDecimal(this.roundNum(a * ma))}$ ; total 3e B : $${b} \\times ${this.formatDecimal(mb)} = ${this.formatDecimal(this.roundNum(b * mb))}$.\nMoyenne globale : $\\dfrac{${this.formatDecimal(this.roundNum(a * ma))} + ${this.formatDecimal(this.roundNum(b * mb))}}{${a} + ${b}} = ${this.formatDecimal(m)}$.\n**Conclusion** : la moyenne des deux classes est ${this.formatDecimal(m, { text: true })} sur 20.`,
_v: { k: '3Org2.merge', a, b, ma, mb }
};
},
_h3a_Org2_missing4(t) {
let vals, effs, j, x, m;
do {
vals = [1, 2, 3, 4, 5]; effs = vals.map(() => this.randInt(2, 9));
j = this.randInt(0, 4); x = effs[j];
const N = effs.reduce((a, b) => a + b, 0), S = vals.reduce((a, v, i) => a + v * effs[i], 0);
m = S / N;
} while (!Number.isInteger(m * 10) || vals[j] === m);
const shown = effs.map((e, i) => (i === j ? 'x' : e));
const N0 = effs.reduce((a, b, i) => a + (i === j ? 0 : b), 0), S0 = vals.reduce((a, v, i) => a + (i === j ? 0 : v * effs[i]), 0);
return {
title: 'Défi : effectif manquant',
statement: `Une enquête porte sur le nombre de pièces des logements d'un immeuble :\n${this._h3a_Org2_table('Nombre de pièces', vals, shown, 'Nombre de logements')}\nLe nombre moyen de pièces par logement est $${this.formatDecimal(m)}$. **Combien vaut $x$ ?**`,
answer: `${x}`,
hint1: `Exprime la somme des produits et l'effectif total en fonction de $x$, puis écris que leur quotient vaut $${this.formatDecimal(m)}$.`,
hint2: "Rappel : moyenne $= \\dfrac{\\text{somme des valeurs} \\times \\text{effectifs}}{\\text{effectif total}}$ ; si $\\dfrac{A}{B} = m$, alors $A = m \\times B$.",
solution: `Somme des produits : $${S0} + ${this.formatCoef(vals[j])}x$ ; effectif total : $${N0} + x$.\n$$\\dfrac{${S0} + ${this.formatCoef(vals[j])}x}{${N0} + x} = ${this.formatDecimal(m)} \\iff ${S0} + ${this.formatCoef(vals[j])}x = ${this.formatDecimal(this.roundNum(m * N0))} + ${this.formatDecimal(m)}x$$\nDonc $${this.formatCoef(this.roundNum(vals[j] - m))}x = ${this.formatDecimal(this.roundNum(m * N0 - S0))}$${this.roundNum(vals[j] - m) === 1 ? '' : ` et $x = ${x}$`}.\n**Conclusion** : $x = ${x}$.`,
_v: { k: '3Org2.missing', vals, effs: shown, j, m }
};
},
_h3a_Org2_histCtx(noZero = false) {
const C = this.randChoice([
{ who: 'élèves', cb: "d'élèves", grp: "d'un groupe d'élèves", gr: 'une taille', gn: 'la taille', f: 'e', unit: 'cm', en: 'en cm', xL: 'Taille (en cm)', starts: [145, 150, 155], amps: [5] },
{ who: 'élèves', cb: "d'élèves", grp: "d'un groupe d'élèves", gr: 'un temps de trajet', gn: 'le temps de trajet', f: '', unit: 'min', en: 'en minutes', xL: 'Temps de trajet (en min)', starts: [0, 5, 10], amps: [5, 10] },
{ who: 'coureurs', cb: 'de coureurs', grp: 'd\'un groupe de coureurs', gr: 'un temps de course', gn: 'le temps de course', f: '', unit: 'min', en: 'en minutes', xL: 'Temps de course (en min)', starts: [20, 25, 30], amps: [5, 10, 15] },
{ who: 'adhérents', cb: "d'adhérents", grp: "d'un groupe d'adhérents", gr: 'un âge', gn: "l'âge", f: '', unit: 'ans', en: 'en années', xL: 'Âge (en années)', starts: [10, 20], amps: [10] },
{ who: 'colis', cb: 'de colis', grp: "d'un lot de colis", gr: 'une masse', gn: 'la masse', f: 'e', unit: 'kg', en: 'en kg', xL: 'Masse (en kg)', starts: [0, 5, 10], amps: [2, 4, 5] }
]);
const amp = this.randChoice(C.amps);
const starts = noZero ? C.starts.filter(s => s > 0) : C.starts;
return { ...C, amp, start: this.randChoice(starts) };
},
_h3a_Org2_bornes(C, k) {
return Array.from({ length: k + 1 }, (_, i) => C.start + i * C.amp);
},
_h3a_Org2_classTex(b, i) {
return `[${b[i]} ; ${b[i + 1]}[`;
},
_h3a_Org2_classTable(b, effs, head) {
const cols = effs.map((_, i) => this._h3a_Org2_classTex(b, i));
return `$$\\begin{array}{|l|${cols.map(() => 'c').join('|')}|}\\hline \\text{${head}} & ${cols.join(' & ')} \\\\ \\hline \\text{Effectif} & ${effs.join(' & ')} \\\\ \\hline \\end{array}$$`;
},
_h3a_Org2_partition(N, k, unit, maxVal) {
let effs;
do {
effs = [];
let r = N / unit;
for (let i = 0; i < k - 1; i++) {
const e = this.randInt(1, Math.max(1, Math.floor(2 * r / (k - i))));
effs.push(e * unit);
r -= e;
}
effs.push(r * unit);
} while (effs.some(e => e < unit || e > maxVal));
return effs;
},
_h3a_Org2_hist1(t) {
const C = this._h3a_Org2_histCtx();
const k = this.randChoice([4, 5]);
const b = this._h3a_Org2_bornes(C, k);
const effs = b.slice(1).map(() => this.randInt(2, 12));
const i = this.randInt(0, k - 1);
const cl = j => `$${this._h3a_Org2_classTex(b, j)}$`;
const fig = this._h3a_histSvg(b, effs, C.xL);
const intro = `L'histogramme ci-dessous donne la répartition ${C.grp} selon ${C.gn}.${fig}`;
if (this.randInt(1, 3) === 1) {
return {
title: 'Lire un histogramme : amplitude des classes',
statement: `${intro}**Quelle est l'amplitude des classes, ${C.en} ?** (nombre seul)`,
answer: `${C.amp}`,
hint1: "L'amplitude d'une classe est l'écart entre ses deux bornes.",
hint2: `Prends la première classe, ${cl(0)} : calcule sa borne de droite moins sa borne de gauche.`,
solution: `Les classes ont toutes la même amplitude. Pour la première : $${b[1]} - ${b[0]} = ${C.amp}$.\n**Conclusion** : l'amplitude des classes est ${C.amp} ${C.unit}.`,
_v: { k: '3Org2.hist', ask: 'amp', b, effs }
};
}
return {
title: "Lire un histogramme : effectif d'une classe",
statement: `${intro}**Combien ${C.cb} ont ${C.gr} dans la classe ${cl(i)} ?**`,
answer: `${effs[i]}`,
hint1: `Repère sur l'axe horizontal le rectangle posé entre les bornes ${b[i]} et ${b[i + 1]}.`,
hint2: "Lis sur l'axe vertical la hauteur de ce rectangle : elle donne l'effectif de la classe.",
solution: `Le rectangle situé entre les graduations ${b[i]} et ${b[i + 1]} a pour hauteur ${effs[i]}.\n**Conclusion** : la classe ${cl(i)} contient ${effs[i]} ${C.who}.`,
_v: { k: '3Org2.hist', ask: 'eff', b, effs, i }
};
},
_h3a_Org2_hist2(t) {
const C = this._h3a_Org2_histCtx();
const k = this.randChoice([4, 5]);
const b = this._h3a_Org2_bornes(C, k);
const N = this.randChoice([20, 25, 50]);
const effs = this._h3a_Org2_partition(N, k, N === 50 ? 2 : 1, N === 50 ? 28 : 14);
const i = this.randInt(0, k - 1);
const ask = this.randChoice(['N', 'pct', 'low', 'high']);
const cl = j => `$${this._h3a_Org2_classTex(b, j)}$`;
const fig = this._h3a_histSvg(b, effs, C.xL);
if (ask === 'N') {
const effs = b.slice(1).map(() => this.randInt(2, 12)), N = effs.reduce((x, y) => x + y, 0), fig = this._h3a_histSvg(b, effs, C.xL);
return {
title: 'Lire un histogramme : effectif total',
statement: `L'histogramme ci-dessous donne la répartition ${C.grp} selon ${C.gn}.${fig}**Combien ${C.cb} sont représentés ?**`,
answer: `${N}`,
hint1: "Lis la hauteur de chaque rectangle : c'est l'effectif de la classe correspondante.",
hint2: "L'effectif total est la somme des effectifs de toutes les classes.",
solution: `Effectifs lus : $${effs.join(' + ')} = ${N}$.\n**Conclusion** : ${N} ${C.who} sont représentés.`,
_v: { k: '3Org2.hist', ask, b, effs }
};
}
const intro = `L'histogramme ci-dessous donne la répartition de ${N} ${C.who} selon ${C.gn}.${fig}`;
if (ask === 'pct') {
const p = effs[i] * 100 / N;
return {
title: "Histogramme : fréquence d'une classe",
statement: `${intro}**Quelle est la fréquence de la classe ${cl(i)}, en pourcentage ?** (nombre seul, sans le symbole %)`,
answer: `${p}`,
hint1: "Lis l'effectif de cette classe, divise-le par l'effectif total, puis multiplie par 100.",
hint2: `L'effectif total est ${N} : il reste à lire la hauteur du rectangle compris entre ${b[i]} et ${b[i + 1]}.`,
solution: `L'effectif de la classe ${cl(i)} est ${effs[i]}.\n$$\\dfrac{${effs[i]}}{${N}} \\times 100 = ${p}$$\n**Conclusion** : la fréquence de cette classe est de ${p} %.`,
_v: { k: '3Org2.hist', ask, b, effs, i }
};
}
if (ask === 'low') {
const j = this.randInt(2, k - 1);
const sel = effs.slice(0, j), S = sel.reduce((x, y) => x + y, 0);
return {
title: 'Histogramme : regrouper des classes',
statement: `${intro}**Combien ${C.cb} ont ${C.gr} strictement inférieur${C.f} à ${b[j]} ${C.unit} ?**`,
answer: `${S}`,
hint1: `Repère les classes dont la borne de droite est inférieure ou égale à ${b[j]}, puis additionne leurs effectifs.`,
hint2: `Les rectangles à prendre sont ceux situés à gauche de la graduation ${b[j]}.`,
solution: `Les valeurs strictement inférieures à ${b[j]} sont dans les classes ${sel.map((_, c) => cl(c)).join(', ')}.\nEffectifs : $${sel.join(' + ')} = ${S}$.\n**Conclusion** : ${S} ${C.who} sont concernés.`,
_v: { k: '3Org2.hist', ask, b, effs, B: b[j] }
};
}
const j = this.randInt(1, k - 2);
const sel = effs.slice(j), S = sel.reduce((x, y) => x + y, 0);
return {
title: 'Histogramme : regrouper des classes',
statement: `${intro}**Combien ${C.cb} ont ${C.gr} supérieur${C.f} ou égal${C.f} à ${b[j]} ${C.unit} ?**`,
answer: `${S}`,
hint1: `Repère les classes dont la borne de gauche est supérieure ou égale à ${b[j]}, puis additionne leurs effectifs.`,
hint2: `Les rectangles à prendre sont ceux situés à droite de la graduation ${b[j]}.`,
solution: `Les valeurs supérieures ou égales à ${b[j]} sont dans les classes ${sel.map((_, c) => cl(j + c)).join(', ')}.\nEffectifs : $${sel.join(' + ')} = ${S}$.\n**Conclusion** : ${S} ${C.who} sont concernés.`,
_v: { k: '3Org2.hist', ask, b, effs, B: b[j] }
};
},
_h3a_Org2_hist3(t) {
const C = this._h3a_Org2_histCtx(true);
const k = 4;
const b = this._h3a_Org2_bornes(C, k);
const cl = j => `$${this._h3a_Org2_classTex(b, j)}$`;
if (this.randInt(1, 3) === 1) {
const effs = b.slice(1).map(() => this.randInt(2, 14));
const q = this.randChoice([2, 4, 5]);
const i = this.randInt(0, k - 1);
const h = effs[i] / q;
return {
title: "Construire un histogramme : hauteur d'un rectangle",
statement: `Le tableau donne la répartition ${C.grp} selon ${C.gn} (${C.en}) :\n${this._h3a_Org2_classTable(b, effs, 'Classe')}\nPour tracer l'histogramme de cette série, on représente ${q} ${C.who} par une hauteur de 1 cm.\n**Quelle hauteur, en cm, doit avoir le rectangle de la classe ${cl(i)} ?**`,
answer: this.formatDecimal(h, { text: true }),
hint1: "Dans un histogramme à classes de même amplitude, la hauteur d'un rectangle est proportionnelle à l'effectif de la classe.",
hint2: `Lis dans le tableau l'effectif de la classe ${cl(i)}, puis divise-le par ${q}.`,
solution: `L'effectif de la classe ${cl(i)} est ${effs[i]} et 1 cm représente ${q} ${C.who}.\n$$\\dfrac{${effs[i]}}{${q}} = ${this.formatDecimal(h)}$$\n**Conclusion** : le rectangle doit avoir une hauteur de ${this.formatDecimal(h, { text: true })} cm.`,
_v: { k: '3Org2.hist', ask: 'height', e: effs[i], q }
};
}
const i = this.randInt(0, k - 2);
const effs = b.slice(1).map(() => this.randInt(2, 5));
const raw = [];
effs.forEach((e, c) => {
for (let m = 0; m < e; m++) raw.push((c === i || c === i + 1) && m === 0 ? b[c] : this.randInt(b[c], b[c + 1] - 1));
});
const L = this.shuffle(raw);
const lo = b[i], hi = b[i + 1];
const sel = raw.filter(x => x >= lo && x < hi).sort((x, y) => x - y);
return {
title: 'Construire un histogramme : compter dans une classe',
statement: `On a relevé ${C.gn} (${C.en}) de ${L.length} ${C.who} :\n${L.join(' ; ')}.\nPour construire un histogramme, on regroupe ces valeurs en classes d'amplitude ${C.amp} : ${effs.map((_, c) => cl(c)).join(', ')}.\n**Quel est l'effectif de la classe ${cl(i)} ?**`,
answer: `${sel.length}`,
hint1: `Une valeur $x$ appartient à la classe ${cl(i)} si $${lo} \\le x < ${hi}$ : la borne de gauche est incluse, la borne de droite est exclue.`,
hint2: `Attention à la valeur ${hi} : elle n'appartient pas à cette classe, mais à la suivante.`,
solution: `Les valeurs $x$ telles que $${lo} \\le x < ${hi}$ sont : ${sel.join(' ; ')}, soit ${sel.length} valeurs.\nLa valeur ${hi} est rangée dans la classe suivante.\n**Conclusion** : l'effectif de la classe ${cl(i)} est ${sel.length}.`,
_v: { k: '3Org2.hist', ask: 'count', L, lo, hi }
};
},
_h3a_Org2_hist4(t) {
const C = this._h3a_Org2_histCtx();
const ask = this.randChoice(['miss', 'miss', 'pctHigh', 'prop']);
if (ask === 'prop') {
const [s, e1s] = this.randChoice([[0.5, [4, 6, 8, 10]], [0.2, [5, 10, 15]], [0.25, [4, 8, 12]]]);
const e1 = this.randChoice(e1s), h1 = this.roundNum(e1 * s);
const e2 = this.randInt(3, 14, [e1]), h2 = this.roundNum(e2 * s);
const fd = (x, o) => this.formatDecimal(x, o);
return {
title: 'Construire un histogramme : respecter la proportionnalité',
statement: `Dans un histogramme à classes de même amplitude, le rectangle d'une classe de ${e1} ${C.who} a une hauteur de ${fd(h1, { text: true })} cm.\n**Sur le même histogramme, quelle hauteur, en cm, doit avoir le rectangle d'une classe de ${e2} ${C.who} ?**`,
answer: fd(h2, { text: true }),
hint1: "Les hauteurs des rectangles sont proportionnelles aux effectifs des classes : cherche la hauteur qui correspond à un effectif de 1.",
hint2: `Pour un effectif de 1, la hauteur est $\\dfrac{${fd(h1)}}{${e1}}$ cm. Il reste à multiplier par ${e2}.`,
solution: `Les hauteurs sont proportionnelles aux effectifs. Pour un effectif de 1 : $\\dfrac{${fd(h1)}}{${e1}} = ${fd(s)}$ cm.\n$$${fd(s)} \\times ${e2} = ${fd(h2)}$$\n**Conclusion** : le rectangle doit avoir une hauteur de ${fd(h2, { text: true })} cm.`,
_v: { k: '3Org2.hist', ask, e1, h1, e2 }
};
}
const k = this.randChoice([4, 5]);
const b = this._h3a_Org2_bornes(C, k);
const N = this.randChoice([20, 25, 50]);
const effs = this._h3a_Org2_partition(N, k, N === 50 ? 2 : 1, N === 50 ? 28 : 14);
const cl = j => `$${this._h3a_Org2_classTex(b, j)}$`;
if (ask === 'miss') {
const i = this.randInt(0, k - 1);
const others = effs.filter((_, j) => j !== i), S = others.reduce((x, y) => x + y, 0);
return {
title: 'Histogramme : retrouver un rectangle effacé',
statement: `L'histogramme ci-dessous donne la répartition de ${N} ${C.who} selon ${C.gn}. Le rectangle de la classe ${cl(i)} a été effacé.${this._h3a_histSvg(b, effs, C.xL, i)}**Quel est l'effectif de la classe ${cl(i)} ?**`,
answer: `${effs[i]}`,
hint1: `La somme des effectifs de toutes les classes est égale à l'effectif total, ${N}.`,
hint2: `Additionne les effectifs lus sur les rectangles visibles, puis soustrais ce résultat de ${N}.`,
solution: `Somme des effectifs lus : $${others.join(' + ')} = ${S}$.\nEffectif de la classe ${cl(i)} : $${N} - ${S} = ${N - S}$.\n**Conclusion** : l'effectif de la classe ${cl(i)} est ${N - S}.`,
_v: { k: '3Org2.hist', ask, b, effs, i, N }
};
}
const j = this.randInt(1, k - 2);
const sel = effs.slice(j), S = sel.reduce((x, y) => x + y, 0), p = S * 100 / N;
return {
title: 'Histogramme : pourcentage sur plusieurs classes',
statement: `L'histogramme ci-dessous donne la répartition de ${N} ${C.who} selon ${C.gn}.${this._h3a_histSvg(b, effs, C.xL)}**Quel pourcentage de ces ${C.who} ont ${C.gr} supérieur${C.f} ou égal${C.f} à ${b[j]} ${C.unit} ?** (nombre seul, sans le symbole %)`,
answer: `${p}`,
hint1: `Additionne les effectifs des classes situées à droite de la graduation ${b[j]}, puis calcule la part qu'ils représentent dans l'effectif total.`,
hint2: `La première classe à prendre est ${cl(j)} et l'effectif total est ${N}.`,
solution: `Effectif des classes concernées : $${sel.join(' + ')} = ${S}$.\n$$\\dfrac{${S}}{${N}} \\times 100 = ${p}$$\n**Conclusion** : ${p} % de ces ${C.who} sont concernés.`,
_v: { k: '3Org2.hist', ask, b, effs, B: b[j] }
};
},
_h3a_Org2_vf4(t) {
const k = this.randInt(2, 6);
const L = [
[`Si on ajoute ${k} points à toutes les notes d'une série, la moyenne augmente de ${k} points.`, true, `Chaque valeur augmente de ${k}, donc la somme augmente de ${k} fois l'effectif ; en divisant par l'effectif, la moyenne augmente de ${k}.`],
[`Si on ajoute ${k} points à toutes les notes d'une série, l'étendue augmente de ${k} points.`, false, `La plus grande et la plus petite valeur augmentent toutes les deux de ${k} : leur différence (l'étendue) ne change pas.`],
['Si on remplace la plus grande valeur d\'une série (d\'au moins trois valeurs) par une valeur encore plus grande, la médiane change.', false, "La médiane ne dépend que des valeurs du milieu de la série rangée : la plus grande valeur reste en dernière position, la médiane est inchangée (contrairement à la moyenne)."],
['La moyenne d\'une série est toujours l\'une des valeurs de la série.', false, "Contre-exemple : la série 1 ; 2 a pour moyenne 1,5, qui n'est pas une valeur de la série."],
['Au moins la moitié des valeurs d\'une série sont inférieures ou égales à sa médiane.', true, "C'est la définition de la médiane : elle partage la série rangée en deux groupes de même effectif."],
[`Si on multiplie toutes les valeurs d'une série par ${k}, la moyenne est multipliée par ${k}.`, true, `La somme des valeurs est multipliée par ${k} et l'effectif ne change pas, donc la moyenne est multipliée par ${k}.`],
['Deux séries qui ont la même moyenne ont forcément la même médiane.', false, "Contre-exemple : 1 ; 2 ; 9 (moyenne 4, médiane 2) et 3 ; 4 ; 5 (moyenne 4, médiane 4)."],
[`Si on ajoute ${k} points à toutes les notes d'une série, la médiane augmente de ${k} points.`, true, `Toutes les notes augmentent de ${k}, donc leur ordre ne change pas : les notes du milieu restent au milieu, avec ${k} points de plus.`],
[`Si on multiplie toutes les valeurs d'une série par ${k}, l'étendue est multipliée par ${k}.`, true, `La plus grande et la plus petite valeur sont toutes les deux multipliées par ${k} : leur différence (l'étendue) l'est aussi.`],
['La moyenne d\'une série est toujours comprise entre sa plus petite et sa plus grande valeur.', true, "Si on remplace chaque valeur par la plus grande, la somme ne diminue pas : la moyenne ne dépasse donc pas la plus grande valeur. De même, elle n'est pas au-dessous de la plus petite."],
['Dans toute série, la moitié des valeurs sont au-dessus de la moyenne.', false, "Contre-exemple : la série 1 ; 2 ; 9 a pour moyenne 4, et une seule de ses trois valeurs est au-dessus. C'est la médiane, et non la moyenne, qui est au milieu de la série rangée."]
];
const i = this.randInt(0, L.length - 1);
const [aff, truth, why] = L[i];
return {
title: 'Défi : vrai ou faux en statistiques',
statement: `**Affirmation** : « ${aff} »\nCette affirmation est-elle vraie ou fausse ? (Répondre par vrai ou faux ; justifier sur une feuille par un raisonnement ou un contre-exemple.)`,
answer: truth ? 'vrai' : 'faux',
placeholder: 'vrai ou faux',
hint1: 'Teste l\'affirmation sur une petite série de ton choix (trois ou quatre valeurs simples), puis cherche à comprendre pourquoi le résultat est général… ou trouve un contre-exemple.',
hint2: "Rappel : moyenne $= \\dfrac{\\text{somme}}{\\text{effectif}}$ ; médiane : valeur du milieu de la série rangée ; étendue $=$ plus grande valeur $-$ plus petite valeur.",
solution: `${why}\n**Conclusion** : l'affirmation est **${truth ? 'vraie' : 'fausse'}**.`,
_v: { k: '3Org2.vf', i }
};
},
_h3a_origOrg2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const vtype = this.randChoice(['moyenne', 'etendue']);
if (vtype === 'moyenne') {
const target = this.randInt(9, 16);
let d1, d2, d3, d4, e;
do { [d1, d2, d3] = [0, 0, 0].map(() => this.randInt(-4, 4)); d4 = -(d1 + d2 + d3); e = [d1, d2, d3, d4].sort((a, b) => a - b); } while (target + e[3] > 20 || target + e[0] < 1 || e[0] + e[3] === 0);
const v1 = target + d1;
const v2 = target + d2;
const v3 = target + d3;
const v4 = target + d4;
const vals = [v1, v2, v3, v4];
return {
chapterId: 'Org2',
tier: 1,
title: "Calcul de la moyenne simple",
h2: `La somme des 4 notes vaut $${vals.reduce((a, b) => a + b, 0)}$. Il reste à la diviser par le nombre de notes.`,
statement: `Voici la liste des notes obtenues par un élève : $${vals.join('~;~')}$.\n**Calculer la note moyenne de cet élève.**`,
type: 'exact',
answer: String(target),
hint1: `Calcule la somme des 4 notes ($${vals.join(' + ')}$) puis divise par le nombre total de notes ($4$).`,
solution: `$$\\bar{x} = \\frac{${vals.join(' + ')}}{4} = \\frac{${vals.reduce((a, b) => a + b, 0)}}{4} = ${target}$$`
};
} else {
const minVal = this.randInt(4, 9);
const maxVal = minVal + this.randInt(8, 14);
const mid1 = this.randInt(minVal + 1, maxVal - 1);
const mid2 = this.randInt(minVal + 1, maxVal - 1);
const mid3 = this.randInt(minVal + 1, maxVal - 1);
let vals; do { vals = this.shuffle([minVal, mid1, mid2, mid3, maxVal]); } while (Math.abs(vals[4] - vals[0]) === maxVal - minVal);
const etendue = maxVal - minVal;
return {
chapterId: 'Org2',
tier: 1,
title: "Étendue d'une série statistique",
h2: `La plus petite température relevée est $${minVal}^\\circ\\text{C}$. Repère la plus grande, puis calcule leur différence.`,
statement: `Voici les températures relevées pendant cinq jours : $${vals.join('^\\circ\\text{C}~;~')}^\\circ\\text{C}$.\n**Quelle est l'étendue de cette série statistique ?**`,
type: 'exact',
answer: String(etendue),
hint1: "L'étendue est la différence entre la plus grande valeur et la plus petite valeur de la série.",
solution: `$$\\text{Étendue} = \\text{Valeur maximale} - \\text{Valeur minimale} = ${maxVal} - ${minVal} = ${etendue}$$`
};
}
} else if (t === 2) {
const vtype = this.randChoice(['mediane_odd', 'mediane_even']);
const N = vtype === 'mediane_odd' ? this.randChoice([5, 7, 9, 11]) : this.randChoice([6, 8, 10, 12]);
const [ctx, lo, hi, e] = this.randChoice([
['notes sur 20 obtenues par un élève', 4, 20, 'e'], ['températures relevées à midi (en °C)', -3, 25, 'e'],
['nombres de buts marqués par une équipe à chaque match', 0, 7, ''], ['tailles de plants de tomates (en cm)', 15, 60, 'e'],
['temps de trajet domicile-collège de quelques élèves (en minutes)', 5, 45, ''], ['nombres de SMS envoyés dans la journée', 0, 40, '']
]);
const p = x => (x < 0 ? `(${x})` : x);
const sorted = Array.from({ length: N }, () => this.randInt(lo, hi)).sort((a, b) => a - b);
const rang = this.randInt(0, 1) === 1, centre = l => l[Math.floor((N - 1) / 2)] + l[Math.floor(N / 2)];
let shown = sorted; if (!rang) for (let k = 0; k < 30 && centre(shown) === centre(sorted); k++) shown = this.shuffle([...sorted]);
const odd = N % 2 === 1; const m = Math.floor(N / 2);
const med = odd ? sorted[m] : (sorted[m - 1] + sorted[m]) / 2;
const ord = rang ? '' : `Étape 1 : on range les valeurs dans l'ordre croissant :\n$$${sorted.join(' \\le ')}$$\n`;
return {
chapterId: 'Org2',
tier: 2,
title: `Détermination de la médiane (effectif ${odd ? 'impair' : 'pair'})`,
h2: `${rang ? '' : `Série rangée : $${sorted.join(' \\le ')}$. `}${odd ? `Compte ${m + 1} valeurs depuis le début de la série rangée : il y en aura ${m} avant la médiane et ${m} après.` : `Compte ${m} valeurs depuis le début de la série rangée : les deux valeurs centrales sont la ${m}e et la suivante.`}`,
statement: `Voici les ${ctx}${rang ? `, rangé${e}s dans l'ordre croissant` : ''} :\n$$${shown.join('~;~')}$$\n**Quelle est la médiane de cette série ?**`,
type: 'exact',
answer: this.formatDecimal(med, { text: true }),
hint1: `${rang ? '' : "Commence par ranger les valeurs dans l'ordre croissant. "}L'effectif total est ${odd ? 'impair' : 'pair'} ($N = ${N}$) : ${odd ? `la médiane est la valeur de rang $\\frac{${N} + 1}{2} = ${m + 1}$.` : `la médiane est la moyenne des valeurs de rangs $${m}$ et $${m + 1}$.`}`,
solution: `${ord}${rang ? '' : 'Étape 2 : '}L'effectif est $N = ${N}$ (${odd ? 'impair' : 'pair'}). ${odd ? `La médiane est la valeur de rang $\\frac{${N} + 1}{2} = ${m + 1}$ :\n$$\\text{Médiane} = ${sorted[m]}$$` : `La médiane est la moyenne des valeurs de rangs $${m}$ et $${m + 1}$ :\n$$\\text{Médiane} = \\frac{${sorted[m - 1]} + ${p(sorted[m])}}{2} = \\frac{${sorted[m - 1] + sorted[m]}}{2} = ${this.formatDecimal(med)}$$`}\nAu moins la moitié des valeurs sont inférieures ou égales à $${this.formatDecimal(med)}$, et au moins la moitié lui sont supérieures ou égales.`
};
} else if (t === 3) {
let c1, c2, c3, n1, n2, n3, totalCoeff, actualSum;
do {
[c1, c2, c3] = this.shuffle([1, 2, 3, 4, 5]).slice(0, 3);
n1 = this.randInt(6, 20);
n2 = this.randInt(6, 20);
n3 = this.randInt(6, 20);
totalCoeff = c1 + c2 + c3;
actualSum = n1 * c1 + n2 * c2 + n3 * c3;
} while ((actualSum * 10) % totalCoeff !== 0 || actualSum === totalCoeff * totalCoeff || 3 * actualSum === (n1 + n2 + n3) * totalCoeff || actualSum === n1 * c1 * totalCoeff);
const moy = this.roundNum(actualSum / totalCoeff);
const moyTex = this.formatDecimal(moy);
return {
chapterId: 'Org2',
tier: 3,
title: "Moyenne pondérée avec coefficients",
h2: `Première note : $${n1} \\times ${c1} = ${n1 * c1}$ points. Calcule de même $${n2} \\times ${c2}$ et $${n3} \\times ${c3}$, additionne les trois produits, puis divise par $${totalCoeff}$.`,
statement: `Un élève a obtenu :\n- Note $${n1}/20$ (coefficient $${c1}$)\n- Note $${n2}/20$ (coefficient $${c2}$)\n- Note $${n3}/20$ (coefficient $${c3}$)\n\n**Calculer sa moyenne générale pondérée.**`,
type: 'exact',
answer: String(moy),
hint1: `Multiplie chaque note par son coefficient, fais la somme, puis divise par la somme des coefficients ($${c1} + ${c2} + ${c3} = ${totalCoeff}$).`,
solution: `$$\\bar{x} = \\frac{${n1} \\times ${c1} + ${n2} \\times ${c2} + ${n3} \\times ${c3}}{${c1} + ${c2} + ${c3}} = \\frac{${actualSum}}{${totalCoeff}} = ${moyTex}$$`
};
} else {
let c1, c2, c3, cx, n1, n2, n3, xVal, totalCoeff, currentPoints, targetPoints;
do {
[c1, c2, c3] = [this.randInt(1, 3), this.randInt(1, 3), this.randInt(1, 3)];
cx = this.randInt(2, 5);
n1 = this.randInt(7, 18);
n2 = this.randInt(7, 18);
n3 = this.randInt(7, 18);
xVal = this.randInt(5, 20);
totalCoeff = c1 + c2 + c3 + cx;
currentPoints = n1 * c1 + n2 * c2 + n3 * c3;
targetPoints = currentPoints + xVal * cx;
} while ((targetPoints * 10) % totalCoeff !== 0 || targetPoints === xVal * totalCoeff || 4 * targetPoints === (n1 + n2 + n3 + xVal) * totalCoeff);
const target = this.roundNum(targetPoints / totalCoeff);
const targetTex = this.formatDecimal(target);
return {
chapterId: 'Org2',
tier: 4,
title: "Défi Seconde : Rétro-calcul statistique (Équation de moyenne cible)",
h2: `Les points déjà obtenus, augmentés de $${cx}x$, doivent être égaux au total de points visé. Isole $${cx}x$ par une soustraction, puis divise par le coefficient de $x$.`,
statement: `Un étudiant a obtenu 3 notes ce trimestre :\n- $${n1}/20$ (coeff $${c1}$)\n- $${n2}/20$ (coeff $${c2}$)\n- $${n3}/20$ (coeff $${c3}$)\n\nIl lui reste un examen final de coefficient $${cx}$.\n**Quelle note $x$ (sur 20) doit-il obtenir à cet examen final pour que sa moyenne générale pondérée soit exactement $${targetTex}/20$ ?**`,
type: 'exact',
answer: String(xVal),
hint1: `Total des coefficients : $${c1} + ${c2} + ${c3} + ${cx} = ${totalCoeff}$.\nPour avoir une moyenne de $${targetTex}$, le total des points doit être : $${totalCoeff} \\times ${targetTex} = ${targetPoints}$.\nPose l'équation : $${currentPoints} + ${cx}x = ${targetPoints}$.`,
solution: `1. Somme des coefficients :\n$$C = ${c1} + ${c2} + ${c3} + ${cx} = ${totalCoeff}$$\n2. Total des points requis pour une moyenne de $${targetTex}$ :\n$$P_{\\text{total}} = ${totalCoeff} \\times ${targetTex} = ${targetPoints}$$\n3. Points déjà cumulés :\n$$P_{\\text{actuel}} = ${n1} \\times ${c1} + ${n2} \\times ${c2} + ${n3} \\times ${c3} = ${currentPoints}$$\n4. Résolution pour la note $x$ :\n$$${currentPoints} + ${cx}x = ${targetPoints} \\implies ${cx}x = ${targetPoints - currentPoints} \\implies x = \\frac{${targetPoints - currentPoints}}{${cx}} = ${xVal}$$`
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
const txt = (x) => G.formatDecimal(x, { text: true });
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_Org2() {
const cas = pick([0, 0, 1, 2, 3, 3]);
let s, l, a, b, m;
do {
let x = rnd(2, 9);
s = [x, ...[1, 2, 3, 4, 5].map(() => (x += rnd(1, 4)))];
if (!cas) { const i = pick([0, 1, 3, 4]); s[i + 1] = s[i]; }
l = cas < 2 ? G.shuffle(s.slice()) : s;
[a, b] = [s[2], s[3]]; m = (a + b) / 2;
} while ((cas < 2 && [a, b, m].includes((l[2] + l[3]) / 2)) || (s[0] + s[5]) / 2 === m || s.reduce((p, q) => p + q) === 6 * m);
const u = s.filter((v, i) => v !== s[i - 1]), n = '$6$ valeurs', milieux = { t: `Les deux valeurs du milieu sont $${l[2]}$ et $${l[3]}$.`, c: `(${l[2]} + ${l[3]})/2 = m` };
return {
type: 'relations', sujet: 'médiane d\'une série paire', intro: `Voici une série de six valeurs : $${l.join('$ ; $')}$. ${nom()} cherche la médiane.`, fausse: [1, 2, 2, 3][cas], v: { m },
lignes: [
[{ t: `Dans l'ordre croissant : $${u.join('$ ; $')}$.`, c: `${u.length} = 6` }, { t: 'La valeur du milieu est la troisième.', c: null }, { t: `La médiane est $${u[2]}$.`, c: `m = ${u[2]}` }],
[{ t: `Il y a ${n}, et $6 \\div 2 = 3$.`, c: '6/2 = 3' }, milieux, `$(${l[2]} + ${l[3]}) \\div 2 = ${dec((l[2] + l[3]) / 2)}$`],
[{ t: `La série est rangée. Il y a ${n}, et $6 \\div 2 = 3$.`, c: '6/2 = 3' }, { t: `La médiane est la troisième valeur : $${a}$.`, c: `m = ${a}` }],
[{ t: `La série est rangée. Il y a ${n}, et $6 \\div 2 = 3$.`, c: '6/2 = 3' }, milieux, { t: `La médiane est $${a} + ${b} \\div 2 = ${dec(a + b / 2)}$.`, c: `m = ${a + b / 2}` }]
][cas],
pourquoi: [
`Une valeur apparaît deux fois dans la série : il faut l'écrire deux fois. Il manque ici une valeur sur six.`,
`La liste n'est pas rangée. On cherche le milieu de la série **dans l'ordre croissant**.`,
`Avec $${a}$, il y aurait deux valeurs avant et trois après. La série se partage **entre** la 3e et la 4e valeur.`,
`Sans parenthèses, la division passe avant l'addition : seul $${b}$ a été divisé par $2$. La médiane doit être entre $${a}$ et $${b}$.`
][cas],
correction: `${cas < 2 ? `Dans l'ordre croissant : $${s.join('$ ; $')}$. ` : ''}On prend le milieu de $${a}$ et de $${b}$ : $(${a} + ${b}) \\div 2 = ${dec(m)}$.`,
demande: 'Quelle est la médiane de cette série ?', reponse: txt(m), cible: 'm',
indice: 'Combien de valeurs de la série y a-t-il de chaque côté de la réponse proposée ?', indice2: 'Quand l\'effectif est pair, la médiane est au milieu des deux valeurs centrales de la série **rangée**.'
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
const prenoms = G.atelier.prenoms;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const rep = G.atelier.rep;
const tableau = G.atelier.tableau;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const rect = G.atelierFigures.rect;
const cercle = G.atelierFigures.cercle;
const fig = G.atelierFigures.fig;
const fois = (n, f) => Array.from({ length: n }, f);
const somme = (l) => l.reduce((s, v) => s + v, 0);
const compte = (l) => l.reduce((E, v) => { E[v] = (E[v] || 0) + 1; return E; }, {});
const range = (l) => l.slice().sort((a, b) => a - b);
const serie = (V, E) => V.flatMap((v, i) => Array(E[i]).fill(v));
const milieu = (l) => (l[Math.floor((l.length - 1) / 2)] + l[Math.floor(l.length / 2)]) / 2;
const mediane = (l) => milieu(range(l));
const moyenne = (l) => somme(l) / l.length;
const points = (series, min, max, axe) => {
const w = Math.min(30, 300 / (max - min)), X = (v) => (v - min) * w, r = Math.min(5.5, w / 2 - 1.5), dit = []; let y = 0, s = '';
for (const [nom, l] of series) {
const E = compte(l), haut = Math.max(...Object.values(E)); y += haut * (2 * r + 1) + (nom ? 26 : 0);
for (const v in E) for (let k = 0; k < E[v]; k++) s += cercle(X(v), y - r - 3 - k * (2 * r + 1), r, { fond: C.bleu, f: 1, w: 0 });
s += L(X(min) - 6, y, X(max) + 6, y, { w: nom ? 1.2 : 2, c: nom ? C.gris : C.encre }) + (nom ? T(X(min) - 6, y - haut * (2 * r + 1) - 10, nom, { a: 'start', g: 700 }) : '');
dit.push(`${nom ? `${nom} : ` : ''}${Object.keys(E).map((v) => `${E[v]} à ${txt(+v)}`).join(', ')}`);
}
const pas = w < 18 ? 2 : 1; let fond = '';
for (let v = min; v <= max; v++) { const h = (v - min) % pas === 0; fond += (series.length > 1 && h ? L(X(v), 8, X(v), y, { c: C.gris, w: 0.4, d: '3 3' }) : '') + L(X(v), y, X(v), y + (h ? 6 : 4), { w: 1.6 }) + (h ? T(X(v), y + 20, txt(v), { t: 13 }) : ''); }
return fig(`Diagramme en points, axe de ${txt(min)} à ${txt(max)}, ${axe}. ${series.length > 1 ? '' : 'Nombre de points : '}${dit.join('. ')}.`, fond + s + T(X(max) + 6, y + 38, axe, { a: 'end', t: 12, c: C.gris }));
};
const colonnes = (noms, E, axeX, axeY, min = 0, pas = 1) => {
const n = noms.length, haut = Math.ceil((Math.max(...E) - min) / pas) * pas, u = 150 / haut, w = Math.min(n < 3 ? 80 : 52, 280 / n); let s = '';
for (let y = 0; y <= haut; y += pas) s += L(0, -y * u, w * n, -y * u, { c: C.gris, w: 0.5 }) + T(-7, 4 - y * u, txt(min + y), { t: 12, a: 'end' });
E.forEach((v, i) => { s += rect(w * (i + 0.18), (min - v) * u, w * 0.64, (v - min) * u, { fond: C.bleu, f: 0.55, c: C.bleu, w: 1.4 }) + T(w * (i + 0.5), 18, noms[i], { t: 13 }); });
return fig(`Diagramme en barres. Axe vertical de ${txt(min)} à ${txt(min + haut)}, ${axeY}.${axeX ? ` Axe horizontal, ${axeX}.` : ''} ${noms.map((k, i) => `${k} : ${txt(E[i])}`).join(' ; ')}.`,
s + L(0, 0, w * n, 0) + T(-18, -haut * u - 13, axeY, { a: 'start', t: 12, c: C.gris }) + (axeX ? T(w * n, 37, axeX, { a: 'end', t: 12, c: C.gris }) : ''));
};
const rangs = (V, E, m, axeX) => {
const w = Math.min(46, 264 / V.length), l = serie(V, E); let k = 0, s = '';
V.forEach((v, i) => {
for (let j = 1; j <= E[i]; j++) { const x = m.includes(++k); s += rect(w * i, -20 * j, w - 8, 18, { fond: x ? C.rouge : C.bleu, f: x ? 1 : 0.18, c: x ? C.rouge : C.bleu, w: 1.3 }) + T(w * i + w / 2 - 4, 13.5 - 20 * j, k, { t: 12, c: x ? C.fond : C.encre }); }
s += T(w * i + w / 2 - 4, 17, txt(v), { t: 13 });
});
return fig(`Le même diagramme, avec un carré numéroté par individu, colonne après colonne. En rouge : ${m.map((x) => `le carré ${x}, dans la colonne ${txt(l[x - 1])}`).join(' et ')}.`, s + L(-5, 1, w * V.length - 3, 1) + T(w * V.length - 8, 35, axeX, { a: 'end', t: 12, c: C.gris }));
};
const feuille = (lignes) => {
const X = (j) => (j ? 90 + (j - 1) * 40 : 24), n = lignes[0].length, gris = { fond: C.gris, f: 0.25, c: C.gris, w: 1 }, dit = []; let s = '';
for (let j = 0; j < n; j++) s += rect(X(j), 0, X(j + 1) - X(j), 21, gris) + T((X(j) + X(j + 1)) / 2, 15, 'ABCDEFG'[j], { t: 13 });
lignes.forEach((l, i) => {
const y = 21 + 25 * i; s += rect(0, y, 24, 25, gris) + T(12, y + 17, i + 1, { t: 13 });
l.forEach((v, j) => { s += rect(X(j), y, X(j + 1) - X(j), 25, { c: C.gris, w: 1 }) + (j ? T((X(j) + X(j + 1)) / 2, y + 17, v, { t: 13 }) : T(29, y + 17, v, { a: 'start', t: 13, g: 700 })); dit.push(`${'ABCDEFG'[j]}${i + 1} = ${v}`); });
});
return fig(`Feuille de tableur : ${dit.join(' ; ')}.`, s);
};
const INDICATEURS = {
'la moyenne': ['On partage un total en parts égales : c\'est **la moyenne**. On additionne toutes les valeurs, puis on divise par leur nombre.', 'La moyenne donne ce que chacun aurait après un partage équitable. Partage-t-on un total, dans cette situation ?'],
'la médiane': ['On coupe la série rangée en deux moitiés : c\'est **la médiane**. On range les valeurs, puis on cherche celle du milieu.', 'La médiane coupe la série rangée en deux moitiés. Cherche-t-on à former deux moitiés, dans cette situation ?'],
'l\'étendue': ['On compare la plus grande et la plus petite valeur : c\'est **l\'étendue**. On calcule leur différence.', 'L\'étendue est l\'écart entre la plus grande et la plus petite valeur. A-t-on besoin de ces deux valeurs, dans cette situation ?'],
'une fréquence': ['On cherche une part du total : c\'est **une fréquence**. On divise un effectif par l\'effectif total.', 'Une fréquence dit quelle part du total a donné une certaine réponse. Cherche-t-on une part du total, dans cette situation ?']
};
const SITUATIONS = {
'la moyenne': [
() => `$${rnd(6, 14)}$ serveurs mettent tous leurs pourboires en commun, puis les partagent à parts égales. On veut savoir combien chacun reçoit.`,
() => 'Une famille a payé $12$ factures d\'eau, toutes différentes. L\'an prochain, elle veut payer la même somme tous les mois, pour le même total. On cherche cette somme.',
() => { const [a] = prenoms(1), n = rnd(5, 9); return `${a.nom} a fait un voyage à vélo en $${n}$ étapes, de longueurs différentes. ${a.il === 'il' ? 'Il' : 'Elle'} veut refaire le même trajet en $${n}$ étapes égales. On cherche la longueur d'une étape.`; }
],
'la médiane': [
() => `$${2 * rnd(8, 16)}$ nageuses ont terminé les séries. La moitié la plus rapide sera qualifiée. On cherche le temps qui sépare les deux moitiés.`,
() => 'Un club de judo veut former deux groupes de même effectif : les plus légers et les plus lourds. On cherche la masse qui sert de limite.',
() => `Un journal veut écrire : « Un ${pick(['vélo', 'téléphone', 'ordinateur'])} d'occasion sur deux coûte moins cher que ce prix. » On cherche ce prix.`
],
'l\'étendue': [
() => 'On a relevé la température d\'un désert toutes les heures, pendant une journée. On veut savoir de combien de degrés elle a changé, du moment le plus froid au moment le plus chaud.',
() => `Le même casque est vendu dans $${rnd(6, 15)}$ magasins, à des prix différents. On veut savoir combien on peut économiser, au maximum, en choisissant bien le magasin.`,
() => { const [a] = prenoms(1); return `${a.nom} a chronométré $${rnd(8, 15)}$ tours de piste. ${a.il === 'il' ? 'Il' : 'Elle'} veut savoir si ses temps sont proches les uns des autres ou très dispersés.`; }
],
'une fréquence': [
() => `On a demandé leur boisson préférée à $${10 * rnd(8, 30)}$ clients d'un café. On veut savoir quelle part d'entre eux a répondu « thé ».`,
() => { const [a, b] = prenoms(2), n = rnd(20, 30), m = rnd(35, 50); return `${a.nom} a réussi $${rnd(12, n - 4)}$ tirs sur $${n}$, et ${b.nom} $${rnd(20, m - 10)}$ tirs sur $${m}$. On veut savoir qui réussit la plus grande part de ses tirs.`; },
() => `Pendant $${10 * rnd(4, 12)}$ jours, on a noté chaque matin s'il pleuvait ou non. On veut savoir quelle proportion de ces matins a été pluvieuse.`
]
};
const indicateur = () => {
const bon = pick(Object.keys(INDICATEURS));
return qcm({
title: 'Choisir l\'indicateur qui répond à la question', skill: 'Choisir un indicateur', statement: `${pick(SITUATIONS[bon])()}\n\n**Quel indicateur faut-il calculer ?**`,
bon, faux: Object.keys(INDICATEURS).filter((k) => k !== bon).map((k) => [k, INDICATEURS[k][1]]),
hint1: 'Que cherche-t-on : un partage égal, un milieu, un écart ou une part du total ?', hint2: 'Moyenne : partage égal d\'un total. Médiane : milieu de la série rangée. Étendue : écart entre les deux extrêmes. Fréquence : part du total.',
solution: INDICATEURS[bon][0]
});
};
const NUAGES = [
{ texte: 'Chaque point est un membre d\'une chorale. L\'axe donne son âge.', axe: 'âge (en années)', u: 'ans', de: [8, 13] },
{ texte: 'Chaque point est une portée de chiots. L\'axe donne le nombre de chiots.', axe: 'nombre de chiots', u: 'chiots', de: [1, 3] },
{ texte: 'Chaque point est un bébé né cette semaine. L\'axe donne sa taille.', axe: 'taille (en cm)', u: 'cm', de: [45, 47] },
{ texte: 'Chaque point est une matinée d\'avril. L\'axe donne la température à 8 h.', axe: 'température (en °C)', u: '°C', de: [3, 7] },
{ texte: 'Chaque point est un plant de haricot. L\'axe donne sa hauteur.', axe: 'hauteur (en cm)', u: 'cm', de: [14, 22] }
];
const etendue = () => {
const S = pick(NUAGES), R = rnd(4, 9), ecart = (l) => { const E = Object.values(compte(l)); return Math.max(...E) - Math.min(...E); };
const [a, b, l, g, d] = cherche(() => {
const u = rnd(...S.de), v = u + R; return [u, v, [u, v, ...fois(rnd(8, 13), () => rnd(u, v))], u - rnd(1, 2), v + rnd(1, 2)];
}, ([u, v, m, x, y]) => x >= 0 && Math.max(...Object.values(compte(m))) < 5 && ecart(m) > 0 && Object.keys(compte(m)).length !== R && new Set([R, y - x, u, v, R + 1, ecart(m)]).size === 6);
return exo({
title: 'Étendue lue sur un diagramme en points', skill: 'Lire un diagramme',
statement: `${S.texte}${points([['', l]], g, d, S.axe)}**Quelle est l'étendue de cette série ?**`, answer: rep(R),
hint1: 'L\'étendue compare la plus grande valeur et la plus petite. Où lit-on les valeurs : dans la hauteur des piles, ou sous l\'axe ?', hint2: `Le point le plus à droite est au-dessus de $${b}$. Au-dessus de quel nombre est le point le plus à gauche ?`,
solution: `Les valeurs se lisent sous l'axe. La plus petite est $${a}$, la plus grande est $${b}$ :\n\n$$${b} - ${a} = ${R}$$\n\nL'étendue est de $${R}$ ${S.u}.`,
fautes: [
{ a: d - g, m: 'C\'est l\'écart entre les deux bouts de l\'axe. Cherche plutôt le premier et le dernier nombre qui ont un point au-dessus d\'eux.' },
{ a: ecart(l), m: 'As-tu comparé la hauteur des piles ? Elle donne des effectifs. L\'étendue se calcule avec les valeurs, écrites sous l\'axe.' },
{ a: [a, b], m: 'C\'est une des deux valeurs à utiliser. L\'étendue est un **écart** : celui qui sépare la plus grande et la plus petite.' },
{ a: R + 1, m: 'As-tu compté les nombres un par un, le premier compris ? L\'étendue est un **écart** : fais une soustraction.' }
]
});
};
const COLONNES = [
['Nombre d\'enfants', 'Nombre de familles', () => [0, 1, 2, 3, 4]], ['Durée (en min)', 'Nombre d\'appels', () => [2, 3, 5, 8, 10]], ['Note', 'Nombre d\'élèves', () => [8, 9, 11, 13, 15, 16]],
['Masse (en g)', 'Nombre d\'œufs', () => [55, 58, 60, 62, 65]], ['Prix (en €)', 'Nombre de billets', () => [6, 8, 9, 12, 15]]
];
const MESURES = [
[['lundi', 'mardi', 'jeudi'], 'Temps de marche (en min)', () => rnd(12, 45), 'le temps de marche moyen'], [['avril', 'mai', 'juin'], 'Jours de pluie', () => rnd(4, 15), 'le nombre moyen de jours de pluie par mois'],
[['1er tour', '2e tour', '3e tour'], 'Score', () => rnd(21, 48), 'le score moyen par tour'], [['samedi', 'dimanche', 'lundi'], 'Entrées vendues', () => rnd(35, 90), 'le nombre moyen d\'entrées par jour']
];
const quelCalcul = () => {
const titre = 'Quel calcul donne la moyenne ?', f = (h, b) => `$\\dfrac{${h}}{${b}}$`, plus = (l) => l.join(' + ');
if (rnd(1, 3) === 1) {
const [noms, quoi, tire1, but] = pick(MESURES), V = cherche(() => [tire1(), tire1(), tire1()], (l) => new Set(l).size === 3 && l.every((v) => 3 * v !== somme(l))), t = V.slice().sort((a, b) => a - b);
return qcm({
title: titre, skill: 'Reconnaître une moyenne simple ou pondérée', statement: `${tableau([['', ...noms], [quoi, ...V.map((v) => `$${v}$`)]])}**Quel calcul donne ${but} ?**`, bon: f(plus(V), 3),
faux: melange([
[f(plus(V.map((v, i) => `${i + 1} \\times ${v}`)), 6), 'Pourquoi multiplier par $1$, $2$ et $3$ ? Ces nombres sont des numéros de colonne, et non des effectifs.'],
[f(plus(V), somme(V)), 'On a divisé la somme par elle-même : le résultat est $1$. Entre combien de mesures faut-il partager ce total ?'],
[f(`${t[0]} + ${t[2]}`, 2), 'Ce calcul n\'utilise que la plus petite et la plus grande valeur. Une moyenne tient compte de toutes les valeurs.']
]),
hint1: 'La seconde ligne donne-t-elle des effectifs, ou les mesures elles-mêmes ?', hint2: `Chaque colonne contient une seule mesure. Leur total est $${plus(V)} = ${somme(V)}$.`,
solution: `Chaque colonne contient **une seule** mesure : il n'y a pas d'effectif. On additionne les trois mesures, puis on divise par $3$ :\n\n$$\\frac{${plus(V)}}{3}$$`
});
}
const [quoi, qui, valeurs] = pick(COLONNES), [V, E] = cherche(() => [melange(valeurs()).slice(0, 3).sort((a, b) => a - b), [rnd(2, 9), rnd(2, 9), rnd(2, 9)]], ([v, e]) => new Set(e).size === 3 && !v.some((x) => e.includes(x)) && somme(e) % 5 === 0 && [somme(v) / 3, somme(e) / 3].every((m) => Math.abs(m - somme(v.map((x, i) => x * e[i])) / somme(e)) > 0.15)), N = somme(E);
const P = V.map((v, i) => `${v} \\times ${E[i]}`);
return qcm({
title: titre, skill: 'Reconnaître une moyenne simple ou pondérée', statement: `${tableau([[quoi, ...V.map((v) => `$${v}$`)], [qui, ...E.map((e) => `$${e}$`)]])}**Quel calcul donne la moyenne de cette série ?**`, bon: f(plus(P), N),
faux: [[f(plus(P), 3), 'Diviser par $3$, c\'est diviser par le nombre de colonnes. Combien de valeurs y a-t-il en tout dans cette série ?'], ...melange([
[f(plus(V), 3), 'Ce calcul compte chaque valeur une seule fois. À quoi sert la seconde ligne du tableau ?'],
[f(plus(E), 3), 'Ce calcul donne la moyenne des effectifs. Relis la première ligne : c\'est là que sont les valeurs de la série.'],
[f(plus(V), N), 'Ce calcul ne compte chaque valeur qu\'une fois, mais il partage entre toutes. Combien de fois la première valeur apparaît-elle ?']
])],
hint1: `Combien de fois la valeur $${V[0]}$ apparaît-elle dans la série ?`, hint2: `La valeur $${V[0]}$ apparaît $${E[0]}$ fois : elle compte pour $${P[0]}$. L'effectif total est $${plus(E)} = ${N}$.`,
solution: `Chaque valeur compte autant de fois que son effectif : on multiplie, puis on additionne. On divise ensuite par l'effectif total, $${plus(E)} = ${N}$ :\n\n$$\\frac{${plus(P)}}{${N}}$$`
});
};
const BARRES = [
{ texte: 'Dans une réserve d\'oiseaux, on a compté les œufs de chaque nid.', x: 'nombre d\'œufs', y: 'nombre de nids', un: 'nid', u: ['œuf', 'œufs'], de: [1, 3] },
{ texte: 'On a demandé à des skieurs combien de fois ils sont tombés ce matin.', x: 'nombre de chutes', y: 'nombre de skieurs', un: 'skieur', u: ['chute', 'chutes'], de: [0, 0] },
{ texte: 'Voici l\'âge des enfants inscrits à un stage de voile.', x: 'âge (en années)', y: 'nombre d\'enfants', un: 'enfant', u: ['an', 'ans'], de: [8, 12] },
{ texte: 'Des élèves ont compté leurs essais avant de réussir un tour de magie.', x: 'nombre d\'essais', y: 'nombre d\'élèves', un: 'élève', u: ['essai', 'essais'], de: [2, 5] }
];
const medianeBarres = () => {
const S = pick(BARRES), pair = rnd(0, 1), entre = rnd(0, 2), n = pair && entre ? 6 : rnd(5, 6);
const [V, E, l] = cherche(() => { const d = rnd(...S.de), v = fois(n, (_, i) => d + i), e = v.map(() => rnd(1, 6)); return [v, e, serie(v, e)]; }, ([v, e, m]) => {
const N = m.length, haut = Math.max(...e), M = mediane(m);
return N % 2 === 1 - pair && N > 10 && N < 20 && haut > 3 && e.filter((x) => x === haut).length === 1 && e.every((x, i) => !i || i === n - 1 || x >= Math.min(e[i - 1], e[i + 1])) && (!pair || (M % 1 !== 0) === entre > 0)
&& new Set([M, (v[0] + v[n - 1]) / 2, v[e.indexOf(haut)], N / 2 + N % 2 / 2, moyenne(m)]).size === 5 && !(M % 1 && [N / 2, moyenne(m)].some((x) => Math.abs(x - M) === 0.5)) && ![milieu(e), mediane(e)].includes(M);
});
const N = l.length, k = Math.ceil(N / 2), M = mediane(l), a = l[k - 1], b = l[k], e = (i) => `$${i}^\\text{e}$`, total = `$${E.join(' + ')} = ${N}$`, haute = V[E.indexOf(Math.max(...E))]; let c = 0;
return exo({
title: 'Médiane lue sur un diagramme en barres', skill: 'Trouver une médiane sur un diagramme', statement: `${S.texte}${colonnes(V, E, S.x, S.y)}**Quelle est la médiane de cette série ?**`, answer: rep(M),
hint1: `Combien y a-t-il ${/^[eé]/.test(S.un) ? 'd\'' : 'de '}${S.un}s en tout ? On les imagine rangés, de la colonne de gauche à celle de droite : où est le milieu ?`,
hint2: `Il y a ${total} ${S.un}s. ${pair ? `Ce nombre est pair : au milieu, il y a le ${e(k)} et le ${e(k + 1)}.` : `Ce nombre est impair : le milieu est le ${e(k)}.`} On les compte à partir de la gauche.`,
solution: `Il y a ${total} ${S.un}s. On les compte colonne après colonne : $${E.map((x) => (c += x)).join('$ ; $')}$.${rangs(V, E, pair ? [k, k + 1] : [k], S.x)}${pair ? `$${N}$ est pair : au milieu, il y a deux valeurs. La ${e(k)} est $${a}$, la ${e(k + 1)} est $${b}$ :\n\n$$\\frac{${a} + ${b}}{2} = ${nb(M)}$$\n\n` : `$${N}$ est impair : la valeur du milieu est la ${e(k)}. Elle est dans la colonne $${a}$.\n\n`}La médiane est $${nb(M)}$ ${S.u[M < 2 ? 0 : 1]}.`,
fautes: [
...(M % 1 ? [a, b] : []).map((v) => ({ a: rep(v), m: 'L\'effectif total est pair : il y a **deux** valeurs au milieu. Une seule des deux ne suffit pas.' })),
{ a: (V[0] + V[n - 1]) / 2, m: `C'est le milieu de l'axe. Mais les barres n'ont pas toutes la même hauteur : c'est le milieu des ${S.un}s qu'il faut chercher.` },
...(M % 1 && [a, b].includes(haute) ? [] : [{ a: rep(haute), m: 'C\'est la valeur de la barre la plus haute, donc la plus fréquente. Cherche plutôt celle du milieu.' }]),
{ a: k, m: 'As-tu donné un **rang**, la place de la valeur du milieu ? Il reste à lire cette valeur, écrite sous l\'axe.' },
{ a: rep(Math.round(100 * moyenne(l)) / 100), m: 'Tu as calculé une **moyenne**. La médiane est la valeur du milieu, quand la série est rangée.' }
]
});
};
const FEUILLES = [['Jour', ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'], 'Ventes'], ['Mois', ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin'], 'Sorties'], ['Partie', [1, 2, 3, 4, 5, 6], 'Points'], ['Étape', [1, 2, 3, 4, 5, 6], 'Km']];
const affichage = () => {
const [a, noms, b] = pick(FEUILLES), n = rnd(5, 6), plage = `B2:${'FG'[n - 5]}2`, quoi = pick(['MOYENNE', 'SOMME', 'MEDIANE', 'MAX']);
const l = cherche(() => fois(n, () => rnd(12, 48)), (v) => { const t = range(v); return new Set(v).size === n && (2 * moyenne(v)) % 1 === 0 && new Set([moyenne(v), mediane(v), milieu(v), (t[0] + t[n - 1]) / 2, t[n - 1] - t[0], Math.abs(v[n - 1] - v[0]), t[n - 1]]).size === 7 && ![moyenne(v), milieu(v)].some((x) => x === t[2] || x === t[3]); });
const t = range(l), R = t[n - 1] - t[0], m = moyenne(l), M = mediane(l), calcul = `On additionne les $${n}$ nombres de la plage : le total est $${somme(l)}$. On le divise par $${n}$ :\n\n$$\\frac{${somme(l)}}{${n}} = ${nb(m)}$$`;
const [formule, juste, indice, corrige] = {
MOYENNE: [`=MOYENNE(${plage})`, m, 'MOYENNE additionne les nombres de la plage, puis divise ce total. Par combien ?', `La formule calcule la **moyenne**. ${calcul}`],
SOMME: [`=SOMME(${plage})/${n}`, m, 'SOMME additionne les nombres de la plage. Que fait-on ensuite de ce total ?', `La formule additionne, puis divise par le nombre de valeurs : c'est la **moyenne**. ${calcul}`],
MEDIANE: [`=MEDIANE(${plage})`, M, 'MEDIANE cherche le milieu de la série. Dans quel ordre faut-il mettre les nombres ?', `La formule donne la **médiane**. On range les valeurs : $${t.join('$ ; $')}$.\n\n${n === 5 ? `Celle du milieu est la $3^\\text{e}$ : $${M}$.` : `Il y en a deux au milieu :\n\n$$\\frac{${t[2]} + ${t[3]}}{2} = ${nb(M)}$$`}`],
MAX: [`=MAX(${plage})-MIN(${plage})`, R, 'MAX donne la plus grande valeur de la plage, et MIN la plus petite. Que fait-on de ces deux nombres ?', `La formule calcule l'**étendue** : la plus grande valeur moins la plus petite.\n\n$$${t[n - 1]} - ${t[0]} = ${R}$$`]
}[quoi];
return exo({
title: 'Tableur : le nombre affiché par une formule', skill: 'Lire une feuille de tableur', statement: `${feuille([[a, ...noms.slice(0, n)], [b, ...l]])}Dans la cellule B3, on saisit \`${formule}\`.\n\n**Quel nombre s'affiche ?**`, answer: rep(juste),
hint1: `La plage ${plage} contient les $${n}$ nombres de la ligne 2. Quel indicateur cette formule calcule-t-elle ?`, hint2: indice, solution: `${corrige}\n\nLa cellule B3 affiche $${nb(juste)}$.`,
fautes: ({
MEDIANE: [[milieu(l), 'Tu as pris le milieu de la feuille. Pour une médiane, on range d\'abord les nombres dans l\'ordre croissant.'], ...(n === 6 ? [t[2], t[3]].map((v) => [v, 'Le nombre de valeurs est pair : il y en a **deux** au milieu. Tu n\'en as gardé qu\'une.']).concat([[rep(t[2] + t[3] / 2), SANS]]) : []), [rep(m), 'C\'est la moyenne. La fonction MEDIANE cherche la valeur du milieu de la série rangée.']],
MAX: [[Math.abs(l[n - 1] - l[0]), 'Tu as utilisé la première et la dernière cellule. MAX et MIN cherchent la plus grande et la plus petite valeur, où qu\'elles soient.'], [t[n - 1], 'C\'est ce que donne MAX tout seul. Relis la fin de la formule.'], [t[n - 1] + t[0], 'Relis le signe écrit entre MAX et MIN dans la formule.']]
}[quoi] || [[somme(l), 'C\'est la somme des nombres de la ligne 2. Il reste une opération à faire.'], [rep(M), 'C\'est la médiane. Cette formule utilise toutes les valeurs : elle commence par les additionner.'], [rep((t[0] + t[n - 1]) / 2), 'Tu n\'as utilisé que la plus petite et la plus grande valeur. La formule utilise toutes les cellules de la plage.'], [rond(somme(l) - l[n - 1] + l[n - 1] / n), SANS]]).map(([x, y]) => ({ a: x, m: y }))
});
};
const TABLES = [
['Nombre d\'étoiles', 'Nombre d\'avis', [1, 2, 3, 4, 5], 'des avis'], ['Âge', 'Nombre d\'adhérents', [11, 12, 13, 14, 15], 'des adhérents'],
['Prix (en €)', 'Nombre de places', [5, 6, 7, 8, 9], 'des places'], ['Nombre d\'arrêts', 'Nombre de matchs', [6, 7, 8, 9, 10], 'des matchs']
];
const controler = () => {
const [quoi, qui, V, eux] = pick(TABLES), haut = rnd(0, 1), N = pick([20, 30, 40, 50]), dixieme = (x) => Math.round(10 * x) / 10;
const E = cherche(() => { const e = [rnd(1, 3), rnd(1, 4), rnd(2, 4)], n = N - somme(e), k = rnd(5, n - 5); e.push(k, n - k); return haut ? e : e.reverse(); }, (e) => { const x = moyenne(serie(V, e)); return Math.abs(dixieme(x) - x) < 1e-9 && dixieme(x) % 1 && Math.abs(x - V[2]) > 0.6; });
const m = dixieme(moyenne(serie(V, E))), ecrit = (x) => `$${nb(dixieme(x))}$`, [a, b] = haut ? [V[3], V[4]] : [V[0], V[1]];
return qcm({
title: 'Contrôler une moyenne sans la calculer', skill: 'Contrôler un résultat', bon: ecrit(m),
statement: `${tableau([[quoi, ...V.map((v) => `$${v}$`)], [qui, ...E.map((e) => `$${e}$`)]])}**Une seule de ces valeurs peut être la moyenne de cette série. Laquelle ?**\n\n*On peut répondre sans faire le calcul.*`,
faux: [
[ecrit(V[4] + rnd(2, 9) / 10), 'Cette valeur dépasse la plus grande valeur du tableau. Une moyenne ne peut pas être au-dessus de toutes les valeurs de la série.'],
[ecrit(V[0] - rnd(2, 9) / 10), 'Cette valeur est sous la plus petite valeur du tableau. Une moyenne ne peut pas être au-dessous de toutes les valeurs de la série.'],
[ecrit(V[0] + V[4] - m), 'La moyenne est attirée par les valeurs les plus nombreuses. Regarde dans quelles colonnes sont les grands effectifs.']
],
hint1: 'Une moyenne peut-elle dépasser la plus grande valeur, ou être sous la plus petite ?', hint2: `La moyenne est entre $${V[0]}$ et $${V[4]}$. De quel côté sont les plus grands effectifs ?`,
solution: `Une moyenne est toujours entre la plus petite valeur, $${V[0]}$, et la plus grande, $${V[4]}$. On élimine ainsi deux réponses.\n\nLa plupart ${eux} sont dans les colonnes $${a}$ et $${b}$ : la moyenne est de ce côté du tableau. C'est donc ${ecrit(m)}.\n\nPar le calcul : le total est $${somme(serie(V, E))}$, et $\\dfrac{${somme(serie(V, E))}}{${N}} = ${nb(m)}$.`
});
};
const DUELS = [
{ texte: (a, b) => `${a} et ${b} tirent à l'arc. Chaque point est une volée ; l'axe donne son score.`, axe: 'score', m: [19, 22], moitie: (p, s) => `Au moins la moitié des volées ${p.de} ont un score de $${s}$ ou plus.`, record: (p) => `C'est ${p.nom} qui a réussi la meilleure volée.` },
{ texte: (a, b) => `Chaque point est un tournesol planté par ${a} ou par ${b}. L'axe donne sa hauteur.`, axe: 'hauteur (en cm)', m: [45, 80], moitie: (p, s) => `Au moins la moitié des tournesols ${p.de} mesurent $${s}$ cm ou plus.`, record: (p) => `C'est ${p.nom} qui a planté le tournesol le plus haut.` },
{ texte: (a, b) => `${a} et ${b} lisent le soir. Chaque point est une soirée ; l'axe donne la durée de lecture.`, axe: 'durée (en min)', m: [20, 45], moitie: (p, s) => `Au moins un soir sur deux, ${p.nom} a lu $${s}$ min ou plus.`, record: (p) => `C'est ${p.nom} qui a lu le plus longtemps en une soirée.` }
];
const comparer = () => {
const S = pick(DUELS), P = prenoms(2), m = rnd(...S.m), large = rnd(0, 1);
const neuf = (e) => { const l = fois(8, () => m + rnd(-e, e)); return range([...l, 9 * m - somme(l)]); };
const D = cherche(() => (large ? [neuf(3), neuf(7)] : [neuf(7), neuf(3)]), ([a, b]) => [a, b].every((l, i) => m - l[0] <= (i === large ? 7 : 3) && l[8] - m <= (i === large ? 7 : 3) && Math.max(...Object.values(compte(l))) < 5) && Math.abs(a[4] - b[4]) > 1 && Math.abs(a[8] - a[0] - b[8] + b[0]) > 3 && a[8] !== b[8]);
const M = D.map((l) => l[4]), R = D.map((l) => l[8] - l[0]);
const tirer = () => {
const [i, j, k, h] = [rnd(0, 1), rnd(0, 1), rnd(0, 1), rnd(0, 1)], s = M[k] + rnd(0, 1), n = D[k].filter((v) => v >= s).length;
return [
{ t: `La médiane ${P[i].de} est plus grande que celle ${P[1 - i].de}.`, v: M[i] > M[1 - i], p: `Sur neuf valeurs, la médiane est la cinquième : $${M[i]}$ pour ${P[i].nom}, $${M[1 - i]}$ pour ${P[1 - i].nom}.` },
{ t: `L'étendue est plus petite pour ${P[j].nom} que pour ${P[1 - j].nom}.`, v: R[j] < R[1 - j], p: `${P[j].nom} : $${D[j][8]} - ${D[j][0]} = ${R[j]}$. ${P[1 - j].nom} : $${D[1 - j][8]} - ${D[1 - j][0]} = ${R[1 - j]}$.` },
{ t: S.moitie(P[k], s), v: 2 * n > 8, p: `On en compte $${n}$ sur $9$. La médiane ${P[k].de} est $${M[k]}$.` },
{ t: S.record(P[h]), v: D[h][8] > D[1 - h][8], p: `La plus grande valeur est $${D[h][8]}$ pour ${P[h].nom}, $${D[1 - h][8]}$ pour ${P[1 - h].nom}.` },
pick([
{ t: 'Les moyennes sont égales, donc les deux séries sont aussi dispersées l\'une que l\'autre.', v: false, p: `La moyenne ne dit rien de la dispersion : les étendues sont $${R[0]}$ et $${R[1]}$.` },
{ t: 'Les moyennes sont égales, donc les médianes le sont aussi.', v: false, p: `Ce sont deux indicateurs différents : les médianes sont $${M[0]}$ et $${M[1]}$.` },
{ t: `Si on réunit les deux séries, la moyenne est encore $${m}$.`, v: true, p: `La somme de chaque série est $9 \\times ${m} = ${9 * m}$. Pour les dix-huit valeurs : $\\dfrac{${9 * m} + ${9 * m}}{18} = ${m}$.` },
{ t: 'La somme des neuf valeurs est la même dans les deux séries.', v: true, p: `La moyenne est la même et il y a neuf valeurs à chaque fois : la somme est $9 \\times ${m} = ${9 * m}$.` }
])
];
};
return multi({
titre: 'Comparer deux séries sur un diagramme en points', competence: 'Comparer deux séries', propositions: cherche(tirer, (l) => l.some((x) => x.v) && l.some((x) => !x.v)),
sujet: `${S.texte(P[0].nom, P[1].nom)}${points(P.map((p, i) => [p.nom, D[i]]), m - 8, m + 8, S.axe)}Les deux séries ont la même moyenne : $${m}$.`,
indice: 'Il y a neuf points sur chaque ligne. La médiane est la valeur du cinquième, compté à partir de la gauche.', indice2: `Médiane ${P[0].de} : $${M[0]}$. Étendue ${P[0].de} : $${D[0][8]} - ${D[0][0]} = ${R[0]}$. Il reste à faire de même pour ${P[1].nom}.`
});
};
const TITRES = [
['On a compté les vélos de chaque famille d\'un immeuble.', 'Vélos', 'Nombre de familles', 'Une famille sur deux a plus de vélos que la moyenne !', 'de familles qui ont plus de vélos que la moyenne', 'familles', 0],
['On a compté les animaux de chaque foyer d\'une rue.', 'Animaux', 'Nombre de foyers', 'Un foyer sur deux a plus d\'animaux que la moyenne !', 'de foyers qui ont plus d\'animaux que la moyenne', 'foyers', 0],
['Un club offre cinq séances d\'essai. On a compté celles que chaque inscrit a suivies.', 'Séances', 'Nombre d\'inscrits', 'Un inscrit sur deux est venu plus souvent que la moyenne !', 'd\'inscrits qui ont suivi plus de séances que la moyenne', 'inscrits', 1],
['Des visiteurs ont joué à un quiz de cinq questions. On a noté leur score.', 'Score', 'Nombre de joueurs', 'Un joueur sur deux a fait mieux que la moyenne !', 'de joueurs qui ont fait mieux que la moyenne', 'joueurs', 1]
];
const journal = () => {
const [debut, quoi, qui, titre, but, eux, grand] = pick(TITRES), N = pick([20, 25, 50]), V = [0, 1, 2, 3, 4, 5], plusDe = (E, m) => 100 * somme(E.filter((e, i) => V[i] > m)) / N;
const [E, m, p] = cherche(() => {
const c = range([0, N, ...V.slice(1).map(() => rnd(1, N - 1))]), d = V.map((i) => c[i + 1] - c[i]).sort((a, b) => b - a), e = pick([[0, 1, 2, 3, 4, 5], [1, 0, 2, 3, 4, 5], [3, 1, 0, 2, 4, 5]]).map((i) => d[i]);
if (grand) e.reverse();
const x = moyenne(serie(V, e)); return [e, x, plusDe(e, x)];
}, ([e, x, y]) => Math.min(...e) > 0 && x % 1 && Math.abs(y - 50) >= 10 && y >= 20 && new Set([y, 100 - y, y * N / 100, plusDe(e, 2.5), 50, x]).size === 6);
const n = p * N / 100, k = Math.ceil(m), sup = E.slice(k), T = somme(serie(V, E));
return exo({
title: 'Juger un titre de journal', skill: 'Critiquer une affirmation', answer: rep(p),
statement: `${debut}${tableau([[quoi, ...V.map((v) => `$${v}$`)], [qui, ...E.map((e) => `$${e}$`)]])}Le journal local en tire ce titre : « ${titre} »\n\n**En réalité, quel est le pourcentage ${but} ?**`,
hint1: 'Le titre parle de la moyenne. Il faut donc la calculer, avec les effectifs, avant de compter.', hint2: `Il y a $${N}$ ${eux}. La somme des produits est $${T}$ : la moyenne est $\\dfrac{${T}}{${N}} = ${nb(m)}$. Quelles colonnes sont au-dessus ?`,
solution: `**Moyenne.** On multiplie chaque valeur par son effectif : ${V.map((v, i) => `$${v} \\times ${E[i]} = ${v * E[i]}$`).join(' ; ')}. La somme des produits est $${T}$, pour $${N}$ ${eux} : $\\dfrac{${T}}{${N}} = ${nb(m)}$.\n\n**Au-dessus de la moyenne.** Ce sont les colonnes à partir de $${k}$ : $${sup.length > 1 ? `${sup.join(' + ')} = ${n}` : n}$ ${eux}.\n\n**Pourcentage.** $\\dfrac{${n}}{${N}} = ${nb(p / 100)} = ${nb(p)}\\,\\%$.\n\nLe titre est faux : ce n'est pas $50\\,\\%$, mais $${nb(p)}\\,\\%$. C'est la **médiane**, et non la moyenne, qui est au milieu de la série rangée.`,
fautes: [
{ a: 100 - p, m: 'C\'est le pourcentage de ceux qui sont **sous** la moyenne. La question porte sur les autres.' },
{ a: rep(p / 100), m: 'C\'est une fréquence écrite sous forme décimale. La question demande un pourcentage.' },
{ a: n, m: 'C\'est un effectif. Quelle part de l\'effectif total représente-t-il, en pourcentage ?' },
{ a: 50, m: 'C\'est ce qu\'affirme le journal. Calcule la moyenne, puis compte ceux qui la dépassent.' },
{ a: plusDe(E, 2.5), m: 'C\'est ce qu\'on trouve avec le milieu de la première ligne. La moyenne dépend aussi des effectifs : calcule-la.' },
{ a: rep(m), m: 'Tu as trouvé la moyenne. Il reste à compter ceux qui la dépassent, puis à écrire cette part en pourcentage.' }
]
});
};
const CELLULES = [['Enfants', 'Familles', [0, 1, 2, 3, 4]], ['Points', 'Lancers', [1, 2, 5, 10, 20]], ['Prix', 'Billets', [6, 8, 10, 12, 15]], ['Âge', 'Inscrits', [11, 12, 13, 14, 15]], ['Durée', 'Appels', [2, 4, 5, 8, 10]]];
const formules = () => {
const [quoi, qui, V] = pick(CELLULES), inverse = rnd(0, 1), frequence = rnd(1, 5) < 3, j = rnd(1, 3), c = 'BCDEF'[j], x = 1 + inverse, y = 2 - inverse, l = (i) => `B${i}:F${i}`;
const E = cherche(() => V.map(() => rnd(2, 12)), (e) => { const m = moyenne(serie(V, e)), f = e[j] / somme(e); return new Set(e).size === 5 && [moyenne(V), somme(V.map((v, i) => v * e[i])) / somme(V)].every((z) => Math.abs(z - m) > 0.2) && Math.abs(V[j] / somme(V) - f) > 0.02 && e[j] !== V[j]; });
const lignes = inverse ? [[qui, ...E], [quoi, ...V]] : [[quoi, ...V], [qui, ...E]], f = (s) => `\`${s}\``, produits = V.map((v, i) => v * E[i]);
if (!frequence) lignes.push(['Produit', ...produits]);
const [bon, faux] = frequence ? [`=${c}${y}/SOMME(${l(y)})`, [
[`=${c}${x}/SOMME(${l(x)})`, `La ligne ${x} contient les valeurs de la série. Une fréquence se calcule avec des effectifs.`],
[`=${c}${y}/5`, 'Diviser par 5, c\'est diviser par le nombre de colonnes. De quel total cherche-t-on une part ?'],
[`=SOMME(${l(y)})/${c}${y}`, 'Cette formule donne un nombre plus grand que 1. Une fréquence est toujours comprise entre 0 et 1.'],
[`=MOYENNE(${l(y)})`, 'Cette formule donne la moyenne des effectifs. Elle ne dit rien de la valeur demandée.']
]] : [`=SOMME(${l(3)})/SOMME(${l(y)})`, [
[`=MOYENNE(${l(x)})`, 'Cette formule compte chaque valeur une seule fois. À quoi servent les effectifs ?'],
[`=MOYENNE(${l(3)})`, 'MOYENNE divise par le nombre de cellules de la plage, ici 5. Y a-t-il seulement 5 valeurs dans la série ?'],
[`=SOMME(${l(3)})/SOMME(${l(x)})`, `Cette formule divise par la somme des nombres de la ligne ${x}. Cette ligne contient-elle des valeurs ou des effectifs ?`],
[`=SOMME(${l(x)})/SOMME(${l(y)})`, `Cette formule additionne la ligne ${x} sans tenir compte des effectifs. À quoi sert la ligne 3 ?`]
]];
return qcm({
title: 'Tableur : choisir la bonne formule', skill: 'Écrire une formule de tableur', bon: f(bon), faux: melange(faux).map(([a, b]) => [f(a), b]),
statement: `${feuille(lignes)}${frequence ? '' : 'La ligne 3 contient les produits des deux premières lignes.\n\n'}**Quelle formule donne ${frequence ? `la fréquence de la valeur $${V[j]}$` : 'la moyenne de cette série'} ?**`,
hint1: 'Quelle ligne contient les valeurs de la série ? Quelle ligne dit combien de fois chacune apparaît ?',
hint2: frequence ? `La valeur $${V[j]}$ apparaît $${E[j]}$ fois. L'effectif total est la somme des nombres de la ligne ${y}.` : 'On additionne les produits, puis on divise par l\'effectif total. Dans quelle ligne sont les effectifs ?',
solution: `Les effectifs sont dans la ligne ${y}. ${frequence ? `La valeur $${V[j]}$ a pour effectif $${E[j]}$, dans la cellule ${c}${y}. On divise` : `Le total des produits, ${f(`SOMME(${l(3)})`)}, vaut $${somme(produits)}$. On le divise`} par l'effectif total, ${f(`SOMME(${l(y)})`)}, qui vaut $${somme(E)}$.\n\nLa bonne formule est ${f(bon)}.`
});
};
const AFFICHES = [[['mars', 'avril'], 'd\'abonnés', 'abonnés de la chaîne'], [['2024', '2025'], 'de visiteurs', 'visiteurs par jour'], [['juin', 'juillet'], 'de vélos loués', 'vélos loués dans le mois']];
const trompeur = () => {
const [x, quoi, axe] = pick(AFFICHES), monte = rnd(0, 2) > 0, r = rnd(2, 4), hauteur = monte ? 100 * (r - 1) : 100 - 100 / r;
const [A, p] = cherche(() => [50 * rnd(4, 20), pick([4, 5, 6, 8, 9, 10, 12, 15])], ([a, t]) => { const d = a * t / 100, e = d / (r - 1); return d % 1 === 0 && [2, 4, 5, 6, 8, 10, 15, 20, 25, 30, 40, 50].includes(e) && d !== t && d !== hauteur; });
const d = A * p / 100, e = d / (r - 1), B = monte ? A + d : A - d, min = Math.min(A, B) - e;
return exo({
title: 'Graphique trompeur : la vraie évolution', skill: 'Critiquer un graphique', answer: rep(p),
statement: `Un journal publie ce graphique, avec ce titre : « ${['Deux', 'Trois', 'Quatre'][r - 2]} fois ${monte ? 'plus' : 'moins'} ${quoi} ! »${colonnes(x, [A, B], '', axe, min, e)}**En réalité, de quel pourcentage le nombre ${quoi} a-t-il ${monte ? 'augmenté' : 'baissé'} ?**`,
hint1: 'À quel nombre l\'axe vertical commence-t-il ? La hauteur d\'une barre ne donne donc pas sa valeur : il faut lire l\'axe.', hint2: `On lit $${nb(A)}$ en ${x[0]} et $${nb(B)}$ en ${x[1]}. Quelle part de la valeur de départ l'écart représente-t-il ?`,
solution: `L'axe commence à $${nb(min)}$, et non à $0$ : la hauteur des barres trompe. On lit donc les valeurs sur l'axe.\n\n• En ${x[0]} : $${nb(A)}$. En ${x[1]} : $${nb(B)}$.\n• Écart : $${nb(Math.max(A, B))} - ${nb(Math.min(A, B))} = ${nb(d)}$.\n• Part de la valeur de départ : $\\dfrac{${nb(d)}}{${nb(A)}} = ${nb(p / 100)} = ${p}\\,\\%$.\n\nLa ${monte ? 'hausse' : 'baisse'} est de $${p}\\,\\%$ seulement : le titre est faux.`,
fautes: [
{ a: rep(Math.round(10 * hauteur) / 10), m: 'Tu as comparé la hauteur des barres, comme le journal. Mais l\'axe vertical ne commence pas à $0$ : lis les valeurs.' },
{ a: d, m: 'C\'est l\'écart entre les deux valeurs, et non un pourcentage. Compare-le à la valeur de départ.' },
{ a: rep(Math.round(1000 * d / B) / 10), m: 'Tu as divisé l\'écart par la valeur d\'arrivée. Une évolution se compare à la valeur **de départ**.' },
{ a: rep(Math.round(1000 * B / A) / 10), m: 'Tu as comparé la valeur d\'arrivée à celle de départ, qui représente $100\\,\\%$. Il reste à trouver l\'écart avec $100\\,\\%$.' }
]
});
};
const GROUPES = [
{ texte: (a, b, x, p) => `Dans une école de musique, l'âge moyen des guitaristes est de $${a}$ ans, celui des pianistes de $${b}$ ans. ${p.nom} a $${x}$ ans et passe de la guitare au piano.`, noms: ['des guitaristes', 'des pianistes'], de: [10, 16], pas: 1 },
{ texte: (a, b, x, p) => `La taille moyenne est de $${a}$ cm dans l'équipe rouge et de $${b}$ cm dans l'équipe bleue. ${p.nom} mesure $${x}$ cm et passe de l'équipe rouge à l'équipe bleue.`, noms: ['de l\'équipe rouge', 'de l\'équipe bleue'], de: [158, 176], pas: 1 },
{ texte: (a, b, x, p) => `La masse moyenne des melons est de $${nb(a)}$ g dans la première caisse et de $${nb(b)}$ g dans la seconde. ${p.nom} prend un melon de $${nb(x)}$ g dans la première caisse et le met dans la seconde.`, noms: ['de la première caisse', 'de la seconde caisse'], de: [80, 110], pas: 10 }
];
const changement = () => {
const S = pick(GROUPES), v = () => S.pas * rnd(...S.de);
const EFFETS = [[1, 1, 'Les deux moyennes augmentent.', 'au-dessous de la première moyenne et au-dessus de la seconde'], [0, 0, 'Les deux moyennes baissent.', 'au-dessus de la première moyenne et au-dessous de la seconde'],
[1, 0, `La moyenne ${S.noms[0]} augmente, celle ${S.noms[1]} baisse.`, 'au-dessous des deux moyennes'], [0, 1, `La moyenne ${S.noms[0]} baisse, celle ${S.noms[1]} augmente.`, 'au-dessus des deux moyennes']];
const but = pick(EFFETS), [a, b, x] = cherche(() => [v(), v(), v()], ([i, j, k]) => Math.abs(i - j) > S.pas && k !== i && k !== j && k < i === !!but[0] && k > j === !!but[1]);
const bilan = (i, sens, s) => `**La moyenne ${S.noms[i]} ${sens ? 'augmente' : 'baisse'}.** ${s}`;
return qcm({
title: 'Changer de groupe : que deviennent les moyennes ?', skill: 'Raisonner sur une moyenne', statement: `${S.texte(a, b, x, prenoms(1)[0])}\n\n**Que deviennent les deux moyennes ?**`, bon: but[2],
faux: melange(EFFETS.filter((e) => e !== but)).map((e) => [e[2], `Pour cela, il faudrait que la valeur déplacée soit ${e[3]}. Est-ce le cas ?`]),
hint1: 'On ne connaît pas les effectifs, et ce n\'est pas gênant. Que devient une moyenne quand on ajoute une valeur plus grande qu\'elle ? Et quand on en retire une ?', hint2: `On compare $${nb(x)}$ à $${nb(a)}$, puis à $${nb(b)}$.`,
solution: `${bilan(0, but[0], `On retire une valeur plus ${x < a ? 'petite' : 'grande'} que la moyenne : $${nb(x)} ${x < a ? '<' : '>'} ${nb(a)}$. Sans elle, le partage équitable donne ${x < a ? 'plus' : 'moins'} à chacun.`)}\n\n${bilan(1, but[1], `On ajoute une valeur plus ${x < b ? 'petite' : 'grande'} que la moyenne : $${nb(x)} ${x < b ? '<' : '>'} ${nb(b)}$. Avec elle, le partage équitable donne ${x < b ? 'moins' : 'plus'} à chacun.`)}${but[0] === but[1] ? `\n\nLes deux moyennes ${but[0] ? 'augmentent' : 'baissent'} donc, et pourtant aucune valeur n'a changé : seuls les groupes ont changé.` : ''}`
});
};
const RANGEES = [
[(n) => `les prix, en euros, d'un même jeu dans $${n}$ magasins`, 'On ajoute un magasin, dont on ne connaît pas le prix.', '€', [24, 30], 6], [(n) => `les âges, en années, des $${n}$ inscrits à un stage`, 'Une personne de plus s\'inscrit. On ne connaît pas son âge.', 'ans', [9, 14], 6],
[(n) => `les durées, en minutes, de $${n}$ films`, 'On ajoute un film, dont on ne connaît pas la durée.', 'min', [72, 88], 12], [(n) => `les masses, en kilogrammes, de $${n}$ colis`, 'On ajoute un colis, dont on ne connaît pas la masse.', 'kg', [2, 6], 5]
];
const limite = () => {
const [quoi, ajout, u, de, ecart] = pick(RANGEES), n = rnd(6, 9), max = rnd(0, 1) === 1, N = n + 1, k = Math.ceil(N / 2), mot = max ? 'grande' : 'petite', e = (i) => `$${i}^\\text{e}$`;
const [l, a, b] = cherche(() => { let x = rnd(...de); const t = fois(n, () => (x += rnd(2, ecart))), s = max ? [...t, Infinity] : [-Infinity, ...t]; return [t, s[k - 1], s[N % 2 ? k - 1 : k]]; }, ([t, i, j]) => ![(i + j) / 2, mediane(t)].includes((t[0] + t[n - 1]) / 2)), M = (a + b) / 2;
return exo({
title: 'Jusqu\'où peut aller la médiane ?', skill: 'Raisonner sur une médiane', answer: rep(M),
statement: `Voici, dans l'ordre croissant, ${quoi(n)} :\n\n$${l.join('$ ; $')}$\n\n${ajout}\n\n**Quelle est la plus ${mot} valeur possible de la nouvelle médiane ?**`,
hint1: `Où se place la nouvelle valeur si elle est très ${mot} ? Et si elle est encore plus ${mot} ?`, hint2: `On place la nouvelle valeur ${max ? 'à la fin' : 'au début'} de la liste. Il y a maintenant $${N}$ valeurs : ${N % 2 ? `celle du milieu est la ${e(k)}.` : `au milieu, il y a la ${e(k)} et la ${e(k + 1)}.`}`,
solution: `La médiane est la plus ${mot} possible quand la nouvelle valeur se place ${max ? 'à la fin' : 'au début'} de la liste :\n\n$${(max ? [...l, '?'] : ['?', ...l]).join('$ ; $')}$\n\nMême ${max ? 'énorme' : 'minuscule'}, elle n'y prend qu'une place. Il y a maintenant $${N}$ valeurs. ${N % 2 ? `La médiane est la ${e(k)}.` : `La médiane est la moyenne de la ${e(k)} et de la ${e(k + 1)} :\n\n$$\\frac{${a} + ${b}}{2} = ${nb(M)}$$`}\n\nLa plus ${mot} médiane possible est $${nb(M)}$ ${u}.`,
fautes: [
{ a: rep(mediane(l)), m: 'C\'est la médiane **avant** l\'ajout. Avec une valeur de plus, les rangs du milieu changent.' },
{ a: max ? l[n - 1] : l[0], m: `C'est la plus ${mot} valeur de la liste. La médiane, elle, reste au milieu de la série rangée.` },
...(N % 2 ? [] : [{ a: max ? b : a, m: 'Avec un effectif total pair, la médiane est la moyenne des **deux** valeurs du milieu.' }, { a: rep(a + b / 2), m: SANS }]),
{ a: rep((l[0] + l[n - 1]) / 2), m: 'Tu as pris le milieu entre la plus petite et la plus grande valeur. La médiane dépend des rangs, et non des extrêmes.' }
]
});
};
const lue = (t) => (t.includes('~;~') ? t.split('~;~').map((s, i) => Number(s.match(i ? /-?\d+/ : /-?\d+(?=\D*$)/)[0])) : t.match(/\d+(?:\$?(?:,| ;) \$?\d+){3,}/)[0].split(/\D+/).map(Number));
const cases = (t) => [...t.matchAll(/\\text\{[^}]*\} & (.+?) \\\\/g)].map((m) => m[1].split(' & '));
const axes = (t) => {
const g = [...t.matchAll(/y="([\d.]+)" text-anchor="end"[^>]*>(\d+)</g)], u = (g[0][1] - g[1][1]) / g[1][2];
return [[...t.matchAll(/<rect [^>]*height="([\d.]+)"/g)].map((m) => Math.round(m[1] / u)), [...t.matchAll(/y="17[46]" text-anchor="middle"[^>]*>(\d+)</g)].map((m) => Number(m[1]))];
};
const nombre = (s) => Number(s.replace('{,}', '.').replace(',', '.'));
const rond = (x) => [10, 100].map((k) => rep(Math.round(x * k) / k));
const classe = (t) => [...t.matchAll(/\[(\d+) ; (\d+)\[/g)].pop().slice(1).map(Number);
const total = (t) => Number(t.match(/répartition de (\d+)/)[1]);
const borne = (t) => Number(t.match(/ à (\d+) \S+ \?/)[1]);
const DEUX = 'Le nombre de valeurs est pair : il y en a **deux** au milieu, et une seule ne suffit pas.';
const RANG = 'As-tu donné un **rang**, la place de la valeur du milieu ? Cherche la valeur qui occupe cette place dans la série rangée.';
const SANS = 'C\'est ce qu\'affiche la calculatrice quand la somme n\'est pas entre parenthèses : elle ne divise que le dernier nombre.';
const REPETE = 'As-tu compté une seule fois une valeur répétée ? Chaque valeur compte autant de fois qu\'elle apparaît.';
const uniques = (l, f) => { const u = [...new Set(l)]; return u.length < l.length ? [[f(u), REPETE]] : []; };
const parMoyenne = (t) => { const s = lue(t), l = range(s), n = l.length; return [
[somme(l), 'C\'est la somme des valeurs. Une moyenne est un partage équitable : il reste à diviser cette somme.'],
...uniques(l, (u) => rond(moyenne(u))),
[(l[0] + l[n - 1]) / 2, 'C\'est le milieu entre la plus petite et la plus grande valeur. Une moyenne tient compte de toutes les valeurs.'],
[mediane(l), 'C\'est la valeur du milieu de la série rangée : la **médiane**. Pour une moyenne, on additionne, puis on divise.'],
[rond(somme(l) - s[n - 1] + s[n - 1] / n), SANS],
[[...rond(somme(l) / (n - 1)), ...rond(somme(l) / (n + 1))], 'La somme est bonne, mais tu ne l\'as pas divisée par le bon nombre. Combien y a-t-il de valeurs ?']
]; };
const parMediane = (t) => { const l = lue(t), r = range(l), n = l.length, a = r[n / 2 - 1], b = r[n / 2]; return [
...(milieu(l) === mediane(l) ? [] : [[milieu(l), 'C\'est le milieu de la liste telle qu\'elle est écrite. Range d\'abord les valeurs dans l\'ordre croissant.']]),
...(n % 2 || a === b ? [] : [[[a, b], DEUX]]),
[rond(moyenne(l)), 'C\'est la **moyenne** de la série. La médiane est la valeur du milieu de la série rangée.'],
[(r[0] + r[n - 1]) / 2, 'C\'est le milieu entre la plus petite et la plus grande valeur. La médiane dépend de toute la série rangée.'],
...uniques(l, mediane),
[[n / 2, (n + 1) / 2], RANG],
...(n % 2 ? [] : [[a + b / 2, SANS]])
]; };
const parEtendue = (t) => { const l = lue(t), r = range(l), n = l.length; return [
[Math.abs(l[n - 1] - l[0]), 'C\'est l\'écart entre la première et la dernière valeur de la liste. Cherche la plus grande et la plus petite, où qu\'elles soient.'],
[[r[n - 1], r[0]], 'C\'est une valeur de la série. L\'étendue est un **écart** : celui qui sépare la plus grande et la plus petite valeur.'],
[r[0] + r[n - 1], 'C\'est la somme de la plus grande et de la plus petite valeur. Un écart se calcule avec une soustraction.'],
[[...rond(moyenne(l)), mediane(l)], 'La moyenne et la médiane donnent une valeur centrale. L\'étendue est l\'écart entre la plus grande et la plus petite valeur.']
]; };
const parTableau = (t) => { const [V, E] = cases(t).map((r) => r.map(Number)), l = serie(V, E), N = l.length, a = l[N / 2 - 1], b = l[N / 2]; return [
...(N % 2 || a === b ? [] : [[[a, b], DEUX]]),
[mediane(V), 'C\'est le milieu de la première ligne. Chaque valeur compte autant de fois que son effectif.'],
[V.filter((v, i) => E[i] === Math.max(...E)), 'Cette valeur a le plus grand effectif. La médiane est la valeur du milieu, quand toutes les valeurs sont rangées.'],
[[N / 2, (N + 1) / 2], RANG],
[[mediane(E), milieu(E)], 'As-tu cherché le milieu des effectifs ? Les valeurs de la série sont dans la première ligne du tableau.'],
[rond(moyenne(l)), 'C\'est la **moyenne** de la série. La médiane est la valeur du milieu, quand toutes les valeurs sont rangées.']
]; };
const parPoids = (V, E, mot) => { const p = somme(V.map((v, i) => v * E[i])); return [
[rond(moyenne(V)), `C'est la moyenne simple des valeurs. Chaque valeur compte autant de fois que son ${mot}.`],
[rond(p + V[V.length - 1] * E[E.length - 1] * (1 / somme(E) - 1)), SANS],
[p, `C'est la somme des produits. Il reste à la diviser par la somme des ${mot}s.`],
[rond(p / V.length), `C'est la somme des produits divisée par ${V.length}. Il faut la diviser par la somme des ${mot}s.`],
[rond(moyenne(E)), `C'est la moyenne des ${mot}s. Ils disent combien de fois compte chaque valeur.`]
]; };
const parFrequence = (e, N, E = []) => [
[e, 'C\'est un effectif. Une fréquence le compare à l\'effectif total : divise, puis écris le résultat en pourcentage.'],
[rep(e / N), 'C\'est la fréquence sous forme décimale. La question demande un pourcentage.'],
[E.filter((x) => x !== e).map((x) => 100 * x / N), 'C\'est la fréquence d\'une autre valeur ou d\'une autre classe. Relis la question.'],
[rond(100 * e / (N - e)), 'C\'est la comparaison de cet effectif avec tous les autres réunis. Une fréquence se calcule avec l\'effectif **total**.'],
[100 - 100 * e / N, 'C\'est la part de toutes les autres réponses réunies. Relis la question.']
];
const parTotal = (E, mot) => [
[E.length, `C'est le nombre de ${mot}s. Il faut additionner leurs hauteurs, lues sur l'axe vertical.`],
[Math.max(...E), 'C\'est la plus grande hauteur. Il faut additionner toutes les hauteurs.'],
[E.map((e) => somme(E) - e), `Il manque une hauteur dans ta somme. Vérifie que tu as compté chaque ${mot}.`]
];
const parCote = (t, b, apres, f = (x) => x) => { const [E, B] = axes(t), j = B.indexOf(b), l = apres ? E.slice(j) : E.slice(0, j).reverse(), S = somme(l); return [
[f(somme(E) - S), 'C\'est ce que donne l\'autre côté de la graduation. Relis la question : plus grand, ou plus petit ?'],
[f(l[0]), 'C\'est ce que donne un seul rectangle. Toutes les classes situées du bon côté de la graduation comptent.'],
[[f(S - l[0]), f(S + (apres ? E[j - 1] : E[j]))], 'Vérifie où commence ta somme : tu as pris un rectangle de trop, ou tu en as oublié un.']
]; };
const parBornes = (t, f = (x) => x) => { const l = lue(t), [a, b] = classe(t), n = (c) => f(l.filter(c).length); return [
[n((v) => v >= a && v <= b), `As-tu compté $${b}$ ? Le crochet est tourné vers l'extérieur : cette valeur va dans la classe suivante.`],
[n((v) => v > a && v < b), `As-tu oublié $${a}$ ? Le crochet est tourné vers l'intérieur : cette valeur est dans la classe.`]
]; };
const ESSAIS = [
[/toutes les notes d'une série, la moyenne/, 'Essaie avec les notes $10$ et $14$, puis ajoute les points à chacune. Compare les deux moyennes.'],
[/toutes les notes d'une série, l'étendue/, 'Essaie avec les notes $10$ et $14$, puis ajoute les points à chacune. L\'écart entre les deux a-t-il changé ?'],
[/valeur encore plus grande, la médiane/, 'Essaie avec $3$ ; $5$ ; $8$, puis remplace $8$ par $100$. Quelle valeur est au milieu ?'],
[/toujours l'une des valeurs/, 'Essaie avec la série $1$ ; $2$. Sa moyenne est-elle dans la liste ?'],
[/inférieures ou égales à sa médiane/, 'Essaie avec $3$ ; $5$ ; $8$ ; $9$ ; $9$. Combien de valeurs ne dépassent pas la médiane ?'],
[/multiplie toutes les valeurs.*la moyenne/, 'Essaie avec les notes $4$ et $6$, puis multiplie chacune. Compare les deux moyennes.'],
[/forcément la même médiane/, 'Essaie avec $1$ ; $2$ ; $9$, puis avec $3$ ; $4$ ; $5$. Compare les moyennes, puis les médianes.'],
[/toutes les notes d'une série, la médiane/, 'Essaie avec $8$ ; $10$ ; $15$, puis ajoute les points à chaque note. Quelle note est au milieu ?'],
[/multiplie toutes les valeurs.*l'étendue/, 'Essaie avec les notes $4$ et $6$, puis multiplie chacune. Compare les deux étendues.'],
[/toujours comprise entre/, 'Essaie avec $2$ ; $3$ ; $10$. Un partage équitable peut-il donner plus de $10$ à chacun, ou moins de $2$ ?'],
[/moitié des valeurs sont au-dessus/, 'Essaie avec $1$ ; $2$ ; $9$. Combien de valeurs dépassent la moyenne ?']
];
const ERREURS = {
'Calcul de la moyenne simple': parMoyenne, 'Moyenne simple': parMoyenne, 'Étendue d\'une série statistique': parEtendue, 'Étendue d\'une série': parEtendue,
'Médiane d\'une série non rangée (effectif impair)': parMediane, 'Médiane d\'une série non rangée (effectif pair)': parMediane, 'Détermination de la médiane (effectif impair)': parMediane, 'Détermination de la médiane (effectif pair)': parMediane,
'Médiane d\'une série impaire': parMediane, 'Corriger l\'erreur : médiane d\'une série paire': parMediane,
'Trouver l\'erreur : médiane d\'une série paire': (t, q) => [1, 2, 3, 4, 5, 6].map((n) => [n, n > t.match(/\*\*Ligne/g).length ? 'Ce travail n\'a pas autant de lignes. Relis les numéros écrits en gras.' : n < q.answer ? 'Cette ligne est juste. Refais son calcul pour t\'en assurer, puis lis la suite.' : 'Cette ligne découle d\'une ligne déjà fausse. On cherche la **première** ligne fausse.']),
'Médiane d\'une série donnée par un tableau (effectif impair)': parTableau, 'Médiane d\'une série donnée par un tableau (effectif pair)': parTableau,
'Moyenne pondérée par les effectifs': (t) => parPoids(...cases(t).map((r) => r.map(Number)), 'effectif'),
'Moyenne pondérée avec coefficients': (t) => parPoids(...[/Note \$(\d+)/g, /coefficient \$(\d+)/g].map((re) => [...t.matchAll(re)].map((m) => Number(m[1]))), 'coefficient'),
'Moyenne pondérée (Brevet)': () => parPoids([8, 12, 16], [10, 15, 5], 'effectif'),
'Calculer une fréquence en pourcentage': (t) => { const [V, e] = cases(t), E = e.map(Number); return parFrequence(E[V.findIndex((v) => v.replace(/\\text\{|\}/g, '') === t.match(/la valeur « (.+?) »/)[1])], somme(E), E); },
'Histogramme : fréquence d\'une classe': (t) => { const [E, B] = axes(t); return parFrequence(E[B.indexOf(classe(t)[0])], somme(E), E); },
'Lire un diagramme en barres : effectif total': (t) => { const [E, V] = axes(t); return [...parTotal(E, 'barre'), [somme(V), 'C\'est la somme des notes. Le nombre d\'élèves se lit sur l\'axe vertical, à la hauteur de chaque barre.']]; },
'Lire un histogramme : effectif total': (t) => parTotal(axes(t)[0], 'rectangle'),
'Lire un diagramme en barres : valeur la plus fréquente': (t) => { const [E, V] = axes(t); return [
[Math.max(...E), 'C\'est la hauteur de la plus grande barre : un nombre d\'élèves. La note est écrite sous cette barre.'],
[V[V.length - 1], 'C\'est la plus grande note. On cherche celle que le plus grand nombre d\'élèves a obtenue.']
]; },
'Lire un histogramme : amplitude des classes': (t) => { const [E, B] = axes(t); return [
[B[B.length - 1] - B[0], 'C\'est l\'écart entre les deux bouts de l\'axe. L\'amplitude se calcule sur une seule classe.'],
[[...E, E.length], 'C\'est la hauteur d\'un rectangle, ou le nombre de rectangles. L\'amplitude est la largeur d\'une classe : elle se lit sur l\'axe horizontal.']
]; },
'Lire un histogramme : effectif d\'une classe': (t) => { const [E, B] = axes(t), [a, b] = classe(t); return [
[E.filter((e) => e !== E[B.indexOf(a)]), 'C\'est la hauteur d\'un autre rectangle. Cherche celui qui est posé entre les deux bornes de la classe demandée.'],
[[a, b, b - a], 'Ce nombre vient de l\'axe horizontal, où on lit les bornes des classes. L\'effectif est la hauteur du rectangle.']
]; },
'Histogramme : regrouper des classes': (t) => parCote(t, borne(t), /supérieur/.test(t)), 'Lire un histogramme': (t) => parCote(t, 40, false),
'Histogramme : pourcentage sur plusieurs classes': (t) => { const N = total(t), [E, B] = axes(t), b = borne(t); return [...parFrequence(somme(E.slice(B.indexOf(b))), N).slice(0, 2), ...parCote(t, b, true, (x) => 100 * x / N)]; },
'Histogramme : retrouver un rectangle effacé': (t) => { const [E] = axes(t); return [
[somme(E), 'C\'est l\'effectif des classes visibles. Que faut-il leur ajouter pour retrouver l\'effectif total ?'],
[total(t), 'C\'est l\'effectif de toutes les classes réunies. Combien en vois-tu sur les autres rectangles ?'],
[E, 'C\'est la hauteur d\'un rectangle visible. L\'effectif de la classe effacée se calcule avec l\'effectif total.']
]; },
'Construire un histogramme : compter dans une classe': (t) => parBornes(t),
'Préparer un histogramme : compter par classe': (t) => [
[8, 'C\'est l\'effectif de la classe. Il reste à calculer la hauteur : chaque pomme compte pour $0{,}5$ cm.'],
[16, 'Tu as divisé par $0{,}5$. Chaque pomme ajoute $0{,}5$ cm à la hauteur : il faut multiplier.'], ...parBornes(t, (x) => x / 2)
],
'Construire un histogramme : hauteur d\'un rectangle': (t) => { const [noms, e] = cases(t), E = e.map(Number), x = E[noms.indexOf(`[${classe(t).join(' ; ')}[`)], k = Number(t.match(/on représente (\d+)/)[1]); return [
[x, 'C\'est l\'effectif de la classe. Un centimètre représente plusieurs individus : combien de centimètres faut-il ?'],
[x * k, `Tu as multiplié par $${k}$. Un centimètre suffit déjà pour $${k}$ individus : la hauteur est plus petite que l'effectif.`],
[E.filter((v) => v !== x).map((v) => v / k), 'C\'est la hauteur d\'un autre rectangle. Relis la classe demandée.']
]; },
'Construire un histogramme : respecter la proportionnalité': (t) => { const [, a, h] = t.match(/classe de (\d+) .*? hauteur de ([\d,]+) cm/), c = Number(t.match(/classe de (\d+) \S+ \?/)[1]); return [
[nombre(h) + c - a, `Tu as ${c > a ? 'ajouté' : 'retiré'} le même nombre à l'effectif et à la hauteur. Les hauteurs sont **proportionnelles** aux effectifs : cherche la hauteur pour un effectif de $1$.`],
[rond(a * nombre(h) / c), 'As-tu échangé les deux effectifs ? Un effectif plus grand donne une hauteur plus grande.']
]; },
'Interpréter une série : comparaison à la moyenne': (t) => { const l = lue(t), m = moyenne(l), n = l.filter((v) => v > m).length; return [
[n, 'C\'est un nombre de jours. La question demande un pourcentage.'],
[100 - 10 * n, 'C\'est la part des jours où la température est restée sous la moyenne. Relis la question.'],
[rep(m), 'C\'est la moyenne. Il reste à compter les jours où la température la dépasse.'],
[50, 'La moyenne ne coupe pas toujours une série en deux moitiés. Calcule-la, puis compte les jours où la température la dépasse.']
]; },
'Moyenne : retrouver une note manquante': (t) => { const [n, m, p] = t.match(/Après (\d+) contrôles.*?\$(\d+)\$[^$]*\$(\d+)\$/).slice(1).map(Number); return [
[p, 'C\'est la nouvelle moyenne, et non la dernière note. Compare les totaux de points avant et après ce contrôle.'],
[2 * p - m, `Tu as fait comme s'il n'y avait eu qu'un contrôle avant. La première moyenne compte pour $${n}$ notes.`],
[[(n + 1) * p, n * m], 'C\'est un total de points. Compare le total avant et le total après le dernier contrôle.'],
[Math.abs(p - m), 'C\'est l\'écart entre les deux moyennes. Une note de plus change le total des points, puis la moyenne.']
]; },
'Défi : effectif manquant': (t, q) => { const [v, e] = cases(t), V = v.map(Number), j = e.indexOf('x'), E = e.map((s) => (s === 'x' ? 0 : Number(s))), m = nombre(t.match(/par logement est \$([^$]+)\$/)[1]), N = somme(E); return [
[rond((m * N - somme(V.map((s, i) => s * E[i]))) / V[j]), 'Tu as oublié que les $x$ logements changent aussi l\'effectif total : il faut compter $x$ en haut et en bas du quotient.'],
[N, 'C\'est l\'effectif total sans les $x$ logements. Écris la moyenne avec $x$, au numérateur et au dénominateur.'],
[N + Number(q.answer), 'C\'est l\'effectif total. On demande seulement l\'effectif caché par $x$.'],
[V[j], 'C\'est le nombre de pièces de cette colonne. Ici, $x$ est un nombre de logements.']
]; },
'Défi : moyenne de deux groupes réunis': (t) => [[rond(moyenne([...t.matchAll(/moyenne de \$([^$]+)\$/g)].map((m) => nombre(m[1])))), 'C\'est la moyenne des deux moyennes. Les classes n\'ont pas le même effectif : reviens au total des points de chacune.']],
'Défi : vrai ou faux en statistiques': (t, q) => ESSAIS.filter(([re]) => re.test(t)).map(([, m]) => [q.answer === 'vrai' ? ['faux', 'fausse'] : ['vrai', 'vraie'], m]),
'Défi Seconde : Rétro-calcul statistique (Équation de moyenne cible)': (t) => { const P = [...t.matchAll(/\$(\d+)\/20\$ \(coeff \$(\d+)\$\)/g)].map((m) => [Number(m[1]), Number(m[2])]), c = Number(t.match(/final de coefficient \$(\d+)\$/)[1]), m = nombre(t.match(/exactement \$([^/$]+)\//)[1]); return [
[rond(m), 'C\'est la moyenne visée. L\'examen doit compenser les notes déjà obtenues : écris une équation.'],
[rond(m * (somme(P.map((x) => x[1])) + c) - somme(P.map((x) => x[0] * x[1]))), `C'est le nombre de points à gagner. L'examen compte coefficient $${c}$ : quelle note donne ce nombre de points ?`],
[rond(4 * m - somme(P.map((x) => x[0]))), 'Tu as compté une seule fois chaque note. Multiplie d\'abord chaque note par son coefficient.']
]; },
'Défi : Retrouver une valeur, puis la médiane': () => [
[7, 'C\'est la valeur de $x$. Range maintenant les six valeurs, puis cherche la médiane.'],
[9, 'C\'est la médiane des cinq valeurs connues. Avec $x$, il y a six valeurs, donc **deux** valeurs au milieu.'],
[10, 'C\'est la moyenne, donnée dans l\'énoncé. On demande la médiane.'],
[11, 'C\'est le milieu de la liste telle qu\'elle est écrite. Range d\'abord les six valeurs dans l\'ordre croissant.'],
[60, 'C\'est la somme des six valeurs. Elle sert à trouver $x$.']
]
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_Org2(q) {
const f = ERREURS[q.title], ecrit = (x) => String(x).replace('.', ','), vus = new Set([ecrit(q.answer)]);
return (f ? f(q.statement, q) : []).map(([a, m]) => ({ a: [].concat(a).map(ecrit).filter((x) => !vus.has(x) && vus.add(x)), m })).filter((e) => e.a.length);
},
familles_Org2() { return { 1: [indicateur, etendue, quelCalcul], 2: [medianeBarres, affichage, controler], 3: [comparer, journal, formules], 4: [trompeur, changement, limite] }; }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["Org2"] = "4f615e";
