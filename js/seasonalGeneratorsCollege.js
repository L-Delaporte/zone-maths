/**
 * Palier Noël : familles supplémentaires, collège (6e, 5e, 4e, 3e).
 * Extension de js/seasonalGenerators.js (chargé avant) : chaque famille est déclarée par G.register(clé, fn, [[niveau, domaine]…]).
 * Vérificateurs indépendants : scripts/tests/seasonal_verify_college.js. Script classique : ni module, ni eval, ni lookbehind.
 */
(function () {
  'use strict';
  const G = window.MathsSeasonalGenerators;
  if (!G || typeof G.register !== 'function') return;
  const H = G.helpers;
  const { rnd, pick, shuffle, gcd, nz, roundTo, nearTie, txt, tex, money, par, pm, fracTxt, fracTex, mono, lin, exact, mcq,
    LUTINS, RENNES, ENFANTS, INT, INT_REL, NUM, EUR, FRAC, EXACT, ROUND, PAIR } = H;
  const scratch = (lines) => '\n```scratch\n' + lines.filter((l) => l !== null).join('\n') + '\n```\n';
  const reg = (key, fn, where, w) => G.register(key, fn, where, w);
  const isPrime = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const FRAC_ABS = "Saisir l'abscisse sous forme de fraction, par exemple 7/4.";
  const SOL2 = "Saisir les deux solutions dans l'ordre croissant sous la forme (a ; b), par exemple (-3 ; 5/2).";

  // ===========================================================================
  // 6e
  // ===========================================================================

  // 6e nombres : repérage de fractions sur une demi-droite graduée
  const OBJ_GRAD = [['une étoile', 'E'], ['un flocon', 'F'], ['une clochette', 'C'], ['un bonnet', 'B']];
  const SUPPORTS = ['Le long de la piste de luge, les lutins ont tracé une demi-droite graduée', "Sur le mur de l'atelier, une frise est graduée comme une demi-droite",
    'Sur la guirlande tendue entre deux sapins, des repères forment une demi-droite graduée'];
  reg('c_droite_graduee', () => {
    const b = pick([2, 3, 4, 5, 6, 8, 10]), n = rnd(0, 3), k = rnd(1, b - 1), g = n * b + k;
    const ask = pick(['abscisse', 'abscisse', 'grad']);
    if (ask === 'grad' && n === 0) return null;
    const [un, P] = pick(OBJ_GRAD);
    const intro = `${pick(SUPPORTS)} : l'origine $O$ a pour abscisse $0$ et le point $I$ a pour abscisse $1$. Le segment $[OI]$ est partagé en $${b}$ parts égales, et les graduations continuent régulièrement au-delà de $I$.`;
    if (ask === 'abscisse') {
      return exact({
        title: 'Les repères de la piste', skill: 'Repérer une fraction sur une demi-droite graduée',
        statement: `${intro} On accroche ${un} au point $${P}$, situé $${g}$ graduations après l'origine. Quelle est l'abscisse du point $${P}$ ?`,
        instr: FRAC_ABS, answer: fracTxt(g, b),
        hint1: `Une graduation correspond à $\\frac{1}{${b}}$ d'unité.`,
        hint2: `$${g}$ graduations correspondent donc à $${g}$ fois $\\frac{1}{${b}}$.`,
        solution: `Une graduation correspond à $\\frac{1}{${b}}$ d'unité. Le point $${P}$ est à $${g}$ graduations de $O$ : son abscisse est $\\frac{${g}}{${b}}$`
          + (gcd(g, b) > 1 ? `, c'est-à-dire $${fracTex(g, b)}$` : '') + `.\n\nL'abscisse de $${P}$ est $${fracTex(g, b)}$.`,
        params: { ask, b, n, k }
      });
    }
    return exact({
      title: 'Les repères de la piste', skill: 'Repérer une fraction sur une demi-droite graduée',
      statement: `${intro} On accroche ${un} au point $${P}$ d'abscisse $${n} + \\frac{${k}}{${b}}$. Combien de graduations séparent l'origine $O$ du point $${P}$ ?`,
      instr: INT, answer: String(g),
      hint1: `Une unité est partagée en $${b}$ graduations.`,
      hint2: `Compte d'abord les graduations jusqu'à l'abscisse $${n}$, puis ajoute celles de la fraction.`,
      solution: `Une unité compte $${b}$ graduations. Jusqu'à l'abscisse $${n}$, il y a $${n} \\times ${b} = ${n * b}$ graduations, puis $${k}$ de plus : $${n * b} + ${k} = ${g}$.\n\nLe point $${P}$ est à $${g}$ graduations de l'origine.`,
      params: { ask, b, n, k }
    });
  }, [['6eme', 'nombres']]);

  // 6e nombres : critères de divisibilité (QCM)
  const CRIT = {
    2: 'Un nombre est divisible par $2$ si son chiffre des unités est $0$, $2$, $4$, $6$ ou $8$.',
    5: 'Un nombre est divisible par $5$ si son chiffre des unités est $0$ ou $5$.',
    10: 'Un nombre est divisible par $10$ si son chiffre des unités est $0$.',
    3: 'Un nombre est divisible par $3$ si la somme de ses chiffres est divisible par $3$.',
    9: 'Un nombre est divisible par $9$ si la somme de ses chiffres est divisible par $9$.'
  };
  const RANGE_DIV = [['chocolats', 'paquets'], ['biscuits', 'boîtes'], ['papillotes', 'sachets'], ['boules de Noël', 'cartons']];
  reg('c_divisibilite', () => {
    const k = pick([2, 3, 5, 9, 10]);
    const ans = k * rnd(Math.ceil(100 / k), Math.floor(999 / k));
    const pool = [];
    for (let guard = 0; pool.length < 3 && guard < 300; guard++) {
      let c;
      const r = Math.random() < 0.5;
      if (k === 9 && r) c = 3 * rnd(34, 333);
      else if (k === 10 && r) c = 5 * rnd(20, 199);
      else if (k === 3 && r) c = rnd(10, 99) * 10 + pick([3, 6, 9]);
      else c = ans + nz(-60, 60);
      if (c >= 100 && c <= 999 && c % k !== 0 && pool.indexOf(c) < 0) pool.push(c);
    }
    if (pool.length < 3) return null;
    const nums = pool.concat([ans]).sort((x, y) => x - y);
    const [obj, cont] = pick(RANGE_DIV);
    const L = pick(LUTINS);
    const why = (n) => {
      if (k === 3 || k === 9) {
        const ds = String(n).split('').map(Number);
        const s = ds.reduce((a, b) => a + b, 0);
        return `- $${n}$ : somme des chiffres $${ds.join(' + ')} = ${s}$, ${s % k === 0 ? '' : 'non '}divisible par $${k}$ ;`;
      }
      return `- $${n}$ : chiffre des unités $${n % 10}$, donc ${n % k === 0 ? '' : 'non '}divisible par $${k}$ ;`;
    };
    const lines = nums.map(why);
    lines[lines.length - 1] = lines[lines.length - 1].replace(/ ;$/, '.');
    return mcq({
      title: 'Les paquets tombent juste', skill: 'Utiliser les critères de divisibilité',
      statement: `Le lutin ${L} doit ranger des ${obj} dans des ${cont} de $${k}$, sans qu'il en reste. Parmi les quantités suivantes, laquelle peut-il ranger entièrement ?`,
      correct: `$${ans}$`, distractors: pool.map((c) => `$${c}$`),
      hint1: CRIT[k],
      hint2: `Il faut trouver le nombre divisible par $${k}$ : teste chaque quantité avec ce critère.`,
      solution: `${lines.join('\n')}\n\nLe lutin peut ranger entièrement $${ans}$ ${obj}.`,
      params: { k, nums }
    });
  }, [['6eme', 'nombres']], 1);

  // 6e géométrie : longueur d'un cercle (π ≈ 3,14)
  const CERCLES = [["la couronne de l'Avent", 'La couronne', 'cm', 20, 60], ['la roue du traîneau', 'La roue', 'cm', 50, 120], ['la patinoire circulaire', 'La patinoire', 'm', 12, 40],
    ['la table ronde du réveillon', 'La table', 'cm', 90, 180], ['le bassin gelé du parc', 'Le bassin', 'm', 6, 30]];
  reg('c_cercle', () => {
    const [obj, Suj, u, lo, hi] = pick(CERCLES);
    const giv = pick(['r', 'd']);
    const v = giv === 'r' ? rnd(Math.ceil(lo / 2), Math.floor(hi / 2)) : rnd(lo, hi);
    const D = giv === 'r' ? 2 * v : v;
    const ans = D * 314 / 100;
    const name = pick(ENFANTS);
    return exact({
      title: 'La guirlande ronde', skill: "Calculer la longueur d'un cercle",
      statement: `${name} veut entourer ${obj} d'une guirlande lumineuse. ${Suj} a la forme d'un cercle de ${giv === 'r' ? 'rayon' : 'diamètre'} $${v}$ ${u}. Quelle longueur de guirlande faut-il pour en faire exactement le tour, en ${u} ? On prendra $3{,}14$ comme valeur approchée de $\\pi$.`,
      instr: NUM, answer: txt(ans),
      hint1: "La longueur d'un cercle est égale au produit de $\\pi$ par son diamètre.",
      hint2: giv === 'r' ? 'Le diamètre est le double du rayon.' : 'Multiplie le diamètre par $3{,}14$.',
      solution: (giv === 'r' ? `Diamètre : $2 \\times ${v} = ${D}$ ${u}.\n\n` : '') + `Longueur du cercle : $\\pi \\times ${D} \\approx 3{,}14 \\times ${D} = ${tex(ans)}$ ${u}.\n\nIl faut $${tex(ans)}$ ${u} de guirlande.`,
      params: { giv, v }
    });
  }, [['6eme', 'geometrie']]);

  // 6e géométrie : conversions et somme de grandeurs
  const CONV = {
    longueur: { big: 'm', small: 'cm', f: 100, gen: () => [rnd(21, 99) * 5, rnd(3, 19) * 5],
      text: (a, b) => `Pour emballer les cadeaux, ${pick(ENFANTS)} utilise un ruban doré de $${a}$ m et un ruban rouge de $${b}$ cm.`, q: 'Quelle longueur de ruban a-t-on utilisée en tout' },
    masse: { big: 'kg', small: 'g', f: 1000, gen: () => [rnd(3, 60) * 50, rnd(4, 38) * 25],
      text: (a, b) => `Pour la pâte des sablés de Noël, un lutin pèse $${a}$ kg de farine et $${b}$ g de sucre.`, q: 'Quelle masse de farine et de sucre a-t-il pesée en tout' },
    contenance: { big: 'L', small: 'cL', f: 100, gen: () => [rnd(3, 40) * 5, rnd(5, 95)],
      text: (a, b) => `Pour préparer le chocolat chaud, on verse dans la marmite $${a}$ L de lait et $${b}$ cL de crème.`, q: 'Quel volume de liquide a-t-on versé en tout' },
    distance: { big: 'km', small: 'm', f: 1000, gen: () => [rnd(12, 95) * 100, rnd(15, 95) * 10],
      text: (a, b) => `Le traîneau parcourt $${a}$ km au-dessus de la forêt, puis $${b}$ m jusqu'au village.`, q: 'Quelle distance a-t-il parcourue en tout' }
  };
  reg('c_conversion', () => {
    const cat = pick(Object.keys(CONV));
    const C = CONV[cat];
    const [A, B] = C.gen();
    const target = pick(['small', 'big']);
    const unit = C[target];
    const S = A + B, ans = target === 'small' ? S : S / C.f;
    return exact({
      title: 'Les mesures de l’atelier', skill: 'Convertir des unités de longueur, de masse ou de contenance',
      statement: `${C.text(tex(A / C.f), tex(B))} ${C.q}, en ${unit} ?`,
      instr: NUM, answer: txt(ans),
      hint1: "Pour additionner deux quantités, il faut d'abord les exprimer dans la même unité.",
      hint2: `$1$ ${C.big} correspond à $${tex(C.f)}$ ${C.small}.`,
      solution: `$${tex(A / C.f)}$ ${C.big} correspond à $${tex(A)}$ ${C.small}.\n\nEn tout : $${tex(A)} + ${tex(B)} = ${tex(S)}$ ${C.small}.`
        + (target === 'big' ? `\n\n$${tex(S)}$ ${C.small} correspondent à $${tex(ans)}$ ${C.big}.` : '') + `\n\nLe total est de $${tex(ans)}$ ${unit}.`,
      params: { cat, A, B, target }
    });
  }, [['6eme', 'geometrie']]);

  // 6e fonctions : appliquer un pourcentage simple
  const CTX_PC = [
    { tot: (N) => `Le marché de Noël compte $${N}$ chalets`, pr: 'eux', desc: "vendent du pain d'épices", qp: "Combien de chalets vendent du pain d'épices ?", qr: "Combien de chalets ne vendent pas de pain d'épices ?", noun: 'chalets' },
    { tot: (N) => `Le sapin de la place est décoré de $${N}$ boules`, pr: 'elles', desc: 'sont dorées', qp: 'Combien de boules sont dorées ?', qr: 'Combien de boules ne sont pas dorées ?', noun: 'boules' },
    { tot: (N) => `L'atelier a fabriqué $${N}$ jouets`, pr: 'eux', desc: 'sont des peluches', qp: 'Combien de peluches l’atelier a-t-il fabriquées ?', qr: 'Combien de jouets ne sont pas des peluches ?', noun: 'jouets' },
    { tot: (N) => `$${N}$ enfants ont écrit au Père Noël`, pr: 'eux', desc: 'ont demandé un livre', qp: 'Combien d’enfants ont demandé un livre ?', qr: "Combien d'enfants n'ont pas demandé de livre ?", noun: 'enfants' }
  ];
  const PC_NOM = { 10: 'le dixième', 20: 'le cinquième', 25: 'le quart', 50: 'la moitié', 75: 'les trois quarts' };
  reg('c_pourcentage_simple', () => {
    const p = pick([10, 20, 25, 50, 75]);
    const m = 100 / gcd(p, 100);
    const N = m * rnd(Math.ceil(20 / m), Math.floor(400 / m));
    const ask = pick(['part', 'part', 'reste']);
    const c = pick(CTX_PC);
    const part = N * p / 100, ans = ask === 'part' ? part : N - part;
    return exact({
      title: 'Les pourcentages de Noël', skill: 'Appliquer un pourcentage simple',
      statement: `${c.tot(N)} ; $${p}$ % d'entre ${c.pr} ${c.desc}. ${ask === 'part' ? c.qp : c.qr}`,
      instr: INT, answer: String(ans),
      hint1: `Prendre $${p}$ % d'une quantité, c'est en prendre ${PC_NOM[p]}.`,
      hint2: ask === 'part' ? `Prendre $${p}$ % de $${N}$, c'est calculer $\\frac{${p}}{100} \\times ${N}$.` : `Calcule d'abord le nombre correspondant à $${p}$ %, puis soustrais-le du total.`,
      solution: `$${p}$ % de $${N}$ : $\\frac{${p}}{100} \\times ${N} = ${part}$.` + (ask === 'reste' ? `\n\nIl reste $${N} - ${part} = ${ans}$.` : '') + `\n\nRéponse : $${ans}$.`,
      params: { ask, N, p }
    });
  }, [['6eme', 'fonctions']]);

  // 6e fonctions : propriétés de linéarité
  const ITEMS_LIN = ['sachets de marrons chauds', 'boules de verre', 'cartes de vœux', 'bougies parfumées', 'étoiles en bois', 'sucres d’orge'];
  reg('c_linearite', () => {
    const it = pick(ITEMS_LIN);
    const u = rnd(12, 90) * 5;
    const a = rnd(2, 7), b = rnd(2, 7);
    if (a === b) return null;
    const X = a * u, Y = b * u;
    const ask = pick(['somme', 'difference', 'multiple']);
    const k = rnd(2, 4);
    let n, ans, hint2, sol;
    if (ask === 'somme') {
      n = a + b; ans = X + Y;
      hint2 = `$${n}$ ${it}, c'est $${a}$ ${it} et $${b}$ ${it} réunis.`;
      sol = `$${n}$ ${it}, c'est $${a}$ ${it} et $${b}$ ${it} réunis : on additionne les deux prix.\n\n$${money(X)} + ${money(Y)} = ${money(ans)}$.`;
    } else if (ask === 'difference') {
      const big = Math.max(a, b), small = Math.min(a, b);
      n = big - small; ans = Math.abs(X - Y);
      if (n === small || n === big) return null;
      hint2 = `$${n}$ ${it}, c'est la différence entre $${big}$ ${it} et $${small}$ ${it}.`;
      sol = `$${n}$ ${it}, c'est $${big}$ ${it} moins $${small}$ ${it} : on soustrait les deux prix.\n\n$${money(big * u)} - ${money(small * u)} = ${money(ans)}$.`;
    } else {
      n = k * a; ans = k * X;
      if (n === b) return null;
      hint2 = `$${n}$ ${it}, c'est $${k}$ fois $${a}$ ${it}.`;
      sol = `$${n}$ ${it}, c'est $${k}$ fois $${a}$ ${it} : on multiplie le prix par $${k}$.\n\n$${k} \\times ${money(X)} = ${money(ans)}$.`;
    }
    return exact({
      title: 'Le tableau des prix', skill: 'Utiliser les propriétés de linéarité',
      statement: `Au marché de Noël, $${a}$ ${it} coûtent $${money(X)}$ € et $${b}$ ${it} coûtent $${money(Y)}$ €. Le prix payé est proportionnel au nombre de ${it}. Combien coûtent $${n}$ ${it}, en euros ?`,
      instr: EUR, answer: txt(ans / 100),
      hint1: 'Dans une situation de proportionnalité, on peut additionner ou soustraire deux colonnes du tableau, ou multiplier une colonne par un même nombre.',
      hint2, solution: `${sol}\n\n$${n}$ ${it} coûtent $${money(ans)}$ €.`,
      params: { ask, a, b, k, X, Y }
    });
  }, [['6eme', 'fonctions']]);

  // 6e, 5e algo : coordonnées du lutin sur la scène
  const INTRO_COORD = ['Sur la scène de Scratch, le lutin doit déposer un cadeau au pied du sapin.', 'Sur la scène de Scratch, le lutin doit rejoindre le traîneau garé près de l\'atelier.', 'Sur la scène de Scratch, le lutin livre des cadeaux de maison en maison.'];
  reg('c_coordonnees', (lv) => {
    const six = lv === '6eme';
    const n = rnd(2, 6);
    let x0, y0, dx, dy, e;
    if (six) { x0 = rnd(0, 10) * 10; y0 = rnd(0, 8) * 10; dx = rnd(1, 8) * 5; dy = rnd(0, 6) * 5; e = rnd(1, 10) * 5; } else { x0 = rnd(-15, 15) * 10; y0 = rnd(-12, 12) * 10; dx = nz(-8, 8) * 5; dy = rnd(-6, 6) * 5; e = nz(-10, 10) * 5; }
    const extra = pick(['aucun', 'x', 'y']);
    const x1 = x0 + n * dx, y1 = y0 + n * dy;
    const x = x1 + (extra === 'x' ? e : 0), y = y1 + (extra === 'y' ? e : 0);
    if (Math.abs(x) > 240 || Math.abs(y) > 180 || Math.abs(x1) > 240 || Math.abs(y1) > 180) return null;
    const lines = ['quand le drapeau vert est cliqué', `aller à x: (${x0}) y: (${y0})`, `répéter ${n} fois`, `    ajouter (${dx}) à x`, dy !== 0 ? `    ajouter (${dy}) à y` : null,
      extra !== 'aucun' ? `ajouter (${e}) à ${extra}` : null];
    return exact({
      title: 'La livraison du lutin', skill: 'Programmer des déplacements dans un repère',
      statement: `${pick(INTRO_COORD)} Il exécute le script suivant :${scratch(lines)}**Quelles sont les coordonnées du lutin à la fin du script ?**`,
      instr: PAIR, answer: `(${x};${y})`,
      hint1: `Le bloc « aller à » place le lutin au point de coordonnées $(${x0} ; ${y0})$ ; le bloc « ajouter … à x » ne modifie que l'abscisse.`,
      hint2: `La boucle est exécutée $${n}$ fois : calcule le déplacement total sur chaque axe.`,
      solution: `Départ : $(${x0} ; ${y0})$.\n\nPendant la boucle, l'abscisse varie de $${n} \\times ${par(dx)} = ${tex(n * dx)}$`
        + (dy !== 0 ? ` et l'ordonnée de $${n} \\times ${par(dy)} = ${tex(n * dy)}$` : " et l'ordonnée ne change pas") + ` : le lutin arrive en $(${x1} ; ${y1})$.`
        + (extra !== 'aucun' ? `\n\nLa dernière instruction ajoute $${tex(e)}$ à ${extra === 'x' ? "l'abscisse" : "l'ordonnée"}.` : '')
        + `\n\nLe lutin finit au point de coordonnées $(${x} ; ${y})$.`,
      params: { x0, y0, n, dx, dy, extra, e }
    });
  }, [['6eme', 'algo'], ['5eme', 'algo']]);

  // 6e, 5e algo : deux variables modifiées pas à pas
  const VARS2 = [['flocons', 'étoiles'], ['lutins', 'rennes'], ['boules', 'guirlandes'], ['bonbons', 'biscuits']];
  reg('c_programme_calcul', (lv) => {
    const neg = lv !== '6eme';
    const names = pick(VARS2);
    const init = [rnd(2, 12), rnd(2, 9)];
    const val = init.slice();
    const steps = [];
    const nSteps = rnd(3, 4);
    let cross = 0;
    const get = (o) => typeof o === 'number' ? o : val[+o[1]];
    const disp = (o) => typeof o === 'number' ? String(o) : names[+o[1]];
    const sol = [];
    for (let i = 0; i < nSteps; i++) {
      const t = rnd(0, 1), o = 1 - t;
      const op = pick(['+', '+', '-', '*']);
      const c = op === '*' ? rnd(2, 4) : rnd(2, 9);
      const kind = pick(['vv', 'vc', 'ov', 'oc']);
      const A = kind === 'vv' || kind === 'vc' ? `v${t}` : `v${o}`;
      const B = kind === 'vv' ? `v${o}` : kind === 'ov' ? `v${t}` : c;
      if (kind !== 'vc') cross++;
      const a = get(A), b = get(B);
      const nv = op === '+' ? a + b : op === '-' ? a - b : a * b;
      if ((!neg && nv < 0) || Math.abs(nv) > 999) return null;
      sol.push(`- ${names[t]} prend la valeur $${tex(a)} ${op === '*' ? '\\times' : op} ${par(b)} = ${tex(nv)}$ ;`);
      val[t] = nv;
      steps.push({ t, a: A, op, b: B });
    }
    if (cross < 2) return null;
    const d = rnd(0, 1);
    sol[sol.length - 1] = sol[sol.length - 1].replace(/ ;$/, '.');
    const lines = ['quand le drapeau vert est cliqué', `mettre [${names[0]}] à (${init[0]})`, `mettre [${names[1]}] à (${init[1]})`]
      .concat(steps.map((s) => `mettre [${names[s.t]}] à (${disp(s.a)} ${s.op} ${disp(s.b)})`), [`dire (${names[d]})`]);
    return exact({
      title: 'Les deux variables du lutin', skill: 'Suivre les valeurs de variables dans un script',
      statement: `Le lutin exécute le script suivant, qui utilise deux variables, « ${names[0]} » et « ${names[1]} » :${scratch(lines)}**Quel nombre le lutin dit-il à la fin ?**`,
      instr: neg ? INT_REL : INT, answer: String(val[d]),
      hint1: "Une instruction « mettre » remplace l'ancienne valeur de la variable par la nouvelle.",
      hint2: 'Note dans un tableau les valeurs des deux variables après chaque ligne du script.',
      solution: `Au départ, ${names[0]} vaut $${init[0]}$ et ${names[1]} vaut $${init[1]}$.\n\n${sol.join('\n')}\n\nÀ la fin, ${names[d]} vaut $${tex(val[d])}$ : le lutin dit $${tex(val[d])}$.`,
      params: { init, steps, d }
    });
  }, [['6eme', 'algo'], ['5eme', 'algo']]);

  // 6e algo : durée d'exécution avec « attendre »
  reg('c_attente', () => {
    const nested = Math.random() < 0.45;
    const t0 = pick([0, 0, rnd(1, 30)]), t = rnd(1, 15), n2 = rnd(2, 8);
    const n1 = nested ? rnd(2, 4) : 1, t2 = nested ? rnd(1, 20) : 0;
    const ask = nested ? pick(['duree', 'duree', 'costumes']) : 'duree';
    const sec = (v) => String(v / 10);
    const lines = ['quand le drapeau vert est cliqué', t0 ? `attendre (${sec(t0)}) secondes` : null].concat(nested
      ? [`répéter ${n1} fois`, `    répéter ${n2} fois`, '        basculer sur le costume suivant', `        attendre (${sec(t)}) secondes`, '    jouer le son [grelot]', `    attendre (${sec(t2)}) secondes`]
      : [`répéter ${n2} fois`, '    basculer sur le costume suivant', `    attendre (${sec(t)}) secondes`]);
    const loop = n1 * (n2 * t + t2), T = t0 + loop;
    const intro = `Pour faire clignoter le renne lumineux du village, le lutin exécute le script suivant :${scratch(lines)}`;
    if (ask === 'costumes') {
      return exact({
        title: 'Le renne clignotant', skill: 'Exécuter des boucles imbriquées',
        statement: `${intro}**Combien de fois le renne change-t-il de costume ?**`,
        instr: INT, answer: String(n1 * n2),
        hint1: 'Le bloc « basculer sur le costume suivant » est exécuté à chaque tour de la boucle qui le contient.',
        hint2: `La petite boucle est exécutée en entier à chacun des $${n1}$ tours de la grande boucle.`,
        solution: `$${n1} \\times ${n2} = ${n1 * n2}$.\n\nLe renne change $${n1 * n2}$ fois de costume.`,
        params: { nested, t0, n1, n2, t, t2, ask }
      });
    }
    let sol = nested
      ? `Petite boucle : $${n2} \\times ${tex(t / 10)} = ${tex(n2 * t / 10)}$ s.\n\nUn tour de la grande boucle : $${tex(n2 * t / 10)} + ${tex(t2 / 10)} = ${tex((n2 * t + t2) / 10)}$ s.\n\nGrande boucle : $${n1} \\times ${tex((n2 * t + t2) / 10)} = ${tex(loop / 10)}$ s.`
      : `Boucle : $${n2} \\times ${tex(t / 10)} = ${tex(loop / 10)}$ s.`;
    if (t0) sol += `\n\nAvec l'attente du début : $${tex(t0 / 10)} + ${tex(loop / 10)} = ${tex(T / 10)}$ s.`;
    return exact({
      title: 'Le renne clignotant', skill: "Calculer la durée d'exécution d'un script",
      statement: `${intro}**Combien de secondes l'exécution de ce script dure-t-elle ?** Seuls les blocs « attendre » prennent du temps.`,
      instr: NUM, answer: txt(T / 10),
      hint1: 'Seuls les blocs « attendre » prennent du temps : additionne toutes les attentes.',
      hint2: nested ? "Calcule d'abord la durée d'un tour de la grande boucle." : `Le bloc « attendre » placé dans la boucle est exécuté $${n2}$ fois.`,
      solution: `${sol}\n\nLe script dure $${tex(T / 10)}$ secondes.`,
      params: { nested, t0, n1, n2, t, t2, ask }
    });
  }, [['6eme', 'algo']]);

  // ===========================================================================
  // 5e
  // ===========================================================================

  // 5e nombres : valeur d'une expression littérale
  reg('c_substitution', () => {
    const form = pick(['A', 'B', 'C', 'D', 'E', 'F']);
    const a = rnd(2, 9), b = rnd(2, 9), x = rnd(2, 12), y = rnd(2, 12);
    const hasY = ['A', 'D', 'E'].indexOf(form) >= 0;
    let expr, ans, steps;
    if (form === 'A') { expr = `${a}x + ${b}y`; ans = a * x + b * y; steps = `${a} \\times ${x} + ${b} \\times ${y} = ${a * x} + ${b * y}`; }
    else if (form === 'B') { expr = `${a}(x + ${b})`; ans = a * (x + b); steps = `${a} \\times (${x} + ${b}) = ${a} \\times ${x + b}`; }
    else if (form === 'C') { expr = `x^{2} + ${a}x`; ans = x * x + a * x; steps = `${x}^{2} + ${a} \\times ${x} = ${x * x} + ${a * x}`; }
    else if (form === 'D') { expr = `${a}xy - ${b}`; ans = a * x * y - b; steps = `${a} \\times ${x} \\times ${y} - ${b} = ${a * x * y} - ${b}`; }
    else if (form === 'E') { expr = `${a}x - ${b}y`; ans = a * x - b * y; steps = `${a} \\times ${x} - ${b} \\times ${y} = ${a * x} - ${b * y}`; }
    else { expr = `${a}x^{2} - ${b}`; ans = a * x * x - b; steps = `${a} \\times ${x}^{2} - ${b} = ${a} \\times ${x * x} - ${b} = ${a * x * x} - ${b}`; }
    if (ans <= 0) return null;
    const intro = pick(["Pour ouvrir la porte de l'atelier des jouets, il faut calculer", "Le code du coffre aux cadeaux s'obtient en calculant",
      "Sur le calendrier de l'Avent, la case du jour demande de calculer", `Le lutin ${pick(LUTINS)} doit calculer`]);
    const hint1 = form === 'C' || form === 'F' ? '$x^{2}$ signifie $x \\times x$ : remplace $x$ par sa valeur.'
      : form === 'B' ? `$${a}(x + ${b})$ signifie $${a} \\times (x + ${b})$.` : form === 'D' ? `$${a}xy$ signifie $${a} \\times x \\times y$.` : `$${a}x$ signifie $${a} \\times x$ : remplace chaque lettre par sa valeur.`;
    return exact({
      title: 'Le code de la porte', skill: "Calculer la valeur d'une expression littérale",
      statement: `${intro} $E = ${expr}$ pour $x = ${x}$${hasY ? ` et $y = ${y}$` : ''}. Quelle est la valeur de $E$ ?`,
      instr: INT, answer: String(ans), hint1,
      hint2: form === 'B' ? "Calcule d'abord la parenthèse, puis la multiplication." : "Respecte les priorités : d'abord les puissances et les multiplications, puis les additions et soustractions.",
      solution: `$E = ${steps} = ${tex(ans)}$.\n\nDonc $E = ${tex(ans)}$.`,
      params: { form, a, b, x, y }
    });
  }, [['5eme', 'nombres']]);

  // 5e, 4e nombres : puissances
  reg('c_puissances', (lv) => {
    const L = pick(LUTINS);
    if (lv === '5eme') {
      const mode = pick(['deux', 'trois', 'carre']);
      if (mode === 'carre') {
        const k = rnd(6, 12);
        return exact({
          title: 'La boîte carrée', skill: "Calculer le carré d'un nombre",
          statement: `Une boîte carrée de chocolats contient $${k}$ rangées de $${k}$ chocolats, soit $${k}^{2}$ chocolats. Combien y a-t-il de chocolats dans la boîte ?`,
          instr: INT, answer: String(k * k),
          hint1: `$${k}^{2}$ signifie $${k} \\times ${k}$.`, hint2: 'Utilise tes tables de multiplication.',
          solution: `$${k}^{2} = ${k} \\times ${k} = ${k * k}$.\n\nIl y a $${k * k}$ chocolats dans la boîte.`,
          params: { mode, k }
        });
      }
      const base = mode === 'deux' ? 2 : 3, n = mode === 'deux' ? rnd(3, 10) : rnd(2, 7);
      const v = Math.pow(base, n);
      const statement = mode === 'deux'
        ? `Le premier jour, $2$ lutins connaissent la chanson de Noël ; chaque jour suivant, ce nombre double. Le jour numéro $${n}$, $2^{${n}}$ lutins connaissent la chanson. Combien cela fait-il de lutins ?`
        : `Un flocon magique se transforme chaque nuit en $3$ flocons. Au bout de $${n}$ nuits, il y a $3^{${n}}$ flocons. Combien y a-t-il de flocons ?`;
      return exact({
        title: 'Les puissances de Noël', skill: "Calculer une puissance d'un nombre",
        statement, instr: INT, answer: String(v),
        hint1: `$${base}^{${n}}$ est le produit de $${n}$ facteurs tous égaux à $${base}$.`,
        hint2: `Multiplie par $${base}$ de proche en proche.`,
        solution: `$${base}^{${n}} = ${Array(n).fill(base).join(' \\times ')} = ${tex(v)}$.\n\nCela fait $${tex(v)}$ ${mode === 'deux' ? 'lutins' : 'flocons'}.`,
        params: { mode, n }
      });
    }
    const mode = pick(['produit', 'dix', 'valeur']);
    if (mode === 'produit') {
      const a = pick([2, 3, 5, 7, -2, -3]), m = rnd(2, 9), n = rnd(2, 9);
      const pa = par(a);
      return exact({
        title: "L'ardoise du lutin", skill: "Simplifier un produit de puissances d'un même nombre",
        statement: `Le lutin ${L} écrit sur son ardoise $A = ${pa}^{${m}} \\times ${pa}^{${n}}$. Il veut écrire $A$ comme une puissance de $${pa}$. Quel est l'exposant ?`,
        instr: INT, answer: String(m + n),
        hint1: '$a^{m} \\times a^{n}$ : compte le nombre total de facteurs égaux à $a$.',
        hint2: `$${pa}^{${m}}$ contient $${m}$ facteurs égaux à $${pa}$.`,
        solution: `$A$ est le produit de $${m}$ facteurs égaux à $${pa}$, puis de $${n}$ autres : en tout $${m} + ${n} = ${m + n}$ facteurs.\n\nDonc $A = ${pa}^{${m + n}}$ et l'exposant est $${m + n}$.`,
        params: { mode, m, n }
      });
    }
    if (mode === 'dix') {
      const m = nz(-6, 9), n = nz(-6, 9), k = nz(-6, 9);
      const p = m + n - k;
      return exact({
        title: 'Les flocons en puissances de 10', skill: 'Calculer avec des puissances de 10',
        statement: `Un lutin astronome calcule $A = \\frac{10^{${m}} \\times 10^{${n}}}{10^{${k}}}$. Il écrit le résultat comme une puissance de $10$. Quel est l'exposant ?`,
        instr: INT_REL, answer: String(p),
        hint1: '$10^{m} \\times 10^{n} = 10^{m + n}$ et $\\frac{10^{m}}{10^{n}} = 10^{m - n}$.',
        hint2: "Calcule d'abord l'exposant du numérateur.",
        solution: `$10^{${m}} \\times 10^{${n}} = 10^{${m} ${pm(n)}} = 10^{${m + n}}$, puis $\\frac{10^{${m + n}}}{10^{${k}}} = 10^{${m + n} - ${par(k)}} = 10^{${p}}$.\n\nL'exposant est $${p}$.`,
        params: { mode, m, n, k }
      });
    }
    const b = pick([-2, -3, -4, -5]), n = rnd(2, b === -2 ? 7 : b === -3 ? 5 : 4);
    const v = Math.pow(b, n);
    return exact({
      title: 'Le cadenas du traîneau', skill: "Calculer une puissance d'un nombre relatif",
      statement: `Le code du cadenas du traîneau est le nombre $(${b})^{${n}}$. Quel est ce code ?`,
      instr: INT_REL, answer: String(v),
      hint1: `$(${b})^{${n}}$ est le produit de $${n}$ facteurs égaux à $${b}$.`,
      hint2: 'Le signe dépend de la parité du nombre de facteurs négatifs.',
      solution: `$(${b})^{${n}} = ${Array(n).fill(`(${b})`).join(' \\times ')} = ${tex(v)}$ : ${n % 2 ? 'un nombre impair de facteurs négatifs donne un résultat négatif' : 'un nombre pair de facteurs négatifs donne un résultat positif'}.\n\nLe code est $${tex(v)}$.`,
      params: { mode, b, n }
    });
  }, [['5eme', 'nombres'], ['4eme', 'nombres']]);

  // 5e géométrie : parallélogramme (aire, angles)
  const ANG_PARA = { B: '\\widehat{ABC}', C: '\\widehat{BCD}', D: '\\widehat{CDA}' };
  reg('c_parallelogramme', () => {
    const ask = pick(['aire', 'angle', 'angle']);
    if (ask === 'aire') {
      const b = rnd(4, 20), h = rnd(3, 14), d = h + rnd(1, 6);
      return exact({
        title: "L'étiquette du cadeau", skill: "Calculer l'aire d'un parallélogramme",
        statement: `Une étiquette cadeau a la forme d'un parallélogramme $ABCD$ tel que $AB = ${b}$ cm et $AD = ${d}$ cm. La hauteur relative au côté $[AB]$ mesure $${h}$ cm. Quelle est l'aire de l'étiquette, en cm² ?`,
        instr: INT, answer: String(b * h),
        hint1: "L'aire d'un parallélogramme est le produit d'un côté par la hauteur relative à ce côté.",
        hint2: "La longueur $AD$ n'est pas une hauteur du parallélogramme.",
        solution: `Avec la base $[AB]$ et la hauteur correspondante : $\\mathcal{A} = ${b} \\times ${h} = ${b * h}$ cm².\n\nL'aire de l'étiquette est $${b * h}$ cm².`,
        params: { ask, b, h, d }
      });
    }
    const x = rnd(35, 145);
    if (x === 90) return null;
    const which = pick(['B', 'C', 'D']);
    const W = ANG_PARA[which];
    const ans = which === 'C' ? x : 180 - x;
    return exact({
      title: "L'étiquette du cadeau", skill: "Utiliser les propriétés des angles d'un parallélogramme",
      statement: `Un lutin découpe dans du carton doré une étiquette en forme de parallélogramme $ABCD$, avec $\\widehat{DAB} = ${x}^\\circ$. Quelle est la mesure de l'angle $${W}$, en degrés ?`,
      instr: INT, answer: String(ans),
      hint1: "Dans un parallélogramme, deux angles opposés ont la même mesure.",
      hint2: "Deux angles consécutifs d'un parallélogramme sont supplémentaires : leur somme vaut $180^\\circ$.",
      solution: which === 'C'
        ? `Les angles $\\widehat{DAB}$ et $\\widehat{BCD}$ sont opposés : ils ont la même mesure.\n\n$\\widehat{BCD} = ${ans}^\\circ$.`
        : `Les angles $\\widehat{DAB}$ et $${W}$ sont consécutifs : ils sont supplémentaires.\n\n$${W} = 180^\\circ - ${x}^\\circ = ${ans}^\\circ$.`,
      params: { ask, x, which }
    });
  }, [['5eme', 'geometrie']]);

  // 5e géométrie : angles et parallélisme (enchaînement de deux propriétés)
  const REL = { alt: ['alternes-internes', true], cor: ['correspondants', true], opp: ['opposés par le sommet', false], sup: ['adjacents supplémentaires', false] };
  const CTX_PARA = [['Deux guirlandes rectilignes', 'sont tendues au-dessus de la rue du marché', 'un câble rectiligne'], ['Les deux rails de la piste de luge', 'sont rectilignes', 'une planche droite'],
    ['Les deux patins du traîneau', 'sont rectilignes', 'une barre de bois droite']];
  reg('c_angles_paralleles', () => {
    const keys = Object.keys(REL);
    const r1 = pick(keys), r2 = pick(keys);
    if (!REL[r1][1] && !REL[r2][1]) return null;
    const x = rnd(25, 155);
    if (x === 90) return null;
    const v = r1 === 'sup' ? 180 - x : x, w = r2 === 'sup' ? 180 - v : v;
    const [c1, c2, c3] = pick(CTX_PARA);
    const step = (r, F, T, vf, vt) => r === 'sup'
      ? `Les angles $${F}$ et $${T}$ sont adjacents supplémentaires : $${T} = 180^\\circ - ${vf}^\\circ = ${vt}^\\circ$.`
      : r === 'opp' ? `Les angles $${F}$ et $${T}$ sont opposés par le sommet : ils ont la même mesure, donc $${T} = ${vt}^\\circ$.`
        : `Les droites $(d_1)$ et $(d_2)$ sont parallèles et les angles $${F}$ et $${T}$ sont ${REL[r][0]} : ils ont la même mesure, donc $${T} = ${vt}^\\circ$.`;
    return exact({
      title: 'Les angles du marché', skill: 'Utiliser les angles formés par deux parallèles et une sécante',
      statement: `${c1} $(d_1)$ et $(d_2)$, parallèles, ${c2} ; ${c3} $(s)$ les coupe toutes les deux. On considère trois angles $\\widehat{u}$, $\\widehat{v}$ et $\\widehat{w}$ formés par ces droites : $\\widehat{u}$ et $\\widehat{v}$ sont ${REL[r1][0]}, et $\\widehat{v}$ et $\\widehat{w}$ sont ${REL[r2][0]}. On sait que $\\widehat{u} = ${x}^\\circ$. Quelle est la mesure de $\\widehat{w}$, en degrés ?`,
      instr: INT, answer: String(w),
      hint1: 'Si deux droites parallèles sont coupées par une sécante, les angles alternes-internes ont la même mesure, de même que les angles correspondants.',
      hint2: 'Deux angles opposés par le sommet ont la même mesure ; deux angles adjacents supplémentaires ont pour somme $180^\\circ$.',
      solution: `${step(r1, '\\widehat{u}', '\\widehat{v}', x, v)}\n\n${step(r2, '\\widehat{v}', '\\widehat{w}', v, w)}\n\nL'angle $\\widehat{w}$ mesure $${w}^\\circ$.`,
      params: { x, r1, r2 }
    });
  }, [['5eme', 'geometrie']]);

  // 5e fonctions : fréquences
  const CTX_FREQ = [
    ["Au chalet des boissons du marché de Noël, on a noté la boisson choisie par chaque client pendant une soirée", 'Boisson', 'la boisson', ['chocolat chaud', 'jus de pomme chaud', 'thé à la cannelle', 'lait à la vanille', "jus d'orange"]],
    ['Les élèves d’un collège ont voté pour leur décoration de Noël préférée', 'Décoration', 'la décoration', ['boules', 'guirlandes', 'étoiles', 'bougies', 'flocons en papier']]
  ];
  reg('c_frequence', () => {
    const [intro, head, la, all] = pick(CTX_FREQ);
    const k = rnd(3, 4);
    const cats = shuffle(all).slice(0, k);
    const N = pick([20, 25, 40, 50, 80, 100, 125, 200, 250]);
    const cuts = [];
    while (cuts.length < k - 1) { const c = rnd(1, N - 1); if (cuts.indexOf(c) < 0) cuts.push(c); }
    cuts.sort((a, b) => a - b);
    const effs = cuts.map((c, i) => c - (i ? cuts[i - 1] : 0)).concat([N - cuts[k - 2]]);
    const i = rnd(0, k - 1), e = effs[i];
    const ask = pick(['pourcent', 'decimale']);
    const f = e / N, pc = 100 * e / N;
    const table = `| ${head} | ${cats.join(' | ')} |\n| --- | ${cats.map(() => '---').join(' | ')} |\n| Effectif | ${effs.join(' | ')} |`;
    return exact({
      title: 'Les préférences de Noël', skill: 'Calculer une fréquence',
      statement: `${intro} :\n\n${table}\n\n` + (ask === 'pourcent' ? `Quelle est la fréquence de ${la} « ${cats[i]} », exprimée en pourcentage ?` : `Quelle est la fréquence de ${la} « ${cats[i]} » ? Donner son écriture décimale.`),
      instr: NUM, answer: txt(ask === 'pourcent' ? pc : f),
      hint1: 'Fréquence = effectif de la valeur ÷ effectif total.',
      hint2: ask === 'pourcent' ? "Commence par calculer l'effectif total ; pour exprimer la fréquence en pourcentage, multiplie-la par $100$." : "Commence par calculer l'effectif total.",
      solution: `Effectif total : $${effs.join(' + ')} = ${N}$.\n\nFréquence : $\\frac{${e}}{${N}} = ${tex(f)}$` + (ask === 'pourcent' ? `, soit $${tex(f)} \\times 100 = ${tex(pc)}$ %` : '')
        + `.\n\nLa fréquence est ${ask === 'pourcent' ? `$${tex(pc)}$ %` : `$${tex(f)}$`}.`,
      params: { ask, effs, i }
    });
  }, [['5eme', 'fonctions']]);

  // 5e, 4e fonctions : partage selon un ratio
  const OBJ_RATIO = ['papillotes', 'marrons chauds', 'chocolats', 'biscuits à la cannelle'];
  reg('c_ratio', (lv) => {
    const mode = lv === '4eme' ? pick(['part', 'part3', 'total', 'autre']) : 'part';
    if (mode === 'total' || mode === 'autre') {
      const a = rnd(1, 7), b = rnd(1, 7), m = rnd(3, 15);
      if (a === b || gcd(a, b) !== 1) return null;
      const known = b * m, ans = mode === 'total' ? (a + b) * m : a * m;
      return exact({
        title: "Lutins et lutines de l'atelier", skill: 'Utiliser un ratio',
        statement: `Dans l'atelier du Père Noël, le nombre de lutins et le nombre de lutines sont dans le ratio $${a} : ${b}$. Il y a $${known}$ lutines. ${mode === 'total' ? 'Combien y a-t-il de lutins et de lutines en tout ?' : 'Combien y a-t-il de lutins ?'}`,
        instr: INT, answer: String(ans),
        hint1: `Le ratio $${a} : ${b}$ signifie que pour $${a}$ part${a > 1 ? 's' : ''} de lutins, il y a $${b}$ part${b > 1 ? 's' : ''} de lutines, toutes les parts étant égales.`,
        hint2: `Les $${known}$ lutines correspondent à $${b}$ part${b > 1 ? 's' : ''} : calcule la valeur d'une part.`,
        solution: `Une part : $${known} \\div ${b} = ${m}$.\n\n` + (mode === 'total' ? `Nombre total de parts : $${a} + ${b} = ${a + b}$.\n\nEn tout : $${a + b} \\times ${m} = ${ans}$.\n\nIl y a $${ans}$ lutins et lutines.`
          : `Lutins : $${a} \\times ${m} = ${ans}$.\n\nIl y a $${ans}$ lutins.`),
        params: { mode, parts: [a, b], known }
      });
    }
    const three = mode === 'part3';
    const parts = three ? [rnd(1, 6), rnd(1, 6), rnd(1, 6)] : [rnd(1, 7), rnd(1, 7)];
    if (parts[0] === parts[1] || (three && (parts[2] === parts[0] || parts[2] === parts[1]))) return null;
    const S = parts.reduce((s, v) => s + v, 0), m = rnd(3, 15), N = S * m;
    const names = shuffle(ENFANTS).slice(0, parts.length);
    const i = rnd(0, parts.length - 1);
    const obj = pick(OBJ_RATIO);
    const who = names.slice(0, -1).join(', ') + ' et ' + names[names.length - 1];
    const ans = parts[i] * m;
    return exact({
      title: 'Le partage des friandises', skill: 'Partager une quantité selon un ratio',
      statement: `${who} se partagent $${N}$ ${obj} selon le ratio $${parts.join(' : ')}$` + (three ? '' : ` (${names[0]} reçoit $${parts[0]}$ part${parts[0] > 1 ? 's' : ''} quand ${names[1]} en reçoit $${parts[1]}$)`) + `. Combien de ${obj} reçoit ${names[i]} ?`,
      instr: INT, answer: String(ans),
      hint1: `Le ratio $${parts.join(' : ')}$ partage la quantité en $${parts.join(' + ')}$ parts égales.`,
      hint2: "Calcule d'abord la valeur d'une part.",
      solution: `Nombre de parts : $${parts.join(' + ')} = ${S}$.\n\nUne part : $${N} \\div ${S} = ${m}$.\n\n${names[i]} reçoit $${parts[i]} \\times ${m} = ${ans}$ ${obj}.`,
      params: { mode, parts, N, i }
    });
  }, [['5eme', 'fonctions'], ['4eme', 'fonctions']]);

  // 5e, 4e algo : boucle « répéter jusqu'à ce que »
  const JUSQUA = {
    add: { V: 'neige', C: 'nuits', intro: "Pour prévoir la hauteur de neige sur le toit de l'atelier (en cm), un lutin a écrit le script suivant :", rel: 'dépasse' },
    mul: { V: 'lutins', C: 'jours', intro: 'Pour savoir en combien de jours la chanson de Noël sera connue de tout le village, un lutin a écrit le script suivant :', rel: 'dépasse' },
    sub: { V: 'glace', C: 'heures', intro: "Pour prévoir la fonte de la glace d'un étang (épaisseur en mm), un lutin a écrit le script suivant :", rel: 'devient inférieure à' }
  };
  reg('c_repeter_jusqua', (lv) => {
    const op = lv === '4eme' ? pick(['add', 'mul', 'sub']) : 'add';
    let v0, d = 0, q = 0, S;
    if (op === 'add') { v0 = rnd(0, 20); d = rnd(3, 12); S = rnd(v0 + 15, v0 + 110); }
    else if (op === 'mul') { v0 = rnd(1, 5); q = pick([2, 3]); S = pick([100, 200, 500, 1000, 2000]); }
    else { v0 = rnd(30, 90); d = rnd(2, 9); S = rnd(3, v0 - 10); }
    const stop = (v) => op === 'sub' ? v < S : v > S;
    let v = v0, n = 0;
    const chain = [v0];
    while (!stop(v) && n < 50) { v = op === 'add' ? v + d : op === 'mul' ? v * q : v - d; n++; chain.push(v); }
    if (n < 2 || n > 15) return null;
    const J = JUSQUA[op];
    const ask = pick(['compteur', 'valeur']);
    const ans = ask === 'compteur' ? n : v;
    const lines = ['quand le drapeau vert est cliqué', `mettre [${J.V}] à (${v0})`, `mettre [${J.C}] à (0)`, `répéter jusqu'à ce que (${J.V} ${op === 'sub' ? '<' : '>'} ${S})`,
      op === 'add' ? `    ajouter (${d}) à [${J.V}]` : op === 'mul' ? `    mettre [${J.V}] à (${J.V} * ${q})` : `    ajouter (-${d}) à [${J.V}]`, `    ajouter (1) à [${J.C}]`, `dire (${ask === 'compteur' ? J.C : J.V})`];
    return exact({
      title: 'Jusqu’à ce que…', skill: 'Exécuter une boucle « répéter jusqu’à ce que »',
      statement: `${J.intro}${scratch(lines)}**Quel nombre le lutin dit-il à la fin ?**`,
      instr: INT, answer: String(ans),
      hint1: "La boucle « répéter jusqu'à ce que » s'arrête dès que la condition est vraie ; la condition est testée avant chaque tour.",
      hint2: `Note les valeurs des variables « ${J.V} » et « ${J.C} » après chaque tour de boucle.`,
      solution: `Valeurs successives de « ${J.V} » : $${chain.map((c) => tex(c)).join(' \\to ')}$.\n\nLa variable « ${J.V} » ${J.rel} $${tex(S)}$ pour la première fois quand elle vaut $${tex(v)}$, après $${n}$ tours de boucle : « ${J.C} » vaut alors $${n}$.\n\nLe lutin dit $${tex(ans)}$.`,
      params: { op, v0, d, q, S, ask }
    });
  }, [['5eme', 'algo'], ['4eme', 'algo']]);

  // ===========================================================================
  // 4e
  // ===========================================================================

  // 4e nombres : multiplication et division de fractions
  const rawFrac = (n, d) => { if (d < 0) { n = -n; d = -d; } return `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`; };
  const TASSES = [[1, 4], [1, 5], [1, 8], [1, 10], [3, 10], [2, 5], [3, 8], [1, 6], [1, 3]];
  reg('c_produit_fractions', () => {
    const mode = pick(['fraction_de', 'tasses', 'calcul', 'calcul']);
    if (mode === 'fraction_de') {
      const b = rnd(2, 9), d = rnd(2, 9), a = rnd(1, b - 1), c = rnd(1, d - 1);
      if (gcd(a, b) !== 1 || gcd(c, d) !== 1) return null;
      const N = a * c, D = b * d;
      return exact({
        title: 'Les jouets en bois', skill: "Prendre une fraction d'une fraction",
        statement: `Sous le sapin, les $\\frac{${a}}{${b}}$ des cadeaux sont des jouets ; parmi ces jouets, les $\\frac{${c}}{${d}}$ sont en bois. Quelle fraction de l'ensemble des cadeaux représentent les jouets en bois ?`,
        instr: FRAC, answer: fracTxt(N, D),
        hint1: "Prendre une fraction d'une fraction revient à multiplier ces deux fractions.",
        hint2: 'Pour multiplier deux fractions, on multiplie les numérateurs entre eux et les dénominateurs entre eux, puis on simplifie.',
        solution: `On prend les $\\frac{${c}}{${d}}$ des $\\frac{${a}}{${b}}$ : $\\frac{${c}}{${d}} \\times \\frac{${a}}{${b}} = \\frac{${c} \\times ${a}}{${d} \\times ${b}} = \\frac{${N}}{${D}}$`
          + (gcd(N, D) > 1 ? ` $= ${fracTex(N, D)}$` : '') + `.\n\nLes jouets en bois représentent $${fracTex(N, D)}$ des cadeaux.`,
        params: { mode, a, b, c, d }
      });
    }
    if (mode === 'tasses') {
      const [c, d] = pick(TASSES), n = rnd(3, 12);
      const g = gcd(n * c, d), p = n * c / g, q = d / g;
      if (q === 1) return null;
      return exact({
        title: 'Les tasses de chocolat chaud', skill: 'Diviser par une fraction',
        statement: `Une marmite contient $\\frac{${p}}{${q}}$ L de chocolat chaud. Un lutin remplit des tasses de $\\frac{${c}}{${d}}$ L chacune. Combien de tasses peut-il remplir ?`,
        instr: INT, answer: String(n),
        hint1: 'Diviser par une fraction non nulle revient à multiplier par son inverse.',
        hint2: `L'inverse de $\\frac{${c}}{${d}}$ est $\\frac{${d}}{${c}}$.`,
        solution: `$\\frac{${p}}{${q}} \\div \\frac{${c}}{${d}} = \\frac{${p}}{${q}} \\times \\frac{${d}}{${c}} = \\frac{${p * d}}{${q * c}} = ${n}$.\n\nIl peut remplir $${n}$ tasses.`,
        params: { mode, p, q, c, d }
      });
    }
    const op = pick(['×', '÷']);
    const p1 = nz(-9, 9), q1 = rnd(2, 9), p2 = nz(-9, 9), q2 = rnd(2, 9);
    if (gcd(p1, q1) !== 1 || gcd(p2, q2) !== 1) return null;
    const T2 = p2 < 0 ? `\\left(${fracTex(p2, q2)}\\right)` : fracTex(p2, q2);
    let N, D, sol;
    if (op === '×') { N = p1 * p2; D = q1 * q2; sol = `$A = ${rawFrac(N, D)}$`; }
    else {
      N = p1 * q2; D = q1 * p2;
      const inv = fracTex(q2, p2);
      sol = `Diviser par $${T2}$ revient à multiplier par son inverse $${inv}$.\n\n$A = ${fracTex(p1, q1)} \\times ${p2 < 0 ? `\\left(${inv}\\right)` : inv} = ${rawFrac(N, D)}$`;
    }
    if (gcd(N, D) > 1) sol += ` $= ${fracTex(N, D)}$`;
    return exact({
      title: 'Le code du coffre', skill: op === '×' ? 'Multiplier des fractions' : 'Diviser des fractions',
      statement: `Le code du coffre aux cadeaux est la valeur de $A = ${fracTex(p1, q1)} ${op === '×' ? '\\times' : '\\div'} ${T2}$. Calculer $A$.`,
      instr: FRAC, answer: fracTxt(N, D),
      hint1: op === '×' ? 'Pour multiplier deux fractions, on multiplie les numérateurs entre eux et les dénominateurs entre eux.' : 'Diviser par une fraction non nulle revient à multiplier par son inverse.',
      hint2: "Détermine d'abord le signe du résultat avec la règle des signes, puis simplifie la fraction obtenue.",
      solution: `${sol}.\n\nDonc $A = ${fracTex(N, D)}$.`,
      params: { mode, op, p1, q1, p2, q2 }
    });
  }, [['4eme', 'nombres']]);

  // 4e géométrie : réciproque / contraposée de Pythagore (QCM)
  const TRIP = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25]];
  const CTX_PYTH = ['Pour fabriquer un traîneau miniature, un lutin découpe un triangle $ABC$ dans du bois', 'Un lutin dessine sur une carte de vœux un sapin stylisé en forme de triangle $ABC$',
    "Le toit d'un chalet du marché a la forme d'un triangle $ABC$"];
  reg('c_reciproque_pyth', () => {
    const t = pick(TRIP);
    const k10 = t[2] === 25 ? pick([5, 10]) : pick([5, 10, 15, 20, 25, 30]);
    const T = t.map((v) => v * k10);
    const right = Math.random() < 0.55;
    if (!right) { const j = rnd(0, 2); T[j] += pick([-10, 10, -5, 5]); }
    const s = T.slice().sort((a, b) => a - b);
    if (s[0] + s[1] <= s[2]) return null;
    const isRight = s[0] * s[0] + s[1] * s[1] === s[2] * s[2];
    if (isRight !== right) return null;
    const sh = shuffle(T);
    const side = { AB: sh[0], AC: sh[1], BC: sh[2] };
    const names = ['AB', 'AC', 'BC'];
    const Ln = names.reduce((m, n) => side[n] > side[m] ? n : m, 'AB');
    if (names.filter((n) => side[n] === side[Ln]).length > 1) return null;
    const [o1, o2] = names.filter((n) => n !== Ln);
    const V = { BC: 'A', AC: 'B', AB: 'C' }[Ln];
    const correct = right ? `Rectangle en $${V}$` : 'Non rectangle';
    const opts = ['Rectangle en $A$', 'Rectangle en $B$', 'Rectangle en $C$', 'Non rectangle'];
    const cm = (v) => tex(v / 10);
    const sq = (v) => (v % 10 ? `(${cm(v)})` : cm(v)) + '^{2}';
    const L2 = side[Ln] * side[Ln], S2 = side[o1] * side[o1] + side[o2] * side[o2];
    return mcq({
      title: 'Le triangle est-il rectangle ?', skill: 'Utiliser la réciproque ou la contraposée du théorème de Pythagore',
      statement: `${pick(CTX_PYTH)}, avec $AB = ${cm(side.AB)}$ cm, $AC = ${cm(side.AC)}$ cm et $BC = ${cm(side.BC)}$ cm. Ce triangle est-il rectangle ?`,
      correct, distractors: opts.filter((o) => o !== correct),
      hint1: "Repère le plus grand côté : c'est le seul qui pourrait être l'hypoténuse.",
      hint2: 'Compare le carré du plus grand côté à la somme des carrés des deux autres côtés.',
      solution: `Le plus grand côté est $[${Ln}]$.\n\n$${Ln}^{2} = ${sq(side[Ln])} = ${tex(L2 / 100)}$ et $${o1}^{2} + ${o2}^{2} = ${sq(side[o1])} + ${sq(side[o2])} = ${tex(side[o1] * side[o1] / 100)} + ${tex(side[o2] * side[o2] / 100)} = ${tex(S2 / 100)}$.\n\n`
        + (right ? `Les deux résultats sont égaux : d'après la réciproque du théorème de Pythagore, le triangle $ABC$ est rectangle en $${V}$.`
          : "Les deux résultats sont différents : d'après la contraposée du théorème de Pythagore, le triangle $ABC$ n'est pas rectangle.") + `\n\nRéponse : ${correct}.`,
      params: { AB: side.AB / 10, AC: side.AC / 10, BC: side.BC / 10 }
    });
  }, [['4eme', 'geometrie']], 1);

  // 4e géométrie : théorème de Thalès dans les triangles emboîtés
  const CTX_THALES = ['La charpente du chalet forme un triangle $ABC$', "Un sapin en bois a la forme d'un triangle $ABC$", "Le panneau de l'atelier est un triangle $ABC$"];
  reg('c_thales_emboites', () => {
    const ask = pick(['MN', 'AN', 'AB']);
    const AB = rnd(5, 16), AM = rnd(2, AB - 2), X = rnd(4, 20);
    if ((AM * X * 100) % AB !== 0) return null;
    const Y = AM * X / AB;
    let data, q, ans, sol;
    const intro = `${pick(CTX_THALES)} ; une barre $[MN]$, avec $M$ sur le segment $[AB]$ et $N$ sur le segment $[AC]$, est parallèle à $(BC)$.`;
    if (ask === 'MN') {
      data = `$AM = ${AM}$ cm, $AB = ${AB}$ cm et $BC = ${X}$ cm`; q = 'Quelle est la longueur $MN$, en cm ?'; ans = Y;
      sol = `D'après le théorème de Thalès dans le triangle $ABC$ : $\\frac{AM}{AB} = \\frac{MN}{BC}$, soit $\\frac{${AM}}{${AB}} = \\frac{MN}{${X}}$.\n\n$MN = \\frac{${AM} \\times ${X}}{${AB}} = ${tex(Y)}$.\n\nLa barre $[MN]$ mesure $${tex(Y)}$ cm.`;
    } else if (ask === 'AN') {
      data = `$AM = ${AM}$ cm, $AB = ${AB}$ cm et $AC = ${X}$ cm`; q = 'Quelle est la longueur $AN$, en cm ?'; ans = Y;
      sol = `D'après le théorème de Thalès dans le triangle $ABC$ : $\\frac{AM}{AB} = \\frac{AN}{AC}$, soit $\\frac{${AM}}{${AB}} = \\frac{AN}{${X}}$.\n\n$AN = \\frac{${AM} \\times ${X}}{${AB}} = ${tex(Y)}$.\n\nLe segment $[AN]$ mesure $${tex(Y)}$ cm.`;
    } else {
      data = `$AM = ${AM}$ cm, $AN = ${tex(Y)}$ cm et $AC = ${X}$ cm`; q = 'Quelle est la longueur $AB$, en cm ?'; ans = AB;
      sol = `D'après le théorème de Thalès dans le triangle $ABC$ : $\\frac{AM}{AB} = \\frac{AN}{AC}$, soit $\\frac{${AM}}{AB} = \\frac{${tex(Y)}}{${X}}$.\n\n$AB = \\frac{${AM} \\times ${X}}{${tex(Y)}} = ${AB}$.\n\nLe côté $[AB]$ mesure $${AB}$ cm.`;
    }
    return exact({
      title: 'La barre parallèle', skill: 'Utiliser le théorème de Thalès dans des triangles emboîtés',
      statement: `${intro} On sait que ${data}. ${q}`,
      instr: NUM, answer: txt(ans),
      hint1: 'Les droites $(MN)$ et $(BC)$ sont parallèles, avec $M$ sur $[AB]$ et $N$ sur $[AC]$ : c’est une configuration de Thalès.',
      hint2: '$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$.',
      solution: sol,
      params: ask === 'AB' ? { ask, AM, AN: Y, AC: X } : { ask, AM, AB, X }
    });
  }, [['4eme', 'geometrie']]);

  // 4e géométrie : droite des milieux, cercle circonscrit au triangle rectangle
  reg('c_droite_milieux', () => {
    const ask = pick(['IJ', 'BC', 'AJ', 'rayon']);
    const deco = pick(['Un lutin fabrique une décoration triangulaire $ABC$ en bois.', "Sur la vitrine du marché, une étoile est formée d'un triangle $ABC$.", 'Le fronton du chalet est un triangle $ABC$.']);
    if (ask === 'rayon') {
      const t = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]]), k = rnd(1, 3);
      const AB = t[0] * k, AC = t[1] * k, BC = t[2] * k;
      return exact({
        title: 'Le cercle de la guirlande', skill: 'Utiliser le cercle circonscrit à un triangle rectangle',
        statement: `Le triangle $ABC$ est rectangle en $A$, avec $AB = ${AB}$ cm et $AC = ${AC}$ cm. Un lutin veut poser une guirlande sur le cercle circonscrit à ce triangle. Quel est le rayon de ce cercle, en cm ?`,
        instr: NUM, answer: txt(BC / 2),
        hint1: "Le cercle circonscrit à un triangle rectangle a pour diamètre l'hypoténuse.",
        hint2: "Calcule d'abord $BC$ avec le théorème de Pythagore.",
        solution: `D'après le théorème de Pythagore : $BC^{2} = AB^{2} + AC^{2} = ${AB}^{2} + ${AC}^{2} = ${AB * AB} + ${AC * AC} = ${BC * BC}$, donc $BC = ${BC}$ cm.\n\nLe cercle circonscrit a pour diamètre l'hypoténuse $[BC]$ : son rayon est $\\frac{${BC}}{2} = ${tex(BC / 2)}$ cm.\n\nLe rayon du cercle est $${tex(BC / 2)}$ cm.`,
        params: { ask, AB, AC }
      });
    }
    const v = rnd(30, 200) / 10;
    if (ask === 'AJ') {
      return exact({
        title: 'La baguette dorée', skill: 'Utiliser le théorème de la droite des milieux',
        statement: `${deco} Le point $I$ est le milieu de $[AB]$ ; la parallèle à $(BC)$ passant par $I$ coupe $[AC]$ en $J$. On sait que $AC = ${tex(v)}$ cm. Quelle est la longueur $AJ$, en cm ?`,
        instr: NUM, answer: txt(v / 2),
        hint1: "Une droite qui passe par le milieu d'un côté d'un triangle et qui est parallèle à un deuxième côté coupe le troisième côté en son milieu.",
        hint2: 'Le point $J$ est donc le milieu de $[AC]$.',
        solution: `La droite $(IJ)$ passe par le milieu $I$ de $[AB]$ et est parallèle à $(BC)$ : elle coupe $[AC]$ en son milieu, donc $J$ est le milieu de $[AC]$.\n\n$AJ = \\frac{${tex(v)}}{2} = ${tex(v / 2)}$.\n\nLa longueur $AJ$ est $${tex(v / 2)}$ cm.`,
        params: { ask, v }
      });
    }
    const IJ = ask === 'IJ';
    const ans = IJ ? v / 2 : 2 * v;
    return exact({
      title: 'La baguette dorée', skill: 'Utiliser le théorème de la droite des milieux',
      statement: `${deco} Une baguette dorée $[IJ]$ relie le milieu $I$ de $[AB]$ et le milieu $J$ de $[AC]$. On sait que ${IJ ? `$BC = ${tex(v)}$ cm. Quelle est la longueur de la baguette $[IJ]$, en cm ?` : `la baguette $[IJ]$ mesure $${tex(v)}$ cm. Quelle est la longueur $BC$, en cm ?`}`,
      instr: NUM, answer: txt(ans),
      hint1: "Le segment qui joint les milieux de deux côtés d'un triangle est parallèle au troisième côté.",
      hint2: 'Sa longueur est la moitié de celle du troisième côté.',
      solution: `Dans le triangle $ABC$, $I$ et $J$ sont les milieux de $[AB]$ et $[AC]$ : d'après le théorème de la droite des milieux, $IJ = \\frac{BC}{2}$.\n\n`
        + (IJ ? `$IJ = \\frac{${tex(v)}}{2} = ${tex(ans)}$.\n\nLa baguette mesure $${tex(ans)}$ cm.` : `$BC = 2 \\times ${tex(v)} = ${tex(ans)}$.\n\nLe côté $[BC]$ mesure $${tex(ans)}$ cm.`),
      params: { ask, v }
    });
  }, [['4eme', 'geometrie']]);

  // 4e, 3e fonctions : expériences à deux épreuves
  reg('c_proba_deux_epreuves', (lv) => {
    const mode = pick(lv === '3eme' ? ['roue2', 'remise', 'mixte', 'sans_remise', 'sans_remise'] : ['roue2', 'remise', 'mixte']);
    const arbre = "On peut représenter l'expérience par un arbre ; la probabilité d'un chemin est le produit des probabilités portées par ses branches.";
    const fin = (n, d) => (gcd(n, d) > 1 ? ` $= ${fracTex(n, d)}$` : '') + `.\n\nLa probabilité est $${fracTex(n, d)}$.`;
    if (mode === 'roue2') {
      const n = rnd(4, 10), k = rnd(1, n - 1);
      return exact({
        title: 'La roue du marché', skill: 'Calculer une probabilité dans une expérience à deux épreuves',
        statement: `Au stand du marché de Noël, une roue est partagée en $${n}$ secteurs identiques, dont $${k}$ font gagner un sucre d'orge. On fait tourner la roue deux fois de suite. Quelle est la probabilité de gagner les deux fois ?`,
        instr: FRAC, answer: fracTxt(k * k, n * n), hint1: arbre,
        hint2: 'Les deux lancers sont indépendants : multiplie les probabilités le long du chemin « gagné, puis gagné ».',
        solution: `À chaque lancer, la probabilité de gagner est $\\frac{${k}}{${n}}$.\n\n$P = \\frac{${k}}{${n}} \\times \\frac{${k}}{${n}} = \\frac{${k * k}}{${n * n}}$` + fin(k * k, n * n),
        params: { mode, n, k }
      });
    }
    if (mode === 'mixte') {
      const s = rnd(2, 6), f = 7 - s;
      return exact({
        title: 'Pile et dé', skill: 'Calculer une probabilité dans une expérience à deux épreuves',
        statement: `On lance une pièce équilibrée, puis un dé équilibré à six faces. On gagne un sucre d'orge si la pièce tombe sur pile et si le dé donne un nombre supérieur ou égal à $${s}$. Quelle est la probabilité de gagner un sucre d'orge ?`,
        instr: FRAC, answer: fracTxt(f, 12), hint1: arbre,
        hint2: `Compte les faces du dé supérieures ou égales à $${s}$.`,
        solution: `La pièce tombe sur pile avec la probabilité $\\frac{1}{2}$ ; le dé donne un nombre supérieur ou égal à $${s}$ dans $${f}$ cas sur $6$.\n\n$P = \\frac{1}{2} \\times \\frac{${f}}{6} = \\frac{${f}}{12}$` + fin(f, 12),
        params: { mode, s }
      });
    }
    const r = rnd(2, 8), v = rnd(2, 8), N = r + v;
    const obj = pick([['boules', 'rouges', 'vertes', 'une boule', 'la'], ['papillotes', 'au chocolat noir', 'au chocolat blanc', 'une papillote', 'la']]);
    const sub = mode === 'remise' ? pick(['deux', 'meme']) : 'deux';
    const desc = `Dans un sac, il y a $${r}$ ${obj[0]} ${obj[1]} et $${v}$ ${obj[0]} ${obj[2]}. On tire ${obj[3]} au hasard, on note sa couleur, ` + (mode === 'remise' ? `on ${obj[4]} remet dans le sac, puis on tire une seconde fois.` : `puis, sans ${obj[4]} remettre, on en tire une seconde.`);
    const q = sub === 'deux' ? `Quelle est la probabilité d'obtenir deux ${obj[0]} ${obj[1]} ?` : `Quelle est la probabilité d'obtenir deux ${obj[0]} de la même couleur ?`;
    let num, den, sol;
    if (mode === 'sans_remise') {
      num = r * (r - 1); den = N * (N - 1);
      sol = `Au premier tirage, la probabilité est $\\frac{${r}}{${N}}$. Il reste alors $${N - 1}$ ${obj[0]}, dont $${r - 1}$ ${obj[1]} : la probabilité au second tirage est $\\frac{${r - 1}}{${N - 1}}$.\n\n$P = \\frac{${r}}{${N}} \\times \\frac{${r - 1}}{${N - 1}} = \\frac{${num}}{${den}}$`;
    } else if (sub === 'deux') {
      num = r * r; den = N * N;
      sol = `Le contenu du sac est le même aux deux tirages : la probabilité est $\\frac{${r}}{${N}}$ à chaque fois.\n\n$P = \\frac{${r}}{${N}} \\times \\frac{${r}}{${N}} = \\frac{${num}}{${den}}$`;
    } else {
      num = r * r + v * v; den = N * N;
      sol = `Deux chemins conviennent : deux fois ${obj[1]}, ou deux fois ${obj[2]}.\n\n$P = \\frac{${r}}{${N}} \\times \\frac{${r}}{${N}} + \\frac{${v}}{${N}} \\times \\frac{${v}}{${N}} = \\frac{${r * r}}{${den}} + \\frac{${v * v}}{${den}} = \\frac{${num}}{${den}}$`;
    }
    return exact({
      title: 'Le sac de friandises', skill: 'Calculer une probabilité dans une expérience à deux épreuves',
      statement: `${desc} ${q}`,
      instr: FRAC, answer: fracTxt(num, den), hint1: arbre,
      hint2: mode === 'sans_remise' ? "Au second tirage, il y a un objet de moins dans le sac." : sub === 'meme' ? 'Additionne les probabilités des chemins qui conviennent.' : 'Le contenu du sac ne change pas entre les deux tirages.',
      solution: sol + fin(num, den),
      params: { mode, sub, r, v }
    });
  }, [['4eme', 'fonctions'], ['3eme', 'fonctions']]);

  // 4e fonctions : vitesse moyenne (grandeur quotient)
  const fmtT = (t) => t < 60 ? `$${t}$ minutes` : `$${Math.floor(t / 60)}$ h` + (t % 60 ? ` $${t % 60}$ min` : '');
  reg('c_vitesse', () => {
    const ask = pick(['v', 'd', 'duree', 'conv']);
    if (ask === 'conv') {
      const j = rnd(1, 10), v = 18 * j;
      return exact({
        title: 'Le traîneau supersonique', skill: 'Convertir une vitesse',
        statement: `Lancé à pleine vitesse, le traîneau du Père Noël file à $${v}$ km/h. Quelle est sa vitesse en m/s ?`,
        instr: INT, answer: String(5 * j),
        hint1: '$1$ km correspond à $1\\,000$ m et $1$ h à $3\\,600$ s.',
        hint2: 'Une vitesse de $1$ m/s correspond à $3{,}6$ km/h.',
        solution: `$${v}$ km/h correspond à $${tex(v * 1000)}$ m parcourus en $3\\,600$ s.\n\n$\\frac{${tex(v * 1000)}}{3\\,600} = ${5 * j}$.\n\nLa vitesse est $${5 * j}$ m/s.`,
        params: { ask, v }
      });
    }
    const v = ask === 'duree' ? rnd(15, 60) : rnd(10, 90);
    const t = ask === 'duree' ? rnd(2, 24) * 5 : pick([10, 12, 15, 20, 24, 30, 36, 40, 45, 48, 50, 75, 90]);
    if ((v * t) % 6 !== 0) return null;
    const d = v * t / 60;
    const R = pick(RENNES);
    if (ask === 'v') {
      return exact({
        title: 'La tournée du traîneau', skill: 'Calculer une vitesse moyenne',
        statement: `Le traîneau du Père Noël parcourt $${tex(d)}$ km en ${fmtT(t)} à vitesse constante. Quelle est sa vitesse moyenne, en km/h ?`,
        instr: INT, answer: String(v),
        hint1: 'La vitesse moyenne en km/h est la distance parcourue en une heure.',
        hint2: 'La distance parcourue est proportionnelle à la durée, et une heure compte $60$ minutes.',
        solution: `En $${t}$ min, le traîneau parcourt $${tex(d)}$ km. En $60$ min, il parcourt $${tex(d)} \\times \\frac{60}{${t}} = ${v}$ km.\n\nSa vitesse moyenne est $${v}$ km/h.`,
        params: { ask, d, t }
      });
    }
    if (ask === 'd') {
      return exact({
        title: 'Le galop du renne', skill: 'Calculer une distance à partir d’une vitesse',
        statement: `Le renne ${R} galope à la vitesse moyenne de $${v}$ km/h pendant ${fmtT(t)}. Quelle distance parcourt-il, en km ?`,
        instr: NUM, answer: txt(d),
        hint1: '$d = v \\times t$, avec $t$ en heures.',
        hint2: `$${t}$ min correspondent à $\\frac{${t}}{60}$ h.`,
        solution: `$${t}$ min correspondent à $\\frac{${t}}{60}$ h.\n\n$d = ${v} \\times \\frac{${t}}{60} = ${tex(d)}$ km.\n\nIl parcourt $${tex(d)}$ km.`,
        params: { ask, v, t }
      });
    }
    return exact({
      title: 'La descente en luge', skill: 'Calculer une durée à partir d’une vitesse',
      statement: `Une luge descend une piste de $${tex(d)}$ km à la vitesse moyenne de $${v}$ km/h. Combien de minutes dure la descente ?`,
      instr: INT, answer: String(t),
      hint1: '$t = \\frac{d}{v}$ donne la durée en heures.',
      hint2: 'Pour convertir des heures en minutes, multiplie par $60$.',
      solution: `$t = \\frac{${tex(d)}}{${v}}$ h, soit $\\frac{${tex(d)}}{${v}} \\times 60 = ${t}$ min.\n\nLa descente dure $${t}$ minutes.`,
      params: { ask, v, d }
    });
  }, [['4eme', 'fonctions']]);

  // 4e algo : instructions conditionnelles imbriquées
  reg('c_si_imbrique', () => {
    const A = rnd(3, 6), B = rnd(10, 16);
    const p = [rnd(0, 3), rnd(4, 7), rnd(8, 12)];
    const nb = rnd(3, 5);
    const ages = [rnd(25, 60)];
    if (nb > 3 && Math.random() < 0.5) ages.push(rnd(25, 60));
    while (ages.length < nb) ages.push(rnd(1, 17));
    if (Math.random() < 0.6) ages[ages.length - 1] = pick([A, B]);
    ages.sort((x, y) => x - y);
    const price = (a) => a < A ? p[0] : a < B ? p[1] : p[2];
    const prices = ages.map(price);
    const T = prices.reduce((s, x) => s + x, 0);
    const lines = ['quand le drapeau vert est cliqué', 'demander [Quel est ton âge ?] et attendre', `si (réponse < ${A}) alors`, `    mettre [prix] à (${p[0]})`, 'sinon',
      `    si (réponse < ${B}) alors`, `        mettre [prix] à (${p[1]})`, '    sinon', `        mettre [prix] à (${p[2]})`, 'dire (prix)'];
    const agesTxt = ages.slice(0, -1).map((a) => `$${a}$`).join(', ') + ` et $${ages[ages.length - 1]}$`;
    const det = ages.map((a) => `- $${a}$ ans : ` + (a < A ? `$${a} \\lt ${A}$, prix $${p[0]}$ €` : a < B ? `$${a} \\geqslant ${A}$ et $${a} \\lt ${B}$, prix $${p[1]}$ €` : `$${a} \\geqslant ${B}$, prix $${p[2]}$ €`));
    return exact({
      title: 'La borne de la patinoire', skill: 'Exécuter des instructions conditionnelles imbriquées',
      statement: `À l'entrée de la patinoire de Noël, une borne indique le prix d'un billet (en euros) avec le script suivant :${scratch(lines)}Une famille passe à la borne : ses membres ont ${agesTxt} ans. **Combien la famille paie-t-elle en tout, en euros ?**`,
      instr: EUR, answer: String(T),
      hint1: `Pour chaque âge, teste d'abord s'il est strictement inférieur à $${A}$ ; sinon, teste s'il est strictement inférieur à $${B}$.`,
      hint2: "Attention aux cas d'égalité : un âge égal à la valeur testée n'est pas strictement inférieur à cette valeur.",
      solution: `${det.join(' ;\n')}.\n\nTotal : $${prices.join(' + ')} = ${T}$ €.\n\nLa famille paie $${T}$ €.`,
      params: { A, B, p, ages }
    });
  }, [['4eme', 'algo']]);

  // 4e algo : recopie d'une formule de tableur
  reg('c_tableur_recopie', () => {
    const mode = pick(['suite', 'fonction']);
    if (mode === 'suite') {
      const u0 = rnd(1, 10), q = pick([1, 1, 2, 2, 3]), c = q === 1 ? rnd(2, 15) : nz(-5, 6);
      const r = rnd(5, 8);
      const vals = [u0];
      for (let i = 3; i <= r; i++) vals.push(q * vals[vals.length - 1] + c);
      if (vals.some((x) => x <= 0 || x > 9999)) return null;
      const formula = q === 1 ? `=B2+${c}` : `=B2*${q}${c < 0 ? '-' : '+'}${Math.abs(c)}`;
      const rows = [`| 1 | Jour | Cadeaux emballés |`].concat(vals.map((v, i) => `| ${i + 2} | ${i + 1} | ${i === 0 ? `${v} ` : ''}|`));
      const table = `| | A | B |\n| --- | --- | --- |\n${rows.join('\n')}`;
      const det = vals.slice(1).map((v, i) => `- B${i + 3} : $${q === 1 ? '' : `${q} \\times `}${tex(vals[i])} ${pm(c)} = ${tex(v)}$`);
      return exact({
        title: 'Le tableur des cadeaux', skill: 'Comprendre la recopie d’une formule dans un tableur',
        statement: `Un lutin utilise un tableur pour prévoir le nombre de cadeaux emballés chaque jour :\n\n${table}\n\nDans la cellule B3, il saisit la formule \`${formula}\`, puis il la recopie vers le bas jusqu'à la cellule B${r}. Quel nombre s'affiche dans la cellule B${r} ?`,
        instr: INT, answer: String(vals[vals.length - 1]),
        hint1: 'En recopiant vers le bas, la formule s’adapte : dans la cellule B4, elle utilise B3 ; dans B5, elle utilise B4, et ainsi de suite.',
        hint2: `Calcule les cellules l'une après l'autre, de B3 jusqu'à B${r}.`,
        solution: `${det.join(' ;\n')}.\n\nLa cellule B${r} affiche $${tex(vals[vals.length - 1])}$.`,
        params: { mode, u0, q, c, r }
      });
    }
    const form = pick(['lin', 'lin', 'carre']);
    const a = rnd(2, 9), b = nz(-9, 9);
    const xs = [];
    while (xs.length < 5) { const x = nz(-10, 10); if (xs.indexOf(x) < 0) xs.push(x); }
    const r = rnd(3, 6), x = xs[r - 2];
    const val = form === 'lin' ? a * x + b : x * x + b;
    const formula = form === 'lin' ? `=${a}*A2${b < 0 ? '-' : '+'}${Math.abs(b)}` : `=A2*A2${b < 0 ? '-' : '+'}${Math.abs(b)}`;
    const formulaR = formula.replace(/A2/g, `A${r}`);
    const table = `| | A | B |\n| --- | --- | --- |\n| 1 | Nombre choisi | Résultat |\n${xs.map((v, i) => `| ${i + 2} | ${v} | |`).join('\n')}`;
    return exact({
      title: 'Le tableur des cadeaux', skill: 'Comprendre la recopie d’une formule dans un tableur',
      statement: `Pour son jeu de Noël, un lutin utilise ce tableur :\n\n${table}\n\nDans la cellule B2, il saisit la formule \`${formula}\`, puis il la recopie vers le bas jusqu'à la cellule B6. Quel nombre s'affiche dans la cellule B${r} ?`,
      instr: INT_REL, answer: String(val),
      hint1: 'En recopiant vers le bas, A2 est remplacé par A3, puis A4, et ainsi de suite : chaque ligne utilise la valeur de la colonne A de sa propre ligne.',
      hint2: `Repère la valeur de la cellule A${r}.`,
      solution: `En recopiant vers le bas, la formule de la cellule B${r} devient \`${formulaR}\`, et A${r} contient $${tex(x)}$.\n\n$${form === 'lin' ? `${a} \\times ${par(x)}` : `${par(x)} \\times ${par(x)}`} ${pm(b)} = ${tex(val)}$.\n\nLa cellule B${r} affiche $${tex(val)}$.`,
      params: { mode, form, a, b, xs, r }
    });
  }, [['4eme', 'algo']]);

  // ===========================================================================
  // 3e
  // ===========================================================================

  // 3e nombres : équation produit nul
  reg('c_produit_nul', () => {
    const mode = pick(['produit', 'produit', 'facteur', 'carre']);
    const coffre = pick(['Pour ouvrir le coffre aux cadeaux, il faut résoudre', 'Le lutin ' + pick(LUTINS) + ' doit résoudre', "L'énigme du calendrier de l'Avent demande de résoudre"]);
    let eq, roots, sol;
    if (mode === 'produit') {
      const a = nz(-5, 5), b = nz(-9, 9), c = nz(-5, 5), d = nz(-9, 9);
      if (b * c === a * d) return null;
      roots = [[-b, a], [-d, c]];
      eq = `(${lin(a, b)})(${lin(c, d)}) = 0`;
      sol = `Un produit est nul si et seulement si l'un au moins de ses facteurs est nul.\n\n$${lin(a, b)} = 0$ donne $x = ${fracTex(-b, a)}$ ; $${lin(c, d)} = 0$ donne $x = ${fracTex(-d, c)}$.`;
    } else if (mode === 'facteur') {
      const a = rnd(1, 5), b = nz(-12, 12);
      if (gcd(a, b) !== 1 && a > 1 && Math.random() < 0.5) return null;
      roots = [[0, 1], [-b, a]];
      eq = `${mono(a, 'x^{2}')} ${b < 0 ? '-' : '+'} ${mono(Math.abs(b), 'x')} = 0`;
      sol = `On factorise par $x$ : $x(${lin(a, b)}) = 0$.\n\nUn produit est nul si et seulement si l'un au moins de ses facteurs est nul : $x = 0$ ou $${lin(a, b)} = 0$, c'est-à-dire $x = ${fracTex(-b, a)}$.`;
    } else {
      const k = rnd(2, 12);
      roots = [[-k, 1], [k, 1]];
      eq = `x^{2} - ${k * k} = 0`;
      sol = `$x^{2} - ${k * k} = x^{2} - ${k}^{2} = (x - ${k})(x + ${k})$.\n\nUn produit est nul si et seulement si l'un au moins de ses facteurs est nul : $x = ${k}$ ou $x = -${k}$.`;
    }
    roots.sort((u, v) => u[0] / u[1] - v[0] / v[1]);
    const [r1, r2] = roots;
    return exact({
      title: "L'équation du coffre", skill: 'Résoudre une équation produit nul',
      statement: `${coffre} l'équation $${eq}$. Quelles sont ses solutions ?`,
      instr: SOL2, answer: `(${fracTxt(r1[0], r1[1])};${fracTxt(r2[0], r2[1])})`,
      hint1: mode === 'produit' ? "Un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul." : mode === 'facteur' ? 'Factorise le membre de gauche par $x$.' : 'Reconnais une différence de deux carrés.',
      hint2: mode === 'produit' ? 'Résous séparément les deux équations du premier degré obtenues.' : "Puis utilise la propriété du produit nul.",
      solution: `${sol}\n\nLes solutions, dans l'ordre croissant, sont $(${fracTex(r1[0], r1[1])} ; ${fracTex(r2[0], r2[1])})$.`,
      params: { mode, roots }
    });
  }, [['3eme', 'nombres']]);

  // 3e nombres : nombres premiers et décomposition (QCM)
  const PREMIERS = [];
  for (let n = 31; n < 200; n++) if (isPrime(n)) PREMIERS.push(n);
  const PIEGES = [49, 51, 57, 77, 87, 91, 93, 111, 117, 119, 121, 123, 129, 133, 141, 143, 147, 153, 159, 161, 169, 171, 177, 183, 187, 189];
  const fmtDec = (fs) => fs.filter((f) => f[1] > 0).map((f) => f[1] === 1 ? String(f[0]) : `${f[0]}^{${f[1]}}`).join(' \\times ');
  reg('c_premiers', () => {
    const L = pick(LUTINS);
    if (Math.random() < 0.5) {
      const p = pick(PREMIERS);
      const traps = shuffle(PIEGES).slice(0, 3);
      const nums = traps.concat([p]).sort((x, y) => x - y);
      const spf = (n) => { for (let d = 2; ; d++) if (n % d === 0) return d; };
      const small = [2, 3, 5, 7, 11, 13].filter((q) => q * q <= p);
      return mcq({
        title: 'Les hottes numérotées', skill: 'Reconnaître un nombre premier',
        statement: `Le lutin ${L} a numéroté les hottes de l'atelier. Il veut offrir un bonnet spécial à la hotte dont le numéro est un nombre premier. Parmi ces numéros, lequel est premier ?`,
        correct: `$${p}$`, distractors: traps.map((n) => `$${n}$`),
        hint1: 'Un nombre premier a exactement deux diviseurs : $1$ et lui-même.',
        hint2: 'Teste la divisibilité par les nombres premiers $2$, $3$, $5$, $7$, $11$ et $13$.',
        solution: traps.slice().sort((x, y) => x - y).map((n) => `$${n} = ${spf(n)} \\times ${n / spf(n)}$`).join(' ; ') + ` : ces nombres ne sont pas premiers.\n\n$${p}$ n'est divisible par aucun des nombres premiers ${small.map((q) => `$${q}$`).join(', ')}, dont le carré est inférieur à $${p}$ : il est premier.\n\nLe numéro premier est $${p}$.`,
        params: { ask: 'premier', nums }
      });
    }
    const fs = [[2, rnd(0, 4)], [3, rnd(0, 3)], [5, rnd(0, 2)], [7, rnd(0, 1)]];
    if (fs.filter((f) => f[1] > 0).length < 2 || fs.every((f) => f[1] < 2)) return null;
    const N = fs.reduce((s, f) => s * Math.pow(f[0], f[1]), 1);
    if (N < 60 || N > 2000) return null;
    const correct = fmtDec(fs);
    const cands = [];
    const used = fs.filter((f) => f[1] > 0);
    // exposant modifié
    const j = rnd(0, used.length - 1);
    cands.push(fmtDec(used.map((f, i) => i === j ? [f[0], f[1] > 1 ? f[1] - 1 : f[1] + 1] : f)));
    // tous les exposants à 1
    cands.push(fmtDec(used.map((f) => [f[0], 1])));
    // exposants échangés
    if (used.length >= 2 && used[0][1] !== used[1][1]) cands.push(fmtDec(used.map((f, i) => i === 0 ? [f[0], used[1][1]] : i === 1 ? [f[0], used[0][1]] : f)));
    // facteur non premier (même valeur)
    if (fs[0][1] >= 1 && fs[1][1] >= 1) {
      const rest = [[2, fs[0][1] - 1], [3, fs[1][1] - 1], [5, fs[2][1]], [6, 1], [7, fs[3][1]]];
      cands.push(fmtDec(rest));
    } else if (fs[0][1] >= 1 && fs[2][1] >= 1) {
      cands.push(fmtDec([[2, fs[0][1] - 1], [3, fs[1][1]], [5, fs[2][1] - 1], [7, fs[3][1]], [10, 1]]));
    }
    const dis = [];
    cands.forEach((c) => { if (c && c !== correct && dis.indexOf(c) < 0) dis.push(c); });
    if (dis.length < 3) return null;
    const steps = [];
    let m = N;
    [2, 3, 5, 7].forEach((q) => { while (m % q === 0) { steps.push(`$${tex(m)} \\div ${q} = ${tex(m / q)}$`); m /= q; } });
    return mcq({
      title: 'La décomposition des papillotes', skill: 'Décomposer un nombre en produit de facteurs premiers',
      statement: `Le lutin ${L} a reçu $${tex(N)}$ papillotes. Pour les ranger en paquets égaux, il cherche la décomposition de $${tex(N)}$ en produit de facteurs premiers. Quelle est cette décomposition ?`,
      correct: `$${correct}$`, distractors: shuffle(dis).slice(0, 3).map((c) => `$${c}$`),
      hint1: 'Divise successivement par les plus petits nombres premiers possibles : $2$, $3$, $5$, $7$…',
      hint2: 'Vérifie que chaque facteur est premier et que le produit redonne bien le nombre de départ.',
      solution: `On divise successivement par des nombres premiers : ${steps.join(', ')}.\n\nDonc $${tex(N)} = ${correct}$.`,
      params: { ask: 'decomp', N }
    });
  }, [['3eme', 'nombres']], 1);

  // 3e géométrie : section d'une boule par un plan
  reg('c_section_sphere', () => {
    const R = rnd(3, 15), d = rnd(1, R - 1);
    const ask = pick(['rayon', 'aire']);
    const K = R * R - d * d;
    const r = Math.sqrt(K), A = Math.PI * K;
    const ctx = pick([`Un lutin coupe une boule de polystyrène de rayon $${R}$ cm par un plan situé à $${d}$ cm de son centre, pour que son bonhomme de neige tienne debout.`,
      `Pour fabriquer une décoration, un lutin scie une boule de Noël en bois de rayon $${R}$ cm selon un plan situé à $${d}$ cm de son centre.`]);
    const base = `Notons $O$ le centre de la boule, $H$ le centre de la section et $M$ un point du bord de la section : le triangle $OHM$ est rectangle en $H$, avec $OM = ${R}$ cm et $OH = ${d}$ cm.\n\n$HM^{2} = OM^{2} - OH^{2} = ${R}^{2} - ${d}^{2} = ${R * R} - ${d * d} = ${K}$`;
    const hint1 = "La section d'une boule par un plan est un disque ; son centre est le pied de la perpendiculaire au plan menée par le centre de la boule.";
    const hint2 = 'Utilise le théorème de Pythagore dans le triangle formé par le centre de la boule, le centre de la section et un point du bord de la section.';
    if (ask === 'rayon') {
      if (nearTie(r, 1)) return null;
      const rr = roundTo(r, 1), ex = Number.isInteger(r);
      return exact({
        title: 'La boule coupée', skill: "Calculer le rayon de la section d'une boule par un plan",
        statement: `${ctx} La section obtenue est un disque. Quel est le rayon de ce disque ? Donner la valeur arrondie au dixième de cm.`,
        instr: ROUND, answer: txt(rr, 1), hint1, hint2,
        solution: `${base}, donc $HM = \\sqrt{${K}} ${ex ? '=' : '\\approx'} ${tex(rr, 1)}$ cm.\n\nLe rayon de la section est ${ex ? '' : 'environ '}$${tex(rr, 1)}$ cm.`,
        params: { ask, R, d }
      });
    }
    if (nearTie(A, 0)) return null;
    const ans = Math.round(A);
    return exact({
      title: 'La boule coupée', skill: "Calculer l'aire de la section d'une boule par un plan",
      statement: `${ctx} La section obtenue est un disque. Quelle est l'aire de ce disque ? Donner la valeur arrondie au cm².`,
      instr: INT, answer: String(ans), hint1, hint2,
      solution: `${base}.\n\n$\\mathcal{A} = \\pi \\times HM^{2} = ${K}\\pi \\approx ${tex(ans)}$ cm².\n\nL'aire de la section est environ $${tex(ans)}$ cm².`,
      params: { ask, R, d }
    });
  }, [['3eme', 'geometrie']]);

  // 3e géométrie : homothéties
  reg('c_homothetie', () => {
    const ask = pick(['image', 'rapport', 'antecedent']);
    const hint1 = 'Une homothétie de rapport $k$ multiplie les longueurs par la distance à zéro de $k$.';
    if (ask === 'rapport') {
      const a = pick([2, 4, 5, 8, 10]), ak = pick([0.5, 1.5, 2, 2.5, 3, 0.25, 0.75]);
      const b = a * ak;
      if (b * 10 !== Math.round(b * 10)) return null;
      const same = Math.random() < 0.5, k = same ? ak : -ak;
      return exact({
        title: 'La projection lumineuse', skill: "Déterminer le rapport d'une homothétie",
        statement: `Sur le plan de la décoration lumineuse de la place, les points $O$, $A$ et $A'$ sont alignés, avec $OA = ${a}$ m et $OA' = ${tex(b)}$ m ; les points $A$ et $A'$ sont ${same ? 'du même côté de' : "de part et d'autre de"} $O$. Le point $A'$ est l'image de $A$ par une homothétie de centre $O$. Quel est le rapport de cette homothétie ?`,
        instr: EXACT, answer: txt(k),
        hint1: "La distance à zéro du rapport est le quotient $\\frac{OA'}{OA}$.",
        hint2: "Le signe du rapport dépend de la position de $A'$ par rapport à $O$.",
        solution: `$\\frac{OA'}{OA} = \\frac{${tex(b)}}{${a}} = ${tex(ak)}$.\n\n` + (same ? "Les points $A$ et $A'$ sont du même côté de $O$ : le rapport est positif." : "Les points $A$ et $A'$ sont de part et d'autre de $O$ : le rapport est négatif.")
          + `\n\nLe rapport est $k = ${tex(k)}$.`,
        params: { ask, a, b, same }
      });
    }
    const k = pick([-3, -2.5, -2, -1.5, -0.5, 0.5, 1.5, 2, 2.5, 3]), ak = Math.abs(k), L = rnd(2, 14);
    const I = ak * L;
    if (ask === 'image') {
      return exact({
        title: 'Le sapin agrandi', skill: "Calculer une longueur image par une homothétie",
        statement: `Sur une carte de vœux, un lutin transforme un sapin par l'homothétie de centre $O$ et de rapport $${tex(k)}$. Le sapin initial mesure $${L}$ cm de haut. Quelle est la hauteur de son image, en cm ?`,
        instr: NUM, answer: txt(I), hint1,
        hint2: "Le signe du rapport indique seulement de quel côté de $O$ se trouve l'image.",
        solution: `Les longueurs sont multipliées par la distance à zéro de $${tex(k)}$, c'est-à-dire $${tex(ak)}$.\n\n$${tex(ak)} \\times ${L} = ${tex(I)}$.\n\nL'image mesure $${tex(I)}$ cm de haut.`,
        params: { ask, k, L }
      });
    }
    return exact({
      title: "L'étoile d'origine", skill: "Retrouver une longueur à partir de son image par une homothétie",
      statement: `L'image d'une étoile par l'homothétie de centre $O$ et de rapport $${tex(k)}$ mesure $${tex(I)}$ cm de large. Quelle est la largeur de l'étoile initiale, en cm ?`,
      instr: NUM, answer: String(L), hint1,
      hint2: "Pour retrouver la longueur initiale, effectue l'opération inverse.",
      solution: `Les longueurs de l'image sont celles de la figure initiale multipliées par $${tex(ak)}$.\n\n$${tex(I)} \\div ${tex(ak)} = ${L}$.\n\nL'étoile initiale mesure $${L}$ cm de large.`,
      params: { ask, k, I }
    });
  }, [['3eme', 'geometrie']]);

  // 3e fonctions : fonctions linéaires et pourcentages
  reg('c_lineaire', () => {
    const mode = pick(['coef', 'image', 'antecedent']);
    if (mode === 'image') {
      const k = rnd(15, 120) / 10, a = rnd(2, 6), c = rnd(1, 10);
      if (c === a) return null;
      const b = k * a, ans = k * c;
      return exact({
        title: 'Les marrons chauds', skill: 'Utiliser une fonction linéaire',
        statement: `Au marché de Noël, le prix (en euros) de $x$ kg de marrons chauds est donné par une fonction linéaire $f$. On sait que $f(${a}) = ${tex(b)}$. Combien coûtent $${c}$ kg de marrons chauds, en euros ?`,
        instr: EUR, answer: txt(ans),
        hint1: '$f$ est linéaire : elle est de la forme $f(x) = kx$.',
        hint2: `Calcule d'abord $k$ à partir de $f(${a})$.`,
        solution: `$k = \\frac{f(${a})}{${a}} = \\frac{${tex(b)}}{${a}} = ${tex(k)}$, donc $f(x) = ${tex(k)}x$.\n\n$f(${c}) = ${tex(k)} \\times ${c} = ${tex(ans)}$.\n\n$${c}$ kg de marrons chauds coûtent $${tex(ans)}$ €.`,
        params: { mode, a, b, c }
      });
    }
    const t = rnd(1, 16) * 5, baisse = Math.random() < 0.5;
    const k = baisse ? (100 - t) / 100 : (100 + t) / 100;
    if (mode === 'coef') {
      return exact({
        title: 'Les prix de saison', skill: 'Associer une évolution en pourcentage à une fonction linéaire',
        statement: `${baisse ? 'Pendant les soldes de janvier, les prix du magasin de jouets baissent' : 'À l’approche de Noël, le prix des sapins augmente'} de $${t}$ %. La fonction $f$ qui, à l'ancien prix $x$, associe le nouveau prix est une fonction linéaire : $f(x) = kx$. Quelle est la valeur de $k$ ?`,
        instr: NUM, answer: txt(k),
        hint1: `${baisse ? 'Baisser' : 'Augmenter'} un prix de $${t}$ %, c'est lui ${baisse ? 'retirer' : 'ajouter'} $\\frac{${t}}{100}$ de sa valeur.`,
        hint2: `Écris $f(x)$ sous la forme $x ${baisse ? '-' : '+'} \\frac{${t}}{100}x$, puis factorise par $x$.`,
        solution: `$f(x) = x ${baisse ? '-' : '+'} \\frac{${t}}{100}x = (1 ${baisse ? '-' : '+'} ${tex(t / 100)})x = ${tex(k)}x$.\n\nDonc $k = ${tex(k)}$.`,
        params: { mode, t, baisse }
      });
    }
    const x = rnd(10, 200), yc = x * (baisse ? 100 - t : 100 + t);
    return exact({
      title: 'Le prix avant les fêtes', skill: 'Retrouver une valeur initiale avec une fonction linéaire',
      statement: `Après ${baisse ? 'une baisse' : 'une hausse'} de $${t}$ %, un jouet coûte $${money(yc)}$ €. Quel était son prix avant ${baisse ? 'la baisse' : 'la hausse'}, en euros ?`,
      instr: EUR, answer: String(x),
      hint1: `${baisse ? 'Une baisse' : 'Une hausse'} de $${t}$ % revient à multiplier le prix par un même nombre.`,
      hint2: 'Le prix initial est un antécédent du nouveau prix par cette fonction linéaire.',
      solution: `${baisse ? 'Une baisse' : 'Une hausse'} de $${t}$ % revient à multiplier par $${tex(k)}$ : le prix initial $x$ vérifie $${tex(k)}x = ${money(yc)}$.\n\n$x = \\frac{${money(yc)}}{${tex(k)}} = ${x}$.\n\nLe jouet coûtait $${x}$ €.`,
      params: { mode, t, baisse, yc }
    });
  }, [['3eme', 'fonctions']]);

  // 3e algo : modulo
  reg('c_modulo', () => {
    const N = rnd(20, 100), k = rnd(3, 9), r = Math.random() < 0.6 ? 0 : rnd(1, k - 1);
    const ask = N <= 60 ? pick(['compte', 'somme']) : 'compte';
    const vals = [];
    for (let n = 1; n <= N; n++) if (n % k === r) vals.push(n);
    const S = vals.reduce((s, v) => s + v, 0);
    const ans = ask === 'compte' ? vals.length : S;
    const lines = ['quand le drapeau vert est cliqué', 'mettre [n] à (0)', 'mettre [compteur] à (0)', `répéter ${N} fois`, '    ajouter (1) à [n]', `    si ((n modulo ${k}) = ${r}) alors`,
      ask === 'compte' ? '        ajouter (1) à [compteur]' : '        ajouter (n) à [compteur]', 'dire (compteur)'];
    return exact({
      title: 'Les ampoules dorées', skill: 'Utiliser le reste d’une division euclidienne dans un script',
      statement: `Une guirlande compte $${N}$ ampoules numérotées de $1$ à $${N}$. Le lutin ${pick(LUTINS)} exécute le script suivant :${scratch(lines)}**Quel nombre le lutin dit-il à la fin ?**`,
      instr: INT, answer: String(ans),
      hint1: `« $n$ modulo $${k}$ » est le reste de la division euclidienne de $n$ par $${k}$.`,
      hint2: ask === 'compte' ? `Le compteur augmente de $1$ pour chaque valeur de $n$ entre $1$ et $${N}$ dont le reste dans la division par $${k}$ vaut $${r}$.`
        : `Le compteur augmente de la valeur de $n$ pour chaque $n$ entre $1$ et $${N}$ dont le reste dans la division par $${k}$ vaut $${r}$.`,
      solution: `Les valeurs de $n$ qui conviennent sont : $${vals.join(' ; ')}$.\n\n` + (ask === 'compte' ? `Il y en a $${ans}$.` : `Leur somme est $${vals.join(' + ')} = ${tex(S)}$.`) + `\n\nLe lutin dit $${tex(ans)}$.`,
      params: { ask, N, k, r }
    });
  }, [['3eme', 'algo']]);

  // 3e algo : accumulation avec une variable qui évolue
  reg('c_somme_boucle', () => {
    const op = pick(['add', 'add', 'mul']);
    const a = op === 'add' ? rnd(1, 10) : rnd(1, 4), p = rnd(1, 6), q = pick([2, 3]);
    const n = op === 'add' ? rnd(4, 10) : rnd(3, q === 3 ? 6 : 7);
    const ord = pick(['apres', 'avant']), ask = pick(['total', 'total', 'paquet']);
    let total = 0, paquet = a;
    const pc = [a], tc = [0];
    const incr = () => { paquet = op === 'add' ? paquet + p : paquet * q; pc.push(paquet); };
    for (let i = 0; i < n; i++) {
      if (ord === 'avant') incr();
      total += paquet; tc.push(total);
      if (ord === 'apres') incr();
    }
    const ans = ask === 'total' ? total : paquet;
    const inc = op === 'add' ? `    ajouter (${p}) à [paquet]` : `    mettre [paquet] à (paquet * ${q})`;
    const add = '    ajouter (paquet) à [total]';
    const lines = ['quand le drapeau vert est cliqué', 'mettre [total] à (0)', `mettre [paquet] à (${a})`, `répéter ${n} fois`].concat(ord === 'apres' ? [add, inc] : [inc, add], [`dire (${ask})`]);
    return exact({
      title: "Les chocolats de l'Avent", skill: 'Suivre deux variables dans une boucle',
      statement: `Pendant l'Avent, un lutin calcule le nombre de chocolats qu'il distribue avec le script suivant :${scratch(lines)}**Quel nombre le lutin dit-il à la fin ?**`,
      instr: INT, answer: String(ans),
      hint1: "Attention à l'ordre des instructions dans la boucle : « total » augmente de la valeur que « paquet » a à ce moment-là.",
      hint2: 'Fais un tableau avec une colonne par tour de boucle et une ligne par variable.',
      solution: `Valeurs successives de « paquet » : $${pc.map((v) => tex(v)).join(' \\to ')}$.\n\nValeurs successives de « total » : $${tc.map((v) => tex(v)).join(' \\to ')}$.\n\nLe lutin dit $${tex(ans)}$.`,
      params: { op, a, p, q, n, ord, ask }
    });
  }, [['3eme', 'algo']]);

  // 3e algo : remonter un programme ou comparer deux programmes
  reg('c_programme_inverse', () => {
    const debut = ['quand le drapeau vert est cliqué', 'demander [Choisis un nombre] et attendre', 'mettre [nombre] à (réponse)'];
    if (Math.random() < 0.55) {
      const a = rnd(2, 9), b = nz(-15, 15), c = pick([0, 0, 2, 3, 4, -2]), x0 = nz(-12, 12);
      const m = a * x0 + b, R = m * (c || 1);
      const lines = debut.concat([`mettre [nombre] à (nombre * ${a})`, `ajouter (${b}) à [nombre]`, c ? `mettre [nombre] à (nombre * ${c})` : null, 'dire (nombre)']);
      let sol = c ? `On remonte le programme. Avant la multiplication par $${tex(c)}$, le nombre valait $${tex(R)} \\div ${par(c)} = ${tex(m)}$.\n\n` : 'On remonte le programme.\n\n';
      sol += `Avant l'ajout de $${tex(b)}$, il valait $${tex(m)} - ${par(b)} = ${tex(m - b)}$.\n\nAvant la multiplication par $${a}$, il valait $${tex(m - b)} \\div ${a} = ${tex(x0)}$.\n\nOn avait choisi $${tex(x0)}$.`;
      return exact({
        title: 'Le nombre mystère', skill: 'Retrouver le nombre de départ d’un programme de calcul',
        statement: `Le lutin exécute le script suivant :${scratch(lines)}**À la fin, le lutin a dit $${tex(R)}$. Quel nombre avait-on choisi au départ ?**`,
        instr: INT_REL, answer: String(x0),
        hint1: "Remonte le programme en partant de la fin : chaque opération est remplacée par l'opération inverse.",
        hint2: 'On peut aussi noter $x$ le nombre choisi et résoudre une équation.',
        solution: sol,
        params: { mode: 'inverse', a, b, c, R }
      });
    }
    const a1 = rnd(2, 9), b1 = nz(-15, 15), a2 = rnd(2, 9), b2 = nz(-9, 9);
    if (a1 === a2 || (a2 * b2 - b1) % (a1 - a2) !== 0) return null;
    const x = (a2 * b2 - b1) / (a1 - a2);
    const [L1, L2] = shuffle(LUTINS).slice(0, 2);
    const A = debut.concat([`mettre [nombre] à (nombre * ${a1})`, `ajouter (${b1}) à [nombre]`, 'dire (nombre)']);
    const B = debut.concat([`ajouter (${b2}) à [nombre]`, `mettre [nombre] à (nombre * ${a2})`, 'dire (nombre)']);
    return exact({
      title: 'Les deux programmes', skill: 'Comparer deux programmes de calcul à l’aide d’une équation',
      statement: `Deux lutins utilisent chacun un script.\n\nScript de ${L1} :${scratch(A)}Script de ${L2} :${scratch(B)}**Quel nombre faut-il choisir pour que les deux lutins disent le même nombre ?**`,
      instr: INT_REL, answer: String(x),
      hint1: 'Note $x$ le nombre choisi et écris le résultat de chaque script en fonction de $x$.',
      hint2: 'Résous l’équation obtenue en égalant les deux expressions.',
      solution: `En notant $x$ le nombre choisi, ${L1} dit $${lin(a1, b1)}$ et ${L2} dit $${a2}(${lin(1, b2)})$, c'est-à-dire $${lin(a2, a2 * b2)}$.\n\nOn résout $${lin(a1, b1)} = ${lin(a2, a2 * b2)}$ : $${mono(a1 - a2, 'x')} = ${tex(a2 * b2 - b1)}$, donc $x = ${tex(x)}$.\n\nIl faut choisir $${tex(x)}$.`,
      params: { mode: 'egal', a1, b1, a2, b2 }
    });
  }, [['3eme', 'algo']]);
})();
