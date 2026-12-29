// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateOrg3(tier = 1, mastery = 0) {
return this._h3a_run('Org3', tier, mastery, {
1: ['L', 'readb1', 'lin1', 'point1', 'nature1'],
2: ['L', 'reada2', 'pct2', 'tab2', 'taux2', 'ratio2', 'const2'],
3: ['L', 'expr3', 'graphexpr3', 'ctx3', 'assoc3'],
4: ['L', 'inter4', 'tarif4', 'para4', 'ginter4']
});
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
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_Org3() {
const fausse = rnd(1, 3);
if (Math.random() < 0.5) {
const a = rnd(2, 5); let h, x1, y1, n, d;
do {
h = rnd(2, fausse === 1 ? 8 : 4); x1 = fausse === 1 ? -rnd(1, 3) : rnd(1, 3); y1 = fausse === 2 ? -rnd(1, 8) : rnd(1, 9);
n = a * h + (fausse === 2 ? 2 * y1 : 0); d = h + (fausse === 1 ? 2 * x1 : 0);
} while (d < 2 || n < 1 || n % d);
const x2 = x1 + h, y2 = y1 + a * h;
return {
type: 'relations', sujet: 'coefficient directeur', intro: `La droite de la fonction affine $f : x \\mapsto ax + b$ passe par $A(${x1} ; ${y1})$ et $B(${x2} ; ${y2})$. ${nom()} cherche $a$.`, fausse, v: { a },
lignes: [{ t: `Les abscisses augmentent de $${x2} - ${Math.abs(x1)} = ${d}$.`, c: `${x2}-(${x1}) = ${d}` }, { t: `Les ordonnées augmentent de $${y2} - ${Math.abs(y1)} = ${n}$.`, c: `${y2}-(${y1}) = ${n}` },
fausse === 3 ? `$a = ${fr(d, n)} = ${G.formatFraction(d, n)}$` : `$a = ${fr(n, d)} = ${n / d}$`],
pourquoi: {
1: `L'abscisse de $A$ est négative : de $${x1}$ à $${x2}$, on avance de $${x2} - ${par(x1)} = ${h}$.`,
2: `L'ordonnée de $A$ est négative : de $${y1}$ à $${y2}$, on monte de $${y2} - ${par(y1)} = ${a * h}$.`,
3: 'Le coefficient directeur dit de combien $f(x)$ augmente quand $x$ augmente de $1$ : c\'est la différence des **ordonnées** divisée par celle des abscisses.'
}[fausse],
correction: `$a = ${fr(a * h, h)} = ${a}$.`,
demande: 'Combien vaut $a$ ?', reponse: a, cible: 'a',
indice: fausse === 3 ? 'Teste la valeur trouvée : en avançant de $1$ vers la droite, de combien monte-t-on ?' : 'Place $A$ et $B$ dans un repère. De combien avance-t-on ? De combien monte-t-on ?',
indice2: fausse === 3 ? '$a = \\frac{y_B - y_A}{x_B - x_A}$.' : 'Retirer un nombre négatif, c\'est ajouter son opposé.'
};
}
const a = rnd(2, 5); let x1, p, b;
do { x1 = rnd(1, 3); p = a * x1; b = fausse === 3 ? -rnd(1, p - 1) : rnd(-6, 6, [0]); } while (p + b === x1 || (fausse === 1 && p + b < 1));
const y1 = p + b, L1 = `$${y1} = ${a} \\times ${x1} + b$`;
return {
type: 'relations', sujet: 'ordonnée à l\'origine', intro: `La droite de la fonction affine $f : x \\mapsto ${a}x + b$ passe par $A(${x1} ; ${y1})$. ${nom()} cherche $b$.`, fausse, v: { b },
lignes: { 1: [`$${x1} = ${a} \\times ${y1} + b$`, `$b = ${x1} - ${a * y1}$`, `$b = ${x1 - a * y1}$`], 2: [L1, `$b = ${y1} + ${p}$`, `$b = ${y1 + p}$`], 3: [L1, `$b = ${y1} - ${p}$`, `$b = ${-b}$`] }[fausse],
pourquoi: {
1: `L'abscisse de $A$ est $${x1}$ et son image est l'ordonnée $${y1}$ : ces deux nombres ont été échangés.`,
2: `Pour isoler $b$, on **soustrait** $${p}$ aux deux membres.`,
3: `On retire $${p}$, qui est plus grand que $${y1}$ : le résultat est négatif.`
}[fausse],
correction: `${L1}, donc $b = ${y1} - ${p} = ${b}$.`,
demande: 'Combien vaut $b$ ?', reponse: b, cible: 'b',
indice: fausse === 1 ? `Dans $A(${x1} ; ${y1})$, quel nombre est l'abscisse ? Lequel est son image par $f$ ?` : 'Remplace $b$ par la valeur trouvée dans la première ligne.',
indice2: { 1: 'Remplace $x$ par l\'abscisse de $A$ : le résultat doit être son ordonnée.', 2: 'Le contraire d\'ajouter est soustraire.', 3: 'Refais la dernière soustraction : quel est le signe du résultat ?' }[fausse]
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const L = (x1, y1, x2, y2, c = INK, w = 2) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}"/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_Org3(tier) {
if (tier === 1) {
const versKm = Math.random() < 0.5, mil = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, '\\,');
const [qui, lo, hi] = pick([['Une coureuse', 3, 7], ['Un cycliste', 5, 13], ['Une nageuse avec des palmes', 2, 3], ['Un dauphin', 7, 13], ['Une autruche', 10, 19], ['Un guépard', 20, 30], ['Une voiture', 10, 35], ['Un train', 22, 88], ['Un faucon en piqué', 50, 90], ['Un avion de ligne', 200, 250], ['Un ascenseur de gratte-ciel', 5, 15]]);
const ms = versKm ? rnd(lo, hi) : pick(Array.from({ length: Math.floor(hi / 2.5) - Math.ceil(lo / 2.5) + 1 }, (_, i) => 2.5 * (Math.ceil(lo / 2.5) + i))), kmh = +(ms * 3.6).toFixed(1), verbe = /voiture|train/.test(qui) ? 'roule' : /ascenseur/.test(qui) ? 'monte' : 'avance';
return versKm ? exo({
title: 'Convertir une vitesse en km/h', skill: 'Convertir une grandeur composée', statement: `${qui} ${verbe} à $${ms}$ m/s. Quelle est sa vitesse en km/h ?`, answer: txt(kmh),
hint1: 'Combien de mètres sont parcourus en une heure ?', hint2: 'Une heure compte $3\\,600$ secondes ; un kilomètre, $1\\,000$ mètres.',
solution: `En $1$ h, soit $3\\,600$ s, la distance parcourue est $${ms} \\times 3\\,600 = ${mil(ms * 3600)}$ m, c'est-à-dire $${dec(kmh)}$ km. La vitesse est $${dec(kmh)}$ km/h.`
}) : exo({
title: 'Convertir une vitesse en m/s', skill: 'Convertir une grandeur composée', statement: `${qui} ${verbe} à $${kmh}$ km/h. Quelle est sa vitesse en m/s ?`, answer: txt(ms),
hint1: 'Convertis les kilomètres en mètres et les heures en secondes.', hint2: `$${kmh}$ km, c'est $${mil(kmh * 1000)}$ m, parcourus en $3\\,600$ secondes.`,
solution: `En $1$ h, soit $3\\,600$ s, on parcourt $${kmh}$ km, soit $${mil(kmh * 1000)}$ m. $${mil(kmh * 1000)} \\div 3\\,600 = ${dec(ms)}$ : la vitesse est $${dec(ms)}$ m/s.`
});
}
const v = pick([60, 80, 90, 100, 120]), min = pick([15, 30, 45, 75, 90, 105, 12, 20, 40].filter((t) => (v * t) % 6 === 0));
if (tier === 2) {
const dist = v * min / 60;
return exo({
title: 'Distance, durée et vitesse', skill: 'Utiliser une grandeur composée', statement: `Une voiture roule à la vitesse constante de $${v}$ km/h pendant $${min}$ minutes. Quelle distance parcourt-elle, en km ?`, answer: txt(dist),
hint1: 'La distance est proportionnelle à la durée.', hint2: 'Convertis la durée en heures, ou cherche la distance parcourue en une minute.',
solution: `En $60$ minutes, elle parcourt $${v}$ km. En $${min}$ minutes : $\\dfrac{${v} \\times ${min}}{60} = ${dec(dist)}$ km.\n\nLa fonction qui donne la distance en fonction de la durée est linéaire.`
});
}
if (tier === 3) {
const q = pick([6, 8, 9, 12, 15, 18, 20]), h = rnd(2, 9), V = q * 60 * h / 1000;
return exo({
title: 'Débit d\'un robinet', skill: 'Utiliser une grandeur composée', statement: `Un robinet a un débit de $${q}$ litres par minute. Quel volume d'eau s'écoule en $${h}$ heures, en m³ ?`, answer: txt(V),
hint1: 'Calcule d\'abord le volume en litres.', hint2: `$1$ m³ $= 1\\,000$ L et $${h}$ h $= ${60 * h}$ min.`,
solution: `$${h}$ h $= ${60 * h}$ min. Volume : $${q} \\times ${60 * h} = ${q * 60 * h}$ L. Comme $1$ m³ $= 1\\,000$ L, on obtient $${q * 60 * h} \\div 1000 = ${dec(V)}$ m³.`
});
}
const p = pick([[60, 30], [60, 20], [90, 45], [120, 60], [120, 40], [80, 20], [60, 40], [100, 25], [120, 80], [90, 60]]), D = pick([60, 120, 180, 240, 360].filter((x) => x % p[0] === 0 && x % p[1] === 0).concat(p[0] * p[1] / 10)), t = D / p[0] + D / p[1], moy = 2 * D / t;
return exo({
title: 'Défi : vitesse moyenne d\'un aller-retour', skill: 'Raisonner sur une grandeur composée', statement: `Un trajet de $${dec(D)}$ km est parcouru à $${p[0]}$ km/h à l'aller, puis à $${p[1]}$ km/h au retour. Quelle est la vitesse moyenne sur l'ensemble, en km/h ?`, answer: txt(moy),
hint1: 'La vitesse moyenne est la distance totale divisée par la durée totale : ce n\'est pas la moyenne des deux vitesses.', hint2: 'Calcule la durée de l\'aller, puis celle du retour.',
solution: `Aller : $${dec(D)} \\div ${p[0]} = ${dec(D / p[0])}$ h. Retour : $${dec(D)} \\div ${p[1]} = ${dec(D / p[1])}$ h. Durée totale : $${dec(t)}$ h pour $${dec(2 * D)}$ km.\n\nVitesse moyenne : $${dec(2 * D)} \\div ${dec(t)} = ${dec(moy)}$ km/h. Le trajet lent dure plus longtemps, donc il compte davantage.`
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
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const fr = G.atelier.fr;
const par = G.atelier.par;
const poly = G.atelier.poly;
const repPoly = G.atelier.repPoly;
const rep = G.atelier.rep;
const pl = G.atelier.pl;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const rect = G.atelierFigures.rect;
const cercle = G.atelierFigures.cercle;
const polygone = G.atelierFigures.polygone;
const fig = G.atelierFigures.fig;
const repere = G.atelierFigures.repere;
const pas = ([a, b, p = 1]) => a + p * rnd(0, Math.round((b - a) / p));
const Maj = (s) => s[0].toUpperCase() + s.slice(1);
const exo = (o) => G.atelier.exo({ ...o, fautes: o.fautes.map(({ a, m }) => ({ a: [].concat(a).map((x) => (typeof x === 'number' ? rep(x) : x)), m })) });
const eur = (x) => (Math.round(x * 100) % 100 ? x.toFixed(2).replace('.', '{,}') : nb(Math.round(x)));
const RECITS = [
[[8, 20], [2, 5], 1, 'Une plante mesure #b cm. Elle grandit de #a cm par semaine.', 'Une plante grandit régulièrement.', 'la hauteur de la plante, en centimètres, au bout de $x$ semaines', 'la hauteur de la plante au départ', 'la hauteur gagnée chaque semaine', 'la hauteur de la plante au bout d\'une semaine', 'le nombre de semaines', 'De combien de centimètres la plante grandit-elle en #h semaines ?'],
[[200, 400, 20], [15, 35, 5], -1, 'Une cuve contient #b L d\'eau de pluie. On en utilise #a L par jour pour le potager.', 'L\'eau de pluie d\'une cuve sert à arroser un potager.', 'le volume d\'eau qui reste, en litres, au bout de $x$ jours', 'le volume d\'eau au départ', 'le volume d\'eau utilisé chaque jour', 'le volume d\'eau qui reste au bout d\'un jour', 'le nombre de jours', 'De combien de litres le volume diminue-t-il en #h jours ?'],
[[900, 1400, 50], [200, 350, 50], 1, 'Une randonneuse part à #b m d\'altitude. Elle monte de #a m par heure.', 'Une randonneuse monte vers un sommet.', 'son altitude, en mètres, au bout de $x$ heures', 'son altitude au départ', 'la hauteur montée chaque heure', 'son altitude au bout d\'une heure', 'le nombre d\'heures de marche', 'De combien de mètres monte-t-elle en #h heures ?'],
[[20, 60, 5], [6, 15], 1, 'Une tirelire contient #b €. On y ajoute #a € chaque mois.', 'On met de l\'argent dans une tirelire tous les mois.', 'la somme, en euros, dans la tirelire au bout de $x$ mois', 'la somme dans la tirelire au départ', 'la somme ajoutée chaque mois', 'la somme dans la tirelire au bout d\'un mois', 'le nombre de mois', 'De combien d\'euros la somme augmente-t-elle en #h mois ?'],
[[30, 80, 5], [14, 28], 1, 'Jade a déjà lu #b pages d\'un roman. Elle lit maintenant #a pages par jour.', 'Jade a commencé un roman et continue sa lecture.', 'le nombre de pages lues au bout de $x$ jours', 'le nombre de pages déjà lues au départ', 'le nombre de pages lues chaque jour', 'le nombre total de pages lues au bout d\'un jour', 'le nombre de jours', 'Combien de pages Jade lit-elle en #h jours ?'],
[[14, 28], [6, 6], -1, 'Au niveau de la mer, il fait #b °C. La température baisse de #a °C par kilomètre d\'altitude.', 'Plus on monte en altitude, plus il fait froid.', 'la température, en degrés Celsius, à $x$ km d\'altitude', 'la température au niveau de la mer', 'la baisse de température pour chaque kilomètre', 'la température à un kilomètre d\'altitude', 'l\'altitude, en kilomètres', 'On monte de #h km. De combien de degrés la température baisse-t-elle ?'],
[[30, 50, 5], [42, 60, 2], 1, 'Un plombier demande #b € pour se déplacer, puis #a € par heure de travail.', 'Un plombier vient réparer une fuite.', 'le prix à payer, en euros, pour $x$ heures de travail', 'le prix du déplacement', 'le prix d\'une heure de travail', 'le prix total pour une heure, déplacement compris', 'le nombre d\'heures de travail', 'Le travail dure #h heures de plus que prévu. De combien d\'euros le prix augmente-t-il ?']
];
const recit = () => { const [B, A, s, t, scene, quoi, depart, taux, un, nombre, question] = pick(RECITS), b = pas(B), a = pas(A), v = (t2) => t2.replace('#a', `$${nb(a)}$`).replace('#b', `$${nb(b)}$`); return { a, b, s, dit: v(t), scene, quoi, depart, taux, un, nombre, question }; };
const SIMPLES = [
[[8, 15], 'Un robinet verse #a L d\'eau par minute dans une baignoire vide.', 'le volume d\'eau dans la baignoire, en litres, au bout de $x$ minutes', 'Au bout de $2$ minutes'],
[[2.2, 3.4, 0.2], 'Au marché, un kilogramme de pommes coûte #a €.', 'le prix à payer, en euros, pour $x$ kg de pommes', 'Pour $2$ kg']
];
const traduire = () => {
const T = 'Traduire une situation par une expression', skill = 'Écrire l\'expression d\'une fonction';
if (rnd(1, 4) === 1) {
const [A, t, quoi, deux] = pick(SIMPLES), a = Math.round(pas(A) * 10) / 10;
return exo({
title: T, skill, answerType: 'developpement', answer: repPoly([a, 0]),
statement: `${t.replace('#a', `$${eur(a)}$`)}\n\nOn note $f(x)$ ${quoi}. Donner l'expression de $f(x)$.`,
hint1: `${deux}, quel calcul fais-tu ? Refais le même calcul avec $x$ à la place de $2$.`,
hint2: `${deux}, on calcule $${eur(a)} \\times 2$. Remplace $2$ par $x$.`,
solution: `${deux}, on calcule $${eur(a)} \\times 2$. Pour $x$, on calcule de même $${eur(a)} \\times x$.\n\nDonc $f(x) = ${poly([a, 0])}$. Rien ne s'ajoute au départ : la fonction est linéaire.`,
fautes: [
{ a: [repPoly([1, a])], m: `Tu as ajouté $${eur(a)}$ une seule fois. ${deux}, on le compte deux fois : le calcul est une multiplication.` },
{ a: [`x/${txt(a)}`, `${txt(a)}/x`], m: 'Tu as divisé. Contrôle ta formule avec $x = 2$ : elle doit donner deux fois plus que pour $x = 1$.' }
]
});
}
const { a, b, s, dit, quoi, depart, taux, un } = recit();
return exo({
title: T, skill, answerType: 'developpement', answer: repPoly([s * a, b]),
statement: `${dit}\n\nOn note $f(x)$ ${quoi}. Donner l'expression de $f(x)$.`,
hint1: 'Un des deux nombres est compté une seule fois, au départ. L\'autre se répète $x$ fois : lequel ?',
hint2: `$${nb(a)}$ se répète $x$ fois : cela fait $${poly([a, 0])}$. ${s > 0 ? 'Ajoute-le au' : 'Retire-le du'} nombre de départ.`,
solution: `• $${nb(b)}$, c'est ${depart} : on le compte une seule fois.\n• $${nb(a)}$, c'est ${taux} : on ${s > 0 ? 'l\'ajoute' : 'le retire'} $x$ fois, soit $${poly([a, 0])}$.\n\nDonc $f(x) = ${s > 0 ? poly([a, b]) : `${nb(b)} - ${poly([a, 0])}$, ou encore $f(x) = ${poly([-a, b])}`}$.\n\nContrôle avec $x = 1$ : $${nb(b)} ${s > 0 ? '+' : '-'} ${nb(a)} = ${nb(b + s * a)}$, c'est bien ${un}.`,
fautes: [
{ a: [repPoly([b, a]), repPoly([b, -a])], m: 'Tu as échangé les rôles : la valeur de départ ne se répète pas. C\'est l\'autre nombre, celui qui se répète, qui multiplie $x$.' },
{ a: [repPoly([a + b, 0]), repPoly([b + s * a, 0])], m: 'Ta formule compte les deux nombres $x$ fois. Un seul des deux se répète : l\'autre n\'est compté qu\'une fois, au départ.' },
{ a: [repPoly([a, 0]), repPoly([-a, 0])], m: 'Pour $x = 0$, ta formule donne $0$. Relis la situation : au départ, ce n\'est pas $0$. Il manque un nombre.' },
{ a: [s > 0 ? repPoly([-a, b]) : repPoly([a, b]), repPoly([a, -b])], m: `Contrôle ta formule avec $x = 1$, puis $x = 2$ : le résultat doit ${s > 0 ? 'augmenter' : 'diminuer'} à chaque fois, en partant de $${nb(b)}$.` }
]
});
};
const sensNombre = () => {
const { a, b, s, scene, quoi, depart, taux, un, nombre } = cherche(recit, (r) => r.a !== r.b), surB = rnd(1, 2) === 1, fin = s < 0 && (!surB || rnd(1, 2) === 1);
const f = fin || (s > 0 && rnd(1, 2) === 1) ? `${nb(b)} ${s > 0 ? '+' : '-'} ${poly([a, 0])}` : poly([s * a, b]);
const faux = [
surB ? [Maj(taux), 'C\'est le rôle de l\'autre nombre, écrit devant $x$. Calcule $f(0)$ : lequel des deux nombres reste ?']
: [Maj(depart), 'Au départ, $x = 0$. Calcule $f(0)$ : le nombre écrit devant $x$ disparaît, ce n\'est donc pas lui.'],
[Maj(un), 'Pour le savoir, on calcule $f(1)$ : les deux nombres de la formule servent, pas un seul.'],
[Maj(nombre), 'Ça, c\'est $x$ : il change d\'un calcul à l\'autre. Le nombre de la question, lui, ne change jamais.']
];
return qcm({
title: 'Que représente ce nombre ?', skill: 'Interpréter les coefficients d\'une fonction affine',
statement: `${scene} On note $f(x)$ ${quoi} :\n$$f(x) = ${f}$$\nQue représente le nombre $${nb(surB ? b : a)}$ ?`,
bon: Maj(surB ? depart : taux), faux: melange(faux),
hint1: 'Calcule $f(0)$, puis $f(1)$. Qu\'est-ce qui a changé ?',
hint2: `$f(0) = ${nb(b)}$ et $f(1) = ${nb(b + s * a)}$. Entre les deux, le résultat ${s > 0 ? 'augmente' : 'diminue'} de $${nb(a)}$.`,
solution: `${surB ? `On remplace $x$ par $0$ : $f(0) = ${nb(b)}$. C'est la valeur au départ.` : `$f(0) = ${nb(b)}$ et $f(1) = ${nb(b + s * a)}$. Quand $x$ augmente de $1$, le résultat ${s > 0 ? 'augmente' : 'diminue'} de $${nb(a)}$.`}\n\nLe nombre $${nb(surB ? b : a)}$ représente donc ${surB ? depart : taux}.`
});
};
const DROITES = [C.bleu, C.rouge, C.vert, C.violet];
const NOM = ['(d₁)', '(d₂)', '(d₃)', '(d₄)'];
const coupDoeil = () => {
const cas = pick(['lineaire', 'constante', 'baisse', 'monte', 'origine', 'origine']), P = [0.5, 1, 2], B = [-3, -2, -1, 1, 2, 3], k = pick(B);
const distinctes = (l) => new Set(l.map((d) => d[1])).size === 4 && l.every(([a, b]) => Math.abs(b) <= 3) && new Set(l.map((d) => d.join())).size === 4;
const D = cas === 'origine'
? cherche(() => { const z = pick([1, -1, 0.5, -0.5]); return [[pick([-2, -1, -0.5, 0.5, 1, 2]), k], [z, -z * k], [k, pick([0, ...B])], [pick([-1, 1, 0.5]), pick([0, ...B])]]; }, (l) => distinctes(l) && l[0][0] !== k && l.every(([, b]) => b % 1 === 0))
: cherche(() => [[cas === 'baisse' ? pick(P) : cas === 'monte' ? -pick(P) : pick([1, -1]) * pick(P), 0], [0, pick(B)], [pick(P), pick(B)], [-pick(P), pick(B)]], distinctes);
const juste = { lineaire: 0, constante: 1, monte: 2, baisse: 3, origine: 0 }[cas], M = melange([0, 1, 2, 3]), rang = (i) => `$(d_${M.indexOf(i) + 1})$`;
const demande = { lineaire: 'représente une fonction linéaire', constante: 'représente une fonction constante', monte: 'a un coefficient directeur positif', baisse: 'a un coefficient directeur négatif', origine: `a pour ordonnée à l'origine $${nb(k)}$` }[cas];
const pourquoi = ([a, b]) => {
const sens = a > 0 ? 'monte' : 'descend';
if (cas === 'lineaire') return a ? `Cette droite coupe l'axe vertical en $${nb(b)}$, pas en $0$. Avec une fonction linéaire, l'image de $0$ est $0$.` : 'Cette droite est horizontale : la fonction est constante. Avec une fonction linéaire, l\'image de $0$ est $0$.';
if (cas === 'constante') return `Cette droite ${sens} : les images changent quand $x$ change. Avec une fonction constante, elles sont toutes égales.`;
if (cas === 'origine') return -b / a === k ? `C'est sur l'axe horizontal que cette droite passe en $${nb(k)}$. L'ordonnée à l'origine se lit sur l'axe vertical.` : a === k ? `$${nb(k)}$ est le coefficient directeur de cette droite. Pour l'ordonnée à l'origine, regarde où elle coupe l'axe vertical.` : `Cette droite coupe l'axe vertical en $${nb(b)}$. C'est là, pour $x = 0$, qu'on lit l'ordonnée à l'origine.`;
return a ? `Suis cette droite de gauche à droite : elle ${sens}. Son coefficient directeur est donc ${a > 0 ? 'positif' : 'négatif'}.` : 'Cette droite est horizontale : son coefficient directeur est $0$, ni positif ni négatif.';
};
const [aj, bj] = D[juste];
return qcm({
title: 'Reconnaître une droite d\'un coup d\'œil', skill: 'Lire une droite',
statement: `Quelle droite ${demande} ?\n\n${repere({ x: [-4, 4], y: [-4, 4], pasX: 1, pasY: 1, courbes: M.map((i, r) => ({ f: (x) => D[i][0] * x + D[i][1], nom: NOM[r], c: DROITES[r], passe: [0, 1] })) })}`,
bon: rang(juste), faux: melange([0, 1, 2, 3].filter((i) => i !== juste)).map((i) => [rang(i), pourquoi(D[i])]),
hint1: { lineaire: 'Avec une fonction linéaire, quelle est l\'image de $0$ ?', constante: 'Une fonction constante donne toujours le même résultat. À quoi ressemble sa droite ?', monte: 'Suis chaque droite de gauche à droite, comme quand tu lis.', baisse: 'Suis chaque droite de gauche à droite, comme quand tu lis.', origine: 'L\'ordonnée à l\'origine se lit sur un seul des deux axes. Lequel ?' }[cas],
hint2: { lineaire: 'Sa droite passe par l\'origine du repère, le point $(0 ; 0)$.', constante: 'Cherche une droite horizontale.', monte: 'Coefficient directeur positif : la droite monte.', baisse: 'Coefficient directeur négatif : la droite descend.', origine: `Cherche la droite qui passe par le point $(0 ; ${nb(k)})$, sur l'axe vertical.` }[cas],
solution: `${{ lineaire: `La droite ${rang(juste)} passe par l'origine du repère : l'image de $0$ est $0$. La fonction s'écrit $f(x) = ${poly([aj, 0])}$, elle est linéaire.`, constante: `La droite ${rang(juste)} est horizontale : toutes les images valent $${nb(bj)}$. La fonction s'écrit $f(x) = ${nb(bj)}$, elle est constante.`, monte: `La droite ${rang(juste)} est la seule qui monte de gauche à droite : son coefficient directeur est positif.`, baisse: `La droite ${rang(juste)} est la seule qui descend de gauche à droite : son coefficient directeur est négatif.`, origine: `La droite ${rang(juste)} coupe l'axe vertical au point $(0 ; ${nb(k)})$ : son ordonnée à l'origine est $${nb(k)}$.` }[cas]}`
});
};
const de = (s) => (/^[aeéiouh]/.test(s) ? `d'${s}` : `de ${s}`);
const GRAPHES = [[1, 0.5, 2, 10], [1, 0.5, 3, 10], [1, 0.5, 4, 10], [1, 0, 4, 10], [1, 0, 6, 10], [1, 0, 7, 10], [2, 1, 2, 6], [2, 1, 3, 6], [2, 1, 4, 6], [1.5, 0.5, 4, 8], [1.5, 0.5, 6, 8], [1.5, 1, 2, 8], [1.5, 1, 3, 8], [2, 0.5, 3, 6], [2, 0.5, 6, 6], [2, 0, 6, 6]];
const LIEUX = [['À la patinoire', 'entrée', 'entrées', [4, 5]], ['Au bowling', 'partie', 'parties', [4, 5]], ['À la laverie', 'lavage', 'lavages', [4, 5]], ['Au manège', 'tour', 'tours', [2]], ['Au karting', 'session', 'sessions', [10]]];
const deuxTarifs = () => {
const [lieu, un, des, P] = pick(LIEUX), p = pick(P), cas = pick(['egal', 'ecart', 'budget']), ent = (...l) => l.every((v) => v % 1 === 0);
const { g: [a, b, c, X], m, k } = cherche(() => ({ g: pick(GRAPHES), m: rnd(2, 10), k: rnd(3, 12) }), ({ g: [i, j, l, z], m: u, k: v }) => (cas === 'egal' || (cas === 'ecart' ? u <= z && u !== l / (i - j) && ent(i * u, j * u) && 2 * i * u !== j * u + l && i * u !== 2 * (j * u + l)
: j > 0 && v <= i * z && v > l && ent(v / i, (v - l) / j) && (v - l) / j <= z && v / i !== (v - l) / j)));
const n = c / (a - b), sans = (x) => a * x * p, avec = (x) => (b * x + c) * p, qui = (q) => `$${nb(q)}$ ${pl(q, un, des)}`, u = k / a, v = (k - c) / b;
const D = Math.abs(sans(m) - avec(m)), [bas, prix] = sans(m) < avec(m) ? ['sans', avec(m)] : ['avec', sans(m)];
const o = cas === 'egal' ? {
d: `Pour combien ${de(des)} le prix est-il le même avec et sans carte ?`, answer: rep(n), acceptedAnswers: [`${rep(n)} ${pl(n, un, des)}`],
hint1: 'Que font les deux droites quand les deux prix sont égaux ?', hint2: 'Repère le point où les droites se coupent, puis descends jusqu\'à l\'axe horizontal.',
solution: `Les deux droites se coupent au point $(${nb(n)} ; ${nb(sans(n))})$.\n\nPour ${qui(n)}, le prix est donc le même avec et sans carte : $${nb(sans(n))}$ €.`,
fautes: [{ a: sans(n), m: `C'est un prix, lu sur l'axe vertical. On demande un nombre ${de(des)} : il se lit sur l'axe horizontal.` }]
} : cas === 'ecart' ? {
d: `Pour ${qui(m)}, combien d'euros économise-t-on avec le tarif le moins cher ?`, answer: rep(D),
hint1: `Pars de $${m}$ sur l'axe horizontal. En montant, tu rencontres les deux droites.`, hint2: `Pour ${qui(m)}, on paie $${nb(sans(m))}$ € sans carte. Lis aussi le prix avec carte, puis compare.`,
solution: `Au-dessus de $${m}$, on lit $${nb(sans(m))}$ € sans carte et $${nb(avec(m))}$ € avec carte.\n\n$${nb(prix)} - ${nb(prix - D)} = ${nb(D)}$ : on économise $${nb(D)}$ € en payant ${bas} carte.`,
fautes: [{ a: [rep(sans(m)), rep(avec(m))], m: 'C\'est un des deux prix. L\'économie est l\'écart entre les deux droites : lis aussi l\'autre prix.' }]
} : {
d: `Avec $${nb(k * p)}$ €, combien ${de(des)} peut-on payer au maximum ?`, answer: rep(Math.max(u, v)), acceptedAnswers: [`${rep(Math.max(u, v))} ${pl(Math.max(u, v), un, des)}`],
hint1: `Pars de $${nb(k * p)}$ € sur l'axe vertical. À cette hauteur, tu rencontres les deux droites.`, hint2: `Sans carte, on peut payer ${qui(u)}. Lis aussi le nombre avec carte, puis choisis.`,
solution: `À la hauteur $${nb(k * p)}$, on lit $${nb(u)}$ sur la droite « sans carte » et $${nb(v)}$ sur la droite « avec carte ».\n\nLe plus grand nombre est $${nb(Math.max(u, v))}$ : on peut payer ${qui(Math.max(u, v))} au maximum, ${u > v ? 'sans' : 'avec'} carte.`,
fautes: [{ a: Math.min(u, v), m: 'Tu as suivi une seule des deux droites. Avec la même somme, l\'autre tarif permet d\'aller plus loin.' }]
};
const dessin = repere({
x: [0, X], y: [0, a * X * p], pasX: 1, pasY: p, dit: `Prix total, en euros, selon le nombre ${de(des)}. Sans carte : droite qui passe par (0 ; 0) et (${X} ; ${txt(sans(X))}). Avec carte : droite qui passe par (0 ; ${txt(avec(0))}) et (${X} ; ${txt(avec(X))}).`, courbes: [{ f: sans, nom: 'sans carte', c: C.bleu, passe: [0, X] }, { f: avec, nom: 'avec carte', c: C.rouge, passe: [0, X] }],
plus: ({ X: x, Y: y }) => T(x(X) + 8, y(0) + 34, `nombre ${de(des)}`, { a: 'end', t: 12, c: C.gris }) + T(x(0) - 8, y(a * X * p) - 22, 'prix (en €)', { a: 'start', t: 12, c: C.gris })
});
return exo(Object.assign({ title: 'Lire deux tarifs sur un même graphique', skill: 'Comparer deux fonctions sur un graphique', statement: `${lieu}, on peut payer **sans carte**, ou acheter d'abord une carte et ${b ? 'payer moins cher ensuite' : 'ne plus rien payer ensuite'} (**avec carte**). Voici le prix total selon le nombre ${de(des)}.\n\n${dessin}\n\n${o.d}` }, o, { d: undefined }));
};
const FRAIS = [
['Une imprimerie demande #f € pour régler la machine, puis le même prix pour chaque affiche.', [20, 40, 5], 'affiches', [20, 30, 40], [1.5, 2, 2.5]],
['Un restaurant demande #f € pour la livraison, puis le même prix pour chaque pizza.', [3, 7], 'pizzas', [2, 3, 4], [9, 10, 11, 12]],
['Un fleuriste demande #f € pour la livraison, puis le même prix pour chaque rose.', [5, 9], 'roses', [6, 8, 10], [2, 2.5, 3]],
['Un jardinier demande #f € pour le déplacement, puis le même prix pour chaque heure de travail.', [15, 30, 5], 'heures de travail', [2, 3, 4], [25, 28, 30, 32]]
];
const fraisFixes = () => {
const [t, F, des, N, U] = pick(FRAIS), [f, u, q, k] = cherche(() => [pas(F), pick(U), pick(N), pick([2, 2, 3, 0.5])], (l) => l[3] > 1 || (2 * l[1] * l[2] !== 3 * l[0] && l[1] * l[2] !== l[0])), n = k < 1 ? 2 * q : q, m = k * n, P = f + u * n, R = f + u * m;
const combien = k < 1 ? 'deux fois moins' : k === 2 ? 'deux fois plus' : 'trois fois plus', op = k < 1 ? '\\div 2' : `\\times ${k}`;
return exo({
title: 'Des frais qui ne se paient qu\'une fois', skill: 'Distinguer fonction affine et proportionnalité', answer: rep(R),
statement: `${t.replace('#f', `$${f}$`)} Pour $${n}$ ${des}, on paie $${nb(P)}$ € en tout.\n\nCombien d'euros paie-t-on en tout pour $${m}$ ${des} ?`,
hint1: `De $${n}$ à $${m}$ ${des}, qu'est-ce qui change dans le prix ? Et qu'est-ce qui ne change pas ?`, hint2: `Sans les frais, on paie $${nb(P)} - ${f} = ${nb(P - f)}$ € pour $${n}$ ${des}.`,
solution: `• Sans les frais, $${n}$ ${des} coûtent $${nb(P)} - ${f} = ${nb(P - f)}$ €.\n• Pour ${combien} ${de(des)}, on paie $${nb(P - f)} ${op} = ${nb(R - f)}$ €.\n• On ajoute les frais, une seule fois : $${nb(R - f)} + ${f} = ${nb(R)}$ €.\n\nOn paie $${nb(R)}$ € en tout, et non $${nb(P)} ${op} = ${eur(P * k)}$ € : avec des frais fixes, le prix n'est pas proportionnel à la quantité.`,
fautes: [
{ a: P * k, m: `Tu as ${k < 1 ? 'divisé' : 'multiplié'} tout le prix par $${k < 1 ? 2 : k}$, frais compris. Or les frais ne changent pas : mets-les à part d'abord.` },
{ a: R - f, m: 'C\'est le prix sans les frais. Ils ne dépendent pas de la quantité, mais il faut les payer une fois.' },
{ a: P * k + f, m: 'Tu as ajouté les frais à un prix qui les contenait déjà. Retire-les d\'abord, puis remets-les à la fin.' },
{ a: P - f, m: `Bonne première étape : tu as retiré les frais. Il reste à passer à $${m}$ ${des}, puis à remettre les frais.` }
]
});
};
const ecarts = () => {
const T = 'Raisonner sur les écarts', skill = 'Utiliser le coefficient directeur comme une variation', cas = pick(['recit', 'recit', 'lettre', 'retour']);
if (cas === 'recit') {
const { a, b, s, scene, quoi, taux, question } = recit(), h = rnd(2, 5), E = a * h;
return exo({
title: T, skill, answer: rep(E), ...(/pages/.test(quoi) ? { acceptedAnswers: [`${rep(E)} pages`] } : {}), statement: `${scene} On note $f(x)$ ${quoi} :\n$$f(x) = ${s > 0 && rnd(1, 2) === 1 ? poly([a, b]) : `${nb(b)} ${s > 0 ? '+' : '-'} ${poly([a, 0])}`}$$\n${question.replace('#h', `$${h}$`)}`,
hint1: 'On cherche un écart entre deux résultats. Le nombre de départ compte-t-il ?', hint2: `Quand $x$ augmente de $1$, le résultat change de $${nb(a)}$. Ici, $x$ augmente de $${h}$.`,
solution: `Le nombre $${nb(a)}$, écrit devant $x$, représente ${taux}.\n\nQuand $x$ augmente de $${h}$, le résultat ${s > 0 ? 'augmente' : 'diminue'} de $${h} \\times ${nb(a)} = ${nb(E)}$. Le nombre $${nb(b)}$ ne compte pas : il est le même avant et après.`,
fautes: [{ a: [rep(b + s * E), rep(b + E)], m: `Tu as calculé une valeur de $f(x)$, avec le nombre de départ. On demande seulement de combien le résultat a changé.` }, { a, m: 'C\'est l\'écart quand $x$ augmente de $1$ seulement. Relis de combien $x$ augmente ici.' }]
});
}
const a = pick([2, 3, 4, 5, 6, 1.5, 2.5]), s = cas === 'retour' ? 1 : pick([1, -1]), b = rnd(-9, 9, [0]), h = rnd(2, 9) * (a % 1 ? 2 : 1), E = a * h, sens = s > 0 ? 'augmente' : 'diminue';
const f = `$f$ est la fonction affine définie par $f(x) = ${poly([s * a, b])}$.`;
if (cas === 'lettre') {
return exo({
title: T, skill, answer: rep(E), statement: `${f}\n\nQuand $x$ augmente de $${h}$, de combien $f(x)$ ${sens}-t-il ?`,
hint1: `De combien $f(x)$ ${sens}-t-il quand $x$ augmente de $1$ ?`, hint2: `$f(x)$ ${sens} de $${nb(a)}$ chaque fois que $x$ augmente de $1$.`,
solution: `Quand $x$ augmente de $1$, $f(x)$ ${sens} de $${nb(a)}$. Quand $x$ augmente de $${h}$, $f(x)$ ${sens} donc de $${h} \\times ${nb(a)} = ${nb(E)}$.\n\nContrôle : $f(0) = ${nb(b)}$ et $f(${h}) = ${nb(b + s * E)}$. L'écart est bien $${nb(E)}$.`,
fautes: [{ a: [rep(b + s * E), rep(b + E)], m: `Tu as calculé une image. On cherche un écart : compare $f(0)$ et $f(${h})$, par exemple.` }, { a, m: 'C\'est l\'écart quand $x$ augmente de $1$ seulement. Relis de combien $x$ augmente ici.' }]
});
}
return exo({
title: T, skill, answer: rep(h), statement: `${f}\n\nDe combien faut-il augmenter $x$ pour que $f(x)$ augmente de $${nb(E)}$ ?`,
hint1: 'De combien $f(x)$ augmente-t-il quand $x$ augmente de $1$ ?', hint2: `$f(x)$ augmente de $${nb(a)}$ à chaque fois. Combien de fois faut-il le faire pour gagner $${nb(E)}$ ?`,
solution: `Quand $x$ augmente de $1$, $f(x)$ augmente de $${nb(a)}$. Pour gagner $${nb(E)}$, il faut donc augmenter $x$ de $${nb(E)} \\div ${nb(a)} = ${h}$.\n\nContrôle : $f(0) = ${nb(b)}$ et $f(${h}) = ${nb(b + E)}$. L'écart est bien $${nb(E)}$.`,
fautes: [{ a: (E - b) / a, m: `Tu as cherché $x$ tel que $f(x) = ${nb(E)}$. Or $${nb(E)}$ est une augmentation : le nombre $${nb(b)}$ ne compte pas.` }, { a: E * a, m: `Tu as multiplié par $${nb(a)}$. Quand $x$ augmente de $1$, $f(x)$ gagne déjà $${nb(a)}$ : cherche combien de fois.` }]
});
};
const MESURES = [
['Au printemps, une couche de neige fond régulièrement.', 'elle mesure', 'cm', 'jours', 1, -1, [4, 9], [70, 120], 'Combien de centimètres la couche mesurait-elle au départ ?', 'la couche perd', 'perdu'],
['Une voiture consomme toujours autant d\'essence pour $100$ km.', 'il reste', 'L', 'km', 100, -1, [5, 7], [48, 60], 'Combien de litres d\'essence y avait-il au départ ?', 'la voiture consomme', 'consommé'],
['Un bambou grandit chaque jour de la même hauteur.', 'il mesure', 'cm', 'jours', 1, 1, [7, 15], [30, 80], 'Combien de centimètres mesurait-il au départ ?', 'le bambou gagne', 'gagné'],
['Pendant une crue, le niveau d\'une rivière monte régulièrement.', 'il est de', 'cm', 'heures', 1, 1, [6, 15], [50, 110], 'Quel était le niveau au départ, en centimètres ?', 'le niveau gagne', 'gagné']
];
const versDepart = () => {
const [t, mesure, u, ux, k, s, A, B, question, agit, fait] = pick(MESURES), a = pas(A), b = pas(B), [i, d] = cherche(() => [rnd(2, 4), rnd(2, 5)], ([p, q]) => p !== q && b + s * a * (p + q) > 5);
const j = i + d, y = (n) => b + s * a * n, E = a * d, un = k === 1 ? `par ${ux === 'heures' ? 'heure' : 'jour'}` : `pour $${k}$ km`;
return exo({
title: 'Deux mesures pour retrouver le départ', skill: 'Retrouver une fonction affine avec deux valeurs', answer: rep(b),
statement: `${t} Après $${k * i}$ ${ux}, ${mesure} $${y(i)}$ ${u}. Après $${k * j}$ ${ux}, ${mesure} $${y(j)}$ ${u}.\n\n${question}`,
hint1: `Compare les deux mesures : quel est l'écart, et en combien ${de(ux)} ?`,
hint2: `Entre les deux mesures, ${agit} $${E}$ ${u} en $${k * d}$ ${ux}. Calcule ce que ${agit} ${un}, puis reviens au départ.`,
solution: `• Entre les deux mesures, il y a $${k * j} - ${k * i} = ${k * d}$ ${ux}, et ${agit} $${s > 0 ? `${y(j)} - ${y(i)}` : `${y(i)} - ${y(j)}`} = ${E}$ ${u}.\n• $${E} \\div ${d} = ${a}$ : ${agit} $${a}$ ${u} ${un}.\n• Pendant les $${k * i}$ ${ux === 'heures' ? 'premières' : 'premiers'} ${ux}, cela fait $${i} \\times ${a} = ${i * a}$ ${u} ${s > 0 ? 'de plus' : 'de moins'}.\n• On revient au départ : $${y(i)} ${s > 0 ? '-' : '+'} ${i * a} = ${b}$.\n\nLa réponse est $${b}$ ${u}. C'est la valeur pour $x = 0$ : l'ordonnée à l'origine de la fonction affine.`,
fautes: [
{ a, m: `C'est ce que ${agit} ${un}. Il reste à revenir au départ, $${k * i}$ ${ux} avant la première mesure.` },
{ a: y(2 * i), m: `Tu as continué dans le même sens. Pour revenir au départ, on ${s > 0 ? 'retire' : 'rajoute'} ce qui a été ${fait}.` },
{ a: y(i) - s * a, m: `Tu es revenu d'un seul pas en arrière. Entre le départ et la première mesure, il y a $${k * i}$ ${ux}.` },
{ a: y(i) - s * E, m: `Tu as ${s > 0 ? 'retiré' : 'rajouté'} tout l'écart entre les deux mesures. Or cet écart correspond à $${k * d}$ ${ux}, pas à $${k * i}$.` }
]
});
};
const valeurFausse = () => {
const a = pick([2, 3, 4, 5, -2, -3, -4, -5]), b = rnd(-9, 9), w = rnd(1, 3), f = (x) => a * x + b;
const X = cherche(() => { const l = [rnd(-4, 0)]; for (let i = 0; i < 4; i++) l.push(l[i] + pick([1, 1, 2, 3])); return l; }, (l) => l[w] - l[w - 1] > 1 && l[w + 1] - l[w] !== l[w] - l[w - 1] && f(l[w - 1]) !== 0 && f(l[w + 1]) !== 2 * a && f(l[w - 1]) + f(l[w + 1]) !== 2 * a);
const Y = X.map(f), juste = Y[w], g = X[w] - X[w - 1]; Y[w] = Y[w - 1] + a;
const p = w === 1 ? 2 : 0, pente = (i) => `de $${X[i]}$ à $${X[i + 1]}$ : $${X[i + 1] - X[i] === 1 ? `${Y[i + 1]} - ${par(Y[i])}` : `\\dfrac{${Y[i + 1]} - ${par(Y[i])}}{${X[i + 1] - X[i]}}`} = ${fr(Y[i + 1] - Y[i], X[i + 1] - X[i])}$`;
return exo({
title: 'Une valeur fausse dans un tableau', skill: 'Reconnaître une fonction affine dans un tableau', answer: rep(juste),
statement: `Un élève a calculé cinq images par une fonction affine $f$. Une seule est fausse.${tableau([['$x$', ...X.map((x) => `$${x}$`)], ['$f(x)$', ...Y.map((y) => `$${y}$`)]])}Quelle valeur faut-il écrire à la place de l'image fausse ?`,
hint1: 'Quand $x$ augmente de $1$, $f(x)$ change toujours du même nombre. Regarde bien les sauts de la première ligne.',
hint2: `De $x = ${X[p]}$ à $x = ${X[p + 1]}$, tout est juste : le coefficient directeur est $${a}$. Contrôle les autres colonnes.`,
solution: `On calcule le coefficient directeur entre deux colonnes voisines :\n${[0, 1, 2, 3].map((i) => `• ${pente(i)}`).join(' ;\n')}.\n\nLes deux résultats qui ne valent pas $${a}$ utilisent tous les deux $f(${X[w]})$ : c'est l'image fausse.\n\nDe $${X[w - 1]}$ à $${X[w]}$, $x$ augmente de $${g}$, donc $f(${X[w]}) = ${Y[w - 1]} + ${g} \\times ${par(a)} = ${juste}$. L'élève avait oublié que $x$ augmente de $${g}$, et non de $1$.`,
fautes: [
{ a: Y[w], m: 'Tu as trouvé la colonne qui ne va pas. Mais cette valeur est la fausse : calcule maintenant celle qui devrait y être.' },
{ a: (Y[w - 1] + Y[w + 1]) / 2, m: 'Tu as pris le milieu des deux images voisines. Or, sur la première ligne, les nombres ne sont pas régulièrement espacés.' },
{ a: Y[w + 1] - a, m: 'Tu as reculé d\'une colonne comme si $x$ changeait de $1$. Regarde l\'écart sur la première ligne.' },
{ a, m: 'C\'est le coefficient directeur : bonne première étape. Sers-t\'en pour trouver la colonne fausse, puis la corriger.' }
].filter((e) => e.a !== juste)
});
};
const TRAJETS = [
['Un train roule à vitesse constante.', 'à la gare', [60, 90, 120], 10],
['Une cycliste roule à vitesse constante.', 'au village', [12, 18, 24], 2],
['Un bateau avance à vitesse constante.', 'au port', [15, 30, 45], 5],
['Un randonneur marche à vitesse constante.', 'au refuge', [3, 6], 1]
];
const vitesseLue = () => {
const [t, lieu, V, p] = pick(TRAJETS), v = pick(V), s = pick([1, 1, -1]), E = v / 3, bout = Math.ceil(v * 50 / 60 / p - 1e-9) * p, m = p * cherche(() => rnd(0, 3), (k) => s > 0 || ![1, 4 / 3, 5 / 3].some((c) => Math.abs(bout + p * k - c * v) < 1e-9)), M = bout + m;
const d = s > 0 ? m : M, f = (x) => d + s * v * x / 60, dix = (x) => rep(Math.round(x * 100) / 100), partiel = [10, 20, 30, 40, 50].map((x) => dix(v * x / 60));
return exo({
title: 'Lire une vitesse sur un graphique', skill: 'Interpréter un coefficient directeur', answer: rep(v),
statement: `${t} Le graphique donne sa distance ${lieu} ${s > 0 ? 'de départ' : 'd\'arrivée'}, en kilomètres, selon le temps écoulé depuis midi.\n\n${repere({
        x: [0, 50], y: [0, M], pasX: 10, pasY: p, courbes: [{ f, c: C.bleu, passe: [0, 20, 40] }],
        plus: ({ X, Y }) => T(X(50) + 8, Y(0) + 34, 'temps (en min)', { a: 'end', t: 12, c: C.gris }) + T(X(0) - 8, Y(M) - 22, 'distance (en km)', { a: 'start', t: 12, c: C.gris })
      })}\n\nQuelle est sa vitesse, en km/h ?`,
hint1: 'Choisis deux points faciles à lire. De combien la distance change-t-elle entre les deux, et en combien de minutes ?',
hint2: `En $20$ min, la distance passe de $${nb(d)}$ km à $${nb(f(20))}$ km. Combien de fois $20$ min y a-t-il dans une heure ?`,
solution: `• À midi, on lit $${nb(d)}$ km. Au bout de $20$ min, on lit $${nb(f(20))}$ km.\n• En $20$ min, la distance ${s > 0 ? 'augmente' : 'diminue'} de $${nb(Math.max(d, f(20)))} - ${nb(Math.min(d, f(20)))} = ${nb(E)}$ km.\n• Dans une heure, il y a $3$ fois $20$ min : $3 \\times ${nb(E)} = ${nb(v)}$ km.\n\nLa vitesse est de $${nb(v)}$ km/h.${s < 0 ? ' La droite descend, car on se rapproche de l\'arrivée, mais une vitesse est un nombre positif.' : d === 1 ? ' Le kilomètre lu à midi ne compte pas : il a été parcouru avant.' : d ? ` Les $${nb(d)}$ km lus à midi ne comptent pas : ils ont été parcourus avant.` : ''}`,
fautes: [
...(d ? [{ a: [20, 40, 50].map((x) => dix(f(x) * 60 / x)).filter((x) => x !== '0' && !partiel.includes(x)), m: 'Tu as divisé une distance lue par le temps. À midi, la distance n\'était pas $0$ : cherche plutôt de combien elle a changé.' }] : []),
{ a: partiel, m: 'C\'est la distance parcourue en moins d\'une heure. La vitesse en km/h est la distance parcourue en une heure entière.' },
{ a: rep(Math.round(v / 60 * 1000) / 1000), m: 'C\'est une vitesse en kilomètres par minute. On la veut en kilomètres par heure : une heure contient soixante minutes.' }
]
});
};
const evolutions = () => {
const pc = (x) => `$${nb(x)}\\,\\%$`, n = (x) => `$${nb(Math.round(x * 1e4) / 1e4)}$`, t = rnd(2, 9), r = pick([10, 20, 30, 40, 60, 70, 80, 90]), d = pick([10, 20, 30, 40]), e = pick([10, 30, 40, 50]), V = () => rnd(1, 2) === 1;
const reste = (1 - d / 100) ** 2, retour = (1 + e / 100) * (1 - e / 100);
const paires = [
V() ? { t: `Augmenter de ${pc(t)}, c'est multiplier par ${n(1 + t / 100)}.`, v: true, p: `On garde $100\\,\\%$ et on ajoute ${pc(t)} : cela fait ${pc(100 + t)}, soit ${n(1 + t / 100)}.` }
: { t: `Augmenter de ${pc(t)}, c'est multiplier par ${n(1 + t / 10)}.`, v: false, p: `Multiplier par ${n(1 + t / 10)}, c'est augmenter de ${pc(10 * t)}. Pour ${pc(t)}, on multiplie par ${n(1 + t / 100)}.` },
V() ? { t: `Multiplier par ${n(r / 100)}, c'est baisser de ${pc(100 - r)}.`, v: true, p: `Il reste ${pc(r)} de la valeur, donc elle a baissé de $100\\,\\% - ${r}\\,\\% = ${100 - r}\\,\\%$.` }
: { t: `Multiplier par ${n(r / 100)}, c'est baisser de ${pc(r)}.`, v: false, p: `${pc(r)}, c'est ce qui reste. La baisse est de $100\\,\\% - ${r}\\,\\% = ${100 - r}\\,\\%$.` },
{ t: `Baisser de ${pc(d)}, puis encore de ${pc(d)}, c'est baisser de ${pc(2 * d)}.`, v: false, p: `$${nb(1 - d / 100)} \\times ${nb(1 - d / 100)} = ${nb(Math.round(reste * 1e4) / 1e4)}$ : il reste ${pc(Math.round(reste * 100))}, la baisse est de ${pc(Math.round(100 - reste * 100))}. La seconde baisse porte sur une valeur plus petite.` },
V() ? { t: 'Augmenter de $100\\,\\%$, c\'est doubler.', v: true, p: 'On ajoute la valeur entière à elle-même : $1 + 1 = 2$.' } : { t: 'Augmenter de $200\\,\\%$, c\'est doubler.', v: false, p: '$1 + 2 = 3$ : augmenter de $200\\,\\%$, c\'est tripler. Doubler, c\'est augmenter de $100\\,\\%$.' },
V() ? { t: 'Doubler, puis baisser de $50\\,\\%$, c\'est revenir au départ.', v: true, p: '$2 \\times 0{,}5 = 1$ : on retrouve la valeur de départ.' } : { t: `Augmenter de ${pc(e)}, puis baisser de ${pc(e)}, c'est revenir au départ.`, v: false, p: `$${nb(1 + e / 100)} \\times ${nb(1 - e / 100)} = ${nb(Math.round(retour * 1e4) / 1e4)}$ : ce n'est pas $1$. La baisse porte sur une valeur plus grande que la hausse.` }
];
const propositions = cherche(() => tire(paires, 4), (l) => l.some((x) => x.v) || !paires.some((x) => x.v));
if (!propositions.some((x) => x.v)) propositions[0] = { t: 'Baisser de $50\\,\\%$, c\'est diviser par $2$.', v: true, p: 'On multiplie par $1 - 0{,}5 = 0{,}5$, ce qui revient à diviser par $2$.' };
return multi({
titre: 'Hausses et baisses : quelles phrases sont vraies ?', competence: 'Utiliser un coefficient multiplicateur', sujet: 'Voici quatre phrases sur des hausses et des baisses.', question: 'Quelles phrases sont vraies ?', propositions,
indice: 'Essaie chaque phrase avec une valeur de départ de $100$.', indice2: 'Une hausse ou une baisse, c\'est une multiplication : écris le coefficient de chaque phrase.'
});
};
const rangee = (n, c, e, y) => {
const w = 20 * c + 8, x0 = -n * w / 2; let s = '';
for (let i = 0; i < n; i++) {
s += rect(x0 + i * w, y, w, 30, { fond: C.orange, f: 0.25, w: 1.6 });
for (let k = 0; k < c; k++) for (const h of [y - 9, y + 39]) s += cercle(x0 + i * w + 14 + 20 * k, h, 5.5, { fond: C.bleu, f: 0.7, c: C.bleu, w: 1 });
}
for (let k = 0; k < e; k++) for (const x of [x0 - 9, x0 + n * w + 9]) s += cercle(x, y + (e === 1 ? 15 : 7 + 16 * k), 5.5, { fond: C.bleu, f: 0.7, c: C.bleu, w: 1 });
return s;
};
const tables = () => {
const [c, e] = pick([[2, 1], [3, 1], [2, 2], [3, 2]]), a = 2 * c, b = 2 * e, [n, t] = cherche(() => [rnd(7, 18), rnd(1, b)], ([p, q]) => p !== a + b && (q === b || Math.ceil((a * p + q) / (a + b)) !== p - 1)), N = a * n + t, places = (k) => a * k + b, exact = t === b, x = Math.round((N - b) / a * 100) / 100;
const dessin = fig(`Tables rectangulaires mises bout à bout, avec ${c} chaises sur chaque long côté d'une table et ${e} ${pl(e, 'chaise')} à chaque bout de la rangée. Avec 1 table, ${places(1)} chaises ; avec 2 tables, ${places(2)} chaises ; avec 3 tables, ${places(3)} chaises.`, [1, 2, 3].map((k) => rangee(k, c, e, 70 * k)).join(''));
return exo({
title: 'Défi : des tables bout à bout', skill: 'Modéliser par une fonction affine', answer: rep(n), acceptedAnswers: [`${n} tables`],
statement: `Pour une fête, on met des tables bout à bout, en une seule rangée. Voici les chaises autour de $1$, $2$ et $3$ tables.\n\n${dessin}\n\nOn attend $${N}$ personnes. Combien de tables faut-il au minimum ?`,
hint1: 'Compte les chaises autour de $1$, $2$, puis $3$ tables. De combien augmente leur nombre à chaque fois ?',
hint2: `Chaque table ajoutée apporte $${a}$ chaises. Avec $x$ tables, il y a $${a}x + ${b}$ chaises.`,
solution: `• Avec $1$, $2$, $3$ tables, il y a $${places(1)}$, $${places(2)}$, $${places(3)}$ chaises : chaque table ajoutée apporte $${a}$ chaises.\n• Les $${b}$ chaises des deux bouts ne se répètent pas. Pour $x$ tables, il y a donc $f(x) = ${a}x + ${b}$ chaises.\n• On cherche quand $${a}x + ${b}$ atteint $${N}$ : $${a}x = ${N - b}$ donne $x ${a * x === N - b ? '=' : '\\approx'} ${nb(x)}$.${exact ? '' : ' On prend le nombre entier au-dessus, car il faut asseoir tout le monde.'}\n\nContrôle : $f(${n - 1}) = ${places(n - 1)}$, c'est trop peu ; $f(${n}) = ${places(n)}$, cela suffit. Il faut $${n}$ tables.`,
fautes: [
{ a: Math.ceil(N / (a + b)), m: `Tu as compté $${a + b}$ places par table. Mais quand deux tables se touchent, il n'y a plus de chaises entre elles.` },
{ a: Math.ceil(N / a), m: `Tu as oublié les $${b}$ chaises des deux bouts de la rangée : elles aussi accueillent du monde.` },
...(exact ? [] : [{ a: n - 1, m: `Compte les places avec ce nombre de tables : $${a} \\times ${n - 1} + ${b} = ${places(n - 1)}$. Tout le monde est-il assis ?` }])
]
});
};
const ABONNES = [['Un théâtre', 'spectacle', 'spectacles', [14, 22]], ['Un aquarium', 'visite', 'visites', [9, 15]], ['Un centre équestre', 'séance', 'séances', [16, 24]], ['Un parc de loisirs', 'journée', 'journées', [18, 28]]];
const fixerTarif = () => {
const [lieu, un, des, P] = pick(ABONNES), p = pas(P), n = rnd(4, 12), [r, S] = cherche(() => { const x = rnd(3, p - 2); return [x, (p - x) * n]; }, ([x, y]) => y !== p && y / n !== x && y >= 15 && y <= 90), prix = rnd(1, 2) === 1;
return exo({
title: 'Défi : fixer un tarif', skill: 'Choisir un coefficient pour que deux droites se coupent au bon endroit', answer: rep(prix ? r : S),
statement: `${lieu} fait payer $${p}$ € ${un === 'spectacle' ? 'le' : 'la'} ${un}. Le directeur veut créer un abonnement : ${prix ? `on paie $${S}$ € au départ, puis un prix réduit pour chaque ${un}` : `on paie une somme au départ, puis seulement $${r}$ € par ${un}`}.\n\nIl veut que les deux tarifs coûtent autant pour $${n}$ ${des}. ${prix ? 'Quel doit être le prix réduit, en euros ?' : 'Quelle somme faut-il payer au départ, en euros ?'}`,
hint1: `Calcule d'abord ce que coûtent $${n}$ ${des} sans abonnement.`,
hint2: prix ? `Sans abonnement, on paie $${n} \\times ${p} = ${n * p}$ €. Avec l'abonnement, $${S}$ € sont déjà payés : que reste-t-il pour les $${n}$ ${des} ?` : `Sans abonnement, on paie $${n} \\times ${p} = ${n * p}$ €. Avec l'abonnement, les $${n}$ ${des} coûtent $${n} \\times ${r} = ${n * r}$ €, sans compter la somme de départ.`,
solution: `Sans abonnement, $${n}$ ${des} coûtent $${n} \\times ${p} = ${n * p}$ €. L'abonné doit payer autant.\n\n${prix ? `• Il paie déjà $${S}$ € au départ. Il reste $${n * p} - ${S} = ${n * p - S}$ € pour $${n}$ ${des}.\n• $${n * p - S} \\div ${n} = ${r}$ : le prix réduit doit être de $${r}$ €.` : `• Il paie $${n} \\times ${r} = ${n * r}$ € pour les ${des}.\n• $${n * p} - ${n * r} = ${S}$ : il faut payer $${S}$ € au départ.`}\n\nLes droites des fonctions $x \\mapsto ${p}x$ et $x \\mapsto ${r}x + ${S}$ se coupent alors au point d'abscisse $${n}$.`,
fautes: prix ? [
{ a: S / n, m: `C'est la part de l'abonnement dans chaque ${un}, donc ce que l'abonné doit économiser à chaque fois. Que paie-t-il alors ?` },
{ a: n * p - S, m: `C'est ce qui reste à payer pour les $${n}$ ${des}. Il faut maintenant le prix d'une seule.`.replace('d\'une seule', un === 'spectacle' ? 'd\'un seul' : 'd\'une seule') },
{ a: (n * p + S) / n, m: 'Tu as ajouté l\'abonnement au prix total. Il est déjà payé : il faut le retirer de ce qui reste à payer.' }
] : [
{ a: n * p, m: 'C\'est le prix total sans abonnement. L\'abonné paie déjà quelque chose à chaque fois : retire-le.' },
{ a: n * r, m: `C'est ce que l'abonné paie pour les $${n}$ ${des}. Compare avec le prix total sans abonnement.` },
{ a: p - r, m: `C'est l'économie pour ${un === 'spectacle' ? 'un seul' : 'une seule'} ${un}. Il faut la compter $${n}$ fois.` }
]
});
};
const compenser = () => {
const hausse = rnd(1, 2) === 1, prix = rnd(1, 2) === 1;
const [h, d] = pick([[25, 20], [150, 60], ...(prix ? [[60, 37.5]] : []), ...(prix && hausse ? [] : [[300, 75], [400, 80]])]), x = hausse ? h : d, y = hausse ? d : h;
const k = hausse ? 1 + h / 100 : 1 - d / 100, inv = Math.round(1e6 / k) / 1e6, pc = (v) => `$${nb(v)}\\,\\%$`, somme = prix ? eur : nb, N = somme(100 * k), [fait, defait, inverse] = hausse ? ['augmente', 'baisse', 'baisser'] : ['baisse', 'augmente', 'augmenter'];
const [t, suite, u] = prix ? [`Un magasin ${fait} un prix de ${pc(x)}. Il veut ensuite revenir exactement au prix de départ.`, `De quel pourcentage doit-il ${inverse} le nouveau prix ?`, '€']
: pick([[`${hausse ? 'L\'été' : 'L\'hiver'}, le nombre de visiteurs d'un château ${fait} de ${pc(x)}. ${hausse ? 'À l\'automne' : 'Au printemps'}, il revient exactement au nombre de départ.`, `De quel pourcentage ce nombre ${defait}-t-il ${hausse ? 'à l\'automne' : 'au printemps'} ?`, 'visiteurs'],
[`En mars, le nombre de vues d'une chaîne vidéo ${fait} de ${pc(x)}. En avril, il revient exactement au nombre de départ.`, `De quel pourcentage ce nombre ${defait}-t-il en avril ?`, 'vues']]);
return exo({
title: 'Défi : revenir à la valeur de départ', skill: 'Enchaîner deux coefficients multiplicateurs', answer: rep(y), statement: `${t}\n\n${suite}`,
hint1: `Pars de $100$ ${u}. Combien en obtient-on après la première évolution ?`,
hint2: `$100$ ${u} deviennent $${N}$ ${u}. Pour revenir, il faut ${hausse ? 'retirer' : 'ajouter'} $${somme(x)}$. Quel pourcentage de $${N}$ cela représente-t-il ?`,
solution: `On part de $100$ ${u}. Après la première évolution, on obtient $100 \\times ${nb(k)} = ${N}$ ${u}.\n\nPour revenir à $100$, il faut ${hausse ? 'retirer' : 'ajouter'} $${somme(x)}$. Mais le pourcentage se calcule maintenant sur $${N}$ :\n$$\\frac{${somme(x)}}{${N}} = ${nb(y / 100)}$$\nIl faut donc ${inverse} de ${pc(y)}.\n\nContrôle avec les coefficients multiplicateurs : $${nb(k)} \\times ${nb(inv)} = 1$.`,
fautes: [
{ a: x, m: hausse && x > 100 ? `Une baisse ne peut pas dépasser $100\\,\\%$. Pars de $100$ : on arrive à $${N}$. Quelle part de $${N}$ faut-il retirer pour revenir à $100$ ?`
: `Ce pourcentage se calcule maintenant sur une autre valeur. Pars de $100$ : on arrive à $${N}$. ${hausse ? 'Baisse' : 'Augmente'} $${N}$ de ${pc(x)} : retombes-tu sur $100$ ?` },
{ a: 100 * inv, m: `C'est ce que représente la valeur de départ par rapport à la nouvelle. Il reste à dire de combien on ${defait}.` }
]
});
};
const aireTriangle = () => {
const [u, v] = cherche(() => [rnd(-8, 8, [0]), rnd(-8, 8, [0])], ([p, q]) => Math.abs(p) > 2 && Math.abs(q) > 2 && Math.abs(q) !== Math.abs(p) && Math.abs(q / p * 20 - Math.round(q / p * 20)) < 1e-9 && 2 * Math.abs(q) !== p * p);
const a = -v / u, A = Math.abs(u * v) / 2, X = [Math.min(u, 0) - 1, Math.max(u, 0) + 1], Y = [Math.min(v, 0) - 1, Math.max(v, 0) + 1];
return exo({
title: 'Défi : un triangle entre une droite et les axes', skill: 'Trouver où une droite coupe les axes', answer: rep(A),
statement: `Dans un repère d'origine $O$, on trace la droite qui représente la fonction affine $f$ définie par $f(x) = ${poly([a, v])}$. Elle coupe l'axe des ordonnées en $A$ et l'axe des abscisses en $B$.\n\nL'unité est le centimètre sur les deux axes. Calculer l'aire du triangle $OAB$, en cm².`,
hint1: 'Fais un dessin. Quelles sont les coordonnées de $A$ ? Et quelle est l\'image de l\'abscisse de $B$ ?',
hint2: `$A$ a pour coordonnées $(0 ; ${nb(v)})$. Pour trouver l'abscisse de $B$, résous $${poly([a, v])} = 0$.`,
solution: `• $A$ est sur l'axe des ordonnées : $f(0) = ${nb(v)}$, donc $OA = ${Math.abs(v)}$ cm.\n• $B$ est sur l'axe des abscisses : son ordonnée est $0$. On résout $${poly([a, v])} = 0$, donc $${poly([a, 0])} = ${nb(-v)}$ et $x = ${nb(-v)} \\div ${par(a)} = ${nb(u)}$. Ainsi $OB = ${Math.abs(u)}$ cm.\n\n${repere({ l: 220, norme: true, x: X, y: Y, pasX: 1, pasY: 1, courbes: [{ f: (x) => a * x + v }], points: [[0, v, 'A', C.rouge], [u, 0, 'B', C.rouge]], plus: ({ X: x, Y: y }) => polygone([[x(0), y(0)], [x(0), y(v)], [x(u), y(0)]], { fond: C.bleu, f: 0.15, w: 0 }), dit: `Droite qui passe par A(0 ; ${txt(v)}) et B(${txt(u)} ; 0). Le triangle OAB est rectangle en O.` })}\n\nLe triangle $OAB$ est rectangle en $O$ : son aire est $\\dfrac{${Math.abs(v)} \\times ${Math.abs(u)}}{2} = ${nb(A)}$ cm².`,
fautes: [
{ a: 2 * A, m: 'Tu as calculé l\'aire d\'un rectangle de côtés $OA$ et $OB$. Quelle part de ce rectangle occupe le triangle ?' },
{ a: Math.round(Math.abs(a * v) * 500) / 1000, m: 'Tu as pris le coefficient directeur pour l\'abscisse de $B$. Cette abscisse est la solution de $f(x) = 0$.' },
{ a: Math.abs(u), m: 'C\'est la longueur $OB$. Pour l\'aire du triangle, il faut aussi la longueur $OA$.' },
{ a: Math.round(Math.abs(a * v) * 1000) / 1000, m: 'Le coefficient directeur n\'est pas une longueur. Cherche l\'abscisse de $B$, celle dont l\'image est $0$.' }
]
});
};
const lu = (s, f = 'f') => {
const m = s.match(new RegExp(`${f}\\(x\\) = ([^$]*)\\$`)), r = [0, 0];
for (const t of (m ? m[1].replace(/[{}\s]/g, '').replace(/,/g, '.') : '').match(/[+-]?[^+-]+/g) || []) { if (/x/.test(t)) r[0] += Number(t.replace('x', '').replace(/^([+-]?)$/, '$11')); else r[1] += Number(t); }
return r;
};
const attr = (t, l) => l.map((k) => Number(t.match(new RegExp(` ${k}="([\\d.-]+)"`))[1]));
const traits = (s) => (s.match(/<line[^>]*stroke-width="2\.2"/g) || []).map((t) => { const [x, y, u, v] = attr(t, ['x1', 'y1', 'x2', 'y2']), a = Math.round(2 * (y - v) / (u - x)) / 2; return [a, Math.round((154 - y - a * (x - 154)) / 26)]; });
const noeuds = (s) => (s.match(/<circle[^>]*>/g) || []).map((t) => { const [x, y] = attr(t, ['cx', 'cy']); return [Math.round((x - 154) / 26), Math.round((154 - y) / 26)]; });
const AXE = 'C\'est là que la droite coupe l\'axe horizontal. L\'ordonnée à l\'origine se lit sur l\'axe vertical, pour $x = 0$.';
const RETIRER = 'Tu as ajouté le produit du coefficient directeur par l\'abscisse. Pour isoler l\'ordonnée à l\'origine, il faut le retirer.';
const ECHANGE = 'Tu as échangé les deux nombres : le coefficient directeur multiplie $x$, l\'ordonnée à l\'origine s\'ajoute.';
const DIVISER = 'C\'est l\'écart entre les ordonnées. Il reste à le diviser par l\'écart entre les abscisses.';
const fautes = (q, o) => {
const s = q.statement, n = o.nombres(s), der = n[n.length - 1], [a, b] = lu(s), rep = Number(String(q.answer).replace(',', '.')), vus = [rep, -rep];
const F = (l, m) => ({ a: [].concat(l).filter((x) => Number.isFinite(x) && !vus.some((y) => Math.abs(x - y) < 1e-6) && vus.push(x)).map((x) => o.decimal(x, 4)), m });
const bon = q.options && q.options[q.correctIndex], choix = (f) => q.options.filter((t) => t !== bon).map((t) => ({ a: t, m: f(t) }));
switch (q.title) {
case 'Coefficient d\'une fonction linéaire': return [
F(n[1] - n[0], `Tu as cherché combien ajouter à $${n[0]}$. Une fonction linéaire multiplie : par quel nombre faut-il multiplier $${n[0]}$ ?`),
F(n[0] * n[1], `Tu as multiplié les deux nombres. Cherche plutôt par quel nombre on multiplie $${n[0]}$ pour obtenir $${n[1]}$.`)];
case 'Convertir une vitesse en km/h': return [
F(der / 3.6, 'Tu as divisé par $3{,}6$. Pense à $1$ m/s : en une heure, cela fait $3\\,600$ m, donc plus de $1$ km.'),
F(der * 3600, 'C\'est la distance parcourue en une heure, mais en mètres. Il reste à la convertir en kilomètres.'),
F(der * 0.06, 'C\'est la distance parcourue en une minute. On cherche celle qu\'on parcourt en une heure.')];
case 'Convertir une vitesse en m/s': return [
F(der * 3.6, 'Tu as multiplié par $3{,}6$. Pense à $3{,}6$ km/h : cela fait $3\\,600$ m en une heure, soit seulement $1$ m par seconde.'),
F(der * 1000, 'C\'est la distance parcourue en une heure, en mètres. On cherche celle qu\'on parcourt en une seconde.'),
F(der * 1000 / 60, 'C\'est la distance parcourue en une minute, en mètres. On cherche celle qu\'on parcourt en une seconde.')];
case 'Fonction linéaire, affine ou constante ?': return choix((t) => (/ni lin/.test(t) ? (/constante$/.test(bon) ? 'Suis la droite de gauche à droite : elle ne monte pas et ne descend pas. Ce cas a un nom particulier.' : 'Regarde l\'image de $0$ : cette droite passe par l\'origine du repère. Ce cas a un nom particulier.')
: /constante/.test(t) ? 'La droite d\'une fonction constante est horizontale : toutes les images sont égales. Ici, les images changent.' : 'La droite d\'une fonction linéaire passe par l\'origine du repère. Regarde où celle-ci coupe l\'axe vertical.'));
case 'Reconnaître une fonction linéaire': {
const forme = (t) => s.match(new RegExp(`${t.match(/\$(\w)\$/)[1]}\\(x\\) = (.*?)(?: \\\\qquad|\\$\\$)`))[1];
return choix((t) => {
const e = forme(t);
if (/n'est pas/.test(s)) return /frac/.test(e) ? 'Diviser par un nombre, c\'est multiplier par son inverse : cette fonction s\'écrit bien $ax$. On cherche celle qui ne s\'écrit pas ainsi.' : /times/.test(e) ? 'On peut réduire cette expression : un seul nombre multiplie $x$. On cherche celle qui ne s\'écrit pas $ax$.' : 'Cette fonction multiplie $x$ par un nombre fixe : elle est linéaire. Relis la question.';
return /\^2/.test(e) ? 'Dans cette fonction, $x$ est au carré. Une fonction linéaire multiplie $x$ par un nombre fixe, sans exposant.' : /\{x\}/.test(e) ? 'Dans cette fonction, on divise par $x$. Une fonction linéaire multiplie $x$ par un nombre fixe.' : /x/.test(e) ? 'Calcule l\'image de $0$ : on ne trouve pas $0$. Avec une fonction linéaire, l\'image de $0$ est toujours $0$.' : 'Cette fonction donne toujours le même résultat : elle est constante. Une fonction linéaire multiplie $x$ par un nombre.';
});
}
case 'Image par une fonction affine': return [
F(a * der, `Après la multiplication, il faut encore ${b > 0 ? 'ajouter' : 'retirer'} $${Math.abs(b)}$.`),
F(a * (der + b), `Tu n'as pas commencé par la multiplication. Elle est prioritaire : calcule d'abord $${a} \\times ${par(der)}$.`),
F((der - b) / a, 'Tu as cherché un antécédent. Ici, le nombre donné est $x$ : remplace $x$ par ce nombre dans la formule.')];
case 'Image par une fonction linéaire': return [
F(a + der, `Tu as ajouté. Dans $${a}x$, le nombre $${a}$ multiplie $x$.`),
F(der / a, 'Tu as divisé, comme pour un antécédent. Ici, le nombre donné est $x$ : remplace $x$ par ce nombre dans la formule.')];
case 'Lire l\'ordonnée à l\'origine sur un graphique': { const [[c, d]] = traits(s); return [F(-d / c, AXE), F(c, 'C\'est le coefficient directeur : de combien on monte quand on avance de $1$. Regarde plutôt où la droite coupe l\'axe vertical.')]; }
case 'Ordonnée à l\'origine d\'une droite affine': case 'Ordonnée à l\'origine': return [
F(a, 'C\'est le nombre qui multiplie $x$ : le coefficient directeur. L\'ordonnée à l\'origine est l\'image de $0$.'), F(-b / a, AXE)];
case 'Un point appartient-il à une droite ?': return q.fautes ? [] : [{ a: q.answer === 'oui' ? 'non' : 'oui', m: 'Remplace $x$ par l\'abscisse du point dans $f(x)$, puis compare le résultat avec l\'ordonnée du point.' }];
case 'Antécédent par une fonction affine': case 'Antécédent par une fonction linéaire': return [
F(a * der + b, 'Tu as calculé une image. Ici, le nombre donné est le résultat $f(x)$ : c\'est $x$ que l\'on cherche.'),
...(b ? [F(der - b, `Tu as trouvé la valeur de $${a}x$. Il reste à diviser pour trouver $x$.`), F((der + b) / a, `Pour isoler $${a}x$, on fait l'opération contraire : on ${b > 0 ? 'retire' : 'ajoute'} $${Math.abs(b)}$ des deux côtés.`)]
: [F(der - a, `Tu as retiré $${a}$. Pour défaire une multiplication, on divise.`)])];
case 'Corriger l\'erreur : coefficient directeur': case 'Calcul du coefficient directeur (Brevet)': {
const [x, y, u, v] = n;
return [F(v - y, DIVISER), ...(x < 0 || y < 0 ? [F([(v - y) / (u + x), (v + y) / (u - x), (v + y) / (u + x)], 'Reprends les soustractions : retirer un nombre négatif, c\'est ajouter son opposé.')] : [])];
}
case 'Lire le coefficient directeur sur un graphique': {
const [[, d]] = traits(s), [[, y], [, v]] = noeuds(s);
return [F(d, 'C\'est l\'ordonnée à l\'origine, lue sur l\'axe vertical. Le coefficient directeur dit de combien on monte quand on avance de $1$.'),
F([v - y, y - v], 'C\'est ce dont on monte ou descend entre les deux points. Il faut diviser par le nombre de carreaux dont on avance.')];
}
case 'Corriger l\'erreur : ordonnée à l\'origine': case 'Défi Seconde : Déterminer l\'ordonnée à l\'origine b': return [
F(n[2] + n[0] * n[1], RETIRER), F(n[2], 'C\'est l\'ordonnée du point $A$. L\'ordonnée à l\'origine est celle du point d\'abscisse $0$.'), F(n[1] - n[0] * n[2], 'Tu as échangé les coordonnées de $A$ : la première remplace $x$, la seconde est son image.')];
case 'Distance, durée et vitesse': return [
F(n[0] * n[1], 'Tu as multiplié par des minutes. La vitesse est en km par heure : écris d\'abord la durée en heures.'),
F(n[0] * n[1] / 100, 'Une heure contient soixante minutes, pas cent : reprends la conversion de la durée en heures.'),
F([n[0] / n[1], n[0] * 60 / n[1]], 'Tu as divisé par la durée. Quand la durée double, la distance double aussi : c\'est une multiplication.')];
case 'Fonction affine et tableau de valeurs': {
const [x, , , , y, z] = n, p = z - y;
return [F(p, 'C\'est ce qu\'on ajoute d\'une colonne à la suivante : le coefficient directeur. On cherche l\'image de $0$.'), F(y, `C'est l'image de $${x}$, dans la première colonne. Recule jusqu'à $x = 0$.`),
F(y - p, `Tu as reculé d'une seule colonne. De $${x}$ à $0$, il en faut davantage.`), F(y + p * x, 'Tu as avancé dans le tableau au lieu de reculer. Pour aller vers $x = 0$, on fait l\'opération contraire.')];
}
case 'Fonction constante lue sur un graphique': return [
F([der, rep * der], 'Sur une droite horizontale, tous les points ont la même ordonnée : l\'image ne dépend pas du nombre choisi.')];
case 'Partage selon un ratio': return [
F(n[0] - rep, 'C\'est la quantité de l\'autre ingrédient. Relis lequel est demandé, et combien de parts il représente.'), F(n[0] / (n[1] + n[2]), 'C\'est la valeur d\'une seule part. Combien de parts faut-il prendre ?'),
F([n[0] / n[1], n[0] / n[2]], 'Tu as partagé par un seul des deux nombres du ratio. Compte d\'abord toutes les parts du mélange.')];
case 'Pourcentage et coefficient multiplicateur': return [
F(n[0] / 100, rep > 1 ? 'C\'est la hausse seule. Le nouveau prix, c\'est l\'ancien prix entier, plus la hausse.' : 'C\'est la part retirée. Le coefficient multiplicateur donne la part du prix qui reste.'),
F(2 - rep, `Avec ce coefficient, les prix ${rep > 1 ? 'baisseraient' : 'augmenteraient'}. Relis l'énoncé.`),
...(n[0] < 10 ? [F(rep > 1 ? 1 + n[0] / 10 : 1 - n[0] / 10, `Ce coefficient correspond à $${10 * n[0]}\\,\\%$. Écris d'abord $${n[0]}\\,\\%$ en fraction de $100$, puis en nombre décimal.`)] : [])];
case 'Évolution : coefficient multiplicateur': return [
F((n[1] - n[0]) / n[0], 'C\'est le taux d\'évolution. Le coefficient multiplicateur compare la valeur d\'arrivée, tout entière, à la valeur de départ.'),
F(n[1] - n[0], 'C\'est l\'écart entre les deux valeurs. Cherche par quel nombre on multiplie la première pour obtenir la seconde.')];
case 'Évolution : taux d\'évolution': return [
F(n[1] - n[0], 'C\'est l\'écart entre les deux valeurs. Un taux compare cet écart à la valeur de départ.'),
F(100 * (n[1] - n[0]) / n[1], 'Tu as comparé l\'écart à la valeur d\'arrivée. Un taux d\'évolution se calcule sur la valeur de départ.'),
F(100 * n[1] / n[0], 'C\'est ce que représente toute la valeur d\'arrivée. Le taux d\'évolution ne compte que la hausse ou la baisse.')];
case 'Sens de variation d\'une fonction affine': return q.fautes ? [] : /^Constante/.test(bon) ? choix((t) => (/savoir/.test(t) ? 'Calcule quelques images, par exemple $f(0)$ et $f(1)$ : elles suffisent pour imaginer la droite.' : 'Le nombre écrit ne multiplie pas $x$. Calcule $f(0)$ et $f(1)$ : que remarques-tu ?')) : choix((t) => (/savoir/.test(t) ? 'Le signe du nombre qui multiplie $x$ suffit : pas besoin de tracer la droite.' : /Constante/.test(t) ? 'La fonction serait constante si $x$ était multiplié par $0$. Ce n\'est pas le cas ici.'
: 'Tu as peut-être regardé le signe du mauvais nombre. Seul compte celui qui multiplie $x$ : est-il positif ou négatif ?'));
case 'Associer une droite à son expression': {
const [c, d] = lu(bon);
return choix((t) => { const [u, v] = lu(t); return u === d && v === c ? ECHANGE : v !== d ? `Avec cette expression, l'image de $0$ serait $${nb(v)}$. Regarde où la droite coupe l'axe vertical.` : `Avec cette expression, ${u ? `on ${u > 0 ? 'monterait' : 'descendrait'} de $${nb(Math.abs(u))}$ en avançant de $1$` : 'la droite serait horizontale'}. Contrôle sur le quadrillage.`; });
}
case 'Associer une fonction affine à sa droite': {
const D = traits(s);
return choix((t) => { const [u, v] = D[t.match(/d_(\d)/)[1] - 1]; return v !== b ? `Cette droite coupe l'axe vertical en $${nb(v)}$. Calcule $f(0)$, puis compare.` : `Cette droite ${u ? `${u > 0 ? 'monte' : 'descend'} de $${nb(Math.abs(u))}$ quand on avance de $1$` : 'est horizontale'}. Compare avec le nombre qui multiplie $x$.`; });
}
case 'Débit d\'un robinet': return [
F(n[0] * n[1] * 60, 'C\'est un volume en litres. Il reste à le convertir : combien de litres contient un mètre cube ?'), F([n[0] * n[1], n[0] * n[1] / 1000], 'Le débit est donné par minute. Convertis d\'abord les heures en minutes.')];
case 'Déterminer l\'expression d\'une fonction affine': {
const [x, y, u, v] = n, c = (v - y) / (u - x);
return /valeur de \$b/.test(s) ? [F(c, 'C\'est $a$, le coefficient directeur. Pour trouver $b$, remplace $x$ et $f(x)$ par une des deux valeurs données.'), F([y + c * x, v + c * u], RETIRER)]
: [F(y - c * x, 'C\'est $b$, l\'image de $0$. Le coefficient $a$ dit de combien $f(x)$ change quand $x$ augmente de $1$.'), F(v - y, DIVISER)];
}
case 'Expression d\'une fonction affine à partir de sa droite': {
const [[c, d]] = traits(s);
return [F(c * der, 'Il manque l\'ordonnée à l\'origine : cette droite ne passe pas par l\'origine du repère.'), F(d * der + c, ECHANGE)];
}
case 'Fonction linéaire en contexte : prix hors taxe': return [
F(1.2 * der, 'Tu as ajouté la taxe à un prix qui la contient déjà. Ici, le prix TTC est le résultat $f(x)$ : cherche $x$.'),
F(0.8 * der, 'Retirer $20\\,\\%$ du prix TTC ne redonne pas le prix HT : la taxe a été calculée sur le prix HT, qui est plus petit.'), F(der - 20, 'Tu as retiré $20$ €. Or $20\\,\\%$ n\'est pas une somme en euros : c\'est une part du prix HT.')];
case 'Ratio et fonction linéaire': return [F(7.2, 'Tu as échangé les deux couleurs. Relis le ratio : quel nombre correspond à la peinture bleue ?'), F(7.5, 'Tu as partagé les $12$ litres entre les deux couleurs. Or ces $12$ litres sont tous de la peinture bleue.')];
case 'Défi : coordonnées d\'un point d\'intersection': case 'Lire puis calculer les coordonnées d\'un point d\'intersection': {
const [c, d] = lu(s, 'g'), x = (d - b) / (a - c);
return [F(x, 'C\'est l\'abscisse de $K$. Son ordonnée est l\'image de ce nombre par $f$, ou par $g$.'), F(a * x + b, 'C\'est l\'ordonnée de $K$. Son abscisse est le nombre $x$ pour lequel $f(x)$ et $g(x)$ sont égaux.')];
}
case 'Défi : droite parallèle passant par un point': {
const [, x, y] = s.match(/P\((-?\d+) ; (-?\d+)\)/).map(Number);
return [F(y + a * x, RETIRER), F(b, 'C\'est l\'ordonnée à l\'origine de $(d)$. Deux droites parallèles ont le même coefficient directeur, mais elles ne coupent pas l\'axe vertical au même endroit.'),
F(y, 'C\'est l\'ordonnée de $P$. L\'ordonnée à l\'origine est celle du point d\'abscisse $0$.')];
}
case 'Défi : vitesse moyenne d\'un aller-retour': return [
F((n[1] + n[2]) / 2, 'Tu as pris la moyenne des deux vitesses. Or on roule plus longtemps à la vitesse la plus lente : calcule la durée de chaque trajet.'), F(rep / 2, 'Tu as compté la durée des deux trajets, mais la distance d\'un seul.')];
case 'Défi : à partir de quand une offre est-elle plus avantageuse ?': return [
F(rep - 1, 'Compare les deux prix pour ce nombre de séances : la formule A n\'est pas encore strictement moins chère.'), F([n[0] / n[2], Math.ceil(n[0] / n[2])], 'Tu as comparé l\'adhésion au prix de la formule B. Mais avec la formule A, on paie aussi chaque séance.')];
case 'Défi : De deux images à un antécédent': return [F(5, 'C\'est l\'image de $0$. On cherche l\'antécédent de $0$ : le nombre dont l\'image est $0$.'), F(-2, 'C\'est le coefficient directeur : bonne première étape. Il reste à trouver $b$, puis à résoudre $f(x) = 0$.')];
default: return [];
}
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_Org3: (q, o) => fautes(q, o).filter((f) => f.a.length),
familles_Org3() { return { 1: [traduire, sensNombre, coupDoeil], 2: [deuxTarifs, fraisFixes, ecarts], 3: [versDepart, valeurFausse, vitesseLue, evolutions], 4: [tables, fixerTarif, compenser, aireTriangle] }; }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["Org3"] = "4f615e";
