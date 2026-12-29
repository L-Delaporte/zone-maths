// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenOraux.js, js/agregGenerators.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const melange = (arr) => U.shuffleArray(arr);
const sum = (l) => l.reduce((x, y) => x + y, 0);
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
function Q(n, d = 1) {
if (d < 0) { n = -n; d = -d; }
const g = U.gcd(n, d);
n = n / g + 0; d /= g;
return { n, d, tex: d === 1 ? String(n) : r`${n < 0 ? '-' : ''}\frac{${Math.abs(n)}}{${d}}`, txt: d === 1 ? String(n) : `${n}/${d}` };
}
const add = (x, y) => Q(x.n * y.d + y.n * x.d, x.d * y.d);
const val = (x) => x.n / x.d;
function lin(T) {
let s = '';
for (const [c, v] of T) {
if (!c) continue;
const a = Math.abs(c), u = v ? (a === 1 ? v : a + v) : String(a);
s += s ? (c < 0 ? ' - ' : ' + ') + u : (c < 0 ? '-' : '') + u;
}
return s || '0';
}
const nb = (n) => (n < 0 ? '-' : '') + String(Math.abs(n)).replace(/\B(?=(\d{3})+$)/g, () => (Math.abs(n) >= 10000 ? '\\,' : ''));
const ech = (x) => (x.d === 1 ? nb(x.n) : r`\frac{${nb(x.n)}}{${x.d}}`);
const xp = (k, v = 'x') => (k === 0 ? '1' : k === 1 ? v : `${v}^{${k}}`);
function cherche(tirage, convient) {
for (let i = 0; i < 2000; i++) { const x = tirage(); if (convient(x)) return x; }
throw new Error('aucun tirage ne convient');
}
function saisie(id, t, o) {
const v = typeof o.v === 'number' ? Q(o.v) : o.v, vus = new Set([v.txt]), fautes = [];
for (const [a, m] of o.fautes || []) {
const x = typeof a === 'number' ? (Number.isInteger(a) ? Q(a) : null) : a;
if (!x || !Number.isFinite(x.n) || !x.d || vus.has(x.txt)) continue;
vus.add(x.txt);
fautes.push({ a: x.txt, m });
}
if (v.d > 1 && Math.abs(val(v)) < 0.1 && !vus.has('0')) fautes.push({ a: '0', m: 'La valeur cherchée est petite, mais elle n\'est pas nulle : donnez sa valeur exacte.' });
return {
type: 'exact', chapterId: id, tier: t, title: o.titre, skill: o.skill,
statement: `${o.enonce}\n\n*${o.consigne || (o.entier ? 'Saisir un nombre entier.' : 'Saisir un entier ou une fraction irréductible, par exemple 5/7.')}*`,
answer: v.txt, fautes, hint1: o.h1, hint2: o.h2, solution: o.sol
};
}
function choix(id, t, o) {
const all = melange([[o.bon, 'C\'est la réponse attendue.'], ...melange(o.faux).slice(0, 3)]);
return {
type: 'mcq', chapterId: id, tier: t, title: o.titre, skill: o.skill, statement: o.enonce,
options: all.map((x) => x[0]), explanations: all.map((x) => x[1]), answer: o.bon, correctIndex: all.findIndex((x) => x[0] === o.bon),
hint1: o.h1, hint2: o.h2, solution: o.sol
};
}
function ordonner(id, t, titre, banque) {
const p = pick(banque);
return Object.assign(window.MathsGenerators._orderQuestion({
titre, competence: 'Organiser une démonstration', sujet: p.sujet, etapes: p.etapes, retenir: p.retenir, indice: p.indice
}), { chapterId: id, tier: t });
}
const DEDICATED = {
'agreg-26'(t, id) {
const IMPL = [
{ c: r`Soit $f : \mathbb{R} \to \mathbb{R}$.`, A: r`$f$ est dérivable`, nA: r`$f$ n'est pas dérivable`, B: r`$f$ est continue`, nB: r`$f$ n'est pas continue`, r: r`$x \mapsto |x|$ est continue, mais pas dérivable en $0$` },
{ c: r`Soit $(u_n)$ une suite réelle.`, A: r`$(u_n)$ converge`, nA: r`$(u_n)$ diverge`, B: r`$(u_n)$ est bornée`, nB: r`$(u_n)$ n'est pas bornée`, r: r`la suite de terme général $(-1)^n$ est bornée et diverge` },
{ c: r`Soit $(u_n)$ une suite réelle.`, A: r`la série $\sum u_n$ converge`, nA: r`la série $\sum u_n$ diverge`, B: r`$(u_n)$ tend vers $0$`, nB: r`$(u_n)$ ne tend pas vers $0$`, r: r`$\frac{1}{n}$ tend vers $0$, et la série harmonique diverge` },
{ c: r`Soit $A \in \mathcal{M}_n(\mathbb{R})$, avec $n \geq 2$.`, A: r`$A$ a $n$ valeurs propres réelles distinctes`, nA: r`$A$ a moins de $n$ valeurs propres réelles distinctes`, B: r`$A$ est diagonalisable sur $\mathbb{R}$`, nB: r`$A$ n'est pas diagonalisable sur $\mathbb{R}$`, r: r`la matrice $I_n$ est diagonale et n'a qu'une valeur propre` },
{ c: r`Soit $G$ un groupe.`, A: r`$G$ est cyclique`, nA: r`$G$ n'est pas cyclique`, B: r`$G$ est abélien`, nB: r`$G$ n'est pas abélien`, r: r`$(\mathbb{Z}/2\mathbb{Z})^2$ est abélien et n'est pas cyclique` },
{ c: r`Soit $f : [0 ; 1] \to \mathbb{R}$.`, A: r`$f$ est de classe $\mathcal{C}^1$`, nA: r`$f$ n'est pas de classe $\mathcal{C}^1$`, B: r`$f$ est lipschitzienne`, nB: r`$f$ n'est pas lipschitzienne`, r: r`$x \mapsto \left|x - \frac{1}{2}\right|$ est lipschitzienne, sans être dérivable en $\frac{1}{2}$` },
{ c: r`Soit $K$ une partie de $\mathbb{R}^d$.`, A: r`$K$ est compacte`, nA: r`$K$ n'est pas compacte`, B: r`$K$ est fermée`, nB: r`$K$ n'est pas fermée`, r: r`$\mathbb{R}^d$ est fermé dans lui-même, et n'est pas compact` },
{ c: r`Soit $X$ et $Y$ deux variables aléatoires réelles bornées.`, A: r`$X$ et $Y$ sont indépendantes`, nA: r`$X$ et $Y$ ne sont pas indépendantes`, B: r`$\operatorname{Cov}(X, Y) = 0$`, nB: r`$\operatorname{Cov}(X, Y) \neq 0$`, r: r`si $X$ est uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = X^2$, la covariance est nulle, sans indépendance` },
{ c: r`Soit $C$ une partie non vide de $\mathbb{R}^2$.`, A: r`$C$ est convexe`, nA: r`$C$ n'est pas convexe`, B: r`$C$ est connexe`, nB: r`$C$ n'est pas connexe`, r: r`un cercle est connexe et n'est pas convexe` },
{ c: r`Soit $A \in \mathcal{M}_n(\mathbb{C})$, avec $n \geq 2$.`, A: r`$A$ est nilpotente`, nA: r`$A$ n'est pas nilpotente`, B: r`$\det A = 0$`, nB: r`$\det A \neq 0$`, r: r`la matrice diagonale $\operatorname{diag}(1, 0, \dots, 0)$ a un déterminant nul, et n'est pas nilpotente` },
{ c: r`Soit $A$ un anneau commutatif non nul.`, A: r`$A$ est un corps`, nA: r`$A$ n'est pas un corps`, B: r`$A$ est intègre`, nB: r`$A$ n'est pas intègre`, r: r`$\mathbb{Z}$ est intègre et n'est pas un corps` },
{ c: r`Soit $(f_n)$ une suite de fonctions de $\mathbb{R}$ dans $\mathbb{R}$.`, A: r`$(f_n)$ converge uniformément`, nA: r`$(f_n)$ ne converge pas uniformément`, B: r`$(f_n)$ converge simplement`, nB: r`$(f_n)$ ne converge pas simplement`, r: r`la suite de fonctions $x \mapsto \frac{x}{n}$ converge simplement vers $0$ sur $\mathbb{R}$, mais pas uniformément` },
{ c: r`Soit $P \in \mathbb{R}[X]$ un polynôme non constant.`, A: r`$P$ est de degré impair`, nA: r`$P$ est de degré pair`, B: r`$P$ a une racine réelle`, nB: r`$P$ n'a pas de racine réelle`, r: r`$X^2 - 1$ a des racines réelles et son degré est pair` },
{ c: r`Soit $u$ un endomorphisme d'un espace euclidien.`, A: r`$u$ est une isométrie`, nA: r`$u$ n'est pas une isométrie`, B: r`$u$ est bijectif`, nB: r`$u$ n'est pas bijectif`, r: r`$2\,\mathrm{id}$ est bijectif et double les normes` }
];
const THEO = [
{ l: 1, s: r`$f$ est une fonction de $[a ; b]$ dans $\mathbb{R}$, avec $a < b$.`, but: r`il existe $c \in \left]a ; b\right[$ tel que $f'(c) = 0$ (théorème de Rolle)`,
h: [[r`$f$ est continue sur $[a ; b]$`, r`sur $[0 ; 1]$, la fonction égale à $x$ pour $x < 1$ et à $0$ en $1$ n'a pas de dérivée nulle`], [r`$f$ est dérivable sur $\left]a ; b\right[$`, r`$x \mapsto |x|$ sur $[-1 ; 1]$ n'a pas de dérivée nulle`], [r`$f(a) = f(b)$`, r`$x \mapsto x$ a une dérivée constante égale à $1$`]],
x: [r`$f$ est bornée sur $[a ; b]$`, r`$f$ est de signe constant sur $[a ; b]$`, r`$f(a)$ et $f(b)$ sont positifs`] },
{ l: 1, s: r`$f$ est une fonction d'une partie $K$ de $\mathbb{R}^d$ dans $\mathbb{R}$.`, but: r`$f$ est bornée et atteint son maximum`,
h: [[r`$K$ est non vide`, r`une fonction définie sur l'ensemble vide n'atteint rien`], [r`$K$ est fermée et bornée`, r`$x \mapsto x$ n'atteint pas de maximum sur $[0 ; 1[$`], [r`$f$ est continue sur $K$`, r`sur $[0 ; 1]$, la fonction égale à $x$ pour $x < 1$ et à $0$ en $1$ n'atteint pas sa borne supérieure`]],
x: [r`$K$ est convexe`, r`$f$ est positive`, r`$K$ est connexe`] },
{ l: 1, s: r`$a$, $b$ et $c$ sont trois entiers non nuls.`, but: r`$a$ divise $c$ (lemme de Gauss)`,
h: [[r`$a$ divise $bc$`, r`$2$ est premier avec $3$ et ne divise pas $5$`], [r`$a$ et $b$ sont premiers entre eux`, r`$4$ divise $2 \times 2$ sans diviser $2$`]],
x: [r`$b$ est un nombre premier`, r`$a$ ne divise pas $b$`, r`$b$ et $c$ sont premiers entre eux`] },
{ l: 1, s: r`$a$ et $p$ sont deux entiers, avec $p \geq 2$.`, but: r`$a^{p-1} \equiv 1 \pmod p$ (petit théorème de Fermat)`,
h: [[r`$p$ est un nombre premier`, r`$2^{8} = 256 \equiv 4 \pmod 9$`], [r`$p$ ne divise pas $a$`, r`si $p$ divise $a$, alors $a^{p-1} \equiv 0 \pmod p$`]],
x: [r`$p$ est impair`, r`$a$ est un nombre premier`, r`$a \geq 2$`] },
{ l: 1, s: r`$f$ est une fonction d'un intervalle $I$ dans $\mathbb{R}$, et $a \in I$.`, but: r`$f'(a) = 0$`,
h: [[r`$f$ a un extremum local en $a$`, r`$x \mapsto x$ a une dérivée non nulle en $0$`], [r`$a$ n'est pas une borne de $I$`, r`$x \mapsto x$ sur $[0 ; 1]$ est maximale en $1$, où sa dérivée vaut $1$`], [r`$f$ est dérivable en $a$`, r`$x \mapsto |x|$ est minimale en $0$, sans y être dérivable`]],
x: [r`$f$ est convexe`, r`$f$ est continue en $a$`, r`$f$ est bornée sur $I$`] },
{ l: 1, s: r`$(a_n)$ est une suite de réels positifs.`, but: r`la série $\sum (-1)^na_n$ converge (critère des séries alternées)`,
h: [[r`$(a_n)$ est décroissante`, r`avec $a_{2k} = \frac{1}{k+1}$ et $a_{2k+1} = 0$, la série diverge`], [r`$(a_n)$ tend vers $0$`, r`avec $a_n = 1$, le terme général ne tend pas vers $0$`]],
x: [r`$(a_n)$ est bornée`, r`$(a_n)$ est majorée par $1$`, r`la suite $(a_{n+1} - a_n)$ tend vers $0$`] },
{ l: 1, s: r`$F$ et $G$ sont deux sous-espaces d'un espace $E$ de dimension finie.`, but: r`$E = F \oplus G$`,
h: [[r`$F \cap G = \{0\}$`, r`dans $\mathbb{R}^2$, on peut prendre $F = G$ de dimension $1$`], [r`$\dim F + \dim G = \dim E$`, r`dans $\mathbb{R}^3$, deux droites distinctes n'engendrent qu'un plan`]],
x: [r`$F$ et $G$ ne sont pas réduits à $\{0\}$`, r`$F$ et $G$ sont distincts`, r`$F$ n'est pas inclus dans $G$`] },
{ l: 1, s: r`$H$ est une partie d'un groupe $G$.`, but: r`$H$ est un sous-groupe de $G$`,
h: [[r`$H$ est non vide`, r`la partie vide est finie et stable, sans élément neutre`], [r`$H$ est stable par produit`, r`une partie finie quelconque n'est pas un sous-groupe`], [r`$H$ est finie`, r`$\mathbb{N}$ est stable par addition dans $\mathbb{Z}$, et n'est pas un sous-groupe`]],
x: [r`$G$ est abélien`, r`$H$ est distincte de $G$`, r`deux éléments quelconques de $H$ commutent`] },
{ l: 1, s: r`$X$ et $Y$ sont deux variables aléatoires, $X \sim \mathcal{B}(n, p)$ et $Y \sim \mathcal{B}(m, q)$, avec $p$ et $q$ dans $\left]0 ; 1\right[$.`, but: r`$X + Y$ suit une loi binomiale de paramètre $n + m$`,
h: [[r`$X$ et $Y$ sont indépendantes`, r`si $Y = X$, la somme ne prend que des valeurs paires`], [r`$p = q$`, r`avec des paramètres différents, la variance n'a pas la forme voulue`]],
x: [r`$n = m$`, r`$X$ et $Y$ ont une espérance finie`, r`$p$ et $q$ sont inférieurs à $\frac12$`] },
{ l: 2, s: r`$(f_n)$ est une suite de fonctions de $\mathbb{R}$ dans $\mathbb{R}$, $f$ et $g$ sont deux fonctions, toutes continues par morceaux.`, but: r`$\displaystyle\int_{\mathbb{R}} f_n \to \int_{\mathbb{R}} f$ (convergence dominée)`,
h: [[r`$(f_n)$ converge simplement vers $f$`, r`la suite $f_n = (-1)^n\mathbf{1}_{[0 ; 1]}$ est dominée, et ses intégrales n'ont pas de limite`], [r`$|f_n| \leq g$ pour tout $n$`, r`$f_n = \mathbf{1}_{[n ; n+1]}$ tend simplement vers $0$, avec des intégrales égales à $1$`], [r`la fonction $g$ est intégrable sur $\mathbb{R}$`, r`$f_n = \mathbf{1}_{[n ; n+1]}$ est majorée par la constante $1$, qui n'est pas intégrable`]],
x: [r`les fonctions $f_n$ sont continues`, r`la fonction $f$ est continue`, r`les fonctions $f_n$ sont positives`] },
{ l: 2, s: r`$(E, d)$ est un espace métrique non vide, $f$ est une fonction définie sur $E$.`, but: r`$f$ a un unique point fixe dans $E$`,
h: [[r`$E$ est complet`, r`$x \mapsto \frac{x}{2}$ n'a pas de point fixe dans $\left]0 ; 1\right]$`], [r`$f(E) \subset E$`, r`$x \mapsto \frac{x}{2} + 2$, sur $[0 ; 1]$, n'a pas de point fixe`], [r`il existe $k < 1$ tel que $d(f(x), f(y)) \leq k\,d(x, y)$ pour tous $x, y$`, r`$x \mapsto x + 1$ n'a pas de point fixe dans $\mathbb{R}$`]],
x: [r`$E$ est connexe`, r`$f$ est continue`, r`$f$ est injective`] },
{ l: 2, s: r`$A \in \mathcal{M}_n(\mathbb{C})$.`, but: r`il existe une base orthonormée de $\mathbb{R}^n$ formée de vecteurs propres de $A$`,
h: [[r`les coefficients de $A$ sont réels`, r`la matrice symétrique $${mat([['1', 'i'], ['i', '-1']])}$ est nilpotente et non nulle`], [r`$A$ est symétrique`, r`$${mat([[1, 1], [0, 1]])}$ n'est pas diagonalisable`]],
x: [r`$A$ est inversible`, r`la trace de $A$ est réelle`, r`$A$ n'est pas nulle`] },
{ l: 2, s: r`$F : I \times \mathbb{R} \to \mathbb{R}$ ; on étudie $y' = F(t, y)$, où $I$ est un intervalle ouvert.`, but: r`par chaque point $(t_0, y_0)$ passe une unique solution maximale`,
h: [[r`$F$ est continue`, r`si $F(t, y)$ vaut $0$ pour $t < 0$ et $1$ pour $t \geq 0$, aucune solution dérivable ne traverse $t = 0$`], [r`$F$ est localement lipschitzienne par rapport à $y$`, r`$y' = 2\sqrt{|y|}$ a plusieurs solutions nulles en $0$`]],
x: [r`$F$ est bornée`, r`$F$ est positive`, r`$I = \mathbb{R}$`] },
{ l: 2, s: r`$(f_n)$ est une suite de fonctions d'un intervalle $I$ dans $\mathbb{R}$ qui converge simplement vers $f$.`, but: r`$f$ est continue sur $I$`,
h: [[r`chaque fonction $f_n$ est continue`, r`une suite constante égale à une fonction discontinue converge uniformément`], [r`la convergence est uniforme sur tout segment de $I$`, r`$x \mapsto x^n$ converge simplement sur $[0 ; 1]$ vers une fonction discontinue en $1$`]],
x: [r`les fonctions $f_n$ sont bornées`, r`les fonctions $f_n$ sont croissantes`, r`$f$ est bornée`] },
{ l: 2, s: r`$(u_n)$ et $(v_n)$ sont deux suites réelles.`, but: r`la série $\sum u_n$ converge`,
h: [[r`$u_n \sim v_n$`, r`rien ne relie sinon la série $\sum u_n$ à la série $\sum v_n$`], [r`$v_n \geq 0$ à partir d'un certain rang`, r`$\frac{(-1)^n}{\sqrt n} + \frac{1}{n}$ est équivalent à $\frac{(-1)^n}{\sqrt n}$, et les deux séries n'ont pas la même nature`], [r`la série $\sum v_n$ converge`, r`avec $u_n = v_n = \frac{1}{n}$, la série diverge`]],
x: [r`$(u_n)$ tend vers $0$`, r`$(u_n)$ est bornée`, r`$u_n - v_n$ tend vers $0$`] },
{ l: 2, s: r`$u$ et $v$ sont deux endomorphismes d'un espace $E$ de dimension finie.`, but: r`$u$ et $v$ sont diagonalisables dans une même base`,
h: [[r`$u$ est diagonalisable`, r`$u$ peut être nilpotent non nul, avec $v = \mathrm{id}$`], [r`$v$ est diagonalisable`, r`$v$ peut être nilpotent non nul, avec $u = \mathrm{id}$`], [r`$u \circ v = v \circ u$`, r`$${mat([[1, 0], [0, 0]])}$ et $${mat([[0, 1], [1, 0]])}$ sont diagonalisables et ne commutent pas`]],
x: [r`$u$ et $v$ ont le même rang`, r`$u$ et $v$ ont la même trace`, r`$u$ et $v$ sont inversibles`] },
{ l: 2, s: r`$u$ est un endomorphisme de $E$, $P$ et $Q$ sont deux polynômes.`, but: r`$E = \operatorname{Ker} P(u) \oplus \operatorname{Ker} Q(u)$`,
h: [[r`$P$ et $Q$ sont premiers entre eux`, r`avec $P = Q = X$ et $u$ nilpotent d'indice $2$, les deux noyaux sont égaux`], [r`$(PQ)(u) = 0$`, r`la somme directe des deux noyaux n'est alors que $\operatorname{Ker}\,(PQ)(u)$`]],
x: [r`$P$ et $Q$ sont unitaires`, r`$E$ est de dimension finie`, r`$P$ et $Q$ sont de même degré`] },
{ l: 2, s: r`(Programme de l'externe.) $f$ et $g$ sont deux fonctions d'un ouvert $\Omega$ de $\mathbb{R}^n$ dans $\mathbb{R}$, et $a \in \Omega$ vérifie $g(a) = 0$.`, but: r`il existe $\lambda \in \mathbb{R}$ tel que $\nabla f(a) = \lambda\,\nabla g(a)$`,
h: [[r`$f$ et $g$ sont de classe $\mathcal{C}^1$`, r`sans dérivabilité, les gradients n'ont pas de sens`], [r`$\nabla g(a) \neq 0$`, r`avec $g(x, y) = x^2 + y^2$ et $f(x, y) = x$, l'origine est le seul point où $g = 0$, et $\nabla f(0, 0) \neq 0$`], [r`la restriction de $f$ à l'ensemble $\{g = 0\}$ a un extremum local en $a$`, r`en un point quelconque de la contrainte, les deux gradients n'ont aucune raison d'être colinéaires`]],
x: [r`l'ensemble $\{g = 0\}$ est fermé`, r`$f$ est bornée`, r`$\Omega$ est connexe`] },
{ l: 2, s: r`$f$ est une fonction d'un ouvert $\Omega$ de $\mathbb{R}^n$ dans $\mathbb{R}^n$.`, but: r`$f(\Omega)$ est ouvert et $f$ est un $\mathcal{C}^1$-difféomorphisme de $\Omega$ sur $f(\Omega)$`,
h: [[r`$f$ est de classe $\mathcal{C}^1$`, r`un $\mathcal{C}^1$-difféomorphisme est lui-même de classe $\mathcal{C}^1$, donc la conclusion est alors fausse`], [r`$f$ est injective`, r`$(x, y) \mapsto (e^x\cos y, e^x\sin y)$ a partout un jacobien non nul, et n'est pas injective sur $\mathbb{R}^2$`], [r`la différentielle de $f$ est inversible en tout point de $\Omega$`, r`$x \mapsto x^3$ est injective, et sa réciproque n'est pas dérivable en $0$`]],
x: [r`$\Omega$ est connexe`, r`$\Omega$ est borné`, r`$f$ est bornée`] },
{ l: 2, s: r`$(X_n)$ est une suite de variables aléatoires réelles de même loi, $S_n = X_1 + \dots + X_n$.`, but: r`$\dfrac{S_n - \mathbb{E}(S_n)}{\sqrt{\operatorname{Var}(S_n)}}$ converge en loi vers une variable normale centrée réduite`,
h: [[r`les variables $X_n$ sont indépendantes`, r`si $X_n = X_1$ pour tout $n$, le quotient garde la loi de $X_1$ centrée réduite`], [r`$X_1$ a une variance finie`, r`pour une loi de Cauchy, la variance n'existe pas et $\frac{S_n}{n}$ garde la même loi`], [r`$X_1$ n'est pas constante presque sûrement`, r`la variance serait nulle, et l'on diviserait par zéro`]],
x: [r`$X_1$ est positive`, r`$X_1$ a une espérance finie`, r`$X_1$ est de loi symétrique`] }
];
const fam = {
negation() {
const f = pick(['f', 'g', 'h']), u = pick(['u', 'v', 'w']), A = (l, s, rr) => ({ k: 'a', l, s, r: rr });
const NEG = { '\\leq': '>', '>': '\\leq', '\\geq': '<', '<': '\\geq', '=': '\\neq', '\\neq': '=' };
const non = (b) => (b.k === 'a' ? A(b.l, NEG[b.s], b.r) : b.k === 'imp' ? { k: 'et', x: [b.x[0], non(b.x[1])] } : b.k === 'ou' ? { k: 'et', x: b.x.map(non) } : { k: 'ou', x: b.x.map(non) });
const fusion = (b) => (b.k === 'et' ? { k: 'et', x: b.x.flatMap((y) => { const z = fusion(y); return z.k === 'et' ? z.x : [z]; }) } : b);
const ecrit = (b, sub1) => {
if (b.k === 'a') return `${b.l} ${b.s} ${b.r}`;
const s = b.x.map((y) => ecrit(y, true)).join(b.k === 'imp' ? r` \Rightarrow ` : b.k === 'et' ? r` \text{ et } ` : r` \text{ ou } `);
return sub1 ? `(${s})` : s;
};
const E = r`\exists`, V = r`\forall`, eps = r`\varepsilon > 0`, N0 = r`N \in \mathbb{N}`, nN = r`n \geq N`;
const imp = (a, b) => ({ k: 'imp', x: [a, b] });
const B = [
[r`la suite $(${u}_n)$ converge vers $\ell$`, r`la suite $(${u}_n)$ ne converge pas vers $\ell$`, [[V, eps], [E, N0], [V, nN]], A(r`|${u}_n - \ell|`, r`\leq`, r`\varepsilon`)],
[r`la suite $(${u}_n)$ est bornée`, r`la suite $(${u}_n)$ n'est pas bornée`, [[E, 'M > 0'], [V, r`n \in \mathbb{N}`]], A(`|${u}_n|`, r`\leq`, 'M')],
[r`la suite $(${u}_n)$ est de Cauchy`, r`la suite $(${u}_n)$ n'est pas de Cauchy`, [[V, eps], [E, N0], [V, r`p \geq N`], [V, r`q \geq N`]], A(`|${u}_p - ${u}_q|`, r`\leq`, r`\varepsilon`)],
[r`la suite $(${u}_n)$ tend vers $+\infty$`, r`la suite $(${u}_n)$ ne tend pas vers $+\infty$`, [[V, 'A > 0'], [E, N0], [V, nN]], A(`${u}_n`, r`\geq`, 'A')],
[r`$\ell$ est une valeur d'adhérence de la suite $(${u}_n)$`, r`$\ell$ n'est pas une valeur d'adhérence de la suite $(${u}_n)$`, [[V, eps], [V, N0], [E, nN]], A(r`|${u}_n - \ell|`, r`\leq`, r`\varepsilon`)],
[r`la fonction $${f}$ est continue en $a$`, r`la fonction $${f}$ n'est pas continue en $a$`, [[V, eps], [E, r`\eta > 0`], [V, r`x \in I`]], imp(A('|x - a|', r`\leq`, r`\eta`), A(`|${f}(x) - ${f}(a)|`, r`\leq`, r`\varepsilon`))],
[r`la fonction $${f}$ est lipschitzienne sur $I$`, r`la fonction $${f}$ n'est pas lipschitzienne sur $I$`, [[E, 'k > 0'], [V, r`x \in I`], [V, r`y \in I`]], A(`|${f}(x) - ${f}(y)|`, r`\leq`, 'k|x - y|')],
[r`la fonction $${f} : E \to F$ est injective`, r`la fonction $${f} : E \to F$ n'est pas injective`, [[V, r`x \in E`], [V, r`y \in E`]], imp(A(`${f}(x)`, '=', `${f}(y)`), A('x', '=', 'y'))],
[r`la fonction $${f} : E \to F$ est surjective`, r`la fonction $${f} : E \to F$ n'est pas surjective`, [[V, r`y \in F`], [E, r`x \in E`]], A(`${f}(x)`, '=', 'y')],
[r`la fonction $${f}$ est croissante sur $I$`, r`la fonction $${f}$ n'est pas croissante sur $I$`, [[V, r`x \in I`], [V, r`y \in I`]], imp(A('x', r`\leq`, 'y'), A(`${f}(x)`, r`\leq`, `${f}(y)`))],
[r`la suite de fonctions $(${f}_n)$ converge simplement vers $\varphi$ sur $I$`, r`la suite de fonctions $(${f}_n)$ ne converge pas simplement vers $\varphi$ sur $I$`, [[V, r`x \in I`], [V, eps], [E, N0], [V, nN]], A(r`|${f}_n(x) - \varphi(x)|`, r`\leq`, r`\varepsilon`)],
[r`la suite de fonctions $(${f}_n)$ converge uniformément vers $\varphi$ sur $I$`, r`la suite de fonctions $(${f}_n)$ ne converge pas uniformément vers $\varphi$ sur $I$`, [[V, eps], [E, N0], [V, r`x \in I`], [V, nN]], A(r`|${f}_n(x) - \varphi(x)|`, r`\leq`, r`\varepsilon`)],
[r`la fonction $${f}$, définie sur $\mathbb{R}$, est périodique`, r`la fonction $${f}$, définie sur $\mathbb{R}$, n'est pas périodique`, [[E, 'T > 0'], [V, r`x \in \mathbb{R}`]], A(`${f}(x + T)`, '=', `${f}(x)`)],
[r`la partie $D$ est dense dans $\mathbb{R}$`, r`la partie $D$ n'est pas dense dans $\mathbb{R}$`, [[V, r`x \in \mathbb{R}`], [V, eps], [E, r`d \in D`]], A('|x - d|', r`\leq`, r`\varepsilon`)],
[r`la fonction $${f}$ a un maximum sur $I$`, r`la fonction $${f}$ n'a pas de maximum sur $I$`, [[E, r`a \in I`], [V, r`x \in I`]], A(`${f}(x)`, r`\leq`, `${f}(a)`)],
[r`la fonction $${f}$ a une limite réelle en $+\infty$`, r`la fonction $${f}$ n'a pas de limite réelle en $+\infty$`, [[E, r`\ell \in \mathbb{R}`], [V, eps], [E, 'A > 0'], [V, r`x \geq A`]], A(r`|${f}(x) - \ell|`, r`\leq`, r`\varepsilon`)],
[r`l'anneau commutatif $A$, non nul, est intègre`, r`l'anneau commutatif $A$, non nul, n'est pas intègre`, [[V, r`x \in A`], [V, r`y \in A`]], imp(A('xy', '=', '0'), { k: 'ou', x: [A('x', '=', '0'), A('y', '=', '0')] })]
];
const [oui, nonDit, q, b] = pick(B);
const tex = (qs, body) => r`$${qs.map(([k, v]) => `${k} ${v}`).join(r`,\ `)},\ ${ecrit(fusion(body))}$`;
const inv = q.map(([k, v]) => [k === E ? V : E, v]), nb = non(b);
const faux = [[tex(inv, b), r`Les quantificateurs ont changé, mais la phrase finale est restée la même. La nier aussi.`],
[tex(q, nb), r`Seule la phrase finale a été niée. Que devient un « pour tout » dans une négation ?`]];
if (b.k === 'imp') faux.push([tex(inv, { k: 'imp', x: [b.x[0], non(b.x[1])] }), r`La négation d'une implication « $P \Rightarrow Q$ » n'est pas une implication : dans quel cas est-elle fausse ?`]);
else {
const j = q.findIndex(([, v]) => / > 0$/.test(v));
faux.push(j >= 0 ? [tex(inv.map(([k, v], i) => (i === j ? [k, v.replace('> 0', r`\leq 0`)] : [k, v])), nb), r`La condition « $> 0$ » dit dans quel ensemble on choisit la variable : elle ne se nie pas.`]
: [tex([inv[1], inv[0], ...inv.slice(2)], nb), r`L'ordre des quantificateurs a changé, et avec lui le sens de la phrase : lequel est choisi en premier ?`]);
}
return choix(id, t, {
titre: 'Nier un énoncé quantifié', skill: 'Écrire la négation d\'une définition',
enonce: t === 1 ? `« ${oui[0].toUpperCase() + oui.slice(1)} » s'écrit $$${tex(q, b).slice(1, -1)}$$ Quelle est la négation de cet énoncé ?` : `Quelle formule traduit la phrase « ${nonDit} » ?`,
bon: tex(inv, nb), faux,
h1: t === 1 ? r`Lisez la formule de gauche à droite : que devient chaque quantificateur ?` : r`Écrivez d'abord la définition de la propriété, avec ses quantificateurs, puis niez-la.`,
h2: b.k === 'imp' ? r`Il reste à nier l'implication : « $P \Rightarrow Q$ » est fausse quand $P$ est vraie et $Q$ fausse.` : r`Chaque « pour tout » devient « il existe », et inversement, sans toucher aux ensembles où varient les variables. Niez ensuite l'inégalité ou l'égalité finale.`,
sol: `La propriété positive s'écrit ${tex(q, b)}. On échange les quantificateurs sans changer leur ordre ni les ensembles où varient les variables, puis on nie la phrase finale : ${tex(inv, nb)}.`
});
},
relation() {
const x = pick(IMPL), kind = t === 1 ? pick(['con', 'rec', 'neg', 'inv']) : pick(['con', 'con', 'neg', 'neg', 'rec', 'inv']);
const S = { con: `Si ${x.nB}, alors ${x.nA}.`, rec: `Si ${x.B}, alors ${x.A}.`, neg: `Il existe un cas où ${x.A} et où ${x.nB}.`, inv: `Si ${x.nA}, alors ${x.nB}.` };
const L = { con: 'la contraposée de (P)', rec: 'la réciproque de (P)', neg: 'la négation de (P)', inv: 'la contraposée de la réciproque de (P)' };
const debut = `${x.c} On note (P) l'énoncé : « Si ${x.A}, alors ${x.B}. »\n\n(S) est l'énoncé : « ${S[kind]} »\n\n`;
if (t === 1) {
const M = { con: r`La contraposée de « $\alpha \Rightarrow \beta$ » est « non $\beta \Rightarrow$ non $\alpha$ ». Comparez avec (S).`, rec: r`La réciproque échange l'hypothèse et la conclusion, sans rien nier. Est-ce le cas de (S) ?`,
neg: r`La négation d'une implication n'est pas une implication : elle affirme l'existence d'un cas où (P) échoue.`, inv: r`Écrivez d'abord la réciproque de (P), puis sa contraposée, et comparez avec (S).` };
return choix(id, t, {
titre: 'Contraposée, réciproque ou négation', skill: 'Reconnaître la forme logique d\'un énoncé',
enonce: `${debut}Que représente (S) pour (P) ?`, bon: `(S) est ${L[kind]}`, faux: Object.keys(L).filter((k) => k !== kind).map((k) => [`(S) est ${L[k]}`, M[k]]),
h1: r`Notez $\alpha$ l'hypothèse de (P) et $\beta$ sa conclusion, puis écrivez (S) avec $\alpha$ et $\beta$.`, h2: r`Regardez d'abord si (S) est une implication, puis si $\alpha$ et $\beta$ y ont été échangés, niés, ou les deux.`,
sol: `Avec (P) écrite « $\\alpha \\Rightarrow \\beta$ », l'énoncé (S) s'écrit ${{ con: r`« non $\beta \Rightarrow$ non $\alpha$ »`, rec: r`« $\beta \Rightarrow \alpha$ »`, neg: r`« $\alpha$ et non $\beta$ », dans un cas au moins`, inv: r`« non $\alpha \Rightarrow$ non $\beta$ »` }[kind]} : c'est ${L[kind]}.`
});
}
const O = { v: '(S) est vraie', f: '(S) est fausse', r: 'La vérité de (P) ne permet de rien dire de (S)' };
const bon = kind === 'con' ? 'v' : kind === 'neg' ? 'f' : 'r';
const M = { v: r`(S) dit-elle la même chose que (P) ? Cherchez un cas où (P) est respectée et où (S) échoue.`, f: r`(S) contredit-elle (P) ? Écrivez les deux énoncés avec $\alpha$ et $\beta$.`, r: r`(S) est liée à (P) : écrivez-la avec $\alpha$, $\beta$ et leurs négations, puis comparez les cas où les deux énoncés sont vrais.` };
return choix(id, t, {
titre: 'Ce qu\'un énoncé dit d\'un autre', skill: 'Distinguer contraposée, réciproque et négation',
enonce: `${debut}On a démontré (P), et rien d'autre. Que peut-on en déduire, par la logique seule, sur (S) ?`, bon: O[bon], faux: Object.keys(O).filter((k) => k !== bon).map((k) => [O[k], M[k]]),
h1: r`Écrivez (S) avec $\alpha$ (hypothèse de (P)) et $\beta$ (conclusion de (P)).`, h2: r`Une implication et sa contraposée sont vraies ou fausses en même temps. Qu'en est-il des autres formes ?`,
sol: `(S) est ${L[kind]}. ${{ v: 'Une implication et sa contraposée sont équivalentes : (S) est vraie.', f: 'Un énoncé vrai a une négation fausse : (S) est fausse.', r: `Une implication vraie ne dit rien de sa réciproque, ni de la contraposée de celle-ci. Ici, (S) est d'ailleurs fausse : ${x.r}.` }[bon]}`
});
},
hypothese() {
const T = pick(THEO.filter((x) => (t === 1 ? x.l === 1 : t === 3 ? x.l === 2 : true)));
const complet = Math.random() < 0.27, j = complet ? -1 : R(0, T.h.length - 1);
const cites = melange(T.h.filter((x, i) => i !== j).map((x) => x[0]));
const RIEN = 'Rien : toutes les hypothèses utiles sont citées';
const M = (x) => [`Il manque : ${x}`, r`Cette condition ne figure pas parmi les hypothèses du théorème. Récitez-les une par une, puis cherchez chacune dans la copie.`];
return choix(id, t, {
titre: 'Hypothèse oubliée dans une rédaction', skill: 'Citer toutes les hypothèses d\'un théorème',
enonce: `**Situation.** ${T.s}\n\n**La copie a vérifié :**\n${cites.map((x) => `• ${x}`).join('\n')}\n\n**Elle conclut :** ${T.but}.\n\nQue manque-t-il à cette rédaction ?`,
bon: complet ? RIEN : `Il manque : ${T.h[j][0]}`,
faux: complet ? T.x.map(M) : [...melange(T.x).slice(0, 2).map(M), [RIEN, r`Énoncez le théorème en entier, puis cochez chaque hypothèse dans la copie : l'une d'elles n'y est pas.`]],
h1: r`Énoncez le théorème utilisé, avec toutes ses hypothèses, avant de relire la copie.`, h2: r`Pour chaque hypothèse du théorème, cherchez la ligne de la copie qui la vérifie. Si tout est là, une condition de plus est inutile.`,
sol: complet ? `La rédaction est complète. Chaque hypothèse sert :\n${T.h.map((x) => `• ${x[0]} ; sans elle : ${x[1]}.`).join('\n')}`
: `Il manque : ${T.h[j][0]}. Sans cette hypothèse, la conclusion n'est plus assurée : ${T.h[j][1]}.`
});
},
portee() {
const M = R(20, 40), k = R(2, 5), n0 = R(0, 4), double = t === 2;
const init = U.pickDistinct([...Array(9).keys()], R(2, 3)).sort((a, b) => a - b), d0 = R(1, 4);
const vrai = new Set(init);
for (let n = 0; n <= M; n++) if (vrai.has(n)) { if (n >= n0 && n + k <= M) vrai.add(n + k); if (double && n >= d0 && 2 * n <= M) vrai.add(2 * n); }
const sans = new Set(init); for (let n = 0; n <= M; n++) if (sans.has(n) && n + k <= M) sans.add(n + k);
const seul = new Set(init); for (let n = 0; n <= M; n++) if (seul.has(n) && n >= n0 && n + k <= M) seul.add(n + k);
const liste = [...vrai].sort((a, b) => a - b);
return saisie(id, t, {
titre: 'Portée d\'une récurrence', skill: 'Initialiser une récurrence', entier: true, v: vrai.size,
enonce: `Pour tout entier naturel $n$, $P(n)$ est une propriété. Une copie a démontré :\n• ${init.map((x) => `$P(${x})$`).join(', ')} ;\n• pour tout entier $n \\geq ${n0}$, $P(n)$ entraîne $P(n + ${k})$${double ? ` ;\n• pour tout entier $n \\geq ${d0}$, $P(n)$ entraîne $P(2n)$` : ''}.\n\nPour combien d'entiers $n$ compris entre $0$ et $${M}$ (bornes comprises) la propriété $P(n)$ est-elle établie ?`,
fautes: [[M + 1, r`Une récurrence de pas supérieur à $1$ n'atteint pas forcément tous les entiers : listez ceux que l'on obtient vraiment.`],
[double ? seul.size : null, r`Avez-vous utilisé la dernière implication, celle qui passe de $n$ à $2n$, puis relancé l'autre à partir des entiers obtenus ?`],
[sans.size, r`L'implication n'est démontrée qu'à partir d'un certain rang : que devient un cas initial placé avant ce rang ?`],
[vrai.size - init.length, r`Les cas initiaux comptent aussi : ils ont été démontrés.`]],
h1: r`Partez de chaque cas initial et avancez de proche en proche, en vérifiant que l'implication s'applique.`, h2: `Classez les entiers selon leur reste dans la division par $${k}$ : quels restes sont atteints, et à partir de quel entier ?`,
sol: `De proche en proche, on établit $P(n)$ pour les entiers $${liste.join('$, $')}$. Cela fait $${vrai.size}$ entiers.${init.some((x) => x < n0) ? ` Un cas initial inférieur à $${n0}$ ne permet pas d'avancer de $${k}$ en $${k}$.` : ''}`
});
},
rang() {
const e = cherche(() => ({ a: R(-5, 6), b: R(-9, 9), c: R(1, 4), d: R(1, 7), k: R(1, 3) }), (x) => x.a !== 0 && U.gcd(x.a, x.c) === 1 && Math.abs(x.b * x.c - x.a * x.d) > 1 && Math.abs(x.b * x.c - x.a * x.d) < 40 && Math.abs(x.b * x.c - x.a * x.d) * 10 ** x.k > x.c * x.d + x.c * x.c);
const { a, b, c, d, k } = e, D = Math.abs(b * c - a * d), P = 10 ** k, N = Math.max(0, Math.ceil((D * P - c * d) / (c * c)));
const l = Q(a, c);
return saisie(id, t, {
titre: 'Rang explicite dans une limite', skill: 'Utiliser la définition d\'une limite', entier: true, v: N,
enonce: r`Pour $n \in \mathbb{N}$, on pose $u_n = \dfrac{${lin([[a, 'n'], [b, '']])}}{${lin([[c, 'n'], [d, '']])}}$, de limite $\ell = ${l.tex}$. Quel est le plus petit entier $N$ tel que $|u_n - \ell| \leq 10^{-${k}}$ pour tout entier $n \geq N$ ?`,
fautes: [[N - 1, r`Calculez $|u_n - \ell|$ pour l'entier que vous proposez, puis comparez avec le seuil de l'énoncé.`], [Math.ceil((D * P) / (c * c)), r`Le terme constant du dénominateur compte aussi quand on isole $n$.`], [Math.ceil((D * P - d) / c), r`Réduisez au même dénominateur : $\ell$ apporte un facteur au dénominateur.`]],
h1: r`Calculez $u_n - \ell$ en réduisant au même dénominateur : il ne reste pas de $n$ au numérateur.`, h2: r`On a $|u_n - \ell| = \dfrac{${D}}{${c === 1 ? '' : c}${c === 1 ? lin([[c, 'n'], [d, '']]) : `(${lin([[c, 'n'], [d, '']])})`}}$. Résolvez l'inéquation, puis arrondissez à l'entier supérieur.`,
sol: r`On trouve $u_n - \ell = \dfrac{${b * c - a * d}}{${c === 1 ? lin([[c, 'n'], [d, '']]) : `${c}(${lin([[c, 'n'], [d, '']])})`}}$. L'inégalité équivaut à $${c === 1 ? lin([[c, 'n'], [d, '']]) : `${c}(${lin([[c, 'n'], [d, '']])})`} \geq ${nb(D * P)}$, soit $n \geq ${ech(Q(D * P - c * d, c * c))}$. L'écart décroît quand $n$ augmente : le plus petit rang est $N = ${nb(N)}$.`
});
},
implication() {
const EQ = [
[r`Soit $A \in \mathcal{M}_n(\mathbb{C})$.`, r`$A$ est nilpotente`, r`toutes les valeurs propres de $A$ sont nulles`, r`le polynôme caractéristique est alors $X^n$, et l'on conclut par le théorème de Cayley-Hamilton`],
[r`Soit $(u_n)$ une suite réelle.`, r`$(u_n)$ converge`, r`$(u_n)$ est de Cauchy`, r`$\mathbb{R}$ est complet`],
[r`Soit $u$ un endomorphisme d'un espace de dimension finie.`, r`$u$ est injectif`, r`$u$ est surjectif`, r`c'est le théorème du rang, entre espaces de même dimension finie`],
[r`Soit $I$ une partie de $\mathbb{R}$.`, r`$I$ est connexe`, r`$I$ est un intervalle`, r`c'est la description des parties connexes de $\mathbb{R}$`],
[r`Soit $K$ une partie de $\mathbb{R}^d$.`, r`$K$ est compacte`, r`$K$ est fermée et bornée`, r`c'est le théorème de Borel-Lebesgue, en dimension finie`],
[r`Soit $p \geq 2$ un entier.`, r`$p$ est premier`, r`l'anneau $\mathbb{Z}/p\mathbb{Z}$ est intègre`, r`si $p = ab$ avec $1 < a < p$, les classes de $a$ et de $b$ sont des diviseurs de zéro ; le lemme d'Euclide donne l'autre sens`],
[r`Soit $a$ et $n \geq 2$ deux entiers.`, r`la classe de $a$ est inversible dans $\mathbb{Z}/n\mathbb{Z}$`, r`$a$ et $n$ sont premiers entre eux`, r`les deux énoncés traduisent une même relation de Bézout`],
[r`Soit $f$ une fonction dérivable sur un intervalle $I$.`, r`$f$ est croissante`, r`$f'$ est positive ou nulle sur $I$`, r`un sens vient du signe du taux d'accroissement, l'autre du théorème des accroissements finis`]
];
const NON = [
[r`Soit $f : \mathbb{R} \to \mathbb{R}$.`, r`$f$ est bornée`, r`$f$ est continue`, r`l'indicatrice de $\mathbb{Q}$ est bornée et discontinue ; $x \mapsto x$ est continue et non bornée`],
[r`Soit $(u_n)$ une suite réelle.`, r`la série $\sum u_n$ converge`, r`la série $\sum u_n^2$ converge`, r`$\frac{(-1)^n}{\sqrt n}$ réfute un sens, $\frac{1}{n}$ réfute l'autre`],
[r`Soit $A \in \mathcal{M}_2(\mathbb{R})$.`, r`$A$ est inversible`, r`$A$ est diagonalisable sur $\mathbb{R}$`, r`$${mat([[1, 1], [0, 1]])}$ est inversible et non diagonalisable ; la matrice nulle est diagonale et non inversible`],
[r`Soit $G$ un groupe fini.`, r`$G$ est abélien`, r`l'ordre de $G$ est une puissance d'un nombre premier`, r`$\mathbb{Z}/6\mathbb{Z}$ est abélien d'ordre $6$ ; le groupe des isométries du carré est d'ordre $8$ et non abélien`],
[r`Soit $f : [0 ; +\infty[ \to \mathbb{R}$ continue et positive.`, r`l'intégrale $\int_0^{+\infty} f$ converge`, r`$f$ tend vers $0$ en $+\infty$`, r`$\frac{1}{1+x}$ tend vers $0$ et son intégrale diverge ; des triangles de hauteur $1$ et d'aires sommables donnent une intégrale convergente sans limite nulle`],
[r`Soit $f : \mathbb{R} \to \mathbb{R}$ dérivable.`, r`$f$ est bornée`, r`$f'$ est bornée`, r`$x \mapsto \sin(x^2)$ est bornée, et sa dérivée ne l'est pas ; $x \mapsto x$ a une dérivée bornée`],
[r`Soit $f : \mathbb{R} \to \mathbb{R}$.`, r`$f$ est convexe`, r`$f$ est croissante`, r`$x \mapsto x^2$ est convexe et non croissante ; $\arctan$ est croissante et non convexe`],
[r`Soit $F$ une partie de $\mathbb{R}$.`, r`$F$ est fermée`, r`$F$ est bornée`, r`$\mathbb{Z}$ est fermé et non borné ; $]0 ; 1[$ est borné et non fermé`]
];
const kind = pick(['AB', 'BA', 'eq', 'non']);
let c, A, B, why;
if (kind === 'eq' || kind === 'non') { [c, A, B, why] = pick(kind === 'eq' ? EQ : NON); if (Math.random() < 0.5) [A, B] = [B, A]; } else { const x = pick(IMPL); c = x.c; why = x.r; [A, B] = kind === 'AB' ? [x.A, x.B] : [x.B, x.A]; }
const O = { AB: '(1) entraîne (2), et la réciproque est fausse', BA: '(2) entraîne (1), et la réciproque est fausse', eq: '(1) et (2) sont équivalentes', non: 'Aucune des deux n\'entraîne l\'autre' };
const M = { AB: r`Cherchez un cas où (1) est vraie et (2) fausse, puis un cas où (2) est vraie et (1) fausse.`, BA: r`Essayez de démontrer chacun des deux sens séparément, en partant des exemples les plus simples.`, eq: r`Une équivalence demande deux démonstrations : le sens réciproque est-il un théorème, ou a-t-il un contre-exemple ?`, non: r`Vérifiez chaque sens : l'un d'eux est peut-être un résultat du cours.` };
return choix(id, t, {
titre: 'Condition nécessaire ou suffisante', skill: 'Étudier une implication et sa réciproque',
enonce: `${c}\n\n(1) ${A}.\n\n(2) ${B}.\n\nQuel lien logique y a-t-il entre (1) et (2) ?`, bon: O[kind], faux: Object.keys(O).filter((k) => k !== kind).map((k) => [O[k], M[k]]),
h1: r`Traitez séparément « si (1) alors (2) » et « si (2) alors (1) ».`, h2: r`Pour chaque sens : un théorème du cours, ou un contre-exemple parmi les objets les plus simples.`,
sol: kind === 'eq' ? `Les deux propriétés sont équivalentes : ${why}.` : kind === 'non' ? `Aucun des deux sens n'est vrai : ${why}.` : `${kind === 'AB' ? 'Le sens « si (1) alors (2) »' : 'Le sens « si (2) alors (1) »'} est un résultat du cours. L'autre sens est faux : ${why}.`
});
},
majoration() {
const kind = pick(['F', 'L', 'O']);
const x = cherche(() => {
const a = pick([-3, -2, -1, 1, 2, 3]), b = R(-6, 6), c = R(-6, 6), p = R(-3, 0), q = R(p + 2, 4);
const f = (n, d) => Q(a * n * n + b * n * d + c * d * d, d * d), abs = (y) => Q(Math.abs(y.n), y.d);
const bords = [abs(f(p, 1)), abs(f(q, 1))], s = -b / (2 * a), dans = s > p && s < q, som = dans ? abs(f(-b, 2 * a)) : null;
const mb = val(bords[0]) >= val(bords[1]) ? bords[0] : bords[1], S = som && val(som) > val(mb) ? som : mb, m = Math.max(-p, q);
return { a, b, c, p, q, dans, som, mb, S, tri: Q(Math.abs(a) * m * m + Math.abs(b) * m + Math.abs(c)) };
}, (y) => y.b !== 0 && y.S.d <= 8 && val(y.S) > 1 && (t === 3 ? y.dans : kind !== 'L' || val(y.tri) > val(y.S)) && (t === 3 || kind !== 'F' || (y.dans && val(y.mb) !== val(y.som) && Math.min(val(y.mb), val(y.som)) > 0)));
const P = lin([[x.a, 'x^2'], [x.b, 'x'], [x.c, '']]), I = `[${x.p} ; ${x.q}]`, s = Q(-x.b, 2 * x.a);
const f = (n) => x.a * n * n + x.b * n + x.c, sf = x.dans ? Q(4 * x.a * x.c - x.b * x.b, 4 * x.a) : null;
const etude = `${x.dans ? `Le trinôme change de sens de variation en $${s.tex}$, où il vaut $${sf.tex}$.` : `Le trinôme est monotone sur $${I}$, car son sommet est en $${s.tex}$.`} Aux bornes, il vaut $${f(x.p)}$ et $${f(x.q)}$. Donc $\\displaystyle\\max_{${I}}|f| = ${x.S.tex}$.`;
if (t === 3) {
return saisie(id, t, {
titre: 'Meilleure constante d\'une majoration', skill: 'Majorer une fonction sur un segment', v: x.S,
enonce: `Une copie majore terme à terme $f(x) = ${P}$ sur $${I}$ : « $|f(x)| \\leq ${x.tri.tex}$ ». Quelle est la plus petite constante $M$ telle que $|f(x)| \\leq M$ pour tout $x \\in ${I}$ ?`,
fautes: [[x.tri, r`L'inégalité triangulaire donne une majoration juste, mais il est rare que tous les termes soient maximaux et de même signe au même point.`], [x.mb, r`Comparer les deux bornes ne suffit pas : la fonction n'est pas monotone sur ce segment.`], [x.som, r`Au sommet, la valeur absolue est peut-être plus petite qu'à une borne : comparez les trois valeurs.`], [Q(-x.S.n, x.S.d), r`On majore une valeur absolue : la constante est positive.`]],
h1: r`Étudiez les variations de $f$ sur le segment. Où $|f|$ peut-elle être maximale ?`, h2: `Comparez $|f(${x.p})|$, $|f(${x.q})|$ et $\\left|f\\left(${s.tex}\\right)\\right|$.`,
sol: `${etude} Cette valeur est atteinte : aucune constante plus petite ne convient.`
});
}
const Mx = kind === 'O' ? x.S : kind === 'L' ? x.tri : val(x.mb) < val(x.som) ? x.mb : x.som;
const O = { F: 'Elle est fausse', L: 'Elle est juste, mais une constante plus petite convient aussi', O: 'Elle est juste, et aucune constante plus petite ne convient' };
const Ms = { F: r`Trouvez un point du segment où l'inégalité échoue. S'il n'y en a pas, elle n'est pas fausse.`, L: r`Calculez le maximum de $|f|$ sur le segment, puis comparez-le à la constante de la copie.`, O: r`Une constante optimale est atteinte : en quel point du segment aurait-on l'égalité ? Et l'inégalité tient-elle partout ?` };
return choix(id, t, {
titre: 'Juger une majoration', skill: 'Majorer une fonction sur un segment',
enonce: `Une copie affirme : « Soit $f(x) = ${P}$. Pour tout $x \\in ${I}$, $|f(x)| \\leq ${Mx.tex}$. » Que vaut cette majoration ?`,
bon: O[kind], faux: Object.keys(O).filter((k) => k !== kind).map((k) => [O[k], Ms[k]]),
h1: r`Où la fonction $|f|$ peut-elle atteindre son maximum sur ce segment ?`, h2: r`Trois valeurs sont à comparer : les deux bornes, et le sommet de la parabole s'il est dans le segment.`,
sol: `${etude} La constante de la copie est ${kind === 'F' ? `$${Mx.tex}$, plus petite : la majoration est fausse.` : kind === 'L' ? `$${Mx.tex}$, plus grande : la majoration est juste, mais pas optimale.` : 'exactement ce maximum : la majoration est juste et optimale.'}`
});
},
limite() {
const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), b = cherche(() => R(-5, 5), (x) => x !== 0 && x !== a), c = R(1, 9), d = R(1, 9);
const F2 = [
() => [r`\sqrt{${lin([[1, 'n^2'], [a, 'n'], [c, '']])}} - \sqrt{${lin([[1, 'n^2'], [b, 'n'], [d, '']])}}`, r`les deux racines sont équivalentes à $n$, donc leur différence tend vers $0$`, Q(a - b, 2), r`Multipliez par la quantité conjuguée : le numérateur devient $${lin([[a - b, 'n'], [c - d, '']])}$ et le dénominateur est équivalent à $2n$.`, [Q(a - b), 0]],
() => [r`n\ln\left(\frac{${lin([[1, 'n'], [a, '']])}}{${lin([[1, 'n'], [b, '']])}}\right)`, r`le quotient tend vers $1$ et $\ln 1 = 0$, donc le produit tend vers $0$`, Q(a - b), r`Le quotient s'écrit $1 + \frac{${a - b}}{${lin([[1, 'n'], [b, '']])}}$, et $\ln(1 + h) \sim h$ en $0$.`, [Q(b - a), Q(a, b), 0]],
() => [r`n^2\left(1 - \cos\frac{${Math.abs(a)}}{n}\right)`, r`$\cos\frac{${Math.abs(a)}}{n}$ tend vers $1$, donc l'expression tend vers $0$`, Q(a * a, 2), r`On utilise $1 - \cos h \sim \frac{h^2}{2}$ avec $h = \frac{${Math.abs(a)}}{n}$.`, [Q(a * a), Q(Math.abs(a), 2), 0]],
() => [r`\sqrt[3]{${lin([[1, 'n^3'], [a, 'n^2']])}} - n`, r`la racine cubique est équivalente à $n$, donc la différence tend vers $0$`, Q(a, 3), r`On factorise : $n\left(\left(${a < 0 ? r`1 - \frac{${-a}}{n}` : r`1 + \frac{${a}}{n}`}\right)^{1/3} - 1\right)$, et $(1 + h)^{1/3} - 1 \sim \frac{h}{3}$.`, [Q(a), Q(a, 2), 0]]
];
const e = Math.abs(a), F3 = [
() => [r`n^2\left(e^{${e}/n} - 1 - \frac{${e}}{n}\right)`, r`$e^{${e}/n} \sim 1 + \frac{${e}}{n}$, donc la parenthèse est nulle et la limite vaut $0$`, Q(e * e, 2), r`Le terme suivant du développement compte : $e^h = 1 + h + \frac{h^2}{2} + o(h^2)$, avec $h = \frac{${e}}{n}$.`, [Q(e * e), Q(e, 2), 0]],
() => [r`n^2\left(\frac{${e}}{n} - \ln\left(1 + \frac{${e}}{n}\right)\right)`, r`$\ln\left(1 + \frac{${e}}{n}\right) \sim \frac{${e}}{n}$, donc la parenthèse est nulle et la limite vaut $0$`, Q(e * e, 2), r`Le terme suivant compte : $\ln(1 + h) = h - \frac{h^2}{2} + o(h^2)$, avec $h = \frac{${e}}{n}$.`, [Q(-e * e, 2), Q(e * e), 0]],
() => [r`n\left(\sqrt{${lin([[1, 'n^2'], [2 * a, 'n']])}} - n ${a < 0 ? `+ ${-a}` : `- ${a}`}\right)`, r`$\sqrt{${lin([[1, 'n^2'], [2 * a, 'n']])}} - n$ tend vers $${a}$, donc la parenthèse tend vers $0$ et le produit aussi`, Q(-a * a, 2), r`On développe à l'ordre suivant : $\sqrt{1 + h} = 1 + \frac{h}{2} - \frac{h^2}{8} + o(h^2)$, avec $h = \frac{${2 * a}}{n}$.`, [Q(a * a, 2), Q(-a * a), Q(-a * a, 8), 0]],
() => [r`n\left(\sqrt{${lin([[1, 'n^2'], [c, '']])}} - \sqrt{${lin([[1, 'n^2'], [-d, '']])}}\right)`, r`les deux racines sont équivalentes à $n$, donc leur différence est équivalente à $0$ et la limite vaut $0$`, Q(c + d, 2), r`Par la quantité conjuguée, la parenthèse vaut $\frac{${c + d}}{\sqrt{${lin([[1, 'n^2'], [c, '']])}} + \sqrt{${lin([[1, 'n^2'], [-d, '']])}}}$, équivalent à $\frac{${c + d}}{2n}$.`, [Q(c + d), Q(c - d, 2), 0]],
() => [r`n^2\left(\cos\frac{1}{n} - \cos\frac{${e}}{n}\right)`, r`les deux cosinus tendent vers $1$, donc leur différence, et tout le produit, tendent vers $0$`, Q(e * e - 1, 2), r`On développe chaque cosinus à l'ordre $2$ : $\cos h = 1 - \frac{h^2}{2} + o(h^2)$.`, [Q(1 - e * e, 2), Q(e * e - 1), Q(e - 1, 2), 0]]
];
const [expr, faute, v, why, fx] = pick(t === 2 ? F2 : F3)();
return saisie(id, t, {
titre: 'Rectifier un passage à la limite', skill: 'Manier équivalents et développements limités', v,
enonce: `On cherche la limite, quand $n \\to +\\infty$, de $$${expr}$$ Une copie écrit : « ${faute}. » Le raisonnement est faux. Quelle est la limite ?`,
fautes: fx.map((x, i) => [x, x === 0 ? r`C'est la conclusion de la copie. Des équivalents ne se soustraient pas, et un facteur qui tend vers l'infini ne s'oublie pas.` : i === 0 ? r`Reprenez le premier terme non nul du développement : son coefficient et son signe.` : r`Contrôlez le coefficient du développement limité utilisé, puis refaites la simplification par la puissance de $n$.`]),
h1: r`C'est une forme indéterminée. Quelle transformation ou quel développement limité fait apparaître le premier terme non nul ?`, h2: why,
sol: `La copie perd le terme qui compte : des équivalents ne se soustraient pas, et un facteur qui tend vers l'infini peut compenser un facteur qui tend vers $0$. ${why} La limite est $${v.tex}$.`
});
},
ordre() {
const p = pick([2, 3, 5, 7, 11, 13]);
const B = [
{ l: [2], sujet: `Voici, dans le désordre, une rédaction de : « $\\sqrt{${p}}$ est irrationnel ».`, indice: 'On raisonne par l\'absurde : quelle étape fixe les notations ?', retenir: 'La contradiction porte sur la fraction irréductible du départ : cette précision doit être écrite dès la première ligne.',
etapes: [`Supposons $\\sqrt{${p}} = \\frac{a}{b}$, avec $a$ et $b$ entiers strictement positifs premiers entre eux.`, `On élève au carré : $a^2 = ${p}b^2$, donc $${p}$ divise $a^2$.`, `Comme $${p}$ est premier, il divise alors $a$ : on écrit $a = ${p}c$, avec $c$ entier.`, `On remplace $a$ par $${p}c$ et on simplifie : $b^2 = ${p}c^2$, donc $${p}$ divise $b^2$.`, `Ainsi $${p}$ divise aussi $b$ : c'est un diviseur commun de $a$ et $b$, ce qui contredit l'hypothèse.`] },
{ l: [2, 3], sujet: r`Voici, dans le désordre, une rédaction de : « une suite de Cauchy $(u_n)$ qui a une valeur d'adhérence $\ell$ converge vers $\ell$ ».`, indice: r`Le rang $N$ vient de la propriété de Cauchy, l'indice $m$ de la valeur d'adhérence. Lequel dépend de l'autre ?`, retenir: r`Le rang $N$ est choisi avant l'indice $m$ : l'ordre des quantificateurs dicte l'ordre de la rédaction.`,
etapes: [r`Soit $\varepsilon > 0$. La suite est de Cauchy : il existe $N$ tel que $|u_p - u_q| \leq \frac{\varepsilon}{2}$ pour tous $p, q \geq N$.`, r`Comme $\ell$ est une valeur d'adhérence, il existe un indice $m \geq N$ tel que $|u_m - \ell| \leq \frac{\varepsilon}{2}$.`, r`Soit $n \geq N$. Les indices $n$ et $m$ dépassent tous deux $N$, donc $|u_n - u_m| \leq \frac{\varepsilon}{2}$.`, r`On ajoute les deux inégalités où figure $u_m$ : $|u_n - \ell| \leq \varepsilon$.`, r`Cette majoration vaut pour tout $n \geq N$, et $\varepsilon$ est quelconque : la suite converge vers $\ell$.`] },
{ l: [2, 3], sujet: r`Voici, dans le désordre, une rédaction du théorème de Lagrange : « l'ordre d'un sous-groupe $H$ d'un groupe fini $G$ divise l'ordre de $G$ ».`, indice: 'Il faut une relation d\'équivalence avant de parler de ses classes.', retenir: 'Une partition en classes de même cardinal donne la divisibilité : c\'est le schéma de beaucoup de preuves de dénombrement.',
etapes: [r`On définit sur $G$ la relation « $x^{-1}y \in H$ » : c'est une relation d'équivalence, car $H$ est un sous-groupe.`, r`La classe de $x$ pour cette relation est l'ensemble $xH$.`, r`L'application $h \mapsto xh$ est une bijection de $H$ sur cette classe, qui a donc $|H|$ éléments.`, r`Les classes, toutes de ce même cardinal, forment une partition de $G$ : s'il y en a $k$, alors $|G| = k|H|$.`, r`Cette dernière égalité montre que $|H|$ divise $|G|$.`] },
{ l: [2, 3], sujet: r`Voici, dans le désordre, une rédaction de : « si $u$ est un endomorphisme d'un espace $E$ de dimension finie et si $\operatorname{Ker} u^2 = \operatorname{Ker} u$, alors $E = \operatorname{Ker} u \oplus \operatorname{Im} u$ ».`, indice: r`On étudie d'abord l'intersection, en prenant un vecteur $y$ dedans.`, retenir: r`L'intersection nulle ne suffit pas : c'est le théorème du rang qui donne la bonne dimension.`,
etapes: [r`Soit $y \in \operatorname{Ker} u \cap \operatorname{Im} u$. Il existe $x \in E$ tel que $y = u(x)$.`, r`On applique $u$ à cette égalité : $u^2(x) = u(y) = 0$.`, r`Le vecteur $x$ est donc dans $\operatorname{Ker} u^2$, c'est-à-dire dans $\operatorname{Ker} u$, par hypothèse.`, r`Par conséquent $y = u(x) = 0$ : l'intersection est réduite à $\{0\}$.`, r`La somme $\operatorname{Ker} u + \operatorname{Im} u$ est donc directe ; sa dimension est celle de $E$ d'après le théorème du rang, d'où l'égalité.`] },
{ l: [2, 3], sujet: r`Voici, dans le désordre, une rédaction de : « une fonction $f$ continue sur $[a ; b]$ est majorée et atteint sa borne supérieure ».`, indice: r`On part d'une suite dont les images s'approchent de la borne supérieure.`, retenir: r`On ne suppose pas au départ que $f$ est majorée : la dernière ligne le démontre en même temps.`,
etapes: [r`Soit $M \in \mathbb{R} \cup \{+\infty\}$ la borne supérieure de $f$, et $(x_n)$ une suite de $[a ; b]$ telle que $f(x_n) \to M$.`, r`Le segment est compact : de cette suite $(x_n)$, on extrait une suite $(x_{\varphi(n)})$ qui converge vers un point $c$ de $[a ; b]$.`, r`Par continuité de $f$ en ce point $c$, $f(x_{\varphi(n)}) \to f(c)$.`, r`Or cette suite d'images extraite tend aussi vers $M$. Par unicité de la limite, $M = f(c)$ : $M$ est réel et il est atteint.`] },
{ l: [3, 4], sujet: r`Voici, dans le désordre, une rédaction de : « les valeurs propres complexes d'une matrice $A$ réelle et symétrique sont réelles ».`, indice: r`Où apparaissent pour la première fois $\lambda$ et $X$ ?`, retenir: r`On travaille dans $\mathbb{C}^n$, et la précision $X \neq 0$ sert à la dernière ligne.`,
etapes: [r`Soit $\lambda \in \mathbb{C}$ une valeur propre de $A$, et $X \in \mathbb{C}^n$ non nul tel que $AX = \lambda X$.`, r`On multiplie cette égalité à gauche par $\overline{X}^{\mathsf T}$ : $\overline{X}^{\mathsf T}AX = \lambda\,\overline{X}^{\mathsf T}X$.`, r`On transpose et on conjugue l'égalité obtenue. Comme $A$ est réelle et symétrique, son premier membre ne change pas : $\overline{X}^{\mathsf T}AX = \overline{\lambda}\,\overline{X}^{\mathsf T}X$.`, r`Par différence de ces deux expressions, $(\lambda - \overline{\lambda})\,\overline{X}^{\mathsf T}X = 0$.`, r`Or $\overline{X}^{\mathsf T}X = \sum |x_i|^2 > 0$. On peut simplifier : $\lambda = \overline{\lambda}$.`] },
{ l: [3, 4], sujet: r`Voici, dans le désordre, une rédaction du théorème de Cesàro : « si $u_n \to \ell$, alors $\frac{u_1 + \dots + u_n}{n} \to \ell$ ».`, indice: r`Un premier rang $N$ vient de la limite de $(u_n)$ ; un second dépend de $N$.`, retenir: r`Le rang $N$ est fixé avant de faire tendre $n$ vers l'infini : c'est ce qui rend constante la somme des premiers termes.`,
etapes: [r`Soit $\varepsilon > 0$. Il existe $N$ tel que $|u_k - \ell| \leq \frac{\varepsilon}{2}$ pour tout $k > N$.`, r`Ce rang $N$ étant fixé, on coupe en deux, pour $n > N$, la somme $\frac{1}{n}\sum_{k=1}^n |u_k - \ell|$ : les indices jusqu'à $N$, puis les suivants.`, r`Le second morceau est majoré par $\frac{\varepsilon}{2}$ ; le premier s'écrit $\frac{C}{n}$, où $C$ ne dépend pas de $n$.`, r`Il existe donc $N' \geq N$ tel que ce quotient $\frac{C}{n}$ soit majoré par $\frac{\varepsilon}{2}$ dès que $n \geq N'$.`, r`Pour tout $n > N'$, la somme des deux morceaux est majorée par $\varepsilon$, donc $\left|\frac{u_1 + \dots + u_n}{n} - \ell\right| \leq \varepsilon$.`] },
{ l: [3, 4], sujet: r`Voici, dans le désordre, une rédaction de : « la limite uniforme $f$ d'une suite $(f_n)$ de fonctions continues sur $I$ est continue en tout point $a$ de $I$ ».`, indice: r`On fixe d'abord l'entier $n$, et ensuite seulement le réel $\eta$.`, retenir: r`L'entier $n$ ne dépend pas de $x$ : c'est là que sert la convergence uniforme.`,
etapes: [r`Soit $a \in I$ et $\varepsilon > 0$. Par convergence uniforme, il existe $n$ tel que $|f_n(x) - f(x)| \leq \frac{\varepsilon}{3}$ pour tout $x \in I$.`, r`Pour cet entier $n$, la fonction $f_n$ est continue en $a$ : il existe $\eta > 0$ tel que $|f_n(x) - f_n(a)| \leq \frac{\varepsilon}{3}$ dès que $|x - a| \leq \eta$.`, r`Soit $x \in I$ tel que $|x - a| \leq \eta$. On écrit $f(x) - f(a) = (f(x) - f_n(x)) + (f_n(x) - f_n(a)) + (f_n(a) - f(a))$.`, r`Chacune de ces trois différences est majorée par $\frac{\varepsilon}{3}$, donc $|f(x) - f(a)| \leq \varepsilon$.`, r`On a trouvé, pour un $\varepsilon$ quelconque, un $\eta$ qui convient : $f$ est continue en $a$.`] },
{ l: [4], sujet: r`Voici, dans le désordre, une rédaction de : « une fonction $f : \mathbb{R} \to \mathbb{R}$ continue telle que $f(x + y) = f(x) + f(y)$ pour tous $x, y$ est linéaire ».`, indice: r`On traite les entiers naturels, puis les entiers relatifs, puis les rationnels, puis les réels.`, retenir: r`La continuité ne sert qu'à la fin, pour passer des rationnels aux réels par densité.`,
etapes: [r`On pose $a = f(1)$. Par récurrence, l'additivité donne $f(nx) = nf(x)$ pour tout $n \in \mathbb{N}$ et tout réel $x$.`, r`Comme $f(0) = 0$, on a $f(-x) = -f(x)$, et l'égalité précédente s'étend à tout $n \in \mathbb{Z}$.`, r`On l'applique à $n = q$ et $x = \frac{p}{q}$, avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$ : $q\,f\left(\frac{p}{q}\right) = f(p) = pa$, donc $f(s) = as$ pour tout rationnel $s$.`, r`Soit $x$ réel et $(s_n)$ une suite de rationnels de limite $x$ : on a donc $f(s_n) = as_n$ pour tout $n$.`, r`On fait tendre $n$ vers l'infini dans cette égalité. Par continuité de $f$, $f(x) = ax$.`] },
{ l: [4], sujet: r`Voici, dans le désordre, une rédaction de : « des vecteurs propres $x_1, \dots, x_p$ associés à des valeurs propres distinctes $\lambda_1, \dots, \lambda_p$ de $u$ sont linéairement indépendants ».`, indice: r`On raisonne par l'absurde, avec une relation la plus courte possible.`, retenir: r`Choisir une relation de longueur minimale évite une récurrence : la nouvelle relation, plus courte, contredit ce choix.`,
etapes: [r`Supposons la famille liée, et choisissons une relation $\sum_{i \in J} a_ix_i = 0$ à coefficients tous non nuls, avec le moins de termes possible.`, r`Cette relation a au moins deux termes, car chaque $x_i$ est non nul. Soit $j \in J$ l'un de ses indices.`, r`On applique $u$ à la relation, puis on retranche $\lambda_j$ fois la relation elle-même : $\sum_{i \in J} a_i(\lambda_i - \lambda_j)x_i = 0$.`, r`Dans cette nouvelle relation, le terme d'indice $j$ a disparu, et les autres coefficients sont non nuls, car les valeurs propres sont distinctes.`, r`On obtient donc une relation non triviale plus courte, ce qui contredit la minimalité : la famille est libre.`] }
];
return ordonner(id, t, 'Ordonner une rédaction d\'écrit', B.filter((x) => x.l.includes(t)));
},
theoreme() {
const D = { CD: ['le théorème de convergence dominée', 'échanger une limite et une intégrale'], PF: ['le théorème du point fixe de Banach', 'obtenir l\'unique point fixe d\'une application contractante et l\'approcher par itération'], TVI: ['le théorème des valeurs intermédiaires', 'montrer qu\'une fonction réelle continue prend une valeur donnée'],
IAF: ['l\'inégalité des accroissements finis', 'majorer un accroissement à partir d\'une majoration de la dérivée'], SP: ['le théorème spectral', 'diagonaliser une matrice symétrique réelle dans une base orthonormée'], CH: ['le théorème de Cayley-Hamilton', 'obtenir un polynôme annulateur à partir du polynôme caractéristique'],
LN: ['le lemme des noyaux', 'décomposer l\'espace à partir d\'un polynôme annulateur factorisé'], RG: ['le théorème du rang', 'relier les dimensions du noyau et de l\'image'], BZ: ['le théorème de Bézout', 'écrire $au + bv = 1$ pour deux entiers premiers entre eux'], LG: ['le théorème de Lagrange sur les groupes', 'limiter les ordres possibles des sous-groupes et des éléments d\'un groupe fini'],
CL: ['le théorème de Cauchy-Lipschitz', 'obtenir l\'unicité de la solution d\'une équation différentielle par un point donné'], HE: ['le théorème de Heine', 'obtenir la continuité uniforme sur un compact'], BA: ['le théorème des bornes atteintes', 'montrer qu\'une fonction continue sur un compact a un minimum et un maximum'],
IL: ['le théorème d\'inversion locale', 'inverser une application de classe $\\mathcal{C}^1$ près d\'un point'], FI: ['le théorème des fonctions implicites', 'exprimer localement une variable en fonction des autres le long d\'une équation'], BT: ['l\'inégalité de Bienaymé-Tchebychev', 'majorer la probabilité d\'un écart à la moyenne à l\'aide de la variance'],
TL: ['le théorème central limite', 'obtenir la loi limite d\'une somme centrée et réduite'], SA: ['le critère des séries alternées', 'démontrer une convergence qui n\'est pas absolue'], RO: ['le théorème de Rolle', 'trouver un zéro de la dérivée entre deux points où la fonction prend la même valeur'], CS: ['l\'inégalité de Cauchy-Schwarz', 'majorer un produit scalaire par un produit de normes'] };
const k = R(2, 7), p = pick([3, 5, 7, 11, 13, 17, 19]), m = pick([3, 5, 7, 9]), [g, h] = pick([[4, 9], [5, 8], [7, 12], [9, 10], [3, 14]]), q = R(2, 4);
const F = pick([r`e^{-x}\cos\frac{x}{n}`, r`\frac{\arctan(nx)}{1 + x^2}`, r`\frac{e^{-x/n}}{1 + x^2}`, r`\frac{n\sin(x/n)}{x(1 + x^2)}`]);
const C = {
3: [
['TVI', `Montrer que tout polynôme réel de degré $${m}$ a au moins une racine réelle.`, ['RO', 'PF', 'BA'], r`Le polynôme prend des valeurs de signes opposés en $-\infty$ et en $+\infty$, et il est continu.`],
['IAF', `Montrer que $|\\sin(${k}x) - \\sin(${k}y)| \\leq ${k}|x - y|$ pour tous réels $x$ et $y$.`, ['TVI', 'HE', 'BA'], `La dérivée de $x \\mapsto \\sin(${k}x)$ est majorée en valeur absolue par $${k}$.`],
['RO', `Soit $P \\in \\mathbb{R}[X]$ de degré $${k + 1}$, avec $${k + 1}$ racines réelles distinctes. Montrer que $P'$ a $${k}$ racines réelles distinctes.`, ['BZ', 'HE', 'CS'], r`Entre deux racines consécutives de $P$, la dérivée s'annule.`],
['BA', `Soit $f : \\mathbb{R}^{${q}} \\to \\mathbb{R}$ continue, qui tend vers $+\\infty$ quand $\\|x\\| \\to +\\infty$. Montrer que $f$ a un minimum.`, ['HE', 'PF', 'TVI'], r`On se ramène à une boule fermée, compacte, hors de laquelle $f$ dépasse $f(0)$.`],
['RG', `Soit $u : \\mathbb{R}^{${k + 1}} \\to \\mathbb{R}^{${k}}$ linéaire. Montrer qu'il existe $x \\neq 0$ tel que $u(x) = 0$.`, ['CH', 'SP', 'LN'], `Le rang est au plus $${k}$, donc le noyau est de dimension au moins $1$.`],
['LN', `Soit $u$ un endomorphisme d'un espace vectoriel $E$ tel que $(u - \\mathrm{id}) \\circ (u - ${k}\\,\\mathrm{id}) = 0$. Montrer que $E = \\operatorname{Ker}(u - \\mathrm{id}) \\oplus \\operatorname{Ker}(u - ${k}\\,\\mathrm{id})$.`, ['RG', 'CH', 'SP'], `Les polynômes $X - 1$ et $X - ${k}$ sont premiers entre eux, et leur produit annule $u$.`],
['BZ', `Dans un groupe de neutre $e$, un élément $x$ vérifie $x^{${g}} = e$ et $x^{${h}} = e$. Montrer que $x = e$.`, ['CS', 'CH', 'RG'], `Il existe des entiers $u$ et $v$ tels que $${g}u + ${h}v = 1$, donc $x = (x^{${g}})^u(x^{${h}})^v = e$.`],
['LG', `Montrer qu'un groupe d'ordre $${p}$ n'a pas d'autre sous-groupe que lui-même et $\\{e\\}$.`, ['BZ', 'RG', 'CH'], `L'ordre d'un sous-groupe divise $${p}$, qui est premier.`],
['SA', `Montrer que la série $\\displaystyle\\sum_{n \\geq 1}\\frac{(-1)^n}{\\sqrt[${k}]{n}}$ converge.`, ['CS', 'IAF', 'CD'], r`Le terme général change de signe à chaque rang, et sa valeur absolue décroît vers $0$. La convergence n'est pas absolue.`],
['CS', `Montrer que $\\left(\\displaystyle\\int_0^{${k}} f\\right)^2 \\leq ${k}\\displaystyle\\int_0^{${k}} f^2$ pour toute fonction $f$ continue sur $[0 ; ${k}]$.`, ['IAF', 'HE', 'CD'], r`On l'applique à $f$ et à la fonction constante égale à $1$.`],
['BT', `$S_n$ est le nombre de succès en $n$ essais indépendants, chacun de probabilité $\\frac{1}{${k}}$. Montrer que $\\mathbb{P}\\left(\\left|\\frac{S_n}{n} - \\frac{1}{${k}}\\right| \\geq \\varepsilon\\right) \\leq \\frac{1}{4n\\varepsilon^2}$ pour tout $n \\geq 1$.`, ['TL', 'CD', 'IAF'], r`La variance de $\frac{S_n}{n}$ est majorée par $\frac{1}{4n}$. La majoration vaut pour chaque $n$ : un résultat limite ne suffirait pas.`]
],
4: [
['CD', r`Calculer la limite, quand $n \to +\infty$, de $\displaystyle\int_0^{+\infty} ${F}\,\mathrm{d}x$.`, ['HE', 'IAF', 'BA'], r`On cherche une fonction intégrable, indépendante de $n$, qui majore l'intégrande.`],
['PF', `Montrer que l'équation $x = \\frac{\\cos x}{${k}}$ a une unique solution réelle, limite de toute suite définie par $u_{n+1} = \\frac{\\cos u_n}{${k}}$, quel que soit $u_0$.`, ['TVI', 'RO', 'BA'], `L'application $x \\mapsto \\frac{\\cos x}{${k}}$ est contractante sur $\\mathbb{R}$, qui est complet. Le résultat fournit aussi la convergence des itérées.`],
['SP', `Soit $S$ une matrice symétrique réelle telle que $S^{${m}} = I_n$. Montrer que $S = I_n$.`, ['CH', 'RG', 'BZ'], `$S$ est semblable à une matrice diagonale réelle, dont les coefficients vérifient $\\lambda^{${m}} = 1$, donc $\\lambda = 1$.`],
['CH', r`Montrer que l'inverse d'une matrice inversible $A \in \mathcal{M}_{${k}}(\mathbb{R})$ est un polynôme en $A$, de degré au plus $${k - 1}$.`, ['SP', 'RG', 'IL'], r`On isole $I_n$ dans la relation donnée par le polynôme caractéristique, dont le terme constant est non nul.`],
['CL', `Soit $y$ une solution sur $\\mathbb{R}$ de $y' = y(y - ${k})$, telle que $y(0) = 0$. Montrer que $y$ est nulle.`, ['TVI', 'RO', 'HE'], r`La fonction nulle est solution et passe par le même point : l'unicité conclut.`],
['HE', `Soit $f$ continue sur $[0 ; ${k}]$. Montrer que $f$ est limite uniforme de fonctions en escalier.`, ['TVI', 'RO', 'CS'], r`La continuité uniforme donne un pas de subdivision qui convient en tout point du segment.`],
['IL', `Montrer que toute matrice de $\\mathcal{M}_n(\\mathbb{R})$ assez proche de $I_n$ s'écrit $M^{${k}}$, avec $M \\in \\mathcal{M}_n(\\mathbb{R})$.`, ['CH', 'BA', 'RG'], `L'application $M \\mapsto M^{${k}}$ est de classe $\\mathcal{C}^1$, et sa différentielle en $I_n$ est $H \\mapsto ${k}H$, inversible.`],
['FI', `Montrer qu'au voisinage du point $(0, 1)$, la courbe d'équation $y^3 + ${k}xy + x^2 = 1$ est le graphe d'une fonction $y = \\varphi(x)$ de classe $\\mathcal{C}^1$.`, ['TVI', 'CL', 'BA'], r`La dérivée partielle par rapport à $y$ vaut $3$ au point $(0, 1)$ : elle est non nulle.`],
['TL', `$S_n$ est le nombre de succès en $n$ essais indépendants, de probabilité $\\frac{1}{2}$. Trouver la limite de $\\mathbb{P}\\left(S_n \\leq \\frac{n}{2} + \\frac{${k}\\sqrt{n}}{2}\\right)$.`, ['BT', 'CD', 'BA'], `L'écart type de $S_n$ est $\\frac{\\sqrt n}{2}$ : la limite est $\\Phi(${k})$, où $\\Phi$ est la fonction de répartition normale. Une majoration ne donnerait pas la limite.`]
]
};
const [bon, cas, faux, why] = pick(C[t]), N = (x) => `On utilise ${D[x][0]}`;
return choix(id, t, {
titre: 'Choisir le théorème qui conclut', skill: 'Choisir un théorème adapté à la question',
enonce: `${cas}\n\nParmi ces résultats, lequel est l'argument principal d'une rédaction courte ?`,
bon: N(bon), faux: faux.map((x) => [N(x), `Ce résultat sert à ${D[x][1]}. Est-ce bien ce que demande la question ?`]),
h1: r`Qu'est-ce qui est demandé : une existence, une unicité, une majoration, une limite, une dimension ?`, h2: r`Écrivez la conclusion de chaque théorème proposé, puis gardez celui dont la conclusion ressemble à la question.`,
sol: `Argument principal : ${D[bon][0]}. ${why}`
});
},
faille() {
const B = [
{ l: [3], s: r`Soit $A \in \mathcal{M}_3(\mathbb{R})$ telle que $A^3 = A$.`, L: [[r`Le polynôme $X^3 - X$ annule $A$.`], [r`Il est scindé à racines simples, donc $A$ est diagonalisable.`, r`Il est scindé à racines simples, donc $A$ a trois valeurs propres distinctes.`, r`un polynôme annulateur peut avoir des racines qui ne sont pas valeurs propres : prendre $A = I_3$`], [r`Les valeurs propres de $A$ appartiennent à $\{-1 ; 0 ; 1\}$.`, r`L'ensemble des valeurs propres de $A$ est exactement $\{-1 ; 0 ; 1\}$.`, r`la matrice nulle vérifie l'hypothèse et n'a que la valeur propre $0$`], [r`La trace de $A$ est un entier compris entre $-3$ et $3$.`, r`La trace de $A$ est nulle.`, r`la trace de $I_3$ vaut $3$`], [r`La matrice $A^2$ est celle d'un projecteur.`, r`La matrice $A^2$ est égale à $I_3$.`, r`on ne peut simplifier par $A$ que si elle est inversible`]] },
{ l: [3], s: r`Soit $G$ un groupe fini d'ordre pair, de neutre $e$.`, L: [[r`On regroupe chaque élément $x$ avec $x^{-1}$ : les éléments tels que $x \neq x^{-1}$ sont en nombre pair.`], [r`Le nombre de solutions de $x^2 = e$ dans $G$ est donc pair.`, r`Le nombre de solutions de $x^2 = e$ dans $G$ est donc impair.`, r`pair moins pair donne un nombre pair`], [r`Comme $e$ est l'une d'elles, il y a au moins deux solutions.`, r`Comme $e$ est l'une d'elles, il y a exactement deux solutions.`, r`dans $(\mathbb{Z}/2\mathbb{Z})^2$, les quatre éléments conviennent`], [r`Le groupe $G$ contient donc un élément d'ordre $2$.`, r`Le groupe $G$ contient donc un élément d'ordre $4$.`, r`$\mathbb{Z}/2\mathbb{Z}$ n'en a pas`], [r`Cet élément engendre un sous-groupe d'ordre $2$ de $G$.`, r`Cet élément engendre un sous-groupe distingué d'ordre $2$ de $G$.`, r`dans $\mathfrak{S}_3$, le sous-groupe engendré par une transposition n'est pas distingué`]] },
{ l: [3, 4], s: r`On pose $u_0 = 1$ et $u_{n+1} = \sqrt{2 + u_n}$ pour tout $n \in \mathbb{N}$.`, L: [[r`La fonction $f : x \mapsto \sqrt{2 + x}$ est croissante sur $[0 ; 2]$, et $f([0 ; 2]) \subset [0 ; 2]$.`, r`La fonction $f : x \mapsto \sqrt{2 + x}$ est croissante sur $[0 ; 2]$, et $f([0 ; 2]) = [0 ; 2]$.`, r`l'image du segment est $[\sqrt2 ; 2]$`], [r`Comme $u_1 = \sqrt3 \geq u_0$, une récurrence montre que $(u_n)$ est croissante.`, r`Comme $f$ est croissante, la suite $(u_n)$ est croissante.`, r`la croissance de $f$ ne suffit pas, il faut comparer $u_0$ et $u_1$ : avec $u_0 = 3$, la suite serait décroissante`], [r`Elle est majorée par $2$, donc elle converge.`, r`Elle est majorée par $\sqrt3$, donc elle converge.`, r`$u_2 = \sqrt{2 + \sqrt3}$ dépasse $\sqrt3$`], [r`Sa limite $\ell$ vérifie $\ell^2 = \ell + 2$ et $\ell \geq 0$, donc $\ell = 2$.`, r`Sa limite $\ell$ vérifie $\ell^2 = \ell + 2$, donc $\ell = -1$ ou $\ell = 2$, et l'on ne peut pas trancher.`, r`tous les termes sont positifs, ce qui écarte $-1$`], [r`Comme $f'(2) = \frac14$, on a $2 - u_{n+1} \sim \frac14(2 - u_n)$.`, r`Comme $f'(2) = \frac12$, on a $2 - u_{n+1} \sim \frac12(2 - u_n)$.`, r`$f'(x) = \frac{1}{2\sqrt{2 + x}}$ vaut $\frac14$ en $2$`]] },
{ l: [3], s: r`$X$ et $Y$ sont deux variables indépendantes de loi uniforme sur $[0 ; 1]$. On note $M$ la plus grande des deux et $m$ la plus petite.`, L: [[r`Pour $t \in [0 ; 1]$, $\mathbb{P}(M \leq t) = t^2$.`, r`Pour $t \in [0 ; 1]$, $\mathbb{P}(M \leq t) = 2t - t^2$.`, r`c'est la fonction de répartition de $m$ ; dire que $M \leq t$, c'est dire que $X \leq t$ et $Y \leq t$`], [r`La variable $M$ a pour densité $t \mapsto 2t$ sur $[0 ; 1]$.`, r`La variable $M$ a pour densité $t \mapsto t^2$ sur $[0 ; 1]$.`, r`la densité est la dérivée de la fonction de répartition`], [r`Son espérance est $\frac23$.`, r`Son espérance est $\frac12$.`, r`$\int_0^1 2t^2\,\mathrm{d}t = \frac23$`], [r`Comme $M + m = X + Y$, l'espérance de $m$ est $\frac13$.`, r`Comme $m$ a la même loi que $1 - X$, l'espérance de $m$ est $\frac12$.`, r`$1 - X$ est uniforme, et $m$ ne l'est pas ; en revanche $M + m = X + Y$`], [r`Les variables $M$ et $m$ ne sont pas indépendantes, car $m \leq M$.`, r`Les variables $M$ et $m$ sont indépendantes, comme $X$ et $Y$.`, r`$\mathbb{P}\left(m > \frac12 \text{ et } M \leq \frac12\right) = 0$, alors que les deux probabilités sont non nulles`]] },
{ l: [3, 4], s: r`Soit $n$ un entier et $p$ un nombre premier **impair** qui divise $n^2 + 1$.`, L: [[r`On a $n^2 \equiv -1 \pmod p$, donc $n^4 \equiv 1 \pmod p$.`, r`On a $n^2 \equiv 1 \pmod p$, donc $n^4 \equiv 1 \pmod p$.`, r`$p$ divise $n^2 + 1$, donc $n^2 \equiv -1 \pmod p$`], [r`Comme $-1 \not\equiv 1 \pmod p$, la classe de $n$ est d'ordre $4$ dans $(\mathbb{Z}/p\mathbb{Z})^*$.`, r`Comme $n^4 \equiv 1 \pmod p$, cela suffit pour dire que la classe de $n$ est d'ordre $4$.`, r`il faut aussi que $n^2 \not\equiv 1$ : la classe de $1$ vérifie $1^4 = 1$ et elle est d'ordre $1$`], [r`D'après le théorème de Lagrange, $4$ divise $p - 1$.`, r`D'après le théorème de Lagrange, $4$ divise $p$.`, r`le groupe des inversibles a $p - 1$ éléments`], [r`Donc $p \equiv 1 \pmod 4$.`, r`Donc $p \equiv 3 \pmod 4$.`, r`$4$ divise $p - 1$`], [r`En particulier, aucun entier de la forme $n^2 + 1$ n'est divisible par $7$.`, r`En particulier, aucun entier de la forme $n^2 + 1$ n'est divisible par $5$.`, r`$5 = 2^2 + 1$, et $5 \equiv 1 \pmod 4$`]] },
{ l: [4], s: r`On étudie la série de terme général $u_n = \dfrac{(-1)^n}{\sqrt n + (-1)^n}$, pour $n \geq 2$.`, L: [[r`On écrit $u_n = \frac{(-1)^n}{\sqrt n} \times \left(1 + \frac{(-1)^n}{\sqrt n}\right)^{-1}$.`], [r`Donc $u_n = \frac{(-1)^n}{\sqrt n} - \frac1n + O\left(\frac{1}{n^{3/2}}\right)$.`, r`Donc $u_n = \frac{(-1)^n}{\sqrt n} + \frac1n + O\left(\frac{1}{n^{3/2}}\right)$.`, r`$(1 + h)^{-1} = 1 - h + O(h^2)$, et $(-1)^n \times (-1)^n = 1$`], [r`La série de terme général $\frac{(-1)^n}{\sqrt n}$ converge, d'après le critère des séries alternées.`, r`La série de terme général $\frac{(-1)^n}{\sqrt n}$ converge absolument.`, r`la série de terme général $\frac{1}{\sqrt n}$ diverge`], [r`Le reste $O\left(\frac{1}{n^{3/2}}\right)$ est le terme général d'une série absolument convergente.`, r`Le reste $O\left(\frac{1}{n^{3/2}}\right)$ peut être le terme général d'une série divergente.`, r`la série de terme général $\frac{1}{n^{3/2}}$ converge, donc la comparaison conclut`], [r`Comme la série harmonique diverge, la série $\sum u_n$ diverge.`, r`Comme $u_n \sim \frac{(-1)^n}{\sqrt n}$, la série $\sum u_n$ converge.`, r`la comparaison par équivalents demande un signe constant ; ici, le terme en $\frac1n$ impose la divergence`]] },
{ l: [4], s: r`On pose $f(x, y) = \dfrac{x^2y}{x^2 + y^2}$ et $f(0, 0) = 0$.`, L: [[r`On a $|f(x, y)| \leq |y|$, donc $f$ est continue en $(0, 0)$.`, r`On a $|f(x, y)| \leq x^2$, donc $f$ est continue en $(0, 0)$.`, r`en $\left(\frac{1}{10}, \frac{1}{10}\right)$, $f$ vaut $\frac{1}{20}$, plus que $\frac{1}{100}$`], [r`Les deux dérivées partielles de $f$ en $(0, 0)$ existent et sont nulles.`, r`Les dérivées partielles de $f$ en $(0, 0)$ n'existent pas.`, r`$f$ est nulle sur les deux axes, donc ses dérivées partielles y existent et valent $0$`], [r`Si $f$ était différentiable en $(0, 0)$, sa différentielle y serait donc nulle.`, r`Ces dérivées partielles existent, donc $f$ est différentiable en $(0, 0)$, de différentielle nulle.`, r`il faudrait par exemple que les dérivées partielles soient continues en $(0, 0)$`], [r`Pour $h > 0$, le quotient $\frac{f(h, h)}{\|(h, h)\|}$ est constant et non nul (norme euclidienne).`, r`Pour $h > 0$, le quotient $\frac{f(h, h)}{\|(h, h)\|}$ tend vers $0$ avec $h$ (norme euclidienne).`, r`il vaut $\frac{h/2}{h\sqrt2} = \frac{1}{2\sqrt2}$`], [r`Donc $f$ n'est pas différentiable en $(0, 0)$.`, r`Donc $f$ n'est pas continue en $(0, 0)$.`, r`la première ligne démontre la continuité`]] },
{ l: [4], s: r`On étudie $\displaystyle\int_0^{+\infty}\frac{\sin t}{t}\,\mathrm{d}t$.`, L: [[r`La fonction $t \mapsto \frac{\sin t}{t}$ se prolonge par continuité en $0$.`, r`La fonction $t \mapsto \frac{\sin t}{t}$ n'est pas bornée au voisinage de $0$.`, r`elle tend vers $1$ en $0$`], [r`Pour $X \geq 1$, $\int_1^X\frac{\sin t}{t}\,\mathrm{d}t = \cos 1 - \frac{\cos X}{X} - \int_1^X\frac{\cos t}{t^2}\,\mathrm{d}t$.`, r`Pour $X \geq 1$, $\int_1^X\frac{\sin t}{t}\,\mathrm{d}t = \cos 1 - \frac{\cos X}{X} + \int_1^X\frac{\cos t}{t^2}\,\mathrm{d}t$.`, r`une primitive de $\sin$ est $-\cos$ et la dérivée de $\frac1t$ est $-\frac{1}{t^2}$ : le produit des deux est $\frac{\cos t}{t^2}$, et l'intégration par parties retranche son intégrale`], [r`La fonction $t \mapsto \frac{\cos t}{t^2}$ est intégrable sur $[1 ; +\infty[$, car $\left|\frac{\cos t}{t^2}\right| \leq \frac{1}{t^2}$.`, r`La fonction $t \mapsto \frac{\cos t}{t^2}$ est intégrable sur $[1 ; +\infty[$, car $\left|\frac{\cos t}{t^2}\right| \leq \frac{1}{t}$, qui est intégrable.`, r`$t \mapsto \frac1t$ n'est pas intégrable sur $[1 ; +\infty[$`], [r`L'intégrale étudiée converge donc.`, r`L'intégrale étudiée converge donc absolument.`, r`l'intégration par parties a donné une limite, pas l'intégrabilité de $\left|\frac{\sin t}{t}\right|$`], [r`Comme $\frac{|\sin t|}{t} \geq \frac{\sin^2 t}{t} = \frac{1 - \cos 2t}{2t}$, elle ne converge pas absolument.`, r`Comme $\frac{|\sin t|}{t} \leq \frac1t$, elle ne converge pas absolument.`, r`une majoration par une fonction non intégrable ne permet pas de conclure à la divergence`]] }
].filter((x) => x.l.includes(t));
const P = pick(B), rangs = P.L.map((x, i) => i).filter((i) => P.L[i][1]);
const j = Math.random() < 0.14 ? -1 : pick(rangs), n = P.L.length;
const q = saisie(id, t, {
titre: 'Première ligne fausse d\'une rédaction', skill: 'Relire une preuve pour y trouver une faille', v: j + 1, consigne: 'Écrire le numéro de la première ligne fausse, ou 0 si tout est juste.',
enonce: `${P.s} Une copie écrit :\n\n${P.L.map((x, i) => `**Ligne ${i + 1}.** ${i === j ? x[1] : x[0]}`).join('\n\n')}\n\nQuelle est la première ligne fausse ? Une ligne est fausse si son affirmation ou sa justification l'est.`,
fautes: [],
h1: r`Pour chaque ligne, demandez-vous quel théorème la justifie, et testez-la sur l'exemple le plus simple.`, h2: r`Séparez, dans chaque ligne, ce qui est affirmé de la raison donnée : les deux doivent être exacts.`,
sol: j < 0 ? `Toutes les lignes sont justes : la réponse est $0$. Chacune s'appuie sur la précédente ou sur un résultat du cours.` : `La première ligne fausse est la ligne $${j + 1}$ : ${P.L[j][2]}. On pouvait écrire : « ${P.L[j][0]} »`
});
q.fautes = [...Array(n + 1).keys()].filter((i) => i !== j + 1).map((i) => ({ a: String(i), m: i === 0 ? r`Toutes les lignes ne se justifient pas : testez chacune sur un cas simple.` : r`Cette ligne se justifie, ou une autre avant elle est déjà fausse. Reprenez la rédaction depuis le début, en nommant l'argument de chaque ligne.` }));
return q;
},
integrale() {
const a = pick([-4, -3, -2, 1, 2, 3, 4, 5]), b = cherche(() => R(-5, 6), (x) => x !== 0 && x !== -a), c = R(1, 4), k = R(2, 5), A = R(2, 5);
const F = [
() => [r`\int_0^1 n\,x^n\left(${lin([[a, ''], [b, xp(c)]])}\right)\mathrm{d}x`, Q(a + b), r`La masse de $n\,x^n$ se concentre en $1$, et $\int_0^1 n\,x^n\,\mathrm{d}x \to 1$ : la limite est la valeur en $1$ de $x \mapsto ${lin([[a, ''], [b, xp(c)]])}$.`, [[0, r`Pour $x < 1$, l'intégrande tend vers $0$, mais aucune fonction intégrable ne le domine : calculez l'intégrale.`], [Q(a * (c + 1) + b, c + 1), r`C'est l'intégrale du facteur qui ne dépend pas de $n$ : où se concentre $n\,x^n$ ?`], [a, r`C'est la valeur en $0$ du facteur qui ne dépend pas de $n$ : près de quel point $n\,x^n$ est-il grand ?`]]],
() => [r`\int_0^1 n^2x^n(1 - x)\left(${lin([[a, ''], [b, xp(c)]])}\right)\mathrm{d}x`, Q(a + b), r`On a $\int_0^1 n^2x^n(1 - x)\,\mathrm{d}x = \frac{n^2}{(n+1)(n+2)} \to 1$, et cette masse se concentre en $1$ : la limite est la valeur en $1$ du dernier facteur.`, [[0, r`L'intégrande tend vers $0$ en tout point, mais son maximum explose : l'échange n'est pas permis.`], [Q(a * (c + 1) + b, c + 1), r`C'est l'intégrale du dernier facteur : où se concentre la masse de $n^2x^n(1 - x)$ ?`]]],
() => [r`\int_0^{${A}} \frac{${lin([[2 * a, 'x'], [b, '']])}}{1 + x^n}\,\mathrm{d}x`, Q(a + b), r`L'intégrande tend vers $${lin([[2 * a, 'x'], [b, '']])}$ pour $x < 1$ et vers $0$ pour $x > 1$. Il est dominé par une constante sur le segment : la limite est $\int_0^1 (${lin([[2 * a, 'x'], [b, '']])})\,\mathrm{d}x$.`, [[Q(a * A * A + b * A), r`La limite simple n'est pas la même avant et après $1$.`], [0, r`Pour $x < 1$, $x^n$ tend vers $0$ : que devient alors le quotient ?`], [Q(2 * a + 2 * b, 4), r`En $x = 1$ seulement, le quotient garde un facteur $\frac12$ : un point ne change pas l'intégrale.`]]],
() => [r`\int_0^n \left(1 - \frac{x}{n}\right)^n${xp(c + 1)}\,\mathrm{d}x`, Q(fact(c + 1)), r`On prolonge par $0$ au-delà de $n$ : comme $\ln(1 - u) \leq -u$, l'intégrande est dominé par $e^{-x}x^{${c + 1}}$, et tend vers cette fonction. La limite est $\int_0^{+\infty}x^{${c + 1}}e^{-x}\,\mathrm{d}x = ${c + 1}!$.`, [[Q(fact(c + 2)), r`Attention au décalage : $\int_0^{+\infty}x^me^{-x}\,\mathrm{d}x = m!$, à vérifier pour $m = 0$ et $m = 1$.`], [Q(fact(c)), r`Attention au décalage : $\int_0^{+\infty}x^me^{-x}\,\mathrm{d}x = m!$, à vérifier pour $m = 0$ et $m = 1$.`], [0, r`Quelle est la limite de $\left(1 - \frac{x}{n}\right)^n$ quand $x$ est fixé ?`]]],
() => [r`\int_0^1 ${k}n\ln\left(1 + \frac{${xp(c)}}{n}\right)\mathrm{d}x`, Q(k, c + 1), r`On a $n\ln\left(1 + \frac{${xp(c)}}{n}\right) \to ${xp(c)}$, et $0 \leq n\ln\left(1 + \frac{${xp(c)}}{n}\right) \leq ${xp(c)}$. L'échange est justifié : la limite est $\int_0^1 ${k}${xp(c)}\,\mathrm{d}x$.`, [[0, r`Le logarithme tend vers $0$, mais il est multiplié par $n$ : quel est son équivalent ?`], [k, r`Reste à intégrer la limite simple : c'est une fonction de $x$, pas une constante.`]]]
];
const [I, v, why, fautes] = pick(F)();
return saisie(id, t, {
titre: 'Limite d\'une suite d\'intégrales', skill: 'Justifier un échange de limite et d\'intégrale', v, fautes,
enonce: r`Quelle est la limite, quand $n \to +\infty$, de $$${I}\ ?$$ Avant de conclure par la limite simple, demandez-vous si l'échange est justifié.`,
h1: r`Déterminez la limite simple de l'intégrande, puis cherchez une fonction intégrable, indépendante de $n$, qui le domine.`, h2: r`Si aucune domination n'existe, repérez l'endroit où la masse se concentre et calculez l'intégrale de la partie qui dépend de $n$.`,
sol: `${why} On obtient $${v.tex}$.`
});
}
};
const byTier = {
1: ['negation', 'relation', 'hypothese', 'portee', 'rang', 'implication'],
2: ['negation', 'relation', 'hypothese', 'implication', 'majoration', 'limite', 'portee', 'ordre'],
3: ['hypothese', 'majoration', 'limite', 'ordre', 'theoreme', 'faille'],
4: ['theoreme', 'ordre', 'faille', 'integrale']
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
'agreg-26': []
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
(window.MathsChapitres = window.MathsChapitres || {})["agreg-26"] = "a050aa";
