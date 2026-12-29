/**
 * Exercices à lire sur un schéma : représentations qui aident à comprendre, dans des chapitres où les figures manquaient.
 * Bandes et rectangles d'aire (fractions, distributivité), roues (probabilités), arbres d'effectifs (probabilités conditionnelles),
 * figures codées, vecteurs sur quadrillage, cube repéré, plan complexe, diagramme en bâtons d'une loi.
 *
 * Chaque méthode ['schema_' + id](palier) renvoie un exercice, ou null si le palier n'est pas prévu ; generateForChapter
 * (js/generatorsCore.js) en tire une partie des questions des paliers 1 à 3. L'aria-label décrit exactement la figure : il sert
 * aux lecteurs d'écran et au recalcul indépendant de scripts/tests/test_schemas.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const R = (v) => Math.round(v * 100) / 100;
  const ff = (n, d) => G.formatFraction(n, d);
  const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
  const qa = (n, d) => G.fracAnswer(n, d);
  const INK = 'var(--text-main, #0f172a)';
  const SOFT = 'var(--text-muted, #64748b)';
  const BLUE = 'var(--primary, #2563eb)';
  const RED = 'var(--fig-rouge, #dc2626)';
  const FRACTION = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';

  // Briques SVG
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const rect = (x, y, w, h, fill = 'none', o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${o.f || 0.18}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"/>`;
  const dot = (x, y) => `<circle cx="${R(x)}" cy="${R(y)}" r="3.4" fill="${INK}"/>`;
  /** Flèche de (x1 ; y1) à (x2 ; y2), sans marqueur (les identifiants SVG se répéteraient d'une figure à l'autre) */
  const arrow = (x1, y1, x2, y2, c) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${R(x2 - 11 * Math.cos(a + t))},${R(y2 - 11 * Math.sin(a + t))}`;
    return `${L(x1, y1, x2, y2, { c, w: 2.6 })}<polygon points="${R(x2)},${R(y2)} ${p(0.4)} ${p(-0.4)}" fill="${c}"/>`;
  };
  /** Trait de codage au milieu d'un segment */
  const tick = (x1, y1, x2, y2) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, l = Math.hypot(x2 - x1, y2 - y1), u = (y2 - y1) / l * 6, v = -(x2 - x1) / l * 6;
    return L(mx - u, my - v, mx + u, my + v, { c: RED });
  };
  /** Quadrillage et axes : renvoie { X, Y, body } */
  const plane = (xmin, xmax, ymin, ymax, u, origine = '0') => {
    const X = (x) => 16 + (x - xmin) * u, Y = (y) => 12 + (ymax - y) * u;
    let body = '';
    for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 });
    for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 });
    body += L(X(xmin), Y(0), X(xmax), Y(0), { w: 1.6 }) + L(X(0), Y(ymin), X(0), Y(ymax), { w: 1.6 });
    body += T(X(0) - 8, Y(0) + 15, origine, { s: 12 }) + T(X(1), Y(0) + 15, '1', { s: 12 }) + T(X(0) - 9, Y(1) + 4, '1', { s: 12 });
    return { X, Y, body, w: 32 + (xmax - xmin) * u, h: 24 + (ymax - ymin) * u };
  };
  /** Secteur de disque, angles en degrés depuis le haut, dans le sens des aiguilles d'une montre */
  const sector = (cx, cy, r, a, b, fill, f) => {
    const P = (t) => `${R(cx + r * Math.sin(t * Math.PI / 180))} ${R(cy - r * Math.cos(t * Math.PI / 180))}`;
    return `<path d="M ${cx} ${cy} L ${P(a)} A ${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${P(b)} Z" fill="${fill}" fill-opacity="${f}" stroke="${INK}" stroke-width="1.6"/>`;
  };
  const polar = (cx, cy, r, t) => [cx + r * Math.sin(t * Math.PI / 180), cy - r * Math.cos(t * Math.PI / 180)];

  const exo = (o) => Object.assign({ type: 'exact' }, o);

  // Arbre d'effectifs : [mot du groupe, A, contraire de A, B, contraire de B, question]
  const CONTEXTES = [
    { gens: 'personnes', A: 'malades', nA: 'non malades', B: 'test positif', nB: 'test négatif', intro: 'On fait passer un test de dépistage à', q: 'dont le test est positif', cible: 'soit malade', a: [40, 50, 80, 100], pa: [80, 90], pb: [5, 10, 20] },
    { gens: 'messages', A: 'indésirables', nA: 'normaux', B: 'bloqués', nB: 'non bloqués', intro: 'Un filtre examine', q: 'bloqué par le filtre', cible: 'soit indésirable', a: [200, 300, 400], pa: [80, 90, 95], pb: [5, 10] },
    { gens: 'pièces', A: 'défectueuses', nA: 'conformes', B: 'rejetées', nB: 'acceptées', intro: 'Une machine contrôle', q: 'rejetée', cible: 'soit défectueuse', a: [50, 100, 150], pa: [80, 90], pb: [2, 4, 10] }
  ];
  const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
  const arbreEffectifs = (chapitre, palier) => {
    const c = pick(CONTEXTES), N = 1000, a = pick(c.a), b = N - a, x = a * pick(c.pa) / 100, y = b * pick(c.pb) / 100;
    if (!Number.isInteger(x) || !Number.isInteger(y)) return arbreEffectifs(chapitre, palier);
    const cache = palier === 1 ? pick(['a', 'x', 'y']) : '';
    const val = { N, a, b, x, x2: a - x, y, y2: b - y };
    const S = (k) => (k === cache ? '?' : String(val[k]));
    const box = (cx, cy, n, s, c2) => rect(cx - 50, cy - 17, 100, 38, c2, { f: 0.12 }) + T(cx, cy, n, { s: 15 }) + T(cx, cy + 15, s, { s: 11.5, w: 500 });
    const Lk = (x1, y1, x2, y2) => L(x1, y1 + 21, x2, y2 - 17, { c: SOFT, w: 1.6 });
    const fig = svg(460, 210, `Arbre d'effectifs. Total : ${N} ${c.gens}. ${c.A} : ${S('a')} ; ${c.nA} : ${S('b')}. Parmi les ${c.A}, ${c.B} : ${S('x')} ; ${c.nB} : ${S('x2')}. Parmi les ${c.nA}, ${c.B} : ${S('y')} ; ${c.nB} : ${S('y2')}.`,
      Lk(230, 28, 120, 100) + Lk(230, 28, 340, 100) + Lk(120, 100, 64, 178) + Lk(120, 100, 176, 178) + Lk(340, 100, 284, 178) + Lk(340, 100, 396, 178)
      + box(230, 28, String(N), c.gens, SOFT) + box(120, 100, S('a'), c.A, BLUE) + box(340, 100, S('b'), c.nA, SOFT)
      + box(64, 178, S('x'), c.B, RED) + box(176, 178, S('x2'), c.nB, SOFT) + box(284, 178, S('y'), c.B, RED) + box(396, 178, S('y2'), c.nB, SOFT));
    const intro = `${c.intro} $1\\,000$ ${c.gens}. Voici la répartition :${fig}`;
    if (palier === 1) {
      const ou = { a: [`le total $1\\,000$ et l'effectif $${b}$`, `$1\\,000 - ${b} = ${a}$`], x: [`l'effectif $${a}$ et la case voisine $${a - x}$`, `$${a} - ${a - x} = ${x}$`], y: [`l'effectif $${b}$ et la case voisine $${b - y}$`, `$${b} - ${b - y} = ${y}$`] }[cache];
      return exo({
        title: 'Compléter un arbre d\'effectifs', skill: 'Organiser des effectifs dans un arbre', statement: `${intro}Quel effectif doit remplacer le point d'interrogation ?`, answer: String(val[cache]),
        hint1: 'Chaque case se partage entre les deux cases placées en dessous.', hint2: 'La somme des deux cases du bas donne la case du haut.',
        solution: `On utilise ${ou[0]} : ${ou[1]}.`
      });
    }
    return exo({
      title: 'Probabilité conditionnelle sur un arbre d\'effectifs', skill: 'Calculer une probabilité conditionnelle à partir d\'effectifs',
      statement: `${intro}On choisit au hasard ${un[c.gens]} ${c.q}. Quelle est la probabilité qu'${c.gens === 'messages' ? 'il' : 'elle'} ${c.cible} ?${FRACTION}`, answer: qa(x, x + y),
      hint1: `On choisit seulement parmi les ${c.gens} de la catégorie « ${c.B} ». Où sont-${c.gens === 'messages' ? 'ils' : 'elles'} dans l'arbre ?`, hint2: `Additionne les deux cases « ${c.B} » : ce total va au dénominateur.`,
      solution: `Catégorie « ${c.B} » : $${x} + ${y} = ${x + y}$ ${c.gens}.\n\nParmi ${c.gens === 'messages' ? 'eux' : 'elles'}, $${x}$ sont ${c.A}.\n\nLa probabilité est $${fr(x, x + y)}$${G.gcd(x, x + y) > 1 ? ` $= ${ff(x, x + y)}$` : ''}, soit environ $${Math.round(100 * x / (x + y))}\\,\\%$. Elle dépend beaucoup du nombre de ${c.nA}, bien plus grand que celui des ${c.A}.`
    });
  };

  /** Cube ABCDEFGH : coordonnées dans le repère (A ; AB, AD, AE) et position dans la figure */
  const CUBE = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
  const pos = ([x, y, z]) => [40 + 130 * x + 62 * y, 206 - 130 * z - 46 * y];
  const cube = (label, plus = '') => {
    const e = (p, q, d) => { const [a, b] = pos(CUBE[p]), [c, f] = pos(CUBE[q]); return L(a, b, c, f, d ? { d: '5 4', c: SOFT, w: 1.6 } : {}); };
    const dec = { A: [-12, 14], B: [6, 17], C: [14, 6], D: [-10, -6], E: [-13, 0], F: [-10, -8], G: [12, -4], H: [-6, -9] };
    return svg(260, 232, label, [['A', 'B'], ['B', 'C'], ['A', 'E'], ['B', 'F'], ['C', 'G'], ['E', 'F'], ['F', 'G'], ['G', 'H'], ['H', 'E']].map(([p, q]) => e(p, q)).join('')
      + [['A', 'D'], ['D', 'C'], ['D', 'H']].map(([p, q]) => e(p, q, true)).join('') + plus
      + Object.keys(CUBE).map((k) => { const [x, y] = pos(CUBE[k]); return T(x + dec[k][0], y + dec[k][1], k); }).join(''));
  };

  Object.assign(window.MathsGenerators, {
    /** Bande partagée en parts égales, les premières coloriées */
    _schemaBande(x, y, w, h, n, k, color) {
      let s = '';
      for (let i = 0; i < n; i++) s += rect(x + w * i / n, y, w / n, h, i < k ? color : 'none', { f: 0.45 });
      return s;
    },

    schema_6G1(tier) {
      if (tier > 2) return null;
      const r = tier === 1 ? pick([rnd(2, 20), rnd(4, 29) / 2]) : rnd(2, 15), cx = 120, cy = 95, k = 72, cm = (x) => String(x).replace('.', ','), tx = (x) => String(x).replace('.', '{,}');
      if (tier === 1) {
        const versD = Math.random() < 0.5, [mx, my] = polar(cx, cy, k, 35);
        const fig = svg(240, 190, `Cercle de centre O. [AB] est un diamètre, M est un point du cercle. ${versD ? `OM = ${cm(r)} cm` : `AB = ${2 * r} cm`}.`,
          `<circle cx="${cx}" cy="${cy}" r="${k}" fill="none" stroke="${BLUE}" stroke-width="2.2"/>` + L(cx - k, cy, cx + k, cy) + L(cx, cy, mx, my, { c: RED }) + dot(cx, cy) + dot(cx - k, cy) + dot(cx + k, cy) + dot(mx, my)
          + T(cx - 4, cy + 18, 'O') + T(cx - k - 13, cy + 5, 'A') + T(cx + k + 13, cy + 5, 'B') + T(mx + 12, my - 4, 'M')
          + (versD ? T((cx + mx) / 2 - 16 - 4 * cm(r).length, (cy + my) / 2, `${cm(r)} cm`, { s: 13, c: RED }) : T(cx, 184, `AB = ${2 * r} cm`, { s: 13 })));
        return exo({
          title: versD ? 'Lire un diamètre sur une figure' : 'Lire un rayon sur une figure', skill: 'Relier rayon et diamètre d\'un cercle',
          statement: `${fig}$[AB]$ est un diamètre du cercle de centre $O$, et $M$ est un point du cercle. Combien mesure $${versD ? 'AB' : 'OM'}$, en centimètres ?`, answer: String(versD ? 2 * r : r),
          hint1: 'Repère le centre : quel segment est un rayon, quel segment est un diamètre ?', hint2: 'Le centre est le milieu de chaque diamètre.',
          solution: versD ? `$[OM]$ est un rayon et $[AB]$ est un diamètre : $AB = 2 \\times ${tx(r)} = ${2 * r}$ cm.` : `$[OM]$ est un rayon et $[AB]$ est un diamètre : $OM = ${2 * r} \\div 2 = ${tx(r)}$ cm.`
        });
      }
      const e = rnd(1, 7, [r]), nx = cx + 60 + 55, c0 = 80;
      const fig = svg(240, 170, `Cercle de centre O passant par A et M. M est sur le segment [ON]. OA = ${r} cm et ON = ${r + e} cm.`,
        `<circle cx="${c0}" cy="80" r="60" fill="none" stroke="${BLUE}" stroke-width="2.2"/>` + L(c0, 80, nx - 15, 80) + L(c0, 80, c0 - 42.4, 80 - 42.4, { c: RED }) + dot(c0, 80) + dot(c0 + 60, 80) + dot(nx - 15, 80) + dot(c0 - 42.4, 37.6)
        + T(c0, 98, 'O') + T(c0 + 70, 72, 'M') + T(nx, 85, 'N') + T(c0 - 53, 32, 'A') + T(c0 - 8, 50, `${r} cm`, { s: 13, c: RED, a: 'start' }) + T(130, 160, `ON = ${r + e} cm`, { s: 13 }));
      return exo({
        title: 'Distance d\'un point extérieur au cercle', skill: 'Utiliser l\'égalité des rayons d\'un cercle',
        statement: `${fig}$A$ et $M$ sont sur le cercle de centre $O$, et $M$ est sur le segment $[ON]$. Combien mesure $MN$, en centimètres ?`, answer: String(e),
        hint1: 'Que peut-on dire des longueurs $OA$ et $OM$ ?', hint2: 'Le segment $[ON]$ est partagé en deux morceaux par $M$.',
        solution: `$A$ et $M$ sont sur le même cercle de centre $O$ : $OM = OA = ${r}$ cm.\n\n$M$ est sur $[ON]$, donc $MN = ${r + e} - ${r} = ${e}$ cm.`
      });
    },

    schema_6G4(tier) {
      if (tier > 3) return null;
      const A = 2 * rnd(15, 50, [30]), B = (180 - A) / 2;
      const demi = Math.min(95, 105 * Math.tan(A * Math.PI / 360)), h = demi / Math.tan(A * Math.PI / 360);
      const S = [130, 25], P = [130 - demi, 25 + h], Q = [130 + demi, 25 + h], ask = tier === 1 ? 'A' : pick(['A', 'B']);
      const H = Math.round(25 + h + 34);
      const fig = svg(260, H, `Triangle ABC. AB = AC. ${ask === 'B' ? `Angle A : ${A} degrés` : `Angle B : ${B} degrés`}.`,
        `<polygon points="${S} ${P.map(R)} ${Q.map(R)}" fill="${BLUE}" fill-opacity="0.08" stroke="${INK}" stroke-width="2"/>` + tick(...S, ...P) + tick(...S, ...Q)
        + T(130, 17, 'A') + T(P[0] - 12, P[1] + 8, 'B') + T(Q[0] + 12, Q[1] + 8, 'C') + (ask === 'B' ? T(130, 25 + h + 28, `angle A : ${A}°`, { s: 13, c: RED }) : T(130, 25 + h + 28, `angle B : ${B}°`, { s: 13, c: RED })));
      return exo({
        title: 'Angles d\'un triangle isocèle codé', skill: 'Lire un codage et calculer un angle',
        statement: `${fig}Les traits rouges indiquent deux côtés de même longueur. Combien mesure l'angle $\\widehat{${ask === 'B' ? 'C' : 'A'}}$, en degrés ?`, answer: String(ask === 'B' ? B : A),
        hint1: 'Quels sont les deux angles égaux ? Sers-toi du codage.', hint2: 'La somme des trois angles d\'un triangle est $180^\\circ$.',
        solution: ask === 'B' ? `$AB = AC$ : le triangle est isocèle en $A$, donc $\\widehat{B} = \\widehat{C}$.\n\n$\\widehat{B} + \\widehat{C} = 180 - ${A} = ${180 - A}$, donc $\\widehat{C} = ${180 - A} \\div 2 = ${B}^\\circ$.`
          : `$AB = AC$ : le triangle est isocèle en $A$, donc $\\widehat{C} = \\widehat{B} = ${B}^\\circ$.\n\n$180 - ${B} - ${B} = ${A}$, donc $\\widehat{A} = ${A}^\\circ$.`
      });
    },

    schema_5G5(tier) {
      if (tier > 2) return null;
      const a = rnd(3, 9), b = rnd(2, 8, [a]);
      const P = { A: [35, 135], B: [185, 135], C: [245, 35], D: [95, 35] }, O = [140, 85];
      const base = `<polygon points="${P.A} ${P.B} ${P.C} ${P.D}" fill="${BLUE}" fill-opacity="0.08" stroke="${INK}" stroke-width="2"/>`
        + T(24, 146, 'A') + T(196, 146, 'B') + T(256, 32, 'C') + T(84, 30, 'D');
      if (tier === 1) {
        const versMoitie = Math.random() < 0.5, d = pick(['AC', 'BD']), m = d[0], L1 = d === 'AC' ? a : b;
        const fig = svg(280, 160, `Parallélogramme ABCD de centre O. ${versMoitie ? `${d} = ${2 * L1} cm` : `O${m} = ${L1} cm`}.`, base + L(...P.A, ...P.C, { c: d === 'AC' ? RED : INK }) + L(...P.B, ...P.D, { c: d === 'BD' ? RED : INK }) + dot(...O) + T(140, 108, 'O')
          + T(140, 155, versMoitie ? `${d} = ${2 * L1} cm` : `O${m} = ${L1} cm`, { s: 13, c: RED }));
        return exo({
          title: 'Diagonales d\'un parallélogramme sur une figure', skill: 'Utiliser le centre d\'un parallélogramme',
          statement: `${fig}$ABCD$ est un parallélogramme de centre $O$. Combien mesure $${versMoitie ? `O${m}` : d}$, en centimètres ?`, answer: String(versMoitie ? L1 : 2 * L1),
          hint1: 'Que représente le point $O$ pour chaque diagonale ?', hint2: 'Les diagonales d\'un parallélogramme se coupent en leur milieu.',
          solution: versMoitie ? `$O$ est le milieu de $[${d}]$ : $O${m} = ${2 * L1} \\div 2 = ${L1}$ cm.` : `$O$ est le milieu de $[${d}]$ : $${d} = 2 \\times ${L1} = ${2 * L1}$ cm.`
        });
      }
      const x = rnd(48, 72), v = pick(['B', 'C', 'D']);
      const fig = svg(280, 160, `Parallélogramme ABCD. Angle A : ${x} degrés.`, base + `<path d="M 65 135 A 30 30 0 0 0 ${R(35 + 30 * Math.cos(Math.atan2(100, 60)))} ${R(135 - 30 * Math.sin(Math.atan2(100, 60)))}" fill="none" stroke="${RED}" stroke-width="2"/>` + T(84, 122, `${x}°`, { s: 13, c: RED }));
      return exo({
        title: 'Angles d\'un parallélogramme sur une figure', skill: 'Calculer les angles d\'un parallélogramme',
        statement: `${fig}$ABCD$ est un parallélogramme (la figure n'est pas à l'échelle). Combien mesure l'angle de sommet $${v}$, en degrés ?`, answer: String(v === 'C' ? x : 180 - x),
        hint1: `L'angle de sommet $${v}$ est-il opposé à celui de sommet $A$, ou voisin ?`, hint2: 'Deux angles opposés sont égaux ; deux angles qui se suivent ont pour somme $180^\\circ$.',
        solution: v === 'C' ? `$C$ est le sommet opposé à $A$ : les deux angles sont égaux, et l'angle mesure $${x}^\\circ$.` : `$A$ et $${v}$ sont deux sommets qui se suivent : la somme des angles est $180^\\circ$, et $180 - ${x} = ${180 - x}^\\circ$.`
      });
    },

    schema_5D2(tier) {
      if (tier > 2) return null;
      const n = pick([6, 8, 10, 12]), k = rnd(2, n - 2), set = G.shuffle(Array.from({ length: n }, (_, i) => i)).slice(0, k);
      let body = '';
      for (let i = 0; i < n; i++) {
        const g = set.includes(i), [x, y] = polar(110, 100, 60, 360 * (i + 0.5) / n);
        body += sector(110, 100, 85, 360 * i / n, 360 * (i + 1) / n, g ? BLUE : 'none', g ? 0.4 : 0) + T(x, y + 5, g ? 'G' : 'P', { s: 14 });
      }
      const non = tier === 2, f = non ? n - k : k;
      return exo({
        title: non ? 'Roue équilibrée : probabilité de perdre' : 'Roue équilibrée : probabilité de gagner', skill: 'Calculer une probabilité en comptant des secteurs',
        statement: `${svg(220, 205, `Roue partagée en ${n} secteurs égaux : ${Array.from({ length: n }, (_, i) => (set.includes(i) ? 'G' : 'P')).join(' ')}.`, body + `<polygon points="110,8 103,-4 117,-4" fill="${RED}"/>`)}On fait tourner cette roue : tous les secteurs sont égaux. $G$ signifie « gagné » et $P$ « perdu ». Quelle est la probabilité de ${non ? 'perdre' : 'gagner'} ?${FRACTION}`, answer: qa(f, n),
        hint1: 'Compte les secteurs qui conviennent, puis tous les secteurs.', hint2: 'Les secteurs ont tous la même probabilité : le nombre total va au dénominateur.',
        solution: `Il y a $${n}$ secteurs égaux, dont $${f}$ secteurs $${non ? 'P' : 'G'}$. La probabilité est $${fr(f, n)}$${G.gcd(f, n) > 1 ? ` $= ${ff(f, n)}$` : ''}.`
      });
    },

    schema_4D2(tier) {
      if (tier > 3) return null;
      const [a, b] = pick([36, 40, 45, 54, 60, 72, 80, 90, 100, 108, 126, 135, 140, 144, 150, 162, 180, 198, 210].flatMap((u, i, V) => V.filter((v) => V.includes(360 - u - v) && new Set([u, v, 360 - u - v]).size === 3).map((v) => [u, v]))), c = 360 - a - b;
      const parts = [['rouge', a], ['bleu', b], ['vert', c]], cache = tier === 1 ? '' : 'vert', q = tier === 1 ? pick(['rouge', 'bleu', 'vert']) : 'vert';
      let t = 0, body = '';
      parts.forEach(([name, w], i) => {
        const [x, y] = polar(120, 105, 58, t + w / 2);
        body += sector(120, 105, 90, t, t + w, [RED, BLUE, 'var(--success, #16a34a)'][i], 0.3) + T(x, y, name, { s: 13 }) + T(x, y + 15, name === cache ? '?' : `${w}°`, { s: 13 });
        t += w;
      });
      const val = { rouge: a, bleu: b, vert: c }[q];
      return exo({
        title: 'Roue à secteurs inégaux : lire les angles', skill: 'Relier l\'angle d\'un secteur et une probabilité',
        statement: `${svg(240, 205, `Roue à trois secteurs. rouge : ${a} degrés ; bleu : ${b} degrés ; vert : ${cache ? '?' : `${c} degrés`}.`, body)}La probabilité d'obtenir une couleur est proportionnelle à l'angle de son secteur. Quelle est la probabilité d'obtenir ${q} ?${FRACTION}`, answer: qa(val, 360),
        hint1: 'Quelle fraction du disque ce secteur occupe-t-il ?', hint2: 'Un tour complet mesure $360^\\circ$.',
        solution: `${cache ? `Le secteur vert mesure $360 - ${a} - ${b} = ${c}^\\circ$.\n\n` : ''}Le secteur ${q} occupe $${val}^\\circ$ sur $360^\\circ$ : la probabilité est $${fr(val, 360)} = ${ff(val, 360)}$.`
      });
    },

    schema_5N3(tier) {
      if (tier === 1 || tier > 3) return null;
      const d = pick([2, 3, 4, 5]), k = pick([2, 3, 4].filter((m) => m * d <= 12)), n = k * d, a = rnd(1, d - 1), c = rnd(1, n - 1, [a * k]);
      const plus = tier === 2 || a * k < c, s = plus ? a * k + c : a * k - c;
      const fig = svg(340, 130, `Deux bandes de même longueur. Bande 1 : ${a} parts coloriées sur ${d}. Bande 2 : ${c} parts coloriées sur ${n}.`,
        this._schemaBande(20, 16, 300, 34, d, a, BLUE) + this._schemaBande(20, 74, 300, 34, n, c, RED) + T(170, 66, 'même unité', { s: 12, w: 500, c: SOFT }));
      return exo({
        title: plus ? 'Additionner deux bandes coloriées' : 'Comparer deux bandes coloriées', skill: 'Additionner ou soustraire des fractions à l\'aide d\'un schéma',
        statement: `${fig}Les deux bandes ont la même longueur : elle représente $1$. ${plus ? 'Quelle fraction obtient-on en ajoutant les deux parties coloriées ?' : 'De quelle fraction la partie coloriée de la première bande dépasse-t-elle celle de la seconde ?'}\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*`, answer: qa(s, n),
        hint1: 'Écris la fraction coloriée de chaque bande.', hint2: `Une part de la première bande est aussi longue que combien de parts de la seconde ?`,
        solution: `Première bande : $${fr(a, d)}$. Seconde bande : $${fr(c, n)}$.\n\nUne part de la première vaut $${k}$ parts de la seconde : $${fr(a, d)} = ${fr(a * k, n)}$.\n\n$${fr(a * k, n)} ${plus ? '+' : '-'} ${fr(c, n)} = ${fr(s, n)}$${G.gcd(s, n) > 1 ? ` $= ${ff(s, n)}$` : ''}.`
      });
    },

    schema_4N5(tier) {
      if (tier > 3) return null;
      const k = rnd(2, 9), a = rnd(2, 9), x = rnd(2, 9), S = k * (x + a);
      const body = rect(50, 34, 130, 90, BLUE) + rect(180, 34, 90, 90, RED) + T(115, 26, 'x') + T(225, 26, String(a)) + T(36, 84, String(k));
      if (tier === 3) {
        return exo({
          title: 'Trouver x à partir d\'une aire', skill: 'Mettre en équation à l\'aide d\'une figure',
          statement: `${svg(300, 150, `Rectangle de largeur ${k} partagé en deux rectangles de longueurs x et ${a}. Aire totale ${S}.`, body + T(160, 144, `aire totale : ${S}`, { s: 13 }))}L'aire totale de ce rectangle est $${S}$. Combien vaut $x$ ?`, answer: String(x),
          hint1: 'Écris l\'aire totale en fonction de $x$.', hint2: `La longueur totale est $x + ${a}$, la largeur est $${k}$.`,
          solution: `$${k}(x + ${a}) = ${S}$, donc $x + ${a} = ${S} \\div ${k} = ${S / k}$ et $x = ${S / k} - ${a} = ${x}$.\n\nOn peut aussi développer : $${k}x + ${k * a} = ${S}$.`
        });
      }
      return exo({
        title: 'Développer avec un rectangle partagé', skill: 'Développer un produit à l\'aide d\'une aire', answerType: 'developpement', placeholder: 'Par exemple 3x + 12',
        statement: `${svg(300, 140, `Rectangle de largeur ${k} partagé en deux rectangles de longueurs x et ${a}.`, body)}Ce rectangle a pour aire $${k}(x + ${a})$. Écrire cette aire sous forme développée.`, answer: `${k}x + ${k * a}`,
        hint1: 'Calcule l\'aire de chacun des deux petits rectangles.', hint2: `Le premier a pour côtés $${k}$ et $x$. Et le second ?`,
        solution: `Aire du premier rectangle : $${k} \\times x = ${k}x$. Aire du second : $${k} \\times ${a} = ${k * a}$.\n\nDonc $${k}(x + ${a}) = ${k}x + ${k * a}$ : $${k}$ multiplie les **deux** termes.`
      });
    },

    schema_N2(tier) {
      if (tier > 3) return null;
      const a = rnd(2, tier === 3 ? 12 : 9), b = tier === 3 ? a : rnd(2, 9, [a]), k = tier === 3 ? pick([1, 2, 3, 4, 5].filter((n) => n !== a && n * n !== a)) : 1, kx = `${k > 1 ? k : ''}x`; // n² = a écarté : deux aires auraient la même écriture
      const body = (vals) => rect(50, 34, 120, 90, BLUE) + rect(170, 34, 80, 90, RED) + rect(50, 124, 120, 60, RED) + rect(170, 124, 80, 60, SOFT)
        + T(110, 26, kx) + T(210, 26, String(a)) + T(k > 1 ? 32 : 36, 84, kx) + T(36, 159, String(b)) + T(110, 84, vals[0]) + T(210, 84, vals[1]) + T(110, 159, vals[2]) + T(210, 159, vals[3]);
      const label = `${tier === 3 ? 'Carré' : 'Rectangle'} de côtés ${kx} + ${a} et ${kx} + ${b}, partagé en quatre rectangles.`;
      if (tier === 1) {
        const i = rnd(1, 3), v = ['x²', `${a}x`, `${b}x`, String(a * b)], ans = v[i], shown = v.map((e, j) => (j === i ? '?' : e));
        return exo({
          title: 'Aire manquante dans un produit de sommes', skill: 'Relier double distributivité et aires',
          statement: `${svg(280, 200, `${label} Aires : ${shown.join(' ; ')}.`, body(shown))}Le grand rectangle a pour aire $(x + ${a})(x + ${b})$. Quelle est l'aire marquée d'un point d'interrogation ?`, answer: ans, answerType: i === 3 ? undefined : 'developpement', placeholder: i === 3 ? 'Un nombre' : 'Par exemple 5x',
          hint1: 'Lis les deux côtés de ce petit rectangle.', hint2: 'L\'aire est le produit de la longueur indiquée en haut par celle indiquée à gauche.',
          solution: `Ce rectangle a pour côtés $${i === 2 ? 'x' : a}$ et $${i === 1 ? 'x' : b}$ : son aire est $${ans}$.\n\nEn ajoutant les quatre aires : $(x + ${a})(x + ${b}) = x^2 + ${a}x + ${b}x + ${a * b} = x^2 + ${a + b}x + ${a * b}$.`
        });
      }
      return exo({
        title: tier === 3 ? 'Le carré d\'une somme sur une figure' : 'Développer deux parenthèses avec une figure', skill: 'Relier double distributivité et aires', answerType: 'developpement', placeholder: 'Par exemple x^2 + 5x + 6',
        statement: `${svg(280, 200, label, body(['', '', '', '']))}${tier === 3 ? `Ce carré a pour côté $${kx} + ${a}$, donc pour aire $(${kx} + ${a})^2$.` : `Ce rectangle a pour aire $(x + ${a})(x + ${b})$.`} Écrire cette aire sous forme développée et réduite.`, answer: `${k > 1 ? k * k : ''}x^2 + ${k * (a + b)}x + ${a * b}`,
        hint1: 'Calcule l\'aire de chacune des quatre parties.', hint2: 'Deux des quatre parties ont une aire de la forme « nombre fois $x$ » : on peut les réunir.',
        solution: `Les quatre aires sont $${k > 1 ? `${kx} \\times ${kx} = ${k * k}` : ''}x^2$, $${k * a}x$, $${k * b}x$ et $${a * b}$.\n\nLeur somme est $${k > 1 ? k * k : ''}x^2 + ${k * (a + b)}x + ${a * b}$.${tier === 3 ? ` Les deux rectangles de même aire $${k * a}x$ donnent le **double produit** $2 \\times ${a} \\times ${kx}$.` : ''}`
      });
    },

    schema_1G2(tier) {
      if (tier > 3) return null;
      const horizontal = tier === 1;
      const u = horizontal ? [rnd(2, 5), 0] : [rnd(1, 5), rnd(-2, 3, [0])], v = [rnd(-3, 5, [0]), rnd(1, 4)];
      if (u[0] * v[1] === u[1] * v[0]) return this.schema_1G2(tier);
      const { X, Y, body, w, h } = plane(-4, 6, -3, 5, 26, 'A'), s = u[0] * v[0] + u[1] * v[1];
      const lab = ([x, y], n) => { const l = Math.hypot(x, y); return T(X(x + 0.45 * x / l) + 4, Y(y + 0.45 * y / l) + (y ? 5 : -7), n); };
      const fig = svg(w, h, `Repère orthonormé quadrillé. A(0 ; 0), B(${u.join(' ; ')}), C(${v.join(' ; ')}). Vecteurs AB et AC.`, body + arrow(X(0), Y(0), X(u[0]), Y(u[1]), BLUE) + arrow(X(0), Y(0), X(v[0]), Y(v[1]), RED) + lab(u, 'B') + lab(v, 'C'));
      return exo({
        title: horizontal ? 'Produit scalaire par projection sur un quadrillage' : 'Produit scalaire lu sur un quadrillage', skill: 'Calculer un produit scalaire à partir d\'une figure',
        statement: `${fig}Le repère est orthonormé et les points sont sur des nœuds du quadrillage. Calculer $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.`, answer: String(s),
        hint1: horizontal ? 'Projette $C$ sur la droite $(AB)$ : où tombe le projeté $H$ ?' : 'Lis les coordonnées des deux vecteurs.', hint2: horizontal ? '$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\overrightarrow{AB} \\cdot \\overrightarrow{AH}$ : le signe dépend du sens des deux vecteurs.' : 'Dans un repère orthonormé, $\\vec{u} \\cdot \\vec{v} = xx\' + yy\'$.',
        solution: horizontal ? `Le projeté orthogonal de $C$ sur $(AB)$ est $H(${v[0]} ; 0)$, et $\\overrightarrow{AH}$ est ${v[0] > 0 ? 'de même sens que' : 'de sens contraire à'} $\\overrightarrow{AB}$.\n\n$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${v[0] < 0 ? '-' : ''}${u[0]} \\times ${Math.abs(v[0])} = ${s}$.`
          : `On lit $\\overrightarrow{AB}(${u.join(' ; ')})$ et $\\overrightarrow{AC}(${v.join(' ; ')})$.\n\n$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${u[0]} \\times ${v[0] < 0 ? `(${v[0]})` : v[0]} + ${u[1] < 0 ? `(${u[1]})` : u[1]} \\times ${v[1]} = ${s}$.${s === 0 ? ' Les vecteurs sont orthogonaux.' : ''}`
      });
    },

    schema_1G3(tier) {
      if (tier > 3) return null;
      const obtus = tier > 1 && Math.random() < 0.6, t = obtus ? 120 : 60, b = rnd(2, 9), c = rnd(3, 9, [b]), S = b * b + c * c + (obtus ? b * c : -b * c);
      const m = 120 / Math.max(b, c), dx = c * m, ax = obtus ? 90 : 45, ay = 150, cx = ax + b * m * Math.cos(t * Math.PI / 180), cy = ay - b * m * Math.sin(t * Math.PI / 180);
      const nb = Math.hypot(cy - ay, cx - ax);
      const fig = svg(280, 196, `Triangle ABC. AB = ${c}, AC = ${b}, angle A : ${t} degrés.`, `<polygon points="${R(ax)},${ay} ${R(ax + dx)},${ay} ${R(cx)},${R(cy)}" fill="${BLUE}" fill-opacity="0.08" stroke="${INK}" stroke-width="2"/>`
        + `<path d="M ${R(ax + 22)} ${ay} A 22 22 0 0 0 ${R(ax + 22 * (cx - ax) / nb)} ${R(ay + 22 * (cy - ay) / nb)}" fill="none" stroke="${RED}" stroke-width="2"/>`
        + T(ax - 12, ay + 10, 'A') + T(ax + dx + 12, ay + 10, 'B') + T(cx, cy - 9, 'C') + T(ax + dx / 2, ay + 19, String(c)) + T((ax + cx) / 2 - 13, (ay + cy) / 2 + (obtus ? 12 : -2), String(b)) + (obtus || dx < 75 ? T(ax + dx / 2, ay + 38, `angle A : ${t}°`, { s: 13, c: RED }) : T(ax + 40, ay - 12, `${t}°`, { s: 13, c: RED })));
      return exo({
        title: 'Al-Kashi sur une figure', skill: 'Appliquer la formule d\'Al-Kashi à partir d\'une figure',
        statement: `${fig}Calculer $BC^2$.`, answer: String(S),
        hint1: 'Quels côtés encadrent l\'angle donné ?', hint2: `$BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos(\\widehat{A})$, avec $\\cos(${t}^\\circ) = ${obtus ? '-0{,}5' : '0{,}5'}$.`,
        solution: `$BC^2 = ${c}^2 + ${b}^2 - 2 \\times ${c} \\times ${b} \\times ${obtus ? '(-0{,}5)' : '0{,}5'} = ${b * b + c * c} ${obtus ? '+' : '-'} ${b * c} = ${S}$.${obtus ? ' L\'angle est obtus : $BC$ est plus long que dans un triangle rectangle.' : ''}`
      });
    },

    schema_TG1(tier) {
      if (tier > 2) return null;
      const edges = ['AB', 'BC', 'CD', 'AD', 'AE', 'BF', 'CG', 'DH', 'EF', 'FG', 'GH', 'EH'], e = pick(tier === 1 ? [...edges, 'AC', 'BD', 'BE', 'BG', 'CF', 'CH', 'DG', 'AH', 'EG', 'FH', 'BH', 'CE', 'DF'] : edges), p1 = pos(CUBE[e[0]]), p2 = pos(CUBE[e[1]]), diag = !edges.includes(e), vu = ['BE', 'BG', 'CF', 'EG', 'FH'].includes(e);
      const I = CUBE[e[0]].map((v, i) => (v + CUBE[e[1]][i]) / 2), [ix, iy] = pos(I);
      const from = pick('ABCDEFGH'.split('').filter((k) => tier === 1 || !e.includes(k))), P = tier === 1 ? [0, 0, 0] : CUBE[from], V = I.map((v, i) => v - P[i]);
      const s = (x) => (Number.isInteger(x) ? String(x) : `${x < 0 ? '-' : ''}1/2`), tx = (x) => (Number.isInteger(x) ? String(x) : `${x < 0 ? '-' : ''}\\frac{1}{2}`);
      const fig = cube(`Cube ABCDEFGH. I est le milieu de [${e}].${diag ? ` Ce segment est tracé${vu ? '' : ' en pointillés'}.` : ''}`, `${diag ? `<line x1="${R(p1[0])}" y1="${R(p1[1])}" x2="${R(p2[0])}" y2="${R(p2[1])}" stroke="${RED}" stroke-width="1.8"${vu ? '' : ' stroke-dasharray="6 4"'}/>` : ''}<circle cx="${R(ix)}" cy="${R(iy)}" r="4.5" fill="${RED}"/>` + T(ix + 11, iy + ((p2[0] - p1[0]) * (p2[1] - p1[1]) < 0 ? 16 : -7), 'I', { c: RED }));
      return exo({
        title: tier === 1 ? 'Coordonnées d\'un milieu dans un cube' : 'Coordonnées d\'un vecteur dans un cube', skill: 'Se repérer dans un cube',
        statement: `${fig}$ABCDEFGH$ est un cube et $I$ est le milieu de $[${e}]$. Dans le repère $(A ; \\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE})$, quelles sont les coordonnées ${tier === 1 ? 'du point $I$' : `du vecteur $\\overrightarrow{${from}I}$`} ?\n\n*Écrire (x;y;z), par exemple (1;0;1/2).*`, answer: `(${V.map(s).join(';')})`, placeholder: '(x;y;z)',
        hint1: `Pour aller de $${tier === 1 ? 'A' : from}$ à $I$, quels chemins parallèles aux trois arêtes issues de $A$ faut-il suivre ?`, hint2: tier === 1 ? `Écris d'abord les coordonnées de $${e[0]}$ et de $${e[1]}$.` : `Écris les coordonnées de $I$ et de $${from}$, puis soustrais.`,
        solution: `$${e[0]}(${CUBE[e[0]].join(' ; ')})$ et $${e[1]}(${CUBE[e[1]].join(' ; ')})$, donc $I\\left(${I.map(tx).join(' ; ')}\\right)$.${tier === 1 ? '' : `\n\n$${from}(${P.join(' ; ')})$, donc $\\overrightarrow{${from}I}\\left(${V.map(tx).join(' ; ')}\\right)$.`}`
      });
    },

    schema_TG2(tier) {
      if (tier > 3) return null;
      const a = rnd(2, 6), sub = (p, q) => CUBE[q].map((v, i) => v - CUBE[p][i]), K = Object.keys(CUBE);
      const o = pick(K), p = pick(K.filter((k) => k !== o)), q = pick(K.filter((k) => k !== o && k !== p)), u = sub(o, p), v = sub(o, q), d = u.reduce((s, x, i) => s + x * v[i], 0);
      const lu = u.reduce((s, x) => s + x * x, 0), lv = v.reduce((s, x) => s + x * x, 0);
      if ((tier === 1 && (lu + lv > 3 || (d === 0 && rnd(1, 3) > 1))) || (tier > 1 && lu + lv < 3)) return this.schema_TG2(tier);
      const [ox, oy] = pos(CUBE[o]), [px, py] = pos(CUBE[p]), [qx, qy] = pos(CUBE[q]);
      const fig = cube(`Cube ABCDEFGH d'arête ${a}. Vecteurs ${o}${p} et ${o}${q}.`, arrow(ox, oy, px, py, BLUE) + arrow(ox, oy, qx, qy, RED));
      return exo({
        title: 'Produit scalaire dans un cube', skill: 'Calculer un produit scalaire dans l\'espace à partir d\'une figure',
        statement: `${fig}$ABCDEFGH$ est un cube d'arête $${a}$. Calculer $\\overrightarrow{${o}${p}} \\cdot \\overrightarrow{${o}${q}}$.`, answer: String(d * a * a),
        hint1: 'Décompose chaque vecteur le long des arêtes du cube, avec la relation de Chasles.', hint2: 'Deux arêtes perpendiculaires ont un produit scalaire nul ; une arête par elle-même donne le carré de sa longueur.',
        solution: `Dans le repère orthonormé porté par les arêtes issues de $A$, l'unité étant $1$ : $\\overrightarrow{${o}${p}}(${u.map((x) => x * a).join(' ; ')})$ et $\\overrightarrow{${o}${q}}(${v.map((x) => x * a).join(' ; ')})$.\n\nLe produit scalaire est $${u.map((x, i) => `${x * a < 0 ? `(${x * a})` : x * a} \\times ${v[i] * a < 0 ? `(${v[i] * a})` : v[i] * a}`).join(' + ')} = ${d * a * a}$.${d === 0 ? ' Les vecteurs sont orthogonaux.' : ''}`
      });
    },

    schema_TX2(tier) {
      if (tier > 2) return null;
      // Palier 1 : le module change d'un tirage à l'autre (5, 10, 13, 15 ou 17), le cadre s'adapte
      const [p, q, u] = tier === 1 ? pick([[3, 4, 24], [6, 8, 22], [5, 12, 17], [9, 12, 17], [8, 15, 15]]) : [3, 4, 24], tourne = Math.random() < 0.5, sens = () => pick([1, -1]);
      const x = sens() * (tourne ? q : p), y = sens() * (tourne ? p : q), r = Math.hypot(x, y), bord = (v) => [Math.min(v, 0) - 2, Math.max(v, 0) + 2];
      const { X, Y, body, w, h } = tier === 1 ? plane(...bord(x), ...bord(y), u) : plane(-5, 5, -5, 5, 24);
      const cinq = (v) => [-15, -10, -5, 5, 10, 15].filter((n) => n > bord(v)[0] && n < bord(v)[1]), reperes = tier === 1 ? cinq(x).map((n) => L(X(n), Y(0) - 4, X(n), Y(0) + 4, { w: 1.6 }) + T(X(n), Y(0) + (y > 0 ? 17 : -9), String(n).replace('-', '−'), { s: 12 })).join('') + cinq(y).map((n) => L(X(0) - 4, Y(n), X(0) + 4, Y(n), { w: 1.6 }) + T(X(0) + (x > 0 ? -18 : 18), Y(n) + 4, String(n).replace('-', '−'), { s: 12 })).join('') : '';
      const fig = svg(w, h, `Plan complexe quadrillé. Point M(${x} ; ${y}).${tier === 1 ? ` Graduations écrites sur les axes : ${[1, ...cinq(x), ...cinq(y)].join(', ').replace(/-/g, '−')}.` : ''}`, body + reperes + L(X(0), Y(0), X(x), Y(y), { c: BLUE }) + L(X(x), Y(0), X(x), Y(y), { d: '4 4', c: SOFT, w: 1.4 }) + L(X(0), Y(y), X(x), Y(y), { d: '4 4', c: SOFT, w: 1.4 }) + dot(X(x), Y(y)) + T(X(x) + (x > 0 ? 12 : -12), Y(y) + (y > 0 ? -5 : 14), 'M'));
      if (tier === 1) {
        return exo({
          title: 'Module lu dans le plan complexe', skill: 'Interpréter géométriquement un module',
          statement: `${fig}Le point $M$ a pour affixe $z$. Calculer $|z|$.`, answer: String(r),
          hint1: 'Quelle distance le module de $z$ mesure-t-il ?', hint2: 'Lis les coordonnées de $M$, puis utilise le théorème de Pythagore.',
          solution: `On lit $z = ${x} ${y < 0 ? '-' : '+'} ${Math.abs(y)}i$.\n\n$|z| = OM = \\sqrt{${x < 0 ? `(${x})` : x}^2 + ${y < 0 ? `(${y})` : y}^2} = \\sqrt{${r * r}} = ${r}$.`
        });
      }
      const im = Math.random() < 0.5;
      return exo({
        title: 'Multiplier par i dans le plan complexe', skill: 'Interpréter géométriquement la multiplication par i',
        statement: `${fig}Le point $M$ a pour affixe $z$. Quelle est la partie ${im ? 'imaginaire' : 'réelle'} de $iz$ ?`, answer: String(im ? x : -y),
        hint1: 'Multiplier par $i$ fait tourner $M$ d\'un quart de tour autour de $O$, dans le sens direct.', hint2: 'Lis $z = a + ib$, puis développe $i(a + ib)$ avec $i^2 = -1$.',
        solution: `On lit $z = ${x} ${y < 0 ? '-' : '+'} ${Math.abs(y)}i$.\n\n$iz = ${x}i ${y < 0 ? '-' : '+'} ${Math.abs(y)}i^2 = ${-y} ${x < 0 ? '-' : '+'} ${Math.abs(x)}i$ : la partie ${im ? 'imaginaire' : 'réelle'} est $${im ? x : -y}$.\n\nSur la figure, l'image de $M$ s'obtient par un quart de tour autour de $O$.`
      });
    },

    schema_1S2(tier) {
      if (tier > 3) return null;
      const xs = tier === 1 ? [0, 1, 2, 3] : pick([[-2, 0, 1, 5], [-3, -1, 2, 4], [-1, 1, 3, 6], [-4, 1, 2, 3]]), t = tier === 3 ? xs[pick([1, 2])] : null;
      const valeurE = (q) => xs.reduce((s, x, i) => s + x * q[i], 0), somme = xs.reduce((s, x) => s + x, 0);
      // L'espérance n'est ni la moyenne simple, ni la valeur la plus probable ; la probabilité demandée n'est pas 0,5
      let p, E;
      do {
        p = pick([[1, 2, 3, 4], [1, 2, 2, 5], [1, 1, 3, 5], [2, 2, 2, 4]]).map((v) => [Math.random(), v]).sort((u, v) => u[0] - v[0]).map((u) => u[1]);
        E = valeurE(p);
      } while (4 * E === 10 * somme || E === 0 || E === 10 * xs[p.indexOf(Math.max(...p))] || (t !== null && [p.reduce((s, q, i) => s + (xs[i] >= t ? q : 0), 0), p.reduce((s, q, i) => s + (xs[i] <= t ? q : 0), 0)].some((x, i, u) => x === 5 || x === u[1 - i])));
      const X = (i) => 70 + 58 * i, Y = (v) => 160 - 24 * v;
      let body = '';
      for (let v = 0; v <= 5; v++) body += L(40, Y(v), 280, Y(v), { c: SOFT, w: 0.6 }) + T(32, Y(v) + 4, v === 0 ? '0' : `0,${v}`, { s: 12, w: 500, a: 'end' });
      xs.forEach((x, i) => { body += rect(X(i) - 8, Y(p[i]), 16, 24 * p[i], BLUE, { f: 0.5 }) + T(X(i), 178, String(x).replace('-', '−'), { s: 13 }); });
      body += L(40, Y(0), 280, Y(0)) + L(40, Y(0), 40, Y(5.4));
      const fig = svg(300, 188, `Diagramme en bâtons d'une loi. ${xs.map((x, i) => `P(X = ${x}) = 0,${p[i]}`).join(' ; ')}.`, body);
      const cumul = p.reduce((s, q, i) => s + (xs[i] >= t ? q : 0), 0);
      if (tier === 3) {
        return exo({
          title: 'Probabilité lue sur un diagramme en bâtons', skill: 'Lire une loi de probabilité sur un diagramme',
          statement: `${fig}Ce diagramme donne la loi d'une variable aléatoire $X$. Calculer $P(X \\geqslant ${t})$, en écriture décimale.`, answer: G.formatDecimal(cumul / 10, { text: true }),
          hint1: `Quelles valeurs de $X$ sont supérieures ou égales à $${t}$ ?`, hint2: 'Additionne les hauteurs des bâtons qui conviennent.',
          solution: `$P(X \\geqslant ${t}) = ${xs.map((x, i) => [x, p[i]]).filter(([x]) => x >= t).map(([, q]) => `0{,}${q}`).join(' + ')} = ${G.formatDecimal(cumul / 10)}$.`
        });
      }
      return exo({
        title: 'Espérance lue sur un diagramme en bâtons', skill: 'Calculer une espérance à partir d\'un diagramme',
        statement: `${fig}Ce diagramme donne la loi d'une variable aléatoire $X$. Calculer $E(X)$, en écriture décimale.`, answer: G.formatDecimal(E / 10, { text: true }),
        hint1: 'Lis la probabilité de chaque valeur : la somme doit être égale à $1$.', hint2: 'Multiplie chaque valeur par sa probabilité, puis ajoute les produits.',
        solution: `$E(X) = ${xs.map((x, i) => `${x < 0 && i ? `(${x})` : x} \\times 0{,}${p[i]}`).join(' + ')} = ${G.formatDecimal(E / 10)}$.`
      });
    },

    schema_2S2(tier) { return tier > 3 ? null : arbreEffectifs('2S2', tier); },
    schema_1S1(tier) { return tier > 3 ? null : arbreEffectifs('1S1', tier); },
    schema_1TC3(tier) { return tier > 3 ? null : arbreEffectifs('1TC3', tier); },
    schema_1T7(tier) { return tier > 3 ? null : arbreEffectifs('1T7', tier); }
  });
})();
