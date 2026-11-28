/**
 * Vérifications indépendantes des familles de js/lyceeFigures2nde.js : recalcul de la réponse à partir de l'énoncé
 * (et des données de la figure, données dans son aria-label), sans réutiliser le code du générateur.
 * Clé : identifiant de chapitre ; la fonction renvoie true (vérifiée), un message (erreur),
 * 'skip' ou undefined (famille non reconnue ici).
 */
'use strict';
module.exports = (V) => {
  const near = (a, b, e = 1e-9) => Math.abs(a - b) < e * Math.max(1, Math.abs(a), Math.abs(b));
  const st = (q) => String(q.statement);
  const mat = (s, re) => { const m = s.match(re); if (!m) throw new Error('motif absent ' + re); return m; };
  const label = (s) => mat(s, /aria-label="([^"]*)"/)[1];
  /** saisie attendue : q.exactInput (QCM converti) ou q.answer (saisie native) */
  const inp = (q) => (q.exactInput !== undefined ? q.exactInput : q.type === 'exact' ? q.answer : null);
  /** valeur d'une saisie élève : 3, -2/3, 1,5, 2√5, √13 */
  const one = (t) => {
    t = String(t).trim().replace(/−/g, '-');
    let m;
    if ((m = t.match(/^(-?)(\d*)√(\d+)$/))) return (m[1] ? -1 : 1) * (m[2] ? +m[2] : 1) * Math.sqrt(+m[3]);
    if ((m = t.match(/^(-?\d+)\/(\d+)$/))) return +m[1] / +m[2];
    if (/^-?\d+(,\d+)?$/.test(t)) return parseFloat(t.replace(',', '.'));
    return NaN;
  };
  const vals = (s) => { s = String(s).trim(); return /^\(.*\)$/.test(s) ? s.slice(1, -1).split(';').map(one) : [one(s)]; };
  const cmp = (q, exp) => {
    const s = inp(q);
    if (s === null) return 'saisie exacte absente';
    const got = vals(s);
    exp = [].concat(exp);
    if (got.length !== exp.length || got.some((g, i) => !Number.isFinite(g) || !near(g, exp[i]))) return `attendu (${exp.join(';')}), saisie ${s}`;
    return true;
  };

  // ---------- figures planes ----------
  const points = (s) => {
    const m = mat(label(s), /Points marqués : (.*?)(\.|$)/)[1];
    const out = {};
    for (const p of m.matchAll(/([A-Z]) \((-?\d+) ; (-?\d+)\)/g)) out[p[1]] = [+p[2], +p[3]];
    return out;
  };
  const lines = (s) => {
    const out = {};
    for (const m of label(s).matchAll(/Droite (\w+)(?: en (?:trait plein|pointillés))? passant par les points \((-?\d+) ; (-?\d+)\) et \((-?\d+) ; (-?\d+)\)/g)) {
      out[m[1]] = [[+m[2], +m[3]], [+m[4], +m[5]]];
    }
    if (!Object.keys(out).length) throw new Error('aucune droite dans le libellé');
    return out;
  };
  /** droite passant par deux points : { vert: k } ou { m, p } */
  const thru = ([P, Q]) => {
    if (P[0] === Q[0]) { if (P[1] === Q[1]) throw new Error('points confondus'); return { vert: P[0] }; }
    const m = (Q[1] - P[1]) / (Q[0] - P[0]);
    return { m, p: P[1] - m * P[0] };
  };
  /** membre de droite « 2/3x - 1 », « -x », « 4 » -> [m, p] */
  const lin = (s) => {
    s = String(s).replace(/\s+/g, '').replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2');
    let m = 0;
    let p = 0;
    let pos = 0;
    const re = /([+-]?)(\d+(?:\/\d+)?)?(x?)/g;
    let t;
    while (pos < s.length && (t = re.exec(s)) && t[0] !== '') {
      if (t.index !== pos) throw new Error('équation illisible ' + s);
      pos = re.lastIndex;
      if (!t[2] && !t[3]) throw new Error('équation illisible ' + s);
      const c = (t[1] === '-' ? -1 : 1) * (t[2] ? one(t[2]) : 1);
      if (t[3]) m += c; else p += c;
    }
    if (pos !== s.length) throw new Error('équation illisible ' + s);
    return [m, p];
  };
  /** équation LaTeX ou texte « y = … » / « x = k » -> prédicat sur un point */
  const eqPred = (e) => {
    e = String(e).replace(/^\$|\$$/g, '').replace(/^d : /, '').trim();
    let k;
    if ((k = e.match(/^x\s*=\s*(-?\d+)$/))) return (P) => P[0] === +k[1];
    const [m, p] = lin(mat(e, /^y\s*=\s*(.*)$/)[1]);
    return (P) => near(P[1], m * P[0] + p);
  };

  // ---------- arbres ----------
  const prob = (t) => (t === '?' ? null : one(t));
  /** { parent: [{ n, p, miss }] }, '?' complétée par la règle des nœuds (somme 1 vérifiée) */
  const tree = (s) => {
    const out = {};
    for (const m of label(s).matchAll(/Branches issues de (la racine|[^:.]+?) : ([^.]+)\./g)) {
      out[m[1] === 'la racine' ? '' : m[1]] = [...m[2].matchAll(/([^,(]+?) \(([^)]+)\)/g)].map((b) => ({ n: b[1].trim(), p: prob(b[2]), miss: b[2] === '?' }));
    }
    if (!out['']) throw new Error('arbre illisible');
    for (const [k, list] of Object.entries(out)) {
      const miss = list.filter((b) => b.miss);
      if (miss.length > 1) throw new Error('deux branches inconnues sous ' + k);
      const known = list.filter((b) => !b.miss).reduce((a, b) => a + b.p, 0);
      if (miss.length) miss[0].p = 1 - known;
      if (!near(list.reduce((a, b) => a + b.p, 0), 1) || list.some((b) => !(b.p > 0 && b.p < 1))) throw new Error('nœud ' + k + ' incohérent');
      if (k && !out[''].some((b) => b.n === k)) throw new Error('nœud inconnu ' + k);
    }
    return out;
  };
  const evName = (t) => String(t).trim().replace(/^\\(?:bar|overline)\{(\w)\}$/, 'non $1');
  const br = (T, parent, n) => { const b = (T[parent] || []).find((x) => x.n === n); if (!b) throw new Error(`branche ${parent} -> ${n} absente`); return b.p; };
  const path = (T, a, b) => br(T, '', a) * br(T, a, b);
  const total = (T, b) => T[''].reduce((s, x) => s + x.p * br(T, x.n, b), 0);

  const by = (map) => (q) => { const f = map[q.title]; if (!f) return undefined; return f(q, st(q)); };

  // ---------------------------------------------------------------- 2G1
  const n2G1 = {
    'Lire les coordonnées d\'un point dans un repère': (q, s) => {
      const P = points(s)[mat(s, /Lire les coordonnées du point \$([A-Z])\$/)[1]];
      return P ? cmp(q, P) : 'point demandé absent de la figure';
    },
    'Milieu d\'un segment lu sur une figure': (q, s) => {
      const P = points(s);
      if (!P.A || !P.B) return 'A ou B absent';
      return cmp(q, [(P.A[0] + P.B[0]) / 2, (P.A[1] + P.B[1]) / 2]);
    },
    'Distance lue dans un repère orthonormé': (q, s) => {
      const P = points(s);
      if (!P.A || !P.B) return 'A ou B absent';
      const r = cmp(q, Math.hypot(P.B[0] - P.A[0], P.B[1] - P.A[1]));
      if (r !== true) return r;
      const m = String(inp(q)).match(/√(\d+)$/);
      if (m) { for (let k = 2; k * k <= +m[1]; k++) if (+m[1] % (k * k) === 0) return `racine non simplifiée ${inp(q)}`; }
      return true;
    },
    'Nature d\'un quadrilatère lue dans un repère': (q, s) => {
      const { A, B, C, D } = points(s);
      if (!A || !B || !C || !D) return 'sommet absent';
      if (!/Côtés tracés : \[AB\], \[BC\], \[CD\], \[DA\]/.test(label(s))) return 'côtés non décrits';
      const d2 = (P, Q) => (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2;
      // quadrilatère non croisé
      const W = [A, B, C, D];
      const cr = W.map((P, i) => { const Q = W[(i + 1) % 4]; const R = W[(i + 2) % 4]; return Math.sign((Q[0] - P[0]) * (R[1] - Q[1]) - (Q[1] - P[1]) * (R[0] - Q[0])); });
      if (!cr.every((c) => c === cr[0] && c !== 0)) return 'quadrilatère croisé ou aplati';
      const para = A[0] + C[0] === B[0] + D[0] && A[1] + C[1] === B[1] + D[1];
      const rect = para && d2(A, C) === d2(B, D);
      const los = para && d2(A, B) === d2(B, C);
      const exp = !para ? /pas un parallélogramme/ : rect && los ? /^Un carré$/ : rect ? /^Un rectangle qui/ : los ? /^Un losange qui/ : /^Un parallélogramme qui/;
      if (!exp.test(q.answer)) return `réponse ${q.answer} (parallélogramme ${para}, rectangle ${rect}, losange ${los})`;
      const bad = (q.options || []).filter((o) => o !== q.answer && exp.test(o));
      return !bad.length || `distracteur vrai ${bad[0]}`;
    }
  };

  // ---------------------------------------------------------------- 2G3
  const n2G3 = {
    'Lire le coefficient directeur d\'une droite tracée': (q, s) => { const d = thru(lines(s).d); return d.vert !== undefined ? 'droite verticale' : cmp(q, d.m); },
    'Lire l\'ordonnée à l\'origine d\'une droite tracée': (q, s) => {
      const d = thru(lines(s).d);
      if (d.vert !== undefined || !Number.isInteger(Math.round(d.p * 1e9) / 1e9)) return 'ordonnée à l\'origine non lisible sur un nœud';
      return cmp(q, d.p);
    },
    'Équation réduite d\'une droite tracée': (q, s) => {
      const d = thru(lines(s).d);
      if (d.vert !== undefined) return 'droite verticale';
      const [m, p] = lin(mat(String(q.answer).replace(/\s+/g, ''), /^y=(.*)$/)[1]);
      return (near(m, d.m) && near(p, d.p)) || `équation ${q.answer} au lieu de m = ${d.m}, p = ${d.p}`;
    },
    'Associer une droite tracée à son équation': (q, s) => {
      const D = lines(s).d;
      const ok = (o) => { const f = eqPred(o); return D.every((P) => f(P)); };
      if (!ok(q.answer)) return `réponse ${q.answer} ne passe pas par les points tracés`;
      const bad = (q.options || []).filter((o) => o !== q.answer && ok(o));
      return !bad.length || `distracteur vrai ${bad[0]}`;
    },
    'Intersection de deux droites tracées': (q, s) => {
      const Ls = lines(s);
      const e1 = lin(mat(s, /d_1 : y = (.*?)\$/)[1]);
      const e2 = lin(mat(s, /d_2 : y = (.*?)\$/)[1]);
      for (const [n, [m, p]] of [['d1', e1], ['d2', e2]]) {
        if (!Ls[n] || !Ls[n].every((P) => near(P[1], m * P[0] + p))) return `droite ${n} tracée différente de son équation`;
      }
      if (near(e1[0], e2[0])) return 'droites parallèles';
      const x = (e2[1] - e1[1]) / (e1[0] - e2[0]);
      const y = e1[0] * x + e1[1];
      if (!near(x, Math.round(x)) || !near(y, Math.round(y)) || Math.abs(x) > 5 || Math.abs(y) > 5) return `intersection (${x} ; ${y}) hors nœud visible`;
      return cmp(q, [x, y]);
    }
  };

  // ---------------------------------------------------------------- arbres (2S2, 1S1)
  const inter = (q, s) => { const m = mat(s, /Calculer \$P\((.+?) \\cap (.+?)\)\$/); return cmp(q, path(tree(s), evName(m[1]), evName(m[2]))); };
  const tot = (q, s) => cmp(q, total(tree(s), evName(mat(s, /Calculer \$P\((\\(?:bar|overline)\{\w\}|\w)\)\$/)[1])));
  const n2S2 = {
    'Branche manquante d\'un arbre pondéré': (q, s) => {
      const T = tree(s);
      const miss = Object.values(T).flat().filter((b) => b.miss);
      return miss.length === 1 ? cmp(q, miss[0].p) : `${miss.length} branches inconnues`;
    },
    'Probabilité d\'un chemin lue sur un arbre': inter,
    'Probabilité d\'un événement lue sur un arbre': tot
  };
  const n1S1 = {
    'Lire une probabilité sur un arbre pondéré': (q, s) => {
      const T = tree(s);
      let m = s.match(/Déterminer \$P_\{(.+?)\}\((.+?)\)\$/);
      if (m) return cmp(q, br(T, evName(m[1]), evName(m[2])));
      m = mat(s, /Déterminer \$P\((.+?)\)\$/);
      return cmp(q, br(T, '', evName(m[1])));
    },
    'Probabilités totales lues sur un arbre': tot,
    'Inverser un conditionnement sur un arbre': (q, s) => {
      const T = tree(s);
      const m = mat(s, /Calculer \$P_\{(.+?)\}\((.+?)\)\$/);
      const b = evName(m[1]);
      const a = evName(m[2]);
      return cmp(q, path(T, a, b) / total(T, b));
    }
  };

  return { '2G1': by(n2G1), '2G3': by(n2G3), '2S2': by(n2S2), '1S1': by(n1S1) };
};
