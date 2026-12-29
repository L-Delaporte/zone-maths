// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js, js/familles/1A1.js, js/familles/1A2.js, js/familles/1A3.js, js/familles/1A4.js, js/familles/1A5.js, js/familles/1A6.js, js/familles/1G1.js, js/familles/1G2.js, js/familles/1G3.js, js/familles/1S1.js, js/familles/1S2.js, js/familles/1S3.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xtab(head, rows) {
const line = (r) => `| ${r.join(' | ')} |`;
return `\n\n${line(head)}\n|${head.map(() => ':---:').join('|')}|\n${rows.map(line).join('\n')}\n\n`;
},
_1re_p(c) {
return this.dec(c / 100);
},
_x1S2cum(tier) {
const k = this.randInt(4, 5);
const xs = this.pickDistinct([-5, -3, -2, -1, 0, 1, 2, 3, 4, 5, 8, 10], k).sort((u, v) => u - v);
let ps;
do {
ps = Array.from({ length: k - 1 }, () => this.randInt(1, 6) * 5);
ps.push(100 - ps.reduce((s, x) => s + x, 0));
} while (ps[k - 1] < 5 || ps[k - 1] > 40);
const a = xs[this.randInt(1, k - 2)];
const op = this.randChoice(['\\le', '<', '>', '\\ge']);
const ok = (x) => (op === '\\le' ? x <= a : op === '<' ? x < a : op === '>' ? x > a : x >= a);
const res = xs.reduce((s, x, i) => s + (ok(x) ? ps[i] : 0), 0) / 100;
const pa = ps[xs.indexOf(a)];
if (res === 0.5 || Math.round(100 * res) === pa || Math.abs(Math.round(200 * res) - 100) === pa) return this._x1S2cum(tier);
return this.makeExact('1S2', tier, 'Probabilité d\'un événement $\\{X \\le a\\}$',
'Interpréter et calculer $P(X \\le a)$ à partir de la loi de $X$',
`La loi de probabilité d'une variable aléatoire $X$ est donnée par le tableau :${this._xtab(['$x_i$', ...xs.map((x) => `$${x}$`)], [['$P(X = x_i)$', ...ps.map((p) => `$${this.dec(p / 100)}$`)]])}Calculer $P(X ${op} ${a})$.`,
this._xd(res),
`L'événement $\\{X ${op} ${a}\\}$ est réalisé pour certaines valeurs $x_i$ seulement.`,
`Repère les valeurs $x_i$ telles que $x_i ${op} ${a}$${op === '<' || op === '>' ? ` (attention : $${a}$ est exclu)` : ` (attention : $${a}$ est inclus)`}, puis additionne leurs probabilités.`,
xs.filter(ok).length === 1
? `Seule la valeur $${xs.filter(ok)[0]}$ convient. Donc $P(X ${op} ${a}) = P(X = ${xs.filter(ok)[0]}) = ${this.dec(res)}$.`
: `Les valeurs qui conviennent sont $${xs.filter(ok).join('$, $')}$. Donc $P(X ${op} ${a}) = ${xs.map((x, i) => (ok(x) ? this.dec(ps[i] / 100) : null)).filter((v) => v !== null).join(' + ')} = ${this.dec(res)}$.`,
{ instruction: 'Saisir un nombre décimal, par exemple 0,45.' });
},
_x1S2jeu() {
const faces = 6;
const win = this.randInt(1, 2);
const g = this.randInt(2, 10);
const m = this.randInt(1, 4);
const ask = this.randInt(0, 1);
const pw = this.frac(win, faces);
return this.makeExact('1S2', 2, 'Loi d\'un gain',
'Modéliser un jeu par une variable aléatoire et déterminer sa loi',
`On lance un dé équilibré à 6 faces. Si l'on obtient ${win === 1 ? 'un 6' : win === 2 ? 'un 5 ou un 6' : 'un 4, un 5 ou un 6'}, on gagne $${g}$ € ; sinon on perd $${m}$ €. On note $X$ le gain algébrique. ${ask === 0 ? `Calculer $P(X = ${g})$.` : `Calculer $P(X = -${m})$.`}`,
ask === 0 ? this._xf(win, faces) : this._xf(faces - win, faces),
'Les six faces sont équiprobables.',
ask === 0 ? 'Compte les faces qui font gagner.' : 'Compte les faces qui font perdre.',
`$X$ prend les valeurs $${g}$ et $-${m}$. $P(X = ${g}) = ${pw}$ et $P(X = -${m}) = ${this.frac(faces - win, faces)}$ (la somme vaut 1).`,
{ instruction: 'Saisir une fraction irréductible, par exemple 1/3.' });
},
_x1S2sd() {
const xs = this.pickDistinct([-4, -2, -1, 0, 1, 2, 3, 5, 6], 3).sort((u, v) => u - v);
let ps;
do { ps = [this.randInt(1, 8), this.randInt(1, 8)].map((x) => x * 10); } while (ps[0] + ps[1] >= 100);
ps.push(100 - ps[0] - ps[1]);
const E = xs.reduce((s, x, i) => s + x * ps[i], 0) / 100;
const Vv = xs.reduce((s, x, i) => s + (x - E) ** 2 * ps[i], 0) / 100;
if (Math.abs(E) < 0.35 || E === 1) return this._x1S2sd();
return this.makeExact('1S2', 4, 'Écart type d\'une variable aléatoire',
'Calculer l\'écart type $\\sigma(X) = \\sqrt{V(X)}$',
`La loi de $X$ est donnée par :${this._xtab(['$x_i$', ...xs.map((x) => `$${x}$`)], [['$P(X = x_i)$', ...ps.map((p) => `$${this.dec(p / 100)}$`)]])}Calculer l'écart type $\\sigma(X)$, arrondi au centième.`,
this._xd(Math.round(Math.sqrt(Vv) * 100) / 100, 2),
'Calcule d\'abord l\'espérance $E(X)$.',
'$V(X) = \\sum p_i (x_i - E(X))^2$ (ou $E(X^2) - E(X)^2$), puis $\\sigma(X) = \\sqrt{V(X)}$.',
`$E(X) = ${xs.map((x, i) => `${this.dec(ps[i] / 100)} \\times ${this.paren(x)}`).join(' + ')} = ${this.dec(E)}$.\n\n$E(X^2) = ${xs.map((x, i) => `${this.dec(ps[i] / 100)} \\times ${this.paren(x)}^2`).join(' + ')} = ${this.dec(Vv + E * E, 6)}$.\n\n$V(X) = ${this.dec(Vv + E * E, 6)} - ${this.paren(this.dec(E))}^2 = ${this.dec(Vv, 6)}$, donc $\\sigma(X) = \\sqrt{${this.dec(Vv, 6)}} ${Math.abs(Math.sqrt(Vv) * 100 - Math.round(Math.sqrt(Vv) * 100)) < 1e-7 ? '=' : '\\approx'} ${this.dec(Math.sqrt(Vv), 2)}$.`,
{ instruction: 'Saisir la valeur arrondie au centième, par exemple 1,73.' });
},
_x1S2urne() {
const cols = [['rouge', 'rouges'], ['verte', 'vertes'], ['bleue', 'bleues']];
const n = [this.randInt(1, 8), this.randInt(1, 8), this.randInt(1, 8)];
const N = n[0] + n[1] + n[2];
const pool = [-5, -4, -3, -2, 0, 2, 3, 4, 5, 6, 8, 10];
const g = [this.randChoice(pool)];
do { g[1] = this.randChoice(pool); } while (g[1] === g[0]);
do { g[2] = this.randChoice(pool); } while (g[2] === g[0] || g[2] === g[1]);
const shared = Math.random() < 0.35;
if (shared) g[1] = g[0];
const val = shared && Math.random() < 0.8 ? g[0] : this.randChoice(g);
const idx = [0, 1, 2].filter((i) => g[i] === val);
const k = idx.reduce((t, i) => t + n[i], 0);
if (3 * k === N || [0, 1, 2].some((i) => g[i] !== val && n[i] === k)) return this._x1S2urne();
const G = (i) => `Une boule ${cols[i][0]} ${g[i] > 0 ? `rapporte $${g[i]}$ euros` : g[i] < 0 ? `fait perdre $${-g[i]}$ euros` : 'ne rapporte rien'}.`;
const B = (i) => `$${n[i]}$ boule${n[i] > 1 ? 's' : ''} ${cols[i][n[i] > 1 ? 1 : 0]}`;
return this.makeExact('1S2', 1, 'Loi de probabilité à partir d\'une urne',
'Calculer une probabilité $P(X = a)$ dans une situation d\'équiprobabilité',
`Une urne contient ${B(0)}, ${B(1)} et ${B(2)}, indiscernables au toucher. On tire une boule au hasard. ${G(0)} ${G(1)} ${G(2)} On note $X$ le gain algébrique, en euros. Calculer $P(X = ${val})$.`,
this._xf(k, N),
'Les boules ont toutes la même probabilité d\'être tirées : $P(X = a) = \\dfrac{\\text{nombre de boules donnant le gain } a}{\\text{nombre total de boules}}$.',
`L'urne contient $${n[0]} + ${n[1]} + ${n[2]} = ${N}$ boules. Repère les couleurs qui donnent un gain de $${val}$ euros.`,
`L'urne contient $${N}$ boules. L'événement $\\{X = ${val}\\}$ est réalisé quand on tire ${idx.length > 1 ? `une boule ${idx.map((i) => cols[i][0]).join(' ou ')}` : `une boule ${cols[idx[0]][0]}`} : il y a $${idx.map((i) => n[i]).join(' + ')}${idx.length > 1 ? ` = ${k}` : ''}$ boule${k > 1 ? 's' : ''} favorable${k > 1 ? 's' : ''}. Donc $P(X = ${val}) = \\dfrac{${k}}{${N}}${this.frac(k, N) === `\\frac{${k}}{${N}}` ? '' : ` = ${this.frac(k, N)}`}$.`,
{ instruction: 'Saisir une fraction irréductible, par exemple 1/3.' });
},
_x1S2espm() {
const m = this.randInt(3, 4);
let xs;
do { xs = Array.from({ length: m }, () => this.randInt(-10, 20)).sort((u, v) => u - v); } while (new Set(xs).size < m);
let ps;
do { ps = Array.from({ length: m }, () => this.randInt(1, 6)); } while (ps.reduce((t, p) => t + p, 0) !== 10);
const k = this.randInt(0, m - 1);
if (xs[k] === 0) return this._x1S2espm();
const S = xs.reduce((t, x, i) => t + x * ps[i], 0);
const E = S / 10;
const known = S - xs[k] * ps[k];
const P = (p) => this.dec(p / 10);
const lhs = known === 0 ? `${P(ps[k])}a` : `${this.dec(known / 10)} + ${P(ps[k])}a`;
const tab = this._xtab(['$x_i$', ...xs.map((x, i) => (i === k ? '$a$' : `$${x}$`))], [['$P(X = x_i)$', ...ps.map((p) => `$${P(p)}$`)]]);
const terms = xs.map((x, i) => (i === k ? `${P(ps[i])}a` : `${this.paren(x)} \\times ${P(ps[i])}`)).join(' + ');
return this.makeExact('1S2', 2, 'Espérance : valeur manquante',
'Utiliser l\'espérance pour retrouver une valeur de la loi',
`La loi de probabilité d'une variable aléatoire $X$ est donnée ci-dessous, où $a$ est un nombre réel.${tab}On sait que $E(X) = ${this.dec(E)}$. Déterminer $a$.`,
String(xs[k]),
'$E(X) = \\sum x_i \\, P(X = x_i)$ : écris cette somme avec l\'inconnue $a$, puis résous l\'équation obtenue.',
`$${terms} = ${this.dec(E)}$.`,
`$E(X) = ${terms} = ${lhs}$. ${known === 0 ? `L'équation $${lhs} = ${this.dec(E)}$ donne` : `L'équation $${lhs} = ${this.dec(E)}$ donne $${P(ps[k])}a = ${this.dec((S - known) / 10)}$, donc`} $a = ${xs[k]}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x1S2kh() {
let E;
do { E = this.randNonZero(-30, 40) / 10; } while (E === 1 || E === 2);
const Vv = this.randInt(1, 60) / 10;
const m2 = Math.round((Vv + E * E) * 100) / 100;
return this.makeExact('1S2', 3, 'Formule de König-Huygens',
'Calculer une variance avec $V(X) = E(X^2) - E(X)^2$',
`Pour une variable aléatoire $X$, on sait que $E(X) = ${this.dec(E)}$ et $E(X^2) = ${this.dec(m2)}$. Calculer $V(X)$.`,
this._xd(m2 - E * E),
'Formule de König-Huygens : $V(X) = E(X^2) - \\left(E(X)\\right)^2$.',
`Calcule d'abord $\\left(E(X)\\right)^2 = ${this.paren(this.dec(E))}^2$.`,
`$V(X) = ${this.dec(m2)} - ${this.paren(this.dec(E))}^2 = ${this.dec(m2)} - ${this.dec(E * E)} = ${this.dec(m2 - E * E)}$.`,
{ instruction: 'Saisir un nombre décimal.' });
},
_1S2_law(k, step = 5) {
const vals = this.pickDistinct([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 8, 10], k).sort((a, b) => a - b);
const units = 100 / step;
let cuts;
do {
cuts = this.pickDistinct([...Array(units - 1).keys()].map((i) => i + 1), k - 1).sort((a, b) => a - b);
} while (false);
const pr = [];
let prev = 0;
for (const c of [...cuts, units]) { pr.push((c - prev) * step); prev = c; }
return { vals, pr };
},
_1S2_lawText(vals, pr, hideIdx = -1) {
return vals.map((v, i) => `$P(X = ${v}) = ${i === hideIdx ? 'p' : this._1re_p(pr[i])}$`).join(', ');
},
gen_1S2(tier) {
const xq = this._lyX('1S2', tier, [1, 1, 2, 1][tier - 1]);
if (xq) return xq;
const P = (c) => this._1re_p(c);
if (tier === 1) {
const k = this.randInt(3, 4);
let vals, pr, h;
do { ({ vals, pr } = this._1S2_law(k)); h = this.randInt(0, k - 1); } while (pr[h] === 50 || k * pr[h] === 100);
const s = 100 - pr[h];
return this.makeMcq('1S2', 1, 'Loi de probabilité : probabilité manquante',
"Utiliser que la somme des probabilités vaut 1",
`Une variable aléatoire $X$ prend les valeurs ${vals.map((v) => `$${v}$`).join(', ')} avec ${this._1S2_lawText(vals, pr, h)}. Que vaut $p$ ?`,
`$p = ${P(pr[h])}$`,
[`$p = ${P(s)}$`, `$p = ${P(Math.max(5, pr[h] - 10))}$`, `$p = ${P(Math.min(95, pr[h] + 10))}$`, `$p = ${P(Math.round(100 / k))}$`],
"La somme des probabilités d'une loi vaut 1.",
`Les probabilités connues ont pour somme $${P(s)}$.`,
`$p = 1 - ${P(s)} = ${P(pr[h])}$.`
);
}
if (tier === 2) {
const k = this.randInt(3, 4);
const { vals, pr } = this._1S2_law(k);
const E = vals.reduce((a, v, i) => a + v * pr[i], 0);
return this.makeMcq('1S2', 2, 'Calcul de l\'espérance',
"Appliquer $E(X) = \\sum x_i P(X = x_i)$",
`Une variable aléatoire $X$ suit la loi : ${this._1S2_lawText(vals, pr)}. Calculer $E(X)$.`,
`$E(X) = ${P(E)}$`,
[`$E(X) = ${this.dec(vals.reduce((a, v) => a + v, 0) / k, 2)}$`, `$E(X) = ${P(-E)}$`, `$E(X) = ${P(E + 50)}$`, `$E(X) = ${P(vals.reduce((a, v, i) => a + Math.abs(v) * pr[i], 0))}$`, `$E(X) = ${P(E - 30)}$`],
"$E(X) = x_1 P(X = x_1) + x_2 P(X = x_2) + \\dots$",
"Fais la somme des produits valeur × probabilité.",
`$E(X) = ${vals.map((v, i) => `${this.paren(v)} \\times ${P(pr[i])}`).join(' + ')} = ${P(E)}$.`
);
}
if (tier === 3) {
if (this.randInt(0, 1) === 0) {
const a = this.randChoice([-5, -4, -3, -2, 2, 3, 4, 5]); const b = this.randNonZero(-9, 9);
const E = this.randNonZero(-30, 30) / 10;
const Y = this.poly([[a, 'X'], [b, '']]);
return this.makeMcq('1S2', 3, 'Espérance de $aX + b$',
"Utiliser la linéarité $E(aX + b) = aE(X) + b$",
`On sait que $E(X) = ${this.dec(E)}$. On pose $Y = ${Y}$. Calculer $E(Y)$.`,
`$E(Y) = ${this.dec(a * E + b)}$`,
[`$E(Y) = ${this.dec(a * E)}$`, `$E(Y) = ${this.dec(a * a * E + b)}$`, `$E(Y) = ${this.dec(a * E - b)}$`, `$E(Y) = ${this.dec(a * (E + b))}$`],
"$E(aX + b) = aE(X) + b$.",
`Ici $a = ${a}$ et $b = ${b}$.`,
`$E(Y) = ${a} \\times ${this.paren(this.dec(E))}${this._1re_sg(b)} = ${this.dec(a * E + b)}$.`
);
}
const k = 3;
const { vals, pr } = this._1S2_law(k, 10);
let gains;
do { gains = vals.map((v) => Math.abs(v) * this.randChoice([1, 2, 5]) + this.randInt(0, 3)); } while (new Set(gains).size < k);
const G = gains.reduce((a, g, i) => a + g * pr[i], 0);
return this.makeMcq('1S2', 3, 'Jeu équitable',
"Un jeu est équitable si l'espérance du gain algébrique est nulle",
`Un jeu rapporte ${gains.map((g, i) => `$${g}$ € avec la probabilité $${P(pr[i])}$`).join(', ')}. Quelle mise $m$ (en euros) faut-il demander pour que le jeu soit équitable ?`,
`$m = ${P(G)}$`,
[`$m = ${this.dec(gains.reduce((a, g) => a + g, 0) / k, 2)}$`, `$m = ${P(G + 100)}$`, `$m = ${P(G / 2)}$`, `$m = ${Math.max(...gains)}$`, `$m = ${P(Math.max(0, G - 50))}$`],
"Le gain algébrique est $X - m$ ; le jeu est équitable si $E(X - m) = 0$.",
"$E(X - m) = E(X) - m$.",
`$E(X) = ${gains.map((g, i) => `${g} \\times ${P(pr[i])}`).join(' + ')} = ${P(G)}$. Le jeu est équitable si $E(X) - m = 0$, soit $m = ${P(G)}$ €.`
);
}
const k = this.randInt(2, 3);
let vals, pr, E;
do {
({ vals, pr } = this._1S2_law(k, 10));
E = vals.reduce((a, v, i) => a + v * pr[i], 0) / 100;
} while (E === 0 || E === 1);
const E2 = vals.reduce((a, v, i) => a + v * v * pr[i], 0) / 100;
const Vv = E2 - E * E;
const askSigma = false;
return this.makeMcq('1S2', 4, 'Calcul de la variance',
"Utiliser $V(X) = E(X^2) - E(X)^2$ (formule de König-Huygens)",
`Une variable aléatoire $X$ suit la loi : ${this._1S2_lawText(vals, pr)}. Calculer $V(X)$.`,
`$V(X) = ${this.dec(Vv)}$`,
[`$V(X) = ${this.dec(E2)}$`, `$V(X) = ${this.dec(E2 + E * E)}$`, `$V(X) = ${this.dec(Math.sqrt(Math.abs(Vv)))}`.replace(/$/, '$'), `$V(X) = ${this.dec(Vv + 1)}$`, `$V(X) = ${this.dec(E2 - E)}$`],
"Calcule $E(X)$ puis $E(X^2) = \\sum x_i^2 P(X = x_i)$.",
"Calcule $E(X)$ et $E(X^2)$, puis retranche $E(X)^2$ à $E(X^2)$.",
`$E(X) = ${vals.map((v, i) => `${this.paren(v)} \\times ${P(pr[i])}`).join(' + ')} = ${this.dec(E)}$.\n\n$E(X^2) = ${vals.map((v, i) => `${this.paren(v)}^2 \\times ${P(pr[i])}`).join(' + ')} = ${this.dec(E2)}$.\n\nDonc $V(X) = ${this.dec(E2)} - ${this.paren(this.dec(E))}^2 = ${this.dec(Vv)}$.`
);
},
_x1S2equi(tier) {
let n; let k; let m;
do { n = this.randChoice([4, 5, 6, 8, 10]); k = this.randInt(1, n - 1); m = this.randInt(1, 5); } while ((m * n * 100) % k !== 0);
const G = m * n / k;
return this.makeExact('1S2', tier, 'Rendre un jeu équitable',
'Déterminer un paramètre pour que l\'espérance du gain soit nulle',
`Une roue est partagée en $${n}$ secteurs de même taille, dont $${k}$ ${k === 1 ? 'est gagnant' : 'sont gagnants'}. Une partie coûte $${m}$ € ; si la roue s'arrête sur un secteur gagnant, le joueur reçoit $G$ € (sa mise ne lui est pas rendue), sinon il ne reçoit rien. On note $X$ le gain algébrique du joueur (somme reçue moins la mise). Quelle valeur de $G$ rend le jeu équitable ?`,
this._xd(G, 2),
'Le jeu est équitable lorsque l\'espérance du gain algébrique est nulle : $E(X) = 0$.',
`$X$ prend la valeur $G - ${m}$ avec la probabilité $${this.frac(k, n)}$ et la valeur $-${m}$ avec la probabilité $${this.frac(n - k, n)}$.`,
`$E(X) = ${this.frac(k, n)}(G - ${m}) + ${this.frac(n - k, n)} \\times (-${m}) = ${this.frac(k, n)}G - ${m}$. Donc $E(X) = 0 \\iff G = ${m} \\times ${this.frac(n, k)} = ${this.dec(G)}$ €.`,
{ instruction: 'Saisir un nombre décimal, par exemple 7,5.' });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1S2': { 1: ['_x1S2cum', '_x1S2urne'], 2: ['_x1S2jeu', '_x1S2espm'], 3: ['_x1S2kh'], 4: ['_x1S2sd', '_x1S2equi'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1S2() {
const x1 = -rnd(1, 4), x2 = rnd(1, 4), x3 = rnd(5, 12), [p1, p2, p3] = pick([[0.5, 0.3, 0.2], [0.6, 0.3, 0.1], [0.4, 0.4, 0.2], [0.7, 0.2, 0.1]]), f = rnd(1, 4);
const a = r4(x1 * p1), b = r4(x2 * p2), c = r4(x3 * p3), S = r4(a + b + c);
if (S === 0) return this.erreur_1S2();
const a2 = f === 1 ? -a : a, c2 = f === 2 ? r4(c / 10) : c, T = r4((f === 3 ? -a : a2) + b + c2), P = [[x1, p1], [x2, p2], [x3, p3]].map(([x, p]) => `${x} \\times ${dec(p)}`);
return {
type: 'relations', sujet: 'espérance', intro: `$X$ prend les valeurs $${x1}$, $${x2}$ et $${x3}$ avec les probabilités $${dec(p1)}$, $${dec(p2)}$ et $${dec(p3)}$. ${nom()} calcule son espérance.`, fausse: f, v: { 'E(X)': S },
lignes: [`$${P[0]} = ${dec(a2)}$`, { t: `$${P[1]} = ${dec(b)}$ et $${P[2]} = ${dec(c2)}$`, c: `${P[2]} = ${dec(c2)}` }, `$${dec(a2)} + ${dec(b)} + ${dec(c2)} = ${dec(T)}$`,
f === 4 ? { t: `Il y a trois valeurs, donc $E(X) = ${fr(dec(T), 3)}$.`, c: `E(X) = ${T}/3` } : { t: `Donc $E(X) = ${dec(T)}$.`, c: `E(X) = ${T}` }],
pourquoi: [`La valeur $${x1}$ est négative et une probabilité est positive : leur produit est négatif, et vaut $${dec(a)}$.`, `La virgule est mal placée : $${P[2]} = ${dec(c)}$.`, `Le premier terme est négatif : il fait diminuer la somme, qui vaut $${dec(S)}$.`, 'Les probabilités jouent déjà le rôle des poids, et leur somme vaut $1$ : il n\'y a plus rien à diviser.'][f - 1],
correction: `$E(X) = ${P.join(' + ')} = ${dec(S)}$.`,
demande: 'Combien vaut $E(X)$ ?', reponse: txt(S), cible: 'E(X)',
indice: 'L\'espérance est la somme des produits « valeur × probabilité ».', indice2: 'Refais chaque produit, avec son signe, puis la somme. Vérifie enfin que la conclusion suit la définition.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${o.f || 0.18}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_1S2(tier) {
if (tier > 3) return null;
const xs = tier === 1 ? [0, 1, 2, 3] : pick([[-2, 0, 1, 5], [-3, -1, 2, 4], [-1, 1, 3, 6], [-4, 1, 2, 3]]), t = tier === 3 ? xs[pick([1, 2])] : null;
const valeurE = (q) => xs.reduce((s, x, i) => s + x * q[i], 0), somme = xs.reduce((s, x) => s + x, 0);
let p, E;
do {
p = pick([[1, 2, 3, 4], [1, 2, 2, 5], [1, 1, 3, 5], [2, 2, 2, 4]]).map((v) => [Math.random(), v]).sort((u, v) => u[0] - v[0]).map((u) => u[1]);
E = valeurE(p);
} while (4 * E === 10 * somme || E === 0 || E === 10 * xs[p.indexOf(Math.max(...p))] || (t !== null && [p.reduce((s, q, i) => s + (xs[i] >= t ? q : 0), 0), p.reduce((s, q, i) => s + (xs[i] <= t ? q : 0), 0)].some((x, i, u) => x === 5 || x === u[1 - i])));
const X = (i) => 70 + 58 * i, Y = (v) => 160 - 24 * v;
let body = '';
for (let v = 0; v <= 5; v++) body += L(40, Y(v), 280, Y(v), { c: SOFT, w: 0.6 }) + T(32, Y(v) + 4, v === 0 ? '0' : `0,${v}`, { s: 12, w: 500, a: 'end' });
xs.forEach((x, i) => { body += rect(X(i) - 8, Y(p[i]), 16, 24 * p[i], BLUE, { f: 0.5 }) + T(X(i), 178, String(x).replace('-', '−'), { s: 13 }); });
body += L(40, Y(0), 280, Y(0)) + L(40, Y(0), 40, Y(5.4));
const fig = svg(300, 188, `Diagramme en bâtons d'une loi. ${xs.map((x, i) => `P(X = ${x}) = 0,${p[i]}`).join(' ; ')}.`, body);
const cumul = p.reduce((s, q, i) => s + (xs[i] >= t ? q : 0), 0);
if (tier === 3) {
return exo({
title: 'Probabilité lue sur un diagramme en bâtons', skill: 'Lire une loi de probabilité sur un diagramme',
statement: `${fig}Ce diagramme donne la loi d'une variable aléatoire $X$. Calculer $P(X \\geqslant ${t})$, en écriture décimale.`, answer: G.formatDecimal(cumul / 10, { text: true }),
hint1: `Quelles valeurs de $X$ sont supérieures ou égales à $${t}$ ?`, hint2: 'Additionne les hauteurs des bâtons qui conviennent.',
solution: `$P(X \\geqslant ${t}) = ${xs.map((x, i) => [x, p[i]]).filter(([x]) => x >= t).map(([, q]) => `0{,}${q}`).join(' + ')} = ${G.formatDecimal(cumul / 10)}$.`
});
}
return exo({
title: 'Espérance lue sur un diagramme en bâtons', skill: 'Calculer une espérance à partir d\'un diagramme',
statement: `${fig}Ce diagramme donne la loi d'une variable aléatoire $X$. Calculer $E(X)$, en écriture décimale.`, answer: G.formatDecimal(E / 10, { text: true }),
hint1: 'Lis la probabilité de chaque valeur : la somme doit être égale à $1$.', hint2: 'Multiplie chaque valeur par sa probabilité, puis ajoute les produits.',
solution: `$E(X) = ${xs.map((x, i) => `${x < 0 && i ? `(${x})` : x} \\times 0{,}${p[i]}`).join(' + ')} = ${G.formatDecimal(E / 10)}$.`
});
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const total = (t) => G.roundNum(t.reduce((s, v) => s + v, 0), 8);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const code = (lignes) => `\n\n\`\`\`python\n${lignes.join('\n')}\n\`\`\`\n\n`;
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1S2(tier) {
const X = pick(['le montant, en euros, d\'un achat dans une librairie', 'la durée, en minutes, d\'un trajet', 'la masse, en grammes, d\'une pomme', 'le nombre de points marqués en une partie']);
const mu = rnd(24, 40) * (/masse/.test(X) ? 5 : 1), rac = pick([5, 10, 20]), n = rac * rac, sigma = pick([1, 1.5, 2, 2.5, 3, 4, 5]) * (/masse/.test(X) ? 5 : 1), e = G.roundNum(2 * sigma / rac, 6), N = pick([200, 500, 1000, 2000]);
const pose = `Soit $X$ ${X}. Son espérance est $\\mu = ${nb(mu)}$ et son écart-type est $\\sigma = ${nb(sigma)}$.`;
const calcul = `$\\dfrac{2\\sigma}{\\sqrt{n}} = \\dfrac{2 \\times ${nb(sigma)}}{\\sqrt{${n}}} = \\dfrac{${nb(2 * sigma)}}{${rac}} = ${nb(e)}$`;
const ecart = () => exo({
title: 'Moyenne d\'un échantillon : calculer l\'écart $\\frac{2\\sigma}{\\sqrt{n}}$', skill: 'Comparer la moyenne d\'un échantillon à l\'espérance',
statement: `${pose} On simule des échantillons de taille $n = ${n}$ de $X$.\n\nCalculer $\\dfrac{2\\sigma}{\\sqrt{n}}$.\n\n*Donner un nombre décimal.*`, answer: txt(e),
hint1: 'Remplace $\\sigma$ et $n$ par leurs valeurs, en commençant par la racine carrée.', hint2: `Quel nombre positif a pour carré $${n}$ ?`,
solution: `${calcul}.\n\nLa moyenne d'un échantillon de cette taille est le plus souvent à une distance d'au plus $${nb(e)}$ de l'espérance.`
});
const proportion = () => {
const dehors = tier === 2;
let c;
do { c = Math.round(N * (0.94 + rnd(0, 25) / 1000)); } while (20 * c === 19 * N);
return exo({
title: 'Proportion d\'échantillons proches de l\'espérance', skill: 'Interpréter une simulation de N échantillons',
statement: `${pose} On simule $N = ${nb(N)}$ échantillons de taille $n = ${n}$ de $X$ et l'on calcule la moyenne $m$ de chacun. ${dehors ? `Pour $${N - c}$ échantillons, la moyenne $m$ est à une distance strictement supérieure à $\\dfrac{2\\sigma}{\\sqrt{n}}$ de $\\mu$.` : `Pour $${nb(c)}$ d'entre eux, la moyenne $m$ est à une distance d'au plus $\\dfrac{2\\sigma}{\\sqrt{n}}$ de $\\mu$.`}\n\nQuelle est la proportion d'échantillons pour lesquels $|m - \\mu| \\leqslant \\dfrac{2\\sigma}{\\sqrt{n}}$ ?\n\n*Donner un nombre décimal.*`, answer: txt(c / N),
hint1: 'On compte des échantillons : l\'effectif total est le nombre $N$ d\'échantillons, pas leur taille $n$.', hint2: dehors ? 'Cherche d\'abord combien d\'échantillons vérifient la condition.' : 'Une proportion est le quotient d\'un effectif par l\'effectif total.',
solution: `${dehors ? `Le nombre d'échantillons qui vérifient la condition est $${nb(N)} - ${N - c} = ${nb(c)}$.\n\n` : ''}La proportion est $\\dfrac{${nb(c)}}{${nb(N)}} = ${nb(c / N)}$.\n\nElle est proche de $0{,}95$, comme c'est le cas en général pour ce type de simulation.`
});
};
const bornes = () => exo({
title: 'Moyenne d\'un échantillon : intervalle autour de l\'espérance', skill: 'Déterminer l\'intervalle des moyennes proches de l\'espérance', answerType: 'intervalle',
statement: `${pose} On note $m$ la moyenne d'un échantillon de taille $n = ${n}$ de $X$.\n\nLa condition $|m - \\mu| \\leqslant \\dfrac{2\\sigma}{\\sqrt{n}}$ signifie que $m$ appartient à un intervalle. Lequel ?\n\n*Écrire les bornes sous forme décimale.*`, answer: `[${txt(mu - e)};${txt(mu + e)}]`,
hint1: 'L\'intervalle est centré en $\\mu$. Calcule d\'abord $\\dfrac{2\\sigma}{\\sqrt{n}}$.', hint2: 'La distance entre $m$ et $\\mu$ peut être égale à la valeur maximale : dans quel sens faut-il mettre les crochets ?',
solution: `${calcul}.\n\nLa distance entre $m$ et $${nb(mu)}$ est au plus $${nb(e)}$ : $${nb(mu)} - ${nb(e)} = ${nb(mu - e)}$ et $${nb(mu)} + ${nb(e)} = ${nb(mu + e)}$.\n\nDonc $m \\in [${nb(mu - e)} ; ${nb(mu + e)}]$.`
});
const programme = () => {
const k = 10, bons = rnd(6, 9), pas = e / 10, dedans = (i) => i < bons;
const v = melange(suite(k, (i) => G.roundNum(mu + (i === k - 1 || Math.random() < 0.5 ? -1 : 1) * pas * (dedans(i) ? rnd(0, 9) : rnd(12, 19)), 4)));
return exo({
title: 'Lire un programme sur les moyennes d\'échantillons', skill: 'Lire un programme de simulation en Python',
statement: `${pose} La liste \`moyennes\` contient les moyennes de $${k}$ échantillons de taille $n = ${n}$ de $X$.${code(['from math import sqrt', '', 'moyennes = [', `    ${v.slice(0, 4).join(', ')},`, `    ${v.slice(4, 8).join(', ')},`, `    ${v.slice(8).join(', ')}]`, `mu, sigma, n = ${mu}, ${sigma}, ${n}`, 'c = 0', 'for m in moyennes:', '    if abs(m - mu) <= 2 * sigma / sqrt(n):', '        c = c + 1', 'print(c / len(moyennes))'])}Quel nombre ce programme affiche-t-il ?`, answer: txt(bons / k),
hint1: 'La variable `c` compte les moyennes qui vérifient la condition du test.', hint2: 'Calcule la valeur de `2 * sigma / sqrt(n)`, puis l\'intervalle dans lequel la moyenne doit se trouver.',
solution: `${calcul} : le programme compte les moyennes comprises entre $${nb(mu - e)}$ et $${nb(mu + e)}$.\n\nCelles qui conviennent sont ${ligne(v.filter((x) => Math.abs(x - mu) <= e))} : il y en a $${bons}$.\n\nLe programme affiche la proportion $\\dfrac{${bons}}{${k}} = ${nb(bons / k)}$.`
});
};
const completer = () => qcm({
title: 'Compléter un programme sur les moyennes d\'échantillons', skill: 'Compléter un programme de simulation en Python',
statement: `${pose} La fonction \`moyenne(n)\` simule un échantillon de taille \`n\` de $X$ et renvoie sa moyenne. On veut afficher la proportion d'échantillons de taille $${n}$ dont la moyenne est à une distance d'au plus $\\dfrac{2\\sigma}{\\sqrt{n}}$ de $\\mu$.${code(['c = 0', `for j in range(${N}):`, `    m = moyenne(${n})`, '    if ___:', '        c = c + 1', `print(c / ${N})`])}Par quoi faut-il remplacer \`___\` ?`,
options: [`\`abs(m - ${mu}) <= 2 * ${sigma} / sqrt(${n})\``, `\`abs(m - ${mu}) >= 2 * ${sigma} / sqrt(${n})\``, `\`m - ${mu} <= 2 * ${sigma} / sqrt(${n})\``, `\`abs(m - ${mu}) <= 2 * ${sigma} / ${n}\``],
hint1: 'La distance entre deux nombres est la valeur absolue de leur différence.', hint2: 'Le compteur doit augmenter lorsque la moyenne est proche de l\'espérance, que ce soit au-dessus ou au-dessous.',
solution: `La distance entre $m$ et $\\mu$ se calcule par \`abs(m - ${mu})\`. Elle doit être inférieure ou égale à $\\dfrac{2\\sigma}{\\sqrt{n}}$, qui s'écrit \`2 * ${sigma} / sqrt(${n})\`.\n\nSans la valeur absolue, on compterait aussi des moyennes beaucoup trop petites. Avec \`>=\`, on compterait les échantillons éloignés de l'espérance.`
});
const taille = () => {
const k = rnd(4, 20), d = pick([0.1, 0.2, 0.5, 1]), s = G.roundNum(k * d / 2, 6);
return exo({
title: 'Moyenne d\'un échantillon : choisir la taille', skill: 'Relier la taille d\'un échantillon et l\'écart à l\'espérance',
statement: `Une variable aléatoire $X$ a pour écart-type $\\sigma = ${nb(s)}$. On simule des échantillons de taille $n$ de $X$.\n\nQuelle est la plus petite taille $n$ pour laquelle $\\dfrac{2\\sigma}{\\sqrt{n}} \\leqslant ${nb(d)}$ ?`, answer: String(k * k),
hint1: 'Isole d\'abord $\\sqrt{n}$ dans l\'inéquation. Les deux membres sont strictement positifs.', hint2: 'Élève ensuite les deux membres au carré.',
solution: `$\\dfrac{2 \\times ${nb(s)}}{\\sqrt{n}} \\leqslant ${nb(d)}$ équivaut à $\\sqrt{n} \\geqslant \\dfrac{${nb(2 * s)}}{${nb(d)}}$, soit $\\sqrt{n} \\geqslant ${k}$.\n\nCela équivaut à $n \\geqslant ${k}^2$. La plus petite taille est $${k}^2 = ${k * k}$.`
});
};
const diviser = () => {
const k = rnd(2, 6), n0 = pick([25, 50, 100, 200, 400]);
return exo({
title: 'Moyenne d\'un échantillon : choisir la taille', skill: 'Relier la taille d\'un échantillon et l\'écart à l\'espérance',
statement: `Une variable aléatoire $X$ a pour écart-type $\\sigma$. Pour des échantillons de taille $${n0}$, on calcule $\\dfrac{2\\sigma}{\\sqrt{n}}$.\n\nQuelle taille d'échantillon faut-il choisir pour que ce nombre soit $${k}$ fois plus petit ?`, answer: String(n0 * k * k),
hint1: `Par combien faut-il multiplier $\\sqrt{n}$ pour que le quotient soit $${k}$ fois plus petit ?`, hint2: 'Si l\'on multiplie $n$ par un nombre $a$ strictement positif, $\\sqrt{n}$ est multiplié par $\\sqrt{a}$.',
solution: `Il faut multiplier $\\sqrt{n}$ par $${k}$, donc multiplier $n$ par $${k}^2 = ${k * k}$.\n\n$${n0} \\times ${k * k} = ${n0 * k * k}$ : il faut des échantillons de taille $${nb(n0 * k * k)}$.`
});
};
return tire(tier, { 1: [ecart, proportion], 2: [bornes, proportion], 3: [programme, completer], 4: [taille, diviser] });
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
const rep = G.atelier.rep;
const par = G.atelier.par;
const fr = G.atelier.fr;
const frac = G.atelier.frac;
const plus = G.atelier.plus;
const pl = G.atelier.pl;
const IRR = G.atelier.IRR;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const arbre = G.atelierTableaux.arbre;
const ar = (x) => Math.round(x * 1e6) / 1e6, dec = (x) => nb(ar(x)), dr = (x) => rep(ar(x)), t2 = (x) => String(ar(x)).replace('.', ',').replace('-', '−');
const tous = (l) => new Set(l.map(ar)).size === l.length;
const som = (l, f = (x) => x) => ar(l.reduce((s, x, i) => s + f(x, i), 0));
const DECIMAL = '\n\n*Écrire un nombre décimal, sans arrondir.*';
const REL = { '\\leqslant': (x, a) => x <= a, '<': (x, a) => x < a, '\\geqslant': (x, a) => x >= a, '>': (x, a) => x > a };
const esp = (l, f = (x) => x) => som(l, ([x, p]) => f(x) * p);
const produits = (l, f = (x) => par(x)) => l.map(([x, p]) => `${f(x)} \\times ${dec(p)}`).join(' + ').replace(/^\((-\d+)\) /, '$1 ');
const table = (l, X = 'X') => tableau([['$x_i$', ...l.map(([x]) => `$${dec(x)}$`)], [`$P(${X} = x_i)$`, ...l.map(([, p]) => (typeof p === 'number' ? `$${dec(p)}$` : `$${p}$`))]]);
const val = (s) => { const t = String(s).replace(/\\,|[$\s€]/g, '').replace(/\{,\}/g, '.').replace(',', '.'), f = t.match(/^(-?)\\?d?(?:frac)?\{?(\d+)\}?[/{]{1,2}(\d+)\}?$/); return f ? (f[1] ? -1 : 1) * f[2] / f[3] : Number(t); };
const lab = (q) => (q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1];
const loi = (q) => {
const s = lab(q) || q.statement, l = [...s.matchAll(/P\(X = (-?\d+)\) = (\d+(?:\{,\}|,)?\d*|p)/g)].map((m) => [+m[1], m[2] === 'p' ? null : val(m[2])]);
if (l.length) return l;
const c = s.split('\n').filter((x) => /^\s*\|.*\$/.test(x)).map((x) => x.split('|').slice(2, -1).map((y) => y.replace(/\$/g, '').trim()));
return c.length < 2 ? [] : c[0].map((x, i) => [x === 'a' ? null : +x, val(c[1][i])]);
};
const parValeur = (q, l, reste) => {
l = l.filter((f) => Number.isFinite(f.a));
if (!q.options || !q.options.length) return l.map((f) => ({ a: ar(f.a) === 0 ? '0' : Math.abs(ar(f.a) - f.a) < 1e-9 ? dr(f.a) : [f.a.toFixed(2).replace('.', ','), f.a.toFixed(3).replace('.', ',')], m: f.m }));
return q.options.map((t) => { const x = val(t.split('=').pop()), f = l.find((k) => Math.abs(k.a - x) < 0.0051); return { a: t, m: f ? f.m : reste }; });
};
const MOY = 'Tu as fait la moyenne des valeurs sans tenir compte des probabilités. Chaque valeur doit être multipliée par la sienne.';
const DIV = (k) => `Tu as divisé par ${k}, le nombre de valeurs. Les probabilités sont déjà les poids, et leur somme vaut $1$ : il n'y a rien à diviser.`;
const errEsp = (l) => {
const E = esp(l), k = l.length, m = Math.max(...l.map(([, p]) => p));
return [{ a: som(l, ([x]) => x) / k, m: MOY }, ...(l.some(([x]) => x < 0) ? [{ a: som(l, ([x, p]) => Math.abs(x) * p), m: 'Vérifie les signes : le produit d\'une valeur négative par une probabilité est négatif.' }] : []), { a: E / k, m: DIV(k) },
{ a: l.find(([, p]) => p === m)[0], m: 'C\'est la valeur la plus probable. L\'espérance est une moyenne : toutes les valeurs comptent, chacune avec sa probabilité.' }];
};
const errVar = (l, r = (x) => x) => {
const E = esp(l), E2 = esp(l, (x) => x * x), V = E2 - E * E;
return [{ a: r(E2), m: 'Tu as calculé $E(X^2)$. Dans la formule de König-Huygens, il reste à soustraire le carré de $E(X)$.' }, { a: r(E2 + E * E), m: 'Tu as ajouté le carré de $E(X)$. Dans la formule de König-Huygens, on le soustrait.' },
{ a: r(E2 - E), m: 'Tu as soustrait $E(X)$. C\'est son carré qu\'il faut soustraire : $\\left(E(X)\\right)^2$.' }, { a: r(E * E), m: 'C\'est le carré de $E(X)$. Ce n\'est qu\'une partie de la formule de König-Huygens.' }].concat(r(V) === V ? [{ a: Math.sqrt(V), m: 'Tu as calculé l\'écart type. La question porte sur la variance, qui est son carré.' }] : []).concat([{ a: E, m: 'C\'est l\'espérance $E(X)$. La question porte sur la dispersion autour de cette moyenne.' }]);
};
const seuls = (l) => l.filter((f, i) => l.findIndex((g) => ar(g.a) === ar(f.a)) === i);
const ech = (q) => { const g = (re) => { const m = q.statement.match(re); return m ? val(m[1]) : NaN; }; return { mu: g(/\\mu = ([\d{},\\]+)\$/), s: g(/\\sigma = ([\d{},\\]+)\$/), n: g(/taille \$(?:n = )?([\d\\,]+)\$/), N: g(/N = ([\d\\,]+)\$/), d: g(/leqslant ([\d{},]+)\$/), k: g(/soit \$(\d+)\$ fois/) }; };
const relire = (q, o) => {
const s = q.statement, l = loi(q);
switch (q.title) {
case 'Loi de probabilité à partir d\'une urne': {
const n = [...s.matchAll(/\$(\d+)\$ boules? (rouge|verte|bleue)/g)].map((m) => +m[1]), g = [...s.matchAll(/Une boule \S+ (rapporte|fait perdre|ne rapporte rien)(?: \$(\d+)\$)?/g)].map((m) => (m[1] === 'rapporte' ? +m[2] : m[2] ? -m[2] : 0)), N = som(n), v = +s.match(/Calculer \$P\(X = (-?\d+)\)/)[1], k = som(n, (x, i) => (g[i] === v ? x : 0));
return [...(k < N ? [{ a: o.fraction(k, N - k), m: 'Tu as comparé les boules qui conviennent aux autres. Au dénominateur, il faut toutes les boules de l\'urne.' }] : []),
...(n.filter((x, i) => g[i] === v).length > 1 ? [{ a: n.filter((x, i) => g[i] === v).map((x) => o.fraction(x, N)), m: 'Regarde si une autre couleur donne le même gain : l\'événement regroupe toutes les boules qui conviennent.' }] : []),
...(k < N ? [{ a: n.filter((x, i) => g[i] !== v).map((x) => o.fraction(x, N)), m: 'C\'est la probabilité de tirer une autre couleur. Cherche quelle couleur donne le gain demandé.' }] : []),
{ a: '1/3', m: 'Les trois couleurs n\'ont pas la même probabilité : ce sont les boules qui ont toutes la même chance d\'être tirées.' }, { a: String(k), m: 'C\'est le nombre de boules qui conviennent. Pour une probabilité, on le compare au nombre total de boules.' }];
}
case 'Loi de probabilité : probabilité manquante': {
const c = l.filter(([, p]) => p !== null).map(([, p]) => p), S = som(c);
return parValeur(q, [{ a: S, m: 'C\'est une somme de probabilités connues. Il reste à trouver ce qui manque pour arriver à $1$.' }, { a: 1 / l.length, m: 'Rien ne dit que les valeurs ont toutes la même probabilité. Utilise les probabilités données.' }, ...c.map((x) => ({ a: 1 - x, m: 'Tu n\'as enlevé qu\'une seule probabilité. Il faut les enlever toutes.' }))], 'Ajoute ce nombre aux probabilités connues : la somme doit valoir exactement $1$.');
}
case 'Probabilité d\'un événement $\\{X \\le a\\}$': case 'Probabilité lue sur un diagramme en bâtons': {
const [, op, a] = s.match(/Calculer \$P\(X (\\leqslant|\\geqslant|\\le|\\ge|<|>) (-?\d+)\)/), nom = { '\\le': '\\leqslant', '\\ge': '\\geqslant' }[op] || op, P = (f) => som(l, ([x, p]) => (f(x, +a) ? p : 0)), autre = { '\\leqslant': '<', '<': '\\leqslant', '\\geqslant': '>', '>': '\\geqslant' }[nom], strict = nom.length === 1, vus = l.some(([x]) => x === +a);
const L = [...(vus ? [{ a: dr(P(REL[autre])) === '0' ? '0' : dr(P(REL[autre])), m: strict ? `Tu as compté la valeur $${a}$. L'inégalité est stricte : cette valeur ne convient pas.` : `Tu as oublié la valeur $${a}$. L'inégalité est large : cette valeur convient aussi.` }, { a: dr(l.find(([x]) => x === +a)[1]), m: `C'est la probabilité que $X$ soit égale à $${a}$. L'inégalité concerne toutes les valeurs situées d'un même côté.` }] : []),
{ a: dr(1 - P(REL[nom])), m: 'C\'est la probabilité de l\'événement contraire. Relis le sens de l\'inégalité.' }, { a: dr(1 - P(REL[autre])), m: 'Relis le sens de l\'inégalité : la pointe du signe est du côté du plus petit nombre.' }];
return L.map((f) => (L.some((g) => g.a === f.a && g.m !== f.m) ? { a: f.a, m: 'Reprends chaque valeur de $X$ et demande-toi si elle vérifie l\'inégalité, puis additionne les probabilités de toutes celles qui conviennent.' } : f));
}
case 'Espérance lue sur un diagramme en bâtons': case 'Calcul de l\'espérance': case 'Espérance d\'une variable aléatoire': {
const e = l.length ? l : [[-2, 0.2], [1, 0.5], [4, 0.3]];
return parValeur(q, errEsp(e), 'Refais les produits « valeur × probabilité » un par un, avec leur signe, puis additionne-les.');
}
case 'Proportion d\'échantillons proches de l\'espérance': {
const e = ech(q), dehors = s.match(/Pour \$([\d\\,]+)\$ échantillons/), c = val((dehors || s.match(/Pour \$([\d\\,]+)\$ d'entre/))[1]);
return [...(dehors ? [{ a: dr(c / e.N), m: 'C\'est la proportion d\'échantillons trop éloignés de $\\mu$. On demande celle des autres.' }] : [{ a: dr(1 - c / e.N), m: 'C\'est la proportion d\'échantillons trop éloignés de $\\mu$. Relis la condition.' }]),
{ a: dr(c / e.n), m: 'Tu as divisé par la taille $n$ d\'un échantillon. On compte ici des échantillons : il y en a $N$ en tout.' }, { a: '0,95', m: 'C\'est la valeur habituelle pour ce type de simulation. Ici, on demande la proportion obtenue avec ces données.' }];
}
case 'Moyenne d\'un échantillon : calculer l\'écart $\\frac{2\\sigma}{\\sqrt{n}}$': {
const { s: g, n } = ech(q), r = Math.sqrt(n);
return [{ a: dr(2 * g / n), m: 'Tu as divisé par $n$. Au dénominateur, il y a la racine carrée de $n$.' }, { a: dr(g / r), m: 'Tu as oublié le facteur $2$ au numérateur.' }, { a: dr(2 * g), m: 'Tu as calculé le numérateur. Il reste à diviser par $\\sqrt{n}$.' }];
}
case 'Moyenne d\'un échantillon : intervalle autour de l\'espérance': {
const { mu, s: g, n } = ech(q), I = (e, a = '[', b = ']') => `${a}${dr(mu - e)};${dr(mu + e)}${b}`, r = Math.sqrt(n);
return [{ a: I(2 * g / r, ']', '['), m: 'Les bornes sont justes. Mais l\'inégalité est large : les bornes conviennent-elles ?' }, { a: I(g / r), m: 'Tu as oublié le facteur $2$ : la distance maximale est $\\dfrac{2\\sigma}{\\sqrt{n}}$.' }, { a: I(2 * g / n), m: 'Tu as divisé par $n$ au lieu de $\\sqrt{n}$.' }, { a: I(2 * g), m: 'Tu as pris $2\\sigma$ comme distance maximale. Il faut encore diviser par $\\sqrt{n}$.' }, { a: `[${dr(-2 * g / r)};${dr(2 * g / r)}]`, m: 'C\'est l\'intervalle de $m - \\mu$. On demande celui de $m$, qui est centré en $\\mu$.' }];
}
case 'Espérance : valeur manquante': {
const c = l.filter(([x]) => x !== null), pa = l.find(([x]) => x === null)[1], E = val(s.match(/E\(X\) = (-?[\d{},]+)/)[1]), K = esp(c), r = (x) => { const y = ar(x); return Math.abs(x - y) < 1e-9 ? dr(y) : x.toFixed(2).replace('.', ','); };
return [{ a: r(E - K), m: 'C\'est la valeur du produit de $a$ par sa probabilité. Il reste une division à faire.' }, { a: r((E + K) / pa), m: 'Vérifie le signe quand tu changes la somme connue de membre.' }, { a: r((E - K) * pa), m: 'Tu as multiplié par la probabilité de $a$. Pour isoler $a$, il faut diviser.' }, { a: r(E * l.length - som(c, ([x]) => x)), m: MOY }, { a: r(E / pa), m: 'Tu as oublié les autres termes de l\'espérance : chaque valeur connue apporte un produit.' }];
}
case 'Loi d\'un gain': {
const w = /un 4, un 5/.test(s) ? 3 : /un 5 ou un 6/.test(s) ? 2 : 1, perd = /P\(X = -/.test(s), k = perd ? 6 - w : w;
return [...(w === 3 ? [] : [{ a: o.fraction(6 - k, 6), m: perd ? 'C\'est la probabilité de gagner. Le gain demandé est négatif : compte les autres faces.' : 'C\'est la probabilité de perdre. Compte les faces qui rapportent le gain demandé.' }, { a: '1/2', m: 'Il y a deux gains possibles, mais ils n\'ont pas la même probabilité : ce sont les six faces qui sont équiprobables.' }]), { a: String(k), m: 'C\'est un nombre de faces. Pour une probabilité, compare-le au nombre total de faces.' }];
}
case 'Trouver l\'erreur : espérance': return [{ a: ['1', '2', '3', '4'], m: 'Refais le calcul de cette ligne à partir de ce qui est écrit au-dessus, puis fais de même avec chacune des autres.' }];
case 'Corriger l\'erreur : espérance': {
const n = [...s.split('**Ligne')[0].matchAll(/\$(-?[\d{},]+)\$/g)].map((m) => val(m[1])), e = n.slice(0, 3).map((x, i) => [x, n[i + 3]]);
return [{ a: esp(e) / 3, m: DIV(3) }, { a: som(e, ([x, p]) => Math.abs(x) * p), m: 'Vérifie le signe du premier produit : une valeur négative donne un produit négatif.' }, { a: esp(e) - 0.9 * e[2][0] * e[2][1], m: 'Vérifie la place de la virgule dans le dernier produit.' }, { a: som(e, ([x]) => x) / 3, m: MOY }].map((f) => ({ a: ar(f.a) === f.a ? dr(f.a) : f.a.toFixed(2).replace('.', ','), m: f.m }));
}
case 'Espérance de $aX + b$': case 'Linéarité de l\'espérance': {
const E = val(s.match(/E\(X\) = (-?[\d{},]+)/)[1]), [, sa, , sb] = s.match(/Y = (-?\d*)X( ([+-] \d+))?/), a = sa === '' ? 1 : sa === '-' ? -1 : +sa, b = sb ? +sb.replace(' ', '') : 0;
return parValeur(q, seuls([{ a: a * E, m: `Tu as calculé $${a === 1 ? '' : a === -1 ? '-' : a}E(X)$. Il reste à tenir compte du nombre ajouté ou retranché.` }, { a: a * E - b, m: 'Vérifie le signe du nombre ajouté ou retranché dans $Y$.' }, { a: a * (E + b), m: 'Tu as multiplié toute la somme. Seul $X$ est multiplié : on multiplie d\'abord $E(X)$, puis on ajoute le second terme.' }, { a: a * a * E + b, m: 'Tu as mis le coefficient au carré. Pour l\'espérance, il ne l\'est pas : $E(aX + b) = aE(X) + b$.' }, { a: E + b, m: 'Tu as oublié de multiplier $E(X)$ par le coefficient de $X$.' }, { a: E, m: 'C\'est $E(X)$. La question porte sur $Y$.' }]), 'Remplace $X$ par $E(X)$ dans l\'expression de $Y$, puis respecte les priorités de calcul.');
}
case 'Formule de König-Huygens': case 'Calcul de variance par König-Huygens': {
const E = val(s.match(/E\(X\) = (-?[\d{},]+)/)[1]), F = val(s.match(/E\(X\^2\) = ([\d{},]+)/)[1]);
return parValeur(q, [{ a: F - E, m: 'Tu as soustrait $E(X)$ sans l\'élever au carré.' }, { a: F + E * E, m: 'Tu as ajouté le carré de $E(X)$. Un carré est positif, et la formule le soustrait.' }, { a: E * E - F, m: 'Tu as soustrait dans l\'autre sens. Une variance n\'est jamais négative.' }, { a: F - 2 * E, m: 'Tu as doublé $E(X)$ au lieu de l\'élever au carré.' }, { a: Math.sqrt(F - E * E), m: 'C\'est l\'écart type. La question porte sur la variance.' }], 'Calcule d\'abord le carré de $E(X)$, puis soustrais-le de $E(X^2)$.');
}
case 'Jeu équitable': case 'Jeu équitable et mise d\'un jeu de hasard': {
const g = q.title === 'Jeu équitable' ? [...s.matchAll(/\$(\d+)\$ € avec la probabilité \$([\d{},]+)\$/g)].map((m) => [+m[1], val(m[2])]) : [[10, 0.125], [5, 0.125], [0, 0.75]];
return parValeur(q, [{ a: som(g, ([x]) => x) / 3, m: 'Tu as fait la moyenne des sommes sans tenir compte des probabilités.' }, { a: Math.max(...g.map(([x]) => x)), m: 'C\'est la plus grande somme possible. On ne la reçoit pas à chaque partie : cherche ce que le jeu rapporte en moyenne.' }, { a: esp(g) / 3, m: DIV(3) }, { a: esp(g) / 2, m: 'Avec cette mise, le jeu resterait favorable au joueur : elle est plus petite que la somme reçue en moyenne.' }], 'Calcule la somme reçue en moyenne : c\'est elle qu\'il faut comparer à la mise.');
}
case 'Lire un programme sur les moyennes d\'échantillons': {
const { mu, s: g, n } = ech(q), v = s.match(/moyennes = \[([^\]]*)\]/)[1].split(',').map(Number), c = (f) => v.filter(f).length, d = 2 * g / Math.sqrt(n), b = c((x) => Math.abs(x - mu) <= d + 1e-9);
return [{ a: String(b), m: 'C\'est la valeur de la variable c. Le programme affiche c divisé par le nombre de moyennes.' }, { a: dr((10 - b) / 10), m: c((x) => Math.abs(x - mu) <= d / 2) === 10 - b ? 'Reprends le test pour chaque moyenne : calcule sa distance à $\\mu$, puis compare-la à la valeur de 2 * sigma / sqrt(n).' : 'Tu as compté les moyennes trop éloignées de $\\mu$. Relis le sens du test.' }, { a: dr(c((x) => x - mu <= d) / 10), m: 'Tu as compté aussi des moyennes trop petites. Avec abs, on compare la distance à $\\mu$, dans les deux sens.' }, { a: dr(c((x) => Math.abs(x - mu) <= d / 2) / 10), m: 'Tu as peut-être oublié le facteur $2$ dans la condition.' }];
}
case 'Compléter un programme sur les moyennes d\'échantillons':
return [{ a: />=/, m: 'Avec ce test, le compteur augmente quand la moyenne est loin de l\'espérance.' }, { a: /^`m/, m: 'Sans valeur absolue, une moyenne beaucoup trop petite serait comptée aussi : la différence serait négative.' }, { a: /\/ \d+`$/, m: 'On divise par la racine carrée de la taille de l\'échantillon, pas par la taille elle-même.' }];
case 'Calcul de la variance': return parValeur(q, errVar(l), 'Refais $E(X)$ et $E(X^2)$ séparément. Dans $E(X^2)$, seules les valeurs sont au carré.');
case 'Écart type d\'une variable aléatoire': {
const c = (x) => (x < 0 ? NaN : Math.round(Math.sqrt(x) * 100) / 100), E = esp(l), V = esp(l, (x) => x * x) - E * E;
return [{ a: [dr(V), dr(Math.round(V * 100) / 100)], m: 'C\'est la variance. L\'écart type est sa racine carrée.' }, ...errVar(l, c).slice(0, 3).filter((f) => f.a >= 0).map((f) => ({ a: dr(f.a), m: f.m.replace('Tu as calculé $E(X^2)$.', 'Tu as pris la racine carrée de $E(X^2)$.') })), { a: dr(E), m: 'C\'est l\'espérance. L\'écart type mesure la dispersion autour d\'elle.' }];
}
case 'Rendre un jeu équitable': {
const [, n, k, m] = s.match(/partagée en \$(\d+)\$.*?dont \$(\d+)\$.*?coûte \$(\d+)\$/).map(Number), r = (x) => (Math.abs(x - ar(x)) < 1e-9 ? dr(x) : x.toFixed(2).replace('.', ','));
return [{ a: String(m), m: 'Avec une somme égale à la mise, le joueur ne ferait que récupérer son argent, et il perdrait les autres fois.' }, { a: r(m * (n - k) / k), m: 'La mise est payée à chaque partie, même quand on gagne. Le gain algébrique est alors $G$ moins la mise.' }, { a: r(m * k / n), m: 'Tu as multiplié la mise par la probabilité de gagner. Écris $E(X) = 0$ : $G$ est multiplié par cette probabilité.' }, ...(k > 1 ? [{ a: String(m * n), m: 'Tu as raisonné comme s\'il y avait un seul secteur gagnant. Compte-les dans l\'énoncé.' }] : [])];
}
case 'Moyenne d\'un échantillon : choisir la taille': {
const e = ech(q);
if (e.k) return [{ a: String(e.n * e.k), m: `Avec cette taille, $\\sqrt{n}$ n'est pas multiplié par $${e.k}$. Par combien faut-il multiplier $n$ pour cela ?` }, { a: dr(e.n / e.k), m: 'Un échantillon plus petit donne un écart plus grand : la taille doit augmenter.' }, { a: dr(e.k * e.k), m: 'C\'est le nombre par lequel il faut multiplier la taille de départ.' }];
const r = 2 * e.s / e.d;
return [{ a: dr(r), m: 'C\'est la valeur que $\\sqrt{n}$ doit atteindre. On demande $n$.' }, { a: dr(2 * r), m: 'Tu as doublé ce nombre au lieu de l\'élever au carré.' }, { a: dr(r * r / 4), m: 'Tu as oublié le facteur $2$ devant $\\sigma$.' }];
}
case 'Une variance négative ?':
return [{ a: /donc l'écart-type/, m: 'Un écart type est une racine carrée : il ne peut pas être négatif. Une variance peut-elle l\'être ?' }, { a: /E\(X\^2\) - E\(X\)/, m: 'Dans la formule de König-Huygens, on soustrait le carré de $E(X)$, pas $E(X)$.' }, { a: /surtout des valeurs négatives/, m: 'La variance mesure une dispersion. Elle ne dit rien du signe des valeurs.' }];
default: return [];
}
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1S2(q, o) { return relire(q, o); },
familles_1S2() {
return {
1: [
() => {
const a = rnd(3, 8), c = pick([['le nombre de buts marqués par une équipe de handball en dix minutes', 'l\'équipe marque', 'buts'], ['le nombre de clients présents dans une boulangerie', 'il y a', 'clients'], ['le nombre de messages reçus en une heure', 'on reçoit', 'messages'], ['le nombre de jours de pluie en deux semaines', 'il pleut pendant', 'jours'], ['le nombre de cibles touchées par un archer en douze flèches', 'l\'archer touche', 'cibles']]);
const r = pick(Object.keys(REL)), m = pick({ '\\leqslant': [`au plus ${a} ${c[2]}`, `${a} ${c[2]} au maximum`], '<': [`moins de ${a} ${c[2]}`, `strictement moins de ${a} ${c[2]}`], '\\geqslant': [`au moins ${a} ${c[2]}`, `${a} ${c[2]} au minimum`], '>': [`plus de ${a} ${c[2]}`, `strictement plus de ${a} ${c[2]}`] }[r]);
const bas = r === '<' || r === '\\leqslant', M = (x) => { const b = x === '<' || x === '\\leqslant'; return b !== bas ? `Essaie avec $X = ${b ? a - 2 : a + 2}$ : cette inégalité est vraie. La phrase l'est-elle aussi ?` : x.length === 1 ? `Cette écriture exclut le cas $X = ${a}$. L'événement est-il réalisé quand $X$ vaut exactement $${a}$ ?` : `Cette écriture accepte le cas $X = ${a}$. L'événement est-il réalisé quand $X$ vaut exactement $${a}$ ?`; };
return qcm({
title: 'Du français à l\'écriture d\'un événement', skill: 'Traduire une phrase par un événement {X ≤ a}, {X > a}…',
statement: `On note $X$ ${c[0]}. Quelle écriture donne la probabilité de l'événement « ${c[1]} ${m} » ?`, bon: `$P(X ${r} ${a})$`, faux: Object.keys(REL).filter((x) => x !== r).map((x) => [`$P(X ${x} ${a})$`, M(x)]),
hint1: 'Cherche d\'abord si les valeurs qui conviennent sont les petites ou les grandes.', hint2: `Demande-toi ensuite si la valeur $${a}$ convient.`,
solution: `Les valeurs qui conviennent sont les nombres ${bas ? 'inférieurs' : 'supérieurs'} à $${a}$, et $${a}$ ${r.length > 1 ? 'convient aussi : l\'inégalité est large' : 'ne convient pas : l\'inégalité est stricte'}.\n\nL'écriture est $P(X ${r} ${a})$.`
});
},
() => {
const [m, A, B, D] = cherche(() => [rnd(2, 5), pick([15, 20, 25, 30, 40, 50]), rnd(6, 12), rnd(1, 4)], ([x, y, z, t]) => t < x && 2 * t !== x && z !== 2 * x && tous([x, y, z, t, y - x, z - x])), [lieu, l1, l2, l3, l4] = pick([['À la kermesse, un tour de roue', 'rouge', 'bleu', 'vert', 'blanc'], ['Au stand de pêche à la ligne, une partie', 'poisson doré', 'poisson bleu', 'poisson gris', 'botte'], ['À la fête du village, un ticket', 'trois étoiles', 'deux étoiles', 'une étoile', 'aucune étoile']]);
const k = pick([0, 1, 2, 2, 3]), v = [A, B, D, 0][k], nom = [l1, l2, l3, l4][k];
return exo({
title: 'Valeur prise par un gain algébrique', skill: 'Tenir compte de la mise dans un gain algébrique',
statement: `${lieu} coûte $${m}$ €. Le tableau donne la somme reçue selon le résultat.\n\n${tableau([['Résultat', 'Somme reçue'], [l1, `$${A}$ €`], [l2, `$${B}$ €`], [l3, `$${D}$ €`], [l4, '$0$ €']]).trim()}\n\nOn note $X$ le gain algébrique du joueur, en euros. Quelle valeur prend $X$ avec le résultat « ${nom} » ?`, answer: String(v - m),
hint1: 'La mise est payée dans tous les cas, avant de connaître le résultat.', hint2: `Le gain algébrique est la somme reçue, moins les $${m}$ € payés.`,
solution: `Le joueur reçoit $${v}$ € et il a payé $${m}$ €. Donc $X = ${v} - ${m} = ${v - m}$.${v < m ? '\n\nLe gain est négatif : le joueur a perdu de l\'argent.' : ''}`,
fautes: [{ a: String(v), m: 'C\'est la somme reçue. Le joueur a aussi payé sa partie : il faut en tenir compte.' }, { a: String(m - v), m: 'Vérifie le sens de la soustraction. Le gain algébrique se compte du côté du joueur : ce qu\'il reçoit, moins ce qu\'il paie.' }, ...(v ? [{ a: String(v + m), m: 'Tu as ajouté la mise. Le joueur la paie : elle diminue son gain.' }] : [])]
});
},
() => {
const [ctx, E, N, u] = pick([
() => { const e = -pick([0.15, 0.2, 0.3, 0.4, 0.6, 0.75]); return [`Le gain algébrique d'un joueur à une partie de roue est une variable aléatoire $X$, en euros`, e, 100 * rnd(2, 8), ['parties', 'gain algébrique total', 'en euros']]; },
() => [`Le remboursement versé par une assurance pour un contrat est une variable aléatoire $X$, en euros`, pick([35, 48, 62, 75, 84, 120]), 100 * rnd(3, 9), ['contrats', 'remboursement total', 'en euros']],
() => [`Le nombre de points marqués par une basketteuse à un tir est une variable aléatoire $X$`, pick([0.8, 0.9, 1.1, 1.2, 1.3]), 50 * rnd(3, 9), ['tirs', 'nombre total de points', '']],
() => [`Le nombre de défauts sur une plaque de verre est une variable aléatoire $X$`, pick([0.02, 0.04, 0.05, 0.08, 0.12]), 500 * rnd(2, 8), ['plaques', 'nombre total de défauts', '']]])();
const S = ar(E * N), inv = Math.random() < 0.4, un = u[2] ? `, ${u[2]},` : '';
return exo({
title: 'Prévoir un total sur un grand nombre d\'expériences', skill: 'Interpréter l\'espérance comme une moyenne à long terme',
statement: inv ? `${ctx}. Pour $${nb(N)}$ ${u[0]}, le ${u[1]} prévu en moyenne est $${nb(S)}$${u[2] ? ' euros' : ''}. Quelle est l'espérance de $X$ ?` : `${ctx}. Son espérance est $E(X) = ${dec(E)}$. Quel ${u[1]}${un} peut-on prévoir en moyenne pour $${nb(N)}$ ${u[0]} ?`,
answer: inv ? dr(E) : dr(S), hint1: 'L\'espérance est la valeur moyenne pour une seule expérience.', hint2: inv ? `Le total est réparti sur $${nb(N)}$ ${u[0]}.` : `En moyenne, chaque expérience apporte $${dec(E)}$. Il y en a $${nb(N)}$.`,
solution: (inv ? `Le total prévu est $${nb(N)} \\times E(X)$. Donc $E(X) = \\dfrac{${nb(S)}}{${nb(N)}} = ${dec(E)}$.` : `En moyenne, on prévoit $${nb(N)} \\times ${par(E)} = ${nb(S)}$.`) + '\n\nLe vrai total dépend du hasard. C\'est la moyenne par expérience qui se rapproche en général de $E(X)$ quand le nombre d\'expériences augmente.',
fautes: inv ? [{ a: dr(S * N), m: 'Tu as multiplié. Le total est déjà la somme de toutes les expériences : cherche la part d\'une seule.' }, { a: dr(-E), m: 'Le total prévu est-il un gain ou une perte ? L\'espérance a le même signe.' }].filter((f) => !(E > 0 && f.a === dr(-E))) : [{ a: dr(-S), m: 'Une espérance négative correspond-elle à un gain moyen ou à une perte moyenne pour le joueur ? Compare avec ton total.' }, { a: dr(E), m: 'C\'est la moyenne pour une seule expérience. On demande le total prévu.' }, { a: dr(N + E), m: 'Tu as additionné. Chaque expérience apporte en moyenne la même quantité : quelle opération donne le total ?' }].filter((f) => !(E > 0 && f.a === dr(-S)))
});
}
],
2: [
() => {
const OPS = [['la somme des deux nombres obtenus', (x, y) => x + y], ['le produit des deux nombres obtenus', (x, y) => x * y], ['le plus grand des deux nombres obtenus (ou leur valeur commune s\'ils sont égaux)', Math.max], ['le plus petit des deux nombres obtenus (ou leur valeur commune s\'ils sont égaux)', Math.min], ['l\'écart entre les deux nombres obtenus, c\'est-à-dire le plus grand moins le plus petit', (x, y) => Math.abs(x - y)]];
const R = (n) => [...Array(n).keys()].map((i) => i + 1);
const [a, b, op, k, c, nv] = cherche(() => { const [x, y] = pick([[3, 4], [3, 5], [4, 5], [4, 6], [3, 6], [2, 5]]), z = pick(OPS), v = R(x).flatMap((i) => R(y).map((j) => z[1](i, j))), w = pick(v); return [x, y, z, w, v.filter((t) => t === w).length, new Set(v).size]; }, ([x, y, , , n, m]) => n > 1 && n * m !== x * y && n * (x + y) !== n * x * y && 2 * n !== x * y);
return exo({
title: 'Loi à partir d\'un tableau à double entrée', skill: 'Déterminer une loi avec deux épreuves indépendantes',
statement: `Une première roue est partagée en $${a}$ secteurs de même taille, numérotés de $1$ à $${a}$. Une seconde roue est partagée en $${b}$ secteurs de même taille, numérotés de $1$ à $${b}$. On fait tourner les deux roues. On note $X$ ${op[0]}.\n\nCalculer $P(X = ${k})$.${IRR}`, answer: rep(c, a * b),
hint1: 'Construis un tableau à double entrée : une ligne par numéro de la première roue, une colonne par numéro de la seconde.', hint2: `Le tableau a $${a * b}$ cases de même probabilité. Compte celles où $X$ vaut $${k}$.`,
solution: `Voici la valeur de $X$ dans chaque cas.\n\n${tableau([['', ...R(b).map((j) => `$${j}$`)], ...R(a).map((i) => [`$${i}$`, ...R(b).map((j) => (op[1](i, j) === k ? `**${op[1](i, j)}**` : `$${op[1](i, j)}$`))])]).trim()}\n\nLes $${a} \\times ${b} = ${a * b}$ cases ont la même probabilité, et $X$ vaut $${k}$ dans $${c}$ cases. Donc $P(X = ${k}) = ${frac(c, a * b)}${fr(c, a * b) === frac(c, a * b) ? '' : ` = ${fr(c, a * b)}`}$.`,
fautes: [{ a: rep(1, nv), m: 'Les valeurs de $X$ n\'ont pas toutes la même probabilité. Ce sont les cases du tableau qui sont équiprobables.' }, { a: rep(1, a * b), m: 'C\'est la probabilité d\'une seule case du tableau. Cherche toutes celles qui donnent la valeur demandée.' }, { a: rep(c, a + b), m: 'Pour compter les cas possibles, on multiplie les nombres de secteurs. Chaque numéro de la première roue peut être associé à tous ceux de la seconde.' }, { a: String(c), m: 'C\'est le nombre de cases qui conviennent. Pour une probabilité, on le compare au nombre total de cases.' }]
});
},
() => {
const [N, prix, L] = cherche(() => { const n = pick([100, 200, 250, 400, 500]), p = pick([1, 2, 3]); return [n, p, [[pick([50, 60, 80, 100, 150]), 1], [pick([15, 20, 25]), rnd(2, 5)], [pick([5, 6, 8]), 5 * rnd(1, 4)]]]; }, ([n, p, l]) => { const e = ar(som(l, ([v, k]) => v * k) / n), m = ar(som(l, ([v]) => v) / n); return e >= 0.35 * p && e <= 0.85 * p && tous([e, p - e, p + e, m, e - p, m - p, p]) && Number.isInteger(ar(e * 100)); });
const S = som(L, ([v, k]) => v * k), r = ar(S / N), V = som(L, ([v]) => v), qui = pick(['Un club de sport', 'Une école', 'Une association de quartier', 'Un orchestre de jeunes']);
return exo({
title: 'Tombola : gain moyen par billet', skill: 'Calculer l\'espérance d\'un gain algébrique',
statement: `${qui} organise une tombola. Il y a $${N}$ billets, vendus $${prix}$ € chacun. ${L.map(([v, k]) => (k === 1 ? `Un billet fait gagner $${v}$ €` : `$${k}$ billets font gagner $${v}$ € chacun`)).join(', ')}, et les autres ne font rien gagner.\n\nUne personne achète un billet au hasard. On note $X$ son gain algébrique, en euros, prix du billet déduit. Calculer $E(X)$.${DECIMAL}`, answer: dr(r - prix),
hint1: 'Calcule d\'abord ce qu\'un billet rapporte en moyenne, sans t\'occuper de son prix.', hint2: `Tous les lots réunis valent $${L.map(([v, k]) => (k === 1 ? v : `${k} \\times ${v}`)).join(' + ')} = ${S}$ €.`,
solution: `La valeur de tous les lots est $${L.map(([v, k]) => (k === 1 ? v : `${k} \\times ${v}`)).join(' + ')} = ${S}$ €.\n\nUn billet rapporte donc en moyenne $\\dfrac{${S}}{${N}} = ${dec(r)}$ €. On retire son prix : $E(X) = ${dec(r)} - ${prix} = ${dec(r - prix)}$.\n\nSur un grand nombre d'achats, on perd en moyenne $${dec(prix - r)}$ € par billet : c'est ce que gagne l'organisateur.`,
fautes: [{ a: dr(r), m: 'C\'est ce qu\'un billet rapporte en moyenne. Il reste à tenir compte de son prix.' }, { a: dr(prix - r), m: 'C\'est le gain moyen de l\'organisateur. La question porte sur le gain de la personne qui achète.' }, { a: [dr(V / N), dr(V / N - prix)], m: 'Tu as compté chaque lot une seule fois. Regarde combien de billets font gagner chaque somme.' }, { a: dr(r + prix), m: 'Tu as ajouté le prix du billet. Il est payé par le joueur : il diminue son gain.' }, { a: dr(S - prix), m: 'Tu as pris la valeur de tous les lots. Une personne n\'a qu\'un billet parmi tous les autres.' }]
});
},
() => {
const P = [[0, 2, 6, 2, 0], [1, 1, 6, 1, 1], [1, 2, 4, 2, 1], [2, 2, 2, 2, 2], [2, 3, 0, 3, 2], [3, 2, 0, 2, 3], [4, 0, 2, 0, 4], [4, 1, 0, 1, 4], [5, 0, 0, 0, 5], [0, 5, 0, 5, 0], [3, 0, 4, 0, 3], [0, 4, 2, 4, 0]], va = (p) => som(p, (x, i) => x * (i - 2) ** 2) / 10;
const large = (p) => (p[0] ? 2 : 1), D = cherche(() => tire(P, 3), (l) => { const v = l.map(va).sort((x, y) => x - y); return v[1] - v[0] >= 0.7 && v[2] - v[1] >= 0.7 && l.filter((p) => large(p) === 2).length === 3; });
const m = rnd(-1, 6), plusGrand = Math.random() < 0.5, N = ['X', 'Y', 'Z'], v = D.map(va), i = v.indexOf(plusGrand ? Math.max(...v) : Math.min(...v)), sq = (x) => (Number.isInteger(ar(Math.sqrt(x))) ? `= ${ar(Math.sqrt(x))}` : `\\approx ${nb(Math.round(Math.sqrt(x) * 100) / 100)}`);
const dessin = D.map((p, j) => { const y = 78 + 104 * j; return T(0, y - 40, N[j], { t: 17, g: 700, a: 'start' }) + L(30, y, 290, y, { w: 1.6 }) + p.map((h, k) => (h ? rect(52 + 52 * k, y - 11 * h, 16, 11 * h, { fond: C.bleu, f: 0.4, c: C.bleu, w: 1.4 }) + T(60 + 52 * k, y - 6 - 11 * h, `0,${h}`, { t: 13, c: C.bleu }) : '') + T(60 + 52 * k, y + 17, t2(m - 2 + k), { t: 13 })).join(''); }).join('');
const dit = D.map((p, j) => `Loi de ${N[j]} : ${p.map((h, k) => (h ? `P(${N[j]} = ${m - 2 + k}) = 0,${h}` : '')).filter(Boolean).join(' ; ')}.`).join(' ');
return qcm({
title: 'Comparer des écarts types sans calcul', skill: 'Relier l\'écart type à la dispersion autour de l\'espérance',
statement: `Voici les diagrammes en bâtons de trois variables aléatoires. Elles ont la même espérance, $${m}$.${fig(`Trois diagrammes en bâtons, l'un sous l'autre. ${dit}`, dessin)}Laquelle a le **plus ${plusGrand ? 'grand' : 'petit'}** écart type ?`, bon: `$${N[i]}$`,
faux: melange(N.filter((_, j) => j !== i)).map((n) => [`$${n}$`, `La hauteur des bâtons ne suffit pas : regarde aussi à quelle distance de $${m}$ ils sont. Compare la probabilité d'être loin de $${m}$ pour les trois variables.`]).concat([['Les trois écarts types sont égaux.', 'Elles ont la même espérance, mais leurs valeurs ne sont pas dispersées de la même façon autour de cette moyenne.']]),
hint1: 'L\'écart type mesure la distance des valeurs à l\'espérance, en tenant compte des probabilités.', hint2: `Pour chaque diagramme, additionne les probabilités des deux valeurs les plus éloignées de $${m}$.`,
solution: `Les valeurs les plus éloignées de $${m}$ sont $${m - 2}$ et $${m + 2}$. On additionne leurs probabilités. Plus cette somme est grande, plus les valeurs sont dispersées. Le calcul de $\\sigma$ le confirme.\n\n${tableau([['', `$${m - 2}$ ou $${m + 2}$`, '$\\sigma$'], ...D.map((p, j) => [`$${N[j]}$`, `$${dec((p[0] + p[4]) / 10)}$`, `$\\sqrt{${dec(v[j])}} ${sq(v[j])}$`])]).trim()}\n\nLe plus ${plusGrand ? 'grand' : 'petit'} écart type est celui de $${N[i]}$.`
});
}
],
3: [
() => {
const l = cherche(() => { const p = pick([[0.1, 0.4, 0.3, 0.2], [0.5, 0.2, 0.2, 0.1], [0.2, 0.2, 0.5, 0.1], [0.3, 0.1, 0.2, 0.4], [0.2, 0.4, 0.1, 0.3], [0.4, 0.3, 0.1, 0.2]]); return tire([-6, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8, 10], 4).sort((x, y) => x - y).map((x, i) => [x, p[i]]); }, (t) => { const e = esp(t), x = t.map((u) => u[0]); return e !== 0 && x[0] < 0 && tous([e, som(x) / 4, esp(t) / 4, 0]) && Math.abs(e - som(x) / 4) > 0.3; });
const E = esp(l), xs = l.map(([x]) => x), mode = l.reduce((s, t) => (t[1] > s[1] ? t : s))[0], i = rnd(1, 2), P = som(l.slice(i), ([, p]) => p), Ps = som(l.slice(i + 1), ([, p]) => p), a = pick([2, 3, 4]), b = rnd(1, 5), E2 = esp(l, (x) => x * x);
const F = [
() => { const v = Math.random() < 0.5; return { t: `$E(X) = ${dec(v ? E : ar(som(xs) / 4))}$`, v, p: `La somme des produits est $${l.map(([x, p], n) => (n ? plus(ar(x * p)).replace(/[\d.]+/, (z) => nb(+z)) : dec(x * p))).join(' ')} = ${dec(E)}$.` }; },
() => { const w = Math.random() < 0.5 ? mode : pick(xs.filter((x) => x !== mode)); return { t: `La valeur la plus probable de $X$ est $${w}$`, v: w === mode, p: `La plus grande probabilité du tableau est $${dec(Math.max(...l.map(([, p]) => p)))}$ : c'est celle de $${mode}$.` }; },
() => { const non = Math.random() < 0.5, m = Math.random() < 0.5; return { t: `$E(X)$ ${non ? 'n\'est pas' : 'est'} ${m ? 'la valeur la plus probable de $X$' : 'l\'une des quatre valeurs du tableau'}`, v: (m ? E === mode : xs.includes(E)) !== non, p: m ? `L'espérance vaut $${dec(E)}$, et la valeur la plus probable est $${mode}$.` : `L'espérance vaut $${dec(E)}$. $X$ peut valoir $${xs.join('$, $')}$.` }; },
() => { const v = Math.random() < 0.5; return { t: `$P(X \\geqslant ${xs[i]}) = ${dec(v ? P : Ps)}$`, v, p: `La valeur $${xs[i]}$ convient : la probabilité est $${l.slice(i).map(([, p]) => dec(p)).join(' + ')} = ${dec(P)}$.` }; },
() => { const v = Math.random() < 0.5; return { t: `$E(${a}X + ${b}) = ${dec(v ? a * E + b : a * (E + b))}$`, v, p: `Par linéarité, $E(${a}X + ${b}) = ${a} \\times ${par(E)} + ${b} = ${dec(a * E + b)}$.` }; },
() => { const v = Math.random() < 0.5; return { t: `$E(X^2) = ${dec(v ? E2 : E * E)}$`, v, p: `On met les valeurs au carré, puis on additionne les produits : $E(X^2) = ${dec(E2)}$. Le carré de l'espérance est un autre nombre : $${par(E)}^2 = ${dec(E * E)}$.` }; }];
const props = cherche(() => tire(F, 4).map((f) => f()), (t) => t.some((x) => x.v) && t.some((x) => !x.v));
return multi({
titre: 'Affirmations sur une loi', competence: 'Interpréter une loi et une espérance',
sujet: `La loi de $X$ est donnée par ce tableau.\n\n${table(l).trim()}`, propositions: props,
indice: 'Calcule d\'abord $E(X)$ avec le tableau, puis juge les affirmations une par une.', indice2: `$E(X) = ${produits(l)}$.`
});
},
() => {
const [x, n, k, r, faux] = cherche(() => {
const X = tire([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8], 3).sort((u, w) => u - w), N = melange(pick([[5, 3, 2], [6, 3, 1], [4, 5, 1], [7, 2, 1], [4, 4, 2]])), v = rnd(0, 3), s = som(X, (u, i) => u * N[i]), t = som(X, (u, i) => u * u * N[i]), c = som(X, (u, i) => (u > X[1] - 1 ? N[i] : 0));
const R = [s / 10, t / 10, t / 10 - (s / 10) * (s / 10), c / 10][v];
return [X, N, v, R, [[s / 3, s / 10 / 3, s, som(X, (u, i) => Math.abs(u) * N[i]) / 10], [(s / 10) ** 2, s / 10, t, som(X, (u) => u * u) / 3], [t / 10, s / 10, t / 10 - s / 10, t / 10 + (s / 10) ** 2], [c, s / 10, 1 - c / 10, N[2] / 10]][v]];
}, ([X, , v, R, f]) => String(R).length < 7 && !Number.isInteger(R) && R !== 0 && (v !== 3 || X[1] - X[0] > 1) && tous([R, ...f]) && Math.abs(R) !== 0.5);
const q = [[`    s = s + x[i] * n[i]`], ['    s = s + x[i]**2 * n[i]'], ['    s = s + x[i] * n[i]', '    t = t + x[i]**2 * n[i]'], [`    if x[i] > ${x[1] - 1}:`, '        s = s + n[i]']][k], fin = k === 2 ? ['m = s / 10', 'print(t / 10 - m * m)'] : ['print(s / 10)'], M = (f) => faux[f];
const l = x.map((u, i) => [u, n[i] / 10]), E = esp(l);
return exo({
title: 'Lire un programme sur une loi', skill: 'Reconnaître une espérance, une variance ou une probabilité dans un programme',
statement: `Une urne contient $10$ jetons. La liste x donne les nombres inscrits sur les jetons, et la liste n le nombre de jetons qui portent chacun de ces nombres. On tire un jeton au hasard et on note $X$ le nombre inscrit.\n\n${programme([`x = [${x.join(', ')}]`, `n = [${n.join(', ')}]`, 's = 0', ...(k === 2 ? ['t = 0'] : []), 'for i in range(3):', ...q, ...fin], 'python')}Quel nombre ce programme affiche-t-il ?${DECIMAL}`, answer: dr(r),
hint1: 'Suis la boucle pas à pas : note la valeur des variables après chaque passage.', hint2: 'Pour $i = 0$, x[0] et n[0] sont les premiers nombres des deux listes. Diviser par $10$ transforme les nombres de jetons en probabilités.',
solution: [`La boucle additionne trois produits :\n\n$s = ${x.map((u, i) => `${par(u)} \\times ${n[i]}`).join(' + ')} = ${som(x, (u, i) => u * n[i])}$\n\nLe programme affiche $${dec(r)}$ : c'est l'espérance de $X$.`,
`La boucle additionne trois produits :\n\n$s = ${x.map((u, i) => `${par(u)}^2 \\times ${n[i]}`).join(' + ')} = ${nb(som(x, (u, i) => u * u * n[i]))}$\n\nLe programme affiche $${dec(r)}$ : c'est $E(X^2)$, l'espérance du carré de $X$.`,
`Après la boucle, $s = ${som(x, (u, i) => u * n[i])}$ et $t = ${som(x, (u, i) => u * u * n[i])}$. Donc $m = ${dec(E)}$ est l'espérance de $X$, et $t \\div 10 = ${dec(esp(l, (u) => u * u))}$ est $E(X^2)$.\n\nLe programme affiche $${dec(esp(l, (u) => u * u))} - ${par(E)}^2 = ${dec(r)}$ : c'est la variance de $X$.`.replace(/- \(?(-?[\d.]+)\)?\^2/, (z, y) => `- ${y < 0 ? `(${dec(+y)})` : dec(+y)}^2`),
`Le test est vrai pour les nombres $${x[1]}$ et $${x[2]}$. La boucle additionne les nombres de jetons : $s = ${n[1]} + ${n[2]} = ${n[1] + n[2]}$. Le programme affiche $${dec(r)}$ : c'est $P(X > ${x[1] - 1})$.`][k],
fautes: [[['Le programme divise par $10$, le nombre de jetons, et non par le nombre de valeurs.', 0], ['Tu as divisé par $3$ en plus. Relis la dernière ligne : une seule division est faite.', 1], ['C\'est la valeur de s. Le programme affiche s divisé par $10$.', 2], ['Vérifie les signes : un nombre négatif fait diminuer s.', 3]],
[['Tu as calculé le carré de l\'espérance. Ici, chaque valeur est mise au carré avant d\'être multipliée.', 0], ['Tu as oublié le carré : en Python, ** désigne une puissance.', 1], ['C\'est la valeur de s. Le programme affiche s divisé par $10$.', 2], ['Tu n\'as pas tenu compte des nombres de jetons : chaque carré est multiplié par n[i].', 3]],
[['Tu as calculé t divisé par $10$. Il reste à soustraire le carré de m.', 0], ['C\'est la valeur de m. Relis ce qui est écrit dans print.', 1], ['Tu as soustrait m. Le programme soustrait m multiplié par lui-même.', 2], ['Tu as ajouté le carré de m. Relis l\'opération écrite dans print.', 3]],
[['C\'est la valeur de s. Le programme affiche s divisé par $10$.', 0], ['Tu as calculé l\'espérance. Ici, la boucle additionne seulement des nombres de jetons.', 1], ['Tu as compté les jetons pour lesquels le test est faux.', 2], ['Tu n\'as gardé qu\'une valeur. Fais le test pour chaque nombre de la liste x.', 3]]][k].map(([m, f]) => ({ a: ar(M(f)) === 0 ? '0' : Math.abs(ar(M(f)) - M(f)) < 1e-9 ? dr(M(f)) : M(f).toFixed(2).replace('.', ','), m }))
});
},
() => {
const p = prenom(), f = rnd(1, 4), r2 = (x) => Math.round(x * 100) / 100;
const [l, E, E2, V, S] = cherche(() => {
const t = tire([1, 2, 3, 4, 5, 6], 2).sort((x, y) => x - y), u = [[-rnd(1, 5), 0], [t[0], 0], [t[1], 0]].map(([x], i, _, w = null) => [x, w]), q = pick([[0.5, 0.3, 0.2], [0.3, 0.5, 0.2], [0.6, 0.3, 0.1], [0.2, 0.4, 0.4], [0.4, 0.4, 0.2], [0.1, 0.6, 0.3]]), L = u.map(([x], i) => [x, q[i]]);
const e = f === 1 ? som(L, ([x, y]) => Math.abs(x) * y) : esp(L), e2 = f === 2 ? pick([som(L, ([x, y]) => 2 * x * y), som(L, ([x, y]) => x * Math.abs(x) * y)]) : esp(L, (x) => x * x), v = f === 3 ? pick([ar(e2 - e), ar(e2 + e * e)]) : ar(e2 - e * e);
return [L, e, e2, v, f === 4 ? r2(v / 2) : r2(Math.sqrt(v))];
}, ([L, e, e2, v, s]) => { const vE = esp(L), v2 = esp(L, (x) => x * x); return v > 0.5 && ![0, 1, 2].includes(Math.abs(vE)) && ![0, 1].includes(e) && Math.abs(v - 4) > 0.5 && (f !== 1 || e !== vE) && (f !== 2 || e2 !== v2) && e2 > 0 && Math.abs(s - ar(Math.sqrt(v))) > (f === 4 ? 0.1 : 1e-5) && Math.abs(v2 - vE * vE) > 0.5; });
const st = l.map(([x]) => x), fauxCarre = f === 2 && E2 !== som(l, ([x, y]) => 2 * x * y);
const pourquoi = [`le produit $${par(st[0])} \\times ${dec(l[0][1])}$ est négatif. La somme juste est $E(X) = ${dec(esp(l))}$`, fauxCarre ? `le carré de $${st[0]}$ est positif : $(${st[0]})^2 = ${st[0] ** 2}$. La somme juste est $E(X^2) = ${dec(esp(l, (x) => x * x))}$` : `il faut mettre les valeurs au carré, et non les multiplier par $2$. La somme juste est $E(X^2) = ${dec(esp(l, (x) => x * x))}$`, `la formule de König-Huygens soustrait le **carré** de $E(X)$`, 'l\'écart type est la racine carrée de la variance, pas sa moitié'][f - 1];
const vE = esp(l), vF = esp(l, (x) => x * x), vV = ar(vF - vE * vE), car = (x) => `${x < 0 ? `(${dec(x)})` : dec(x)}^2`;
return exo({
title: 'Trouver l\'erreur dans un calcul de variance', skill: 'Contrôler un calcul de variance et d\'écart type', placeholder: 'Numéro de la ligne',
statement: `La loi de $X$ est donnée par ce tableau.\n\n${table(l).trim()}\n\n${p.nom} calcule son écart type.\n\n**Ligne 1** : $E(X) = ${dec(E)}$\n\n**Ligne 2** : $E(X^2) = ${dec(E2)}$\n\n**Ligne 3** : $V(X) = ${dec(V)}$\n\n**Ligne 4** : $\\sigma(X) \\approx ${dec(S)}$\n\nCe travail contient une erreur. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`, answer: String(f),
hint1: 'Refais chaque ligne, dans l\'ordre, à partir du tableau puis des résultats déjà écrits.', hint2: 'Écris le détail de chaque calcul : les signes, les carrés, la soustraction, la racine carrée.',
solution: `La première ligne fausse est la **ligne ${f}** : ${pourquoi}.\n\n**Travail corrigé.** $E(X) = ${dec(vE)}$ et $E(X^2) = ${dec(vF)}$.\n\n$V(X) = ${dec(vF)} - ${car(vE)} = ${dec(vV)}$, donc $\\sigma(X) ${ar(Math.sqrt(vV)) === r2(Math.sqrt(vV)) ? '=' : '\\approx'} ${dec(r2(Math.sqrt(vV)))}$.`,
fautes: [{ a: [1, 2, 3, 4].filter((i) => i !== f).map(String), m: 'Refais le calcul de cette ligne à partir des nombres écrits au-dessus, puis fais de même avec chacune des autres lignes.' }]
});
},
() => {
const [obj, a1, c1, a2, c2, q1, q2] = pick([['un téléphone', 'un écran cassé', [120, 150, 180], 'un appareil à remplacer', [400, 450, 500], [6, 8, 10], [1, 2, 3]], ['un lave-linge', 'une petite réparation', [80, 90, 110], 'un moteur à changer', [250, 300, 350], [5, 6, 8], [2, 3, 4]], ['un vélo électrique', 'une réparation du câblage', [60, 80, 90], 'une batterie à remplacer', [400, 450, 550], [8, 10, 12], [2, 3, 4]]]);
const [A, B, p, q, g] = cherche(() => [pick(c1), pick(c2), pick(q1) / 100, pick(q2) / 100, pick([4, 5, 6, 8, 10, 12])], ([x, y, u, w, z]) => tous([x * u + y * w, x * u, y * w, z, x * u + y * w - z, x * u + y * w + z, x * u + z, y * w + z, (x + y) * (u + w)]));
const E = ar(A * p + B * q), inv = Math.random() < 0.4, prix = ar(E + g);
return exo({
title: 'Fixer le prix d\'une garantie', skill: 'Utiliser une espérance dans une décision',
statement: `Un magasin vend une garantie d'un an pour ${obj}. Il paie alors les réparations à la place du client. D'après ses statistiques, pour un client :\n\n${tableau([['Panne', 'Coût', 'Probabilité'], [a1, `$${A}$ €`, `$${dec(p)}$`], [a2, `$${B}$ €`, `$${dec(q)}$`], ['aucune', '$0$ €', `$${dec(1 - p - q)}$`]]).trim()}\n\n${inv ? `La garantie est vendue $${dec(prix)}$ €. Combien d'euros le magasin gagne-t-il en moyenne par garantie ?` : `À quel prix, en euros, doit-il vendre cette garantie pour gagner en moyenne $${g}$ € par client ?`}`, answer: dr(inv ? g : prix),
hint1: 'Combien les réparations coûtent-elles en moyenne au magasin, pour un client ?', hint2: `Le coût moyen est $${A} \\times ${dec(p)} + ${B} \\times ${dec(q)}$ euros.`,
solution: `Le coût moyen des réparations est $${A} \\times ${dec(p)} + ${B} \\times ${dec(q)} = ${dec(E)}$ € par client.\n\n${inv ? `Le magasin garde en moyenne $${dec(prix)} - ${dec(E)} = ${g}$ € par garantie.` : `Pour gagner $${g}$ € en moyenne, il vend la garantie $${dec(E)} + ${g} = ${dec(prix)}$ €.`}\n\nPour un client donné, il peut perdre de l'argent. Sur un grand nombre de clients, il en gagne.`,
fautes: (inv ? [{ a: dr(E), m: 'C\'est le coût moyen des réparations. On cherche ce que le magasin garde une fois ce coût payé.' }, { a: dr(prix - A * p), m: 'Tu n\'as retiré qu\'une seule sorte de panne. Le coût moyen tient compte des deux.' }, { a: dr(prix - B * q), m: 'Tu n\'as retiré qu\'une seule sorte de panne. Le coût moyen tient compte des deux.' }] : [{ a: dr(E), m: 'À ce prix, le magasin rembourserait en moyenne tout ce qu\'il encaisse : il ne gagnerait rien.' }, { a: dr(E - g), m: 'Tu as retiré le bénéfice voulu. À ce prix, le magasin perdrait de l\'argent en moyenne.' }, { a: [dr(A * p + g), dr(B * q + g)], m: 'Tu n\'as compté qu\'une seule sorte de panne. Le coût moyen tient compte des deux.' }]).concat([{ a: [dr((A + B) / 2), dr(ar((A + B) / 2 + g))], m: 'La plupart des clients n\'ont aucune panne. Le coût moyen tient compte des probabilités.' }])
});
}
],
4: [
() => {
const [l, i, j] = cherche(() => { const x = tire([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 8, 10], 4).sort((u, v) => u - v), c = tire([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3), d = 20 - som(c); return [x.map((u, k) => [u, ar([...c, d][k] / 20)]), ...tire([0, 1, 2, 3], 2)]; }, ([t, u, v]) => t.every(([, p]) => p > 0) && u < v && tous(t.map(([, p]) => p)) && t[u][0] * t[v][0] !== 0 && Math.abs(t[u][0]) !== Math.abs(t[v][0]));
const E = esp(l), [x, p] = l[i], [y, q] = l[j], s = ar(p + q), K = ar(x * p + y * q), qui = Math.random() < 0.5 ? 'p' : 'q', bon = qui === 'p' ? p : q, coef = (c, v) => `${c === 1 ? '' : c === -1 ? '-' : c}${v}`, coef2 = (c, v) => (Math.abs(c) === 1 ? `${c < 0 ? '-' : '+'} ${v}` : `${plus(c)}${v}`);
return exo({
title: 'Deux probabilités manquantes', skill: 'Traduire une loi par un système de deux équations',
statement: `La loi de $X$ est donnée par ce tableau, où $p$ et $q$ sont deux nombres inconnus.\n\n${table(l.map(([u, v], k) => [u, k === i ? 'p' : k === j ? 'q' : v])).trim()}\n\nOn sait que $E(X) = ${dec(E)}$. Calculer $${qui}$.${DECIMAL}`, answer: dr(bon),
hint1: 'Deux inconnues demandent deux équations. Que sait-on de la somme des probabilités ?', hint2: `La somme donne $p + q = ${dec(s)}$. L'espérance donne une seconde équation.`,
solution: `La somme des probabilités vaut $1$, donc $p + q = ${dec(s)}$.\n\nL'espérance donne $${coef(x, 'p')} ${coef2(y, 'q')} = ${dec(K)}$, une fois retirés les deux produits connus.\n\nOn remplace $p$ par $${dec(s)} - q$ : on obtient $${dec(ar(x * s))} ${coef2(y - x, 'q')} = ${dec(K)}$, donc $q = ${dec(q)}$ et $p = ${dec(p)}$.\n\nLa probabilité demandée est $${qui} = ${dec(bon)}$.`,
fautes: [{ a: dr(qui === 'p' ? q : p), m: 'C\'est la valeur de l\'autre inconnue. Relis la question et le tableau.' }, { a: dr(s), m: 'C\'est la somme des deux probabilités inconnues. Il reste à utiliser l\'espérance.' }, { a: dr(s / 2), m: 'Rien ne dit que les deux probabilités sont égales. Utilise la valeur de l\'espérance.' }]
});
},
() => {
const [obj, Ms, cs] = pick([['un bracelet fait main', [10, 20, 25], [1, 5]], ['une affiche', [20, 25], [2, 6]], ['un sac en tissu', [20, 25, 40], [3, 8]], ['une lampe en bois', [50, 100], [10, 24]]]), M = pick(Ms), c = cherche(() => rnd(cs[0], cs[1]), (x) => 3 * x < 2 * M && 4 * x !== M && 3 * x !== M && 2 * x !== M), x = (M + c) / 2, benef = Math.random() < 0.35, B = ar((M - c) ** 2 / (4 * M));
const k = ar(1 / M), facteur = `1 - ${dec(k)}x`;
return exo({
title: 'Fixer le prix qui rapporte le plus', skill: 'Étudier une espérance qui dépend d\'un paramètre',
statement: `Fabriquer ${obj} coûte $${c}$ € à une artisane. Elle le vend $x$ euros, avec $${c} \\leqslant x \\leqslant ${M}$, et le fabrique seulement quand un visiteur l'achète. Elle estime qu'un visiteur l'achète avec la probabilité $${facteur}$. On note $B$ le bénéfice réalisé avec un visiteur, en euros.\n\n${benef ? `Quelle est la plus grande valeur possible de $E(B)$ ? *Arrondir au centime si nécessaire.*` : 'Pour quel prix $x$ l\'espérance $E(B)$ est-elle maximale ?'}`.replace(/une affiche(.*?)Elle le vend(.*?)et le fabrique(.*?)l'achète\. Elle/s, (z, u, v, w) => `une affiche${u}Elle la vend${v}et la fabrique${w}l'achète. Elle`).replace(/une lampe en bois(.*?)Elle le vend(.*?)et le fabrique/s, (z, u, v) => `une lampe en bois${u}Elle la vend${v}et la fabrique`), answer: benef ? rep(Math.round(B * 100) / 100) : rep(x),
hint1: 'Quelles sont les deux valeurs possibles de $B$, et avec quelles probabilités ?', hint2: `$E(B) = (x - ${c})(${facteur})$. C'est un trinôme : où est son maximum ?`,
solution: `Si le visiteur achète, $B = x - ${c}$ ; sinon, $B = 0$. Donc :\n\n$E(B) = (x - ${c})(${facteur})$\n\nCe trinôme a pour racines $${c}$ et $${M}$, et son coefficient de $x^2$ est négatif. Il est donc maximal au milieu des racines : $x = \\dfrac{${c} + ${M}}{2} = ${dec(x)}$ €.\n\nLe bénéfice moyen vaut alors $${dec(x - c)} \\times ${dec(1 - x / M)} ${Math.round(B * 100) / 100 === B ? '=' : '\\approx'} ${dec(Math.round(B * 100) / 100)}$ € par visiteur.${benef ? '' : `\n\nLe prix cherché est $${dec(x)}$ €.`}`,
fautes: benef ? [{ a: rep(x), m: 'C\'est le prix qui convient. On demande l\'espérance du bénéfice obtenue avec ce prix.' }, { a: rep(x - c), m: 'C\'est le bénéfice quand le visiteur achète. Il faut tenir compte de la probabilité qu\'il achète.' }, { a: rep(M / 4), m: 'Tu as peut-être oublié de retirer le coût de fabrication du prix de vente.' }]
: [{ a: rep(M / 2), m: 'Ce prix rend maximale la somme encaissée. Le bénéfice tient compte aussi du coût de fabrication.' }, { a: rep((M - c) / 2), m: 'Le maximum est au milieu des deux racines. Pour trouver un milieu, on additionne les deux nombres, puis on divise par $2$.' }, { a: String(M), m: 'À ce prix, la probabilité de vendre est nulle.' }, { a: String(c), m: 'À ce prix, le bénéfice est nul à chaque vente.' }]
});
},
() => {
const [f, n, k] = cherche(() => [tire([4, 6, 8, 10, 12], 2), [rnd(1, 4), rnd(1, 3)], pick([1, 1, 2, 0.5, 3])], ([[u, w], [a, b], e]) => a + b > 2 && e * (u + w + 2) !== a * (u + 1) + b * (w + 1)), m = f.map((x) => (x + 1) / 2), S = n[0] * m[0] + n[1] * m[1], R = ar(k * S), de = (i) => `$${n[i]}$ ${pl(n[i], 'dé équilibré', 'dés équilibrés')} à $${f[i]}$ faces`, rec = { 1: 'la somme', 2: 'le double de la somme', 0.5: 'la moitié de la somme', 3: 'le triple de la somme' }[k];
const mise = Math.random() < 0.6, z = cherche(() => Math.round(R) + pick([-3, -2, -1, 1, 2, 3]), (t) => t > 0 && t !== R && 2 * t !== R);
const err = [{ v: k * (n[0] * f[0] + n[1] * f[1]) / 2, m: `La moyenne des nombres de $1$ à $${f[0]}$ n'est pas $${dec(f[0] / 2)}$. Calcule-la en les additionnant tous, et de même pour l'autre sorte de dé.` }, { v: k * (m[0] + m[1]), m: 'Tu as compté un seul dé de chaque sorte. Chaque dé ajoute sa propre espérance.' }, { v: S, m: `C'est l'espérance de la somme des dés. Relis ce que reçoit le joueur.` }, { v: k * (n[0] * f[0] + n[1] * f[1]), m: 'C\'est la plus grande somme possible. On cherche une moyenne.' }].filter((e) => ar(e.v) !== R);
return exo({
title: 'Espérance d\'une somme de dés', skill: 'Utiliser la linéarité de l\'espérance',
statement: `Les faces d'un dé à $n$ faces sont numérotées de $1$ à $n$. On lance ${de(0)} et ${de(1)}. On reçoit, en euros, ${rec} des nombres obtenus.\n\n${mise ? 'Quelle mise, en euros, rend ce jeu équitable ?' : `La mise est de $${z}$ €. Calculer l'espérance du gain algébrique, en euros.`}`, answer: dr(mise ? R : R - z),
hint1: 'Inutile de chercher la loi de la somme : utilise l\'espérance de chaque dé.', hint2: `Pour un dé à $${f[0]}$ faces, l'espérance est la moyenne des nombres de $1$ à $${f[0]}$, soit $${dec(m[0])}$.`,
solution: `L'espérance d'un dé à $${f[0]}$ faces est $${dec(m[0])}$, et celle d'un dé à $${f[1]}$ faces est $${dec(m[1])}$ : ce sont les moyennes de leurs numéros.\n\nPar linéarité, la somme a pour espérance $${n.map((x, i) => (x === 1 ? '' : `${x} \\times `) + dec(m[i])).join(' + ')} = ${dec(S)}$.${k === 1 ? '' : `\n\nLe joueur reçoit donc en moyenne $${dec(k)} \\times ${dec(S)} = ${dec(R)}$ €.`}\n\n${mise ? `Le jeu est équitable avec une mise de $${dec(R)}$ €.` : `L'espérance du gain algébrique est $${dec(R)} - ${z} = ${dec(R - z)}$ : le jeu est ${R > z ? 'favorable' : 'défavorable'} au joueur.`}`,
fautes: (mise ? [] : [{ a: dr(R), m: 'C\'est l\'espérance de la somme reçue. Il reste à tenir compte de la mise.' }, { a: dr(z - R), m: 'Tu as calculé la mise moins la somme reçue. Le gain algébrique du joueur est la somme reçue moins la mise.' }]).concat(err.map((e) => ({ a: dr(mise ? e.v : e.v - z), m: e.m })))
});
},
() => {
const t = rnd(0, 2), p = pick([0.6, 0.7, 0.8, 0.9]), q = ar(1 - p), H = p2();
function p2() { return cherche(() => [pick([0.3, 0.4, 0.6, 0.7]), rnd(3, 8), pick([10, 12, 15, 20])], ([u, g, h]) => h > g + 1 && u !== p); }
const [u, g, h] = H, sujet = [
`Une basketteuse tire un premier lancer franc. Si elle le réussit, elle marque $1$ point et a droit à un second lancer, qui vaut aussi $1$ point. Sinon, elle s'arrête. Elle réussit chaque lancer avec la probabilité $${dec(p)}$, et les lancers sont indépendants. On note $X$ le nombre de points marqués.`,
`Pour joindre un service, on appelle au plus $3$ fois, et on s'arrête dès que quelqu'un répond. À chaque appel, quelqu'un répond avec la probabilité $${dec(p)}$, et les appels sont indépendants. On note $X$ le nombre d'appels passés.`,
`Dans un jeu télévisé, un candidat qui échoue à la première épreuve ne reçoit rien. S'il la réussit, il passe la seconde : il reçoit $${h}$ € s'il la réussit aussi, et $${g}$ € sinon. Il réussit la première épreuve avec la probabilité $${dec(p)}$, puis la seconde avec la probabilité $${dec(u)}$. On note $X$ la somme reçue, en euros.`][t];
const loi = [[[0, q], [1, ar(p * q)], [2, ar(p * p)]], [[1, p], [2, ar(q * p)], [3, ar(q * q)]], [[0, q], [g, ar(p * (1 - u))], [h, ar(p * u)]]][t], E = esp(loi);
const A = [arbre([{ nom: 'R', p: t2(p), suites: [{ nom: 'R', p: t2(p) }, { nom: '!R', p: t2(q) }] }, { nom: '!R', p: t2(q) }]), '', arbre([{ nom: 'R', p: t2(p), suites: [{ nom: 'S', p: t2(u) }, { nom: '!S', p: t2(1 - u) }] }, { nom: '!R', p: t2(q) }])][t];
const detail = [`$P(X = 0) = ${dec(q)}$\n\n$P(X = 1) = ${dec(p)} \\times ${dec(q)} = ${dec(p * q)}$\n\n$P(X = 2) = ${dec(p)}^2 = ${dec(p * p)}$`, `$P(X = 1) = ${dec(p)}$ et $P(X = 2) = ${dec(q)} \\times ${dec(p)} = ${dec(p * q)}$. Le troisième appel est passé dès que les deux premiers échouent : $P(X = 3) = ${dec(q)}^2 = ${dec(q * q)}$.`, `$P(X = 0) = ${dec(q)}$\n\n$P(X = ${g}) = ${dec(p)} \\times ${dec(1 - u)} = ${dec(p * (1 - u))}$\n\n$P(X = ${h}) = ${dec(p)} \\times ${dec(u)} = ${dec(p * u)}$`][t];
const err = [[[2 * p, 'Tu as compté deux lancers à chaque fois. Le second n\'a lieu que si le premier est réussi.'], [p * p, 'C\'est la probabilité de marquer deux points. L\'espérance additionne toutes les valeurs, multipliées par leurs probabilités.'], [2 * p * p, 'Tu as oublié le cas où elle marque un seul point.'], [p + 2 * p * p, 'La probabilité de marquer exactement $1$ point tient compte de l\'échec au second lancer.']],
[[p + 2 * q * p + 3 * q * q * p, 'Tu as oublié un cas : le troisième appel est passé même si personne ne répond.'], [p + 2 * q * p, 'Tu as oublié le cas où l\'on passe trois appels.'], [2, 'Les trois valeurs de $X$ n\'ont pas la même probabilité.'], [p + 2 * p + 3 * p, 'Un deuxième appel n\'a lieu que si le premier a échoué : sa probabilité tient compte de cet échec.']],
[[u * h + (1 - u) * g, 'Tu as fait comme si la première épreuve était toujours réussie.'], [p * u * h, 'Tu as oublié le cas où le candidat échoue à la seconde épreuve.'], [p * g + p * u * h, 'La somme la plus petite n\'est reçue que si la seconde épreuve est ratée : cette condition a aussi une probabilité.'], [(g + h) / 3, 'Les trois sommes possibles n\'ont pas la même probabilité.']]][t].filter(([x]) => ar(x) !== E);
return exo({
title: 'Jeu en deux étapes', skill: 'Déterminer une loi avec un arbre, puis calculer une espérance',
statement: `${sujet}\n\nCalculer $E(X)$.${DECIMAL}`, answer: dr(E),
hint1: 'Quelles valeurs $X$ peut-elle prendre ? Dessine un arbre et note la valeur de $X$ au bout de chaque chemin.', hint2: ['La seconde étape n\'existe que d\'un côté de l\'arbre.', 'Un deuxième appel n\'a lieu qu\'après un échec.', 'La seconde étape n\'existe que d\'un côté de l\'arbre.'][t] + ' Le long d\'un chemin, on multiplie les probabilités.',
solution: `${t === 1 ? 'On donne d\'abord la loi de $X$.' : `On note $R$ la réussite de la première étape${t === 0 ? ', puis de la seconde' : ' et $S$ celle de la seconde'}.${A}`}\n\n${detail}\n\n${t === 1 ? '' : 'La valeur $0$ donne un produit nul. '}On obtient :\n\n$E(X) = ${loi.filter(([x]) => x).map(([x, y]) => `${x} \\times ${dec(y)}`).join(' + ')} = ${dec(E)}$\n\n${['En moyenne, elle marque', 'En moyenne, on passe', 'En moyenne, le candidat reçoit'][t]} $${dec(E)}$ ${['point', 'appel', '€'][t]}${t < 2 && E >= 2 ? 's' : ''}${t === 2 ? '' : ' par série'}.`,
fautes: err.map(([x, m]) => ({ a: dr(x), m }))
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1S2"] = "b1e55b";
