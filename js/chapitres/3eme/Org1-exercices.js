// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateOrg1(tier = 1, mastery = 0) {
return this._h3a_run('Org1', tier, mastery, {
1: ['L', 'tab1', 'graph1', 'vocab1'],
2: ['L', 'tabant2', 'graphant2', 'formsq2'],
3: ['L', 'count3', 'ctx3', 'prog3'],
4: ['L', 'ant4', 'comp4', 'sym4']
});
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
erreur_Org1() {
const x = -rnd(2, 5), c = x * x, a = rnd(2, 5), b = rnd(2, 9), k = a + rnd(2, 6), cas = pick([0, 0, 1, 2, 3, 3]);
const [formule, f, fausse, lignes, pourquoi, correction, indice, indice2] = [
() => [`x^2 + ${b}x`, (t) => t * t + b * t, 1, [`(${x})^2 + ${b} - ${-x}`, `${c} + ${b} - ${-x}`, `${c + b + x}`],
`$${b}x$ veut dire $${b} \\times x$ : on multiplie $${b}$ par $${x}$, écrit entre parenthèses.`, `(${x})^2 + ${b} \\times (${x}) = ${c} - ${-b * x}`,
'Remplace $x$ toi-même dans la formule : où faut-il des parenthèses ?', `Quelle opération y a-t-il entre $${b}$ et $x$ dans $${b}x$ ?`],
() => [`${a}x^2 - ${b}`, (t) => a * t * t - b, 2, [`${a} \\times (${x})^2 - ${b}`, `(${a * x})^2 - ${b}`, `${a * a * c - b}`],
`Le carré ne porte que sur $${x}$ : on calcule $(${x})^2 = ${c}$, puis on multiplie par $${a}$.`, `${a} \\times ${c} - ${b}`,
'Dans $' + a + 'x^2$, sur quoi porte l\'exposant ?', 'Les puissances sont prioritaires sur la multiplication.'],
() => [`${a}x^2 - ${b}`, (t) => a * t * t - b, 2, [`${a} \\times (${x})^2 - ${b}`, `${a} \\times (${-c}) - ${b}`, `${-a * c - b}`],
`$(${x})^2 = (${x}) \\times (${x}) = ${c}$ : le produit de deux nombres négatifs est positif.`, `${a} \\times ${c} - ${b}`,
'Contrôle le calcul du carré.', 'Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même : pense à la règle des signes.'],
() => [`${k} - ${a}x^2`, (t) => k - a * t * t, 3, [`${k} - ${a} \\times (${x})^2`, `${k} - ${a} \\times ${c}`, `${k - a} \\times ${c} = ${(k - a) * c}`],
`La multiplication est prioritaire sur la soustraction : on calcule d'abord $${a} \\times ${c} = ${a * c}$.`, `${k} - ${a} \\times ${c} = ${k} - ${a * c}`,
'Contrôle chaque ligne en refaisant le calcul de la précédente.', 'Dans quel ordre fait-on une soustraction et une multiplication ?']
][cas](), y = f(x);
return {
type: 'relations', sujet: 'calculer une image', intro: `Soit $f(x) = ${formule}$. ${nom()} calcule l'image de $${x}$.`, fausse, lignes: lignes.map((l) => `$f(${x}) = ${l}$`), v: { f },
pourquoi, correction: `$f(${x}) = ${correction} = ${y}$.`,
demande: `Quelle est l'image de $${x}$ par $f$ ?`, reponse: y, cible: String(y), indice, indice2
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
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const rep = G.atelier.rep;
const par = G.atelier.par;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const liste = G.atelier.liste;
const tableau = G.atelier.tableau;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const ordre = G.atelier.ordre;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const rect = G.atelierFigures.rect;
const ligne = G.atelierFigures.ligne;
const fleche = G.atelierFigures.fleche;
const fig = G.atelierFigures.fig;
const repere = G.atelierFigures.repere;
const fois = (m) => ({ t: `× ${m}`, dit: `multiplier par ${m}`, ecrit: (x) => `${nb(x)} \\times ${m}`, f: (x) => m * x });
const ajoute = (p) => ({ t: `${p < 0 ? '−' : '+'} ${Math.abs(p)}`, dit: `${p < 0 ? 'soustraire' : 'ajouter'} ${Math.abs(p)}`, ecrit: (x) => `${nb(x)} ${plus(p)}`, f: (x) => x + p });
const CARRE = { t: 'au carré', dit: 'mettre au carré', ecrit: (x) => `${par(x)}^2`, f: (x) => x * x };
const machine = (etapes, f) => {
let x = 18, s = T(4, 27, 'x', { t: 16, g: 700 });
for (const e of etapes) { const w = Math.max(54, e.t.length * 8 + 18); s += fleche([x, 22], [x + 26, 22], { w: 1.8 }) + rect(x + 28, 0, w, 44, { fond: C.bleu, f: 0.14 }) + T(x + 28 + w / 2, 27, e.t, { t: 16, g: 700 }); x += 30 + w; }
return fig(`Machine à deux étapes. Le nombre x entre. Première boîte : ${etapes[0].dit}. Deuxième boîte : ${etapes[1].dit}. Le nombre ${f}(x) sort.`, s + fleche([x, 22], [x + 26, 22], { w: 1.8 }) + T(x + 50, 27, `${f}(x)`, { t: 16, g: 700 }));
};
const SITUATIONS = [
{ f: 'T', x: 'h', quoi: 'la température extérieure, en °C, à $h$ heures', entre: 'une heure', sort: 'une température en °C', tire: () => [rnd(5, 11), rnd(2, 16)],
dit: [(a, b) => `À $${a}$ h, il fait $${b}$ °C.`, (a, b) => `Il fait $${b}$ °C à $${a}$ h.`],
faux: (a, b) => [[`Il fait $${b}$ °C pendant $${a}$ heures.`, `$h$ est l'heure qu'il est, et non une durée. L'égalité décrit un seul instant.`], [`La température monte de $${b}$ °C en $${a}$ heures.`, `$T(h)$ est la température elle-même. L'égalité ne dit pas de combien elle a changé.`]] },
{ f: 'h', x: 't', quoi: 'la hauteur d\'un ballon, en mètres, $t$ secondes après le tir', entre: 'un nombre de secondes', sort: 'une hauteur en mètres', tire: () => [rnd(2, 3), rnd(4, 14)],
dit: [(a, b) => `Au bout de $${a}$ s, le ballon est à $${b}$ m du sol.`, (a, b) => `Le ballon est à $${b}$ m du sol au bout de $${a}$ s.`],
faux: (a, b) => [[`Le ballon monte de $${b}$ m toutes les $${a}$ s.`, 'L\'égalité donne la hauteur à un seul instant. Elle ne dit pas que le ballon monte toujours de la même façon.'], [`Le ballon reste à $${b}$ m du sol pendant $${a}$ s.`, 'L\'égalité donne la hauteur à un seul instant, et non pendant toute une durée.']] },
{ f: 'm', x: 's', quoi: 'la masse d\'un chiot, en kg, à l\'âge de $s$ semaines', entre: 'un âge en semaines', sort: 'une masse en kg', tire: () => { const s = rnd(8, 20); return [s, rnd(Math.ceil(s / 2), Math.floor(0.85 * s))]; },
dit: [(a, b) => `À $${a}$ semaines, le chiot pèse $${b}$ kg.`, (a, b) => `Le chiot pèse $${b}$ kg à $${a}$ semaines.`],
faux: (a, b) => [[`Le chiot prend $${b}$ kg chaque semaine.`, 'L\'égalité donne la masse à un âge précis. Elle ne dit pas ce que le chiot prend chaque semaine.'], [`Il y a $${a}$ chiots qui pèsent $${b}$ kg.`, `$s$ est un âge en semaines, et non un nombre de chiots.`]] },
{ f: 'p', x: 'd', quoi: 'le prix, en €, d\'une course en taxi de $d$ km', entre: 'une distance en km', sort: 'un prix en €', tire: () => { const d = rnd(4, 12); return [d, 2 * d + rnd(2, 6)]; },
dit: [(a, b) => `Une course de $${a}$ km coûte $${b}$ €.`, (a, b) => `On paie $${b}$ € pour une course de $${a}$ km.`],
faux: (a, b) => [[`Chaque kilomètre coûte $${b}$ €.`, '$p(d)$ est le prix de la course entière, et non celui d\'un seul kilomètre.'], [`$${a}$ courses coûtent $${b}$ €.`, '$d$ est une distance en km, et non un nombre de courses.']] },
{ f: 'd', x: 'v', quoi: 'la distance, en mètres, qu\'il faut à une voiture pour s\'arrêter quand elle roule à $v$ km/h', entre: 'une vitesse en km/h', sort: 'une distance en mètres', tire: () => pick([[30, 14], [50, 28], [80, 56], [90, 68], [110, 94]]),
dit: [(a, b) => `À $${a}$ km/h, il faut $${b}$ m pour s'arrêter.`, (a, b) => `Il faut $${b}$ m pour s'arrêter quand on roule à $${a}$ km/h.`],
faux: (a, b) => [[`La voiture roule $${b}$ m à $${a}$ km/h, puis elle freine.`, `$d(v)$ est la distance qu'il faut **pour s'arrêter**, et non la distance parcourue avant de freiner.`], [`Il faut $${b}$ m pour atteindre $${a}$ km/h.`, 'La situation parle de s\'arrêter, et non de prendre de la vitesse.']] },
{ f: 'b', x: 't', quoi: 'la charge qui reste dans la batterie d\'un téléphone, en %, après $t$ heures d\'utilisation', entre: 'un nombre d\'heures', sort: 'une charge en %', tire: () => { const t = rnd(2, 9); return [t, 100 - 5 * rnd(t, Math.min(9, 2 * t))]; },
dit: [(a, b) => `Après $${a}$ h, il reste $${b}$ % de batterie.`, (a, b) => `Il reste $${b}$ % de batterie après $${a}$ h.`],
faux: (a, b) => [[`La batterie a perdu $${b}$ % en $${a}$ h.`, '$b(t)$ est la charge qui **reste**, et non celle qui a été utilisée.'], [`La batterie perd $${b}$ % à chaque heure.`, 'L\'égalité donne la charge à un seul instant. Elle ne dit pas ce que perd la batterie à chaque heure.']] }
];
const ORDRES = [['C', 'M', 'A'], ['M', 'C', 'A'], ['M', 'A', 'C'], ['C', 'A', 'M'], ['A', 'C', 'M']];
const etape = (e, m, p) => ({ C: 'mettre au carré', M: `multiplier par $${m}$`, A: `${p < 0 ? 'soustraire' : 'ajouter'} $${Math.abs(p)}$` })[e];
const suivre = (ordre, m, p) => ordre.reduce(([s, somme], e) => (e === 'A' ? [`${s} ${plus(p)}`, true] : e === 'M' ? [m + (somme ? `(${s})` : s), false] : [s === 'x' ? 'x^2' : `(${s})^2`, false]), ['x', false])[0];
const MESURES = [
{ f: 'h', x: 't', s: -1, a: [2, 3], n: [4, 12], k: [2, 9], b: [15, 30], i: [1, 29], entre: 'une durée', sort: 'une hauteur',
texte: (b, f) => `Une bougie de $${b}$ cm brûle. Au bout de $t$ heures, sa hauteur en cm est ${f}.`, image: (n) => `Quelle est sa hauteur, en cm, au bout de $${n}$ heures ?`, ant: (n) => `Au bout de combien d'heures mesure-t-elle $${n}$ cm ?`, dit: (x, y) => `Au bout de $${x}$ heures, la bougie mesure $${y}$ cm.` },
{ f: 'V', x: 't', s: -1, a: [4, 9], n: [5, 25], k: [5, 25], b: [60, 250], i: [2, 249], entre: 'une durée', sort: 'un volume',
texte: (b, f) => `Une cuve contient $${b}$ L d'eau. On ouvre le robinet : au bout de $t$ minutes, il reste ${f} litres.`, image: (n) => `Combien de litres reste-t-il au bout de $${n}$ minutes ?`, ant: (n) => `Au bout de combien de minutes reste-t-il $${n}$ litres ?`, dit: (x, y) => `Au bout de $${x}$ minutes, il reste $${y}$ L.` },
{ f: 'c', x: 't', s: 1, a: [2, 3], n: [14, 40], k: [2, 12], b: [5, 30], i: [40, 98], entre: 'une durée', sort: 'une charge en %',
texte: (b, f) => `On branche un téléphone chargé à $${b}$ %. Au bout de $t$ minutes, sa charge en % est ${f}.`, image: (n) => `Quelle est sa charge, en %, au bout de $${n}$ minutes ?`, ant: (n) => `Au bout de combien de minutes sa charge est-elle de $${n}$ % ?`, dit: (x, y) => `Au bout de $${x}$ minutes, le téléphone est chargé à $${y}$ %.` },
{ f: 'T', x: 'x', s: -1, a: [6, 6], n: [2, 4], k: [2, 5], b: [8, 32], i: [-15, 31], entre: 'une altitude', sort: 'une température',
texte: (b, f) => `Au bord de la mer, il fait $${b}$ °C. À $x$ km d'altitude, la température en °C est ${f}.`, image: (n) => `Quelle température fait-il, en °C, à $${n}$ km d'altitude ?`, ant: (n) => `À combien de km d'altitude fait-il $${n}$ °C ?`, dit: (x, y) => `À $${x}$ km d'altitude, il fait $${y}$ °C.` },
{ f: 'd', x: 't', s: -1, a: [3, 5], n: [2, 5], k: [2, 6], b: [12, 30], i: [1, 28], entre: 'une durée', sort: 'une distance',
texte: (b, f) => `Un sentier mesure $${b}$ km. Après $t$ heures de marche, il reste ${f} km à parcourir.`, image: (n) => `Combien de km reste-t-il après $${n}$ heures de marche ?`, ant: (n) => `Après combien d'heures de marche reste-t-il $${n}$ km ?`, dit: (x, y) => `Après $${x}$ heures de marche, il reste $${y}$ km.` },
{ f: 's', x: 't', s: 1, a: [3, 8], n: [20, 60], k: [3, 12], b: [5, 40], i: [80, 500], entre: 'une durée', sort: 'une somme d\'argent',
texte: (b, f) => `Dans une tirelire, il y a $${b}$ €. On y ajoute la même somme chaque semaine : dans $t$ semaines, il y aura ${f} euros.`, image: (n) => `Combien d'euros y aura-t-il dans $${n}$ semaines ?`, ant: (n) => `Dans combien de semaines y aura-t-il $${n}$ € ?`, dit: (x, y) => `Dans $${x}$ semaines, il y aura $${y}$ €.` }
];
const lisse = (xs, ys) => {
const n = xs.length - 1, p = xs.slice(1).map((x, i) => (ys[i + 1] - ys[i]) / (x - xs[i])), m = xs.map((_, i) => (i === 0 ? p[0] : i === n ? p[n - 1] : p[i - 1] * p[i] <= 0 ? 0 : 2 * p[i - 1] * p[i] / (p[i - 1] + p[i])));
return (x) => {
let i = 0; while (i < n - 1 && x > xs[i + 1]) i++;
const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h;
return ys[i] * (1 + 2 * t) * (1 - t) ** 2 + ys[i + 1] * t * t * (3 - 2 * t) + h * t * (1 - t) * (m[i] * (1 - t) - m[i + 1] * t);
};
};
const SEUILS = [
() => { const [a, b, N] = pick([[1, 4, 20], [0.5, 4, 10], [1.5, 4, 30], [0.5, 2, 5], [1, 5, 25], [2, 5, 50], [1, 6, 30]]), s = a + b, haut = 1.25 * s * s;
return { a, b, N, m: s / 2, f: (t) => 5 * t * (s - t), lus: [0, a, s / 2, b, s], x: [0, Math.floor(s) + 1], fin: s, pasX: 1, y: [0, 5 * Math.ceil(haut / 5 + 0.4)], pasY: haut > 50 ? 10 : 5, tx: 'temps (en s)', ty: 'hauteur (en m)', dit: 'la hauteur en mètres selon le temps en secondes', u: 's',
texte: 'Cette courbe donne la hauteur d\'une fusée à eau après son lancement.', question: `Pendant combien de secondes est-elle à plus de $${N}$ m du sol ?`, conclusion: (d) => `La fusée est à plus de $${N}$ m du sol pendant $${d}$ s.` }; },
() => { const A = pick([2, 4]), M = A + rnd(1, 3), m = rnd(5, 7), k = rnd(2, 4), N = M + A * (3 - k) / 2, f = (t) => M + A * Math.cos((t - m) * Math.PI / 6);
return { a: m - k, b: m + k, N, m, f, lus: [0, m - k, m, m + k, 12], x: [0, 12], fin: 12, pasX: 1, y: [0, M + A + 1], pasY: 1, tx: 'heure', ty: 'hauteur d\'eau (en m)', dit: 'la hauteur d\'eau en mètres selon l\'heure', u: 'h',
texte: `Cette courbe donne la hauteur d'eau dans un port, de minuit à midi. Un bateau a besoin d'au moins $${N}$ m d'eau pour y entrer.`, question: 'Pendant combien d\'heures peut-il entrer dans le port ?', conclusion: (d) => `Le bateau peut entrer dans le port pendant $${d}$ h.` }; },
() => { const N = pick([25, 30]), a = rnd(9, 12), b = rnd(17, 21), bas = N - rnd(6, 9), xs = [0, 5, a, 15, b, 24], f = lisse(xs, [bas + 3, bas, N, N + rnd(4, 7), N, bas + 4]);
return { a, b, N, m: 15, f, lus: xs, x: [0, 24], fin: 24, pasX: 2, y: [0, 40], pasY: 5, tx: 'heure', ty: 'température (en °C)', dit: 'la température en degrés selon l\'heure', u: 'h',
texte: `Cette courbe donne la température, un jour d'été. Des volets automatiques se ferment quand il fait plus de $${N}$ °C.`, question: 'Pendant combien d\'heures ces volets sont-ils fermés ?', conclusion: (d) => `Les volets sont fermés pendant $${d}$ h.` }; },
() => { const N = pick([200, 300, 400]), a = pick([10, 15, 20]), b = pick([35, 40, 45, 50]), m = pick([25, 30]), xs = [0, a, m, b, 60], f = lisse(xs, [0, N, N + pick([100, 150]), N, 0]);
return { a, b, N, m, f, lus: xs, x: [0, 60], fin: 60, pasX: 10, y: [0, 600], pasY: 100, tx: 'temps (en min)', ty: 'altitude (en m)', dit: 'l\'altitude en mètres selon le temps en minutes', u: 'min',
texte: 'Cette courbe donne l\'altitude d\'une montgolfière pendant un vol d\'une heure.', question: `Pendant combien de minutes vole-t-elle à plus de $${N}$ m d'altitude ?`, conclusion: (d) => `La montgolfière vole à plus de $${N}$ m d'altitude pendant $${d}$ min.` }; }
];
const releve = (S, lecture) => repere({
x: S.x, y: S.y, pasX: S.pasX, pasY: S.pasY, l: lecture ? 240 : 290, courbes: [{ f: S.f, a: S.fin }],
dit: `Courbe : ${S.dit}. Elle passe par ${liste(S.lus.map((x) => `(${txt(x)} ; ${txt(Math.round(100 * S.f(x)) / 100)})`))}.${lecture ? ` L'horizontale tracée à la hauteur ${S.N} coupe la courbe aux abscisses ${txt(S.a)} et ${txt(S.b)}.` : ''}`,
plus: ({ X, Y }) => T(X(0) + 9, Y(S.y[1]) - 4, S.ty, { a: 'start', t: 12, c: C.gris }) + T(X(S.x[1]) + 8, Y(0) + 32, S.tx, { a: 'end', t: 12, c: C.gris })
+ (lecture ? L(X(0), Y(S.N), X(S.b), Y(S.N), { c: C.rouge, w: 2.2 }) + [S.a, S.b].map((x) => fleche([X(x), Y(S.N)], [X(x), Y(0)], { c: C.rouge, w: 2.2 })).join('') : '')
});
const vase = (l) => {
const bord = (s) => { const P = [[0, 0]]; l.forEach((w, i) => P.push([s * 17 * w, -28 * i], [s * 17 * w, -28 * (i + 1)])); return P; };
return fig(`Récipient vu de face. Partie du bas : largeur ${l[0]}. Partie du milieu : largeur ${l[1]}. Partie du haut : largeur ${l[2]}. L'eau tombe par le haut.`,
ligne(bord(-1), { w: 2.6 }) + ligne(bord(1), { w: 2.6 }) + fleche([0, -122], [0, -90], { c: C.bleu, w: 3 }) + T(12, -106, 'eau', { a: 'start', c: C.bleu, t: 13 }));
};
const courbes4 = (D) => {
const pct = D.map((d) => d.map((v) => Math.round(100 * v / d.reduce((s, w) => s + w)))), W = 112, H = 78;
return fig(`Quatre courbes de la hauteur d'eau selon le temps. ${pct.map((d, i) => `Courbe ${i + 1} : le premier tiers de la hauteur prend ${d[0]} % du temps, le deuxième ${d[1]} %, le troisième ${d[2]} %.`).join(' ')}`, pct.map((d, i) => {
const x = i % 2 * 156, y = i > 1 ? 132 : 0;
return [1, 2, 3].map((j) => L(x, y - j * H / 3, x + W, y - j * H / 3, { c: C.gris, w: 0.6, d: '3 3' })).join('') + fleche([x, y], [x + W + 14, y], { w: 1.6 }) + fleche([x, y], [x, y - H - 16], { w: 1.6 })
+ ligne([[x, y], [x + W * d[0] / 100, y - H / 3], [x + W * (d[0] + d[1]) / 100, y - 2 * H / 3], [x + W, y - H]], { c: C.bleu, w: 2.6 }) + T(x + 8, y - H - 8, 'hauteur', { a: 'start', t: 12, c: C.gris }) + T(x + W + 14, y + 16, 'temps', { a: 'end', t: 12, c: C.gris }) + T(x + 6, y + 17, i + 1, { t: 16, g: 700, c: C.violet });
}).join(''));
};
const TRAJETS = [
{ c: [0.02, 0.03, 0.04], D: [18, 36], m: [9, 9], h: [2.4, 5], nom: 'le mur', dit: 'La trajectoire du ballon',
texte: (f, D) => `Une joueuse tire un coup franc. À $x$ mètres du point de tir, la hauteur du ballon en mètres est ${f}, où $a$ est un nombre à trouver. Le ballon retombe au sol à $${D}$ m du point de tir.`,
question: (m) => `Quelle est la hauteur du ballon, en mètres, quand il passe au-dessus du mur de joueuses, placé à $${m}$ m ?`, conclusion: (m, h) => `Le ballon passe au-dessus du mur à $${h}$ m du sol.` },
{ c: [0.04, 0.05, 0.08, 0.1], D: [16, 40], m: [2, 9], h: [2, 9.5], nom: 'la barque', dit: 'L\'arche du pont',
texte: (f, D) => `Un pont franchit une rivière de $${D}$ m de large. À $x$ mètres de la rive gauche, la hauteur de l'arche en mètres est ${f}, où $a$ est un nombre à trouver. L'arche touche l'eau sur chaque rive.`,
question: (m) => `Une barque passe à $${m}$ m de la rive gauche. Quelle est la hauteur de l'arche, en mètres, au-dessus d'elle ?`, conclusion: (m, h) => `À $${m}$ m de la rive, l'arche est à $${h}$ m au-dessus de l'eau.` },
{ c: [0.2, 0.25, 0.3, 0.4, 0.5], D: [4, 9], m: [1, 6], h: [0.8, 4], nom: 'le massif', dit: 'Le jet d\'eau',
texte: (f, D) => `Un jet d'arrosage est posé sur le sol. À $x$ mètres du jet, la hauteur de l'eau en mètres est ${f}, où $a$ est un nombre à trouver. L'eau retombe au sol à $${D}$ m du jet.`,
question: (m) => `Quelle est la hauteur de l'eau, en mètres, quand elle passe au-dessus d'un massif de fleurs, à $${m}$ m du jet ?`, conclusion: (m, h) => `L'eau passe au-dessus du massif à $${h}$ m du sol.` }
];
const trajet = (D, m, S) => {
const u = 260 / D, X = (x) => x * u, Y = (x) => -88 * 4 * x * (D - x) / D / D, n = 40;
return fig(`Croquis. ${S.dit} part du niveau 0, monte, puis redescend jusqu'au niveau 0, à ${D} m du départ. À ${m} m du départ : ${S.nom}, hauteur inconnue.`,
L(-10, 0, 276, 0, { w: 2 }) + ligne(Array.from({ length: n + 1 }, (_, i) => [X(D * i / n), Y(D * i / n)]), { c: C.bleu, w: 2.4 }) + L(X(m), 0, X(m), Y(m), { c: C.rouge, w: 2, d: '5 4' }) + T(X(m) + 8, Y(m) / 2 + 5, '?', { a: 'start', c: C.rouge, g: 700, t: 16 })
+ T(0, 18, '0', { t: 13 }) + T(X(m), 18, `${m} m`, { t: 13, c: C.rouge }) + T(X(D), 18, `${D} m`, { t: 13 }));
};
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', MOTS = 'LUNE PONT VENT ROSE LION LOUP OURS FILM PAIN MIEL NUIT JOUR SOIR CIEL PORT PARC LAMA PUMA CHAT KIWI NOIX JUDO SURF ZERO CUBE AIRE LUTH TOUR MAIN PIED DENT IDEE'.split(' ');
const rangs = () => fig(`Alphabet numéroté : ${[...ALPHABET].map((c, i) => `${c} ${i + 1}`).join(', ')}.`, [...ALPHABET].map((c, i) => { const x = 22 * (i % 13), y = i < 13 ? 0 : 46; return rect(x, y, 22, 38, { w: 1, c: C.gris }) + T(x + 11, y + 16, c, { g: 700 }) + T(x + 11, y + 32, i + 1, { t: 12, c: C.bleu }); }).join(''));
const lire = (s) => { const P = [0, 0, 0]; for (const [, g, n, x, c] of String(s).replace(/\s/g, '').matchAll(/([+-]?)(\d*)(x?)(\^2)?/g)) if (n || x) P[c ? 0 : x ? 1 : 2] += (g === '-' ? -1 : 1) * (n === '' ? 1 : Number(n)); return P; };
const lignes = (s) => s.split('\\hline').filter((l) => l.includes('&')).map((l) => l.split('&').slice(1).map((v) => parseInt(v, 10)));
const trace = (s) => {
const A = [...s.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*stroke-width="1\.4"/g)].map((m) => m.slice(1).map(Number)), h = A.find((l) => l[1] === l[3]), v = A.find((l) => l[0] === l[2]), P = s.match(/<polyline points="([^"]+)"/), T = {};
if (h && v && P) for (const p of P[1].split(' ')) { const [x, y] = p.split(',').map(Number); T[Math.round((x - v[0]) / 26)] = Math.round((h[1] - y) / 26); }
return T;
};
const departs = (T, y) => Object.keys(T).filter((x) => T[x] === y).map(Number);
const DOUBLE = 'Mettre un nombre au carré, c\'est le multiplier **par lui-même**, et non par $2$.', DIVISER = 'Tu y es presque : il reste à diviser par le nombre qui multiplie l\'inconnue.';
const imageFausse = ([a, b, c], x, o) => { const carre = x < 0 ? 'Le carré d\'un nombre négatif est ce nombre multiplié **par lui-même** : un produit de deux nombres négatifs est positif.' : DOUBLE; return a ? [
...(x < 0 ? [[b * x + c - a * x * x, a === -1 ? 'Dans $-x^2$, on calcule d\'abord le carré, qui est positif. Le signe moins s\'applique ensuite.' : carre]] : []),
...(a === 1 ? [] : [1, -1].slice(0, a < -1 ? 2 : 1).map((s) => [s * (a * x) ** 2 + b * x + c, `Dans $${poly([a, 0, 0])}$, le carré ne porte que sur $x$. Calcule le carré d'abord, puis multiplie.`])),
[2 * a * x + b * x + c, carre],
...(b && x < 0 ? [[a * x * x - b * x + c, 'Vérifie le signe du terme en $x$, quand on remplace $x$ par un nombre négatif.']] : [])
] : [
x < 0 ? [c - b * x, 'Vérifie le signe de la multiplication : un nombre positif multiplié par un nombre négatif donne un nombre négatif.'] : [Number(`${b}${x}`) + c, `$${b}x$ veut dire $${b} \\times x$ : on multiplie, on n'écrit pas les deux nombres côte à côte.`],
...(c ? [[b * x, 'Tu as fait la multiplication. Il reste une étape : relis la fin de la formule.']] : []),
[b + x + c, `$${b}x$ veut dire $${b} \\times x$ : il faut multiplier, et non ajouter.`],
[o.fraction(x - c, b), 'Tu as cherché un antécédent. Pour une image, on remplace $x$ par le nombre donné, puis on calcule.']
]; };
const departFaux = ([, b, c], y, o) => [
[b * y + c, 'Tu as calculé une **image**. Ici, le nombre donné est le résultat : c\'est $x$ qu\'on cherche, avec une équation.'], [y - c, DIVISER],
[o.fraction(y + c, b), 'Vérifie le signe quand tu résous l\'équation : pour isoler le terme en $x$, on fait l\'opération contraire.']
];
const fautes = (q, o) => {
const s = q.statement, un = (re) => Number((s.match(re) || [])[1]), deux = () => s.match(/f\((-?\d+)\) = (-?\d+)/).slice(1).map(Number), F = lire((s.match(/\b[fgh]\(x\) = ([^$=]+)\$/) || [])[1] || '');
switch (q.title) {
case 'Calcul d\'image par une fonction affine': case 'Image d\'un nombre négatif': case 'Image par une fonction linéaire': case 'Calcul d\'image par une formule': case 'Calculer une image par une formule du second degré':
return imageFausse(F, un(/(?:l'image de \$|valeur de \$h\()(-?\d+)/), o);
case 'Point d\'une représentation graphique': { const x = un(/A\((-?\d+) ; t\)/); return [[x, 'C\'est l\'abscisse de $A$, le nombre de départ. On cherche son ordonnée, qui est l\'image de ce nombre.'], ...imageFausse(F, x, o)]; }
case 'Corriger l\'erreur : calculer une image': return [[un(/\*\*Ligne 3\*\* : \$[^$]*= (-?\d+)\$/), 'C\'est le résultat du travail faux. Refais le calcul toi-même, ligne par ligne, puis compare.'], ...imageFausse(F, un(/l'image de \$(-?\d+)\$/), o)];
case 'Trouver l\'erreur : calculer une image': return [1, 2, 3].map((n) => [n, n < q.answer ? 'Cette ligne est juste : refais le calcul pour la contrôler. L\'erreur est plus loin.' : 'Cette ligne suit bien la précédente, qui était déjà fausse. On cherche la **première** ligne fausse.']);
case 'Lire une image dans un tableau de valeurs': {
const [X, Y] = lignes(s), a = un(/l'image de \$(-?\d+)\$/), i = X.indexOf(a);
return [...X.filter((x, j) => Y[j] === a).map((x) => [x, 'Tu as cherché ce nombre dans la ligne de $f(x)$ : tu as lu un **antécédent**. Pour une image, on part de la ligne de $x$.']), ...[Y[i - 1], Y[i + 1]].map((v) => [v, 'Tu es décalé d\'une colonne : l\'image est écrite juste au-dessous du nombre de départ.'])];
}
case 'Lire un antécédent dans un tableau de valeurs': {
const [X, Y] = lignes(s), b = un(/l'antécédent de \$(-?\d+)\$/), i = Y.indexOf(b);
return [[Y[X.indexOf(b)], 'Tu as cherché ce nombre dans la ligne de $x$ : tu as lu son **image**. Pour un antécédent, on part de la ligne de $f(x)$.'], ...[X[i - 1], X[i + 1]].map((v) => [v, 'Tu es décalé d\'une colonne : l\'antécédent est écrit juste au-dessus du nombre donné.'])];
}
case 'Lire une image sur un graphique': {
const T = trace(s), a = un(/l'image de \$(-?\d+)\$/);
return [...departs(T, a).map((x) => [x, 'C\'est ce qu\'on lit en partant de l\'axe **vertical** : un antécédent. Pour une image, on part de l\'axe horizontal.']), ...[T[a - 1], T[a + 1]].map((v) => [v, 'Vérifie ton point de départ sur l\'axe horizontal : tu es décalé d\'une graduation.'])];
}
case 'Lire un antécédent sur un graphique': return [[trace(s)[un(/l'antécédent de \$(-?\d+)\$/)], 'C\'est ce qu\'on lit en partant de l\'axe **horizontal** : une image. Pour un antécédent, on part de l\'axe vertical.']];
case 'Vocabulaire : image et antécédent': return /l'image de/.test(s) ? [[deux()[0], 'C\'est le nombre de départ, écrit entre les parenthèses. Son image est le résultat donné par la fonction.']] : [[deux()[1], 'C\'est l\'arrivée, donc une image. Un antécédent est un nombre de départ : où est-il écrit dans l\'égalité ?']];
case 'Point d\'une courbe et image': return [[un(/M\((-?\d+) ;/), 'C\'est l\'abscisse de $M$, le nombre de départ. Son image est l\'autre coordonnée du point.']];
case 'Antécédent de 0 (Racine)': case 'Calcul d\'antécédent par une fonction affine': case 'Recherche d\'antécédent par équation': return departFaux(F, un(/l'antécédent de \$(-?\d+)\$/), o);
case 'Nombre d\'antécédents lu sur un graphique': return [0, 1, 2, 3, 4, 5, 6].map((v) => [v, v < q.answer ? 'Tu en as oublié. Suis l\'horizontale d\'un bord à l\'autre du graphique, et compte chaque rencontre avec la courbe.' : 'C\'est trop. Compte seulement les points où la courbe rencontre l\'horizontale tracée à la hauteur donnée.']);
case 'Programme de calcul et fonction': {
const m = un(/Le multiplier par \$(-?\d+)\$/), p = (/Ajouter/.test(s) ? 1 : -1) * un(/(?:Ajouter|Soustraire) \$(\d+)\$/), t = m * un(/f\((-?\d+)\)\$/);
return [[t + p, 'Il reste une étape du programme : élever ce résultat au carré.'], [t * t + p, 'Tu as élevé au carré trop tôt. Suis les étapes dans l\'ordre : le carré vient en dernier.'], [2 * (t + p), DOUBLE], [(p - t) ** 2, 'Contrôle les signes : celui du résultat de la multiplication, puis l\'étape suivante (ajouter ou soustraire).']];
}
case 'Fonction et contexte : retrouver un antécédent': {
const [A, B, P] = o.nombres(s);
return [[A * P + B, 'Tu as remplacé $d$ par le prix payé. Mais ce prix est le résultat $f(d)$ : c\'est $d$ qu\'on cherche.'], [P - B, DIVISER], [o.fraction(10 * P, 10 * A), 'Il y a aussi une partie fixe, qui ne dépend pas de $d$ : retire-la du prix avant de diviser.'], [o.fraction(10 * (P + B), 10 * A), 'La partie fixe est comprise dans le prix payé : il faut la retirer, et non l\'ajouter.']];
}
case 'Retrouver un nombre manquant dans une formule': {
const a = F[1], [x, y] = deux();
return [[a * x, `C'est $${a} \\times ${par(x)}$. Que faut-il ajouter à ce nombre pour obtenir $${y}$ ?`], [x - a * y, 'Tu as échangé les deux nombres : celui qui est entre les parenthèses remplace $x$, l\'autre est le résultat.'], [y + a * x, `Pour isoler $b$, il faut **soustraire** $${a} \\times ${par(x)}$ aux deux membres.`], [y - a - x, `$${a}x$ veut dire $${a} \\times x$ : il faut multiplier, et non ajouter.`]];
}
case 'Défi : antécédents de 0': {
const [a, b, c] = s.replace(/\s/g, '').match(/\((\d*)x([+-]\d+)\)\(x([+-]\d+)\)/).slice(1).map((v) => Number(v || 1)), R = [[-b, a], [-c, 1]].sort((t, u) => t[0] / t[1] - u[0] / u[1]);
return [[o.fraction(...R[1]), 'C\'est bien un antécédent de $0$, mais ce n\'est pas le plus petit. Quel nombre annule l\'autre facteur ?'], ...R.map((t) => [o.fraction(-t[0], t[1]), 'Vérifie le signe : si tu remplaces $x$ par cette valeur, aucun des deux facteurs n\'est nul.']), [b * c, 'C\'est $f(0)$, l\'**image** de $0$. On cherche les nombres dont l\'image est $0$ : quand un produit est-il nul ?']];
}
case 'Défi : aire d\'un rectangle de périmètre fixé': { const r = un(/A\((\d+)\) =/), l = un(/x\((\d+) - x\)/); return [[r, 'C\'est la valeur déjà donnée par l\'énoncé. On en cherche une **autre**, qui donne la même aire.'], [2 * l - r, 'Une longueur et une largeur font ensemble la **moitié** du périmètre, et non le périmètre entier.'], [l, 'Avec cette valeur, l\'aire est nulle. Si un côté du rectangle est connu, combien mesure l\'autre ?']]; }
case 'Défi : lire deux fois sur un graphique': { const T = trace(s), x = un(/Lire \$f\((-?\d+)\)\$/), y = T[x]; return [[y, 'C\'est le résultat de la première lecture, et il est juste. Repars maintenant de ce nombre, sur l\'axe horizontal.'], ...departs(T, y).map((t) => [t, 'Pour la seconde lecture, pars de l\'axe **horizontal** : on cherche une image, et non un antécédent.']), [2 * y, '$f\\big(f(x)\\big)$ n\'est pas un double : on cherche l\'image du nombre lu la première fois.']]; }
case 'Défi Seconde : Point d\'intersection de deux représentations graphiques': {
const H = lire((s.match(/g\(x\) = ([^$]+)\$/) || [])[1]), n = H[2] - F[2], m = F[1] + H[1];
return [[F[1] * q.answer + F[2], 'C\'est l\'**ordonnée** du point d\'intersection. On demande son abscisse.'], ...(m === 1 ? [[n, 'Regroupe les termes en $x$ d\'un seul côté, puis compte-les : c\'est par ce nombre qu\'il faut diviser.']]
: [[o.fraction(n, m), 'Pour regrouper les termes en $x$, on **soustrait** le même terme aux deux membres : vérifie son signe.'], [n, DIVISER]]), [o.fraction(H[2] + F[2], F[1] - H[1]), 'Vérifie le signe des nombres sans $x$ : pour les regrouper, on fait l\'opération contraire.']];
}
case 'Défi : Les antécédents de zéro': return [['19', 'Si le carré d\'un nombre est $16$, ce nombre n\'est pas $16$. Quels nombres ont pour carré $16$ ? Il y en a deux.'], ['-7', 'C\'est $f(0)$, l\'**image** de $0$. On cherche les nombres dont l\'image est $0$ : on résout $f(x) = 0$.'], ['(-7;1)', 'Les signes sont à revoir : remplace $x$ par chacune de ces valeurs. Trouves-tu $0$ ?']];
case 'Lecture sur courbe (Brevet)': return [['Sur la diagonale', 'Aucune lecture ne part de la diagonale. On part de l\'axe où se trouve le nombre donné : ici, $3$ est une valeur de $y$.']];
default: return [];
}
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_Org1(q, o) {
const vus = [String(q.answer)];
return fautes(q, o).map(([v, m]) => ({ a: typeof v === 'number' ? o.decimal(v) : v, m })).filter(({ a }) => a && !/NaN|undefined|Infinity/.test(a) && !vus.includes(a) && vus.push(a));
},
familles_Org1() {
return {
1: [
() => {
const [a, b] = cherche(() => [rnd(-9, 12, [0, 1]), rnd(-9, 12, [0])], ([u, v]) => Math.abs(u) !== Math.abs(v)), f = pick(['f', 'g', 'h']), k = rnd(0, 3);
const P = (u, v) => [`$${v}$ est l'image de $${u}$ par $${f}$`, `$${u}$ a pour image $${v}$ par $${f}$`, `$${u}$ est un antécédent de $${v}$ par $${f}$`, `$${v}$ a pour antécédent $${u}$ par $${f}$`], E = (u, v) => `$${f}(${u}) = ${v}$`;
const base = { title: 'Traduire avec les mots image et antécédent', skill: 'Utiliser le vocabulaire des fonctions', solution: `Le départ est $${a}$ : c'est lui qui a une image. L'arrivée est $${b}$ : c'est elle qui a un antécédent.\n\nLe départ s'écrit entre les parenthèses : « ${P(a, b)[k]} » et ${E(a, b)} disent la même chose.` };
if (rnd(0, 1)) return qcm(Object.assign(base, {
statement: `« ${P(a, b)[k]}. »\n\n**Quelle égalité dit la même chose ?**`, bon: E(a, b),
faux: [[E(b, a), 'Les deux nombres sont échangés. Entre les parenthèses, on écrit le départ : le nombre qui **a** une image.'], [`$${f} \\times ${par(a)} = ${b}$`, `$${f}$ n'est pas un nombre qu'on multiplie. On écrit $${f}(\\ldots)$, qui se lit « $${f}$ de… ».`], [`$${f}(x) = ${poly([a, b])}$`, 'La phrase donne une seule image. Elle ne donne pas la formule de la fonction, et les deux nombres ne sont pas ses coefficients.']],
hint1: 'Entre les parenthèses, on écrit le nombre de départ. Dans cette phrase, quel nombre a une image ?', hint2: `Un antécédent est un départ, une image est une arrivée. Ici, le départ est $${a}$.`
}));
return qcm(Object.assign(base, {
statement: `On sait que ${E(a, b)}.\n\n**Quelle phrase dit la même chose ?**`, bon: `${P(a, b)[k]}.`,
faux: [[`${P(b, a)[rnd(0, 1)]}.`, 'Regarde le nombre écrit entre les parenthèses : c\'est le départ, donc c\'est **lui** qui a une image.'], [`${P(b, a)[rnd(2, 3)]}.`, 'Un antécédent est un nombre de départ : il s\'écrit entre les parenthèses. Ici, les deux nombres sont échangés.'], [`Le produit de $${f}$ par $${a}$ est égal à $${b}$.`, `$${f}$ n'est pas un nombre : $${f}(${a})$ n'est pas un produit, c'est le résultat donné par la fonction quand on part de $${a}$.`]],
hint1: 'Le nombre écrit entre les parenthèses est le départ : c\'est lui qui a une image.', hint2: `Ici, le départ est $${a}$ et l'arrivée est $${b}$. L'image est l'arrivée, l'antécédent est le départ.`
}));
},
() => {
const f = pick(['f', 'g', 'h']), { x, E, y, z, k, faux } = cherche(() => {
const m = rnd(2, 6), p = rnd(-9, 9, [0]), E = pick([[fois(m), ajoute(p)], [ajoute(p), fois(m)], [CARRE, ajoute(p)], [ajoute(p), CARRE]]), x = rnd(-7, 9, [0, 1]), y = E[0].f(x), z = E[1].f(y), k = E.indexOf(CARRE);
return { x, E, y, z, k, faux: [E[0].f(E[1].f(x)), y, E[1].f(x), ...(k < 0 ? [] : [k ? 2 * y : E[1].f(2 * x)]), ...(k === 0 && x < 0 ? [E[1].f(-x * x)] : [])] };
}, (t) => Math.abs(t.z) <= 144 && Math.abs(t.y) > 1 && new Set([t.x, t.z, ...t.faux]).size === t.faux.length + 2);
return exo({
title: 'Suivre une machine à deux étapes', skill: 'Calculer une image', statement: `Cette machine définit une fonction $${f}$.${machine(E, f)}**Calculer $${f}(${x})$.**`, answer: String(z),
hint1: 'Le nombre écrit entre les parenthèses entre dans la machine, à gauche. Que devient-il en sortant de la première boîte ?', hint2: `En sortant de la première boîte, on a $${E[0].ecrit(x)} = ${y}$. Ce nombre entre dans la deuxième.`,
solution: `On fait entrer $${x}$ dans la machine.\n\nPremière boîte : $${E[0].ecrit(x)} = ${y}$.\n\nDeuxième boîte : $${E[1].ecrit(y)} = ${z}$.\n\nDonc $${f}(${x}) = ${z}$ : l'image de $${x}$ est $${z}$.`,
fautes: ['Tu as utilisé les deux boîtes dans l\'autre ordre. Suis les flèches, de gauche à droite.', 'C\'est le nombre qui sort de la première boîte. Il doit encore passer dans la deuxième.', 'Tu as sauté la première boîte : le nombre passe d\'abord dans celle de gauche.',
'Mettre un nombre au carré, c\'est le multiplier **par lui-même**, et non par $2$.', 'Le carré d\'un nombre négatif est positif : on multiplie le nombre par lui-même, avec son signe.'].slice(0, faux.length).map((m, i) => ({ a: String(faux[i]), m }))
});
},
() => {
const S = pick(SITUATIONS), [a, b] = cherche(S.tire, ([u, v]) => u !== v), dit = pick(S.dit);
return qcm({
title: 'Que veut dire cette égalité ?', skill: 'Interpréter une image dans une situation', statement: `$${S.f}(${S.x})$ est ${S.quoi}.\n\n**Que veut dire l'égalité $${S.f}(${a}) = ${b}$ ?**`, bon: dit(a, b),
faux: [[dit(b, a), `Les deux nombres sont échangés. Entre les parenthèses de $${S.f}(${S.x})$, on écrit ${S.entre}.`], ...S.faux(a, b)],
hint1: `Relis la première phrase : entre les parenthèses, $${S.x}$ désigne ${S.entre}. Et le résultat ?`, hint2: `Ici, $${S.x} = ${a}$, et le résultat est $${b}$. Replace ces deux nombres dans la première phrase, avec leurs unités.`,
solution: `Entre les parenthèses, on lit $${a}$ : c'est ${S.entre}. Le résultat est $${b}$ : c'est ${S.sort}.\n\nL'égalité veut donc dire : « ${dit(a, b)} »`
});
}
],
2: [
() => {
const { a, c, F, u, faux } = cherche(() => {
const a = pick([-3, -2, 2, 3, 4]), c = rnd(-9, 9, [0]), F = (x) => a * x * x + c, [u, v, t] = [rnd(-5, 5, [0]), rnd(-4, 4, [0]), rnd(-5, 5, [0])], w = rnd(-5, -2), z = rnd(-4, 5, [0]);
const pieges = [[w, c - a * w * w, `$(${w})^2$ est le produit de deux nombres négatifs : il est positif. Recalcule l'image de $${w}$.`],
[z, (a * z) ** 2 + c, `Dans $${a}x^2$, seul $x$ est au carré, pas $${a}$. Recalcule l'image de $${z}$ : le carré d'abord, la multiplication ensuite.`],
[t, 2 * a * t + c, `$x^2$ veut dire $x \\times x$, et non $2 \\times x$. Recalcule l'image de $${t}$.`]];
return { a, c, F, u, faux: [[F(v), v, 'Les coordonnées sont échangées. L\'abscisse, écrite en premier, est le départ. L\'ordonnée est son image.'], ...tire(pieges, 2)] };
}, (s) => Math.abs(s.F(s.u)) <= 60 && s.faux.every(([x, y]) => Math.abs(x) <= 30 && Math.abs(y) <= 80 && s.F(x) !== y) && new Set([s.u, ...s.faux.map((p) => p[0])]).size === 4);
const P = (x, y) => `$(${x} ; ${y})$`, calcul = (x) => `$f(${x}) = ${a} \\times ${par(x)}^2 ${plus(c)} = ${nb(F(x))}$`, [e, g] = faux[1];
return qcm({
title: 'Quel point est sur la courbe ?', skill: 'Relier une formule et une courbe', statement: `La fonction $f$ est définie par $f(x) = ${poly([a, 0, c])}$.\n\n**Lequel de ces points est sur la courbe de $f$ ?**`, bon: P(u, F(u)),
faux: faux.map(([x, y, m]) => [P(x, y), m]),
hint1: 'Un point est sur la courbe quand son ordonnée est l\'image de son abscisse. Que faut-il calculer pour chaque point ?', hint2: `Pour ${P(e, g)}, on calcule ${calcul(e)}. Ce n'est pas $${g}$ : ce point n'est pas sur la courbe. Fais pareil avec les autres.`,
solution: `Pour chaque point, on calcule l'image de l'abscisse, puis on la compare à l'ordonnée.\n\n• ${P(u, F(u))} : ${calcul(u)}. C'est l'ordonnée, donc **ce point est sur la courbe**.\n\n${faux.map(([x, y]) => `• ${P(x, y)} : ${calcul(x)}, et non $${y}$.`).join('\n\n')}`
});
},
() => {
const m = rnd(2, 6), p = rnd(-9, 9, [0]), bon = pick(ORDRES), dit = (o) => { const s = o.map((e) => etape(e, m, p)).join(', puis '); return `${s[0].toUpperCase()}${s.slice(1)}.`; };
return qcm({
title: 'Quel programme pour cette formule ?', skill: 'Relier une formule et un programme de calcul', statement: `On choisit un nombre $x$ et on veut calculer $f(x) = ${suivre(bon, m, p)}$.\n\n**Quel programme de calcul faut-il suivre ?**`, bon: dit(bon),
faux: melange(ORDRES.filter((o) => o !== bon)).map((o) => [dit(o), `Ce programme donne $${suivre(o, m, p)}$. ${o[0] === bon[0] ? 'La première étape est la bonne : regarde l\'ordre des deux autres.' : 'Dans la formule, quelle opération porte directement sur $x$ ?'}`]),
hint1: 'Imagine le calcul avec un nombre à la place de $x$ : d\'abord les parenthèses, puis les puissances, puis les multiplications.', hint2: `La première étape est « ${etape(bon[0], m, p)} ». Que faut-il faire ensuite ?`,
solution: `On part de $x$ et on suit l'ordre des calculs :\n\n${bon.map((e, i) => `• ${etape(e, m, p)} : on obtient $${suivre(bon.slice(0, i + 1), m, p)}$${i < 2 ? ' ;' : '.'}`).join('\n\n')}\n\nCe sont les étapes du programme, dans le même ordre.`
});
},
() => {
const { xs, ys, b, R, image } = cherche(() => {
const d = rnd(-3, 1), xs = [0, 1, 2, 3, 4, 5, 6].map((i) => i + d), b = pick(xs), R = tire(xs, pick([2, 2, 3])).sort((s, t) => s - t), ys = xs.map((x) => (R.includes(x) ? b : rnd(-6, 9, [b])));
return { xs, ys, b, R, image: ys[xs.indexOf(b)] };
}, (t) => !t.R.includes(t.b) && !t.R.includes(t.image) && t.image !== t.R.length && t.R.some((x, i) => i && x - t.R[i - 1] > 1) && new Set(t.ys).size === 8 - t.R.length);
const rang = (o) => o.map((i) => R[i]).join(';');
return exo({
title: 'Tous les antécédents dans un tableau', skill: 'Lire des antécédents dans un tableau', statement: `Voici un tableau de valeurs d'une fonction $f$.${tableau([['$x$', ...xs.map((x) => `$${x}$`)], ['$f(x)$', ...ys.map((y) => `$${y}$`)]])}**Dans ce tableau, quels sont tous les antécédents de $${b}$ ?** Les donner dans l'ordre croissant.`,
answer: R.join(';'), acceptedAnswers: (R.length === 2 ? [[1, 0]] : [[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]).map(rang), placeholder: 'Des nombres séparés par ;',
hint1: `Un antécédent de $${b}$ est un départ, et $${b}$ est l'arrivée. Dans quelle ligne du tableau faut-il chercher $${b}$ ?`, hint2: `Dans la ligne de $f(x)$, on trouve $${b}$ à $${R.length}$ endroits. À chaque fois, lis le nombre écrit au-dessus.`,
solution: `On cherche $${b}$ dans la ligne de $f(x)$, celle des images. On l'y trouve $${R.length}$ fois.\n\nAu-dessus, on lit les nombres de départ : ${liste(R.map((x) => `$f(${x}) = ${b}$`))}.\n\nLes antécédents de $${b}$ sont donc ${liste(R.map((x) => `$${x}$`))}.`,
fautes: [{ a: String(image), m: `Tu as cherché $${b}$ dans la première ligne, puis tu as lu son **image**. Un antécédent de $${b}$ est un nombre dont l'image est $${b}$.` }, ...(R.includes(R.length) ? [] : [{ a: String(R.length), m: 'C\'est le **nombre** d\'antécédents. On demande de les écrire.' }]),
...(R.length > 2 ? [{ a: [[0, 1], [0, 2], [1, 2], [1, 0], [2, 0], [2, 1]].map(rang), m: 'Ces deux nombres conviennent, mais il en manque. Relis la ligne de $f(x)$ en entier.' }] : [])]
});
},
() => {
const S = pick(MESURES), ant = rnd(0, 1), { a, b, n, k, i, faux } = cherche(() => {
const a = rnd(...S.a), n = rnd(...S.n), k = rnd(...S.k), b = n - S.s * a * k, i = b + S.s * a * n;
return { a, b, n, k, i, faux: ant ? [i, a * k] : [k, a * n, (b + S.s * a) * n] };
}, (t) => t.b >= S.b[0] && t.b <= S.b[1] && t.i >= S.i[0] && t.i <= S.i[1] && t.a !== t.b && new Set([t.n, t.k, t.i, ...t.faux]).size === t.faux.length + 2);
const signe = S.s < 0 ? '-' : '+', f = `${b} ${signe} ${a}${S.x}`, F = `${S.f}(${S.x})`;
return exo(Object.assign({ title: 'Image ou antécédent : que cherche-t-on ?', skill: 'Traduire une question par une image ou un antécédent', statement: `${S.texte(b, `$${F} = ${f}$`)}\n\n**${(ant ? S.ant : S.image)(n)}**`, hint1: `Dans la question, $${n}$ est-il ${S.entre} ou ${S.sort} ? Cherche ensuite sa place dans l'égalité $${F} = ${f}$.` }, ant ? {
answer: String(k), hint2: `$${n}$ est ${S.sort} : c'est le résultat. On cherche donc $${S.x}$ tel que $${f} = ${n}$.`,
solution: `$${n}$ est ${S.sort}, donc un résultat. On cherche son **antécédent**.\n\nOn résout l'équation $${f} = ${n}$ :\n\n$${S.s < 0 ? '-' : ''}${a}${S.x} = ${n} - ${b}$, soit $${S.s < 0 ? '-' : ''}${a}${S.x} = ${n - b}$, donc $${S.x} = ${k}$.\n\n${S.dit(k, n)}`,
fautes: [{ a: String(i), m: `Tu as remplacé $${S.x}$ par $${n}$ : c'est le calcul d'une image. Mais ici, $${n}$ est ${S.sort}, donc un résultat.` }, { a: String(a * k), m: `C'est la valeur de $${a}${S.x}$, et non celle de $${S.x}$. Il reste une division à faire.` }]
} : {
answer: String(i), hint2: `$${n}$ est ${S.entre} : c'est le départ. On remplace donc $${S.x}$ par $${n}$, et on calcule $${S.f}(${n})$.`,
solution: `$${n}$ est ${S.entre}, donc un départ. On cherche son **image**.\n\n$${S.f}(${n}) = ${b} ${signe} ${a} \\times ${n} = ${b} ${signe} ${a * n} = ${i}$.\n\n${S.dit(n, i)}`,
fautes: [{ a: String(k), m: `Tu as cherché un antécédent, avec l'équation $${f} = ${n}$. Mais ici, $${n}$ est ${S.entre}, donc un départ.` }, { a: String(a * n), m: `Tu as calculé $${a} \\times ${n}$ : c'est seulement ce qui a changé depuis le début. Relis la formule en entier.` }, { a: String((b + S.s * a) * n), m: `La multiplication est prioritaire : calcule d'abord $${a} \\times ${n}$, puis termine.` }]
}));
}
],
3: [
() => {
const S = cherche(() => pick(SEUILS)(), (s) => new Set([s.b - s.a, s.a, s.b, s.a + s.b, s.m - s.a]).size === 5), d = S.b - S.a;
return exo({
title: 'Combien de temps au-dessus d\'un seuil ?', skill: 'Lire deux antécédents pour répondre à une question', statement: `${S.texte}${releve(S)}**${S.question}**`, answer: rep(d),
hint1: `Quand la courbe atteint-elle exactement $${S.N}$ ? Suis l'horizontale qui passe par $${S.N}$ sur l'axe vertical, jusqu'au bout.`, hint2: `Cette horizontale coupe la courbe deux fois : la première à l'abscisse $${nb(S.a)}$. Lis l'autre abscisse, puis calcule la durée entre les deux.`,
solution: `On cherche les antécédents de $${S.N}$. L'horizontale qui passe par $${S.N}$ coupe la courbe en deux points, d'abscisses $${nb(S.a)}$ et $${nb(S.b)}$.${releve(S, true)}Entre ces deux instants, la courbe est au-dessus de l'horizontale. On calcule la durée : $${nb(S.b)} - ${nb(S.a)} = ${nb(d)}$.\n\n${S.conclusion(nb(d))}`,
fautes: [{ a: rep(S.b), m: `C'est le moment où la courbe repasse **au-dessous** de $${S.N}$. On demande une durée : depuis quand est-elle au-dessus ?` }, { a: rep(S.a), m: `C'est le moment où la courbe atteint $${S.N}$ pour la première fois. On demande une durée : jusqu'à quand reste-t-elle au-dessus ?` },
{ a: rep(S.a + S.b), m: 'Tu as additionné les deux instants. Le temps passé entre deux instants se trouve par une soustraction.' }, { a: rep(S.m - S.a), m: `Tu t'es arrêté au sommet. Quand la courbe redescend, elle reste encore un moment au-dessus de $${S.N}$.` }]
});
},
() => {
const xs = [-3, -2, -1, 0, 1, 2, 3, 4], combien = (Y, k) => Y.reduce((n, y, i) => n + (y === k ? 1 : i && (y - k) * (Y[i - 1] - k) < 0 ? 1 : 0), 0);
const { Y, props } = cherche(() => {
const Y = [rnd(-1, 3)]; while (Y.length < 8) { const u = Y[Y.length - 1]; Y.push(rnd(Math.max(-2, u - 4), Math.min(5, u + 4), [u])); }
const y = (x) => Y[x + 3], [a, b, c] = tire(xs, 3), V = [0, 1, 2, 3, 4].map(() => rnd(0, 1) === 1), k = pick([0, 1, 2, 3, 4].filter((v) => combien(Y, v)).concat(9)), n = combien(Y, k), annonce = V[3] ? n : n < 2 ? 2 : n > 3 ? 3 : n + pick([-1, 1]), max = Math.max(...Y), sans = V[4] ? max + 1 : pick(Y);
const echange = xs.filter((x) => y(x) === a && x !== y(a)), autre = echange.length ? pick(echange) : -a, h = (v) => `L'horizontale tracée à la hauteur $${v}$`;
return { Y, a, autre, y, b, c, k, n, V, sans, props: [
{ t: `L'image de $${a}$ est $${V[0] ? y(a) : autre}$.`, v: V[0], p: `On part de $${a}$ sur l'axe horizontal : la courbe est à la hauteur $${y(a)}$, donc $f(${a}) = ${y(a)}$.` },
{ t: V[1] ? `$${b}$ est un antécédent de $${y(b)}$.` : `$${y(b)}$ est un antécédent de $${b}$.`, v: V[1], p: V[1] ? `$f(${b}) = ${y(b)}$ : le point $(${b} ; ${y(b)})$ est sur la courbe.` : `C'est l'inverse : $f(${b}) = ${y(b)}$, donc c'est $${b}$ qui est un antécédent de $${y(b)}$.` },
{ t: `Le point $(${V[2] ? `${c} ; ${y(c)}` : `${y(c)} ; ${c}`})$ est sur la courbe de $f$.`, v: V[2], p: `$f(${c}) = ${y(c)}$ : ${V[2] ? `le point $(${c} ; ${y(c)})$ est donc sur la courbe.` : `c'est le point $(${c} ; ${y(c)})$ qui est sur la courbe. Ici, les coordonnées sont échangées.`}` },
{ t: `$${k}$ a exactement ${['', 'un antécédent', 'deux antécédents', 'trois antécédents', 'quatre antécédents'][annonce]}.`, v: V[3], p: `${h(k)} rencontre la courbe en ${n > 1 ? `$${n}$ points` : 'un seul point'}.${Y.some((v, i) => v === k && (k - Y[i - 1]) * (k - Y[i + 1]) > 0) ? ' Un point où elle la touche sans la traverser compte aussi.' : ''}` },
{ t: `$${sans}$ n'a aucun antécédent.`, v: V[4], p: V[4] ? `${h(sans)} ne rencontre pas la courbe : elle passe au-dessus.` : `${h(sans)} rencontre la courbe : $f(${xs[Y.indexOf(sans)]}) = ${sans}$.` }
] };
}, (t) => t.k < 9 && t.n < 5 && t.k !== t.sans && t.y(t.a) !== t.a && t.V.some((v) => v) && t.V.some((v) => !v) && t.y(t.a) !== t.autre && (t.V[0] || ((t.V[1] || t.autre !== t.b) && (t.V[2] || t.autre !== t.c))) && t.y(t.y(t.b)) !== t.b && t.y(t.y(t.c)) !== t.c && t.y(t.b) !== t.b && t.y(t.c) !== t.c && Math.max(...t.Y) - Math.min(...t.Y) > 3 && t.Y.filter((v, i) => i && i < 7 && (v - t.Y[i - 1]) * (v - t.Y[i + 1]) > 0).length > 1);
return multi({
titre: 'Affirmations sur une courbe', competence: 'Lire une courbe dans les deux sens', sujet: `Voici la courbe d'une fonction $f$, pour $x$ compris entre $-3$ et $4$.${repere({ x: [-3, 4], y: [Math.min(0, ...Y) - 1, Math.max(...Y) + 1], pasX: 1, pasY: 1, courbes: [{ f: lisse(xs, Y), nom: 'f', passe: xs }] })}`,
question: 'Quelles affirmations sont justes ?', propositions: props, indice: 'Une image se lit sur l\'axe vertical, un antécédent sur l\'axe horizontal. Pour chaque affirmation, demande-toi d\'abord de quel axe tu pars.',
indice2: `Commence par « ${props[0].t} » Pars de $${props[0].t.match(/-?\d+/)[0]}$ sur l'axe horizontal, rejoins la courbe, puis lis la hauteur.`
});
},
() => {
const { c, U, F, faux } = cherche(() => {
const c = rnd(-6, 6, [0]), U = tire([-4, -3, -2, -1, 1, 2, 3, 4, 5], 3), tirage = () => pick([[0, rnd(-5, 5, [0])], [pick([-1, 1, 2, 3]), 0], [pick([-1, 1]), rnd(-4, 4, [0])]]), F = tirage(), f = ([a, b], x) => a * x * x + b * x;
return { c, U, F, faux: U.map((u) => { const a = rnd(-1, 2), b = (f(F, u) - a * u * u) / u; return [a, b]; }) };
}, (t) => { const cles = [t.F, ...t.faux].map(String), droites = [t.F, ...t.faux].map(([a]) => a === 0); return new Set(cles).size === 4 && t.faux.every(([a, b]) => Number.isInteger(b) && Math.abs(b) <= 7 && (a || b)) && droites.slice(1).includes(droites[0]) && t.U.every((u) => Math.abs(t.F[0] * u * u + t.F[1] * u + t.c) <= 30); });
const f = ([a, b], x) => a * x * x + b * x + c, ecrit = (P) => `$f(x) = ${poly([...P, c])}$`, xs = [0, ...U].sort((s, t) => s - t), V = U.map((u) => pick(U.filter((v) => v !== u)));
return qcm({
title: 'Retrouver la formule d\'un tableau', skill: 'Relier un tableau et une formule', statement: `Voici un tableau de valeurs d'une fonction $f$.${tableau([['$x$', ...xs.map((x) => `$${x}$`)], ['$f(x)$', ...xs.map((x) => `$${f(F, x)}$`)]])}**Quelle formule convient pour toutes les colonnes ?**`, bon: ecrit(F),
faux: faux.map((P, i) => [ecrit(P), `Cette formule convient pour $0$ et pour $${U[i]}$. Mais pour $${V[i]}$, elle donne $${f(P, V[i])}$, et non $${f(F, V[i])}$. Il faut vérifier toutes les colonnes.`]),
hint1: 'Essaie chaque formule avec les nombres de la première ligne. Dès qu\'un résultat est faux, la formule est à rejeter.', hint2: `La colonne de $0$ ne permet pas de choisir : avec $x = 0$, les quatre formules donnent $${c}$. Essaie avec une autre colonne, puis encore une autre.`,
solution: `On élimine les formules qui donnent un résultat faux :\n\n${faux.map((P, i) => `• ${ecrit(P)} : pour $${V[i]}$, on trouve $${f(P, V[i])}$, et non $${f(F, V[i])}$.`).join('\n\n')}\n\nOn vérifie celle qui reste, ${ecrit(F)}, dans toutes les colonnes :\n\n${xs.map((x) => (!x ? `• $f(0) = ${c}$, car $x$ est remplacé par $0$` : `• $f(${x}) = ${[F[0] ? `${F[0] === 1 ? '' : F[0] === -1 ? '-' : `${F[0]} \\times `}${par(x)}^2` : '', F[1] ? `${F[1] < 0 ? '-' : F[0] ? '+' : ''} ${Math.abs(F[1]) === 1 ? '' : `${Math.abs(F[1])} \\times `}${par(x)}` : ''].join(' ').trim()} ${plus(c)} = ${f(F, x)}$`)).join('\n\n')}`
});
},
() => {
const { mot, a, b, R, code } = cherche(() => { const mot = pick(MOTS), a = rnd(2, 5), b = rnd(-9, 9, [0]), R = [...mot].map((l) => ALPHABET.indexOf(l) + 1); return { mot, a, b, R, code: R.map((x) => a * x + b) }; }, (t) => t.a + t.b > 0 && Math.abs(t.b) !== t.a);
const decale = (d) => (Number.isInteger(d) && R.every((x) => x + d > 0 && x + d < 27) ? R.map((x) => ALPHABET[x + d - 1]).join('') : ''), f = poly([a, b]), signe = 2 * b / a;
return exo({
title: 'Décoder un message', skill: 'Trouver des antécédents par le calcul', statement: `Pour coder un mot, ${prenom().nom} remplace chaque lettre par son rang $x$ dans l'alphabet, puis calcule $f(x) = ${f}$.${rangs()}Voici un mot codé : $${code.join('$ ; $')}$.\n\n**Quel est ce mot ?**`,
answer: mot, acceptedAnswers: [';', '-', ','].map((s) => [...mot].join(s)), placeholder: 'Un mot de quatre lettres', hint1: 'Les nombres du message sont des images. Que faut-il retrouver pour chacun ?', hint2: `Pour la première lettre, résous $${f} = ${code[0]}$. La lettre cherchée a pour rang $x$.`,
solution: `Chaque nombre du message est une image. On cherche son antécédent : c'est le rang de la lettre.\n\n${R.map((x, i) => `• $${f} = ${code[i]}$ donne $${a}x = ${code[i] - b}$, donc $x = ${x}$ : c'est la lettre **${mot[i]}**.`).join('\n\n')}\n\nLe mot est **${mot}**.`,
fautes: [{ a: ['-', ' ', ',', ';'].map((s) => R.join(s)), m: 'Tu as trouvé les rangs. Il reste à remplacer chaque rang par sa lettre.' }, { a: [decale(1), decale(-1)].filter(Boolean), m: `Toutes tes lettres sont décalées d'une case. Le rang de A est $1$. Contrôle la première lettre : son image est-elle $${code[0]}$ ?` },
...(Math.abs(signe) > 1 && decale(signe) ? [{ a: decale(signe), m: `Vérifie ta première lettre : en remplaçant $x$ par son rang dans $${f}$, retrouves-tu $${code[0]}$ ? Regarde le signe quand tu fais passer $${Math.abs(b)}$ de l'autre côté.` }] : [])].filter((t) => t.a.length)
});
}
],
4: [
() => {
const l = pick([[1, 3, 2], [2, 1, 3], [3, 1, 2], [2, 3, 1], [1, 4, 2], [2, 1, 4], [4, 1, 2], [2, 4, 1]]), rang = l.map((v) => l.filter((w) => w < v).length), k = rnd(0, 3);
const pieges = melange([[[...l].reverse(), 'Cette courbe commence par le haut du récipient. L\'eau remplit d\'abord la partie du bas : regarde le début de la courbe.'],
[l.map((v) => 1 / v), 'C\'est l\'inverse : dans une partie large, il faut plus d\'eau pour faire monter le niveau. Il monte donc **moins** vite.'],
[[1, 1, 1], 'Avec cette courbe, le niveau monterait toujours à la même vitesse. Ce n\'est vrai que si le récipient a partout la même largeur.']]);
const choix = pieges.slice(0, k).concat([[l]], pieges.slice(k)), parties = ['du bas', 'du milieu', 'du haut'], taille = ['la plus étroite', 'de largeur moyenne', 'la plus large'];
return exo({
title: 'Défi : un récipient qui se remplit', skill: 'Relier une situation et une courbe', statement: `Ce récipient a trois parties de même hauteur. On y verse de l'eau : chaque seconde, il en tombe la même quantité.${vase(l)}Une seule de ces courbes donne la hauteur de l'eau dans le récipient en fonction du temps.${courbes4(choix.map((c) => c[0]))}**Quel est le numéro de cette courbe ?**`,
answer: String(k + 1), acceptedAnswers: [`courbe ${k + 1}`], placeholder: 'Un numéro',
hint1: 'Imagine que tu verses l\'eau. Où le niveau monte-t-il le plus vite : dans une partie étroite, ou dans une partie large ?', hint2: `La partie du milieu est ${taille[rang[1]]} : c'est là que la courbe est la ${rang[1] ? 'moins' : 'plus'} raide. Compare ensuite le début et la fin.`,
solution: `Dans une partie étroite, le niveau monte vite : la courbe est raide. Dans une partie large, il monte lentement : la courbe est presque plate.\n\nL'eau remplit d'abord le bas. On lit donc le récipient de bas en haut, et la courbe de gauche à droite :\n\n${[0, 1, 2].map((i) => `• la partie ${parties[i]} est ${taille[rang[i]]} : le niveau monte ${['vite', 'à une vitesse moyenne', 'lentement'][rang[i]]}${i < 2 ? ' ;' : '.'}`).join('\n\n')}\n\nC'est la courbe $${k + 1}$.`,
fautes: choix.map(([, m], i) => ({ a: String(i + 1), m })).filter((f) => f.m)
});
},
() => {
const [k, lien, ecrit] = pick([[1, 'ce nombre lui-même', 'ce nombre est'], [2, 'le double de ce nombre', 'son double est'], [3, 'le triple de ce nombre', 'son triple est'], [-1, 'l\'opposé de ce nombre', 'son opposé est']]);
const { a, b, x, faux } = cherche(() => {
const a = rnd(-5, 7, [-1, 0, 1]), x = rnd(-9, 9, [0]), b = (k - a) * x;
return { a, b, x, faux: [[-b, a], [k - b, a], [-b, a + k], [a * k + b, 1]].map(([n, d]) => (d ? rep(n, d) : '')) };
}, (t) => t.x !== k && Math.abs(t.a - k) > 1 && Math.abs(t.b) <= 48 && t.a + k !== 0 && new Set([rep(t.x), ...t.faux]).size === 5), f = poly([a, b]), kx = poly([k, 0]), reste = a - k;
return exo({
title: 'Défi : un nombre et son image', skill: 'Mettre un problème en équation', statement: `La fonction $f$ est définie par $f(x) = ${f}$.\n\nL'image d'un certain nombre par $f$ est **${lien}**.\n\n**Quel est ce nombre ?**`, answer: String(x),
hint1: `Appelle $x$ ce nombre. Son image s'écrit $f(x)$. ${k === 1 ? 'À quoi cette image est-elle égale' : `Comment s'écrit ${lien}`} ?`, hint2: `L'image de $x$ est $${f}$, et ${ecrit} $${kx}$. On résout donc l'équation $${f} = ${kx}$.`,
solution: `On appelle $x$ ce nombre. Son image est $${f}$, et ${ecrit} $${kx}$.\n\nOn résout $${f} = ${kx}$. On regroupe les termes en $x$ d'un côté : $${poly([reste, 0])} = ${-b}$, donc $x = ${x}$.\n\n**Vérification.** $f(${x}) = ${a} \\times ${par(x)} ${plus(b)} = ${a * x + b}$${k === 1 ? '' : `, et ${lien.replace('ce nombre', `$${x}$`)} est $${k * x}$`}. Le nombre cherché est $${x}$.`,
fautes: ['Tu as cherché l\'antécédent de $0$. L\'énoncé dit que l\'image dépend du nombre cherché : elle n\'est pas égale à $0$.', `Tu as cherché l'antécédent de $${k}$. Mais l'image n'est pas $${k}$ : elle dépend du nombre $x$ cherché.`,
`Pour regrouper les termes en $x$, on ${k < 0 ? 'ajoute $x$' : `retranche $${kx}$`} aux deux membres. Vérifie le signe de ce terme.`, `Tu as calculé $f(${k})$. Le nombre de départ n'est pas $${k}$ : il est inconnu, on l'appelle $x$.`].map((m, i) => ({ a: faux[i], m }))
});
},
() => {
const a = rnd(-5, 5, [-1, 0, 1]), d = -rnd(1, 7), c = rnd(-9, 9, [0]), N = a * d + c, f = poly([a, 0, c]);
return ordre({
titre: 'Défi : prouver qu\'un nombre n\'a pas d\'antécédent', competence: 'Démontrer', sujet: `La fonction $f$ est définie par $f(x) = ${f}$. On veut démontrer que $${N}$ n'a **aucun** antécédent par $f$.`,
etapes: [`On cherche un nombre $x$ dont l'image est $${N}$. Il doit vérifier $${f} = ${N}$.`, `On ${c < 0 ? 'ajoute' : 'soustrait'} $${Math.abs(c)}$ aux deux membres : $${a}x^2 = ${a * d}$.`, `On divise les deux membres par $${a}$ : $x^2 = ${d}$.`, `Or un carré n'est jamais négatif : aucun nombre $x$ ne vérifie $x^2 = ${d}$.`, `Donc $${N}$ n'a aucun antécédent par $f$.`],
retenir: `Chercher les antécédents de $${N}$, c'est résoudre l'équation $f(x) = ${N}$. Quand elle n'a pas de solution, ce nombre n'a pas d'antécédent.`, indice: 'Un antécédent est une solution d\'équation. On commence par écrire cette équation, puis on la simplifie peu à peu.'
});
},
() => {
const S = pick(TRAJETS), { c, D, m, a, h, faux } = cherche(() => {
const c = pick(S.c), D = rnd(...S.D), m = rnd(...S.m), v = (x) => Math.round(1e6 * x) / 1e6, a = v(c * D), am = v(a * m);
return { c, D, m, a, h: v(am - c * m * m), faux: [a, am, v(am - 2 * c * m), v(am + c * m * m)] };
}, (t) => t.m < t.D - 1 && t.a <= 2 && t.h >= S.h[0] && t.h <= S.h[1] && t.h !== t.m && t.h !== t.D && new Set([t.h, ...t.faux]).size === 5);
return exo({
title: 'Défi : une trajectoire à compléter', skill: 'Résoudre un problème avec une fonction', statement: `${S.texte(`$h(x) = ax - ${nb(c)}x^2$`, D)}${trajet(D, m, S)}**${S.question(m)}**`, answer: rep(h), placeholder: 'En mètres',
hint1: `Il faut d'abord trouver $a$. À $${D}$ m du départ, quelle est la hauteur ? Écris-le avec $h$.`, hint2: `À $${D}$ m, la hauteur est nulle : $h(${D}) = 0$, donc $${D}a - ${nb(c)} \\times ${D}^2 = 0$. Trouve $a$, puis calcule $h(${m})$.`,
solution: `**On cherche $a$.** À $${D}$ m, la hauteur est nulle : $h(${D}) = 0$, donc $${D}a - ${nb(c)} \\times ${D}^2 = 0$.\n\nAinsi $${D}a = ${nb(Math.round(1e6 * c * D * D) / 1e6)}$, donc $a = ${nb(a)}$ et $h(x) = ${a === 1 ? '' : nb(a)}x - ${nb(c)}x^2$.\n\n**On calcule l'image de $${m}$.** $h(${m}) = ${nb(a)} \\times ${m} - ${nb(c)} \\times ${m}^2 = ${nb(faux[1])} - ${nb(Math.round(1e6 * c * m * m) / 1e6)} = ${nb(h)}$.\n\n${S.conclusion(m, nb(h))}`,
fautes: ['C\'est la valeur de $a$. Il reste à calculer la hauteur demandée, avec la formule complète.', `Tu as calculé seulement $a \\times ${m}$. Il reste à soustraire le terme en $x^2$.`, `$${m}^2$ veut dire $${m} \\times ${m}$, et non $2 \\times ${m}$. Reprends le calcul du deuxième terme.`, 'Le deuxième terme est à soustraire, et non à ajouter : relis la formule.'].map((t, i) => ({ a: rep(faux[i]), m: t }))
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["Org1"] = "bcb9d3";
