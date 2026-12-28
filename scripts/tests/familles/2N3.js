'use strict';
/** 2N3 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (essais de nombres, comptages, valeurs approchées). */
const INF = Infinity;
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/\u202f|\u00a0/g, ' ');
const val = (s) => (/infty|∞/.test(s) ? (/-/.test(s) ? -INF : INF) : Number(String(s).replace(/\\,|\s/g, '').replace(/\{,\}|,/g, '.')));
const ecrit = (x) => (x === INF ? '+∞' : x === -INF ? '-∞' : String(Math.round(x * 1e6) / 1e6).replace('.', ','));
/** Intervalles d'un texte LaTeX : fonctions d'appartenance */
const lire = (t) => [...t.matchAll(/([[\]])\s*([^;[\]$]+?)\s*;\s*([^;[\]$]+?)\s*([[\]])/g)].map((m) => ({ a: val(m[2]), b: val(m[3]), dans: (x) => (m[1] === '[' ? x >= val(m[2]) : x > val(m[2])) && (m[4] === ']' ? x <= val(m[3]) : x < val(m[3])) }));
/** Intervalles décrits par une figure */
const dessin = (t) => [...t.matchAll(/(?:Trait épais|I|J) : (?:depuis le bout gauche de la droite|de (-?\d+), crochet tourné vers la (droite|gauche),) (?:jusqu'au bout droit de la droite|à (-?\d+), crochet tourné vers la (droite|gauche))/g)].map((m) => {
  const a = m[1] === undefined ? -INF : +m[1], b = m[3] === undefined ? INF : +m[3];
  return { a, b, dans: (x) => (m[2] === 'droite' ? x >= a : x > a) && (m[4] === 'gauche' ? x <= b : x < b) };
});
/** Ensemble des x qui vérifient un test, retrouvé par essais autour des bornes possibles : écriture en intervalles */
const ensemble = (test, bornes) => {
  const p = [...new Set(bornes.filter((x) => Math.abs(x) < INF))].sort((x, y) => x - y), pts = [-1e4];
  p.forEach((x, i) => pts.push(x, i < p.length - 1 ? (x + p[i + 1]) / 2 : 1e4));
  const ok = pts.map((x) => !!test(x)), out = [];
  for (let i = 0; i < pts.length; i++) {
    if (!ok[i] || (i && ok[i - 1])) continue;
    let j = i; while (j + 1 < pts.length && ok[j + 1]) j++;
    const g = i === 0 ? ']-∞' : i % 2 ? `[${ecrit(pts[i])}` : `]${ecrit(pts[i - 1])}`, d = j === pts.length - 1 ? '+∞[' : j % 2 ? `${ecrit(pts[j])}]` : `${ecrit(pts[j + 1])}[`;
    out.push(`${g};${d}`);
  }
  return out.join('∪');
};
const COMP = { '<': (x, y) => x < y - 1e-9, '>': (x, y) => x > y + 1e-9, '\\leqslant': (x, y) => x <= y + 1e-9, '\\geqslant': (x, y) => x >= y - 1e-9, '<=': (x, y) => x <= y, '>=': (x, y) => x >= y };
/** Valeur d'une expression simple en a, b ou x écrite en LaTeX */
const calcule = (t, v) => {
  let s = t.replace(/\\,/g, '').replace(/\{,\}/g, '.').replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/\\sqrt\{([^{}]*)\}/g, 'Math.sqrt($1)').replace(/\|([^|]*)\|/g, '*Math.abs($1)').replace(/[{}]/g, '').replace(/\^(\d)/g, '**$1');
  s = s.replace(/(^|[-+*(]\s*)\*Math/g, '$1Math').replace(/(\d)([abx(])/g, '$1*$2').replace(/\bab\b/g, 'a*b').replace(/-(\w+)\*\*/g, '-1*$1**').replace(/- -/g, '- 1*-');
  return new Function('a', 'b', 'x', `return ${s};`)(v.a, v.b, v.x);
};
const juge = (t, v) => { const [, g, o, d] = t.replace(/\$/g, '').match(/^(.*?) (<|>|\\leqslant|\\geqslant) (.*)$/); return COMP[o](calcule(g, v), calcule(d, v)); };

module.exports = {
  'Lire un intervalle sur une droite': (q) => { const [I] = dessin(label(q)); return ensemble(I.dans, [I.a, I.b]); },
  'Dans l\'intervalle ou dehors': (q, o) => { const [I] = lire(q.statement); return o.multi(q, (t) => { const n = t.match(/\\sqrt\{(\d+)\}/); return I.dans(n ? Math.sqrt(+n[1]) : o.num(t)); }); },
  'Au moins, au plus, moins de': (q) => {
    const m = [...q.statement.matchAll(/(au moins|plus de|au plus|moins de) \$([^$]*)\$/g)].map((x) => [x[1], val(x[2])]);
    const ok = (x) => m.every(([mot, n]) => (mot === 'au moins' ? x >= n : mot === 'plus de' ? x > n : mot === 'au plus' ? x <= n : x < n)), T = m.flatMap(([, n]) => [n - 0.01, n, n + 0.01]);
    return q.options.map((c) => { const [I] = lire(c); return T.every((x) => I.dans(x) === ok(x)); });
  },
  'Une opération sur une inégalité': (q) => {
    const [, hyp] = q.statement.match(/équivaut à \$(.*?)\$/), pts = [...Array(4001).keys()].map((i) => (i - 2000) / 20);
    // la conclusion doit être équivalente à l'hypothèse
    return q.options.map((c) => pts.every((x) => juge(hyp, { x }) === juge(c, { x })));
  },
  'Calculer avec des valeurs absolues': (q, o) => calcule(o.grab(q.statement, /Calculer \$(.*)\$\./)[1], {}),
  'Deux intervalles sur une droite': (q) => { const [I, J] = dessin(label(q)); return ensemble((x) => (/Déterminer \$I \\cap/.test(q.statement) ? I.dans(x) && J.dans(x) : I.dans(x) || J.dans(x)), [I.a, I.b, J.a, J.b]); },
  'Ranger un nombre et ses puissances': (q, o) => { const a = o.num(o.grab(q.statement, /a = (.*?)\$\. Sans/)[1]); return q.options.map((c) => { const v = c.replace(/\$/g, '').split(' < ').map((t) => calcule(t, { a })); return v[0] < v[1] && v[1] < v[2]; }); },
  'Un écart traduit par une valeur absolue': (q) => {
    const [, c, mot, r] = q.statement.match(/s'écarte de \$([^$]*)\$ \S+ \*\*(de moins de|d'au plus)\*\* \$(\d+)\$/), C = val(c), D = +r, T = [0, D - 0.5, D, D + 0.5, 3 * D].flatMap((e) => [C - e, C + e]);
    const ok = (x) => { const e = x > C ? x - C : C - x; return mot === 'de moins de' ? e < D : e <= D; };
    return q.options.map((t) => { const [, s, k, op, n] = t.match(/\|\w ([+-]) ([\d\\,]+)\| (<|>|\\leqslant|\\geqslant) ([\d\\,]+)/); return T.every((x) => COMP[op](Math.abs(s === '+' ? x + val(k) : x - val(k)), val(n)) === ok(x)); });
  },
  'Encadrer une expression': (q, o) => {
    const [, a, u, v, b, e] = o.grab(q.statement, /vérifie \$(-?\d+) (<|\\leqslant) x (<|\\leqslant) (-?\d+)\$.*?prendre \$(.*?)\$/), f = (x) => calcule(e, { x }), A = f(+a), B = f(+b), m = f(1) - f(0), p = f(0);
    return ensemble((y) => { const x = (y - p) / m; return COMP[u](+a, x) && COMP[v](x, +b); }, [A, B]);
  },
  'Un résultat pas plus précis que les mesures': (q, o) => {
    const [t1, t2] = [...q.statement.matchAll(/\$([^$]*)\$ (?:m |m\.|cm³|g\.|km |h\.)/g)].map((m) => m[1]), chiffres = (t) => t.replace(/\D/g, '').replace(/^0+/, '').length;
    const x = o.num(t1), y = o.num(t2), z = /vitesse/.test(q.statement) ? x / y : x * y, k = Math.min(chiffres(t1), chiffres(t2)); let u = 1; while (z / u >= 10 ** k) u *= 10; while (z / u < 10 ** (k - 1)) u /= 10;
    return Math.round(z / u) * u;
  },
  'Écart ou rapport': (q, o) => {
    const l = q.statement.split('\n').filter((x) => /^\|/.test(x)).map((x) => x.split('|').slice(2, 4).map((c) => Number(c.replace(/[\s$*]|\\,/g, '')))).filter((x) => x.every((n) => n > 0)), [[y1], A, B] = l;
    return o.multi(q, (t) => {
      if (/a gagné plus/.test(t)) return A[1] - A[0] > B[1] - B[0];
      if (/L'écart/.test(t)) return B[1] - A[1] > B[0] - A[0];
      if (/multiplié/.test(t)) return A[1] * B[0] > B[1] * A[0];
      const m = t.match(/En \$(\d+)\$.* compte \$([^$]*)\$ (fois)?/), j = +m[1] === y1 ? 0 : 1, n = val(m[2]);
      return m[3] ? Math.abs(A[j] * n - B[j]) < 1e-9 : A[j] + n === B[j];
    });
  },
  'Un test écrit en Python': (q, o) => {
    const c = o.grab(q.statement, /return (.*)/)[1], n = (c.match(/-?\d+/g) || []).map(Number).concat(c.match(/\d+/g).map(Number)), js = c.replace(/abs/g, 'Math.abs').replace(/ and /g, ' && ').replace(/ or /g, ' || '), f = new Function('x', `return ${js};`);
    const B = [...new Set(n.flatMap((x) => [x, -x, ...n.flatMap((y) => [x + y, x - y, -x - y, y ? x / y : 0])]))];
    return ensemble(f, B);
  },
  'Toujours vrai quand a est plus petit que b': (q, o) => {
    const N = [-300, -40, -12, -9.5, -9, -8, -7, -6, -5, -4, -3, -2.5, -2, -1, -0.7, -0.2, -0.01, 0, 0.01, 0.2, 0.7, 1, 1.3, 2, 3, 5, 8, 12, 40, 300], P = N.flatMap((a) => N.map((b) => ({ a, b }))).filter(({ a, b }) => a < b && (/0 < a < b/.test(q.statement) ? a > 0 : /a < b < 0/.test(q.statement) ? b < 0 : true));
    return o.multi(q, (t) => P.every((v) => juge(t, v)));
  },
  'Le rayon à ne pas dépasser': (q, o) => {
    const [, a, b] = o.grab(q.statement, /en mètres, de \$(-?\d+)\$ à \$(-?\d+)\$/).map(Number), c = val(o.grab(q.statement, /(?:trouve|placée) en \$([^$]*)\$/)[1]);
    let r = 0; // on augmente r de 0,5 en 0,5
    if (/robot/.test(q.statement)) { while (c - r - 0.5 >= a && c + r + 0.5 <= b) r += 0.5; } else while (c - r > a || c + r < b) r += 0.5;
    return r;
  },
  'Une borne inconnue': (q, o) => {
    const s = q.statement, [, n] = o.grab(s, /exactement \$(\d+)\$/), [J] = lire(s.match(/J = (.*?)\$/)[1]), i = s.match(/I = (.*?)\$/)[1], hit = [];
    for (let m = -30; m <= 30; m++) { const [I] = lire(i.replace('m', String(m))); let k = 0; for (let x = -40; x <= 40; x++) if (I.dans(x) && J.dans(x)) k++; if (k === +n) hit.push(m); }
    if (hit.length !== 1) throw new Error('plusieurs valeurs de m');
    return hit[0];
  },
  'Une preuve sur l\'ordre à reconstituer': (q, o) => {
    const s = q.statement;
    if (/sqrt\{a \+ b\} </.test(s)) return o.ordre(q, [/On développe/, /ce carré est plus grand/, /comparer deux carrés/, /rangés comme leurs carrés/]);
    if (/a \+ b\}\{2\}\$\. Les étapes/.test(s)) return o.ordre(q, [/différence des deux nombres :/, /même dénominateur/, /identité remarquable/, /positif ou nul/, /On conclut/]);
    if (/alors \$a\^2 < b\^2/.test(s)) return o.ordre(q, [/On calcule/, /On factorise/, /D'après/, /Le produit/, /On ajoute/]);
    if (/alors \$ac > bc/.test(s)) return o.ordre(q, [/On calcule/, /On factorise/, /D'après/, /Le produit/, /On ajoute/]);
    if (/alors \$a\^3/.test(s)) return o.ordre(q, [/On part/, /de cette hypothèse/, /nouvelle inégalité/, /On réunit/]);
    return o.ordre(q, [/On calcule/, /même dénominateur/, /D'après/, /est donc positive/, /On ajoute/]);
  },
  'L\'entier caché': (q) => {
    const l = q.statement.split('\n').filter((x) => x.startsWith('- ')), hit = [];
    for (let x = -60; x <= 60; x++) if (l.every((t) => {
      if (/impair/.test(t)) return x % 2 !== 0; if (/pair/.test(t)) return x % 2 === 0;
      if (/multiple/.test(t)) return x % +t.match(/\$(\d)\$/)[1] === 0; if (/notin/.test(t)) return !lire(t)[0].dans(x);
      return juge(t.slice(2), { x });
    })) hit.push(x);
    if (hit.length !== 1) throw new Error(`${hit.length} entiers`);
    return hit[0];
  },
  'Une marge pour chaque pièce': (q, o) => {
    const s = q.statement;
    if (/Combien/.test(s)) { const r = val(o.grab(s, /leqslant ([^$]*)\$\. On veut/)[1]), M = val(o.grab(s, /d'au plus \$([^$]*)\$/)[1]); let n = 0, e = 0; while (e + r <= M + 1e-9) { e += r; n++; } return n; }
    const n = +o.grab(s, /empile \$(\d+)\$/)[1], M = val(o.grab(s, /H - \d+\| \\leqslant ([^$]*)\$/)[1]); let r = 0; while ((r + 1) / 1000 * n <= M + 1e-9) r++; return r / 1000;
  }
};
