// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js, js/complementsVeto.js, js/complementsVetoB.js : ne pas modifier.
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
generateL1_TAY(tier) {
const more = this._PSA_more('L1TAY', tier);
if (more) return more;
const R = this._L1Q();
const arg = (a) => this.coefStr(a, 'x');
const name = {
exp: (a) => `e^{${arg(a)}}`,
sin: (a) => `\\sin(${arg(a)})`,
cos: (a) => `\\cos(${arg(a)})`,
ln: (a) => `\\ln(1 ${a > 0 ? '+' : '-'} ${this.coefStr(Math.abs(a), 'x')})`,
geo: (a) => `\\dfrac{1}{1 ${a > 0 ? '-' : '+'} ${this.coefStr(Math.abs(a), 'x')}}`
};
const variants = (co, n) => {
const idx = co.map((c, k) => (c[0] !== 0 ? k : -1)).filter((k) => k > 0);
const out = [];
const last = idx[idx.length - 1];
const first = idx[0];
const mod = (f) => { const c2 = co.map((c) => c.slice()); f(c2); return `$${this._L1dl(c2, n)}$`; };
const xk = (k) => (k === 1 ? 'x' : `x^${k}`);
out.push([mod((c) => { c[last] = R.neg(c[last]); }), `Reprendre le terme en $${xk(last)}$ : son signe est-il bien celui que donne le calcul ?`]);
if (first !== last) out.push([mod((c) => { c[first] = R.neg(c[first]); }), `Reprendre le terme en $${xk(first)}$ : ${first === 1 ? 'son coefficient est $f\'(0)$. Quel est le signe de cette dérivée ?' : 'son signe est-il bien celui que donne le calcul ?'}`]);
out.push([mod((c) => { c[last] = R.mul(c[last], R.Q(2)); }), `Reprendre le coefficient de $${xk(last)}$ : ${last === 1 ? 'c\'est $f\'(0)$' : `c'est $\\frac{f^{(${last})}(0)}{${last}!}$`}. Une division a-t-elle été oubliée ?`]);
out.push([mod((c) => { c[last] = R.mul(c[last], R.Q(1, 2)); }), `Reprendre le coefficient de $${xk(last)}$ : ${last === 1 ? 'c\'est $f\'(0)$' : `c'est $\\frac{f^{(${last})}(0)}{${last}!}$`}. Une division a-t-elle été faite en trop ?`]);
return out;
};
if (tier === 1 && Math.random() < 0.4) {
const kind = this.randChoice(['exp', 'sin', 'cos', 'ln', 'geo']);
const a = this.randChoice([-3, -2, -1, 2, 3]);
const k = kind === 'sin' ? 3 : kind === 'cos' ? this.randChoice([2, 4]) : this.randChoice([2, 3, 4]);
const fk = (j) => (j <= 1 ? 1 : j * fk(j - 1));
const co = this._L1TAYbase(kind, a, k);
const c = co[k];
const D = (c[0] * fk(k)) / c[1];
const ans = `$f^{(${k})}(0) = ${D}$`;
const wrong = [R.s(c), String(-D), String(D * k), R.s(R.Q(D, k)), R.s(R.mul(c, R.Q(fk(k - 1))))];
return this._L1x(this.makeMcq(
'L1-TAY', 1, 'Dérivée en 0 lue sur un développement limité',
'Relier les coefficients d\'un DL aux dérivées successives (Taylor-Young)',
`Soit $f(x) = ${name[kind](a)}$. À l'aide du développement limité de $f$ en $0$, calculer $f^{(${k})}(0)$.`,
ans, [...new Set(wrong)].filter((w) => w !== String(D)).map((w) => `$f^{(${k})}(0) = ${w}$`),
`D'après la formule de Taylor-Young, le coefficient de $x^${k}$ dans le DL de $f$ en $0$ vaut $\\frac{f^{(${k})}(0)}{${k}!}$.`,
`Le DL usuel donne $${name[kind](a)} = ${this._L1dl(co, k)}$ : repère le coefficient de $x^${k}$.`,
`$${name[kind](a)} = ${this._L1dl(co, k)}$. Par unicité du DL et d'après Taylor-Young, le coefficient de $x^${k}$ vaut $\\frac{f^{(${k})}(0)}{${k}!}$, donc $f^{(${k})}(0) = ${k}! \\times ${this.paren(R.s(c))} = ${D}$.`
), String(D), 'Saisir un entier.');
}
if (tier === 3 && Math.random() < 0.4) {
const V = this.randInt(0, 2);
let expr; let c; let p; let dl1; let sol;
if (V === 0) {
const a = this.randChoice([1, 2, 3]); const b = this.randChoice([1, 2, 3]);
c = R.Q(a * (3 * b * b - a * a), 6); p = 3;
expr = `\\sin(${arg(a)}) - ${arg(a)}\\cos(${arg(b)})`;
dl1 = `\\sin(${arg(a)}) = ${this.poly([[a, 'x'], [R.s(R.Q(-(a ** 3), 6)), 'x^3']])} + o(x^3)`;
sol = `$${dl1}$ et $${arg(a)}\\cos(${arg(b)}) = ${arg(a)}\\left(${this.poly([[1, ''], [R.s(R.Q(-b * b, 2)), 'x^2']])} + o(x^2)\\right) = ${this.poly([[a, 'x'], [R.s(R.Q(-a * b * b, 2)), 'x^3']])} + o(x^3)$`;
} else if (V === 1) {
const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
c = R.Q(a * a); p = 2;
expr = `e^{${arg(a)}} - 1 - ${name.ln(a)}`;
dl1 = `e^{${arg(a)}} = ${this.poly([[1, ''], [a, 'x'], [R.s(R.Q(a * a, 2)), 'x^2']])} + o(x^2)`;
sol = `$${dl1}$ et $${name.ln(a)} = ${this.poly([[a, 'x'], [R.s(R.Q(-a * a, 2)), 'x^2']])} + o(x^2)$`;
} else {
let a; let b;
do { a = this.randChoice([1, 2, 3]); b = this.randChoice([1, 2, 3, 4]); } while (2 * b === a * a);
c = R.Q(2 * b - a * a, 2); p = 2;
expr = `\\cos(${arg(a)}) - \\dfrac{1}{1 + ${this.coefStr(b, 'x^2')}}`;
dl1 = `\\cos(${arg(a)}) = ${this.poly([[1, ''], [R.s(R.Q(-a * a, 2)), 'x^2']])} + o(x^2)`;
sol = `$${dl1}$ et $\\frac{1}{1 + ${this.coefStr(b, 'x^2')}} = ${this.poly([[1, ''], [-b, 'x^2']])} + o(x^2)$`;
}
const eq = (cc, pp) => `$f(x) \\underset{0}{\\sim} ${this.coefStr(R.s(cc), pp === 1 ? 'x' : `x^${pp}`)}$`;
const right = eq(c, p);
const wrong = [eq(R.neg(c), p), eq(c, p - 1), eq(c, p + 1), eq(R.mul(c, R.Q(2)), p), eq(R.mul(c, R.Q(1, 2)), p)];
return this._L1x(this.makeMcq(
'L1-TAY', 3, 'Équivalent en 0 par développement limité',
'Obtenir un équivalent à partir du premier terme non nul d\'un DL',
`Soit $f(x) = ${expr}$. Déterminer un équivalent de $f$ en $0$ de la forme $c\\,x^p$, avec $c \\neq 0$.`,
right, wrong.map((w, i) => [w, [
'Reprendre le signe du premier terme non nul : dans quel ordre la différence est-elle faite ?',
`Le développement de $f$ n'a pas de terme en $${p - 1 === 1 ? 'x' : `x^${p - 1}`}$ : il se compense ou n'apparaît pas. Chercher le premier coefficient non nul.`,
`Un terme de degré inférieur à $${p + 1}$ subsiste dans le développement, et c'est lui qui l'emporte en $0$.`,
`Reprendre le coefficient de $x^${p}$ dans chacun des deux développements, puis faire la différence. Une division a-t-elle été oubliée ?`,
`Reprendre le coefficient de $x^${p}$ dans chacun des deux développements, puis faire la différence. Une division a-t-elle été faite en trop ?`
][i]]),
'Développe chaque terme en $0$ à un ordre suffisant : les premiers termes se compensent, le premier terme non nul de la différence donne l\'équivalent.',
`Commence par $${dl1}$, puis développe l'autre terme au même ordre.`,
`${sol}. Les termes de plus bas degré se compensent : $f(x) = ${this.coefStr(R.s(c), `x^${p}`)} + o(x^${p})$, donc $f(x) \\underset{0}{\\sim} ${this.coefStr(R.s(c), `x^${p}`)}$.`
), this._L1tup([[c[0], c[1]], p]), 'Saisir le couple (c ; p), par exemple (-1/3;3) pour un équivalent -x³/3.');
}
if (tier === 1) {
const kind = this.randChoice(['exp', 'sin', 'cos', 'ln', 'geo']);
const a = this.randChoice([-3, -2, -1, 1, 2, 3, 4]);
const n = kind === 'cos' ? 4 : 3;
const co = this._L1TAYbase(kind, a, n);
const ref = { exp: 'e^u = 1 + u + \\frac{u^2}{2} + \\frac{u^3}{6} + o(u^3)', sin: '\\sin u = u - \\frac{u^3}{6} + o(u^3)', cos: '\\cos u = 1 - \\frac{u^2}{2} + \\frac{u^4}{24} + o(u^4)', ln: '\\ln(1 + u) = u - \\frac{u^2}{2} + \\frac{u^3}{3} + o(u^3)', geo: '\\frac{1}{1 - u} = 1 + u + u^2 + u^3 + o(u^3)' }[kind];
const ans = `$${this._L1dl(co, n)}$`;
const idx = kind === 'cos' ? [0, 2, 4] : kind === 'sin' ? [1, 3] : [0, 1, 2, 3];
const lett = ['a', 'b', 'c', 'd'];
const form = this.poly(idx.map((k, i) => [1, `${lett[i]}${k === 0 ? '' : k === 1 ? 'x' : `x^${k}`}`]));
return this._L1x(this.makeMcq(
'L1-TAY', 1, 'Développement limité usuel en 0',
a === 1 ? 'Connaître les DL usuels en 0' : 'Composer un DL usuel par substitution',
`Quel est le développement limité à l'ordre ${n} en $0$ de $f(x) = ${name[kind](a)}$ ?`,
ans, variants(co, n),
`Pars du DL usuel : $${ref}$.`,
a === 1 ? `Ici $u = x$ : écris le DL usuel jusqu'à l'ordre ${n}.` : `Substitue $u = ${arg(a)}$ (qui tend vers $0$) et développe chaque puissance.`,
`Avec $u = ${arg(a)}$ dans $${ref}$, on obtient $${name[kind](a)} = ${this._L1dl(co, n)}$.`
), this._L1tup(idx.map((k) => co[k])),
this._L1dlInstr(form, n, idx.length));
}
if (tier === 2) {
const fam = this.randChoice(['prod', 'quot', 'pow']);
if (fam === 'pow') {
const al = this.randChoice([[1, 2], [-1, 2], [1, 3], [-1, 3], [3, 2], [2, 3], [-2, 1], [-3, 1], [5, 2], [-3, 2]]);
const A = R.Q(al[0], al[1]);
const c2 = R.mul(R.mul(A, R.sub(A, R.Q(1))), R.Q(1, 2));
const co = [R.Q(1), A, c2];
const powStr = al[1] === 1 ? `${al[0]}` : `${al[0] < 0 ? '-' : ''}\\frac{${Math.abs(al[0])}}{${al[1]}}`;
const f = `(1 + x)^{${powStr}}`;
return this._L1x(this.makeMcq(
'L1-TAY', 2, 'DL de $(1 + x)^\\alpha$',
'Appliquer la formule du binôme généralisé',
`Quel est le développement limité à l'ordre 2 en $0$ de $f(x) = ${f}$ ?`,
`$${this._L1dl(co, 2)}$`,
[...variants(co, 2), [`$${this._L1dl([R.Q(1), A, R.mul(R.mul(A, R.add(A, R.Q(1))), R.Q(1, 2))], 2)}$`, 'Reprendre le coefficient de $x^2$ : dans la formule, $\\alpha$ est multiplié par $\\alpha - 1$, et non par $\\alpha + 1$.']],
'$(1 + x)^\\alpha = 1 + \\alpha x + \\frac{\\alpha(\\alpha - 1)}{2} x^2 + o(x^2)$.',
`Ici $\\alpha = ${R.s(A)}$ et $\\alpha - 1 = ${R.s(R.sub(A, R.Q(1)))}$.`,
`$\\frac{\\alpha(\\alpha - 1)}{2} = \\frac{${this.paren(R.s(A))} \\times ${this.paren(R.s(R.sub(A, R.Q(1))))}}{2} = ${R.s(c2)}$, d'où $${f} = ${this._L1dl(co, 2)}$.`
), this._L1tup(co), this._L1dlInstr('a + bx + cx^2', 2, 3));
}
const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
const b = this.randChoice([-3, -2, -1, 1, 2, 3]);
const n = 2;
const E = this._L1TAYbase('exp', a, n);
let co; let f; let how;
if (fam === 'prod') {
co = [R.Q(1), R.add(E[1], R.Q(b)), R.add(E[2], R.mul(R.Q(b), E[1]))];
f = `(${this.poly([[1, ''], [b, 'x']])})e^{${arg(a)}}`;
how = `$(${this.poly([[1, ''], [b, 'x']])})\\left(${this._L1dl(E, 2).replace(/ \+ o\(x\^2\)$/, '')}\\right) + o(x^2)$ ; on ne garde que les termes de degré $\\le 2$`;
} else {
const G = this._L1TAYbase('geo', b, n);
co = [0, 1, 2].map((k) => {
let s = R.Q(0);
for (let i = 0; i <= k; i++) s = R.add(s, R.mul(E[i], G[k - i]));
return s;
});
f = `\\dfrac{e^{${arg(a)}}}{${this.poly([[1, ''], [-b, 'x']])}}`;
how = `$e^{${arg(a)}} \\times \\frac{1}{${this.poly([[1, ''], [-b, 'x']])}} = \\left(${this._L1dl(E, 2).replace(/ \+ o\(x\^2\)$/, '')}\\right)\\left(${this._L1dl(G, 2).replace(/ \+ o\(x\^2\)$/, '')}\\right) + o(x^2)$`;
}
return this._L1x(this.makeMcq(
'L1-TAY', 2, 'Produit de développements limités',
'Multiplier des DL en tronquant à l\'ordre voulu',
`Quel est le développement limité à l'ordre 2 en $0$ de $f(x) = ${f}$ ?`,
`$${this._L1dl(co, 2)}$`,
[...variants(co, 2), [`$${this._L1dl([R.Q(1), co[1], E[2]], 2)}$`, 'Le terme en $x^2$ retenu est celui de l\'exponentielle seule. Quels autres produits de termes donnent aussi du $x^2$ ?']],
`Écris le DL à l'ordre 2 de chaque facteur.`,
'Développe le produit et ne conserve que les termes de degré au plus 2.',
`${how}. On obtient $f(x) = ${this._L1dl(co, 2)}$.`
), this._L1tup(co), this._L1dlInstr('a + bx + cx^2', 2, 3));
}
if (tier === 3) {
const fam = this.randChoice(['exp2', 'cos2', 'sin3', 'ln2', 'expdiff', 'sinratio']);
const a = this.randChoice([-3, -2, -1, 2, 3, 4]);
const L = (v) => `$\\ell = ${v}$`;
let expr; let val; let d; let sol;
if (fam === 'exp2') {
expr = `\\dfrac{e^{${arg(a)}} - 1 ${a > 0 ? '-' : '+'} ${this.coefStr(Math.abs(a), 'x')}}{x^2}`;
val = R.Q(a * a, 2); d = [
[R.Q(a * a), 'Dans le développement de $e^u$, par quel nombre le terme $u^2$ est-il divisé ?'],
[R.Q(a, 2), `Ici $u = ${arg(a)}$ : dans $u^2$, le carré porte aussi sur le coefficient de $x$.`],
[R.Q(-a * a, 2), 'Le premier terme non nul du numérateur vient de $\\frac{u^2}{2}$. Quel est son signe ?'],
[R.Q(0), 'Le numérateur tend vers $0$, mais le dénominateur aussi. Pousser le développement jusqu\'au terme en $x^2$.']
];
sol = `$e^{${arg(a)}} = ${this.poly([[1, ''], [a, 'x'], [R.s(R.Q(a * a, 2)), 'x^2']])} + o(x^2)$, donc le numérateur vaut $${this.coefStr(R.s(val), 'x^2')} + o(x^2)$`;
} else if (fam === 'cos2') {
expr = `\\dfrac{1 - \\cos(${arg(a)})}{x^2}`;
val = R.Q(a * a, 2); d = [
[R.Q(a * a), 'Dans le développement de $\\cos u$, par quel nombre le terme $u^2$ est-il divisé ?'],
[R.Q(-a * a, 2), 'Un cosinus ne dépasse jamais $1$ : quel est le signe du numérateur ?'],
[R.Q(1, 2), `C'est la limite obtenue avec $\\cos x$. Ici $u = ${arg(a)}$ : que vaut $u^2$ ?`],
[R.Q(0), 'Le numérateur tend vers $0$, mais le dénominateur aussi. Pousser le développement jusqu\'au terme en $x^2$.']
];
sol = `$\\cos(${arg(a)}) = 1 - \\frac{${this.coefStr(a * a, 'x^2')}}{2} + o(x^2)$, donc $1 - \\cos(${arg(a)}) = ${this.coefStr(R.s(val), 'x^2')} + o(x^2)$`;
} else if (fam === 'sin3') {
expr = `\\dfrac{${arg(a)} - \\sin(${arg(a)})}{x^3}`;
val = R.Q(a ** 3, 6); d = [
[R.Q(-(a ** 3), 6), 'Le numérateur est $u - \\sin u$, et non $\\sin u - u$. Reprendre le signe du terme en $u^3$.'],
[R.Q(a ** 3), 'Dans le développement de $\\sin u$, par quel nombre le terme $u^3$ est-il divisé ?'],
[R.Q(a, 6), `Ici $u = ${arg(a)}$ : dans $u^3$, le cube porte aussi sur le coefficient de $x$.`],
[R.Q(0), 'Le numérateur tend vers $0$, mais le dénominateur aussi. Pousser le développement jusqu\'au terme en $x^3$.']
];
sol = `$\\sin(${arg(a)}) = ${arg(a)} - \\frac{(${arg(a)})^3}{6} + o(x^3)$, donc le numérateur vaut $${this.coefStr(R.s(val), 'x^3')} + o(x^3)$`;
} else if (fam === 'ln2') {
expr = `\\dfrac{\\ln(1 ${a > 0 ? '+' : '-'} ${this.coefStr(Math.abs(a), 'x')}) ${a > 0 ? '-' : '+'} ${this.coefStr(Math.abs(a), 'x')}}{x^2}`;
val = R.Q(-a * a, 2); d = [
[R.Q(a * a, 2), 'Reprendre le développement de $\\ln(1 + u)$ : les signes de ses termes alternent.'],
[R.Q(-a * a), 'Dans le développement de $\\ln(1 + u)$, par quel nombre le terme $u^2$ est-il divisé ?'],
[R.Q(a, 2), `Ici $u = ${arg(a)}$ : dans $u^2$, le carré porte aussi sur le coefficient de $x$. Vérifier aussi le signe du terme en $u^2$.`],
[R.Q(0), 'Le numérateur tend vers $0$, mais le dénominateur aussi. Pousser le développement jusqu\'au terme en $x^2$.']
];
sol = `$\\ln(1 + u) = u - \\frac{u^2}{2} + o(u^2)$ avec $u = ${arg(a)}$, donc le numérateur vaut $${this.coefStr(R.s(val), 'x^2')} + o(x^2)$`;
} else if (fam === 'expdiff') {
let b = this.randChoice([-3, -2, -1, 1, 2, 3, 5]);
if (b === a) b = a + 1;
expr = `\\dfrac{e^{${arg(a)}} - e^{${arg(b)}}}{x}`;
val = R.Q(a - b); d = [
[R.Q(a + b), 'Les deux exponentielles sont retranchées : que deviennent leurs termes en $x$ ?'],
[R.Q(a * b), 'Le numérateur est une différence, pas un produit : que deviennent les termes en $x$ des deux développements ?'],
[R.Q(b - a), 'L\'ordre de la différence a été inversé : quelle exponentielle vient en premier ?'],
[R.Q(1), 'Chaque exponentielle tend vers $1$, donc le numérateur tend vers $0$. Comparer plutôt les termes en $x$.']
];
sol = `$e^{${arg(a)}} = ${this.poly([[1, ''], [a, 'x']])} + o(x)$ et $e^{${arg(b)}} = ${this.poly([[1, ''], [b, 'x']])} + o(x)$, donc le numérateur vaut $${this.coefStr(a - b, 'x')} + o(x)$`;
} else {
const b = this.randChoice([2, 3, 5, 7].filter((v) => v !== Math.abs(a)));
expr = `\\dfrac{\\sin(${arg(a)})}{\\tan(${b}x)}`;
val = R.Q(a, b); d = [
[R.Q(b, a), 'Le quotient des coefficients est inversé : lequel vient du numérateur ?'],
[R.Q(a * b), 'Les coefficients ont été multipliés. Que fait-on des équivalents du numérateur et du dénominateur ?'],
[R.Q(1), `Cela suppose que $\\sin(${arg(a)})$ et $\\tan(${b}x)$ sont équivalents en $0$. Quel est l'équivalent de chacun ?`],
[R.Q(0), 'Le numérateur tend vers $0$, mais le dénominateur aussi. Comparer leurs équivalents en $0$.']
];
sol = `$\\sin(${arg(a)}) \\sim ${arg(a)}$ et $\\tan(${b}x) \\sim ${b}x$ en $0$, donc le quotient est équivalent à $\\frac{${arg(a)}}{${b}x}$`;
}
return this.makeMcq(
'L1-TAY', 3, 'Calcul de limite par développement limité',
'Utiliser un DL (ou un équivalent) pour lever une indétermination',
`Déterminer $\\ell = \\lim\\limits_{x \\to 0} ${expr}$.`,
L(R.s(val)), d.map(([v, m]) => [L(R.s(v)), m]),
'Développe le numérateur jusqu\'au premier terme non nul.',
'Le premier terme non nul du DL donne un équivalent du numérateur.',
`${sol}. Ainsi $\\ell = ${R.s(val)}$.`
);
}
if (Math.random() < 0.3) return this._L1TAY_asym();
const fam = this.randChoice(['lncomp', 'invcomp', 'expcomp', 'sqrt']);
const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
const b = this.randChoice([-3, -2, -1, 1, 2, 3, 4]);
const inner = this.poly([[a, 'x'], [b, 'x^2']]);
let f; let co; let how;
if (fam === 'lncomp') {
f = `\\ln(1 + ${inner})`.replace('+ -', '- ');
co = [R.Q(0), R.Q(a), R.Q(2 * b - a * a, 2)];
how = `Avec $u = ${inner}$ : $\\ln(1 + u) = u - \\frac{u^2}{2} + o(u^2)$ et $u^2 = ${this.coefStr(a * a, 'x^2')} + o(x^2)$`;
} else if (fam === 'invcomp') {
f = `\\dfrac{1}{1 + ${inner}}`.replace('+ -', '- ');
co = [R.Q(1), R.Q(-a), R.Q(a * a - b)];
how = `Avec $u = ${inner}$ : $\\frac{1}{1 + u} = 1 - u + u^2 + o(u^2)$ et $u^2 = ${this.coefStr(a * a, 'x^2')} + o(x^2)$`;
} else if (fam === 'expcomp') {
f = `e^{${inner}}`;
co = [R.Q(1), R.Q(a), R.Q(2 * b + a * a, 2)];
how = `Avec $u = ${inner}$ : $e^u = 1 + u + \\frac{u^2}{2} + o(u^2)$ et $u^2 = ${this.coefStr(a * a, 'x^2')} + o(x^2)$`;
} else {
const k = this.randChoice([-4, -2, 2, 4, 6, 1, -1, 3]);
f = `\\sqrt{1 ${k > 0 ? '+' : '-'} ${this.coefStr(Math.abs(k), 'x')}}`;
co = [R.Q(1), R.Q(k, 2), R.Q(-k * k, 8)];
how = `$\\sqrt{1 + u} = 1 + \\frac{u}{2} - \\frac{u^2}{8} + o(u^2)$ avec $u = ${arg(k)}$`;
}
const askPos = this.randInt(0, 1) === 1 && co[2][0] !== 0;
if (askPos) {
const c2 = co[2];
const tang = this.poly([[R.s(co[0]), ''], [R.s(co[1]), 'x']].reverse());
const pos = c2[0] > 0 ? 'au-dessus' : 'en dessous';
const ans = `$y = ${tang}$, et la courbe est localement ${pos} de sa tangente`;
return this.makeMcq(
'L1-TAY', 4, 'Tangente et position relative par DL',
'Lire tangente et position locale sur un DL d\'ordre 2',
`Soit $f(x) = ${f}$. Quelle est l'équation de la tangente à la courbe de $f$ en $0$ et la position locale de la courbe par rapport à cette tangente ?`,
ans,
[
[`$y = ${tang}$, et la courbe est localement ${c2[0] > 0 ? 'en dessous' : 'au-dessus'} de sa tangente`, 'La tangente est juste. La position se lit sur le signe du coefficient de $x^2$ : reprendre son calcul.'],
[`$y = ${this.poly([[R.s(R.neg(co[1])), 'x'], [R.s(co[0]), '']])}$, et la courbe est localement ${pos} de sa tangente`, 'La pente de la tangente est $f\'(0)$, le coefficient de $x$ dans le développement. Reprendre son signe.'],
[`$y = ${this.poly([[R.s(co[1]), 'x'], [R.s(co[0]), '']])}$, et la courbe traverse sa tangente (point d'inflexion)`, 'Pour que la courbe traverse sa tangente, le coefficient de $x^2$ devrait être nul. Le calculer.']
],
'Calcule le DL de $f$ à l\'ordre 2 en $0$ : $f(x) = a_0 + a_1 x + a_2 x^2 + o(x^2)$.',
'La tangente est $y = a_0 + a_1 x$ ; le signe de $a_2 \\neq 0$ donne la position.',
`${how}, d'où $f(x) = ${this._L1dl(co, 2)}$. La tangente en $0$ est $y = ${tang}$ et $f(x) - (${tang}) \\sim ${this.coefStr(R.s(c2), 'x^2')}$, de signe ${c2[0] > 0 ? 'positif' : 'négatif'} : la courbe est ${pos} de sa tangente au voisinage de $0$.`
);
}
return this._L1x(this.makeMcq(
'L1-TAY', 4, 'DL d\'une fonction composée',
'Composer des développements limités à l\'ordre 2',
`Quel est le développement limité à l'ordre 2 en $0$ de $f(x) = ${f}$ ?`,
`$${this._L1dl(co, 2)}$`,
variants(co, 2),
'Pose $u$ égal à l\'expression qui tend vers $0$ et compose avec le DL usuel.',
'Ne garde que les termes de degré au plus 2 dans $u$ et $u^2$.',
`${how}, d'où $f(x) = ${this._L1dl(co, 2)}$.`
), this._L1tup(co), this._L1dlInstr('a + bx + cx^2', 2, 3));
},
_L1TAY_asym() {
const R = this._L1Q();
const fam = this.randChoice(['exp', 'sqrt', 'ln']);
const ov = (k, pw = '') => `${k < 0 ? '-' : '+'} \\frac{${Math.abs(k)}}{${pw}}`;
let f; let m; let p; let c; let dev; let ref;
if (fam === 'exp') {
const al = this.randChoice([1, 1, 2, -1]);
const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
let be = this.randInt(-3, 3);
if (al * a + 2 * be === 0) be += 1;
const lin = this.poly([[al, 'x'], [be, '']]);
const ua = `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{x}`;
f = `${be === 0 && al === 1 ? 'x' : `(${lin})`}e^{${ua}}`;
m = R.Q(al); p = R.Q(be + al * a); c = R.Q(al * a * a + 2 * be * a, 2);
ref = `e^{u} = 1 + u + \\frac{u^2}{2} + o(u^2)$ avec $u = ${ua}`;
dev = `f(x) = (${lin})\\left(1 ${ov(a, 'x')} + \\frac{${a * a}}{2x^2} + o\\left(\\frac{1}{x^2}\\right)\\right)`;
} else if (fam === 'sqrt') {
const b = this.randChoice([-6, -4, -3, -2, 2, 3, 4, 6]);
let k = this.randNonZero(-5, 9);
if (4 * k === b * b) k += 1;
f = `\\sqrt{${this.poly([[1, 'x^2'], [b, 'x'], [k, '']])}}`;
m = R.Q(1); p = R.Q(b, 2); c = R.Q(4 * k - b * b, 8);
const u = `${b < 0 ? '-' : ''}\\frac{${Math.abs(b)}}{x} ${ov(k, 'x^2')}`;
ref = `\\sqrt{1 + u} = 1 + \\frac{u}{2} - \\frac{u^2}{8} + o(u^2)$ avec $u = ${u}`;
dev = `f(x) = x\\sqrt{1 + u}$ pour $x > 0$, avec $u = ${u}`;
} else {
const a = this.randChoice([-3, -2, -1, 1, 2, 3, 4]);
const ua = `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{x}`;
f = `x^2 \\ln\\left(1 ${ov(a, 'x')}\\right)`;
m = R.Q(a); p = R.Q(-a * a, 2); c = R.Q(a ** 3, 3);
ref = `\\ln(1 + u) = u - \\frac{u^2}{2} + \\frac{u^3}{3} + o(u^3)$ avec $u = ${ua}`;
dev = `f(x) = x^2\\left(${ua} - \\frac{${a * a}}{2x^2} ${ov(c[0], `${c[1] === 1 ? '' : c[1]}x^3`)} + o\\left(\\frac{1}{x^3}\\right)\\right)`;
}
const aff = (mm, pp) => this.poly([[R.s(mm), 'x'], [R.s(pp), '']]);
const line = (mm, pp) => `$y = ${aff(mm, pp)}$`;
const cx = `\\frac{${Math.abs(c[0])}}{${c[1] === 1 ? '' : c[1]}x}`;
const posTxt = `$f(x) - (${aff(m, p)}) \\sim ${c[0] < 0 ? '-' : ''}${cx}$, de signe ${c[0] > 0 ? 'positif' : 'négatif'} pour $x > 0$ : la courbe est ${c[0] > 0 ? 'au-dessus' : 'en dessous'} de son asymptote au voisinage de $+\\infty$.`;
return this._L1x(this.makeMcq(
'L1-TAY', 4, 'Asymptote oblique par développement asymptotique',
'Étudier la position d\'une courbe par rapport à son asymptote',
`Soit $f(x) = ${f}$. Déterminer l'équation $y = mx + p$ de l'asymptote oblique à la courbe de $f$ en $+\\infty$.`,
line(m, p),
[line(m, R.neg(p)), line(m, R.Q(0)), line(m, R.mul(p, R.Q(2))), line(R.add(m, R.Q(1)), p), line(m, R.add(p, R.Q(1))), line(R.neg(m), p), line(m, R.sub(p, R.Q(1)))],
'Développe $f(x)$ en puissances de $\\frac{1}{x}$ : $f(x) = mx + p + \\frac{c}{x} + o\\left(\\frac{1}{x}\\right)$.',
`Utilise $${ref}$.`,
`$${dev}$, d'où $f(x) = ${aff(m, p)} ${c[0] < 0 ? '-' : '+'} ${cx} + o\\left(\\frac{1}{x}\\right)$. L'asymptote est la droite ${line(m, p)} ; ${posTxt}`
), `y=${this.polyPlain([m, p])}`, 'Écrire l\'équation réduite sous la forme $y = mx + p$.', 'equationDroite');
},
_L1dlInstr(form, n, k, fname = 'f(x)') {
const ex = { 2: '(2;-1/3)', 3: '(1;-2;1/2)', 4: '(1;-2;1/2;0)' }[k];
return `Écrire $${fname} = ${form} + o(x^${n})$ et saisir (${['a', 'b', 'c', 'd'].slice(0, k).join(' ; ')}), par exemple ${ex}.`;
},
_L1dl(coeffs, n, v = 'x') {
const R = this._L1Q();
const terms = coeffs.map((c, k) => [R.s(c), k === 0 ? '' : k === 1 ? v : `${v}^{${k}}`]).map(([c, m]) => [c, m.replace(/\^\{(\d)\}$/, '^$1')]);
return `${this.poly(terms)} + o(${n === 1 ? v : v + '^' + n})`;
},
_L1TAYbase(kind, a, n) {
const R = this._L1Q();
const fact = (k) => (k <= 1 ? 1 : k * fact(k - 1));
const out = [];
for (let k = 0; k <= n; k++) {
let c = R.Q(0);
if (kind === 'exp') c = R.Q(a ** k, fact(k));
else if (kind === 'sin') c = k % 2 === 1 ? R.Q((k % 4 === 1 ? 1 : -1) * a ** k, fact(k)) : R.Q(0);
else if (kind === 'cos') c = k % 2 === 0 ? R.Q((k % 4 === 0 ? 1 : -1) * a ** k, fact(k)) : R.Q(0);
else if (kind === 'ln') c = k === 0 ? R.Q(0) : R.Q((k % 2 === 1 ? 1 : -1) * a ** k, k);
else if (kind === 'geo') c = R.Q(a ** k);
out.push(c);
}
return out;
},
_cp_vec(v) {
return `(${v.join(' ; ')})`;
},
gen_capes_08(t) {
if (this._cp_static()) return null;
const C = 'capes-08';
if (t === 1 && this.randInt(0, 1)) {
const a1 = this.randNonZero(-5, 5);
const b1 = this.randInt(-4, 4);
const ex = `e^{${a1 === 1 ? '' : a1 === -1 ? '-' : a1}x}`;
const fac = b1 === 0 ? 'x' : `(${this.poly([[1, 'x'], [b1, '']])})`;
const d1 = this.poly([[a1, 'x'], [a1 * b1 + 1, '']]);
const d2 = this.poly([[a1 * a1, 'x'], [a1 * a1 * b1 + 2 * a1, '']]);
return this.makeExact(C, 1, 'Point d\'inflexion d\'un produit par une exponentielle',
'Étudier la convexité à l\'aide de la dérivée seconde',
`Soit $f(x) = ${fac}${ex}$ sur $\\mathbb{R}$. La fonction $f$ est concave sur $]-\\infty ; x_0]$ et convexe sur $[x_0 ; +\\infty[$. Que vaut $x_0$ ?`,
this._cp_q(-(a1 * b1 + 2), a1),
'$f$ est convexe là où $f\'\' \\ge 0$ ; dérive deux fois le produit.',
`$f'(x) = (${d1})${ex}$.`,
`$f'(x) = (${d1})${ex}$ et $f''(x) = (${d2})${ex}$. Comme $${ex} > 0$, $f''(x)$ a le signe de $${d2}$, qui s'annule en changeant de signe en $x_0 = ${this.frac(-(a1 * b1 + 2), a1)}$ (négatif avant, positif après) : c'est l'abscisse du point d'inflexion.`);
}
if (t === 1) {
const a = this.randNonZero(-9, 9); const b = this.randInt(-6, 6); const c = this.randInt(-5, 5);
return this.makeExact(C, 1, 'Point d\'inflexion d\'une cubique',
'Étudier la convexité à l\'aide de la dérivée seconde',
`Soit $f(x) = ${this.polyX([1, a, b, c])}$. La fonction $f$ est concave sur $]-\\infty ; x_0]$ et convexe sur $[x_0 ; +\\infty[$. Que vaut $x_0$ ?`,
this._cp_q(-a, 3),
'$f$ est convexe là où $f\'\' \\ge 0$.',
`$f''(x) = ${this.polyX([6, 2 * a])}$.`,
`$f'(x) = ${this.polyX([3, 2 * a, b])}$ et $f''(x) = ${this.polyX([6, 2 * a])}$, qui s'annule en changeant de signe en $x_0 = ${this.frac(-a, 3)}$ (négative avant, positive après) : c'est l'abscisse du point d'inflexion.`);
}
if (t === 2 && this.randInt(0, 1)) {
const al = this.randInt(1, 4);
const b2 = this.randInt(-6, 6);
const c2 = this.randInt(-5, 5);
const x0 = this.randInt(-4, 4);
const m = 2 * al * x0 + b2;
const p = c2 - al * x0 * x0;
const sq = x0 === 0 ? 'x^2' : `(x ${x0 > 0 ? '-' : '+'} ${Math.abs(x0)})^2`;
return this.makeExact(C, 2, 'Tangente minorante d\'une fonction convexe',
'Utiliser la position d\'une courbe convexe par rapport à ses tangentes',
`Soit $f(x) = ${this.polyX([al, b2, c2])}$. Cette fonction est convexe sur $\\mathbb{R}$, donc sa courbe est au-dessus de chacune de ses tangentes. Déterminer les réels $m$ et $p$ tels que $y = mx + p$ soit l'équation de la tangente au point d'abscisse $${x0}$.`,
`(${m};${p})`,
'La tangente au point d\'abscisse $a$ a pour équation $y = f\'(a)(x - a) + f(a)$.',
`Ici $f'(x) = ${this.polyX([2 * al, b2])}$.`,
`$f'(${x0}) = ${m}$ et $f(${x0}) = ${al * x0 * x0 + b2 * x0 + c2}$, d'où la tangente $y = ${m === 0 && p === 0 ? '0' : this.polyX([m, p])}$, soit $m = ${m}$ et $p = ${p}$. On contrôle la position : $f(x) - (mx + p) = ${al === 1 ? '' : al}${sq} \\ge 0$.`,
{ instruction: 'Saisir le couple (m ; p), par exemple (3;-2).' });
}
if (t === 2) {
const a = this.randNonZero(-12, 12); const c = 1; const d = this.randInt(-6, 6);
const ct = c === 1 ? '' : c;
const f = `${ct}x^4 ${a > 0 ? '+' : '-'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}x^3 + bx^2${d === 0 ? '' : ` ${d > 0 ? '+' : '-'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}x`}`;
return this.makeExact(C, 2, 'Convexité d\'un polynôme de degré 4',
'Traduire la convexité par le signe de $f\'\'$',
`Soit $f(x) = ${f}$ avec $b$ réel. Quelle est la plus petite valeur de $b$ pour laquelle $f$ est convexe sur $\\mathbb{R}$ ?`,
this._cp_q(3 * a * a, 8 * c),
'$f$ est convexe sur $\\mathbb{R}$ si et seulement si $f\'\' \\ge 0$ sur $\\mathbb{R}$.',
`$f''(x) = ${this.polyX([12 * c, 6 * a, 0])} + 2b$ : un trinôme positif a un discriminant négatif ou nul.`,
`$f''(x) = ${12 * c}x^2 ${6 * a > 0 ? '+' : '-'} ${Math.abs(6 * a)}x + 2b \\ge 0$ pour tout $x$ si et seulement si $\\Delta = ${36 * a * a} - ${96 * c}b \\le 0$, soit $b \\ge ${this.frac(3 * a * a, 8 * c)}$. La plus petite valeur est $${this.frac(3 * a * a, 8 * c)}$.`);
}
if (t === 3 && this.randInt(0, 1)) {
const n2 = this.randInt(2, 5);
const q2 = this.randInt(1, 6);
const S2 = n2 * q2 * q2;
const names = ['x_1', 'x_2', 'x_3', 'x_4', 'x_5'].slice(0, n2);
return this.makeExact(C, 3, 'Inégalité de Jensen pour la racine carrée',
'Appliquer l\'inégalité de Jensen à une fonction concave',
`Quel est le maximum de $${names.map((v) => `\\sqrt{${v}}`).join(' + ')}$ lorsque $${names.join(', ')}$ sont des réels strictement positifs de somme $${S2}$ ?`,
String(n2 * q2),
'La fonction racine carrée est concave sur $]0 ; +\\infty[$ : applique l\'inégalité de Jensen avec les coefficients égaux $\\frac{1}{n}$.',
'Il y a égalité lorsque tous les $x_i$ sont égaux.',
`Par concavité de la racine carrée, $\\frac{1}{${n2}}\\sum \\sqrt{x_i} \\le \\sqrt{\\frac{1}{${n2}}\\sum x_i} = \\sqrt{${q2 * q2}} = ${q2}$. La somme est donc au plus $${n2} \\times ${q2} = ${n2 * q2}$, valeur atteinte pour $x_i = ${q2 * q2}$ pour tout $i$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (t === 3) {
const n = this.randInt(2, 4); const S = this.randInt(2, 20);
return this.makeExact(C, 3, 'Inégalité arithmético-géométrique',
'Appliquer l\'inégalité de Jensen à $-\\ln$',
`Quel est le maximum du produit $${['x_1', 'x_2', 'x_3', 'x_4'].slice(0, n).join(' ')}$ lorsque $${['x_1', 'x_2', 'x_3', 'x_4'].slice(0, n).join(', ')}$ sont des réels strictement positifs de somme $${S}$ ?`,
this._cp_q(S ** n, n ** n),
'Inégalité arithmético-géométrique : $\\sqrt[n]{x_1\\cdots x_n} \\le \\frac{x_1 + \\dots + x_n}{n}$.',
'Il y a égalité lorsque tous les $x_i$ sont égaux.',
`Par concavité de $\\ln$ (Jensen), $\\frac{1}{${n}}\\sum \\ln x_i \\le \\ln\\left(${this.frac(S, n)}\\right)$, donc le produit est au plus $\\left(${this.frac(S, n)}\\right)^{${n}} = ${this.frac(S ** n, n ** n)}$, valeur atteinte pour $x_i = ${this.frac(S, n)}$.`);
}
if (this.randInt(0, 1)) {
const n4 = this.randInt(2, 3);
const co4 = Array.from({ length: n4 }, () => this.randInt(1, 6));
const S4 = this.randInt(1, 12);
const vars = ['x', 'y', 'z'].slice(0, n4);
const sum4 = co4.reduce((s, v) => s + v, 0);
return this.makeExact(C, 4, 'Minimum d\'une somme de quotients',
'Utiliser l\'inégalité de Cauchy-Schwarz et son cas d\'égalité',
`Déterminer le minimum de $${vars.map((v, i) => `\\frac{${co4[i] * co4[i]}}{${v}}`).join(' + ')}$ lorsque $${vars.join(', ')}$ sont des réels strictement positifs vérifiant $${vars.join(' + ')} = ${S4}$.`,
this._cp_q(sum4 * sum4, S4),
'Applique l\'inégalité de Cauchy-Schwarz aux vecteurs de coordonnées $\\frac{a_i}{\\sqrt{x_i}}$ et $\\sqrt{x_i}$.',
`On obtient une minoration faisant intervenir $\\left(\\sum a_i\\right)^2$ avec ici $\\sum a_i = ${sum4}$ ; le cas d'égalité donne des $x_i$ proportionnels aux $a_i$.`,
`Avec $a = ${this._cp_vec(co4)}$ : $${sum4 * sum4} = \\left(\\sum \\frac{a_i}{\\sqrt{x_i}}\\sqrt{x_i}\\right)^2 \\le \\left(\\sum \\frac{a_i^2}{x_i}\\right)\\left(\\sum x_i\\right) = ${S4}\\sum \\frac{a_i^2}{x_i}$. Donc la somme est au moins $${this.frac(sum4 * sum4, S4)}$, avec égalité pour $x_i = ${this.frac(S4, sum4) === '1' ? '' : `${this.frac(S4, sum4)}\\,`}a_i$, ces réels étant bien strictement positifs et de somme $${S4}$.`);
}
const a = this.randNonZero(-3, 3); const b = this.randNonZero(-3, 3); const c = this.randInt(-3, 3); const d = this.randNonZero(-6, 6);
const N = a * a + b * b + c * c;
return this.makeExact(C, 4, 'Minimum sous contrainte par Cauchy-Schwarz',
'Utiliser l\'inégalité de Cauchy-Schwarz et son cas d\'égalité',
`Déterminer le minimum de $x^2 + y^2 + z^2$ lorsque $(x, y, z) \\in \\mathbb{R}^3$ vérifie $${this.poly([[a, 'x'], [b, 'y'], [c, 'z']])} = ${d}$.`,
this._cp_q(d * d, N),
'Cauchy-Schwarz : $(ax + by + cz)^2 \\le (a^2 + b^2 + c^2)(x^2 + y^2 + z^2)$.',
`Ici $a^2 + b^2 + c^2 = ${N}$ ; le cas d'égalité est atteint pour $(x, y, z)$ colinéaire à $(a, b, c)$.`,
`$${d * d} = (${this.poly([[a, 'x'], [b, 'y'], [c, 'z']])})^2 \\le ${N}(x^2 + y^2 + z^2)$, donc $x^2 + y^2 + z^2 \\ge ${this.frac(d * d, N)}$, avec égalité pour $(x, y, z) = ${this.frac(d, N)}(${a}, ${b}, ${c})$ : c'est le carré de la distance de l'origine au plan.`);
},
_L1CNT_psa(tier) {
return { 1: { p: 0.34, f: [this._PSA_cntHyp] }, 3: { p: 0.34, f: [this._PSA_cntHop] }, 4: { p: 0.34, f: [this._PSA_cntRecip] } }[tier] || null;
},
_L1TAY_psa(tier) {
return { 1: { p: 0.34, f: [this._PSA_tayPoly] }, 2: { p: 0.34, f: [this._PSA_tayQuot] }, 3: { p: 0.34, f: [this._PSA_tayPuiss] } }[tier] || null;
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
},
_PSA_tayPoly() {
const c3 = this.randNonZero(-3, 3), c2 = this.randInt(-4, 4), c1 = this.randInt(-4, 4), c0 = this.randInt(-5, 5);
const asc = [c0, c1, c2, c3], x0 = this.randNonZero(-2, 2), k = this.randChoice([1, 2]);
const C = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]];
let bk = 0;
for (let j = k; j <= 3; j++) bk += asc[j] * C[j][k] * x0 ** (j - k);
const der = k === 1 ? [3 * c3, 2 * c2, c1] : [6 * c3, 2 * c2];
const fk = k === 1 ? 1 : 2, dname = k === 1 ? "P'" : "P''";
return this.makeExact('L1-TAY', 1, 'Formule de Taylor pour un polynôme', 'Appliquer la formule de Taylor aux polynômes',
`Soit $P(x) = ${this.polyX([c3, c2, c1, c0])}$. On écrit $P(x) = \\displaystyle\\sum_{k=0}^{3} b_k (x ${this.formatSign(-x0)})^k$.\n**Calculer $b_${k}$.**`,
String(bk),
`D'après la formule de Taylor pour les polynômes, $b_k = \\dfrac{P^{(k)}(${x0})}{k!}$.`,
`Tu as $${dname}(x) = ${this.polyX(der)}$ ; évalue-la en $${x0}$.`,
`$${dname}(${x0}) = ${bk * fk}$, donc $b_${k} = \\dfrac{${bk * fk}}{${k}!} = ${bk}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_PSA_tayQuot() {
let a, b;
do { a = this.randNonZero(-4, 4); b = this.randNonZero(-4, 4); } while (a === b);
const num = this.poly([[1, ''], [a, 'x']]), den = this.poly([[1, ''], [b, 'x']]);
return this.makeExact('L1-TAY', 2, 'Développement limité d\'un quotient', 'Développer un quotient en 0',
`Soit $f(x) = \\dfrac{${num}}{${den}}$.\n**Déterminer le coefficient de $x^2$ dans le développement limité de $f$ à l'ordre $2$ en $0$.**`,
String(b * b - a * b),
'Utilise $\\dfrac{1}{1 + u} = 1 - u + u^2 + o(u^2)$ quand $u \\to 0$, puis multiplie par le numérateur en ne gardant que les termes de degré au plus $2$.',
`Avec $u = ${this.coefStr(b, 'x')}$ : $\\dfrac{1}{${den}} = ${this.poly([[1, ''], [-b, 'x'], [b * b, 'x^2']])} + o(x^2)$.`,
`$f(x) = (${num})(${this.poly([[1, ''], [-b, 'x'], [b * b, 'x^2']])}) + o(x^2) = ${this.poly([[1, ''], [a - b, 'x'], [b * b - a * b, 'x^2']])} + o(x^2)$. Le coefficient de $x^2$ est $${b * b - a * b}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_PSA_tayPuiss() {
if (Math.random() < 0.5) {
const a = this.randNonZero(-5, 5), b = this.randInt(1, 4);
const inner = `1 ${a < 0 ? '-' : '+'} \\frac{${Math.abs(a)}}{x}`;
return this.makeExact('L1-TAY', 3, 'Forme indéterminée $1^{\\infty}$', 'Lever une indétermination par un équivalent',
`On admet que $L = \\displaystyle \\lim_{x \\to +\\infty} \\left(${inner}\\right)^{${this.coefStr(b, 'x')}}$ existe et s'écrit $L = e^k$.\n**Déterminer $k$.**`,
String(a * b),
'Écris $u^v = e^{v \\ln u}$, puis utilise l\'équivalent $\\ln(1 + h) \\sim h$ quand $h \\to 0$.',
`L'exposant devient $${this.coefStr(b, 'x')} \\ln\\left(${inner}\\right)$, et $\\ln\\left(${inner}\\right) \\sim ${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{x}$.`,
`$${this.coefStr(b, 'x')} \\ln\\left(${inner}\\right) \\sim ${this.coefStr(b, 'x')} \\times ${a < 0 ? '\\left(-' : ''}\\frac{${Math.abs(a)}}{x}${a < 0 ? '\\right)' : ''} = ${a * b}$, donc l'exposant tend vers $${a * b}$ et $L = ${a * b === 1 ? 'e' : `e^{${a * b}}`}$ : $k = ${a * b}$.`,
{ instruction: 'Saisir k (nombre entier).' });
}
const a = this.randNonZero(-6, 6), b = this.randInt(1, 5);
const base = this.poly([[1, ''], [a, 'x']]), bx = this.coefStr(b, 'x');
return this.makeExact('L1-TAY', 3, 'Forme indéterminée $1^{\\infty}$', 'Lever une indétermination par un équivalent',
`On admet que $L = \\displaystyle \\lim_{x \\to 0} \\left(${base}\\right)^{\\frac{1}{${bx}}}$ existe et s'écrit $L = e^k$.\n**Déterminer $k$.**`,
this._L1in([a, b]),
'Écris $u^v = e^{v \\ln u}$, puis utilise l\'équivalent $\\ln(1 + h) \\sim h$ quand $h \\to 0$.',
`L'exposant devient $\\dfrac{\\ln(${base})}{${bx}}$, et $\\ln(${base}) \\sim ${this.coefStr(a, 'x')}$ en $0$.`,
`$\\dfrac{\\ln(${base})}{${bx}} \\sim \\dfrac{${this.coefStr(a, 'x')}}{${bx}} = ${this.frac(a, b)}$, donc $L = ${a === b ? 'e' : `e^{${this.frac(a, b)}}`}$ : $k = ${this.frac(a, b)}$.`,
{ instruction: 'Saisir k, sous forme de fraction irréductible si besoin.' });
}
});
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_XDER(k) { return `Écrire $f${"'".repeat(k)}(x)$ sous forme développée et réduite.`; },
_XDROITE: 'Écrire l\'équation réduite sous la forme $y = mx + p$.',
_xeq(m, p) {
return `y=${this.polyPlain([m, p])}`;
},
_xdev(coeffs) {
return this.polyX(coeffs).replace(/\s+/g, '');
},
_FIG_INK: 'var(--text-main, #334155)',
_FIG_GRID: 'var(--border-color, #cbd5e1)',
_figNum(x) { return String(x).replace('-', '−'); },
_figWrap(w, h, inner, label, maxW = 340) {
return `<div class="geo-figure-wrapper" style="text-align:center; margin:0.6rem auto;"><svg class="geo-svg-figure" role="img" aria-label="${label}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:${maxW}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">${inner}</svg></div>\n`;
},
_figT(x, y, s, o = {}) {
return `<text x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}" font-size="${o.size || 12}"${o.weight ? ` font-weight="${o.weight}"` : ''} fill="${o.fill || this._FIG_INK}">${s}</text>`;
},
_figL(x1, y1, x2, y2, stroke = this._FIG_INK, w = 1) {
return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"/>`;
},
_figTip(x, y, angle) {
return `<polygon points="0,0 -8,-3.5 -8,3.5" transform="translate(${x} ${y}) rotate(${angle})" fill="${this._FIG_INK}"/>`;
},
_figPlane({ xmin, xmax, ymin, ymax, label }, draw) {
const u = 24;
const m = 18;
const X = (x) => m + (x - xmin) * u;
const Y = (y) => m + (ymax - y) * u;
const drawn = draw(X, Y);
const box = (x, y, text, size, anchor, em = 0.62) => { const w = text.length * size * em, l = x - (anchor === 'end' ? w : anchor === 'start' ? 0 : w / 2); return [l, y - size * 0.75, l + w, y]; };
const names = [...drawn.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"([^>]*)>([\s\S]*?)<\/text>/g)].map((t) => box(+t[1], +t[2], t[4].replace(/<[^>]*>/g, ''), parseFloat((/font-size="([\d.]+)/.exec(t[3]) || [0, 13])[1]), (/text-anchor="(\w+)/.exec(t[3]) || [0, 'start'])[1], 0.75));
const free = (b) => !names.some((n) => b[0] < n[2] + 1 && n[0] < b[2] + 1 && b[1] < n[3] + 1 && n[1] < b[3] + 1);
const mark = (text, here, there) => { const [x, y, anchor] = free(box(here[0], here[1], text, 12, here[2])) || !free(box(there[0], there[1], text, 12, there[2])) ? here : there; return this._figT(x, y, text, { size: 12, anchor }); };
let s = '';
for (let x = xmin; x <= xmax; x++) s += this._figL(X(x), Y(ymin), X(x), Y(ymax), this._FIG_GRID);
for (let y = ymin; y <= ymax; y++) s += this._figL(X(xmin), Y(y), X(xmax), Y(y), this._FIG_GRID);
s += this._figL(X(xmin), Y(0), X(xmax) + 10, Y(0), this._FIG_INK, 1.5) + this._figTip(X(xmax) + 12, Y(0), 0);
s += this._figL(X(0), Y(ymin), X(0), Y(ymax) - 10, this._FIG_INK, 1.5) + this._figTip(X(0), Y(ymax) - 12, -90);
for (let x = xmin; x <= xmax; x++) if (x) s += mark(this._figNum(x), [X(x), Y(0) + 14.5, 'middle'], [X(x), Y(0) - 6, 'middle']);
for (let y = ymin; y <= ymax; y++) if (y) s += mark(this._figNum(y), [X(0) - 5, Y(y) + 4, 'end'], [X(0) + 6, Y(y) + 4, 'start']);
s += mark('0', [X(0) - 4, Y(0) + 14.5, 'end'], [X(0) + 5, Y(0) + 14.5, 'start']);
s += drawn;
return this._figWrap((xmax - xmin) * u + 2 * m, (ymax - ymin) * u + 2 * m, s, label, 330);
},
_TA_lim(q, lhs) {
const w = (o) => (/^\$[^$]*\$$/.test(o) ? `$${lhs} = ${o.slice(1, -1).replace(/\\frac/g, '\\dfrac')}$` : o);
const opts = q.options.map(w);
q.options = opts;
q.choices = opts;
q.answer = w(q.answer);
q.correctIndex = opts.indexOf(q.answer);
return q;
},
gen_TA3(tier) {
const xq = this._lyX('TA3', tier, [2, 3, 2, 3][tier - 1]); if (xq) return xq;
const T = 'TA3';
const PI = '$+\\infty$';
const MI = '$-\\infty$';
if (tier === 1) {
const f = this.randInt(1, 4);
const toPlus = Math.random() < 0.5;
const dir = toPlus ? '+\\infty' : '-\\infty';
const sgn = toPlus ? 1 : -1;
let num; let den; let ans; let sol;
const a = this.randNonZero(-6, 6);
const d = this.randInt(1, 5);
const b = this.randInt(-6, 6);
const c = this.randInt(-6, 6);
const e = this.randInt(1, 6);
if (f === 1 || (f === 2 && Math.random() < 0.5)) {
num = this.poly([[a, 'x^2'], [b, 'x'], [c, '']]);
den = this.poly([[d, 'x^2'], [e, '']]);
ans = `$${this.frac(a, d)}$`;
sol = `En factorisant numérateur et dénominateur par $x^2$, $f(x)$ a même limite que le rapport des coefficients dominants : la limite vaut $${this.frac(a, d)}$.`;
} else if (f === 2) {
num = this.poly([[a, 'x'], [b, '']]);
den = this.poly([[d, 'x^2'], [e, '']]);
ans = '$0$';
sol = `Le degré du numérateur est inférieur à celui du dénominateur : $f(x)$ se comporte comme $\\frac{${this.coefStr(a, 'x')}}{${this.coefStr(d, 'x^2')}}$, qui tend vers $0$.`;
} else if (f === 3) {
num = this.poly([[a, 'x^2'], [b, '']]);
den = this.poly([[d, 'x'], [e, '']]);
const s = Math.sign(a) * sgn;
ans = s > 0 ? PI : MI;
sol = `Pour $x$ assez grand en valeur absolue, $f(x)$ se comporte comme $\\frac{${this.coefStr(a, 'x^2')}}{${this.coefStr(d, 'x')}} = ${this.poly([[this.frac(a, d), 'x']])}$, qui tend vers $${s > 0 ? '+' : '-'}\\infty$ en $${dir}$.`;
} else {
const expr = this.poly([[a, 'x^3'], [b, 'x^2'], [c, '']]);
const s = Math.sign(a) * sgn;
return this._TA_lim(this.makeMcq(T, 1, "Limite d'une fonction polynôme à l'infini",
'Utiliser le terme de plus haut degré',
`Soit $f(x) = ${expr}$. Déterminer $\\lim_{x \\to ${dir}} f(x)$.`,
s > 0 ? PI : MI,
[s > 0 ? MI : PI, '$0$', `$${a}$`, `$${c}$`],
'Une fonction polynôme a la même limite à l\'infini que son terme de plus haut degré.',
`Étudie $\\lim_{x \\to ${dir}} ${this.coefStr(a, 'x^3')}$.`,
`$\\lim\\limits_{x \\to ${dir}} f(x) = \\lim\\limits_{x \\to ${dir}} ${this.coefStr(a, 'x^3')} = ${s > 0 ? '+' : '-'}\\infty$.`
), `\\lim\\limits_{x \\to ${dir}} f(x)`);
}
return this._TA_lim(this.makeMcq(T, 1, "Limite d'une fonction rationnelle à l'infini",
'Comparer les termes de plus haut degré',
`Soit $f(x) = \\frac{${num}}{${den}}$. Déterminer $\\lim_{x \\to ${dir}} f(x)$.`,
ans,
[PI, MI, '$0$', `$${this.frac(a, d)}$`, `$${this.frac(c || b || 1, e)}$`, `$${a}$`].filter((x) => x !== ans),
'Factorise numérateur et dénominateur par leur terme de plus haut degré.',
'Compare les degrés du numérateur et du dénominateur.',
sol
), `\\lim\\limits_{x \\to ${dir}} f(x)`);
}
if (tier === 2) {
const a = this.randNonZero(-5, 5);
const c = this.randNonZero(-5, 5);
let b = this.randInt(-8, 8);
if (a * c + b === 0) b += 1;
const N = a * c + b;
const fx = `\\frac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[1, 'x'], [-c, '']])}}`;
const r2 = Math.random();
if (r2 < 0.3) {
let r = this.randInt(-6, 6); if (r === c) r += 1;
const num = this.poly([[1, 'x^2'], [-(c + r), 'x'], [c * r, '']]);
const L0 = c - r;
return this._TA_lim(this.makeMcq(T, 2, 'Limite en un point : forme indéterminée levée par factorisation',
'Lever une indétermination en factorisant',
`Déterminer $\\ell = \\lim_{x \\to ${c}} \\frac{${num}}{${this.poly([[1, 'x'], [-c, '']])}}$.`,
`$${L0}$`,
['$0$', '$+\\infty$', `$${c + r}$`, `$${c * r}$`, `$${2 * c - r + (2 * c - r === L0 ? 1 : 0)}$`].filter((x) => x !== `$${L0}$`),
`Le numérateur et le dénominateur s'annulent tous les deux en $${c}$ : c'est une forme indéterminée.`,
`$${c}$ est racine du numérateur : factorise-le par $${this.poly([[1, 'x'], [-c, '']])}$.`,
`Pour $x \\neq ${c}$, $${num} = (${this.poly([[1, 'x'], [-c, '']])})(${this.poly([[1, 'x'], [-r, '']])})$, donc la fraction vaut $${this.poly([[1, 'x'], [-r, '']])}$. Ainsi $\\ell = ${r === 0 ? L0 : `${c} ${this.formatSign(-r)} = ${L0}`}$.`
), '\\ell');
}
if (r2 < 0.65) {
const right = Math.random() < 0.5;
const s = Math.sign(N) * (right ? 1 : -1);
return this._TA_lim(this.makeMcq(T, 2, 'Limite en un point : asymptote verticale',
'Étudier le signe du dénominateur pour une limite « $\\frac{k}{0}$ »',
`Soit $f(x) = ${fx}$ définie pour $x \\neq ${c}$. Déterminer la limite de $f(x)$ quand $x$ tend vers $${c}$ avec $x ${right ? '>' : '<'} ${c}$.`,
s > 0 ? PI : MI,
[s > 0 ? MI : PI, '$0$', `$${a}$`, `$${N}$`],
`Le numérateur tend vers $${a} \\times ${this.paren(c)}${b ? ' ' + this.formatSign(b) : ''} = ${N}$.`,
`Quand $x \\to ${c}$ avec $x ${right ? '>' : '<'} ${c}$, le dénominateur tend vers $0$ en restant ${right ? 'positif' : 'négatif'}.`,
`Le numérateur tend vers $${N}$ et le dénominateur vers $0^{${right ? '+' : '-'}}$ : par quotient, la limite est $${s > 0 ? '+' : '-'}\\infty$. La droite d'équation $x = ${c}$ est asymptote verticale.`
), `\\lim\\limits_{x \\to ${c}^{${right ? '+' : '-'}}} f(x)`);
}
return this._Tx(this.makeMcq(T, 2, 'Asymptotes d\'une fonction homographique',
'Interpréter graphiquement des limites',
`Soit $f(x) = ${fx}$ définie pour $x \\neq ${c}$. Quelles sont les asymptotes à la courbe de $f$ ?`,
`$x = ${c}$ et $y = ${a}$`,
[`$x = ${a}$ et $y = ${c}$`, `$x = ${-c}$ et $y = ${a}$`, `$x = ${c}$ et $y = ${b}$`, `$x = ${c}$ et $y = 0$`],
'Une asymptote horizontale provient d\'une limite finie en $\\pm\\infty$ ; une verticale, d\'une limite infinie en un point.',
`Calcule $\\lim_{x \\to \\pm\\infty} f(x)$ puis étudie $f$ au voisinage de $${c}$.`,
`$\\lim_{x \\to \\pm\\infty} f(x) = ${a}$ (rapport des termes de plus haut degré) : asymptote horizontale $y = ${a}$. En $${c}$, le numérateur tend vers $${N} \\neq 0$ et le dénominateur vers $0$ : asymptote verticale $x = ${c}$.`
), [c, a], 'Les asymptotes ont pour équations $x = p$ (verticale) et $y = q$ (horizontale) : saisir (p ; q).');
}
if (tier === 3) {
if (Math.random() < 0.55) {
const p = this.randInt(1, 5);
const k = this.randInt(-3, 2);
const F = (x) => x ** 3 + p * x;
const qmin = -F(k + 1) + 1;
const qmax = -F(k) - 1;
const q = this.randInt(qmin, qmax);
const f = (x) => F(x) + q;
const expr = this.poly([[1, 'x^3'], [p, 'x'], [q, '']]);
const I = (m) => `$[${m} ; ${m + 1}]$`;
return this._Tx(this.makeMcq(T, 3, 'Théorème des valeurs intermédiaires',
'Localiser une solution grâce au corollaire du TVI',
`Soit $f(x) = ${expr}$ sur $\\mathbb{R}$. La fonction $f$ est continue et strictement croissante, et l'équation $f(x) = 0$ admet une unique solution $\\alpha$. Dans quel intervalle se trouve $\\alpha$ ?`,
I(k),
[I(k - 1), I(k + 1), I(k + 2), I(k - 2)],
'Calcule $f(m)$ pour quelques entiers $m$ et cherche deux entiers consécutifs où $f$ change de signe.',
`$f(0) = ${f(0)}$ ${f(0) > 0 ? '> 0 : la solution est négative ; calcule $f(-1)$, $f(-2)$…' : '< 0 : la solution est positive ; calcule $f(1)$, $f(2)$…'}`,
`$f$ est continue et strictement croissante sur $[${k} ; ${k + 1}]$, avec $f(${k}) = ${f(k)} < 0$ et $f(${k + 1}) = ${f(k + 1)} > 0$. D'après le corollaire du TVI, $\\alpha \\in [${k} ; ${k + 1}]$.`
), k, 'L\'intervalle cherché est de la forme $[m ; m + 1]$ avec $m$ entier : saisir l\'entier $m$.');
}
const q = this.randInt(-5, 5); const deg4 = Math.random() < 0.5;
const a = deg4 ? 2 : this.randInt(1, 2); const s = deg4 ? this.randChoice([1, -1]) : 1;
const f = deg4 ? (x) => s * (x ** 4 - 8 * x * x) + q : (x) => x ** 3 - 3 * a * a * x + q;
const X = deg4 ? [-2, 0, 2] : [-a, a]; const Y = X.map(f);
const bas = Math.min(...Y); const haut = Math.max(...Y); const ecart = this.randInt(1, 5);
const z = Math.random();
const m = deg4
? (z < 0.3 ? (s > 0 ? bas - ecart : haut + ecart) : z < 0.6 ? this.randInt(bas + 1, haut - 1) : z < 0.85 ? q : z < 0.92 ? Y[0] : (s > 0 ? haut + ecart : bas - ecart))
: (z < 0.17 ? haut + ecart : z < 0.34 ? bas - ecart : z < 0.5 ? haut : z < 0.66 ? bas : this.randInt(bas + 1, haut - 1));
const expr = deg4 ? this.poly([[s, 'x^4'], [-8 * s, 'x^2'], [q, '']]) : this.poly([[1, 'x^3'], [-3 * a * a, 'x'], [q, '']]);
const L0 = deg4 ? s * Infinity : -Infinity; const L1 = s * Infinity;
const val = [L0, ...Y, L1]; const bt = ['-\\infty', ...X.map(String), '+\\infty'];
const tx = (v) => (v === Infinity ? '+\\infty' : v === -Infinity ? '-\\infty' : String(v));
const I = (i) => `$${i ? '[' : ']'}${bt[i]} ; ${bt[i + 1]}${i === X.length ? '[' : ']'}$`;
const arcs = val.slice(1).map((v, i) => ({ i, up: v > val[i], ok: m > Math.min(v, val[i]) && m < Math.max(v, val[i]) }));
const pics = X.filter((x, i) => Y[i] === m); const oui = arcs.filter((r) => r.ok);
const n = oui.length + pics.length;
const et = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}`);
return this.makeMcq(T, 3, 'Nombre de solutions d\'une équation',
'Combiner tableau de variations et corollaire du TVI',
`Soit $f(x) = ${expr}$. On sait que $f$ est ${arcs.map((r) => `strictement ${r.up ? 'croissante' : 'décroissante'} sur ${I(r.i)}`).join(', ')}, avec ${et(X.map((x, i) => `$f(${x}) = ${Y[i]}$`))}. Combien de solutions réelles l'équation $f(x) = ${m}$ admet-elle ?`,
`$${n}$`,
(deg4 ? ['$0$', '$1$', '$2$', '$3$', '$4$'] : ['$0$', '$1$', '$2$', '$3$']).filter((x) => x !== `$${n}$`),
'Sur chaque intervalle de monotonie, compare $' + m + '$ aux valeurs extrêmes de $f$.',
`$\\lim\\limits_{x \\to -\\infty} f(x) = ${tx(L0)}$ et $\\lim\\limits_{x \\to +\\infty} f(x) = ${tx(L1)}$.`,
`$f$ est continue, strictement monotone sur chacun des ${arcs.length === 3 ? 'trois' : 'quatre'} intervalles, et $\\lim\\limits_{x \\to -\\infty} f(x) = ${tx(L0)}$, $\\lim\\limits_{x \\to +\\infty} f(x) = ${tx(L1)}$. ${oui.length ? `Le nombre $${m}$ est strictement compris entre les valeurs (ou limites) aux bornes sur ${et(oui.map((r) => I(r.i)))} : le corollaire du TVI y donne ${oui.length === 1 ? 'une solution' : 'une solution chaque fois'}. ` : `Sur aucun intervalle, $${m}$ n'est strictement compris entre les valeurs (ou limites) aux bornes. `}${pics.length ? `De plus, $f(x) = ${m}$ pour ${et(pics.map((x) => `$x = ${x}$`))} : ${pics.length === 1 ? 'cet extremum ne compte que pour une solution' : 'chacun de ces extremums compte pour une solution'}. ` : ''}Au total, $${n}$ solution${n > 1 ? 's' : ''}.`
);
}
const f = this.randInt(1, 3);
if (f === 1) {
const a = this.randNonZero(-4, 4);
const b = this.randInt(-6, 6);
const c = this.randInt(-3, 3);
const k = a * c + b - c * c;
return this.makeMcq(T, 4, 'Continuité d\'une fonction définie par morceaux',
'Déterminer un paramètre pour assurer la continuité',
`Soit $f$ définie sur $\\mathbb{R}$ par $f(x) = ${this.poly([[a, 'x'], [b, '']])}$ si $x < ${c}$ et $f(x) = x^2 + k$ si $x \\ge ${c}$, où $k$ est un réel. Pour quelle valeur de $k$ la fonction $f$ est-elle continue sur $\\mathbb{R}$ ?`,
`$k = ${k}$`,
[`$k = ${a * c + b}$`, `$k = ${a * c + b + c * c}$`, `$k = ${k + 1}$`, `$k = ${-k}$`, `$k = ${b}$`],
`Il suffit d'étudier la continuité en $${c}$.`,
`Écris l'égalité $\\lim_{x \\to ${c}, \\, x < ${c}} f(x) = f(${c})$.`,
`À gauche : $${a} \\times ${this.paren(c)}${b ? ' ' + this.formatSign(b) : ''} = ${a * c + b}$. En $${c}$ : $f(${c}) = ${c * c} + k$. Continuité : $${c * c} + k = ${a * c + b}$, soit $k = ${k}$.`
);
}
if (f === 2) {
const a = this.randNonZero(-5, 5);
const b = this.randInt(1, 5);
const useLn = Math.random() < 0.4 && a > 0;
const top = useLn ? `\\ln(1 + ${this.coefStr(a, 'x')})` : `e^{${this.coefStr(a, 'x')}} - 1`;
const lim = this.frac(a, b);
return this._TA_lim(this.makeMcq(T, 4, 'Limite et nombre dérivé',
'Reconnaître un taux d\'accroissement',
`${useLn ? '(Exercice utilisant la fonction $\\ln$ du chapitre TA5.) ' : ''}Déterminer $\\ell = \\lim_{x \\to 0} \\frac{${top}}{${this.coefStr(b, 'x')}}$.`,
`$${lim}$`,
['$0$', '$1$', PI, `$${this.frac(b, a)}$`, `$${a}$`],
useLn ? 'Rappel : $\\lim\\limits_{h \\to 0} \\frac{\\ln(1 + h)}{h} = 1$.' : 'Rappel : $\\lim\\limits_{h \\to 0} \\frac{e^{h} - 1}{h} = 1$ (nombre dérivé de $\\exp$ en $0$).',
`Pose $h = ${this.coefStr(a, 'x')}$.`,
a === b
? `Avec $h = ${this.coefStr(a, 'x')}$, la fraction s'écrit $\\frac{${useLn ? '\\ln(1 + h)' : 'e^{h} - 1'}}{h}$ et $h$ tend vers $0$ quand $x$ tend vers $0$ : la limite vaut $1$.`
: `$\\frac{${top}}{${this.coefStr(b, 'x')}} = ${lim === '1' ? '' : (lim === '-1' ? '-' : lim + ' \\times ')}\\frac{${top}}{${this.coefStr(a, 'x')}}$ et la seconde fraction tend vers $1$ : la limite vaut $${lim}$.`
), '\\ell');
}
const a = this.randNonZero(-6, 6);
const c = this.randInt(1, 5);
const b = this.randInt(-5, 5);
const d = this.randInt(1, 6);
const lim = this.frac(a, c);
const ans = lim === '1' ? '$e$' : `$e^{${lim}}$`;
const ds = [PI, '$1$', '$0$', `$${lim}$`];
if (this.frac(b, d) !== lim) ds.push(this.frac(b, d) === '1' ? '$e$' : this.frac(b, d) === '0' ? '$1$' : `$e^{${this.frac(b, d)}}$`);
return this._TA_lim(this.makeMcq(T, 4, 'Limite d\'une fonction composée',
'Composer des limites',
`Déterminer $\\ell = \\lim_{x \\to +\\infty} e^{\\frac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[c, 'x'], [d, '']])}}}$.`,
ans, ds,
'Calcule d\'abord la limite de l\'exposant.',
'Utilise ensuite la continuité de la fonction exponentielle.',
`$\\lim_{x \\to +\\infty} \\frac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[c, 'x'], [d, '']])}} = ${lim}$ ; par composition avec $\\exp$, continue, la limite vaut ${ans}.`
), '\\ell');
},
_ta4Iv(u, v) { return `$[${u} ; ${v}]$`; },
_ta4Path(f, df, a, b, X, Y) {
const r = (v) => Math.round(v * 100) / 100;
const n = Math.round((b - a) * 4);
const st = (b - a) / n;
const h = st / 3;
let d = `M ${r(X(a))} ${r(Y(f(a)))}`;
for (let i = 0; i < n; i++) {
const x0 = a + i * st;
const x1 = x0 + st;
d += ` C ${r(X(x0 + h))} ${r(Y(f(x0) + df(x0) * h))} ${r(X(x1 - h))} ${r(Y(f(x1) - df(x1) * h))} ${r(X(x1))} ${r(Y(f(x1)))}`;
}
return d;
},
_ta4Fig(f, df, a, b, descr, extra) {
let lo = Infinity;
let hi = -Infinity;
for (let i = 0; i <= 240; i++) {
const v = f(a + (i * (b - a)) / 240);
if (v < lo) lo = v;
if (v > hi) hi = v;
}
const pts = [];
for (let x = a; x <= b; x++) if (Number.isInteger(f(x))) pts.push(`(${x} ; ${f(x)})`);
const label = `${descr} sur l'intervalle [${a} ; ${b}].${pts.length ? ` Elle passe par les points ${pts.join(', ')}.` : ''}`;
return this._figPlane({ xmin: Math.min(-1, a - 1), xmax: Math.max(1, b + 1), ymin: Math.min(-1, Math.floor(lo) - 1), ymax: Math.max(1, Math.ceil(hi) + 1), label },
(X, Y) => `<path d="${this._ta4Path(f, df, a, b, X, Y)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>${extra ? extra(X, Y) : ''}`);
},
_ta4Pt(X, Y, x, y, name) {
return `<circle cx="${X(x)}" cy="${Y(y)}" r="3.6" fill="#dc2626"/>${this._figT(X(x) + 9, Y(y) - 7, name, { size: 12, weight: 700, fill: '#dc2626' })}`;
},
_ta4Panneaux(curves) {
const pw = 156;
const ph = 104;
const names = ['A', 'B', 'C', 'D'];
let s = '';
const descr = [];
curves.forEach(([e, r], i) => {
const x0 = 4 + (i % 2) * (pw + 12);
const y0 = 4 + (i > 1 ? 1 : 0) * (ph + 12);
const X = (t) => x0 + pw / 2 + t * (pw / 2 - 14);
const Y = (v) => y0 + ph / 2 - (v * (ph / 2 - 10)) / 1.4;
const g = (t) => e * (t + (r * t * t * t) / 3);
const dg = (t) => e * (1 + r * t * t);
s += `<rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" rx="4" fill="none" stroke="${this._FIG_GRID}"/>`;
s += this._figL(x0 + 6, Y(0), x0 + pw - 6, Y(0), this._FIG_GRID);
s += `<path d="${this._ta4Path(g, dg, -1, 1, X, Y)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`;
s += `<circle cx="${X(0)}" cy="${Y(0)}" r="3" fill="#dc2626"/>`;
s += this._figT(x0 + 8, y0 + 16, names[i], { size: 13, weight: 700, anchor: 'start' });
descr.push(`Courbe ${names[i]} : ${e > 0 ? 'croissante' : 'décroissante'}, ${e * r > 0 ? 'concave puis convexe' : 'convexe puis concave'}`);
});
return this._figWrap(2 * pw + 20, 2 * ph + 20, s, `Quatre courbes. ${descr.join('. ')}.`, 340);
},
_xTA4gf() {
const c = this.randInt(-2, 2);
const W = this.randChoice([2, 3]);
const sg = this.randChoice([-1, 1]);
const a = sg * (W === 2 ? 1 / 2 : 1 / 6);
const m = this.randChoice([-1, 0, 1]) * (W === 2 ? 1 : 1 / 2);
const y0 = this.randInt(-1, 1);
const f = (x) => a * (x - c) ** 3 + m * (x - c) + y0;
const df = (x) => 3 * a * (x - c) ** 2 + m;
const ask = this.randChoice(['convexe', 'concave']);
const G = this._ta4Iv(c - W, c);
const D = this._ta4Iv(c, c + W);
const ans = (ask === 'convexe') === (sg > 0) ? D : G;
const autre = ans === D ? G : D;
const fig = this._ta4Fig(f, df, c - W, c + W, 'Courbe de la fonction f', (X, Y) => this._ta4Pt(X, Y, c, y0, 'A'));
return this.makeMcq('TA4', 1, 'Lire la convexité sur la courbe de $f$',
'Lire sur une représentation graphique les intervalles où une fonction est convexe ou concave',
`La courbe ci-dessous représente une fonction $f$ deux fois dérivable sur ${this._ta4Iv(c - W, c + W)}. Le point $A$ d'abscisse $${c}$ est son point d'inflexion.\n${fig}Sur lequel de ces intervalles $f$ est-elle ${ask} ?`,
ans,
[autre, this._ta4Iv(c - W, c + W), this._ta4Iv(c - 1, c + 1)],
'Sur un intervalle où $f$ est convexe, la courbe est au-dessus de ses tangentes ; là où $f$ est concave, elle est en dessous.',
'Imagine une tangente de chaque côté de $A$ et regarde si la courbe passe au-dessus ou en dessous.',
`À droite de $A$, la courbe est ${sg > 0 ? 'au-dessus' : 'en dessous'} de ses tangentes : $f$ est ${sg > 0 ? 'convexe' : 'concave'} sur ${D}. À gauche de $A$, c'est l'inverse : $f$ est ${sg > 0 ? 'concave' : 'convexe'} sur ${G}. Donc $f$ est ${ask} sur ${ans}.`
);
},
_xTA4gs1() {
const c = this.randInt(-2, 2);
const sg = this.randChoice([-1, 1]);
const s = sg * this.randChoice([1 / 2, 1]);
const f = (x) => s * (x - c);
const df = () => s;
const ask = this.randChoice(['convexe', 'concave']);
const G = this._ta4Iv(c - 3, c);
const D = this._ta4Iv(c, c + 3);
const ans = (ask === 'convexe') === (sg > 0) ? D : G;
const autre = ans === D ? G : D;
const fig = this._ta4Fig(f, df, c - 3, c + 3, 'Courbe de la fonction dérivée seconde f\'\'');
return this.makeMcq('TA4', 1, 'Lire la convexité sur la courbe de $f\'\'$',
'Déduire la convexité du signe de $f\'\'$ lu sur un graphique',
`La courbe ci-dessous représente la **dérivée seconde** $f''$ d'une fonction $f$ deux fois dérivable sur ${this._ta4Iv(c - 3, c + 3)}.\n${fig}Sur lequel de ces intervalles $f$ est-elle ${ask} ?`,
ans,
[autre, this._ta4Iv(c - 3, c + 3), this._ta4Iv(c - 1, c + 1)],
'$f$ est convexe là où $f\'\' \\ge 0$ et concave là où $f\'\' \\le 0$ : c\'est le signe de $f\'\'$ qui compte, pas ses variations.',
'Repère où la courbe de $f\'\'$ est au-dessus de l\'axe des abscisses, puis où elle est en dessous.',
`La courbe de $f''$ est au-dessus de l'axe des abscisses sur ${sg > 0 ? D : G} et en dessous sur ${sg > 0 ? G : D}. Donc $f$ est convexe sur ${sg > 0 ? D : G} et concave sur ${sg > 0 ? G : D} : la réponse est ${ans}.`
);
},
_xTA4gd1p() {
const c = this.randInt(-2, 2);
const r = this.randInt(1, 2);
const sg = this.randChoice([-1, 1]);
const a = sg / 2;
const f = (x) => a * ((x - c) ** 2 - r * r);
const df = (x) => 2 * a * (x - c);
const ask = this.randChoice(['convexe', 'concave']);
const G = this._ta4Iv(c - 3, c);
const D = this._ta4Iv(c, c + 3);
const ans = (ask === 'convexe') === (sg > 0) ? D : G;
const autre = ans === D ? G : D;
const fig = this._ta4Fig(f, df, c - 3, c + 3, 'Courbe de la fonction dérivée f\'');
return this.makeMcq('TA4', 2, 'Lire la convexité sur la courbe de $f\'$',
'Déduire la convexité des variations de $f\'$ lues sur un graphique',
`La courbe ci-dessous représente la **dérivée** $f'$ d'une fonction $f$ deux fois dérivable sur ${this._ta4Iv(c - 3, c + 3)}.\n${fig}Sur lequel de ces intervalles $f$ est-elle ${ask} ?`,
ans,
[autre, this._ta4Iv(c - r, c + r), this._ta4Iv(c - 3, c + 3)],
'$f$ est convexe là où $f\'$ est croissante et concave là où $f\'$ est décroissante.',
'Ce sont les variations de $f\'$ qui comptent, pas son signe : repère où la courbe de $f\'$ change de sens de variation.',
`La fonction $f'$ est ${sg > 0 ? 'décroissante' : 'croissante'} sur ${G} et ${sg > 0 ? 'croissante' : 'décroissante'} sur ${D}. Donc $f$ est ${sg > 0 ? 'concave' : 'convexe'} sur ${G} et ${sg > 0 ? 'convexe' : 'concave'} sur ${D} : la réponse est ${ans}. Le signe de $f'$, lui, donne les variations de $f$ et non sa convexité.`
);
},
_xTA4gs2() {
const c = this.randInt(-2, 2);
const r = this.randInt(1, 2);
const a = this.randChoice([-1, 1]) / 2;
const f = (x) => a * ((x - c) ** 2 - r * r);
const df = (x) => 2 * a * (x - c);
const fig = this._ta4Fig(f, df, c - 3, c + 3, 'Courbe de la fonction dérivée seconde f\'\'');
const q = this.makeMcq('TA4', 2, 'Points d\'inflexion lus sur la courbe de $f\'\'$',
'Repérer les points d\'inflexion comme changements de signe de $f\'\'$',
`La courbe ci-dessous représente la **dérivée seconde** $f''$ d'une fonction $f$ deux fois dérivable sur ${this._ta4Iv(c - 3, c + 3)}.\n${fig}Quelles sont les abscisses des points d'inflexion de la courbe de $f$ ?`,
`$x = ${c - r}$ et $x = ${c + r}$`,
[`$x = ${c}$ uniquement`, `$x = ${c - r}$, $x = ${c}$ et $x = ${c + r}$`, 'La courbe de $f$ n\'a pas de point d\'inflexion'],
'Les points d\'inflexion de la courbe de $f$ correspondent aux changements de signe de la dérivée seconde, à lire ici sur son graphique.',
'Cherche où la courbe de $f\'\'$ traverse l\'axe des abscisses ; le sommet de la parabole n\'a pas d\'importance.',
`La courbe de $f''$ traverse l'axe des abscisses en $x = ${c - r}$ et en $x = ${c + r}$ : $f''$ s'y annule en changeant de signe, ce sont les abscisses des points d'inflexion. En $x = ${c}$, $f''$ atteint un extremum mais ne s'annule pas.`
);
return this._Tx(q, [c - r, c + r], 'Saisir les abscisses dans l\'ordre croissant sous la forme (x₁ ; x₂).');
},
_xTA4gd1c() {
const s = this.randInt(-2, 2);
const sg = this.randChoice([-1, 1]);
const v = this.randInt(-1, 1);
const f = (x) => sg * ((x - s) ** 3 - 3 * (x - s)) + v;
const df = (x) => sg * (3 * (x - s) ** 2 - 3);
const fig = this._ta4Fig(f, df, s - 2, s + 2, 'Courbe de la fonction dérivée f\'');
const q = this.makeMcq('TA4', 3, 'Points d\'inflexion lus sur la courbe de $f\'$',
'Relier les extremums de $f\'$ aux points d\'inflexion de la courbe de $f$',
`La courbe ci-dessous représente la **dérivée** $f'$ d'une fonction $f$ deux fois dérivable sur ${this._ta4Iv(s - 2, s + 2)}.\n${fig}Quelles sont les abscisses des points d'inflexion de la courbe de $f$ ?`,
`$x = ${s - 1}$ et $x = ${s + 1}$`,
[`$x = ${s}$ uniquement`, `$x = ${s - 2}$ et $x = ${s + 2}$`, `$x = ${s - 1}$, $x = ${s}$ et $x = ${s + 1}$`],
'En un point d\'inflexion, $f$ change de convexité, donc $f\'$ change de sens de variation.',
'Repère où la courbe de $f\'$ passe de croissante à décroissante, ou l\'inverse. Les points où $f\'$ s\'annule donnent les extremums de $f$, pas ses points d\'inflexion.',
`La fonction $f'$ change de sens de variation en $x = ${s - 1}$ et en $x = ${s + 1}$, où elle admet ses extremums locaux : $f$ y change de convexité, donc les points d'abscisses $${s - 1}$ et $${s + 1}$ sont les points d'inflexion. Les abscisses où $f'$ s'annule sont celles des extremums de $f$.`
);
return this._Tx(q, [s - 1, s + 1], 'Saisir les abscisses dans l\'ordre croissant sous la forme (x₁ ; x₂).');
},
_xTA4gs3(tier) {
const r = this.randInt(-2, 2);
const s = r + this.randChoice([-3, 3]);
const k = this.randChoice([-1, 1]) / 4;
const a = Math.min(r, s) - 1;
const b = Math.max(r, s) + 1;
const f = (x) => k * (x - r) ** 2 * (x - s);
const df = (x) => k * (2 * (x - r) * (x - s) + (x - r) ** 2);
const fig = this._ta4Fig(f, df, a, b, 'Courbe de la fonction dérivée seconde f\'\'');
const lo = Math.min(r, s);
const hi = Math.max(r, s);
return this.makeMcq('TA4', tier, 'Annulation de $f\'\'$ sans changement de signe',
'Distinguer une annulation de $f\'\'$ d\'un changement de signe sur un graphique',
`La courbe ci-dessous représente la **dérivée seconde** $f''$ d'une fonction $f$ deux fois dérivable sur ${this._ta4Iv(a, b)}.\n${fig}Quelle affirmation sur les points d'inflexion de la courbe de $f$ est exacte ?`,
`Un seul, d'abscisse $x = ${s}$`,
[`Un seul, d'abscisse $x = ${r}$`, `Deux, d'abscisses $x = ${lo}$ et $x = ${hi}$`, 'Aucun'],
'Un point d\'inflexion suppose que $f\'\'$ s\'annule **en changeant de signe**.',
'Regarde, en chaque point d\'annulation, si la courbe de $f\'\'$ traverse l\'axe des abscisses ou si elle le touche seulement.',
`La courbe de $f''$ touche l'axe des abscisses en $x = ${r}$ sans le traverser : $f''$ ne change pas de signe, ce n'est pas un point d'inflexion. Elle traverse l'axe en $x = ${s}$ : $f''$ change de signe, c'est l'unique point d'inflexion.`
);
},
_xTA4gtab(tier) {
const c = this.randInt(-2, 2);
const vc = this.randInt(-2, 2);
const e = this.randChoice([-1, 1]);
const signe = this.randChoice([-1, 1]);
const fl = e > 0 ? '↗' : '↘';
const va = e > 0 ? vc - 3 : vc + 3;
const vb = e > 0 ? vc + 3 : vc - 3;
const tab = `| $x$ | $${c - 2}$ |  | $${c}$ |  | $${c + 2}$ |\n|---|---|---|---|---|---|\n| signe de $f''(x)$ |  | $${signe < 0 ? '-' : '+'}$ | $0$ | $${signe < 0 ? '+' : '-'}$ |  |\n| variations de $f$ | $${va}$ | ${fl} | $${vc}$ | ${fl} | $${vb}$ |\n\n`;
const rBon = (signe < 0 ? 1 : -1) * e;
const toutes = this.shuffleArray([[1, 1], [1, -1], [-1, 1], [-1, -1]]);
const idx = toutes.findIndex(([x, y]) => x === e && y === rBon);
const names = ['A', 'B', 'C', 'D'];
const ans = `Courbe ${names[idx]}`;
const gauche = signe < 0 ? 'concave' : 'convexe';
const droite = signe < 0 ? 'convexe' : 'concave';
return this.makeMcq('TA4', tier, 'Esquisser l\'allure d\'une courbe à partir d\'un tableau',
'Esquisser l\'allure d\'une courbe à partir des tableaux de variations et de signe',
`Une fonction $f$, deux fois dérivable sur $[${c - 2} ; ${c + 2}]$, vérifie le tableau suivant.\n\n${tab}${this._ta4Panneaux(toutes)}Parmi les quatre courbes ci-dessus (le point rouge est le point d'abscisse $${c}$), laquelle a la même allure que celle de $f$ ?`,
ans,
names.filter((n, i) => i !== idx).map((n) => `Courbe ${n}`),
'La ligne des variations indique si la courbe monte ou descend ; le signe de $f\'\'$ indique si elle est convexe ou concave.',
`$f$ est ${e > 0 ? 'croissante' : 'décroissante'} sur tout l'intervalle : élimine d'abord les courbes qui ne conviennent pas.`,
`$f$ est ${e > 0 ? 'croissante' : 'décroissante'} ; $f''$ est ${signe < 0 ? 'négative' : 'positive'} à gauche de $${c}$ et ${signe < 0 ? 'positive' : 'négative'} à droite, donc $f$ est ${gauche} puis ${droite}, et le point d'abscisse $${c}$ est un point d'inflexion. Seule la courbe ${names[idx]} présente cette allure.`
);
},
gen_TA4(tier) {
const xq = this._lyX('TA4', tier, [3, 2, 3, 4][tier - 1]);
if (xq) return xq;
const T = 'TA4';
if (tier === 1) {
const r1 = Math.random();
if (r1 < 0.3) {
const a = this.randNonZero(-3, 3); const b = this.randInt(-5, 5); const c = this.randInt(-6, 6); const d = this.randInt(-5, 5);
const x0 = this.randInt(-3, 3);
const f = this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']]);
const f2 = this.poly([[6 * a, 'x'], [2 * b, '']]);
const v = 6 * a * x0 + 2 * b;
if (v === 0) return this.gen_TA4(1);
const v1 = 3 * a * x0 * x0 + 2 * b * x0 + c;
return this.makeMcq(T, 1, 'Dérivée seconde en un point et convexité',
'Calculer $f\'\'(a)$ et interpréter son signe',
`Soit $f(x) = ${f}$. Calculer $f''(${x0})$ ; son signe indique si $f$ est convexe ou concave au voisinage de $${x0}$.`,
`$f''(${x0}) = ${v}$`,
[v1, 3 * a * x0 + 2 * b, 6 * a * x0 + b, -v, v + 2 * b].filter((x) => x !== v).map((x) => `$f''(${x0}) = ${x}$`),
'Dérive deux fois, puis remplace $x$ par la valeur demandée.',
`$f'(x) = ${this.poly([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']])}$.`,
`$f'(x) = ${this.poly([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']])}$ et $f''(x) = ${f2}$, donc $f''(${x0}) = ${6 * a} \\times ${this.paren(x0)}${b ? ' ' + this.formatSign(2 * b) : ''} = ${v}$. ` +
(v > 0 ? `Comme $f''(${x0}) > 0$ et que $f''$ est continue, $f$ est convexe au voisinage de $${x0}$.` : v < 0 ? `Comme $f''(${x0}) < 0$ et que $f''$ est continue, $f$ est concave au voisinage de $${x0}$.` : `$f''(${x0}) = 0$ : on ne peut pas conclure sans étudier le signe de $f''$ autour de $${x0}$.`)
);
}
if (r1 < 0.65) {
const a = this.randNonZero(-4, 4); const b = this.randInt(-6, 6); const c = this.randInt(-9, 9); const d = this.randInt(-9, 9);
const f = this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']]);
const f1 = this.poly([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']]);
const ans = this.poly([[6 * a, 'x'], [2 * b, '']]);
return this._Tx(this.makeMcq(T, 1, 'Calcul d\'une dérivée seconde',
'Dériver deux fois une fonction polynôme',
`Soit $f(x) = ${f}$. Déterminer $f''(x)$.`,
`$f''(x) = ${ans}$`,
[`$f''(x) = ${f1}$`, `$f''(x) = ${this.poly([[3 * a, 'x'], [2 * b, '']])}$`, `$f''(x) = ${this.poly([[6 * a, 'x'], [b, '']])}$`, `$f''(x) = ${this.poly([[6 * a, 'x^2'], [2 * b, 'x']])}$`],
'Dérive une première fois, puis dérive $f\'$.',
`$f'(x) = ${f1}$.`,
`$f'(x) = ${f1}$, puis $f''(x) = ${ans}$.`
), this._xdev([6 * a, 2 * b]), this._XDER(2), null, 'developpement');
}
const a = this.randNonZero(-3, 3); const b = this.randInt(-5, 5); const c = this.randNonZero(-6, 6);
const f = this.poly([[a, 'x^4'], [b, 'x^3'], [c, 'x^2']]);
const ans = this.poly([[12 * a, 'x^2'], [6 * b, 'x'], [2 * c, '']]);
return this._Tx(this.makeMcq(T, 1, 'Calcul d\'une dérivée seconde',
'Dériver deux fois une fonction polynôme',
`Soit $f(x) = ${f}$. Déterminer $f''(x)$.`,
`$f''(x) = ${ans}$`,
[`$f''(x) = ${this.poly([[4 * a, 'x^3'], [3 * b, 'x^2'], [2 * c, 'x']])}$`, `$f''(x) = ${this.poly([[12 * a, 'x^2'], [6 * b, 'x'], [c, '']])}$`, `$f''(x) = ${this.poly([[4 * a, 'x^2'], [3 * b, 'x'], [2 * c, '']])}$`, `$f''(x) = ${this.poly([[12 * a, 'x^3'], [6 * b, 'x^2'], [2 * c, 'x']])}$`],
'Dérive une première fois, puis dérive $f\'$.',
`$f'(x) = ${this.poly([[4 * a, 'x^3'], [3 * b, 'x^2'], [2 * c, 'x']])}$.`,
`$f'(x) = ${this.poly([[4 * a, 'x^3'], [3 * b, 'x^2'], [2 * c, 'x']])}$, puis $f''(x) = ${ans}$.`
), this._xdev([12 * a, 6 * b, 2 * c]), this._XDER(2), null, 'developpement');
}
if (tier === 2) {
const a = this.randNonZero(-3, 3); const b = this.randNonZero(-6, 6); const c = this.randInt(-9, 9); const d = this.randInt(-9, 9);
const f = this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']]);
const f2 = this.poly([[6 * a, 'x'], [2 * b, '']]);
const x0 = this.frac(-b, 3 * a);
if (Math.random() < 0.5) {
return this.makeMcq(T, 2, 'Point d\'inflexion d\'une cubique',
'Chercher où la dérivée seconde s\'annule en changeant de signe',
`Soit $f(x) = ${f}$. Quelle est l'abscisse du point d'inflexion de sa courbe ?`,
`$x = ${x0}$`,
[`$x = ${this.frac(b, 3 * a)}$`, `$x = ${this.frac(-b, a)}$`, `$x = ${this.frac(-b, 6 * a)}$`, `$x = ${this.frac(-2 * b, 3 * a)}$`, `$x = ${this.frac(-c, 2 * b)}$`],
'Un point d\'inflexion correspond à un changement de signe de $f\'\'$.',
`$f''(x) = ${f2}$.`,
`$f''(x) = ${f2}$ s'annule en changeant de signe pour $x = ${x0}$ : c'est l'abscisse du point d'inflexion.`
);
}
const convR = `$[${x0} ; +\\infty[$`; const convL = `$]-\\infty ; ${x0}]$`;
const ans = a > 0 ? convR : convL;
const wrong = this.frac(b, 3 * a);
return this.makeMcq(T, 2, 'Intervalle de convexité',
'Étudier le signe de la dérivée seconde',
`Soit $f(x) = ${f}$. Quel est le plus grand intervalle sur lequel $f$ est convexe ?`,
ans,
[a > 0 ? convL : convR, `$[${wrong} ; +\\infty[$`, `$]-\\infty ; ${wrong}]$`, '$\\mathbb{R}$'],
'$f$ est convexe là où $f\'\' \\ge 0$.',
`$f''(x) = ${f2}$.`,
`$f''(x) = ${f2} \\ge 0 \\iff x ${a > 0 ? '\\ge' : '\\le'} ${x0}$. Donc $f$ est convexe sur ${ans.replace(/\$/g, '$')}.`
);
}
if (tier === 3) {
if (Math.random() < 0.6) {
const b = this.randNonZero(-3, 3); const a = this.randInt(-6, 6);
const f = `(${this.poly([[b, 'x'], [a, '']])})e^{x}`;
const f2 = `(${this.poly([[b, 'x'], [a + 2 * b, '']])})e^{x}`;
const x0 = this.frac(-(a + 2 * b), b);
if (Math.random() < 0.5) {
return this.makeMcq(T, 3, 'Point d\'inflexion avec l\'exponentielle',
'Calculer $f\'\'$ pour un produit et étudier son signe',
`Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Quelle est l'abscisse du point d'inflexion de sa courbe ?`,
`$x = ${x0}$`,
[`$x = ${this.frac(-a, b)}$`, `$x = ${this.frac(-(a + b), b)}$`, `$x = ${this.frac(a + 2 * b, b)}$`, `$x = ${this.frac(-(a + 3 * b), b)}$`],
'Dérive deux fois le produit $u \\times e^{x}$.',
`$f'(x) = (${this.poly([[b, 'x'], [a + b, '']])})e^{x}$.`,
`$f''(x) = ${f2}$. Comme $e^{x} > 0$, $f''$ s'annule en changeant de signe en $x = ${x0}$.`
);
}
const ans = b > 0 ? `$[${x0} ; +\\infty[$` : `$]-\\infty ; ${x0}]$`;
return this.makeMcq(T, 3, 'Convexité avec l\'exponentielle',
'Étudier le signe de $f\'\'$ pour un produit',
`Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Quel est le plus grand intervalle sur lequel $f$ est convexe ?`,
ans,
[b > 0 ? `$]-\\infty ; ${x0}]$` : `$[${x0} ; +\\infty[$`, `$[${this.frac(-a, b)} ; +\\infty[$`, `$]-\\infty ; ${this.frac(-a, b)}]$`, '$\\mathbb{R}$'],
'$f$ est convexe là où $f\'\' \\ge 0$.',
`$f''(x) = ${f2}$ et $e^{x} > 0$.`,
`$f''(x) = ${f2}$ est du signe de $${this.poly([[b, 'x'], [a + 2 * b, '']])}$, positif pour $x ${b > 0 ? '\\ge' : '\\le'} ${x0}$ : $f$ est convexe sur ${ans}.`
);
}
const a = this.randInt(1, 5);
return this.makeMcq(T, 3, 'Point d\'inflexion avec l\'exponentielle',
'Résoudre $f\'\'(x) = 0$ avec le logarithme',
`(Exercice utilisant la fonction $\\ln$ du chapitre TA5 : pour $k > 0$, $e^{x} = k \\iff x = \\ln(k)$.) Soit $f(x) = e^{x} - ${this.coefStr(a, 'x^2')}$ sur $\\mathbb{R}$. Quelle est l'abscisse du point d'inflexion de sa courbe ?`,
`$x = \\ln(${2 * a})$`,
[`$x = \\ln(${a + 2 * a})$`, `$x = ${2 * a}$`, `$x = e^{${2 * a}}$`, `$x = \\frac{\\ln(${2 * a})}{2}$`],
'$f\'\'(x) = e^{x} - ' + 2 * a + '$.',
`Résous $e^{x} = ${2 * a}$.`,
`$f''(x) = e^{x} - ${2 * a}$ s'annule en changeant de signe (fonction strictement croissante) pour $x = \\ln(${2 * a})$.`
);
}
const f = this.randInt(1, 4);
if (f === 4) {
const a = this.randChoice([-2, -1, 1, 2]); const x0 = this.randNonZero(-3, 3); const m = this.randNonZero(-5, 5); const y0 = this.randInt(-5, 5);
const fx = this.poly([[a, 'x^3'], [-3 * a * x0, 'x^2'], [3 * a * x0 * x0 + m, 'x'], [-a * x0 ** 3 - m * x0 + y0, '']]);
const p = y0 - m * x0;
const Y = (mm, pp) => `$y = ${this.poly([[mm, 'x'], [pp, '']]) || '0'}$`;
const ans = Y(m, p);
const f0 = -a * x0 ** 3 - m * x0 + y0; const d0 = 3 * a * x0 * x0 + m;
const tw = m === 0 ? String(y0) : `${m === 1 ? '' : m === -1 ? '-' : m}${x0 === 0 ? 'x' : `(x ${this.formatSign(-x0)})`}${y0 ? ' ' + this.formatSign(y0) : ''}`;
return this._Tx(this.makeMcq(T, 4, 'Tangente au point d\'inflexion d\'une cubique',
'Déterminer un point d\'inflexion et la tangente qui y traverse la courbe',
`Soit $f(x) = ${fx}$. Déterminer l'équation réduite de la tangente à la courbe de $f$ en son point d'inflexion.`,
ans,
[Y(m, y0), Y(m, y0 + m * x0), Y(d0, f0), Y(-m, y0 + m * x0), Y(m, p + 1), Y(m, p - 1), Y(m + 1, p), Y(-m, p - 1)].filter((x, i, arr) => x !== ans && arr.indexOf(x) === i),
'Le point d\'inflexion est l\'endroit où $f\'\'$ s\'annule en changeant de signe.',
`$f''(x) = ${this.poly([[6 * a, 'x'], [-6 * a * x0, '']])}$ ; calcule ensuite $f$ et $f'$ en ce point et utilise $y = f'(a)(x - a) + f(a)$.`,
`$f'(x) = ${this.poly([[3 * a, 'x^2'], [-6 * a * x0, 'x'], [d0, '']])}$ et $f''(x) = ${this.poly([[6 * a, 'x'], [-6 * a * x0, '']])}$, qui s'annule en changeant de signe en $x = ${x0}$ : c'est l'abscisse du point d'inflexion. $f(${x0}) = ${y0}$ et $f'(${x0}) = ${m}$, donc la tangente a pour équation $y = ${tw}$, soit ${ans}. Au point d'inflexion, la courbe traverse cette tangente.`
), this._xeq(m, p), this._XDROITE, null, 'equationDroite');
}
if (f === 1) {
if (Math.random() < 0.75) {
const g = this.randChoice(['carre', 'carre', 'quatre', 'inverse', 'exp']);
let F; let D = '\\mathbb{R}'; let c; let d; let v; let tg; let faux;
const aff = (m, p) => this.poly([[m, 'x'], [p, '']]);
if (g === 'carre' || g === 'quatre') {
const k = g === 'carre' ? 2 : 4; F = `x^${k}`; c = this.randNonZero(k === 2 ? -6 : -2, k === 2 ? 6 : 2);
d = k * c ** (k - 1); v = c ** k; tg = aff(d, v - c * d); faux = [aff(d, v + c * d), aff(d, v)];
} else if (g === 'inverse') {
F = '\\frac{1}{x}'; D = ']0 ; +\\infty['; c = this.randInt(1, 6);
d = this.frac(-1, c * c); v = this.frac(1, c); tg = aff(d, this.frac(2, c)); faux = [aff(this.frac(1, c * c), 0), aff(d, this.frac(3, c))];
} else {
F = 'e^{-x}'; c = this.randInt(-3, 3); const P = c === -1 ? 'e' : c === 0 ? '1' : `e^{${-c}}`;
const T0 = (s) => (c === 0 ? this.poly([[-1, 'x'], [s, '']]) : s === 0 ? `-${P}\\,x` : `${P}(${this.poly([[-1, 'x'], [s, '']])})`);
d = `-${P}`; v = P; tg = T0(c + 1); faux = [T0(c + 2), T0(c + 3)];
}
const pour = D === '\\mathbb{R}' ? 'tout réel $x$' : 'tout $x > 0$';
return this.makeMcq(T, 4, 'Convexité et position par rapport à une tangente',
'Utiliser la convexité pour établir une inégalité',
`La fonction $f$ définie sur $${D}$ par $f(x) = ${F}$ est convexe sur $${D}$. Quelle inégalité, valable pour ${pour}, obtient-on avec la tangente à sa courbe au point d'abscisse $${c}$ ?`,
`$${F} \\ge ${tg}$`,
[`$${F} \\le ${tg}$`, `$${F} \\ge ${faux[0]}$`, `$${F} \\${Math.random() < 0.5 ? 'g' : 'l'}e ${faux[1]}$`],
'La courbe d\'une fonction convexe est au-dessus de toutes ses tangentes.',
`Calcule $f'(x)$, puis l'équation de la tangente : $y = f'(${c})(x ${this.formatSign(-c)}) + f(${c})$.`.replace('(x + 0)', 'x'),
`$f(${c}) = ${v}$ et $f'(${c}) = ${d}$ : la tangente au point d'abscisse $${c}$ a pour équation $y = ${tg}$. $f$ est convexe, donc sa courbe est au-dessus de cette tangente : $${F} \\ge ${tg}$ pour ${pour}.`
);
}
const a = this.randInt(-2, 3);
const E = a === 1 ? 'e' : `e^{${a}}`;
const tan = (s) => (a === 0 ? this.poly([[1, 'x'], [s, '']]) : s === 0 ? `${E}\\,x` : `${E}(${this.poly([[1, 'x'], [s, '']])})`);
const faussePente = a === 0 ? '1' : `${a === 1 ? '' : a === -1 ? '-' : a}(${this.poly([[1, 'x'], [-a, '']])}) + ${E}`;
const ans = `$e^{x} \\ge ${tan(1 - a)}$`;
return this.makeMcq(T, 4, 'Convexité et position par rapport à une tangente',
'Utiliser la convexité pour établir une inégalité',
`La fonction exponentielle est convexe sur $\\mathbb{R}$. Quelle inégalité, valable pour tout réel $x$, obtient-on avec sa tangente au point d'abscisse $${a}$ ?`,
ans,
[`$e^{x} \\le ${tan(1 - a)}$`, `$e^{x} \\ge ${tan(2 - a)}$`, `$e^{x} \\ge ${faussePente}$`, `$e^{x} \\le ${tan(-a)}$`],
'La courbe d\'une fonction convexe est au-dessus de toutes ses tangentes.',
a === 0 ? 'Tangente en $0$ : $y = \\exp\'(0) \\times x + \\exp(0) = x + 1$.' : `Tangente en $${a}$ : $y = ${E}(${this.poly([[1, 'x'], [-a, '']])}) + ${E}$, car $\\exp'(${a}) = \\exp(${a}) = ${E}$.`,
`La tangente en $${a}$ a pour équation $y = ${tan(1 - a)}$. Par convexité, $e^{x} \\ge ${tan(1 - a)}$ pour tout réel $x$.`
);
}
if (f === 2) {
const [k, a, d, v, tg, f1, f2] = (() => {
const r = Math.random();
if (r < 0.4) { const n = this.randInt(2, 10); return [1, n, `\\frac{1}{${n}}`, `\\ln(${n})`, `\\frac{x}{${n}} + \\ln(${n}) - 1`, this.randChoice([`\\frac{x}{${n}} - \\ln(${n}) - 1`, `${n}x + \\ln(${n}) - ${n * n}`]), `\\frac{x}{${n}} - 1`]; }
if (r < 0.65) {
const n = this.randInt(2, 5);
return this.randChoice([
[1, 1, '1', '0', 'x - 1', '1 - x', 'x + 1'], [1, 'e', '\\frac{1}{e}', '1', '\\frac{x}{e}', '\\frac{x}{e} - 1', '\\frac{x}{e} + 1'], [1, 'e^2', '\\frac{1}{e^2}', '2', '\\frac{x}{e^2} + 1', '\\frac{x}{e^2} - 1', '\\frac{x}{e^2} + 2'],
[1, '\\frac{1}{e}', 'e', '-1', 'ex - 2', '\\frac{x}{e} - 2', 'ex - 1'], [1, `\\frac{1}{${n}}`, String(n), `-\\ln(${n})`, `${n}x - \\ln(${n}) - 1`, `\\frac{x}{${n}} - \\ln(${n}) - 1`, `${n}x + \\ln(${n}) - 1`]]);
}
const n = this.randInt(2, 6); const c = this.randInt(2, 5); const m = this.coefStr(this.frac(c, n), 'x');
return [c, n, this.frac(c, n), `${c}\\ln(${n})`, `${m} + ${c}\\ln(${n}) - ${c}`, `${m} - ${c}\\ln(${n}) - ${c}`, `${m} + \\ln(${n}) - 1`];
})();
const F = this.coefStr(k, '\\ln(x)');
return this.makeMcq(T, 4, 'Concavité du logarithme et tangente',
'Utiliser la concavité pour établir une inégalité',
`(Exercice utilisant la fonction $\\ln$ du chapitre TA5, de dérivée $x \\mapsto \\frac{1}{x}$.) La fonction ${k === 1 ? '$\\ln$' : `$f$ définie par $f(x) = ${F}$`} est concave sur $]0 ; +\\infty[$. Quelle inégalité, valable pour tout $x > 0$, obtient-on avec la tangente à sa courbe au point d'abscisse $${a}$ ?`,
`$${F} \\le ${tg}$`,
[`$${F} \\ge ${tg}$`, `$${F} \\le ${f1}$`, `$${F} \\ge ${f2}$`],
'La courbe d\'une fonction concave est en dessous de ses tangentes.',
`Au point d'abscisse $${a}$, le nombre dérivé vaut $${d}$ et l'ordonnée vaut $${v}$. Écris l'équation de la tangente.`,
`Au point d'abscisse $${a}$, l'ordonnée est $${v}$ et la tangente a pour coefficient directeur $${d}$ : son équation réduite est $y = ${tg}$. Par concavité, la courbe est en dessous : $${F} \\le ${tg}$ pour tout $x > 0$.`
);
}
const k = this.randInt(1, 4);
const c = this.randInt(-9, 9);
return this._Tx(this.makeMcq(T, 4, 'Points d\'inflexion d\'une fonction de degré 4',
'Étudier le signe d\'une dérivée seconde du second degré',
`Soit $f(x) = ${this.poly([[1, 'x^4'], [-6 * k * k, 'x^2'], [c, '']])}$. Quelles sont les abscisses des points d'inflexion de sa courbe ?`,
`$x = ${-k}$ et $x = ${k}$`,
[`$x = ${-k * k}$ et $x = ${k * k}$`, '$x = 0$ uniquement', `$x = ${-k}$, $x = 0$ et $x = ${k}$`, `$x = ${-2 * k}$ et $x = ${2 * k}$`].filter((x) => x !== `$x = ${-k}$ et $x = ${k}$`),
'Calcule $f\'\'$ et étudie son signe.',
`$f''(x) = ${this.poly([[12, 'x^2'], [-12 * k * k, '']])}$. Résous $f''(x) = 0$, puis étudie le signe de $f''$.`,
`$f''(x) = 12(x^2 - ${k * k})$ s'annule en changeant de signe en $x = ${-k}$ et $x = ${k}$ : la courbe a deux points d'inflexion.`
), [-k, k], 'Saisir les abscisses dans l\'ordre croissant sous la forme (x₁ ; x₂).');
},
_TA8_k(c, e) { return c === 1 ? e : c === -1 ? `-${e}` : `${c}${e}`; },
_TA8_fr(c, num, den) { return `${c < 0 ? '-' : ''}\\frac{${num}}{${den}}`; },
gen_TA8(tier) {
const xq = this._lyX('TA8', tier, 3); if (xq) return xq;
const T = 'TA8';
const L = (a, b) => this.poly([[a, 'x'], [b, '']]);
const Q = (a, p, q) => this.poly([[a, 'x^2'], [p, 'x'], [q, '']]);
const K = (c, e) => this._TA8_k(c, e);
const F = (s) => `$f'(x) = ${s}$`;
const F2 = (s) => `$f''(x) = ${s}$`;
const ex = (arg) => `e^{${arg}}`;
if (tier === 1) {
const fam = this.randInt(0, 4);
const a = this.randNonZero(-5, 5); const b = this.randNonZero(-7, 7);
const u = L(a, b);
if (fam === 0) {
const n = this.randInt(2, 5);
const P = (e) => this.pow(`(${u})`, e);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $(ax + b)^n$', 'Dériver $x \\mapsto g(ax + b)$',
`Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(K(n * a, P(n - 1))),
[F(K(n, P(n - 1))), F(K(n * a, P(n))), F(K(a, P(n - 1))), F(K((n - 1) * a, P(n - 1))), F(K(n * a * a, P(n - 1)))],
'Utilise $(u^n)\' = n u\' u^{n-1}$ avec $u(x) = ax + b$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${a}$.`,
`$f'(x) = ${n} \\times ${this.paren(a)} \\times ${P(n - 1)} = ${K(n * a, P(n - 1))}$.`),
[n * a, n - 1], `On écrit $f'(x) = k(${u})^{m}$ : saisir (k ; m).`);
}
if (fam === 1) {
const c = this.randChoice([1, 1, 2, 3, -2]);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $e^{ax + b}$', 'Dériver $x \\mapsto e^{u(x)}$',
`Soit $f(x) = ${K(c, ex(u))}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(K(c * a, ex(u))),
[F(K(c, ex(u))), F(K(c * b, ex(u))), F(`${K(c, `(${u})`)}${ex(L(a, b - 1))}`), F(K(c * a, ex(L(a, b - 1)))), F(K(c * a, ex('x')))],
'Utilise $(e^u)\' = u\' e^u$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${a}$.`,
`$f'(x) = ${c === 1 ? '' : `${this.paren(c)} \\times `}${this.paren(a)} \\times ${ex(u)} = ${K(c * a, ex(u))}$.`),
c * a, `On écrit $f'(x) = k${ex(u)}$ : saisir $k$.`);
}
if (fam === 2) {
const sq = `\\sqrt{${u}}`;
const ans = a % 2 === 0 ? this._TA8_fr(a, Math.abs(a / 2), sq) : this._TA8_fr(a, Math.abs(a), `2${sq}`);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $\\sqrt{ax + b}$', 'Dériver $x \\mapsto \\sqrt{u(x)}$',
`Soit $f(x) = ${sq}$, définie et dérivable sur l'intervalle où $${u} > 0$. Déterminer $f'(x)$.`,
F(ans),
[F(`\\frac{1}{2${sq}}`), F(this._TA8_fr(a, Math.abs(a), sq)), F(`${K(a, sq)}`), F(this._TA8_fr(-a, Math.abs(a), `2${sq}`)), F(`\\frac{${u}}{2${sq}}`)],
'Utilise $(\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}$.',
`Ici $u'(x) = ${a}$.`,
`$f'(x) = \\frac{u'(x)}{2\\sqrt{u(x)}}$ avec $u(x) = ${u}$ et $u'(x) = ${a}$, d'où $f'(x) = ${ans}$.`),
this._Tq(a, 2), `On écrit $f'(x) = \\frac{k}{${sq}}$ : saisir $k$ (entier ou fraction).`);
}
if (fam === 3) {
const ans = this._TA8_fr(-a, Math.abs(a), `(${u})^2`);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $\\frac{1}{ax + b}$', 'Dériver $x \\mapsto \\frac{1}{u(x)}$',
`Soit $f(x) = \\frac{1}{${u}}$, définie et dérivable sur un intervalle où $${u} \\neq 0$. Déterminer $f'(x)$.`,
F(ans),
[F(this._TA8_fr(a, Math.abs(a), `(${u})^2`)), F(`-\\frac{1}{(${u})^2}`), F(this._TA8_fr(-a, Math.abs(a), u)), F(`-\\frac{1}{${u}}`)],
'Utilise $\\left(\\frac{1}{u}\\right)\' = -\\frac{u\'}{u^2}$.',
`Ici $u'(x) = ${a}$.`,
`$f'(x) = -\\frac{u'(x)}{u(x)^2}$ avec $u(x) = ${u}$ et $u'(x) = ${a}$, d'où $f'(x) = ${ans}$.`),
-a, `On écrit $f'(x) = \\frac{k}{(${u})^2}$ : saisir $k$.`);
}
const ans = this._TA8_fr(a, Math.abs(a), u);
return this._Tx(this.makeMcq(T, 1, 'Dérivée de $\\ln(ax + b)$', 'Dériver $x \\mapsto \\ln(u(x))$',
`Soit $f(x) = \\ln(${u})$, définie et dérivable sur l'intervalle où $${u} > 0$. Déterminer $f'(x)$.`,
F(ans),
[F(`\\frac{1}{${u}}`), F(this._TA8_fr(-a, Math.abs(a), u)), F(this._TA8_fr(a, Math.abs(a), `(${u})^2`)), F(`${a}\\ln(${u})`)],
'Utilise $(\\ln u)\' = \\frac{u\'}{u}$.',
`Ici $u'(x) = ${a}$.`,
`$f'(x) = \\frac{u'(x)}{u(x)} = ${ans}$.`),
a, `On écrit $f'(x) = \\frac{k}{${u}}$ : saisir $k$.`);
}
if (tier === 2) {
const fam = this.randInt(0, 4);
if (fam === 0) {
const p = this.randNonZero(-6, 6); const q = this.randNonZero(-9, 9); const n = this.randInt(2, 4);
const u = Q(1, p, q); const du = L(2, p);
const P = (e) => this.pow(`(${u})`, e);
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $u^n$', 'Dériver une puissance d\'une fonction',
`Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(`${n}(${du})${P(n - 1)}`),
[F(`${n}${P(n - 1)}`), F(`(${du})${P(n - 1)}`), F(`${n}(${du})${P(n)}`), F(`${n}${this.pow(`(${du})`, n - 1)}`), F(`${n - 1}(${du})${P(n - 1)}`)],
'Utilise $(u^n)\' = n\\,u\'\\,u^{n-1}$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${du}$.`,
`$f'(x) = ${n} \\times (${du}) \\times ${P(n - 1)} = ${n}(${du})${P(n - 1)}$.`),
[2 * n, n * p, n - 1], `On écrit $f'(x) = (\\alpha x + \\beta)(${u})^{m}$ : saisir (α ; β ; m).`);
}
if (fam === 1) {
const a = this.randNonZero(-3, 3); const b = this.randNonZero(-5, 5);
const u = Q(a, b, 0); const du = L(2 * a, b);
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $e^{u}$', 'Dériver $x \\mapsto e^{u(x)}$',
`Soit $f(x) = ${ex(u)}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(`(${du})${ex(u)}`),
[F(ex(u)), F(`(${u})${ex(L(2 * a, b))}`), F(`(${L(a, b)})${ex(u)}`), F(`(${du})${ex(du)}`), F(`(${du})${ex(Q(a, b, -1))}`)],
'Utilise $(e^u)\' = u\'\\,e^u$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${du}$.`,
`$f'(x) = u'(x)e^{u(x)} = (${du})${ex(u)}$.`),
[2 * a, b], `On écrit $f'(x) = (\\alpha x + \\beta)${ex(u)}$ : saisir (α ; β).`);
}
if (fam === 2) {
const a = this.randInt(1, 4); const c = this.randInt(1, 9);
const u = Q(a, 0, c); const sq = `\\sqrt{${u}}`;
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $\\sqrt{u}$', 'Dériver $x \\mapsto \\sqrt{u(x)}$',
`Soit $f(x) = ${sq}$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(`\\frac{${this.coefStr(a, 'x')}}{${sq}}`),
[F(`\\frac{${this.coefStr(2 * a, 'x')}}{${sq}}`), F(`\\frac{1}{2${sq}}`), F(`\\frac{${this.coefStr(a, 'x')}}{2${sq}}`), F(`${this.coefStr(2 * a, 'x')}${sq}`), F(`\\frac{${this.coefStr(2 * a, 'x')}}{${u}}`)],
'Utilise $(\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}$.',
`Ici $u(x) = ${u} > 0$ et $u'(x) = ${this.coefStr(2 * a, 'x')}$.`,
`$f'(x) = \\frac{${this.coefStr(2 * a, 'x')}}{2${sq}} = \\frac{${this.coefStr(a, 'x')}}{${sq}}$.`),
a, `On écrit $f'(x) = \\frac{kx}{${sq}}$ : saisir $k$.`);
}
if (fam === 3) {
const a = this.randInt(1, 5); const c = this.randInt(1, 9);
const u = Q(a, 0, c);
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $\\ln(u)$', 'Dériver $x \\mapsto \\ln(u(x))$',
`Soit $f(x) = \\ln(${u})$ sur $\\mathbb{R}$. Déterminer $f'(x)$.`,
F(`\\frac{${this.coefStr(2 * a, 'x')}}{${u}}`),
[F(`\\frac{1}{${u}}`), F(`\\frac{${this.coefStr(a, 'x')}}{${u}}`), F(`\\frac{${this.coefStr(2 * a, 'x')}}{(${u})^2}`), F(`${this.coefStr(2 * a, 'x')}\\ln(${u})`)],
'Utilise $(\\ln u)\' = \\frac{u\'}{u}$, valable car $u > 0$.',
`Ici $u(x) = ${u}$ et $u'(x) = ${this.coefStr(2 * a, 'x')}$.`,
`$f'(x) = \\frac{u'(x)}{u(x)} = \\frac{${this.coefStr(2 * a, 'x')}}{${u}}$.`),
2 * a, `On écrit $f'(x) = \\frac{kx}{${u}}$ : saisir $k$.`);
}
const p = this.randNonZero(-6, 6); const qq = Math.floor(p * p / 4) + this.randInt(1, 8);
const u = Q(1, p, qq); const du = L(2, p);
return this._Tx(this.makeMcq(T, 2, 'Dérivée de $\\frac{1}{u}$', 'Dériver l\'inverse d\'une fonction',
`Soit $f(x) = \\frac{1}{${u}}$ sur $\\mathbb{R}$ (le dénominateur ne s'annule pas). Déterminer $f'(x)$.`,
F(`-\\frac{${du}}{(${u})^2}`),
[F(`\\frac{${du}}{(${u})^2}`), F(`-\\frac{1}{(${u})^2}`), F(`-\\frac{${du}}{${u}}`), F(`\\frac{1}{${du}}`)],
'Utilise $\\left(\\frac{1}{u}\\right)\' = -\\frac{u\'}{u^2}$.',
`Ici $u'(x) = ${du}$.`,
`$f'(x) = -\\frac{u'(x)}{u(x)^2} = -\\frac{${du}}{(${u})^2}$.`),
[-2, -p], `On écrit $f'(x) = \\frac{\\alpha x + \\beta}{(${u})^2}$ : saisir (α ; β).`);
}
if (tier === 3) {
const fam = this.randInt(0, 4);
if (fam === 0 || fam === 3) {
const a = this.randNonZero(-3, 3); const b = this.randNonZero(-5, 5); const n = this.randInt(3, 5);
const u = L(a, b);
const P = (e) => this.pow(`(${u})`, e);
if (fam === 0) {
return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $(ax + b)^n$', 'Calculer une dérivée seconde',
`Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Déterminer $f''(x)$.`,
F2(K(n * (n - 1) * a * a, P(n - 2))),
[F2(K(n * (n - 1), P(n - 2))), F2(K(n * a, P(n - 1))), F2(K(n * (n - 1) * a, P(n - 2))), F2(K(n * n * a * a, P(n - 2))), F2(K(n * (n - 1) * a * a, P(n - 1)))],
'Calcule d\'abord $f\'(x)$, puis dérive à nouveau.',
`$f'(x) = ${K(n * a, P(n - 1))}$.`,
`$f'(x) = ${K(n * a, P(n - 1))}$, puis $f''(x) = ${n * a} \\times ${n - 1} \\times ${this.paren(a)} \\times ${P(n - 2)} = ${K(n * (n - 1) * a * a, P(n - 2))}$.`),
[n * (n - 1) * a * a, n - 2], `On écrit $f''(x) = k(${u})^{m}$ : saisir (k ; m).`);
}
let x0; let w;
do { x0 = this.randInt(-3, 3); w = a * x0 + b; } while (Math.abs(w) > 3 || (n - 2 > 1 && w === 0));
const v = n * (n - 1) * a * a * w ** (n - 2);
const A = (val) => `$f''(${x0}) = ${val}$`;
return this.makeMcq(T, 3, 'Valeur d\'une dérivée seconde', 'Calculer $f\'\'(a)$',
`Soit $f(x) = (${u})^{${n}}$ sur $\\mathbb{R}$. Calculer $f''(${x0})$.`,
A(v),
[A(n * a * w ** (n - 1)), A(n * (n - 1) * w ** (n - 2)), A(n * (n - 1) * a * w ** (n - 2)), A(w ** n), A(-v)],
'Exprime $f\'\'(x)$, puis remplace $x$ par la valeur demandée.',
'Dérive deux fois avec $(u^n)\' = n\\,u\'\\,u^{n-1}$, où $u\'$ est constant.',
`$f'(x) = ${K(n * a, P(n - 1))}$ et $f''(x) = ${K(n * (n - 1) * a * a, P(n - 2))}$. En $x = ${x0}$ : $${a} \\times ${this.paren(x0)} ${this.formatSign(b)} = ${w}$, donc $f''(${x0}) = ${n * (n - 1) * a * a} \\times ${this.pow(this.paren(w), n - 2)} = ${v}$.`);
}
if (fam === 1) {
const a = this.randNonZero(-6, 6);
const e = ex(this.coefStr(a, 'x^2'));
const m = Math.abs(a) > 3 ? this.randChoice([1, -1]) : this.randChoice([1, 1, -1, 2, -2, 3, 4]), B = 2 * a * m;
return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $e^{ax^2}$', 'Dériver deux fois une composée',
`Soit $f(x) = ${this.coefStr(m, e)}$ sur $\\mathbb{R}$. Déterminer $f''(x)$.`,
F2(`(${this.poly([[2 * a * B, 'x^2'], [B, '']])})${e}`),
[F2(`${this.coefStr(B, 'x')}${e}`), F2(`(${this.poly([[2 * a * B, 'x^2'], [B, 'x']])})${e}`), F2(`(${this.poly([[a * B, 'x^2'], [B, '']])})${e}`), F2(`${this.coefStr(2 * a * B, 'x^2')}${e}`), F2(`(${this.poly([[2 * a * B, 'x^2'], [-B, '']])})${e}`)],
'Calcule $f\'(x)$ avec $(e^u)\' = u\'e^u$, puis dérive le produit obtenu.',
`$f'(x) = ${this.coefStr(B, 'x')}${e}$.`,
`$f'(x) = ${this.coefStr(B, 'x')}${e}$. Avec $(uv)' = u'v + uv'$ : $f''(x) = ${K(B, e)} + ${B < 0 ? `(${this.coefStr(B, 'x')})` : this.coefStr(B, 'x')} \\times ${a < 0 ? `(${this.coefStr(2 * a, 'x')})` : this.coefStr(2 * a, 'x')}${e} = (${this.poly([[2 * a * B, 'x^2'], [B, '']])})${e}$.`),
[2 * a * B, 0, B], `On écrit $f''(x) = (\\alpha x^2 + \\beta x + \\gamma)${e}$ : saisir (α ; β ; γ).`);
}
if (fam === 2) {
const m = this.randChoice([1, 1, -1, 2, -2, 3, 4, 5]);
const k = this.randNonZero(-7, 7);
const e = ex(this.coefStr(k, 'x'));
return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $xe^{kx}$', 'Dériver deux fois un produit avec une composée',
`Soit $f(x) = ${this.coefStr(m, 'x')}${e}$ sur $\\mathbb{R}$. Déterminer $f''(x)$.`,
F2(`(${this.poly([[m * k * k, 'x'], [2 * m * k, '']])})${e}`),
[F2(`(${this.poly([[m * k, 'x'], [m, '']])})${e}`), F2(`(${this.poly([[m * k * k, 'x'], [m * k, '']])})${e}`), F2(`${this.coefStr(m * k * k, 'x')}${e}`), F2(`(${this.poly([[m * k * k, 'x'], [2 * m, '']])})${e}`), F2(`(${this.poly([[m * k, 'x'], [2 * m * k, '']])})${e}`)],
`Dérive le produit $${m === 1 ? 'x' : m === -1 ? '(-x)' : `${m}x`} \\times e^{kx}$ en utilisant $(e^{kx})' = ke^{kx}$.`,
`$f'(x) = (${this.poly([[m * k, 'x'], [m, '']])})${e}$.`,
`$f'(x) = ${K(m, e)} ${m * k > 0 ? '+' : '-'} ${this.coefStr(Math.abs(m * k), 'x')}${e} = (${this.poly([[m * k, 'x'], [m, '']])})${e}$, puis $f''(x) = ${K(m * k, e)} ${k > 0 ? '+' : '-'} ${K(Math.abs(k), `(${this.poly([[m * k, 'x'], [m, '']])})`)}${e} = (${this.poly([[m * k * k, 'x'], [2 * m * k, '']])})${e}$.`),
[m * k * k, 2 * m * k], `On écrit $f''(x) = (\\alpha x + \\beta)${e}$ : saisir (α ; β).`);
}
const a = this.randInt(1, 4); const b = this.randNonZero(-6, 6);
const u = L(a, b); const sq = `\\sqrt{${u}}`;
const ans = a % 2 === 0 ? `-\\frac{${a * a / 4}}{(${u})${sq}}` : `-\\frac{${a * a}}{4(${u})${sq}}`;
const d1 = a % 2 === 0 ? `\\frac{${a / 2}}{${sq}}` : `\\frac{${a}}{2${sq}}`;
return this._Tx(this.makeMcq(T, 3, 'Dérivée seconde de $\\sqrt{ax + b}$', 'Dériver deux fois une racine composée',
`Soit $f(x) = ${sq}$, définie sur l'intervalle où $${u} > 0$. Déterminer $f''(x)$.`,
F2(ans),
[F2(a % 2 === 0 ? `\\frac{${a * a / 4}}{(${u})${sq}}` : `\\frac{${a * a}}{4(${u})${sq}}`), F2(`-\\frac{${a}}{(${u})${sq}}`), F2(`-\\frac{${a * a}}{2${sq}}`), F2(`-\\frac{1}{4(${u})${sq}}`), F2(`-\\frac{${a * a}}{2(${u})${sq}}`)],
`On a $f'(x) = ${d1}$ : dérive cette expression de la forme $\\frac{k}{\\sqrt{u}}$.`,
'$\\left(\\frac{1}{\\sqrt{u}}\\right)\' = -\\frac{u\'}{2u\\sqrt{u}}$.',
`$f'(x) = ${d1}$, puis $f''(x) = ${a % 2 === 0 ? (a === 2 ? '' : `${a / 2} \\times `) : `\\frac{${a}}{2} \\times `}\\left(-\\frac{${a}}{2(${u})${sq}}\\right) = ${ans}$.`),
this._Tq(-a * a, 4), `On écrit $f''(x) = \\frac{k}{(${u})${sq}}$ : saisir $k$ (entier ou fraction).`);
}
const fam = this.randInt(0, 3);
if (fam === 0) {
const a = this.randChoice([-3, -2, -1, 1, 2, 3, 4, 5]); const s = this.randInt(1, 5); const x0 = this.randInt(-4, 6);
const b = s * s - a * x0;
if (b === 0) return this.gen_TA8(4);
const u = L(a, b);
const m = this.frac(a, 2 * s); const p = this.frac(2 * s * s - a * x0, 2 * s);
const y = (mm, pp) => `$y = ${this.poly([[mm, 'x'], [pp, '']])}$`;
return this._Tx(this.makeMcq(T, 4, 'Tangente à la courbe d\'une racine composée', 'Utiliser $(\\sqrt{u})\'$ pour une équation de tangente',
`Soit $f(x) = \\sqrt{${u}}$. Déterminer l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $${x0}$.`,
y(m, p),
[y(this.frac(a, s), this.frac(s * s - a * x0, s)), y(m, String(s)), y(this.frac(1, 2 * s), this.frac(2 * s * s - x0, 2 * s)), y(this.frac(a, 2 * s), this.frac(2 * s * s + a * x0, 2 * s))],
'La tangente en $a$ a pour équation $y = f\'(a)(x - a) + f(a)$.',
`$f(${x0}) = \\sqrt{${s * s}} = ${s}$ et $f'(x) = \\frac{${a}}{2\\sqrt{${u}}}$.`,
`$f(${x0}) = ${s}$ et $f'(${x0}) = \\frac{${a}}{2 \\times ${s}} = ${m}$. Donc $y = ${m === '1' ? '' : m === '-1' ? '-' : m}${x0 === 0 ? 'x' : `(x ${this.formatSign(-x0)})`} + ${s}$, soit ${y(m, p)}.`),
this._xeq([a, 2 * s], [2 * s * s - a * x0, 2 * s]), this._XDROITE, null, 'equationDroite');
}
if (fam === 1) {
const a = this.randNonZero(-4, 4); const x0 = this.randNonZero(-4, 4);
const b = -a * x0;
const u = L(a, b);
const y = (mm, pp) => `$y = ${this.poly([[mm, 'x'], [pp, '']])}$`;
return this._Tx(this.makeMcq(T, 4, 'Tangente à la courbe de $e^{ax + b}$', 'Utiliser $(e^u)\'$ pour une équation de tangente',
`Soit $f(x) = ${ex(u)}$. Déterminer l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $${x0}$.`,
y(a, 1 - a * x0),
[y(a, 1), y(1, 1 - x0), y(a, 1 + a * x0), y(a, -a * x0), y(-a, 1 + a * x0)],
`Il faut $f(${x0})$ et $f'(${x0})$, puis l'équation $y = f'(${x0})(x ${this.formatSign(-x0)}) + f(${x0})$.`,
`$${a} \\times ${this.paren(x0)} ${this.formatSign(b)} = 0$, donc $f(${x0}) = e^0 = 1$.`,
`$f'(x) = ${K(a, ex(u))}$, donc $f'(${x0}) = ${a}$ et $f(${x0}) = 1$. La tangente : $y = ${K(a, `(x ${this.formatSign(-x0)})`)} + 1$, soit ${y(a, 1 - a * x0)}.`),
this._xeq(a, 1 - a * x0), this._XDROITE, null, 'equationDroite');
}
if (fam === 2) {
const p = this.randNonZero(-8, 8);
const form = this.randInt(0, 3);
let f; let up;
if (form === 0) { f = ex(Q(1, p, 0)); up = true; } else if (form === 1) { f = ex(Q(-1, p, 0)); up = false; } else {
const q = Math.floor(p * p / 4) + this.randInt(1, 6);
f = form === 2 ? `\\ln(${Q(1, p, q)})` : `\\sqrt{${Q(1, p, q)}}`; up = true;
}
const c = up ? this.frac(-p, 2) : this.frac(p, 2);
const mc = up ? this.frac(p, 2) : this.frac(-p, 2);
const R = (v) => `$[${v} ; +\\infty[$`; const Lf = (v) => `$]-\\infty ; ${v}]$`;
const ans = up ? R(c) : Lf(c);
const du = up ? L(2, p) : L(-2, p);
return this.makeMcq(T, 4, 'Variations d\'une fonction composée', 'Étudier le signe de la dérivée d\'une composée',
`Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${f}$. Sur quel intervalle, le plus étendu possible, $f$ est-elle croissante ?`,
ans,
[up ? Lf(c) : R(c), R(mc), Lf(mc), '$\\mathbb{R}$'],
'Dérive la composée, puis étudie le signe de $f\'(x)$ : seul le facteur $u\'(x)$ peut changer de signe.',
`Le signe de $f'(x)$ est celui de $${du}$.`,
`$f'(x)$ est le produit de $${du}$ par un facteur strictement positif. Or $${du} \\ge 0 \\iff x ${up ? '\\ge' : '\\le'} ${c}$. Donc $f$ est croissante sur ${ans}.`);
}
const a = this.randNonZero(-3, 3); const b = this.randNonZero(-9, 9); const c = this.randInt(-9, 9); const d = this.randInt(-9, 9);
const f = this.poly([[a, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']]);
const f2 = this.poly([[6 * a, 'x'], [2 * b, '']]);
const x0 = this.frac(-b, 3 * a);
const R = (v) => `$[${v} ; +\\infty[$`; const Lf = (v) => `$]-\\infty ; ${v}]$`;
const ans = a > 0 ? R(x0) : Lf(x0);
return this.makeMcq(T, 4, 'Dérivée seconde et variations de $f\'$', 'Lire les variations de $f\'$ sur le signe de $f\'\'$',
`Soit $f(x) = ${f}$ sur $\\mathbb{R}$. Sur quel intervalle, le plus étendu possible, la fonction dérivée $f'$ est-elle croissante ?`,
ans,
[a > 0 ? Lf(x0) : R(x0), R(this.frac(b, 3 * a)), Lf(this.frac(b, 3 * a)), R(this.frac(-b, a)), '$\\mathbb{R}$'],
'$f\'\'$ est la dérivée de $f\'$ : $f\'$ est croissante là où $f\'\' \\ge 0$.',
`$f'(x) = ${this.poly([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']])}$ et $f''(x) = ${f2}$.`,
`$f''(x) = ${f2} \\ge 0 \\iff x ${a > 0 ? '\\ge' : '\\le'} ${x0}$. Donc $f'$ est croissante sur ${ans} (on dit que $f$ y est convexe).`);
},
_xTA3expl(tier) {
const v = this.randInt(0, 2);
const a = this.randNonZero(-9, 9); const b = this.randNonZero(-6, 6); const c = this.randNonZero(-5, 5);
const k = this.randInt(1, 3);
const sg = (x) => (x < 0 ? '-' : '+');
const ce = (x, e) => `${Math.abs(x) === 1 ? '' : Math.abs(x)}e^{${e}}`;
const xk = k === 1 ? 'x' : `x^${k}`;
let f; let lim; let dom; let ans; let h2; let sol;
if (v === 0) {
f = `${a} ${sg(b)} \\frac{${Math.abs(b)}}{${xk}} ${sg(c)} ${ce(c, '-x')}`; lim = '+\\infty'; dom = ']0 ; +\\infty['; ans = a;
h2 = `Quand $x \\to +\\infty$, $\\frac{${Math.abs(b)}}{${xk}} \\to 0$ et $e^{-x} \\to 0$.`;
sol = `En $+\\infty$, $\\frac{${Math.abs(b)}}{${xk}} \\to 0$ et $e^{-x} = \\frac{1}{e^x} \\to 0$. Par somme, $\\lim\\limits_{x \\to +\\infty} f(x) = ${a}$.`;
} else if (v === 1) {
f = `${c < 0 ? '-' : ''}${ce(c, 'x')} ${sg(a)} ${Math.abs(a)} ${sg(-b)} \\frac{${Math.abs(b)}}{${xk}}`; lim = '-\\infty'; dom = ']-\\infty ; 0['; ans = a;
h2 = `Quand $x \\to -\\infty$, $e^{x} \\to 0$ et $\\frac{${Math.abs(b)}}{${xk}} \\to 0$.`;
sol = `En $-\\infty$, $e^{x} \\to 0$ et $\\frac{${Math.abs(b)}}{${xk}} \\to 0$. Par somme, $\\lim\\limits_{x \\to -\\infty} f(x) = ${a}$.`;
} else {
f = `\\left(${b} ${sg(c)} ${ce(c, '-x')}\\right)\\left(${a} ${sg(k)} \\frac{${k}}{x}\\right)`; lim = '+\\infty'; dom = ']0 ; +\\infty['; ans = a * b;
h2 = 'Détermine séparément la limite de chacun des deux facteurs.';
sol = `En $+\\infty$, $${b} ${sg(c)} ${ce(c, '-x')} \\to ${b}$ et $${a} + \\frac{${k}}{x} \\to ${a}$. Par produit, $\\lim\\limits_{x \\to +\\infty} f(x) = ${this.paren(b)} \\times ${this.paren(a)} = ${a * b}$.`;
}
return this.makeExact('TA3', tier, 'Limite avec l\'exponentielle et la fonction inverse',
'Utiliser les limites de référence de l\'exponentielle et de la fonction inverse',
`Soit $f$ la fonction définie sur $${dom}$ par $f(x) = ${f}$. Déterminer $\\lim\\limits_{x \\to ${lim}} f(x)$.`,
String(ans),
'Utilise les limites de référence : $\\frac{1}{x^k} \\to 0$ en $\\pm\\infty$, $e^{-x} \\to 0$ en $+\\infty$ et $e^{x} \\to 0$ en $-\\infty$, puis les opérations sur les limites.',
h2, sol, { instruction: this._XQ });
},
_xTA3qexp(tier) {
let a; let b; const c = this.randInt(1, 5); const d = this.randInt(1, 6);
do { a = this.randNonZero(-6, 6); b = this.randNonZero(-6, 6); } while (a * d === b * c);
const plus = Math.random() < 0.5;
const num = this.poly([[a, 'e^{x}'], [b, '']]); const den = this.poly([[c, 'e^{x}'], [d, '']]);
const L = plus ? this.frac(a, c) : this.frac(b, d);
return this.makeExact('TA3', tier, 'Limite d\'un quotient d\'exponentielles',
'Lever une indétermination avec l\'exponentielle',
`Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = \\frac{${num}}{${den}}$. Déterminer $\\lim\\limits_{x \\to ${plus ? '+' : '-'}\\infty} f(x)$.`,
plus ? this._Tq(a, c) : this._Tq(b, d),
'En $+\\infty$, factorise par $e^{x}$ au numérateur et au dénominateur ; en $-\\infty$, utilise $\\lim\\limits_{x \\to -\\infty} e^{x} = 0$.',
plus ? `Pour tout réel $x$, $f(x) = \\frac{${this.poly([[a, ''], [b, 'e^{-x}']])}}{${this.poly([[c, ''], [d, 'e^{-x}']])}}$.` : 'Quand $x \\to -\\infty$, chaque terme en $e^{x}$ tend vers $0$.',
plus
? `En divisant numérateur et dénominateur par $e^{x} > 0$ : $f(x) = \\frac{${this.poly([[a, ''], [b, 'e^{-x}']])}}{${this.poly([[c, ''], [d, 'e^{-x}']])}}$. Comme $e^{-x} \\to 0$ en $+\\infty$, $\\lim\\limits_{x \\to +\\infty} f(x) = ${L}$.`
: `Comme $e^{x} \\to 0$ en $-\\infty$, le numérateur tend vers $${b}$ et le dénominateur vers $${d}$, donc $\\lim\\limits_{x \\to -\\infty} f(x) = ${L}$.`,
{ instruction: this._XQ });
},
_xTA4cub(tier) {
const k = this.randChoice([-2, -1, 1, 2, 3]); const x0 = this.randNonZero(-3, 3);
const b = this.randInt(-6, 6); const c = this.randInt(-9, 9);
const a = -3 * k * x0;
return this.makeExact('TA4', tier, 'Cubique de point d\'inflexion donné',
'Utiliser la dérivée seconde pour placer un point d\'inflexion',
`Soit $a$ un réel et $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${this.poly([[k, 'x^3'], [1, 'ax^2'], [b, 'x'], [c, '']])}$. Déterminer $a$ pour que la courbe de $f$ admette un point d'inflexion d'abscisse $${x0}$.`,
String(a),
'Pour une fonction polynôme de degré 3, le point d\'inflexion est atteint là où $f\'\'$ s\'annule (en changeant de signe).',
`$f''(x) = ${this.poly([[6 * k, 'x'], [2, 'a']])}$.`,
`$f'(x) = ${this.poly([[3 * k, 'x^2'], [2, 'ax'], [b, '']])}$ et $f''(x) = ${this.poly([[6 * k, 'x'], [2, 'a']])}$, fonction affine qui s'annule en changeant de signe. $f''(${x0}) = 0 \\iff ${6 * k * x0} + 2a = 0 \\iff a = ${a}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_xTA4conv4(tier) {
const a = this.randNonZero(-4, 4); const c = this.randInt(-5, 5);
return this.makeExact('TA4', tier, 'Condition de convexité d\'un polynôme de degré 4',
'Étudier le signe de la dérivée seconde avec un discriminant',
`Soit $b$ un réel et $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${this.poly([[1, 'x^4'], [a, 'x^3'], [1, 'bx^2'], [c, 'x']])}$. Quelle est la plus petite valeur de $b$ pour laquelle $f$ est convexe sur $\\mathbb{R}$ ?`,
this._Tq(3 * a * a, 8),
'$f$ est convexe sur $\\mathbb{R}$ si et seulement si $f\'\'(x) \\ge 0$ pour tout réel $x$ : étudie le signe du trinôme $f\'\'$.',
`$f''(x) = ${this.poly([[12, 'x^2'], [6 * a, 'x'], [2, 'b']])}$ ; un trinôme de coefficient dominant positif est positif sur $\\mathbb{R}$ si et seulement si son discriminant est négatif ou nul.`,
`$f''(x) = ${this.poly([[12, 'x^2'], [6 * a, 'x'], [2, 'b']])}$ a pour discriminant $\\Delta = ${36 * a * a} - 96b$. $f$ est convexe sur $\\mathbb{R}$ si et seulement si $\\Delta \\le 0$, soit $b \\ge ${this.frac(36 * a * a, 96)}$. Pour $b = ${this.frac(3 * a * a, 8)}$, $f''(x) = 12\\left(x ${a < 0 ? '-' : '+'} ${this.frac(Math.abs(a), 4)}\\right)^2 \\ge 0$ : la plus petite valeur est $${this.frac(3 * a * a, 8)}$.`,
{ instruction: this._XQ });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA4: { 1: ['_xTA4gf', '_xTA4gs1'], 2: ['_xTA4gd1p', '_xTA4gs2', '_xTA4cub'], 3: ['_xTA4gd1c', '_xTA4gtab'], 4: ['_xTA4gs3', '_xTA4gtab', '_xTA4conv4'] },
TA3: { 1: ['_xTA3expl'], 3: ['_xTA3qexp'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const D = (x, d = 4) => U.dec(x, d);
function Q(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
const q = U.makeMcq(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol);
if (exact === null) q.keepMcq = true;
else if (exact !== undefined) {
q.exactAnswer = exact;
if (instruction) q.exactInstruction = instruction;
}
return U.applyExactPolicy(q, tier);
}
const DEDICATED = {
'veto-04'(t, id) { return veto04Dedie(t, id); }
};
function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
function fracTex(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `\\dfrac{${p / g}}{${q / g}}`; }
function majorationParEgalite(t, id) {
const n = pick([2, 3]);
const a = R(-4, 2), b = a + R(1, 4);
const m = Math.max(Math.abs(a), Math.abs(b));
const M = n === 2 ? 2 * m : 3 * m * m;
const Mv = (v) => `$M = ${v}$`;
const fp = n === 2 ? '2x' : '3x^{2}';
return Q(id, t, 'Majoration par l\'égalité des accroissements finis', 'Rétablir une majoration à partir de l\'égalité des accroissements finis',
`Soit $f(x) = x^{${n}}$ sur $I = [${a} ; ${b}]$. Pour $x \\neq y$ dans $I$, l'égalité des accroissements finis fournit un réel $c$ entre $x$ et $y$ tel que $f(x) - f(y) = f'(c)(x - y)$. Quelle est la plus petite constante $M$ telle que $|f'(c)| \\leq M$ pour tout $c \\in I$ ?`,
Mv(M),
[Mv(n === 2 ? 2 * Math.min(Math.abs(a), Math.abs(b)) + 1 : 3 * Math.min(a * a, b * b) + 1), Mv(Math.abs(b ** n - a ** n)), Mv(n * m), Mv(M + n), Mv(m ** n)],
`$f'(x) = ${fp}$ : cherche le maximum de $|f'|$ sur $[${a} ; ${b}]$.`,
`$|f'|$ est maximal à l'extrémité de plus grande valeur absolue, ici $${Math.abs(a) >= Math.abs(b) ? a : b}$.`,
`$f'(x) = ${fp}$, donc le maximum de $|f'|$ sur $I$ vaut $${n === 2 ? `2 \\times ${m}` : `3 \\times ${m}^{2}`} = ${M}$. Pour $x \\neq y$ dans $I$, le réel $c$ de l'égalité, situé entre $x$ et $y$, appartient à $I$, donc $|f(x) - f(y)| = |f'(c)|\\,|x - y| \\leq ${M}\\,|x - y|$ : la majoration est rétablie à partir de l'égalité.`,
String(M));
}
function remplacer(q, de, vers) {
['statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { if (typeof q[k] === 'string') q[k] = q[k].replace(de, vers); });
['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map((o) => (typeof o === 'string' ? o.replace(de, vers) : o)); });
const conv = (x) => (typeof x === 'string' ? x.replace(de, vers) : x);
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: conv(x.a), m: conv(x.m) }));
return q;
}
const RETOUCHES = {};
function sansChi(q) {
const DET = '\\det(A - \\lambda I_2)';
const enLambda = (c) => c.replace(/(\\[A-Za-z]+)|X(?![A-Za-z])/g, (m, cmd) => (cmd ? m : '\\lambda '));
const math = (s) => s.replace(/\$([^$]*)\$/g, (m, c) => {
if (/^X\^2[^$]*= 0$/.test(c)) return `$${enLambda(c)}$`;
if (!/\\chi_A/.test(c) || c === '\\chi_A') return m;
const r = enLambda(c.replace(/\\chi_A\(X\) = \\det\(XI_2 - A\)/g, DET).replace(/\\chi_A\(X\)/g, DET));
return `$${r}$`;
});
const texte = (s) => (typeof s !== 'string' ? s : math(s)
.replace(/\$\\chi_A\$/g, `le polynôme $${DET}$`)
.replace(/Polynôme caractéristique/g, `Polynôme $${DET}$`)
.replace(/le polynôme caractéristique/g, `le polynôme $${DET}$`)
.replace(/polynôme caractéristique/g, `polynôme $${DET}$`)
.replace(/ de le polynôme /g, ' du polynôme '));
const message = (m) => {
if (typeof m !== 'string') return m;
const r = texte(m.replace('développer $\\det(XI_2 - A)$, où les coefficients diagonaux deviennent $X - a_{11}$ et $X - a_{22}$', `développer $${DET}$, où les coefficients diagonaux deviennent $a_{11} - \\lambda$ et $a_{22} - \\lambda$`)
.replace('dans $\\det(XI_2 - A)$, les coefficients diagonaux de $A$ sont retranchés de $X$', 'le terme en $\\lambda$ vient du produit $(a_{11} - \\lambda)(a_{22} - \\lambda)$')
.replace('$c = \\chi_A(0) = \\det(-A)$, et la matrice est de taille $2$', 'c\'est la valeur du polynôme pour $\\lambda = 0$')
.replace('le terme constant du polynôme caractéristique est $\\det(-A)$, pour une matrice de taille $2$', 'c\'est la valeur du polynôme pour $\\lambda = 0$')
.replace(/(à|avec|sont) la trace(?![a-z])/g, '$1 la somme des coefficients diagonaux'));
return /\\operatorname\{tr\}|\\mathrm\{Tr\}/.test(r) ? `${r} Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.` : r;
};
['title', 'skill', 'statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { q[k] = texte(q[k]); });
['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map(texte); });
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: texte(x.a), m: message(x.m) }));
remplacer(q, '(trace et déterminant)', `: ce sont les racines du polynôme $${DET}$`);
remplacer(q, /\\operatorname\{tr\}/g, '\\mathrm{Tr}');
['hint1', 'hint2'].filter((k) => /\\mathrm\{Tr\}/.test(q[k])).slice(0, 1).forEach((k) => { q[k] += ' Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.'; });
if (!/\\det\(A - \\lambda I_2\)/.test(q.statement)) q.statement = `On rappelle que $\\lambda$ est valeur propre de $A$ si et seulement si $${DET} = 0$.\n` + q.statement;
return q;
}
if (RETOUCHES['veto-09']) ['Polynôme caractéristique d\'une matrice 2x2', 'Polynôme caractéristique d\'une matrice 2×2', 'Valeurs propres d\'une matrice 2×2',
'Valeurs propres d\'une matrice 2x2', 'Spectre d\'un polynôme en A',
'Critère de diagonalisabilité'].forEach((t) => { RETOUCHES['veto-09'][t] = sansChi; });
function fracS(p, q) { return p < 0 ? `-${fracTex(-p, q)}` : fracTex(p, q); }
function pow10Tex(n) {
if (n < 0) return `0{,}${'0'.repeat(-n - 1)}1`;
const s = '1' + '0'.repeat(n);
return s.length >= 5 ? s.replace(/\B(?=(\d{3})+$)/g, '\\,') : s;
}
function veto04Dedie(t, id) {
const fam = t === 3 ? 'parite' : pick(['parite', 'log10']);
if (fam === 'parite') {
const k = R(2, 5), m = R(1, 6), c = R(1, 9);
const Rr = '\\mathbb{R}';
const CAS1 = [
[`${k}x^{4} - ${m}x^{2} + ${c}`, Rr, 'paire', '$(-x)^{4} = x^{4}$ et $(-x)^{2} = x^{2}$.', `$f(-x) = ${k}(-x)^{4} - ${m}(-x)^{2} + ${c} = ${k}x^{4} - ${m}x^{2} + ${c} = f(x)$.`],
[`${k}x^{3} - ${m}x`, Rr, 'impaire', '$(-x)^{3} = -x^{3}$.', `$f(-x) = ${k}(-x)^{3} - ${m}(-x) = -${k}x^{3} + ${m}x = -f(x)$.`],
[`x^{3} + ${k}x^{2}`, Rr, 'ni', 'Calcule $f(1)$ et $f(-1)$.', `$f(1) = ${1 + k}$ et $f(-1) = ${k - 1}$ : $f(-1) \\neq f(1)$ et $f(-1) \\neq -f(1) = ${-1 - k}$.`],
[`e^{${k}x}`, Rr, 'ni', 'Calcule $f(1)$ et $f(-1)$, et pense au signe de l\'exponentielle.', `$f(-1) = e^{-${k}} \\neq e^{${k}} = f(1)$, et $f(-1) > 0 > -f(1)$, donc $f(-1) \\neq -f(1)$.`],
[`\\cos(${k}x) + x^{2}`, Rr, 'paire', '$\\cos$ est paire.', `$f(-x) = \\cos(-${k}x) + (-x)^{2} = \\cos(${k}x) + x^{2} = f(x)$.`],
['x^{2}\\sin x', Rr, 'impaire', '$\\sin$ est impaire.', '$f(-x) = (-x)^{2}\\sin(-x) = -x^{2}\\sin x = -f(x)$.'],
[`\\dfrac{x}{x^{2} + ${k}}`, Rr, 'impaire', `$(-x)^{2} + ${k} = x^{2} + ${k}$.`, `$f(-x) = \\dfrac{-x}{(-x)^{2} + ${k}} = -\\dfrac{x}{x^{2} + ${k}} = -f(x)$.`],
[`|x| - ${k}`, Rr, 'paire', '$|-x| = |x|$.', `$f(-x) = |-x| - ${k} = |x| - ${k} = f(x)$.`],
['\\sqrt{x}', '[0 ; +\\infty[', 'ni', 'L\'ensemble de définition est-il symétrique par rapport à $0$ ?', '$1$ appartient à l\'ensemble de définition mais pas $-1$ : $[0 ; +\\infty[$ n\'est pas symétrique par rapport à $0$, donc la question de la parité ne se pose pas.'],
[`(x - ${k})^{2}`, Rr, 'ni', `Calcule $f(${k})$ et $f(-${k})$.`, `$f(${k}) = 0$ et $f(-${k}) = ${4 * k * k}$ : $f(-${k}) \\neq f(${k})$ et $f(-${k}) \\neq -f(${k}) = 0$.`]
];
const CAS2 = [
[`xe^{-${k}x^{2}}`, Rr, 'impaire', '$(-x)^{2} = x^{2}$.', `$f(-x) = (-x)e^{-${k}(-x)^{2}} = -xe^{-${k}x^{2}} = -f(x)$.`],
[`e^{-${k}x^{2}}`, Rr, 'paire', '$(-x)^{2} = x^{2}$.', `$f(-x) = e^{-${k}(-x)^{2}} = e^{-${k}x^{2}} = f(x)$.`],
[`\\ln(1 + ${k}x^{2})`, Rr, 'paire', '$(-x)^{2} = x^{2}$.', `$f(-x) = \\ln(1 + ${k}(-x)^{2}) = \\ln(1 + ${k}x^{2}) = f(x)$.`],
['x|x|', Rr, 'impaire', '$|-x| = |x|$.', '$f(-x) = (-x)|-x| = -x|x| = -f(x)$.'],
[`\\dfrac{1}{x - ${k}}`, `\\mathbb{R} \\setminus \\{${k}\\}`, 'ni', 'L\'ensemble de définition est-il symétrique par rapport à $0$ ?', `$-${k}$ appartient à l'ensemble de définition mais pas $${k}$ : il n'est pas symétrique par rapport à $0$.`],
[`x^{3} + ${k}`, Rr, 'ni', 'Calcule $f(0)$, puis compare $f(1)$ et $f(-1)$.', `Une fonction impaire définie en $0$ vérifie $f(0) = -f(0)$, soit $f(0) = 0$ ; or $f(0) = ${k}$. De plus $f(1) = ${1 + k} \\neq ${k - 1} = f(-1)$.`]
];
const CAS3 = [
[`\\ln\\left(\\dfrac{${k} + x}{${k} - x}\\right)`, `]-${k} ; ${k}[`, 'impaire', '$\\ln\\dfrac{1}{u} = -\\ln u$.', `$]-${k} ; ${k}[$ est symétrique par rapport à $0$ et $f(-x) = \\ln\\left(\\dfrac{${k} - x}{${k} + x}\\right) = -\\ln\\left(\\dfrac{${k} + x}{${k} - x}\\right) = -f(x)$.`],
[`e^{${k}x} - e^{-${k}x}`, Rr, 'impaire', 'Calcule $f(-x)$ en remplaçant $x$ par $-x$ dans chaque exponentielle.', `$f(-x) = e^{-${k}x} - e^{${k}x} = -\\left(e^{${k}x} - e^{-${k}x}\\right) = -f(x)$.`],
[`e^{${k}x} + e^{-${k}x}`, Rr, 'paire', 'Calcule $f(-x)$ en remplaçant $x$ par $-x$ dans chaque exponentielle.', `$f(-x) = e^{-${k}x} + e^{${k}x} = f(x)$.`],
['\\cos^{2} x + \\sin^{2} x - 1', Rr, 'les2', 'Simplifie l\'expression de $f(x)$.', '$\\cos^{2} x + \\sin^{2} x = 1$, donc $f$ est la fonction nulle : $f(-x) = 0 = f(x)$ et $f(-x) = 0 = -f(x)$.'],
[`x\\sin(${k}x)`, Rr, 'paire', '$\\sin$ est impaire.', `$f(-x) = (-x)\\sin(-${k}x) = (-x)(-\\sin(${k}x)) = x\\sin(${k}x) = f(x)$.`],
['\\ln|x|', '\\mathbb{R}^{*}', 'paire', '$|-x| = |x|$.', '$\\mathbb{R}^{*}$ est symétrique par rapport à $0$ et $f(-x) = \\ln|-x| = \\ln|x| = f(x)$.']
];
const pool = t === 1 ? CAS1 : t === 2 ? CAS1.concat(CAS2) : CAS2.concat(CAS3);
const [expr, dom, nat, h2, calc] = pick(pool);
const NAT = { paire: 'Paire', impaire: 'Impaire', ni: 'Ni paire ni impaire', les2: 'À la fois paire et impaire' };
const concl = { paire: '$f$ est paire : sa courbe est symétrique par rapport à l\'axe des ordonnées.', impaire: '$f$ est impaire : sa courbe est symétrique par rapport à l\'origine.', ni: '$f$ n\'est ni paire ni impaire.', les2: '$f$ est à la fois paire et impaire (c\'est la seule fonction définie sur $\\mathbb{R}$ dans ce cas).' };
const symDom = dom === Rr ? 'L\'ensemble de définition $\\mathbb{R}$ est symétrique par rapport à $0$. ' : '';
return Q(id, t, 'Parité d\'une fonction', 'Étudier la parité d\'une fonction',
`Soit $f$ la fonction définie sur $${dom}$ par $f(x) = ${expr}$. La fonction $f$ est :`,
NAT[nat], Object.keys(NAT).filter((x) => x !== nat).map((x) => NAT[x]),
'Vérifie d\'abord que l\'ensemble de définition est symétrique par rapport à $0$, puis calcule $f(-x)$ et compare-le à $f(x)$ et à $-f(x)$.',
h2, `${symDom}${calc}\nAinsi ${concl[nat]}`, null);
}
const v = pick(t === 1 ? ['produit', 'pH', 'equation'] : ['produit', 'racine', 'pH', 'equation', 'log2']);
const H1 = 'Utilise $\\log(xy) = \\log x + \\log y$ et $\\log 10^{n} = n$ pour tout entier $n$.';
if (v === 'produit') {
let m, n;
do { m = R(-3, 5); n = R(-3, 4); } while (m === 0 || n === 0 || m === n);
const quot = Math.random() < 0.5, r = quot ? m - n : m + n;
const expr = quot ? `\\log\\left(\\dfrac{${pow10Tex(m)}}{${pow10Tex(n)}}\\right)` : `\\log(${pow10Tex(m)} \\times ${pow10Tex(n)})`;
return Q(id, t, 'Calcul avec le logarithme décimal', 'Calculer avec le logarithme décimal',
`Calculer $${expr}$.`,
`$${r}$`, [`$${quot ? m + n : m - n}$`, `$${m * n}$`, `$${-r}$`, `$${r + 1}$`],
quot ? 'Utilise $\\log\\dfrac{x}{y} = \\log x - \\log y$ et $\\log 10^{n} = n$ pour tout entier $n$.' : H1,
`$${pow10Tex(m)} = 10^{${m}}$ et $${pow10Tex(n)} = 10^{${n}}$.`,
`$${pow10Tex(m)} = 10^{${m}}$ et $${pow10Tex(n)} = 10^{${n}}$, donc $${expr} = \\log 10^{${quot ? `${m} - ${n < 0 ? `(${n})` : n}` : `${m} + ${n < 0 ? `(${n})` : n}`}} = ${r}$.`,
String(r));
}
if (v === 'racine') {
const m = pick([1, 3, 5, 7, -1, -3]);
return Q(id, t, 'Logarithme décimal d\'une racine', 'Calculer avec le logarithme décimal',
`Calculer $\\log\\sqrt{${pow10Tex(m)}}$.`,
`$${fracS(m, 2)}$`, [`$${m}$`, `$${fracS(-m, 2)}$`, `$${2 * m}$`, `$${(m + 1) / 2}$`],
'Écris le nombre sous la forme $10^{r}$, avec $r$ rationnel, puis utilise $\\log 10^{r} = r$.',
`$\\sqrt{${pow10Tex(m)}} = \\left(10^{${m}}\\right)^{1/2}$.`,
`$\\sqrt{${pow10Tex(m)}} = \\left(10^{${m}}\\right)^{1/2} = 10^{${m}/2}$, donc $\\log\\sqrt{${pow10Tex(m)}} = ${fracS(m, 2)}$.`,
`${m}/2`);
}
if (v === 'pH') {
const k = R(2, 6), mult = Math.random() < 0.5, j = R(1, mult ? Math.min(3, k - 1) : 3);
const pH2 = mult ? k - j : k + j;
return Q(id, t, 'pH et logarithme décimal', 'Utiliser le logarithme décimal en situation',
`Le pH d'une solution vaut $\\text{pH} = -\\log c$, où $c$ est la concentration en ions oxonium (en mol/L). Une solution a une concentration $c = 10^{-${k}}$ mol/L. On ${mult ? 'multiplie' : 'divise'} cette concentration par $${pow10Tex(j)}$. Quel est le nouveau pH ?`,
`$${pH2}$`, [`$${mult ? k + j : k - j}$`, `$${k}$`, `$${pH2 + 1}$`, `$${pH2 - 1}$`],
'Calcule d\'abord le pH initial, puis utilise $\\log(xy) = \\log x + \\log y$.',
`La nouvelle concentration vaut $10^{-${k}} ${mult ? '\\times' : '\\div'} ${j === 1 ? '10' : `10^{${j}}`} = 10^{${mult ? -k + j : -k - j}}$ mol/L.`,
`Le pH initial vaut $-\\log 10^{-${k}} = ${k}$. La nouvelle concentration vaut $10^{-${k}} ${mult ? '\\times' : '\\div'} ${j === 1 ? '10' : `10^{${j}}`} = 10^{${mult ? -k + j : -k - j}}$ mol/L, donc le nouveau pH vaut $-\\log 10^{${mult ? -k + j : -k - j}} = ${pH2}$ : ${mult ? 'il diminue' : 'il augmente'} de $${j}$.`,
String(pH2));
}
if (v === 'equation') {
const k = pick([-3, -2, -1, 2, 3, 4]);
return Q(id, t, 'Équation avec le logarithme décimal', 'Résoudre une équation avec le logarithme décimal',
`Résoudre dans $]0 ; +\\infty[$ l'équation $\\log x = ${k}$.`,
`$x = ${pow10Tex(k)}$`, [`$x = ${pow10Tex(-k)}$`, `$x = ${10 * k}$`, `$x = e^{${k}}$`, `$x = ${pow10Tex(k + (k > 0 ? 1 : -1))}$`],
'Pour tout réel $k$, $\\log x = k \\iff x = 10^{k}$.',
`La fonction $\\log$ est strictement croissante sur $]0 ; +\\infty[$ et $\\log 10^{${k}} = ${k}$.`,
`$\\log$ est strictement croissante, donc injective, et $\\log 10^{${k}} = ${k}$ : l'unique solution est $x = 10^{${k}} = ${pow10Tex(k)}$.`,
k < 0 ? `0,${'0'.repeat(-k - 1)}1` : String(10 ** k));
}
const n = pick([-3, -2, -1, 1, 2, 3, 4]);
const nb = n < 0 ? `0{,}${'0'.repeat(-n - 1)}2` : (2 * 10 ** n >= 10000 ? String(2 * 10 ** n).replace(/\B(?=(\d{3})+$)/g, '\\,') : String(2 * 10 ** n));
const val = n + 0.301;
return Q(id, t, 'Valeur approchée d\'un logarithme décimal', 'Calculer avec le logarithme décimal',
`On donne $\\log 2 \\approx 0{,}301$. Donner une valeur approchée de $\\log ${nb}$.`,
`$${D(val)}$`, [`$${D(n - 0.301)}$`, `$${D(n + 0.699)}$`, `$${D(-val)}$`, `$${D(n + 0.602)}$`],
'Écris le nombre sous la forme $2 \\times 10^{n}$ avec $n$ entier, puis utilise $\\log(xy) = \\log x + \\log y$.',
`$${nb} = 2 \\times 10^{${n}}$.`,
`$${nb} = 2 \\times 10^{${n}}$, donc $\\log ${nb} = \\log 2 + \\log 10^{${n}} \\approx 0{,}301 ${n < 0 ? '-' : '+'} ${Math.abs(n)} = ${D(val)}$.`,
null);
}
const REMPLACES = {
'veto-04': { 'Inégalité des accroissements finis': majorationParEgalite }
};
const SOURCES = {
'veto-04': { sup: ['L1-CNT', 'L1-TAY', 'capes-08'], lyc: ['TA3', 'TA4', 'TA8'] }
};
const EXCLUDED = {
'veto-04': /Convexité d'un polynôme de degré 4/
};
const AUTORISES = {
'veto-04': [
'Accroissements finis pour $1/x$', 'Accroissements finis pour $x^3$', 'Asymptote oblique par développement asymptotique',
'Asymptotes d\'une fonction homographique', 'Calcul de limite par développement limité',
'Composée d\'une fonction trigonométrique et de sa réciproque', 'Dérivée de $e^{u}$', 'Dérivée de $\\frac{1}{u}$', 'Dérivée de $\\ln(u)$',
'Dérivée de $\\sqrt{u}$', 'Dérivée de $u^n$', 'Dérivée seconde de $(ax + b)^n$', 'Dérivée seconde de $e^{ax^2}$',
'Dérivée seconde de $\\sqrt{ax + b}$', 'Dérivée seconde de $xe^{kx}$', 'Développement limité usuel en 0', 'DL de $(1 + x)^\\alpha$',
'DL d\'une fonction composée', 'Hypothèses du théorème de Rolle',
'Limite en un point : asymptote verticale', 'Limite en un point : forme indéterminée levée par factorisation',
'Nombre de racines réelles d\'un polynôme de degré 3',
'Nombre de solutions d\'une équation', 'Produit de développements limités', 'Prolongement par continuité et limites usuelles',
'Tangente et position relative par DL', 'Théorème de Rolle sur un trinôme', 'Théorème des accroissements finis',
'Théorème des valeurs intermédiaires', 'Valeur d\'une dérivée seconde', 'Valeurs exactes des fonctions trigonométriques réciproques'
]
};
const TITRES = {
'Valeurs propres d\'une matrice 2x2': 'Valeurs propres d\'une matrice 2×2',
'Valeur propre associée à un vecteur': 'Valeur propre associée à un vecteur propre',
'Dimension d\'un sous-espace de polynômes $\\mathbb{R}_n[X]$': 'Dimension d\'un sous-espace de polynômes',
'Application de dérivation concrète sur $\\mathbb{R}_2[X]$': 'Application de dérivation sur $\\mathbb{R}_2[X]$',
'Calcul concret de l\'image d\'un vecteur par une application linéaire': 'Image d\'un vecteur par une application linéaire',
'Détection concrète de non-linéarité': 'Reconnaître une application non linéaire',
'Théorème du rang appliqué à un exemple concret': 'Théorème du rang sur un exemple',
'Inverse d\'une matrice triangulaire unipotente 3x3': 'Inverse d\'une matrice triangulaire de diagonale 1',
'Puissance n-ième d\'une matrice triangulaire unipotente': 'Puissance n-ième d\'une matrice triangulaire',
'Théorème du cardinal : Famille de 4 vecteurs dans $\\mathbb{R}^3$': 'Famille de quatre vecteurs dans $\\mathbb{R}^3$'
};
function harmoniser(q) {
q.title = (TITRES[q.title] || q.title).replace(/^Polynôme \$\\det\(A - \\lambda I_2\)\$ d'une matrice 2x2$/, 'Polynôme $\\det(A - \\lambda I_2)$ d\'une matrice 2×2')
.replace(/\b([23])x([23])\b/g, '$1×$2')
.replace(/^Caractérisation d'un SEV : (.)/, (m, c) => `Sous-espace vectoriel ou non : ${c.toLowerCase()}`);
remplacer(q, /\{\}\^t\s?([A-Z])(?![A-Za-z])/g, '$1^{T}');
remplacer(q, /(^|[^A-Za-zÀ-ÿ$\\{])(DOIT|TOUJOURS|JAMAIS|PAS|FINIE|FINI|UNIQUEMENT)(?![A-Za-zÀ-ÿ])/g, (m, a, w) => a + w.toLowerCase());
remplacer(q, ' stricte (nilpotente)', ', de diagonale nulle');
remplacer(q, ', d\'où la nilpotence', '');
remplacer(q, /la matrice est nilpotente d'indice \d+ et triangulaire supérieure stricte/, 'la matrice est triangulaire supérieure, de diagonale nulle');
remplacer(q, 'le noyau de la forme linéaire', 'le noyau de l\'application linéaire');
remplacer(q, ' (point d\'inflexion)', '');
if (typeof q.skill === 'string') q.skill = q.skill.replace('avec matrice nilpotente', 'où une puissance de $N$ est nulle').replace('Décomposer en éléments simples', 'Écrire le terme général comme une différence');
if (typeof q.solution === 'string') q.solution = q.solution.replace(/ Attention : (?:pour estimer la variance d'une population, on divise par \$n - 1\$ et non par \$n\$|l'estimateur sans biais divise par \$n - 1\$)\./, '');
return q;
}
const AUTORISES_SET = {};
Object.keys(AUTORISES).forEach((c) => { AUTORISES_SET[c] = new Set(AUTORISES[c]); });
const DEDICATED_TIERS = {
'veto-04': [1, 2, 3]
};
const DED_WEIGHT = {};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.35, 4: 0.5 };
const api = {
VETO_SOURCES: Object.assign({}, window.MathsGenerators.VETO_SOURCES, SOURCES),
_vetoGenerate(chapterId, tier) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
const src = SOURCES[chapterId] || {};
const AG = window.MathsAdvancedGenerators;
const SD = window.MathsGenerators.SANTE_DEDICATED || {};
const pool = [];
if (DEDICATED[chapterId] && (!DEDICATED_TIERS[chapterId] || DEDICATED_TIERS[chapterId].includes(t))) {
const poids = DED_WEIGHT[chapterId] || 2;
for (let i = 0; i < poids; i++) pool.push(['ded', () => DEDICATED[chapterId](t, chapterId)]);
}
if (AG) {
(src.sup || []).forEach((s) => pool.push(['sup', () => AG.generate(s, t)]));
if (t <= 2) (src.lyc || []).forEach((s) => pool.push(['lyc', () => AG.generate(s, t + 1)]));
}
(src.sante || []).filter((s) => SD[s]).forEach((s) => pool.push(['ded', () => SD[s](Math.min(4, t + 1), chapterId)]));
if (!pool.length) return null;
const exclu = EXCLUDED[chapterId];
let kind, q = null;
for (let essai = 0; essai < 40; essai++) {
const [k, fn] = pick(pool);
kind = k;
try {
q = fn();
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
const remplace = REMPLACES[chapterId] && REMPLACES[chapterId][q.title];
if (remplace) {
q = remplace(t, chapterId);
kind = 'ded';
break;
}
if ((k === 'sup' || k === 'lyc') && AUTORISES_SET[chapterId] && !AUTORISES_SET[chapterId].has(q.title)) {
q = null;
continue;
}
if (!exclu || !exclu.test([q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution].concat(q.options || []).join(' '))) break;
q = null;
}
if (!q) return null;
const retouche = kind !== 'ded' && RETOUCHES[chapterId] && RETOUCHES[chapterId][q.title];
if (retouche) q = retouche(q);
harmoniser(q);
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${kind}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach((id) => {
api['generate' + id] = function (tier) {
return api._vetoGenerate(id, tier);
};
});
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? bornes(pick(familles[tier])(tier)) : null);
const borne1 = (s) => (typeof s === 'string' ? s.replace(/(_(?:\{[^{}]*\}|\w))\^(?:\{1\}|1(?!\d))/g, '$1^{{1}}').replace(/\bC\^1\b/g, 'C^{{1}}') : s);
const bornes = (q) => {
for (const k of ['statement', 'solution', 'hint1', 'hint2']) q[k] = borne1(q[k]);
if (q.options) q.options = q.options.map(borne1);
return q;
};
const fr = (n, d) => G.formatFraction(n, d).replace('\\frac', '\\dfrac');
const qa = (n, d) => G.fracAnswer(n, d);
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const pm = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const co = (a) => G.formatCoef(a);
const poly = (c, v = 'x') => G.formatPoly(c).replace(/x/g, v);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const IRR = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
const DEC = '\n\n*Écrire un nombre décimal, par exemple 0,25.*';
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const code = (lignes) => '\n\n```python\n' + lignes.join('\n') + '\n```\n\n';
const juger = (o) => {
const k = rnd(1, 3), carte = (v) => ([t, p]) => ({ t, v, p });
return G._multiQuestion({
titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: G.shuffle(o.vrais).slice(0, k).map(carte(true)).concat(G.shuffle(o.faux).slice(0, 4 - k).map(carte(false)))
});
};
const preuve = (o) => G._orderQuestion(Object.assign({}, o, { titre: 'Ordonner une preuve : ' + o.titre }));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
const trace = (pts, c = BLUE, w = 2.6) => `<polyline points="${pts.map(([x, y]) => `${R2(x)},${R2(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const repere = (xmin, xmax, ymin, ymax, u = 34, v = u) => {
const X = (x) => 34 + (x - xmin) * u, Y = (y) => 16 + (ymax - y) * v, x0 = Math.min(Math.max(0, xmin), xmax), y0 = Math.min(Math.max(0, ymin), ymax);
let b = '';
for (let x = xmin; x <= xmax; x++) b += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 }) + (x ? T(X(x), Y(y0) + 16, String(x).replace('-', '−'), { s: 12, w: 500, c: SOFT }) : '');
for (let y = ymin; y <= ymax; y++) b += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 }) + (y ? T(X(x0) - 7, Y(y) + 4, String(y).replace('-', '−'), { s: 12, w: 500, c: SOFT, a: 'end' }) : '');
b += L(X(xmin), Y(y0), X(xmax), Y(y0), { w: 1.8 }) + L(X(x0), Y(ymin), X(x0), Y(ymax), { w: 1.8 });
return { X, Y, b, w: X(xmax) + 18, h: Y(ymin) + 26 };
};
const deriveeArctan04 = () => {
const a = rnd(2, 5) * pick([1, -1]), x = rnd(-1, 2), b = rnd(-3, 3, [-a * x]), u = a * x + b, k = pick([1, 1, 2, 3]);
return exo({
title: 'Dérivée d\'une arctangente en un point', skill: 'Dériver une fonction composée avec arctan',
statement: r`Soit $f(x) = ${k === 1 ? '' : k}\arctan(${poly([a, b])})$. **Calcule $f'(${x})$.**${IRR}`, answer: qa(k * a, 1 + u * u), placeholder: 'Fraction irréductible',
hint1: r`$f$ est de la forme $${k === 1 ? '' : k}\arctan(u)$. Quelle est la dérivée de $u$ ?`, hint2: r`$(\arctan u)' = \dfrac{u'}{1 + u^2}$.`,
solution: r`On pose $u(x) = ${poly([a, b])}$, donc $u'(x) = ${a}$ et $f'(x) = \dfrac{${k * a}}{1 + (${poly([a, b])})^2}$.

En $${x}$, $u(${x}) = ${u}$, donc $f'(${x}) = \dfrac{${k * a}}{1 + ${u * u}} = ${fr(k * a, 1 + u * u)}$.`
});
};
const tangente04 = () => {
let c, a, m, p; do { c = [pick([0, 1, 1, -1]), rnd(-3, 3), rnd(-5, 5), rnd(-6, 6)]; if (!c[0] && !c[1]) c[1] = 2; a = pick([-2, -1, 1, 2]); m = 3 * c[0] * a * a + 2 * c[1] * a + c[2]; p = G.evalPoly ? G.evalPoly(c, a) - m * a : ((c[0] * a + c[1]) * a + c[2]) * a + c[3] - m * a; } while (!m || !p || Math.abs(p) > 25 || !c[3]);
const fa = m * a + p, d = c[0] ? [3 * c[0], 2 * c[1], c[2]] : [2 * c[1], c[2]], f = c[0] ? c : c.slice(1);
return exo({
title: 'Équation d\'une tangente', skill: 'Écrire l\'équation réduite d\'une tangente', answerType: 'equationDroite',
statement: r`Soit $f(x) = ${poly(f)}$. **Donne l'équation réduite de la tangente à la courbe au point d'abscisse $${a}$.**

*Écrire par exemple y = 2x - 3.*`, answer: `y = ${poly([m, p])}`, placeholder: 'y = …',
hint1: r`Il faut deux nombres : $f(${a})$ et $f'(${a})$.`, hint2: r`La tangente en $a$ a pour équation $y = f(a) + f'(a)(x - a)$. Développe ensuite.`,
solution: r`$f(${a}) = ${fa}$. $f'(x) = ${poly(d)}$, donc $f'(${a}) = ${m}$.

L'équation est $y = ${fa} ${pm(m)}(x ${pm(-a)})$, soit $y = ${poly([m, p])}$.

**Contrôle.** Pour $x = ${a}$, on trouve $y = ${m * a} ${pm(p)} = ${fa}$.`.replace(/([+-]) 1\(/, '$1 (')
});
};
const puissanceFraction04 = () => {
const [b, q] = pick([[2, 3], [3, 3], [2, 4], [4, 2], [5, 2], [3, 2], [2, 5], [10, 3], [10, 2], [3, 4], [2, 2]]), p = pick([1, 2, 3, 4, 5].filter((x) => G.gcd(x, q) === 1 && b ** x <= 1000)), s = pick([1, 1, -1]), X = b ** q, v = b ** p;
const [n, d] = s < 0 ? [1, v] : [v, 1];
return exo({
title: 'Puissance d\'exposant fractionnaire', skill: 'Utiliser les règles sur les puissances réelles',
statement: r`**Calcule sans calculatrice $${nb(X)}^{\,${s < 0 ? '-' : ''}${p}/${q}}$.**${IRR}`, answer: qa(n, d), placeholder: 'Un nombre exact',
hint1: r`Écris $${nb(X)}$ comme une puissance de $${b}$.`, hint2: r`$(a^b)^c = a^{bc}$${s < 0 ? r` et $a^{-n} = \dfrac{1}{a^n}$` : ''}.`,
solution: r`$${nb(X)} = ${b}^{${q}}$, donc $${nb(X)}^{\,${s < 0 ? '-' : ''}${p}/${q}} = ${b}^{${q} \times (${s < 0 ? '-' : ''}${p}/${q})}$ : l'exposant devient $${s * p}$.

On obtient ${s < 0 ? r`$${b}^{${-p}} = ${fr(1, v)}$` : p === 1 ? `$${b}$` : r`$${b}^{${p}} = ${nb(v)}$`}.

En allométrie, une relation comme $B = a\,M^{3/4}$ demande ce calcul : on prend d'abord la racine, puis la puissance.`
});
};
const continuite04 = () => {
const c = rnd(-2, 3, [0]), a = rnd(1, 3), b = rnd(-5, 5, [0]), g = a * c * c + b, d = rnd(-6, 6, [0]), n = g - d;
return exo({
title: 'Paramètre pour une fonction continue', skill: 'Écrire la continuité en un point de raccord',
statement: r`Une fonction $f$ est définie par $f(x) = ${poly([a, 0, b])}$ si $x \le ${c}$, et $f(x) = mx ${pm(d)}$ si $x > ${c}$.

**Pour quelle valeur de $m$ la fonction $f$ est-elle continue en $${c}$ ?**${IRR}`, answer: qa(n, c), placeholder: 'Un nombre exact',
hint1: r`Les deux formules doivent donner la même valeur au point de raccord.`, hint2: r`$f(${c})$ se calcule avec la première formule. La limite à droite se calcule avec la seconde.`,
solution: r`$f(${c}) = ${g}$, et c'est aussi la limite à gauche.

La limite à droite est $${co(c)}m ${pm(d)}$. $f$ est continue en $${c}$ si et seulement si $${co(c)}m ${pm(d)} = ${g}$, donc $m = ${fr(n, c)}$.`
});
};
const figureSolutions04 = () => {
let y; do { y = suite(8, () => rnd(-3, 4)); } while (y.some((v, i) => (i && v === y[i - 1])) || y.slice(1, 7).filter((v, i) => (v - y[i]) * (y[i + 2] - v) < 0).length < 2);
const m = rnd(-2, 3); let N = 0; y.forEach((v, i) => { if (v === m) N++; if (i && (v - m) * (y[i - 1] - m) < 0) N++; });
const g = repere(-1, 6, -3, 4, 36), X = (i) => i - 1, fig = svg(g.w, g.h, `Courbe de f sur l'intervalle de -1 à 6 : ligne brisée joignant les points ${y.map((v, i) => `(${X(i)} ; ${v})`).join(', ')}`, g.b + trace(y.map((v, i) => [g.X(X(i)), g.Y(v)])) + y.map((v, i) => dot(g.X(X(i)), g.Y(v), BLUE, 3.5)).join(''));
return exo({
title: 'Nombre de solutions lu sur une courbe', skill: 'Lire des antécédents sur un graphique',
statement: r`Voici la courbe d'une fonction $f$ continue sur $[-1 ; 6]$.${fig}**Combien l'équation $f(x) = ${m}$ a-t-elle de solutions ?**`, answer: String(N), placeholder: 'Un entier',
hint1: r`Trace mentalement la droite horizontale d'équation $y = ${m}$.`, hint2: r`Chaque point commun entre la courbe et cette droite donne une solution. N'oublie pas les extrémités de la courbe.`,
solution: r`On compte les points de la courbe d'ordonnée $${m}$ :

${y.map((v, i) => (v === m ? r`• au point d'abscisse $${X(i)}$` : '')).concat(y.map((v, i) => (i && (v - m) * (y[i - 1] - m) < 0 ? r`• entre $x = ${X(i - 1)}$ et $x = ${X(i)}$, où $f$ passe de $${y[i - 1]}$ à $${v}$` : ''))).filter(Boolean).join(' ;\n') || r`aucun : la courbe ne coupe pas la droite $y = ${m}$`}.

${N ? r`L'équation a donc $${N}$ solution${N > 1 ? 's' : ''}. Entre deux points situés de part et d'autre de la droite, le théorème des valeurs intermédiaires garantit un passage, car $f$ est continue.` : 'L\'équation n\'a donc aucune solution.'}`
});
};
const dichotomie04 = () => {
const k = rnd(2, 30, [4, 9, 16, 25]), b = [4, 8].find((x) => x * x > k && x >= 4), n = 3, L2 = [0, b]; let g = 0, d = b; const etapes = [];
for (let i = 0; i < n; i++) { const m = (g + d) / 2, v = m * m - k; etapes.push([m, v]); if (v < 0) g = m; else d = m; }
if (etapes.some((e) => e[1] === 0)) return dichotomie04();
const quoi = pick(['g', 'd']), rep = quoi === 'g' ? g : d;
return exo({
title: 'Programme : suivre une dichotomie', skill: 'Exécuter la méthode de dichotomie',
statement: `Ce programme approche la solution positive de $x^2 = ${k}$.${code(['def f(x):', `    return x * x - ${k}`, '', 'def dicho(g, d, n):', '    for i in range(n):', '        m = (g + d) / 2', '        if f(m) < 0:', '            g = m', '        else:', '            d = m', `    return ${quoi}`])}**Que renvoie \`dicho(0, ${b}, ${n})\` ?**${DEC}`, answer: txt(rep), placeholder: 'Un nombre décimal',
hint1: `La boucle est exécutée ${n} fois. Note à chaque tour m, le signe de f(m), puis les nouvelles valeurs de g et d.`, hint2: r`$f$ est croissante sur $[0 ; ${b}]$. Si $f(m) < 0$, la solution est à droite de $m$ : c'est g qui change.`,
solution: r`Au départ, $g = 0$ et $d = ${b}$.

${(() => { let a = 0, c = b; return etapes.map(([m, v], i) => { if (v < 0) a = m; else c = m; return r`• Tour ${i + 1} : $m = ${nb(m)}$, $f(m) = ${nb(v)}$, donc ${v < 0 ? 'g' : 'd'} change. L'intervalle devient $[${nb(a)} ; ${nb(c)}]$`; }).join(' ;\n'); })()}.

Le programme renvoie ${quoi}, c'est-à-dire $${nb(rep)}$. La solution est dans un intervalle de longueur $\dfrac{${b}}{2^{${n}}} = ${nb(b / 8)}$.`
});
};
const pic04 = () => {
const tau = rnd(2, 8), forme = pick(['tau', 'k']), n = pick([1, 1, 2]), a = rnd(2, 9), num = forme === 'k' ? pick([[1, 2], [1, 4], [1, 5], [2, 5], [2, 3]]) : [1, tau], T0 = n * num[1] / num[0], [tn, td] = G.simplifyFraction(n * num[1], num[0]);
return exo({
title: 'Instant du pic de concentration', skill: 'Trouver un maximum avec le signe de la dérivée',
statement: r`Après une prise orale, la concentration d'un médicament (en mg/L), au bout de $t$ heures, est modélisée par $C(t) = ${a}t${n === 2 ? '^2' : ''}\,e^{-${num[0] === 1 && num[1] === 1 ? '' : `${num[0] === 1 ? '' : num[0]}t/${num[1]}`}}$, pour $t \ge 0$.

**Au bout de combien d'heures est-elle maximale ?**${IRR}`, answer: qa(tn, td), placeholder: 'Durée en heures',
hint1: r`Dérive le produit, puis mets l'exponentielle en facteur : elle est toujours positive.`, hint2: r`$C'(t) = ${a}${n === 2 ? 't' : ''}\left(${n} - ${fr(num[0], num[1])}t\right)e^{-${num[0] === 1 ? '' : num[0]}t/${num[1]}}$. Cherche son signe.`,
solution: r`On dérive un produit : $C'(t) = ${a * n}${n === 2 ? 't' : ''}\,e^{-kt} - ${a}k\,t${n === 2 ? '^2' : ''}\,e^{-kt} = ${a}${n === 2 ? 't' : ''}\,(${n} - kt)\,e^{-kt}$, avec $k = ${fr(num[0], num[1])}$.

L'exponentielle est strictement positive, donc $C'(t)$ a le signe de $${n} - kt$ pour $t > 0$ : positif avant $t = \dfrac{${n}}{k}$, négatif après.

$C$ est croissante puis décroissante : le maximum est atteint pour $t = \dfrac{${n}}{k} = ${fr(tn, td)}$ h.${n * num[1] % num[0] === 0 ? '' : ` Soit environ $${nb(Math.round(T0 * 100) / 100)}$ h.`}`
});
};
const equivalentDL04 = (tier) => {
const a = rnd(2, 6), c = [
{ f: r`e^{${a}x} - 1 - ${a}x`, n: a * a, d: 2, p: 2, g: r`$e^{${a}x} = 1 + ${a}x + \dfrac{${a * a}x^2}{2} + o(x^2)$` },
{ f: r`\cos(${a}x) - 1`, n: -a * a, d: 2, p: 2, g: r`$\cos(${a}x) = 1 - \dfrac{${a * a}x^2}{2} + o(x^2)$` },
{ f: r`\ln(1 + ${a}x) - ${a}x`, n: -a * a, d: 2, p: 2, g: r`$\ln(1 + ${a}x) = ${a}x - \dfrac{${a * a}x^2}{2} + o(x^2)$` },
{ f: r`\sin(${a}x) - ${a}x`, n: -(a ** 3), d: 6, p: 3, g: r`$\sin(${a}x) = ${a}x - \dfrac{${a ** 3}x^3}{6} + o(x^3)$` },
{ f: r`\sqrt{1 + ${2 * a}x} - 1 - ${a}x`, n: -a * a, d: 2, p: 2, g: r`$\sqrt{1 + ${2 * a}x} = 1 + ${a}x - \dfrac{${4 * a * a}x^2}{8} + o(x^2)$` }
], dur = [
{ f: r`e^x - 1 - \sin x - \dfrac{x^2}{2}`, n: 1, d: 3, p: 3, g: r`$e^x = 1 + x + \dfrac{x^2}{2} + \dfrac{x^3}{6} + o(x^3)$ et $\sin x = x - \dfrac{x^3}{6} + o(x^3)$` },
{ f: r`x\cos(${a}x) - \sin x`, n: 1 - 3 * a * a, d: 6, p: 3, g: r`$x\cos(${a}x) = x - \dfrac{${a * a}x^3}{2} + o(x^3)$ et $\sin x = x - \dfrac{x^3}{6} + o(x^3)$` },
{ f: r`\ln(1 + ${a}x) - ${a}\sin x`, n: -a * a, d: 2, p: 2, g: r`$\ln(1 + ${a}x) = ${a}x - \dfrac{${a * a}x^2}{2} + o(x^2)$ et $${a}\sin x = ${a}x + o(x^2)$` },
{ f: r`e^{${a}x} - \cos(${a}x) - ${a}x`, n: a * a, d: 1, p: 2, g: r`$e^{${a}x} = 1 + ${a}x + \dfrac{${a * a}x^2}{2} + o(x^2)$ et $\cos(${a}x) = 1 - \dfrac{${a * a}x^2}{2} + o(x^2)$` }
], q = pick(tier === 4 ? dur : c);
return exo({
title: 'Équivalent en 0 par développement limité', skill: 'Trouver le premier terme non nul',
statement: r`Quand $x \to 0$, $f(x) = ${q.f}$ est équivalente à $c\,x^p$.

**Donne le couple $(c ; p)$.**

*Écrire $c$ sous forme d'entier ou de fraction irréductible, par exemple (-1/2 ; 3).*`, answer: `(${qa(q.n, q.d)} ; ${q.p})`, placeholder: '(c ; p)',
hint1: r`Écris les développements limités usuels en $0$. À quel ordre faut-il aller pour ne pas tout perdre ?`, hint2: r`Le premier terme non nul du développement limité donne l'équivalent. Ici, l'ordre $${q.p}$ suffit.`,
solution: r`${q.g}.

Les termes de degré inférieur à $${q.p}$ se compensent. Il reste $f(x) = ${fr(q.n, q.d)}\,x^${q.p} + o(x^${q.p})$, donc $f(x) \sim ${fr(q.n, q.d)}\,x^${q.p}$.

On ne peut pas obtenir ce résultat en soustrayant des équivalents : il faut passer par les développements limités.`.replace(/(\$|= |sim )1\\,x/g, '$1x').replace(/-1\\,x/g, '-x')
});
};
const puissanceX04 = (tier) => {
const a = rnd(1, 4), b = rnd(-3, 5, [0]), c = tier === 4 ? rnd(2, 5) : 1, n = c * (a + b);
if (!n) return puissanceX04(tier);
return exo({
title: 'Dériver une puissance d\'exposant variable', skill: 'Écrire u^v sous forme exponentielle',
statement: r`Pour $x > 0$, on pose $f(x) = ${c === 1 ? 'x' : `(x^${c})`}^{${poly([a, b])}}$. **Calcule $f'(1)$.**`, answer: String(n), placeholder: 'Un entier',
hint1: r`La règle $(x^n)' = nx^{n-1}$ ne s'applique pas ici : l'exposant dépend de $x$.`, hint2: r`$f(x) = e^{(${poly([a, b])})\ln(${c === 1 ? 'x' : `x^${c}`})}$. Dérive l'exposant avec la formule du produit.`,
solution: r`$f(x) = e^{g(x)}$ avec $g(x) = ${c === 1 ? '' : `${c}(`}${c === 1 ? `(${poly([a, b])})` : poly([a, b])}${c === 1 ? '' : ')'}\ln x$${c === 1 ? '' : r`, car $\ln(x^${c}) = ${c}\ln x$`}.

$g'(x) = ${co(a * c)}\ln x + \dfrac{${c === 1 ? poly([a, b]) : `${c}(${poly([a, b])})`}}{x}$, et $f'(x) = g'(x)f(x)$.

En $1$ : $\ln 1 = 0$, donc $f(1) = 1$ et $g'(1) = ${c === 1 ? '' : r`${c} \times `.replace('${c}', c)}${c === 1 ? `${a} ${pm(b)}` : `(${a} ${pm(b)})`} = ${n}$. Ainsi $f'(1) = ${n}$.`
});
};
const raccordC1_04 = (tier) => {
const c = pick([-2, -1, 1, 2, 3]), a = pick([1, 1, 2, -1]), b = rnd(-3, 4), d = rnd(-4, 4), m = 2 * a * c + b, p = a * c * c + b * c + d - m * c;
if (!m) return raccordC1_04(tier);
return exo({
title: 'Raccorder une droite sans angle', skill: 'Écrire la continuité et la dérivabilité en un point',
statement: r`Une fonction $f$ est définie par $f(x) = ${poly([a, b, d])}$ si $x \le ${c}$, et $f(x) = mx + p$ si $x > ${c}$. Elle est continue **et dérivable** en $${c}$.

**Donne le couple $(m ; p)$.**${COUPLE}`, answer: `(${m} ; ${p})`, placeholder: '(m ; p)',
hint1: r`Il y a deux conditions : une sur les valeurs, une sur les dérivées.`, hint2: r`La dérivée à droite vaut $m$. Commence par elle.`,
solution: r`**Dérivabilité.** À gauche, la dérivée de $${poly([a, b, d])}$ est $${poly([2 * a, b])}$, qui vaut $${m}$ en $${c}$. À droite, elle vaut $m$. Donc $m = ${m}$.

**Continuité.** $f(${c}) = ${a * c * c + b * c + d}$ doit être égal à $${c === 1 ? '' : par(c) + r` \times `}m + p$, donc $p = ${a * c * c + b * c + d} ${pm(-m * c)} = ${p}$.

La droite $y = ${poly([m, p])}$ est la tangente à la parabole au point d'abscisse $${c}$.`
});
};
const troisSolutions04 = () => {
const a = pick([1, 1, 2]), k = rnd(-4, 5), s = pick([1, -1]), f = [s, 0, -3 * s * a * a, k], M = k + 2 * a ** 3, m = k - 2 * a ** 3;
return exo({
title: 'Nombre de solutions selon un paramètre', skill: 'Lire un tableau de variations avec un paramètre', answerType: 'intervalle',
statement: r`Soit $f(x) = ${poly(f)}$. **Pour quelles valeurs de $m$ l'équation $f(x) = m$ a-t-elle exactement trois solutions réelles ?**

*Écrire un intervalle, par exemple ]-1 ; 4[.*`, answer: `]${m} ; ${M}[`, placeholder: 'Un intervalle',
hint1: r`Étudie les variations de $f$ : cherche les zéros de $f'$.`, hint2: r`$f'(x) = ${poly([3 * s, 0, -3 * s * a * a])}$ s'annule en $${-a}$ et en $${a}$. Calcule les deux extremums.`,
solution: r`$f'(x) = ${poly([3 * s, 0, -3 * s * a * a])} = ${3 * s}(x - ${a})(x + ${a})$ s'annule en $${-a}$ et $${a}$.

$f$ est ${s > 0 ? 'croissante, puis décroissante, puis croissante' : 'décroissante, puis croissante, puis décroissante'}. Ses extremums sont $f(${-a}) = ${s > 0 ? M : m}$ et $f(${a}) = ${s > 0 ? m : M}$, et ses limites sont infinies, de signes opposés.

Sur chacun des trois intervalles, $f$ est continue et strictement monotone. $m$ y a un antécédent dans les trois cas si et seulement si $${m} < m < ${M}$.

Pour $m = ${m}$ ou $m = ${M}$, il n'y a que deux solutions : l'intervalle est ouvert.`
});
};
const maxDifference04 = () => {
const A = 4 * rnd(1, 15), k = pick([[1, 3], [1, 5], [1, 7], [1, 9]]), u = `t/${k[1]}`, quoi = 'max';
return exo({
title: 'Maximum d\'une différence d\'exponentielles', skill: 'Changer d\'inconnue pour trouver un maximum',
statement: r`Un médicament passe de l'intestin au sang, puis est éliminé. Sa concentration (en $\mu$g/L) est $C(t) = ${A}\left(e^{-${u}} - e^{-2${u}}\right)$ pour $t \ge 0$.

${quoi === 'max' ? '**Quelle est la concentration maximale ?**' : r`Le maximum est atteint pour $t = ${k[1]}\ln q$. **Donne le nombre $q$.**`}`, answer: quoi === 'max' ? String(A / 4) : '2', placeholder: 'Un nombre entier',
hint1: r`Pose $x = e^{-${u}}$. Comment s'écrit $C$ en fonction de $x$ ?`, hint2: r`$C = ${A}(x - x^2)$, avec $x \in \,]0 ; 1]$. C'est un trinôme : où est son maximum ?`,
solution: r`On pose $x = e^{-${u}}$. Alors $e^{-2${u}} = x^2$ et $C = ${A}(x - x^2) = ${A}\left(\dfrac{1}{4} - \left(x - \dfrac{1}{2}\right)^2\right)$.

Quand $t$ parcourt $[0 ; +\infty[$, $x$ parcourt $]0 ; 1]$, qui contient $\dfrac{1}{2}$. Le maximum est donc $\dfrac{${A}}{4} = ${A / 4}$ $\mu$g/L.

Il est atteint quand $e^{-${u}} = \dfrac{1}{2}$, c'est-à-dire pour $t = ${k[1]}\ln 2$ heures.`
});
};
const VRAI04 = [
[r`Si $f$ est dérivable en $a$, alors $f$ est continue en $a$.`, r`Le taux d'accroissement a une limite finie, donc $f(a + h) - f(a) \to 0$.`],
[r`Si $f$ est continue sur $[0 ; 1]$ avec $f(0) = -1$ et $f(1) = 2$, l'équation $f(x) = 0$ a au moins une solution dans $[0 ; 1]$.`, r`C'est le théorème des valeurs intermédiaires.`],
[r`Une fonction continue sur un segment $[a ; b]$ est bornée.`, r`Elle est bornée et elle atteint ses bornes : c'est un théorème du cours.`],
[r`Si $|f'(x)| \le 2$ pour tout réel $x$, alors $|f(5) - f(3)| \le 4$.`, r`Accroissements finis : $|f(5) - f(3)| \le 2 \times |5 - 3|$.`],
[r`Quand $x \to 0$, $\ln(1 + x) \sim x$.`, r`$\dfrac{\ln(1 + x)}{x} \to 1$ : c'est le nombre dérivé de $\ln(1 + x)$ en $0$.`],
[r`Si $f$ est dérivable sur $\mathbb{R}$ et paire, alors $f'(0) = 0$.`, r`En dérivant $f(-x) = f(x)$, on obtient $-f'(-x) = f'(x)$. En $0$, cela donne $f'(0) = 0$.`]
];
const FAUX04 = [
[r`Si $f$ est continue en $a$, alors $f$ est dérivable en $a$.`, r`$x \mapsto |x|$ est continue en $0$, mais n'y est pas dérivable.`],
[r`Si $f'(a) = 0$, alors $f$ a un extremum local en $a$.`, r`Pour $f(x) = x^3$, $f'(0) = 0$, mais $f$ est strictement croissante.`],
[r`Si $f$ est continue sur $[0 ; 1]$ avec $f(0) = -1$ et $f(1) = 2$, l'équation $f(x) = 0$ a une unique solution dans $[0 ; 1]$.`, r`Le théorème donne l'existence. Pour l'unicité, il faut par exemple la stricte monotonie.`],
[r`Si $f'(x) > 0$ pour tout $x \neq 0$, alors $f$ est croissante sur $\mathbb{R}^*$.`, r`$\mathbb{R}^*$ n'est pas un intervalle. Pour $f(x) = -\dfrac{1}{x}$, $f' > 0$, mais $f(-1) = 1 > f(1) = -1$.`],
[r`Quand $x \to 0$, comme $e^x \sim 1$ et $\cos x \sim 1$, on a $e^x - \cos x \sim 0$.`, r`On ne soustrait pas des équivalents. Avec les développements limités, $e^x - \cos x \sim x$.`],
[r`Pour tout réel $x$, $\arctan(\tan x) = x$.`, r`$\arctan$ prend ses valeurs dans $\left]-\dfrac{\pi}{2} ; \dfrac{\pi}{2}\right[$ : $\arctan(\tan\pi) = 0$.`]
];
const juger04 = () => juger({
titre: 'Continuité et dérivée : juger des affirmations', competence: 'Vérifier les hypothèses d\'un théorème', sujet: r`$f$ est une fonction définie sur l'ensemble indiqué, à valeurs réelles.`,
vrais: VRAI04, faux: FAUX04, indice: 'Relie chaque affirmation à un théorème, puis vérifie si toutes ses hypothèses sont là.', indice2: r`Teste avec $|x|$, $x^3$ et $-\dfrac{1}{x}$.`
});
const ordre04 = () => pick([
() => preuve({
titre: 'de Rolle aux accroissements finis', sujet: r`$f$ est continue sur $[a ; b]$ et dérivable sur $]a ; b[$. On note $p = \dfrac{f(b) - f(a)}{b - a}$ la pente de la corde. On veut trouver $c \in \,]a ; b[$ tel que $f'(c) = p$.`,
etapes: [
r`On retranche la corde : on pose $g(x) = f(x) - f(a) - p(x - a)$ sur $[a ; b]$.`,
r`Cette fonction $g$ est continue sur $[a ; b]$ et dérivable sur $]a ; b[$, comme $f$. De plus, $g(a) = 0$ et $g(b) = 0$.`,
r`Toutes les hypothèses du théorème de Rolle sont vérifiées : il existe $c \in \,]a ; b[$ tel que $g'(c) = 0$.`,
r`Or $g'(x) = f'(x) - p$. En $x = c$, on obtient $f'(c) - p = 0$, donc $f'(c) = p$.`
],
retenir: r`On se ramène à un théorème connu grâce à une fonction auxiliaire. L'égalité $g(b) = 0$ vient du choix de $p$.`
}),
() => {
const [k, c] = pick([[1, 1], [2, 1], [3, 2], [1, 3], [2, 5], [1, 4]]), h = [1, 2].find((x) => x ** 3 + k * x - c > 0);
return preuve({
titre: 'une unique solution', sujet: r`Soit $f(x) = x^3 + ${co(k)}x - ${c}$. On veut démontrer que l'équation $f(x) = 0$ a une unique solution réelle $\alpha$, et que $0 < \alpha < ${h}$.`,
etapes: [
r`$f$ est un polynôme, donc elle est dérivable, et $f'(x) = 3x^2 + ${k}$.`,
r`Cette dérivée est strictement positive, donc $f$ est strictement croissante sur $\mathbb{R}$ : l'équation a **au plus** une solution.`,
r`Il reste à montrer qu'il y en a une. On calcule $f(0) = ${-c} < 0$ et $f(${h}) = ${h ** 3 + k * h - c} > 0$.`,
r`$f$ est continue et change de signe entre ces deux points : le théorème des valeurs intermédiaires donne $\alpha \in \,]0 ; ${h}[$ tel que $f(\alpha) = 0$.`,
r`Ces deux parties réunies prouvent que $\alpha$ existe et qu'il est unique.`
],
retenir: r`Unicité : stricte monotonie. Existence : continuité et changement de signe. Il faut les deux.`
});
},
() => preuve({
titre: 'une dérivée positive et une fonction croissante', sujet: r`$f$ est dérivable sur un intervalle $I$, avec $f'(t) \ge 0$ pour tout $t \in I$. On veut démontrer que $f$ est croissante sur $I$.`,
etapes: [
r`On prend deux réels $x < y$ de $I$, et on veut comparer $f(x)$ et $f(y)$.`,
r`Comme $I$ est un intervalle, il contient tout le segment $[x ; y]$ : $f$ y est continue, et elle est dérivable sur $]x ; y[$.`,
r`On peut donc appliquer l'égalité des accroissements finis : il existe $c \in \,]x ; y[$ tel que $f(y) - f(x) = f'(c)(y - x)$.`,
r`Dans ce produit, $f'(c) \ge 0$ et $y - x > 0$, donc $f(y) - f(x) \ge 0$.`,
r`On a montré que $x < y$ entraîne $f(x) \le f(y)$ : $f$ est croissante sur $I$.`
],
retenir: r`L'hypothèse « intervalle » sert dès la deuxième étape. Sans elle, $-\dfrac{1}{x}$ sur $\mathbb{R}^*$ est un contre-exemple.`
})
])();
const erreurDerivee04 = () => {
const a = rnd(2, 6), b = rnd(-7, 7, [0]), c = rnd(2, 4) * pick([1, -1]), faux = pick([2, 3, 4]);
const p = a * c, q = a + b * c, d1 = faux === 2 ? [0, a + b] : [p, q], d2 = d1; let z = [-d2[1], d2[0]]; const E = `e^{${co(c)}x}`;
if (!q || a + b === 0) return erreurDerivee04();
const l2 = faux === 2 ? r`$f'(x) = ${a}${E} + (${poly([a, b])})${E}$` : r`$f'(x) = ${a}${E} + (${poly([a, b])}) \times (${c}${E})$`;
const q3 = faux === 2 ? [a, a + b] : faux === 3 ? [p, a - b * c] : [p, q], zero = faux === 4 ? [q3[1], q3[0]] : [-q3[1], q3[0]];
if (!q3[1]) return erreurDerivee04();
return G._errorQuestion({
sujet: 'dériver un produit avec une exponentielle', competence: 'Contrôler une dérivée et ses zéros',
intro: r`Un étudiant étudie $f(x) = (${poly([a, b])})\,${E}$ et cherche où $f'$ s'annule.`,
lignes: [r`$f = uv$ avec $u(x) = ${poly([a, b])}$ et $v(x) = ${E}$, donc $u'(x) = ${a}$.`, l2, r`$f'(x) = (${poly(q3)})\,${E}$`, r`$f'(x) = 0$ si et seulement si $x = ${fr(...zero)}$.`],
fausse: faux, pourquoi: { 2: r`La dérivée de $${E}$ est $${c}${E}$ : il manque le facteur $${c}$.`, 3: r`En mettant $${E}$ en facteur, on trouve $${a} ${pm(c)}(${poly([a, b])}) = ${poly([p, q])}$.`, 4: r`$${poly([p, q])} = 0$ donne $x = ${fr(-q, p)}$ : il y a une erreur de signe.` }[faux],
correction: r`$f'(x) = ${a}${E} ${pm(c)}(${poly([a, b])})${E} = (${poly([p, q])})${E}$. L'exponentielle ne s'annule pas, donc $f'(x) = 0$ si et seulement si $x = ${fr(-q, p)}$.`,
indice: r`Refais le calcul sans regarder les lignes, puis compare.`, indice2: r`$(uv)' = u'v + uv'$ et $(e^{cx})' = c\,e^{cx}$.`
}, 'veto-04', 3);
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_veto-04'(tier) {
return tire(tier, { 1: [deriveeArctan04, tangente04, puissanceFraction04, continuite04, figureSolutions04], 2: [dichotomie04, pic04, equivalentDL04, figureSolutions04, juger04], 3: [equivalentDL04, puissanceX04, raccordC1_04, juger04, ordre04, erreurDerivee04], 4: [troisSolutions04, maxDifference04, ordre04, equivalentDL04, puissanceX04] });
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["veto-04"] = "2dfd20";
