/**
 * Boîte à outils des chapitres — L'Établi des Maths
 *
 * Pour les exercices propres à un chapitre (js/familles/<id>.js) et les cours (js/data/cours/<id>.js) :
 *   G.atelier : hasard, écriture des nombres, formes de question ;      G.atelierFigures : dessin, triangle, droite graduée, repère… ;
 *   G.atelierTableaux : arbre pondéré, tableaux de signes et de variations ;      G.atelierSolides : pavé, cylindre, cône, pyramide, boule.
 * Déclaré en tête de chaque niveau du bloc level-bundles ; build_chapters.js ne livre à une classe que ce que ses chapitres utilisent.
 *
 * Figures : fig(description, dessin) calcule son cadre d'après le contenu, rien n'est donc coupé ; 345 de large au plus (un téléphone),
 * couleurs C.* lisibles en thème clair et sombre. La description (aria-label) dit exactement ce qui est tracé : elle sert aux lecteurs
 * d'écran et au recalcul des tests. Dans un dessin, les y descendent et le texte est brut (« 3/4 », pas de LaTeX).
 * Test : scripts/tests/test_atelier.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;

  // ------------------------------------------------------------------ hasard
  const rnd = (a, b, sauf = []) => G.randInt(a, b, sauf);
  const pick = (liste) => G.randChoice(liste);
  const melange = (liste) => G.shuffle(liste.slice());
  /** n éléments différents d'une liste */
  const tire = (liste, n) => melange(liste).slice(0, n);
  /** Premier tirage qui convient : cherche(() => [rnd(2, 9), rnd(2, 9)], ([a, b]) => a !== b) */
  const cherche = (tirage, convient) => {
    // les plus exigeants demandent 400 essais en moyenne : la limite, très au-dessus, n'arrête qu'une condition impossible
    for (let i = 0; i < 100000; i++) { const x = tirage(); if (convient(x)) return x; }
    throw new Error('cherche : aucun tirage ne convient');
  };
  const PRENOMS = ['Lina:elle', 'Adam:il', 'Inès:elle', 'Sami:il', 'Jade:elle', 'Tom:il', 'Nour:elle', 'Malo:il', 'Alice:elle', 'Yanis:il', 'Zoé:elle', 'Rayan:il', 'Chloé:elle', 'Noé:il', 'Emma:elle', 'Paul:il'];
  /** { nom: 'Inès', de: "d'Inès", que: "qu'Inès", il: 'elle', e: 'e' } ; prenoms(2) en donne deux différents */
  const prenoms = (n) => tire(PRENOMS, n).map((s) => {
    const [nom, il] = s.split(':'), voyelle = /^[AEIOUYÉÈ]/.test(nom) && !/^Y[aeo]/.test(nom);
    return { nom, il, e: il === 'elle' ? 'e' : '', de: voyelle ? `d'${nom}` : `de ${nom}`, que: voyelle ? `qu'${nom}` : `que ${nom}` };
  });
  const prenom = () => prenoms(1)[0];

  // ------------------------------------------------------------------ écriture en LaTeX (à placer entre des dollars)
  const milliers = (s, sep) => s.replace(/^(-?)(\d{4,})/, (m, a, b) => a + b.replace(/\B(?=(\d{3})+$)/g, sep));
  /** 12500.5 donne 12\,500{,}5 */
  const nb = (x) => milliers(G.formatDecimal(x), '\\,');
  /** Le même nombre dans une phrase ou une figure : 12 500,5 ; vrai signe moins */
  const txt = (x) => milliers(G.formatDecimal(x, { text: true }), '\u202f').replace('-', '\u2212');
  /** Fraction simplifiée, ou entier : fr(-6, 8) donne -\dfrac{3}{4} */
  const fr = (n, d = 1) => {
    const [a, b] = G.simplifyFraction(n, d);
    return b === 1 ? nb(a) : `${a < 0 ? '-' : ''}\\dfrac{${nb(Math.abs(a))}}{${nb(b)}}`;
  };
  /** Fraction telle quelle, signe devant : frac(6, 8) donne \dfrac{6}{8} */
  const frac = (n, d) => `${n * d < 0 ? '-' : ''}\\dfrac{${nb(Math.abs(n))}}{${nb(Math.abs(d))}}`;
  const neg = (x) => (typeof x === 'string' ? /^\s*-/.test(x) : x < 0);
  const abs = (x) => (typeof x === 'string' ? x.replace(/^\s*-\s*/, '') : nb(Math.abs(x)));
  /** Entre parenthèses s'il est négatif : nombre ou texte LaTeX */
  const par = (x) => (neg(x) ? (/frac/.test(x) ? `\\left(-${abs(x)}\\right)` : `(-${abs(x)})`) : abs(x));
  /** Avec son signe, à la suite d'un calcul : + 3 ou - 3 */
  const plus = (x) => `${neg(x) ? '-' : '+'} ${abs(x)}`;
  /** Coefficients du plus haut degré au terme constant, nombres ou textes LaTeX : poly([3, 0, -4]) donne 3x^2 - 4 */
  const poly = (c, x = 'x') => {
    let s = '';
    c.forEach((a, i) => {
      const k = c.length - 1 - i, v = abs(a);
      if (v === '0') return;
      const m = k ? `${v === '1' ? '' : v}${x}${k > 1 ? `^${k > 9 ? `{${k}}` : k}` : ''}` : v;
      s += s ? ` ${neg(a) ? '-' : '+'} ${m}` : (neg(a) ? '-' : '') + m;
    });
    return s || '0';
  };
  /** Énumération : a, b et c */
  const liste = (l, mot = 'et') => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} ${mot} ${l[l.length - 1]}`);
  /** Accord : pl(3, 'bille') donne billes ; pl(2, 'œil', 'yeux') */
  const pl = (n, un, des) => (Math.abs(n) >= 2 ? des || `${un}s` : un);

  // ------------------------------------------------------------------ réponses attendues, comme l'élève les écrit
  /** rep(6, 8) donne « 3/4 » ; rep(2.5) donne « 2,5 » */
  const rep = (n, d) => (d === undefined ? G.formatDecimal(n, { text: true }) : G.fracAnswer(n, d));
  const repPoly = (c, x = 'x') => poly(c, x).replace(/\\,|\s/g, '').replace(/\{,\}/g, ',').replace(/\\dfrac\{(\d+)\}\{(\d+)\}/g, '$1/$2');
  const IRR = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';

  // ------------------------------------------------------------------ formes de question
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  /** QCM : bon, puis faux = [[choix, ce qui a pu se passer], …] ; doublons retirés, trois premiers faux gardés (en donner quatre ou cinq). */
  const qcm = (o) => {
    const vus = new Set([o.bon]), faux = o.faux.filter(([t]) => !vus.has(t) && vus.add(t)).slice(0, 3);
    if (faux.length < 2) throw new Error('qcm : moins de trois choix différents');
    const q = Object.assign({ type: 'mcq' }, o, { options: [o.bon, ...faux.map((f) => f[0])], explanations: ['', ...faux.map((f) => f[1])], correctIndex: 0, answer: o.bon });
    delete q.bon; delete q.faux;
    return q;
  };
  const ordre = (o) => G._orderQuestion(o);
  const multi = (o) => G._multiQuestion(o);
  /** Tableau : première ligne en tête de colonnes ; cases en texte ou en LaTeX entre dollars */
  const tableau = (lignes) => `\n\n${[lignes[0], lignes[0].map(() => ':---:'), ...lignes.slice(1)].map((l) => `| ${l.join(' | ')} |`).join('\n')}\n\n`;
  const programme = (lignes, langage = 'text') => `\n\n\`\`\`${langage}\n${lignes.join('\n')}\n\`\`\`\n\n`;

  // ------------------------------------------------------------------ dessin
  const C = {
    encre: 'var(--text-main, #0f172a)', gris: 'var(--text-muted, #64748b)', fond: 'var(--bg-surface, #ffffff)',
    bleu: 'var(--fig-bleu, #2563eb)', rouge: 'var(--fig-rouge, #dc2626)', vert: 'var(--fig-vert, #047857)', violet: 'var(--fig-violet, #7c3aed)', orange: 'var(--fig-orange, #b45309)'
  };
  const R = (v) => Math.round(v * 10) / 10;
  const moins = (s) => String(s).replace(/-(?=[\d∞])/g, '\u2212');
  /** Texte. o : a ancre (start, middle, end), t taille, g graisse, c couleur, h: 1 contour de la couleur du fond, pour rester lisible sur un trait */
  const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.t || 14}" font-weight="${o.g || 600}" fill="${o.c || C.encre}"${o.h ? ` stroke="${C.fond}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"` : ''}>${moins(s)}</text>`;
  /** Trait. o : c couleur, w épaisseur, d pointillés (« 5 4 ») */
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || C.encre}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''} stroke-linecap="round"/>`;
  const plein = (o) => `fill="${o.fond || 'none'}" fill-opacity="${o.fond ? o.f || 0.18 : 0}" stroke="${o.c || C.encre}" stroke-width="${o.w === undefined ? 2 : o.w}"${o.d ? ` stroke-dasharray="${o.d}"` : ''} stroke-linejoin="round"`;
  /** Rectangle, polygone, cercle. o : fond couleur de remplissage, f opacité, c contour, w épaisseur, d pointillés */
  const rect = (x, y, w, h, o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" ${plein(o)}/>`;
  const polygone = (P, o = {}) => `<polygon points="${P.map((p) => `${R(p[0])},${R(p[1])}`).join(' ')}" ${plein(o)}/>`;
  const ligne = (P, o = {}) => `<polyline points="${P.map((p) => `${R(p[0])},${R(p[1])}`).join(' ')}" fill="none" stroke="${o.c || C.encre}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
  const cercle = (x, y, r, o = {}) => `<circle cx="${R(x)}" cy="${R(y)}" r="${R(r)}" ${plein(o)}/>`;
  const ellipse = (x, y, rx, ry, o = {}) => `<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(rx)}" ry="${R(ry)}" ${plein(o)}/>`;
  const point = (P, c = C.encre) => `<circle cx="${R(P[0])}" cy="${R(P[1])}" r="3.6" fill="${c}"/>`;
  /** Flèche de A vers B, sans marqueur */
  const fleche = (A, B, o = {}) => {
    const a = Math.atan2(B[1] - A[1], B[0] - A[0]), c = o.c || C.encre, p = (t) => [B[0] - 10 * Math.cos(a + t), B[1] - 10 * Math.sin(a + t)];
    return L(A[0], A[1], B[0] - 5 * Math.cos(a), B[1] - 5 * Math.sin(a), o) + polygone([B, p(0.42), p(-0.42)], { fond: c, f: 1, c, w: 1 });
  };
  const milieu = (...P) => [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
  const vers = (A, B, d) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return [A[0] + (B[0] - A[0]) * d / l, A[1] + (B[1] - A[1]) * d / l]; };
  const long = (s, t = 14) => String(s).replace(/<[^>]*>/g, '').length * t * 0.56;
  /** Nom d'un point, à l'opposé du centre de la figure */
  const nom = (P, s, centre, o = {}) => { const Q = vers(P, centre, -14); return T(Q[0], Q[1] + 5, s, Object.assign({ g: 700, h: 1 }, o)); };
  /** Longueur écrite le long de [AB], du côté opposé au point « dedans » */
  const cote = (A, B, s, dedans, o = {}) => {
    const M = milieu(A, B), l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
    let x = -(B[1] - A[1]) / l, y = (B[0] - A[0]) / l;
    if ((dedans[0] - M[0]) * x + (dedans[1] - M[1]) * y > 0) { x = -x; y = -y; }
    const d = 12 + Math.abs(x) * long(s) / 2;
    return T(M[0] + x * d, M[1] + y * d + 5, s, Object.assign({ h: 1 }, o));
  };
  /** Angle droit en S, entre les directions A et B */
  const droit = (S, A, B, o = {}) => { const p = vers(S, A, 12), q = vers(S, B, 12); return ligne([p, [p[0] + q[0] - S[0], p[1] + q[1] - S[1]], q], Object.assign({ c: C.rouge, w: 1.8 }, o)); };
  /** Arc d'angle en S, avec sa mesure ou son nom */
  const angle = (S, A, B, s = '', o = {}) => {
    const a = Math.atan2(A[1] - S[1], A[0] - S[0]); let e = Math.atan2(B[1] - S[1], B[0] - S[0]) - a;
    while (e > Math.PI) e -= 2 * Math.PI; while (e < -Math.PI) e += 2 * Math.PI;
    const r = o.r || (Math.abs(e) < 0.5 ? 34 : 24), P = [];
    for (let k = 0; k <= 12; k++) P.push([S[0] + r * Math.cos(a + e * k / 12), S[1] + r * Math.sin(a + e * k / 12)]);
    const m = a + e / 2, d = r + 9 + Math.abs(Math.cos(m)) * long(s, 13) / 2;
    return ligne(P, { c: o.c || C.rouge, w: 1.8 }) + (s ? T(S[0] + d * Math.cos(m), S[1] + d * Math.sin(m) + 5, s, { c: o.c || C.rouge, t: 13, h: 1 }) : '');
  };
  /** Codage d'une longueur : n petits traits au milieu de [AB] */
  const code = (A, B, n = 1, o = {}) => {
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, u = [(B[0] - A[0]) / l, (B[1] - A[1]) / l], M = milieu(A, B); let s = '';
    for (let k = 0; k < n; k++) { const e = (k - (n - 1) / 2) * 5, x = M[0] + u[0] * e, y = M[1] + u[1] * e; s += L(x - u[1] * 6 + u[0] * 2, y + u[0] * 6 + u[1] * 2, x + u[1] * 6 - u[0] * 2, y - u[0] * 6 - u[1] * 2, Object.assign({ c: C.rouge, w: 1.8 }, o)); }
    return s;
  };

  /** Cadre d'un dessin fait avec les outils ci-dessus : [x minimal, y minimal, x maximal, y maximal] */
  const cadre = (dessin) => {
    const X = [], Y = [], add = (x, y) => { X.push(x); Y.push(y); };
    for (const m of dessin.matchAll(/<(line|rect|polygon|polyline|circle|ellipse|text|path)\b([^>]*)>([^<]*)/g)) {
      const v = (k) => Number((m[2].match(new RegExp(`(?:^|\\s)${k}="([^"]*)"`)) || [])[1] || 0);
      if (m[1] === 'line') { add(v('x1'), v('y1')); add(v('x2'), v('y2')); }
      if (m[1] === 'rect') { add(v('x'), v('y')); add(v('x') + v('width'), v('y') + v('height')); }
      if (m[1] === 'circle') { add(v('cx') - v('r'), v('cy') - v('r')); add(v('cx') + v('r'), v('cy') + v('r')); }
      if (m[1] === 'ellipse') { add(v('cx') - v('rx'), v('cy') - v('ry')); add(v('cx') + v('rx'), v('cy') + v('ry')); }
      if (m[1] === 'polygon' || m[1] === 'polyline') for (const p of m[2].match(/points="([^"]*)"/)[1].split(' ')) { const [x, y] = p.split(',').map(Number); add(x, y); }
      if (m[1] === 'path') for (const p of m[2].matchAll(/[MLQTC ,]\s*(-?[\d.]+)[ ,](-?[\d.]+)/g)) add(+p[1], +p[2]);
      if (m[1] === 'text') {
        const l = long(m[3], v('font-size')), a = (m[2].match(/text-anchor="(\w+)"/) || [])[1], x = v('x') - (a === 'end' ? l : a === 'start' ? 0 : l / 2);
        add(x, v('y') - v('font-size') * 0.85); add(x + l, v('y') + v('font-size') * 0.3);
      }
    }
    return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)];
  };
  /** Figure prête à insérer dans un énoncé, un corrigé ou un cours */
  const fig = (description, dessin, marge = 6) => {
    const [x0, y0, x1, y1] = cadre(dessin), w = Math.ceil(x1 - x0 + 2 * marge), h = Math.ceil(y1 - y0 + 2 * marge);
    return `\n\n<svg class="geo-svg-figure" viewBox="${Math.floor(x0 - marge)} ${Math.floor(y0 - marge)} ${w + 1} ${h + 1}" width="${w + 1}" height="${h + 1}" style="width:100%; max-width:${w + 1}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${moins(description).replace(/"/g, '&quot;').replace(/\s+/g, ' ').trim()}" xmlns="http://www.w3.org/2000/svg">${dessin}</svg>\n\n`;
  };
  /** Points en coordonnées mathématiques (y vers le haut), placés dans l pixels sur h : plan({ A: [0, 0], B: [6, 0] }).A donne [x, y] */
  const plan = (pts, l = 240, h = 160) => {
    const v = Object.values(pts), x0 = Math.min(...v.map((p) => p[0])), x1 = Math.max(...v.map((p) => p[0])), y0 = Math.min(...v.map((p) => p[1])), y1 = Math.max(...v.map((p) => p[1]));
    const u = Math.min(l / (x1 - x0 || 1), h / (y1 - y0 || 1)), out = { u };
    for (const [k, p] of Object.entries(pts)) out[k] = [(p[0] - x0) * u, (y1 - p[1]) * u];
    return out;
  };

  // ------------------------------------------------------------------ figures toutes faites (description écrite toute seule, ou o.dit)
  /** triangle({ A: [0, 0], B: [6, 0], C: [0, 4] }, { cotes: { AB: '6 cm', BC: '?' }, droit: 'A', angles: { B: '34°' }, codes: { AB: 1, AC: 1 }, l, h, plus: (P) => dessin en plus, dit }) */
  const triangle = (pts, o = {}) => {
    const K = Object.keys(pts), P = plan(pts, o.l, o.h), centre = milieu(...K.map((k) => P[k])), autres = (k) => K.filter((x) => x !== k).map((x) => P[x]);
    let s = polygone(K.map((k) => P[k]), { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.2 });
    const dit = [`Triangle ${K.join('')}${o.droit ? ` rectangle en ${o.droit}` : ''}`];
    if (o.droit) s += droit(P[o.droit], ...autres(o.droit));
    for (const [k, t] of Object.entries(o.angles || {})) { s += angle(P[k], ...autres(k), t); if (t) dit.push(`angle ${k} : ${t}`); }
    const memes = {};
    for (const [k, n] of Object.entries(o.codes || {})) { s += code(P[k[0]], P[k[1]], n); (memes[n] = memes[n] || []).push(k); }
    for (const l of Object.values(memes)) if (l.length > 1) dit.push(`codage : ${l.join(' = ')}`);
    for (const [k, t] of Object.entries(o.cotes || {})) { s += cote(P[k[0]], P[k[1]], t, centre); dit.push(`${k} : ${t}`); }
    if (o.plus) s += o.plus(P);
    for (const k of K) s += nom(P[k], k, centre);
    return fig(o.dit || `${dit.join(', ')}.`, s);
  };
  /** droite({ min: 0, max: 3, pas: 1, sous: 4, points: [[1.75, 'A']], dit }) : sous = nombre de parts égales entre deux grandes graduations */
  const droite = (o) => {
    const pas = o.pas || 1, sous = o.sous || 1, W = o.l || 290, u = W / (o.max - o.min), X = (x) => (x - o.min) * u, n = Math.round((o.max - o.min) / pas);
    let s = fleche([-12, 0], [W + 18, 0]);
    for (let i = 0; i <= n * sous; i++) { const x = o.min + i * pas / sous, grand = i % sous === 0; s += L(X(x), grand ? -7 : -4, X(x), grand ? 7 : 4, { w: grand ? 2 : 1.3 }); if (grand && (!o.muets || !o.muets.includes(R(x)))) s += T(X(x), 24, o.ecrit ? o.ecrit(x) : txt(x), { t: 13 }); }
    const dit = (o.points || []).map(([x, k, c = C.rouge]) => {
      s += point([X(x), 0], c) + T(X(x), -13, k, { c, g: 700 });
      const base = o.min + Math.floor((x - o.min) / pas + 1e-9) * pas, r = Math.round((x - base) / pas * sous * 100) / 100;
      return `${k} : ${r ? `${txt(r)} ${pl(r, 'petite graduation', 'petites graduations')} après ${txt(base)}` : `sur ${txt(base)}`}`;
    });
    return fig(o.dit || `Droite graduée de ${txt(o.min)} à ${txt(o.max)}, une grande graduation tous les ${txt(pas)}${sous > 1 ? `, partagée en ${sous} parts égales` : ''}.${dit.length ? ` ${dit.join(' ; ')}.` : ''}`, s);
  };
  const va = Math.abs;
  const joli = (e) => { const p = Math.pow(10, Math.floor(Math.log10(e))), r = e / p; return (r <= 1.001 ? 1 : r <= 2.001 ? 2 : r <= 5.001 ? 5 : 10) * p; };
  /**
   * repere({ x: [-4, 4], y: [-3, 5], courbes: [{ f: (x) => x * x - 2, nom: 'f', c: C.bleu, de: -2, a: 2, passe: [-2, 0, 2] }], points: [[1, -1, 'A']], vecteurs: [[[0, 0], [2, 1], 'u']], pasX, pasY, plus: ({ X, Y }) => dessin, dit })
   * passe : abscisses des points cités dans la description. Même échelle sur les deux axes si la hauteur le permet, ou avec norme: true.
   */
  const repere = (o) => {
    const [x0, x1] = o.x, [y0, y1] = o.y, W = o.l || 290; let ux = W / (x1 - x0), uy = ux;
    if (o.norme) { if ((y1 - y0) * uy > 330) ux = uy = 330 / (y1 - y0); } else if ((y1 - y0) * uy > 270 || (y1 - y0) * uy < 110) uy = 220 / (y1 - y0);
    const X = (x) => (x - x0) * ux, Y = (y) => (y1 - y) * uy, px = o.pasX || joli(34 / ux), py = o.pasY || joli(26 / uy); let s = '';
    for (let x = Math.ceil(x0 / px - 1e-9) * px; x <= x1 + 1e-9; x += px) s += L(X(x), Y(y0), X(x), Y(y1), { c: C.gris, w: 0.4 });
    for (let y = Math.ceil(y0 / py - 1e-9) * py; y <= y1 + 1e-9; y += py) s += L(X(x0), Y(y), X(x1), Y(y), { c: C.gris, w: 0.4 });
    const ox = Math.min(Math.max(0, x0), x1), oy = Math.min(Math.max(0, y0), y1);
    s += fleche([X(x0) - 4, Y(oy)], [X(x1) + 12, Y(oy)], { w: 1.6 }) + fleche([X(ox), Y(y0) + 4], [X(ox), Y(y1) - 12], { w: 1.6 });
    for (const { f, c = C.bleu, de = x0, a = x1, d } of o.courbes || []) {
      const n = o.n || 72, ok = (y) => Number.isFinite(y) && y >= y0 - 1e-9 && y <= y1 + 1e-9; let P = [];
      const bord = (u, v) => { for (let k = 0; k < 30; k++) { const m = (u + v) / 2; if (ok(f(m))) u = m; else v = m; } return [X(u), Y(f(u))]; }; // u dans le cadre, v dehors
      const fin = () => { if (P.length > 1) s += ligne(P, { c, w: 2.4, d }); P = []; };
      for (let i = 0; i <= n; i++) {
        const t = de + (a - de) * i / n, avant = de + (a - de) * (i - 1) / n;
        if (ok(f(t))) { if (!P.length && i) P.push(bord(t, avant)); P.push([X(t), Y(f(t))]); } else if (P.length) { P.push(bord(avant, t)); fin(); }
      }
      fin();
    }
    for (let x = Math.ceil(x0 / px - 1e-9) * px; x <= x1 + 1e-9; x += px) if (Math.abs(x - ox) > 1e-9 && (ox || oy || x > 0 || 3.6 * txt(R(x * 100) / 100).length - 17 < -x * ux)) s += T(X(x), Y(oy) + 16, txt(R(x * 100) / 100), { t: 12, h: 1, c: C.gris });
    for (let y = Math.ceil(y0 / py - 1e-9) * py; y <= y1 + 1e-9; y += py) if (Math.abs(y - oy) > 1e-9) s += T(X(ox) - 7, Y(y) + 4, txt(R(y * 100) / 100), { t: 12, h: 1, a: 'end', c: C.gris });
    s += T(X(ox) - 7, Y(oy) + 16, ox || oy ? '' : '0', { t: 12, a: 'end', h: 1, c: C.gris });
    const dit = [`Repère, x de ${txt(x0)} à ${txt(x1)}, y de ${txt(y0)} à ${txt(y1)}`], lu = (v) => txt(Math.round(v * 1000) / 1000);
    const courbes = o.courbes || [], noms = [], ajout = o.plus ? o.plus({ X, Y }) : '';
    // Noms des points, des vecteurs et des courbes : là où rien ne passe dessous (axe, graduation, courbe, trait, autre nom)
    const traits = [...ajout.matchAll(/<line x1="([^"]*)" y1="([^"]*)" x2="([^"]*)" y2="([^"]*)"/g)].map((m) => m.slice(1).map(Number));
    const pris = [...(s + ajout).matchAll(/<text x="([^"]*)" y="([^"]*)" text-anchor="(\w+)"[^>]*>([^<]+)/g)].map(([, x, y, a, t]) => [Number(x) + (a === 'middle' ? 0 : a === 'end' ? -3.6 : 3.6) * t.length, y - 4.5, 3.6 * t.length]);
    const pente = (f, x) => (Y(f(x + 0.01)) - Y(f(x))) / ux * 100, sur = (k, x) => x >= (k.de === undefined ? x0 : k.de) && x <= (k.a === undefined ? x1 : k.a);
    const ecart = (g, h, [a, b, c, d]) => { const t = Math.min(1, Math.max(0, ((g - a) * (c - a) + (h - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2 || 1))); return Math.hypot(g - a - t * (c - a), h - b - t * (d - b)); };
    const gene = ([g, h, n = 0], w) => {
      if (va(g - X(ox)) < w + 4 || va(h - Y(oy)) < 9 || pris.some(([x, y, v]) => va(x - g) < v + w + 2 && va(y - h) < 12)) n += 4;
      if (g - w < -2 || g + w > X(x1) + 8 || h < 4 || h > Y(y0) - 2) n += 2;
      for (const k of courbes) for (let t = -w - 3; t <= w + 3; t += 2) { const z = x0 + (g + t) / ux; if (sur(k, z) && va(Y(k.f(z)) - h) < 8) n++; }
      return traits.reduce((r, t) => r + (ecart(g, h, t) < w + 5 ? 3 : 0), n);
    };
    const pose = (l, nom, c) => { const w = long(nom) / 2, q = l(w).reduce((r, v) => (r && gene(r, w) <= gene(v, w) ? r : v), null); if (q) { pris.push([q[0], q[1], w]); noms.push(T(q[0], q[1] + 5, nom, { c, g: 700, h: 1 })); } };
    /** Les deux places d'un nom de demi-largeur w contre une ligne de pente m qui passe en (x ; y) */
    const contre = (x, y, m, w) => [-1, 1].map((r) => { const i = -m / Math.hypot(1, m), j = 1 / Math.hypot(1, m), e = r * (va(i) * w + j * 7 + 6); return [x + i * e, y + j * e]; });
    for (const [x, y] of o.points || []) pris.push([X(x), Y(y), 3]);
    for (const [x, y, k, c = C.rouge] of o.points || []) if (k) pose((w) => [[w + 5, -13], [w + 5, 13], [-w - 5, -13], [-w - 5, 13], [0, -16], [0, 16], [w + 11, 0], [-w - 11, 0], [0, -25], [0, 25]].map(([i, j]) => [X(x) + i, Y(y) + j]), k, c);
    for (const [A, B, k, c = C.rouge] of o.vecteurs || []) {
      const a = [X(A[0]), Y(A[1])], b = [X(B[0]), Y(B[1])], m = (b[1] - a[1]) / (b[0] - a[0] || 1e-6); traits.push([...a, ...b]);
      s += fleche(a, b, { c, w: 2.4 }); if (k) pose((w) => [0.5, 0.35, 0.65].flatMap((t) => contre(a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), m, w)), k, c);
    }
    for (const k of courbes) if (k.nom) {
      const { f, de = x0, a = x1 } = k, voisines = courbes.filter((j) => j !== k && j.nom !== k.nom); // de la fin vers le début, loin des autres courbes
      pose((w) => Array.from({ length: 41 }, (_, i) => a + (de - a) * i / 40).filter((x) => f(x) >= y0 && f(x) <= y1).flatMap((x) => contre(X(x), Y(f(x)), pente(f, x), w))
        .map(([g, h]) => { const z = x0 + g / ux; return [g, h, voisines.some((j) => sur(j, z) && va(Y(j.f(z)) - h) < 20 * Math.hypot(1, pente(j.f, z))) ? 2 : 0]; }), k.nom, k.c || C.bleu);
    }
    for (const k of courbes) dit.push(`courbe${k.nom ? ` de ${k.nom}` : ''}${k.passe ? ` passant par ${liste(k.passe.map((x) => `(${lu(x)} ; ${lu(k.f(x))})`))}` : ''}`);
    for (const [A, B, k] of o.vecteurs || []) dit.push(`vecteur${k ? ` ${k}` : ''} de (${lu(A[0])} ; ${lu(A[1])}) à (${lu(B[0])} ; ${lu(B[1])})`);
    s += ajout;
    for (const [x, y, k, c = C.rouge] of o.points || []) { s += point([X(x), Y(y)], c); dit.push(`point${k ? ` ${k}` : ''} (${lu(x)} ; ${lu(y)})`); }
    s += noms.join('');
    const out = fig(o.dit || `${dit.join(' ; ')}.`, s), large = +out.match(/ width="(\d+)"/)[1] - 343;
    return large > 0 && !o.l ? repere(Object.assign({}, o, { l: 290 - large })) : out; // longs nombres sur l'axe des ordonnées
  };
  /** barres({ noms: ['lun.', 'mar.'], valeurs: [4, 7], pas: 2, axe: "Nombre d'élèves" }) : diagramme en barres */
  const barres = (o) => {
    const n = o.valeurs.length, max = Math.max(...o.valeurs), pas = o.pas || joli(max / 5), haut = Math.ceil(max / pas) * pas, H = o.h || 150, u = H / haut, l = Math.min(56, 280 / n); let s = '';
    for (let y = 0; y <= haut + 1e-9; y += pas) s += L(0, -y * u, l * n, -y * u, { c: C.gris, w: y ? 0.5 : 2 }) + T(-7, -y * u + 4, txt(R(y * 100) / 100), { t: 12, a: 'end' });
    o.valeurs.forEach((v, i) => { s += rect(l * i + l * 0.18, -v * u, l * 0.64, v * u, { fond: C.bleu, f: 0.55, c: C.bleu, w: 1.4 }) + T(l * (i + 0.5), 17, o.noms[i], { t: 12 }); });
    if (o.axe) s += T(-14, -H - 14, o.axe, { t: 12, a: 'start', c: C.gris });
    return fig(o.dit || `Diagramme en barres${o.axe ? `, ${o.axe}` : ''} : ${o.noms.map((k, i) => `${k} ${txt(o.valeurs[i])}`).join(', ')}.`, s);
  };
  /** bande([{ v: 3, t: '3/8', c: C.bleu }, { v: 5, t: '?' }], { total: '40 €' }) : bande partagée, longueurs proportionnelles à v */
  const bande = (parts, o = {}) => {
    const S = parts.reduce((s, p) => s + p.v, 0), W = o.l || 300, H = 38; let x = 0, s = '';
    for (const p of parts) { const w = W * p.v / S; s += rect(x, 0, w, H, { fond: p.c, f: 0.25 }) + (p.t ? T(x + w / 2, H / 2 + 5, p.t) : ''); x += w; }
    if (o.total) s += L(0, -10, W, -10, { c: C.gris, w: 1.4 }) + L(0, -14, 0, -6, { c: C.gris, w: 1.4 }) + L(W, -14, W, -6, { c: C.gris, w: 1.4 }) + T(W / 2, -17, o.total);
    return fig(o.dit || `Bande partagée en ${parts.length} parts${o.total ? `, longueur totale ${o.total}` : ''} : ${parts.map((p) => p.t || `part vide de longueur ${txt(p.v)}`).join(', ')}.`, s);
  };
  /** grille(3, 5, (i, j) => (j < 4 ? C.bleu : null), { dit }) : quadrillage, couleur de la case de la ligne i et de la colonne j */
  const grille = (lignes, colonnes, couleur, o = {}) => {
    const u = Math.min(o.u || 32, 300 / colonnes); let s = '', n = 0;
    for (let i = 0; i < lignes; i++) for (let j = 0; j < colonnes; j++) { const c = couleur(i, j); if (c) n++; s += rect(j * u, i * u, u, u, { fond: c || undefined, f: 0.3, w: 1.3 }); }
    return fig(o.dit || `Quadrillage de ${lignes} ${pl(lignes, 'ligne')} et ${colonnes} ${pl(colonnes, 'colonne')}, ${n} ${pl(n, 'case coloriée', 'cases coloriées')}.`, s + (o.plus ? o.plus(u) : ''));
  };
  /** Nom d'un événement ou d'un ensemble ; « !A » est le contraire de A, surmonté d'une barre */
  const barre = (x, y, s, o = {}) => (s[0] === '!' ? T(x, y, s.slice(1), o) + L(x - 5, y - 13, x + 5, y - 13, { c: o.c, w: 1.6 }) : T(x, y, s, o));
  /** arbre([{ nom: 'A', p: '0,3', suites: [{ nom: 'B', p: '0,6' }, { nom: '!B', p: '0,4' }] }, …], { dit }) : arbre pondéré à un ou deux niveaux */
  const arbre = (branches, o = {}) => {
    const e = 40, feuilles = branches.reduce((n, b) => n + Math.max(1, (b.suites || []).length), 0), mot = (s) => (s[0] === '!' ? `contraire de ${s.slice(1)}` : s); let k = 0, s = ''; const dit = [];
    const trait = (A, B, p) => { const M = [A[0] + (B[0] - A[0]) * 0.55, A[1] + (B[1] - A[1]) * 0.55]; return L(A[0], A[1], B[0], B[1], { w: 1.6 }) + (p === undefined ? '' : T(M[0], M[1] + 5, p, { t: 13, h: 1, c: C.bleu })); };
    const O = [0, (feuilles - 1) * e / 2];
    for (const b of branches) {
      const n = Math.max(1, (b.suites || []).length), y = (k + (n - 1) / 2) * e, N = [112, y];
      s += trait(O, [N[0] - 12, y], b.p) + barre(N[0], y + 5, b.nom, { g: 700 }); dit.push(`${mot(b.nom)}${b.p === undefined ? '' : ` : ${b.p}`}`);
      (b.suites || []).forEach((c, i) => { const z = (k + i) * e; s += trait([N[0] + 12, y], [218, z], c.p) + barre(230, z + 5, c.nom, { g: 700 }); dit.push(`${mot(b.nom)} puis ${mot(c.nom)}${c.p === undefined ? '' : ` : ${c.p}`}`); });
      k += n;
    }
    return fig(o.dit || `Arbre pondéré. ${dit.join(' ; ')}.`, s);
  };
  /** Case d'un tableau de signes ou de variations : « -∞ », « 1/2 », « √2 », « f(x) » deviennent des formules ; un mot reste un mot */
  const caseT = (v) => {
    const t = String(v).trim();
    if (!t || t.includes('$') || /[a-zà-ÿ]{3,}/i.test(t.replace(/infini/g, ''))) return t;
    return `$${t.replace(/\u2212/g, '-').replace(/infini|∞/g, '\\infty').replace(/√(\d+)/g, '\\sqrt{$1}').replace(/(\d),(\d)/g, '$1{,}$2').replace(/(\\sqrt\{\d+\}|\d+)\/(\d+)/g, '\\frac{$1}{$2}')}$`;
  };
  const tableauMd = (lignes) => `\n\n${[lignes[0], lignes[0].map(() => '---'), ...lignes.slice(1)].map((l) => `| ${l.join(' | ')} |`).join('\n')}\n\n`;
  /** signes({ x: ['-∞', '-2', '3', '+∞'], lignes: [['x + 2', '-', '0', '+', '', '+'], ['f(x)', '+', '0', '-', '||', '+']] }) : signes et marques en alternance ; '||' valeur interdite. Tableau Markdown, dessiné par le site */
  const signes = (o) => tableauMd([[caseT(o.nom || 'x'), ...[].concat(...o.x.map((v, i) => (i ? ['', caseT(v)] : [caseT(v)])))],
    ...o.lignes.map((l) => [caseT(l[0]), '', ...l.slice(1).map((m) => (m === '||' ? '$\\Vert$' : caseT(m))), ''])]);
  /** variations({ x: ['-∞', '1', '+∞'], v: ['+∞', '-4', '+∞'], nom: 'f(x)', signe: ['-', '+'] }) ; v: '' pour ne rien écrire, '||' ou '+∞ || -∞' (limites) si la fonction n'est pas définie ; sens: ['-', '=', '+'] si les valeurs ne se comparent pas toutes seules */
  const variations = (o) => {
    const lu = (t) => { const s = String(t).trim().replace(',', '.').replace('\u2212', '-'); if (/∞|infini/.test(s)) return /-/.test(s) ? -Infinity : Infinity; const m = s.match(/^(-?[\d.]+)(?:\/([\d.]+))?$/); return m ? m[1] / (m[2] || 1) : NaN; };
    const interdit = (i) => String(o.v[i]).includes('||'), bord = (i, k) => lu(interdit(i) ? o.v[i].split('||')[k] : o.v[i]);
    const nomF = o.nom || 'f(x)', dernier = o.x.length - 1, sens = o.sens || o.signe || o.v.slice(1).map((_, i) => (bord(i + 1, 0) > bord(i, 1) ? '+' : '-'));
    const ligne = (nom, entre, sous) => [nom, ...[].concat(...o.x.map((_, i) => (i ? [entre(i - 1), sous(i)] : [sous(0)])))];
    const val = (i) => (interdit(i) ? `$${o.v[i].split('||').map((t) => caseT(t).replace(/\$/g, '')).join(' \\Vert ').trim()}$` : caseT(o.v[i]));
    return tableauMd([ligne(caseT(o.var || 'x'), () => '', (i) => caseT(o.x[i])),
      ...(o.signe ? [ligne(caseT(nomF.replace(/^(\w)/, "$1'")), (i) => caseT(o.signe[i]), (i) => (interdit(i) ? '$\\Vert$' : i && i < dernier ? '$0$' : ''))] : []),
      ligne(caseT(nomF), (i) => ({ '+': '↗', '=': '→' }[sens[i]] || '↘'), val)]);
  };
  /** Solides en perspective ; n : textes des longueurs. pave({ L: '6 cm', l: '4 cm', h: '3 cm' }, 6, 4, 3) ; cylindre({ r: '3 cm', h: '8 cm' }) ; cone, pyramide, boule */
  const cache = { d: '5 4', w: 1.5, c: C.gris };
  const pave = (n, a = 6, b = 4, c = 3) => {
    const k = 150 / Math.max(a, c * 1.2, b), W = a * k, H = c * k, d = Math.max(22, b * k * 0.42), P = (x, y, z) => [x * W + z * d * 0.87, H - y * H - z * d * 0.5];
    const t = (p, q, o) => L(p[0], p[1], q[0], q[1], o), dit = [];
    let s = polygone([P(0, 0, 0), P(1, 0, 0), P(1, 1, 0), P(0, 1, 0)], { fond: C.bleu, f: 0.12 }) + polygone([P(1, 0, 0), P(1, 0, 1), P(1, 1, 1), P(1, 1, 0)], { fond: C.bleu, f: 0.22 }) + polygone([P(0, 1, 0), P(1, 1, 0), P(1, 1, 1), P(0, 1, 1)], { fond: C.bleu, f: 0.06 });
    s += t(P(0, 0, 0), P(0, 0, 1), cache) + t(P(0, 0, 1), P(1, 0, 1), cache) + t(P(0, 0, 1), P(0, 1, 1), cache);
    if (n.L) { s += T(W / 2, H + 18, n.L); dit.push(`longueur ${n.L}`); }
    if (n.l) { const M = milieu(P(1, 0, 0), P(1, 0, 1)); s += T(M[0] + 8, M[1] + 14, n.l, { a: 'start' }); dit.push(`profondeur ${n.l}`); }
    if (n.h) { s += T(-8, H / 2 + 5, n.h, { a: 'end' }); dit.push(`hauteur ${n.h}`); }
    return fig(n.dit || `Pavé droit : ${dit.join(', ')}.`, s);
  };
  const cylindre = (n, r = 3, h = 6) => {
    const k = 120 / Math.max(h, 2 * r), a = r * k, H = h * k, e = a * 0.3;
    const s = rect(-a, 0, 2 * a, H, { fond: C.bleu, f: 0.1, w: 0 }) + `<path d="M ${R(-a)} ${R(H)} A ${R(a)} ${R(e)} 0 0 0 ${R(a)} ${R(H)}" fill="none" stroke="${C.encre}" stroke-width="2"/><path d="M ${R(-a)} ${R(H)} A ${R(a)} ${R(e)} 0 0 1 ${R(a)} ${R(H)}" fill="none" stroke="${C.gris}" stroke-width="1.5" stroke-dasharray="5 4"/>` + L(0, H + e, 0, H + e, { w: 0.1 }) + ellipse(0, 0, a, e, { fond: C.bleu, f: 0.2 }) + L(-a, 0, -a, H) + L(a, 0, a, H)
      + (n.r ? L(0, 0, a, 0, { c: C.rouge }) + point([0, 0]) + T(a / 2, -6, n.r, { c: C.rouge, h: 1 }) : '') + (n.h ? T(a + 10, H / 2 + 5, n.h, { a: 'start' }) : '');
    return fig(n.dit || `Cylindre${n.r ? `, rayon ${n.r}` : ''}${n.h ? `, hauteur ${n.h}` : ''}.`, s);
  };
  const cone = (n, r = 3, h = 6) => {
    const k = 130 / Math.max(h, 2 * r), a = r * k, H = h * k, e = a * 0.28;
    const s = polygone([[-a, H], [0, 0], [a, H]], { fond: C.bleu, f: 0.1, w: 0 }) + `<path d="M ${R(-a)} ${R(H)} A ${R(a)} ${R(e)} 0 0 0 ${R(a)} ${R(H)}" fill="${C.bleu}" fill-opacity="0.1" stroke="${C.encre}" stroke-width="2"/><path d="M ${R(-a)} ${R(H)} A ${R(a)} ${R(e)} 0 0 1 ${R(a)} ${R(H)}" fill="none" stroke="${C.gris}" stroke-width="1.5" stroke-dasharray="5 4"/>` + L(0, H + e, 0, H + e, { w: 0.1 }) + L(0, 0, -a, H) + L(0, 0, a, H)
      + (n.h ? L(0, 0, 0, H, Object.assign({}, cache, { c: C.vert })) + T(-6, H * 0.62, n.h, { a: 'end', c: C.vert, h: 1 }) : '') + (n.r ? L(0, H, a, H, { c: C.rouge }) + T(a / 2, H - 6, n.r, { c: C.rouge, h: 1 }) : '') + (n.g ? T(a / 2 + 12, H / 2, n.g, { a: 'start' }) : '');
    return fig(n.dit || `Cône${n.r ? `, rayon de la base ${n.r}` : ''}${n.h ? `, hauteur ${n.h}` : ''}${n.g ? `, génératrice ${n.g}` : ''}.`, s);
  };
  const pyramide = (n) => {
    const A = [0, 130], B = [130, 130], D = [48, 92], E = [178, 92], O = milieu(A, E), S = [O[0], 0], t = (p, q, o) => L(p[0], p[1], q[0], q[1], o);
    const s = polygone([S, A, B], { fond: C.bleu, f: 0.12 }) + polygone([S, B, E], { fond: C.bleu, f: 0.22 }) + t(A, D, cache) + t(D, E, cache) + t(S, D, cache) + (n.h ? t(S, O, { d: '5 4', w: 1.6, c: C.vert }) + T(O[0] - 6, 66, n.h, { a: 'end', c: C.vert, h: 1 }) : '') + (n.a ? T(65, 148, n.a) : '') + (n.b ? T(160, 124, n.b, { a: 'start' }) : '') + T(S[0], -7, 'S', { g: 700 });
    return fig(n.dit || `Pyramide de sommet S à base rectangulaire${n.a ? `, côté de la base ${n.a}` : ''}${n.b ? `, autre côté ${n.b}` : ''}${n.h ? `, hauteur ${n.h}` : ''}.`, s);
  };
  const boule = (n) => fig(n.dit || `Boule${n.r ? ` de rayon ${n.r}` : ''}.`, cercle(0, 0, 62, { fond: C.bleu, f: 0.12 }) + ellipse(0, 0, 62, 17, { d: '5 4', w: 1.4, c: C.gris }) + point([0, 0]) + T(-13, 5, 'O', { g: 700 }) + (n.r ? L(0, 0, 62, 0, { c: C.rouge }) + T(32, -7, n.r, { c: C.rouge, h: 1 }) : ''));

  Object.assign(G, {
    atelier: { rnd, pick, melange, tire, cherche, prenom, prenoms, nb, txt, fr, frac, par, plus, poly, liste, pl, rep, repPoly, IRR, exo, qcm, ordre, multi, tableau, programme },
    atelierFigures: { C, T, L, rect, polygone, ligne, cercle, ellipse, point, fleche, milieu, vers, nom, cote, droit, angle, code, fig, plan, triangle, droite, repere, barres, bande, grille },
    atelierTableaux: { arbre, signes, variations },
    atelierSolides: { pave, cylindre, cone, pyramide, boule }
  });
})();
