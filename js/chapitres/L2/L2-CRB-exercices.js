// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL2.js, js/complementsL2b.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL2_CRB(tier) {
const more = this._L23_more('L2CRB', tier);
if (more) return more;
if (tier === 1) {
const a = this.randNonZero(-3, 4), b = this.randInt(-3, 3), c = this.randNonZero(-3, 4);
const p = this.randInt(1, 3), q = this.randInt(1, 3), t0 = this.randNonZero(-2, 2);
const vx = a * p * t0 ** (p - 1), vy = c * q * t0 ** (q - 1);
const x = this.poly([[a, this.pow('t', p)], [b, '']]), y = this.coefStr(c, this.pow('t', q));
const ansF = (u, v) => `$\\gamma'(${t0}) = (${u}, ${v})$`;
return this._L23_mcq('L2-CRB', 1, 'Vecteur vitesse d\'un arc paramétré',
'Dériver composante par composante',
`Soit l'arc $\\gamma(t) = (${x}, ${y})$. Calculer le vecteur vitesse $\\gamma'(${t0})$.`,
ansF(vx, vy),
[ansF(a * t0 ** p + b, c * t0 ** q), ansF(vy, vx), ansF(a * t0 ** (p - 1), c * t0 ** (q - 1)), ansF(vx + b, vy), ansF(-vx, vy)],
'$\\gamma\'(t) = (x\'(t), y\'(t))$.',
`$x'(t) = ${p === 1 ? a : this.coefStr(a * p, this.pow('t', p - 1))}$ et $y'(t) = ${q === 1 ? c : this.coefStr(c * q, this.pow('t', q - 1))}$.`,
`$\\gamma'(t) = (${p === 1 ? a : this.coefStr(a * p, this.pow('t', p - 1))}, ${q === 1 ? c : this.coefStr(c * q, this.pow('t', q - 1))})$, donc ${ansF(vx, vy)}.`,
`(${vx};${vy})`, 'Saisir les coordonnées (x;y) du vecteur vitesse.'
);
}
if (tier === 2) {
const [a, b, c] = this.randChoice([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17]]);
const k = this.randInt(1, 3);
const L = 2 * k * c;
const end = k === 1 ? '2\\pi' : `${2 * k}\\pi`;
return this.makeMcq('L2-CRB', 2, 'Longueur d\'une hélice',
'Calculer $L = \\int \\|\\gamma\'(t)\\| \\, dt$',
`Calculer la longueur de l'hélice $\\gamma(t) = (${a}\\cos t, ${a}\\sin t, ${b}t)$ pour $t \\in [0 ; ${end}]$.`,
`$L = ${L}\\pi$`,
[[`$L = ${2 * k * (a + b)}\\pi$`, `La norme du vecteur vitesse n'est pas la somme $${a} + ${b}$ : elle se calcule avec une racine carrée.`], [`$L = ${k * c}\\pi$`, `La vitesse est juste, mais la longueur de l'intervalle $[0 ; ${end}]$ a été divisée par $2$.`], [`$L = ${2 * k * c * c}\\pi$`, 'C\'est l\'intégrale de $\\|\\gamma\'(t)\\|^2$ : la racine carrée a été oubliée.'], [`$L = ${2 * k * a}\\pi$`, `C'est la longueur du cercle de rayon $${a}$ parcouru dans le plan horizontal : la montée, de vitesse $${b}$, n'est pas comptée.`]],
'$L = \\int_a^b \\|\\gamma\'(t)\\| \\, dt$.',
`$\\gamma'(t) = (-${a}\\sin t, ${a}\\cos t, ${b})$.`,
`$\\|\\gamma'(t)\\| = \\sqrt{${a * a}\\sin^2 t + ${a * a}\\cos^2 t + ${b * b}} = \\sqrt{${a * a + b * b}} = ${c}$, constante. Donc $L = ${c} \\times ${end} = ${L}\\pi$.`
);
}
if (tier === 3) {
const fam = this.randChoice(['helix', 'circle', 'parab']);
if (fam === 'helix') {
const a = this.randInt(1, 4), b = this.randInt(1, 4);
const ans = this.frac(a, a * a + b * b);
return this.makeMcq('L2-CRB', 3, 'Courbure d\'une hélice',
'Utiliser $\\kappa = \\frac{\\|\\gamma\' \\wedge \\gamma\'\'\\|}{\\|\\gamma\'\\|^3}$',
`Calculer la courbure de l'hélice $\\gamma(t) = (${this.coefStr(a, '\\cos t')}, ${this.coefStr(a, '\\sin t')}, ${this.coefStr(b, 't')})$.`,
`$\\kappa = ${ans}$`,
[this.frac(b, a * a + b * b), this.frac(1, a), this.frac(a * a, a * a + b * b), this.frac(a, b), this.frac(a + b, a * a + b * b), this.frac(a, (a * a + b * b) ** 2), this.frac(a, a * a + b * b + 1), `\\frac{1}{\\sqrt{${a * a + b * b}}}`].map((x) => `$\\kappa = ${x}$`),
'$\\kappa = \\frac{\\|\\gamma\' \\wedge \\gamma\'\'\\|}{\\|\\gamma\'\\|^3}$.',
`$\\|\\gamma'\\| = \\sqrt{${a * a + b * b}}$ est constante.`,
`$\\|\\gamma' \\wedge \\gamma''\\| = ${a === 1 ? '' : a}\\sqrt{${a * a + b * b}}$ et $\\|\\gamma'\\|^3 = \\left(\\sqrt{${a * a + b * b}}\\right)^3$, donc $\\kappa = \\frac{${a === 1 ? '' : a}\\sqrt{${a * a + b * b}}}{${a * a + b * b}\\sqrt{${a * a + b * b}}} = ${ans}$.`
);
}
if (fam === 'circle') {
const R = this.randInt(2, 9), w = this.randInt(1, 4);
const arg = w === 1 ? 't' : `${w}t`;
return this.makeMcq('L2-CRB', 3, 'Courbure d\'un cercle',
'Calculer la courbure d\'un cercle paramétré',
`Calculer la courbure algébrique de l'arc $\\gamma(t) = (${R}\\cos(${arg}), ${R}\\sin(${arg}))$.`,
`$\\kappa = ${this.frac(1, R)}$`,
[`$\\kappa = ${R}$`, `$\\kappa = ${this.frac(-1, R)}$`, `$\\kappa = ${this.frac(w, R)}$`, `$\\kappa = ${this.frac(1, R * R)}$`, `$\\kappa = ${this.frac(w * w, R)}$`].filter((x) => x !== `$\\kappa = ${this.frac(1, R)}$`),
'Un changement de paramètre régulier qui conserve le sens de parcours ne change pas la courbure algébrique.',
'Pour un arc plan : $\\kappa = \\frac{x\'y\'\' - y\'x\'\'}{(x\'^2 + y\'^2)^{3/2}}$.',
`$x'y'' - y'x'' = ${R * R * w ** 3}$ et $(x'^2 + y'^2)^{3/2} = ${R ** 3 * w ** 3}$, donc $\\kappa = ${this.frac(1, R)}$ : c'est l'inverse du rayon, avec un signe positif car le cercle est parcouru dans le sens direct.`
);
}
const a = this.randNonZero(-4, 4), b = this.randInt(-4, 4);
const x0 = this.frac(-b, 2 * a);
const ans = String(2 * a);
return this.makeMcq('L2-CRB', 3, 'Courbure au sommet d\'une parabole',
'Calculer la courbure algébrique d\'un graphe $y = f(x)$',
`Calculer la courbure algébrique de la courbe $y = ${this.polyX([a, b, 0])}$ en son sommet (abscisse $x = ${x0}$), la courbe étant parcourue dans le sens des $x$ croissants.`,
`$\\kappa = ${ans}$`,
[String(-2 * a), this.frac(1, 2 * a), String(a), String(4 * a), String(2 * a + 1)].map((x) => `$\\kappa = ${x}$`),
'Pour un graphe parcouru dans le sens des $x$ croissants : $\\kappa = \\frac{f\'\'(x)}{(1 + f\'(x)^2)^{3/2}}$.',
'Au sommet, $f\'(x) = 0$.',
`$f''(x) = ${2 * a}$ et $f'(${x0}) = 0$, donc $\\kappa = \\frac{${2 * a}}{1^{3/2}} = ${ans}$${a < 0 ? ' : la courbure est négative car la courbe tourne vers la droite (concavité tournée vers le bas)' : ''}.`
);
}
const [p0, q0, r] = this.randChoice([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10]]);
const p = p0 * this.randChoice([1, -1]), q = q0 * this.randChoice([1, -1]);
let al, be;
do { al = this.randInt(-3, 3); be = this.randInt(-3, 3); } while (p * be - q * al === 0);
const det = 2 * (p * be - q * al), den = r ** 3;
const ans = this.frac(det, den);
return this.makeMcq('L2-CRB', 4, 'Courbure d\'un arc plan',
'Utiliser $\\kappa = \\frac{x\'y\'\' - y\'x\'\'}{(x\'^2 + y\'^2)^{3/2}}$',
`Calculer la courbure algébrique en $t = 0$ de l'arc $\\gamma(t) = (${this.poly([[p, 't'], [al, 't^2']])}, ${this.poly([[q, 't'], [be, 't^2']])})$.`,
`$\\kappa = ${ans}$`,
[this.frac(-det, den), this.frac(det, r * r), this.frac(det, 2 * den), this.frac(2 * (p * be + q * al) || 1, den), this.frac(det, r), this.frac(det * 2, den)].map((x) => `$\\kappa = ${x}$`),
'Calcule $\\gamma\'(0)$ et $\\gamma\'\'(0)$, puis applique la formule de la courbure sans valeur absolue.',
`$\\gamma'(0) = (${p}, ${q})$, de norme $${r}$.`,
`$\\gamma'(0) = (${p}, ${q})$, $\\gamma''(0) = (${2 * al}, ${2 * be})$ : $x'y'' - y'x'' = ${this.paren(p)} \\times ${this.paren(2 * be)} - ${this.paren(q)} \\times ${this.paren(2 * al)} = ${det}$ et $\\|\\gamma'(0)\\|^3 = ${den}$, donc $\\kappa = ${ans}$.`
);
},
_L2CRB_fams(tier) {
return {
1: [this._L2CRB_stat, this._L2CRB_slope, this._L2CRB_sym],
2: [this._L2CRB_pq, this._L2CRB_cycloid, this._L2CRB_asym],
3: [this._L2CRB_unitT, this._L2CRB_radius, this._L2CRB_polarLen],
4: [this._L2CRB_ellipse, this._L2CRB_torsion]
}[tier];
},
_L2CRB_sym() {
const m = this.randInt(1, 3), n = this.randInt(1, 3);
const kind = this.randChoice(['cs', 'ss', 'sc', 'cc']);
const fct = (f, k) => (k === 1 ? `\\${f} t` : `\\${f}(${k}t)`);
const x = fct(kind[0] === 'c' ? 'cos' : 'sin', m), y = fct(kind[1] === 'c' ? 'cos' : 'sin', n);
const OPT = { Ox: 'La symétrie d\'axe $(Ox)$', Oy: 'La symétrie d\'axe $(Oy)$', O: 'La symétrie de centre $O$', id: 'Aucune : $M(-t) = M(t)$ pour tout $t$' };
const key = { cs: 'Ox', sc: 'Oy', ss: 'O', cc: 'id' }[kind];
const sx = kind[0] === 'c' ? 'x(t)' : '-x(t)', sy = kind[1] === 'c' ? 'y(t)' : '-y(t)';
return this.makeMcq('L2-CRB', 1, 'Symétrie d\'un arc paramétré',
'Réduire le plan d\'étude en comparant $M(-t)$ à $M(t)$',
`Soit l'arc $M(t) = (${x}, ${y})$, $t \\in \\mathbb{R}$. Quelle transformation du plan envoie $M(t)$ sur $M(-t)$ pour tout $t$ ?`,
OPT[key],
[['Ox', 'La symétrie d\'axe $(Ox)$ conserve $x$ et change $y$ en $-y$ : est-ce le cas ici quand $t$ devient $-t$ ?'], ['Oy', 'La symétrie d\'axe $(Oy)$ conserve $y$ et change $x$ en $-x$ : est-ce le cas ici quand $t$ devient $-t$ ?'], ['O', 'La symétrie de centre $O$ change les signes des deux coordonnées. Ici, l\'une au moins est une fonction paire de $t$.'], ['id', 'Cela demanderait deux coordonnées paires. Ici, l\'une au moins est un sinus, qui est une fonction impaire.']].filter(([k]) => k !== key).map(([k, t]) => [OPT[k], t]),
'Compare $x(-t)$ à $x(t)$ et $y(-t)$ à $y(t)$ : le cosinus est pair, le sinus est impair.',
`Ici $x(-t) = ${sx}$ : fais de même pour $y$.`,
`$x(-t) = ${sx}$ et $y(-t) = ${sy}$, donc $M(-t) = (${sx}, ${sy})$. ${key === 'id' ? 'Le point est le même : la moitié $[0 ; +\\infty[$ du paramétrage suffit à décrire la courbe.' : `La transformation est donc ${OPT[key].replace('La ', 'la ')} : on étudie l'arc pour $t \\geq 0$, puis on complète par cette symétrie.`}`
);
},
_L2CRB_stat() {
const a = this.randNonZero(-3, 3), c = this.randInt(-3, 3);
const x = this.poly([[1, 't^2'], [-2 * a, 't'], [c, '']]);
const y = this.poly([[1, 't^3'], [-3 * a * a, 't']]);
return this._L23_mcq('L2-CRB', 1, 'Point stationnaire d\'un arc paramétré',
'Résoudre $\\gamma\'(t) = 0$',
`Soit $\\gamma(t) = (${x}, ${y})$. Déterminer l'unique valeur $t_0$ du paramètre pour laquelle $\\gamma'(t_0) = (0, 0)$.`,
`$t_0 = ${a}$`,
[-a, 2 * a, a * a, 0].filter((v) => v !== a).map((v) => `$t_0 = ${v}$`),
'Un point stationnaire annule simultanément $x\'(t)$ et $y\'(t)$.',
`$x'(t) = ${this.poly([[2, 't'], [-2 * a, '']])}$ ne s'annule qu'une fois : vérifie que $y'$ s'annule aussi en ce point.`,
`$x'(t) = 0$ pour $t = ${a}$ et $y'(t) = ${this.poly([[3, 't^2'], [-3 * a * a, '']])}$ s'annule en $t = \\pm ${Math.abs(a)}$. La seule valeur commune est $t_0 = ${a}$.`,
String(a), 'Saisir la valeur de t0.'
);
},
_L2CRB_slope() {
const a = this.randNonZero(-3, 3), b = this.randInt(-3, 3), c = this.randNonZero(-3, 3), d = this.randInt(-3, 3);
let t0;
do { t0 = this.randInt(-2, 2); } while (2 * a * t0 + b === 0);
const x = this.poly([[a, 't^2'], [b, 't']]), y = this.poly([[c, 't^3'], [d, 't']]);
const xp = 2 * a * t0 + b, yp = 3 * c * t0 * t0 + d;
const ans = this.frac(yp, xp);
return this.makeMcq('L2-CRB', 1, 'Pente de la tangente à un arc',
'Calculer la pente $\\frac{y\'(t)}{x\'(t)}$ en un point régulier',
`Soit l'arc $\\gamma(t) = (${x}, ${y})$. Calculer la pente de la tangente au point de paramètre $t = ${t0}$.`,
`$m = ${ans}$`,
[this.frac(xp, yp || 1), this.frac(-yp, xp), String(yp), this.frac(c * t0 ** 3 + d * t0, a * t0 * t0 + b * t0 || 1)].filter((v) => v !== ans).map((v) => `$m = ${v}$`),
'En un point régulier, $\\gamma\'(t)$ dirige la tangente.',
'Si $x\'(t) \\neq 0$, la pente vaut $\\frac{y\'(t)}{x\'(t)}$.',
`$\\gamma'(${t0}) = (${xp}, ${yp})$, donc la pente vaut $\\frac{y'(${t0})}{x'(${t0})} = ${ans}$.`
);
},
_L2CRB_pq() {
const p = this.randChoice([2, 2, 3]), q = this.randInt(p + 1, 5);
if (q % p === 0) return this._L2CRB_pq();
const al = this.randNonZero(-3, 3), be = this.randNonZero(-3, 3), ka = this.randInt(-2, 2);
const x = this.coefStr(al, `t^${p}`), y = this.poly([[be, `t^${q}`], [ka, `t^${p}`]]);
const T = (u, v) => `$(p ; q) = ${this._L23_tup([u, v])}$`;
const nat = p % 2 === 0 ? (q % 2 === 1 ? 'rebroussement de première espèce' : 'rebroussement de seconde espèce') : (q % 2 === 1 ? 'point d\'inflexion' : 'point d\'allure ordinaire');
return this._L23_mcq('L2-CRB', 2, 'Point stationnaire : entiers caractéristiques',
'Déterminer la nature d\'un point stationnaire par développement de Taylor',
`Soit $\\gamma(t) = (${x}, ${y})$, stationnaire en $t = 0$. On note $p$ le plus petit entier tel que $\\gamma^{(p)}(0) \\neq 0$ et $q > p$ le plus petit entier tel que $\\gamma^{(q)}(0)$ ne soit pas colinéaire à $\\gamma^{(p)}(0)$. Donner $(p ; q)$.`,
T(p, q), [T(q, p), T(1, q), T(p, p + 1 === q ? q + 1 : p + 1), T(p - 1, q)].filter((v) => v !== T(p, q)),
'Écris le développement de Taylor de $\\gamma$ en $0$ : $\\gamma(t) = \\sum_k \\frac{t^k}{k!}\\gamma^{(k)}(0)$.',
'Les vecteurs $\\gamma^{(k)}(0)$ se lisent sur les coefficients de $t^k$ dans chaque composante.',
`Le premier vecteur non nul est le coefficient de $t^{${p}}$ : $(${al}, ${ka})$ à un facteur près, donc $p = ${p}$. Le coefficient de $t^{${q}}$ est proportionnel à $(0, ${be})$, non colinéaire au précédent : $q = ${q}$. Avec $p$ ${p % 2 ? 'impair' : 'pair'} et $q$ ${q % 2 ? 'impair' : 'pair'}, c'est un ${nat}.`,
`(${p};${q})`, 'Saisir (p;q).'
);
},
_L2CRB_asym() {
let a, m, b, c;
do { a = this.randNonZero(-3, 3); m = this.randNonZero(-3, 3); b = this.randInt(-4, 4); c = this.randNonZero(-5, 5); } while (c === m * a);
const ft = (k) => `${k < 0 ? ' - ' : ' + '}\\frac{${Math.abs(k)}}{t}`;
const lead = (k) => `${k < 0 ? '-' : ''}\\frac{${Math.abs(k)}}{t}`;
const x = `t${ft(a)}`;
const y = `${this.poly([[m, 't'], [b, '']])}${ft(c)}`;
const k = c - m * a;
const diff = b === 0 ? lead(k) : `${b}${ft(k)}`;
const mx = `${m > 0 ? '-' : '+'} ${Math.abs(m) === 1 ? '' : Math.abs(m)}x(t)`;
const T = (u, v) => `$(\\alpha ; \\beta) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L2-CRB', 2, 'Asymptote oblique d\'un arc paramétré',
'Étudier une branche infinie avec $\\frac{y}{x}$ puis $y - \\alpha x$',
`Soit l'arc $\\gamma(t) = \\left(${x},\\ ${y}\\right)$, $t > 0$. Quand $t \\to +\\infty$, la courbe admet une asymptote d'équation $y = \\alpha x + \\beta$. Donner $(\\alpha ; \\beta)$.`,
T(m, b),
[T(b, m), T(m, -b), T(m, c), T(1, b), T(m, b + 1)].filter((v) => v !== T(m, b)),
'Calcule la limite de $\\frac{y(t)}{x(t)}$ : elle donne le coefficient directeur $\\alpha$.',
'Une fois $\\alpha$ trouvé, calcule la limite de $y(t) - \\alpha\\, x(t)$.',
`Quand $t \\to +\\infty$, $x(t) \\sim t$ et $y(t) \\sim ${this.coefStr(m, 't')}$, donc $\\frac{y(t)}{x(t)} \\to ${m}$ : $\\alpha = ${m}$. Puis $y(t) ${mx} = ${diff} \\to ${b}$ : $\\beta = ${b}$. L'asymptote est $y = ${this.poly([[m, 'x'], [b, '']])}$.`,
`(${m};${b})`, 'Saisir (α;β).'
);
},
_L2CRB_cycloid() {
const R = this.randInt(1, 5), k = this.randInt(1, 3);
const L = 8 * k * R;
const end = k === 1 ? '2\\pi' : `${2 * k}\\pi`;
return this.makeMcq('L2-CRB', 2, 'Longueur d\'arches de cycloïde',
'Calculer une longueur d\'arc avec $1 - \\cos t = 2\\sin^2\\frac{t}{2}$',
`Calculer la longueur de la cycloïde $\\gamma(t) = (${this.coefStr(R, '(t - \\sin t)')}, ${this.coefStr(R, '(1 - \\cos t)')})$ pour $t \\in [0 ; ${end}]$.`,
`$L = ${L}$`,
[[8 * R, 'C\'est la longueur d\'une seule arche : combien d\'arches l\'intervalle donné contient-il ?'], [4 * k * R, 'Il manque un facteur $2$ : une primitive de $\\sin\\frac{t}{2}$ est $-2\\cos\\frac{t}{2}$.'], [2 * k * R, 'Cette longueur est trop petite : elle est inférieure à la distance en ligne droite entre les extrémités de l\'arc.'], [16 * k * R, 'Un facteur $2$ est compté en trop : $\\sqrt{2(1 - \\cos t)} = 2\\left|\\sin\\frac{t}{2}\\right|$, et la valeur absolue s\'intègre ensuite sur chaque arche.']].filter(([v]) => v !== L).map(([v, m]) => [`$L = ${v}$`, m]),
'$L = \\int \\|\\gamma\'(t)\\| \\, dt$ et $\\|\\gamma\'(t)\\|^2 = 2R^2(1 - \\cos t)$.',
'$\\sqrt{2(1 - \\cos t)} = 2\\left|\\sin\\frac{t}{2}\\right|$, et $\\int_0^{2\\pi} \\sin\\frac{t}{2} \\, dt = 4$.',
`$\\|\\gamma'(t)\\| = ${2 * R}\\left|\\sin\\frac{t}{2}\\right|$ ; chaque arche (intervalle de longueur $2\\pi$) a pour longueur $${2 * R} \\times 4 = ${8 * R}$. Avec $${k}$ arche${k > 1 ? 's' : ''} : $L = ${L}$.`
);
},
_L2CRB_unitT() {
const [p0, q0, r] = this.randChoice([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 6, 10], [6, 8, 10]]);
const p = p0 * this.randChoice([1, -1]), q = q0 * this.randChoice([1, -1]);
const al = this.randInt(-3, 3), be = this.randInt(-3, 3);
const T = (u, v) => `$T(0) = ${this._L23_tup([u, v])}$`;
return this._L23_mcq('L2-CRB', 3, 'Vecteur tangent unitaire (repère de Frenet)',
'Normaliser le vecteur vitesse',
`Soit l'arc $\\gamma(t) = (${this.poly([[p, 't'], [al, 't^2']])}, ${this.poly([[q, 't'], [be, 't^2']])})$. Déterminer le vecteur tangent unitaire $T(0) = \\frac{\\gamma'(0)}{\\|\\gamma'(0)\\|}$.`,
T(this.frac(p, r), this.frac(q, r)),
[T(this.frac(q, r), this.frac(p, r)), T(p, q), T(this.frac(p, r * r), this.frac(q, r * r)), T(this.frac(-q, r), this.frac(p, r))],
'Calcule $\\gamma\'(0)$ en dérivant chaque composante.',
'Divise ce vecteur par sa norme euclidienne.',
`$\\gamma'(0) = (${p}, ${q})$ et $\\|\\gamma'(0)\\| = \\sqrt{${p * p} + ${q * q}} = ${r}$, donc $T(0) = ${this._L23_tup([this.frac(p, r), this.frac(q, r)])}$. Le vecteur normal $N(0)$ s'obtient par rotation de $+\\frac{\\pi}{2}$.`,
`(${this._L23_fin(p, r)};${this._L23_fin(q, r)})`, 'Saisir (a;b), fractions acceptées (par exemple (3/5;-4/5)).'
);
},
_L2CRB_radius() {
const [sn, sd, hn] = this.randChoice([[3, 4, 5], [4, 3, 5], [0, 1, 1]]);
const a = this.randNonZero(-2, 2);
const sgn = this.randChoice([1, -1]);
const x0 = this.frac(sgn * sn, 2 * a * sd);
const num = hn ** 3, den = sd ** 3 * 2 * Math.abs(a);
const ans = this.frac(num, den);
return this.makeMcq('L2-CRB', 3, 'Rayon de courbure d\'une parabole',
'Utiliser $R = \\frac{(1 + f\'(x)^2)^{3/2}}{|f\'\'(x)|}$',
`Calculer le rayon de courbure de la courbe $y = ${this.coefStr(a, 'x^2')}$ au point d'abscisse $x = ${x0}$.`,
`$R = ${ans}$`,
[this.frac(den, num), this.frac(hn * hn, sd * sd * 2 * Math.abs(a)), this.frac(num, sd ** 3), this.frac(num, den * 2)].filter((v) => v !== ans).map((v) => `$R = ${v}$`),
'Le rayon de courbure est $R = \\frac{1}{|\\kappa|}$, avec $\\kappa = \\frac{f\'\'(x)}{(1 + f\'(x)^2)^{3/2}}$ pour un graphe.',
`Calcule $f'(${x0})$ puis $1 + f'(${x0})^2$, qui est ici un carré parfait de rationnel.`,
`$f'(x) = ${this.coefStr(2 * a, 'x')}$ vaut $${this.frac(sgn * sn, sd)}$, donc $1 + f'^2 = ${this.frac(hn * hn, sd * sd)}$ et $(1 + f'^2)^{3/2} = ${this.frac(num, sd ** 3)}$ ; $|f''| = ${2 * Math.abs(a)}$, d'où $R = ${ans}$.`
);
},
_L2CRB_polarLen() {
const R = this.randInt(1, 9);
const fam = this.randChoice(['card', 'cercle', 'sin3']);
const pi = (n, d) => { const s = this.frac(n, d); return s === '1' ? '\\pi' : `${s}\\pi`; };
const L = (s) => `$L = ${s}$`;
const h1 = 'Pour une courbe polaire, $L = \\int \\sqrt{r(\\theta)^2 + r\'(\\theta)^2}\\, d\\theta$.';
const skill = 'Utiliser $L = \\int \\sqrt{r^2 + r\'^2}\\, d\\theta$';
const title = 'Longueur d\'une courbe polaire';
const instr = 'Saisir la valeur exacte, éventuellement avec π (par exemple 6π ou 9π/2).';
const R2 = R === 1 ? '' : String(R * R);
if (fam === 'card') {
const ans = String(8 * R);
return this._L23_mcq('L2-CRB', 3, title, skill,
`Calculer la longueur de la courbe polaire $r(\\theta) = ${this.coefStr(R, '(1 + \\cos\\theta)')}$, $\\theta \\in [0 ; 2\\pi]$.`,
L(ans),
[4 * R, 2 * R, 16 * R, 8 * R + 1].map((v) => L(String(v))),
h1,
`Ici $r^2 + r'^2 = ${R === 4 ? '2 \\times 4^2' : 2 * R * R}(1 + \\cos\\theta)$, puis utilise $1 + \\cos\\theta = 2\\cos^2\\frac{\\theta}{2}$.`,
`$r^2 + r'^2 = ${2 * R * R}(1 + \\cos\\theta) = ${4 * R * R}\\cos^2\\frac{\\theta}{2}$, donc $\\|M'(\\theta)\\| = ${2 * R}\\left|\\cos\\frac{\\theta}{2}\\right|$. Comme $\\int_0^{2\\pi} \\left|\\cos\\frac{\\theta}{2}\\right| d\\theta = 4$, on obtient $L = ${ans}$.`,
ans, 'Saisir la valeur exacte.'
);
}
if (fam === 'cercle') {
const ans = pi(2 * R, 1);
return this._L23_mcq('L2-CRB', 3, title, skill,
`Calculer la longueur de la courbe polaire $r(\\theta) = ${this.coefStr(2 * R, '\\cos\\theta')}$, $\\theta \\in \\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]$.`,
L(ans),
[L(pi(R, 1)), L(pi(4 * R, 1)), L(String(2 * R)), L(pi(2 * R + 1, 1))],
h1,
'Simplifie $r^2 + r\'^2$ avec $\\cos^2\\theta + \\sin^2\\theta = 1$ : la vitesse est constante.',
`$r^2 + r'^2 = ${4 * R * R}$, donc $\\|M'(\\theta)\\| = ${2 * R}$ sur un intervalle de longueur $\\pi$ : $L = ${ans}$. C'est un cercle de rayon $${R}$, parcouru une fois.`,
`${2 * R}π`, instr
);
}
const ans = pi(3 * R, 2);
return this._L23_mcq('L2-CRB', 3, title, skill,
`Calculer la longueur de la courbe polaire $r(\\theta) = ${this.coefStr(R, '\\sin^3\\frac{\\theta}{3}')}$, $\\theta \\in [0 ; 3\\pi]$.`,
L(ans),
[L(pi(3 * R, 4)), L(pi(3 * R, 1)), L(pi(R, 2)), L(this.frac(3 * R, 2))],
h1,
`Ici $r^2 + r'^2 = ${R2}\\sin^4\\frac{\\theta}{3}$ après factorisation.`,
`$r'(\\theta) = ${this.coefStr(R, '\\sin^2\\frac{\\theta}{3}\\cos\\frac{\\theta}{3}')}$, donc $r^2 + r'^2 = ${R2}\\sin^4\\frac{\\theta}{3}$ et $\\|M'(\\theta)\\| = ${this.coefStr(R, '\\sin^2\\frac{\\theta}{3}')}$. Avec $\\int_0^{3\\pi} \\sin^2\\frac{\\theta}{3}\\, d\\theta = \\frac{3\\pi}{2}$, on obtient $L = ${ans}$.`,
R % 2 === 0 ? `${3 * R / 2}π` : `${3 * R}π/2`, instr
);
},
_L2CRB_ellipse() {
let a, b;
do { a = this.randInt(1, 6); b = this.randInt(1, 6); } while (a === b);
const at = this.randChoice(['A', 'B']);
const ans = at === 'A' ? this.frac(a, b * b) : this.frac(b, a * a);
return this.makeMcq('L2-CRB', 4, 'Courbure d\'une ellipse en un sommet',
'Calculer $\\kappa = \\frac{x\'y\'\' - y\'x\'\'}{(x\'^2 + y\'^2)^{3/2}}$',
`Calculer la courbure algébrique de l'ellipse $\\gamma(t) = (${this.coefStr(a, '\\cos t')}, ${this.coefStr(b, '\\sin t')})$ au sommet ${at === 'A' ? `$(${a}, 0)$` : `$(0, ${b})$`}.`,
`$\\kappa = ${ans}$`,
[at === 'A' ? this.frac(b, a * a) : this.frac(a, b * b), this.frac(1, a), this.frac(1, b), this.frac(a * b, a * a + b * b)].filter((v) => v !== ans).map((v) => `$\\kappa = ${v}$`),
`Le sommet ${at === 'A' ? `$(${a}, 0)$` : `$(0, ${b})$`} correspond à $t = ${at === 'A' ? '0' : '\\frac{\\pi}{2}'}$.`,
'$x\'y\'\' - y\'x\'\' = ab$ pour tout $t$.',
`$x'y'' - y'x'' = ${a * b}$ et en ce point $\\|\\gamma'\\| = ${at === 'A' ? b : a}$, donc $\\kappa = \\frac{${a * b}}{${at === 'A' ? b : a}^3} = ${ans}$.`
);
},
_L2CRB_torsion() {
const a = this.randInt(1, 4), b = this.randNonZero(-4, 4);
const ans = this.frac(b, a * a + b * b);
return this.makeMcq('L2-CRB', 4, 'Torsion d\'une hélice',
'Calculer $\\tau = \\frac{\\det(\\gamma\', \\gamma\'\', \\gamma\'\'\')}{\\|\\gamma\' \\wedge \\gamma\'\'\\|^2}$',
`Calculer la torsion de l'hélice $\\gamma(t) = (${this.coefStr(a, '\\cos t')}, ${this.coefStr(a, '\\sin t')}, ${this.coefStr(b, 't')})$.`,
`$\\tau = ${ans}$`,
[this.frac(a, a * a + b * b), this.frac(b, a * a), this.frac(1, b), this.frac(-b, a * a + b * b)].filter((v) => v !== ans).map((v) => `$\\tau = ${v}$`),
'Calcule $\\gamma\'$, $\\gamma\'\'$ et $\\gamma\'\'\'$.',
`$\\|\\gamma' \\wedge \\gamma''\\|^2 = ${a * a}(${a * a} + ${b * b})$.`,
`$\\det(\\gamma', \\gamma'', \\gamma''') = ${a * a * b}$ et $\\|\\gamma' \\wedge \\gamma''\\|^2 = ${a * a * (a * a + b * b)}$, donc $\\tau = ${ans}$ (constante, comme la courbure $${this.frac(a, a * a + b * b)}$).`
);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const par = (n) => (n < 0 ? `(${n})` : `${n}`);
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const lin = (c, v) => {
let s = '';
c.forEach((k, i) => {
if (!k) return;
const a = Math.abs(k), t = (a === 1 && v[i] ? '' : a) + v[i];
s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t;
});
return s || '0';
};
const fac = (a) => (a ? `(X ${pm(-a)})` : 'X');
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const vec = (l) => `(${l.join(', ')})`;
const rep = (l) => `(${l.join(';')})`;
const img = (A, x) => A.map((l) => l.reduce((s, c, j) => s + c * x[j], 0));
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const propo = (t, v, p) => ({ t, v, p });
const juger = (o) => {
const k = rnd(1, 3);
return G._multiQuestion({
titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: melange(o.vrai).slice(0, k).concat(melange(o.faux).slice(0, 4 - k))
});
};
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
const manque = (banque, indice, indice2) => {
const b = pick(banque);
return qcm({
title: 'Hypothèse manquante', skill: 'Repérer l\'hypothèse dont dépend un théorème',
statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\nIl manque une hypothèse. **Laquelle permet de conclure ?**`,
options: b.h, explanations: b.f && ['', ...b.f], hint1: indice, hint2: b.i || indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
});
};
const grand = (A) => Math.max(...A.flat().map(Math.abs));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="4" fill="${c}"/>`;
const plan = (xmin, xmax, ymin, ymax, u, gx = 14, gy = 12) => {
const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
};
const plus = (k, s) => (k ? ` ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}${s}` : '');
const poids = (a, forme) => a.map((x, i) => {
const [p, q] = a.filter((_, j) => j !== i), D = (x - p) * (x - q);
if (forme.t === 'val') return [(forme.c - p) * (forme.c - q), D];
if (forme.t === 'der') return [2 * forme.c - p - q, D];
const [A, B] = forme.b; return [2 * (B ** 3 - A ** 3) - 3 * (p + q) * (B * B - A * A) + 6 * p * q * (B - A), 6 * D];
});
const trois = (titre, competence, a, forme, but, hint) => {
const w = poids(a, forme), t3 = w.map(([n, d]) => ff(n, d)), D0 = (a[0] - a[1]) * (a[0] - a[2]);
return exo({
title: titre, skill: competence,
statement: r`Il existe un unique triplet de réels $(\alpha ; \beta ; \gamma)$ tel que, pour tout $P \in \mathbb{R}_2[X]$,
$$${but} = ${[r`\alpha`, r`\beta`, r`\gamma`].map((l, i) => `${l}\\,P(${a[i]})`).join(' + ')}.$$

**Donner $(\alpha ; \beta ; \gamma)$.**

*Fractions irréductibles si nécessaire, par exemple (1/2 ; 3 ; -1).*`,
answer: rep(w.map(([n, d]) => qa(n, d))), placeholder: '(α ; β ; γ)',
hint1: 'On peut remplacer $P$ par $1$, $X$ et $X^2$, ou utiliser les polynômes de Lagrange.', hint2: hint,
solution: r`Les évaluations en $${a[0]}$, $${a[1]}$ et $${a[2]}$ forment une base du dual de $\mathbb{R}_2[X]$. C'est la base duale des polynômes de Lagrange $(L_0, L_1, L_2)$. Le premier est
$$L_0 = \frac{1}{${D0}}${fac(a[1])}${fac(a[2])}.$$

On remplace $P$ par $L_0$ : il vaut $1$ en $${a[0]}$ et $0$ en $${a[1]}$ et $${a[2]}$. Le membre de droite devient $\alpha$, et le membre de gauche se calcule : $\alpha = ${t3[0]}$.

On fait de même avec $L_1$ et $L_2$ : $\beta = ${t3[1]}$ et $\gamma = ${t3[2]}$.

**Contrôle.** Pour $P = 1$, la somme $\alpha + \beta + \gamma$ doit être égale à $${forme.t === 'val' ? 1 : forme.t === 'der' ? 0 : forme.b[1] - forme.b[0]}$ : c'est bien le cas.`.replace(r`\frac{1}{1}`, '').replace(r`\frac{1}{-1}`, '-')
});
};
const vecF = (l) => `\\left(${l.map(([n, d]) => ff(n, d)).join(', ')}\\right)`;
const prod = (u, v) => u.map((x, i) => (x && v[i] ? `${par(x)} \\times ${par(v[i])}` : '')).filter(Boolean).join(' + ') || '0';
const DEG3 = ['t^3', 't^2', 't', ''];
const derive = (c) => c.slice(0, -1).map((x, i) => x * (c.length - 1 - i));
const val = (c, t) => c.reduce((s, x) => s * t + x, 0);
const arc = (X, Y) => `\\left(${lin(X, DEG3.slice(4 - X.length))},\\ ${lin(Y, DEG3.slice(4 - Y.length))}\\right)`;
const FR = (v) => String(R2(v)).replace('.', ',').replace(/^-0$/, '0');
const tangenteParam = () => {
const h = Math.random() < 0.5, t0 = rnd(-4, 5, [0]), a = pick([1, 2, -1, -2, 3]), nul = [a, -2 * a * t0, rnd(-4, 5)]; let b, c; do { b = pick([1, -1, 2, 3]); c = rnd(-6, 6, [0]); } while (2 * b * t0 + c === 0);
const autre = [b, c, rnd(-4, 5)], X = h ? autre : nul, Y = h ? nul : autre;
return exo({
title: 'Tangente parallèle à un axe', skill: 'Repérer une tangente horizontale ou verticale',
statement: r`Soit l'arc $\gamma(t) = ${arc(X, Y)}$, avec $t \in \mathbb{R}$.

**Pour quelle valeur de $t$ sa tangente est-elle ${h ? 'horizontale' : 'verticale'} ?**`,
answer: String(t0), placeholder: 'Un entier',
hint1: r`Calcule $\gamma'(t) = (x'(t), y'(t))$. Quelle coordonnée doit être nulle pour cette direction ?`, hint2: h ? r`Tangente horizontale : $y'(t) = 0$ et $x'(t) \neq 0$.` : r`Tangente verticale : $x'(t) = 0$ et $y'(t) \neq 0$.`,
solution: r`$\gamma'(t) = ${arc([0, ...derive(X)].slice(-2), [0, ...derive(Y)].slice(-2))}$.

La tangente est ${h ? 'horizontale' : 'verticale'} quand $${h ? 'y' : 'x'}'(t) = 0$, c'est-à-dire $${lin(derive(nul), ['t', ''])} = 0$ : $t = ${t0}$.

Il faut vérifier que l'autre coordonnée n'est pas nulle : $${h ? 'x' : 'y'}'(${t0}) = ${val(derive(autre), t0)} \neq 0$. Le point est régulier, la conclusion est valable.`
});
};
const pointPolaire = () => {
const a = rnd(-3, 4), b = rnd(-4, 4, [0]), f = pick([[r`\cos\theta`, Math.cos], [r`\sin\theta`, Math.sin], [r`\cos(2\theta)`, (t) => Math.cos(2 * t)]]), [k, nomT] = pick([[0, '0'], [1, r`\frac{\pi}{2}`], [2, r`\pi`], [3, r`\frac{3\pi}{2}`]]), t = k * Math.PI / 2;
const c = Math.round(f[1](t)) + 0, ra = a + b * c, u = [[1, 0], [0, 1], [-1, 0], [0, -1]][k], M = u.map((x) => x * ra + 0);
if (!ra || !c || ra > 0 && Math.random() < 0.6) return pointPolaire();
return exo({
title: 'Placer un point d\'une courbe polaire', skill: 'Passer des coordonnées polaires aux coordonnées cartésiennes',
statement: r`Soit la courbe d'équation polaire $r(\theta) = ${lin([a, b], ['', f[0]])}$.

**Donner les coordonnées cartésiennes $(x ; y)$ du point de paramètre $\theta = ${nomT}$.**`,
answer: rep(M), placeholder: '(x ; y)',
hint1: r`Calcule d'abord $r(\theta)$ pour cet angle, avec son signe.`, hint2: r`$M(\theta) = r(\theta)\,\vec{u}(\theta)$, avec $\vec{u}(\theta) = (\cos\theta, \sin\theta)$. Si $r(\theta) < 0$, le point est du côté opposé à $\vec{u}(\theta)$.`,
solution: r`$r\left(${nomT}\right) = ${lin([a, b], ['', r`\times ${par(c)}`]).replace(/(^|[-+] ?)\\times \((-?\d+)\)|(^|[-+] ?)\\times (\d+)/, (_, s, x, s2, y) => (s ?? s2) + (x ? `(${x})` : y))} = ${ra}$ et $\vec{u}\left(${nomT}\right) = ${vec(u)}$.

Donc $M = ${par(ra)}\,${vec(u)} = ${vec(M)}$.

${ra < 0 ? r`Ici $r < 0$ : le point est du côté opposé à $\vec{u}(\theta)$, à la distance $${-ra}$ du pôle.` : r`Ici $r > 0$ : le point est du même côté que $\vec{u}(\theta)$, à la distance $${ra}$ du pôle.`}`
});
};
const normaleCourbe = () => {
const [p, q, n] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [8, 15, 17], [12, 5, 13], [1, 0, 1], [0, 1, 1]]), s = [pick([1, -1]), pick([1, -1])], k = n > 5 ? 1 : rnd(1, 2), d = [k * p * s[0], k * q * s[1]], t0 = rnd(-2, 2);
const mk = (v) => { const a = rnd(-3, 3, [0]); return [a, v - 2 * a * t0, rnd(-3, 4)]; }, X = mk(d[0]), Y = mk(d[1]);
return exo({
title: 'Vecteur normal du repère de Frenet', skill: 'Construire le repère de Frenet en un point',
statement: r`Soit l'arc $\gamma(t) = ${arc(X, Y)}$, orienté dans le sens des $t$ croissants.

**Donner les coordonnées de $\vec{N}$ au point de paramètre $t = ${t0}$.**

*Fractions irréductibles si nécessaire, par exemple (3/5 ; -4/5).*`,
answer: rep([qa(-d[1], k * n), qa(d[0], k * n)]), placeholder: '(a ; b)',
hint1: r`Commence par le vecteur tangent unitaire $\vec{T}$, obtenu à partir de $\gamma'(${t0})$.`, hint2: r`$\vec{N}$ est l'image de $\vec{T}$ par la rotation d'angle $+\frac{\pi}{2}$ : si $\vec{T} = (a, b)$, alors $\vec{N} = (-b, a)$.`,
solution: r`$\gamma'(t) = ${arc(derive(X), derive(Y))}$, donc $\gamma'(${t0}) = ${vec(d)}$, de norme $${k * n}$.

$\vec{T} = ${vecF([[d[0], k * n], [d[1], k * n]])}$. On tourne d'un quart de tour dans le sens direct :
$$\vec{N} = ${vecF([[-d[1], k * n], [d[0], k * n]])}.$$

**Contrôle.** $\langle \vec{T}, \vec{N} \rangle = 0$ et $\det(\vec{T}, \vec{N}) = 1$.`
});
};
const NATURES = ['Un point ordinaire.', 'Un point d\'inflexion.', 'Un rebroussement de première espèce.', 'Un rebroussement de seconde espèce.'];
const pointStationnaire = () => {
const cas = rnd(0, 3), sx = pick([1, -1]), sy = pick([1, -1]), a = rnd(-6, 6) * 5 * Math.PI / 180, f = [(h) => [h, 0.8 * h * h], (h) => [h, 0.9 * h ** 3], (h) => [h * h, 0.75 * h ** 3], (h) => [h * h, 0.62 * h ** 4 + 0.33 * h ** 5]][cas];
const W = 280, H = 210, pos = (x, y) => [W / 2 + 105 * (x * Math.cos(a) - y * Math.sin(a)), H / 2 - 105 * (x * Math.sin(a) + y * Math.cos(a))], M = (h) => { const [x, y] = f(h); return pos(sx * x, sy * y); };
const pts = [...Array(81)].map((_, i) => M(-1 + i / 40).map(R2).join(',')).join(' '), g = pos(-1.15, 0), e = pos(1.15, 0), O = pos(0, 0), cote = (h) => { const [x, y] = f(h); return `${sx * x < 0 ? 'à gauche' : 'à droite'} de A et ${sy * y > 0 ? 'au-dessus' : 'au-dessous'} de la tangente`; };
const fig = svg(W, H, `Une courbe passe au point A, où sa tangente est tracée en pointillés et fait un angle de ${Math.round(a * 180 / Math.PI)} degrés avec l'horizontale. Juste avant A, la courbe est ${cote(-0.7)}. Juste après A, elle est ${cote(0.7)}.`,
L(g[0], g[1], e[0], e[1], { c: SOFT, w: 1.6, d: '6 4' }) + `<polyline points="${pts}" fill="none" stroke="${BLUE}" stroke-width="2.8" stroke-linejoin="round"/>` + dot(O[0], O[1], RED) + T(O[0] - 4, O[1] - 12, 'A', { c: RED }));
const par2 = [['impair', 'pair'], ['impair', 'impair'], ['pair', 'impair'], ['pair', 'pair']][cas];
return qcm({
title: 'Nature d\'un point lue sur une figure', skill: 'Relier l\'allure d\'une courbe aux parités de p et q',
statement: r`Voici une courbe paramétrée près de l'un de ses points, avec sa tangente en pointillés.${fig}**Quelle est la nature du point $A$ ?**`,
options: [NATURES[cas], ...NATURES.filter((_, i) => i !== cas)],
explanations: ['', ...NATURES.map((_, i) => ((i < 2) !== (cas < 2)
? i < 2 ? r`En un tel point, la courbe avancerait toujours dans le même sens le long de sa tangente. Suis-la avec le doigt : elle fait demi-tour en $A$.` : r`À un rebroussement, la courbe fait demi-tour. Suis-la avec le doigt : ici, elle continue dans le même sens le long de sa tangente.`
: [r`En un point ordinaire, la courbe reste du même côté de sa tangente. Compare sa position avant et après $A$.`, r`En un point d'inflexion, la courbe traverse sa tangente. Compare sa position avant et après $A$.`, r`Dans un rebroussement de première espèce, les deux branches sont de part et d'autre de la tangente. Regarde où elles sont ici.`, r`Dans un rebroussement de seconde espèce, les deux branches sont du même côté de la tangente. Regarde où elles sont ici.`][i])).filter((_, i) => i !== cas)],
hint1: 'Suis la courbe avec le doigt. Au point $A$, est-ce qu\'elle continue dans le même sens ou est-ce qu\'elle fait demi-tour ?', hint2: 'Regarde ensuite si elle traverse sa tangente ou si elle reste du même côté.',
solution: r`${cas < 2 ? 'La courbe continue dans le même sens en $A$' : 'La courbe fait demi-tour en $A$ : c\'est un rebroussement'}. ${cas === 0 ? 'Elle reste d\'un seul côté de sa tangente : c\'est un point ordinaire.' : cas === 1 ? 'Elle traverse sa tangente : c\'est un point d\'inflexion.' : cas === 2 ? 'Les deux branches sont de part et d\'autre de la tangente : il est de première espèce.' : 'Les deux branches sont du même côté de la tangente : il est de seconde espèce.'}

Avec les entiers caractéristiques : $p$ est ${par2[0]} (${cas < 2 ? 'la courbe avance le long de la tangente' : 'elle revient en arrière le long de la tangente'}) et $q$ est ${par2[1]} (${par2[1] === 'pair' ? 'elle reste du même côté' : 'elle change de côté'}).`
});
};
const LISSAJOUS = [[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, 4], [3, 4], [4, 3], [4, 1]];
const lissa = ([a, b]) => r`$\big(${a === 1 ? r`\cos t` : r`\cos(${a}t)`},\ ${b === 1 ? r`\sin t` : r`\sin(${b}t)`}\big)$`;
const contacts = ([a, b]) => {
const tri = (l) => [...new Set(l.map((x) => Math.round(x * 100) / 100 + 0))].sort((x, y) => x - y);
return [tri([...Array(b)].map((_, k) => Math.cos(a * (Math.PI / 2 + 2 * k * Math.PI) / b))), tri([...Array(a)].map((_, k) => Math.sin(b * 2 * k * Math.PI / a)))];
};
const associerCourbe = () => {
const l = melange(LISSAJOUS).slice(0, 4), [a, b] = l[0], U = 95, C = 118, X = (x) => C + U * x, Y = (y) => C - U * y, [haut, droite] = contacts(l[0]);
const pts = [...Array(361)].map((_, i) => { const t = i * Math.PI / 180; return `${R2(X(Math.cos(a * t)))},${R2(Y(Math.sin(b * t)))}`; }).join(' '), dit = (x) => x.map(FR).join(' ; ');
const fig = svg(2 * C, 2 * C, `Courbe tracée dans le carré où x et y sont compris entre -1 et 1. Elle touche le côté supérieur, y = 1, aux points d'abscisses ${dit(haut)}. Elle touche le côté droit, x = 1, aux points d'ordonnées ${dit(droite)}.`,
`<rect x="${X(-1)}" y="${Y(1)}" width="${2 * U}" height="${2 * U}" fill="none" stroke="${SOFT}" stroke-width="1.2" stroke-dasharray="5 4"/>` + L(X(-1.15), Y(0), X(1.15), Y(0), { c: SOFT, w: 1.2 }) + L(X(0), Y(-1.15), X(0), Y(1.15), { c: SOFT, w: 1.2 }) + `<polyline points="${pts}" fill="none" stroke="${BLUE}" stroke-width="2.4"/>` + haut.map((x) => dot(X(x), Y(1), RED)).join('') + droite.map((y) => dot(X(1), Y(y), GREEN)).join('') + T(X(1) + 9, Y(0) + 15, '1', { s: 12, w: 500 }) + T(X(0) - 9, Y(1) - 5, '1', { s: 12, w: 500 }));
const liste = (l, mot, lieu) => `Cela donne ${l.length > 1 ? `$${l.length}$ points distincts` : 'un seul point'} ${lieu}, ${mot}${l.length > 1 ? 's' : ''} ${l.every(Number.isInteger) ? '' : 'environ '}${l.map((x) => `$${FR(x).replace(',', '{,}')}$`).join(', ')}.`;
return qcm({
title: 'Associer une courbe à son paramétrage', skill: 'Lire des tangentes et des contacts sur une courbe',
statement: r`La courbe ci-dessous est parcourue quand $t$ décrit $[0 ; 2\pi]$. Ses contacts avec les côtés $y = 1$ et $x = 1$ du carré sont marqués.${fig}**Quel est son paramétrage ?**`,
options: l.map(lissa),
explanations: ['', ...l.slice(1).map((x) => {
const [h, d] = contacts(x), i = dit(h) === dit(haut) ? 1 : 0, v = [h, d][i], c = v.map((t) => `$${FR(t).replace(',', '{,}')}$`).join(', ');
return r`Avec ce paramétrage, la courbe toucherait le côté $${i ? 'x' : 'y'} = 1$ ${v.length > 1 ? 'aux points' : 'au seul point'} ${i ? 'd\'ordonnée' : 'd\'abscisse'}${v.length > 1 ? 's' : ''} ${c}. Compare avec les points marqués.`;
})],
hint1: 'Cherche, pour chaque paramétrage, les points où $y$ est maximal et ceux où $x$ est maximal.', hint2: r`$\sin(bt) = 1$ a $b$ solutions sur un tour, et $\cos(at) = 1$ en a $a$. Attention : deux solutions peuvent donner le même point.`,
solution: r`Le bon paramétrage est ${lissa(l[0])}. On le vérifie sur les points de contact.

• $y = 1$ pour ${b === 1 ? r`$t = \frac{\pi}{2}$` : r`$${b}$ valeurs de $t$, à partir de $t = \frac{\pi}{${2 * b}}$`}. ${liste(haut, 'd\'abscisse', 'en haut du carré')}

• $x = 1$ pour ${a === 1 ? '$t = 0$' : r`$${a}$ valeurs de $t$ sur $[0 ; 2\pi[$, à partir de $t = 0$`}. ${liste(droite, 'd\'ordonnée', 'à droite')}

Les trois autres paramétrages ne donnent pas les mêmes points de contact.`
});
};
const equationTangente = () => {
let t0, dx, m, X, Y; do { t0 = rnd(-2, 3); dx = pick([1, 2, -1, -2, 3]); m = rnd(-4, 4, [0]); const a = rnd(-2, 2, [0]), c = pick([1, -1, 1]); X = [a, dx - 2 * a * t0, rnd(-3, 4)]; Y = [c, 0, m * dx - 3 * c * t0 * t0, rnd(-4, 5)]; } while (Math.abs(Y[2]) > 20 || !X[1]);
const x0 = val(X, t0), y0 = val(Y, t0), p = y0 - m * x0;
return exo({
title: 'Équation d\'une tangente à un arc', skill: 'Déterminer une tangente en un point régulier',
statement: r`Soit l'arc $\gamma(t) = ${arc(X, Y)}$.

La tangente au point de paramètre $t = ${t0}$ a pour équation $y = mx + p$. **Donner $(m ; p)$.**`,
answer: rep([m, p]), placeholder: '(m ; p)',
hint1: r`Il te faut un point, $\gamma(${t0})$, et un vecteur directeur, $\gamma'(${t0})$.`, hint2: r`$m = \dfrac{y'(${t0})}{x'(${t0})}$, puis $p$ se trouve en écrivant que la droite passe par $\gamma(${t0})$.`,
solution: r`$\gamma'(t) = ${arc(derive(X), derive(Y))}$.

En $t = ${t0}$ : le point est $${vec([x0, y0])}$ et le vecteur vitesse est $${vec([dx, m * dx])}$. Il n'est pas nul : le point est régulier.

$m = \dfrac{${m * dx}}{${dx}} = ${m}$ et $p = ${y0} - ${par(m)} \times ${par(x0)} = ${p}$.

La tangente a pour équation $y = ${lin([m, p], ['x', ''])}$.`
});
};
const pointDouble = () => {
const k = rnd(1, 4), a = rnd(-6, 6), b = rnd(-6, 6, [0]), e = pick([1, -1]), s = rnd(-1, 2), X = [e, -2 * e * s, a], Y = [1, -3 * s, 3 * s * s - k * k, b];
const Yc = [Y[0], Y[1], Y[2], b], t1 = s - k, t2 = s + k, P = [val(X, t1), val(Yc, t1)];
return exo({
title: 'Point double d\'une courbe', skill: 'Chercher deux paramètres qui donnent le même point',
statement: r`Soit l'arc $\gamma(t) = ${arc(X, Yc)}$, avec $t \in \mathbb{R}$. Il passe deux fois par un même point.

**Donner les coordonnées de ce point double.**`,
answer: rep(P), placeholder: '(x ; y)',
hint1: r`On cherche $t_1 \neq t_2$ tels que $x(t_1) = x(t_2)$ et $y(t_1) = y(t_2)$. Commence par la coordonnée $x$, plus simple.`, hint2: r`$x(t_1) = x(t_2)$ avec $t_1 \neq t_2$ donne la somme $t_1 + t_2 = ${2 * s}$. On divise ensuite $y(t_1) - y(t_2) = 0$ par $t_1 - t_2$.`,
solution: r`**Coordonnée $x$.** $x(t_1) - x(t_2) = ${e < 0 ? '-' : ''}(t_1 - t_2)(t_1 + t_2${s ? ` ${pm(-2 * s)}` : ''})$. Comme $t_1 \neq t_2$, on a $t_1 + t_2 = ${2 * s}$.

**Coordonnée $y$.** On note $S = t_1 + t_2$ et $P = t_1t_2$. En divisant $y(t_1) - y(t_2) = 0$ par $t_1 - t_2$ :
$$S^2 - P${s ? ` ${pm(-3 * s).replace(/ (\d+)$/, ' $1')}S` : ''}${Y[2] ? ` ${pm(Y[2])}` : ''} = 0.$$

Avec $S = ${2 * s}$, on trouve $P = ${t1 * t2}$. Les deux paramètres sont donc $${t1}$ et $${t2}$.

Le point double est $\gamma(${t1}) = \gamma(${t2}) = ${vec(P)}$.`
});
};
const anglePolaire = () => {
const a = rnd(1, 6), b = rnd(-6, 6, [0]), g = pick([0, 1, 2]);
const [eq, th, ra, dr, dtxt] = [
[lin([a, b], ['', r`\sin\theta`]), '0', a, b, lin([b], [r`\cos\theta`])],
[lin([a, b], ['', r`\cos\theta`]), r`\frac{\pi}{2}`, a, -b, lin([-b], [r`\sin\theta`])],
[`${a === 1 ? '' : a}e^{${lin([b], [r`\theta`])}}`, '0', a, a * b, `${a * b === 1 ? '' : a * b === -1 ? '-' : a * b}e^{${lin([b], [r`\theta`])}}`]
][g];
return exo({
title: 'Angle entre le rayon et la tangente', skill: 'Situer la tangente à une courbe polaire',
statement: r`Soit la courbe d'équation polaire $r(\theta) = ${eq}$. On note $V$ l'angle entre $\vec{u}(\theta)$ et la tangente au point de paramètre $\theta = ${th}$.

**Que vaut $\tan V$ ?**

*Écrire un entier ou une fraction irréductible.*`,
answer: qa(ra, dr), placeholder: 'Entier ou fraction',
hint1: r`Écris $M'(\theta)$ dans le repère $(\vec{u}(\theta), \vec{v}(\theta))$.`, hint2: r`$M'(\theta) = r'(\theta)\,\vec{u}(\theta) + r(\theta)\,\vec{v}(\theta)$, donc $\tan V = \dfrac{r(\theta)}{r'(\theta)}$.`,
solution: r`$r'(\theta) = ${dtxt}$. En $\theta = ${th}$ : $r = ${ra}$ et $r' = ${dr}$.

Le vecteur $M' = r'\,\vec{u} + r\,\vec{v}$ dirige la tangente. Il a pour coordonnées $${vec([dr, ra])}$ dans le repère orthonormé direct $(\vec{u}, \vec{v})$, donc
$$\tan V = \frac{r}{r'} = ${ra === dr * Math.round(ra / dr) || G.gcd(ra, Math.abs(dr)) > 1 || dr < 0 ? r`\frac{${ra}}{${dr}} = ` : ''}${ff(ra, dr)}.$$${g === 2 ? '\n\nPour cette courbe, le quotient est le même pour tout $\\theta$ : la tangente fait toujours le même angle avec le rayon.' : ''}`
});
};
const brancheInfinie = () => {
const cas = rnd(0, 3), m = rnd(-3, 4, [0]), n = rnd(-4, 4, [0]), c = rnd(-4, 5, [0]), k = pick([1, 2, -1, 3]);
const B = ['Une asymptote verticale.', 'Une asymptote oblique.', 'Une branche parabolique de direction $(Oy)$.', `Une branche parabolique de direction $y = ${lin([m], ['x'])}$.`];
const inv = (a) => r`${a < 0 ? '-' : '+'} \dfrac{${Math.abs(a)}}{t}`;
const [x, y, sol] = [
[`${c} ${inv(k)}`, lin([m, n], ['t^2', 't']), r`$x(t) \to ${c}$ et $|y(t)| \to +\infty$. La coordonnée $x$ a une limite finie : la droite $x = ${c}$ est asymptote verticale.`],
[lin([1, c], ['t^2', '']), `${lin([m, n], ['t^2', ''])} ${inv(k)}`, r`$x$ et $|y|$ tendent vers $+\infty$, et $\dfrac{y}{x} \to ${m}$. Ensuite $y ${pm(-m).replace(/ 1$/, ' ')}x = ${n - m * c} ${inv(k)}`.replace(/= 0 \+/, '=').replace(/= 0 -/, '= -') + r` \to ${n - m * c}$ : cette limite est finie. La droite $y = ${lin([m, n - m * c], ['x', ''])}$ est asymptote.`],
[lin([1, c], ['t', '']), lin([m, n], ['t^2', 't']), r`$x$ et $|y|$ tendent vers $+\infty$, et $\left|\dfrac{y}{x}\right| \to +\infty$ : la courbe a une branche parabolique de direction $(Oy)$.`],
[lin([1, c], ['t^2', '']), lin([m, n], ['t^2', 't']), r`$x$ et $|y|$ tendent vers $+\infty$, et $\dfrac{y}{x} \to ${m}$. Mais $y ${pm(-m).replace(/ 1$/, ' ')}x = ${lin([n, -m * c], ['t', ''])}$ n'a pas de limite finie. Il n'y a pas d'asymptote, seulement une branche parabolique de direction $y = ${lin([m], ['x'])}$.`]
][cas];
return qcm({
title: 'Reconnaître une branche infinie', skill: 'Suivre l\'arbre de décision des branches infinies',
statement: r`Soit l'arc défini pour $t > 0$ par $x(t) = ${x}$ et $y(t) = ${y}$.

**Quelle est la nature de la branche infinie quand $t \to +\infty$ ?**`,
options: [B[cas], ...B.filter((_, i) => i !== cas)],
explanations: ['', ...[
r`Une asymptote verticale demande que $x(t)$ ait une limite finie. Ici, $x(t)$ tend vers $+\infty$.`,
[r`Pour une asymptote oblique, $x(t)$ et $y(t)$ doivent tendre toutes les deux vers l'infini. Ici, $x(t)$ a une limite finie.`, '', r`Une asymptote oblique demande que $\frac{y}{x}$ ait une limite finie. Ici, $y$ est de degré $2$ et $x$ de degré $1$.`, r`Une limite finie de $\frac{y}{x}$ ne suffit pas. Calcule aussi $y ${pm(-m).replace(/ 1$/, ' ')}x$ : cette différence a-t-elle une limite finie ?`][cas],
cas ? r`La direction $(Oy)$ demande que $\left|\frac{y}{x}\right|$ tende vers $+\infty$. Calcule la limite de ce quotient.` : r`Pour une branche parabolique, $x(t)$ et $y(t)$ doivent tendre toutes les deux vers l'infini. Ici, $x(t)$ a une limite finie.`,
[r`Pour une branche parabolique, $x(t)$ et $y(t)$ doivent tendre toutes les deux vers l'infini. Ici, $x(t)$ a une limite finie.`, r`La limite de $\frac{y}{x}$ est la bonne, mais il faut continuer. Calcule $y ${pm(-m).replace(/ 1$/, ' ')}x$ : cette différence a-t-elle une limite finie ?`, r`Cette direction demande que $\frac{y}{x}$ tende vers $${m}$. Ici, $y$ est de degré $2$ et $x$ de degré $1$.`, ''][cas]
].filter((_, i) => i !== cas)],
hint1: 'Commence par les limites de $x$ et de $y$ : sont-elles finies ou infinies ?', hint2: r`Si les deux sont infinies, cherche la limite $\alpha$ de $\dfrac{y}{x}$. Si $\alpha$ est un réel non nul, il faut encore étudier $y - \alpha x$.`,
solution: sol
});
};
const acceleration = () => {
const [p, q, n] = pick([[3, 4, 5], [4, 3, 5], [4, -3, 5], [-3, 4, 5], [0, 2, 2], [2, 0, 2], [0, -3, 3], [-4, -3, 5], [6, 8, 10], [5, 12, 13]]); let a, b, k = 0; do { a = rnd(-7, 7); b = rnd(-7, 7); k++; } while ((p * a + q * b) % n && k < 200 || p * b === q * a);
const s = p * a + q * b, d = p * b - q * a, t0 = rnd(0, 2);
return exo({
title: 'Accélération tangentielle et normale', skill: 'Décomposer l\'accélération dans le repère de Frenet',
statement: r`Au point de paramètre $t = ${t0}$ d'un arc régulier du plan, $\gamma'(${t0}) = ${vec([p, q])}$ et $\gamma''(${t0}) = ${vec([a, b])}$.

On écrit $\gamma''(${t0}) = \alpha\,\vec{T} + \beta\,\vec{N}$. **Donner $(\alpha ; \beta)$.**

*Fractions irréductibles si nécessaire, par exemple (3/5 ; -2).*`,
answer: rep([qa(s, n), qa(d, n)]), placeholder: '(α ; β)',
hint1: r`Calcule $\vec{T}$, puis $\vec{N}$, à partir de $\gamma'(${t0})$.`, hint2: r`Le repère $(\vec{T}, \vec{N})$ est orthonormé : $\alpha = \langle \gamma'', \vec{T} \rangle$ et $\beta = \langle \gamma'', \vec{N} \rangle$.`,
solution: r`$\|\gamma'(${t0})\| = ${n}$, donc $\vec{T} = \frac{1}{${n}}${vec([p, q])}$ et $\vec{N} = \frac{1}{${n}}${vec([-q, p])}$.

$\alpha = \langle \gamma'', \vec{T} \rangle = \frac{1}{${n}}(${prod([a, b], [p, q])}) = ${ff(s, n)}$.

$\beta = \langle \gamma'', \vec{N} \rangle = \frac{1}{${n}}(${prod([a, b], [-q, p])}) = ${ff(d, n)}$.

La partie tangente $\alpha$ est la dérivée de la vitesse $v$. La partie normale est $\beta = v^2\kappa$ : la courbe tourne vers la ${d > 0 ? 'gauche' : 'droite'}, et $\kappa = ${ff(d, n ** 3)}$.`
});
};
const manqueCrb = () => manque([
{ s: r`$|x(t)|$ et $|y(t)|$ tendent vers $+\infty$ quand $t \to +\infty$, et $\dfrac{y(t)}{x(t)} \to 2$.`, c: r`la courbe admet une asymptote de coefficient directeur $2$.`, h: [r`$y(t) - 2x(t)$ a une limite finie.`, r`$y(t) - 2x(t)$ ne change pas de signe.`, r`$x$ et $y$ sont strictement croissantes.`, r`$x$ et $y$ sont des polynômes.`],
f: [
r`Avec $x(t) = t^2$ et $y(t) = 2t^2 + t$, $y - 2x = t$ est positif pour $t > 0$, mais tend vers $+\infty$ : il n'y a pas d'asymptote.`,
r`Avec $x(t) = t^2$ et $y(t) = 2t^2 + t$, croissantes pour $t > 0$, $y - 2x = t$ tend vers $+\infty$ : il n'y a pas d'asymptote.`,
r`$x(t) = t^2$ et $y(t) = 2t^2 + t$ sont des polynômes, mais $y - 2x = t$ tend vers $+\infty$ : il n'y a pas d'asymptote.`
], p: r`Si $y - 2x \to \beta$, la droite $y = 2x + \beta$ est asymptote.

Contre-exemple pour les trois autres : $x(t) = t^2$ et $y(t) = 2t^2 + t$, avec $t > 0$. On a bien $\frac{y}{x} \to 2$, mais $y - 2x = t \to +\infty$ : il n'y a qu'une branche parabolique.` },
{ s: r`$\gamma$ est de classe $\mathcal{C}^{\infty}$, $\gamma'(t_0) = \vec{0}$ et $\gamma''(t_0) \neq \vec{0}$.`, c: r`le point de paramètre $t_0$ est un rebroussement de **première** espèce.`, h: [r`$\gamma'''(t_0)$ n'est pas colinéaire à $\gamma''(t_0)$.`, r`$\gamma'''(t_0) \neq \vec{0}$.`, r`$\gamma^{(4)}(t_0)$ n'est pas colinéaire à $\gamma''(t_0)$.`, r`Les coordonnées de $\gamma$ sont des polynômes.`],
f: [
r`Un vecteur non nul peut encore être colinéaire à $\gamma''(t_0)$ : pour $\gamma(t) = (t^2 + t^3, t^4)$ en $0$, le rebroussement est de seconde espèce.`,
r`Le rang $4$ est pair : si c'est le premier à donner une nouvelle direction, le point est de seconde espèce.`,
r`$\gamma(t) = (t^2 + t^3, t^4)$ a des coordonnées polynomiales, et son rebroussement en $0$ est de seconde espèce.`
], p: r`On a $p = 2$. Avec cette hypothèse, $q = 3$ : $p$ est pair et $q$ est impair, c'est un rebroussement de première espèce.

Contre-exemple pour les trois autres : $\gamma(t) = (t^2 + t^3, t^4)$ en $t_0 = 0$. $\gamma'''(0) = (6, 0)$ n'est pas nul, mais il est colinéaire à $\gamma''(0) = (2, 0)$, et $\gamma^{(4)}(0) = (0, 24)$. Donc $q = 4$ : le rebroussement est de seconde espèce.` },
{ s: r`$\gamma(t) = (x(t), y(t))$ est de classe $\mathcal{C}^2$ et $y'(t_0) = 0$.`, c: r`la courbe a une tangente horizontale au point de paramètre $t_0$.`, h: [r`$x'(t_0) \neq 0$.`, r`$y''(t_0) \neq 0$.`, r`$y(t_0) = 0$.`, r`$y$ a un minimum en $t_0$.`],
f: [
r`Pour la cycloïde $(t - \sin t, 1 - \cos t)$ en $0$, $y''(0) = 1$, mais le point est stationnaire et la tangente est verticale.`,
r`L'ordonnée du point ne dit rien de la direction de la tangente. Que faut-il pour que $\gamma'(t_0)$ ne soit pas nul ?`,
r`En $0$, l'ordonnée de la cycloïde $(t - \sin t, 1 - \cos t)$ est minimale, mais la tangente y est verticale.`
], p: r`Alors $\gamma'(t_0) = (x'(t_0), 0)$ n'est pas nul et dirige la tangente.

Contre-exemple pour les trois autres : la cycloïde $(t - \sin t, 1 - \cos t)$ en $t_0 = 0$. On a $y(0) = y'(0) = 0$, $y''(0) = 1$ et $y$ est minimal. Mais $x'(0) = 0$ : le point est stationnaire et sa tangente est verticale.` },
{ s: r`$\gamma$ est un arc plan de classe $\mathcal{C}^2$ et $\gamma'(t_0) \neq \vec{0}$.`, c: r`le centre de courbure au point de paramètre $t_0$ existe.`, h: [r`$\det(\gamma'(t_0), \gamma''(t_0)) \neq 0$.`, r`$\gamma''(t_0) \neq \vec{0}$.`, r`$\|\gamma'(t_0)\| = 1$.`, r`$\gamma$ est de classe $\mathcal{C}^{\infty}$.`],
f: [
r`$\gamma''(t_0)$ peut être non nul et colinéaire à $\gamma'(t_0)$ : c'est le cas sur une droite parcourue à vitesse variable, de courbure nulle.`,
r`La vitesse ne décide pas de la courbure : une droite parcourue à la vitesse $1$ a une courbure nulle.`,
r`La régularité ne suffit pas : une droite est de classe $\mathcal{C}^{\infty}$, et sa courbure est nulle.`
], p: r`$C = M + \frac{1}{\kappa}\vec{N}$ demande $\kappa \neq 0$, et $\kappa$ a le signe de $\det(\gamma', \gamma'')$.

Contre-exemple pour les trois autres : $\gamma(t) = (t + t^2, 0)$ en $t_0 = 0$. On a $\gamma'(0) = (1, 0)$ et $\gamma''(0) = (2, 0)$, mais la trajectoire est portée par une droite : la courbure est nulle.` },
{ s: r`$\gamma$ est un arc de l'espace de classe $\mathcal{C}^3$, $\gamma'$ et $\gamma''$ ne sont jamais colinéaires, et la torsion est nulle pour $t = 0$.`, c: r`la courbe est contenue dans un plan.`, h: [r`La torsion est nulle pour **tout** $t$.`, r`La courbure est strictement positive.`, r`La courbe passe par l'origine.`, r`$\gamma'(0)$ et $\gamma''(0)$ sont orthogonaux.`],
f: [
r`C'est déjà vrai, puisque $\gamma'$ et $\gamma''$ ne sont jamais colinéaires : cela n'apporte rien.`,
r`Déplacer la courbe ne change pas sa forme : passer par l'origine ne la rend pas plane.`,
r`Une condition en un seul point ne contrôle pas toute la courbe : pense à $\gamma(t) = (t, t^2, t^4)$.`
], p: r`Si $\tau$ est nulle partout, la binormale $\vec{B}$ est constante et la courbe reste dans un plan orthogonal à $\vec{B}$.

La courbure est déjà strictement positive d'après l'énoncé. Contre-exemple : $\gamma(t) = (t, t^2, t^4)$ passe par l'origine, $\gamma'(0) = (1, 0, 0)$ et $\gamma''(0) = (0, 2, 0)$ sont orthogonaux, et $\gamma'''(0) = \vec{0}$ donne $\tau(0) = 0$. Pourtant cette courbe n'est contenue dans aucun plan.` }
], 'Quelle propriété du cours donne cette conclusion ? Compare avec ce qu\'on sait déjà.', 'Cherche une courbe simple (parabole, cycloïde, droite parcourue à vitesse variable) qui vérifie tout sauf la conclusion.');
const CRB_VRAI = [
propo(r`Si $\|\gamma'(t)\|$ est constante, alors $\gamma''(t)$ est orthogonal à $\gamma'(t)$ pour tout $t$.`, true, r`On dérive $\langle \gamma', \gamma' \rangle$, qui est constant : $2\langle \gamma', \gamma'' \rangle = 0$.`),
propo(r`Si on parcourt une courbe plane dans l'autre sens, sa courbure algébrique change de signe.`, true, r`$\vec{T}$ et $\vec{N}$ sont remplacés par leurs opposés, mais $\frac{d\vec{T}}{ds}$ ne change pas.`),
propo(r`Une courbe plane régulière dont la courbure est nulle partout est contenue dans une droite.`, true, r`$\frac{d\vec{T}}{ds} = \vec{0}$ : le vecteur $\vec{T}$ est constant.`),
propo(r`Près d'un point régulier où $\kappa \neq 0$, la courbe reste d'un seul côté de sa tangente.`, true, r`$\gamma'$ et $\gamma''$ ne sont pas colinéaires : $p = 1$ et $q = 2$, le point est ordinaire.`),
propo(r`Au point de contact, une courbe et son cercle osculateur ont la même tangente et le même rayon de courbure.`, true, r`C'est ce qui caractérise le cercle osculateur.`)
];
const CRB_FAUX = [
propo(r`Si $\gamma'(t_0) = \vec{0}$, la courbe n'a pas de tangente au point de paramètre $t_0$.`, false, r`La cycloïde a une tangente verticale en $t = 0$ : elle est dirigée par $\gamma''(0)$.`),
propo(r`Si $\kappa = 0$ en un point régulier, c'est un point d'inflexion.`, false, r`Pour $y = x^4$ en $0$, $\kappa = 0$, mais la courbe reste au-dessus de sa tangente.`),
propo(r`Si $r(\theta) < 0$, il n'y a pas de point de la courbe polaire pour cet angle.`, false, r`Le point existe : il est du côté opposé à $\vec{u}(\theta)$.`),
propo(r`Plus une courbe tourne vite, plus son rayon de courbure est grand.`, false, r`C'est l'inverse : $R = \frac{1}{|\kappa|}$. Un petit cercle tourne vite et a un petit rayon.`),
propo(r`La longueur du trajet $(\cos 2t, \sin 2t)$ pour $t \in [0 ; 2\pi]$ est $2\pi$.`, false, r`La vitesse a pour norme $2$ : la longueur est $4\pi$. Le cercle est parcouru deux fois.`),
propo(r`Si $M(-t) = M(t)$ pour tout $t$, la courbe est symétrique par rapport à $O$.`, false, r`Cela signifie seulement qu'elle est parcourue deux fois : $(t^2, t^2)$ décrit une demi-droite.`)
];
const jugerCrb = () => juger({
titre: 'Courbes : juger des affirmations', competence: 'Interpréter vitesse, tangente et courbure', sujet: 'Les arcs considérés sont de classe $\\mathcal{C}^{\\infty}$.',
vrai: CRB_VRAI, faux: CRB_FAUX, indice: 'Teste chaque affirmation sur des courbes connues : un cercle, une parabole, la cycloïde.', indice2: r`Rappels : $\kappa = \frac{d\alpha}{ds}$ mesure la vitesse de rotation de la tangente, et une tangente existe aussi en un point stationnaire.`
});
const ordreCrb = () => pick([
() => preuve('formule de la courbure', r`On note $v = \|\gamma'\|$ et on suppose l'arc plan régulier. On admet que $\frac{d\vec{T}}{dt} = v\kappa\,\vec{N}$. On veut démontrer que $\kappa = \dfrac{\det(\gamma', \gamma'')}{\|\gamma'\|^3}$.`, [
r`Par définition du vecteur tangent unitaire, $\gamma' = v\,\vec{T}$.`,
r`On dérive ce produit par rapport à $t$ : $\gamma'' = v'\,\vec{T} + v\,\frac{d\vec{T}}{dt}$.`,
r`On remplace la dérivée de $\vec{T}$ par son expression : $\gamma'' = v'\,\vec{T} + v^2\kappa\,\vec{N}$.`,
r`On calcule $\det(\gamma', \gamma'')$ avec les deux expressions obtenues : le terme en $\det(\vec{T}, \vec{T})$ est nul, et il reste $v^3\kappa\,\det(\vec{T}, \vec{N}) = v^3\kappa$.`,
r`On divise cette égalité par $v^3$, qui n'est pas nul car l'arc est régulier.`
], r`La même décomposition de $\gamma''$ donne l'accélération tangentielle $v'$ et l'accélération normale $v^2\kappa$.`),
() => preuve('la dérivée de T est normale', r`Soit $\vec{T}(s)$ le vecteur tangent unitaire d'un arc plan. On veut démontrer que $\frac{d\vec{T}}{ds}$ est colinéaire à $\vec{N}$.`, [
r`$\vec{T}$ est unitaire : pour tout $s$, $\langle \vec{T}(s), \vec{T}(s) \rangle = 1$.`,
r`On dérive cette égalité par rapport à $s$ : $2\left\langle \frac{d\vec{T}}{ds}, \vec{T} \right\rangle = 0$.`,
r`Ce produit scalaire nul montre que $\frac{d\vec{T}}{ds}$ est orthogonal à $\vec{T}$.`,
r`Dans le plan, les vecteurs orthogonaux à $\vec{T}$ forment la droite dirigée par $\vec{N}$ : il existe un nombre $\kappa$ tel que $\frac{d\vec{T}}{ds} = \kappa\,\vec{N}$.`
], r`Un vecteur de norme constante est toujours orthogonal à sa dérivée.`),
() => preuve('longueur en coordonnées polaires', r`Soit $M(\theta) = r(\theta)\,\vec{u}(\theta)$. On veut démontrer que $\|M'(\theta)\| = \sqrt{r(\theta)^2 + r'(\theta)^2}$.`, [
r`On dérive le produit $r(\theta)\,\vec{u}(\theta)$ : $M'(\theta) = r'(\theta)\,\vec{u}(\theta) + r(\theta)\,\vec{u}\,'(\theta)$.`,
r`On calcule la dérivée de $\vec{u}$ qui apparaît dans cette somme : $\vec{u}\,'(\theta) = (-\sin\theta, \cos\theta) = \vec{v}(\theta)$.`,
r`En remplaçant, $M'(\theta) = r'(\theta)\,\vec{u}(\theta) + r(\theta)\,\vec{v}(\theta)$.`,
r`Dans cette dernière expression, $\vec{u}(\theta)$ et $\vec{v}(\theta)$ sont orthogonaux et de norme $1$ : d'après Pythagore, $\|M'(\theta)\|^2 = r'(\theta)^2 + r(\theta)^2$.`,
r`On prend la racine carrée, car une norme est positive.`
], r`Le repère mobile $(\vec{u}, \vec{v})$ évite de dériver $r\cos\theta$ et $r\sin\theta$.`),
() => preuve('torsion nulle et courbe plane', r`Soit $M(s)$ une courbe de l'espace, paramétrée par l'abscisse curviligne, dont la torsion est nulle partout. On veut démontrer qu'elle est contenue dans un plan.`, [
r`La troisième formule de Frenet donne $\frac{d\vec{B}}{ds} = -\tau\,\vec{N} = \vec{0}$, car $\tau = 0$.`,
r`La dérivée de $\vec{B}$ est nulle, donc ce vecteur est constant.`,
r`On dérive alors $\langle M(s), \vec{B} \rangle$ en tenant compte de cette constance : on obtient $\langle \vec{T}, \vec{B} \rangle$.`,
r`Or $\vec{T}$ et $\vec{B}$ sont orthogonaux : cette dérivée est nulle.`,
r`Donc $\langle M(s), \vec{B} \rangle$ est une constante $c$ : tous les points de la courbe sont dans le plan d'équation $\langle M, \vec{B} \rangle = c$.`
], r`Pour montrer qu'une quantité est constante, on montre que sa dérivée est nulle.`)
])();
const centreCourbure = () => {
let a, b, c, d, t0, X, Y, k = 0; do { a = pick([1, 1, -1, 2, 3, -2, 0]); b = pick([0, 1, -1, 2, -2, 1]); c = 2 * rnd(-2, 2); d = 2 * rnd(-2, 2); t0 = rnd(-1, 2); X = [c / 2, a - c * t0, rnd(-3, 3)]; Y = [d / 2, b - d * t0, rnd(-3, 3)]; k++; } while (!a && !b || a * d === b * c || Math.abs(a * d - b * c) > 12);
const D = a * d - b * c, V = a * a + b * b, M = [val(X, t0), val(Y, t0)], C = [[M[0] * D - V * b, D], [M[1] * D + V * a, D]];
return exo({
title: 'Centre de courbure d\'un arc', skill: 'Calculer un centre de courbure',
statement: r`Soit l'arc $\gamma(t) = ${arc(X, Y)}$.

**Donner les coordonnées du centre de courbure au point de paramètre $t = ${t0}$.**

*Fractions irréductibles si nécessaire, par exemple (1/2 ; -3).*`,
answer: rep(C.map((x) => qa(...x))), placeholder: '(a ; b)',
hint1: r`Calcule $\gamma(${t0})$, $\gamma'(${t0})$ et $\gamma''(${t0})$.`, hint2: r`$C = M + \dfrac{1}{\kappa}\vec{N}$. En notant $\gamma' = (a, b)$, cela donne $C = M + \dfrac{a^2 + b^2}{\det(\gamma', \gamma'')}(-b, a)$ : les racines carrées se simplifient.`,
solution: r`En $t = ${t0}$ : $M = ${vec(M)}$, $\gamma' = ${vec([a, b])}$ et $\gamma'' = ${vec([c, d])}$.

$\|\gamma'\|^2 = ${V}$ et $\det(\gamma', \gamma'') = ${par(a)} \times ${par(d)} - ${par(b)} \times ${par(c)} = ${D}$.

Comme $\vec{N} = \dfrac{1}{\|\gamma'\|}${vec([-b + 0, a])}$ et $\dfrac{1}{\kappa} = \dfrac{\|\gamma'\|^3}{\det(\gamma', \gamma'')}$, on a
$$C = M + \frac{\|\gamma'\|^2}{\det(\gamma', \gamma'')}${vec([-b + 0, a])} = ${vec(M)} ${D < 0 ? '-' : '+'} ${V === Math.abs(D) ? '' : ff(V, Math.abs(D)) + '\\,'}${vec([-b + 0, a])}.$$

Donc $C = ${vecF(C)}$.`
});
};
const courbureInverse = () => {
const a = rnd(1, 9), q = pick([1, 2, 3, 4, 5, 6].filter((k) => k !== a)), haut = Math.random() < 0.5;
const R = q * q / a, S = haut ? r`(0, ${a})` : r`(${a}, 0)`, ell = haut ? r`\left(a\cos t, ${lin([a], [r`\sin t`])}\right)` : r`\left(${lin([a], [r`\cos t`])}, b\sin t\right)`, l = haut ? 'a' : 'b';
return exo({
title: 'Ellipse de rayon de courbure imposé', skill: 'Trouver un paramètre à partir d\'un rayon de courbure',
statement: r`Pour $${l} > 0$, soit l'ellipse $\gamma(t) = ${ell}$.

**Pour quelle valeur de $${l}$ son rayon de courbure au sommet $${S}$ est-il égal à $${ff(q * q, a)}$ ?**`,
answer: String(q), placeholder: 'Un nombre',
hint1: r`Quel est le paramètre $t$ de ce sommet ? Calcule $\gamma'$ et $\gamma''$ en ce point.`, hint2: r`$\kappa = \dfrac{\det(\gamma', \gamma'')}{\|\gamma'\|^3}$ et $R = \dfrac{1}{|\kappa|}$ : exprime $R$ en fonction de $${l}$.`,
solution: haut ? r`Le sommet correspond à $t = \frac{\pi}{2}$ : $\gamma' = (-a, 0)$ et $\gamma'' = (0, -${a})$.

$\det(\gamma', \gamma'') = ${lin([a], ['a'])}$ et $\|\gamma'\| = a$, donc $\kappa = \dfrac{${lin([a], ['a'])}}{a^3} = \dfrac{${a}}{a^2}$ et $R = \dfrac{a^2}{${a}}$.

On veut $\dfrac{a^2}{${a}} = ${ff(q * q, a)}$, soit $a^2 = ${q * q}$. Comme $a > 0$, $a = ${q}$.` : r`Le sommet correspond à $t = 0$ : $\gamma' = (0, b)$ et $\gamma'' = (-${a}, 0)$.

$\det(\gamma', \gamma'') = ${lin([a], ['b'])}$ et $\|\gamma'\| = b$, donc $\kappa = \dfrac{${lin([a], ['b'])}}{b^3} = \dfrac{${a}}{b^2}$ et $R = \dfrac{b^2}{${a}}$.

On veut $\dfrac{b^2}{${a}} = ${ff(q * q, a)}$, soit $b^2 = ${q * q}$. Comme $b > 0$, $b = ${q}$.`
});
};
const helice = () => {
const a = rnd(1, 6), b = rnd(-5, 6, [0]), N = a * a + b * b;
return exo({
title: 'Hélice de courbure et de torsion données', skill: 'Retrouver une hélice à partir de sa courbure et de sa torsion',
statement: r`Une hélice $\gamma(t) = (a\cos t, a\sin t, bt)$, avec $a > 0$, a pour courbure $\kappa = ${ff(a, N)}$ et pour torsion $\tau = ${ff(b, N)}$.

**Donner $(a ; b)$.**`,
answer: rep([a, b]), placeholder: '(a ; b)',
hint1: r`Exprime $\kappa$ et $\tau$ en fonction de $a$ et $b$, puis cherche une combinaison simple des deux.`, hint2: r`$\kappa = \dfrac{a}{a^2 + b^2}$ et $\tau = \dfrac{b}{a^2 + b^2}$. Que vaut $\kappa^2 + \tau^2$ ?`,
solution: r`Pour cette hélice, $\kappa = \dfrac{a}{a^2 + b^2}$ et $\tau = \dfrac{b}{a^2 + b^2}$. Donc
$$\kappa^2 + \tau^2 = \frac{a^2 + b^2}{(a^2 + b^2)^2} = \frac{1}{a^2 + b^2}.$$

Ici, $\kappa^2 + \tau^2 = ${ff(1, N)}$, donc $a^2 + b^2 = ${N}$.

On en déduit $a = ${N}\,\kappa = ${a}$ et $b = ${N}\,\tau = ${b}$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L2-CRB'(tier) {
return tire(tier, {
1: [tangenteParam, pointPolaire, normaleCourbe],
2: [pointStationnaire, associerCourbe, equationTangente, pointDouble],
3: [anglePolaire, brancheInfinie, acceleration, manqueCrb, jugerCrb, ordreCrb],
4: [centreCourbure, courbureInverse, helice, ordreCrb]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L2-CRB"] = "9b4ae3";
