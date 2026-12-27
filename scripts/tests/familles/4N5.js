'use strict';
/** 4N5 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (essais de valeurs, comptage). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const PLURIEL = /\$/g;
/** Valeur d'une expression LaTeX pour v = val ; la lettre est x par défaut */
const val = (tex, x, v = 'x') => {
  let s = tex.replace(PLURIEL, '').replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/\\times/g, '*').replace(/\\,|\s/g, '');
  s = s.replace(/\^2/g, '**2').replace(new RegExp(`(\\d|\\))(?=[${v}(])`, 'g'), '$1*').replace(new RegExp(v, 'g'), `(${x})`).replace(/\)(?=\()/g, ')*');
  s = s.replace(/(^|[=(+\-*/])-(?=\()/g, '$1-1*');
  if (!/^[\d+\-*/().]*$/.test(s)) throw new Error(`expression illisible : ${tex} -> ${s}`);
  return Function(`return (${s});`)();
};
const proche = (a, b) => Math.abs(a - b) < 1e-7;
/** Seule valeur (entière ou demi-entière) qui rend l'écart nul */
const essaie = (f, min = -400, max = 400) => { const S = []; for (let n = min; n <= max; n++) if (proche(f(n), 0)) S.push(n); if (S.length !== 1) throw new Error(`${S.length} solutions`); return S[0]; };
const plateaux = (q) => ['gauche', 'droite'].map((c) => { const t = label(q).match(new RegExp(`Plateau de ${c} : ([^.]*)\\.`))[1]; return [Number((t.match(/(\d+) boîte/) || [0, 0])[1]), Number((t.match(/(\d+) kg/) || [0, 0])[1])]; });
const carreaux = (q) => [...label(q).matchAll(/Étape \d : (\d+)/g)].map((m) => Number(m[1]));
const equations = (q, f, g) => q.options.map((o) => { const [a, b] = o.replace(/\$/g, '').split('='); return [1.7, 4.3, 11.9].every((x) => proche(val(a, x) - val(b, x), f(x) - g(x))); });

module.exports = {
  'L\'équation d\'une balance': (q) => {
    const [[a, b], [c, d]] = plateaux(q); // chaque membre est pesé séparément
    return q.options.map((o) => { const [g, e] = o.replace(/\$/g, '').split('='); return [2, 7.5].every((x) => proche(val(g, x), a * x + b) && proche(val(e, x), c * x + d)); });
  },
  'Traduire une phrase par une expression': (q) => {
    const p = q.statement.split('«')[1].toLowerCase(), v = p.match(/\$([a-z])\$/)[1], b = Number(p.match(/\$(\d+)\$/)[1]);
    const F = { double: (z) => z + z, triple: (z) => z + z + z, quadruple: (z) => z + z + z + z, moitié: (z) => z * 0.5, carré: (z) => z * z }, f = F[p.match(/double|triple|quadruple|moitié|carré/)[0]];
    const g = (z) => (/d(e|u) la somme|de la somme/.test(p) ? f(z + b) : /de la différence/.test(p) ? f(z - b) : /^\s*la différence entre \$\d/.test(p) ? b - f(z) : f(z) + b);
    return q.options.map((o) => [2.3, 6.1].every((z) => proche(val(o, z, v), g(z))));
  },
  'Quelle opération sur les deux membres ?': (q, o) => {
    const g = o.grab(q.statement, /équation \$(.*?) = -?\d+\$/)[1];
    return q.options.map((t) => { const n = Number(t.match(/\$(-?\d+)\$/)[1]), h = (z) => (/Soustraire/.test(t) ? z - n : /Ajouter/.test(t) ? z + n : /Diviser/.test(t) ? z / n : z * n); return [2.7, 8.4].every((x) => proche(h(val(g, x)), x)); });
  },
  'La masse d\'une boîte sur une balance': (q) => { const [[a, b], [c, d]] = plateaux(q); return essaie((x) => a * x + b - c * x - d, 1, 60); },
  'Supprimer des parenthèses après un signe moins': (q, o) => {
    const e = o.grab(q.statement, /A = ([^$]+)\$\$/)[1], b = Math.round(val(e, 0)), a = Math.round(val(e, 1)) - b; // deux points suffisent
    return `${a === 1 ? '' : a === -1 ? '-' : a}x${b < 0 ? '' : '+'}${b}`;
  },
  'Un motif et sa formule': (q, o) => { const [u, v, w] = carreaux(q), l = o.grab(q.statement, /l'étape \$([nx])\$/)[1]; if (w - v !== v - u) throw new Error('motif irrégulier'); return `${v - u}${l}+${2 * u - v}`; },
  'À quelle étape du motif ?': (q, o) => { const [u, v] = carreaux(q), t = Number(o.grab(q.statement, /exactement \$(\d+)\$/)[1]); let n = 1, c = u; while (c < t) { c += v - u; n++; } if (c !== t) throw new Error('étape impossible'); return n; },
  'Choisir l\'équation qui traduit un problème': (q, o) => {
    const s = q.statement, n = [...s.matchAll(/\$(\d+)\$/g)].map((m) => Number(m[1]));
    if (/économise/.test(s)) return equations(q, (x) => n[0] + x * n[1], (x) => n[2] + x * n[3]);
    if (/musée/.test(s)) return equations(q, (x) => { let t = 0; for (let i = 0; i < n[1]; i++) t += x + n[0]; for (let i = 0; i < n[2]; i++) t += x; return t; }, () => n[3]);
    if (/clôture/.test(s)) return equations(q, (x) => x + (x + n[0]) + x + (x + n[0]), () => n[1]);
    if (/réservoir/.test(s)) return equations(q, (x) => n[0] - x * n[1], (x) => n[2] + x * n[3]);
    const k = { double: 2, triple: 3, quadruple: 4, quintuple: 5 }[o.grab(s, /au (double|triple|quadruple|quintuple)/)[1]], e = /je lui retire/.test(s) ? -1 : 1;
    return equations(q, (x) => k * x - n[0], (x) => x + e * n[1]);
  },
  'Deux figures de même périmètre': (q, o) => {
    const s = q.statement, n = { triangle: 3, carré: 4, pentagone: 5, hexagone: 6 }[o.grab(s, /un (triangle|carré|pentagone|hexagone)/)[1]], [, a, l] = o.grab(s, /côté \$x \+ (\d+)\$ et un rectangle de côtés \$x\$ et \$(\d+)\$/).map(Number);
    return essaie((x) => Array(n).fill(x + a).reduce((u, v) => u + v) - (x + l + x + l), 1, 100);
  },
  'Retrouver un nombre caché dans une équation': (q, o) => {
    const x = Number(o.grab(q.statement, /Le nombre \$(-?\d+)\$/)[1]), [, g, d] = o.grab(q.statement, /\$\$([^=$]+)=([^$]+)\$\$/);
    return essaie((h) => val(g.replace(/^\\square\\,x/, `(${h})*x`).replace('\\square', `(${h})`), x) - val(d, x));
  },
  'Égalités toujours vraies': (q, o) => o.multi(q, (t) => { const [a, b] = t.replace(/\$/g, '').replace(/[.;\s]+$/, '').split('='); return [-3.2, 1.3, 7.7].every((x) => proche(val(a, x), val(b, x))); }),
  'Prouver une propriété des entiers': (q, o) => o.ordre(q, [/On note/, /Leur somme est|somme de ses chiffres :/, /On réduit : la somme|supprime les parenthèses/, /On factorise|le résultat est égal à \$9d/, /Comme/]),
  'Pyramide de nombres': (q) => {
    const m = label(q).match(/droite : (.*?)\. Case du sommet : (-?\d+)\./), B = m[1].split(', ');
    return essaie((x) => { let l = B.map((b) => (b === 'x' ? x : Number(b))); while (l.length > 1) l = l.slice(1).map((v, i) => l[i] + v); return l[0] - Number(m[2]); });
  },
  'Deux sortes d\'objets, un total': (q) => {
    const s = q.statement, n = [...s.matchAll(/\$(\d+)\$/g)].map((m) => Number(m[1]));
    const [N, p, r, S] = /quiz/.test(s) ? [n[0], n[1], -n[2], n[3]] : n;
    let x = 0; const R = []; for (; x <= N; x++) { let t = 0; for (let i = 0; i < N; i++) t += i < x ? p : r; if (t === S) R.push(x); }
    if (R.length !== 1) throw new Error('nombre de solutions'); return R[0];
  },
  'Tour de magie : retrouver le nombre de départ': (q, o) => {
    const s = q.statement, a = Number(o.grab(s, /ajouter \$(\d+)\$/)[1]), k = Number(o.grab(s, /par \$(\d+)\$/)[1]), S = Number(o.grab(s, /annonce \$(\d+)\$/)[1]), m = /quadruple/.test(s) ? 4 : /triple/.test(s) ? 3 : /double/.test(s) ? 2 : 1;
    return essaie((x) => { let t = (x + a) * k; for (let i = 0; i < m; i++) t -= x; return t - S; });
  }
};
