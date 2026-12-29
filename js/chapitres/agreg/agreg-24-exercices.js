// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const NZ = (a, b) => U.randNonZero(a, b);
const pick = (arr) => U.randChoice(arr);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const mod = (a, n) => ((a % n) + n) % n;
const $ = (x) => `$${x}$`;
const txt = (n, d) => {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
};
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = String(exact);
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, t);
}
const FRAC = 'Donnez un entier ou une fraction irréductible.';
const askFrac = (id, t, title, skill, statement, n, d, distractors, h1, h2, sol) =>
ask(id, t, title, skill, statement, $(U.frac(n, d)), distractors.map((x) => (Array.isArray(x) ? (x[2] ? [$(U.frac(x[0], x[1])), x[2]] : $(U.frac(x[0], x[1]))) : $(x))), h1, h2, sol, txt(n, d), FRAC);
const DEDICATED = {
'agreg-24'(t, id) {
const fam = {
implicite() {
const [la, m] = pick([[1, 1], [1, 2], [2, 4], [1, 4], [2, 2], [3, 2], [3, 6], [2, 8]]);
const g = U.gcd(la, m), p = m / g, q = (m + la) / g;
const s = R(10, 25), k = R(1, Math.max(1, Math.floor(90 / (q * q))));
const T0 = s + k * q * q, T2 = s + k * p * p;
const h = m === 1 ? '1' : r`\frac{1}{${m}}`;
return ask(id, t, 'Refroidissement par un schéma implicite', 'Mettre en œuvre un schéma en temps',
r`La température d'un objet vérifie $T' = -${la === 1 ? '' : la}(T - ${s})$ avec $T(0) = ${T0}$. On applique deux pas du schéma d'Euler **implicite** avec $\Delta t = ${h}$. Quelle valeur $T_2$ obtient-on ?`,
$(T2), [[$(s + k * p * q), r`C'est $T_1$ : il reste un pas à effectuer.`],
[$(U.frac(s * p * p + k * q * q * (2 * p - q) ** 2, p * p)), r`C'est le résultat du schéma d'Euler **explicite**, où le second membre est pris à l'instant $t_n$.`],
[$(k * p * p), r`C'est l'écart entre $T_2$ et la température extérieure, et non la température elle-même.`],
[$(U.frac(T0 * p * p, q * q)), r`Le facteur de réduction s'applique à l'écart $T - ${s}$ avec la température extérieure, et non à $T$.`]],
r`Le schéma s'écrit $T_{n+1} = T_n - ${la === 1 ? '' : r`${la}`}\Delta t\,(T_{n+1} - ${s})$.`,
r`Posez $\theta_n = T_n - ${s}$ : alors $\theta_{n+1} = \frac{\theta_n}{1 + ${la === 1 ? '' : la}\Delta t}$.`,
r`Avec $\theta_n = T_n - ${s}$, on a $\theta_{n+1} = \frac{\theta_n}{1 + ${U.frac(la, m)}} = ${U.frac(p, q)}\,\theta_n$. Donc $\theta_2 = \big(${U.frac(p, q)}\big)^2 \times ${T0 - s} = ${k * p * p}$ et $T_2 = ${s} + ${k * p * p} = ${T2}$.`, T2);
},
operations() {
const n = R(8, 60);
const v = pick([
[r`résoudre un système triangulaire supérieur de taille $${n}$, à diagonale quelconque inversible, par remontée`, n * n, r`$1 + 3 + 5 + \cdots + (2n - 1) = n^2$`, r`Le calcul de $x_{n-i}$ demande $i$ multiplications, $i$ soustractions et une division.`],
[r`résoudre un système triangulaire inférieur de taille $${n}$ à diagonale **unité** par descente`, n * (n - 1), r`$0 + 2 + 4 + \cdots + 2(n - 1) = n(n - 1)$`, r`Le calcul de $x_i$ demande $i - 1$ multiplications et $i - 1$ soustractions, sans division.`],
[r`calculer le produit d'une matrice pleine de taille $${n} \times ${n}$ par un vecteur`, n * (2 * n - 1), r`$n(n + (n - 1)) = n(2n - 1)$`, r`Chaque coordonnée demande $n$ multiplications et $n - 1$ additions.`]
]);
const sys = v[1] !== n * (2 * n - 1), unite = v[1] === n * (n - 1);
return ask(id, t, 'Compter les opérations d\'un algorithme', 'Estimer le coût d\'un algorithme',
r`Combien d'opérations élémentaires (additions, soustractions, multiplications, divisions) faut-il pour ${v[0]} ?`,
$(v[1]), [[$(n * n), sys ? r`Vous avez compté des divisions : sont-elles utiles quand la diagonale est formée de $1$ ?` : r`C'est le nombre de multiplications seules. Combien d'additions faut-il en plus ?`],
[$(n * (n - 1)), sys ? r`Vous avez compté les multiplications et les soustractions. Et les divisions par les coefficients diagonaux ?` : r`C'est le nombre d'additions seules. Combien de multiplications faut-il en plus ?`],
[$(n * (2 * n - 1)), r`C'est le coût du produit d'une matrice pleine par un vecteur. Ici, près de la moitié des coefficients sont nuls.`],
[$(2 * n * n), sys ? r`Cela fait deux opérations pour chacun des $n^2$ coefficients d'une matrice pleine. Ici, près de la moitié des coefficients sont nuls.` : r`Pour ajouter $n$ produits, combien d'additions faut-il exactement ?`],
[$(n * (n + 1) / 2), sys ? r`C'est le nombre de coefficients d'une matrice triangulaire. Hors de la diagonale, chacun demande ${unite ? 'une multiplication et une soustraction' : 'deux opérations, et non une seule'}.` : r`C'est le nombre de coefficients d'une matrice triangulaire. Ici, la matrice est pleine.`]],
r`Comptez les opérations nécessaires pour une seule coordonnée du résultat.`, v[3],
r`${v[3]} Au total : ${v[2]}, soit $${v[1]}$ pour $n = ${n}$.`, v[1]);
},
pasChaleur() {
const nu = R(1, 6), m = R(4, 20);
return askFrac(id, t, 'Pas de temps et principe du maximum', 'Étudier la stabilité d\'un schéma',
r`On discrétise $\partial_tu = ${nu === 1 ? '' : nu}\,\partial_{xx}u$ par le schéma explicite centré
$$u_j^{n+1} = u_j^n + ${nu === 1 ? '' : nu}\frac{\Delta t}{\Delta x^2}\big(u_{j+1}^n - 2u_j^n + u_{j-1}^n\big), \qquad \Delta x = \frac{1}{${m}}.$$
Quel est le plus grand pas $\Delta t$ pour lequel $u_j^{n+1}$ est une moyenne pondérée, à coefficients positifs ou nuls, de $u_{j-1}^n$, $u_j^n$ et $u_{j+1}^n$ ?`,
1, 2 * nu * m * m, [[1, nu * m * m], [1, 2 * nu * m], [1, 4 * nu * m * m], [2, nu * m * m + 1]],
r`Regroupez les termes : quel est le coefficient de $u_j^n$ ?`,
r`Le coefficient de $u_j^n$ est $1 - ${2 * nu}\frac{\Delta t}{\Delta x^2}$ ; il doit rester positif ou nul.`,
r`Avec $\lambda = ${nu === 1 ? '' : nu}\frac{\Delta t}{\Delta x^2}$, $u_j^{n+1} = \lambda u_{j-1}^n + (1 - 2\lambda)u_j^n + \lambda u_{j+1}^n$. Les coefficients sont positifs ou nuls si et seulement si $\lambda \leq \frac{1}{2}$, soit $\Delta t \leq \frac{\Delta x^2}{${2 * nu}} = \frac{1}{${2 * nu} \times ${m}^2} = \frac{1}{${2 * nu * m * m}}$.`);
},
pasDeSchema() {
const q = pick([2, 3, 4]);
const u = [0, 1, 2, 3, 4].map(() => R(0, 9) * (q === 4 ? 2 : 1));
const step = (v) => v.map((x, j) => (v[j - 1] || 0) + (v[j + 1] || 0) + (q - 2) * x);
const w = step(step(u)), j = R(2, 4);
const one = step(u);
return askFrac(id, t, 'Deux pas d\'un schéma pour la chaleur', 'Mettre en œuvre un schéma en temps',
r`Une barre a ses deux extrémités maintenues à la température $0$. On connaît la température aux cinq points intérieurs : $u^0 = (${u.join(' ; ')})$. On applique deux fois le schéma explicite $u_j^{n+1} = u_j^n + \lambda(u_{j+1}^n - 2u_j^n + u_{j-1}^n)$ avec $\lambda = \frac{1}{${q}}$. Que vaut $u_{${j}}^2$, la température au point numéro $${j}$ après deux pas ?`,
w[j - 1], q * q, [[one[j - 1], q, r`C'est la température au point $${j}$ après un seul pas.`],
[w[j], q * q, r`C'est la température après deux pas, mais au point $${j + 1}$.`], [w[j - 2], q * q, r`C'est la température après deux pas, mais au point $${j - 1}$.`],
[u[j - 1], 1, r`C'est la température de départ au point $${j}$ : elle change à chaque pas.`]],
r`Calculez d'abord $u^1$ aux points voisins du point $${j}$.`,
r`Avec $\lambda = \frac{1}{${q}}$, $u_j^{n+1} = \frac{u_{j-1}^n + ${q === 2 ? '' : q === 3 ? 'u_j^n + ' : '2u_j^n + '}u_{j+1}^n}{${q}}$, avec $u_0^n = u_6^n = 0$.`,
r`Premier pas : $u^1 = \big(${one.map((x) => U.frac(x, q)).join(' ; ')}\big)$. Au second pas, le point $${j}$ reçoit $\lambda$ fois la somme de ses deux voisins${q === 2 ? '' : r`, plus $${U.frac(q - 2, q)}$ de sa propre valeur`} : $u_{${j}}^2 = ${U.frac(w[j - 1], q * q)}$.`);
},
pasSysteme() {
const b = NZ(-9, 9), a = Math.abs(b) + R(1, 12), S = a + Math.abs(b);
return askFrac(id, t, 'Pas critique pour un système amorti', 'Étudier la stabilité d\'un schéma',
r`On applique le schéma d'Euler **explicite** au système $X' = -MX$, avec $M = ${mat([[a, b], [b, a]])}$. Quel est le plus grand pas $\Delta t$ pour lequel la suite $(X_n)$ est bornée pour toute donnée initiale ?`,
2, S, [[2, a - Math.abs(b)], [1, S], [2, a], [2, 2 * a]],
r`La matrice $M$ est symétrique : diagonalisez-la.`,
r`Les valeurs propres de $M$ sont $${a - b}$ et $${a + b}$. Il faut $|1 - \lambda\Delta t| \leq 1$ pour chacune.`,
r`$X_{n+1} = (I_2 - \Delta t\,M)X_n$, et $M$ est diagonalisable en base orthonormée, de valeurs propres $${a - b}$ et $${a + b}$. La suite est toujours bornée si et seulement si $-1 \leq 1 - \lambda\Delta t$ pour chaque valeur propre $\lambda$, soit $\Delta t \leq \frac{2}{\lambda_{\max}} = ${U.frac(2, S)}$. La plus grande valeur propre impose le pas.`);
},
tridiagonale() {
const n = R(3, 6), d = R(2, 5), b = -R(1, 3), c = b;
const D = [1, d];
for (let i = 2; i <= n; i++) D.push(d * D[i - 1] - b * c * D[i - 2]);
return ask(id, t, 'Déterminant d\'une matrice de discrétisation', 'Exploiter la structure d\'une matrice',
r`Soit $D_n$ le déterminant de la matrice tridiagonale de taille $n$ dont les coefficients diagonaux valent $${d}$ et dont les coefficients situés juste au-dessus et juste au-dessous de la diagonale valent $${b}$. Calculez $D_{${n}}$.`,
$(D[n]), [$(D[n] + 1), $(D[n - 1]), $(d ** n), $(d * D[n - 1]), $(D[n] - 2)],
r`Développez selon la dernière ligne pour obtenir une relation de récurrence.`,
r`$D_n = ${d}D_{n-1} - ${b * c === 1 ? '' : b * c}D_{n-2}$, avec $D_0 = 1$ et $D_1 = ${d}$.`,
r`En développant selon la dernière ligne, $D_n = ${d}D_{n-1} - ${b * c === 1 ? '' : b * c}D_{n-2}$, avec la convention $D_0 = 1$. On obtient successivement $${D.slice(1).map((x, i) => `D_{${i + 1}} = ${x}`).join(', ')}$. Trois coefficients par ligne suffisent : le calcul est en $O(n)$ et non en $O(n^3)$.`, D[n]);
},
gradient() {
let a, b, c, g, n, D;
do {
a = R(1, 8); c = R(1, 8); b = R(-3, 3); g = [NZ(-4, 4), NZ(-4, 4)];
n = g[0] ** 2 + g[1] ** 2; D = a * g[0] ** 2 + 2 * b * g[0] * g[1] + c * g[1] ** 2;
} while (a * c - b * b <= 0);
return askFrac(id, t, 'Premier pas de la méthode du gradient', 'Minimiser une fonctionnelle quadratique',
r`Soit $J(X) = \frac{1}{2}\langle AX, X\rangle - \langle B, X\rangle$ avec $A = ${mat([[a, b], [b, c]])}$ et $B = ${mat([[g[0]], [g[1]]])}$. On part de $X_0 = 0$ et on pose $X_1 = X_0 - \rho\,\nabla J(X_0)$. Quelle valeur de $\rho$ rend $J(X_1)$ minimal ?`,
n, D, [[D, n], [n, 2 * D], [2, a + c], [1, Math.max(a, c)], [2 * n, D]],
r`Calculez $\nabla J(0)$, puis étudiez $J(\rho B)$ en fonction de $\rho$.`,
r`$J(\rho B) = \frac{\rho^2}{2}\langle AB, B\rangle - \rho\|B\|^2$ est un trinôme en $\rho$.`,
r`$\nabla J(X) = AX - B$, donc $\nabla J(0) = -B$ et $X_1 = \rho B$. Le trinôme $J(\rho B) = \frac{\rho^2}{2}\langle AB, B\rangle - \rho\|B\|^2$ est minimal pour $\rho = \frac{\|B\|^2}{\langle AB, B\rangle}$. Ici $\|B\|^2 = ${n}$ et $\langle AB, B\rangle = ${D}$, d'où $\rho = ${U.frac(n, D)}$.`);
},
repartition() {
const a = R(1, 6), b = R(1, 6), p = R(1, 4), q = R(1, 4), c = R(2, 12);
const N = c * c * a * b, D = p * p * b + q * q * a;
return askFrac(id, t, 'Répartir un effort au moindre coût', 'Optimiser sous contrainte',
r`Deux machines fournissent $x$ et $y$ unités, avec la contrainte $${U.poly([[p, 'x'], [q, 'y']])} = ${c}$. Le coût est $C(x, y) = ${U.poly([[a, 'x^2'], [b, 'y^2']])}$. Quel est le coût minimal ?`,
N, D, [[c * c, D], [N, 2 * D], [c * c * (a + b), (p + q) ** 2], [N + D, D]],
r`Écrivez que le gradient du coût est proportionnel au gradient de la contrainte.`,
r`$${2 * a}x = ${p === 1 ? '' : p}\mu$ et $${2 * b}y = ${q === 1 ? '' : q}\mu$ : exprimez $x$ et $y$ en fonction du multiplicateur $\mu$, puis utilisez la contrainte.`,
r`$C$ est strictement convexe et la contrainte est affine : le minimum est l'unique point critique lié. On a $x = \frac{${p === 1 ? '' : p}\mu}{${2 * a}}$ et $y = \frac{${q === 1 ? '' : q}\mu}{${2 * b}}$ ; la contrainte donne $\mu = ${U.frac(2 * a * b * c, D)}$. Le coût vaut $\frac{\mu}{2} \times ${c}$ (en multipliant les deux équations par $x$ et $y$ et en les ajoutant), soit $${U.frac(N, D)}$.`);
},
barre() {
const m = pick([4, 5, 6, 8]), j = R(1, m - 1), al = R(0, 8), be = R(0, 8), f = R(1, 12);
const N = 2 * m * m * al + 2 * m * (be - al) * j + f * j * (m - j), D = 2 * m * m;
return askFrac(id, t, 'Température d\'équilibre aux différences finies', 'Discrétiser un problème aux limites',
r`On résout $-u'' = ${f}$ sur $]0 ; 1[$ avec $u(0) = ${al}$ et $u(1) = ${be}$ par le schéma
$$\frac{-u_{j-1} + 2u_j - u_{j+1}}{h^2} = ${f}, \qquad 1 \leq j \leq ${m - 1}, \qquad h = \frac{1}{${m}}, \quad u_0 = ${al}, \quad u_{${m}} = ${be}.$$
Quelle est la valeur de $u_{${j}}$ ?`,
N, D, [[N - f * j * (m - j), D], [N + f * j * (m - j), D], [f * j * (m - j) + 1, D], [N + 1, D], [al + be, 2]],
r`Que donne la différence seconde d'un polynôme de degré $2$ ?`,
r`Pour un polynôme de degré au plus $3$, la différence seconde est exacte : la solution du schéma coïncide avec celle du problème continu aux points $jh$.`,
r`La solution exacte est le polynôme $u(x) = ${U.poly([[al, ''], [be - al, 'x']])} + \frac{${f}}{2}x(1 - x)$. La différence seconde d'un polynôme de degré $2$ est exacte, donc les $u(jh)$ vérifient le schéma, dont la matrice est inversible. Ainsi $u_{${j}} = u\big(\frac{${j}}{${m}}\big) = ${U.frac(N, D)}$. En général, le schéma ne serait que d'ordre $2$.`);
},
jacobienne() {
const x = R(1, 4), d = R(1, 3), c = d * x, e = R(1, 3), b = R(1, 4), a = e * x + R(1, 6);
const det = c * (a - e * x), tr = -e * x, wantDet = Math.random() < 0.5;
const y = U.frac(a - e * x, b), k = (v) => (v === 1 ? '' : v);
const v = wantDet ? det : tr;
return ask(id, t, 'Équilibre d\'un modèle à deux populations', 'Étudier la stabilité d\'un équilibre',
r`Deux populations vérifient $x' = x(${a} - ${k(e)}x - ${k(b)}y)$ et $y' = y(-${c} + ${k(d)}x)$. Soit $(x_*, y_*)$ l'équilibre dont les deux coordonnées sont strictement positives. Calculez ${wantDet ? 'le déterminant' : 'la trace'} de la matrice jacobienne du système en ce point.`,
$(v), [$(wantDet ? tr : det), $(-v), $(wantDet ? a * c : a - c), $(v + 1), $(wantDet ? det + c : tr - e)],
r`À l'équilibre, les deux parenthèses sont nulles.`,
r`$x_* = ${x}$ et $y_* = ${y}$. En dérivant, les termes contenant une parenthèse nulle disparaissent.`,
r`$x_* = \frac{${c}}{${d}} = ${x}$ et $y_* = ${y}$. La jacobienne y vaut $\begin{pmatrix} -${k(e)}x_* & -${k(b)}x_* \\ ${k(d)}y_* & 0 \end{pmatrix}$. Sa trace est $${tr}$ et son déterminant $${b * d === 1 ? '' : b * d}x_*y_* = ${det}$. La trace est strictement négative et le déterminant strictement positif : l'équilibre est asymptotiquement stable.`, v);
}
};
const byTier = {
1: ['implicite', 'operations', 'pasChaleur'],
2: ['pasDeSchema', 'pasSysteme', 'tridiagonale'],
3: ['gradient', 'repartition', 'barre'],
4: ['jacobienne', 'repartition', 'barre', 'gradient']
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
'agreg-24': []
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-24"] = "a050aa";
