// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/4N2.js, js/familles/4N1.js, js/familles/4N3.js, js/familles/4N4.js, js/familles/4N5.js, js/familles/4G1.js, js/familles/4G2.js, js/familles/4G3.js, js/familles/4G4.js, js/familles/4D1.js, js/familles/4D2.js, js/familles/4P1.js, js/familles/4P2.js, js/familles/4A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4D1(tier = 1, mastery = 0) {
return this._h4_run('4D1', tier, mastery);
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
_h5_tx(x, y, s, o = {}) {
return `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${o.anchor || 'middle'}" font-family="system-ui, -apple-system, sans-serif" font-size="${o.size || 12}" font-weight="${o.weight || 600}" fill="${o.fill || 'var(--text-main, #0f172a)'}">${s}</text>`;
},
_h5_ln(x1, y1, x2, y2, o = {}) {
return `<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${o.stroke || 'var(--text-main, #334155)'}" stroke-width="${o.w || 1.6}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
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
erreur_4D1() {
const cas = rnd(1, 3);
if (Math.random() < 0.5) {
let n1, n2, a, b; do { n1 = rnd(2, 6); n2 = rnd(1, 4, [n1]); a = rnd(4, 9); b = a + (n1 + n2) * rnd(1, 2); } while (b > 20);
const S = n1 * a + n2 * b, N = n1 + n2, T = a + b, q = Math.round(T / N * 10) / 10;
const total = `$${n1} \\times ${a} + ${n2} \\times ${b} = ${S}$`, moitie = { t: `La moyenne est $${S} \\div 2 = ${dec(S / 2)}$.`, c: `${S / 2} = ${S / N}` };
const effectif = { t: `Il y a $${n1} + ${n2} = ${N}$ élèves.`, c: `${n1}+${n2} = ${N}` };
return {
type: 'relations', sujet: 'moyenne pondérée', intro: `$${n1}$ élèves ont eu $${a}$ et $${n2}$ ${n2 > 1 ? 'élèves ont' : 'élève a'} eu $${b}$. ${nom()} calcule la moyenne.`, fausse: cas,
lignes: cas === 1 ? [{ t: `Total des points : $${a} + ${b} = ${T}$.`, c: `${T} = ${S}` }, effectif, { t: `La moyenne est $${T} \\div ${N} ${q * N === T ? '=' : '\\approx'} ${dec(q)}$.`, c: `${T}/${N} = ${S / N}` }]
: cas === 2 ? [{ t: `Total des points : ${total}.`, c: `${n1}*${a}+${n2}*${b} = ${S}` }, { t: 'Il y a deux notes différentes, donc on divise par $2$.', c: `2 = ${N}` }, moitie]
: [effectif, { t: `Total des points : ${total}.`, c: `${n1}*${a}+${n2}*${b} = ${S}` }, moitie],
pourquoi: cas === 1 ? `Chaque note compte autant de fois qu'il y a d'élèves qui l'ont obtenue : le total des points est ${total}.` : `On divise par l'effectif **total** : il y a $${n1} + ${n2} = ${N}$ élèves.`,
correction: `La moyenne est $${S} \\div ${N} = ${dec(S / N)}$.`,
demande: 'Quelle est la moyenne ?', reponse: txt(S / N), cible: `${S}/${N}`,
indice: 'Combien de points les élèves ont-ils en tout ? Combien d\'élèves y a-t-il ?', indice2: cas === 1 ? `Combien d'élèves ont eu $${a}$ ? Chacun apporte ses points.` : 'Entre combien d\'élèves partage-t-on le total des points ?'
};
}
let s, tri;
do { s = G.shuffle(Array.from({ length: 17 }, (_, i) => i + 3)).slice(0, 5); tri = [...s].sort((x, y) => x - y); } while (s[2] === tri[2] || Math.abs(s.reduce((x, y) => x + y, 0) / 5 - tri[2]) < 0.1);
const m = tri[2], mal = [tri[0], tri[1], tri[3], tri[2], tri[4]], range = { t: `Dans l'ordre croissant : $${tri.join('$ ; $')}$.`, c: tri.join(' < ') }, L3 = (x, r) => ({ t: `${r} est $${x}$, donc la médiane est $${x}$.`, c: `m = ${x}` });
const milieu = { t: 'Il y a $5$ valeurs : la médiane est la 3e valeur de la série rangée.', c: '5 = 2*2+1' };
return {
type: 'relations', sujet: 'médiane', intro: `Voici cinq valeurs : $${s.join('$ ; $')}$. ${nom()} cherche la médiane.`, fausse: cas, v: { m },
lignes: cas === 1 ? [{ t: `Dans l'ordre croissant : $${mal.join('$ ; $')}$.`, c: mal.join(' < ') }, milieu, L3(mal[2], 'La 3e valeur')]
: cas === 2 ? [range, { t: 'Il y a $5$ valeurs et $5 \\div 2 = 2{,}5$ : la médiane est la 2e valeur.', c: '2 = (5+1)/2' }, L3(tri[1], 'La 2e valeur')]
: [{ t: 'Il y a $5$ valeurs, un nombre impair.', c: '5 = 2*2+1' }, { t: 'La médiane est la 3e valeur de la série rangée.', c: '3 = (5+1)/2' }, L3(s[2], 'La 3e valeur')],
pourquoi: ['Deux valeurs ne sont pas à leur place : la série n\'est pas rangée dans l\'ordre croissant.', 'La valeur du milieu laisse autant de valeurs de chaque côté : c\'est la 3e, avec $2$ valeurs avant et $2$ après.', 'C\'est la 3e valeur de la liste donnée. La série devait d\'abord être rangée dans l\'ordre croissant.'][cas - 1],
correction: `Dans l'ordre : $${tri.join('$ ; $')}$. La médiane est $${m}$.`,
demande: 'Quelle est la médiane ?', reponse: m, cible: 'm',
indice: 'Combien de valeurs sont plus petites que la réponse proposée ? Et plus grandes ?', indice2: 'Range toi-même les cinq valeurs, puis compare avec chaque ligne.'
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
const prenom = G.atelier.prenom;
const prenoms = G.atelier.prenoms;
const nb = G.atelier.nb;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const barres = G.atelierFigures.barres;
const point = G.atelierFigures.point;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const som = (l) => l.reduce((s, x) => s + x, 0);
const moy = (l) => som(l) / l.length;
const tri = (l) => [...l].sort((a, b) => a - b);
const med = (l) => { const s = tri(l), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const deplie = (v, e) => v.flatMap((x, i) => Array(e[i]).fill(x));
const suite = (l) => l.map((x) => nb(x)).join(' ~;~ ');
const PLUS = '**Pour aller plus loin** (étendue : notion étudiée en 3e).';
const uniq = (l, juste) => { const vu = new Set([juste]); return l.map((f) => (f.a instanceof RegExp ? f : { a: [].concat(f.a).filter((x) => !vu.has(x) && vu.add(x)), m: f.m })).filter((f) => f.a instanceof RegExp || f.a.length); };
const sansFig = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
const lab = (q) => (q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1];
const serie = (q) => ((q.statement.match(/\$\$([^$]+)\$\$/) || ['', ''])[1]).split(';').map((x) => Number(x.replace(/[~\s{}]/g, '').replace(',', '.')));
const effectifs = (q) => {
const b = [...lab(q).matchAll(/(\d+) : effectif (\d+)/g)];
if (b.length) return [b.map((m) => +m[1]), b.map((m) => +m[2])];
return q.statement.split('\n').filter((l) => /^\|.*\d/.test(l)).slice(0, 2).map((l) => l.split('|').slice(2, -1).map(Number));
};
const secteurs = (q) => [...lab(q).matchAll(/([^.;:]+) : (\d+)°/g)].map((m) => [m[1].trim(), +m[2]]);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_4D1(q, o) {
const toutes = () => {
const t = q.title, s = sansFig(q), N = o.nombres(s), D = (x, k = 2) => o.decimal(x, k);
const M = (x) => [D(x, 2), D(x, 1), D(x, 3)];
const SOMME = 'C\'est la somme. Pour une moyenne, il reste à la partager : par quel nombre faut-il diviser ?';
if (/^Trouver l'erreur/.test(t)) return [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(q.answer)), m: 'Refais le calcul de cette ligne. Est-elle juste ? Ou l\'erreur vient-elle d\'une ligne placée avant ?' }];
if (/^Corriger l'erreur/.test(t)) {
const fin = o.nombres(s.split(/\*\*Ligne \d\*\*/).pop().split('\n')[0]).pop(), v = /médiane/.test(t) ? N.slice(0, 5) : null;
return ([{ a: D(fin), m: 'C\'est le résultat du travail proposé, et il contient une erreur. Vérifie les lignes l\'une après l\'autre.' }]
.concat(v ? [{ a: String(v[2]), m: 'C\'est la valeur au milieu de la liste donnée. La série a-t-elle été rangée ?' }, { a: M(moy(v)), m: 'C\'est la moyenne des cinq valeurs. On demande la valeur qui partage la série rangée en deux.' }]
: [{ a: M((N[1] + N[3]) / 2), m: 'Tu as fait la moyenne des deux notes. Elles n\'ont pas été obtenues par le même nombre d\'élèves.' }]));
}
const tab = (v, e) => {
const f = deplie(v, e), n = f.length, h = Math.floor(n / 2), mx = Math.max(...e);
return [
...(n % 2 ? [] : [{ a: [String(f[h - 1]), String(f[h])], m: 'C\'est l\'une des deux valeurs du milieu. Quand l\'effectif total est pair, il faut tenir compte des deux.' }]),
...(e.filter((x) => x === mx).length === 1 ? [{ a: String(v[e.indexOf(mx)]), m: 'C\'est la valeur la plus fréquente. La médiane se trouve au milieu des rangs : additionne les effectifs de gauche à droite.' }] : []),
{ a: D(med(v)), m: 'C\'est le milieu des valeurs, sans les effectifs. Chaque valeur compte autant de fois que l\'indique son effectif.' },
{ a: M(moy(f)), m: 'C\'est ce qu\'on obtient en calculant la moyenne. On demande la médiane : cherche les rangs du milieu.' },
{ a: [D((n + 1) / 2), D(n / 2)], m: 'As-tu donné un rang ? Il indique la place de la médiane dans la série rangée : lis ensuite la valeur qui occupe cette place.' },
{ a: D(med(e)), m: 'As-tu cherché le milieu des effectifs ? La médiane est un milieu des valeurs : les effectifs servent à compter les rangs.' }
];
};
const pond = (v, c, quoi) => {
const S = som(v.map((x, i) => x * c[i]));
return [
{ a: M(moy(v)), m: `Tu as fait la moyenne sans tenir compte des ${quoi}. Multiplie d'abord chaque valeur par le sien.` },
{ a: String(S), m: `C'est la somme des produits. Il reste à diviser par la somme des ${quoi}.` },
{ a: M(S / v.length), m: `Tu as divisé par le nombre de valeurs différentes. On divise par la somme des ${quoi}.` },
{ a: M(som(v) / som(c)), m: `As-tu oublié de multiplier par les ${quoi} avant d'additionner ?` }
];
};
const liste = (a) => {
const r = tri(a), n = a.length, h = Math.floor(n / 2);
return [
{ a: n % 2 ? String(a[h]) : [D((a[h - 1] + a[h]) / 2), String(a[h - 1]), String(a[h])], m: 'C\'est le milieu de la liste telle qu\'elle est donnée. La série doit d\'abord être rangée dans l\'ordre croissant.' },
...(n % 2 ? [] : [{ a: [String(r[h - 1]), String(r[h])], m: 'C\'est l\'une des deux valeurs du milieu. Quand le nombre de valeurs est pair, il faut tenir compte des deux.' }]),
{ a: M(moy(a)), m: 'C\'est ce qu\'on obtient en calculant la moyenne. Pour la médiane, on range la série et on cherche le milieu.' },
{ a: D((r[0] + r[n - 1]) / 2), m: 'C\'est le milieu entre la plus petite et la plus grande valeur. La médiane dépend des rangs de toutes les valeurs.' },
{ a: [D((n + 1) / 2), D(n / 2)], m: 'As-tu donné un rang ? Il indique la place de la médiane : cherche la valeur qui occupe cette place.' }
];
};
const secteur = (nom) => (secteurs(q).find((x) => x[0] === nom) || [0, 0])[1];
const cites = [...s.matchAll(/« ([^»]+) »/g)].map((m) => m[1].trim());
switch (t) {
case 'Calcul de la moyenne d\'une série': case 'Moyenne de 5 notes': {
const a = /\$\$/.test(s) ? serie(q) : N, z = a[a.length - 1];
return ([{ a: String(som(a)), m: SOMME },
{ a: M(som(a) - z + z / a.length), m: 'Seule la dernière valeur a été divisée. Sur la calculatrice, écris la somme entre parenthèses, ou appuie sur « = » avant de diviser.' },
{ a: D(med(a)), m: 'C\'est la médiane, le milieu de la série rangée. Pour la moyenne, additionne toutes les valeurs, puis partage.' },
{ a: M((a[0] + z) / 2), m: 'As-tu utilisé seulement deux des valeurs ? Toutes comptent dans la moyenne.' }]);
}
case 'Note manquante pour une moyenne cible': case 'Défi : Note nécessaire pour atteindre une moyenne': {
const [a, b, c, m] = [...s.matchAll(/\$(\d+)\$/g)].map((x) => +x[1]), S = a + b + c;
return [{ a: String(m), m: 'C\'est la moyenne visée. Une seule note égale à cette moyenne ne suffit pas toujours : compare les totaux de points.' },
{ a: String(3 * m - S), m: 'Tu as calculé le total visé pour trois notes. Avec la nouvelle, combien y en a-t-il ?' },
{ a: String(4 * m), m: 'C\'est le total de points à atteindre. Une partie est déjà obtenue.' },
{ a: String(S), m: 'C\'est le total déjà obtenu. Compare-le au total qu\'il faut atteindre.' },
{ a: M(S / 3), m: 'C\'est la moyenne actuelle. Cherche le total de points nécessaire pour quatre notes.' }];
}
case 'Lire un diagramme circulaire': case 'Défi : secteur dont l\'angle n\'est pas indiqué': {
const n = N[0], cache = /^Défi/.test(t), d = cache ? 360 - som(secteurs(q).map((x) => x[1])) : secteur(cites[0]);
return [{ a: String(d), m: 'C\'est l\'angle du secteur, en degrés. On demande un nombre d\'élèves.' },
{ a: M(d * n / 100), m: 'Tu as traité l\'angle comme un pourcentage. Le disque entier mesure $360^\\circ$, pas $100$.' },
{ a: D(n - d * n / 360), m: 'C\'est le nombre d\'élèves qui ont donné une autre réponse. Relis la question.' },
{ a: M(d / n), m: 'Tu as divisé l\'angle par l\'effectif total. Cherche plutôt quelle fraction du disque ce secteur occupe.' },
...(cache ? [{ a: String(360 - d), m: 'C\'est la somme des angles connus. Il reste à trouver celui qui manque pour faire un tour complet.' }] : [])];
}
case 'Médiane d\'une série d\'effectif impair': case 'Médiane d\'une série d\'effectif pair': return (liste(serie(q)));
case 'Médiane sur un diagramme en bâtons': case 'Médiane à partir d\'un diagramme en bâtons': case 'Médiane sur un diagramme en bâtons : effectifs cumulés': case 'Médiane à partir d\'un tableau d\'effectifs':
return (tab(...effectifs(q)));
case 'Défi : médiane sur un diagramme en bâtons complété': {
const [v, e] = effectifs(q), f = deplie(v, e), [x, y] = N.slice(-2), w = [...new Set(tri([...f, x, y]))];
return ([{ a: D(med(f)), m: 'C\'est la médiane avant l\'arrivée des deux élèves absents. Ajoute leurs notes, puis cherche de nouveau le milieu.' }]
.concat(tab(w, w.map((k) => [...f, x, y].filter((z) => z === k).length))));
}
case 'Pour aller plus loin : étendue d\'une série': {
const a = serie(q), r = tri(a), n = a.length;
return [{ a: String(r[n - 1]), m: 'C\'est la plus grande valeur. L\'étendue est un écart : compare-la à la plus petite.' },
{ a: String(r[0]), m: 'C\'est la plus petite valeur. L\'étendue est l\'écart entre les deux valeurs extrêmes.' },
{ a: String(Math.abs(a[n - 1] - a[0])), m: 'C\'est l\'écart entre la première et la dernière valeur de la liste. La série n\'est pas rangée : cherche les valeurs extrêmes.' },
{ a: String(r[n - 1] + r[0]), m: 'Tu as additionné les deux valeurs extrêmes. L\'étendue est leur différence.' },
{ a: [...M(moy(a)), D(med(a))], m: 'C\'est un indicateur de position. L\'étendue mesure un écart, entre les deux valeurs extrêmes.' }];
}
case 'Calculer l\'angle d\'un secteur': {
const n = N[0], L1 = q.statement.split('\n').filter((l) => /^\|/.test(l)).map((l) => l.split('|').slice(2, -1).map((x) => x.trim())), e = +L1[2][L1[0].indexOf(cites[0])];
return [{ a: String(e), m: 'C\'est l\'effectif. L\'angle lui est proportionnel : cherche combien de degrés correspondent à une personne.' },
{ a: M(e / n * 100), m: 'C\'est la fréquence en pourcentage. Le disque entier mesure $360^\\circ$, pas $100$.' },
{ a: D(360 - 360 * e / n), m: 'C\'est l\'angle de tout le reste du disque. Relis la question.' },
{ a: D(360 / n), m: 'C\'est l\'angle pour une seule personne. Combien ont donné cette réponse ?' },
{ a: M(360 / e), m: 'Tu as divisé $360$ par l\'effectif de cette réponse. On partage le disque entre toutes les personnes interrogées.' }];
}
case 'Moyenne avec coefficients d\'évaluation': {
const l = [...s.matchAll(/coef (\d+)\) : \$(\d+)\$/g)]; return pond(l.map((m) => +m[2]), l.map((m) => +m[1]), 'coefficients');
}
case 'Moyenne pondérée par des coefficients': {
const l = [...s.matchAll(/\$(\d+)\$ \(coefficient \$(\d+)\$\)/g)]; return pond(l.map((m) => +m[1]), l.map((m) => +m[2]), 'coefficients');
}
case 'Moyenne pondérée par les effectifs': {
const l = [...s.matchAll(/Note (\d+) : (\d+)/g)]; return pond(l.map((m) => +m[1]), l.map((m) => +m[2]), 'effectifs');
}
case 'Moyenne pondérée par des effectifs': {
const l = [...s.matchAll(/(\d+) élèves ont eu (\d+)/g)]; return pond(l.map((m) => +m[2]), l.map((m) => +m[1]), 'effectifs');
}
case 'Moyenne à partir de fréquences': {
const [v, f] = effectifs(q), S = som(v.map((x, i) => x * f[i]));
return [{ a: String(S), m: 'C\'est la somme des produits. Les fréquences sont en pourcentage : par quel nombre faut-il diviser ?' },
{ a: M(moy(v)), m: 'Tu as fait la moyenne des valeurs sans tenir compte des fréquences : elles ne sont pas toutes aussi courantes.' },
{ a: M(S / v.length), m: 'Tu as divisé par le nombre de colonnes. On divise par la somme des fréquences.' }];
}
case 'Pour aller plus loin : comparer la dispersion de deux séries':
return [{ a: /grande étendue indique/, m: 'Les étendues sont bien calculées, mais une grande étendue veut dire que les notes sont très éloignées les unes des autres.' },
{ a: /meilleure note/, m: 'Une seule note ne dit pas si les résultats sont réguliers. Il faut regarder l\'écart entre les notes.' },
{ a: /ne peut pas conclure/, m: 'La régularité dépend de l\'écart entre les notes, pas de leur moyenne. Compare les étendues.' }];
case 'Interpréter une médiane':
return [{ a: String((N[0] - 1) / 2), m: 'Tu as compté les élèves placés après la médiane. La note médiane elle-même convient-elle ?' },
{ a: D(N[0] / 2), m: 'Un nombre d\'élèves est entier. Imagine les notes rangées : quel est le rang de celle du milieu ?' },
{ a: String(N[1]), m: 'C\'est la valeur de la médiane, une note. On demande un nombre d\'élèves.' },
{ a: String(N[0]), m: 'C\'est l\'effectif de toute la classe. La médiane sépare les notes en deux moitiés.' }];
case 'Comparer deux secteurs d\'un diagramme circulaire': case 'Retrouver l\'effectif total sur un diagramme circulaire': {
const e = N[0], d = secteur(cites[0]);
if (/total/.test(t)) return ([{ a: M(e * d / 360), m: 'Tu as pris une fraction de l\'effectif donné. Or c\'est lui qui est une partie du total : le résultat doit être plus grand.' },
{ a: M(360 / e), m: 'Tu as divisé $360$ par l\'effectif du secteur, mais ces élèves n\'occupent pas tout le disque.' },
{ a: M(d / e), m: 'C\'est l\'angle qui représente un élève. Combien de fois tient-il dans le disque entier ?' },
{ a: M(e * 100 / d), m: 'Tu as traité l\'angle comme un pourcentage. Le disque entier mesure $360^\\circ$.' }]);
const f = secteur(cites[1]);
return [{ a: String(f), m: 'C\'est l\'angle du secteur, en degrés. On demande un nombre d\'élèves.' },
{ a: String(e), m: 'C\'est l\'effectif de l\'autre secteur. Compare les deux angles.' },
{ a: M(e * d / f), m: 'Le rapport des angles est à l\'envers : au plus grand angle correspond le plus grand effectif.' },
{ a: String(e + f - d), m: 'Tu as ajouté ou retiré la différence des angles. Les effectifs sont proportionnels aux angles : on multiplie ou on divise.' }];
}
case 'Défi : moyenne de deux groupes réunis': {
const [a, x, b, y] = [...s.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]);
return [{ a: M((x + y) / 2), m: 'Tu as fait la moyenne des deux moyennes. Ce n\'est juste que si les deux groupes ont le même effectif.' },
{ a: String(a * x + b * y), m: 'C\'est le total des points des deux classes. Il reste à le partager entre tous les élèves.' },
{ a: M((a * x + b * y) / 2), m: 'Tu as divisé le total des points par le nombre de classes. On divise par le nombre d\'élèves.' }];
}
case 'Défi : moyenne après une note supplémentaire': {
const [n, m, x] = [...s.matchAll(/\$(\d+)\$/g)].map((k) => +k[1]);
return [{ a: M((m + x) / 2), m: 'Tu as fait la moyenne de l\'ancienne moyenne et de la nouvelle note. L\'ancienne moyenne représente plusieurs notes : elle compte davantage.' },
{ a: M((n * m + x) / n), m: 'Le total des points est bon, mais il y a une note de plus : par combien faut-il diviser maintenant ?' },
{ a: [String(n * m + x), String(n * m)], m: 'C\'est un total de points. Pour une moyenne, il faut diviser par le nombre de notes.' },
{ a: M((m + x) / (n + 1)), m: 'Reviens au total des points : l\'ancienne moyenne ne remplace pas la somme des notes.' }];
}
case 'Défi : note nécessaire pour une moyenne visée': {
const [a, ca, b, cb, cc, m] = [...s.matchAll(/\$([\d{},]+)\$/g)].map((k) => Number(k[1].replace(/[{}]/g, '').replace(',', '.'))), R = m * (ca + cb + cc) - a * ca - b * cb;
return [{ a: D(R), m: `C'est le nombre de points qui manquent. Le dernier contrôle a pour coefficient $${cc}$ : chaque point y compte plusieurs fois.` },
{ a: D(3 * m - a - b), m: 'Tu n\'as pas tenu compte des coefficients. Multiplie chaque note par le sien, et compte la somme des coefficients.' },
{ a: D(m), m: 'C\'est la moyenne visée. Compare le total de points nécessaire et le total déjà obtenu.' },
{ a: D(m * (ca + cb + cc)), m: 'C\'est le total de points à atteindre. Une partie est déjà obtenue.' }];
}
case 'Défi : médiane après ajout d\'une valeur': {
const a = serie(q), x = N[N.length - 1];
return ([{ a: String(med(a)), m: 'C\'est la médiane avant l\'ajout. Place la nouvelle valeur dans la série rangée, puis cherche de nouveau le milieu.' }].concat(liste([...a, x])));
}
case 'Défi : moyenne à partir d\'un diagramme circulaire': {
const l = [...lab(q).matchAll(/(\d+) [^\d:;.]+ : (\d+)°/g)].map((m) => [+m[1], +m[2]]), S = som(l.map(([v, d]) => v * d));
return [{ a: M(moy(l.map((x) => x[0]))), m: 'Tu as fait la moyenne des valeurs sans tenir compte des angles : un grand secteur compte plus qu\'un petit.' },
{ a: String(S), m: 'C\'est la somme des produits. Il reste à diviser par la somme des angles.' },
{ a: M(S / l.length), m: 'Tu as divisé par le nombre de secteurs. On divise par la somme des angles.' },
{ a: M(S / 100), m: 'Les angles ne sont pas des pourcentages : leur somme vaut $360$, pas $100$.' }];
}
default: return [];
}
};
return uniq(toutes(), q.answer);
},
familles_4D1() {
return {
1: [
() => {
const n = rnd(9, 40), h = Math.floor(n / 2), imp = n % 2 === 1, [c, d] = pick([['les temps', 'coureuses'], ['les tailles', 'joueurs de basket'], ['les prix', 'articles d\'un magasin'], ['les âges', 'membres d\'un club'], ['les masses', 'colis']]);
const un = (k) => `la ${k}e valeur`, deux = (k) => `la moyenne de la ${k}e et de la ${k + 1}e valeur`;
const cote = (k) => `Compte les valeurs placées avant la ${k}e, puis celles placées après : y en a-t-il autant de chaque côté ?`, paire = (k) => `Compte les valeurs placées avant la ${k}e, puis celles placées après la ${k + 1}e : y en a-t-il autant de chaque côté ?`;
const faux = imp ? [[un(h), cote(h)], [un(h + 2), cote(h + 2)], [deux(h), paire(h)], [deux(h + 1), paire(h + 1)]] : [[un(h), cote(h)], [un(h + 1), cote(h + 1)], [deux(h - 1), paire(h - 1)], [deux(h + 1), paire(h + 1)]];
return qcm({
title: 'Où se trouve la médiane ?', skill: 'Trouver le rang de la médiane',
statement: `On a rangé dans l'ordre croissant ${c} de $${n}$ ${d}. Quelle est la médiane de cette série ?`, bon: imp ? un(h + 1) : deux(h),
faux: [...melange(faux).slice(0, 2), ['la moyenne de la première et de la dernière valeur', 'C\'est le milieu entre les deux valeurs extrêmes. La médiane dépend des rangs : elle laisse autant de valeurs de chaque côté.'], ...faux],
hint1: 'Le nombre de valeurs est-il pair ou impair ? Y a-t-il une seule valeur au milieu ?', hint2: imp ? `On met une valeur à part, au milieu : il en reste $${n - 1}$ à partager en deux moitiés.` : `$${n} \\div 2 = ${h}$ : chaque moitié contient $${h}$ valeurs.`,
solution: imp ? `$${n}$ est impair : il y a une seule valeur au milieu.\n\n$\\dfrac{${n} + 1}{2} = ${h + 1}$. La médiane est la ${h + 1}e valeur : il y a $${h}$ valeurs avant et $${h}$ après.` : `$${n}$ est pair : le milieu tombe entre deux valeurs.\n\nChaque moitié contient $${h}$ valeurs. La coupure passe entre la ${h}e et la ${h + 1}e : la médiane est leur moyenne.`
});
},
() => {
const [c, a, b, u] = pick([['Voici les âges, en années, de cinq joueuses d\'une équipe.', 17, 34, 'ans'], ['Voici les prix, en euros, de cinq places de concert.', 14, 48, '€'], ['Voici le nombre de pages lues chaque jour pendant cinq jours.', 12, 45, 'pages'], ['Voici les durées, en minutes, de cinq trajets en train.', 25, 70, 'min'], ['Voici les masses, en kilogrammes, de cinq valises.', 9, 23, 'kg']]);
const v = cherche(() => tire(Array.from({ length: b - a + 1 }, (_, i) => a + i), 5), (l) => som(l) % 5 === 0 && Math.max(...l) - Math.min(...l) >= 7 && moy(l) !== Math.max(...l) && moy(l) !== Math.min(...l));
const m = moy(v), mx = Math.max(...v), mn = Math.min(...v), S = som(v), bas = mn - rnd(1, 4), haut = mx + rnd(1, 9), w = (x) => `$${x}$ ${u}`;
return qcm({
title: 'Laquelle peut être la moyenne ?', skill: 'Contrôler une moyenne sans la calculer',
statement: `${c}\n\n$$${suite(v)}$$\n\nUne seule de ces réponses peut être leur moyenne. Laquelle ? Essayer de répondre sans calculer.`, bon: w(m),
faux: melange([[w(S), 'C\'est la somme des cinq valeurs. La moyenne s\'obtient en partageant cette somme.'], [w(bas), 'Toutes les valeurs dépassent ce nombre. Un partage égal peut-il donner moins que la plus petite valeur ?'], [w(haut), 'Aucune valeur n\'atteint ce nombre. Un partage égal peut-il donner plus que la plus grande valeur ?'], [w(mx), 'C\'est la plus grande valeur. Pour que la moyenne lui soit égale, il faudrait que toutes les valeurs soient aussi grandes.'], [w(mn), 'C\'est la plus petite valeur. Pour que la moyenne lui soit égale, il faudrait que toutes les valeurs soient aussi petites.']]),
hint1: 'Quelle est la plus petite valeur ? Et la plus grande ? Où la moyenne se place-t-elle ?', hint2: `La moyenne est comprise entre $${mn}$ et $${mx}$.`,
solution: `Les valeurs vont de $${mn}$ à $${mx}$ et ne sont pas toutes égales : la moyenne est strictement comprise entre ces deux nombres. Seule la réponse ${w(m)} convient.\n\nOn vérifie : $\\dfrac{${S}}{5} = ${m}$.`
});
},
() => {
const [phrase, mot, axe] = pick([['ont lu', 'livre', 'livres lus'], ['ont vu', 'film', 'films vus'], ['ont joué', 'match', 'matchs joués'], ['ont fait', 'sortie', 'sorties faites']]), k = rnd(1, 3), sens = pick(['au plus', 'au moins', 'moins de', 'plus de']);
const val = [0, 1, 2, 3, 4], ok = (x, s = sens) => ({ 'au plus': x <= k, 'au moins': x >= k, 'moins de': x < k, 'plus de': x > k }[s]);
const e = cherche(() => val.map(() => rnd(1, 8)), (l) => { const z = som(val.filter((x) => ok(x)).map((x) => l[x])); return som(l) <= 28 && new Set(l).size >= 4 && 2 * z !== som(l) && z !== l[k] && som(l) - z !== l[k]; }), S = (f) => som(val.filter(f).map((x) => e[x])), A = S((x) => ok(x));
const seul = val.filter((x) => ok(x)).length === 1, autre = { 'au plus': 'moins de', 'moins de': 'au plus', 'au moins': 'plus de', 'plus de': 'au moins' }[sens], mots = mot === 'match' ? 'matchs' : pl(2, mot), W = `${k} ${k > 1 ? mots : mot}`;
return exo({
title: '« Au plus », « au moins » sur un diagramme', skill: 'Additionner des effectifs lus sur un diagramme',
statement: `Ce diagramme donne le nombre de ${axe} pendant les vacances par les élèves d'un groupe.${barres({ noms: val.map(String), valeurs: e, pas: 2, axe: 'Nombre d\'élèves' })}En bas, on lit le nombre de ${mots} ; à gauche, le nombre d'élèves.\n\nCombien d'élèves ${phrase} **${sens} $${k}$ ${k > 1 ? mots : mot}** ?`, answer: String(A),
hint1: 'Quelles valeurs, en bas du diagramme, conviennent ?', hint2: `La valeur $${k}$ est-elle comprise dans « ${sens} ${W} » ? Additionne ensuite les effectifs des valeurs qui conviennent.`,
solution: `« ${sens[0].toUpperCase()}${sens.slice(1)} ${W} » : ${seul ? 'la seule valeur qui convient est' : 'les valeurs qui conviennent sont'} ${G.atelier.liste(val.filter((x) => ok(x)).map((x) => `$${x}$`))}.\n\n${seul ? `Le bâton correspondant donne $${A}$ élèves.` : `On additionne leurs effectifs : $${val.filter((x) => ok(x)).map((x) => e[x]).join(' + ')} = ${A}$ élèves.`}`,
fautes: [{ a: String(S((x) => ok(x, autre))), m: sens === 'au plus' || sens === 'au moins' ? `« ${sens[0].toUpperCase()}${sens.slice(1)} ${W} » : la valeur $${k}$ convient-elle ? Relis l'expression.` : `« ${sens[0].toUpperCase()}${sens.slice(1)} ${W} » : la valeur $${k}$ elle-même convient-elle ? Relis l'expression.` },
{ a: String(som(e) - A), m: 'Ce sont les élèves qui ne conviennent pas. De quel côté du diagramme faut-il compter ?' },
{ a: String(som(e)), m: 'C\'est l\'effectif de tout le groupe. Certaines valeurs ne conviennent pas.' },
{ a: String(e[k]), m: `C'est l'effectif de la seule valeur $${k}$. Cherche toutes les valeurs qui conviennent.` }]
});
}
],
2: [
() => {
const cas = rnd(0, 2), [petit, grand] = [rnd(4, 10), rnd(18, 30)], g = cas === 1 ? Array(2).fill(rnd(5, 28)) : pick([[petit, grand], [grand, petit]]);
const [txtG, quoi, a, b, u] = pick([
[(x, y, m, p) => `Dans un club de judo, les $${x}$ filles ont en moyenne $${m}$ ans et les $${y}$ garçons ont en moyenne $${p}$ ans.`, 'l\'âge moyen des membres de ce club', 9, 16, ' ans'],
[(x, y, m, p) => `Une libraire vend $${x}$ romans à $${m}$ € en moyenne et $${y}$ bandes dessinées à $${p}$ € en moyenne.`, 'le prix moyen de tous ces livres', 7, 19, ' €'],
[(x, y, m, p) => `À un tournoi, les $${x}$ joueurs débutants marquent en moyenne $${m}$ points, et les $${y}$ joueurs confirmés en marquent en moyenne $${p}$.`, 'la moyenne de tous les joueurs réunis', 6, 24, ' points'],
[(x, y, m, p) => `Un verger a $${x}$ pommiers, qui donnent en moyenne $${m}$ kg de fruits, et $${y}$ poiriers, qui en donnent en moyenne $${p}$ kg.`, 'la récolte moyenne par arbre', 20, 60, ' kg']
]);
const deb = /joueurs/.test(txtG(1, 2, 3, 4)); let [m, p] = cherche(() => [rnd(a, b), rnd(a, b)], ([x, y]) => x !== y && (x + y) % 2 === 0 && Math.abs(x - y) >= 4 && (!deb || x < y));
const mi = (m + p) / 2, M = (g[0] * m + g[1] * p) / (g[0] + g[1]), k = M < mi ? 0 : M === mi ? 1 : 2, R = Math.round(M * 10) / 10, X = [0, 1, 2].map((i) => (i === 1 ? `exactement $${mi}$${u}` : `${i ? 'plus' : 'moins'} de $${mi}$${u}`));
const grd = g[0] === g[1] ? 'Compare les deux effectifs : l\'un des deux groupes compte-t-il plus que l\'autre ?' : 'Compare les deux effectifs : quel groupe tire la moyenne vers lui ?';
return qcm({
title: 'Réunir deux groupes, sans calculer', skill: 'Prévoir une moyenne pondérée',
statement: `${txtG(g[0], g[1], m, p)}\n\nQuel${/^la /.test(quoi) ? 'le' : ''} est ${quoi} ? Répondre sans poser de calcul.`, bon: X[k],
faux: [0, 1, 2].filter((i) => i !== k).map((i) => [X[i], i === 1 ? 'Tu as fait la moyenne des deux moyennes. Ce n\'est juste que si les deux groupes ont le même effectif.' : grd]),
hint1: `$${mi}$ est le milieu entre $${m}$ et $${p}$. Les deux groupes comptent-ils autant ?`, hint2: g[0] === g[1] ? 'Les deux groupes ont le même effectif.' : `Le groupe de $${Math.max(...g)}$ compte beaucoup plus que celui de $${Math.min(...g)}$.`,
solution: `Le milieu entre $${m}$ et $${p}$ est $${mi}$. ${g[0] === g[1] ? 'Les deux groupes ont le même effectif : ils comptent autant, et la moyenne est exactement ce milieu.' : `Le groupe de $${Math.max(...g)}$ est le plus nombreux : la moyenne est plus proche de $${g[0] > g[1] ? m : p}$ que de $${g[0] > g[1] ? p : m}$.`} C'est donc ${X[k]}.\n\nOn vérifie : $${g[0]} \\times ${m} + ${g[1]} \\times ${p} = ${g[0] * m + g[1] * p}$ et $\\dfrac{${g[0] * m + g[1] * p}}{${g[0] + g[1]}} ${Math.abs(R - M) < 1e-9 ? '=' : '\\approx'} ${nb(R)}$.`
});
},
() => {
const n = pick([6, 8]), h = n / 2, i = h - rnd(0, 1), j = i === h ? h - 1 : h, [c, a, f] = pick([['les temps, en minutes, mis par des élèves pour résoudre une énigme', 4], ['les longueurs, en centimètres, de poissons pêchés', 12, 1], ['les nombres de points marqués à chaque match', 20], ['les âges, en années, des membres d\'une chorale', 15]]);
const v = cherche(() => { const l = [a + rnd(0, 6)]; while (l.length < n) l.push(l[l.length - 1] + rnd(1, 6)); return l; }, (l) => l[h] - l[h - 1] >= 3 && 2 * l[i] !== l[j] + (i === h ? l[h + 1] : l[h - 2])), x = v[i], y = v[j], m = (x + y) / 2, vois = i === h ? v[h + 1] : v[h - 2];
return exo({
title: 'Une valeur cachée, la médiane connue', skill: 'Utiliser la définition de la médiane',
statement: `Voici ${c}, ${f ? 'rangées' : 'rangés'} dans l'ordre croissant. ${f ? 'L\'une d\'elles est cachée et notée' : 'L\'un d\'eux est caché et noté'} $x$.\n\n$$${v.map((z, k) => (k === i ? 'x' : z)).join(' ~;~ ')}$$\n\nLa médiane de cette série est $${nb(m)}$. Combien vaut $x$ ?`, answer: String(x),
hint1: `Il y a $${n}$ valeurs : quelles sont les deux valeurs du milieu ?`, hint2: `La médiane est la moyenne de $x$ et de $${y}$.`,
solution: `Il y a $${n}$ valeurs. La médiane est la moyenne de la ${h}e et de la ${h + 1}e : ce sont $${i < j ? 'x' : y}$ et $${i < j ? y : 'x'}$.\n\nLeur somme vaut donc $2 \\times ${nb(m)} = ${2 * m}$, et $x = ${2 * m} - ${y} = ${x}$.\n\nOn contrôle : la série reste bien rangée.`,
fautes: [{ a: rep(m), m: `C'est la médiane. Elle est au milieu entre $x$ et une autre valeur : laquelle ?` }, { a: rep((m + y) / 2), m: 'Tu as fait la moyenne de la médiane et d\'une valeur du milieu. Ici, c\'est la médiane qui est la moyenne de deux valeurs.' }, { a: String(2 * m), m: 'C\'est la somme des deux valeurs du milieu. Il reste à retirer celle que tu connais.' }, { a: rep(2 * m - vois), m: 'Repère bien les deux valeurs du milieu : il doit y avoir autant de valeurs avant qu\'après.' }, { a: rep((y + vois) / 2), m: 'Tu as pris le milieu entre les deux valeurs voisines. L\'énoncé donne une autre information : la médiane.' }]
});
},
() => {
const N = rnd(18, 160), p = prenom(), X = ['la moyenne', 'la médiane', 'la valeur la plus fréquente', 'la plus grande valeur'];
const [t, k, why] = pick([
[`Une cantine a noté la quantité de pain mangée par $${N}$ élèves. Elle veut prévoir le total pour un collège de $${5 * rnd(50, 130)}$ élèves.`, 0, 'La moyenne donne la part de chacun si tout était partagé également. On la multiplie par le nombre d\'élèves pour estimer le total.'],
[`Des amis ont dépensé des sommes différentes pendant un week-end. ${p.nom} veut calculer combien chacun aurait payé en partageant tout également.`, 0, 'Partager un total également, c\'est calculer une moyenne.'],
[`${p.nom} a couru une course avec $${N}$ autres personnes. ${p.il === 'il' ? 'Il' : 'Elle'} veut savoir si son temps est dans la moitié la plus rapide.`, 1, 'La médiane sépare les temps rangés en deux moitiés : on compare son temps à la médiane.'],
[`Une entreprise de $${N}$ personnes veut annoncer un salaire tel qu'une moitié du personnel gagne au moins cette somme, et l'autre moitié au plus.`, 1, 'C\'est la définition de la médiane : elle partage la série en deux moitiés.'],
[`Un magasin connaît les tailles des $${N}$ T-shirts vendus ce mois-ci. ${p.nom} veut savoir quelle taille commander en plus grande quantité.`, 2, 'On regarde quelle taille revient le plus souvent.'],
[`Un théâtre a noté le jour de venue de ses $${N}$ spectateurs. ${p.nom} veut savoir quel jour prévoir le plus de personnel.`, 2, 'On cherche le jour qui revient le plus souvent. On ne peut même pas calculer de moyenne avec des jours !'],
[`$${N}$ camions doivent passer sous un pont. ${p.nom} connaît leurs hauteurs et veut savoir s'ils passeront tous.`, 3, 'Si le camion le plus haut passe, tous les autres passent aussi.'],
[`${p.nom} connaît les tailles de $${N}$ visiteurs. ${p.il === 'il' ? 'Il' : 'Elle'} veut fabriquer une porte assez haute pour que personne ne se baisse.`, 3, 'Si la personne la plus grande passe sans se baisser, tout le monde passe.']]);
const M = ['La moyenne partage un total également. Est-il question d\'un total ou d\'un partage dans cette situation ?', 'La médiane sépare la série rangée en deux moitiés. Est-il question d\'une moitié dans cette situation ?', 'Cette valeur est celle qui revient le plus souvent. Est-ce ce que l\'on cherche ici ?', 'Une seule valeur, la plus élevée, décide-t-elle de la réponse dans cette situation ?'];
return qcm({
title: 'Quel nombre répond à la question ?', skill: 'Choisir un indicateur', statement: `${t}\n\nQuel nombre ou quelle information faut-il chercher dans la série ?`, bon: X[k], faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [X[i], M[i]]),
hint1: 'Reformule la question : parle-t-on d\'un partage, d\'une moitié, d\'un cas courant ou d\'un cas extrême ?', hint2: ['Un total est réparti ou reconstitué.', 'La série est coupée en deux groupes de même effectif.', 'On cherche ce qui revient le plus.', 'Il faut que cela convienne à tous, sans exception.'][k],
solution: `${why}\n\nIl faut chercher ${X[k]}.`
});
}
],
3: [
() => {
const n = pick([5, 5, 7]), h = (n - 1) / 2, but = pick(['+0', '-0', '++', '--', '00']), sg = (x) => (x > 1e-9 ? '+' : x < -1e-9 ? '-' : '0');
const [obj, un] = pick([['jeux', 'Le jeu'], ['livres', 'Le livre'], ['gâteaux', 'Le gâteau'], ['bouquets', 'Le bouquet']]);
const [v, w, ph] = cherche(() => {
const l = tri(tire(Array.from({ length: 34 }, (_, i) => i + 7), n)), z = [...l], r = Math.random();
if (r < 0.25 && but[0] === but[1] && but !== '00') { const k = rnd(2, 5), s = but[0] === '+' ? 1 : -1; return [l, l.map((x) => x + s * k), `Tous les prix ${s > 0 ? 'augmentent' : 'baissent'} de $${k}$ €.`]; }
if (but === '00') { const i = rnd(0, h - 1), j = rnd(h + 1, n - 1), k = rnd(2, 6), s = pick([1, -1]); z[i] += s * k; z[j] -= s * k; return [l, z, `${un} à $${l[i]}$ € ${s > 0 ? 'augmente' : 'baisse'} de $${k}$ €, et celui à $${l[j]}$ € ${s > 0 ? 'baisse' : 'augmente'} de $${k}$ €.`]; }
const i = pick([0, h, n - 1, rnd(0, n - 1)]); z[i] = Math.max(2, l[i] + rnd(3, 30) * pick([1, -1])); return [l, z, `${un} à $${l[i]}$ € passe à $${z[i]}$ €.`];
}, ([l, z]) => new Set(z).size === n && Math.min(...z) >= 2 && sg(som(z) - som(l)) + sg(med(z) - med(l)) === but);
const mot = { '+': 'augmente', '-': 'baisse', 0: 'ne change pas' }, P = (c) => `La moyenne ${mot[c[0]]}, la médiane ${mot[c[1]]}.`;
const faux = melange(['+0', '-0', '++', '--', '00', '0' + pick(['+', '-'])].filter((c) => c !== but)).map((c) => [P(c), c[0] !== but[0] && c[1] !== but[1] ? 'Les deux sont à revoir. Pour la moyenne, compare les totaux ; pour la médiane, range la nouvelle série.' : c[0] !== but[0] ? 'Tu as raison pour la médiane. Pour la moyenne, compare le total des prix avant et après.' : 'Tu as raison pour la moyenne. Pour la médiane, range la nouvelle série et cherche son milieu.']);
const S = [som(v), som(w)], q2 = tri(w);
return qcm({
title: 'Un prix change : moyenne et médiane', skill: 'Prévoir l\'effet d\'un changement sur la moyenne et la médiane',
statement: `Voici les prix, en euros, de $${n}$ ${obj}, rangés dans l'ordre croissant :\n\n$$${suite(v)}$$\n\n${ph} Que se passe-t-il ?`, bon: P(but), faux,
hint1: 'La moyenne dépend du total. La médiane dépend seulement de la valeur du milieu, une fois la série rangée.', hint2: `Total avant : $${S[0]}$ € ; total après : $${S[1]}$ €. Range maintenant la nouvelle série.`,
solution: `**Moyenne.** Le nombre de prix ne change pas. Le total ${S[0] === S[1] ? `reste égal à $${S[0]}$ €` : `passe de $${S[0]}$ € à $${S[1]}$ €`} : la moyenne ${mot[but[0]]}.\n\n**Médiane.** La nouvelle série rangée est $${q2.join('$ ; $')}$. La valeur du milieu ${v[h] === q2[h] ? `est toujours $${v[h]}$ €` : `passe de $${v[h]}$ € à $${q2[h]}$ €`} : la médiane ${mot[but[1]]}.`
});
},
() => {
const P = prenoms(2), eg = rnd(0, 1) === 1, serre = () => tri(tire([0, 1, 2, 3, 4, 5, 6], 5)), large = () => tri(tire(Array.from({ length: 17 }, (_, i) => i + 3), 5)), et = (l) => l[4] - l[0];
const [a, b] = cherche(() => { const z = serre(), l2 = large(), c = eg ? Math.round((som(l2) - som(z)) / 5) : rnd(6, 12), l = [z.map((x) => x + c), l2]; return rnd(0, 1) ? l : l.reverse(); }, ([x, y]) => (eg ? som(x) === som(y) : Math.abs(som(x) - som(y)) >= 5) && Math.abs(et(x) - et(y)) >= 4 && med(x) !== med(y));
const X = (v) => 12 + 15.4 * v, ligne = (l, y, c, nom) => T(17, y - 11, nom, { a: 'start', t: 14, g: 700, c, h: 1 }) + L(X(0), y, X(20), y, { c: C.gris, w: 1 }) + l.map((v) => point([X(v), y], c)).join('');
const F = fig(`Deux séries de cinq notes placées sur un axe de 0 à 20. ${P[0].nom} : ${a.join(', ')}. ${P[1].nom} : ${b.join(', ')}.`,
Array.from({ length: 21 }, (_, v) => L(X(v), v % 2 ? 100 : 22, X(v), 110, { c: v % 2 ? C.encre : C.gris, w: v % 2 ? 1 : 0.5 }) + (v % 2 ? '' : T(X(v), 128, v, { t: 13 }))).join('') + ligne(a, 44, C.bleu, P[0].nom) + ligne(b, 84, C.orange, P[1].nom) + L(X(0), 105, X(20), 105));
const S = [a, b], lire = (l) => `$${l.join('$ ; $')}$`;
const pool = () => {
const i = rnd(0, 1), j = 1 - i, faussM = pick(S[i].filter((x) => x !== med(S[i]))), vm = pick([med(S[i]), faussM]), ve = pick([et(S[j]), S[j][4]]), k = rnd(0, 1), nbre = S[j].filter((x) => x >= med(S[i])).length;
return [
{ t: `La médiane des notes ${P[i].de} est $${vm}$.`, v: vm === med(S[i]), p: `Les notes ${P[i].de} sont ${lire(S[i])} : la 3e est $${med(S[i])}$.` },
{ t: `${P[0].nom} et ${P[1].nom} ont la même moyenne.`, v: som(a) === som(b), p: `Les totaux sont $${som(a)}$ et $${som(b)}$, pour cinq notes chacun.` },
{ t: `L'étendue des notes ${P[j].de} est $${ve}$.`, v: ve === et(S[j]), p: `$${S[j][4]} - ${S[j][0]} = ${et(S[j])}$.` },
{ t: `Les notes ${P[k].de} sont plus étalées que celles ${P[1 - k].de}.`, v: et(S[k]) > et(S[1 - k]), p: `Les étendues sont $${et(a)}$ pour ${P[0].nom} et $${et(b)}$ pour ${P[1].nom}.` },
{ t: `Au moins trois notes ${P[j].de} sont supérieures ou égales à $${med(S[i])}$.`, v: nbre >= 3, p: `Parmi ses notes, ${lire(S[j])}, il y en a $${nbre}$.` },
{ t: `L'élève dont l'étendue est la plus ${pick(['grande', 'petite'])} a forcément la meilleure moyenne.`, v: false, p: 'L\'étendue mesure un écart, pas un niveau : elle ne permet pas de savoir qui a la meilleure moyenne.' }];
};
const choix = cherche(() => tire(pool(), 4), (l) => l.some((x) => x.v) && l.filter((x) => !x.v).length >= 1);
return multi({
titre: 'Pour aller plus loin : deux séries sur un axe', competence: 'Comparer deux séries', sujet: `${PLUS}\n\nChaque point est une note sur 20.${F}`, propositions: choix,
indice: 'Lis d\'abord les cinq notes de chaque élève, dans l\'ordre.', indice2: 'Médiane : la 3e note. Étendue : la plus grande note moins la plus petite. Moyennes : compare les totaux.'
});
}
],
4: [
() => {
const [obj, tete, ligne, lo, hi] = pick([['les notes d\'un groupe à un devoir', 'Note', 'Élèves', 7, 18], ['les âges des membres d\'un club', 'Âge (ans)', 'Membres', 10, 17], ['les buts d\'une équipe à chaque match', 'Buts', 'Matchs', 0, 6], ['la durée des morceaux d\'une liste de musique', 'Durée (min)', 'Morceaux', 2, 8]]);
const { v, e, k, m } = cherche(() => { const V = tri(tire(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i), 4)), E = V.map(() => rnd(1, 9)); return { v: V, e: E, k: rnd(0, 3), m: moy(deplie(V, E)) }; },
(d) => Number.isInteger(d.m * 2) && Math.abs(d.v[d.k] - d.m) > 1 && d.e[d.k] >= 2 && !d.e.some((x, i) => i !== d.k && x === d.e[d.k]) && ![d.e[d.k], d.e[d.k] * Math.abs(d.v[d.k] - d.m)].includes(som(d.e) - d.e[d.k]));
const n = e[k], autres = som(e) - n, bas = som(v.map((x, i) => (i !== k && x < m ? (m - x) * e[i] : 0))), haut = som(v.map((x, i) => (i !== k && x > m ? (x - m) * e[i] : 0))), D = Math.abs(bas - haut), d = Math.abs(v[k] - m), sup = v[k] > m;
return exo({
title: 'Un effectif caché par une tache', skill: 'Utiliser une moyenne pour retrouver un effectif',
statement: `Ce tableau donne ${obj}. Une tache cache un effectif.\n\n${tableau([[tete, ...v.map(String)], [ligne, ...e.map((x, i) => (i === k ? '?' : String(x)))]])}\n\nLa moyenne de la série est exactement $${nb(m)}$. Quel est l'effectif caché ?`, answer: String(n),
hint1: 'Compare chaque valeur à la moyenne. Ce qui dépasse la moyenne doit compenser exactement ce qui manque.', hint2: `Sans la colonne cachée, il manque $${nb(bas)}$ au total sous la moyenne, et il y a $${nb(haut)}$ en trop au-dessus.`,
solution: `On compare chaque valeur à la moyenne $${nb(m)}$, sans la colonne cachée.\n\n• Au-dessous, il manque en tout $${nb(bas)}$.\n• Au-dessus, il y a en tout $${nb(haut)}$ de trop.\n\nPour équilibrer, la valeur $${v[k]}$ doit ${sup ? 'apporter' : 'faire manquer'} $${nb(D)}$. Chaque fois qu'elle apparaît, elle est ${sup ? 'au-dessus' : 'au-dessous'} de la moyenne de $${nb(d)}$ : il en faut $${nb(D)} \\div ${nb(d)} = ${n}$.\n\nOn vérifie : la somme des valeurs est $${som(deplie(v, e))}$, l'effectif total est $${som(e)}$, et $\\dfrac{${som(deplie(v, e))}}{${som(e)}} = ${nb(m)}$.\n\nAutre méthode : on note $n$ l'effectif caché et on résout une équation.`,
fautes: [{ a: String(autres), m: 'C\'est l\'effectif des autres colonnes. Il faut utiliser la moyenne pour trouver celui qui est caché.' }, { a: String(som(e)), m: 'C\'est l\'effectif total de la série. On demande seulement celui de la colonne tachée.' }, { a: rep(D), m: 'C\'est l\'écart total à compenser. Combien chaque valeur de la colonne cachée en compense-t-elle ?' }, { a: String(som(deplie(v, e)) - n * v[k]), m: 'C\'est la somme des valeurs connues. Compare-la à ce qu\'elle devrait être avec cette moyenne.' }]
});
},
() => {
const n = pick([5, 5, 7]), h = (n - 1) / 2, [amis, obj, act] = pick([['amis', 'champignons', 'ont ramassé'], ['amies', 'coquillages', 'ont ramassé'], ['enfants', 'œufs en chocolat', 'ont trouvé'], ['pêcheurs', 'poissons', 'ont pris']]), nom = { 5: 'Cinq', 7: 'Sept' }[n];
const f = amis === 'amies' ? 'e' : '', [m, M] = cherche(() => [rnd(3, 9), rnd(3, 12)], ([x, y]) => { const z = n * y - h - h * x; return z >= x + 3 && z <= 45 && y !== x && x !== n - 1 && (n === 5 || x > 3); }), S = n * M, x = S - h - h * m, dist = som(Array.from({ length: h }, (_, i) => i + 1)) + som(Array.from({ length: h }, (_, i) => m + i));
return exo({
title: 'La plus grande valeur possible', skill: 'Raisonner avec une moyenne et une médiane',
statement: `${nom} ${amis} ${act} des ${obj}. Chacun${f} en a au moins un. La **médiane** des $${n}$ nombres est $${m}$ et leur **moyenne** est $${M}$.\n\n**Au maximum**, combien ${/^œ/.test(obj) ? 'd\'' : 'de '}${obj} une seule de ces personnes peut-elle avoir ?`, answer: String(x),
hint1: 'Calcule le total. Pour que le plus grand nombre soit le plus grand possible, comment choisir les autres ?', hint2: `Le total est $${S}$. Range les $${n}$ nombres : celui du milieu vaut $${m}$, et ceux placés après lui valent au moins $${m}$.`,
solution: `Le total est $${n} \\times ${M} = ${S}$. On range les $${n}$ nombres dans l'ordre croissant et on prend tous les autres **les plus petits possible**.\n\n• Les $${h}$ premiers valent au moins $1$ : on prend $1$.\n• Celui du milieu est la médiane : $${m}$.\n• ${h === 2 ? 'Le suivant vaut' : `Les $${h - 1}$ suivants valent`} au moins $${m}$ : on prend $${m}$.\n\nLe plus grand vaut alors $${S} - ${h} \\times 1 - ${h} \\times ${m} = ${x}$.\n\nLa série $${[...Array(h).fill(1), ...Array(h).fill(m), x].join('$ ; $')}$ convient, et on ne peut pas faire mieux.`,
fautes: [{ a: String(S), m: `C'est le total. Les autres en ont aussi : chacun${f} en a au moins un.` }, { a: String(S - n + 1), m: 'Si tous les autres n\'en ont qu\'un, le nombre du milieu vaut $1$. La médiane donnée est-elle respectée ?' }, { a: String(S - (n - 1) * m), m: 'As-tu donné à tous les autres la valeur de la médiane ? Ceux placés avant elle peuvent avoir moins.' }, { a: String(S - h * m), m: `As-tu oublié ceux qui en ont le moins ? Chacun${f} en a au moins un.` }, { a: String(S - dist), m: 'Rien n\'oblige les nombres à être tous différents : plusieurs peuvent être égaux.' }, { a: String(S - m), m: 'Seul le nombre du milieu a été retiré du total. Que peuvent valoir les autres, au minimum ?' }]
});
},
() => {
const n = pick([5, 7]), h = (n - 1) / 2, r = tri(tire(Array.from({ length: 30 }, (_, i) => i + 8), n)), m = r[h];
const s = cherche(() => melange(r), (l) => l[h] !== m), bas = () => rnd(1, m - 1, r), haut = () => rnd(m + 1, m + 30, r);
const V = [() => [bas(), haut()], () => [bas(), rnd(60, 90)], () => [m, haut()], () => [m, bas()]], F = [() => [bas(), bas()], () => [haut(), haut()], () => [haut(), rnd(60, 90)]];
const k = rnd(1, 3), paires = cherche(() => [...tire(V, k).map((g) => [g(), true]), ...tire(F, 4 - k).map((g) => [g(), false])], (l) => l.every(([p]) => p[0] !== p[1]) && new Set(l.map(([p]) => tri(p).join())).size === 4);
return multi({
titre: 'Ajouter deux valeurs sans changer la médiane', competence: 'Raisonner sur la médiane',
sujet: `Voici une série de $${n}$ valeurs :\n\n$$${suite(s)}$$\n\nOn lui ajoute deux valeurs.`, question: 'Quelles paires laissent la médiane inchangée ?',
propositions: melange(paires).map(([p, v]) => { const l = tri(p), nv = med([...r, ...p]); return { t: `$${l[0]}$ et $${l[1]}$`, v, p: v ? (l.includes(m) ? `L'une des valeurs est égale à la médiane $${m}$ : le milieu reste $${m}$.` : `Une valeur de chaque côté de $${m}$ : le milieu reste $${m}$.`) : `Les deux valeurs sont ${l[0] > m ? 'plus grandes' : 'plus petites'} que $${m}$ : le milieu se décale, la médiane devient $${nv}$.` }; }),
indice: 'Commence par ranger la série et par trouver sa médiane.', indice2: `La médiane est $${m}$. Où se placent les deux nouvelles valeurs par rapport à elle ?`
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4D1"] = "1b84b3";
