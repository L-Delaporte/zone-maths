// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const NZ = (a, b) => U.randNonZero(a, b);
const pick = (arr) => U.randChoice(arr);
const inp = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = U.gcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const F = (n, d) => U.frac(n, d);
const P = (n, d = 1, m = r`\pi`) => U.poly([[F(n, d), m]]);
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
const sum = (list) => { let n = 0, d = 1; list.forEach(([a, b]) => { n = n * b + a * d; d *= b; const g = U.gcd(n, d); n /= g; d /= g; }); return d < 0 ? [-n, -d] : [n, d]; };
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = String(exact);
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, t);
}
const DEDICATED = {
'agreg-18'(t, id) {
const fam = {
residuMultiple() {
const n = t === 1 ? R(2, 3) : R(3, 5), b = NZ(-3, 3), p0 = NZ(-4, 4), p1 = t === 1 && Math.random() < 0.4 ? 0 : NZ(-4, 4);
const [u, d] = sum([[p0 * Math.pow(b, n - 1), fact(n - 1)], [p1 * Math.pow(b, n - 2), fact(n - 2)]]);
const ebz = `e^{${b === 1 ? '' : b === -1 ? '-' : b}z}`;
const num = p1 === 0 ? U.coefStr(p0, ebz) : `(${U.poly([[p1, 'z'], [p0, '']])})${ebz}`;
const c = (k) => F(Math.pow(b, k), fact(k));
const zp = (k) => (k === 0 ? 'z^0' : k === 1 ? 'z' : `z^{${k}}`);
return ask(id, t, 'Résidu en un pôle multiple à l\'origine', 'Calculer un résidu',
r`Calculez le résidu en $0$ de $f(z) = \dfrac{${num}}{z^${n}}$.`,
`$${F(u, d)}$`, [[`$${F(p0 * Math.pow(b, n), fact(n))}$`, r`Vous avez utilisé la puissance $z^${n}$ du numérateur. Après division par $z^${n}$, laquelle donne un terme en $\frac1z$ ?`],
[`$${F(p0 * Math.pow(b, n - 1), fact(n - 1))}$`, r`Le terme $${U.coefStr(p1, 'z')}$ du premier facteur contribue lui aussi : par quelle puissance de l'exponentielle faut-il le multiplier ?`],
[`$${p0 * Math.pow(b, n - 1) + p1 * Math.pow(b, n - 2)}$`, r`Vous avez oublié les factorielles dans le développement de $${ebz}$.`],
[`$${F(-u, d)}$`, b < 0 ? r`Reprenez les signes : ceux des puissances de $${b}$ dans le développement de $${ebz}$, et ceux du premier facteur.` : r`Reprenez les signes du premier facteur du numérateur. Les coefficients du développement de $${ebz}$ sont tous positifs.`],
[`$${p0}$`, r`C'est la valeur du numérateur en $0$ : ce serait le résidu si le pôle était simple. Quel est l'ordre du pôle ici ?`]],
r`Le résidu est un coefficient du numérateur développé en série entière : lequel ?`,
r`Il faut le coefficient de $${zp(n - 1)}$ dans le numérateur, donc les coefficients de $${zp(n - 1)}$ et de $${zp(n - 2)}$ dans $${ebz}$.`,
r`Dans $${ebz}$, le coefficient de $${zp(n - 1)}$ est $${c(n - 1)}$ et celui de $${zp(n - 2)}$ est $${c(n - 2)}$. Le coefficient de $${zp(n - 1)}$ dans le numérateur, qui est le résidu cherché, vaut ${p1 === 0 ? r`$${p0} \times ${U.paren(c(n - 1))} = ${F(u, d)}$` : r`$${p0} \times ${U.paren(c(n - 1))} ${p1 < 0 ? '-' : '+'} ${Math.abs(p1)} \times ${U.paren(c(n - 2))} = ${F(u, d)}$`}.`, inp(u, d));
},
cercle() {
let poles, al, be, Rn, inside;
do {
poles = U.pickDistinct([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5], 3).sort((x, y) => x - y);
al = R(-3, 3); be = NZ(-5, 5); Rn = pick([3, 5, 7, 9]);
inside = poles.filter((p) => Math.abs(p) * 2 < Rn);
} while (!inside.length || inside.length === 3 || poles.some((p) => al * p + be === 0));
const res = (p) => { const o = poles.filter((q) => q !== p); return [al * p + be, (p - o[0]) * (p - o[1])]; };
const [n, d] = sum(inside.map(res));
const all = sum(poles.filter((p) => !inside.includes(p)).map(res));
const den = poles.map((p) => `(z ${U.formatSign(-p)})`).join('');
return ask(id, t, 'Intégrale sur un cercle centré en 0', 'Appliquer le théorème des résidus',
r`Calculez $\displaystyle\frac{1}{2i\pi}\int_{|z| = \frac{${Rn}}{2}}\frac{${U.poly([[al, 'z'], [be, '']])}}{${den}}\,dz$, le cercle étant parcouru une fois dans le sens direct.`,
`$${F(n, d)}$`, [[`$${F(all[0], all[1])}$`, r`C'est la somme des résidus aux pôles extérieurs au cercle. Comparez le module de chaque pôle au rayon $\frac{${Rn}}{2}$.`],
[`$${F(...sum(inside.map((p) => [1, res(p)[1]])))}$`, r`Le résidu en un pôle simple contient aussi la valeur du numérateur en ce pôle : l'avez-vous calculée ?`],
['$0$', r`C'est la somme des résidus en tous les pôles. Sont-ils tous à l'intérieur du cercle ?`]],
r`Tous les pôles sont simples, mais tous ne comptent pas : comparez leur module au rayon $\frac{${Rn}}{2}$.`,
r`${inside.length === 1 ? 'Un seul pôle est' : 'Deux pôles sont'} à l'intérieur du cercle. En un pôle simple $a$, le résidu est $\lim_{z \to a}(z - a)f(z)$.`,
r`${inside.length === 1 ? r`Seul le pôle $${inside[0]}$ est` : r`Les pôles $${inside.join('$ et $')}$ sont`} à l'intérieur du cercle. ${inside.map((p) => { const [a, b] = res(p); return r`Le résidu en $${p}$ est $\frac{${a}}{${poles.filter((q) => q !== p).map((q) => U.paren(p - q)).join(r` \times `)}} = ${F(a, b)}$.`; }).join(' ')} ${inside.length === 1 ? r`L'intégrale normalisée vaut donc $${F(n, d)}$.` : r`Leur somme vaut $${F(n, d)}$.`}`, inp(n, d));
},
droite() {
const kind = R(0, 2);
let a = R(1, 7), b = R(1, 7);
while (kind < 2 && a === b) b = R(1, 7);
if (kind < 2 && a > b) [a, b] = [b, a];
const fa = `(x^2 + ${a * a})`, fb = `(x^2 + ${b * b})`;
let n, d, f, sol;
if (kind === 0) {
n = 1; d = a * b * (a + b); f = r`\frac{dx}{${fa}${fb}}`;
sol = r`Pôles du demi-plan supérieur : $${a === 1 ? '' : a}i$ et $${b}i$, simples. Les résidus sont $\frac{1}{${2 * a}i \times ${b * b - a * a}}$ et $\frac{1}{${2 * b}i \times (${a * a - b * b})}$. L'intégrale vaut $2i\pi$ fois leur somme : $\frac{\pi}{${b * b - a * a}}\left(${F(1, a)} - ${F(1, b)}\right) = ${P(n, d)}$.`;
} else if (kind === 1) {
n = 1; d = a + b; f = r`\frac{x^2\,dx}{${fa}${fb}}`;
sol = r`Pôles du demi-plan supérieur : $${a === 1 ? '' : a}i$ et $${b}i$, simples. Les résidus sont $\frac{-${a * a}}{${2 * a}i \times ${b * b - a * a}}$ et $\frac{-${b * b}}{${2 * b}i \times (${a * a - b * b})}$. L'intégrale vaut $2i\pi$ fois leur somme : $\frac{\pi(${b} - ${a})}{${b * b - a * a}} = ${P(n, d)}$.`;
} else {
n = 1; d = 2 * a * a * a; f = r`\frac{dx}{${fa}^2}`;
sol = r`Seul pôle du demi-plan supérieur : $${a === 1 ? '' : a}i$, double. Le résidu est la dérivée de $(z + ${a === 1 ? '' : a}i)^{-2}$ en ce point : $\frac{-2}{(${2 * a}i)^3} = \frac{1}{${4 * a * a * a}i}$. L'intégrale vaut $2i\pi \times \frac{1}{${4 * a * a * a}i} = ${P(n, d)}$.`;
}
return ask(id, t, 'Intégrale rationnelle sur la droite réelle', 'Appliquer le théorème des résidus',
r`On écrit $\displaystyle\int_{-\infty}^{+\infty}${f} = k\pi$. Donnez $k$.`,
`$${F(n, d)}$`, [`$${F(2, d)}$`, `$${F(1, a * a * b * b + 1)}$`, `$${F(1, d + 1)}$`, `$${F(1, 2 * d)}$`],
r`Fermez le contour par un grand demi-cercle dans le demi-plan supérieur : quels pôles contient-il ?`,
kind === 2 ? r`Le pôle $${a === 1 ? '' : a}i$ est double : le résidu s'obtient par une dérivée.` : r`Les pôles $${a === 1 ? '' : a}i$ et $${b}i$ sont simples ; le demi-cercle ne contribue pas à la limite.`,
r`Sur un demi-cercle de rayon $\rho$, l'intégrande est $O(\rho^{-2})$ : sa contribution tend vers $0$. ${sol}`, inp(n, d));
},
trigo() {
const [A, B, H] = pick([[5, 3, 4], [5, 4, 3], [13, 5, 12], [13, 12, 5], [17, 8, 15], [17, 15, 8], [25, 7, 24], [25, 24, 7], [10, 6, 8], [10, 8, 6]]);
const s = pick([1, -1]), fn = pick([r`\cos`, r`\sin`]), c = R(1, 4);
const n = 2 * c, d = H;
return ask(id, t, 'Intégrale trigonométrique par les résidus', 'Appliquer le théorème des résidus',
r`On écrit $\displaystyle\int_0^{2\pi}\frac{${c === 1 ? '' : c + r`\,`}d\theta}{${A} ${s > 0 ? '+' : '-'} ${B}${fn}\theta} = k\pi$. Donnez $k$.`,
`$${F(n, d)}$`, [[`$${F(n, A)}$`, r`Vous avez remplacé le dénominateur par sa valeur moyenne $${A}$ : la moyenne de l'inverse n'est pas l'inverse de la moyenne.`],
[`$${F(c, d)}$`, r`Reprenez les facteurs $2$ : celui de $2i\pi$, et celui qui vient de l'écriture du cosinus ou du sinus avec $z$ et $\frac1z$.`],
[`$${F(n, A + B)}$`, r`Vous avez remplacé le dénominateur par son maximum $${A + B}$ : cela donne seulement une minoration de l'intégrale.`],
[`$${F(2 * n, d)}$`, r`Reprenez le résidu : la dérivée d'un trinôme $\alpha z^2 + \beta z + \gamma$ en une racine vaut $\pm\sqrt{\Delta}$. Que vaut ici le discriminant ?`]],
r`Posez $z = e^{i\theta}$ et ramenez-vous au cercle unité.`,
r`Le dénominateur devient un trinôme du second degré en $z$, dont une seule racine est de module inférieur à $1$. Son discriminant fait apparaître $\sqrt{${A}^2 - ${B}^2} = ${H}$.`,
(s > 0 && fn === r`\cos` ? '' : r`Par translation de $\theta$, on se ramène à $${A} + ${B}\cos\theta$. `) + r`Avec $z = e^{i\theta}$, l'intégrale est $\displaystyle\int_{|z| = 1}\frac{${2 * c}\,dz}{i(${B}z^2 + ${2 * A}z + ${B})}$. Les racines du trinôme sont $\frac{-${A} \pm ${H}}{${B}}$, de produit $1$ : seule $\frac{-${A} + ${H}}{${B}}$ est dans le disque unité, et le résidu y vaut $\frac{${2 * c}}{i \times 2 \times ${H}}$. L'intégrale vaut $2i\pi \times \frac{${c}}{${H}i} = ${P(n, d)}$.`, inp(n, d));
},
rouche() {
let ex, co, rho, vals, k, tot;
do {
rho = R(1, 2);
const n = R(5, 9), m = R(2, n - 2), l = R(1, Math.max(1, m - 1));
ex = l < m ? [n, m, l, 0] : [n, m, 0];
co = ex.map((_, i) => (i === 0 ? pick([1, 1, 2]) : NZ(-4, 4)));
co[1] = NZ(-1, 1) * R(4, 12) * (rho === 2 ? pick([1, 2, 3]) : 1);
vals = ex.map((e, i) => Math.abs(co[i]) * Math.pow(rho, e));
tot = vals.reduce((x, y) => x + y, 0);
k = vals.findIndex((v) => 2 * v > tot);
} while (k < 0 || k > 1);
const Pz = U.poly(ex.map((e, i) => [co[i], e === 0 ? '' : e === 1 ? 'z' : `z^${e}`]));
const dom = U.coefStr(co[k], ex[k] === 1 ? 'z' : `z^${ex[k]}`);
return ask(id, t, 'Zéros d\'un polynôme dans un disque', 'Appliquer le théorème de Rouché',
r`Combien le polynôme $P(z) = ${Pz}$ a-t-il de zéros, comptés avec multiplicité, dans le disque $\{|z| < ${rho}\}$ ?`,
`$${ex[k]}$`, [`$${ex[0]}$`, `$${ex[1]}$`, `$${ex[k] + 1}$`, `$${Math.max(0, ex[0] - ex[k])}$`, '$0$'],
r`Comparez les modules des différents termes de $P$ sur le cercle $|z| = ${rho}$.`,
r`Sur ce cercle, l'un des termes a un module strictement supérieur à la somme des modules des autres.`,
r`Pour $|z| = ${rho}$, le terme $${dom}$ a pour module $${vals[k]}$, et la somme des modules des autres termes vaut $${tot - vals[k]} < ${vals[k]}$. Par le théorème de Rouché, $P$ a autant de zéros que $${dom}$ dans le disque : $${ex[k]}$.`, ex[k]);
},
rayon() {
const [u, q, H] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17]]);
const z0 = R(-4, 4), p = z0 + pick([u, -u]);
const quad = U.poly([[1, 'z^2'], [-2 * p, 'z'], [p * p + q * q, '']]);
let s = null;
if (t >= 2) do { s = z0 + NZ(-H - 5, H + 5); } while (s === 0);
const v = s === null ? H : Math.min(H, Math.abs(s - z0));
const f = s === null ? r`\dfrac{e^z}{${quad}}` : r`\dfrac{e^z}{(z ${U.formatSign(-s)})(${quad})}`;
return ask(id, t, 'Rayon de convergence par les singularités', 'Exploiter l\'analyticité',
r`Quel est le rayon de convergence de la série de Taylor en $${z0}$ de la fonction $f(z) = ${f}$ ?`,
`$${v}$`, [[`$${H}$`, r`C'est la distance de $${z0}$ aux deux pôles non réels. L'autre pôle est-il plus proche ?`],
s === null ? '' : [`$${Math.abs(s - z0)}$`, r`C'est la distance de $${z0}$ au pôle réel. Les pôles non réels sont-ils plus proches ?`],
[`$${u}$`, r`C'est l'écart entre $${z0}$ et la partie réelle des pôles non réels. La distance se mesure dans le plan complexe.`],
[`$${q}$`, r`C'est la partie imaginaire d'un pôle, en valeur absolue. La distance se mesure à partir de $${z0}$.`],
[`$${u + q}$`, r`Vous avez ajouté les écarts horizontal et vertical : dans le plan complexe, la distance est le module de la différence.`]],
r`Où $f$ cesse-t-elle d'être holomorphe ?`,
r`Le trinôme a pour racines $${p} \pm ${q}i$. Calculez la distance de $${z0}$ à chaque pôle.`,
r`Les pôles de $f$ sont $${p} \pm ${q}i$${s === null ? '' : r` et $${s}$`} : $e^z$ ne s'annule pas, donc aucune simplification n'est possible. ${r`La distance de $${z0}$ aux pôles $${p} \pm ${q}i$ est $\sqrt{${u}^2 + ${q}^2} = ${H}$`}${s === null ? '' : r`, et sa distance à $${s}$ est $${Math.abs(s - z0)}$`}. La série converge sur le plus grand disque ouvert où $f$ est holomorphe, et pas au-delà, car $|f|$ tend vers l'infini en un pôle : le rayon est $${v}$.`, v);
},
ordre() {
const B = [[r`\sin z`, 1], [r`(1 - \cos z)`, 2], [r`(\sin z - z)`, 3], [r`(e^z - 1)`, 1], [r`(e^z - 1 - z)`, 2]];
const D = [['z', 1], [r`(e^z - 1)`, 1], [r`\sin z`, 1]];
let n1, n2, dd, p1, p2, pd, v;
do {
[n1, n2] = U.pickDistinct(B, 2); dd = pick(D);
p1 = R(1, 3); p2 = R(1, 2); pd = R(1, 9);
if (t === 1) p2 = 0;
v = n1[1] * p1 + n2[1] * p2 - pd * dd[1];
} while (v === 0 || dd[0] === n1[0] || (p2 && dd[0] === n2[0]));
const pw = ([s], e) => (e === 0 ? '' : e === 1 ? s : /^\\sin z$/.test(s) ? r`\sin^${e}z` : `${s}^${e}`);
const num = pw(n1, p1) + (p2 ? r`\,` + pw(n2, p2) : '');
const N = n1[1] * p1 + n2[1] * p2;
return ask(id, t, 'Ordre d\'annulation ou d\'explosion en 0', 'Classer une singularité isolée',
r`Soit $f(z) = \dfrac{${num}}{${pw(dd, pd)}}$. Quel est l'entier relatif $m$ tel que $z^{-m}f(z)$ ait une limite finie et non nulle quand $z \to 0$ ?`,
`$${v}$`, [[`$${-v}$`, r`Vérifiez le sens : $z^{-m}f(z)$ a une limite finie non nulle quand $f(z)$ se comporte comme $z^m$, avec $m$ positif pour un zéro et négatif pour un pôle.`],
[`$${N}$`, r`C'est l'ordre d'annulation du numérateur. Le dénominateur s'annule lui aussi en $0$.`],
[`$${p1 + p2 - pd}$`, r`Vous avez compté chaque facteur à l'ordre $1$. Un développement limité montre que l'un d'eux s'annule à un ordre plus grand.`],
[`$${N + pd}$`, r`Vous avez ajouté l'ordre du dénominateur : que fait un facteur qui s'annule quand il est au dénominateur ?`]],
r`Cherchez l'ordre d'annulation en $0$ de chaque facteur.`,
r`Un développement limité donne le premier terme non nul de chaque facteur ; les ordres s'ajoutent dans un produit et se retranchent dans un quotient.`,
r`En $0$, ${[n1].concat(p2 ? [n2] : []).map(([s, o]) => r`$${s}$ s'annule à l'ordre $${o}$`).join(' et ')}. Le numérateur s'annule donc à l'ordre $${N}$ et le dénominateur à l'ordre $${pd}$. D'où $m = ${N} - ${pd} = ${v}$ : ${v > 0 ? r`la singularité est éliminable, et $f$ prolongée a un zéro d'ordre $${v}$.` : r`$0$ est un pôle d'ordre $${-v}$.`}`, v);
},
indice() {
const [p, q] = U.pickDistinct([-4, -3, -2, -1, 1, 2, 3, 4], 2);
let a, b, c;
do { a = R(1, 7); b = R(1, 7); c = Math.random() < 0.5 ? 0 : R(1, 3); } while (Math.max(a, b, c) * 2 <= a + b + c);
const e = (n) => `e^{${n === 1 ? '' : n === -1 ? '-' : n}it}`;
const list = [[a, p], [b, q]].concat(c ? [[c, 0]] : []).sort((x, y) => y[1] - x[1]);
const [m, v] = list.reduce((x, y) => (y[0] > x[0] ? y : x));
const others = a + b + c - m;
return ask(id, t, 'Indice d\'un chemin par rapport à 0', 'Calculer un indice',
r`Soit $\gamma(t) = ${U.poly(list.map(([k, n]) => [k, n === 0 ? '' : e(n)]))}$ pour $t \in [0 ; 2\pi]$. Calculez l'indice de $\gamma$ par rapport à $0$.`,
`$${v}$`, [`$${p + q}$`, `$${v === p ? q : p}$`, `$${-v}$`, '$0$', `$${v + 1}$`],
r`L'un des termes a un module plus grand que la somme des modules des autres.`,
v === 0 ? r`Le terme constant domine : le chemin reste-t-il dans un disque qui évite $0$ ?` : r`Mettez $${m === 1 ? '' : m}${e(v)}$ en facteur. Dans quel disque l'autre facteur reste-t-il ?`,
v === 0 ? r`$|\gamma(t) - ${m}| \leq ${others} < ${m}$ : le chemin reste dans un disque qui ne contient pas $0$, donc l'indice est $0$.`
: r`$\gamma(t) = ${m === 1 ? '' : m}${e(v)}w(t)$ avec $|w(t) - 1| \leq \frac{${others}}{${m}} < 1$. Le chemin $w$ reste dans un disque qui ne contient pas $0$ : son indice est nul. L'indice d'un produit étant la somme des indices, celui de $\gamma$ est $${v}$.`, v);
}
};
const byTier = {
1: ['residuMultiple', 'ordre', 'indice', 'rayon'],
2: ['cercle', 'rayon', 'ordre', 'residuMultiple'],
3: ['droite', 'trigo', 'rouche', 'cercle'],
4: ['rouche', 'droite', 'trigo', 'residuMultiple']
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
'agreg-18': []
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-18"] = "a050aa";
