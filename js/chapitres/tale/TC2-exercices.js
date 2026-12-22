// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TC2() {
      const k = rnd(-6, 6, [0, 1, -1]), C = 2 * k, Vy = 2 * k * k + rnd(1, 4);
      return {
        type: 'relations', sujet: 'droite des moindres carrés', intro: `Une série a pour valeurs $x$ : $1$ ; $2$ ; $3$ ; $4$ ; $5$. On donne $\\text{cov}(x ; y) = ${C}$ et $V(y) = ${Vy}$. ${nom()} calcule le coefficient directeur $a$ de la droite d'ajustement de $y$ en $x$ par la méthode des moindres carrés.`, fausse: 3,
        lignes: [{ t: 'La moyenne de $x$ est $\\dfrac{1 + 2 + 3 + 4 + 5}{5} = 3$.', c: '(1+2+3+4+5)/5 = 3' }, { t: 'La variance de $x$ est $\\dfrac{4 + 1 + 0 + 1 + 4}{5} = 2$.', c: '(4+1+0+1+4)/5 = 2' }, { t: `On divise la covariance par la variance de $y$ : $a = ${fr(C, Vy)}$.`, c: `${par(C)}/${Vy} = ${k}` }],
        pourquoi: 'Pour la droite de $y$ **en** $x$, on divise la covariance par la variance de $x$. Diviser par $V(y)$ donne la droite de $x$ en $y$.',
        correction: `$a = ${fr('\\text{cov}(x ; y)', 'V(x)')} = ${fr(C, 2)} = ${k}$.`,
        demande: 'Combien vaut $a$ ?', reponse: k, cible: String(k),
        indice: 'À quoi sert la variance calculée à la deuxième ligne ?', indice2: 'De combien $y$ varie-t-il en moyenne quand $x$ augmente de $1$ ? Cherche un nombre « par unité de $x$ ».'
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
        const p = plan(320, 260, 0, 9, 9, grad(0, 9), grad(1, 9), true), q = pick(['abscisse', 'ordonnée']), l = q === 'abscisse' ? xs : ys, v = r6(moy(l));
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
        if (es.filter((e) => e !== 0).length < 3) return null;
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
        const k = rnd(1, 7) / 10, n = pick([2, 2, 3]), x = pick([0.5, 0.6, 0.7, 0.8, 0.9]), q = pick(RICHESSES), v = r6(k * x + (1 - k) * Math.pow(x, n)), riche = r6(100 * (1 - v)), pop = Math.round(100 * (1 - x));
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
        const up = Math.random() < 0.65, c = pick(up ? EXPOS : BAISSES), a = (up ? 1 : -1) * rnd(2, 35) / 100, b = rnd(20, 60) / 10, v = 100 * Math.abs(Math.exp(a) - 1), s = arrondi(v, 1);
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
          solution: `Les hauteurs successives sont $0$, ${c.slice(1).map((v) => `$${d(v / 100)}$`).join(', ')} et $1$.\n\nEn additionnant les cinq trapèzes, chaque hauteur intermédiaire compte deux fois avec le facteur $\\frac{1}{2}$ : l'aire est $0{,}2 \\times \\left(${c.slice(1).map((v) => d(v / 100)).join(' + ')} + \\frac{1}{2}\\right) = ${d(aire)}$.\n\n$G = 1 - 2 \\times ${d(aire)} = ${d(g)}$.`
        };
      },
      () => {
        const al = rnd(2, 12), N = al - 1, D = al + 1, q = pick(RICHESSES);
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
          ['On mesure la tension $y$, en volts, aux bornes d\'une résistance selon l\'intensité $x$, en ampères.', '$x_i$', '$y_i$', rnd(8, 40)],
          ['On mesure l\'allongement $y$ d\'un ressort, en mm, selon la masse suspendue $x$, en hectogrammes.', '$x_i$', '$y_i$', rnd(5, 25)],
          ['On mesure la distance $y$ parcourue par un drone, en mètres, selon la durée de vol $x$, en secondes.', '$x_i$', '$y_i$', rnd(4, 15)]
        ]);
        const xs = pick([[1, 2, 3, 4], [1, 2, 3, 5], [2, 3, 4, 5], [1, 3, 4, 6]]), ys = xs.map((x) => m * x + rnd(-2, 2)), P = xs.map((x, i) => x * ys[i]), A = P.reduce((u, v) => u + v, 0), B = xs.reduce((u, x) => u + x * x, 0), v = A / B, s2 = arrondi(v, 2);
        if (!s2) return null;
        return {
          title: 'Droite passant par l\'origine et moindres carrés', skill: 'Minimiser une somme de carrés avec un trinôme', statement: `${s}${tableau(X, xs, Y, ys)}La théorie prévoit une relation de proportionnalité $y = ax$. Déterminer la valeur de $a$ qui rend minimale la somme $S(a) = \\displaystyle\\sum (y_i - ax_i)^2$.${pres(2)}`, answer: s2,
          hint1: 'Développe $S(a)$ : c\'est un trinôme du second degré dont la variable est $a$.', hint2: 'Un trinôme $Aa^2 - 2Ba + C$, avec $A > 0$, est minimal pour $a = \\frac{B}{A}$. Ici, $A = \\sum x_i^2$ et $B = \\sum x_iy_i$.',
          solution: `$S(a) = a^2\\sum x_i^2 - 2a\\sum x_iy_i + \\sum y_i^2$ est minimale pour $a = \\frac{\\sum x_iy_i}{\\sum x_i^2}$.\n\n$\\sum x_iy_i = ${P.join(' + ')} = ${A}$ et $\\sum x_i^2 = ${xs.map((x) => x * x).join(' + ')} = ${B}$.\n\n$a = \\frac{${A}}{${B}} ${eg(v, 2)} ${tx(s2)}$.`
        };
      },
      () => {
        const c = pick(SERIES), q = serie(c.signe, 2);
        if (q.S < 0.5) return null;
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
(window.MathsChapitres = window.MathsChapitres || {})["TC2"] = "b826ea";
