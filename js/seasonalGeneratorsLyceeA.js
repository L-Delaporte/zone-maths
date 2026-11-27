/**
 * Palier Noël : familles supplémentaires, lycée : 2nde, 1re spécialité, 1re technologique.
 * Extension de js/seasonalGenerators.js (chargé avant) : chaque famille est déclarée par G.register(clé, fn, [[niveau, domaine]…]).
 * Vérificateurs indépendants : scripts/tests/seasonal_verify_lyceea.js. Script classique : ni module, ni eval, ni lookbehind.
 */
(function () {
  'use strict';
  const G = window.MathsSeasonalGenerators;
  if (!G || typeof G.register !== 'function') return;
  const H = G.helpers;
  const { rnd, pick, gcd, nz, roundTo, nearTie, txt, tex, money, par, pm, mono, smono, lin, polyTex, fracTex, fracTxt, substTex, de, exact,
    LUTINS, RENNES, FILLES, ENFANTS, INT, INT_REL, NUM, EUR, FRAC, EXACT, ROUND, DEGRE, PAIR } = H;

  const python = (lines) => '\n```python\n' + lines.join('\n') + '\n```\n';
  const R = (key, fn, where, weight) => G.register(key, fn, where, weight);
  /** somme affichée sans « + - » : 3 - 2 + 5 */
  const sumTex = (vals) => vals.map((v, i) => (i === 0 ? tex(v) : pm(v))).join(' ');
  /** facteur (x - r), ou x si r = 0 */
  const fact = (r) => (r === 0 ? 'x' : `(x ${pm(-r)})`);
  /** fraction de deux entiers positifs, suivie de sa forme irréductible si elle diffère */
  /** produit de deux facteurs (x - r1)(x - r2), le facteur x éventuel en premier : x(x + 6) */
  const fact2 = (r1, r2) => (r2 === 0 ? `x${fact(r1)}` : `${fact(r1)}${fact(r2)}`);
  const fracSimp = (n, d) => `\\frac{${n}}{${d}}` + (gcd(n, d) > 1 ? ` = ${fracTex(n, d)}` : '');
  const pl = (n, w) => (n > 1 ? `${w}s` : w);
  /** élision devant un prénom (voyelle ou h muet, jamais Y) : « que Léa », « qu'Inès », « d'Hugo », « de Yanis » */
  const elide = (name) => /^[AEIOUHÉÈÊ]/.test(name);
  const que = (name) => (elide(name) ? `qu'${name}` : `que ${name}`);
  const deN = (name) => (elide(name) ? `d'${name}` : `de ${name}`);

  // ===========================================================================
  // SECONDE
  // ===========================================================================

  // 2nde nombres : inéquation du premier degré (budget, objectif de bénéfice)
  const ACHATS = ['boules de Noël en verre', 'sachets de papillotes', 'cartes de vœux', 'petits sapins en bois', 'guirlandes lumineuses', 'bougies parfumées'];
  R('la_2_inequation', () => {
    const name = pick(ENFANTS);
    if (Math.random() < 0.5) {
      const obj = pick(ACHATS);
      const B = rnd(4, 15) * 10, f = rnd(5, 25), pc = rnd(150, 990);
      const num = (B - f) * 100, ratio = num / pc, n = Math.floor(ratio);
      if (n < 3 || num % pc === 0 || Number.isInteger(roundTo(ratio, 2))) return null;
      const approx = (num * 100) % pc === 0 ? '=' : '\\approx';
      const p = tex(pc / 100);
      return exact({
        title: 'Le budget décoration', skill: 'Résoudre une inéquation du premier degré',
        statement: `Pour décorer le chalet du club de ski, ${name} dispose d'un budget de $${B}$ €. Il faut d'abord payer $${f}$ € de livraison, puis acheter des ${obj} à $${money(pc)}$ € l'unité. On note $n$ le nombre ${de(obj)} : le budget est respecté lorsque $${f} + ${p}n \\leqslant ${B}$. Quel est le nombre maximal ${de(obj)} ${que(name)} peut acheter ?`,
        instr: INT, answer: String(n),
        hint1: `Isole $n$ : soustrais $${f}$ aux deux membres, puis divise par $${p}$.`,
        hint2: "$n$ est un nombre entier : prends le plus grand entier qui vérifie l'inéquation.",
        solution: `On soustrait $${f}$ aux deux membres : $${p}n \\leqslant ${B - f}$.\n\nOn divise par $${p}$, qui est positif : $n \\leqslant \\frac{${B - f}}{${p}}$, avec $\\frac{${B - f}}{${p}} ${approx} ${tex(ratio, 2)}$.\n\n$n$ est un nombre entier : le plus grand entier qui convient est $${n}$.\n\n${name} peut acheter au maximum $${n}$ ${obj}.`,
        params: { ask: 'max', B, f, pc }
      });
    }
    const pc = rnd(15, 40) * 10, c = rnd(40, 150), obj = rnd(10, 40) * 10;
    const num = (obj + c) * 100, ratio = num / pc, n = Math.ceil(ratio);
    if (num % pc === 0 || Number.isInteger(roundTo(ratio, 2))) return null;
    const approx = (num * 100) % pc === 0 ? '=' : '\\approx';
    const p = tex(pc / 100);
    return exact({
      title: 'Le chalet des chocolats chauds', skill: 'Résoudre une inéquation du premier degré',
      statement: `Au marché de Noël, la classe ${deN(name)} vend des chocolats chauds à $${money(pc)}$ € le gobelet. Le lait, le cacao et les gobelets ont coûté $${c}$ € en tout. Pour financer une sortie à la patinoire, la classe veut un bénéfice d'au moins $${obj}$ €. En notant $n$ le nombre de gobelets vendus, il faut donc $${p}n - ${c} \\geqslant ${obj}$. Combien de gobelets faut-il vendre au minimum ?`,
      instr: INT, answer: String(n),
      hint1: `Isole $n$ : ajoute $${c}$ aux deux membres, puis divise par $${p}$.`,
      hint2: "$n$ est un nombre entier : prends le plus petit entier qui vérifie l'inéquation.",
      solution: `On ajoute $${c}$ aux deux membres : $${p}n \\geqslant ${obj + c}$.\n\nOn divise par $${p}$, qui est positif : $n \\geqslant \\frac{${obj + c}}{${p}}$, avec $\\frac{${obj + c}}{${p}} ${approx} ${tex(ratio, 2)}$.\n\n$n$ est un nombre entier : le plus petit entier qui convient est $${n}$.\n\nIl faut vendre au minimum $${n}$ gobelets.`,
      params: { ask: 'min', c, obj, pc }
    });
  }, [['2nde', 'nombres']]);

  // 2nde nombres : valeur absolue (distance, encadrement)
  const VILLES = [['Strasbourg', 'Montréal'], ['Lille', 'Oslo'], ['Grenoble', 'Helsinki'], ['Annecy', 'Rovaniemi'], ['Colmar', 'Québec']];
  R('la_2_valabs', () => {
    const ask = pick(['max', 'min', 'dist']);
    if (ask === 'dist') {
      const [v1, v2] = pick(VILLES);
      const a = rnd(-30, 90) / 10, b = -rnd(20, 250) / 10;
      if (a === b) return null;
      const d = roundTo(a - b, 1), ans = Math.abs(d);
      return exact({
        title: 'Écarts de température', skill: "Calculer la valeur absolue d'une différence",
        statement: `Le soir de Noël, le thermomètre indique $${tex(a)}$ °C à ${v1} et $${tex(b)}$ °C à ${v2}. L'écart entre ces deux températures est $\\lvert ${tex(a)} - ${par(b)} \\rvert$. Calculer cet écart, en °C.`,
        instr: NUM, answer: txt(ans),
        hint1: "L'écart entre deux nombres est la distance qui les sépare sur une droite graduée : c'est la valeur absolue de leur différence.",
        hint2: 'Calcule la différence, puis prends sa valeur absolue : une valeur absolue est toujours positive ou nulle.',
        solution: `$${tex(a)} - ${par(b)} = ${tex(a)} + ${tex(-b)} = ${tex(d)}$.\n\n$\\lvert ${tex(d)} \\rvert = ${tex(ans)}$.\n\nL'écart entre les deux températures est de $${tex(ans)}$ °C.`,
        params: { ask, a, b }
      });
    }
    const a = nz(-24, 12) / 2, r = rnd(3, 16) / 2;
    const lo = a - r, hi = a + r, ans = ask === 'max' ? hi : lo;
    const which = ask === 'max' ? 'plus haute' : 'plus basse';
    return exact({
      title: 'Le thermomètre du refuge', skill: 'Interpréter une valeur absolue comme une distance',
      statement: `Au refuge du pôle Nord, la température $T$ (en °C) relevée pendant la nuit de Noël vérifie $\\lvert T ${pm(-a)} \\rvert \\leqslant ${tex(r)}$. Quelle est la température la ${which} possible, en °C ?`,
      instr: NUM, answer: txt(ans),
      hint1: '$\\lvert T - a \\rvert$ représente la distance entre les nombres $T$ et $a$ sur une droite graduée.',
      hint2: `Ici, $T$ est à une distance inférieure ou égale à $${tex(r)}$ du nombre $${tex(a)}$.`,
      solution: `$\\lvert T ${pm(-a)} \\rvert \\leqslant ${tex(r)}$ signifie que la distance entre $T$ et $${tex(a)}$ est inférieure ou égale à $${tex(r)}$.\n\nAinsi $${tex(a)} - ${tex(r)} \\leqslant T \\leqslant ${tex(a)} + ${tex(r)}$, c'est-à-dire $T \\in [${tex(lo)} ; ${tex(hi)}]$.\n\nLa température la ${which} possible est $${tex(ans)}$ °C.`,
      params: { ask, a, r }
    });
  }, [['2nde', 'nombres']]);

  // 2nde nombres : diviseurs, décomposition en facteurs premiers
  R('la_2_diviseurs', () => {
    const ask = pick(['nbdiv', 'nbdiv', 'pgfp']);
    const fac = [];
    const k = ask === 'nbdiv' ? rnd(3, 5) : rnd(3, 4);
    for (let i = 0; i < k; i++) fac.push(pick(ask === 'nbdiv' ? [2, 2, 3, 3, 5, 7] : [2, 3, 5, 7, 11, 13, 17]));
    fac.sort((x, y) => x - y);
    const N = fac.reduce((s, x) => s * x, 1);
    if (N < 24 || N > (ask === 'nbdiv' ? 200 : 999)) return null;
    const distinct = fac.filter((x, i) => fac.indexOf(x) === i);
    const decomp = distinct.map((p) => { const e = fac.filter((x) => x === p).length; return e > 1 ? `${p}^{${e}}` : String(p); }).join(' \\times ');
    const L = pick(LUTINS);
    if (ask === 'nbdiv') {
      const divs = [];
      for (let d = 1; d <= N; d++) if (N % d === 0) divs.push(d);
      if (divs.length < 6) return null;
      return exact({
        title: 'Les cadeaux en rectangle', skill: "Déterminer les diviseurs d'un entier",
        statement: `Le lutin ${L} veut disposer $${N}$ cadeaux sous le grand sapin en un rectangle : $r$ rangées contenant chacune le même nombre de cadeaux, sans qu'il en reste. Combien de valeurs de $r$ sont possibles (en comptant une seule rangée, et $${N}$ rangées d'un seul cadeau) ?`,
        instr: INT, answer: String(divs.length),
        hint1: `Le nombre $r$ de rangées doit être un diviseur de $${N}$.`,
        hint2: `Cherche les diviseurs par paires : si $r$ divise $${N}$, alors $\\frac{${N}}{r}$ aussi.`,
        solution: `$${N} = ${decomp}$.\n\nLe nombre $r$ de rangées doit diviser $${N}$. Les diviseurs de $${N}$ sont : $${divs.join(' ; ')}$.\n\nIl y a donc $${divs.length}$ valeurs possibles pour $r$.`,
        params: { ask, N }
      });
    }
    if (distinct.length < 2) return null;
    const steps = [];
    let cur = N;
    fac.forEach((p) => { if (cur > p) steps.push(`$${cur} = ${p} \\times ${cur / p}$`); cur /= p; });
    const big = fac[fac.length - 1];
    return exact({
      title: 'Le numéro du traîneau', skill: 'Décomposer un entier en produit de facteurs premiers',
      statement: `Le traîneau du Père Noël porte le numéro de série $${N}$. Pour l'enregistrer, le lutin ${L} doit décomposer ce nombre en produit de facteurs premiers. Quel est le plus grand facteur premier de cette décomposition ?`,
      instr: INT, answer: String(big),
      hint1: 'Divise successivement par les nombres premiers $2$, $3$, $5$, $7$, $11$… tant que c’est possible.',
      hint2: 'Un nombre premier a exactement deux diviseurs : $1$ et lui-même.',
      solution: `${steps.join(' ; ')}.\n\nDonc $${N} = ${decomp}$.\n\nLe plus grand facteur premier est $${big}$.`,
      params: { ask, N }
    });
  }, [['2nde', 'nombres']]);

  // 2nde géométrie : colinéarité (déterminant), alignement
  R('la_2_colineaire', () => {
    const L = pick(LUTINS);
    if (Math.random() < 0.5) {
      const a = nz(-6, 6), b = nz(-6, 6), c = nz(-8, 8);
      const num = b * c;
      return exact({
        title: 'Des pistes parallèles', skill: 'Utiliser le déterminant de deux vecteurs',
        statement: `Dans un repère, le traîneau file dans la direction du vecteur $\\vec{u}(${a} ; ${b})$. Le lutin ${L} veut tracer une piste dirigée par le vecteur $\\vec{v}(${c} ; y)$, parallèle à la trajectoire du traîneau. Pour quelle valeur de $y$ les vecteurs $\\vec{u}$ et $\\vec{v}$ sont-ils colinéaires ?`,
        instr: EXACT, answer: fracTxt(num, a),
        hint1: "Deux vecteurs $\\vec{u}(x ; y)$ et $\\vec{v}(x' ; y')$ sont colinéaires si et seulement si leur déterminant $xy' - yx'$ est nul.",
        hint2: 'Exprime $\\det(\\vec{u}, \\vec{v})$ en fonction de $y$, puis résous l’équation obtenue.',
        solution: `$\\det(\\vec{u}, \\vec{v}) = ${mono(a, 'y')} - ${par(b)} \\times ${par(c)} = ${mono(a, 'y')} ${pm(-num)}$.\n\nLes vecteurs sont colinéaires si et seulement si $${mono(a, 'y')} ${pm(-num)} = 0$, soit $y = ${fracTex(num, a)}$.\n\nLa valeur cherchée est $y = ${fracTex(num, a)}$.`,
        params: { kind: 'vect', a, b, c }
      });
    }
    const xa = rnd(-6, 6), ya = rnd(-6, 6), xb = rnd(-6, 6), yb = rnd(-6, 6), xc = rnd(-8, 8);
    const dx = xb - xa, dy = yb - ya;
    if (dx === 0 || dy === 0 || xc === xa || xc === xb) return null;
    const num = ya * dx + dy * (xc - xa);
    const Y = ya === 0 ? 'y' : `y ${pm(-ya)}`;
    return exact({
      title: 'Les sapins alignés', skill: 'Démontrer un alignement avec le déterminant',
      statement: `Trois sapins illuminés sont plantés aux points $A(${xa} ; ${ya})$, $B(${xb} ; ${yb})$ et $C(${xc} ; y)$ d'un repère. Pour quelle valeur de $y$ les trois sapins sont-ils alignés ?`,
      instr: EXACT, answer: fracTxt(num, dx),
      hint1: 'Les points $A$, $B$ et $C$ sont alignés si et seulement si les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont colinéaires.',
      hint2: 'Calcule les coordonnées des deux vecteurs, puis écris que leur déterminant est nul.',
      solution: `$\\overrightarrow{AB}(${dx} ; ${dy})$ et $\\overrightarrow{AC}(${xc - xa} ; ${Y})$.\n\nLes points sont alignés si et seulement si $\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = 0$, soit $${par(dx)} \\times (${Y}) - ${par(dy)} \\times ${par(xc - xa)} = 0$.\n\nAinsi $${Y} = ${fracTex(dy * (xc - xa), dx)}$, donc $y = ${fracTex(num, dx)}$.\n\nLes trois sapins sont alignés pour $y = ${fracTex(num, dx)}$.`,
      params: { kind: 'points', xa, ya, xb, yb, xc }
    });
  }, [['2nde', 'geometrie']]);

  // 2nde géométrie : intersection de deux droites (équations réduites ou système)
  R('la_2_droites_inter', () => {
    const x0 = rnd(-6, 6), y0 = rnd(-8, 8);
    if (Math.random() < 0.5) {
      const m1 = nz(-4, 4), m2 = nz(-4, 4);
      if (m1 === m2) return null;
      const p1 = y0 - m1 * x0, p2 = y0 - m2 * x0;
      return exact({
        title: 'La piste et le téléski', skill: "Déterminer le point d'intersection de deux droites",
        statement: `Sur le plan des pistes de la station, muni d'un repère, la piste rouge suit la droite $d_1$ d'équation $y = ${lin(m1, p1)}$ et le téléski suit la droite $d_2$ d'équation $y = ${lin(m2, p2)}$. En quel point $I$ la piste et le téléski se croisent-ils ?`,
        instr: PAIR, answer: `(${x0};${y0})`,
        hint1: "Les coordonnées du point d'intersection vérifient les deux équations à la fois.",
        hint2: `Résous d'abord l'équation $${lin(m1, p1)} = ${lin(m2, p2)}$, d'inconnue $x$.`,
        solution: `$${lin(m1, p1)} = ${lin(m2, p2)}$ équivaut à $${mono(m1 - m2, 'x')} = ${tex(p2 - p1)}$, soit $x = ${tex(x0)}$.\n\nAlors $y = ${substTex([m1, p1], x0)} = ${tex(y0)}$.\n\nLes deux droites se coupent en $I(${x0} ; ${y0})$.`,
        params: { kind: 'reduite', m1, p1, m2, p2 }
      });
    }
    const a1 = nz(-5, 5), b1 = nz(-5, 5), a2 = nz(-5, 5), b2 = nz(-5, 5);
    if (a1 * b2 - a2 * b1 === 0) return null;
    const c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0;
    const eq = (a, b, c) => `${mono(a, 'x')} ${smono(b, 'y')} = ${tex(c)}`;
    const [R1, R2] = [pick(RENNES.slice(0, 5)), pick(RENNES.slice(5))];
    return exact({
      title: 'Les rennes se croisent', skill: "Résoudre un système de deux équations linéaires",
      statement: `Dans un repère du ciel, les trajectoires rectilignes des rennes ${R1} et ${R2} ont pour équations respectives $${eq(a1, b1, c1)}$ et $${eq(a2, b2, c2)}$. Résoudre le système formé par ces deux équations pour trouver le point où les trajectoires se croisent.`,
      instr: PAIR, answer: `(${x0};${y0})`,
      hint1: 'Multiplie chaque équation par un nombre bien choisi, puis soustrais-les pour éliminer $x$.',
      hint2: 'Une fois $y$ trouvé, remplace-le dans l’une des deux équations pour obtenir $x$.',
      solution: `On multiplie la première équation par $${tex(a2)}$ et la seconde par $${tex(a1)}$, puis on soustrait membre à membre : $${mono(a2 * b1 - a1 * b2, 'y')} = ${tex(a2 * c1 - a1 * c2)}$, donc $y = ${tex(y0)}$.\n\nDans la première équation : $${mono(a1, 'x')}${b1 * y0 ? ` ${pm(b1 * y0)}` : ''} = ${tex(c1)}$, donc $x = ${tex(x0)}$.\n\nLes trajectoires se croisent au point $(${x0} ; ${y0})$.`,
      params: { kind: 'cart', a1, b1, c1, a2, b2, c2 }
    });
  }, [['2nde', 'geometrie']]);

  // 2nde géométrie : parallélogramme et translation
  R('la_2_parallelogramme', () => {
    const xa = rnd(-6, 6), ya = rnd(-6, 6), xb = rnd(-6, 6), yb = rnd(-6, 6), xc = rnd(-6, 6), yc = rnd(-6, 6);
    const dx = xb - xa, dy = yb - ya;
    if (dx * (yc - ya) - dy * (xc - xa) === 0) return null;
    if (Math.random() < 0.5) {
      const xd = xa + xc - xb, yd = ya + yc - yb;
      return exact({
        title: 'Les chalets du marché', skill: 'Utiliser les coordonnées de vecteurs égaux',
        statement: `Pour le marché de Noël, quatre chalets doivent former un parallélogramme $ABCD$. Sur le plan, muni d'un repère, les trois premiers chalets sont placés en $A(${xa} ; ${ya})$, $B(${xb} ; ${yb})$ et $C(${xc} ; ${yc})$. Quelles sont les coordonnées du point $D$ où installer le quatrième chalet ?`,
        instr: PAIR, answer: `(${xd};${yd})`,
        hint1: '$ABCD$ est un parallélogramme si et seulement si $\\overrightarrow{AB} = \\overrightarrow{DC}$.',
        hint2: 'Écris l’égalité des coordonnées de ces deux vecteurs, en notant $D(x_D ; y_D)$.',
        solution: `$ABCD$ est un parallélogramme si et seulement si $\\overrightarrow{AB} = \\overrightarrow{DC}$, avec $\\overrightarrow{AB}(${dx} ; ${dy})$ et $\\overrightarrow{DC}(${xc} - x_D ; ${yc} - y_D)$.\n\nDonc $${xc} - x_D = ${dx}$ et $${yc} - y_D = ${dy}$, soit $x_D = ${xd}$ et $y_D = ${yd}$.\n\nLe quatrième chalet est en $D(${xd} ; ${yd})$.`,
        params: { ask: 'para', xa, ya, xb, yb, xc, yc }
      });
    }
    if (dx === 0 || dy === 0) return null;
    return exact({
      title: "L'étoile qui glisse", skill: "Déterminer l'image d'un point par une translation",
      statement: `Sur une carte de vœux, une étoile est dessinée au point $C(${xc} ; ${yc})$ d'un repère. On la fait glisser par la translation qui transforme $A(${xa} ; ${ya})$ en $B(${xb} ; ${yb})$. Quelles sont les coordonnées de l'image $C'$ de l'étoile ?`,
      instr: PAIR, answer: `(${xc + dx};${yc + dy})`,
      hint1: "L'image $C'$ de $C$ par la translation qui transforme $A$ en $B$ vérifie $\\overrightarrow{CC'} = \\overrightarrow{AB}$.",
      hint2: "Calcule d'abord les coordonnées du vecteur $\\overrightarrow{AB}$.",
      solution: `$\\overrightarrow{AB}(${dx} ; ${dy})$ et $\\overrightarrow{CC'} = \\overrightarrow{AB}$, donc $x_{C'} = ${xc} ${pm(dx)} = ${xc + dx}$ et $y_{C'} = ${yc} ${pm(dy)} = ${yc + dy}$.\n\nL'image de l'étoile est $C'(${xc + dx} ; ${yc + dy})$.`,
      params: { ask: 'trans', xa, ya, xb, yb, xc, yc }
    });
  }, [['2nde', 'geometrie']]);

  // 2nde fonctions : lecture d'un tableau de variations
  R('la_2_tableau_var', () => {
    const xs = [rnd(-6, -2)];
    for (let i = 0; i < 3; i++) xs.push(xs[i] + rnd(1, 4));
    if (xs[3] > 6) return null;
    const up = Math.random() < 0.5;
    const vs = [rnd(-12, 0)];
    for (let i = 0; i < 3; i++) vs.push(vs[i] + ((i % 2 === 0) === up ? 1 : -1) * rnd(2, 7));
    const ask = pick(['max', 'min', 'nbsol', 'nbsol']);
    const M = Math.max.apply(null, vs), m = Math.min.apply(null, vs);
    const arrows = [0, 1, 2].map((i) => (vs[i + 1] > vs[i] ? '↗' : '↘'));
    const table = `| $x$ | $${xs[0]}$ | | $${xs[1]}$ | | $${xs[2]}$ | | $${xs[3]}$ |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| $f(x)$ | $${vs[0]}$ | ${arrows[0]} | $${vs[1]}$ | ${arrows[1]} | $${vs[2]}$ | ${arrows[2]} | $${vs[3]}$ |`;
    const I = `[${xs[0]} ; ${xs[3]}]`;
    const intro = `On note $f(x)$ la température (en °C) au sommet de la station, $x$ heures après minuit, pendant la nuit de Noël (une valeur négative de $x$ correspond à une heure avant minuit). Voici le tableau de variations de $f$ sur $${I}$ :\n\n${table}\n\n`;
    if (ask !== 'nbsol') {
      // extremum sur [x_i0 ; x_3] : tout l'intervalle ou à partir du deuxième nombre du tableau
      const i0 = pick([0, 1]);
      const sub = vs.slice(i0), subX = xs.slice(i0);
      const val = ask === 'max' ? Math.max.apply(null, sub) : Math.min.apply(null, sub);
      if (sub.filter((v) => v === val).length > 1) return null;
      const J = `[${xs[i0]} ; ${xs[3]}]`;
      const word = ask === 'max' ? 'maximale' : 'minimale';
      const period = i0 === 0 ? 'sur toute cette période' : `entre $x = ${xs[1]}$ et $x = ${xs[3]}$`;
      return exact({
        title: 'La nuit la plus froide', skill: "Lire un extremum dans un tableau de variations",
        statement: `${intro}Quelle est la température ${word} atteinte ${period}, en °C ?`,
        instr: INT_REL, answer: String(val),
        hint1: `Le ${ask === 'max' ? 'maximum' : 'minimum'} de $f$ sur $${J}$ est sa ${ask === 'max' ? 'plus grande' : 'plus petite'} valeur sur cet intervalle.`,
        hint2: `Ne regarde que la partie du tableau correspondant à $${J}$, et compare les valeurs aux extrémités des flèches.`,
        solution: `Sur $${J}$, d'après le tableau, $f$ prend les valeurs $${sub.join(' ; ')}$ aux bornes de ses intervalles de monotonie ; la ${ask === 'max' ? 'plus grande' : 'plus petite'} est $${val}$, atteinte pour $x = ${subX[sub.indexOf(val)]}$.\n\nLa température ${word} ${period} est $${val}$ °C.`,
        params: { ask, xs, vs, i0 }
      });
    }
    const k = rnd(m - 2, M + 2);
    if (vs.indexOf(k) >= 0) return null;
    const inside = [0, 1, 2].map((i) => (k - vs[i]) * (k - vs[i + 1]) < 0);
    const nb = inside.filter(Boolean).length;
    const lines = [0, 1, 2].map((i) => `Sur $[${xs[i]} ; ${xs[i + 1]}]$, $f$ est strictement ${vs[i + 1] > vs[i] ? 'croissante' : 'décroissante'} de $${vs[i]}$ à $${vs[i + 1]}$ : `
      + (inside[i] ? `$${k}$ est compris entre ces deux valeurs, donc l'équation y a une solution.` : `$${k}$ n'est pas compris entre ces deux valeurs, donc l'équation n'y a aucune solution.`));
    return exact({
      title: 'Le thermomètre de la station', skill: "Déterminer le nombre de solutions d'une équation à l'aide d'un tableau de variations",
      statement: `${intro}Combien de solutions l'équation $f(x) = ${k}$ admet-elle sur l'intervalle $${I}$ ?`,
      instr: INT, answer: String(nb),
      hint1: `Sur chaque intervalle où $f$ est strictement monotone, la valeur $${k}$ est atteinte au plus une fois.`,
      hint2: 'Pour chaque flèche du tableau, regarde si ce nombre est compris entre les valeurs aux deux extrémités de la flèche.',
      solution: `${lines.join('\n\n')}\n\nSur $${I}$, l'équation admet au total $${nb}$ solution${nb > 1 ? 's' : ''}.`,
      params: { ask, xs, vs, k }
    });
  }, [['2nde', 'fonctions']]);

  // 2nde fonctions : fonction inverse (partage, durée de trajet)
  R('la_2_inverse', () => {
    const L = pick(LUTINS);
    if (Math.random() < 0.5) {
      const N = rnd(60, 400), m = rnd(3, 12);
      if (N % m === 0) return null;
      const ans = Math.ceil(N / m);
      return exact({
        title: 'Le partage des chocolats', skill: 'Utiliser la fonction inverse et sa décroissance',
        statement: `Le lutin ${L} partage équitablement un stock de $${N}$ chocolats entre $x$ lutins : chacun reçoit $f(x) = \\frac{${N}}{x}$ chocolats (les morceaux sont autorisés). Combien faut-il de lutins, au minimum, pour que chacun reçoive au plus $${m}$ chocolats ?`,
        instr: INT, answer: String(ans),
        hint1: `La fonction $x \\mapsto \\frac{${N}}{x}$ est décroissante sur $]0 ; +\\infty[$ : plus il y a de lutins, plus la part de chacun est petite.`,
        hint2: `Résous l'inéquation $\\frac{${N}}{x} \\leqslant ${m}$ pour $x > 0$, puis cherche le plus petit entier qui convient.`,
        solution: `Pour $x > 0$, $\\frac{${N}}{x} \\leqslant ${m}$ équivaut à $${N} \\leqslant ${m}x$, soit $x \\geqslant \\frac{${N}}{${m}}$, avec $\\frac{${N}}{${m}} \\approx ${tex(N / m, 2)}$.\n\n$x$ est un nombre entier : il faut au minimum $${ans}$ lutins.`,
        params: { kind: 'seuil', N, m }
      });
    }
    const v = rnd(4, 18) * 5, t = pick([0.5, 1.5, 2, 2.5, 3, 4]);
    const D = v * t;
    if (!Number.isInteger(D)) return null;
    return exact({
      title: 'La tournée du traîneau', skill: "Déterminer un antécédent par une fonction inverse",
      statement: `Le traîneau doit parcourir $${D}$ km pour livrer le village voisin. S'il roule à la vitesse constante $v$ (en km/h), la durée du trajet, en heures, est $t(v) = \\frac{${D}}{v}$. À quelle vitesse doit-il rouler pour que le trajet dure $${tex(t)}$ h ?`,
      instr: INT, answer: String(v),
      hint1: `Cherche l'antécédent de $${tex(t)}$ par la fonction $t$.`,
      hint2: `Résous l'équation $\\frac{${D}}{v} = ${tex(t)}$ avec $v > 0$.`,
      solution: `Pour $v > 0$, $\\frac{${D}}{v} = ${tex(t)}$ équivaut à $v = \\frac{${D}}{${tex(t)}} = ${v}$.\n\nLe traîneau doit rouler à $${v}$ km/h.`,
      params: { kind: 'vitesse', D, t }
    });
  }, [['2nde', 'fonctions']]);

  // 2nde algo : instructions conditionnelles en Python
  R('la_2_python_si', () => {
    if (Math.random() < 0.5) {
      const s = rnd(5, 20), a = rnd(3, 7), b = rnd(1, a - 1), x = rnd(2, 40);
      if (x === s) return null;
      const lines = ['def frais(d):', `    if d <= ${s}:`, `        return ${a} * d`, '    else:', `        return ${a * s} + ${b} * (d - ${s})`];
      const ans = x <= s ? a * x : a * s + b * (x - s);
      return exact({
        title: 'Les frais de livraison', skill: 'Exécuter une fonction Python avec une instruction conditionnelle',
        statement: `Le service de livraison du traîneau calcule ses frais (en euros) en fonction de la distance $d$ (en km) avec la fonction Python suivante :${python(lines)}Que renvoie l'appel \`frais(${x})\` ?`,
        instr: INT, answer: String(ans),
        hint1: `Compare d'abord $${x}$ à $${s}$ pour savoir quelle instruction \`return\` est exécutée.`,
        hint2: 'Remplace ensuite `d` par sa valeur dans l’expression renvoyée.',
        solution: (x <= s
          ? `$${x} \\leqslant ${s}$ : la condition est vraie, la fonction renvoie $${a} \\times ${x} = ${ans}$.`
          : `$${x} > ${s}$ : la condition est fausse, la fonction renvoie $${a * s} + ${b} \\times (${x} - ${s}) = ${a * s} + ${b * (x - s)} = ${ans}$.`)
          + `\n\nL'appel \`frais(${x})\` renvoie $${ans}$.`,
        params: { kind: 'frais', s, a, b, x }
      });
    }
    const a = rnd(3, 8), b = a + rnd(2, 8), lim1 = pick([3, 4, 6]), lim2 = pick([12, 14, 16, 18]);
    const ages = Array.from({ length: rnd(4, 6) }, () => rnd(1, 50));
    const tarif = (t) => (t < lim1 ? 0 : t < lim2 ? a : b);
    const prices = ages.map(tarif);
    const ans = prices.reduce((s, x) => s + x, 0);
    const lines = ['def tarif(age):', `    if age < ${lim1}:`, '        return 0', `    elif age < ${lim2}:`, `        return ${a}`, '    else:', `        return ${b}`,
      `ages = [${ages.join(', ')}]`, 'total = 0', 'for age in ages:', '    total = total + tarif(age)', 'print(total)'];
    return exact({
      title: 'Les billets de la patinoire', skill: 'Exécuter un programme Python avec des conditions et une boucle',
      statement: `À l'entrée de la patinoire de Noël, le prix d'un billet (en euros) dépend de l'âge. Une famille calcule le prix total de ses billets avec ce programme Python :${python(lines)}Quelle valeur ce programme affiche-t-il ?`,
      instr: INT, answer: String(ans),
      hint1: 'Pour chaque âge de la liste, détermine quelle instruction `return` est exécutée.',
      hint2: 'La variable `total` accumule les prix des billets : additionne-les.',
      solution: `${ages.map((t, i) => `\`tarif(${t})\` renvoie $${prices[i]}$`).join(' ; ')}.\n\nAinsi \`total\` vaut $${prices.join(' + ')} = ${ans}$.\n\nLe programme affiche $${ans}$.`,
      params: { kind: 'tarif', a, b, lim1, lim2, ages }
    });
  }, [['2nde', 'algo']]);

  // 2nde algo : médiane et quartiles
  R('la_2_quartiles', () => {
    const n = rnd(9, 15);
    const vals = Array.from({ length: n }, () => rnd(2, 45));
    const s = vals.slice().sort((x, y) => x - y);
    const ask = pick(['med', 'q1', 'q3', 'eiq']);
    const r1 = Math.ceil(n / 4), r3 = Math.ceil(3 * n / 4);
    const q1 = s[r1 - 1], q3 = s[r3 - 1];
    const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
    if (ask === 'eiq' && q3 === q1) return null;
    const label = { med: 'la médiane de cette série', q1: 'le premier quartile $Q_1$ de cette série', q3: 'le troisième quartile $Q_3$ de cette série', eiq: "l'écart interquartile $Q_3 - Q_1$ de cette série" }[ask];
    const ans = { med, q1, q3, eiq: q3 - q1 }[ask];
    const medTxt = n % 2
      ? `L'effectif $${n}$ est impair : la médiane est la valeur de rang $${(n + 1) / 2}$, soit $${tex(med)}$.`
      : `L'effectif $${n}$ est pair : la médiane est la moyenne des valeurs de rangs $${n / 2}$ et $${n / 2 + 1}$, soit $\\frac{${s[n / 2 - 1]} + ${s[n / 2]}}{2} = ${tex(med)}$.`;
    const q1Txt = `$Q_1$ est la plus petite valeur de la série telle qu'au moins $25$ % des valeurs lui soient inférieures ou égales : $\\frac{${n}}{4} = ${tex(n / 4)}$, donc $Q_1$ est la valeur de rang $${r1}$, soit $Q_1 = ${q1}$.`;
    const q3Txt = `$Q_3$ est la plus petite valeur de la série telle qu'au moins $75$ % des valeurs lui soient inférieures ou égales : $\\frac{3 \\times ${n}}{4} = ${tex(3 * n / 4)}$, donc $Q_3$ est la valeur de rang $${r3}$, soit $Q_3 = ${q3}$.`;
    let body;
    if (ask === 'med') body = `${medTxt}\n\nLa médiane est $${tex(med)}$ cm.`;
    else if (ask === 'q1') body = `${q1Txt}\n\nLe premier quartile est $Q_1 = ${q1}$ cm.`;
    else if (ask === 'q3') body = `${q3Txt}\n\nLe troisième quartile est $Q_3 = ${q3}$ cm.`;
    else body = `${q1Txt}\n\n${q3Txt}\n\nL'écart interquartile est $Q_3 - Q_1 = ${q3} - ${q1} = ${q3 - q1}$ cm.`;
    return exact({
      title: 'La neige de décembre', skill: ask === 'med' ? "Déterminer la médiane d'une série" : "Déterminer les quartiles d'une série",
      statement: `Pendant $${n}$ jours de décembre, on a relevé chaque jour l'épaisseur de neige fraîche (en cm) tombée sur la station :\n\n$${vals.join(' ; ')}$\n\nDéterminer ${label}.`,
      instr: NUM, answer: txt(ans),
      hint1: "Commence par ranger les valeurs dans l'ordre croissant.",
      hint2: ask === 'med' ? (n % 2 ? "L'effectif est impair : cherche la valeur du milieu." : "L'effectif est pair : la médiane est la moyenne des deux valeurs centrales.")
        : `Le rang de $Q_1$ est le plus petit entier supérieur ou égal à $\\frac{${n}}{4}$ ; celui de $Q_3$ est le plus petit entier supérieur ou égal à $\\frac{3 \\times ${n}}{4}$.`,
      solution: `Série rangée dans l'ordre croissant : $${s.join(' ; ')}$.\n\n${body}`,
      params: { ask, vals }
    });
  }, [['2nde', 'algo']]);

  // 2nde algo : arbre pondéré, deux tirages sans remise
  R('la_2_arbre', () => {
    const r = rnd(2, 8), s = rnd(2, 8), n = r + s, tot = n * (n - 1);
    const name = pick(ENFANTS);
    const ask = pick(['pp', 'mixte', 'auMoins']);
    let num, q, h2, sol;
    if (ask === 'pp') {
      num = r * (r - 1); q = 'que les deux chocolats soient pralinés';
      h2 = 'Multiplie les probabilités le long de la branche « praliné, puis praliné ».';
      sol = `$P = \\frac{${r}}{${n}} \\times \\frac{${r - 1}}{${n - 1}} = ${fracSimp(num, tot)}$.`;
    } else if (ask === 'mixte') {
      num = 2 * r * s; q = "qu'il y ait un chocolat de chaque sorte";
      h2 = 'Deux branches conviennent : « praliné, puis noir » et « noir, puis praliné ».';
      sol = `$P = \\frac{${r}}{${n}} \\times \\frac{${s}}{${n - 1}} + \\frac{${s}}{${n}} \\times \\frac{${r}}{${n - 1}} = \\frac{${r * s}}{${tot}} + \\frac{${r * s}}{${tot}} = ${fracSimp(num, tot)}$.`;
    } else {
      num = tot - r * (r - 1); q = "qu'au moins un des deux chocolats soit noir";
      h2 = 'Passe par l’événement contraire : « les deux chocolats sont pralinés ».';
      sol = `L'événement contraire est « les deux chocolats sont pralinés », de probabilité $\\frac{${r}}{${n}} \\times \\frac{${r - 1}}{${n - 1}} = \\frac{${r * (r - 1)}}{${tot}}$.\n\n$P = 1 - \\frac{${r * (r - 1)}}{${tot}} = ${fracSimp(num, tot)}$.`;
    }
    return exact({
      title: 'La boîte de chocolats', skill: 'Calculer une probabilité à l’aide d’un arbre pondéré',
      statement: `Dans une boîte de chocolats de Noël, il reste $${r}$ chocolats pralinés et $${s}$ chocolats noirs, indiscernables au toucher. ${name} en prend un au hasard et le mange, puis en prend un second au hasard. Quelle est la probabilité ${q} ?`,
      instr: FRAC, answer: fracTxt(num, tot),
      hint1: "Construis un arbre pondéré à deux niveaux : au second tirage, il reste un chocolat de moins dans la boîte.",
      hint2: h2,
      solution: `${sol}\n\nLa probabilité ${q} est $${fracTex(num, tot)}$.`,
      params: { ask, r, s }
    });
  }, [['2nde', 'algo']]);

  // ===========================================================================
  // PREMIÈRE SPÉCIALITÉ
  // ===========================================================================

  // 1re suites : somme de termes d'une suite géométrique
  R('la_1_geom_somme', () => {
    const q = pick([2, 2, 3, 4]), u0 = rnd(1, 6);
    const n = q === 2 ? rnd(5, 10) : q === 3 ? rnd(4, 7) : rnd(3, 5);
    const qn = Math.pow(q, n), S = u0 * (qn - 1) / (q - 1);
    const story = pick([
      [`Le jour $0$, $${u0}$ ${pl(u0, 'lutin')} ${u0 > 1 ? 'apprennent' : 'apprend'} l'heure du départ du traîneau ; chaque jour, le nombre de lutins qui l'apprennent ce jour-là est multiplié par $${q}$.`,
        "le nombre de lutins qui apprennent la nouvelle le jour $n$", 'lutins ont appris la nouvelle'],
      [`Le premier jour de l'Avent (jour $0$), une boutique en ligne de jouets reçoit $${u0}$ ${pl(u0, 'commande')} ; chaque jour suivant, elle en reçoit $${q}$ fois plus que la veille.`,
        'le nombre de commandes reçues le jour $n$', 'commandes ont été reçues'],
      [`Le jour $0$, le lutin ${pick(LUTINS)} plie $${u0}$ ${pl(u0, 'étoile')} en papier ; chaque jour suivant, il en plie $${q}$ fois plus que la veille.`,
        "le nombre d'étoiles pliées le jour $n$", 'étoiles ont été pliées']]);
    return exact({
      title: 'Une somme géométrique', skill: "Calculer la somme de termes consécutifs d'une suite géométrique",
      statement: `${story[0]} On note $u_n$ ${story[1]} : $(u_n)$ est géométrique de premier terme $u_0 = ${u0}$. Calculer $S = u_0 + u_1 + \\dots + u_{${n - 1}}$.`,
      instr: INT, answer: String(S),
      hint1: `La raison de la suite est $${q}$ et la somme $S$ compte $${n}$ termes.`,
      hint2: 'Pour $q \\neq 1$ : $1 + q + q^{2} + \\dots + q^{m} = \\frac{q^{m+1} - 1}{q - 1}$.',
      solution: `$S$ est la somme des $${n}$ premiers termes d'une suite géométrique de raison $${q}$ :\n\n$S = ${u0} \\times \\frac{${q}^{${n}} - 1}{${q} - 1} = ${u0} \\times \\frac{${tex(qn)} - 1}{${q - 1}} = ${tex(S)}$.\n\nAu total, $${tex(S)}$ ${story[2]}.`,
      params: { u0, q, n }
    });
  }, [['1ere', 'nombres']]);

  // 1re suites : retrouver la raison ou le premier terme
  R('la_1_raison', () => {
    const kind = pick(['r', 'u0', 'q']);
    if (kind !== 'q') {
      const u0 = rnd(20, 90), r = nz(-5, 12), p = rnd(1, 5), q = p + rnd(3, 10);
      const A = u0 + p * r, B = u0 + q * r;
      if (A <= 0 || B <= 0) return null;
      const pr = p === 1 ? 'r' : `${p}r`;
      return exact({
        title: 'La neige de la piste des Lutins', skill: kind === 'r' ? "Déterminer la raison d'une suite arithmétique" : "Déterminer le premier terme d'une suite arithmétique",
        statement: `On modélise l'épaisseur de neige (en cm) sur la piste des Lutins, $n$ jours après l'ouverture de la station, par une suite arithmétique $(u_n)$. On a mesuré $u_{${p}} = ${A}$ et $u_{${q}} = ${B}$. ${kind === 'r' ? 'Déterminer la raison $r$ de cette suite.' : 'Déterminer son premier terme $u_0$.'}`,
        instr: INT_REL, answer: String(kind === 'r' ? r : u0),
        hint1: 'Pour une suite arithmétique de raison $r$ et deux rangs $m$ et $p$, on a $u_m = u_p + (m - p)r$.',
        hint2: kind === 'r' ? `Entre les rangs $${p}$ et $${q}$, on ajoute $${q - p}$ fois la raison.` : "Calcule d'abord la raison, puis remonte jusqu'au rang $0$.",
        solution: `$u_{${q}} = u_{${p}} + (${q} - ${p})r$, donc $${B} = ${A} + ${q - p}r$, soit $${q - p}r = ${B - A}$ et $r = ${r}$.`
          + (kind === 'r' ? `\n\nLa raison de la suite est $r = ${r}$.` : `\n\n$u_0 = u_{${p}} - ${pr} = ${A} - ${p} \\times ${par(r)} = ${u0}$.\n\nLe premier terme est $u_0 = ${u0}$.`),
        params: { kind, p, q, A, B }
      });
    }
    const q = pick([2, 3, 4, 5]), k = pick([2, 3]), p = rnd(1, 4), c = rnd(1, 9);
    const A = c * Math.pow(q, p), B = A * Math.pow(q, k);
    if (B > 99999) return null;
    return exact({
      title: 'Les visites du site du Père Noël', skill: "Déterminer la raison d'une suite géométrique",
      statement: `Le nombre de visites sur le site de commandes du Père Noël est modélisé, $n$ semaines après le $1^{\\text{er}}$ novembre, par une suite géométrique $(u_n)$ de raison $q$ strictement positive. On sait que $u_{${p}} = ${tex(A)}$ et $u_{${p + k}} = ${tex(B)}$. Déterminer la raison $q$.`,
      instr: INT, answer: String(q),
      hint1: 'Pour une suite géométrique de raison $q$, on passe d’un terme au suivant en multipliant par $q$.',
      hint2: `Entre les rangs $${p}$ et $${p + k}$, on multiplie $${k}$ fois par $q$.`,
      solution: `$u_{${p + k}} = u_{${p}} \\times q^{${k}}$, donc $q^{${k}} = \\frac{${tex(B)}}{${tex(A)}} = ${Math.pow(q, k)}$.\n\nComme $q > 0$, la raison de la suite est $q = ${q}$.`,
      params: { kind, p, k, A, B }
    });
  }, [['1ere', 'nombres']]);

  // 1re suites : suite arithmético-géométrique (calcul de termes)
  const STOCKS = [
    { intro: (pct, b) => `Chaque nuit, la dameuse tasse la neige de la piste : son épaisseur diminue de $${pct}$ %, puis les canons à neige en ajoutent $${b}$ cm.`, u: "l'épaisseur de neige (en cm) au matin du jour $n$" },
    { intro: (pct, b) => `Chaque heure, $${pct}$ % du chocolat chaud de la grande marmite est servi, puis le chalet en reverse $${b}$ L.`, u: 'le volume de chocolat chaud (en L) dans la marmite au bout de $n$ heures' },
    { intro: (pct, b) => `Chaque soir, on brûle $${pct}$ % du stock de bûches du refuge, puis on en rapporte $${b}$ kg.`, u: 'la masse de bûches (en kg) au refuge au bout de $n$ jours' }];
  R('la_1_recurrence_affine', () => {
    const c10 = pick([5, 6, 7, 8, 9]), c = c10 / 10, b = rnd(5, 40), u0 = rnd(20, 150), n = pick([2, 3]);
    const st = pick(STOCKS);
    const v = [u0];
    for (let i = 0; i < n; i++) v.push(roundTo(c * v[i] + b, 6));
    return exact({
      title: 'Une suite qui se stabilise', skill: "Calculer les termes d'une suite définie par récurrence",
      statement: `${st.intro(100 - c10 * 10, b)} On note $u_n$ ${st.u}, avec $u_0 = ${u0}$ : pour tout entier naturel $n$, $u_{n+1} = ${tex(c)}u_n + ${b}$. Calculer $u_{${n}}$.`,
      instr: NUM, answer: txt(v[n]),
      hint1: 'Calcule les termes un par un à partir de $u_0$.',
      hint2: `Pour obtenir un terme, multiplie le précédent par $${tex(c)}$, puis ajoute $${b}$.`,
      solution: `${v.slice(1).map((x, i) => `$u_{${i + 1}} = ${tex(c)} \\times ${tex(v[i])} + ${b} = ${tex(x)}$`).join('\n\n')}\n\nDonc $u_{${n}} = ${tex(v[n])}$.`,
      params: { c, b, u0, n }
    });
  }, [['1ere', 'nombres']]);

  // 1re géométrie : produit scalaire à partir des normes
  R('la_1_ps_normes', () => {
    const a = rnd(2, 9), b = rnd(2, 9);
    const s = rnd(Math.abs(a - b) + 1, a + b - 1);
    const plus = Math.random() < 0.5, op = plus ? '+' : '-';
    const ans = plus ? (s * s - a * a - b * b) / 2 : (a * a + b * b - s * s) / 2;
    return exact({
      title: 'Les rennes de tête', skill: 'Calculer un produit scalaire à partir de normes',
      statement: `Deux rennes de tête tirent le traîneau ; leurs efforts sont modélisés par des vecteurs $\\vec{u}$ et $\\vec{v}$ tels que $\\|\\vec{u}\\| = ${a}$, $\\|\\vec{v}\\| = ${b}$ et $\\|\\vec{u} ${op} \\vec{v}\\| = ${s}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
      instr: EXACT, answer: txt(ans),
      hint1: `Développe $\\|\\vec{u} ${op} \\vec{v}\\|^{2} = (\\vec{u} ${op} \\vec{v}) \\cdot (\\vec{u} ${op} \\vec{v})$.`,
      hint2: `$\\|\\vec{u} ${op} \\vec{v}\\|^{2} = \\|\\vec{u}\\|^{2} ${op} 2\\,\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^{2}$ : isole le produit scalaire.`,
      solution: (plus
        ? `$\\vec{u} \\cdot \\vec{v} = \\frac{1}{2}\\left(\\|\\vec{u} + \\vec{v}\\|^{2} - \\|\\vec{u}\\|^{2} - \\|\\vec{v}\\|^{2}\\right) = \\frac{1}{2}(${s * s} - ${a * a} - ${b * b}) = ${tex(ans)}$.`
        : `$\\vec{u} \\cdot \\vec{v} = \\frac{1}{2}\\left(\\|\\vec{u}\\|^{2} + \\|\\vec{v}\\|^{2} - \\|\\vec{u} - \\vec{v}\\|^{2}\\right) = \\frac{1}{2}(${a * a} + ${b * b} - ${s * s}) = ${tex(ans)}$.`)
        + `\n\nDonc $\\vec{u} \\cdot \\vec{v} = ${tex(ans)}$.`,
      params: { plus, a, b, s }
    });
  }, [['1ere', 'geometrie']]);

  // 1re géométrie : orthogonalité (vecteurs, triangle rectangle)
  R('la_1_orthogonal', () => {
    if (Math.random() < 0.5) {
      const a = nz(-7, 7), c = nz(-7, 7), d = nz(-7, 7);
      return exact({
        title: 'Les câbles de la guirlande', skill: 'Utiliser le produit scalaire pour traduire une orthogonalité',
        statement: `Pour accrocher une guirlande géante, un lutin tend deux câbles dirigés par les vecteurs $\\vec{u}(${a} ; m)$ et $\\vec{v}(${c} ; ${d})$ dans un repère orthonormé. Pour quelle valeur de $m$ ces deux câbles sont-ils perpendiculaires ?`,
        instr: EXACT, answer: fracTxt(-a * c, d),
        hint1: 'Deux vecteurs sont orthogonaux si et seulement si leur produit scalaire est nul.',
        hint2: "Dans un repère orthonormé, $\\vec{u} \\cdot \\vec{v} = xx' + yy'$ : exprime-le en fonction de $m$.",
        solution: `$\\vec{u} \\cdot \\vec{v} = ${par(a)} \\times ${par(c)} + m \\times ${par(d)} = ${tex(a * c)} ${smono(d, 'm')}$.\n\nLes vecteurs sont orthogonaux si et seulement si $${tex(a * c)} ${smono(d, 'm')} = 0$, soit $m = ${fracTex(-a * c, d)}$.\n\nLes câbles sont perpendiculaires pour $m = ${fracTex(-a * c, d)}$.`,
        params: { kind: 'vect', a, c, d }
      });
    }
    const xa = rnd(-5, 5), ya = rnd(-5, 5), xb = rnd(-6, 6), yb = rnd(-6, 6), yc = rnd(-6, 6);
    const dx = xb - xa, dy = yb - ya;
    if (dx === 0 || dy === 0 || yc === ya) return null;
    const num = xa * dx - dy * (yc - ya);
    const X = xa === 0 ? 'x' : `x ${pm(-xa)}`;
    return exact({
      title: 'Le triangle des sapins', skill: 'Utiliser le produit scalaire pour obtenir un angle droit',
      statement: `Trois sapins sont plantés aux points $A(${xa} ; ${ya})$, $B(${xb} ; ${yb})$ et $C(x ; ${yc})$ d'un repère orthonormé (unité : le mètre). Pour quelle valeur de $x$ le triangle $ABC$ est-il rectangle en $A$ ?`,
      instr: EXACT, answer: fracTxt(num, dx),
      hint1: 'Le triangle $ABC$ est rectangle en $A$ si et seulement si $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ est nul.',
      hint2: 'Calcule les coordonnées de $\\overrightarrow{AB}$ et de $\\overrightarrow{AC}$ en fonction de $x$.',
      solution: `$\\overrightarrow{AB}(${dx} ; ${dy})$ et $\\overrightarrow{AC}(${X} ; ${yc - ya})$.\n\nLe triangle est rectangle en $A$ si et seulement si $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0$, soit $${par(dx)} \\times (${X}) ${pm(dy * (yc - ya))} = 0$.\n\nAinsi $${X} = ${fracTex(-dy * (yc - ya), dx)}$, donc $x = ${fracTex(num, dx)}$.\n\nLe triangle $ABC$ est rectangle en $A$ pour $x = ${fracTex(num, dx)}$.`,
      params: { kind: 'points', xa, ya, xb, yb, yc }
    });
  }, [['1ere', 'geometrie']]);

  // 1re géométrie : équation de cercle
  R('la_1_cercle', () => {
    const h = rnd(-6, 6), k = rnd(-6, 6), Rr = rnd(2, 9);
    const a = -2 * h, b = -2 * k, c = h * h + k * k - Rr * Rr;
    const eq = `x^{2} + y^{2}${a ? ` ${smono(a, 'x')}` : ''}${b ? ` ${smono(b, 'y')}` : ''}${c ? ` ${pm(c)}` : ''} = 0`;
    const X = h ? `(x ${pm(-h)})^{2}` : 'x^{2}', Y = k ? `(y ${pm(-k)})^{2}` : 'y^{2}';
    const ask = pick(['rayon', 'centre']);
    const steps = [h ? `$x^{2} ${smono(a, 'x')} = ${X} - ${h * h}$` : '', k ? `$y^{2} ${smono(b, 'y')} = ${Y} - ${k * k}$` : ''].filter(Boolean).join(' et ');
    return exact({
      title: 'La piste circulaire', skill: "Déterminer le centre et le rayon d'un cercle à partir de son équation",
      statement: `La piste de la patinoire du marché de Noël est modélisée, dans un repère orthonormé (unité : le mètre), par le cercle $\\mathcal{C}$ d'équation $${eq}$. `
        + (ask === 'rayon' ? 'Quel est le rayon de ce cercle, en mètres ?' : 'Quelles sont les coordonnées de son centre $\\Omega$ ?'),
      instr: ask === 'rayon' ? INT : PAIR, answer: ask === 'rayon' ? String(Rr) : `(${h};${k})`,
      hint1: 'Regroupe les termes en $x$ et en $y$, puis fais apparaître le début d’un carré : $x^{2} - 2px = (x - p)^{2} - p^{2}$.',
      hint2: "Mets l'équation sous la forme $(x - x_\\Omega)^{2} + (y - y_\\Omega)^{2} = R^{2}$.",
      solution: (steps ? `On complète les carrés : ${steps}.\n\n` : '')
        + `L'équation équivaut à $${X} + ${Y} = ${Rr * Rr}$, donc $\\mathcal{C}$ est le cercle de centre $\\Omega(${h} ; ${k})$ et de rayon $\\sqrt{${Rr * Rr}} = ${Rr}$.\n\n`
        + (ask === 'rayon' ? `Le rayon de la piste est $${Rr}$ m.` : `Le centre de la piste est $\\Omega(${h} ; ${k})$.`),
      params: { ask, a, b, c }
    });
  }, [['1ere', 'geometrie']]);

  // 1re fonctions : forme canonique d'un trinôme
  R('la_1_canonique', () => {
    const a = nz(-3, 3), b = nz(-8, 8), c = rnd(-9, 9);
    const ask = pick(['alpha', 'beta']);
    const D = b * b - 4 * a * c;
    const ctx = a < 0 ? `La trajectoire d'une boule de neige lancée par ${pick(ENFANTS)} est modélisée par la courbe de la fonction $f$ définie par $f(x) = ${polyTex([a, b, c])}$.`
      : `Le câble d'une guirlande suspendue entre deux sapins prend la forme de la courbe de la fonction $f$ définie par $f(x) = ${polyTex([a, b, c])}$.`;
    const rawA = `\\frac{${-b}}{${2 * a}}`, fa = fracTex(-b, 2 * a);
    const alphaLine = `$\\alpha = -\\frac{b}{2a} = ${rawA}${rawA === fa ? '' : ` = ${fa}`}$.`;
    const rawB = `\\frac{${-D}}{${4 * a}}`, fb = fracTex(-D, 4 * a);
    return exact({
      title: 'La forme canonique', skill: "Déterminer la forme canonique d'un trinôme",
      statement: `${ctx} On admet que la forme canonique de $f$ s'écrit $f(x) = a(x - \\alpha)^{2} + \\beta$. Déterminer $${ask === 'alpha' ? '\\alpha' : '\\beta'}$.`,
      instr: EXACT, answer: ask === 'alpha' ? fracTxt(-b, 2 * a) : fracTxt(-D, 4 * a),
      hint1: ask === 'alpha' ? 'Pour $f(x) = ax^{2} + bx + c$ avec $a \\neq 0$, on a $\\alpha = -\\frac{b}{2a}$.' : "Commence par calculer $\\alpha = -\\frac{b}{2a}$.",
      hint2: ask === 'alpha' ? 'Repère les coefficients $a$ et $b$ du trinôme, avec leurs signes.' : '$\\beta$ est l’image de $\\alpha$ par $f$ ; on peut aussi utiliser $\\beta = -\\frac{\\Delta}{4a}$.',
      solution: ask === 'alpha'
        ? `${alphaLine}\n\nDonc $\\alpha = ${fa}$.`
        : `${alphaLine}\n\n$\\Delta = b^{2} - 4ac = ${par(b)}^{2} - 4 \\times ${par(a)} \\times ${par(c)} = ${tex(D)}$.\n\n$\\beta = -\\frac{\\Delta}{4a} = ${rawB}${rawB === fb ? '' : ` = ${fb}`}$.\n\nDonc $\\beta = ${fb}$.`,
      params: { ask, a, b, c }
    });
  }, [['1ere', 'fonctions']]);

  // 1re et 1re techno fonctions : extremum local d'une fonction polynôme de degré 3
  R('la_cubique_extremum', () => {
    const a = pick([1, -1, 2, -2]);
    const r1 = rnd(-4, 3), r2 = r1 + rnd(1, 5);
    if (Math.abs(a) % 2 === 1 && (r1 + r2) % 2 !== 0) return null;
    const A = a, B = -3 * a * (r1 + r2) / 2, C = 3 * a * r1 * r2, D = rnd(-9, 9);
    const f = (x) => A * x * x * x + B * x * x + C * x + D;
    const xM = a > 0 ? r1 : r2, xm = a > 0 ? r2 : r1;
    const vM = f(xM), vm = f(xm);
    const ask = pick(['xmax', 'xmin', 'vmax', 'vmin']);
    const ctx = pick(['le profil d’une piste de luge', 'l’altitude relative (en m) d’un drone lumineux du spectacle de Noël', 'le bénéfice (en centaines d’euros) du chalet de crêpes']);
    const q = { xmax: 'En quelle valeur de $x$ la fonction $f$ admet-elle un maximum local ?', xmin: 'En quelle valeur de $x$ la fonction $f$ admet-elle un minimum local ?',
      vmax: 'Quelle est la valeur du maximum local de $f$ ?', vmin: 'Quelle est la valeur du minimum local de $f$ ?' }[ask];
    const ans = { xmax: xM, xmin: xm, vmax: vM, vmin: vm }[ask];
    const fin = { xmax: `Le maximum local est atteint en $x = ${xM}$.`, xmin: `Le minimum local est atteint en $x = ${xm}$.`,
      vmax: `Le maximum local de $f$ vaut $${tex(vM)}$.`, vmin: `Le minimum local de $f$ vaut $${tex(vm)}$.` }[ask];
    return exact({
      title: 'Le sommet de la bosse', skill: "Déterminer un extremum local à l'aide de la dérivée",
      statement: `Un lutin étudie la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${polyTex([A, B, C, D])}$, qui modélise ${ctx}. ${q}`,
      instr: INT_REL, answer: String(ans),
      hint1: "Calcule la dérivée $f'(x)$, puis étudie son signe.",
      hint2: 'Un trinôme est du signe de son coefficient dominant à l’extérieur de ses racines, et du signe contraire entre elles.',
      solution: `$f'(x) = ${polyTex([3 * A, 2 * B, C])} = ${tex(3 * a)}${fact2(r1, r2)}$.\n\n$f'(x)$ s'annule en $${r1}$ et en $${r2}$. Ce trinôme est ${a > 0 ? 'positif' : 'négatif'} à l'extérieur de ses racines et ${a > 0 ? 'négatif' : 'positif'} entre elles : $f$ est ${a > 0 ? 'croissante' : 'décroissante'} sur $]-\\infty ; ${r1}]$, ${a > 0 ? 'décroissante' : 'croissante'} sur $[${r1} ; ${r2}]$ et ${a > 0 ? 'croissante' : 'décroissante'} sur $[${r2} ; +\\infty[$.\n\n$f$ admet donc un maximum local en $x = ${xM}$, égal à $f(${xM}) = ${tex(vM)}$, et un minimum local en $x = ${xm}$, égal à $f(${xm}) = ${tex(vm)}$.\n\n${fin}`,
      params: { ask, A, B, C, D }
    });
  }, [['1ere', 'fonctions'], ['1techno', 'fonctions']]);

  // 1re probabilités : variance, linéarité de l'espérance
  R('la_1_variance', () => {
    const kind = pick(['V', 'V', 'linE', 'linV']);
    if (kind === 'V') {
      const xs = [-rnd(1, 5), rnd(0, 4), rnd(5, 15)];
      const c1 = rnd(1, 7), c2 = rnd(1, 8);
      const ps10 = [c1, c2, 10 - c1 - c2];
      if (ps10[2] < 1) return null;
      const ps = ps10.map((v) => v / 10);
      const E10 = xs.reduce((s, x, i) => s + x * ps10[i], 0), E = E10 / 10;
      const V = roundTo(xs.reduce((s, x, i) => s + ps10[i] * (10 * x - E10) * (10 * x - E10), 0) / 1000, 6);
      const table = `| $x_i$ | $${xs[0]}$ | $${xs[1]}$ | $${xs[2]}$ |\n| --- | --- | --- | --- |\n| $P(X = x_i)$ | ${ps.map((p) => `$${tex(p)}$`).join(' | ')} |`;
      return exact({
        title: 'La tombola du club de ski', skill: "Calculer la variance d'une variable aléatoire",
        statement: `À la tombola de Noël du club de ski, le gain algébrique $X$ (en euros) d'un joueur suit la loi suivante :\n\n${table}\n\nCalculer la variance $V(X)$.`,
        instr: NUM, answer: txt(V),
        hint1: "Calcule d'abord l'espérance $E(X)$.",
        hint2: '$V(X) = \\sum p_i \\left(x_i - E(X)\\right)^{2}$ ou, au choix, $V(X) = E(X^{2}) - E(X)^{2}$.',
        solution: `$E(X) = ${xs.map((x, i) => `${par(x)} \\times ${tex(ps[i])}`).join(' + ')} = ${tex(E)}$.\n\n$V(X) = ${xs.map((x, i) => `${tex(ps[i])} \\times ${par(roundTo(x - E, 6))}^{2}`).join(' + ')} = ${tex(V)}$.\n\nDonc $V(X) = ${tex(V)}$.`,
        params: { kind, xs, ps }
      });
    }
    const e = rnd(15, 80) / 10, v = rnd(5, 60) / 10, a = rnd(2, 5), b = rnd(2, 30);
    const L = pick(LUTINS);
    const ans = kind === 'linE' ? roundTo(a * e + b, 6) : roundTo(a * a * v, 6);
    return exact({
      title: 'Le salaire en chocolats', skill: kind === 'linE' ? "Utiliser la linéarité de l'espérance" : "Calculer la variance de aX + b",
      statement: `Le nombre $X$ de cadeaux emballés en une heure par le lutin ${L} est une variable aléatoire d'espérance $E(X) = ${tex(e)}$ et de variance $V(X) = ${tex(v)}$. Pour chaque heure de travail, ce lutin reçoit $Y = ${a}X + ${b}$ chocolats. Calculer ${kind === 'linE' ? "l'espérance $E(Y)$" : 'la variance $V(Y)$'}.`,
      instr: NUM, answer: txt(ans),
      hint1: kind === 'linE' ? "L'espérance est linéaire : $E(aX + b) = aE(X) + b$." : '$V(aX + b) = a^{2}V(X)$ : ajouter une constante ne change pas la dispersion.',
      hint2: kind === 'linE' ? 'Remplace $a$, $b$ et $E(X)$ par leurs valeurs.' : 'Attention : le coefficient $a$ est élevé au carré.',
      solution: kind === 'linE'
        ? `$E(Y) = ${a}E(X) + ${b} = ${a} \\times ${tex(e)} + ${b} = ${tex(a * e)} + ${b} = ${tex(ans)}$.\n\nDonc $E(Y) = ${tex(ans)}$.`
        : `$V(Y) = ${a}^{2} \\times V(X) = ${a * a} \\times ${tex(v)} = ${tex(ans)}$.\n\nDonc $V(Y) = ${tex(ans)}$.`,
      params: { kind, e, v, a, b }
    });
  }, [['1ere', 'algo']]);

  // 1re probabilités : événements indépendants
  R('la_1_independance', () => {
    const pa = rnd(1, 19) * 5 / 100, pb = rnd(1, 9) / 10;
    const [L1, L2] = [pick(LUTINS.slice(0, 6)), pick(LUTINS.slice(6))];
    const ask = pick(['inter', 'union', 'ni', 'unSeul']);
    const qa = roundTo(1 - pa, 2), qb = roundTo(1 - pb, 1);
    const inter = roundTo(pa * pb, 6);
    const label = { inter: 'que les deux lutins réussissent', union: "qu'au moins l'un des deux lutins réussisse", ni: "qu'aucun des deux lutins ne réussisse", unSeul: "qu'exactement un des deux lutins réussisse" }[ask];
    let ans, sol, h2;
    if (ask === 'inter') {
      ans = inter; h2 = 'Traduis « les deux réussissent » par l’événement $A \\cap B$.';
      sol = `$A$ et $B$ sont indépendants, donc $P(A \\cap B) = P(A) \\times P(B) = ${tex(pa)} \\times ${tex(pb)} = ${tex(ans)}$.`;
    } else if (ask === 'union') {
      ans = roundTo(pa + pb - inter, 6); h2 = '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.';
      sol = `$A$ et $B$ sont indépendants, donc $P(A \\cap B) = ${tex(pa)} \\times ${tex(pb)} = ${tex(inter)}$.\n\n$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = ${tex(pa)} + ${tex(pb)} - ${tex(inter)} = ${tex(ans)}$.`;
    } else if (ask === 'ni') {
      ans = roundTo(qa * qb, 6); h2 = 'Si $A$ et $B$ sont indépendants, alors $\\overline{A}$ et $\\overline{B}$ le sont aussi.';
      sol = `$P(\\overline{A}) = 1 - ${tex(pa)} = ${tex(qa)}$ et $P(\\overline{B}) = 1 - ${tex(pb)} = ${tex(qb)}$.\n\n$\\overline{A}$ et $\\overline{B}$ sont indépendants, donc $P(\\overline{A} \\cap \\overline{B}) = ${tex(qa)} \\times ${tex(qb)} = ${tex(ans)}$.`;
    } else {
      ans = roundTo(pa * qb + qa * pb, 6); h2 = 'Deux cas sont possibles : $A \\cap \\overline{B}$ ou $\\overline{A} \\cap B$, et ils sont incompatibles.';
      sol = `$P(A \\cap \\overline{B}) = ${tex(pa)} \\times ${tex(qb)} = ${tex(roundTo(pa * qb, 6))}$ et $P(\\overline{A} \\cap B) = ${tex(qa)} \\times ${tex(pb)} = ${tex(roundTo(qa * pb, 6))}$.\n\nCes deux événements sont incompatibles, donc $P = ${tex(roundTo(pa * qb, 6))} + ${tex(roundTo(qa * pb, 6))} = ${tex(ans)}$.`;
    }
    return exact({
      title: 'Le lancer d’anneaux', skill: 'Utiliser l’indépendance de deux événements',
      statement: `Au stand de lancer d'anneaux du marché de Noël, ${L1} et ${L2} lancent chacun un anneau, de façon indépendante. On note $A$ l'événement « ${L1} réussit » et $B$ l'événement « ${L2} réussit », avec $P(A) = ${tex(pa)}$ et $P(B) = ${tex(pb)}$. Calculer la probabilité ${label}.`,
      instr: NUM, answer: txt(ans),
      hint1: 'Pour deux événements indépendants, $P(A \\cap B) = P(A) \\times P(B)$.',
      hint2: h2,
      solution: `${sol}\n\nLa probabilité ${label} est $${tex(ans)}$.`,
      params: { ask, pa, pb }
    });
  }, [['1ere', 'algo']]);

  // 1re algo : listes Python (compréhension, append)
  R('la_1_python_liste', () => {
    const kind = pick(['comp', 'impairs', 'append']);
    const stmt = (lines) => `Pour préparer la tournée du Père Noël, un lutin écrit le programme Python suivant :${python(lines)}Quelle valeur ce programme affiche-t-il ?`;
    if (kind === 'comp') {
      const n = rnd(4, 7), a = nz(-4, 6), b = rnd(-6, 10);
      const vals = [];
      for (let k = 0; k < n; k++) vals.push(a * k + b);
      const S = vals.reduce((s, x) => s + x, 0);
      const expr = `${a === 1 ? 'k' : a === -1 ? '-k' : `${a} * k`}${b ? (b > 0 ? ` + ${b}` : ` - ${-b}`) : ''}`;
      const lines = [`cadeaux = [${expr} for k in range(${n})]`, 'total = 0', 'for c in cadeaux:', '    total = total + c', 'print(total)'];
      return exact({
        title: 'Les listes du lutin', skill: 'Construire une liste en compréhension en Python',
        statement: stmt(lines), instr: INT_REL, answer: String(S),
        hint1: `\`range(${n})\` fait prendre à \`k\` les valeurs entières de $0$ à $${n - 1}$.`,
        hint2: 'Écris la liste obtenue, puis additionne ses éléments.',
        solution: `Pour $k$ allant de $0$ à $${n - 1}$, la liste \`cadeaux\` contient les valeurs $${vals.join(' ; ')}$.\n\nLa boucle les additionne : $${sumTex(vals)} = ${tex(S)}$.\n\nLe programme affiche $${tex(S)}$.`,
        params: { kind, n, a, b }
      });
    }
    if (kind === 'impairs') {
      const m = rnd(6, 16), ask = pick(['len', 'last', 'sum']);
      const vals = [];
      for (let k = 1; k < m; k++) if (k % 2 === 1) vals.push(k * k);
      const ans = ask === 'len' ? vals.length : ask === 'last' ? vals[vals.length - 1] : vals.reduce((s, x) => s + x, 0);
      const lines = [`flocons = [k * k for k in range(1, ${m}) if k % 2 == 1]`, ask === 'len' ? 'print(len(flocons))' : ask === 'last' ? 'print(flocons[-1])' : 'print(sum(flocons))'];
      const fin = ask === 'len' ? `La liste contient $${ans}$ éléments.` : ask === 'last' ? `\`flocons[-1]\` est le dernier élément de la liste, soit $${tex(ans)}$.` : `\`sum(flocons)\` vaut $${vals.join(' + ')} = ${tex(ans)}$.`;
      return exact({
        title: 'Les flocons impairs', skill: 'Construire une liste en compréhension avec une condition',
        statement: stmt(lines), instr: INT, answer: String(ans),
        hint1: `\`k\` prend les valeurs entières de $1$ à $${m - 1}$, mais seules les valeurs impaires sont retenues.`,
        hint2: 'Pour chaque valeur retenue, la liste reçoit le carré de `k`.',
        solution: `Les valeurs impaires de \`k\` sont $${vals.map((v) => Math.sqrt(v)).join(' ; ')}$, donc \`flocons\` contient $${vals.join(' ; ')}$.\n\n${fin}\n\nLe programme affiche $${tex(ans)}$.`,
        params: { kind, m, ask }
      });
    }
    const a = pick([2, 3, -1, -2]), b = nz(-5, 5), u0 = rnd(-3, 5), n = rnd(3, 4), j = rnd(1, n);
    const vals = [u0];
    for (let i = 0; i < n; i++) vals.push(a * vals[i] + b);
    if (vals.some((v) => Math.abs(v) > 999)) return null;
    const lines = [`L = [${u0}]`, `for i in range(${n}):`, `    L.append(${a} * L[i] ${b > 0 ? '+' : '-'} ${Math.abs(b)})`, `print(L[${j}])`];
    return exact({
      title: 'La liste qui grandit', skill: 'Construire une liste avec append en Python',
      statement: stmt(lines), instr: INT_REL, answer: String(vals[j]),
      hint1: 'À chaque tour de boucle, on ajoute à la fin de la liste un nouvel élément calculé à partir de `L[i]`.',
      hint2: 'Les indices d’une liste Python commencent à $0$.',
      solution: `La liste \`L\` vaut successivement $${vals.map((_, i) => `[${vals.slice(0, i + 1).join(' ; ')}]`).join(' \\to ')}$.\n\n\`L[${j}]\` est l'élément d'indice $${j}$, c'est-à-dire le ${j === 1 ? '2e' : `${j + 1}e`} élément de la liste.\n\nLe programme affiche $${tex(vals[j])}$.`,
      params: { kind, a, b, u0, n, j }
    });
  }, [['1ere', 'algo']]);

  // ===========================================================================
  // PREMIÈRE TECHNOLOGIQUE
  // ===========================================================================

  // 1re techno nombres : ensembles (réunion, intersection, complémentaire)
  R('la_t_ensembles', () => {
    const N = rnd(8, 30) * 10;
    const c = rnd(5, 60), a = c + rnd(10, 90), b = c + rnd(10, 90);
    if (a + b - c > N) return null;
    const ask = pick(['union', 'ni', 'seul']);
    const q = { union: 'Combien de visiteurs appartiennent à $C \\cup K$, c\'est-à-dire ont acheté au moins l\'un des deux ?',
      ni: "Combien de visiteurs n'ont acheté ni chocolat chaud ni crêpe ?",
      seul: 'Combien de visiteurs ont acheté une crêpe mais pas de chocolat chaud, c\'est-à-dire appartiennent à $K \\cap \\overline{C}$ ?' }[ask];
    const u = a + b - c;
    const ans = { union: u, ni: N - u, seul: b - c }[ask];
    const unionLine = `Les $${c}$ visiteurs qui ont acheté les deux sont comptés à la fois dans $C$ et dans $K$ : $C \\cup K$ compte $${a} + ${b} - ${c} = ${u}$ visiteurs.`;
    const sol = ask === 'union' ? `${unionLine}\n\nAu moins l'un des deux achats a été fait par $${u}$ visiteurs.`
      : ask === 'ni' ? `${unionLine}\n\nLes autres n'ont acheté ni l'un ni l'autre : $${N} - ${u} = ${N - u}$.\n\n$${N - u}$ visiteurs n'ont acheté ni chocolat chaud ni crêpe.`
        : `Parmi les $${b}$ acheteurs de crêpes, $${c}$ ont aussi acheté un chocolat chaud : $${b} - ${c} = ${b - c}$.\n\n$${b - c}$ visiteurs ont acheté une crêpe sans chocolat chaud.`;
    return exact({
      title: 'Chocolat chaud ou crêpe ?', skill: 'Dénombrer avec la réunion et l’intersection de deux ensembles',
      statement: `On a interrogé $${N}$ visiteurs du marché de Noël : $${a}$ ont acheté un chocolat chaud, $${b}$ ont acheté une crêpe et $${c}$ ont acheté les deux. On note $C$ l'ensemble des visiteurs ayant acheté un chocolat chaud et $K$ l'ensemble de ceux ayant acheté une crêpe. ${q}`,
      instr: INT, answer: String(ans),
      hint1: ask === 'seul' ? 'Parmi les acheteurs de crêpes, retire ceux qui ont aussi acheté un chocolat chaud.' : 'Si on additionne les effectifs de $C$ et de $K$, les visiteurs de $C \\cap K$ sont comptés deux fois.',
      hint2: ask === 'ni' ? "Calcule d'abord le nombre d'éléments de $C \\cup K$, puis passe au complémentaire." : ask === 'union' ? 'Effectif de $C$, plus effectif de $K$, moins effectif de $C \\cap K$.' : 'Un diagramme à deux cercles qui se chevauchent peut t’aider.',
      solution: sol,
      params: { ask, N, a, b, c }
    });
  }, [['1techno', 'nombres']]);

  // 1re techno nombres : utiliser une formule (isoler une grandeur)
  R('la_t_formule', () => {
    const kind = pick(['energie', 'ohm', 'vitesse', 'ttc']);
    if (kind === 'energie') {
      const P = rnd(2, 30) * 2, t = pick([1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7.5, 8]);
      const E = P * t;
      return exact({
        title: 'La guirlande allumée', skill: 'Isoler une grandeur dans une formule',
        statement: `Une guirlande lumineuse de puissance $P = ${P}$ W a consommé une énergie $E = ${tex(E)}$ Wh. On rappelle la relation $E = P \\times t$, où $t$ est la durée de fonctionnement en heures. Pendant combien d'heures la guirlande est-elle restée allumée ?`,
        instr: NUM, answer: txt(t),
        hint1: 'Isole $t$ dans la relation $E = P \\times t$.',
        hint2: "Divise l'énergie consommée par la puissance.",
        solution: `$E = P \\times t$ donne $t = \\frac{E}{P} = \\frac{${tex(E)}}{${P}} = ${tex(t)}$.\n\nLa guirlande est restée allumée $${tex(t)}$ h.`,
        params: { kind, E, P }
      });
    }
    if (kind === 'ohm') {
      const U = pick([12, 24, 230]), I = pick([0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1.5, 2]);
      const Rr = roundTo(U / I, 6);
      if (!Number.isInteger(roundTo(Rr * 100, 6))) return null;
      return exact({
        title: "La loi d'Ohm du sapin", skill: 'Isoler une grandeur dans une formule',
        statement: `Une guirlande de Noël alimentée sous une tension $U = ${U}$ V se comporte comme un conducteur ohmique de résistance $R = ${tex(Rr)}$ Ω. D'après la loi d'Ohm, $U = R \\times I$, où $I$ est l'intensité du courant en ampères. Calculer $I$, en ampères.`,
        instr: NUM, answer: txt(I),
        hint1: 'Isole $I$ dans la relation $U = R \\times I$.',
        hint2: 'Divise la tension par la résistance.',
        solution: `$U = R \\times I$ donne $I = \\frac{U}{R} = \\frac{${U}}{${tex(Rr)}} = ${tex(I)}$.\n\nL'intensité du courant est $${tex(I)}$ A.`,
        params: { kind, U, R: Rr }
      });
    }
    if (kind === 'vitesse') {
      const v = rnd(4, 24) * 5, t = pick([0.25, 0.5, 0.75, 1.25, 1.5, 2.5, 3]);
      const d = v * t;
      if (!Number.isInteger(roundTo(d * 10, 6))) return null;
      return exact({
        title: 'La durée du trajet', skill: 'Isoler une grandeur dans une formule',
        statement: `Le traîneau parcourt $${tex(d)}$ km à la vitesse moyenne de $${v}$ km/h. On rappelle que $d = v \\times t$, où $t$ est la durée du trajet en heures. Calculer $t$, en heures.`,
        instr: NUM, answer: txt(t),
        hint1: 'Isole $t$ dans la relation $d = v \\times t$.',
        hint2: 'Divise la distance par la vitesse.',
        solution: `$d = v \\times t$ donne $t = \\frac{d}{v} = \\frac{${tex(d)}}{${v}} = ${tex(t)}$.\n\nLe trajet dure $${tex(t)}$ h.`,
        params: { kind, d, v }
      });
    }
    const htc = rnd(100, 1600) * 5, ttcc = htc * 6 / 5;
    const [obj, aff] = pick([['un casse-noisette en bois', 'affiché'], ['un coffret de chocolats', 'affiché'], ['une boule de Noël soufflée', 'affichée'], ['un bonnet en laine', 'affiché'], ['une lanterne en verre', 'affichée']]);
    return exact({
      title: 'Le prix hors taxes', skill: 'Isoler une grandeur dans une formule',
      statement: `Au marché de Noël, ${obj} est ${aff} $${money(ttcc)}$ € TTC. Le prix TTC s'obtient à partir du prix hors taxes par la formule $P_{\\text{TTC}} = P_{\\text{HT}} \\times 1{,}2$. Quel est le prix hors taxes, en euros ?`,
      instr: EUR, answer: txt(htc / 100, 2),
      hint1: 'Isole le prix hors taxes dans la formule.',
      hint2: 'Divise le prix TTC par $1{,}2$.',
      solution: `$P_{\\text{HT}} = \\frac{P_{\\text{TTC}}}{1{,}2} = \\frac{${money(ttcc)}}{1{,}2} = ${money(htc)}$.\n\nLe prix hors taxes est $${money(htc)}$ €.`,
      params: { kind, ttcc }
    });
  }, [['1techno', 'nombres']]);

  // 1re techno géométrie (grandeurs) : conversions de volumes et contenances
  R('la_t_conversion', () => {
    const kind = pick(['pave', 'tasses', 'neige']);
    if (kind === 'pave') {
      const a = rnd(10, 40), b = rnd(8, 30), c = rnd(5, 25);
      const V = a * b * c, Lv = V / 1000;
      return exact({
        title: 'La boîte à biscuits', skill: 'Calculer un volume et le convertir en litres',
        statement: `Une boîte à biscuits de Noël a la forme d'un pavé droit de $${a}$ cm de long, $${b}$ cm de large et $${c}$ cm de haut. Quel est son volume, en litres ?`,
        instr: NUM, answer: txt(Lv),
        hint1: "Calcule d'abord le volume en cm³ : longueur × largeur × hauteur.",
        hint2: "Un litre correspond à un décimètre cube, c'est-à-dire à $1\\,000$ cm³.",
        solution: `$V = ${a} \\times ${b} \\times ${c} = ${tex(V)}$ cm³.\n\nComme $1$ L correspond à $1\\,000$ cm³, $V = ${tex(V)} \\div 1\\,000 = ${tex(Lv)}$ L.\n\nLa boîte a un volume de $${tex(Lv)}$ L.`,
        params: { kind, a, b, c }
      });
    }
    if (kind === 'tasses') {
      const V = rnd(5, 30), c = pick([15, 20, 25, 30, 33]);
      const cl = V * 100, n = Math.floor(cl / c), rest = cl % c;
      return exact({
        title: 'Le chocolat chaud du chalet', skill: 'Convertir des contenances',
        statement: `Le chalet prépare $${V}$ L de chocolat chaud dans une grande marmite. Il le sert dans des tasses de $${c}$ cL. Combien de tasses pleines peut-il servir ?`,
        instr: INT, answer: String(n),
        hint1: 'Convertis le volume de la marmite en centilitres : un litre vaut $100$ cL.',
        hint2: `Cherche combien de fois $${c}$ cL tient dans ce volume (division euclidienne).`,
        solution: `$${V}$ L $= ${tex(cl)}$ cL.\n\n` + (rest ? `$${tex(cl)} = ${c} \\times ${n} + ${rest}$ : il reste $${rest}$ cL, pas assez pour une tasse de plus.` : `$${tex(cl)} = ${c} \\times ${n}$ : toutes les tasses sont pleines.`)
          + `\n\nLe chalet peut servir $${n}$ tasses pleines.`,
        params: { kind, V, c }
      });
    }
    const Lm = rnd(4, 15), lm = rnd(3, 10), e = rnd(5, 40);
    const V = Lm * lm * e / 100;
    return exact({
      title: 'La neige sur le toit', skill: 'Calculer un volume avec des unités différentes',
      statement: `Le toit plat du chalet des lutins est un rectangle de $${Lm}$ m sur $${lm}$ m, recouvert d'une couche uniforme de neige de $${e}$ cm d'épaisseur. Quel est le volume de neige sur le toit, en m³ ?`,
      instr: NUM, answer: txt(V),
      hint1: 'Exprime toutes les longueurs dans la même unité : le mètre.',
      hint2: "Le volume d'un pavé droit est longueur × largeur × hauteur.",
      solution: `$${e}$ cm $= ${tex(e / 100)}$ m.\n\n$V = ${Lm} \\times ${lm} \\times ${tex(e / 100)} = ${tex(V)}$.\n\nLe volume de neige est $${tex(V)}$ m³.`,
      params: { kind, Lm, lm, e }
    });
  }, [['1techno', 'geometrie']]);

  // 1re techno géométrie : pente d'une piste (pourcentage, tangente)
  const PISTES = ['La piste rouge des Rennes', 'La piste bleue du Sapin', 'La piste noire de la Comète', 'La piste verte des Lutins', 'La route qui monte à la station'];
  R('la_t_pente', () => {
    const kind = pick(['pente', 'deniv', 'angle']);
    const piste = pick(PISTES);
    const DEF = "La pente $p$ (en %) est donnée par $p = \\frac{D}{L} \\times 100$, où $D$ est le dénivelé et $L$ la distance horizontale parcourue, dans la même unité.";
    if (kind === 'pente') {
      const D = rnd(30, 400), L = rnd(3, 30) * 50;
      const v = 100 * D / L;
      if (v < 3 || v > 80 || nearTie(v, 1)) return null;
      const ans = roundTo(v, 1);
      return exact({
        title: 'La pente de la piste', skill: 'Calculer une pente en pourcentage',
        statement: `${piste} descend de $${D}$ m (dénivelé) sur une distance horizontale de $${tex(L)}$ m. ${DEF} Calculer la pente, en %, arrondie au dixième.`,
        instr: ROUND, answer: txt(ans, 1),
        hint1: 'Le dénivelé et la distance horizontale sont déjà exprimés dans la même unité.',
        hint2: `Calcule $\\frac{${D}}{${tex(L)}}$, puis multiplie par $100$.`,
        solution: `$p = \\frac{${D}}{${tex(L)}} \\times 100 \\approx ${tex(ans, 1)}$.\n\nLa pente est d'environ $${tex(ans, 1)}$ %.`,
        params: { kind, D, L }
      });
    }
    if (kind === 'deniv') {
      const p = rnd(6, 45), L = rnd(4, 40) * 25;
      const D = p * L / 100;
      return exact({
        title: 'Le dénivelé de la piste', skill: 'Utiliser une pente en pourcentage',
        statement: `${piste} a une pente de $${p}$ % sur une distance horizontale de $${tex(L)}$ m. ${DEF} Quel est le dénivelé, en mètres ?`,
        instr: NUM, answer: txt(D),
        hint1: 'Isole $D$ dans la formule de la pente.',
        hint2: `Multiplie la distance horizontale par $\\frac{${p}}{100}$.`,
        solution: `$${p} = \\frac{D}{${tex(L)}} \\times 100$, donc $D = \\frac{${p} \\times ${tex(L)}}{100} = ${tex(D)}$.\n\nLe dénivelé est de $${tex(D)}$ m.`,
        params: { kind, p, L }
      });
    }
    const p = rnd(8, 70);
    const v = Math.atan(p / 100) * 180 / Math.PI;
    if (nearTie(v, 0)) return null;
    const ans = Math.round(v);
    return exact({
      title: "L'angle de la piste", skill: 'Calculer un angle avec la tangente',
      statement: `${piste} a une pente de $${p}$ % : son dénivelé vaut $${p}$ % de la distance horizontale parcourue. Quel angle fait-elle avec l'horizontale ? Donner la mesure arrondie au degré.`,
      instr: DEGRE, answer: String(ans),
      hint1: "Dans le triangle rectangle formé, le dénivelé est le côté opposé à l'angle et la distance horizontale le côté adjacent.",
      hint2: `$\\tan(\\alpha) = \\frac{${p}}{100}$ : utilise ensuite la touche $\\arctan$ (ou $\\tan^{-1}$) de la calculatrice.`,
      solution: `$\\tan(\\alpha) = \\frac{${p}}{100} = ${tex(p / 100)}$, donc $\\alpha = \\arctan(${tex(p / 100)}) \\approx ${tex(v, 2)}^\\circ$.\n\nL'angle avec l'horizontale mesure environ $${ans}^\\circ$.`,
      params: { kind, p }
    });
  }, [['1techno', 'geometrie']]);

  // 1re techno fonctions : second degré sous forme factorisée
  R('la_t_parabole', () => {
    const a = pick([-2, -1, -0.5, 0.5, 1, 2]);
    const x1 = rnd(-6, 3), x2 = x1 + rnd(2, 9);
    const s = (x1 + x2) / 2;
    const f = (x) => roundTo(a * (x - x1) * (x - x2), 6);
    const ask = pick(['sommet', 'extremum', 'image']);
    const coef = a === 1 ? '' : a === -1 ? '-' : tex(a);
    const expr = `${coef}${fact2(x1, x2)}`;
    const ctx = a < 0 ? "dessine l'arche lumineuse à l'entrée du village" : 'dessine le creux de la piste de luge';
    const word = a < 0 ? 'maximum' : 'minimum';
    const coefTimes = a === 1 ? '' : `${par(a)} \\times `;
    const sumTxt = x1 === 0 ? `${x2}` : x2 === 0 ? `${x1}` : `${x1} ${pm(x2)}`;
    const sommetTxt = `Les racines de $f$ sont $${x1}$ et $${x2}$ (un produit est nul si et seulement si l'un de ses facteurs est nul). La parabole est symétrique par rapport à la droite verticale passant par son sommet, donc l'abscisse du sommet est $\\frac{${sumTxt}}{2} = ${tex(s)}$.`;
    let q, ans, sol, h1, h2;
    if (ask === 'sommet') {
      q = "Quelle est l'abscisse du sommet de cette parabole ?"; ans = s;
      h1 = 'La parabole est symétrique par rapport à la droite verticale passant par son sommet.'; h2 = "L'abscisse du sommet est la moyenne des deux racines.";
      sol = `${sommetTxt}\n\nLe sommet de la parabole a pour abscisse $${tex(s)}$.`;
    } else if (ask === 'extremum') {
      q = `Quel est le ${word} de la fonction $f$ ?`; ans = f(s);
      h1 = `Le ${word} est atteint au sommet de la parabole, dont l'abscisse est la moyenne des racines.`; h2 = 'Calcule ensuite l’image de cette abscisse par $f$.';
      sol = `${sommetTxt}\n\n$f(${tex(s)}) = ${coefTimes}${par(s - x1)} \\times ${par(s - x2)} = ${tex(ans)}$.\n\nLe ${word} de $f$ est $${tex(ans)}$.`;
    } else {
      const k = rnd(x1 - 2, x2 + 2);
      if (k === x1 || k === x2) return null;
      q = `Calculer $f(${k})$.`; ans = f(k);
      h1 = `Remplace $x$ par $${k}$ dans la forme factorisée.`; h2 = 'Calcule chaque facteur, puis effectue le produit.';
      sol = `$f(${k}) = ${coefTimes}${par(k - x1)} \\times ${par(k - x2)} = ${tex(ans)}$.\n\nDonc $f(${k}) = ${tex(ans)}$.`;
      return exact({
        title: 'La parabole factorisée', skill: "Calculer une image à partir d'une forme factorisée",
        statement: `La parabole d'équation $y = f(x)$, avec $f(x) = ${expr}$, ${ctx}. ${q}`,
        instr: NUM, answer: txt(ans), hint1: h1, hint2: h2, solution: sol,
        params: { ask, a, x1, x2, k }
      });
    }
    return exact({
      title: 'La parabole factorisée', skill: 'Exploiter la forme factorisée d’un polynôme du second degré',
      statement: `La parabole d'équation $y = f(x)$, avec $f(x) = ${expr}$, ${ctx}. ${q}`,
      instr: NUM, answer: txt(ans), hint1: h1, hint2: h2, solution: sol,
      params: { ask, a, x1, x2 }
    });
  }, [['1techno', 'fonctions']]);

  // 1re techno algo : boucle non bornée (while) en Python
  R('la_t_python_while', () => {
    const ask = pick(['n', 'val']);
    if (Math.random() < 0.5) {
      const S = rnd(80, 300), v = rnd(8, 30), seuil = rnd(10, 60);
      let st = S, n = 0;
      const seq = [S];
      while (st > seuil) { st -= v; n++; seq.push(st); }
      if (n < 2 || n > 15 || st < 0) return null;
      const lines = [`sapins = ${S}`, 'jours = 0', `while sapins > ${seuil}:`, `    sapins = sapins - ${v}`, '    jours = jours + 1', ask === 'n' ? 'print(jours)' : 'print(sapins)'];
      const ans = ask === 'n' ? n : st;
      return exact({
        title: 'Le stock de sapins', skill: 'Exécuter une boucle non bornée en Python',
        statement: `Au début du marché de Noël, un vendeur dispose de $${S}$ sapins. Il en vend $${v}$ par jour et recommande un stock dès qu'il lui en reste au plus $${seuil}$. Il modélise la situation par le programme Python suivant :${python(lines)}Quelle valeur ce programme affiche-t-il ?`,
        instr: INT, answer: String(ans),
        hint1: `La boucle \`while\` se répète tant que la condition \`sapins > ${seuil}\` est vraie.`,
        hint2: 'Note les valeurs des deux variables après chaque tour de boucle.',
        solution: `Valeurs successives de \`sapins\` : $${seq.join(' \\to ')}$.\n\nLa boucle s'arrête dès que \`sapins\` est inférieur ou égal à $${seuil}$, après $${n}$ tours.\n\nLe programme affiche $${ans}$.`,
        params: { kind: 'stock', S, v, seuil, ask }
      });
    }
    const name = pick(FILLES);
    const e0 = rnd(0, 40), v = rnd(5, 25), prix = rnd(60, 250);
    let e = e0, n = 0;
    const seq = [e0];
    while (e < prix) { e += v; n++; seq.push(e); }
    if (n < 2 || n > 15) return null;
    const lines = [`epargne = ${e0}`, 'semaines = 0', `while epargne < ${prix}:`, `    epargne = epargne + ${v}`, '    semaines = semaines + 1', ask === 'n' ? 'print(semaines)' : 'print(epargne)'];
    const ans = ask === 'n' ? n : e;
    return exact({
      title: 'La luge de mes rêves', skill: 'Exécuter une boucle non bornée en Python',
      statement: `${name} économise pour s'offrir une luge à $${prix}$ € pendant les vacances de Noël. Elle a déjà $${e0}$ € et met $${v}$ € de côté chaque semaine. Elle utilise le programme Python suivant :${python(lines)}Quelle valeur ce programme affiche-t-il ?`,
      instr: INT, answer: String(ans),
      hint1: `La boucle \`while\` se répète tant que la condition \`epargne < ${prix}\` est vraie.`,
      hint2: 'Note les valeurs des deux variables après chaque tour de boucle.',
      solution: `Valeurs successives de \`epargne\` : $${seq.join(' \\to ')}$.\n\nLa boucle s'arrête dès que \`epargne\` atteint ou dépasse $${prix}$, après $${n}$ tours.\n\nLe programme affiche $${ans}$.`,
      params: { kind: 'epargne', e0, v, prix, ask }
    });
  }, [['1techno', 'algo']]);

  // 1re techno algo : répétition d'épreuves de Bernoulli indépendantes
  R('la_t_bernoulli', () => {
    const p = pick([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8]), q = roundTo(1 - p, 1);
    const ask = pick(['aucun', 'auMoins', 'tous', 'unSeul']);
    const n = ask === 'unSeul' ? pick([2, 3]) : pick([2, 3, 4]);
    const name = pick(ENFANTS);
    const qn = roundTo(Math.pow(q, n), 6), pn = roundTo(Math.pow(p, n), 6), one = roundTo(p * Math.pow(q, n - 1), 6);
    const label = { aucun: "qu'aucun lancer ne soit réussi", auMoins: "qu'au moins un lancer soit réussi", tous: 'que tous les lancers soient réussis', unSeul: "qu'exactement un lancer soit réussi" }[ask];
    const failLine = `La probabilité de manquer un lancer est $1 - ${tex(p)} = ${tex(q)}$.`;
    let ans, sol, h2;
    if (ask === 'aucun') { ans = qn; h2 = 'La probabilité d’un chemin de l’arbre est le produit des probabilités le long de ce chemin.'; sol = `${failLine}\n\nLes lancers sont indépendants : $P = ${tex(q)}^{${n}} = ${tex(ans)}$.`; }
    else if (ask === 'tous') { ans = pn; h2 = 'La probabilité d’un chemin de l’arbre est le produit des probabilités le long de ce chemin.'; sol = `Les lancers sont indépendants : $P = ${tex(p)}^{${n}} = ${tex(ans)}$.`; }
    else if (ask === 'auMoins') { ans = roundTo(1 - qn, 6); h2 = 'Passe par l’événement contraire : « aucun lancer n’est réussi ».'; sol = `${failLine}\n\nL'événement contraire est « aucun lancer n'est réussi », de probabilité $${tex(q)}^{${n}} = ${tex(qn)}$.\n\n$P = 1 - ${tex(qn)} = ${tex(ans)}$.`; }
    else { ans = roundTo(n * one, 6); h2 = 'Compte les chemins de l’arbre qui comportent exactement une réussite.'; sol = `${failLine}\n\nIl y a $${n}$ chemins comportant exactement une réussite (elle peut avoir lieu à l'un des $${n}$ lancers), chacun de probabilité $${tex(p)} \\times ${tex(q)}${n > 2 ? `^{${n - 1}}` : ''} = ${tex(one)}$.\n\n$P = ${n} \\times ${tex(one)} = ${tex(ans)}$.`; }
    return exact({
      title: 'Le chamboule-tout', skill: "Calculer une probabilité lors d'une répétition d'épreuves indépendantes",
      statement: `Au stand de chamboule-tout du marché de Noël, ${name} fait tomber toutes les boîtes avec la probabilité $${tex(p)}$ à chaque lancer, indépendamment des autres lancers. ${name} effectue $${n}$ lancers. Quelle est la probabilité ${label} ?`,
      instr: NUM, answer: txt(ans),
      hint1: 'Représente la situation par un arbre : chaque lancer est une épreuve de Bernoulli.',
      hint2: h2,
      solution: `${sol}\n\nLa probabilité ${label} est $${tex(ans)}$.`,
      params: { ask, p, n }
    });
  }, [['1techno', 'algo']]);
})();
