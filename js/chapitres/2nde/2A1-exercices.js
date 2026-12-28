// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/2N1.js, js/familles/2N2.js, js/familles/2N3.js, js/familles/2N4.js, js/familles/2N5.js, js/familles/2A1.js, js/familles/2A2.js, js/familles/2A3.js, js/familles/2G1.js, js/familles/2G2.js, js/familles/2G3.js, js/familles/2S1.js, js/familles/2S2.js, js/familles/2S3.js, js/familles/2S4.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2A1(tier) {
const xq = this._lyX('2A1', tier, [2, 2, 3, 1][tier - 1]);
if (xq) return xq;
const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
if (tier === 1) {
const kind = this.randInt(0, 2);
if (kind <= 1) {
const a = this.randNonZero(-4, 4);
const b = this.randInt(-6, 6);
const c = this.randInt(-9, 9);
const x0 = this.randNonZero(-5, 5);
const f = this.polyX([a, b, c]);
const v = a * x0 * x0 + b * x0 + c;
const e1 = -a * x0 * x0 + b * x0 + c;
const e2 = a * 2 * x0 + b * x0 + c;
const e3 = a * x0 * x0 - b * x0 + c;
return this.makeMcq('2A1', 1, 'Calcul d\'image',
'Calculer l\'image d\'un nombre par une fonction polynôme',
`Soit $f(x) = ${f}$. Quelle est l'image de $${x0}$ par $f$ ?`,
`$f(${x0}) = ${v}$`,
[`$f(${x0}) = ${e1}$`, `$f(${x0}) = ${e2}$`, `$f(${x0}) = ${e3}$`, `$f(${x0}) = ${v + 2}$`, `$f(${x0}) = ${-v}$`],
'Remplace chaque $x$ par la valeur, entre parenthèses si elle est négative.',
`Attention : $${this.paren(x0)}^2 = ${this.paren(x0)} \\times ${this.paren(x0)}$ est positif.`,
`$f(${x0}) = ${this.poly([[a, `\\times ${this.paren(x0)}^2`], [b, `\\times ${this.paren(x0)}`], [c, '']]).replace(/^-\\times/, '-1 \\times').replace(/^\\times /, '')} = ${v}$.`
);
}
const a = this.randNonZero(-4, 4);
const b = this.randInt(-6, 6);
const c = this.randInt(1, 3);
const d = this.randNonZero(-6, 6);
if (a * d === b * c) return this.gen_2A1(1);
let x0 = this.randInt(-5, 5);
while (c * x0 + d === 0) x0 = this.randInt(-5, 5);
const num = a * x0 + b;
const den = c * x0 + d;
const f = `\\dfrac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[c, 'x'], [d, '']])}}`;
const ans = this.frac(num, den);
return this.makeMcq('2A1', 1, 'Calcul d\'image',
'Calculer l\'image d\'un nombre par une fonction rationnelle',
`Soit $f(x) = ${f}$. Quelle est l'image de $${x0}$ par $f$ ?`,
`$f(${x0}) = ${ans}$`,
[`$f(${x0}) = ${this.frac(den, num === 0 ? 7 : num)}$`, `$f(${x0}) = ${this.frac(-num, den)}$`, `$f(${x0}) = ${this.frac(num + 1, den)}$`, `$f(${x0}) = ${this.frac(a * x0 - b, den)}$`],
'Calcule séparément le numérateur et le dénominateur.',
`Numérateur : $${num}$ ; dénominateur : $${den}$.`,
`$f(${x0}) = \\dfrac{${num}}{${den}}${this.frac(num, den) === `${num}` ? '' : ''} = ${ans}$.`.replace(`\\dfrac{${num}}{${den}} = `, (den === 1 || this.gcd(num, den) !== 1 || den < 0) ? `${num} \\div ${this.paren(den)} = ` : `\\dfrac{${num}}{${den}} = `)
);
}
if (tier === 2) {
if (Math.random() < 0.5) {
const a = this.randNonZero(-6, 6);
const b = this.randNonZero(-9, 9);
const y = this.randInt(-12, 12);
const ans = this.frac(y - b, a);
return this.makeMcq('2A1', 2, 'Recherche d\'antécédent',
'Résoudre $f(x) = y$ pour une fonction affine',
`Soit $f(x) = ${this.poly([[a, 'x'], [b, '']])}$. Déterminer l'antécédent de $${y}$ par $f$.`,
`$x = ${ans}$`,
[`$x = ${this.frac(y + b, a)}$`, `$x = ${a * y + b}$`, `$x = ${this.frac(b - y, a)}$`, `$x = ${this.frac(y, a)}$`, `$x = ${this.frac(a, y - b || 1)}$`, `$x = ${y - b}$`],
'Un antécédent de $y$ est un nombre $x$ tel que $f(x) = y$.',
`Résous l'équation $${this.poly([[a, 'x'], [b, '']])} = ${y}$.`,
`$${this._iffChain(`${this.poly([[a, 'x'], [b, '']])} = ${y}`, `${this.coefStr(a, 'x')} = ${y - b}`, `x = ${ans}`)}$.`
);
}
const k = this.randInt(-9, 9);
const caseKind = this.randInt(0, 3);
let y;
let ans;
let sol;
if (caseKind === 0) {
y = k - this.randInt(1, 9);
ans = 'Aucun antécédent';
sol = `$x^2 = ${y - k}$ est impossible car un carré est positif : $${y}$ n'a aucun antécédent.`;
} else if (caseKind === 1) {
y = k;
ans = '$0$ (un seul antécédent)';
sol = `$x^2 = 0 \\iff x = 0$ : un seul antécédent.`;
} else {
const r = this.randInt(1, 9);
y = k + r * r;
ans = `$${-r}$ et $${r}$`;
sol = `$x^2 = ${r * r} \\iff x = -${r}$ ou $x = ${r}$.`;
}
const f = this.poly([[1, 'x^2'], [k, '']]);
const dist = ['Aucun antécédent', '$0$ (un seul antécédent)', `$${Math.abs(y - k) || 2}$ uniquement`, `$${-(Math.abs(y - k) || 2)}$ et $${Math.abs(y - k) || 2}$`, 'Une infinité d\'antécédents'].filter((s) => s !== ans);
return this.makeMcq('2A1', 2, 'Antécédents par une fonction carré',
'Résoudre $f(x) = y$ avec $f(x) = x^2 + k$',
`Soit $f(x) = ${f}$. Quel(s) antécédent(s) le nombre $${y}$ admet-il par $f$ ?`,
ans, dist,
`Résous $${f} = ${y}$, c'est-à-dire $x^2 = ${y - k}$.`,
'Un carré est toujours positif ou nul.',
k === 0 ? sol : `$${f} = ${y} \\iff x^2 = ${y - k}$. ${sol}`
);
}
if (tier === 3) {
const kind = this.randInt(0, 2);
if (kind === 0) {
const a = this.randNonZero(-5, 5);
const b = this.randNonZero(-9, 9);
const n = this.randNonZero(-9, 9);
const v = this.frac(-b, a);
return this.makeMcq('2A1', 3, 'Ensemble de définition (quotient)',
'Exclure les valeurs qui annulent un dénominateur',
`Quel est l'ensemble de définition de la fonction $f(x) = \\dfrac{${n}}{${this.poly([[a, 'x'], [b, '']])}}$ ?`,
`$\\mathbb{R} \\setminus \\left\\{${v}\\right\\}$`,
[`$\\mathbb{R} \\setminus \\left\\{${this.frac(b, a)}\\right\\}$`, '$\\mathbb{R}$', `$${iv(false, v, '+\\infty', false)}$`, `$\\mathbb{R} \\setminus \\left\\{${this.frac(-a, b)}\\right\\}$`],
'On ne peut pas diviser par 0 : on retire de $\\mathbb{R}$ les valeurs qui annulent le dénominateur.',
`Résous $${this.poly([[a, 'x'], [b, '']])} = 0$.`,
`$${this.poly([[a, 'x'], [b, '']])} = 0 \\iff x = ${v}$. Donc $\\mathcal{D}_f = \\mathbb{R} \\setminus \\left\\{${v}\\right\\}$.`
);
}
if (kind === 1) {
const k = this.randInt(1, 9);
const ans = `\\mathbb{R} \\setminus \\{-${k} ; ${k}\\}`;
return this.makeMcq('2A1', 3, 'Ensemble de définition (quotient)',
'Exclure les valeurs qui annulent un dénominateur',
`Quel est l'ensemble de définition de la fonction $f(x) = \\dfrac{1}{x^2 - ${k * k}}$ ?`,
`$${ans}$`,
[`$\\mathbb{R} \\setminus \\{${k}\\}$`, `$\\mathbb{R} \\setminus \\{${k * k}\\}$`, '$\\mathbb{R}$', `$${iv(false, -k, k, false)}$`],
'Le dénominateur ne doit pas être nul.',
`$x^2 - ${k * k} = 0 \\iff x^2 = ${k * k}$.`,
`$x^2 = ${k * k} \\iff x = -${k}$ ou $x = ${k}$. Donc $\\mathcal{D}_f = ${ans}$.`
);
}
let p = this.randInt(-7, 7);
let q = this.randInt(-7, 7);
while (q === p) q = this.randInt(-7, 7);
if (p > q) [p, q] = [q, p];
const ans = `\\mathbb{R} \\setminus \\{${p} ; ${q}\\}`;
const den = `${this._2nd_lin(1, -p)}${this._2nd_lin(1, -q)}`;
return this.makeMcq('2A1', 3, 'Ensemble de définition (quotient)',
'Exclure les valeurs qui annulent un dénominateur',
`Quel est l'ensemble de définition de la fonction $f(x) = \\dfrac{x}{${den}}$ ?`,
`$${ans}$`,
[p + q ? `$\\mathbb{R} \\setminus \\{${-p} ; ${-q}\\}$` : null, '$\\mathbb{R}$', `$\\mathbb{R} \\setminus \\{0\\}$`, `$${iv(false, p, q, false)}$`, p * q ? `$\\mathbb{R} \\setminus \\{0 ; ${p} ; ${q}\\}$` : null],
'Le dénominateur est un produit : il est nul si l\'un des facteurs est nul.',
'Équation produit nul.',
`$${den} = 0 \\iff x = ${p}$ ou $x = ${q}$. Donc $\\mathcal{D}_f = ${ans}$.`
);
}
const a = this.randNonZero(-5, 5);
const b = this.randNonZero(-9, 9);
const inv = Math.random() < 0.4;
const v = this.frac(-b, a);
const ans = a > 0 ? iv(!inv, v, '+\\infty', false) : iv(false, '-\\infty', v, !inv);
const other = a > 0 ? iv(false, '-\\infty', v, !inv) : iv(!inv, v, '+\\infty', false);
const lin = this.poly([[a, 'x'], [b, '']]);
const f = inv ? `\\dfrac{1}{\\sqrt{${lin}}}` : `\\sqrt{${lin}}`;
return this.makeMcq('2A1', 4, 'Ensemble de définition (racine carrée)',
'Résoudre une inéquation pour déterminer un ensemble de définition',
`Quel est l'ensemble de définition de la fonction $f(x) = ${f}$ ?`,
`$${ans}$`,
[`$${other}$`, `$${a > 0 ? iv(inv, v, '+\\infty', false) : iv(false, '-\\infty', v, inv)}$`, `$${a > 0 ? iv(!inv, this.frac(b, a), '+\\infty', false) : iv(false, '-\\infty', this.frac(b, a), !inv)}$`, '$\\mathbb{R}$'],
inv ? 'La racine carrée doit être définie ET non nulle (elle est au dénominateur).' : 'On ne peut prendre la racine carrée que d\'un nombre positif ou nul.',
`Résous $${lin} ${inv ? '>' : '\\ge'} 0$${a < 0 ? ' (attention, on divise par un négatif)' : ''}.`,
`$${lin} ${inv ? '>' : '\\ge'} 0 \\iff x ${a > 0 ? (inv ? '>' : '\\ge') : (inv ? '<' : '\\le')} ${v}$. Donc $\\mathcal{D}_f = ${ans}$.`
);
},
_XFIGANT: 'Saisir le ou les antécédents dans l\'ordre croissant, séparés par un point-virgule (par exemple -2;3), ou le mot « aucun ».',
_XFIGSOL: 'Saisir la ou les solutions dans l\'ordre croissant, séparées par un point-virgule (par exemple -2;3), ou le mot « aucune ».',
_figSlopes(nodes) {
const n = nodes.length;
const sl = [];
const m = [];
for (let i = 0; i < n - 1; i++) sl[i] = (nodes[i + 1].y - nodes[i].y) / (nodes[i + 1].x - nodes[i].x);
m[0] = sl[0];
m[n - 1] = sl[n - 2];
for (let i = 1; i < n - 1; i++) m[i] = sl[i - 1] * sl[i] <= 0 ? 0 : (2 * sl[i - 1] * sl[i]) / (sl[i - 1] + sl[i]);
return m;
},
_figPath(nodes, X, Y) {
const r = (v) => Math.round(v * 100) / 100;
const m = this._figSlopes(nodes);
let d = `M ${r(X(nodes[0].x))} ${r(Y(nodes[0].y))}`;
for (let i = 0; i < nodes.length - 1; i++) {
const h = (nodes[i + 1].x - nodes[i].x) / 3;
d += ` C ${r(X(nodes[i].x + h))} ${r(Y(nodes[i].y + m[i] * h))} ${r(X(nodes[i + 1].x - h))} ${r(Y(nodes[i + 1].y - m[i + 1] * h))} ${r(X(nodes[i + 1].x))} ${r(Y(nodes[i + 1].y))}`;
}
return d;
},
_figAt(nodes, m, i, t) {
const t2 = t * t;
const t3 = t2 * t;
return (2 * t3 - 3 * t2 + 1) * nodes[i].y + (t3 - 2 * t2 + t) * m[i] + (3 * t2 - 2 * t3) * nodes[i + 1].y + (t3 - t2) * m[i + 1];
},
_figDots(nodes, X, Y, color) {
const a = nodes[0];
const b = nodes[nodes.length - 1];
return `<circle cx="${X(a.x)}" cy="${Y(a.y)}" r="3.2" fill="${color}"/><circle cx="${X(b.x)}" cy="${Y(b.y)}" r="3.2" fill="${color}"/>`;
},
_figDom() {
for (;;) {
const a = -this.randInt(3, 6);
const b = this.randInt(3, 6);
if (b - a >= 7 && b - a <= 10) return [a, b];
}
},
_figCurve(xa, xb, tours) {
const n = xb - xa;
const turns = Math.min(tours, Math.floor((n - 4) / 2) + 1);
for (;;) {
const marks = [];
for (let g = 0; g < 60 && marks.length < turns; g++) {
const c = this.randInt(2, n - 2);
if (marks.every((k) => Math.abs(k - c) >= 2)) marks.push(c);
}
if (marks.length < turns) continue;
let up = Math.random() < 0.5;
const ys = [this.randInt(-4, 4)];
let ok = true;
for (let i = 1; i <= n && ok; i++) {
if (marks.includes(i - 1)) up = !up;
const y = ys[i - 1] + (up ? 1 : -1) * this.randChoice([1, 1, 2]);
if (Math.abs(y) > 5) ok = false;
else ys.push(y);
}
if (ok) return ys.map((y, i) => ({ x: xa + i, y }));
}
},
_figNiveaux(nodes) {
const ys = nodes.map((p) => p.y);
const out = [];
for (let k = Math.min(...ys) - 1; k <= Math.max(...ys) + 1; k++) {
if (nodes.some((p, i) => i > 0 && (p.y - k) * (nodes[i - 1].y - k) < 0)) continue;
out.push({ k, sols: nodes.filter((p) => p.y === k).map((p) => p.x) });
}
return out;
},
_figListe(xs) {
const s = xs.map((x) => `$${x}$`);
return s.length < 2 ? s.join('') : `${s.slice(0, -1).join(', ')} et ${s[s.length - 1]}`;
},
_figAns(sols, mot) {
return !sols.length ? mot : sols.length === 1 ? String(sols[0]) : `(${sols.join(';')})`;
},
_figEns(sols) {
return sols.length ? `$\\mathcal{S} = \\{${sols.join(' ; ')}\\}$` : '$\\mathcal{S} = \\varnothing$';
},
_figOne(nodes) {
const ys = nodes.map((p) => p.y);
const xa = nodes[0].x;
const xb = nodes[nodes.length - 1].x;
const label = `Courbe de la fonction f sur l'intervalle [${xa} ; ${xb}], passant par les points ${nodes.map((p) => `(${p.x} ; ${p.y})`).join(', ')}.`;
return this._figPlane({ xmin: xa - 1, xmax: xb + 1, ymin: Math.min(-1, Math.min(...ys) - 1), ymax: Math.max(1, Math.max(...ys) + 1), label },
(X, Y) => `<path d="${this._figPath(nodes, X, Y)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>${this._figDots(nodes, X, Y, '#2563eb')}`);
},
_figTwo(f, g, nameG) {
const ys = [...f, ...g].map((p) => p.y);
const xa = f[0].x;
const xb = f[f.length - 1].x;
let best = 1;
let gap = -1;
f.forEach((p, i) => {
const e = Math.abs(p.y - g[i].y);
if (p.x !== 0 && i > 0 && i < f.length - 1 && e > gap) { gap = e; best = i; }
});
const pts = (c) => c.map((p) => `(${p.x} ; ${p.y})`).join(', ');
const label = `Courbes sur l'intervalle [${xa} ; ${xb}]. La courbe de f passe par les points ${pts(f)}. L'autre courbe passe par les points ${pts(g)}.`;
return this._figPlane({ xmin: xa - 1, xmax: xb + 1, ymin: Math.min(-1, Math.min(...ys) - 1), ymax: Math.max(1, Math.max(...ys) + 1), label },
(X, Y) => {
const up = f[best].y >= g[best].y;
const lab = (c, above, s, fill) => this._figT(X(c[best].x), Y(c[best].y) + (above ? -7 : 16), s, { size: 13, weight: 700, fill });
return `<path d="${this._figPath(g, X, Y)}" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>${this._figDots(g, X, Y, '#dc2626')}`
+ `<path d="${this._figPath(f, X, Y)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>${this._figDots(f, X, Y, '#2563eb')}`
+ lab(f, up, 'C<tspan dy="3" font-size="10">f</tspan>', '#2563eb') + lab(g, !up, nameG, '#dc2626');
});
},
_x2A1pt() {
const x0 = this.randNonZero(-4, 4);
const c = this.randInt(-8, 8);
const a = this.randNonZero(-4, 4);
const y0 = a * x0 * x0 + c;
return this.makeExact('2A1', 2, 'Point d\'une courbe et paramètre',
'Exploiter l\'équation $y = f(x)$ d\'une courbe',
`Soit $f(x) = ax^2 ${this.formatSign(c)}$, où $a$ est un réel. Déterminer $a$ pour que le point $A(${x0} ; ${y0})$ appartienne à la courbe représentative de $f$.`.replace(' + 0$', '$'),
String(a),
'$A$ appartient à la courbe si et seulement si $y_A = f(x_A)$.',
`Écris l'égalité $f(${x0}) = ${y0}$ et résous-la.`,
`$f(${x0}) = a \\times ${this.paren(x0)}^2 ${this.formatSign(c)} = ${this.coefStr(x0 * x0, 'a')} ${this.formatSign(c)}$. L'équation $${this.coefStr(x0 * x0, 'a')} ${this.formatSign(c)} = ${y0}$ donne $${this.coefStr(x0 * x0, 'a')} = ${y0 - c}$, soit $a = ${a}$.`.replace(/ \+ 0/g, ''),
{ instruction: 'Saisir la valeur de $a$.' });
},
_x2A1int() {
const a = this.randNonZero(-5, 5);
let c = this.randNonZero(-5, 5);
while (c === a) c = this.randNonZero(-5, 5);
const X = this.randInt(-5, 5);
const Y = this.randInt(-8, 8);
const b = Y - a * X;
const d = Y - c * X;
return this.makeExact('2A1', 3, 'Intersection de deux courbes',
'Résoudre algébriquement $f(x) = g(x)$',
`Soit $f(x) = ${this.poly([[a, 'x'], [b, '']])}$ et $g(x) = ${this.poly([[c, 'x'], [d, '']])}$. Déterminer les coordonnées du point d'intersection des courbes de $f$ et $g$.`,
`(${X};${Y})`,
'L\'abscisse du point d\'intersection est la solution de $f(x) = g(x)$.',
`Résous $${this.poly([[a, 'x'], [b, '']])} = ${this.poly([[c, 'x'], [d, '']])}$, puis calcule l'ordonnée.`,
`Au point commun, les deux images sont égales : $${this._iffChain(`${this.poly([[a, 'x'], [b, '']])} = ${this.poly([[c, 'x'], [d, '']])}`, `${this.coefStr(a - c, 'x')} = ${d - b}`, `x = ${X}`)}$. Puis $f(${X}) = ${Y}$ (et $g(${X}) = ${Y}$). Le point d'intersection est $(${X} ; ${Y})$.`,
{ instruction: 'Saisir les coordonnées sous la forme (x ; y).' });
},
_x2A1vi() {
const a = this.randNonZero(-6, 6);
const b = this.randNonZero(-12, 12);
const p = this.randNonZero(-9, 9);
const q = this.randInt(-9, 9);
const lin = this.poly([[a, 'x'], [b, '']]);
return this.makeExact('2A1', 3, 'Valeur interdite',
'Déterminer l\'ensemble de définition d\'une fonction rationnelle',
`Soit $f(x) = \\dfrac{${this.poly([[p, 'x'], [q, '']]) || '0'}}{${lin}}$. Quel est le seul réel qui n'a pas d'image par $f$ ?`,
this._xf(-b, a),
'Le seul réel sans image est celui pour lequel le dénominateur vaut 0.',
`Résous l'équation $${lin} = 0$.`,
`$${lin} = 0 \\iff x = ${this.frac(-b, a)}$. Ce réel n'a pas d'image : $\\mathcal{D}_f = \\mathbb{R} \\setminus \\left\\{${this.frac(-b, a)}\\right\\}$.`);
},
_x2A1mod() {
const P = 2 * this.randInt(6, 30);
const h = P / 2;
const x0 = this.randInt(1, h - 1);
const ask = this.randInt(0, 1);
return this.makeExact('2A1', 4, 'Modéliser par une fonction',
'Modéliser une situation par une fonction et son ensemble de définition',
`Un rectangle a un périmètre de $${P}$ cm. On note $x$ la longueur d'un de ses côtés (en cm) et $A(x)$ son aire. On admet que $A(x) = x(${h} - x)$. ${ask === 0 ? `Calculer $A(${x0})$.` : 'L\'ensemble de définition de $A$ est un intervalle $]0 ; b[$. Donner $b$.'}`,
ask === 0 ? String(x0 * (h - x0)) : String(h),
ask === 0 ? 'Remplace $x$ par la valeur donnée.' : 'Les deux côtés du rectangle doivent avoir une longueur strictement positive.',
ask === 0 ? `L'autre côté mesure $${h} - ${x0}$ cm.` : `Le demi-périmètre vaut $${h}$ cm : l'autre côté mesure $${h} - x$.`,
ask === 0 ? `$A(${x0}) = ${x0} \\times (${h} - ${x0}) = ${x0} \\times ${h - x0} = ${x0 * (h - x0)}$ cm².` : `On doit avoir $x > 0$ et $${h} - x > 0$, soit $0 < x < ${h}$. Donc $\\mathcal{D}_A = ]0 ; ${h}[$ et $b = ${h}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2A1gimg() {
const [xa, xb] = this._figDom();
const c = this._figCurve(xa, xb, this.randInt(1, 2));
const nets = c.filter((m) => !c.some((t) => t.x === m.y && t.y === m.x));
const p = this.randChoice(nets.length ? nets : c);
const form = this.randInt(0, 1);
return this.makeExact('2A1', 1, 'Lire une image sur une courbe',
'Lire graphiquement l\'image d\'un nombre',
`La courbe ci-dessous représente une fonction $f$ définie sur $[${xa} ; ${xb}]$.\n${this._figOne(c)}${form ? `Lire graphiquement la valeur de $f(${p.x})$.` : `Par lecture graphique, déterminer l'image de $${p.x}$ par $f$.`}`,
String(p.y),
'L\'image d\'un nombre se lit sur l\'axe des ordonnées : on part de l\'abscisse donnée, on rejoint la courbe, puis on lit l\'ordonnée du point obtenu.',
`Place-toi en $x = ${p.x}$ sur l'axe des abscisses et rejoins verticalement la courbe.`,
`Le point de la courbe d'abscisse $${p.x}$ a pour ordonnée $${p.y}$ : $f(${p.x}) = ${p.y}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_x2A1gant(tier) {
let c;
let lv;
let xa;
let xb;
for (;;) {
[xa, xb] = this._figDom();
c = this._figCurve(xa, xb, this.randInt(1, tier === 1 ? 2 : 3));
const nv = this._figNiveaux(c);
const pool = tier === 1 ? nv.filter((l) => l.sols.length === 1 && !c.some((t) => t.x === l.k && t.y === l.sols[0])) : Math.random() < 0.15 ? nv.filter((l) => !l.sols.length) : nv.filter((l) => l.sols.length);
if (pool.length) { lv = this.randChoice(pool); break; }
}
const { k, sols } = lv;
return this.makeExact('2A1', tier, tier === 1 ? 'Lire un antécédent sur une courbe' : 'Lire des antécédents sur une courbe',
'Lire graphiquement les antécédents d\'un nombre',
`La courbe ci-dessous représente une fonction $f$ définie sur $[${xa} ; ${xb}]$.\n${this._figOne(c)}Par lecture graphique, déterminer ${tier === 1 ? `l'unique antécédent de $${k}$` : `tous les antécédents de $${k}$`} par $f$.`,
this._figAns(sols, 'aucun'),
'Les antécédents d\'un nombre sont les abscisses des points de la courbe ayant ce nombre pour ordonnée.',
`Imagine la droite horizontale d'équation $y = ${k}$ : où rencontre-t-elle la courbe ?`,
!sols.length ? `La droite d'équation $y = ${k}$ ne rencontre pas la courbe : $${k}$ n'a aucun antécédent par $f$.`
: sols.length === 1 ? `La droite d'équation $y = ${k}$ rencontre la courbe en un seul point, d'abscisse $${sols[0]}$ : $${k}$ a un unique antécédent par $f$, le nombre $${sols[0]}$.`
: `La droite d'équation $y = ${k}$ rencontre la courbe en ${sols.length} points, d'abscisses ${this._figListe(sols)} : les antécédents de $${k}$ par $f$ sont ${this._figListe(sols)}.`,
{ instruction: tier === 1 ? 'Saisir un nombre entier.' : this._XFIGANT });
},
_x2A1gres(tier) {
let c;
let lv;
let xa;
let xb;
for (;;) {
[xa, xb] = this._figDom();
c = this._figCurve(xa, xb, this.randInt(2, 3));
const nv = this._figNiveaux(c);
const pool = Math.random() < 0.12 ? nv.filter((l) => !l.sols.length) : nv.filter((l) => l.sols.length >= 2);
if (pool.length) { lv = this.randChoice(pool); break; }
}
const { k, sols } = lv;
const count = this.randInt(0, 2) === 2;
const inter = sols.length ? `La droite d'équation $y = ${k}$ rencontre la courbe en ${sols.length === 1 ? 'un seul point, d\'abscisse' : `${sols.length} points, d'abscisses`} ${this._figListe(sols)}` : `La droite d'équation $y = ${k}$ ne rencontre pas la courbe`;
return this.makeExact('2A1', tier, 'Résoudre graphiquement une équation $f(x) = k$',
'Résoudre graphiquement une équation $f(x) = k$',
`La courbe ci-dessous représente une fonction $f$ définie sur $[${xa} ; ${xb}]$.\n${this._figOne(c)}${count ? `Combien de solutions l'équation $f(x) = ${k}$ admet-elle sur $[${xa} ; ${xb}]$ ?` : `Résoudre graphiquement l'équation $f(x) = ${k}$ sur $[${xa} ; ${xb}]$.`}`,
count ? String(sols.length) : this._figAns(sols, 'aucune'),
`Les solutions de $f(x) = ${k}$ sont les abscisses des points de la courbe d'ordonnée $${k}$.`,
`Imagine la droite horizontale d'équation $y = ${k}$ : où rencontre-t-elle la courbe ?`,
count ? `${inter} : l'équation ${sols.length ? `admet $${sols.length}$ solution${sols.length > 1 ? 's' : ''}` : 'n\'admet aucune solution'}.` : `${inter} : ${this._figEns(sols)}.`,
{ instruction: count ? 'Saisir un nombre entier.' : this._XFIGSOL });
},
_x2A1gfg(tier) {
for (let essai = 0; essai < 3000; essai++) {
const [xa, xb] = this._figDom();
const n = xb - xa;
const line = tier < 4 || Math.random() < 0.3;
let g;
let gExpr = '';
if (line) {
const m = this.randChoice([-1, 1]);
const p = this.randInt(-2, 2);
g = Array.from({ length: n + 1 }, (_, i) => ({ x: xa + i, y: m * (xa + i) + p }));
gExpr = this.poly([[m, 'x'], [p, '']]);
} else {
g = this._figCurve(xa, xb, this.randInt(1, 2));
}
const nb = tier < 4 ? this.randChoice([1, 2, 2, 3]) : this.randChoice([0, 1, 2, 2, 3, 3]);
const zeros = [];
for (let t = 0; t < 80 && zeros.length < nb; t++) {
const c = this.randInt(1, n - 1);
if (zeros.every((z) => Math.abs(z - c) >= 2)) zeros.push(c);
}
if (zeros.length < nb) continue;
zeros.sort((a, b) => a - b);
let sgn = Math.random() < 0.5 ? 1 : -1;
const d = [];
for (let i = 0; i <= n; i++) {
if (zeros.includes(i)) {
d.push(0);
if (Math.random() < 0.85) sgn = -sgn;
} else {
const near = zeros.some((z) => Math.abs(z - i) === 1);
d.push(sgn * this.randChoice(near ? [1, 2] : [1, 2, 3]));
}
}
const f = g.map((p, i) => ({ x: p.x, y: p.y + d[i] }));
if (![...f, ...g].every((p) => Math.abs(p.y) <= 6)) continue;
if (f.some((p, i) => i > 0 && (p.y === f[i - 1].y || Math.abs(p.y - f[i - 1].y) > 3))) continue;
const mf = this._figSlopes(f);
const mg = this._figSlopes(g);
let ok = true;
for (let i = 0; i < n && ok; i++) {
const s = Math.sign(d[i]) || Math.sign(d[i + 1]);
const seuil = d[i] && d[i + 1] ? 0.25 : 0.02;
for (let t = 1; t < 10 && ok; t++) {
if ((this._figAt(f, mf, i, t / 10) - this._figAt(g, mg, i, t / 10)) * s <= seuil) ok = false;
}
}
if (!ok) continue;
const sols = zeros.map((z) => f[z].x);
const count = tier === 4 && this.randInt(0, 3) === 0;
const obj = line ? 'la droite $d$' : '$\\mathcal{C}_g$';
const inter = sols.length ? `$\\mathcal{C}_f$ et ${obj} se rencontrent en ${sols.length === 1 ? 'un seul point, d\'abscisse' : `${sols.length} points, d'abscisses`} ${this._figListe(sols)}` : `$\\mathcal{C}_f$ et ${obj} ne se rencontrent pas`;
const eq = line ? `f(x) = ${gExpr}` : 'f(x) = g(x)';
return this.makeExact('2A1', tier, 'Résoudre graphiquement $f(x) = g(x)$',
'Résoudre graphiquement une équation $f(x) = g(x)$',
`${line ? `On a tracé ci-dessous la courbe $\\mathcal{C}_f$ d'une fonction $f$ définie sur $[${xa} ; ${xb}]$ et la droite $d$ d'équation $y = ${gExpr}$.` : `Les courbes $\\mathcal{C}_f$ et $\\mathcal{C}_g$ ci-dessous représentent deux fonctions $f$ et $g$ définies sur $[${xa} ; ${xb}]$.`}\n${this._figTwo(f, g, line ? 'd' : 'C<tspan dy="3" font-size="10">g</tspan>')}${count ? `Combien de solutions l'équation $${eq}$ admet-elle sur $[${xa} ; ${xb}]$ ?` : `Résoudre graphiquement l'équation $${eq}$ sur $[${xa} ; ${xb}]$.`}`,
count ? String(sols.length) : this._figAns(sols, 'aucune'),
`Les solutions de $${eq}$ sont les abscisses des points d'intersection de $\\mathcal{C}_f$ et de ${obj}.`,
'Repère les points où les deux tracés se rencontrent, puis lis leur abscisse sur l\'axe horizontal.',
count ? `${inter} : l'équation ${sols.length ? `admet $${sols.length}$ solution${sols.length > 1 ? 's' : ''}` : 'n\'admet aucune solution'}.` : `${inter} : ${this._figEns(sols)}.`,
{ instruction: count ? 'Saisir un nombre entier.' : this._XFIGSOL });
}
return this._x2A1gres(tier);
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2A1': { 1: ['_x2A1gimg', '_x2A1gant'], 2: ['_x2A1pt', '_x2A1gant'], 3: ['_x2A1int', '_x2A1vi', '_x2A1gres', '_x2A1gfg'], 4: ['_x2A1mod', '_x2A1gfg'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const essais = (...s) => Array.from({ length: 121 }, (_, i) => i / 2 - 30).concat(s);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2A1() {
const forme = rnd(1, 3);
if (forme === 1) {
const r = rnd(1, 6), s = r + 2 * rnd(1, 3), b = (s * s - r * r) / 2, c = r * r + b;
return {
type: 'equivalence', sujet: 'chercher des antécédents', intro: `Soit $f(x) = x^2 + ${b}$. ${nom()} cherche les antécédents de $${c}$.`, fausse: 2, v: { xs: essais(r, -r, s, -s) },
lignes: [`$x^2 + ${b} = ${c}$`, `$x^2 = ${c} + ${b}$`, `$x^2 = ${s * s}$`, `$x = ${s}$ ou $x = -${s}$`],
pourquoi: `Pour isoler $x^2$, on **soustrait** $${b}$ des deux membres.`,
correction: `$x^2 = ${c} - ${b} = ${r * r}$, donc $x = ${r}$ ou $x = -${r}$.`,
demande: `Quel est l'antécédent positif de $${c}$ ?`, reponse: r, cible: String(r),
indice: 'Calcule l\'image des nombres trouvés à la dernière ligne.', indice2: 'Quelle opération fait disparaître le terme constant du membre de gauche ?'
};
}
const r = rnd(2, 9), b = rnd(1, 9), c = r * r + b;
if (forme === 2) {
return {
type: 'equivalence', sujet: 'chercher des antécédents', intro: `Soit $f(x) = x^2 + ${b}$. ${nom()} cherche les antécédents de $${c}$.`, fausse: 4, v: { xs: essais(r, -r) },
lignes: [`$x^2 + ${b} = ${c}$`, `$x^2 - ${r * r} = 0$`, `$(x - ${r})(x + ${r}) = 0$`, `$x = ${r}$`],
pourquoi: 'Un produit est nul dès que l\'un **ou** l\'autre de ses facteurs est nul : il y a deux solutions.',
correction: `$x = ${r}$ ou $x = -${r}$ : $${c}$ a deux antécédents.`,
demande: `Quel antécédent de $${c}$ manque-t-il ?`, reponse: -r, cible: String(-r),
indice: 'Combien de nombres annulent chaque ligne ?', indice2: 'Chaque facteur donne sa propre solution.'
};
}
return {
type: 'equivalence', sujet: 'chercher des antécédents', intro: `Soit $f(x) = x^2 + ${b}$. ${nom()} cherche les antécédents de $${c}$.`, fausse: 3, v: { xs: essais(r, -r) },
lignes: [`$x^2 + ${b} = ${c}$`, `$x^2 = ${r * r}$`, `$x = \\sqrt{${r * r}}$`, `$x = ${r}$`],
pourquoi: `Deux nombres ont pour carré $${r * r}$ : $${r}$ et son opposé $-${r}$.`,
correction: `$x = ${r}$ ou $x = -${r}$ : $${c}$ a deux antécédents.`,
demande: `Quel antécédent de $${c}$ manque-t-il ?`, reponse: -r, cible: String(-r),
indice: 'Calcule $f$ pour des nombres négatifs aussi.', indice2: 'Combien de fois une droite horizontale coupe-t-elle la parabole ?'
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
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const par = G.atelier.par;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const liste = G.atelier.liste;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const fig = G.atelierFigures.fig;
const ligne = G.atelierFigures.ligne;
const rect = G.atelierFigures.rect;
const cercle = G.atelierFigures.cercle;
const repere = G.atelierFigures.repere;
const va = Math.abs;
const lis = (n) => {
const a = n[0].x, y = n.map((p) => p.y), p = y.slice(1).map((v, i) => v - y[i]), m = y.map((_, i) => (i === 0 ? p[0] : i === p.length ? p[i - 1] : p[i - 1] * p[i] <= 0 ? 0 : 2 * p[i - 1] * p[i] / (p[i - 1] + p[i])));
return (x) => { const i = Math.min(p.length - 1, Math.max(0, Math.floor(x - a))), t = x - a - i, u = 1 - t; return y[i] * (1 + 2 * t) * u * u + m[i] * t * u * u + y[i + 1] * t * t * (3 - 2 * t) - m[i + 1] * t * t * u; };
};
const pts = (n) => liste(n.map((p) => `(${txt(p.x)} ; ${txt(p.y)})`));
const anneau = (x, y) => cercle(x, y, 4.2, { fond: C.fond, f: 1, c: C.bleu, w: 2 });
const courbe = (n, o = {}) => {
const y = n.map((p) => p.y), [d, f] = [n[0], n[n.length - 1]], v = o.vide || [];
return repere({
x: [d.x - 1, f.x + 1], y: [Math.min(-1, Math.min(...y) - 1), Math.max(1, Math.max(...y) + 1)], pasX: 1, pasY: 1, courbes: [{ f: lis(n), nom: 'f', de: d.x, a: f.x }],
points: [d, f].filter((p, i) => !v[i]).map((p) => [p.x, p.y, '', C.bleu]),
plus: ({ X, Y }) => (o.k === undefined ? '' : L(X(d.x - 1), Y(o.k), X(f.x + 1), Y(o.k), { c: C.rouge, d: '6 4', w: 1.8 })) + [d, f].filter((p, i) => v[i]).map((p) => anneau(X(p.x), Y(p.y))).join(''),
dit: `Courbe de la fonction f, passant par les points ${pts(n)}.${o.vide ? ` Extrémité gauche : ${v[0] ? 'rond vide' : 'point plein'}. Extrémité droite : ${v[1] ? 'rond vide' : 'point plein'}.` : ''}${o.k === undefined ? '' : ` La droite d'équation y = ${txt(o.k)} est en pointillés.`}`
});
};
const aere = (y, l) => { const h = Math.max(1, Math.max(...y) + 1) - Math.min(-1, Math.min(...y) - 1); return h <= 9 || h * 290 / (l + 2) <= 270; };
const nouvelle = (tours) => cherche(() => {
const a = rnd(-6, -3), L = rnd(7, 9), y = [rnd(-4, 4)], T = melange(Array.from({ length: L - 3 }, (_, i) => i + 2)).slice(0, tours); let s = pick([-1, 1]);
for (let i = 1; i <= L; i++) { if (T.includes(i - 1)) s = -s; y.push(y[i - 1] + s * pick([1, 1, 2])); }
return Object.assign(y.map((v, i) => ({ x: a + i, y: v })), { T });
}, (n) => n.length - 1 + n[0].x >= 3 && n.every((p) => va(p.y) <= 5) && aere(n.map((p) => p.y), n.length - 1) && n.T.every((t, i) => n.T.every((u, j) => i === j || va(t - u) > 1)));
const niveaux = (n) => { const y = n.map((p) => p.y), out = []; for (let k = Math.min(...y); k <= Math.max(...y); k++) if (!n.some((p, i) => i && (p.y - k) * (n[i - 1].y - k) < 0)) out.push({ k, sols: n.filter((p) => p.y === k).map((p) => p.x) }); return out; };
const en = (n, x) => { const p = n.find((q) => q.x === x); return p && p.y; };
const OPS = ['<', '\\leqslant', '>', '\\geqslant'], INV = { '<': '>', '>': '<', '\\leqslant': '\\geqslant', '\\geqslant': '\\leqslant' };
const resoudre = (n, op) => {
const bas = op === '<' || op[1] === 'l', large = op.length > 1, out = []; let cur = null;
for (let i = 0; i < n.length - 1; i++) {
const s = n[i].e + n[i + 1].e, ok = bas ? s < 0 : s > 0;
if (ok && !cur) cur = [large || n[i].e !== 0, n[i].x];
if (ok) { cur[2] = n[i + 1].x; cur[3] = large || n[i + 1].e !== 0; } else if (cur) { out.push(cur); cur = null; }
}
return cur ? [...out, cur] : out;
};
const ivs = (l) => l.map(([g, a, b, d]) => `${g ? '[' : ']'}${a};${b}${d ? ']' : '['}`).join('U');
const ivt = (l) => l.map(([g, a, b, d]) => `${g ? '[' : ']'}${a} ; ${b}${d ? ']' : '['}`).join(' \\cup ');
const crochets = (l) => { const k = 2 * l.length, bon = ivs(l), out = []; for (let m = 0; m < 1 << k; m++) { const t = ivs(l.map(([, a, b], i) => [m >> (2 * i) & 1, a, b, m >> (2 * i + 1) & 1])); if (t !== bon) out.push(t); } return out; };
const UNION = '\n\n*Écrire un intervalle, ou une réunion avec la lettre U : par exemple [-6 ; -2[ U ]1 ; 7].*';
const distincts = (...l) => new Set(l).size === l.length;
const sansFigure = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const lus = (q, re = /passant par les points ([^"]*)/) => { const m = q.statement.match(re); return m ? [...m[1].matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((p) => ({ x: +p[1], y: +p[2] })) : []; };
const coefs = (s) => { const c = [0, 0, 0]; for (const m of s.replace(/\s/g, '').matchAll(/([+-]?\d*)(x\^2|x)?/g)) if (m[0]) c[m[2] ? (m[2] === 'x' ? 1 : 2) : 0] += /\d/.test(m[1]) ? +m[1] : m[1] === '-' ? -1 : 1; return c; };
const partielles = (S) => (S.length < 2 ? [] : S.map(String).concat(S.length > 2 ? S.map((_, i) => S.filter((_, j) => j !== i).join(';')) : []));
const SENS = 'On part de l\'axe des abscisses, on rejoint la courbe, puis on lit l\'ordonnée.';
const connues = (q, o) => {
const S = sansFigure(q.statement), F = (n, d = 1) => o.fraction(n, d), Q = !!q.options;
switch (q.title) {
case 'Calcul d\'image': {
const x = +S.match(/image de \$(-?\d+)\$/)[1], R = S.match(/dfrac\{([^{}]*)\}\{([^{}]*)\}/), V = (n, d = 1) => (Q ? `$f(${x}) = ${F(n, d)}$` : F(n, d));
if (R) {
const [b, a] = coefs(R[1]), [d, c] = coefs(R[2]), N = a * x + b, D = c * x + d;
return [
...(b && D ? [{ a: V(a * x - b, D), m: 'Le dénominateur semble juste. Vérifie le signe du deuxième terme du numérateur.' }] : []),
...(N ? [{ a: V(D, N), m: 'Tu as échangé le numérateur et le dénominateur.' }, { a: V(-N, D), m: 'La taille est bonne, pas le signe. Un quotient est positif si ses deux termes ont le même signe, négatif sinon.' }] : [{ a: V(D), m: 'Calcule d\'abord le numérateur seul, puis divise par le dénominateur.' }]),
...(D - 2 * c * x ? [{ a: V(N, D - 2 * c * x), m: 'Vérifie le dénominateur : as-tu gardé le signe du nombre remplacé ?' }] : []),
...(Q ? [{ a: /./, m: 'Calcule le numérateur, puis le dénominateur, chacun à part. La division vient en dernier.' }] : [])
];
}
const [c, b, a] = coefs(S.match(/f\(x\) = ([^$]*)\$/)[1]), f = (u, v) => a * u + b * v + c;
return [
{ a: V(f(-x * x, x)), m: x < 0 ? `Un carré est toujours positif : $(${x})^2$, c'est $${x}$ multiplié par lui-même. As-tu mis les parenthèses ?` : 'Vérifie le signe du premier terme : on calcule d\'abord le carré, puis on multiplie par le coefficient.' },
{ a: V(f(2 * x, x)), m: 'Élever au carré, ce n\'est pas multiplier par $2$ : $x^2 = x \\times x$.' },
...(b ? [{ a: V(f(x * x, -x)), m: 'Vérifie le signe du terme en $x$ : on multiplie son coefficient par le nombre, avec les deux signes.' }] : []),
...(va(a) > 1 ? [{ a: V(a * a * x * x + b * x + c), m: 'Seul $x$ est au carré, pas son coefficient : on calcule d\'abord le carré, puis le produit.' }] : []),
...(c && !Q ? [{ a: V(f(x * x, x) - c), m: 'Il manque le terme constant, celui qui est écrit sans $x$.' }] : []),
...(Q ? [{ a: /./, m: 'Calcule les termes un par un, avec leur signe : d\'abord le carré, puis les produits, enfin la somme.' }] : [])
];
}
case 'Lire une image sur une courbe': {
const P = lus(q), x = +S.match(/f\((-?\d+)\)|image de \$(-?\d+)\$/).slice(1).find((t) => t !== undefined);
const E = P.filter((p) => p.y === x).map((p) => String(p.x));
return [
...(E.length ? [{ a: E, m: `Tu as lu dans l'autre sens, un antécédent de $${x}$. ${SENS}` }] : []),
{ a: String(x), m: 'C\'est le nombre de départ, lu sur l\'axe des abscisses. Son image se lit sur l\'autre axe.' }
];
}
case 'Lire un antécédent sur une courbe': case 'Lire des antécédents sur une courbe': {
const P = lus(q), k = +S.match(/antécédents? de \$(-?\d+)\$/)[1], A = P.filter((p) => p.y === k).map((p) => p.x), i = en(P, k);
return [
...partielles(A).map((a) => ({ a, m: 'Ce que tu as lu est juste. Suis la droite horizontale sur toute sa longueur : rencontre-t-elle la courbe ailleurs ?' })),
...(i === undefined ? [] : [{ a: String(i), m: `Tu as lu l'image de $${k}$. Un antécédent se cherche dans l'autre sens : on part de $${k}$ sur l'axe des ordonnées.` }]),
{ a: String(k), m: 'C\'est l\'ordonnée de départ. Un antécédent se lit sur l\'axe des abscisses.' },
...(A.length ? [{ a: ['aucun', 'aucune'], m: `Place une règle à la hauteur $${k}$, parallèle à l'axe des abscisses : elle rencontre la courbe.` }] : [])
];
}
case 'Résoudre graphiquement une équation $f(x) = k$': {
const P = lus(q), k = +S.match(/f\(x\) = (-?\d+)/)[1], A = P.filter((p) => p.y === k).map((p) => p.x), i = en(P, k);
if (/Combien/.test(S)) return [];
return [
...partielles(A).map((a) => ({ a, m: 'Ce que tu as lu est juste. Suis la droite horizontale sur toute sa longueur : rencontre-t-elle la courbe ailleurs ?' })),
...(i === undefined ? [] : [{ a: String(i), m: `Tu as lu $f(${k})$, l'image de $${k}$. Ici, on cherche les nombres dont l'image est $${k}$.` }]),
{ a: String(k), m: 'C\'est la hauteur de la droite horizontale. Les solutions se lisent sur l\'axe des abscisses.' },
...(A.length ? [{ a: ['aucune', 'aucun'], m: `Place une règle à la hauteur $${k}$, parallèle à l'axe des abscisses : elle rencontre la courbe.` }] : [])
];
}
case 'Résoudre graphiquement $f(x) = g(x)$': {
const f = lus(q, /courbe de f passe par les points ([^"]*?)\. L'autre/), g = lus(q, /L'autre courbe passe par les points ([^"]*)/), I = f.filter((p, i) => g[i] && g[i].y === p.y), A = I.map((p) => p.x);
if (/Combien/.test(S)) return [];
return [
...partielles(A).map((a) => ({ a, m: 'Ce que tu as lu est juste. Parcours les deux tracés de gauche à droite : se rencontrent-ils ailleurs ?' })),
...(I.some((p) => !A.includes(p.y)) ? [{ a: [I.map((p) => p.y).join(';'), I.map((p) => p.y).sort((u, v) => u - v).join(';')], m: 'Ce sont les ordonnées des points communs. Les solutions d\'une équation d\'inconnue $x$ sont des abscisses.' }] : []),
...(I.length ? [{ a: ['aucune', 'aucun'], m: 'Regarde de nouveau les deux tracés : ils ont au moins un point commun.' }] : [])
];
}
case 'Recherche d\'antécédent': {
const [b, a] = coefs(S.match(/f\(x\) = ([^$]*)\$/)[1]), y = +S.match(/antécédent de \$(-?\d+)\$/)[1], V = (n, d = 1) => (Q ? `$x = ${F(n, d)}$` : F(n, d));
return [
{ a: V(a * y + b), m: `Ce nombre est $f(${y})$, l'image de $${y}$. On cherche le nombre $x$ dont l'image est $${y}$ : c'est une équation.` },
{ a: V(y + b, a), m: 'Pour isoler le terme en $x$, on enlève le terme constant des deux côtés. Vérifie le signe de ce passage.' },
...(va(a) > 1 ? [{ a: V(y - b), m: `Tu as trouvé la valeur de $${a}x$. Il reste une division pour obtenir $x$.` }] : []),
{ a: V(y, a), m: 'As-tu tenu compte du terme constant ? On s\'en occupe avant de diviser.' },
{ a: V(b - y, a), m: 'La taille est bonne, pas le signe. Remplace $x$ par ta réponse dans la formule pour contrôler.' },
...(y - b ? [{ a: V(a, y - b), m: 'Le quotient est à l\'envers : on divise par le coefficient de $x$.' }] : []),
...(Q ? [{ a: /./, m: 'Remplace $x$ par ce nombre dans la formule : tu ne trouves pas la valeur voulue.' }] : [])
];
}
case 'Antécédents par une fonction carré': {
const [k] = coefs(S.match(/f\(x\) = ([^$]*)\$/)[1]), y = +S.match(/le nombre \$(-?\d+)\$/)[1], d = y - k;
return [
{ a: 'Aucun antécédent', m: d ? 'Isole $x^2$ : le nombre obtenu est positif. Existe-t-il un nombre qui a ce carré ?' : 'Isole $x^2$ : existe-t-il un nombre dont le carré vaut $0$ ?' },
{ a: /infinité/, m: 'Un même carré ne peut venir que de deux nombres opposés, au plus.' },
{ a: /un seul/, m: `Calcule $f(0)$ et compare avec $${y}$ : ce n'est pas le même nombre.` },
{ a: /uniquement/, m: 'Remplace $x$ par ce nombre dans la formule pour contrôler, et pense aussi aux nombres négatifs.' },
{ a: / et /, m: d < 0 ? 'Isole $x^2$ : un carré peut-il être négatif ?' : 'Élève ces nombres au carré, puis compare avec la valeur de $x^2$ que tu dois obtenir.' }
];
}
case 'Point d\'une courbe et paramètre': {
const [, x, y] = S.match(/A\((-?\d+) ; (-?\d+)\)/).map(Number), m = S.match(/ax\^2(?: ([+-]) (\d+))?/), c = m[1] ? +(m[1] + m[2]) : 0;
return [
...(va(x) > 1 ? [{ a: F(y - c), m: `C'est la valeur de $${x * x}a$. Il reste une division pour obtenir $a$.` }, { a: F(y - c, x), m: 'As-tu élevé l\'abscisse au carré ? Dans la formule, c\'est $x^2$ qui multiplie $a$.' }] : [{ a: F(c - y), m: 'Le carré d\'un nombre négatif est positif. Écris de nouveau l\'équation.' }]),
...(c ? [{ a: F(y + c, x * x), m: 'Pour isoler le terme en $a$, on enlève le terme constant des deux côtés. Vérifie le signe.' }, { a: F(y, x * x), m: 'As-tu tenu compte du terme constant de la formule ?' }] : []),
...(va(x) > 2 ? [{ a: F(y - c, 2 * x), m: 'Élever au carré, ce n\'est pas multiplier par $2$.' }] : []),
];
}
case 'Corriger l\'erreur : chercher des antécédents': {
const c = +S.match(/antécédents de \$(-?\d+)\$/)[1], r = +S.match(/x = (-?\d+)\$(?!\s*\n*\*\*Ligne)/)[1];
return /manque/.test(S)
? [{ a: String(r), m: 'C\'est l\'antécédent déjà trouvé dans ce travail. L\'autre a le même carré.' }, { a: String(r * r), m: 'C\'est la valeur de $x^2$. On cherche un nombre $x$.' }, { a: String(c), m: 'C\'est le nombre dont on cherche les antécédents.' }]
: [{ a: String(r), m: 'C\'est la valeur trouvée dans ce travail, qui contient une erreur. Remplace $x$ par ce nombre dans la formule.' }, { a: String(c), m: 'C\'est le nombre dont on cherche les antécédents.' }];
}
case 'Trouver l\'erreur : chercher des antécédents':
return [{ a: ['1', '2', '3', '4'], m: 'Deux lignes qui se suivent doivent avoir les mêmes solutions. Compare chaque ligne à la précédente, sans te fier à la fin.' }];
case 'Ensemble de définition (quotient)': {
const den = S.match(/dfrac\{[^{}]*\}\{([^$]*)\}\$/)[1], val = (t) => { const f = [...den.matchAll(/\(([^()]*)\)/g)].map((m) => m[1]); return (f.length ? f : [den]).reduce((p, u) => { const [c, b, a] = coefs(u); return p * (a * t * t + b * t + c); }, f.length && /^x/.test(den) ? t : 1); };
return q.options.filter((t) => t !== q.options[q.correctIndex]).map((a) => {
if (/^\$\\mathbb\{R\}\$$/.test(a)) return { a, m: 'Le dénominateur s\'annule pour au moins une valeur de $x$ : cette valeur n\'a pas d\'image.' };
if (!/setminus/.test(a)) return { a, m: 'On ne retire que les valeurs qui annulent le dénominateur. Tous les autres réels ont une image.' };
const v = [...a.replace(/.*setminus/, '').matchAll(/(-?)(?:\\frac\{(\d+)\}\{(\d+)\}|(\d+))/g)].map((m) => ({ t: m[0], x: (m[1] ? -1 : 1) * (m[4] === undefined ? m[2] / m[3] : +m[4]) })), faux = v.find((u) => va(val(u.x)) > 1e-9);
if (!faux) return { a, m: 'Tu as bien trouvé une valeur interdite. Cherche toutes les solutions de l\'équation « dénominateur égal à $0$ ».' };
return { a, m: faux.x === 0 ? 'Remplace $x$ par $0$ : le dénominateur ne s\'annule pas. Le nombre $0$ a donc une image.' : `Remplace $x$ par $${faux.t}$ dans le dénominateur : tu ne trouves pas $0$. Ce nombre a donc une image.` };
});
}
case 'Valeur interdite': {
const R = S.match(/dfrac\{([^{}]*)\}\{([^{}]*)\}/), [m, p] = coefs(R[1]), [b, a] = coefs(R[2]);
return [
{ a: F(-m, p), m: 'Ce nombre annule le numérateur : son image est $0$, elle existe. Regarde plutôt le dénominateur.' },
{ a: F(b, a), m: 'La taille est bonne, pas le signe. Remplace $x$ par ta réponse dans le dénominateur : trouves-tu $0$ ?' },
{ a: [F(-a, b), F(a, b)], m: 'Le quotient est à l\'envers : pour isoler $x$, on divise par son coefficient.' },
...(va(a) > 1 ? [{ a: F(-b), m: `C'est la valeur de $${a}x$. Il reste une division pour obtenir $x$.` }] : []),
{ a: '0', m: 'C\'est le dénominateur, et non $x$, qui ne doit pas valoir $0$.' }
];
}
case 'Intersection de deux courbes': {
const [[b, a], [d, c]] = [...S.matchAll(/[fg]\(x\) = ([^$]*)\$/g)].map((m) => coefs(m[1])), x = (d - b) / (a - c), y = a * x + b, u = (d + b) / (a - c), v = d - b, X = (s) => o.decimal(s);
return [
{ a: X(x), m: 'C\'est l\'abscisse du point. On demande ses deux coordonnées : calcule aussi l\'image de ce nombre.' },
...(Number.isInteger(u) && u !== x && a * u + b !== y ? [{ a: `(${X(u)};${X(a * u + b)})`, m: 'Vérifie les signes en rassemblant les termes constants : ce qui est ajouté d\'un côté se soustrait des deux côtés.' }] : []),
...(v !== x && a * v + b !== y ? [{ a: `(${X(v)};${X(a * v + b)})`, m: 'As-tu divisé par le coefficient de $x$ avant de calculer l\'ordonnée ?' }] : [])
];
}
case 'Ensemble de définition (racine carrée)': {
const inv = /dfrac/.test(S), [b, a] = coefs(S.match(/sqrt\{([^{}]*)\}/)[1]), k = !inv;
const iv = (droite, c, n, d) => (Q ? (droite ? `$${c ? '[' : ']'}${F(n, d)} ; +\\infty[$` : `$]-\\infty ; ${F(n, d)}${c ? ']' : '['}$`) : droite ? `${c ? '[' : ']'}${F(n, d)};+∞[` : `]-∞;${F(n, d)}${c ? ']' : '['}`), D = a > 0;
return [
{ a: iv(D, !k, -b, a), m: inv ? 'La borne est bonne. Peut-on diviser par $\\sqrt{0}$ ? Choisis le crochet d\'après la réponse.' : 'La borne est bonne. La racine carrée de $0$ existe-t-elle ? Choisis le crochet d\'après la réponse.' },
{ a: [iv(!D, k, -b, a), iv(!D, !k, -b, a)], m: `Choisis un nombre de ton intervalle et remplace : sous la racine, tu obtiens un nombre négatif.${a < 0 ? ' On divise ici par un nombre négatif : que devient le sens de l\'inégalité ?' : ''}` },
{ a: [true, false].flatMap((u) => [true, false].map((w) => iv(u, w, b, a))), m: 'Vérifie la borne : si tu remplaces $x$ par ce nombre sous la racine, tu dois trouver $0$.' },
{ a: Q ? '$\\mathbb{R}$' : ['R', 'ℝ', ']-∞;+∞['], m: 'Sous la racine, certaines valeurs de $x$ donnent un nombre négatif : elles n\'ont pas d\'image.' }
];
}
case 'Modéliser par une fonction': {
const P = +S.match(/périmètre de \$(\d+)\$/)[1], h = P / 2, m = S.match(/Calculer \$A\((\d+)\)/);
if (!m) return [{ a: String(P), m: 'C\'est le périmètre. Un côté et son voisin mesurent ensemble la moitié du périmètre.' }, { a: F(h, 2), m: 'C\'est le côté du carré qui a ce périmètre. Un côté du rectangle peut être plus long.' }, { a: String(h - 1), m: 'La longueur $x$ n\'est pas forcément un nombre entier.' }];
const x = +m[1];
return [
{ a: String(h - x), m: 'C\'est la longueur de l\'autre côté. L\'aire est le produit des deux côtés.' },
...(x > 1 ? [{ a: String(x * h - x), m: 'Regarde les parenthèses : $x$ multiplie toute la différence, pas seulement le premier terme.' }] : []),
{ a: String(x * (P - x)), m: 'Tu as utilisé le périmètre entier. Relis la formule donnée pour $A(x)$.' }
];
}
case 'Calcul d\'image par une fonction':
return [{ a: '$5$', m: 'Vérifie le terme $-4x$ : le produit de deux nombres négatifs est positif.' }, { a: '$-3$', m: 'Un carré est positif : $(-2)^2 = 4$. Calcule-le avant de multiplier par $3$.' }, { a: /./, m: 'Calcule les trois termes un par un : $3 \\times (-2)^2$, puis $-4 \\times (-2)$, puis $1$.' }];
case 'Détermination des antécédents':
return [{ a: 'Seulement $2$', m: 'Pense aux nombres négatifs : eux aussi ont un carré positif.' }, { a: '$\\sqrt{6}$', m: 'On cherche $x$ tel que $x^2 + 1 = 5$ : on enlève $1$ des deux côtés, on ne l\'ajoute pas.' }, { a: 'Aucun antécédent', m: 'Isole $x^2$ : le nombre obtenu est positif, il est donc le carré d\'un nombre.' }];
case 'Ensemble de définition avec radical et quotient':
return [{ a: /^\[3 ; \+/, m: 'Tu as pensé à la racine carrée. Regarde aussi le dénominateur : pour quelle valeur s\'annule-t-il ?' }, { a: /^\]3/, m: 'Pour $x = 3$, on calcule $\\sqrt{0}$, qui existe, et le dénominateur n\'est pas nul.' }, { a: /^\[0/, m: 'C\'est $x - 3$, et non $x$, qui est sous la racine carrée.' }];
case 'Appartenance d\'un point à une courbe':
return [{ a: /-2 ; -2/, m: 'Calcule $f(-2)$ avec des parenthèses : $(-2)^2 - 3 \\times (-2)$. Attention au signe du produit.' }, { a: /3 ; 9/, m: 'Calcule $f(3)$ en entier : as-tu soustrait $3 \\times 3$ ?' }, { a: /1 ; 2/, m: 'Calcule $f(1) = 1^2 - 3 \\times 1$ et compare avec l\'ordonnée de ce point.' }];
default: return [];
}
};
const tri = (l, bon) => {
const v = new Set([String(bon)]), neuf = (t) => !v.has(t) && v.add(t);
return l.map((f) => ({ m: f.m, a: Array.isArray(f.a) ? f.a.filter(neuf) : typeof f.a === 'string' && !neuf(f.a) ? [] : f.a })).filter((f) => f.a.length !== 0);
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_2A1(q, o) { return tri(connues(q, o), q.options ? '' : q.answer); },
familles_2A1() {
return {
1: [
() => {
const [a, b] = cherche(() => [rnd(-9, 9), rnd(-9, 9)], ([x, y]) => va(x) !== va(y)), v = rnd(0, 5);
const t = [`$f(${a}) = ${b}$`, `$${a}$ est un antécédent de $${b}$ par $f$`, `l'image de $${a}$ par $f$ est $${b}$`, `$${b}$ est l'image de $${a}$ par $f$`, `$${b}$ a pour antécédent $${a}$ par $f$`, `l'équation $f(x) = ${b}$ a pour solution $${a}$`][v];
return exo({
title: 'Une phrase, un point de la courbe', skill: 'Passer du vocabulaire des fonctions aux coordonnées d\'un point',
statement: `On sait que ${t}.\n\nQuel point de la courbe de $f$ cette information donne-t-elle ? Écrire ses coordonnées, par exemple (6 ; -8).`, answer: `(${a};${b})`,
hint1: 'Un point de la courbe a pour coordonnées un nombre, puis l\'image de ce nombre.', hint2: 'Dans cette information, lequel des deux nombres est l\'image de l\'autre ?',
solution: `L'information s'écrit $f(${a}) = ${b}$ : le nombre $${a}$ est l'antécédent, et $${b}$ est l'image.\n\nL'abscisse est l'antécédent, l'ordonnée est l'image : la courbe passe par le point $(${a} ; ${b})$.`,
fautes: [{ a: `(${b};${a})`, m: `Ce point voudrait dire que $f(${b}) = ${a}$. L'antécédent vient en premier, c'est l'abscisse ; l'image vient en second.` }]
});
},
() => {
const n = cherche(() => nouvelle(rnd(1, 2)), (c) => { const y = c.map((p) => p.y), u = c[0], v = c[c.length - 1]; return u.x !== Math.min(...y) && v.x !== Math.max(...y) && u.x !== Math.min(u.y, v.y) && u.y !== v.y; }), [d, f] = [n[0], n[n.length - 1]], vide = pick([[0, 1], [1, 0], [0, 0], [1, 1], [0, 1], [1, 0]]), D = [[!vide[0], d.x, f.x, !vide[1]]], y = n.map((p) => p.y), [m, M] = [Math.min(...y), Math.max(...y)];
return exo({
title: 'Ensemble de définition lu sur une courbe', skill: 'Lire graphiquement un ensemble de définition',
statement: `Voici la courbe complète d'une fonction $f$. Un point plein appartient à la courbe ; un rond vide n'en fait pas partie.${courbe(n, { vide })}Quel est l'ensemble de définition de $f$ ?\n\n*Écrire un intervalle, par exemple ]-8 ; 7].*`, answer: ivs(D), answerType: 'intervalle',
hint1: 'L\'ensemble de définition est formé des nombres qui ont une image. Sur quel axe se lisent-ils ?', hint2: 'Lis l\'abscisse de chaque extrémité. Un point plein donne un crochet fermé, un rond vide un crochet ouvert.',
solution: `On lit les abscisses des extrémités : $${d.x}$ à gauche et $${f.x}$ à droite.\n\nÀ gauche, ${vide[0] ? 'le rond est vide' : 'le point est plein'} : $${d.x}$ ${vide[0] ? 'n\'a pas' : 'a une'} ${vide[0] ? 'd\'image' : 'image'}. À droite, ${vide[1] ? 'le rond est vide' : 'le point est plein'} : $${f.x}$ ${vide[1] ? 'n\'a pas d\'image' : 'a une image'}.\n\nDonc $\\mathcal{D}_f = ${ivt(D)}$.`,
fautes: [{ a: crochets(D), m: 'Les deux nombres sont bien lus. Regarde de nouveau chaque extrémité : point plein ou rond vide ?' },
{ a: [ivs([[1, m, M, 1]]), ...crochets([[1, m, M, 1]])], m: 'Tu as lu les valeurs la plus basse et la plus haute, sur l\'axe des ordonnées. Les nombres de départ sont sur l\'axe des abscisses.' },
{ a: [ivs([[1, Math.min(d.y, f.y), Math.max(d.y, f.y), 1]])], m: 'Tu as lu les ordonnées des extrémités. L\'ensemble de définition se lit sur l\'axe des abscisses.' }].slice(0, m === Math.min(d.y, f.y) && M === Math.max(d.y, f.y) ? 2 : 3)
});
},
() => {
const a = rnd(-4, -1), X = [0, 1, 2, 3, 4, 5].map((i) => a + i);
const [Y, k, ant] = cherche(() => [melange([0, ...melange([-9, -8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5)]), Math.random() < 0.5 ? 0 : pick(X), Math.random() < 0.6], ([y, c]) => { const i = X.indexOf(c), j = y.indexOf(c); return j >= 0 && i !== j && va(y[i]) !== va(X[j]) && y[i] !== c; });
const im = Y[X.indexOf(k)], an = X[Y.indexOf(k)], bon = ant ? an : im, autre = ant ? im : an;
const demande = ant ? pick([`quel nombre est un antécédent de $${k}$`, `quel nombre est solution de l'équation $f(x) = ${k}$`]) : pick([`quelle est l'image de $${k}$`, `combien vaut $f(${k})$`]);
return exo({
title: 'Un tableau de valeurs, deux lectures', skill: 'Lire une image ou un antécédent dans un tableau',
statement: `Voici un tableau de valeurs d'une fonction $f$.${tableau([['$x$', ...X.map((x) => `$${x}$`)], ['$f(x)$', ...Y.map((y) => `$${y}$`)]])}D'après ce tableau, ${demande} ?`.replace(/ \?$/, '\u202f?'), answer: String(bon),
hint1: 'La première ligne contient les nombres de départ, la deuxième leurs images.', hint2: ant ? `Cherche $${k}$ dans la ligne des images.` : `Cherche $${k}$ dans la ligne des $x$.`,
solution: ant ? `On cherche $${k}$ dans la ligne des images. Au-dessus, on lit $x = ${an}$ : $f(${an}) = ${k}$, donc $${an}$ est un antécédent de $${k}$.\n\nÀ ne pas confondre avec $f(${k}) = ${im}$, l'image de $${k}$.` : `On cherche $${k}$ dans la ligne des $x$. En dessous, on lit son image : $f(${k}) = ${im}$.\n\nÀ ne pas confondre avec $f(${an}) = ${k}$, qui dit que $${an}$ est un antécédent de $${k}$.`,
fautes: [{ a: String(autre), m: ant ? `Tu as lu l'image de $${k}$. Ici, $${k}$ est le résultat : cherche-le dans la deuxième ligne.` : `Tu as lu un antécédent de $${k}$. Ici, $${k}$ est le nombre de départ : cherche-le dans la première ligne.` }, { a: String(k), m: 'C\'est le nombre donné dans la question. Lis celui qui lui correspond dans l\'autre ligne.' }]
});
},
() => {
const N = (n) => Array.from({ length: n + 1 }, (_, i) => i / n), s = pick([-1, 1]), p = Math.random(), t = Math.random();
const OUI = [
['Une vague qui avance vers la droite.', N(40).map((u) => [8 + 100 * u, 40 + s * 24 * Math.sin((5 + 2 * p) * u + t)])],
['Un arc en forme de pont ou de cuvette.', N(40).map((u) => [8 + 100 * u, 40 + s * (26 - 104 * (u - 0.5) ** 2) * (0.7 + 0.3 * p)])],
['Une ligne brisée qui avance toujours vers la droite.', [[8, 40 + 20 * s], [34 + 12 * p, 40 - 22 * s], [66 + 10 * t, 40 + 8 * s], [108, 40 - 14 * s]]],
['Une pente raide, puis presque plate, vers la droite.', N(40).map((u) => [8 + 100 * u, 40 + s * (28 - 58 * (1 - Math.exp(-(3 + 2 * p) * u)))])]
], NON = [
['Un ovale fermé.', N(40).map((u) => [58 + (34 + 12 * p) * Math.cos(2 * Math.PI * u), 40 + (20 + 8 * t) * Math.sin(2 * Math.PI * u)])],
['Un arc couché, ouvert sur le côté.', N(40).map((u) => [58 + s * (40 - 320 * (u - 0.5) ** 2) * (0.75 + 0.25 * p), 10 + 60 * u])],
['Une vague dressée, qui monte en allant à gauche puis à droite.', N(40).map((u) => [58 + s * (24 + 12 * p) * Math.sin(5.5 * u + 0.4 + t / 2), 74 - 68 * u])],
['Une ligne brisée qui revient en arrière.', [[14, 40 + 26 * s], [88 + 10 * p, 40 + 12 * s], [30 + 12 * t, 40 - 8 * s], [104, 40 - 26 * s]]],
['Un tracé qui fait une boucle.', N(60).map((u) => [14 + 90 * u + 42 * Math.sin(2 * Math.PI * u), 46 + s * 26 * Math.cos(2 * Math.PI * u)])]
];
const un = Math.random() < 0.5, [bons, faux] = un ? [OUI, NON] : [NON, OUI], b = pick(bons), Q = melange([b, ...melange(faux).slice(0, 3)]), n = Q.indexOf(b) + 1;
const trace = ([, P], x, y, k) => L(x, y + 40, x + 118, y + 40, { c: C.gris, w: 1 }) + L(x + 20, y, x + 20, y + 80, { c: C.gris, w: 1 }) + ligne(P.map(([u, v]) => [u + x, v + y]), { c: C.bleu, w: 2.6 }) + (k ? T(x + 59, y + 100, k, { t: 16, g: 700 }) : '');
return exo({
title: 'Courbe d\'une fonction, ou simple tracé ?', skill: 'Savoir qu\'un nombre a une seule image',
statement: `Voici quatre tracés dans un repère.${fig(`Quatre tracés numérotés. ${Q.map(([d], i) => `Tracé ${i + 1} : ${d}`).join(' ')}`, Q.map((c, i) => trace(c, i % 2 ? 150 : 0, i > 1 ? 122 : 0, i + 1)).join(''))}${un ? 'Un seul peut être la courbe d\'une fonction. Lequel ?' : 'Trois d\'entre eux peuvent être la courbe d\'une fonction. Lequel **ne peut pas** l\'être ?'}\n\n*Écrire son numéro.*`, answer: String(n),
hint1: 'Une fonction donne une seule image à chaque nombre. Que veut dire « une seule image » sur un dessin ?', hint2: 'Fais glisser une règle verticale de gauche à droite. En combien de points coupe-t-elle chaque tracé ?',
solution: `C'est le tracé $${n}$ :${fig(`Le tracé cherché. ${b[0]}`, trace(b, 0, 0))}${un ? 'Toute droite verticale le coupe en un point au plus : chaque nombre a au plus une image.\n\nLes trois autres sont coupés en plusieurs points par certaines droites verticales.' : 'Certaines droites verticales le coupent en plusieurs points : une même abscisse aurait plusieurs images.\n\nLes trois autres sont coupés en un point au plus par toute droite verticale.'}`,
fautes: [{ a: ['1', '2', '3', '4'].filter((t) => +t !== n), m: un ? 'Place une règle verticale à plusieurs endroits de ce tracé : à certains, elle le coupe en plusieurs points. Une même abscisse aurait plusieurs images.' : 'Fais glisser une règle verticale sur ce tracé : elle le coupe toujours en un point au plus. Chaque nombre a donc au plus une image.' }]
});
},
() => {
const n = cherche(() => nouvelle(rnd(1, 2)), (c) => { const z = c.filter((p) => p.y === 0), k = niveaux(c).find((l) => l.k === 0); return k && z.length === 1 && [-1, 1].reduce((r, d) => r * (en(c, z[0].x + d) || 0), 1) < 0 && en(c, 0) && va(z[0].x) !== va(en(c, 0)); });
const z = n.find((p) => p.y === 0).x, i = en(n, 0), v = rnd(0, 5), im = v < 3;
const t = [`Combien vaut $f(0)$ ?`, `Quelle est l'image de $0$ par $f$ ?`, 'Quelle est l\'ordonnée du point où la courbe coupe l\'axe des ordonnées ?', 'Quelle est la solution de l\'équation $f(x) = 0$ ?', 'Quel est l\'antécédent de $0$ par $f$ ?', 'Quelle est l\'abscisse du point où la courbe coupe l\'axe des abscisses ?'][v];
return exo({
title: 'Zéro au départ, ou zéro à l\'arrivée', skill: 'Distinguer l\'image de zéro et ses antécédents',
statement: `Voici la courbe d'une fonction $f$.${courbe(n)}${t}`, answer: String(im ? i : z),
hint1: 'Le nombre $0$ est-il ici une abscisse, c\'est-à-dire un nombre de départ, ou une ordonnée, c\'est-à-dire une image ?', hint2: im ? 'Ici, l\'abscisse vaut $0$ : regarde où la courbe traverse l\'axe des ordonnées.' : 'Ici, l\'ordonnée vaut $0$ : regarde où la courbe traverse l\'axe des abscisses.',
solution: `La courbe coupe l'axe des ordonnées au point $(0 ; ${i})$ : $f(0) = ${i}$.\n\nElle coupe l'axe des abscisses au point $(${z} ; 0)$ : $f(${z}) = 0$, donc $${z}$ est l'antécédent de $0$.\n\nLa réponse est $${im ? i : z}$.`,
fautes: [{ a: String(im ? z : i), m: im ? 'Tu as lu l\'autre point, celui où la courbe coupe l\'axe des abscisses : là, c\'est l\'image qui vaut $0$.' : 'Tu as lu l\'autre point, celui où la courbe coupe l\'axe des ordonnées : là, c\'est $x$ qui vaut $0$.' }, { a: '0', m: 'Zéro est l\'une des deux coordonnées du point. On demande l\'autre.' }]
});
}
],
2: [
() => {
const [n, k, op, R] = cherche(() => { const c = nouvelle(rnd(1, 2)), l = pick(niveaux(c)); return [c, l && l.k, pick(OPS), l]; }, ([c, , o, l]) => l && l.k && l.sols.length && l.sols.every((s) => { const i = c.findIndex((p) => p.x === s); return i > 0 && i < c.length - 1 && (c[i - 1].y - l.k) * (c[i + 1].y - l.k) < 0; }) && resoudre(c.map((p) => ({ x: p.x, e: p.y - l.k })), o).length === 1);
const E = n.map((p) => ({ x: p.x, e: p.y - k })), D = resoudre(E, op), bas = op === '<' || op[1] === 'l', y = n.map((p) => p.y), m = Math.min(...y), M = Math.max(...y), [, a, b] = D[0], contr = resoudre(E, INV[op]);
const bord = bas ? [m, k] : [k, M];
return exo({
title: 'Inéquation lue sur une courbe', skill: 'Résoudre graphiquement une inéquation',
statement: `Voici la courbe d'une fonction $f$ définie sur $[${n[0].x} ; ${n[n.length - 1].x}]$, et la droite d'équation $y = ${k}$ en pointillés.${courbe(n, { k })}Résoudre graphiquement l'inéquation $f(x) ${op} ${k}$.\n\n*Écrire un intervalle, par exemple ]-8 ; 7].*`, answer: ivs(D), answerType: 'intervalle',
hint1: `Quels points de la courbe ont une ordonnée ${{ '<': 'plus petite que', '>': 'plus grande que', '\\leqslant': 'inférieure ou égale à', '\\geqslant': 'supérieure ou égale à' }[op]} $${k}$ ?`, hint2: `Repère la partie de la courbe située ${bas ? 'sous' : 'au-dessus de'} la droite, puis lis les abscisses où elle commence et où elle finit.`,
solution: `On garde la partie de la courbe située ${bas ? 'sous' : 'au-dessus de'} la droite${op.length > 1 ? ', points communs compris' : ''}. Ses points ont une abscisse comprise entre $${a}$ et $${b}$.\n\n${R.sols.map((s) => `$f(${s}) = ${k}$ : le nombre $${s}$ est ${op.length > 1 ? 'solution' : 'exclu'}.`).join(' ')}\n\nDonc $\\mathcal{S} = ${ivt(D)}$.`,
fautes: [{ a: crochets(D), m: 'Les bornes sont bien lues. Vérifie les crochets : l\'inégalité est-elle stricte ? Et l\'extrémité de la courbe, si elle sert de borne, a-t-elle une image qui convient ?' },
{ a: [ivs(contr), ...crochets(contr)], m: `Tu as gardé les points situés ${bas ? 'au-dessus de' : 'sous'} la droite. Relis le sens de l'inégalité.` },
{ a: [ivs([[1, ...bord, 1]]), ...crochets([[1, ...bord, 1]])].filter((t) => bord[0] !== a || bord[1] !== b), m: 'Tu as donné un intervalle lu sur l\'axe des ordonnées. Les solutions sont des valeurs de $x$ : elles se lisent sur l\'axe des abscisses.' },
{ a: R.sols.join(';'), m: `Pour cette valeur, ou ces valeurs, la courbe est à la hauteur $${k}$ : c'est l'équation $f(x) = ${k}$. Une inéquation demande toute une partie de la courbe.` }]
});
},
() => {
const quot = Math.random() < 0.4; let f, F, X, piege;
if (quot) {
const p = rnd(-4, 4, [0]), k = pick([6, 8, 12, -6, -8, -12]); f = (x) => k / (x - p); F = `\\dfrac{${k}}{${poly([1, -p])}}`;
X = melange([-6, -4, -3, -2, -1, 1, 2, 3, 4, 6].filter((d) => k % d === 0).map((d) => p + d)).slice(0, 4);
piege = [{ t: `$(${p} ; 0)$`, v: false, p: `Pour $x = ${p}$, le dénominateur vaut $0$ : $${p}$ n'a pas d'image.` }];
} else {
const [a, b, c] = cherche(() => [pick([1, 1, 2, -1]), rnd(-4, 4), rnd(-6, 6)], ([, u, v]) => u && v); f = (x) => a * x * x + b * x + c; F = poly([a, b, c]);
X = [...melange([-3, -2, -1]).slice(0, 2), ...melange([0, 1, 2, 3]).slice(0, 2)]; piege = [];
piege.sq = (x) => a * (x < 0 ? -x * x : 2 * x) + b * x + c;
}
const nVrai = rnd(1, 3), vus = new Set(piege.map((u) => u.t));
const P = X.map((x, i) => {
const y = f(x); if (i < nVrai) return { t: `$(${x} ; ${y})$`, v: true, p: `$f(${x}) = ${y}$ : le point est sur la courbe.` };
const g = [y !== x && f(y) !== x ? [y, x] : null, !quot && piege.sq(x) !== y ? [x, piege.sq(x)] : null, y ? [x, -y] : null, [x, y + pick([-1, 1])]].filter(Boolean), [u, w] = Number.isInteger(f(g[0][0])) && (i % 2 || quot) ? g[0] : g[1] || g[0];
return { t: `$(${u} ; ${w})$`, v: false, p: `$f(${u}) = ${f(u)}$, et non $${w}$ : le point n'est pas sur la courbe.` };
}).concat(piege).filter((u, i, l) => (piege.includes(u) || !vus.has(u.t)) && vus.add(u.t));
return multi({
titre: 'Points à tester sur une courbe', competence: 'Savoir si un point appartient à une courbe',
sujet: `Soit $f(x) = ${F}$${quot ? '' : ', définie sur $\\mathbb{R}$'}. On donne les coordonnées de plusieurs points.`, question: 'Quels points sont sur la courbe de $f$ ?', propositions: melange(P),
indice: 'Un point est sur la courbe si son ordonnée est l\'image de son abscisse.', indice2: `Commence par le premier point : calcule l'image de son abscisse${quot ? ', si elle existe' : ''}, puis compare avec son ordonnée.`
});
},
() => {
const { x, y, l, v, pas, fautes, s0 } = cherche(() => {
const v = rnd(0, 2), p = rnd(2, 6), r = rnd(2, 9), x = rnd(-5, 5, [0]); let l, y, fautes, pas, s0;
if (v === 0) {
const a = x + p; y = a * a - r; l = [`a = x + ${p}`, 'b = a**2', `return b - ${r}`]; pas = `$a = ${x} + ${p} = ${a}$, puis $b = ${par(a)}^2 = ${a * a}$, enfin $${a * a} - ${r} = ${y}$.`;
fautes = [[2 * a - r, 'En Python, a**2 est le carré de a, pas son double.'], [a * a, 'C\'est la valeur de b. Le programme renvoie le résultat de la dernière ligne.'], [x * x + p - r, 'C\'est toute la valeur de a qui est élevée au carré, pas seulement x.'], [x + p * p - r, 'La première ligne se termine avant le carré : calcule a, puis élève a au carré.']];
} else if (v === 1) {
const m = rnd(2, 4); y = x * x - m * x + r; l = ['a = x**2', `b = ${m}*x`, `return a - b + ${r}`]; pas = `$a = ${par(x)}^2 = ${x * x}$ et $b = ${m} \\times ${par(x)} = ${m * x}$. Puis $${x * x} - ${par(m * x)} + ${r} = ${y}$.`;
fautes = [[-x * x - m * x + r, 'Vérifie la valeur de a : le carré d\'un nombre est toujours positif.', x < 0], [x * x + m * x + r, 'Vérifie la soustraction de b, avec son signe.'], [2 * x - m * x + r, 'En Python, x**2 est le carré de x, pas son double.'], [x * x - m * x - r, 'Relis la dernière ligne : on soustrait b, puis on ajoute la constante.']];
} else {
const s = rnd(-2, 2), m = rnd(2, 5); s0 = s; const un = m * x + r, de = x * x - r; y = x < s ? un : de; l = [`if x < ${s}:`, `    return ${m}*x + ${r}`, 'else:', `    return x**2 - ${r}`];
pas = x < s ? `$${x} < ${s}$ : la condition est vraie. Le programme renvoie $${m} \\times ${par(x)} + ${r} = ${y}$.` : `$${x} < ${s}$ est faux : le programme passe à « else ». Il renvoie $${par(x)}^2 - ${r} = ${y}$.`;
fautes = [[x < s ? de : un, `Compare de nouveau $${x}$ et $${s}$ : tu n'as pas suivi la bonne branche du programme.`], [x < s ? m * x - r : -x * x - r, x < s ? 'Vérifie le signe de la constante ajoutée.' : 'Vérifie le carré : un carré n\'est jamais négatif.', x < s || x < 0], [2 * x - r, 'En Python, x**2 est le carré de x, pas son double.', x >= s]];
}
return { x, y, l, v, pas, s0, fautes: fautes.filter((t) => t[2] !== false) };
}, (t) => distincts(t.y, ...t.fautes.map((u) => u[0])) && (t.v < 2 || (t.y !== t.x && t.y !== t.s0)));
return exo({
title: 'Fonction écrite en Python', skill: 'Lire une fonction Python et calculer une image',
statement: `On définit une fonction $f$ avec Python.${programme(['def f(x):', ...l.map((t) => `    ${t}`)], 'python')}Que renvoie l'appel \`f(${x})\` ?`, answer: String(y),
hint1: `Remplace x par $${x}$, puis suis les lignes l'une après l'autre.`, hint2: v < 2 ? 'Note la valeur de a, puis celle de b, avant de passer à la dernière ligne.' : `La condition « x < ${s0} » est-elle vraie pour ce nombre ?`,
solution: `${pas}\n\nL'appel renvoie $${y}$ : c'est l'image de $${x}$ par $f$.`,
fautes: fautes.map(([a, m]) => ({ a: String(a), m }))
});
}
],
3: [
() => {
const [p, q, s, m, c, A, B] = cherche(() => { const u = rnd(-3, 1), v = u + rnd(2, 4); return [u, v, pick([-1, 1]), pick([-1, 0, 1, 1, -1]), rnd(-3, 3), u - rnd(1, 2), v + rnd(1, 2)]; }, ([u, v, e, a, b, d, f]) => { const y = []; for (let x = d; x <= f; x++) { const g = a * x + b; y.push(g, g + e * (x - u) * (x - v)); } return d <= -1 && f >= 1 && (a || b) && aere(y, f - d); });
const g = (x) => m * x + c, f = (x) => g(x) + s * (x - p) * (x - q), op = pick(OPS), X = Array.from({ length: B - A + 1 }, (_, i) => A + i), E = X.map((x) => ({ x, e: f(x) - g(x) })), D = resoudre(E, op), Z = resoudre(E, INV[op]), bas = op === '<' || op[1] === 'l', Y = X.flatMap((x) => [f(x), g(x)]);
const points = (h) => liste(X.map((x) => `(${txt(x)} ; ${txt(h(x))})`)), O = [g(p), g(q)].sort((u, v) => u - v);
return exo({
title: 'Position de deux courbes', skill: 'Comparer graphiquement deux fonctions',
statement: `Voici les courbes de deux fonctions $f$ et $g$ définies sur $[${A} ; ${B}]$.${repere({ x: [A - 1, B + 1], y: [Math.min(-1, ...Y) - 1, Math.max(1, ...Y) + 1], pasX: 1, pasY: 1, courbes: [{ f, nom: 'f', de: A, a: B }, { f: g, nom: 'g', de: A, a: B, c: C.rouge, d: '7 4' }], points: [A, B].flatMap((x) => [[x, f(x), '', C.bleu], [x, g(x), '', C.rouge]]), dit: `Deux courbes. Courbe de f, en trait plein, passant par les points ${points(f)}. Courbe de g, une droite en pointillés, passant par les points ${points(g)}.` })}Résoudre graphiquement l'inéquation $f(x) ${op} g(x)$.${UNION}`, answer: ivs(D), answerType: 'intervalle',
hint1: `Où la courbe de $f$ est-elle ${bas ? 'sous' : 'au-dessus de'} celle de $g$ ?`, hint2: 'Lis d\'abord les abscisses des deux points communs. Elles partagent l\'axe des abscisses en trois parties : teste chacune.',
solution: `Les deux courbes se coupent aux points d'abscisses $${p}$ et $${q}$.\n\nLa courbe de $f$ est ${bas ? 'sous' : 'au-dessus de'} celle de $g$ ${D.length === 1 ? 'entre ces deux abscisses' : `avant $${p}$, puis après $${q}$`}. ${op.length > 1 ? 'L\'inégalité est large : les points communs conviennent.' : 'L\'inégalité est stricte : les points communs ne conviennent pas.'}\n\nDonc $\\mathcal{S} = ${ivt(D)}$.`,
fautes: [{ a: crochets(D), m: 'Les bornes sont bien lues. Vérifie chaque crochet : l\'inégalité est-elle stricte ? Les extrémités des courbes, quand elles servent de bornes, conviennent-elles ?' },
{ a: [ivs(Z), ...crochets(Z)], m: `Tu as pris les abscisses pour lesquelles la courbe de $f$ est ${bas ? 'au-dessus de' : 'sous'} celle de $g$. Relis le sens de l'inégalité.` },
{ a: `${p};${q}`, m: 'Ce sont les solutions de $f(x) = g(x)$. Une inéquation demande une ou plusieurs parties de l\'axe des abscisses.' },
...(D.length > 1 ? [{ a: D.flatMap((d) => [ivs([d]), ...crochets([d])]), m: 'Cette partie convient. Parcours les courbes jusqu\'au bout : la situation se reproduit-elle ailleurs ?' }] : []),
...(O[0] !== O[1] && ![...D, ...Z].some(([, u, v]) => u === O[0] && v === O[1]) ? [{ a: [ivs([[1, ...O, 1]]), ...crochets([[1, ...O, 1]])], m: 'Tu as lu les ordonnées des points communs. Les solutions sont des valeurs de $x$, donc des abscisses.' }] : [])]
});
},
() => {
const a = rnd(-9, 9, [0]), k = pick([1, 1, 2, 3]), u = poly([k, -k * a]), w = poly([-k, k * a]).replace(/^-(\d*x) \+ (\d+)$/, '$2 - $1'), z = poly([k, k * a]), B = [];
B.push(
[`]${a} ; +\\infty[`, `\\dfrac{1}{\\sqrt{${u}}}`, `La racine doit exister et ne pas être nulle : $${u} > 0$, soit $x > ${a}$.`],
[`[${a} ; +\\infty[`, `\\sqrt{${u}}`, `Le nombre sous la racine doit être positif ou nul : $${u} \\geqslant 0$, soit $x \\geqslant ${a}$.`],
[`\\mathbb{R} \\setminus \\{${a}\\}`, `\\dfrac{1}{${u}}`, `Le dénominateur ne doit pas être nul : $${u} \\neq 0$, soit $x \\neq ${a}$.`],
[`]-\\infty ; ${a}]`, `\\sqrt{${w}}`, `Le nombre sous la racine doit être positif ou nul : $${w} \\geqslant 0$, soit $x \\leqslant ${a}$.`],
[`]-\\infty ; ${a}[`, `\\dfrac{1}{\\sqrt{${w}}}`, `La racine doit exister et ne pas être nulle : $${w} > 0$, soit $x < ${a}$.`]);
const i = rnd(0, 4), M = (j) => (j === 2 ? 'Avec cette formule, un seul nombre est écarté : celui qui annule le dénominateur. Est-ce le cas dans l\'ensemble demandé ?'
: `Calcule sous la racine pour $x = ${a}$, puis pour un nombre un peu plus grand et un nombre un peu plus petit. Lesquels ont une image ? Compare avec l'ensemble demandé.`);
const S = [[`$f(x) = ${B[i][1].replace(i < 3 ? u : w, i < 3 ? z : poly([k, -k * a]))}$`, i < 3 ? `Remplace $x$ par $${a}$ dans cette formule : ${i === 2 ? 'le dénominateur' : 'le nombre sous la racine'} devrait alors valoir $0$. Est-ce le cas ?` : 'Calcule sous la racine pour un nombre plus petit que la borne : le résultat doit être positif.']];
const autres = [0, 1, 2, 3, 4].filter((j) => j !== i).map((j) => [`$f(x) = ${B[j][1]}$`, M(j)]);
return qcm({
title: 'Retrouver la formule d\'après l\'ensemble de définition', skill: 'Relier une formule à son ensemble de définition',
statement: `Une fonction $f$ a pour ensemble de définition $${B[i][0]}$. Quelle peut être sa formule ?`, bon: `$f(x) = ${B[i][1]}$`, faux: melange(S.concat(autres)),
hint1: `Le nombre $${a}$ a-t-il une image ? Et les nombres plus grands ? Et les plus petits ?`, hint2: 'Une racine carrée impose un signe. Un dénominateur interdit une valeur.',
solution: `${B[i][2]}\n\nC'est bien l'ensemble demandé. La formule est $f(x) = ${B[i][1]}$.`
});
},
() => {
const [quoi, t0, N, y0, inc, pas, u, sup, inf, unite] = pick([
['la hauteur d\'eau, en mètres, à l\'entrée d\'un port', rnd(1, 3), 12, () => rnd(1, 2), [0.5, 1, 1.5], 1, 'hauteur', 'la hauteur d\'eau est-elle d\'au moins', 'la hauteur d\'eau est-elle inférieure à', 'm'],
['la température, en °C, dans une serre', rnd(6, 8), 12, () => rnd(5, 7) * 2, [1, 2, 3], 2, 'température', 'fait-il au moins', 'fait-il moins de', '°C'],
['l\'altitude, en mètres, d\'une randonneuse', rnd(8, 9), 8, () => rnd(4, 9) * 100, [50, 100, 150], 100, 'altitude', 'la randonneuse est-elle à au moins', 'la randonneuse est-elle à moins de', 'm']]);
const [n, k] = cherche(() => { const s = y0(), h = rnd(Math.floor(N / 2) - 1, Math.ceil(N / 2) + 1), y = [s]; for (let i = 1; i <= N; i++) y.push(y[i - 1] + (i <= h ? 1 : -1) * pick(inc)); return [y.map((v, i) => ({ x: t0 + i, y: v })), pick(y)]; },
([c, l]) => { const e = c.filter((p) => p.y === l), y = c.map((p) => p.y), M = Math.max(...y), m = Math.min(...y); return e.length === 2 && e[1].x - e[0].x >= 2 && e[0].x > t0 && e[1].x < t0 + N && l % pas === 0 && m >= { 1: 0.5, 2: 8, 100: 300 }[pas] && M - m <= inc[2] * 6 && c[0].y < l && c[N].y < l && distincts(e[1].x - e[0].x, N - e[1].x + e[0].x, e[0].x, e[1].x, N) && distincts(e[1].x - e[0].x, N - e[1].x + e[0].x, e[0].x - t0, t0 + N - e[1].x + (e[0].x - t0 === t0 + N - e[1].x ? 100 : 0), e[0].x, e[1].x); });
const [t1, t2] = n.filter((p) => p.y === k).map((p) => p.x), au = Math.random() < 0.6, d = t2 - t1, bon = au ? d : N - d, y = n.map((p) => p.y), lo = Math.max(0, Math.floor(Math.min(...y) / pas - 1) * pas), hi = Math.ceil(Math.max(...y) / pas + 0.5) * pas;
const f = lis(n);
return exo({
title: 'Combien de temps au-dessus d\'un seuil ?', skill: 'Interpréter une inéquation lue sur une courbe',
statement: `La courbe donne ${quoi}, en fonction de l'heure, de ${t0}\u00a0h à ${t0 + N}\u00a0h.${repere({ x: [t0 - (t0 ? 0.6 : 0), t0 + N + 0.6], y: [lo, hi], pasX: N > 8 ? 2 : 1, pasY: pas, courbes: [{ f, de: t0, a: t0 + N }], points: [[t0, n[0].y, '', C.bleu], [t0 + N, n[N].y, '', C.bleu]], plus: ({ X, Y }) => n.map((p) => (p.x % 2 && N > 8 && p.x > t0 - 1 ? L(X(p.x), Y(lo), X(p.x), Y(hi), { c: C.gris, w: 0.4 }) : '')).join(''), dit: `Courbe de ${u === 'altitude' ? 'l\'' : 'la '}${u} en fonction de l'heure, passant par les points ${pts(n)}.` })}Pendant combien d'heures, en tout, ${au ? sup : inf} $${nb(k)}$ ${unite} ?`, answer: String(bon),
hint1: `Quelle droite horizontale faut-il tracer ? Où est la courbe par rapport à elle quand la condition est remplie ?`, hint2: `À quelles heures la courbe est-elle exactement à la hauteur $${nb(k)}$ ?`,
solution: `La courbe est à la hauteur $${nb(k)}$ à $${t1}$ h et à $${t2}$ h. Elle est au-dessus entre ces deux heures, soit pendant $${t2} - ${t1} = ${d}$ heures.\n\n${au ? `La condition est donc remplie pendant $${d}$ heures.` : `Le reste du temps, la courbe est en dessous : $${N} - ${d} = ${N - d}$ heures en tout.`}`,
fautes: [{ a: String(N - bon), m: 'C\'est la durée pendant laquelle la condition n\'est pas remplie. Relis la question.' }, { a: [String(t1), String(t2)], m: 'C\'est une heure de la journée, lue sur l\'axe. On demande une durée.' }, { a: String(N), m: 'C\'est la durée totale représentée sur l\'axe.' }, ...(au ? [] : [{ a: [String(t1 - t0), String(t0 + N - t2)], m: 'Regarde les deux côtés de la courbe : la condition est-elle remplie à un seul moment de la journée ?' }])]
});
},
() => {
const [n, a] = cherche(() => { const c = nouvelle(rnd(1, 3)); return [c, pick(c).x]; }, ([c, x]) => { const b = en(c, x), d = en(c, b); return d !== undefined && b !== x && d !== b && d !== x && va(d) !== va(b) && b && d !== 2 * b && x !== 2 * b && !c.some((p) => p.y === b && p.x !== x && (p.x === d || p.x === 2 * b || p.x === b)); }), b = en(n, a), d = en(n, b), i = n.filter((p) => p.y === b && p.x !== a).map((p) => String(p.x));
return exo({
title: 'L\'image de l\'image', skill: 'Enchaîner deux lectures graphiques',
statement: `Voici la courbe d'une fonction $f$.${courbe(n)}Lire la valeur de $f(f(${a}))$, c'est-à-dire l'image par $f$ du nombre $f(${a})$.`, answer: String(d),
hint1: 'Commence par l\'intérieur des parenthèses.', hint2: `Lis d'abord $f(${a})$. Reporte ensuite ce nombre sur l'axe des abscisses, et lis son image.`,
solution: `On lit d'abord $f(${a}) = ${b}$.\n\nOn cherche ensuite l'image de $${b}$ : on repart de l'axe des abscisses, à l'abscisse $${b}$. On lit $f(${b}) = ${d}$.\n\nDonc $f(f(${a})) = ${d}$.`,
fautes: [{ a: String(b), m: `C'est $f(${a})$. Il reste à chercher l'image de ce nombre.` }, { a: String(a), m: 'C\'est le nombre de départ. Il faut lire deux images, l\'une après l\'autre.' }, ...(i.length ? [{ a: i, m: 'Pour la deuxième lecture, le nombre trouvé se place sur l\'axe des abscisses, pas sur l\'axe des ordonnées.' }] : []), { a: String(2 * b), m: '$f(f(x))$ ne veut pas dire « deux fois $f(x)$ » : on applique $f$ une deuxième fois.' }]
});
},
() => {
const a = rnd(1, 9), m = rnd(-6, 6, [0]), e = rnd(1, 9), k = m - e, c = rnd(2, 7), croise = Math.random() < 0.5;
if (!croise) return ordre({
titre: 'Prouver qu\'un antécédent ou un point n\'existe pas', competence: 'Démontrer par l\'absurde avec un carré', sujet: `Soit $f(x) = (x - ${a})^2 ${plus(m)}$, définie sur $\\mathbb{R}$. On veut démontrer que $${k}$ n'a pas d'antécédent par $f$.`, redaction: true,
etapes: [`Supposons que $${k}$ ait un antécédent $x$. Alors $(x - ${a})^2 ${plus(m)} = ${k}$.`, `On ${m > 0 ? `soustrait $${m}$` : `ajoute $${-m}$`} aux deux membres : $(x - ${a})^2 = ${-e}$.`, `Ainsi, le carré du nombre $x - ${a}$ serait strictement négatif.`, 'Or le carré d\'un réel est toujours positif ou nul : c\'est impossible.'],
retenir: `Notre supposition est fausse : $${k}$ n'a pas d'antécédent par $f$.`, indice: 'Une démonstration de ce type commence par supposer le contraire, puis arrive à une impossibilité.'
});
return ordre({
titre: 'Prouver qu\'un antécédent ou un point n\'existe pas', competence: 'Démontrer par l\'absurde avec un carré', sujet: `Soit $f(x) = x^2 + ${c}x ${plus(m)}$ et $g(x) = ${c}x${k ? ` ${plus(k)}` : ''}$, définies sur $\\mathbb{R}$. On veut démontrer que leurs courbes n'ont aucun point commun.`, redaction: true,
etapes: ['Supposons que les courbes aient un point commun, d\'abscisse $x$. Alors $f(x) = g(x)$.', `En remplaçant : $x^2 + ${c}x ${plus(m)} = ${c}x${k ? ` ${plus(k)}` : ''}$.`, `On soustrait $${c}x$ des deux côtés, puis on isole $x^2$ : $x^2 = ${-e}$.`, 'Or le carré d\'un réel est toujours positif ou nul : c\'est impossible.'],
retenir: 'Notre supposition est fausse : les deux courbes n\'ont aucun point commun.', indice: 'Une démonstration de ce type commence par supposer le contraire, puis arrive à une impossibilité.'
});
}
],
4: [
() => {
const compte = (c, k) => c.reduce((s, p, i) => s + (p.y === k ? 1 : i && (p.y - k) * (c[i - 1].y - k) < 0 ? 1 : 0), 0);
const [n, N, v] = cherche(() => [nouvelle(rnd(2, 3)), pick([2, 3]), pick([0, 1, 1, 1, 2, 2, 2])], ([c, r, w]) => {
const y = c.map((p) => p.y), m = Math.min(...y), M = Math.max(...y), K = []; for (let k = m; k <= M; k++) K.push(k); const E = K.filter((k) => compte(c, k) === r);
return E.length && (w ? E.length > 1 && !E.includes(w === 1 ? M : m) : distincts(E.length, K.filter((k) => compte(c, k) >= r).length + (K.some((k) => compte(c, k) > r) ? 0 : 50), K.length));
});
const y = n.map((p) => p.y), m = Math.min(...y), M = Math.max(...y), K = []; for (let k = m; k <= M; k++) K.push(k);
const B = K.filter((k) => compte(n, k) === N), bon = v === 0 ? B.length : v === 1 ? B[B.length - 1] : B[0], min2 = K.filter((k) => compte(n, k) >= N).length;
return exo({
title: 'Nombre de solutions selon le nombre choisi', skill: 'Relier le nombre de solutions à la courbe',
statement: `Voici la courbe d'une fonction $f$ définie sur $[${n[0].x} ; ${n[n.length - 1].x}]$.${courbe(n)}${v === 0 ? 'Combien existe-t-il de nombres **entiers** $k$' : `Quel est le plus ${v === 1 ? 'grand' : 'petit'} nombre **entier** $k$`} pour ${v === 0 ? 'lesquels' : 'lequel'} l'équation $f(x) = k$ a exactement $${N}$ solutions ?`, answer: String(bon),
hint1: 'Imagine une règle horizontale qui monte peu à peu, du point le plus bas au point le plus haut. Combien de fois coupe-t-elle la courbe ?', hint2: 'Essaie toutes les hauteurs entières l\'une après l\'autre. Les solutions elles-mêmes ne sont pas forcément entières.',
solution: `On compte les points d'intersection de la courbe avec chaque droite d'équation $y = k$ :${tableau([['$k$', 'nombre de solutions'], ...K.map((k) => [`$${k}$`, `$${compte(n, k)}$`])])}L'équation a exactement $${N}$ solutions pour ${B.length > 1 ? 'les entiers' : 'l\'entier'} ${liste(B.map((k) => `$${k}$`))}. La réponse est $${bon}$.`,
fautes: v === 0 ? [...(min2 === bon ? [] : [{ a: String(min2), m: 'As-tu compté aussi des hauteurs où la droite coupe la courbe plus souvent ? Relis le mot « exactement ».' }]), { a: String(K.length), m: 'C\'est le nombre de hauteurs entières atteintes par la courbe. Compte les solutions pour chacune.' }]
: [{ a: String(v === 1 ? B[0] : B[B.length - 1]), m: 'Cette hauteur convient, mais relis la question : cherche-t-on la plus grande ou la plus petite ?' }, { a: String(v === 1 ? M : m), m: 'C\'est l\'ordonnée d\'un point extrême de la courbe. Combien de solutions y a-t-il à cette hauteur ?' }]
});
},
() => {
const [a, b, k] = cherche(() => [rnd(-6, 6, [0]), rnd(-6, 6, [0]), pick([1, 1, 2, 3])], ([u, v, w]) => va(u) !== va(v) && va(w * (u + v)) !== va(u) && distincts(0, w * (u + v), u, -v, w * (v - u), w > 1 ? u + v : 1000)), v = k * (a + b), num = poly([k, k * (b - a), -k * a * b]), fact = `${k > 1 ? k : ''}(${poly([1, -a])})(${poly([1, b])})`;
return exo({
title: 'La valeur que la fonction n\'atteint jamais', skill: 'Chercher des antécédents en tenant compte de l\'ensemble de définition',
statement: `Soit $f(x) = \\dfrac{${num}}{${poly([1, -a])}}$, définie pour $x \\neq ${a}$. On admet que le numérateur est égal à $${fact}$.\n\nQuel est le seul réel qui n'a **pas d'antécédent** par $f$ ?`, answer: String(v),
hint1: 'Simplifie $f(x)$. Que devient la formule quand $x$ appartient à l\'ensemble de définition ?', hint2: `Pour $x \\neq ${a}$, on obtient $f(x) = ${k > 1 ? `${k}(${poly([1, b])})` : poly([1, b])}$. Quelle valeur cette formule donnerait-elle pour le nombre interdit ?`,
solution: `Pour $x \\neq ${a}$, on simplifie par $${poly([1, -a])}$ : il reste $${k > 1 ? `${k}(${poly([1, b])})` : poly([1, b])}$.\n\nUn réel $y$ a donc pour seul antécédent possible la solution de $${k > 1 ? `${k}(${poly([1, b])})` : poly([1, b])} = y$. Il n'en a aucun si cette solution est $${a}$, le nombre interdit.\n\nCela arrive pour $y = ${k > 1 ? `${k} \\times (${a} ${plus(b)})` : `${a} ${plus(b)}`} = ${v}$. Le seul réel sans antécédent est $${v}$.`,
fautes: [{ a: String(a), m: `$${a}$ est le nombre qui n'a pas d'image. On cherche un nombre qui n'a pas d'antécédent, donc une valeur que $f(x)$ ne prend pas.` }, { a: String(-b), m: `Ce nombre a pour image $0$ : c'est l'antécédent de $0$. On cherche une valeur que $f(x)$ ne prend jamais.` }, { a: '0', m: 'Zéro a un antécédent : cherche quand le numérateur s\'annule, en dehors du nombre interdit.' }, ...(k > 1 ? [{ a: String(a + b), m: `As-tu oublié le facteur $${k}$ en simplifiant ?` }] : []), { a: String(k * (b - a)), m: `Vérifie le signe du nombre interdit : le dénominateur est $${poly([1, -a])}$.` }]
});
},
() => {
const N = 4 * rnd(6, 15), [x, z] = cherche(() => [rnd(3, N / 2 - 3), rnd(3, N / 2 - 3)], ([u, w]) => 4 * u !== N && u !== w && u + w !== N / 2 && 4 * w !== N), A = (t) => t * (N - 2 * t), V = () => Math.random() < 0.5, p = prenom();
const P = () => [
V() ? { t: `Le côté parallèle au mur mesure $${N} - 2x$ mètres.`, v: true, p: `Les deux autres côtés utilisent $2x$ mètres de grillage : il en reste $${N} - 2x$.` } : { t: `Le côté parallèle au mur mesure $${N} - x$ mètres.`, v: false, p: `Il y a deux côtés de longueur $x$ : il reste $${N} - 2x$ mètres.` },
V() ? { t: `La fonction $S$ est définie sur $]0 ; ${N / 2}[$.`, v: true, p: `Il faut $x > 0$ et $${N} - 2x > 0$, donc $x < ${N / 2}$.` } : { t: `La fonction $S$ est définie sur $]0 ; ${N}[$.`, v: false, p: `Il faut $${N} - 2x > 0$, donc $x < ${N / 2}$.` },
V() ? { t: `$S(${x}) = ${A(x)}$`, v: true, p: `$${x} \\times (${N} - ${2 * x}) = ${x} \\times ${N - 2 * x} = ${A(x)}$.` } : { t: `$S(${x}) = ${x * (N - x)}$`, v: false, p: `$S(${x}) = ${x} \\times (${N} - ${2 * x}) = ${x} \\times ${N - 2 * x} = ${A(x)}$.` },
V() ? { t: `$${z}$ et $${N / 2 - z}$ ont la même image par $S$.`, v: true, p: `$S(${z}) = ${A(z)}$ et $S(${N / 2 - z}) = ${N / 2 - z} \\times ${2 * z} = ${A(z)}$.` } : { t: `$${z}$ est le seul antécédent de $${A(z)}$ par $S$.`, v: false, p: `$S(${N / 2 - z}) = ${N / 2 - z} \\times ${2 * z} = ${A(z)}$ aussi : il y en a deux.` },
Math.random() < 0.34 ? { t: 'Si $x$ double, l\'aire double aussi.', v: false, p: `$S$ n'est pas linéaire. Par exemple, $S(3) = ${A(3)}$ et $S(6) = ${A(6)}$.` } : V() ? { t: `Pour tout $x$ de l'ensemble de définition, $S(x) = ${N}x - 2x^2$.`, v: true, p: `On développe : $x(${N} - 2x) = ${N}x - 2x^2$.` } : { t: `Pour tout $x$ de l'ensemble de définition, $S(x) = ${N}x - 2x$.`, v: false, p: `On développe : $x(${N} - 2x) = ${N}x - 2x^2$, car $x \\times 2x = 2x^2$.` }];
const choix = cherche(() => melange(P()).slice(0, 4), (l) => l.some((q) => q.v) && l.some((q) => !q.v));
const w = 200, h = 84;
return multi({
titre: 'Un enclos contre un mur', competence: 'Modéliser une aire par une fonction',
sujet: `Contre un long mur, ${p.nom} installe un enclos rectangulaire avec $${N}$ m de grillage. Le mur remplace un des côtés. On note $x$ la longueur, en mètres, de chaque côté perpendiculaire au mur, et $S(x)$ l'aire de l'enclos, en m².${fig('Vu de dessus, un mur en haut. Dessous, un enclos rectangulaire dont un côté est le mur. Les deux côtés perpendiculaires au mur mesurent x. Le schéma n\'est pas à l\'échelle.', rect(0, 0, w + 70, 12, { fond: C.gris, f: 0.45, w: 1 }) + T(w / 2 + 35, -8, 'mur', { t: 14 }) + ligne([[35, 12], [35, 12 + h], [35 + w, 12 + h], [35 + w, 12]], { c: C.vert, w: 3 }) + T(20, 60, 'x') + T(50 + w, 60, 'x') + T(w / 2 + 35, 60, 'enclos', { t: 14 }))}`,
propositions: choix, indice: 'Exprime d\'abord la longueur du côté parallèle au mur.', indice2: `Le grillage couvre trois côtés, de longueur totale $${N}$ m. Vérifie chaque phrase par un calcul.`
});
},
() => {
const [r, c, k] = cherche(() => [rnd(-7, 7, [0]), rnd(-9, 9, [0]), rnd(-6, 8, [0])], ([u, v, w]) => u !== v && w !== u && u !== 2 * w && va(w) > 1 && w !== -u && va(u) > 1 && distincts(w * w - u * w + v, w * w + u * w + v, w * w - u * w, w * w + v, v)), y = k * k - r * k + c;
return exo({
title: 'Une fonction à reconstituer', skill: 'Utiliser deux antécédents pour trouver une formule',
statement: `Soit $f(x) = x^2 + bx + c$, où $b$ et $c$ sont deux réels. On sait que $${c}$ a pour antécédents $0$ et $${r}$.\n\nCalculer $f(${k})$.`, answer: String(y),
hint1: `Que donne l'égalité $f(0) = ${c}$ ? Puis l'égalité $f(${r}) = ${c}$ ?`, hint2: `La première donne $c = ${c}$. La seconde s'écrit alors $${r * r} ${plus(r)}b = 0$.`,
solution: `$0$ est un antécédent de $${c}$ : $f(0) = c$, donc $c = ${c}$.\n\n$${r}$ est un antécédent de $${c}$ : $${r * r} ${plus(r)}b ${plus(c)} = ${c}$, soit $${r}b = ${-r * r}$ et $b = ${-r}$.\n\nAinsi $f(x) = ${poly([1, -r, c])}$, et $f(${k}) = ${k * k} ${plus(-r * k)} ${plus(c)} = ${y}$.`,
fautes: [{ a: String(k * k + r * k + c), m: `Vérifie la valeur de $b$ : avec ta formule, $f(${r})$ doit redonner $${c}$.` }, { a: String(k * k - r * k), m: `As-tu oublié $c$ ? L'image de $0$ donne sa valeur.` }, { a: String(k * k + c), m: `Il manque le terme $bx$ : utilise le deuxième antécédent pour trouver $b$.` }, { a: String(c), m: `Seuls $0$ et $${r}$ ont pour image $${c}$. Trouve d'abord $b$ et $c$, puis calcule l'image demandée.` }]
});
},
() => {
const v = rnd(0, 3), a = rnd(2, 9), b = rnd(3, 11), naturel = v === 2, q = rnd(1, b - 2); let F, ok, cond, conc;
if (v === 0) { F = `\\dfrac{\\sqrt{x + ${a}}}{\\sqrt{${b} - x}}`; ok = (x) => x >= -a && x < b; cond = `Il faut $x + ${a} \\geqslant 0$, soit $x \\geqslant -${a}$, et $${b} - x > 0$, soit $x < ${b}$.`; conc = `[-${a} ; ${b}[`; }
if (v === 1) { F = `\\sqrt{x + ${a}} + \\sqrt{${b} - x}`; ok = (x) => x >= -a && x <= b; cond = `Il faut $x + ${a} \\geqslant 0$, soit $x \\geqslant -${a}$, et $${b} - x \\geqslant 0$, soit $x \\leqslant ${b}$.`; conc = `[-${a} ; ${b}]`; }
if (v === 2) { F = `\\dfrac{1}{(x - ${q})\\sqrt{${b} - x}}`; ok = (x) => x >= 0 && x < b && x !== q; cond = `Il faut $${b} - x > 0$, soit $x < ${b}$, et $x \\neq ${q}$.`; conc = `]-\\infty ; ${q}[ \\cup ]${q} ; ${b}[`; }
if (v === 3) { F = `\\dfrac{\\sqrt{x + ${a}}}{(x - ${q})\\sqrt{${b} - x}}`; ok = (x) => x >= -a && x < b && x !== q; cond = `Il faut $x + ${a} \\geqslant 0$, soit $x \\geqslant -${a}$, puis $${b} - x > 0$, soit $x < ${b}$, et $x \\neq ${q}$.`; conc = `[-${a} ; ${q}[ \\cup ]${q} ; ${b}[`; }
const E = []; for (let x = -20; x <= 20; x++) if (ok(x)) E.push(x); const n = E.length, m = 'Teste les nombres qui sont au bord : ceux qui donnent $0$ sous une racine ou au dénominateur ont-ils une image ? Et n\'oublie pas $0$ dans ta liste.';
return exo({
title: 'Combien d\'entiers ont une image ?', skill: 'Réunir plusieurs conditions sur l\'ensemble de définition',
statement: `Soit $f(x) = ${F}$. Combien de nombres entiers **${naturel ? 'naturels' : 'relatifs'}** ont une image par $f$ ?`, answer: String(n),
hint1: 'Écris une condition pour chaque racine carrée et pour chaque dénominateur.', hint2: `${cond.replace(/, soit [^,]*?\$(?=[,.])/g, '')} Résous, puis fais la liste des entiers.`,
solution: `${cond}\n\nL'ensemble de définition est $${conc}$.\n\n${naturel ? `Les entiers naturels qui conviennent vont de $0$ à $${b - 1}$, sauf $${q}$` : `Les entiers qui conviennent vont de $-${a}$ à $${E[n - 1]}$${v === 3 ? `, sauf $${q}$` : ''}`} : il y en a $${n}$.`,
fautes: [{ a: [String(n - 1), String(n + 1), String(n + 2), String(n - 2)], m }]
});
},
() => {
const m = rnd(0, 5), c = rnd(0, 4), f = (x) => x * x + m * x + c, n = rnd(4, 11), S = pick(Array.from({ length: 60 }, (_, i) => 5 * i).filter((t) => f(n - 1) < t && f(n) > t).concat(f(n))), e = `n**2${m ? ` + ${m === 1 ? '' : `${m}*`}n` : ''}${c ? ` + ${c}` : ''}`;
const M = poly([1, m, c], 'n');
return exo({
title: 'Une boucle qui cherche un seuil', skill: 'Lire un algorithme de recherche de seuil',
statement: `Voici une fonction écrite en Python.${programme(['def cherche(S):', '    n = 0', `    while ${e} < S:`, '        n = n + 1', '    return n'], 'python')}Que renvoie l'appel \`cherche(${S})\` ?`, answer: String(n),
hint1: `La boucle continue tant que $${M}$ est plus petit que $${S}$. Que vaut $n$ quand elle s'arrête ?`, hint2: `Calcule $${M}$ pour $n = 0$, $1$, $2$… jusqu'à atteindre ou dépasser $${S}$.`,
solution: `Le programme cherche le plus petit entier naturel $n$ tel que $${M} \\geqslant ${S}$.\n\nPour $n = ${n - 1}$, on trouve $${f(n - 1)}$, plus petit que $${S}$ : la boucle continue.\n\nPour $n = ${n}$, on trouve $${f(n)}$, qui n'est plus inférieur à $${S}$ : la boucle s'arrête et renvoie $${n}$.`,
fautes: [{ a: String(n - 1), m: 'Pour ce nombre, la condition écrite après « while » est encore vraie : que fait alors la boucle ?' }, ...(f(n) === S ? [] : [{ a: String(f(n)), m: 'C\'est la valeur calculée au moment de l\'arrêt. Regarde ce qui est écrit après « return ».' }]), { a: String(S), m: 'C\'est la valeur de S donnée au programme. Regarde ce qui est écrit après « return ».' }, { a: String(n + 1), m: 'Pour quelle valeur de n la condition devient-elle fausse pour la première fois ? La boucle s\'arrête aussitôt.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2A1"] = "e264e4";
