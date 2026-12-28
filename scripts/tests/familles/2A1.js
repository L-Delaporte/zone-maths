'use strict';
/** 2A1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const net = (s) => s.replace(/−/g, '-');
const label = (q) => net(q.statement.match(/aria-label="([^"]*)"/)[1]);
const points = (s) => [...s.matchAll(/\((-?[\d,\s]+) ; (-?[\d,\s\u00a0\u202f]+)\)/g)].map((m) => m.slice(1).map((t) => +t.replace(/\s/g, '').replace(',', '.')));
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');

/** Balayage de demi-unité en demi-unité : aux points donnés, puis entre deux points (la courbe y est d'un seul côté) */
const balaye = (P, op) => { // P : [[x, écart], …]
  const T = { '<': (v) => v < 0, '\\leqslant': (v) => v <= 0, '>': (v) => v > 0, '\\geqslant': (v) => v >= 0 }[op], pas = [];
  P.forEach(([x, e], i) => { pas.push([x, T(e), true]); if (i < P.length - 1) pas.push([x + 0.5, T((e + P[i + 1][1]) / 2), false]); });
  const out = []; let d = null;
  pas.forEach(([x, ok, noeud], i) => {
    if (ok && d === null) d = noeud ? `[${x}` : `]${x - 0.5}`;
    if (d !== null && (!ok || i === pas.length - 1)) { out.push(`${d};${ok ? `${x}]` : noeud ? `${x}[` : `${x - 0.5}]`}`); d = null; }
  });
  return out.join('U');
};
const OP = /([<>]|\\leqslant|\\geqslant)/;

/** Petite calculatrice : + - * ** et parenthèses, variables d'un environnement */
const calc = (src, env) => {
  const t = src.match(/\d+|\*\*|[-+*()]|[a-zA-Z]+/g); let i = 0;
  const atome = () => { const u = t[i++]; if (u === '(') { const v = somme(); i++; return v; } if (u === '-') return -puissance(); return /\d/.test(u) ? +u : env[u]; };
  const puissance = () => { const b = atome(); return t[i] === '**' ? (i++, b ** puissance()) : b; };
  const produit = () => { let v = puissance(); while (t[i] === '*') { i++; v *= puissance(); } return v; };
  const somme = () => { let v = produit(); while (t[i] === '+' || t[i] === '-') v = t[i++] === '+' ? v + produit() : v - produit(); return v; };
  return somme();
};
/** Exécute les programmes de ce chapitre : affectations, un « if … else », un « while » d'une ligne */
const execute = (lignes, env) => {
  for (let i = 0; i < lignes.length; i++) {
    const l = lignes[i].trim(); let m;
    if ((m = l.match(/^return (.*)$/))) return calc(m[1], env);
    if ((m = l.match(/^(while|if) (.*) < (.*):$/))) {
      const vrai = () => calc(m[2], env) < calc(m[3], env);
      if (m[1] === 'if') return execute(vrai() ? [lignes[i + 1]] : [lignes[i + 3]], env);
      const [, v, e] = lignes[++i].trim().match(/^(\w+) = (.*)$/); let tours = 0;
      while (vrai()) { env[v] = calc(e, env); if (++tours > 1e4) throw new Error('boucle sans fin'); }
    } else if ((m = l.match(/^(\w+) = (.*)$/))) env[m[1]] = calc(m[2], env);
    else throw new Error('ligne inconnue : ' + l);
  }
};
const python = (q) => { const l = q.statement.match(/```python\n([\s\S]*?)\n```/)[1].split('\n'), a = q.statement.match(/`\w+\((-?\d+)\)`/)[1]; return execute(l.slice(1), { [l[0].match(/\((\w+)\)/)[1]]: +a }); };
/** Polynôme écrit en LaTeX, évalué en x */
const pol = (s, x) => calc(s.replace(/\s/g, '').replace(/(\d)x/g, '$1*x').replace(/\^/g, '**').replace(/^-/, '0-'), { x });

module.exports = {
  'Une phrase, un point de la courbe': (q, o) => {
    const s = q.statement.split('.\n')[0]; let m;
    if ((m = s.match(/\$f\((-?\d+)\) = (-?\d+)\$/))) return `(${m[1]};${m[2]})`;
    if ((m = s.match(/f\(x\) = (-?\d+)\$ a pour solution \$(-?\d+)/))) return `(${m[2]};${m[1]})`;
    const [a, b] = [...s.matchAll(/\$(-?\d+)\$/g)].map((u) => +u[1]);
    if (/est un antécédent de|^On sait que l'image de/.test(s)) return `(${a};${b})`;
    o.grab(s, /est l'image de|a pour antécédent/); return `(${b};${a})`;
  },
  'Ensemble de définition lu sur une courbe': (q) => { const l = label(q), P = points(l), v = (c) => new RegExp(`Extrémité ${c} : rond vide`).test(l); return `${v('gauche') ? ']' : '['}${Math.min(...P.map((p) => p[0]))};${Math.max(...P.map((p) => p[0]))}${v('droite') ? '[' : ']'}`; },
  'Un tableau de valeurs, deux lectures': (q) => {
    const [X, , Y] = q.statement.match(/^\|.*\|$/gm).map((l) => [...l.matchAll(/\$(-?\d+)\$/g)].map((m) => +m[1])), fin = q.statement.split('D\'après ce tableau')[1], k = +fin.replace(/f\(x\)/, '').match(/-?\d+/)[0];
    return /antécédent|solution/.test(fin) ? X[Y.indexOf(k)] : Y[X.indexOf(k)];
  },
  'Courbe d\'une fonction, ou simple tracé ?': (q) => {
    const fonction = [...q.statement.matchAll(/<polyline points="([^"]*)"/g)].map((m) => { const x = m[1].split(' ').map((p) => +p.split(',')[0]); return x.every((v, i) => !i || v > x[i - 1]); });
    const n = fonction.map((v, i) => (v === !/ne peut pas/.test(q.statement) ? i + 1 : 0)).filter(Boolean); if (fonction.length !== 4 || n.length !== 1) throw new Error('tracés mal lus');
    return n[0];
  },
  'Zéro au départ, ou zéro à l\'arrivée': (q) => { const P = points(label(q)), t = texte(q); return /f\(0\)|image de \$0|axe des ordonnées/.test(t) ? P.find((p) => p[0] === 0)[1] : P.find((p) => p[1] === 0)[0]; },
  'Inéquation lue sur une courbe': (q) => { const [, op, k] = texte(q).match(new RegExp(`f\\(x\\) ${OP.source} (-?\\d+)`)); return balaye(points(label(q)).map(([x, y]) => [x, y - k]), op); },
  'Points à tester sur une courbe': (q, o) => {
    const e = q.statement.match(/f\(x\) = ([^$]*)\$/)[1], Q = e.match(/dfrac\{(-?\d+)\}\{([^}]*)\}/);
    return o.multi(q, (t) => { const [[x, y]] = points(t); return Q ? pol(Q[2], x) !== 0 && y * pol(Q[2], x) === +Q[1] : pol(e, x) === y; });
  },
  'Fonction écrite en Python': python,
  'Position de deux courbes': (q) => { const [f, g] = label(q).split('Courbe de g').map(points), op = texte(q).match(new RegExp(`f\\(x\\) ${OP.source} g`))[1]; return balaye(f.map(([x, y], i) => [x, y - g[i][1]]), op); },
  'Retrouver la formule d\'après l\'ensemble de définition': (q) => {
    const D = q.statement.match(/définition \$(.*?)\$\./)[1], a = +D.match(/-?\d+/)[0];
    const dans = /setminus/.test(D) ? (x) => x !== a : /-\\infty/.test(D) ? (x) => x < a || (x === a && D.endsWith(']')) : (x) => x > a || (x === a && D[0] === '[');
    return q.options.map((t) => { const r = t.match(/sqrt\{([^{}]*)\}/), d = /dfrac/.test(t), u = r ? r[1] : t.match(/dfrac\{1\}\{([^{}]*)\}/)[1]; for (let x = -30; x <= 30; x += 0.5) { const v = pol(u, x); if ((r ? (d ? v > 0 : v >= 0) : v !== 0) !== dans(x)) return false; } return true; });
  },
  'Combien de temps au-dessus d\'un seuil ?': (q) => {
    const P = points(label(q)), t = texte(q).split('Pendant combien')[1], k = +t.match(/\$([\d\\,]+)\$/)[1].replace(/\\,/g, ''), haut = /au moins/.test(t); let n = 0;
    for (let i = 1; i < P.length; i++) { const m = (P[i][1] + P[i - 1][1]) / 2; if ((P[i][1] - k) * (P[i - 1][1] - k) < 0) throw new Error('seuil franchi entre deux heures'); if (haut ? m > k : m < k) n++; }
    return n;
  },
  'L\'image de l\'image': (q) => { const P = points(label(q)), f = (x) => P.find((p) => p[0] === x)[1]; return f(f(+texte(q).match(/f\(f\((-?\d+)\)\)/)[1])); },
  'Prouver qu\'un antécédent ou un point n\'existe pas': (q, o) => o.ordre(q, [/^Supposons/, /^On (soustrait \$\d+\$ aux|ajoute)|^En remplaçant/, /^Ainsi|^On soustrait \$\d+x/, /impossible/]),
  'Nombre de solutions selon le nombre choisi': (q) => {
    const P = points(label(q)), t = texte(q), N = +t.match(/exactement \$(\d)\$/)[1], K = [];
    for (let k = -12; k <= 12; k++) { let n = 0; for (let i = 0; i < P.length; i++) { if (P[i][1] === k) n++; if (i && Math.min(P[i][1], P[i - 1][1]) < k && k < Math.max(P[i][1], P[i - 1][1])) n++; } if (n === N) K.push(k); }
    return /Combien/.test(t) ? K.length : /plus grand/.test(t) ? Math.max(...K) : Math.min(...K);
  },
  'La valeur que la fonction n\'atteint jamais': (q) => { const [, n, d, a] = q.statement.match(/dfrac\{([^}]*)\}\{([^}]*)\}\$, définie pour \$x \\neq (-?\d+)/), f = (x) => pol(n, x) / pol(d, x); return Math.round((f(+a + 0.125) + f(+a - 0.125)) / 2); },
  'Un enclos contre un mur': (q, o) => {
    const N = +q.statement.match(/avec \$(\d+)\$ m/)[1], A = (x) => x * (N - x - x), nb = (t) => (t.match(/\d+/g) || []).map(Number);
    return o.multi(q, (t) => {
      const v = nb(t);
      if (/côté parallèle/.test(t)) return pol(t.match(/\$([^$]*)\$/)[1], 3) + 3 + 3 === N;
      if (/définie sur/.test(t)) return A(v[1] - 0.01) > 0 && A(v[1] + 0.01) < 0;
      if (/^\$S\(/.test(t)) return A(v[0]) === v[1];
      if (/même image/.test(t)) return A(v[0]) === A(v[1]);
      if (/seul antécédent/.test(t)) { let n = 0; for (let x = 0.5; x < N / 2; x += 0.5) if (A(x) === v[1]) n++; return n === 1 && A(v[0]) === v[1]; }
      if (/double/.test(t)) return A(2) === 2 * A(1);
      if (/Pour tout/.test(t)) return [1, 2.5, 4].every((x) => pol(t.match(/S\(x\) = ([^$]*)\$/)[1], x) === A(x));
      throw new Error('proposition inconnue : ' + t);
    });
  },
  'Une fonction à reconstituer': (q) => {
    const [, k, r] = q.statement.match(/que \$(-?\d+)\$ a pour antécédents \$0\$ et \$(-?\d+)\$/).map(Number), x = +q.statement.match(/Calculer \$f\((-?\d+)\)/)[1];
    for (let b = -30; b <= 30; b++) for (let c = -30; c <= 30; c++) if (c === k && r * r + b * r + c === k) return x * x + b * x + c;
  },
  'Combien d\'entiers ont une image ?': (q) => {
    const s = q.statement.match(/f\(x\) = (.*?)\$\. Combien/)[1], F = s.match(/^\\dfrac\{(.*)\}\{(.*)\}$/), [haut, bas] = F ? (() => { const i = s.indexOf('}}{') + 2; return [s.slice(0, i), s.slice(i)]; })() : [s, ''];
    const R = (t) => [...t.matchAll(/sqrt\{([^{}]*)\}/g)].map((m) => m[1]), lin = bas.replace(/\\sqrt\{[^{}]*\}/g, '').match(/x [-+] \d+/); let n = 0;
    for (let x = /naturels/.test(q.statement) ? 0 : -50; x <= 50; x++) if (R(haut).every((u) => pol(u, x) >= 0) && R(bas).every((u) => pol(u, x) > 0) && (!lin || pol(lin[0], x) !== 0)) n++;
    return n;
  },
  'Une boucle qui cherche un seuil': python
};
