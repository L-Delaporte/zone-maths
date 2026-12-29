// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xTX5adj(tier) {
const s = this.randInt(4, 5); let M; let E;
do {
M = Array.from({ length: s }, () => Array(s).fill(0));
for (let i = 0; i < s; i++) for (let j = i + 1; j < s; j++) if (Math.random() < 0.5) { M[i][j] = 1; M[j][i] = 1; }
E = M.reduce((t, r) => t + r.reduce((u, x) => u + x, 0), 0) / 2;
} while (E < 3);
const L = ['A', 'B', 'C', 'D', 'E'].slice(0, s);
const ask = this.randInt(0, 1); const v = this.randInt(0, s - 1);
const deg = M[v].reduce((t, x) => t + x, 0);
const degs = M.map((r) => r.reduce((t, x) => t + x, 0));
return this.makeExact('TX5', tier, 'Graphe et matrice d\'adjacence',
'Lire une matrice d\'adjacence',
`Un graphe non orienté, de sommets ${L.map((x) => `$${x}$`).join(', ')} (dans cet ordre), a pour matrice d'adjacence $M = ${this._TGSX_mat(M)}$. ${ask === 0 ? 'Combien ce graphe a-t-il d\'arêtes ?' : `Quel est le degré du sommet $${L[v]}$ ?`}`,
String(ask === 0 ? E : deg),
'Le coefficient de la ligne $i$ et de la colonne $j$ vaut $1$ si les sommets $i$ et $j$ sont adjacents, $0$ sinon.',
ask === 0 ? 'Chaque arête apparaît deux fois dans la matrice (elle est symétrique) : additionne tous les coefficients et divise par $2$.' : `Le degré de $${L[v]}$ est le nombre de $1$ sur sa ligne.`,
ask === 0 ? `La somme des coefficients vaut $${degs.filter((x) => x > 0).join(' + ')} = ${2 * E}$ ; chaque arête est comptée deux fois, donc le graphe a $${E}$ arêtes.` : `La ligne de $${L[v]}$ est $(${M[v].join(' ; ')})$ : la somme de ses coefficients est $${deg}$, donc $${L[v]}$ est de degré $${deg}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_xTX5rec(tier) {
let A;
do { A = [[this.randInt(-2, 3), this.randInt(-2, 3)], [this.randInt(-2, 3), this.randInt(-2, 3)]]; } while (A.flat().filter((x) => x !== 0).length < 3);
const C = [this.randInt(-3, 3), this.randInt(-3, 3)]; const U0 = [this.randInt(-3, 3), this.randInt(-3, 3)];
const step = (U) => [A[0][0] * U[0] + A[0][1] * U[1] + C[0], A[1][0] * U[0] + A[1][1] * U[1] + C[1]];
const U1 = step(U0); const U2 = step(U1);
const col = (U) => `\\begin{pmatrix} ${U[0]} \\\\ ${U[1]} \\end{pmatrix}`;
const P = (x) => this.paren(x);
const line = (U, i) => [A[i][0] ? `${P(A[i][0])} \\times ${P(U[0])}` : '', A[i][1] ? `${P(A[i][1])} \\times ${P(U[1])}` : '', C[i] ? P(C[i]) : ''].filter(Boolean).join(' + ') || '0';
return this.makeExact('TX5', tier, 'Suite de matrices $U_{n+1} = AU_n + C$',
'Calculer les termes d\'une suite de matrices colonnes',
`On considère $A = ${this._TGSX_mat(A)}$, $C = ${col(C)}$ et la suite de matrices colonnes définie par $U_0 = ${col(U0)}$ et $U_{n+1} = AU_n + C$. Calculer $U_2$.`,
`(${U2[0]};${U2[1]})`,
'Calcule d\'abord $U_1 = AU_0 + C$ (produit ligne par colonne), puis $U_2 = AU_1 + C$.',
`$U_1 = ${col(U1)}$.`,
`$U_1 = AU_0 + C = \\begin{pmatrix} ${line(U0, 0)} \\\\ ${line(U0, 1)} \\end{pmatrix} = ${col(U1)}$, puis $U_2 = AU_1 + C = \\begin{pmatrix} ${line(U1, 0)} \\\\ ${line(U1, 1)} \\end{pmatrix} = ${col(U2)}$.`,
{ instruction: 'Saisir les coefficients de $U_2$ de haut en bas, sous la forme (x;y).' });
},
_xTX5p2(tier) {
const a = this.randInt(1, 9); const b = this.randInt(1, 9);
const T = [[10 - a, a], [b, 10 - b]];
const i = this.randInt(0, 1); const j = this.randInt(0, 1);
const S = ['A', 'B'];
if (a + b === 10) return this._xTX5p2(tier);
const v = T[i][0] * T[0][j] + T[i][1] * T[1][j];
const d = (x) => this.dec(x / 10);
return this.makeExact('TX5', tier, 'Probabilité après deux transitions',
'Calculer un coefficient de $P^2$ pour une chaîne de Markov',
`Une chaîne de Markov à deux états $A$ et $B$ (dans cet ordre) a pour matrice de transition $P = \\begin{pmatrix} ${d(T[0][0])} & ${d(T[0][1])} \\\\ ${d(T[1][0])} & ${d(T[1][1])} \\end{pmatrix}$. Le système est dans l'état $${S[i]}$. Quelle est la probabilité qu'il soit dans l'état $${S[j]}$ après exactement deux transitions ?`,
this._xd(v / 100),
'La probabilité de passer de l\'état $i$ à l\'état $j$ en deux transitions est le coefficient $(i, j)$ de $P^2$ : additionne les probabilités des chemins de longueur 2.',
`Les chemins possibles sont $${S[i]} \\to A \\to ${S[j]}$ et $${S[i]} \\to B \\to ${S[j]}$.`,
`On additionne les deux chemins $${S[i]} \\to A \\to ${S[j]}$ et $${S[i]} \\to B \\to ${S[j]}$ (coefficient $(${i + 1}, ${j + 1})$ de $P^2$) : $${d(T[i][0])} \\times ${d(T[0][j])} + ${d(T[i][1])} \\times ${d(T[1][j])} = ${this.dec(T[i][0] * T[0][j] / 100)} + ${this.dec(T[i][1] * T[1][j] / 100)} = ${this.dec(v / 100)}$.`,
{ instruction: this._XDEC });
},
_TGSX_mat(M) {
return `\\begin{pmatrix} ${M.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
},
_TGSX_sp(pairs) {
let out = '';
for (const [x, y] of pairs) {
if (x === 0 || y === 0) continue;
const t = `${Math.abs(x)} \\times ${this.paren(y)}`;
out += out ? (x < 0 ? ' - ' : ' + ') + t : (x < 0 ? '-' : '') + t;
}
return out || '0';
},
_TX5_trois(tier) {
const M = (A) => this._TGSX_mat(A);
const d = (x) => this.dec(x / 10);
const ctx = (P) => `Une chaîne de Markov à trois états $A$, $B$ et $C$ a pour matrice de transition $P = ${M(P.map((l) => l.map(d)))}$ (états rangés dans l'ordre $A$, $B$, $C$).`;
if (tier === 3) {
const ligne = () => { const a = this.randInt(1, 8); const b = this.randInt(0, 9 - a); const c = 10 - a - b; return this.randChoice([[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]]); };
const P = [ligne(), ligne(), ligne()];
let p0;
do { const x = this.randInt(0, 10); const y = this.randInt(0, 10 - x); p0 = [x, y, 10 - x - y]; } while (Math.max(...p0) === 10);
const pi1 = [0, 1, 2].map((j) => p0.reduce((s, x, i) => s + x * P[i][j], 0));
const D = (u) => this.dec(u / 100);
const R3 = (v) => `$\\pi_1 = (${D(v[0])} ; ${D(v[1])} ; ${D(v[2])})$`;
const col = [0, 1, 2].map((i) => P[i].reduce((s, x, j) => s + x * p0[j], 0));
const iM = pi1.indexOf(Math.max(...pi1));
const decale = (k) => pi1.map((u, i) => (i === iM ? u - 10 : i === k ? u + 10 : u));
const autres = [0, 1, 2].filter((i) => i !== iM);
const terme = (j) => [0, 1, 2].map((i) => `${d(p0[i])} \\times ${d(P[i][j])}`).join(' + ');
return this.makeMcq('TX5', 3, 'Évolution d\'une chaîne de Markov à trois états',
"Calculer $\\pi_1 = \\pi_0 P$",
`${ctx(P)} La distribution initiale est $\\pi_0 = (${d(p0[0])} ; ${d(p0[1])} ; ${d(p0[2])})$. Déterminer la distribution $\\pi_1$ après une étape.`,
R3(pi1),
[R3(col), R3([pi1[1], pi1[0], pi1[2]]), R3([pi1[2], pi1[1], pi1[0]]), R3(decale(autres[0])), R3(decale(autres[1]))].filter((s) => s !== R3(pi1)),
'On multiplie la matrice ligne $\\pi_0$ par chaque colonne de $P$ : $\\pi_1 = \\pi_0 P$.',
`La première composante s'écrit $\\pi_1(A) = ${terme(0)}$ ; procède de même pour $B$ et $C$.`,
`$\\pi_1 = \\pi_0 P$ : $\\pi_1(A) = ${terme(0)} = ${D(pi1[0])}$, $\\pi_1(B) = ${terme(1)} = ${D(pi1[1])}$ et $\\pi_1(C) = ${terme(2)} = ${D(pi1[2])}$.`
);
}
let a1; let a2; let a3; let b1; let b2; let b3; let c2; let c3; let xb; let yb; let zb; let g; let S;
do {
a1 = this.randInt(1, 8); a3 = this.randInt(0, 9 - a1); a2 = 10 - a1 - a3;
b1 = this.randInt(1, 8); b3 = this.randInt(1, 9 - b1); b2 = 10 - b1 - b3;
c2 = this.randInt(1, 9); c3 = 10 - c2;
xb = b1 * c2; yb = (10 - a1) * c2; zb = a3 * b1 + b3 * (10 - a1);
g = this.gcd(this.gcd(xb, yb), zb);
S = (xb + yb + zb) / g;
} while (S > 30 || xb === yb || xb === zb || yb === zb);
const P = [[a1, a2, a3], [b1, b2, b3], [0, c2, c3]];
const pS = xb + yb + zb;
const [px, py, pz] = [xb, yb, zb].map((v) => this.frac(v, pS));
const R3 = (u, v, w) => `$\\pi = \\left(${u} ; ${v} ; ${w}\\right)$`;
const K = this.frac(yb, xb); const Z = this.frac(zb, xb); const T = this.frac(pS, xb);
const cx = (f) => (f === '1' ? 'x' : `${f}x`);
const axTerm = a3 ? `${d(a3)}x + ` : '';
return this.makeMcq('TX5', 4, 'Distribution invariante d\'une chaîne de Markov à trois états',
'Résoudre $\\pi P = \\pi$ avec $x + y + z = 1$',
`${ctx(P)} Déterminer la distribution invariante $\\pi = (x ; y ; z)$, c'est-à-dire la loi vérifiant $\\pi P = \\pi$ et $x + y + z = 1$.`,
R3(px, py, pz),
[R3(pz, py, px), R3(py, px, pz), R3(px, pz, py), R3('\\frac{1}{3}', '\\frac{1}{3}', '\\frac{1}{3}')],
'Écris l\'égalité $\\pi P = \\pi$ coordonnée par coordonnée, puis utilise $x + y + z = 1$.',
`La première coordonnée donne $${d(a1)}x + ${d(b1)}y = x$ : exprime $y$ en fonction de $x$.`,
`$\\pi P = \\pi$ donne, sur la première coordonnée, $${d(a1)}x + ${d(b1)}y = x$, soit $${d(b1)}y = ${d(10 - a1)}x$, donc $y = ${cx(K)}$. Sur la troisième coordonnée, $${axTerm}${d(b3)}y + ${d(c3)}z = z$, soit $${d(c2)}z = ${axTerm}${d(b3)}y$, donc, en remplaçant $y$, $z = ${cx(Z)}$ (la deuxième coordonnée, conséquence des deux autres, n'apporte rien de plus). Avec $x + y + z = 1$ : $${cx(T)} = 1$, d'où $x = ${px}$, $y = ${py}$ et $z = ${pz}$. Donc ${R3(px, py, pz)}.`
);
},
gen_TX5(tier) {
const xq = this._lyX('TX5', tier, [2, 3, 2, 2][tier - 1]); if (xq) return xq;
const M = (A) => this._TGSX_mat(A);
const mul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
const rnd = () => [[this.randInt(-3, 4), this.randInt(-3, 4)], [this.randInt(-3, 4), this.randInt(-3, 4)]];
const MI = 'Saisir les coefficients ligne par ligne : (a ; b ; c ; d) pour la matrice $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$.';
if (tier === 1) {
if (Math.random() < 0.4) {
const A = rnd(); const B = rnd();
const al = this.randChoice([-3, -2, 2, 3]); const be = this.randChoice([-2, -1, 1, 2, 3]);
const R = A.map((r, i) => r.map((x, j) => al * x + be * B[i][j]));
const ex = this.poly([[al, 'A'], [be, 'B']]);
const pR = M(R);
const cands = [A.map((r, i) => r.map((x, j) => al * x - be * B[i][j])), A.map((r, i) => r.map((x, j) => al * x + B[i][j])), A.map((r, i) => r.map((x, j) => x + be * B[i][j])), R.map((r, i) => r.map((x, j) => (i === 0 && j === 0 ? x + 1 : x)))]
.map(M).filter((x, i, arr) => x !== pR && arr.indexOf(x) === i).map((x) => `$${ex} = ${x}$`);
return this._Tx(this.makeMcq('TX5', 1, 'Combinaison linéaire de matrices',
'Additionner des matrices et les multiplier par un réel',
`On donne $A = ${M(A)}$ et $B = ${M(B)}$. Calculer $${ex}$.`,
`$${ex} = ${pR}$`, cands,
'On calcule coefficient par coefficient.',
`Le coefficient en position $(1, 1)$ vaut $${this._TGSX_sp([[al, A[0][0]], [be, B[0][0]]])}$.`,
`Chaque coefficient de $${ex}$ s'obtient à partir des coefficients de même position : $${ex} = ${pR}$.`
), [R[0][0], R[0][1], R[1][0], R[1][1]], MI);
}
const A = rnd(); const B = rnd();
const AB = mul(A, B); const BA = mul(B, A);
const had = A.map((r, i) => r.map((x, j) => x * B[i][j]));
const tw = [[AB[0][0], AB[1][0]], [AB[0][1], AB[1][1]]];
const pAB = M(AB);
const cands = [M(BA), M(had), M(tw), M([[AB[0][0] + 1, AB[0][1]], [AB[1][0], AB[1][1]]])].filter((x) => x !== pAB).map((x) => `$AB = ${x}$`);
return this._Tx(this.makeMcq('TX5', 1, 'Produit de deux matrices carrées d\'ordre 2',
"Multiplier ligne par colonne",
`On donne $A = ${M(A)}$ et $B = ${M(B)}$. Calculer $AB$.`,
`$AB = ${pAB}$`, cands,
"Le coefficient $(AB)_{i,j}$ est le produit de la ligne $i$ de $A$ par la colonne $j$ de $B$.",
"Le coefficient en haut à gauche utilise la première ligne de $A$ et la première colonne de $B$ : multiplie deux à deux, puis additionne.",
`$(AB)_{1,1} = ${this._TGSX_sp([[A[0][0], B[0][0]], [A[0][1], B[1][0]]]) === '0' ? '0' : `${this._TGSX_sp([[A[0][0], B[0][0]], [A[0][1], B[1][0]]])} = ${AB[0][0]}`}$${this._TGSX_sp([[A[0][0], B[0][0]], [A[0][1], B[1][0]]]) === '0' ? ' (chacun des deux produits contient un facteur nul)' : ''}, et de même pour les autres coefficients : $AB = ${pAB}$.`
), [AB[0][0], AB[0][1], AB[1][0], AB[1][1]], MI);
}
if (tier === 2) {
const r2 = Math.random();
if (r2 < 0.3) {
let G;
const but = this.randInt(0, 3), i = this.randInt(0, 2), j = this.randInt(0, 2);
let n;
do {
G = [0, 1, 2].map(() => [0, 1, 2].map(() => (Math.random() < 0.6 ? 1 : 0)));
n = [0, 1, 2].reduce((s, k) => s + G[i][k] * G[k][j], 0);
} while (n !== but || G.flat().reduce((s, x) => s + x, 0) < 4);
const M3 = (X) => `\\begin{pmatrix} ${X.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
const via = [0, 1, 2].filter((k) => G[i][k] && G[k][j]).map((k) => `$${i + 1} \\to ${k + 1} \\to ${j + 1}$`);
return this.makeMcq('TX5', 2, 'Chemins de longueur 2 dans un graphe',
'Interpréter les coefficients de $M^2$ pour une matrice d\'adjacence',
`Un graphe orienté de sommets $1$, $2$, $3$ a pour matrice d'adjacence $M = ${M3(G)}$ (le coefficient $(i, j)$ vaut $1$ s'il existe une arête de $i$ vers $j$). Combien existe-t-il de chemins de longueur $2$ allant du sommet $${i + 1}$ au sommet $${j + 1}$ ?`,
`$${n}$`,
[n + 1, G[i][j], n + 2, n === 0 ? 3 : n - 1].filter((x, k, arr) => x !== n && arr.indexOf(x) === k).map((x) => `$${x}$`),
'Le nombre de chemins de longueur $2$ de $i$ vers $j$ est le coefficient $(i, j)$ de $M^2$.',
`Calcule le produit de la ligne $${i + 1}$ de $M$ par la colonne $${j + 1}$ de $M$.`,
`Le coefficient $(${i + 1}, ${j + 1})$ de $M^2$ vaut $${G[i].map((x, k) => `${x} \\times ${G[k][j]}`).join(' + ')} = ${n}$. ${n ? `Les chemins sont : ${via.join(', ')}.` : 'Aucun sommet intermédiaire ne convient.'}`
);
}
if (r2 < 0.65) {
let A; let det;
do { A = rnd(); det = A[0][0] * A[1][1] - A[0][1] * A[1][0]; } while (det === 0 || Math.abs(det) > 6);
const adj = [[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]];
const pre = (dd) => (dd === 1 ? '' : dd === -1 ? '-' : (dd < 0 ? '-' : '') + `\\frac{1}{${Math.abs(dd)}}`);
const ans = `$A^{-1} = ${pre(det)}${M(adj)}$`;
const cands = [`$A^{-1} = ${pre(-det)}${M(adj)}$`, `$A^{-1} = ${pre(det)}${M([[A[1][1], A[0][1]], [A[1][0], A[0][0]]])}$`, `$A^{-1} = ${pre(det)}${M([[A[0][0], -A[0][1]], [-A[1][0], A[1][1]]])}$`, `$A^{-1} = ${pre(det === 1 ? 2 : 1)}${M(adj)}$`].filter((x) => x !== ans);
return this._Tx(this.makeMcq('TX5', 2, 'Inverse d\'une matrice carrée d\'ordre 2',
"Utiliser $\\det(A) = ad - bc$ et $A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$",
`On donne $A = ${M(A)}$. Justifier que $A$ est inversible et déterminer $A^{-1}$.`,
ans, cands,
"$A$ est inversible si et seulement si $\\det(A) = ad - bc \\neq 0$.",
"On échange les coefficients diagonaux et on change le signe des deux autres.",
`$\\det(A) = ${this._TGSX_sp([[A[0][0], A[1][1]], [-A[0][1], A[1][0]]])} = ${det} \\neq 0$, donc $A$ est inversible et ${ans.slice(1, -1).replace(/^/, '$')}$.`
), adj.flat().map((x) => this._Tq(x, det)), MI.replace('Saisir les coefficients', 'Saisir les coefficients de $A^{-1}$ (entiers ou fractions)'));
}
let b; let c; let d; let m;
do { b = this.randNonZero(-5, 5); c = this.randNonZero(-5, 5); d = this.randChoice([-3, -2, -1, 1, 2, 3]); } while ((b * c) % d !== 0);
m = (b * c) / d;
return this.makeMcq('TX5', 2, 'Matrice non inversible',
"Résoudre $\\det(A) = 0$",
`Pour quelle valeur du réel $m$ la matrice $A = ${M([['m', b], [c, d]])}$ n'est-elle pas inversible ?`,
`$m = ${m}$`,
[`$m = ${-m}$`, `$m = ${b + c - d}$`, `$m = ${b * c * d}$`, `$m = ${m + 1}$`],
"$A$ n'est pas inversible si et seulement si $\\det(A) = 0$.",
`$\\det(A) = ${this.poly([[d, 'm'], [-b * c, '']])}$.`,
`$\\det(A) = ${this.coefStr(d, 'm')} - ${this.paren(b)} \\times ${this.paren(c)} = ${this.poly([[d, 'm'], [-b * c, '']])}$, qui s'annule pour $m = ${m}$.`
);
}
if (tier >= 3 && Math.random() < 0.4) return this._TX5_trois(tier);
let a; let b;
do { a = this.randInt(1, 9); b = this.randInt(1, 9); } while (a === b);
if (a + b === 10) return this.gen_TX5(tier);
const P = [[this.dec((10 - a) / 10), this.dec(a / 10)], [this.dec(b / 10), this.dec((10 - b) / 10)]];
const ctx = `Une chaîne de Markov à deux états $A$ et $B$ a pour matrice de transition $P = ${M(P)}$ (l'état $A$ correspond à la première ligne).`;
if (tier === 3) {
const x = this.randInt(1, 9);
const p1 = (x * (10 - a) + (10 - x) * b);
const D = (c) => this.dec(c / 100);
const R = (u) => `$\\pi_1 = (${D(u)} ; ${D(100 - u)})$`;
const alt = x * (10 - a) + (10 - x) * (10 - b);
return this.makeMcq('TX5', 3, 'Évolution d\'une chaîne de Markov',
"Calculer $\\pi_1 = \\pi_0 P$",
`${ctx} La loi initiale est $\\pi_0 = (${this.dec(x / 10)} ; ${this.dec(1 - x / 10)})$. Déterminer la loi $\\pi_1$ après une étape.`,
R(p1),
[R(x * (10 - a) + (10 - x) * a), R(100 - p1), R(alt <= 100 ? alt : (alt % 100)), R(Math.min(100, p1 + 10))].filter((s) => s !== R(p1)),
"La loi après une étape est le produit du vecteur ligne $\\pi_0$ par la matrice $P$.",
"La première composante est $\\pi_0(A) \\times p_{AA} + \\pi_0(B) \\times p_{BA}$.",
`$\\pi_1 = \\pi_0 P$ : $\\pi_1(A) = ${this.dec(x / 10)} \\times ${P[0][0]} + ${this.dec(1 - x / 10)} \\times ${P[1][0]} = ${D(p1)}$ et $\\pi_1(B) = 1 - ${D(p1)} = ${D(100 - p1)}$.`
);
}
const pa = this.frac(b, a + b); const pb = this.frac(a, a + b);
const R = (u, v) => `$\\pi = \\left(${u} ; ${v}\\right)$`;
return this.makeMcq('TX5', 4, 'Distribution invariante d\'une chaîne de Markov',
"Résoudre $\\pi P = \\pi$ avec $\\pi_1 + \\pi_2 = 1$",
`${ctx} Déterminer la distribution invariante $\\pi = (x ; y)$, c'est-à-dire la loi vérifiant $\\pi P = \\pi$ et $x + y = 1$.`,
R(pa, pb),
[R(pb, pa), R('\\frac{1}{2}', '\\frac{1}{2}'), R(this.frac(10 - a, 20 - a - b), this.frac(10 - b, 20 - a - b)), R(this.frac(a, 10), this.frac(10 - a, 10)), R(this.frac(b, 10), this.frac(10 - b, 10)), R(this.frac(b + 1, a + b + 1), this.frac(a, a + b + 1))].filter((s) => s !== R(pa, pb)),
"L'équation $\\pi P = \\pi$ donne $x = " + `${P[0][0]}x + ${P[1][0]}y$.`,
"Utilise ensuite $y = 1 - x$.",
`$\\pi P = \\pi$ donne $${P[0][1]}x = ${P[1][0]}y$. Avec $x + y = 1$ : $${P[0][1]}x = ${P[1][0]}(1 - x)$, d'où $x = \\frac{${P[1][0]}}{${P[0][1]} + ${P[1][0]}} = ${pa}$ et $y = ${pb}$. Donc ${R(pa, pb)}.`
);
},
_xTX5traj(tier) {
const a = this.randInt(1, 9); const b = this.randInt(1, 9);
const T = [[10 - a, a], [b, 10 - b]];
const S = ['A', 'B'];
if (a + b === 10) return this._xTX5traj(tier);
const path = [this.randInt(0, 1)];
for (let i = 0; i < 3; i++) path.push(this.randInt(0, 1));
const ps = [0, 1, 2].map((i) => T[path[i]][path[i + 1]]);
const v = ps[0] * ps[1] * ps[2];
const d = (x) => this.dec(x / 10);
return this.makeExact('TX5', tier, 'Probabilité d\'une trajectoire donnée',
'Calculer la probabilité d\'une trajectoire d\'une chaîne de Markov',
`Une chaîne de Markov sur les états $A$ et $B$ (dans cet ordre) a pour matrice de transition $P = \\begin{pmatrix} ${d(T[0][0])} & ${d(T[0][1])} \\\\ ${d(T[1][0])} & ${d(T[1][1])} \\end{pmatrix}$. Partant de $${S[path[0]]}$, quelle est la probabilité de la trajectoire $${path.map((x) => S[x]).join(' \\to ')}$ ?`,
this._xd(v / 1000),
'La probabilité d\'une trajectoire, sachant l\'état de départ, est le produit des probabilités des transitions successives (ligne de l\'état de départ, colonne de l\'état d\'arrivée).',
`La première transition $${S[path[0]]} \\to ${S[path[1]]}$ a pour probabilité $${d(ps[0])}$.`,
`On multiplie les probabilités des trois transitions : $${ps.map(d).join(' \\times ')} = ${this.dec(v / 1000)}$.`,
{ instruction: this._XDEC });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TX5: { 1: ['_xTX5adj'], 3: ['_xTX5rec'], 4: ['_xTX5p2', '_xTX5traj'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TX5() {
const M = () => [[rnd(1, 5), rnd(1, 5)], [rnd(1, 5), rnd(1, 5)]], A = M(), B = M(), places = [[0, 0], [0, 1], [1, 0], [1, 1]], k = rnd(0, 3), [i, j] = places[k];
const v = (p, q) => A[p][0] * B[0][q] + A[p][1] * B[1][q], mat = (X) => `\\begin{pmatrix} ${X.map((l) => l.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
const [calcul, z] = pick([[`${A[i][j]} \\times ${B[i][j]}`, A[i][j] * B[i][j]], [`${A[i][0]} \\times ${B[j][0]} + ${A[i][1]} \\times ${B[j][1]}`, A[i][0] * B[j][0] + A[i][1] * B[j][1]]]);
if (z === v(i, j)) return this.erreur_TX5();
return {
type: 'relations', sujet: 'produit de deux matrices', intro: `Soit $A = ${mat(A)}$ et $B = ${mat(B)}$. ${nom()} calcule les quatre coefficients de $AB$.`, fausse: k + 1,
lignes: places.map(([p, q], n) => ({ t: `Ligne $${p + 1}$, colonne $${q + 1}$ : $${n === k ? `${calcul} = ${z}` : `${A[p][0]} \\times ${B[0][q]} + ${A[p][1]} \\times ${B[1][q]} = ${v(p, q)}`}$.`, c: n === k ? `${z} = ${v(p, q)}` : `${A[p][0]}*${B[0][q]}+${A[p][1]}*${B[1][q]} = ${v(p, q)}` })),
pourquoi: 'Chaque coefficient de $AB$ s\'obtient avec une **ligne** entière de $A$ et une **colonne** entière de $B$.',
correction: `Ligne $${i + 1}$, colonne $${j + 1}$ : $${A[i][0]} \\times ${B[0][j]} + ${A[i][1]} \\times ${B[1][j]} = ${v(i, j)}$.`,
demande: `Quel est le coefficient de $AB$ situé ligne $${i + 1}$, colonne $${j + 1}$ ?`, reponse: v(i, j), cible: `${A[i][0]}*${B[0][j]}+${A[i][1]}*${B[1][j]}`,
indice: 'Compare les méthodes employées d\'une ligne à l\'autre.', indice2: 'Pour chaque coefficient, quels nombres de $A$ et quels nombres de $B$ faut-il utiliser ?'
};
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
const ent = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const sg = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const total = (t) => G.roundNum(t.reduce((s, v) => s + v, 0), 8);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const somme = (t) => t.map((v, i) => (i ? sg(v) : nb(v))).join(' ');
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R(w)} ${R(h)}" width="${R(w)}" height="${R(h)}" style="width:100%; max-width:${R(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, r = 3.6, c = INK) => `<circle cx="${R(x)}" cy="${R(y)}" r="${r}" fill="${c}"/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_TX5(tier) {
const mat = (A) => `\\begin{pmatrix} ${A.map((l) => l.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`, NOMS = 'ABCDEFGH';
const produit = (A, B) => A.map((l) => B[0].map((_, j) => total(l.map((v, k) => v * B[k][j]))));
const dessiner = (n, aretes) => {
const c = [130, 112], r = 82, S = suite(n, (k) => { const t = 2 * Math.PI * k / n + (n % 2 ? 0 : Math.PI / n); return [c[0] + r * Math.sin(t), c[1] - r * Math.cos(t), Math.sin(t), Math.cos(t)]; });
return svg(260, 224, `Graphe non orienté. Sommets : ${NOMS.slice(0, n).split('').join(', ')}. Arêtes : ${aretes.map(([i, j]) => NOMS[i] + NOMS[j]).join(', ')}.`,
aretes.map(([i, j]) => L(S[i][0], S[i][1], S[j][0], S[j][1], { c: BLUE, w: 2.4 })).join('') + S.map(([x, y, u, v], k) => dot(x, y, 5) + T(x + 17 * u, y - 17 * v + 5, NOMS[k])).join(''));
};
const composantes = (n, E) => { const c = suite(n); let bouge = true; while (bouge) { bouge = false; E.forEach(([i, j]) => { if (c[i] !== c[j]) { const m = Math.min(c[i], c[j]); c[i] = c[j] = m; bouge = true; } }); } return suite(Math.max(...c) + 1).map((k) => suite(n).filter((i) => c[i] === k)).filter((x) => x.length); };
const graphe = (n, m) => { const T0 = suite(n, (i) => suite(n - i - 1, (j) => [i, i + j + 1])).flat(); let E; do { E = melange(T0).slice(0, m).sort((a, b) => a[0] - b[0] || a[1] - b[1]); } while (composantes(n, E).length > 1); return E; };
const adj = (n, E) => suite(n, (i) => suite(n, (j) => (E.some(([a, b]) => (a === i && b === j) || (a === j && b === i)) ? 1 : 0)));
const voisins = (A, i) => suite(A.length).filter((j) => A[i][j]).map((j) => `$${NOMS[j]}$`);
const enum1 = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}` : l[0]);
const degre = () => {
const n = rnd(4, 6), E = graphe(n, rnd(n, n + 2)), A = adj(n, E), ordre = Math.random() < 0.3, i = rnd(0, n - 1), V = voisins(A, i);
return exo({
title: 'Ordre d\'un graphe, degré d\'un sommet', skill: 'Lire l\'ordre d\'un graphe et le degré d\'un sommet',
statement: `Voici un graphe non orienté :${dessiner(n, E)}${ordre ? 'Quel est l\'ordre de ce graphe ?' : `Quel est le degré du sommet $${NOMS[i]}$ ?`}`, answer: String(ordre ? n : V.length),
hint1: ordre ? 'L\'ordre d\'un graphe ne dépend pas du nombre d\'arêtes.' : 'Le degré se compte en arêtes.', hint2: ordre ? 'L\'ordre est le nombre de sommets.' : `Compte les arêtes dont $${NOMS[i]}$ est une extrémité.`,
solution: ordre ? `L'ordre est le nombre de sommets. Le graphe a pour sommets ${enum1(suite(n, (k) => `$${NOMS[k]}$`))} : son ordre est $${n}$.` : `Le sommet $${NOMS[i]}$ est relié ${V.length > 1 ? 'aux sommets' : 'au sommet'} ${enum1(V)} : son degré est $${V.length}$.`
});
};
const aretes = () => {
const n = rnd(4, 7), E = graphe(n, rnd(n, Math.min(n + 4, n * (n - 1) / 2))), d = adj(n, E).map(total), s = total(d);
return exo({
title: 'Degrés et nombre d\'arêtes', skill: 'Relier la somme des degrés et le nombre d\'arêtes',
statement: `Un graphe non orienté d'ordre $${n}$ a des sommets de degrés ${ligne(d)}.\n\nCombien ce graphe a-t-il d'arêtes ?`, answer: String(s / 2),
hint1: 'Additionne les degrés de tous les sommets.', hint2: 'Une arête a deux extrémités : combien de fois est-elle comptée dans cette somme ?',
solution: `La somme des degrés est $${d.join(' + ')} = ${s}$.\n\nChaque arête a deux extrémités : elle est comptée deux fois. Le graphe a donc $${s} \\div 2 = ${s / 2}$ arêtes.`
});
};
const ligneAdj = () => {
const n = 4, E = graphe(n, rnd(3, 5)), A = adj(n, E), i = rnd(0, 3), V = voisins(A, i);
return exo({
title: 'Matrice d\'adjacence d\'un graphe', skill: 'Écrire une ligne de la matrice d\'adjacence',
statement: `Voici un graphe non orienté :${dessiner(n, E)}On note $M$ sa matrice d'adjacence, les sommets étant rangés dans l'ordre alphabétique. Donner la ligne de $M$ qui correspond au sommet $${NOMS[i]}$.\n\n*Écrire les quatre coefficients entre parenthèses, par exemple (1 ; 1 ; 0 ; 0).*`, answer: `(${A[i].join(' ; ')})`,
hint1: 'Chaque coefficient est le nombre d\'arêtes entre le sommet de la ligne et celui de la colonne.', hint2: 'Les colonnes correspondent, dans l\'ordre, aux sommets $A$, $B$, $C$ et $D$. Un sommet qui n\'est pas relié à lui-même donne un $0$.',
solution: `Le sommet $${NOMS[i]}$ est relié ${V.length > 1 ? 'aux sommets' : 'au sommet'} ${enum1(V)}, et à aucun autre.\n\nOn écrit $1$ dans ${V.length > 1 ? 'ces colonnes' : 'cette colonne'} et $0$ ailleurs. La ligne est $(${A[i].join(' ; ')})$.`
});
};
const complet = () => {
const n = rnd(4, 6), max = n * (n - 1) / 2, E = graphe(n, rnd(n, max - 1)), m = E.length;
return exo({
title: 'Rendre un graphe complet', skill: 'Utiliser la définition d\'un graphe complet',
statement: `Voici un graphe non orienté :${dessiner(n, E)}Combien d'arêtes faut-il ajouter pour que ce graphe soit complet ?`, answer: String(max - m),
hint1: 'Dans un graphe complet, les sommets sont adjacents deux à deux.', hint2: 'Compte les paires de sommets, puis les arêtes déjà tracées.',
solution: `Le graphe a $${n}$ sommets. S'il est complet, chaque sommet est relié aux $${n - 1}$ autres, et il y a $\\dfrac{${n} \\times ${n - 1}}{2} = ${max}$ arêtes.\n\nOn en compte déjà $${m}$ : il en manque $${max} - ${m} = ${max - m}$.`
});
};
const connexe = () => {
const groupes = rnd(2, 5); let n, E, C;
do { n = rnd(groupes > 3 ? 7 : 6, groupes > 3 ? 8 : 7); E = melange(suite(n, (i) => suite(n - i - 1, (j) => [i, i + j + 1])).flat()).slice(0, rnd(3, 6)).sort((a, b) => a[0] - b[0] || a[1] - b[1]); C = composantes(n, E); } while (C.length !== groupes);
return exo({
title: 'Rendre un graphe connexe', skill: 'Utiliser la définition d\'un graphe connexe',
statement: `Voici un graphe non orienté :${dessiner(n, E)}Quel est le nombre minimal d'arêtes à ajouter pour que ce graphe soit connexe ?`, answer: String(C.length - 1),
hint1: 'Dans un graphe connexe, deux sommets quelconques sont reliés par une chaîne.', hint2: 'Regroupe les sommets que l\'on peut relier par une chaîne. Une arête ajoutée permet de réunir deux groupes.',
solution: `On regroupe les sommets reliés par une chaîne : ${C.map((g) => `$\\{${g.map((i) => NOMS[i]).join(' ; ')}\\}$`).join(', ')}. Il y a $${C.length}$ groupes, sans arête de l'un à l'autre : le graphe n'est pas connexe.\n\nUne arête ajoutée réunit au plus deux groupes. Il faut donc $${C.length} - 1 = ${C.length - 1}$ ${C.length > 2 ? 'arêtes' : 'arête'} au minimum, et c'est suffisant.`
});
};
const chaines = () => {
const l = tier === 4 ? 3 : 2; let n, E, A, A2, An, i, j;
if (l === 2) { const but = rnd(0, 4); do { n = but > 3 ? 6 : rnd(5, 6); E = graphe(n, but < 2 ? rnd(n, n + 2) : rnd(n + 2, n + 4)); A = adj(n, E); An = A2 = produit(A, A); [i, j] = melange(suite(n)).slice(0, 2).sort(); } while (An[i][j] !== but || An[i][j] === A[i][j]); } else { const but = rnd(1, 8); do { n = rnd(4, 5); E = graphe(n, rnd(n, n + 2)); A = adj(n, E); A2 = produit(A, A); An = produit(A2, A); [i, j] = melange(suite(n)).slice(0, 2).sort(); } while (An[i][j] !== but || An[i][j] === A2[i][j]); }
const chemins = l === 2 ? suite(n).filter((k) => A[i][k] && A[k][j]).map((k) => [i, k, j]) : suite(n, (k) => suite(n, (m) => [i, k, m, j])).flat().filter((c) => A[c[0]][c[1]] && A[c[1]][c[2]] && A[c[2]][c[3]]);
const X = NOMS[i], Y = NOMS[j], r = An[i][j];
return exo({
title: 'Compter des chaînes dans un graphe', skill: 'Compter des chaînes avec la matrice d\'adjacence',
statement: `Voici un graphe non orienté :${dessiner(n, E)}Combien y a-t-il de chaînes de longueur $${l}$ entre les sommets $${X}$ et $${Y}$ ? Une chaîne peut passer plusieurs fois par le même sommet.`, answer: String(r),
hint1: `La longueur d'une chaîne est son nombre d'arêtes : une chaîne de longueur $${l}$ passe par ${l === 2 ? 'un seul sommet intermédiaire' : 'deux sommets intermédiaires'}.`, hint2: `On peut aussi lire ce nombre dans la puissance $${l}$ de la matrice d'adjacence.`,
solution: `Avec les sommets dans l'ordre alphabétique, la matrice d'adjacence est $M = ${mat(A)}$.\n\n${l === 3 ? `On calcule $M^2 = ${mat(A2)}$, puis $M^3 = ${mat(An)}$.` : `On calcule $M^2 = ${mat(A2)}$.`}\n\nLe coefficient de $M^${l}$ situé sur la ligne de $${X}$ et dans la colonne de $${Y}$ est $${r}$ : il y a $${r}$ ${r > 1 ? 'chaînes' : 'chaîne'} de longueur $${l}$.\n\n${r ? `${r > 1 ? 'Ce sont' : 'C\'est'} ${enum1(chemins.map((c) => `$${c.map((k) => NOMS[k]).join('$–$')}$`))}` : `En effet, aucun sommet n'est voisin à la fois de $${X}$ et de $${Y}$`}.`
});
};
const REP = 'Le plan est muni d\'un repère orthonormé d\'origine $O$. ', ANG = [[1, 2], [1, 3], [1, 4], [1, 6]];
const image = () => {
const A = suite(2, () => suite(2, () => rnd(-4, 5))), x = rnd(-5, 5, [0]), y = rnd(-5, 5, [0]), r = A.map((l) => l[0] * x + l[1] * y);
return exo({
title: 'Image d\'un point par une matrice', skill: 'Calculer l\'image d\'un point par une transformation du plan',
statement: `${REP}Une transformation du plan est représentée par la matrice $A = ${mat(A)}$.\n\nQuelles sont les coordonnées de l'image du point $M(${x} ; ${y})$ ?${COUPLE}`, answer: `(${r.join(' ; ')})`,
hint1: 'Multiplie la matrice $A$ par la matrice colonne formée des coordonnées de $M$.', hint2: 'Chaque coordonnée de l\'image est le produit d\'une ligne de $A$ par cette colonne.',
solution: `Le calcul est $${mat(A)}${mat([[x], [y]])}$.\n\nAbscisse : $${ent(A[0][0])} \\times ${ent(x)} + ${ent(A[0][1])} \\times ${ent(y)} = ${r[0]}$. Ordonnée : $${ent(A[1][0])} \\times ${ent(x)} + ${ent(A[1][1])} \\times ${ent(y)} = ${r[1]}$.\n\nL'image de $M$ a pour coordonnées $(${r.join(' ; ')})$.`
});
};
const reconnaitre = () => {
const k = pick([-4, -3, -2, 2, 3, 4, 5]), CS = { 2: ['0', '1'], 3: ['\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}'], 4: ['\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{2}}{2}'], 6: ['\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}'] }, d = pick([2, 3, 4, 6]), s = pick([1, -1]), [c, si] = CS[d];
const inverse = Math.random() < 0.5, neg = (v) => (v === '0' ? '0' : `-${v}`), rot = (t, q) => `la rotation de centre $O$ et d'angle $${t < 0 ? '-' : ''}\\frac{\\pi}{${q}}$`, hom = (r) => `l'homothétie de centre $O$ et de rapport $${r}$`, SX = 'la symétrie par rapport à l\'axe des abscisses', SY = 'la symétrie par rapport à l\'axe des ordonnées';
const [M, juste, faux, sol] = pick([
[[[c, s > 0 ? neg(si) : si], [s > 0 ? si : neg(si), c]], rot(s, d), [rot(-s, d), d === 4 ? rot(s, 3) : rot(s, { 2: 4, 3: 6, 6: 3 }[d]), SX], `On reconnaît la forme $${mat([['\\cos\\theta', '-\\sin\\theta'], ['\\sin\\theta', '\\cos\\theta']])}$, avec $\\cos\\theta = ${c}$ et $\\sin\\theta = ${s > 0 ? si : neg(si)}$ : $\\theta = ${s < 0 ? '-' : ''}\\frac{\\pi}{${d}}$ convient.`],
[[[k, 0], [0, k]], hom(k), [hom(-k), rot(1, 2), SX], `Le point $(x ; y)$ a pour image $(${k}x ; ${k}y)$ : chaque coordonnée est multipliée par $${k}$.`],
[[[1, 0], [0, -1]], SX, [SY, hom(-1), rot(1, 2)], 'Le point $(x ; y)$ a pour image $(x ; -y)$ : l\'abscisse est conservée, l\'ordonnée change de signe.'],
[[[-1, 0], [0, 1]], SY, [SX, hom(-1), rot(1, 2)], 'Le point $(x ; y)$ a pour image $(-x ; y)$ : l\'ordonnée est conservée, l\'abscisse change de signe.']
].flatMap((x, i) => (i === 0 ? [x, x, x] : i === 1 ? [x, x] : [x])));
const maj = (t) => t[0].toUpperCase() + t.slice(1);
if (inverse) {
const Rm = (t, q) => { const [x, y] = CS[q]; return [[x, t > 0 ? neg(y) : y], [t > 0 ? y : neg(y), x]]; }, Hm = (r) => [[r, 0], [0, r]], Sx = [[1, 0], [0, -1]], Sy = [[-1, 0], [0, 1]];
const [, , choix, pq] = pick([
0, 0, 0,
[0, 0, [Hm(k), [[k, 0], [0, 1]], Hm(-k), [[0, k], [k, 0]]], `Cette homothétie multiplie chaque coordonnée par $${k}$ : le point $(1 ; 0)$ a pour image $(${k} ; 0)$ et le point $(0 ; 1)$ a pour image $(0 ; ${k})$.`],
[0, 0, [Sx, Sy, Hm(-1), [[0, 1], [1, 0]]], 'Cette symétrie conserve l\'abscisse et change le signe de l\'ordonnée : le point $(1 ; 0)$ est sa propre image et le point $(0 ; 1)$ a pour image $(0 ; -1)$.'],
[0, 0, [Sy, Sx, Hm(-1), [[0, 1], [1, 0]]], 'Cette symétrie change le signe de l\'abscisse et conserve l\'ordonnée : le point $(1 ; 0)$ a pour image $(-1 ; 0)$ et le point $(0 ; 1)$ est sa propre image.']
]) || [0, 0, [Rm(s, d), Rm(-s, d), ...(d === 2 ? [[[0, 1], [1, 0]]] : d === 4 ? [[[c, si], [si, c]]] : [Rm(s, { 3: 6, 6: 3 }[d])]), [[c, 0], [0, si]]], `La matrice d'une rotation d'angle $\\theta$ est $${mat([['\\cos\\theta', '-\\sin\\theta'], ['\\sin\\theta', '\\cos\\theta']])}$. Ici, $\\cos\\theta = ${c}$ et $\\sin\\theta = ${s > 0 ? si : neg(si)}$.`];
const nom = choix[0] === Sx ? SX : choix[0] === Sy ? SY : choix[0][0][1] === 0 ? hom(k) : rot(s, d);
return qcm({
title: 'Reconnaître une transformation du plan', skill: 'Associer une matrice à une transformation du plan', statement: `${REP}Quelle matrice représente ${nom} ?`, options: choix.map((x) => `$${mat(x)}$`),
hint1: 'Quelles sont les images des points $(1 ; 0)$ et $(0 ; 1)$ par cette transformation ?', hint2: 'L\'image de $(1 ; 0)$ donne la première colonne de la matrice, celle de $(0 ; 1)$ donne la seconde.', solution: `${pq}\n\nLes colonnes de la matrice sont ces deux images : la matrice est $${mat(choix[0])}$.`.replace(/(matrice d'une rotation[\s\S]*?)Les colonnes de la matrice sont ces deux images : la/, '$1La')
});
}
return qcm({
title: 'Reconnaître une transformation du plan', skill: 'Associer une matrice à une transformation du plan', statement: `${REP}Quelle transformation du plan est représentée par la matrice $A = ${mat(M)}$ ?`, options: [juste, ...faux].map(maj),
hint1: 'Calcule l\'image d\'un point quelconque $(x ; y)$, ou celles des points $(1 ; 0)$ et $(0 ; 1)$.', hint2: 'Compare la première colonne de la matrice avec $(\\cos\\theta ; \\sin\\theta)$, au cas où il s\'agirait d\'une rotation.', solution: `${sol}\n\nLa transformation est ${juste}.`
});
};
const rotation = () => {
const [, d] = pick(ANG.slice(1)), k = rnd(1, 6) * 2, s = pick([1, -1]), axe = pick(['x', 'y']);
const V = { 3: [[1, 1], [1, 3]], 4: [[1, 2], [1, 2]], 6: [[1, 3], [1, 1]] }[d], [cc, ss] = V, m = k / 2;
const t = (sig, [, r]) => (r === 1 ? String(sig * m) : `${sig * m === 1 ? '' : sig * m === -1 ? '-' : sig * m}√${r}`), lt = (x) => x.replace(/√(\d)/, '\\sqrt{$1}');
const [x, y] = axe === 'x' ? [t(1, cc), t(s, ss)] : [t(-s, ss), t(1, cc)], P = axe === 'x' ? [k, 0] : [0, k], tc = (sig, [, r]) => `${sig < 0 ? '-' : ''}${r === 1 ? '\\frac{1}{2}' : `\\frac{\\sqrt{${r}}}{2}`}`;
return exo({
title: 'Image d\'un point par une rotation', skill: 'Utiliser la matrice d\'une rotation de centre $O$',
statement: `${REP}On considère la rotation de centre $O$ et d'angle $${s < 0 ? '-' : ''}\\dfrac{\\pi}{${d}}$.\n\nQuelles sont les coordonnées exactes de l'image du point $M(${P.join(' ; ')})$ ?\n\n*Écrire un couple, par exemple (2 ; -5√7).*`, answer: `(${x} ; ${y})`,
hint1: 'Écris la matrice de la rotation avec les valeurs exactes du cosinus et du sinus de l\'angle.', hint2: `Multiplie cette matrice par la colonne des coordonnées de $M$ : comme l'une d'elles est nulle, une seule colonne de la matrice intervient.`,
solution: `La matrice de la rotation est $A = ${mat([[tc(1, cc), tc(-s, ss)], [tc(s, ss), tc(1, cc)]])}$.\n\nLe point $M$ a une ${axe === 'x' ? 'ordonnée' : 'abscisse'} nulle : on multiplie par $${k}$ la ${axe === 'x' ? 'première' : 'seconde'} colonne de $A$.\n\nL'image de $M$ a pour coordonnées $(${lt(x)} ; ${lt(y)})$.`
});
};
const composer = () => {
const k = pick([-3, -2, 2, 3]), F = melange([
['la rotation de centre $O$ et d\'angle $\\dfrac{\\pi}{2}$', [[0, -1], [1, 0]]], ['la rotation de centre $O$ et d\'angle $-\\dfrac{\\pi}{2}$', [[0, 1], [-1, 0]]],
['la symétrie par rapport à l\'axe des abscisses', [[1, 0], [0, -1]]], [`l'homothétie de centre $O$ et de rapport $${k}$`, [[k, 0], [0, k]]]
]).slice(0, 2), [[n1, A], [n2, B]] = F, C = produit(B, A), x = rnd(-6, 6, [0]), y = rnd(-6, 6, [0, x, -x]), z = (v) => (Object.is(v, -0) ? 0 : v), C0 = C.map((l) => l.map(z)), r = C0.map((l) => z(l[0] * x + l[1] * y)), p = A.map((l) => z(l[0] * x + l[1] * y));
return exo({
title: 'Appliquer deux transformations successives', skill: 'Composer deux transformations du plan à l\'aide de matrices',
statement: `${REP}On applique au point $M(${x} ; ${y})$ ${n1}, puis on applique au point obtenu ${n2}.\n\nQuelles sont les coordonnées du point final ?${COUPLE}`, answer: `(${r.join(' ; ')})`,
hint1: 'Écris la matrice de chacune des deux transformations.', hint2: 'Appliquer la transformation de matrice $A$, puis celle de matrice $B$, revient à appliquer celle de matrice $BA$. On peut aussi calculer les deux images l\'une après l\'autre.',
solution: `La première transformation a pour matrice $A = ${mat(A)}$ et la seconde $B = ${mat(B)}$.\n\nOn applique $A$, puis $B$ : la matrice à utiliser est $BA = ${mat(C0)}$.\n\nLe point final a pour coordonnées $(${r.join(' ; ')})$.\n\nContrôle : l'image de $M$ par la première transformation est $(${p.join(' ; ')})$, qui a bien pour image $(${r.join(' ; ')})$ par la seconde.`
});
};
return tire(tier, { 1: [degre, aretes], 2: [ligneAdj, complet, connexe, image], 3: [chaines, reconnaitre, rotation], 4: [chaines, composer] });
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
const fr = G.atelier.fr;
const par = G.atelier.par;
const plus = G.atelier.plus;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const cercle = G.atelierFigures.cercle;
const ligne = G.atelierFigures.ligne;
const polygone = G.atelierFigures.polygone;
const S3 = [0, 1, 2], NOM = 'ABC';
const mat = (M) => `\\begin{pmatrix} ${M.map((l) => l.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
const fois = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, v, k) => s + v * B[k][j], 0)));
const transp = (A) => A[0].map((_, j) => A.map((l) => l[j]));
const d10 = (x) => nb(x / 10);
const memes = (A, B) => JSON.stringify(A) === JSON.stringify(B);
const uplet = (v) => `(${v.map((x) => (typeof x === 'number' ? rep(Math.round(x * 1e6) / 1e6 + 0) : x)).join(';')})`;
const COUPLE = '\n\n*Écrire un couple, par exemple (2 ; -5).*', FRACS = '\n\n*Entiers ou fractions irréductibles, par exemple (2/5 ; -3).*';
const pointe = (A, B, c) => { const a = Math.atan2(B[1] - A[1], B[0] - A[0]), p = (t) => [B[0] - 10 * Math.cos(a + t), B[1] - 10 * Math.sin(a + t)]; return polygone([B, p(0.42), p(-0.42)], { fond: c, f: 1, c, w: 1 }); };
const oriente = (F, intro) => {
const S = [[40, 165], [136, 60], [232, 165]], O = [136, 125], r = 17, coul = [C.bleu, C.orange, C.vert], loin = (P, Q, d) => Math.hypot(P[0] - Q[0], P[1] - Q[1]) > d;
const suite = (n, f) => Array.from({ length: n + 1 }, (_, k) => f(k / n));
const traits = F.map(([i, j], n) => {
const A = S[i], B = S[j], c = coul[i]; let P, M;
if (i === j) {
const a = Math.atan2(A[1] - O[1], A[0] - O[0]), u = [Math.cos(a), Math.sin(a)], K = [A[0] + 28 * u[0], A[1] + 28 * u[1]];
P = suite(40, (t) => [K[0] + 16 * Math.cos(a + Math.PI + 2 * Math.PI * t), K[1] + 16 * Math.sin(a + Math.PI + 2 * Math.PI * t)]).filter((p) => loin(p, A, r + 1));
M = [A[0] + 60 * u[0], A[1] + (i === 1 ? 54 : 64) * u[1]];
} else {
const l = Math.hypot(B[0] - A[0], B[1] - A[1]), b = F.some((f) => f[0] === j && f[1] === i) ? 44 : 0, K = [(A[0] + B[0]) / 2 + b * (B[1] - A[1]) / l, (A[1] + B[1]) / 2 - b * (B[0] - A[0]) / l];
const q = (t) => [0, 1].map((k) => (1 - t) ** 2 * A[k] + 2 * t * (1 - t) * K[k] + t * t * B[k]);
P = suite(60, q).filter((p) => loin(p, A, r) && loin(p, B, r + 1)); M = q(0.5);
}
const z = P[P.length - 1], Q = P.slice(0, -2), cote = (av) => Q.filter((p, k) => (Math.abs(p[0] - M[0]) > 5 + 3.6 * F[n][2].length || Math.abs(p[1] - M[1]) > 9) && (i === j || k < Q.length / 2 === av));
return [ligne(cote(true), { c, w: 2 }) + (i === j ? '' : ligne(cote(false), { c, w: 2 })) + pointe(P[P.length - 5], z, c), M, c];
});
return fig(`${intro} ${F.map(([i, j, t]) => `De ${NOM[i]} vers ${NOM[j]} : ${t}.`).join(' ')}`,
traits.map((t) => t[0]).join('') + F.map(([, , t], k) => T(traits[k][1][0], traits[k][1][1] + 5, t, { c: traits[k][2], h: 1 })).join('')
+ S.map(([x, y], i) => cercle(x, y, r, { fond: C.fond, f: 1, w: 2 }) + T(x, y + 5, NOM[i], { g: 700 })).join(''));
};
const transitions = (n) => cherche(() => S3.map(() => { const a = rnd(0, 9), b = rnd(0, 10 - a); return melange([a, b, 10 - a - b]); }),
(P) => P.flat().filter(Boolean).length === n && S3.every((j) => S3.some((i) => i !== j && P[i][j])) && P.every((l) => Math.max(...l) < 10));
const fleches = (P, cache) => S3.flatMap((i) => S3.filter((j) => P[i][j]).map((j) => [i, j, cache && cache[0] === i && cache[1] === j ? 'p' : txt(P[i][j] / 10)]));
const trie = (l, juste) => { const vus = [String(juste).replace(/\s/g, '')]; return l.filter((f) => f && (typeof f.a !== 'string' || (!vus.includes(f.a) && vus.push(f.a)))); };
const ETATS = [
{ t: 'On observe le temps qu\'il fait chaque jour, sec (état 1) ou pluvieux (état 2).', si: ['S\'il fait sec', 'S\'il pleut'], que: ['qu\'il fasse sec', 'qu\'il pleuve'], un: 'un jour', apres: 'le lendemain', a: [1, 4], b: [2, 7] },
{ t: 'Chaque matin, une machine est en marche (état 1) ou en panne (état 2).', si: ['Si la machine est en marche', 'Si la machine est en panne'], que: ['qu\'elle soit en marche', 'qu\'elle soit en panne'], un: 'un matin', apres: 'le lendemain matin', a: [1, 2], b: [5, 9] },
{ t: 'Chaque midi, une salariée déjeune à la cantine (état 1) ou au parc (état 2).', si: ['Si elle déjeune à la cantine', 'Si elle déjeune au parc'], que: ['qu\'elle déjeune à la cantine', 'qu\'elle déjeune au parc'], un: 'un midi', apres: 'le midi suivant', a: [2, 8], b: [2, 8] },
{ t: 'Une basketteuse enchaîne des lancers francs, réussis (état 1) ou ratés (état 2).', si: ['Si elle réussit', 'Si elle rate'], que: ['qu\'elle réussisse', 'qu\'elle rate'], un: 'un lancer', apres: 'le lancer suivant', a: [1, 4], b: [5, 8] }
];
const mots2 = ['LA', 'LE', 'UN', 'DE', 'EN', 'NE', 'SA', 'TU', 'SI', 'OU', 'ET', 'IL', 'ON', 'AU', 'DU', 'MA', 'TA', 'OR', 'OS', 'AS', 'LU', 'NU', 'VU', 'ME', 'SE', 'CE', 'TE', 'JE', 'NI', 'VA', 'PU', 'SU'];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TX5(q, o) {
const M = [...q.statement.matchAll(/\\begin\{pmatrix\}(.*?)\\end\{pmatrix\}/g)].map((m) => m[1].split('\\\\').map((l) => l.split('&').map((x) => Number(x.replace(/\{,\}/g, '.').replace(',', '.').trim()))));
const [A, B] = M, lu = (s) => { const m = /\\begin\{pmatrix\}(.*?)\\end\{pmatrix\}/.exec(s); return m && m[1].split('\\\\').map((l) => l.split('&').map((x) => Number(x.replace(/\{,\}/g, '.').trim()))); };
const desc = (/aria-label="([^"]*)"/.exec(q.statement) || [])[1] || '', aretes = ((/Arêtes : ([^.]*)/.exec(desc) || [])[1] || '').split(', ').filter(Boolean), sommets = ((/Sommets : ([^.]*)/.exec(desc) || [])[1] || '').split(', ').filter(Boolean);
const choix = q.options || null, arr = (x) => Math.round(x * 1e6) / 1e6 + 0;
const faux = (F, m) => { const c = choix && choix.find((s) => { const X = lu(s); return X && memes(X, F); }); return choix ? (c ? { a: c, m } : null) : { a: uplet(F.flat()), m }; };
const net = (l) => l.filter(Boolean);
const reconnues = () => { switch (q.title) {
case 'Graphe et matrice d\'adjacence': {
const s = A.flat().reduce((x, y) => x + y, 0), v = /sommet \$(\w)\$ \?/.exec(q.statement);
return v ? [{ a: String(s / 2), m: 'C\'est le nombre d\'arêtes du graphe entier. Le degré se lit sur une seule ligne, celle du sommet demandé.' }, { a: String(A.length), m: 'C\'est le nombre de sommets du graphe. Compte seulement les $1$ de la ligne du sommet demandé.' }]
: [{ a: String(s), m: 'Tu as additionné tous les coefficients. Une arête entre deux sommets donne un $1$ dans la ligne de chacun des deux.' }, { a: String(A.length), m: 'C\'est le nombre de sommets. Les arêtes se comptent avec les $1$ de la matrice.' }];
}
case 'Produit de deux matrices carrées d\'ordre 2':
return net([
faux(A.map((l, i) => l.map((x, j) => x * B[i][j] + 0)), 'Tu as multiplié les coefficients placés au même endroit. Chaque coefficient de $AB$ utilise toute une ligne de $A$ et toute une colonne de $B$.'),
faux(fois(B, A), 'C\'est le produit $BA$. L\'ordre compte : pour $AB$, les lignes viennent de $A$ et les colonnes de $B$.'),
faux(transp(fois(A, B)), 'Les coefficients sont rangés par colonnes. La ligne $1$ de $A$ donne la ligne $1$ du produit.'),
faux(fois(A, transp(B)), 'Tu as utilisé les lignes de $B$. Il faut une ligne de $A$ et une **colonne** de $B$.'),
choix && { a: /./, m: 'Un coefficient ne correspond pas. Refais les calculs un par un : une ligne de $A$, une colonne de $B$, deux produits à additionner.' }
]);
case 'Combinaison linéaire de matrices': {
const m = /Calculer \$(-?\d*)A ([+-]) (\d*)B\$/.exec(q.statement); if (!m) return [];
const k = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], l = (m[2] === '-' ? -1 : 1) * (+m[3] || 1), com = (x, y) => A.map((r, i) => r.map((v, j) => x * v + y * B[i][j] + 0));
return net([faux(com(k, -l), 'Le signe devant le multiple de $B$ n\'a pas été respecté. Écris le calcul complet pour le premier coefficient.'), Math.abs(l) > 1 && faux(com(k, 1), 'Tu as ajouté $B$ sans la multiplier par le nombre écrit devant elle.'), k !== 1 && faux(com(1, l), 'Tu as utilisé $A$ sans la multiplier par le nombre écrit devant elle.'),
choix && { a: /./, m: 'Un coefficient ne correspond pas. Refais le calcul place par place, en commençant en haut à gauche.' }]);
}
case 'Ordre d\'un graphe, degré d\'un sommet':
return /ordre de ce/.test(q.statement) ? [{ a: String(aretes.length), m: 'C\'est le nombre d\'arêtes. L\'ordre d\'un graphe se compte avec ses sommets.' }]
: [{ a: String(sommets.length), m: 'C\'est l\'ordre du graphe, son nombre de sommets. Le degré compte les arêtes qui partent du sommet demandé.' }, { a: String(aretes.length), m: 'C\'est le nombre total d\'arêtes. Compte seulement celles qui touchent le sommet demandé.' }];
case 'Degrés et nombre d\'arêtes': {
const D = o.nombres((/degrés (.*?)\./.exec(q.statement) || ['', ''])[1]), s = D.reduce((x, y) => x + y, 0);
return [{ a: String(s), m: 'C\'est la somme des degrés. Chaque arête a deux extrémités : combien de fois est-elle comptée dans cette somme ?' }, { a: String(D.length), m: 'C\'est l\'ordre du graphe. Le nombre d\'arêtes vient de la somme des degrés.' }];
}
case 'Matrice non inversible': {
const m = /pmatrix\} m & (-?\d+) \\\\ (-?\d+) & (-?\d+)/.exec(q.statement); if (!m) return [];
const [b, c, d] = m.slice(1).map(Number), v = b * c / d, w = (x) => (choix ? choix.find((s) => s.replace(/[$\s]/g, '') === `m=${x}`) : String(x));
return net([[-v, 'Vérifie les signes : l\'équation à résoudre est $ad - bc = 0$, c\'est-à-dire $ad = bc$.'], [b * c, 'C\'est le produit $bc$. Il reste à diviser par le coefficient qui multiplie $m$ dans le déterminant.'], [b * c * d, 'Dans $dm = bc$, le nombre $d$ multiplie $m$ : on divise par $d$ pour isoler $m$.'], [b + c - d, 'Le déterminant utilise des produits : $ad - bc$, et non des sommes.'], [v + 1, 'Remplace $m$ par ce nombre et calcule $ad - bc$ : obtiens-tu $0$ ?']]
.filter(([x]) => x !== v).map(([x, t]) => { const a = w(x); return a && { a, m: t }; }));
}
case 'Inverse d\'une matrice carrée d\'ordre 2': {
if (choix) return [{ a: /./, m: 'Multiplie $A$ par cette matrice : obtiens-tu la matrice identité ? Reprends la formule, avec le déterminant $ad - bc$.' }];
const [[a, b], [c, d]] = A, D = a * d - b * c, U = (l, k) => uplet(l.map((x) => rep(x, k)));
return [D !== 1 && { a: U([d, -b, -c, a], 1), m: 'Tu as bien transformé la matrice $A$, mais il manque la division par le déterminant $ad - bc$.' }, { a: U([d, b, c, a], D), m: 'Les deux coefficients de l\'autre diagonale, $b$ et $c$, doivent changer de signe.' }, { a: U([a, -b, -c, d], D), m: 'Sur la diagonale, $a$ et $d$ doivent échanger leurs places.' }, { a: U([d, -b, -c, a], -D), m: 'Vérifie le signe du déterminant : c\'est $ad - bc$, dans cet ordre.' }, { a: U([d, -c, -b, a], D), m: 'Les coefficients $b$ et $c$ changent de signe, mais ils gardent leurs places.' }].filter(Boolean);
}
case 'Chemins de longueur 2 dans un graphe': {
const m = /du sommet \$(\d)\$ au sommet \$(\d)\$/.exec(q.statement); if (!m || !A) return [];
const [i, j] = [m[1] - 1, m[2] - 1], N = fois(A, A), v = (x) => (choix ? `$${x}$` : String(x));
return net([N[j][i] !== N[i][j] && { a: v(N[j][i]), m: 'As-tu échangé le départ et l\'arrivée ? Le départ donne la ligne, l\'arrivée donne la colonne.' }, A[i][j] !== N[i][j] && { a: v(A[i][j]), m: 'C\'est ce qu\'on lit dans $M$, pour une seule arête. Pour deux arêtes, il faut un coefficient de $M^2$.' }, choix && { a: /./, m: 'Cherche tous les sommets par lesquels on peut passer entre le départ et l\'arrivée, et compte-les.' }].filter((f) => f && (!choix || f.a instanceof RegExp || choix.includes(f.a))));
}
case 'Rendre un graphe connexe': return [{ a: String(sommets.filter((s) => !aretes.some((e) => e.includes(s))).length), m: 'C\'est le nombre de sommets isolés. Y a-t-il aussi des groupes de plusieurs sommets, séparés du reste ?' }, { a: String(aretes.length), m: 'C\'est le nombre d\'arêtes déjà tracées. On compte celles qu\'il faut ajouter pour réunir les groupes séparés.' }];
case 'Rendre un graphe complet': { const n = sommets.length, x = n * (n - 1) / 2; return [{ a: String(x), m: 'C\'est le nombre total d\'arêtes du graphe complet. Certaines sont déjà tracées.' }, { a: String(n * (n - 1) - aretes.length), m: 'Tu as compté chaque arête du graphe complet deux fois : $AB$ et $BA$ sont la même arête.' }, { a: String(aretes.length), m: 'C\'est le nombre d\'arêtes déjà tracées. On demande celles qui manquent.' }]; }
case 'Matrice d\'adjacence d\'un graphe': {
const s = (/au sommet \$(\w)\$/.exec(q.statement) || [])[1]; if (!s) return []; const l = sommets.map((x) => (x !== s && aretes.some((e) => e.includes(x) && e.includes(s)) ? 1 : 0));
return [{ a: uplet(l.map((x, i) => (sommets[i] === s ? 1 : x))), m: `Tu as écrit $1$ dans la colonne de $${s}$ : il faudrait une arête qui relie $${s}$ à lui-même.` }, { a: uplet(l.map((x) => 1 - x)), m: 'Les $0$ et les $1$ sont échangés : on écrit $1$ quand les deux sommets sont reliés.' }];
}
case 'Image d\'un point par une matrice': {
const m = /M\((-?\d+) ; (-?\d+)\)/.exec(q.statement); if (!m) return []; const X = [[+m[1]], [+m[2]]];
return [{ a: uplet(fois(transp(A), X).flat()), m: 'Tu as utilisé les colonnes de $A$. Chaque coordonnée de l\'image s\'obtient avec une **ligne** de $A$.' }, { a: uplet([A[0][0] * X[0][0] + 0, A[1][1] * X[1][0] + 0]), m: 'Tu n\'as utilisé que la diagonale de $A$. Chaque coordonnée de l\'image est une somme de deux produits.' }];
}
case 'Corriger l\'erreur : produit de deux matrices': {
const m = /situé ligne \$(\d)\$, colonne \$(\d)\$/.exec(q.statement); if (!m || !B) return []; const [i, j] = [m[1] - 1, m[2] - 1];
return [{ a: String(A[i][j] * B[i][j]), m: 'C\'est le produit des deux coefficients placés au même endroit. Il faut toute une ligne de $A$ et toute une colonne de $B$.' }, { a: String(fois(B, A)[i][j]), m: 'C\'est un coefficient de $BA$. Pour $AB$, prends la ligne dans $A$ et la colonne dans $B$.' }, { a: String(fois(A, transp(B))[i][j]), m: 'Tu as pris une ligne de $B$ au lieu d\'une colonne.' }];
}
case 'Évolution d\'une chaîne de Markov': case 'Évolution d\'une chaîne de Markov à trois états': {
const m = /\\pi_0 = \(([^()]*)\)/.exec(q.statement); if (!m || !A) return [];
const p = m[1].replace(/\{,\}/g, '.').replace(/\$/g, '').split(' ; ').map((x) => Number(x.replace(',', '.'))), bon = fois([p], A)[0].map(arr), col = fois(A, p.map((x) => [x])).flat().map(arr);
const E = [[col, 'Tu as utilisé les lignes de $P$. La matrice ligne $\\pi_0$ est à gauche : elle se multiplie par chaque **colonne** de $P$.'], [p.map(arr), 'C\'est la loi de départ $\\pi_0$. Il faut la multiplier par la matrice $P$.']];
if (!choix) return E.filter(([v]) => !memes(v, bon)).map(([v, t]) => ({ a: uplet(v), m: t })).concat(p.length === 2 ? [{ a: uplet([bon[1], bon[0]]), m: 'Relis l\'ordre des états : la première composante correspond à l\'état $A$, donc à la première colonne de $P$.' }] : []);
const val = (s) => (/\(([^()]*)\)/.exec(s) || ['', ''])[1].replace(/\{,\}/g, '.').split(' ; ').map((x) => arr(Number(x.replace(',', '.'))));
return choix.map((s) => { const v = val(s); if (memes(v, bon)) return null; const e = E.find(([x]) => memes(x, v)); if (e) return { a: s, m: e[1] }; return { a: s, m: memes([...v].sort(), [...bon].sort()) ? 'Relis l\'ordre des états : la colonne de $A$ donne la première composante, celle de $B$ la deuxième, et ainsi de suite.' : 'Refais le calcul colonne par colonne : une composante est la somme des produits de $\\pi_0$ par une colonne de $P$.' }; }).filter(Boolean);
}
case 'Suite de matrices $U_{n+1} = AU_n + C$': {
const K = M[1], U = M[2]; if (!U) return []; const add = (X, Y) => X.map((l, i) => [l[0] + Y[i][0] + 0]), U1 = add(fois(A, U), K);
return [{ a: uplet(U1.flat()), m: 'C\'est $U_1$. Il reste une étape : recommence avec $U_1$ à la place de $U_0$.' }, { a: uplet(fois(A, fois(A, U)).flat().map((x) => x + 0)), m: 'Tu as oublié d\'ajouter $C$ : on l\'ajoute à chaque étape, donc deux fois ici.' }, { a: uplet(add(fois(A, fois(A, U)), K).flat()), m: 'La colonne $C$ s\'ajoute à chaque étape, pas seulement à la fin. Calcule d\'abord $U_1$ en entier.' }, { a: uplet(fois(A, U1).flat().map((x) => x + 0)), m: 'Le début est bon, mais $C$ s\'ajoute aussi à la dernière étape.' }];
}
case 'Compter des chaînes dans un graphe': {
const m = /longueur \$(\d)\$ entre les sommets \$(\w)\$ et \$(\w)\$/.exec(q.statement); if (!m) return [];
const Z = sommets.map((x) => sommets.map((y) => (x !== y && aretes.some((e) => e.includes(x) && e.includes(y)) ? 1 : 0))), i = sommets.indexOf(m[2]), j = sommets.indexOf(m[3]), Z2 = fois(Z, Z), simple = sommets.reduce((s, _, k) => s + sommets.reduce((t, _2, l) => t + (new Set([i, k, l, j]).size === 4 ? Z[i][k] * Z[k][l] * Z[l][j] : 0), 0), 0);
return m[1] === '3' ? [{ a: String(simple), m: 'As-tu écarté les chaînes qui repassent par un même sommet ? L\'énoncé les autorise.' }, { a: String(Z2[i][j]), m: 'C\'est le nombre de chaînes de longueur $2$. Compte les arêtes : il en faut trois.' }] : [{ a: String(Z[i][j]), m: 'C\'est le nombre d\'arêtes qui relient directement les deux sommets. Une chaîne de longueur $2$ passe par un sommet intermédiaire.' }, { a: String(fois(Z2, Z)[i][j]), m: 'C\'est le nombre de chaînes de longueur $3$. La longueur compte les arêtes, pas les sommets.' }];
}
case 'Reconnaître une transformation du plan':
if (!/pmatrix/.test(q.statement)) return [{ a: /pmatrix/, m: 'Applique cette matrice aux points $(1 ; 0)$ et $(0 ; 1)$ : obtient-on leurs images par la transformation de l\'énoncé ?' }];
return [{ a: /homothétie/i, m: 'Une homothétie de centre $O$ multiplie les deux coordonnées par le **même** nombre. Calcule l\'image d\'un point avec cette matrice.' }, { a: /symétrie/i, m: 'Cette symétrie change le signe d\'une seule coordonnée et garde l\'autre. Compare avec l\'image du point $(1 ; 0)$ et celle de $(0 ; 1)$.' }, { a: /rotation/i, m: 'Pour une rotation d\'angle $\\theta$, la première colonne est formée de $\\cos\\theta$ puis de $\\sin\\theta$. Vérifie ces deux valeurs, signes compris.' }];
case 'Image d\'un point par une rotation': {
const m = /^\(([^;]+);([^;]+)\)$/.exec(String(q.answer).replace(/\s/g, '')); if (!m) return []; const opp = (x) => (x[0] === '-' ? x.slice(1) : `-${x}`), surX = /M\((-?\d+) ; 0\)/.test(q.statement);
return [{ a: surX ? `(${m[1]};${opp(m[2])})` : `(${opp(m[1])};${m[2]})`, m: 'C\'est l\'image par la rotation d\'angle opposé. Vérifie le signe des sinus dans la matrice.' }, { a: `(${m[2]};${m[1]})`, m: 'Le cosinus et le sinus sont-ils à leur place ? La diagonale de la matrice contient les cosinus.' }];
}
case 'Probabilité d\'une trajectoire donnée': {
const m = /trajectoire \$([AB\\to ]+)\$/.exec(q.statement); if (!m) return []; const t = m[1].match(/[AB]/g).map((x) => 'AB'.indexOf(x)), p = [0, 1, 2].map((k) => A[t[k]][t[k + 1]]), inv = [0, 1, 2].map((k) => A[t[k + 1]][t[k]]);
return [{ a: rep(arr(p[0] + p[1] + p[2])), m: 'Tu as additionné les probabilités. Le long d\'une trajectoire, on les **multiplie**.' }, { a: rep(arr(inv[0] * inv[1] * inv[2])), m: 'As-tu lu la matrice dans le bon sens ? On part de la **ligne** et on arrive à la **colonne**.' }, { a: rep(arr(p[0] * p[1])), m: 'C\'est le produit des deux premières transitions. La trajectoire en compte trois.' }];
}
case 'Probabilité après deux transitions': {
const m = /dans l'état \$([AB])\$\. .*dans l'état \$([AB])\$ après/.exec(q.statement); if (!m) return []; const i = 'AB'.indexOf(m[1]), j = 'AB'.indexOf(m[2]);
return [{ a: rep(A[i][j]), m: 'C\'est la probabilité après **une** transition. Pour deux transitions, considère l\'état intermédiaire.' }, i !== j && { a: rep(arr(A[i][j] ** 2)), m: 'Tu as élevé un coefficient au carré. Un coefficient de $P^2$ est une somme de deux produits.' }, { a: [rep(arr(A[i][0] * A[0][j])), rep(arr(A[i][1] * A[1][j]))], m: 'Tu n\'as compté qu\'un trajet. L\'état intermédiaire peut être $A$ ou $B$ : on additionne les deux cas.' }, i !== j && { a: rep(arr(fois(A, A)[j][i])), m: 'As-tu échangé le départ et l\'arrivée ? Le départ donne la ligne, l\'arrivée donne la colonne.' }].filter(Boolean);
}
case 'Distribution invariante d\'une chaîne de Markov': {
const a = Math.round(A[0][1] * 10), b = Math.round(A[1][0] * 10), F = (x, y) => `(${rep(x, x + y)};${rep(y, x + y)})`;
if (choix) return [{ a: /./, m: 'Multiplie cette matrice ligne par $P$ : retrouves-tu la même matrice ligne ?' }];
return [{ a: F(a, b), m: 'Multiplie cette matrice ligne par chaque **colonne** de $P$ : retrouves-tu la même matrice ligne ? L\'équation est $\\pi P = \\pi$.' }, { a: '(1/2;1/2)', m: 'Avec cette loi, multiplie par $P$ : tu ne retrouves pas la même loi.' }, { a: F(10 - a, 10 - b), m: 'Tu as utilisé les probabilités de rester sur place. À l\'équilibre, ce sont les passages de $A$ vers $B$ et de $B$ vers $A$ qui se compensent.' }];
}
case 'Distribution invariante d\'une chaîne de Markov à trois états':
return choix ? [{ a: /./, m: 'Multiplie cette matrice ligne par la première colonne de $P$ : retrouves-tu sa première composante ?' }] : [{ a: '(1/3;1/3;1/3)', m: 'Les trois états ne sont pas forcément équiprobables. Résous $\\pi P = \\pi$, colonne par colonne.' }];
case 'Appliquer deux transformations successives': {
const m = /M\((-?\d+) ; (-?\d+)\) (.*?), puis on applique au point obtenu (.*?)\.\n/.exec(q.statement); if (!m) return [];
const de = (t) => { const k = /rapport \$(-?\d+)\$/.exec(t); return k ? [[+k[1], 0], [0, +k[1]]] : /symétrie/.test(t) ? [[1, 0], [0, -1]] : /-\\dfrac/.test(t) ? [[0, 1], [-1, 0]] : [[0, -1], [1, 0]]; }, X = [[+m[1]], [+m[2]]], U = de(m[3]), V = de(m[4]), u = (Y) => uplet(Y.flat().map((x) => x + 0));
return [{ a: u(fois(U, X)), m: 'C\'est l\'image par la première transformation seulement. Il reste à appliquer la seconde.' }, { a: u(fois(V, X)), m: 'C\'est l\'image de $M$ par la seconde transformation seule. On l\'applique au point obtenu, pas à $M$.' }].concat(memes(fois(U, V).map((l) => l.map((x) => x + 0)), fois(V, U).map((l) => l.map((x) => x + 0))) ? [] : [{ a: u(fois(U, fois(V, X))), m: 'Tu as appliqué les deux transformations dans l\'autre ordre. La première est celle qui touche $M$.' }]);
}
case 'Produit matriciel':
return [{ a: '$\\begin{pmatrix} 2 & 0 \\\\ 3 & 12 \\end{pmatrix}$', m: 'Tu as multiplié les coefficients placés au même endroit. Il faut une ligne entière de $A$ et une colonne entière de $B$.' }, { a: /./, m: 'Pose la première ligne de $A$ à côté de la première colonne de $B$, multiplie deux à deux, puis additionne.' }];
case 'Matrice de transition d\'un graphe probabiliste':
return [{ a: '$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$', m: 'Avec cette matrice, on ne changerait jamais d\'état.' }, { a: '$\\begin{pmatrix} 0{,}7 & 0{,}4 \\\\ 0{,}3 & 0{,}6 \\end{pmatrix}$', m: 'Ici, les départs sont en colonnes. Dans une matrice de transition, chaque **ligne** correspond à un état de départ.' }, { a: /./, m: 'Vérifie l\'ordre des colonnes : la première correspond à l\'arrivée en $A$.' }];
case 'Distribution invariante':
return [{ a: /./, m: 'Multiplie cette matrice ligne par $P$ : retrouves-tu la même matrice ligne ?' }];
case 'Puissance n-ième d\'une matrice à partir de M = P D P^-1':
return [{ a: /^(M\^n = )?\\begin\{pmatrix\} 1 & 0/, m: 'C\'est $D^n$. Il reste à multiplier par $P$ à gauche et par $P^{-1}$ à droite.' }, { a: /./, m: 'Teste $n = 0$, puis $n = 1$ : on doit trouver la matrice identité, puis $PDP^{-1}$.' }];
default:
return /^Distribution invariante d'une chaîne/.test(q.title) ? [{ a: /./, m: 'Multiplie cette matrice ligne par $P$ : retrouves-tu la même matrice ligne ?' }] : [];
} };
return trie(reconnues(), q.answer);
},
familles_TX5() {
return {
1: [
() => {
const i = rnd(0, 2), j = rnd(0, 2, [i]), V = cherche(() => Array.from({ length: 9 }, () => rnd(-9, 11)), (l) => new Set(l).size === 9), A = S3.map((k) => V.slice(3 * k, 3 * k + 3));
return exo({
title: 'Lire un coefficient', skill: 'Repérer un coefficient par sa ligne et sa colonne',
statement: `On note $a_{ij}$ les coefficients de la matrice $A = ${mat(A)}$.\n\nQuelle est la valeur de $a_{${i + 1}${j + 1}}$ ?`, answer: String(A[i][j]),
hint1: 'Dans $a_{ij}$, que désigne le premier indice : la ligne ou la colonne ?', hint2: `On cherche le coefficient de la ligne $${i + 1}$, dans la colonne $${j + 1}$.`,
solution: `Le premier indice est celui de la ligne, le second celui de la colonne.\n\nLa ligne $${i + 1}$ est $(${A[i].join(' ; ')})$. Son coefficient numéro $${j + 1}$ est $${A[i][j]}$.`,
fautes: [{ a: String(A[j][i]), m: `Tu as lu la colonne $${i + 1}$ et la ligne $${j + 1}$. Le premier indice est celui de la ligne.` }, { a: `${i + 1}${j + 1}`, m: 'Ce sont les deux indices. On demande le nombre écrit à cette place dans la matrice.' }]
});
},
() => {
const noms = ['A', 'B', 'C'], existe = (F, [x, y]) => F[x][1] === F[y][0], P = [[0, 1], [1, 0], [0, 2], [2, 0], [1, 2], [2, 1]];
const F = cherche(() => S3.map(() => [rnd(1, 4), rnd(1, 4)]), (f) => f.every(([n, p]) => n !== p) && P.filter((p) => existe(f, p)).length === 1);
const bon = P.find((p) => existe(F, p)), nomme = ([x, y]) => `$${noms[x]}${noms[y]}$`, mot = (p) => [nomme(p), `Le nombre de colonnes de $${noms[p[0]]}$ est $${F[p[0]][1]}$, le nombre de lignes de $${noms[p[1]]}$ est $${F[p[1]][0]}$. Pour multiplier, ils doivent être égaux.`];
const autres = melange(P.filter((p) => p !== bon && p !== P.find((r) => r[0] === bon[1] && r[1] === bon[0])));
return qcm({
title: 'Produit possible ou impossible', skill: 'Utiliser les formats de deux matrices',
statement: `Voici les formats de trois matrices (nombre de lignes $\\times$ nombre de colonnes) :\n\n${F.map(([n, p], k) => `- $${noms[k]}$ est de format $${n} \\times ${p}$ ;`).join('\n').replace(/ ;$/, '.')}\n\nLequel de ces produits existe ?`,
bon: nomme(bon), faux: [mot([bon[1], bon[0]]), ...autres.map(mot)],
hint1: 'Une ligne de la première matrice doit rencontrer une colonne de la seconde, sans coefficient en trop.', hint2: 'Compare le nombre de colonnes de la première matrice et le nombre de lignes de la seconde.',
solution: `Un produit existe quand la première matrice a autant de colonnes que la seconde a de lignes.\n\n$${noms[bon[0]]}$ a $${F[bon[0]][1]}$ ${pl(F[bon[0]][1], 'colonne')} et $${noms[bon[1]]}$ a $${F[bon[1]][0]}$ ${pl(F[bon[1]][0], 'ligne')} : le produit ${nomme(bon)} existe. Son format est $${F[bon[0]][0]} \\times ${F[bon[1]][1]}$.`
});
},
() => {
const [P, i, j] = cherche(() => [transitions(6), rnd(0, 2), rnd(0, 2)], ([p, x, y]) => { const e = S3.reduce((s, k) => s + (k === x ? 0 : p[k][y]), 0); return p[x][y] && p[x][y] < 10 && p[x][y] !== 5 && e > 0 && e < 10 && 10 - e !== p[x][y] && e !== p[x][y]; });
const v = P[i][j], A = S3.filter((k) => k !== j && P[i][k]), e = S3.reduce((s, k) => s + (k === i ? 0 : P[k][j]), 0);
return exo({
title: 'Poids manquant sur un graphe probabiliste', skill: 'Utiliser la somme des probabilités issues d\'un état',
statement: `Voici le graphe probabiliste d'une chaîne de Markov.${oriente(fleches(P, [i, j]), 'Graphe probabiliste à trois états A, B et C.')}Quelle est la valeur de $p$ ?`, answer: rep(v / 10),
hint1: 'Quand on est dans un état, on va forcément quelque part : que vaut la somme des probabilités des flèches qui en partent ?', hint2: `La flèche marquée $p$ part de $${NOM[i]}$. Repère les autres flèches qui partent de $${NOM[i]}$.`,
solution: `Les flèches qui partent de $${NOM[i]}$ ont pour somme $1$ :\n\n$$p = 1 - ${A.map((k) => d10(P[i][k])).join(' - ')} = ${d10(v)}$$`,
fautes: [{ a: rep((10 - e) / 10), m: `Tu as utilisé les flèches qui **arrivent** en $${NOM[j]}$. La somme égale à $1$ est celle des flèches qui partent d'un même sommet.` }, { a: rep((10 - v) / 10), m: 'C\'est la somme des autres probabilités qui partent de ce sommet. Que faut-il lui ajouter pour obtenir $1$ ?' }]
});
},
() => {
const E = pick(ETATS), [a, b] = cherche(() => [rnd(...E.a), rnd(...E.b)], ([x, y]) => x !== y && x + y !== 10), P = [[10 - a, a], [b, 10 - b]], i = rnd(0, 1), j = rnd(0, 1), v = d10(P[i][j]);
const ph = (x, y) => `${E.si[x]} ${E.un}, la probabilité ${E.que[y]} ${E.apres} est $${v}$.`;
return qcm({
title: 'Lire une matrice de transition', skill: 'Interpréter un coefficient d\'une matrice de transition',
statement: `${E.t} L'évolution est décrite par la matrice de transition $P = ${mat(P.map((l) => l.map(d10)))}$.\n\nQue signifie le coefficient situé ligne $${i + 1}$, colonne $${j + 1}$ ?`,
bon: ph(i, j), faux: melange([
i === j ? [ph(1 - i, 1 - j), 'Tu as décrit l\'autre état. Le numéro de la ligne est celui de l\'état de départ.'] : [ph(j, i), 'Tu as lu le passage dans l\'autre sens. La ligne donne l\'état de départ, la colonne l\'état d\'arrivée.'],
[ph(i, 1 - j), 'Vérifie le numéro de la colonne : il donne l\'état d\'arrivée.'],
[`La probabilité ${E.que[j]} ${E.un} pris au hasard est $${v}$.`, 'Un coefficient de $P$ dépend de l\'état de départ : c\'est une probabilité conditionnelle, « sachant l\'état présent ».']
]),
hint1: 'Où lit-on l\'état de départ : sur la ligne ou sur la colonne ?', hint2: `Ligne $${i + 1}$ : on part de l'état $${i + 1}$.`,
solution: `La ligne donne l'état de départ, la colonne l'état d'arrivée. Ici, on part de l'état $${i + 1}$ et on arrive dans l'état $${j + 1}$.\n\n${ph(i, j)}`
});
}
],
2: [
() => {
const P = cherche(() => transitions(6), (p) => S3.some((i) => p[i][i]) && !memes(p, transp(p)) && S3.some((i) => S3.reduce((s, k) => s + p[k][i], 0) !== 10)), m = (X) => `$${mat(X.map((l) => l.map(d10)))}$`;
const [x, y] = pick([[0, 1], [1, 2], [0, 2]]), ech = P.map((l, i) => (i === x ? P[y] : i === y ? P[x] : l)), sans = P.map((l, i) => l.map((v, k) => (k === i ? 0 : v)));
return qcm({
title: 'Du graphe probabiliste à la matrice', skill: 'Écrire la matrice de transition d\'un graphe probabiliste',
statement: `Une chaîne de Markov est décrite par ce graphe probabiliste.${oriente(fleches(P), 'Graphe probabiliste à trois états A, B et C.')}Quelle est sa matrice de transition, les états étant rangés dans l'ordre $A$, $B$, $C$ ?`,
bon: m(P), faux: melange([[m(transp(P)), 'Les départs sont en colonnes. Dans une matrice de transition, une **ligne** contient les probabilités des flèches qui partent d\'un même état.'],
[m(ech), `Vérifie l'ordre des lignes : $A$, puis $B$, puis $C$. Compare la ligne de $${NOM[x]}$ avec les flèches qui partent de $${NOM[x]}$.`],
[m(sans), 'Où sont les boucles ? Une boucle est la probabilité de rester dans le même état : elle se place sur la diagonale.']]),
hint1: `Écris d'abord la ligne de $A$ : quelles flèches partent de $A$, et vers quels états ?`, hint2: 'Chaque ligne a pour somme $1$. Une flèche absente donne un $0$, une boucle se place sur la diagonale.',
solution: `On lit les flèches qui partent de chaque état.\n\n${S3.map((i) => `- Ligne de $${NOM[i]}$ : $(${P[i].map(d10).join(' ; ')})$.`).join('\n')}\n\nLa matrice de transition est ${m(P)}. Chaque ligne a bien pour somme $1$.`
});
},
() => {
const [u, v] = prenoms(2), X = pick([[['places de cinéma', 7, 9], ['boissons', 2, 4], ['glaces', 3, 5]], [['tickets de bus', 2, 3], ['entrées de musée', 8, 12], ['cartes postales', 1, 2]], [['carnets', 3, 6], ['stylos', 1, 3], ['classeurs', 4, 7]], [['tee-shirts', 9, 15], ['mugs', 6, 8], ['badges', 1, 3]]]);
const [Q, p, o] = cherche(() => [[0, 1].map(() => S3.map(() => rnd(1, 6))), X.map((x) => rnd(x[1], x[2])), pick([[1, 2, 0], [2, 0, 1], [1, 0, 2], [2, 1, 0]])], ([q2, r, w]) => { const t = (z) => q2.map((l) => l.reduce((s, n, k) => s + n * z[k], 0)), g = t(r); return new Set(r).size === 3 && g[0] !== g[1] && t(w.map((k) => r[k])).every((n, k) => n !== g[k]); });
const R = Q.map((l) => l.reduce((s, n, k) => s + n * p[k], 0)), W = Q.map((l) => l.reduce((s, n, k) => s + n * p[o[k]], 0)), un = (x) => x.replace(/^(\S+)/, (w) => w.replace(/s$/, '')).replace(/ postales/, ' postale').replace(/^place de/, 'place de'), art = (x) => (/^(place|boisson|glace|entrée|carte)/.test(x) ? 'une' : 'un');
return exo({
title: 'Commande et produit de matrices', skill: 'Modéliser une situation par un produit de matrices',
statement: `La matrice $Q = ${mat(Q)}$ donne les achats ${u.de} (ligne $1$) et ${v.de} (ligne $2$). Les colonnes correspondent, dans l'ordre, aux ${X[0][0]}, aux ${X[1][0]} et aux ${X[2][0]}.\n\nLes prix sont les suivants : ${o.map((k) => `$${p[k]}$ € pour ${art(un(X[k][0]))} ${un(X[k][0])}`).join(', ').replace(/, ([^,]*)$/, ' et $1')}.\n\nOn calcule le produit de $Q$ par la matrice colonne des prix. Quel est le résultat ?\n\n*Écrire les deux coefficients de haut en bas, par exemple (12 ; 7).*`, answer: uplet(R),
hint1: 'Dans quel ordre faut-il ranger les prix pour que chaque quantité rencontre le bon prix ?', hint2: `La matrice colonne des prix est $${mat(p.map((x) => [x]))}$.`,
solution: `Les prix sont rangés dans le même ordre que les colonnes de $Q$ :\n\n$$${mat(Q)}${mat(p.map((x) => [x]))} = ${mat(R.map((x) => [x]))}$$\n\n- Ligne $1$ : $${Q[0].map((n, k) => `${n} \\times ${p[k]}`).join(' + ')} = ${R[0]}$.\n- Ligne $2$ : $${Q[1].map((n, k) => `${n} \\times ${p[k]}`).join(' + ')} = ${R[1]}$.\n\n${u.nom} dépense $${R[0]}$ € et ${v.nom} $${R[1]}$ €.`,
fautes: [{ a: uplet(W), m: 'Tu as gardé les prix dans l\'ordre de la phrase. Range-les dans l\'ordre des colonnes de $Q$.' }, { a: uplet([R[1], R[0]]), m: 'Relis l\'ordre des personnes : la première ligne de $Q$ donne le coefficient du haut.' }, { a: String(R[0] + R[1]), m: 'Tu as additionné les deux dépenses. Le produit garde une ligne par personne.' }]
});
},
() => {
const [a, b, c, d, e, f] = cherche(() => [rnd(2, 7), rnd(-6, 6, [0]), rnd(-6, 6, [0]), rnd(2, 7), rnd(-9, 9, [0]), rnd(-9, 9, [0])], ([p, q, r, s]) => p * s - q * r !== 0 && r !== s && q !== r);
const t = (k, x) => (k === 1 ? x : k === -1 ? `-${x}` : `${k}${x}`), p2 = (k, x) => (k < 0 ? `- ${t(-k, x)}` : `+ ${t(k, x)}`);
const eq = (A, B) => `$${mat(A)}${mat([['x'], ['y']])} = ${mat(B.map((x) => [x]))}$`;
return qcm({
title: 'Écrire un système sous forme matricielle', skill: 'Traduire un système linéaire par une égalité $AX = B$'.replace(/\$/g, ''),
statement: `On veut écrire ce système à l'aide de matrices :\n\n$$\\begin{cases} ${t(a, 'x')} = ${e} ${p2(-b, 'y')} \\\\ ${t(d, 'y')} ${p2(c, 'x')} = ${f} \\end{cases}$$\n\nQuelle égalité convient ?`,
bon: eq([[a, b], [c, d]], [e, f]), faux: melange([[eq([[a, -b], [c, d]], [e, f]), 'Dans la première équation, le terme en $y$ change de membre : que devient son signe ?'],
[eq([[a, b], [d, c]], [e, f]), 'Dans la seconde équation, le terme en $y$ est écrit en premier. La première colonne de la matrice contient les coefficients de $x$.'],
[eq([[a, c], [b, d]], [e, f]), 'Les lignes et les colonnes sont échangées. Chaque **ligne** de la matrice correspond à une équation.']]),
hint1: 'Écris d\'abord chaque équation avec $x$, puis $y$, dans le premier membre.', hint2: 'Une ligne par équation ; dans chaque ligne, le coefficient de $x$, puis celui de $y$.',
solution: `On range chaque équation : $x$, puis $y$, puis la constante dans le second membre.\n\n$$\\begin{cases} ${t(a, 'x')} ${p2(b, 'y')} = ${e} \\\\ ${t(c, 'x')} ${p2(d, 'y')} = ${f} \\end{cases}$$\n\nChaque ligne de la matrice contient les coefficients d'une équation : ${eq([[a, b], [c, d]], [e, f])}.`
});
}
],
3: [
() => {
const [A, B, K] = cherche(() => {
const x = pick([1, 1, 0]), X = [[rnd(1, 4), x ? rnd(-3, 3) : 0], [x ? rnd(-3, 3) : 0, rnd(1, 4)]], al = pick([1, 2, -1]), be = rnd(-2, 3), Y = pick([0, 1]) ? X.map((l, i) => l.map((v, j) => al * v + (i === j ? be : 0) + 0)) : [[rnd(-3, 4), rnd(-3, 4)], [rnd(-3, 4), rnd(-3, 4)]];
return [X, Y, [pick([0, 1]), pick([0, 1])]];
}, ([X, Y]) => !memes(X, Y) && Y.flat().filter(Boolean).length >= 2 && Y.flat().every((v) => Math.abs(v) < 9) && (X[0][1] || X[1][0] || X[0][0] !== X[1][1]));
const AB = fois(A, B), BA = fois(B, A), det = (X) => X[0][0] * X[1][1] - X[0][1] * X[1][0], ca = A.map((l) => l.map((v) => v * v)), A2 = fois(A, A), [i, j] = K, z = (X) => X.map((l) => l.map((v) => v + 0));
const vrai = AB[i][j] + 0;
const dt = (N, X) => [`$${N}$ est inversible.`, det(X) !== 0, `$\\det(${N}) = ${par(X[0][0])} \\times ${par(X[1][1])} - ${par(X[0][1])} \\times ${par(X[1][0])} = ${det(X) + 0}$.`], S = A.map((l, x) => l.map((v, y) => v + B[x][y]));
const L4 = cherche(() => { const dit = pick([vrai, vrai, A[i][j] * B[i][j] + 0, BA[i][j] + 0, vrai + pick([-2, 2])]); return melange([
['$AB = BA$.', memes(z(AB), z(BA)), `$AB = ${mat(z(AB))}$ et $BA = ${mat(z(BA))}$.`],
[`Le coefficient ligne $${i + 1}$, colonne $${j + 1}$ de $AB$ est $${dit}$.`, dit === vrai, `Ligne $${i + 1}$ de $A$ : $(${A[i].join(' ; ')})$. Colonne $${j + 1}$ de $B$ : $(${B[0][j]} ; ${B[1][j]})$. Le produit donne $${vrai}$.`],
pick([dt('A', A), dt('B', B), dt('A + B', S)]),
[`$A^2 = ${mat(ca)}$.`, memes(z(A2), ca), `Le calcul ligne par colonne donne $A^2 = ${mat(z(A2))}$.`]
]); }, (l) => l.some((x) => x[1]) && l.some((x) => !x[1]));
return multi({
titre: 'Deux matrices à examiner', competence: 'Appliquer les règles du calcul matriciel', sujet: `On donne $A = ${mat(A)}$ et $B = ${mat(B)}$.`,
propositions: L4.map(([t, v, p]) => ({ t, v, p })), indice: 'Un produit se calcule ligne par colonne. Une matrice d\'ordre $2$ est inversible quand son déterminant n\'est pas nul.', indice2: 'Pose les calculs : deux matrices particulières peuvent donner le même produit dans les deux ordres.'
});
},
() => {
const [w, K] = cherche(() => [pick(mots2), [[rnd(1, 6), rnd(1, 6)], [rnd(1, 6), rnd(1, 6)]]], ([, k]) => { const D = k[0][0] * k[1][1] - k[0][1] * k[1][0]; return D && Math.abs(D) < 4 && D !== 1 && k[0][1] !== k[1][0]; });
const [x, y] = [...w].map((l) => l.charCodeAt(0) - 64), U = fois(K, [[x], [y]]).flat(), [[a, b], [c, d]] = K, D = a * d - b * c, N = [d * U[0] - b * U[1], a * U[1] - c * U[0]];
return exo({
title: 'Décoder avec une matrice inverse', skill: 'Résoudre un système avec une matrice inverse',
statement: `Pour coder un mot de deux lettres, on remplace chaque lettre par son rang dans l'alphabet : $A$ devient $1$, $B$ devient $2$, etc. Le mot donne ainsi une colonne $X = ${mat([['x'], ['y']])}$. Le message envoyé est $KX$, avec $K = ${mat(K)}$.\n\nOn reçoit le message $${mat(U.map((v) => [v]))}$. Quel est le couple $(x ; y)$ ?${COUPLE}`, answer: uplet([x, y]),
hint1: 'On connaît $K$ et $KX$. Par quelle matrice faut-il multiplier $KX$, et de quel côté, pour retrouver $X$ ?', hint2: `$\\det(K) = ${D}$, donc $K^{-1} = ${fr(1, D)}${mat([[d, -b], [-c, a]])}$.`,
solution: `$\\det(K) = ${a} \\times ${d} - ${b} \\times ${c} = ${D} \\neq 0$ : $K$ est inversible, et $X$ s'obtient en multipliant à gauche par $K^{-1}$.\n\n$$${mat([['x'], ['y']])} = ${fr(1, D)}${mat([[d, -b], [-c, a]])}${mat(U.map((v) => [v]))} = ${fr(1, D)}${mat(N.map((v) => [v]))} = ${mat([[x], [y]])}$$\n\nLe couple est $(${x} ; ${y})$ : le mot codé est « ${w} ».`,
fautes: [{ a: uplet(N), m: 'Tu as oublié de diviser par le déterminant de $K$.' }, { a: uplet(fois(K, U.map((v) => [v])).flat()), m: 'Tu as codé le message une deuxième fois. Pour décoder, on multiplie par l\'inverse de $K$.' }, D !== -1 && { a: uplet([-x, -y]), m: 'Un rang dans l\'alphabet est positif : vérifie le signe du déterminant.' }, { a: uplet([y, x]), m: 'Vérifie l\'ordre : $x$ est le premier coefficient de la colonne $X$.' }].filter(Boolean)
});
},
() => {
const [s, a] = cherche(() => [pick([20, 25, 30, 40, 60, 70, 75, 80]), rnd(4, 30)], ([x, y]) => { const b = x * y / (100 - x); return Number.isInteger(b) && b >= 2 && b <= 45 && b !== y; }), b = s * a / (100 - s);
const [t, u, v] = pick([['Deux salles de sport, Atlas et Boréal, se partagent les sportifs d\'une ville.', 'd\'Atlas', 'de Boréal'], ['Deux opérateurs de téléphonie, Axo et Belto, se partagent les abonnés d\'un pays.', 'd\'Axo', 'de Belto'], ['Deux boulangeries, Aux Épis et Bon Pain, se partagent les clients d\'un quartier.', 'd\'Aux Épis', 'de Bon Pain']]), n = u.replace(/^d'/, ''), m = v.replace(/^de /, '');
const inv = a * (100 - s) / s, w = rep(b);
return exo({
title: 'Retrouver une probabilité avec l\'état stable', skill: 'Utiliser la définition d\'une distribution invariante',
statement: `${t} Chaque mois, $${a}\\,\\%$ des clients ${u} passent chez ${m}, et une part inconnue des clients ${v} passe chez ${n}. Les autres ne changent pas.\n\nLa répartition est stable : chaque mois, ${n} a $${s}\\,\\%$ de tous les clients, et ${m} $${100 - s}\\,\\%$.\n\nQuel pourcentage des clients ${v} passe chaque mois chez ${n} ?\n\n*Écrire seulement le nombre, sans le signe %.*`, answer: w,
hint1: 'Si la répartition est stable, que peut-on dire du nombre de clients qui passent de l\'un à l\'autre, dans chaque sens ?', hint2: `Appelle $b$ la probabilité cherchée et écris la première coordonnée de $\\pi P = \\pi$, avec $\\pi = (${nb(s / 100)} \\quad ${nb((100 - s) / 100)})$.`,
solution: `On note $b$ la probabilité cherchée. La matrice de transition est $P = ${mat([[nb((100 - a) / 100), nb(a / 100)], ['b', '1 - b']])}$ et $\\pi = (${nb(s / 100)} \\quad ${nb((100 - s) / 100)})$ est invariante.\n\nLa première coordonnée de $\\pi P = \\pi$ donne $${nb(s / 100)} \\times ${nb((100 - a) / 100)} + ${nb((100 - s) / 100)}b = ${nb(s / 100)}$, donc $${nb((100 - s) / 100)}b = ${nb(s * a / 10000)}$ et $b = ${nb(b / 100)}$.\n\nChaque mois, $${b}\\,\\%$ des clients ${v} passent chez ${n}. Il part ainsi autant de clients qu'il en arrive.`,
fautes: trie([{ a: String(a), m: 'Les pourcentages seraient les mêmes si les deux entreprises avaient autant de clients. Ici, l\'une est plus grande que l\'autre.' }, { a: rep(100 - a), m: 'C\'est la part des clients qui restent dans la première entreprise.' }, { a: String(100 - b), m: 'C\'est la part des clients qui ne changent pas. On demande celle des clients qui partent.' }, ...(Number.isInteger(inv * 100) ? [{ a: rep(inv), m: 'Les deux parts de marché sont échangées. Compte les clients qui partent de chaque entreprise, sur un total de $100$.' }] : [])], w)
});
},
() => {
const [a, b] = pick([[1, 4], [2, 3], [3, 2], [4, 1], [6, 9], [9, 6]]), l = b / (a + b), r = 1 - (a + b) / 10, dep = rnd(0, 1), v = (n) => l + (dep - l) * r ** n, N = rnd(4, 18, [10]) * 50;
const [t, x, y] = pick([[`Une ville a $${N}$ vélos en libre-service, répartis entre le parc $A$ et le parc $B$.`, 'vélos', 'dans le parc'], [`Un zoo a $${N}$ oiseaux, qui passent librement de la volière $A$ à la volière $B$.`, 'oiseaux', 'dans la volière'], [`Un réseau a $${N}$ utilisateurs, connectés soit au serveur $A$, soit au serveur $B$.`, 'utilisateurs', 'sur le serveur']]);
const k = rnd(0, 2), dex = x === 'vélos' ? 'de vélos' : `d'${x}`, px = (n) => 36 + 34 * n, py = (p) => 176 - 160 * p, P = Array.from({ length: 9 }, (_, n) => [px(n), py(v(n))]);
const F = fig(`Proportion a indice n ${dex} en A, pour n de 0 à 8. Axe vertical gradué de 0 à 1, de 0,1 en 0,1. Points : ${P.map((_, n) => `n = ${n}, ${txt(Math.round(v(n) * 100) / 100)}`).join(' ; ')}. Les points se rapprochent de la hauteur ${txt(l)}.`,
Array.from({ length: 11 }, (_, i) => L(px(0), py(i / 10), px(8) + 8, py(i / 10), { c: C.gris, w: i ? 0.5 : 2 }) + (i % 2 ? '' : T(px(0) - 8, py(i / 10) + 5, i === 10 ? '1' : txt(i / 10), { a: 'end', t: 12 }))).join('') + L(px(0), py(0), px(0), py(1) - 8)
+ Array.from({ length: 9 }, (_, n) => T(px(n), py(0) + 18, n, { t: 12 })).join('') + ligne(P, { c: C.bleu, w: 1.4, d: '3 4' }) + P.map((p) => cercle(p[0], p[1], 4, { fond: C.bleu, f: 1, c: C.bleu, w: 1 })).join('') + T(px(8), py(0) + 34, 'semaine n', { a: 'end', t: 12 }));
const p1 = Math.round(10 * v(1)) / 10, dA = dep ? 'A' : 'B', com = { title: 'Lire une évolution vers l\'état stable', skill: 'Lire une distribution et une limite sur un graphique' }, base = `${t} Leur répartition est décrite par une chaîne de Markov. Au départ, tous sont ${y} $${dA}$. Le graphique donne la proportion $a_n$ ${dex} ${y} $A$ après $n$ semaines.${F}`;
if (k === 2) return exo({ ...com, statement: `${base}Un des ${x} est ${y} $${dA}$. Quelle est la probabilité qu'il soit ${y} $A$ la semaine suivante ?`, answer: rep(p1),
hint1: 'Au départ, tous sont au même endroit. Que représente alors la proportion après une semaine ?', hint2: 'Lis la hauteur du point d\'abscisse $1$.',
solution: `Au départ, tous les ${x} sont ${y} $${dA}$. Après une semaine, la proportion de ceux qui sont ${y} $A$ est donc la probabilité de passer de $${dA}$ à $A$ en une transition.\n\nOn lit $a_1 = ${nb(p1)}$ : la probabilité cherchée est $${nb(p1)}$.`,
fautes: trie([{ a: rep(l), m: 'C\'est la proportion à long terme. On demande ce qui se passe en une seule semaine.' }, { a: rep((10 - 10 * p1) / 10), m: `C'est la probabilité d'être ${y} $B$ la semaine suivante.` }, { a: rep(dep), m: 'C\'est la proportion au départ. Regarde ce qu\'elle devient une semaine après.' }], rep(p1)) });
const val = Math.round(N * (k ? 1 - l : l)), Z = k ? 'B' : 'A';
return exo({ ...com, statement: `${base}À long terme, combien ${dex} le modèle prévoit-il ${y} $${Z}$ ?`, answer: String(val),
hint1: 'De quelle graduation les points se rapprochent-ils ?', hint2: `La proportion ${y} $A$ se stabilise à $${nb(l)}$.`,
solution: `Les points se rapprochent de la hauteur $${nb(l)}$ : à long terme, la proportion ${y} $A$ est $${nb(l)}$${k ? `, donc celle ${y} $B$ est $1 - ${nb(l)} = ${nb(Math.round(10 * (1 - l)) / 10)}$` : ''}.\n\n$${nb(k ? Math.round(10 * (1 - l)) / 10 : l)} \\times ${N} = ${val}$ : le modèle prévoit $${val}$ ${x} ${y} $${Z}$.`,
fautes: trie([{ a: String(N - val), m: `C'est le nombre prévu ${y} $${k ? 'A' : 'B'}$. Relis ce que représente $a_n$.` }, { a: [rep(l), rep(Math.round(10 - 10 * l) / 10)], m: `C'est une proportion. On demande un nombre ${dex}.` }, { a: String(Math.round(N * p1)), m: 'Tu as utilisé la proportion après une semaine. À long terme, on regarde la valeur dont les points se rapprochent.' }], val) });
},
() => ordre({
titre: 'Démonstration à remettre dans l\'ordre', competence: 'Rédiger une démonstration avec des matrices', redaction: true,
...pick([
{ sujet: 'Soit $A$ une matrice carrée inversible et $B$ une matrice colonne. On veut démontrer que l\'équation $AX = B$ a une seule solution, $A^{-1}B$.', etapes: ['Soit $X$ une solution : $AX = B$.', 'On multiplie les deux membres à gauche par $A^{-1}$ : $A^{-1}(AX) = A^{-1}B$.', 'Le premier membre s\'écrit $(A^{-1}A)X = IX = X$.', 'Donc $X = A^{-1}B$ : il y a au plus une solution.', 'Réciproquement, cette colonne convient, car $A(A^{-1}B) = (AA^{-1})B = B$.'], retenir: 'On trouve d\'abord la seule solution possible, puis on vérifie qu\'elle convient.', indice: 'Pour trouver la seule solution possible, de quelle égalité faut-il partir ?' },
{ sujet: 'Une suite de matrices colonnes vérifie $U_{n+1} = AU_n + B$ pour tout entier naturel $n$, et $C$ est une colonne telle que $C = AC + B$. On veut exprimer $U_n$ en fonction de $n$.', etapes: ['On pose $V_n = U_n - C$ pour tout $n$.', 'On calcule $V_{n+1} = U_{n+1} - C = (AU_n + B) - (AC + B)$.', 'Les deux $B$ se simplifient : $V_{n+1} = A(U_n - C) = AV_n$.', 'Par récurrence, $V_n = A^nV_0$ pour tout $n$.', 'On revient à la suite de départ : $U_n = A^n(U_0 - C) + C$.'], retenir: 'Soustraire $C$ fait disparaître la constante $B$.', indice: 'Quelle suite auxiliaire faut-il définir ?' },
{ sujet: '$M$ est la matrice d\'adjacence d\'un graphe. On suppose que, pour un entier $n \\geqslant 1$, les coefficients de $M^n$ comptent les chemins de longueur $n$. On veut démontrer la propriété au rang $n + 1$.', etapes: ['On fixe deux sommets $i$ et $j$, et on considère un chemin de longueur $n + 1$ de $i$ à $j$.', 'On le coupe avant sa dernière arête : un chemin de longueur $n$ de $i$ à un sommet $k$, puis une arête de $k$ à $j$.', 'Pour ce sommet $k$ fixé, on multiplie le nombre de ces chemins, connu par hypothèse, par le nombre de ces arêtes.', 'On additionne les produits obtenus pour tous les sommets $k$.', 'Cette somme est le coefficient $(i, j)$ de $M^n \\times M$, c\'est-à-dire de $M^{n+1}$.'], retenir: 'Le produit de matrices additionne les cas selon l\'avant-dernier sommet.', indice: 'De quel objet faut-il parler avant de le couper en deux ?' },
{ sujet: 'Une chaîne de Markov a pour matrice de transition $P$. On veut démontrer que sa distribution après $n$ transitions est $\\pi_n = \\pi_0P^n$.', etapes: ['On applique la formule des probabilités totales, en distinguant les états possibles au rang $n$.', 'On obtient, sous forme de matrices, l\'égalité $\\pi_{n+1} = \\pi_nP$, vraie pour tout $n$.', 'On démontre alors la formule par récurrence. Pour $n = 0$ : $\\pi_0P^0 = \\pi_0I = \\pi_0$.', 'On suppose que $\\pi_n = \\pi_0P^n$ pour un entier $n$. Avec l\'égalité précédente, $\\pi_{n+1} = \\pi_0P^n \\times P = \\pi_0P^{n+1}$.', 'La formule est donc vraie pour tout entier naturel $n$.'], retenir: 'Une transition multiplie la distribution par $P$, à droite.', indice: 'Avant la récurrence, quelle égalité relie deux rangs qui se suivent ?' }
])
})
],
4: [
() => {
const [a, b, dep, s, n, V] = cherche(() => {
const x = rnd(1, 5), y = rnd(1, 5), p = rnd(0, 1), l = y / (x + y), e = pick([0.01, 0.02, 0.03, 0.04, 0.05]), t = Math.round((l + (p ? e : -e)) * 100) / 100, W = [p]; let c = p, k = 0;
while ((p ? c > t : c < t) && k < 30) { c = (10 - x) / 10 * c + y / 10 * (1 - c); W.push(c); k++; }
return [x, y, p, t, k, W];
}, ([x, y, p, t, k, W]) => x + y >= 2 && x + y <= 7 && x !== y && Number.isInteger(Math.round(1e6 * y / (x + y)) / 1e4) && k >= 3 && k <= 9 && t > 0 && t < 1 && W.every((c) => Math.abs(c - t) > 5e-4) && (p ? t > y / (x + y) : t < y / (x + y)));
const l = b / (a + b), r = 1 - (a + b) / 10, sg = dep ? '>' : '<', py = (x) => String(x), ro = (x) => { const v = Math.round(x * 1e5) / 1e5; return `${Math.abs(x - v) < 1e-9 ? '=' : '\\approx'} ${nb(v)}`; }, k0 = Math.round((dep - l) * 100) / 100;
return exo({
title: 'Programme Python et état stable', skill: 'Étudier la vitesse de convergence vers l\'état stable',
statement: `Une chaîne de Markov à deux états $A$ et $B$ a pour matrice de transition $P = ${mat([[10 - a, a], [b, 10 - b]].map((u) => u.map(d10)))}$. Au départ, le système est dans l'état $${dep ? 'A' : 'B'}$. Dans ce programme, \`x\` est la probabilité d'être dans l'état $A$.${programme([`x = ${dep}`, 'n = 0', `while x ${sg} ${py(s)}:`, `    x = ${py((10 - a) / 10)}*x + ${py(b / 10)}*(1 - x)`, '    n = n + 1', 'print(n)'], 'python')}Quel nombre s'affiche ?`, answer: String(n),
hint1: 'De quelle valeur la probabilité d\'être en $A$ se rapproche-t-elle ? À chaque tour, par combien l\'écart est-il multiplié ?', hint2: `L'état stable donne $${nb(l)}$ pour l'état $A$, et l'écart est multiplié par $${nb(Math.round(r * 10) / 10)}$ à chaque tour.`,
solution: `Après $n$ tours, \`x\` contient $x_n$, avec $x_{n+1} = ${d10(10 - a)}x_n + ${d10(b)}(1 - x_n) = ${nb(Math.round(r * 10) / 10)}x_n + ${d10(b)}$.\n\nL'état stable vérifie $x = ${nb(Math.round(r * 10) / 10)}x + ${d10(b)}$, donc $x = ${nb(l)}$. L'écart est multiplié par $${nb(Math.round(r * 10) / 10)}$ à chaque tour :\n\n$$x_n = ${nb(l)} ${k0 < 0 ? '-' : '+'} ${nb(Math.abs(k0))} \\times ${nb(Math.round(r * 10) / 10)}^n$$\n\nLa boucle continue tant que $x_n ${sg} ${nb(s)}$. On calcule $x_{${n - 1}} ${ro(V[n - 1])}$, puis $x_{${n}} ${ro(V[n])}$ : la boucle s'arrête après $${n}$ tours. Le programme affiche $${n}$.`,
fautes: [{ a: [String(n - 1), String(n + 1)], m: 'Fais la liste des valeurs de `x` en notant `n` à côté : la condition est testée avant chaque tour, et `n` augmente après le calcul de `x`.' }, { a: [rep(s), rep(l)], m: 'C\'est une valeur de `x`. Le programme affiche `n`, le nombre de tours de boucle.' }]
});
},
() => {
const [a, b, c, d, al, be] = cherche(() => [rnd(-4, 5), rnd(-4, 5, [0]), rnd(-4, 5, [0]), rnd(-4, 5), pick([2, 3, -1, -2]), rnd(-5, 6, [0])], ([p, q, r, s, x, y]) => p !== s && q !== r && Math.abs(p - s) > 1 && [x * p + y, x * q, x * r, x * s + y].every((v) => Math.abs(v) < 16) && x * s + y !== s && x * s + y !== 0 && x * s + y !== -s && x * s + y !== -x * p - y && x * p + y !== s);
const e = al * a + be, f = al * b, g = al * c, m = al * d + be;
return exo({
title: 'Deux matrices qui commutent', skill: 'Traduire une égalité de matrices par des équations',
statement: `On donne $A = ${mat([[a, b], [c, d]])}$ et $B = ${mat([[e, f], [g, 'm']])}$, où $m$ est un réel.\n\nPour quelle valeur de $m$ a-t-on $AB = BA$ ?`, answer: String(m),
hint1: 'Deux matrices sont égales quand leurs coefficients de même place sont égaux. Quels coefficients de $AB$ et de $BA$ contiennent $m$ ?', hint2: `Compare les coefficients ligne $1$, colonne $2$. Pour $AB$, c'est $${par(a)} \\times ${par(f)} ${plus(b).replace(/ 1$/, ' ')}m$.`,
solution: `On compare les coefficients ligne $1$, colonne $2$.\n\n- Dans $AB$ : $${par(a)} \\times ${par(f)} ${plus(b).replace(/ 1$/, ' ')}m = ${a * f + 0} ${plus(b).replace(/ 1$/, ' ')}m$.\n- Dans $BA$ : $${par(e)} \\times ${par(b)} + ${par(f)} \\times ${par(d)} = ${e * b + f * d + 0}$.\n\nOn résout $${a * f + 0} ${plus(b).replace(/ 1$/, ' ')}m = ${e * b + f * d + 0}$ : on trouve $m = ${Math.abs(b) === 1 ? '' : `\\dfrac{${e * b + f * d - a * f + 0}}{${b}} = `}${m}$.\n\nAvec $m = ${m}$, les deux produits valent $${mat([[a * e + b * g + 0, a * f + b * m + 0], [c * e + d * g + 0, c * f + d * m + 0]])}$ : les quatre coefficients sont bien égaux.`,
fautes: [{ a: String(e), m: 'As-tu supposé que les deux coefficients de la diagonale de $B$ sont égaux ? Calcule plutôt un coefficient de $AB$ et le même de $BA$.' }, { a: String(d), m: 'Tu as recopié le coefficient de $A$ placé au même endroit. $A$ et $B$ peuvent commuter sans être égales.' }, { a: String(-m), m: 'Remplace $m$ par ta valeur et calcule le coefficient ligne $1$, colonne $2$ de $AB$, puis celui de $BA$ : sont-ils égaux ?' }]
});
},
() => {
const pi = (Q) => { const s = Q.map((l) => l[0] + l[1] + l[2]), t = (i) => { const [j, k] = S3.filter((x) => x !== i); return (Q[j][i] * Q[k][i] + Q[j][i] * Q[k][j] + Q[k][i] * Q[j][k]) * s[i]; }; return S3.map(t); };
const [Q, X] = cherche(() => [S3.map((i) => S3.map((j) => (i === j ? 0 : pick([0, 1, 1, 2, 3])))), rnd(0, 2)], ([M, x]) => {
if (M.some((l) => !l.some(Boolean)) || !S3.some((j) => M.filter((l) => l[j]).length === 1)) return false; const w = pi(M), t = w[0] + w[1] + w[2]; if (w.some((v) => !v) || new Set(w).size < 2) return false;
const g = w.reduce((u, v) => G.gcd(u, v)), e = M.reduce((u, l) => u + l[x], 0) / M.flat().reduce((u, v) => u + v, 0); return t / g <= 24 && Math.abs(w[x] / t - 1 / 3) > 1e-9 && Math.abs(w[x] / t - 0.5) > 1e-9 && Math.abs(e - w[x] / t) > 1e-9;
});
const w = pi(Q), t = w[0] + w[1] + w[2], s = Q.map((l) => l[0] + l[1] + l[2]), lien = (n) => (n === 1 ? 'un lien' : `${['', '', 'deux', 'trois'][n]} liens`), v = 'xyz';
const J = S3.find((j) => Q.filter((l) => l[j]).length === 1), I = S3.find((i) => Q[i][J]), K = S3.find((k) => k !== I && k !== J), co = (n, d2) => (n === d2 ? '' : fr(n, d2)), entre = Q.reduce((u, l) => u + l[X], 0), tot = s[0] + s[1] + s[2];
const kj = w[J] / w[I], frI = (z) => co(w[z], w[I]);
const eqK = S3.filter((i) => Q[i][K]).map((i) => `${co(Q[i][K], s[i])}${v[i]}`).join(' + ');
return exo({
title: 'Marche au hasard entre trois pages web', skill: 'Modéliser une situation par une chaîne de Markov à trois états',
statement: `Un petit site a trois pages, $A$, $B$ et $C$. Le graphe donne le nombre de liens d'une page vers une autre.${oriente(S3.flatMap((i) => S3.filter((j) => Q[i][j]).map((j) => [i, j, String(Q[i][j])])), 'Graphe orienté à trois sommets A, B et C ; chaque flèche porte un nombre de liens.')}Un robot visite le site : sur chaque page, il choisit un lien au hasard, tous les liens de la page ayant la même probabilité.\n\nDans la distribution invariante, quelle est la probabilité que le robot soit sur la page $${NOM[X]}$ ?\n\n*Écrire une fraction irréductible, par exemple 7/30.*`, answer: rep(w[X], t),
hint1: 'Écris d\'abord la matrice de transition : sur une page, chaque lien a la même probabilité.', hint2: `Une seule page a des liens vers $${NOM[J]}$ : la colonne de $${NOM[J]}$ donne une relation très simple entre deux des inconnues.`,
solution: `La matrice de transition est :\n\n$$P = ${mat(Q.map((l, i) => l.map((n) => (n ? fr(n, s[i]).replace('dfrac', 'frac') : 0))))}$$\n\nOn cherche $\\pi = (x \\quad y \\quad z)$ telle que $\\pi P = \\pi$ et $x + y + z = 1$.\n\n- Colonne de $${NOM[J]}$ : $${v[J]} = ${frI(J)}${v[I]}$.\n- Colonne de $${NOM[K]}$ : $${v[K]} = ${eqK}$${Q[J][K] ? `, donc $${v[K]} = ${frI(K)}${v[I]}$` : ''}.\n\nLa somme vaut $1$ : $${fr(t, w[I])}${v[I]} = 1$, donc $${v[I]} = ${fr(w[I], t)}$${`, puis $${v[J]} = ${fr(w[J], t)}$ et $${v[K]} = ${fr(w[K], t)}$`}.\n\nLa probabilité que le robot soit sur la page $${NOM[X]}$ est $${fr(w[X], t)}$.`,
fautes: [{ a: rep(entre, tot), m: `Tu as compté la part des liens qui mènent à $${NOM[X]}$. Un lien compte davantage s'il part d'une page souvent visitée.` }, { a: rep(1, 3), m: 'Les trois pages ne reçoivent pas autant de visites. Résous $\\pi P = \\pi$.' }, ...S3.filter((i) => i !== X && w[i] !== w[X]).map((i) => ({ a: rep(w[i], t), m: `C'est la probabilité d'une autre page. On demande celle de $${NOM[X]}$.` }))].filter((f2, k, l) => kj && l.findIndex((h) => h.a === f2.a) === k)
});
},
() => {
const [p, q] = cherche(() => [rnd(-7, 7, [0]), rnd(-9, 9, [0])], ([x, y]) => x * x + 4 * y >= 0 && Math.abs(x) > 1 && Math.abs(y) > 1 && !(x === 4 && y === -3) && !(x === 5 && y === -1) && Math.abs(x) !== Math.abs(y));
const f = rnd(0, 2), k = (n) => (n === 1 ? '' : n === -1 ? '-' : n), rel = f === 0 ? `A^2 = ${k(p)}A ${plus(q)}I` : f === 1 ? `A^2 ${plus(-p).replace(/ 1$/, ' ')}A ${plus(-q)}I = 0` : `${k(p)}A = A^2 ${plus(-q)}I`;
return exo({
title: 'Inverse à partir d\'une relation', skill: 'Factoriser une relation entre matrices pour trouver un inverse',
statement: `Une matrice carrée $A$ d'ordre $3$ vérifie la relation $${rel}$, où $I$ est la matrice identité d'ordre $3$${f === 1 ? ' et $0$ la matrice nulle' : ''}.\n\nCette relation prouve que $A$ est inversible, avec $A^{-1} = aA + bI$. Quel est le couple $(a ; b)$ ?${FRACS}`, answer: uplet([rep(1, q), rep(-p, q)]),
hint1: 'Pour trouver l\'inverse, il faut arriver à une égalité de la forme $A \\times (\\ldots) = I$.', hint2: `Isole le terme en $I$, puis mets $A$ en facteur : $A(A ${plus(-p)}I) = ${q}I$.`,
solution: `On isole le terme en $I$ : la relation s'écrit aussi $A^2 ${plus(-p).replace(/ 1$/, ' ')}A = ${q}I$.\n\nOn met $A$ en facteur, avec $A = AI$ : $A(A ${plus(-p)}I) = ${q}I$.\n\nOn divise par $${q}$ : $A \\times ${fr(1, q).startsWith('-') ? `\\left(${fr(1, q)}\\right)` : fr(1, q)}(A ${plus(-p)}I) = I$. Le produit dans l'autre ordre donne aussi $I$.\n\nDonc $A$ est inversible, avec $a = ${fr(1, q)}$ et $b = ${fr(-p, q)}$.`,
fautes: [{ a: uplet([1, -p]), m: 'La factorisation est faite, mais le produit ne vaut pas encore $I$ : regarde le nombre placé devant $I$ dans l\'autre membre.' }, { a: uplet([rep(-1, q), rep(p, q)]), m: 'Vérifie les signes quand tu isoles le terme en $I$, puis développe $A(aA + bI)$ pour contrôler.' }, { a: uplet([rep(1, q), rep(p, q)]), m: 'Le terme en $A$ change de membre avant la factorisation : que devient son signe ?' }, { a: uplet([rep(-p, q), rep(1, q)]), m: 'Relis la forme demandée : $a$ est le coefficient de $A$, et $b$ celui de $I$.' }, { a: uplet([p, q]), m: 'Ce sont les coefficients de $A^2$, pas ceux de $A^{-1}$.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TX5"] = "e7edd9";
