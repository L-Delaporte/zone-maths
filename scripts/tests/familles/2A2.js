'use strict';
/** 2A2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const couples = (t) => [...t.matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]);
const num = (s) => Number(String(s).replace('{,}', '.').replace(',', '.'));
const NB = '(-?\\d+(?:\\{,\\}\\d+)?)';
const lire = (t, re) => { const m = t.match(new RegExp(re.replace(/NB/g, NB))); return m ? m.slice(1).map(num) : null; };

/** Tableau de variations : fonction affine par morceaux qui a ces variations */
const tableau = (q) => {
  const lignes = q.statement.split('\n').filter((l) => /^\|/.test(l)), cases = (l) => l.split('|').slice(1, -1).map((c) => c.replace(/\$/g, '').trim());
  const X = cases(lignes[0]).slice(1), Y = cases(lignes[2]).slice(1), P = [];
  X.forEach((x, i) => { if (x !== '') P.push([+x, +Y[i]]); });
  return P;
};
const image = (P, x) => { for (let i = 1; i < P.length; i++) if (x >= P[i - 1][0] && x <= P[i][0]) return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * (x - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return NaN; };
const grille = (P, pas = 0.125) => { const l = []; for (let x = P[0][0]; x <= P[P.length - 1][0] + 1e-9; x += pas) l.push([x, image(P, x)]); return l; };
/** Toutes les images possibles d'un nombre : plusieurs fonctions monotones par morceaux qui ont ce tableau */
const possibles = (P, x) => [0.05, 0.3, 1, 3, 20].map((e) => { for (let i = 1; i < P.length; i++) if (x >= P[i - 1][0] && x <= P[i][0]) return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * Math.pow((x - P[i - 1][0]) / (P[i][0] - P[i - 1][0]), e); return NaN; });
const signe = (P, u, v) => { // signe commun de f(v) − f(u), 0 si les deux ordres sont possibles
  const m = P.some(([x], i) => i && x > Math.min(u, v) && x < Math.max(u, v)), S = new Set();
  if (!m) possibles(P, u).forEach((a, i) => S.add(Math.sign(possibles(P, v)[i] - a))); else possibles(P, u).forEach((a) => possibles(P, v).forEach((b) => S.add(Math.sign(b - a))));
  S.delete(0); return S.size === 1 ? [...S][0] : 0;
};

/** Nombre de solutions de f(x) = k pour la fonction affine par morceaux du tableau */
const passages = (P, k) => { let n = P.filter((p) => p[1] === k).length; for (let i = 1; i < P.length; i++) { const x = P[i - 1][0] + (k - P[i - 1][1]) * (P[i][0] - P[i - 1][0]) / (P[i][1] - P[i - 1][1]); if (x > P[i - 1][0] + 1e-9 && x < P[i][0] - 1e-9) n++; } return n; };

module.exports = {
  // on parcourt les points de la courbe et on garde la plus longue suite dans le sens demandé
  'Plus grand intervalle où la fonction est croissante ou décroissante': (q) => {
    const P = couples(label(q)), s = /\*\*décroissante\*\*/.test(q.statement) ? -1 : 1; let best = [0, 0], d = 0;
    for (let i = 1; i < P.length; i++) { if ((P[i][1] - P[i - 1][1]) * s > 0) { if (P[i][0] - P[d][0] > best[1] - best[0]) best = [P[d][0], P[i][0]]; } else d = i; }
    return `[${best[0]};${best[1]}]`;
  },
  "Comparer deux images d'après un tableau de variations": (q) => {
    const P = tableau(q), [u, v] = lire(q.statement, 'dire de \\$f\\(NB\\)\\$ et de \\$f\\(NB\\)\\$'), s = signe(P, u, v);
    return q.options.map((t) => (/</.test(t) ? s > 0 : />/.test(t) ? s < 0 : s === 0));
  },
  "La température au fil d'une journée": (q) => {
    const d = label(q).match(/de (-?\d+) °C à 0 h jusqu'à (-?\d+) °C à (\d+) h, monte jusqu'à (-?\d+) °C à (\d+) h/).slice(1).map(Number);
    const S = [[0, d[0]], [d[2], d[1]], [d[4], d[3]]], haut = S.reduce((a, b) => (b[1] > a[1] ? b : a)), bas = S.reduce((a, b) => (b[1] < a[1] ? b : a)), e = q.statement;
    if (/croissante/.test(e)) return haut[0] - bas[0];
    const p = /maximale/.test(e) ? haut : bas; return /quelle heure/.test(e) ? p[0] : p[1];
  },
  // différence de deux images
  'De combien varie une fonction affine': (q, o) => {
    const e = q.statement.match(/f\(x\) = ([^$]*)\$/)[1], a = lire(q.statement, 'passe de \\$NB\\$ à \\$NB\\$') || [7, 7 + lire(q.statement, 'augmente de \\$NB\\$')[0]];
    const f = (x) => { const g = e.replace(/\{,\}/g, '.').replace(/\s/g, '').match(/^(-?[\d.]*)x([+-][\d.]+)?$/); return (g[1] === '' ? 1 : g[1] === '-' ? -1 : +g[1]) * x + Number(g[2] || 0); };
    void o; return Math.round((f(a[1]) - f(a[0])) * 1000) / 1000;
  },
  "Où l'extremum est-il atteint ?": (q) => { const g = grille(tableau(q)), s = /\*\*maximum\*\*/.test(q.statement) ? 1 : -1; return g.reduce((a, b) => (b[1] * s > a[1] * s ? b : a))[0]; },
  'Que dit ce tableau de variations ?': (q, o) => {
    const P = tableau(q), g = grille(P);
    return o.multi(q, (t) => {
      const i = lire(t, 'croissante sur \\$\\[NB ; NB\\]');
      if (i) { if (i[0] < P[0][0] || i[1] > P[P.length - 1][0]) return false; const s = /décroissante/.test(t) ? -1 : 1, l = g.filter(([x]) => x >= i[0] && x <= i[1]); return l.every((p, j) => !j || (p[1] - l[j - 1][1]) * s > 0); }
      const M = lire(t, 'maximum de \\$f\\$ est \\$NB'); if (M) return Math.max(...g.map((p) => p[1])) === M[0];
      const m = lire(t, 'atteint en \\$NB'); if (m) return m[0] >= P[0][0] && m[0] <= P[P.length - 1][0] && image(P, m[0]) === Math.min(...g.map((p) => p[1]));
      const k = lire(t, 'leqslant NB'); if (k) return g.every((p) => p[1] <= k[0]);
      const [u, v] = lire(t, 'f\\(NB\\) [<>] f\\(NB\\)'); return signe(P, u, v) === (/</.test(t) ? 1 : -1);
    });
  },
  // on teste des nombres de l'intervalle, bornes comprises
  "Du sens de variation au signe d'une fonction affine": (q) => {
    const [a, b] = lire(q.statement, 'sur \\$\\[NB ; NB\\]'), [z] = lire(q.statement, 'f\\(NB\\) = 0'), s = /strictement décroissante/.test(q.statement) ? -1 : 1, op = q.statement.match(/f\(x\) (\S+) 0/)[1];
    const ok = (x) => { const y = s * (x - z); return { '>': y > 0, '<': y < 0, '\\geqslant': y >= 0, '\\leqslant': y <= 0 }[op]; }, l = []; for (let x = a; x <= b; x += 0.5) if (ok(x)) l.push(x);
    const d = l[0], f = l[l.length - 1], ent = (x) => Number.isInteger(x);
    return `${ent(d) ? '[' : ']'}${Math.floor(d)};${Math.ceil(f)}${ent(f) ? ']' : '['}`;
  },
  // on calcule vraiment les images
  'Ranger des images sans les calculer': (q) => {
    const e = q.statement.match(/f\(x\) = ([^$]*)\$/), m = e ? num(e[1].match(/^(-?[\d{},]+)x/)[1]) : /strictement décroissante/.test(q.statement) ? -1 : 1;
    return q.options.map((t) => { const l = [...t.matchAll(/f\((-?[\d{},]+)\)/g)].map((k) => m * num(k[1])); return l.length === 3 && l[0] < l[1] && l[1] < l[2]; });
  },
  'La vitesse la plus économe': (q) => { const [[v, c]] = couples(label(q)), [D] = lire(q.statement, 'trajet de \\$NB\\$ km'); if (/heures/.test(q.statement)) { let h = 0; while (h * v < D) h++; return h; } let L = 0; for (let k = 0; k < D; k += 10) L += c / 10; return Math.round(L * 1000) / 1000; },
  // on parcourt la courbe finement et on compte les passages par k
  'Compter des solutions dans un tableau de variations': (q) => passages(tableau(q), lire(q.statement, "équation \\$f\\(x\\) = NB\\$")[0]),
  // on exécute la boucle
  'Ce que trouve un balayage': (q) => {
    const [, S, c] = q.statement.match(/return x \* \((\d+) - x\)(?: \+ (\d+))?/), [, b, p] = q.statement.match(/for x in range\(0, (\d+), (\d+)\)/), f = (x) => x * S - x * x + Number(c || 0), l = [];
    for (let x = 0; x < +b; x += +p) l.push([x, f(x)]);
    l.sort((u, v) => v[1] - u[1] || u[0] - v[0]); return /print\(xM\)/.test(q.statement) ? l[0][0] : l[0][1];
  },
  'Démontrer un sens de variation, étape par étape': (q, o) => o.ordre(q, /x\^2/.test(q.statement) ? [/^Soient/, /^On calcule/, /^On réduit/, /^On factorise/, /^Dans ce dernier/, /^Ainsi/] : [/^Soient/, /^On calcule/, /^On réduit/, /^Dans ce produit/, /^Ainsi/]),
  // les quatre phrases sont jugées une par une
  "Trouver l'erreur : un tableau de variations mal lu": (q) => {
    const P = tableau(q), g = grille(P), F = [...q.statement.matchAll(/\*\*Phrase \d\*\* : ([^\n]*)/g)].map((m) => m[1]);
    const i = lire(F[0], 'sur \\$\\[NB ; NB\\]'), s = /décroissante/.test(F[0]) ? -1 : 1, l = g.filter(([x]) => x >= i[0] && x <= i[1]);
    const [u, v] = lire(F[2], 'f\\(NB\\) [<>] f\\(NB\\)'), [k] = lire(F[3], 'f\\(x\\) = NB'), n = /une solution/.test(F[3]) ? 1 : lire(F[3], 'a \\$NB\\$ solutions')[0];
    const J = [i[0] >= P[0][0] && i[1] <= P[P.length - 1][0] && l.every((p, j) => !j || (p[1] - l[j - 1][1]) * s > 0), Math.max(...g.map((p) => p[1])) === lire(F[1], 'est \\$NB')[0], signe(P, u, v) === (/f\([^)]*\) < f/.test(F[2]) ? 1 : -1), passages(P, k) === n];
    if (J.filter((x) => !x).length !== 1) throw new Error('pas une seule phrase fausse'); return J.indexOf(false) + 1;
  },
  'De combien monte la balle ?': (q) => { const [H, T] = lire(q.statement, 'h\\(t\\) = NB - 5\\(t - NB\\)'); let M = -1; const h = (t) => H - 5 * (t - T) ** 2; for (let i = 0; i <= 400; i++) M = Math.max(M, h(i / 100)); return Math.round((M - h(0)) * 100) / 100; },
  'Combien de valeurs de k conviennent ?': (q) => { const P = tableau(q), r = /exactement une/.test(q.statement) ? 1 : /exactement deux/.test(q.statement) ? 2 : 3; let n = 0; for (let k = -30; k <= 30; k++) if (passages(P, k) === r) n++; return n; },
  // on essaie toutes les baisses, avec la forme développée de l'énoncé
  'Le prix du billet qui rapporte le plus': (q) => { const [p, n, k] = lire(q.statement, 'R\\(x\\) = \\(NB - x\\)\\(NB \\+ NBx\\)'); let b = 0; const R = (x) => (p - x) * (n + k * x); for (let x = 0; x <= p; x += 0.5) if (R(x) > R(b)) b = x; return /\*\*prix\*\*/.test(q.statement) ? p - b : n + k * b; },
  'Le plus grand rectangle sous un segment': (q) => { const [b, m] = lire(q.statement, 'A\\(x\\) = x\\(NB - NBx\\)'); let x = 0; const A = (t) => t * (b - m * t); for (let t = 0; t * m <= b; t += 0.25) if (A(t) > A(x)) x = t; const y = b - m * x; return /\*\*périmètre\*\*/.test(q.statement) ? x + y + x + y : Math.max(x, y); },
  // un entier convient si on peut l'insérer dans le tableau de valeurs sans casser le sens de variation
  'Quelles valeurs cette image peut-elle prendre ?': (q) => { const P = [...q.statement.matchAll(/f\((-?\d+)\) = (-?\d+)/g)].map((m) => [+m[1], +m[2]]), s = /strictement décroissante/.test(q.statement) ? -1 : 1, [x] = lire(q.statement, 'aussi que \\$f\\(NB\\)'); let n = 0; for (let y = -40; y <= 40; y++) if (P.every(([u, v]) => (u - x) * s * (v - y) > 0)) n++; return n; },
  // la solution est calculée, puis placée dans le découpage en huitièmes
  'Trois étapes de dichotomie': (q) => { const c = lire(q.statement, 'f\\(x\\) = NB - x'), [k] = lire(q.statement, 'équation \\$f\\(x\\) = NB'), [a, b] = lire(q.statement, 'solution dans \\$\\[NB ; NB\\]'), r = Math.sqrt(c ? c[0] - k : k), h = (b - a) / 8, i = Math.floor((r - a) / h), t = (x) => String(x).replace('.', ','); return `[${t(a + i * h)};${t(a + i * h + h)}]`; },
  // chaque phrase est essayée sur un grand nombre de fonctions données par leurs valeurs aux entiers
  'Vrai pour toutes les fonctions ?': (q, o) => o.multi(q, (t) => {
    const I = [...t.matchAll(/\[(-?\d+) ; (-?\d+)\]/g)].map((m) => [+m[1], +m[2]]), a = Math.min(...I.map((i) => i[0])), b = Math.max(...I.map((i) => i[1])), X = Array.from({ length: b - a + 1 }, (_, i) => a + i), mono = (f, u, v, s) => X.every((x) => x < u || x >= v || (f[x + 1] - f[x]) * s >= 0);
    let g = 7; const h = (n) => { g = (g * 1103515245 + 12345) % 2147483648; return Math.floor(g / 65536) % n; };
    const nb = (re) => lire(t, re), S = /décroissante/.test(t) ? -1 : 1;
    for (let e = 0; e < 6000; e++) {
      const f = {}, m = h(4); X.forEach((x, i) => { f[x] = i === 0 ? h(25) - 12 : m === 0 ? h(25) - 12 : f[x - 1] + (m === 1 ? h(4) : m === 2 ? -h(4) : h(9) - 4); });
      const Y = X.map((x) => f[x]), M = Math.max(...Y), k0 = nb('et si \\$f\\(NB\\) = NB'), mx = nb('(?:minimum|maximum) sur .*? est \\$f\\(NB\\)');
      if (k0) { const d = k0[1] - f[k0[0]]; X.forEach((x) => { f[x] += d; }); if (mono(f, a, b, 1) && X.some((x) => f[x] <= 0)) return false; continue; }
      if (mx) { if (mono(f, a, b, S) && f[mx[0]] !== (/son minimum/.test(t) ? Math.min(...Y) : M)) return false; continue; }
      if (/n'est pas croissante/.test(t)) { if (f[a] > f[b] && mono(f, a, b, 1)) return false; continue; }
      const [m0] = nb('Si le maximum de \\$f\\$ .*? est \\$NB') || [null]; if (m0 !== null) { const c = nb('équation \\$f\\(x\\) = NB')[0]; if (X.some((x) => f[x] + m0 - M === c)) return false; continue; }
      const [q0] = nb('leqslant NB\\$ pour tout') || [null]; if (q0 !== null) { if (M <= q0 && M !== q0) return false; continue; }
      if (I.length === 3) { if (mono(f, I[0][0], I[0][1], 1) && mono(f, I[1][0], I[1][1], 1) && !mono(f, I[2][0], I[2][1], 1)) return false; continue; }
      if (I.length === 2) { const w = nb('alors \\$f\\(NB\\) \\\\leqslant f\\(NB\\)'); if (mono(f, I[0][0], I[0][1], 1) && mono(f, I[1][0], I[1][1], 1) && f[w[0]] > f[w[1]]) return false; continue; }
      if (f[a] < f[b] && !mono(f, a, b, 1)) return false;
    }
    return true;
  })
};
