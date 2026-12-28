'use strict';
/** 1A5 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (énumération, essais). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const code = (q) => q.statement.match(/```python\n([\s\S]*?)```/)[1];
const N = (s) => Number(String(s).replace(/\\,/g, '').replace(/\{,\}/g, '.').replace(',', '.').replace(/\s/g, ''));
/** Valeur d'une expression en une lettre, écrite en LaTeX : somme de termes a·n², a·n, a */
const vaut = (t, x) => (t.replace(/\s/g, '').match(/[+-]?[^+-]+/g) || []).reduce((s, m) => {
  const [, k, v, p] = m.match(/^([+-]?[\d{},.]*)(n|u_n)?(\^2)?$/), c = /\d/.test(k) ? N(k) : k === '-' ? -1 : 1;
  return s + c * (v ? (p ? x * x : x) : 1);
}, 0);
/** Relation « 0,8u_n + 30 », « 0,8(u_n + 30) », « u_n + 5n » appliquée au terme u de rang n */
const suivant = (t, u, n) => {
  const d = t.replace(/\s/g, ''), f = d.match(/^([\d{},]+)\(u_n([+-][\d{},]+)\)$/);
  if (f) return N(f[1]) * (u + N(f[2]));
  return d.match(/[+-]?[^+-]+/g).reduce((s, m) => { const [, k, v] = m.match(/^([+-]?[\d{},]*)(u_n|n)?$/), c = /\d/.test(k) ? N(k) : k === '-' ? -1 : 1; return s + c * (v === 'u_n' ? u : v === 'n' ? n : 1); }, 0);
};
/** Effet d'une phrase sur une quantité, événement après événement */
const evolue = (s, x) => {
  const p = s.match(/\$(\d+)\\,\\%\$/), k = s.replace(/\$\d+\\,\\%\$/, '').match(/\$([\d\\,]+)\$/), moins = /baisse|on coupe|la quittent|partent en/.test(s);
  if (p) x += (moins ? -1 : 1) * x * p[1] / 100;
  return k ? x + (/on en pêche/.test(s) ? -1 : 1) * N(k[1]) : x;
};
/** Petit interprète des programmes de l'énoncé : affectations, for, while, print */
const lance = (texte) => {
  const L = texte.trimEnd().split('\n'), e = {};
  const calc = (t) => t.replace(/- /g, '+ -').split(/ \+ /).reduce((s, m) => s + m.split(' * ').reduce((p, f) => p * (f in e ? e[f] : Number(f)), 1), 0);
  const corps = L.filter((l) => /^ {4}/.test(l)).map((l) => l.trim()), faire = (l) => { const [, v, t] = l.match(/^(\w+) = (.*)$/); e[v] = calc(t); };
  for (const l of L) {
    let m;
    if (/^ {4}/.test(l)) continue;
    if ((m = l.match(/^for i in range\((\d+)\):$/))) for (let i = 0; i < +m[1]; i++) { e.i = i; corps.forEach(faire); }
    else if ((m = l.match(/^while (\w) (<=|>=|<|>) (-?\d+):$/))) { let g = 0; const ok = () => ({ '<': e[m[1]] < +m[3], '<=': e[m[1]] <= +m[3], '>': e[m[1]] > +m[3], '>=': e[m[1]] >= +m[3] })[m[2]]; while (ok() && g++ < 5000) corps.forEach(faire); if (g >= 5000) return NaN; }
    else if ((m = l.match(/^print\((\w)\)$/))) return e[m[1]];
    else faire(l);
  }
  return NaN;
};

module.exports = {
  'Changer de rang ou changer de valeur': (q, o) => {
    const l = q.statement.split('\n').filter((x) => x.startsWith('|')), t = l[l.length - 1].split('|').slice(2, -1).map((x) => N(x.replace(/\$/g, '')));
    const [, n, e] = o.grab(q.statement, /Pour \$n = (\d+)\$, que vaut \$(.*?)\$/), u = (k) => t[k];
    return { 'u_{n+1}': u(+n + 1), 'u_{n-1}': u(n - 1), 'u_{2n}': u(2 * n), 'u_n + 1': u(+n) + 1, 'u_n - 1': u(+n) - 1, '2u_n': u(+n) + u(+n) }[e];
  },
  // la bonne relation donne la même suite de valeurs que la phrase, en partant de deux quantités
  'Traduire une évolution par une relation': (q) => { const s = q.statement.split('On note')[0]; return q.options.map((t) => { const d = t.match(/= (.*)\$/)[1]; return [1000, 2600].every((x) => [0, 1, 2].every((n) => Math.abs(suivant(d, x, n) - evolue(s, x)) < 1e-6)); }); },
  'Relier un rang à une année': (q, o) => {
    const [, r0, an] = o.grab(q.statement, /On note \$u_\{(\d)\}\$ .*? en \$(\d+)\$, /).map(Number), inv = q.statement.match(/correspond \$u_\{(\d+)\}/);
    let r = r0, a = an;
    if (inv) { while (r < +inv[1]) { r++; a++; } return a; }
    const but = +o.grab(q.statement, /correspond à \$(\d+)\$/)[1]; while (a < but) { r++; a++; } return r;
  },
  // la réponse est l'expression du second degré qui prend les bonnes valeurs en trois rangs
  'Exprimer un autre terme en fonction de $n$': (q, o) => {
    const [, f, e] = o.grab(q.statement, /Soit \$u_n = (.*?)\$ pour .*Exprimer \$u_\{(.*?)\}\$/), rang = (n) => (e === '2n' ? 2 * n : n + Number(e.slice(1))), [x, y, z] = [1, 2, 3].map((n) => vaut(f, rang(n)));
    const a = (z - 2 * y + x) / 2, b = y - x - 3 * a, c = x - a - b;
    return [[a, 'n^2'], [b, 'n'], [c, '']].filter(([k]) => k).map(([k, v], i) => (k < 0 ? '-' : i ? '+' : '') + (Math.abs(k) === 1 && v ? '' : Math.abs(k)) + v).join('');
  },
  'Continuer l\'escalier d\'une suite récurrente': (q, o) => {
    const [, x0, y0, x1, y1] = o.grab(label(q), /points \((\d+) ; (\d+)\) et \((\d+) ; (\d+)\)/).map(N), k = +o.grab(q.statement, /Déterminer \$u_\{(\d)\}/)[1];
    let u = +o.grab(q.statement, /u_0 = (-?\d+)/)[1]; for (let i = 0; i < k; i++) u = y0 + (u - x0) * (y1 - y0) / (x1 - x0); return Math.round(u * 1e6) / 1e6;
  },
  'Suivre une boucle for': (q) => {
    if (!/effacé/.test(q.statement)) return lance(code(q));
    const [, d] = q.statement.match(/définie par \$u_\{(\d)\}/), [, k] = q.statement.match(/afficher \$u_\{(\d+)\}/); let r = +d, tours = 0; while (r < +k) { r++; tours++; } return tours;
  },
  'Conclusions à juger sur le sens de variation': (q, o) => o.multi(q, (t) => {
    const d = t.match(/u_\{n\+1\} - u_n = (.*?)\$/), haut = [...Array(40).keys()];
    if (d) { const p = t.match(/à partir du rang \$(\d+)/); return haut.every((n) => (p ? n < +p[1] || vaut(d[1], n) >= 0 : vaut(d[1], n) > 0)); }
    if (/dfrac/.test(t)) return /strictement positifs/.test(t);
    const r = t.match(/Si \$u_\{n\+1\} = (.*?)\$/); if (r) return [-3, -1, 0.5, 4].every((u) => vaut(r[1], u) < u);
    if (/u_2 < u_1/.test(t) || /u_n = f\(n\)/.test(t) || /Il existe des suites/.test(t)) return true;
    if (/u_0 < u_1 < u_2/.test(t) || /u_\{n\+1\} = f\(u_n\)/.test(t) || /n'est pas croissante est décroissante/.test(t)) return false;
    throw new Error('affirmation inconnue : ' + t);
  }),
  // chaque choix est exécuté, et comparé au rang trouvé en parcourant la suite
  'Condition d\'une boucle de seuil': (q, o) => {
    const [, op, S] = o.grab(q.statement, /tel que \$u_n (>|<|\\geqslant|\\leqslant) (-?\d+)/), [, u0, f] = o.grab(q.statement, /u_0 = (-?\d+)\$ et \$u_\{n\+1\} = (.*?)\$/);
    let u = +u0, n = 0; const ok = () => ({ '>': u > S, '<': u < S, '\\geqslant': u >= S, '\\leqslant': u <= S })[op]; while (!ok()) { u = vaut(f, u); n++; }
    return q.options.map((t) => lance(code(q).replace('while ... :', t)) === n);
  },
  'Retrouver une relation de récurrence': (q, o) => {
    const [, x, y, z] = o.grab(q.statement, /u_0 = (-?\d+)\$, \$u_1 = (-?\d+)\$ et \$u_2 = (-?\d+)/).map(Number), l = [];
    for (let a = -12; a <= 12; a++) { const b = y - a * x; if (a * y + b === z) l.push(`(${a};${b})`); }
    if (l.length !== 1) throw new Error('plusieurs relations'); return l[0];
  },
  'Une quantité qui reste stable': (q) => { const s = q.statement.split('\n')[0]; let g = 1, d = 1e6; for (let i = 0; i < 80; i++) { const m = (g + d) / 2, h = (evolue(s, m) - m) * (evolue(s, 1) - 1); if (h > 0) g = m; else d = m; } return Math.round(g * 1000) / 1000; },
  'Rang du plus grand terme': (q, o) => { const [, k, c] = o.grab(q.statement, /\(n \+ (\d+)\) \\times ([\d{},]+)\^n/); let best = 0; const u = (n) => (n + +k) * N(c) ** n; for (let n = 1; n < 300; n++) if (u(n) > u(best)) best = n; return best; },
  // énumération de toutes les suites de longueurs
  'Compter avec une récurrence': (q, o) => {
    const pas = /\$1\$, \$2\$ ou \$3\$/.test(q.statement) ? [1, 2, 3] : [1, +o.grab(q.statement, /\$1\$ ou \$(\d)\$/)[1]], n = +o.grab(q.statement, /Calculer \$u_\{(\d+)\}/)[1];
    let total = 0; const pile = [n]; while (pile.length) { const r = pile.pop(); if (r === 0) total++; else pas.forEach((p) => p <= r && pile.push(r - p)); } return total;
  }
};
