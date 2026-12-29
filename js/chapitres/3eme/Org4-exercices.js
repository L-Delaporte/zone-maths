// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateOrg4(tier = 1, mastery = 0) {
return this._h3a_run('Org4', tier, mastery, {
1: ['L', 'contr1', 'letters1', 'wheel1'],
2: ['L', 'missing2', 'number2', 'freq2', 'simul2'],
3: ['L', 'table3', 'dice3', 'indep3', 'simul3'],
4: ['L', 'atleast4', 'add4', 'game4', 'tree3']
});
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
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_Org4() {
const cas = rnd(0, 2);
let r, n;
do { r = rnd(1, 4); n = rnd(r + 1, 9); } while (!cas && (n < 3 || r * r >= 2 * n));
const N = n * n, R = r * r, simple = (a, b, g = G.gcd(a, b)) => (g > 1 ? ` = ${fr(a / g, b / g)}` : '');
const rouges = `« Rouge, rouge » occupe $${r} \\times ${r} = ${R}$ ${R > 1 ? 'cases' : 'case'}.`;
return Object.assign({
type: 'relations', sujet: 'deux tirages successifs', intro: `Une urne contient $${n}$ boules, dont $${r}$ ${r > 1 ? 'rouges' : 'rouge'}. On tire une boule, on la remet, puis on en tire une autre. ${nom()} cherche la probabilité d'obtenir deux fois une rouge.`, fausse: cas + 1, v: { p: R / N },
demande: 'Quelle est cette probabilité ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*', reponse: qa(R, N), cible: 'p'
}, [{
lignes: [{ t: `On numérote les boules. Le tableau à double entrée des deux tirages a $${n} + ${n} = ${2 * n}$ cases.`, c: `${n}*${n} = ${2 * n}` }, rouges, `$p = ${fr(R, 2 * n)}${simple(R, 2 * n)}$`],
pourquoi: `Il y a une ligne par boule du premier tirage, une colonne par boule du second. Le tableau a donc $${n}$ lignes de $${n}$ cases : $${n} \\times ${n} = ${N}$ cases.`,
correction: `$p = ${fr(R, N)}${simple(R, N)}$.`,
indice: 'Refais chaque ligne à partir d\'un dessin du tableau à double entrée.', indice2: 'Combien de lignes, combien de colonnes ? Combien de cases en tout, et combien pour « rouge, rouge » ?'
}, {
lignes: [{ t: `À chaque tirage, la probabilité d'obtenir une rouge est $${fr(r, n)}$.`, c: `${r}/${n} = ${r}/${n}` }, { t: `Pour deux tirages, on ajoute : $p = ${fr(r, n)} + ${fr(r, n)}$.`, c: `p = ${r}/${n}+${r}/${n}` }, `$p = ${G.formatFraction(2 * r, n)}$`],
pourquoi: `Obtenir une rouge **et encore** une rouge est plus rare qu'en obtenir une seule. Un tableau à double entrée a $${n} \\times ${n} = ${N}$ cases équiprobables, dont $${r} \\times ${r} = ${R}$ pour « rouge, rouge ».`,
correction: `$p = ${fr(R, N)}${simple(R, N)}$.`,
indice: 'Le résultat doit-il être plus grand ou plus petit que la probabilité d\'un seul succès ?', indice2: 'Imagine un tableau à double entrée : combien de cases en tout, et combien pour « rouge, rouge » ?'
}, {
lignes: [`On numérote les boules. Le tableau à double entrée des deux tirages a $${n} \\times ${n} = ${N}$ cases équiprobables.`, rouges, `$p = ${fr(R, N - R)}${simple(R, N - R)}$`],
pourquoi: `Une probabilité compare les cases qui conviennent à **toutes** les cases. Ici, on a divisé par les $${N - R}$ cases qui ne conviennent pas.`,
correction: `$p = ${fr(R, N)}${simple(R, N)}$.`,
indice: 'Fais un dessin du tableau à double entrée, puis vérifie chaque nombre de cases.', indice2: 'Dans une probabilité, qu\'écrit-on au numérateur ? Et au dénominateur ?'
}][cas]);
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
const txt = G.atelier.txt;
const fr = G.atelier.fr;
const frac = G.atelier.frac;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const IRR = G.atelier.IRR;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const point = G.atelierFigures.point;
const cercle = G.atelierFigures.cercle;
const fig = G.atelierFigures.fig;
const repere = G.atelierFigures.repere;
const quo = (n, d) => `${frac(n, d)}${G.gcd(n, d) > 1 ? ` = ${fr(n, d)}` : ''}`;
const NOMBRE = 'C\'est le nombre d\'issues qui conviennent, pas encore une probabilité : divise-le par le nombre total d\'issues.';
const CONTRAIRE = 'C\'est la probabilité de l\'événement contraire. Relis la question, puis compte les issues qui réalisent l\'événement demandé.';
const RESTE = 'C\'est ce qu\'on obtient en divisant par le nombre d\'issues qui ne conviennent pas. Au dénominateur, il faut **toutes** les issues.';
const comptage = (n, d) => [[rep(d - n, d), CONTRAIRE], [rep(n), NOMBRE], ...(n % (d - n) ? [[rep(n, d - n), RESTE]] : [])];
const F = (l) => l.map(([a, m]) => ({ a, m }));
const TEINTES = { B: ['bleu', 'bleus', C.bleu], O: ['orange', 'orange', C.orange], R: ['rouge', 'rouges', C.rouge], V: ['vert', 'verts', C.vert] };
const roue = (S) => {
const a = 2 * Math.PI / S.length, P = (r, t) => [r * Math.sin(t), -r * Math.cos(t)];
return fig(`Roue partagée en ${S.length} secteurs de même taille. Dans le sens des aiguilles d'une montre : ${S.map((s) => TEINTES[s][0]).join(', ')}. Une flèche fixe, en haut, désigne un secteur.`,
S.map((s, i) => { const [x, y] = P(60, a * i); return polygone([[0, 0], ...Array.from({ length: 9 }, (_, k) => P(84, a * (i - 0.5 + k / 8)))], { fond: TEINTES[s][2], f: 0.3, w: 1.6 }) + T(x, y + 6, s, { t: 16, g: 700 }); }).join('')
+ polygone([[0, -80], [-7, -100], [7, -100]], { fond: C.encre, f: 1, w: 1 }));
};
const HASARDS = [
{ N: [20, 25, 40, 50], un: (k, n) => `Une liste de lecture contient $${n}$ chansons, dont $${k}$ en français.`, deux: (k, l) => `Une liste de lecture contient $${k}$ chansons en français et $${l}$ en anglais.`, puis: 'Le téléphone en choisit une au hasard.', que: 'que ce soit une chanson en français', tout: 'chansons', chance: 'chacune a la même chance d\'être choisie' },
{ N: [20, 25, 40, 50], un: (k, n) => `Un sac contient $${n}$ jetons, dont $${k}$ gagnants.`, deux: (k, l) => `Un sac contient $${k}$ jetons gagnants et $${l}$ jetons perdants.`, puis: 'On tire un jeton au hasard.', que: 'qu\'il soit gagnant', tout: 'jetons', chance: 'chacun a la même chance d\'être tiré' },
{ N: [20, 25], un: (k, n) => `Dans une classe de $${n}$ élèves, $${k}$ viennent au collège à pied.`, deux: (k, l) => `Dans une classe, $${k}$ élèves viennent au collège à pied et les $${l}$ autres en bus.`, puis: 'On tire au sort un élève.', que: 'qu\'il vienne à pied', tout: 'élèves', chance: 'chacun a la même chance d\'être tiré au sort' },
{ N: [20, 25, 40, 50], un: (k, n) => `Un quiz contient $${n}$ questions, dont $${k}$ sur le sport.`, deux: (k, l) => `Un quiz contient $${k}$ questions sur le sport et $${l}$ sur la musique.`, puis: 'L\'ordinateur en choisit une au hasard.', que: 'qu\'elle porte sur le sport', tout: 'questions', chance: 'chacune a la même chance d\'être choisie' }
];
const aucun = (cas) => `${cas}, aucun des deux événements ne se produit. Or, de deux contraires, il s'en produit toujours un.`;
const deux = (cas) => `${cas}, les deux événements se produisent. Or deux contraires ne se produisent jamais ensemble.`;
const MEME = 'C\'est le même événement, dit autrement : il se produit exactement dans les mêmes cas.';
const CONTRAIRES = [
() => {
const N = rnd(14, 30), k = rnd(6, N - 5), sac = `On tire au hasard un jeton numéroté de $1$ à $${N}$.`, jeton = (n) => `Avec le jeton $${n}$`;
return pick([
[sac, `obtenir un nombre strictement supérieur à $${k}$`, `obtenir $${k}$ ou moins`, `E ne se produit pas avec les jetons $1$, $2$, et ainsi de suite jusqu'à $${k}$. Le jeton $${k}$ en fait partie : $${k}$ n'est pas **strictement** supérieur à $${k}$.`,
[[`obtenir un nombre strictement inférieur à $${k}$`, aucun(jeton(k))], [`obtenir $${k + 1}$ ou plus`, MEME], [`obtenir $${k + 1}$ ou moins`, deux(jeton(k + 1))], [`obtenir exactement $${k}$`, aucun(jeton(1))]]],
[sac, `obtenir $${k}$ ou plus`, `obtenir un nombre strictement inférieur à $${k}$`, `E ne se produit pas avec les jetons $1$, $2$, et ainsi de suite jusqu'à $${k - 1}$. Le jeton $${k}$ n'en fait pas partie, puisqu'il réalise E.`,
[[`obtenir $${k}$ ou moins`, deux(jeton(k))], [`obtenir un nombre strictement supérieur à $${k}$`, deux(jeton(k + 1))], [`obtenir $${k - 2}$ ou moins`, aucun(jeton(k - 1))], [`obtenir exactement $${k - 1}$`, aucun(jeton(1))]]]
]);
},
() => {
const n = rnd(3, 5), [p, f] = melange(['pile', 'face']), piece = `On lance $${n}$ fois de suite une pièce.`, toujours = `Si la pièce tombe toujours sur ${p}`, un = `Avec ${p} au premier lancer et ${f} à tous les autres`;
return pick([
[piece, `obtenir au moins une fois ${p}`, `obtenir ${f} à chaque lancer`, `E se produit dès qu'un lancer tombe sur ${p}. Il ne reste qu'un cas où E ne se produit pas : tous les lancers tombent sur ${f}.`,
[[`obtenir au moins une fois ${f}`, deux(un)], [`obtenir ${p} à chaque lancer`, deux(toujours)], [`obtenir une seule fois ${p}`, deux(un)]]],
[piece, `obtenir ${p} à chaque lancer`, `obtenir au moins une fois ${f}`, `Un seul ${f} suffit pour que E ne se produise pas, mais il peut y en avoir plusieurs : c'est « au moins un ».`,
[[`obtenir ${f} à chaque lancer`, aucun(un)], [`obtenir une seule fois ${f}`, aucun(`Avec deux fois ${f}`)], [`obtenir au moins une fois ${p}`, deux(toujours)]]]
]);
},
() => {
const K = ['bleu', 'rouge', 'vert'], [x, y, z] = melange(K), sac = 'Un sac contient des jetons bleus, rouges et verts. On tire un jeton au hasard.', ou = (...c) => `tirer un jeton ${K.filter((k) => c.includes(k)).join(' ou ')}`, un = (c) => `Avec un jeton ${c}`;
return pick([
[sac, ou(x), ou(y, z), `E ne se produit pas quand le jeton n'est pas ${x}. Il est alors de l'une des deux autres couleurs.`, [[ou(y), aucun(un(z))], [ou(z), aucun(un(y))], [ou(x, y), deux(un(x))]]],
[sac, ou(y, z), ou(x), 'E se produit avec deux des trois couleurs. Il ne se produit pas avec la troisième.', [[`ne pas tirer un jeton ${x}`, MEME], [ou(x, y), deux(un(y))], [ou(z), deux(un(z))]]]
]);
},
() => {
const [a, b] = melange(['pair', 'impair']), des = 'On lance deux dés.', cas = 'Avec un $2$ et un $3$', A = a === 'pair' ? 'Avec un $2$ et un $4$' : 'Avec un $1$ et un $3$', B = a === 'pair' ? 'Avec un $1$ et un $3$' : 'Avec un $2$ et un $4$';
return pick([
[des, `obtenir deux nombres ${a}s`, `obtenir au moins un nombre ${b}`, `Un seul nombre ${b} suffit pour que E ne se produise pas, mais il peut y en avoir deux : c'est « au moins un ».`,
[[`obtenir deux nombres ${b}s`, aucun(cas)], [`obtenir un seul nombre ${b}`, aucun(B)], [`obtenir au moins un nombre ${a}`, deux(A)]]],
[des, `obtenir au moins un nombre ${a}`, `obtenir deux nombres ${b}s`, `E se produit dès qu'un des deux nombres est ${a}. Il ne reste qu'un cas où E ne se produit pas : les deux nombres sont ${b}s.`,
[[`obtenir au moins un nombre ${b}`, deux(cas)], [`obtenir deux nombres ${a}s`, deux(A)], [`obtenir un seul nombre ${a}`, deux(cas)]]]
]);
},
() => {
const k = rnd(4, 8), { nom } = prenom(), quiz = `${nom} répond au hasard aux $10$ questions d'un quiz.`, avec = (n) => `Avec exactement $${n}$ bonnes réponses`, br = (n) => `$${n}$ bonnes réponses`;
return pick([
[quiz, `avoir au moins ${br(k)}`, `avoir au plus ${br(k - 1)}`, `E se produit avec ${br(k)}, $${k + 1}$, et ainsi de suite. Il ne se produit pas avec ${br(k - 1)} ou moins.`,
[[`avoir au plus ${br(k)}`, deux(avec(k))], [`avoir strictement moins de ${br(k - 1)}`, aucun(avec(k - 1))], [`avoir exactement ${br(k - 1)}`, aucun('Sans aucune bonne réponse')]]],
[quiz, `avoir au plus ${br(k)}`, `avoir au moins ${br(k + 1)}`, `E se produit avec ${br(k)}, $${k - 1}$, et ainsi de suite en descendant. Il ne se produit pas avec ${br(k + 1)} ou plus.`,
[[`avoir au moins ${br(k)}`, deux(avec(k))], [`avoir strictement plus de ${br(k + 1)}`, aucun(avec(k + 1))], [`avoir exactement ${br(k - 1)}`, deux(avec(k - 1))]]]
]);
}
];
const TABLEAUX = [
{ intro: 'Ce tableau indique comment des élèves de 4e et de 3e viennent au collège.', un: 'élève', des: 'd\'élèves', l: [['4e', 'de 4e'], ['3e', 'de 3e']], c: [['à pied', 'qui vient à pied'], ['en bus', 'qui vient en bus'], ['à vélo', 'qui vient à vélo']] },
{ intro: 'Ce tableau donne les effectifs d\'un club de sport.', un: 'adhérent', des: 'd\'adhérents', l: [['moins de 15 ans', 'de moins de 15 ans'], ['15 ans et plus', 'de 15 ans ou plus']], c: [['judo', 'qui fait du judo'], ['danse', 'qui fait de la danse'], ['natation', 'qui fait de la natation']] },
{ intro: 'Ce tableau donne le nombre de livres rendus un samedi dans une médiathèque.', un: 'livre', des: 'de livres', l: [['jeunesse', 'du rayon jeunesse'], ['adulte', 'du rayon adulte']], c: [['français', 'en français'], ['anglais', 'en anglais'], ['espagnol', 'en espagnol']] },
{ intro: 'Ce tableau donne le nombre de vélos à louer dans trois stations.', un: 'vélo', des: 'de vélos', l: [['électriques', 'électrique'], ['sans moteur', 'sans moteur']], c: [['gare', 'garé à la gare'], ['port', 'garé au port'], ['parc', 'garé au parc']] }
];
const EGALES = [
() => { const n = pick([4, 8, 10, 12, 20]); return [`On lance un dé équilibré à $${n}$ faces. Les issues : les nombres de $1$ à $${n}$.`, `Le dé est équilibré : ses $${n}$ faces ont la même chance de sortir.`]; },
() => ['On tire une carte dans un jeu de $32$ cartes bien mélangé. Les issues : les $32$ cartes.', 'Les cartes sont mélangées et on tire sans regarder : aucune n\'est favorisée.'],
() => { const n = rnd(3, 6); return [`On tire une boule dans un sac de $${n}$ boules rouges et $${n}$ boules vertes. Les issues : rouge, verte.`, `Il y a autant de boules de chaque couleur : rouge et verte ont chacune $${n}$ chances sur $${2 * n}$.`]; },
() => { const m = pick(['LAPIN', 'TIGRE', 'POIRE', 'SALON', 'CHIEN', 'NUAGE']); return [`On tire au hasard une lettre du mot ${m}. Les issues : ${[...m].join(', ')}.`, 'Chaque lettre figure une seule fois dans le mot : elles ont toutes la même chance.']; },
() => ['On lance un dé équilibré à $6$ faces. Les issues : un nombre pair, un nombre impair.', 'Trois faces portent un nombre pair, trois un nombre impair : les chances sont égales.'],
() => { const n = rnd(3, 9); return [`On fait tourner une roue partagée en $${n}$ secteurs de même taille. Les issues : les $${n}$ secteurs.`, `Les $${n}$ secteurs ont la même taille : la roue n'en favorise aucun.`]; },
() => ['On lance deux fois une pièce équilibrée. Les issues : pile puis pile, pile puis face, face puis pile, face puis face.', 'Ce sont les quatre cases d\'un tableau à double entrée : elles ont la même chance.'],
() => { const n = rnd(23, 29); return [`On tire au sort un élève dans une classe de $${n}$ élèves. Les issues : les $${n}$ élèves.`, 'Le tirage au sort donne la même chance à chaque élève.']; }
];
const INEGALES = [
() => { const a = rnd(2, 4), b = rnd(5, 8); return [`On tire une boule dans un sac de $${a}$ boules rouges et $${b}$ boules vertes. Les issues : rouge, verte.`, `Il y a plus de boules vertes que de rouges : verte a $${b}$ chances sur $${a + b}$ de sortir, rouge en a seulement $${a}$.`]; },
() => ['On lance deux dés équilibrés et on ajoute les nombres obtenus. Les issues : les sommes de $2$ à $12$.', 'La somme $7$ s\'obtient de six façons, la somme $2$ d\'une seule : un double $1$.'],
() => ['On lance deux pièces équilibrées. Les issues : deux fois pile, deux fois face, une fois chacun.', 'Une fois chacun s\'obtient de deux façons : pile puis face, ou face puis pile. Les deux autres issues, d\'une seule façon.'],
() => { const k = rnd(1, 6); return [`On lance un dé équilibré à $6$ faces. Les issues : obtenir $${k}$, ne pas obtenir $${k}$.`, `Une seule face donne $${k}$, cinq ne le donnent pas. Deux issues, cela ne veut pas dire une chance sur deux.`]; },
() => ['On lance un gobelet en carton. Les issues : il tombe debout, à l\'envers ou sur le côté.', 'La forme du gobelet ne donne aucune raison de penser que ces trois positions ont la même chance. Il faut des essais pour estimer leurs probabilités.'],
() => ['Deux équipes jouent un match. Les issues : victoire de l\'une, victoire de l\'autre, match nul.', 'Les deux équipes n\'ont pas forcément le même niveau : rien ne dit que ces trois issues ont la même chance.'],
() => { const [m, x, n, y] = pick([['BANANE', 'A', 2, 'B'], ['ANANAS', 'A', 3, 'S'], ['TOMATE', 'T', 2, 'M'], ['CERISE', 'E', 2, 'C'], ['OURSON', 'O', 2, 'R']]); return [`On tire au hasard une lettre du mot ${m}. Les issues : ${[...new Set(m)].join(', ')}.`, `La lettre ${x} figure $${n}$ fois dans le mot, la lettre ${y} une seule fois : ${x} a plus de chances de sortir.`]; },
() => { const n = rnd(3, 5); return [`On répond au hasard à une question à $${n}$ choix, dont un seul est juste. Les issues : réponse juste, réponse fausse.`, `Un seul choix est juste, $${n - 1}$ sont faux : on a plus de chances de se tromper.`]; }
];
const PREVISIONS = [
() => {
const { nom, il } = prenom(), n = rnd(12, 20), k = rnd(1, 6), s = rnd(5, 8);
const [fait, sujet, sur, objet, elle, essai, autre] = pick([
[`${nom} lance un dé équilibré. En $${n}$ lancers, ${il} n'a pas obtenu un seul $${k}$.`, `Le $${k}$`, 6, 'Le dé', 'il', 'lancer', 'une autre face peut encore sortir'],
[`Une roue équilibrée a $${s}$ secteurs de même taille, dont un seul gagnant. ${nom} l'a fait tourner $${n}$ fois sans gagner.`, 'Le secteur gagnant', s, 'La roue', 'elle', 'tour', 'un secteur perdant peut encore sortir'],
[`${nom} lance une pièce équilibrée. Elle tombe $${rnd(5, 8)}$ fois de suite sur pile.`, 'Face', 2, 'La pièce', 'elle', 'lancer', 'pile peut encore sortir']
]);
return [`${fait}\n\n**Que peut-on dire du ${essai} suivant ?**`, `${sujet} a $1$ chance sur $${sur}$ de sortir, comme à chaque ${essai}.`, `${objet} n'a pas de mémoire. À chaque ${essai}, les chances sont les mêmes, quoi qu'il soit arrivé avant.`,
`${objet} peut-${elle} « savoir » ce qui est sorti avant ?`, `${objet} est équilibré${elle === 'il' ? '' : 'e'} et n'a pas changé : compare le ${essai} suivant avec le tout premier.`, [
[`${sujet} a plus de chances de sortir que d'habitude, pour rattraper son retard.`, `${objet} n'a pas de mémoire : rien ne vient « rattraper » ce qui est arrivé avant.`],
[`${sujet} a moins de chances de sortir que d'habitude : la série va continuer.`, `${objet} n'a pas changé : ce qui est arrivé avant ne modifie pas ses chances.`],
[`${sujet} va sortir, c'est certain.`, `Rien n'est certain : au ${essai} suivant, ${autre}.`]]];
},
() => {
const N = 60 * rnd(5, 20), k = rnd(1, 6), [n, fait, quoi] = pick([[6, `On lance $${nb(N)}$ fois un dé équilibré.`, `le $${k}$`], [5, `Une roue équilibrée a $5$ secteurs de même taille, dont un rouge. On la fait tourner $${nb(N)}$ fois.`, 'le secteur rouge'], [4, `Une roue équilibrée a $4$ secteurs de même taille, dont un bleu. On la fait tourner $${nb(N)}$ fois.`, 'le secteur bleu']]);
return [`${fait}\n\n**Combien de fois ${quoi} va-t-il sortir ?**`, `Environ $${nb(N / n)}$ fois, un peu plus ou un peu moins.`, `La probabilité de sortir est $\\dfrac{1}{${n}}$ à chaque essai. Sur un grand nombre d'essais, la fréquence est proche de cette probabilité : $${nb(N)} \\div ${n} = ${nb(N / n)}$. Mais le hasard donne rarement ce nombre exact.`,
'Pour un seul essai, on ne peut rien prévoir. Et pour un très grand nombre d\'essais ?', `Calcule la probabilité de sortir en un essai, puis demande-toi ce qu'elle annonce pour $${nb(N)}$ essais.`, [
[`Exactement $${nb(N / n)}$ fois.`, 'Une probabilité annonce une tendance, pas un résultat exact. Si deux personnes font la même série d\'essais, elles obtiennent rarement le même nombre.'],
[`Environ $${nb(N / 2)}$ fois, un peu plus ou un peu moins.`, `Sortir ou ne pas sortir, cela fait deux issues, mais elles n'ont pas la même chance : combien de ${n === 6 ? 'faces' : 'secteurs'} correspondent à chacune ?`],
['On ne peut rien prévoir : c\'est le hasard.', 'C\'est vrai pour un seul essai. Mais, sur un grand nombre d\'essais, la fréquence d\'un résultat se rapproche de sa probabilité.']]];
},
() => {
const [A, B] = prenoms(2), a = pick([10, 20]), b = pick([1000, 2000]), loin = rnd(0, 1), L = melange([[A, a], [B, b]]), dit = ([p, n]) => `Celle ${p.de}, sur $${nb(n)}$ lancers.`;
return [`Une pièce est équilibrée. ${L[0][0].nom} la lance $${nb(L[0][1])}$ fois, puis ${L[1][0].nom} la lance $${nb(L[1][1])}$ fois. On calcule la fréquence de pile de chaque série.\n\n**${loin ? 'Laquelle de ces fréquences a le plus de chances de dépasser $0{,}6$ ?' : 'Laquelle de ces fréquences sera sans doute la plus proche de $0{,}5$ ?'}**`, dit(loin ? [A, a] : [B, b]),
`Sur $${a}$ lancers, la fréquence peut être très différente de $0{,}5$ : il suffit de $${0.7 * a}$ fois pile pour qu'elle vaille $0{,}7$. Sur $${nb(b)}$ lancers, elle est presque toujours proche de $0{,}5$.`,
'Comment évolue la fréquence quand on augmente le nombre de lancers ?', `Combien de fois pile faut-il pour obtenir une fréquence de $0{,}7$ sur $${a}$ lancers ? Et sur $${nb(b)}$ lancers ? Est-ce facile à obtenir par hasard ?`, [
[dit(loin ? [B, b] : [A, a]), 'Plus on fait de lancers, plus la fréquence a tendance à se rapprocher de la probabilité. Relis la question avec cette idée.'],
['Les deux de la même façon, puisque la pièce est la même.', 'La pièce est la même, mais pas le nombre de lancers. Que peut-il arriver en très peu de lancers ?']]];
},
() => {
const { nom } = prenom(), N = pick([200, 500, 1000]), [objet, pos, cas, f, faux, non] = pick([
() => ['une capsule de bouteille', 'côté creux', 'cette capsule tombe côté creux', pick([rnd(33, 42), rnd(58, 67)]), 'égale à $0{,}5$, car il y a deux côtés', 'Les deux côtés d\'une capsule n\'ont pas la même forme : rien ne dit qu\'ils ont la même chance.'],
() => ['un gobelet en carton', 'debout', 'ce gobelet tombe debout', rnd(6, 18), 'égale à $\\dfrac{1}{3}$, car il y a trois positions', 'Debout, à l\'envers, sur le côté : rien ne dit que ces trois positions ont la même chance.'],
() => ['un coquillage', 'avec l\'ouverture vers le haut', 'ce coquillage tombe avec l\'ouverture vers le haut', pick([rnd(24, 42), rnd(58, 76)]), 'égale à $0{,}5$, car il y a deux façons de tomber', 'Un coquillage n\'a pas une forme régulière : rien ne dit que ses deux façons de tomber ont la même chance.']])();
return [`${nom} lance ${objet} $${nb(N)}$ fois. ${objet.startsWith('une') ? 'Elle' : 'Il'} tombe $${nb(f * N / 100)}$ fois ${pos}.\n\n**Que peut-on dire de la probabilité que ${cas} ?**`, `Elle est sans doute proche de $${nb(f / 100)}$.`,
`La fréquence observée est $\\dfrac{${nb(f * N / 100)}}{${nb(N)}} = ${nb(f / 100)}$. Sur un grand nombre de lancers, elle est proche de la probabilité : c'est une **estimation**. Une autre série donnerait une valeur un peu différente.`,
'Aucun calcul ne donne cette probabilité à l\'avance. Que nous apprennent les lancers déjà faits ?', `Calcule la fréquence observée, $${nb(f * N / 100)}$ sur $${nb(N)}$. Une autre série de $${nb(N)}$ lancers donnerait-elle le même nombre ?`, [
[`Elle est exactement égale à $${nb(f / 100)}$.`, `Si l'on recommençait $${nb(N)}$ lancers, on obtiendrait sans doute un nombre un peu différent. Une fréquence observée n'est donc pas la valeur exacte de la probabilité.`],
[`Elle est ${faux}.`, `${non} Que montrent les lancers ?`],
['On ne peut rien en dire : c\'est le hasard.', `Le hasard décide de chaque lancer. Mais une série de $${nb(N)}$ lancers donne un renseignement : lequel ?`]]];
}
];
const SANS = [
{ n: ['chocolats au lait', 'chocolats noirs'], tout: 'chocolats', le: 'le chocolat mangé était au lait', debut: (a, b, A) => `Une boîte contient $${a}$ chocolats au lait et $${b}$ chocolats noirs. ${A.nom} en prend un au hasard : c'est un chocolat au lait, et ${A.il} le mange.`, puis: (B) => `${B.nom} en prend un à son tour, au hasard.`, que: (B, i) => `${B.que} prenne un chocolat ${['au lait', 'noir'][i]}` },
{ rare: 1, n: ['tickets gagnants', 'tickets perdants'], tout: 'tickets', le: 'le ticket gardé était gagnant', debut: (a, b, A) => `À la tombola, il reste dans l'urne $${a}$ tickets gagnants et $${b}$ tickets perdants. ${A.nom} tire un ticket au hasard : il est gagnant, et ${A.il} le garde.`, puis: (B) => `${B.nom} tire un ticket juste après.`, que: (B, i) => `que le ticket ${B.de} soit ${['gagnant', 'perdant'][i]}` },
{ n: ['chaussettes grises', 'chaussettes noires'], tout: 'chaussettes', le: 'la chaussette gardée était grise', debut: (a, b, A) => `Un tiroir contient $${a}$ chaussettes grises et $${b}$ chaussettes noires. ${A.nom} en sort une sans regarder : elle est grise. ${A.il === 'il' ? 'Il' : 'Elle'} la garde à la main et en sort une seconde, toujours sans regarder.`, puis: () => '', que: (B, i) => `que la seconde chaussette soit ${['grise', 'noire'][i]}` },
{ n: ['cartes rouges', 'cartes noires'], tout: 'cartes', le: 'la carte retournée était rouge', debut: (a, b) => `Un paquet mélangé contient $${a}$ cartes rouges et $${b}$ cartes noires. On retourne la première carte : elle est rouge, et on la laisse sur la table.`, puis: () => 'On retourne ensuite la deuxième carte du paquet.', que: (B, i) => `qu'elle soit ${['rouge', 'noire'][i]}` }
];
const DES = [1, 2, 3, 4, 5, 6], COUPLES = DES.flatMap((b) => DES.map((r) => [b, r]));
const deuxDes = (ok, u = 34, B = DES, R = DES) => fig(`Tableau de deux dés : une ligne pour chaque face du dé bleu, une colonne pour chaque face du dé rouge. Cases coloriées (bleu ; rouge) : ${B.flatMap((b) => R.filter((r) => ok(b, r)).map((r) => `(${b} ; ${r})`)).join(', ')}.`,
B.flatMap((b, i) => R.map((r, j) => rect(j * u, i * u, u, u, { fond: ok(b, r) ? C.violet : undefined, f: 0.5, w: 1.3 }))).join('')
+ DES.map((n, i) => T(-14, (i + 0.5) * u + 6, B[i], { t: 15, g: 700, c: C.bleu }) + T((i + 0.5) * u, -10, R[i], { t: 15, g: 700, c: C.rouge })).join('') + T(-32, 3 * u + 5, 'dé bleu', { a: 'end', t: 13, c: C.bleu }) + T(3 * u, -34, 'dé rouge', { t: 13, c: C.rouge }));
const EVENEMENTS = [
() => { const k = rnd(2, 5); return [
[`Au moins un des deux dés donne $${k}$.`, (b, r) => b === k || r === k, `On retrouve toute la ligne du $${k}$ et toute la colonne du $${k}$, y compris la case où elles se croisent.`],
[`Un seul des deux dés donne $${k}$.`, (b, r) => (b === k) !== (r === k), `On retrouve la ligne et la colonne du $${k}$, sans la case où elles se croisent : elle correspond à un double $${k}$.`],
[`Le plus grand des deux nombres est $${k}$.`, (b, r) => Math.max(b, r) === k, `Dans chaque case coloriée, l'un des nombres est $${k}$ et l'autre ne le dépasse pas.`],
[`Le plus petit des deux nombres est $${k}$.`, (b, r) => Math.min(b, r) === k, `Dans chaque case coloriée, l'un des nombres est $${k}$ et l'autre est au moins aussi grand.`]]; },
() => [
['Le dé bleu donne un nombre plus grand que le dé rouge.', (b, r) => b > r, 'Les cases sont toutes du même côté de la diagonale des doubles. La diagonale n\'est pas coloriée : avec un double, les deux nombres sont égaux.'],
['Le dé bleu donne un nombre au moins égal à celui du dé rouge.', (b, r) => b >= r, 'Les cases sont toutes du même côté de la diagonale des doubles, et cette diagonale est coloriée aussi : l\'égalité est permise.'],
['Les deux dés donnent des nombres qui se suivent.', (b, r) => Math.abs(b - r) === 1, 'Les cases longent la diagonale des doubles, des deux côtés : l\'un des nombres est égal à l\'autre plus $1$.'],
['Le dé bleu donne $1$ de plus que le dé rouge.', (b, r) => b === r + 1, 'Les cases longent la diagonale des doubles d\'un seul côté : celui où le dé bleu est le plus grand.'],
['Les deux dés donnent des nombres différents.', (b, r) => b !== r, 'Seule la diagonale des doubles n\'est pas coloriée.']],
() => { const s = rnd(4, 10); return [
[`La somme des deux nombres est égale à $${s}$.`, (b, r) => b + r === s, `Les cases sont en diagonale : quand un dé donne $1$ de plus, l'autre doit donner $1$ de moins pour que la somme reste $${s}$.`],
[`La somme des deux nombres est au plus égale à $${s}$.`, (b, r) => b + r <= s, `Les cases où la somme vaut $${s}$ sont coloriées, avec toutes celles où elle est plus petite.`],
[`La somme des deux nombres est au moins égale à $${s}$.`, (b, r) => b + r >= s, `Les cases où la somme vaut $${s}$ sont coloriées, avec toutes celles où elle est plus grande.`],
[`La somme des deux nombres est strictement supérieure à $${s}$.`, (b, r) => b + r > s, `Les cases où la somme vaut $${s}$ ne sont pas coloriées : la première diagonale coloriée est celle de la somme $${s + 1}$.`]]; },
() => { const k = rnd(3, 4); return [
[`Aucun des deux dés ne dépasse $${k}$.`, (b, r) => b <= k && r <= k, `Les cases forment un carré : les lignes de $1$ à $${k}$ et les colonnes de $1$ à $${k}$.`],
[`Chacun des deux dés donne au moins $${k}$.`, (b, r) => b >= k && r >= k, `Les cases forment un carré : les lignes de $${k}$ à $6$ et les colonnes de $${k}$ à $6$.`],
[`Au moins un des deux dés dépasse $${k}$.`, (b, r) => b > k || r > k, `Les seules cases blanches sont celles où les deux nombres sont au plus égaux à $${k}$.`],
[`Le dé bleu ne dépasse pas $${k}$.`, (b) => b <= k, `Les lignes de $1$ à $${k}$ sont coloriées en entier : le dé rouge peut donner n'importe quel nombre.`]]; },
() => { const [m, z] = pick([['pair', 0], ['impair', 1]]), p = (x) => x % 2 === z; return [
[`Chacun des deux dés donne un nombre ${m}.`, (b, r) => p(b) && p(r), `Chaque case coloriée est dans une ligne et dans une colonne de nombres ${m}s.`],
[`Au moins un des deux dés donne un nombre ${m}.`, (b, r) => p(b) || p(r), `Les lignes et les colonnes des nombres ${m}s sont coloriées en entier.`],
[`Un seul des deux dés donne un nombre ${m}.`, (b, r) => p(b) !== p(r), `Les cases coloriées forment un damier : un nombre est ${m}, et l'autre ne l'est pas.`],
[`Le dé bleu donne un nombre ${m}.`, (b) => p(b), `Seules des lignes entières sont coloriées : le dé rouge peut donner n'importe quel nombre.`]]; }
];
const JEUX = [
() => { const k = rnd(3, 5); return [`au moins un des deux dés donne $${k}$`, [`a = ${k} ou b = ${k}`, (a, b) => a === k || b === k], `Un seul $${k}$ suffit pour gagner : les deux conditions sont reliées par « ou ». La partie est gagnée aussi quand les deux dés donnent $${k}$.`,
[[`a = ${k} et b = ${k}`, (a, b) => a === k && b === k], [`a + b = ${k}`, (a, b) => a + b === k], [`a + b > ${k}`, (a, b) => a + b > k]]]; },
() => { const k = rnd(2, 4); return [`les deux dés donnent chacun un nombre strictement supérieur à $${k}$`, [`a > ${k} et b > ${k}`, (a, b) => a > k && b > k], `Il faut dépasser $${k}$ avec **chacun** des deux dés : les deux conditions sont reliées par « et ».`,
[[`a > ${k} ou b > ${k}`, (a, b) => a > k || b > k], [`a + b > ${k}`, (a, b) => a + b > k], [`a + b > ${2 * k}`, (a, b) => a + b > 2 * k]]]; },
() => { const s = rnd(8, 11); return [`la somme des deux dés est au moins égale à $${s}$`, [`a + b > ${s - 1}`, (a, b) => a + b > s - 1], `La somme $${s}$ est gagnante. Les sommes sont des nombres entiers : « au moins $${s}$ » veut dire « strictement plus que $${s - 1}$ ».`,
[[`a + b > ${s}`, (a, b) => a + b > s], [`a + b = ${s}`, (a, b) => a + b === s], [`a + b < ${s}`, (a, b) => a + b < s]]]; },
() => ['les deux dés donnent le même nombre', ['a = b', (a, b) => a === b], 'Un double, c\'est la même valeur dans les deux variables, quelle que soit cette valeur.',
[['a = 1 et b = 1', (a, b) => a === 1 && b === 1], ['a + b = 12', (a, b) => a + b === 12], ['a > b', (a, b) => a > b]]],
() => ['aucun des deux dés ne donne $6$', ['a < 6 et b < 6', (a, b) => a < 6 && b < 6], 'Il faut éviter le $6$ avec **chacun** des deux dés : les deux conditions sont reliées par « et ».',
[['a < 6 ou b < 6', (a, b) => a < 6 || b < 6], ['a + b < 6', (a, b) => a + b < 6], ['a + b < 12', (a, b) => a + b < 12]]],
() => { const k = rnd(2, 3); return [`l'un des deux dés, au moins, donne $${k}$ ou moins`, [`a < ${k + 1} ou b < ${k + 1}`, (a, b) => a <= k || b <= k], `Un seul petit nombre suffit : les deux conditions sont reliées par « ou ». Et « $${k}$ ou moins » veut dire « strictement moins que $${k + 1}$ ».`,
[[`a < ${k + 1} et b < ${k + 1}`, (a, b) => a <= k && b <= k], [`a < ${k} ou b < ${k}`, (a, b) => a < k || b < k], [`a + b < ${k + 1}`, (a, b) => a + b < k + 1]]]; }
];
const nuage = (V, bords, quoi, vus = []) => {
const a = Math.floor((bords[0] - 3) / 10) * 10, z = Math.ceil((bords[1] + 3) / 10) * 10, u = (vus.length ? 200 : 290) / (z - a), X = (n) => (n - a) * u, haut = [];
return fig(`Droite graduée de ${a} à ${z} : ${quoi}. Vingt points bleus, un par série simulée : ${V.join(', ')}.${vus.map(([v, , k]) => ` Dé ${k} : ${v}.`).join('')}`,
L(-6, 0, X(z) + 6, 0, { w: 2 }) + Array.from({ length: (z - a) / 5 + 1 }, (_, i) => a + 5 * i).map((n) => L(X(n), -5, X(n), n % 10 ? 3 : 6, { w: n % 10 ? 1.1 : 1.8 }) + (n % (z - a > 90 ? 20 : 10) ? '' : T(X(n), 23, n, { t: 13 }))).join('')
+ V.map((v) => { let k = 0; while (haut[k] !== undefined && X(v) - haut[k] < 8.4) k++; haut[k] = X(v); return point([X(v), -12 - 8.6 * k], C.bleu); }).join('')
+ vus.slice().sort((p, q) => q[0] - p[0]).map(([v, c, k], i) => cercle(X(v), 0, 5, { fond: c, f: 1, c }) + L(X(v), 30, X(v), 42 + 18 * i, { c }) + T(X(v) + 6, 44 + 18 * i, `${k} : ${v}`, { t: 13, c, a: 'start' })).join('')
+ (vus.length ? '' : T(X((a + z) / 2), 43, quoi, { t: 13 })));
};
const OBSERVES = [['rouge', C.rouge], ['vert', C.vert], ['violet', C.violet], ['orange', C.orange]];
const RELEVES = [...Array(10).keys()].map((i) => 10 * (i + 1)).concat([...Array(36).keys()].map((i) => 125 + 25 * i));
const MELANGES = [
{ debut: (n) => `Une urne contient des boules rouges, des boules vertes et $${n}$ boules bleues. On tire une boule au hasard.`, p: ['de tirer une rouge', 'de tirer une verte', 'de tirer une bleue'], q: ['Combien de boules y a-t-il en tout dans l\'urne ?', 'Combien de boules rouges y a-t-il dans l\'urne ?'], tout: 'boules', n: ['boules rouges', 'boules vertes', 'boules bleues'] },
{ debut: (n) => `Un sachet contient des bonbons à la fraise, des bonbons au citron et $${n}$ bonbons à la menthe. On prend un bonbon au hasard.`, p: ['qu\'il soit à la fraise', 'qu\'il soit au citron', 'qu\'il soit à la menthe'], q: ['Combien de bonbons y a-t-il en tout dans le sachet ?', 'Combien de bonbons à la fraise y a-t-il dans le sachet ?'], tout: 'bonbons', n: ['bonbons à la fraise', 'bonbons au citron', 'bonbons à la menthe'] },
{ debut: (n) => `Un jeu est composé de cartes « question », de cartes « défi » et de $${n}$ cartes « bonus ». On tire une carte au hasard.`, p: ['de tirer une carte « question »', 'de tirer une carte « défi »', 'de tirer une carte « bonus »'], q: ['Combien de cartes y a-t-il en tout dans ce jeu ?', 'Combien de cartes « question » y a-t-il dans ce jeu ?'], tout: 'cartes', n: ['cartes « question »', 'cartes « défi »', 'cartes « bonus »'] }
];
const STANDS = [
['la somme des deux dés est au moins égale à $10$', '$3$ pour la somme $10$, $2$ pour la somme $11$ et $1$ pour la somme $12$', 6, 4, [5, 6]],
['la somme des deux dés est au moins égale à $9$', '$4$ pour la somme $9$, $3$ pour $10$, $2$ pour $11$ et $1$ pour $12$', 10, 6, [5, 6]],
['la somme des deux dés est égale à $7$', '$1$ et $6$, $2$ et $5$, $3$ et $4$, chacun dans les deux ordres', 6, 3, [3, 4]],
['la somme des deux dés est au moins égale à $11$', '$2$ pour la somme $11$ et $1$ pour la somme $12$', 3, 2, [5, 6]],
['les deux dés donnent chacun un nombre pair', '$3$ nombres pairs pour chaque dé, donc $3 \\times 3$ cases', 9, 6, [2, 4]],
['les deux dés donnent chacun un nombre strictement supérieur à $4$', '$5$ ou $6$ pour chaque dé, donc $2 \\times 2$ cases', 4, 3, [5, 6]]
];
const AU_MOINS = [
() => { const r = rnd(2, 4), b = rnd(3, 5), t = r + b, n = b * (b - 1), d = t * (t - 1); return [`Une urne contient $${r}$ boules rouges et $${b}$ boules bleues. On tire deux boules l'une après l'autre, sans remettre la première.`, 'd\'obtenir au moins une boule rouge', 'obtenir deux boules bleues', `$${t}$ choix pour la première boule, puis $${t - 1}$ pour la seconde, soit $${t} \\times ${t - 1} = ${d}$ tirages équiprobables`, `Parmi ces $${d}$ tirages, $${b} \\times ${b - 1} = ${n}$ donnent deux boules bleues.`, n, d]; },
() => { const [quoi, k] = pick([['multiple de $3$', 4], ['nombre premier', 3], ['nombre strictement supérieur à $4$', 4], ['diviseur de $6$', 2]]); return ['On lance deux dés équilibrés.', `d'obtenir au moins un ${quoi}`, `n'obtenir aucun ${quoi}`, 'le tableau à double entrée a $6 \\times 6 = 36$ cases équiprobables', `Parmi ces $36$ résultats, $${k} \\times ${k} = ${k * k}$ ne contiennent aucun ${quoi}.`, k * k, 36]; },
() => { const s = rnd(4, 7), g = rnd(1, 2), p = s - g; return [`Une roue a $${s}$ secteurs de même taille, dont $${g}$ ${pl(g, 'gagnant')}. On la fait tourner deux fois.`, 'de gagner au moins une fois', 'perdre les deux fois', `$${s}$ secteurs au premier tour, $${s}$ au second, soit $${s} \\times ${s} = ${s * s}$ résultats équiprobables`, `Parmi ces $${s * s}$ résultats, $${p} \\times ${p} = ${p * p}$ sont perdants les deux fois.`, p * p, s * s]; },
() => { const c = rnd(1, 9); return ['Un coffre s\'ouvre avec un code de deux chiffres, choisis au hasard entre $0$ et $9$.', `que le code contienne au moins un $${c}$`, `le code ne contient aucun $${c}$`, '$10$ choix pour chaque chiffre, soit $10 \\times 10 = 100$ codes équiprobables', `Parmi ces $100$ codes, $9 \\times 9 = 81$ ne contiennent aucun $${c}$.`, 81, 100]; }
];
const REPETES = [
() => ['On lance plusieurs fois une pièce équilibrée.', 'Combien de lancers faut-il, au minimum, pour que la probabilité d\'obtenir au moins une fois pile', 'n\'obtenir aucun pile', 'sans pile', 'un lancer', 2],
(d) => [`Une roue a $${d}$ secteurs de même taille, dont un seul gagnant. On la fait tourner plusieurs fois.`, 'Combien de tours faut-il, au minimum, pour que la probabilité de gagner au moins une fois', 'ne jamais gagner', 'sans secteur gagnant', 'un tour', d],
(d) => [`À un quiz, chaque question propose $${d}$ réponses, dont une seule est juste. ${prenom().nom} répond au hasard.`, 'Combien de questions faut-il, au minimum, pour que la probabilité d\'avoir au moins une réponse juste', 'n\'avoir aucune réponse juste', 'sans réponse juste', 'une question', d],
() => ['On lance plusieurs fois un dé équilibré.', 'Combien de lancers faut-il, au minimum, pour que la probabilité d\'obtenir au moins un $6$', 'n\'obtenir aucun $6$', 'sans $6$', 'un lancer', 6]
];
const valeur = (t) => { const [a, b = 1] = String(t).replace(',', '.').split('/'); return a / b; };
const juste = (a, bon) => Math.abs(valeur(a) - valeur(bon)) < 0.5001 * 10 ** -(String(a).split(',')[1] || '000000000').length;
const d4 = (x) => rep(+x.toFixed(4));
const pourcent = (n, d) => { const p = 100 * n / d; return new RegExp(`^ *(${[p, 10 * p].map((x) => Math.round(x)).concat(Math.floor(10 * p)).map((x, i) => String(i ? x / 10 : x).replace('.', '[.,]')).join('|')}) *%`); };
const POURCENT = 'C\'est la bonne valeur, écrite en pourcentage. On attend ici une fraction irréductible : elle est toujours exacte, alors qu\'un pourcentage est parfois arrondi.';
const SEUL = 'C\'est la probabilité pour **un seul** essai. Ici, il y en a deux : imagine un tableau à double entrée et compte ses cases.';
const AJOUT = 'C\'est ce qu\'on obtient en additionnant les probabilités des deux essais. Or réussir les deux est plus rare que réussir un seul.';
const AVEC = 'C\'est le résultat d\'un tirage **avec** remise. Ici, la première boule n\'est pas remise : elle ne peut pas sortir deux fois.';
const SANS_REMISE = 'C\'est le résultat d\'un tirage **sans** remise. Relis l\'énoncé : ici, on remet ce que l\'on a tiré avant de recommencer.';
const UN_ORDRE = 'Tu n\'as peut-être compté qu\'un seul ordre. « Rouge puis verte » et « verte puis rouge » sont deux cas différents, et les deux conviennent.';
const MOITIE = 'Même couleur ou couleurs différentes : cela fait deux cas, mais ils n\'ont pas la même chance. Compte les cases du tableau.';
const PAIRES = (a, b) => `Tu as peut-être compté une seule fois « $${a}$ et $${b}$ » et « $${b}$ et $${a}$ ». Chaque dé a sa place : ce sont deux cases différentes.`;
const CASES = 'Tu as peut-être ajouté le nombre de lignes et le nombre de colonnes. Pour compter toutes les cases du tableau, il faut les multiplier.';
const borne = (t, c, n) => { const k = (t.match(/\d+/g) || []).pop(); return /ou égal/.test(t) ? [[rep(c - 1, n), `« Ou égal » veut dire que le nombre $${k}$ lui-même convient. Refais la liste de ce qui convient.`]] : /strictement/.test(t) ? [[rep(c + 1, n), `« Strictement » veut dire que le nombre $${k}$ lui-même ne convient pas. Refais la liste de ce qui convient.`]] : []; };
const premiers = (c, n) => [[rep(c + 1, n), 'Tu as peut-être compté $1$. Il n\'est pas premier : il n\'a qu\'un seul diviseur. Vérifie aussi les autres nombres impairs.'], [rep(c - 1, n), 'Il manque peut-être un nombre premier. Il y en a un qui est pair : y as-tu pensé ?']];
const faces = (s) => {
const t = s.match(/d'obtenir (?:« \w+ » ET )?(.*?) \?/)[1], k = +(t.match(/\d/) || [])[0], non = /n'est pas|différent/.test(t);
const f = /multiple/.test(t) ? (x) => x % k === 0 : /diviseur/.test(t) ? (x) => k % x === 0 : /pair/.test(t) ? (x) => (x % 2 === 0) !== /impair/.test(t) : /premier/.test(t) ? (x) => [2, 3, 5].includes(x)
: /supérieur ou/.test(t) ? (x) => x >= k : /inférieur ou/.test(t) ? (x) => x <= k : /supérieur/.test(t) ? (x) => x > k : /inférieur/.test(t) ? (x) => x < k : (x) => x === k;
return [t, DES.filter((x) => f(x) !== non).length];
};
const comptees = (s, n, k) => { const signe = s.match(/dé<\/span>\s*<span>([<=>]|&[lg]t;)</)[1]; return /=/.test(signe) ? 1 : /<|l/.test(signe) ? k - 1 : n - k; };
const frequence = (t, e, c, n, mot) => [[[rep(c, n), ...[2, 3, 4].map((d) => rep(+(c / n).toFixed(d)))], `C'est la probabilité. La fréquence se calcule avec les résultats de la simulation : le nombre de succès, divisé par le nombre de ${mot}.`],
[rep(e), `C'est le nombre de succès. Pour la fréquence, divise-le par le nombre total de ${mot}.`], [d4(1 - e / t), 'C\'est la fréquence de l\'événement contraire. Relis ce que l\'on demande de compter.']];
const FAUTES = [
[/tirer une lettre/, (N, s) => {
const L = [...s.match(/\*\*([A-Z]+)/)[1]], v = /une voyelle/.test(s), bon = (l) => l.filter((c) => 'AEIOUY'.includes(c) === v).length, D = [...new Set(L)];
return [[[rep(bon(D), D.length), rep(bon(D), L.length)], 'Chaque lettre du mot a sa carte : une lettre écrite deux fois dans le mot est sur deux cartes. Compte toutes les cartes.'],
[rep(v ? 6 : 20, 26), 'C\'est la part de ces lettres dans l\'alphabet. Ici, on tire une carte parmi celles du mot, et non parmi $26$ lettres.'], ...comptage(bon(L), L.length)];
}],
[/roue de loterie/, (N, s) => {
const n = N[0], k = N[N.length - 1], t = s.split('**')[1], c = Array.from({ length: n }, (_, i) => i + 1).filter((x) => (/multiple/.test(t) ? x % k === 0 : /premier/.test(t) ? [2, 3, 5, 7, 11, 13, 17, 19].includes(x) : x > k)).length;
return [...(/multiple/.test(t) ? [[rep(1, k), `Un nombre sur $${k}$ est multiple de $${k}$, mais les numéros s'arrêtent à $${n}$ : écris la liste des multiples et compte-les.`]] : /premier/.test(t) ? premiers(c, n) : borne(t, c, n)), ...comptage(c, n)];
}],
[/irage dans une urne/, (N, s) => {
const B = [...s.matchAll(/(\d+)\$? boules (?!au)([a-z]+)/g)], c = s.match(/tirer une boule ([a-z]+)/)[1], k = +B.find((b) => b[2] === `${c}s`)[1];
return [[rep(1, B.length), `Il y a $${B.length}$ couleurs, mais elles n'ont pas toutes la même chance. Ce sont les **boules** qu'il faut compter.`], ...comptage(k, B.reduce((x, b) => x + +b[1], 0))];
}],
[/^(Probabilité de l'é|É)vénement contraire$/, ([n, k]) => (k ? [[rep(k, n), 'C\'est la probabilité de tirer une boule gagnante. On cherche celle de tirer une boule **perdante**.'], ...comptage(n - k, n)]
: [[rep(n), 'C\'est la probabilité donnée dans l\'énoncé. On cherche celle de l\'événement contraire : que vaut la somme des deux ?'], ...(n > 0.1 ? [[d4(1.1 - n), 'Vérifie ta soustraction : ajoute ta réponse à la probabilité de l\'énoncé. La somme doit être égale à $1$.']] : [])])],
[/dé à 6 faces|de dé équilibré/i, (N, s) => { const [t, c] = faces(s); return [...borne(t, c, 6), ...(/premier/.test(t) ? premiers(c, 6) : []), ...(c > 1 ? [['1/6', 'C\'est la probabilité d\'un seul numéro. Ici, plusieurs numéros conviennent : lesquels ?']] : []), ...comptage(c, 6)]; }],
[/imulation au tableur/, (N) => { const [t, a, b, , e] = N.slice(-6); return frequence(t, e, 1, b - a + 1, 'cellules'); }],
[/^Probabilité manquante/, ([r, b]) => {
const dix = (x) => Number.isInteger(+(10 * x).toFixed(6)), court = dix(r) ? r : b;
return [[d4(r + b), 'C\'est la probabilité de tirer une rouge **ou** une bleue. Que vaut la somme des probabilités des trois couleurs ?'], ...[[r, 'rouge', 'bleue'], [b, 'bleue', 'rouge']].map(([p, x, y]) => [d4(1 - p), `Tu n'as retiré que la probabilité de la boule ${x}. Il faut aussi retirer celle de la boule ${y}.`]),
...(dix(r) !== dix(b) ? [[d4(1 - r - b + 0.9 * court), `Vérifie ton addition : $${nb(court)}$, c'est aussi $${nb(court)}0$. Ajoute les dixièmes aux dixièmes et les centièmes aux centièmes.`]] : []), [['1/3', '0,33'], 'Il y a trois couleurs, mais rien ne dit qu\'elles ont la même chance. Utilise les deux probabilités données.']];
}],
[/^Corriger l'erreur/, ([n, r], s, q, o) => {
const fin = s.split('**Ligne 3**')[1].split('Ce travail')[0];
return [[rep(2 * r, n), AJOUT], [rep(...(o.fractions(fin).pop() || [o.nombres(fin).pop(), 1])), 'C\'est le résultat du travail proposé, et il est faux. Vérifie chaque ligne avec un tableau à double entrée.'], [rep(r, n), SEUL], [rep(r * (r - 1), n * (n - 1)), SANS_REMISE], ...comptage(r * r, n * n)];
}],
[/^Trouver l'erreur/, (N, s, q) => ['1', '2', '3'].map((i) => [i, i < q.answer ? `La ligne $${i}$ est juste : refais son calcul pour t'en convaincre, puis vérifie les suivantes.` : 'On cherche la **première** ligne fausse. Relis depuis le début : dessine le tableau à double entrée et compte ses cases.'])],
[/prévoir un résultat/, ([N], s) => {
const n = /dé équ/.test(s) ? 6 : /pièce/.test(s) ? 2 : +s.match(/à (\d+) secteurs/)[1];
return [[[rep(1, n), d4(1 / n)], `C'est la probabilité de réussir en **un** essai. Combien de succès cela représente-t-il sur $${nb(N)}$ essais ?`], [rep(N - N / n), 'C\'est le nombre d\'échecs que l\'on peut attendre. On cherche le nombre de succès.'],
[rep(N / 2), 'Réussir ou échouer : cela fait deux issues, mais elles n\'ont pas la même chance. Quelle est la probabilité de réussir ?'], [rep(N * n), 'Il ne peut pas y avoir plus de succès que d\'essais. Quelle **part** des essais est réussie, environ ?']];
}],
[/^Retrouver une composition/, ([N, p, q]) => [[rep(N - N * p / q), 'C\'est le nombre de jetons noirs. On cherche le nombre de jetons rouges.'], [rep(N / q), `C'est $${fr(1, q)}$ du total. Regarde le numérateur de la probabilité donnée.`], [rep(p), `La probabilité $${fr(p, q)}$ est une proportion : $${p}$ sur $${q}$. Quelle part des $${N}$ jetons représente-t-elle ?`]]],
[/^Simulation avec Scratch : f/, (N, s) => { const [t, , n, , , e, k] = N.slice(-7); return frequence(t, e, comptees(s, n, k), n, 'lancers'); }],
[/^Simulation avec Scratch : p/, (N, s) => {
const n = N[0], k = N[N.length - 2], c = comptees(s, n, k);
return [[rep(c + 1, n), `Vérifie le cas où le dé donne $${k}$ : la condition est-elle vraie ? Fais la liste des nombres qui font augmenter le compteur.`], [rep(c, 6), `Lis bien le script : ce dé n'a pas $6$ faces, mais $${n}$. Combien de nombres font augmenter le compteur ?`], ...comptage(c, n)];
}],
[/^Tableau à double entrée/, (N, s) => {
const a = N[0], b = N[a + 1], t = s.split('**')[1], k = +(t.match(/\d+/) || [])[0], V = N.slice(1, a + 1).flatMap((x) => N.slice(a + 2, a + b + 2).map((y) => (/somme/.test(t) ? x + y : x * y)));
const ok = /pair/.test(t) ? (v) => v % 2 === 0 : /sup/.test(t) ? (v) => v >= k : (v) => v === k, c = V.filter(ok).length, D = [...new Set(V)];
return [...(/sup/.test(t) ? [[rep(V.filter((v) => v > k).length, V.length), `« Ou égal » : les cases où l'on trouve $${k}$ conviennent aussi. Recompte les cases favorables.`]] : []),
[rep(D.filter(ok).length, D.length), 'Un même résultat peut être écrit dans plusieurs cases. Ce sont les **cases** qui ont la même chance : compte-les toutes.'], [rep(c, a + b), CASES], ...comptage(c, V.length)];
}],
[/^Une pièce et un dé/, (N, s) => { const [t, c] = faces(s); return [[rep(c, 6), 'C\'est la probabilité pour le dé seul. Il faut aussi que la pièce tombe du bon côté.'], [rep(c + 3, 6), AJOUT], [rep(c, 8), CASES], ...borne(t, c, 12), ...comptage(c, 12)]; }],
[/^Deux dés : probabilité d'une somme/, (N) => {
const n = N[0], k = N[N.length - 1], c = n - Math.abs(k - n - 1), u = Math.ceil(c / 2), petit = Math.max(1, k - n);
return [[rep(1, 2 * n - 1), `Il y a $${2 * n - 1}$ sommes possibles, mais elles n'ont pas toutes la même chance. Ce sont les **cases** du tableau qu'il faut compter.`], [[rep(u, n * n), rep(u, n * (n + 1) / 2)], PAIRES(petit, k - petit)], [rep(c, 2 * n), CASES], ...comptage(c, n * n)];
}],
[/^Deux dés : obtenir un double/, ([n], s) => {
const c = /ne pas/.test(s) ? n * n - n : /pairs/.test(s) ? n / 2 : n;
return [[rep(1, n * n), 'C\'est la probabilité d\'**une seule** case du tableau, par exemple celle du double $1$. Compte toutes les cases qui conviennent.'], [rep(1, n), 'C\'est la probabilité d\'obtenir un double, quel qu\'il soit. Relis la question.'], ...(c > n ? [] : [[rep(c, 2 * n), CASES]]), ...comptage(c, n * n)];
}],
[/avec remise : tableau/, ([r, v, n], s) => { const [x, y] = /rouges consécutives/.test(s) ? [r, v] : [v, r]; return [[rep(x, n), SEUL], [rep(2 * x, n), AJOUT], [rep(x * (x - 1), n * (n - 1)), SANS_REMISE], [rep(y * y, n * n), 'C\'est la probabilité de tirer deux billes de l\'autre couleur. Relis la question.'], ...comptage(x * x, n * n)]; }],
[/avec remise : deux/, ([r, v, n]) => [[rep(r * v, n * n), UN_ORDRE], [rep(2 * r * v, n * (n - 1)), SANS_REMISE], ['1/2', MOITIE], ...comptage(2 * r * v, n * n)]],
[/SANS remise \(D/, ([r, , n]) => [[rep(r * r, n * n), AVEC], [rep(r, n), SEUL], [rep(2 * r, n), AJOUT], [rep(r * (r - 1), n * n), 'Une boule ne peut pas sortir deux fois : certaines cases du tableau sont impossibles. Lesquelles faut-il barrer ?'], ...comptage(r * (r - 1), n * (n - 1))]],
[/SANS remise \(C/, ([r, v, n]) => [[rep(2 * r * v, n * n), AVEC], [rep(r * v, n * (n - 1)), UN_ORDRE], ['1/2', MOITIE], ...comptage(2 * r * v, n * (n - 1))]],
[/SANS remise \(M/, ([r, v, n]) => [[rep(r * r + v * v, n * n), AVEC], [[r, v].map((x) => rep(x * (x - 1), n * (n - 1))), 'C\'est la probabilité pour une seule des deux couleurs. Deux rouges conviennent, et deux vertes aussi.'], ['1/2', MOITIE], ...comptage(r * (r - 1) + v * (v - 1), n * (n - 1))]],
[/gagner à un jeu de dés/, (N, s) => {
const k = N[N.length - 1], f = /somme/.test(s) ? ([a, b]) => a + b : ([a, b]) => a * b, combien = (g) => COUPLES.filter(g).length, u = combien((x) => f(x) >= k && x[0] <= x[1]);
return [[rep(combien((x) => f(x) > k), 36), `« Ou égal » : on gagne aussi avec exactement $${k}$. Recompte les cases favorables.`], [[rep(u, 36), rep(u, 21)], PAIRES(5, 6)], ...comptage(combien((x) => f(x) >= k), 36)];
}],
[/au moins une fois|Au moins un Pile/, ([n], s) => {
const D = 2 ** n, c = s.match(/une fois (?:« )?(\w+)/)[1].toLowerCase();
return [[rep(n, D), `C'est la probabilité d'obtenir ${c} **une seule** fois. « Au moins une fois », c'est une fois ou plus.`], [rep(1, D), `C'est la probabilité d'une seule suite de résultats. Combien de suites contiennent au moins un ${c} ?`],
['1/2', `C'est la probabilité pour un seul lancer. Avec plusieurs lancers, a-t-on plus ou moins de chances d'obtenir au moins un ${c} ?`], [rep(n, n + 1), `Zéro ${c}, un seul, deux… : ces cas n'ont pas tous la même chance. Compte plutôt les suites de résultats.`]];
}],
[/obtenir au moins une rouge/, ([r, v]) => {
const T = r + v, plus = '« Au moins une », c\'est une **ou** deux.';
return [[rep(r * r, T * T), `C'est la probabilité d'obtenir deux rouges. ${plus}`], [rep(2 * r * v, T * T), `C'est la probabilité d'obtenir une seule rouge. ${plus}`], [rep(r, T), SEUL], [rep(2 * r, T), 'C\'est ce qu\'on obtient en additionnant les probabilités des deux tirages. Mais les tirages de deux rouges sont alors comptés deux fois.'],
[rep(T * (T - 1) - v * (v - 1), T * (T - 1)), SANS_REMISE], ...comptage(T * T - v * v, T * T)];
}],
[/modifier une urne/, ([r, v, p, q], s, x) => {
const fixe = p * (r + v) / q - r;
return [[rep(r + +x.answer), 'C\'est le nombre de boules rouges **après** l\'ajout. On demande combien il faut en ajouter.'], ...(fixe > 0 ? [[d4(fixe), 'As-tu gardé le même nombre total de boules ? Quand on ajoute des boules rouges, ce total augmente aussi.']] : []),
[/^\d+$/, 'Vérifie ta réponse : ajoute ces boules rouges dans l\'urne, puis calcule la nouvelle probabilité. Le nombre total de boules change aussi.']];
}],
[/^Deux lancers/, () => [['1/2', SEUL], ['1/3', 'Deux piles, deux faces, un de chaque : ces trois cas n\'ont pas la même chance. Compte les cases du tableau.'], ['1', AJOUT], ['3/4', CONTRAIRE]]]
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_Org4(q, o) {
const [, erreurs] = (!q.fautes && FAUTES.find(([titre]) => titre.test(q.title))) || [], vus = [], [, n, d] = String(q.answer).match(/^(\d+)\/(\d+)$/) || [];
const garde = (a) => !juste(a, q.answer) && !vus.includes(valeur(a)) && vus.push(valeur(a));
const l = erreurs ? erreurs(o.nombres(q.statement), q.statement, q, o).map(([a, m]) => ({ a: [].concat(a).filter(garde), m })).filter((f) => f.a.length) : [];
return d ? [...l, { a: pourcent(n, d), m: POURCENT }] : l;
},
familles_Org4() {
return {
1: [
() => {
const K = tire(['B', 'O', 'R', 'V'], 3), N = melange(pick([[1, 3, 4], [1, 2, 5], [2, 3, 4], [1, 3, 5], [1, 4, 5], [1, 3, 6], [2, 3, 7], [3, 4, 5], [1, 4, 7], [1, 5, 6]])), n = N[0] + N[1] + N[2];
const i = cherche(() => rnd(0, 2), (k) => N[k] * 2 !== n && N[k] * 3 !== n), [x, y, z] = [0, 1, 2].map((k) => (i + k) % 3), c = K.map((k) => TEINTES[k]), forme = rnd(0, 2), k = forme ? n - N[x] : N[x];
const dit = [`désigne un secteur ${c[x][0]}`, `ne désigne pas un secteur ${c[x][0]}`, `désigne un secteur ${c[y][0]} ou ${c[z][0]}`][forme], des = (j) => `$${N[j]}$ ${pl(N[j], 'secteur', 'secteurs')} ${c[j][N[j] > 1 ? 1 : 0]}`;
return exo({
title: 'Lire une roue coloriée', skill: 'Calculer une probabilité sur une roue',
statement: `On fait tourner cette roue. Ses secteurs ont tous la même taille (${K.slice().sort().map((s) => `${s} :\u00a0${TEINTES[s][0]}`).join(', ')}).${roue(melange(K.flatMap((s, j) => Array(N[j]).fill(s))))}**Quelle est la probabilité que la flèche ${dit} ?**${IRR}`,
answer: rep(k, n),
hint1: 'Les secteurs ont la même taille : ils ont tous la même chance d\'être désignés. Combien y en a-t-il en tout ?',
hint2: `${[`Compte les secteurs ${c[x][1]}`, `Compte tous les secteurs qui ne sont pas ${c[x][1]}`, `Compte ensemble les secteurs ${c[y][1]} et les secteurs ${c[z][1]}`][forme]}, puis divise par $${n}$, le nombre total de secteurs.`,
solution: `La roue compte $${n}$ secteurs de même taille : ce sont $${n}$ issues équiprobables.\n\n${[`On compte ${des(x)}.`, `On compte ${des(x)}, donc $${n} - ${N[x]} = ${k}$ secteurs d'une autre couleur.`, `On compte ${des(y)} et ${des(z)} : $${N[y]} + ${N[z]} = ${k}$ secteurs conviennent.`][forme]}\n\n$$P = ${quo(k, n)}$$\n\nLa probabilité que la flèche ${dit} est $${fr(k, n)}$.`,
fautes: F([[rep(forme ? 2 : 1, 3), 'Les couleurs n\'occupent pas toutes la même place : ce sont les **secteurs** qui ont la même chance. Compte-les, puis divise par leur nombre total.'],
...(forme === 2 ? [[y, z], [z, y]].map(([u, v]) => [rep(N[u], n), `Tu n'as compté que les secteurs ${c[u][1]}. Un secteur ${c[v][0]} convient aussi.`]) : []), ...comptage(k, n)])
});
},
() => {
const S = pick(HASARDS), somme = rnd(0, 1), [n, k] = cherche(() => { const t = pick(S.N); return [t, rnd(Math.ceil(t * 0.14), Math.floor(t * 0.82))]; }, ([t, j]) => Number.isInteger(100 * j / t) && ![t, 2 * t, 3 * t].includes(4 * j) && !(t === 25 && j === 20));
const p = 100 * k / n, total = somme ? `Il y a $${k} + ${n - k} = ${n}$ ${S.tout} en tout` : `Il y a $${n}$ ${S.tout} en tout`;
return exo({
title: 'Écrire une probabilité en pourcentage', skill: 'Passer d\'une écriture à une autre',
statement: `${somme ? S.deux(k, n - k) : S.un(k, n)} ${S.puis}\n\n**Quelle est, en pourcentage, la probabilité ${S.que} ?**\n\n*Écrire seulement le nombre, sans le symbole %.*`,
answer: rep(p),
hint1: `Écris d'abord la probabilité sous forme de fraction. Que faut-il mettre au dénominateur ?`,
hint2: `La probabilité est $${frac(k, n)}$. ${n === 40 ? 'Simplifie cette fraction, puis cherche' : 'Cherche'} la fraction égale de dénominateur $100$.`,
solution: `${total}, et ${S.chance}.\n\n$$P = ${frac(k, n)}${n === 40 ? ` = ${frac(k / 2, 20)}` : ''} = ${frac(p, 100)}$$\n\nLa probabilité ${S.que} est de $${nb(p)}\\,\\%$.`,
fautes: F([[rep(k / n), 'C\'est bien la probabilité, mais elle n\'est pas écrite en pourcentage. Cherche combien cela représente **pour cent**.'], [rep(100 - p), CONTRAIRE], [rep(k), NOMBRE],
[[...new Set([0, 1, 2].map((d) => rep(+(100 * k / (n - k)).toFixed(d))))], RESTE]])
});
},
() => {
const [exp, E, bon, dit, faux] = pick(CONTRAIRES)();
return qcm({
title: 'Choisir l\'événement contraire', skill: 'Reconnaître deux événements contraires',
statement: `${exp} On considère l'événement E : « ${E} ».\n\n**Quel est l'événement contraire de E ?**`,
bon, faux: melange(faux),
hint1: 'Le contraire de E se produit exactement quand E ne se produit pas. Cherche une issue où E ne se produit pas.',
hint2: 'Pour chaque choix, cherche une issue où les deux événements se produisent, ou une issue où aucun des deux ne se produit. Si tu en trouves une, ce n\'est pas le contraire.',
solution: `${dit}\n\nLe contraire de E est donc l'événement « ${bon} ».`
});
},
() => {
const J = tire(['la roue', 'les cartes', 'les jetons', 'les dés'], 3), but = rnd(0, 2), dec = (x) => Math.round(1000 * x) / 1000, egal = (x) => (Math.abs(x - dec(x)) < 1e-9 ? '=' : '\\approx');
const [d, p, [a, b]] = cherche(() => { const u = pick([0.3, 0.4, 0.6, 0.7]); return [u, Math.round(100 * u) + rnd(-7, 7), pick([[1, 3], [3, 8], [2, 5], [5, 8], [2, 3], [3, 5], [7, 20], [9, 20], [11, 20], [13, 20]])]; },
([u, v, [x, y]]) => { const V = [x / y, v / 100, u], M = Math.max(...V); return v % 5 !== 0 && V[but] === M && V.every((w, i) => V.every((t, j) => i === j || Math.abs(w - t) > 0.009)) && M - Math.min(...V) < 0.09; });
const V = [a / b, p / 100, d], ecrit = [`$${frac(a, b)}$`, `$${p}\\,\\%$`, `$${nb(d)}$`], rang = melange([0, 1, 2]), tri = [0, 1, 2].sort((i, j) => V[i] - V[j]), autres = 'Écris aussi les deux autres probabilités';
return qcm({
title: 'Quel jeu donne le plus de chances ?', skill: 'Comparer des probabilités',
statement: `À une fête, trois jeux de hasard affichent leur probabilité de gagner :\n\n${rang.map((i) => `- pour ${J[i]} : ${ecrit[i]}`).join('\n')}\n\n**À quel jeu a-t-on le plus de chances de gagner ?**`,
bon: J[but],
faux: [0, 1, 2].filter((i) => i !== but).map((i) => [J[i], [`$${frac(a, b)} ${egal(a / b)} ${nb(dec(a / b))}$. ${autres} sous forme décimale, puis compare les trois nombres.`, `$${p}\\,\\%$ s'écrit aussi $${nb(p / 100)}$. ${autres} sous forme décimale, puis compare les trois nombres.`, `$${nb(d)}$ s'écrit aussi $${Math.round(100 * d)}\\,\\%$. ${autres} en pourcentage, puis compare.`][i]]),
hint1: 'Une fraction, un pourcentage et un nombre décimal ne se comparent pas tels quels. Écris d\'abord les trois probabilités de la même façon.',
hint2: `Écris-les sous forme décimale : $${p}\\,\\%$ signifie $${p}$ pour $100$, et $${frac(a, b)}$ se calcule en divisant $${a}$ par $${b}$.`,
solution: `On écrit les trois probabilités sous forme décimale.\n\n${rang.map((i) => `- Pour ${J[i]} : ${[`$${frac(a, b)} ${egal(a / b)} ${nb(dec(a / b))}$`, `$${p}\\,\\% = ${nb(p / 100)}$`, `$${nb(d)}$`][i]}.`).join('\n')}\n\nOn compare : $${tri.map((i) => nb(dec(V[i]))).join(' < ')}$. C'est donc avec ${J[but]} qu'on a le plus de chances de gagner.`
});
}
],
2: [
() => {
const S = pick(TABLEAUX), t = pick(['case', 'case', 'ligne', 'colonne']), i = rnd(0, 1), j = rnd(0, 2);
const [M, tot] = cherche(() => { const T0 = pick([40, 50, 60, 80, 100, 120]), m = [0, 1].map(() => [0, 1, 2].map(() => rnd(3, 32))); return [m, m.flat().reduce((x, y) => x + y) === T0 ? T0 : 0]; }, ([m, x]) => x && new Set(m.flat()).size === 6 && 2 * (m[i][0] + m[i][1] + m[i][2]) !== x);
const lig = M[i].reduce((x, y) => x + y), col = M[0][j] + M[1][j], n = t === 'case' ? M[i][j] : t === 'ligne' ? lig : col, [enL, deL] = S.l[i], [enC, deC] = S.c[j];
const dit = `que ce soit un ${S.un} ${t === 'colonne' ? deC : t === 'ligne' ? deL : `${deL} ${deC}`}`, parmi = (quoi) => `Tu as divisé par le nombre ${S.des} de ${quoi}. On choisit parmi **tous** les ${S.un}s du tableau.`;
return exo({
title: 'Choisir au hasard dans un tableau d\'effectifs', skill: 'Lire un tableau pour calculer une probabilité',
statement: `${S.intro}${tableau([['', ...S.c.map((x) => x[0])], ...S.l.map((x, u) => [`**${x[0]}**`, ...M[u].map((v) => `$${v}$`)])])}On choisit un ${S.un} au hasard parmi tous ceux du tableau.\n\n**Quelle est la probabilité ${dit} ?**${IRR}`,
answer: rep(n, tot),
hint1: `On choisit parmi tous les ${S.un}s du tableau. Quel nombre faut-il mettre au dénominateur ?`,
hint2: `Il y a $${tot}$ ${S.un}s en tout. ${t === 'case' ? `Lis la case où la ligne « ${enL} » croise la colonne « ${enC} ».` : `Ajoute les nombres de la ${t} « ${t === 'ligne' ? enL : enC} ».`}`,
solution: `On compte tous les ${S.un}s, ligne par ligne :\n\n${M.map((x, u) => `- ${S.l[u][0]} : $${x.join(' + ')} = ${u === i ? lig : tot - lig}$`).join('\n')}\n\nEn tout : $${i ? tot - lig : lig} + ${i ? lig : tot - lig} = ${tot}$. Chacun a la même chance d'être choisi.\n\n${t === 'case' ? `La ligne « ${enL} » croise la colonne « ${enC} » dans la case $${n}$.` : `Dans la ${t} « ${t === 'ligne' ? enL : enC} », il y en a $${t === 'ligne' ? n : `${M[0][j]} + ${M[1][j]} = ${n}`}$.`}\n\n$$P = ${quo(n, tot)}$$\n\nLa probabilité ${dit} est $${fr(n, tot)}$.`,
fautes: F([...(t === 'case' ? [[rep(n, lig), parmi(`la ligne « ${enL} »`)], [rep(n, col), parmi(`la colonne « ${enC} »`)]]
: (t === 'ligne' ? M[i] : [M[0][j], M[1][j]]).map((v) => [rep(v, tot), `Tu n'as pris qu'une case. L'événement regroupe toute la ${t} « ${t === 'ligne' ? enL : enC} ».`])), ...comptage(n, tot)])
});
},
() => cherche(() => {
const n = rnd(1, 3), P = (l, m, v) => tire(l, m).map((f) => { const [t, p] = f(); return { t, p, v }; });
return multi({
titre: 'Toutes les issues ont-elles la même chance ?', competence: 'Reconnaître une situation d\'équiprobabilité',
sujet: 'La formule « nombre d\'issues favorables sur nombre d\'issues possibles » ne marche que si toutes les issues ont la même chance.', question: 'Dans quelles situations les issues citées ont-elles toutes la même chance ?',
propositions: [...P(EGALES, n, true), ...P(INEGALES, 4 - n, false)],
indice: 'Pour chaque situation, demande-toi si une issue peut s\'obtenir de plus de façons qu\'une autre.',
indice2: 'Compte les faces, les boules ou les cases qui donnent chaque issue. Quand il n\'y a rien à compter, rien ne dit que les chances sont égales.'
});
}, (q) => q.answer !== 'ACD'),
() => {
const [enonce, bon, dit, hint1, hint2, faux] = pick(PREVISIONS)();
return qcm({ title: 'Ce que le hasard permet de prévoir', skill: 'Distinguer fréquence et probabilité', statement: enonce, bon, faux: melange(faux), hint1, hint2, solution: `${dit}\n\nLa bonne réponse est donc : « ${bon} »` });
},
() => {
const S = pick(SANS), [A, B] = prenoms(2), i = rnd(0, 1), [a, b] = cherche(() => (S.rare ? [rnd(3, 6), rnd(7, 14)] : [rnd(3, 9), rnd(2, 9)]), ([x, y]) => x - 1 !== y && x !== y), n = i ? b : a - 1, t = a + b - 1, quoi = S.n[i];
const avant = 'C\'est la probabilité au **premier** tirage. Depuis, le contenu et le total ont changé.';
return exo({
title: 'Un second tirage, sans remettre', skill: 'Tenir compte du premier tirage',
statement: `${S.debut(a, b, A)} ${S.puis(B)}`.trim() + `\n\n**Quelle est la probabilité ${S.que(B, i)} ?**${IRR}`,
answer: rep(n, t),
hint1: `Le premier tirage a changé le contenu. Combien reste-t-il de ${S.tout}, et de quelle sorte ?`,
hint2: `Il reste $${t}$ ${S.tout}. Comme ${S.le}, combien reste-t-il de ${quoi} ?`,
solution: `Après le premier tirage, il reste $${a} - 1 = ${a - 1}$ ${S.n[0]} et $${b}$ ${S.n[1]}, soit $${a - 1} + ${b} = ${t}$ ${S.tout} en tout. Au second tirage, ces $${t}$ ${S.tout} ont la même chance.\n\n$$P = ${quo(n, t)}$$\n\nLa probabilité ${S.que(B, i)} est $${fr(n, t)}$.`,
fautes: F([[rep(i ? b : a, a + b), avant], ...(i ? [[rep(b - 1, t), `Tu as diminué le nombre de ${S.n[1]}. Or ${S.le} : ce nombre n'a pas changé.`]]
: [[rep(a, t), `Le total a bien diminué de $1$. Mais ${S.le} : le nombre de ${S.n[0]} a diminué, lui aussi.`], [rep(a - 1, a + b), `Tu as bien tenu compte du premier tirage pour les ${S.n[0]}. Mais le nombre **total** a changé, lui aussi.`]]), ...comptage(n, t)])
});
},
() => {
const L = pick(EVENEMENTS)(), [phrase, ok, vu] = pick(L), n = COUPLES.filter((c) => ok(...c)).length;
const faux = L.filter((e) => e[0] !== phrase).map(([p, f]) => { const [b, r] = pick(COUPLES.filter((c) => f(...c) !== ok(...c))); return [p, ok(b, r) ? `La case du $${b}$ bleu et du $${r}$ rouge est coloriée. Or, avec ces deux nombres, la phrase choisie est fausse.` : `Avec un $${b}$ bleu et un $${r}$ rouge, la phrase choisie est vraie. Or cette case n'est pas coloriée.`]; });
return qcm({
title: 'Reconnaître un événement dans un tableau', skill: 'Lire un tableau à double entrée',
statement: `On lance deux dés équilibrés, un bleu et un rouge. Dans ce tableau, on a colorié les cases qui réalisent un événement.${deuxDes(ok)}**Quel est cet événement ?**`,
bon: phrase, faux: melange(faux),
hint1: 'Chaque case est un résultat : la ligne donne le dé bleu, la colonne donne le dé rouge. Choisis une case coloriée et lis les deux nombres.',
hint2: 'Pour chaque phrase, vérifie deux choses : elle est vraie dans toutes les cases coloriées, et fausse dans toutes les cases blanches.',
solution: `${vu}\n\nL'événement est donc : « ${phrase} »\n\nLes $36$ cases sont équiprobables et $${n}$ sont coloriées : sa probabilité est $${quo(n, 36)}$.`
});
}
],
3: [
() => {
const n = pick([240, 300, 360, 420, 480]), f = rnd(1, 6), mu = n / 6, s = Math.sqrt(5 * n) / 6, serie = () => { let k = 0; for (let i = 0; i < n; i++) if (rnd(1, 6) === f) k++; return k; };
const V = cherche(() => Array.from({ length: 20 }, serie).sort((a, b) => a - b), (v) => v[0] < mu - 1.2 * s && v[19] > mu + 1.2 * s && Math.max(mu - v[0], v[19] - mu) < 2.8 * s), [m, M] = [V[0], V[19]];
const D = tire(OBSERVES, 3), i = rnd(0, 3), normaux = cherche(() => [0, 1, 2].map(() => rnd(m, M)), (l) => new Set(l).size === 3 && Math.max(...l.map((v) => Math.abs(v - mu))) > 1.1 * s && Math.abs(l[(i + 1) % 3] - mu) > 1.1 * s);
const vus = D.map(([k, c], j) => [j === i ? (rnd(0, 1) ? M : m - 2 * Math.round(3 * s)) + rnd(Math.ceil(2.2 * s), Math.floor(3.8 * s)) : normaux[j], c, k]), bords = [Math.min(m, ...vus.map((x) => x[0])), Math.max(M, ...vus.map((x) => x[0]))], quoi = `nombre de ${f} sur ${n} lancers`;
const non = 'Non, aucun des trois.', oui = (j) => `Oui, le dé ${D[j][0]}.`, choix = [0, 1, 2].filter((j) => j !== i).map((j) => [oui(j), `Ce dé a donné $${vus[j][0]}$ fois le $${f}$. Cherche ce nombre sur la droite : un dé équilibré peut-il donner un tel résultat par hasard ?`]);
return qcm({
title: 'Trouver un dé truqué grâce à une simulation', skill: 'Juger un résultat avec une simulation',
statement: `Un ordinateur a simulé $20$ séries de $${n}$ lancers d'un dé **équilibré**. Chaque point bleu donne le nombre de $${f}$ obtenus dans une série.${nuage(V, bords, quoi)}On lance ensuite trois vrais dés, $${n}$ fois chacun. Voici combien de fois ils ont donné $${f}$ :\n\n${vus.map(([v, , k]) => `- dé ${k} : $${v}$ fois`).join('\n')}\n\n**L'un de ces trois dés est-il sans doute truqué ?**`,
bon: i === 3 ? non : oui(i),
faux: i === 3 ? choix : [...choix, [non, 'Place les trois résultats sur la droite, l\'un après l\'autre. Sont-ils tous là où se trouvent les points bleus ?']],
hint1: 'Place le résultat de chaque dé sur la droite graduée. Est-il parmi les points bleus, ou loin d\'eux ?',
hint2: `Dans les simulations, un dé équilibré donne entre $${m}$ et $${M}$ fois le $${f}$. Compare les trois résultats à ces deux nombres.`,
solution: `Sur $${n}$ lancers, un dé équilibré donne environ $${n} \\div 6 = ${nb(mu)}$ fois le $${f}$. Mais ce nombre varie : dans les simulations, il va de $${m}$ à $${M}$.${nuage(V, bords, quoi, vus)}${i === 3 ? 'Les trois résultats sont dans la zone des points bleus : un dé équilibré peut très bien les donner. Rien ne permet de dire qu\'un de ces dés est truqué.' : `Le dé ${D[i][0]} a donné $${vus[i][0]}$ fois le $${f}$ : aucune simulation ne s'en approche. Il est **sans doute** truqué. Les deux autres sont dans la zone des points bleus : un dé équilibré peut très bien donner ces résultats.`}`
});
},
() => {
const N = pick([5, 6, 8, 10, 12]), k = cherche(() => rnd(1, N - 1), (x) => 2 * x !== N), p = k / N, d2 = (x) => Math.round(100 * x) / 100;
const H = cherche(() => { let r = 0, t = 0; return RELEVES.map((x) => { for (; t < x; t++) if (rnd(1, N) <= k) r++; return r / x; }); }, (h) => Math.abs(h[45] - p) < 0.011 && h.slice(22).every((v) => Math.abs(v - p) < 0.03) && Math.round(N * h[0]) !== k && Math.round(N * h[0]) !== N - k && h[0] < 0.95);
const f = d2(H[45]), dits = [0, 4, 9, 13, 21, 29, 37, 45];
return exo({
title: 'Estimer le contenu d\'une urne avec des fréquences', skill: 'Lire une fréquence qui se stabilise',
statement: `Une urne contient $${N}$ boules, rouges ou blanches. On tire une boule, on note sa couleur, on la remet, et on recommence $1\\,000$ fois. Cette courbe donne la fréquence des boules rouges au fil des tirages.${repere({ x: [0, 1000], y: [0, 1], pasX: 200, pasY: 0.1,
                dit: `Fréquence des boules rouges selon le nombre de tirages, de 0 à 1 000. ${dits.map((i) => `Après ${txt(RELEVES[i])} tirages : ${txt(d2(H[i]))}`).join('. ')}.`,
                plus: ({ X, Y }) => ligne(H.map((h, i) => [X(RELEVES[i]), Y(h)]), { c: C.rouge, w: 2.4 }) + T(X(0) + 10, Y(1) - 4, 'fréquence des rouges', { a: 'start', t: 13, h: 1 }) + T(X(1000) + 6, Y(0) + 34, 'nombre de tirages', { a: 'end', t: 13 }) })}**Combien de boules rouges l'urne contient-elle sans doute ?**`,
answer: rep(k), acceptedAnswers: ['boule', 'boules', 'boule rouge', 'boules rouges', 'rouge', 'rouges'].map((m) => `${k} ${m}`),
hint1: 'Au début, la fréquence varie beaucoup. Vers quelle valeur se stabilise-t-elle quand le nombre de tirages devient grand ?',
hint2: `Cette valeur est proche de la probabilité de tirer une rouge, c'est-à-dire du quotient « nombre de rouges sur $${N}$ ». Quel nombre entier de rouges convient le mieux ?`,
solution: `Après de nombreux tirages, la fréquence se stabilise autour de $${nb(f)}$. La probabilité de tirer une rouge est donc proche de ce nombre.\n\nSur $${N}$ boules, cela représente environ $${nb(f)} \\times ${N} = ${nb(f * N)}$ ${pl(f * N, 'boule rouge', 'boules rouges')}.${Math.abs(f * N - k) < 1e-9 ? '' : ' Or le nombre de boules est entier.'}\n\nL'urne contient donc sans doute $${k}$ ${pl(k, 'boule rouge', 'boules rouges')}.`,
fautes: F([[rep(N - k), 'C\'est le nombre de boules blanches. La courbe donne la fréquence des boules **rouges**.'], [rep(Math.round(N * H[0])), 'Tu as peut-être lu le début de la courbe. Après quelques tirages, la fréquence n\'est pas encore stable : lis la partie de droite.'],
[[rep(k, N), /^ *(?:0?[.,]\d+|\d+(?:[.,]\d+)? *%) *$/], `C'est une fréquence, et non un nombre de boules. Quelle part des $${N}$ boules représente-t-elle ?`],
[/^ *\d+ *$/, `Vérifie ta réponse : divise ce nombre de boules rouges par $${N}$, le nombre total de boules. Le résultat est-il proche de la hauteur de la courbe, à droite ?`]])
});
},
() => {
const { nom } = prenom(), [regle, [bon, ok], dit, L0] = pick(JEUX)(), code = (t) => `\`${t}\``, n = COUPLES.filter((c) => ok(...c)).length;
return qcm({
title: 'Compléter un script qui simule un jeu', skill: 'Traduire une règle de jeu par une condition',
statement: `On lance deux dés équilibrés. On gagne quand ${regle}. ${nom} simule $1\\,000$ parties avec ce script.${programme(['mettre [gagné] à 0', 'répéter 1000 fois', '    mettre [a] à (nombre aléatoire entre 1 et 6)', '    mettre [b] à (nombre aléatoire entre 1 et 6)', '    si (…) alors', '        ajouter 1 à [gagné]', 'dire (gagné)'], 'scratch')}**Quelle condition faut-il écrire à la place des points de suspension ?**`,
bon: code(bon),
faux: melange(L0).map(([t, g]) => { const [a, b] = pick(COUPLES.filter((c) => g(...c) !== ok(...c))); return [code(t), `Avec a $= ${a}$ et b $= ${b}$, cette condition est ${ok(a, b) ? 'fausse' : 'vraie'}. Pourtant, la partie est ${ok(a, b) ? 'gagnée' : 'perdue'}.`]; }),
hint1: 'Le compteur doit augmenter pour toutes les parties gagnées, et seulement pour elles. Invente une partie gagnée et une partie perdue.',
hint2: 'Remplace a et b par les nombres de tes deux parties dans chaque condition : est-elle vraie quand on gagne, et fausse quand on perd ?',
solution: `${dit}\n\nLa condition est donc :\n\n${code(bon)}\n\nParmi les $36$ résultats possibles, $${n}$ font gagner. Sur $1\\,000$ parties, le lutin doit donc dire un nombre proche de $${frac(n, 36)} \\times 1\\,000${Number.isInteger(1000 * n / 36) ? ' =' : ' \\approx'} ${Math.round(1000 * n / 36)}$.`
});
},
() => {
const S = pick(MELANGES), q = rnd(0, 1), [t, a, b, c] = cherche(() => { const n = pick([20, 30, 40, 50, 60, 70, 80, 90, 120]), x = pick([[1, 2], [1, 4], [2, 5], [1, 5], [3, 10], [3, 5]]), v = n * x[0] / x[1], w = n * rnd(3, 11) / 20; return [n, v, w, n - v - w]; },
([n, x, y, z]) => [x, y, z].every(Number.isInteger) && z >= 4 && z / n > 0.09 && z / n < 0.46 && new Set([x, y, z, n]).size === 4 && x !== y + z && ![x, 100 * z / n].includes(Math.round(z * n / (n - z))));
const pa = a / t, pb = b / t, pc = Math.round(100 * c / t) / 100, somme = Math.round(100 * (pa + pb)) / 100;
return exo({
title: 'Passer des probabilités aux effectifs', skill: 'Raisonner à partir d\'une probabilité',
statement: `${S.debut(c)} La probabilité ${S.p[0]} est $${fr(a, t)}$, celle ${S.p[1]} est $${nb(pb)}$.\n\n**${S.q[q]}**`,
answer: rep(q ? a : t), acceptedAnswers: [`${q ? a : t} ${S.tout}`, ...(q ? [`${a} ${S.n[0]}`] : [])],
hint1: 'La somme des probabilités de toutes les issues est égale à $1$. Quelle probabilité peux-tu en déduire ?',
hint2: `La probabilité ${S.p[2]} est $1 - ${nb(pa)} - ${nb(pb)}$. Les $${c}$ ${S.n[2]} représentent donc cette part du total.`,
solution: `Il n'y a que trois issues. La probabilité ${S.p[2]} est donc :\n\n$$1 - (${nb(pa)} + ${nb(pb)}) = 1 - ${nb(somme)} = ${nb(pc)}$$\n\nLes $${c}$ ${S.n[2]} représentent $${nb(100 * pc)}\\,\\%$ du total. Le nombre total de ${S.tout} multiplié par $${nb(pc)}$ est donc égal à $${c}$ : ce total est $${c} \\div ${nb(pc)} = ${t}$.\n\n${q ? `Le nombre de ${S.n[0]} est $${fr(a, t)} \\times ${t} = ${a}$.` : `Il y a $${t}$ ${S.tout} en tout.`}`,
fautes: F([[[rep(pc), ...((q ? [t, b] : [t, a]).includes(Math.round(100 * pc)) ? [] : [rep(100 * pc)])], `C'est la probabilité ${S.p[2]}. C'est aussi la part du total que représentent les $${c}$ ${S.n[2]} : quel est donc ce total ?`], ...(q ? [[rep(t), `C'est le nombre total de ${S.tout}. Relis la question : on cherche une partie de ce total.`], [rep(b), `C'est le nombre de ${S.n[1]}. Relis la question.`]] : [[rep(t - c), `C'est le nombre de ${S.n[0]} et de ${S.n[1]} réunies. Il manque les ${S.n[2]}.`.replace('réunies', S.tout === 'bonbons' ? 'réunis' : 'réunies')], [rep(a), `C'est seulement le nombre de ${S.n[0]}. On demande le nombre total.`]]),
[rep(+(c * pc).toFixed(4)), `Tu as pris une part de $${c}$. Mais $${c}$ est déjà une part du total : le total est plus grand.`], [[...new Set([0, 1, 2].map((d) => rep(+(c / somme).toFixed(d))))], `Tu as peut-être divisé par la probabilité des deux autres issues. Les $${c}$ ${S.n[2]} correspondent à la troisième.`]])
});
}
],
4: [
() => {
const total = (D) => D.reduce((x, y) => x + y), de = () => { const V = tire([1, 2, 3, 4, 5, 6, 7, 8, 9], rnd(2, 3)); return [0, 1, 2, 3, 4, 5].map((i) => V[i] || pick(V)).sort((x, y) => x - y); };
const bat = (R, B) => R.reduce((s, r) => s + B.filter((b) => b < r).length, 0), seuls = (D) => [...new Set(D)];
const [R, B] = cherche(() => [de(), de()], ([X, Y]) => total(X) === total(Y) && !X.some((x) => Y.includes(x)) && bat(X, Y) > 9 && bat(X, Y) < 27 && bat(X, Y) !== 18 && ![bat(X, Y), 18, 36 - bat(X, Y)].includes(36 * bat(seuls(X), seuls(Y)) / (seuls(X).length * seuls(Y).length)));
const n = bat(R, B), u = 36, L0 = seuls(R).map((r) => [r, R.filter((x) => x === r).length, B.filter((b) => b < r).length]), plein = L0.filter((l) => l[2]);
return exo({
title: 'Un duel entre deux dés inhabituels', skill: 'Dénombrer dans un tableau à double entrée',
statement: `Deux dés équilibrés ont des faces inhabituelles. Les voici, avec leurs six faces.${fig(`Faces du dé rouge : ${R.join(', ')}. Faces du dé bleu : ${B.join(', ')}.`, [['dé rouge', R, C.rouge], ['dé bleu', B, C.bleu]].map(([nom, D, c], i) => T(-14, 52 * i + 24, nom, { a: 'end', c }) + D.map((v, j) => rect(j * (u + 5), 52 * i, u, u, { fond: c, f: 0.15, c, w: 1.8 }) + T(j * (u + 5) + u / 2, 52 * i + 24, v, { t: 17, g: 700, c })).join('')).join(''))}Sur chaque dé, la somme des six nombres est $${total(R)}$. On lance les deux dés : celui qui donne le plus grand nombre gagne.\n\n**Quelle est la probabilité que le dé rouge gagne ?**${IRR}`,
answer: rep(n, 36),
hint1: 'Les six faces d\'un dé ont la même chance de sortir, même si elles portent le même nombre. Quel tableau peux-tu dresser ?',
hint2: 'Dresse un tableau à double entrée : six colonnes pour les faces du dé rouge, six lignes pour celles du dé bleu. Dans combien de cases le nombre rouge est-il le plus grand ?',
solution: `On dresse le tableau des faces : $6 \\times 6 = 36$ cases équiprobables. On colorie celles où le nombre rouge est le plus grand.${deuxDes((b, r) => r > b, 29, B, R)}${L0.map(([r, f, g]) => `- Le $${r}$ rouge est sur $${f}$ ${pl(f, 'face')}. ${g ? `Il bat $${g}$ ${pl(g, 'face bleue', 'faces bleues')} : $${f} \\times ${g} = ${f * g}$ ${pl(f * g, 'case')}.` : 'Il ne bat aucune face bleue.'}`).join('\n')}\n\n${plein.length > 1 ? `En tout, $${plein.map((l) => l[1] * l[2]).join(' + ')} = ${n}$ cases conviennent.` : `En tout, $${n}$ cases conviennent.`}\n\n$$P = ${quo(n, 36)}$$\n\nLa probabilité que le dé rouge gagne est $${fr(n, 36)}$. Les deux dés ont la même somme, mais le duel n'est pas équitable.`,
fautes: F([['1/2', 'Les deux dés ont la même somme, mais cela ne rend pas le duel équitable. Compte les cas où le nombre rouge est le plus grand.'], [rep(36 - n, 36), 'C\'est la probabilité que le dé **bleu** gagne. Relis la question.'],
[rep(bat(seuls(R), seuls(B)), seuls(R).length * seuls(B).length), 'C\'est ce qu\'on obtient en comptant chaque nombre une seule fois. Or un nombre écrit sur plusieurs faces a plus de chances de sortir.'], [rep(n), NOMBRE]])
});
},
() => {
const [regle, dit, k, oubli, paire] = pick(STANDS), compte = (x, y, z) => { const n = z * k / 36; return [z * x - n * y, z * x, n * y, n, z * x - y, z * x - z * oubli / 36 * y, z]; };
const [m, lot, N] = cherche(() => [rnd(1, 3), rnd(3, 25), 36 * rnd(2, 10)], (t) => { const V = compte(...t), part = V[2] / V[1]; return t[1] >= 2.5 * t[0] && part > 0.4 && part < 0.85 && V[0] >= 40 && new Set(V).size === 7; }), [gain, , , g, unLot, unSens] = compte(m, lot, N);
return exo({
title: 'Prévoir le bénéfice d\'un stand', skill: 'Utiliser une probabilité pour prévoir',
statement: `À une kermesse, une partie coûte $${m}$ €. Le joueur lance deux dés équilibrés. Si ${regle}, il reçoit un lot. Chaque lot a coûté $${lot}$ € aux organisateurs, qui prévoient $${N}$ parties.\n\n**Quel bénéfice, en euros, peuvent-ils prévoir ?**`,
answer: rep(gain),
hint1: 'Le bénéfice, c\'est l\'argent des joueurs moins le prix des lots distribués. Combien de lots faut-il prévoir ?',
hint2: `Calcule la probabilité de gagner avec les $36$ cases du tableau de deux dés, puis multiplie-la par $${N}$ pour prévoir le nombre de lots.`,
solution: `**Probabilité de gagner.** Le tableau de deux dés a $36$ cases équiprobables. On compte les cases gagnantes : ${dit}. Cela fait $${k}$ cases : $P = ${quo(k, 36)}$.\n\n**Nombre de lots.** Sur $${N}$ parties, on prévoit environ $${fr(k, 36)} \\times ${N} = ${g}$ lots.\n\n**Bénéfice.** Les joueurs paient $${N} \\times ${m} = ${nb(N * m)}$ €. Les lots coûtent $${g} \\times ${lot} = ${nb(g * lot)}$ €.\n\n$$${nb(N * m)} - ${nb(g * lot)} = ${nb(gain)}$$\n\nOn peut prévoir un bénéfice d'environ $${nb(gain)}$ €. Le résultat réel sera un peu différent, car le nombre de gagnants dépend du hasard.`,
fautes: F([[rep(N * m), 'C\'est l\'argent payé par les joueurs. Il faut en retirer le prix des lots distribués.'], [rep(g * lot), 'C\'est le prix des lots distribués. Compare-le avec l\'argent payé par les joueurs.'], [rep(g), 'C\'est le nombre de gagnants que l\'on peut prévoir. Il reste à calculer ce que paient les joueurs et ce que coûtent les lots.'],
[rep(unLot), 'C\'est ce qu\'on obtient en retirant le prix d\'un seul lot. Combien de joueurs vont gagner, environ ?'], [rep(unSens), PAIRES(...paire)]])
});
},
() => {
const [sujet, cherchee, contraire, tous, ceux, n, d] = pick(AU_MOINS)();
return ordre({
titre: 'Rédiger avec l\'événement contraire', competence: 'Organiser un raisonnement', redaction: true,
sujet: `${sujet} Voici, dans le désordre, le calcul de la probabilité ${cherchee}.`,
etapes: [`On cherche la probabilité ${cherchee}. L'événement contraire est : « ${contraire} ».`, `Pour trouver la probabilité de ce contraire, on compte d'abord tous les cas : ${tous}.`, ceux, `La probabilité du contraire est donc $${quo(n, d)}$.`, `On soustrait cette probabilité à $1$ : la probabilité cherchée est $1 - ${fr(n, d)} = ${fr(d - n, d)}$.`],
retenir: '« Au moins un » peut se produire de plusieurs façons. Son contraire, « aucun », est plus simple à compter : on calcule sa probabilité, puis on la soustrait à $1$.',
indice: 'Cherche l\'étape qui dit ce que l\'on veut calculer : elle vient en premier. Ensuite, repère les mots qui renvoient à une autre étape.'
});
},
() => {
const [debut, question, contraire, sans, essai, d] = pick(REPETES)(rnd(3, 5)), e = d - 1, essais = `${essai.split(' ')[1]}s`, P = (n) => 1 - (e / d) ** n, ajoute = (x) => Math.floor(x * d / 100) + 1;
const [s, n] = cherche(() => { const x = pick([55, 60, 65, 70, 75, 80, 85, 90, 95, 98, 99]); let j = 1; while (P(j) <= x / 100) j++; return [x, j]; }, ([x, j]) => j > 2 && j < 9 && j !== d && j !== ajoute(x) && [j, j - 1].every((i) => Math.abs(P(i) - x / 100) > 0.002));
const add = ajoute(s), val = (j) => { const v = Math.round(1000 * P(j)) / 1000; return `1 - \\left(${frac(e, d)}\\right)^{${j}} ${Math.abs(v - P(j)) < 1e-9 ? '=' : '\\approx'} ${nb(v)}`; };
return exo({
title: 'Combien d\'essais faut-il prévoir ?', skill: 'Utiliser l\'événement contraire',
statement: `**Pour aller plus loin — Complément (utile en seconde).**\n\n${debut}\n\n**${question} dépasse $${s}\\,\\%$ ?**\n\n*La calculatrice est utile.*`,
answer: rep(n), acceptedAnswers: [`${n} ${essais}`, `${n} fois`],
hint1: `Pense à l'événement contraire : ${contraire}. Quelle est sa probabilité pour ${essai} ? Pour deux ${essais} ?`,
hint2: `Pour ${essai}, la probabilité de ce contraire est $${frac(e, d)}$. Avec ${essai} de plus, elle est encore multipliée par $${frac(e, d)}$. Continue jusqu'à passer sous $${nb((100 - s) / 100)}$.`,
solution: `On passe par l'événement contraire : ${contraire}.\n\nPour deux ${essais}, le tableau à double entrée a $${d} \\times ${d}$ cases, dont $${e} \\times ${e}$ ${sans}. La probabilité du contraire est donc $${frac(e, d)} \\times ${frac(e, d)}$. Avec ${essai} de plus, elle est encore multipliée par $${frac(e, d)}$.\n\nOn essaie plusieurs nombres de ${essais} :\n\n- pour $${n - 1}$ ${essais} : $${val(n - 1)}$, c'est moins que $${nb(s / 100)}$ ;\n- pour $${n}$ ${essais} : $${val(n)}$, c'est plus que $${nb(s / 100)}$.\n\nIl faut donc au moins $${n}$ ${essais}.`,
fautes: F([[rep(add), `C'est ce qu'on obtient en additionnant les probabilités : $1$ chance sur $${d}$ à chaque essai. Or, même avec $${add}$ ${essais}, il est possible de ${contraire}.`], ...(d === add ? [] : [[rep(d), `Une chance sur $${d}$ ne garantit pas un succès en $${d}$ ${essais}. Calcule la probabilité de ${contraire} en $${d}$ ${essais}.`]]),
[/./, `Vérifie ta réponse : calcule la probabilité de ${contraire} avec ce nombre de ${essais}, puis avec ${essai} de moins.`]])
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["Org4"] = "4f615e";
