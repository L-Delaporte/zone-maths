'use strict';
/** 4G3 : chaque réponse est retrouvée d'après le seul énoncé affiché (figure décrite comprise), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/&quot;/g, '"');
const sansFigure = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const nombres = (s) => (s.match(/-?\d+/g) || []).map(Number);
/** « colonnes 1 à 3, lignes 2 à 4 » après un nom : [c1, c2, l1, l2] */
const zone = (s, nom) => s.match(new RegExp(`${nom} : colonnes (\\d+) à (\\d+), lignes (\\d+) à (\\d+)`)).slice(1).map(Number);
const cases = (s) => [...s.matchAll(/\((\d+) ; (\d+)\)/g)].map((m) => [+m[1], +m[2]]);
/** Déplacement écrit en toutes lettres : [vers la droite, vers le haut] */
const deplacement = (s) => { const d = [0, 0]; for (const m of s.matchAll(/(\d+)\$? (?:carreaux? |cm )?vers (la droite|la gauche|le haut|le bas)/g)) d[/droite|gauche/.test(m[2]) ? 0 : 1] += /droite|haut/.test(m[2]) ? +m[1] : -m[1]; return d; };
/** Deux ensembles de cases qui ne diffèrent que d'un glissement */
const glisse = (P, Q) => { const [a, b] = [P, Q].map((L) => [...L].sort((u, v) => u[0] - v[0] || u[1] - v[1])); return a.every((p, i) => b[i][0] - p[0] === b[0][0] - a[0][0] && b[i][1] - p[1] === b[0][1] - a[0][1]); };

module.exports = {
  // on suit la dernière colonne occupée par chaque motif
  'De combien la figure a-t-elle glissé ?': (q) => Math.abs(zone(label(q), 'Motif rouge')[1] - zone(label(q), 'Motif bleu')[1]),
  // on applique chaque transformation à toutes les cases
  'Translation ou symétrie ?': (q) => {
    const [P, Q] = label(q).split('Cases du motif rouge').map(cases), egal = (A) => A.every((p) => Q.some((z) => z[0] === p[0] && z[1] === p[1]));
    let k = 3; if (glisse(P, Q)) k = 0;
    for (let s = 2; s <= 30; s++) { if (egal(P.map(([x, y]) => [s - x, y])) || egal(P.map(([x, y]) => [x, s - y]))) k = 1; for (let t = 2; t <= 30; t++) if (egal(P.map(([x, y]) => [s - x, t - y]))) k = 2; }
    for (let s = -30; s <= 30; s++) if (egal(P.map(([x, y]) => [y + s, x - s])) || egal(P.map(([x, y]) => [s - y, s - x]))) k = 1; // axes obliques
    return ['Une translation', 'Une symétrie axiale', 'Une symétrie centrale', 'Aucune de ces trois transformations'][k];
  },
  'Quelle flèche décrit le glissement ?': (q) => {
    const s = label(q), B = zone(s, 'Motif bleu'), R = zone(s, 'Motif rouge');
    return q.options.map((o) => { const n = o.match(/\d+/)[0], [x, y] = deplacement(s.match(new RegExp(`Flèche ${n} : ([^.]*)\\.`))[1]); return B[1] + x === R[1] && B[3] + y === R[3]; });
  },
  'Poser l\'image au bon endroit': (q) => {
    const s = label(q), [x, y] = deplacement(sansFigure(q)), B = zone(s, 'Motif bleu');
    return q.options.map((o) => { const R = zone(s, `Position ${o.match(/\d+/)[0]}`); return R[0] === B[0] + x && R[3] === B[3] + y; });
  },
  'Choisir la bonne justification': (q) => {
    const c = sansFigure(q).split('On en déduit')[1];
    const mot = /widehat/.test(c) ? /angles/ : /aire/.test(c) ? /aires/ : /milieu/.test(c) ? /milieux/ : /parallélogramme/.test(c) ? /parallélogramme/ : /parallèle/.test(c) ? /droite parallèle/ : /longueurs/;
    return q.options.map((o) => mot.test(o));
  },
  // on place vraiment les points dans un repère
  'Ce que l\'on sait après un glissement': (q, o) => {
    const [, a, b, g] = o.grab(q.statement, /AB = (\d+)\$ cm, \$BC = (\d+)\$ cm et .*? = (\d+)\^/).map(Number), d = +o.grab(q.statement, /AA' = (\d+)\$/)[1];
    const r = g * Math.PI / 180, B = [0, 0], A = [a, 0], K = [b * Math.cos(r), b * Math.sin(r)], v = [d * Math.cos(2.8), d * Math.sin(2.8)], im = ([x, y]) => [x + v[0], y + v[1]], [A1, B1, K1] = [A, B, K].map(im);
    const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]), ok = (x, y) => Math.abs(x - y) < 1e-6;
    const ang = Math.acos(((A1[0] - B1[0]) * (K1[0] - B1[0]) + (A1[1] - B1[1]) * (K1[1] - B1[1])) / dist(A1, B1) / dist(K1, B1)) * 180 / Math.PI;
    return o.multi(q, (t) => {
      const n = nombres(t).pop();
      if (/widehat/.test(t)) return ok(ang, n);
      if (/droites/.test(t)) return ok((K1[0] - B1[0]) * K[1] - (K1[1] - B1[1]) * K[0], 0) === /parallèles/.test(t);
      if (/périmètre/.test(t)) return ok(dist(A, A1) + dist(A1, B1) + dist(B1, B) + dist(B, A), n);
      return ok(/A'B'/.test(t) ? dist(A1, B1) : dist(B, B1), n);
    });
  },
  // on exécute le programme
  'Un lutin qui dessine une frise': (q, o) => {
    const [, x0, y0] = o.grab(q.statement, /aller à x: (-?\d+) y: (-?\d+)/).map(Number), n = +o.grab(q.statement, /répéter (\d+) fois/)[1], dx = +o.grab(q.statement, /ajouter (-?\d+) à x/)[1], dy = +o.grab(q.statement, /ajouter (-?\d+) à y/)[1];
    let x = x0, y = y0, copie = null; for (let i = 0; i < n; i++) { copie = [x, y]; x += dx; y += dy; }
    return (/dernière copie/.test(q.statement) ? copie : [x, y])[/abscisse/.test(q.statement) ? 0 : 1];
  },
  'Démontrer avec une même translation': (q, o) => o.ordre(q, /côté/.test(sansFigure(q).split('On veut')[0])
    ? [/On considère la translation/, /elle transforme aussi/, /C'est donc aussi/, /Finalement/, /^\W*Donc /]
    : [/On considère la translation/, /elle transforme aussi/, /D'après l'énoncé/, /même direction/, /^\W*Donc /]),
  'Quelle translation pour ce carreau ?': (q, o) => {
    const P = Object.fromEntries([...label(q).matchAll(/(\w) \((\d) ; (\d)\)/g)].map((m) => [m[1], [+m[2], +m[3]]])), [, n, m, O] = o.grab(sansFigure(q), /carreau \$(\d+)\$ est l'image du carreau \$(\d+)\$ par la translation qui transforme \$(\w)\$/);
    const coin = (k) => [(k - 1) % 4, Math.floor((k - 1) / 4)], [a, b] = [coin(+m), coin(+n)];
    return q.options.map((t) => { const z = P[t.replace(/\W/g, '')]; return z[0] - P[O][0] === b[0] - a[0] && z[1] - P[O][1] === b[1] - a[1]; });
  },
  // on additionne de fines bandes horizontales
  'Une allée qui serpente': (q, o) => {
    const [, l, h] = o.grab(label(q), /Rectangle de (\d+) m sur (\d+) m/).map(Number), w = +o.grab(q.statement, /translation de \$(\d+)\$ m/)[1], N = 1000; let herbe = 0, allee = 0;
    for (let i = 0; i < N; i++) { const g = l / 3 + Math.sin(i / 100); allee += w * h / N; herbe += (g + (l - g - w)) * h / N; }
    return Math.round(/pelouse qui reste/.test(q.statement) ? herbe : allee);
  },
  'Un jeton, deux glissements permis': (q, o) => {
    const s = sansFigure(q), a = deplacement(o.grab(s, /saut\*\* :([^;]*);/)[1]), b = deplacement(o.grab(s, /glissade\*\* :([^.]*)\./)[1]), c = deplacement(label(q)), sol = [];
    for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) if (i * a[0] + j * b[0] === c[0] && i * a[1] + j * b[1] === c[1]) sol.push(i + j);
    if (sol.length !== 1) throw new Error('plusieurs trajets possibles');
    return sol[0];
  },
  // on compte les carrés de 1 cm de côté
  'Deux feuilles qui se recouvrent': (q, o) => {
    const s = sansFigure(q), [, a, b] = o.grab(s, /de \$(\d+)\$ cm sur \$(\d+)\$ cm/).map(Number), [, x, y] = o.grab(s, /glisser celle du dessus de \$(\d+)\$ cm .*? de \$(\d+)\$ cm/).map(Number); let com = 0, tot = 0;
    for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) { const u = i < a && j < b, v = i >= x && i < a + x && j >= y && j < b + y; if (u && v) com++; if (u || v) tot++; }
    return /toute la surface/.test(q.statement) ? tot : com;
  }
};
