'use strict';
/** 1TC4 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (simulation, énumération). */
const lu = (s) => Number(String(s).replace(/\\,|\s/g, '').replace('{,}', '.'));
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const sans = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\*\*/g, '');
const tous = (t) => [...t.matchAll(/\$(-?[\d\\,{}]+)\$/g)].map((m) => lu(m[1]));
const net = (x) => Math.round(x * 1e6) / 1e6;
const points = (d) => [...d.matchAll(/\((-?[\d.,]+) ; (-?[\d.,]+)\)/g)].map((m) => [+m[1].replace(',', '.'), +m[2].replace(',', '.')]);
const code = (q) => { const t = q.statement.replace(/<[^>]*>/g, '\n').replace(/&lt;/g, '<').replace(/&gt;/g, '>'); return t; };
const etapes = (q) => { const [a, b, c] = [...label(q).matchAll(/Étape \d : (\d+)/g)].map((m) => +m[1]); if (c - b !== b - a) throw new Error('motif non linéaire'); return [a, b - a]; };

module.exports = {
  'Compter les carreaux d\'un motif': (q) => { let [v, r] = etapes(q); const n = +sans(q).match(/l'étape \$(\d+)\$/)[1]; for (let k = 1; k < n; k++) v += r; return v; },
  'Le rang et la valeur': (q) => {
    const t = sans(q), m = t.match(/l'égalité \$u\((\d+)\) = ([\d\\,]+)\$/);
    if (m) return q.options.map((o) => { const n = tous(o); return /^(Au bout)/.test(o) && n[0] === lu(m[1]) && n[1] === lu(m[2]); });
    const [n, v] = tous(t.match(/« (.*?) »/)[1]);
    return q.options.map((o) => { const e = o.match(/u\(([\d\\,]+)\) = ([\d\\,]+)\$/); return !!e && lu(e[1]) === n && lu(e[2]) === v; });
  },
  'Reconnaître une évolution linéaire': (q, o) => o.multi(q, (t) => {
    if (/ ; /.test(t)) { const l = tous(t); return l.length === 4 && l.slice(2).every((x, i) => Math.abs((x - l[i + 1]) - (l[1] - l[0])) < 1e-9); }
    return !/%|double/.test(t);
  }),
  'Lire une fonction affine sur sa droite': (q) => { const [[, b], [x, y]] = points(label(q)); let a = -20; while (Math.abs(a * x + b - y) > 1e-9 && a < 20) a += 0.5; return `${a === 1 ? '' : a === -1 ? '-' : String(a).replace('.', ',')}x+${b}`; },
  'Un prix avec une part fixe': (q) => { const [f, k, t, n] = tous(sans(q)); return net(f + n * ((t - f) / k)); },
  'Résultat affiché par une boucle': (q) => {
    const c = code(q), [, A] = c.match(/u = (\d+)/), [, s, r] = c.match(/u = u ([+-]) (\d+)/); let u = +A; const pas = s === '+' ? +r : -r, f = c.match(/range\((\d+)\)/);
    if (f) { for (let k = 0; k < +f[1]; k++) u += pas; return u; }
    const [, op, N] = c.match(/while n (<=|<) (\d+)/); let n = 0; while (op === '<' ? n < +N : n <= +N) { u += pas; n++; } return u;
  },
  'Jusqu\'à quelle étape du motif ?': (q) => { let [v, r] = etapes(q), n = 1; const stock = tous(sans(q))[0]; while (v + r <= stock) { v += r; n++; } return n; },
  'Compléter la boucle d\'un seuil': (q) => {
    const t = sans(q), c = code(q), u0 = +c.match(/u = (\d+)/)[1], [, s, r] = c.match(/u = u ([+-]) (\d+)/), but = t.match(/au bout duquel ([\s\S]*?)\./)[1], S = tous(but)[0];
    const ok = /dépasse|plus de/.test(but) ? (u) => u > S : /atteint au moins|on a au moins/.test(but) ? (u) => u >= S : /moins de/.test(but) ? (u) => u < S : (u) => u <= S;
    let n = 0, u = u0; while (!ok(u)) { u += s === '+' ? +r : -r; n++; }
    return q.options.map((o) => { const [, op, X] = o.replace(/&lt;/g, '<').replace(/&gt;/g, '>').match(/while u (<=|>=|<|>) (\d+)/); const vrai = { '<': (a) => a < +X, '>': (a) => a > +X, '<=': (a) => a <= +X, '>=': (a) => a >= +X }[op]; let k = 0, w = u0; while (vrai(w) && k < 999) { w += s === '+' ? +r : -r; k++; } return k === n; });
  },
  'Choisir une offre sur un graphique': (q) => {
    const [, [, y1], [, b], [, y2]] = points(label(q)), f = [(x) => y1 * x / 10, (x) => b + (y2 - b) * x / 10], t = sans(q), n = tous(t)[0];
    if (/budget/.test(t)) { let m = 0; for (let x = 0; x <= 10; x++) if (f.some((g) => g(x) <= n + 1e-9)) m = x; return m; }
    return net(Math.abs(f[0](n) - f[1](n)));
  },
  'Variation d\'une grandeur affine': (q) => {
    const t = sans(q), [, a, s, b] = t.match(/f\(x\) = (-?[\d{},]+)x ([+-]) ([\d{},]+)/), f = (x) => lu(a) * x + (s === '+' ? 1 : -1) * lu(b), n = tous(t.slice(t.indexOf('f(x) =')).replace(/\$f?\(?x?\)? ?=?[^$]*\$/, (m) => m)).pop();
    if (/combien de degrés Celsius|combien de kilomètres|combien de mètres/.test(t)) { let h = 0; while (Math.abs(f(3 + h) - f(3)) < n - 1e-6) h = net(h + 0.5); return h; }
    return net(Math.abs(f(3 + n) - f(3)));
  },
  'Un impôt par tranches': (q) => {
    const T = [...q.statement.matchAll(/^\|.*\|$/gm)].map((m) => m[0]).slice(2).map((l) => tous(l)), taux = [...q.statement.matchAll(/\$(\d+)\\,\\%\$/g)].map((m) => +m[1]), L1 = T[0][0], L2 = T[2][0];
    const impot = (R) => { let s = 0; for (let x = 0; x < R; x += 100) s += (x < L1 ? taux[0] : x < L2 ? taux[1] : taux[2]); return s; };
    const fin = tous(q.statement.slice(q.statement.lastIndexOf('|')));
    return net(fin.length === 1 ? impot(fin[0]) : fin[1] - impot(fin[1]) - fin[0] + impot(fin[0]));
  },
  'Prix d\'équilibre': (q) => { const t = sans(q); let [p, O, D, , a, c] = tous(t); while (O < D) { p++; O += a; D -= c; } if (O !== D) throw new Error('pas d\'équilibre entier'); return /Combien de kilos/.test(t) ? O : p; },
  'Un placement à intérêts simples': (q) => { const t = sans(q), [V1, p, V2, n] = tous(t); for (let K = 100; K <= V1; K += 100) for (let x = 0.5; x <= 8; x += 0.5) if (Math.abs(K * (1 + p * x / 100) - V1) < 1e-6 && Math.abs(K * (1 + n * x / 100) - V2) < 1e-6) return /taux/.test(t) ? x : K; return null; },
  'Trois formules': (q) => { const [a1, b, a2, F] = tous(sans(q)); let m = 0; for (let x = 1; x < 200; x++) if (a2 * x + b < a1 * x && a2 * x + b < F) m = x; return m; },
  'Deux bougies': (q) => { const t = sans(q), [H1, D1, H2, D2] = tous(t); for (let x = 0.5; x < D2; x += 0.5) { const a = H1 * (1 - x / D1), b = H2 * (1 - x / D2); if (Math.abs(a - b) < 1e-9) return /combien d'heures/.test(t) ? x : net(a); } return null; },
  'Un raisonnement à reconstituer': (q) => q.answer && ordreAttendu(q)
};

/** Ordre retrouvé par les mots qui lient chaque étape à la précédente */
function ordreAttendu(q) {
  const t = q.statement.replace(/\*\*/g, ''), E = [...t.matchAll(/(?:^|\n)\s*(?:[-•]\s*)?([A-F])\s*[.):]\s*(.*)/g)].map((m) => [m[1], m[2]]);
  const cle = [[/remplace \$n\$/, /développe/, /soustrait \$u\(n\)\$/, /ne dépend pas/, /^Donc la suite/], [/il y a .* étapes/, /effectue la soustraction/, /on remonte/, /^On calcule/, /connaît enfin/], [/^On note/, /traduit la question/, /puis on divise/, /plus petit entier/, /ce rang en année/]].find((l) => l.every((k) => E.some((e) => k.test(e[1]))));
  return cle.map((k) => E.find((e) => k.test(e[1]))[0]).join('');
}
