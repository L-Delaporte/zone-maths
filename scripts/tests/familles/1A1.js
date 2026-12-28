'use strict';
/** 1A1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
/** Expression LaTeX en x (et m) lue comme une fonction, sans la formule du chapitre */
const fn = (t) => {
  const s = t.replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/\\[,;]/g, '').replace(/\s/g, '').replace(/\^2/g, '**2').replace(/(\d|\)|x|m)(?=[(xm])/g, '$1*').replace(/\*\*2(?=[(x])/g, '**2*').replace(/^-/, '0-').replace(/\(-/g, '(0-');
  if (!/^[\dxm.*()+-]+$/.test(s)) throw new Error(`expression non lue : ${t}`);
  return new Function('x', 'm', `return ${s};`);
};
const math = (t) => t.match(/\$([^$]+)\$/)[1];
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
/** Coefficients retrouvés avec trois images */
const coef = (f) => { const c = f(0), a = (f(1) + f(-1)) / 2 - c; return [a, f(1) - a - c, c]; };
const near = (a, b) => Math.abs(a - b) < 1e-7;
const irr = (n, d) => { let g = Math.abs(d); while (n % g || d % g) g--; const s = d < 0 ? -1 : 1; return d / g * s === 1 ? String(n / g * s) : `${n / g * s}/${d / g * s}`; };
const ENTIERS = Array.from({ length: 401 }, (_, i) => i - 200);

module.exports = {
  'Choisir l\'écriture utile, sans calculer': (q) => {
    const Q = q.statement.split('directement ')[1], forme = /image de|axe des ordonnées/.test(Q) ? /x\^2 (?!.*\()/ : /f\(x\) = 0|axe des abscisses/.test(Q) ? /^[^=]*= -?\d*(x\(|\(.*\)\(|\(.*\)x)/ : /\)\^2/;
    return q.options.map((t) => { const u = t.replace(/\$/g, ''); return /\)\^2/.test(u) ? String(forme) === String(/\)\^2/) : forme.test(u + ' '); });
  },
  'Signes de a et de c lus sur une parabole': (q) => {
    const P = [...label(q).matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]);
    const L = (x) => P.reduce((s, [u, v], i) => s + v * P.reduce((p, [w], j) => (i === j ? p : p * (x - w) / (u - w)), 1), 0), [a, , c] = coef(L);
    return q.options.map((t) => /a > 0/.test(t) === a > 0 && /c > 0/.test(t) === c > 0);
  },
  'Somme ou produit des racines, sans les calculer': (q) => {
    const f = fn(math(q.statement)), [a, b, c] = coef(f).map(Math.round), bis = (u, v) => { for (let i = 0; i < 200; i++) { const m = (u + v) / 2; if (f(m) * f(u) > 0) u = m; else v = m; } return u; };
    let pas = 1 / 64, R = []; for (let x = -100; x < 100; x += pas) if (f(x) * f(x + pas) < 0) R.push(bis(x, x + pas));
    if (R.length !== 2) throw new Error('racines non trouvées');
    const v = /x_1 \+ x_2\$/.test(q.statement) ? R[0] + R[1] : R[0] * R[1];
    const n = Math.round(v * a); if (Math.abs(n / a - v) > 1e-6 || !(b || c)) throw new Error('valeur non rationnelle');
    return irr(n, a);
  },
  'Deux points de même hauteur': (q, o) => {
    const s = q.statement, ext = s.match(/f\((-?\d+)\) = -?\d+\$ et \$f\((-?\d+)\)/);
    if (ext) { let [u, v] = [+ext[1], +ext[2]]; while (u < v) { u++; v--; } if (u !== v) throw new Error('milieu non entier'); return u; }
    const c = +o.grab(s, /(?:minimum|maximum) en \$(-?\d+)\$|x = (-?\d+)\$/).slice(1).find((t) => t !== undefined), p = +o.grab(s, /et \$f\((-?\d+)\)|racines de \$f\$ est \$(-?\d+)\$/).slice(1).find((t) => t !== undefined);
    return ENTIERS.find((x) => x !== p && Math.abs(x - c) === Math.abs(p - c));
  },
  'Du tableau de signes à l\'expression': (q) => {
    const L = q.statement.split('\n').filter((l) => /^\|/.test(l) && !/---/.test(l)).map((l) => l.split('|').slice(1, -1).map((t) => t.replace(/[$ ]/g, ''))), [X, S] = L;
    const z = X.map((t, i) => [t, i]).filter(([t]) => /^-?\d+$/.test(t)).map(([t, i]) => [+t, i]), bornes = [-1000, ...z.map(([t]) => t), 1000], sg = S.filter((t) => t === '+' || t === '-');
    return q.options.map((t) => { const f = fn(math(t)); return z.every(([v]) => f(v) === 0) && sg.every((c, i) => { for (let x = Math.max(-60, bornes[i]) + 0.25; x < Math.min(60, bornes[i + 1]); x += 0.25) { if ((f(x) > 0) !== (c === '+') || f(x) === 0) return false; } return true; }); });
  },
  'Constante manquante dans une forme canonique': (q, o) => { const [, u, v] = o.grab(q.statement, /\$\$(.*?) = (.*?) \+ \\square\$\$/), f = fn(u), g = fn(v), d = f(7) - g(7); if (f(-3) - g(-3) !== d) throw new Error('égalité impossible'); return d; },
  'Point culminant d\'une trajectoire': (q, o) => {
    const h = fn(o.grab(q.statement, /h\(x\) = (.*?)\$\$/)[1]); let b = 0; for (let x = 0; x <= 2000; x++) if (h(x / 100) > h(b / 100) + 1e-9) b = x;
    return /quelle distance/.test(q.statement) ? b / 100 : Math.round(h(b / 100) * 1e4) / 1e4;
  },
  // on suit la courbe de -60 à 60, par pas de 1/24 (les racines doubles tirées sont entières)
  'Position d\'une parabole par rapport à l\'axe': (q, o) => {
    const f = fn(o.grab(q.statement, /y = (.*?)\$/)[1]), V = []; for (let k = -1440; k <= 1440; k++) V.push(f(k / 24));
    const [a, b, c] = coef(f), som = f(-b / (2 * a)), haut = f(60) > 0, n = Math.abs(som) < 1e-9 ? 1 : (som > 0) === haut ? 0 : 2; if (n === 0 && V.some((v) => (v > 0) !== haut)) throw new Error('signe');
    return q.options.map((t) => (/deux points/.test(t) ? n === 2 && /passe au-dessus/.test(t) === !haut : /un seul point/.test(t) ? n === 1 && /reste au-dessus/.test(t) === haut : n === 0 && /au-dessus/.test(t) === haut));
  },
  // deux propositions sont la négation l'une de l'autre si leurs valeurs de vérité s'opposent pour toutes les situations de signe possibles
  'Nier une proposition quantifiée': (q, o) => {
    const lit = (t) => { const [, qu, s] = o.grab(t, /« (Pour tout|Il existe).*? (>|<|\\geqslant|\\leqslant) 0\$/), ok = { '>': (v) => v > 0, '<': (v) => v < 0, '\\geqslant': (v) => v >= 0, '\\leqslant': (v) => v <= 0 }[s]; return (E) => (qu === 'Pour tout' ? E.every(ok) : E.some(ok)); };
    const mondes = [[1], [-1], [0], [1, 0], [-1, 0], [1, -1], [1, 0, -1]], p = lit(q.statement), ex = (t) => o.grab(t, /\$x\$.*?\$(.*) (?:>|<|\\geqslant|\\leqslant) 0\$/)[1];
    return q.options.map((t) => ex(t) === ex(q.statement) && mondes.every((E) => lit(t)(E) !== p(E)));
  },
  'Une inéquation mal résolue': (q, o) => {
    const s = q.statement, [, ex, op] = o.grab(s, /inéquation \$(.*?) (>|<|\\geqslant|\\leqslant) 0\$/), f = fn(ex), [a, b, c] = coef(f), D = +o.grab(s, /\\Delta = (-?\d+)/)[1], bon = { '>': (v) => v > 1e-9, '<': (v) => v < -1e-9, '\\geqslant': (v) => v > -1e-9, '\\leqslant': (v) => v < 1e-9 }[op];
    const num = (t) => { const m = t.match(/(-?)\\d?frac\{(\d+)\}\{(\d+)\}/); return m ? (m[1] ? -1 : 1) * m[2] / m[3] : +t; }, R = o.grab(s, /racines sont \$(.*?)\$ et \$(.*?)\$/).slice(1).map(num);
    if (D !== b * b - 4 * a * c) return 1;
    if (!R.every((r) => near(f(r), 0)) || near(R[0], R[1])) return 2;
    const [, pos, ou] = o.grab(s, /trinôme est (positif|négatif) (entre|à l'extérieur)/), x = ou === 'entre' ? (R[0] + R[1]) / 2 : Math.max(...R) + 1; if ((f(x) > 0) !== (pos === 'positif')) return 3;
    const S = o.grab(s, /S = (.*?)\$/)[1], ferme = /cup/.test(S) ? /\] \\cup \[/.test(S) : /^\[/.test(S); if (ferme !== bon(0)) return 4;
    throw new Error('aucune ligne fausse');
  },
  'Programme qui compte des entiers': (q, o) => {
    const s = q.statement, ex = o.grab(s, /return (.*)/)[1].replace(/&gt;/g, '>').replace(/^-x\*\*2/, '-(x**2)').trim(), op = o.grab(s, /if f\(x\) (\S+) 0:/)[1].replace('&lt;', '<').replace('&gt;', '>'); if (!/^[-\dx*+ ()]+$/.test(ex)) throw new Error(ex);
    const f = new Function('x', `return (${ex}) ${op} 0;`); let n = 0; for (let x = -10; x < 11; x++) if (f(x)) n++; return n;
  },
  // aire calculée avec les coordonnées des quatre points
  'Un carré dans un carré': (q, o) => {
    const c = +o.grab(q.statement, /côté \$(\d+)\$/)[1], aire = (x) => { const P = [[x, 0], [c, x], [c - x, c], [0, c - x]]; return Math.abs(P.reduce((s, [u, v], i) => { const [w, z] = P[(i + 1) % 4]; return s + u * z - w * v; }, 0)) / 2; }, pas = Array.from({ length: 20 * c + 1 }, (_, i) => i / 20);
    if (/plus petite aire/.test(q.statement)) return Math.min(...pas.map(aire));
    const K = +o.grab(q.statement, /égale à \$(\d+)\$/)[1]; return pas.find((x) => near(aire(x), K));
  },
  // pour chaque m, on cherche la plus petite (ou la plus grande) valeur du trinôme en balayant x
  'Toujours du même signe': (q, o) => {
    const [, ex, op] = o.grab(q.statement, /a-t-on \$(.*?) (>|<|\\geqslant|\\leqslant) 0\$/), f = fn(ex), bon = { '>': (v) => v > 0, '<': (v) => v < 0, '\\geqslant': (v) => v >= 0, '\\leqslant': (v) => v <= 0 }[op], X = []; for (let x = -3000; x <= 3000; x++) X.push(x / 60);
    const ok = (m) => { const [a, b] = coef((x) => f(x, m)); return bon(Math.round(f(-b / (2 * a), m) * 1e9) / 1e9) && X.every((x) => bon(Math.round(f(x, m) * 1e9) / 1e9)); }, M = []; for (let m = -60; m <= 60; m++) if (ok(m)) M.push(m);
    if (!M.length) throw new Error('aucune valeur'); const [u, v] = [M[0], M[M.length - 1]], g = u > -60 && !ok(u - 0.5), d = v < 60 && !ok(v + 0.5);
    return `${u === -60 ? ']-∞' : g ? `[${u}` : `]${u - 1}`};${v === 60 ? '+∞[' : d ? `${v}]` : `${v + 1}[`}`;
  },
  // on parcourt b et c, par pas de 1/2 ou 1/4, et on teste les deux implications
  'Condition nécessaire ou suffisante': (q) => {
    const [, B, A] = q.statement.match(/conclusion : « (.*?) »[\s\S]*?condition « (.*?) »/), lit = (t) => {
      const n = (re) => { const m = t.match(re); return m && m.slice(1).map(Number); }; let m;
      if (/deux racines distinctes/.test(t)) return (b, c) => b * b > 4 * c;
      if (/strictement négatives/.test(t)) return (b, c) => b * b >= 4 * c && -b < 0 && c > 0;
      if (/aucune racine/.test(t)) return (b, c) => b * b < 4 * c;
      if (/au moins une racine/.test(t)) return (b, c) => b * b >= 4 * c;
      if (/une seule racine/.test(t)) return (b, c) => b * b === 4 * c;
      if (/tout réel/.test(t)) return (b, c) => b * b < 4 * c;
      if ((m = n(/T\(0\) = T\((-?\d+)\)/))) return (b, c) => c === m[0] * m[0] + m[0] * b + c;
      if ((m = t.match(/T\((-?\d+)\) ([<>=]) 0/))) return (b, c) => { const v = m[1] * m[1] + m[1] * b + c; return m[2] === '<' ? v < 0 : m[2] === '>' ? v > 0 : v === 0; };
      if (/b > 0\$ et \$c > 0/.test(t)) return (b, c) => b > 0 && c > 0;
      if (/b\^2 > 4c/.test(t)) return (b, c) => b * b > 4 * c;
      if (/dfrac/.test(t)) return (b, c) => c === b * b / 4;
      if (/c > b\^2/.test(t)) return (b, c) => c > b * b;
      if ((m = t.match(/^\$(\d+) ([+-]) (\d*)b \+ c = 0/))) return (b, c) => +m[1] + (m[2] === '-' ? -1 : 1) * (+m[3] || 1) * b + c === 0;
      if ((m = t.match(/^\$([bc]) ([<>=]) (-?\d+)\$$/))) return (b, c) => { const v = m[1] === 'b' ? b : c; return m[2] === '<' ? v < +m[3] : m[2] === '>' ? v > +m[3] : v === +m[3]; };
      throw new Error('phrase non lue : ' + t);
    }, a = lit(A), z = lit(B); let suf = true, nec = true;
    for (let i = -48; i <= 48; i++) for (let j = -640; j <= 640; j++) { const b = i / 2, c = j / 16; if (a(b, c) && !z(b, c)) suf = false; if (z(b, c) && !a(b, c)) nec = false; }
    return q.options.map((t) => (/ni nécessaire/.test(t) ? !suf && !nec : /nécessaire et suffisante/.test(t) ? suf && nec : /pas nécessaire/.test(t) ? suf && !nec : nec && !suf));
  },
  // on compte un par un
  'Compter à l\'envers': (q) => {
    const s = q.statement.replace(/\$/g, ''), N = +s.match(/(\d+) (?:matchs|cartes|diagonales|boîtes)/)[1];
    for (let n = 3; n < 100; n++) { let c = 0; if (/boîtes/.test(s)) for (let i = 1; i <= n; i++) c += i; else for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (/cartes/.test(s) ? i !== j : i < j && (!/diagonales/.test(s) || (j - i > 1 && j - i < n - 1))) c++; if (c === N) return n; }
    throw new Error('aucun nombre');
  }
};

