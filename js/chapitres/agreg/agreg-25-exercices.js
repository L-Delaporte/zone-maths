// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const NZ = (a, b) => U.randNonZero(a, b);
const pick = (arr) => U.randChoice(arr);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const sum = (l) => l.reduce((x, y) => x + y, 0);
const mod = (a, n) => ((a % n) + n) % n;
const $ = (x) => `$${x}$`;
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = String(exact);
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, t);
}
const isPrime = (n) => {
if (n < 2) return false;
for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
return true;
};
const phi = (n) => {
let c = 0;
for (let i = 1; i <= n; i++) if (U.gcd(i, n) === 1) c++;
return c;
};
const euclid = (b, n) => {
const rows = [[n, 0], [b, 1]];
const divs = [];
while (rows[rows.length - 1][0] > 0) {
const [p, q] = rows.slice(-2);
const k = Math.floor(p[0] / q[0]);
divs.push([p[0], k, q[0], p[0] - k * q[0]]);
rows.push([p[0] - k * q[0], p[1] - k * q[1]]);
}
rows.pop();
return { v: rows[rows.length - 1][1], rows, inverse: mod(rows[rows.length - 1][1], n) };
};
const euclidTex = (e) => e.rows.map(([x, v]) => r`(${x} ; ${v})`).join(', ');
const DEDICATED = {
'agreg-25'(t, id) {
const fam = {
exponentiation() {
const n = R(11, 500), bin = n.toString(2);
const sq = bin.length - 1, pr = [...bin].filter((c) => c === '1').length - 1, v = sq + pr;
return ask(id, t, 'Coût d\'une exponentiation rapide', 'Estimer le coût d\'un algorithme',
r`On calcule $x^{${n}}$ par l'algorithme récursif $x^{2k} = (x^k)^2$, $x^{2k+1} = x \cdot (x^k)^2$, arrêté à $x^1 = x$. Combien de multiplications effectue-t-on, élévations au carré comprises ?`,
$(v), [[$(sq), r`Vous avez compté les élévations au carré seules. Que se passe-t-il quand l'exposant est impair ?`],
[$(n - 1), r`C'est le coût de la méthode naïve, qui multiplie par $x$ à chaque étape.`],
[$(2 * sq), r`C'est le maximum pour un exposant de cette taille, atteint quand tous les chiffres en base $2$ sont des $1$. Est-ce le cas ?`],
[$(v + 1), r`Vous avez compté une opération pour le premier chiffre en base $2$ : or l'algorithme s'arrête à $x^1 = x$, sans calcul.`],
[$(v + 2), r`Vous avez compté un carré et un produit pour le premier chiffre en base $2$ : or l'algorithme s'arrête à $x^1 = x$, sans calcul.`]],
r`Écrivez $${n}$ en base $2$.`,
r`$${n}$ s'écrit $${bin}$ en base $2$. Chaque chiffre après le premier coûte une élévation au carré, et chaque $1$ après le premier coûte un produit de plus.`,
r`$${n}$ s'écrit $${bin}$ en base $2$ : $${sq}$ élévations au carré et $${pr}$ ${pr > 1 ? 'multiplications' : 'multiplication'} par $x$, soit $${v}$ au total, au lieu de $${n - 1}$ par la méthode naïve.`, v);
},
inverse() {
let n, b;
do { n = R(20, 120); b = R(5, n - 3); } while (U.gcd(n, b) !== 1);
const e = euclid(b, n);
const essai = (x) => [$(x), r`Contrôlez par une multiplication : $${b} \times ${x} = ${b * x}$, dont le reste modulo $${n}$ est $${(b * x) % n}$.`];
return ask(id, t, 'Inverse par Euclide étendu', 'Calculer dans les entiers modulaires',
r`Quel est l'inverse de $${b}$ modulo $${n}$ ? Donnez l'entier compris entre $0$ et $${n - 1}$.`,
$(e.inverse), [[$(n - e.inverse), r`Reprenez le signe du coefficient de $${b}$ dans la relation de Bézout : votre nombre est l'inverse de $-${b}$.`],
essai(mod(e.inverse + 2, n)), [$(n - b), r`C'est l'opposé de $${b}$ modulo $${n}$ : le produit par l'inverse doit être congru à $1$.`], essai(mod(e.inverse - 1, n))],
r`Appliquez l'algorithme d'Euclide étendu à $${n}$ et $${b}$, en ne gardant que le coefficient de $${b}$.`,
r`Partez des couples $(${n} ; 0)$ et $(${b} ; 1)$, et conservez la propriété « reste $\equiv ${b} \times$ coefficient modulo $${n}$ ».`,
r`Couples (reste ; coefficient de $${b}$) : $${euclidTex(e).replace(/\), \(/g, ')$, $(')}$. Le dernier donne $${b} \times ${U.paren(e.v)} \equiv 1 \pmod{${n}}$, donc l'inverse est $${e.inverse}$. Contrôle : $${b} \times ${e.inverse} = ${b * e.inverse} = ${(b * e.inverse - 1) / n} \times ${n} + 1$.`, e.inverse);
},
hamming() {
const c = Array(8).fill(0);
[3, 5, 6, 7].forEach((i) => { c[i] = R(0, 1); });
c[1] = c[3] ^ c[5] ^ c[7]; c[2] = c[3] ^ c[6] ^ c[7]; c[4] = c[5] ^ c[6] ^ c[7];
const pos = R(1, 7);
c[pos] ^= 1;
const y = c.slice(1);
const s = pos.toString(2).padStart(3, '0');
return ask(id, t, 'Localiser une erreur de transmission', 'Étudier un code correcteur linéaire',
r`On utilise le code de Hamming binaire de longueur $7$ de matrice de contrôle $H = ${mat([[0, 0, 0, 1, 1, 1, 1], [0, 1, 1, 0, 0, 1, 1], [1, 0, 1, 0, 1, 0, 1]])}$. On reçoit le mot $${y.join('')}$, avec au plus une erreur. À quelle position (de $1$ à $7$, à partir de la gauche) l'erreur se trouve-t-elle ?`,
$(pos), [1, 2, 3, 4, 5, 6, 7].filter((i) => i !== pos).map((i) => [$(i), r`Une erreur en position $${i}$ donnerait le syndrome $(${i.toString(2).padStart(3, '0').split('').join(' ; ')})$, qui est la colonne $${i}$ de $H$. Calculez $Hy^{\mathsf T}$ modulo $2$.`]),
r`Calculez le syndrome $Hy^{\mathsf T}$ dans $\mathbb{F}_2$.`,
r`Pour une seule erreur, le syndrome est la colonne de $H$ à la position fautive ; cette colonne est l'écriture binaire de la position.`,
r`Le syndrome est $(${s.split('').join(' ; ')})$. C'est la colonne $${pos}$ de $H$ ($${s}$ est l'écriture de $${pos}$ en base $2$) : l'erreur est en position $${pos}$.`, pos);
},
rsa() {
let p, q, e, f, E;
do {
[p, q] = U.pickDistinct([5, 7, 11, 13, 17, 19, 23], 2).sort((x, y) => x - y);
f = (p - 1) * (q - 1);
e = pick([3, 5, 7, 9, 11, 13, 17, 19, 23, 25, 27, 29, 31]);
E = U.gcd(e, f) === 1 && e < f ? euclid(e, f) : null;
} while (!E || E.inverse === e || E.inverse === 1);
return ask(id, t, 'Retrouver une clé privée', 'Mettre en œuvre le chiffrement RSA',
r`Une clé publique RSA est $(n, e) = (${p * q}, ${e})$. Factorisez $n$, puis calculez l'exposant privé $d$, compris entre $1$ et $\varphi(n)$.`,
$(E.inverse), [$(f - E.inverse), $(mod(E.inverse + 2, f)), $(f), $(E.inverse + 4)],
r`$n = ${p} \times ${q}$. Que vaut $\varphi(n)$ ?`,
r`$d$ est l'inverse de $${e}$ modulo $\varphi(n) = ${f}$ : utilisez l'algorithme d'Euclide étendu.`,
r`$${p * q} = ${p} \times ${q}$ et $\varphi(n) = ${p - 1} \times ${q - 1} = ${f}$. Couples (reste ; coefficient de $${e}$) : $${euclidTex(E).replace(/\), \(/g, ')$, $(')}$. Donc $d = ${E.inverse}$ ; contrôle : $${e} \times ${E.inverse} = ${e * E.inverse} \equiv 1 \pmod{${f}}$. La facilité de cette attaque vient seulement de la petite taille de $n$.`, E.inverse);
},
distance() {
const vise = pick([1, 2, 2, 2, 3, 3, 3, 4, 4, 4]), m = vise === 4 ? pick([4, 5, 5]) : pick([3, 4, 4]);
let G, words, w, d;
do {
const P = [0, 1, 2].map(() => Array.from({ length: m }, () => R(0, 1)));
G = P.map((l, i) => [0, 1, 2].map((j) => (i === j ? 1 : 0)).concat(l));
words = [];
for (let k = 1; k < 8; k++) words.push(G[0].map((_, j) => ((k & 1) * G[0][j] + (k >> 1 & 1) * G[1][j] + (k >> 2 & 1) * G[2][j]) % 2));
w = words.map(sum); d = Math.min(...w);
} while (d !== vise);
const best = words[w.indexOf(d)];
return ask(id, t, 'Distance minimale d\'un petit code', 'Étudier un code correcteur linéaire',
r`Quelle est la distance minimale du code linéaire binaire de matrice génératrice $G = ${mat(G)}$ (mots $mG$, avec $m \in \mathbb{F}_2^3$) ?`,
$(d), [1, 2, 3, 4, 5].filter((x) => x !== d).map((x) => $(x)),
r`Pour un code linéaire, la distance minimale est le plus petit poids d'un mot non nul.`,
r`Il n'y a que $2^3 - 1 = 7$ mots non nuls : les lignes, leurs sommes deux à deux et la somme des trois.`,
r`Les sept mots non nuls sont ${words.map((x) => `$${x.join('')}$`).join(', ')}, de poids $${w.join(', ')}$. Le minimum est $${d}$, atteint par $${best.join('')}$. ${['Une seule erreur peut donc transformer un mot du code en un autre : ce code ne détecte même pas toutes les erreurs simples.', 'Ce code détecte donc une erreur, mais n\'en corrige aucune.', 'Ce code corrige donc une erreur.', 'Ce code permet donc de corriger une erreur, ou bien d\'en détecter jusqu\'à trois sans les corriger.'][d - 1]}`, d);
},
fourier() {
const [p, w] = pick([[5, 2], [13, 5], [13, 8], [17, 4], [17, 13]]);
const a = [0, 1, 2, 3].map(() => R(0, Math.min(9, p - 1))), k = R(1, 3);
const x = mod(w ** k, p);
let v = 0;
[...a].reverse().forEach((c) => { v = mod(v * x + c, p); });
const val = (l, m) => mod(l.reduce((z, c, i) => z + c * mod(w ** (m * i), p), 0), p);
return ask(id, t, 'Transformée de Fourier dans un corps premier', 'Calculer une transformée de Fourier discrète',
r`Dans $\mathbb{F}_{${p}}$, l'élément $\omega = ${w}$ est d'ordre $4$. Soit $a = (${a.join(' ; ')})$ et $\widehat a_k = \sum_{j=0}^3a_j\omega^{jk}$. Calculez $\widehat a_{${k}}$ (entier entre $0$ et $${p - 1}$).`,
$(v), [[$(mod(sum(a), p)), r`C'est la somme des coefficients, donc $\widehat a_0$. Les puissances de $\omega^{${k}}$ ne sont pas toutes égales à $1$.`],
...[1, 2, 3].filter((m) => m !== k).map((m) => [$(val(a, m)), m + k === 4 ? r`C'est $\widehat a_{${m}}$ : vous avez utilisé l'inverse de $\omega^{${k}}$, comme dans la transformée inverse.` : r`C'est $\widehat a_{${m}}$ : l'indice demandé est $${k}$, il faut donc les puissances de $\omega^{${k}}$.`]),
[$(val([...a].reverse(), k)), r`Vous avez pris les coefficients dans l'ordre inverse : $a_0$ est le premier de la liste, et il est multiplié par $1$.`]],
r`$\widehat a_{${k}}$ est la valeur d'un polynôme en un point : lequel ?`,
r`Il s'agit de $A(\omega^{${k}})$, avec $A = ${U.poly(a.map((c, i) => [c, i === 0 ? '' : i === 1 ? 'X' : `X^${i}`]))}$ et $\omega^{${k}} = ${x}$. Utilisez le schéma de Horner.`,
r`$\omega^{${k}} = ${x}$ dans $\mathbb{F}_{${p}}$, de puissances $1, ${x}, ${mod(x * x, p)}, ${mod(x ** 3, p)}$. Donc $\widehat a_{${k}} = ${a.map((c, i) => r`${c} \times ${mod(x ** i, p)}`).join(' + ')} = ${sum(a.map((c, i) => c * mod(x ** i, p)))} \equiv ${v} \pmod{${p}}$.`, v);
},
resultant() {
let u, v, c, d;
do { u = R(-4, 4); v = R(-4, 4); c = R(-4, 4); d = R(-6, 6); } while (c === -u - v && d === u * v);
const Q = (x) => x * x + c * x + d, res = Q(u) * Q(v);
return ask(id, t, 'Résultant de deux trinômes', 'Éliminer une variable à l\'aide d\'un résultant',
r`Soit $A = ${U.polyX([1, -u - v, u * v], 'X')}$ et $B = ${U.polyX([1, c, d], 'X')}$ dans $\mathbb{Q}[X]$. Calculez $\operatorname{Res}(A, B)$.`,
$(res), [$(Q(u) + Q(v)), $(-res), $(Q(0) * u * v), $(res + 2), $(res - 3)],
r`$A$ se factorise sur $\mathbb{Z}$ : quelles sont ses racines ?`,
r`$A$ est unitaire de racines $\alpha_1, \alpha_2$, donc $\operatorname{Res}(A, B) = B(\alpha_1)B(\alpha_2)$.`,
r`Les racines de $A$ sont $${u}$ et $${v}$${u === v ? ' (racine double)' : ''}. Donc $\operatorname{Res}(A, B) = B(${u})B(${v}) = ${U.paren(Q(u))} \times ${U.paren(Q(v))} = ${res}$. ${res === 0 ? r`Il est nul : $A$ et $B$ ont une racine commune.` : r`Il n'est pas nul : $A$ et $B$ sont premiers entre eux.`}`, res);
},
inverseCorps() {
const p = pick([7, 11, 19, 23]), a = R(1, p - 1), b = R(1, p - 1);
const n = mod(a * a + b * b, p), ni = euclid(n, p).inverse, u = mod(a * ni, p), v = mod(-b * ni, p);
const re = Math.random() < 0.5, ans = re ? u : v;
return ask(id, t, 'Inverse dans un corps à p² éléments', 'Calculer dans un corps fini',
r`Soit $K = \mathbb{F}_{${p}}[X]/(X^2 + 1)$ et $i$ la classe de $X$. L'inverse de $${a} + ${b === 1 ? '' : b}i$ s'écrit $u + vi$, avec $u$ et $v$ entiers entre $0$ et $${p - 1}$. Que vaut $${re ? 'u' : 'v'}$ ?`,
$(ans), [$(re ? v : u), $(mod(-ans, p)), $(mod(ans + 1, p)), $(mod(ans + 3, p))],
r`Procédez comme pour les nombres complexes, en multipliant par $${a} - ${b === 1 ? '' : b}i$.`,
r`$(${a} + ${b === 1 ? '' : b}i)(${a} - ${b === 1 ? '' : b}i) = ${a}^2 + ${b}^2 \equiv ${n} \pmod{${p}}$, dont l'inverse modulo $${p}$ est à calculer.`,
r`$X^2 + 1$ est irréductible sur $\mathbb{F}_{${p}}$, car $${p} \equiv 3 \pmod 4$. On a $(${a} + ${b === 1 ? '' : b}i)(${a} - ${b === 1 ? '' : b}i) \equiv ${n}$, et $${n}^{-1} \equiv ${ni} \pmod{${p}}$. L'inverse est $${ni}(${a} - ${b === 1 ? '' : b}i) = ${u} + ${v}i$, donc $${re ? 'u' : 'v'} = ${ans}$.`, ans);
},
secret() {
const p = pick([11, 13, 17, 19, 23]), k = t === 4 ? 3 : 2;
const s = R(0, p - 1), a = Array.from({ length: k - 1 }, () => R(1, p - 1));
const P = (x) => mod(s + a.reduce((acc, c, i) => acc + c * x ** (i + 1), 0), p);
const I = U.pickDistinct([1, 2, 3, 4, 5, 6], k).sort((x, y) => x - y);
const L = I.map((i) => I.reduce((acc, j) => (j === i ? acc : mod(acc * j * euclid(mod(j - i, p), p).inverse, p)), 1));
const list = I.map((i) => `P(${i}) = ${P(i)}`);
return ask(id, t, 'Reconstituer un secret partagé', 'Interpoler sur un corps fini',
r`Un secret $s \in \mathbb{F}_{${p}}$ est caché dans un polynôme $P \in \mathbb{F}_{${p}}[X]$ de degré au plus $${k - 1}$, avec $P(0) = s$. On connaît $${list.slice(0, -1).join('$, $')}$ et $${list[k - 1]}$. Que vaut $s$ (entier entre $0$ et $${p - 1}$) ?`,
$(s), [$(mod(s + 1, p)), $(mod(-s, p)), $(mod(s + 4, p)), $(mod(s - 2, p))],
r`$${k}$ valeurs déterminent un polynôme de degré au plus $${k - 1}$ : utilisez l'interpolation de Lagrange, en $0$.`,
r`$s = \sum_iP(i)\,\ell_i$ avec $\ell_i = \prod_{j \neq i}\frac{j}{j - i}$ dans $\mathbb{F}_{${p}}$. Contrôle utile : $\sum_i\ell_i = 1$.`,
r`Les coefficients de Lagrange en $0$ sont, modulo $${p}$ : $${I.map((i, x) => r`\ell_{${i}} = ${L[x]}`).join(', ')}$. Donc $s = ${I.map((i, x) => r`${P(i)} \times ${L[x]}`).join(' + ')} = ${sum(I.map((i, x) => P(i) * L[x]))} \equiv ${s} \pmod{${p}}$. Avec une valeur de moins, tous les secrets seraient également possibles.`, s);
},
premierCommun() {
let a, b, c, d, res, p;
do {
a = R(-3, 3); b = NZ(-5, 5); c = R(-3, 3); d = NZ(-5, 5);
res = (d - b) ** 2 - (c - a) * (a * d - b * c);
p = 0;
for (let i = 2; i <= Math.abs(res); i++) if (res % i === 0 && isPrime(i)) p = i;
} while (res === 0 || p < 5 || a === c || (mod(a - c, p) === 0 && mod(b - d, p) === 0));
const n = Math.abs(res);
return ask(id, t, 'Racine commune modulo un nombre premier', 'Éliminer une variable à l\'aide d\'un résultant',
r`Soit $A = ${U.polyX([1, a, b], 'X')}$ et $B = ${U.polyX([1, c, d], 'X')}$. Quel est le plus grand nombre premier $p$ pour lequel les réductions de $A$ et $B$ modulo $p$ ont une racine commune dans $\mathbb{F}_p$ ?`,
$(p), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29].filter((x) => x !== p).map((x) => $(x)),
r`Les réductions de $A$ et $B$ gardent le degré $2$ : que devient leur résultant ?`,
r`Une racine commune existe dans une extension de $\mathbb{F}_p$ si et seulement si $p$ divise l'entier $\operatorname{Res}(A, B)$. Pour deux trinômes unitaires, calculez le déterminant de Sylvester $4 \times 4$.`,
r`Le déterminant de Sylvester donne $\operatorname{Res}(A, B) = ${res}$. $A$ et $B$ sont unitaires, donc le résultant des réductions est la réduction du résultant : il est nul si et seulement si $p$ divise $${n}$, dont le plus grand facteur premier est $${p}$. Modulo $${p}$, $A$ et $B$ sont distincts : leur PGCD est de degré $1$, donc la racine commune est bien dans $\mathbb{F}_{${p}}$.`, p);
},
menteurs() {
const par = {}, PR = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43];
const range = (l, n, g) => { const c = g.reduce((x, y) => x * y, 1); (par[c] = par[c] || []).push({ l, n, g, c }); };
PR.forEach((p, i) => {
if (p > 3 && p < 38) range([p, p], p * p, [p - 1]);
PR.slice(i + 1).forEach((q, j) => {
if (p * q < 1500) range([p, q], p * q, [p, q].map((x) => U.gcd(p * q - 1, x - 1)));
PR.slice(i + j + 2).forEach((s) => { const n = p * q * s; if (n < 1500) range([p, q, s], n, [p, q, s].map((x) => U.gcd(n - 1, x - 1))); });
});
});
const { l, n, g, c } = pick(pick(Object.values(par).flatMap((x) => Array(Math.min(x.length, 5)).fill(x))));
const carre = l[0] === l[1], ph = carre ? n - l[0] : l.reduce((x, y) => x * (y - 1), 1);
return ask(id, t, 'Compter les menteurs du test de Fermat', 'Tester la primalité',
r`Soit $n = ${n}$. Combien d'entiers $a \in \{1, \dots, ${n - 1}\}$ vérifient $a^{${n - 1}} \equiv 1 \pmod{${n}}$, bien que $n$ soit composé ?`,
$(c), [$(ph), $(2 * c), $(c + 1), $(sum(g) + 1), $(U.gcd(n - 1, ph) + 2)],
carre ? r`$${n} = ${l[0]}^2$ : quelle est la structure du groupe $(\mathbb{Z}/${n}\mathbb{Z})^\times$ ?` : r`$${n} = ${l.join(r` \times `)}$ : utilisez le théorème chinois.`,
r`Dans un groupe cyclique d'ordre $m$, l'équation $x^k = 1$ a $\operatorname{pgcd}(k, m)$ solutions.`,
carre ? r`$${l[0]}$ est premier impair, donc $(\mathbb{Z}/${l[0]}^2\mathbb{Z})^\times$ est cyclique d'ordre $${l[0]} \times ${l[0] - 1} = ${ph}$. L'équation $a^{${n - 1}} = 1$ y a $\operatorname{pgcd}(${n - 1}, ${ph}) = ${c}$ solutions. Un tel $a$ est nécessairement inversible modulo $n$ : il y a $${c}$ menteurs.`
: r`$(\mathbb{Z}/${n}\mathbb{Z})^\times \cong ${l.map((x) => r`\mathbb{F}_{${x}}^\times`).join(r` \times `)}$, produit de groupes cycliques d'ordres ${l.slice(0, -1).map((x) => `$${x - 1}$`).join(', ')} et $${l[l.length - 1] - 1}$. Les nombres de solutions dans ces groupes sont ${l.map((x, i) => r`$\operatorname{pgcd}(${n - 1}, ${x - 1}) = ${g[i]}$`).join(', ')}, soit $${g.join(r` \times `)} = ${c}$ au total. Un tel $a$ est nécessairement inversible modulo $n$.${c === ph ? r` Tous les éléments inversibles sont donc des menteurs : $${n}$ est un nombre de Carmichael.` : ''}`, c);
},
ordre() {
const [q, dec] = pick([[9, '3^2'], [16, '2^4'], [25, '5^2'], [27, '3^3'], [32, '2^5'], [49, '7^2'], [64, '2^6'], [81, '3^4'], [121, '11^2'], [125, '5^3']]);
const m = q - 1;
if (Math.random() < 0.5) {
const k = R(4, 40), g = U.gcd(k, m);
return ask(id, t, 'Équation dans un groupe multiplicatif fini', 'Calculer dans un corps fini',
r`Combien l'équation $x^{${k}} = 1$ a-t-elle de solutions dans le corps $\mathbb{F}_{${q}}$, où $${q} = ${dec}$ ?`,
$(g), [$(k), $(m), $(g + 1), $(2 * g), $(phi(g) + 3)],
r`Quelle est la structure du groupe $\mathbb{F}_{${q}}^\times$ ?`,
r`Il est cyclique d'ordre $${m}$. Écrivez $x = \gamma^j$ avec $\gamma$ un générateur.`,
r`$\mathbb{F}_{${q}}^\times$ est cyclique d'ordre $${m}$, engendré par $\gamma$. $(\gamma^j)^{${k}} = 1$ si et seulement si $${m}$ divise $${k}j$, c'est-à-dire si $j$ est multiple de $\frac{${m}}{\operatorname{pgcd}(${k}, ${m})}$. Il y a donc $\operatorname{pgcd}(${k}, ${m}) = ${g}$ solutions.`, g);
}
const divs = [];
for (let i = 3; i <= m; i++) if (m % i === 0) divs.push(i);
const N = pick(divs), f = phi(N);
return ask(id, t, 'Éléments d\'ordre donné dans un corps fini', 'Calculer dans un corps fini',
r`Combien d'éléments du groupe multiplicatif $\mathbb{F}_{${q}}^\times$, où $${q} = ${dec}$, sont d'ordre exactement $${N}$ ?`,
$(f), [$(N), $(m / N), $(f + 1), $(N - 1), $(2 * f)],
r`Quelle est la structure du groupe $\mathbb{F}_{${q}}^\times$ ?`,
r`Il est cyclique d'ordre $${m}$, multiple de $${N}$ : il contient un unique sous-groupe d'ordre $${N}$, lui-même cyclique.`,
r`$\mathbb{F}_{${q}}^\times$ est cyclique d'ordre $${m} = ${m / N} \times ${N}$. Ses éléments d'ordre $${N}$ sont les générateurs de son unique sous-groupe d'ordre $${N}$ : il y en a $\varphi(${N}) = ${f}$. Ce sont les racines primitives $${N}$-ièmes de l'unité dans $\mathbb{F}_{${q}}$.`, f);
}
};
const byTier = {
1: ['exponentiation', 'inverse', 'hamming'],
2: ['rsa', 'distance', 'fourier'],
3: ['resultant', 'inverseCorps', 'secret'],
4: ['premierCommun', 'menteurs', 'ordre', 'secret']
};
return fam[pick(byTier[t])]();
}
};
const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-25': []
};
const EXTERNE = new Set([
'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
]);
const SKIPPED = {};
const VOUS_SURS = {
fais: 'faites', refais: 'refaites', écris: 'écrivez', réécris: 'réécrivez', décris: 'décrivez', résous: 'résolvez', construis: 'construisez',
reconnais: 'reconnaissez', soustrais: 'soustrayez', choisis: 'choisissez', descends: 'descendez', déduis: 'déduisez', réduis: 'réduisez',
prends: 'prenez', mets: 'mettez', lis: 'lisez', retiens: 'retenez', dois: 'devez', peux: 'pouvez', obtiens: 'obtenez', tu: 'vous',
reprends: 'reprenez', relis: 'relisez', pars: 'partez', comprends: 'comprenez', vois: 'voyez', sais: 'savez', viens: 'venez', perds: 'perdez', remets: 'remettez', as: 'avez',
ta: 'votre', ton: 'votre', tes: 'vos', toi: 'vous'
};
const VOUS_VERBES = Object.assign({
essaie: 'essayez', complète: 'complétez', intègre: 'intégrez', procède: 'procédez', considère: 'considérez', sépare: 'séparez', repère: 'repérez'
}, ...('calcule cherche commence développe utilise remplace décompose pose compte factorise divise multiplie identifie passe compare annule isole diagonalise '
+ 'étudie majore minore applique compose pense note exploite vérifie change élimine ajoute reporte trigonalise dérive additionne dresse teste regroupe '
+ 'détermine traite regarde contrôle montre relie recommence oublie trouve simplifie recalcule recopie place garde évalue dessine trace résume rappelle distingue raisonne normalise').split(' ').map((v) => ({ [v]: `${v}z` })));
const SUJETS = new Set('on il elle ils elles qui je nous vous ce cela ça'.split(' '));
function vouvoyer(text) {
const kept = [];
const s = String(text).replace(/-tu(?!\p{L})/gu, '-vous').replace(/(^|[^\p{L}])(as|es|\p{L}+es)-vous/giu, (m, a, v) => `${a}${/^as$/i.test(v) ? (v[0] === 'A' ? 'Avez' : 'avez') : /^es$/i.test(v) ? 'êtes' : v.replace(/es$/, 'ez')}-vous`)
.replace(/(^|[^\p{L}])(tu (?:(?:ne|le|la|les|l'|n'|y|en) ?)*)(\p{L}+)es(?!\p{L})/giu, '$1$2$3ez').replace(/```[\s\S]*?```|`[^`\n]+`|\$\$[\s\S]+?\$\$|\$[^$]+?\$|<[^>]+>/g, (m) => `\uE000${kept.push(m) - 1}\uE001`);
let start = true, link = 0, imperative = false, subject = false;
const out = s.replace(/[\p{L}]+|\uE000\d+\uE001|[^\p{L}\uE000]+/gu, (tok) => {
if (!/^\p{L}/u.test(tok)) {
if (/[.!?:;\n•]/.test(tok)) { start = true; link = 0; imperative = false; subject = false; }
else if (tok[0] === '\uE000') { start = false; link = 0; }
else if (/[,(]/.test(tok)) link = 2;
return tok;
}
const w = tok.toLowerCase();
const v = VOUS_SURS[w] || ((start || (!subject && (link === 2 || (link && imperative)))) && VOUS_VERBES[w]);
if (v) { imperative = true; subject = false; start = false; link = 0; return tok[0] === w[0] ? v : v[0].toUpperCase() + v.slice(1); }
if (SUJETS.has(w)) subject = true;
link = w === 'puis' ? 2 : /^(et|ou|mais|ensuite|enfin)$/.test(w) ? link || 1 : w === 'n' ? link : 0;
start = false;
return tok;
});
return out.replace(/(^|[^\p{L}])te ramener/gu, '$1vous ramener').replace(/\uE000(\d+)\uE001/g, (m, i) => kept[+i]);
}
const NOTATIONS = {};
function licence(chapterId, sources, t) {
const skipped = SKIPPED[chapterId] || [];
let q = null;
for (let i = 0; i < 20 && !q; i++) {
q = window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
if (q && skipped.includes(q.title)) q = null;
}
if (!q) return null;
const notation = NOTATIONS[chapterId];
if (notation) {
const conv = (x) => (typeof x === 'string' ? x.replace(/\$[^$]+\$/g, notation) : Array.isArray(x) ? x.map(conv) : x);
['statement', 'hint1', 'hint2', 'solution', 'answer', 'options', 'explanations'].forEach((k) => { if (q[k]) q[k] = conv(q[k]); });
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: conv(x.a), m: conv(x.m) }));
}
['statement', 'hint1', 'hint2', 'solution'].forEach((k) => {
if (typeof q[k] !== 'string') return;
q[k] = vouvoyer(q[k]);
if (chapterId === 'agreg-08') {
q[k] = q[k].replace(/\\,\{\}\^\{t\}\s*u/g, '\\,u^{\\mathsf T}').replace(/(signature[^.]{0,20}\(\d), (\d\))/gi, '$1 ; $2');
}
});
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, m: vouvoyer(x.m) }));
return q;
}
const STATIC_SHARE = { 1: 0.35, 2: 0.35, 3: 0.45, 4: 0.6 };
const DEDICATED_SHARE = 0.7;
const api = {
AGREG_SOURCES: Object.assign({}, window.MathsGenerators.AGREG_SOURCES, SOURCES),
_agregGenerate(chapterId, tier) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
const ded = (window.MathsGenerators.AGREG_DEDICATED || {})[chapterId];
const sources = t <= 3 && window.MathsAdvancedGenerators ? SOURCES[chapterId] || [] : [];
if (!ded && !sources.length) return null;
if (Math.random() < STATIC_SHARE[t]) return null;
const useDed = ded && (!sources.length || Math.random() < DEDICATED_SHARE);
let q = null;
try {
q = useDed ? ded(t, chapterId) : licence(chapterId, sources, t);
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
if (EXTERNE.has(q.title)) q.statement = `(Programme de l'externe.) ${q.statement}`;
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${useDed ? 'ded' : 'lic'}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach((id) => {
api['generate' + id] = function (tier) {
return api._agregGenerate(id, tier);
};
});
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["agreg-25"] = "a050aa";
