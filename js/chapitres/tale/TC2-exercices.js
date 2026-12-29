// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TC2() {
const f = rnd(1, 3), k = pick([-5, -4, -2, 2, 4, 5]), C = 2 * k, Vy = 2.5 * k * k, my = rnd(20, 40), V = f === 1 ? 10 : 2, D = f === 2 ? Vy : V, a = r4(C / D), b = r4(f === 3 ? my + 3 * a : my - 3 * a);
return {
type: 'relations', sujet: 'droite des moindres carrés', intro: `Une série a pour valeurs $x$ : $1$ ; $2$ ; $3$ ; $4$ ; $5$. On donne $\\bar{x} = 3$, $\\bar{y} = ${my}$, $\\mathrm{cov}(x ; y) = ${C}$ et $V(y) = ${dec(Vy)}$. ${nom()} cherche la droite $y = ax + b$ de $y$ en $x$, par la méthode des moindres carrés.`, fausse: f,
lignes: [{ t: `La variance de $x$ est $V(x) = ${f === 1 ? '4 + 1 + 0 + 1 + 4 = 10' : '\\dfrac{4 + 1 + 0 + 1 + 4}{5} = 2'}$.`, c: `(4+1+0+1+4)/5 = ${V}` }, { t: `La pente est $a = ${fr(C, dec(D))} = ${dec(a)}$.`, c: `${par(C)}/2 = ${a}` }, { t: `L'ordonnée à l'origine est $b = ${my} ${f === 3 ? '+' : '-'} ${a < 0 ? `(${dec(a)})` : dec(a)} \\times 3 = ${dec(b)}$.`, c: `${my} - ${par(k)}*3 = ${b}` }],
pourquoi: ['La variance est la **moyenne** des carrés des écarts : on divise leur somme par le nombre de valeurs.', 'Pour la droite de $y$ **en** $x$, on divise la covariance par la variance de $x$. Ici, elle a été divisée par la variance de $y$.', 'La droite passe par le point moyen : $\\bar{y} = a\\bar{x} + b$, donc $b = \\bar{y} - a\\bar{x}$.'][f - 1],
correction: `$V(x) = 2$, donc $a = ${fr(C, 2)} = ${k}$ et $b = ${my} - ${par(k)} \\times 3 = ${my - 3 * k}$.`,
demande: 'Combien vaut l\'ordonnée à l\'origine $b$ ?', reponse: my - 3 * k, cible: `${my} - ${par(k)}*3`,
indice: 'Écris les trois formules du cours : la variance de $x$, la pente, l\'ordonnée à l\'origine.', indice2: 'Compare chaque ligne à sa formule, dans l\'ordre, sans oublier les diviseurs ni les signes.'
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
const d = (v) => G.formatDecimal(v);
const t = (v) => G.formatDecimal(v, { text: true });
const ff = (n, m) => G.formatFraction(n, m);
const qa = (n, m) => G.fracAnswer(n, m);
const EXACT = '\n\n*Réponse : entier, décimal ou fraction irréductible.*';
const PRES = ['à l\'unité', 'au dixième', 'au centième', 'au millième'];
const pres = (n) => `\n\n*Arrondir ${PRES[n]}.*`;
const arrondi = (v, n) => {
const s = v * Math.pow(10, n);
return Math.abs(s - Math.floor(s) - 0.5) < 0.04 ? null : (Math.round(s) / Math.pow(10, n)).toFixed(n).replace('.', ',');
};
const eg = (v, n) => (Math.abs(v * Math.pow(10, n) - Math.round(v * Math.pow(10, n))) < 1e-7 ? '=' : '\\approx');
const tx = (s) => String(s).replace(',', '{,}');
const tirer = (f) => { for (let i = 0; i < 400; i++) { const q = f(); if (q) return Object.assign({ type: 'exact' }, q); } return null; };
const affine = (a, b, v = 'x') => `${a === 1 ? '' : a === -1 ? '-' : d(a)}${v}${b ? ` ${b > 0 ? '+' : '-'} ${d(Math.abs(b))}` : ''}`;
const r6 = (v) => Math.round(v * 1e6) / 1e6;
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 13}" font-weight="600" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK) => `<circle cx="${R(x)}" cy="${R(y)}" r="3.8" fill="${c}"/>`;
const plan = (w, h, xmin, xmax, ymax, gx, gy, grille) => {
const X = (x) => 44 + (x - xmin) / (xmax - xmin) * (w - 64), Y = (y) => h - 28 - y / ymax * (h - 46);
let b = '';
gx.forEach(([v, s]) => { b += (grille ? L(X(v), Y(0), X(v), Y(ymax), { c: SOFT, w: 0.5 }) : '') + L(X(v), Y(0), X(v), Y(0) + 5) + (s ? T(X(v), Y(0) + 19, s) : ''); });
gy.forEach(([v, s]) => { b += (grille ? L(X(xmin), Y(v), X(xmax), Y(v), { c: SOFT, w: 0.5 }) : '') + L(X(xmin) - 5, Y(v), X(xmin), Y(v)) + (s ? T(X(xmin) - 8, Y(v) + 4, s, { a: 'end' }) : ''); });
return { X, Y, b: b + L(X(xmin), Y(0), X(xmax) + 10, Y(0)) + L(X(xmin), Y(0), X(xmin), Y(ymax) - 8) };
};
const grad = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => [a + i, String(a + i)]);
const tableau = (nomX, xs, nomY, ys) => `\n\n| ${nomX} | ${xs.map((v) => `$${v}$`).join(' | ')} |\n| :---: |${xs.map(() => ' :---: |').join('')}\n| ${nomY} | ${ys.map((v) => `$${v}$`).join(' | ')} |\n\n`;
const SERIES = [
{ s: 'On mesure la hauteur $y$ d\'une plante, en cm, au bout de $x$ semaines.', X: 'Semaine $x_i$', Y: 'Hauteur $y_i$', signe: 1 },
{ s: 'Un magasin relève son nombre $y$ de ventes par jour selon le nombre $x$ de publicités diffusées.', X: 'Publicités $x_i$', Y: 'Ventes $y_i$', signe: 1 },
{ s: 'On relève l\'autonomie $y$ d\'une batterie, en heures, après $x$ années d\'utilisation.', X: 'Années $x_i$', Y: 'Autonomie $y_i$', signe: -1 },
{ s: 'On relève la température $y$ d\'un four éteint, en °C, au bout de $x$ minutes.', X: 'Minutes $x_i$', Y: 'Température $y_i$', signe: -1 }
];
const moy = (l) => l.reduce((s, v) => s + v, 0) / l.length;
const serie = (signe, bruit) => {
const x0 = rnd(0, 3), m = signe * rnd(2, 6), y0 = signe > 0 ? rnd(4, 20) : rnd(40, 60), xs = [0, 1, 2, 3, 4].map((i) => x0 + i), ys = xs.map((x, i) => y0 + m * i + rnd(-bruit, bruit));
const mx = moy(xs), my = moy(ys), K = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0), Y2 = ys.reduce((s, y) => s + (y - my) * (y - my), 0);
return { xs, ys, mx, my: r6(my), K: r6(K), Y2: r6(Y2), a: r6(K / 10), b: r6(my - K / 10 * mx), S: r6(Y2 - K * K / 10), r: K / Math.sqrt(10 * Y2) };
};
const signes = (l) => l.map((v) => `$${d(v)}$`).join(', ');
const plus = (l) => l.map((v, i) => (i ? (v < 0 ? ` - ${d(-v)}` : ` + ${d(v)}`) : d(v))).join('');
const ajustement = (o) => `$${o}$`;
const LORENZ = [[5, 10, 15, 20, 50], [10, 10, 20, 20, 40], [5, 5, 10, 30, 50], [5, 10, 15, 25, 45], [10, 15, 15, 20, 40], [5, 15, 20, 25, 35], [10, 10, 15, 25, 40], [5, 10, 20, 25, 40], [10, 15, 20, 25, 30], [5, 10, 10, 25, 50], [5, 15, 15, 25, 40], [5, 5, 20, 30, 40]];
const cumul = (l) => l.reduce((r, v) => [...r, r[r.length - 1] + v], [0]);
const figLorenz = (c) => {
const g = Array.from({ length: 11 }, (_, i) => [i * 10, `${i * 10} %`]), p = plan(330, 300, 0, 100, 100, g.map(([v, s], i) => [v, i % 2 ? '' : s]), g.slice(1), true);
const P = c.map((v, i) => [p.X(20 * i), p.Y(v)]);
return svg(330, 300, `Courbe de Lorenz : ligne polygonale qui relie les points ${c.map((v, i) => `(${20 * i} % ; ${v} %)`).join(', ')}. La première bissectrice est en pointillés.`,
p.b + L(p.X(0), p.Y(0), p.X(100), p.Y(100), { c: SOFT, d: '6 4' }) + P.slice(1).map((q, i) => L(P[i][0], P[i][1], q[0], q[1], { c: BLUE, w: 2.6 })).join('') + P.map((q) => dot(q[0], q[1], BLUE)).join(''));
};
const RICHESSES = ['patrimoines', 'revenus', 'salaires'];
const EXPOS = [
{ s: 'Le nombre $y$ d\'utilisateurs d\'un site, en milliers, est relevé au bout de $t$ mois.', u: 'mois', u1: 'mois' },
{ s: 'Une culture contient $y$ milliers de bactéries au bout de $t$ heures.', u: 'heures', u1: 'heure' },
{ s: 'Le nombre $y$ de véhicules électriques d\'une ville est relevé $t$ années après 2015.', u: 'années', u1: 'année' }
];
const BAISSES = [
{ s: 'On relève l\'activité $y$ d\'un échantillon radioactif au bout de $t$ jours.', u: 'jours', u1: 'jour' },
{ s: 'On relève la concentration $y$ d\'un médicament dans le sang, en mg/L, $t$ heures après une injection.', u: 'heures', u1: 'heure' }
];
const TC2 = {
1: [
() => {
const c = pick(SERIES), n = pick([4, 5]), xs = [rnd(1, 4)];
while (xs.length < n) xs.push(xs[xs.length - 1] + rnd(1, 4));
const ys = xs.map((x) => (c.signe > 0 ? 6 + 3 * x : 70 - 3 * x) + rnd(-3, 3)), mx = r6(moy(xs)), my = r6(moy(ys));
return {
title: 'Coordonnées du point moyen', skill: 'Calculer les coordonnées d\'un point moyen', statement: `${c.s}${tableau(c.X, xs, c.Y, ys)}Donner les coordonnées du point moyen de ce nuage.\n\n*Écrire la réponse sous la forme (a ; b).*`, answer: `(${t(mx)};${t(my)})`, placeholder: '(a ; b)',
hint1: 'Une moyenne pour les abscisses, une moyenne pour les ordonnées.', hint2: `Il y a $${n}$ points : additionne chaque ligne, puis divise par $${n}$.`,
solution: `$\\bar{x} = \\frac{${xs.join(' + ')}}{${n}} = ${d(mx)}$ et $\\bar{y} = \\frac{${ys.join(' + ')}}{${n}} = ${d(my)}$.\n\nLe point moyen est $(${d(mx)} ; ${d(my)})$.`
};
},
() => {
const [s, a, b, x, u] = pick([
() => ['La consommation $y$ d\'un chauffage, en kWh, est ajustée en fonction de la température extérieure $x$, en °C, par la droite', -rnd(15, 40) / 10, rnd(60, 90), rnd(2, 14), 'kWh'],
() => ['Le chiffre d\'affaires $y$ d\'un glacier, en euros, est ajusté en fonction de la température $x$, en °C, par la droite', rnd(8, 30), rnd(20, 90), rnd(15, 32), 'euros'],
() => ['La masse $y$ d\'un chiot, en kg, est ajustée en fonction de son âge $x$, en semaines, par la droite', rnd(4, 12) / 10, rnd(5, 20) / 10, rnd(6, 20), 'kg']
])();
const y = r6(a * x + b);
return {
title: 'Faire une estimation avec une droite d\'ajustement', skill: 'Faire une estimation avec un ajustement affine', statement: `${s} d'équation ${ajustement(`y = ${affine(a, b)}`)}. Quelle valeur de $y$ cet ajustement donne-t-il pour $x = ${x}$ ?`, answer: t(y),
hint1: 'La droite donne $y$ quand on connaît $x$.', hint2: `Remplace $x$ par $${x}$ dans l'équation, en commençant par la multiplication.`,
solution: `$y = ${d(a)} \\times ${x} ${b < 0 ? '-' : '+'} ${d(Math.abs(b))} = ${d(y)}$ : l'ajustement donne $${d(y)}$ ${u}.`
};
},
() => {
const n = pick([4, 5]), xs = G.shuffle([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, n).sort((a, b) => a - b), m = pick([0.8, -0.8]), ys = xs.map((x) => Math.max(1, Math.min(8, Math.round((m > 0 ? 1 : 8) + m * x + rnd(-1, 1)))));
const p = plan(320, 260, 0, 9, 9, grad(0, 9), grad(1, 9), true), q = pick(['abscisse', 'ordonnée']), l = q === 'abscisse' ? xs : ys, v = r6(moy(l)); if (Math.abs(2 * v - Math.min(...l) - Math.max(...l)) < 1e-9) return null;
const fig = svg(320, 260, `Nuage de ${n} points : ${xs.map((x, i) => `(${x} ; ${ys[i]})`).join(', ')}.`, p.b + xs.map((x, i) => dot(p.X(x), p.Y(ys[i]))).join('') + T(p.X(9) + 6, p.Y(0) - 7, 'x', { c: SOFT }) + T(p.X(0) + 10, p.Y(9) - 4, 'y', { c: SOFT }));
return {
title: 'Lire un nuage et situer son point moyen', skill: 'Lire un nuage de points', statement: `Voici un nuage de $${n}$ points à coordonnées entières.${fig}Quelle est l'**${q}** du point moyen de ce nuage ?`, answer: t(v),
hint1: `Lis sur la figure l'${q} de chacun des points.`, hint2: `Les ${q}s se lisent sur l'axe ${q === 'abscisse' ? 'horizontal' : 'vertical'}. Calcule ensuite leur moyenne.`,
solution: `Les ${q}s des points sont ${l.map((x) => `$${x}$`).join(', ')}.\n\nLeur moyenne est $\\frac{${l.join(' + ')}}{${n}} = ${d(v)}$.`
};
},
() => {
const [s, u, a, b] = pick([['On a mesuré la taille d\'un enfant entre', 'ans', rnd(2, 5), rnd(9, 14)], ['On a relevé la population d\'une ville entre les années', '', 5 * rnd(396, 400), 5 * rnd(402, 405)], ['On a mesuré la distance de freinage d\'une voiture pour des vitesses comprises entre', 'km/h', 10 * rnd(2, 5), 10 * rnd(8, 11)], ['On a mesuré la hauteur d\'un arbre entre', 'ans', rnd(1, 6), rnd(15, 30)]]);
const inside = Math.random() < 0.5, pas = u === 'km/h' ? 10 : 1;
const x = inside ? a + pas * rnd(1, (b - a) / pas - 1) : u === '' || u === 'km/h' || a < 3 || Math.random() < 0.7 ? b + pas * rnd(1, u === 'km/h' ? 3 : 8) : a - 1;
const U = u ? ` ${u}` : '';
return {
title: 'Interpolation ou extrapolation ?', skill: 'Distinguer interpolation et extrapolation', statement: `${s} $${a}$ et $${b}$${U}, puis on a déterminé une droite d'ajustement. On l'utilise pour faire une estimation à la valeur $${x}$${U}. S'agit-il d'une interpolation ou d'une extrapolation ?\n\n*Écrire « interpolation » ou « extrapolation ».*`, answer: inside ? 'interpolation' : 'extrapolation',
hint1: 'Compare la valeur choisie à celles qui ont été observées.', hint2: '« Inter » veut dire « entre », et « extra » veut dire « en dehors ».',
solution: `Les valeurs observées vont de $${a}$ à $${b}$. La valeur $${x}$ est ${inside ? 'entre ces deux nombres : c\'est une **interpolation**, en général fiable si l\'ajustement est bon.' : 'en dehors de cet intervalle : c\'est une **extrapolation**, plus risquée car la tendance peut changer.'}`
};
},
() => {
const a = pick([-1, 1]) * rnd(3, 40) / 10, mx = rnd(2, 12), my = rnd(20, 60), b = r6(my - a * mx);
if (b === 0) return null;
return {
title: 'Ordonnée à l\'origine et point moyen', skill: 'Utiliser le point moyen pour déterminer une droite d\'ajustement', statement: `La droite des moindres carrés d'un nuage a pour équation $y = ${affine(a, 0)} + b$. Le point moyen du nuage est $G(${mx} ; ${my})$. Calculer $b$.`, answer: t(b),
hint1: 'Le point moyen a une position particulière par rapport à la droite des moindres carrés.', hint2: 'La droite passe par $G$ : remplace $x$ et $y$ par les coordonnées de $G$, puis résous.',
solution: `La droite passe par le point moyen, donc $${my} = ${d(a)} \\times ${mx} + b$.\n\n$b = ${my} ${a > 0 ? '-' : '+'} ${d(r6(Math.abs(a) * mx))} = ${d(b)}$.`
};
},
() => {
const c = cumul(pick(LORENZ)), i = rnd(1, 4), riches = Math.random() < 0.5, q = pick(RICHESSES), v = riches ? 100 - c[i] : c[i], pop = riches ? 100 - 20 * i : 20 * i;
return {
title: 'Lire une courbe de Lorenz', skill: 'Lire et interpréter une courbe de Lorenz', statement: `Voici la courbe de Lorenz de la répartition des ${q} dans une population.${figLorenz(c)}Quel pourcentage du total des ${q} revient aux $${pop}\\,\\%$ les **${riches ? 'plus' : 'moins'} riches** ?\n\n*Écrire seulement le nombre.*`, answer: String(v), acceptedAnswers: [`${v} %`],
hint1: 'L\'axe horizontal range la population de la personne la moins riche à la plus riche.', hint2: riches ? 'La courbe donne la part des moins riches : lis-la pour le reste de la population, puis soustrais.' : 'Repère la proportion de population sur l\'axe horizontal, monte jusqu\'à la courbe, puis lis l\'axe vertical.',
solution: `La courbe passe par le point $(${20 * i}\\,\\% ; ${c[i]}\\,\\%)$ : les $${20 * i}\\,\\%$ les moins riches ont $${c[i]}\\,\\%$ du total.${riches ? `\n\nLes $${pop}\\,\\%$ les plus riches ont donc le reste : $100 - ${c[i]} = ${v}$, soit $${v}\\,\\%$.` : ''}`
};
},
() => {
const a = pick([-1, 1]) * pick([1.5, 2, 2.5, 3, 0.5, 1.2]), b = rnd(20, 40), x = rnd(2, 8), y0 = r6(a * x + b), e = pick([-1, 1]) * rnd(5, 30) / 10, y = r6(y0 + e);
return {
title: 'Écart entre un point et la droite', skill: 'Calculer l\'écart entre une valeur observée et une valeur ajustée', statement: `Un nuage de points est ajusté par la droite d'équation $y = ${affine(a, b)}$. Pour $x = ${x}$, on a observé $y = ${d(y)}$. Calculer l'écart « valeur observée moins valeur donnée par la droite ».`, answer: t(e),
hint1: 'Il faut comparer deux ordonnées pour la même abscisse. L\'une est connue ; calcule l\'autre avec la droite.', hint2: `Remplace $x$ par $${x}$ dans l'équation, puis fais la soustraction dans l'ordre demandé. L'écart peut être négatif.`,
solution: `La droite donne $${d(a)} \\times ${x} + ${b} = ${d(y0)}$.\n\nL'écart est $${d(y)} - ${d(y0)} = ${d(e)}$ : le point est ${e > 0 ? 'au-dessus' : 'en dessous'} de la droite.`
};
}
],
2: [
() => {
const V = pick([2, 4, 5, 8, 10, 12.5, 16, 20]), a = pick([-1, 1]) * rnd(2, 40) / 10, C = r6(a * V), mx = rnd(3, 20), my = rnd(10, 60);
return {
title: 'Pente de la droite des moindres carrés', skill: 'Déterminer une pente avec la covariance et la variance', statement: `Pour une série à deux variables, on a calculé $\\bar{x} = ${mx}$, $\\bar{y} = ${my}$, $V(x) = ${d(V)}$ et $\\mathrm{cov}(x ; y) = ${d(C)}$. Calculer la pente $a$ de la droite des moindres carrés de $y$ en $x$.${EXACT}`, answer: t(a),
hint1: 'Deux des quatre nombres suffisent pour la pente. Lesquels ?', hint2: 'La pente est le quotient de la covariance par la variance de $x$.',
solution: `$a = \\frac{\\mathrm{cov}(x ; y)}{V(x)} = \\frac{${d(C)}}{${d(V)}} = ${d(a)}$.\n\nLes moyennes servent ensuite à calculer l'ordonnée à l'origine : $b = \\bar{y} - a\\bar{x}$.`
};
},
() => {
const sx = rnd(12, 60) / 10, sy = rnd(12, 90) / 10, r0 = pick([-1, 1]) * rnd(30, 98) / 100, C = Math.round(r0 * sx * sy * 10) / 10, v = C / (sx * sy), s = arrondi(v, 2);
if (!s || Math.abs(v) > 0.985) return null;
return {
title: 'Coefficient de corrélation à partir des écarts types', skill: 'Calculer un coefficient de corrélation', statement: `Pour une série à deux variables, on donne $\\mathrm{cov}(x ; y) = ${d(C)}$, $\\sigma(x) = ${d(sx)}$ et $\\sigma(y) = ${d(sy)}$. Calculer le coefficient de corrélation $r$.${pres(2)}`, answer: s,
hint1: 'La covariance dépend des unités. Par quoi la divise-t-on pour obtenir un nombre sans unité ?', hint2: 'On divise par le **produit** des deux écarts types. Le résultat est compris entre $-1$ et $1$.',
solution: `$r = \\frac{\\mathrm{cov}(x ; y)}{\\sigma(x) \\times \\sigma(y)} = \\frac{${d(C)}}{${d(sx)} \\times ${d(sy)}} ${eg(v, 2)} ${tx(s)}$.\n\nLe signe de $r$ est celui de la covariance : quand $x$ augmente, $y$ a tendance à ${v > 0 ? 'augmenter' : 'diminuer'}.`
};
},
() => {
const mx = rnd(20, 90) / 10, my = rnd(20, 150) / 10, C = pick([-1, 1]) * rnd(5, 90) / 10, m = r6(mx * my + C);
if (m <= 0) return null;
return {
title: 'Covariance à partir des moyennes', skill: 'Calculer une covariance', statement: `Pour une série à deux variables, on donne $\\bar{x} = ${d(mx)}$, $\\bar{y} = ${d(my)}$ et la moyenne des produits $\\overline{xy} = ${d(m)}$. Calculer $\\mathrm{cov}(x ; y)$.`, answer: t(C),
hint1: 'Il existe une formule rapide qui utilise la moyenne des produits $x_iy_i$.', hint2: 'La covariance est la moyenne des produits moins le produit des moyennes.',
solution: `$\\mathrm{cov}(x ; y) = \\overline{xy} - \\bar{x} \\times \\bar{y} = ${d(m)} - ${d(mx)} \\times ${d(my)} = ${d(m)} - ${d(r6(mx * my))} = ${d(C)}$.`
};
},
() => {
const [s, u] = pick([['Le nombre $y$ d\'adhérents d\'un club, $t$ années après 2020,', 'adhérents'], ['Le nombre $y$ de vélos vendus par une boutique, $t$ années après 2020,', 'vélos'], ['Le nombre $y$ de visiteurs quotidiens d\'un musée, $t$ années après 2020,', 'visiteurs']]);
const a = rnd(25, 190) / 10, b = rnd(80, 300), S = 10 * rnd(Math.ceil((b + 4 * a) / 10), Math.floor((b + 18 * a) / 10)), x = (S - b) / a, n = Math.ceil(x);
if (Math.abs(x - Math.round(x)) < 0.02 || n === a) return null;
return {
title: 'Seuil atteint avec un ajustement affine', skill: 'Déterminer un seuil avec un ajustement affine', statement: `${s} est ajusté par la droite d'équation $y = ${affine(a, b, 't')}$. Si cette tendance se poursuit, quelle est la plus petite valeur **entière** de $t$ pour laquelle le modèle dépasse $${S}$ ${u} ?`, answer: String(n),
hint1: 'Écris une inéquation d\'inconnue $t$ à partir de l\'équation de la droite.', hint2: `Résous $${affine(a, b, 't')} > ${S}$, puis choisis le premier entier qui convient.`,
solution: `$${affine(a, b, 't')} > ${S} \\iff ${d(a)}t > ${S - b} \\iff t > \\frac{${S - b}}{${d(a)}}$, et $\\frac{${S - b}}{${d(a)}} ${eg(x, 2)} ${d(Math.round(x * 100) / 100)}$.\n\nLe premier entier qui convient est $t = ${n}$, soit l'année ${2020 + n}. C'est une extrapolation : la tendance peut changer.`
};
},
() => {
const a = pick([1, 2, 3, 1.5, 2.5, -1, -2, -1.5]), b = a > 0 ? rnd(1, 6) : rnd(12, 18), xs = [1, 2, 3, 4], es = xs.map(() => pick([-1, -0.5, 0, 0.5, 1, 1.5, -1.5])), ys = xs.map((x, i) => r6(a * x + b + es[i])), S = r6(es.reduce((s, e) => s + e * e, 0));
if (es.filter((e) => e !== 0).length < 3 || r6(es.reduce((s, e) => s + Math.abs(e), 0)) === S) return null;
return {
title: 'Somme des carrés des écarts', skill: 'Comprendre le critère des moindres carrés', statement: `On considère le nuage de points suivant et la droite d'équation $y = ${affine(a, b)}$.${tableau('$x_i$', xs, '$y_i$', ys.map(d))}Calculer la somme des carrés des écarts verticaux entre les points et cette droite.`, answer: t(S),
hint1: 'Pour chaque point, compare l\'ordonnée observée à celle que donne la droite.', hint2: 'Calcule les quatre écarts, mets chacun au carré, puis additionne.',
solution: `La droite donne les valeurs ${signes(xs.map((x) => r6(a * x + b)))}.\n\nLes écarts (observé moins calculé) sont ${signes(es)}.\n\nLa somme de leurs carrés est $${es.map((e) => d(e * e)).join(' + ')} = ${d(S)}$.`
};
},
() => {
const l = [rnd(130, 160) * 10];
while (l.length < 10) l.push(l[l.length - 1] + 10 * (l.length < 8 ? rnd(4, 25) : rnd(30, 90)));
const v = l[8] / l[0], s = arrondi(v, 1), q = pick(['salaires mensuels des $10$ employés d\'un atelier', 'revenus mensuels de $10$ ménages', 'pensions mensuelles de $10$ retraités']);
if (!s) return null;
return {
title: 'Rapport interdécile', skill: 'Calculer et interpréter un rapport interdécile', statement: `Voici, en euros et dans l'ordre croissant, les ${q} :\n\n${l.map((x) => `$${G.formatThousands(x)}$`).join(' ; ')}.\n\nLe décile $D_1$ est la plus petite valeur de la liste telle qu'au moins $10\\,\\%$ des valeurs lui soient inférieures ou égales, et $D_9$ se définit de même avec $90\\,\\%$. Calculer le rapport interdécile $\\frac{D_9}{D_1}$.${pres(1)}`, answer: s,
hint1: 'Trouve d\'abord le rang de chacun des deux déciles dans la liste.', hint2: 'Il y a $10$ valeurs : $10\\,\\%$ correspondent à une valeur, et $90\\,\\%$ à neuf valeurs.',
solution: `$D_1$ est la 1re valeur, soit $${G.formatThousands(l[0])}$ euros, et $D_9$ est la 9e, soit $${G.formatThousands(l[8])}$ euros.\n\n$\\frac{D_9}{D_1} = \\frac{${G.formatThousands(l[8])}}{${G.formatThousands(l[0])}} ${eg(v, 1)} ${tx(s)}$.`
};
},
() => {
const k = rnd(1, 7) / 10, n = pick([2, 2, 3]), x = pick([0.6, 0.7, 0.8, 0.9]), q = pick(RICHESSES), v = r6(k * x + (1 - k) * Math.pow(x, n)), riche = r6(100 * (1 - v)), pop = Math.round(100 * (1 - x));
return {
title: 'Part des plus riches avec une fonction de Lorenz', skill: 'Utiliser une fonction de Lorenz', statement: `La répartition des ${q} d'un pays est modélisée par la fonction de Lorenz $L(x) = ${d(k)}x + ${d(r6(1 - k))}x^${n}$ sur $[0 ; 1]$. Selon ce modèle, quel pourcentage du total revient aux $${pop}\\,\\%$ les **plus riches** ?\n\n*Écrire seulement le nombre, sans l'arrondir.*`, answer: t(riche), acceptedAnswers: [`${t(riche)} %`],
hint1: '$L(x)$ donne la part des **moins** riches. Quelle proportion de la population faut-il donc choisir pour $x$ ?', hint2: `Si l'on met de côté les $${pop}\\,\\%$ les plus riches, il reste $${100 - pop}\\,\\%$ de la population : calcule $L(${d(x)})$.`,
solution: `Les $${100 - pop}\\,\\%$ les moins riches ont la part $L(${d(x)}) = ${d(k)} \\times ${d(x)} + ${d(r6(1 - k))} \\times ${d(x)}^${n} = ${d(v)}$.\n\nLes $${pop}\\,\\%$ les plus riches ont donc $1 - ${d(v)} = ${d(r6(1 - v))}$, soit $${d(riche)}\\,\\%$ du total.`
};
},
() => {
const n = rnd(4, 9), mx = rnd(5, 15), my = rnd(10, 40), nx = mx + pick([-1, 1, 2]), ny = my + pick([-2, -1, 1, 2]), x = nx * (n + 1) - n * mx, y = ny * (n + 1) - n * my;
if (x <= 0 || y <= 0) return null;
return {
title: 'Ajouter un point au nuage', skill: 'Calculer les coordonnées d\'un point moyen', statement: `Un nuage de $${n}$ points a pour point moyen $G(${mx} ; ${my})$. On ajoute le point $A(${x} ; ${y})$. Quelles sont les coordonnées du nouveau point moyen ?\n\n*Écrire la réponse sous la forme (a ; b).*`, answer: `(${nx};${ny})`, placeholder: '(a ; b)',
hint1: 'Le nouveau point moyen n\'est pas le milieu de $[GA]$ : les anciens points sont plus nombreux.', hint2: `Retrouve d'abord la somme des $${n}$ abscisses à partir de leur moyenne. Fais de même pour les ordonnées.`,
solution: `La somme des abscisses était $${n} \\times ${mx} = ${n * mx}$. Elle devient $${n * mx} + ${x} = ${n * mx + x}$ pour $${n + 1}$ points : la moyenne est $\\frac{${n * mx + x}}{${n + 1}} = ${nx}$.\n\nPour les ordonnées : $\\frac{${n} \\times ${my} + ${y}}{${n + 1}} = \\frac{${n * my + y}}{${n + 1}} = ${ny}$.\n\nLe nouveau point moyen est $(${nx} ; ${ny})$.`
};
}
],
3: [
() => {
const c = pick(SERIES), q = serie(c.signe, 1);
if (q.S === 0 || !q.b) return null;
const X = q.xs.map((x) => x - q.mx), Y = q.ys.map((y) => r6(y - q.my));
return {
title: 'Équation de la droite des moindres carrés', skill: 'Déterminer une droite des moindres carrés par le calcul', statement: `${c.s}${tableau(c.X, q.xs, c.Y, q.ys)}Déterminer l'équation de la droite des moindres carrés de $y$ en $x$. Les coefficients sont décimaux : ne pas les arrondir.\n\n*Écrire la réponse sous la forme y = ax + b.*`, answer: `y=${affine(q.a, q.b).replace(/\{,\}/g, ',').replace(/ /g, '')}`, answerType: 'equationDroite', placeholder: 'y = …',
hint1: 'Commence par les deux moyennes, puis par les écarts à ces moyennes.', hint2: 'La pente est $a = \\frac{\\mathrm{cov}(x ; y)}{V(x)}$ et la droite passe par le point moyen.',
solution: `$\\bar{x} = ${q.mx}$ et $\\bar{y} = ${d(q.my)}$.\n\nÉcarts $x_i - \\bar{x}$ : ${signes(X)}. Écarts $y_i - \\bar{y}$ : ${signes(Y)}.\n\n$V(x) = \\frac{4 + 1 + 0 + 1 + 4}{5} = 2$ et $\\mathrm{cov}(x ; y) = \\frac{${plus(X.map((x, i) => r6(x * Y[i])))}}{5} = ${d(r6(q.K / 5))}$.\n\n$a = \\frac{${d(r6(q.K / 5))}}{2} = ${d(q.a)}$ et $b = \\bar{y} - a\\bar{x} = ${d(q.b)}$.\n\nLa droite a pour équation $y = ${affine(q.a, q.b)}$.`
};
},
() => {
const c = pick(SERIES), q = serie(c.signe, 5), s = arrondi(q.r, 2);
if (!s || Math.abs(q.r) > 0.985 || Math.abs(q.r) < 0.6) return null;
return {
title: 'Coefficient de corrélation d\'un nuage', skill: 'Déterminer et interpréter un coefficient de corrélation', statement: `${c.s}${tableau(c.X, q.xs, c.Y, q.ys)}À l'aide de la calculatrice, déterminer le coefficient de corrélation $r$ de cette série.${pres(2)}`, answer: s,
hint1: 'Entre les deux listes dans le menu statistiques, puis demande une régression linéaire.', hint2: 'Contrôle le signe : $r$ est positif si les points montent, négatif s\'ils descendent.',
solution: `$V(x) = 2$, $V(y) = ${d(r6(q.Y2 / 5))}$ et $\\mathrm{cov}(x ; y) = ${d(r6(q.K / 5))}$.\n\n$r = \\frac{\\mathrm{cov}(x ; y)}{\\sqrt{V(x)} \\times \\sqrt{V(y)}} = \\frac{${d(r6(q.K / 5))}}{\\sqrt{2} \\times \\sqrt{${d(r6(q.Y2 / 5))}}} ${eg(q.r, 2)} ${tx(s)}$.\n\nLe nuage est ${q.r > 0 ? 'croissant' : 'décroissant'}.`
};
},
() => {
const c = pick(EXPOS), a = rnd(5, 40) / 100, b = rnd(15, 45) / 10, x = rnd(3, 12), z = r6(a * x + b), y = Math.exp(z), s = arrondi(y, 0);
if (!s || y < 40 || y > 3000) return null;
return {
title: 'Estimation après un changement de variable logarithmique', skill: 'Utiliser un ajustement exponentiel', statement: `${c.s} En posant $z = \\ln y$, on obtient la droite d'ajustement $z = ${affine(a, b, 't')}$. Quelle valeur de $y$ ce modèle donne-t-il pour $t = ${x}$ ?${pres(0)}`, answer: s,
hint1: 'La droite donne $z$, pas $y$. Quelle fonction permet de revenir en arrière ?', hint2: `Calcule d'abord $z$ pour $t = ${x}$, puis $e^z$, sans arrondir $z$.`,
solution: `Pour $t = ${x}$ : $z = ${d(a)} \\times ${x} + ${d(b)} = ${d(z)}$.\n\nComme $z = \\ln y$, on a $y = e^{${d(z)}} ${eg(y, 0)} ${s}$.`
};
},
() => {
const up = Math.random() < 0.65, c = pick(up ? EXPOS : BAISSES), a = (up ? 1 : -1) * rnd(5, 35) / 100, b = rnd(20, 60) / 10, v = 100 * Math.abs(Math.exp(a) - 1), s = arrondi(v, 1);
if (!s) return null;
return {
title: 'Pourcentage d\'évolution d\'un modèle exponentiel', skill: 'Interpréter un ajustement exponentiel', statement: `${c.s} En posant $z = \\ln y$, on obtient la droite d'ajustement $z = ${affine(a, b, 't')}$. Selon ce modèle, de quel pourcentage $y$ ${a > 0 ? 'augmente' : 'diminue'}-t-il chaque ${c.u1} ?\n\n*Écrire seulement le nombre, arrondi au dixième.*`, answer: s, acceptedAnswers: [`${s} %`],
hint1: 'Écris $y$ sous la forme $e^b \\times e^{at}$. Par quel nombre est-il multiplié quand $t$ augmente de $1$ ?', hint2: `Le coefficient multiplicateur est $e^a$. Compare-le à $1$ pour obtenir un pourcentage.`,
solution: `$y = e^{${affine(a, b, 't')}}$ : quand $t$ augmente de $1$, $y$ est multiplié par $e^{${d(a)}} ${eg(Math.exp(a), 4)} ${d(Math.round(Math.exp(a) * 1e4) / 1e4)}$.\n\nCela correspond à une ${a > 0 ? 'augmentation' : 'diminution'} d'environ $${tx(s)}\\,\\%$ chaque ${c.u1}.`
};
},
() => {
const k = rnd(0, 2);
const base = { title: 'Ajustement avec un changement de variable', skill: 'Utiliser un ajustement après un changement de variable' };
if (k === 0) {
const a = rnd(1, 30) / 100, b = rnd(1, 40) / 10, x = pick([10, 20, 30, 40, 50, 60]), y = r6(a * x * x + b);
return { ...base, statement: `La distance $y$, en mètres, parcourue par un chariot est étudiée en fonction du temps $x$, en secondes. En posant $t = x^2$, on obtient la droite d'ajustement $y = ${affine(a, b, 't')}$. Quelle valeur de $y$ ce modèle donne-t-il pour $x = ${x}$ ?`, answer: t(y),
hint1: 'La droite utilise la variable $t$, et non $x$. Quelle est la valeur de $t$ ici ?', hint2: `Calcule $t = ${x}^2$, puis remplace $t$ dans l'équation de la droite.`,
solution: `Pour $x = ${x}$, $t = ${x}^2 = ${x * x}$.\n\n$y = ${d(a)} \\times ${x * x} + ${d(b)} = ${d(y)}$.` };
}
if (k === 1) {
const a = rnd(1, 9) / 10, b = rnd(8, 14), x = rnd(2, 10), z = r6(b - a * x);
if (z < 1) return null;
return { ...base, statement: `Un réservoir se vide. On relève la hauteur d'eau $y$, en cm, au bout de $t$ minutes. En posant $z = \\sqrt{y}$, on obtient la droite d'ajustement $z = ${affine(-a, b, 't')}$. Quelle hauteur d'eau ce modèle donne-t-il pour $t = ${x}$ ?`, answer: t(z * z),
hint1: 'La droite donne $z$, c\'est-à-dire la racine carrée de la hauteur.', hint2: `Calcule $z$ pour $t = ${x}$, puis utilise $y = z^2$.`,
solution: `Pour $t = ${x}$ : $z = -${d(a)} \\times ${x} + ${b} = ${d(z)}$.\n\n$y = z^2 = ${d(z)}^2 = ${d(r6(z * z))}$ cm.` };
}
const a = rnd(1, 9), b = rnd(1, 12), x = rnd(2, 9), z = a * x + b;
return { ...base, statement: `Dans une expérience, une grandeur $y$ diminue quand $x$ augmente. En posant $z = \\frac{1}{y}$, on obtient la droite d'ajustement $z = ${affine(a, b)}$. Quelle valeur de $y$ ce modèle donne-t-il pour $x = ${x}$ ?${EXACT}`, answer: qa(1, z),
hint1: 'La droite donne $z$, c\'est-à-dire l\'inverse de $y$.', hint2: `Calcule $z$ pour $x = ${x}$, puis prends son inverse.`,
solution: `Pour $x = ${x}$ : $z = ${a} \\times ${x} + ${b} = ${z}$.\n\nComme $z = \\frac{1}{y}$, on a $y = \\frac{1}{${z}}$.` };
},
() => {
const k = rnd(1, 8), n = pick([2, 3, 4]), q = pick(RICHESSES), N = (10 - k) * (n - 1), D = 10 * (n + 1), [in_, id_] = G.simplifyFraction(k * (n + 1) + 2 * (10 - k), 20 * (n + 1));
return {
title: 'Indice de Gini d\'une fonction de Lorenz', skill: 'Calculer un indice de Gini avec une intégrale', statement: `La répartition des ${q} d'un pays est modélisée par la fonction de Lorenz $L(x) = ${d(k / 10)}x + ${d((10 - k) / 10)}x^${n}$ sur $[0 ; 1]$. Calculer l'indice de Gini de ce pays.${EXACT}`, answer: qa(N, D),
hint1: 'L\'indice de Gini se calcule à partir de l\'aire située sous la courbe de Lorenz.', hint2: `$G = 1 - 2\\displaystyle\\int_0^1 L(x)\\,dx$. Une primitive de $x^${n}$ est $\\frac{x^${n + 1}}{${n + 1}}$.`,
solution: `$\\displaystyle\\int_0^1 L(x)\\,dx = \\frac{${d(k / 10)}}{2} + \\frac{${d((10 - k) / 10)}}{${n + 1}} = ${ff(in_, id_)}$.\n\n$G = 1 - 2 \\times ${ff(in_, id_)} = ${ff(N, D)}$.`
};
}
],
4: [
() => {
const s = [rnd(3, 9)];
for (let i = 1; i < 4; i++) s.push(s[i - 1] + rnd(2, 8));
const c = cumul(s), last = 100 - c[4], q = pick(RICHESSES);
if (last <= s[3] + 2 || last > 60) return null;
const S = c[1] + c[2] + c[3] + c[4], aire = r6(0.2 * (S / 100 + 0.5)), g = r6(1 - 2 * aire);
return {
title: 'Indice de Gini d\'une ligne polygonale', skill: 'Calculer un indice de Gini avec des trapèzes', statement: `Le tableau donne la part cumulée des ${q} détenue par les moins riches d'une population.${tableau('Population la moins riche', [20, 40, 60, 80, 100].map((v) => `${v}\\,\\%`), `Part des ${q}`, [...c.slice(1), 100].map((v) => `${v}\\,\\%`))}On relie le point $(0 ; 0)$ et ces cinq points par une ligne polygonale. Calculer l'indice de Gini correspondant.\n\n*Donner la valeur exacte, en écriture décimale.*`, answer: t(g),
hint1: 'Découpe l\'aire sous la ligne polygonale en cinq trapèzes de même largeur (le premier est un triangle).', hint2: 'Un trapèze a pour aire $0{,}2 \\times \\frac{u + v}{2}$, où $u$ et $v$ sont ses hauteurs, écrites en décimal. Ensuite $G = 1 - 2 \\times \\text{aire}$.',
solution: `Les hauteurs successives sont $0$, ${c.slice(1).map((v) => `$${d(v / 100)}$`).join(', ')} et $1$.\n\nEn additionnant les cinq trapèzes, chaque hauteur intermédiaire compte deux fois avec le facteur $\\frac{1}{2}$ : l'aire est $0{,}2 \\times \\bigl(${c.slice(1).map((v) => d(v / 100)).join(' + ')} + \\frac{1}{2}\\bigr) = ${d(aire)}$.\n\n$G = 1 - 2 \\times ${d(aire)} = ${d(g)}$.`
};
},
() => {
const al = rnd(3, 12), N = al - 1, D = al + 1, q = pick(RICHESSES);
return {
title: 'Retrouver une fonction de Lorenz', skill: 'Résoudre un problème avec un indice de Gini', statement: `On modélise la répartition des ${q} d'un pays par la fonction $L(x) = x^{\\alpha}$ sur $[0 ; 1]$, où $\\alpha$ est un entier supérieur ou égal à $2$. L'indice de Gini de ce pays est $${ff(N, D)}$. Déterminer $\\alpha$.`, answer: String(al),
hint1: 'Exprime d\'abord l\'indice de Gini en fonction de $\\alpha$, à l\'aide d\'une intégrale.', hint2: 'On trouve $G = 1 - \\frac{2}{\\alpha + 1}$. Il reste une équation d\'inconnue $\\alpha$.',
solution: `$\\displaystyle\\int_0^1 x^{\\alpha}\\,dx = \\frac{1}{\\alpha + 1}$, donc $G = 1 - \\frac{2}{\\alpha + 1}$.\n\nOn résout $1 - \\frac{2}{\\alpha + 1} = ${ff(N, D)}$ : $\\frac{2}{\\alpha + 1} = ${ff(2, D)}$, donc $\\alpha + 1 = ${D}$ et $\\alpha = ${al}$.`
};
},
() => {
const c = pick(EXPOS), a = rnd(5, 30) / 100, b = rnd(20, 50) / 10, S = pick([200, 300, 500, 800, 1000, 1500, 2000, 5000]), x = (Math.log(S) - b) / a, n = Math.ceil(x);
if (Math.abs(x - Math.round(x)) < 0.03 || x < 3 || x > 40) return null;
return {
title: 'Seuil atteint avec un modèle exponentiel', skill: 'Déterminer un seuil avec un ajustement exponentiel', statement: `${c.s} En posant $z = \\ln y$, on obtient la droite d'ajustement $z = ${affine(a, b, 't')}$. Selon ce modèle, quelle est la plus petite valeur **entière** de $t$ pour laquelle $y$ dépasse $${G.formatThousands(S)}$ ?`, answer: String(n),
hint1: 'La condition porte sur $y$, mais la droite donne $\\ln y$. Transforme la condition.', hint2: `Résous $${affine(a, b, 't')} > \\ln(${G.formatThousands(S)})$, puis prends le premier entier qui convient.`,
solution: `$y > ${G.formatThousands(S)} \\iff \\ln y > \\ln(${G.formatThousands(S)}) \\iff ${affine(a, b, 't')} > \\ln(${G.formatThousands(S)})$.\n\n$t > \\frac{\\ln(${G.formatThousands(S)}) - ${d(b)}}{${d(a)}} ${eg(x, 2)} ${d(Math.round(x * 100) / 100)}$.\n\nLe premier entier qui convient est $${n}$.`
};
},
() => {
const [s, X, Y, m] = pick([
['On mesure la tension $y$, en volts, aux bornes d\'une résistance selon l\'intensité $x$, en dixièmes d\'ampère.', '$x_i$', '$y_i$', rnd(4, 9)],
['On mesure l\'allongement $y$ d\'un ressort, en mm, selon la masse suspendue $x$, en hectogrammes.', '$x_i$', '$y_i$', rnd(5, 25)],
['On mesure la distance $y$ parcourue par un drone, en mètres, selon la durée de vol $x$, en secondes.', '$x_i$', '$y_i$', rnd(4, 15)]
]);
const xs = pick([[1, 2, 3, 4], [1, 2, 3, 5], [2, 3, 4, 5], [1, 3, 4, 6]]), ys = xs.map((x) => m * x + rnd(-2, 2)), P = xs.map((x, i) => x * ys[i]), A = P.reduce((u, v) => u + v, 0), B = xs.reduce((u, x) => u + x * x, 0), v = A / B, s2 = A % B && [ys.reduce((u, y) => u + y, 0) / xs.reduce((u, x) => u + x, 0), ys.reduce((u, y, i) => u + y / xs[i], 0) / 4].every((w) => Math.abs(w - v) > 0.011) ? arrondi(v, 2) : '';
if (!s2) return null;
return {
title: 'Droite passant par l\'origine et moindres carrés', skill: 'Minimiser une somme de carrés avec un trinôme', statement: `${s}${tableau(X, xs, Y, ys)}La théorie prévoit une relation de proportionnalité $y = ax$. Déterminer la valeur de $a$ qui rend minimale la somme $S(a) = \\displaystyle\\sum (y_i - ax_i)^2$.${pres(2)}`, answer: s2,
hint1: 'Développe $S(a)$ : c\'est un trinôme du second degré dont la variable est $a$.', hint2: 'Un trinôme $Aa^2 - 2Ba + C$, avec $A > 0$, est minimal pour $a = \\frac{B}{A}$. Ici, $A = \\sum x_i^2$ et $B = \\sum x_iy_i$.',
solution: `$S(a) = a^2\\sum x_i^2 - 2a\\sum x_iy_i + \\sum y_i^2$ est minimale pour $a = \\frac{\\sum x_iy_i}{\\sum x_i^2}$.\n\n$\\sum x_iy_i = ${P.join(' + ')} = ${A}$ et $\\sum x_i^2 = ${xs.map((x) => x * x).join(' + ')} = ${B}$.\n\n$a = \\frac{${A}}{${B}} ${eg(v, 2)} ${tx(s2)}$.`
};
},
() => {
const c = pick(SERIES), q = serie(c.signe, 2);
if (q.S < 0.5 || Math.abs(q.xs.reduce((u, x, i) => u + Math.abs(q.ys[i] - q.a * x - q.b), 0) - q.S) < 1e-6) return null;
return {
title: 'Plus petite somme des carrés', skill: 'Comprendre le critère des moindres carrés', statement: `${c.s}${tableau(c.X, q.xs, c.Y, q.ys)}Parmi toutes les droites, la droite des moindres carrés de $y$ en $x$ est celle qui rend minimale la somme des carrés des écarts verticaux. Calculer cette somme minimale.\n\n*Donner la valeur exacte, en écriture décimale.*`, answer: t(q.S),
hint1: 'Détermine d\'abord l\'équation de la droite des moindres carrés, sans arrondir ses coefficients.', hint2: 'Calcule ensuite l\'écart de chaque point à cette droite, puis additionne les carrés.',
solution: `La droite des moindres carrés a pour équation $y = ${affine(q.a, q.b)}$.\n\nElle donne les valeurs ${signes(q.xs.map((x) => r6(q.a * x + q.b)))}, donc les écarts sont ${signes(q.xs.map((x, i) => r6(q.ys[i] - q.a * x - q.b)))}.\n\nLa somme de leurs carrés est $${d(q.S)}$. Toute autre droite donne une somme plus grande.`
};
},
() => {
const up = Math.random() < 0.65, a = rnd(3, 45) / 100, v = Math.LN2 / a, s = arrondi(v, 1), b = rnd(20, 70) / 10;
const c = pick(up ? EXPOS : BAISSES);
if (!s) return null;
return {
title: 'Temps de doublement ou de division par deux', skill: 'Interpréter un ajustement exponentiel', statement: `${c.s} En posant $z = \\ln y$, on obtient la droite d'ajustement $z = ${affine(up ? a : -a, b, 't')}$. Selon ce modèle, au bout de combien de temps, en ${c.u}, la valeur de $y$ est-elle ${up ? 'multipliée' : 'divisée'} par $2$ ?${pres(1)}`, answer: s,
hint1: 'Écris $y$ sous la forme $k \\times e^{at}$. La durée cherchée ne dépend pas de $k$.', hint2: up ? `Il faut résoudre $e^{${d(a)}t} = 2$ avec la fonction $\\ln$.` : `Il faut résoudre $e^{-${d(a)}t} = \\frac{1}{2}$ avec la fonction $\\ln$.`,
solution: up ? `$y = e^{${d(b)}} \\times e^{${d(a)}t}$. La valeur de départ est doublée quand $e^{${d(a)}t} = 2$, soit $t = \\frac{\\ln 2}{${d(a)}} ${eg(v, 1)} ${tx(s)}$ ${c.u}.` : `$y = e^{${d(b)}} \\times e^{-${d(a)}t}$. La valeur de départ est divisée par $2$ quand $e^{-${d(a)}t} = \\frac{1}{2}$, soit $-${d(a)}t = -\\ln 2$, donc $t = \\frac{\\ln 2}{${d(a)}} ${eg(v, 1)} ${tx(s)}$ ${c.u}.`
};
}
]
};
const generer = (familles, tier) => { const T4 = familles[tier] ? tier : 1; return Object.assign({ tier: T4 }, tirer(pick(familles[T4]))); };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generateTC2(tier) { return Object.assign({ chapterId: 'TC2' }, generer(TC2, this.resolveTier(tier))); }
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
const plus = G.atelier.plus;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const prenom = G.atelier.prenom;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const repere = G.atelierFigures.repere;
const rect = G.atelierFigures.rect;
const ligne = G.atelierFigures.ligne;
const point = G.atelierFigures.point;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const ar = (x, n = 6) => Math.round(x * 10 ** n) / 10 ** n;
const som = (l) => l.reduce((s, v) => s + v, 0), moy = (l) => som(l) / l.length;
const reg = (x, y) => { const mx = moy(x), my = moy(y), c = moy(x.map((v, i) => (v - mx) * (y[i] - my))), V = moy(x.map((v) => (v - mx) ** 2)), W = moy(y.map((v) => (v - my) ** 2)); return { mx, my, c, V, W, a: c / V, b: my - c / V * mx, r: c / Math.sqrt(V * W) }; };
const aff = (a, b, x = 'x') => `${a === 1 ? '' : a === -1 ? '-' : nb(a)}${x}${b ? ` ${plus(b)}` : ''}`;
const NEUTRE = 'Refais le calcul de cette ligne à partir de ce qui la précède, puis contrôle aussi les autres lignes : une seule contient la première erreur.';
const CACHEES = [
['Dans les communes d\'un département, plus il y a de boulangeries, plus il y a de salons de coiffure.', 'les boulangeries', 'les salons de coiffure', 'Le nombre d\'habitants', [['Le prix du pain', 1], ['Le prix d\'une coupe de cheveux', 2], ['L\'âge du maire', 0]]],
['Plus on envoie de pompiers sur un incendie, plus les dégâts sont importants.', 'le nombre de pompiers', 'les dégâts', 'L\'étendue du feu à l\'arrivée des secours', [['L\'âge du chef des pompiers', 0], ['Le prix des objets brûlés', 2], ['La couleur des camions', 0]]],
['Chez les enfants de $3$ à $12$ ans, plus le vocabulaire est riche, plus la masse est élevée.', 'le vocabulaire', 'la masse', 'L\'âge de l\'enfant', [['Le nombre de livres à la maison', 1], ['Le nombre de goûters par jour', 2], ['La première lettre du prénom', 0]]],
['Les semaines où l\'on vend le plus de gants sont aussi celles où il y a le plus de malades de la grippe.', 'les ventes de gants', 'la grippe', 'La température extérieure', [['Le prix des gants', 1], ['La proportion de personnes vaccinées', 2], ['Le résultat des matchs de football', 0]]],
['Les jours où l\'on vend le plus de parapluies sont aussi ceux où il y a le plus d\'accidents de la route.', 'les ventes de parapluies', 'les accidents', 'La quantité de pluie', [['Le prix des parapluies', 1], ['L\'état des freins des voitures', 2], ['La phase de la Lune', 0]]],
['Dans le monde, les pays où il y a le plus de téléviseurs par habitant sont aussi ceux où l\'on vit le plus longtemps.', 'le nombre de téléviseurs', 'la durée de vie', 'Le niveau de richesse du pays', [['Le prix des téléviseurs', 1], ['La proportion de fumeurs', 2], ['Le nombre de lettres du nom du pays', 0]]],
['Dans une ville, plus une maison a de cheminées, plus sa consommation d\'eau est élevée.', 'le nombre de cheminées', 'la consommation d\'eau', 'La taille de la maison', [['Le goût du premier propriétaire pour les feux de bois', 1], ['La présence d\'une fuite sur un robinet', 2], ['Le numéro de la maison dans la rue', 0]]],
['Les mois où l\'on vend le plus de crème solaire sont aussi ceux où il y a le plus de feux de forêt.', 'les ventes de crème', 'les feux de forêt', 'L\'ensoleillement', [['Le prix de la crème', 1], ['Le nettoyage des sous-bois', 2], ['La couleur des tubes de crème', 0]]],
['Dans les écoles d\'un département, plus il y a d\'enseignants, plus il y a d\'objets perdus.', 'le nombre d\'enseignants', 'les objets perdus', 'Le nombre d\'élèves', [['Le salaire des enseignants', 1], ['La présence de noms sur les vêtements', 2], ['La couleur du portail', 0]]],
['Chez les adultes, plus on a de cheveux gris, plus on a de petits-enfants.', 'les cheveux gris', 'le nombre de petits-enfants', 'L\'âge de la personne', [['L\'usage d\'une coloration', 1], ['Le nombre d\'enfants', 2], ['Le numéro de téléphone', 0]]],
['Dans un archipel, plus une île a de phares, plus elle abrite d\'espèces d\'oiseaux.', 'le nombre de phares', 'les espèces d\'oiseaux', 'La superficie de l\'île', [['Le trafic des bateaux', 1], ['La présence de chats errants', 2], ['La première lettre du nom de l\'île', 0]]],
['Sur une plage, les jours où l\'on vend le plus de glaces sont aussi ceux où les secouristes interviennent le plus souvent.', 'les ventes de glaces', 'les interventions', 'La température de l\'air', [['Le prix des glaces', 1], ['La force des courants', 2], ['La couleur du poste de secours', 0]]],
['Dans une école primaire, plus un élève chausse grand, plus il lit vite.', 'la pointure', 'la vitesse de lecture', 'L\'âge de l\'élève', [['L\'épaisseur des chaussettes', 1], ['Le nombre de livres empruntés', 2], ['Le numéro de sa place', 0]]],
['Les soirs où il y a le plus de voitures garées près d\'un stade sont aussi ceux où l\'on vend le plus de sandwichs dans le quartier.', 'le nombre de voitures garées', 'les ventes de sandwichs', 'Le nombre de spectateurs du match', [['Le prix du parking', 1], ['La recette des sandwichs', 2], ['La couleur des maillots', 0]]],
['Dans une ville de montagne, les semaines où l\'on vend le plus de soupe sont aussi celles où il y a le plus de batteries de voiture en panne.', 'les ventes de soupe', 'les pannes de batterie', 'Le froid', [['Le prix des légumes', 1], ['L\'âge des voitures', 2], ['Le nom des rues', 0]]],
['Après des randonnées de longueurs variées, plus un marcheur a bu d\'eau, plus il a d\'ampoules aux pieds.', 'la quantité d\'eau bue', 'le nombre d\'ampoules', 'La distance parcourue', [['La taille de la gourde', 1], ['L\'état des chaussures', 2], ['La couleur du sac à dos', 0]]],
['Parmi les romans d\'une bibliothèque, plus un livre est lourd, plus on met de temps à le lire.', 'la masse du livre', 'le temps de lecture', 'Le nombre de pages', [['L\'épaisseur de la couverture', 1], ['La difficulté du vocabulaire', 2], ['La première lettre du titre', 0]]],
['Dans une entreprise, les jours où l\'on boit le plus de café sont aussi ceux où l\'imprimante tombe le plus souvent en panne.', 'la consommation de café', 'les pannes de l\'imprimante', 'Le nombre de personnes présentes', [['Le prix du café', 1], ['La qualité du papier', 2], ['La couleur des tasses', 0]]],
['D\'une année à l\'autre, la hauteur d\'un cerisier et la taille de l\'enfant des voisins augmentent ensemble.', 'la hauteur du cerisier', 'la taille de l\'enfant', 'Le temps écoulé', [['La qualité de la terre du jardin', 1], ['L\'alimentation de l\'enfant', 2], ['Le nom du chien des voisins', 0]]],
['Dans une chaîne de restaurants, plus un restaurant reçoit d\'avis sur Internet, plus il jette de nourriture.', 'le nombre d\'avis', 'la quantité de nourriture jetée', 'Le nombre de clients', [['La présence d\'une affiche qui demande un avis', 1], ['La taille des portions', 2], ['Le prénom du cuisinier', 0]]],
['Le long d\'une avenue, les heures les plus bruyantes sont aussi celles où l\'air est le plus pollué.', 'le bruit', 'la pollution de l\'air', 'Le nombre de véhicules qui passent', [['La présence de musiciens de rue', 1], ['Les fumées d\'une chaufferie voisine', 2], ['Le nom de l\'avenue', 0]]],
['Dans une forêt, les parcelles où l\'on ramasse le plus de champignons sont aussi celles où l\'on voit le plus d\'escargots.', 'la récolte de champignons', 'le nombre d\'escargots', 'L\'humidité du sol', [['Le nombre de cueilleurs', 1], ['La présence de hérissons', 2], ['Le numéro de la parcelle', 0]]],
['Dans les ports de pêche d\'une région, plus il y a de mouettes, plus il y a de camions réfrigérés.', 'le nombre de mouettes', 'le nombre de camions réfrigérés', 'La quantité de poisson débarquée', [['La présence de falaises où nicher', 1], ['Le prix du gazole', 2], ['Le nom des bateaux', 0]]],
['En hiver, dans un village, les nuits où l\'on voit le plus d\'étoiles sont aussi celles où il gèle le plus fort.', 'le nombre d\'étoiles visibles', 'la force du gel', 'L\'absence de nuages', [['L\'éclairage des rues', 1], ['La température de la veille', 2], ['Le jour de la semaine', 0]]],
['Dans un zoo, plus un animal mange, plus son enclos est grand.', 'la quantité de nourriture', 'la surface de l\'enclos', 'La taille de l\'animal', [['Le goût de la nourriture', 1], ['La place disponible dans le zoo', 2], ['Le prénom de l\'animal', 0]]],
['Parmi des voyageurs en train, plus le billet a coûté cher, plus le voyageur a lu de pages pendant le trajet.', 'le prix du billet', 'le nombre de pages lues', 'La longueur du trajet', [['La date d\'achat du billet', 1], ['Le bruit dans la voiture', 2], ['Le numéro du siège', 0]]],
['Dans un club de tennis, plus un joueur a usé de paires de chaussures, plus il gagne de matchs.', 'le nombre de paires usées', 'le nombre de victoires', 'Le temps passé à jouer', [['La solidité des chaussures', 1], ['Le niveau des adversaires', 2], ['La couleur de la raquette', 0]]]
];
const PENTES = [
{ s: 'la consommation $y$ de chauffage d\'une maison, en kWh par jour, selon la température extérieure $x$, en °C', X: 'la température', ux: '°C', Y: 'la consommation', uy: 'kWh', a: () => -rnd(15, 40) / 10, b: () => rnd(60, 90) },
{ s: 'le loyer mensuel $y$ d\'un appartement, en euros, selon sa surface $x$, en m²', X: 'la surface', ux: 'm²', Y: 'le loyer', uy: '€', a: () => rnd(8, 15), b: () => rnd(120, 250) },
{ s: 'le temps $y$ mis pour courir $10$ km, en min, selon la distance $x$ d\'entraînement par semaine, en km', X: 'la distance d\'entraînement', ux: 'km', Y: 'le temps', uy: 'min', a: () => -rnd(2, 6) / 10, b: () => rnd(62, 70) },
{ s: 'la hauteur $y$ d\'un bambou, en cm, selon son âge $x$, en jours', X: 'l\'âge', ux: 'jour', Y: 'la hauteur', uy: 'cm', a: () => rnd(20, 60) / 10, b: () => rnd(8, 25) },
{ s: 'la masse $y$ d\'un chiot, en kg, selon son âge $x$, en semaines', X: 'l\'âge', ux: 'semaine', Y: 'la masse', uy: 'kg', a: () => rnd(4, 9) / 10, b: () => rnd(11, 25) / 10 }
];
const ETUDES = [
{ s: 'la durée moyenne $x$ de sommeil, en heures par nuit, et le temps de réaction $y$, en millisecondes, de $60$ conducteurs', X: 'la durée de sommeil', Y: 'le temps de réaction', a: () => -rnd(8, 20), b: () => rnd(38, 45) * 10, m: () => rnd(6, 8) },
{ s: 'la durée $x$ passée devant un écran, en heures par jour, et la durée $y$ de sommeil, en minutes par nuit, de $80$ lycéens', X: 'la durée d\'écran', Y: 'la durée de sommeil', a: () => -rnd(8, 18), b: () => rnd(48, 54) * 10, m: () => rnd(3, 5) },
{ s: 'la durée $x$ de sport, en heures par semaine, et le nombre $y$ de pompes réussies d\'affilée, chez $50$ élèves', X: 'la durée de sport', Y: 'le nombre de pompes', a: () => rnd(2, 4), b: () => rnd(5, 12), m: () => rnd(3, 6) },
{ s: 'la durée $x$ de lecture, en heures par semaine, et le score $y$ à un test de vocabulaire noté sur $100$, de $70$ élèves', X: 'la durée de lecture', Y: 'le score', a: () => rnd(3, 6), b: () => rnd(35, 50), m: () => rnd(2, 5) }
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TC2(q, o) {
const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ''), lu = (t) => Number(t.replace(/\{,\}/g, '.').replace(/\\,/g, '')), v = (re) => { const m = s.match(re); return m ? lu(m[1]) : NaN; };
const D = (x, n = 6) => o.decimal(ar(x, n), n), N = '(-?\\d[\\d{},\\\\]*)';
const eq = () => { const m = s.match(/[yz] = (-?[\d{},]*)[xt](?: ([+-]) ([\d{},\\]+))?\$/) || []; return [m[1] === '' ? 1 : m[1] === '-' ? -1 : lu(m[1] || 'x'), m[3] ? (m[2] === '-' ? -1 : 1) * lu(m[3]) : 0]; };
const lignes = s.split('\n').filter((l) => /^\| /.test(l) && /\d/.test(l) && !/---/.test(l)).map((l) => l.split('|').slice(2, -1).map((c) => lu(c.replace(/[$\s%]|\\%/g, '').replace(/\\,$/, ''))));
const [xs = [], ys = []] = lignes, t0 = v(/pour \$[xt] = (-?[\d{},]+)\$ \?/);
switch (q.title) {
case 'Coordonnées du point moyen': case 'Révisions et résultats': {
const mil = (l) => { const u = [...l].sort((a, b) => a - b), n = u.length; return n % 2 ? u[(n - 1) / 2] : (u[n / 2 - 1] + u[n / 2]) / 2; }, bout = (l) => (l[0] + l[l.length - 1]) / 2, c = (f) => `(${D(f(xs))};${D(f(ys))})`, juste = (f) => [xs, ys].some((l) => ar(f(l) - moy(l)) === 0);
return [{ a: c(som), m: 'Tu as additionné les abscisses, puis les ordonnées. Il reste à diviser chaque somme par le nombre de points.' }]
.concat(juste(mil) ? [] : [{ a: c(mil), m: 'Ce sont les médianes. Les coordonnées du point moyen sont des moyennes : on utilise toutes les valeurs.' }], juste(bout) ? [] : [{ a: c(bout), m: 'C\'est le milieu du premier et du dernier point. Le point moyen tient compte de tous les points du nuage.' }]);
}
case 'Faire une estimation avec une droite d\'ajustement': case 'Vitesse à vélo et vent de face': {
const [a, b] = eq(), x = q.title[0] === 'V' ? 15 : t0;
return [{ a: D(a * x), m: 'C\'est le produit de la pente par $x$. Il reste à ajouter l\'ordonnée à l\'origine.' }, { a: D((a + b) * x), m: 'Tu as additionné avant de multiplier. La multiplication est prioritaire.' },
{ a: D(-a * x + b), m: 'Relis le signe de la pente dans l\'équation, puis refais la multiplication.' }, { a: D((x - b) / a, 2), m: 'Tu as remplacé $y$ par la valeur donnée. C\'est $x$ qui est connu ici.' }];
}
case 'Lire un nuage et situer son point moyen': {
const P = [...(q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1].matchAll(/\((\d+) ; (\d+)\)/g)].map((m) => [+m[1], +m[2]]), i = /abscisse/.test(s) ? 0 : 1, l = P.map((p) => p[i]), k = P.map((p) => p[1 - i]);
return [{ a: D(moy(k)), m: 'Tu as pris l\'autre coordonnée. L\'abscisse se lit sur l\'axe horizontal, l\'ordonnée sur l\'axe vertical.' }, { a: D(som(l)), m: 'C\'est la somme des valeurs lues. Il reste à diviser par le nombre de points.' },
{ a: D((Math.min(...l) + Math.max(...l)) / 2), m: 'C\'est le milieu entre la plus petite et la plus grande valeur. La moyenne tient compte de tous les points.' }];
}
case 'Interpolation ou extrapolation ?': {
const [u, w] = (s.match(/entre[^$]*\$([\d{},]+)\$ et \$([\d{},]+)\$/) || []).slice(1).map(lu), n = o.nombres(s).filter((x) => x !== u && x !== w), x = n[n.length - 1];
return [{ a: x > u && x < w ? 'extrapolation' : 'interpolation', m: 'Place la valeur demandée par rapport aux deux valeurs extrêmes observées. « Inter » veut dire « entre », « extra » veut dire « en dehors ».' }];
}
case 'Ordonnée à l\'origine et point moyen': {
const [a] = eq().map((x, i) => (i ? 0 : v(/y = (-?[\d{},]*)x \+ b/))), [, x, y] = (s.match(/G\((\d+) ; (\d+)\)/) || []).map(Number), p = Number.isNaN(a) ? (/y = -x/.test(s) ? -1 : 1) : a;
return [{ a: D(y + p * x), m: `Écris que $G$ est sur la droite, puis isole $b$ : il faut **soustraire** le produit $a\\bar{x}$, avec son signe.` }, { a: D(x - p * y), m: 'Tu as échangé les coordonnées de $G$. La première remplace $x$, la seconde remplace $y$.' }, { a: D(p * x), m: 'C\'est le produit de la pente par l\'abscisse de $G$. Il reste à utiliser son ordonnée.' }];
}
case 'Lire une courbe de Lorenz': case 'La part des plus riches': {
const c = [...(q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1].matchAll(/\((\d+)(?: %)? ; (\d+)(?: %)?\)/g)].map((m) => [+m[1], +m[2]]), L0 = (x) => (c.find((p) => p[0] === x) || [0, NaN])[1], pop = v(/aux \$(\d+)\\,/) || 40, riches = /plus riches/.test(s);
return (riches ? [{ a: String(L0(100 - pop)), m: 'C\'est la part de ceux qui restent, les moins riches. Les plus riches ont tout le reste du total.' }, { a: String(L0(pop)), m: `Tu as lu la part des $${pop}\\,\\%$ les **moins** riches : l'axe horizontal range la population en commençant par eux.` }]
: [{ a: String(100 - L0(pop)), m: 'Tu as soustrait la valeur lue de $100$. La courbe donne déjà la part des moins riches.' }])
.concat([{ a: String(pop), m: 'C\'est la proportion de la population. On demande sa part du total : elle se lit sur l\'axe vertical.' }]);
}
case 'Écart entre un point et la droite': {
const [a, b] = eq(), x = v(/Pour \$x = (\d+)\$/), y = v(new RegExp(`observé \\$y = ${N}\\$`)), p = a * x + b;
return [{ a: D(p - y), m: 'Tu as calculé dans l\'autre sens. L\'énoncé demande « observée moins donnée par la droite », dans cet ordre.' }, { a: D(p), m: 'C\'est la valeur donnée par la droite. Il reste à la comparer à la valeur observée.' }, { a: D(y - a * x), m: 'Tu as oublié l\'ordonnée à l\'origine en calculant la valeur donnée par la droite.' }];
}
case 'Pente de la droite des moindres carrés': {
const c = v(new RegExp(`cov\\}\\(x ; y\\) = ${N}\\$`)), V = v(new RegExp(`V\\(x\\) = ${N}\\$`)), x = v(new RegExp(`bar\\{x\\} = ${N}\\$`)), y = v(new RegExp(`bar\\{y\\} = ${N}\\$`));
return [{ a: ar(V / c), m: 'Tu as divisé la variance par la covariance. C\'est l\'inverse : la variance de $x$ est au dénominateur.' }, { a: D(c * V), m: 'Tu as multiplié. La pente est un quotient : une variation de $y$ **par** unité de $x$.' }, { a: ar(y / x), m: 'Tu as divisé les deux moyennes. Ce serait la pente d\'une droite passant par l\'origine et par $G$, pas celle des moindres carrés.' }, { a: D(y - c / V * x), m: 'C\'est l\'ordonnée à l\'origine $b$. On demande la pente.' }];
}
case 'De la covariance à la droite':
return [{ a: 'y=-1,5x+20', m: 'Attention au signe : $b = \\bar{y} - a\\bar{x}$, et $a$ est négatif.' }, { a: 'y=-1,5x+35', m: 'La pente est calculée, mais $\\bar{y}$ n\'est pas l\'ordonnée à l\'origine. La droite passe par $G$ : utilise ses deux coordonnées.' }, { a: 'y=50x-1,5', m: 'Tu as échangé la pente et l\'ordonnée à l\'origine. La pente multiplie $x$.' }];
case 'Coefficient de corrélation à partir des écarts types': case 'Un nuage bien aligné ?': {
const c = v(new RegExp(`cov\\}\\(x ; y\\) = ${N}\\$`)), a = v(new RegExp(`sigma\\(x\\) = ${N}\\$`)), b = v(new RegExp(`sigma\\(y\\) = ${N}\\$`));
return [{ a: D(c / (a + b), 2), m: 'Tu as divisé par la somme des écarts types. On divise par leur produit.' }, { a: D(c / a * b, 2), m: 'Tu as divisé par $\\sigma(x)$, puis multiplié par $\\sigma(y)$. Mets le produit des deux écarts types entre parenthèses.' }, { a: D(c / a, 2), m: 'Tu n\'as divisé que par $\\sigma(x)$. Le coefficient $r$ est toujours compris entre $-1$ et $1$ : il manque un facteur au dénominateur.' },
{ a: D(c / (a * a), 2), m: 'C\'est la pente $a$ de la droite. Pour $r$, on divise par $\\sigma(x) \\times \\sigma(y)$.' }, { a: D(c / Math.sqrt(a * b), 2), m: 'Tu as pris la racine carrée du produit. Les écarts types sont déjà des racines carrées de variances.' }];
}
case 'Covariance à partir des moyennes': {
const m = v(new RegExp(`overline\\{xy\\} = ${N}\\$`)), x = v(new RegExp(`bar\\{x\\} = ${N}\\$`)), y = v(new RegExp(`bar\\{y\\} = ${N}\\$`));
return [{ a: D(x * y - m), m: 'Tu as soustrait dans l\'autre sens. On part de la moyenne des produits.' }, { a: D(x * y), m: 'C\'est le produit des deux moyennes. Il reste à le comparer à la moyenne des produits.' }, { a: D(m - x - y), m: 'Tu as soustrait les deux moyennes. C\'est leur **produit** qu\'il faut soustraire.' }, { a: D(m / (x * y), 2), m: 'Tu as divisé. La covariance est une différence.' }];
}
case 'Seuil atteint avec un ajustement affine': {
const [a, b] = eq(), S = v(/dépasse \$([\d\\,]+)\$/), n = Math.ceil((S - b) / a);
return [{ a: String(n - 1), m: 'Calcule la valeur du modèle pour ce $t$ : elle ne dépasse pas encore le seuil.' }, { a: String(2020 + n), m: 'C\'est une année. On demande $t$, le nombre d\'années écoulées depuis 2020.' }, { a: String(Math.ceil(S / a)), m: 'Tu as oublié l\'ordonnée à l\'origine : soustrais-la du seuil avant de diviser.' }, { a: D((S - b) / a, 1), m: 'C\'est la solution de l\'équation, arrondie. On demande un nombre **entier** d\'années.' }];
}
case 'Somme des carrés des écarts': {
const [a, b] = eq(), e = xs.map((x, i) => ys[i] - a * x - b), S = som(e.map((x) => x * x));
return [{ a: D(som(e.map(Math.abs))), m: 'Tu as additionné les écarts sans les élever au carré.' }, { a: D(som(e)), m: 'Tu as additionné les écarts avec leur signe : ils se compensent. Mets d\'abord chacun au carré.' }, ...([0, 1].includes(ar(som(e))) ? [] : [{ a: D(som(e) ** 2), m: 'Tu as élevé la somme au carré. On met chaque écart au carré, puis on additionne.' }]), { a: D(S / 4), m: 'Tu as calculé une moyenne. On demande la somme.' }];
}
case 'Rapport interdécile': case 'Les salaires d\'une entreprise': {
const l = (s.match(/\$\d\\,\d{3}\$/g) || []).map((x) => lu(x.replace(/\$/g, ''))), n = l.length, d1 = l[n / 10 - 1], d9 = l[9 * n / 10 - 1];
return [{ a: D(l[n - 1] / l[0], 1), m: 'Tu as divisé la plus grande valeur par la plus petite. Compte les rangs : $90\\,\\%$ de l\'effectif donne le rang de $D_9$.' }, { a: D(d9 - d1), m: 'C\'est l\'écart entre les deux déciles. Le rapport est un quotient.' }, { a: D(d1 / d9, 1), m: 'Tu as divisé $D_1$ par $D_9$. Le rapport interdécile compare le plus grand seuil au plus petit : il est supérieur à $1$.' }, ...(n > 10 ? [{ a: D(l[n - 1] / d1, 1), m: 'Tu as pris la dernière valeur pour $D_9$. Compte de nouveau son rang.' }] : [])];
}
case 'Part des plus riches avec une fonction de Lorenz': {
const k = v(/L\(x\) = ([\d{},]+)x/), n = v(/x\^(\d)/), f = (x) => k * x + (1 - k) * x ** n, p = v(/aux \$(\d+)\\,/) / 100;
return [{ a: D(100 * f(1 - p)), m: 'C\'est la part des moins riches. Les plus riches ont tout le reste du total.' }, { a: D(100 * (1 - f(p))), m: 'Tu as remplacé $x$ par la proportion des plus riches. Dans $L(x)$, $x$ est la proportion des **moins** riches.' }, { a: D(100 * f(p)), m: `Tu as calculé la part des $${nb(100 * p)}\\,\\%$ les **moins** riches. La question porte sur les plus riches.` }, { a: D(1 - f(1 - p)), m: 'C\'est la part écrite en décimal. L\'énoncé demande un pourcentage.' }];
}
case 'Ajouter un point au nuage': {
const n = v(/nuage de \$(\d+)\$/), [g, h] = (s.match(/G\((\d+) ; (\d+)\)/) || []).slice(1).map(Number), [x, y] = (s.match(/A\((\d+) ; (\d+)\)/) || []).slice(1).map(Number);
return [{ a: `(${D((g + x) / 2)};${D((h + y) / 2)})`, m: 'C\'est le milieu de $[GA]$. Le point $G$ représente plusieurs points : il compte davantage que $A$.' }, { a: `(${D((n * g + x) / n)};${D((n * h + y) / n)})`, m: 'Tu as bien ajouté le nouveau point aux sommes, mais il compte aussi dans le nombre de points.' }, { a: `(${n * g + x};${n * h + y})`, m: 'Ce sont les nouvelles sommes. Il reste à diviser par le nombre de points.' }];
}
case 'Équation de la droite des moindres carrés': case 'La croissance d\'un bambou': {
const R = reg(xs, ys), e = (a, b) => `y=${D(a)}x${b < 0 ? '' : '+'}${D(b)}`;
return [{ a: e(R.a, R.my), m: 'Tu as pris $\\bar{y}$ comme ordonnée à l\'origine. La droite passe par $G$, dont l\'abscisse n\'est pas $0$.' }, { a: e(R.a, R.my + R.a * R.mx), m: 'Reprends l\'ordonnée à l\'origine : $b = \\bar{y} - a\\bar{x}$, avec le signe de $a$.' }, { a: e(R.c, R.my - R.c * R.mx), m: 'Tu as pris la covariance comme pente. Il faut encore la diviser par la variance de $x$.' }, { a: e((ys[4] - ys[0]) / (xs[4] - xs[0]), ys[0] - (ys[4] - ys[0]) / (xs[4] - xs[0]) * xs[0]), m: 'C\'est la droite qui joint le premier et le dernier point. Celle des moindres carrés tient compte de tous les points.' }];
}
case 'Coefficient de corrélation d\'un nuage': {
const R = reg(xs, ys);
return [{ a: D(R.r ** 2, 2), m: 'C\'est $r^2$, que beaucoup de calculatrices affichent aussi. On demande $r$, qui a le signe de la pente.' }, { a: D(R.a, 2), m: 'C\'est la pente de la droite. Le coefficient $r$ est toujours compris entre $-1$ et $1$.' }, { a: D(-R.r, 2), m: 'Vérifie le signe : $y$ a-t-il tendance à augmenter ou à diminuer quand $x$ augmente ?' }];
}
case 'Estimation après un changement de variable logarithmique': case 'Une culture de bactéries': {
const [a, b] = eq(), t = q.title[0] === 'U' ? 8 : t0, z = a * t + b;
return [{ a: D(z), m: 'C\'est la valeur de $z = \\ln y$. Il reste à revenir à $y$.' }, { a: D(Math.exp(a * t) + b, 0), m: 'Tu as calculé $e^{at}$ avant d\'ajouter $b$. L\'exponentielle porte sur toute la valeur de $z$.' }, { a: D(Math.exp(a * t) + Math.exp(b), 0), m: 'Tu as additionné deux exponentielles. L\'exponentielle d\'une somme est un **produit** : $e^{at + b} = e^{at} \\times e^b$.' }, { a: D(Math.exp(a * t), 0), m: 'Tu as oublié le terme constant de la droite.' }, { a: D(Math.exp(Math.round(z)), 0), m: 'Tu as arrondi $z$ avant de prendre l\'exponentielle. Garde sa valeur exacte.' }];
}
case 'Pourcentage d\'évolution d\'un modèle exponentiel': {
const [a] = eq(), k = Math.exp(a);
return [{ a: D(100 * Math.abs(a), 1), m: 'Tu as lu la pente de $z$ comme un pourcentage. C\'est $z = \\ln y$ qui varie de $a$, pas $y$ : quel est le coefficient multiplicateur de $y$ ?' }, { a: D(100 * k, 1), m: 'C\'est ce que devient une quantité de $100$. Compare-la à $100$ pour obtenir l\'évolution.' }, { a: [D(k, 1), D(k, 4), D(k, 3), D(k, 2)], m: 'C\'est le coefficient multiplicateur. Il reste à le traduire par une évolution en pourcentage.' }, { a: D(100 * Math.abs(Math.exp(-a) - 1), 1), m: 'Relis le signe de la pente : le coefficient multiplicateur est $e^a$, avec ce signe.' }];
}
case 'Ajustement avec un changement de variable': {
const [a, b] = eq();
if (/x\^2/.test(s)) return [{ a: D(a * t0 + b), m: 'Tu as remplacé $t$ par la valeur de $x$. La droite utilise $t = x^2$.' }, { a: D((a * t0) ** 2 + b), m: 'Tu as élevé au carré le produit entier. Seul $x$ est au carré.' }, { a: D(a * t0 * 2 + b), m: 'Tu as doublé $x$ au lieu de l\'élever au carré.' }];
const z = a * t0 + b;
return /sqrt/.test(s) ? [{ a: D(z), m: 'C\'est la valeur de $z$, la racine carrée de la hauteur. Il reste à revenir à $y$.' }, { a: D(Math.sqrt(z), 1), m: 'Tu as pris la racine carrée de $z$. Si $z = \\sqrt{y}$, alors $y$ est le carré de $z$.' }, { a: D(2 * z), m: 'Tu as doublé $z$ au lieu de l\'élever au carré.' }]
: [{ a: D(z), m: 'C\'est la valeur de $z$, l\'inverse de $y$. Il reste à revenir à $y$.' }, { a: `-${D(z)}`, m: 'Tu as pris l\'opposé de $z$. Si $z = \\frac{1}{y}$, alors $y$ est l\'**inverse** de $z$.' }];
}
case 'Indice de Gini d\'une fonction de Lorenz': case 'Indice de Gini d\'un modèle': case 'Indice de Gini d\'une ligne polygonale': case 'Un indice de Gini par quintiles': {
let A;
if (/fonction de Lorenz/.test(s)) { const k = v(/L\(x\) = ([\d{},]+)x/), n = v(/x\^(\d)/); A = k / 2 + (1 - k) / (n + 1); } else { const h = q.title[0] === 'U' ? [6, 18, 36, 60, 100] : lignes[lignes.length - 1] || []; A = 0.2 * (som(h) - 50) / 100; }
return [{ a: ar(A, 9), m: 'C\'est l\'aire sous la courbe de Lorenz. L\'indice de Gini se calcule à partir d\'elle : relis la formule.' }, { a: ar(1 - A, 9), m: 'Tu as oublié le facteur $2$ devant l\'aire sous la courbe.' }, { a: ar(0.5 - A, 9), m: 'C\'est l\'aire entre la bissectrice et la courbe. L\'indice est le double de cette aire.' }, { a: ar(2 * A, 9), m: 'C\'est le double de l\'aire **sous** la courbe. L\'indice mesure l\'écart entre la courbe et la bissectrice.' }, { a: ar(1 - 2 * (A + 0.1), 9), m: 'Tu as additionné des rectangles. Entre deux points, l\'aire est celle d\'un trapèze : on prend la moyenne des deux hauteurs.' }].slice(0, /fonction de Lorenz/.test(s) ? 4 : 5);
}
case 'Seuil atteint avec un modèle exponentiel': case 'Le succès d\'une application': {
const [a, b] = eq(), S = q.title[0] === 'L' ? 1000 : v(/dépasse \$([\d\\,]+)\$/), x = (Math.log(S) - b) / a;
return [{ a: String(Math.ceil(x) - 1), m: 'Calcule la valeur du modèle pour ce $t$ : elle ne dépasse pas encore le seuil.' }, { a: String(Math.ceil((S - b) / a)), m: 'Tu as comparé $z$ au seuil. Le seuil porte sur $y$, alors que la droite donne $\\ln y$.' }, { a: String(Math.ceil(Math.log(S) / a)), m: 'Tu as oublié de soustraire l\'ordonnée à l\'origine avant de diviser.' }, { a: D(x, 1), m: 'C\'est la solution de l\'équation, arrondie. On demande un nombre **entier**.' }];
}
case 'Temps de doublement ou de division par deux': {
const [a, b] = eq(), k = Math.abs(a);
return [{ a: D(2 / k, 1), m: 'Tu as résolu $at = 2$. L\'inconnue est dans l\'exposant : utilise le logarithme.' }, { a: D(1 / k, 1), m: 'Au bout de cette durée, $y$ est multiplié ou divisé par $e$, et non par $2$.' }, { a: D(Math.abs(Math.log(2) - b) / k, 1), m: 'Tu as cherché quand $y$ vaut $2$. On cherche quand $y$ est multiplié ou divisé par $2$ : le terme constant ne sert pas.' }, { a: D(-Math.LN2 / k, 1), m: 'Une durée est positive. Reprends les signes : $\\ln\\left(\\frac{1}{2}\\right) = -\\ln 2$.' }];
}
case 'Droite passant par l\'origine et moindres carrés': case 'Retrouver la loi d\'Ohm': {
const R = reg(xs, ys), n = q.title[0] === 'R' ? 1 : 2, ohm = n === 1;
return [{ a: D(R.a, n), m: 'C\'est la pente de la droite $y = ax + b$ de la calculatrice. Ici, la droite doit passer par l\'origine : $b = 0$.' }].concat(ohm ? [] : [{ a: D(moy(xs.map((x, i) => ys[i] / x)), n), m: 'C\'est la moyenne des quotients $\\frac{y_i}{x_i}$. Elle ne rend pas la somme des carrés minimale : étudie le trinôme $S$.' }, { a: D(R.my / R.mx, n), m: 'C\'est le quotient des deux moyennes. Il ne rend pas la somme des carrés minimale : étudie le trinôme $S$.' }], [{ a: D(som(xs.map((x) => x * x)) / som(xs.map((x, i) => x * ys[i])), n), m: 'Ton quotient est à l\'envers : relis la formule du minimum d\'un trinôme.' }]);
}
case 'Plus petite somme des carrés': {
const R = reg(xs, ys), e = xs.map((x, i) => ys[i] - R.a * x - R.b), S = som(e.map((x) => x * x));
return [{ a: D(som(e.map(Math.abs))), m: 'Tu as additionné les écarts sans les élever au carré.' }, { a: ['0', D(som(e))], m: 'La somme des écarts à cette droite est toujours nulle. Mets chaque écart au carré avant d\'additionner.' }, { a: D(S / 5), m: 'Tu as divisé par le nombre de points. On demande la somme.' }, { a: D(5 * R.W), m: 'Tu as utilisé les écarts à la moyenne $\\bar{y}$. Il faut les écarts à la droite des moindres carrés.' }];
}
case 'Retrouver une fonction de Lorenz': {
const [[n, d] = []] = o.fractions(s), g = n / d, al = (1 + g) / (1 - g);
return [{ a: D(al + 1), m: 'C\'est la valeur de $\\alpha + 1$, le dénominateur de l\'intégrale. Il reste une étape.' }, { a: D(1 / (1 - g) - 1, 2), m: 'Tu as oublié le facteur $2$ : l\'indice est $1 - 2 \\times \\text{aire}$, où l\'aire est celle sous la courbe.' }, ...(g === 0.5 ? [] : [{ a: D(1 / g - 1, 2), m: 'Tu as pris l\'indice pour l\'aire sous la courbe. L\'indice est $1 - 2 \\times \\text{aire}$.' }])];
}
case 'Trouver l\'erreur : droite des moindres carrés': return [{ a: ['1', '2', '3'], m: NEUTRE }];
case 'Corriger l\'erreur : droite des moindres carrés': {
const c = v(/cov\}\(x ; y\) = (-?\d+)\$/), W = v(new RegExp(`V\\(y\\) = ${N}\\$`)), y = v(new RegExp(`bar\\{y\\} = ${N}\\$`)), a = c / 2;
return Number.isNaN(y) ? [{ a: ar(c / W, 9), m: 'Tu as gardé la division par la variance de $y$. Pour la droite de $y$ en $x$, quelle variance faut-il ?' }, { a: String(c * 2), m: 'Tu as multiplié par la variance de $x$. La pente est un quotient.' }, { a: ar(2 / c, 9), m: 'Tu as divisé la variance par la covariance : le quotient est à l\'envers.' }]
: [/= 10\$\./.test(s.split('Ligne 2')[0].split('Ligne 1')[1] || '') ? { a: D(y - 3 * c / 10), m: 'La variance est une **moyenne** de carrés : il faut diviser leur somme par le nombre de valeurs.' } : { a: D(y - 3 * c / W), m: 'Tu as gardé une pente calculée avec la variance de $y$. Pour la droite de $y$ en $x$, on divise par la variance de $x$.' }, { a: D(y + 3 * a), m: 'Reprends le signe : $b = \\bar{y} - a\\bar{x}$, car la droite passe par le point moyen.' }, { a: D(a), m: 'C\'est la pente $a$. On demande l\'ordonnée à l\'origine $b$.' }];
}
default: return [];
}
},
familles_TC2() {
return {
1: [
() => {
const xs = [1, 2, 3, 4, 5, 6, 7], k = rnd(0, 4), B = [[0.95, 0.995], [-0.995, -0.95], [0.5, 0.72], [-0.72, -0.5], [-0.08, 0.08]][k];
const F = [(x) => 1 + 1.2 * x + rnd(-10, 10) / 10, (x) => 10.6 - 1.2 * x + rnd(-10, 10) / 10, (x) => 2 + 0.8 * x + rnd(-30, 30) / 10, (x) => 8.4 - 0.8 * x + rnd(-30, 30) / 10, () => rnd(8, 95) / 10][k];
const ys = cherche(() => xs.map((x) => ar(F(x), 1)), (l) => { const r = reg(xs, l).r; return r >= B[0] && r <= B[1] && l.every((y) => y >= 0.5 && y <= 10); }), r = ar(reg(xs, ys).r, 2);
const f = fig(`Nuage de 7 points : ${xs.map((x, i) => `(${x} ; ${txt(ys[i])})`).join(', ')}.`, L(0, 176, 250, 176, { w: 1.5 }) + L(0, 176, 0, 0, { w: 1.5 }) + T(246, 194, 'x', { t: 15 }) + T(-12, 12, 'y', { t: 15 }) + xs.map((x, i) => point([32 * x, 176 - 17 * ys[i]], C.bleu)).join(''));
const fort = 'Une valeur aussi proche de $1$ ou de $-1$ décrit des points presque alignés. Regarde s\'ils sont vraiment proches d\'une même droite.', moyen = 'Cette valeur décrit des points dispersés, mais avec une tendance nette. Compare-la à ce que montre le nuage.', nul = 'Une valeur proche de $0$ décrit un nuage sans tendance affine. Regarde si $y$ a tendance à augmenter ou à diminuer.', sens = 'Le signe de $r$ donne le sens du nuage : positif si $y$ a tendance à augmenter avec $x$, négatif s\'il a tendance à diminuer.', trop = 'Un coefficient de corrélation est toujours compris entre $-1$ et $1$.';
const h = () => rnd(95, 99) / 100, m = () => rnd(52, 68) / 100, z = pick([-1, 1]) * rnd(2, 7) / 100, sg = r < 0 ? -1 : 1, imp = pick([-1, 1]) * rnd(12, 19) / 10;
const X = k < 2 ? [[-sg * h(), sens], [sg * m(), moyen], [z, nul], [imp, trop]] : k < 4 ? [[-sg * m(), sens], [sg * h(), fort], [z, nul], [imp, trop]] : [[h(), fort], [-h(), fort], [m(), moyen], [-m(), moyen], [imp, trop]];
return qcm({
title: 'Associer un nuage à son coefficient de corrélation', skill: 'Interpréter un coefficient de corrélation',
statement: `Voici un nuage de sept points.${f}Un seul de ces nombres peut être son coefficient de corrélation $r$. Lequel ?`,
bon: `$${nb(r)}$`, faux: melange(X).map(([v, t]) => [`$${nb(v)}$`, t]),
hint1: 'Pose-toi deux questions : dans quel sens va le nuage, et ses points sont-ils proches d\'une droite ?', hint2: 'Le sens donne le signe de $r$. Plus les points sont alignés, plus $r$ est proche de $1$ ou de $-1$.',
solution: `${[['Les points montent et sont presque alignés', 'positif et proche de $1$'], ['Les points descendent et sont presque alignés', 'négatif et proche de $-1$'], ['Les points ont tendance à monter, mais ils sont dispersés', 'positif, sans être proche de $1$'], ['Les points ont tendance à descendre, mais ils sont dispersés', 'négatif, sans être proche de $-1$'], ['Les points n\'ont pas de tendance affine', 'proche de $0$']][k].join(' : $r$ est ')}.\n\nLe coefficient est donc $r \\approx ${nb(r)}$.`
});
},
() => {
const [s, A, B, bon, X] = pick(CACHEES);
return qcm({
title: 'La variable cachée derrière une corrélation', skill: 'Distinguer corrélation et causalité',
statement: `${s}\n\nAucune de ces deux grandeurs n'est la cause de l'autre. Quelle troisième variable explique le mieux ce lien ?`,
bon, faux: X.map(([t, n]) => [t, n ? `Cette variable peut agir sur ${n === 1 ? A : B}. Mais comment agirait-elle aussi sur ${n === 1 ? B : A} ?` : `On ne voit pas comment cette variable agirait sur ${A}, ni sur ${B}.`]),
hint1: 'La variable cherchée agit sur les **deux** grandeurs à la fois.', hint2: `Pour chaque proposition, demande-toi : agit-elle sur ${A} ? Agit-elle aussi sur ${B} ?`,
solution: `La bonne réponse est « ${bon} » : cette variable agit à la fois sur ${A} et sur ${B}, donc les deux grandeurs varient ensemble.\n\nUne corrélation ne prouve pas que l'une est la cause de l'autre.`
});
},
() => {
const up = Math.random() < 0.5, [s, ux, uy, X, Y] = pick(up ? [['Une agence relève le prix $y$ d\'envoi d\'un colis, en euros, selon sa masse $x$, en kg.', 'kg', 'euros', 'une masse', 'un prix'], ['On relève le temps d\'attente $y$ à un guichet, en minutes, selon le nombre $x$ de personnes devant soi.', 'personnes', 'minutes', 'un nombre', 'une attente']] : [['On pèse chaque jour un sac de croquettes entamé. On note $y$ la masse restante, en kg, au bout de $x$ jours.', 'jours', 'kg', 'une durée', 'une masse'], ['On relève la hauteur $y$ d\'une bougie, en cm, au bout de $x$ heures.', 'heures', 'cm', 'une durée', 'une hauteur']]);
const nuage = () => cherche(() => [melange([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 5).sort((u, w) => u - w), [0, 0, 0, 0, 0].map(() => rnd(-2, 2) / 2)], ([x, e]) => som(e) === 0 && som(e.map((v, i) => v * x[i])) === 0 && e.filter((v) => v).length > 2);
const [a, b, x0, xs, ys, inverse] = cherche(() => { const a = (up ? 1 : -1) * pick([0.5, 1]), b = up ? rnd(1, 4) : rnd(8, 10), x0 = rnd(3, 6), [xs, e] = nuage(); return [a, b, x0, xs, xs.map((x, i) => a * x + b + e[i]), Math.random() < 0.4]; },
([a, b, x0, xs, ys, i]) => { const y0 = a * x0 + b, inv = (x0 - b) / a, e = i ? a * y0 + b : inv; return e !== b && b !== (i ? x0 : y0) && Number.isInteger(y0) && y0 !== x0 && y0 >= 1 && y0 <= 9 && inv !== y0 && a * y0 + b !== x0 && xs[0] < x0 && xs[4] > x0 && !xs.includes(x0) && ys.every((y, i) => !i || (y - ys[i - 1]) * a >= 0) && ys.every((y) => y >= 0.5 && y <= 9.5) ; });
const y0 = a * x0 + b, f = repere({ x: [0, 9], y: [0, 10], pasX: 1, pasY: 1, courbes: [{ f: (x) => a * x + b, c: C.bleu, de: 0, a: 9, passe: [0, 8] }], points: xs.map((x, i) => [x, ys[i], '']), dit: `Repère quadrillé, une unité par carreau. Cinq points observés : ${xs.map((x, i) => `(${x} ; ${txt(ys[i])})`).join(', ')}. La droite d'ajustement passe par (0 ; ${txt(b)}) et (8 ; ${txt(8 * a + b)}).` });
return exo({
title: 'Estimer avec une droite d\'ajustement tracée', skill: 'Utiliser graphiquement un ajustement affine',
statement: `${s} La droite d'ajustement est tracée.${f}${inverse ? `Pour quelle valeur de $x$ cette droite donne-t-elle $y = ${y0}$ ?` : `Quelle valeur de $y$ cette droite donne-t-elle pour $x = ${x0}$ ?`}`, answer: String(inverse ? x0 : y0),
hint1: 'La réponse se lit sur la droite, et non sur les points observés.', hint2: inverse ? `Pars de $${y0}$ sur l'axe vertical, va jusqu'à la droite, puis descends.` : `Pars de $${x0}$ sur l'axe horizontal, monte jusqu'à la droite, puis lis l'axe vertical.`,
solution: inverse ? `Sur la droite, le point d'ordonnée $${y0}$ a pour abscisse $${x0}$.\n\nLe modèle donne $${y0}$ ${uy} pour $x = ${x0}$ ${ux}.` : `Sur la droite, le point d'abscisse $${x0}$ a pour ordonnée $${y0}$.\n\nPour $x = ${x0}$ ${ux}, on estime $y$ à $${y0}$ ${y0 === 1 ? uy.replace(/s$/, '') : uy}. C'est une interpolation.`,
fautes: [{ a: rep(inverse ? a * y0 + b : (x0 - b) / a), m: `Tu as échangé les deux axes. L'énoncé donne ${inverse ? 'une ordonnée : elle se place sur l\'axe vertical' : 'une abscisse : elle se place sur l\'axe horizontal'}.` }, { a: rep(b), m: 'C\'est l\'ordonnée du point où la droite coupe l\'axe vertical. Pars de la valeur donnée dans la question.' }]
});
}
],
2: [
() => {
const c = pick(PENTES), a = c.a(), b = c.b(), S = (X, ux, Y, uy, v, up) => `Quand ${X} augmente de $1$ ${ux}, ${Y} ${up ? 'augmente' : 'diminue'} de $${nb(v)}${uy === '%' ? '\\,\\%$' : `$ ${uy}`}.`, u = a > 0, A = Math.abs(a);
return qcm({
title: 'Que veut dire la pente ?', skill: 'Interpréter la pente d\'un ajustement affine',
statement: `On a ajusté ${c.s}, par la droite d'équation $y = ${aff(a, b)}$.\n\nD'après ce modèle, quelle phrase est juste ?`,
bon: S(c.X, c.ux, c.Y, c.uy, A, u),
faux: melange([[S(c.X, c.ux, c.Y, c.uy, b, u), 'Ce nombre est la valeur donnée par le modèle pour $x = 0$. Il ne dit pas de combien $y$ varie.'], [S(c.X, c.ux, c.Y, c.uy, A, !u), 'Le signe de la pente donne le sens de la variation. Relis l\'équation.'], [S(c.Y, c.uy, c.X, c.ux, A, u), 'Tu as échangé les rôles de $x$ et de $y$. La pente dit de combien varie $y$ quand $x$ augmente de $1$.'], [S(c.X, c.ux, c.Y, '%', A, u), 'La pente s\'exprime dans l\'unité de $y$. Un modèle affine ajoute toujours la même quantité, pas le même pourcentage.']]),
hint1: 'Compare les valeurs de $y$ pour $x = 10$ et pour $x = 11$.', hint2: 'Quand $x$ augmente de $1$, $ax + b$ varie de $a$, dans l\'unité de $y$.',
solution: `La pente est $a = ${nb(a)}$. Quand $x$ augmente de $1$, la valeur de $y$ donnée par la droite varie de $${nb(a)}$, dans l'unité de $y$.\n\nQuand ${c.X} augmente de $1$ ${c.ux}, ${c.Y} ${u ? 'augmente' : 'diminue'} donc de $${nb(A)}$ ${c.uy}, d'après ce modèle.`
});
},
() => {
const [T0, pas, min, h] = pick([[10000, 100, 1400, 14], [20000, 200, 1600, 24]]), k = rnd(2, 4), riches = Math.random() < 0.4;
const l = cherche(() => { const u = [0, 0, 0, 0].map(() => min + pas * rnd(0, h)); u.push(T0 - som(u)); return u; }, (u) => { const t = [...u].sort((a, b) => a - b), n = riches ? 5 - k : k, p = riches ? T0 - som(t.slice(0, k)) : som(t.slice(0, k)), d = som(u.slice(0, n)); return t.every((v, i) => !i || v > t[i - 1]) && t[0] >= min && t[4] <= 0.4 * T0 && t[4] >= 0.25 * T0 && d !== p && T0 - d !== p && p * 2 !== T0 && p !== n * T0 / 5 && d !== n * T0 / 5; });
const t = [...l].sort((a, b) => a - b), n = riches ? 5 - k : k, p = som(t.slice(0, k)) / T0 * 100, rf = riches ? 100 - p : p, d = som(l.slice(0, n)) / T0 * 100;
return exo({
title: 'Construire un point de la courbe de Lorenz', skill: 'Construire une courbe de Lorenz à partir de données',
statement: `Voici les salaires mensuels des cinq employés d'une entreprise, en euros (données fictives) :\n\n${l.map((v) => `$${nb(v)}$`).join(' ; ')}.\n\nQuel pourcentage du total des salaires revient aux $${20 * n}\\,\\%$ les **${riches ? 'mieux' : 'moins bien'} payés** ?\n\n*Écrire seulement le nombre.*`, answer: rep(rf),
hint1: 'Dans quel ordre faut-il ranger les salaires ? Combien de personnes représentent $20\\,\\%$ de cinq employés ?', hint2: `Les $${20 * n}\\,\\%$ demandés sont $${n}$ ${n > 1 ? 'personnes' : 'personne'}. Calcule aussi le total des cinq salaires.`,
solution: `On range les salaires : ${t.map((v) => `$${nb(v)}$`).join(' ; ')}. Leur total est $${nb(T0)}$ €.\n\n${n > 1 ? `Les $${n}$ employés les ${riches ? 'mieux' : 'moins bien'} payés touchent ensemble` : 'L\'employé le mieux payé touche'} $${riches ? `${t.slice(k).map(nb).join(' + ')}${n > 1 ? ` = ${nb(som(t.slice(k)))}` : ''}` : `${t.slice(0, k).map(nb).join(' + ')} = ${nb(som(t.slice(0, k)))}`}$ €.\n\n$\\dfrac{${nb(rf / 100 * T0)}}{${nb(T0)}} = ${nb(rf / 100)}$ : ils ont $${nb(rf)}\\,\\%$ du total.${''}`.replace('ils ont', n > 1 ? 'ils ont' : 'il a') + `\n\nLa courbe de Lorenz passe par le point $(${20 * k}\\,\\% ; ${nb(p)}\\,\\%)$.`,
fautes: [{ a: rep(d), m: 'Tu as pris les salaires dans l\'ordre de l\'énoncé. Il faut d\'abord les ranger dans l\'ordre croissant.' }, { a: rep(100 - rf), m: 'C\'est la part de tous les autres employés. Relis de qui parle la question.' }, { a: String(20 * n), m: 'C\'est la proportion d\'employés. On demande leur part du total des salaires.' }, { a: String(ar(rf / 100 * T0)), m: 'C\'est une somme en euros. Compare-la au total pour obtenir un pourcentage.' }]
.concat(n > 1 ? [{ a: rep((riches ? t[k] : t[k - 1]) / T0 * 100), m: 'C\'est la part d\'un seul employé. La courbe de Lorenz cumule les parts : additionne les salaires de tout le groupe.' }] : [])
});
},
() => {
const a = rnd(2, 9) / 10 * pick([-1, 1]), A = Math.abs(a), b = rnd(2, 9), k = rnd(0, 4), z = aff(a, b), p = aff(A, b), sq = nb(ar(a * a)), P = [
['$z = \\ln y$', `z = ${z}`, `e^{${z}}`, [[`e^{${aff(a, 0)}} + e^{${b}}`, 'L\'exponentielle d\'une somme est un produit de deux exponentielles, pas une somme.'], [`\\ln(${z})`, 'Pour revenir en arrière, il faut la fonction qui défait $\\ln$.'], [`e^{${aff(a, 0)}} + ${b}`, 'L\'exponentielle porte sur toute la valeur de $z$, terme constant compris.'], [`${nb(a)}e^x + e^{${b}}`, 'Tu as pris l\'exponentielle terme à terme. Écris d\'abord $y = e^z$, puis remplace $z$ sans le découper.']]],
['$z = \\dfrac{1}{y}$', `z = ${p}`, `\\dfrac{1}{${p}}`, [[`\\dfrac{1}{${aff(A, 0)}} + \\dfrac{1}{${b}}`, 'L\'inverse d\'une somme n\'est pas la somme des inverses.'], [`-${nb(A)}x - ${b}`, 'Tu as pris l\'opposé de $z$. Si $z$ est l\'inverse de $y$, alors $y$ est l\'inverse de $z$.'], [`\\dfrac{1}{${nb(A)}}x + \\dfrac{1}{${b}}`, 'Tu as pris l\'inverse de chaque coefficient. C\'est l\'expression entière qui passe au dénominateur.'], [`\\dfrac{1}{${aff(A, 0)}} + ${b}`, 'Le terme constant fait partie de $z$ : il passe aussi au dénominateur.']]],
['$z = \\sqrt{y}$', `z = ${p}`, `(${p})^2`, [[`\\sqrt{${p}}`, 'Pour revenir en arrière, il faut défaire la racine carrée, pas en prendre une seconde.'], [`${sq}x^2 + ${b * b}`, 'Le carré d\'une somme contient un double produit.'], [`2(${p})`, 'Tu as doublé $z$. Le carré de $z$ est $z \\times z$.'], [`${sq}x^2 + ${b}`, 'Le terme constant fait partie de $z$ : il est aussi dans la parenthèse que l\'on élève au carré.']]],
['$t = x^2$', `y = ${aff(a, b, 't')}`, aff(a, b, 'x^2'), [[`(${z})^2`, 'Seul $x$ est élevé au carré : remplace $t$ par $x^2$, sans toucher au reste.'], [aff(a, b, '\\sqrt{x}'), 'Le changement de variable est $t = x^2$. Remplace simplement $t$ par cette expression.'], [`${sq}x^2 ${plus(b)}`, 'La pente multiplie $t$, donc elle multiplie $x^2$. Elle n\'est pas élevée au carré.'], [aff(a, b * b, 'x^2'), 'Le terme constant n\'est pas multiplié par $t$ : il ne change pas.']]],
['$t = \\ln x$', `y = ${aff(a, b, 't')}`, aff(a, b, '\\ln x'), [[`\\ln(${z})`, 'Le logarithme porte sur $x$ seul : remplace $t$ par $\\ln x$, sans toucher au reste.'], [`e^{${z}}`, 'C\'est $x$ qu\'on a transformé, pas $y$. L\'expression donne déjà $y$ : il reste à remplacer $t$.'], [aff(a, b, 'e^x'), 'Le changement de variable est $t = \\ln x$, et non $t = e^x$.'], [`${aff(a, 0, '\\ln x')} + \\ln ${b}`, 'Le terme constant n\'est pas multiplié par $t$ : il ne change pas.']]]
][k];
return qcm({
title: 'Revenir à la variable de départ', skill: 'Exprimer un modèle après un changement de variable',
statement: `Pour ajuster un nuage courbé, on a posé ${P[0]}. La calculatrice donne alors la droite $${P[1]}$. Quelle est l'expression de $y$ en fonction de $x$ ?`,
bon: `$y = ${P[2]}$`, faux: melange(P[3]).map(([e, m]) => [`$y = ${e}$`, m]),
hint1: 'Quelle variable a-t-on transformée : $x$ ou $y$ ?', hint2: k > 2 ? 'L\'équation donne déjà $y$. Il reste à remplacer $t$ par son expression.' : ['Si $z = \\ln y$, alors $y = e^z$.', 'Si $z = \\frac{1}{y}$, alors $y = \\frac{1}{z}$.', 'Si $z = \\sqrt{y}$, alors $y = z^2$.'][k],
solution: `${k > 2 ? 'On a transformé $x$ : on remplace $t$ par son expression dans l\'équation de la droite.' : `On a transformé $y$ : ${['si $z = \\ln y$, alors $y = e^z$', 'si $z = \\frac{1}{y}$, alors $y = \\frac{1}{z}$', 'si $z = \\sqrt{y}$, alors $y = z^2$'][k]}. On remplace ensuite $z$ par toute son expression.`}\n\nOn obtient $y = ${P[2]}$.`
});
},
() => {
const H = pick([[10, 25, 45, 70], [10, 30, 50, 75], [15, 30, 50, 70]]), B = pick([[5, 10, 25, 45], [5, 15, 30, 50], [5, 15, 25, 50]]), [n1, n2] = melange(['Norval', 'Sudria']), haut1 = Math.random() < 0.5, c1 = haut1 ? H : B, c2 = haut1 ? B : H, X = (v) => 2.2 * v, Y = (v) => 220 - 2.2 * v;
const tr = (c, col, m) => { const P = [0, ...c, 100].map((v, i) => [X(20 * i), Y(v)]); return ligne(P, { c: col, w: 2.6 }) + P.slice(1, 5).map((p) => (m ? rect(p[0] - 5, p[1] - 5, 10, 10, { c: col, fond: 'var(--bg-card, #ffffff)', f: 1, w: 2 }) : point(p, col))).join(''); };
const g = [0, 20, 40, 60, 80, 100].map((v) => L(X(v), 0, X(v), 220, { w: 0.7, c: C.gris }) + L(0, Y(v), 220, Y(v), { w: 0.7, c: C.gris }) + T(X(v), 238, String(v), { t: 13 }) + (v ? T(-7, Y(v) + 5, String(v), { t: 13, a: 'end' }) : '')).join('');
const pts = (c) => [0, ...c, 100].map((v, i) => `(${20 * i} % ; ${v} %)`).join(', ');
const f = fig(`Deux courbes de Lorenz en pourcentages. ${n1}, points ronds : ${pts(c1)}. ${n2}, points carrés : ${pts(c2)}. La première bissectrice est en pointillés.`, g + L(0, 220, 220, 0, { d: '6 4', w: 1.6 }) + tr(c1, C.bleu, 0) + tr(c2, C.orange, 1) + point([20, 262], C.bleu) + T(32, 267, n1, { t: 14, a: 'start' }) + rect(121, 257, 10, 10, { c: C.orange, w: 2 }) + T(140, 267, n2, { t: 14, a: 'start' }));
const props = cherche(() => { const i = rnd(0, 3), j = rnd(1, 2), [ok, pm, fixe, moins] = [0, 1, 2, 3].map(() => Math.random() < 0.5), v0 = ok ? c1[i] : c1[i] + pick([-5, 5]); return melange([
{ t: `À ${n1}, les $${20 * i + 20}\\,\\%$ les moins riches ont $${v0}\\,\\%$ du total.`, v: ok, p: `La courbe de ${n1} passe par $(${20 * i + 20}\\,\\% ; ${c1[i]}\\,\\%)$.` },
{ t: `Les $${20 * j + 20}\\,\\%$ les moins riches ont une plus grande part du total à ${n1} qu'à ${n2}.`, v: haut1, p: `On compare $${c1[j]}\\,\\%$ à ${n1} et $${c2[j]}\\,\\%$ à ${n2}.` },
{ t: `Les $20\\,\\%$ les plus riches ont une plus ${pm ? 'grande' : 'petite'} part du total à ${n1} qu'à ${n2}.`, v: pm !== haut1, p: `Ils ont $100 - ${c1[3]} = ${100 - c1[3]}$, soit $${100 - c1[3]}\\,\\%$, à ${n1}, et $${100 - c2[3]}\\,\\%$ à ${n2}.` },
{ t: `L'indice de Gini est plus ${moins ? 'petit' : 'grand'} à ${n1} qu'à ${n2}.`, v: moins === haut1, p: `La courbe de ${haut1 ? n1 : n2} est plus proche de la bissectrice : l'aire entre les deux est plus petite, donc l'indice aussi.` },
{ t: fixe ? `Si tous les revenus doublaient à ${n1}, sa courbe ne changerait pas.` : `Si tous les revenus doublaient à ${n1}, sa courbe serait plus proche de la bissectrice.`, v: fixe, p: 'Si tous les revenus doublent, le total double aussi : chaque groupe garde la même part.' },
{ t: fixe ? `La figure montre que le revenu moyen est plus élevé à ${haut1 ? n1 : n2}.` : 'La figure ne permet pas de savoir où le revenu moyen est le plus élevé.', v: !fixe, p: 'Une courbe de Lorenz décrit le partage du total, pas le montant de ce total.' }
]).slice(0, 4); }, (l) => l.some((x) => x.v) && l.some((x) => !x.v));
return multi({ titre: 'Comparer deux courbes de Lorenz', competence: 'Comparer deux répartitions', sujet: `Voici les courbes de Lorenz des revenus de deux pays imaginaires, ${n1} et ${n2}.${f}`, propositions: props, indice: 'L\'axe horizontal range la population de la personne la moins riche à la plus riche.', indice2: 'Plus une courbe est proche de la bissectrice, plus la répartition est égale. Une courbe de Lorenz ne montre que des parts du total.' });
}
],
3: [
() => {
const c = pick(ETUDES), a = c.a(), b = c.b(), m = c.m(), fort = Math.random() < 0.5, r = Math.sign(a) * (fort ? rnd(94, 98) : rnd(22, 38)) / 100, R = Math.abs(r), my = a * m + b, u = (x) => (x ? 'augmenter' : 'diminuer');
const props = cherche(() => { const e = [0, 1, 2, 3, 4].map(() => Math.random() < 0.5), dy = e[4] ? 0 : pick([-1, 1]) * Math.abs(a); return melange([
{ t: `Quand ${c.X} augmente, ${c.Y} a tendance à ${u((a > 0) === e[0])}.`, v: e[0], p: `La pente et $r$ sont ${a > 0 ? 'positifs' : 'négatifs'}.` },
{ t: e[1] ? `Les points du nuage sont presque alignés.` : 'Les points du nuage sont très dispersés autour de la droite.', v: e[1] === fort, p: `La valeur absolue de $r$ est $${nb(R)}$, ${fort ? 'proche de $1$' : 'loin de $1$'}.` },
{ t: e[2] ? `Cette étude ne prouve pas que ${c.X} agit sur ${c.Y}.` : `Cette étude prouve que ${c.X} agit sur ${c.Y}.`, v: e[2], p: 'C\'est une observation, pas une expérience. Une autre variable, comme l\'âge ou les habitudes de vie, peut agir sur les deux grandeurs.' },
{ t: e[3] ? 'Si l\'on mesurait $x$ en minutes, $r$ ne changerait pas.' : 'Si l\'on mesurait $x$ en minutes, $r$ serait multiplié par $60$.', v: e[3], p: 'Le coefficient $r$ n\'a pas d\'unité. C\'est la pente $a$ qui changerait.' },
{ t: `Le point moyen du nuage est $(${m} ; ${nb(my + dy)})$.`, v: e[4], p: `Le point moyen est sur la droite : $${nb(a)} \\times ${m} ${plus(b)} = ${nb(my)}$.` },
{ t: `La droite passe par $${nb(100 * R)}\\,\\%$ des points du nuage.`, v: false, p: 'Le nombre $r$ n\'est pas une proportion de points. Il mesure à quel point le nuage est proche d\'une droite.' }
]).slice(0, 4); }, (l) => l.some((x) => x.v) && l.some((x) => !x.v));
return multi({ titre: 'Ce qu\'une corrélation permet de dire', competence: 'Interpréter un ajustement avec un regard critique', sujet: `On a relevé ${c.s} (données fictives). La moyenne des $x_i$ est $${m}$. La droite des moindres carrés est $y = ${aff(a, b)}$, avec $r \\approx ${nb(r)}$.`, propositions: props, indice: 'Sépare trois informations : le sens du lien, sa force, et sa cause.', indice2: 'Le signe de $r$ donne le sens, sa distance à $1$ ou à $-1$ donne la force. La droite des moindres carrés passe par le point moyen.' });
},
() => {
const k = rnd(1, 8) / 10, n = pick([2, 3]), p = rnd(2, 5), poli = (u, v, e) => `${nb(u)}x ${plus(v)}x^${e}`, un = (f) => `$L(x) = ${f}$`;
const w = rnd(2, 7) / 10, w2 = ar(1 - w + pick([-1, 1]) * rnd(1, 2) / 10), c1 = rnd(12, 18) / 10, c2 = rnd(12, 19) / 10, o0 = rnd(1, 4) / 10;
const F = [
[un(poli(w, w2, 2)), 'Calcule $L(1)$ : toute la population doit posséder tout le total.'],
[un(pick(['\\sqrt{x}', `${nb(c1)}x - ${nb(ar(c1 - 1))}x^2`])), 'Calcule $L(0{,}5)$ : la moitié la moins riche aurait alors plus de la moitié du total. La courbe serait au-dessus de la bissectrice.'],
[un(`${nb(c2)}x^2 - ${nb(ar(c2 - 1))}x`), 'Calcule $L(0{,}1)$ : une part cumulée ne peut pas être négative.'],
[un(`${nb(o0)} ${plus(ar(1 - o0))}x^2`), 'Calcule $L(0)$ : si l\'on ne compte personne, la part doit être nulle.']];
const bon = pick([[poli(k, ar(1 - k), n), `$L'(x) = ${nb(k)} + ${nb(ar(n * (1 - k)))}x${n > 2 ? '^2' : ''}$ est positif et croissant sur $[0 ; 1]$`], [`\\dfrac{x}{${p} - ${p === 2 ? '' : p - 1}x}`, `$L'(x) = \\dfrac{${p}}{(${p} - ${p === 2 ? '' : p - 1}x)^2}$ est positif et croissant sur $[0 ; 1]$`], [`\\dfrac{x + ${p === 2 ? '' : p - 1}x^2}{${p}}`, `$L'(x) = \\dfrac{1 + ${2 * (p - 1)}x}{${p}}$ est positif et croissant sur $[0 ; 1]$`]]);
return qcm({
title: 'Quelle fonction peut modéliser une courbe de Lorenz ?', skill: 'Reconnaître une fonction de Lorenz',
statement: `On veut modéliser la répartition ${pick(['des revenus', 'des patrimoines', 'des surfaces cultivées', 'des dépenses d\'énergie', 'des heures de formation', 'des loyers'])} dans ${pick(['une région', 'un pays', 'une vallée', 'un archipel', 'une province', 'une métropole', 'un canton', 'un département'])}. Une seule de ces fonctions, définies sur $[0 ; 1]$, peut représenter une courbe de Lorenz. Laquelle ?`, bon: un(bon[0]), faux: melange(F),
hint1: 'Quelles conditions une fonction de Lorenz vérifie-t-elle en $0$, en $1$ et entre les deux ?', hint2: 'Calcule $L(0)$ et $L(1)$, puis compare $L(0{,}5)$ à $0{,}5$ et regarde le signe de $L(0{,}1)$.',
solution: `On retient ${un(bon[0])}.\n\nOn a $L(0) = 0$ et $L(1) = 1$.\n\nDe plus, ${bon[1]} : $L$ est donc croissante et convexe. Elle est aussi continue.\n\nChacune des autres fonctions ne respecte pas l'une de ces conditions, ou passe au-dessus de la bissectrice.`
});
},
() => {
const ts = [0, 5, 10, 15, 20], [hyp, ys, E, H] = cherche(() => {
const hyp = Math.random() < 0.5, v0 = rnd(50, 95) / 10, k = hyp ? rnd(8, 22) / 1000 : rnd(40, 75) / 1000, ys = ts.map((t) => ar((hyp ? 1 / (1 / v0 + k * t) : v0 * Math.exp(-k * t)) * (1 + rnd(-15, 15) / 1000), 2)), f = (g) => { const R = reg(ts, ys.map(g)); return { a: ar(R.a, 4), b: ar(R.b, 3), r: ar(R.r, 3) }; };
return [hyp, ys, f(Math.log), f((y) => 1 / y)];
}, ([hyp, , E, H]) => { const d = Math.abs(H.r) - Math.abs(E.r); return (hyp ? d : -d) >= 0.01 && Math.abs(hyp ? H.r : E.r) >= 0.99 && Math.abs(hyp ? H.r : E.r) < 1; });
const [t, y1, y2] = cherche(() => { const t = pick([8, 12, 18, 25, 30]); return [t, Math.exp(E.a * t + E.b), 1 / (H.a * t + H.b)]; }, ([, u, w]) => Math.abs(u - w) >= 0.05), y = hyp ? y2 : y1, ze = E.a * t + E.b, zh = H.a * t + H.b;
return exo({
title: 'Choisir le meilleur modèle, puis estimer', skill: 'Comparer deux ajustements avec leurs coefficients de corrélation',
statement: `On coupe le moteur d'un bateau. On relève sa vitesse $y$, en m/s, toutes les $5$ secondes pendant $20$ secondes. Deux changements de variable ont été essayés.\n\n| On pose | $r$ | Droite obtenue |\n|---|---|---|\n| $z = \\ln y$ | $${nb(E.r)}$ | $z = ${aff(E.a, E.b, 't')}$ |\n| $z = \\dfrac{1}{y}$ | $${nb(H.r)}$ | $z = ${aff(H.a, H.b, 't')}$ |\n\nAvec le modèle qui aligne le mieux les points, estimer la vitesse au bout de $${t}$ secondes.\n\n*Arrondir au centième.*`, answer: rep(ar(y, 2)),
hint1: 'Un nuage est bien aligné quand $r$ est proche de $1$ **ou** de $-1$. Compare les deux distances.', hint2: 'Calcule la valeur de $z$ avec la droite choisie, puis reviens à $y$.',
solution: `On compare les valeurs absolues de $r$ : $${nb(Math.abs(E.r))}$ et $${nb(Math.abs(H.r))}$. Le meilleur alignement est celui de la ${hyp ? 'seconde ligne du tableau, où $z$ est l\'inverse de $y$' : 'première ligne du tableau, où $z$ est le logarithme népérien de $y$'}.\n\nPour $t = ${t}$, $z$ vaut $${nb(hyp ? H.a : E.a)} \\times ${t} + ${nb(hyp ? H.b : E.b)} = ${nb(ar(hyp ? zh : ze))}$.\n\nOn revient à $y$ : $y = ${hyp ? `\\dfrac{1}{${nb(ar(zh))}}` : `e^{${nb(ar(ze))}}`} \\approx ${nb(ar(y, 2))}$.\n\nLa vitesse estimée est d'environ $${nb(ar(y, 2))}$ m/s.${t > 20 ? ' C\'est une extrapolation : elle demande de la prudence.' : ''}`,
fautes: [{ a: rep(ar(hyp ? y1 : y2, 2)), m: 'Tu as utilisé l\'autre modèle. Le signe de $r$ ne compte pas ici : lequel des deux nombres est le plus près de $1$ ou de $-1$ ?' }, { a: [rep(ar(hyp ? zh : ze)), rep(ar(hyp ? zh : ze, 2))], m: 'C\'est la valeur de $z$. Il reste à revenir à la vitesse $y$.' }, { a: rep(ar(hyp ? Math.exp(zh) : 1 / ze, 2)), m: 'Le retour à $y$ ne correspond pas au changement de variable de la droite utilisée. Relis la ligne du tableau.' }]
});
},
() => {
const f = rnd(1, 4), p = prenom(), [s, u] = pick([['Le nombre $y$ d\'abonnés d\'une chaîne, en milliers,', 'mois'], ['Le nombre $y$ de vélos en libre-service d\'une ville, en centaines,', 'an'], ['La production $y$ d\'une ferme solaire, en MWh,', 'an']]), a = rnd(15, 35) / 100, b = rnd(8, 24) / 10, t = rnd(3, 6);
const z = f === 1 ? ar(a * (t + b)) : ar(a * t + b), y = f === 2 ? Math.log(z) : Math.exp(z), k = f === 3 ? ar(1 + a) : Math.exp(a), pc = f === 4 ? ar(100 * k, 1) : ar(100 * (k - 1), 1), e = f === 3 ? '=' : '\\approx', juste = ar(100 * (Math.exp(a) - 1), 1);
const l = [`Pour $t = ${t}$, $z$ vaut $${f === 1 ? `${nb(a)} \\times (${t} + ${nb(b)})` : `${nb(a)} \\times ${t} + ${nb(b)}`} = ${nb(z)}$.`,
f === 2 ? `Comme $z = \\ln y$, on a $y = \\ln(${nb(z)}) \\approx ${nb(ar(y, 2))}$.` : `Comme $z = \\ln y$, on a $y = e^{${nb(z)}} \\approx ${nb(ar(y, 2))}$.`,
f === 3 ? `Quand $t$ augmente de $1$, $y$ est multiplié par $1 + ${nb(a)} = ${nb(k)}$.` : `Quand $t$ augmente de $1$, $y$ est multiplié par $e^{${nb(a)}} \\approx ${nb(ar(k, 3))}$.`,
`Donc $y$ augmente d'environ $${nb(pc)}\\,\\%$ par ${u}.`];
const R = [`Dans $${nb(a)}t + ${nb(b)}$, seul $t$ est multiplié par $${nb(a)}$ : $z = ${nb(a)} \\times ${t} + ${nb(b)} = ${nb(ar(a * t + b))}$.`, `Si $z = \\ln y$, on revient à $y$ avec l'exponentielle : $y = e^{${nb(z)}} \\approx ${nb(ar(Math.exp(z), 2))}$.`, `Quand $t$ augmente de $1$, $z$ augmente de $${nb(a)}$, donc $y = e^z$ est multiplié par $e^{${nb(a)}} \\approx ${nb(ar(Math.exp(a), 3))}$.`, `Un coefficient multiplicateur de $${nb(ar(k, 3))}$ correspond à une augmentation d'environ $${nb(juste)}\\,\\%$.`][f - 1];
return exo({
title: 'Trouver l\'erreur : modèle exponentiel', skill: 'Contrôler un ajustement exponentiel',
statement: `${s} est relevé${/^La/.test(s) ? 'e' : ''} au bout de $t$ ${u === 'an' ? 'ans' : 'mois'}. En posant $z = \\ln y$, on obtient la droite d'ajustement $z = ${aff(a, b, 't')}$. Voici le travail ${p.de}.\n\n${l.map((x, i) => `**Ligne ${i + 1}** : ${x}`).join('\n\n')}\n\nCe travail contient une erreur. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`, answer: String(f),
hint1: 'Refais chaque ligne à partir de l\'énoncé ou de la ligne dont elle dépend.', hint2: 'Contrôle dans l\'ordre : les priorités, la fonction qui défait $\\ln$, le coefficient multiplicateur, puis le passage au pourcentage.',
solution: `La première ligne fausse est la **ligne ${f}**.\n\n${R}`, fautes: [{ a: [1, 2, 3, 4].filter((i) => i !== f).map(String), m: NEUTRE }]
});
}
],
4: [
() => {
const [s, X, Y, sg] = pick([['Une apicultrice pèse le miel de cinq récoltes. On note $x$ le nombre de ruches et $y$ la masse de miel, en kg.', 'Ruches $x_i$', 'Miel $y_i$', 1], ['Une médiathèque relève le nombre $y$ de livres empruntés chaque heure, $x$ heures après l\'ouverture.', 'Heure $x_i$', 'Livres $y_i$', 1], ['On relève le nombre $y$ de places libres dans un parking, $x$ dizaines de minutes après l\'ouverture.', 'Durée $x_i$', 'Places $y_i$', -1]]);
const [xs, ys, j, R] = cherche(() => { const x0 = rnd(1, 4), m = sg * rnd(6, 14), y0 = sg > 0 ? rnd(8, 30) : rnd(90, 140), xs = [0, 1, 2, 3, 4].map((i) => x0 + i), ys = xs.map((x, i) => y0 + m * i + rnd(-7, 7)); return [xs, ys, pick([0, 1, 3, 4]), reg(xs, ys)]; }, ([xs, ys, j, R]) => ys.every((y) => y > 4) && Math.abs(ys[j] - R.a * xs[j] - R.b) >= 2 && Math.abs(R.r) > 0.93 && Math.abs(ys[j] - R.my) > 1 && R.b > 0);
const a = ar(R.a), b = ar(R.b), S = som(ys) - ys[j], p = ar(a * xs[j] + b);
return exo({
title: 'Retrouver une donnée effacée', skill: 'Utiliser le point moyen d\'un nuage',
statement: `${s}\n\n| ${X} | ${xs.map((x) => `$${x}$`).join(' | ')} |\n|---|---|---|---|---|---|\n| ${Y} | ${ys.map((y, i) => (i === j ? '?' : `$${y}$`)).join(' | ')} |\n\nUne valeur a été effacée. La droite des moindres carrés de $y$ en $x$, calculée avec les cinq points, a pour équation exacte $y = ${aff(a, b)}$. Retrouver la valeur effacée.`, answer: String(ys[j]),
hint1: 'Le point effacé n\'est pas forcément sur la droite. Quel point du nuage est sur la droite à coup sûr ?', hint2: 'Calcule $\\bar{x}$, puis $\\bar{y}$ avec la droite. Que vaut alors la somme des cinq $y_i$ ?',
solution: `La droite des moindres carrés passe par le point moyen. Ici, $\\bar{x} = ${nb(R.mx)}$, donc $\\bar{y}$ vaut $${nb(a)} \\times ${nb(R.mx)} ${plus(b)} = ${nb(ar(R.my))}$.\n\nLa somme des cinq $y_i$ est $5 \\times ${nb(ar(R.my))} = ${som(ys)}$.\n\nLes quatre valeurs connues ont pour somme $${S}$. La valeur effacée est $${som(ys)} - ${S} = ${ys[j]}$.`,
fautes: [{ a: [rep(p), rep(ar(p, 0))], m: 'Tu as remplacé $x$ dans l\'équation. Tu obtiens la valeur donnée par la droite, pas celle qui a été observée : un point du nuage n\'est pas toujours sur la droite.' }, { a: rep(S / 4), m: 'C\'est la moyenne des quatre valeurs connues. Elle ne tient pas compte de la droite donnée.' }, { a: rep(ar(R.my)), m: 'C\'est la moyenne $\\bar{y}$ des cinq valeurs. Il reste à en déduire la valeur manquante.' }, { a: String(som(ys)), m: 'C\'est la somme des cinq valeurs. Il reste à retirer celles que tu connais.' }]
});
},
() => {
const lieu = pick(['Sur une île imaginaire', 'Dans un jeu vidéo', 'Dans une cité antique imaginaire', 'Dans une colonie martienne']), inv = Math.random() < 0.5, mil = (x) => Math.abs(x * 1000 - Math.round(x * 1000)) < 1e-9, [p, k, g] = cherche(() => { const p = rnd(20, 95), k = rnd(3, 24) / 2; return [p, k, p / (p + k * (100 - p))]; }, ([p, k, x]) => p !== 50 && mil(x) && ![k, x].some((y) => Math.abs(y - (100 - p) / p) < 1e-9) && [0, 1, 2, 3].every((c) => Math.abs(c ? p / 100 - c * x : x - 0.5) > 1e-9)), P = p / 100, q = ar(g), R = ar(P - q);
const aire = `La courbe de Lorenz relie les points $(0 ; 0)$, $(${nb(P)} ; q)$ et $(1 ; 1)$, où $q$ est la part du premier groupe.\n\nAire sous la courbe : $\\dfrac{${nb(P)}q}{2} + ${nb(ar(1 - P))} \\times \\dfrac{q + 1}{2} = \\dfrac{q + ${nb(ar(1 - P))}}{2}$. L'indice de Gini est donc $1 - (q + ${nb(ar(1 - P))}) = ${nb(P)} - q$.`;
if (inv) return exo({
title: 'Une société en deux groupes', skill: 'Calculer un indice de Gini à partir d\'une situation',
statement: `${lieu}, $${p}\\,\\%$ des habitants ont tous le même revenu. Les autres habitants ont chacun un revenu $k$ fois plus grand, avec $k > 1$. L'indice de Gini de cette société est exactement $${nb(R)}$. Combien vaut $k$ ?`, answer: rep(k),
hint1: 'Note $q$ la part du total que reçoit le premier groupe. La courbe de Lorenz est formée de deux segments : exprime l\'indice en fonction de $q$.', hint2: 'Une fois les deux parts connues, imagine $100$ habitants : quelle part du total chaque habitant a-t-il en moyenne dans chaque groupe ?',
solution: `${aire}\n\nOn résout $${nb(P)} - q = ${nb(R)}$ : $q = ${nb(q)}$. Le premier groupe a la part $${nb(q)}$ du total, le second a la part $${nb(ar(1 - q))}$.\n\nPour $100$ habitants, ces parts se répartissent entre $${p}$ personnes et $${100 - p}$ personnes. Le quotient des revenus individuels est\n$$k = \\frac{${nb(ar(1 - q))} \\div ${100 - p}}{${nb(q)} \\div ${p}} = ${nb(k)}$$`,
fautes: [{ a: rep(ar((1 - q) / q, 2)), m: 'C\'est le quotient des parts des deux groupes. Les deux groupes n\'ont pas le même effectif : ramène chaque part à un seul habitant.' }, { a: rep(ar((100 - p) / p, 2)), m: 'C\'est le quotient des effectifs. Il faut aussi la part du total que reçoit chaque groupe.' }, { a: rep(q), m: 'C\'est la part du total que reçoit le premier groupe. Il reste à comparer le revenu d\'un habitant de chaque groupe.' }]
});
return exo({
title: 'Une société en deux groupes', skill: 'Calculer un indice de Gini à partir d\'une situation',
statement: `${lieu}, $${p}\\,\\%$ des habitants ont tous le même revenu. Les autres habitants ont chacun un revenu $${nb(k)}$ fois plus grand. Calculer l'indice de Gini de cette société.\n\n*Donner la valeur exacte, en écriture décimale.*`, answer: rep(R),
hint1: 'Imagine $100$ habitants, et prends $1$ comme revenu de chaque habitant du premier groupe. Quelle part du total ce groupe a-t-il ?', hint2: 'La courbe de Lorenz est formée de deux segments. Place leur point commun, puis calcule l\'aire sous la courbe : un triangle et un trapèze.',
solution: `On prend $100$ habitants. Le premier groupe a un revenu total de $${p}$, le second de $${100 - p} \\times ${nb(k)} = ${nb((100 - p) * k)}$. Le premier groupe a donc la part $\\dfrac{${p}}{${nb(p + (100 - p) * k)}} = ${nb(q)}$.\n\nLa courbe relie les points $(0 ; 0)$, $(${nb(P)} ; ${nb(q)})$ et $(1 ; 1)$.\n\nAire sous la courbe : $\\dfrac{${nb(P)} \\times ${nb(q)}}{2} + ${nb(ar(1 - P))} \\times \\dfrac{${nb(q)} + 1}{2} = ${nb(ar(P * q / 2 + (1 - P) * (q + 1) / 2))}$.\n\nL'indice de Gini est $1 - 2 \\times ${nb(ar(P * q / 2 + (1 - P) * (q + 1) / 2))} = ${nb(R)}$. C'est aussi la différence $${nb(P)} - ${nb(q)}$ : c'est toujours le cas quand la courbe est formée de deux segments.`,
fautes: [{ a: rep(q), m: 'C\'est la part du total que reçoit le premier groupe. Place le point correspondant sur la courbe de Lorenz, puis calcule une aire.' }, { a: rep(ar(R / 2)), m: 'C\'est l\'aire entre la bissectrice et la courbe. L\'indice de Gini est le double.' }, { a: rep(ar((1 - R) / 2)), m: 'C\'est l\'aire sous la courbe de Lorenz. Il reste à en déduire l\'indice.' }, { a: rep(ar(1 - q)), m: 'C\'est la part du total que reçoit le second groupe. L\'indice de Gini se calcule avec une aire.' }, { a: rep(ar(P - 1 / (1 + k))), m: 'Tu as comparé un seul habitant de chaque groupe. Les deux groupes n\'ont pas le même effectif : calcule le revenu total de chacun.' }]
});
},
() => {
const inv = Math.random() < 0.5, [m, P, g] = cherche(() => [pick([1800, 2000, 2100, 2400, 2700, 3000]), pick([100, 200, 300, 400, 500, 600]), rnd(15, 40) / 100], ([m, P, g]) => { const h = g * m / (m + P); return P / m <= 0.26 && Math.abs(h * 1000 - Math.round(h * 1000)) < 1e-9 && Math.abs(h - ar(g * (1 - P / m), 3)) > 1e-9; }), h = ar(g * m / (m + P)), t = m + P;
const base = `Dans une entreprise, le salaire moyen est de $${nb(m)}$ € par mois et l'indice de Gini des salaires est $${nb(g)}$.`, cle = `Soit $x$ la proportion des moins bien payés. Avant la prime, ils touchent la part $L(x)$. En moyenne par employé de l'entreprise, cela fait $${nb(m)}L(x)$ euros.\n\n`;
const M = inv ? `la prime $P$ ajoute $Px$, et le salaire moyen devient $${nb(m)} + P$.` : `la prime ajoute $${P}x$, et le salaire moyen devient $${nb(m)} + ${P} = ${nb(t)}$ €.`;
return exo({
title: 'La même prime pour tous', skill: 'Étudier l\'effet d\'une mesure sur un indice de Gini',
statement: inv ? `${base} On ajoute à chaque salaire la **même** prime de $P$ euros. L'indice de Gini passe alors à $${nb(h)}$. Calculer $P$.` : `${base} On ajoute à chaque salaire la **même** prime de $${P}$ € par mois. Calculer le nouvel indice de Gini.\n\n*Donner la valeur exacte, en écriture décimale.*`, answer: inv ? String(P) : rep(h),
hint1: 'Note $L(x)$ l\'ancienne part des moins bien payés. Exprime leur nouvelle part $M(x)$, puis l\'écart $x - M(x)$.', hint2: `La nouvelle part $M(x)$ est $\\dfrac{${nb(m)}L(x) + ${inv ? 'P' : P}x}{${inv ? `${nb(m)} + P` : nb(t)}}$. Compare $x - M(x)$ à $x - L(x)$.`,
solution: `${cle}Pour ce groupe, ${M}\n\nLa nouvelle part est donc\n$$M(x) = \\frac{${nb(m)}L(x) + ${inv ? 'P' : P}x}{${inv ? `${nb(m)} + P` : nb(t)}}$$\nOn en déduit $x - M(x) = \\dfrac{${nb(m)}}{${inv ? `${nb(m)} + P` : nb(t)}}\\big(x - L(x)\\big)$ : l'aire, donc l'indice de Gini, est multipliée par ce quotient.\n\n${inv ? `On résout $\\dfrac{${nb(m)}}{${nb(m)} + P} \\times ${nb(g)} = ${nb(h)}$ : $${nb(m)} + P = \\dfrac{${nb(m)} \\times ${nb(g)}}{${nb(h)}} = ${nb(t)}$, donc $P = ${P}$ €.` : `Le nouvel indice est $\\dfrac{${nb(m)}}{${nb(t)}} \\times ${nb(g)} = ${nb(h)}$ : la répartition est un peu moins inégale.`}`,
fautes: inv ? [{ a: String(t), m: 'C\'est le nouveau salaire moyen. Il reste à en déduire la prime.' }, { a: rep(ar(m * (1 - h / g), 2)), m: 'Tu as appliqué la baisse de l\'indice à l\'ancien salaire moyen. C\'est le quotient $\\frac{\\text{ancien salaire moyen}}{\\text{nouveau salaire moyen}}$ qui multiplie l\'indice.' }, { a: rep(ar(m * (g - h), 2)), m: 'Tu as multiplié le salaire moyen par la différence des indices. L\'indice n\'est pas diminué d\'un nombre fixe : il est multiplié par un quotient.' }]
: [{ a: rep(g), m: 'Tu as supposé que rien ne change. C\'est vrai si l\'on **multiplie** tous les salaires par un même nombre, mais ici on ajoute la même somme : les parts changent.' }, { a: [rep(ar(g * (1 - P / m))), rep(ar(g * (1 - P / m), 3))], m: 'Tu as comparé la prime à l\'ancien salaire moyen. Quel est le nouveau total à partager ?' }, { a: [rep(ar(g * t / m)), rep(ar(g * t / m, 3))], m: 'Avec ce résultat, les inégalités augmenteraient. Or une même somme compte davantage pour un petit salaire.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TC2"] = "e7edd9";
