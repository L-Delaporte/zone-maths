// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/generators6e.js, js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateOrg2(tier = 1, mastery = 0) {
return this._h3a_run('Org2', tier, mastery, {
1: ['L', 'freq1', 'bar1', 'med1', 'hist1'],
2: ['L', 'wmean2', 'medtab2', 'even2', 'hist2'],
3: ['L', 'medeven3', 'addval3', 'interp3', 'hist3'],
4: ['L', 'merge4', 'missing4', 'vf4', 'hist4']
});
},
generateOrg4(tier = 1, mastery = 0) {
return this._h3a_run('Org4', tier, mastery, {
1: ['L', 'contr1', 'letters1', 'wheel1'],
2: ['L', 'missing2', 'number2', 'freq2', 'simul2'],
3: ['L', 'table3', 'dice3', 'indep3', 'simul3'],
4: ['L', 'atleast4', 'add4', 'game4', 'tree3']
});
},
generate4D1(tier = 1, mastery = 0) {
return this._h4_run('4D1', tier, mastery);
},
generate5D1(tier = 1, mastery = 0) {
return this._h5_run('5D1', tier, mastery);
},
generate5D2(tier = 1, mastery = 0) {
return this._h5_run('5D2', tier, mastery);
},
generate4D2(tier = 1, mastery = 0) {
return this._h4_run('4D2', tier, mastery);
},
_h4_figStat(W, H, label, inner, maxW = 360) {
return `<div class="geo-figure-wrapper" style="text-align:center; margin:0.85rem auto;"><svg class="geo-svg-figure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="max-width:${maxW}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${inner}</svg></div>\n`;
},
_h4_svgPie(parts) {
const W = 420, H = 236, cx = 210, cy = 118, r = 82, C = ['#2563eb', '#f59e0b', '#10b981', '#db2777', '#7c3aed'];
const P = (a, R) => [cx + R * Math.sin(a * Math.PI / 180), cy - R * Math.cos(a * Math.PI / 180)];
let inner = '', lab = '', a = 0;
parts.forEach((p, i) => {
const [x1, y1] = P(a, r), [x2, y2] = P(a + p.d, r), [lx, ly] = P(a + p.d / 2, r + 10), dx = lx - cx;
inner += `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${p.d > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${C[i % C.length]}" fill-opacity="0.7" stroke="var(--text-main, #334155)" stroke-width="1.2"/>`;
lab += this._h5_tx(lx, ly + 4, p.t, { anchor: Math.abs(dx) < 4 ? 'middle' : dx > 0 ? 'start' : 'end', size: 12 });
a += p.d;
});
return this._h4_figStat(W, H, `Diagramme circulaire. ${parts.map(p => p.t).join(' ; ')}.`, inner + lab, 380);
},
_h4_svgBatons(v, e, xLabel, yLabel = 'Effectif') {
const W = 360, H = 240, ml = 40, mr = 16, mt = 26, mb = 46, top = Math.max(...e), y0 = H - mb;
const Y = n => y0 - n * (H - mb - mt) / top, step = v.length > 1 ? (W - ml - mr - 52) / (v.length - 1) : 0, X = i => ml + 26 + i * step;
let inner = '';
for (let n = 0; n <= top; n++) inner += this._h5_ln(ml, Y(n), W - mr, Y(n), { stroke: 'var(--border-color, #cbd5e1)', w: 0.8 }) + this._h5_tx(ml - 6, Y(n) + 4, n, { anchor: 'end', size: 11, weight: 500 });
inner += this._h5_ln(ml, y0, W - mr, y0) + this._h5_ln(ml, y0, ml, mt - 8);
v.forEach((x, i) => { inner += this._h5_ln(X(i), y0, X(i), Y(e[i]), { stroke: '#2563eb', w: 6 }) + this._h5_ln(X(i), y0, X(i), y0 + 4, { w: 1.2 }) + this._h5_tx(X(i), y0 + 18, x, { size: 12 }); });
inner += this._h5_tx(ml - 4, 14, yLabel, { anchor: 'start', size: 12 }) + this._h5_tx((ml + W - mr) / 2, H - 8, xLabel, { size: 12 });
return this._h4_figStat(W, H, `Diagramme en bâtons. ${v.map((x, i) => `${x} : effectif ${e[i]}`).join(' ; ')}.`, inner);
},
_h4_cfg4D1() {
const MOY = 'Moyenne d\'une série : $\\bar{x} = \\frac{\\text{somme des valeurs}}{\\text{effectif total}}$.';
const POND = 'Moyenne pondérée : $\\bar{x} = \\frac{\\text{somme des (valeur} \\times \\text{coefficient ou effectif)}}{\\text{somme des coefficients ou des effectifs}}$.';
return {
bw: [1.5, 1.5, 0, 0],
h2: MOY,
patch: [
[/Calcul de la moyenne d'une série/, { h1: 'Additionne toutes les valeurs de la série, puis divise par le nombre de valeurs.', h2: MOY }],
[/Moyenne de \d+ notes/, { h1: 'Compte les notes, fais leur somme, puis partage cette somme équitablement entre les notes.', h2: MOY }],
[/Note manquante/, { h1: 'Calcule le total des points nécessaire pour atteindre la moyenne visée sur toutes les notes, puis retire les points déjà obtenus.', h2: `${MOY} Donc somme des valeurs = moyenne $\\times$ effectif.` }],
[/pondérée par les effectifs/, { h1: 'Chaque note compte autant de fois que d\'élèves l\'ont obtenue : multiplie chaque note par son effectif, additionne, puis divise par l\'effectif total.', h2: POND }],
[/coefficients d'évaluation/, { h1: 'Multiplie chaque note par son coefficient, additionne, puis divise par la somme des coefficients.', h2: POND }]
]
};
},
_h4_cfg4D2() {
const CONTR = 'Événement contraire : $P(\\text{non } A) = 1 - P(A)$. La somme des probabilités de toutes les issues d\'une expérience vaut 1.';
const EQUI = 'Situation d\'équiprobabilité : $P = \\frac{\\text{nombre d\'issues favorables}}{\\text{nombre total d\'issues}}$.';
const ARBRE = 'Sur un arbre, on multiplie les probabilités le long d\'un chemin, et on additionne les probabilités des chemins qui réalisent l\'événement.';
return {
bw: [2.5, 2.5, 0.5, 0.5],
h2: CONTR,
patch: [
[/Calcul de l'événement contraire/, { h1: 'L\'événement et son contraire se partagent toutes les issues : leurs probabilités se complètent jusqu\'à 1.', h2: CONTR }],
[/contraire sous forme de fraction/, { h1: 'Écris 1 sous la forme d\'une fraction de même dénominateur, puis soustrais.', h2: `${CONTR} Et $1 = \\frac{n}{n}$.` }],
[/Somme des probabilités/, { h1: 'Pense à un exemple simple (une pièce : pile ou face). Que vaut la somme des deux probabilités ?', h2: 'Une probabilité est comprise entre 0 et 1. L\'événement certain (« obtenir l\'une des issues possibles ») a pour probabilité 1.' }],
[/Tirage sans succès/, { h1: 'Compte les billets perdants, ou utilise l\'événement contraire de « gagner ».', h2: `${CONTR} ${EQUI}` }],
[/ne pas tirer une couleur/, { h1: 'Compte toutes les boules qui ne sont pas de la couleur citée, ou calcule la probabilité de cette couleur puis passe au contraire.', h2: `${CONTR} ${EQUI}` }],
[/Ne pas obtenir un résultat donné/, { h1: 'Commence par la probabilité d\'obtenir ce résultat, puis utilise l\'événement contraire.', h2: `${CONTR} ${EQUI}` }],
[/Deux lancers de pièces/, { h1: 'Dessine l\'arbre des deux lancers : combien y a-t-il de chemins, et lesquels conviennent ?', h2: `${ARBRE} Chaque chemin a ici la même probabilité.` }],
[/deux épreuves successives/, { h1: 'Fais un arbre : première épreuve la pièce, deuxième épreuve le dé. Cherche la probabilité de chaque branche du chemin demandé.', h2: ARBRE }],
[/tirage successif avec remise/i, { h1: 'Avec remise, la composition de l\'urne est la même aux deux tirages : la probabilité sur chaque branche du chemin est identique.', h2: ARBRE }],
[/couleurs distinctes avec remise/, { h1: 'Deux chemins de l\'arbre donnent deux couleurs différentes (l\'ordre compte) : calcule chacun puis additionne.', h2: ARBRE }]
]
};
},
_h4_base4D1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['moyenne_4', 'moyenne_5', 'note_cible']);
if (subType === 'moyenne_4') {
let vals, avg, rang;
do { vals = Array.from({ length: 4 }, () => this.randInt(6, 19)); avg = vals.reduce((a, b) => a + b, 0) / 4; rang = [...vals].sort((a, b) => a - b); } while (!Number.isInteger(avg) || new Set(vals).size < 4 || (rang[1] + rang[2]) / 2 === avg || (vals[0] + vals[3]) / 2 === avg);
return {
chapterId: '4D1',
tier: 1,
title: "Calcul de la moyenne d'une série",
statement: `Calculer la moyenne de la série statistique suivante :\n$$${vals.join('~;~')}$$`,
type: "exact",
answer: String(avg),
hint1: "Additionne les 4 valeurs puis divise le résultat par 4.",
solution: `$$\\bar{x} = \\frac{${vals.join(' + ')}}{4} = \\frac{${vals.reduce((a,b)=>a+b,0)}}{4} = ${avg}$$`
};
} else if (subType === 'moyenne_5') {
let vals, avg;
do { vals = Array.from({ length: 5 }, () => this.randInt(5, 19)); avg = vals.reduce((a, b) => a + b, 0) / 5; } while (!Number.isInteger(avg) || new Set(vals).size < 5 || [...vals].sort((a, b) => a - b)[2] === avg);
return {
chapterId: '4D1',
tier: 1,
title: "Moyenne de 5 notes",
statement: `Calculer la moyenne des 5 notes suivantes :\n$$${vals.join('~;~')}$$`,
type: "exact",
answer: String(avg),
hint1: "Fais la somme des 5 notes puis divise par 5.",
solution: `$$\\bar{x} = \\frac{${vals.join(' + ')}}{5} = \\frac{${vals.reduce((a,b)=>a+b,0)}}{5} = ${avg}$$`
};
} else {
let target, n1, n2, n3, x;
do {
target = this.randInt(10, 15);
n1 = this.randInt(target - 4, target - 1);
n2 = this.randInt(target, target + 3);
n3 = this.randInt(target - 3, target + 2);
x = 4 * target - (n1 + n2 + n3);
} while (x < 0 || x > 20 || x === target || Math.max(n1, n2, n3) > 20);
return {
chapterId: '4D1',
tier: 1,
title: "Note manquante pour une moyenne cible",
statement: `Un élève a obtenu les notes $${n1}$, $${n2}$ et $${n3}$ aux trois premiers devoirs.\n**Quelle note doit-il obtenir au 4e devoir pour avoir exactement $${target}$ de moyenne ?**`,
type: "exact",
answer: String(x),
hint1: `Le total des 4 notes doit être de $4 \\times ${target} = ${4 * target}$. Calcule ce total moins la somme des 3 premières notes.`,
solution: `Total requis : $4 \\times ${target} = ${4 * target}$.\nSomme actuelle : $${n1} + ${n2} + ${n3} = ${n1 + n2 + n3}$.\nNote nécessaire : $${4 * target} - ${n1 + n2 + n3} = ${x}$.`
};
}
} else if (t === 2) {
const subType = this.randChoice(['ponderee_effectifs', 'coefficients']);
if (subType === 'ponderee_effectifs') {
let n1, n2, n3, e1, e2, e3;
do { n1 = this.randInt(8, 11); n2 = this.randInt(12, 14); n3 = this.randInt(15, 18); e1 = this.randInt(2, 3); e2 = this.randInt(3, 4); e3 = 10 - (e1 + e2); } while (Math.abs((n1 * e1 + n2 * e2 + n3 * e3) / 10 - (n1 + n2 + n3) / 3) < 0.1);
const totalPoints = n1 * e1 + n2 * e2 + n3 * e3;
const avg = (totalPoints / 10).toFixed(1).replace('.0', '');
return {
chapterId: '4D1',
tier: 2,
title: "Moyenne pondérée par les effectifs",
statement: `Dans une classe, les notes à un devoir sont réparties ainsi :\n- Note ${n1} : ${e1} élèves\n- Note ${n2} : ${e2} élèves\n- Note ${n3} : ${e3} élèves\n\n**Calculer la moyenne de la classe à ce devoir.**`,
type: "exact",
answer: this.formatDecimal(avg, { text: true }),
hint1: `Calcule l'effectif total ($${e1} + ${e2} + ${e3} = 10$), puis la somme pondérée des notes divisée par 10.`,
solution: `$$\\bar{x} = \\frac{${n1} \\times ${e1} + ${n2} \\times ${e2} + ${n3} \\times ${e3}}{${e1} + ${e2} + ${e3}} = \\frac{${totalPoints}}{10} = ${avg}$$`
};
} else {
let note1, note2, note3;
do { note1 = this.randInt(8, 14); note2 = this.randInt(10, 16); note3 = this.randInt(12, 18); } while (Math.abs((note1 + 2 * note2 + 2 * note3) / 5 - (note1 + note2 + note3) / 3) < 0.1);
const c1 = 1;
const c2 = 2;
const c3 = 2;
const totalPoints = note1 * c1 + note2 * c2 + note3 * c3;
const avg = (totalPoints / 5).toFixed(1).replace('.0', '');
return {
chapterId: '4D1',
tier: 2,
title: "Moyenne avec coefficients d'évaluation",
statement: `Un élève a obtenu les notes suivantes :\n- Devoir maison (coef 1) : $${note1}$\n- Interrogation (coef 2) : $${note2}$\n- Contrôle bilan (coef 2) : $${note3}$\n\n**Calculer sa moyenne pondérée (somme des coefficients = 5).**`,
type: "exact",
answer: this.formatDecimal(avg, { text: true }),
hint1: `Multiplie chaque note par son coefficient : $(${note1} \\times 1 + ${note2} \\times 2 + ${note3} \\times 2)$, puis divise par 5.`,
solution: `$$\\bar{x} = \\frac{${note1} \\times 1 + ${note2} \\times 2 + ${note3} \\times 2}{1 + 2 + 2} = \\frac{${totalPoints}}{5} = ${avg}$$`
};
}
} else if (t === 3) {
const subType = this.randChoice(['urne', 'de_6', 'cartes']);
if (subType === 'urne') {
const r = this.randInt(3, 7);
const b = this.randInt(4, 8);
const v = this.randInt(2, 5);
const tot = r + b + v;
const [sN, sD] = this.simplifyFraction(r, tot);
return {
chapterId: '4D1',
tier: 3,
title: "Probabilité dans une urne opaque",
statement: `Une urne contient $${r}$ boules rouges, $${b}$ boules bleues et $${v}$ boules vertes.\nOn tire une boule au hasard.\n**Quelle est la probabilité de tirer une boule rouge ?** (Réponse sous forme de fraction)`,
type: "exact",
answer: `${sN}/${sD}`,
placeholder: "Ex: 1/4",
hint1: `Nombre d'issues favorables : $${r}$. Nombre total d'issues : $${r} + ${b} + ${v} = ${tot}$.`,
solution: `$$P = \\frac{${r}}{${tot}} = ${this.formatFraction(r, tot)}$$`
};
} else if (subType === 'de_6') {
const cases = [
{ q: "d'obtenir un nombre pair", num: 3, den: 6, fav: "\\{2~;~4~;~6\\}" },
{ q: "d'obtenir un multiple de 3", num: 2, den: 6, fav: "\\{3~;~6\\}" },
{ q: "d'obtenir un nombre strictement supérieur à 4", num: 2, den: 6, fav: "\\{5~;~6\\}" },
{ q: "d'obtenir un diviseur de 6", num: 4, den: 6, fav: "\\{1~;~2~;~3~;~6\\}" }
];
const c = this.randChoice(cases);
const [sN, sD] = this.simplifyFraction(c.num, c.den);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: '4D1',
tier: 3,
title: "Probabilité au lancer de dé équilibré",
statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité ${c.q} ?** (Réponse sous forme de fraction)`,
type: "exact",
answer: ansStr,
placeholder: "Ex: 1/2",
hint1: `Identifie les faces favorables : $${c.fav}$. Il y en a $${c.num}$ sur $6$.`,
solution: `Issues favorables : $${c.fav}$, soit $${c.num}$ issues sur $6$ :\n$$P = \\frac{${c.num}}{6} = ${ansStr}$$`
};
} else {
const cases = [
{ q: "de tirer un Cœur", num: 8, den: 32, label: "8 cœurs sur 32 cartes" },
{ q: "de tirer un As", num: 4, den: 32, label: "4 as sur 32 cartes" },
{ q: "de tirer une figure (Valet, Dame ou Roi)", num: 12, den: 32, label: "12 figures sur 32 cartes" },
{ q: "de tirer une carte rouge (Cœur ou Carreau)", num: 16, den: 32, label: "16 cartes rouges sur 32 cartes" }
];
const c = this.randChoice(cases);
const [sN, sD] = this.simplifyFraction(c.num, c.den);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: '4D1',
tier: 3,
title: "Probabilité dans un jeu de 32 cartes",
statement: `Dans un jeu standard de 32 cartes bien mélangé, on tire une carte au hasard.\n**Quelle est la probabilité ${c.q} ?** (Réponse sous forme de fraction)`,
type: "exact",
answer: ansStr,
placeholder: "Ex: 1/4",
hint1: `Compte le nombre d'issues favorables dans un jeu de 32 cartes (${c.label}).`,
solution: `Il y a ${c.label} :\n$$P = \\frac{${c.num}}{32} = ${ansStr}$$`
};
}
} else {
let N, P;
do {
P = this.randChoice([5, 10, 12, 15, 20, 25, 30, 35, 40, 45, 60, 75]);
N = 20 * this.randInt(2, 20);
} while ((N * P) % 100 !== 0);
const E = (N * P) / 100;
const club = this.randChoice(['natation', 'football', 'basket', 'judo', 'tennis de table', 'athlétisme', 'escalade', 'handball']);
return {
chapterId: '4D1',
tier: 4,
title: "Défi : Rétro-calcul de l'effectif total à partir d'un pourcentage",
statement: `Dans une association sportive, il y a $${E}$ adhérents inscrits à la section ${club}.\nCe nombre représente exactement $${P}\\%$ de l'ensemble des adhérents de l'association.\n\n**Quel est le nombre total d'adhérents de l'association ?**`,
type: "exact",
answer: String(N),
hint1: `Si $${P}\\%$ correspond à $${E}$ personnes, alors $100\\%$ correspond à : $\\frac{${E} \\times 100}{${P}}$.`,
solution: `Par proportionnalité :\n$$N = \\frac{${E} \\times 100}{${P}} = ${N}\\text{ adhérents}$$`
};
}
},
_h4_fams4D1(t) {
const Q = o => this._h4_Q('4D1', t, o);
const fd = v => this.formatDecimal(v);
const rep = v => this.formatDecimal(v, { text: true });
const L = a => a.map(x => fd(x)).join(' ~;~ ');
const sorted = a => [...a].sort((x, y) => x - y);
const med = a => { const s = sorted(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const MED = 'La **médiane** d\'une série rangée dans l\'ordre croissant partage la série en deux groupes de même effectif : au moins la moitié des valeurs lui sont inférieures ou égales, au moins la moitié lui sont supérieures ou égales. Effectif impair : c\'est la valeur du milieu ; effectif pair : la moyenne des deux valeurs du milieu.';
const ETE = 'L\'**étendue** d\'une série est la différence entre la plus grande et la plus petite valeur : elle mesure la dispersion des valeurs.';
const POND = 'Moyenne pondérée : $\\bar{x} = \\frac{\\text{somme des (valeur} \\times \\text{coefficient)}}{\\text{somme des coefficients}}$.';
const ctxs = [['temps (en min) mis par des élèves pour rentrer chez eux', 'min'], ['nombres de SMS envoyés dans la journée par des amis', ''], ['tailles (en cm) de plants de tomates', 'cm'], ['points marqués par une équipe de basket lors de ses derniers matchs', '']];
const SEC = [
{ h: 'Moyen de transport', t: 'leur moyen de transport pour venir au collège', c: ['Bus', 'Vélo', 'À pied', 'Voiture'] },
{ h: 'Sport préféré', t: 'leur sport préféré', c: ['Football', 'Natation', 'Danse', 'Judo'] },
{ h: 'Dessert préféré', t: 'leur dessert préféré', c: ['Fruit', 'Yaourt', 'Gâteau', 'Glace'] },
{ h: 'Style de musique', t: 'leur style de musique préféré', c: ['Rap', 'Pop', 'Rock', 'Classique'] },
{ h: 'Animal préféré', t: 'leur animal préféré', c: ['Chat', 'Chien', 'Lapin', 'Cheval'] },
{ h: 'Loisir préféré', t: 'leur loisir préféré', c: ['Lecture', 'Jeux vidéo', 'Cinéma', 'Musique'] }
];
const secteurs = Ns => {
const s = this.randChoice(SEC), k = this.randChoice([3, 4]), N = this.randChoice(Ns), c = this.shuffle([...s.c]).slice(0, k), mini = Math.ceil(N / 10);
let e; do { e = Array.from({ length: k - 1 }, () => this.randInt(mini, Math.floor(N / 2))); e.push(N - e.reduce((a, x) => a + x, 0)); } while (e[k - 1] < mini);
return { s, N, c, e, d: e.map(x => x * 360 / N) };
};
const disque = (c, d, masque = -1) => this._h4_svgPie(c.map((x, i) => ({ t: `${x} : ${i === masque ? '?' : `${d[i]}°`}`, d: d[i] })));
const BAT = [
{ q: 'la pointure des', x: 'Pointure', v0: () => this.randInt(36, 38) },
{ q: 'la note sur 10 obtenue à une interrogation par les', x: 'Note sur 10', v0: () => this.randInt(3, 5) },
{ q: 'le nombre de livres lus pendant les vacances par les', x: 'Nombre de livres', v0: () => this.randInt(0, 1) },
{ q: 'le nombre de films vus pendant les vacances par les', x: 'Nombre de films', v0: () => 0 },
{ q: 'le nombre de buts marqués lors d\'un tournoi par les', x: 'Nombre de buts', v0: () => 0 }
];
const deplie = (v, e) => { const f = []; v.forEach((x, i) => { for (let j = 0; j < e[i]; j++) f.push(x); }); return f; };
const batons = (k, eMax, ok) => {
const c = this.randChoice(BAT), a = c.v0(), v = Array.from({ length: k }, (_, i) => a + i);
let e, N, f;
do { e = v.map(() => this.randInt(1, eMax)); N = e.reduce((s, x) => s + x, 0); f = deplie(v, e); } while (!ok(N, f));
return { c, v, e, N, m: med(f) };
};
const premierBaton = (v, e) => (e[0] === 1 ? `La valeur $${v[0]}$ occupe le rang $1$` : `La valeur $${v[0]}$ occupe les rangs $1$ à $${e[0]}$`) + `, et la valeur suivante commence au rang $${e[0] + 1}$.`;
const batSol = (v, e, titre = 'Étape 1 (lecture).') => {
const N = e.reduce((s, x) => s + x, 0), f = deplie(v, e), m = med(f); let cum = 0; const cu = e.map(x => (cum += x));
const rang = N % 2 ? `Cet effectif est impair : la médiane est la $${(N + 1) / 2}$e valeur.` : `Cet effectif est pair : la médiane est la moyenne des $${N / 2}$e et $${N / 2 + 1}$e valeurs.`;
const fin = N % 2 ? `La $${(N + 1) / 2}$e valeur est $${fd(m)}$.` : f[N / 2 - 1] === f[N / 2] ? `Les $${N / 2}$e et $${N / 2 + 1}$e valeurs sont toutes les deux égales à $${fd(m)}$.` : `La $${N / 2}$e valeur est $${f[N / 2 - 1]}$ et la $${N / 2 + 1}$e est $${f[N / 2]}$, d'où $\\frac{${f[N / 2 - 1]} + ${f[N / 2]}}{2} = ${fd(m)}$.`;
return `**${titre}** ${v.map((x, i) => `$${x}$ (effectif $${e[i]}$)`).join(' ; ')}.\n**Étape 2 (effectif total).** $${e.join(' + ')} = ${N}$. ${rang}\n**Étape 3 (effectifs cumulés : dernier rang atteint par chaque valeur).** $${cu.join(' ~;~ ')}$.\n${fin}\n**Conclusion :** la médiane est $${fd(m)}$.`;
};
const T = {
1: [
() => {
const { s, N, c, d } = secteurs([20, 24, 30, 36, 40, 60]);
const i = this.randInt(0, c.length - 1), rep = d[i] * N / 360;
return Q({
title: 'Lire un diagramme circulaire',
statement: `On a demandé à $${N}$ élèves ${s.t}. Le diagramme circulaire ci-dessous représente leurs réponses.\n${disque(c, d)}\n**Combien d'élèves ont répondu « ${c[i]} » ?**`,
answer: String(rep),
hint1: 'Le disque entier ($360^\\circ$) représente tous les élèves interrogés : l\'effectif d\'une réponse est proportionnel à l\'angle de son secteur.',
hint2: `Le secteur « ${c[i]} » occupe $\\frac{${d[i]}}{360}$ du disque : il représente la même fraction des $${N}$ élèves.`,
solution: `**Étape 1 (fraction du disque).** Le secteur « ${c[i]} » a un angle de $${d[i]}^\\circ$ : il occupe $\\frac{${d[i]}}{360} = ${this.formatFraction(d[i], 360)}$ du disque.\n**Étape 2 (effectif).** $\\frac{${d[i]}}{360} \\times ${N} = ${rep}$.\n**Conclusion :** $${rep}$ élèves ont répondu « ${c[i]} ».`,
_v: { k: '4D1.pieEff', d: d[i], N }
});
},
() => {
const { c, v, e, N, m } = batons(this.randChoice([4, 5]), 4, n => n % 2 === 1 && n >= 7);
return Q({
title: 'Médiane sur un diagramme en bâtons',
statement: `Le diagramme en bâtons ci-dessous donne ${c.q} $${N}$ élèves d'un groupe.\n${this._h4_svgBatons(v, e, c.x)}\n**Déterminer la médiane de cette série.**`,
answer: String(m),
hint1: 'La hauteur d\'un bâton indique combien de fois la valeur apparaît. L\'effectif total est impair : cherche le rang du milieu, puis additionne les hauteurs des bâtons de gauche à droite jusqu\'à l\'atteindre.',
hint2: `${premierBaton(v, e)} Continue ainsi jusqu'au rang du milieu.`,
solution: batSol(v, e),
_v: { k: '4D1.medTab', v, e }
});
},
() => {
const n = this.randInt(6, 9); const a = Array.from({ length: n }, () => this.randInt(3, 60));
const mx = Math.max(...a), mn = Math.min(...a); if (mx === mn || Math.abs(a[0] - a[n - 1]) === mx - mn) return null;
const c = this.randChoice(ctxs);
return Q({
title: 'Pour aller plus loin : étendue d\'une série',
statement: `**Pour aller plus loin** (notion étudiée en 3e).\nVoici les ${c[0]} :\n$$${L(a)}$$\n**Calculer l'étendue de cette série.**`,
answer: String(mx - mn),
hint1: 'Repère la plus grande valeur et la plus petite valeur de la série (la série n\'est pas rangée : parcours-la entièrement).',
hint2: ETE,
solution: `Plus grande valeur : $${mx}$ ; plus petite valeur : $${mn}$.\n$$\\text{Étendue} = ${mx} - ${mn} = ${mx - mn}$$\n**Conclusion :** l'étendue est $${mx - mn}$${c[1] ? ` ${c[1]}` : ''}.`,
_v: { k: '4D1.etendue', a }
});
},
() => {
const n = this.randChoice([5, 7, 9]); const a = Array.from({ length: n }, () => this.randInt(2, 40));
const s = sorted(a), m = med(a), c = this.randChoice(ctxs);
return Q({
title: 'Médiane d\'une série d\'effectif impair',
statement: `Voici les ${c[0]} :\n$$${L(a)}$$\n**Déterminer la médiane de cette série.**`,
answer: String(m),
hint1: `Commence par ranger les valeurs dans l'ordre croissant, puis cherche la valeur qui a autant de valeurs avant elle qu'après elle.`,
hint2: MED,
solution: `**Étape 1 (rangement).** $${L(s)}$.\n**Étape 2 (position).** L'effectif est $${n}$ (impair) : la médiane est la $${(n + 1) / 2}$e valeur, car $${(n - 1) / 2}$ valeurs sont avant et $${(n - 1) / 2}$ après.\n**Conclusion :** la médiane est $${m}$.`,
_v: { k: '4D1.med', a }
});
}
],
2: [
() => {
const { s, N, c, e, d } = secteurs([20, 24, 30, 36, 40, 45, 60, 72, 90]);
const i = this.randInt(0, c.length - 1);
return Q({
title: 'Calculer l\'angle d\'un secteur',
statement: `On a demandé à $${N}$ élèves ${s.t} :\n\n| ${s.h} | ${c.join(' | ')} |\n|---|${c.map(() => '---').join('|')}|\n| Effectif | ${e.join(' | ')} |\n\nOn veut représenter ces données par un diagramme circulaire.\n**Calculer, en degrés, l'angle du secteur « ${c[i]} ».**`,
answer: String(d[i]),
hint1: 'L\'angle d\'un secteur est proportionnel à l\'effectif : l\'effectif total correspond au disque entier, soit $360^\\circ$.',
hint2: `La fréquence de la réponse « ${c[i]} » est $\\frac{${e[i]}}{${N}}$. Multiplie cette fréquence par l'angle du disque entier.`,
solution: `**Étape 1 (fréquence).** La réponse « ${c[i]} » a pour fréquence $\\frac{${e[i]}}{${N}}$.\n**Étape 2 (angle).** $\\frac{${e[i]}}{${N}} \\times 360 = ${d[i]}$.\n**Conclusion :** le secteur « ${c[i]} » a un angle de $${d[i]}^\\circ$.`,
_v: { k: '4D1.pieAng', e: e[i], N }
});
},
() => {
const { c, v, e, m } = batons(5, 5, n => n >= 8 && n <= 20);
return Q({
title: 'Médiane à partir d\'un diagramme en bâtons',
statement: `Le diagramme en bâtons ci-dessous donne ${c.q} élèves d'un groupe.\n${this._h4_svgBatons(v, e, c.x)}\n**Déterminer la médiane de cette série.**`,
answer: rep(m),
hint1: 'Lis l\'effectif de chaque bâton : leur somme donne l\'effectif total, donc le rang (ou les deux rangs) de la médiane.',
hint2: `${premierBaton(v, e)} En cumulant les hauteurs, tu sais jusqu'à quel rang va chaque valeur.`,
solution: batSol(v, e),
_v: { k: '4D1.medTab', v, e }
});
},
() => {
const n = this.randChoice([6, 8, 10]); const a = Array.from({ length: n }, () => this.randInt(2, 40));
const s = sorted(a), m = med(a), c = this.randChoice(ctxs);
return Q({
title: 'Médiane d\'une série d\'effectif pair',
statement: `Voici les ${c[0]} :\n$$${L(a)}$$\n**Déterminer la médiane de cette série.**`,
answer: rep(m),
hint1: `Range les valeurs dans l'ordre croissant : avec un effectif pair, il y a deux valeurs « au milieu ».`,
hint2: MED,
solution: `**Étape 1 (rangement).** $${L(s)}$.\n**Étape 2 (position).** L'effectif $${n}$ est pair : la médiane est la moyenne de la $${n / 2}$e et de la $${n / 2 + 1}$e valeur, soit $${s[n / 2 - 1]}$ et $${s[n / 2]}$.\n**Étape 3.** $\\frac{${s[n / 2 - 1]} + ${s[n / 2]}}{2} = ${fd(m)}$.\n**Conclusion :** la médiane est $${fd(m)}$.`,
_v: { k: '4D1.med', a }
});
},
() => {
const vals = this.shuffle([8, 9, 10, 11, 12, 13, 14, 15, 16, 17]).slice(0, 3).sort((x, y) => x - y);
let co; do { co = [this.randInt(1, 4), this.randInt(1, 4), this.randInt(1, 4)]; } while (Math.abs(vals.reduce((s, v, i) => s + v * co[i], 0) / (co[0] + co[1] + co[2]) - (vals[0] + vals[1] + vals[2]) / 3) < 0.1);
const S = vals.reduce((s, v, i) => s + v * co[i], 0), N = co.reduce((s, x) => s + x, 0);
const m = Math.round(S / N * 100) / 100;
const exact = Math.abs(m - S / N) < 1e-9;
return Q({
title: 'Moyenne pondérée par des coefficients',
statement: `Au trimestre, Sami a obtenu : $${vals[0]}$ (coefficient $${co[0]}$), $${vals[1]}$ (coefficient $${co[1]}$) et $${vals[2]}$ (coefficient $${co[2]}$).\n**Calculer sa moyenne${exact ? '' : ', arrondie au centième'}.**`,
answer: rep(m),
hint1: 'Une note de coefficient 3 compte comme trois notes identiques : multiplie chaque note par son coefficient, additionne, puis divise par la somme des coefficients (et non par le nombre de notes).',
hint2: POND,
solution: `**Étape 1 (numérateur).** $${vals.map((v, i) => `${v} \\times ${co[i]}`).join(' + ')} = ${S}$.\n**Étape 2 (dénominateur).** $${co.join(' + ')} = ${N}$.\n**Étape 3.** $\\bar{x} = \\frac{${S}}{${N}} ${exact ? '=' : '\\approx'} ${fd(m)}$.\n**Conclusion :** la moyenne de Sami est ${exact ? '' : 'environ '}$${fd(m)}$.`,
_v: { k: '4D1.pond', vals, co }
});
}
],
3: [
() => {
const coupe = this.randInt(0, 1) === 0;
const { c, v, e, m } = batons(this.randChoice([5, 6]), 8, (n, f) => n >= 20 && n <= 30 && (!coupe || (n % 2 === 0 && f[n / 2 - 1] !== f[n / 2])));
return Q({
title: 'Médiane sur un diagramme en bâtons : effectifs cumulés',
statement: `Le diagramme en bâtons ci-dessous donne ${c.q} élèves d'un groupe.\n${this._h4_svgBatons(v, e, c.x)}\n**Déterminer la médiane de cette série.**`,
answer: rep(m),
hint1: 'Lis l\'effectif de chaque bâton et calcule l\'effectif total. S\'il est pair, la médiane est la moyenne des deux valeurs centrales, qui peuvent se trouver dans deux bâtons différents.',
hint2: `${premierBaton(v, e)} Cumule les effectifs de la même façon pour situer le ou les rangs centraux.`,
solution: batSol(v, e),
_v: { k: '4D1.medTab', v, e }
});
},
() => {
const { s, c, e, d, N } = secteurs([20, 24, 30, 36, 40, 45, 60, 72, 90, 120]);
const i = this.randInt(0, c.length - 1), autres = c.map((_, x) => x).filter(x => d[x] !== d[i]);
const total = !autres.length || (e[i] * N !== 360 && this.randInt(0, 1) === 0), j = total ? i : this.randChoice(autres);
const intro = `Ce diagramme circulaire représente les réponses d'élèves interrogés sur ${s.t}.\n${disque(c, d)}\nLe secteur « ${c[i]} » correspond à $${e[i]}$ élèves.`;
if (total) return Q({
title: 'Retrouver l\'effectif total sur un diagramme circulaire',
statement: `${intro}\n**Combien d'élèves ont été interrogés au total ?**`,
answer: String(N),
hint1: 'Le secteur occupe une certaine fraction du disque : la même fraction de l\'effectif total est égale à l\'effectif de ce secteur.',
hint2: `Les $\\frac{${d[i]}}{360}$ de l'effectif total correspondent à $${e[i]}$ élèves.`,
solution: `**Étape 1.** Le secteur « ${c[i]} » occupe $\\frac{${d[i]}}{360}$ du disque : $\\frac{${d[i]}}{360}$ de l'effectif total correspondent à $${e[i]}$ élèves.\n**Étape 2.** Effectif total : $${e[i]} \\times \\frac{360}{${d[i]}} = ${N}$.\n**Conclusion :** $${N}$ élèves ont été interrogés.`,
_v: { k: '4D1.pieInv', total: true, e: e[i], d: d[i] }
});
return Q({
title: 'Comparer deux secteurs d\'un diagramme circulaire',
statement: `${intro}\n**Combien d'élèves ont répondu « ${c[j]} » ?**`,
answer: String(e[j]),
hint1: 'Les effectifs sont proportionnels aux angles des secteurs : compare l\'angle demandé à l\'angle dont tu connais l\'effectif.',
hint2: `Un angle de $${d[i]}^\\circ$ correspond à $${e[i]}$ élèves : cherche ce que devient cet effectif pour un angle de $${d[j]}^\\circ$.`,
solution: `**Étape 1 (proportionnalité).** Les effectifs sont proportionnels aux angles : $${d[i]}^\\circ$ correspondent à $${e[i]}$ élèves.\n**Étape 2.** Le secteur « ${c[j]} » a un angle de $${d[j]}^\\circ$, d'où $\\frac{${d[j]} \\times ${e[i]}}{${d[i]}} = ${e[j]}$.\n**Conclusion :** $${e[j]}$ élèves ont répondu « ${c[j]} ».`,
_v: { k: '4D1.pieInv', total: false, e: e[i], d: d[i], dj: d[j] }
});
},
() => {
const v = [this.randInt(0, 2)]; for (let i = 0; i < 4; i++) v.push(v[i] + this.randInt(1, 2));
let e, N; do { e = v.map(() => this.randInt(1, 9)); N = e.reduce((s, x) => s + x, 0); } while (N < 15 || N > 30);
const flat = []; v.forEach((x, i) => { for (let k = 0; k < e[i]; k++) flat.push(x); });
const m = med(flat);
const p1 = N % 2 ? [(N + 1) / 2] : [N / 2, N / 2 + 1];
let cum = 0; const cums = e.map(x => (cum += x));
const fin = N % 2 ? `La $${p1[0]}$e valeur est $${fd(m)}$.` : flat[N / 2 - 1] === flat[N / 2] ? `Les $${p1[0]}$e et $${p1[1]}$e valeurs sont toutes les deux égales à $${fd(m)}$.` : `La $${p1[0]}$e valeur est $${flat[N / 2 - 1]}$ et la $${p1[1]}$e est $${flat[N / 2]}$, d'où $\\frac{${flat[N / 2 - 1]} + ${flat[N / 2]}}{2} = ${fd(m)}$.`;
return Q({
title: 'Médiane à partir d\'un tableau d\'effectifs',
statement: `On a demandé aux élèves d'une classe combien de livres ils ont lus pendant l'été :\n\n| Nombre de livres | ${v.join(' | ')} |\n|---|${v.map(() => '---').join('|')}|\n| Effectif | ${e.join(' | ')} |\n\n**Déterminer la médiane de cette série.**`,
answer: rep(m),
hint1: 'Calcule l\'effectif total pour savoir quel(s) rang(s) occupe(nt) la médiane, puis utilise les effectifs cumulés pour trouver la valeur correspondante.',
hint2: `${MED} Les effectifs cumulés indiquent jusqu'à quel rang va chaque valeur.`,
solution: `**Étape 1 (effectif total).** $${e.join(' + ')} = ${N}$.\n**Étape 2 (rang).** ${N % 2 ? `$${N}$ est impair : la médiane est la $${p1[0]}$e valeur.` : `$${N}$ est pair : la médiane est la moyenne des $${p1[0]}$e et $${p1[1]}$e valeurs.`}\n**Étape 3 (effectifs cumulés).** $${cums.join(' ~;~ ')}$.\n${fin}\n**Conclusion :** la médiane est $${fd(m)}$.`,
_v: { k: '4D1.medTab', v, e }
});
},
() => {
const N = this.randChoice([19, 21, 23, 25, 27, 29]), m = this.randInt(8, 17, [(N - 1) / 2, (N + 1) / 2]);
return Q({
title: 'Interpréter une médiane',
statement: `Dans une classe de $${N}$ élèves, la médiane des notes d'un contrôle est $${m}$.\n**Au minimum, combien d'élèves ont obtenu une note supérieure ou égale à $${m}$ ?**`,
answer: String((N + 1) / 2),
hint1: 'Imagine les notes rangées dans l\'ordre croissant : quel est le rang de la médiane ? Combien de notes sont placées à partir de ce rang ?',
hint2: MED,
solution: `**Étape 1.** L'effectif $${N}$ est impair : la médiane est la $${(N + 1) / 2}$e note dans l'ordre croissant.\n**Étape 2.** Cette note et toutes les suivantes sont supérieures ou égales à $${m}$ : il y en a $${N} - ${(N + 1) / 2} + 1 = ${(N + 1) / 2}$.\n**Conclusion :** au moins $${(N + 1) / 2}$ élèves ont une note supérieure ou égale à $${m}$.`,
_v: { k: '4D1.interp', N }
});
},
() => {
const s1 = Array.from({ length: 7 }, () => this.randInt(5, 18)), s2 = Array.from({ length: 7 }, () => this.randInt(8, 15));
const [a, b] = this.randChoice([[s1, s2], [s2, s1]]);
const eA = Math.max(...a) - Math.min(...a), eB = Math.max(...b) - Math.min(...b);
if (eA === eB) return null;
const reg = eA < eB ? 'Lina' : 'Malo', irr = eA < eB ? 'Malo' : 'Lina', eP = Math.min(eA, eB), eG = Math.max(eA, eB), maxIrr = Math.max(...(eA < eB ? b : a));
const good = `${reg}, car l'étendue de ses notes ($${eP}$) est plus petite que celle de ${irr} ($${eG}$) : ses notes sont moins dispersées.`;
return this._h4_mcq('4D1', t, {
title: 'Pour aller plus loin : comparer la dispersion de deux séries',
statement: `**Pour aller plus loin** (notion étudiée en 3e).\nNotes de deux élèves sur les sept derniers contrôles :\n- Lina : $${L(a)}$\n- Malo : $${L(b)}$\n**Qui a les résultats les plus réguliers ? Choisir la réponse correctement justifiée.**`,
hint1: 'Calcule l\'étendue de chaque série (plus grande valeur moins plus petite valeur), puis compare les deux étendues.',
hint2: `${ETE} Plus l'étendue est petite, plus les valeurs sont regroupées (résultats réguliers).`,
solution: `**Étape 1.** Étendue des notes de Lina : $${Math.max(...a)} - ${Math.min(...a)} = ${eA}$.\n**Étape 2.** Étendue des notes de Malo : $${Math.max(...b)} - ${Math.min(...b)} = ${eB}$.\n**Étape 3 (comparaison).** $${eP} < ${eG}$ : plus l'étendue est petite, moins les notes sont dispersées.\n**Conclusion :** ${reg} a les résultats les plus réguliers.`,
_v: { k: '4D1.compEt', a, b }
}, good, [
`${irr}, car l'étendue de ses notes ($${eG}$) est plus grande que celle de ${reg} ($${eP}$) : une grande étendue indique des résultats réguliers.`,
`${irr}, car seule la meilleure note compte et la sienne vaut $${maxIrr}$.`,
'On ne peut pas conclure : il faudrait que les deux séries aient la même moyenne.'
]);
},
() => {
const v = this.shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3).sort((x, y) => x - y);
let f; do { f = [this.randChoice([10, 20, 25, 30, 40, 50]), this.randChoice([10, 20, 25, 30, 40])]; } while (f[0] + f[1] >= 100 || Math.abs((v[0] * f[0] + v[1] * f[1] + v[2] * (100 - f[0] - f[1])) / 100 - (v[0] + v[1] + v[2]) / 3) < 0.1);
f.push(100 - f[0] - f[1]);
const m = this.roundNum(v.reduce((s, x, i) => s + x * f[i], 0) / 100);
return Q({
title: 'Moyenne à partir de fréquences',
statement: `Lors d'une enquête sur le nombre de livres lus pendant les vacances, on a obtenu :\n\n| Nombre de livres | ${v.join(' | ')} |\n|---|---|---|---|\n| Fréquence (%) | ${f.join(' | ')} |\n\n**Calculer le nombre moyen de livres lus.**`,
answer: rep(m),
hint1: 'Les fréquences jouent le rôle de coefficients : multiplie chaque valeur par sa fréquence, additionne, puis divise par la somme des fréquences.',
hint2: `${POND} La somme des fréquences en pourcentage vaut 100.`,
solution: `**Étape 1.** $${v.map((x, i) => `${x} \\times ${f[i]}`).join(' + ')} = ${v.reduce((s, x, i) => s + x * f[i], 0)}$.\n**Étape 2.** $\\frac{${v.reduce((s, x, i) => s + x * f[i], 0)}}{100} = ${fd(m)}$.\n**Conclusion :** en moyenne, $${fd(m)}$ livres ont été lus.`,
_v: { k: '4D1.freq', v, f }
});
}
],
4: [
() => {
const c = this.randChoice([
{ t: 'le nombre de livres lus pendant les vacances par les élèves d\'une classe', a: 'livre', p: 'livres' },
{ t: 'le nombre d\'enfants des familles d\'un immeuble', a: 'enfant', p: 'enfants' },
{ t: 'le nombre de buts marqués par une équipe au cours de ses matchs', a: 'but', p: 'buts' },
{ t: 'le nombre d\'animaux des foyers d\'un village', a: 'animal', p: 'animaux' }
]);
const k = this.randChoice([3, 4]), u = this.randChoice([18, 36, 45]), tot = 360 / u, mini = Math.ceil(36 / u), a0 = this.randInt(0, 1), v = Array.from({ length: k }, (_, i) => a0 + i);
let un, S;
do { un = Array.from({ length: k - 1 }, () => this.randInt(mini, Math.floor(tot / 2))); un.push(tot - un.reduce((s, x) => s + x, 0)); S = v.reduce((s, x, i) => s + x * un[i] * u, 0); } while (un[k - 1] < mini || (S * 100) % 360 !== 0 || Math.abs(S / 360 - v.reduce((s, x) => s + x, 0) / k) < 0.1);
const d = un.map(x => x * u), m = S / 360;
return Q({
title: 'Défi : moyenne à partir d\'un diagramme circulaire',
statement: `Ce diagramme circulaire représente ${c.t}.\n${this._h4_svgPie(v.map((x, i) => ({ t: `${x} ${x >= 2 ? c.p : c.a} : ${d[i]}°`, d: d[i] })))}\n**Calculer la moyenne de cette série.**`,
answer: rep(m),
hint1: 'Les angles des secteurs sont proportionnels aux effectifs : ils peuvent jouer le rôle de coefficients dans une moyenne pondérée.',
hint2: `${POND} Ici, les coefficients sont les angles : leur somme vaut $360$.`,
solution: `**Étape 1 (idée).** Les angles sont proportionnels aux effectifs : on les utilise comme coefficients, et leur somme vaut $360$.\n**Étape 2 (somme pondérée).** $${v.map((x, i) => `${x} \\times ${d[i]}`).join(' + ')} = ${S}$.\n**Étape 3.** $\\frac{${S}}{360} = ${fd(m)}$.\n**Conclusion :** la moyenne de cette série est $${fd(m)}$.`,
_v: { k: '4D1.pieMoy', v, d }
});
},
() => {
const { s, N, c, e, d } = secteurs([20, 24, 30, 36, 40, 45, 60, 72, 90, 120]);
const i = this.randInt(0, c.length - 1), connus = d.filter((_, x) => x !== i);
return Q({
title: 'Défi : secteur dont l\'angle n\'est pas indiqué',
statement: `On a demandé à $${N}$ élèves ${s.t}. Le diagramme circulaire ci-dessous représente leurs réponses, mais l'angle du secteur « ${c[i]} » n'est pas indiqué.\n${disque(c, d, i)}\n**Combien d'élèves ont répondu « ${c[i]} » ?**`,
answer: String(e[i]),
hint1: 'La somme des angles des secteurs vaut $360^\\circ$ : commence par trouver l\'angle manquant.',
hint2: `Une fois l'angle manquant connu, le secteur représente la même fraction des $${N}$ élèves que cet angle représente de $360^\\circ$.`,
solution: `**Étape 1 (angle manquant).** $360 - (${connus.join(' + ')}) = ${d[i]}$, donc le secteur a un angle de $${d[i]}^\\circ$.\n**Étape 2 (effectif).** $\\frac{${d[i]}}{360} \\times ${N} = ${e[i]}$.\n**Conclusion :** $${e[i]}$ élèves ont répondu « ${c[i]} ».`,
_v: { k: '4D1.pieManq', d: connus, N }
});
},
() => {
const a0 = this.randInt(7, 10), v = Array.from({ length: 6 }, (_, i) => a0 + i);
let e, N; do { e = v.map(() => this.randInt(1, 7)); N = e.reduce((s, x) => s + x, 0); } while (N < 16 || N > 28);
const x = this.randInt(a0 - 2, a0 + 7); let y; do { y = this.randInt(a0 - 2, a0 + 7); } while (y === x);
const f = sorted([...deplie(v, e), x, y]), vv = [...new Set(f)], ee = vv.map(w => f.filter(z => z === w).length), m = med(f);
return Q({
title: 'Défi : médiane sur un diagramme en bâtons complété',
statement: `Le diagramme en bâtons ci-dessous donne les notes sur 20 obtenues à un contrôle par $${N}$ élèves d'une classe.\n${this._h4_svgBatons(v, e, 'Note sur 20')}\nDeux élèves absents passent ensuite le contrôle et obtiennent $${x}$ et $${y}$.\n**Quelle est la médiane des notes de la classe entière ?**`,
answer: rep(m),
hint1: 'Ajoute les deux nouvelles notes aux effectifs lus sur le diagramme, puis repère le ou les rangs de la médiane dans la série complète.',
hint2: `La série complète comporte $${N + 2}$ notes. Cumule les effectifs à partir de la plus petite note pour situer le milieu.`,
solution: batSol(vv, ee, `Étape 1 (série complète, avec les notes ${x} et ${y}).`),
_v: { k: '4D1.medBatAjout', v, e, x, y }
});
},
() => {
let co, n1, n2, x, M; do { co = [1, 2, this.randChoice([2, 3])]; n1 = this.randInt(8, 16); n2 = this.randInt(8, 16); x = this.randInt(6, 20); M = (n1 * co[0] + n2 * co[1] + x * co[2]) / (co[0] + co[1] + co[2]); } while (!Number.isInteger(M * 2) || x === M || x === 3 * M - n1 - n2);
const W = co[0] + co[1] + co[2];
return Q({
title: 'Défi : note nécessaire pour une moyenne visée',
statement: `Maé a obtenu $${n1}$ (coefficient $${co[0]}$) et $${n2}$ (coefficient $${co[1]}$). Il reste un contrôle de coefficient $${co[2]}$.\n**Quelle note doit-elle obtenir pour avoir exactement $${fd(M)}$ de moyenne ?**`,
answer: String(x),
hint1: 'Note $x$ la note cherchée et écris la moyenne pondérée en fonction de $x$ : tu obtiens une équation.',
hint2: `${POND} Si la moyenne est $M$ et la somme des coefficients $S$, alors la somme pondérée des notes vaut $M \\times S$.`,
solution: `**Étape 1 (total nécessaire).** Somme des coefficients : $${co.join(' + ')} = ${W}$, donc la somme pondérée doit être $${fd(M)} \\times ${W} = ${fd(M * W)}$.\n**Étape 2 (déjà obtenu).** $${n1} \\times ${co[0]} + ${n2} \\times ${co[1]} = ${n1 * co[0] + n2 * co[1]}$.\n**Étape 3.** $${co[2]}x = ${fd(M * W)} - ${n1 * co[0] + n2 * co[1]} = ${x * co[2]}$, donc $x = ${x}$.\n**Conclusion :** Maé doit obtenir $${x}$.`,
_v: { k: '4D1.manq', n1, n2, co, M }
});
},
() => {
let g1, g2, m1, m2, M;
do { g1 = this.randInt(10, 30); g2 = this.randInt(10, 30); m1 = this.randInt(8, 16); m2 = this.randInt(8, 16); M = (g1 * m1 + g2 * m2) / (g1 + g2); } while (Math.abs(M - (m1 + m2) / 2) < 0.1 || Math.abs(Math.round(M * 100) / 100 - M) > 1e-9);
return Q({
title: 'Défi : moyenne de deux groupes réunis',
statement: `Au collège, les $${g1}$ élèves de 4e A ont $${m1}$ de moyenne à un devoir commun, et les $${g2}$ élèves de 4e B ont $${m2}$.\n**Quelle est la moyenne des deux classes réunies ?**`,
answer: rep(M),
hint1: 'La moyenne des deux classes n\'est pas la moyenne des deux moyennes : les classes n\'ont pas le même effectif. Calcule d\'abord le total des points de chaque classe.',
hint2: `${POND} Ici, les coefficients sont les effectifs des classes.`,
solution: `**Étape 1 (totaux).** 4e A : $${g1} \\times ${m1} = ${g1 * m1}$ ; 4e B : $${g2} \\times ${m2} = ${g2 * m2}$.\n**Étape 2 (moyenne).** $\\frac{${g1 * m1} + ${g2 * m2}}{${g1} + ${g2}} = \\frac{${g1 * m1 + g2 * m2}}{${g1 + g2}} = ${fd(M)}$.\n**Conclusion :** la moyenne des deux classes est $${fd(M)}$.`,
_v: { k: '4D1.fusion', g1, g2, m1, m2 }
});
},
() => {
const n = this.randInt(4, 9), m = this.randInt(8, 15); let x, M;
do { x = this.randInt(2, 20); M = (n * m + x) / (n + 1); } while (x === m || Math.abs(Math.round(M * 100) / 100 - M) > 1e-9);
return Q({
title: 'Défi : moyenne après une note supplémentaire',
statement: `Après $${n}$ contrôles, la moyenne de Yanis est exactement $${m}$. Il obtient $${x}$ au contrôle suivant (même coefficient).\n**Quelle est sa nouvelle moyenne ?**`,
answer: rep(M),
hint1: 'Retrouve d\'abord le total des points obtenus aux premiers contrôles grâce à la moyenne, puis ajoute la nouvelle note et divise par le nouveau nombre de contrôles.',
hint2: 'Moyenne $= \\frac{\\text{total des points}}{\\text{nombre de notes}}$, donc total des points $=$ moyenne $\\times$ nombre de notes.',
solution: `**Étape 1 (total initial).** $${n} \\times ${m} = ${n * m}$ points.\n**Étape 2 (nouveau total).** $${n * m} + ${x} = ${n * m + x}$ points pour $${n + 1}$ contrôles.\n**Étape 3.** $\\frac{${n * m + x}}{${n + 1}} = ${fd(M)}$.\n**Conclusion :** sa nouvelle moyenne est $${fd(M)}$.`,
_v: { k: '4D1.ajoutMoy', n, m, x }
});
},
() => {
const a = Array.from({ length: 7 }, () => this.randInt(5, 40)); const x = this.randInt(1, 50);
const m0 = med(a), m1 = med([...a, x]);
return Q({
title: 'Défi : médiane après ajout d\'une valeur',
statement: `Une série comporte les sept valeurs suivantes :\n$$${L(a)}$$\nOn ajoute la valeur $${x}$ à la série.\n**Quelle est la médiane de la nouvelle série ?**`,
answer: rep(m1),
hint1: 'Range la nouvelle série (huit valeurs) dans l\'ordre croissant : l\'effectif est maintenant pair.',
hint2: MED,
solution: `**Étape 1 (rangement).** $${L(sorted([...a, x]))}$.\n**Étape 2.** Huit valeurs : la médiane est la moyenne des 4e et 5e valeurs, $${sorted([...a, x])[3]}$ et $${sorted([...a, x])[4]}$.\n**Étape 3.** $\\frac{${sorted([...a, x])[3]} + ${sorted([...a, x])[4]}}{2} = ${fd(m1)}$.\n**Remarque :** avant l'ajout, la médiane était $${m0}$.\n**Conclusion :** la nouvelle médiane est $${fd(m1)}$.`,
_v: { k: '4D1.medAjout', a, x }
});
}
]
};
return T[t];
},
_h4_apl4D2(q) {
const t = String(q.title).replace(/\s*\(4ème\)\s*$/, '').replace(/^Défi\s*:\s*/, '').replace(/ : /g, ', ');
q.title = 'Pour aller plus loin : ' + t.charAt(0).toLowerCase() + t.slice(1);
q.statement = '**Pour aller plus loin** (deux épreuves).\n' + q.statement;
return q;
},
_h4_base4D2(tier = 1, mastery = 0) {
const q = this._h4_baseCore4D2(tier, mastery);
return this.resolveTier(tier) >= 3 ? this._h4_apl4D2(q) : q;
},
_h4_baseCore4D2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const vtype = this.randChoice(['contrary_dec', 'contrary_frac', 'sum_probs']);
if (vtype === 'contrary_dec') {
let pStep; do { pStep = this.randInt(1, 19); } while (pStep === 10);
const p = +(pStep * 0.05).toFixed(2);
const ans = +(1 - p).toFixed(2);
return {
chapterId: '4D2',
tier: 1,
title: "Calcul de l'événement contraire (4ème)",
statement: `La probabilité d'un événement $A$ est $P(A) = ${p}$.\n**Quelle est la probabilité de l'événement contraire $\\bar{A}$ ?**`,
type: "exact",
answer: this.formatDecimal(ans, { text: true }),
hint1: "Formule fondamentale : $P(\\bar{A}) = 1 - P(A)$.",
solution: `$$P(\\bar{A}) = 1 - ${p} = ${ans}$$`
};
} else if (vtype === 'contrary_frac') {
const den = this.randInt(3, 15);
const num = this.randInt(1, den - 1);
const ansNum = den - num;
const [sN, sD] = this.simplifyFraction(ansNum, den);
const ans = sD === 1 ? `${sN}` : `${sN}/${sD}`;
const needSimp = (sN !== ansNum || sD !== den);
return {
chapterId: '4D2',
tier: 1,
title: "Événement contraire sous forme de fraction (4ème)",
statement: `La probabilité d'un événement $E$ est $P(E) = \\frac{${num}}{${den}}$.\n**Quelle est la probabilité de l'événement contraire $\\bar{E}$ ?**\n*(Réponse sous forme de fraction)*`,
type: "exact",
answer: ans,
hint1: `Calcule $1 - \\frac{${num}}{${den}} = \\frac{${den}}{${den}} - \\frac{${num}}{${den}}$.`,
solution: needSimp
? `$$P(\\bar{E}) = 1 - \\frac{${num}}{${den}} = \\frac{${den} - ${num}}{${den}} = \\frac{${ansNum}}{${den}} = ${this.formatFraction(ansNum, den)}$$`
: `$$P(\\bar{E}) = 1 - \\frac{${num}}{${den}} = \\frac{${den} - ${num}}{${den}} = \\frac{${ansNum}}{${den}}$$`
};
} else {
const n = this.randInt(3, 20), q = this.randChoice(['sum', 'sum', 'each']);
if (q === 'sum' && this.randInt(1, 4) > 1) {
let a, b; do { a = this.randInt(5, 45); b = 10 * this.randInt(1, 4); } while (a % 10 === 0 || a + b > 80);
const c = 100 - a - b, liste = (...l) => l.map(x => `$${this.formatDecimal(x / 100)}$`).join(' ; ');
const bon = liste(a, b, c), choix = this.shuffle([bon, liste(a, b, c - 10), liste(a, b, c + 10), liste(a, b, 100 - a - b / 10)]);
const col = this.randChoice(['rouge, bleu et vert', 'jaune, vert et rose', 'blanc, gris et noir']);
return {
chapterId: '4D2', tier: 1, title: "Somme des probabilités de toutes les issues (4ème)",
statement: `Une roue a trois secteurs : ${col}. Ils n'ont pas tous la même taille.\n**Quelle liste peut donner les probabilités de ces trois issues ?**`,
type: "mcq", options: choix, answer: bon, correctIndex: choix.indexOf(bon),
hint1: 'La roue s\'arrête forcément sur l\'une des trois couleurs. Que vaut la somme des trois probabilités ?',
hint2: 'Additionne les trois nombres de chaque liste, en écrivant deux chiffres après la virgule.',
solution: `La somme des probabilités de toutes les issues vaut $1$. Une seule liste convient :\n$$${this.formatDecimal(a / 100)} + ${this.formatDecimal(b / 100)} + ${this.formatDecimal(c / 100)} = 1$$`
};
}
const ctx = this.randChoice([
`On lance un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.`,
`Une roue est partagée en $${n}$ secteurs identiques, numérotés de 1 à $${n}$ ; on la fait tourner.`,
`Une urne contient $${n}$ boules indiscernables au toucher, numérotées de 1 à $${n}$ ; on en tire une au hasard.`,
`On écrit les prénoms de $${n}$ amis sur des papiers identiques et on en tire un au sort.`
]);
const fr1 = `1/${n}`;
const [ans, bad] = q === 'sum' ? ['1', ['0', '100', String(n), fr1]] : [fr1, ['1', String(n), `1/${n - 1}`, '1/2']];
const opts = this.shuffle([ans, ...this.shuffle(bad.filter((x, i, l) => x !== ans && l.indexOf(x) === i)).slice(0, 3)]);
return {
chapterId: '4D2',
tier: 1,
title: q === 'sum' ? "Somme des probabilités de toutes les issues (4ème)" : "Probabilité d'une issue en situation d'équiprobabilité (4ème)",
statement: q === 'sum' ? `${ctx}\n**Que vaut la somme des probabilités de toutes les issues possibles de cette expérience ?**` : `${ctx}\nToutes les issues ont la même probabilité.\n**Quelle est la probabilité de chacune des issues ?**`,
type: "mcq",
options: opts,
answer: ans,
correctIndex: opts.indexOf(ans),
hint1: q === 'sum' ? 'Il est certain que l\'une des issues se produira : quelle est la probabilité d\'un événement certain ?' : 'Les probabilités de toutes les issues ont pour somme 1 et elles sont toutes égales.',
hint2: 'Une probabilité est comprise entre 0 et 1 ; la somme des probabilités de toutes les issues d\'une expérience vaut 1 (événement certain).',
solution: q === 'sum'
? `L'événement « obtenir l'une des $${n}$ issues » est certain : la somme des probabilités de toutes les issues vaut toujours **1** (et non le nombre d'issues, ni 100 : 100 % correspond à 1).`
: `Les $${n}$ issues sont équiprobables et leurs probabilités ont pour somme 1, donc chacune a pour probabilité $\\frac{1}{${n}}$.`,
_v: { k: '4D2.sum', q, n }
};
}
} else if (t === 2) {
const vtype = this.randChoice(['lottery_loss', 'not_red_urn', 'die_not_value']);
if (vtype === 'lottery_loss') {
const tot = this.randChoice([100, 1000]);
const gag = tot === 100 ? this.randInt(5, 45) : this.randInt(20, 250);
const perd = +((tot - gag) / tot).toFixed(3);
return {
chapterId: '4D2',
tier: 2,
title: "Tirage sans succès (4ème)",
statement: `Une loterie compte $${tot}$ billets dont $${gag}$ sont gagnants. Quelle est la probabilité de tirer un billet perdant sous forme décimale ?`,
type: "exact",
answer: this.formatDecimal(perd, { text: true }),
hint1: `Il y a $${tot} - ${gag}$ billets perdants sur $${tot}$.`,
solution: `$$P(\\text{Perdant}) = 1 - \\frac{${gag}}{${tot}} = \\frac{${tot - gag}}{${tot}} = ${perd}$$`
};
} else if (vtype === 'not_red_urn') {
const colors = [
{ name: 'rouges', single: 'rouge', count: this.randInt(2, 8) },
{ name: 'vertes', single: 'verte', count: this.randInt(2, 8) },
{ name: 'bleues', single: 'bleue', count: this.randInt(2, 8) }
];
if (Math.random() < 0.35) {
colors.push({ name: 'jaunes', single: 'jaune', count: this.randInt(2, 6) });
}
const tot = colors.reduce((acc, c) => acc + c.count, 0);
const targetColor = this.randChoice(colors);
const notCount = tot - targetColor.count;
const [sN, sD] = this.simplifyFraction(notCount, tot);
const ans = `${sN}/${sD}`;
const descList = colors.map(c => `$${c.count}$ boules ${c.name}`).join(', ');
return {
chapterId: '4D2',
tier: 2,
title: "Probabilité de ne pas tirer une couleur (4ème)",
statement: `Une boîte contient ${descList} (soit $${tot}$ boules au total).\n**Quelle est la probabilité de tirer une boule qui NE soit PAS ${targetColor.single} ?**\n*(Réponse sous forme de fraction)*`,
type: "exact",
answer: ans,
hint1: `Les boules non ${targetColor.name} sont au nombre de $${tot} - ${targetColor.count} = ${notCount}$ boules sur $${tot}$.`,
solution: `$$P(\\text{non ${targetColor.single}}) = \\frac{${tot} - ${targetColor.count}}{${tot}} = \\frac{${notCount}}{${tot}} = ${this.formatFraction(notCount, tot)}$$`
};
} else {
const faces = this.randChoice([6, 8, 10, 12]);
const target = this.randInt(1, faces);
const notCount = faces - 1;
const [sN, sD] = this.simplifyFraction(notCount, faces);
const ans = `${sN}/${sD}`;
return {
chapterId: '4D2',
tier: 2,
title: "Ne pas obtenir un résultat donné au dé (4ème)",
statement: `On lance un dé équilibré à $${faces}$ faces numérotées de 1 à $${faces}$.\n**Quelle est la probabilité de NE PAS obtenir le nombre ${target} ?**\n*(Réponse sous forme de fraction)*`,
type: "exact",
answer: ans,
hint1: `Il y a $${faces} - 1 = ${notCount}$ faces différentes de ${target} sur ${faces} faces au total.`,
solution: `$$P(\\text{non } ${target}) = 1 - P(${target}) = 1 - \\frac{1}{${faces}} = \\frac{${notCount}}{${faces}} = ${this.formatFraction(notCount, faces)}$$`
};
}
} else if (t === 3) {
const vtype = this.randChoice(['two_coins', 'coin_and_die']);
const FR = (a, b) => { const [p, q] = this.simplifyFraction(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
const ARBRE = 'Dans un arbre de probabilités, la probabilité d\'une issue (un chemin) est le **produit** des probabilités rencontrées sur les branches de ce chemin ; la probabilité d\'un événement est la **somme** des probabilités des chemins qui le réalisent.';
if (vtype === 'two_coins') {
const obj = this.randChoice([
{ txt: 'On lance consécutivement deux pièces de monnaie équilibrées.', a: 'Pile', b: 'Face', sa: 'P', sb: 'F' },
{ txt: 'On lance deux fois de suite une pièce de monnaie équilibrée.', a: 'Pile', b: 'Face', sa: 'P', sb: 'F' },
{ txt: 'Un jeton a une face rouge et une face bleue ; on le lance deux fois de suite (chaque face a autant de chances d\'apparaître).', a: 'rouge', b: 'bleu', sa: 'R', sb: 'B' },
{ txt: 'Une roue est partagée en deux secteurs égaux, l\'un blanc et l\'autre noir ; on la fait tourner deux fois.', a: 'blanc', b: 'noir', sa: 'B', sb: 'N' }
]);
const [A, B] = [obj.sa, obj.sb];
const E = [
{ id: 'aa', txt: `obtenir deux fois « ${obj.a} »`, f: 1, bad: 3 },
{ id: 'bb', txt: `obtenir deux fois « ${obj.b} »`, f: 1, bad: 3 },
{ id: 'ab', txt: `obtenir exactement une fois « ${obj.a} » (dans n'importe quel ordre)`, f: 2, bad: 3 },
{ id: 'a+', txt: `obtenir au moins une fois « ${obj.a} »`, f: 3, bad: 1.5 },
{ id: 'b+', txt: `obtenir au moins une fois « ${obj.b} »`, f: 3, bad: 1.5 },
{ id: 'eq', txt: 'obtenir deux fois le même résultat', f: 2, bad: 1.5 },
{ id: 'ne', txt: 'obtenir deux résultats différents', f: 2, bad: 3 }
];
const ev = this.randChoice(E), ans = FR(ev.f, 4);
const dal = ev.bad === 3 ? '1/3' : '2/3';
const opts = this.shuffle([ans, dal, ...this.shuffle(['1/4', '1/2', '3/4'].filter(x => x !== ans)).slice(0, 2)]);
const paths = [[A, A], [A, B], [B, A], [B, B]];
const ok = { aa: p => p[0] === A && p[1] === A, bb: p => p[0] === B && p[1] === B, ab: p => p[0] !== p[1], 'a+': p => p.includes(A), 'b+': p => p.includes(B), eq: p => p[0] === p[1], ne: p => p[0] !== p[1] }[ev.id];
const good = paths.filter(ok).map(p => `(${p[0]} ; ${p[1]})`);
return {
chapterId: '4D2',
tier: 3,
title: obj.sa === 'P' ? "Deux lancers de pièces (4ème)" : obj.sa === 'R' ? "Deux lancers d'un jeton bicolore (4ème)" : "Deux tours de roue (4ème)",
statement: `${obj.txt}\n**Quelle est la probabilité d'${ev.txt} ?**`,
type: "mcq",
options: opts,
answer: ans,
correctIndex: opts.indexOf(ans),
hint1: 'Dessine l\'arbre des deux lancers : combien y a-t-il de chemins, et lesquels conviennent ?',
hint2: `${ARBRE} Chaque chemin a ici la même probabilité.`,
solution: `**Étape 1 (arbre).** Notons ${A} pour « ${obj.a} » et ${B} pour « ${obj.b} ». L'arbre a $4$ chemins équiprobables : $(${A} ; ${A})$, $(${A} ; ${B})$, $(${B} ; ${A})$, $(${B} ; ${B})$, chacun de probabilité $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$.\n**Étape 2.** Chemins favorables : $${good.join(' ~;~ ')}$, soit $${ev.f}$ chemin${ev.f > 1 ? 's' : ''}.\n**Conclusion :** $P = \\frac{${ev.f}}{4}${ev.f === 2 ? ' = \\frac{1}{2}' : ''}$.\n**Attention :** « ${obj.a} puis ${obj.b} » et « ${obj.b} puis ${obj.a} » sont deux issues distinctes ; compter seulement trois cas (deux « ${obj.a} », deux « ${obj.b} », un de chaque) est faux car ces trois cas ne sont pas équiprobables.`,
_v: { k: '4D2.pp', id: ev.id }
};
} else {
const n = this.randChoice([4, 6, 8, 10, 12]), side = this.randChoice(['Pile', 'Face']);
const ty = this.randChoice(['pair', 'impair', 'multiple', 'face', 'sup_eg', 'inf_eg']);
const m = this.randChoice([3, 4, 5].filter(d => d < n)), s = ty === 'face' ? this.randInt(1, n) : this.randInt(2, n - 1);
const txt = { pair: 'un nombre pair', impair: 'un nombre impair', multiple: `un multiple de $${m}$`, face: `le nombre $${s}$`, sup_eg: `un nombre supérieur ou égal à $${s}$`, inf_eg: `un nombre inférieur ou égal à $${s}$` }[ty];
const L = []; for (let x = 1; x <= n; x++) if ({ pair: x % 2 === 0, impair: x % 2 === 1, multiple: x % m === 0, face: x === s, sup_eg: x >= s, inf_eg: x <= s }[ty]) L.push(x);
const fav = L.length, ans = FR(fav, 2 * n);
const bad = [FR(fav, n), FR(n + 2 * fav, 2 * n), FR(fav + 1, n + 2), FR(1, 2 * n), FR(fav + 1, 2 * n)]
.filter((d, i, a) => d !== ans && a.indexOf(d) === i && this._h5_pval(d) < 1).slice(0, 3);
const opts = this.shuffle([ans, ...bad]);
return {
chapterId: '4D2',
tier: 3,
title: "Événement à deux épreuves successives (4ème)",
statement: `On lance une pièce de monnaie équilibrée, puis un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.\n**Quelle est la probabilité d'obtenir « ${side} » et ${txt} ?**`,
type: "mcq",
options: opts,
answer: ans,
correctIndex: opts.indexOf(ans),
hint1: 'Fais un arbre : première épreuve la pièce, deuxième épreuve le dé. Cherche la probabilité de chaque branche du chemin demandé.',
hint2: ARBRE,
solution: `**Étape 1 (pièce).** $P(\\text{${side}}) = \\frac{1}{2}$.\n**Étape 2 (dé).** Faces qui conviennent : $${L.join(' ; ')}$, soit $${fav}$ sur $${n}$ : probabilité $\\frac{${fav}}{${n}}$.\n**Étape 3 (chemin).** On **multiplie** les probabilités le long du chemin : $P = \\frac{1}{2} \\times \\frac{${fav}}{${n}} = \\frac{${fav}}{${2 * n}}${this.gcd(fav, 2 * n) > 1 ? ` = ${this._h4_fr(fav, 2 * n)}` : ''}$.\n**Attention :** il ne faut pas additionner les deux probabilités : « ${side} » **et** ${txt.replace(/\$/g, '')} est un seul chemin de l'arbre.`,
_v: { k: '4D2.pd', n, ty, s, m }
};
}
} else {
const vtype = this.randChoice(['same_color_replace', 'diff_color_replace']);
const c1 = this.randInt(2, 7);
const c2 = this.randInt(2, 7);
const tot = c1 + c2;
if (vtype === 'same_color_replace') {
const colorName = this.randChoice(['vertes', 'rouges', 'blanches', 'bleues']);
const num = c1 * c1;
const den = tot * tot;
const [sN, sD] = this.simplifyFraction(num, den);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: '4D2',
tier: 4,
title: "Défi : Tirage successif avec remise (4ème)",
statement: `Dans une urne contenant $${c1}$ boules ${colorName} et $${c2}$ boules noires (soit $${tot}$ boules au total), on tire $2$ boules successivement **avec remise**.\n**Quelle est la probabilité de tirer $2$ boules ${colorName} ?**\n*(Réponse sous forme de fraction)*`,
type: "exact",
answer: ansStr,
hint1: `À chaque tirage, la probabilité est $\\frac{${c1}}{${tot}}$. Les deux tirages étant indépendants avec remise, multiplie les probabilités.`,
solution: `$$P = \\frac{${c1}}{${tot}} \\times \\frac{${c1}}{${tot}} = \\frac{${num}}{${den}} = ${this.formatFraction(num, den)}$$`
};
} else {
const num = 2 * c1 * c2;
const den = tot * tot;
const [sN, sD] = this.simplifyFraction(num, den);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: '4D2',
tier: 4,
title: "Défi : Deux boules de couleurs distinctes avec remise (4ème)",
statement: `Une boîte contient $${c1}$ boules blanches et $${c2}$ boules noires ($${tot}$ au total). On tire deux boules successivement **avec remise**.\n**Quelle est la probabilité de tirer une boule blanche et une boule noire (dans n'importe quel ordre) ?**\n*(Réponse sous forme de fraction)*`,
type: "exact",
answer: ansStr,
hint1: `Deux chemins réalisent cet événement : $(B, N)$ et $(N, B)$. Calcule $2 \\times \\left(\\frac{${c1}}{${tot}} \\times \\frac{${c2}}{${tot}}\\right)$.`,
solution: `$$P = 2 \\times \\left(\\frac{${c1}}{${tot}} \\times \\frac{${c2}}{${tot}}\\right) = \\frac{${num}}{${den}} = ${this.formatFraction(num, den)}$$`
};
}
}
},
_h4_fams4D2(t) {
const Q = o => this._h4_Q('4D2', t, o);
const fd = v => this.formatDecimal(v);
const F = (n, d) => this._h4_fr(n, d);
const A = (n, d) => this.fracAnswer(n, d);
const ARBRE = 'Dans un arbre de probabilités, la probabilité d\'une issue (un chemin) est le **produit** des probabilités rencontrées sur les branches de ce chemin ; la probabilité d\'un événement est la **somme** des probabilités des chemins qui le réalisent.';
const CONTR = 'Événement contraire : $P(\\text{non } A) = 1 - P(A)$. La somme des probabilités de toutes les issues d\'une expérience vaut 1.';
const EQUI = 'Dans une situation d\'équiprobabilité : $P = \\frac{\\text{nombre d\'issues favorables}}{\\text{nombre total d\'issues}}$.';
const FS = (n, d) => this.gcd(n, d) > 1 ? `\\frac{${n}}{${d}} = ${F(n, d)}` : `\\frac{${n}}{${d}}`;
const dt = v => this.formatDecimal(v, { text: true });
const T = {
1: [
() => {
let a, b; do { a = this.randInt(5, 60); b = this.randInt(5, 60); } while (a + b >= 95);
const c = 100 - a - b;
const col = this.randChoice([['rouge', 'vert', 'bleu'], ['A', 'B', 'C'], ['pique', 'cœur', 'trèfle']]);
return Q({
title: 'Probabilité de la dernière issue',
statement: `Une roue de loterie a trois secteurs : ${col[0]}, ${col[1]} et ${col[2]}. La probabilité d'obtenir ${col[0]} est $${fd(a / 100)}$ et celle d'obtenir ${col[1]} est $${fd(b / 100)}$.\n**Quelle est la probabilité d'obtenir ${col[2]} ?** (écriture décimale)`,
answer: dt(c / 100),
hint1: 'Les trois issues sont les seules possibles : que vaut la somme de leurs probabilités ?',
hint2: CONTR,
solution: `La somme des probabilités des trois issues vaut 1, donc :\n$$P(\\text{${col[2]}}) = 1 - ${fd(a / 100)} - ${fd(b / 100)} = ${fd(c / 100)}$$`,
_v: { k: '4D2.derniere', a, b }
});
},
() => {
const parts = this.shuffle(this.randChoice([[1, 2, 9], [1, 3, 8], [1, 4, 7], [1, 5, 6], [2, 3, 7], [2, 4, 6], [3, 4, 5], [1, 2, 3, 6], [1, 2, 4, 5]]));
const coul = ['rouge', 'bleu', 'vert', 'jaune'].slice(0, parts.length);
const i = this.randInt(0, parts.length - 1), ang = parts[i] * 30;
const liste = coul.map((c, j) => `${c} ($${parts[j] * 30}^\\circ$)`).join(', ');
return Q({
title: 'Probabilité sur une roue à secteurs inégaux',
statement: `Une roue bien équilibrée est partagée en secteurs de tailles différentes : ${liste}.\n**Quelle est la probabilité que la roue s'arrête sur le secteur ${coul[i]} ?** (Réponse sous forme de fraction)`,
answer: A(ang, 360),
hint1: 'Les secteurs n\'ont pas la même taille : la probabilité de s\'arrêter sur un secteur est le quotient de son angle par l\'angle d\'un tour complet.',
hint2: `Un tour complet mesure $360^\\circ$ : écris le quotient $\\frac{${ang}}{360}$, puis simplifie-le.`,
solution: `Le secteur ${coul[i]} mesure $${ang}^\\circ$ sur $360^\\circ$, donc :\n$$P(\\text{${coul[i]}}) = ${FS(ang, 360)}$$\n**Attention :** les secteurs n'ont pas la même taille : c'est l'angle qui compte, pas le nombre de secteurs.`,
_v: { k: '4D2.secteur', ang }
});
},
() => {
let a, b, c, d;
do { a = this.randInt(25, 45); b = this.randInt(25, 45); c = this.randInt(5, 15); d = 100 - a - b - c; } while (d < 5);
const mode = this.randChoice(['last', 'contraire', 'ou']);
const val = mode === 'last' ? d : mode === 'contraire' ? 100 - a : a + b;
const quest = { last: 'retombe sur la face D', contraire: 'ne retombe pas sur la face A', ou: 'retombe sur la face A ou sur la face B' }[mode];
return Q({
title: 'Probabilités d\'un osselet',
statement: `Un osselet peut retomber sur quatre faces notées A, B, C et D, qui ne sont pas équiprobables. Après un très grand nombre de lancers, on a estimé : $P(A) = ${fd(a / 100)}$, $P(B) = ${fd(b / 100)}$ et $P(C) = ${fd(c / 100)}$.\n**Quelle est la probabilité que l'osselet ${quest} ?** (écriture décimale)`,
answer: dt(val / 100),
hint1: { last: 'Les quatre faces sont les seules issues possibles : que vaut la somme de leurs probabilités ?', contraire: 'Ne pas retomber sur la face A est l\'événement contraire de « retomber sur la face A ».', ou: 'La probabilité d\'un événement est la somme des probabilités des issues qui le réalisent.' }[mode],
hint2: { last: 'Additionne d\'abord les trois probabilités données, puis regarde ce qu\'il manque pour atteindre 1.', contraire: `Ici $P(A) = ${fd(a / 100)}$ : cherche ce qu'il manque à ce nombre pour atteindre 1.`, ou: 'Repère dans l\'énoncé les deux probabilités concernées, puis additionne-les.' }[mode],
solution: {
last: `La somme des probabilités des quatre faces vaut 1, donc :\n$$P(D) = 1 - ${fd(a / 100)} - ${fd(b / 100)} - ${fd(c / 100)} = ${fd(val / 100)}$$`,
contraire: `« Ne pas retomber sur A » est l'événement contraire de « retomber sur A » :\n$$P(\\text{non } A) = 1 - ${fd(a / 100)} = ${fd(val / 100)}$$`,
ou: `La probabilité de l'événement est la somme des probabilités de ses issues :\n$$P(A \\text{ ou } B) = ${fd(a / 100)} + ${fd(b / 100)} = ${fd(val / 100)}$$`
}[mode],
_v: { k: '4D2.osselet', a, b, c, mode }
});
}
],
2: [
() => {
const kind = this.randChoice(['pd', 'dd', 'pp', 'urne']);
const n = this.randChoice([4, 6, 8, 10, 12]), m = this.randChoice([4, 6, 8]), k = this.randInt(3, 5);
const [txt, N, how] = kind === 'pd' ? [`on lance une pièce de monnaie, puis un dé équilibré à $${n}$ faces`, 2 * n, `$2$ issues pour la pièce et $${n}$ pour le dé : $2 \\times ${n} = ${2 * n}$`]
: kind === 'dd' ? [`on lance un dé à $${n}$ faces puis un dé à $${m}$ faces`, n * m, `$${n} \\times ${m} = ${n * m}$`]
: kind === 'pp' ? ['on lance trois fois de suite une pièce de monnaie', 8, '$2 \\times 2 \\times 2 = 8$']
: [`une urne contient $${k}$ boules numérotées de 1 à $${k}$ ; on tire une boule, on note son numéro, on la remet, puis on tire une seconde boule`, k * k, `$${k} \\times ${k} = ${k * k}$`];
return Q({
title: 'Pour aller plus loin : nombre d\'issues d\'une expérience à plusieurs épreuves',
statement: `**Pour aller plus loin** (plusieurs épreuves).\nOn réalise l'expérience suivante : ${txt}.\n**Combien y a-t-il d'issues possibles ?**`,
answer: String(N),
hint1: 'Représente l\'expérience par un arbre (ou un tableau à double entrée) : chaque issue de la première épreuve se combine avec chaque issue de la suivante.',
hint2: 'Dans un arbre, chaque branche de la première épreuve se divise en autant de branches qu\'il y a d\'issues pour l\'épreuve suivante ; le nombre total d\'issues est le nombre de chemins.',
solution: `Chaque issue d'une épreuve se combine avec chaque issue de l'autre : le nombre de chemins de l'arbre est ${how}.\n**Conclusion :** il y a $${N}$ issues possibles.`,
_v: { k: '4D2.issues', N }
});
},
() => {
const p = this.randChoice([0.1, 0.2, 0.3, 0.4, 0.15, 0.25, 0.35, 0.05, 0.45]);
const q = this.roundNum(1 - p);
const ctx = this.randChoice(['qu\'un bus soit en retard un jour donné', 'qu\'une graine plantée ne germe pas', 'qu\'un tir au but soit raté']);
return Q({
title: 'Événement contraire en pourcentage',
statement: `On estime à $${Math.round(p * 100)}$ % la probabilité ${ctx}.\n**Quelle est la probabilité de l'événement contraire ?** (écriture décimale)`,
answer: dt(q),
hint1: 'Écris d\'abord le pourcentage sous forme décimale (division par 100), puis utilise l\'événement contraire.',
hint2: `${CONTR} Et $p\\,\\% = \\frac{p}{100}$.`,
solution: `**Étape 1.** $${Math.round(p * 100)}\\,\\% = ${fd(p)}$.\n**Étape 2.** $P(\\text{contraire}) = 1 - ${fd(p)} = ${fd(q)}$.\n**Conclusion :** la probabilité de l'événement contraire est $${fd(q)}$ (soit $${Math.round(q * 100)}$ %).`,
_v: { k: '4D2.pct', p }
});
},
() => {
const [W, H] = this.randChoice([[10, 10], [12, 12], [20, 20], [30, 30], [20, 10], [30, 20], [40, 30], [50, 40], [24, 18]]);
const a = this.randInt(2, W - 2), b = this.randInt(2, H - 2), mode = this.randChoice(['dedans', 'dedans', 'dehors']);
const z = a * b, S = W * H, rep = mode === 'dedans' ? z : S - z;
const cible = W === H ? `carrée de côté $${W}$ cm` : `rectangulaire de $${W}$ cm sur $${H}$ cm`;
const zone = a === b ? `carrée de côté $${a}$ cm` : `rectangulaire de $${a}$ cm sur $${b}$ cm`;
return Q({
title: mode === 'dedans' ? 'Probabilité sur une cible : rapport d\'aires' : 'Cible : ne pas atteindre la zone',
statement: `Une cible ${cible} contient une zone ${zone}. Une fléchette atteint la cible en un point pris au hasard.\n**Quelle est la probabilité ${mode === 'dedans' ? 'd\'atteindre la zone' : 'de ne pas atteindre la zone'} ?** (Réponse sous forme de fraction)`,
answer: A(rep, S),
hint1: 'La probabilité d\'atteindre une zone est le quotient de l\'aire de cette zone par l\'aire totale de la cible.',
hint2: `Aire de la zone : $${a} \\times ${b}$ cm². Aire de la cible : $${W} \\times ${H}$ cm². Écris le quotient${mode === 'dehors' ? ', puis passe à l\'événement contraire' : ''}, et simplifie.`,
solution: `**Étape 1 (aires).** Aire de la zone : $${a} \\times ${b} = ${z}$ cm². Aire de la cible : $${W} \\times ${H} = ${S}$ cm².\n` + (mode === 'dedans'
? `**Étape 2 (probabilité).** $$P = ${FS(z, S)}$$`
: `**Étape 2 (probabilité d'atteindre la zone).** $P(\\text{zone}) = \\frac{${z}}{${S}}$.\n**Étape 3 (contraire).** $$P(\\text{hors zone}) = 1 - \\frac{${z}}{${S}} = ${FS(S - z, S)}$$`),
_v: { k: '4D2.cibleRect', W, H, a, b, mode }
});
},
() => {
const N = this.randChoice([12, 20, 24, 30]);
let p1, p2; do { p1 = this.randInt(2, N / 2 - 1); p2 = this.randInt(2, N / 2 - 1); } while (p1 === p2);
const mode = this.randChoice(['dernier', 'nonA', 'ouAB']);
const rep = mode === 'dernier' ? N - p1 - p2 : mode === 'nonA' ? N - p1 : p1 + p2;
const quest = { dernier: 'd\'obtenir vert', nonA: 'de ne pas obtenir rouge', ouAB: 'd\'obtenir rouge ou bleu' }[mode];
return Q({
title: 'Roue à secteurs inégaux : calculs avec des fractions',
statement: `Une roue a trois secteurs qui n'ont pas tous la même taille : rouge, bleu et vert. On sait que $P(\\text{rouge}) = ${F(p1, N)}$ et $P(\\text{bleu}) = ${F(p2, N)}$.\n**Quelle est la probabilité ${quest} ?** (Réponse sous forme de fraction)`,
answer: A(rep, N),
hint1: 'La somme des probabilités de toutes les issues vaut 1, et la probabilité d\'un événement est la somme des probabilités des issues qui le réalisent.',
hint2: { dernier: 'Réduis les deux fractions au même dénominateur, additionne-les, puis regarde ce qu\'il manque pour atteindre 1.', nonA: 'Écris 1 sous la forme d\'une fraction de même dénominateur que $P(\\text{rouge})$, puis soustrais.', ouAB: 'Réduis les deux fractions au même dénominateur, puis additionne-les.' }[mode],
solution: `On écrit les probabilités avec le dénominateur $${N}$ : $P(\\text{rouge}) = \\frac{${p1}}{${N}}$ et $P(\\text{bleu}) = \\frac{${p2}}{${N}}$.\n` + {
dernier: `La somme des probabilités des trois secteurs vaut 1, donc :\n$$P(\\text{vert}) = 1 - \\frac{${p1}}{${N}} - \\frac{${p2}}{${N}} = ${FS(rep, N)}$$`,
nonA: `Avec l'événement contraire :\n$$P(\\text{non rouge}) = 1 - \\frac{${p1}}{${N}} = ${FS(rep, N)}$$`,
ouAB: `On additionne les probabilités des deux issues :\n$$P(\\text{rouge ou bleu}) = \\frac{${p1}}{${N}} + \\frac{${p2}}{${N}} = ${FS(rep, N)}$$`
}[mode],
_v: { k: '4D2.roueFrac', p1, p2, N, mode }
});
}
],
3: [
() => {
const R = this.randChoice([5, 6, 8, 10, 12, 15, 20]), r = this.randInt(2, R - 1), mode = this.randChoice(['centre', 'couronne']);
const S = R * R, c = r * r, D = S - c, rep = mode === 'centre' ? c : D;
return Q({
title: mode === 'centre' ? 'Cible circulaire : atteindre le disque central' : 'Cible circulaire : rester hors du disque central',
statement: `Une cible circulaire de rayon $${R}$ cm contient, en son centre, un disque rouge de rayon $${r}$ cm. Une fléchette atteint la cible en un point pris au hasard.\n**Quelle est la probabilité ${mode === 'centre' ? 'd\'atteindre le disque rouge' : 'd\'atteindre la cible en dehors du disque rouge'} ?** (Réponse sous forme de fraction)`,
answer: A(rep, S),
hint1: 'La probabilité d\'atteindre une zone est le quotient de son aire par l\'aire totale. L\'aire d\'un disque de rayon $r$ est $\\pi r^2$.',
hint2: `Aire totale : $\\pi \\times ${R}^2$ ; aire du disque rouge : $\\pi \\times ${r}^2$. Dans le quotient, $\\pi$ se simplifie.${mode === 'couronne' ? ' Pense ensuite à l\'événement contraire.' : ''}`,
solution: `**Étape 1 (aires).** Aire de la cible : $\\pi \\times ${R}^2 = ${S}\\pi$ cm². Aire du disque rouge : $\\pi \\times ${r}^2 = ${c}\\pi$ cm².\n` + (mode === 'centre'
? `**Étape 2 (probabilité).** $$P = \\frac{${c}\\pi}{${S}\\pi} = ${FS(c, S)}$$`
: `**Étape 2 (zone hors du disque).** $${S}\\pi - ${c}\\pi = ${D}\\pi$ cm².\n**Étape 3 (probabilité).** $$P = \\frac{${D}\\pi}{${S}\\pi} = ${FS(D, S)}$$`),
_v: { k: '4D2.cibleDisque', R, r, mode }
});
},
() => {
let a, b, c, d;
do { a = 2 * this.randInt(13, 22); b = 2 * this.randInt(13, 22); c = 2 * this.randInt(3, 7); d = 100 - a - b - c; } while (d < 6);
const N = this.randChoice([100, 200, 250, 400, 500, 1000]);
const [na, nb, nc, nd] = [a, b, c, d].map(x => x * N / 100);
const mode = this.randChoice(['une', 'ni', 'ou']), X = this.randChoice(['A', 'B', 'C', 'D']);
const eff = { A: na, B: nb, C: nc, D: nd }[X];
const s = mode === 'une' ? eff : mode === 'ni' ? nc + nd : na + nc;
const quest = { une: `que l'osselet retombe sur la face ${X}`, ni: 'que l\'osselet ne retombe ni sur la face A ni sur la face B', ou: 'que l\'osselet retombe sur la face A ou sur la face C' }[mode];
return Q({
title: 'Osselet : estimer une probabilité par la fréquence',
statement: `On lance un osselet $${N}$ fois et on note la face sur laquelle il retombe :\n\n| Face | A | B | C | D |\n|:-:|:-:|:-:|:-:|:-:|\n| Effectif | $${na}$ | $${nb}$ | $${nc}$ | $${nd}$ |\n\nOn prend les fréquences observées comme estimations des probabilités.\n**Estimer la probabilité ${quest}.** (écriture décimale)`,
answer: dt(s / N),
hint1: 'Les faces d\'un osselet ne sont pas équiprobables : on estime la probabilité d\'un événement par sa fréquence, c\'est-à-dire l\'effectif concerné divisé par le nombre total de lancers.',
hint2: { une: `Repère l'effectif de la face ${X} et divise-le par $${N}$.`, ni: `« Ni A ni B » signifie que l'osselet retombe sur C ou sur D : additionne ces deux effectifs, puis divise par $${N}$.`, ou: `Additionne les effectifs des faces A et C, puis divise par $${N}$.` }[mode],
solution: { une: `La face ${X} a été obtenue $${eff}$ fois sur $${N}$ lancers, donc :`, ni: `« Ni A ni B » correspond aux faces C et D, soit $${nc} + ${nd} = ${s}$ lancers sur $${N}$, donc :`, ou: `Les faces A et C ont été obtenues $${na} + ${nc} = ${s}$ fois sur $${N}$ lancers, donc :` }[mode] + `\n$$P \\approx \\frac{${s}}{${N}} = ${fd(s / N)}$$`,
_v: { k: '4D2.osseletFreq', N, na, nb, nc, nd, mode, X }
});
},
() => {
const k = this.randChoice([2, 3, 4, 5, 7]), j = this.randInt(1, 6), D = 5 + k;
const mode = this.randChoice(['ordinaire', 'speciale', 'nonSpeciale', 'pair', 'impair']);
const o = this.randChoice([1, 2, 3, 4, 5, 6].filter(x => x !== j));
const par = mode === 'pair' ? 0 : 1, faces = [1, 2, 3, 4, 5, 6].filter(x => x % 2 === par), avec = faces.includes(j);
const num = { ordinaire: 1, speciale: k, nonSpeciale: 5 }[mode] || (avec ? k + 2 : 3);
const quest = { ordinaire: `d'obtenir la face $${o}$`, speciale: `d'obtenir la face $${j}$`, nonSpeciale: `de ne pas obtenir la face $${j}$`, pair: 'd\'obtenir un nombre pair', impair: 'd\'obtenir un nombre impair' }[mode];
const nom = mode === 'pair' ? 'paires' : 'impaires';
const fin = {
ordinaire: `La face $${o}$ est une face ordinaire : $P(${o}) = p = ${F(1, D)}$.`,
speciale: `$P(${j}) = ${k}p = ${FS(k, D)}$.`,
nonSpeciale: `Avec l'événement contraire : $P(\\text{non } ${j}) = 1 - \\frac{${k}}{${D}} = ${FS(5, D)}$.`
}[mode] || (avec
? `Les faces ${nom} sont $${faces.join(' ; ')}$, dont la face truquée : $P = ${k}p + 2p = ${FS(k + 2, D)}$.`
: `Les faces ${nom} sont $${faces.join(' ; ')}$, toutes ordinaires : $P = 3p = ${FS(3, D)}$.`);
return Q({
title: 'Dé truqué : une situation non équiprobable',
statement: `Un dé à six faces est truqué : la face $${j}$ a $${k}$ fois plus de chances de sortir que chacune des cinq autres faces, qui sont équiprobables entre elles.\n**Quelle est la probabilité ${quest} ?** (Réponse sous forme de fraction)`,
answer: A(num, D),
hint1: 'Note $p$ la probabilité d\'une face ordinaire. Exprime la probabilité de la face truquée en fonction de $p$, puis utilise le fait que la somme des six probabilités vaut 1.',
hint2: `On obtient $5p + ${k}p = 1$ : déduis-en $p$, puis ${{ ordinaire: 'regarde si la face demandée est ordinaire ou truquée', speciale: 'regarde si la face demandée est ordinaire ou truquée', nonSpeciale: 'passe par l\'événement contraire' }[mode] || 'additionne les probabilités des faces qui conviennent'}.`,
solution: `**Étape 1.** Soit $p$ la probabilité d'une face ordinaire : la face $${j}$ a pour probabilité $${k}p$. La somme des six probabilités vaut 1, donc $5p + ${k}p = 1$, soit $${D}p = 1$ et $p = ${F(1, D)}$.\n**Étape 2.** ${fin}`,
_v: { k: '4D2.dePipe', kk: k, j, mode, o }
});
},
() => this._h4_apl4D2(this.randChoice([
() => {
const [c1, c2] = this.randChoice([['rouge', 'bleu'], ['vert', 'jaune'], ['blanc', 'noir']]);
const mode = this.randChoice(['eq', 'eq', 'ge', 'le', 'ecart', 'double']);
const s = mode === 'eq' ? this.randInt(2, 12) : mode === 'ge' ? this.randInt(8, 12) : mode === 'le' ? this.randInt(2, 6) : mode === 'ecart' ? this.randInt(1, 5) : 0;
const test = { eq: (i, j) => i + j === s, ge: (i, j) => i + j >= s, le: (i, j) => i + j <= s, ecart: (i, j) => Math.abs(i - j) === s, double: (i, j) => i === j }[mode];
const fav = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (test(i, j)) fav.push(`(${i};${j})`);
const [what, lab] = {
eq: [`on additionne les deux nombres obtenus.\n**Quelle est la probabilité que la somme soit égale à $${s}$ ?**`, `Somme $${s}$`],
ge: [`on additionne les deux nombres obtenus.\n**Quelle est la probabilité que la somme soit supérieure ou égale à $${s}$ ?**`, `Somme $\\geqslant ${s}$`],
le: [`on additionne les deux nombres obtenus.\n**Quelle est la probabilité que la somme soit inférieure ou égale à $${s}$ ?**`, `Somme $\\leqslant ${s}$`],
ecart: [`on calcule l'écart entre les deux nombres obtenus (le plus grand moins le plus petit).\n**Quelle est la probabilité que cet écart soit égal à $${s}$ ?**`, `Écart $${s}$`],
double: ['on regarde si les deux dés donnent le même nombre (un « double »).\n**Quelle est la probabilité d\'obtenir un double ?**', 'Doubles']
}[mode];
return Q({
title: mode === 'ecart' ? 'Écart entre deux dés' : mode === 'double' ? 'Obtenir un double avec deux dés' : 'Somme de deux dés',
statement: `On lance deux dés équilibrés à six faces (un ${c1} et un ${c2}) et ${what} (Réponse sous forme de fraction)`,
answer: A(fav.length, 36),
hint1: `Construis un tableau à double entrée (dé ${c1} en ligne, dé ${c2} en colonne) et compte les cases qui conviennent.`,
hint2: `${EQUI} Avec deux dés, les issues sont les couples (dé ${c1} ; dé ${c2}), tous équiprobables.`,
solution: `**Étape 1 (issues).** Le tableau compte $6 \\times 6 = 36$ issues équiprobables (couples (dé ${c1} ; dé ${c2})).\n**Étape 2 (favorables).** ${lab} : $${fav.join(' ~;~ ')}$, soit $${fav.length}$ issue${fav.length > 1 ? 's' : ''}.\n**Étape 3.** $P = \\frac{${fav.length}}{36} = ${F(fav.length, 36)}$.\n**Conclusion :** la probabilité est $${F(fav.length, 36)}$.`,
_v: { k: '4D2.somme', s, mode }
});
},
() => {
const n = this.randChoice([4, 6, 8, 10, 12, 20]);
const ty = this.randChoice(['le', 'le', 'ge', 'ge', 'face', 'face', 'pair']);
const k = ty === 'face' ? 1 : ty === 'pair' ? n / 2 : this.randInt(2, Math.max(2, Math.min(5, n / 2 - 1)));
const j = this.randInt(1, n);
const cond = { le: `un numéro inférieur ou égal à $${k}$`, ge: `un numéro supérieur ou égal à $${n - k + 1}$`, face: `le numéro $${j}$`, pair: 'un numéro pair' }[ty];
const bad = { le: `supérieur à $${k}$`, ge: `inférieur à $${n - k + 1}$`, face: `différent de $${j}$`, pair: 'impair' }[ty];
const ctx = this.randChoice([`On lance deux fois un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.`, `On fait tourner deux fois une roue partagée en $${n}$ secteurs identiques numérotés de 1 à $${n}$.`]);
const N = n * n, notK = (n - k) * (n - k);
return Q({
title: 'Au moins une fois : passer par le contraire',
statement: `${ctx} On gagne si l'on obtient **au moins une fois** ${cond}.\n**Quelle est la probabilité de gagner ?** (Réponse sous forme de fraction)`,
answer: A(N - notK, N),
hint1: '« Au moins une fois » est difficile à compter directement : décris l\'événement contraire (ne jamais obtenir un tel numéro) et calcule sa probabilité avec un arbre.',
hint2: `${CONTR} ${ARBRE}`,
solution: `**Étape 1 (contraire).** Perdre, c'est obtenir aux deux essais un numéro ${bad} : $${n - k}$ numéros sur $${n}$, soit une probabilité $\\frac{${n - k}}{${n}}$ à chaque essai.\n**Étape 2 (arbre).** $P(\\text{perdre}) = \\frac{${n - k}}{${n}} \\times \\frac{${n - k}}{${n}} = \\frac{${notK}}{${N}}$.\n**Étape 3.** $P(\\text{gagner}) = 1 - \\frac{${notK}}{${N}} = ${this.gcd(N - notK, N) > 1 ? `\\frac{${N - notK}}{${N}} = ` : ''}${F(N - notK, N)}$.\n**Conclusion :** la probabilité de gagner est $${F(N - notK, N)}$.\n**Attention :** additionner les probabilités des deux essais ($\\frac{${k}}{${n}} + \\frac{${k}}{${n}}$) est faux, car le cas où l'on gagne aux deux essais serait compté deux fois.`,
_v: { k: '4D2.auMoins', n, kk: k, ty, j }
});
},
() => {
const r1 = this.randInt(1, 6), b1 = this.randInt(1, 6), r2 = this.randInt(1, 6), b2 = this.randInt(1, 6);
const N1 = r1 + b1, N2 = r2 + b2;
return Q({
title: 'Deux urnes : probabilité d\'un chemin',
statement: `L'urne n° 1 contient $${r1}$ boule${r1 > 1 ? 's' : ''} rouge${r1 > 1 ? 's' : ''} et $${b1}$ boule${b1 > 1 ? 's' : ''} verte${b1 > 1 ? 's' : ''} ; l'urne n° 2 contient $${r2}$ boule${r2 > 1 ? 's' : ''} rouge${r2 > 1 ? 's' : ''} et $${b2}$ boule${b2 > 1 ? 's' : ''} verte${b2 > 1 ? 's' : ''}. On tire au hasard une boule dans chaque urne.\n**Quelle est la probabilité d'obtenir deux boules rouges ?** (Réponse sous forme de fraction)`,
answer: A(r1 * r2, N1 * N2),
hint1: 'Construis l\'arbre : première épreuve l\'urne n° 1, deuxième épreuve l\'urne n° 2. Un seul chemin correspond à « deux rouges ».',
hint2: ARBRE,
solution: `**Étape 1.** $P(\\text{rouge dans l'urne 1}) = \\frac{${r1}}{${N1}}$ et $P(\\text{rouge dans l'urne 2}) = \\frac{${r2}}{${N2}}$.\n**Étape 2 (chemin R-R).** $\\frac{${r1}}{${N1}} \\times \\frac{${r2}}{${N2}} = \\frac{${r1 * r2}}{${N1 * N2}}${this.gcd(r1 * r2, N1 * N2) > 1 ? ` = ${F(r1 * r2, N1 * N2)}` : ''}$.\n**Conclusion :** la probabilité est $${F(r1 * r2, N1 * N2)}$.`,
_v: { k: '4D2.urnes', r1, b1, r2, b2 }
});
}
])())
],
4: [
() => {
const r1 = this.randInt(2, 6), r2 = this.randInt(r1 + 1, 10), r3 = this.randInt(r2 + 1, 15);
const mode = this.randChoice(['milieu', 'ext', 'centreOuMilieu']);
const S = r3 * r3, Z = mode === 'milieu' ? r2 * r2 - r1 * r1 : mode === 'ext' ? S - r2 * r2 : r2 * r2;
const quest = { milieu: 'd\'atteindre l\'anneau du milieu', ext: 'd\'atteindre l\'anneau extérieur', centreOuMilieu: 'd\'atteindre le disque central ou l\'anneau du milieu' }[mode];
return Q({
title: 'Défi : cible à trois zones',
statement: `Une cible est formée de trois disques de même centre, de rayons $${r1}$ cm, $${r2}$ cm et $${r3}$ cm : elle comporte un disque central, un anneau du milieu et un anneau extérieur. Une fléchette atteint la cible en un point pris au hasard.\n**Quelle est la probabilité ${quest} ?** (Réponse sous forme de fraction)`,
answer: A(Z, S),
hint1: 'La probabilité est le quotient de l\'aire de la zone par l\'aire totale. Un anneau a pour aire la différence des aires de deux disques, et l\'aire d\'un disque de rayon $r$ est $\\pi r^2$.',
hint2: `L'aire totale est $\\pi \\times ${r3}^2$. ` + { milieu: `Pour l'anneau du milieu, calcule $\\pi \\times ${r2}^2 - \\pi \\times ${r1}^2$.`, ext: `Pour l'anneau extérieur, calcule $\\pi \\times ${r3}^2 - \\pi \\times ${r2}^2$.`, centreOuMilieu: `Le disque central et l'anneau du milieu forment ensemble le disque de rayon $${r2}$ cm.` }[mode],
solution: `**Étape 1 (aire totale).** $\\pi \\times ${r3}^2 = ${S}\\pi$ cm².\n**Étape 2 (zone).** ` + { milieu: `Aire de l'anneau du milieu : $${r2 * r2}\\pi - ${r1 * r1}\\pi = ${Z}\\pi$ cm².`, ext: `Aire de l'anneau extérieur : $${S}\\pi - ${r2 * r2}\\pi = ${Z}\\pi$ cm².`, centreOuMilieu: `Le disque central et l'anneau du milieu forment le disque de rayon $${r2}$ cm, d'aire $${Z}\\pi$ cm².` }[mode] + `\n**Étape 3 (probabilité).** $$P = \\frac{${Z}\\pi}{${S}\\pi} = ${FS(Z, S)}$$`,
_v: { k: '4D2.cibleAnneau', r1, r2, r3, mode }
});
},
() => {
let P, c1, c2, J;
do { P = this.randChoice([5, 10, 15]); c1 = this.randChoice([2, 3]); c2 = this.randChoice([2, 3, 4]); J = 100 - P * (1 + c1 + c2); } while (c1 === c2 || J <= 0);
const R = c1 * P, V = c2 * P, mode = this.randChoice(['jaune', 'nonRouge', 'rougeOuJaune']);
const val = mode === 'jaune' ? J : mode === 'nonRouge' ? 100 - R : R + J;
const mot = { 2: 'le double', 3: 'le triple', 4: 'le quadruple' };
const quest = { jaune: 'd\'obtenir jaune', nonRouge: 'de ne pas obtenir rouge', rougeOuJaune: 'd\'obtenir rouge ou jaune' }[mode];
const calcJ = `$P(\\text{jaune}) = 1 - ${fd(P / 100)} - ${fd(R / 100)} - ${fd(V / 100)} = ${fd(J / 100)}$`;
return Q({
title: 'Défi : roue à quatre secteurs inégaux',
statement: `Une roue a quatre secteurs : bleu, rouge, vert et jaune. La probabilité d'obtenir bleu est $${fd(P / 100)}$. Celle d'obtenir rouge est ${mot[c1]} de celle d'obtenir bleu, et celle d'obtenir vert est ${mot[c2]} de celle d'obtenir bleu.\n**Quelle est la probabilité ${quest} ?** (écriture décimale)`,
answer: dt(val / 100),
hint1: 'Exprime la probabilité de chaque couleur à partir de celle du bleu, puis utilise le fait que la somme des probabilités des quatre secteurs vaut 1.',
hint2: { jaune: `$P(\\text{rouge}) = ${c1} \\times ${fd(P / 100)}$ et $P(\\text{vert}) = ${c2} \\times ${fd(P / 100)}$ : calcule-les, puis regarde ce qu'il manque pour atteindre 1.`, nonRouge: `$P(\\text{rouge}) = ${c1} \\times ${fd(P / 100)}$ : calcule-la, puis pense à l'événement contraire.`, rougeOuJaune: 'Calcule d\'abord les probabilités du rouge et du vert, puis celle du jaune grâce à la somme égale à 1.' }[mode],
solution: `**Étape 1.** $P(\\text{rouge}) = ${c1} \\times ${fd(P / 100)} = ${fd(R / 100)}$ et $P(\\text{vert}) = ${c2} \\times ${fd(P / 100)} = ${fd(V / 100)}$.\n**Étape 2.** ` + {
jaune: `La somme des probabilités vaut 1, donc ${calcJ}.`,
nonRouge: `Avec l'événement contraire : $P(\\text{non rouge}) = 1 - ${fd(R / 100)} = ${fd(val / 100)}$.`,
rougeOuJaune: `La somme des probabilités vaut 1, donc ${calcJ}.\n**Étape 3.** $P(\\text{rouge ou jaune}) = ${fd(R / 100)} + ${fd(J / 100)} = ${fd(val / 100)}$.`
}[mode],
_v: { k: '4D2.rouePart', P, c1, c2, mode }
});
},
() => {
const [W, H, a, b] = this.randChoice([[20, 20, 4, 5], [25, 20, 10, 10], [30, 20, 12, 10], [40, 20, 16, 15], [40, 30, 20, 18], [50, 40, 25, 16], [25, 16, 10, 8], [40, 25, 10, 10], [20, 15, 10, 9], [30, 30, 12, 15], [50, 20, 25, 12], [40, 40, 10, 8]]);
const z = a * b, S = W * H, g = this.gcd(z, S), den = S / g, num = z / g;
const k = this.randChoice([10, 20, 25, 30, 40, 50]), N = den * k, res = num * k;
const cible = W === H ? `carrée de côté $${W}$ cm` : `rectangulaire de $${W}$ cm sur $${H}$ cm`;
const zone = a === b ? `carrée de côté $${a}$ cm` : `rectangulaire de $${a}$ cm sur $${b}$ cm`;
return Q({
title: 'Défi : nombre de réussites attendu sur une cible',
statement: `Une cible ${cible} contient une zone ${zone}. On lance $${N}$ fléchettes, et chacune atteint la cible en un point pris au hasard.\n**Environ combien de fléchettes peut-on s'attendre à voir atteindre la zone ?**`,
answer: String(res),
hint1: 'Calcule d\'abord la probabilité d\'atteindre la zone (rapport des aires), puis multiplie-la par le nombre de lancers.',
hint2: `Aire de la zone : $${a} \\times ${b}$ cm². Aire de la cible : $${W} \\times ${H}$ cm². Simplifie le quotient avant de le multiplier par $${N}$.`,
solution: `**Étape 1 (aires).** Aire de la zone : $${a} \\times ${b} = ${z}$ cm². Aire de la cible : $${W} \\times ${H} = ${S}$ cm².\n**Étape 2 (probabilité).** $P = ${FS(z, S)}$.\n**Étape 3 (estimation).** Sur un grand nombre de lancers, la fréquence se rapproche de la probabilité : $${N} \\times ${F(z, S)} = ${res}$.\n**Conclusion :** on peut s'attendre à environ $${res}$ fléchettes dans la zone.`,
_v: { k: '4D2.attendu', W, H, a, b, N }
});
},
() => this._h4_apl4D2(this.randChoice([
() => {
const r = this.randInt(2, 6), b = this.randInt(2, 6), N = r + b;
const same = r * (r - 1) + b * (b - 1), tot = N * (N - 1);
return Q({
title: 'Défi : deux tirages sans remise',
statement: `Une urne contient $${r}$ boules rouges et $${b}$ boules bleues. On tire une boule, on **ne la remet pas**, puis on tire une seconde boule.\n**Quelle est la probabilité d'obtenir deux boules de la même couleur ?** (Réponse sous forme de fraction)`,
answer: A(same, tot),
hint1: 'Fais un arbre : au second tirage, il reste une boule de moins dans l\'urne, et une boule de moins de la couleur déjà tirée. Deux chemins réalisent l\'événement.',
hint2: ARBRE,
solution: `**Étape 1 (chemin R-R).** $\\frac{${r}}{${N}} \\times \\frac{${r - 1}}{${N - 1}} = \\frac{${r * (r - 1)}}{${tot}}$.\n**Étape 2 (chemin B-B).** $\\frac{${b}}{${N}} \\times \\frac{${b - 1}}{${N - 1}} = \\frac{${b * (b - 1)}}{${tot}}$.\n**Étape 3 (somme).** $\\frac{${r * (r - 1)}}{${tot}} + \\frac{${b * (b - 1)}}{${tot}} = \\frac{${same}}{${tot}} = ${F(same, tot)}$.\n**Conclusion :** la probabilité est $${F(same, tot)}$.`,
_v: { k: '4D2.sansRemise', r, b }
});
},
() => {
const de = o => [...this.shuffle([1, 3, 5, 7, 9]).slice(0, o), ...this.shuffle([2, 4, 6, 8]).slice(0, 6 - o)].sort((x, y) => x - y);
let o1, o2; do { o1 = this.randInt(2, 5); o2 = this.randInt(2, 5); } while (o1 === 3 && o2 === 3);
const L1 = de(o1), L2 = de(o2), odd = o1 * o2, N = 36;
return Q({
title: 'Défi : produit pair avec deux dés',
statement: `On lance deux dés équilibrés à six faces. Les faces du premier portent les nombres $${L1.join(' ; ')}$. Celles du second portent les nombres $${L2.join(' ; ')}$. On **multiplie** les deux nombres obtenus.\n**Quelle est la probabilité que le produit soit pair ?** (Réponse sous forme de fraction)`,
answer: A(N - odd, N),
hint1: 'Un produit est impair seulement dans un cas précis : lequel ? Calcule la probabilité de ce cas, puis passe à l\'événement contraire.',
hint2: `Un produit de deux entiers est impair seulement si les deux nombres sont impairs. Compte les faces impaires de chaque dé. ${CONTR}`,
solution: `**Étape 1.** Le produit est impair seulement si les deux nombres sont impairs : probabilités $\\frac{${o1}}{6}$ et $\\frac{${o2}}{6}$.\n**Étape 2.** $P(\\text{impair}) = \\frac{${o1}}{6} \\times \\frac{${o2}}{6} = \\frac{${odd}}{36}$.\n**Étape 3.** $P(\\text{pair}) = 1 - \\frac{${odd}}{36} = ${FS(N - odd, N)}$.\n**Conclusion :** la probabilité est $${F(N - odd, N)}$.`,
_v: { k: '4D2.prodPair', L1, L2 }
});
}
])())
]
};
return T[t];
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
_h3a_treeSvg(l1, l2) {
const W = 330, H = 40 + l1.length * l2[0].length * 36;
const ax = 'var(--text-main, #334155)';
const leaves = l1.length * l2[0].length;
const yLeaf = k => 26 + k * ((H - 40) / (leaves - 1 || 1));
let g = '', k = 0;
const lab = (x, y, s, c = ax, fw = 700) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="${fw}" fill="${c}">${s}</text>`;
const pr = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#b45309">${s}</text>`;
const root = { x: 18, y: H / 2 };
l1.forEach(([n1, p1], i) => {
const ys = [];
for (let j = 0; j < l2[i].length; j++) ys.push(yLeaf(k + j));
const node = { x: 140, y: (ys[0] + ys[ys.length - 1]) / 2 };
g += `<line x1="${root.x}" y1="${root.y}" x2="${node.x - 12}" y2="${node.y}" stroke="${ax}" stroke-width="1.2"/>`;
g += pr((root.x + node.x) / 2 - 4, (root.y + node.y) / 2 - 6, p1) + lab(node.x, node.y + 4, n1);
l2[i].forEach(([n2, p2], j) => {
const leaf = { x: 290, y: ys[j] };
g += `<line x1="${node.x + 12}" y1="${node.y}" x2="${leaf.x - 12}" y2="${leaf.y}" stroke="${ax}" stroke-width="1.2"/>`;
g += pr((node.x + leaf.x) / 2, (node.y + leaf.y) / 2 - 6, p2) + lab(leaf.x, leaf.y + 4, n2);
});
k += l2[i].length;
});
const dit = s => s.normalize('NFD').replace(/^(\w)\u0304$/, 'non $1'), suite = l => l.map(([nom, p]) => `${dit(nom)}, ${p}`).join(' ; ');
const texte = `Arbre de probabilités. Au départ : ${suite(l1)}. ${l1.map(([nom], i) => `Après ${dit(nom)} : ${suite(l2[i])}.`).join(' ')}`;
return this._h3a_svgWrap(W, H, g, 340).replace('<svg ', () => `<svg role="img" aria-label="${texte}" `);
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
_h3a_Org4_contr1(t) {
const p = this.randInt(5, 95) / 100;
const ctx = this.randChoice([['il pleuve demain', 'il ne pleuve pas demain'], ['le bus soit en retard', 'le bus ne soit pas en retard'], ['un joueur marque un panier', 'le joueur ne marque pas le panier'], ['une graine germe', 'la graine ne germe pas']]);
const q = this.roundNum(1 - p);
const que = txt => (/^(il|elle|on|un|une)\b/.test(txt) ? `qu'${txt}` : `que ${txt}`);
return {
title: 'Probabilité de l\'événement contraire',
statement: `La probabilité ${que(ctx[0])} est estimée à $${this.formatDecimal(p)}$.\n**Quelle est la probabilité ${que(ctx[1])} ?** (nombre décimal)`,
answer: `${q}`,
hint1: 'Les deux événements sont contraires : l\'un se réalise exactement quand l\'autre ne se réalise pas.',
hint2: "Rappel : $P(\\overline{A}) = 1 - P(A)$ ; la somme des probabilités de deux événements contraires vaut 1.",
solution: `$$P(\\overline{A}) = 1 - ${this.formatDecimal(p)} = ${this.formatDecimal(q)}$$\n**Conclusion** : la probabilité cherchée est $${this.formatDecimal(q)}$.`,
_v: { k: '3Org4.contr', p }
};
},
_h3a_Org4_letters1(t) {
const w = this.randChoice(['MATHEMATIQUES', 'PROBABILITE', 'COLLEGE', 'BREVET', 'ALGORITHME', 'STATISTIQUE', 'FRACTION', 'EQUATION']);
const ask = this.randChoice(['voyelle', 'consonne']);
const nv = [...w].filter(c => 'AEIOUY'.includes(c)).length;
const fav = ask === 'voyelle' ? nv : w.length - nv;
return {
title: 'Probabilité : tirer une lettre au hasard',
statement: `On écrit chaque lettre du mot **${w}** sur une carte (une lettre par carte, les lettres répétées sur plusieurs cartes). On tire une carte au hasard.\n**Quelle est la probabilité de tirer une ${ask} ?** (fraction irréductible)`,
answer: this.fracAnswer(fav, w.length),
placeholder: 'Ex : 5/13',
hint1: `Compte le nombre total de cartes (de lettres du mot), puis le nombre de cartes portant une ${ask}.`,
hint2: "Rappel : en situation d'équiprobabilité, $P = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre d'issues possibles}}$. Les voyelles sont A, E, I, O, U, Y.",
solution: `Le mot compte ${w.length} lettres, dont ${nv} voyelles et ${w.length - nv} consonnes.\n$$P = \\dfrac{${fav}}{${w.length}}${this.gcd(fav, w.length) > 1 ? ` = ${this._h3a_fr(fav, w.length)}` : ''}$$\n**Conclusion** : la probabilité est $${this._h3a_fr(fav, w.length)}$.`,
_v: { k: '3Org4.letters', w, ask }
};
},
_h3a_Org4_wheel1(t) {
const n = this.randChoice([8, 10, 12, 15, 20]);
const ev = this.randChoice(['m3', 'm4', 'prime', 'gt']);
const k = this.randInt(3, n - 3);
const test = x => ev === 'm3' ? x % 3 === 0 : ev === 'm4' ? x % 4 === 0 : ev === 'prime' ? (x > 1 && this._h3a_factors(x).length === 1) : x > k;
const fav = []; for (let x = 1; x <= n; x++) if (test(x)) fav.push(x);
const lab = ev === 'm3' ? 'un multiple de 3' : ev === 'm4' ? 'un multiple de 4' : ev === 'prime' ? 'un nombre premier' : `un nombre strictement supérieur à ${k}`;
return {
title: 'Probabilité : roue de loterie',
statement: `Une roue de loterie équilibrée est partagée en ${n} secteurs identiques numérotés de 1 à ${n}. On fait tourner la roue.\n**Quelle est la probabilité d'obtenir ${lab} ?** (fraction irréductible)`,
answer: this.fracAnswer(fav.length, n),
placeholder: 'Ex : 1/4',
hint1: `Écris la liste des numéros de 1 à ${n} qui sont ${lab.replace(/^un /, 'des ').replace('nombre', 'nombres').replace('multiple', 'multiples').replace('premier', 'premiers').replace('supérieur', 'supérieurs')}, puis compte-les.`,
hint2: "Rappel : les secteurs étant identiques, les issues sont équiprobables : $P = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre d'issues possibles}}$.",
solution: `Issues favorables : ${fav.join(' ; ')}, soit ${fav.length} issues sur ${n}.\n$$P = \\dfrac{${fav.length}}{${n}}${this.gcd(fav.length, n) > 1 ? ` = ${this._h3a_fr(fav.length, n)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(fav.length, n)}$.`,
_v: { k: '3Org4.wheel', n, ev, kk: k }
};
},
_h3a_Org4_missing2(t) {
let pr, pb;
do { pr = this.randInt(5, 60) / 100; pb = this.randInt(5, 60) / 100; } while (pr + pb >= 0.95);
const pv = this.roundNum(1 - pr - pb);
return {
title: 'Probabilité manquante',
statement: `Une urne contient des boules rouges, bleues et vertes, indiscernables au toucher. On tire une boule au hasard. On sait que la probabilité de tirer une boule rouge est $${this.formatDecimal(pr)}$ et celle de tirer une boule bleue est $${this.formatDecimal(pb)}$.\n**Quelle est la probabilité de tirer une boule verte ?**`,
answer: `${pv}`,
hint1: 'Les trois couleurs sont les seules issues possibles : que vaut la somme de leurs probabilités ?',
hint2: "Rappel : la somme des probabilités de toutes les issues d'une expérience aléatoire est égale à 1.",
solution: `$$P(V) = 1 - (${this.formatDecimal(pr)} + ${this.formatDecimal(pb)}) = 1 - ${this.formatDecimal(this.roundNum(pr + pb))} = ${this.formatDecimal(pv)}$$\n**Conclusion** : $P(V) = ${this.formatDecimal(pv)}$.`,
_v: { k: '3Org4.missing', pr, pb }
};
},
_h3a_Org4_number2(t) {
let p, q;
do { q = this.randChoice([3, 4, 5, 6, 8, 10]); p = this.randInt(1, q - 1); } while (this.gcd(p, q) !== 1);
const N = q * this.randInt(3, 12);
const r = N * p / q;
return {
title: 'Retrouver une composition à partir d\'une probabilité',
statement: `Un sac contient ${N} jetons, rouges ou noirs. On tire un jeton au hasard ; la probabilité qu'il soit rouge est $\\dfrac{${p}}{${q}}$.\n**Combien y a-t-il de jetons rouges dans le sac ?**`,
answer: `${r}`,
hint1: `La proportion de jetons rouges est égale à la probabilité : calcule $\\dfrac{${p}}{${q}}$ de ${N}.`,
hint2: "Rappel : en situation d'équiprobabilité, $P(R) = \\dfrac{\\text{nombre de jetons rouges}}{\\text{nombre total de jetons}}$, donc nombre de rouges $= P(R) \\times$ total.",
solution: `$$\\dfrac{${p}}{${q}} \\times ${N} = \\dfrac{${p * N}}{${q}} = ${r}$$\n**Conclusion** : il y a ${r} jetons rouges.`,
_v: { k: '3Org4.number', p, q, N }
};
},
_h3a_Org4_freq2(t) {
const kind = this.randChoice(['dé', 'pièce', 'roue']);
const n = kind === 'dé' ? 6 : kind === 'pièce' ? 2 : this.randChoice([4, 5, 8]);
const N = n * this.randInt(20, 150);
const lab = kind === 'dé' ? 'obtenir un 6 avec un dé équilibré' : kind === 'pièce' ? 'obtenir pile avec une pièce équilibrée' : `obtenir le secteur n° 1 d'une roue équilibrée à ${n} secteurs`;
return {
title: 'Probabilité et fréquence : prévoir un résultat',
statement: `On répète $${this.formatThousands(N)}$ fois l'expérience : « ${lab} ».\n**Combien de succès peut-on s'attendre à obtenir environ ?**`,
answer: `${N / n}`,
hint1: 'Sur un grand nombre de répétitions, la fréquence d\'un résultat est proche de sa probabilité : calcule d\'abord cette probabilité.',
hint2: "Rappel : quand on répète une expérience un grand nombre de fois, la fréquence observée se rapproche de la probabilité ; nombre de succès attendu $\\approx$ probabilité $\\times$ nombre de répétitions.",
solution: `La probabilité de succès est $\\dfrac{1}{${n}}$.\n$$\\dfrac{1}{${n}} \\times ${N} = ${N / n}$$\n**Conclusion** : on peut s'attendre à environ ${N / n} succès (le résultat réel fluctue autour de cette valeur).`,
_v: { k: '3Org4.freq', n, N }
};
},
_h3a_Org4_simul2(t) {
const de = this.randChoice([true, true, false]);
const N = this.randChoice([200, 400, 500, 1000, 2000, 5000]);
const nIss = de ? 6 : 2;
const k = de ? this.randInt(1, 6) : 1;
const pr = 1 / nIss;
const spread = Math.max(1, Math.round(2 * Math.sqrt(N * pr * (1 - pr))));
const m = Math.round(N / nIss) + this.randInt(-spread, spread);
const f = +(m / N).toFixed(4);
const formule = de ? '=ALEA.ENTRE.BORNES(1;6)' : '=ALEA.ENTRE.BORNES(0;1)';
const exp = de ? "d'un dé équilibré" : "d'une pièce équilibrée (le nombre 1 représente Pile, le nombre 0 représente Face)";
return {
title: 'Simulation au tableur : calculer une fréquence',
statement: `Pour simuler le lancer ${exp}, on recopie dans $${this.formatThousands(N)}$ cellules d'un tableur la formule \`${formule}\`.\nLe nombre ${k} apparaît dans $${this.formatThousands(m)}$ cellules.\n**Quelle est la fréquence d'apparition du nombre ${k} dans cette simulation ?** (écriture décimale)`,
answer: String(f),
placeholder: 'Ex : 0,25',
hint1: 'La fréquence d\'un résultat est le quotient de son nombre d\'apparitions par le nombre total de lancers simulés.',
hint2: `Il faut calculer $\\dfrac{${this.formatThousands(m)}}{${this.formatThousands(N)}}$, à la main ou à la calculatrice.`,
solution: `$$f = \\dfrac{${this.formatThousands(m)}}{${this.formatThousands(N)}} = ${this.formatDecimal(f)}$$\nCette fréquence est proche de la probabilité $${de ? '\\dfrac{1}{6} \\approx 0{,}167' : '\\dfrac{1}{2} = 0{,}5'}$. Une autre simulation donnerait une fréquence un peu différente : ce n'est qu'une estimation de la probabilité.`,
_v: { k: '3Org4.simul2', de, N, face: k, m }
};
},
_h3a_Org4_simul3(t) {
const faces = this.randChoice([6, 8, 10, 12]);
const cond = this.randChoice(['gt', 'lt', 'eq']);
const k = cond === 'gt' ? this.randInt(1, faces - 2) : cond === 'lt' ? this.randInt(2, faces - 1) : this.randInt(1, faces);
const nFav = cond === 'gt' ? faces - k : cond === 'lt' ? k - 1 : 1;
const N = this.randChoice([500, 1000, 2000]);
const sym = cond === 'gt' ? '>' : cond === 'lt' ? '<' : '=';
const script = this.renderScratch([
'quand drapeau cliqué',
'mettre [compteur] à 0',
`répéter ${N} fois`,
`    mettre [dé] à (nombre aléatoire entre 1 et ${faces})`,
`    si (dé ${sym} ${k}) alors`,
'        ajouter 1 à [compteur]',
'dire (compteur)'
]);
const lab = cond === 'gt' ? `strictement supérieur à ${k}` : cond === 'lt' ? `strictement inférieur à ${k}` : `égal à ${k}`;
const favList = []; for (let x = 1; x <= faces; x++) if (cond === 'gt' ? x > k : cond === 'lt' ? x < k : x === k) favList.push(x);
const intro = `Le script suivant simule des lancers d'un dé équilibré à ${faces} faces numérotées de 1 à ${faces}.\n${script}\n`;
if (this.randChoice(['proba', 'freq']) === 'proba') {
return {
title: 'Simulation avec Scratch : probabilité de l\'événement compté',
statement: `${intro}**Quelle est la probabilité, pour un lancer, de l'événement que le compteur permet de dénombrer ?** (fraction irréductible)`,
answer: this.fracAnswer(nFav, faces),
placeholder: 'Ex : 1/4',
hint1: 'Repère la condition du bloc « si » : elle indique quels résultats du dé font augmenter le compteur.',
hint2: `Les résultats possibles sont les entiers de 1 à ${faces}. Compte ceux pour lesquels la condition « dé ${sym} ${k} » est vraie, puis écris la probabilité sous forme de fraction.`,
solution: `Le compteur augmente lorsque le résultat est ${lab}, c'est-à-dire pour : ${favList.join(' ; ')}, soit ${nFav} issue${nFav > 1 ? 's' : ''} sur ${faces}, équiprobables.\n$$P = \\dfrac{${nFav}}{${faces}}${this.gcd(nFav, faces) > 1 ? ` = ${this._h3a_fr(nFav, faces)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(nFav, faces)}$.`,
_v: { k: '3Org4.simul3p', faces, cond, seuil: k, N }
};
}
const pf = nFav / faces;
const spread = Math.max(1, Math.round(2 * Math.sqrt(N * pf * (1 - pf))));
const c = Math.max(1, Math.round(N * pf) + this.randInt(-spread, spread));
const f = +(c / N).toFixed(4);
return {
title: 'Simulation avec Scratch : fréquence observée',
statement: `${intro}Lors d'une exécution, le lutin dit $${this.formatThousands(c)}$.\n**Quelle est la fréquence de l'événement « obtenir un résultat ${lab} » dans cette simulation ?** (écriture décimale)`,
answer: String(f),
placeholder: 'Ex : 0,25',
hint1: 'Le compteur donne le nombre de fois où l\'événement s\'est réalisé ; la boucle indique le nombre total de lancers simulés.',
hint2: `Il y a eu $${this.formatThousands(N)}$ lancers. Divise le nombre affiché par le lutin par ce total.`,
solution: `$$f = \\dfrac{${this.formatThousands(c)}}{${this.formatThousands(N)}} = ${this.formatDecimal(f)}$$\nLa probabilité de cet événement vaut $${this._h3a_fr(nFav, faces)}$ : la fréquence en donne une estimation, qui change d'une exécution à l'autre.`,
_v: { k: '3Org4.simul3f', faces, cond, seuil: k, N, c }
};
},
_h3a_Org4_tree3(t) {
const pA = this.randInt(2, 8) / 10, pB_A = this.randInt(1, 9) / 10, pB_nA = this.randInt(1, 9) / 10;
const f = x => this.formatDecimal(x, { text: true });
const tree = this._h3a_treeSvg([['A', f(pA)], ['Ā', f(this.roundNum(1 - pA))]], [[['B', f(pB_A)], ['B̄', f(this.roundNum(1 - pB_A))]], [['B', f(pB_nA)], ['B̄', f(this.roundNum(1 - pB_nA))]]]);
const ask = this.randChoice(['AB', 'B']);
const pAB = this.roundNum(pA * pB_A), pnAB = this.roundNum((1 - pA) * pB_nA), pBt = this.roundNum(pAB + pnAB);
const ctx = '**Pour aller plus loin — Complément (utile en seconde).**\nUn magasin réalise une enquête. Un client est choisi au hasard. On note $A$ : « le client a la carte de fidélité » et $B$ : « le client achète un produit en promotion ». L\'arbre suivant (probabilités décimales) modélise la situation :';
return {
title: ask === 'AB' ? 'Complément (utile en seconde) : arbre, probabilité d\'un chemin' : 'Complément (utile en seconde) : arbre, somme de deux chemins',
statement: `${ctx}${tree}**${ask === 'AB' ? 'Quelle est la probabilité que le client ait la carte de fidélité ET achète un produit en promotion ?' : 'Quelle est la probabilité que le client achète un produit en promotion ?'}** (nombre décimal)`,
answer: `${ask === 'AB' ? pAB : pBt}`,
hint1: ask === 'AB' ? 'Suis sur l\'arbre le chemin qui passe par $A$ puis par $B$ et multiplie les probabilités rencontrées.' : 'Deux chemins de l\'arbre mènent à $B$ : calcule la probabilité de chacun, puis additionne-les.',
hint2: "Rappel : la probabilité d'un chemin est le produit des probabilités portées par ses branches ; la probabilité d'un événement est la somme des probabilités des chemins qui y mènent.",
solution: ask === 'AB'
? `$$P(A \\text{ et } B) = ${this.formatDecimal(pA)} \\times ${this.formatDecimal(pB_A)} = ${this.formatDecimal(pAB)}$$\n**Conclusion** : la probabilité est $${this.formatDecimal(pAB)}$.`
: `Chemin $A$ puis $B$ : $${this.formatDecimal(pA)} \\times ${this.formatDecimal(pB_A)} = ${this.formatDecimal(pAB)}$.\nChemin $\\overline{A}$ puis $B$ : $${this.formatDecimal(this.roundNum(1 - pA))} \\times ${this.formatDecimal(pB_nA)} = ${this.formatDecimal(pnAB)}$.\n$$P(B) = ${this.formatDecimal(pAB)} + ${this.formatDecimal(pnAB)} = ${this.formatDecimal(pBt)}$$\n**Conclusion** : $P(B) = ${this.formatDecimal(pBt)}$.`,
_v: { k: '3Org4.tree', pA, pB_A, pB_nA, ask }
};
},
_h3a_Org4_table3(t) {
const pick = (lo, hi, n) => { const s = new Set(); while (s.size < n) s.add(this.randInt(lo, hi)); return [...s].sort((x, y) => x - y); };
const lst = L => `${L.slice(0, -1).join(', ')} et ${L[L.length - 1]}`;
let A, B, op, ev, s, cells, ok, fav, tot;
for (;;) {
A = pick(1, 6, this.randInt(2, 3));
B = pick(1, 8, this.randInt(3, 4));
op = this.randChoice(['somme', 'somme', 'produit']);
cells = A.map(a => B.map(b => (op === 'somme' ? a + b : a * b)));
ev = this.randChoice(['eq', 'ge', 'even']);
s = ev === 'even' ? 0 : this.randChoice(cells.flat());
ok = x => (ev === 'eq' ? x === s : ev === 'ge' ? x >= s : x % 2 === 0);
fav = cells.flat().filter(ok).length;
tot = A.length * B.length;
if (fav > 0 && fav < tot) break;
}
const ctx = this.randChoice([
`On tire au hasard une carte dans chacun des deux paquets suivants.\n• Paquet A : ${A.length} cartes numérotées ${lst(A)}.\n• Paquet B : ${B.length} cartes numérotées ${lst(B)}.`,
`Deux roues équilibrées, A et B, sont partagées en secteurs de même taille.\n• Roue A : ${A.length} secteurs numérotés ${lst(A)}.\n• Roue B : ${B.length} secteurs numérotés ${lst(B)}.\nOn fait tourner les deux roues et on note le nombre obtenu sur chacune.`,
`Deux sacs contiennent des jetons numérotés, indiscernables au toucher. On tire au hasard un jeton dans chaque sac.\n• Sac A : ${A.length} jetons numérotés ${lst(A)}.\n• Sac B : ${B.length} jetons numérotés ${lst(B)}.`
]);
const given = Math.random() < 0.5;
const array = `$$\\begin{array}{|c|${B.map(() => 'c').join('|')}|}\\hline \\text{A} \\backslash \\text{B} & ${B.join(' & ')} \\\\ \\hline ${A.map((a, i) => `${a} & ${cells[i].join(' & ')}`).join(' \\\\ \\hline ')} \\\\ \\hline \\end{array}$$`;
const fem = op === 'somme';
const nom = fem ? 'la somme' : 'le produit';
const pty = ev === 'eq' ? `${fem ? 'égale' : 'égal'} à ${s}` : ev === 'ge' ? `${fem ? 'supérieure ou égale' : 'supérieur ou égal'} à ${s}` : (fem ? 'paire' : 'pair');
const L = [];
A.forEach((a, i) => B.forEach((b, j) => { if (ok(cells[i][j])) L.push(`(${a} ; ${b})`); }));
return {
title: `Tableau à double entrée : ${fem ? 'somme' : 'produit'} de deux nombres`,
statement: `${ctx}\nOn calcule ${nom} des deux nombres obtenus.${given ? `\nLe tableau à double entrée ci-dessous donne ${nom} pour chaque issue :\n${array}` : ''}\n**Quelle est la probabilité que ${nom} soit ${pty} ?** (fraction irréductible)`,
answer: this.fracAnswer(fav, tot),
placeholder: 'Ex : 1/4',
hint1: given ? 'Chaque case du tableau est une issue, et toutes les cases sont équiprobables. Compte les cases qui conviennent, puis le nombre total de cases.' : `Dresse un tableau à double entrée : une ligne par nombre de A, une colonne par nombre de B, et écris ${nom} dans chaque case. Chaque case est une issue équiprobable.`,
hint2: `Le tableau compte $${A.length} \\times ${B.length} = ${tot}$ cases équiprobables : repère celles où ${nom} est ${pty}, puis forme le quotient.`,
solution: `${given ? '' : `Tableau à double entrée :\n${array}\n`}Il y a $${A.length} \\times ${B.length} = ${tot}$ issues équiprobables.\nIssues favorables (A ; B) : ${L.join(', ')}, soit ${fav} issue${fav > 1 ? 's' : ''} sur ${tot}.\n$$P = \\dfrac{${fav}}{${tot}}${this.gcd(fav, tot) > 1 ? ` = ${this._h3a_fr(fav, tot)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(fav, tot)}$.`,
_v: { k: '3Org4.table', A, B, op, ev, s }
};
},
_h3a_Org4_dice3(t) {
const ev = this.randChoice(['eq', 'eq', 'double']), n = this.randChoice(ev === 'eq' ? [4, 6, 6, 8] : [4, 6, 8, 10, 12, 20]);
const s = this.randInt(3, 2 * n - 1), sorte = this.randChoice(['un', 'pair', 'aucun']), D = n * n;
let fav = 0; const L = [];
for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) {
if (ev === 'eq' ? i + j === s : sorte === 'aucun' ? i !== j : i === j && (sorte === 'un' || i % 2 === 0)) { fav++; L.push(`(${i} ; ${j})`); }
}
const favorables = ev === 'eq' ? `Issues favorables (rouge ; bleu) : ${L.join(', ')}, soit ${fav} issues.`
: sorte === 'un' ? `Les doubles sont sur la diagonale du tableau, un par ligne : ${fav} cases.`
: sorte === 'pair' ? `Les doubles de nombres pairs sont ${fav > 4 ? `${L.slice(0, 2).join(', ')}, …, ${L[fav - 1]}` : L.join(', ')} : ${fav} cases.`
: `Les doubles sont sur la diagonale du tableau, un par ligne : $${n}$ cases. Toutes les autres conviennent : $${D} - ${n} = ${fav}$ cases.`;
return {
title: ev === 'eq' ? 'Deux dés : probabilité d\'une somme' : 'Deux dés : obtenir un double',
statement: `On lance deux dés équilibrés à ${n} faces numérotées de 1 à ${n}, un rouge et un bleu.\n**Quelle est la probabilité ${ev === 'eq' ? `que la somme des deux nombres obtenus soit égale à ${s}` : sorte === 'un' ? 'd\'obtenir un double (deux nombres identiques)' : sorte === 'pair' ? 'd\'obtenir un double de nombres pairs' : 'de ne pas obtenir de double (deux nombres différents)'} ?** (fraction irréductible)`,
answer: this.fracAnswer(fav, D),
placeholder: 'Ex : 1/9',
hint1: 'Imagine un tableau à double entrée : une ligne par face du dé rouge, une colonne par face du dé bleu. Ses cases sont toutes équiprobables. Où sont celles qui conviennent ?',
hint2: `Le tableau compte $${n} \\times ${n}$ cases. ${ev === 'eq' ? `Prends les faces du dé rouge une par une : quel nombre du dé bleu complète la somme à ${s} ?` : 'Prends les lignes une par une : combien de doubles y a-t-il dans chacune ?'}`,
solution: `Le tableau à double entrée compte $${n} \\times ${n} = ${D}$ cases équiprobables.\n${favorables}\n$$P = \\dfrac{${fav}}{${D}}${this.gcd(fav, D) > 1 ? ` = ${this._h3a_fr(fav, D)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(fav, D)}$.`,
_v: { k: '3Org4.dice', s, ev, n, sorte }
};
},
_h3a_Org4_indep3(t) {
const ev = this.randChoice([['un nombre pair', [2, 4, 6]], ['un 6', [6]], ['un nombre supérieur ou égal à 5', [5, 6]], ['un multiple de 3', [3, 6]], ['un nombre inférieur ou égal à 4', [1, 2, 3, 4]], ['un nombre premier', [2, 3, 5]], ['un diviseur de 6', [1, 2, 3, 6]], ['un nombre strictement inférieur à 6', [1, 2, 3, 4, 5]], ['un nombre différent de 3', [1, 2, 4, 5, 6]]]);
const coin = this.randChoice(['pile', 'face']);
const N = ev[1].length, D = 12;
return {
title: 'Une pièce et un dé : tableau à double entrée',
statement: `On lance une pièce équilibrée puis un dé équilibré à 6 faces.\n**Quelle est la probabilité d'obtenir « ${coin} » ET ${ev[0]} ?** (fraction irréductible)`,
answer: this.fracAnswer(N, D),
placeholder: 'Ex : 1/12',
hint1: 'Dresse un tableau à double entrée : une ligne par côté de la pièce, une colonne par face du dé. Chaque case est une issue équiprobable.',
hint2: `Le tableau compte $2 \\times 6$ cases équiprobables. Repère la ligne « ${coin} », puis les colonnes du dé qui conviennent.`,
solution: `Le tableau à double entrée (pièce en ligne, dé en colonne) compte $2 \\times 6 = ${D}$ cases équiprobables.\nDans la ligne « ${coin} », les faces du dé qui conviennent sont : ${ev[1].join(' ; ')}, soit ${N} case${N > 1 ? 's' : ''}.\n$$P = \\dfrac{${N}}{${D}}${this.gcd(N, D) > 1 ? ` = ${this._h3a_fr(N, D)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(N, D)}$.`,
_v: { k: '3Org4.indep', fav: N }
};
},
_h3a_Org4_atleast4(t) {
if (Math.random() < 0.6) {
const pion = this.randInt(3, 6), gagne = this.randInt(1, pion - 2), pl = gagne > 1 ? 's' : '';
const [phrase, D1, E1, voulu, aucun, essai] = this.randChoice([
() => { const [v, a] = this.randChoice([['pile', 'face'], ['face', 'pile']]); return [(n) => `On lance ${n} fois de suite une pièce équilibrée.`, 2, 1, `d'obtenir au moins une fois « ${v} »`, `obtenir ${a} à chaque lancer`, 'lancer']; },
() => { const [v, a, e] = this.randChoice([['un 6', 'un nombre différent de 6', 5], ['un 1', 'un nombre différent de 1', 5], ['un multiple de 3', 'un nombre qui n\'est pas un multiple de 3', 4], ['un nombre pair', 'un nombre impair', 3], ['un nombre inférieur ou égal à 4', 'un 5 ou un 6', 2]]); return [(n) => `On lance ${n} fois de suite un dé équilibré à 6 faces.`, 6, e, `d'obtenir au moins une fois ${v}`, `obtenir ${a} à chaque lancer`, 'lancer']; },
() => [(n) => `Une roue est partagée en ${pion} secteurs de même taille, dont ${gagne} gagnant${pl}. On la fait tourner ${n} fois de suite.`, pion, pion - gagne, 'de gagner au moins une fois', 'perdre à chaque tour', 'tour'],
() => [(n) => `Un sac contient ${pion} jetons, dont ${gagne} doré${pl}. On tire un jeton, puis on le remet dans le sac. On fait cela ${n} fois.`, pion, pion - gagne, 'de tirer au moins une fois un jeton doré', 'ne jamais tirer de jeton doré', 'tirage']
])();
const n = D1 === 2 ? this.randInt(2, 6) : D1 > 4 ? 2 : this.randInt(2, 3), A = E1 ** n, D = D1 ** n, N = D - A, G1 = D1 - E1, fois = (x) => Array(n).fill(x).join(' \\times ');
return {
title: 'Défi : « au moins une fois »',
statement: `${phrase(n)}\n**Quelle est la probabilité ${voulu} ?** (fraction irréductible)`,
answer: this.fracAnswer(N, D),
placeholder: 'Ex : 3/4',
hint1: 'Plutôt que de lister tous les cas favorables, pense à l\'événement contraire de « au moins une fois ».',
hint2: `Il y a $${fois(D1)}$ suites de ${n} résultats équiprobables. Combien d'entre elles ne conviennent pas ?`,
solution: `Chaque ${essai} a ${D1} issues équiprobables : il y a $${fois(D1)} = ${D}$ suites de résultats équiprobables.\nLe contraire de l'événement est « ${aucun.replace(/,$/, '')} » : $${fois(E1)} = ${A}$ suite${A > 1 ? 's conviennent' : ' convient'}.\n$$P = 1 - \\dfrac{${A}}{${D}} = \\dfrac{${N}}{${D}}${this.gcd(N, D) > 1 ? ` = ${this._h3a_fr(N, D)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(N, D)}$.`,
fautes: this._h3b_fautes(this.fracAnswer(N, D), [[this.fracAnswer(A, D), `C'est la probabilité de l'événement contraire : « ${aucun.replace(/,$/, '')} ».`], [this.fracAnswer(G1, D1), `C'est la probabilité pour un seul ${essai}. Avec plusieurs, a-t-on plus ou moins de chances de réussir au moins une fois ?`], [this.fracAnswer(G1 ** n, D), `C'est la probabilité de réussir à **chaque** ${essai}. « Au moins une fois », c'est une fois ou plus.`], [this.fracAnswer(n * G1 * E1 ** (n - 1), D), 'C\'est la probabilité de réussir **une seule** fois. « Au moins une fois », c\'est une fois ou plus.'], [this.fracAnswer(n * G1, D1), `As-tu additionné les probabilités de chaque ${essai} ? Les suites où l'on réussit plusieurs fois sont alors comptées plusieurs fois.`]]),
_v: { k: '3Org4.atleast', p: [E1, D1], n }
};
}
const r = this.randInt(1, 5), v = this.randInt(2, 7);
const T = r + v;
const N = T * T - v * v, D = T * T;
return {
title: 'Défi : obtenir au moins une rouge',
statement: `Un sac contient ${r} boule${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''} et ${v} boules vertes. On tire une boule, on note sa couleur, on la **remet** dans le sac, puis on tire une seconde boule.\n**Quelle est la probabilité d'obtenir au moins une boule rouge ?** (fraction irréductible)`,
answer: this.fracAnswer(N, D),
placeholder: 'Ex : 16/25',
hint1: 'L\'événement contraire de « au moins une rouge » est « deux vertes » : compte ses cases dans le tableau à double entrée des boules numérotées, puis conclus.',
hint2: `Avec remise, le tableau compte $${T} \\times ${T}$ cases équiprobables : les boules vertes occupent ${v} lignes et ${v} colonnes.`,
solution: `Avec remise, le tableau à double entrée des ${T} boules numérotées compte $${T} \\times ${T} = ${D}$ cases équiprobables. Deux vertes : $${v} \\times ${v} = ${v * v}$ cases, donc $P(\\text{deux vertes}) = \\dfrac{${v * v}}{${D}}$.\n$$P(\\text{au moins une rouge}) = 1 - \\dfrac{${v * v}}{${D}} = \\dfrac{${N}}{${D}}${this.gcd(N, D) > 1 ? ` = ${this._h3a_fr(N, D)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(N, D)}$.`,
_v: { k: '3Org4.atleast', p: [v, T], n: 2 }
};
},
_h3a_Org4_add4(t) {
const target = this.randChoice([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5]]);
const [p, q] = target;
let r, v, x;
for (;;) {
v = this.randInt(4, 20); r = this.randInt(1, 12);
const num = p * (r + v) - q * r;
if (num > 0 && num % (q - p) === 0) { x = num / (q - p); break; }
}
return {
title: 'Défi : modifier une urne pour atteindre une probabilité',
statement: `Une urne contient ${r} boule${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''} et ${v} boules noires. On souhaite ajouter des boules rouges pour que la probabilité de tirer une boule rouge devienne $\\dfrac{${p}}{${q}}$.\n**Combien de boules rouges faut-il ajouter ?**`,
answer: `${x}`,
hint1: `Appelle $x$ le nombre de boules rouges ajoutées, exprime la nouvelle probabilité de tirer une rouge en fonction de $x$, puis résous l'équation obtenue.`,
hint2: "Rappel : $P(R) = \\dfrac{\\text{nombre de rouges}}{\\text{nombre total de boules}}$ ; si $\\dfrac{A}{B} = \\dfrac{p}{q}$, alors $qA = pB$ (produits en croix).",
solution: `Après ajout : $P(R) = \\dfrac{${r} + x}{${r + v} + x}$.\n$$\\dfrac{${r} + x}{${r + v} + x} = \\dfrac{${p}}{${q}} \\iff ${q}(${r} + x) = ${p}(${r + v} + x) \\iff ${q * r} + ${q}x = ${p * (r + v)} + ${this.formatCoef(p)}x$$\n${q - p === 1 ? `Donc $x = ${p * (r + v)} - ${q * r} = ${x}$.` : `Donc $${q - p}x = ${p * (r + v) - q * r}$ et $x = ${x}$.`}\n**Vérification** : $\\dfrac{${r + x}}{${r + v + x}} = ${this._h3a_fr(r + x, r + v + x)}$.\n**Conclusion** : il faut ajouter ${x} boule${x > 1 ? 's' : ''} rouge${x > 1 ? 's' : ''}.`,
_v: { k: '3Org4.add', r, v, p, q }
};
},
_h3a_Org4_game4(t) {
const OPS = { sum: ['la somme', 'e', 'des sommes', (i, j) => i + j], prod: ['le produit', '', 'des produits', (i, j) => i * j], diff: ['l\'écart', '', 'des écarts', (i, j) => Math.abs(i - j)] };
const [op, cmp, kk] = this.randChoice([
() => ['sum', 'ge', this.randInt(5, 11)], () => ['sum', 'le', this.randInt(3, 9)], () => ['prod', 'ge', this.randChoice([6, 8, 10, 12, 15, 18, 20])], () => ['prod', 'le', this.randChoice([4, 5, 6, 8, 9, 10, 12, 15])],
() => ['diff', 'ge', this.randInt(1, 4)], () => ['diff', 'le', this.randInt(1, 4)], () => ['sum', 'mul', this.randChoice([4, 5])], () => ['prod', 'mul', this.randChoice([2, 3, 4, 5, 6])], () => ['diff', 'eq', this.randInt(1, 4)]
])();
const [le, e, des, f] = OPS[op], test = { ge: (x) => x >= kk, le: (x) => x <= kk, mul: (x) => x % kk === 0, eq: (x) => x === kk }[cmp];
const dit = { ge: `supérieur${e} ou égal${e} à ${kk}`, le: `inférieur${e} ou égal${e} à ${kk}`, mul: `un multiple de ${kk}`, eq: `égal${e} à ${kk}` }[cmp];
let fav = 0, bord = 0, demi = 0; const L = [];
for (let i = 1; i <= 6; i++) { let l = 0; for (let j = 1; j <= 6; j++) { const x = f(i, j); if (test(x)) { fav++; l++; if (i <= j) demi++; } if (x === kk) bord++; } L.push(l); }
const X = (n, d) => this.fracAnswer(n, d), RECOMPTE = 'Une erreur s\'est peut-être glissée dans le comptage. Remplis tout le tableau, puis recompte les cases gagnantes ligne par ligne.';
return {
title: 'Défi : probabilité de gagner à un jeu de dés',
statement: `Un jeu consiste à lancer deux dés équilibrés à 6 faces. On gagne si ${le} des deux nombres obtenus est ${dit}.${op === 'diff' ? ' *(L\'écart est la différence entre le plus grand et le plus petit ; il vaut 0 si les deux nombres sont égaux.)*' : ''}\n**Quelle est la probabilité de gagner ?** (fraction irréductible)`,
answer: X(fav, 36),
placeholder: 'Ex : 5/12',
hint1: `Dresse le tableau à double entrée ${des} des deux dés, puis compte les cases gagnantes.`,
hint2: "Rappel : avec deux dés, il y a $6 \\times 6$ issues équiprobables ; $P = \\dfrac{\\text{issues favorables}}{\\text{issues possibles}}$.",
solution: `On dresse le tableau ${des} : 6 lignes et 6 colonnes, soit 36 cases équiprobables. On compte les cases gagnantes ligne par ligne, quand le premier dé donne 1, 2, 3, 4, 5, puis 6 : $${L.join(' + ')} = ${fav}$.\n$$P(\\text{gagner}) = \\dfrac{${fav}}{36}${this.gcd(fav, 36) > 1 ? ` = ${this._h3a_fr(fav, 36)}` : ''}$$\n**Conclusion** : $P = ${this._h3a_fr(fav, 36)}$${fav * 2 === 36 ? ' : on a une chance sur deux de gagner.' : fav * 2 > 36 ? ' : on a plus de chances de gagner que de perdre.' : ' : on a moins de chances de gagner que de perdre.'}`,
fautes: this._h3b_fautes(X(fav, 36), [
...(cmp === 'ge' || cmp === 'le' ? [[X(fav - bord, 36), `« Ou égal » : on gagne aussi avec exactement $${kk}$. Recompte les cases favorables.`]] : []),
[X(36 - fav, 36), 'C\'est la probabilité de perdre. Relis la condition pour gagner.'], [X(demi, 36), 'Tu as peut-être compté une seule fois « $1$ et $2$ » et « $2$ et $1$ ». Chaque dé a sa place : ce sont deux cases différentes.'], [X(demi, 21), 'Tu as peut-être compté une seule fois « $1$ et $2$ » et « $2$ et $1$ ». Chaque dé a sa place : ce sont deux cases différentes.'],
[X(fav, 12), 'Tu as peut-être ajouté le nombre de lignes et le nombre de colonnes. Pour compter toutes les cases du tableau, il faut les multiplier.'], [X(fav + 1, 36), RECOMPTE], [X(fav - 1, 36), RECOMPTE]]),
_v: { k: '3Org4.game', op, cmp, kk }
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
},
_h3a_origOrg4(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['die_faces', 'die_condition', 'urn_simple']);
if (subType === 'die_faces') {
const mode = this.randChoice(['leq', 'geq', 'gt']);
if (mode === 'leq') {
const target = this.randInt(1, 5);
const count = target;
const [sN, sD] = this.simplifyFraction(count, 6);
return {
chapterId: 'Org4',
tier: 1,
title: "Probabilité d'un événement simple (Dé à 6 faces)",
statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un nombre inférieur ou égal à $${target}$ ?**\n*(Donner le résultat sous forme de fraction irréductible)*`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 1/2",
hint1: `Le nombre d'issues favorables est $${count}$ (les nombres de 1 à $${target}$). Total d'issues : 6. Forme la fraction $${count}/6$ et simplifie.`,
solution: `${count > 1 ? `Les faces de $1$ à $${target}$ conviennent : $${count}$ issues favorables` : 'Une seule face convient, le $1$ : une issue favorable'} sur $6$ au total.\n$$P = \\frac{${count}}{6} = ${this.formatFraction(count, 6)}$$`
};
} else if (mode === 'geq') {
const target = this.randInt(2, 6);
const count = 7 - target;
const [sN, sD] = this.simplifyFraction(count, 6);
return {
chapterId: 'Org4',
tier: 1,
title: "Probabilité d'un événement simple (Dé à 6 faces)",
statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un nombre supérieur ou égal à $${target}$ ?**\n*(Donner le résultat sous forme de fraction irréductible)*`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 1/2",
hint1: `Les issues favorables sont les nombres de $${target}$ à 6, soit $${count}$ issue(s). Total : 6.`,
solution: `${count > 1 ? `Les faces de $${target}$ à $6$ conviennent, y compris le $${target}$ : $${count}$ issues favorables` : 'Une seule face convient, le $6$ : une issue favorable'} sur $6$ au total.\n$$P = \\frac{${count}}{6} = ${this.formatFraction(count, 6)}$$`
};
} else {
const target = this.randInt(1, 5);
const count = 6 - target;
const [sN, sD] = this.simplifyFraction(count, 6);
return {
chapterId: 'Org4',
tier: 1,
title: "Probabilité d'un événement simple (Dé à 6 faces)",
statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un nombre strictement supérieur à $${target}$ ?**\n*(Fraction irréductible)*`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 1/3",
hint1: `Les issues strictement supérieures à $${target}$ sont au nombre de $${count}$ sur 6.`,
solution: `${count > 1 ? `Les faces de $${target + 1}$ à $6$ conviennent, mais pas le $${target}$ : $${count}$ issues favorables` : 'Une seule face convient, le $6$ : une issue favorable'} sur $6$ au total.\n$$P = \\frac{${count}}{6} = ${this.formatFraction(count, 6)}$$`
};
}
} else if (subType === 'die_condition') {
const D6 = [1, 2, 3, 4, 5, 6], EV = [['un nombre pair', (x) => x % 2 === 0], ['un nombre impair', (x) => x % 2 === 1], ['un nombre premier', (x) => [2, 3, 5].includes(x)]];
for (const k of [3, 4, 5]) EV.push([`un multiple de ${k}`, (x) => x % k === 0], [`un nombre qui n'est pas un multiple de ${k}`, (x) => x % k !== 0]);
for (const k of [2, 3, 4, 5, 6]) EV.push([`un diviseur de ${k}`, (x) => k % x === 0], [`un nombre qui n'est pas un diviseur de ${k}`, (x) => k % x !== 0]);
for (const k of D6) EV.push([`un nombre différent de ${k}`, (x) => x !== k], [`un ${k}`, (x) => x === k], [`un nombre supérieur ou égal à ${k}`, (x) => x >= k], [`un nombre inférieur ou égal à ${k}`, (x) => x <= k], [`un nombre strictement supérieur à ${k}`, (x) => x > k], [`un nombre strictement inférieur à ${k}`, (x) => x < k]);
const voulu = this.randInt(1, 5), [condText, convient] = this.randChoice(EV.filter((ev) => D6.filter(ev[1]).length === voulu)), issuesList = D6.filter(convient).join(', ');
const count = issuesList.split(', ').length;
const [sN, sD] = this.simplifyFraction(count, 6);
return {
chapterId: 'Org4',
tier: 1,
title: "Probabilité d'un événement au dé à 6 faces",
statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir ${condText} ?**\n*(Fraction irréductible)*`,
type: 'exact',
answer: `${sN}/${sD}`,
placeholder: "Ex: 1/2",
hint1: 'Fais la liste des faces qui conviennent. Puis compare leur nombre au nombre total de faces.',
solution: count === 1
? `Une seule issue est favorable : $${issuesList}$. Le dé a $6$ faces, qui ont toutes la même chance :\n$$P = \\frac{1}{6}$$`
: `Les issues favorables sont $\\{${issuesList.replace(/, /g, '~;~')}\\}$${condText === 'un nombre premier' ? " (1 n'est pas premier)" : ''}, soit $${count}$ issues sur 6 au total :\n$$P = \\frac{${count}}{6} = ${this.formatFraction(count, 6)}$$`
};
} else {
const colors = [
{ name: 'rouges', single: 'rouge', count: this.randInt(3, 10) },
{ name: 'bleues', single: 'bleue', count: this.randInt(2, 9) },
{ name: 'vertes', single: 'verte', count: this.randInt(2, 8) }
];
if (Math.random() < 0.4) {
colors.push({ name: 'jaunes', single: 'jaune', count: this.randInt(2, 7) });
}
const total = colors.reduce((acc, c) => acc + c.count, 0);
const targetColor = this.randChoice(colors);
const [sN, sD] = this.simplifyFraction(targetColor.count, total);
const descList = colors.map(c => `$${c.count}$ boules ${c.name}`).join(', ');
return {
chapterId: 'Org4',
tier: 1,
title: "Probabilité d'un tirage dans une urne",
statement: `Une urne contient ${descList} (soit $${total}$ boules au total).\nOn tire une boule au hasard.\n**Quelle est la probabilité de tirer une boule ${targetColor.single} ?**\n*(Fraction irréductible)*`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 1/3",
hint1: `Nombre de boules ${targetColor.name} : $${targetColor.count}$. Total de boules : $${total}$. Forme le quotient $\\frac{${targetColor.count}}{${total}}$.`,
solution: `$$P(\\text{${targetColor.single}}) = \\frac{${targetColor.count}}{${total}} = ${this.formatFraction(targetColor.count, total)}$$`
};
}
} else if (t === 2) {
const nTotal = this.randChoice([10, 12, 15, 16, 20, 24, 25, 30, 40, 50, 60, 100]);
const nFav = this.randInt(2, nTotal - 2);
const nContraire = nTotal - nFav;
const [sN, sD] = this.simplifyFraction(nContraire, nTotal);
return {
chapterId: 'Org4',
tier: 2,
title: "Probabilité de l'événement contraire",
statement: `Une urne contient $${nTotal}$ boules indiscernables au toucher dont $${nFav}$ sont gagnantes.\nOn tire une boule au hasard.\n**Quelle est la probabilité de tirer une boule perdante (non gagnante) ?**\n*(Fraction irréductible)*`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 3/5",
hint1: `Utilise la formule de l'événement contraire : $P(\\bar{A}) = 1 - P(A) = 1 - \\frac{${nFav}}{${nTotal}}$.`,
solution: `Le nombre de boules perdantes est $${nTotal} - ${nFav} = ${nContraire}$.\n$$P(\\bar{A}) = 1 - \\frac{${nFav}}{${nTotal}} = \\frac{${nContraire}}{${nTotal}} = ${this.formatFraction(nContraire, nTotal)}$$`
};
} else if (t === 3) {
const r = this.randInt(2, 6);
const v = this.randInt(2, 6);
const tot = r + v;
const subType = this.randChoice(['two_red', 'two_green', 'one_each']);
if (subType === 'two_red') {
const pNum = r * r;
const pDen = tot * tot;
const [sN, sD] = this.simplifyFraction(pNum, pDen);
return {
chapterId: 'Org4',
tier: 3,
title: "Deux tirages avec remise : tableau à double entrée",
statement: `Un sac contient $${r}$ billes rouges et $${v}$ billes vertes (soit $${tot}$ billes au total).\nOn tire une première bille au hasard, on note sa couleur, puis on la **remet** dans le sac avant de tirer une seconde bille.\n\n**Quelle est la probabilité d'obtenir deux billes rouges consécutives ?**\n*(Fraction irréductible)*`,
type: 'exact',
answer: `${sN}/${sD}`,
placeholder: "Ex: 4/25",
hint1: `Avec remise, toutes les cases du tableau à double entrée des billes numérotées sont possibles. Compte les cases « deux rouges », puis divise par le nombre total de cases.`,
solution: `On numérote les $${tot}$ billes. Le tableau à double entrée des deux tirages (1er tirage en ligne, 2e tirage en colonne) compte $${tot} \\times ${tot} = ${pDen}$ cases équiprobables, car la bille est remise.\nDeux billes rouges : $${r} \\times ${r} = ${pNum}$ cases.\n$$P = \\frac{${pNum}}{${pDen}}${this.gcd(pNum, pDen) > 1 ? ` = ${this.formatFraction(pNum, pDen)}` : ''}$$\n**Conclusion** : $P = ${this.formatFraction(pNum, pDen)}$.`
};
} else if (subType === 'two_green') {
const pNum = v * v;
const pDen = tot * tot;
const [sN, sD] = this.simplifyFraction(pNum, pDen);
return {
chapterId: 'Org4',
tier: 3,
title: "Deux tirages avec remise : tableau à double entrée",
statement: `Un sac contient $${r}$ billes rouges et $${v}$ billes vertes (soit $${tot}$ billes au total).\nOn tire une première bille au hasard, on note sa couleur, puis on la **remet** dans le sac avant de tirer une seconde bille.\n\n**Quelle est la probabilité d'obtenir deux billes vertes consécutives ?**\n*(Fraction irréductible)*`,
type: 'exact',
answer: `${sN}/${sD}`,
placeholder: "Ex: 9/25",
hint1: `Avec remise, toutes les cases du tableau à double entrée des billes numérotées sont possibles. Compte les cases « deux vertes », puis divise par le nombre total de cases.`,
solution: `On numérote les $${tot}$ billes. Le tableau à double entrée des deux tirages (1er tirage en ligne, 2e tirage en colonne) compte $${tot} \\times ${tot} = ${pDen}$ cases équiprobables, car la bille est remise.\nDeux billes vertes : $${v} \\times ${v} = ${pNum}$ cases.\n$$P = \\frac{${pNum}}{${pDen}}${this.gcd(pNum, pDen) > 1 ? ` = ${this.formatFraction(pNum, pDen)}` : ''}$$\n**Conclusion** : $P = ${this.formatFraction(pNum, pDen)}$.`
};
} else {
const pNum = 2 * r * v;
const pDen = tot * tot;
const [sN, sD] = this.simplifyFraction(pNum, pDen);
return {
chapterId: 'Org4',
tier: 3,
title: "Deux tirages avec remise : deux couleurs différentes",
statement: `Un sac contient $${r}$ billes rouges et $${v}$ billes vertes (soit $${tot}$ billes au total).\nOn tire une bille, on note sa couleur, on la **remet** dans le sac, puis on tire une seconde bille.\n\n**Quelle est la probabilité d'obtenir deux billes de couleurs différentes (une rouge et une verte, peu importe l'ordre) ?**\n*(Fraction irréductible)*`,
type: 'exact',
answer: `${sN}/${sD}`,
placeholder: "Ex: 12/25",
hint1: `Avec remise, toutes les cases du tableau à double entrée des billes numérotées sont possibles. Compte les cases « rouge puis verte » et « verte puis rouge », puis divise par le nombre total de cases.`,
solution: `On numérote les $${tot}$ billes. Le tableau à double entrée des deux tirages (1er tirage en ligne, 2e tirage en colonne) compte $${tot} \\times ${tot} = ${pDen}$ cases équiprobables, car la bille est remise.\nRouge puis verte : $${r} \\times ${v} = ${r * v}$ cases ; verte puis rouge : $${v} \\times ${r} = ${r * v}$ cases.\n$$P = \\frac{${r * v} + ${r * v}}{${pDen}} = \\frac{${pNum}}{${pDen}}${this.gcd(pNum, pDen) > 1 ? ` = ${this.formatFraction(pNum, pDen)}` : ''}$$\n**Conclusion** : $P = ${this.formatFraction(pNum, pDen)}$.`
};
}
} else {
const r = this.randInt(2, 7);
const v = this.randInt(2, 7);
const tot = r + v;
const den = tot * (tot - 1);
const targetType = this.randChoice(['same_color', 'two_red', 'diff_color']);
if (targetType === 'same_color') {
const num = r * (r - 1) + v * (v - 1);
const [sN, sD] = this.simplifyFraction(num, den);
return {
chapterId: 'Org4',
tier: 4,
title: "Défi Seconde : Tirage SANS remise (Même couleur)",
statement: `Une urne opaque contient $${r}$ boules rouges et $${v}$ boules vertes (soit $${tot}$ boules au total).\nOn tire successivement et **SANS remise** deux boules au hasard dans l'urne.\n\n**Calculer la probabilité que les deux boules tirées soient de la même couleur (deux rouges OU deux vertes).**\n*(Fraction irréductible)*`,
type: 'exact',
answer: `${sN}/${sD}`,
placeholder: "Ex: 7/15",
hint1: `Imagine le tableau à double entrée des boules numérotées, diagonale barrée. Compte les cases « deux rouges » et « deux vertes », puis divise par le nombre de cases non barrées.`,
solution: `On numérote les $${tot}$ boules et on imagine le tableau à double entrée des deux tirages (1er tirage en ligne, 2e tirage en colonne). Une boule ne pouvant pas sortir deux fois, on barre la diagonale : il reste $${tot} \\times ${tot} - ${tot} = ${den}$ cases équiprobables.\nDeux rouges : $${r} \\times ${r - 1} = ${r * (r - 1)}$ cases.\nDeux vertes : $${v} \\times ${v - 1} = ${v * (v - 1)}$ cases.\n$$P = \\frac{${r * (r - 1)} + ${v * (v - 1)}}{${den}} = \\frac{${num}}{${den}}${this.gcd(num, den) > 1 ? ` = ${this.formatFraction(num, den)}` : ''}$$\n**Conclusion** : $P = ${this.formatFraction(num, den)}$.`
};
} else if (targetType === 'two_red') {
const num = r * (r - 1);
const [sN, sD] = this.simplifyFraction(num, den);
return {
chapterId: 'Org4',
tier: 4,
title: "Défi Seconde : Tirage SANS remise (Deux rouges)",
statement: `Une urne opaque contient $${r}$ boules rouges et $${v}$ boules vertes (soit $${tot}$ boules au total).\nOn tire successivement et **SANS remise** deux boules au hasard.\n\n**Calculer la probabilité de tirer deux boules rouges consécutives.**\n*(Fraction irréductible)*`,
type: 'exact',
answer: `${sN}/${sD}`,
placeholder: "Ex: 2/15",
hint1: `Imagine le tableau à double entrée des boules numérotées, diagonale barrée. Compte les cases « deux rouges », puis divise par le nombre de cases non barrées.`,
solution: `On numérote les $${tot}$ boules et on imagine le tableau à double entrée des deux tirages (1er tirage en ligne, 2e tirage en colonne). Une boule ne pouvant pas sortir deux fois, on barre la diagonale : il reste $${tot} \\times ${tot} - ${tot} = ${den}$ cases équiprobables.\nDeux rouges : $${r} \\times ${r - 1} = ${num}$ cases.\n$$P = \\frac{${num}}{${den}}${this.gcd(num, den) > 1 ? ` = ${this.formatFraction(num, den)}` : ''}$$\n**Conclusion** : $P = ${this.formatFraction(num, den)}$.`
};
} else {
const num = 2 * r * v;
const [sN, sD] = this.simplifyFraction(num, den);
return {
chapterId: 'Org4',
tier: 4,
title: "Défi Seconde : Tirage SANS remise (Couleurs différentes)",
statement: `Une urne opaque contient $${r}$ boules rouges et $${v}$ boules vertes (soit $${tot}$ boules au total).\nOn tire successivement et **SANS remise** deux boules au hasard.\n\n**Calculer la probabilité de tirer deux boules de couleurs différentes (une rouge et une verte).**\n*(Fraction irréductible)*`,
type: 'exact',
answer: `${sN}/${sD}`,
placeholder: "Ex: 8/15",
hint1: `Imagine le tableau à double entrée des boules numérotées, diagonale barrée. Compte les cases « rouge puis verte » et « verte puis rouge », puis divise par le nombre de cases non barrées.`,
solution: `On numérote les $${tot}$ boules et on imagine le tableau à double entrée des deux tirages (1er tirage en ligne, 2e tirage en colonne). Une boule ne pouvant pas sortir deux fois, on barre la diagonale : il reste $${tot} \\times ${tot} - ${tot} = ${den}$ cases équiprobables.\nRouge puis verte : $${r} \\times ${v} = ${r * v}$ cases ; verte puis rouge : $${v} \\times ${r} = ${r * v}$ cases.\n$$P = \\frac{${r * v} + ${r * v}}{${den}} = \\frac{${num}}{${den}}${this.gcd(num, den) > 1 ? ` = ${this.formatFraction(num, den)}` : ''}$$\n**Conclusion** : $P = ${this.formatFraction(num, den)}$.`
};
}
}
},
_h5_spec5D1({ st, m }) {
return [
[/Lecture d'un effectif maximal/, () => { const n = [...st.matchAll(/ : \$(\d+)\$/g)].map(x => `$${x[1]}$`); return n.length >= 2 ? `Compare un à un les effectifs de la liste : ${n.join(', ')}, et retiens le plus grand.` : null; }],
[/Retrouver un effectif manquant/, () => { const n = [...st.matchAll(/\$(\d+)\$/g)].map(x => x[1]); return n.length >= 3 ? `Additionne d'abord les effectifs connus : $${n.slice(1).join(' + ')}$, puis compare à l'effectif total.` : null; }],
[/Fréquence sous forme de fraction/, () => { const n = [...st.matchAll(/\$(\d+)\$/g)].map(x => +x[1]); return n.length >= 2 ? `Repère les deux nombres utiles : l'effectif du groupe, $${Math.min(n[0], n[1])}$, et l'effectif total, $${Math.max(n[0], n[1])}$. Lequel va au numérateur ?` : null; }],
[/Lire un diagramme en barres/, () => { const c = m(/catégorie « ([^»]+?) »/)[1]; return c ? `Ici, repère la barre « ${c} » et suis son sommet horizontalement jusqu'à l'axe des effectifs ; regarde d'abord de combien on avance à chaque graduation.` : null; }],
[/Repérer un maximum sur un graphique/, () => /\*\*(En quelle|Quel jour|Quel mois|À quel|Quelle heure)/.test(st) ? "Ici, repère le point le plus haut, puis descends verticalement jusqu'à l'axe horizontal : c'est cette graduation qu'il faut donner, pas la hauteur du point." : null],
[/Choisir une représentation/, () => { const d = m(/pour \*\*([^*]+)\*\*/)[1]; return d ? `Ici, le but est de ${d}. Ces catégories forment-elles ensemble un total ? Une date ou une durée est-elle en jeu ?` : null; }],
[/Tableur : choisir la bonne formule/, () => { const c = m(/saisir en ([A-Z]\d+) \?/)[1]; return c ? `Ici, la formule va dans la cellule ${c} : repère les cellules qui contiennent les valeurs (pas les titres), vérifie que ${c} n'est pas dans la plage, puis regarde si la formule fait bien le calcul demandé.` : null; }]
];
},
_h5_spec5D2({ st, m }) {
return [
[/nombre premier/, () => `Écris la liste des numéros, puis barre $1$ (qui n'est pas premier) et tout nombre qui a un diviseur autre que $1$ et lui-même.`],
[/Probabilité en pourcentage (sur|dans)/, () => { const n = m(/soit \$?(\d+)\$? (?:jetons|boules)/)[1]; return n ? `Écris d'abord la probabilité sous forme de fraction de dénominateur $${n}$, puis cherche une fraction égale de dénominateur $100$.` : null; }],
[/Dé à \d+ faces/, () => { const n = m(/à \$?(\d+)\$? faces/)[1]; return n ? `Parmi les $${n}$ faces, écris la liste de celles qui conviennent, puis compte-les.` : null; }],
[/Compter les issues/, () => {
if (/un dé /.test(st)) return "Ici, écris la liste des numéros que le dé peut afficher, du plus petit au plus grand, puis compte-les.";
if (/roue/.test(st)) return "Ici, chaque secteur de la roue donne une issue : deux secteurs différents sont deux issues différentes, même s'ils se ressemblent.";
if (/carton/.test(st)) return "Ici, chaque carton est une issue, même si deux cartons portent la même lettre : compte les cartons lettre par lettre, sans oublier les répétitions.";
return null;
}],
[/Comparer deux probabilités/, () => { const k = m(/contient \$(\d+)\$ boules dont \$(\d+)\$[^$]*\$(\d+)\$ boules dont \$(\d+)\$/); return k[4] ? `Ici, écris la probabilité dans chaque sac sous forme de fraction : $\\dfrac{${k[2]}}{${k[1]}}$ pour le sac A et $\\dfrac{${k[4]}}{${k[3]}}$ pour le sac B. Il te reste à les comparer.` : null; }]
];
},
_h5_pval(s) {
const [a, b] = String(s).split('/').map(Number);
return a / (b || 1);
},
_h5_fr(n, d) {
return `\\frac{${n}}{${d}}`;
},
_h5_bars(cats, vals, g, yLabel = 'Effectif', y0 = 0) {
const maxV = Math.ceil(Math.max(...vals) / g) * g, H = 150, top = 20, left = 40, bw = 36, gap = 22;
const W = left + cats.length * (bw + gap) + 10, Y = v => top + H - ((v - y0) / (maxV - y0)) * H;
let s = '';
for (let v = y0; v <= maxV; v += g) s += this._h5_ln(left, Y(v), W - 5, Y(v), { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 }) + this._h5_tx(left - 6, Y(v) + 4, String(v), { anchor: 'end', size: 10, weight: 500 });
s += this._h5_ln(left, top - 5, left, top + H, { w: 1.5 }) + this._h5_ln(left, top + H, W - 5, top + H, { w: 1.5 });
cats.forEach((c, i) => {
const x = left + gap / 2 + i * (bw + gap);
s += `<rect x="${x}" y="${Y(vals[i]).toFixed(1)}" width="${bw}" height="${(top + H - Y(vals[i])).toFixed(1)}" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1"/>`;
s += this._h5_tx(x + bw / 2, top + H + 16, c, { size: 10, weight: 500 });
});
s += this._h5_tx(6, 12, yLabel, { anchor: 'start', size: 10 });
return this._h5_svg(W, top + H + 26, s, Math.min(360, W * 1.4)).replace('<svg ', `<svg role="img" aria-label="Diagramme en barres, ${yLabel}. Axe vertical gradué de ${g} en ${g} à partir de ${y0}. ${cats.map((c, i) => `${c} : ${vals[i]}`).join(' ; ')}." `);
},
_h5_serie(xs, ys, g, y0, yMax, xLab, yLab) {
const L = 46, T = 22, Wp = 276, Hp = 160, X = i => L + (i + 0.5) * Wp / xs.length, Y = y => T + Hp - ((y - y0) / (yMax - y0)) * Hp;
const grid = { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 };
let s = '';
for (let y = y0; y <= yMax + 1e-9; y += g) s += this._h5_ln(L, Y(y), L + Wp, Y(y), grid) + this._h5_tx(L - 5, Y(y) + 4, this._h5_a(y), { anchor: 'end', size: 10, weight: 500 });
xs.forEach((c, i) => { s += this._h5_ln(X(i), T, X(i), T + Hp, grid) + this._h5_tx(X(i), T + Hp + 14, c, { size: 10, weight: 500 }); });
s += this._h5_ln(L, T + Hp, L + Wp + 8, T + Hp, { w: 1.6 }) + this._h5_ln(L, T + Hp, L, T - 6, { w: 1.6 });
s += `<polyline points="${ys.map((y, i) => `${X(i).toFixed(1)},${Y(y).toFixed(1)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2"/>`;
ys.forEach((y, i) => { s += `<circle cx="${X(i).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="3.5" fill="#2563eb"/>`; });
s += this._h5_tx(L + Wp + 8, T + Hp + 28, xLab, { anchor: 'end', size: 10 }) + this._h5_tx(4, 12, yLab, { anchor: 'start', size: 10 });
return this._h5_svg(L + Wp + 14, T + Hp + 34, s, 360).replace('<svg ', `<svg role="img" aria-label="Graphique cartésien, ${yLab}. Axe vertical gradué de ${this._h5_a(g)} en ${this._h5_a(g)}. ${xs.map((c, i) => `${c} : ${this._h5_a(ys[i])}`).join(' ; ')}." `);
},
_h5_old5D1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['total_sum', 'missing_count', 'mode_max']);
if (subType === 'total_sum') {
const e1 = this.randInt(4, 9);
const e2 = this.randInt(5, 11);
const e3 = this.randInt(3, 8);
const total = e1 + e2 + e3;
return {
chapterId: '5D1',
tier: 1,
title: "Calcul de l'effectif total",
statement: `Dans un club de sport, il y a $${e1}$ benjamins, $${e2}$ minimes et $${e3}$ cadets.\n**Quel est l'effectif total d'adhérents de ce club ?**`,
type: "exact",
answer: String(total),
hint1: "L'effectif total est la somme de tous les effectifs.",
solution: `$$N_{\\text{total}} = ${e1} + ${e2} + ${e3} = ${total}$$`
};
} else if (subType === 'missing_count') {
const total = this.randChoice([25, 28, 30, 32]);
const e1 = this.randInt(7, 10);
const e2 = this.randInt(8, 12);
const e3 = total - e1 - e2;
return {
chapterId: '5D1',
tier: 1,
title: "Retrouver un effectif manquant",
statement: `Dans une classe de $${total}$ élèves, $${e1}$ étudient l'espagnol, $${e2}$ étudient l'allemand et le reste étudie l'italien.\n**Combien d'élèves étudient l'italien ?**`,
type: "exact",
answer: String(e3),
hint1: "L'effectif total réunit les trois groupes. Lesquels connais-tu déjà ?",
solution: `$$N_{\\text{italien}} = ${total} - (${e1} + ${e2}) = ${total} - ${e1 + e2} = ${e3}$$`
};
} else {
const sports = ["Football", "Basketball", "Natation", "Tennis"];
const counts = this.shuffle([this.randInt(6, 9), this.randInt(10, 14), this.randInt(4, 7), this.randInt(2, 5)]);
const maxIdx = counts.indexOf(Math.max(...counts));
const maxSport = sports[maxIdx];
return {
chapterId: '5D1',
tier: 1,
title: "Lecture d'un effectif maximal",
statement: `Voici la répartition des élèves selon leur sport favori :\n- Football : $${counts[0]}$\n- Basketball : $${counts[1]}$\n- Natation : $${counts[2]}$\n- Tennis : $${counts[3]}$\n\n**Quel est l'effectif du sport le plus pratiqué ?**`,
type: "exact",
answer: String(counts[maxIdx]),
hint1: "L'effectif d'un sport est le nombre d'élèves qui l'ont choisi. Quel sport a été choisi le plus souvent ?",
solution: `Le plus grand effectif de la liste est $${counts[maxIdx]}$ : c'est celui du sport « ${maxSport} ».`
};
}
} else if (t === 2) {
const subType = this.randChoice(['freq_fraction', 'freq_decimal', 'find_count']);
if (subType === 'freq_fraction') {
const eff = this.randInt(3, 8);
const total = this.randChoice([10, 20, 25]);
const [sN, sD] = this.simplifyFraction(eff, total);
return {
chapterId: '5D1',
tier: 2,
title: "Fréquence sous forme de fraction",
statement: `Sur un effectif total de $${total}$ élèves, $${eff}$ ont choisi l'espagnol comme langue vivante.\n**Quelle est la fréquence de ce groupe ?** (Donner le résultat sous forme de fraction)`,
type: "exact",
answer: `${sN}/${sD}`,
placeholder: "Ex: 2/5",
hint1: "Formule : $\\text{Fréquence} = \\frac{\\text{effectif}}{\\text{effectif total}}$.",
solution: `$$\\text{Fréquence} = \\frac{${eff}}{${total}} = ${this.formatFraction(eff, total)}$$`
};
} else if (subType === 'freq_decimal') {
const total = this.randChoice([10, 20, 25, 40, 50]), eff = total / 5 * this.randInt(1, 2) + this.randChoice([0, total / 10 === Math.floor(total / 10) ? total / 10 : 1]);
const item = { eff, total, dec: this._h5_a(eff / total) };
return {
chapterId: '5D1',
tier: 2,
title: "Fréquence sous forme d'écriture décimale",
statement: `Dans un groupe de $${item.total}$ personnes, $${item.eff}$ ont les yeux bleus.\n**Donner la fréquence de ce caractère sous forme décimale.**`,
type: "exact",
answer: item.dec,
hint1: `Calcule le quotient décimal : $${item.eff} \\div ${item.total}$.`,
solution: `$$\\text{Fréquence} = \\frac{${item.eff}}{${item.total}} = ${item.eff} \\div ${item.total} = ${item.dec.replace(',', '{,}')}$$`
};
} else {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5D1', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5D1.lu', f: 1 } });
const [L, G, gens, tout] = this.randChoice([
[[20, 25, 30], ['demi-pensionnaires', 'élèves qui viennent à pied', 'élèves qui ont un animal'], 'une classe de $§$ élèves', 'élèves'],
[[40, 60, 80, 120], ['adhérents de moins de $15$ ans', 'nouveaux adhérents'], 'un club de $§$ adhérents', 'adhérents'],
[[200, 300, 400, 500], ['personnes qui trient leurs déchets', 'personnes qui lisent tous les jours', 'personnes qui font du vélo'], 'un sondage auprès de $§$ personnes', 'personnes'],
[[60, 80, 120, 160, 200], ['voitures électriques', 'voitures grises'], 'un parking où sont garées $§$ voitures', 'voitures']
]), nom = this.randChoice(G);
const autres = this.randInt(0, 2) === 0; let n, q1; do { n = this.randChoice(L); q1 = this.randChoice(/électriques|nouveaux/.test(nom) ? [0.05, 0.1, 0.15, 0.2, 0.25] : [0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.55, 0.6, 0.65, 0.7, 0.75]); } while (Math.abs(n * q1 - Math.round(n * q1)) > 1e-9 || n === 100 || (autres && Math.abs(n * (1 - q1) - 100 * q1) < 1e-9));
const e = Math.round(n * q1), v = autres ? n - e : e;
return fin("Retrouver un effectif à partir d'une fréquence", v, `Dans ${gens.replace('§', n)}, la fréquence des ${nom} est $${N(q1)}$.\n**Quel est ${autres ? `le nombre des autres ${tout}` : `l'effectif des ${nom}`} ?**`,
`Une fréquence est une partie du total. ${autres ? 'Trouve d\'abord l\'effectif du groupe dont on donne la fréquence.' : 'Quelle opération permet de prendre une partie d\'un nombre ?'}`, autres ? `L'effectif de ce groupe est $${n} \\times ${N(q1)}$. Compare-le ensuite au total.` : `Une fréquence de $${N(q1)}$, c'est $${N(100 * q1)}$ sur $100$. Combien cela fait-il sur $${n}$ ?`,
`L'effectif des ${nom} est $${n} \\times ${N(q1)} = ${e}$.${autres ? `\nLes autres sont $${n} - ${e} = ${v}$.` : ''}`,
[[n - v, autres ? 'C\'est l\'effectif du groupe dont on donne la fréquence. On demande tous les autres.' : 'C\'est l\'effectif de tous les autres. Relis la question.'], [Math.round(n / q1 * 100) / 100, 'Tu as divisé par la fréquence, et le résultat dépasse l\'effectif total. Prendre une partie d\'un nombre, c\'est multiplier.'], [100 * q1, 'C\'est la fréquence en pourcentage. On demande un effectif.'], [n * q1 / 10, 'La virgule est mal placée : refais la multiplication.'], [n * q1 * 10, 'La virgule est mal placée : refais la multiplication.']]);
}
} else if (t === 3) {
const subType = this.randChoice(['pct_table', 'missing_pct']);
if (subType === 'pct_table') {
const eff = this.randChoice([3, 5, 6, 8, 12]);
const total = this.randChoice([20, 25, 50]);
const pct = (eff / total) * 100;
return {
chapterId: '5D1',
tier: 3,
title: "Fréquence exprimée en pourcentage",
statement: `Dans une classe de $${total}$ élèves, $${eff}$ portent des lunettes.\n**Quel est le pourcentage d'élèves portant des lunettes ?** (Saisir uniquement le nombre, par exemple 25)`,
type: "exact",
answer: String(pct),
hint1: 'Quelle fraction de la classe porte des lunettes ? Écris-la, puis transforme-la en pourcentage.',
solution: `$$\\frac{${eff}}{${total}} \\times 100 = ${pct}$$\n$${pct}\\,\\%$ des élèves portent des lunettes.`
};
} else {
let p1, p2, p3;
do { p1 = 5 * this.randInt(2, 9); p2 = 5 * this.randInt(2, 9); p3 = 100 - p1 - p2; } while (p1 === p2 || p1 === p3 || p2 === p3);
return {
chapterId: '5D1',
tier: 3,
title: "Pourcentage complémentaire d'une série",
statement: `Dans une enquête, les personnes interrogées ont voté pour trois options :\n- Option A : $${p1}\\%$\n- Option B : $${p2}\\%$\n- Option C : le reste\n\n**Quel est le pourcentage de personnes ayant choisi l'option C ?** (Saisir uniquement le nombre, par exemple 12)`,
type: "exact",
answer: String(p3),
hint1: `La somme de tous les pourcentages d'une population vaut toujours $100\\%$. Soustrais $${p1}$ et $${p2}$ à 100.`,
solution: `$$\\text{Option C} = 100\\% - (${p1}\\% + ${p2}\\%) = 100\\% - ${p1 + p2}\\% = ${p3}\\%$$`
};
}
} else {
let tot, eff;
do {
tot = this.randChoice([12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120]);
eff = this.randInt(2, Math.floor(tot * 0.6));
} while ((360 * eff) % tot !== 0);
const deg = (360 * eff) / tot;
const [groupe, pop] = this.randChoice([
['qui viennent à vélo', 'élèves'], ['qui viennent en bus', 'élèves'], ['qui viennent à pied', 'élèves'],
['qui pratiquent le football', 'adhérents'], ['qui ont choisi l\'option théâtre', 'élèves'], ['qui préfèrent le chocolat noir', 'personnes interrogées']
]);
if (Math.random() < 0.4) {
return {
chapterId: '5D1',
tier: 4,
title: "Défi : Effectif à partir d'un angle de diagramme circulaire",
statement: `Un diagramme circulaire représente la répartition de $${tot}$ ${pop}. Le secteur correspondant au groupe de ceux ${groupe} a un angle de $${deg}^\\circ$.\n\n**Combien ${/^[aeiouéè]/i.test(pop) ? "d'" : 'de '}${pop} compte ce groupe ?**`,
type: "exact",
answer: String(eff),
hint1: `Le disque complet ($360^\\circ$) représente les $${tot}$ ${pop}. Quelle fraction du disque ce secteur occupe-t-il ?`,
solution: `Par proportionnalité avec les $360^\\circ$ du disque complet :\n$$\\text{Effectif} = \\frac{${deg}}{360} \\times ${tot} = ${eff}$$`
};
}
return {
chapterId: '5D1',
tier: 4,
title: "Défi : Angle dans un diagramme circulaire (Proportionnalité à 360°)",
statement: `Pour représenter la répartition de $${tot}$ ${pop} dans un diagramme circulaire, on s'intéresse au groupe des $${eff}$ ${pop} ${groupe}.\n\n**Quelle doit être la mesure en degrés de l'angle du secteur circulaire représentant ce groupe ?**`,
type: "exact",
answer: String(deg),
hint1: `Le disque complet représente $360^\\circ$ pour les $${tot}$ ${pop}. Quelle fraction de ces ${pop} ce groupe représente-t-il ?`,
solution: `Par proportionnalité avec les $360^\\circ$ du cercle complet :\n$$\\text{Angle} = \\frac{${eff}}{${tot}} \\times 360^\\circ = ${deg}^\\circ$$`
};
}
},
_h5_old5D2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const vtype = this.randChoice(['face_unique', 'face_even', 'face_multiple3', 'face_at_least_5', 'card_color']);
if (vtype === 'face_unique') {
const face = this.randInt(1, 6);
const wrongChoice = this.randChoice(["1/5", "5/6", "1/4", "2/3"]);
const opts = this.shuffle(["1/6", "1/3", "1/2", wrongChoice]);
return {
chapterId: '5D2',
tier: 1,
title: "Tirage d'un dé à 6 faces (5ème)",
statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir la face ${face} ?**`,
type: "mcq",
options: opts,
answer: "1/6",
correctIndex: opts.indexOf("1/6"),
hint1: `Il y a 1 seule face avec le nombre ${face} sur un total de 6 faces équiprobables.`,
solution: `Il y a 1 issue favorable sur 6 issues possibles :\n$$P(${face}) = \\frac{1}{6}$$`
};
} else if (vtype === 'face_even') {
const opts = this.shuffle(["1/2", "1/3", "1/6", "2/3"]);
return {
chapterId: '5D2',
tier: 1,
title: "Obtenir un nombre pair (5ème)",
statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un nombre pair ?**`,
type: "mcq",
options: opts,
answer: "1/2",
correctIndex: opts.indexOf("1/2"),
hint1: "Les faces paires sont {2, 4, 6}, soit 3 faces sur 6.",
solution: `Les issues favorables sont 2, 4 et 6 (3 issues sur 6) :\n$$P(\\text{pair}) = \\frac{3}{6} = \\frac{1}{2}$$`
};
} else if (vtype === 'face_multiple3') {
const opts = this.shuffle(["1/3", "1/2", "1/6", "2/5"]);
return {
chapterId: '5D2',
tier: 1,
title: "Obtenir un multiple de 3 (5ème)",
statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un multiple de 3 ?**`,
type: "mcq",
options: opts,
answer: "1/3",
correctIndex: opts.indexOf("1/3"),
hint1: "Les multiples de 3 entre 1 et 6 sont 3 et 6 (2 faces sur 6).",
solution: `Les multiples de 3 sont 3 et 6 (soit 2 issues sur 6) :\n$$P = \\frac{2}{6} = \\frac{1}{3}$$`
};
} else if (vtype === 'face_at_least_5') {
const opts = this.shuffle(["1/3", "1/6", "1/2", "2/3"]);
return {
chapterId: '5D2',
tier: 1,
title: "Nombre supérieur ou égal à 5 (5ème)",
statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité d'obtenir un résultat supérieur ou égal à 5 ?**`,
type: "mcq",
options: opts,
answer: "1/3",
correctIndex: opts.indexOf("1/3"),
hint1: "Les résultats possibles supérieurs ou égaux à 5 sont 5 et 6.",
solution: `Les issues favorables sont 5 et 6 (2 issues sur 6) :\n$$P = \\frac{2}{6} = \\frac{1}{3}$$`
};
} else {
const opts = this.shuffle(["1/2", "1/4", "1/8", "1/16"]);
return {
chapterId: '5D2',
tier: 1,
title: "Tirage d'une carte rouge (5ème)",
statement: `Dans un jeu classique de 32 cartes bien mélangé, on tire une carte au hasard.\n**Quelle est la probabilité d'obtenir une carte rouge (Cœur ou Carreau) ?**`,
type: "mcq",
options: opts,
answer: "1/2",
correctIndex: opts.indexOf("1/2"),
hint1: "Un jeu de 32 cartes compte 16 cartes rouges et 16 cartes noires.",
solution: `Il y a 16 cartes rouges sur un total de 32 cartes :\n$$P = \\frac{16}{32} = \\frac{1}{2}$$`
};
}
} else if (t === 2) {
const vtype = this.randChoice(['pct_urn_10', 'pct_urn_20', 'fraction_spinner', 'tokens_primes']);
if (vtype === 'pct_urn_10') {
const n = this.randChoice([10, 25, 50]), r = n === 10 ? this.randInt(2, 8) : this.randInt(3, n - 3);
const v = n - r;
const pct = r * 100 / n;
return {
chapterId: '5D2',
tier: 2,
title: "Probabilité en pourcentage dans une urne (5ème)",
statement: `Une boîte contient $${r}$ boules rouges et $${v}$ boules vertes (soit $${n}$ boules au total).\n**Quelle est la probabilité en pourcentage de tirer une boule rouge ?** *(Indiquer uniquement le nombre)*`,
type: "exact",
answer: String(pct),
hint1: `Quelle fraction des boules est rouge ? Il y a $${n}$ boules en tout.`,
solution: `On multiplie le numérateur et le dénominateur par $${100 / n}$ :\n$$P(\\text{rouge}) = \\frac{${r}}{${n}} = \\frac{${pct}}{100} = ${pct}\\,\\%$$`
};
} else if (vtype === 'pct_urn_20') {
const N = (x) => this._h5_n(x), fin = (title, v, statement, hint1, hint2, solution, F) => ({ chapterId: '5D2', tier: t, title, type: 'exact', statement, answer: this._h5_a(v), hint1, hint2, solution, fautes: F.filter(([x], i) => Number.isInteger(Math.round(x * 1e6) / 1e2) && Math.abs(x - v) > 1e-9 && F.findIndex(([y]) => Math.abs(y - x) < 1e-9) === i).map(([x, m]) => ({ a: this._h5_a(x), m })), _v: { k: '5D2.vingt', f: 1 } });
const [un, noms, C] = this.randChoice([['une boule', 'boules', ['rouge', 'verte', 'jaune']], ['un jeton', 'jetons', ['bleu', 'jaune', 'vert']], ['une perle', 'perles', ['noire', 'blanche', 'dorée']], ['un ticket', 'tickets', ['rose', 'jaune', 'orange']]]), trois = Math.random() < 0.6;
const a = this.randInt(2, trois ? 11 : 17, [10]), b = trois ? this.randInt(1, 18 - a, [a, 20 - 2 * a, (20 - a) / 2]) : 20 - a, c = 20 - a - b, E = trois ? [a, b, c] : [a, b], i = this.randInt(0, E.length - 1), non = Math.random() < 0.35, k = non ? 20 - E[i] : E[i], v = 5 * k;
const S = (x, j) => `$${x}$ ${x > 1 ? noms : noms.slice(0, -1)} ${C[j]}${x > 1 && !/s$/.test(C[j]) ? 's' : ''}`.replace('oranges', 'orange'), l = E.map(S);
return fin('Probabilité en pourcentage sur 20 boules (5ème)', v, `Un sac contient ${l.slice(0, -1).join(', ')} et ${l[l.length - 1]} (soit $20$ ${noms} au total). On tire ${un} au hasard.\n**Quelle est la probabilité, en pourcentage, de tirer ${un} ${non ? `qui n'est pas ${C[i]}` : C[i]} ?** *(Indiquer uniquement le nombre)*`,
`Compte ${/^une/.test(un) ? 'toutes celles' : 'tous ceux'} qui conviennent, puis compare au total.`, 'Écris la probabilité sous forme de fraction de dénominateur $20$, puis cherche une fraction égale de dénominateur $100$.',
`${non ? `Il y a $20 - ${E[i]} = ${k}$ ${noms} qui conviennent.\n` : ''}La probabilité est $\\dfrac{${k}}{20}$. On multiplie le numérateur et le dénominateur par $5$ :\n$$\\dfrac{${k}}{20} = \\dfrac{${v}}{100} = ${v}\\,\\%$$`,
[[100 - v, non ? 'Tu as calculé la probabilité de la couleur citée. L\'énoncé dit « qui n\'est pas ».' : 'C\'est le pourcentage de tout ce qui n\'a pas la couleur demandée. Relis la question.'], [k, 'C\'est le nombre d\'objets qui conviennent sur $20$. Combien y en aurait-il sur $100$ ?'], ...(trois ? E.map((x) => [5 * x, 'C\'est le pourcentage d\'une seule couleur. Relis ce que l\'on demande.']) : []), [10 * k, 'Le nombre d\'objets a été multiplié par un trop grand nombre. Par combien passe-t-on de $20$ à $100$ ?'], [k / 20, 'C\'est bien la probabilité, mais on la demande en pourcentage : écris-la sur $100$.']]);
} else if (vtype === 'fraction_spinner' && Math.random() < 0.8) {
const coul = Math.random() < 0.75, r = this.randInt(1, coul ? 6 : 7), b = coul ? this.randInt(1, 7 - r) : 8 - r, v = 8 - r - b;
const [f, nom, noms] = coul ? this.randChoice([[r, 'rouge', 'rouges'], [b, 'bleu', 'bleus'], [v, 'vert', 'verts']]) : [b, 'perdant', 'perdants'];
const S = (n, s, p) => `$${n}$ ${n > 1 ? p : s}`, [sN, sD] = this.simplifyFraction(f, 8);
return {
chapterId: '5D2',
tier: 2,
title: "Roue de loterie à 8 secteurs (5ème)",
statement: `Une roue de loterie est partagée en $8$ secteurs identiques : ${coul ? `${S(r, 'rouge', 'rouges')}, ${S(b, 'bleu', 'bleus')} et ${S(v, 'vert', 'verts')}` : `${S(r, 'secteur gagnant', 'secteurs gagnants')}, et tous les autres sont perdants`}. On la fait tourner au hasard.\n**Quelle est la probabilité de tomber sur un secteur ${nom} ?**\n*(Donner le résultat sous forme d'une fraction)*`,
type: "exact",
answer: `${sN}/${sD}`,
hint1: "Tous les secteurs ont la même taille. Compte ceux qui conviennent, puis compte tous les secteurs de la roue.",
solution: `${coul ? '' : `Il y a $8 - ${r} = ${b}$ ${b > 1 ? 'secteurs perdants' : 'secteur perdant'}.\n`}Les $8$ secteurs sont identiques, et $${f}$ ${f > 1 ? `sont ${noms}` : `est ${nom}`} :\n$$P = \\frac{${f}}{8}${sD !== 8 ? ` = \\frac{${sN}}{${sD}}` : ''}$$`
};
} else if (vtype === 'fraction_spinner') {
const totalSect = 8;
const win = this.randInt(1, 7);
const [sN, sD] = this.simplifyFraction(win, totalSect);
const ans = sD === 1 ? String(sN) : `${sN}/${sD}`;
return {
chapterId: '5D2',
tier: 2,
title: "Roue de loterie à 8 secteurs (5ème)",
statement: `Une roue de loterie est partagée en $8$ secteurs identiques, dont $${win}$ ${win > 1 ? 'secteurs gagnants' : 'secteur gagnant'}.\n**Quelle est la probabilité de tomber sur un secteur gagnant ?**\n*(Donner le résultat sous forme d'une fraction)*`,
type: "exact",
answer: ans,
hint1: "Compte les secteurs favorables et le nombre total de secteurs : la probabilité est le quotient des deux.",
solution: `Les $8$ secteurs sont identiques, et $${win}$ ${win > 1 ? 'sont gagnants' : 'est gagnant'} :\n$$P = \\frac{${win}}{8}${sD !== 8 ? ` = \\frac{${sN}}{${sD}}` : ''}$$`
};
} else {
const P5 = [2, 3, 5];
const [ev, oui] = this.randChoice([["un nombre premier", x => P5.includes(x)], ["un nombre qui n'est pas premier", x => !P5.includes(x)], ["un nombre premier impair", x => x === 3 || x === 5], ["un nombre impair qui n'est pas premier", x => x === 1]]);
const plus = Array.from({ length: this.randChoice([1, 2, 2]) }, () => this.randInt(1, 5)).sort((x, y) => x - y), jetons = [1, 2, 3, 4, 5].concat(plus), [p, q] = plus;
const favorables = jetons.filter(oui).sort((x, y) => x - y), nbF = favorables.length, [sN, sD] = this.simplifyFraction(nbF, jetons.length);
return {
chapterId: '5D2',
tier: 2,
title: "Tirage d'un nombre premier de 1 à 5 (5ème)",
statement: `Une urne contient 5 jetons numérotés de 1 à 5. On y ajoute ${!q ? `un second jeton numéro $${p}$` : p === q ? `deux autres jetons numéro $${p}$` : `un second jeton numéro $${p}$ et un second jeton numéro $${q}$`}. On tire un jeton au hasard.\n**Quelle est la probabilité de tirer un jeton portant ${ev} ?**\n*(Donner une fraction)*\n\n*Rappel : un nombre premier a exactement deux diviseurs, 1 et lui-même.*`,
type: "exact",
answer: `${sN}/${sD}`,
placeholder: "Ex: 4/9",
hint1: "Pour chaque numéro de 1 à 5, cherche tous ses diviseurs. Lesquels en ont exactement deux ?",
hint2: `Le nombre 1 n'a qu'un seul diviseur : il n'est pas premier. Compte les jetons qui conviennent, sans oublier ${q ? 'les jetons ajoutés' : 'le jeton ajouté'}, puis divise par le nombre total de jetons.`,
solution: `Parmi les numéros de 1 à 5, les nombres premiers sont 2, 3 et 5 (1 n'a qu'un seul diviseur).\n${nbF > 1 ? `Les jetons qui conviennent portent les numéros : ${favorables.join(', ')}, soit $${nbF}$ jetons` : `Un seul jeton convient, celui qui porte le numéro ${favorables[0]}, soit $1$ jeton`} sur $${jetons.length}$.\n$$P = \\frac{${nbF}}{${jetons.length}}${sD !== jetons.length ? ` = \\frac{${sN}}{${sD}}` : ''}$$`,
_v: { k: '5D2.prem' }
};
}
} else {
const vtype = 'faces_gt';
if (vtype === 'faces_gt') {
const facesCount = this.randChoice([8, 10, 12, 20]);
const seuil = this.randInt(2, facesCount - 3);
const avecOu = Math.random() < 0.5, imp = (seuil % 2 === 1) !== avecOu, par = imp ? 'impair' : 'pair', lien = avecOu ? 'ou' : 'et';
const oui = Array.from({ length: facesCount }, (_, i) => i + 1).filter(x => { const a = x % 2 === (imp ? 1 : 0), b = x > seuil; return avecOu ? a || b : a && b; }), nbIssues = oui.length;
const [sN, sD] = this.simplifyFraction(nbIssues, facesCount);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: '5D2',
tier: 4,
title: `Défi : Dé à ${facesCount} faces (5ème)`,
statement: `On lance un dé équilibré à $${facesCount}$ faces numérotées de $1$ à $${facesCount}$.\n**Quelle est la probabilité d'obtenir un nombre ${par} ${lien} strictement supérieur à $${seuil}$ ?**\n*(Donner le résultat sous forme d'une fraction)*`,
type: "exact",
answer: ansStr,
hint1: avecOu ? "« Ou » : une seule des deux conditions suffit. Un nombre qui vérifie les deux compte aussi, une seule fois." : "« Et » : il faut les deux conditions à la fois.",
hint2: `Écris d'abord tous les nombres ${par}s de $1$ à $${facesCount}$. ${avecOu ? `Ajoute les nombres strictement supérieurs à $${seuil}$ qui ne sont pas déjà dans ta liste` : `Garde seulement ceux qui sont strictement supérieurs à $${seuil}$`}.`,
solution: `Le dé est équilibré : on suppose que les $${facesCount}$ faces ont la même chance.\n${nbIssues > 1 ? 'Les issues favorables sont' : "L'issue favorable est"} ${oui.map(x => `$${x}$`).join(', ')} : il y en a $${nbIssues}$ sur $${facesCount}$.\n$$P = \\frac{${nbIssues}}{${facesCount}}${sN !== nbIssues ? ` = \\frac{${sN}}{${sD}}` : ''}$$`
};
} else {
const facesCount = 12;
const div = this.randInt(3, 5);
const pas = Math.random() < 0.5, oui = Array.from({ length: facesCount }, (_, i) => i + 1).filter(x => (x % div === 0) !== pas), count = oui.length;
const [sN, sD] = this.simplifyFraction(count, facesCount);
const ansStr = `${sN}/${sD}`;
return {
chapterId: '5D2',
tier: 4,
title: `Défi : Multiple sur un dodécaèdre (5ème)`,
statement: `On lance un dé équilibré à $12$ faces numérotées de $1$ à $12$.\n**Quelle est la probabilité d'obtenir ${pas ? "un nombre qui n'est pas un multiple" : 'un multiple'} de $${div}$ ?**\n*(Donner le résultat sous forme d'une fraction)*`,
type: "exact",
answer: ansStr,
hint1: `Le dé est équilibré : $P = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre d'issues possibles}}$. Liste les multiples de $${div}$ inférieurs ou égaux à $12$.`,
hint2: `Écris les multiples de $${div}$ : commence à $${div}$, ajoute $${div}$ à chaque fois, sans dépasser $12$. Compte ensuite ${pas ? 'les autres faces' : 'ces faces'}.`,
solution: `Les faces qui conviennent sont ${oui.map(x => `$${x}$`).join(', ')} : il y en a $${count}$ sur $12$.\n$$P = \\frac{${count}}{12} = \\frac{${sN}}{${sD}}$$`
};
}
}
},
_h5_cfg5D1() {
const EFF = "**Effectifs** : l'effectif d'une valeur est le nombre de fois où elle apparaît ; l'effectif total est la somme de tous les effectifs.";
const FREQ = "**Fréquence** : $f = \\dfrac{\\text{effectif}}{\\text{effectif total}}$ ; elle peut s'écrire en fraction, en écriture décimale ou en pourcentage (en multipliant par 100). La somme des fréquences vaut 1 (ou 100 %).";
const CIRC = "**Diagramme circulaire** : les angles des secteurs sont proportionnels aux effectifs ; le disque entier ($360°$) représente l'effectif total.";
return {
old: [2, 2, 2, 2],
h1: [
[/effectif manquant/, "Additionne les effectifs connus, puis retire ce total de l'effectif total."],
[/effectif maximal/, "Repère la plus grande valeur parmi les effectifs donnés."],
[/effectif total/, "Additionne tous les effectifs."],
[/écriture décimale/, "Divise l'effectif par l'effectif total."],
[/à partir d'une fréquence/, "Multiplie l'effectif total par la fréquence."],
[/forme de fraction/, "Écris la fraction effectif sur effectif total, puis simplifie-la si possible."],
[/en pourcentage/, "Calcule la fréquence, puis multiplie par 100."],
[/complémentaire/, "La somme de tous les pourcentages vaut 100 % : retire les pourcentages connus."],
[/Effectif à partir d'un angle/, "Le disque entier correspond à l'effectif total : utilise la proportionnalité entre angle et effectif."],
[/Angle dans un diagramme/, "Le disque entier correspond à l'effectif total : utilise la proportionnalité entre effectif et angle."]
],
h2: [
[/Fréquence|pourcentage|Pourcentage/, FREQ],
[/diagramme circulaire|Angle dans/, CIRC]
],
h2def: [EFF, FREQ, FREQ, CIRC],
f: {
1: ['lire_barres', 'lire_cartesien'],
2: ['moyenne_simple', 'lire_barres_total', 'choisir_rep', 'cartesien_ecart', 'tableur_formule'],
3: ['moyenne_contexte', 'freq_barres', 'freq_manquante', 'cartesien_evolution', 'tableur_valeur', 'trompeur'],
4: ['note_manquante', 'moyenne_decalage', 'trompeur', 'moyenne_ponderee']
}
};
},
_h5_gen5D1(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
const MOY = "**Moyenne** d'une série : somme de toutes les valeurs divisée par le nombre de valeurs.";
const MOYP = MOY + " Avec des effectifs : Moyenne $= \\dfrac{\\text{somme des (valeur × effectif)}}{\\text{effectif total}}$.";
const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const FREQ = "**Fréquence** : $f = \\dfrac{\\text{effectif}}{\\text{effectif total}}$ ; en pourcentage : $f \\times 100$.";
const ctxs = [
{ q: 'Sport préféré des élèves de 5e', cats: ['Foot', 'Basket', 'Danse', 'Judo', 'Tennis'] },
{ q: 'Moyen de transport pour venir au collège', cats: ['Bus', 'Vélo', 'Pied', 'Voiture'] },
{ q: 'Fruit préféré', cats: ['Pomme', 'Fraise', 'Kiwi', 'Banane', 'Poire'] }
];
if (fam === 'lire_barres' || fam === 'lire_barres_total' || fam === 'freq_barres') {
const c = this.randChoice(ctxs), g = this.randChoice([1, 2, 5]);
const vals = c.cats.map(() => R(1, 8) * g);
const tot = vals.reduce((a, b) => a + b, 0), k = R(0, c.cats.length - 1);
const fig = this._h5_bars(c.cats, vals, g);
if (fam === 'lire_barres') return this._h5_q({
title: 'Lire un diagramme en barres',
statement: `Le diagramme ci-dessous donne les réponses à l'enquête « ${c.q} ».\n**Quel est l'effectif de la catégorie « ${c.cats[k]} » ?**\n${fig}`,
answer: String(vals[k]),
hint1: 'Repère le haut de la barre, puis lis la valeur correspondante sur l\'axe vertical (attention à la graduation).',
hint2: "**Diagramme en barres** : la hauteur de chaque barre est égale (ou proportionnelle) à l'effectif de la catégorie.",
solution: `Le haut de la barre « ${c.cats[k]} » est au niveau de $${vals[k]}$ sur l'axe des effectifs.\n**Conclusion** : l'effectif est $${vals[k]}$.`,
_v: { k: '5D1.bar', vals, i: k, m: 'eff' }
});
if (fam === 'lire_barres_total') return this._h5_q({
title: 'Effectif total à partir d\'un diagramme',
statement: `Le diagramme ci-dessous donne les réponses à l'enquête « ${c.q} ».\n**Combien de personnes ont répondu à l'enquête ?**\n${fig}`,
answer: String(tot),
hint1: 'Lis l\'effectif de chaque barre, puis additionne-les tous.',
hint2: "**Effectif total** : c'est la somme des effectifs de toutes les catégories.",
solution: `Effectifs lus : ${vals.join(' ; ')}.\nEffectif total : $${vals.join(' + ')} = ${tot}$.`,
_v: { k: '5D1.bar', vals, i: k, m: 'tot' }
});
return this._h5_q({
title: 'Fréquence lue sur un diagramme',
statement: `Le diagramme ci-dessous donne les réponses à l'enquête « ${c.q} ».\n**Quelle est la fréquence de la catégorie « ${c.cats[k]} », en pourcentage (arrondi à l'unité) ?**\n${fig}`,
answer: String(Math.round(100 * vals[k] / tot)),
hint1: 'Il te faut l\'effectif de la catégorie et l\'effectif total (somme de toutes les barres).',
hint2: FREQ,
solution: `**Étape 1** : effectif de « ${c.cats[k]} » : $${vals[k]}$ ; effectif total : $${vals.join(' + ')} = ${tot}$.\n**Étape 2** : $f = \\dfrac{${vals[k]}}{${tot}} \\times 100 ${(100 * vals[k]) % tot === 0 ? '=' : '\\approx'} ${Math.round(100 * vals[k] / tot)}$.\n**Conclusion** : ${(100 * vals[k]) % tot === 0 ? '' : 'environ '}$${Math.round(100 * vals[k] / tot)}$ %.`,
_v: { k: '5D1.bar', vals, i: k, m: 'pct' }
});
}
if (fam === 'moyenne_simple') {
const n = R(4, 6); let L; do { L = Array.from({ length: n }, () => R(5, 20)); } while (L.reduce((a, b) => a + b, 0) % n !== 0 && Math.random() < 0.6);
const s = L.reduce((a, b) => a + b, 0), m = s / n, ok = Math.abs(m * 10 - Math.round(m * 10)) < 1e-9;
return this._h5_q({
title: 'Calculer une moyenne',
statement: `Voici les notes (sur 20) obtenues par Lina à ses ${n} derniers contrôles : $${L.join(' \\; ; \\; ')}$.\n**Quelle est sa moyenne${ok ? '' : ' (arrondie au dixième)'} ?**`,
answer: this._h5_a(Math.round(m * 10) / 10),
hint1: 'Additionne toutes les notes, puis divise par le nombre de notes.',
hint2: MOY,
solution: `**Étape 1** : somme : $${L.join(' + ')} = ${s}$.\n**Étape 2** : $${s} \\div ${n} ${ok ? '=' : '\\approx'} ${N(Math.round(m * 10) / 10)}$.\n**Conclusion** : la moyenne est ${ok ? '' : 'environ '}$${N(Math.round(m * 10) / 10)}$.`,
_v: { k: '5D1.moy', L }
});
}
if (fam === 'moyenne_contexte') {
const c = this.randChoice([
{ d: n => `la durée, en minutes, du trajet de Sacha pour venir au collège pendant $${n}$ jours`, lo: 8, hi: 35, u: 'minutes' },
{ d: n => `les précipitations, en mm, relevées par une station météo pendant $${n}$ jours`, lo: 0, hi: 18, u: 'mm', z: true },
{ d: n => `le nombre de spectateurs à $${n}$ séances de cinéma`, lo: 35, hi: 180, u: 'spectateurs' },
{ d: n => `la distance, en km, parcourue à vélo par Inès pendant $${n}$ jours`, lo: 15, hi: 120, tenth: true, u: 'km' },
{ d: n => `le prix, en euros, d'un même livre dans $${n}$ librairies`, lo: 120, hi: 240, tenth: true, u: 'euros' },
{ d: n => `la masse, en kg, de $${n}$ colis`, lo: 12, hi: 95, tenth: true, u: 'kg' }
]);
const sc = c.tenth ? 10 : 1, n = c.tenth ? R(4, 5) : R(6, 8);
let I, Si;
do { I = Array.from({ length: n }, () => R(c.lo, c.hi)); Si = I.reduce((a, b) => a + b, 0); } while (Math.abs((Si * 10 / sc / n) % 1 - 0.5) < 1e-9 && c.tenth);
const L = I.map(v => v / sc), S = Si / sc, ok = (Si * 10 / sc) % n === 0, rm = Math.round(Si * 10 / sc / n) / 10;
return this._h5_q({
title: 'Calculer une moyenne en contexte',
statement: `Voici ${c.d(n)} : $${L.map(N).join(' \\; ; \\; ')}$.\n**Quelle est la moyenne de cette série${ok ? '' : ' (arrondie au dixième)'} ?**`,
answer: this._h5_a(rm),
hint1: `Additionne toutes les valeurs, puis divise par le nombre de valeurs${c.z ? ' (une valeur égale à $0$ compte aussi)' : ''}.`,
hint2: `Il y a $${n}$ valeurs : la somme sera divisée par $${n}$. Le résultat garde l'unité des valeurs.`,
solution: `**Étape 1** : somme : $${L.map(N).join(' + ')} = ${N(S)}$.\n**Étape 2** : $${N(S)} \\div ${n} ${ok ? '=' : '\\approx'} ${N(rm)}$.\n**Conclusion** : la moyenne est ${ok ? '' : 'environ '}$${N(rm)}$ ${c.u}.`,
_v: { k: '5D1.moy', L }
});
}
if (fam === 'lire_cartesien' || fam === 'cartesien_ecart' || fam === 'cartesien_evolution') {
const HE = ['8 h', '10 h', '12 h', '14 h', '16 h', '18 h'], SE = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'], AN = ['2015', '2017', '2019', '2021', '2023', '2025'], JO = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], MO = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin'];
const c = this.randChoice([
{ d: "la température relevée dans un jardin au cours d'une journée", xs: HE, bt: HE, at: HE.map(s => `à ${s}`), xl: 'Heure', yl: 'Température (°C)', g: 2, lo: 3, hi: 12, u: '°C',
q: a => `Quelle température, en °C, a été relevée ${a} ?`, qm: 'À quel moment la température a-t-elle été la plus élevée ?', e: (a, b) => `Quel est l'écart de température, en °C, entre ${a} et ${b} ?`, h: 'Quelle a été la plus forte hausse de température, en °C, entre deux relevés consécutifs ?' },
{ d: "la hauteur d'une plante, mesurée chaque semaine", xs: SE, bt: SE.map(s => `la semaine ${s.slice(1)}`), at: SE.map(s => `en semaine ${s.slice(1)}`), xl: 'Semaine', yl: 'Hauteur (cm)', g: 5, mono: true, u: 'cm',
q: a => `Quelle était la hauteur de la plante, en cm, ${a} ?`, e: (a, b) => `De combien de centimètres la plante a-t-elle grandi entre ${a} et ${b} ?`, h: 'Quelle a été la plus forte croissance de la plante, en cm, entre deux semaines consécutives ?' },
{ d: "le nombre de visiteurs d'un musée, mois après mois", xs: ['Janv.', 'Févr.', 'Mars', 'Avril', 'Mai', 'Juin'], bt: MO, at: MO.map(s => `en ${s}`), xl: 'Mois', yl: 'Visiteurs', g: 50, lo: 2, hi: 12, u: 'visiteurs',
q: a => `Combien de visiteurs le musée a-t-il reçus ${a} ?`, qm: 'Quel mois le musée a-t-il reçu le plus de visiteurs ?', e: (a, b) => `Quel est l'écart du nombre de visiteurs entre ${a} et ${b} ?`, h: "Quelle a été la plus forte hausse du nombre de visiteurs d'un mois au suivant ?" },
{ d: "la hauteur d'eau d'un bassin, mesurée chaque jour", xs: ['Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.'], bt: JO, at: JO, xl: 'Jour', yl: 'Hauteur (cm)', g: 10, lo: 2, hi: 10, u: 'cm',
q: a => `Quelle était la hauteur d'eau du bassin, en cm, ${a} ?`, qm: "Quel jour la hauteur d'eau a-t-elle été la plus élevée ?", e: (a, b) => `Quel est l'écart de hauteur d'eau, en cm, entre ${a} et ${b} ?`, h: "Quelle a été la plus forte hausse de la hauteur d'eau, en cm, d'un jour au lendemain ?" },
{ d: "le nombre d'habitants d'un village", xs: AN, bt: AN, at: AN.map(s => `en ${s}`), xl: 'Année', yl: 'Habitants', g: 100, lo: 3, hi: 12, u: 'habitants',
q: a => `Combien d'habitants le village comptait-il ${a} ?`, qm: "En quelle année le village comptait-il le plus d'habitants ?", e: (a, b) => `Quel est l'écart du nombre d'habitants entre ${a} et ${b} ?`, h: "Quelle a été la plus forte hausse du nombre d'habitants entre deux relevés consécutifs ?" }
]);
const n = c.xs.length, g = c.g;
let ys;
do {
if (c.mono) { ys = [R(1, 3) * g]; for (let i = 1; i < n; i++) ys.push(ys[i - 1] + R(0, 3) * g); } else {
const jour = c.xs === HE, k = R(2, 4), e = c.xs === AN ? 2 : 3;
ys = [jour ? R(c.lo, 7) : R(c.lo, c.hi)];
while (ys.length < n) ys.push(Math.min(c.hi, Math.max(c.lo, ys[ys.length - 1] + (jour ? (ys.length <= k ? R(0, 3) : -R(0, 3)) : R(-e, e)))));
ys = ys.map((y) => y * g);
}
} while (ys.filter(y => y === Math.max(...ys)).length !== 1 || ys.slice(1).every((y, i) => y <= ys[i]));
const yMax = Math.max(...ys), rises = ys.slice(1).map((y, i) => y - ys[i]), best = Math.max(...rises);
const fig = this._h5_serie(c.xs, ys, g, 0, Math.ceil(yMax / g) * g, c.xl, c.yl);
const Q = ask => `Le graphique cartésien ci-dessous représente ${c.d}.\n**${ask}**\n${fig}`;
const unit = v => `$${N(v)}$ ${c.u}`;
if (fam === 'lire_cartesien') {
if (!c.mono && Math.random() < 0.35) {
const kM = ys.indexOf(yMax), others = this.shuffle([...Array(n).keys()].filter(i => i !== kM)).slice(0, 3);
return this._h5_mcq({
title: 'Repérer un maximum sur un graphique cartésien',
statement: Q(c.qm),
hint1: 'Cherche le point le plus haut du graphique.',
hint2: "**Graphique cartésien** : chaque point associe une valeur de l'axe horizontal à une valeur de l'axe vertical. Descends du point le plus haut jusqu'à l'axe horizontal.",
solution: `Le point le plus haut du graphique se trouve au-dessus de « ${c.xs[kM]} », au niveau de ${unit(yMax)}.\n**Conclusion** : ${c.at[kM]}.`,
_v: { k: '5D1.car', ys, at: c.at, m: 'max' }
}, Cap(c.at[kM]), others.map(i => Cap(c.at[i])));
}
const k = R(0, n - 1);
return this._h5_q({
title: 'Lire un graphique cartésien',
statement: Q(c.q(c.at[k])),
answer: String(ys[k]),
hint1: "Repère le moment demandé sur l'axe horizontal, monte jusqu'au point du graphique, puis lis sa valeur sur l'axe vertical.",
hint2: `**Graphique cartésien** : chaque point associe une valeur de l'axe horizontal à une valeur de l'axe vertical. Ici, l'axe vertical est gradué de $${g}$ en $${g}$.`,
solution: `Au-dessus de « ${c.xs[k]} », le point du graphique est au niveau de $${N(ys[k])}$ sur l'axe vertical.\n**Conclusion** : la valeur cherchée est ${unit(ys[k])}.`,
_v: { k: '5D1.car', ys, i: k, m: 'val' }
});
}
if (fam === 'cartesien_ecart') {
let i, j;
do { i = R(0, n - 2); j = R(i + 1, n - 1); } while (ys[i] === ys[j]);
const a = ys[i], b = ys[j], dif = Math.abs(a - b);
return this._h5_q({
title: 'Comparer deux valeurs sur un graphique cartésien',
statement: Q(c.e(c.bt[i], c.bt[j])),
answer: String(dif),
hint1: 'Lis les deux valeurs sur le graphique, puis soustrais la plus petite de la plus grande.',
hint2: `Commence par lire la valeur ${c.at[i]} sur l'axe vertical, puis fais de même ${c.at[j]}.`,
solution: `${Cap(c.at[i])}, on lit ${unit(a)} ; ${c.at[j]}, on lit ${unit(b)}.\nÉcart : $${N(Math.max(a, b))} - ${N(Math.min(a, b))} = ${N(dif)}$.\n**Conclusion** : l'écart est de ${unit(dif)}.`,
_v: { k: '5D1.car', ys, i, j, m: 'ecart' }
});
}
const uniq = rises.filter(x => x === best).length === 1;
const mode = this.randChoice(uniq ? ['hausse', 'periode', 'moyenne'] : ['hausse', 'moyenne']);
const De = s => (/^[aeiouéè]/i.test(s) ? `d'${s}` : `de ${s}`);
const detail = rises.map((d, i) => d > 0 ? `${De(c.bt[i])} à ${c.bt[i + 1]} : $${N(ys[i + 1])} - ${N(ys[i])} = ${N(d)}$` : null).filter(Boolean).join(' ; ');
if (mode === 'hausse') return this._h5_q({
title: 'Évolution lue sur un graphique cartésien',
statement: Q(c.h),
answer: String(best),
hint1: "Pour chaque intervalle où le graphique monte, calcule la différence entre la valeur d'arrivée et la valeur de départ, puis garde la plus grande.",
hint2: `Il y a $${n - 1}$ intervalles entre deux relevés consécutifs : ne retiens que ceux où la valeur augmente.`,
solution: `Hausses entre relevés consécutifs : ${detail}.\n**Conclusion** : la plus forte hausse est de ${unit(best)}.`,
_v: { k: '5D1.car', ys, m: 'hausse' }
});
if (mode === 'periode') {
const iB = rises.indexOf(best), lab = i => `Entre ${c.bt[i]} et ${c.bt[i + 1]}`;
return this._h5_mcq({
title: 'Repérer la plus forte hausse sur un graphique cartésien',
statement: Q('Entre quels relevés consécutifs la hausse est-elle la plus forte ?'),
hint1: "Le segment qui monte le plus raide correspond à la plus forte hausse : vérifie-le en calculant les écarts entre relevés consécutifs.",
hint2: `Il y a $${n - 1}$ intervalles à examiner ; seuls ceux où la valeur augmente sont candidats.`,
solution: `Hausses entre relevés consécutifs : ${detail}.\n**Conclusion** : la plus forte hausse (${unit(best)}) a lieu entre ${c.bt[iB]} et ${c.bt[iB + 1]}.`,
_v: { k: '5D1.car', ys, bt: c.bt, m: 'periode' }
}, lab(iB), this.shuffle([...Array(n - 1).keys()].filter(i => i !== iB)).slice(0, 3).map(lab));
}
const s = ys.reduce((a, b) => a + b, 0), m = s / n, ok = Math.abs(m * 10 - Math.round(m * 10)) < 1e-9, rm = Math.round(m * 10) / 10;
return this._h5_q({
title: 'Moyenne de valeurs lues sur un graphique',
statement: Q(`Quelle est la moyenne des $${n}$ valeurs représentées${ok ? '' : ' (arrondie au dixième)'} ?`),
answer: this._h5_a(rm),
hint1: 'Lis toutes les valeurs sur le graphique, additionne-les, puis divise par le nombre de relevés.',
hint2: MOY,
solution: `**Étape 1** : valeurs lues : $${ys.map(N).join(' \\; ; \\; ')}$.\n**Étape 2** : somme : $${ys.map(N).join(' + ')} = ${N(s)}$.\n**Étape 3** : $${N(s)} \\div ${n} ${ok ? '=' : '\\approx'} ${N(rm)}$.\n**Conclusion** : la moyenne est ${ok ? '' : 'environ '}${unit(rm)}.`,
_v: { k: '5D1.moy', L: ys }
});
}
if (fam === 'choisir_rep') {
const kinds = [
{ o: 'Un diagramme circulaire', why: "Il s'agit de montrer des **parts d'un tout** : le disque entier représente le total, et chaque secteur représente une part.", L: [
"montrer quelle part du budget d'un club est consacrée au matériel, aux transports, aux licences et aux repas",
'montrer la part de chaque activité (sommeil, collège, loisirs, repas) dans une journée complète',
"montrer la part de chaque type de déchet (papier, plastique, verre, déchets alimentaires) dans la poubelle d'un collège",
"montrer comment les élèves d'un collège se répartissent entre externes et demi-pensionnaires",
"montrer la part de chaque source d'énergie dans l'électricité produite par un pays",
"montrer la répartition des votes entre les candidats à l'élection des délégués" ] },
{ o: 'Un diagramme en barres', why: "Il s'agit de **comparer** des catégories entre elles : les hauteurs des barres se comparent d'un seul coup d'œil.", L: [
'comparer le nombre de livres empruntés au CDI par chaque classe de 5e',
'comparer la hauteur de cinq monuments célèbres',
'comparer le nombre de médailles remportées par quatre pays',
"comparer le nombre d'habitants de cinq villes",
"comparer le prix d'un même vélo dans quatre magasins",
"comparer les points marqués par chaque joueur d'une équipe lors d'un match" ] },
{ o: 'Un graphique cartésien', why: "Il s'agit de suivre une **évolution** au cours du temps : chaque point correspond à un instant, et la ligne fait apparaître les hausses et les baisses.", L: [
"suivre l'évolution de la température extérieure, heure par heure, au cours d'une journée",
"suivre l'évolution de la taille d'un enfant, année après année, de sa naissance à ses dix ans",
"montrer l'évolution du nombre d'habitants d'une commune depuis l'an 2000",
"suivre l'évolution de la hauteur d'une rivière, jour après jour, pendant un mois",
"montrer l'évolution du nombre de visiteurs d'un musée, mois après mois",
"suivre l'évolution du prix d'un ticket de bus depuis dix ans" ] }
];
const k = this.randChoice(kinds), goal = this.randChoice(k.L);
return this._h5_mcq({
title: 'Choisir une représentation',
statement: `On dispose de données et on veut les représenter pour **${goal}**.\n**Quelle représentation est la plus adaptée ?**`,
hint1: "Demande-toi ce que l'on veut voir : des parts d'un tout, une comparaison entre catégories, ou une évolution au cours du temps ?",
hint2: "**Choisir une représentation** : le diagramme circulaire convient aux parts d'un tout, le diagramme en barres à la comparaison de catégories, le graphique cartésien au suivi d'une évolution.",
solution: `${k.why}\n**Conclusion** : la représentation la plus adaptée est ${k.o.charAt(0).toLowerCase() + k.o.slice(1)}.`,
_v: { k: '5D1.rep', goal }
}, k.o, kinds.filter(x => x !== k).map(x => x.o));
}
if (fam === 'tableur_formule' || fam === 'tableur_valeur') {
const c = this.randChoice([
{ t: 'le nombre de tickets de tombola vendus par classe', a: 'Classe', l: 'Tickets', cats: ['5e A', '5e B', '5e C', '5e D', '5e E'], lo: 8, hi: 40, fq: true },
{ t: 'le nombre de livres empruntés au CDI chaque jour', a: 'Jour', l: 'Livres', cats: ['Lundi', 'Mardi', 'Jeudi', 'Vendredi'], lo: 5, hi: 30, fq: true },
{ t: "le nombre d'élèves inscrits à chaque atelier", a: 'Atelier', l: 'Inscrits', cats: ['Théâtre', 'Échecs', 'Chorale', 'Robotique', 'Jardin'], lo: 6, hi: 30, fq: true },
{ t: 'les réponses à un sondage sur le fruit préféré', a: 'Fruit', l: 'Effectif', cats: ['Pomme', 'Fraise', 'Kiwi', 'Poire'], lo: 4, hi: 25, fq: true },
{ t: 'les points marqués par une équipe à chaque match', a: 'Match', l: 'Points', cats: ['M1', 'M2', 'M3', 'M4', 'M5'], lo: 10, hi: 60 },
{ t: 'la distance parcourue à vélo chaque semaine, en km', a: 'Semaine', l: 'Distance', cats: ['S1', 'S2', 'S3', 'S4', 'S5'], lo: 12, hi: 45 }
]);
const m = this.randChoice(c.a === 'Fruit' ? ['somme', 'freq'] : c.fq ? ['somme', 'moyenne', 'freq'] : ['somme', 'moyenne']);
const n = (fam === 'tableur_valeur' && m !== 'somme') ? (c.cats.length >= 5 ? R(4, 5) : 4) : R(3, c.cats.length);
const col = i => String.fromCharCode(66 + i), T = col(n), r2 = `${col(0)}2:${col(n - 1)}2`, j = R(0, n - 1), cj = col(j);
const cats = c.cats.slice(0, n);
let vals = Array.from({ length: n }, () => R(c.lo, c.hi));
if (fam === 'tableur_valeur' && m === 'freq') {
const Tot = this.randChoice([20, 25, 50]);
do { vals = Array.from({ length: n - 1 }, () => R(1, Math.floor(2 * Tot / n))); vals.push(Tot - vals.reduce((a, b) => a + b, 0)); } while (vals[n - 1] < 1);
}
const tot = vals.reduce((a, b) => a + b, 0);
const sheet = rows => {
const L = ['A', ...Array.from({ length: rows[0].length - 1 }, (_, i) => col(i))];
return `| | ${L.join(' | ')} |\n|:-:|${L.map(() => ':-:').join('|')}|\n${rows.map((r, i) => `| ${i + 1} | ${r.join(' | ')} |`).join('\n')}`;
};
const head = [c.a, ...cats, m === 'moyenne' ? 'Moyenne' : 'Total'];
if (fam === 'tableur_formule') {
const rows = m === 'freq' ? [head, [c.l, ...vals, tot], ['Fréquence', ...cats.map((_, i) => i === j ? '?' : ''), '']] : [head, [c.l, ...vals, '?']];
const cell = m === 'freq' ? `${cj}3` : `${T}2`;
const what = m === 'somme' ? 'le total' : m === 'moyenne' ? 'la moyenne de ces valeurs' : `la fréquence de « ${cats[j]} »`;
const sansPar = '=' + Array.from({ length: n }, (_, i) => `${col(i)}2`).join('+') + `/${n}`, alt = m === 'moyenne' ? R(0, 1) : 0;
const good = m === 'somme' ? `=SOMME(${r2})` : m === 'moyenne' ? (alt ? `=SOMME(${r2})/${n}` : `=MOYENNE(${r2})`) : `=${cj}2/${T}2`;
const bad = m === 'somme' ? [`=${col(0)}2+${col(n - 1)}2`, `=MOYENNE(${r2})`, `=SOMME(${col(0)}1:${col(n - 1)}1)`]
: m === 'moyenne' ? [`=SOMME(${r2})`, sansPar, `=SOMME(${r2})*${n}`]
: [`=${T}2/${cj}2`, `=${cj}2*${T}2`, `=${cj}2+${T}2`];
const H1 = { somme: "Le total s'obtient en additionnant **toutes** les cellules de la ligne des données.", moyenne: 'La moyenne est la somme des valeurs divisée par leur nombre : la division doit porter sur toute la somme.', freq: "La fréquence est l'effectif divisé par l'effectif total : repère les cellules qui contiennent ces deux nombres." };
const H2 = { somme: "**Tableur** : une plage de cellules s'écrit « première cellule : dernière cellule », et la fonction SOMME additionne son contenu.", moyenne: "**Tableur** : SOMME additionne les cellules d'une plage et MOYENNE en calcule la moyenne. Dans un calcul, la division passe avant l'addition, comme sur papier.", freq: `**Tableur** : dans une formule, le signe / désigne la division. Attention au sens : ${cj}2 contient l'effectif de « ${cats[j]} » et ${T}2 l'effectif total.` };
const expl = { somme: `La fonction SOMME additionne toutes les cellules de la plage ${r2} (les données sont en ligne 2).`, moyenne: alt ? `La somme des $${n}$ valeurs est donnée par SOMME(${r2}), puis on la divise par $${n}$.` : `La fonction MOYENNE calcule directement la moyenne des cellules de la plage ${r2}.`, freq: `Fréquence $=$ effectif $\\div$ effectif total : on divise ${cj}2 par ${T}2.` };
return this._h5_mcq({
title: 'Tableur : choisir la bonne formule',
statement: `Une feuille de tableur contient ${c.t}. La cellule ${cell} doit afficher ${what}.\n\n${sheet(rows)}\n\n**Quelle formule faut-il saisir en ${cell} ?**`,
hint1: H1[m],
hint2: H2[m],
solution: `${expl[m]}\n**Conclusion** : on saisit \`${good}\`.`,
_v: { k: '5D1.tf', m, alt, n, j }
}, good, bad);
}
const f = m === 'somme' ? `=SOMME(${r2})` : m === 'moyenne' ? `=MOYENNE(${r2})` : `=${cj}2/${T}2`;
const cell = m === 'freq' ? `${cj}3` : `${T}2`;
const rows = m === 'freq' ? [head, [c.l, ...vals, tot], ['Fréquence', ...cats.map((_, i) => i === j ? '?' : ''), '']] : [head, [c.l, ...vals, '?']];
const res = m === 'somme' ? tot : m === 'moyenne' ? tot / n : vals[j] / tot;
const H1 = { somme: 'La fonction SOMME additionne le contenu de toutes les cellules de la plage indiquée.', moyenne: 'La fonction MOYENNE additionne le contenu des cellules de la plage, puis divise par le nombre de cellules.', freq: 'Le signe / indique une division : remplace le nom de chaque cellule par son contenu.' };
const H2 = { somme: `La plage contient les $${n}$ cellules de ${col(0)}2 à ${col(n - 1)}2.`, moyenne: `La plage contient $${n}$ cellules : leur somme sera divisée par $${n}$.`, freq: `${cj}2 contient l'effectif de « ${cats[j]} », et ${T}2 l'effectif total.` };
const sol = m === 'somme' ? `La formule additionne les cellules de la plage ${r2} : $${vals.join(' + ')} = ${tot}$.`
: m === 'moyenne' ? `La formule calcule la moyenne des cellules de la plage ${r2}.\n**Étape 1** : somme : $${vals.join(' + ')} = ${tot}$.\n**Étape 2** : $${tot} \\div ${n} = ${N(res)}$.`
: `La formule divise le contenu de ${cj}2 par celui de ${T}2 : $${vals[j]} \\div ${tot} = ${N(res)}$.`;
return this._h5_q({
title: "Tableur : prévoir le résultat d'une formule",
statement: `Une feuille de tableur contient ${c.t}.\n\n${sheet(rows)}\n\nOn saisit en ${cell} la formule \`${f}\`.\n**Quel nombre s'affiche alors dans la cellule ${cell} ?**`,
answer: this._h5_a(res),
hint1: H1[m],
hint2: H2[m],
solution: `${sol}\n**Conclusion** : la cellule ${cell} affiche $${N(res)}$.`,
_v: { k: '5D1.tv', m, L: vals, j }
});
}
if (fam === 'moyenne_decalage') {
const c = this.randChoice([
{ d: (n, m) => `Un professeur a corrigé $${n}$ copies : la moyenne des notes est de $${m}$ sur $20$.`, a: (s, d) => s > 0 ? `Il ajoute $${d}$ point${d > 1 ? 's' : ''} à chaque copie, et aucune note ne dépasse alors $20$.` : `À cause d'une erreur de barème, il retire $${d}$ point${d > 1 ? 's' : ''} à chaque copie.`, w: 'la nouvelle moyenne des notes', u: '' },
{ d: (n, m) => `Sur $${n}$ jours, la température moyenne relevée par une station est de $${m}$ °C.`, a: (s, d) => s > 0 ? `On découvre que le thermomètre affichait $${d}$ °C de moins que la température réelle.` : `On découvre que le thermomètre affichait $${d}$ °C de plus que la température réelle.`, w: 'la température moyenne réelle', u: ' °C' },
{ d: (n, m) => `Lors d'une course, $${n}$ coureurs ont réalisé un temps moyen de $${m}$ minutes.`, a: (s, d) => s > 0 ? `Une erreur de chronomètre oblige à ajouter $${d}$ minute${d > 1 ? 's' : ''} à chaque temps.` : `Une erreur de chronomètre oblige à retirer $${d}$ minute${d > 1 ? 's' : ''} à chaque temps.`, w: 'le nouveau temps moyen', u: ' minutes' }
]);
const n = R(20, 30), m = R(20, 30) / 2, d = R(1, 3), s = this.randChoice([1, -1]), nv = m + s * d;
return this._h5_q({
title: 'Défi : effet d\'un décalage sur la moyenne',
statement: `${c.d(n, N(m))} ${c.a(s, d)}\n**${c.w.startsWith('le ') ? 'Quel' : 'Quelle'} est ${c.w} ?**`,
answer: this._h5_a(nv),
hint1: 'Imagine que la même quantité soit ajoutée (ou retirée) à chaque valeur : de combien la somme change-t-elle ?',
hint2: `Si chacune des $${n}$ valeurs change de la même quantité, la somme change de $${n}$ fois cette quantité.`,
solution: `**Étape 1** : somme des valeurs avant la correction : $${N(m)} \\times ${n} = ${N(m * n)}$.\n**Étape 2** : la somme change de $${n} \\times ${d} = ${n * d}$ : elle devient $${N(m * n)} ${s > 0 ? '+' : '-'} ${n * d} = ${N(m * n + s * n * d)}$.\n**Étape 3** : $${N(m * n + s * n * d)} \\div ${n} = ${N(nv)}$.\n**Conclusion** : la moyenne ${s > 0 ? 'augmente' : 'diminue'} de la même quantité que chaque valeur, elle vaut $${N(nv)}$${c.u}.`,
_v: { k: '5D1.dec', m, s, d }
});
}
if (fam === 'trompeur') {
if (Math.random() < 0.7) {
const c = this.randChoice([
{ a: 'Marque A', b: 'Marque B', v: 'vend', dp: "d'articles", u: 'articles', yl: 'Articles vendus' },
{ a: 'Ville A', b: 'Ville B', v: 'compte', dp: "d'habitants", u: 'habitants', yl: 'Habitants' },
{ a: 'Club A', b: 'Club B', v: 'compte', dp: "d'adhérents", u: 'adhérents', yl: 'Adhérents' },
{ a: 'Site A', b: 'Site B', v: 'reçoit', dp: 'de visites', u: 'visites', yl: 'Visites' },
{ a: 'Magasin A', b: 'Magasin B', v: 'accueille', dp: 'de clients', u: 'clients', yl: 'Clients' }
]);
const g = this.randChoice([5, 10, 20, 50]), a = R(1, 2), k = R(2, 4), y0 = g * R(10, 40), A = y0 + g * a, B = y0 + g * a * k, d = B - A;
const fig = this._h5_bars([c.a, c.b], [A, B], g, c.yl, y0);
return this._h5_mcq({
title: 'Lecture critique : un diagramme trompeur',
statement: `Une affiche présente ce diagramme et affirme : « ${c.b} ${c.v} ${k} fois plus ${c.dp} que ${c.a} ! »\n**En lisant attentivement le diagramme, que peut-on répondre ?**\n${fig}`,
hint1: "Regarde où commence la graduation de l'axe vertical : les hauteurs des barres sont-elles proportionnelles aux valeurs ?",
hint2: "Lis les deux valeurs sur l'axe vertical et compare-les par le calcul, plutôt que de comparer les hauteurs des barres.",
solution: `L'axe vertical commence à $${N(y0)}$ et non à $0$ : les hauteurs des barres ne sont donc pas proportionnelles aux valeurs.\nValeurs lues : ${c.a} : $${N(A)}$ ; ${c.b} : $${N(B)}$. Écart : $${N(B)} - ${N(A)} = ${N(d)}$.\nOr $${k} \\times ${N(A)} = ${N(k * A)}$ : pour avoir ${k} fois plus ${c.dp}, ${c.b} devrait atteindre $${N(k * A)}$, et on lit seulement $${N(B)}$.\n**Conclusion** : l'affirmation est fausse, ${c.b} n'a que $${N(d)}$ ${c.u} de plus que ${c.a}.`,
_v: { k: '5D1.tr', a: c.a, b: c.b, u: c.u, y0, g, h: a, r: k }
}, `C'est faux : ${c.b} n'a que ${d} ${c.u} de plus que ${c.a}, car l'axe vertical ne part pas de 0.`, [
`C'est vrai : la barre de ${c.b} est ${k} fois plus haute que celle de ${c.a}.`,
`C'est vrai : ${c.b} a ${d} ${c.u} de plus que ${c.a}, donc ${k} fois plus.`,
`C'est faux : ${c.a} a plus ${c.dp} que ${c.b}.`
]);
}
const c = this.randChoice([
{ t: 'le sport préféré des élèves', cats: ['Football', 'Natation', 'Danse'] },
{ t: 'le moyen de transport des élèves', cats: ['Bus', 'Vélo', 'Marche'] },
{ t: 'les dépenses d\'un club', cats: ['Matériel', 'Transport', 'Repas'] },
{ t: 'le genre de film préféré', cats: ['Comédie', 'Action', 'Animation'] }
]);
const p1 = 5 * R(3, 8), p2 = 5 * R(3, 8), rest = 100 - p1 - p2, juste = Math.random() < 0.35, p3 = juste ? rest : rest + 5 * R(2, 4), S = p1 + p2 + p3;
const good = juste ? 'Aucune erreur : la somme des pourcentages vaut bien 100 %.' : `Il y a une erreur : la somme des pourcentages vaut ${S} %, pas 100 %.`;
const bad = juste ? ['Il y a une erreur : la somme des pourcentages dépasse 100 %.', 'Il y a une erreur : les trois pourcentages devraient être égaux.', 'Il y a une erreur : un diagramme circulaire ne peut pas afficher de pourcentages.']
: ['Aucune erreur : chaque pourcentage est inférieur à 100 %.', 'Aucune erreur : la somme des pourcentages vaut bien 100 %.', 'Il y a une erreur : un diagramme circulaire ne peut pas afficher de pourcentages.'];
return this._h5_mcq({
title: 'Lecture critique : un diagramme circulaire',
statement: `La légende d'un diagramme circulaire sur ${c.t} indique : ${c.cats[0]} $${p1}$ %, ${c.cats[1]} $${p2}$ %, ${c.cats[2]} $${p3}$ %.\n**Que peut-on dire de ce diagramme ?**`,
hint1: 'Que vaut toujours la somme des pourcentages qui représentent les parts d\'un tout ?',
hint2: 'Additionne les pourcentages de la légende, puis compare le résultat au total attendu pour le disque entier.',
solution: `Somme des pourcentages : $${p1} + ${p2} + ${p3} = ${S}$ %.\nUn disque entier représente $100$ % de l'effectif : ${juste ? "c'est bien le cas ici, le diagramme est cohérent" : 'ce diagramme contient donc une erreur'}.\n**Conclusion** : ${juste ? 'aucune erreur sur les pourcentages' : "il y a une erreur, la somme n'est pas égale à $100$ %"}.`,
_v: { k: '5D1.tp', p: [p1, p2, p3] }
}, good, bad);
}
if (fam === 'moyenne_ponderee' && Math.random() < 0.5) {
const vals = this.shuffle([8, 10, 12, 14, 15, 16, 18]).slice(0, 4).sort((a, b) => a - b), eff = vals.map(() => R(1, 9));
const n = eff.reduce((a, b) => a + b, 0), s = vals.reduce((a, v, i) => a + v * eff[i], 0), m = s / n, ok = Math.abs(m * 10 - Math.round(m * 10)) < 1e-9;
const tab = `| Note | ${vals.map(v => `$${v}$`).join(' | ')} |\n|:-:|${vals.map(() => ':-:').join('|')}|\n| Effectif | ${eff.map(v => `$${v}$`).join(' | ')} |`;
return this._h5_q({
title: 'Pour aller plus loin : moyenne avec des effectifs',
statement: `**Pour aller plus loin** (moyenne pondérée, étudiée en 4e). Voici les notes (sur 20) obtenues par un groupe d'élèves :\n\n${tab}\n\n**Quelle est la moyenne du groupe${ok ? '' : ' (arrondie au dixième)'} ?**`,
answer: this._h5_a(Math.round(m * 10) / 10),
hint1: 'Multiplie chaque note par son effectif, additionne ces produits, puis divise par l\'effectif total (et non par le nombre de colonnes).',
hint2: MOYP,
solution: `**Étape 1** : somme des produits : $${vals.map((v, i) => `${v} \\times ${eff[i]}`).join(' + ')} = ${s}$.\n**Étape 2** : effectif total : $${eff.join(' + ')} = ${n}$.\n**Étape 3** : $${s} \\div ${n} ${ok ? '=' : '\\approx'} ${N(Math.round(m * 10) / 10)}$.\n**Conclusion** : la moyenne est ${ok ? '' : 'environ '}$${N(Math.round(m * 10) / 10)}$.`,
_v: { k: '5D1.moyE', vals, eff }
});
}
if (fam === 'freq_manquante') {
const p = [R(1, 6) * 5, R(1, 6) * 5, R(1, 5) * 5]; const rest = 100 - p.reduce((a, b) => a + b, 0);
const n = this.randChoice([20, 40, 60, 80, 200]);
return this._h5_q({
title: 'Fréquence manquante puis effectif',
statement: `Dans une enquête auprès de $${n}$ élèves sur leur activité du mercredi, les fréquences sont : sport $${p[0]}$ %, musique $${p[1]}$ %, lecture $${p[2]}$ %, et le reste a choisi « jeux vidéo ».\n**Combien d'élèves ont choisi « jeux vidéo » ?**`,
answer: this._h5_a(n * rest / 100),
hint1: 'Trouve d\'abord la fréquence (en %) de la catégorie manquante, puis applique-la à l\'effectif total.',
hint2: "La somme des fréquences vaut $100$ %. **Effectif** $=$ fréquence $\\times$ effectif total.",
solution: `**Étape 1** : fréquence « jeux vidéo » : $100 - ${p[0]} - ${p[1]} - ${p[2]} = ${rest}$ %.\n**Étape 2** : $${n} \\times \\dfrac{${rest}}{100} = ${N(n * rest / 100)}$.\n**Conclusion** : $${N(n * rest / 100)}$ élèves.`,
_v: { k: '5D1.fm', p, n }
});
}
if (fam === 'note_manquante') {
const n = R(3, 5); let L, x, m;
do { L = Array.from({ length: n }, () => R(6, 18)); m = R(10, 15); x = m * (n + 1) - L.reduce((a, b) => a + b, 0); } while (x < 0 || x > 20);
return this._h5_q({
title: 'Défi : quelle note pour atteindre une moyenne ?',
statement: `Hugo a obtenu les notes (sur 20) : $${L.join(' \\; ; \\; ')}$. Il lui reste un contrôle.\n**Quelle note doit-il obtenir pour avoir exactement $${m}$ de moyenne sur l'ensemble de ses ${n + 1} notes ?**`,
answer: String(x),
hint1: 'Quelle doit être la somme de toutes les notes pour que la moyenne soit celle demandée ? Compare avec la somme des notes déjà obtenues.',
hint2: MOY + " Donc somme des valeurs $=$ moyenne $\\times$ nombre de valeurs.",
solution: `**Étape 1** : somme nécessaire : $${m} \\times ${n + 1} = ${m * (n + 1)}$.\n**Étape 2** : somme actuelle : $${L.join(' + ')} = ${L.reduce((a, b) => a + b, 0)}$.\n**Étape 3** : note manquante : $${m * (n + 1)} - ${L.reduce((a, b) => a + b, 0)} = ${x}$.\n**Conclusion** : il doit obtenir $${x}$.`,
_v: { k: '5D1.nm', L, m }
});
}
let n1, n2, m1, m2;
do { n1 = R(10, 16); n2 = R(10, 16); m1 = R(18, 30) / 2; m2 = R(18, 30) / 2; } while (n1 === n2 || m1 === m2);
const M = (n1 * m1 + n2 * m2) / (n1 + n2);
return this._h5_q({
title: 'Pour aller plus loin : moyenne de deux groupes',
statement: `**Pour aller plus loin** (moyenne pondérée, étudiée en 4e). Dans un contrôle, les $${n1}$ filles d'une classe ont obtenu $${N(m1)}$ de moyenne et les $${n2}$ garçons $${N(m2)}$ de moyenne.\n**Quelle est la moyenne de la classe entière, arrondie au dixième ?**`,
answer: this._h5_a(Math.round(M * 10) / 10),
hint1: 'Attention : la moyenne de la classe n\'est pas forcément la moyenne des deux moyennes. Retrouve d\'abord la somme des notes de chaque groupe.',
hint2: MOYP + " Somme des notes d'un groupe $=$ moyenne $\\times$ effectif.",
solution: `**Étape 1** : somme des notes des filles : $${n1} \\times ${N(m1)} = ${N(n1 * m1)}$ ; des garçons : $${n2} \\times ${N(m2)} = ${N(n2 * m2)}$.\n**Étape 2** : somme totale : $${N(n1 * m1 + n2 * m2)}$ pour $${n1 + n2}$ élèves.\n**Étape 3** : $${N(n1 * m1 + n2 * m2)} \\div ${n1 + n2} ${Math.abs(M * 10 - Math.round(M * 10)) < 1e-9 ? '=' : '\\approx'} ${N(Math.round(M * 10) / 10)}$.\n**Conclusion** : la moyenne de la classe est ${Math.abs(M * 10 - Math.round(M * 10)) < 1e-9 ? '' : 'environ '}$${N(Math.round(M * 10) / 10)}$.`,
_v: { k: '5D1.mg', n1, n2, m1, m2 }
});
},
_h5_cfg5D2() {
const EQ = "**Équiprobabilité** : lorsque toutes les issues ont la même chance de se produire, $P(\\text{événement}) = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre d'issues possibles}}$.";
return {
old: [0, 2, 0, 0],
h1: [
[/dé à/, "Compte le nombre de faces du dé, puis le nombre de faces qui conviennent."],
[/carte rouge/, "Combien de cartes rouges compte un jeu de 32 cartes ?"],
[/supérieur ou égal/, "Écris la liste des résultats qui conviennent, puis compte-les."],
[/multiple/, "Écris la liste des multiples qui figurent parmi les issues possibles, puis compte-les."],
[/nombre pair/, "Écris la liste des faces paires, puis compte-les."],
[/pourcentage sur/, "Écris la probabilité sous forme de fraction, puis transforme-la en fraction de dénominateur 100."],
[/nombre premier/, "Liste les nombres premiers parmi les numéros (rappel : 1 n'est pas premier)."],
[/pourcentage dans une urne/, "Écris la probabilité sous forme de fraction, puis transforme-la en fraction de dénominateur 100."],
[/Roue de loterie/, "Compte les secteurs gagnants et le nombre total de secteurs, puis simplifie la fraction."],
[/dodécaèdre|Multiple sur/, "Écris la liste des multiples parmi les numéros des faces, puis compte-les."],
[/Dé à # faces|Défi : Dé/, "Compte les issues favorables (les nombres qui conviennent) sur le nombre total de faces."]
],
h2def: [EQ, EQ, EQ, EQ],
f: {
1: ['echelle', 'nb_issues', 'urne_simple', 'de_n', 'de_n', 'cartes', 'certain_impossible'],
2: ['mot_lettres', 'urne_couleurs', 'issues_favorables'],
3: ['de_deux_conditions', 'comparer_urnes', 'roue_restant', 'tombola_perdants', 'pari_compare', 'intervalle_entiers'],
4: ['urne_ajout', 'proba_inverse', 'deux_conditions', 'de_defi', 'dode_defi']
}
};
},
_h5_gen5D2(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x), F = (n, d) => this._h5_fr(n, d);
const FT = (n, d) => { const [a, b] = this.simplifyFraction(n, d); return b === 1 ? String(a) : F(a, b); };
const EQ = "**Équiprobabilité** : lorsque toutes les issues ont la même chance de se produire, $P(\\text{événement}) = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre d'issues possibles}}$.";
if (fam === 'echelle') {
const CAT = ['Impossible', 'Peu probable', 'Une chance sur deux', 'Très probable', 'Certain'];
const k = R(0, 4), sac = Math.random() < 0.5;
let ev, fav, tot, ctx;
if (sac) {
tot = k === 2 ? 2 * R(5, 20) : R(10, 40);
const few = R(1, Math.floor(tot / 8));
fav = [0, few, tot / 2, tot - few, tot][k];
const [c1, c2] = this.randChoice([['rouges', 'bleues'], ['vertes', 'jaunes'], ['blanches', 'noires']]);
ctx = fav === 0 ? `Un sac contient $${tot}$ boules ${c2}.` : fav === tot ? `Un sac contient $${tot}$ boules ${c1}.` : `Un sac contient $${fav}$ boule${fav > 1 ? 's' : ''} ${fav > 1 ? c1 : c1.slice(0, -1)} et $${tot - fav}$ boule${tot - fav > 1 ? 's' : ''} ${tot - fav > 1 ? c2 : c2.slice(0, -1)}, indiscernables au toucher.`;
ev = `tirer au hasard une boule ${c1.slice(0, -1)}`;
} else {
tot = k === 1 || k === 3 ? this.randChoice([8, 10, 12, 20]) : this.randChoice([6, 8, 10, 12, 20]);
const f = R(1, tot), s = tot / 2;
ctx = `On lance un dé équilibré à $${tot}$ faces numérotées de 1 à $${tot}$.`;
[ev, fav] = [
this.randChoice([[`obtenir $${tot + R(1, 5)}$`, 0], ['obtenir $0$', 0], [`obtenir un nombre strictement supérieur à $${tot}$`, 0]]),
[`obtenir $${f}$`, 1],
this.randChoice([['obtenir un nombre pair', s], ['obtenir un nombre impair', s], [`obtenir un nombre strictement supérieur à $${s}$`, s], [`obtenir un nombre inférieur ou égal à $${s}$`, s]]),
[`obtenir un nombre différent de $${f}$`, tot - 1],
this.randChoice([[`obtenir un nombre inférieur ou égal à $${tot}$`, tot], ['obtenir un nombre entier', tot]])
][k];
}
const dist = CAT.map((c, i) => [c, Math.abs(i - k) + Math.random() / 2]).filter(x => x[0] !== CAT[k]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
return this._h5_mcq({
title: 'Placer un événement sur l\'échelle des probabilités',
statement: `${ctx}\nOn considère l'événement : « ${ev} ».\n**Où se place-t-il sur l'échelle des probabilités ?**`,
hint1: 'Compare le nombre de cas favorables au nombre total de cas : aucun, peu, la moitié, presque tous, tous ?',
hint2: "**Échelle des probabilités** : de 0 (impossible) à 1 (certain) ; $\\frac{1}{2}$ correspond à « une chance sur deux ». Plus la probabilité est proche de 1, plus l'événement a de chances de se produire.",
solution: `Il y a $${tot}$ issues, supposées équiprobables, dont $${fav}$ réalise${fav > 1 ? 'nt' : ''} l'événement : $P = ${fav === 0 ? '0' : fav === tot ? '1' : `\\dfrac{${fav}}{${tot}}`}$${k === 2 ? ` $= \\dfrac{1}{2}$` : ''}.\n${k === 0 ? 'Aucune issue ne convient : la probabilité est 0' : k === 4 ? 'Toutes les issues conviennent : la probabilité est 1' : k === 2 ? 'La moitié des issues conviennent' : k === 1 ? 'Très peu d\'issues conviennent : la probabilité est proche de 0' : 'Presque toutes les issues conviennent : la probabilité est proche de 1'}.\n**Conclusion** : ${CAT[k].toLowerCase()}.`,
_v: { k: '5D2.ech2', fav, tot }
}, CAT[k], dist.slice(0, 3));
}
if (fam === 'certain_impossible') {
const f = this.randChoice([0, 0, 0, 1, 1, 2, 2]), certain = f === 1, mot = certain ? 'certain' : 'impossible', ECH = "L'**échelle des probabilités** va de $0$ (impossible) à $1$ (certain) : plus un événement a de chances de se réaliser, plus sa probabilité est proche de $1$.";
const fin = (o, rep, L) => this._h5_q(Object.assign(o, { answer: rep, fautes: L.filter(([x], i) => x !== rep && L.findIndex(([y]) => y === x) === i).map(([a, m]) => ({ a, m })), _v: { k: '5D2.cert', f: 1 } }));
const c = this.randChoice([0, 0, 1, 1, 2, 2]), n = this.randChoice([6, 8, 10, 12, 20]), a = c ? R(11, 40) : 1, b = a + n - 1, objet = c ? 'tickets' : 'faces';
const lieu = c ? `Une boîte contient $${n}$ tickets identiques, numérotés de $${a}$ à $${b}$. On tire un ticket au hasard et on lit son numéro.` : `On lance un dé équilibré à $${n}$ faces numérotées de $1$ à $${n}$.`;
const r = R(2, 9), bl = this.randInt(2, 9, [r]), ve = this.randInt(2, 9, [r, bl]), S = (x, s) => `$${x}$ boules ${s}`;
if (f === 0) {
const k = this.randChoice([0, 1, 2, 2]), sac = c === 2, T = sac ? r + bl : n;
const [ev, fav] = this.randChoice(sac
? [[['de tirer une boule verte', 0], ['de tirer une boule qui n\'est ni rouge ni bleue', 0]], [['de tirer une boule rouge ou bleue', T], ['de tirer une boule qui n\'est pas verte', T]], [['de tirer une boule rouge', r], ['de tirer une boule qui n\'est pas rouge', bl]]][k]
: [[[`d'obtenir $${b + R(1, 4)}$`, 0], [`d'obtenir un nombre strictement supérieur à $${b}$`, 0], [`d'obtenir un nombre strictement inférieur à $${a}$`, 0]],
[[`d'obtenir un nombre inférieur ou égal à $${b}$`, n], [`d'obtenir un nombre strictement supérieur à $${a - 1}$`, n], [`d'obtenir un nombre supérieur ou égal à $${a}$`, n]],
[[`d'obtenir un nombre strictement supérieur à $${b - 1}$`, 1], [`d'obtenir un nombre inférieur ou égal à $${a}$`, 1], [`d'obtenir un nombre strictement inférieur à $${b}$`, n - 1], [`d'obtenir un nombre strictement supérieur à $${a}$`, n - 1]]][k]);
const Fr = (x) => this.fracAnswer(x, T), rep = k === 0 ? '0' : k === 1 ? '1' : Fr(fav);
return fin({
title: 'Événement certain ou impossible',
statement: `${sac ? `Un sac contient ${S(r, 'rouges')} et ${S(bl, 'bleues')}, indiscernables au toucher. On tire une boule au hasard.` : lieu}\n**Quelle est la probabilité ${ev} ?** *(Donner un nombre entier ou une fraction.)*`,
hint1: 'Écris la liste des issues qui conviennent : toutes, quelques-unes ou aucune ?', hint2: ECH,
solution: `**Étape 1** : on suppose que les $${T}$ ${sac ? 'boules' : objet} ont ${c === 1 ? 'tous' : 'toutes'} la même chance de sortir.\n**Étape 2** : ${k === 0 ? 'aucune issue ne convient' : k === 1 ? 'toutes les issues conviennent' : `$${fav}$ ${fav > 1 ? 'issues conviennent' : 'issue convient'} sur $${T}$`}.\n**Conclusion** : ${k === 2 ? `$P = ${F(fav, T)}${this.gcd(fav, T) > 1 ? ` = ${FT(fav, T)}` : ''}$. L'événement n'est ni certain ni impossible` : `$P = ${rep}$. L'événement est ${k ? 'certain' : 'impossible'}`}.`
}, rep, [
['0', '$0$, c\'est pour un événement qui ne se réalise **jamais**. Est-ce le cas ici ?'], ['1', '$1$, c\'est pour un événement qui se réalise **toujours**. Est-ce le cas ici ?'],
...(k === 2 ? [[Fr(T - fav), 'C\'est la probabilité de tout ce qui **ne convient pas**. Relis bien l\'événement demandé.']] : []),
[Fr(1), 'C\'est la probabilité d\'une seule issue. Combien d\'issues conviennent ?'], [String(T), `C'est le nombre total ${sac ? 'de boules' : `de ${objet}`}. Une probabilité est toujours comprise entre $0$ et $1$.`],
['1/2', '$\\dfrac{1}{2}$, c\'est une chance sur deux. Écris la liste des issues qui conviennent.']
]);
}
if (c === 2) {
if (bl + ve === r || r + bl === ve) return this._h5_gen5D2(t, fam);
const non = !certain && Math.random() < 0.5, rep = certain ? bl + ve : r + bl;
return fin({
title: `Événement ${mot}`,
statement: `Un sac contient ${S(r, 'rouges')}, ${S(bl, 'bleues')} et ${S(ve, 'vertes')}. On enlève des boules, puis on en tire une au hasard parmi celles qui restent. On veut que l'événement « ${certain ? 'tirer une boule rouge' : non ? 'tirer une boule qui n\'est pas verte' : 'tirer une boule rouge ou bleue'} » soit **${mot}**.\n**Combien de boules faut-il enlever, au minimum ?**`,
hint1: certain ? 'Un événement certain se réalise à chaque fois. Quelles boules pourraient l\'empêcher de se réaliser ?' : 'Un événement impossible ne se réalise jamais. Quelles boules peuvent encore le réaliser ?',
hint2: `Imagine le sac une fois les boules enlevées : il ne doit plus contenir que des boules ${certain ? 'qui réalisent' : 'qui ne réalisent pas'} l'événement.`,
solution: `L'événement est ${mot} si ${certain ? 'toutes les boules du sac sont rouges' : 'le sac ne contient plus aucune boule rouge ni aucune boule bleue'}. Il faut donc enlever les $${certain ? bl : r}$ boules ${certain ? 'bleues' : 'rouges'} et les $${certain ? ve : bl}$ boules ${certain ? 'vertes' : 'bleues'}.\n**Conclusion** : $${certain ? `${bl} + ${ve}` : `${r} + ${bl}`} = ${rep}$ boules.`
}, String(rep), [
[String(certain ? r : ve), 'Ce sont des boules que l\'on peut garder dans le sac. Lesquelles gênent ?'],
[String(r + bl + ve), 'Si l\'on enlève toutes les boules, on ne peut plus rien tirer. Lesquelles peut-on garder ?'],
...(certain ? [bl, ve] : [r, bl]).map((x) => [String(x), `Tu as enlevé une seule couleur. Avec les boules qui restent, l'événement est-il vraiment ${mot} ?`])
]);
}
const haut = !c || Math.random() < 0.5, large = Math.random() < 0.5, bout = haut ? b : a, pas = haut ? 1 : -1, k = large ? bout : bout + pas, court = k - pas;
const dit = `${large === certain ? '' : 'strictement '}${haut === certain ? 'inférieur' : 'supérieur'}${large === certain ? ' ou égal' : ''}`;
return fin({
title: `Événement ${mot}`,
statement: `${lieu}\nL'événement « obtenir un nombre ${dit} à $k$ » est **${mot}**.\n**Quel est le plus ${haut ? 'petit' : 'grand'} nombre entier $k$ possible ?**`,
hint1: `${certain ? 'Tous les numéros doivent réaliser l\'événement' : 'Aucun numéro ne doit réaliser l\'événement'}. Quel est le numéro qui risque le plus de poser problème ?`,
hint2: `Essaie plusieurs valeurs de $k$ proches du plus ${haut ? 'grand' : 'petit'} numéro. Pour chacune, regarde si ce numéro réalise l'événement.`,
solution: `Les numéros vont de $${a}$ à $${b}$. ${certain ? `Tous doivent être ${large ? dit.replace('r ou égal', 'rs ou égaux') : `${dit}s`} à $k$, même $${bout}$` : `Aucun ne doit être ${dit} à $k$, pas même $${bout}$`}.\n• Avec $k = ${court}$, le numéro $${bout}$ ${certain ? 'ne convient pas' : 'convient'} : l'événement n'est pas ${mot}.\n• Avec $k = ${k}$, ${certain ? 'tous les numéros conviennent' : 'aucun numéro ne convient'} : l'événement est ${mot}.\n**Conclusion** : $k = ${k}$.`
}, String(k), [
[String(court), `Avec cette valeur, il y a un numéro qui ${certain ? 'ne réalise pas' : 'réalise encore'} l'événement. Lequel ? Relis « ${dit} ».`],
[String(haut ? a : b), 'Avec cette valeur, regarde les autres numéros un par un. Que devient l\'événement ?'],
[String(k + pas), `L'événement est bien ${mot}, mais on demande le plus ${haut ? 'petit' : 'grand'} nombre entier possible.`],
...(n !== b ? [[String(n), 'C\'est le nombre de tickets. On demande un nombre à comparer aux numéros écrits dessus.']] : [])
]);
}
if (fam === 'de_n') {
const n = this.randChoice([4, 6, 8, 10, 12, 20]), ty = this.randChoice(['face', this.randChoice(['pair', 'impair']), 'multiple', 'sup_eg', 'sup', 'inf_eg', 'inf', 'diff', 'ou']);
const FR = (a, b) => { const [p, q] = this.simplifyFraction(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
let txt, test, near = null, m = 0, s = 0;
if (ty === 'face') { s = R(1, n); txt = `obtenir la face $${s}$`; test = x => x === s; }
else if (ty === 'pair') { txt = 'obtenir un nombre pair'; test = x => x % 2 === 0; }
else if (ty === 'multiple') { m = this.randChoice([3, 4, 5].filter(d => d < n)); txt = `obtenir un multiple de $${m}$`; test = x => x % m === 0; }
else if (ty === 'impair') { txt = 'obtenir un nombre impair'; test = x => x % 2 === 1; }
else if (ty === 'diff') { s = R(1, n); txt = `obtenir un nombre différent de $${s}$`; test = x => x !== s; }
else if (ty === 'ou') { s = R(1, n - 1); m = R(s + 1, n); txt = `obtenir $${s}$ ou $${m}$`; test = x => x === s || x === m; }
else if (ty === 'inf') { s = R(2, n); txt = `obtenir un nombre strictement inférieur à $${s}$`; test = x => x < s; near = FR(s, n); }
else if (ty === 'sup_eg') { s = R(2, n); txt = `obtenir un nombre supérieur ou égal à $${s}$`; test = x => x >= s; near = FR(n - s, n); }
else if (ty === 'sup') { s = R(1, n - 1); txt = `obtenir un nombre strictement supérieur à $${s}$`; test = x => x > s; near = FR(n - s + 1, n); }
else { s = R(1, n - 1); txt = `obtenir un nombre inférieur ou égal à $${s}$`; test = x => x <= s; near = FR(s - 1, n); }
const L = []; for (let x = 1; x <= n; x++) if (test(x)) L.push(x);
const fav = L.length, good = FR(fav, n);
const dist = [fav < n ? FR(fav, n - fav) : null, near, FR(n - fav, n), fav > 1 ? FR(1, n) : FR(1, n - 1), FR(fav + 1, n), FR(fav - 1, n), FR(fav - 2, n), FR(1, n - 1)].filter(d => d && d !== good && this._h5_pval(d) > 0 && this._h5_pval(d) < 1);
return this._h5_mcq({
title: `Lancer d'un dé à ${n} faces`,
statement: `On lance un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.\n**Quelle est la probabilité d'${txt} ?**`,
hint1: 'Écris la liste des faces qui conviennent, puis compte-les ; le dénominateur est le nombre total de faces.',
hint2: EQ,
solution: `**Étape 1** : le dé est équilibré : on suppose que les $${n}$ faces ont la même chance d'apparaître.\n**Étape 2** : issues favorables : $${L.join(' ; ')}$, soit $${fav}$ issue${fav > 1 ? 's' : ''}${ty === 'sup_eg' || ty === 'inf_eg' ? ` (la valeur $${s}$ est comprise)` : ty === 'sup' || ty === 'inf' ? ` (la valeur $${s}$ est exclue)` : ''}.\n**Étape 3** : $P = ${F(fav, n)}${this.gcd(fav, n) > 1 ? ` = ${FT(fav, n)}` : ''}$.`,
_v: { k: '5D2.de', n, ty, s, m }
}, good, dist);
}
if (fam === 'cartes') {
const n = this.randChoice([32, 52]), FR = (a, b) => { const [p, q] = this.simplifyFraction(a, b); return `${p}/${q}`; };
const coul = this.randChoice([['cœur', 'rouge'], ['carreau', 'rouge'], ['pique', 'noire'], ['trèfle', 'noire']]);
const val = this.randChoice([['as', 'un as'], ['roi', 'un roi'], ['dame', 'une dame'], ['valet', 'un valet']]);
const E = [[`une carte ${coul[1]}`, n / 2, `il y a deux couleurs ${coul[1]}s sur quatre, soit $${n / 2}$ cartes ${coul[1]}s`],
[`un ${coul[0]}`, n / 4, `chacune des quatre couleurs compte $${n / 4}$ cartes`],
[val[1], 4, `il y a ${val[1]} dans chacune des quatre couleurs, soit $4$ cartes`],
['une figure (valet, dame ou roi)', 12, 'il y a $3$ figures dans chacune des quatre couleurs, soit $12$ figures'],
[`${val[1]} ${coul[1] === 'noire' && !val[1].startsWith('une') ? 'noir' : coul[1]}`, 2, `il y a deux couleurs ${coul[1]}s, donc deux cartes de ce type`],
[`${val[1].replace(/^une? /, val[1].startsWith('une') ? 'la ' : 'le ')} de ${coul[0]}`.replace('le as', 'l\'as'), 1, 'il n\'y a qu\'une seule carte de ce type']];
const [ev0, fav0, why] = this.randChoice(E), neg = Math.random() < 0.3;
const ev = neg ? `ne pas obtenir ${ev0}` : `obtenir ${ev0}`, fav = neg ? n - fav0 : fav0, good = FR(fav, n);
const dist = [FR(fav, n - fav), FR(1, n), FR(fav0, n), FR(fav, 32 + 52 - n), FR(1, 4), FR(1, 2), FR(1, 13)].filter(d => d !== good && this._h5_pval(d) < 1);
return this._h5_mcq({
title: `Tirage d'une carte dans un jeu de ${n} cartes`,
statement: `On tire une carte au hasard dans un jeu de $${n}$ cartes bien mélangé. Il y a quatre couleurs : cœur et carreau (rouges), pique et trèfle (noirs). Dans chaque couleur, on trouve ${n === 32 ? 'le 7, le 8, le 9, le 10' : 'les cartes de 2 à 10'}, le valet, la dame, le roi et l'as.\n**Quelle est la probabilité ${neg ? 'de ' : 'd\''}${ev} ?**`,
hint1: neg ? `Compte d'abord les cartes qui correspondent à « ${ev0} » : celles qui conviennent sont toutes les autres.` : 'Compte les cartes qui conviennent dans le jeu, puis divise par le nombre total de cartes.',
hint2: EQ,
solution: `**Étape 1** : le jeu est bien mélangé : on suppose que les $${n}$ cartes ont la même chance d'être tirées.\n**Étape 2** : pour « ${ev0} », ${why}${neg ? ` ; les cartes qui conviennent sont les autres : $${n} - ${fav0} = ${fav}$` : ''}.\n**Étape 3** : $P = ${F(fav, n)}${this.gcd(fav, n) > 1 ? ` = ${F(...this.simplifyFraction(fav, n))}` : ''}$.`,
_v: { k: '5D2.carte', n, ev }
}, good, dist);
}
if (fam === 'nb_issues') {
const v = this.randChoice([0, 1, 2, 2, 3, 3, 4]), a = R(5, 30), m = R(6, 25), b = a + m - 1, n = v ? R(4, 20) : this.randChoice([4, 6, 8, 10, 12, 20]), w = 'MATHEMATIQUES|CHOCOLAT|BIBLIOTHEQUE|ORDINATEUR|CARAVANE|TOBOGGAN|KANGOUROU|PASTEQUE|TROTTINETTE|ARAIGNEE|PAMPLEMOUSSE|MAMMOUTH|SAUTERELLE|CACAHUETE'.split('|')[R(0, 13)];
const [quoi, nb, ce] = this.randChoice([['un jour de la semaine', 7, 'les sept jours, de lundi à dimanche'], ['un mois de l\'année', 12, 'les douze mois, de janvier à décembre'], ['une lettre de l\'alphabet', 26, 'les $26$ lettres, de A à Z'], ['un jour du mois de novembre', 30, 'les $30$ jours du mois'], ['un jour du mois de mars', 31, 'les $31$ jours du mois'], ['une voyelle de l\'alphabet', 6, 'A, E, I, O, U et Y'], ['un chiffre', 10, 'les chiffres de $0$ à $9$']]);
const C = [[`On lance un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.`, n, `les entiers de 1 à $${n}$`], [`Une roue est partagée en $${n}$ secteurs identiques numérotés. On la fait tourner et on lit le numéro obtenu.`, n, `les $${n}$ secteurs`], [`On tire au hasard une lettre parmi les lettres (avec répétitions) du mot **${w}**, écrites chacune sur un carton.`, w.length, `les $${w.length}$ cartons`], [`Une boîte contient un ticket pour chaque nombre entier de $${a}$ à $${b}$. On tire un ticket au hasard.`, m, `les tickets de $${a}$ à $${b}$, le premier et le dernier compris. Leur nombre est $${b} - ${a} + 1 = ${m}$`], [`On choisit au hasard ${quoi}.`, nb, ce]][v];
return this._h5_q({
title: 'Compter les issues d\'une expérience',
statement: `${C[0]}\n**Combien y a-t-il d'issues possibles ?**`,
answer: String(C[1]),
hint1: v === 2 ? 'Chaque carton est une issue : compte toutes les lettres du mot, même celles qui se répètent.' : v === 3 ? 'Chaque ticket est une issue. Combien y en aurait-il s\'ils étaient numérotés à partir de $1$ ? Lesquels manquent ici ?' : 'Chaque résultat possible de l\'expérience est une issue : compte-les.',
hint2: "**Issue** : résultat possible d'une expérience aléatoire. Un **événement** est un ensemble d'issues.",
solution: `Les issues possibles sont ${C[2]}.\n**Conclusion** : il y a $${C[1]}$ issues.`,
_v: { k: '5D2.iss' }
});
}
if (fam === 'urne_simple' || fam === 'urne_couleurs') {
const r = R(1, 9), b = R(1, 9), v = R(1, 9), tot = r + b + v, not = fam === 'urne_couleurs';
return this._h5_q({
title: not ? 'Urne : probabilité de « ne pas obtenir »' : 'Probabilité dans une urne',
statement: `Un sac contient $${r}$ boule${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''}, $${b}$ boule${b > 1 ? 's' : ''} bleue${b > 1 ? 's' : ''} et $${v}$ boule${v > 1 ? 's' : ''} verte${v > 1 ? 's' : ''}, indiscernables au toucher. On tire une boule au hasard.\n**Quelle est la probabilité d'obtenir ${not ? 'une boule qui n\'est pas rouge' : 'une boule bleue'} ?** (fraction, sous la forme $a/b$)`,
answer: this.fracAnswer(not ? b + v : b, tot),
hint1: not ? 'Compte toutes les boules qui ne sont pas rouges, puis le nombre total de boules.' : 'Compte les boules bleues (issues favorables) et le nombre total de boules (issues possibles).',
hint2: EQ,
solution: `**Étape 1** : les boules sont indiscernables au toucher : on suppose qu'elles ont toutes la même chance d'être tirées. Nombre total de boules : $${r} + ${b} + ${v} = ${tot}$.\n**Étape 2** : issues favorables : $${not ? `${b} + ${v} = ${b + v}` : b}$.\n**Étape 3** : $P = ${F(not ? b + v : b, tot)}${this.gcd(not ? b + v : b, tot) > 1 ? ` = ${FT(not ? b + v : b, tot)}` : ''}$.`,
_v: { k: '5D2.urne', r, b, v, not }
});
}
if (fam === 'mot_lettres') {
const w = this.randChoice(['MATHEMATIQUES', 'PROBABILITE', 'COLLEGE', 'GEOMETRIE', 'FRACTION', 'TRIANGLE', 'PARALLELE', 'CROCODILE', 'PARAPLUIE', 'AQUARIUM', 'ORDINATEUR', 'RECTANGLE', 'TROTTINETTE', 'BIBLIOTHEQUE', 'DINOSAURE', 'EQUATION', 'PAPILLON', 'GUITARE', 'CARAVANE', 'ASTRONAUTE', 'MEDITERRANEE', 'KANGOUROU', 'TELESCOPE', 'BANANE', 'ANNIVERSAIRE', 'TOBOGGAN', 'LIBELLULE', 'POMME', 'CHOCOLAT', 'ACCORDEON']);
const nbL = (l) => [...w].filter((c) => c === l).length, X = [...new Set(w)].filter((l) => nbL(l) > 1), g = X.length ? this.randChoice([0, 0, 1, 2, 2]) : R(0, 1), lettre = g === 2 ? this.randChoice(X) : '', dit = ['une voyelle', 'une consonne', `la lettre ${lettre}`][g];
const L = [...w].filter((c) => (g === 2 ? c === lettre : 'AEIOUY'.includes(c) === (g === 0))), k = L.length;
return this._h5_q({
title: 'Probabilité : lettres d\'un mot',
statement: `Chaque lettre du mot **${w}** est écrite sur un carton. On tire un carton au hasard.\n**Quelle est la probabilité d'obtenir ${dit} ?** (fraction, sous la forme $a/b$)`,
answer: this.fracAnswer(k, w.length),
hint1: `Compte le nombre total de cartons (toutes les lettres, même répétées), puis ${g === 2 ? `le nombre de cartons qui portent ${dit}` : `le nombre de ${dit.slice(4)}s`} (${g === 2 ? 'écris le mot et entoure-les' : 'les voyelles sont A, E, I, O, U, Y'}).`,
hint2: EQ,
solution: `**Étape 1** : le mot compte $${w.length}$ lettres, donc $${w.length}$ issues, que l'on suppose équiprobables.\n**Étape 2** : ${g === 2 ? `${dit} est écrite sur $${k}$ cartons` : `${dit.slice(4)}s : ${L.join(', ')}, soit $${k}$ ${k > 1 ? 'issues favorables' : 'issue favorable'}`}.\n**Étape 3** : $P = ${F(k, w.length)}${this.gcd(k, w.length) > 1 ? ` = ${FT(k, w.length)}` : ''}$.`,
_v: { k: '5D2.mot' }
});
}
if (fam === 'issues_favorables') {
const n = this.randChoice([12, 15, 20, 24]), k = this.randChoice([2, 3, 4, 5]), s = R(k, 7);
const fav = []; for (let i = 1; i <= n; i++) if (i % k === 0 && i > s) fav.push(i);
return this._h5_q({
title: 'Lister les issues favorables',
statement: `On tire au hasard un jeton dans une boîte contenant $${n}$ jetons numérotés de 1 à $${n}$.\nOn considère l'événement $A$ : « le numéro est un multiple de $${k}$ **et** il est strictement supérieur à $${s}$ ».\n**Combien d'issues réalisent l'événement $A$ ?**`,
answer: String(fav.length),
hint1: `Liste d'abord les multiples de $${k}$ jusqu'à $${n}$, puis garde seulement ceux qui sont strictement supérieurs à $${s}$.`,
hint2: "Une issue **réalise** un événement si elle vérifie toutes les conditions de cet événement (« et » : les deux conditions à la fois).",
solution: `Issues réalisant $A$ : ${fav.length ? fav.join(', ') : 'aucune'}.\n**Conclusion** : $${fav.length}$ issue${fav.length > 1 ? 's' : ''}.`,
_v: { k: '5D2.fav', n, kk: k, s }
});
}
if (fam === 'roue_restant') {
const n = this.randChoice([8, 10, 12, 16, 20, 24]), r = R(1, Math.floor(n / 2)), b = R(1, n - r - 1), v = n - r - b;
return this._h5_q({
title: 'Roue de loterie : compter les secteurs',
statement: `Une roue de loterie est partagée en $${n}$ secteurs identiques : $${r}$ secteur${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''}, $${b}$ secteur${b > 1 ? 's' : ''} bleu${b > 1 ? 's' : ''} et les autres verts. On fait tourner la roue.\n**Quelle est la probabilité d'obtenir un secteur vert ?** (fraction, sous la forme $a/b$)`,
answer: this.fracAnswer(v, n),
hint1: 'Commence par trouver combien de secteurs sont verts, puis écris la fraction : secteurs qui conviennent sur nombre total de secteurs.',
hint2: `Pour obtenir le nombre de secteurs verts, retire du total de $${n}$ les secteurs rouges et les secteurs bleus.`,
solution: `**Étape 1** : les secteurs étant identiques, on suppose que chacun a la même chance d'être obtenu.\n**Étape 2** : secteurs verts : $${n} - ${r} - ${b} = ${v}$.\n**Étape 3** : $P = ${F(v, n)}${this.gcd(v, n) > 1 ? ` = ${FT(v, n)}` : ''}$.`,
_v: { k: '5D2.rest', n, r, b }
});
}
if (fam === 'tombola_perdants') {
const tot = this.randChoice([50, 100, 200, 300, 400, 500, 1000]), pct = this.randChoice([2, 4, 5, 10, 12, 15, 20, 25, 30].filter(p => tot * p % 100 === 0));
const G = tot * pct / 100, L = tot - G, pctForm = Math.random() < 0.4;
return this._h5_q({
title: 'Tombola : compter les billets perdants',
statement: `Une tombola comporte $${N(tot)}$ billets, dont $${N(G)}$ billet${G > 1 ? 's' : ''} gagnant${G > 1 ? 's' : ''} ; les autres sont perdants. On choisit un billet au hasard.\n**Quelle est${pctForm ? ', en pourcentage,' : ''} la probabilité que ce billet soit perdant ?** ${pctForm ? '*(Indiquer uniquement le nombre)*' : '(fraction, sous la forme $a/b$)'}`,
answer: pctForm ? String(100 - pct) : this.fracAnswer(L, tot),
hint1: 'Commence par compter les billets perdants : ce sont tous ceux qui ne sont pas gagnants.',
hint2: `Nombre de billets perdants : le total moins les billets gagnants. ${pctForm ? 'Écris ensuite la fraction obtenue avec le dénominateur $100$.' : 'Écris ensuite la fraction (perdants sur total).'}`,
solution: `**Étape 1** : on suppose que chaque billet a la même chance d'être choisi.\n**Étape 2** : billets perdants : $${N(tot)} - ${N(G)} = ${N(L)}$.\n**Étape 3** : ${pctForm ? `$P = ${F(N(L), N(tot))}${tot === 100 ? '' : ` = ${F(100 - pct, 100)}`}$, soit $${100 - pct}\\,\\%$.` : `$P = ${F(N(L), N(tot))}${this.gcd(L, tot) > 1 ? ` = ${FT(L, tot)}` : ''}$.`}`,
_v: { k: '5D2.tomb', tot, G, pctForm }
});
}
if (fam === 'pari_compare') {
const [p1, p2] = this.randChoice([['Lina', 'Hugo'], ['Inès', 'Malik'], ['Sarah', 'Tom'], ['Emma', 'Yanis']]);
const n = this.randChoice([12, 15, 16, 18, 20, 24]), k = this.randChoice([2, 3, 4, 5]);
const M = []; for (let i = k; i <= n; i += k) M.push(i);
const c1 = M.length; let s;
if (Math.random() < 0.3) s = n - c1; else do { s = R(2, n - 2); } while (n - s === c1);
const c2 = n - s, DEUX = 'Les deux ont autant de chances', res = c1 > c2 ? p1 : c2 > c1 ? p2 : DEUX;
return this._h5_mcq({
title: 'Comparer les chances de deux joueurs',
statement: `On tire au hasard une carte parmi $${n}$ cartes numérotées de 1 à $${n}$.\n${p1} gagne si le numéro est un multiple de $${k}$ ; ${p2} gagne si le numéro est strictement supérieur à $${s}$.\n**Qui a le plus de chances de gagner ?**`,
hint1: 'Pour chacun des deux joueurs, compte les numéros qui le font gagner.',
hint2: `Les deux probabilités ont le même dénominateur $${n}$ : il suffit de comparer les nombres d'issues favorables.`,
solution: `**Étape 1** : on suppose que les $${n}$ cartes ont la même chance d'être tirées.\n**Étape 2** : ${p1} gagne avec $${M.join(' ; ')}$, soit $${c1}$ issues : $P = ${F(c1, n)}$.\n**Étape 3** : ${p2} gagne avec les numéros de $${s + 1}$ à $${n}$, soit $${n} - ${s} = ${c2}$ issues : $P = ${F(c2, n)}$.\n**Conclusion** : ${c1 === c2 ? 'les deux ont autant de chances de gagner' : `${res} a le plus de chances de gagner, car $${Math.max(c1, c2)} > ${Math.min(c1, c2)}$`}.`,
_v: { k: '5D2.pari', n, kk: k, s, p1, p2 }
}, res, [p1, p2, DEUX].filter(x => x !== res), 3);
}
if (fam === 'intervalle_entiers') {
const a = R(3, 15), n = R(10, 24), b = a + n - 1, m = this.randChoice([2, 3, 4, 5].filter(d => n % d));
const L = []; for (let x = a; x <= b; x++) if (x % m === 0) L.push(x);
return this._h5_q({
title: 'Nombre choisi entre deux bornes',
statement: `Un logiciel choisit au hasard un nombre entier compris entre $${a}$ et $${b}$, ces deux nombres inclus. Chaque nombre a la même chance d'être choisi.\n**Quelle est la probabilité d'obtenir un multiple de $${m}$ ?** (fraction, sous la forme $a/b$)`,
answer: this.fracAnswer(L.length, n),
hint1: 'Compte d\'abord tous les nombres possibles (attention : les deux bornes sont incluses), puis liste les multiples.',
hint2: `De $${a}$ à $${b}$ inclus, le nombre d'entiers se calcule par $${b} - ${a} + 1$.`,
solution: `**Étape 1** : nombre d'issues : $${b} - ${a} + 1 = ${n}$ (les deux bornes comptent).\n**Étape 2** : multiples de $${m}$ : $${L.join(' ; ')}$, soit $${L.length}$ issue${L.length > 1 ? 's' : ''} favorable${L.length > 1 ? 's' : ''}.\n**Étape 3** : $P = ${F(L.length, n)}${this.gcd(L.length, n) > 1 ? ` = ${FT(L.length, n)}` : ''}$.`,
_v: { k: '5D2.inter', a, b, m }
});
}
if (fam === 'comparer_urnes') {
const egal = Math.random() < 0.2; let a, n, b, m; do { n = R(5, 15); m = R(5, 15); a = R(1, n - 1); b = R(1, m - 1); } while (n === m || egal !== (a * m === b * n));
const res = a * m > b * n ? 'Le sac A' : a * m < b * n ? 'Le sac B' : 'Les deux sacs donnent la même probabilité';
return this._h5_mcq({
title: 'Comparer deux probabilités',
statement: `Le sac A contient $${n}$ boules dont $${a}$ rouge${a > 1 ? 's' : ''} ; le sac B contient $${m}$ boules dont $${b}$ rouge${b > 1 ? 's' : ''}. Dans chaque sac, les boules sont indiscernables au toucher. On tire au hasard une boule dans l'un des sacs et on veut obtenir une boule rouge.\n**Dans quel sac a-t-on le plus de chances de réussir ?**`,
hint1: 'Ce n\'est pas le nombre de boules rouges qui compte, mais la proportion de boules rouges dans chaque sac : calcule les deux probabilités.',
hint2: EQ + ' Pour comparer deux fractions, on peut les écrire avec le même dénominateur ou calculer leurs écritures décimales.',
solution: `On suppose que, dans chaque sac, toutes les boules ont la même chance d'être tirées.\n**Étape 1** : $P_A = ${F(a, n)} ${Number.isInteger(a * 1000 / n) ? '=' : '\\approx'} ${N(Math.round(a / n * 1000) / 1000)}$ et $P_B = ${F(b, m)} ${Number.isInteger(b * 1000 / m) ? '=' : '\\approx'} ${N(Math.round(b / m * 1000) / 1000)}$.\n**Étape 2** : avec le même dénominateur : $${F(a * m, n * m)}$ et $${F(b * n, n * m)}$.\n**Conclusion** : ${a * m === b * n ? 'les deux sacs donnent la même probabilité' : `on a le plus de chances de réussir avec le sac ${res.slice(-1)}`}.`,
_v: { k: '5D2.cmp', a, n, b, m }
}, res, ['Le sac A', 'Le sac B', 'Les deux sacs donnent la même probabilité'].filter(x => x !== res), 3);
}
if (fam === 'urne_ajout') {
const r = R(2, 8), b = r + R(2, 10), half = Math.random() < 0.6;
const add = half ? b - r : (2 * b - r);
return this._h5_q({
title: 'Défi : combien de boules ajouter ?',
statement: `Un sac contient $${r}$ boules rouges et $${b}$ boules bleues, indiscernables au toucher. Avant de tirer une boule au hasard, on ajoute dans le sac uniquement des boules rouges, du même modèle.\n**Combien faut-il en ajouter pour que la probabilité de tirer une boule rouge soit égale à $${half ? F(1, 2) : F(2, 3)}$ ?**`,
answer: String(add),
hint1: half ? 'Pour avoir une chance sur deux, il faut autant de boules rouges que de boules bleues.' : 'Pour avoir une probabilité de deux tiers, il faut deux fois plus de boules rouges que de boules bleues.',
hint2: EQ,
solution: half ? `On suppose que toutes les boules ont la même chance d'être tirées : la probabilité est la proportion de boules rouges.\n**Étape 1** : il faut autant de rouges que de bleues, soit $${b}$ rouges.\n**Étape 2** : $${b} - ${r} = ${add}$ boules à ajouter.\n**Vérification** : $P = ${F(b, 2 * b)} = ${F(1, 2)}$.` : `On suppose que toutes les boules ont la même chance d'être tirées : la probabilité est la proportion de boules rouges.\n**Étape 1** : il faut deux fois plus de rouges que de bleues : $2 \\times ${b} = ${2 * b}$ rouges.\n**Étape 2** : $${2 * b} - ${r} = ${add}$ boules à ajouter.\n**Vérification** : $P = ${F(2 * b, 3 * b)} = ${F(2, 3)}$.`,
_v: { k: '5D2.add', r, b, half }
});
}
if (fam === 'proba_inverse') {
const d = this.randChoice([3, 4, 5, 6, 8]), a = R(1, d - 1), k = R(2, 6), fav = a * k;
const [na, nd] = this.simplifyFraction(a, d);
return this._h5_q({
title: 'Défi : retrouver le nombre total',
statement: `Un sac contient des jetons jaunes et des jetons noirs, indiscernables au toucher ; on tire un jeton au hasard. Il y a $${fav}$ jetons jaunes, et la probabilité de tirer un jeton jaune est $${F(na, nd)}$.\n**Combien y a-t-il de jetons au total dans le sac ?**`,
answer: String(fav * nd / na),
hint1: `La probabilité indique la proportion de jetons jaunes : $${na}$ ${na > 1 ? 'jetons jaunes' : 'jeton jaune'} pour $${nd}$ jetons. Combien de « paquets » de cette taille y a-t-il ?`,
hint2: EQ + ' Donc nombre total $=$ nombre de jetons jaunes $\\div$ probabilité.',
solution: `On suppose que tous les jetons ont la même chance d'être tirés.\n**Étape 1** : $${F(fav, 'N')} = ${F(na, nd)}$, où $N$ est le nombre total de jetons.\n**Étape 2** : $N = ${fav} \\times ${nd} \\div ${na} = ${fav * nd / na}$.\n**Conclusion** : il y a $${fav * nd / na}$ jetons.`,
_v: { k: '5D2.inv', fav, na, nd }
});
}
if (fam === 'de_deux_conditions') return Object.assign(this._h5_old5D2(4), { title: 'Lancer un dé : deux conditions' });
if (fam === 'de_defi' || fam === 'dode_defi') {
const douze = fam === 'dode_defi', n = douze ? 12 : this.randChoice([8, 10, 12]), X = Array.from({ length: n }, (_, i) => i + 1), liste = L => L.map(x => `$${x}$`).join(', ');
let texte, question, test, naifs = [], ici, calcul, forme = '\n*(Donner le résultat sous forme d\'une fraction)*', reponse = null;
if (!douze) {
const v = this.randChoice(n === 8 ? [1, 1, 1, 2, 3, 3, 4, 4, 4] : [1, 2, 3, 4]), ev = this.randChoice(['pair', 'impair', 'sup', 'sup']), a = v === 1 && ev !== 'sup' ? this.randChoice([3, 5]) : R(v === 1 ? 2 : 3, 5);
if (v === 1) {
const Y = X.map(x => (x % a ? x : 2 * x)), k = R(n / 2 - 1, n - 2), dit = y => (ev === 'sup' ? y > k : y % 2 === (ev === 'pair' ? 0 : 1));
texte = `On lance un dé équilibré à $${n}$ faces numérotées de $1$ à $${n}$. Avant le lancer, on a remplacé chaque multiple de $${a}$ par son double.`;
question = `Quelle est la probabilité d'obtenir un nombre ${ev === 'sup' ? `strictement supérieur à $${k}$` : ev} ?`;
test = x => dit(Y[x - 1]); naifs = [dit];
ici = 'Écris la liste des nombres qui figurent vraiment sur les faces, après le remplacement. Un même nombre peut y figurer deux fois.';
calcul = `**Étape 1** : après le remplacement, les faces portent les nombres ${liste(Y)}.\n**Étape 2** : les faces qui conviennent portent ${liste(Y.filter((y, i) => test(i + 1)))}.`;
} else if (v === 2) {
const c = x => (x % a === 0 ? 'rouge' : x % 2 ? 'bleue' : 'blanche'), voulue = this.randChoice(['bleue', 'blanche']);
texte = `On lance un dé équilibré à $${n}$ faces blanches, numérotées de $1$ à $${n}$. Avant le lancer, on a peint en rouge les faces qui portent un multiple de $${a}$. Ensuite, parmi les faces encore blanches, on a peint en bleu celles qui portent un nombre impair.`;
question = `Quelle est la probabilité d'obtenir une face ${voulue} ?`; test = x => c(x) === voulue; naifs = [x => x % 2 === (voulue === 'bleue' ? 1 : 0), x => c(x) === 'rouge'];
ici = 'Suis les deux étapes dans l\'ordre : écris tous les numéros, puis note la couleur de chaque face.';
calcul = `**Étape 1** : ${X.filter(x => c(x) === 'rouge').length > 1 ? 'les faces rouges sont' : 'la seule face rouge est'} ${liste(X.filter(x => c(x) === 'rouge'))} ; les faces bleues sont ${liste(X.filter(x => c(x) === 'bleue'))} ; les autres restent blanches.\n**Étape 2** : les faces ${voulue}s sont ${liste(X.filter(test))}.`;
} else if (v === 4) {
const [k, m] = this.randChoice([[2, 3], [3, 4], [4, 5], [4, 7], [5, 6], [5, 7], [6, 8], [2, 7]].slice(n === 8 ? 1 : 0)), ni = Math.random() < 0.5;
texte = `On lance un dé équilibré à $${n}$ faces numérotées de $1$ à $${n}$.`;
question = ni ? `Quelle est la probabilité d'obtenir un nombre qui n'est ni un multiple de $${k}$ ni un multiple de $${m}$ ?` : `Quelle est la probabilité d'obtenir un multiple de $${k}$ ou un multiple de $${m}$, mais un seul des deux à la fois ?`;
test = x => (ni ? x % k !== 0 && x % m !== 0 : (x % k === 0) !== (x % m === 0)); naifs = [k, m].map(d => x => (x % d === 0) !== ni);
ici = ni ? 'Écris les numéros de toutes les faces, puis barre ceux qui sont dans l\'une des deux tables.' : 'Écris les deux listes de multiples. Que faut-il faire d\'un numéro présent dans les deux listes ?';
calcul = `**Étape 1** : ${[k, m].map(d => `multiples de $${d}$ : ${liste(X.filter(x => x % d === 0))}`).join(' ; ')}.\n**Étape 2** : ${X.filter(test).length > 1 ? 'les faces qui conviennent sont' : 'la seule face qui convient est'} ${liste(X.filter(test))}.`;
} else {
const inf = Math.random() < 0.5, h = inf ? R(3, n) : this.randChoice(X.slice(0, n - 2).filter(x => x !== n / 2)), f = inf ? h - 1 : n - h, mot = inf ? 'inférieur' : 'supérieur', [p, d] = this.simplifyFraction(f, n);
texte = `On lance un dé équilibré à $${n}$ faces numérotées de $1$ à $${n}$. Un numéro caché est écrit sur une carte. La probabilité d'obtenir un nombre strictement ${mot} au numéro caché est $${F(p, d)}$.`;
question = 'Quel est le numéro caché ?'; forme = ''; reponse = String(h);
ici = `Écris d'abord cette probabilité avec le dénominateur $${n}$ : combien de faces conviennent ?`;
calcul = `**Étape 1** : ${d === n ? `la probabilité est $${F(f, n)}$` : `$${F(p, d)} = ${F(f, n)}$`}, donc $${f}$ faces conviennent.\n**Étape 2** : les $${f}$ ${inf ? 'plus petits' : 'plus grands'} numéros sont ${liste(inf ? X.slice(0, f) : X.slice(n - f))}.\n**Conclusion** : le numéro caché est $${h}$. ${inf ? 'Il est juste au-dessus' : 'Il est juste en dessous'}, et il ne compte pas, car « strictement ${mot} » l'exclut.`;
}
} else {
const v = this.randChoice([1, 2, 3, 5, 5]);
texte = 'On lance un dé équilibré à $12$ faces numérotées de $1$ à $12$.';
if (v < 5) {
let k, m, y;
if (v < 3) { [k, m] = this.randChoice([[2, 6], [4, 6], [3, 6], [2, 4], [6, 9], [2, 10], [4, 10], [6, 10], [6, 4], [10, 15], [2, 8], [6, 8], [3, 12], [4, 12], [9, 12], [8, 12]]); y = x => x * k; }
else { [m, k] = this.randChoice([[5, 3], [5, 4], [5, 8], [5, 9], [5, 3], [5, 8], [7, 2], [7, 4], [7, 5], [7, 9], [8, 4], [8, 5], [8, 7], [9, 6], [9, 8], [10, 8], [10, 9]]); y = x => x + k; }
texte += v < 3 ? ` On multiplie le nombre obtenu par $${k}$.` : ` On ajoute $${k}$ au nombre obtenu.`;
question = `Quelle est la probabilité que le résultat soit un multiple de $${m}$ ?`; test = x => y(x) % m === 0; naifs = [x => x % m === 0];
ici = `Ce n'est pas le nombre obtenu qui doit être un multiple de $${m}$, mais le résultat du calcul. Fais ce calcul pour chaque face.`;
calcul = `**Étape 1** : pour les faces de $1$ à $12$, le calcul donne ${liste(X.map(y))}.\n**Étape 2** : le résultat est un multiple de $${m}$ pour ${X.filter(test).length > 1 ? 'les faces' : 'la face'} ${liste(X.filter(test))}.`;
} else {
const [a, b] = this.randChoice([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [4, 6], [2, 7], [3, 7], [3, 8], [5, 6], [2, 9], [4, 9]]), ni = Math.random() < 0.5;
question = ni ? `Quelle est la probabilité d'obtenir un nombre qui n'est ni un multiple de $${a}$ ni un multiple de $${b}$ ?` : `Quelle est la probabilité d'obtenir un multiple de $${a}$ ou un multiple de $${b}$, mais un seul des deux à la fois ?`;
test = x => (ni ? x % a !== 0 && x % b !== 0 : (x % a === 0) !== (x % b === 0)); naifs = [a, b].map(d => x => (x % d === 0) !== ni);
ici = ni ? 'Écris les numéros de toutes les faces, puis barre ceux qui sont dans l\'une des deux tables.' : 'Écris les deux listes de multiples. Que faut-il faire d\'un numéro présent dans les deux listes ?';
calcul = `**Étape 1** : les multiples de $${a}$ sont ${liste(X.filter(x => x % a === 0))} ; les multiples de $${b}$ sont ${liste(X.filter(x => x % b === 0))}.\n**Étape 2** : les faces qui conviennent sont ${liste(X.filter(test))}.`;
}
}
const f = reponse ? 0 : X.filter(test).length;
if (!reponse && (f === 0 || f === n || naifs.some(g => X.filter(g).length === f))) return this._h5_gen5D2(t, fam);
return this._h5_q({
title: douze ? 'Défi : Multiple sur un dodécaèdre (5ème)' : `Défi : Dé à ${n} faces (5ème)`,
statement: `${texte}\n**${question}**${forme}`,
answer: reponse || this.fracAnswer(f, n),
hint1: ici,
hint2: reponse ? 'Range les numéros dans l\'ordre et entoure ceux qui conviennent. Où s\'arrête la partie entourée ?' : 'Compte les faces qui conviennent, une par une, puis compare ce nombre au nombre total de faces du dé.',
solution: `On suppose que toutes les faces ont la même chance d'apparaître.\n${calcul}${reponse ? '' : `\n**Conclusion** : $${f}$ ${f > 1 ? 'faces conviennent' : 'face convient'} sur $${n}$, donc $P = ${F(f, n)}${this.gcd(f, n) > 1 ? ` = ${FT(f, n)}` : ''}$.`}`,
_v: { k: '5D2.defi' }
});
}
const ou = Math.random() < 0.5, [une, objs, e] = this.randChoice([['une carte', 'cartes', 'e'], ['un jeton', 'jetons', ''], ['un ticket', 'tickets', ''], ['une boule', 'boules', 'e']]);
const n = this.randChoice([20, 24, 25, 28, 30, 32, 36, 40, 42, 45, 48, 50]), [k1, k2] = this.randChoice([[2, 3], [2, 5], [3, 4], [3, 5], [2, 7], [4, 5], [4, 6], [5, 6], [6, 9], [6, 8], [3, 7], [4, 10], [4, 7], [6, 10]]);
const fav = []; for (let i = 1; i <= n; i++) if (ou ? (i % k1 === 0 || i % k2 === 0) : (i % k1 === 0 && i % k2 === 0)) fav.push(i);
if (!fav.length || fav.length > 24) return this._h5_gen5D2(t, fam);
return this._h5_q({
title: ou ? 'Défi : événement « ou »' : 'Défi : événement « et »',
statement: `On tire au hasard ${une} parmi $${n}$ ${objs} numéroté${e}s de 1 à $${n}$.\n**Quelle est la probabilité que le numéro soit un multiple de $${k1}$ ${ou ? '**ou**' : '**et**'} un multiple de $${k2}$ ?** (fraction, sous la forme $a/b$)`,
answer: this.fracAnswer(fav.length, n),
hint1: ou ? `Liste les multiples de $${k1}$, puis ajoute les multiples de $${k2}$ qui ne sont pas déjà dans la liste.` : `Liste les multiples de $${k1}$ et garde ceux qui sont aussi multiples de $${k2}$.`,
hint2: ou
? `Ici, il y a $${Math.floor(n / k1)}$ multiples de $${k1}$ entre $1$ et $${n}$ ; ajoute les multiples de $${k2}$ qui ne sont pas multiples de $${k1}$ (« ou » : on ne compte pas deux fois un même numéro), puis divise par $${n}$.`
: `Ici, les multiples de $${k1}$ sont $${k1}$, $${2 * k1}$, $${3 * k1}$, … ; garde seulement ceux qui sont aussi multiples de $${k2}$ (« et » : les deux conditions à la fois), puis divise leur nombre par $${n}$.`,
solution: `On suppose que les $${n}$ ${objs} ont la même chance d'être tiré${e}s.\n**Étape 1** : issues favorables : ${fav.join(', ')} ($${fav.length}$ issue${fav.length > 1 ? 's' : ''}).\n**Étape 2** : $P = ${F(fav.length, n)}${this.gcd(fav.length, n) > 1 ? ` = ${FT(fav.length, n)}` : ''}$.\n\n**Rappel de cours :** ${EQ}`,
_v: { k: '5D2.two', n, k1, k2, ou }
});
}
});
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6fracAns(n, d) {
const [a, b] = this.simplifyFraction(n, d);
return b === 1 ? String(a) : `${a}/${b}`;
}
});
})();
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
const SOURCES = {
'crpe-07': ['6D1', '5D1', '4D1', 'Org2', '5D2', '4D2', 'Org4']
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
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const net = (x) => +Number(x).toFixed(8);
const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
const rep = (x) => String(net(x)).replace('.', ',');
const fig = (x) => rep(x).replace('-', '−');
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const fracRep = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : `${a / g}/${b / g}`; };
const fracTex = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : frac(a / g, b / g); };
const simp = (a, b) => (pgcd(a, b) > 1 ? ` = ${fracTex(a, b)}` : '');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const accent = String.fromCharCode(96);
const cellule = (s) => accent + s + accent;
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
const po = (pts, c = C.t, fill = 'none', op = 0.15, w = 1.8) => `<polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const analyser = (sujets) => G._crpeAnalyser(sujets);
const prevoir = (sujets) => G._crpePrevoir(sujets);
const juger = (banque, tier) => G._crpeJuger(banque, tier);
const ordonner = (o) => G._crpeOrdonner(o);
const ELEVE_07 = [
{
consigne: 'On demande la médiane d\'une série de cinq valeurs.', texte: true, tirer: () => { const l = []; while (l.length < 5) l.push(rnd(2, 30, l)); return l; }, montre: (l) => `$${l.join('$ ; $')}$`,
juste: { f: (l) => l.slice().sort((a, b) => a - b)[2], t: 'On range les valeurs, puis on prend celle du milieu, ici la troisième.' },
regles: [
{ t: 'Il prend la valeur du milieu sans ranger la série.', f: (l) => l[2], o: 'Il connaît l\'idée de milieu, mais pas la première étape. On lui donne la même série dans un autre ordre : la médiane ne devrait pas changer.' },
{ t: 'Il calcule la moyenne des cinq valeurs.', f: (l) => l.reduce((a, b) => a + b) / 5, o: 'Il confond deux indicateurs. Une série avec une valeur très grande montre qu\'ils n\'ont pas le même sens.' },
{ t: 'Il calcule la moyenne de la plus petite et de la plus grande valeur.', f: (l) => (Math.min(...l) + Math.max(...l)) / 2, o: 'Il cherche le milieu de l\'intervalle, et non le milieu de la liste. On lui fait compter les valeurs de chaque côté.' },
{ t: 'Il calcule l\'écart entre la plus grande et la plus petite valeur.', f: (l) => Math.max(...l) - Math.min(...l), o: 'Il donne l\'étendue, qui mesure la dispersion et non le centre de la série.' }
], piste: 'Rangez la série, puis comparez la réponse à la moyenne, au milieu et à l\'étendue.'
},
{
consigne: 'On demande la moyenne de deux notes qui n\'ont pas le même coefficient.', texte: true, tirer: () => [rnd(4, 20), rnd(1, 5), rnd(4, 20), rnd(1, 5)], valide: ([a, p, b, q]) => a !== b && p !== q, montre: ([a, p, b, q]) => r`$${a}$ (coefficient $${p}$) et $${b}$ (coefficient $${q}$)`,
juste: { f: ([a, p, b, q]) => (a * p + b * q) / (p + q), t: 'On multiplie chaque note par son coefficient, puis on divise par la somme des coefficients.' },
regles: [
{ t: 'Il fait la moyenne des deux notes, sans regarder les coefficients.', f: ([a, , b]) => (a + b) / 2, o: 'Il oublie qu\'une note de coefficient $3$ compte trois fois. On peut lui faire écrire la liste complète des notes.' },
{ t: 'Il multiplie par les coefficients, puis divise par le nombre de notes.', f: ([a, p, b, q]) => (a * p + b * q) / 2, o: 'Le numérateur est juste, mais il divise par $2$ au lieu de la somme des coefficients. Le résultat peut dépasser $20$ : c\'est un signal d\'alerte.' },
{ t: 'Il multiplie par les coefficients et oublie de diviser.', f: ([a, p, b, q]) => a * p + b * q, o: 'Il donne le total des points. Une moyenne est toujours comprise entre la plus petite et la plus grande note.' },
{ t: 'Il additionne les notes, puis divise par la somme des coefficients.', f: ([a, p, b, q]) => (a + b) / (p + q), o: 'Il n\'utilise les coefficients qu\'au dénominateur. La réponse est plus petite que les deux notes : c\'est impossible.' }
], piste: 'Une moyenne est comprise entre les deux notes : est-ce le cas de ses réponses ?'
}
];
const AFFIRM_07 = {
titre: 'Statistiques et probabilités : juger des affirmations', sujet: 'Les séries sont formées de nombres.', indice2: 'Essayez avec les séries 1 ; 2 ; 9 et 5 ; 5 ; 5, un dé équilibré et une pièce équilibrée.',
vrais: [
[r`Si l'on ajoute $2$ à toutes les valeurs d'une série, la moyenne augmente de $2$.`, r`Avec $n$ valeurs, la somme augmente de $2n$, donc la moyenne de $2n \div n = 2$.`],
[r`Une moyenne est toujours comprise entre la plus petite et la plus grande valeur.`, r`Si toutes les valeurs étaient remplacées par la plus grande, la moyenne serait cette plus grande valeur. De même avec la plus petite.`],
[r`La somme des probabilités de toutes les issues d'une expérience est égale à $1$.`, r`L'événement certain a pour probabilité $1$.`],
[r`Remplacer la plus grande valeur d'une série de cinq valeurs distinctes par une valeur encore plus grande ne change pas la médiane.`, r`La troisième valeur de la série rangée reste la même.`],
[r`Après cinq « pile » de suite, la probabilité d'obtenir « face » avec une pièce équilibrée est toujours $\frac{1}{2}$.`, r`La pièce n'a pas de mémoire : les lancers sont indépendants.`],
[r`La moyenne d'une série de nombres entiers peut ne pas être un nombre entier.`, r`Par exemple, la moyenne de $1$ et $2$ est $1{,}5$.`]
],
faux: [
[r`Dans toute série, la moitié des valeurs est supérieure à la moyenne.`, r`Contre-exemple : $1$, $2$ et $9$ ont pour moyenne $4$, et une seule valeur la dépasse. C'est la médiane qui partage en deux.`],
[r`Si une classe a $12$ de moyenne et une autre $14$, la moyenne de l'ensemble des élèves est toujours $13$.`, r`Cela dépend des effectifs : avec $10$ et $30$ élèves, on trouve $540 \div 40 = 13{,}5$.`],
[r`Avec un dé équilibré, en six lancers, on obtient toujours exactement une fois le $6$.`, r`La probabilité $\frac{1}{6}$ décrit la fréquence sur un très grand nombre de lancers.`],
[r`Deux séries de même moyenne ont toujours la même étendue.`, r`Contre-exemple : $5 ; 5$ et $0 ; 10$ ont la même moyenne, mais des étendues $0$ et $10$.`],
[r`En lançant deux dés équilibrés, toutes les sommes de $2$ à $12$ ont la même probabilité.`, r`$2$ s'obtient d'une seule façon, $7$ de six façons sur $36$.`],
[r`La médiane d'une série est toujours une valeur de la série.`, r`Contre-exemple : la médiane de $1$ et $3$ est $2$.`]
]
};
const PREUVES_07 = [
{
titre: 'Ordonner une preuve : ajouter un même nombre à toutes les notes', sujet: r`Un professeur ajoute $k$ points à chacune des $n$ notes d'un devoir. On veut démontrer que la moyenne augmente de $k$.`,
etapes: [
r`On note $S$ la somme des $n$ notes avant la modification : la moyenne est $\frac{S}{n}$.`,
r`Chacune des $n$ notes augmente de $k$, donc la somme $S$ devient $S + nk$.`,
r`On divise cette nouvelle somme par $n$ : la nouvelle moyenne est $\frac{S + nk}{n}$.`,
r`On sépare cette fraction en deux : $\frac{S}{n} + \frac{nk}{n} = \frac{S}{n} + k$.`,
r`On reconnaît l'ancienne moyenne, augmentée de $k$.`
],
retenir: r`En revanche, l'étendue ne change pas : le minimum et le maximum augmentent tous les deux de $k$.`
},
{
titre: 'Ordonner une preuve : la moyenne de deux classes', sujet: r`Une classe de $20$ élèves a $11$ de moyenne, une autre de $30$ élèves a $14$. On veut calculer la moyenne de l'ensemble et montrer que ce n'est pas $12{,}5$.`,
etapes: [
r`On cherche d'abord le total des points de chaque classe : $20 \times 11 = 220$ et $30 \times 14 = 420$.`,
r`On additionne ces deux totaux : $640$ points.`,
r`Ces $640$ points sont répartis entre $20 + 30 = 50$ élèves.`,
r`On divise ces deux nombres : $640 \div 50 = 12{,}8$.`,
r`Cette moyenne n'est pas $12{,}5$ : la classe la plus nombreuse compte davantage.`
],
retenir: r`On ne fait la moyenne de deux moyennes que si les effectifs sont égaux. Sinon, on revient aux totaux.`
},
{
titre: 'Ordonner une preuve : au moins un « pile »', sujet: r`On lance deux fois une pièce équilibrée. On veut calculer la probabilité d'obtenir au moins une fois « pile », en passant par l'événement contraire.`,
etapes: [
r`On nomme $E$ l'événement « obtenir au moins une fois pile ».`,
r`Le contraire de $E$ est « n'obtenir que des faces », c'est-à-dire face, puis face.`,
r`Cette issue est l'une des quatre issues équiprobables de l'expérience : sa probabilité est $\frac{1}{4}$.`,
r`Les probabilités de deux événements contraires ont pour somme $1$, donc on calcule $1 - \frac{1}{4}$.`,
r`On conclut : la probabilité de $E$ est $\frac{3}{4}$.`
],
retenir: r`« Au moins un » se traite souvent par l'événement contraire, « aucun ».`
}
];
const NOMS = ['Lina', 'Omar', 'Zoé', 'Hugo', 'Inès', 'Malo', 'Jade', 'Noé', 'Sami', 'Rose'];
const tableurStat = () => {
const [titre, lo, hi] = pick([['Livres lus', 1, 15], ['Points', 5, 40], ['Taille du plant (cm)', 8, 60], ['Tours de piste', 2, 18]]), v = Array.from({ length: 5 }, () => rnd(lo, hi)), noms = G.shuffle(NOMS.slice()).slice(0, 5), s = (l) => l.reduce((a, b) => a + b, 0);
const [f, val, ex] = pick([
['=SOMME(B2:B6)', s(v), r`On additionne les cinq valeurs : $${v.join(' + ')} = ${s(v)}$.`], ['=MOYENNE(B2:B6)', s(v) / 5, r`On additionne les cinq valeurs, puis on divise par $5$ : $${s(v)} \div 5 = ${nb(s(v) / 5)}$.`],
['=SOMME(B3:B5)', s(v.slice(1, 4)), r`Seules les cellules B3, B4 et B5 comptent : $${v.slice(1, 4).join(' + ')} = ${s(v.slice(1, 4))}$.`], ['=MAX(B2:B6)-MIN(B2:B6)', Math.max(...v) - Math.min(...v), r`On soustrait la plus petite valeur de la plus grande : $${Math.max(...v)} - ${Math.min(...v)} = ${Math.max(...v) - Math.min(...v)}$. C'est l'étendue de la série.`],
['=MOYENNE(B2;B6)', (v[0] + v[4]) / 2, r`Avec un point-virgule, on ne prend que les deux cellules B2 et B6 : $(${v[0]} + ${v[4]}) \div 2 = ${nb((v[0] + v[4]) / 2)}$. Les deux points auraient désigné toute la plage.`]
]);
return exo({
title: 'Tableur : SOMME, MOYENNE, MAX et MIN', skill: 'Lire une fonction statistique du tableur',
statement: `Voici une feuille de calcul.\n\n| | A | B |\n|:---:|:---|:---:|\n| **1** | Élève | ${titre} |\n${v.map((x, i) => `| **${i + 2}** | ${noms[i]} | $${x}$ |`).join('\n')}\n\nDans la cellule B7, on écrit ${cellule(f)}.\n\n**Quel nombre s'affiche ?**`, answer: rep(val), placeholder: 'Un nombre',
hint1: 'Entourez d\'abord les cellules concernées par la formule.', hint2: '« B2:B6 » désigne toutes les cellules de B2 à B6. « B2;B6 » désigne seulement ces deux cellules.', solution: ex
});
};
const etirer = () => {
const cols = ['Lundi', 'Mardi', 'Jeudi'], T = Array.from({ length: 4 }, () => cols.map(() => rnd(8, 60))), noms = G.shuffle(['CP', 'CE1', 'CE2', 'CM1', 'CM2']).slice(0, 4), j = rnd(1, 2), L = 'BCD', col = (k) => T.map((l) => l[k]), s = col(j).reduce((a, b) => a + b, 0), m = rnd(0, 2);
const f = [`=SOMME(B2:B5)`, `=B2+B3-B5`, `=MOYENNE(B2:B5)`][m], v = [s, T[0][j] + T[1][j] - T[3][j], s / 4][m];
if (v < 0) return etirer();
return exo({
title: 'Tableur : étirer une formule vers la droite', skill: 'Prévoir l\'effet de la recopie d\'une formule',
statement: `Voici le nombre de repas servis à la cantine.\n\n| | A | B | C | D |\n|:---:|:---:|:---:|:---:|:---:|\n| **1** | Classe | ${cols.join(' | ')} |\n${T.map((l, i) => `| **${i + 2}** | ${noms[i]} | ${l.map((x) => `$${x}$`).join(' | ')} |`).join('\n')}\n\nDans la cellule B6, on écrit ${cellule(f)}. On étire cette formule vers la droite, jusqu'à D6.\n\n**Quel nombre s'affiche dans la cellule ${L[j]}6 ?**`, answer: rep(v), placeholder: 'Un nombre',
hint1: `Écrivez la formule que contient la cellule ${L[j]}6.`, hint2: 'Quand on étire vers la droite, les lettres des colonnes avancent et les numéros de ligne ne changent pas.',
solution: `Dans ${L[j]}6, la formule devient ${cellule(f.replace(/B/g, L[j]))}. ` + [r`On calcule $${col(j).join(' + ')} = ${s}$.`, r`On calcule $${T[0][j]} + ${T[1][j]} - ${T[3][j]} = ${v}$.`, r`On calcule $(${col(j).join(' + ')}) \div 4 = ${nb(v)}$.`][m]
});
};
const croise = () => { const [l, c] = pick([[['Filles', 'Garçons'], ['Football', 'Danse', 'Judo']], [['CM1', 'CM2'], ['À pied', 'En car', 'En voiture']], [['Matin', 'Soir'], ['Adultes', 'Enfants', 'Groupes']]]); return { l, c, t: l.map(() => c.map(() => rnd(4, 38))) }; };
const tabCroise = ({ l, c, t }, voir) => {
const s = (a) => a.reduce((x, y) => x + y, 0), M = t.map((x) => x.concat(s(x))); M.push(M[0].map((x, j) => x + M[1][j]));
return { M, md: `| | ${c.join(' | ')} | Total |\n|:---|:---:|:---:|:---:|:---:|\n${M.map((x, i) => `| ${i < 2 ? l[i] : 'Total'} | ${x.map((v, j) => (voir(i, j) ? `$${v}$` : voir(i, j) === null ? '**?**' : '')).join(' | ')} |`).join('\n')}` };
};
const croiseTrou = () => {
const d = croise(), i = rnd(0, 1), j = rnd(0, 2), k = pick([0, 1, 2].filter((x) => x !== j)), mode = rnd(0, 1);
const { M, md } = tabCroise(d, (a, b) => (a === i && b === j ? null : !(mode && ((a === i && b === k) || (a === 1 - i && b === j)))));
const v = M[i][j], autre = M[1 - i][k], tot = M[2][k];
return exo({
title: 'Compléter un tableau croisé', skill: 'Utiliser les totaux d\'un tableau à double entrée', statement: `Le tableau croise deux renseignements. Certaines cases sont effacées.\n\n${md}\n\n**Quel nombre faut-il écrire à la place du point d'interrogation ?**`, answer: String(v), placeholder: 'Un entier',
hint1: 'Cherchez une ligne ou une colonne où il ne manque qu\'un nombre.', hint2: 'Le total d\'une ligne ou d\'une colonne est la somme de ses cases.',
solution: mode ? r`Colonne « ${d.c[k]} » : $${tot} - ${autre} = ${M[i][k]}$. Puis, sur la ligne « ${d.l[i]} » : $${M[i][3]} - ${M[i].slice(0, 3).filter((_, b) => b !== j).join(' - ')} = ${v}$.` : r`Sur la ligne « ${d.l[i]} » : $${M[i][3]} - ${M[i].slice(0, 3).filter((_, b) => b !== j).join(' - ')} = ${v}$.

**Contrôle.** Colonne « ${d.c[j]} » : $${M[0][j]} + ${M[1][j]} = ${M[2][j]}$.`
});
};
const croiseProba = () => {
const d = croise(), { M, md } = tabCroise(d, () => true), i = rnd(0, 1), j = rnd(0, 2), N = M[2][3], A = `« ${d.l[i]} »`, B = `« ${d.c[j]} »`;
const [q, n, t, ex] = pick([
[`On choisit au hasard une fiche parmi toutes. **Quelle est la probabilité qu'elle porte à la fois ${A} et ${B} ?**`, M[i][j], N, `La case qui croise ${A} et ${B} contient $${M[i][j]}$, sur un total général de $${N}$.`],
[`On choisit au hasard une fiche parmi toutes. **Quelle est la probabilité qu'elle porte ${A} ou ${B} (ou les deux) ?**`, M[i][3] + M[2][j] - M[i][j], N, `On ajoute les deux totaux et on retire la case commune, comptée deux fois : $${M[i][3]} + ${M[2][j]} - ${M[i][j]} = ${M[i][3] + M[2][j] - M[i][j]}$, sur un total général de $${N}$.`],
[`On choisit au hasard une fiche **parmi celles qui portent ${A}**. **Quelle est la probabilité qu'elle porte ${B} ?**`, M[i][j], M[i][3], `On ne regarde que la ligne ${A} : son total est $${M[i][3]}$, et la case ${B} contient $${M[i][j]}$.`],
[`On choisit au hasard une fiche **parmi celles qui portent ${B}**. **Quelle est la probabilité qu'elle porte ${A} ?**`, M[i][j], M[2][j], `On ne regarde que la colonne ${B} : son total est $${M[2][j]}$, et la case ${A} contient $${M[i][j]}$.`]
]);
return exo({
title: 'Probabilité dans un tableau croisé', skill: 'Choisir le bon total pour une probabilité', statement: `Pour une enquête, chaque personne a rempli une fiche. Le tableau donne le nombre de fiches.\n\n${md}\n\n${q} *(fraction)*`, answer: fracRep(n, t), placeholder: 'Ex. : 3/20',
hint1: 'Parmi quelles fiches fait-on le tirage ? Leur nombre est le dénominateur.', hint2: 'Relisez la question : « et », « ou » et « parmi » ne désignent pas les mêmes cases.', solution: r`${ex}

La probabilité est $${frac(n, t)}${simp(n, t)}$.`
});
};
const boites = (L, noms) => {
const X = (v) => 66 + v * 13, h = 30 + L.length * 46;
return svg(345, h + 26, L.map((b, i) => `Boîte à moustaches ${noms[i]} : minimum ${b[0]}, premier quartile ${b[1]}, médiane ${b[2]}, troisième quartile ${b[3]}, maximum ${b[4]}`).join('. ') + '. Axe gradué de 0 à 20.',
Array.from({ length: 21 }, (_, v) => ln(X(v), 14, X(v), h, C.m, v % 5 ? 0.3 : 0.8) + (v % 2 ? '' : tx(X(v), h + 17, v, C.t, 'middle', 12))).join('') + ln(X(0), h, X(20), h)
+ L.map((b, i) => { const y = 38 + i * 46, c = [C.b, C.o][i]; return tx(6, y + 5, noms[i], c, 'start', 13) + ln(X(b[0]), y, X(b[1]), y, c, 2) + ln(X(b[3]), y, X(b[4]), y, c, 2) + ln(X(b[0]), y - 8, X(b[0]), y + 8, c, 2) + ln(X(b[4]), y - 8, X(b[4]), y + 8, c, 2) + po([[X(b[1]), y - 13], [X(b[3]), y - 13], [X(b[3]), y + 13], [X(b[1]), y + 13]], c, c, 0.16, 2) + ln(X(b[2]), y - 13, X(b[2]), y + 13, c, 3); }).join(''));
};
const serie = () => { let b; do { b = Array.from({ length: 5 }, () => rnd(1, 20)).sort((x, y) => x - y); } while (b.some((v, i) => i && v - b[i - 1] < 1)); return b; };
const boiteLire = (tier) => {
const b = serie(), n = 20 * rnd(2, 12), [q, v, s, h] = tier === 1 ? pick([
['**Quelle est la médiane de la série ?**', b[2], r`La médiane est repérée par le trait épais à l'intérieur de la boîte : $${b[2]}$.`, 'La médiane est le trait placé à l\'intérieur de la boîte.'],
['**Quelle est l\'étendue de la série ?**', b[4] - b[0], r`L'étendue est la différence entre le maximum et le minimum, les bouts des moustaches : $${b[4]} - ${b[0]} = ${b[4] - b[0]}$.`, 'L\'étendue va d\'un bout à l\'autre des moustaches.'],
['**Quel est l\'écart interquartile de la série ?**', b[3] - b[1], r`C'est la longueur de la boîte : $Q_3 - Q_1 = ${b[3]} - ${b[1]} = ${b[3] - b[1]}$.`, r`L'écart interquartile est $Q_3 - Q_1$ : la longueur de la boîte.`]
]) : pick([
[r`La série compte $${n}$ notes. **Combien de notes, au minimum, sont inférieures ou égales à $${b[1]}$ ?**`, n / 4, r`$${b[1]}$ est le premier quartile : au moins un quart des notes lui sont inférieures ou égales. $${n} \div 4 = ${n / 4}$.`, r`$${b[1]}$ est le premier quartile.`],
[r`La série compte $${n}$ notes. **Combien de notes, au minimum, sont inférieures ou égales à $${b[2]}$ ?**`, n / 2, r`$${b[2]}$ est la médiane : au moins la moitié des notes lui sont inférieures ou égales. $${n} \div 2 = ${n / 2}$.`, r`$${b[2]}$ est la médiane.`],
[r`La série compte $${n}$ notes. **Combien de notes, au minimum, sont inférieures ou égales à $${b[3]}$ ?**`, n * 3 / 4, r`$${b[3]}$ est le troisième quartile : au moins les trois quarts des notes lui sont inférieures ou égales. $${frac(3, 4)} \times ${n} = ${n * 3 / 4}$.`, r`$${b[3]}$ est le troisième quartile.`]
]);
return exo({ title: tier === 1 ? 'Lire une boîte à moustaches' : 'Boîte à moustaches : combien de valeurs ?', skill: 'Interpréter une boîte à moustaches', statement: `Le diagramme résume une série de notes sur $20$.${boites([b], ['Notes'])}${q}`, answer: String(v), placeholder: 'Un entier', hint1: 'Repérez, de gauche à droite : le minimum, le premier quartile, la médiane, le troisième quartile et le maximum.', hint2: h, solution: s });
};
const deuxBoites = () => {
let a, b; do { a = serie(); b = serie(); } while (a[2] === b[2] || a[3] - a[1] === b[3] - b[1] || a[4] - a[0] === b[4] - b[0] || a[1] === b[1] || a[3] === b[2]);
const e = (x) => x[4] - x[0], q = (x) => x[3] - x[1], P = [
['La classe A a la médiane la plus grande.', a[2] > b[2], r`Médianes : $${a[2]}$ pour A et $${b[2]}$ pour B.`], ['L\'étendue est plus grande dans la classe A.', e(a) > e(b), r`Étendues : $${e(a)}$ pour A et $${e(b)}$ pour B.`],
['L\'écart interquartile est plus grand dans la classe B.', q(b) > q(a), r`Écarts interquartiles : $${q(a)}$ pour A et $${q(b)}$ pour B.`], [r`Dans la classe A, au moins la moitié des notes sont supérieures ou égales à $${b[2]}$.`, a[2] >= b[2], a[2] >= b[2] ? r`La médiane de A est $${a[2]}$, donc au moins la moitié des notes atteignent $${a[2]}$, et $${a[2]} \geq ${b[2]}$.` : null],
[r`Dans la classe B, au moins trois quarts des notes sont supérieures ou égales à $${b[1]}$.`, true, r`$${b[1]}$ est le premier quartile de B.`], ['La meilleure note de B est supérieure à la meilleure note de A.', b[4] > a[4], r`Maximums : $${a[4]}$ pour A et $${b[4]}$ pour B.`],
[r`Dans la classe A, trois quarts des notes sont strictement supérieures à $${a[3]}$.`, false, r`$${a[3]}$ est le troisième quartile : au moins trois quarts des notes lui sont inférieures ou égales.`]
].filter((p) => p[2]).map(([t, v, p]) => ({ t, v, p }));
let ch; do { ch = G.shuffle(P.slice()).slice(0, 4); } while (!ch.some((p) => p.v) || ch.every((p) => p.v));
return G._multiQuestion({
titre: 'Comparer deux classes avec des boîtes à moustaches', competence: 'Comparer deux séries par leur position et leur dispersion', sujet: `Deux classes ont passé la même évaluation, notée sur $20$.${boites([a, b], ['A', 'B'])}`, propositions: ch,
indice: 'Écrivez les cinq nombres lus sur chaque diagramme avant de juger.', indice2: 'La boîte contient au moins la moitié des valeurs. Le trait à l\'intérieur est la médiane, et non la moyenne.'
});
};
const formuleFixe = () => {
const h = rnd(0, 1), v = Array.from({ length: 4 }, () => 5 * rnd(1, 12)), s = v.reduce((a, b) => a + b, 0), cats = pick([['Pomme', 'Poire', 'Kiwi', 'Banane'], ['Vélo', 'Marche', 'Bus', 'Voiture'], ['Roman', 'BD', 'Conte', 'Album']]);
const tab = h ? `| | A | B | C | D | E | F |\n|:---:|:---:|:---:|:---:|:---:|:---:|:---:|\n| **1** | Choix | ${cats.join(' | ')} | Total |\n| **2** | Effectif | ${v.map((x) => `$${x}$`).join(' | ')} | $${s}$ |\n| **3** | Fréquence | | | | | |` : `| | A | B | C |\n|:---:|:---:|:---:|:---:|\n| **1** | Choix | Effectif | Fréquence |\n${v.map((x, i) => `| **${i + 2}** | ${cats[i]} | $${x}$ | |`).join('\n')}\n| **6** | Total | $${s}$ | |`;
const o = h ? ['=B2/$F2', '=B2/F2', '=B2/F$2', '=$B2/$F2'] : ['=B2/B$6', '=B2/B6', '=B2/$B6', '=B$2/B$6'];
return qcm({
title: 'Tableur : fixer une cellule avec le symbole dollar', skill: 'Distinguer référence relative et référence absolue',
statement: `Voici une feuille de calcul.\n\n${tab}\n\nOn veut calculer toutes les fréquences avec une seule formule, écrite dans la cellule ${h ? 'B3, puis étirée vers la droite jusqu\'à E3' : 'C2, puis étirée vers le bas jusqu\'à C5'}.\n\n**Quelle formule convient ?**`, options: o.map(cellule),
explanations: ['', `Dans la cellule suivante, cette formule devient ${cellule(h ? '=C2/G2' : '=B3/B7')}. Que contient la cellule ${h ? 'G2' : 'B7'} ?`,
`Dans la cellule suivante, cette formule devient ${cellule(h ? '=C2/G$2' : '=B3/$B7')}. Le symbole ${cellule('$')} fixe-t-il ce qui change quand on étire vers ${h ? 'la droite' : 'le bas'} ?`,
`Ici, le symbole ${cellule("$")} fixe aussi l'effectif : la formule ne change pas quand on l'étire, et toutes les fréquences seraient égales. Quel nombre doit changer à chaque recopie ?`],
hint1: 'Écrivez la formule obtenue dans la cellule suivante, pour chaque proposition.', hint2: `Le symbole ${cellule('$')} fixe ce qui est écrit juste après lui : une colonne ou une ligne. Quand on étire vers ${h ? 'la droite, ce sont les lettres' : 'le bas, ce sont les numéros de ligne'} qui changent.`,
solution: `La formule ${cellule(o[0])} convient. L'effectif change à chaque recopie, mais le total doit rester le même : il faut fixer ${h ? 'la colonne F' : 'la ligne 6'}.\n\nAvec ${cellule(o[1])}, ${h ? 'la cellule C3 contiendrait ' + cellule('=C2/G2') : 'la cellule C3 contiendrait ' + cellule('=B3/B7')} : la cellule du total est vide à cet endroit, et le tableur signale une division par zéro. ${cellule(o[2])} a le même défaut, car le symbole ne fixe pas ce qui change. ${cellule(o[3])} donne partout la même fréquence, puisque l'effectif est fixé lui aussi.`
});
};
const noteCorrigee = () => {
const n = pick([20, 24, 25, 30, 32, 40]), m = rnd(16, 28) / 2, a = rnd(2, 9), b = a + pick([4, 5, 6, 8, 10].filter((d) => Number.isInteger(d / n * 1000))), v = net(m + (b - a) / n);
return exo({
title: 'Corriger une note mal saisie', skill: 'Raisonner sur le total des valeurs', statement: r`La moyenne d'un groupe de $${n}$ élèves est $${nb(m)}$. Le professeur s'aperçoit qu'il a saisi $${a}$ au lieu de $${b}$ pour un élève.

**Quelle est la moyenne corrigée ?** *(valeur exacte)*`, answer: rep(v), placeholder: 'Un nombre décimal',
hint1: 'De combien le total des points augmente-t-il ?', hint2: r`L'erreur de $${b - a}$ points se partage entre les $${n}$ élèves.`,
solution: r`Le total des points augmente de $${b} - ${a} = ${b - a}$. La moyenne augmente donc de $${b - a} \div ${n} = ${nb((b - a) / n)}$.

La moyenne corrigée est $${nb(m)} + ${nb((b - a) / n)} = ${nb(v)}$.

**Contrôle.** $${n} \times ${nb(m)} + ${b - a} = ${nb(n * m + b - a)}$, et $${nb(n * m + b - a)} \div ${n} = ${nb(v)}$.`
});
};
const croisePourcent = () => {
let N, p, q, t, a, b; do { N = 100 * rnd(2, 8); p = 5 * rnd(6, 16); q = 5 * rnd(2, 16); t = 5 * rnd(2, 16); a = N * p * q / 1e4; b = N * (100 - p) * t / 1e4; } while (!Number.isInteger(a) || !Number.isInteger(b) || q === t);
return exo({
title: 'Des pourcentages au tableau croisé', skill: 'Organiser des données pour calculer une probabilité', statement: r`Dans une école de $${N}$ élèves, $${p}\,\%$ mangent à la cantine. Parmi ceux qui mangent à la cantine, $${q}\,\%$ viennent en car. Parmi les autres, $${t}\,\%$ viennent en car.

On choisit au hasard un élève **qui vient en car**. **Quelle est la probabilité qu'il mange à la cantine ?** *(fraction)*`, answer: fracRep(a, a + b), placeholder: 'Ex. : 3/20',
hint1: 'Construisez un tableau croisé d\'effectifs : cantine ou non, car ou non.', hint2: 'Le tirage se fait seulement parmi les élèves qui viennent en car : leur nombre est le dénominateur.',
solution: r`Cantine : $${N * p / 100}$ élèves, dont $${N * p / 100} \times ${nb(q / 100)} = ${a}$ viennent en car. Autres : $${N - N * p / 100}$ élèves, dont $${N - N * p / 100} \times ${nb(t / 100)} = ${b}$ viennent en car.

| | Cantine | Pas de cantine | Total |
|:---|:---:|:---:|:---:|
| En car | $${a}$ | $${b}$ | $${a + b}$ |
| Autrement | $${N * p / 100 - a}$ | $${N - N * p / 100 - b}$ | $${N - a - b}$ |
| Total | $${N * p / 100}$ | $${N - N * p / 100}$ | $${N}$ |

Parmi les $${a + b}$ élèves qui viennent en car, $${a}$ mangent à la cantine : la probabilité est $${frac(a, a + b)}${simp(a, a + b)}$.`
});
};
const effectifInconnu = () => {
let n, m1, m2, m, x; do { n = rnd(12, 30); m1 = rnd(18, 30) / 2; m2 = rnd(18, 32) / 2; m = rnd(Math.min(m1, m2) * 5 + 1, Math.max(m1, m2) * 5 - 1) / 5; x = n * (m - m1) / (m2 - m); } while (m1 === m2 || Math.abs(x - Math.round(x)) > 1e-9 || x < 8 || x > 35); x = Math.round(x);
return exo({
title: 'Retrouver un effectif à partir des moyennes', skill: 'Mettre en équation un problème de moyennes', statement: r`Une classe de $${n}$ élèves a pour moyenne $${nb(m1)}$. Une autre classe a pour moyenne $${nb(m2)}$. La moyenne de l'ensemble des élèves des deux classes est $${nb(m)}$.

**Combien y a-t-il d'élèves dans la seconde classe ?**`, answer: String(x), placeholder: 'Un entier',
hint1: r`Notez $x$ l'effectif cherché et écrivez le total des points de chaque classe.`, hint2: r`$${n} \times ${nb(m1)} + ${nb(m2)} \times x = ${nb(m)} \times (${n} + x)$.`,
solution: r`Avec $x$ élèves dans la seconde classe, le total des points est $${nb(n * m1)} + ${nb(m2)} \times x$. C'est aussi $${nb(m)} \times (${n} + x) = ${nb(n * m)} + ${nb(m)} \times x$.

On obtient $${nb(Math.abs(m2 - m))} \times x = ${nb(Math.abs(n * (m - m1)))}$, donc $x = ${x}$.

**Autre idée.** L'écart à la moyenne se compense : $${n} \times ${nb(Math.abs(m - m1))} = ${nb(n * Math.abs(m - m1))}$ d'un côté, $${x} \times ${nb(Math.abs(m2 - m))} = ${nb(x * Math.abs(m2 - m))}$ de l'autre.`
});
};
const deuxBoules = () => {
const a = rnd(2, 7), b = rnd(2, 7, [a]), n = a + b, f = a * (a - 1) + b * (b - 1), [x, y] = pick([['rouges', 'vertes'], ['noires', 'blanches'], ['bleues', 'jaunes']]);
return exo({
title: 'Deux tirages sans remise : même couleur', skill: 'Traiter une expérience à deux épreuves', statement: r`Un sac contient $${a}$ boules ${x} et $${b}$ boules ${y}, indiscernables au toucher. On tire une boule, on la garde, puis on en tire une seconde.

**Quelle est la probabilité d'obtenir deux boules de la même couleur ?** *(fraction)*`, answer: fracRep(f, n * (n - 1)), placeholder: 'Ex. : 7/15',
hint1: 'Combien reste-t-il de boules dans le sac au second tirage ?', hint2: 'Construisez un arbre, puis ajoutez les probabilités des deux chemins qui conviennent.',
solution: r`Au premier tirage, il y a $${n}$ boules ; au second, il en reste $${n - 1}$.

Deux ${x} : $${frac(a, n)} \times ${frac(a - 1, n - 1)} = ${frac(a * (a - 1), n * (n - 1))}$. Deux ${y} : $${frac(b, n)} \times ${frac(b - 1, n - 1)} = ${frac(b * (b - 1), n * (n - 1))}$.

La probabilité cherchée est la somme : $${frac(f, n * (n - 1))}${simp(f, n * (n - 1))}$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-07'(tier) {
return tire(tier, {
1: [tableurStat, croiseTrou, boiteLire], 2: [etirer, croiseProba, boiteLire, () => prevoir(ELEVE_07)],
3: [formuleFixe, deuxBoites, noteCorrigee, () => analyser(ELEVE_07), () => juger(AFFIRM_07, 3), () => ordonner(pick(PREUVES_07))], 4: [croisePourcent, effectifInconnu, deuxBoules, () => juger(AFFIRM_07, 4), () => ordonner(pick(PREUVES_07))]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-07"] = "af9d8d";
