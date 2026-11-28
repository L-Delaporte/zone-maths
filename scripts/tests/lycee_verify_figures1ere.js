/**
 * Vérifications indépendantes des familles de js/lyceeFigures1ere.js : recalcul de la réponse à partir de l'énoncé
 * (et des données de la figure, données dans son aria-label), sans réutiliser le code du générateur.
 * Clé : identifiant de chapitre ; la fonction renvoie true (vérifiée), un message (erreur),
 * 'skip' ou undefined (famille non reconnue ici).
 */
'use strict';
module.exports = (V) => {
  const eps = 1e-9;
  const near = (a, b, e = 1e-7) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
  const st = (q) => String(q.statement);
  const mat = (s, re) => { const m = String(s).match(re); if (!m) throw new Error('motif absent ' + re); return m; };
  /** saisie attendue : q.exactInput (QCM converti) ou q.answer (saisie native) ; null pour un QCM */
  const inp = (q) => (q.exactInput !== undefined ? q.exactInput : q.type === 'exact' ? q.answer : null);
  /** libellé (aria-label) de la figure de l'énoncé */
  const lab = (s) => mat(s, /aria-label="([^"]*)"/)[1];
  const pts = (s) => [...String(s).matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]);

  /** saisie brute -> nombre : « -5 », « 3/16 », « 5π/6 », « -π », « √3/2 », « -√2/2 » */
  const num = (t) => {
    const s = String(t).trim().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/^\+/, '');
    const m = s.match(/^(-?)(\d+)?(π|√(\d+))?(?:\/(\d+))?$/);
    if (!m || (!m[2] && !m[3])) return NaN;
    let v = m[2] ? +m[2] : 1;
    if (m[3] === 'π') v *= Math.PI;
    else if (m[4]) v *= Math.sqrt(+m[4]);
    if (m[5]) v /= +m[5];
    return m[1] ? -v : v;
  };
  const tup = (t) => String(t).trim().replace(/^\(|\)$/g, '').split(';').map(num);
  const cmpTup = (q, exp) => {
    const a = inp(q);
    if (a === null) return 'saisie attendue absente';
    const got = tup(a);
    if (got.length !== exp.length || got.some((g, i) => !near(g, exp[i]))) return `saisie ${a} ≠ (${exp.join(';')})`;
    return true;
  };
  /** nombre LaTeX simple : « -3 », « \frac{1}{2} », « -\frac{1}{2} » */
  const tnum = (t) => {
    const s = String(t).replace(/\s+/g, '');
    let m;
    if ((m = s.match(/^(-?)\\[dt]?frac\{(\d+)\}\{(\d+)\}$/))) return (m[1] ? -1 : 1) * +m[2] / +m[3];
    return /^-?\d+$/.test(s) ? +s : NaN;
  };

  // ---------------------------------------------------------------- polynômes
  /** Polynôme d'interpolation de Lagrange des 4 premiers points ; les suivants doivent être sur la courbe */
  const lagrange = (P) => {
    const B = P.slice(0, 4);
    const f = (x) => B.reduce((s, [xi, yi], i) => s + yi * B.reduce((p, [xj], j) => (j === i ? p : p * (x - xj) / (xi - xj)), 1), 0);
    for (const [x, y] of P.slice(4)) if (!near(f(x), y)) throw new Error(`point (${x} ; ${y}) hors de la courbe de degré 3`);
    return f;
  };
  const der = (f) => (x) => (f(x + 1e-5) - f(x - 1e-5)) / 2e-5;
  /** Cubique c0 + c1 x + c2 x² + c3 x³ telle que f(p) = yp, f(q) = yq, f'(p) = f'(q) = 0 (système linéaire résolu par Gauss) */
  const cubicHT = (p, yp, q, yq) => {
    const M = [[1, p, p * p, p ** 3, yp], [1, q, q * q, q ** 3, yq], [0, 1, 2 * p, 3 * p * p, 0], [0, 1, 2 * q, 3 * q * q, 0]];
    for (let c = 0; c < 4; c++) {
      let r = c; for (let i = c + 1; i < 4; i++) if (Math.abs(M[i][c]) > Math.abs(M[r][c])) r = i;
      [M[c], M[r]] = [M[r], M[c]];
      for (let i = 0; i < 4; i++) if (i !== c) { const k = M[i][c] / M[c][c]; for (let j = c; j < 5; j++) M[i][j] -= k * M[c][j]; }
    }
    const co = M.map((row, i) => row[4] / row[i]);
    return { f: (x) => co[0] + co[1] * x + co[2] * x * x + co[3] * x ** 3, df: (x) => co[1] + 2 * co[2] * x + 3 * co[3] * x * x };
  };
  /** Courbe et tangentes d'une figure de 1A2 : la tangente doit passer par le point et avoir pour pente f'(x) */
  const tangentFig = (s) => {
    const L = lab(s);
    const f = lagrange(pts(mat(L, /passant par les points (.*?)\. Point A/)[1]));
    const out = {};
    for (const n of ['A', 'B']) {
      const P = L.match(new RegExp(`Point ${n} \\((-?\\d+) ; (-?\\d+)\\)\\. Tangente en ${n}, en pointillés, passant par les points \\((-?\\d+) ; (-?\\d+)\\) et \\((-?\\d+) ; (-?\\d+)\\)`));
      if (!P) continue;
      const [x, y, x1, y1, x2, y2] = P.slice(1).map(Number);
      if (!near(f(x), y)) throw new Error(`${n} hors de la courbe`);
      if (x1 !== x || y1 !== y) throw new Error(`tangente en ${n} ne passant pas par ${n}`);
      const m = (y2 - y1) / (x2 - x1);
      if (!near(m, der(f)(x), 1e-6)) throw new Error(`droite en ${n} non tangente : pente ${m}, f'(${x}) = ${der(f)(x)}`);
      out[n] = { x, y, m };
    }
    return { f, ...out };
  };
  /** « y=1/2x-3 » -> [m, p] */
  const lineRaw = (a) => {
    const s = String(a).replace(/\s+/g, '').replace(/^y=/, '');
    let m = 0; let p = 0;
    for (const t of s.match(/[+-]?[^+-]+/g) || []) {
      if (/x$/.test(t)) { const c = t.slice(0, -1); m += c === '' || c === '+' ? 1 : c === '-' ? -1 : num(c); } else p += num(t);
    }
    return [m, p];
  };

  // ---------------------------------------------------------------- variations
  /** Vraie si l'affirmation « f est croissante sur I1, … » est exacte pour la dérivée d sur le domaine [D0 ; D1] */
  const claimTrue = (o, d, D0, D1) => {
    const B = (b) => (b === '-\\infty' ? -Infinity : b === '+\\infty' ? Infinity : +b);
    const parts = [...String(o).matchAll(/(décroissante|croissante) sur \$[[\]](-\\infty|-?\d+) ; (\+\\infty|-?\d+)[[\]]\$/g)].map((m) => ({ up: m[1] === 'croissante', lo: B(m[2]), hi: B(m[3]) }));
    if (!parts.length) throw new Error('affirmation illisible ' + o);
    if (parts[0].lo !== D0 || parts[parts.length - 1].hi !== D1) return false;
    for (let i = 1; i < parts.length; i++) if (parts[i].lo !== parts[i - 1].hi) return false;
    return parts.every(({ up, lo, hi }) => {
      const a = Math.max(lo, -40); const b = Math.min(hi, 40);
      for (let i = 0; i < 60; i++) { const x = a + ((b - a) * (i + 0.5)) / 60; if (up ? d(x) < -eps : d(x) > eps) return false; }
      return true;
    });
  };
  /** La bonne réponse est la seule affirmation exacte */
  const onlyTrue = (q, isTrue) => {
    if (!isTrue(q.answer)) return `réponse fausse : ${q.answer}`;
    const bad = (q.options || []).filter((o) => o !== q.answer && isTrue(o));
    return bad.length ? `distracteur exact : ${bad[0]}` : true;
  };
  /** Ensemble saisi « [a;b[∪]c;d] » : appartenance */
  const inSet = (a, x) => String(a).replace(/\s+/g, '').split(/∪|U/).some((iv) => {
    const m = iv.match(/^([[\]])(-?\d+);(-?\d+)([[\]])$/);
    if (!m) throw new Error('intervalle illisible ' + iv);
    const lo = +m[2]; const hi = +m[3];
    return (m[1] === '[' ? x >= lo : x > lo) && (m[4] === ']' ? x <= hi : x < hi);
  });

  // ---------------------------------------------------------------- suites
  const nuage = (s) => {
    const L = lab(s);
    const step = +mat(L, /gradué de (\d+) en \1/)[1];
    const P = pts(mat(L, /\(u_n\) : (.*?)\. Axe/)[1]);
    P.forEach(([n, v], i) => { if (n !== i) throw new Error('rangs non consécutifs'); if (v % step !== 0) throw new Error(`u_${n} = ${v} hors graduation`); });
    return P.map(([, v]) => v);
  };
  const isArith = (u) => u.every((v, i) => i === 0 || v - u[i - 1] === u[1] - u[0]) && u[1] !== u[0];
  const isGeo = (u) => u[0] !== 0 && u.every((v, i) => i === 0 || near(v * u[0], u[i - 1] * u[1])) && u[1] !== u[0];

  // ---------------------------------------------------------------- cercle
  const cercle = (s) => {
    const L = lab(s);
    const grad = +mat(L, /partagé en (\d+) arcs/)[1];
    const P = {};
    for (const m of mat(L, /sens direct à partir de I : (.*)\.$/)[1].split(', ')) { const r = m.match(/^([A-Z]) en (\d+)$/); P[r[1]] = +r[2]; }
    return { grad, P };
  };
  const mod2pi = (v) => ((v % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

  const n1A2 = {
    'Nombre dérivé lu sur une tangente tracée': (q, s) => {
      const { A } = tangentFig(s);
      const a = +mat(s, /Lire graphiquement \$f\((-?\d+)\)\$ et \$f'\((-?\d+)\)\$/)[1];
      if (a !== A.x) return 'abscisse demandée ≠ A';
      return cmpTup(q, [A.y, A.m]);
    },
    'Équation d\'une tangente lue sur un graphique': (q, s) => {
      const { A } = tangentFig(s);
      if (q.answerType !== 'equationDroite') return 'answerType ' + q.answerType;
      const [m, p] = lineRaw(inp(q));
      return (near(m, A.m) && near(p, A.y - A.m * A.x)) || `saisie ${inp(q)} ≠ tangente de pente ${A.m} en (${A.x} ; ${A.y})`;
    },
    'Associer deux tangentes à leurs nombres dérivés': (q, s) => {
      const { f, A, B } = tangentFig(s);
      if (!A || !B) return 'deux tangentes attendues';
      const d = der(f);
      return onlyTrue(q, (o) => {
        const cl = [...String(o).matchAll(/\$f('?)\((-?\d+)\) = (-?\d+)\$/g)];
        if (cl.length !== 2) throw new Error('option illisible ' + o);
        return cl.every((m) => near(m[1] ? d(+m[2]) : f(+m[2]), +m[3], 1e-6));
      });
    }
  };

  const cub = (s) => {
    const m = mat(lab(s), /sur l'intervalle \[(-?\d+) ; (-?\d+)\] .*tangentes horizontales aux points \((-?\d+) ; (-?\d+)\) et \((-?\d+) ; (-?\d+)\)/).slice(1).map(Number);
    const [xa, xb, p, yp, qq, yq] = m;
    return { xa, xb, p, q: qq, ...cubicHT(p, yp, qq, yq) };
  };
  const n1A3 = {
    'Variations lues sur la courbe d\'une fonction': (q, s) => { const C = cub(s); return onlyTrue(q, (o) => claimTrue(o, C.df, C.xa, C.xb)); },
    'Lire les solutions de $f\'(x) = 0$ sur une courbe': (q, s) => {
      const C = cub(s);
      const z = [];
      const n = 4000;
      for (let i = 1; i < n; i++) {
        const x = C.xa + ((C.xb - C.xa) * i) / n; const y = C.xa + ((C.xb - C.xa) * (i + 1)) / n;
        if (Math.abs(C.df(x)) < 1e-9) z.push(x); else if (C.df(x) * C.df(y) < 0 && Math.abs(C.df(y)) > 1e-9) z.push((x + y) / 2);
      }
      return cmpTup(q, z.map((x) => Math.round(x * 1000) / 1000));
    },
    'Signe de la dérivée lu sur la courbe de $f$': (q, s) => {
      const C = cub(s);
      const op = mat(s, /l'inéquation \$f'\(x\) (>|<|\\ge|\\le) 0\$/)[1];
      if (q.answerType !== 'intervalle') return 'answerType ' + q.answerType;
      const rel = { '>': (v) => v > eps, '<': (v) => v < -eps, '\\ge': (v) => v >= -eps, '\\le': (v) => v <= eps }[op];
      for (let i = 0; i <= 400; i++) {
        const x = C.xa + ((C.xb - C.xa) * i) / 400;
        if (inSet(inp(q), x) !== rel(C.df(x))) return `x = ${x} mal classé par ${inp(q)}`;
      }
      for (let x = C.xa; x <= C.xb; x++) if (inSet(inp(q), x) !== rel(C.df(x))) return `x = ${x} mal classé par ${inp(q)}`;
      return true;
    },
    'Variations de $f$ lues sur la courbe de $f\'$': (q, s) => {
      const P = pts(mat(lab(s), /Courbe de la fonction dérivée f' \(parabole\) passant par les points (.*?)\.$/)[1]);
      if (P.length !== 3) return 'parabole illisible';
      const g = (x) => P.reduce((t, [xi, yi], i) => t + yi * P.reduce((p, [xj], j) => (j === i ? p : p * (x - xj) / (xi - xj)), 1), 0);
      return onlyTrue(q, (o) => claimTrue(o, g, -Infinity, Infinity));
    }
  };

  const n1A5 = {
    'Lire un terme sur un nuage de points': (q, s) => {
      const u = nuage(s);
      let m = s.match(/Lire la valeur de \$u_\{(\d+)\}\$/);
      if (m) return cmpTup(q, [u[+m[1]]]);
      m = mat(s, /a-t-on \$u_n = (-?\d+)\$/);
      const ns = u.map((v, n) => n).filter((n) => u[n] === +m[1]);
      return ns.length === 1 ? cmpTup(q, ns) : `${ns.length} rangs pour u_n = ${m[1]}`;
    },
    'Sens de variation lu sur un nuage de points': (q, s) => {
      const u = nuage(s);
      const mono = (a, b, up) => { for (let i = a + 1; i <= b; i++) if (up ? u[i] <= u[i - 1] : u[i] >= u[i - 1]) return false; return true; };
      const N = u.length - 1;
      return onlyTrue(q, (o) => {
        let m;
        if ((m = o.match(/semble (dé)?croissante jusqu'au rang \$(\d+)\$, puis (dé)?croissante\.$/))) return !!m[1] !== !!m[3] && mono(0, +m[2], !m[1]) && mono(+m[2], N, !m[3]);
        if ((m = o.match(/semble (dé)?croissante\.$/))) return mono(0, N, !m[1]);
        throw new Error('option illisible ' + o);
      });
    }
  };

  const n1A6 = {
    'Suite arithmétique lue sur un nuage de points': (q, s) => {
      const u = nuage(s);
      if (!isArith(u)) return 'nuage non arithmétique';
      return cmpTup(q, [u[0], u[1] - u[0]]);
    },
    'Nature d\'une suite lue sur un nuage de points': (q, s) => {
      const u = nuage(s);
      return onlyTrue(q, (o) => {
        if (/ni arithmétique ni géométrique/.test(o)) return !isArith(u) && !isGeo(u);
        const m = o.match(/(arithmétique|géométrique) de raison \$(.*)\$\.$/);
        if (!m) throw new Error('option illisible ' + o);
        const r = tnum(m[2]);
        if (Number.isNaN(r)) throw new Error('raison illisible ' + m[2]);
        return m[1] === 'arithmétique' ? isArith(u) && near(u[1] - u[0], r) : isGeo(u) && near(u[1], u[0] * r);
      });
    },
    'Terme de rang élevé à partir d\'un nuage de points': (q, s) => {
      const u = nuage(s);
      const N = +mat(s, /Calculer \$u_\{(\d+)\}\$/)[1];
      if (/est arithmétique/.test(s)) { if (!isArith(u)) return 'nuage non arithmétique'; return cmpTup(q, [u[0] + N * (u[1] - u[0])]); }
      if (!isGeo(u)) return 'nuage non géométrique';
      return cmpTup(q, [u[0] * (u[1] / u[0]) ** N]);
    }
  };

  const n1G1 = {
    'Lire le réel associé à un point du cercle': (q, s) => {
      const { grad, P } = cercle(s);
      const v = num(inp(q));
      const pos = /l'intervalle \$\[0 ; 2\\pi\[\$/.test(s);
      if (!pos && !/l'intervalle \$\]-\\pi ; \\pi\]\$/.test(s)) return 'intervalle illisible';
      if (pos ? !(v >= -eps && v < 2 * Math.PI - 1e-7) : !(v > -Math.PI + 1e-7 && v <= Math.PI + eps)) return `${inp(q)} hors de l'intervalle`;
      const d = mod2pi(v - (2 * Math.PI * P.M) / grad);
      return (d < 1e-7 || 2 * Math.PI - d < 1e-7) || `${inp(q)} n'est pas associé à M (graduation ${P.M}/${grad})`;
    },
    'Cosinus ou sinus lu sur le cercle trigonométrique': (q, s) => {
      const { grad, P } = cercle(s);
      const fn = mat(s, /Donner la valeur exacte de \$\\(cos|sin) x\$/)[1];
      const th = (2 * Math.PI * P.M) / grad;
      return cmpTup(q, [fn === 'cos' ? Math.cos(th) : Math.sin(th)]);
    },
    'Retrouver le point associé à un réel': (q, s) => {
      const { grad, P } = cercle(s);
      const m = mat(s, /au réel \$x = (-?)(?:\\frac\{(\d*)\\pi\}\{(\d+)\}|(\d*)\\pi)\$/);
      const k = m[2] !== undefined ? (m[2] === '' ? 1 : +m[2]) : m[4] === '' ? 1 : +m[4];
      const x = (m[1] ? -1 : 1) * k * Math.PI / (m[3] ? +m[3] : 1);
      const idx = mod2pi(x) / ((2 * Math.PI) / grad);
      const hit = Object.keys(P).filter((n) => Math.abs(P[n] - idx) < 1e-6 || Math.abs(P[n] + grad - idx) < 1e-6);
      if (hit.length !== 1) return `${hit.length} points associés à x`;
      return onlyTrue(q, (o) => mat(o, /^Le point \$([A-Z])\$$/)[1] === hit[0]);
    }
  };

  const by = (map) => (q) => { const f = map[q.title]; return f ? f(q, st(q)) : undefined; };
  return { '1A2': by(n1A2), '1A3': by(n1A3), '1A5': by(n1A5), '1A6': by(n1A6), '1G1': by(n1G1) };
};
