/**
 * Vérifications indépendantes des familles de js/lyceeFiguresTale.js : recalcul de la réponse à partir de l'énoncé
 * (et des données de la figure, données dans son aria-label), sans réutiliser le code du générateur.
 * Clé : identifiant de chapitre ; la fonction renvoie true (vérifiée), un message (erreur),
 * 'skip' ou undefined (famille non reconnue ici).
 */
'use strict';
module.exports = (V) => {
  const near = (a, b, e = 1e-7) => Math.abs(a - b) < e * Math.max(1, Math.abs(a), Math.abs(b));
  const st = (q) => String(q.statement);
  const grab = (s, re) => { const m = String(s).match(re); if (!m) throw new Error('motif absent ' + re); return m; };
  const labelOf = (q) => grab(st(q), /aria-label="([^"]*)"/)[1];
  /** saisie élève (texte brut) : réponse d'une question exacte, ou saisie associée à un QCM converti */
  const inp = (q) => (q.type === 'exact' ? q.answer : q.exactInput);
  const num = (t) => {
    t = String(t).trim().replace(/[−–]/g, '-').replace(',', '.');
    const m = t.match(/^(-?\d+)\/(\d+)$/);
    return m ? +m[1] / +m[2] : /^-?\d+(\.\d+)?$/.test(t) ? +t : NaN;
  };
  const tuple = (s) => String(s).replace(/\s+/g, '').replace(/^\(|\)$/g, '').split(';').map(num);
  /** compare la saisie (si présente) à des valeurs attendues */
  const cmpIn = (q, vals) => {
    const a = inp(q);
    if (a === undefined || a === null) return q.type === 'exact' ? 'saisie absente' : true;
    const got = tuple(a);
    return (got.length === vals.length && got.every((g, i) => near(g, vals[i]))) || `attendu (${vals.join(';')}), saisie ${a}`;
  };
  /** liste « (x ; y), (x ; y) » -> [[x, y]] ; xs : fonction de lecture des abscisses */
  const ptList = (s, xs = num) => [...String(s).matchAll(/\(([^;()]+) ; ([^;()]+)\)/g)].map((m) => [xs(m[1]), num(m[2])]);
  /** intégrale d'une ligne brisée (nœuds triés) sur [lo ; hi] (bornes aux nœuds) */
  const trap = (P, lo, hi) => {
    let s = 0;
    for (let i = 0; i < P.length - 1; i++) if (P[i][0] >= lo && P[i + 1][0] <= hi) s += (P[i + 1][0] - P[i][0]) * (P[i][1] + P[i + 1][1]) / 2;
    return s;
  };
  /** polynôme d'interpolation de Lagrange des points P */
  const lagr = (P) => (x) => P.reduce((s, [xi, yi], i) => s + yi * P.reduce((p, [xj], j) => (j === i ? p : p * (x - xj) / (xi - xj)), 1), 0);
  const d1 = (f) => (x) => (f(x + 1e-5) - f(x - 1e-5)) / 2e-5;
  /** abscisse en multiples de π du libellé : « -3π/2 », « π », « 0 » */
  const piv = (t) => {
    t = String(t).trim();
    if (t === '0') return 0;
    const m = t.match(/^(-?)(\d*)π(?:\/(\d+))?$/);
    if (!m) throw new Error('abscisse illisible ' + t);
    return (m[1] ? -1 : 1) * (m[2] ? +m[2] : 1) * Math.PI / (m[3] ? +m[3] : 1);
  };
  /** multiple de π en LaTeX : « -\frac{3\pi}{2} », « 2\pi », « 0 » */
  const piTex = (t) => {
    t = String(t).replace(/\s+/g, '');
    if (t === '0') return 0;
    let m = t.match(/^(-?)\\frac\{(\d*)\\pi\}\{(\d+)\}$/);
    if (m) return (m[1] ? -1 : 1) * (m[2] ? +m[2] : 1) * Math.PI / +m[3];
    m = t.match(/^(-?)(\d*)\\pi$/);
    if (m) return (m[1] ? -1 : 1) * (m[2] ? +m[2] : 1) * Math.PI;
    throw new Error('multiple de π illisible ' + t);
  };
  /** intervalle LaTeX « [a ; b[ » -> prédicat ; bornes : 0, 1, e, e^{n}, e^{\frac{p}{q}}, +\infty */
  const expEnd = (t) => {
    t = t.trim();
    if (t === '+\\infty') return Infinity;
    if (t === '0') return 0;
    if (t === '1') return 1;
    if (t === 'e') return Math.E;
    const m = t.match(/^e\^\{(-?)(?:\\frac\{(\d+)\}\{(\d+)\}|(\d+))\}$/);
    if (!m) throw new Error('borne illisible ' + t);
    return Math.exp((m[1] ? -1 : 1) * (m[4] ? +m[4] : +m[2] / +m[3]));
  };
  const ivPred = (s) => {
    const m = String(s).trim().match(/^\$([[\]])(.*) ; (.*)([[\]])\$$/);
    if (!m) throw new Error('intervalle illisible ' + s);
    const lo = expEnd(m[2]); const hi = expEnd(m[3]);
    return (x) => (m[1] === '[' ? x >= lo : x > lo) && (m[4] === ']' ? x <= hi : x < hi);
  };
  /** réunion d'intervalles fermés à bornes entières « $[a ; b]$ » */
  const ivInt = (s) => {
    const m = String(s).match(/^\$\[(-?\d+) ; (-?\d+)\]\$$/);
    if (!m) throw new Error('intervalle illisible ' + s);
    return [+m[1], +m[2]];
  };

  // ------------------------------------------------------------------ TA3
  const TA3 = {
    'Nombre de solutions lu sur un tableau de variations': (q) => {
      const ligne = (re) => grab(st(q), re)[1].split('|').map((c) => c.replace(/[$\s]/g, '').replace('\\infty', '∞'));
      const x = ligne(/^\| \$x\$ \|(.*)\|$/m), f = ligne(/^\| \$f\(x\)\$ \|(.*)\|$/m);
      const val = (t) => (t === '-∞' ? -Infinity : t === '+∞' ? Infinity : t === '' ? NaN : +t);
      const vs = f.filter((_, i) => i % 2 === 0).map(val), ar = f.filter((_, i) => i % 2);
      if (x.length !== f.length || vs.some(Number.isNaN) || ar.some((a, i) => !/^[↗↘]$/.test(a) || x[2 * i + 1] !== '')) return 'tableau incohérent';
      for (let i = 0; i < ar.length; i++) if ((vs[i + 1] > vs[i]) !== (ar[i] === '↗')) return `flèche ${i} incohérente`;
      const k = +grab(st(q), /l'équation \$f\(x\) = (-?\d+)\$/)[1];
      if (vs.some((v) => v === k)) return 'k égal à une valeur du tableau';
      let n = 0;
      for (let i = 0; i < ar.length; i++) if (k > Math.min(vs[i], vs[i + 1]) && k < Math.max(vs[i], vs[i + 1])) n++;
      return cmpIn(q, [n]);
    },
    'Encadrer une solution par deux entiers consécutifs': (q) => {
      const L = labelOf(q);
      const P = ptList(grab(L, /passant par les points (.*?)\. Droite/)[1]);
      const k = num(grab(L, /d'équation y = (-?[\d,]+)\./)[1]);
      const [p, r] = grab(st(q), /unique solution \$\\alpha\$ sur \$\[(-?\d+) ; (-?\d+)\]\$/).slice(1).map(Number);
      if (P.some(([, y]) => y === k)) return 'k atteint en un nœud';
      const seg = P.filter(([x], i) => i < P.length - 1 && x >= p && x < r);
      const dirs = new Set(seg.map(([x]) => { const i = P.findIndex((t) => t[0] === x); return Math.sign(P[i + 1][1] - P[i][1]); }));
      if (dirs.size !== 1 || dirs.has(0)) return `f non strictement monotone sur [${p} ; ${r}]`;
      const c = seg.filter(([x, y]) => { const i = P.findIndex((t) => t[0] === x); return (y - k) * (P[i + 1][1] - k) < 0; });
      if (c.length !== 1) return `${c.length} solutions sur [${p} ; ${r}]`;
      return cmpIn(q, [c[0][0], c[0][0] + 1]);
    },
    'Encadrer la plus grande solution d\'une équation': (q) => {
      const L = labelOf(q);
      const P = ptList(grab(L, /passant par les points (.*?)\. Droite/)[1]);
      const k = num(grab(L, /d'équation y = (-?[\d,]+)\./)[1]);
      if (P.some(([, y]) => y === k)) return 'k atteint en un nœud';
      const xs = [];
      for (let i = 0; i < P.length - 1; i++) if ((P[i][1] - k) * (P[i + 1][1] - k) < 0) xs.push(P[i][0]);
      const N = +grab(st(q), /admet \$(\d+)\$ solutions/)[1];
      if (N !== xs.length) return `${xs.length} solutions, énoncé ${N}`;
      const t = xs[xs.length - 1];
      return cmpIn(q, [t, t + 1]);
    }
  };

  // ------------------------------------------------------------------ TA5
  const lnAB = (q) => {
    const m = grab(labelOf(q), /A\(1 ; (-?\d+)\) et B\((1\/e|e²|e) ; (-?\d+)\)/);
    const b = +m[1];
    return { b, a: (+m[3] - b) / { '1/e': -1, e: 1, 'e²': 2 }[m[2]] };
  };
  const lnRes = (q) => {
    const { a, b } = lnAB(q);
    if (!a) return 'a nul';
    const m = grab(st(q), /l'inéquation \$f\(x\) (\\ge|\\le) (-?\d+)\$/);
    const k = +m[2];
    const f = (x) => a * Math.log(x) + b;
    const good = (x) => (m[1] === '\\ge' ? f(x) >= k : f(x) <= k);
    const t = Math.exp((k - b) / a);
    const xs = [1e-4, 0.01, 0.2, 0.5, 0.9, 0.99, 1.01, 1.1, 2, 5, 20, 400].map((c) => c * t).concat([0.05, 0.3, 1, 3, 9, 60]);
    const same = (o) => { const pr = ivPred(o); return xs.every((x) => pr(x) === good(x)); };
    if (!same(q.answer)) return `réponse ${q.answer} ≠ solutions de f(x) ${m[1]} ${k} avec a = ${a}, b = ${b}`;
    const bad = (q.options || []).filter((o) => o !== q.answer && same(o));
    return !bad.length || `distracteur également juste ${bad[0]}`;
  };
  const lnPt = (q) => { const [, x, y] = grab(labelOf(q), /(?:B|M)\((1\/e|1|e²|e) ; (-?\d+)\)/); return [{ '1/e': Math.exp(-1), 1: 1, e: Math.E, 'e²': Math.exp(2) }[x], +y]; };
  /** Exposant m quand on demande l'image de e^m, sinon null */
  const imageDe = (q) => { const m = /Calculer \$f\(e\^\{(-?\d+)\}\)\$/.exec(st(q)); return m && Math.exp(+m[1]); };
  const TA5 = {
    'Coefficient de $a\\ln(x)$ lu sur la courbe': (q) => { const [x, y] = lnPt(q); return /A\(1 ; 0\)/.test(labelOf(q)) ? cmpIn(q, [y / Math.log(x) * (imageDe(q) ? Math.log(imageDe(q)) : 1)]) : 'b non nul'; },
    'Constante de $\\ln(x) + b$ lue sur la courbe': (q) => { const [x, y] = lnPt(q); return cmpIn(q, [y - Math.log(x) + (imageDe(q) ? Math.log(imageDe(q)) : 0)]); },
    'Retrouver $a$ et $b$ sur la courbe de $a\\ln(x) + b$': (q) => { const { a, b } = lnAB(q); return cmpIn(q, [a, b]); },
    'Lecture graphique puis inéquation $f(x) \\ge 0$ ou $f(x) \\le 0$': lnRes,
    'Lecture graphique puis inéquation avec un logarithme': lnRes
  };

  // ------------------------------------------------------------------ TA7
  const broken = (L, name = 'f') => ptList(grab(L, new RegExp(`Ligne brisée représentant ${name} sur \\[.*?\\], reliant les points (.*?)\\. `))[1]);
  const bounds = (q) => grab(st(q), /\\int_\{(-?\d+)\}\^\{(-?\d+)\}/).slice(1).map(Number);
  const TA7 = {
    'Intégrale d\'une fonction en escalier': (q) => {
      const m = grab(labelOf(q), /Fonction en escalier f sur \[(-?\d+) ; (-?\d+)\] : (.*?)\. Le domaine/);
      const steps = [...m[3].matchAll(/f\(x\) = (-?\d+) pour x dans \](-?\d+) ; (-?\d+)\[/g)].map((t) => [+t[1], +t[2], +t[3]]);
      const [lo, hi] = bounds(q);
      if (lo !== +m[1] || hi !== +m[2]) return 'bornes ≠ domaine tracé';
      for (let i = 1; i < steps.length; i++) if (steps[i][1] !== steps[i - 1][2]) return 'paliers non contigus';
      if (steps.some((s) => s[0] < 0)) return 'fonction non positive';
      return cmpIn(q, [steps.reduce((s, [h, a, b]) => s + h * (b - a), 0)]);
    },
    'Intégrale lue comme une aire sous une ligne brisée': (q) => {
      const P = broken(labelOf(q));
      if (P.some(([, y]) => y < 0)) return 'fonction non positive';
      const [lo, hi] = bounds(q);
      return cmpIn(q, [trap(P, lo, hi)]);
    },
    'Intégrale d\'une fonction qui change de signe': (q) => {
      const P = broken(labelOf(q));
      for (let i = 0; i < P.length - 1; i++) if (P[i][1] * P[i + 1][1] < 0) return 'changement de signe hors nœud';
      const [lo, hi] = bounds(q);
      return cmpIn(q, [trap(P, lo, hi)]);
    },
    'Valeur moyenne lue sur une ligne brisée': (q) => {
      const P = broken(labelOf(q));
      const [lo, hi] = grab(st(q), /valeur moyenne \$\\mu\$ de \$f\$ sur \$\[(-?\d+) ; (-?\d+)\]\$/).slice(1).map(Number);
      return cmpIn(q, [trap(P, lo, hi) / (hi - lo)]);
    },
    'Aire entre deux courbes lue sur un graphique': (q) => {
      const L = labelOf(q);
      const F = ptList(grab(L, /La courbe C_f relie les points (.*?)\. /)[1]);
      const G = ptList(grab(L, /La courbe C_g, en pointillés, relie les points (.*?)\. /)[1]);
      if (F.length !== G.length || F.some((p, i) => p[0] !== G[i][0])) return 'abscisses différentes';
      if (F.some((p, i) => p[1] < G[i][1])) return 'C_f passe sous C_g';
      const [lo, hi] = grab(st(q), /\$x = (-?\d+)\$ et \$x = (-?\d+)\$/).slice(1).map(Number);
      return cmpIn(q, [trap(F, lo, hi) - trap(G, lo, hi)]);
    }
  };

  // ------------------------------------------------------------------ TA8
  const TA8 = {
    'Signe de $f\'\'$ lu sur la courbe de $f\'$': (q) => {
      const P = ptList(grab(labelOf(q), /passant par les points (.*?)\.$/)[1]);
      const f2 = d1(lagr(P)); // f'' = (f')'
      const [lo, hi] = grab(st(q), /deux fois dérivable sur \$\[(-?\d+) ; (-?\d+)\]\$/).slice(1).map(Number);
      const le = /f''\(x\) \\le 0/.test(st(q));
      const xs = [];
      for (let x = lo + 0.13; x < hi; x += 0.25) if (Math.abs(f2(x)) > 1e-3) xs.push(x);
      const same = (o) => { const [u, v] = ivInt(o); return xs.every((x) => (x >= u && x <= v) === (le ? f2(x) <= 0 : f2(x) >= 0)); };
      if (!same(q.answer)) return `réponse ${q.answer} ≠ ensemble où f'' ${le ? '≤' : '≥'} 0`;
      const bad = (q.options || []).filter((o) => o !== q.answer && same(o));
      return !bad.length || `distracteur également juste ${bad[0]}`;
    },
    'Extremum de $f\'$ lu sur la courbe de $f\'\'$': (q) => {
      const P = ptList(grab(labelOf(q), /passant par les points (.*?)\.$/)[1]);
      const f2 = lagr(P);
      const max = /admet un maximum local/.test(st(q));
      const [lo, hi] = grab(st(q), /deux fois dérivable sur \$\[(-?\d+) ; (-?\d+)\]\$/).slice(1).map(Number);
      const xs = [];
      for (let x = lo; x < hi; x += 0.5) {
        const a = f2(x + 0.01); const b = f2(x + 0.49);
        // changements de signe de f'' aux points de la grille de pas 1/2
        const c = x + 0.5;
        if (c < hi && f2(c - 0.01) * f2(c + 0.01) < 0 && (max ? f2(c - 0.01) > 0 : f2(c - 0.01) < 0)) xs.push(c);
        if (a * b < 0) return 'changement de signe hors de la grille';
      }
      if (xs.length !== 1) return `${xs.length} ${max ? 'maximums' : 'minimums'} locaux de f'`;
      return cmpIn(q, [xs[0]]);
    },
    'Dérivée d\'une composée lue sur la courbe de $u$': (q) => {
      const L = labelOf(q);
      const P = ptList(grab(L, /passant par les points (.*?)\. Tangente/)[1]);
      const m = grab(L, /passant par les points A\((-?\d+) ; (-?\d+)\) et B\((-?\d+) ; (-?\d+)\)/).slice(1).map(Number);
      const [a, ua, xb, yb] = m;
      const slope = (yb - ua) / (xb - a);
      const u = lagr(P);
      if (!near(u(a), ua)) return 'A hors de la courbe';
      if (!near(d1(u)(a), slope, 1e-5)) return `droite AB non tangente (pente ${slope}, u'(a) = ${d1(u)(a)})`;
      const F = grab(st(q), /par \$f\(x\) = (.*?)\$\. Calculer \$f'\((-?\d+)\)\$/);
      if (+F[2] !== a) return 'abscisse différente de celle de A';
      const e = F[1];
      let v;
      if (/^\\left\(u\(x\)\\right\)\^2$/.test(e)) v = 2 * ua * slope;
      else if (/^\\left\(u\(x\)\\right\)\^3$/.test(e)) v = 3 * ua * ua * slope;
      else if (e === 'e^{u(x)}') v = slope * Math.exp(ua);
      else if (e === '\\sqrt{u(x)}') v = ua > 0 ? slope / (2 * Math.sqrt(ua)) : NaN;
      else if (e === '\\ln\\left(u(x)\\right)') v = ua > 0 ? slope / ua : NaN;
      else if (e === '\\frac{1}{u(x)}') v = ua !== 0 ? -slope / (ua * ua) : NaN;
      else return 'composée non reconnue ' + e;
      if (!Number.isFinite(v)) return 'f non dérivable en a';
      return cmpIn(q, [v]);
    }
  };

  // ------------------------------------------------------------------ TA9
  const trigPts = (q) => ptList(grab(labelOf(q), /passant par les points (.*?)\. Repère/)[1], piv);
  const evalOpt = (o) => {
    const m = String(o).match(/^\$f\(x\) = (-?\d*)\\(sin|cos)\((\d*)x\)\$$/);
    if (!m) throw new Error('expression illisible ' + o);
    const k = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1];
    const a = m[3] ? +m[3] : 1;
    return (x) => k * Math[m[2]](a * x);
  };
  const TA9 = {
    'Parité conjecturée sur une courbe trigonométrique': (q) => {
      const P = trigPts(q);
      const at = (x) => { const p = P.find((t) => near(t[0], x)); return p ? p[1] : undefined; };
      let even = true; let odd = true; let pairs = 0;
      for (const [x, y] of P) {
        if (x <= 0) continue;
        const z = at(-x);
        if (z === undefined) continue;
        pairs++;
        if (!near(z, y)) even = false;
        if (!near(z, -y)) odd = false;
      }
      const y0 = at(0);
      if (y0 !== undefined && !near(y0, 0)) odd = false;
      if (pairs < 2) return 'pas assez de points symétriques';
      const exp = even && odd ? 'à la fois' : even ? '$f$ est paire' : odd ? '$f$ est impaire' : 'ni paire ni impaire';
      return String(q.answer).includes(exp) || `attendu « ${exp} », réponse ${q.answer}`;
    },
    nb: (q) => {
      const fn = grab(q.title, /\\(sin|cos)\(x\) = k/)[1];
      const I = grab(st(q), /\$I = \[(.*?) ; (.*?)\]\$/);
      const lo = piTex(I[1]); const hi = piTex(I[2]);
      const k = grab(st(q), /d'équation \$y = (-?)\\frac\{(\d)\}\{2\}\$/);
      const kv = (k[1] ? -1 : 1) * +k[2] / 2;
      const L = labelOf(q);
      if (!L.includes(`droite en pointillés d'équation y = ${String(kv).replace('.', ',')}`)) return 'droite du libellé ≠ énoncé';
      let n = 0;
      if (Math.abs(kv) <= 1) {
        // solutions explicites : sin x = k <=> x = s0 + 2nπ ou π - s0 + 2nπ ; cos x = k <=> x = ±c0 + 2nπ
        const base = fn === 'sin' ? [Math.asin(kv), Math.PI - Math.asin(kv)] : [Math.acos(kv), -Math.acos(kv)];
        const seen = [];
        for (const b of base) for (let j = -6; j <= 6; j++) { const x = b + 2 * j * Math.PI; if (x >= lo - 1e-9 && x <= hi + 1e-9 && !seen.some((s) => near(s, x))) seen.push(x); }
        n = seen.length;
      }
      return cmpIn(q, [n]);
    },
    'Zéros d\'une fonction trigonométrique lus sur sa courbe': (q) => {
      const P = trigPts(q);
      const I = grab(st(q), /\$I = \[(.*?) ; (.*?)\]\$/);
      const lo = piTex(I[1]); const hi = piTex(I[2]);
      if (!near(P[0][0], lo) || !near(P[P.length - 1][0], hi)) return 'courbe tracée sur un autre intervalle';
      for (let i = 0; i < P.length - 1; i++) if (P[i][1] * P[i + 1][1] < 0) return 'zéro entre deux points listés';
      const z = P.filter(([, y]) => y === 0).map(([x]) => x / Math.PI);
      const a = String(q.answer).replace(/^\$|\$$/g, '');
      const got = /\\emptyset/.test(a) ? [] : grab(a, /\\left\\\{(.*)\\right\\\}/)[1].split(' ; ').map((t) => piTex(t) / Math.PI);
      if (got.length !== z.length || got.some((g, i) => !near(g, z[i]))) return `zéros ${z.join(';')}π, réponse ${q.answer}`;
      const x = inp(q);
      if (x === undefined) return true;
      if (!z.length) return /^aucune$/i.test(x) || `saisie ${x}`;
      const tv = tuple(x);
      return (tv.length === z.length && tv.every((t, i) => near(t, z[i]))) || `saisie ${x} ≠ quotients par π ${z.join(';')}`;
    },
    'Reconnaître une fonction trigonométrique sur sa courbe': (q) => {
      const P = trigPts(q);
      const fits = (o) => P.every(([x, y]) => near(evalOpt(o)(x), y, 1e-6));
      if (!fits(q.answer)) return `réponse ${q.answer} ne passe pas par les points tracés`;
      const bad = (q.options || []).filter((o) => o !== q.answer && fits(o));
      return !bad.length || `distracteur également juste ${bad[0]}`;
    }
  };
  TA9['Nombre de solutions de $\\sin(x) = k$ lu sur la courbe'] = TA9.nb;
  TA9['Nombre de solutions de $\\cos(x) = k$ lu sur la courbe'] = TA9.nb;
  delete TA9.nb;

  const by = (map) => (q) => (Object.prototype.hasOwnProperty.call(map, q.title) ? map[q.title](q) : undefined);
  return { TA3: by(TA3), TA5: by(TA5), TA7: by(TA7), TA8: by(TA8), TA9: by(TA9) };
};
