// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL1.js, js/complementsL1b.js, js/complementsL1c.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL1_CNT(tier) {
return this._L1tag(this._PSA_more('L1CNT', tier) || this._L1CNT_gen(tier));
},
_L1CNT_gen(tier) {
const C = (v) => `$c = ${v}$`;
if (tier === 1) {
const fam = this.randChoice(['rolle', 'rolle', 'abs']);
if (fam === 'rolle') {
const a = this.randNonZero(-3, 3);
const r = this.randInt(-8, 8);
const b = -a * r;
const k = this.randInt(-9, 9);
const h = this.randInt(1, 4);
const lo = this.frac(r - 2 * h, 2);
const hi = this.frac(r + 2 * h, 2);
const m = this.frac(r, 2);
const f = this.poly([[a, 'x^2'], [b, 'x'], [k, '']]);
return this.makeMcq(
'L1-CNT', 1, 'Théorème de Rolle sur un trinôme',
'Vérifier les hypothèses de Rolle et déterminer le point $c$',
`Soit $f(x) = ${f}$ sur $[${lo} ; ${hi}]$. On a $f(${lo}) = f(${hi})$. Quel réel $c \\in ]${lo} ; ${hi}[$ fourni par le théorème de Rolle vérifie $f'(c) = 0$ ?`,
C(m),
[
[C(this.frac(r + h, 2)), "Calcule $f'(x)$, puis remplace $x$ par cette valeur : trouves-tu $0$ ?"],
[C(this.frac(-r, 2)), "Vérifie les signes : remplace $x$ par cette valeur dans $f'(x)$. Trouves-tu $0$ ?"],
[C(this.frac(r - 2 * h, 4)), "Deux points de même image sont symétriques par rapport au sommet de la parabole. Cette valeur est-elle à égale distance des deux bornes ?"],
[C(r), "Reprends la dérivée du terme en $x^2$ : il y a un facteur $2$ à ne pas oublier."],
[C(lo), "C'est une borne de l'intervalle. Le théorème de Rolle donne un point de l'intervalle ouvert où la dérivée s'annule."]
],
'$f$ est polynomiale, donc continue sur le segment et dérivable sur l\'intervalle ouvert.',
`Résous $f'(x) = ${this.poly([[2 * a, 'x'], [b, '']])} = 0$.`,
`$f$ est continue sur $[${lo} ; ${hi}]$, dérivable sur $]${lo} ; ${hi}[$ et $f(${lo}) = f(${hi})$ : Rolle s'applique. $f'(x) = ${this.poly([[2 * a, 'x'], [b, '']])}$ s'annule en $c = ${m}$, qui appartient bien à $]${lo} ; ${hi}[$.`
);
}
const mm = this.randInt(-5, 5);
const h = this.randInt(1, 5);
const g = this.poly([[1, 'x'], [-mm, '']]);
return this.makeMcq(
'L1-CNT', 1, 'Hypothèses du théorème de Rolle',
'Contrôler la dérivabilité avant d\'appliquer Rolle',
`Soit $f(x) = |${g}|$ sur $[${mm - h} ; ${mm + h}]$. On a $f(${mm - h}) = f(${mm + h}) = ${h}$. Que peut-on dire ?`,
`Rolle ne s'applique pas : $f$ n'est pas dérivable en $${mm}$, et $f'$ ne s'annule jamais`,
[
[`Rolle s'applique : $f'(${mm}) = 0$`, `En $${mm}$, la courbe a une pointe. Compare les pentes juste à gauche et juste à droite.`],
[`Rolle s'applique avec $c = ${mm + h}$`, "C'est une borne de l'intervalle, alors que Rolle parle de l'intervalle ouvert. Vérifie d'abord les hypothèses, une par une."],
["Rolle ne s'applique pas car $f$ n'est pas continue", "La valeur absolue d'une fonction affine est continue sur $\\mathbb{R}$. Quelle autre hypothèse du théorème faut-il vérifier ?"],
[`Rolle s'applique : il existe $c$ tel que $f(c) = 0$`, "Le théorème de Rolle parle de $f'(c) = 0$, et non de $f(c) = 0$. Vérifie aussi toutes ses hypothèses."]
],
`Étudie la dérivabilité de $f$ en $${mm}$.`,
`Calcule $f'(x)$ pour $x < ${mm}$ et pour $x > ${mm}$.`,
`$f$ est continue mais pas dérivable en $${mm}$ (dérivées à gauche $-1$ et à droite $1$). Ailleurs $f'(x) = \\pm 1 \\neq 0$ : la conclusion de Rolle est fausse, ce qui montre que l'hypothèse de dérivabilité est indispensable.`
);
}
if (tier === 2) {
const fam = this.randChoice(['quad', 'cube', 'inv', 'arc']);
if (fam === 'arc') return this._L1CNT_arcValue();
if (fam === 'quad') {
const al = this.randNonZero(-4, 4);
const be = this.randInt(-6, 6);
const ga = this.randInt(-5, 5);
const a = this.randInt(-5, 3);
const b = a + this.randInt(1, 6);
const f = this.poly([[al, 'x^2'], [be, 'x'], [ga, '']]);
const slope = al * (a + b) + be;
return this.makeMcq(
'L1-CNT', 2, 'Théorème des accroissements finis',
'Déterminer explicitement le point $c$ du TAF',
`Soit $f(x) = ${f}$ sur $[${a} ; ${b}]$. Le théorème des accroissements finis fournit $c \\in ]${a} ; ${b}[$ tel que $f(${b}) - f(${a}) = ${b - a === 1 ? '' : b - a} f'(c)$. Que vaut $c$ ?`,
C(this.frac(a + b, 2)),
[C(this.frac(b - a, 2)), C(this.frac(slope, 1)), C(this.frac(a + b, 3)), C(a), C(b)],
`Calcule le taux d'accroissement $\\frac{f(${b}) - f(${a})}{${b} - ${this.paren(a)}}$.`,
`$f'(x) = ${this.poly([[2 * al, 'x'], [be, '']])}$.`,
`Le taux d'accroissement vaut $\\frac{f(${b}) - f(${a})}{${b - a}} = ${slope}$. On résout $f'(c) = ${this.poly([[2 * al, 'c'], [be, '']])} = ${slope}$, d'où $c = ${this.frac(a + b, 2)}$ : pour un trinôme, $c$ est toujours le milieu de l'intervalle.`
);
}
if (fam === 'cube') {
const k = this.randInt(1, 6);
const g = this.gcd(k, 3);
const cs = g === 3 ? (k / 3 === 1 ? '\\sqrt{3}' : `${k / 3}\\sqrt{3}`) : `\\frac{${k === 1 ? '' : k}\\sqrt{3}}{3}`;
return this.makeMcq(
'L1-CNT', 2, 'Accroissements finis pour $x^3$',
'Résoudre $f\'(c) = $ taux d\'accroissement',
`Soit $f(x) = x^3$ sur $[0 ; ${k}]$. Quel est le réel $c \\in ]0 ; ${k}[$ donné par le théorème des accroissements finis ?`,
C(cs),
[
[C(this.frac(k, 2)), "C'est le milieu de l'intervalle : ce résultat est vrai pour un trinôme du second degré, pas pour $x^3$."],
[C(this.frac(k, 3)), "Calcule $f'(c)$ pour cette valeur, avec $f'(x) = 3x^2$ : est-ce le taux d'accroissement ? N'oublie pas le carré."],
[C(k === 1 || k === 4 ? this.frac(2 * k, 3) : `\\sqrt{${k}}`), "Calcule $3c^2$ pour cette valeur, puis compare avec le taux d'accroissement de $f$ sur l'intervalle."],
[C(k === 1 ? '\\frac{3}{4}' : this.frac(k * k, 3)), k === 1 ? "Calcule $3c^2$ pour cette valeur, puis compare avec le taux d'accroissement de $f$ sur l'intervalle." : "C'est la valeur de $c^2$. Il reste une étape pour trouver $c$."]
],
`Le taux d'accroissement vaut $\\frac{${k}^3 - 0}{${k}} = ${k * k}$.`,
'Résous $3c^2 = ' + (k * k) + '$ avec $c > 0$.',
`$3c^2 = ${k * k} \\iff c^2 = ${this.frac(k * k, 3)}$, et $c > 0$ donne $c = ${cs}$, qui est bien dans $]0 ; ${k}[$.`
);
}
const pairs = [[1, 4], [1, 9], [2, 8], [4, 9], [1, 16], [3, 12], [4, 16], [2, 18], [9, 16], [1, 25], [4, 25], [8, 18]];
const [a, b] = this.randChoice(pairs);
const c = Math.round(Math.sqrt(a * b));
return this.makeMcq(
'L1-CNT', 2, 'Accroissements finis pour $1/x$',
'Résoudre $f\'(c) = $ taux d\'accroissement',
`Soit $f(x) = \\frac{1}{x}$ sur $[${a} ; ${b}]$. Quel est le réel $c \\in ]${a} ; ${b}[$ donné par le théorème des accroissements finis ?`,
C(c),
[
[C(this.frac(a + b, 2)), "C'est le milieu de l'intervalle : ce résultat est vrai pour un trinôme du second degré, pas pour $\\frac{1}{x}$."],
[C(this.frac(b - a, 2)), "C'est la moitié de la longueur de l'intervalle. Écris plutôt que $f'(c)$ est égal au taux d'accroissement."],
[C(a * b), "C'est la valeur de $c^2$, et elle sort de l'intervalle ou en touche une borne. Il reste une étape pour trouver $c$."],
[C(this.frac(2 * a * b, a + b)), "C'est l'inverse de la moyenne de $\\frac{1}{a}$ et $\\frac{1}{b}$, où $a$ et $b$ sont les bornes. Écris plutôt que $f'(c)$ est égal au taux d'accroissement."]
],
`Le taux d'accroissement vaut $\\frac{\\frac{1}{${b}} - ${this.frac(1, a)}}{${b} - ${a}} = -\\frac{1}{${a * b}}$.`,
'Résous $-\\frac{1}{c^2} = -\\frac{1}{' + (a * b) + '}$.',
`$f'(c) = -\\frac{1}{c^2} = -\\frac{1}{${a * b}}$, donc $c^2 = ${a * b}$ et $c = ${c}$ (moyenne géométrique de $${a}$ et $${b}$).`
);
}
if (tier === 3) {
const fam = this.randChoice(['diffsq', 'cube', 'sin', 'exp', 'root', 'deriv', 'arc']);
if (fam === 'arc') return this._L1CNT_arcCompose();
const V = (v) => `$\\ell = ${v}$`;
let stmt; let ans; let d; let sol; let h2;
if (fam === 'diffsq') {
const a = this.randNonZero(-6, 6);
stmt = `f(x) = \\dfrac{x^2 - ${a * a}}{${this.poly([[1, 'x'], [-a, '']])}}`;
ans = 2 * a; d = [a, a * a, 0, -2 * a];
h2 = `Factorise $x^2 - ${a * a} = ${this._L1fac(a, 'x')}${this._L1fac(-a, 'x')}$.`;
sol = `Pour $x \\neq ${a}$, $f(x) = ${this.poly([[1, 'x'], [a, '']])} \\to ${2 * a}$.`;
stmt = `Soit ${'$' + stmt + '$'} définie sur $\\mathbb{R} \\setminus \\{${a}\\}$. Quelle valeur $\\ell$ faut-il donner à $f(${a})$ pour prolonger $f$ par continuité en $${a}$ ?`;
} else if (fam === 'cube') {
const a = this.randNonZero(-4, 4);
stmt = `Soit $f(x) = \\dfrac{x^3 ${a > 0 ? '-' : '+'} ${Math.abs(a ** 3)}}{${this.poly([[1, 'x'], [-a, '']])}}$ définie sur $\\mathbb{R} \\setminus \\{${a}\\}$. Quelle valeur $\\ell$ faut-il donner à $f(${a})$ pour prolonger $f$ par continuité ?`;
ans = 3 * a * a; d = [a * a, 3 * a, 0, 2 * a * a];
h2 = `$x^3 - a^3 = (x - a)(x^2 + ax + a^2)$ avec $a = ${a}$.`;
sol = `Pour $x \\neq ${a}$, $f(x) = ${this.poly([[1, 'x^2'], [a, 'x'], [a * a, '']])} \\to 3 \\times ${this.paren(a)}^2 = ${3 * a * a}$.`;
} else if (fam === 'sin') {
const k = this.randInt(2, 9);
const m = this.randInt(1, 5);
stmt = `Soit $f(x) = \\dfrac{\\sin(${k}x)}{${m === 1 ? '' : m}x}$ pour $x \\neq 0$. Quelle valeur $\\ell$ faut-il donner à $f(0)$ pour prolonger $f$ par continuité en $0$ ?`;
ans = this.frac(k, m); d = [this.frac(m, k), k, 1, 0];
h2 = 'Utilise $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$.';
sol = `$f(x) = ${this.frac(k, m)} \\cdot \\dfrac{\\sin(${k}x)}{${k}x} \\to ${this.frac(k, m)}$.`;
} else if (fam === 'exp') {
const k = this.randNonZero(-6, 6);
const m = this.randInt(1, 4);
stmt = `Soit $f(x) = \\dfrac{e^{${this.coefStr(k, 'x')}} - 1}{${m === 1 ? '' : m}x}$ pour $x \\neq 0$. Quelle valeur $\\ell$ faut-il donner à $f(0)$ pour prolonger $f$ par continuité en $0$ ?`;
ans = this.frac(k, m); d = [this.frac(-k, m), this.frac(m, k), 1, 0];
h2 = 'Utilise $\\lim_{u \\to 0} \\frac{e^u - 1}{u} = 1$ (nombre dérivé de $\\exp$ en $0$).';
sol = `$f(x) = ${this.frac(k, m)} \\cdot \\dfrac{e^{${this.coefStr(k, 'x')}} - 1}{${this.coefStr(k, 'x')}} \\to ${this.frac(k, m)}$.`;
} else if (fam === 'root') {
const a = this.randInt(1, 6);
stmt = `Soit $f(x) = \\dfrac{\\sqrt{x + ${a * a}} - ${a}}{x}$ pour $x \\in [-${a * a} ; 0[ \\cup ]0 ; +\\infty[$. Quelle valeur $\\ell$ faut-il donner à $f(0)$ pour prolonger $f$ par continuité en $0$ ?`;
ans = this.frac(1, 2 * a); d = [this.frac(1, a), this.frac(a, 2), 0, this.frac(1, a * a), this.frac(1, 4 * a), this.frac(-1, 2 * a)];
h2 = 'Multiplie par la quantité conjuguée.';
sol = `$f(x) = \\dfrac{1}{\\sqrt{x + ${a * a}} + ${a}} \\to ${this.frac(1, 2 * a)}$.`;
} else {
const n = this.randInt(2, 5);
const a = this.randNonZero(-3, 3);
stmt = `Que vaut $\\ell = \\lim\\limits_{h \\to 0} \\dfrac{(${this.poly([[a, ''], [1, 'h']])})^{${n}} - ${this.paren(a)}^{${n}}}{h}$ ?`;
ans = n * a ** (n - 1); d = [a ** n, n * a ** n, (n - 1) * a ** (n - 1), 0];
h2 = `Reconnais le nombre dérivé de $x \\mapsto x^{${n}}$ en $${a}$.`;
sol = `C'est le nombre dérivé de $x \\mapsto x^{${n}}$ en $${a}$ : $${n} \\times ${this.pow(this.paren(a), n - 1)} = ${ans}$.`;
}
return this.makeMcq(
'L1-CNT', 3, 'Prolongement par continuité et limites usuelles',
'Lever une indétermination du type « 0 sur 0 » par factorisation, limite usuelle ou nombre dérivé',
stmt, V(ans), d.map(V),
'La valeur cherchée est la limite de $f$ au point considéré.',
h2, sol + ' Cette limite finie permet le prolongement.'
);
}
const fam = this.randChoice(['roots', 'roots', 'iaf', 'iaf', 'bornes']);
if (fam === 'bornes') {
return this.makeMcq(
'L1-CNT', 4, 'Théorème des bornes atteintes (Weierstrass)',
'Appliquer le théorème des bornes atteintes à une fonction continue sur un segment',
"Soit $f : [a ; b] \\to \\mathbb{R}$ une fonction continue sur le segment $[a ; b]$. Que garantit le théorème des bornes atteintes sur l'ensemble image $f([a ; b])$ ?",
"$f([a ; b])$ est borné et ses bornes sont atteintes : $\\sup f = \\max f$ et $\\inf f = \\min f$",
[
["$f([a ; b])$ est borné, mais ses bornes ne sont jamais atteintes en $a$ ou en $b$", "Teste avec $f(x) = x$ sur $[0 ; 1]$ : en quels points le minimum et le maximum sont-ils atteints ?"],
["$f([a ; b])$ est un intervalle ouvert $]m ; M[$", "Teste avec $f(x) = x$ sur $[0 ; 1]$ : l'ensemble image contient-il ses bornes ?"],
["La borne supérieure n'est atteinte que si $f$ est dérivable", "Teste avec $f(x) = 1 - |x|$ sur $[-1 ; 1]$ : $f$ n'est pas dérivable en $0$. Son maximum est-il atteint ?"]
],
"Pense à $x \\mapsto x$ sur $[0 ; 1]$ : son maximum et son minimum sont-ils atteints ? Où ?",
"Dans la démonstration, on prend une suite $(x_n)$ de $[a ; b]$ telle que $f(x_n) \\to \\sup f$, puis on en extrait une suite convergente (Bolzano-Weierstrass).",
"Soit $M = \\sup f$ et $(x_n)$ une suite de $[a ; b]$ telle que $f(x_n) \\to M$. La suite $(x_n)$ est bornée : par le théorème de Bolzano-Weierstrass, une suite extraite $(x_{\\varphi(n)})$ converge vers un réel $c$, et $c \\in [a ; b]$ car les inégalités larges passent à la limite. Par continuité, $f(x_{\\varphi(n)}) \\to f(c)$. Donc $M = f(c)$ : $M$ est un nombre réel et il est atteint. Le même raisonnement appliqué à $-f$ donne le minimum."
);
}
if (fam === 'roots') {
const k = this.randInt(1, 3);
const T = 2 * k ** 3;
const kind = this.randChoice([3, 3, 1, 1, 2]);
let c;
if (kind === 3) c = this.randInt(-(T - 1), T - 1);
else if (kind === 2) c = this.randChoice([T, -T]);
else c = this.randChoice([1, -1]) * (T + this.randInt(1, 12));
const lab = { 3: 'Trois racines réelles distinctes', 2: 'Deux racines réelles distinctes (dont une double)', 1: 'Une seule racine réelle' };
const P = this.poly([[1, 'x^3'], [-3 * k * k, 'x'], [c, '']]);
return this.makeMcq(
'L1-CNT', 4, 'Nombre de racines réelles d\'un polynôme de degré 3',
'Combiner variations, théorème des valeurs intermédiaires et Rolle',
`Combien de racines réelles distinctes possède l'équation $${P} = 0$ ?`,
lab[kind],
[lab[1], lab[2], lab[3], 'Aucune racine réelle'].filter((x) => x !== lab[kind]),
`Étudie les variations de $P(x) = ${P}$ : $P'(x) = 3x^2 - ${3 * k * k}$ s'annule en $\\pm ${k}$.`,
`Calcule les valeurs des extremums locaux $P(-${k})$ et $P(${k})$ et regarde leurs signes.`,
`$P$ est croissante sur $]-\\infty ; -${k}]$, décroissante sur $[-${k} ; ${k}]$, croissante sur $[${k} ; +\\infty[$, avec $P(-${k}) = ${2 * k ** 3 + c}$ et $P(${k}) = ${-2 * k ** 3 + c}$. ${kind === 3 ? 'Le maximum local est > 0 et le minimum local < 0 : par le TVI sur chacun des trois intervalles, il y a trois racines distinctes.' : kind === 2 ? 'Un extremum local est nul : c\'est une racine double, et le TVI fournit une autre racine simple.' : 'Les deux extremums locaux sont de même signe : par stricte monotonie et le TVI, il n\'y a qu\'une seule racine réelle.'}`
);
}
const n = this.randChoice([2, 3]);
const a = this.randInt(-4, 2);
const b = a + this.randInt(1, 4);
const m = Math.max(Math.abs(a), Math.abs(b));
const M = n === 2 ? 2 * m : 3 * m * m;
const Mv = (v) => `$M = ${v}$`;
return this.makeMcq(
'L1-CNT', 4, 'Inégalité des accroissements finis',
'Majorer $|f\'|$ sur un segment pour obtenir une constante de Lipschitz',
`Soit $f(x) = x^${n}$ sur $I = [${a} ; ${b}]$. Quelle est la plus petite constante $M$ telle que l'inégalité des accroissements finis donne $|f(x) - f(y)| \\le M |x - y|$ pour tous $x, y \\in I$ (avec $M = \\sup_I |f'|$) ?`,
Mv(M),
[Mv(n === 2 ? 2 * Math.min(Math.abs(a), Math.abs(b)) + 1 : 3 * Math.min(a * a, b * b) + 1), Mv(Math.abs(b ** n - a ** n)), Mv(n * m), Mv(M + n), Mv(m ** n)],
`$f'(x) = ${n}x${n === 3 ? '^2' : ''}$ : cherche le maximum de $|f'|$ sur $[${a} ; ${b}]$.`,
`$|f'|$ est maximal à l'extrémité de plus grande valeur absolue, ici $${Math.abs(a) >= Math.abs(b) ? a : b}$.`,
`$\\sup_{[${a} ; ${b}]} |f'(x)| = ${n === 2 ? `2 \\times ${m}` : `3 \\times ${m}^2`} = ${M}$. Par l'inégalité des accroissements finis, $|f(x) - f(y)| \\le ${M} |x - y|$, et cette constante est optimale pour cette méthode.`
);
},
_L1piStr(k) {
if (k === 0) return '0';
const g = this.gcd(Math.abs(k), 12);
const n = k / g; const d = 12 / g;
const s = n < 0 ? '-' : '';
const num = Math.abs(n) === 1 ? '\\pi' : `${Math.abs(n)}\\pi`;
return d === 1 ? `${s}${num}` : `${s}\\frac{${num}}{${d}}`;
},
_L1CNT_arcMsg(f, v, k) {
const nom = { arcsin: 'sinus', arccos: 'cosinus', arctan: 'tangente' }[f];
const itv = { arcsin: '\\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]', arccos: '[0 ; \\pi]', arctan: '\\left]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right[' }[f];
const T = { arcsin: Math.sin, arccos: Math.cos, arctan: Math.tan }[f];
const co = { arcsin: Math.cos, arccos: Math.sin, arctan: (x) => 1 / Math.tan(x) }[f];
const x = v * Math.PI / 12; const y = T(k * Math.PI / 12);
const eq = (s, t) => Math.abs(s - t) < 1e-9;
if (f === 'arctan' && ((v % 12) + 12) % 12 === 6) return 'La tangente n\'est pas définie pour cet angle.';
const le = f === 'arctan' ? 'La tangente' : `Le ${nom}`;
if (eq(T(x), y) && (f === 'arcsin' ? Math.abs(k) === 6 : f === 'arccos' && (k === 0 || k === 12))) return `Le ${nom} de cet angle a la bonne valeur, mais cet angle est-il dans l'intervalle où $\\${f}$ prend ses valeurs ?`;
if (eq(T(x), y)) return `${le} de cet angle a la bonne valeur, mais $\\${f}$ ne prend ses valeurs que dans $${itv}$. Cet angle y est-il ?`;
if (eq(co(x), y)) return f === 'arctan' ? 'La tangente de cet angle est l\'inverse de celle qu\'il faut.' : `C'est le ${f === 'arcsin' ? 'cosinus' : 'sinus'} de cet angle qui a la bonne valeur, pas son ${nom}.`;
if (eq(T(x), -y)) return `${le} de cet angle est l'opposé de ${f === 'arctan' ? 'celle' : 'celui'} qu'il faut : vérifie les signes.`;
return `Calcule ${f === 'arctan' ? 'la tangente' : `le ${nom}`} de cet angle et compare avec la valeur entre parenthèses.`;
},
_L1CNT_arcValue() {
const SIN = [['-1', -6], ['-\\frac{\\sqrt{3}}{2}', -4], ['-\\frac{\\sqrt{2}}{2}', -3], ['-\\frac{1}{2}', -2], ['0', 0],
['\\frac{1}{2}', 2], ['\\frac{\\sqrt{2}}{2}', 3], ['\\frac{\\sqrt{3}}{2}', 4], ['1', 6]];
const TAN = [['-\\sqrt{3}', -4], ['-1', -3], ['-\\frac{\\sqrt{3}}{3}', -2], ['0', 0], ['\\frac{\\sqrt{3}}{3}', 2], ['1', 3], ['\\sqrt{3}', 4]];
const P = (k) => `$${this._L1piStr(k)}$`;
const f = this.randChoice(['arcsin', 'arccos', 'arctan']);
const [y, s] = this.randChoice(f === 'arctan' ? TAN : SIN);
const neg = y.startsWith('-');
const absY = neg ? y.slice(1) : y;
let k; let other; let hint1; let hint2; let sol;
if (f === 'arcsin') {
k = s; other = 6 - s;
hint1 = '$\\arcsin y$ est l\'unique angle $\\theta \\in \\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]$ tel que $\\sin\\theta = y$.';
hint2 = neg ? `$\\arcsin$ est impaire : $\\arcsin(${y}) = -\\arcsin\\left(${absY}\\right)$. Cherche un angle remarquable de sinus $${absY}$.` : `Cherche un angle remarquable de $\\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]$ dont le sinus vaut $${y}$.`;
sol = `$\\sin\\left(${this._L1piStr(k)}\\right) = ${y}$ et $${this._L1piStr(k)} \\in \\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]$, donc $\\arcsin\\left(${y}\\right) = ${this._L1piStr(k)}$.`;
} else if (f === 'arccos') {
k = 6 - s; other = s;
hint1 = '$\\arccos y$ est l\'unique angle $\\theta \\in [0 ; \\pi]$ tel que $\\cos\\theta = y$.';
hint2 = neg ? `Pour $y < 0$, l'angle cherché est dans $\\left]\\frac{\\pi}{2} ; \\pi\\right]$ : utilise $\\cos(\\pi - \\alpha) = -\\cos\\alpha$, avec $\\alpha$ angle remarquable de cosinus $${absY}$.` : `Cherche un angle remarquable de $[0 ; \\pi]$ dont le cosinus vaut $${y}$.`;
sol = `$\\cos\\left(${this._L1piStr(k)}\\right) = ${y}$ et $${this._L1piStr(k)} \\in [0 ; \\pi]$, donc $\\arccos\\left(${y}\\right) = ${this._L1piStr(k)}$.` + (neg ? ' Ce n\'est pas l\'opposé de $\\arccos\\left(' + absY + '\\right)$ : $\\arccos$ est à valeurs dans $[0 ; \\pi]$.' : '');
} else {
k = s; other = 6 - s;
hint1 = '$\\arctan y$ est l\'unique angle $\\theta \\in \\left]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right[$ tel que $\\tan\\theta = y$.';
hint2 = neg ? `$\\arctan$ est impaire : $\\arctan(${y}) = -\\arctan\\left(${absY}\\right)$. Cherche un angle remarquable de tangente $${absY}$.` : `Cherche un angle remarquable de $\\left]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right[$ dont la tangente vaut $${y}$.`;
sol = `$\\tan\\left(${this._L1piStr(k)}\\right) = ${y}$ et $${this._L1piStr(k)} \\in \\left]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right[$, donc $\\arctan\\left(${y}\\right) = ${this._L1piStr(k)}$.`;
}
const d = [other, -k, k + 6, k - 6, k === 0 ? 3 : 2 * k, k + 12].filter((v) => v !== k && v !== 0).map((v) => [P(v), this._L1CNT_arcMsg(f, v, k)]);
return this.makeMcq(
'L1-CNT', 2, 'Valeurs exactes des fonctions trigonométriques réciproques',
`Calculer $\\${f}$ en un point remarquable`,
`Que vaut $\\${f}\\left(${y}\\right)$ ?`,
P(k), d, hint1, hint2, sol
);
},
_L1CNT_arcCompose() {
const f = this.randChoice(['arcsin', 'arccos', 'arctan']);
const inMain = (k) => (f === 'arccos' ? k >= 0 && k <= 12 : f === 'arcsin' ? Math.abs(k) <= 6 : Math.abs(k) < 6);
const pool = [];
for (let k = -22; k <= 22; k++) {
if (k % 2 !== 0 && k % 3 !== 0) continue;
if (inMain(k)) continue;
if (f === 'arctan' && ((k % 12) + 12) % 12 === 6) continue;
pool.push(k);
}
const a = this.randChoice(pool);
let r = ((a % 24) + 24) % 24; if (r > 12) r -= 24;
let k; let step;
const A = this._L1piStr(a); const R = this._L1piStr(r);
const red = r !== a ? `$${A} = ${R} ${a > r ? '+' : '-'} ${this._L1piStr(Math.abs(a - r))}$, donc ` : '';
if (f === 'arcsin') {
if (r > 6) { k = 12 - r; step = `${red}$\\sin\\left(${A}\\right) = \\sin\\left(\\pi - ${r === 12 ? '\\pi' : R}\\right) = \\sin\\left(${this._L1piStr(k)}\\right)$`; }
else if (r < -6) { k = -12 - r; step = `${red}$\\sin\\left(${A}\\right) = \\sin\\left(-\\pi - \\left(${R}\\right)\\right) = \\sin\\left(${this._L1piStr(k)}\\right)$`; }
else { k = r; step = `${red}$\\sin\\left(${A}\\right) = \\sin\\left(${this._L1piStr(k)}\\right)$`; }
step += ` et $${this._L1piStr(k)} \\in \\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]$`;
} else if (f === 'arccos') {
k = Math.abs(r);
step = `${red}$\\cos\\left(${A}\\right) = \\cos\\left(${this._L1piStr(k)}\\right)$${r < 0 ? ' (parité de $\\cos$)' : ''} et $${this._L1piStr(k)} \\in [0 ; \\pi]$`;
} else {
k = a - 12 * Math.round(a / 12);
const m = (a - k) / 12;
step = `$\\tan$ est $\\pi$-périodique et $${A} = ${this._L1piStr(k)} ${m > 0 ? '+' : '-'} ${this._L1piStr(12 * Math.abs(m))}$, donc $\\tan\\left(${A}\\right) = \\tan\\left(${this._L1piStr(k)}\\right)$ et $${this._L1piStr(k)} \\in \\left]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right[$`;
}
const trig = { arcsin: 'sin', arccos: 'cos', arctan: 'tan' }[f];
const itv = { arcsin: '\\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]', arccos: '[0 ; \\pi]', arctan: '\\left]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right[' }[f];
const P = (v) => `$${this._L1piStr(v)}$`;
const d = [a, -k, r, 12 - k, k - 12, k + 6, k - 6, k + 3].filter((v) => v !== k && v !== 0).map((v) => [P(v), this._L1CNT_arcMsg(f, v, k)]);
return this.makeMcq(
'L1-CNT', 3, 'Composée d\'une fonction trigonométrique et de sa réciproque',
'Tenir compte de l\'intervalle image de la réciproque',
`Que vaut $\\${f}\\left(\\${trig}\\left(${A}\\right)\\right)$ ?`,
P(k), d,
`$\\${f}\\left(\\${trig}\\, a\\right)$ est l'unique angle de $${itv}$ qui a ${{ sin: 'le même sinus', cos: 'le même cosinus', tan: 'la même tangente' }[trig]} que $a$ ; ce n'est $a$ que si $a$ appartient à cet intervalle.`,
f === 'arctan' ? 'Utilise la $\\pi$-périodicité de $\\tan$ pour te ramener dans $\\left]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right[$.'
: f === 'arcsin' ? 'Ramène l\'angle dans $]-\\pi ; \\pi]$ grâce à la $2\\pi$-périodicité, puis utilise $\\sin(\\pi - x) = \\sin x$ si nécessaire.'
: 'Ramène l\'angle dans $]-\\pi ; \\pi]$ grâce à la $2\\pi$-périodicité, puis utilise la parité de $\\cos$ si nécessaire.',
`${step}, d'où $\\${f}\\left(\\${trig}\\left(${A}\\right)\\right) = ${this._L1piStr(k)}$.`
);
},
_L1CNT_psa(tier) {
return { 1: { p: 0.34, f: [this._PSA_cntHyp] }, 3: { p: 0.34, f: [this._PSA_cntHop] }, 4: { p: 0.34, f: [this._PSA_cntRecip] } }[tier] || null;
},
_PSA_cntHyp() {
const a = this.randInt(2, 9), fn = this.randChoice(['cosh', 'sinh', 'tanh']);
const num = { cosh: a * a + 1, sinh: a * a - 1, tanh: a * a - 1 }[fn];
const den = { cosh: 2 * a, sinh: 2 * a, tanh: a * a + 1 }[fn];
const def = { cosh: '\\cosh x = \\frac{e^x + e^{-x}}{2}', sinh: '\\sinh x = \\frac{e^x - e^{-x}}{2}', tanh: '\\tanh x = \\frac{e^x - e^{-x}}{e^x + e^{-x}}' }[fn];
const calc = {
cosh: `\\frac{${a} + \\frac{1}{${a}}}{2} = \\frac{${a * a + 1}}{${2 * a}}`,
sinh: `\\frac{${a} - \\frac{1}{${a}}}{2} = \\frac{${a * a - 1}}{${2 * a}}`,
tanh: `\\frac{${a} - \\frac{1}{${a}}}{${a} + \\frac{1}{${a}}} = \\frac{${a * a - 1}}{${a * a + 1}}`
}[fn];
return this.makeExact('L1-CNT', 1, 'Fonctions hyperboliques en ln a', 'Calculer avec les fonctions hyperboliques',
`**Calculer la valeur exacte de $\\${fn}(\\ln ${a})$.**`,
this._L1in([num, den]),
`Reviens à la définition : $${def}$.`,
`Utilise $e^{\\ln ${a}} = ${a}$ et $e^{-\\ln ${a}} = \\frac{1}{${a}}$.`,
`$\\${fn}(\\ln ${a}) = ${calc}${this.gcd(num, den) > 1 ? ` = ${this.frac(num, den)}` : ''}$.`,
{ instruction: 'Saisir une fraction irréductible, par exemple 5/4.' });
},
_PSA_cntHop() {
let a, b;
do { a = this.randInt(1, 6); b = this.randInt(1, 6); } while (a === b);
const ty = this.randInt(0, 2), ax = this.coefStr(a, 'x'), bx = this.coefStr(b, 'x');
let ex, h2, sol, ans;
if (ty === 0) {
ex = `\\dfrac{e^{${ax}} - 1}{\\sin(${bx})}`; ans = [a, b];
h2 = `Les dérivées du numérateur et du dénominateur sont $${this.coefStr(a, `e^{${ax}}`)}$ et $${this.coefStr(b, `\\cos(${bx})`)}$.`;
sol = `Le quotient des dérivées $\\dfrac{${this.coefStr(a, `e^{${ax}}`)}}{${this.coefStr(b, `\\cos(${bx})`)}}$ tend vers $${this.frac(a, b)}$ en $0$, donc la limite cherchée vaut $${this.frac(a, b)}$.`;
} else if (ty === 1) {
ex = `\\dfrac{\\ln(1 + ${ax})}{e^{${bx}} - 1}`; ans = [a, b];
h2 = `Les dérivées du numérateur et du dénominateur sont $\\frac{${a}}{1 + ${ax}}$ et $${this.coefStr(b, `e^{${bx}}`)}$.`;
sol = `Le quotient des dérivées $\\dfrac{${a}}{(1 + ${ax}) \\cdot ${this.coefStr(b, `e^{${bx}}`)}}$ tend vers $${this.frac(a, b)}$ en $0$, donc la limite cherchée vaut $${this.frac(a, b)}$.`;
} else {
ex = `\\dfrac{1 - \\cos(${ax})}{x^2}`; ans = [a * a, 2];
h2 = `Une première application donne $\\dfrac{${this.coefStr(a, `\\sin(${ax})`)}}{2x}$, dont le numérateur et le dénominateur tendent encore vers $0$ : recommence.`;
sol = `Après une première application : $\\dfrac{${this.coefStr(a, `\\sin(${ax})`)}}{2x}$ ; après une seconde : $\\dfrac{${this.coefStr(a * a, `\\cos(${ax})`)}}{2}$, qui tend vers $${this.frac(a * a, 2)}$. La limite vaut $${this.frac(a * a, 2)}$.`;
}
return this.makeExact('L1-CNT', 3, 'Règle de L\'Hôpital', 'Lever une indétermination par la règle de L\'Hôpital',
`**Déterminer $\\displaystyle \\lim_{x \\to 0} ${ex}$.**`,
this._L1in(ans),
'Le numérateur et le dénominateur tendent tous deux vers $0$ : applique la règle de L\'Hôpital, c\'est-à-dire étudie la limite du quotient des dérivées.',
h2, sol,
{ instruction: 'Saisir la limite, sous forme de fraction irréductible si besoin.' });
},
_PSA_cntRecip() {
const deg = this.randChoice([3, 5]), a = this.randInt(1, 6), b = this.randInt(-5, 5), x0 = this.randInt(-2, 2);
const y0 = x0 ** deg + a * x0 + b, fp = deg * x0 ** (deg - 1) + a;
return this.makeExact('L1-CNT', 4, 'Dérivée d\'une fonction réciproque', 'Dériver une fonction réciproque',
`Soit $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = ${this.poly([[1, `x^${deg}`], [a, 'x'], [b, '']])}$. Elle est strictement croissante et bijective, et sa réciproque $f^{-1}$ est dérivable sur $\\mathbb{R}$.\n**Calculer $(f^{-1})'(${y0})$.**`,
this._L1in([1, fp]),
'Utilise la formule $(f^{-1})\'(y) = \\dfrac{1}{f\'(f^{-1}(y))}$ : commence par trouver l\'antécédent de la valeur par $f$.',
`$f(${x0}) = ${y0}$, donc $f^{-1}(${y0}) = ${x0}$. Calcule ensuite $f'(x) = ${this.poly([[deg, `x^${deg - 1}`], [a, '']])}$ en ce point.`,
`$f(${x0}) = ${y0}$, donc $f^{-1}(${y0}) = ${x0}$, et $f'(${x0}) = ${fp}$. Ainsi $(f^{-1})'(${y0}) = ${this.frac(1, fp)}$.`,
{ instruction: 'Saisir une fraction irréductible, par exemple 1/7.' });
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g, b / g]; };
const fr = (a, b) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
const ft = (a, b) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
const lin = (T) => {
let s = '';
for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
return s || '0';
};
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o, juste, faux, mess) => { const list = G.shuffle([juste, ...faux]); return Object.assign({ type: 'mcq', options: list, correctIndex: list.indexOf(juste), answer: juste }, mess && { explanations: list.map((x) => (x === juste ? '' : mess[faux.indexOf(x)])) }, o); };
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const juger = (o, banque) => {
const v = G.shuffle(banque.filter((x) => x[1])), f = G.shuffle(banque.filter((x) => !x[1])), k = rnd(1, 3);
return G._multiQuestion(Object.assign({ propositions: v.slice(0, k).concat(f.slice(0, 4 - k)).map(([t, w, p]) => ({ t, v: w, p })) }, o));
};
const amorcer = (o) => {
const j = rnd(0, Math.max(0, Math.min(o.fausse - 1, o.lignes.length - 2)));
return j ? Object.assign({}, o, { intro: `${o.intro}\n\n**Déjà vérifié, sans erreur.** ${o.lignes.slice(0, j).join(' ')}`, lignes: o.lignes.slice(j), fausse: o.fausse - j }) : o;
};
const autresLignes = (fausse) => [1, 2, 3, 4, 5, 6].filter((i) => i !== fausse).map((i) => ({ a: String(i), m: 'Reprends les lignes dans l\'ordre, depuis le début. Pour chacune, cherche la règle ou le théorème qui la justifie, puis vérifie toutes ses hypothèses.' }));
const fautive = (o) => (o.amorce ? fautive(Object.assign(amorcer(o), { amorce: false })) : exo({
title: o.titre, skill: o.competence || 'Repérer l\'étape fausse d\'un raisonnement',
statement: `${o.intro}\n\n${o.lignes.map((l, i) => `**Ligne ${i + 1}** : ${l}`).join('\n\n')}\n\nCe raisonnement contient une erreur. **Quelle est la première ligne fausse ?**\n\n*Écrire seulement son numéro.*`,
answer: String(o.fausse), acceptedAnswers: [`ligne ${o.fausse}`], fautes: autresLignes(o.fausse), placeholder: 'Numéro de la ligne', hint1: o.indice, hint2: o.indice2,
solution: `La première ligne fausse est la **ligne ${o.fausse}**. ${o.pourquoi}\n\n**Raisonnement corrigé.** ${o.correction}`
}));
const BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)', VERT = 'var(--fig-vert, #047857)', GRIS = 'var(--text-muted, #64748b)', NOIR = 'var(--text-main, #0f172a)';
const repere = (o) => {
const [x0, x1] = o.x, [y0, y1] = o.y, W = Math.round((x1 - x0) * o.ux + 50), H = Math.round((y1 - y0) * o.uy + 36);
const f2 = (v) => Math.round(v * 100) / 100, X = (x) => f2(30 + (x - x0) * o.ux), Y = (y) => f2(H - 20 - (y - y0) * o.uy), ax = Math.max(x0, Math.min(0, x1)), ay = Math.max(y0, Math.min(0, y1));
const lbl = (v) => String(+v.toFixed(2)).replace('.', ',').replace('-', '−');
let s = '';
for (let x = x0; x <= x1 + 1e-9; x += o.px || 1) s += `<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="${GRIS}" stroke-width="0.5" stroke-opacity="0.35"/><text x="${X(x)}" y="${Y(ay) + 14}" font-size="11" text-anchor="middle" fill="${GRIS}">${lbl(x)}</text>`;
for (let y = y0; y <= y1 + 1e-9; y += o.py || 1) s += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="${GRIS}" stroke-width="0.5" stroke-opacity="0.35"/>${Math.abs(y - ay) < 1e-9 ? '' : `<text x="${X(ax) - 5}" y="${Y(y) + 4}" font-size="11" text-anchor="end" fill="${GRIS}">${lbl(y)}</text>`}`;
s += `<line x1="${X(x0)}" y1="${Y(ay)}" x2="${X(x1)}" y2="${Y(ay)}" stroke="${GRIS}" stroke-width="1.5"/><line x1="${X(ax)}" y1="${Y(y0)}" x2="${X(ax)}" y2="${Y(y1)}" stroke="${GRIS}" stroke-width="1.5"/>`;
return `<svg class="geo-svg-figure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="width:100%; max-width:${W}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${o.titre}" xmlns="http://www.w3.org/2000/svg">${s}${o.corps(X, Y)}</svg>`;
};
const courbe = (X, Y, f, a, b, color = BLEU) => { const p = []; for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120; p.push(`${X(x)},${Y(f(x))}`); } return `<polyline points="${p.join(' ')}" fill="none" stroke="${color}" stroke-width="2.2"/>`; };
const point = (X, Y, x, y, color = ROUGE) => `<circle cx="${X(x)}" cy="${Y(y)}" r="3.6" fill="${color}"/>`;
const continueCNT = () => {
const c = rnd(-3, 4, [0]), a = rnd(-5, 5, [0]), p = rnd(-4, 5), d = c * c + p * c, b = rnd(-6, 6), v = a * c + b, q = v - d;
const inv = rnd(0, 1);
const aff = inv ? `m x ${b ? pm(b) : ''}`.trim() : lin([[a, 'x'], [b, '']]), tri = inv ? lin([[1, 'x^2'], [p, 'x'], [q, '']]) : lin([[1, 'x^2'], [p, 'x']]) + ' + m';
return exo({
title: 'Paramètre rendant une fonction continue', skill: 'Écrire la continuité en un point de raccord',
statement: r`Soit $m$ un réel et $f$ la fonction définie sur $\mathbb{R}$ par

$$f(x) = \begin{cases} ${aff.replace('m x', 'mx')} & \text{si } x < ${c} \\ ${tri} & \text{si } x \ge ${c} \end{cases}$$

**Pour quelle valeur de $m$ la fonction $f$ est-elle continue sur $\mathbb{R}$ ?**`,
answer: inv ? String(a) : String(q), placeholder: 'Un entier',
hint1: r`$f$ est continue partout, sauf peut-être en $${c}$. Calcule sa limite à gauche de $${c}$ et sa valeur en $${c}$.`, hint2: r`Il faut que $\displaystyle\lim_{x \to ${c}^-} f(x) = f(${c})$.`,
solution: r`Sur $]-\infty ; ${c}[$ et sur $]${c} ; +\infty[$, $f$ est un polynôme : elle est continue.

En $${c}$ : la limite à gauche est $${inv ? lin([[c, 'm'], [b, '']]) : v}$, et $f(${c}) = ${inv ? v : lin([[d, ''], [1, 'm']])}$.

$f$ est continue en $${c}$ si et seulement si ces deux nombres sont égaux : $${inv ? `${lin([[c, 'm'], [b, '']])} = ${v}` : `${lin([[d, ''], [1, 'm']])} = ${v}`}$, donc $m = ${inv ? a : q}$.`
});
};
const cotesCNT = () => {
const x0 = rnd(-1, 2), g = rnd(-1, 4), d = rnd(-1, 4, [g]), g0 = rnd(-1, 4), d0 = rnd(-1, 4), val = pick([g, d, rnd(-1, 4, [g, d])]), xa = x0 - 3, xb = x0 + 3;
const fig = repere({
x: [xa, xb], y: [-2, 5], ux: 46, uy: 28, titre: `Courbe d'une fonction f. À gauche de x = ${x0} : segment de (${xa} ; ${g0}) à (${x0} ; ${g}), extrémité droite exclue. À droite : segment de (${x0} ; ${d}) à (${xb} ; ${d0}), extrémité gauche exclue. Point isolé ou inclus : (${x0} ; ${val}).`,
corps: (X, Y) => `<line x1="${X(xa)}" y1="${Y(g0)}" x2="${X(x0)}" y2="${Y(g)}" stroke="${BLEU}" stroke-width="2.4"/><line x1="${X(x0)}" y1="${Y(d)}" x2="${X(xb)}" y2="${Y(d0)}" stroke="${BLEU}" stroke-width="2.4"/>` + [g, d].filter((y) => y !== val).map((y) => `<circle cx="${X(x0)}" cy="${Y(y)}" r="4" fill="var(--bg-card, #ffffff)" stroke="${BLEU}" stroke-width="2"/>`).join('') + point(X, Y, x0, val, BLEU)
});
return exo({
title: 'Limites à gauche et à droite sur un graphique', skill: 'Distinguer limite à gauche, limite à droite et valeur',
statement: r`La courbe d'une fonction $f$ est tracée ci-dessous. Un point plein appartient à la courbe, un rond vide n'y appartient pas.

${fig}

On note $g$ la limite de $f$ à gauche en $${x0}$ et $d$ sa limite à droite. **Donner le couple $(g, d)$.**

*Écrire $(g ; d)$.*`,
answer: `(${g} ; ${d})`, placeholder: '(g ; d)',
hint1: r`Suis la courbe en t'approchant de $x = ${x0}$, d'abord par la gauche, puis par la droite.`, hint2: r`La valeur $f(${x0})$, donnée par le point plein, n'intervient pas dans ces deux limites.`,
solution: r`Quand $x$ tend vers $${x0}$ par la gauche, le point de la courbe se rapproche du point $(${x0}, ${g})$ : $g = ${g}$.

Par la droite, il se rapproche de $(${x0}, ${d})$ : $d = ${d}$.

Ici $f(${x0}) = ${val}$. Comme $g \neq d$, $f$ n'a pas de limite en $${x0}$ et n'y est pas continue.`
});
};
const domaineCNT = () => {
const a = pick([2, 3, 4, 5, -2, -3, 1]), b = rnd(-5, 5), nom = pick([r`\arcsin`, r`\arccos`]), u = [-1 - b, 1 - b], bo = a > 0 ? u : [u[1], u[0]], e = lin([[a, 'x'], [b, '']]);
if (a === 1 && b === 0) return domaineCNT();
return exo({
title: 'Domaine d\'une composée avec arcsin ou arccos', skill: 'Utiliser l\'ensemble de départ d\'une fonction réciproque', answerType: 'intervalle',
statement: r`Soit $f(x) = ${nom}(${e})$.

**Quel est l'ensemble de définition de $f$ ?**

*Donner un intervalle, avec des entiers ou des fractions.*`,
answer: `[${ft(bo[0], a)} ; ${ft(bo[1], a)}]`, placeholder: 'Ex. : [-1/2 ; 3]',
hint1: r`Sur quel ensemble la fonction $${nom}$ est-elle définie ?`, hint2: r`Il faut $-1 \le ${e} \le 1$.${a < 0 ? ' Attention au sens des inégalités quand tu divises par un nombre négatif.' : ''}`,
solution: r`$${nom}$ est définie sur $[-1 ; 1]$. Il faut donc $-1 \le ${e} \le 1$${b ? r`, soit $${u[0]} \le ${lin([[a, 'x']])} \le ${u[1]}$` : ''}.

${a === 1 ? 'On lit directement l\'intervalle.' : `On divise par $${a}$${a < 0 ? ', ce qui change le sens des inégalités' : ''}.`} L'ensemble de définition est $\left[${fr(bo[0], a)} ; ${fr(bo[1], a)}\right]$.`
});
};
const CNT_BANQUE = [
[r`Si $f$ est dérivable en $x_0$, alors $f$ est continue en $x_0$.`, true, r`Le taux d'accroissement a une limite finie, donc $f(x) - f(x_0) \to 0$.`],
[r`L'image d'un segment par une fonction continue est un segment.`, true, r`D'après le théorème des bornes atteintes et le TVI, $f([a ; b]) = [m ; M]$.`],
[r`Si $f$ est continue sur $\mathbb{R}$ et ne s'annule pas, alors $f$ garde un signe constant.`, true, r`Si $f$ changeait de signe, elle s'annulerait d'après le TVI.`],
[r`Si $f$ est dérivable sur $\mathbb{R}$ et si $f'$ est bornée, alors $f$ est uniformément continue sur $\mathbb{R}$.`, true, r`Si $|f'| \le K$ avec $K > 0$, l'inégalité des accroissements finis donne $|f(x) - f(y)| \le K|x - y|$, et $\delta = \frac{\varepsilon}{K}$ convient.`],
[r`Si $f$ est dérivable sur $\mathbb{R}$ et s'annule en trois points distincts, alors $f'$ s'annule au moins deux fois.`, true, r`On applique le théorème de Rolle entre deux zéros consécutifs.`],
[r`Si $f$ est convexe et dérivable sur $\mathbb{R}$, sa courbe est au-dessus de toutes ses tangentes.`, true, r`C'est l'inégalité $f(x) \ge f(a) + f'(a)(x - a)$.`],
[r`Si $f$ est continue en $x_0$, alors $f$ est dérivable en $x_0$.`, false, r`$x \mapsto |x|$ est continue en $0$, mais n'y est pas dérivable.`],
[r`Si $f'(x_0) = 0$, alors $f$ a un extremum local en $x_0$.`, false, r`$f(x) = x^3$ vérifie $f'(0) = 0$, mais est strictement croissante.`],
[r`Si $f$ est continue sur $]0 ; 1]$, alors $f$ est bornée sur $]0 ; 1]$.`, false, r`$f(x) = \frac{1}{x}$ est continue sur $]0 ; 1]$ et tend vers $+\infty$ en $0$. Il faudrait un **segment**.`],
[r`Si $f$ est dérivable sur $\mathbb{R}^*$ et si $f' = 0$, alors $f$ est constante sur $\mathbb{R}^*$.`, false, r`$\mathbb{R}^*$ n'est pas un intervalle : $f$ peut valoir $1$ à gauche de $0$ et $2$ à droite.`],
[r`Toute fonction continue sur $\mathbb{R}$ est uniformément continue sur $\mathbb{R}$.`, false, r`$x \mapsto x^2$ ne l'est pas : $\left(n + \frac{1}{n}\right)^2 - n^2 \ge 2$, alors que $\frac{1}{n} \to 0$.`],
[r`Pour tout réel $x$, $\arcsin(\sin x) = x$.`, false, r`C'est vrai seulement sur $\left[-\frac{\pi}{2} ; \frac{\pi}{2}\right]$ : $\arcsin(\sin \pi) = 0$.`],
[r`Si $f$ est dérivable et strictement croissante sur $\mathbb{R}$, alors $f'(x) > 0$ pour tout $x$.`, false, r`$f(x) = x^3$ est strictement croissante et $f'(0) = 0$.`]
];
const jugerCNT = () => juger({
titre: 'Continuité et dérivabilité : juger des affirmations', competence: 'Connaître les théorèmes de l\'analyse et leurs hypothèses', sujet: r`$f$ est une fonction à valeurs réelles, $x_0$ est un réel où elle est définie.`,
indice: 'Pour chaque affirmation, demande-toi quel théorème la justifie, et si toutes ses hypothèses sont là.', indice2: r`Fonctions utiles pour trouver des contre-exemples : $|x|$, $x^3$, $x^2$ et $\frac{1}{x}$.`
}, CNT_BANQUE);
const dichotomieCNT = () => {
const a = rnd(0, 3), L = pick([1, 2, 4]), p = rnd(2, 5), Q = L * 10 ** p, n = Math.ceil(Math.log2(Q) - 1e-9);
return exo({
title: 'Nombre d\'étapes d\'une dichotomie', skill: 'Prévoir la précision d\'une dichotomie',
statement: r`$f$ est continue sur $[${a} ; ${a + L}]$ et $f(${a})f(${a + L}) < 0$. On cherche un zéro de $f$ par dichotomie : à chaque étape, on coupe l'intervalle en deux et on garde une moitié où $f$ change de signe.

**Après combien d'étapes, au minimum, l'intervalle a-t-il une longueur inférieure ou égale à $10^{-${p}}$ ?**`,
answer: String(n), placeholder: 'Un entier',
hint1: 'Quelle est la longueur de l\'intervalle après une étape ? après deux ? après $n$ ?', hint2: r`Il faut résoudre $\dfrac{${L}}{2^n} \le 10^{-${p}}$. On a $2^{10} = 1024$.`,
solution: r`La longueur de départ est $${L}$ et elle est divisée par $2$ à chaque étape. Après $n$ étapes, elle vaut $\dfrac{${L}}{2^n}$.

$\dfrac{${L}}{2^n} \le 10^{-${p}} \iff 2^n \ge ${nb(Q)}$. Or $2^{${n - 1}} = ${nb(2 ** (n - 1))}$ et $2^{${n}} = ${nb(2 ** n)}$.

Il faut donc $${n}$ étapes.`
});
};
const deltaCNT = () => {
const eps = pick([[1, 10], [1, 100], [3, 100], [1, 20]]);
if (rnd(0, 1)) {
const a = pick([2, 3, 4, 5, -2, -3, -4, 6]), b = rnd(-6, 6), x0 = rnd(-3, 4), l = a * x0 + b;
return exo({
title: 'Trouver δ à partir de ε', skill: 'Appliquer la définition de la limite en un point',
statement: r`Soit $f(x) = ${lin([[a, 'x'], [b, '']])}$. Quand $x \to ${x0}$, $f(x) \to ${l}$.

On prend $\varepsilon = ${nb(eps[0] / eps[1])}$. **Quel est le plus grand réel $\delta > 0$ tel que $|x ${pm(-x0)}| \le \delta$ entraîne $|f(x) ${pm(-l)}| \le \varepsilon$ ?**

*Donner une fraction irréductible ou un nombre décimal exact.*`.replace(/\|x [-+] 0\|/, '|x|').replace(/\|f\(x\) [-+] 0\|/, '|f(x)|'),
answer: ft(eps[0], eps[1] * Math.abs(a)), placeholder: 'Ex. : 1/30',
hint1: r`Exprime $|f(x) ${pm(-l)}|$ en fonction de $|x ${pm(-x0)}|$.`.replace(/\|x [-+] 0\|/, '|x|').replace(/\|f\(x\) [-+] 0\|/, '|f(x)|'), hint2: r`Une fonction affine multiplie les écarts par la valeur absolue de son coefficient directeur, ici $${Math.abs(a)}$.`,
solution: r`$|f(x) ${pm(-l)}| = |${lin([[a, 'x'], [-a * x0, '']])}| = ${Math.abs(a)}\,|x ${pm(-x0)}|$.

La condition $${Math.abs(a)}\,|x ${pm(-x0)}| \le ${nb(eps[0] / eps[1])}$ équivaut à $|x ${pm(-x0)}| \le ${fr(eps[0], eps[1] * Math.abs(a))}$. Le plus grand $\delta$ est donc $${fr(eps[0], eps[1] * Math.abs(a))}$.`.replace(/\|x [-+] 0\|/g, '|x|').replace(/\|f\(x\) [-+] 0\|/g, '|f(x)|')
});
}
const x0 = rnd(1, 6), K = 2 * x0 + 1;
return exo({
title: 'Trouver δ pour la fonction carré', skill: 'Majorer |f(x) − ℓ| par un multiple de |x − x₀|',
statement: r`On veut démontrer avec la définition que $x^2 \to ${x0 * x0}$ quand $x \to ${x0}$. On impose d'abord $|x - ${x0}| \le 1$, ce qui permet de majorer $|x + ${x0}|$ par un entier $K$ (le plus petit possible).

On prend $\varepsilon = ${nb(eps[0] / eps[1])}$. **Quelle valeur de $\delta \le 1$ obtient-on en résolvant $K\delta = \varepsilon$ ?**

*Donner une fraction irréductible.*`,
answer: ft(eps[0], eps[1] * K), placeholder: 'Ex. : 1/30',
hint1: r`Si $|x - ${x0}| \le 1$, entre quels nombres se trouve $x$ ? Et $x + ${x0}$ ?`, hint2: r`$|x^2 - ${x0 * x0}| = |x - ${x0}| \times |x + ${x0}| \le K|x - ${x0}|$.`,
solution: r`Si $|x - ${x0}| \le 1$, alors $${x0 - 1} \le x \le ${x0 + 1}$, donc $${2 * x0 - 1} \le x + ${x0} \le ${K}$ : $K = ${K}$.

Alors $|x^2 - ${x0 * x0}| = |x - ${x0}| \times |x + ${x0}| \le ${K}|x - ${x0}|$.

On veut que ce soit au plus $${nb(eps[0] / eps[1])}$. On prend $\delta = ${fr(eps[0], eps[1] * K)}$, qui est bien inférieur à $1$.`
});
};
const encadreCNT = () => {
const n = rnd(-4, 4), a = rnd(1, 9), k = rnd(1, 3), f = (x) => x ** 3 + a * x, lo = f(n), b = lo + rnd(1, f(n + 1) - lo - 1);
return exo({
title: 'Encadrer l\'unique solution d\'une équation', skill: 'Appliquer le TVI et la stricte monotonie',
statement: r`L'équation $${lin([[k, 'x^3'], [k * a, 'x'], [-k * b, '']])} = 0$ a une unique solution réelle $c$.

**Quel est l'entier $n$ tel que $n < c < n + 1$ ?**`,
answer: String(n), placeholder: 'Un entier relatif',
hint1: 'Étudie le sens de variation du membre de gauche, puis calcule sa valeur en quelques entiers.', hint2: r`Cherche deux entiers consécutifs où $f(x) = ${lin([[k, 'x^3'], [k * a, 'x'], [-k * b, '']])}$ a des signes contraires.`,
solution: r`On pose $f(x) = ${lin([[k, 'x^3'], [k * a, 'x'], [-k * b, '']])}$. $f'(x) = ${lin([[3 * k, 'x^2'], [k * a, '']])} > 0$, donc $f$ est continue et strictement croissante sur $\mathbb{R}$.

$f(${n}) = ${k * (lo - b)} < 0$ et $f(${n + 1}) = ${k * (f(n + 1) - b)} > 0$. D'après le théorème des valeurs intermédiaires, $f$ s'annule dans $]${n} ; ${n + 1}[$, et une seule fois car elle est strictement monotone.

Donc $n = ${n}$.`
});
};
const raccordCNT = () => {
const c = rnd(-2, 3, [0]), p = rnd(-4, 5), q = rnd(-5, 6), a = 2 * c + p, v = c * c + p * c + q, b = v - a * c;
return exo({
title: 'Raccord dérivable de deux expressions', skill: 'Traduire la dérivabilité en un point de raccord',
statement: r`Soient $a$ et $b$ deux réels et $f$ la fonction définie sur $\mathbb{R}$ par

$$f(x) = \begin{cases} ${lin([[1, 'x^2'], [p, 'x'], [q, '']])} & \text{si } x \le ${c} \\ ax + b & \text{si } x > ${c} \end{cases}$$

**Pour quel couple $(a, b)$ la fonction $f$ est-elle dérivable en $${c}$ ?**

*Écrire $(a ; b)$.*`,
answer: `(${a} ; ${b})`, placeholder: '(a ; b)',
hint1: r`Une fonction dérivable est continue : écris d'abord la continuité en $${c}$.`, hint2: r`Il faut ensuite que les dérivées à gauche et à droite en $${c}$ soient égales. À droite, la dérivée est $a$.`,
solution: r`**Dérivées.** À gauche de $${c}$, $f'(x) = ${lin([[2, 'x'], [p, '']])}$ : la dérivée à gauche en $${c}$ vaut $${a}$. À droite, elle vaut $a$ (si $f$ est continue en $${c}$). Donc $a = ${a}$.

**Continuité.** $f(${c}) = ${v}$ et la limite à droite est $${lin([[c, 'a'], [1, 'b']])}$. Donc $b = ${v} - ${par(a * c)} = ${b}$.

La courbe est prolongée par sa tangente en $${c}$ : $y = ${lin([[a, 'x'], [b, '']])}$.`
});
};
const leibnizCNT = () => {
const a = pick([1, 1, 2, -1, -2]), p = rnd(-5, 6), q = rnd(-4, 5), n = rnd(4, 6) - (Math.abs(a) === 2 ? 1 : 0), res = q * a ** n + n * p * a ** (n - 1) + n * (n - 1) * a ** (n - 2);
const P = lin([[1, 'x^2'], [p, 'x'], [q, '']]), ea = `e^{${lin([[a, 'x']])}}`;
return exo({
title: 'Dérivée n-ième avec la formule de Leibniz', skill: 'Appliquer la formule de Leibniz',
statement: r`Soit $h(x) = (${P})\,${ea}$.

**Calculer $h^{(${n})}(0)$.**

*Donner un entier.*`,
answer: String(res), placeholder: 'Un entier',
hint1: r`Combien de dérivées du polynôme ne sont pas nulles ?`, hint2: r`$h^{(${n})} = P\,g^{(${n})} + ${n}\,P'\,g^{(${n - 1})} + ${n * (n - 1) / 2}\,P''\,g^{(${n - 2})}$, avec $g(x) = ${ea}$.`,
solution: r`On pose $P(x) = ${P}$ et $g(x) = ${ea}$. En $0$ : $P(0) = ${q}$, $P'(0) = ${p}$, $P''(0) = 2$, et les dérivées suivantes sont nulles. De plus, $g^{(k)}(0) = ${a === 1 ? '1' : `${par(a)}^k`}$.

La formule de Leibniz n'a que trois termes non nuls :

$h^{(${n})}(0) = P(0)\,g^{(${n})}(0) + ${n}\,P'(0)\,g^{(${n - 1})}(0) + ${n * (n - 1) / 2}\,P''(0)\,g^{(${n - 2})}(0)$

$= ${par(q)} \times ${par(a ** n)} + ${n} \times ${par(p)} \times ${par(a ** (n - 1))} + ${n * (n - 1) / 2} \times 2 \times ${par(a ** (n - 2))} = ${res}$.`
});
};
const CNT_TH = { tvi: 'Le théorème des valeurs intermédiaires', bij: 'Le théorème de la bijection', rolle: 'Le théorème de Rolle', iaf: 'L\'inégalité des accroissements finis', bornes: 'Le théorème des bornes atteintes', conv: 'La position d\'une courbe convexe par rapport à sa tangente' };
const CNT_MESS = {
tvi: r`Ce théorème donne un point où une fonction continue prend une valeur donnée. Il ne donne ni unicité, ni inégalité, ni zéro d'une dérivée.`,
bij: r`Ce théorème donne une solution unique pour une fonction continue et strictement monotone. Est-ce ce que l'on demande ?`,
rolle: r`Ce théorème donne un zéro de la dérivée, entre deux points où la fonction prend la même valeur. Est-ce ce que l'on cherche ici ?`,
iaf: r`Cette inégalité majore un écart $|f(x) - f(y)|$ à partir d'une borne sur la dérivée. Est-ce un tel écart que l'on étudie ici ?`,
bornes: r`Ce théorème dit qu'une fonction continue sur un segment atteint un minimum et un maximum. Cela donne-t-il ce que l'on demande ici ?`,
conv: r`Cette idée compare une courbe convexe à l'une de ses tangentes. Est-ce une telle comparaison que l'on demande ici ?`
};
const theoremeCNT = () => {
const a = rnd(2, 9), b = rnd(1, a), m = rnd(2, 4);
const [q, bon, faux, why] = pick([
[r`montrer que l'équation $\cos x = ${a}x$ a **au moins** une solution dans $[0 ; 1]$`, 'tvi', ['rolle', 'iaf', 'bornes'], r`$f(x) = \cos x - ${a}x$ est continue, $f(0) = 1 > 0$ et $f(1) = \cos 1 - ${a} < 0$. D'après le TVI, $f$ s'annule entre $0$ et $1$.`],
[r`montrer que l'équation $x^5 + ${a}x = ${b}$ a **exactement une** solution dans $\mathbb{R}$`, 'bij', ['tvi', 'rolle', 'bornes'], r`$f(x) = x^5 + ${a}x$ est continue et strictement croissante, de limites $-\infty$ et $+\infty$. C'est donc une bijection de $\mathbb{R}$ sur $\mathbb{R}$. Le TVI seul ne donnerait pas l'unicité.`],
[r`montrer que $|\sin(${a}x) - \sin(${a}y)| \le ${a}|x - y|$ pour tous réels $x$ et $y$`, 'iaf', ['tvi', 'rolle', 'bornes'], r`La dérivée de $t \mapsto \sin(${a}t)$ est $${a}\cos(${a}t)$, majorée par $${a}$ en valeur absolue. L'inégalité des accroissements finis donne le résultat.`],
[r`montrer que $|\arctan x - \arctan y| \le |x - y|$ pour tous réels $x$ et $y$`, 'iaf', ['tvi', 'conv', 'bornes'], r`$\arctan'(t) = \frac{1}{1 + t^2}$ est comprise entre $0$ et $1$. L'inégalité des accroissements finis donne le résultat.`],
[r`montrer que si $f$ est continue sur $[0 ; ${a}]$ et strictement positive, il existe $m > 0$ tel que $f(x) \ge m$ pour tout $x$`, 'bornes', ['tvi', 'rolle', 'iaf'], r`$f$ est continue sur un segment : elle atteint son minimum $m = f(c)$. Comme $f(c) > 0$, on a $m > 0$. Sur un intervalle qui n'est pas un segment, ce serait faux.`],
[r`montrer que si $f$ est dérivable sur $\mathbb{R}$ et s'annule en $${m + 1}$ points distincts, alors $f'$ s'annule au moins ${m} fois`, 'rolle', ['tvi', 'iaf', 'bornes'], r`Entre deux zéros consécutifs de $f$, on a $f(a) = f(b) = 0$ : le théorème de Rolle donne un zéro de $f'$. Il y a $${m}$ intervalles de ce type.`],
[r`montrer que $e^x \ge ex$ pour tout réel $x$`, 'conv', ['tvi', 'rolle', 'bornes'], r`La fonction $\exp$ est convexe et sa tangente en $1$ a pour équation $y = ex$. La courbe est au-dessus de cette tangente.`],
[r`montrer que $\ln x \le \dfrac{x}{${a}} - 1 + \ln ${a}$ pour tout $x > 0$`, 'conv', ['tvi', 'rolle', 'bornes'], r`La fonction $-\ln$ est convexe, et le membre de droite est l'équation de la tangente à la courbe de $\ln$ en $${a}$. La courbe de $\ln$, concave, est en dessous.`]
]);
return qcm({
title: 'Choisir le théorème d\'analyse adapté', skill: 'Choisir un théorème adapté',
statement: r`On veut ${q}.

**Quel résultat permet de conclure le plus directement ?**`,
hint1: 'Regarde ce que l\'on demande : une existence, une unicité, une majoration, un zéro de la dérivée ?', hint2: 'Le TVI donne une existence, la stricte monotonie donne l\'unicité, une borne sur $f\'$ donne une majoration des écarts.', solution: why
}, CNT_TH[bon], faux.map((f) => CNT_TH[f]), faux.map((f) => CNT_MESS[f]));
};
const hypotheseCNT = () => {
const a = rnd(1, 9), b = rnd(1, 5), TOUT = 'Toutes les hypothèses sont vérifiées';
const I = `[${a - b} ; ${a + b}]`, J = `]${a - b} ; ${a + b}[`;
const [th, f, bon, faux, why, mess] = pick([
[r`le théorème des valeurs intermédiaires entre $${a - b}$ et $${a + b}$ (il existerait $c$ tel que $f(c) = 0$)`, r`la fonction $f(x) = \dfrac{1}{x - ${a}}$, qui vérifie $f(${a - b}) < 0 < f(${a + b})$`, r`$f$ est définie et continue sur $${I}$`, [r`$0$ est compris entre $f(${a - b})$ et $f(${a + b})$`, r`$${I}$ est un intervalle`, TOUT], r`$f$ n'est pas définie en $${a}$, qui appartient à $${I}$. Elle change de signe sans jamais s'annuler.`,
[r`L'énoncé donne $f(${a - b}) < 0 < f(${a + b})$ : cette hypothèse est vérifiée.`, r`$${I}$ contient tous les réels compris entre ses bornes : c'est bien un intervalle. Cette hypothèse est vérifiée.`]],
[r`le théorème de Rolle sur $${I}$ (il existerait $c$ tel que $f'(c) = 0$)`, r`la fonction $f(x) = |x - ${a}|$`, r`$f$ est dérivable sur $${J}$`, [r`$f$ est continue sur $${I}$`, r`$f(${a - b}) = f(${a + b})$`, TOUT], r`$f(${a - b}) = f(${a + b}) = ${b}$ et $f$ est continue, mais elle n'est pas dérivable en $${a}$. Ailleurs, sa dérivée vaut $-1$ ou $1$ : elle ne s'annule pas.`,
[r`La valeur absolue est continue sur $\mathbb{R}$, donc $f$ l'est sur $${I}$ : cette hypothèse est vérifiée.`, r`Calcule ces deux valeurs : elles sont égales à $${b}$ toutes les deux. Cette hypothèse est vérifiée.`]],
[r`le théorème de Rolle sur $[0 ; ${a}]$ (il existerait $c \in\ ]0 ; ${a}[$ tel que $f'(c) = 0$)`, r`la fonction définie par $f(x) = x$ si $0 \le x < ${a}$ et $f(${a}) = 0$`, r`$f$ est continue sur $[0 ; ${a}]$`, [r`$f$ est dérivable sur $]0 ; ${a}[$`, r`$f(0) = f(${a})$`, TOUT], r`$f(x) \to ${a}$ quand $x$ tend vers $${a}$ par la gauche, alors que $f(${a}) = 0$ : $f$ n'est pas continue en $${a}$. Et $f'(x) = 1$ sur $]0 ; ${a}[$.`,
[r`Sur $]0 ; ${a}[$, $f(x) = x$ : la fonction y est bien dérivable, de dérivée $1$.`, r`$f(0) = 0$ et l'énoncé donne $f(${a}) = 0$ : cette hypothèse est vérifiée.`]],
[r`le théorème de Rolle sur $[0 ; ${a}]$ (il existerait $c \in\ ]0 ; ${a}[$ tel que $f'(c) = 0$)`, r`la fonction $f(x) = x^3 + ${b}x$`, r`$f(0) = f(${a})$`, [r`$f$ est continue sur $[0 ; ${a}]$`, r`$f$ est dérivable sur $]0 ; ${a}[$`, TOUT], r`$f$ est un polynôme : elle est continue et dérivable partout. Mais $f(0) = 0$ et $f(${a}) = ${a ** 3 + a * b}$. Et $f'(x) = 3x^2 + ${b}$ ne s'annule pas.`,
[r`$f$ est un polynôme : elle est continue partout. Cette hypothèse est vérifiée.`, r`$f$ est un polynôme : elle est dérivable partout. Cette hypothèse est vérifiée.`]],
[r`le théorème des bornes atteintes sur $]0 ; ${a}]$ (la fonction serait bornée)`, r`la fonction $f(x) = \dfrac{${b}}{x}$`, r`L'ensemble $]0 ; ${a}]$ est un segment`, [r`$f$ est continue sur $]0 ; ${a}]$`, r`$]0 ; ${a}]$ est un intervalle`, TOUT], r`$]0 ; ${a}]$ n'est pas un segment, car $0$ n'y est pas. La fonction est continue, mais tend vers $+\infty$ en $0$ : elle n'est pas bornée.`,
[r`$f$ est un quotient dont le dénominateur ne s'annule pas sur $]0 ; ${a}]$ : elle y est continue.`, r`$]0 ; ${a}]$ contient tous les réels compris entre deux de ses points : c'est un intervalle. Cette hypothèse est vérifiée.`]],
[r`le résultat « si $f' = 0$ sur un intervalle, alors $f$ est constante »`, r`la fonction définie sur $\mathbb{R}^*$ par $f(x) = ${a}$ si $x > 0$ et $f(x) = -${a}$ si $x < 0$`, r`$f$ est définie sur un intervalle`, [r`$f$ est dérivable en tout point où elle est définie`, r`$f'(x) = 0$ en tout point où $f$ est définie`, TOUT], r`$\mathbb{R}^*$ n'est pas un intervalle : il contient $-1$ et $1$, mais pas $0$. $f$ est constante sur chacun des deux morceaux seulement.`,
[r`Autour de chaque réel non nul, $f$ est constante : elle y est donc dérivable. Cette hypothèse est vérifiée.`, r`Autour de chaque réel non nul, $f$ est constante : sa dérivée y est nulle. Cette hypothèse est vérifiée.`]]
]);
return qcm({
title: 'Quelle hypothèse n\'est pas vérifiée ?', skill: 'Vérifier les hypothèses d\'un théorème',
statement: r`On voudrait appliquer ${th} à ${f}. La conclusion est pourtant fausse.

**Quelle hypothèse n'est pas vérifiée ?**`,
hint1: 'Écris l\'énoncé complet du théorème, puis teste chaque hypothèse sur la fonction.', hint2: 'Trace rapidement l\'allure de la courbe : où pose-t-elle problème ?', solution: why
}, bon, faux, [...mess, r`Si toutes les hypothèses étaient vérifiées, la conclusion du théorème serait vraie. Or l'énoncé dit qu'elle est fausse.`]);
};
const erreurCNT = () => {
const a = rnd(2, 6), b = rnd(1, 9, [a]);
return fautive(Object.assign({ titre: 'Trouver l\'erreur : théorèmes d\'analyse', competence: 'Repérer un théorème mal appliqué', amorce: true }, pick([
() => ({
intro: r`On étudie les variations de $f(x) = \dfrac{1}{x}$ sur $E = [-${a} ; ${b}]$ privé de $0$.`, lignes: [r`$f(-${a}) = -${fr(1, a)}$ et $f(${b}) = ${fr(1, b)}$.`, r`$f$ est dérivable sur $E$ et $f'(x) = -\dfrac{1}{x^2}$.`, r`Donc $f'(x) < 0$ pour tout $x \in E$.`, r`La dérivée est strictement négative, donc $f$ est strictement décroissante sur $E$.`, r`Comme $-${a} < ${b}$, on en déduit $f(-${a}) > f(${b})$.`], fausse: 4,
indice: r`Compare les deux valeurs calculées au début avec la conclusion.`, indice2: r`Le lien entre le signe de $f'$ et le sens de variation vient du théorème des accroissements finis. Sur quel type d'ensemble s'applique-t-il ?`, pourquoi: r`$E$ n'est pas un intervalle : il est coupé en $0$. Le signe de la dérivée ne donne les variations que sur un **intervalle**.`, correction: r`$f$ est strictement décroissante sur $[-${a} ; 0[$ et sur $]0 ; ${b}]$, mais pas sur leur réunion : $f(-${a}) < 0 < f(${b})$.`
}),
() => ({
intro: r`Soit $f(x) = x^3 + ${b}x$ sur $\mathbb{R}$. On a $f(1) = ${1 + b}$, et on cherche $(f^{-1})'(${1 + b})$.`, lignes: [r`$f'(x) = 3x^2 + ${b} > 0$ et $f$ est continue, de limites $\pm\infty$ en $\pm\infty$ : c'est une bijection de $\mathbb{R}$ sur $\mathbb{R}$.`, r`$f'$ ne s'annule pas, donc $f^{-1}$ est dérivable et $(f^{-1})'(${1 + b}) = \dfrac{1}{f'(${1 + b})}$.`, r`Donc $(f^{-1})'(${1 + b}) = \dfrac{1}{${3 * (1 + b) ** 2 + b}}$.`], fausse: 2,
indice: r`Dérive l'égalité $f^{-1}(f(x)) = x$.`, indice2: r`En quel point faut-il calculer $f'$ : en $${1 + b}$, ou en son antécédent ?`, pourquoi: r`La formule est $(f^{-1})'(y) = \dfrac{1}{f'\left(f^{-1}(y)\right)}$ : on calcule $f'$ en l'**antécédent** de $${1 + b}$, qui est $1$.`, correction: r`$f^{-1}(${1 + b}) = 1$ et $f'(1) = ${3 + b}$. Donc $(f^{-1})'(${1 + b}) = \dfrac{1}{${3 + b}}$.`
}),
() => ({
intro: r`On veut calculer $\arcsin\left(\sin\dfrac{${b + 10}\pi}{${b + 10 + a}}\right)$. On note $x = \dfrac{${b + 10}\pi}{${b + 10 + a}}$.`, lignes: [r`$\dfrac{\pi}{2} < x < \pi$.`, r`$\sin x \in [-1 ; 1]$, donc $\arcsin(\sin x)$ existe.`, r`$\arcsin$ est la réciproque de $\sin$, donc $\arcsin(\sin x) = x$.`, r`Le résultat est donc $\dfrac{${b + 10}\pi}{${b + 10 + a}}$.`], fausse: 3,
indice: r`Dans quel intervalle se trouvent toujours les valeurs de $\arcsin$ ?`, indice2: r`$\arcsin$ est la réciproque de $\sin$ **restreinte** à $\left[-\frac{\pi}{2} ; \frac{\pi}{2}\right]$.`, pourquoi: r`$\arcsin(\sin x) = x$ seulement si $x \in \left[-\frac{\pi}{2} ; \frac{\pi}{2}\right]$, ce qui n'est pas le cas ici.`, correction: r`$\sin x = \sin(\pi - x)$ et $\pi - x = \dfrac{${a}\pi}{${b + 10 + a}}$ est dans le bon intervalle. Le résultat est $\dfrac{${a}\pi}{${b + 10 + a}}$.`
}),
() => ({
intro: r`On étudie les zéros de $f(x) = x^3 - ${a * a}x$ sur $[-${a + 1} ; ${a + 1}]$.`, lignes: [r`$f$ est continue sur $[-${a + 1} ; ${a + 1}]$.`, r`$f(-${a + 1}) = -${(a + 1) ** 3 - a * a * (a + 1)} < 0$ et $f(${a + 1}) = ${(a + 1) ** 3 - a * a * (a + 1)} > 0$.`, r`D'après le théorème des valeurs intermédiaires, $f$ s'annule donc exactement une fois.`, r`La courbe de $f$ coupe donc l'axe des abscisses en un seul point.`], fausse: 3,
indice: r`Factorise $f(x)$.`, indice2: 'Que dit exactement la conclusion du TVI ?', pourquoi: r`Le TVI donne **au moins** un zéro, pas l'unicité. Il faudrait que $f$ soit strictement monotone.`, correction: r`$f(x) = x(x - ${a})(x + ${a})$ s'annule trois fois : en $-${a}$, $0$ et $${a}$.`
}),
() => ({
intro: r`On cherche les extremums de $f(x) = (x - ${a})^3 + ${b}$ sur $\mathbb{R}$.`, lignes: [r`$f$ est dérivable et $f'(x) = 3(x - ${a})^2$.`, r`$f'(x) = 0$ si et seulement si $x = ${a}$.`, r`Donc $f$ a un extremum local en $${a}$.`, r`La valeur de cet extremum est $f(${a}) = ${b}$.`], fausse: 3,
indice: r`Quel est le signe de $f'$ de chaque côté de $${a}$ ?`, indice2: r`« $f'(c) = 0$ » est une condition nécessaire pour un extremum. Est-elle suffisante ?`, pourquoi: r`$f'$ s'annule en $${a}$ **sans changer de signe** : il n'y a pas d'extremum.`, correction: r`$f' \ge 0$ et ne s'annule qu'en un point : $f$ est strictement croissante sur $\mathbb{R}$ et n'a aucun extremum.`
}),
() => ({
intro: r`On cherche la limite de $\dfrac{x^2 + ${a}}{x + ${b}}$ quand $x \to 0$.`, lignes: [r`Le quotient des dérivées est $\dfrac{2x}{1}$.`, r`$\dfrac{2x}{1} \to 0$ quand $x \to 0$.`, r`D'après la règle de L'Hôpital, la limite cherchée est $0$.`, r`Près de $0$, ce quotient est donc aussi petit qu'on veut.`], fausse: 3,
indice: r`Calcule directement la valeur du quotient en $0$.`, indice2: r`La règle de L'Hôpital demande une forme $\dfrac{0}{0}$.`, pourquoi: r`En $0$, le numérateur vaut $${a}$ et le dénominateur $${b}$ : ce n'est pas une forme $\dfrac{0}{0}$, la règle ne s'applique pas.`, correction: r`Le quotient est continu en $0$ : sa limite est $${fr(a, b)}$.`
}),
() => ({
intro: r`On pose $h(x) = \arctan x + \arctan\dfrac{1}{x}$ pour $x \neq 0$.`, lignes: [r`$h'(x) = \dfrac{1}{1 + x^2} - \dfrac{1}{x^2} \times \dfrac{1}{1 + \frac{1}{x^2}} = 0$.`, r`$h(1) = \dfrac{\pi}{4} + \dfrac{\pi}{4} = \dfrac{\pi}{2}$.`, r`$h$ est donc constante sur $\mathbb{R}^*$.`, r`En particulier, $h(-${a}) = \dfrac{\pi}{2}$.`], fausse: 3,
indice: r`Quel est le signe de $h(-${a})$ ?`, indice2: r`Une dérivée nulle donne une fonction constante sur un **intervalle**.`, pourquoi: r`$\mathbb{R}^*$ n'est pas un intervalle : $h$ est constante sur $]-\infty ; 0[$ et sur $]0 ; +\infty[$, mais pas avec la même valeur.`, correction: r`$h$ est impaire, donc $h(x) = -\dfrac{\pi}{2}$ pour $x < 0$ : $h(-${a}) = -\dfrac{\pi}{2}$.`
}),
() => ({
intro: r`On étudie $f(x) = ${a}x^2$ sur $\mathbb{R}$.`, lignes: [r`$f$ est continue sur $\mathbb{R}$.`, r`D'après le théorème de Heine, $f$ est uniformément continue sur chaque segment $[-n ; n]$.`, r`Tout réel appartient à l'un de ces segments, donc $f$ est uniformément continue sur $\mathbb{R}$.`, r`Il existe donc un même $\delta > 0$ qui convient pour $\varepsilon = 1$ en tout point de $\mathbb{R}$.`], fausse: 3,
indice: r`Compare $f\left(n + \dfrac{1}{n}\right)$ et $f(n)$.`, indice2: r`Le nombre $\delta$ fourni par le théorème de Heine dépend du segment.`, pourquoi: r`Sur $[-n ; n]$, le $\delta$ associé à $\varepsilon$ devient de plus en plus petit quand $n$ augmente : aucun $\delta$ ne convient partout.`, correction: r`$f\left(n + \dfrac{1}{n}\right) - f(n) = ${2 * a} + \dfrac{${a}}{n^2} \ge ${2 * a}$, alors que $\dfrac{1}{n} \to 0$ : $f$ n'est pas uniformément continue sur $\mathbb{R}$.`
})
])()));
};
const ordreCNT = () => pick([
() => G._orderQuestion({
titre: 'Ordonner une preuve : existence d\'un point fixe', sujet: r`Soit $f : [0 ; 1] \to [0 ; 1]$ une fonction continue. On veut démontrer qu'il existe $c$ tel que $f(c) = c$.`,
etapes: [r`On pose $g(x) = f(x) - x$. Cette fonction est continue sur $[0 ; 1]$.`, r`On calcule ses valeurs aux bornes : $g(0) = f(0)$ et $g(1) = f(1) - 1$.`, r`Comme $f$ est à valeurs dans $[0 ; 1]$, on a donc $g(0) \ge 0$ et $g(1) \le 0$.`, r`D'après ces signes et le théorème des valeurs intermédiaires, il existe $c \in [0 ; 1]$ tel que $g(c) = 0$.`, r`Cela signifie $f(c) = c$.`],
retenir: r`Pour résoudre $f(x) = x$, on étudie $f(x) - x$ : on se ramène à un zéro.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : encadrement de ln(1 + x)', sujet: r`Soit $x > 0$. On veut démontrer que $\dfrac{x}{1 + x} < \ln(1 + x) < x$.`,
etapes: [r`On pose $f(t) = \ln(1 + t)$ sur $[0 ; x]$. Elle est continue et dérivable, avec $f'(t) = \dfrac{1}{1 + t}$.`, r`Le théorème des accroissements finis donne $c \in\ ]0 ; x[$ tel que $f(x) - f(0) = f'(c)\,x$.`, r`Comme $f(0) = 0$, cette égalité s'écrit $\ln(1 + x) = \dfrac{x}{1 + c}$.`, r`Or $0 < c < x$. On encadre le dénominateur de ce dernier quotient : $1 < 1 + c < 1 + x$, donc $\dfrac{1}{1 + x} < \dfrac{1}{1 + c} < 1$.`, r`On multiplie ce dernier encadrement par $x > 0$ et on reconnaît $\ln(1 + x)$ au milieu.`],
retenir: r`Le TAF transforme une différence en $f'(c)\,x$. Un encadrement de $c$ donne ensuite un encadrement du résultat.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : du théorème de Rolle au TAF', sujet: r`$f$ est continue sur $[a ; b]$ et dérivable sur $]a ; b[$. On veut démontrer qu'il existe $c \in\ ]a ; b[$ tel que $f(b) - f(a) = f'(c)(b - a)$.`,
etapes: [r`On note $\tau = \dfrac{f(b) - f(a)}{b - a}$ la pente de la corde.`, r`On pose $g(x) = f(x) - \tau(x - a)$, qui est continue sur $[a ; b]$ et dérivable sur $]a ; b[$.`, r`On calcule $g(a) = f(a)$ et $g(b) = f(b) - \big(f(b) - f(a)\big) = f(a)$.`, r`Puisque $g(a) = g(b)$, le théorème de Rolle donne $c \in\ ]a ; b[$ tel que $g'(c) = 0$.`, r`Or $g'(c) = f'(c) - \tau$. Donc $f'(c) = \tau$, ce qui est le résultat voulu.`],
retenir: r`On soustrait à $f$ une fonction affine pour égaliser les valeurs aux deux bornes, puis on applique Rolle.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : théorème de Rolle', sujet: r`$f$ est continue sur $[a ; b]$, dérivable sur $]a ; b[$, non constante, et $f(a) = f(b)$. On veut démontrer que $f'$ s'annule sur $]a ; b[$.`,
etapes: [r`$f$ est continue sur un segment : elle y atteint son minimum $m$ et son maximum $M$.`, r`Comme $f$ n'est pas constante, $m$ ou $M$ est différent de la valeur commune $f(a) = f(b)$.`, r`Cet extremum n'est donc pas atteint en $a$ ni en $b$ : il est atteint en un point $c$ de $]a ; b[$.`, r`En ce point intérieur, les taux d'accroissement à gauche et à droite sont de signes contraires.`, r`En passant à la limite, on obtient $f'(c) \le 0$ et $f'(c) \ge 0$, donc $f'(c) = 0$.`],
retenir: r`La continuité sur le segment donne l'extremum ; $f(a) = f(b)$ le place à l'intérieur ; la dérivabilité permet de conclure.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : dérivée positive et croissance', sujet: r`$f$ est dérivable sur un intervalle $I$ et $f' \ge 0$. On veut démontrer que $f$ est croissante.`,
etapes: [r`Soient $x$ et $y$ dans $I$ avec $x < y$.`, r`Comme $I$ est un intervalle, il contient tout le segment $[x ; y]$ : $f$ y est continue, et dérivable sur $]x ; y[$.`, r`On peut donc appliquer le théorème des accroissements finis : il existe $c \in\ ]x ; y[$ tel que $f(y) - f(x) = f'(c)(y - x)$.`, r`Dans ce produit, $f'(c) \ge 0$ et $y - x > 0$, donc $f(y) - f(x) \ge 0$.`, r`On a montré que $x < y$ entraîne $f(x) \le f(y)$ : $f$ est croissante.`],
retenir: r`L'hypothèse « intervalle » sert à la deuxième étape. Sans elle, le résultat est faux : $-\frac{1}{x}$ a une dérivée positive sur $\mathbb{R}^*$, mais n'y est pas croissante.`
})
])();
const convexeCNT = () => {
const u = rnd(-4, 2), v = u + 2 * rnd(1, 3), k = rnd(-9, 9), b = -2 * (u + v), c = 6 * u * v;
const f = lin([[1, 'x^4'], [b, 'x^3'], [c, 'x^2'], [k, 'x']]), sens = rnd(0, 1);
return exo({
title: 'Intervalle où une fonction est concave', skill: 'Étudier la convexité avec la dérivée seconde', answerType: 'intervalle',
statement: r`Soit $f(x) = ${sens ? f : lin([[-1, 'x^4'], [-b, 'x^3'], [-c, 'x^2'], [k, 'x']])}$ sur $\mathbb{R}$.

**Quel est le plus grand intervalle fermé et borné sur lequel $f$ est ${sens ? 'concave' : 'convexe'} ?**

*Donner un intervalle.*`,
answer: `[${u} ; ${v}]`, placeholder: 'Ex. : [-3 ; 5]',
hint1: r`Calcule $f''(x)$ et étudie son signe.`, hint2: r`$f$ est ${sens ? r`concave quand $f'' \le 0$` : r`convexe quand $f'' \ge 0$`}. Mets $${sens ? '' : '-'}12$ en facteur dans $f''(x)$.`,
solution: r`$f'(x) = ${lin([[sens ? 4 : -4, 'x^3'], [(sens ? 3 : -3) * b, 'x^2'], [(sens ? 2 : -2) * c, 'x'], [k, '']])}$ et $f''(x) = ${lin([[sens ? 12 : -12, 'x^2'], [(sens ? 6 : -6) * b, 'x'], [(sens ? 2 : -2) * c, '']])} = ${sens ? '' : '-'}12(${lin([[1, 'x^2'], [-(u + v), 'x'], [u * v, '']])})$.

Le trinôme $${lin([[1, 'x^2'], [-(u + v), 'x'], [u * v, '']])}$ a pour racines $${u}$ et $${v}$ : il est négatif entre ses racines.

Donc $f'' ${sens ? r`\le` : r`\ge`} 0$ exactement sur $[${u} ; ${v}]$ : c'est l'intervalle cherché. Aux points d'abscisses $${u}$ et $${v}$, la courbe a un point d'inflexion.`
});
};
const lipschitzCNT = () => {
const a = rnd(1, 4), b = a + rnd(1, 4), eps = pick([[1, 10], [1, 100], [1, 5]]);
const [f, I, K, why] = pick([
[`x^2`, `[-${a} ; ${b}]`, [2 * b, 1], r`$|f'(x)| = 2|x|$, dont le maximum sur $[-${a} ; ${b}]$ est $${2 * b}$, atteint en $${b}$`],
[r`\sqrt{x}`, `[${a * a} ; ${b * b}]`, [1, 2 * a], r`$|f'(x)| = \dfrac{1}{2\sqrt{x}}$ est décroissante : son maximum est atteint en $${a * a}$ et vaut $${fr(1, 2 * a)}$`],
[r`\dfrac{1}{x}`, `[${a} ; ${b}]`, [1, a * a], r`$|f'(x)| = \dfrac{1}{x^2}$ est décroissante : son maximum est atteint en $${a}$ et vaut $${fr(1, a * a)}$`],
[`x^3`, `[-${b} ; ${a}]`, [3 * b * b, 1], r`$|f'(x)| = 3x^2$, dont le maximum sur $[-${b} ; ${a}]$ est $${3 * b * b}$, atteint en $-${b}$`]
]);
return exo({
title: 'Continuité uniforme : un δ valable partout', skill: 'Prouver la continuité uniforme avec les accroissements finis',
statement: r`Soit $f(x) = ${f}$ sur $I = ${I}$. On note $K$ le maximum de $|f'|$ sur $I$ et on prend $\varepsilon = ${nb(eps[0] / eps[1])}$.

L'inégalité des accroissements finis fournit $\delta = \dfrac{\varepsilon}{K}$ tel que, pour **tous** $x, y \in I$, $|x - y| \le \delta$ entraîne $|f(x) - f(y)| \le \varepsilon$. **Combien vaut ce $\delta$ ?**

*Donner un entier ou une fraction irréductible.*`,
answer: ft(eps[0] * K[1], eps[1] * K[0]), placeholder: 'Ex. : 1/40',
hint1: r`Calcule $f'(x)$ et cherche où $|f'|$ est la plus grande sur $I$.`, hint2: r`$|f(x) - f(y)| \le K|x - y|$.`,
solution: r`${why}. Donc $K = ${fr(...K)}$.

D'après l'inégalité des accroissements finis, $|f(x) - f(y)| \le ${fr(...K)}\,|x - y|$ pour tous $x, y \in I$.${K[0] === 1 && K[1] === 1 ? '' : ''}

Il suffit que $|x - y| \le \dfrac{\varepsilon}{K} = ${fr(eps[0] * K[1], eps[1] * K[0])}$. Ce $\delta$ ne dépend pas de $x$ ni de $y$ : $f$ est uniformément continue sur $I$.`
});
};
const arctanCNT = () => {
const [a, b, k] = pick([[[1, 2], [1, 3], 1], [[2, 1], [3, 1], 3], [[1, 4], [3, 5], 1], [[1, 5], [2, 3], 1], [[1, 7], [3, 4], 1], [[5, 1], [3, 2], 3], [[4, 1], [5, 3], 3], [[1, 6], [5, 7], 1], [[7, 1], [4, 3], 3]]), s = pick([1, 1, -1]);
const A = fr(s * a[0], a[1]), B = fr(s * b[0], b[1]), som = [a[0] * b[1] + b[0] * a[1], a[1] * b[1]], pro = [a[0] * b[0], a[1] * b[1]], un = [pro[1] - pro[0], pro[1]];
const rep = `${s < 0 ? '-' : ''}${k === 1 ? '' : '3'}`;
return exo({
title: 'Somme de deux arctangentes', skill: 'Calculer avec arctan sans sortir du bon intervalle',
statement: r`On pose $S = \arctan\left(${A}\right) + \arctan\left(${B}\right)$.

**Quelle est la valeur exacte de $S$ ?**

*Donner un multiple de $\pi$, par exemple 2π/3.*`,
answer: `${rep}π/4`, placeholder: 'Ex. : 2π/3',
hint1: r`Calcule $\tan S$ avec la formule $\tan(u + v) = \dfrac{\tan u + \tan v}{1 - \tan u\tan v}$.`, hint2: r`$\tan S$ ne suffit pas pour trouver $S$ : encadre aussi $S$, en comparant les deux nombres à $1$ en valeur absolue.`,
solution: r`$\tan S = \dfrac{${fr(s * som[0], som[1])}}{1 - ${fr(...pro)}} = \dfrac{${fr(s * som[0], som[1])}}{${fr(...un)}} = ${som[0] * s === un[0] ? 1 : -1}$.

${k === 1 ? r`Les deux nombres sont strictement compris entre $${s > 0 ? 0 : -1}$ et $${s > 0 ? 1 : 0}$, donc chaque arctangente est entre $${s > 0 ? 0 : r`-\frac{\pi}{4}`}$ et $${s > 0 ? r`\frac{\pi}{4}` : 0}$, et $S \in \left]${s > 0 ? 0 : r`-\frac{\pi}{2}`} ; ${s > 0 ? r`\frac{\pi}{2}` : 0}\right[$.` : r`Les deux nombres sont ${s > 0 ? 'supérieurs à $1$' : 'inférieurs à $-1$'}, donc chaque arctangente est entre $${s > 0 ? r`\frac{\pi}{4}` : r`-\frac{\pi}{2}`}$ et $${s > 0 ? r`\frac{\pi}{2}` : r`-\frac{\pi}{4}`}$, et $S \in \left]${s > 0 ? r`\frac{\pi}{2}` : r`-\pi`} ; ${s > 0 ? r`\pi` : r`-\frac{\pi}{2}`}\right[$.`}

Dans cet intervalle, le seul réel dont la tangente vaut $${som[0] * s === un[0] ? 1 : -1}$ est $S = ${s < 0 ? '-' : ''}\dfrac{${k === 1 ? '' : 3}\pi}{4}$.`
});
};
const jensenCNT = () => {
const n = rnd(3, 5), m = rnd(2, 6), S = n * m, noms = ['a', 'b', 'c', 'd', 'e'].slice(0, n), som = (f) => noms.map(f).join(' + ');
const [e, mot, res, g, why] = pick([
[som((x) => `${x}^2`), 'minimale', [S * m, 1], 'x^2', r`$f(x) = x^2$ est convexe`],
[som((x) => r`\dfrac{1}{${x}}`), 'minimale', [n, m], r`\frac{1}{x}`, r`$f(x) = \frac{1}{x}$ est convexe sur $]0 ; +\infty[$`],
[som((x) => `${x}^3`), 'minimale', [n * m ** 3, 1], 'x^3', r`$f(x) = x^3$ est convexe sur $]0 ; +\infty[$`],
[noms.join(''), 'maximale', [m ** n, 1], null, '']
]);
return exo({
title: 'Valeur extrême par convexité', skill: 'Utiliser l\'inégalité de Jensen',
statement: r`Les réels ${noms.slice(0, -1).map((x) => `$${x}$`).join(', ')} et $${noms[n - 1]}$ sont strictement positifs et leur somme vaut $${S}$.

**Quelle est la valeur ${mot} de $${e}$ ?**

*Donner un entier ou une fraction irréductible.*`,
answer: ft(...res), placeholder: 'Ex. : 27 ou 9/4',
hint1: g ? r`Reconnais une somme de la forme $${som((x) => `f(${x})`)}$ avec une fonction $f$ convexe.` : 'Passe au logarithme pour transformer le produit en somme.', hint2: g ? r`Inégalité de Jensen, avec des coefficients tous égaux à $\frac{1}{${n}}$ : $f\left(\frac{${noms.join(' + ')}}{${n}}\right) \le \frac{${som((x) => `f(${x})`)}}{${n}}$.` : r`La fonction $\ln$ est concave : compare $\frac{${som((x) => `\\ln ${x}`)}}{${n}}$ et $\ln\left(\frac{${noms.join(' + ')}}{${n}}\right)$.`,
solution: g ? r`${why}. L'inégalité de Jensen avec $${n}$ coefficients égaux à $\frac{1}{${n}}$ donne $f\left(\dfrac{${S}}{${n}}\right) \le \dfrac{1}{${n}}\left(${e}\right)$.

Donc $${e} \ge ${n}f(${m}) = ${fr(...res)}$. Il y a égalité quand tous les nombres valent $${m}$ : ce minimum est atteint.` : r`La fonction $\ln$ est concave, donc $\dfrac{${som((x) => `\\ln ${x}`)}}{${n}} \le \ln\left(\dfrac{${S}}{${n}}\right) = \ln ${m}$.

Ainsi $\ln(${e}) \le ${n}\ln ${m}$, soit $${e} \le ${m}^${n} = ${res[0]}$. Il y a égalité quand tous les nombres valent $${m}$ : ce maximum est atteint.`
});
};
const troisCNT = () => {
const a = rnd(1, 4), b = rnd(-9, 9), k = 2 * a ** 3;
return exo({
title: 'Paramètre donnant trois solutions', skill: 'Combiner variations et valeurs intermédiaires', answerType: 'intervalle',
statement: r`Soit $k$ un réel. On considère l'équation $${lin([[1, 'x^3'], [-3 * a * a, 'x'], [b, '']])} = k$, d'inconnue $x \in \mathbb{R}$.

**Pour quelles valeurs de $k$ a-t-elle exactement trois solutions distinctes ?**

*Donner un intervalle.*`,
answer: `]${b - k} ; ${b + k}[`, placeholder: 'Ex. : ]-3 ; 5[',
hint1: r`Dresse le tableau de variations du membre de gauche.`, hint2: r`La dérivée s'annule en $-${a}$ et en $${a}$. Calcule le maximum local et le minimum local.`,
solution: r`On pose $f(x) = ${lin([[1, 'x^3'], [-3 * a * a, 'x'], [b, '']])}$. $f'(x) = 3(x - ${a})(x + ${a})$ : $f$ croît sur $]-\infty ; -${a}]$, décroît sur $[-${a} ; ${a}]$, puis croît sur $[${a} ; +\infty[$.

$f(-${a}) = ${b + k}$ est un maximum local et $f(${a}) = ${b - k}$ un minimum local. De plus, $f$ tend vers $-\infty$ en $-\infty$ et vers $+\infty$ en $+\infty$.

Sur chacun des trois intervalles, $f$ est continue et strictement monotone : elle y prend chaque valeur une fois au plus. La valeur $k$ est prise trois fois, en des points distincts, si et seulement si $${b - k} < k < ${b + k}$.

Pour $k = ${b - k}$ ou $k = ${b + k}$, il n'y a que deux solutions.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L1-CNT'(tier) {
return tire(tier, {
1: [continueCNT, cotesCNT, domaineCNT, jugerCNT, dichotomieCNT],
2: [deltaCNT, encadreCNT, raccordCNT, dichotomieCNT, ordreCNT, jugerCNT],
3: [leibnizCNT, theoremeCNT, hypotheseCNT, erreurCNT, ordreCNT, convexeCNT, jugerCNT],
4: [lipschitzCNT, arctanCNT, jensenCNT, troisCNT, ordreCNT]
});
}
});
const D = r`\displaystyle\int`;
const borne = (b) => (b === 1 ? r`{\,1}` : `{${b}}`);
})();
(window.MathsChapitres = window.MathsChapitres || {})["L1-CNT"] = "93d97c";
