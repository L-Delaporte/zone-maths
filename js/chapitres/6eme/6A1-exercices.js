// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N1.js, js/familles/6N2.js, js/familles/6N3.js, js/familles/6N4.js, js/familles/6N5.js, js/familles/6N6.js, js/familles/6N7.js, js/familles/6N8.js, js/familles/6P1.js, js/familles/6M1.js, js/familles/6M2.js, js/familles/6M3.js, js/familles/6M4.js, js/familles/6G1.js, js/familles/6G2.js, js/familles/6G3.js, js/familles/6G4.js, js/familles/6G5.js, js/familles/6D1.js, js/familles/6D2.js, js/familles/6A1.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6Fgrid(start, target) {
const n = 8, s = 26, x0 = 30, yTop = 12;
const W = x0 + n * s + 12, H = yTop + n * s + 30;
let inner = '';
for (let i = 0; i <= n; i++) {
inner += `<line x1="${x0 + i * s}" y1="${yTop}" x2="${x0 + i * s}" y2="${yTop + n * s}" stroke="var(--border-color, #94a3b8)" stroke-width="1"/>`;
inner += `<line x1="${x0}" y1="${yTop + i * s}" x2="${x0 + n * s}" y2="${yTop + i * s}" stroke="var(--border-color, #94a3b8)" stroke-width="1"/>`;
}
for (let i = 0; i < n; i++) {
inner += this._6svgText(x0 + i * s + s / 2, yTop + n * s + 18, 'ABCDEFGH'[i], { size: 11, weight: '700' });
inner += this._6svgText(x0 - 10, yTop + (n - 1 - i) * s + s / 2 + 4, String(i + 1), { size: 11, weight: '700' });
}
const cell = (p, color, label) => {
const cx = x0 + (p[0] - 1) * s + s / 2, cy = yTop + (n - p[1]) * s + s / 2;
return `<circle cx="${cx}" cy="${cy}" r="9" fill="${color}" fill-opacity="0.85"/>` + this._6svgText(cx, cy + 4, label, { size: 10, fill: '#ffffff', weight: '800' });
};
inner += cell(start, '#7c3aed', 'R');
if (target) inner += cell(target, '#15803d', 'T');
const nomCase = (p) => 'ABCDEFGH'[p[0] - 1] + p[1];
return this._6svg(W, H, inner, 260).replace('<svg ', `<svg role="img" aria-label="Quadrillage : colonnes A à H, lignes 1 à 8 de bas en haut. Le robot R est en ${nomCase(start)}.${target ? ` La case à atteindre, T, est ${nomCase(target)}.` : ''}" `);
},
_6Fcell(p) {
return 'ABCDEFGH'[p[0] - 1] + p[1];
},
_6FDIRS: {
D: { dx: 1, dy: 0, txt: 'vers la droite', arrow: '→' },
G: { dx: -1, dy: 0, txt: 'vers la gauche', arrow: '←' },
H: { dx: 0, dy: 1, txt: 'vers le haut', arrow: '↑' },
B: { dx: 0, dy: -1, txt: 'vers le bas', arrow: '↓' }
},
_6Frun(start, moves, reps = 1) {
let [c, r] = start;
for (let k = 0; k < reps; k++) {
for (const [d, nb] of moves) {
c += this._6FDIRS[d].dx * nb;
r += this._6FDIRS[d].dy * nb;
if (c < 1 || c > 8 || r < 1 || r > 8) return null;
}
}
return [c, r];
},
_6FmoveTxt(m) {
const d = this._6FDIRS[m[0]];
return `${m[1]} case${m[1] > 1 ? 's' : ''} ${d.txt} (${d.arrow})`;
},
_6FrandomProg(nMoves, maxStep, reps = 1) {
for (let tries = 0; tries < 200; tries++) {
const start = [this.randInt(1, 8), this.randInt(1, 8)];
const moves = [];
let last = null;
for (let i = 0; i < nMoves; i++) {
let d;
do { d = this.randChoice(['D', 'G', 'H', 'B']); } while (d === last);
last = d;
moves.push([d, this.randInt(1, maxStep)]);
}
const end = this._6Frun(start, moves, reps);
if (end && (end[0] !== start[0] || end[1] !== start[1])) return { start, moves, end };
}
return { start: [2, 2], moves: [['D', 2], ['H', 3]], end: [4, 5] };
},
_6FcellDistractors(start, moves, reps, end) {
const swapV = moves.map(([d, n]) => [d === 'H' ? 'B' : d === 'B' ? 'H' : d, n]);
const swapH = moves.map(([d, n]) => [d === 'D' ? 'G' : d === 'G' ? 'D' : d, n]);
const cands = [];
const add = p => { if (p && p[0] >= 1 && p[0] <= 8 && p[1] >= 1 && p[1] <= 8) cands.push(this._6Fcell(p)); };
const run = (mv, rp) => {
let [c, r] = start;
for (let k = 0; k < rp; k++) for (const [d, n] of mv) { c += this._6FDIRS[d].dx * n; r += this._6FDIRS[d].dy * n; }
return [c, r];
};
add(run(swapV, reps));
add(run(swapH, reps));
if (reps > 1) add(run(moves, 1));
add([end[0] + 1, end[1]]);
add([end[0], end[1] - 1]);
add([end[0] - 1, end[1] + 1]);
add([end[1], end[0]]);
return this.shuffle(cands.filter(c => c !== this._6Fcell(end)));
},
_6Ftrace(start, moves, reps = 1) {
let [c, r] = start;
const tours = [];
for (let k = 0; k < reps; k++) {
const cells = [this._6Fcell([c, r])];
for (const [d, nb] of moves) {
c += this._6FDIRS[d].dx * nb;
r += this._6FDIRS[d].dy * nb;
cells.push(this._6Fcell([c, r]));
}
tours.push(cells.join(' → '));
}
return tours;
},
_6Fcarte([o, a]) {
return o === '+' ? `ajouter $${a}$` : o === '-' ? `retirer $${a}$` : `multiplier par $${a}$`;
},
_6FlisteCartes(ops) {
return ops.map((op, i) => `${i + 1}. carte « ${this._6Fcarte(op)} »`).join('\n');
},
_6FexecCartes(x, ops) {
const sym = o => (o === '*' ? '\\times' : o);
let v = x;
const calculs = ops.map(([o, a]) => {
const nv = o === '+' ? v + a : o === '-' ? v - a : v * a;
const tex = `${v} ${sym(o)} ${a} = ${nv}`;
v = nv;
return tex;
});
return {
out: v,
calculs,
premier: `${x} ${sym(ops[0][0])} ${ops[0][1]}`,
etapes: calculs.map((c, i) => `Carte ${i + 1} (« ${this._6Fcarte(ops[i])} ») : $${c}$.`).join('\n')
};
},
_6FtireCartes(n, xMax = 15) {
for (let tries = 0; tries < 200; tries++) {
const x = this.randInt(2, xMax);
const ops = this.shuffle([['+', this.randInt(2, 12)], ['*', this.randInt(2, 6)], ['-', this.randInt(1, 9)]]).slice(0, n);
let v = x, ok = true;
for (const [o, a] of ops) {
v = o === '+' ? v + a : o === '-' ? v - a : v * a;
if (v <= 0) { ok = false; break; }
}
if (ok) return { x, ops };
}
return { x: 5, ops: [['+', 3], ['*', 2]] };
},
generate6A1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const base = (title, extra) => Object.assign({ chapterId: '6A1', tier: t, title: t === 4 ? `Défi : ${title}` : title, skill: 'Modéliser' }, extra);
const gridIntro = (start) => `Un robot R se déplace sur le quadrillage ci-dessous (colonnes A à H, lignes 1 à 8). Il part de la case **${this._6Fcell(start)}**.\n${this._6Fgrid(start)}`;
const progList = (moves) => moves.map(m => `- avancer de ${this._6FmoveTxt(m)}`).join('\n');
if (t === 1) {
const sub = this.randChoice(['case', 'calc', 'pas']);
if (sub === 'case') {
const { start, moves, end } = this._6FrandomProg(this.randInt(2, 3), 4);
const q = base("Exécuter une séquence d'instructions", {
statement: `${gridIntro(start)}\nIl exécute dans l'ordre les instructions suivantes :\n\n${progList(moves)}\n\n**Sur quelle case arrive-t-il ?**`,
hint1: "Exécute les instructions une par une, dans l'ordre, en suivant le robot avec ton doigt.",
hint2: "Droite/gauche : on change de colonne (lettre). Haut/bas : on change de ligne (numéro).",
solution: `On suit le trajet en notant la case atteinte après chaque instruction : ${this._6Ftrace(start, moves)[0]}.\nLe robot arrive en **${this._6Fcell(end)}**.`,
_v: { k: '6A1.case', start, moves, reps: 1 }
});
return this._6mcq(q, this._6Fcell(end), this._6FcellDistractors(start, moves, 1, end));
}
if (sub === 'calc') {
const { x, ops } = this._6FtireCartes(2);
const r = this._6FexecCartes(x, ops);
return base("Programme de calcul à cartes", {
statement: `Un programme de calcul s'écrit avec des cartes, à appliquer dans l'ordre :\n\n${this._6FlisteCartes(ops)}\n\nOn donne le nombre $${x}$ en **entrée**. **Quel nombre obtient-on en sortie ?**`,
type: 'exact', answer: String(r.out), placeholder: 'Ex : 12',
hint1: "Applique les cartes dans l'ordre : le nombre obtenu avec une carte est le nombre de départ de la carte suivante.",
hint2: `Commence par calculer $${r.premier}$.`,
solution: `L'entrée est $${x}$.\n${r.etapes}\nLa sortie est **$${r.out}$**.`,
_v: { k: '6A1.calc', x, ops }
});
}
const { start, moves } = this._6FrandomProg(this.randInt(3, 4), 4);
const total = moves.reduce((s, m) => s + m[1], 0);
return base("Compter les déplacements", {
statement: `${gridIntro(start)}\nIl exécute les instructions :\n\n${progList(moves)}\n\n**Combien de cases le robot a-t-il parcourues au total ?**`,
type: 'exact', answer: String(total), placeholder: 'Ex : 9',
hint1: "Additionne les nombres de cases de chaque instruction.",
hint2: "Le sens du déplacement ne change pas le nombre de cases parcourues.",
solution: `$$${moves.map(m => m[1]).join(' + ')} = ${total}$$\nLe robot a parcouru $${total}$ cases.`,
_v: { k: '6A1.pas', moves }
});
}
if (t === 2) {
const sub = this.randChoice(['repete', 'poly', 'score']);
if (sub === 'repete') {
const reps = this.randInt(2, 3);
const { start, moves, end } = this._6FrandomProg(2, 2, reps);
const q = base("Répéter une séquence (boucle)", {
statement: `${gridIntro(start)}\nIl exécute le programme suivant :\n\n**Répéter ${reps} fois :**\n${progList(moves)}\n\n**Sur quelle case arrive-t-il ?**`,
hint1: `Les deux instructions sont exécutées ${reps} fois de suite, dans l'ordre.`,
hint2: "Tu peux calculer le déplacement d'une seule répétition puis le multiplier.",
solution: `On note la case atteinte après chaque instruction.\n${this._6Ftrace(start, moves, reps).map((tr, i) => `Répétition ${i + 1} : ${tr}.`).join('\n')}\nAprès ${reps} répétitions, le robot arrive en **${this._6Fcell(end)}**.`,
_v: { k: '6A1.case', start, moves, reps }
});
return this._6mcq(q, this._6Fcell(end), this._6FcellDistractors(start, moves, reps, end));
}
if (sub === 'poly') {
const P = this.randChoice([[3, 120, 'un triangle équilatéral'], [4, 90, 'un carré'], [5, 72, 'un pentagone régulier'], [6, 60, 'un hexagone régulier'], [8, 45, 'un octogone régulier']]);
const d = this.randChoice([20, 25, 30, 40, 45, 50, 60, 75, 80, 100].filter((x) => P[0] * x < 600));
const html = this.renderScratch([
'quand drapeau cliqué',
'stylo en position d\'écriture',
`répéter ${P[0]} fois`,
`    avancer de ${d} pas`,
`    tourner droite de ${P[1]} degrés`
]);
return base("Figure tracée par une boucle", {
statement: `Le lutin exécute le script suivant et trace ${P[2]}.\n${html}\n**Quelle est la longueur totale (en pas) du tracé ?**`,
type: 'exact', answer: String(P[0] * d), placeholder: 'Ex : 160',
hint1: `Le bloc « avancer de ${d} pas » est exécuté ${P[0]} fois.`,
hint2: "Une boucle « répéter n fois » exécute n fois les blocs qu'elle contient.",
solution: `$$${P[0]} \\times ${d} = ${P[0] * d}$$\nLe tracé mesure $${P[0] * d}$ pas.`,
_v: { k: '6A1.poly', n: P[0], d }
});
}
const s0 = this.randInt(1, 20), k = this.randInt(3, 10), a = this.randInt(2, 15);
return base("Répéter une carte (boucle)", {
statement: `Un programme de calcul reçoit le nombre $${s0}$ en **entrée**. Il exécute :\n\n**Répéter ${k} fois :**\n- carte « ajouter $${a}$ »\n\n**Quel nombre obtient-on en sortie ?**`,
type: 'exact', answer: String(s0 + k * a), placeholder: 'Ex : 50',
hint1: `La boucle applique la carte $${k}$ fois de suite : à chaque passage, on ajoute $${a}$ au nombre obtenu au passage précédent.`,
hint2: `Commence par calculer $${s0} + ${a}$ : c'est le nombre obtenu après le premier passage.`,
solution: `**Étape 1.** La boucle applique $${k}$ fois la carte : elle ajoute en tout $${k} \\times ${a} = ${k * a}$.\n**Étape 2.** On part de l'entrée : $${s0} + ${k * a} = ${s0 + k * a}$.\nLa sortie est **$${s0 + k * a}$**.`,
_v: { k: '6A1.score', s0, n: k, a }
});
}
if (t === 3) {
const sub = this.randChoice(['depart', 'calc2', 'nbRep']);
if (sub === 'depart') {
const { start, moves, end } = this._6FrandomProg(3, 3);
let cur = end.slice();
const retour = moves.slice().reverse().map(m => {
const dir = this._6FDIRS[m[0]];
const prev = [cur[0] - dir.dx * m[1], cur[1] - dir.dy * m[1]];
const txt = `on annule « ${this._6FmoveTxt(m)} » : de ${this._6Fcell(cur)} on revient en ${this._6Fcell(prev)}`;
cur = prev;
return txt;
});
const q = base("Retrouver la case de départ", {
statement: `Un robot se déplace sur un quadrillage (colonnes A à H, lignes 1 à 8, la ligne 1 étant en bas). Il exécute les instructions :\n\n${progList(moves)}\n\nIl arrive sur la case **${this._6Fcell(end)}**. **De quelle case est-il parti ?**`,
hint1: "Remonte le programme à l'envers : pars de la case d'arrivée et effectue les déplacements inverses, en commençant par la dernière instruction.",
hint2: "L'inverse de « droite » est « gauche », l'inverse de « haut » est « bas ».",
solution: `On remonte le programme depuis ${this._6Fcell(end)}, en commençant par la dernière instruction : ${retour.join(' ; ')}.\nLa case de départ est **${this._6Fcell(start)}**.`,
_v: { k: '6A1.depart', end, moves }
});
const inv = moves.map(([d, n]) => [d, -n]);
const wrong = this._6FcellDistractors(end, inv, 1, start).filter(c => c !== this._6Fcell(end));
return this._6mcq(q, this._6Fcell(start), [...wrong, this._6Fcell(end)]);
}
if (sub === 'calc2') {
const { x, ops } = this._6FtireCartes(this.randChoice([2, 3]), 12);
const r = this._6FexecCartes(x, ops);
return base("Programme de calcul à plusieurs cartes", {
statement: `Un programme de calcul s'écrit avec plusieurs cartes, à appliquer dans l'ordre :\n\n${this._6FlisteCartes(ops)}\n\nOn donne le nombre $${x}$ en **entrée**. **Quel nombre obtient-on en sortie ?**`,
type: 'exact', answer: String(r.out), placeholder: 'Ex : 30',
hint1: "Les cartes s'appliquent de haut en bas : chaque calcul part du nombre que la carte précédente vient de donner.",
hint2: `Commence par calculer $${r.premier}$, puis applique la carte suivante à ce résultat.`,
solution: `L'entrée est $${x}$.\n${r.etapes}\nLa sortie est **$${r.out}$**.`,
_v: { k: '6A1.calc', x, ops }
});
}
const [d, k] = this.randChoice([[1, 4], [1, 5], [1, 6], [1, 7], [2, 2], [2, 3], [2, 3], [3, 2]]);
const horiz = Math.random() < 0.5;
let start, target;
if (horiz) { const c = this.randInt(1, 8 - k * d); const r = this.randInt(1, 8); start = [c, r]; target = [c + k * d, r]; }
else { const r = this.randInt(1, 8 - k * d); const c = this.randInt(1, 8); start = [c, r]; target = [c, r + k * d]; }
const dirTxt = horiz ? 'vers la droite (→)' : 'vers le haut (↑)';
return base("Combien de répétitions ?", {
statement: `Un robot part de la case **${this._6Fcell(start)}** et doit atteindre la case **${this._6Fcell(target)}**.\n${this._6Fgrid(start, target)}\nOn utilise le programme « **répéter ? fois : avancer de ${d} case${d > 1 ? 's' : ''} ${dirTxt}** ».\n**Par quel nombre faut-il remplacer le « ? » ?**`,
type: 'exact', answer: String(k), placeholder: 'Ex : 3',
hint1: "Compte le nombre de cases qui séparent le départ de l'arrivée.",
hint2: `Divise cette distance par $${d}$.`,
solution: `Distance à parcourir : $${k * d}$ case${k * d > 1 ? 's' : ''}. $${k * d} \\div ${d} = ${k}$ : il faut répéter $${k}$ fois.`,
_v: { k: '6A1.nbRep', start, target, d }
});
}
const sub = this.randChoice(['condition', 'angle', 'imbrique', 'choixProg']);
if (sub === 'condition') {
const s = this.randInt(5, 30), a = this.randInt(2, 9), b = this.randInt(2, 6);
const x = this.randInt(1, 40);
const mode = this.randChoice(['sup', 'inf']);
const cond = mode === 'sup' ? x > s : x < s;
const res = cond ? x * b : x + a;
const html = this.renderScratch([
'quand drapeau cliqué',
'demander [Choisis un nombre] et attendre',
'mettre [N] à (réponse)',
`si (N ${mode === 'sup' ? '>' : '<'} ${s}) alors`,
`    mettre [N] à (N * ${b})`,
'sinon',
`    ajouter ${a} à [N]`,
'dire (N)'
]);
return base("Instruction conditionnelle (Scratch)", {
statement: `**Pour aller plus loin** (au-delà du programme de 6e) : ce script utilise une **variable** N et une **instruction conditionnelle** « si … alors … sinon », qui n'exécute qu'une des deux parties selon que la condition est vraie ou fausse.\nOn exécute le script suivant :\n${html}\n**Si l'on répond $${x}$, quel nombre le lutin dit-il ?**`,
type: 'exact', answer: String(res), placeholder: 'Ex : 24',
hint1: `Teste d'abord la condition : $${x}$ est-il strictement ${mode === 'sup' ? 'supérieur' : 'inférieur'} à $${s}$ ?`,
hint2: "Dans un bloc « si … alors … sinon », une seule des deux parties est exécutée : celle du « alors » si la condition est vraie, celle du « sinon » si elle est fausse.",
solution: cond
? `N vaut $${x}$ : la condition est vraie, donc on exécute la partie « alors » et N devient $${x} \\times ${b} = ${res}$.\nLe lutin dit $${res}$.`
: `N vaut $${x}$ : la condition est fausse, donc on exécute la partie « sinon » et N devient $${x} + ${a} = ${res}$.\nLe lutin dit $${res}$.`,
_v: { k: '6A1.condition', x, s, a, b, mode }
});
}
if (sub === 'angle') {
const P = this.randChoice([[3, 'un triangle équilatéral'], [4, 'un carré'], [5, 'un pentagone régulier'], [6, 'un hexagone régulier'], [8, 'un octogone régulier'], [9, 'un ennéagone régulier'], [10, 'un décagone régulier'], [12, 'un dodécagone régulier']]);
const d = this.randChoice([30, 40, 50, 60, 80].filter((x) => P[0] * x <= 540));
const html = this.renderScratch([
'quand drapeau cliqué',
`répéter ${P[0]} fois`,
`    avancer de ${d} pas`,
'    tourner droite de ? degrés'
]);
return base("Angle de rotation pour un polygone régulier", {
statement: `**Pour aller plus loin** (au-delà du programme de 6e).\nOn veut que le lutin trace ${P[1]} (${P[0]} côtés) avec le script :\n${html}\n**Par quel angle (en degrés) faut-il remplacer le « ? » ?**`,
type: 'exact', answer: String(360 / P[0]), placeholder: 'Ex : 90',
hint1: "Après avoir tracé toute la figure, le lutin a fait un tour complet sur lui-même : $360^\\circ$.",
hint2: `Ce tour complet est partagé en $${P[0]}$ rotations égales.`,
solution: `**Étape 1.** Pour tracer la figure fermée, le lutin effectue $${P[0]}$ rotations identiques et revient dans sa direction de départ : il a tourné d'un tour complet, soit $360^\\circ$.\n**Étape 2.** $360^\\circ \\div ${P[0]} = ${360 / P[0]}^\\circ$.\nIl faut remplacer « ? » par **$${360 / P[0]}$**.`,
_v: { k: '6A1.angle', n: P[0] }
});
}
if (sub === 'imbrique') {
const k1 = this.randInt(2, 5), k2 = this.randInt(2, 4), d = this.randChoice([5, 10, 15, 20, 25]), e = this.randInt(0, 1) ? this.randChoice([10, 20, 30]) : 0;
const total = k1 * (k2 * d + e);
const html = this.renderScratch([
'quand drapeau cliqué',
`répéter ${k1} fois`,
`    répéter ${k2} fois`,
`        avancer de ${d} pas`,
...(e ? [`    avancer de ${e} pas`] : []),
'    tourner droite de 90 degrés'
]);
return base("Boucles imbriquées (Scratch)", {
statement: `**Pour aller plus loin** (au-delà du programme de 6e) : une boucle est placée dans une autre boucle.\nLe lutin exécute le script suivant :\n${html}\n**Combien de pas le lutin a-t-il parcourus au total ?**`,
type: 'exact', answer: String(total), placeholder: 'Ex : 120',
hint1: `Calcule d'abord la distance parcourue pendant UNE répétition de la grande boucle.`,
hint2: 'Dans des boucles imbriquées, la boucle intérieure est exécutée en entier à chaque tour de la boucle extérieure.',
solution: `Une répétition de la grande boucle : $${k2} \\times ${d}${e ? ` + ${e}` : ''} = ${k2 * d + e}$ pas.\n$$${k1} \\times ${k2 * d + e} = ${total}$$`,
_v: { k: '6A1.imbrique', k1, k2, d, e }
});
}
let start, target, good;
for (let tries = 0; tries < 100; tries++) {
const reps = this.randInt(2, 3);
const pr = this._6FrandomProg(2, 2, reps);
start = pr.start; target = pr.end; good = { moves: pr.moves, reps };
if (Math.abs(target[0] - start[0]) + Math.abs(target[1] - start[1]) >= 3) break;
}
const fmt = p => `Répéter ${p.reps} fois : ${p.moves.map(([d, n]) => `${n} ${this._6FDIRS[d].arrow}`).join(' puis ')}`;
const variants = [];
const opp = { D: 'G', G: 'D', H: 'B', B: 'H' };
variants.push({ moves: good.moves.map(([d, n]) => [opp[d], n]), reps: good.reps });
variants.push({ moves: good.moves, reps: good.reps + 1 });
variants.push({ moves: [good.moves[0], [opp[good.moves[1][0]], good.moves[1][1]]], reps: good.reps });
variants.push({ moves: [[good.moves[0][0], good.moves[0][1] + 1], good.moves[1]], reps: good.reps });
variants.push({ moves: good.moves.map(([d, n]) => [d === 'D' || d === 'G' ? (d === 'D' ? 'H' : 'B') : (d === 'H' ? 'D' : 'G'), n]), reps: good.reps });
const key = p => { const e = this._6Frun(start, p.moves, p.reps); return e ? this._6Fcell(e) : 'hors'; };
const goodKey = this._6Fcell(target);
const progs = [good, ...variants.filter(p => key(p) !== goodKey)];
const correct = fmt(good);
const opts = progs.slice(1).map(fmt);
const q = base("Choisir le bon programme", {
statement: `Un robot part de la case **${this._6Fcell(start)}** et doit arriver sur la case **${this._6Fcell(target)}** (T).\n${this._6Fgrid(start, target)}\n**Quel programme convient ?** (→ droite, ← gauche, ↑ haut, ↓ bas ; les nombres sont des cases)`,
hint1: "Teste chaque programme en simulant les déplacements sur le quadrillage.",
hint2: "Calcule le déplacement total horizontal et vertical de chaque programme.",
solution: `Le programme « ${correct} » amène bien le robot de ${this._6Fcell(start)} à ${goodKey}. On note la case atteinte après chaque instruction.\n${this._6Ftrace(start, good.moves, good.reps).map((tr, i) => `Répétition ${i + 1} : ${tr}.`).join('\n')}\nLes autres programmes arrivent sur une autre case ou font sortir le robot du quadrillage.`,
_v: { k: '6A1.choixProg', start, target, progs: [good, ...variants].map(p => ({ moves: p.moves, reps: p.reps, label: fmt(p) })) }
});
return this._6mcq(q, correct, opts);
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6A1'];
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
G._6X_origWeight('6A1', 1, 3);
G._6X_origWeight('6A1', 2, 3);
G._6X_origWeight('6A1', 3, 3);
G._6X_origWeight('6A1', 4, 4);
G._6X_add('6A1', 1, function () {
let start, m1, m2, target;
for (;;) {
start = [this.randInt(1, 8), this.randInt(1, 8)];
const d1 = this.randChoice(['D', 'G', 'H', 'B']);
const d2 = this.randChoice(d1 === 'D' || d1 === 'G' ? ['H', 'B'] : ['D', 'G']);
m1 = [d1, this.randInt(2, 5)]; m2 = [d2, this.randInt(1, 4)];
target = this._6Frun(start, [m1, m2]);
if (target) break;
}
const ask = this.randInt(0, 1);
const shown = [m1, m2].map((m, i) => (i === ask ? `avancer de **?** cases ${this._6FDIRS[m[0]].txt} (${this._6FDIRS[m[0]].arrow})` : `avancer de ${this._6FmoveTxt(m)}`));
const mm = ask === 0 ? m1 : m2;
return this._6A_q('6A1', 1, 'Modéliser', {
title: 'Compléter un programme de déplacement',
statement: `Un robot R doit aller de la case **${this._6Fcell(start)}** à la case **${this._6Fcell(target)}** (T).\n${this._6Fgrid(start, target)}\nOn lui donne le programme :\n\n1. ${shown[0]}\n2. ${shown[1]}\n\n**Par quel nombre faut-il remplacer le « ? » ?**`,
type: 'exact', answer: String(mm[1]), placeholder: 'Ex : 3',
hint1: `L'instruction à compléter est un déplacement ${mm[0] === 'D' || mm[0] === 'G' ? 'horizontal : compare les colonnes (lettres)' : 'vertical : compare les lignes (numéros)'} du départ et de l'arrivée.`,
hint2: 'Un déplacement vers la droite ou la gauche change seulement la colonne ; un déplacement vers le haut ou le bas change seulement la ligne.',
solution: `**Étape 1.** Départ ${this._6Fcell(start)}, arrivée ${this._6Fcell(target)}.\n**Étape 2.** ${mm[0] === 'D' || mm[0] === 'G' ? `De la colonne ${'ABCDEFGH'[start[0] - 1]} à la colonne ${'ABCDEFGH'[target[0] - 1]}` : `De la ligne ${start[1]} à la ligne ${target[1]}`}, il y a $${mm[1]}$ case${mm[1] > 1 ? 's' : ''}.\nIl faut remplacer « ? » par **$${mm[1]}$**.`,
_v: { k: '6A1.completer', start, target, moves: [m1, m2], ask }
});
});
G._6X_add('6A1', 2, function () {
let pr, idx, wrong, reached;
for (let tries = 0; tries < 200; tries++) {
pr = this._6FrandomProg(3, 4);
idx = this.randInt(0, 2);
const [d, n] = pr.moves[idx];
const cands = [n + 1, n - 1, n + 2].filter(v => v >= 1 && v <= 6);
wrong = this.randChoice(cands);
const mv = pr.moves.map((m, i) => (i === idx ? [d, wrong] : m));
reached = this._6Frun(pr.start, mv);
if (reached) break;
}
const { start, moves, end } = pr;
const list = moves.map((m, i) => `${i + 1}. avancer de ${this._6FmoveTxt(i === idx ? [m[0], wrong] : m)}`).join('\n');
return this._6A_q('6A1', 2, 'Modéliser', {
title: 'Déboguer un programme',
statement: `Lina veut que son robot aille de la case **${this._6Fcell(start)}** à la case **${this._6Fcell(end)}** (T).\n${this._6Fgrid(start, end)}\nElle a écrit le programme :\n\n${list}\n\nEn le testant, le robot arrive en **${this._6Fcell(reached)}** au lieu de ${this._6Fcell(end)}. Seul le **nombre de cases de l'instruction ${idx + 1}** est faux.\n**Quel nombre faut-il écrire dans l'instruction ${idx + 1} ?**`,
type: 'exact', answer: String(moves[idx][1]), placeholder: 'Ex : 2',
hint1: 'Compare la case atteinte et la case visée : de combien de cases le robot s\'est-il trompé, et dans quelle direction ?',
hint2: 'Déboguer un programme, c\'est l\'exécuter pas à pas pour repérer l\'instruction qui ne produit pas l\'effet voulu, puis la corriger.',
solution: `**Étape 1.** On suit le programme écrit par Lina : ${this._6Ftrace(start, moves.map((m, i) => (i === idx ? [m[0], wrong] : m)))[0]}. Le robot arrive en ${this._6Fcell(reached)} au lieu de ${this._6Fcell(end)} : l'écart vient de l'instruction ${idx + 1} (« ${this._6FmoveTxt([moves[idx][0], wrong])} »).\n**Étape 2.** ${wrong > moves[idx][1] ? `Il est allé ${wrong - moves[idx][1]} case${wrong - moves[idx][1] > 1 ? 's' : ''} trop loin` : `Il lui manque ${moves[idx][1] - wrong} case${moves[idx][1] - wrong > 1 ? 's' : ''}`} ${this._6FDIRS[moves[idx][0]].txt} : $${wrong} ${wrong > moves[idx][1] ? '-' : '+'} ${Math.abs(wrong - moves[idx][1])} = ${moves[idx][1]}$.\nIl faut écrire **$${moves[idx][1]}$** dans l'instruction ${idx + 1}.`,
_v: { k: '6A1.bug', start, end, moves: moves.map((m, i) => (i === idx ? [m[0], null] : m)), idx }
});
});
G._6X_add('6A1', 3, function () {
const mode = this.randChoice(['double', 'mixte', 'alterne']);
let x, k, ops, hint2;
if (mode === 'double') {
x = this.randInt(1, 6); k = this.randInt(3, 5); ops = [['*', 2]];
hint2 = `Premier passage : calcule $${x} \\times 2$. Le passage suivant repart de ce résultat.`;
} else if (mode === 'mixte') {
const a = this.randInt(1, 4);
x = this.randInt(1, 5); k = this.randInt(2, 4); ops = [['+', a], ['*', 2]];
hint2 = `Premier passage : calcule $${x} + ${a}$, puis multiplie le résultat par $2$.`;
} else {
const b = this.randInt(1, 6), a = b + this.randInt(1, 5);
x = this.randInt(2, 12); k = this.randInt(3, 6); ops = [['+', a], ['-', b]];
hint2 = `À chaque passage, on ajoute $${a}$ puis on retire $${b}$ : cherche de combien le nombre augmente en un passage.`;
}
let n = x;
const tours = [];
for (let i = 0; i < k; i++) {
const r = this._6FexecCartes(n, ops);
tours.push(`Passage ${i + 1} : ${r.calculs.map(c => `$${c}$`).join(' ; puis ')}.`);
n = r.out;
}
return this._6A_q('6A1', 3, 'Modéliser', {
title: 'Répéter une séquence de cartes',
statement: `Un programme de calcul reçoit le nombre $${x}$ en **entrée**. Il exécute :\n\n**Répéter ${k} fois :**\n${ops.map(op => `- carte « ${this._6Fcarte(op)} »`).join('\n')}\n\n**Quel nombre obtient-on en sortie ?**`,
type: 'exact', answer: String(n), placeholder: 'Ex : 48',
hint1: 'Note le nombre obtenu à la fin de chaque passage dans la boucle : c\'est le nombre de départ du passage suivant.',
hint2,
solution: `**Étape 1.** On exécute la boucle passage par passage.\n${tours.join('\n')}\n**Étape 2.** Après le dernier passage, la sortie est **$${n}$**.`,
_v: { k: '6A1.boucleCartes', x, ops, n: k }
});
});
G._6X_add('6A1', 4, function () {
const mode = this.randChoice(['double', 'somme', 'mixte']);
let lines, ans, sol, v;
if (mode === 'double') {
const x = this.randInt(1, 6), k = this.randInt(3, 5);
lines = ['quand drapeau cliqué', `mettre [N] à ${x}`, `répéter ${k} fois`, '    mettre [N] à (N * 2)', 'dire (N)'];
const seq = [x]; for (let i = 0; i < k; i++) seq.push(seq[i] * 2);
ans = seq[k];
sol = `Valeurs successives de N : ${seq.map(s => `$${s}$`).join(' → ')}.`;
v = { mode, x, n: k };
} else if (mode === 'somme') {
const k = this.randInt(4, 8);
lines = ['quand drapeau cliqué', 'mettre [S] à 0', 'mettre [C] à 1', `répéter ${k} fois`, '    ajouter (C) à [S]', '    ajouter 1 à [C]', 'dire (S)'];
ans = (k * (k + 1)) / 2;
sol = `C prend les valeurs $1, 2, …, ${k}$ et chacune est ajoutée à S : $S = ${Array.from({ length: k }, (_, i) => i + 1).join(' + ')} = ${ans}$.`;
v = { mode, n: k };
} else {
const x = this.randInt(1, 5), a = this.randInt(1, 4), k = this.randInt(2, 4);
lines = ['quand drapeau cliqué', `mettre [N] à ${x}`, `répéter ${k} fois`, `    ajouter ${a} à [N]`, '    mettre [N] à (N * 2)', 'dire (N)'];
const seq = [x]; let n = x;
const st = [];
for (let i = 0; i < k; i++) { st.push(`$(${n} + ${a}) \\times 2 = ${(n + a) * 2}$`); n = (n + a) * 2; seq.push(n); }
ans = n;
sol = `À chaque tour : ${st.join(' ; ')}.`;
v = { mode, x, a, n: k };
}
return this._6A_q('6A1', 4, 'Modéliser', {
title: 'Variable modifiée dans une boucle',
statement: `**Pour aller plus loin** : une **variable** garde un nombre en mémoire, et ce nombre peut changer pendant le programme.\nOn exécute le script suivant :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
type: 'exact', answer: String(ans), placeholder: 'Ex : 48',
hint1: 'Fais un tableau avec une ligne par tour de boucle et note la valeur de chaque variable à la fin du tour.',
hint2: 'Une variable garde sa valeur d\'un tour de boucle au suivant : chaque instruction utilise la valeur la plus récente.',
solution: `**Étape 1.** On exécute la boucle tour par tour.\n${sol}\n**Étape 2.** À la fin de la boucle, le lutin dit **$${ans}$**.`,
_v: Object.assign({ k: '6A1.boucleVar' }, v)
});
});
G._6X_add('6A1', 4, function () {
const x = this.randInt(2, 15);
const pool = this.shuffle([['+', this.randInt(2, 12)], ['*', this.randInt(2, 5)], ['-', this.randInt(1, 9)]]).slice(0, this.randChoice([2, 3]));
let v = x; const fw = [];
for (const [o, a] of pool) { const nv = o === '+' ? v + a : o === '-' ? v - a : v * a; fw.push([v, o, a, nv]); v = nv; }
if (fw.some(s => s[3] <= 0)) return null;
const res = v;
const sym = o => (o === '*' ? '\\times' : o);
const inv = { '+': '-', '-': '+', '*': '\\div' };
const back = fw.slice().reverse().map(([a0, o, a, nv]) => `$${nv} ${inv[o]} ${a} = ${a0}$`);
return this._6A_q('6A1', 4, 'Raisonner', {
title: 'Retrouver le nombre en entrée',
statement: `Un programme de calcul s'écrit avec des cartes, à appliquer dans l'ordre :\n\n${this._6FlisteCartes(pool)}\n\nLe nombre obtenu en **sortie** est $${res}$. **Quel nombre a-t-on donné en entrée ?**`,
type: 'exact', answer: String(x), placeholder: 'Ex : 7',
hint1: 'Remonte le programme à l\'envers : pars de la sortie et défais les cartes en commençant par la dernière.',
hint2: 'Pour défaire « ajouter » on retire, pour défaire « retirer » on ajoute, pour défaire « multiplier » on divise.',
solution: `**Étape 1.** On remonte les cartes de la dernière à la première : ${back.join(' ; puis ')}.\n**Étape 2 (vérification).** ${fw.map(([a0, o, a, nv]) => `$${a0} ${sym(o)} ${a} = ${nv}$`).join(' ; ')}.\nLe nombre donné en entrée est **$${x}$**.`,
_v: { k: '6A1.inverse', ops: pool, res }
});
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6A1() {
let n, a, m, b;
do { n = rnd(3, 12); a = rnd(2, 9); m = rnd(2, 6); b = rnd(2, 9); } while (n * m === n + a || n + a <= b || n === a || n * m <= b || a === m || a === b);
const cas = rnd(1, 3), u = cas === 1 ? n * m : n + a, v = cas === 1 ? u + a : (cas === 2 ? n : u) * m, w = (cas === 3 ? u : v) - b, juste = (n + a) * m;
return {
type: 'relations', sujet: 'suivre un programme', intro: `Programme : choisir un nombre ; ajouter $${a}$ ; multiplier le résultat par $${m}$ ; retirer $${b}$. ${nom()} choisit $${n}$.`, fausse: cas,
lignes: [
{ t: cas === 1 ? `Premier calcul : $${n} \\times ${m} = ${u}$.` : `Premier calcul : $${n} + ${a} = ${u}$.`, c: `${u} = ${n}+${a}` },
{ t: cas === 1 ? `Deuxième calcul : $${u} + ${a} = ${v}$.` : `Deuxième calcul : $${cas === 2 ? n : u} \\times ${m} = ${v}$.`, c: `${v} = ${juste}` },
{ t: `Troisième calcul : $${cas === 3 ? u : v} - ${b} = ${w}$. Le programme donne $${w}$.`, c: `${w} = ${juste - b}` }
],
pourquoi: [`La première instruction est « ajouter $${a}$ ». On exécute les instructions dans l'ordre où elles sont écrites.`, `Le programme demande de multiplier **le résultat**, c'est-à-dire $${n + a}$, et non le nombre de départ.`, `On retire $${b}$ au dernier nombre obtenu, c'est-à-dire $${juste}$, et non au résultat du premier calcul.`][cas - 1],
correction: `$${n} + ${a} = ${n + a}$, puis $${n + a} \\times ${m} = ${juste}$, puis $${juste} - ${b} = ${juste - b}$.`,
demande: 'Quel nombre le programme donne-t-il ?', reponse: juste - b, cible: `(${n}+${a})*${m}-${b}`,
indice: 'Exécute le programme pas à pas, en notant chaque résultat.', indice2: 'Les instructions s\'exécutent dans l\'ordre, et chacune s\'applique au dernier nombre obtenu.'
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
const liste = G.atelier.liste;
const pl = G.atelier.pl;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const ligne = G.atelierFigures.ligne;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const rect = G.atelierFigures.rect;
const cercle = G.atelierFigures.cercle;
const polygone = G.atelierFigures.polygone;
const fleche = G.atelierFigures.fleche;
const blocs = (...l) => programme(l.flat(), 'scratch');
const NOTER = 'Refais le trajet en notant la case atteinte après chaque instruction. → et ← changent la lettre, ↑ et ↓ changent le numéro.';
const CASE = '\n\n*Écrire le nom de la case, par exemple H9.*';
const DX = [0, 1, 0, -1], DY = [1, 0, -1, 0], FL = '↑→↓←', SENS = ['le haut', 'la droite', 'le bas', 'la gauche'];
const nomC = ([x, y]) => 'ABCDEFGH'[x - 1] + y;
const va = ([x, y], d, n = 1) => [x + n * DX[d], y + n * DY[d]];
const cases = (n) => `${n} ${pl(n, 'case')}`;
const dans = (c, l) => ([x, y]) => x > 0 && y > 0 && x <= c && y <= l;
const egal = (P, Q) => P[0] === Q[0] && P[1] === Q[1];
const suivre = (P, l) => l.reduce((t, d) => [...t, va(t[t.length - 1], d)], [P]);
const fleches = (l) => l.map((d) => FL[d]).join(' ');
const TOURNE = { d: 1, g: 3 }, COTE = { d: 'droite', g: 'gauche' }, AUTRE = { d: 'g', g: 'd' };
const piloter = (P, s, prog) => prog.reduce((e, [k, n]) => (k === 'a' ? { P: va(e.P, e.s, n), s: e.s, t: [...e.t, va(e.P, e.s, n)] } : { ...e, s: (e.s + TOURNE[k]) % 4 }), { P, s, t: [P] });
const dire = ([k, n]) => (k === 'a' ? `avancer de ${cases(n)}` : `tourner à ${COTE[k]}`);
const quadrillage = (c, l, u, dessin, dit) => {
const M = ([x, y]) => [(x - 0.5) * u, (l - y + 0.5) * u]; let s = '';
for (let i = 0; i <= c; i++) s += L(i * u, 0, i * u, l * u, { c: C.gris, w: 0.9 }) + (i < c ? T((i + 0.5) * u, l * u + 17, 'ABCDEFGH'[i], { t: 13, g: 700 }) : '');
for (let j = 0; j <= l; j++) s += L(0, j * u, c * u, j * u, { c: C.gris, w: 0.9 }) + (j < l ? T(-11, (l - j - 0.5) * u + 5, j + 1, { t: 13, g: 700 }) : '');
return fig(`Quadrillage : colonnes A à ${'ABCDEFGH'[c - 1]}, lignes 1 à ${l} de bas en haut. ${dit}`, s + dessin(M));
};
const robot = ([x, y], d, k = 10) => {
const t = d * Math.PI / 2;
return polygone([[0, -1], [0.8, 0.85], [0, 0.4], [-0.8, 0.85]].map(([a, b]) => [x + k * (a * Math.cos(t) - b * Math.sin(t)), y + k * (a * Math.sin(t) + b * Math.cos(t))]), { fond: C.rouge, f: 1, c: C.rouge, w: 1 });
};
const rond = (P, c = C.rouge) => cercle(P[0], P[1], 5.5, { fond: c, f: 1, c, w: 1 });
const route = (t, c = C.bleu) => ligne(t.slice(0, -1), { c, w: 3 }) + fleche(t[t.length - 2], t[t.length - 1], { c, w: 3 });
const croix = ([x, y], u) => rect(x - u / 2, y - u / 2, u, u, { fond: C.gris, f: 0.3, c: C.gris, w: 1 }) + L(x - 7, y - 7, x + 7, y + 7, { w: 2 }) + L(x - 7, y + 7, x + 7, y - 7, { w: 2 });
const cible = ([x, y]) => cercle(x, y, 10, { c: C.vert, w: 2.6 }) + cercle(x, y, 4, { fond: C.vert, f: 1, c: C.vert, w: 1 });
const FORMES = {
rond: (x, y) => cercle(x, y, 8.5, { fond: C.bleu, f: 0.45, c: C.bleu, w: 2 }),
'carré': (x, y) => rect(x - 7.5, y - 7.5, 15, 15, { fond: C.orange, f: 0.45, c: C.orange, w: 2 }),
triangle: (x, y) => polygone([[x, y - 9], [x + 9, y + 7], [x - 9, y + 7]], { fond: C.vert, f: 0.45, c: C.vert, w: 2 })
};
const lire = (s) => s.replace(/<svg[\s\S]*?<\/svg>|<[^>]*>/g, ' ').replace(/\*\*|[$`]/g, '').replace(/\\times/g, '×').replace(/\s+/g, ' ');
const DIR = { haut: 0, droite: 1, bas: 2, gauche: 3 };
const pas = (t) => [...t.matchAll(/avancer de (\d+|\?) cases? vers (?:la |le )(haut|droite|bas|gauche)/g)].map((m) => [DIR[m[2]], Number(m[1]) || 0]);
const lieu = (s) => ['ABCDEFGH'.indexOf(s[0]) + 1, Number(s[1])];
const bout = (P, l, n = 1) => { let Q = P; for (let i = 0; i < n; i++) for (const [d, k] of l) Q = va(Q, d, k); return Q; };
const cartes = (t) => [...t.matchAll(/« (ajouter|retirer|multiplier par) (\d+) »/g)].map((m) => [m[1][0], Number(m[2])]);
const jouer = (x, l) => l.reduce((v, [k, a]) => (k === 'a' ? v + a : k === 'r' ? v - a : v * a), x);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6A1(q, o) {
const t = lire(q.statement), n = (re) => (t.match(re) || []).slice(1).map(Number);
const R = (...l) => l.filter((x) => x && Number.isFinite(x[0]) && x[0] >= 0 && x[0] !== Number(q.answer)).filter((x, i, t2) => t2.findIndex((y) => y[0] === x[0]) === i).map(([a, m]) => ({ a: a === 0 ? '0' : o.decimal(a), m }));
const ENTREE = 'C\'est le nombre donné en entrée. Applique-lui les cartes, une par une.', TOURNER = 'Tu as compté les degrés comme des pas. « tourner » change la direction du lutin, mais ne le fait pas avancer.';
const DEPART = 'As-tu compté la case de départ ? On compte les déplacements : le premier mène à la case suivante.';
switch (q.title) {
case 'Compter les déplacements': {
const m = pas(t), tot = m.reduce((s, x) => s + x[1], 0), [x, y] = bout([0, 0], m);
return R([Math.abs(x) + Math.abs(y), 'C\'est l\'écart entre le départ et l\'arrivée. Ici, on compte toutes les cases parcourues, même quand le robot revient sur ses pas.'], [m.length, 'C\'est le nombre d\'instructions. Chacune peut faire avancer de plusieurs cases.'], [tot + 1, DEPART]);
}
case 'Compléter un programme de déplacement': {
const [a, b] = t.match(/[A-H][1-8]/g).map(lieu), m = pas(t), cache = m.find((x) => x[1] === 0), autre = m.find((x) => x[1] > 0), h = Math.abs(a[0] - b[0]), v = Math.abs(a[1] - b[1]);
if (!cache || !autre) return [];
return R([autre[1], 'C\'est le nombre de l\'autre instruction. Regarde la direction de l\'instruction à compléter.'], [h + v, 'C\'est la longueur de tout le trajet. L\'autre instruction en fait déjà une partie.'], [(cache[0] % 2 ? h : v) + 1, DEPART]);
}
case 'Exécuter une séquence d\'instructions': case 'Répéter une séquence (boucle)': case 'Retrouver la case de départ': {
const m = pas(t), k = n(/Répéter (\d+) fois/)[0] || 1, retour = q.title === 'Retrouver la case de départ', P = lieu(t.match(retour ? /sur la case ([A-H][1-8])/ : /part de la case ([A-H][1-8])/)[1]);
const l = retour ? m.map(([d, c]) => [d, -c]) : m, inv = (p) => l.map(([d, c]) => [d, d % 2 === p ? -c : c]), nom = (Q) => (Q.every((x) => x > 0 && x < 9) ? nomC(Q) : '');
const choix = [
[nom(P), retour ? 'C\'est la case d\'arrivée. On cherche d\'où le robot est parti.' : 'C\'est la case de départ. Exécute les instructions une par une.'],
retour && [nom(bout(P, m)), 'As-tu suivi les instructions dans le sens du programme, à partir de l\'arrivée ? Pour remonter, on fait les déplacements contraires.'],
k > 1 && [nom(bout(P, l)), 'Le robot est là après un seul passage. La boucle recommence toute la séquence, à partir de cette case.'],
[nom(bout(P, inv(0), k)), 'As-tu confondu le haut et le bas ? Vers le haut, le numéro de la ligne augmente ; vers le bas, il diminue.'],
[nom(bout(P, inv(1), k)), 'As-tu confondu la droite et la gauche ? Vers la droite, on avance dans l\'alphabet ; vers la gauche, on recule.']
].filter((x) => x && x[0]);
return [...choix.map(([a, mes]) => ({ a, m: mes })), { a: /^[A-H][1-8]$/, m: NOTER }];
}
case 'Déboguer un programme': {
const m = pas(t), [i] = n(/cases de l'instruction (\d)/), [B, D] = [/à la case ([A-H]\d)/, /arrive en ([A-H]\d)/].map((re) => lieu(t.match(re)[1])), e = Math.abs(D[0] - B[0]) + Math.abs(D[1] - B[1]), ecrit = m[i - 1][1], juste = Number(q.answer);
return R([ecrit, 'C\'est le nombre déjà écrit dans le programme. Avec lui, le robot n\'arrive pas sur la bonne case.'], [e, 'C\'est l\'écart entre la case atteinte et la case voulue. Il faut encore corriger le nombre écrit dans l\'instruction.'], [2 * ecrit - juste, 'Tu as corrigé dans le mauvais sens. Le robot est-il allé trop loin, ou pas assez ?']);
}
case 'Combien de répétitions ?': {
const [A, B] = t.match(/[A-H][1-8]/g).map(lieu), d = Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1]), [p] = n(/avancer de (\d+)/);
return R(p > 1 && [d, `C'est le nombre de cases à parcourir. Chaque passage en fait $${p}$ : combien de passages cela demande-t-il ?`], p > 1 && [p, 'C\'est le nombre de cases d\'un seul passage. Combien de cases y a-t-il à parcourir en tout ?'], p > 1 && [d - p, 'Tu as soustrait. On cherche combien de fois un passage est contenu dans tout le trajet : c\'est une division.'], p > 1 && [d * p, 'Tu as multiplié. On connaît déjà la longueur totale : on cherche combien de passages elle contient.']);
}
case 'Défi : Choisir le bon programme': {
const P = lieu(t.match(/de la case ([A-H]\d)/)[1]);
return q.options.map((s) => {
const [k] = o.nombres(s), l = [...s.matchAll(/(\d+) ([↑→↓←])/g)].map((m) => [FL.indexOf(m[2]), Number(m[1])]); let Q = P, dehors = false;
for (let i = 0; i < k; i++) for (const [d, c] of l) { Q = va(Q, d, c); dehors = dehors || !dans(8, 8)(Q); }
return { a: s, m: dehors ? 'Exécute ce programme case par case : le robot sort du quadrillage.' : `Exécute ce programme case par case : le robot arrive en ${nomC(Q)}.` };
});
}
case 'Déplacement sur un quadrillage':
return R([3, 'Tu as compté les flèches vers la droite. Une flèche vers la gauche annule l\'une d\'elles.'], [4, 'Tu as compté toutes les flèches horizontales. Une flèche vers la gauche ramène le robot en arrière.'], [6, 'C\'est le nombre de flèches du programme. On demande la position à droite du départ.']);
case 'Programme de calcul à cartes': case 'Programme de calcul à plusieurs cartes': case 'Entrée et sortie d\'un programme de calcul': {
const [x] = n(/nombre (\d+) en entrée/), l = cartes(t), z = l.length - 1;
return R([x, ENTREE], [jouer(x, l.slice(0, 1)), 'Tu t\'es arrêté après la première carte. Applique la suivante au nombre obtenu.'], z > 1 && [jouer(x, l.slice(0, 2)), 'Il reste une carte à appliquer au nombre obtenu.'],
[jouer(x, [l[z]]), 'Tu as appliqué la dernière carte au nombre donné en entrée. Elle s\'applique au dernier nombre obtenu.'], [jouer(x, l.slice().reverse()), 'C\'est ce qu\'on obtient en partant de la dernière carte. On applique les cartes de haut en bas.'],
[jouer(x, l.map(([k, a]) => [k === 'm' ? 'a' : k, a])), 'As-tu ajouté au lieu de multiplier ? Relis chaque carte.']);
}
case 'Répéter une carte (boucle)': {
const [x, k, a] = [...n(/nombre (\d+) en entrée/), ...n(/Répéter (\d+) fois/), ...n(/ajouter (\d+)/)];
return R([x, ENTREE], [x + a, 'C\'est le nombre obtenu après un seul passage. La boucle recommence avec ce nombre.'], [k * a, 'C\'est ce que la boucle ajoute en tout. Le programme ne part pas de zéro : relis l\'entrée.'], [(x + a) * k, 'Tu as aussi répété l\'entrée. Seule la carte est dans la boucle : l\'entrée ne compte qu\'une fois.'], [x + k + a, 'Tu as ajouté le nombre de passages. La carte est appliquée à chaque passage : c\'est une multiplication.'], [x + (k - 1) * a, `C'est le nombre obtenu avant le dernier passage. Compte bien $${k}$ passages.`]);
}
case 'Répéter une séquence de cartes': {
const [x, k] = [...n(/nombre (\d+) en entrée/), ...n(/Répéter (\d+) fois/)], l = cartes(t), f = (l2, m) => Array(m).fill(l2).flat();
return R([x, ENTREE], [jouer(x, l), 'C\'est le nombre obtenu après un seul passage. La boucle recommence avec ce nombre.'], [jouer(x, f(l, k - 1)), `C'est le nombre obtenu avant le dernier passage. Compte bien $${k}$ passages.`],
l.length > 1 && [jouer(x, l.flatMap((c) => f([c], k))), 'As-tu répété chaque carte séparément ? À chaque passage, on applique toutes les cartes, puis on recommence.'], l.length > 1 && [jouer(x, [...f([l[0]], k), l[1]]), 'As-tu répété seulement la première carte ? Toutes les cartes de la boucle sont répétées.'],
l.length === 1 && [x * 2 * k, 'Tu as multiplié par $2$, puis par le nombre de passages. À chaque passage, on double le dernier nombre obtenu.']);
}
case 'Défi : Retrouver le nombre en entrée': {
const l = cartes(t), [s] = n(/sortie est (\d+)/), inv = ([k, a]) => (k === 'a' ? ['r', a] : k === 'r' ? ['a', a] : ['m', 1 / a]);
return R([s, 'C\'est le nombre obtenu en sortie. On cherche celui qui a été donné au départ.'], [jouer(s, l), 'Tu as appliqué les cartes à la sortie. Pour remonter, on fait les opérations contraires, en commençant par la dernière carte.'], [jouer(s, l.map(inv)), 'Tu as bien pris les opérations contraires, mais dans l\'ordre du programme. On défait d\'abord la dernière carte.'], [jouer(s, [inv(l[l.length - 1])]), 'Tu as défait la dernière carte. Continue avec celles qui la précèdent.']);
}
case 'Trouver l\'erreur : suivre un programme':
return ['1', '2', '3', '4'].filter((a) => a !== String(q.answer)).map((a) => ({ a, m: 'Exécute le programme toi-même, sans regarder le travail. Puis compare avec lui, ligne par ligne, à partir du début.' }));
case 'Corriger l\'erreur : suivre un programme': {
const [f] = n(/Le programme donne (\d+)/), [x] = n(/ (?:choisit|donne) (\d+)/);
return R([f, 'C\'est le résultat du travail proposé, qui contient une erreur. Exécute le programme toi-même.'], [x, 'C\'est le nombre choisi au départ. Exécute le programme avec ce nombre.']);
}
case 'Figure tracée par une boucle': case 'Distance parcourue avec une boucle': {
const [k, d] = n(/répéter (\d+) fois avancer de (\d+)/), [a] = n(/tourner ↻ de (\d+)/);
return R([d, 'C\'est la longueur d\'un seul passage. La boucle recommence : combien de fois ?'], [k + d, 'Tu as additionné les deux nombres du script. Le lutin avance à chaque passage dans la boucle.'], [k, 'C\'est le nombre de passages. On demande une longueur, en pas.'], a && [k * a, TOURNER], a && [k * (d + a), TOURNER], a && [d + a, TOURNER], [(k - 1) * d, `C'est la longueur tracée avant le dernier passage. Compte bien $${k}$ passages.`]);
}
case 'Tracer un rectangle': return R([110, 'C\'est la longueur tracée pendant un seul passage. Combien de fois la boucle est-elle exécutée ?'], [580, TOURNER], [290, TOURNER], [440, 'Tu as compté quatre passages. Relis le nombre écrit dans la boucle.'], [160, 'Tu n\'as compté que le premier bloc « avancer ». La boucle en contient deux.'], [2400, 'Tu as multiplié les deux longueurs : c\'est une aire. On demande la longueur du trait.']);
case 'Reconnaître une boucle': return [{ a: /avancer/, m: 'Ce bloc fait avancer le lutin une seule fois. Il ne répète rien.' }, { a: /dire/, m: 'Ce bloc fait parler le lutin une seule fois. Il ne répète rien.' }, { a: /drapeau/, m: 'Ce bloc est un événement : il lance le script. Il ne répète rien.' }];
case 'Défi : Instruction conditionnelle (Scratch)': {
const [x] = n(/répond (\d+)/), [b] = n(/N × (\d+)/), [a] = n(/ajouter (\d+) à N/);
return R([x, 'C\'est la réponse donnée au départ. Le script la modifie avant que le lutin parle.'], [Number(q.answer) === x * b ? x + a : x * b, 'Tu as exécuté l\'autre partie. Teste la condition avec la réponse donnée : est-elle vraie ou fausse ?'], [x * b + a, 'Tu as exécuté les deux parties. Avec « si … alors … sinon », une seule est exécutée.']);
}
case 'Défi : Angle de rotation pour un polygone régulier': {
const [k] = n(/répéter (\d+) fois/);
return R([180 - 360 / k, 'C\'est l\'angle entre deux côtés de la figure. Le lutin, lui, tourne à partir de sa route : partage un tour complet.'], [180 / k, 'Tu as partagé un demi-tour. Quand la figure est finie, le lutin a fait un tour complet.'], [360, 'C\'est le total de toutes les rotations. Le lutin le partage entre tous les sommets.'], [k, 'C\'est le nombre de côtés. On cherche un angle, en degrés.']);
}
case 'Défi : Boucles imbriquées (Scratch)': {
const [k1, k2, d] = n(/répéter (\d+) fois répéter (\d+) fois avancer de (\d+)/), [e = 0] = n(/pas avancer de (\d+)/), un = k2 * d + e;
return R([un, 'C\'est la distance d\'un seul passage dans la grande boucle. Elle est répétée, elle aussi.'], [k1 * (d + e), 'As-tu compté la petite boucle ? À chaque passage de la grande, elle est exécutée en entier.'], e && [k1 * k2 * d, 'Tu as oublié le second bloc « avancer ». Il est exécuté à chaque passage de la grande boucle.'], e && [k1 * k2 * (d + e), 'Tu as mis les deux blocs « avancer » dans la petite boucle. Regarde où elle s\'arrête.'], e && [k1 * k2 * d + e, 'Le second bloc « avancer » est dans la grande boucle : il n\'est pas exécuté une seule fois.'], [(k1 + k2) * d + e, 'Tu as additionné les nombres de passages. La petite boucle recommence à chaque passage de la grande.'], [d, 'C\'est la distance d\'un seul bloc « avancer ». Combien de fois est-il exécuté ?']);
}
case 'Défi : Variable modifiée dans une boucle': case 'Défi : Une variable qui double': {
const [k] = n(/répéter (\d+) fois/), [x] = n(/mettre N à (\d+)/), [a = 0] = n(/ajouter (\d+) à N/), f = (m) => { let v = x; for (let i = 0; i < m; i++) v = (v + a) * 2; return v; };
if (/mettre S/.test(t)) return R([k, 'C\'est le nombre de passages. À chaque passage, S augmente du nombre contenu dans C.'], [k + 1, 'C\'est la valeur de C à la fin. Le lutin dit la valeur de S.'], [k * (k - 1) / 2, `C'est la valeur de S avant le dernier passage. Compte bien $${k}$ passages.`]);
return R([x, 'C\'est la valeur de N au départ. Elle change à chaque passage dans la boucle.'], [f(1), 'C\'est la valeur de N après un seul passage. La boucle recommence avec cette valeur.'], [f(k - 1), `C'est la valeur de N avant le dernier passage. Compte bien $${k}$ passages.`], [f(1) * k, 'Tu as multiplié le résultat du premier passage. Chaque passage repart de la dernière valeur de N.']);
}
default: return [];
}
},
familles_6A1() {
return {
1: [
() => {
const s = rnd(0, 3), k = pick(['a', 'd', 'g']), O = [2, 2], u = 24, P0 = (d) => va(O, d), droite = (s + 1) % 4, gauche = (s + 3) % 4;
const [bon, faux] = k === 'a'
? [[P0(s), s], [[[P0(droite), s], 'Le robot a glissé sur le côté. Il avance toujours vers où il regarde : suis sa pointe.'], [[P0((s + 2) % 4), s], 'Le robot a reculé. « avancer » le fait aller vers où il regarde.'], [[O, droite], 'Le robot a pivoté sans changer de case. C\'est ce que fait « tourner ».'], [[P0(droite), droite], 'Ici, il a tourné, puis avancé. L\'instruction ne parle pas de tourner.']]]
: (() => { const f = k === 'd' ? droite : gauche, g = k === 'd' ? gauche : droite; return [[O, f], [[[P0(f), f], 'Le robot a tourné, puis avancé. « tourner » le fait pivoter **sur place**.'], [[O, g], 'La droite et la gauche sont celles **du robot**. Mets-toi à sa place, en regardant dans la même direction que lui.'], [[P0(f), s], 'Le robot s\'est déplacé sans pivoter. « tourner » fait le contraire : le regard change, pas la case.'], [[P0(s), s], 'Le robot a avancé. « tourner » ne le fait pas changer de case.']]]; })();
const F = melange(faux).slice(0, 3), images = melange([bon, ...F.map((f) => f[0])]), num = (im) => `Image ${images.indexOf(im) + 1}`, ou = ([P, d]) => `dans la case ${egal(P, O) ? 'du milieu' : ['du haut', 'de droite', 'du bas', 'de gauche'][[0, 1, 2, 3].find((i) => egal(P, P0(i)))]}, il regarde vers ${SENS[d]}`;
const mini = (x, y, [P, d], titre) => { let g = ''; for (let i = 0; i <= 3; i++) g += L(x + i * u, y, x + i * u, y + 3 * u, { c: C.gris, w: 1 }) + L(x, y + i * u, x + 3 * u, y + i * u, { c: C.gris, w: 1 }); return g + robot([x + (P[0] - 0.5) * u, y + (3.5 - P[1]) * u], d, 9.5) + T(x + 1.5 * u, y - 7, titre, { t: 13, g: 700 }); };
return qcm({
title: 'Que fait une seule instruction ?', skill: 'Distinguer « avancer » et « tourner »',
statement: `Voici un robot. Sa pointe montre où il regarde.${fig(`Quadrillage de 3 cases sur 3. Le robot est dans la case du milieu, il regarde vers ${SENS[s]}.`, mini(0, 0, [O, s], 'départ'))}On lui donne une seule instruction : **« ${k === 'a' ? 'avancer de 1 case' : dire([k])} »**. Quelle image montre le robot juste après ?${fig(`Quatre images. ${images.map((im, i) => `Image ${i + 1} : ${ou(im)}`).join('. ')}.`, images.map((im, i) => mini(80 * i, 0, im, `image ${i + 1}`)).join(''))}`,
bon: num(bon), faux: F.map(([im, m]) => [num(im), m]),
hint1: 'Cette instruction change-t-elle la case du robot, ou la direction de son regard ?', hint2: k === 'a' ? 'La case change, le regard reste le même.' : 'Le regard change, la case reste la même.',
solution: k === 'a' ? `« avancer » déplace le robot vers où il regarde, donc vers ${SENS[s]}. Il ne tourne pas.\n\nC'est l'**image ${images.indexOf(bon) + 1}**.` : `« tourner » fait pivoter le robot sur place : il reste dans la case du milieu. Il regardait vers ${SENS[s]}. Sa ${COTE[k]} est vers ${SENS[bon[1]]}.\n\nC'est l'**image ${images.indexOf(bon) + 1}**.`
});
},
() => {
const [c, l] = [6, 5], ok = dans(c, l);
const [P, B, prog] = cherche(() => { const d = rnd(0, 3), e = (d + pick([1, 3])) % 4, f = pick([d, d, (e + 1) % 4, (e + 3) % 4]), b = [[d, rnd(1, 3)], [e, rnd(1, 3)], [f, rnd(1, 2)]]; return [[rnd(1, c), rnd(1, l)], b, b.flatMap(([x, n]) => Array(n).fill(x))]; }, ([p, , t]) => t.length < 8 && suivre(p, t).every(ok) && new Set(suivre(p, t).map(nomC)).size === t.length + 1);
const cles = B.reduce((s, [d, n]) => [...s, va(s[s.length - 1], d, n)], [P]), rep = (g) => B.flatMap(([d, n], i) => Array(g(n, i)).fill(d)), miroir = (p) => prog.map((d) => (d % 2 === p ? (d + 2) % 4 : d)), j = rnd(0, 2);
const envers = prog.slice().reverse(), erreurs = [envers.map((d) => (d + 2) % 4), envers, miroir(0), miroir(1)].map(fleches), sosies = erreurs.filter((p, i) => erreurs.indexOf(p) !== i);
const faux = melange([[prog.slice().reverse().map((d) => (d + 2) % 4), 'Ce programme part de la pointe de la flèche. Le départ est le point rouge.'], [miroir(1), 'La droite et la gauche sont échangées. Suis le trajet avec ton doigt, à partir du point rouge.'], [miroir(0), 'Le haut et le bas sont échangés. Suis le trajet avec ton doigt, à partir du point rouge.'], [rep((n, i) => n + (i === j)), 'Ce programme compte la case de départ de l\'un des traits. Compte les déplacements, pas les cases.'], [prog.slice().reverse(), 'Les bonnes flèches y sont, mais pas dans l\'ordre du trajet. L\'ordre compte.']].map(([p, m]) => [fleches(p), m])
.filter(([p], i, l2) => p !== fleches(prog) && l2.findIndex((x) => x[0] === p) === i)
.map(([p, m]) => [p, sosies.includes(p) ? 'Suis ce programme à partir du point rouge, une flèche à la fois. À quel moment quitte-t-il le trajet dessiné ?' : m]));
return qcm({
title: 'Lire un trajet dessiné', skill: 'Coder un déplacement avec des flèches',
statement: `Le robot part du point rouge. Chaque flèche du programme le fait avancer d'une case.${quadrillage(c, l, 32, (M) => route(cles.map(M)) + rond(M(P)), `Le trajet part de ${nomC(P)}, puis passe par ${cles.slice(1, -1).map(nomC).join(' et ')}, et finit en ${nomC(cles[3])}.`)}Quel programme lui a-t-on donné ?`,
bon: fleches(prog), faux,
hint1: 'Pose ton doigt sur le point rouge. Vers où part le robot ?', hint2: `Le premier trait va de ${nomC(P)} à ${nomC(cles[1])}. Combien de déplacements cela fait-il ?`,
solution: `On suit le trajet à partir de ${nomC(P)}.\n\n${B.map(([d, n], i) => `- De ${nomC(cles[i])} à ${nomC(cles[i + 1])} : ${Array(n).fill(FL[d]).join(' ')}`).join('\n')}\n\nLe programme est ${fleches(prog)}.`
});
},
() => {
const G4 = melange([['taper dans les mains', 'tape-t-on dans les mains'], ['taper du pied', 'tape-t-on du pied'], ['claquer des doigts', 'claque-t-on des doigts'], ['taper sur la table', 'tape-t-on sur la table']]), [X, Y, Z] = G4;
const [k, dedans, dehors] = cherche(() => [rnd(3, 8), rnd(1, 2), rnd(0, 2)], ([n, a, b]) => a + b > 1 && a + b !== n), corps = melange([...Array(dedans).fill(X), Y, ...(dedans === 1 ? [Z] : [])]), avantB = dehors && rnd(0, 1) ? 1 : 0, apres = dehors - avantB, rep = k * dedans + dehors;
const prog = [...Array(avantB).fill(X[0]), `répéter ${k} fois`, ...corps.map((g) => `    ${g[0]}`), ...(apres ? Array(apres).fill(X[0]) : [Z[0]])];
return exo({
title: 'Suivre un rythme', skill: 'Repérer ce qui est dans la boucle et ce qui n\'y est pas',
statement: `Toute la classe exécute ce programme.${blocs(prog)}Combien de fois ${X[1]} ?`, answer: String(rep),
hint1: 'Quels blocs sont dans la boucle ? Quels blocs n\'y sont pas ?', hint2: `Cherche d'abord combien de fois ce geste est fait pendant **un** passage. Puis pense aux $${k}$ passages.`,
solution: `Dans la boucle, ce geste est fait $${dedans}$ fois par passage. Il y a $${k}$ passages : $${k} \\times ${dedans} = ${k * dedans}$.\n\n${dehors ? `Hors de la boucle, il est fait $${dehors}$ fois : $${k * dedans} + ${dehors} = ${rep}$.` : 'Hors de la boucle, ce geste n\'apparaît pas.'}\n\nLe geste est fait **$${rep}$** fois.`,
fautes: [{ a: String(dedans + dehors), m: 'Tu as compté les blocs écrits. Les blocs placés dans la boucle sont exécutés à chaque passage.' }]
.concat(dehors ? [{ a: String(k * dedans), m: 'Tu as compté les gestes faits dans la boucle. Regarde aussi ce qui est écrit en dehors.' }, { a: String(k * (dedans + dehors)), m: 'As-tu tout multiplié par le nombre de passages ? Compte un seul geste, et cherche ce qui est écrit hors de la boucle.' }] : [])
.concat(dedans === 2 ? [...(dehors ? [{ a: String(k + dehors), m: 'Ce geste apparaît plusieurs fois dans la boucle. Relis tous les blocs qu\'elle contient.' }] : []), { a: String(k), m: 'C\'est le nombre de passages. Combien de fois ce geste est-il fait pendant un passage ?' }] : [])
.concat(corps.length === dedans + dehors ? [] : [{ a: String(k * corps.length), m: 'Tu as compté tous les gestes de la boucle. La question porte sur un seul geste.' }])
});
},
() => {
const d = rnd(0, 3), e = (d + pick([1, 3])) % 4, m = pick([[d, e], [d, d, e], [d, e, e], [d, e, d, d], [d, d, d, e]]), k = m.length === 2 ? rnd(3, 6) : m.length === 3 ? rnd(3, 5) : 3, N = k * m.length, tout = Array(k).fill(m).flat(), B = (n, l) => `répéter ${n} fois [ ${fleches(l)} ]`, autre = k + pick([-1, 1]);
const court = m.length > 2 ? m.filter((x, i) => x !== m[i - 1]) : [d, d];
return qcm({
title: 'Raccourcir avec une boucle', skill: 'Trouver le motif qui se répète',
statement: `Voici un programme écrit sans boucle.\n\n**${fleches(tout)}**\n\nQuelle boucle fait exécuter exactement les mêmes flèches ?`,
bon: B(k, m),
faux: melange([[B(N, m), 'Ce nombre est celui des flèches du programme. On compte combien de fois le **motif** est écrit.'], [B(k, court), 'La partie répétée ne contient pas toutes les flèches du motif. Écris les deux premiers passages, puis compare.'], [B(k, [...m.slice(1), m[0]]), 'Le motif ne commence pas par la bonne flèche. L\'ordre compte : regarde le début du programme.'], [B(autre, m), 'Le motif est bon. Vérifie le nombre de passages : combien de flèches cette boucle fait-elle exécuter en tout ?']]),
hint1: 'Cherche la plus petite partie qui se répète depuis le début.', hint2: `Le motif contient $${m.length}$ flèches. Entoure-le chaque fois que tu le vois.`,
solution: `Le motif qui se répète est ${fleches(m)}. Il est écrit $${k}$ fois, donc on écrit : **${B(k, m)}**.\n\nOn vérifie : $${k} \\times ${m.length} = ${N}$ flèches, comme dans le programme de départ.`
});
}
],
2: [
() => {
const c = 7, l = 6, ok = dans(c, l), inv = (p) => p.map(([k, n]) => (k === 'a' ? [k, n] : [AUTRE[k]]));
const [P, s, prog] = cherche(() => [[rnd(1, c), rnd(1, l)], rnd(0, 3), [['a', rnd(1, 4)], [pick(['d', 'g'])], ['a', rnd(1, 4)], ...(rnd(0, 1) ? [[pick(['d', 'g'])], ['a', rnd(1, 3)]] : [])]], ([p, r, g]) => { const e = piloter(p, r, g); return e.t.every(ok) && new Set([e.P, piloter(p, r, inv(g)).P, piloter(p, r, g.filter((x) => x[0] === 'a')).P, p].map(String)).size === 4; });
const e = piloter(P, s, prog), absolu = prog.reduce((a, [k, n]) => (k === 'a' ? { P: va(a.P, a.s, n), s: a.s } : { P: a.P, s: k === 'd' ? 1 : 3 }), { P, s }).P;
const F = [[P, 'C\'est la case de départ. Exécute les instructions une par une.'], [piloter(P, s, inv(prog)).P, 'As-tu échangé la droite et la gauche ? Ce sont celles **du robot** : mets-toi à sa place, en regardant dans la même direction que lui.'], [piloter(P, s, prog.filter((x) => x[0] === 'a')).P, 'Ici, le robot est allé tout droit. « tourner » change sa direction : il ne regarde plus au même endroit.'], [absolu, 'As-tu pris la droite et la gauche de l\'écran ? Ce sont celles **du robot**, qui change de direction.'], ...(prog.length > 3 ? [[e.t[2], 'Le programme n\'est pas fini : il reste des instructions à exécuter.']] : [[e.t[1], 'Le programme n\'est pas fini : il reste des instructions à exécuter.']])].filter(([Q], i, L2) => ok(Q) && !egal(Q, e.P) && L2.findIndex((z) => egal(z[0], Q)) === i);
const lignes = []; let x = { P, s }; for (const i of prog) { x = piloter(x.P, x.s, [i]); lignes.push(`| ${dire(i)} | ${nomC(x.P)} | vers ${SENS[x.s]} |`); }
return exo({
title: 'Suivre un robot qui tourne', skill: 'Exécuter une séquence avec des virages',
statement: `Le robot est en **${nomC(P)}**. Sa pointe montre où il regarde.${quadrillage(c, l, 30, (M) => robot(M(P), s), `Le robot est en ${nomC(P)}, il regarde vers ${SENS[s]}.`)}Il exécute ce programme.${blocs(prog.map(dire))}Sur quelle case arrive-t-il ?${CASE}`, answer: nomC(e.P), acceptedAnswers: [nomC(e.P).toLowerCase()],
hint1: 'Après chaque instruction, note deux choses : la case du robot, et la direction de son regard.', hint2: `Après la première instruction, il est en ${nomC(e.t[1])}. Puis il tourne **sans changer de case**.`,
solution: `On note la case et le regard après chaque instruction.\n\n| Instruction | Case | Il regarde |\n|:---|:---:|:---|\n${lignes.join('\n')}\n\nIl arrive en **${nomC(e.P)}**.`,
fautes: F.map(([Q, m]) => ({ a: nomC(Q), m }))
});
},
() => {
const [a, b, z] = melange(Object.keys(FORMES)), corps = pick([[a, b], [a, b, b], [a, a, b], [b, a, b]]), k = corps.length === 2 ? rnd(3, 4) : 3, fin = pick([[z], [z, z], [a], [z, a]]), debut = rnd(0, 2) ? [] : [z], f = (n, l) => Array(n).fill(l).flat();
const A = (...l) => l.flat(), bon = A(debut, f(k, corps), fin), tri = corps.reduce((s, x, i) => (i && corps[i - 1] === x ? s : [...s, [...f(k, corps.filter((y, j) => y === x && (j === i || corps.slice(i, j + 1).every((w) => w === x))))]]), []).flat();
const cand = melange([[A(debut, f(k, [...corps, ...fin])), 'Les dernières perles sont répétées à chaque passage. Regarde où la boucle s\'arrête.'], [A(debut, corps, fin), 'Ici, la boucle n\'a été exécutée qu\'une fois. Relis le nombre de passages.'], [A(debut, tri, fin), 'Chaque bloc a été répété tout seul. On exécute **toute** la boucle, puis on recommence.'], [A(debut, f(k, corps)), 'Le programme continue après la boucle. Relis les derniers blocs.'], [A(debut, f(k - 1, corps), fin), 'Compte les passages : combien de fois retrouves-tu le motif sur ce collier ?'], [A(debut, f(k + 1, corps), fin), 'Compte les passages : combien de fois retrouves-tu le motif sur ce collier ?']]).filter(([l]) => l.length < 14);
const vus = [bon.join()], F = cand.filter(([l]) => !vus.includes(l.join()) && vus.push(l.join())).slice(0, 3), images = melange([bon, ...F.map((x) => x[0])]), num = (im) => `Collier ${images.indexOf(im) + 1}`;
const dessin = images.map((im, i) => { const y = 34 * i; return T(0, y + 5, i + 1, { t: 15, g: 700 }) + L(14, y, 24 + 22 * im.length, y, { c: C.gris, w: 1.4 }) + im.map((x, j) => FORMES[x](30 + 22 * j, y)).join(''); }).join('');
return qcm({
title: 'Un collier programmé', skill: 'Prévoir l\'effet d\'une boucle',
statement: `Une machine enfile des perles, de gauche à droite.${blocs(debut.map((x) => `enfiler un ${x}`), `répéter ${k} fois`, corps.map((x) => `    enfiler un ${x}`), fin.map((x) => `enfiler un ${x}`))}Quel collier obtient-on ?${fig(`Quatre colliers, perles de gauche à droite. ${images.map((im, i) => `Collier ${i + 1} : ${im.join(', ')}`).join('. ')}.`, dessin)}`,
bon: num(bon), faux: F.map(([im, m]) => [num(im), m]),
hint1: 'Quels blocs sont dans la boucle ? Dessine les perles d\'un seul passage.', hint2: `Un passage enfile $${corps.length}$ perles : ${corps.map((x) => `un ${x}`).join(', puis ')}. On recommence ensuite ce motif.`,
solution: `${debut.length ? `Avant la boucle, la machine enfile un ${z}. ` : ''}À chaque passage, elle enfile ${corps.map((x) => `un ${x}`).join(', puis ')}. Elle fait $${k}$ passages.\n\nAprès la boucle, elle enfile encore ${fin.length > 1 && fin[0] === fin[1] ? `deux ${z}s` : `${fin.map((x) => `un ${x}`).join(', puis ')}, une seule fois`}.\n\nC'est le **collier ${images.indexOf(bon) + 1}**.`
});
},
() => {
const d = rnd(0, 3), e = (d + pick([1, 3])) % 4, [a, b, r, v] = cherche(() => [rnd(2, 5), rnd(1, 4), rnd(1, 3), rnd(0, 2)], ([x, y, z, w]) => x > z && x - z !== y && x !== y && x + z !== y && (w === 1 ? x - z : w === 2 ? y : 2) > 1), k = rnd(4, 12);
const c = d % 2 ? 7 : 6, l = d % 2 ? 5 : 6, W = [d, e, (d + 2) % 4], n = [a, b, r];
const P = cherche(() => [rnd(1, c), rnd(1, l)], (p) => { let Q = p; return W.every((w, i) => dans(c, l)(Q = va(Q, w, n[i]))); }), t = W.reduce((s, w, i) => [...s, va(s[s.length - 1], w, n[i])], [P]);
const un = [a + b + r, a - r, b][v], rep = k * un, axe = (v === 1 ? d : e) % 2 ? 'colonne' : 'ligne';
const question = v === 0 ? 'Combien de cases a-t-il **parcourues** en tout ?' : `À la fin, de combien de **${axe}s** s'est-il éloigné de sa case de départ ?`;
return exo({
title: 'Prévoir la fin après un seul passage', skill: 'Passer d\'un passage à toute la boucle',
statement: `Un robot est posé sur un très grand quadrillage. Voici un morceau de ce quadrillage, avec son trajet pendant **un** passage. Il part du point rouge.${quadrillage(c, l, 30, (M) => route(t.map(M)) + rond(M(P)), `Le trajet part de ${nomC(P)}, passe par ${nomC(t[1])}, puis par ${nomC(t[2])}, et finit en ${nomC(t[3])}.`)}Il fait $${k}$ passages identiques, en repartant chaque fois de la case où il est arrivé. ${question}`, answer: String(rep),
hint1: v === 0 ? 'Combien de cases parcourt-il pendant un passage ? Compte les déplacements, pas la case de départ.' : 'Compare la case de départ et la case d\'arrivée d\'un seul passage.', hint2: v === 0 ? `Pendant un passage, il parcourt $${a} + ${b} + ${r}$ cases.` : `Pendant un passage, il va de ${nomC(P)} à ${nomC(t[3])}.`,
solution: v === 0 ? `Pendant un passage, le robot parcourt $${a} + ${b} + ${r} = ${un}$ cases.\n\nIl fait $${k}$ passages : $${k} \\times ${un} = ${rep}$.\n\nIl a parcouru **$${rep}$** cases.` : `Pendant un passage, le robot va de ${nomC(P)} à ${nomC(t[3])} : il s'éloigne de $${un}$ ${pl(un, axe)}${v === 1 ? `, car $${a} - ${r} = ${un}$` : ''}.\n\nIl fait $${k}$ passages : $${k} \\times ${un} = ${rep}$.\n\nIl s'est éloigné de **$${rep}$** ${pl(rep, axe)}.`,
fautes: [{ a: String(k), m: 'C\'est le nombre de passages. Que fait le robot pendant un seul passage ?' }].concat(v === 0
? [{ a: String(un), m: 'C\'est la longueur d\'un seul passage. Le robot recommence plusieurs fois.' }, { a: String(k * (a - r + b)), m: 'As-tu suivi tout le trajet ? Le robot parcourt aussi les cases du retour.' }, { a: String(k * (un + 1)), m: 'As-tu compté la case du point rouge ? On compte les déplacements : le premier mène à la case suivante.' }, { a: String(k + un), m: 'Tu as additionné les passages et les cases. Le robot refait tout le trajet à chaque passage.' }]
: [...(un > 1 ? [{ a: String(un), m: 'C\'est l\'écart après un seul passage. Le robot recommence plusieurs fois.' }] : []), { a: String(k * (a + b + r)), m: 'C\'est le nombre de cases parcourues. On demande de combien il s\'est éloigné du départ, dans une seule direction.' }, ...(v === 1 ? [{ a: String(k * a), m: 'Regarde la fin du trajet : une partie du chemin est faite en sens contraire.' }, { a: String(k * b), m: 'Ce n\'est pas la bonne direction. Relis la question : lignes ou colonnes ?' }, { a: String(k * (a + r)), m: 'Le robot fait une partie du chemin en sens contraire. Elle le rapproche du départ.' }] : [{ a: String(k * (a - r)), m: 'Ce n\'est pas la bonne direction. Relis la question : lignes ou colonnes ?' }]), { a: String(k + un), m: 'Tu as additionné les passages et l\'écart. Le robot s\'éloigne à chaque passage.' }])
});
}
],
3: [
() => {
const c = 6, l = 5, ok = dans(c, l), u = 32;
const essai = () => {
const A = [rnd(1, c), rnd(1, l)], B = [rnd(1, c), rnd(1, l)], h = B[0] - A[0], v = B[1] - A[1];
if (Math.abs(h) < 2 || Math.abs(v) < 2 || Math.abs(h) + Math.abs(v) < 5) return null;
const base = [...Array(Math.abs(h)).fill(h > 0 ? 1 : 3), ...Array(Math.abs(v)).fill(v > 0 ? 0 : 2)], bon = melange(base), route1 = suivre(A, bon).map(nomC), murs = [];
for (let i = 0; i < 40 && murs.length < 7; i++) { const m = [rnd(1, c), rnd(1, l)]; if (!route1.includes(nomC(m)) && !murs.some((x) => egal(x, m))) murs.push(m); }
const M = murs.map(nomC), heurte = (p) => suivre(A, p).findIndex((Q) => M.includes(nomC(Q))), F = [];
for (let i = 0; i < 30 && F.length < 2; i++) { const p = melange(base); if (heurte(p) > 0 && !F.some((x) => x.join() === p.join())) F.push(p); }
const j = rnd(0, base.length - 1), rate = bon.map((d, i) => (i === j ? base.find((x) => x !== d) : d)), T2 = suivre(A, rate);
if (F.length < 2 || !T2.every(ok) || heurte(rate) > 0) return null;
return { A, B, bon, murs, F, rate, heurte };
};
const { A, B, bon, murs, F, rate } = cherche(essai, (x) => x);
const MUR = 'Suis ce programme case par case, avec ton doigt : le robot entre dans une case marquée d\'une croix.';
return qcm({
title: 'Éviter les obstacles', skill: 'Programmer un chemin simple',
statement: `Le robot est sur le point rouge. Il doit rejoindre la cible, sans jamais entrer dans une case marquée d'une croix.${quadrillage(c, l, u, (M) => murs.map((m) => croix(M(m), u)).join('') + rond(M(A)) + cible(M(B)), `Le robot part de ${nomC(A)}, la cible est en ${nomC(B)}. Cases marquées d'une croix : ${murs.map(nomC).join(', ')}.`)}Quel programme convient ?`,
bon: fleches(bon), faux: [...F.map((p) => [fleches(p), MUR]), [fleches(rate), 'Ce programme évite les croix, mais le robot ne s\'arrête pas sur la cible. Compte les flèches de chaque sorte.']],
hint1: 'Teste chaque programme en suivant les cases avec ton doigt.', hint2: `Pour aller de ${nomC(A)} à ${nomC(B)}, il faut changer de $${Math.abs(B[0] - A[0])}$ colonnes et de $${Math.abs(B[1] - A[1])}$ lignes. Compte les flèches, puis regarde les croix.`,
solution: `On exécute le programme ${fleches(bon)} case par case : ${suivre(A, bon).map(nomC).join(', ')}.\n\nAucune de ces cases n'est marquée d'une croix, et le robot arrive sur la cible, en ${nomC(B)}.\n\nParmi les autres programmes, deux passent par une croix, et le troisième ne finit pas sur la cible.`
});
},
() => {
const c = 7, l = 6, ok = dans(c, l);
const tirage = () => {
const P = [rnd(1, c), rnd(1, l)], s = rnd(0, 3), juste = [['a', rnd(1, 4)], [pick(['d', 'g'])], ['a', rnd(1, 4)], [pick(['d', 'g'])], ['a', rnd(1, 3)]], i = rnd(0, 4), [k, n] = juste[i];
const faux = juste.map((x, j) => (j !== i ? x : k === 'a' ? ['a', cherche(() => rnd(1, 5), (y) => y !== n && Math.abs(y - n) < 3)] : [AUTRE[k]]));
return { P, s, juste, faux, i };
};
const { P, s, juste, faux, i } = cherche(tirage, (x) => { const t = piloter(x.P, x.s, x.juste).t, f = piloter(x.P, x.s, x.faux).t, lu = []; for (let j = 1; j < t.length; j++) { let Q = t[j - 1]; while (!egal(Q, t[j])) { Q = [Q[0] + Math.sign(t[j][0] - Q[0]), Q[1] + Math.sign(t[j][1] - Q[1])]; lu.push(nomC(Q)); } } return t.every(ok) && f.every(ok) && new Set(lu).size === lu.length && !lu.includes(nomC(x.P)); });
const t = piloter(P, s, juste).t, p = prenom(), avant = piloter(P, s, juste.slice(0, i));
return exo({
title: 'Trouver l\'instruction à corriger', skill: 'Déboguer un programme',
statement: `${p.nom} veut que son robot suive ce trajet.${quadrillage(c, l, 30, (M) => route(t.map(M)) + robot(M(P), s), `Le robot est en ${nomC(P)}, il regarde vers ${SENS[s]}. Le trajet voulu passe par ${t.slice(1, -1).map(nomC).join(', puis ')}, et finit en ${nomC(t[3])}.`)}Voici son programme :\n\n${faux.map((x, j) => `${j + 1}. ${dire(x)}`).join('\n')}\n\nUne seule instruction est fausse. Quel est son **numéro** ?`, answer: String(i + 1),
hint1: 'Exécute le programme en suivant le trajet avec ton doigt. Où le robot quitte-t-il ce trajet ?', hint2: 'Après « avancer », compare la case. Après « tourner », compare la direction : la droite et la gauche sont celles du robot.',
solution: `On suit le programme et le dessin en même temps. ${i ? `Jusqu'à l'instruction $${i}$, tout est juste : le robot est en ${nomC(avant.P)} et regarde vers ${SENS[avant.s]}.` : `Au départ, le robot est en ${nomC(P)} et regarde vers ${SENS[s]}.`}\n\n${juste[i][0] === 'a' ? `Sur le dessin, il va jusqu'en ${nomC(piloter(avant.P, avant.s, [juste[i]]).P)}.` : `Sur le dessin, il part ensuite vers ${SENS[(avant.s + TOURNE[juste[i][0]]) % 4]}, c'est-à-dire vers **sa** ${COTE[juste[i][0]]}.`} L'instruction **$${i + 1}$** est fausse : il faut écrire « ${dire(juste[i])} ».`,
fautes: [1, 2, 3, 4, 5].filter((x) => x !== i + 1).map((x) => ({ a: String(x), m: 'Cette instruction correspond au dessin. Suis le programme et le trajet en même temps, une instruction à la fois, à partir du départ.' }))
});
},
() => {
const [k, a, b, z] = cherche(() => [rnd(4, 12), rnd(2, 6), rnd(1, 5), rnd(5, 12)], ([, x, y, w]) => x !== y && w !== x && w !== y && w !== x + y), v = rnd(0, 2);
const lampe = v === 1, unP = [a + b, a, b][v], vrai = k * unP + (v === 2 ? 0 : z), s = (n) => `attendre ${n} ${pl(n, 'seconde')}`;
return exo({
title: 'La durée d\'une guirlande', skill: 'Calculer une durée avec une boucle',
statement: `Une guirlande exécute ce programme.${blocs(`répéter ${k} fois`, '    allumer', `    ${s(a)}`, '    éteindre', `    ${s(b)}`, 'allumer', s(z), 'éteindre')}${v === 0 ? 'Combien de secondes dure le programme **en tout** ?' : lampe ? 'Pendant combien de secondes la guirlande est-elle **allumée**, en tout ?' : 'Entre le début et la fin du programme, pendant combien de secondes la guirlande est-elle **éteinte** ?'}`, answer: String(vrai),
hint1: 'Regarde d\'abord un seul passage dans la boucle. Quels blocs « attendre » comptent pour la question ?', hint2: `Un passage compte pour $${v === 0 ? `${a} + ${b} = ${unP}` : unP}$ ${pl(unP, 'seconde')}. Regarde ensuite ce qui est après la boucle.`,
solution: `Un passage compte pour ${v === 0 ? `$${a} + ${b} = ${unP}$ secondes` : `$${unP}$ ${pl(unP, 'seconde')}`}. La boucle fait $${k}$ passages : $${k} \\times ${unP} = ${k * unP}$.\n\n${v === 2 ? 'Après la boucle, la guirlande reste allumée jusqu\'à la fin : rien à ajouter.' : `Après la boucle, on attend une seule fois $${z}$ secondes : $${k * unP} + ${z} = ${vrai}$.`}\n\nLa réponse est **$${vrai}$ secondes**.`,
fautes: (v === 2
? [{ a: String(k * a), m: 'C\'est la durée où la guirlande est allumée dans la boucle. Relis la question.' }, { a: String(k * b + z), m: 'Pendant la dernière attente, la guirlande est-elle allumée ou éteinte ?' }, { a: String(k * (a + b)), m: 'C\'est la durée de toute la boucle. Une partie de ce temps, la guirlande est allumée.' }]
: [{ a: String(k * unP), m: 'C\'est ce que donne la boucle. Le programme continue après elle.' }, { a: String(k * (unP + z)), m: 'Tu as répété la dernière attente. Elle est placée après la boucle : elle n\'est exécutée qu\'une fois.' }, ...(lampe ? [{ a: String(k * (a + b) + z), m: 'C\'est la durée de tout le programme. Pendant une partie de ce temps, la guirlande est éteinte.' }] : [{ a: String(k * a + z), m: 'C\'est la durée où la guirlande est allumée. On demande la durée de tout le programme.' }])])
.concat([{ a: String(a + b + z), m: 'Tu as additionné les durées écrites. Celles qui sont dans la boucle comptent à chaque passage.' }])
});
}
],
4: [
() => {
const Q = pick([['Une machine pose des carreaux sur un mur, l\'un après l\'autre.', 'carreau', 'posé', 'carreaux'], ['Une machine imprime des jetons, l\'un après l\'autre.', 'jeton', 'imprimé', 'jetons'], ['Une machine fabrique des bonbons, l\'un après l\'autre.', 'bonbon', 'fabriqué', 'bonbons']]), VERBE = { posé: 'poser', imprimé: 'imprimer', fabriqué: 'fabriquer' }[Q[2]], [X, Y, Z] = melange(['rouge', 'bleu', 'jaune', 'vert']);
const [m, k, r] = cherche(() => [melange(pick([[X, X, Y, Z], [X, X, Y, Y, Z], [X, X, X, Y, Z], [X, X, Y, Y, Y]])), rnd(5, 12), rnd(1, 4)], ([l, , j]) => l.slice(0, j).includes(X) && l.slice(j).includes(X));
const g = m.length, N = k * g + r, nx = m.filter((x) => x === X).length, plus = m.slice(0, r).filter((x) => x === X).length, rep = k * nx + plus;
return exo({
title: 'Défi : s\'arrêter au milieu d\'une boucle', skill: 'Se repérer dans une longue boucle',
statement: `${Q[0]}${blocs('répéter 100 fois', m.map((x) => `    ${VERBE} un ${Q[1]} ${x}`))}On l'arrête quand elle a ${Q[2]} $${N}$ ${Q[3]}. Combien de ${Q[3]} **${X}s** a-t-elle ${Q[2]}s ?`, answer: String(rep),
hint1: `Combien de ${Q[3]} y a-t-il dans un passage ? Combien de passages complets a-t-elle faits ?`, hint2: `$${N} = ${g} \\times ${k} + ${r}$. Compte dans les passages complets, puis dans le passage commencé.`,
solution: `Un passage donne $${g}$ ${Q[3]}, dont $${nx}$ ${X}${nx > 1 ? 's' : ''}. On divise : $${N} = ${g} \\times ${k} + ${r}$.\n\n- Les $${k}$ passages complets donnent $${k} \\times ${nx} = ${k * nx}$ ${Q[3]} ${X}s.\n- Dans le passage commencé, il y a ${r === 1 ? `un seul ${Q[1]} : ${m[0]}` : `$${r}$ ${Q[3]} : ${liste(m.slice(0, r))}`}. Cela fait $${plus}$ ${X}${plus > 1 ? 's' : ''} de plus.\n\nEn tout : $${k * nx} + ${plus} = ${rep}$ ${Q[3]} ${X}s.`,
fautes: [{ a: String(k * nx), m: 'C\'est le nombre obtenu dans les passages complets. Que fait la machine avant qu\'on l\'arrête ?' }, { a: String((k + 1) * nx), m: 'Tu as compté le dernier passage en entier. La machine a été arrêtée avant la fin.' }, ...(plus === r || r === nx ? [] : [{ a: String(k * nx + r), m: `Tous les derniers ${Q[3]} ne sont pas de la même couleur. Regarde l'ordre des blocs.` }]), { a: String(k), m: 'C\'est le nombre de passages complets. Regarde combien de fois la couleur demandée apparaît pendant un passage.' }, { a: String(100 * nx), m: 'Tu as compté les $100$ passages. La machine a été arrêtée bien avant.' }]
});
},
() => {
const c = 7, l = 7, k = pick(['d', 'g']), a = rnd(2, 5), s = rnd(0, 3), N = rnd(9, 47), tour = (n, w = k) => piloter(P, s, Array(n).fill([['a', a], [w]]).flat()).P;
const P = cherche(() => [rnd(1, c), rnd(1, l)], (p) => [1, 2, 3].every((n) => dans(c, l)(piloter(p, s, Array(n).fill([['a', a], [k]]).flat()).P)));
const q4 = Math.floor(N / 4), r = N % 4, rep = nomC(tour(r)), coins = [0, 1, 2, 3].map((n) => nomC(tour(n)));
return exo({
title: 'Défi : la ronde du robot', skill: 'Reconnaître un trajet qui se referme',
statement: `Un robot surveille un musée. Il part de **${nomC(P)}**, et sa pointe montre où il regarde.${quadrillage(c, l, 27, (M) => robot(M(P), s, 9), `Le robot est en ${nomC(P)}, il regarde vers ${SENS[s]}.`)}Il exécute ce programme.${blocs(`répéter ${N} fois`, `    avancer de ${cases(a)}`, `    tourner à ${COTE[k]}`)}Sur quelle case se trouve-t-il à la fin ?${CASE}`, answer: rep, acceptedAnswers: [rep.toLowerCase()],
hint1: 'Exécute les cinq ou six premiers passages, en notant la case atteinte à chaque fois. Que remarques-tu ?', hint2: `Après $4$ passages, le robot est revenu en ${nomC(P)} et regarde comme au départ. Combien de fois $4$ y a-t-il dans $${N}$ ?`,
solution: `Après chaque passage, le robot est sur un coin d'un carré : ${coins.slice(1).join(', ')}, puis de nouveau ${nomC(P)}. Il regarde alors comme au départ.\n\nTous les $4$ passages, tout recommence. On divise : $${N} = 4 \\times ${q4}${r ? ` + ${r}` : ''}$.\n\n${r ? `Après $${4 * q4}$ passages, il est en ${nomC(P)}. Il lui reste $${r}$ ${pl(r, 'passage')} à faire : il finit en **${rep}**.` : `Il fait $${q4}$ tours complets : il finit en **${rep}**, sa case de départ.`}`,
fautes: coins.filter((x) => x !== rep).map((x) => ({ a: x, m: 'Le robot passe bien par cette case, mais pas à la fin du programme. Tous les combien de passages revient-il à son départ ?' })).concat([1, 2, 3].map((n) => tour(n, AUTRE[k])).filter((Q) => dans(c, l)(Q) && !coins.includes(nomC(Q))).map((Q) => ({ a: nomC(Q), m: 'As-tu échangé la droite et la gauche ? Ce sont celles **du robot** : mets-toi à sa place, en regardant dans la même direction que lui.' })))
});
},
() => {
const c = 7, l = 6, u = 30, ok = dans(c, l);
const dist = (A, M) => { const D = { [nomC(A)]: 0 }, file = [A]; while (file.length) { const X = file.shift(); for (let d = 0; d < 4; d++) { const Y = va(X, d), n = nomC(Y); if (ok(Y) && !M.includes(n) && D[n] === undefined) { D[n] = D[nomC(X)] + 1; file.push(Y); } } } return D; };
const vol = (A, B) => Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1]);
const { A, K, S, murs, ak, ks, as } = cherche(() => {
const toutes = melange(Array.from({ length: c * l }, (_, i) => [1 + i % c, 1 + Math.floor(i / c)])), [A1, K1, S1] = toutes, m = toutes.slice(3, 14), M = m.map(nomC), DA = dist(A1, M), DK = dist(K1, M);
return { A: A1, K: K1, S: S1, murs: m, ak: DA[nomC(K1)], ks: DK[nomC(S1)], as: DA[nomC(S1)] };
}, (x) => x.ak && x.ks && x.as && x.ak > 2 && x.ks > 2 && x.ak + x.ks > vol(x.A, x.K) + vol(x.K, x.S) && x.ak + x.ks > x.as + 1 && x.ak + x.ks < 21 && ((w) => w !== x.as && ![x.as, w].some((y) => y === x.ak || y === x.ks))(vol(x.A, x.K) + vol(x.K, x.S)));
const chemin = (X, Y) => { const D = dist(Y, murs.map(nomC)), t = [X]; while (!egal(t[t.length - 1], Y)) { const Z = t[t.length - 1]; t.push([0, 1, 2, 3].map((d) => va(Z, d)).find((V) => D[nomC(V)] === D[nomC(Z)] - 1)); } return t; };
const rep = ak + ks, c1 = chemin(A, K), c2 = chemin(K, S), cle = ([x, y]) => cercle(x - 5, y, 5, { c: C.orange, w: 2.6 }) + L(x, y, x + 11, y, { c: C.orange, w: 2.6 }) + L(x + 8, y, x + 8, y + 6, { c: C.orange, w: 2.6 }) + L(x + 11, y, x + 11, y + 6, { c: C.orange, w: 2.6 });
const plan = (dessin, dit) => quadrillage(c, l, u, (M) => murs.map((m) => croix(M(m), u)).join('') + dessin(M) + rond(M(A)) + cle(M(K)) + cible(M(S)), `Le robot est en ${nomC(A)}, la clé en ${nomC(K)}, la cible en ${nomC(S)}. Cases marquées d'une croix : ${murs.map(nomC).join(', ')}.${dit}`);
return exo({
title: 'Défi : la clé, puis la sortie', skill: 'Chercher le programme le plus court',
statement: `Le robot est sur le point rouge. Il doit d'abord passer sur la **clé**, puis rejoindre la **sortie** (la cible). Il ne peut pas entrer dans une case marquée d'une croix.${plan(() => '', '')}On le programme avec des flèches ↑ → ↓ ←, d'une case chacune. Combien de flèches contient le programme **le plus court** ?`, answer: String(rep),
hint1: 'Fais-le en deux parties : du point rouge à la clé, puis de la clé à la sortie.', hint2: `Pour la première partie, le chemin le plus court a $${ak}$ flèches.`,
solution: `Voici un chemin le plus court.${plan((M) => ligne(c1.map(M).map(([x, y]) => [x - 3, y - 3]), { c: C.bleu, w: 3 }) + ligne(c2.map(M).map(([x, y]) => [x + 3, y + 3]), { c: C.vert, w: 3, d: '6 4' }), ` Chemin : ${c1.concat(c2.slice(1)).map(nomC).join(', ')}.`)}- Du point rouge à la clé, en trait plein : $${ak}$ flèches.\n- De la clé à la sortie, en pointillés : $${ks}$ flèches.\n\nLes croix empêchent de faire plus court. En tout : $${ak} + ${ks} = ${rep}$ flèches.`,
fautes: [{ a: String(as), m: 'Avec ce nombre de flèches, on peut rejoindre la sortie, mais sans passer par la clé.' }, { a: String(vol(A, K) + vol(K, S)), m: 'C\'est ce qu\'on trouve sans tenir compte des croix. Vérifie que ton chemin n\'en traverse aucune.' }, { a: [String(ak), String(ks)], m: 'As-tu compté les deux parties : jusqu\'à la clé, puis de la clé à la sortie ?' }]
.concat([2, 4, 6].map((x) => ({ a: String(rep + x), m: 'Ce programme existe, mais il fait un détour. Cherche un autre passage entre les croix.' })))
});
},
() => {
const [a, b, h] = cherche(() => [rnd(3, 8), rnd(1, 5), rnd(12, 45)], ([x, y, z]) => { const g = x - y, p = Math.ceil((z - x) / g) + 1; return g > 1 && p > 4 && p < 16 && Math.ceil(z / g) !== p && Math.ceil(z / x) !== p && Math.floor(z / g) !== p; }), g = a - b, p = Math.ceil((h - a) / g) + 1;
const Q = pick([['Un robot grimpe à une grande échelle. Il part du sol.', 'barreau', 'barreaux'], ['Un robot monte un très grand escalier. Il part du bas.', 'marche', 'marches']]), n = (x) => `${x} ${x > 1 ? Q[2] : Q[1]}`, haut = (i) => (i - 1) * g + a;
return exo({
title: 'Défi : le robot grimpeur', skill: 'Suivre une boucle passage par passage',
statement: `${Q[0]}${blocs('répéter 50 fois', `    monter de ${n(a)}`, `    descendre de ${n(b)}`)}Au cours de quel passage atteint-il pour la première fois ${Q[1] === 'marche' ? 'la marche' : 'le barreau'} **$${h}$** ?\n\n*Écrire le numéro du passage.*`, answer: String(p),
hint1: 'Pour chaque passage, note le point le plus haut, puis l\'endroit où le robot redescend.', hint2: `À la fin d'un passage, il a gagné $${a} - ${b} = ${g}$ ${g > 1 ? Q[2] : Q[1]}. Mais pendant le passage, il est monté plus haut.`,
solution: `À chaque passage, le robot monte de $${a}$, puis redescend de $${b}$ : il gagne $${g}$.\n\n| Passage | Il monte jusqu'à | Il redescend à |\n|---|---|---|\n| $1$ | $${a}$ | $${g}$ |\n| $2$ | $${haut(2)}$ | $${2 * g}$ |\n| … | … | … |\n| $${p - 1}$ | $${haut(p - 1)}$ | $${(p - 1) * g}$ |\n| $${p}$ | $${haut(p)}$ | |\n\nAu passage $${p - 1}$, il ne monte que jusqu'à $${haut(p - 1)}$. Au passage $${p}$, il part de $${(p - 1) * g}$ et monte jusqu'à $${haut(p)}$ : il atteint $${h}$ pendant le **passage $${p}$**.`,
fautes: [{ a: [...new Set([Math.ceil(h / g), Math.floor(h / g)])].map(String), m: `As-tu divisé par $${g}$ ? Ce calcul suppose que le robot redescend toujours avant de toucher le but. Regarde le point le plus haut de chaque passage.` }, { a: [...new Set([Math.ceil(h / a), Math.floor(h / a)])].map(String), m: 'As-tu oublié la descente ? À la fin de chaque passage, le robot perd une partie de ce qu\'il a gagné.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6A1"] = "19e2f1";
