'use strict';
/** TA1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (essais numériques, simulation, comptage). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
/** Expression LaTeX simple, calculée avec des valeurs données aux lettres ; x remplace u_n */
const val = (t, v) => {
  let s = t.replace(/\\left|\\right|\s/g, '').replace(/\\times/g, '*').replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/\\sqrt\{([^{}]*)\}/g, 'R($1)');
  s = s.replace(/u_n/g, 'x').replace(/\^\{([^{}]*)\}/g, '^($1)').replace(/([\d)x])(?=[(xnkR])/g, '$1*').replace(/([nk])(?=[(nk])/g, '$1*');
  let i = 0;
  const E = () => { let x = M(); while (s[i] === '+' || s[i] === '-') x = s[i++] === '+' ? x + M() : x - M(); return x; };
  const M = () => { let x = U(); while (s[i] === '*' || s[i] === '/') x = s[i++] === '*' ? x * U() : x / U(); return x; };
  const U = () => { if (s[i] === '-') { i++; return -U(); } const b = A(); if (s[i] === '^') { i++; return b ** U(); } return b; };
  const A = () => {
    if (s[i] === 'R') { i++; return Math.sqrt(A()); }
    if (s[i] === '(') { i++; const x = E(); if (s[i++] !== ')') throw new Error('parenthèse : ' + t); return x; }
    const n = s.slice(i).match(/^\d+(\.\d+)?/); if (n) { i += n[0].length; return +n[0]; }
    if (s[i] in v) return v[s[i++]];
    throw new Error(`illisible en ${i} : ${s}`);
  };
  const x = E(); if (i !== s.length) throw new Error('reste : ' + s.slice(i)); return x;
};
const rond = (x) => Math.round(x * 1e6) / 1e6;
/** Polynôme en k de degré 2 au plus, retrouvé par trois valeurs, écrit comme l'élève */
const interpole = (f) => {
  const [y1, y2, y3] = [f(1), f(2), f(3)], a = (y3 - 2 * y2 + y1) / 2, b = y2 - y1 - 3 * a, c = y1 - a - b;
  return [[a, 'k^2'], [b, 'k'], [c, '']].filter(([x]) => x).map(([x, m]) => `${x < 0 ? '-' : '+'}${Math.abs(x) === 1 && m ? '' : Math.abs(x)}${m}`).join('').replace(/^\+/, '');
};

module.exports = {
  // chaque choix est essayé pour k = 2, 3 et 4 : ses membres sont comparés à ceux de P(3), P(4) et P(5)
  'Écrire la propriété au rang suivant': (q, o) => {
    const P = o.grab(q.statement, /la propriété « \$(.*?)\$? »/)[1];
    const lire = (t, v) => {
      const m = t.replace(/^\$|\$$/g, '').match(/^(.*?)( = | \\ge |\$ est divisible par \$)(.*)$/), nom = m[1].match(/^([uS])_(?:\{(.*?)\}|(\w))( \+ 1)?$/);
      return [nom ? `${nom[1]}${val(nom[2] || nom[3], v)}${nom[4] || ''}` : rond(val(m[1], v)), rond(val(m[3], v))].join('|');
    };
    return q.options.map((c) => [2, 3, 4].every((k) => lire(c, { k }) === lire(P, { n: k + 1 })));
  },
  // on fait tomber les dominos un par un
  'Dominos : les rangs assurés': (q) => {
    const l = label(q), ok = l.match(/rangs ([\d, ]+)\./)[1].split(', ').map(Number), m = +l.match(/partir du rang (\d+)/)[1], v = Array(40).fill(false);
    for (let i = 0; i < 40; i++) v[i] = ok.includes(i) || (i - 1 >= m && v[i - 1]);
    let N = 39; while (N > 0 && v[N - 1]) N--; return N;
  },
  'Trouver un contre-exemple': (q, o) => { const [, a, b] = o.grab(q.statement, /, \$(.*?) < (.*?)\$/); let n = 0; while (val(a, { n }) < val(b, { n })) n++; return n; },
  'Reconnaître une étape de la récurrence': (q, o) => {
    const l = o.grab(q.statement, /ligne de la démonstration :\n\n([\s\S]*?)\.\n\n/)[1];
    const r = /pour tout/.test(l) ? /conclusion/ : /fixé/.test(l) ? /hypothèse/ : !/k/.test(l) ? /initialisation/ : /u_k|S_k/.test(l) ? /donnée/ : /but/;
    return q.options.map((c) => r.test(c));
  },
  'Terme à ajouter à une somme': (q, o) => { const t = o.grab(q.statement, /\\dots \+ (.*?)\$\./)[1]; return interpole((k) => val(t, { n: k + 1 })); },
  'Poser l\'hypothèse de récurrence': (q, o) => o.multi(q, (t) => !/pour tout|quel que soit|_\{k\+1\}|\^\{k\+1\}|donc/.test(t) && /[_^]\{[kn]\}/.test(t)),
  'Un motif qui grandit': (q) => { const [a, b] = [2, 3].map((n) => +label(q).match(new RegExp(`étape ${n} : \\d+ carreaux, dont (\\d+)`))[1]); return interpole((k) => a + (b - a) * (k - 1)); },
  // la fonction est balayée sur tout l'intervalle
  'Transporter un encadrement au rang suivant': (q, o) => {
    const F = o.grab(q.statement, /u_\{n\+1\} = (.*?)\$\./)[1], [, m, M] = o.grab(q.statement, /\$(-?\d+) \\le u_k \\le (-?\d+)\$/).map(Number), y = [...Array(401).keys()].map((i) => val(F, { x: m + (M - m) * i / 400 }));
    return `[${rond(Math.min(...y))};${rond(Math.max(...y))}]`;
  },
  // la négation est vraie exactement quand la phrase est fausse : on essaie toutes les situations d'un petit monde
  'Négation d\'une phrase': (q, o) => {
    const s = o.grab(q.statement, /« ([\s\S]*?) »/)[1];
    if (/ (et|ou) /.test(s)) {
      const non = (t) => /ne pleut pas|ne fait pas|impair|\\le 10|u_0 \\le|u_1 \\ge|ouverte|allumée/.test(t);
      const lire = (t) => { const [a, m, b] = t.split(/ (et|ou) /); return (A, B) => { const x = non(a) !== A, y = non(b) !== B; return m === 'et' ? x && y : x || y; }; };
      const f = lire(s), V = [[true, true], [true, false], [false, true], [false, false]];
      return q.options.map((c) => V.every(([A, B]) => lire(c)(A, B) !== f(A, B)));
    }
    const math = /entier naturel/.test(s), mondes = [];
    if (math) { const a = +o.grab(s, / (-?\d+)\$/)[1]; for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) mondes.push([a + x, a + y]); } else for (let i = 0; i < 8; i++) mondes.push([i & 1, (i >> 1) & 1, (i >> 2) & 1]);
    const lire = (t) => {
      let p = (x) => (/ n'| ne /.test(t) ? !x : !!x);
      if (math) { const [, r, b] = t.match(/_n (<|>|=|\\\w+) (-?\d+)\$/), a = +b; p = { '<': (x) => x < a, '>': (x) => x > a, '=': (x) => x === a, '\\le': (x) => x <= a, '\\ge': (x) => x >= a, '\\ne': (x) => x !== a }[r]; }
      return (w) => { const k = w.filter(p).length; return /^(Tou|Aucun|Pour tout)/.test(t) ? k === w.length : /^Exactement/.test(t) ? k === 1 : k > 0; };
    };
    const f = lire(s); return q.options.map((c) => mondes.every((w) => lire(c)(w) !== f(w)));
  },
  // on refait chaque contrôle : premier rang, hypothèse, signe du coefficient, calcul au rang k + 1
  'Juger une démonstration par récurrence': (q, o) => {
    const [, but, texte] = o.grab(q.statement, /démontrer que ([\s\S]*?)\. Voici le texte d'un élève\.\n\n([\s\S]*)\n\nQue penser/);
    const div = but.match(/\$(\d+)\^n \+ (\d+)\$ est divisible par \$(\d+)\$/), rel = but.match(/u_\{n\+1\} = (.*?)\$/);
    const r = div && (1 + +div[2]) % div[3] ? /initialisation/ : !/\bk\b/.test(texte) ? /quelques rangs/ : /pour tout entier naturel \$k\$/.test(texte) ? /tous les rangs/
      : rel && val(rel[1], { x: 1 }) < val(rel[1], { x: 0 }) ? /garde son sens/ : rel && !/u_\{k\+1\} \\le/.test(texte) ? /sans preuve/ : /correcte/;
    return q.options.map((c) => r.test(c));
  },
  // chaque propriété est essayée sur beaucoup de valeurs de u_k
  'Quelles propriétés sont héréditaires ?': (q, o) => {
    const F = o.grab(q.statement, /u_\{n\+1\} = (.*?)\$/)[1];
    return o.multi(q, (t) => { const [, s, b] = t.match(/u_n \\(le|ge) (-?\d+)/), ok = (x) => (s === 'le' ? x <= +b + 1e-9 : x >= b - 1e-9); for (let x = -60; x <= 60; x += 0.25) if (ok(x) && !ok(val(F, { x }))) return false; return true; });
  },
  // la suite est simulée avec une fonction croissante qui a les propriétés lues sur la figure
  'Encadrement lu sur un graphique': (q, o) => {
    const l = +o.grab(label(q), /au point \((\d+) ;/)[1], u = [+o.grab(q.statement, /u_0 = (\d+)\$/)[1]]; for (let i = 0; i < 12; i++) u.push(l + (u[i] - l) * 0.6);
    return q.options.map((c) => { const m = c.replace(/\$/g, '').split(' \\le '); return u.slice(0, 12).every((x, i) => { const w = m.map((t) => (t === 'u_n' ? x : t === 'u_{n+1}' ? u[i + 1] : t === 'u_1' ? u[1] : +t)); return w[0] <= w[1] && w[1] <= w[2] && w[2] <= w[3]; }); });
  },
  'Reconstituer une récurrence': (q, o) => o.ordre(q, /divise \$/.test(q.statement)
    ? [/^Au rang \$0/, /^Soit/, /^On isole/, /^On multiplie/, /^On ajoute/, /^Donc/] : /^[\s\S]*S_n = 1/.test(q.statement)
      ? [/^\$S_0 = 1/, /^Soit/, /^La somme suivante/, /^On remplace/, /^On regroupe/, /^Par récurrence/] : [/^\$u_1 =/, /^Soit/, /^On multiplie/, /^On ajoute/, /^On reconnaît/, /^Par récurrence/]),
  // simulation : déplacements joués un à un, régions par la formule d'Euler, trous comptés sur la grille
  'Compter après plusieurs étapes': (q, o) => {
    if (/disques/.test(q.statement)) { const n = +o.grab(q.statement, /pour \$(\d+)\$ disques/)[1]; let c = 0; const va = (k, a, b, t) => { if (!k) return; va(k - 1, a, t, b); c++; va(k - 1, t, b, a); }; va(n, 0, 2, 1); return c; }
    if (/cercles/.test(q.statement)) { const n = +o.grab(q.statement, /délimitent \$(\d+)\$ cercles/)[1]; let s = 0; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) s += 2; return 2 * s - s + 2; } // S sommets, 2S arêtes : F = A - S + 2
    const n = +o.grab(q.statement, /à l'étape \$(\d+)\$ \?/)[1]; let c = 0; const perce = (k) => { if (!k) return; c++; for (let i = 0; i < 8; i++) perce(k - 1); }; perce(n); return c;
  },
  'Somme des premiers termes, sans tout additionner': (q, o) => { let [, x, y] = o.grab(q.statement, /u_1 = (\d+)\$ et \$u_2 = (\d+)/).map(Number), s = 0; const n = +o.grab(q.statement, /vaut \$S_\{(\d+)\}/)[1]; for (let i = 0; i < n; i++) { s += x; [x, y] = [y, x + y]; } return s; },
  // recherche parmi tous les petits entiers, contrôlée sur six rangs
  'Formule explicite avec un terme en n': (q, o) => {
    const u = [+o.grab(q.statement, /u_0 = (-?\d+)/)[1]], F = o.grab(q.statement, /u_\{n\+1\} = (.*?)\$/)[1], b = +o.grab(q.statement, /times (\d+)\^n/)[1], r = []; for (let n = 0; n < 6; n++) u.push(val(F, { x: u[n], n }));
    for (let A = -12; A <= 12; A++) for (let B = -12; B <= 12; B++) for (let D = -12; D <= 12; D++) if (u.every((x, n) => x === A * b ** n + B * n + D)) r.push(`(${A};${B};${D})`);
    if (r.length !== 1) throw new Error('solutions : ' + r); return r[0];
  },
  'Suite définie par ses deux termes précédents': (q, o) => {
    const [, x, y] = o.grab(q.statement, /u_0 = (-?\d+)\$, \$u_1 = (-?\d+)/).map(Number), F = o.grab(q.statement, /u_\{n\+2\} = (.*?)\$/)[1].replace(/u_\{n\+1\}/, 'k').replace('u_n', 'n'), [, s, t] = o.grab(q.statement, /times (\d+)\^n .*?times \(?(-?\d+)\)?\^n/).map(Number), u = [x, y], r = [];
    for (let n = 0; n < 6; n++) u.push(val(F, { k: u[n + 1], n: u[n] }));
    for (let A = -12; A <= 12; A++) for (let B = -12; B <= 12; B++) if (u.every((z, n) => z === A * s ** n + B * t ** n)) r.push(`(${A};${B})`);
    if (r.length !== 1) throw new Error('solutions : ' + r); return r[0];
  },
  'Reste d\'une grande puissance': (q, o) => { const [, a, N, d] = o.grab(q.statement, /euclidienne de \$(\d+)\^\{(\d+)\}\$ par \$(\d+)\$/).map(Number), [, p] = o.grab(q.statement, /\^\{(\d+)n\} - 1/).map(Number); if ((a ** p - 1) % d) throw new Error('divisibilité fausse'); let r = 1; for (let i = 0; i < N; i++) r = r * a % d; return r; }
};
