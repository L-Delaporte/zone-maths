// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_XDER(k) { return `Écrire $f${"'".repeat(k)}(x)$ sous forme développée et réduite.`; },
_XDROITE: 'Écrire l\'équation réduite sous la forme $y = mx + p$.',
_xeq(m, p) {
return `y=${this.polyPlain([m, p])}`;
},
_xdev(coeffs) {
return this.polyX(coeffs).replace(/\s+/g, '');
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
TA4: { 1: ['_xTA4gf', '_xTA4gs1'], 2: ['_xTA4gd1p', '_xTA4gs2', '_xTA4cub'], 3: ['_xTA4gd1c', '_xTA4gtab'], 4: ['_xTA4gs3', '_xTA4gtab', '_xTA4conv4'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const XS = [-3, -1.5, 0.5, 1, 2, 4];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TA4() {
const f = rnd(1, 3), a = f === 1 ? pick([2, 4, 6, 8]) : rnd(1, 7), b = rnd(1, 9), signe = f === 3 && Math.random() < 0.5;
const m = f === 1 ? 3 * a : 6 * a, x0 = f === 1 ? a / 2 : signe ? -a : 2 * a, d = f === 3 && !signe ? 'f\'' : 'f\'\'';
return {
type: 'relations', sujet: 'point d\'inflexion', intro: `Soit $f(x) = x^3 - ${3 * a}x^2 + ${b}$. ${nom()} cherche l'abscisse $x_0$ du point d'inflexion de sa courbe.`, fausse: f, v: { xs: XS, "f''": (x) => 6 * x - 6 * a, "f'": (x) => 3 * x * x - 6 * a * x, x_0: a },
lignes: [`$f'(x) = 3x^2 - ${m}x$`, `$f''(x) = ${f === 2 ? 3 : 6}x - ${m}$`, { t: `$${d}(x)$ s'annule en changeant de signe en $${x0}$, donc $x_0 = ${x0}$.`, c: `x_0 = ${x0}` }],
pourquoi: f === 1 ? `La dérivée de $x^2$ est $2x$ : celle de $${3 * a}x^2$ est $${6 * a}x$.` : f === 2 ? 'La dérivée de $x^2$ est $2x$ : celle de $3x^2$ est $6x$.'
: signe ? `L'équation $6x - ${6 * a} = 0$ donne $6x = ${6 * a}$, et non $6x = -${6 * a}$.` : 'Un point d\'inflexion se lit sur le signe de $f\'\'$, et non de $f\'$ : là où $f\'$ change de signe, il y a un extremum.',
correction: `$f'(x) = 3x^2 - ${6 * a}x$ et $f''(x) = 6x - ${6 * a}$. $f''(x)$ s'annule en changeant de signe en $${a}$, donc $x_0 = ${a}$.`,
demande: 'Combien vaut $x_0$ ?', reponse: a, cible: 'x_0',
indice: 'Refais le calcul sans regarder le travail : dérive deux fois, puis cherche le point d\'inflexion.', indice2: 'Trois points à contrôler : les coefficients de chaque dérivée, la fonction étudiée, la résolution de l\'équation.'
};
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
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const fr = G.atelier.fr;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const C = G.atelierFigures.C;
const repere = G.atelierFigures.repere;
const signes = G.atelierTableaux.signes;
const coefs = (t) => {
const c = [];
for (const [, s, k, x, e] of t.replace(/[\s$]/g, '').matchAll(/([+-]?)(\d*)(x(?:\^(\d))?)?/g)) if (k || x) { const d = x ? +(e || 1) : 0; c[d] = (c[d] || 0) + (s === '-' ? -1 : 1) * (k === '' ? 1 : +k); }
return Array.from(c, (v) => v || 0);
};
const der = (c) => c.slice(1).map((v, i) => v * (i + 1)), ev = (c, x) => c.reduce((s, v, i) => s + v * x ** i, 0);
const val = (t) => { const m = t.match(/(-?)\\frac\{(-?\d+)\}\{(\d+)\}/); return m ? (m[1] ? -1 : 1) * m[2] / m[3] : +(t.match(/-?\d+/) || [NaN])[0]; };
const M2 = 'Contrôle ta réponse : calcule $f\'\'$ en ce nombre. Trouves-tu $0$ ? Revois sinon les coefficients de $f\'\'$, puis l\'équation.';
const COTE = 'Prends un nombre de cet intervalle et calcule $f\'\'$ en ce nombre. Quel signe faut-il pour que $f$ soit convexe ?';
const TOUT = 'La convexité change à l\'intérieur de cet intervalle. Repère d\'abord l\'endroit où elle change.';
const fautes = (q, o) => {
const s = q.statement.replace(/<[^>]*>/g, ' '), opt = q.options || [], bon = opt[q.correctIndex], autres = opt.filter((t) => t !== bon), m = (re) => (s.match(re) || []).slice(1);
const p = (c) => o.polynome(c.slice().reverse()), x = (n, d = 1) => o.fraction(n, d);
const [A, B] = m(/\[(-?\d+) ; (-?\d+)\]/).map(Number), mil = (A + B) / 2;
const parChoix = (f) => autres.map((t) => ({ a: t, m: f(t, val(t)) }));
const [e = ''] = m(/f\(x\) = ([^$]*)\$/), f = coefs(e), f1 = der(f), f2 = der(f1);
switch (q.title) {
case 'Calcul d\'une dérivée seconde': {
const F1 = 'C\'est $f\'(x)$ : tu as dérivé une seule fois. Il reste à dériver l\'expression obtenue.', CST = 'Vérifie le dernier terme. Combien donne $x^2$ quand on le dérive deux fois ? Et un terme en $x$ ?';
const PUIS = 'Dans la deuxième dérivation, l\'exposant descend encore devant : la dérivée de $x^2$ est $2x$, celle de $x^3$ est $3x^2$.', n = f2.length;
if (q.options) return parChoix((t) => { const c = coefs(t.split('=')[1]); return c.join() === f1.join() ? F1 : c.length !== n ? 'Regarde le degré : chaque dérivation le baisse de $1$. Combien de fois as-tu dérivé chaque terme ?' : c[0] !== f2[0] && c.slice(1).join() === f2.slice(1).join() ? CST : PUIS; });
return [{ a: p(f1), m: F1 }, ...(f2[0] || f1[0] ? [{ a: [f2[0] && p([f2[0] / 2, ...f2.slice(1)]), f1[0] && p([f2[0] + f1[0], ...f2.slice(1)])].filter(Boolean), m: CST }] : []), { a: p(f1.slice(1)), m: PUIS }];
}
case 'Dérivée seconde en un point et convexité': {
const x0 = +m(/f''\((-?\d+)\)/)[0], N = (v) => (q.options ? `$f''(${x0}) = ${v}$` : String(v));
return [{ a: N(ev(f1, x0)), m: 'C\'est la valeur de $f\'$ en ce nombre. Il faut dériver encore une fois avant de remplacer $x$.' }, { a: N(ev(f, x0)), m: 'C\'est l\'image par $f$ elle-même. Il faut dériver deux fois avant de remplacer $x$.' },
{ a: [x0 && N(ev([f2[0], f2[1] / 2], x0)), f2[0] && N(ev([f2[0] / 2, f2[1]], x0)), f1[0] && N(ev([f2[0] + f1[0], f2[1]], x0))].filter(Boolean), m: 'Reprends $f\'\'$ terme par terme : $x^3$ donne $3x^2$ puis $6x$ ; $x^2$ donne $2x$ puis $2$ ; $x$ donne $1$ puis $0$.' },
...(q.options ? [{ a: /./, m: 'Écris d\'abord l\'expression de $f\'\'(x)$, puis remplace $x$ en gardant les parenthèses autour d\'un nombre négatif.' }] : [])];
}
case 'Lire la convexité sur la courbe de $f$':
return parChoix((t) => { const [u, v] = t.match(/-?\d+/g).map(Number); return u < mil && v > mil ? TOUT : 'Imagine quelques tangentes sur cet intervalle. Si la courbe est au-dessus, $f$ est convexe ; si elle est au-dessous, $f$ est concave.'; });
case 'Lire la convexité sur la courbe de $f\'\'$':
return parChoix((t) => { const [u, v] = t.match(/-?\d+/g).map(Number); return u < mil && v > mil ? 'La courbe de $f\'\'$ traverse l\'axe à l\'intérieur de cet intervalle : le signe de $f\'\'$ y change.' : 'C\'est la position de la courbe par rapport à l\'axe des abscisses qui compte. Elle donne le signe de $f\'\'$, donc la convexité.'; });
case 'Lire la convexité sur la courbe de $f\'$':
return parChoix((t) => { const [u, v] = t.match(/-?\d+/g).map(Number); return u === A && v === B ? 'Sur cet intervalle, $f\'$ change de sens de variation : $f$ change donc de convexité.' : u < mil && v > mil ? 'Tu as peut-être lu le signe de $f\'$. Il donne les variations de $f$ ; pour la convexité, regarde si $f\'$ monte ou descend.' : 'Sur cet intervalle, la courbe de $f\'$ monte-t-elle ou descend-elle ? Rappelle-toi : $f$ est convexe quand $f\'$ est croissante.'; });
case 'Intervalle de convexité':
return parChoix((t, v) => (/mathbb/.test(t) ? '$f\'\'(x)$ est ici une expression affine : elle ne garde pas le même signe pour tous les réels.' : Math.abs(ev(f2, v)) < 1e-9 ? COTE : 'Calcule $f\'\'$ à la borne de ton intervalle : elle devrait y valoir $0$. Reprends l\'équation $f\'\'(x) = 0$, en surveillant les signes.'));
case 'Point d\'inflexion d\'une cubique': {
const EXT = 'C\'est un nombre où $f\'$ s\'annule : la courbe y a une tangente horizontale. Quelle dérivée renseigne sur la convexité ?', [, , b, a] = f;
if (q.options) return parChoix((t, v) => (Math.abs(ev(f1, v)) < 1e-9 ? EXT : M2));
return [{ a: [x(b, 3 * a)], m: 'Vérifie le signe en résolvant $f\'\'(x) = 0$ : le nombre seul change de signe quand il passe de l\'autre côté.' }, { a: f1[0] ? [x(-2 * b, 3 * a), x(-b, 6 * a), x(-b, a)] : [x(-b, 6 * a), x(-b, a)], m: M2 }, ...(f1[0] ? [] : [{ a: x(-2 * b, 3 * a), m: EXT }])];
}
case 'Points d\'inflexion lus sur la courbe de $f\'\'$': {
const SOM = 'À cet endroit, $f\'\'$ atteint un extremum, mais elle ne change pas de signe. Où la courbe traverse-t-elle l\'axe des abscisses ?';
if (!q.options) return [{ a: [String(mil), `(${mil};${mil})`], m: SOM }, { a: `(${A};${B})`, m: 'Ce sont les bornes de l\'intervalle d\'étude. Cherche où la courbe de $f\'\'$ traverse l\'axe des abscisses.' }];
return parChoix((t) => (/pas de point/.test(t) ? 'La courbe de $f\'\'$ passe-t-elle d\'un côté à l\'autre de l\'axe des abscisses ? Chaque passage donne un changement de convexité.' : t.includes(`${mil}$`) ? 'Au sommet de la parabole, $f\'\'$ ne change pas de signe. Ne garde que les passages d\'un côté à l\'autre de l\'axe.' : 'Suis la courbe de $f\'\'$ jusqu\'au bout de l\'intervalle : combien de fois traverse-t-elle l\'axe des abscisses ?'));
}
case 'Points d\'inflexion lus sur la courbe de $f\'$': {
const BOR = 'Ce sont les bornes de l\'intervalle : $f\'$ n\'y change pas de sens de variation. Cherche les sommets et les creux de la courbe de $f\'$.', CEN = 'Au milieu de la figure, $f\'$ continue de monter ou de descendre : elle ne change pas de sens de variation à cet endroit.';
if (!q.options) return [{ a: `(${A};${B})`, m: BOR }, { a: [String(mil), `(${mil};${mil})`], m: CEN }];
return parChoix((t) => (t.includes(`$x = ${mil}$`) ? CEN : BOR));
}
case 'Point d\'inflexion avec l\'exponentielle': case 'Convexité avec l\'exponentielle': {
const k = e.match(/^\((.*)\)e\^/);
if (!k) return parChoix((t) => (/frac/.test(t) ? 'Il n\'y a pas de division par $2$ : résous $e^x = k$, où $k$ est le nombre trouvé dans $f\'\'$.' : /ln/.test(t) ? 'Dérive de nouveau le terme en $x^2$ : deux dérivations donnent $2$ fois son coefficient.' : /e\^/.test(t) ? 'L\'équation $e^x = k$ se résout avec le logarithme, pas avec l\'exponentielle.' : 'C\'est la valeur que doit prendre $e^x$. Il reste à trouver $x$.'));
const [a = 0, b] = coefs(k[1]), z = [[-a, b, 'En ce nombre, c\'est $f$ qui s\'annule. Pour la convexité, il faut étudier le signe de $f\'\'$.'], [-(a + b), b, 'En ce nombre, c\'est $f\'$ qui s\'annule : tu as dérivé une seule fois. Dérive de nouveau le produit.'], [a + 2 * b, b, 'Résous de nouveau $f\'\'(x) = 0$, puis remplace $x$ par ta réponse : trouves-tu bien $0$ ?'], [-(a + 3 * b), b, 'Tu as dérivé une fois de trop : on cherche où $f\'\'$ s\'annule.']];
const de = (v) => (z.find(([n, d]) => Math.abs(v - n / d) < 1e-9) || [])[2] || M2;
if (/^Point/.test(q.title)) return q.options ? parChoix((t, v) => de(v)) : z.slice(0, 3).map(([n, d, t]) => ({ a: x(n, d), m: t }));
const x0 = -(a + 2 * b) / b;
if (q.options) return parChoix((t, v) => (/mathbb/.test(t) ? '$f\'\'(x)$ est le produit de $e^x$ et d\'une expression affine : garde-t-il le même signe pour tous les réels ?' : Math.abs(v - x0) < 1e-9 ? COTE : de(v)));
const des = (n, d) => [`[${x(n, d)};+∞[`, `]-∞;${x(n, d)}]`];
return [{ a: b > 0 ? des(-(a + 2 * b), b)[1] : des(-(a + 2 * b), b)[0], m: COTE }, ...z.slice(0, 3).filter(([n]) => n !== -(a + 2 * b)).map(([n, d, t]) => ({ a: des(n, d), m: t }))];
}
case 'Esquisser l\'allure d\'une courbe à partir d\'un tableau': case 'Esquisser l\'allure d\'une courbe à partir du tableau de $f\'$': {
const lab = (q.statement.match(/aria-label="([^"]*)"/) || [])[1] || '', d = (t) => (lab.match(new RegExp(`Courbe ${t.trim().slice(-1)} : (\\S+), (\\S+)`)) || []).slice(1), J = d(bon), P = /tableau de/.test(q.title);
return parChoix((t) => (d(t)[0] !== J[0] ? (P ? 'Cette courbe monte-t-elle ou descend-elle ? C\'est le **signe** de $f\'$ qui décide : lis les valeurs du tableau.' : 'De gauche à droite, cette courbe monte-t-elle ou descend-elle ? Compare avec les flèches du tableau.') : (P ? 'Avant le point marqué, cette courbe est-elle en forme de creux ou de bosse ? Compare avec le sens de variation de $f\'$.' : 'Avant le point marqué, cette courbe est-elle en forme de creux ou de bosse ? Compare avec le signe de $f\'\'$.')));
}
case 'Cubique de point d\'inflexion donné': {
const [k3, b = '0', x0] = m(/f\(x\) = (-?\d*)x\^3 \+ ax\^2(?: ([+-] \d*)x)?.*abscisse \$(-?\d+)\$/), k = k3 === '' ? 1 : k3 === '-' ? -1 : +k3, u = +x0, B1 = /\d/.test(b) ? +b.replace(' ', '') : +b.replace(' ', '') + 1 || (b[0] === '-' ? -1 : 1);
return [{ a: String(-6 * k * u), m: 'Dans $f\'\'(x)$, le terme $ax^2$ donne $2a$, et non $a$ : il reste une division à faire.' }, { a: x(-(3 * k * u * u + B1), 2 * u), m: 'Tu as cherché où $f\'$ s\'annule. Un point d\'inflexion se cherche avec $f\'\'$.' },
{ a: String(u), m: 'C\'est l\'abscisse donnée. On cherche le coefficient $a$ : écris que $f\'\'$ s\'annule en ce nombre.' }];
}
case 'Condition de convexité d\'un polynôme de degré 4': {
const a = +(m(/x\^4 ([+-] \d*)x\^3/)[0] || '').replace(' ', '').replace(/^([+-])$/, '$11');
return [{ a: x(3 * a * a, 4), m: 'Dans $f\'\'(x)$, le terme $bx^2$ donne $2b$, et non $b$. Reprends le discriminant avec ce coefficient.' }, { a: '0', m: 'Remplace $b$ par $0$ dans $f\'\'(x)$, puis mets $x$ en facteur : cette expression est-elle toujours positive ?' }];
}
case 'Tangente au point d\'inflexion d\'une cubique': {
const a = f[3], b = f[2] || 0, x0 = -b / (3 * a), y0 = ev(f, x0), t = ev(f1, x0), Y = (g, h) => (q.options ? `$y = ${poly([g, h]) || 0}$` : `y=${o.polynome([g, h]) || 0}`);
return [{ a: Y(f1[0], f[0] || 0), m: 'C\'est la tangente au point d\'abscisse $0$. Cherche d\'abord l\'abscisse du point d\'inflexion avec $f\'\'$.' }, { a: Y(t, y0), m: 'Contrôle : la tangente passe-t-elle par le point d\'inflexion ? Développe $f\'(a)(x - a) + f(a)$ sans oublier le terme $-a \\times f\'(a)$.' },
{ a: Y(0, y0), m: 'Cette droite est horizontale. Calcule la valeur de $f\'$ au point d\'inflexion pour connaître la pente de la tangente.' }, ...(q.options ? [{ a: /y/, m: 'Contrôle ta droite : elle passe par le point d\'inflexion, et sa pente est la valeur de $f\'$ en ce point.' }] : [])];
}
case 'Points d\'inflexion d\'une fonction de degré 4': {
const k2 = -f[2] / 6, RAC = 'L\'équation $f\'\'(x) = 0$ donne la valeur de $x^2$. Il reste à trouver les deux nombres qui ont ce carré.', Z = 'Calcule $f\'\'(0)$ : est-ce $0$ ? En $0$, c\'est $f\'$ qui s\'annule.';
if (q.options) return parChoix((t, v) => (/x = 0/.test(t) ? Z : v === -k2 ? RAC : M2));
return [{ a: k2 > 1 ? [`(${-k2};${k2})`, String(k2)] : [String(-12 * k2)], m: k2 > 1 ? RAC : M2 }, { a: '0', m: Z }];
}
case 'Annulation de $f\'\'$ sans changement de signe':
return parChoix((t) => (/Deux/.test(t) ? 'Regarde la courbe de chaque côté de chacun de ces nombres : $f\'\'$ change-t-elle de signe les deux fois ?' : /Aucun/.test(t) ? 'Suis la courbe de gauche à droite : passe-t-elle quelque part d\'un côté à l\'autre de l\'axe des abscisses ?' : 'Regarde la courbe juste avant et juste après ce nombre : est-elle du même côté de l\'axe, ou change-t-elle de côté ?'));
case 'Convexité et position par rapport à une tangente': case 'Concavité du logarithme et tangente': {
const E = /^Conv/.test(q.title), sens = E ? /\\le/ : /\\ge/;
return parChoix((t) => (sens.test(t) ? (E ? 'Trace une courbe convexe et une de ses tangentes : laquelle est au-dessus de l\'autre ?' : 'Trace une courbe concave et une de ses tangentes : laquelle est au-dessus de l\'autre ?')
: 'Contrôle la droite choisie : la tangente passe par le point de la courbe d\'abscisse donnée, et son coefficient directeur est la valeur de la dérivée en ce nombre.'));
}
case 'Position de la courbe par rapport à une tangente':
return [{ a: /uniquement/, m: 'L\'exponentielle est convexe sur $\\mathbb{R}$ entier. Teste aussi un nombre négatif, par exemple $x = -1$.' }, { a: /./, m: 'Une courbe convexe est-elle au-dessus ou au-dessous de ses tangentes ? Contrôle avec $x = 1$.' }];
case 'Convexité et signe de la dérivée seconde':
return [{ a: /f'\(x\)/, m: 'Le signe de $f\'$ donne les variations de $f$. La convexité dépend des variations de $f\'$.' }, { a: /f''/, m: 'Essaie avec $f(x) = x^2$, qui est convexe : quel est le signe de sa dérivée seconde ?' }, { a: /./, m: 'Une fonction convexe peut prendre des valeurs négatives : pense à $x^2 - 1$. Le signe de $f$ ne renseigne pas sur sa convexité.' }];
case 'Intervalle de concavité avec exponentielle':
return [{ a: /cup/, m: 'C\'est une réunion de deux intervalles. Le signe d\'un trinôme change en chaque racine : lequel faut-il pour une fonction concave ?' }, { a: /\[-1/, m: 'C\'est là que $g$ est négative. La concavité se lit sur le signe de $g\'\'$.' }, { a: /./, m: 'Dérive de nouveau le produit, puis calcule le discriminant du trinôme qui multiplie $e^x$.' }];
case 'Corriger l\'erreur : point d\'inflexion':
return [{ a: (m(/donc \$x_0 = (-?\d+)\$/)[0] || 'aucune'), m: 'C\'est le résultat du travail proposé, qui contient une erreur. Refais les deux dérivations, puis cherche où $f\'\'$ change de signe.' }];
case 'Trouver l\'erreur : point d\'inflexion':
return [{ a: ['1', '2', '3'], m: 'Refais le calcul de cette ligne à partir de ce qui la précède. Trouves-tu autre chose que ce qui est écrit ?' }];
default: return [];
}
};
const cubique = (c, d, s) => (x) => d + (s * ((x - c) ** 3 - 12 * (x - c))) / 4;
const passage = (f, a, b) => { const l = []; for (let x = a; x <= b; x++) l.push(`(${txt(x)} ; ${txt(f(x))})`); return l.join(', '); };
const dessin = (f, a, b, P) => {
const v = []; for (let x = a; x <= b; x += 0.125) v.push(f(x));
return repere({ x: [Math.min(a, -1), Math.max(b, 1)], y: [Math.floor(Math.min(...v, -1)), Math.ceil(Math.max(...v, 1))], courbes: [{ f, c: C.bleu, de: a, a: b }], points: P.map(([n, x]) => [x, f(x), n]),
dit: `Courbe de f sur l'intervalle [${txt(a)} ; ${txt(b)}]. Elle passe par les points ${passage(f, a, b)}. Points marqués : ${P.map(([n, x]) => `${n}(${txt(x)} ; ${txt(f(x))})`).join(', ')}.` });
};
const SI = ['>', '<'];
const pente = (a, b) => (b === 1 ? poly([a, 0]) : `${a < 0 ? '-' : ''}\\dfrac{${Math.abs(a) === 1 ? '' : Math.abs(a)}x}{${b}}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TA4(q, o) {
const vus = [String(q.answer)];
return fautes(q, o).map((e) => (e.a instanceof RegExp ? e : { ...e, a: [].concat(e.a).map(String).filter((t) => !vus.includes(t) && vus.push(t)) })).filter((e) => e.a instanceof RegExp || e.a.length);
},
familles_TA4() {
return {
1: [
() => {
const Q = pick(['Le nombre d\'abonnés d\'une chaîne', 'Le prix d\'un billet', 'Le niveau d\'un lac', 'La température d\'une pièce', 'La population d\'une ville', 'La vitesse d\'un cycliste', 'Le stock d\'un magasin', 'La consommation d\'eau d\'un village']);
const h = rnd(0, 1), v = rnd(0, 1), k = h === v ? 0 : 1, H = ['augmente', 'diminue'][h], N = ['hausse', 'baisse'][h];
const phrase = pick([`${Q} ${H} de ${v ? 'moins en moins' : 'plus en plus'} vite.`, `${Q} ${H}, et cette ${N} ${v ? 'ralentit' : 's\'accélère'}.`]);
const T = (i, j) => `$f'(t) ${SI[i]} 0$ et $f''(t) ${SI[j]} 0$`;
const M = (i) => (i !== h ? 'Le signe de $f\'$ dit si la quantité augmente ou diminue. Relis le verbe de la phrase.' : 'Le signe de $f\'\'$ dit si $f\'$ augmente ou diminue. Écris trois valeurs possibles de $f\'$, avec leur signe, puis compare-les.');
return qcm({
title: 'Traduire une phrase avec $f\'$ et $f\'\'$', skill: 'Relier une évolution aux signes des deux dérivées',
statement: `« ${phrase} »\n\nOn note $f(t)$ cette quantité à l'instant $t$. Quels signes traduisent cette phrase ?`,
bon: T(h, k), faux: melange([0, 1, 2, 3].map((n) => [n >> 1, n & 1]).filter(([i, j]) => i !== h || j !== k)).map(([i, j]) => [T(i, j), M(i)]),
hint1: 'La quantité augmente ou diminue : quel signe pour $f\'$ ? Ensuite, demande-toi si $f\'$ augmente ou diminue.',
hint2: `Donne des valeurs à la vitesse d'évolution $f'$ : par exemple $${h ? (v ? '-5' : '-1') : (v ? '5' : '1')}$, puis $${h ? '-3' : '3'}$, puis $${h ? (v ? '-1' : '-5') : (v ? '1' : '5')}$.`,
solution: `La quantité ${H} : $f'(t) ${SI[h]} 0$.\n\nCette ${N} ${v ? 'ralentit : $f\'$ se rapproche de $0$' : 's\'accélère : $f\'$ s\'éloigne de $0$'}. Comme $f'$ est ${h ? 'négative' : 'positive'}, elle est ${k ? 'décroissante' : 'croissante'}, donc $f''(t) ${SI[k]} 0$ : la courbe est ${k ? 'concave' : 'convexe'}.`
});
},
() => {
const Z = cherche(() => [rnd(-6, 6), rnd(-6, 6), rnd(-6, 6)], ([a, b, c]) => a < b && b < c), i = rnd(0, 2), s = pick(['+', '-']), t = s === '+' ? '-' : '+', S = [0, 1, 2, 3].map((n) => (n <= i ? s : t));
return exo({
title: 'Point d\'inflexion dans un tableau de signes', skill: 'Reconnaître un changement de signe de la dérivée seconde',
statement: `Une fonction $f$ est deux fois dérivable sur $\\mathbb{R}$. Voici le tableau de signes de sa **dérivée seconde**.\n\n${signes({ x: ['-∞', ...Z.map(String), '+∞'], lignes: [['f\'\'(x)', S[0], '0', S[1], '0', S[2], '0', S[3]]] })}\n\nLa courbe de $f$ a un seul point d'inflexion. Quelle est son abscisse ?`,
answer: String(Z[i]), hint1: 'Que doit faire $f\'\'$ en un point d\'inflexion, en plus de s\'annuler ?', hint2: 'Pour chaque zéro, compare le signe écrit juste avant et le signe écrit juste après.',
solution: `La dérivée seconde s'annule trois fois, mais elle ne change de signe qu'en $${Z[i]}$. C'est l'abscisse du point d'inflexion.\n\nEn $${Z.filter((_, n) => n !== i).join('$ et en $')}$, $f''$ garde le même signe : la convexité ne change pas.`,
fautes: Z.filter((_, n) => n !== i).map((z) => ({ a: String(z), m: 'La dérivée seconde s\'annule en ce nombre. Quel est son signe juste avant ? Et juste après ?' }))
});
},
() => {
const P = rnd(0, 1), [a, b] = P ? [rnd(1, 3), rnd(5, 9)] : [-rnd(5, 9), -rnd(1, 3)], conv = pick([1, -1]), k = () => rnd(1, 4), c = () => rnd(1, 9), K = (n) => (n === 1 ? '' : n), y = b - a;
const F = () => {
const n = k(), d = c(), e = pick([d, -d]);
return [[`${poly([n, 0, e])}`, `${2 * n}`, 1, 1], [`${d} - ${K(n)}x^2`, `-${2 * n}`, -1, -1], [`${poly([n, 0, 0, e])}`, `${6 * n}x`, 1, -1], [`${d} - ${K(n)}x^3`, `-${6 * n}x`, -1, 1],
[`\\dfrac{${n}}{x}`, `\\dfrac{${2 * n}}{x^3}`, 1, -1], [`-\\dfrac{${n}}{x}`, `-\\dfrac{${2 * n}}{x^3}`, -1, 1], [`${K(n)}e^x ${plus(e)}`, `${K(n)}e^x`, 1, 1], [`${d} - ${K(n)}e^x`, `-${K(n)}e^x`, -1, -1],
...(P ? [[`\\sqrt{x} ${plus(e)}`, '-\\dfrac{1}{4x\\sqrt{x}}', -1], [`${d} - \\sqrt{x}`, '\\dfrac{1}{4x\\sqrt{x}}', 1]] : [])].map((l) => ({ t: l[0], d: l[1], s: P ? l[2] : l[3] }));
};
const L = melange(F()), B = L.find((l) => l.s === conv), W = L.filter((l) => l.s !== conv).slice(0, 3), mot = conv > 0 ? 'convexe' : 'concave';
return qcm({
title: 'Choisir une fonction convexe ou concave sur un intervalle', skill: 'Connaître la convexité des fonctions de référence',
statement: `Laquelle de ces fonctions est **${mot}** sur l'intervalle $[${a} ; ${b}]$ ?`, bon: `$f(x) = ${B.t}$`,
faux: W.map((l) => [`$f(x) = ${l.t}$`, `Ici, $f''(x) = ${l.d}$. Quel est son signe quand $x$ est entre $${a}$ et $${b}$ ?`]),
hint1: 'Imagine l\'allure de chaque courbe sur cet intervalle : creux ou bosse ?', hint2: `Une fonction ${mot} a une dérivée seconde ${conv > 0 ? 'positive' : 'négative'}. Sur $[${a} ; ${b}]$, $x$ est ${P ? 'positif' : 'négatif'}.`,
solution: `On cherche le signe de la dérivée seconde sur $[${a} ; ${b}]$, où $x$ est ${P ? 'positif' : 'négatif'}.\n\nPour $f(x) = ${B.t}$, on trouve $f''(x) = ${B.d}$, qui est ${conv > 0 ? 'positif' : 'négatif'} : la fonction est ${mot}.\n\nLes trois autres dérivées secondes sont ${conv > 0 ? 'négatives' : 'positives'} sur cet intervalle.`
});
},
() => {
const c = rnd(-2, 2), d = rnd(-1, 1), s = pick([1, -1]), f = cubique(c, d, s), O = pick([[-2, 0, 2, 4], [-3, -2, 0, 2], [-4, -2, 0, 2], [-2, 0, 2, 3], [-4, -3, 0, 2], [-2, 0, 3, 4]]), P = O.map((x, i) => ['MNPR'[i], c + x]);
const [g, h] = O.includes(4) ? [3, 4] : O.includes(-4) ? [4, 3] : pick([[3, 4], [4, 3]]);
return exo({
title: 'Repérer le point d\'inflexion sur la courbe de $f$', skill: 'Voir où une courbe traverse sa tangente',
statement: `Voici la courbe d'une fonction $f$. Un seul des quatre points marqués est un point d'inflexion.${dessin(f, c - g, c + h, P)}Quelle est l'abscisse de ce point d'inflexion ?`, answer: String(c),
hint1: 'En un point d\'inflexion, la courbe passe d\'une forme de creux à une forme de bosse, ou l\'inverse.', hint2: 'En chaque point, imagine la tangente : la courbe reste-t-elle du même côté, ou la traverse-t-elle ?',
solution: `À gauche du point d'abscisse $${c}$, la courbe est en forme de ${s > 0 ? 'bosse : $f$ est concave' : 'creux : $f$ est convexe'}. À droite, elle est en forme de ${s > 0 ? 'creux : $f$ est convexe' : 'bosse : $f$ est concave'}.\n\nLa convexité change en ce point : l'abscisse du point d'inflexion est $${c}$.`,
fautes: [{ a: [c - 2, c + 2].map(String), m: 'En ce point, la tangente est horizontale et la courbe reste du même côté. C\'est un extremum local, pas un point d\'inflexion.' }, { a: O.filter((x) => Math.abs(x) > 2).map((x) => String(c + x)), m: 'Autour de ce point, la courbe garde la même forme. Cherche l\'endroit où l\'on passe d\'un creux à une bosse, ou l\'inverse.' }]
});
}
],
2: [
() => {
const c = rnd(-1, 1), d = rnd(-1, 1), s = pick([1, -1]), f = cubique(c, d, s), n = melange(['M', 'N', 'P', 'R']), O = [-3, -1, 1, 3], P = O.map((x, i) => [n[i], c + x]);
const sg = O.map((x) => [s * (x * x - 4) > 0 ? 0 : 1, s * x > 0 ? 0 : 1]), i = rnd(0, 3), [u, v] = sg[i];
return qcm({
title: 'Retrouver un point d\'après les signes de $f\'$ et de $f\'\'$', skill: 'Lire les signes des deux dérivées sur une courbe',
statement: `Voici la courbe d'une fonction $f$ deux fois dérivable, et quatre de ses points.${dessin(f, c - 4, c + 4, P)}En l'un de ces points, d'abscisse $a$, on a $f'(a) ${SI[u]} 0$ et $f''(a) ${SI[v]} 0$. Lequel ?`,
bon: `Le point $${n[i]}$`, faux: melange([0, 1, 2, 3].filter((j) => j !== i)).map((j) => [`Le point $${n[j]}$`, sg[j][0] !== u ? 'En ce point, la courbe monte-t-elle ou descend-elle ? Compare avec le signe de $f\'(a)$ donné.' : 'Autour de ce point, la courbe est-elle en forme de creux ou de bosse ? Compare avec le signe de $f\'\'(a)$ donné.']),
hint1: 'Le signe de $f\'$ dit si la courbe monte ou descend. Que dit le signe de $f\'\'$ ?', hint2: `$f'(a) ${SI[u]} 0$ : la courbe ${u ? 'descend' : 'monte'}. $f''(a) ${SI[v]} 0$ : elle est en forme de ${v ? 'bosse' : 'creux'}.`,
solution: `$f'(a) ${SI[u]} 0$ : au point cherché, la courbe ${u ? 'descend' : 'monte'}. Il reste deux points possibles.\n\n$f''(a) ${SI[v]} 0$ : autour de ce point, la fonction est ${v ? 'concave, la courbe est en forme de bosse' : 'convexe, la courbe est en forme de creux'}.\n\nC'est le point $${n[i]}$.`
});
},
() => {
const cx = pick([1, -1]), { a, L, j, A, p } = cherche(() => ({ a: rnd(-3, 3), L: rnd(3, 6), j: rnd(1, 5), A: rnd(-6, 9), p: rnd(-4, 4, [0]) }), (t) => t.j < t.L && 2 * t.j !== t.L && (cx * t.p * (2 * t.j - t.L) > 0) && (t.p * t.L) % 2 === 0);
const b = a + L, c = a + j, B = A + p * L, k = A + p * j, moy = (A + B) / 2, [bonS, autre] = cx > 0 ? ['\\le', '\\ge'] : ['\\ge', '\\le'], mot = cx > 0 ? 'convexe' : 'concave';
return qcm({
title: 'Inégalité donnée par une corde', skill: 'Utiliser la définition de la convexité',
statement: `Une fonction $f$ est **${mot}** sur $[${a} ; ${b}]$, avec $f(${a}) = ${A}$ et $f(${b}) = ${B}$. On note $A$ et $B$ les points de sa courbe d'abscisses $${a}$ et $${b}$.\n\nQuelle inégalité obtient-on en comparant la courbe et la corde $[AB]$ à l'abscisse $${c}$ ?`,
bon: `$f(${c}) ${bonS} ${k}$`, faux: [[`$f(${c}) ${autre} ${k}$`, 'Fais un dessin : entre $A$ et $B$, la courbe est-elle au-dessus ou au-dessous de la corde ?'], [`$f(${c}) ${bonS} ${moy}$`, `C'est la moyenne de $f(${a})$ et de $f(${b})$. Mais $${c}$ n'est pas au milieu de l'intervalle $[${a} ; ${b}]$.`], [`$f(${c}) ${autre} ${moy}$`, `Tu as pris la moyenne des deux images. Mais $${c}$ n'est pas au milieu de l'intervalle : cherche l'équation de la droite $(AB)$.`]],
hint1: 'Fais un dessin : une courbe, deux points $A$ et $B$, et la corde qui les relie.', hint2: `Le coefficient directeur de la droite $(AB)$ est $\\dfrac{${B} - ${A < 0 ? `(${A})` : A}}{${b} - ${a < 0 ? `(${a})` : a}} = ${p}$.`,
solution: `La droite $(AB)$ a pour coefficient directeur $${p}$. À l'abscisse $${c}$, la corde est à la hauteur $${A} ${plus(p)} \\times ${j} = ${k}$.\n\nLa fonction est ${mot} : entre $A$ et $B$, sa courbe est ${cx > 0 ? 'au-dessous' : 'au-dessus'} de la corde. Donc $f(${c}) ${bonS} ${k}$.`
});
},
() => {
const V = [
[['Si $f\'$ est croissante sur $\\mathbb{R}$, alors $f$ est convexe sur $\\mathbb{R}$.', true, 'C\'est l\'une des caractérisations de la convexité.'], ['Si $f$ est croissante sur $\\mathbb{R}$, alors $f$ est convexe sur $\\mathbb{R}$.', false, 'La fonction cube est croissante sur $\\mathbb{R}$, mais concave sur $]-\\infty ; 0]$.']],
[['Si $f$ est convexe sur $\\mathbb{R}$, alors $f\'$ est positive sur $\\mathbb{R}$.', false, '$x^2$ est convexe, mais sa dérivée $2x$ est négative avant $0$.'], ['Si $f$ est convexe sur $\\mathbb{R}$, alors $f\'\'$ est positive ou nulle sur $\\mathbb{R}$.', true, 'C\'est l\'une des caractérisations de la convexité.']],
[['Si $f$ est convexe sur $\\mathbb{R}$, alors sa courbe est au-dessus de sa tangente au point d\'abscisse $0$.', true, 'La courbe d\'une fonction convexe est au-dessus de toutes ses tangentes.'], ['Si $f$ est concave sur $\\mathbb{R}$, alors sa courbe est au-dessus de sa tangente au point d\'abscisse $0$.', false, 'La courbe d\'une fonction concave est au-dessous de ses tangentes : pense à $-x^2$.']],
[['Si $f\'\'(0) = 0$, alors la courbe de $f$ a un point d\'inflexion d\'abscisse $0$.', false, 'Pour $x^4$, la dérivée seconde $12x^2$ s\'annule en $0$ sans changer de signe.'], ['Si $f\'\'$ s\'annule en $0$ en changeant de signe, alors la courbe de $f$ a un point d\'inflexion d\'abscisse $0$.', true, 'La convexité change en $0$ : la courbe y traverse sa tangente.']],
[['Si $f$ est convexe sur $\\mathbb{R}$ et si $f\'(0) = 0$, alors $f(0)$ est le minimum de $f$.', true, 'La courbe est au-dessus de sa tangente en $0$, qui est horizontale.'], ['Si $f$ est concave sur $\\mathbb{R}$ et si $f\'(0) = 0$, alors $f(0)$ est le minimum de $f$.', false, 'La courbe est au-dessous de sa tangente horizontale en $0$ : pense à $-x^2$, qui a un maximum en $0$.']],
[['Si $f$ est concave sur $\\mathbb{R}$, alors $-f$ est convexe sur $\\mathbb{R}$.', true, 'La dérivée seconde de $-f$ est $-f\'\'$, qui est positive ou nulle.'], ['Si $f$ est concave sur $\\mathbb{R}$, alors $f$ est négative sur $\\mathbb{R}$.', false, 'La fonction $4 - x^2$ est concave, et elle vaut $4$ en $0$.']]
];
const l = cherche(() => melange(V).slice(0, 4).map((g) => pick(g)), (x) => x.some((t) => t[1]) && x.some((t) => !t[1]));
return multi({
titre: 'Convexité, variations, inflexion : juger des affirmations', competence: 'Distinguer convexité, variations et signe',
sujet: 'Dans chaque affirmation, $f$ est une fonction deux fois dérivable sur $\\mathbb{R}$.', propositions: l.map(([t, v, p]) => ({ t, v, p })),
indice: 'Teste chaque affirmation avec des fonctions simples : $x^2$, $-x^2$, $x^3$, $x^4$, $e^{-x}$, et les mêmes avec une constante ajoutée.', indice2: 'Un seul contre-exemple rend une affirmation fausse. $f\'$ renseigne sur les variations, $f\'\'$ sur la convexité.'
});
}
],
3: [
() => {
const X = pick([
{ n: 'La hauteur d\'un tournesol, en centimètres,', u: 'semaine', de: 'après sa plantation en pot', k: [0.1], a: [5, 8], c: [4, 12], v: 'cm par semaine', q: 'la croissance du tournesol est-elle la plus rapide' },
{ n: 'Le nombre total d\'exemplaires vendus d\'un jeu, en milliers,', u: 'semaine', de: 'après sa sortie', k: [1], a: [3, 6], c: [0, 0], v: 'milliers d\'exemplaires par semaine', q: 'les ventes sont-elles les plus rapides' },
{ n: 'Le nombre total de personnes touchées par la grippe dans une ville', u: 'semaine', de: 'après les premiers cas', k: [1, 2], a: [4, 8], c: [3, 20], v: 'personnes par semaine', q: 'la maladie se propage-t-elle le plus vite' },
{ n: 'La surface d\'un étang couverte par des algues, en mètres carrés,', u: 'jour', de: 'après la première mesure', k: [1, 2], a: [4, 9], c: [10, 60], v: 'm² par jour', q: 'les algues s\'étendent-elles le plus vite' }]);
const k = pick(X.k), a = rnd(...X.a), c = rnd(...X.c), fin = 2 * a - 1, W = rnd(0, 1), R = (x) => Math.round(x * 100) / 100, vm = R(3 * k * a * a), T = (n, e) => `${n === 1 ? '' : nb(R(n))}${e}`;
const f = `-${T(k, 't^3')} + ${T(3 * k * a, 't^2')}${c ? ` + ${c}` : ''}`, f1 = `-${T(3 * k, 't^2')} + ${T(6 * k * a, 't')}`, f2 = `-${T(6 * k, 't')} + ${nb(R(6 * k * a))}`;
return exo({
title: 'Moment où une hausse est la plus rapide', skill: 'Interpréter un point d\'inflexion dans une situation',
statement: `${X.n} est modélisé${/^La/.test(X.n) ? 'e' : ''} par la fonction $f$, où $t$ est le nombre de ${X.u}s ${X.de} et $0 \\le t \\le ${fin}$ :\n\n$$f(t) = ${f}$$\n\n${W ? `Quelle est la **plus grande vitesse** d'évolution, en ${X.v} ?` : `Au bout de combien de ${X.u}s ${X.q} ?`}`,
answer: rep(W ? vm : a), hint1: 'La vitesse d\'évolution est $f\'(t)$. On cherche quand **elle** est maximale : quelle fonction faut-il étudier ?', hint2: `$f'(t) = ${f1}$. Dérive $f'$ pour connaître ses variations.`,
solution: `La vitesse d'évolution est donnée par la dérivée :\n\n$$f'(t) = ${f1}$$\n\nPour trouver son maximum, on dérive de nouveau :\n\n$$f''(t) = ${f2}$$\n\n$f''$ est positive avant $t = ${a}$ et négative après : $f'$ est croissante puis décroissante. Elle est maximale pour $t = ${a}$, qui est l'abscisse du point d'inflexion.\n\n${W ? `La plus grande vitesse est $f'(${a}) = ${nb(vm)}$ ${X.v}.` : `La hausse est la plus rapide au bout de $${a}$ ${X.u}s. Ensuite, elle ralentit.`}`,
fautes: [...(W ? [{ a: String(a), m: `C'est le moment où la vitesse est maximale. On demande la valeur de cette vitesse, en ${X.v}.` }, { a: rep(R(2 * k * a ** 3 + c)), m: 'C\'est la valeur de $f$ à cet instant. La vitesse d\'évolution est donnée par $f\'$.' }] : [{ a: rep(vm), m: `C'est une vitesse. On demande un nombre de ${X.u}s.` }]), { a: String(2 * a), m: 'En ce nombre, c\'est $f\'$ qui s\'annule : la vitesse serait nulle. On cherche quand la vitesse est la plus grande.' }, { a: String(fin), m: 'C\'est la fin de la période étudiée. La quantité y est la plus grande, mais est-ce sa vitesse d\'évolution ?' }]
});
},
() => {
const P = rnd(0, 1), [s, cr, av, ap, v1, v2, ext, op, pos] = P ? ['\\ge', 'croissante', '\\le', '\\ge', 'décroissante', 'croissante', 'minimum', '\\ge', 'au-dessus'] : ['\\le', 'décroissante', '\\ge', '\\le', 'croissante', 'décroissante', 'maximum', '\\le', 'au-dessous'];
return ordre({
titre: 'Démonstration : la courbe et ses tangentes', competence: 'Rédiger une démonstration du programme',
sujet: `Une fonction $f$ est deux fois dérivable sur un intervalle $I$, avec $f''(x) ${s} 0$ pour tout $x$ de $I$. Soit $a$ un réel de $I$. On veut démontrer que la courbe de $f$ est **${pos}** de sa tangente au point d'abscisse $a$.`,
etapes: ['On étudie l\'écart entre la courbe et la tangente. On pose $g(x) = f(x) - f\'(a)(x - a) - f(a)$ pour tout $x$ de $I$.', 'Cette fonction est dérivable sur $I$, et $g\'(x) = f\'(x) - f\'(a)$.', `Or $f'$ est ${cr}, d'après le signe de $f''$. Donc $g'(x) ${av} 0$ si $x \\le a$, et $g'(x) ${ap} 0$ si $x \\ge a$.`, `Ainsi, $g$ est ${v1} avant $a$, puis ${v2} après $a$ : elle admet un ${ext} en $a$.`, `Cet extremum vaut $g(a) = 0$. Donc $g(x) ${op} 0$ pour tout $x$ de $I$.`],
retenir: `L'écart entre la courbe et la tangente est ${P ? 'positif ou nul' : 'négatif ou nul'} : la courbe est ${pos} de sa tangente en $a$.`,
indice: 'Pour comparer une courbe et une droite, quelle fonction étudie-t-on ? C\'est elle qui ouvre la démonstration.', redaction: true
});
},
() => {
const g = pick(['rac', 'inv', 'rac', 'cube']);
const { a, h, f, d, v, w, m } = cherche(() => {
const h = pick([-0.5, -0.4, -0.3, -0.2, -0.1, 0.1, 0.2, 0.3, 0.4, 0.5]);
if (g === 'rac') { const r = rnd(2, 5), a = r * r; return { a, h, f: '\\sqrt{x}', d: `\\dfrac{1}{${2 * r}}`, v: r + h / (2 * r), w: r + h / r, m: 'Vérifie la dérivée : celle de $\\sqrt{x}$ est $\\dfrac{1}{2\\sqrt{x}}$. Refais ensuite le calcul de $f\'(a)(x - a) + f(a)$.' }; }
if (g === 'inv') { const a = pick([2, 4, 5]); return { a, h, f: '\\dfrac{1}{x}', d: `-\\dfrac{1}{${a * a}}`, v: 1 / a - h / (a * a), w: 1 / a + h / (a * a), m: 'Vérifie la dérivée de $\\dfrac{1}{x}$ et son signe, puis refais le calcul de $f\'(a)(x - a) + f(a)$.' }; }
const a = rnd(2, 5); return { a, h, f: 'x^3', d: String(3 * a * a), v: a ** 3 + 3 * a * a * h, w: a ** 3 + 3 * a * h, m: 'Vérifie la dérivée : celle de $x^3$ est $3x^2$. Refais ensuite le calcul de $f\'(a)(x - a) + f(a)$.' };
}, (t) => Math.abs(t.v * 1e4 - Math.round(t.v * 1e4)) < 1e-6 && Math.abs(t.w * 1e4 - Math.round(t.w * 1e4)) < 1e-6);
const R = (x) => Math.round(x * 1e4) / 1e4, b = R(a + h), exc = g === 'rac', E = (x, s) => `$${nb(R(x))}$, par ${s ? 'excès' : 'défaut'}`, D = { rac: '-\\dfrac{1}{4x\\sqrt{x}}', inv: '\\dfrac{2}{x^3}', cube: '6x' }[g], fa = { rac: Math.sqrt(a), inv: 1 / a, cube: a ** 3 }[g], cible = { rac: `\\sqrt{${nb(b)}}`, inv: `\\dfrac{1}{${nb(b)}}`, cube: `${nb(b)}^3` }[g];
const S = 'Sur $]0 ; +\\infty[$, cette fonction est-elle convexe ou concave ? Tu sauras si la tangente est au-dessus ou au-dessous de la courbe.';
return qcm({
title: 'Valeur approchée donnée par une tangente', skill: 'Savoir si une approximation est par excès ou par défaut',
statement: `Pour approcher $${cible}$ sans calculatrice, on remplace la courbe de $f(x) = ${f}$, sur $]0 ; +\\infty[$, par sa tangente au point d'abscisse $${a}$.\n\nQuelle valeur approchée obtient-on ? Est-elle par excès (trop grande) ou par défaut (trop petite) ?`,
bon: E(v, exc), faux: [[E(v, !exc), S], [E(w, exc), m], [E(w, !exc), m]],
hint1: 'Écris l\'équation de la tangente, puis cherche si la courbe est au-dessus ou au-dessous d\'elle.', hint2: `$f'(${a}) = ${d}$ : la tangente a pour équation $y = ${d}(x - ${a}) + ${nb(fa)}$.`,
solution: `Au point d'abscisse $${a}$, on a $f(${a}) = ${nb(fa)}$ et $f'(${a}) = ${d}$. La tangente a pour équation $y = ${d}(x - ${a}) + ${nb(fa)}$.\n\nPour $x = ${nb(b)}$, on obtient $y = ${nb(R(v))}$.\n\nSur $]0 ; +\\infty[$, $f''(x) = ${D}$ est ${exc ? 'négatif : $f$ est concave, sa courbe est au-dessous' : 'positif : $f$ est convexe, sa courbe est au-dessus'} de la tangente. La valeur approchée est donc trop ${exc ? 'grande : c\'est une valeur par excès' : 'petite : c\'est une valeur par défaut'}.`
});
}
],
4: [
() => {
const g = pick(['quart', 'inv', 'rac', 'cube']), t = { quart: pick([-3, -2, 2, 3]), inv: rnd(2, 7), rac: rnd(3, 7), cube: rnd(2, 4) }[g];
const z = rnd(0, 6), [f, D, x0, y0, n, d, dom, conv] = { quart: [poly([1, 0, 0, 0, z]), '4x^3', t, [t ** 4 + z, 1], z - 3 * t ** 4, 1, 'pour tout réel $x$', '12x^2'], inv: ['\\dfrac{1}{x}', '-\\dfrac{1}{x^2}', t, [1, t], 2, t, 'pour tout $x > 0$', '\\dfrac{2}{x^3}'], rac: ['\\sqrt{x}', '\\dfrac{1}{2\\sqrt{x}}', t * t, [t, 1], t, 2, 'pour tout $x > 0$', '-\\dfrac{1}{4x\\sqrt{x}}'], cube: [poly([1, 0, 0, z]), '3x^2', t, [t ** 3 + z, 1], z - 2 * t ** 3, 1, 'pour tout $x > 0$', '6x'] }[g];
const R = g === 'rac', [a, b] = { quart: [4 * t ** 3, 1], inv: [-1, t * t], rac: [1, 2 * t], cube: [3 * t * t, 1] }[g], P = pente(a, b), s = R ? '\\le' : '\\ge', pf = b === 1 ? String(a) : fr(a, b);
return exo({
title: 'La meilleure constante dans une inégalité', skill: 'Utiliser une tangente de pente donnée',
statement: `Quel est le plus ${R ? 'petit' : 'grand'} réel $k$ tel que $${f} ${s} ${P} + k$ ${dom} ?${g === 'inv' || R ? '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*' : ''}`, answer: rep(n, d),
hint1: `Quand $k$ varie, la droite d'équation $y = ${P} + k$ se déplace sans changer de pente. Quelle est sa position limite par rapport à la courbe ?`, hint2: `À la limite, la droite est tangente à la courbe de $f(x) = ${f}$. Cherche où $f'(x) = ${pf}$.`,
solution: `On pose $f(x) = ${f}$. Alors $f''(x) = ${conv}$ ${R ? 'est négatif : $f$ est concave, sa courbe est au-dessous' : `est positif${g === 'quart' ? ' ou nul' : ''} : $f$ est convexe, sa courbe est au-dessus`} de ses tangentes.\n\nOn cherche la tangente de pente $${pf}$ : $${D} = ${pf}$ donne $x = ${x0}$. Le point de contact est $\\left(${x0} ; ${fr(...y0)}\\right)$.\n\nLa droite $y = ${P} + k$ passe par ce point quand $k = ${fr(...y0)} - ${a < 0 ? `\\left(${fr(a * x0, b)}\\right)` : fr(a * x0, b)} = ${fr(n, d)}$. L'inégalité est alors vraie, avec égalité en $${x0}$.\n\nSi $k$ est plus ${R ? 'petit' : 'grand'}, l'inégalité est fausse pour $x = ${x0}$. La réponse est donc $k = ${fr(n, d)}$.`,
fautes: [{ a: rep(x0), m: 'C\'est l\'abscisse du point de contact. Il reste à trouver la constante de l\'équation de la tangente.' }, { a: rep(...y0), m: 'C\'est la hauteur du point de contact. Écris que la droite passe par ce point pour trouver $k$.' }, ...(R ? [] : [{ a: '0', m: g === 'inv' ? 'Avec $k = 0$, l\'inégalité est vraie, mais on peut prendre une constante plus grande : la droite est encore loin de la courbe.' : `Avec $k = 0$, remplace $x$ par $${x0}$ dans l'inégalité : est-elle vraie ?` }])]
});
},
() => {
const cx = pick([1, -1]), { u, m, p, r } = cherche(() => ({ u: rnd(-4, 4, [0]), m: rnd(-6, 6), p: rnd(1, 3), r: rnd(1, 3) }), (t) => t.m !== t.u && t.p !== t.r && t.m + cx * t.p * t.u !== t.u && t.m - cx * t.r * t.u !== t.u), g1 = -cx * p, g2 = cx * r, D = (g) => poly([g, m - g * u]), a = u - rnd(1, 3), b = u + rnd(1, 3), mot = cx > 0 ? 'convexe' : 'concave';
const Y = [g1, g2].flatMap((g) => [m, m + 2 * Math.abs(g) * cx]), figu = repere({ x: [u - 3, u + 3], y: [Math.min(...Y) - 1, Math.max(...Y) + 1], l: 240, courbes: [{ f: (x) => m + g1 * (x - u), c: C.orange, de: u - 2, a: u + 1 / p }, { f: (x) => m + g2 * (x - u), c: C.vert, de: u - 1 / r, a: u + 2 }], points: [[u, m, 'K']], dit: `Les deux tangentes se coupent au point K(${txt(u)} ; ${txt(m)}). ${cx > 0 ? 'La première descend jusqu\'à K, la seconde monte à partir de K' : 'La première monte jusqu\'à K, la seconde descend à partir de K'}.` });
return exo({
title: 'Borner une fonction avec deux tangentes', skill: 'Combiner deux inégalités de convexité',
statement: `Une fonction $f$ est **${mot}** sur $\\mathbb{R}$. Au point d'abscisse $${a}$, sa courbe a pour tangente la droite d'équation $y = ${D(g1)}$. Au point d'abscisse $${b}$, elle a pour tangente la droite d'équation $y = ${D(g2)}$.\n\nQuel est le plus ${cx > 0 ? 'grand' : 'petit'} réel $m$ pour lequel ces deux tangentes permettent d'affirmer que $f(x) ${cx > 0 ? '\\ge' : '\\le'} m$ pour tout réel $x$ ?`, answer: String(m),
hint1: `Où se trouve la courbe d'une fonction ${mot} par rapport à ses tangentes ? Dessine les deux droites.`, hint2: `La courbe est ${cx > 0 ? 'au-dessus' : 'au-dessous'} des **deux** droites à la fois. Cherche leur point d'intersection.`,
solution: `La fonction est ${mot} : pour tout $x$, $f(x) ${cx > 0 ? '\\ge' : '\\le'} ${D(g1)}$ et $f(x) ${cx > 0 ? '\\ge' : '\\le'} ${D(g2)}$.\n\nLes deux droites se coupent quand $${D(g1)} = ${D(g2)}$, soit $x = ${u}$. Leur point commun est $K(${u} ; ${m})$.${figu}Si $x \\le ${u}$, la première droite est ${cx > 0 ? 'au-dessus' : 'au-dessous'} de $K$ : $f(x) ${cx > 0 ? '\\ge' : '\\le'} ${m}$. Si $x \\ge ${u}$, la seconde donne la même inégalité. Près de $K$, les tangentes ne donnent rien de mieux.\n\nDonc $m = ${m}$.`,
fautes: [{ a: String(u), m: `C'est une abscisse. On cherche une hauteur : celle ${cx > 0 ? 'au-dessous de laquelle la courbe ne descend pas' : 'que la courbe ne dépasse pas'}.` }, { a: [g1, g2].map((g) => String(m - g * u)), m: 'C\'est la hauteur d\'une des tangentes en $x = 0$. Dessine les deux droites : à quelle abscisse faut-il se placer ?' }]
});
},
() => {
const { l, j, p } = cherche(() => ({ l: pick([[1, 2], [1, 4], [1, 5], [1, 10]]), j: rnd(0, 4), p: rnd(1, 4) }), (t) => t.l[1] - t.j >= 1 && (t.j || t.l[1] > 2)), T = l[1], la = nb(1 / T), q0 = p * j, t1 = T - j, t2 = 2 * T - j;
const X = pick([['La concentration d\'un médicament dans le sang, en mg/L,', 'e', 'heure', 'l\'injection'], ['Le nombre de malades pendant une épidémie, en centaines,', '', 'semaine', 'le premier relevé'], ['Le nombre de visiteurs d\'un site par jour, en milliers,', '', 'jour', 'le début d\'une campagne de publicité']]), U = poly([p, q0], 't'), K = `e^{-${la}t}`, c = (n) => nb(Math.round((n / T) * 1e4) / 1e4);
const f1 = `(${c(p * (T - j))} - ${p === T ? '' : c(p)}t)${K}`, f2 = `(${p === T * T ? '' : nb(Math.round((p / (T * T)) * 1e4) / 1e4)}t - ${nb(Math.round(((2 * p * T - p * j) / (T * T)) * 1e4) / 1e4)})${K}`;
return exo({
title: 'Quand la baisse commence à ralentir', skill: 'Trouver et interpréter un point d\'inflexion avec une exponentielle',
statement: `${X[0]} est modélisé${X[1]} par la fonction $f$, où $t \\ge 0$ est le temps écoulé depuis ${X[3]}, en ${X[2]}s :\n\n$$f(t) = ${q0 ? `(${U})` : U}${K}$$\n\nCette quantité augmente d'abord, puis elle diminue. Au bout ${X[2] === 'heure' ? 'de combien d\'' : 'de combien de '}${X[2]}s la **baisse** commence-t-elle à ralentir ?`, answer: String(t2),
hint1: 'Une baisse qui ralentit, c\'est une courbe qui descend en forme de creux. Quelle dérivée faut-il étudier ?', hint2: `$f'(t) = ${f1}$. Dérive encore une fois ce produit.`,
solution: `On dérive un produit :\n\n$$f'(t) = ${f1}$$\n\nLa quantité augmente jusqu'à $t = ${t1}$, puis diminue.\n\nOn dérive de nouveau :\n\n$$f''(t) = ${f2}$$\n\nL'exponentielle est positive, donc $f''(t)$ est négatif avant $t = ${t2}$ et positif après.\n\nEntre $${t1}$ et $${t2}$, la baisse s'accélère. À partir de $t = ${t2}$, $f$ est convexe : la baisse ralentit.`,
fautes: [{ a: String(t1), m: 'À cet instant, $f\'$ s\'annule : la quantité est maximale et la baisse commence. On cherche quand cette baisse se met à ralentir.' }, ...(j ? [{ a: String(2 * T), m: `As-tu tenu compte du nombre ajouté à $${p === 1 ? '' : p}t$ dans la parenthèse ? Reprends les deux dérivées du produit.` }] : [])]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TA4"] = "e7edd9";
