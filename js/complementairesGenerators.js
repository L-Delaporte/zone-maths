/**
 * Exercices générés de l'option mathématiques complémentaires de Terminale (chapitres TC1 et TC2).
 *
 * generateTC1(palier) et generateTC2(palier) s'ajoutent à window.MathsGenerators : l'aiguillage de js/generatorsCore.js
 * les trouve par leur nom. Une famille = une fonction sans argument, un titre. Réponses à saisir, exactes sauf arrondi demandé ;
 * une valeur trop proche d'une limite d'arrondi est écartée (arrondi renvoie null, tirer recommence).
 * Contrôle : scripts/tests/test_complementaires.js recalcule chaque réponse à partir de l'énoncé seul.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const R = (v) => Math.round(v * 100) / 100;
  /** Décimal en mode math : 2{,}5 */
  const d = (v) => G.formatDecimal(v);
  /** Décimal dans une réponse ou une figure : 2,5 */
  const t = (v) => G.formatDecimal(v, { text: true });
  const ff = (n, m) => G.formatFraction(n, m);
  const qa = (n, m) => G.fracAnswer(n, m);
  const EXACT = '\n\n*Réponse : entier, décimal ou fraction irréductible.*';
  const PRES = ['à l\'unité', 'au dixième', 'au centième', 'au millième'];
  const pres = (n) => `\n\n*Arrondir ${PRES[n]}.*`;
  /** « 0,120 », ou null si l'arrondi à n décimales est trop proche d'une limite */
  const arrondi = (v, n) => {
    const s = v * Math.pow(10, n);
    return Math.abs(s - Math.floor(s) - 0.5) < 0.04 ? null : (Math.round(s) / Math.pow(10, n)).toFixed(n).replace('.', ',');
  };
  /** « = » si la valeur s'écrit exactement avec n décimales, « ≈ » sinon */
  const eg = (v, n) => (Math.abs(v * Math.pow(10, n) - Math.round(v * Math.pow(10, n))) < 1e-7 ? '=' : '\\approx');
  const tx = (s) => String(s).replace(',', '{,}');
  const tirer = (f) => { for (let i = 0; i < 400; i++) { const q = f(); if (q) return Object.assign({ type: 'exact' }, q); } return null; };
  /** ax + b : « 2{,}5x - 3 » */
  const affine = (a, b, v = 'x') => `${a === 1 ? '' : a === -1 ? '-' : d(a)}${v}${b ? ` ${b > 0 ? '+' : '-'} ${d(Math.abs(b))}` : ''}`;
  const r6 = (v) => Math.round(v * 1e6) / 1e6;

  // --- Figures (l'aria-label décrit exactement ce qui est tracé) ----------------------------------------------------
  const INK = 'var(--text-main, #0f172a)';
  const SOFT = 'var(--text-muted, #64748b)';
  const BLUE = 'var(--primary, #2563eb)';
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 13}" font-weight="600" fill="${o.c || INK}">${s}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const dot = (x, y, c = INK) => `<circle cx="${R(x)}" cy="${R(y)}" r="3.8" fill="${c}"/>`;
  const poly = (P, fill) => `<polygon points="${P.map(([x, y]) => `${R(x)},${R(y)}`).join(' ')}" fill="${fill}" fill-opacity="0.22"/>`;
  /** Repère : axes gradués et quadrillage facultatif */
  const plan = (w, h, xmin, xmax, ymax, gx, gy, grille) => {
    const X = (x) => 44 + (x - xmin) / (xmax - xmin) * (w - 64), Y = (y) => h - 28 - y / ymax * (h - 46);
    let b = '';
    gx.forEach(([v, s]) => { b += (grille ? L(X(v), Y(0), X(v), Y(ymax), { c: SOFT, w: 0.5 }) : '') + L(X(v), Y(0), X(v), Y(0) + 5) + (s ? T(X(v), Y(0) + 19, s) : ''); });
    gy.forEach(([v, s]) => { b += (grille ? L(X(xmin), Y(v), X(xmax), Y(v), { c: SOFT, w: 0.5 }) : '') + L(X(xmin) - 5, Y(v), X(xmin), Y(v)) + (s ? T(X(xmin) - 8, Y(v) + 4, s, { a: 'end' }) : ''); });
    return { X, Y, b: b + L(X(xmin), Y(0), X(xmax) + 10, Y(0)) + L(X(xmin), Y(0), X(xmin), Y(ymax) - 8) };
  };
  const grad = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => [a + i, String(a + i)]);
  const tableau = (nomX, xs, nomY, ys) => `\n\n| ${nomX} | ${xs.map((v) => `$${v}$`).join(' | ')} |\n| :---: |${xs.map(() => ' :---: |').join('')}\n| ${nomY} | ${ys.map((v) => `$${v}$`).join(' | ')} |\n\n`;

  // =================================================================================================================
  // TC1 : situations
  // =================================================================================================================
  /** Épreuves de Bernoulli répétées : phrase, nom des essais (ns, de, au), premier succès (ok) */
  const ESSAIS = [
    { s: (p) => `Un joueur de fléchettes atteint le centre de la cible avec la probabilité $${p}$ à chaque lancer. Les lancers sont indépendants.`, ns: 'lancers', de: 'de lancers', au: 'au lancer', ok: 'le premier lancer au centre' },
    { s: (p) => `Un robot de tri reconnaît un objet avec la probabilité $${p}$ à chaque essai. Les essais sont indépendants.`, ns: 'essais', de: 'd\'essais', au: 'à l\'essai', ok: 'le premier essai réussi' },
    { s: (p) => `Dans un jeu vidéo, chaque coffre contient une clé avec la probabilité $${p}$, indépendamment des autres coffres.`, ns: 'coffres', de: 'de coffres', au: 'au coffre', ok: 'le premier coffre avec une clé' },
    { s: (p) => `Un pêcheur attrape un poisson avec la probabilité $${p}$ à chaque lancer de ligne. Les lancers sont indépendants.`, ns: 'lancers', de: 'de lancers', au: 'au lancer', ok: 'la première prise' }
  ];
  /** Durées de loi exponentielle : début de phrase, unité au pluriel */
  const DUREES = [
    { s: 'La durée de vie $T$ d\'un composant électronique', u: 'années' },
    { s: 'La durée $T$ entre deux appels reçus par un standard', u: 'minutes' },
    { s: 'La durée $T$ entre deux arrivées de clients dans une boutique', u: 'minutes' },
    { s: 'La durée de fonctionnement sans panne $T$ d\'une machine', u: 'semaines' }
  ];
  const PF = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 6]];
  const P2 = [0.05, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4];
  const LAMBDA = [0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5];

  /** Densités simples sur [0 ; a] : f, x f, x² f et leurs primitives, puis espérance, moment d'ordre 2 et variance en fractions */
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
          statement: `${c.s(`\\frac{${p}}{${q}}`)} On note $X$ le nombre ${c.de} jusqu'au premier succès. Calculer $P(X = ${k})$.${EXACT}`, answer: qa(num, den),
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
          title: 'Loi géométrique : aucun succès avant un rang donné', skill: 'Calculer P(X > k) pour une loi géométrique', statement: `${c.s(d(p))} On note $X$ le nombre ${c.de} jusqu'au premier succès. Calculer $P(X > ${k})$.${pres(3)}`, answer: s,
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
        const a = pick([2, 4, 5, 6, 7]);
        const [f, base, n, m, prim] = pick([
          ...(a === 2 ? [] : [['kx', 'x', a * a, 2, '\\frac{x^2}{2}']]),
          ['kx^2', 'x^2', a * a * a, 3, '\\frac{x^3}{3}'],
          ...(a === 2 ? [] : [[`k(${a} - x)`, `(${a} - x)`, a * a, 2, `${a}x - \\frac{x^2}{2}`]]),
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
        if (num === D || D > 600 || (n === 2 && c + e === a)) return null;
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

  // =================================================================================================================
  // TC2 : situations
  // =================================================================================================================
  /** Séries (x, y) avec des x régulièrement espacés : noms des lignes du tableau et phrase */
  const SERIES = [
    { s: 'On mesure la hauteur $y$ d\'une plante, en cm, au bout de $x$ semaines.', X: 'Semaine $x_i$', Y: 'Hauteur $y_i$', signe: 1 },
    { s: 'Un magasin relève son nombre $y$ de ventes par jour selon le nombre $x$ de publicités diffusées.', X: 'Publicités $x_i$', Y: 'Ventes $y_i$', signe: 1 },
    { s: 'On relève l\'autonomie $y$ d\'une batterie, en heures, après $x$ années d\'utilisation.', X: 'Années $x_i$', Y: 'Autonomie $y_i$', signe: -1 },
    { s: 'On relève la température $y$ d\'un four éteint, en °C, au bout de $x$ minutes.', X: 'Minutes $x_i$', Y: 'Température $y_i$', signe: -1 }
  ];
  const moy = (l) => l.reduce((s, v) => s + v, 0) / l.length;
  /** Cinq points presque alignés, x régulièrement espacés de 1 : { xs, ys, a, b, S, r } ; bruit = écart maximal */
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
  /** Grandeurs à évolution exponentielle, en fonction du temps t : phrase, unité de temps (pluriel, singulier) */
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

  Object.assign(window.MathsGenerators, {
    /** TC1 : lois uniforme discrète, géométrique, à densité, uniforme et exponentielle */
    generateTC1(tier) { return Object.assign({ chapterId: 'TC1' }, generer(TC1, this.resolveTier(tier))); },
    /** TC2 : statistiques à deux variables, courbe de Lorenz et indice de Gini */
    generateTC2(tier) { return Object.assign({ chapterId: 'TC2' }, generer(TC2, this.resolveTier(tier))); }
  });
})();
