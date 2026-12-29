/**
 * Vérifications indépendantes des familles de js/premiereVoiesGenerators.js (lectures graphiques 1tc et 1techno) : recalcul de la réponse à partir de l'énoncé
 * (et des données de la figure, données dans son aria-label), sans réutiliser le code du générateur.
 * Clé : identifiant de chapitre ; la fonction renvoie true (vérifiée), un message (erreur),
 * 'skip' ou undefined (famille non reconnue ici).
 *
 * Contenu :
 *   - FIG : familles avec figure (paraboles, tangente, signe de f', nuages et droites d'ajustement, suites en points),
 *     communes à 1T4, 1T5, 1T6, 1TC2, 1TC4, 1TC5, 1TC6 ;
 *   - OLD_1T4 : familles historiques de 1T4 (le chapitre n'avait aucun vérificateur : dès qu'une clé '1T4' existe,
 *     toutes ses familles doivent être reconnues ici).
 * G4_TALLY=1 affiche à la fin le nombre de tirages vérifiés par titre (familles avec figure).
 */
'use strict';
module.exports = (V) => {
  const near = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
  const num = (s) => parseFloat(String(s).replace(/\{,\}/g, '.').replace(',', '.'));
  const mat = (s, re) => { const m = String(s).match(re); if (!m) throw new Error('motif absent ' + re); return m; };
  const label = (q) => mat(q.statement, /aria-label="([^"]*)"/)[1];
  const pairs = (s) => [...String(s).matchAll(/\((-?\d+(?:\.\d+)?) ; (-?\d+(?:\.\d+)?)\)/g)].map((m) => [+m[1], +m[2]]);
  const isInt = (v) => Math.abs(v - Math.round(v)) < 1e-9;
  /** saisie attendue : q.exactInput (QCM converti) ou q.answer (saisie native) ; null pour un QCM */
  const inp = (q) => (q.exactInput !== undefined ? q.exactInput : q.type === 'exact' ? q.answer : null);
  const plainVals = (s) => {
    s = String(s).trim().replace(/\s+/g, '');
    if (/^\(.*\)$/.test(s)) s = s.slice(1, -1);
    return s.split(';').map((t) => { const m = t.match(/^(-?\d+)\/(\d+)$/); return m ? m[1] / m[2] : /^-?\d+(?:[.,]\d+)?$/.test(t) ? num(t) : NaN; });
  };
  /** nombres du membre de droite d'une réponse LaTeX : « $f'(2) = -3$ », « $G(6 ; 8{,}4)$ », « $-\frac{3}{16}$ » */
  const texVals = (tex) => {
    let s = String(tex).replace(/\$/g, '').replace(/\\[dt]frac/g, '\\frac');
    const i = s.lastIndexOf('=');
    if (i >= 0) s = s.slice(i + 1);
    return [...s.matchAll(/(-?)\\frac\{(\d+)\}\{(\d+)\}|-?\d+(?:\{,\}\d+)?/g)].map((m) => (m[2] !== undefined ? (m[1] ? -1 : 1) * m[2] / m[3] : num(m[0])));
  };
  const cmp = (q, exp) => {
    exp = [].concat(exp);
    const s = inp(q);
    const got = s !== null ? plainVals(s) : texVals(q.answer);
    if (got.length !== exp.length || got.some((g, i) => !near(g, exp[i], 1e-7))) return `attendu (${exp.join(';')}), réponse ${s !== null ? s : q.answer}`;
    if (s !== null && q.answer !== s) { // QCM d'origine : la réponse LaTeX doit avoir la même valeur, aucun distracteur ne doit l'avoir
      const tv = texVals(q.answer);
      if (tv.length !== exp.length || tv.some((g, i) => !near(g, exp[i], 1e-7))) return `réponse LaTeX ${q.answer} ≠ attendu (${exp.join(';')})`;
    }
    const dup = (q.options || []).find((o) => { if (o === q.answer) return false; const v = texVals(o); return v.length === exp.length && v.every((g, i) => near(g, exp[i], 1e-7)); });
    return dup ? 'distracteur égal à la réponse : ' + dup : true;
  };
  // ---- expressions en x : polynôme développé (V.poly) ou forme factorisée k(x - a)(x + b)… / kx(x - a) ----
  const factOf = (t) => {
    const s = String(t).replace(/\$/g, '').replace(/\s+/g, '');
    const m = s.match(/^(-?\d*)((?:x(?:\^2)?|\(x[+-]\d+\)(?:\^2)?)+)$/);
    if (!m) return null;
    const k = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1];
    const roots = [];
    for (const f of m[2].matchAll(/x(\^2)?|\(x([+-]\d+)\)(\^2)?/g)) {
      const r = f[2] === undefined ? 0 : -(+f[2]);
      roots.push(r); if (f[1] || f[3]) roots.push(r);
    }
    return { k, roots, f: (x) => roots.reduce((p, r) => p * (x - r), k) };
  };
  const polyF = (t) => {
    const P = V.poly(String(t).replace(/\$/g, ''));
    if (!P) return null;
    return { P, f: (x) => Object.entries(P).reduce((s, [d, c]) => s + c * x ** +d, 0) };
  };
  const exprF = (t) => { const F = factOf(t) || polyF(t); if (!F) throw new Error('expression illisible ' + t); return F.f; };
  /** coefficients [c0, c1, c2] d'une fonction de degré 2 */
  const coefs = (f) => { const c0 = f(0); return [c0, (f(1) - f(-1)) / 2, (f(1) + f(-1)) / 2 - c0]; };
  const sameF = (f, g) => [-3.5, -1, 0, 0.5, 2, 4.25].every((x) => near(f(x), g(x), 1e-7));
  /** équation réduite « y = mx + p » (saisie ou LaTeX) -> [m, p] */
  const lineOf = (t) => {
    const m = String(t).replace(/\$/g, '').replace(/\s+/g, '').match(/^y=(.+)$/);
    if (!m) return null;
    const P = V.poly(m[1].replace(/(\d),(\d)/g, '$1{,}$2'));
    return P && Object.keys(P).every((d) => +d <= 1) ? [P[1] || 0, P[0] || 0] : null;
  };
  const cmpLine = (q, m, p) => {
    const s = inp(q);
    if (s !== null) {
      if (q.answerType !== 'equationDroite') return `answerType ${q.answerType} au lieu de equationDroite`;
      const L = lineOf(s);
      if (!L || !near(L[0], m) || !near(L[1], p)) return `attendu y = ${m}x + ${p}, saisie ${s}`;
    }
    const L = lineOf(q.answer);
    if (!L || !near(L[0], m) || !near(L[1], p)) return `attendu y = ${m}x + ${p}, réponse ${q.answer}`;
    const dup = (q.options || []).find((o) => { if (o === q.answer) return false; const K = lineOf(o); return K && near(K[0], m) && near(K[1], p); });
    return dup ? 'distracteur égal à la réponse : ' + dup : true;
  };
  // ---- ensembles de solutions « $S = ]-\infty ; -3[ \cup [1 ; 4]$ » ----
  const inSet = (tex, x) => String(tex).replace(/^\$(S = )?|\$$/g, '').split('\\cup').some((iv) => {
    const m = iv.trim().match(/^([\][])(-\\infty|-?\d+) ; (\+\\infty|-?\d+)([\][])$/);
    if (!m) throw new Error('intervalle illisible ' + iv);
    const lo = m[2] === '-\\infty' ? -Infinity : +m[2]; const hi = m[3] === '+\\infty' ? Infinity : +m[3];
    return (m[1] === '[' ? x >= lo : x > lo) && (m[4] === ']' ? x <= hi : x < hi);
  });
  const REL = { '>': (u) => u > 1e-12, '<': (u) => u < -1e-12, '\\geqslant': (u) => u >= -1e-12, '\\leqslant': (u) => u <= 1e-12 };
  /** l'ensemble proposé (réponse) coïncide avec { x : f(x) op 0 } sur [lo ; hi] ; aucun distracteur ne coïncide */
  const setCheck = (q, f, op, lo = -12, hi = 12) => {
    const ok = (tex) => { for (let x = lo; x <= hi + 1e-9; x += 0.25) if (inSet(tex, x) !== REL[op](f(x))) return x; return null; };
    const bad = ok(q.answer);
    if (bad !== null) return `x = ${bad} mal classé par ${q.answer}`;
    const dup = (q.options || []).find((o) => o !== q.answer && ok(o) === null);
    return dup ? 'distracteur équivalent à la réponse : ' + dup : true;
  };

  // ---- figures : libellés ----
  /** parabole : trois points de la courbe (sommet et deux points symétriques) -> trinôme (interpolation de Lagrange) */
  const parab = (s) => {
    const [x0, y0, x1, y1, x2, y2] = mat(s, /Parabole passant par les points \((-?\d+) ; (-?\d+)\), \((-?\d+) ; (-?\d+)\) et \((-?\d+) ; (-?\d+)\)/).slice(1).map(Number);
    let c0 = 0; let c1 = 0; let c2 = 0;
    for (const [xi, yi, xj, xk] of [[x0, y0, x1, x2], [x1, y1, x0, x2], [x2, y2, x0, x1]]) {
      const d = (xi - xj) * (xi - xk); c2 += yi / d; c1 -= yi * (xj + xk) / d; c0 += yi * xj * xk / d;
    }
    if (Math.abs(c2) < 1e-9) throw new Error('points alignés');
    return { c0, c1, c2, f: (x) => c2 * x * x + c1 * x + c0, d: (x) => 2 * c2 * x + c1 };
  };
  const marks = (s) => {
    const m = s.match(/Points marqués : (.*?)(?:\. Droite|\.$)/);
    const out = { list: [] };
    if (!m) return out;
    for (const p of m[1].matchAll(/(?:([A-Z]) )?\((-?\d+) ; (-?\d+)\)/g)) { const P = [+p[2], +p[3]]; out.list.push(P); if (p[1]) out[p[1]] = P; }
    return out;
  };
  const dashed = (s) => { const m = mat(s, /Droite en pointillés passant par les points \(0 ; (-?\d+)\) et \(1 ; (-?\d+)\)/); return { p: +m[1], m: m[2] - m[1] }; };
  const onCurve = (F, pts) => pts.every(([x, y]) => near(F.f(x), y));
  /** tangente tracée : A sur la courbe, B et A sur la droite, droite de pente f'(xA) ; abscisse de A rappelée dans l'énoncé */
  const tangent = (q) => {
    const s = label(q); const F = parab(s); const M = marks(s); const D = dashed(s);
    if (!M.A || !M.B) throw new Error('points A et B absents');
    const [xA, yA] = M.A; const [xB, yB] = M.B;
    if (!near(F.f(xA), yA)) return 'A n\'est pas sur la courbe';
    if (!near(D.m * xA + D.p, yA) || !near(D.m * xB + D.p, yB)) return 'A ou B n\'est pas sur la droite tracée';
    if (xA === xB) return 'A et B confondus';
    if (!near(D.m, F.d(xA))) return `la droite tracée n'est pas la tangente en A (pente ${D.m}, f'(${xA}) = ${F.d(xA)})`;
    if (+mat(q.statement, /au point \$A\$ d'abscisse \$(-?\d+)\$/)[1] !== xA) return 'abscisse de A incohérente';
    return { xA, yA, m: D.m, p: D.p };
  };
  /** nuage : graduations, points sur des nœuds, droite d'ajustement éventuelle P, Q */
  const cloud = (q) => {
    const s = label(q);
    const g = mat(s, /Axe des abscisses \((.*?)\) gradué de (\d+) en \d+ à partir de (-?\d+) ; axe des ordonnées \((.*?)\) gradué de (\d+) en \d+ à partir de (-?\d+)\./);
    const dx = +g[2]; const x0 = +g[3]; const dy = +g[5]; const y0 = +g[6];
    const pts = pairs(mat(s, /Points du nuage : (.*?)(?:\. Droite|\.$)/)[1]);
    const lm = s.match(/Droite d'ajustement en pointillés passant par les points P \((-?\d+) ; (-?\d+)\) et Q \((-?\d+) ; (-?\d+)\)/);
    const all = lm ? [...pts, [+lm[1], +lm[2]], [+lm[3], +lm[4]]] : pts;
    const off = all.find(([x, y]) => !isInt((x - x0) / dx) || !isInt((y - y0) / dy) || x < x0 || y < y0);
    if (off) throw new Error(`point hors des nœuds du quadrillage (${off.join(' ; ')})`);
    const out = { dx, x0, dy, y0, pts };
    if (lm) { const [xa, ya, xb, yb] = lm.slice(1).map(Number); out.m = (yb - ya) / (xb - xa); out.p = ya - out.m * xa; out.P = [xa, ya]; out.Q = [xb, yb]; }
    return out;
  };
  /** suite en points : (n ; u(n)) pour n = 0, 1, 2… ; termes sur les lignes du quadrillage */
  const seq = (q) => {
    const s = label(q);
    const dy = +mat(s, /axe des ordonnées \(u\(n\)\) gradué de (\d+) en \d+ à partir de 0/)[1];
    const pts = pairs(mat(s, /Points : (.*)\.$/)[1]);
    if (pts.some(([n, u], i) => n !== i || !isInt(u / dy) || u < 0)) throw new Error('points mal placés');
    const u = pts.map((p) => p[1]);
    const d = u.slice(1).map((v, i) => v - u[i]);
    const arith = d.every((v) => near(v, d[0]));
    const geo = u.every((v) => v > 0) && u.slice(1).every((v, i) => near(v / u[i], u[1] / u[0]));
    return { u, arith, geo, r: d[0], qq: u[0] ? u[1] / u[0] : NaN };
  };

  // ---- familles avec figure (par titre) ----
  const FIG = {
    'Taux de variation lu sur une parabole': (q) => {
      const s = label(q); const F = parab(s); const M = marks(s);
      if (!M.A || !M.B || !onCurve(F, [M.A, M.B])) return 'A ou B absent ou hors de la courbe';
      const m = mat(q.statement, /entre \$(-?\d+)\$ et \$(-?\d+)\$\.$/m);
      if (+m[1] !== M.A[0] || +m[2] !== M.B[0]) return 'abscisses de l\'énoncé ≠ points marqués';
      return cmp(q, (M.B[1] - M.A[1]) / (M.B[0] - M.A[0]));
    },
    'Inéquation lue sur une parabole': (q) => {
      const F = parab(label(q));
      const [c0, c1, c2] = [F.c0, F.c1, F.c2]; const D = c1 * c1 - 4 * c2 * c0;
      if (!(D > 0) || !isInt(Math.sqrt(D) / c2) || !isInt(-c1 / c2)) return 'racines non lisibles sur le quadrillage';
      return setCheck(q, F.f, mat(q.statement, /l'inéquation \$f\(x\) (>|<|\\geqslant|\\leqslant) 0\$/)[1]);
    },
    'Forme factorisée lue sur une parabole': (q) => {
      const s = label(q); const F = parab(s); const M = marks(s);
      if (!onCurve(F, M.list)) return 'point marqué hors de la courbe';
      const zs = M.list.filter(([, y]) => y === 0).map(([x]) => x);
      if (zs.length !== 2) return 'racines non marquées';
      if (q.answerType !== 'factorisation') return `answerType ${q.answerType}`;
      const G = factOf(inp(q));
      if (!G || G.roots.length !== 2) return 'saisie non factorisée ' + inp(q);
      return sameF(F.f, G.f) || `forme ${inp(q)} ≠ parabole tracée`;
    },
    'Sommet lu sur une parabole': (q) => { const F = parab(label(q)); const al = -F.c1 / (2 * F.c2); return cmp(q, [al, F.f(al)]); },
    'Nombre dérivé lu sur une tangente': (q) => {
      const T = tangent(q); if (typeof T === 'string') return T;
      if (+mat(q.statement, /Déterminer graphiquement \$f'\((-?\d+)\)\$/)[1] !== T.xA) return 'abscisse demandée ≠ A';
      return cmp(q, T.m);
    },
    'Équation d\'une tangente lue sur une figure': (q) => { const T = tangent(q); if (typeof T === 'string') return T; return cmpLine(q, T.m, T.p); },
    'Signe de la dérivée lu sur une courbe': (q) => {
      const s = label(q);
      const m = mat(s, /Courbe de la fonction f sur l'intervalle \[(-?\d+) ; (-?\d+)\], passant par les points (.*)\.$/);
      const nodes = pairs(m[3]);
      if (nodes[0][0] !== +m[1] || nodes[nodes.length - 1][0] !== +m[2] || nodes.some((p, i) => p[0] !== +m[1] + i)) return 'nœuds mal espacés';
      const sg = nodes.slice(1).map((p, i) => Math.sign(p[1] - nodes[i][1]));
      if (sg.includes(0)) return 'palier horizontal';
      const ch = sg.map((v, i) => i).filter((i) => i > 0 && sg[i] !== sg[i - 1]);
      if (ch.length !== 1) return `${ch.length} changements de sens`;
      const xc = nodes[ch[0]][0];
      // ensemble des solutions (et non « un intervalle où… ») : tout sous-intervalle proposé est faux
      const dm = mat(q.statement, /l'ensemble des réels \$x\$ de \$\[(-?\d+) ; (-?\d+)\]\$ tels que \$f'\(x\) (\\leqslant|\\geqslant) 0\$/);
      if (+dm[1] !== +m[1] || +dm[2] !== +m[2]) return 'intervalle d\'étude incohérent';
      const op = dm[3];
      const firstDec = sg[0] < 0;
      // f'(x) ≤ 0 exactement sur les portions décroissantes (bornes comprises : f' nulle au changement de sens)
      const want = (op === '\\leqslant') === firstDec ? `$[${m[1]} ; ${xc}]$` : `$[${xc} ; ${m[2]}]$`;
      if (q.answer !== want) return `attendu ${want}, réponse ${q.answer}`;
      return (q.options || []).filter((o) => o === want).length === 1 || 'réponse dupliquée';
    },
    'Point moyen lu sur un nuage': (q) => {
      const C = cloud(q); const n = C.pts.length;
      if (+mat(q.statement, /coordonnées des \$(\d+)\$ points/)[1] !== n) return 'nombre de points incohérent';
      return cmp(q, [C.pts.reduce((t, p) => t + p[0], 0) / n, C.pts.reduce((t, p) => t + p[1], 0) / n]);
    },
    'Estimation lue sur une droite d\'ajustement': (q) => {
      const C = cloud(q); if (C.m === undefined) return 'droite absente';
      let m; let x; let y;
      if ((m = q.statement.match(/la valeur de \$y\$ associée à \$x = (-?\d+)\$/))) { x = +m[1]; y = C.m * x + C.p; } else { y = +mat(q.statement, /on peut prévoir \$y = (-?\d+)\$/)[1]; x = (y - C.p) / C.m; }
      if (!isInt((x - C.x0) / C.dx) || !isInt((y - C.y0) / C.dy)) return `point lu (${x} ; ${y}) hors des nœuds`;
      return cmp(q, m ? y : x);
    },
    'Équation d\'une droite d\'ajustement tracée': (q) => { const C = cloud(q); if (C.m === undefined) return 'droite absente'; return cmpLine(q, C.m, C.p); },
    'Raison lue sur un graphique': (q) => { const S = seq(q); if (!S.arith || !/arithmétique/.test(q.statement)) return 'suite non arithmétique'; return cmp(q, S.r); },
    'Terme lointain d\'une suite lue sur un graphique': (q) => {
      const S = seq(q); if (!S.arith) return 'suite non arithmétique';
      return cmp(q, S.u[0] + S.r * +mat(q.statement, /Calculer \$u\((\d+)\)\$/)[1]);
    },
    'Nature d\'une croissance lue sur un graphique': (q) => {
      const S = seq(q);
      if (S.arith === S.geo) return 'nature ambiguë';
      const rd = (o) => { const m = String(o).match(/^(Linéaire|Exponentielle) : on (ajoute|retire|multiplie par) \$([^$]+)\$/); return m ? { lin: m[1] === 'Linéaire', v: (m[2] === 'retire' ? -1 : 1) * num(m[3]) } : null; };
      const good = (o) => { const r = rd(o); return r && (S.arith ? r.lin && near(r.v, S.r) : !r.lin && near(r.v, S.qq)); };
      if (!good(q.answer)) return `réponse ${q.answer} (arith ${S.arith}, r = ${S.r}, q = ${S.qq})`;
      const dup = (q.options || []).find((o) => o !== q.answer && good(o));
      return dup ? 'distracteur exact : ' + dup : true;
    },
    'Prolonger une croissance exponentielle': (q) => {
      const S = seq(q); if (!S.geo) return 'suite non géométrique';
      return cmp(q, S.u[0] * S.qq ** +mat(q.statement, /Calculer \$u\((\d+)\)\$/)[1]);
    }
  };

  // ---- 1T4 : familles historiques (sans figure) ----
  const OLD_1T4 = {
    'Taux de variation entre deux valeurs': (q) => { const m = mat(q.statement, /\$f\((-?\d+)\) = (-?\d+)\$ et \$f\((-?\d+)\) = (-?\d+)\$/).slice(1).map(Number); return cmp(q, (m[3] - m[1]) / (m[2] - m[0])); },
    'Image par une fonction du second degré': (q) => { const m = mat(q.statement, /f\(x\) = (.*?)\$\. Calculer \$f\((-?\d+)\)\$/); return cmp(q, exprF(m[1])(+m[2])); },
    'Allure d\'une parabole': (q) => {
      const js = mat(q.statement, /f\(x\) = (.*?)\$\. Que peut-on/)[1].replace(/\s+/g, '').replace(/(\d|x|\))(?=[x(])/g, '$1*').replace(/\^2/g, '**2').replace(/^-/, '0-');
      if (!/^[\dx()*+-]+$/.test(js)) return 'expression illisible ' + js;
      const a = coefs(new Function('x', `return ${js};`))[2];
      const want = Math.abs(a) < 1e-9 ? /une droite : \$f\$ est une fonction affine/ : a > 0 ? /tournée vers le haut : \$f\$ admet un minimum/ : /tournée vers le bas : \$f\$ admet un maximum/;
      return want.test(q.answer) || `a = ${a}, réponse ${q.answer}`;
    },
    'Taux de variation d\'un trinôme': (q) => { const m = mat(q.statement, /f\(x\) = (.*?)\$\. Calculer le taux de variation de \$f\$ entre \$(-?\d+)\$ et \$(-?\d+)\$/); const f = exprF(m[1]); return cmp(q, (f(+m[3]) - f(+m[2])) / (m[3] - m[2])); },
    'Axe de symétrie d\'une parabole': (q) => { const m = mat(q.statement, /A\((-?\d+) ; (-?\d+)\)\$ et \$B\((-?\d+) ; (-?\d+)\)/).slice(1).map(Number); if (m[1] !== m[3]) return 'ordonnées différentes'; return cmp(q, (m[0] + m[2]) / 2); },
    'Racines d\'une forme factorisée': (q) => {
      const F = factOf(mat(q.statement, /f\(x\) = (.*?)\$\. Quel est l'ensemble/)[1]);
      if (!F) return 'forme factorisée illisible';
      const want = [...new Set(F.roots)].sort((u, v) => u - v);
      const got = texVals(String(q.answer).replace(/\\\{|\\\}/g, ' '));
      if (got.length !== want.length || got.some((g, i) => !near(g, want[i]))) return `attendu {${want.join(' ; ')}}, réponse ${q.answer}`;
      return (q.options || []).filter((o) => o !== q.answer).every((o) => { const v = texVals(String(o).replace(/\\\{|\\\}/g, ' ')); return v.length !== want.length || v.some((g, i) => !near(g, want[i])); }) || 'distracteur égal à la réponse';
    },
    'Extremum d\'une forme factorisée': (q) => {
      const m = mat(q.statement, /f\(x\) = (.*?)\$\. Quelle est la valeur du (maximum|minimum)/);
      const F = factOf(m[1]); if (!F || F.roots.length !== 2) return 'forme factorisée illisible';
      if ((m[2] === 'maximum') !== (F.k < 0)) return 'nature de l\'extremum incohérente';
      return cmp(q, F.f((F.roots[0] + F.roots[1]) / 2));
    },
    'Factoriser connaissant une racine': (q) => {
      const m = mat(q.statement, /Soit \$f\(x\) = (.*?)\$\. Vérifier que \$(-?\d+)\$ est une racine/);
      const f = exprF(m[1]);
      if (!near(f(+m[2]), 0)) return `${m[2]} n'est pas racine`;
      const s = inp(q); const G = factOf(s !== null ? s : q.answer);
      if (s !== null && q.answerType !== 'factorisation') return `answerType ${q.answerType}`;
      if (!G || G.roots.length !== 2) return 'réponse non factorisée ' + (s || q.answer);
      if (!sameF(f, G.f)) return `forme ${s || q.answer} ≠ f`;
      const dup = (q.options || []).find((o) => { if (o === q.answer) return false; const H = factOf(o); return H && sameF(f, H.f); });
      return dup ? 'distracteur égal à la réponse : ' + dup : true;
    },
    'Signe d\'une forme factorisée': (q) => { const m = mat(q.statement, /Soit \$f\(x\) = (.*?)\$\. Résoudre dans \$\\mathbb\{R\}\$ l'inéquation \$f\(x\) (>|<|\\geqslant|\\leqslant) 0\$/); return setCheck(q, exprF(m[1]), m[2]); },
    'Bénéfice maximal': (q) => {
      const m = mat(q.statement, /\$B\(x\) = (.*?)\$ pour \$x\$ centaines d'objets\. On admet que \$B\(x\) = (.*?)\$\./);
      const f = exprF(m[1]); const g = exprF(m[2]);
      if (!sameF(f, g)) return 'les deux écritures de B diffèrent';
      const [c0, c1, c2] = coefs(f);
      if (!(c2 < 0)) return 'pas de maximum';
      return cmp(q, c0 - c1 * c1 / (4 * c2));
    },
    'Modéliser une arche': (q) => { const m = mat(q.statement, /abscisses \$0\$ et \$(\d+)\$, et son sommet est à \$(\d+)\$ m de hauteur/); const L = +m[1]; return cmp(q, +m[2] / ((L / 2) * (L / 2 - L))); }, // a × (L/2) × (L/2 - L) = h
    'Zone de rentabilité': (q) => {
      const m = mat(q.statement, /avec \$0 \\leqslant x \\leqslant (\d+)\$\. Son bénéfice quotidien, en dizaines d'euros, est \$B\(x\) = (.*?)\$\. On a \$B\((\d+)\) = 0\$/);
      const f = exprF(m[2]);
      if (!near(f(+m[3]), 0)) return 'racine annoncée fausse';
      return setCheck(q, f, '\\geqslant', 0, +m[1]);
    }
  };

  const tally = {};
  if (process.env.G4_TALLY) process.on('exit', () => { console.log('\n=== Lot 4 : tirages vérifiés par famille avec figure ==='); for (const [k, n] of Object.entries(tally).sort()) console.log(`  ${k} : ${n}`); });
  const run = (f, q) => { const r = f(q); if (r === true && FIG[q.title]) { const k = `${q.chapterId}/T${q.tier} ${q.title}`; tally[k] = (tally[k] || 0) + 1; } return r; };
  const figOnly = (q) => (FIG[q.title] ? run(FIG[q.title], q) : undefined);
  // Clés 'CH/T' : elles passent avant les vérificateurs prioritaires de clé 'CH' déjà inscrits (ceux de 1TC4-1TC6
  // déclarent « famille non reconnue » pour tout titre qu'ils ne connaissent pas).
  const out = {};
  for (let t = 1; t <= 4; t++) {
    out['1T4/' + t] = (q) => (FIG[q.title] ? run(FIG[q.title], q) : OLD_1T4[q.title] ? OLD_1T4[q.title](q) : 'famille 1T4 non reconnue : ' + q.title);
    for (const ch of ['1T5', '1T6', '1TC2', '1TC4', '1TC5', '1TC6']) out[ch + '/' + t] = figOnly;
  }
  return out;
};
