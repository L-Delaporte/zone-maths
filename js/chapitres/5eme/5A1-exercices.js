// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5A1(tier = 1, mastery = 0) {
return this._h5_run('5A1', tier, mastery);
},
_h5_spec5A1({ sol, m }) {
return [
[/Programme de calcul Scratch/, () => { const c = (sol.match(/\$\$([^$=]+) =/) || [])[1]; return c ? `Remplace « réponse » par le nombre choisi : le lutin calcule $${c.trim()}$.` : null; }],
[/Distance totale dans une boucle/, () => { const p = m(/avancer de (\d+) pas/)[1]; return p ? `À chaque répétition, le lutin avance de $${p}$ pas : écris le produit à effectuer avec le nombre de répétitions.` : null; }],
[/Retrouver le nombre de départ dans Scratch/, () => { const c = (sol.match(/\(\$(\d+ - \d+) = /) || [])[1]; return c ? `Commence par annuler la dernière opération : $${c}$. Il restera à annuler la multiplication.` : null; }],
[/Reconnaissance de figure/, () => 'Le lutin trace un côté à chaque répétition : compte les répétitions pour connaître le nombre de côtés, puis cherche le nom du polygone régulier qui a ce nombre de côtés.']
];
},
_h5_old5A1(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
if (Math.random() < 0.5) {
const x = this.randInt(2, 9);
const a = this.randInt(3, 8);
const scratchHtml = this.renderScratch([
"quand drapeau cliqué",
"demander [Choisir un nombre] et attendre",
`dire (réponse + ${a})`
]);
return {
chapterId: '5A1',
tier: 1,
title: "Programme de calcul Scratch",
statement: `Un lutin exécute le script suivant :\n${scratchHtml}\n**Si le nombre entré au départ est $${x}$, quel nombre affiche le lutin ?**`,
type: "exact",
answer: String(x + a),
hint1: `Le script ajoute $${a}$ au nombre de départ : $${x} + ${a}$.`,
hint2: `Calcul simple : $${x} + ${a} = ${x + a}$.`,
solution: `$$${x} + ${a} = ${x + a}$$`
};
}
const polys = [
{ name: "un carré", reps: 4, angle: 90 },
{ name: "un triangle équilatéral", reps: 3, angle: 120 },
{ name: "un hexagone régulier", reps: 6, angle: 60 },
{ name: "un octogone régulier", reps: 8, angle: 45 }
];
const p = this.randChoice(polys);
const step = this.randChoice([30, 40, 50, 60, 70, 80]);
const forme = this.randInt(1, 3), k = forme === 2 ? this.randInt(2, p.reps - 1) : this.randInt(1, p.reps - 1), fait = k * p.angle;
const passages = k === 1 ? '$1$ passage' : `$${k}$ passages`;
const res = forme === 1 ? p.angle : forme === 2 ? fait : 360 - fait;
return {
chapterId: '5A1',
tier: 1,
title: `Angle pour tracer ${p.name} dans Scratch`,
statement: `Le stylo du lutin est en position d'écriture. On veut tracer ${p.name} avec le script suivant :\n${this.renderScratch(['quand drapeau cliqué', `répéter ${p.reps} fois`, `    avancer de ${step}`, '    tourner de ? degrés'])}\n${forme === 1 ? "**Par quel angle, en degrés, faut-il remplacer le point d'interrogation ?**" : forme === 2 ? `**Après ${passages} dans la boucle, de combien de degrés le lutin a-t-il tourné en tout ?**` : `**Après ${passages} dans la boucle, de combien de degrés le lutin doit-il encore tourner, en tout, pour finir la figure ?**`}`,
type: "exact",
answer: String(res),
hint1: `La somme des angles extérieurs pour un tour complet est de 360°. Divise 360 par le nombre de côtés (${p.reps}).`,
hint2: `Calcul : $\\frac{360^\\circ}{${p.reps}} = ${p.angle}^\\circ$.`,
solution: `Le lutin fait un tour complet en $${p.reps}$ rotations égales. À chaque passage, il tourne de :\n$$\\frac{360^\\circ}{${p.reps}} = ${p.angle}^\\circ$$${forme === 1 ? '' : forme === 2 ? `\n\nAprès ${passages} : $${k} \\times ${p.angle} = ${fait}$ degrés.` : `\n\nIl lui reste $${p.reps - k}$ ${p.reps - k > 1 ? 'passages' : 'passage'} : $${p.reps - k} \\times ${p.angle} = ${360 - fait}$ degrés.`}`
};
} else if (t === 2) {
if (Math.random() < 1 / 3) {
const allPolys = [
{ name: "Un hexagone régulier", reps: 6, angle: 60 },
{ name: "Un octogone régulier", reps: 8, angle: 45 },
{ name: "Un pentagone régulier", reps: 5, angle: 72 },
{ name: "Un carré", reps: 4, angle: 90 },
{ name: "Un triangle équilatéral", reps: 3, angle: 120 }
];
const p = this.randChoice(allPolys);
const step = this.randChoice([30, 40, 50, 70]);
const otherNames = allPolys.filter(x => x.name !== p.name).map(x => x.name);
const shuffledOthers = this.shuffle(otherNames).slice(0, 3);
const opts = this.shuffle([p.name, ...shuffledOthers]);
return {
chapterId: '5A1',
tier: 2,
title: "Reconnaissance de figure Scratch",
statement: `Le stylo du lutin est en position d'écriture. On exécute le script suivant :\n${this.renderScratch(['quand drapeau cliqué', `répéter ${p.reps} fois`, `    avancer de ${step}`, `    tourner de ${p.angle} degrés`])}\n**Quel polygone régulier le lutin trace-t-il ?**`,
type: "mcq",
options: opts,
answer: p.name,
correctIndex: opts.indexOf(p.name),
hint1: `La boucle comporte ${p.reps} répétitions et tourne de ${p.angle}° (${p.reps} × ${p.angle}° = 360°).`,
hint2: 'Chaque répétition trace un côté : compte les côtés de la figure, puis cherche le nom du polygone régulier qui en a autant.',
solution: `$${p.reps}$ répétitions d'angle $${p.angle}°$ font un tour complet : ${p.reps} × ${p.angle}° = 360°. La figure fermée a $${p.reps}$ côtés égaux.\n**Conclusion** : ${p.name[0].toLowerCase()}${p.name.slice(1)}.`
};
}
if (Math.random() < 0.5) {
const x = this.randInt(2, 8);
const a = this.randInt(3, 6);
const b = this.randInt(2, 9);
const scratchHtml = this.renderScratch([
"quand drapeau cliqué",
"demander [Choisir un nombre] et attendre",
`dire ((réponse * ${a}) + ${b})`
]);
return {
chapterId: '5A1',
tier: 2,
title: "Programme de calcul à 2 étapes Scratch",
statement: `Un lutin exécute le script suivant :\n${scratchHtml}\n**Si l'on choisit le nombre $${x}$ au départ, quel est le résultat final affiché ?**`,
type: "exact",
answer: String(x * a + b),
hint1: `Effectue d'abord la multiplication par $${a}$, puis ajoute $${b}$.`,
hint2: `Étape 1 : $${x} \\times ${a} = ${x * a}$. Étape 2 : $${x * a} + ${b} = ${x * a + b}$.`,
solution: `$$(${x} \\times ${a}) + ${b} = ${x * a} + ${b} = ${x * a + b}$$`
};
}
const reps = this.randInt(4, 8);
const pas = this.randChoice([10, 15, 20, 25]);
const total = reps * pas;
return {
chapterId: '5A1',
tier: 2,
title: "Distance totale dans une boucle Scratch",
statement: `Un lutin exécute le script suivant :\n${this.renderScratch(['quand drapeau cliqué', `répéter ${reps} fois`, `    avancer de ${pas}`])}\n**Quelle distance totale, en pas, a-t-il parcourue ?**`,
type: "exact",
answer: String(total),
hint1: `Multiplie le nombre de répétitions par le nombre de pas : $${reps} \\times ${pas}$.`,
hint2: `Calcul : $${reps} \\times ${pas} = ${total}$.`,
solution: `$$${reps} \\times ${pas} = ${total}\\text{ pas}$$`
};
} else if (t === 3) {
if (Math.random() < 0.5) {
const start = this.randInt(2, 9);
const a = this.randInt(2, 4);
const b = this.randInt(3, 10);
const finalVal = start * a + b;
const scratchHtml = this.renderScratch([
"quand drapeau cliqué",
"demander [Choisir un nombre] et attendre",
`dire ((réponse * ${a}) + ${b})`
]);
return {
chapterId: '5A1',
tier: 3,
title: "Retrouver le nombre de départ dans Scratch",
statement: `Un lutin exécute le script suivant :\n${scratchHtml}\nÀ la fin, **le lutin annonce $${finalVal}$**.\n**Quel nombre de départ avait été choisi ?**`,
type: "exact",
answer: String(start),
hint1: `Remonte les opérations à l'envers : commence par soustraire $${b}$ à $${finalVal}$, puis divise par $${a}$.`,
hint2: `$(${finalVal} - ${b}) \\div ${a} = ${finalVal - b} \\div ${a} = ${start}$.`,
solution: `À l'envers : on soustrait $${b}$ ($${finalVal} - ${b} = ${finalVal - b}$), puis on divise par $${a}$ ($${finalVal - b} \\div ${a} = ${start}$).`
};
}
const polys = [
{ name: "pentagone régulier (5 côtés)", n: 5, angle: 72 },
{ name: "décagone régulier (10 côtés)", n: 10, angle: 36 },
{ name: "octogone régulier (8 côtés)", n: 8, angle: 45 },
{ name: "hexagone régulier (6 côtés)", n: 6, angle: 60 }
];
const p = this.randChoice(polys);
return {
chapterId: '5A1',
tier: 3,
title: `Angle de rotation pour un ${p.name}`,
statement: `Pour faire tracer un ${p.name} dans Scratch avec une boucle répéter ${p.n} fois, de quel angle extérieur en degrés doit-on tourner à chaque étape ?`,
type: "exact",
answer: String(p.angle),
hint1: `Tour complet : 360° divisé par ${p.n} côtés.`,
hint2: `Calcul : $\\frac{360^\\circ}{${p.n}} = ${p.angle}^\\circ$.`,
solution: `$$\\text{Angle} = \\frac{360^\\circ}{${p.n}} = ${p.angle}^\\circ$$`
};
} else {
const x = this.randInt(3, 9);
const add = this.randInt(1, 9);
const res = x * x + add;
const scratchHtml = this.renderScratch([
"quand drapeau cliqué",
"demander [Choisir un nombre] et attendre",
`dire ((réponse * réponse) + ${add})`
]);
return {
chapterId: '5A1',
tier: 4,
title: "Défi Scratch : programme avec le carré",
statement: `Soit le script Scratch :\n${scratchHtml}\n**Si le nombre de départ est $${x}$, quel résultat affiche le lutin ?**`,
type: "exact",
answer: String(res),
hint1: `Calcule le carré du nombre de départ ($${x} \\times ${x}$), puis ajoute $${add}$.`,
hint2: `$${x}^2 + ${add} = ${x * x} + ${add} = ${res}$.`,
solution: `$$${x} \\times ${x} + ${add} = ${x * x} + ${add} = ${res}$$`
};
}
},
_scratchPolyFig(n = 5) {
n = Math.max(3, Math.min(20, Math.round(+n) || 5));
const NAMES = { 3: 'un triangle équilatéral', 4: 'un carré', 5: 'un pentagone régulier', 6: 'un hexagone régulier', 7: 'un heptagone régulier', 8: 'un octogone régulier', 9: 'un ennéagone régulier', 10: 'un décagone régulier', 12: 'un dodécagone régulier' };
const ext = 2 * Math.PI / n, u = (a) => [Math.cos(a), Math.sin(a)];
const pts = [[0, 0]];
for (let k = 0; k < n - 1; k++) { const [x, y] = pts[k], [c, d] = u(Math.PI + k * ext); pts.push([x + c, y + d]); }
const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
const minx = Math.min(...xs), miny = Math.min(...ys), bw = Math.max(...xs) - minx, bh = Math.max(...ys) - miny;
const k = Math.min(190 / bw, 160 / bh), e = Math.min(40, 0.45 * k), r = Math.min(26, 0.28 * k), a = Math.min(6, 0.16 * k);
const left = e + 74, top = e + 8, right = e + 62, bottom = e + (n > 6 ? 26 : 8);
const W = bw * k + left + right, H = bh * k + top + bottom;
const P = pts.map(([x, y]) => [(x - minx) * k + left, (y - miny) * k + top]);
const f = (v) => (Math.round(v * 10) / 10).toFixed(1);
const pt = ([x, y]) => `${f(x)},${f(y)}`;
const add = ([x, y], t, m) => { const [c, d] = u(t); return [x + c * m, y + d * m]; };
const tri = (tip, t) => { const base = add(tip, t, -a * 1.6); return [tip, add(base, t + Math.PI / 2, a), add(base, t - Math.PI / 2, a)].map(pt).join(' '); };
let svg = `<polygon points="${P.map(pt).join(' ')}" fill="rgba(59,130,246,0.06)" stroke="var(--text-main, #334155)" stroke-width="2.2" stroke-linejoin="round"/>`;
for (let i = 0; i < n; i++) {
const h = Math.PI + i * ext, A = P[i], B = P[(i + 1) % n];
if (n <= 8 || i === 0) svg += `<polygon points="${tri(add([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], h, a), h)}" fill="var(--primary, #2563eb)"/>`;
const E = add(B, h, e), S = add(B, h, r), T = add(B, h + ext, r);
svg += `<line x1="${f(B[0])}" y1="${f(B[1])}" x2="${f(E[0])}" y2="${f(E[1])}" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>`;
svg += `<path d="M${pt(S)} A${f(r)} ${f(r)} 0 0 1 ${pt(T)}" fill="none" stroke="#ef4444" stroke-width="${n > 10 ? 2 : 3}"/>`;
svg += `<polygon points="${tri(add(T, h + ext + Math.PI / 2, a * 0.8), h + ext + Math.PI / 2)}" fill="#ef4444"/>`;
}
const lbl = add(P[1], Math.PI, e + 4);
svg += `<circle cx="${f(P[0][0])}" cy="${f(P[0][1])}" r="4.5" fill="#16a34a"/>`;
svg += `<text x="${f(P[0][0] + (n > 6 ? 4 : 9))}" y="${f(P[0][1] + (n > 6 ? 22 : -9))}" text-anchor="start" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#16a34a">départ</text>`;
svg += `<text x="${f(lbl[0])}" y="${f(lbl[1] + 5)}" text-anchor="end" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#ef4444">rotation</text>`;
const name = NAMES[n] || `un polygone régulier à ${n} côtés`;
return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;"><svg class="geo-svg-figure" viewBox="0 0 ${f(W)} ${f(H)}" width="${Math.round(W)}" height="${Math.round(H)}" style="max-width:${Math.round(W)}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Le lutin trace ${name} : à chaque sommet, il tourne du même angle.">${svg}</svg></div>`;
},
_scratchPolyN(q, hide) {
const txt = `${q.title || ''} ${String(q.statement || '').replace(/<[^>]*>/g, ' ')}`;
const NAMES = [[/triangle/i, 3], [/carré/i, 4], [/pentagone/i, 5], [/hexagone/i, 6], [/heptagone/i, 7], [/octogone/i, 8], [/ennéagone/i, 9], [/dodécagone/i, 12], [/décagone/i, 10]];
const rep = /répéter\s*\$?(\d+)\$?\s*fois/.exec(txt);
const byName = NAMES.find(([re]) => re.test(txt));
const n = rep ? +rep[1] : byName ? byName[1] : 5;
return hide ? (n === 5 ? 6 : 5) : n;
},
_h5_cfg5A1() {
const SEQ = "**Programme de calcul en blocs** : le bloc « réponse » contient le nombre saisi ; dans un calcul imbriqué, le bloc le plus à l'intérieur est calculé en premier.";
const POLY = (q) => "**Polygone régulier dans Scratch** : pour tracer un polygone régulier à $n$ côtés, le lutin tourne $n$ fois d'un même angle et fait un tour complet ; l'angle de rotation vaut donc $360° \\div n$.\n" + this._scratchPolyFig(this._scratchPolyN(q, /Reconnaissance/.test(q.title || ''))) + "\nÀ chaque sommet, le lutin tourne du même angle (en rouge) ; toutes ces rotations mises bout à bout font un tour complet.";
return {
old: [3, 2, 1, 1],
forceH2: true,
force1: /./,
ban: /^Angle de rotation pour un/,
h1: [
[/Programme de calcul à 2 étapes/, "Commence par le bloc le plus à l'intérieur, puis effectue le calcul qui l'entoure."],
[/Programme de calcul/, "Remplace la réponse par le nombre de départ, puis applique l'instruction de calcul."],
[/Angle pour tracer/, q => { const m = /tracer (.+?) dans/.exec(q.title); return `Pour tracer ${m ? m[1] : 'ce polygone'}, le lutin doit faire un tour complet en tournant autant de fois que la figure a de côtés.`; }],
[/Distance totale/, "Le lutin avance de la même distance à chaque répétition."],
[/Retrouver le nombre de départ/, "Remonte les calculs, du bloc le plus à l'extérieur vers le plus à l'intérieur, avec les opérations inverses."],
[/Angle de rotation pour un/, q => { const m = /pour un (.+?) \(/.exec(q.title); return `Pour un ${m ? m[1] : 'polygone régulier'}, un tour complet est partagé en autant d'angles égaux que la figure a de côtés.`; }],
[/programme avec le carré/, "« réponse » apparaît deux fois dans le bloc. Remplace-la les deux fois, puis commence par le bloc le plus à l'intérieur."],
[/Reconnaissance de figure/, "Compte le nombre de répétitions et vérifie que les rotations font un tour complet."]
],
h2: [
[/Angle|figure/, POLY],
[/Distance/, "**Boucle « répéter »** : les blocs placés à l'intérieur sont exécutés autant de fois que le nombre indiqué."]
],
h2def: [SEQ, SEQ, SEQ, SEQ],
f: {
1: ['ordre_instructions', 'boucle_simple'],
2: ['perimetre_dessin', 'nb_repetitions', 'apres_boucle'],
3: ['formule_blocs', 'erreur_script', 'perimetre_angle'],
4: ['deux_figures', 'escalier', 'formule_inverse']
}
};
},
_h5_gen5A1(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex);
const LOOP = "**Boucle « répéter $n$ fois »** : les blocs placés à l'intérieur de la boucle sont exécutés $n$ fois de suite, dans l'ordre.";
const POLY = (n) => "**Polygone régulier dans Scratch** : pour tracer un polygone régulier à $n$ côtés, le lutin avance et tourne $n$ fois du même angle ; il fait un tour complet, donc l'angle de rotation vaut $360° \\div n$.\n" + this._scratchPolyFig(n) + "\nÀ chaque sommet, le lutin tourne du même angle (en rouge) ; toutes ces rotations mises bout à bout font un tour complet.";
const FORM = "**Programme de calcul en blocs** : le bloc « réponse » contient le nombre saisi ; dans un calcul imbriqué, le bloc le plus à l'intérieur est calculé en premier.";
const APL = '**Pour aller plus loin** (notion étudiée en 4e).';
if (fam === 'variable_modifiee') fam = this.randChoice(['boucle_compteur', 'boucle_mult', 'boucle_somme']);
if (fam === 'ordre_instructions') {
const ang = R(3, 17) * 10;
const ask = this.randChoice(['Nombre de pas ?', 'Combien de pas ?', 'Longueur du trait ?']);
const msg = this.randChoice(['Terminé !', 'Fini !', 'Voilà !', "J'ai fini !"]);
const txt = { ask: `demander [${ask}] et attendre`, pen: "stylo en position d'écriture", move: 'avancer de (réponse)', turn: `tourner de ${ang} degrés`, say: `dire [${msg}]` };
const L = {};
this.shuffle(['A', 'B', 'C', 'D', 'E']).forEach((k, i) => { L[Object.keys(txt)[i]] = k; });
const blocs = Object.fromEntries(Object.keys(txt).map((r) => [L[r], txt[r]]).sort(([a], [b]) => a.localeCompare(b)));
const seq = (...roles) => roles.map((r) => L[r]).join(', ');
const good = seq('ask', 'pen', 'move', 'turn', 'say');
return this._h5_mcq({
title: 'Ordonner les instructions d\'un script',
statement: `On veut écrire un script qui **demande une longueur**, **baisse le stylo**, **trace un trait de cette longueur**, **tourne de $${ang}$ degrés**, puis annonce que c'est fini. On dispose des blocs :\n${Object.entries(blocs).map(([k, v]) => `- **${k}** : « ${v} »`).join('\n')}\n**Dans quel ordre faut-il les placer sous le drapeau vert ?**`,
hint1: 'Le bloc « réponse » ne contient le nombre saisi qu\'une fois la question posée, et le stylo doit être baissé avant de tracer.',
hint2: "**Séquence d'instructions** : les blocs s'exécutent de haut en bas, dans l'ordre de l'énoncé ; le premier bloc à placer est donc celui qui pose la question.",
solution: `On pose d'abord la question (**${L.ask}**), on baisse le stylo (**${L.pen}**), on trace le trait de la longueur saisie (**${L.move}**), on tourne de $${ang}$ degrés (**${L.turn}**), puis on annonce la fin (**${L.say}**).\n**Conclusion** : l'ordre est ${good}. (Inverser ${L.move} et ${L.turn} ferait tourner le lutin avant de tracer : le trait ne partirait pas dans la même direction.)`,
_v: { k: '5A1.ord', blocs }
}, good, [seq('ask', 'pen', 'turn', 'move', 'say'), seq('move', 'ask', 'pen', 'turn', 'say'), seq('ask', 'move', 'pen', 'turn', 'say')]);
}
if (fam === 'boucle_simple') {
const n = R(3, 9), isDist = R(0, 1) === 1;
const u = isDist ? R(4, 10) * 5 : R(2, 5);
const html = this.renderScratch(['quand drapeau vert pressé', `répéter ${n} fois`, isDist ? `    avancer de ${u}` : `    attendre ${u} secondes`]);
const res = n * u;
return this._h5_q({
title: 'Prévoir l\'effet d\'une boucle',
statement: `On exécute le script suivant :\n${html}\n**${isDist ? 'De combien de pas le lutin a-t-il avancé au total ?' : 'Combien de secondes ce script dure-t-il au total ?'}**`,
answer: String(res),
hint1: 'Repère combien de fois le bloc placé dans la boucle est exécuté, et ce qu\'il fait à chaque passage.',
hint2: LOOP + (isDist ? ` Ici, à chaque passage, le lutin avance de $${u}$ pas.` : ` Ici, chaque passage dure $${u}$ secondes.`),
solution: `Le bloc placé dans la boucle est exécuté $${n}$ fois : $${n} \\times ${u} = ${res}$.\n**Conclusion** : ${isDist ? `le lutin a avancé de $${res}$ pas` : `le script dure $${res}$ secondes`}.`,
_v: { k: '5A1.simple', n, u }
});
}
if (fam === 'apres_boucle') {
const n = R(3, 8), L = R(2, 9) * 5;
let M = R(1, 9) * 10;
if (M === L) M += 10;
const html = this.renderScratch(['quand drapeau vert pressé', `répéter ${n} fois`, `    avancer de ${L}`, `avancer de ${M}`]);
const res = n * L + M;
return this._h5_q({
title: 'Instruction placée après une boucle',
statement: `On exécute le script suivant :\n${html}\n**De combien de pas le lutin a-t-il avancé au total ?**`,
answer: String(res),
hint1: 'Regarde bien quel bloc « avancer » est à l\'intérieur de la boucle et lequel est placé en dessous.',
hint2: LOOP + ` Ici, la boucle fait avancer le lutin de $${n} \\times ${L}$ pas ; le dernier bloc, placé après la boucle, n'est exécuté qu'une fois.`,
solution: `**Étape 1** : dans la boucle, le lutin avance de $${n} \\times ${L} = ${n * L}$ pas.\n**Étape 2** : le bloc placé après la boucle n'est exécuté qu'une seule fois : $${M}$ pas de plus.\n**Étape 3** : $${n * L} + ${M} = ${res}$.\n**Conclusion** : le lutin a avancé de $${res}$ pas.`,
_v: { k: '5A1.apres', n, L, M }
});
}
if (fam === 'formule_blocs') {
const a = R(2, 9);
let b = R(2, 9);
if (b === a) b = b === 9 ? 2 : b + 1;
const form = R(1, 4);
const V = {
1: { bloc: `((réponse + ${a}) * ${b})`, first: `x + ${a}`, then: `multiplié par $${b}$`, ok: `$(x + ${a}) \\times ${b}$`, bad: [`$x + ${a} \\times ${b}$`, `$x \\times ${b} + ${a}$`, `$(x + ${b}) \\times ${a}$`] },
2: { bloc: `((réponse * ${b}) + ${a})`, first: `x \\times ${b}`, then: `augmenté de $${a}$`, ok: `$x \\times ${b} + ${a}$`, bad: [`$(x + ${a}) \\times ${b}$`, `$x \\times (${b} + ${a})$`, `$x \\times ${a} + ${b}$`] },
3: { bloc: `((réponse - ${a}) * ${b})`, first: `x - ${a}`, then: `multiplié par $${b}$`, ok: `$(x - ${a}) \\times ${b}$`, bad: [`$x - ${a} \\times ${b}$`, `$x \\times ${b} - ${a}$`, `$(x - ${b}) \\times ${a}$`] },
4: { bloc: `((réponse * ${b}) - ${a})`, first: `x \\times ${b}`, then: `diminué de $${a}$`, ok: `$x \\times ${b} - ${a}$`, bad: [`$(x - ${a}) \\times ${b}$`, `$${a} - x \\times ${b}$`, `$x \\times ${a} - ${b}$`] }
}[form];
const html = this.renderScratch(['quand drapeau vert pressé', 'demander [Choisir un nombre] et attendre', `dire ${V.bloc}`]);
return this._h5_mcq({
title: 'Du script à l\'expression',
statement: `On exécute le script suivant :\n${html}\nOn note $x$ le nombre saisi.\n**Quelle expression donne le nombre dit par le lutin ?**`,
hint1: 'Repère le bloc le plus à l\'intérieur : c\'est le calcul effectué en premier.',
hint2: FORM + ` Ici, le premier calcul est $${V.first}$.`,
solution: `Le bloc le plus à l'intérieur donne $${V.first}$. Ce résultat est ensuite ${V.then}.\n**Conclusion** : le lutin dit ${V.ok}.`,
_v: { k: '5A1.frm', form, a, b }
}, V.ok, V.bad);
}
if (fam === 'formule_inverse') {
const x = R(2, 12), form = R(1, 2), a = R(2, 9), b = R(2, 6);
const c = form === 1 ? R(1, Math.min(15, (x + a) * b - 1)) : R(2, 5);
const F = form === 1 ? (x + a) * b - c : (x * b + a) * c;
const html = this.renderScratch(['quand drapeau vert pressé', 'demander [Choisir un nombre] et attendre', form === 1 ? `dire (((réponse + ${a}) * ${b}) - ${c})` : `dire (((réponse * ${b}) + ${a}) * ${c})`]);
const s1 = form === 1 ? F + c : F / c, s2 = form === 1 ? s1 / b : s1 - a;
return this._h5_q({
title: 'Défi : retrouver le nombre saisi',
statement: `Un lutin exécute le script suivant :\n${html}\nÀ la fin, **le lutin dit $${F}$**.\n**Quel nombre a été saisi ?**`,
answer: String(x),
hint1: 'Pars du résultat et remonte les calculs, du bloc le plus à l\'extérieur vers le plus à l\'intérieur, avec les opérations inverses.',
hint2: FORM + (form === 1 ? ` Le dernier calcul effectué retire $${c}$ : commence donc par ajouter $${c}$ au nombre dit.` : ` Le dernier calcul effectué multiplie par $${c}$ : commence donc par diviser le nombre dit par $${c}$.`),
solution: form === 1
? `On remonte les calculs avec les opérations inverses :\n$${F} + ${c} = ${s1}$, puis $${s1} \\div ${b} = ${s2}$, puis $${s2} - ${a} = ${x}$.\n**Conclusion** : le nombre saisi est $${x}$.`
: `On remonte les calculs avec les opérations inverses :\n$${F} \\div ${c} = ${s1}$, puis $${s1} - ${a} = ${s2}$, puis $${s2} \\div ${b} = ${x}$.\n**Conclusion** : le nombre saisi est $${x}$.`,
_v: { k: '5A1.inv', form, F, a, b, c }
});
}
if (fam === 'boucle_compteur') {
const x0 = R(1, 20), n = R(3, 9), k = R(2, 12);
const html = this.renderScratch(['quand drapeau vert pressé', `mettre [X] à ${x0}`, `répéter ${n} fois`, `    ajouter ${k} à [X]`, 'dire (X)']);
return this._h5_q({
title: 'Pour aller plus loin : variable modifiée dans une boucle',
statement: `${APL} On exécute le script suivant :\n${html}\n**Quelle valeur le lutin affiche-t-il ?**`,
answer: String(x0 + n * k),
hint1: 'Suis l\'évolution de la variable tour de boucle après tour de boucle (tu peux faire un tableau).',
hint2: LOOP + ' « ajouter $k$ à [X] » augmente la valeur de X de $k$.',
solution: `**Étape 1** : au départ, $X = ${x0}$.\n**Étape 2** : la boucle ajoute $${k}$ à $X$, $${n}$ fois : $${n} \\times ${k} = ${n * k}$.\n**Étape 3** : $X = ${x0} + ${n * k} = ${x0 + n * k}$.\n**Conclusion** : le lutin affiche $${x0 + n * k}$.`,
_v: { k: '5A1.cnt', x0, n, kk: k }
});
}
if (fam === 'perimetre_angle') {
const n = this.randChoice([3, 4, 5, 6, 8, 9, 10, 12]), L = R(2, Math.min(12, Math.floor(84 / n))) * 10, a = 360 / n;
return this._h5_q({
title: 'Polygone qui se referme : longueur tracée',
statement: `Stylo baissé, un lutin répète « avancer de ${L}, tourner de $${a}$ degrés » jusqu'à ce que la figure se referme exactement pour la première fois.\n**Quelle longueur totale (en pas) le lutin a-t-il tracée ?**`,
answer: String(n * L),
hint1: "Trouve d'abord le nombre de côtés de la figure à partir de l'angle de rotation, puis pense à la longueur de chaque côté.",
hint2: `Au total, le lutin tourne de $360°$ : pose $360 \\div ${a}$ pour obtenir le nombre de côtés ; chacun mesure $${L}$ pas.`,
solution: `**Étape 1** : le lutin fait un tour complet, donc il tourne $360 \\div ${a} = ${n}$ fois : la figure a $${n}$ côtés.\n**Étape 2** : $${n} \\times ${L} = ${n * L}$ pas.\n**Conclusion** : le lutin a tracé $${n * L}$ pas.`,
_v: { k: '5A1.pa', n, L }
});
}
if (fam === 'deux_figures') {
const NS = [3, 4, 5, 6, 8], n1 = this.randChoice(NS), n2 = this.randChoice(NS.filter(x => x !== n1)), L1 = R(2, 8) * 10, L2 = R(2, 8) * 10;
const html = this.renderScratch(['quand drapeau vert pressé', `répéter ${n1} fois`, `    avancer de ${L1}`, `    tourner de ${360 / n1} degrés`, `répéter ${n2} fois`, `    avancer de ${L2}`, `    tourner de ${360 / n2} degrés`]);
return this._h5_q({
title: 'Défi : deux polygones à la suite',
statement: `Le stylo du lutin est en position d'écriture. On exécute le script :\n${html}\n**Quelle distance totale (en pas) le lutin parcourt-il, stylo baissé ?** (Un segment parcouru deux fois compte deux fois.)`,
answer: String(n1 * L1 + n2 * L2),
hint1: "Traite les deux boucles l'une après l'autre : chacune trace son propre polygone.",
hint2: LOOP + ` Ici, la première boucle trace $${n1} \\times ${L1}$ pas ; calcule de même pour la seconde, puis ajoute.`,
solution: `**Étape 1** : pendant la première boucle, le lutin parcourt $${n1} \\times ${L1} = ${n1 * L1}$ pas.\n**Étape 2** : pendant la seconde boucle, il parcourt $${n2} \\times ${L2} = ${n2 * L2}$ pas.\n**Étape 3** : $${n1 * L1} + ${n2 * L2} = ${n1 * L1 + n2 * L2}$.\n**Conclusion** : le lutin parcourt $${n1 * L1 + n2 * L2}$ pas. (Les deux polygones partent du même point dans la même direction : leurs premiers côtés se superposent en partie, mais la question porte sur la distance parcourue.)`,
_v: { k: '5A1.2f', n1, n2, L1, L2 }
});
}
if (fam === 'perimetre_dessin') {
const n = this.randChoice([3, 4, 5, 6, 8, 10]), L = R(2, Math.min(12, Math.floor(84 / n))) * 10;
const lines = ['quand drapeau vert pressé', `répéter ${n} fois`, `    avancer de ${L}`, `    tourner de ${360 / n} degrés`];
return this._h5_q({
title: 'Longueur totale tracée par le lutin',
statement: `Le stylo du lutin est en position d'écriture. On exécute le script :\n${this.renderScratch(lines)}\n**Quelle longueur totale (en pas) le lutin a-t-il tracée ?**`,
answer: String(n * L),
hint1: 'Compte combien de fois le bloc « avancer » est exécuté, et de combien de pas à chaque fois.',
hint2: LOOP + ` Ici, à chaque passage, le lutin trace $${L}$ pas.`,
solution: `Le bloc « avancer de $${L}$ » est exécuté $${n}$ fois : $${n} \\times ${L} = ${n * L}$ pas.\n**Conclusion** : $${n * L}$ pas.`,
_v: { k: '5A1.per', n, L }
});
}
if (fam === 'nb_repetitions') {
const n = this.randChoice([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]), a = 360 / n;
return this._h5_q({
title: 'Nombre de côtés d\'après l\'angle de rotation',
statement: `Un lutin trace un polygone régulier avec le script : « répéter $n$ fois : avancer de ${R(2, 4) * 10}, tourner de $${a}$ degrés ».\n**Quelle doit être la valeur de $n$ pour que la figure se referme exactement ?**`,
answer: String(n),
hint1: 'Au total, le lutin doit tourner d\'un tour complet : combien de rotations de cet angle faut-il ?',
hint2: POLY(n === 5 ? 6 : 5) + ` Ici, chaque rotation vaut $${a}°$.`,
solution: `Le lutin doit tourner de $360°$ au total : $360 \\div ${a} = ${n}$.\n**Conclusion** : $n = ${n}$ (polygone régulier à $${n}$ côtés).`,
_v: { k: '5A1.rep', a }
});
}
if (fam === 'boucle_mult') {
const x0 = R(1, 5), n = R(3, 6), m = this.randChoice([2, 3]);
const html = this.renderScratch(['quand drapeau vert pressé', `mettre [X] à ${x0}`, `répéter ${n} fois`, `    mettre [X] à (X * ${m})`, 'dire (X)']);
return this._h5_q({
title: 'Pour aller plus loin : boucle et multiplications successives',
statement: `${APL} On exécute le script suivant :\n${html}\n**Quelle valeur le lutin affiche-t-il ?**`,
answer: String(x0 * Math.pow(m, n)),
hint1: 'À chaque tour, la nouvelle valeur de X est calculée à partir de l\'ancienne : fais un tableau tour par tour.',
hint2: LOOP + ' « mettre [X] à (X * m) » remplace X par son produit par $m$.',
solution: `Valeurs successives de $X$ : $${Array.from({ length: n + 1 }, (_, i) => x0 * Math.pow(m, i)).join(' \\to ')}$.\nAutrement dit $X = ${x0} \\times ${m}^{${n}}$.\n**Conclusion** : le lutin affiche $${x0 * Math.pow(m, n)}$.`,
_v: { k: '5A1.mul', x0, n, m }
});
}
if (fam === 'erreur_script') {
const n = this.randChoice([3, 5, 6, 8]), wrong = this.randChoice([60, 90, 120, 45].filter(x => x !== 360 / n && x !== 180 - 360 / n));
const L = R(3, 6) * 10, nom = this.randChoice(['Noé', 'Inès', 'Adam', 'Jade', 'Malo', 'Lina']);
const NM = { 3: 'un triangle équilatéral', 5: 'un pentagone régulier', 6: 'un hexagone régulier', 8: 'un octogone régulier' };
return this._h5_mcq({
title: 'Corriger un script de dessin',
statement: `Pour tracer ${NM[n]}, ${nom} écrit : « répéter $${n}$ fois : avancer de ${L}, tourner de $${wrong}$ degrés ». La figure ne se referme pas correctement.\n**Quelle correction faut-il faire ?**`,
hint1: 'Combien de degrés le lutin tourne-t-il au total avec ce script ? Combien devrait-il tourner pour revenir à son point de départ dans la bonne direction ?',
hint2: POLY(n) + ` Ici, le polygone a $${n}$ côtés.`,
solution: `Avec ce script, le lutin tourne au total de $${n} \\times ${wrong} = ${n * wrong}°$ au lieu de $360°$.\nIl faut tourner de $360 \\div ${n} = ${360 / n}°$ à chaque fois.\n**Conclusion** : remplacer $${wrong}$ par $${360 / n}$.`,
_v: { k: '5A1.err', n, wrong }
}, `Remplacer ${wrong} par ${360 / n}`, [`Remplacer ${wrong} par ${180 - 360 / n}`, `Répéter ${n + 1} fois au lieu de ${n}`, `Remplacer « avancer de ${L} » par « avancer de ${L * n} »`]);
}
if (fam === 'boucle_somme') {
const n = R(4, 10);
const html = this.renderScratch(['quand drapeau vert pressé', 'mettre [i] à 0', 'mettre [S] à 0', `répéter ${n} fois`, '    ajouter 1 à [i]', '    ajouter (i) à [S]', 'dire (S)']);
return this._h5_q({
title: 'Pour aller plus loin : boucle avec deux variables',
statement: `${APL} On exécute le script suivant :\n${html}\n**Quelle valeur le lutin affiche-t-il ?**`,
answer: String(n * (n + 1) / 2),
hint1: 'Fais un tableau avec une ligne par tour de boucle : valeur de i, puis valeur de S après l\'ajout.',
hint2: LOOP + " L'ordre des blocs dans la boucle compte : ici, i augmente avant d'être ajouté à S.",
solution: `À chaque tour, $i$ prend les valeurs $1, 2, \\dots, ${n}$ et on les ajoute à $S$ :\n$S = ${Array.from({ length: n }, (_, i) => i + 1).join(' + ')} = ${n * (n + 1) / 2}$.\n**Conclusion** : le lutin affiche $${n * (n + 1) / 2}$.`,
_v: { k: '5A1.sum', n }
});
}
const n = R(3, 8), h = R(2, Math.min(6, Math.floor(34 / n))) * 10, l = R(2, Math.min(6, Math.floor(46 / n))) * 10;
const html = this.renderScratch(['quand drapeau vert pressé', `répéter ${n} fois`, `    avancer de ${h}`, '    tourner de 90 degrés', `    avancer de ${l}`, '    tourner à gauche de 90 degrés']);
return this._h5_q({
title: 'Défi : prévoir un dessin (escalier)',
statement: `Le lutin, stylo baissé, est orienté vers le haut. On exécute le script :\n${html}\n(« tourner ↻ » fait tourner dans le sens des aiguilles d'une montre, « tourner ↺ » dans l'autre sens.)\n**Quelle longueur totale (en pas) le lutin a-t-il tracée ?**`,
answer: String(n * (h + l)),
hint1: 'Décris le dessin obtenu après un tour de boucle (une « marche »), puis compte les marches.',
hint2: LOOP + ' Seuls les blocs « avancer » tracent un trait ; les rotations ne changent que la direction.',
solution: `Un tour de boucle trace une marche : $${h}$ pas vers le haut puis $${l}$ pas vers la droite, soit $${h + l}$ pas.\nLa boucle est répétée $${n}$ fois : $${n} \\times ${h + l} = ${n * (h + l)}$ pas.\n**Conclusion** : $${n * (h + l)}$ pas (le dessin est un escalier de $${n}$ marches).`,
_v: { k: '5A1.esc', n, h, l }
});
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
erreur_5A1() {
const n = rnd(3, 6), p = 10 * rnd(2, 6), d = 10 * pick([1, 3, 5, 7, 9].filter((x) => 10 * x !== p)), cas = pick([0, 0, 1, 2, 3, 4]);
const un = cas === 0 ? d + p : p, tout = cas === 1 ? n + p : cas === 2 ? p : n * un, juste = d + n * p, fin = cas === 3 ? n * p : cas === 4 ? n * d + n * p : cas === 0 ? tout : tout + d;
const lignes = [
{ t: cas === 0 ? `À chaque passage, le lutin avance de $${d} + ${p} = ${un}$ pas.` : `À chaque passage dans la boucle, le lutin avance de $${p}$ pas.`, c: `${un} = ${p}` },
{ t: cas === 1 ? `Toute la boucle le fait avancer de $${n} + ${p} = ${tout}$ pas.` : cas === 2 ? `Toute la boucle le fait avancer de $${p}$ pas.` : `Toute la boucle le fait avancer de $${n} \\times ${un} = ${tout}$ pas.`, c: `${tout} = ${n * p}` },
{ t: cas === 0 || cas === 3 ? `En tout, le lutin avance donc de $${fin}$ pas.` : cas === 4 ? `Avec le premier bloc, le lutin avance en tout de $${n} \\times ${d} + ${tout} = ${fin}$ pas.` : `Avec le premier bloc, le lutin avance en tout de $${d} + ${tout} = ${fin}$ pas.`, c: `${fin} = ${juste}` }
];
return {
type: 'relations', sujet: 'boucle', intro: `Un script contient « avancer de $${d}$ pas », puis « répéter $${n}$ fois : avancer de $${p}$ pas ». Voici le raisonnement ${de(nom())}.`, fausse: cas === 0 ? 1 : cas < 3 ? 2 : 3,
lignes,
pourquoi: [`Le bloc « avancer de $${d}$ pas » est placé avant la boucle : il n'est pas exécuté à chaque passage.`, 'La boucle est répétée : on multiplie la longueur d\'un passage par le nombre de passages.', `La boucle ne fait pas un seul passage : elle en fait $${n}$.`, `Le bloc placé avant la boucle a été oublié : il fait avancer de $${d}$ pas de plus.`, `Le bloc « avancer de $${d}$ pas » est placé avant la boucle : il est exécuté une seule fois.`][cas],
correction: `Le lutin avance de $${d} + ${n} \\times ${p} = ${juste}$ pas.`,
demande: 'De combien de pas le lutin avance-t-il en tout ?', reponse: juste, cible: `${d}+${n}*${p}`,
indice: 'Exécute le script toi-même, sans regarder le raisonnement. Puis compare, ligne par ligne.', indice2: 'Quel bloc est dans la boucle ? Quel bloc n\'y est pas ?'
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
const code = (lignes) => `\n\n\`\`\`text\n${lignes.join('\n')}\n\`\`\`\n\n`;
const L = (x1, y1, x2, y2, c = INK, w = 2) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}"/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_5A1(tier) {
const m = rnd(2, 9), a = rnd(1, 15), x = rnd(2, 12);
if (tier === 1) {
return exo({
title: 'Sortie d\'un programme', skill: 'Distinguer l\'entrée et la sortie d\'un programme',
statement: `Voici un programme Scratch. Son **entrée** est le nombre saisi ; sa **sortie** est ce que dit le lutin.${code(['quand le drapeau vert est cliqué', 'demander [Choisis un nombre] et attendre', `dire (((réponse) * ${m}) + ${a})`])}Quelle est la sortie si l'entrée est $${x}$ ?`, answer: String(m * x + a),
hint1: 'Remplace le bloc « réponse » par le nombre saisi.', hint2: 'Le bloc le plus à l\'intérieur est calculé en premier.',
solution: `L'entrée est $${x}$ : le programme calcule $${x} \\times ${m} + ${a} = ${m * x} + ${a} = ${m * x + a}$. La sortie est $${m * x + a}$.`
});
}
if (tier === 2) {
return exo({
title: 'Retrouver l\'entrée d\'un programme', skill: 'Distinguer l\'entrée et la sortie d\'un programme',
statement: `Voici un programme Scratch.${code(['quand le drapeau vert est cliqué', 'demander [Choisis un nombre] et attendre', `dire (((réponse) + ${a}) * ${m})`])}La **sortie** est $${(x + a) * m}$. Quelle était l'**entrée** ?`, answer: String(x),
hint1: 'Remonte le programme : pars du résultat et fais les opérations inverses.', hint2: `La dernière opération est une multiplication par $${m}$ : commence par diviser.`,
solution: `On remonte : $${(x + a) * m} \\div ${m} = ${x + a}$, puis $${x + a} - ${a} = ${x}$. L'entrée était $${x}$.\n\nVérification : $(${x} + ${a}) \\times ${m} = ${(x + a) * m}$.`
});
}
const n = pick([3, 4, 5, 6, 8, 9, 10, 12]), c = pick([20, 30, 40, 50]), n2 = pick([3, 4, 5, 6, 8, 9, 10, 12].filter((k) => k !== n));
if (tier === 3) {
return pick([() => exo({
title: 'Modifier un paramètre : l\'angle', skill: 'Modifier les paramètres d\'un programme',
statement: `Ce script trace un polygone régulier à $${n}$ côtés.${code([`répéter (${n}) fois`, `    avancer de (${c}) pas`, `    tourner à droite de (${360 / n}) degrés`])}On remplace le nombre de répétitions par $${n2}$. Par quel nombre faut-il remplacer $${360 / n}$ pour tracer un polygone régulier à $${n2}$ côtés ?`, answer: String(360 / n2),
hint1: 'Au total, le lutin fait un tour complet.', hint2: 'Un tour complet mesure $360^\\circ$, partagé en rotations égales.',
solution: `Le lutin tourne $${n2}$ fois du même angle et fait un tour complet : $360 \\div ${n2} = ${360 / n2}$. Il faut écrire $${360 / n2}$ degrés.`
}), () => exo({
title: 'Modifier un paramètre : la longueur', skill: 'Modifier les paramètres d\'un programme',
statement: `Ce script trace un polygone régulier à $${n}$ côtés.${code([`répéter (${n}) fois`, `    avancer de (${c}) pas`, `    tourner à droite de (${360 / n}) degrés`])}On veut que son périmètre soit de $${n * (c + 10)}$ pas. Par quel nombre faut-il remplacer $${c}$ ?`, answer: String(c + 10),
hint1: 'Le périmètre est la longueur totale parcourue par le lutin.', hint2: `Le lutin avance $${n}$ fois de la même longueur.`,
solution: `Le lutin avance $${n}$ fois : $${n * (c + 10)} \\div ${n} = ${c + 10}$. Il faut écrire $${c + 10}$ pas.`
})])();
}
const m2 = rnd(2, 9, [m]), e = rnd(2, 9);
return exo({
title: 'Défi : régler un programme', skill: 'Modifier les paramètres d\'un programme',
statement: `Voici un programme Scratch.${code(['quand le drapeau vert est cliqué', 'demander [Choisis un nombre] et attendre', `dire (((réponse) * ${m}) + ${a})`])}On veut que l'entrée $${e}$ donne la sortie $${m2 * e + a}$, en changeant **seulement** le nombre $${m}$. Par quel nombre faut-il le remplacer ?`, answer: String(m2),
hint1: 'Appelle « $?$ » le nombre à trouver et écris le calcul fait par le programme.', hint2: `Commence par retirer $${a}$ à la sortie voulue.`,
solution: `Le programme doit calculer $${e} \\times ? + ${a} = ${m2 * e + a}$. Donc $${e} \\times ? = ${m2 * e + a} - ${a} = ${m2 * e}$, et le nombre cherché est $${m2 * e} \\div ${e} = ${m2}$.`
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
const cherche = G.atelier.cherche;
const nb = G.atelier.nb;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const rep = G.atelier.rep;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const ligne = G.atelierFigures.ligne;
const seg = G.atelierFigures.L;
const T = G.atelierFigures.T;
const rect = G.atelierFigures.rect;
const cercle = G.atelierFigures.cercle;
const fleche = G.atelierFigures.fleche;
const angle = G.atelierFigures.angle;
const scratch = (...l) => programme(l.flat(), 'scratch');
const lire = (s) => s.replace(/<svg[\s\S]*?<\/svg>|<[^>]*>/g, ' ').replace(/[*$`]/g, (c) => (c === '*' ? '×' : '')).replace(/××/g, '').replace(/[()]/g, ' ').replace(/\s+/g, ' ');
const MOTS = { a: (v) => `avancer de ${v} pas`, g: (v) => `tourner à gauche de ${v} degrés`, d: (v) => `tourner à droite de ${v} degrés` };
const blocs = (P) => P.flatMap(([k, v]) => (MOTS[k] ? MOTS[k](v) : [`répéter ${k} fois`, ...blocs(v).map((l) => `    ${l}`)]));
const trace = (P, E = { x: 0, y: 0, t: 0, p: [[0, 0]] }) => {
for (const [k, v] of P) {
if (k === 'a') { E.x += v * Math.cos(E.t); E.y += v * Math.sin(E.t); E.p.push([E.x, E.y]); } else if (MOTS[k]) E.t += (k === 'g' ? v : -v) * Math.PI / 180; else for (let i = 0; i < k; i++) trace(v, E);
}
return E.p;
};
const boucle = (n, ...corps) => [[n, corps]];
const AUTRE = { g: 'd', d: 'g' }, COTE = { g: 'gauche', d: 'droite' };
const bornes = (p) => [0, 1].flatMap((i) => { const v = p.map((q) => q[i]); return [Math.min(...v), Math.max(...v)]; });
const lu = (p) => p.map((q) => `(${q.map((v) => Math.round(v) || 0).join(' ; ')})`).join(', ');
const depart = (P) => cercle(P[0], P[1], 5, { fond: C.rouge, f: 1, c: C.rouge, w: 1 });
const vignettes = (l) => {
const B = l.map(bornes), u = Math.min(110 / Math.max(...B.map((b) => b[1] - b[0])), 78 / Math.max(...B.map((b) => b[3] - b[2])));
return fig(`Quatre tracés, sommet par sommet, à partir du départ. ${l.map((p, i) => `Tracé ${i + 1} : ${lu(p)}`).join('. ')}.`, l.map((p, i) => {
const x = 164 * (i % 2), y = 112 * (i >> 1), [a, b, c, d] = B[i], M = p.map((q) => [x + 90 + (q[0] - (a + b) / 2) * u, y + 52 - (q[1] - (c + d) / 2) * u]);
return rect(x, y, 156, 104, { c: C.gris, w: 1 }) + T(x + 14, y + 21, i + 1, { g: 700, t: 15 }) + ligne(M, { c: C.bleu, w: 3 }) + depart(M[0]);
}).join(''));
};
const SENS = [['le haut', 0, 1], ['la droite', 1, 0], ['le bas', 0, -1], ['la gauche', -1, 0]];
const quart = (s, t, a) => (s + (t === 'd' ? a : -a) / 90 + 8) % 4;
const quadrillage = (c, l, u, dessin, dit) => {
const M = ([x, y]) => [x * u, (l - y) * u]; let s = '';
for (let i = 0; i <= c; i++) s += seg(i * u, 0, i * u, l * u, { c: C.gris, w: 0.6 });
for (let j = 0; j <= l; j++) s += seg(0, j * u, c * u, j * u, { c: C.gris, w: 0.6 });
return fig(`Quadrillage de ${c} carreaux sur ${l}. Positions en carreaux, à partir du coin en bas à gauche. ${dit}`, s + dessin(M));
};
const LIEUX = [['gare', 'À la gare'], ['parc', 'Au parc'], ['école', 'À l\'école'], ['stade', 'Au stade'], ['musée', 'Au musée'], ['piscine', 'À la piscine'], ['poste', 'À la poste'], ['lac', 'Au lac']];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5A1(q, o) {
const t = lire(q.statement), n = (re) => (t.match(re) || []).slice(1).map(Number), vus = new Set([String(q.answer)]);
const L = (...l) => l.filter((x) => x && Number.isFinite(x[0]) && x[0] >= 0).map(([a, m]) => ({ a: a === 0 ? '0' : o.decimal(a), m })).filter(({ a }) => !vus.has(a) && vus.add(a));
const DEDANS = 'Le bloc le plus à l\'intérieur est calculé en premier.', UNSEUL = 'Tu as compté un seul passage. Le bloc placé dans la boucle est exécuté à chaque passage.', DEGRES = 'Tu as ajouté les degrés aux pas. Tourner change la direction du lutin, mais ne le fait pas avancer.';
const ANGLE = 'C\'est l\'angle entre deux côtés de la figure. Le lutin, lui, tourne à partir de sa route : ces deux angles forment un angle plat.', DEMI = 'Tu as partagé un demi-tour. Quand il a fait le tour de la figure, le lutin a tourné d\'un tour complet, soit deux fois plus.';
switch (q.title) {
case 'Programme de calcul Scratch': {
const [a, x] = n(/réponse \+ (\d+).*départ est (\d+)/);
return L([x, 'C\'est le nombre entré au départ. Le lutin dit le résultat d\'un calcul fait avec ce nombre.'], [a, 'C\'est le nombre écrit dans le bloc. Remplace aussi « réponse » par le nombre entré.'], [x * a, 'Tu as multiplié. Relis le signe d\'opération dans le bloc vert.'], [Math.abs(x - a), 'Tu as soustrait. Relis le signe d\'opération dans le bloc vert.']);
}
case 'Sortie d\'un programme': case 'Programme de calcul à 2 étapes Scratch': {
const [m, a] = n(/réponse × (\d+) \+ (\d+)/), [x] = n(/(?:l'entrée est|le nombre) (\d+)/);
return L([x, 'C\'est le nombre donné au départ. Le lutin dit le résultat d\'un calcul fait avec ce nombre.'], [x * m, `Il reste un calcul : le bloc extérieur ajoute $${a}$.`], [(x + a) * m, `Tu as commencé par l'addition. ${DEDANS} Ici, c'est la multiplication.`], [m + a, 'Tu as oublié « réponse ». Remplace-la par le nombre donné au départ.'], [x + m + a, `Tu as ajouté $${m}$ au lieu de multiplier. Relis le signe du bloc intérieur.`], [x + a, `Tu as oublié la multiplication par $${m}$, dans le bloc intérieur.`]);
}
case 'Prévoir l\'effet d\'une boucle': case 'Distance totale dans une boucle Scratch': {
const [k, u] = n(/répéter (\d+) fois (?:attendre|avancer de) (\d+)/);
return L([u, UNSEUL], [k + u, 'Tu as additionné les deux nombres du script. À chaque passage, le bloc est exécuté de nouveau.'], [k, 'C\'est le nombre de passages. Que fait le bloc placé dans la boucle à chaque passage ?'], [(k - 1) * u, `C'est ce qu'on obtient avec un passage de moins. La boucle est exécutée $${k}$ fois.`], [(k + 1) * u, `C'est ce qu'on obtient avec un passage de trop. La boucle est exécutée $${k}$ fois.`]);
}
case 'Angle pour tracer un carré dans Scratch': case 'Angle pour tracer un triangle équilatéral dans Scratch': case 'Angle pour tracer un hexagone régulier dans Scratch': case 'Angle pour tracer un octogone régulier dans Scratch': case 'Tracé d\'un carré dans Scratch': case 'Triangle équilatéral dans Scratch': {
const [k] = n(/répéter (\d+) fois/), a = 360 / k, [p] = n(/[Aa]près (\d+) passages?/);
if (p) {
const reste = /encore/.test(t), UTILISE = `As-tu utilisé l'angle entre deux côtés de la figure ? ${ANGLE.slice(ANGLE.indexOf('Le lutin'))}`, UN = 'Le lutin tourne de cet angle à un seul sommet. Relis combien de passages il faut compter.';
return L([a, UN], [360, 'C\'est le total des rotations pour toute la figure. Relis combien de passages il faut compter.'], [360 - Number(q.answer), reste ? 'C\'est ce que le lutin a déjà tourné. On demande ce qu\'il lui reste à tourner.' : 'C\'est ce qu\'il lui reste à tourner. On demande ce qu\'il a déjà tourné.'], [180 - a, ANGLE], [p * (180 - a), UTILISE], [(k - p) * (180 - a), UTILISE], p > 1 && [(p - 1) * a, 'Ce total correspond à un autre nombre de passages. Recompte les rotations une par une.']);
}
return L([180 - a, ANGLE], [180 / k, DEMI], [360, 'C\'est le total de toutes les rotations. Le lutin le partage également entre tous les sommets.'], [k, 'C\'est le nombre de côtés. On cherche un angle, en degrés.'], [a / 2, DEMI], [180, 'Un demi-tour ramènerait le lutin sur ses pas : il ne tracerait qu\'un trait.']);
}
case 'Ordonner les instructions d\'un script': {
const B = Object.fromEntries([...t.matchAll(/- ([A-E]) : « (\S+)/g)].map((m) => [m[2], m[1]])), rang = (s, w) => s.replace(/[^A-E]/g, '').indexOf(B[w]);
return q.options.filter((x, i) => i !== q.correctIndex).map((x) => {
const [dem, sty, av, tou] = ['demander', 'stylo', 'avancer', 'tourner'].map((w) => rang(x, w));
return { a: x, m: av < dem ? 'Dans cet ordre, le lutin avance avant que la question soit posée. Le bloc « réponse » ne contient encore rien.' : av < sty ? 'Dans cet ordre, le lutin avance avant que le stylo écrive : aucun trait n\'est tracé.' : tou < av ? 'Dans cet ordre, le lutin tourne avant de tracer. L\'énoncé demande le trait d\'abord.' : 'Relis l\'énoncé : chaque action doit être faite dans l\'ordre où il la donne.' };
});
}
case 'Instruction placée après une boucle': {
const [k, u, m] = n(/répéter (\d+) fois avancer de (\d+) (?:pas )?avancer de (\d+)/);
return L([k * u, 'Tu as compté la boucle, mais pas le bloc placé dessous. Lui aussi fait avancer le lutin.'], [k * (u + m), 'Tu as répété les deux blocs. Le second est sous la boucle, pas dedans : il est exécuté une seule fois.'], [u + m, 'Tu as compté un seul passage dans la boucle. Le premier bloc « avancer » est répété.'], [u + k * m, 'Tu as répété le mauvais bloc. Regarde lequel est entouré par la boucle.'], [k + u + m, 'Tu as additionné tous les nombres. « répéter » veut dire que le même déplacement recommence.']);
}
case 'Longueur totale tracée par le lutin': {
const [k, l, a] = n(/répéter (\d+) fois avancer de (\d+) (?:pas )?tourner \S+(?: \S+)?? de (\d+)/);
return L([l, UNSEUL], [k * (l + a), DEGRES], [k * a, 'C\'est le total des rotations, en degrés. On demande une longueur, en pas.'], [k + l, 'Tu as additionné le nombre de passages et la longueur d\'un trait. À chaque passage, un nouveau trait est tracé.'], [(k - 1) * l, `C'est ce qu'on obtient avec un passage de moins. La boucle est exécutée $${k}$ fois.`]);
}
case 'Retrouver l\'entrée d\'un programme': {
const [a, m, s] = n(/réponse \+ (\d+) × (\d+) .*sortie est (\d+)/);
return L([s / m, `Tu as bien commencé, mais il reste une opération à défaire : l'addition du bloc intérieur.`], [s - a, 'Tu as enlevé d\'abord ce qui a été ajouté en premier. On remonte à partir de la **dernière** opération.'], [(s - a) / m, 'Tu as remonté dans le mauvais ordre. La dernière opération du programme est la première à défaire.'], [s / m + a, 'Pour défaire l\'addition du bloc intérieur, on fait l\'opération inverse : on soustrait.'], [(s + a) * m, 'Tu as exécuté le programme avec la sortie. Il faut faire le chemin inverse, avec les opérations inverses.'], [s, 'C\'est la sortie. On demande le nombre saisi au départ.']);
}
case 'Nombre de côtés d\'après l\'angle de rotation': {
const [a] = n(/tourner de (\d+) degrés/);
return L([a, 'C\'est l\'angle d\'une seule rotation. On cherche combien de rotations il faut.'], [180 / a, DEMI], [360, 'C\'est le total des rotations, en degrés. Combien de rotations faut-il pour l\'obtenir ?'], [360 - a, 'Tu as soustrait. Cherche plutôt combien de fois cet angle est contenu dans un tour complet.'], [180 - a, ANGLE]);
}
case 'Reconnaissance de figure Scratch':
return [{ a: /./, m: 'Chaque passage dans la boucle trace un côté. Compte les passages, puis les côtés de la figure que tu as choisie.' }];
case 'Trouver l\'erreur : boucle':
return [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(q.answer)), m: 'Refais toi-même le calcul de cette ligne, avec les nombres du script. On cherche la **première** ligne fausse.' }];
case 'Corriger l\'erreur : boucle': {
const v = n(/avancer de (\d+) pas ».*répéter (\d+) fois : avancer de (\d+) pas/), [d, k, p] = v.length ? v : ((x) => [x[0], x[1], x[2]])(n(/vaut (\d+) au départ.*répète (\d+) fois : « ajouter (\d+)/));
return L([k * (d + p), `Tu as compté $${d}$ à chaque passage. Ce nombre n'est pas dans la boucle : il compte une seule fois.`], [k * p, `C'est ce que fait la boucle seule. Il y a aussi $${d}$ au départ.`], [d + p, 'Tu as compté un seul passage dans la boucle.'], [d + k + p, 'Tu as additionné les trois nombres. Dans la boucle, la même action recommence à chaque passage.'], [d * k + p, 'Tu as répété le mauvais nombre. Regarde ce qui est placé dans la boucle.']);
}
case 'Polygone qui se referme : longueur tracée': {
const [l, a] = n(/avancer de (\d+), tourner de (\d+)/), k = 360 / a;
return L([k, 'C\'est le nombre de côtés. Il reste à calculer la longueur totale.'], [l, 'C\'est la longueur d\'un seul côté. Combien de côtés le lutin trace-t-il ?'], [k * (l + a), DEGRES], [180 / a * l, DEMI], [360, 'C\'est le total des rotations, en degrés. On demande une longueur, en pas.'], [l * a, 'Tu as multiplié des pas par des degrés. Cherche d\'abord combien de fois le lutin tourne.']);
}
case 'Retrouver le nombre de départ dans Scratch': {
const [m, a, s] = n(/réponse × (\d+) \+ (\d+) .*annonce (\d+)/);
return L([s - a, `Tu as bien commencé, mais il reste à défaire la multiplication par $${m}$.`], [s / m, 'Tu as commencé par la multiplication. On remonte à partir de la **dernière** opération du programme.'], [(s + a) / m, `Pour défaire « + ${a} », on fait l'opération inverse : on soustrait.`], [s / m - a, 'Tu as remonté dans le mauvais ordre. La dernière opération du programme est la première à défaire.'], [s * m + a, 'Tu as exécuté le script avec le nombre annoncé. Il faut faire le chemin inverse.'], [s, 'C\'est le nombre annoncé à la fin. On demande le nombre de départ.']);
}
case 'Du script à l\'expression': {
const chiffres = (x) => (x.match(/\d+/g) || []).join(), bon = q.options[q.correctIndex];
return q.options.filter((x) => x !== bon).map((x) => ({
a: x, m: /\(\d/.test(x.replace(/x \\times /, '')) ? 'Ici, « réponse » serait multipliée par une somme. Regarde les deux nombres du script : ils ne sont pas dans le même bloc.' : /^\$\d/.test(x) ? 'La soustraction est à l\'envers : dans le script, c\'est le nombre écrit à droite que l\'on enlève.' : /\(/.test(bon) && !/\(/.test(x) && chiffres(x) === chiffres(bon) ? 'Sans parenthèses, la multiplication passe en premier. Dans le script, quel calcul est à l\'intérieur ?' : chiffres(x) === chiffres(bon) ? 'Relis le bloc le plus à l\'intérieur : quel calcul contient-il ?' : /\(/.test(bon) === /\(/.test(x) ? 'Tu as échangé les deux nombres du script. Vérifie lequel multiplie.' : `Cette expression commence par ${/\(/.test(x) ? 'le calcul entre parenthèses' : 'la multiplication'}. Dans le script, quel est le premier calcul ?`
}));
}
case 'Corriger un script de dessin':
return [{ a: /^Répéter/, m: 'Le nombre de passages est bon : il y en a un pour chaque côté. Vérifie le total des rotations.' }, { a: /avancer/, m: 'Changer la longueur agrandit le dessin, mais ne le referme pas. Vérifie le total des rotations.' }, { a: /./, m: 'C\'est l\'angle entre deux côtés du polygone. Le lutin tourne à partir de sa route : en tout, il doit faire un tour complet.' }];
case 'Modifier un paramètre : l\'angle': {
const [k, , a, k2] = n(/répéter (\d+) fois avancer de (\d+) pas tourner à droite de (\d+) degrés .*répétitions par (\d+)/);
return L([a, 'Avec le même angle, le lutin ne fait plus exactement un tour complet. L\'angle doit changer aussi.'], [180 - 360 / k2, ANGLE], [180 / k2, DEMI], [a * k2 / k, 'Tu as modifié l\'angle comme le nombre de côtés. Or, plus il y a de côtés, moins le lutin tourne à chaque sommet.'], [360, 'C\'est le total des rotations. Il se partage entre tous les sommets.']);
}
case 'Modifier un paramètre : la longueur': {
const [k, c, a, P] = n(/répéter (\d+) fois avancer de (\d+) pas tourner à droite de (\d+) degrés .*soit de (\d+) pas/);
return L([P, 'C\'est le périmètre entier. Le bloc trace un seul côté.'], [P - k * c, 'C\'est ce qu\'on ajoute au périmètre entier. Cherche la nouvelle longueur d\'un côté.'], [(P - k * c) / k, 'C\'est ce qu\'on ajoute à chaque côté. On demande la nouvelle longueur du côté.'], [P - c, 'Tu as soustrait une longueur de côté. Le périmètre est partagé entre tous les côtés.'], [P * k, 'Tu as multiplié. Le périmètre est déjà le total : il est partagé entre tous les côtés.'], [P / a, 'Tu as divisé par l\'angle. Le périmètre se partage entre les côtés.']);
}
case 'Défi : deux polygones à la suite': {
const [a, b, , c, d] = n(/répéter (\d+) fois avancer de (\d+) (?:pas )?tourner \S+ de (\d+) degrés répéter (\d+) fois avancer de (\d+)/);
return L([a * b, 'C\'est la longueur de la première boucle seulement. Le lutin exécute aussi la seconde.'], [c * d, 'C\'est la longueur de la seconde boucle seulement. Le lutin exécute aussi la première.'], [b + d, 'Tu as compté un seul passage dans chaque boucle.'], [a * d + c * b, 'Tu as mélangé les deux boucles. Chacune a son nombre de passages et sa longueur.'], [(a + c) * (b + d), 'Calcule d\'abord chaque boucle séparément, puis additionne les deux longueurs.'], [a * b + d, 'Tu as compté un seul passage dans la seconde boucle.'], [a * b * c * d, 'Les deux boucles se suivent : leurs longueurs s\'ajoutent.']);
}
case 'Défi : prévoir un dessin (escalier)': {
const [k, h, , l] = n(/répéter (\d+) fois avancer de (\d+) (?:pas )?tourner \S+ de (\d+) degrés avancer de (\d+)/);
return L([h + l, 'C\'est la longueur d\'une seule marche. La boucle en trace plusieurs.'], [k * h, 'Tu as compté seulement les traits verticaux. Le lutin trace aussi des traits horizontaux.'], [k * l, 'Tu as compté seulement les traits horizontaux. Le lutin trace aussi des traits verticaux.'], [k * h + l, 'Le second bloc « avancer » est aussi dans la boucle : il est exécuté à chaque passage.'], [h + k * l, 'Le premier bloc « avancer » est aussi dans la boucle : il est exécuté à chaque passage.'], [k * (h + l + 180), DEGRES], [k * (h + l + 90), DEGRES]);
}
case 'Défi : retrouver le nombre saisi': {
const u = n(/réponse \+ (\d+) × (\d+) - (\d+) .*dit (\d+)/);
if (u.length) { const [a, b, c, s] = u; return L([s + c, 'Tu as bien commencé, mais il reste deux opérations à défaire.'], [(s + c) / b, `Il reste une opération à défaire : « + ${a} ».`], [(s - c) / b - a, `Pour défaire « − ${c} », on fait l'opération inverse : on ajoute.`], [(s + c) / b + a, `Pour défaire « + ${a} », on fait l'opération inverse : on soustrait.`], [(s + a) * b - c, 'Tu as exécuté le script avec le nombre dit. Il faut faire le chemin inverse.'], [s, 'C\'est le nombre dit à la fin. On demande le nombre saisi.']); }
const [b, a, c, s] = n(/réponse × (\d+) \+ (\d+) × (\d+) .*dit (\d+)/);
return L([s / c, 'Tu as bien commencé, mais il reste deux opérations à défaire.'], [s / c - a, `Il reste une opération à défaire : la multiplication par $${b}$.`], [(s / c + a) / b, `Pour défaire « + ${a} », on fait l'opération inverse : on soustrait.`], [(s * b + a) * c, 'Tu as exécuté le script avec le nombre dit. Il faut faire le chemin inverse.'], [s, 'C\'est le nombre dit à la fin. On demande le nombre saisi.']);
}
case 'Défi Scratch : programme avec le carré': {
const [a, x] = n(/réponse × réponse \+ (\d+) .*départ est (\d+)/);
return L([2 * x + a, `« réponse × réponse », c'est $${x} \\times ${x}$, et non $${x} \\times 2$.`], [x * x, `Il reste un calcul : le bloc extérieur ajoute $${a}$.`], [x + a, 'Tu as remplacé une seule fois « réponse ». Elle apparaît deux fois dans le bloc.'], [x * (x + a), `Tu as commencé par l'addition. ${DEDANS}`], [(x + a) * (x + a), `Tu as commencé par l'addition. ${DEDANS}`]);
}
case 'Défi : régler un programme': {
const [m, a, e, s] = n(/réponse × (\d+) \+ (\d+) .*l'entrée (\d+) donne la sortie (\d+)/);
return L([s - a, `C'est ce que doit donner la multiplication. Par quel nombre faut-il multiplier $${e}$ pour l'obtenir ?`], [m, 'C\'est le nombre à remplacer. Avec lui, le programme ne donne pas la sortie voulue.'], [e * m + a, 'C\'est la sortie du programme avant le changement.'], [s / e, `Tu as oublié le « + ${a} » du programme. Enlève-le d'abord.`], [s - a - e, 'La dernière étape est une division : le nombre cherché **multiplie** l\'entrée.'], [(s + a) / e, `Pour défaire « + ${a} », on fait l'opération inverse : on soustrait.`]);
}
case 'Défi : Programme de calcul Scratch multi-étapes':
return L([11, 'Tu as calculé seulement le bloc le plus à l\'intérieur. Trois calculs l\'entourent encore.'], [55, 'Il reste deux calculs à faire, vers l\'extérieur.'], [40, 'Il reste un calcul : la division par $2$.'], [47.5, 'Tu as divisé seulement $15$ par $2$. La division entoure toute la soustraction.']);
case 'Distance totale parcourue':
return L([15, UNSEUL], [21, 'Tu as additionné les deux nombres du script. À chaque passage, le lutin avance de nouveau.'], [6, 'C\'est le nombre de passages. On demande une distance, en pas.']);
default: return [];
}
},
familles_5A1() {
return {
1: [
() => {
const s0 = rnd(0, 3), impair = rnd(1, 4) > 1 ? 1 : 0, tours = cherche(() => Array.from({ length: rnd(2, 3) }, () => [pick(['g', 'd']), pick([90, 90, 90, 180])]), (l) => l.some(([, a]) => a === 90) && l.reduce((s, [t, a]) => quart(s, t, a), 0) % 2 === impair && l.slice(1).reduce((s, [t, a]) => quart(s, t, a), 0) !== 0);
const fin = (l) => l.reduce((s, [t, a]) => quart(s, t, a), s0), F = fin(tours), M = fin(tours.map(([t, a]) => [AUTRE[t], a])), un = quart(s0, ...tours[0]), dit = (s) => `Vers ${SENS[s][0]}`;
const pas = tours.map(() => 10 * rnd(2, 6)); let s = s0;
const etapes = tours.map(([t, a]) => { s = quart(s, t, a); return `- « tourner à ${COTE[t]} de ${a} degrés » : ${a === 180 ? 'un demi-tour' : `un quart de tour vers **sa** ${COTE[t]}`}, il regarde vers ${SENS[s][0]}.`; });
return qcm({
title: 'Vers où regarde le lutin ?', skill: 'Suivre la direction du lutin',
statement: `Le lutin regarde vers **${SENS[s0][0]}** de l'écran. On exécute ce script.${scratch(tours.flatMap((x, i) => blocs([['a', pas[i]], x])))}Vers où regarde-t-il à la fin ?`,
bon: dit(F),
faux: [0, 1, 2, 3].filter((d) => d !== F).map((d) => [dit(d), d === un ? `C'est sa direction après le premier bloc « tourner ». ${d === M ? 'As-tu suivi les autres, et sans confondre **sa** gauche et **sa** droite ?' : 'Continue avec les autres blocs, un par un.'}` : d === M ? 'Tu as pris la gauche pour la droite, ou l\'inverse. La gauche et la droite sont celles **du lutin** : tourne ta feuille dans le sens de son regard.' : d === s0 ? 'C\'est la direction de départ. Chaque bloc « tourner » la change : suis-les un par un.' : 'Refais les rotations une par une : $90$ degrés font un quart de tour, $180$ degrés un demi-tour.']),
hint1: 'Les blocs « avancer » ne changent pas la direction. Suis seulement les blocs « tourner ».',
hint2: `Après le premier bloc « tourner », le lutin regarde vers ${SENS[quart(s0, ...tours[0])][0]}.`,
solution: `On suit les blocs « tourner », un par un.\n\n${etapes.join('\n')}\n\nÀ la fin, le lutin regarde vers ${SENS[F][0]}.`
});
},
() => {
const s = rnd(0, 3), t = pick(['g', 'd']), [a, b] = [rnd(2, 3), rnd(2, 3)], va = ([x, y], n, k) => [x + n * SENS[k][1], y + n * SENS[k][2]], s2 = quart(s, t, 90);
const D = va([3, 3], -(a + b === 6 ? 3 : pick([2, 3])), s), M = va(D, a, s), F = va(M, b, s2), P = [F, va(M, -b, s2), va(M, b, s), M], N = melange(LIEUX).slice(0, 4), rang = melange([0, 1, 2, 3]);
const dessin = quadrillage(6, 6, 40, (X) => fleche(X(D), X(va(D, 0.8, s)), { c: C.rouge, w: 3 }) + depart(X(D)) + P.map((p, i) => { const [x, y] = X(p), l = N[i][0].length * 8 + 12; return rect(x - l / 2, y - 11, l, 22, { fond: C.fond || 'var(--bg-card, #ffffff)', f: 1, c: C.bleu, w: 1.6 }) + T(x, y + 5, N[i][0], { t: 13, c: C.bleu, g: 700 }); }).join(''),
`Départ : (${D.join(' ; ')}), le lutin regarde vers ${SENS[s][0]}. ${rang.map((i) => `${N[i][0]} : (${P[i].join(' ; ')})`).join(', ')}.`);
return qcm({
title: 'Où s\'arrête le lutin ?', skill: 'Suivre un déplacement bloc par bloc',
statement: `Le lutin est au point rouge. Il regarde dans le sens de la flèche. Le côté d'un carreau mesure $20$ pas.${dessin}${scratch(blocs([['a', 20 * a], [t, 90], ['a', 20 * b]]))}Où s'arrête-t-il ?`,
bon: N[0][1],
faux: [[N[1][1], `Tu as tourné de l'autre côté. Tourne la feuille pour regarder comme le lutin : où est **sa** ${COTE[t]} ?`], [N[2][1], 'Tu as continué tout droit. Après « tourner », le lutin avance dans une nouvelle direction.'], [N[3][1], 'Tu t\'es arrêté au moment de tourner. Il reste un bloc « avancer » à exécuter.']],
hint1: 'Pose ton doigt sur le point rouge et exécute un bloc à la fois. Combien de carreaux font les pas du premier bloc ?',
hint2: `Avec le premier bloc, il avance de $${20 * a} \\div 20 = ${a}$ carreaux vers ${SENS[s][0]}. Il tourne ensuite vers sa ${COTE[t]}.`,
solution: `- Il avance de $${20 * a} \\div 20 = ${a}$ carreaux vers ${SENS[s][0]}.\n- Il tourne vers sa ${COTE[t]} : il regarde vers ${SENS[s2][0]}.\n- Il avance de $${20 * b} \\div 20 = ${b}$ carreaux dans cette direction.\n\nRéponse : ${N[0][1][0].toLowerCase()}${N[0][1].slice(1)}.`
});
},
() => {
const [A, B, D] = pick([['Tic', 'Tac', 'Dring'], ['Pim', 'Pam', 'Poum'], ['Plic', 'Ploc', 'Splash'], ['Clap', 'Tchac', 'Boum'], ['Ding', 'Dong', 'Toc'], ['Do', 'Mi', 'Sol'], ['Hop', 'Hip', 'Hourra']]), n = rnd(2, 3), x = (l, k = n) => Array(k).fill(l).flat(), d = (w) => `dire [${w}] pendant 1 seconde`, B4 = (w) => `    ${d(w)}`;
const TOUT = 'Tous les blocs ne sont pas dans la boucle. Un bloc placé avant ou après est exécuté une seule fois.', UN = 'La boucle a été oubliée : les blocs qu\'elle contient sont exécutés plusieurs fois.', PAQUET = 'La boucle ne répète pas chaque bloc séparément. À chaque passage, elle exécute **tous** ses blocs, puis elle recommence.';
const [script, bon, faux, dit] = pick([
() => [[`répéter ${n} fois`, B4(A), B4(B), d(D)], [...x([A, B]), D], [[x([A, B, D]), TOUT], [[...x([A]), ...x([B]), D], PAQUET], [[A, B, D], UN]], `Un passage dans la boucle donne « ${A}, ${B} ». Après les $${n}$ passages, le lutin dit une fois « ${D} ».`],
() => [[d(A), `répéter ${n + 1} fois`, B4(B), d(D)], [A, ...x([B], n + 1), D], [[[...x([A, B], n + 1), D], TOUT], [[A, ...x([B, D], n + 1)], TOUT], [[A, B, D], UN]], `Le lutin dit une fois « ${A} ». La boucle donne $${n + 1}$ fois « ${B} ». Puis il dit une fois « ${D} ».`],
() => [[d(A), `répéter ${n} fois`, B4(B), B4(D)], [A, ...x([B, D])], [[x([A, B, D]), TOUT], [[A, ...x([B]), ...x([D])], PAQUET], [[A, B, D], UN]], `Le lutin dit une fois « ${A} ». Puis chaque passage dans la boucle donne « ${B}, ${D} ».`]
])();
return qcm({
title: 'Ce que dit le lutin, dans l\'ordre', skill: 'Exécuter une boucle bloc par bloc',
statement: `On exécute ce script.${scratch('quand drapeau cliqué', script)}Que dit le lutin, dans l'ordre ?`,
bon: bon.join(', '), faux: faux.map(([l, m]) => [l.join(', '), m]),
hint1: 'Repère les blocs entourés par la boucle. Les autres sont exécutés une seule fois.',
hint2: 'Écris ce que dit le lutin pendant un seul passage. Recopie-le autant de fois qu\'il y a de passages.',
solution: `${dit}\n\nLe lutin dit : ${bon.join(', ')}.`
});
}
],
2: [
() => {
const c = (s) => `\`${s}\``, [texte, bon, faux, dit] = pick([
() => { const a = rnd(8, 15), b = rnd(2, 4); return [`L'entrée d'un parc coûte $${a}$ €. Chaque tour de manège coûte ensuite $${b}$ €. On saisit le **nombre de tours**. Le lutin doit dire le prix total à payer, en euros.`, `(réponse × ${b}) + ${a}`, [[`(réponse × ${a}) + ${b}`, 'Tu as échangé les deux prix. Lequel est payé à chaque tour, lequel est payé une seule fois ?'], [`(réponse + ${a}) × ${b}`, 'Ce bloc ajoute des euros à un nombre de tours, puis multiplie le tout. L\'entrée du parc n\'est pas à multiplier.'], [`réponse × (${a} + ${b})`, 'Ce bloc fait payer l\'entrée du parc à chaque tour de manège.']], `Les tours coûtent $${b}$ € chacun : on multiplie le nombre de tours par $${b}$. On ajoute ensuite les $${a}$ € d'entrée, une seule fois.`]; },
() => { const a = rnd(5, 8), b = rnd(3, 4); return [`À la patinoire, chaque personne paie $${a}$ € d'entrée et $${b}$ € de location de patins. On saisit le **nombre de personnes**. Le lutin doit dire le prix total à payer, en euros.`, `réponse × (${a} + ${b})`, [[`(réponse × ${a}) + ${b}`, 'Ce bloc fait payer la location des patins à une seule personne.'], [`réponse + (${a} + ${b})`, 'Ce bloc ajoute des euros à un nombre de personnes. Chaque personne paie ces deux prix.'], [`(réponse + ${a}) × ${b}`, 'Ce bloc ajoute des euros à un nombre de personnes. Cherche d\'abord ce que paie une personne.']], `Une personne paie $${a} + ${b}$ euros. On multiplie cette somme par le nombre de personnes.`]; },
() => { const a = rnd(3, 9); return [`Un rectangle a une largeur de $${a}$ cm. On saisit sa **longueur**, en cm. Le lutin doit dire son périmètre, en cm.`, `(réponse + ${a}) × 2`, [[`(réponse × 2) + ${a}`, 'Ce bloc compte deux longueurs, mais une seule largeur.'], [`réponse + (${a} × 2)`, 'Ce bloc compte deux largeurs, mais une seule longueur.'], [`réponse × ${a}`, 'Ce bloc calcule l\'aire du rectangle. Le périmètre est la longueur de son tour.']], `Le tour du rectangle contient deux longueurs et deux largeurs. On ajoute la longueur et la largeur, puis on multiplie par $2$.`]; },
() => { const a = rnd(7, 12), b = rnd(3, 5); return [`Une place de cinéma coûte $${a}$ €. Un bon enlève $${b}$ € au total de la commande. On saisit le **nombre de places**. Le lutin doit dire le prix à payer, en euros.`, `(réponse × ${a}) - ${b}`, [[`(réponse - ${b}) × ${a}`, 'Ce bloc enlève des places, pas des euros. Le bon s\'applique au total.'], [`réponse × (${a} - ${b})`, 'Ce bloc applique le bon à chaque place. Il ne sert qu\'une fois, sur le total.'], [`(réponse × ${a}) + ${b}`, 'Ce bloc augmente le prix. Un bon de réduction le diminue.']], `On multiplie le nombre de places par $${a}$, puis on enlève une seule fois les $${b}$ € du bon.`]; },
() => { const a = rnd(3, 6), b = rnd(1, 2); return [`$${a}$ amis partagent également l'addition d'un repas. **Chacun** ajoute ensuite $${b}$ € de pourboire. On saisit le **montant de l'addition**, en euros. Le lutin doit dire ce que dépense chaque personne, en euros.`, `(réponse ÷ ${a}) + ${b}`, [[`(réponse + ${b}) ÷ ${a}`, 'Ce bloc partage aussi le pourboire. Or, chacun ajoute le sien après le partage.'], [`réponse ÷ (${a} + ${b})`, 'Ce bloc ajoute des euros à un nombre de personnes.'], [`(réponse × ${a}) + ${b}`, 'Ce bloc multiplie l\'addition. Quand on partage, chacun paie moins que le total.']], `On partage d'abord l'addition en $${a}$. Chacun ajoute ensuite $${b}$ €.`]; }
])();
return qcm({
title: 'Écrire un calcul avec des blocs', skill: 'Traduire une formule par des blocs emboîtés',
statement: `${texte}\n\n**Quel calcul faut-il placer dans le bloc « dire » ?**`, bon: c(bon), faux: faux.map(([x, m]) => [c(x), m]),
hint1: 'Cherche d\'abord le calcul à faire en premier : il va dans le bloc le plus à l\'intérieur, entre parenthèses.',
hint2: 'Fais le calcul toi-même avec un petit nombre à la place de « réponse ». Quel bloc donne le même résultat ?',
solution: `${dit}\n\nIl faut écrire :\n\n${c(bon)}`
});
},
() => {
const t = pick(['g', 'd']), c = 10 * rnd(4, 7), [n, a] = pick([[3, 60], [3, 90], [4, 60], [5, 60], [4, 72], [3, 72], [3, 120], [4, 90], [5, 72], [6, 60]]), P = (k, x, s = t) => trace(boucle(k, ['a', c], [s, x]));
const m = 360 / n, tot = n * a, ferme = tot === 360, cle = (p) => lu(p);
const pool = [
[P(n, a, AUTRE[t]), `Le lutin part vers la droite et tourne à ${COTE[t]}. Sur ce dessin, il tourne de l'autre côté.`],
...(ferme ? [[P(n - 1, a), 'Compte les traits de ce dessin : il y en a autant que de passages dans la boucle.'], [P(n, n === 3 ? 60 : n === 4 ? 60 : n === 5 ? 60 : 45), 'Calcule le total des rotations : le lutin fait-il un tour complet ? Compare avec ce dessin.'], [P(n === 6 ? 5 : n + 1, 360 / (n === 6 ? 5 : n + 1)), 'Compte les traits de ce dessin : il y en a autant que de passages dans la boucle.']]
: [[P(n, m), 'Ce dessin est fermé : le lutin y a fait un tour complet. Calcule le total des rotations de ce script.'], [P(360 / a, a), 'Compte les traits de ce dessin : il y en a autant que de passages dans la boucle.'], [P(n, a === 90 ? 60 : 90), 'Ici, le lutin ne tourne pas du bon angle à chaque sommet. $90$ degrés donnent un angle droit.']])
];
const bon = P(n, a), F = [pool[0], ...melange(pool.slice(1)).filter((x, i, l) => cle(x[0]) !== cle(bon) && l.findIndex((y) => cle(y[0]) === cle(x[0])) === i).slice(0, 2)], ordre = melange([[bon], ...F]), nom = (x) => `Tracé ${ordre.indexOf(x) + 1}`;
return qcm({
title: 'Quel dessin obtient-on ?', skill: 'Prévoir le tracé d\'une boucle',
statement: `Le lutin part du point rouge, vers la droite. Le stylo écrit.${scratch(blocs(boucle(n, ['a', c], [t, a])))}Quel dessin obtient-on ?${vignettes(ordre.map((x) => x[0]))}`,
bon: nom(ordre.find((x) => x[0] === bon)), faux: F.map((x) => [nom(x), x[1]]),
hint1: 'Combien de traits le lutin trace-t-il ? De quel côté tourne-t-il ?',
hint2: `Il y a $${n}$ passages. En tout, le lutin tourne de $${n} \\times ${a} = ${tot}$ degrés. Un tour complet fait $360$ degrés.`,
solution: `La boucle trace $${n}$ traits. Le lutin tourne à chaque fois vers sa ${COTE[t]}.\n\nEn tout, il tourne de $${n} \\times ${a} = ${tot}$ degrés : ${ferme ? 'c\'est un tour complet, le dessin est fermé' : 'c\'est moins qu\'un tour complet, le dessin reste ouvert'}.\n\nC'est le ${nom(ordre.find((x) => x[0] === bon)).toLowerCase()}.`
});
},
() => {
const [n, a, b] = cherche(() => [rnd(4, 9), 5 * rnd(2, 8), 5 * rnd(1, 6)], ([k, x, y]) => x !== y && k * (x + y) <= 440 && x + y !== k * y && x + y !== k * x && 2 * x !== k * y && x !== k * y && k * y !== k * x + y), encre = pick([true, false]), R = encre ? n * a : n * (a + b), u = 250 / (n * (a + b));
const dessin = fig(`Ligne en pointillés de ${n} traits de ${a} pas, chacun suivi d'un espace de ${b} pas. Le premier trait et le premier espace sont mesurés.`, Array.from({ length: n }, (_, k) => seg(k * (a + b) * u, 0, (k * (a + b) + a) * u, 0, { c: C.bleu, w: 5 })).join('') + depart([0, 0]) + T(a * u / 2, -14, a, { t: 13, c: C.bleu }) + T((a + b / 2) * u, 24, b, { t: 13 }));
return exo({
title: 'Une ligne en pointillés', skill: 'Distinguer la longueur tracée et la distance parcourue',
statement: `Le lutin exécute ce script.${scratch(`répéter ${n} fois`, '    stylo en position d\'écriture', `    avancer de ${a} pas`, '    relever le stylo', `    avancer de ${b} pas`)}${encre ? 'Quelle est la longueur totale **tracée** par le stylo, en pas ?' : 'Quelle distance totale le lutin a-t-il **parcourue**, en pas ?'}`,
answer: rep(R),
hint1: 'Étudie un seul passage. Quand le stylo est relevé, le lutin avance-t-il ? Trace-t-il ?',
hint2: encre ? `Pendant un passage, le lutin trace un trait de $${a}$ pas. Il y a $${n}$ passages.` : `Pendant un passage, le lutin avance de $${a} + ${b}$ pas. Il y a $${n}$ passages.`,
solution: `Le script dessine des pointillés.${dessin}${encre ? `Pendant un passage, le stylo trace $${a}$ pas. Le second déplacement se fait stylo relevé : il ne trace rien.\n\n$${n} \\times ${a} = ${R}$ : le stylo a tracé $${R}$ pas.` : `Pendant un passage, le lutin avance de $${a} + ${b} = ${a + b}$ pas, que le stylo écrive ou non.\n\n$${n} \\times ${a + b} = ${R}$ : le lutin a parcouru $${R}$ pas.`}`,
fautes: [
encre ? { a: rep(n * (a + b)), m: 'C\'est la distance parcourue par le lutin. Quand le stylo est relevé, il avance sans tracer.' } : { a: rep(n * a), m: 'C\'est la longueur tracée. Le lutin avance aussi quand le stylo est relevé.' },
{ a: rep(n * b), m: 'C\'est la distance parcourue stylo relevé. Relis ce qui est demandé.' },
{ a: rep(a + b), m: 'C\'est la distance parcourue pendant un seul passage. La boucle en fait plusieurs.' },
{ a: rep(a), m: 'C\'est la longueur d\'un seul trait. La boucle fait plusieurs passages.' },
{ a: rep(n * a + b), m: 'Le dernier bloc « avancer » est aussi dans la boucle : il est exécuté à chaque passage. Et que fait alors le stylo ?' }
]
});
}
],
3: [
() => {
const b = 5 * cherche(() => rnd(6, 31), (x) => Math.abs(x - 18) > 1 && x !== 9 && x !== 27), r = 180 - b, t = pick(['g', 'd']), direct = pick([true, false]), [l1, l2] = [10 * rnd(7, 10), 10 * rnd(6, 9)], s = t === 'g' ? 1 : -1;
const A = [0, 0], B = [l1 * 1.4, 0], w = r * Math.PI / 180, D = [B[0] + l2 * 1.4 * Math.cos(w), -s * l2 * 1.4 * Math.sin(w)], X = [B[0] + 70, 0];
const dessin = (nom, plus = '') => plus + ligne([A, B, D], { c: C.bleu, w: 3 }) + angle(B, A, D, nom, { r: 26 }) + depart(A);
const question = fig(`Ligne brisée de deux traits. Le lutin part du point rouge vers la droite, puis tourne à ${COTE[t]}. L'angle entre les deux traits ${direct ? `mesure ${b} degrés` : 'est marqué d\'un point d\'interrogation'}.`, dessin(direct ? `${b}°` : '?'));
const corrige = fig(`La même ligne brisée. La route du lutin est prolongée en pointillés. L'angle entre les deux traits mesure ${b} degrés, la rotation mesure ${r} degrés.`, dessin(`${b}°`, ligne([B, X], { c: C.gris, d: '5 5', w: 1.8 }) + angle(B, X, D, `${r}°`, { c: C.orange, r: 36 })));
const rep1 = direct ? r : b, donne = direct ? b : r;
return exo({
title: 'Angle de la figure ou angle de rotation', skill: 'Distinguer l\'angle d\'une figure et la rotation du lutin',
statement: `Le lutin part du point rouge, vers la droite. Il trace cette ligne brisée avec le script.${question}${scratch(blocs([['a', l1], [t, direct ? '(?)' : r], ['a', l2]]))}${direct ? 'Quel nombre faut-il écrire à la place du point d\'interrogation ?' : 'Combien mesure l\'angle marqué sur la figure, en degrés ?'}`,
answer: rep(rep1),
hint1: 'Imagine le lutin au sommet, avant de tourner : il regarde encore vers la droite. Prolonge sa route en pointillés.',
hint2: 'La rotation se mesure à partir de cette route prolongée. Avec l\'angle marqué, elle forme un angle plat, de $180$ degrés.',
solution: `On prolonge la route du lutin.${corrige}L'angle entre les deux traits et la rotation forment un angle plat : leur somme vaut $180$ degrés.\n\n$180 - ${donne} = ${rep1}$ : ${direct ? `il faut écrire $${r}$` : `l'angle marqué mesure $${b}$ degrés`}.`,
fautes: [
{ a: rep(donne), m: direct ? 'Tu as recopié l\'angle entre les deux traits. Le lutin tourne à partir de sa route, qui continue tout droit.' : 'Tu as recopié la rotation. L\'angle marqué est entre les deux traits, et non entre la route prolongée et le second trait.' },
{ a: rep(360 - donne), m: 'Tu as calculé avec un tour complet. Ces deux angles forment seulement un angle plat.' },
{ a: rep(Math.abs(90 - donne)), m: 'Tu as calculé avec un angle droit. Ces deux angles forment un angle plat.' }
]
});
},
() => {
const v = rnd(0, 3), [k, a, h, b] = cherche(() => [rnd(3, 6), 10 * rnd(1, 5), 10 * rnd(1, 5), 10 * rnd(1, 5)], ([n, x, y, z]) => x !== z && x !== y && y !== z && n * (x + z) <= 440 && 2 * y !== x + z && x + z !== n * x && x + z !== n * z && n * (x + z) !== x + z + 2 * y), l = a + b, tr = l + 2 * h, W = k * l, Z = k * tr;
const Pm = trace([['a', a], ['g', 90], ['a', h], ['d', 90], ['a', b], ['d', 90], ['a', h]]), u = Math.min(1.8, 200 / l), Q = Pm.map(([x, y]) => [x * u, -y * u]);
const un = (i, j, s, o) => T((Q[i][0] + Q[j][0]) / 2 + (o.x || 0), (Q[i][1] + Q[j][1]) / 2 + (o.y || 0), s, { t: 13, a: o.a || 'middle' });
const dessin = fig(`Un motif de la frise : ${a} pas vers la droite, ${h} pas vers le haut, ${b} pas vers la droite, ${h} pas vers le bas.`, ligne(Q, { c: C.bleu, w: 3 }) + depart(Q[0]) + un(0, 1, a, { y: 20 }) + un(1, 2, h, { x: -8, y: 5, a: 'end' }) + un(2, 3, b, { y: -8 }) + un(3, 4, h, { x: 8, y: 5, a: 'start' }));
const script = (n) => scratch(blocs(boucle(n, ['a', a], ['g', 90], ['a', h], ['d', 90], ['a', b], ['d', 90], ['a', h], ['g', 90])));
const LARG = `$${a} + ${b} = ${l}$ pas`, LONG = `$${a} + ${h} + ${b} + ${h} = ${tr}$ pas`;
const [question, R, h2, sol, fautes] = [
() => ['De combien de pas la frise est-elle **large**, du départ à l\'arrivée ?', W, 'Seuls deux blocs « avancer » de la boucle font aller le lutin vers la droite. Lesquels ?', `Un motif est large de ${LARG}. Il y a $${k}$ motifs : $${k} \\times ${l} = ${W}$.\n\nLa frise est large de $${W}$ pas.`,
[[Z, 'C\'est la longueur du trait tracé. Pour la largeur, on compte seulement les déplacements vers la droite.'], [l, 'C\'est la largeur d\'un seul motif. La boucle en trace plusieurs.'], [k * a, 'Pendant un passage, le lutin va deux fois vers la droite. Tu n\'en as compté qu\'une.'], [k * b, 'Pendant un passage, le lutin va deux fois vers la droite. Tu n\'en as compté qu\'une.'], [k * (l + h), 'Monter n\'élargit pas la frise. Compte seulement les déplacements vers la droite.']]],
() => ['Quelle est la longueur totale du trait **tracé**, en pas ?', Z, 'Pendant un passage, quatre blocs « avancer » tracent un trait. Additionne leurs longueurs.', `Pendant un passage, le lutin trace ${LONG}. Il y a $${k}$ passages : $${k} \\times ${tr} = ${Z}$.\n\nLe trait mesure $${Z}$ pas.`,
[[W, 'C\'est la largeur de la frise. Le lutin trace aussi des traits vers le haut et vers le bas.'], [tr, 'C\'est la longueur tracée pendant un seul passage.'], [k * (l + h), 'Tu as compté le trait qui monte, mais pas celui qui descend.'], [k * (tr + 360), 'Tu as ajouté les degrés aux pas. Tourner ne trace rien.']]],
() => [`On veut une frise de $${W}$ pas de large, du départ à l'arrivée. Quel nombre faut-il écrire à la place du point d'interrogation ?`, k, `Un motif est large de $${a} + ${b}$ pas.`, `Un motif est large de ${LARG}. $${W} \\div ${l} = ${k}$ : il faut $${k}$ motifs.\n\nOn écrit donc $${k}$.`,
[[W / tr, 'Tu as utilisé la longueur tracée. La largeur compte seulement les déplacements vers la droite.'], [W / a, 'Pendant un passage, le lutin va deux fois vers la droite. Tu n\'en as compté qu\'une.'], [W / b, 'Pendant un passage, le lutin va deux fois vers la droite. Tu n\'en as compté qu\'une.'], [l, 'C\'est la largeur d\'un motif, en pas. On cherche un nombre de motifs.'], [W / (l + h), 'Monter n\'élargit pas la frise. Compte seulement les déplacements vers la droite.']]],
() => [`Le trait tracé mesure $${Z}$ pas en tout. Quel nombre faut-il écrire à la place du point d'interrogation ?`, k, `Pendant un passage, le lutin trace $${a} + ${h} + ${b} + ${h}$ pas.`, `Pendant un passage, le lutin trace ${LONG}. $${Z} \\div ${tr} = ${k}$ : la boucle fait $${k}$ passages.\n\nOn écrit donc $${k}$.`,
[[Z / l, 'Tu as utilisé la largeur d\'un motif. Le lutin trace aussi des traits vers le haut et vers le bas.'], [tr, 'C\'est la longueur tracée pendant un passage, en pas. On cherche un nombre de passages.'], [Z / (l + h), 'Tu as compté le trait qui monte, mais pas celui qui descend.']]]
][v]();
return exo({
title: 'Une frise en créneaux', skill: 'Étudier le motif d\'une frise',
statement: `Le lutin part vers la droite. Le stylo écrit.${script(v < 2 ? k : '(?)')}${question}`, answer: rep(R),
hint1: 'Dessine ce que trace le lutin pendant **un seul** passage dans la boucle.', hint2: h2,
solution: `On dessine un motif.${dessin}${sol}`,
fautes: fautes.filter(([x]) => Number.isInteger(x) && x !== R).map(([x, m]) => ({ a: rep(x), m }))
});
},
() => {
const [n, a] = pick([[3, 120], [4, 90], [5, 72], [6, 60], [8, 45], [3, 90], [4, 60], [5, 60], [4, 72], [3, 60], [6, 45], [5, 45], [6, 40], [8, 36]]), c = 10 * cherche(() => rnd(2, 5), (x) => 10 * x !== a), t = pick(['g', 'd']), ferme = n * a === 360, d = () => pick([true, false]), f = 180 - a;
const props = cherche(() => {
const v1 = d(), v2 = d(), v3 = d(), v4 = d(), manque = !ferme && d(), m = 360 / a, m2 = pick([m + 1, m - 1].filter((x) => x !== n));
const TOTAL = { t: `En tout, le lutin tourne de $${v4 ? n * a : pick([ferme ? 180 : 360, a])}$ degrés.`, v: v4, p: `il tourne $${n}$ fois de $${a}$ degrés : $${n} \\times ${a} = ${n * a}$.` };
const l = [
{ t: `Le lutin trace $${v1 ? n : n + pick([-1, 1])}$ traits.`, v: v1, p: `chaque passage trace un trait, et il y a $${n}$ passages.` },
{ t: `Le tracé mesure $${v2 ? n * c : pick([n * (c + a), n * a, c])}$ pas de long.`, v: v2, p: `$${n} \\times ${c} = ${n * c}$ pas. Tourner ne trace rien.` },
{ t: `Deux traits qui se suivent forment un angle de $${v3 || a === 90 ? f : a}$ degrés.`, v: v3 || a === 90, p: `la rotation, $${a}$ degrés, se mesure à partir de la route du lutin. L'angle entre les traits est $180 - ${a} = ${f}$ degrés.` },
pick(manque ? [TOTAL] : [
{ t: 'Le tracé se referme.', v: ferme, p: `le lutin tourne en tout de $${n} \\times ${a} = ${n * a}$ degrés${ferme ? ', un tour complet.' : '. Il manque une partie du tour complet.'}` },
TOTAL
])
];
return !manque ? l : [...l.slice(1), { t: `Pour refermer le tracé, il faudrait $${v1 ? m : m2}$ passages.`, v: v1, p: `$360 \\div ${a} = ${m}$ : il faut $${m}$ passages pour faire un tour complet.` }];
}, (l) => l.some((x) => x.v) && l.some((x) => !x.v));
return multi({
titre: 'Que peut-on dire de ce tracé ?', competence: 'Prévoir l\'effet d\'une boucle de dessin',
sujet: `Le stylo écrit. On exécute ce script.${scratch(blocs(boucle(n, ['a', c], [t, a])))}`, propositions: props.map((x) => ({ ...x, p: x.p[0] === '$' ? x.p : x.p[0].toUpperCase() + x.p.slice(1) })),
indice: 'Fais un dessin à main levée. Compte les traits et les rotations.', indice2: `Un tour complet fait $360$ degrés. Ici, le lutin tourne $${n}$ fois de $${a}$ degrés.`
});
}
],
4: [
() => {
const [n, k] = pick([[9, 2], [9, 4], [10, 3], [12, 5], [15, 2], [15, 4], [18, 5], [20, 3], [20, 7], [18, 7], [5, 2]]), a = 360 * k / n, c = pick([50, 60]), passages = pick([true, false]), P = trace(boucle(n, ['a', c], ['d', a])), [x0, x1, y0, y1] = bornes(P), u = 170 / Math.max(x1 - x0, y1 - y0), Q = P.map(([x, y]) => [(x - x0) * u, (y1 - y) * u]);
const etoile = fig(`Étoile formée de ${n} traits égaux qui se croisent.`, ligne(Q, { c: C.bleu, w: 2.2 }) + depart(Q[0]));
if (passages) {
const l = Array.from({ length: k }, (_, i) => 360 * (i + 1)), essais = l.slice(0, 3).map((x, i) => `${i + 1} tour${i ? 's' : ''}, $${nb(x)}$ degrés : ${x % a ? 'non' : '**oui**'}`);
return exo({
title: 'Défi : l\'étoile qui se referme', skill: 'Compter les tours complets du lutin',
statement: `Le stylo écrit.${scratch(blocs(boucle('(?)', ['a', c], ['d', a])))}Le tracé se referme quand le lutin a fait un nombre **entier** de tours complets. Combien de passages faut-il pour que cela arrive la première fois ?`,
answer: rep(n),
hint1: 'Avec un seul tour complet, tombe-t-on juste ? Sinon, essaie avec deux tours, puis trois…',
hint2: `$1$ tour fait $360$ degrés, $2$ tours font $720$ degrés. On cherche le premier de ces nombres qui est un multiple de $${a}$.`,
solution: `On cherche combien de tours complets sont un multiple de $${a}$ degrés.\n\n${essais.map((e) => `- ${e}`).join('\n')}${k > 3 ? `\n- et ainsi de suite, jusqu'à ${k} tours, $${nb(360 * k)}$ degrés : **oui**` : ''}\n\n$${nb(360 * k)} \\div ${a} = ${n}$ : il faut $${n}$ passages.${etoile}Le lutin a tracé une étoile, en faisant $${k}$ tours complets.`,
fautes: [
{ a: [Math.floor(360 / a), Math.ceil(360 / a)].filter((x) => x !== k).map(String), m: `Multiplie ce nombre de passages par $${a}$ : obtiens-tu un nombre entier de tours complets ?` },
{ a: rep(2 * n), m: 'Avec ce nombre de passages, le tracé est refermé. Mais il l\'était déjà avant : on cherche la première fois.' },
{ a: rep(k), m: 'C\'est le nombre de tours complets. On demande le nombre de passages dans la boucle.' },
{ a: rep(a), m: 'C\'est l\'angle d\'une rotation. On cherche le nombre de passages.' }
].filter((x) => ![].concat(x.a).includes(String(n)))
});
}
return exo({
title: 'Défi : l\'étoile qui se referme', skill: 'Compter les tours complets du lutin',
statement: `Le lutin a tracé cette étoile avec $${n}$ traits égaux.${etoile}${scratch(blocs(boucle(n, ['a', c], ['d', '(?)'])))}Pendant ce tracé, il a fait $${k}$ **tours complets** sur lui-même. Quel nombre faut-il écrire à la place du point d'interrogation ?`,
answer: rep(a),
hint1: 'De combien de degrés le lutin a-t-il tourné en tout ? En combien de rotations égales ?',
hint2: `$${k}$ tours complets font $${k} \\times 360$ degrés. Le lutin tourne $${n}$ fois.`,
solution: `$${k}$ tours complets font $${k} \\times 360 = ${nb(360 * k)}$ degrés.\n\nLe lutin tourne $${n}$ fois du même angle : $${nb(360 * k)} \\div ${n} = ${a}$.\n\nIl faut écrire $${a}$.`,
fautes: [
{ a: rep(360 / n), m: 'Tu as compté un seul tour complet. Avec cet angle, le lutin tracerait un polygone régulier, et non une étoile.' },
{ a: rep(360 * k), m: 'C\'est le total de toutes les rotations. Le lutin le partage également entre tous les passages.' },
{ a: rep(180 - a), m: 'C\'est l\'angle entre deux traits, à une pointe de l\'étoile. Le lutin tourne à partir de sa route.' },
{ a: rep(360 / k), m: 'Tu as partagé un tour. Le lutin en fait plusieurs, et il les partage entre tous les passages.' }
].filter((x, i, l) => x.a !== rep(a) && l.findIndex((y) => y.a === x.a) === i)
});
},
() => {
const derniere = pick([true, false]), haut = pick([true, false]), [n, p, h, m] = cherche(() => [rnd(2, 4), 10 * rnd(2, 6), 20 * rnd(1, 2), 20 * rnd(1, 4)], ([k, x, y, z]) => { const X = k * x + z; return X % 20 === 0 && X <= 240 && k * y <= 120 && x !== z && x !== y && z !== y && x * 20 !== z && X !== k * z; });
const X = n * p + m, Y = n * h, x0 = rnd(0, 12 - X / 20), D = [x0, haut ? 0 : 6], F = [x0 + X / 20, haut ? Y / 20 : 6 - Y / 20], [t1, t2] = haut ? ['g', 'd'] : ['d', 'g'], sens = haut ? 'montée' : 'descente';
const grille = quadrillage(12, 6, 25, (M) => { const [x, y] = M(F); return fleche(M(D), M([D[0] + 1.2, D[1]]), { c: C.rouge, w: 3 }) + depart(M(D)) + cercle(x, y, 9, { fond: C.orange, f: 0.25, c: C.orange, w: 2 }) + cercle(x, y, 3.5, { fond: C.orange, f: 1, c: C.orange, w: 1 }); }, `Le lutin part de (${D.join(' ; ')}) et regarde vers la droite. La cible est en (${F.join(' ; ')}).`);
const R = derniere ? m : p;
return exo({
title: 'Défi : atteindre la cible', skill: 'Trouver le paramètre d\'un déplacement',
statement: `Le lutin est au point rouge et regarde vers la droite. Il doit s'arrêter au centre de la cible orange. Le côté d'un carreau mesure $20$ pas.${grille}${scratch(blocs([[n, [['a', derniere ? p : '(?)'], [t1, 90], ['a', h], [t2, 90]]], ['a', derniere ? '(?)' : m]]))}Quel nombre faut-il écrire à la place du point d'interrogation ?`,
answer: rep(R),
hint1: `Occupe-toi seulement des déplacements vers la droite. La ${sens} est déjà réglée par le bloc « avancer de ${h} pas ».`,
hint2: `De la position de départ à la cible, il y a $${X / 20}$ carreaux vers la droite, donc $${X / 20} \\times 20 = ${X}$ pas. Combien de fois chaque bloc « avancer » vers la droite est-il exécuté ?`,
solution: `Vers la droite, il faut avancer de $${X / 20} \\times 20 = ${X}$ pas en tout.\n\n${derniere ? `La boucle fait déjà avancer de $${n} \\times ${p} = ${n * p}$ pas vers la droite. Il reste $${X} - ${n * p} = ${m}$ pas pour le dernier bloc.` : `Le dernier bloc, hors de la boucle, avance de $${m}$ pas. La boucle doit donc faire $${X} - ${m} = ${n * p}$ pas, en $${n}$ passages : $${n * p} \\div ${n} = ${p}$.`}\n\nIl faut écrire $${R}$. On contrôle la ${sens} : $${n} \\times ${h} = ${Y}$ pas, soit $${Y / 20}$ carreaux.`,
fautes: [
{ a: rep(X), m: 'C\'est toute la distance vers la droite. Plusieurs blocs « avancer » se la partagent.' },
derniere ? { a: rep(X - p), m: 'Tu as compté un seul passage dans la boucle.' } : { a: rep(X - m), m: 'C\'est ce que doit faire toute la boucle. Combien fait-elle de passages ?' },
!derniere && { a: rep(X / n), m: `Tu as oublié le dernier bloc : après la boucle, le lutin avance encore de $${m}$ pas.` },
{ a: rep(R / 20), m: 'C\'est un nombre de carreaux. Le bloc « avancer » attend un nombre de pas.' },
{ a: rep(X / 20), m: 'C\'est le nombre de carreaux jusqu\'à la cible, vers la droite. Le bloc « avancer » attend un nombre de pas.' }
].filter((x) => x && x.a !== rep(R) && !/[,/]/.test(x.a))
});
},
() => {
const [a, b, c, d, x] = cherche(() => { const u = rnd(4, 9), v = rnd(2, u - 2), w = rnd(1, 9), y = rnd(3, 9); return [u, w, v, w + y * (u - v), y]; }, ([u, w, v, z, y]) => z <= 40 && z - w !== y && w !== v && z !== u && u * y + w !== z - w);
const [debut, entree, unite, [N1, N2], quoi] = pick([
['Deux magasins louent des vélos.', 'le nombre d\'heures', 'heures', ['Vélo Vert', 'Bon Vent'], 'le prix'],
['Deux clubs proposent des séances d\'escalade.', 'le nombre de séances', 'séances', ['Alti', 'Grimpe'], 'le prix'],
['Deux imprimeurs vendent des affiches.', 'le nombre d\'affiches', 'affiches', ['Papyrus', 'Encre Bleue'], 'le prix']
]), inv = pick([true, false]), S1 = [`« ${N1} »`, a, b], S2 = [`« ${N2} »`, c, d], [U, V] = inv ? [[S1[0], c, d], [S2[0], a, b]] : [S1, S2];
const bloc = ([, m, p]) => scratch(`dire ((réponse * ${m}) + ${p})`), f = ([, m, p], y) => m * y + p, lignes = [1, 2, x].filter((y, i, l) => l.indexOf(y) === i);
return exo({
title: 'Défi : deux programmes, même résultat', skill: 'Comparer les sorties de deux programmes',
statement: `${debut} Chaque programme demande ${entree}, puis dit ${quoi} à payer, en euros.\n\nProgramme de ${U[0]} :${bloc(U)}Programme de ${V[0]} :${bloc(V)}Pour quelle entrée les deux programmes disent-ils le même prix ?`,
answer: rep(x),
hint1: 'Fais un tableau : l\'entrée, puis la sortie de chaque programme. Commence par 0, 1, 2… et regarde l\'écart entre les deux sorties.',
hint2: `Pour l'entrée $0$, l'écart est de $${d - b}$ €. Pour l'entrée $1$, il est de $${d - b - (a - c)}$ €. De combien diminue-t-il à chaque fois ?`,
solution: `On compare les deux sorties.${tableau([['Entrée', U[0], V[0], 'Écart'], ...[0, ...lignes].map((y) => [`$${y}$`, `$${f(U, y)}$`, `$${f(V, y)}$`, `$${Math.abs(f(U, y) - f(V, y))}$`])])}Au départ, l'écart est de $${d - b}$ €. Il diminue de $${a} - ${c} = ${a - c}$ € quand l'entrée augmente de $1$.\n\n$${d - b} \\div ${a - c} = ${x}$ : les prix sont égaux pour $${x}$ ${unite}. On contrôle : $${x} \\times ${a} + ${b} = ${a * x + b}$ et $${x} \\times ${c} + ${d} = ${a * x + b}$.`,
fautes: [
{ a: rep(a * x + b), m: 'C\'est le prix commun, donc la sortie. On demande l\'entrée.' },
{ a: rep(d - b), m: 'C\'est l\'écart de départ entre les deux prix. Il diminue à chaque fois que l\'entrée augmente de $1$ : de combien ?' },
{ a: rep(a - c), m: 'C\'est ce que l\'écart perd quand l\'entrée augmente de $1$. Combien de fois faut-il le faire pour annuler l\'écart de départ ?' },
{ a: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].filter((y) => ![x, d - b, a - c, a * x + b].includes(+y)), m: 'Teste ce nombre : remplace « réponse » par lui dans les deux programmes. Trouves-tu le même prix ?' }
].filter((y) => y.a !== rep(x))
});
},
() => {
const [m, p, e1, e2, e3] = cherche(() => { const e = rnd(2, 4), g = rnd(2, 3); return [rnd(3, 9), rnd(1, 12), e, e + g, e + g + rnd(1, 6)]; }, ([u, v, x, y, z]) => z - y !== y - x && z !== x + y && u !== v && z % x !== 0 && v !== z - y), s = (x) => m * x + p, R = s(e3), g = e2 - e1;
return exo({
title: 'Défi : les deux nombres effacés', skill: 'Retrouver les paramètres d\'un programme',
statement: `Deux nombres du programme sont effacés.${scratch('demander [Un nombre ?] et attendre', 'dire ((réponse * ?) + ?)')}On l'a essayé deux fois :${tableau([['Entrée', 'Sortie'], [`$${e1}$`, `$${s(e1)}$`], [`$${e2}$`, `$${s(e2)}$`]])}Quelle sera la sortie pour l'entrée $${e3}$ ?`,
answer: rep(R),
hint1: 'Compare les deux essais. De combien l\'entrée augmente-t-elle ? Et la sortie ?',
hint2: `Quand l'entrée augmente de $${g}$, la sortie augmente de $${s(e2)} - ${s(e1)} = ${m * g}$. De combien augmente-t-elle quand l'entrée augmente de $1$ ?`,
solution: `De l'entrée $${e1}$ à l'entrée $${e2}$, l'entrée augmente de $${g}$ et la sortie de $${s(e2)} - ${s(e1)} = ${m * g}$. Pour $1$ de plus à l'entrée, la sortie augmente de $${m * g} \\div ${g} = ${m}$ : c'est le nombre qui multiplie.\n\nAvec l'entrée $${e1}$, on calcule $${e1} \\times ${m} = ${e1 * m}$. Il manque $${s(e1)} - ${e1 * m} = ${p}$ : c'est le nombre ajouté.\n\nLe programme calcule donc « réponse × ${m} + ${p} ». Pour l'entrée $${e3}$, il donne $${e3} \\times ${m} + ${p} = ${R}$. La sortie sera $${R}$.`,
fautes: [
{ a: rep(m * e3), m: 'Tu as trouvé le nombre qui multiplie, mais il reste un nombre à ajouter.' },
{ a: rep(s(e2) + m * g), m: `Tu as ajouté encore $${m * g}$. Vérifie de combien l'entrée augmente cette fois.` },
{ a: rep(s(e2) + e3 - e2), m: 'Tu as augmenté la sortie comme l\'entrée. Dans le tableau, la sortie augmente plus vite que l\'entrée.' },
{ a: rep(s(e2) + m), m: `C'est la sortie quand l'entrée augmente de $1$ seulement, après $${e2}$.` },
{ a: rep(s(e1) * e3 / e1), m: 'Tu as fait comme si la sortie était proportionnelle à l\'entrée. Ce n\'est pas le cas : le programme ajoute aussi un nombre.' }
].filter((y, i, l) => y.a !== rep(R) && !/\//.test(y.a) && l.findIndex((z) => z.a === y.a) === i)
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5A1"] = "0fbc98";
