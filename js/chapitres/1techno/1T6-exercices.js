// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/generators1T8.js, js/complementsLycee.js, js/familles/1T1.js, js/familles/1T2.js, js/familles/1T3.js, js/familles/1T4.js, js/familles/1T5.js, js/familles/1T6.js, js/familles/1T7.js, js/familles/1T8.js : ne pas modifier.
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_1T5_px(cs, v = 'x') {
const n = cs.length - 1; const out = [];
cs.forEach((c, i) => {
const d = n - i;
if (!c) return;
const a = Math.abs(c);
const mon = d === 0 ? '' : d === 1 ? v : `${v}^${d}`;
const body = a === 1 && d > 0 ? mon : `${this.dec(a, 4)}${mon}`;
out.push(out.length ? `${c < 0 ? '-' : '+'} ${body}` : `${c < 0 ? '-' : ''}${body}`);
});
return out.length ? out.join(' ') : '0';
},
_1T6_NUA: [
{ x: 'Température extérieure moyenne (en °C)', y: 'Consommation de chauffage (en kWh par jour)', a: [-2.5, -2, -3], b: [55, 60, 65], xs: [-2, 0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 12], d: 1, n: 2, gx: 'la température', gy: 'la consommation', ux: '°C', uy: 'kWh' },
{ x: 'Distance domicile-lycée (en km)', y: 'Durée du trajet (en min)', a: [2, 2.5, 3], b: [4, 5, 6], xs: [1, 2, 3, 4, 5, 6, 8, 10, 12, 15], d: 0, n: 3, gx: 'la distance', gy: 'la durée', ux: 'km', uy: 'min' },
{ x: 'Surface d\'un logement (en m²)', y: 'Loyer mensuel (en euros)', a: [11, 12, 14], b: [120, 150, 180], xs: [20, 25, 30, 35, 40, 45, 50, 60, 70, 80], d: 0, n: 30, gx: 'la surface', gy: 'le loyer', ux: 'm²', uy: 'euros' },
{ x: 'Ensoleillement quotidien (en h)', y: 'Production d\'un panneau solaire (en kWh)', a: [0.3, 0.4, 0.5], b: [0.7, 0.9], xs: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11], d: 1, n: 0.3, gx: 'l\'ensoleillement', gy: 'la production', ux: 'h', uy: 'kWh' },
{ x: 'Masse d\'un colis (en kg)', y: 'Tarif d\'envoi (en euros)', a: [1.2, 1.5, 2], b: [5, 6, 7], xs: [1, 2, 3, 4, 5, 6, 8, 10], d: 1, n: 0.8, gx: 'la masse', gy: 'le tarif', ux: 'kg', uy: 'euros' }
],
_1T6_SER: [
{ s: 'le nombre d\'abonnés (en milliers) d\'un service d\'autopartage', g: 'le nombre d\'abonnés', u: 'milliers d\'abonnés', a: [1.5, 2, 2.5, 3], b: [12, 15, 20], d: 1, up: true },
{ s: 'le chiffre d\'affaires annuel (en milliers d\'euros) d\'une boulangerie', g: 'le chiffre d\'affaires', u: 'milliers d\'euros', a: [6, 8, 10, 12], b: [250, 280, 300], d: 0, up: true },
{ s: 'la consommation d\'énergie (en MWh) d\'un gymnase en cours de rénovation', g: 'la consommation', u: 'MWh', a: [-4, -5, -6], b: [120, 140, 150], d: 0, up: false },
{ s: 'le nombre de bornes de recharge (en centaines) d\'une agglomération', g: 'le nombre de bornes', u: 'centaines de bornes', a: [0.8, 1.2, 1.5], b: [2, 3, 4], d: 1, up: true },
{ s: 'la quantité de déchets non triés (en kg par habitant) d\'une commune', g: 'la quantité de déchets non triés', u: 'kg par habitant', a: [-6, -7.5, -8], b: [260, 280, 300], d: 1, up: false }
],
_1T6_ys(xs, a, b, d, noise) {
const f = 10 ** d;
return xs.map((x) => Math.round((a * x + b + (Math.random() * 2 - 1) * noise) * f) / f);
},
_1T6_tab(hx, hy, xs, ys) {
const D = (v) => `$${this.dec(v, 4)}$`;
return this._xtab([hx, ...xs.map(D)], [[hy, ...ys.map(D)]]);
},
_1T6_mean(v) { return this._r(v.reduce((s, x) => s + x, 0) / v.length); },
_1T6_cloud(C, n) {
for (let k = 0; k < 300; k++) {
const xs = this.pickDistinct(C.xs, n).sort((u, v) => u - v);
const ys = this._1T6_ys(xs, this.randChoice(C.a), this.randChoice(C.b), C.d, C.n);
const xm = this._1T6_mean(xs); const ym = this._1T6_mean(ys);
if (Math.abs(xm * 100 - Math.round(xm * 100)) < 1e-6 && Math.abs(ym * 100 - Math.round(ym * 100)) < 1e-6 && ys.every((y) => y > 0)) return { xs, ys, xm, ym };
}
return null;
},
_1T6_eq(a, b) { return `y = ${this._1T5_px([a, b])}`; },
gen_1T6(tier) {
const g4 = this._g4X('1T6', tier, 3);
if (g4) return g4;
const T = '1T6';
const D = (x) => this.dec(x, 4);
const fam = this.randInt(0, 2);
if (tier === 1) {
if (fam === 0) {
const C = this.randChoice(this._1T6_NUA);
const n = this.randChoice([4, 5]);
const cl = this._1T6_cloud(C, n);
if (!cl) return this.gen_1T6(1);
const { xs, ys, xm, ym } = cl;
const med = (v) => (n === 5 ? v[2] : this._r((v[1] + v[2]) / 2));
const ysort = ys.slice().sort((u, v) => u - v);
return this._xa([`(${this.decText(xm)};${this.decText(ym)})`, 'Saisir les coordonnées sous la forme (x ; y), par exemple (4;12,5).'], T, 1, 'Point moyen d\'un nuage',
'Calculer les coordonnées du point moyen',
`Le tableau suivant donne, pour $${n}$ relevés, les valeurs de deux variables.${this._1T6_tab(C.x, C.y, xs, ys)}Déterminer les coordonnées du point moyen $G$ du nuage de points.`,
`$G(${D(xm)} ; ${D(ym)})$`,
[`$G(${D(ym)} ; ${D(xm)})$`, `$G(${D(med(xs))} ; ${D(med(ysort))})$`, `$G(${D(xm)} ; ${D(this._r(ym * n))})$`, `$G(${D(this._r(xm + 1))} ; ${D(ym)})$`],
'Le point moyen $G(\\bar{x} ; \\bar{y})$ a pour coordonnées la moyenne des $x_i$ et la moyenne des $y_i$.',
`$\\bar{x} = \\frac{${xs.map(D).join(' + ')}}{${n}}$.`,
`$\\bar{x} = \\frac{${xs.map(D).join(' + ')}}{${n}} = ${D(xm)}$ et $\\bar{y} = \\frac{${ys.map(D).join(' + ')}}{${n}} = ${D(ym)}$. Donc $G(${D(xm)} ; ${D(ym)})$.`
);
}
const C = this.randChoice(this._1T6_NUA);
const a = this.randChoice(C.a); const b = this.randChoice(C.b);
if (fam === 1) {
const lo = Math.min(...C.xs); const hi = Math.max(...C.xs);
let x0;
do { x0 = this.randChoice(C.xs) + this.randChoice([-1, 1]) * (C.xs[1] - C.xs[0] > 2 ? 2 : 0.5); } while (x0 <= lo || x0 >= hi);
const y0 = this._r(a * x0 + b);
return this._xa([this.decText(y0), this._VAL], T, 1, 'Estimation par interpolation',
'Utiliser un ajustement affine pour estimer une valeur',
`Pour des relevés où $x$ désigne ${C.gx} (en ${C.ux}) et $y$ ${C.gy} (en ${C.uy}), avec $x$ compris entre $${D(lo)}$ et $${D(hi)}$, un tableur fournit la droite d'ajustement d'équation $${this._1T6_eq(a, b)}$. Estimer ${C.gy} pour $x = ${D(x0)}$.`,
`$${D(y0)}$`,
[`$${D(this._r(a * x0))}$`, `$${D(this._r((x0 - b) / a))}$`, `$${D(this._r(b * x0 + a))}$`, `$${D(this._r(a + b))}$`],
'Pour estimer $y$ à partir d\'une valeur de $x$, on remplace $x$ par cette valeur dans l\'équation de la droite d\'ajustement.',
`Calcule $${D(a)} \\times ${this.paren(D(x0))} ${b < 0 ? '-' : '+'} ${D(Math.abs(b))}$.`,
`$y = ${D(a)} \\times ${this.paren(D(x0))} ${b < 0 ? '-' : '+'} ${D(Math.abs(b))} = ${D(y0)}$. Comme $${D(x0)}$ est compris entre $${D(lo)}$ et $${D(hi)}$, il s'agit d'une interpolation : l'estimation est raisonnable, environ $${D(y0)}$ ${C.uy}.`
);
}
const k = this.randChoice([1, 2, 5, 10]);
const v = this._r(k * a);
return this._xa([this.decText(v), 'Saisir le nombre, précédé du signe « - » pour une baisse (virgule décimale si besoin).'], T, 1, 'Interpréter le coefficient directeur',
'Interpréter le coefficient directeur d\'un ajustement affine',
`Pour des relevés où $x$ désigne ${C.gx} (en ${C.ux}) et $y$ ${C.gy} (en ${C.uy}), on a obtenu la droite d'ajustement d'équation $${this._1T6_eq(a, b)}$. D'après ce modèle, de combien varie ${C.gy} lorsque ${C.gx} augmente de $${k}$ ${C.ux} ?`,
`$${D(v)}$`,
[`$${D(this._r(-v))}$`, `$${D(this._r(a * k + b))}$`, `$${D(b)}$`, `$${D(this._r(k * b))}$`].filter((o) => o !== `$${D(v)}$`),
'Le long d\'une droite $y = ax + b$, quand $x$ augmente de $1$, $y$ varie de $a$ (le coefficient directeur) ; l\'ordonnée à l\'origine $b$ n\'intervient pas.',
`Quand $x$ augmente de $1$, $y$ varie de $${D(a)}$.`,
`Quand $x$ augmente de $${k}$, $y$ varie de $${k} \\times ${this.paren(D(a))} = ${D(v)}$ : ${C.gy} ${v > 0 ? 'augmente' : 'diminue'} d'environ $${D(Math.abs(v))}$ ${C.uy}.`.replace(/\$1 \\times \(?([^$]*?)\)? = /, '$')
);
}
const C = this.randChoice(this._1T6_SER);
const Y0 = this.randChoice([2016, 2017, 2018, 2019]);
const a = this.randChoice(C.a); const b = this.randChoice(C.b);
const E = this._1T6_eq(a, b);
const est = (x) => this._r(a * x + b);
if (tier === 2) {
if (fam === 0) {
const yr = Y0 + this.randInt(8, 12);
const x = yr - Y0 + 1;
return this._xa([this.decText(est(x)), this._VAL], T, 2, 'Extrapolation',
'Utiliser un ajustement affine pour une prévision',
`On étudie ${C.s} à partir de l'année ${Y0}. On note $x$ le rang de l'année ($x = 1$ pour ${Y0}, $x = 2$ pour ${Y0 + 1}, etc.) et $y$ ${C.g}. Un tableur donne la droite d'ajustement d'équation $${E}$. Estimer ${C.g} en ${yr}.`,
`$${D(est(x))}$`,
[`$${D(est(x - 1))}$`, `$${D(est(x + 1))}$`, `$${D(this._r(a * (yr - Y0) * 10 + b))}$`, `$${D(this._r(a * x))}$`],
'On détermine d\'abord le rang de l\'année demandée, puis on le remplace dans l\'équation de la droite.',
`L'année ${yr} a pour rang $x = ${yr} - ${Y0} + 1$.`,
`L'année ${yr} a pour rang $x = ${yr} - ${Y0} + 1 = ${x}$. $y = ${D(a)} \\times ${x} ${b < 0 ? '-' : '+'} ${D(Math.abs(b))} = ${D(est(x))}$, soit environ $${D(est(x))}$ ${C.u}. Il s'agit d'une extrapolation : elle suppose que la tendance se maintient jusqu'en ${yr}.`
);
}
if (fam === 1) {
const x = this.randInt(2, 6);
const f = 10 ** C.d;
let obs;
do { obs = Math.round((est(x) + (Math.random() * 2 - 1) * Math.abs(a) * 1.5) * f) / f; } while (obs === est(x));
const e = this._r(obs - est(x));
return this._xa([this.decText(e), 'Saisir l\'écart (valeur observée moins valeur estimée), précédé du signe « - » s\'il est négatif.'], T, 2, 'Valeur observée et valeur estimée',
'Comparer une valeur observée à une valeur estimée',
`On étudie ${C.s}. On note $x$ le rang de l'année ($x = 1$ pour ${Y0}) et $y$ ${C.g}. La droite d'ajustement a pour équation $${E}$. En ${Y0 + x - 1}, la valeur observée était $${D(obs)}$. Calculer l'écart entre la valeur observée et la valeur estimée par l'ajustement (observée moins estimée).`,
`$${D(e)}$`,
[`$${D(this._r(-e))}$`, `$${D(est(x))}$`, `$${D(this._r(obs - est(x + 1)))}$`, `$${D(this._r(obs - b))}$`].filter((o) => o !== `$${D(e)}$`),
'On calcule la valeur estimée en remplaçant $x$ par le rang de l\'année, puis on la soustrait à la valeur observée.',
`L'année ${Y0 + x - 1} a pour rang $x = ${x}$.`,
`Rang de ${Y0 + x - 1} : $x = ${x}$. Valeur estimée : $${D(a)} \\times ${x} ${b < 0 ? '-' : '+'} ${D(Math.abs(b))} = ${D(est(x))}$. Écart : $${D(obs)} - ${this.paren(D(est(x)))} = ${D(e)}$ : la valeur observée est ${e > 0 ? 'au-dessus' : 'en dessous'} de l'estimation.`
);
}
const xm = this.randChoice([3, 3.5, 4, 4.5, 5]);
const ym = est(xm);
return this._xa([this.decText(b), this._VAL], T, 2, 'Droite passant par le point moyen',
'Déterminer une droite d\'ajustement passant par le point moyen',
`Pour une série où $x$ est le rang de l'année et $y$ ${C.g}, le point moyen est $G(${D(xm)} ; ${D(ym)})$. On ajuste le nuage par la droite de coefficient directeur $${D(a)}$ passant par $G$. Déterminer son ordonnée à l'origine $b$.`,
`$${D(b)}$`,
[`$${D(this._r(ym + a * xm))}$`, `$${D(this._r(ym - a))}$`, `$${D(Math.round(ym / xm * 100) / 100)}$`, `$${D(this._r(xm - a * ym))}$`],
'La droite $y = ax + b$ passe par $G(\\bar{x} ; \\bar{y})$ : on a donc $\\bar{y} = a\\bar{x} + b$, d\'où $b = \\bar{y} - a\\bar{x}$.',
`Écris $${D(ym)} = ${D(a)} \\times ${D(xm)} + b$.`,
`$${D(ym)} = ${D(a)} \\times ${D(xm)} + b$, donc $b = ${D(ym)} - ${this.paren(D(this._r(a * xm)))} = ${D(b)}$. La droite a pour équation $${E}$.`
);
}
if (tier === 3) {
if (fam === 0) {
let xs; let ys; let xm; let ym; let m; let p; let i;
for (let k = 0; k < 400; k++) {
xs = [1, 2, 3, 4, 5]; ys = this._1T6_ys(xs, a, b, 0, Math.max(1, Math.abs(a)));
xm = 3; ym = this._1T6_mean(ys); i = this.randChoice([0, 4]);
m = this._r((ys[i] - ym) / (xs[i] - xm)); p = this._r(ym - m * xm);
if (Math.abs(m * 10 - Math.round(m * 10)) < 1e-6 && Math.abs(ym * 10 - Math.round(ym * 10)) < 1e-6 && m !== 0) break;
m = null;
}
if (m === null) return this.gen_1T6(3);
const eq = `$y = ${this._1T5_px([m, p])}$`;
const tab = this._1T6_tab('Rang $x$', '$y$', xs, ys);
return this._xa([`y=${this._1T5_px([m, p]).replace(/\{,\}/g, ',').replace(/\s+/g, '')}`, this._XDROITE, null, 'equationDroite'], T, 3, 'Ajustement par une droite passant par G',
'Déterminer une droite d\'ajustement passant par le point moyen',
`Le tableau donne ${C.s} sur cinq années, de ${Y0} (rang $1$) à ${Y0 + 4} (rang $5$).${tab}On ajuste le nuage par la droite passant par le point moyen $G$ et par le point $M_${i + 1}(${xs[i]} ; ${D(ys[i])})$. Déterminer l'équation réduite de cette droite.`,
eq,
[`$y = ${this._1T5_px([m, ys[i]])}$`, `$y = ${this._1T5_px([this._r(-m), p])}$`, `$y = ${this._1T5_px([m, this._r(p + m)])}$`, `$y = ${this._1T5_px([this._r(ys[i] / xs[i]), 0])}$`],
'On calcule le point moyen $G(\\bar{x} ; \\bar{y})$, puis le coefficient directeur $m = \\frac{y_M - y_G}{x_M - x_G}$, et enfin $p$ en écrivant que $G$ est sur la droite.',
`$\\bar{x} = 3$ ; calcule $\\bar{y}$ (moyenne des cinq valeurs de $y$).`,
`$\\bar{x} = 3$ et $\\bar{y} = \\frac{${ys.map(D).join(' + ')}}{5} = ${D(ym)}$. Coefficient directeur : $m = \\frac{${D(ys[i])} - ${D(ym)}}{${xs[i]} - 3} = ${D(m)}$. Puis $p = \\bar{y} - m\\bar{x} = ${D(ym)} - ${this.paren(D(m))} \\times 3 = ${D(p)}$. D'où ${eq}.`
);
}
if (fam === 1) {
const x1 = this.randInt(9, 14);
const S = C.up ? Math.floor(a * x1 + b - this.randInt(0, Math.floor(Math.abs(a)) - 0.5 > 0 ? 1 : 0) * 0) : Math.ceil(a * x1 + b);
let xr = 1;
while (C.up ? !(est(xr) > S) : !(est(xr) < S)) xr++;
const yr = Y0 + xr - 1;
const bound = this._r((S - b) / a);
return this._xa([String(yr), 'Saisir l\'année.'], T, 3, 'Année de franchissement d\'un seuil',
'Exploiter un ajustement affine pour atteindre un seuil',
`On étudie ${C.s}. On note $x$ le rang de l'année ($x = 1$ pour ${Y0}, $x = 2$ pour ${Y0 + 1}, etc.) et $y$ ${C.g}. Un tableur donne la droite d'ajustement d'équation $${E}$. Selon ce modèle, quelle est la première année où ${C.g} ${C.up ? 'dépasse' : 'passe sous'} $${D(S)}$ ${C.u} ?`,
`${yr}`,
[`${yr - 1}`, `${yr + 1}`, `${xr}`, `${Y0 + xr}`].filter((o) => o !== String(yr)),
'On résout l\'inéquation correspondante en $x$, on retient le plus petit rang entier qui convient, puis on le convertit en année.',
`Résous $${this._1T5_px([a, b])} ${C.up ? '>' : '<'} ${D(S)}$.`,
`$${this._1T5_px([a, b])} ${C.up ? '>' : '<'} ${D(S)} \\iff ${D(a)}x ${C.up ? '>' : '<'} ${D(this._r(S - b))} \\iff x > ${Math.abs(bound * 100 - Math.round(bound * 100)) < 1e-6 ? D(bound) : this.frac(Math.round((S - b) * 10), Math.round(a * 10))}$${Math.abs(bound * 100 - Math.round(bound * 100)) < 1e-6 ? '' : `, soit environ $x > ${D(Math.round(bound * 100) / 100)}$`}${C.up ? '' : ' (on divise par un nombre négatif : le sens de l\'inégalité change)'}. Le plus petit rang entier est $x = ${xr}$, ce qui correspond à l'année $${Y0} + ${xr} - 1 = ${yr}$.`
.replace(/\$(\d{4}) \+ (\d+) - 1 = (\d{4})\$/, '$1 + $2 - 1 = $3').replace(/l'année (\d{4}) \+ (\d+) - 1 = (\d{4})/, 'l\'année $3 ($1 + $2 - 1)')
);
}
const xs = [1, 2, 3, 4, 5];
const f = 10 ** C.d;
let ys; let ym;
do { ys = this._1T6_ys(xs, a, b, C.d, Math.max(1, Math.abs(a))); ym = this._1T6_mean(ys); } while (Math.abs(ym * 100 - Math.round(ym * 100)) > 1e-6);
const k = this.randInt(0, 4);
const other = this._r(ys.reduce((s, y) => s + y, 0) - ys[k]);
const tab = this._xtab(['Rang $x$', ...xs.map((x) => `$${x}$`)], [['$y$', ...ys.map((y, j) => (j === k ? '$m$' : `$${D(y)}$`))]]);
void f;
return this._xa([this.decText(ys[k]), this._VAL], T, 3, 'Donnée manquante et point moyen',
'Utiliser le point moyen d\'un nuage',
`Le tableau donne ${C.s} sur cinq années (rang $1$ pour ${Y0}) ; une valeur $m$ a été perdue.${tab}On sait que le point moyen du nuage est $G(3 ; ${D(ym)})$. Déterminer $m$.`,
`$${D(ys[k])}$`,
[`$${D(this._r(ym * 4 - other))}$`, `$${D(ym)}$`, `$${D(this._r(5 * ym))}$`, `$${D(this._r(other / 4))}$`],
'L\'ordonnée du point moyen est la moyenne des $y_i$ : la somme des cinq valeurs vaut donc $5\\bar{y}$.',
`La somme des cinq valeurs est $5 \\times ${D(ym)}$.`,
`Somme des cinq valeurs : $5 \\times ${D(ym)} = ${D(this._r(5 * ym))}$. Somme des quatre valeurs connues : $${D(other)}$. Donc $m = ${D(this._r(5 * ym))} - ${D(other)} = ${D(ys[k])}$.`
);
}
if (fam === 0) {
const xs = [1, 2, 3, 4, 5];
let ys; let ym;
do { ys = this._1T6_ys(xs, a, b, C.d, Math.max(1, Math.abs(a))); ym = this._1T6_mean(ys); } while (Math.abs(ym * 100 - Math.round(ym * 100)) > 1e-6);
const bb = this._r(ym - 3 * a);
const yr = Y0 + this.randInt(7, 10); const x = yr - Y0 + 1;
const pr = this._r(a * x + bb);
return this._xa([this.decText(pr), this._VAL], T, 4, 'De la série à la prévision',
'Construire un ajustement affine et faire une prévision',
`Le tableau donne ${C.s} de ${Y0} (rang $1$) à ${Y0 + 4} (rang $5$).${this._1T6_tab('Rang $x$', '$y$', xs, ys)}On ajuste le nuage par la droite de coefficient directeur $${D(a)}$ (fourni par un tableur) passant par le point moyen $G$. Selon ce modèle, quelle valeur peut-on prévoir pour ${yr} ?`,
`$${D(pr)}$`,
[`$${D(this._r(a * x + b))}$`, `$${D(this._r(a * (x - 1) + bb))}$`, `$${D(this._r(a * x + ym))}$`, `$${D(this._r(ym))}$`],
'Trois étapes : calcul de $G(\\bar{x} ; \\bar{y})$, puis $b = \\bar{y} - a\\bar{x}$, puis remplacement de $x$ par le rang de l\'année visée.',
`$\\bar{x} = 3$ et $\\bar{y} = \\frac{${ys.map(D).join(' + ')}}{5}$.`,
`$\\bar{x} = 3$, $\\bar{y} = ${D(ym)}$. Ordonnée à l'origine : $b = ${D(ym)} - ${this.paren(D(a))} \\times 3 = ${D(bb)}$, d'où la droite $y = ${this._1T5_px([a, bb])}$. L'année ${yr} a pour rang $${x}$ : $y = ${D(a)} \\times ${x}${bb ? ` ${bb < 0 ? '-' : '+'} ${D(Math.abs(bb))}` : ''} = ${D(pr)}$. Prévision : environ $${D(pr)}$ ${C.u}, sous réserve que la tendance se maintienne.`
);
}
if (fam === 1) {
const P = this.randChoice([
{ s: 'les ventes annuelles de vélos électriques et de vélos classiques (en milliers) d\'une enseigne', A: 'vélos électriques vendus', B: 'vélos classiques vendus', a1: [3, 4, 5], b1: [10, 15, 20], a2: [-2, -1.5, -1], b2: [60, 70, 80], u: 'milliers' },
{ s: 'le nombre d\'abonnements à la fibre et à l\'ADSL (en milliers) d\'un opérateur régional', A: 'abonnements à la fibre', B: 'abonnements à l\'ADSL', a1: [12, 15, 18], b1: [20, 30, 40], a2: [-10, -8, -6], b2: [200, 220, 250], u: 'milliers' },
{ s: 'les entrées annuelles (en milliers) d\'un cinéma en ligne et d\'un cinéma de centre-ville', A: 'entrées du cinéma en ligne', B: 'entrées du cinéma de centre-ville', a1: [6, 8, 9], b1: [5, 10, 12], a2: [-3, -2.5, -2], b2: [80, 90, 95], u: 'milliers' }
]);
const a1 = this.randChoice(P.a1); const b1 = this.randChoice(P.b1); const a2 = this.randChoice(P.a2); const b2 = this.randChoice(P.b2);
const xc = this._r((b2 - b1) / (a1 - a2));
const xr = Math.floor(xc) + 1;
const yr = Y0 + xr - 1;
return this._xa([String(yr), 'Saisir l\'année.'], T, 4, 'Comparer deux ajustements',
'Comparer deux tendances modélisées par des ajustements affines',
`On étudie ${P.s}. Avec $x$ le rang de l'année ($x = 1$ pour ${Y0}), les ajustements obtenus sont $y = ${this._1T5_px([a1, b1])}$ pour les ${P.A} et $y = ${this._1T5_px([a2, b2])}$ pour les ${P.B}. Selon ces modèles, quelle est la première année où le nombre ${/^[ae]/.test(P.A) ? 'd\'' : 'de '}${P.A} dépasse le nombre ${/^[ae]/.test(P.B) ? 'd\'' : 'de '}${P.B} ?`,
`${yr}`,
[`${yr - 1}`, `${yr + 1}`, `${xr}`, `${Y0 + Math.floor(xc)}` === `${yr}` ? `${yr + 2}` : `${Y0 + Math.floor(xc) - 1}`].filter((o) => o !== String(yr)),
'On résout l\'inéquation « premier ajustement > second ajustement », on retient le plus petit rang entier solution, puis on le convertit en année.',
`Résous $${this._1T5_px([a1, b1])} > ${this._1T5_px([a2, b2])}$.`,
`$${this._1T5_px([a1, b1])} > ${this._1T5_px([a2, b2])} \\iff ${D(this._r(a1 - a2))}x > ${D(this._r(b2 - b1))} \\iff x > ${this.frac(Math.round((b2 - b1) * 10), Math.round((a1 - a2) * 10))}$${Number.isInteger(xc) ? '' : `, soit ${Math.abs(xc * 100 - Math.round(xc * 100)) < 1e-6 ? '' : 'environ '}$x > ${D(Math.round(xc * 100) / 100)}$`}. Le plus petit rang entier est $x = ${xr}$, soit l'année ${yr} (${Y0} + ${xr} - 1). Ce résultat repose sur une extrapolation : il est d'autant moins fiable que l'année est lointaine.`
);
}
let xs; let ys; let ym; let m; let p;
for (let k = 0; k < 400; k++) {
xs = [1, 2, 3, 4, 5]; ys = this._1T6_ys(xs, a, b, 0, Math.max(1, Math.abs(a)));
ym = this._1T6_mean(ys); m = this._r((ym - ys[0]) / 2); p = this._r(ym - 3 * m);
if (Math.abs(m * 10 - Math.round(m * 10)) < 1e-6 && Math.abs(ym * 10 - Math.round(ym * 10)) < 1e-6 && m !== 0) break;
m = null;
}
if (m === null) return this.gen_1T6(4);
const yr = Y0 + this.randInt(7, 10); const x = yr - Y0 + 1;
const pr = this._r(m * x + p);
return this._xa([this.decText(pr), this._VAL], T, 4, 'Ajustement au jugé et prévision',
'Construire une droite d\'ajustement et l\'utiliser',
`Le tableau donne ${C.s} de ${Y0} (rang $1$) à ${Y0 + 4} (rang $5$).${this._1T6_tab('Rang $x$', '$y$', xs, ys)}On trace la droite passant par le premier point $M_1(1 ; ${D(ys[0])})$ et par le point moyen $G$ du nuage. Selon ce modèle, quelle valeur peut-on prévoir pour ${yr} ?`,
`$${D(pr)}$`,
[`$${D(this._r(m * (x - 1) + p))}$`, `$${D(this._r(m * x + ys[0]))}$`, `$${D(this._r(a * x + b))}$`, `$${D(this._r(m * x))}$`],
'Calcule $G$, puis le coefficient directeur de $(M_1G)$, puis l\'ordonnée à l\'origine ; remplace enfin $x$ par le rang de l\'année visée.',
`$G(3 ; \\bar{y})$ avec $\\bar{y} = \\frac{${ys.map(D).join(' + ')}}{5}$.`,
`$\\bar{y} = ${D(ym)}$, donc $G(3 ; ${D(ym)})$. Coefficient directeur : $m = \\frac{${D(ym)} - ${D(ys[0])}}{3 - 1} = ${D(m)}$ ; ordonnée à l'origine : $p = ${D(ym)} - ${this.paren(D(m))} \\times 3 = ${D(p)}$. La droite a pour équation $y = ${this._1T5_px([m, p])}$. Rang de ${yr} : $${x}$, donc $y = ${D(m)} \\times ${x}${p ? ` ${p < 0 ? '-' : '+'} ${D(Math.abs(p))}` : ''} = ${D(pr)}$.`
);
},
_g4r2(v) { return Math.abs(v * 100 - Math.round(v * 100)) < 1e-9; },
_g4Plot({ x0, x1, dx, y0, y1, dy, lx = 1, ly = 1, nx, ny, label }, draw) {
const L = this._g4L();
const r = (v) => Math.round(v * 100) / 100;
const cols = Math.round((x1 - x0) / dx);
const rows = Math.round((y1 - y0) / dy);
const ux = Math.min(32, Math.floor(260 / cols));
const uy = Math.min(26, Math.floor(210 / rows));
const ml = 40; const mt = 28; const mb = 34; const mr = 22;
const X = (x) => r(ml + ((x - x0) / dx) * ux);
const Y = (y) => r(mt + ((y1 - y) / dy) * uy);
const num = (v) => L._figNum(this._r(v)).replace('.', ',');
let s = '';
for (let i = 0; i <= cols; i++) s += L._figL(X(x0 + i * dx), Y(y0), X(x0 + i * dx), Y(y1), L._FIG_GRID);
for (let j = 0; j <= rows; j++) s += L._figL(X(x0), Y(y0 + j * dy), X(x1), Y(y0 + j * dy), L._FIG_GRID);
s += L._figL(X(x0), Y(y0), X(x1) + 12, Y(y0), L._FIG_INK, 1.5) + L._figTip(X(x1) + 14, Y(y0), 0);
s += L._figL(X(x0), Y(y0), X(x0), Y(y1) - 12, L._FIG_INK, 1.5) + L._figTip(X(x0), Y(y1) - 14, -90);
for (let i = 0; i <= cols; i += lx) s += L._figT(X(x0 + i * dx), Y(y0) + 13, num(x0 + i * dx), { size: 10 });
for (let j = ly; j <= rows; j += ly) s += L._figT(X(x0) - 5, Y(y0 + j * dy) + 3.5, num(y0 + j * dy), { size: 10, anchor: 'end' });
if (y0 !== 0 || x0 !== 0) s += L._figT(X(x0) - 5, Y(y0) + 3.5, num(y0), { size: 10, anchor: 'end' });
s += L._figT(X(x1) + 14, Y(y0) + 27, nx, { size: 10, anchor: 'end', weight: 700 });
s += L._figT(X(x0) + 6, Y(y1) - 16, ny, { size: 10, anchor: 'start', weight: 700 });
s += draw(X, Y);
return L._figWrap(ml + cols * ux + mr, mt + rows * uy + mb, s, label, 340);
},
_g4Cross(X, Y, x, y, c = '#2563eb') {
const L = this._g4L();
return L._figL(X(x) - 4, Y(y) - 4, X(x) + 4, Y(y) + 4, c, 2) + L._figL(X(x) - 4, Y(y) + 4, X(x) + 4, Y(y) - 4, c, 2);
},
_g4Dot(X, Y, x, y, c = '#2563eb', rad = 3.6) { return `<circle cx="${X(x)}" cy="${Y(y)}" r="${rad}" fill="${c}"/>`; },
_g4Pts(pts) { return pts.map(([x, y]) => `(${x} ; ${y})`).join(', '); },
_G4_NUA: [
{ gx: 'la durée de révision (en heures)', gy: 'la note obtenue (sur 20)', nx: 'Durée (h)', ny: 'Note', x: [0, 8, 1], y: [0, 20, 2], s: 1 },
{ gx: 'la température (en °C)', gy: 'le nombre de glaces vendues (en centaines)', nx: 'Température (°C)', ny: 'Glaces (centaines)', x: [14, 30, 2], y: [0, 40, 5], s: 1 },
{ gx: 'le rang de l\'année', gy: 'le nombre d\'abonnés (en milliers)', nx: 'Rang de l\'année', ny: 'Abonnés (milliers)', x: [0, 8, 1], y: [0, 60, 5], s: 1, ly: 2 },
{ gx: 'la surface du logement (en m²)', gy: 'l\'énergie de chauffage (en MWh par an)', nx: 'Surface (m²)', ny: 'Énergie (MWh)', x: [20, 100, 10], y: [0, 12, 1], s: 1 },
{ gx: 'l\'âge de la voiture (en années)', gy: 'le prix de revente de la voiture (en milliers d\'euros)', nx: 'Âge (années)', ny: 'Prix (milliers d\'euros)', x: [0, 10, 1], y: [0, 20, 2], s: -1 },
{ gx: 'la température extérieure (en °C)', gy: 'la consommation de chauffage (en kWh par jour)', nx: 'Température (°C)', ny: 'Consommation (kWh)', x: [0, 16, 2], y: [0, 60, 5], s: -1, ly: 2 }
],
_g4Cloud(C, n) {
const [x0, x1, dx] = C.x; const [y0, y1, dy] = C.y;
const cols = Math.round((x1 - x0) / dx); const rows = Math.round((y1 - y0) / dy);
for (let t = 0; t < 500; t++) {
const i1 = this.randInt(1, 2); const i2 = cols - this.randInt(1, 2);
let j1 = this.randInt(1, Math.floor(rows / 3)); let j2 = rows - this.randInt(1, Math.floor(rows / 3));
if (C.s < 0) [j1, j2] = [j2, j1];
const xa = x0 + i1 * dx; const ya = y0 + j1 * dy; const xb = x0 + i2 * dx; const yb = y0 + j2 * dy;
const m = this._r((yb - ya) / (xb - xa)); const p = this._r(ya - m * xa);
if (!this._g4r2(m) || !this._g4r2(p)) continue;
const free = []; for (let i = 1; i <= cols - 1; i++) if (i !== i1 && i !== i2) free.push(i);
const is = this.pickDistinct(free, Math.min(n, free.length)).sort((u, v) => u - v);
let off = 0;
const pts = is.map((i) => {
const x = x0 + i * dx;
const e = this.randChoice([-1, 0, 0, 1]);
if (e) off++;
const j = Math.max(1, Math.min(rows, Math.round((m * x + p - y0) / dy) + e));
return [x, y0 + j * dy];
});
if (off < 2) continue;
return { pts, P: [xa, ya], Q: [xb, yb], m, p, cols, rows };
}
return null;
},
_g4CloudFig(C, cl, withLine) {
const [x0, x1, dx] = C.x; const [y0, y1, dy] = C.y;
const r = (v) => Math.round(v * 100) / 100;
const label = `Nuage de points. Axe des abscisses (${C.nx}) gradué de ${dx} en ${dx} à partir de ${x0} ; axe des ordonnées (${C.ny}) gradué de ${dy} en ${dy} à partir de ${y0}. Points du nuage : ${this._g4Pts(cl.pts)}`
+ (withLine ? `. Droite d'ajustement en pointillés passant par les points P (${cl.P[0]} ; ${cl.P[1]}) et Q (${cl.Q[0]} ; ${cl.Q[1]})` : '') + '.';
return this._g4Plot({ x0, x1, dx, y0, y1, dy, ly: C.ly || 1, nx: C.nx, ny: C.ny, label }, (X, Y) => {
let s = '';
if (withLine) {
const { m, p } = cl;
const ua = (y0 - p) / m; const ub = (y1 - p) / m;
const u1 = Math.max(x0, Math.min(ua, ub)); const u2 = Math.min(x1, Math.max(ua, ub));
s += `<line x1="${r(X(u1))}" y1="${r(Y(m * u1 + p))}" x2="${r(X(u2))}" y2="${r(Y(m * u2 + p))}" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>`;
}
s += cl.pts.map(([x, y]) => this._g4Cross(X, Y, x, y)).join('');
if (withLine) {
const L = this._g4L();
[[cl.P, 'P'], [cl.Q, 'Q']].forEach(([[x, y], nm]) => {
s += this._g4Dot(X, Y, x, y, L._FIG_INK, 3.4) + L._figT(X(x) + 7, Y(y) - 7, nm, { size: 13, weight: 700, anchor: 'start' });
});
}
return s;
});
},
_g4Intro(C) { return `Le nuage de points ci-dessous représente une série statistique à deux variables : en abscisse ${C.gx}, en ordonnée ${C.gy}.`; },
_g4NuaG(ch, tier) {
const C = this.randChoice(this._G4_NUA);
const n = this.randChoice([4, 5]);
const cl = this._g4Cloud(C, n);
if (!cl) return null;
const xs = cl.pts.map((q) => q[0]); const ys = cl.pts.map((q) => q[1]);
const sx = xs.reduce((s, v) => s + v, 0); const sy = ys.reduce((s, v) => s + v, 0);
const xm = this._r(sx / n); const ym = this._r(sy / n);
const D = (v) => this.dec(v, 4);
const G = (u, w) => `$G(${D(u)} ; ${D(w)})$`;
const med = (v) => { const w = v.slice().sort((p, q) => p - q); return n === 5 ? w[2] : this._r((w[1] + w[2]) / 2); };
const ans = G(xm, ym);
return this._xa([`(${this.decText(xm)};${this.decText(ym)})`, 'Saisir les coordonnées sous la forme (x ; y), par exemple (4;12,5).'], ch, tier, 'Point moyen lu sur un nuage',
'Lire les coordonnées des points d\'un nuage et calculer le point moyen',
`${this._g4Intro(C)}\n${this._g4CloudFig(C, cl, false)}Lire les coordonnées des $${n}$ points du nuage, puis calculer les coordonnées du point moyen $G$.`,
ans,
this._g4d(ans, [G(ym, xm), G(med(xs), med(ys)), G(this._r(xm + C.x[2]), ym), G(xm, this._r(ym + C.y[2])), G(this._r(sx / (n - 1)), this._r(sy / (n - 1)))]),
'Le point moyen $G(\\bar{x} ; \\bar{y})$ a pour abscisse la moyenne des abscisses des points du nuage et pour ordonnée la moyenne de leurs ordonnées.',
`Lis les points un par un, en t'aidant des graduations (de $${C.x[2]}$ en $${C.x[2]}$ sur l'axe des abscisses, de $${C.y[2]}$ en $${C.y[2]}$ sur l'axe des ordonnées).`,
`On lit les points ${cl.pts.map(([x, y]) => `$(${x} ; ${y})$`).join(', ')}. Donc $\\bar{x} = \\frac{${xs.join(' + ')}}{${n}} = \\frac{${sx}}{${n}} = ${D(xm)}$ et $\\bar{y} = \\frac{${ys.join(' + ')}}{${n}} = \\frac{${sy}}{${n}} = ${D(ym)}$. Le point moyen est ${ans}.`
);
},
_g4AjEst(ch, tier) {
const C = this.randChoice(this._G4_NUA);
const cl = this._g4Cloud(C, this.randInt(6, 7));
if (!cl) return null;
const [x0, , dx] = C.x; const [y0, , dy] = C.y;
const { m, p, P, Q } = cl;
const cand = [];
for (let i = 0; i <= cl.cols; i++) {
const x = x0 + i * dx; const y = this._r(m * x + p); const j = (y - y0) / dy;
if (x !== P[0] && x !== Q[0] && Math.abs(j - Math.round(j)) < 1e-9 && j >= 0 && j <= cl.rows) cand.push([x, y]);
}
if (!cand.length) return this._g4AjEst(ch, tier);
const [xs, ys] = this.randChoice(cand);
const askY = Math.random() < 0.6;
const D = (v) => this.dec(v, 4);
const v = askY ? ys : xs;
const step = askY ? dy : dx;
const near = cl.pts.reduce((b, q) => (Math.abs((askY ? q[0] - xs : q[1] - ys)) < Math.abs((askY ? b[0] - xs : b[1] - ys)) ? q : b), cl.pts[0]);
const ans = `$${D(v)}$`;
const what = askY ? `la valeur de $y$ associée à $x = ${xs}$` : `la valeur de $x$ pour laquelle on peut prévoir $y = ${ys}$`;
return this._xa([this.decText(v), this._VAL], ch, tier, 'Estimation lue sur une droite d\'ajustement',
'Utiliser une droite d\'ajustement pour estimer une valeur par lecture graphique',
`${this._g4Intro(C)} On a tracé une droite d'ajustement $D$ (en pointillés), qui passe par les points $P$ et $Q$.\n${this._g4CloudFig(C, cl, true)}À l'aide de la droite $D$, estimer graphiquement ${what}.`,
ans,
this._g4d(ans, [askY ? near[1] : near[0], this._r(v + step), this._r(v - step), askY ? xs : ys, this._r(v + 2 * step)].map((w) => `$${D(w)}$`)),
'On utilise la droite d\'ajustement et non les points du nuage : on lit sur la droite le point d\'abscisse (ou d\'ordonnée) donnée.',
askY ? `Place-toi en $x = ${xs}$ sur l'axe des abscisses, monte jusqu'à la droite $D$, puis lis l'ordonnée.` : `Place-toi en $y = ${ys}$ sur l'axe des ordonnées, va horizontalement jusqu'à la droite $D$, puis lis l'abscisse.`,
`La droite $D$ passe par le point de coordonnées $(${xs} ; ${ys})$, qui est un nœud du quadrillage. ${askY ? `Pour $x = ${xs}$, on estime donc $y = ${ys}$.` : `Pour $y = ${ys}$, on estime donc $x = ${xs}$.`} On peut le vérifier avec l'équation de $D$ : $y = ${this._1T5_px([m, p])}$ donne $${D(m)} \\times ${D(xs)}${p ? ` ${p < 0 ? '-' : '+'} ${D(Math.abs(p))}` : ''} = ${D(ys)}$.`
);
},
_g4AjEq(ch, tier) {
const C = this.randChoice(this._G4_NUA);
const cl = this._g4Cloud(C, this.randInt(6, 7));
if (!cl) return null;
const { m, p, P, Q } = cl;
const D = (v) => this.dec(v, 4);
const px = (u, w) => this._1T5_px([u, w]);
const eq = (u, w) => `$y = ${px(u, w)}$`;
const alt = [];
const inv = this._r((Q[0] - P[0]) / (Q[1] - P[1]));
if (this._g4r2(inv)) alt.push(eq(inv, this._r(P[1] - inv * P[0])));
return this._xa([`y=${px(m, p).replace(/\{,\}/g, ',').replace(/\s+/g, '')}`, this._XDROITE, null, 'equationDroite'], ch, tier, 'Équation d\'une droite d\'ajustement tracée',
'Déterminer l\'équation réduite d\'une droite d\'ajustement à partir de deux de ses points',
`${this._g4Intro(C)} On a tracé une droite d'ajustement $D$ (en pointillés), qui passe par les points $P$ et $Q$.\n${this._g4CloudFig(C, cl, true)}Lire les coordonnées de $P$ et de $Q$, puis déterminer l'équation réduite de la droite $D$.`,
eq(m, p),
this._g4d(eq(m, p), [...alt, eq(m, P[1]), eq(-m, p), eq(m, this._r(p + C.y[2])), eq(this._r(m * 2), p)]),
'Le coefficient directeur d\'une droite passant par $P$ et $Q$ est $m = \\frac{y_Q - y_P}{x_Q - x_P}$ ; on trouve ensuite $p$ en écrivant que $P$ est sur la droite.',
'Lis les coordonnées de $P$ et de $Q$ en t\'aidant des graduations des deux axes.',
`On lit $P(${P[0]} ; ${P[1]})$ et $Q(${Q[0]} ; ${Q[1]})$. Donc $m = \\frac{${Q[1]} - ${P[1]}}{${Q[0]} - ${P[0]}} = \\frac{${Q[1] - P[1]}}{${Q[0] - P[0]}} = ${D(m)}$. Comme $P$ est sur $D$ : $${P[1]} = ${D(m)} \\times ${P[0]} + p$, d'où $p = ${P[1]} - ${this._g4p(this._r(m * P[0]))} = ${D(p)}$. Donc $D$ : ${eq(m, p)}.`
);
}
});
window.MathsPremiereVoiesGenerators = window.MathsPremiereVoiesGenerators || {};
window.MathsPremiereVoiesGenerators._G4X = Object.assign({
'1T6': { 1: ['_g4NuaG'], 2: ['_g4AjEst'], 3: ['_g4AjEq'] }
}, window.MathsPremiereVoiesGenerators._G4X);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1T6() {
const a = rnd(2, 6), X = rnd(3, 9), P = a * X;
let b; do b = rnd(2, 30); while (b === P || b === X || b === a);
const forme = rnd(1, 3), Y = P + b, d = a + X, juste = { t: `$G$ est sur la droite : $${Y} = ${a} \\times ${X} + b$.`, c: `${Y} = ${a}*${X}+b` };
return {
type: 'relations', sujet: 'droite passant par le point moyen', intro: `Une droite d'ajustement de coefficient directeur $${a}$ passe par le point moyen $G(${X} ; ${Y})$ d'un nuage. ${nom()} cherche son équation $y = ${a}x + b$.`, fausse: forme, v: { b },
lignes: [[{ t: `$G$ est sur la droite : $${X} = ${a} \\times ${Y} + b$.`, c: `${X} = ${a}*${Y}+b` }, `$${X} = ${a * Y} + b$`, `$b = ${X - a * Y}$`], [juste, `$${Y} = ${d} + b$`, `$b = ${Y - d}$`], [juste, `$${Y} = ${P} + b$`, `$b = ${Y + P}$`]][forme - 1],
pourquoi: [`Les coordonnées de $G$ sont échangées. L'abscisse $${X}$ remplace $x$ et l'ordonnée $${Y}$ remplace $y$.`, `$${a} \\times ${X}$ est un **produit** : il vaut $${P}$, pas $${d}$.`, `$${P}$ est ajouté à $b$ : pour isoler $b$, on le **soustrait** aux deux membres.`][forme - 1],
correction: `$${Y} = ${a} \\times ${X} + b$, donc $b = ${Y} - ${P} = ${b}$ : la droite a pour équation $y = ${a}x + ${b}$.`,
demande: 'Combien vaut $b$ ?', reponse: b, cible: 'b',
indice: 'Contrôle la fin : avec le $b$ trouvé, l\'équation donne-t-elle bien l\'ordonnée de $G$ quand $x$ est l\'abscisse de $G$ ?', indice2: 'Refais chaque ligne : la place des coordonnées, le produit, puis la façon d\'isoler $b$.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const ent = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const sg = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const poly = (...c) => G.formatPoly(c);
const total = (t) => G.roundNum(t.reduce((s, v) => s + v, 0), 8);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const somme = (t) => t.map((v, i) => (i ? sg(v) : nb(v))).join(' ');
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const MAYER = [
{ x: 'le rang de l\'année', y: 'le nombre d\'adhérents d\'un club, en dizaines', a: [1.5, 2, 3], b: [12, 30] },
{ x: 'le rang du jour', y: 'le nombre de glaces vendues, en dizaines', a: [2, 2.5, 3, 4], b: [5, 20] },
{ x: 'le rang du mois', y: 'la production d\'un atelier, en tonnes', a: [1.5, 2, 2.5, 4], b: [15, 40] },
{ x: 'le prix de vente d\'un article, en euros', y: 'la demande, en centaines d\'articles', a: [-1.5, -2, -3], b: [40, 60] },
{ x: 'le rang du trimestre', y: 'le stock d\'un magasin, en centaines de pièces', a: [-1.5, -2, -2.5], b: [35, 60] }
];
const mayer = () => {
const c = pick(MAYER), m = pick([3, 4]), a = pick(c.a), b = rnd(...c.b), xs = suite(2 * m, (i) => i + 1);
const ecarts = () => pick(m === 3 ? [[1, -1, 0], [-1, 1, 0], [0, 1, -1], [1, 0, -1], [-1, 2, -1], [1, -2, 1]] : [[1, -1, 0, 0], [-1, 1, 1, -1], [1, 0, -2, 1], [0, 1, -1, 0], [1, -1, -1, 1], [-1, 2, 0, -1]]);
const e = [...ecarts(), ...ecarts()], ys = xs.map((x, i) => a * x + b + e[i]);
const moitie = (t, k) => t.slice(k * m, k * m + m), P = [0, 1].map((k) => [total(moitie(xs, k)) / m, total(moitie(ys, k)) / m]), mots = { 3: 'trois', 4: 'quatre' }[m];
const table = `\n\n| $x$ | ${xs.map((x) => `$${x}$`).join(' | ')} |\n|:---:|${':---:|'.repeat(2 * m)}\n| $y$ | ${ys.map((y) => `$${nb(y)}$`).join(' | ')} |\n\n`;
const calc = (k) => `$\\dfrac{${somme(moitie(xs, k))}}{${m}} = ${nb(P[k][0])}$ et $\\dfrac{${somme(moitie(ys, k))}}{${m}} = ${nb(P[k][1])}$, donc $G_${k + 1}(${nb(P[k][0])} ; ${nb(P[k][1])})$`;
return {
m, a, b, P, mots, calc,
intro: `On relève $x$, ${c.x}, et $y$, ${c.y} :${table}On partage le nuage en deux moitiés : les ${mots} premiers points, de point moyen $G_1$, et les ${mots} derniers, de point moyen $G_2$. La droite $(G_1G_2)$ est la **droite de Mayer**.`,
equation: `Premier demi-nuage : ${calc(0)}.\n\nSecond demi-nuage : ${calc(1)}.\n\nCoefficient directeur : $a = \\dfrac{${nb(P[1][1])} - ${ent(P[0][1])}}{${nb(P[1][0])} - ${ent(P[0][0])}} = ${nb(a)}$.\n\nLa droite passe par $G_1$ : $${nb(P[0][1])} = ${nb(a)} \\times ${ent(P[0][0])} + b$, donc $b = ${nb(b)}$.\n\nLa droite de Mayer a pour équation $y = ${poly(a, b)}$.`
};
};
const mayerPoints = () => {
const d = mayer(), k = rnd(0, 1), quels = k ? 'derniers' : 'premiers';
return exo({
title: 'Droite de Mayer : point moyen d\'un demi-nuage', skill: 'Calculer les points moyens des deux moitiés d\'un nuage',
statement: `${d.intro}\n\nQuelles sont les coordonnées de $G_${k + 1}$ ?${COUPLE}`, answer: `(${txt(d.P[k][0])} ; ${txt(d.P[k][1])})`,
hint1: `Le point $G_${k + 1}$ se calcule avec les ${d.mots} ${quels} points seulement.`, hint2: 'L\'abscisse du point moyen est la moyenne des $x$, son ordonnée est la moyenne des $y$.',
solution: `On garde les ${d.mots} ${quels} points : ${d.calc(k)}.`
});
};
const mayerEquation = () => {
const d = mayer();
return exo({
title: 'Équation de la droite de Mayer', skill: 'Déterminer la droite passant par les points moyens de deux demi-nuages', answerType: 'equationDroite',
statement: `${d.intro}\n\nDéterminer l'équation réduite de cette droite.\n\n*Écrire l'équation sous la forme y = ax + b.*`, answer: `y=${poly(d.a, d.b).replace('.', ',')}`,
hint1: 'Calcule d\'abord les coordonnées de $G_1$ et de $G_2$, une moitié du tableau à la fois.', hint2: 'Le coefficient directeur est la différence des ordonnées de $G_2$ et $G_1$, divisée par la différence de leurs abscisses.',
solution: d.equation
});
};
const mayerEstimation = () => {
const d = mayer(), x = 2 * d.m + rnd(1, 4), y = d.a * x + d.b;
return exo({
title: 'Estimer une valeur avec la droite de Mayer', skill: 'Utiliser la droite de Mayer pour faire une prévision',
statement: `${d.intro}\n\nÀ l'aide de cette droite, estimer $y$ pour $x = ${x}$.`, answer: txt(y),
hint1: 'Il faut d\'abord l\'équation de la droite $(G_1G_2)$ : calcule les deux points moyens.', hint2: `Remplace ensuite $x$ par $${x}$ dans l'équation.`,
solution: `${d.equation}\n\nPour $x = ${x}$ : $${nb(d.a)} \\times ${x} ${sg(d.b)} = ${nb(y)}$. On estime donc $y$ à $${nb(y)}$. C'est une extrapolation : les données s'arrêtent à $x = ${2 * d.m}$.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1T6(tier) {
const ecart = () => {
const a = pick([1.5, 2, 2.5, 3, -1.5, -2]), b = rnd(20, 40), x = rnd(2, 9), e = rnd(-4, 4, [0]), y = a * x + b + e;
return exo({
title: 'Écart entre un point et une droite d\'ajustement', skill: 'Calculer un écart à une droite d\'ajustement',
statement: `Un nuage de points est ajusté par la droite d'équation $y = ${poly(a, b)}$. Le point $M(${x} ; ${nb(y)})$ appartient au nuage.\n\nCalculer l'écart au point $M$ : ordonnée du point moins valeur donnée par la droite.`, answer: txt(e),
hint1: `Quelle valeur la droite donne-t-elle pour $x = ${x}$ ?`, hint2: 'L\'écart peut être négatif : il l\'est quand le point est au-dessous de la droite.',
solution: `Pour $x = ${x}$, la droite donne $${nb(a)} \\times ${x} + ${b} = ${nb(a * x + b)}$.\n\nL'écart est $${nb(y)} - ${ent(a * x + b)} = ${e}$. Le point est ${e > 0 ? 'au-dessus' : 'au-dessous'} de la droite.`
});
};
const carres = () => {
const xs = [1, 2, 3, 4], nuage = (a, b) => xs.map((x) => a * x + b + pick([-2, -1, -1, 0, 0, 1, 1, 2]));
const S = (ys, a, b) => { const v = xs.map((x) => a * x + b), e = ys.map((y, i) => y - v[i]); return { v, e, s: total(e.map((t) => t * t)) }; };
const detail = (ys, r, nom) => `La droite ${nom ? `$${nom}$ ` : ''}donne ${ligne(r.v)}. Les écarts sont ${ys.map((y, i) => `$${y} - ${ent(r.v[i])} = ${r.e[i]}$`).join(', ')}.\n\nLa somme des carrés des écarts est $${r.e.map((t) => `${ent(t)}^2`).join(' + ')} = ${r.s}$`;
const montre = (ys) => xs.map((x, i) => `$(${x} ; ${ys[i]})$`).join(', ').replace(/, ([^,]*)$/, ' et $1');
return { nuage, S, detail, montre };
};
const sommeCarres = () => {
const { nuage, S, detail, montre } = carres(), a = pick([1, 2, 3, -1, -2]), b = rnd(8, 15); let ys, r;
do { ys = nuage(a, b); r = S(ys, a, b); } while (r.s < 3 || total(r.e.map(Math.abs)) === r.s || total(r.e) ** 2 === r.s || Math.min(...r.e) >= 0);
return exo({
title: 'Somme des carrés des écarts', skill: 'Appliquer le principe des moindres carrés',
statement: `Un nuage est formé des points ${montre(ys)}. On l'ajuste par la droite d'équation $y = ${poly(a, b)}$.\n\nCalculer la somme des carrés des écarts entre les ordonnées des points et les valeurs données par la droite.`, answer: String(r.s),
hint1: 'Pour chaque point, calcule l\'ordonnée observée moins la valeur donnée par la droite.', hint2: 'Élève chaque écart au carré avant d\'additionner : un carré n\'est jamais négatif.', solution: `${detail(ys, r)}.`
});
};
const comparer = () => {
const { nuage, S, detail, montre } = carres(); let a, b, a2, b2, ys, r1, r2;
do { a = pick([1, 2, 3, -1, -2]); b = rnd(8, 14); ys = nuage(a, b); a2 = a + pick([-1, 1]); b2 = b + rnd(-3, 3); r1 = S(ys, a, b); r2 = S(ys, a2, b2); } while (r1.s === r2.s || r1.s < 1 || r2.s < 1 || r2.s > 40 || !a2);
if (Math.random() < 0.5) [a, b, r1, a2, b2, r2] = [a2, b2, r2, a, b, r1];
const un = r1.s < r2.s, m = un ? 'd_1' : 'd_2', p = un ? 'd_2' : 'd_1';
return qcm({
title: 'Comparer deux droites par les moindres carrés', skill: 'Appliquer le principe des moindres carrés',
statement: `Un nuage est formé des points ${montre(ys)}. On hésite entre deux droites d'ajustement : $d_1$ d'équation $y = ${poly(a, b)}$ et $d_2$ d'équation $y = ${poly(a2, b2)}$. On note $S_1$ et $S_2$ les sommes des carrés des écarts correspondantes.\n\nLaquelle des deux droites ajuste le mieux le nuage, d'après le principe des moindres carrés ?`,
options: [`$${m}$, car $S_1 = ${r1.s}$ et $S_2 = ${r2.s}$`, `$${p}$, car $S_1 = ${r1.s}$ et $S_2 = ${r2.s}$`, `$${p}$, car $S_1 = ${r2.s}$ et $S_2 = ${r1.s}$`, `$${m}$, car $S_1 = ${r1.s + 2}$ et $S_2 = ${r2.s + 3}$`],
hint1: 'Pour chaque droite, calcule les quatre écarts, puis la somme de leurs carrés.', hint2: 'La meilleure droite est celle pour laquelle cette somme est la plus petite.',
solution: `${detail(ys, r1, 'd_1')} : $S_1 = ${r1.s}$.\n\n${detail(ys, r2, 'd_2')} : $S_2 = ${r2.s}$.\n\nComme $${Math.min(r1.s, r2.s)} < ${Math.max(r1.s, r2.s)}$, la droite $${m}$ ajuste mieux le nuage que la droite $${p}$.`
});
};
return tire(tier, { 1: [ecart], 2: [mayerPoints, sommeCarres], 3: [mayerEquation, sommeCarres], 4: [mayerEstimation, comparer] });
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
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const point = G.atelierFigures.point;
const R = (x, k = 6) => +x.toFixed(k);
const som = (t) => R(t.reduce((s, v) => s + v, 0));
const eq = (a, b) => `y = ${poly([a, b])}`;
const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const sg = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const de = (m) => (/^[aeiouyéèêh]/i.test(m) ? `d'${m}` : `de ${m}`);
const moy = (P) => [som(P.map((p) => p[0])) / P.length, som(P.map((p) => p[1])) / P.length];
const num = (t) => { const m = String(t).replace(/\$|\\,|\\%|%|tonnes|Rang|\s/g, '').replace(/\{,\}|,/g, '.'); return /^[+-]?\d+(\.\d+)?$/.test(m) ? Number(m) : null; };
const lire = (t) => [...String(t).replace(/\{,\}/g, '.').replace(/(\d),(\d)/g, '$1.$2').replace(/−/g, '-').matchAll(/\((-?[\d.]+) ; (-?[\d.]+)\)/g)].map((m) => [Number(m[1]), Number(m[2])]);
const label = (q) => ((q.statement.match(/aria-label="([^"]*)"/) || [])[1] || '');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const lignes = (q) => q.statement.split('\n').filter((l) => /^\s*\|/.test(l) && !/:?---/.test(l)).map((l) => l.split('|').slice(2, -1).map((c) => num(c.trim())));
const droites = (s) => [...String(s).replace(/\{,\}/g, '.').matchAll(/y = (-?[\d.]*)x(?: ([+-]) ([\d.]+))?/g)].map((m) => [m[1] === '' ? 1 : m[1] === '-' ? -1 : Number(m[1]), m[3] ? Number(m[3]) * (m[2] === '-' ? -1 : 1) : 0]);
const an = (s, re) => { const m = s.match(re); return m ? num(m[1]) : NaN; };
const seul = (E, eg) => E.filter(([v], i) => [].concat(v).every(Number.isFinite) && !E.slice(0, i).some(([w]) => eg(v, w)));
const vals = (q, o, E, reste) => {
const U = seul(E, (v, w) => Math.abs(v - w) < 1e-6).filter(([v]) => !(Math.abs(v - num(q.answer || '')) < 1e-6 && q.answer));
if (!q.options) return U.map(([v, m]) => ({ a: R(v) === 0 ? '0' : [...new Set([o.decimal(R(v), 4), o.decimal(R(v), 1)])], m }));
return q.options.map((t, i) => { const v = num(t); if (i === q.correctIndex || v === null) return null; const e = U.find(([w]) => Math.abs(w - v) < 0.006); return e || reste ? { a: t, m: e ? e[1] : reste } : null; }).filter(Boolean);
};
const couples = (q, o, E, reste) => {
const B = q.answer ? q.answer.replace(/[()\s]/g, '').replace(/,/g, '.').split(';').map(Number) : [NaN, 0], U = seul(E, (v, w) => Math.abs(v[0] - w[0]) + Math.abs(v[1] - w[1]) < 1e-6).filter(([v]) => !(Math.abs(v[0] - B[0]) + Math.abs(v[1] - B[1]) < 1e-3));
if (!q.options) return U.map(([v, m]) => ({ a: `(${o.decimal(R(v[0]), 4)};${o.decimal(R(v[1]), 4)})`, m }));
return q.options.map((t, i) => { const p = lire(t)[0]; if (i === q.correctIndex || !p) return null; const e = U.find(([v]) => Math.abs(v[0] - p[0]) < 0.006 && Math.abs(v[1] - p[1]) < 0.006); return { a: t, m: e ? e[1] : reste }; }).filter(Boolean);
};
const equations = (q, o, E, reste) => {
const U = seul(E, (v, w) => Math.abs(v[0] - w[0]) + Math.abs(v[1] - w[1]) < 1e-6);
if (!q.options) return U.map(([v, m]) => ({ a: `y=${o.polynome([R(v[0], 4), R(v[1], 4)])}`, m }));
return q.options.map((t, i) => { const p = droites(t)[0]; if (i === q.correctIndex || !p) return null; const e = U.find(([v]) => Math.abs(v[0] - p[0]) < 0.006 && Math.abs(v[1] - p[1]) < 0.006); return { a: t, m: e ? e[1] : reste(p) }; }).filter(Boolean);
};
const M_B = 'Tu as oublié d\'ajouter l\'ordonnée à l\'origine. L\'équation $y = ax + b$ a deux termes.';
const M_G = 'C\'est l\'ordonnée du point moyen. L\'ordonnée à l\'origine est la valeur de $y$ pour $x = 0$ : ce n\'est pas la même abscisse.';
const annees = (q, Y0, r0, ok, dit, borne) => {
let k = r0; while (!ok(k) && k < r0 + 200) k++;
const bon = Y0 + k - r0, m = (y) => { const r = y - Y0 + r0; return r < r0 ? 'Cette année est avant le début de l\'étude. As-tu bien converti le rang en année ?' : y < bon ? `En ${y}, le rang est $${r}$ et ${dit(r)}. La condition demandée est-elle remplie ?` : `En ${y}, le rang est $${r}$ et ${dit(r)}. Calcule aussi pour l'année d'avant : est-ce bien la première ?`; };
if (q.options) return q.options.filter((t, i) => i !== q.correctIndex && num(t)).map((t) => ({ a: t, m: num(t) < 1000 ? `C'est un rang. On demande une année : ${Y0} a le rang $${r0}$.` : m(num(t)) }));
return [bon - 1, bon + 1].map((y) => ({ a: String(y), m: m(y) })).concat([{ a: [String(k), String(k - 1), rep(R(borne, 1))], m: `C'est une valeur de $x$, donc un rang. On demande une année : ${Y0} a le rang $${r0}$.` }]);
};
const net = (e) => { const vu = [e.answer]; return exo({ ...e, fautes: e.fautes.map((f) => ({ ...f, a: [].concat(f.a).filter((v) => !vu.includes(v) && vu.push(v)) })).filter((f) => f.a.length) }); };
const CROIX = [
{ d: 'Un service d\'urgences étudie les passages de la semaine.', u: 'patients', L: ['Moins de 60 ans', '60 ans ou plus'], K: ['Hospitalisés', 'Rentrés chez eux'], g: ['patients de moins de 60 ans', 'patients de 60 ans ou plus'], h: ['patients hospitalisés', 'patients rentrés chez eux'], v: ['ont moins de 60 ans', 'ont 60 ans ou plus'], w: ['ont été hospitalisés', 'sont rentrés chez eux'], p: [[8, 25], [30, 55]] },
{ d: 'Une entreprise fait le bilan des formations de l\'année.', u: 'salariés', L: ['En CDI', 'En CDD'], K: ['Formés', 'Non formés'], g: ['salariés en CDI', 'salariés en CDD'], h: ['salariés formés', 'salariés non formés'], v: ['sont en CDI', 'sont en CDD'], w: ['ont été formés', 'n\'ont pas été formés'], p: [[40, 70], [10, 40]] },
{ d: 'Une commune recense le chauffage de ses logements.', u: 'logements', L: ['Maisons', 'Appartements'], K: ['Pompe à chaleur', 'Autre'], g: ['maisons', 'appartements'], h: ['logements avec pompe à chaleur', 'logements sans pompe à chaleur'], v: ['sont des maisons', 'sont des appartements'], w: ['ont une pompe à chaleur', 'ont un autre chauffage'], p: [[15, 45], [4, 15]] },
{ d: 'Une marque de vêtements suit ses commandes du mois.', u: 'commandes', L: ['En ligne', 'En magasin'], K: ['Retournées', 'Gardées'], g: ['commandes passées en ligne', 'commandes passées en magasin'], h: ['commandes retournées', 'commandes gardées'], v: ['ont été passées en ligne', 'ont été passées en magasin'], w: ['ont été retournées', 'ont été gardées'], p: [[15, 40], [4, 14]] },
{ d: 'Une clinique fait le point sur la vaccination contre la grippe.', u: 'soignants', L: ['De jour', 'De nuit'], K: ['Vaccinés', 'Non vaccinés'], g: ['soignants de jour', 'soignants de nuit'], h: ['soignants vaccinés', 'soignants non vaccinés'], v: ['travaillent de jour', 'travaillent de nuit'], w: ['sont vaccinés', 'ne sont pas vaccinés'], p: [[45, 75], [30, 65]] }
];
const croise = (K, M) => tableau([['', ...K.K, 'Total'], ...[0, 1, 2].map((i) => [i < 2 ? K.L[i] : 'Total', ...M[i].map((v) => (typeof v === 'number' ? `$${nb(v)}$` : v))])]);
const nuage = ({ x, y, nx, ny, P, D, Q = [], dit = '' }) => {
const X = (v) => 250 * (v - x[0]) / (x[1] - x[0]), Y = (v) => 170 - 160 * (v - y[0]) / (y[1] - y[0]);
let d = '';
for (let v = x[0]; v <= x[1] + 1e-9; v += x[2]) d += L(X(v), 170, X(v), 10, { c: C.gris, w: 0.6 }) + T(X(v), 188, txt(R(v)), { t: 13 });
for (let v = y[0]; v <= y[1] + 1e-9; v += y[2]) d += L(0, Y(v), 250, Y(v), { c: C.gris, w: 0.6 }) + T(-7, Y(v) + 5, txt(R(v)), { a: 'end', t: 13 });
const pts = (l) => l.map((p) => `(${txt(p[0])} ; ${txt(p[1])})`).join(', ');
return fig(`${dit || 'Nuage de points.'} En abscisse : ${nx}, de ${txt(x[2])} en ${txt(x[2])} à partir de ${txt(x[0])} ; en ordonnée : ${ny}, de ${txt(y[2])} en ${txt(y[2])} à partir de ${txt(y[0])}.${P.length ? ` Points : ${pts(P)}.` : ''}`,
d + L(0, 170, 250, 170) + L(0, 170, 0, 10) + (D ? L(X(x[0]), Y(D[0] * x[0] + D[1]), X(x[1]), Y(D[0] * x[1] + D[1]), { c: C.rouge, w: 2.2 }) : '')
+ Q.map((p) => L(X(p[0]), Y(D[0] * p[0] + D[1]), X(p[0]), Y(p[1]), { d: '4 3', w: 1.4 })).join('') + [...P, ...Q].map((p) => point([X(p[0]), Y(p[1])], C.bleu)).join('')
+ T(250, 208, nx, { a: 'end', t: 13 }) + T(-4, -4, ny, { a: 'start', t: 13 }));
};
const r2 = (P, f = (v) => v) => { const Q = P.map((p) => [f(p[0]), p[1]]), [mx, my] = moy(Q), c = som(Q.map((p) => (p[0] - mx) * (p[1] - my))), a = som(Q.map((p) => (p[0] - mx) ** 2)), b = som(Q.map((p) => (p[1] - my) ** 2)); return c * c / (a * b || 1); };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1T6(q, o) {
const s = texte(q), T0 = lignes(q), D = droites(s), [a, b] = D[0] || [];
switch (q.title) {
case 'Interpréter le coefficient directeur': {
const k = an(s, /augmente de \$(\d+)\$/);
return vals(q, o, [...(k > 1 ? [[a, 'C\'est la variation pour une augmentation de $1$. Relis de combien $x$ augmente ici.']] : []), [b, 'C\'est l\'ordonnée à l\'origine : la valeur de $y$ pour $x = 0$, pas une variation.'],
[a * k + b, 'C\'est une valeur de $y$, pas une variation. Pour passer d\'une valeur à une autre, l\'ordonnée à l\'origine ne sert pas.'], [-a * k, 'Quand $x$ augmente, cette droite monte-t-elle ou descend-elle ? Le signe de ta réponse doit le dire.'], [k * b, 'Tu as multiplié l\'ordonnée à l\'origine. La variation se calcule avec le coefficient directeur.']], 'La variation est le produit du coefficient directeur par l\'augmentation de $x$. Refais ce produit.');
}
case 'Estimation par interpolation': {
const x = an(s, /pour \$x = ([^$]+)\$/);
return vals(q, o, [[a * x, M_B], [(x - b) / a, 'Tu as cherché $x$ en prenant le nombre donné pour $y$. Ici, c\'est $x$ qui est connu.'], [b * x + a, 'Relis l\'équation : quel nombre est multiplié par $x$, et lequel est ajouté ?'], [a + b, 'Tu as calculé pour $x = 1$. Remplace $x$ par la valeur de l\'énoncé.'], [-a * x + b, 'Vérifie le signe du coefficient directeur dans l\'équation, puis refais le calcul.']]);
}
case 'Prévision par ajustement':
return vals(q, o, [[22, 'Tu as remplacé $1{,}5x$ par $x$. Le nombre $1{,}5$ multiplie la valeur de $x$.'], [13.5, 'Tu as calculé pour $x = 1$. Remplace $x$ par la valeur de l\'énoncé.'], [150, 'Relis l\'équation : on multiplie $x$ par le coefficient directeur, puis on ajoute l\'ordonnée à l\'origine.']]);
case 'Point moyen d\'un nuage': case 'Point moyen lu sur un nuage': {
const P = /lu/.test(q.title) ? lire(label(q)) : T0.length > 1 ? T0[0].map((x, i) => [x, T0[1][i]]) : [[2, 10], [4, 13], [6, 15], [8, 22]], n = P.length, [x, y] = moy(P);
const med = (t) => { const w = t.slice().sort((u, v) => u - v); return n % 2 ? w[(n - 1) / 2] : (w[n / 2 - 1] + w[n / 2]) / 2; }, mx = med(P.map((p) => p[0])), my = med(P.map((p) => p[1])), M = 'Tu as pris des valeurs du milieu de la liste (la médiane). On demande une moyenne : la somme, divisée par le nombre de points.';
return couples(q, o, [[[x * n, y * n], 'Ce sont les deux sommes. Une moyenne, c\'est la somme divisée par le nombre de points.'], [[x, y * n], 'L\'une de tes coordonnées est une somme. Divise-la par le nombre de points.'],
...(Math.abs(mx - x) + Math.abs(my - y) > 0.001 ? [[[mx, my], M], [[x, my], M]] : []), [[x * n / (n - 1), y * n / (n - 1)], `Compte de nouveau les points : il y en a $${n}$, et l'on divise par ce nombre.`],
[[y, x], 'La première coordonnée de $G$ est la moyenne des $x$. Relis tes deux moyennes avant de les écrire.']], 'Reprends les coordonnées une par une : la moyenne des abscisses d\'abord, puis celle des ordonnées.');
}
case 'Écart entre un point et une droite d\'ajustement': {
const [x, y] = lire(s)[0], v = R(a * x + b);
return vals(q, o, [[v, 'C\'est la valeur donnée par la droite. Compare-la maintenant à l\'ordonnée du point.'], [v - y, 'Relis la définition de l\'écart : quelle valeur vient en premier dans la soustraction ?'], [y - b, 'Tu as retiré l\'ordonnée à l\'origine. Retire la valeur de la droite, calculée pour l\'abscisse du point.'], [y - a * x, 'Dans la valeur donnée par la droite, il manque l\'ordonnée à l\'origine.'], [y, 'C\'est l\'ordonnée du point. Il reste à retirer la valeur donnée par la droite.']]);
}
case 'Valeur observée et valeur estimée': {
const x = an(s, /En (\d{4}), la valeur/) - an(s, /= 1\$ pour (\d+)/) + 1, y = an(s, /observée était \$([^$]+)\$/), f = (t) => R(a * t + b);
return vals(q, o, [[f(x), 'C\'est la valeur estimée. Il reste à calculer l\'écart avec la valeur observée.'], [f(x) - y, 'Relis l\'ordre de la soustraction : quelle valeur vient en premier ?'], [y - f(x - 1), 'Vérifie le rang : la première année a le rang $1$, et non le rang $0$.'], [y - f(x + 1), 'Compte de nouveau le rang de l\'année demandée, à partir de la première année de l\'étude.'], [y - b, 'Tu as retiré l\'ordonnée à l\'origine. Retire la valeur estimée, calculée avec le rang de l\'année.'], [y - a * x, 'Dans la valeur estimée, il manque l\'ordonnée à l\'origine.'], [y, 'C\'est la valeur observée. Il reste à retirer la valeur estimée.']]);
}
case 'Extrapolation': {
const Y0 = an(s, /= 1\$ pour (\d+)/), y = an(s, /Estimer .* en (\d{4})\./), x = y - Y0 + 1, f = (t) => a * t + b;
return vals(q, o, [[f(x - 1), `Vérifie le rang : ${Y0} a le rang $1$, et non le rang $0$.`], [f(x + 1), 'Compte de nouveau le rang de l\'année demandée, à partir de la première année de l\'étude.'], [a * x, M_B], [f(y), 'Tu as remplacé $x$ par l\'année. Dans l\'équation, $x$ est le rang de l\'année.'], [x, 'C\'est le rang de l\'année. Mets-le à la place de $x$ dans l\'équation.'], [f(10 * (x - 1)), 'Le rang avance de $1$ à chaque année. Compte de nouveau le rang de l\'année demandée.'], [-a * x + b, 'Vérifie le signe du coefficient directeur dans l\'équation, puis refais le calcul.']]);
}
case 'Droite passant par le point moyen': {
const [x, y] = lire(s)[0], m = an(s, /coefficient directeur \$([^$]+)\$/);
return vals(q, o, [[y, M_G], [y + m * x, 'Tu as ajouté le produit $a\\bar{x}$. Pars de $\\bar{y} = a\\bar{x} + b$ et isole $b$ : quelle est l\'opération inverse ?'], [y - m, 'Tu as retiré seulement $a$. Dans l\'équation, $a$ est multiplié par l\'abscisse de $G$.'], [m * x, 'C\'est le produit $a\\bar{x}$. Il reste à trouver ce qu\'il faut lui ajouter pour obtenir l\'ordonnée de $G$.'],
[y / x, 'Tu as divisé les coordonnées de $G$. La droite ne passe pas forcément par l\'origine : écris $\\bar{y} = a\\bar{x} + b$.'], [x - m * y, 'Vérifie la place des coordonnées de $G$ : l\'abscisse remplace $x$, l\'ordonnée remplace $y$.']]);
}
case 'Droite d\'ajustement passant par G':
return equations(q, o, [[[2, 15], M_G], [[2, -7], 'Pour $x = 4$, cette équation donne $1$. Est-ce l\'ordonnée de $G$ ?'], [[2, 11], 'Pour $x = 4$, cette équation donne $19$. Est-ce l\'ordonnée de $G$ ?']], () => 'Remplace $x$ par l\'abscisse de $G$ : retrouves-tu son ordonnée ?');
case 'Estimation lue sur une droite d\'ajustement': {
const l = label(q), [av, ap] = l.split('Droite'), P = lire(av), [A, B] = lire(ap || ''), m = s.match(/associée à \$x = (\d+)\$|prévoir \$y = (\d+)\$/), pas = [...l.matchAll(/gradué de (\d+) en/g)].map((e) => +e[1]);
if (!m || !B) return [];
const y = m[1] !== undefined, v = Number(y ? m[1] : m[2]), u = (B[1] - A[1]) / (B[0] - A[0]), p = A[1] - u * A[0], bon = R(y ? u * v + p : (v - p) / u), k = pas[y ? 1 : 0];
return vals(q, o, [...P.filter((e) => e[y ? 0 : 1] === v).map((e) => [e[y ? 1 : 0], 'Tu as lu un point du nuage. L\'estimation se lit sur la droite, en pointillés.']), [v, 'C\'est la valeur donnée dans l\'énoncé. Pars de cette valeur, va jusqu\'à la droite, puis lis l\'autre axe.'],
...[bon + k, bon - k].map((w) => [w, `Une graduation de l'axe à lire vaut $${k}$. Repère bien le point de la droite, puis suis le quadrillage.`])].filter(([w]) => w !== bon), 'Pars de la valeur donnée sur son axe, va jusqu\'à la droite en pointillés, puis lis la valeur sur l\'autre axe.');
}
case 'Droite de Mayer : point moyen d\'un demi-nuage': case 'Équation de la droite de Mayer': case 'Estimer une valeur avec la droite de Mayer': {
const P = T0[0].map((x, i) => [x, T0[1][i]]), m = P.length / 2, [A, B] = [moy(P.slice(0, m)), moy(P.slice(m))], u = R((B[1] - A[1]) / (B[0] - A[0])), p = R(A[1] - u * A[0]), un = /coordonnées de \$G_1/.test(s), M = un ? A : B;
if (/demi-nuage/.test(q.title)) return couples(q, o, [[un ? B : A, 'Tu as pris l\'autre moitié du nuage. Relis comment $G_1$ et $G_2$ sont définis.'], [moy(P), 'C\'est le point moyen du nuage entier. On ne garde ici qu\'une moitié des points.'], [[M[0] * m, M[1] * m], 'Ce sont les deux sommes. Il reste à diviser par le nombre de points de cette moitié.']], '');
const m1 = 'L\'ordonnée de $G_1$ n\'est pas l\'ordonnée à l\'origine. Écris que $G_1$ est sur la droite pour trouver $b$.', m2 = 'L\'ordonnée de $G_2$ n\'est pas l\'ordonnée à l\'origine. Écris que $G_2$ est sur la droite pour trouver $b$.', sens = 'Vérifie le signe du coefficient directeur : les $y$ augmentent-ils ou diminuent-ils quand $x$ augmente ?';
if (/^Éq/.test(q.title)) return equations(q, o, [[[u, A[1]], m1], [[u, B[1]], m2], [[-u, A[1] + u * A[0]], sens], [[-u, p], sens], [[u, A[1] + u * A[0]], 'Pour trouver $b$, on part de $y = ax + b$ avec les coordonnées de $G_1$, puis on isole $b$ : quelle est l\'opération inverse ?'], [[1 / u, A[1] - A[0] / u], 'Le coefficient directeur est à l\'envers : c\'est la différence des ordonnées, divisée par la différence des abscisses.']], () => '');
const x = an(s, /pour \$x = (\d+)\$/);
return vals(q, o, [[u * x, M_B], [u * x + A[1], m1], [u * x + B[1], m2], [-u * x + p, sens], [moy(P)[1], 'C\'est l\'ordonnée du point moyen du nuage entier. On cherche la valeur donnée par la droite.']]);
}
case 'Corriger l\'erreur : droite passant par le point moyen': {
const [x, y] = lire(s)[0], m = an(s, /coefficient directeur \$([^$]+)\$/);
return vals(q, o, [[y + m * x, 'Remplace $b$ par ta réponse dans $y = ax + b$, avec les coordonnées de $G$ : l\'égalité est-elle vraie ?'], [y, M_G], [m * x, 'C\'est le produit $a\\bar{x}$. Il reste à trouver ce qu\'il faut lui ajouter pour obtenir l\'ordonnée de $G$.'], [y - m - x, `$${m}x$ veut dire $${m} \\times x$ : c'est un produit, pas une somme.`], [x - m * y, 'Vérifie la place des coordonnées de $G$ : l\'abscisse remplace $x$, l\'ordonnée remplace $y$.'], [y - m, 'Tu as retiré seulement $a$. Dans l\'équation, $a$ est multiplié par l\'abscisse de $G$.']]);
}
case 'Trouver l\'erreur : droite passant par le point moyen':
return ['1', '2', '3'].filter((k) => k !== String(q.answer)).map((k) => ({ a: k, m: 'Refais toi-même cette ligne, à partir de l\'énoncé ou de la ligne précédente, puis compare. Fais de même pour les autres.' }));
case 'Somme des carrés des écarts': {
const P = lire(s), e = P.map(([x, y]) => R(y - a * x - b)), c = som(e.map((v) => v * v));
return vals(q, o, [[som(e), 'As-tu élevé chaque écart au carré avant d\'additionner ? Des écarts de signes contraires s\'annulent.'], [som(e.map(Math.abs)), 'Tu as additionné les écarts sans leur signe. On demande la somme de leurs carrés.'], [som(e) ** 2, 'Tu as additionné, puis élevé au carré. C\'est chaque écart que l\'on élève au carré, avant d\'additionner.'], [som(e.map((v) => v * Math.abs(v))), 'Le carré d\'un nombre négatif est positif : vérifie le signe de chaque carré.'], [c / P.length, 'C\'est la moyenne des carrés. On demande leur somme.']]);
}
case 'Comparer deux droites par les moindres carrés': {
const P = lire(s), S = D.map(([u, v]) => som(P.map(([x, y]) => (y - u * x - v) ** 2)));
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => { const [x, y] = [an(t, /S_1 = ([\d{},]+)/), an(t, /S_2 = ([\d{},]+)/)], d = Number((t.match(/d_(\d)/) || [])[1]); return { a: t, m: x === S[1] && y === S[0] ? 'Vérifie à quelle droite appartient chaque somme : $S_1$ se calcule avec $d_1$, et $S_2$ avec $d_2$.' : x !== S[0] || y !== S[1] ? 'Recalcule les deux sommes : pour chaque point, l\'écart, puis son carré, puis on additionne les quatre carrés.' : d ? 'Une grande somme veut dire que les points sont loin de la droite. Relis ta conclusion.' : 'Compare les deux sommes, puis conclus.' }; });
}
case 'Ajustement par une droite passant par G': {
const P = T0[0].map((x, i) => [x, T0[1][i]]), [gx, gy] = moy(P), M = lire(s)[0], m = R((M[1] - gy) / (M[0] - gx)), p = R(gy - m * gx), som5 = R(5 * gy), m5 = R((M[1] - som5) / (M[0] - gx));
return equations(q, o, [[[m, M[1]], 'L\'ordonnée du point $M$ n\'est pas l\'ordonnée à l\'origine. Écris que $G$ est sur la droite pour la trouver.'], [[m, gy], M_G], [[-m, p], 'Vérifie le signe du coefficient directeur : soustrais les ordonnées et les abscisses dans le même ordre.'], [[-m, gy + m * gx], 'Vérifie le signe du coefficient directeur : soustrais les ordonnées et les abscisses dans le même ordre.'], [[m, gy + m * gx], 'Pour trouver $p$, on part de $\\bar{y} = m\\bar{x} + p$, puis on isole $p$ : quelle est l\'opération inverse ?'], [[M[1] / M[0], 0], 'Cette droite passe par l\'origine et par $M$. On veut celle qui passe par $M$ et par $G$.'], [[m, p + m], 'Contrôle avec $G$ : pour $x = 3$, ton équation donne-t-elle la moyenne des $y$ ?'], [[m5, som5 - 3 * m5], 'Tu as pris la somme des $y$. L\'ordonnée de $G$ est leur moyenne.']],
() => 'Contrôle avec $G$ : pour $x = 3$, cette équation donne-t-elle la moyenne des $y$ ?');
}
case 'Année de franchissement d\'un seuil': case 'Année de dépassement d\'un seuil': {
const r0 = /= 0\$ en/.test(s) ? 0 : 1, Y0 = an(s, /= [01]\$ (?:pour|en) (\d{4})/), S = an(s, /(?:dépasse|passe sous|dépassera-t-il) \$([^$]+)\$/), f = (r) => R(a * r + b);
return annees(q, Y0, r0, (r) => (a > 0 ? f(r) > S : f(r) < S), (r) => `le modèle donne $${nb(f(r))}$`, (S - b) / a);
}
case 'Comparer deux ajustements': {
const Y0 = an(s, /= 1\$ pour (\d{4})/), [c, d] = D[1], f = (r) => R(a * r + b), g = (r) => R(c * r + d);
return annees(q, Y0, 1, (r) => f(r) > g(r), (r) => `les deux modèles donnent $${nb(f(r))}$ et $${nb(g(r))}$`, (d - b) / (a - c));
}
case 'Croisement de deux ajustements':
return q.options.filter((t, i) => i !== q.correctIndex).map((t) => { const r = num(t); return { a: t, m: `Au rang $${r}$, le magasin A vend $${4 * r + 30}$ et le magasin B $${7 * r + 12}$. ${r < 7 ? 'B dépasse-t-il A ?' : 'Est-ce le premier rang où B dépasse A ?'}` }; });
case 'Donnée manquante et point moyen': case 'Donnée manquante': {
const Y = T0.length > 1 ? T0[1] : [12, 15, null, 21, 25], g = lire(s)[0][1], su = som(Y.filter((v) => v !== null));
return vals(q, o, [[g, 'C\'est l\'ordonnée du point moyen, donc la moyenne des cinq valeurs. Sers-toi de cette moyenne pour retrouver leur somme.'], [su / 4, 'C\'est la moyenne des quatre valeurs connues. La moyenne donnée porte sur les cinq valeurs.'], [5 * g, 'C\'est la somme des cinq valeurs. Il reste à retirer celles que l\'on connaît.'], [su, 'C\'est la somme des quatre valeurs connues. Compare-la à la somme des cinq.'], [4 * g - su, 'Tu as multiplié la moyenne par $4$. Elle porte sur les cinq valeurs, avec celle qui manque.']], 'Vérifie : avec cette valeur, la moyenne des cinq ordonnées est-elle bien celle de $G$ ?');
}
case 'Équation d\'une droite d\'ajustement tracée': {
const [P, Q] = lire(label(q).split('Droite')[1] || ''), m = R((Q[1] - P[1]) / (Q[0] - P[0])), p = R(P[1] - m * P[0]), inv = (Q[0] - P[0]) / (Q[1] - P[1]), sens = 'Regarde le sens de la droite : quel doit être le signe de son coefficient directeur ?';
return equations(q, o, [[[m, P[1]], 'L\'ordonnée de $P$ n\'est pas l\'ordonnée à l\'origine. Écris que $P$ est sur la droite pour trouver le dernier nombre.'], [[m, Q[1]], 'L\'ordonnée de $Q$ n\'est pas l\'ordonnée à l\'origine. Écris que $Q$ est sur la droite pour trouver le dernier nombre.'], [[inv, P[1] - inv * P[0]], 'Le coefficient directeur est à l\'envers : c\'est la différence des ordonnées, divisée par la différence des abscisses.'], [[inv, p], 'Le coefficient directeur est à l\'envers : c\'est la différence des ordonnées, divisée par la différence des abscisses.'], [[-m, p], sens], [[-m, P[1] + m * P[0]], sens]],
([u, v]) => { const X = Math.abs(u * P[0] + v - P[1]) > 1e-6 ? ['P', P] : ['Q', Q]; return `Contrôle avec $${X[0]}$ : pour $x = ${X[1][0]}$, cette équation donne $y = ${nb(R(u * X[1][0] + v, 2))}$. Est-ce bien l'ordonnée de $${X[0]}$ ?`; });
}
case 'Ajustement au jugé et prévision': case 'De la série à la prévision': {
if (!T0.length) return vals(q, o, [[64, 'Le stock diminue : vérifie le signe du coefficient directeur.'], [19, 'Le rang $9$ est loin de $B$ de combien de mois ? Écris l\'équation de la droite, puis remplace $x$ par $9$.'], [4, 'Refais le calcul du coefficient directeur : de combien le stock baisse-t-il par mois entre $A$ et $B$ ?']]);
const Y = T0[1], g = som(Y) / 5, x = an(s, /prévoir pour (\d{4})/) - an(s, /de (\d{4}) \(rang/) + 1, juge = /jugé/.test(q.title), m = juge ? R((g - Y[0]) / 2) : an(s, /coefficient directeur \$([^$]+)\$/), p = R(g - 3 * m), md = (Y[4] - Y[0]) / 4;
return vals(q, o, [[m * (x - 1) + p, 'Vérifie le rang : la première année a le rang $1$, et non le rang $0$.'], [m * (x + 1) + p, 'Compte de nouveau le rang de l\'année demandée, à partir de la première année.'], [m * x + g, M_G.replace('C\'est', 'Tu as pris pour $b$')], [m * x + Y[0], 'Tu as pris la première valeur de $y$ pour l\'ordonnée à l\'origine. Elle correspond au rang $1$, pas à $x = 0$.'], [m * x, M_B], [g, 'C\'est la moyenne des valeurs relevées. La prévision se calcule avec l\'équation de la droite.'], [m * x + g + 3 * m, 'Pour trouver $b$, on part de $\\bar{y} = a\\bar{x} + b$, puis on isole $b$ : quelle est l\'opération inverse ?'],
...(juge ? [[md * x + Y[0] - md, 'Tu as pris la droite qui joint le premier et le dernier point. L\'énoncé impose le premier point et le point moyen.']] : [[m * x + Y[0] - m, 'Tu as fait passer la droite par le premier point du nuage. L\'énoncé impose le point moyen.']])],
'Reprends dans l\'ordre : le point moyen, l\'équation de la droite, le rang de l\'année, puis le calcul de $y$.');
}
case 'Fréquence marginale':
return vals(q, o, [[0.14, 'Tu as lu $140$ comme $140$ pour mille. Le dénominateur est l\'effectif total de cette enquête.'], [0.4, 'Quel quotient as-tu calculé ? L\'effectif de ceux qui préfèrent le train se divise par l\'effectif total.'], [0.26, 'Divise l\'effectif de ceux qui préfèrent le train par l\'effectif total : ce nombre est-il celui que tu obtiens ?']]);
default: return [];
}
},
familles_1T6() {
return { 1: P1, 2: P2, 3: P3, 4: P4 };
}
});
const FORMES = [
{ f: 'monte', x: ['distance de livraison (km)', 1], y: ['durée (min)', 5] }, { f: 'monte', x: ['clients dans la journée', 10], y: ['recette (centaines d\'euros)', 2] }, { f: 'monte', x: ['masse suspendue (g)', 50], y: ['allongement (mm)', 5] },
{ f: 'descend', x: ['température extérieure (°C)', 2], y: ['gaz (kWh par jour)', 10] }, { f: 'descend', x: ['prix de vente (€)', 2], y: ['ventes par jour', 10] }, { f: 'descend', x: ['âge de la machine (ans)', 1], y: ['valeur (milliers d\'euros)', 5] },
{ f: 'bosse', x: ['prix de vente (€)', 5], y: ['bénéfice (centaines d\'euros)', 1] }, { f: 'bosse', x: ['température (°C)', 5], y: ['activité d\'une enzyme (%)', 10] }, { f: 'creux', x: ['vitesse (km/h)', 12], y: ['consommation (L aux 100 km)', 1] },
{ f: 'rien', x: ['numéro de la chambre', 5], y: ['durée du séjour (jours)', 1] }, { f: 'rien', x: ['jour du mois', 3], y: ['appels reçus', 10] }, { f: 'rien', x: ['numéro du dossier', 10], y: ['montant (centaines d\'euros)', 2] }
];
const RELEVES = [
{ d: 'Une infirmière relève l\'âge et la pression artérielle de six patients.', x: 'Âge (ans)', y: 'Pression (mmHg)', e: 'la pression d\'un patient de', u: 'ans', lo: 28, hi: 72, pas: 1, a: 0.6, b: 98, br: 5, ext: [12, 90] },
{ d: 'Un transporteur relève la distance et la durée de six livraisons.', x: 'Distance (km)', y: 'Durée (min)', e: 'la durée d\'une livraison de', u: 'km', lo: 8, hi: 60, pas: 1, a: 1.2, b: 10, br: 4, ext: [2, 85] },
{ d: 'Un syndic relève la surface et la consommation annuelle de six logements.', x: 'Surface (m²)', y: 'Énergie (MWh)', e: 'la consommation d\'un logement de', u: 'm²', lo: 32, hi: 105, pas: 1, a: 0.12, b: 1.5, br: 1, ext: [15, 150] },
{ d: 'Une boutique essaie six prix pour le même article.', x: 'Prix (€)', y: 'Ventes par jour', e: 'les ventes quotidiennes au prix de', u: '€', lo: 12, hi: 42, pas: 1, a: -1.8, b: 110, br: 4, ext: [6, 55] },
{ d: 'Un technicien suspend six masses à un ressort.', x: 'Masse (g)', y: 'Longueur (mm)', e: 'la longueur du ressort pour une masse de', u: 'g', lo: 80, hi: 400, pas: 10, a: 0.2, b: 60, br: 3, ext: [20, 600] }
];
const P1 = [
() => {
const f = pick(['monte', 'descend', 'courbe', 'rien']), F = pick(FORMES.filter((e) => (f === 'courbe' ? /bosse|creux/ : new RegExp(f)).test(e.f)));
const P = cherche(() => [1, 2, 3, 4, 5, 6, 7, 8, 9].map((x) => { const b = rnd(-6, 6) / 10, y = { monte: 0.9 * x + 0.5, descend: 9.7 - 0.9 * x, bosse: 9 - 0.45 * (x - 5) ** 2, creux: 3 + 0.35 * (x - 5) ** 2 }[F.f]; return [x, f === 'rien' ? rnd(10, 95) / 10 : R(y + b, 1)]; }),
(l) => l.every((p) => p[1] >= 0.4 && p[1] <= 9.8) && (f === 'rien' ? r2(l) < 0.08 && r2(l, (v) => (v - 5) ** 2) < 0.12 : f === 'courbe' ? r2(l) < 0.05 && r2(l, (v) => (v - 5) ** 2) > 0.85 : r2(l) > 0.92))
.map(([x, y]) => [R(x * F.x[1]), F.y[1] >= 10 || F.f === 'rien' ? Math.round(y * F.y[1]) : R(y * F.y[1], 1)]);
const W = { monte: 'Un ajustement affine convient, avec une droite qui monte.', descend: 'Un ajustement affine convient, avec une droite qui descend.', courbe: 'Une droite ne convient pas : les points suivent une courbe.', rien: 'Une droite ne convient pas : les points n\'ont pas de tendance.' };
const M = { monte: 'Suis les points de gauche à droite : leur hauteur augmente-t-elle régulièrement, du premier au dernier ?', descend: 'Suis les points de gauche à droite : leur hauteur diminue-t-elle régulièrement, du premier au dernier ?', courbe: 'Pose une règle sur la figure, puis suis les points de gauche à droite : dessinent-ils vraiment une courbe régulière ?', rien: 'Suis les points de gauche à droite : leurs hauteurs changent-elles vraiment au hasard ?' };
return qcm({
title: 'Un ajustement affine convient-il ?', skill: 'Reconnaître un nuage qui justifie un ajustement affine', statement: `Voici un nuage de points.${nuage({ x: [0, 10 * F.x[1], 2 * F.x[1]], y: [0, 10 * F.y[1], 2 * F.y[1]], nx: F.x[0], ny: F.y[0], P })}Quelle phrase convient ?`,
bon: W[f], faux: melange(Object.keys(W).filter((e) => e !== f)).map((e) => [W[e], M[e]]),
hint1: 'Suis les points de gauche à droite. Que fait leur hauteur ?', hint2: 'Imagine une règle posée au milieu des points : passe-t-elle près de tous ?',
solution: { monte: 'De gauche à droite, les points montent et restent presque alignés. Une droite de coefficient directeur positif passe près de tous.', descend: 'De gauche à droite, les points descendent et restent presque alignés. Une droite de coefficient directeur négatif passe près de tous.', bosse: 'Les points montent, puis redescendent. Une droite passerait loin de beaucoup d\'entre eux.', creux: 'Les points descendent, puis remontent. Une droite passerait loin de beaucoup d\'entre eux.', rien: 'Des points voisins ont des hauteurs très différentes. Connaître $x$ n\'aide pas à prévoir $y$.' }[F.f]
});
},
() => {
const K = pick(RELEVES), t = () => K.pas * rnd(Math.ceil(K.lo / K.pas), Math.floor(K.hi / K.pas));
const [X, m, M, V] = cherche(() => {
const X = Array.from({ length: 6 }, t), m = Math.min(...X), M = Math.max(...X), k = rnd(1, 3), ecart = (M - m) / 12;
const V = Array.from({ length: 4 }, (_, i) => (i < k ? t() : Math.random() < 0.5 ? K.pas * rnd(Math.ceil(K.ext[0] / K.pas), Math.floor(m / K.pas)) : K.pas * rnd(Math.ceil(M / K.pas), Math.floor(K.ext[1] / K.pas)))).map((v, i) => [v, i < k]);
return [X, m, M, V, ecart];
}, ([X, m, M, V, e]) => new Set(X).size === 6 && M - m > 0.55 * (K.hi - K.lo) && Math.min(X[0], X[5]) !== m && Math.max(X[0], X[5]) !== M && new Set(V.map((v) => v[0])).size === 4 && V.every(([v, d]) => !X.includes(v) && Math.min(Math.abs(v - m), Math.abs(v - M)) >= e && d === (v > m && v < M)) && V.some(([v]) => v < X[0] || v < X[5]));
const Y = X.map((x) => { const y = K.a * x + K.b + rnd(-10, 10) / 10 * K.br; return K.br <= 1 ? R(y, 1) : Math.round(y); });
return multi({
titre: 'Repérer les interpolations', competence: 'Distinguer interpolation et extrapolation', sujet: `${K.d}\n\n${tableau([[K.x, ...X.map((x) => `$${x}$`)], [K.y, ...Y.map((y) => `$${nb(y)}$`)]])}\n\nUn ajustement affine permet les estimations suivantes.`, question: 'Quelles estimations sont des interpolations ?',
propositions: V.map(([v, d]) => ({ t: `Estimer ${K.e} $${v}$ ${K.u}.`, v: d, p: d ? `La valeur $${v}$ est comprise entre $${m}$ et $${M}$.` : v < m ? `La valeur $${v}$ est plus petite que $${m}$, la plus petite valeur relevée.` : `La valeur $${v}$ est plus grande que $${M}$, la plus grande valeur relevée.` })),
indice: 'Interpoler, c\'est estimer entre la plus petite et la plus grande valeur relevées de $x$.', indice2: 'Les valeurs du tableau ne sont pas rangées : cherche d\'abord la plus petite et la plus grande de la première ligne.'
});
},
() => {
const [K, M, i, j, k, n, d] = cherche(() => {
const K = pick(CROIX), n1 = 10 * rnd(6, 32), n2 = 10 * rnd(6, 32), A = Math.round(n1 * rnd(...K.p[0]) / 100), B = Math.round(n2 * rnd(...K.p[1]) / 100), M = [[A, n1 - A, n1], [B, n2 - B, n2], [A + B, n1 + n2 - A - B, n1 + n2]], i = rnd(0, 1), j = rnd(0, 1), k = rnd(0, 2);
return [K, M, i, j, k, k === 2 ? M[2][j] : M[i][j], [M[i][2], M[2][j], M[2][2]][k]];
}, ([, M, i, j, k, n, d]) => { const p = 100 * n / d, N = M[2][2]; return Number.isInteger(R(p)) && d !== 100 && N !== 100 && n !== R(p) && p !== 50 && p !== 60 && [100 * n / N, 100 * n / M[i][2], 100 * n / M[2][j], 100 * d / N].every((v, h) => (k === 2 ? h === 0 || h === 3 : h === k + 1) || Math.abs(v - p) > 1.2); });
const N = M[2][2], G1 = [K.g[i], K.h[j], K.u][k], V1 = [K.w[j], K.v[i], K.w[j]][k], p = R(100 * n / d);
return net({
title: 'Compléter une phrase avec un pourcentage', skill: 'Calculer une fréquence marginale ou conditionnelle', statement: `${K.d}\n\n${croise(K, M)}\n\nQuel nombre complète cette phrase ?\n\n« … % des ${G1} ${V1}. »`, answer: String(p),
hint1: `La phrase parle des ${G1}. Combien y en a-t-il dans le tableau ?`, hint2: `Il y a $${nb(d)}$ ${G1}. Parmi eux, combien ${V1} ?`.replace('Parmi eux', /maisons|commandes/.test(G1) ? 'Parmi elles' : 'Parmi eux'),
solution: `La phrase porte sur les ${G1} : il y en a $${nb(d)}$. On en compte $${nb(n)}$ qui ${V1}.\n\n$$\\frac{${nb(n)}}{${nb(d)}} = ${nb(R(n / d))} = ${p}\\,\\%$$\n\nLa phrase complète est : « $${p}\\,\\%$ des ${G1} ${V1}. »`,
fautes: [{ a: String(n), m: 'C\'est un effectif lu dans le tableau. Divise-le par l\'effectif du groupe dont parle la phrase, puis passe en pourcentage.' },
...(k === 2 ? [0, 1].map((h) => ({ a: ar(100 * M[h][j] / N), m: 'Tu as pris une seule ligne du groupe. La phrase porte sur tout l\'ensemble : c\'est la ligne « Total » qui compte tout le monde.' }))
: [{ a: ar(100 * n / N), m: `Tu as divisé par l'effectif total. La phrase ne parle que des ${G1} : c'est leur effectif qui va au dénominateur.` }, { a: ar(100 * n / (k ? M[i][2] : M[2][j])), m: `Le dénominateur n'est pas le bon : la phrase commence par « des ${G1} ». Cherche leur total.` }, { a: ar(100 * d / N), m: `C'est la part des ${G1} dans tout le tableau. On cherche une part à l'intérieur de ce groupe.` }]),
{ a: ar(100 - p), m: 'Vérifie la case que tu as lue : est-elle dans la bonne ligne et dans la bonne colonne ?' }, { a: ar(n / d, 4), m: 'Tu as calculé la fréquence sous forme décimale. La phrase attend un pourcentage.' }]
});
}
];
function ar(v, k = 1) { return [...new Set([rep(R(v, 4)), rep(R(v, k)), ...(k === 1 && v > 1 ? [rep(Math.round(v))] : [])])]; }
const CACHEES = [
['Les hôpitaux qui ont le plus de lits sont aussi ceux où l\'on compte le plus de décès.', 'Le nombre de patients accueillis', 'un hôpital qui accueille plus de patients a besoin de plus de lits, et l\'on y compte plus de décès', [['Le prix d\'un lit', 1], ['La proportion de cas graves', 2], ['La couleur des murs', 0]], 'le nombre de lits', 'le nombre de décès'],
['Dans une enseigne, les magasins qui ont le plus de caisses sont aussi ceux qui subissent le plus de vols.', 'Le nombre de clients', 'un magasin très fréquenté ouvre plus de caisses et subit plus de vols', [['Le prix d\'une caisse', 1], ['Le nombre de caméras', 2], ['Le prénom du gérant', 0]], 'le nombre de caisses', 'le nombre de vols'],
['Les jours où la climatisation des bureaux consomme le plus, le distributeur vend aussi le plus de boissons fraîches.', 'La chaleur', 'quand il fait chaud, la climatisation tourne davantage et l\'on boit plus de boissons fraîches', [['L\'âge du climatiseur', 1], ['Le prix des boissons', 2], ['Le numéro de l\'étage', 0]], 'la consommation de la climatisation', 'les ventes de boissons'],
['Les semaines où une pharmacie vend le plus de crème solaire, elle vend aussi le plus de produits contre les moustiques.', 'La saison', 'en été, le soleil brûle davantage et les moustiques sont plus nombreux', [['Le prix de la crème solaire', 1], ['Le nombre de mares du quartier', 2], ['La forme du comptoir', 0]], 'les ventes de crème solaire', 'les ventes de produits contre les moustiques'],
['Les chantiers qui utilisent le plus de grues sont aussi ceux qui durent le plus longtemps.', 'La taille du bâtiment', 'un grand bâtiment demande plus de grues et plus de temps', [['Le prix de location d\'une grue', 1], ['Le nombre de jours de pluie', 2], ['La couleur des casques', 0]], 'le nombre de grues', 'la durée du chantier'],
['Aux heures où les villes consomment le plus d\'électricité, il y a aussi le plus de monde dans les bus.', 'Les horaires de travail', 'le matin et le soir, on se déplace et l\'on utilise plus d\'appareils à la maison', [['La puissance des radiateurs', 1], ['Le prix du ticket de bus', 2], ['La couleur des bus', 0]], 'la consommation d\'électricité', 'la fréquentation des bus'],
['Les commerciaux qui usent le plus de pneus sont aussi ceux qui signent le plus de contrats.', 'Le nombre de visites chez des clients', 'plus on fait de visites, plus on roule et plus on signe', [['La marque des pneus', 1], ['La remise accordée aux clients', 2], ['La couleur de la voiture', 0]], 'l\'usure des pneus', 'le nombre de contrats'],
['Les exploitations agricoles qui ont le plus de tracteurs sont aussi celles qui utilisent le plus d\'eau.', 'La surface cultivée', 'une grande exploitation a besoin de plus de tracteurs et de plus d\'eau', [['Le prix d\'un tracteur', 1], ['Le type d\'arrosage', 2], ['Le nom du village', 0]], 'le nombre de tracteurs', 'la consommation d\'eau'],
['Les concerts où l\'on distribue le plus de bouchons d\'oreilles sont aussi ceux où l\'on vend le plus de boissons.', 'Le nombre de spectateurs', 'plus il y a de monde, plus on distribue de bouchons et plus on vend de boissons', [['La puissance des haut-parleurs', 1], ['Le prix des boissons', 2], ['La couleur des billets', 0]], 'les bouchons distribués', 'les ventes de boissons'],
['Chez un transporteur, les camions qui ont le plus de rayures sont aussi ceux qui ont eu le plus de vidanges.', 'Le nombre de kilomètres parcourus', 'plus un camion roule, plus il s\'abîme et plus on change son huile', [['La qualité de la peinture', 1], ['Le type d\'huile', 2], ['Le prénom du conducteur', 0]], 'les rayures', 'le nombre de vidanges'],
['Les semaines où un hôtel lave le plus de draps, il sert aussi le plus de petits-déjeuners.', 'Le nombre de clients hébergés', 'plus il y a de clients, plus il y a de lits à refaire et de petits-déjeuners à servir', [['Le nombre de nuits entre deux changements de draps', 1], ['Le prix du petit-déjeuner', 2], ['La couleur des rideaux', 0]], 'le nombre de draps lavés', 'le nombre de petits-déjeuners'],
['Les entreprises qui impriment le plus de pages sont aussi celles qui achètent le plus de café.', 'Le nombre de salariés', 'plus il y a de salariés, plus on imprime et plus on boit de café', [['La couleur du logo', 0], ['L\'envoi des factures par courriel', 1], ['Le prix du café', 2]], 'le nombre de pages', 'les achats de café'],
['Dans un port de plaisance, les bateaux qui ont le plus de gilets de sauvetage paient aussi la place la plus chère.', 'La longueur du bateau', 'un grand bateau embarque plus de passagers et occupe une place plus grande', [['L\'état des gilets', 1], ['Une remise accordée par le port', 2], ['Le nom du bateau', 0]], 'le nombre de gilets', 'le prix de la place'],
['Chez les patients d\'un cabinet, ceux qui prennent le plus de médicaments sont aussi ceux qui entendent le moins bien.', 'L\'âge des patients', 'avec l\'âge, on suit plus de traitements et l\'audition baisse', [['La forme des comprimés', 0], ['Le remplacement de deux médicaments par un seul', 1], ['Un métier bruyant', 2]], 'le nombre de médicaments', 'l\'audition'],
['Les matins où l\'on gratte le plus de pare-brise, les chaudières brûlent aussi le plus de gaz.', 'Le froid de la nuit', 'quand il gèle, les vitres se couvrent de givre et on chauffe davantage', [['Le nombre de voitures garées dehors', 1], ['L\'isolation des maisons', 2], ['La marque des voitures', 0]], 'le nombre de pare-brise à gratter', 'la consommation de gaz'],
['Les jours où une pizzeria utilise le plus de farine, elle reçoit aussi le plus d\'appels.', 'Le nombre de commandes', 'plus il y a de commandes, plus on fait de pizzas et plus le téléphone sonne', [['L\'épaisseur de la pâte', 1], ['Les erreurs de numéro', 2], ['La forme des tables', 0]], 'la quantité de farine', 'le nombre d\'appels'],
['Les vidéos d\'un site qui ont le plus de commentaires sont aussi celles qui reçoivent le plus de signalements.', 'Le nombre de vues', 'une vidéo très regardée reçoit plus de réactions de toutes sortes', [['La fermeture des commentaires', 1], ['La place du bouton « signaler »', 2], ['Le prénom de l\'auteur', 0]], 'le nombre de commentaires', 'le nombre de signalements'],
['Dans un groupe industriel, les usines qui achètent le plus d\'acier sont aussi celles qui utilisent le plus de palettes.', 'Le volume de production', 'plus on produit, plus il faut d\'acier et plus il faut de palettes pour expédier', [['Les stocks d\'acier de l\'an dernier', 1], ['La réparation des palettes', 2], ['La couleur des murs', 0]], 'les achats d\'acier', 'le nombre de palettes'],
['Dans un club de judo, les adhérents qui ont usé le plus de kimonos ont aussi gagné le plus de coupes.', 'Le nombre d\'années de pratique', 'avec les années, on use ses kimonos et on dispute plus de tournois', [['La solidité du tissu', 1], ['Le niveau des adversaires', 2], ['Le numéro du casier', 0]], 'le nombre de kimonos usés', 'le nombre de coupes'],
['Les semaines où un garage monte le plus de pneus d\'hiver, la commune répand aussi le plus de sel.', 'Le gel et la neige', 'quand il gèle, on équipe sa voiture et on sale les routes', [['Une promotion du garage', 1], ['Le nombre de saleuses', 2], ['Le nom du garagiste', 0]], 'le nombre de pneus d\'hiver montés', 'la quantité de sel'],
['Les mois où l\'on vend le plus d\'agendas, on vend aussi le plus de guirlandes.', 'L\'approche de la fin de l\'année', 'en décembre, on prépare l\'année suivante et on décore pour les fêtes', [['Le prix des agendas', 1], ['La longueur des guirlandes', 2], ['La forme des lettres', 0]], 'les ventes d\'agendas', 'les ventes de guirlandes'],
['Les bureaux qui ont le plus de radiateurs sont aussi ceux qui coûtent le plus cher à repeindre.', 'La surface des locaux', 'de grands locaux demandent plus de radiateurs et plus de peinture', [['La puissance d\'un radiateur', 1], ['Le prix du pot de peinture', 2], ['Le numéro de la rue', 0]], 'le nombre de radiateurs', 'le coût de la peinture'],
['Les avions où l\'on sert le plus de repas sont aussi ceux où l\'on regarde le plus de films.', 'La durée du vol', 'un long vol laisse le temps de manger plusieurs fois et de voir des films', [['Le goût des plats', 1], ['Le choix de films proposés', 2], ['Le numéro de la porte', 0]], 'le nombre de repas', 'le nombre de films'],
['Les villages où le facteur dessert le plus de boîtes aux lettres sont aussi ceux où l\'école a le plus de classes.', 'Le nombre d\'habitants', 'plus il y a d\'habitants, plus il y a de boîtes aux lettres et d\'enfants à l\'école', [['La couleur des boîtes', 0], ['Le nombre d\'élèves par classe', 2], ['Le prix d\'un timbre', 0]], 'le nombre de boîtes aux lettres', 'le nombre de classes'],
['Dans une entreprise, les ordinateurs qui contiennent le plus de fichiers ont aussi la batterie la plus faible.', 'L\'ancienneté de l\'ordinateur', 'avec le temps, les fichiers s\'accumulent et la batterie s\'use', [['Le tri régulier des fichiers', 1], ['La marque de la batterie', 2], ['La couleur du clavier', 0]], 'le nombre de fichiers', 'l\'état de la batterie'],
['Les semaines où un lycée compte le plus d\'absents, la pharmacie voisine vend aussi le plus de mouchoirs.', 'Une épidémie de grippe', 'quand la grippe circule, des élèves restent chez eux et l\'on se mouche davantage', [['Une panne des cars scolaires', 1], ['Le prix des mouchoirs', 2], ['Le nom du lycée', 0]], 'le nombre d\'absents', 'les ventes de mouchoirs'],
['Les jours où une rivière est la plus trouble, les caves des maisons voisines sont aussi les plus humides.', 'L\'abondance des pluies', 'de fortes pluies entraînent de la boue dans la rivière et de l\'eau dans les sols', [['Des travaux sur la berge', 1], ['L\'aération des caves', 2], ['Le nom de la rivière', 0]], 'l\'aspect de la rivière', 'l\'humidité des caves'],
['Les nuits où un parc éolien produit le plus, on retrouve aussi le plus de branches cassées en forêt.', 'La force du vent', 'un vent fort fait tourner les éoliennes et casse des branches', [['Le nombre d\'éoliennes en réparation', 1], ['L\'âge des arbres', 2], ['La forme de la Lune', 0]], 'la production du parc', 'le nombre de branches cassées'],
['Les jours où des panneaux solaires produisent le plus, le linge étendu dehors sèche aussi le plus vite.', 'L\'ensoleillement', 'un grand soleil éclaire les panneaux et sèche le linge', [['L\'inclinaison des panneaux', 1], ['L\'épaisseur du linge', 2], ['La couleur des pinces à linge', 0]], 'la production des panneaux', 'le temps de séchage'],
['Les jours où une crèche utilise le plus de couches, elle sert aussi le plus de repas.', 'Le nombre d\'enfants présents', 'plus il y a d\'enfants, plus il y a de couches à changer et de repas à servir', [['La capacité d\'absorption des couches', 1], ['Des paniers-repas fournis par les parents', 2], ['Le nom de la crèche', 0]], 'le nombre de couches', 'le nombre de repas'],
['Dans une classe, les élèves qui ont usé le plus de stylos sont aussi ceux qui ont le plus d\'exercices justes.', 'Le nombre d\'exercices faits', 'plus on fait d\'exercices, plus on écrit et plus on en réussit', [['La quantité d\'encre dans un stylo', 1], ['La relecture des calculs', 2], ['La couleur du cahier', 0]], 'le nombre de stylos usés', 'le nombre d\'exercices justes'],
['Les fermes qui vendent le plus de lait sont aussi celles qui produisent le plus de fumier.', 'Le nombre de vaches', 'plus il y a de vaches, plus il y a de lait et de fumier', [['La part du lait gardée pour faire du fromage', 1], ['La quantité de paille étalée dans l\'étable', 2], ['La couleur du tracteur', 0]], 'la quantité de lait vendue', 'la quantité de fumier'],
['Les pays où l\'on compte le plus de téléviseurs par habitant sont aussi ceux où l\'on vit le plus longtemps.', 'La richesse du pays', 'un pays riche s\'équipe davantage et soigne mieux ses habitants', [['Le nombre de chaînes de télévision', 1], ['La consommation de tabac', 2], ['Les couleurs du drapeau', 0]], 'le nombre de téléviseurs', 'la durée de vie'],
['Les logiciels qui contiennent le plus d\'erreurs sont aussi ceux qui ont demandé le plus de réunions.', 'La taille du projet', 'un gros projet demande plus de lignes de code, donc plus d\'erreurs possibles, et plus de réunions', [['Un outil qui corrige les fautes de frappe', 1], ['La disponibilité des salles', 2], ['Le nom du logiciel', 0]], 'le nombre d\'erreurs', 'le nombre de réunions'],
['Au cinéma, les séances où l\'on ramasse le plus de popcorn par terre sont aussi celles où la salle est la plus chaude.', 'Le nombre de places occupées', 'plus la salle est pleine, plus on fait tomber de popcorn et plus les corps réchauffent l\'air', [['La taille des cornets', 1], ['Le réglage du chauffage', 2], ['La couleur des fauteuils', 0]], 'la quantité de popcorn par terre', 'la température de la salle'],
['Les quartiers qui ont le plus de distributeurs de billets sont aussi les plus bruyants.', 'Le nombre de passants', 'un quartier fréquenté attire les banques et fait plus de bruit', [['Les frais de retrait', 1], ['Des travaux dans une rue', 2], ['Le code postal', 0]], 'le nombre de distributeurs', 'le bruit'],
['Les mois où une jardinerie vend le plus de plants de tomates, on compte aussi le plus d\'allergies au pollen.', 'L\'arrivée du printemps', 'au printemps, on plante les tomates et les arbres sont en fleurs', [['Le prix des plants', 1], ['Le port d\'un masque', 2], ['La couleur des pots', 0]], 'les ventes de plants', 'le nombre d\'allergies'],
['Dans une équipe de football, les joueurs qui reçoivent le plus de cartons jaunes ont aussi touché le plus de ballons.', 'Le temps de jeu', 'plus un joueur reste sur le terrain, plus il touche de ballons et plus il commet de fautes', [['La sévérité des arbitres', 1], ['La précision des passes reçues', 2], ['Le numéro du maillot', 0]], 'le nombre de cartons', 'le nombre de ballons touchés'],
['Les boutiques en ligne qui reçoivent le plus de colis en retour reçoivent aussi le plus d\'avis cinq étoiles.', 'Le nombre d\'achats', 'plus il y a d\'achats, plus il y a de retours et d\'avis de toutes sortes', [['Le coût d\'un retour', 1], ['Un message qui demande de laisser un avis', 2], ['La première lettre du site', 0]], 'le nombre de retours', 'le nombre d\'avis cinq étoiles'],
['Chez les bébés d\'une maternité suivis pendant un an, ceux qui ont le plus de cheveux font aussi les siestes les plus courtes.', 'L\'âge des bébés', 'au fil des mois, les cheveux poussent et les siestes raccourcissent', [['Une première coupe de cheveux', 1], ['Le bruit dans la maison', 2], ['L\'initiale du prénom', 0]], 'la quantité de cheveux', 'la durée des siestes'],
['Les lycées qui ont le plus de tables sont aussi ceux où l\'on trouve le plus de calculatrices oubliées.', 'Le nombre d\'élèves', 'plus il y a d\'élèves, plus il faut de tables et plus on oublie de calculatrices', [['Le remplacement des tables par des paillasses', 1], ['L\'habitude d\'écrire son nom sur sa calculatrice', 2], ['La couleur du portail', 0]], 'le nombre de tables', 'le nombre de calculatrices oubliées'],
['Dans un immeuble, les jours où l\'ascenseur fait le plus de trajets sont aussi ceux où l\'on consomme le plus d\'eau.', 'Le nombre de personnes présentes', 'plus il y a de monde dans l\'immeuble, plus on se déplace et plus on utilise d\'eau', [['Un escalier fermé pour travaux', 1], ['Une fuite sur une canalisation', 2], ['Le nom de la rue', 0]], 'le nombre de trajets', 'la consommation d\'eau']
];
const ETALONS = [
{ t: 'Un capteur donne une tension $y$ (en mV) qui dépend de la température $x$ (en °C).', q: 'la température', u: '°C', a: [2, 2.5, 4, 5], b: () => rnd(12, 45), x: [5, 50] },
{ t: 'Au laboratoire, l\'absorbance $y$ d\'une solution dépend de sa concentration $x$ en colorant (en mg/L).', q: 'la concentration', u: 'mg/L', a: [0.02, 0.04, 0.05], b: () => rnd(1, 6) / 100, x: [2, 20] },
{ t: 'La longueur $y$ d\'un ressort (en cm) dépend de la masse suspendue $x$ (en kg).', q: 'la masse', u: 'kg', a: [1.5, 2, 2.5], b: () => rnd(11, 19), x: [1, 10] },
{ t: 'Un capteur envoie un courant $y$ (en mA) qui dépend de la pression $x$ (en bar).', q: 'la pression', u: 'bar', a: [0.8, 1.6], b: () => 4, x: [1, 10] },
{ t: 'La jauge d\'une cuve de fioul indique une hauteur $y$ (en cm) qui dépend du volume restant $x$ (en centaines de litres).', q: 'le volume restant, en centaines de litres', u: 'centaines de litres', a: [4, 5, 6], b: () => rnd(2, 9), x: [2, 20] }
];
const P2 = [
() => {
const [K, N, p, qq, t, n1, c, k] = cherche(() => {
const K = pick(CROIX), N = 100 * rnd(2, 12), p = 5 * rnd(5, 15), qq = rnd(...K.p[0]), n1 = N * p / 100, c = R(n1 * qq / 100), t = c + Math.round((N - n1) * rnd(...K.p[1]) / 100);
return [K, N, p, qq, t, n1, c, rnd(0, 1)];
}, ([, N, p, qq, t, n1, c, k]) => { const d = t - c, r = k ? N - n1 - d : d; return Number.isInteger(n1) && Number.isInteger(c) && p !== 50 && qq !== 50 && c !== n1 - c && p !== qq && [c, n1 - c, t, N - n1, N - t, R((N - n1) * qq / 100), R(t - N * qq / 100), k ? d : N - n1 - d].every((v) => v !== r); });
const n2 = N - n1, d = t - c, r = k ? n2 - d : d, V = [['', '', ''], ['', '', ''], ['', '', N]]; V[1][k] = '$x$';
return net({
title: 'Compléter un tableau croisé avec des fréquences', skill: 'Reconstituer les effectifs d\'un tableau croisé',
statement: `${K.d} L'étude porte sur $${nb(N)}$ ${K.u}.\n\n- $${p}\\,\\%$ des ${K.u} ${K.v[0]}.\n- Parmi les ${K.g[0]}, $${qq}\\,\\%$ ${K.w[0]}.\n- En tout, $${nb(t)}$ ${K.u} ${K.w[0]}.\n\n${croise(K, V)}\n\nQuel nombre faut-il écrire à la place de $x$ ?`, answer: String(r),
hint1: `Commence par le nombre ${de(K.g[0])}, puis utilise la phrase qui commence par « Parmi ».`, hint2: `Il y a $${nb(n1)}$ ${K.g[0]}. Parmi ce groupe, $${qq}\\,\\%$ font $${nb(c)}$.`,
solution: `Il y a $${nb(p / 100)} \\times ${nb(N)} = ${nb(n1)}$ ${K.g[0]}, donc $${nb(N)} - ${nb(n1)} = ${nb(n2)}$ ${K.g[1]}.\n\nDans la colonne « ${K.K[0]} », le premier groupe compte $${nb(qq / 100)} \\times ${nb(n1)} = ${nb(c)}$ ${K.u}. Le total est $${nb(t)}$ : il reste $${nb(t)} - ${nb(c)} = ${nb(d)}$ ${K.u} pour la case du dessous.${k ? `\n\nDans la ligne « ${K.L[1]} », le total est $${nb(n2)}$, donc $x = ${nb(n2)} - ${nb(d)} = ${nb(r)}$.` : `\n\nDonc $x = ${nb(d)}$.`}`,
fautes: [{ a: String(c), m: 'C\'est l\'effectif de la première case du tableau. Utilise-le, avec le total de la colonne, pour trouver la case demandée.' }, { a: String(n1 - c), m: `C'est une case de la ligne « ${K.L[0]} ». Relis la place de $x$ dans le tableau.` }, { a: String(k ? d : n2 - d), m: 'C\'est l\'autre case de la même ligne. Regarde bien dans quelle colonne se trouve $x$.' }, { a: String(n2), m: `C'est le total de la ligne « ${K.L[1]} ». Il reste à le partager entre les deux colonnes.` },
{ a: rep(k ? R(n2 * (100 - qq) / 100) : R(n2 * qq / 100)), m: `Tu as appliqué $${qq}\\,\\%$ à la seconde ligne. Ce pourcentage porte seulement sur les ${K.g[0]}.` }, { a: rep(k ? R(n2 - t + N * qq / 100) : R(t - N * qq / 100)), m: `Tu as pris $${qq}\\,\\%$ de l'effectif total. Le mot « Parmi » limite ce pourcentage aux ${K.g[0]}.` }].filter((f) => !/-/.test(f.a))
});
},
() => {
const [fait, bon, pourquoi, F, x, y] = pick(CACHEES);
return qcm({
title: 'Corrélation : la grandeur cachée', skill: 'Distinguer corrélation et cause', statement: `Voici un constat :\n\n« ${fait} »\n\nQuelle troisième grandeur peut expliquer **à elle seule** cette corrélation ?`, bon,
faux: melange(F.map(([t, k]) => [t, k ? `Ce choix peut agir sur ${k === 1 ? x : y}. Agit-il aussi sur ${k === 1 ? y : x} ?` : `Ce choix agit-il sur ${x} ? Et sur ${y} ? Il faut répondre deux fois « oui ».`])),
hint1: 'Aucune des deux grandeurs n\'est la cause de l\'autre. Cherche ce qui les fait varier ensemble.', hint2: 'Essaie chaque choix : quand il change, que devient la première grandeur ? Et la seconde ?',
solution: `${bon} : ${pourquoi}.\n\nLes deux grandeurs varient ensemble, sans que l'une soit la cause de l'autre. Les autres choix n'agissent pas sur les deux à la fois.`
});
},
() => {
const K = pick(ETALONS), [a, b, x] = cherche(() => [pick(K.a), K.b(), rnd(2 * K.x[0] + 1, 2 * K.x[1] - 1) / 2], ([a, b, x]) => x !== b && x !== a && a * x + b !== x && b / a >= 0.6), y = R(a * x + b), e = K.q.split(',')[0];
return net({
title: 'Lire une mesure avec une droite d\'étalonnage', skill: 'Utiliser un ajustement affine pour retrouver x',
statement: `${K.t} Des mesures connues, de $x = ${K.x[0]}$ à $x = ${K.x[1]}$, ont donné la droite d'ajustement $${eq(a, b)}$.\n\nPour une nouvelle mesure, on lit $y = ${nb(y)}$. Estimer ${e} $x$, en ${K.u}.`, answer: rep(x),
hint1: 'Que connaît-on ici : $x$ ou $y$ ?', hint2: `Résous l'équation $${poly([a, b])} = ${nb(y)}$.`,
solution: `On cherche $x$ tel que $${poly([a, b])} = ${nb(y)}$.\n\n$$\\begin{aligned} ${nb(a)}x &= ${nb(y)} - ${nb(b)} = ${nb(R(a * x))} \\\\ x &= \\frac{${nb(R(a * x))}}{${nb(a)}} = ${nb(x)} \\end{aligned}$$\n\nOn estime ${e} à $${nb(x)}$ ${K.u}. Cette valeur est entre $${K.x[0]}$ et $${K.x[1]}$ : c'est une interpolation.`,
fautes: [{ a: rep(R(a * y + b, 4)), m: 'Tu as remplacé $x$ par la mesure lue. Cette mesure est la valeur de $y$ : c\'est $x$ que l\'on cherche.' }, { a: rep(R(y - b, 4)), m: 'C\'est la valeur du terme en $x$. Il reste une étape pour trouver $x$.' }, { a: ar(y / a), m: 'Tu as divisé avant de t\'occuper du nombre ajouté. Isole d\'abord le terme en $x$.' }, { a: ar((y + b) / a), m: 'Pour isoler le terme en $x$, on fait l\'opération inverse. Contrôle ton résultat en le remettant dans l\'équation.' }, { a: rep(R((y - b) * a, 4)), m: `$${nb(a)}x$ veut dire $${nb(a)} \\times x$. Quelle opération annule cette multiplication ?` }]
});
}
];
const SERIES = [
{ s: 'le nombre $y$ de repas servis par une cantine, en milliers', a: [1.5, 2, 2.5, 4], b: [20, 45] }, { s: 'la consommation $y$ d\'électricité d\'un entrepôt, en MWh', a: [-2, -3, -4, -5], b: [130, 180] }, { s: 'le nombre $y$ de patients suivis à domicile, en dizaines', a: [2, 3, 4, 5], b: [15, 40] },
{ s: 'la quantité $y$ de déchets d\'une clinique, en tonnes', a: [-1.5, -2, -2.5, -3], b: [80, 120] }, { s: 'le chiffre d\'affaires $y$ d\'un garage, en milliers d\'euros', a: [6, 8, 12, 15], b: [180, 260] }
];
const LISTES = [
{ s: 'l\'âge $x$ d\'une machine (en années) et son coût d\'entretien annuel $y$ (en centaines d\'euros)', x: [1, 1], A: [3, 6], m: [16, 26] }, { s: 'le prix $x$ d\'un menu (en €) et le nombre $y$ de menus vendus par jour', x: [10, 2], A: [-9, -5], m: [48, 80] },
{ s: 'la température extérieure $x$ (en °C) et la consommation $y$ d\'une serre (en kWh par jour)', x: [0, 4], A: [-10, -6], m: [40, 70] }, { s: 'la durée $x$ d\'entraînement (en heures par semaine) et la distance $y$ marchée en six minutes (en dizaines de mètres)', x: [1, 1], A: [2, 4], m: [42, 52] }
];
const RESTES = [[2, -1, -2, -1, 2], [-2, 1, 2, 1, -2], [1, 0, -2, 0, 1], [-1, 0, 2, 0, -1], [2, -2, -1, 0, 1], [-2, 2, 1, 0, -1], [1, 0, -1, -2, 2], [1, -1, 0, -1, 1], [-1, 1, 0, 1, -1]];
const P3 = [
() => {
const K = pick(SERIES), Y0 = rnd(2012, 2016), n = rnd(7, 9), manque = Y0 + rnd(2, n - 3), cas = rnd(0, 3), a = pick(K.a), b = rnd(...K.b), P = prenom();
const [y, r, v] = cherche(() => {
const y = cas === 0 || (cas > 1 && Math.random() < 0.5) ? manque : Y0 + n - 1 + rnd(2, 5), bon = y - Y0 + 1, r = cas === 2 ? bon + pick([-1, -1, 1]) : bon, f = (t) => R(a * t + b);
return [y, r, cas === 3 ? pick([R(a * r), f(r + 1), f(r - 1), R(-a * r + b), R(f(r) + 10), R(f(r) - 10)]) : f(r)];
}, ([, r, v]) => v > 0 && r > 0 && (cas === 3) === (Math.abs(v - a * r - b) > 1e-6)), bon = y - Y0 + 1, f = R(a * bon + b), dedans = y === manque;
const W = ['Tout est juste. L\'année est dans la période étudiée : l\'estimation est raisonnable.', 'Les calculs sont justes, mais l\'année est hors de la période étudiée : l\'estimation est peu sûre.', 'Le rang de l\'année est faux.', 'Le rang de l\'année est juste, mais la valeur de $y$ est mal calculée.'];
const M = ['Contrôle dans l\'ordre : le rang, le calcul de $y$, puis la place de l\'année par rapport aux relevés. L\'une de ces trois étapes pose problème.', 'Contrôle dans l\'ordre : le rang, le calcul de $y$, puis la première et la dernière année des relevés.', `Compte les années à partir de ${Y0}, qui a le rang $1$. Compare avec le rang écrit.`, 'Refais le calcul de $y$ avec le rang écrit. Contrôle aussi ce rang.'];
return qcm({
title: 'Contrôler la prévision d\'un élève', skill: 'Critiquer une estimation',
statement: `On étudie ${K.s}, de ${Y0} à ${Y0 + n - 1}. Seul le relevé de ${manque} manque. On note $x$ le rang de l'année ($x = 1$ en ${Y0}). La droite d'ajustement a pour équation $${eq(a, b)}$.\n\n${P.nom} écrit :\n\n« Je cherche $y$ en ${y}. Le rang est $x = ${r}$. Donc $y = ${nb(a)} \\times ${r} + ${nb(b)} = ${nb(v)}$. »\n\nQuel jugement porter sur ce travail ?`,
bon: W[cas], faux: [0, 1, 2, 3].filter((i) => i !== cas).map((i) => [W[i], M[i]]),
hint1: 'Trois points à contrôler : le rang, le calcul de $y$, la place de l\'année par rapport aux relevés.', hint2: `Le rang de ${Y0} est $1$, celui de ${Y0 + 1} est $2$ : combien faut-il ajouter à la différence des années ?`,
solution: `**Rang.** $${y} - ${Y0} + 1 = ${bon}$ : le rang écrit est ${cas === 2 ? 'faux' : 'juste'}.\n\n` + (cas === 2 ? `Le calcul doit être refait avec $x = ${bon}$ : $y = ${nb(a)} \\times ${bon} + ${nb(b)} = ${nb(f)}$.`
: `**Calcul.** $${nb(a)} \\times ${bon} + ${nb(b)} = ${nb(f)}$ : la valeur écrite est ${cas === 3 ? 'fausse' : 'juste'}.` + (cas === 3 ? '' : `\n\n**Place de l'année.** Les relevés vont de ${Y0} à ${Y0 + n - 1}. ${dedans ? `L'année ${y} est à l'intérieur : c'est une interpolation, l'estimation est raisonnable.` : `L'année ${y} est après : c'est une extrapolation. Elle suppose que la tendance continue.`}`))
});
},
() => {
const K = pick(LISTES), [x0, h] = K.x, X = [0, 1, 2, 3, 4].map((k) => x0 + k * h), mx = X[2], A = rnd(...K.A), m = rnd(...K.m), e = pick(RESTES), a = R(A / h), b = R(m - a * mx), Y = X.map((x, i) => R(a * x + b + e[i]));
const a1 = R((Y[4] - Y[0]) / (4 * h)), b1 = R(Y[0] - a1 * X[0]), dec = pick([3, 4, -3, -4]), dit = (u, v) => `Pour $x = ${mx}$, la moyenne des $x$, cette droite donne $${nb(R(u * mx + v))}$. Est-ce aussi la moyenne des $y$ ?`;
const F = [[`$${eq(-a, R(m + a * mx))}$`, 'Cette droite passe bien par $G$. Regarde maintenant le tableau : quand $x$ augmente, que font les valeurs de $y$ ?'], [`$${eq(a1, b1)}$`, `${dit(a1, b1)} Joindre le premier et le dernier point ne donne pas la meilleure droite.`], [`$${eq(a, R(b + dec))}$`, dit(a, R(b + dec))], [`$${eq(a, m)}$`, `${dit(a, m)} L'ordonnée à l'origine n'est pas celle de $G$.`]];
return qcm({
title: 'Reconnaître la droite de la calculatrice', skill: 'Contrôler une droite avec le point moyen et la tendance',
statement: `On relève ${K.s}.\n\n${tableau([['$x$', ...X.map((x) => `$${x}$`)], ['$y$', ...Y.map((y) => `$${nb(y)}$`)]])}\n\nLa calculatrice donne la droite des moindres carrés. Une seule de ces équations peut être la sienne. Laquelle ?`,
bon: `$${eq(a, b)}$`, faux: [F[0], ...melange(F.slice(1))],
hint1: 'Par quel point la droite des moindres carrés passe-t-elle toujours ?', hint2: `La moyenne des $x$ est $${mx}$. Calcule celle des $y$, puis essaie chaque équation. Contrôle aussi le sens de variation.`,
solution: `La droite des moindres carrés passe par le point moyen. Ici $\\bar{x} = ${mx}$, et les $y$ ont pour somme $${nb(som(Y))}$, donc $\\bar{y} = ${m}$ : $G(${mx} ; ${m})$.\n\nPour $x = ${mx}$ : $${nb(a)} \\times ${mx} ${sg(b)} = ${m}$. Cette droite passe par $G$, et elle ${a > 0 ? 'monte' : 'descend'} comme le nuage.\n\nLes autres droites ne passent pas par $G$, ou vont dans l'autre sens. La réponse est $${eq(a, b)}$.`
});
},
() => {
const n = 4, k = rnd(0, 2), [X, a, b, e] = cherche(() => [melange([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, n).sort((u, v) => u - v), rnd(2, 5), rnd(3, 15), Array.from({ length: n }, () => rnd(-4, 4))], ([, , , e]) => {
const S = [som(e.map((v) => v * v)), e.filter((v) => v > 0).length, Math.max(...e.map(Math.abs)), Math.abs(som(e)), som(e.map(Math.abs))]; return new Set(S).size === 5 && !e.every(Boolean) !== (Math.random() < 0.7) && S[1] > 0 && S[1] < n && Math.max(...e) !== S[2]; });
const Y = X.map((x, i) => a * x + b + e[i]), S = [som(e.map((v) => v * v)), e.filter((v) => v > 0).length, Math.max(...e.map(Math.abs))], pas = [['    s = s + e**2'], ['    if e > 0:', '        s = s + 1'], ['    if abs(e) > s:', '        s = abs(e)']][k];
const quoi = ['la somme des carrés des écarts', 'le nombre de points placés au-dessus de la droite', 'le plus grand écart, compté sans son signe'][k];
return net({
title: 'Programme Python : des écarts à une droite', skill: 'Lire un programme qui parcourt une série à deux variables',
statement: `Les listes contiennent les abscisses et les ordonnées de quatre points. La droite d'ajustement a pour équation $${eq(a, b)}$.${programme([`X = [${X.join(', ')}]`, `Y = [${Y.join(', ')}]`, 's = 0', 'for i in range(4):', `    e = Y[i] - (${a}*X[i] + ${b})`, ...pas, 'print(s)'], 'python')}${k === 2 ? 'L\'instruction ~abs(e)~ donne la valeur de ~e~ sans son signe.\n\n'.replace(/~/g, '`') : ''}Quel nombre ce programme affiche-t-il ?`, answer: String(S[k]),
hint1: 'Que contient la variable `e` à chaque tour de boucle ? Calcule-la pour les quatre points.', hint2: `Au premier tour, \`e\` vaut $${Y[0]} - ${a * X[0] + b} = ${e[0]}$. Regarde ensuite ce que devient \`s\`.`,
solution: `À chaque tour, \`e\` est l'écart entre l'ordonnée du point et la valeur donnée par la droite.\n\n${tableau([['$x$', ...X.map((x) => `$${x}$`)], ['$y$ observé', ...Y.map((y) => `$${y}$`)], ['$y$ sur la droite', ...X.map((x) => `$${a * x + b}$`)], ['Écart `e`', ...e.map((v) => `$${v}$`)]])}\n\nLe programme calcule ${quoi}${k === 0 ? ` : $${e.filter(Boolean).map((v) => `${par(v)}^2`).join(' + ')} = ${S[0]}$` : ''}. Il affiche $${S[k]}$.`,
fautes: [[som(e), 'C\'est la somme des écarts. Relis la ligne qui modifie `s` : que fait-elle exactement de `e` ?'], [som(e.map(Math.abs)), 'Tu as additionné les écarts sans leur signe. Relis la ligne qui modifie `s` : que fait-elle exactement de `e` ?'], [S[0], 'Tu as additionné les carrés des écarts. Relis la ligne qui modifie `s`.'], [S[1], 'Tu as compté les écarts positifs. Relis la ligne qui modifie `s`.'], [S[2], 'C\'est le plus grand écart. Relis la ligne qui modifie `s`.'], [e[3], 'C\'est l\'écart du dernier point. La variable `s` garde une trace de tous les tours de boucle.'], [n, 'C\'est le nombre de tours de boucle. Suis la variable `s` à chaque tour.']].filter(([v], i, l) => v !== S[k] && l.findIndex(([w]) => w === v) === i).map(([v, m]) => ({ a: String(v), m }))
});
}
];
const TRAVAUX = [['Un grand lycée', 'l\'isolation du toit'], ['Un centre aquatique', 'le changement de la chaudière'], ['Une cité scolaire', 'le remplacement des fenêtres'], ['Une clinique', 'l\'isolation des murs'], ['Un campus', 'l\'installation de thermostats']];
const TARIFS = [
{ l: 'Une sandwicherie', o: 'un menu', y: 'menus vendus par jour', x: [5, 14], a: [8, 10, 12, 15] }, { l: 'Un loueur de vélos', o: 'une journée de location', y: 'vélos loués par jour', x: [10, 32], a: [2, 3, 4] },
{ l: 'Une salle d\'escalade', o: 'une entrée', y: 'entrées vendues par jour', x: [7, 20], a: [6, 8, 10] }, { l: 'Un fleuriste', o: 'un bouquet', y: 'bouquets vendus par semaine', x: [12, 38], a: [2, 3, 4] }, { l: 'Un festival', o: 'un billet', y: 'billets vendus, en centaines', x: [15, 50], a: [1, 1.5, 2] }
];
const ALERTES = [
(N, p, s, f) => [`Un test de dépistage est proposé à $${N}$ personnes. On sait que $${p}\\,\\%$ d'entre elles sont malades. Parmi les malades, $${s}\\,\\%$ ont un test positif. Parmi les personnes non malades, $${f}\\,\\%$ ont aussi un test positif.`, 'personnes', 'malades', 'personnes non malades', 'tests positifs', 'personnes dont le test est positif', ['Malades', 'Non malades', 'Test positif', 'Test négatif']],
(N, p, s, f) => [`Une banque surveille $${N}$ paiements, dont $${p}\\,\\%$ sont frauduleux. Son logiciel bloque $${s}\\,\\%$ des paiements frauduleux. Il bloque aussi, par erreur, $${f}\\,\\%$ des paiements honnêtes.`, 'paiements', 'paiements frauduleux', 'paiements honnêtes', 'blocages', 'paiements bloqués', ['Frauduleux', 'Honnêtes', 'Bloqués', 'Acceptés']],
(N, p, s, f) => [`Une société surveille $${N}$ compteurs d'eau, dont $${p}\\,\\%$ ont une fuite. L'alarme se déclenche pour $${s}\\,\\%$ des compteurs avec fuite. Elle se déclenche aussi pour $${f}\\,\\%$ des compteurs sans fuite.`, 'compteurs', 'compteurs avec fuite', 'compteurs sans fuite', 'alarmes', 'compteurs en alarme', ['Avec fuite', 'Sans fuite', 'Alarme', 'Pas d\'alarme']],
(N, p, s, f) => [`Une usine contrôle $${N}$ pièces, dont $${p}\\,\\%$ sont défectueuses. La machine rejette $${s}\\,\\%$ des pièces défectueuses. Elle rejette aussi $${f}\\,\\%$ des pièces conformes.`, 'pièces', 'pièces défectueuses', 'pièces conformes', 'rejets', 'pièces rejetées', ['Défectueuses', 'Conformes', 'Rejetées', 'Gardées']]
];
const P4 = [
() => {
const [lieu, tr] = pick(TRAVAUX), [a, b, X, O, E] = cherche(() => { const a = pick([1.5, 2, 2.5, 3]), b = 2 * rnd(22, 29), X = melange([2, 4, 6, 8, 10, 12]).slice(0, 3), O = X.map((x) => Math.round((b - a * x) * (100 - rnd(14, 32)) / 100)); return [a, b, X, O, X.map((x, i) => R(b - a * x - O[i]))]; },
([, , X, O, E]) => new Set(E).size === 3 && new Set(O).size === 3 && E.every((v) => v >= 3) && Number.isInteger(som(E)) && !E.includes(R(som(E) / 3)) && X.some((x) => x > 4));
const V = X.map((x) => R(b - a * x)), t = som(E);
return net({
title: 'Économies après des travaux', skill: 'Comparer des observations à un ajustement affine',
statement: `${lieu} note sa consommation hebdomadaire $y$ de chauffage (en MWh) et la température extérieure $x$ (en °C). **Avant** ${tr}, pour des températures de $0$ à $14$ °C, la droite d'ajustement était $${eq(-a, b)}$.\n\n**Après** les travaux, on relève trois semaines (les points de la figure) :\n\n${tableau([['$x$', ...X.map((x) => `$${x}$`)], ['$y$', ...O.map((y) => `$${y}$`)]])}${nuage({ x: [0, 14, 2], y: [0, 60, 10], nx: 'température (°C)', ny: 'chauffage (MWh)', P: [], D: [-a, b], Q: X.map((x, i) => [x, O[i]]), dit: `Droite d'ajustement d'avant les travaux. Trois points relevés après les travaux : ${X.map((x, i) => `(${x} ; ${O[i]})`).join(', ')}. Ils sont tous au-dessous de la droite, à laquelle un trait vertical en pointillés les relie.` })}Combien de MWh ces travaux ont-ils fait économiser **en tout** pendant ces trois semaines, d'après cet ajustement ?`, answer: rep(t),
hint1: 'Pour chaque semaine, quelle aurait été la consommation sans les travaux ?', hint2: `Pour $x = ${X[0]}$, l'ajustement donne $${nb(V[0])}$ MWh. On a relevé $${O[0]}$ MWh.`,
solution: `L'ajustement donne la consommation prévue **sans** les travaux, à la même température.\n\n${tableau([['$x$', ...X.map((x) => `$${x}$`)], ['Prévu', ...V.map((v) => `$${nb(v)}$`)], ['Relevé', ...O.map((v) => `$${v}$`)], ['Économie', ...E.map((v) => `$${nb(v)}$`)]])}\n\nEn tout : $${E.map((v) => nb(v)).join(' + ')} = ${nb(t)}$. Les travaux ont fait économiser environ $${nb(t)}$ MWh.\n\nComparer seulement les relevés avant et après serait trompeur : les températures ne sont pas les mêmes.`,
fautes: [{ a: rep(som(V)), m: 'C\'est la consommation prévue sans les travaux. Il reste à la comparer à ce qui a été relevé.' }, { a: String(som(O)), m: 'C\'est la consommation relevée après les travaux. Compare-la à ce que prévoyait la droite.' }, ...E.map((v) => ({ a: rep(v), m: 'C\'est l\'économie d\'une seule semaine. On demande le total des trois semaines.' })), { a: ar(t / 3), m: 'C\'est l\'économie moyenne par semaine. On demande le total des trois semaines.' }, { a: ar(3 * b - som(O)), m: 'Tu as comparé à la consommation à $0$ °C. Calcule la valeur prévue pour la température de chaque semaine.' }].filter((f) => ![].concat(f.a).includes(rep(t)))
});
},
() => {
const K = pick(TARIFS), [lo, hi] = K.x, [a, z, mx, my] = cherche(() => { const a = pick(K.a), z = rnd(2 * lo + 2, 2 * hi - 2) / 2, m = rnd(lo + 1, hi - 1); return [a, z, m, R(a * (2 * z - m))]; }, ([a, z, m, y]) => Math.abs(m - z) >= 1 && 2 * z > hi + 1 && y > 5 && Number.isInteger(y) && y !== z && ![m, lo, hi].includes(R(y / (2 * a))) && Math.abs(m - (lo + hi) / 2) <= (hi - lo) / 5), b = R(2 * a * z);
return net({
title: 'Le prix qui donne la meilleure recette', skill: 'Utiliser un ajustement affine pour optimiser une recette',
statement: `${K.l} essaie plusieurs prix $x$ pour ${K.o}, de $${lo}$ € à $${hi}$ €. On note $y$ le nombre ${de(K.y)}. Le point moyen du nuage est $G(${mx} ; ${nb(my)})$. On ajuste ce nuage par la droite de coefficient directeur $${nb(-a)}$ qui passe par $G$.\n\nLa recette est égale à $x \\times y$. Selon ce modèle, quel prix, en €, donne la recette la plus élevée ?`, answer: rep(z),
hint1: 'Trouve d\'abord l\'équation de la droite, puis écris la recette en fonction de $x$ seulement.', hint2: `La droite a pour équation $${eq(-a, b)}$. Pour quelles valeurs de $x$ la recette est-elle nulle ? Où se trouve le sommet de la parabole ?`,
solution: `**La droite.** $b = ${nb(my)} - ${par(-a)} \\times ${mx} = ${nb(b)}$, donc $${eq(-a, b)}$.\n\n**La recette.** $R(x) = x(${poly([-a, b])})$. Elle est nulle pour $x = 0$ et pour $x = \\dfrac{${nb(b)}}{${nb(a)}} = ${nb(2 * z)}$.\n\n**Le maximum.** Le coefficient de $x^2$ est $${nb(-a)}$, négatif : la parabole est tournée vers le bas. Son sommet est au milieu des racines : $x = \\dfrac{0 + ${nb(2 * z)}}{2} = ${nb(z)}$.\n\nSelon ce modèle, la recette est la plus élevée au prix de $${nb(z)}$ €. Ce prix est bien dans l'intervalle testé.`,
fautes: [{ a: String(mx), m: 'C\'est la moyenne des prix essayés. Rien ne dit qu\'elle donne la meilleure recette : exprime la recette en fonction de $x$.' }, { a: rep(2 * z), m: 'À ce prix, le modèle prévoit $0$ vente : la recette serait nulle.' }, { a: String(lo), m: 'C\'est à ce prix que l\'on vend le plus, mais chaque vente rapporte peu. Compare les recettes, pas les ventes.' }, { a: String(hi), m: 'À ce prix, chaque vente rapporte plus, mais on vend moins. Compare les recettes.' }, { a: rep(R(a * z * z)), m: 'C\'est la recette la plus élevée. On demande le prix qui la donne.' }, { a: ar(my / (2 * a)), m: 'Tu as pris l\'ordonnée de $G$ pour l\'ordonnée à l\'origine. Écris que $G$ est sur la droite pour trouver $b$.' }, { a: rep(b), m: 'C\'est l\'ordonnée à l\'origine de la droite. Il faut maintenant étudier la recette.' }]
});
},
() => {
const K = pick(['le nombre $x$ d\'heures de fonctionnement d\'un moteur et l\'énergie $y$ consommée (en kWh)', 'le nombre $x$ de semaines d\'entraînement et le nombre $y$ de pompes réussies', 'le nombre $x$ de personnes d\'un foyer et sa consommation $y$ d\'électricité (en dizaines de kWh par mois)']);
const [a, b, d] = cherche(() => [rnd(2, 5), rnd(/foyer/.test(K) ? 9 : 5, 14), Array.from({ length: 4 }, () => rnd(-3, 3))], ([a, b, d]) => { const S = som(d.map((v) => v * v)), A = som(d.map(Math.abs)); return som(d) === 0 && d[0] !== 0 && S > 1 && ![a, b, A].includes(S) && ![A, S / 4].includes(b) && a !== b; });
const X = [1, 2, 3, 4], Y = X.map((x, i) => a * x + b + d[i]), S = som(d.map((v) => v * v)), my = som(Y) / 4;
return net({
title: 'La plus petite somme de carrés', skill: 'Appliquer le principe des moindres carrés',
statement: `On relève ${K}.\n\n${tableau([['$x$', ...X.map((x) => `$${x}$`)], ['$y$', ...Y.map((y) => `$${y}$`)]])}\n\nOn s'intéresse aux droites de coefficient directeur $${a}$. Elles sont toutes parallèles. On admet que, parmi elles, celle qui ajuste le mieux le nuage passe par le point moyen.\n\nPour cette droite, calculer la somme $S$ des carrés des écarts.`, answer: String(S),
hint1: 'Il faut d\'abord l\'équation de cette droite. Quel point connaît-on sur elle ?', hint2: `Le point moyen est $G(2{,}5 ; ${nb(my)})$. Trouve $b$, puis calcule les quatre écarts.`,
solution: `**Point moyen.** $\\bar{x} = \\dfrac{10}{4} = 2{,}5$ et $\\bar{y} = \\dfrac{${som(Y)}}{4} = ${nb(my)}$.\n\n**Droite.** $b = ${nb(my)} - ${a} \\times 2{,}5 = ${b}$, donc $${eq(a, b)}$.\n\n**Écarts.** La droite donne $${X.map((x) => a * x + b).join('\\ ;\\ ')}$. Les écarts sont $${d.join('\\ ;\\ ')}$.\n\n**Somme des carrés.**\n\n$$S = ${d.filter(Boolean).map((v) => `${par(v)}^2`).join(' + ')} = ${S}$$\n\nToute autre droite de coefficient directeur $${a}$ donne une somme plus grande.`,
fautes: [{ a: '0', m: 'La somme des écarts est toujours nulle quand la droite passe par $G$. Ici, on élève chaque écart au carré avant d\'additionner.' }, { a: String(S + 4 * d[0] ** 2), m: 'Tu as fait passer la droite par le premier point du nuage. Elle doit passer par le point moyen.' }, { a: String(som(d.map(Math.abs))), m: 'Tu as additionné les écarts sans leur signe. On demande la somme de leurs carrés.' }, { a: String(b), m: 'C\'est l\'ordonnée à l\'origine de la droite. Il reste à calculer les écarts, puis leurs carrés.' }, { a: rep(R(som(d.map((v) => (v + b - my) ** 2)), 4)), m: 'Tu as pris l\'ordonnée de $G$ pour l\'ordonnée à l\'origine. Écris que $G$ est sur la droite pour trouver $b$.' }, { a: rep(S / 4), m: 'C\'est la moyenne des carrés. On demande leur somme.' }]
});
},
() => {
const [N, p, s, f, m, c, h] = cherche(() => { const N = 1000 * pick([2, 4, 5, 8, 10]), p = rnd(1, 6), s = rnd(40, 49) * 2, f = rnd(2, 9), m = N * p / 100, c = R(m * s / 100), h = R((N - m) * f / 100); return [N, p, s, f, m, c, h]; },
([N, p, s, f, , c, h]) => { const r = 100 * c / (c + h); return Number.isInteger(c) && Number.isInteger(h) && Math.abs(r % 1 - 0.5) > 0.08 && r > 8 && Math.abs(r - 50) > 3 && Math.abs(r - s) > 5 && Math.abs(r - p) > 2 && c !== s && Math.abs(r - 100 * s / (s + f)) > 2 && Math.abs(100 * s / (s + f) - s) > 0.6 && Math.abs(r - 100 * (c + h) / N) > 2; });
const [t, u, g1, g2, al, ref, H] = pick(ALERTES)(nb(N), p, s, f), r = 100 * c / (c + h), bon = Math.round(r);
return net({
title: 'Que valent les alertes ?', skill: 'Passer d\'une fréquence conditionnelle à une autre', statement: `${t}\n\nParmi les ${ref}, quel est le pourcentage de ${g1} ? Arrondir à l'unité.`, answer: String(bon),
hint1: `Reconstitue un tableau croisé avec des effectifs. Le dénominateur sera le nombre total de ${ref}.`, hint2: `Il y a $${nb(m)}$ ${g1} : on compte parmi ce groupe $${nb(c)}$ ${al}. Fais le même calcul pour les $${nb(N - m)}$ ${g2}.`,
solution: `On passe par les effectifs.\n\n${tableau([['', H[2], H[3], 'Total'], [H[0], `$${nb(c)}$`, `$${nb(m - c)}$`, `$${nb(m)}$`], [H[1], `$${nb(h)}$`, `$${nb(N - m - h)}$`, `$${nb(N - m)}$`], ['Total', `$${nb(c + h)}$`, `$${nb(N - c - h)}$`, `$${nb(N)}$`]])}\n\nParmi les ${ref} : $\\dfrac{${nb(c)}}{${nb(c + h)}} \\approx ${nb(R(c / (c + h), 3))}$, soit environ $${bon}\\,\\%$.\n\nLe groupe des ${g2} est très nombreux : même un petit pourcentage y produit beaucoup d'alertes.`,
fautes: [{ a: String(s), m: `Ce pourcentage porte sur les ${g1}. La question porte sur les ${ref} : la population de référence a changé.` }, { a: String(p), m: `C'est la part des ${g1} dans tout l'ensemble. Ici, on ne regarde que les ${ref}.` }, { a: [rep(R(100 * c / N, 4)), rep(R(100 * c / N, 1))], m: `Tu as divisé par l'effectif total. Le dénominateur est le nombre de ${ref}.` }, { a: ar(100 * s / (s + f)), m: 'Tu as comparé les deux pourcentages. Ils portent sur des groupes de tailles très différentes : passe par les effectifs.' }, { a: ar(100 * (c + h) / N), m: `C'est la part des ${ref} dans l'ensemble. Il reste à chercher, dans ce groupe, la part demandée.` }, { a: ar(100 - r), m: `Vérifie le numérateur : combien de ${g1} trouve-t-on parmi les ${ref} ?` }, { a: String(c), m: 'C\'est un effectif. Divise-le par l\'effectif du groupe cité après « Parmi ».' }]
});
}
];
})();
(window.MathsChapitres = window.MathsChapitres || {})["1T6"] = "6dd04a";
