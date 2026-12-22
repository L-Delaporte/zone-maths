// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const ff = (n, d) => G.formatFraction(n, d);
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const essais = (...s) => Array.from({ length: 121 }, (_, i) => i / 2 - 30).concat(s);
const FRACTION = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TC1() {
      if (Math.random() < 0.5) {
        const n = pick([3, 4, 5, 6, 10]), p = fr(1, n), q = fr(n - 1, n), N = (n - 1) ** 2, D = n ** 3;
        return {
          type: 'relations', sujet: 'loi géométrique', intro: `À chaque essai, on réussit avec la probabilité $${p}$, indépendamment des autres. $X$ est le rang du premier succès. ${nom()} calcule $P(X = 3)$.`, fausse: 3,
          lignes: [{ t: `La probabilité d'un échec est $1 - ${p} = ${q}$.`, c: `1-1/${n} = ${n - 1}/${n}` }, { t: `Deux échecs puis un succès ont pour probabilité $${q} \\times ${q} \\times ${p} = ${fr(N, D)}$.`, c: `${n - 1}/${n}*${n - 1}/${n}*1/${n} = ${N}/${D}` }, { t: `Le succès peut occuper trois places, donc $P(X = 3) = 3 \\times ${fr(N, D)}$.`, c: `3*${N}/${D} = ${N}/${D}` }],
          pourquoi: 'Le **premier** succès a lieu au troisième essai : il n\'a qu\'une place possible. Le facteur $3$ servirait à compter un succès parmi trois essais, avec une loi binomiale.',
          correction: `$P(X = 3) = ${fr(N, D)}$.`,
          demande: 'Combien vaut $P(X = 3)$ ?' + FRACTION, reponse: qa(N, D), cible: `${N}/${D}`,
          indice: 'Que s\'est-il passé aux deux premiers essais ?', indice2: 'Écris la suite des résultats avec E pour échec et S pour succès.'
        };
      }
      const a = rnd(1, 6), l = pick([4, 5, 8, 10]), b = a + l, c = rnd(a + 1, b - 2), d = rnd(c + 1, b - 1);
      return {
        type: 'relations', sujet: 'loi uniforme sur un intervalle', intro: `$X$ suit la loi uniforme sur $[${a} ; ${b}]$. ${nom()} calcule $P(${c} \\leqslant X \\leqslant ${d})$.`, fausse: 2,
        lignes: [{ t: `L'intervalle $[${c} ; ${d}]$ a pour longueur $${d} - ${c} = ${d - c}$.`, c: `${d}-${c} = ${d - c}` }, { t: `La densité est constante, égale à $${fr(1, b)}$ sur $[${a} ; ${b}]$.`, c: `1/${b} = 1/${l}` }, { t: `La probabilité est l'aire d'un rectangle : $${d - c} \\times ${fr(1, b)} = ${fr(d - c, b)}$.`, c: `${d - c}*1/${b} = ${d - c}/${b}` }],
        pourquoi: `L'aire totale sous la densité doit être égale à $1$. L'intervalle $[${a} ; ${b}]$ a pour longueur $${b} - ${a} = ${l}$, donc la densité est $${fr(1, l)}$.`,
        correction: `$P(${c} \\leqslant X \\leqslant ${d}) = ${d - c} \\times ${fr(1, l)} = ${ff(d - c, l)}$.`,
        demande: `Combien vaut $P(${c} \\leqslant X \\leqslant ${d})$ ?` + FRACTION, reponse: qa(d - c, l), cible: `${d - c}/${l}`,
        indice: 'Calcule l\'aire totale sous la densité choisie.', indice2: `Quelle est la longueur de l'intervalle $[${a} ; ${b}]$ ?`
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
const poly = (P, fill) => `<polygon points="${P.map(([x, y]) => `${R(x)},${R(y)}`).join(' ')}" fill="${fill}" fill-opacity="0.22"/>`;
const plan = (w, h, xmin, xmax, ymax, gx, gy, grille) => {
    const X = (x) => 44 + (x - xmin) / (xmax - xmin) * (w - 64), Y = (y) => h - 28 - y / ymax * (h - 46);
    let b = '';
    gx.forEach(([v, s]) => { b += (grille ? L(X(v), Y(0), X(v), Y(ymax), { c: SOFT, w: 0.5 }) : '') + L(X(v), Y(0), X(v), Y(0) + 5) + (s ? T(X(v), Y(0) + 19, s) : ''); });
    gy.forEach(([v, s]) => { b += (grille ? L(X(xmin), Y(v), X(xmax), Y(v), { c: SOFT, w: 0.5 }) : '') + L(X(xmin) - 5, Y(v), X(xmin), Y(v)) + (s ? T(X(xmin) - 8, Y(v) + 4, s, { a: 'end' }) : ''); });
    return { X, Y, b: b + L(X(xmin), Y(0), X(xmax) + 10, Y(0)) + L(X(xmin), Y(0), X(xmin), Y(ymax) - 8) };
  };
const grad = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => [a + i, String(a + i)]);
const ESSAIS = [
    { s: (p) => `Un joueur de fléchettes atteint le centre de la cible avec la probabilité $${p}$ à chaque lancer. Les lancers sont indépendants.`, ns: 'lancers', de: 'de lancers', au: 'au lancer', ok: 'le premier lancer au centre' },
    { s: (p) => `Un robot de tri reconnaît un objet avec la probabilité $${p}$ à chaque essai. Les essais sont indépendants.`, ns: 'essais', de: 'd\'essais', au: 'à l\'essai', ok: 'le premier essai réussi' },
    { s: (p) => `Dans un jeu vidéo, chaque coffre contient une clé avec la probabilité $${p}$, indépendamment des autres coffres.`, ns: 'coffres', de: 'de coffres', au: 'au coffre', ok: 'le premier coffre avec une clé' },
    { s: (p) => `Un pêcheur attrape un poisson avec la probabilité $${p}$ à chaque lancer de ligne. Les lancers sont indépendants.`, ns: 'lancers', de: 'de lancers', au: 'au lancer', ok: 'la première prise' }
  ];
const DUREES = [
    { s: 'La durée de vie $T$ d\'un composant électronique', u: 'années' },
    { s: 'La durée $T$ entre deux appels reçus par un standard', u: 'minutes' },
    { s: 'La durée $T$ entre deux arrivées de clients dans une boutique', u: 'minutes' },
    { s: 'La durée de fonctionnement sans panne $T$ d\'une machine', u: 'semaines' }
  ];
const PF = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 6]];
const P2 = [0.05, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4];
const LAMBDA = [0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5];
const DENSITES = [
    { f: (a) => `${ff(2, a * a)}x`, xf: (a) => `${ff(2, a * a)}x^2`, x2f: (a) => `${ff(2, a * a)}x^3`, p1: (a) => `${ff(2, 3 * a * a)}x^3`, p2: (a) => `${ff(1, 2 * a * a)}x^4`, E: (a) => [2 * a, 3], M2: (a) => [a * a, 2], V: (a) => [a * a, 18] },
    { f: (a) => `${ff(3, a * a * a)}x^2`, xf: (a) => `${ff(3, a * a * a)}x^3`, x2f: (a) => `${ff(3, a * a * a)}x^4`, p1: (a) => `${ff(3, 4 * a * a * a)}x^4`, p2: (a) => `${ff(3, 5 * a * a * a)}x^5`, E: (a) => [3 * a, 4], M2: (a) => [3 * a * a, 5], V: (a) => [3 * a * a, 80] },
    { f: (a) => `${ff(2, a * a)}(${a} - x)`, xf: (a) => `${ff(2, a * a)}(${a}x - x^2)`, x2f: (a) => `${ff(2, a * a)}(${a}x^2 - x^3)`,
      p1: (a) => `${ff(2, a * a)}\\left(${ff(a, 2)}x^2 - \\frac{x^3}{3}\\right)`, p2: (a) => `${ff(2, a * a)}\\left(${ff(a, 3)}x^3 - \\frac{x^4}{4}\\right)`, E: (a) => [a, 3], M2: (a) => [a * a, 6], V: (a) => [a * a, 18] }
  ];
const TC1 = {
    1: [
      () => {
        const n = pick([8, 10, 12, 15, 16, 18, 20, 24, 25, 30]);
        const intro = pick([`Une roue équilibrée est partagée en $${n}$ secteurs identiques, numérotés de $1$ à $${n}$. On la fait tourner et on note $X$ le numéro obtenu.`, `Un sac contient $${n}$ jetons identiques au toucher, numérotés de $1$ à $${n}$. On tire un jeton au hasard et on note $X$ son numéro.`]);
        const k = rnd(3, n - 2), m = pick([3, 4, 5, 6]);
        const [ev, fav, why] = pick([
          [`$P(X \\ge ${k})$`, n - k + 1, `Les issues favorables sont les entiers de $${k}$ à $${n}$ : il y en a $${n} - ${k} + 1 = ${n - k + 1}$`],
          [`$P(X \\le ${k})$`, k, `Les issues favorables sont les entiers de $1$ à $${k}$ : il y en a $${k}$`],
          [`la probabilité que $X$ soit un multiple de $${m}$`, Math.floor(n / m), n < 2 * m ? `Il y a une seule issue favorable : parmi ces numéros, le seul multiple de $${m}$ est $${m}$` : `Les issues favorables sont les multiples de $${m}$, de $${m}$ à $${m * Math.floor(n / m)}$ : il y en a $${Math.floor(n / m)}$`]
        ]);
        return {
          title: 'Loi uniforme discrète : calculer une probabilité', skill: 'Utiliser une loi uniforme discrète', statement: `${intro} Calculer ${ev}.${EXACT}`, answer: qa(fav, n),
          hint1: 'Tous les numéros ont la même probabilité. Quelle loi suit $X$ ?', hint2: 'Compte les numéros favorables, puis divise par le nombre total de numéros.',
          solution: `$X$ suit la loi uniforme sur $\\{1 ; 2 ; \\dots ; ${n}\\}$ : chaque numéro a la probabilité $\\frac{1}{${n}}$.\n\n${why}.\n\nLa probabilité est ${fav === 1 ? `$\\frac{1}{${n}}$` : `$${fav} \\times \\frac{1}{${n}} = ${ff(fav, n)}$`}.`
        };
      },
      () => {
        const n = rnd(7, 60);
        const [intro, q] = pick([
          [`Un ordinateur choisit au hasard un entier $X$ de $1$ à $${n}$, chaque entier ayant la même probabilité.`, 'Calculer l\'espérance $E(X)$.'],
          [`Une urne contient $${n}$ boules numérotées de $1$ à $${n}$. On tire une boule au hasard, on note son numéro $X$, puis on la remet. On recommence un très grand nombre de fois.`, 'De quel nombre la moyenne des numéros obtenus sera-t-elle très probablement proche ?']
        ]);
        return {
          title: 'Espérance d\'une loi uniforme discrète', skill: 'Calculer l\'espérance d\'une loi uniforme discrète', statement: `${intro} ${q}${EXACT}`, answer: t((n + 1) / 2),
          hint1: 'La loi de $X$ est uniforme : l\'espérance est au milieu entre la plus petite et la plus grande valeur.', hint2: `Pour la loi uniforme sur $\\{1 ; \\dots ; n\\}$, $E(X) = \\frac{n + 1}{2}$. Ici, $n = ${n}$.`,
          solution: `$X$ suit la loi uniforme sur $\\{1 ; 2 ; \\dots ; ${n}\\}$.\n\n$E(X) = \\frac{${n} + 1}{2} = ${d((n + 1) / 2)}$.`
        };
      },
      () => {
        const a = pick([0, 0, 1, 2, 3, 5]), b = a + rnd(6, 20), c = rnd(a + 1, b - 3), e = rnd(c + 1, b - 1);
        const [ev, num, calc] = pick([[`P(X \\le ${c})`, c - a, `${c} - ${a}`], [`P(X \\ge ${c})`, b - c, `${b} - ${c}`], [`P(${c} \\le X \\le ${e})`, e - c, `${e} - ${c}`]]);
        return {
          title: 'Loi uniforme sur un intervalle : calculer une probabilité', skill: 'Calculer une probabilité avec une loi uniforme sur [a ; b]',
          statement: `Une variable aléatoire $X$ suit la loi uniforme sur $[${a} ; ${b}]$. Calculer $${ev}$.${EXACT}`, answer: qa(num, b - a),
          hint1: 'Avec une loi uniforme sur un intervalle, une probabilité est un quotient de deux longueurs.', hint2: `La longueur totale est celle de $[${a} ; ${b}]$. Quelle est la longueur de l'intervalle favorable ?`,
          solution: `$${ev} = \\frac{${calc}}{${b} - ${a}} = \\frac{${num}}{${b - a}}${G.gcd(num, b - a) > 1 ? ` = ${ff(num, b - a)}` : ''}$.`
        };
      },
      () => {
        const a = rnd(0, 3), l = rnd(4, 9), b = a + l, c = rnd(a, b - 2), e = rnd(c + 1, b);
        if (e - c === l) return null;
        const p = plan(340, 170, 0, 13, 0.32, grad(0, 12), [], false), h = 0.2;
        const fig = svg(340, 170, `Densité constante : segment horizontal entre x = ${a} et x = ${b}. L'aire sous ce segment entre x = ${c} et x = ${e} est coloriée.`,
          poly([[p.X(c), p.Y(0)], [p.X(c), p.Y(h)], [p.X(e), p.Y(h)], [p.X(e), p.Y(0)]], BLUE) + p.b + L(p.X(a), p.Y(h), p.X(b), p.Y(h), { c: BLUE, w: 2.6 })
          + [a, c, e, b].map((v) => L(p.X(v), p.Y(0), p.X(v), p.Y(h), { c: v === c || v === e ? BLUE : SOFT, d: '4 3' })).join(''));
        return {
          title: 'Densité constante : une probabilité sur une figure', skill: 'Lire une probabilité comme une aire',
          statement: `La densité d'une variable aléatoire $X$ est constante sur $[${a} ; ${b}]$, et $X$ prend toutes ses valeurs dans cet intervalle.${fig}Quelle probabilité l'aire coloriée représente-t-elle ?${EXACT}`, answer: qa(e - c, l),
          hint1: 'L\'aire totale sous une densité est toujours la même. Quelle est sa valeur ?', hint2: 'Les deux rectangles ont la même hauteur : le quotient des aires est égal au quotient des largeurs.',
          solution: `L'aire totale du grand rectangle vaut $1$ et sa largeur est $${b} - ${a} = ${l}$ : la densité vaut $\\frac{1}{${l}}$.\n\nLe rectangle colorié a pour largeur $${e} - ${c} = ${e - c}$. Son aire est $${e - c} \\times \\frac{1}{${l}} = ${ff(e - c, l)}$.\n\nC'est la probabilité $P(${c} \\le X \\le ${e})$.`
        };
      },
      () => {
        const a = pick([0, 0, 1, 2, 4, 5, 10]), b = a + rnd(5, 30);
        const s = a === 0 ? pick([`Un bus passe toutes les $${b}$ minutes. Le temps d'attente $X$ d'un voyageur, en minutes, suit la loi uniforme sur $[0 ; ${b}]$.`, `Un ordinateur choisit un nombre réel $X$ selon la loi uniforme sur $[0 ; ${b}]$.`])
          : pick([`La durée $X$ d'un trajet, en minutes, suit la loi uniforme sur $[${a} ; ${b}]$.`, `Un ordinateur choisit un nombre réel $X$ selon la loi uniforme sur $[${a} ; ${b}]$.`]);
        return {
          title: 'Espérance d\'une loi uniforme sur un intervalle', skill: 'Calculer l\'espérance d\'une loi uniforme sur [a ; b]', statement: `${s} Calculer $E(X)$.${EXACT}`, answer: t((a + b) / 2),
          hint1: 'La densité est constante : où se trouve la valeur moyenne dans l\'intervalle ?', hint2: 'Pour la loi uniforme sur $[a ; b]$, l\'espérance est la moyenne des deux bornes.',
          solution: `$E(X) = \\frac{${a} + ${b}}{2} = ${d((a + b) / 2)}$. C'est le milieu de l'intervalle.`
        };
      },
      () => {
        const c = pick(DUREES), l = pick([0.01, 0.02, 0.04, 0.05, 0.08, 0.1, 0.125, 0.2, 0.25, 0.4, 0.5]), E = r6(1 / l);
        return {
          title: 'Espérance d\'une loi exponentielle', skill: 'Calculer l\'espérance d\'une loi exponentielle', statement: `${c.s}, en ${c.u}, suit la loi exponentielle de paramètre $\\lambda = ${d(l)}$. Quelle est la valeur moyenne de $T$, en ${c.u} ?`, answer: t(E),
          hint1: 'Plus $\\lambda$ est petit, plus la durée moyenne est grande. Quelle opération relie ces deux nombres ?', hint2: 'L\'espérance d\'une loi exponentielle est l\'inverse de son paramètre.',
          solution: `$E(T) = \\frac{1}{\\lambda} = \\frac{1}{${d(l)}} = ${d(E)}$ ${c.u}.`
        };
      },
      () => {
        const c = pick(DUREES), E = pick([2, 4, 5, 8, 10, 12.5, 16, 20, 25, 40, 50, 80, 100]);
        return {
          title: 'Paramètre d\'une loi exponentielle', skill: 'Déterminer le paramètre d\'une loi exponentielle à partir de son espérance', statement: `${c.s}, en ${c.u}, suit une loi exponentielle de paramètre $\\lambda$. En moyenne, cette durée vaut $${d(E)}$ ${c.u}. Quelle est la valeur de $\\lambda$ ?${EXACT}`, answer: t(1 / E),
          hint1: 'La valeur moyenne donnée est l\'espérance $E(T)$. Quel est son lien avec $\\lambda$ ?', hint2: 'On a $E(T) = \\frac{1}{\\lambda}$. Que vaut alors $\\lambda$ ?',
          solution: `$E(T) = \\frac{1}{\\lambda} = ${d(E)}$, donc $\\lambda = \\frac{1}{${d(E)}} = ${d(1 / E)}$.`
        };
      },
      () => {
        const c = pick(ESSAIS), [p, q] = pick(PF), k = rnd(2, 4), num = Math.pow(q - p, k - 1) * p, den = Math.pow(q, k);
        return {
          title: 'Loi géométrique : rang du premier succès', skill: 'Calculer P(X = k) pour une loi géométrique',
          statement: `${c.s(`\\frac{${p}}{${q}}`)} On note $X$ le nombre de ${c.ns} jusqu'au premier succès. Calculer $P(X = ${k})$.${EXACT}`, answer: qa(num, den),
          hint1: 'Que se passe-t-il avant le premier succès ? Écris la suite des échecs et du succès.', hint2: 'Pour une loi géométrique, $P(X = k) = (1 - p)^{k - 1} \\times p$.',
          solution: `$X$ suit la loi géométrique de paramètre $\\frac{${p}}{${q}}$. L'événement $X = ${k}$ correspond à $${k - 1}$ échec${k > 2 ? 's' : ''}, puis un succès.\n\n$P(X = ${k}) = ${k > 2 ? `\\left(\\frac{${q - p}}{${q}}\\right)^{${k - 1}}` : `\\frac{${q - p}}{${q}}`} \\times \\frac{${p}}{${q}} = ${ff(num, den)}$.`
        };
      },
      () => {
        const c = pick(ESSAIS), p = pick([0.01, 0.02, 0.04, 0.05, 0.08, 0.1, 0.125, 0.2, 0.25, 0.4, 0.5]), E = r6(1 / p);
        return {
          title: 'Espérance d\'une loi géométrique', skill: 'Calculer l\'espérance d\'une loi géométrique', statement: `${c.s(d(p))} Combien ${c.de} faut-il **en moyenne** pour obtenir ${c.ok} ?`, answer: t(E),
          hint1: 'On compte le nombre d\'essais jusqu\'au premier succès : quelle est cette loi ?', hint2: 'L\'espérance d\'une loi géométrique de paramètre $p$ est $\\frac{1}{p}$.',
          solution: `Le rang $X$ du premier succès suit la loi géométrique de paramètre $${d(p)}$.\n\n$E(X) = \\frac{1}{${d(p)}} = ${d(E)}$.`
        };
      }
    ],
    2: [
      () => {
        const c = pick(ESSAIS), p = pick(P2), k = rnd(3, 9), v = Math.pow(1 - p, k), s = arrondi(v, 3);
        if (!s || v < 0.02) return null;
        return {
          title: 'Loi géométrique : aucun succès avant un rang donné', skill: 'Calculer P(X > k) pour une loi géométrique', statement: `${c.s(d(p))} On note $X$ le nombre de ${c.ns} jusqu'au premier succès. Calculer $P(X > ${k})$.${pres(3)}`, answer: s,
          hint1: `Traduis l'événement $X > ${k}$ par une phrase : que s'est-il passé lors des $${k}$ premiers essais ?`, hint2: 'Il n\'y a eu que des échecs, et les essais sont indépendants : les probabilités se multiplient.',
          solution: `$X > ${k}$ signifie que les $${k}$ premiers essais sont des échecs. La probabilité d'un échec est $1 - ${d(p)} = ${d(1 - p)}$.\n\n$P(X > ${k}) = ${d(1 - p)}^{${k}} ${eg(v, 3)} ${tx(s)}$.`
        };
      },
      () => {
        const c = pick(ESSAIS), p = pick(P2), k = rnd(2, 8), v = 1 - Math.pow(1 - p, k), s = arrondi(v, 3);
        if (!s || v > 0.98) return null;
        return {
          title: 'Loi géométrique : réussir avant un rang donné', skill: 'Calculer P(X ≤ k) pour une loi géométrique', statement: `${c.s(d(p))} Quelle est la probabilité d'obtenir le premier succès **au plus tard** ${c.au} numéro $${k}$ ?${pres(3)}`, answer: s,
          hint1: 'L\'événement contraire est plus simple à étudier. Décris-le par une phrase.', hint2: 'Pour une loi géométrique, $P(X \\le k) = 1 - (1 - p)^k$.',
          solution: `Soit $X$ le rang du premier succès : $X$ suit la loi géométrique de paramètre $${d(p)}$.\n\n$P(X \\le ${k}) = 1 - P(X > ${k}) = 1 - ${d(1 - p)}^{${k}} ${eg(v, 3)} ${tx(s)}$.`
        };
      },
      () => {
        const c = pick(DUREES), l = pick(LAMBDA), k = rnd(2, 15), v = Math.exp(-l * k), s = arrondi(v, 3);
        if (!s || v < 0.05 || v > 0.93) return null;
        return {
          title: 'Loi exponentielle : dépasser une durée', skill: 'Calculer P(T > t) pour une loi exponentielle', statement: `${c.s}, en ${c.u}, suit la loi exponentielle de paramètre $\\lambda = ${d(l)}$. Calculer $P(T > ${k})$.${pres(3)}`, answer: s,
          hint1: 'La probabilité de dépasser une durée $t$ s\'écrit avec une seule exponentielle.', hint2: 'On utilise $P(T > t) = e^{-\\lambda t}$ : commence par le produit $\\lambda t$.',
          solution: `$P(T > ${k}) = e^{-${d(l)} \\times ${k}} = e^{-${d(r6(l * k))}} ${eg(v, 3)} ${tx(s)}$.`
        };
      },
      () => {
        const c = pick(DUREES), l = pick(LAMBDA), a = rnd(1, 8), b = a + rnd(1, 8), v = Math.exp(-l * a) - Math.exp(-l * b), s = arrondi(v, 3);
        if (!s || v < 0.05) return null;
        return {
          title: 'Loi exponentielle : durée entre deux valeurs', skill: 'Calculer P(c ≤ T ≤ d) pour une loi exponentielle', statement: `${c.s}, en ${c.u}, suit la loi exponentielle de paramètre $\\lambda = ${d(l)}$. Calculer $P(${a} \\le T \\le ${b})$.${pres(3)}`, answer: s,
          hint1: 'Une probabilité entre deux valeurs s\'obtient par une soustraction. Entre quels nombres ?', hint2: 'Avec $F(t) = 1 - e^{-\\lambda t}$, calcule la différence des valeurs de $F$ aux deux bornes, sans arrondir trop tôt.',
          solution: `$P(${a} \\le T \\le ${b}) = e^{-${d(l)} \\times ${a}} - e^{-${d(l)} \\times ${b}} = e^{-${d(r6(l * a))}} - e^{-${d(r6(l * b))}} ${eg(v, 3)} ${tx(s)}$.`
        };
      },
      () => {
        const a = rnd(2, 6);
        const [f, base, n, m, prim] = pick([
          ['kx', 'x', a * a, 2, '\\frac{x^2}{2}'],
          ['kx^2', 'x^2', a * a * a, 3, '\\frac{x^3}{3}'],
          [`k(${a} - x)`, `(${a} - x)`, a * a, 2, `${a}x - \\frac{x^2}{2}`],
          [`kx(${a} - x)`, `(${a}x - x^2)`, a * a * a, 6, `\\frac{${a}x^2}{2} - \\frac{x^3}{3}`]
        ]);
        return {
          title: 'Trouver la constante d\'une densité', skill: 'Déterminer si une fonction est une densité', statement: `Soit $k$ un réel positif et $f$ la fonction définie sur $[0 ; ${a}]$ par $f(x) = ${f}$. Pour quelle valeur de $k$ la fonction $f$ est-elle une densité de probabilité ?${EXACT}`, answer: qa(m, n),
          hint1: 'Pour une densité, l\'aire totale sous la courbe est fixée. Quelle est cette valeur ?', hint2: `Une primitive de $x \\mapsto ${base}$ est $x \\mapsto ${prim}$. Calcule l'intégrale sur $[0 ; ${a}]$, puis l'équation d'inconnue $k$.`,
          solution: `L'aire sous la courbe doit être égale à $1$.\n\n$\\displaystyle\\int_0^{${a}} ${base}\\,dx = \\left[${prim}\\right]_0^{${a}} = ${ff(n, m)}$.\n\nIl faut donc $k \\times ${ff(n, m)} = 1$, soit $k = ${ff(m, n)}$. La fonction est alors continue et positive sur $[0 ; ${a}]$ : c'est bien une densité.`
        };
      },
      () => {
        const a = rnd(3, 8), c = rnd(1, a - 1), left = Math.random() < 0.5, [hn, hd] = G.simplifyFraction(2, a), h = 2 / a;
        const p = plan(340, 190, 0, a + 0.6, h * 1.15, grad(0, a), [[h, hd === 1 ? `${hn}` : `${hn}/${hd}`]], false);
        const zone = left ? [[p.X(0), p.Y(0)], [p.X(c), p.Y(0)], [p.X(c), p.Y(c * h / a)]] : [[p.X(c), p.Y(0)], [p.X(c), p.Y(c * h / a)], [p.X(a), p.Y(h)], [p.X(a), p.Y(0)]];
        const fig = svg(340, 190, `Courbe d'une densité sur [0 ; ${a}] : segment qui joint les points (0 ; 0) et (${a} ; ${hd === 1 ? hn : `${hn}/${hd}`}). L'aire sous la courbe entre x = ${left ? 0 : c} et x = ${left ? c : a} est coloriée.`,
          poly(zone, BLUE) + p.b + L(p.X(0), p.Y(0), p.X(a), p.Y(h), { c: BLUE, w: 2.6 }) + L(p.X(a), p.Y(0), p.X(a), p.Y(h), { c: SOFT, d: '4 3' }) + L(p.X(c), p.Y(0), p.X(c), p.Y(c * h / a), { c: BLUE, d: '4 3' }) + L(p.X(0), p.Y(h), p.X(a), p.Y(h), { c: SOFT, w: 0.8, d: '3 4' }));
        const num = left ? c * c : a * a - c * c;
        return {
          title: 'Aire sous une densité en triangle', skill: 'Lire une probabilité comme une aire', statement: `Une variable aléatoire $X$ à valeurs dans $[0 ; ${a}]$ a pour densité la fonction affine tracée ci-dessous.${fig}Quelle probabilité l'aire coloriée représente-t-elle ?${EXACT}`, answer: qa(num, a * a),
          hint1: 'On peut se passer d\'intégrale : quelles figures simples reconnais-tu sous la droite ?', hint2: left ? `Le triangle colorié est une réduction du grand triangle, dont l'aire vaut $1$. Compare leurs bases.` : `L'aire totale vaut $1$ : calcule d'abord l'aire du petit triangle non colorié, à gauche.`,
          solution: `La densité est $f(x) = ${ff(2, a * a)}x$ sur $[0 ; ${a}]$ : elle vaut $0$ en $0$ et $${ff(2, a)}$ en $${a}$.\n\nLe triangle situé sous la droite entre $0$ et $${c}$ a pour base $${c}$ et pour hauteur $f(${c}) = ${ff(2 * c, a * a)}$. Son aire est $\\frac{1}{2} \\times ${c} \\times ${ff(2 * c, a * a)} = ${ff(c * c, a * a)}$.\n\n${left ? `C'est l'aire coloriée : $P(X \\le ${c}) = ${ff(c * c, a * a)}$.` : `L'aire totale vaut $1$, donc $P(X \\ge ${c}) = 1 - ${ff(c * c, a * a)} = ${ff(num, a * a)}$.`}`
        };
      },
      () => {
        const a = rnd(3, 10), n = pick([2, 2, 3]), c = rnd(0, a - 2), e = rnd(c + 1, a), D = Math.pow(a, n), num = Math.pow(e, n) - Math.pow(c, n);
        if (num === D || D > 600) return null;
        return {
          title: 'Utiliser une fonction de répartition', skill: 'Calculer une probabilité avec une fonction de répartition', statement: `Une variable aléatoire $X$ à valeurs dans $[0 ; ${a}]$ a pour fonction de répartition $F(x) = \\frac{x^${n}}{${D}}$ sur $[0 ; ${a}]$. Calculer $P(${c} \\le X \\le ${e})$.${EXACT}`, answer: qa(num, D),
          hint1: 'Rappelle-toi la définition : $F(x) = P(X \\le x)$.', hint2: 'La probabilité cherchée est une différence entre deux valeurs de $F$.',
          solution: `$P(${c} \\le X \\le ${e}) = F(${e}) - F(${c}) = \\frac{${Math.pow(e, n)}}{${D}} - \\frac{${Math.pow(c, n)}}{${D}} = ${ff(num, D)}$.`
        };
      }
    ],
    3: [
      () => {
        const c = pick(ESSAIS), p = pick(P2), m = rnd(2, 9), k = rnd(2, 6), v = Math.pow(1 - p, k), s = arrondi(v, 3);
        if (!s || m === k) return null;
        return {
          title: 'Absence de mémoire d\'une loi géométrique', skill: 'Utiliser l\'absence de mémoire d\'une loi géométrique', statement: `${c.s(d(p))} Les $${m}$ premiers ${c.ns} n'ont donné aucun succès. Quelle est la probabilité que les $${k}$ ${c.ns} suivants ne donnent aucun succès non plus ?${pres(3)}`, answer: s,
          hint1: 'Les échecs déjà obtenus changent-ils la probabilité de réussir le prochain essai ?', hint2: 'Avec une loi géométrique, $P_{X > m}(X > m + n) = P(X > n)$. Que vaut $n$ ici ?',
          solution: `Soit $X$ le rang du premier succès. On cherche $P_{X > ${m}}(X > ${m + k})$.\n\nLa loi géométrique est sans mémoire : cette probabilité est égale à $P(X > ${k}) = ${d(1 - p)}^{${k}} ${eg(v, 3)} ${tx(s)}$.\n\nLes $${m}$ premiers échecs n'interviennent pas dans le calcul.`
        };
      },
      () => {
        const [u, us] = pick([['ans', 'années'], ['mois', 'mois'], ['semaines', 'semaines']]);
        const obj = pick(['un capteur', 'un relais électrique', 'un composant électronique']), E = pick([4, 5, 8, 10, 12, 16, 20, 25]), s0 = rnd(2, 12), k = rnd(2, 12), v = Math.exp(-k / E), s = arrondi(v, 3);
        if (!s || s0 === k || v < 0.1) return null;
        return {
          title: 'Absence de mémoire d\'une loi exponentielle', skill: 'Utiliser l\'absence de mémoire d\'une loi exponentielle', statement: `La durée de vie $T$ d'${obj}, en ${us}, suit une loi exponentielle d'espérance $${E}$. Il fonctionne déjà depuis $${s0}$ ${u}. Quelle est la probabilité qu'il fonctionne encore au moins $${k}$ ${u} de plus ?${pres(3)}`, answer: s,
          hint1: 'Une propriété de la loi exponentielle permet d\'oublier le temps déjà passé. Laquelle ?', hint2: 'Trouve d\'abord $\\lambda$ à partir de l\'espérance, puis calcule $P(T \\ge t)$ pour la durée **supplémentaire**.',
          solution: `$E(T) = \\frac{1}{\\lambda} = ${E}$, donc $\\lambda = \\frac{1}{${E}}$.\n\nLa loi exponentielle est sans mémoire : $P_{T \\ge ${s0}}(T \\ge ${s0 + k}) = P(T \\ge ${k}) = e^{-${ff(k, E)}} ${eg(v, 3)} ${tx(s)}$.`
        };
      },
      () => {
        const c = pick(DUREES), k = rnd(2, 12), p = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), sup = Math.random() < 0.5, S = sup ? p : r6(1 - p), l = -Math.log(S) / k, s = arrondi(l, 3);
        if (!s || l < 0.03) return null;
        return {
          title: 'Retrouver le paramètre d\'une loi exponentielle', skill: 'Déterminer le paramètre d\'une loi exponentielle à partir d\'une probabilité', statement: `${c.s}, en ${c.u}, suit une loi exponentielle de paramètre $\\lambda$. On sait que $P(T ${sup ? '>' : '\\le'} ${k}) = ${d(p)}$. Déterminer $\\lambda$.${pres(3)}`, answer: s,
          hint1: 'Écris la probabilité donnée avec une exponentielle : tu obtiens une équation d\'inconnue $\\lambda$.', hint2: 'Isole l\'exponentielle, puis applique la fonction $\\ln$. Le paramètre doit être positif.',
          solution: `${sup ? `$P(T > ${k}) = e^{-${k}\\lambda} = ${d(p)}$.` : `$P(T \\le ${k}) = 1 - e^{-${k}\\lambda} = ${d(p)}$, donc $e^{-${k}\\lambda} = ${d(S)}$.`}\n\nOn applique la fonction $\\ln$ : $-${k}\\lambda = \\ln(${d(S)})$, donc $\\lambda = -\\frac{\\ln(${d(S)})}{${k}} ${eg(l, 3)} ${tx(s)}$.`
        };
      },
      () => {
        const a = rnd(2, 9), D = pick(DENSITES), [n, m] = D.E(a);
        return {
          title: 'Espérance d\'une variable à densité', skill: 'Calculer l\'espérance d\'une loi à densité par une intégrale', statement: `Une variable aléatoire $X$ a pour densité la fonction $f$ définie sur $[0 ; ${a}]$ par $f(x) = ${D.f(a)}$. Calculer $E(X)$.${EXACT}`, answer: qa(n, m),
          hint1: 'L\'espérance est l\'intégrale d\'un produit. Quel facteur faut-il ajouter devant $f(x)$ ?', hint2: `Calcule $\\displaystyle\\int_0^{${a}} x\\,f(x)\\,dx$ à l'aide d'une primitive.`,
          solution: `$E(X) = \\displaystyle\\int_0^{${a}} x\\,f(x)\\,dx = \\int_0^{${a}} ${D.xf(a)}\\,dx = \\left[${D.p1(a)}\\right]_0^{${a}} = ${ff(n, m)}$.`
        };
      },
      () => {
        const a = pick([0, 0, 1, 2]), b = a + rnd(8, 20), c = rnd(a + 1, b - 4), e = rnd(c + 1, b - 1);
        return {
          title: 'Loi uniforme et probabilité conditionnelle', skill: 'Calculer une probabilité conditionnelle avec une loi uniforme', statement: `Une variable aléatoire $X$ suit la loi uniforme sur $[${a} ; ${b}]$. Calculer la probabilité que $X \\le ${e}$ **sachant que** $X \\ge ${c}$.${EXACT}`, answer: qa(e - c, b - c),
          hint1: 'Utilise la formule $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$. Quel intervalle correspond à $A \\cap B$ ?', hint2: `Une fois que l'on sait que $X \\ge ${c}$, les valeurs possibles sont celles de $[${c} ; ${b}]$.`,
          solution: `$P(X \\ge ${c}) = \\frac{${b - c}}{${b - a}}$ et $P(${c} \\le X \\le ${e}) = \\frac{${e - c}}{${b - a}}$.\n\nLa probabilité conditionnelle est le quotient : $P_{X \\ge ${c}}(X \\le ${e}) = \\frac{${e - c}}{${b - c}}${G.gcd(e - c, b - c) > 1 ? ` = ${ff(e - c, b - c)}` : ''}$.`
        };
      },
      () => {
        const a = rnd(0, 6), l = rnd(3, 18, [12]), b = a + l;
        return {
          title: 'Variance d\'une loi uniforme sur un intervalle', skill: 'Calculer la variance d\'une loi uniforme sur [a ; b]', statement: `Une variable aléatoire $X$ suit la loi uniforme sur $[${a} ; ${b}]$. Calculer sa variance $V(X)$.${EXACT}`, answer: qa(l * l, 12),
          hint1: 'La variance dépend seulement de la longueur de l\'intervalle, pas de sa position.', hint2: 'Pour la loi uniforme sur $[a ; b]$, $V(X) = \\frac{(b - a)^2}{12}$.',
          solution: `$V(X) = \\frac{(${b} - ${a})^2}{12} = \\frac{${l * l}}{12}${G.gcd(l * l, 12) > 1 ? ` = ${ff(l * l, 12)}` : ''}$.`
        };
      },
      () => {
        const a = pick([0, 0, 1, 2, 5]), l = pick([5, 10, 12, 15, 20, 25, 30, 40]), b = a + l, p = pick([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.9]), sup = Math.random() < 0.4, c = r6(sup ? b - p * l : a + p * l);
        if (c === l) return null;
        return {
          title: 'Retrouver une borne avec une loi uniforme', skill: 'Résoudre une équation avec une loi uniforme', statement: `Une variable aléatoire $X$ suit la loi uniforme sur $[${a} ; ${b}]$. Déterminer le réel $c$ tel que $P(X ${sup ? '\\ge' : '\\le'} c) = ${d(p)}$.${EXACT}`, answer: t(c),
          hint1: 'Écris la probabilité comme un quotient de longueurs : tu obtiens une équation d\'inconnue $c$.', hint2: `L'intervalle entier mesure $${l}$. Quelle longueur correspond à la probabilité $${d(p)}$ ?`,
          solution: sup ? `$P(X \\ge c) = \\frac{${b} - c}{${l}} = ${d(p)}$, donc $${b} - c = ${d(r6(p * l))}$ et $c = ${d(c)}$.` : a === 0 ? `$P(X \\le c) = \\frac{c}{${l}} = ${d(p)}$, donc $c = ${d(p)} \\times ${l} = ${d(c)}$.` : `$P(X \\le c) = \\frac{c - ${a}}{${l}} = ${d(p)}$, donc $c - ${a} = ${d(r6(p * l))}$ et $c = ${d(c)}$.`
        };
      }
    ],
    4: [
      () => {
        const c = pick(ESSAIS), p = pick([0.03, 0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3]), s = pick([0.8, 0.9, 0.95, 0.99, 0.999]), x = Math.log(1 - s) / Math.log(1 - p), n = Math.ceil(x);
        if (Math.abs(x - Math.round(x)) < 0.04 || n < 4) return null;
        const reste = r6(1 - s);
        return {
          title: 'Nombre minimal d\'essais', skill: 'Déterminer un seuil avec une loi géométrique', statement: `${c.s(d(p))} Combien ${c.de} faut-il prévoir, **au minimum**, pour obtenir au moins un succès avec une probabilité supérieure ou égale à $${d(s)}$ ?`, answer: String(n),
          hint1: 'Passe par l\'événement contraire : aucun succès pendant les $n$ essais.', hint2: `Résous $${d(r6(1 - p))}^n \\le ${d(reste)}$ avec la fonction $\\ln$. Attention au signe de $\\ln(${d(r6(1 - p))})$.`,
          solution: `Le rang $X$ du premier succès suit la loi géométrique de paramètre $${d(p)}$. On veut $P(X \\le n) = 1 - ${d(r6(1 - p))}^n \\ge ${d(s)}$, soit $${d(r6(1 - p))}^n \\le ${d(reste)}$.\n\nComme $\\ln(${d(r6(1 - p))}) < 0$, on obtient $n \\ge \\frac{\\ln(${d(reste)})}{\\ln(${d(r6(1 - p))})} ${eg(x, 2)} ${d(Math.round(x * 100) / 100)}$.\n\nIl faut prévoir au moins $${n}$ ${c.ns}.`
        };
      },
      () => {
        const [obj, u] = pick([['d\'une lampe', 'mois'], ['d\'un atome radioactif', 'jours'], ['d\'une batterie', 'semaines'], ['d\'un disque dur', 'mois']]), E = rnd(6, 60), v = E * Math.LN2, s = arrondi(v, 1);
        if (!s) return null;
        return {
          title: 'Médiane d\'une loi exponentielle', skill: 'Calculer une médiane ou une demi-vie', statement: `La durée de vie $T$ ${obj}, en ${u}, suit une loi exponentielle d'espérance $${E}$. Déterminer la durée $t$, en ${u}, telle que $P(T \\le t) = 0{,}5$.${pres(1)}`, answer: s,
          hint1: 'La médiane n\'est pas égale à l\'espérance. Traduis l\'égalité $P(T \\le t) = 0{,}5$ avec une exponentielle.', hint2: 'On obtient $e^{-\\lambda t} = 0{,}5$, où $\\lambda$ est l\'inverse de l\'espérance.',
          solution: `$E(T) = ${E}$, donc $\\lambda = \\frac{1}{${E}}$.\n\n$1 - e^{-\\lambda t} = 0{,}5 \\iff e^{-\\lambda t} = 0{,}5 \\iff t = \\frac{\\ln 2}{\\lambda} = ${E}\\ln 2 ${eg(v, 1)} ${tx(s)}$ ${u}.`
        };
      },
      () => {
        const obj = pick(['d\'un lave-linge', 'd\'un vélo électrique', 'd\'une imprimante', 'd\'un réfrigérateur']), E = pick([6, 8, 9, 10, 12, 14, 15, 18, 20]), p = pick([0.05, 0.1, 0.15, 0.2, 0.25]), v = -E * Math.log(1 - p), s = arrondi(v, 2);
        if (!s) return null;
        return {
          title: 'Durée correspondant à une probabilité', skill: 'Résoudre une équation avec une loi exponentielle', statement: `La durée de fonctionnement sans panne $T$ ${obj}, en années, suit une loi exponentielle d'espérance $${E}$. Déterminer la durée $t$, en années, telle que la probabilité d'une panne avant $t$ soit égale à $${d(p)}$.${pres(2)}`, answer: s,
          hint1: 'Une panne avant $t$ correspond à l\'événement $T \\le t$. Écris sa probabilité.', hint2: `Il faut résoudre $e^{-t/${E}} = ${d(r6(1 - p))}$ avec la fonction $\\ln$.`,
          solution: `$\\lambda = \\frac{1}{${E}}$ et $P(T \\le t) = 1 - e^{-t/${E}} = ${d(p)}$, donc $e^{-t/${E}} = ${d(r6(1 - p))}$.\n\n$t = -${E}\\ln(${d(r6(1 - p))}) ${eg(v, 2)} ${tx(s)}$ ans.`
        };
      },
      () => {
        const a = rnd(2, 9), D = pick(DENSITES), [n, m] = D.E(a), [n2, m2] = D.M2(a), [nv, mv] = D.V(a);
        return {
          title: 'Variance d\'une variable à densité', skill: 'Calculer la variance d\'une loi à densité par une intégrale', statement: `Une variable aléatoire $X$ a pour densité la fonction $f$ définie sur $[0 ; ${a}]$ par $f(x) = ${D.f(a)}$. Calculer sa variance $V(X)$.${EXACT}`, answer: qa(nv, mv),
          hint1: 'Commence par calculer l\'espérance $E(X)$ : la variance en dépend.', hint2: `Utilise $V(X) = \\displaystyle\\int_0^{${a}} x^2 f(x)\\,dx - \\big(E(X)\\big)^2$.`,
          solution: `$E(X) = \\displaystyle\\int_0^{${a}} ${D.xf(a)}\\,dx = \\left[${D.p1(a)}\\right]_0^{${a}} = ${ff(n, m)}$.\n\n$\\displaystyle\\int_0^{${a}} x^2 f(x)\\,dx = \\int_0^{${a}} ${D.x2f(a)}\\,dx = \\left[${D.p2(a)}\\right]_0^{${a}} = ${ff(n2, m2)}$.\n\n$V(X) = ${ff(n2, m2)} - \\left(${ff(n, m)}\\right)^2 = ${ff(nv, mv)}$.`
        };
      },
      () => {
        const [s0, u] = pick([['Un parking facture chaque **heure commencée**. La durée $T$ d\'un stationnement, en heures,', 'heures'], ['Un service de location facture chaque **jour commencé**. La durée $T$ d\'une location, en jours,', 'jours'], ['Une hotline facture chaque **minute commencée**. La durée $T$ d\'un appel, en minutes,', 'minutes']]);
        const l = pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.5, 0.6]), k = rnd(2, 6), v = Math.exp(-l * (k - 1)) - Math.exp(-l * k), s = arrondi(v, 3);
        if (!s) return null;
        return {
          title: 'Du temps continu aux durées facturées', skill: 'Relier loi exponentielle et loi géométrique', statement: `${s0} suit la loi exponentielle de paramètre $\\lambda = ${d(l)}$. Quelle est la probabilité que l'on facture exactement $${k}$ ${u} ?${pres(3)}`, answer: s,
          hint1: 'Entre quelles valeurs la durée réelle $T$ doit-elle se trouver pour cette facturation ?', hint2: 'Toute unité commencée est due : l\'unité précédente est dépassée, et la dernière n\'est pas dépassée. Utilise la fonction de répartition.',
          solution: `On facture $${k}$ ${u} quand $${k - 1} < T \\le ${k}$.\n\n$P(${k - 1} < T \\le ${k}) = e^{-${d(l)} \\times ${k - 1}} - e^{-${d(l)} \\times ${k}} = e^{-${d(r6(l * (k - 1)))}} - e^{-${d(r6(l * k))}} ${eg(v, 3)} ${tx(s)}$.\n\nLe nombre d'unités facturées suit une loi géométrique, de paramètre $1 - e^{-${d(l)}}$.`
        };
      },
      () => {
        const a = pick([4, 5, 8, 10, 12, 15, 20]), b = pick([6, 9, 10, 16, 18, 24, 25, 30]), k = rnd(2, 8), v = Math.exp(-k / a - k / b), s = arrondi(v, 3);
        const [intro, q] = pick([['Un appareil contient deux composants dont les durées de vie, en années, sont indépendantes et suivent des lois exponentielles', 'Quelle est la probabilité que les **deux** composants fonctionnent encore au bout de'], ['Une salle est éclairée par deux projecteurs. Leurs durées de vie, en années, sont indépendantes et suivent des lois exponentielles', 'Quelle est la probabilité que les **deux** projecteurs fonctionnent encore au bout de']]);
        if (!s || a === b || v < 0.05) return null;
        return {
          title: 'Deux durées de vie indépendantes', skill: 'Combiner indépendance et loi exponentielle', statement: `${intro} d'espérances $${a}$ et $${b}$. ${q} $${k}$ ans ?${pres(3)}`, answer: s,
          hint1: 'Traite d\'abord chaque élément séparément. Que permet ensuite l\'indépendance ?', hint2: 'Pour chacun, $P(T > t) = e^{-t/E(T)}$. On multiplie ensuite les deux probabilités.',
          solution: `Pour le premier : $P(T_1 > ${k}) = e^{-${ff(k, a)}}$. Pour le second : $P(T_2 > ${k}) = e^{-${ff(k, b)}}$.\n\nLes durées sont indépendantes : la probabilité cherchée est le produit $e^{-${ff(k, a)}} \\times e^{-${ff(k, b)}} = e^{-${ff(k * (a + b), a * b)}} ${eg(v, 3)} ${tx(s)}$.`
        };
      },
      () => {
        const a = rnd(2, 12), b = rnd(a + 2, 30), n = a * a + b * b, m = 2 * (a + b);
        const [v, vs] = pick([['bus', 'bus'], ['métro', 'métros'], ['navette', 'navettes']]);
        return {
          title: 'Attente moyenne quand les passages sont irréguliers', skill: 'Calculer une moyenne avec une loi uniforme et une intégrale', statement: `Les ${vs} passent en alternance avec un intervalle de $${a}$ minutes, puis un intervalle de $${b}$ minutes, et ainsi de suite. On arrive au hasard : l'instant d'arrivée suit la loi uniforme sur $[0 ; ${a + b}]$, avec un passage aux instants $0$, $${a}$ et $${a + b}$. Quelle est l'attente moyenne, en minutes, avant ${v === 'navette' ? 'la prochaine navette' : `le prochain ${v}`} ?${EXACT}`, answer: qa(n, m),
          hint1: 'On a plus de chances d\'arriver pendant le grand intervalle que pendant le petit.', hint2: `L'attente moyenne est la valeur moyenne, sur $[0 ; ${a + b}]$, du temps d'attente en fonction de l'instant d'arrivée. Sa courbe forme deux triangles.`,
          solution: `Si l'on arrive à l'instant $u$, l'attente est $${a} - u$ pour $0 \\le u \\le ${a}$, et $${a + b} - u$ pour $${a} < u \\le ${a + b}$.\n\nL'aire sous la courbe de cette attente est celle de deux triangles : $\\frac{${a}^2}{2} + \\frac{${b}^2}{2} = ${d(n / 2)}$.\n\nOn divise par la longueur $${a + b}$ de l'intervalle : l'attente moyenne est $${ff(n, m)}$ minutes.\n\nElle dépasse la moitié de l'intervalle moyen, qui vaut $${d((a + b) / 4)}$ minutes : c'est le paradoxe de l'inspection.`
        };
      }
    ]
  };
const plus = (l) => l.map((v, i) => (i ? (v < 0 ? ` - ${d(-v)}` : ` + ${d(v)}`) : d(v))).join('');
const generer = (familles, tier) => { const T4 = familles[tier] ? tier : 1; return Object.assign({ tier: T4 }, tirer(pick(familles[T4]))); };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generateTC1(tier) { return Object.assign({ chapterId: 'TC1' }, generer(TC1, this.resolveTier(tier))); }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TC1"] = "d78987";
