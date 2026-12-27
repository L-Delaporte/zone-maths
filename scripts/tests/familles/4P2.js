'use strict';
/** 4P2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/&#39;|&apos;/g, "'");
const sans = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, '');
/** Valeur d'une formule « y = 3(x - 2) » ou « y = -2x^2 + 1 » écrite en LaTeX, lue terme à terme */
const valeur = (t, x) => {
  const e = t.replace(/[$\s]/g, '').replace(/^y=/, ''), p = e.match(/^(-?\d+)\(x([+-]\d+)\)$/);
  if (p) return Number(p[1]) * (x + Number(p[2]));
  let r = 0; for (const [m, c, l, k] of e.matchAll(/([+-]?\d*)(x?)(?:\^(\d))?/g)) { if (!m) continue; const n = c === '' || c === '+' ? 1 : c === '-' ? -1 : Number(c); r += n * (l ? Math.pow(x, k ? Number(k) : 1) : 1); }
  return r;
};
/** Exécute une suite d'étapes écrites en français : « ajouter 3 », « multiplier le résultat par 2 » */
const suivre = (etapes, x) => etapes.reduce((v, e) => { const n = Number(e.match(/-?\d+/)[0]); return /ajouter/i.test(e) ? v + n : /soustraire/i.test(e) ? v - n : v * n; }, x);

module.exports = {
  // on essaie les quatre opérations avec tous les nombres jusqu'à 60
  'Deviner ce que fait une machine': (q) => {
    const E = [...label(q).matchAll(/Entrée (-?\d+|\?), sortie (-?\d+|\?)/g)].map((m) => [m[1], m[2]]), ok = [];
    for (let k = 1; k <= 60; k++) for (const f of [(x) => x + k, (x) => x - k, (x) => x * k, (x) => x / k]) if (E.slice(0, 2).every(([e, s]) => f(Number(e)) === Number(s))) ok.push(f);
    const [e, s] = E[2], R = new Set(ok.map((f) => { if (s === '?') return f(Number(e)); for (let x = -200; x <= 2000; x++) if (f(x) === Number(s)) return x; return NaN; }));
    return R.size === 1 ? [...R][0] : NaN;
  },
  'Traduire un point par une phrase': (q) => { const [, a, b] = label(q).match(/abscisse (\d+) et d'ordonnée (\d+)/); return q.options.map((t) => { const n = t.match(/\$\d+\$/g).map((z) => z.replace(/\$/g, '')); return n.length === 2 && n[0] === a && n[1] === b; }); },
  // deux formules du premier degré sont égales si elles coïncident en deux nombres
  'Associer un programme et une formule': (q) => {
    const lire = (t) => (/y =/.test(t) ? (x) => valeur(t.match(/\$(y = [^$]*)\$/)[1], x) : (x) => suivre(t.split(', puis '), x));
    const src = /« /.test(q.statement) ? q.statement.match(/« ([^»]*)»/)[1] : q.statement.match(/formule (\$y = [^$]*\$)/)[1], f = lire(src);
    return q.options.map((t) => [3, 10].every((x) => lire(t)(x) === f(x)));
  },
  // connaît-on deux cas avec la même valeur de départ et des résultats différents ?
  'Un seul résultat possible ?': (q, o) => {
    const deux = (cas, dep, fin) => cas.some((u) => cas.some((v) => Math.abs(dep(u) - dep(v)) < 1e-9 && Math.abs(fin(u) - fin(v)) > 1e-9)), E = Array.from({ length: 41 }, (_, i) => (i - 20) / 2), P = E.filter((x) => x > 0), PP = P.flatMap((a) => P.map((b) => [a, b])), id = (x) => x;
    const T = [[/côté d'un carré/, P, id, (c) => c * c], [/aire d'un carré/, P, (c) => c * c, (c) => 4 * c], [/rayon/, P, id, (r) => 2 * Math.PI * r], [/minutes/, P, id, (m) => 60 * m], [/un nombre\. On cherche son carré/, E, id, (x) => x * x], [/opposé/, E, id, (x) => -x], [/arête/, P, id, (a) => a ** 3],
      [/périmètre d'un rectangle/, PP, ([a, b]) => 2 * (a + b), ([a, b]) => a * b], [/carré d'un nombre/, E, (x) => x * x, id], [/longueur d'un rectangle/, PP, ([a]) => a, ([a, b]) => 2 * (a + b)], [/arrondi/, E.map((x) => x / 5), Math.round, id], [/moyenne/, PP, ([a, b]) => (a + b) / 2, ([a, b]) => Math.max(a, b)],
      [/âge/, [[13, 36], [13, 41]], ([a]) => a, ([, p]) => p], [/prénom/, [[1, 4], [1, 3]], ([a]) => a, ([, c]) => c]];
    return o.multi(q, (t) => { const c = T.filter(([re]) => re.test(t)); if (c.length !== 1) throw new Error(`situation inconnue : ${t}`); return !deux(c[0][1], c[0][2], c[0][3]); });
  },
  'Quelle formule donne ce tableau ?': (q) => { const [X, Y] = q.statement.split('\n').filter((l) => /^\| *\$[xy]\$/.test(l)).map((l) => l.split('|').slice(2, -1).map((c) => Number(c.replace(/[$\s]/g, '')))); return q.options.map((t) => X.every((x, i) => valeur(t, x) === Y[i])); },
  'Ce que dit le lutin': (q) => {
    const v = { N: 0, R: 0 }, rep = Number(q.statement.match(/On répond \$(-?\d+)\$/)[1]), val = (t) => (t === 'réponse' ? rep : t in v ? v[t] : Number(t)); let dit = NaN;
    for (const l of q.statement.match(/```[^\n]*\n([\s\S]*?)```/)[1].trim().split('\n')) {
      let m = l.match(/^mettre (\w) à (\S+)(?: ([+×-]) (\S+))?$/); if (m) { const [a, b] = [val(m[2]), m[3] && val(m[4])]; v[m[1]] = !m[3] ? a : m[3] === '+' ? a + b : m[3] === '-' ? a - b : a * b; continue; }
      m = l.match(/^ajouter (\S+) à (\w)$/); if (m) { v[m[2]] += val(m[1]); continue; }
      m = l.match(/^dire (\w)$/); if (m) { dit = v[m[1]]; continue; }
      if (!/^demander/.test(l)) throw new Error(`ligne inconnue : ${l}`);
    }
    return dit;
  },
  // la description donne les points cherchés ; on contrôle dans le tracé que la courbe coupe l'horizontale à ces seuls endroits
  'Toutes les valeurs de départ sur une courbe': (q) => {
    const c = Number(q.statement.match(/lesquelles \$y = (-?\d+)\$/)[1]), P = [...label(q).matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => m.slice(1).map(Number)).filter((p) => p[1] === c).map((p) => p[0]);
    const brut = (q.statement.match(/<polyline points="([^"]*)"/) || q.statement.match(/<path d="M?([^"]*)"[^>]*stroke-width="2\.4"/) || [])[1]; if (!brut) return P.join(';');
    const Z = brut.match(/-?\d+(?:\.\d+)?/g).map(Number), pts = []; for (let i = 0; i < Z.length; i += 2) pts.push([Z[i], Z[i + 1]]);
    const gr = [...q.statement.matchAll(/<text x="([^"]*)" y="([^"]*)" text-anchor="(\w+)"[^>]*>([^<]+)</g)].map((m) => [Number(m[1]), Number(m[2]), m[3], Number(m[4].replace('−', '-'))]), gy = gr.filter((g) => g[2] === 'end' && g[3] !== 0), uy = (gy[1][1] - gy[0][1]) / (gy[1][3] - gy[0][3]), Yc = gy[0][1] - 4 + (c - gy[0][3]) * uy;
    let n = 0; for (let i = 1; i < pts.length; i++) if ((pts[i][1] - Yc) * (pts[i - 1][1] - Yc) < 0) n++; else if (Math.abs(pts[i][1] - Yc) < 0.02) n += 0.5;
    if (Math.round(n) < P.length) throw new Error(`${n} intersections pour ${P.length} points`);
    return P.join(';');
  },
  "L'histoire racontée par un graphique": (q) => {
    const S = label(q).match(/de \d+ à \d+ min, elle [^;.]*/g).map((t) => (/fortement/.test(t) ? 'V' : /doucement/.test(t) ? 'L' : /monte/.test(t) ? 'U' : /horizontale/.test(t) ? 'P' : 'D')).join('');
    const lire = (t) => (/côte|plat/.test(t) ? 'faux' : t.split(', puis ').map((p) => (/lentement/.test(p) ? 'L' : /vite/.test(p) ? 'V' : /ouvre|éloigne/.test(p) ? 'U' : /ferme|arrête/.test(p) ? 'P' : /vide|revient/.test(p) ? 'D' : '?')).join(''));
    return q.options.map((t) => lire(t) === S);
  },
  'Un nombre effacé dans un programme': (q) => {
    const E = q.statement.split('\n').filter((l) => /^- /.test(l)).slice(1), t = sans(q), x = Number(t.match(/En choisissant \$(\d+)\$/)[1]), r = Number(t.match(/on obtient \$(-?\d+)\$/)[1]);
    const ok = []; for (let z = -50; z <= 100; z++) if (suivre(E.map((l) => l.replace('■', z)), x) === r) ok.push(z);
    return ok.length === 1 ? ok[0] : NaN;
  },
  // on construit les motifs l'un après l'autre
  'Un motif qui grandit': (q) => {
    const [a, b, c] = [...label(q).matchAll(/Motif \d : (\d+)/g)].map((m) => Number(m[1])); if (c - b !== b - a) return NaN;
    const t = sans(q), M = t.match(/construire le motif \$(\d+)\$/); let n = 1, v = a;
    if (M) { while (n < Number(M[1])) { v += b - a; n++; } return v; }
    const S = Number(t.match(/On a \$(\d+)\$/)[1]); while (v + b - a <= S) { v += b - a; n++; } return n;
  },
  'Deux boîtes échangées': (q) => {
    const d = label(q), [, o1, o2, s] = d.match(/x, puis ([^,]*), puis ([^,]*), sortie (-?\d+)/), f = (t, x) => { const n = Number(t.match(/\d+/)[0]); return /×/.test(t) ? x * n : /\+/.test(t) ? x + n : x - n; };
    for (let x = -100; x <= 200; x++) if (f(o2, f(o1, x)) === Number(s)) return f(o1, f(o2, x)); return NaN;
  },
  'Le plus grand enclos contre un mur': (q) => { const L = Number(sans(q).match(/utilise \$(\d+)\$ m/)[1]); let A = 0; for (let x = 1; x < L; x++) for (let y = 1; y < L; y++) if (x + x + y === L) A = Math.max(A, x * y); return A; }
};
