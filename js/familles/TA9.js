/**
 * TA9 (Terminale, fonctions sinus et cosinus) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/TA9.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, fr, par, plus, poly, rep, exo, qcm, multi, ordre, programme } = G.atelier;
  const { C, fig, repere, L, T, cercle, point, ligne, fleche, polygone, angle } = G.atelierFigures;
  const PI = Math.PI, R3 = Math.sqrt(3), abs = Math.abs;
  const K = (c, e) => (c === 1 ? e : c === -1 ? `-${e}` : `${nb(c)}${e}`);
  const arr = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
  /** kπ : LaTeX (n / d), puis comme l'élève l'écrit */
  const piT = (n, d = 1) => { const [a, b] = rep(n, d).split('/'), u = a === '0' ? '0' : a.replace(/^(-?)1?$/, '$1') + '\\pi'; return b ? u.replace(/^(-?)(.*)$/, (_, m, v) => `${m}\\dfrac{${v}}{${b}}`) : u; };
  const piR = (n, d = 1) => { const [a, b] = rep(n, d).split('/'); return (a === '0' ? '0' : `${a === '1' ? '' : a === '-1' ? '-' : a}π`) + (b ? `/${b}` : ''); };

  // ---------------------------------------------------------------- erreurs reconnues dans les anciens types
  /** Écriture LaTeX d'un ensemble ou d'intervalles, comme l'élève la tape */
  const VAL = [['0', 0], ['\\frac{1}{2}', 0.5], ['\\frac{\\sqrt{2}}{2}', Math.SQRT1_2], ['\\frac{\\sqrt{3}}{2}', R3 / 2], ['1', 1]].flatMap(([t, v]) => (v ? [[t, v], ['-' + t, -v]] : [[t, v]]));
  /** Intervalles des anciens types : bornes en douzièmes de π, puis bornes comprises ou non */
  const IV = [['[0 ; 2\\pi[', 0, 24, 1, 0], [']-\\pi ; \\pi]', -12, 12, 0, 1], ['[0 ; \\pi]', 0, 12, 1, 1], ['\\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]', -6, 6, 1, 1], ['[-\\pi ; 0]', -12, 0, 1, 1], ['[\\pi ; 3\\pi]', 12, 36, 1, 1], ['[0 ; 2\\pi]', 0, 24, 1, 1]].map(([tex, lo, hi, lc, rc]) => ({ tex, lo, hi, dans: (k) => (lc ? k >= lo : k > lo) && (rc ? k <= hi : k < hi) }));
  const tous = (I) => Array.from({ length: I.hi - I.lo + 1 }, (_, i) => I.lo + i), resout = (f, v, I) => tous(I).filter((k) => I.dans(k) && abs(f(k * PI / 12) - v) < 1e-9);
  /** Ensemble des x de I où ok(x) est vrai, écrit comme l'élève le tape ; g s'annule aux bornes possibles */
  const zones = (ok, g, I) => {
    const B = tous(I).filter((k) => k === I.lo || k === I.hi || abs(g(k * PI / 12)) < 1e-9), inc = (k) => I.dans(k) && ok(k * PI / 12), P = [];
    B.slice(1).forEach((b, i) => { const a = B[i], z = P[P.length - 1]; if (ok((a + b) * PI / 24)) { if (z && z[1] === a && inc(a)) z[1] = b; else P.push([a, b]); } });
    return P.map(([a, b]) => `${inc(a) ? '[' : ']'}${piR(a, 12)};${piR(b, 12)}${inc(b) ? ']' : '['}`).join('∪');
  };
  const tape = (s) => s.replace(/^S = /, '').replace(/\\d?frac\{([^{}]*)\}\{(\d+)\}/g, '$1/$2').replace(/\\left|\\right|\s/g, '').replace(/\\cup/g, '∪').replace(/\\pi/g, 'π');
  const valeurs = (ks) => (ks.length === 1 ? [rep(ks[0], 12), piR(ks[0], 12)] : [`(${ks.map((k) => rep(k, 12)).join(';')})`, `(${ks.map((k) => piR(k, 12)).join(';')})`]);
  const lireSet = (s) => { const m = s.match(/\\\{(.*?)\\right/); return m ? m[1].split(' ; ').map((t) => { const v = t.match(/^(-?)(?:\\d?frac\{(\d*)\\pi\}\{(\d+)\}|(\d*)\\pi|0)$/); return v && /pi/.test(t) ? (v[1] ? -12 : 12) * (v[2] || v[4] || 1) / (v[3] || 1) : 0; }) : []; };
  const M_AXE = { cos: 'Le cosinus se lit sur l\'axe horizontal du cercle : c\'est une abscisse. Tu as cherché les points d\'après leur ordonnée.', sin: 'Le sinus se lit sur l\'axe vertical du cercle : c\'est une ordonnée. Tu as cherché les points d\'après leur abscisse.' };

  function equation(q) {
    const [, tex, eq, fn] = q.statement.match(/(?:I = |dans \$)([^$]*)\$ (?:l'équation|de l'équation) \$([^$]*\\(cos|sin)\(x\)[^$]*)\$/) || [];
    const I = IV.find((i) => i.tex === tex); if (!I) return [];
    // chaque membre est lu sous la forme a × cos(x) + b (ou sin) : l'équation devient A cos(x) = B
    const membre = (m) => {
      let a = 0, b = 0; const d = /frac/.test(m) ? 2 : 1;
      for (const [u, s, n, z, x] of m.replace(/\\frac\{(.*?)\}\{2\}/, '$1').replace(/\s/g, '').matchAll(/([+-]?)(\d*)(?:\\sqrt\{(\d)\})?(\\(?:cos|sin)\(x\))?/g)) if (u) { const c = (s === '-' ? -1 : 1) * (n || 1) * Math.sqrt(z || 1); if (x) a += c; else b += c / d; }
      return [a, b];
    };
    const [[a1, b1], [a2, b2]] = eq.split('=').map(membre), A = a1 - a2, B = b2 - b1, w = B / A, hors = abs(w) > 1.001;
    const f = Math[fn], g = Math[fn === 'cos' ? 'sin' : 'cos'], sol = (h, u, J = I) => resout(h, u, J), bon = sol(f, w), dedans = I.dans, ok = (h, u, k) => abs(h(k * PI / 12) - u) < 1e-9;
    const dire = (l) => {
      if (hors) return `Calcule d'abord la valeur que doit prendre $\\${fn}(x)$. Remplace ensuite $x$ par ta réponse dans l'équation : l'égalité est-elle vraie ?`;
      if (!l.length) return abs(B) > 1.001 && abs(B - w) > 1e-9 ? `Un nombre multiplie $\\${fn}(x)$ dans l'équation. As-tu divisé les deux membres par ce nombre avant de chercher les points du cercle ?` : `La valeur cherchée est entre $-1$ et $1$ : des points du cercle conviennent. As-tu cherché, en ajoutant ou en retirant $2\\pi$, ceux qui tombent dans $I$ ?`;
      if (l.some((k) => !dedans(k))) return `Relis l'intervalle, puis replace chacune de tes valeurs : est-elle bien entre les deux bornes ? Ajouter ou retirer $2\\pi$ donne le même point du cercle.`;
      if (l.every((k) => ok(f, w, k))) return 'Le cercle a souvent deux points qui conviennent, et un intervalle peut contenir plusieurs tours. As-tu parcouru tout l\'intervalle, d\'une borne à l\'autre ?';
      if (w && l.every((k) => ok(f, -w, k))) return `Ces réels donnent la valeur opposée. Regarde le signe du nombre : ${fn === 'cos' ? 'à droite ou à gauche de l\'axe vertical ?' : 'au-dessus ou au-dessous de l\'axe horizontal ?'}`;
      if (l.every((k) => ok(g, w, k))) return M_AXE[fn];
      return fn === 'cos' ? 'Calcule le cosinus de chacune de tes valeurs. Deux points de même cosinus sont symétriques par rapport à l\'axe des abscisses : $\\alpha$ et $-\\alpha$.' : 'Calcule le sinus de chacune de tes valeurs. Deux points de même sinus sont symétriques par rapport à l\'axe des ordonnées : $\\alpha$ et $\\pi - \\alpha$.';
    };
    if (q.options) return q.options.filter((_, i) => i !== q.correctIndex).map((c) => ({ a: c, m: dire(lireSet(c)) }));
    const a = bon[0] || 0, S = [sol(g, w), sol(f, -w), bon.slice(0, 1), bon.slice(1), sol(f, w, IV[0]), sol(f, w, IV[1]), [-a, a].sort((x, y) => x - y), [a, 12 - a].sort((x, y) => x - y)];
    if (hors) return [{ a: [[0], [12], [6], [18], [0, 12], [6, 18], ...[0.5, Math.SQRT1_2, R3 / 2].flatMap((u) => [sol(f, u), sol(f, -u)])].flatMap(valeurs), m: dire([]) }];
    const vus = new Set([String(bon)]), brut = abs(B - w) < 1e-9 ? [] : sol(f, B), nonDiv = brut.length ? [{ a: valeurs(brut), m: `Un nombre multiplie $\\${fn}(x)$ dans l'équation. As-tu divisé les deux membres par ce nombre avant de chercher les points du cercle ?` }] : [];
    if (nonDiv.length) vus.add(String(brut));
    return nonDiv.concat(S.filter((l) => l.length && l[0] !== l[1] && !vus.has(String(l)) && vus.add(String(l))).map((l) => ({ a: valeurs(l), m: dire(l) }))).concat(bon.length ? [{ a: 'aucune', m: dire([]) }] : []);
  }

  function inequation(q) {
    const s = q.statement, der = /f'\(x\)/.test(s), I = IV.find((i) => i.tex === (s.match(/I = ([^$]*)\$/) || s.match(/dans \$([^$]*)\$ de l'inéquation/) || [])[1]);
    let f, v, op = '\\ge', C1, l;
    if (der) { // f(x) = c x ± 2 sin x ou ± 2 cos x : f'(x) >= 0
      const m = s.match(/f\(x\) = (\\sqrt\{\d\})?x ([+-]) 2\\(sin|cos)/); if (!m || !I) return [];
      const c = m[1] ? Math.sqrt(+m[1][6]) : 1, e = m[2] === '+' ? 2 : -2, h = m[3] === 'sin' ? Math.cos : Math.sin, r = m[3] === 'sin' ? e : -e;
      const E = (u, w) => zones((x) => c + u * w(x) >= -1e-12, (x) => c + u * w(x), I), N = zones((x) => c + r * h(x) <= 1e-12, (x) => c + r * h(x), I);
      l = [[N, 'Sur ces intervalles, la dérivée est négative. Remplace $x$ par $0$ ou par une valeur simple dans $f\'(x)$ pour contrôler son signe.'],
        [E(-r, h), m[3] === 'cos' ? 'Vérifie le signe de la dérivée : celle de $\\cos$ est $-\\sin$, avec un signe moins.' : 'Vérifie le signe de la dérivée : celle de $\\sin$ est $\\cos$, sans signe moins.'],
        [E(r, m[3] === 'sin' ? Math.sin : Math.cos), 'As-tu bien dérivé ? Sinus et cosinus s\'échangent quand on dérive.'], [E(-r, m[3] === 'sin' ? Math.sin : Math.cos), 'As-tu bien dérivé ? Sinus et cosinus s\'échangent quand on dérive.']];
    } else {
      const m = s.match(/\\(cos|sin)\(x\) (\\ge|\\le|>|<) ([^$]*)\$/), w = m && VAL.find((x) => x[0] === m[3]); if (!w || !I) return [];
      f = Math[m[1]]; [, , op] = m; [, v] = w; C1 = { '\\ge': (x, y) => x >= y - 1e-12, '\\le': (x, y) => x <= y + 1e-12, '>': (x, y) => x > y + 1e-12, '<': (x, y) => x < y - 1e-12 };
      const S = (h, u, o, J = I) => zones((x) => C1[o](h(x), u), (x) => h(x) - u, J), g = m[1] === 'cos' ? Math.sin : Math.cos, sup = /ge|>/.test(op), bord = { '\\ge': '>', '\\le': '<', '>': '\\ge', '<': '\\le' }, ici = I.lo === 0;
      const sens = `Prends une valeur dans ton ensemble et calcule son ${m[1] === 'cos' ? 'cosinus' : 'sinus'} : est-il plus ${sup ? 'grand' : 'petit'} que le nombre donné ?`;
      l = [[S(f, v, op.length > 1 ? (sup ? '<' : '>') : sup ? '\\le' : '\\ge'), sens], [S(f, v, op.length > 1 ? (sup ? '\\le' : '\\ge') : sup ? '<' : '>'), sens],
        [S(f, v, bord[op]), 'Relis le symbole de l\'inégalité : les réels où il y a égalité sont-ils solutions ? Cela décide du sens des crochets.'],
        [S(f, -v, op), 'Vérifie le signe du nombre donné, puis replace la droite sur le cercle avant de choisir l\'arc.'], [S(g, v, op), M_AXE[m[1]]],
        [S(f, v, op, IV[ici ? 1 : 0]), 'Relis l\'intervalle de l\'énoncé : toutes tes bornes doivent être dedans. Ajouter ou retirer $2\\pi$ donne le même point du cercle.']];
      if (sup && v === 0.5 && m[1] === 'sin') l.push(['[π/6;π]', 'Près de $\\pi$, que vaut le sinus ? Suis le point sur le cercle : il finit par redescendre.']);
    }
    const juste = q.options && q.options[q.correctIndex];
    if (q.options) return q.options.filter((c) => c !== juste).map((c) => { const t = l.find(([e]) => e === tape(c.replace(/\$/g, ''))); return t && { a: c, m: t[1] }; }).filter(Boolean);
    const Z = String(q.answer).split('∪'), vus = new Set([q.answer]);
    if (Z.length > 1) Z.forEach((z) => l.push([z, 'Suis le point sur le cercle, d\'une borne de $I$ à l\'autre : combien de fois entre-t-il dans la zone cherchée ?']));
    return l.filter(([e]) => e && !vus.has(e) && vus.add(e)).map(([a, m]) => ({ a, m }));
  }

  /** Dérivée de k sin(ax + b) ou k cos(ax + b) : message d'après le coefficient et la fonction donnés par l'élève */
  function derivee(q) {
    const m = q.statement.match(/f\(x\) = (-?\d*)\\(sin|cos)\((-?\d*)x([^)]*)\)/); if (!m) return [];
    const co = (t) => (t === '' ? 1 : t === '-' ? -1 : +t), k = co(m[1]), a = co(m[3]), S = m[2] === 'sin', d = S ? k * a : -k * a, autre = S ? 'cos' : 'sin';
    const garde = `Quand on dérive, sinus et cosinus s'échangent : la dérivée de $\\${m[2]}$ ne contient plus $\\${m[2]}$.`, facteur = 'Il faut aussi multiplier par la dérivée de l\'intérieur, le coefficient de $x$ dans la parenthèse.';
    const signe = 'Refais le signe : la dérivée de $\\cos$ est $-\\sin$, celle de $\\sin$ est $\\cos$. Tiens compte aussi du signe de chaque coefficient.';
    if (q.options) return q.options.filter((_, i) => i !== q.correctIndex).map((c) => {
      const o = c.match(/= (-?\d*)\\(sin|cos)\((-?\d*)x([^)]*)\)/); if (!o) return null;
      return { a: c, m: o[2] !== autre ? garde : o[4] !== m[4] ? 'L\'intérieur de la parenthèse ne change pas quand on dérive une composée : on le recopie en entier.' : abs(co(o[1])) !== abs(d) ? facteur : signe };
    }).filter(Boolean);
    const cp = (u) => (S ? `(0;${u})` : `(${u};0)`), non = (u) => (S ? `(${u};0)` : `(0;${u})`);
    return [{ a: cp(-d), m: signe }, { a: [cp(k), cp(-k)].filter((t) => t !== cp(d) && t !== cp(-d)), m: facteur }, { a: [non(d), non(-d), non(k), non(-k)].filter((t, i, l) => l.indexOf(t) === i), m: `${garde} Relis aussi l'ordre de saisie : d'abord le coefficient de $\\sin$, puis celui de $\\cos$.` }].filter((x) => x.a.length);
  }

  function produit(q) {
    const m = q.statement.match(/f\(x\) = \(?(-?\d*)x(?: ([+-]) (\d+))?\)?\\(sin|cos)\(x\)/); if (!m) return [];
    const a = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], b = m[3] ? (m[2] === '-' ? -m[3] : +m[3]) : 0, S = m[4] === 'sin';
    const t = ['La dérivée d\'un produit n\'est pas le produit des dérivées : $(uv)\' = u\'v + uv\'$, une somme de deux termes.', 'La formule $(uv)\' = u\'v + uv\'$ a deux termes. As-tu dérivé aussi le premier facteur ?', 'Refais le signe du second terme : la dérivée de $\\cos$ est $-\\sin$, celle de $\\sin$ est $\\cos$.', 'Dans $u\'v + uv\'$, chaque terme ne contient qu\'une seule dérivée. Relis quelle fonction va avec $u\'$, et laquelle va avec $u$.'];
    if (q.options) return q.options.filter((_, i) => i !== q.correctIndex).map((c) => { const o = c.match(/= (.*?)\\(sin|cos)\(x\)(.*)/); return o && { a: c, m: !/sin|cos/.test(o[3]) ? t[/x/.test(o[1]) ? 1 : 0] : t[o[2] === m[4] ? 2 : 3] }; }).filter(Boolean);
    const z = (...l) => `(${l.map((x) => (x === 0 ? 0 : x)).join(';')})`;
    return S ? [{ a: z(0, 0, 0, a), m: t[0] }, { a: z(0, 0, a, b), m: t[1] }, { a: z(0, a, -a, -b), m: t[2] }, { a: [z(a, b, 0, a)], m: t[3] }, { a: z(a, b, a, 0), m: 'Relis l\'ordre de saisie : dans chaque parenthèse, d\'abord le coefficient de $x$, puis le terme constant.' }]
      : [{ a: z(0, -a, 0, 0), m: t[0] }, { a: z(-a, -b, 0, 0), m: t[1] }, { a: z(a, b, 0, a), m: t[2] }, { a: [z(0, -a, a, b)], m: t[3] }];
  }

  const nomParite = (c) => (/la fois/.test(c) ? 0 : /ni paire/.test(c) ? 1 : /impaire/.test(c) ? 2 : 3);
  const M_PAR = ['Seule la fonction nulle est à la fois paire et impaire. Compare $f(-x)$ à $f(x)$, puis à $-f(x)$, sur un exemple.', 'Pour écarter les deux cas, il faut un exemple où $f(-x)$ n\'est égal ni à $f(x)$ ni à $-f(x)$. En as-tu trouvé un ?',
    'Pour une fonction impaire, $f(-x)$ et $f(x)$ sont toujours opposés. Prends deux abscisses opposées et compare les deux valeurs.', 'Pour une fonction paire, $f(-x)$ et $f(x)$ sont toujours égaux. Prends deux abscisses opposées et compare les deux valeurs.'];

  /** Une réponse ne garde que son premier message */
  const uniques = (l, bon) => { const vus = new Set([bon]); return l.map(({ a, m }) => ({ a: [].concat(a).filter((t) => !vus.has(t) && vus.add(t)), m })).filter((x) => x.a.length); };

  function fautes(q, o) {
    const s = q.statement, t = q.title, faux = (g) => q.options.filter((_, i) => i !== q.correctIndex).map((c) => ({ a: c, m: g(c) })).filter((x) => x.m);
    if (/^Dérivée de /.test(t)) return derivee(q);
    if (/^Dérivée d'un produit/.test(t)) return produit(q);
    if (/^Équation \$/.test(t)) return equation(q);
    if (/^Inéquation|^Signe de la dérivée/.test(t)) return inequation(q);
    if (/^Parité (conj|et fonc)/.test(t)) return faux((c) => M_PAR[nomParite(c)]);
    if (/^Période d'une fonction/.test(t)) {
      const a = Math.abs(s.match(/(?:sin|cos)\((-?\d+)x/)[1]);
      const l = [[2, 1, `$2\\pi$ est la période de $\\sin(x)$ et de $\\cos(x)$. Ici, le coefficient de $x$ est $${a}$ : le motif se répète plus souvent.`], [a, 1, `$${a}$ est le coefficient de $x$, pas la période. On cherche $T$ tel que $${a}T$ soit égal à $2\\pi$.`], [2 * a, 1, `Tu as multiplié $2\\pi$ par $${a}$. Quand $x$ est multiplié par $${a}$, la vague va plus vite : sa période est plus courte.`],
        [1, a, `Au bout de ce temps, la parenthèse n'a augmenté que de $\\pi$, un demi-tour. Il faut un tour complet.`], [4, a, 'Après cette durée, le motif s\'est bien répété, mais plusieurs fois. On demande la **plus petite** période.'], [a, 2, `Tu as inversé la fraction : on résout $${a}T = 2\\pi$, donc on divise $2\\pi$ par le coefficient de $x$.`]];
      return q.options ? faux((c) => (l.find(([n, d]) => tape(c.replace(/\$|T = /g, '')) === piR(n, d)) || [])[2]) : l.map(([n, d, m]) => ({ a: [rep(n, d), piR(n, d)], m }));
    }
    if (/^Nombre de solutions de/.test(t)) {
      const m = s.match(/Courbe de la fonction (\w+) sur \[(\S+) ; (\S+)\][^=]*= (\S+)\./); if (!m) return [];
      const lu = (x) => { const v = x.replace('−', '-').match(/^(-?)(\d*)(π?)(?:\/(\d+))?$/); return v && v[3] ? (v[1] ? -1 : 1) * (v[2] || 1) / (v[4] || 1) * PI : 0; };
      const f = m[1] === 'sinus' ? Math.sin : Math.cos, k = parseFloat(m[4].replace(',', '.').replace('−', '-')), [u, w] = [lu(m[2]), lu(m[3])];
      const compte = (v) => { let n = 0; for (let i = 0; i <= 2000; i++) { const x = u + (w - u) * i / 2000; if (abs(f(x) - v) < 1e-9 || (i && (f(x - (w - u) / 2000) - v) * (f(x) - v) < 0 && abs(f(x - (w - u) / 2000) - v) > 1e-9)) n++; } return n; };
      if (abs(k) > 1) return [{ a: ['1', '2', '3', '4', '5'], m: 'Suis la droite en pointillés d\'un bout à l\'autre. Compare sa hauteur aux valeurs extrêmes de la courbe.' }];
      return [{ a: String(compte(0)), m: 'C\'est le nombre de points où la courbe rencontre l\'axe des abscisses. On compte les rencontres avec la droite en pointillés.' }, { a: String(compte(-k)), m: 'Regarde bien la hauteur de la droite en pointillés : est-elle au-dessus ou au-dessous de l\'axe des abscisses ?' }, { a: '2', m: 'Deux solutions, c\'est ce qu\'on trouve sur **une** période, de longueur $2\\pi$. Quelle est la longueur de $I$ ?' }, { a: '1', m: 'Sur le cercle, deux points ont en général le même sinus ou le même cosinus. Suis la droite en pointillés jusqu\'au bout.' }].filter((x) => x.a !== q.answer);
    }
    if (/^Zéros d'une fonction/.test(t)) {
      const P = [...(s.match(/passant par les points (.*?)\. Repère/) || ['', ''])[1].matchAll(/\((\S+) ; (\S+)\)/g)].map((m) => { const v = m[1].replace('−', '-').match(/^(-?)(\d*)(π?)(?:\/(\d+))?$/); return [v && v[3] ? (v[1] ? -12 : 12) * (v[2] || 1) / (v[4] || 1) : 0, parseFloat(m[2].replace(',', '.').replace('−', '-'))]; });
      const max = Math.max(...P.map((p) => abs(p[1]))), sol = P.filter((p) => p[1] === 0).map((p) => p[0]), ext = P.filter((p) => abs(p[1]) === max).map((p) => p[0]), bouts = [P[0], P[P.length - 1]].map((p) => p && p[0]);
      const dire = (l) => (l.some((k) => ext.includes(k)) ? 'À certaines de ces abscisses, la courbe est à un sommet ou à un creux. On cherche les points situés **sur** l\'axe des abscisses.' : l.every((k) => sol.includes(k)) ? 'Parcours tout l\'axe, des valeurs négatives jusqu\'aux deux extrémités de l\'intervalle, qui en font partie.' : 'Lis les graduations : une graduation vaut $\\dfrac{\\pi}{2}$. Vérifie qu\'à chacune de tes abscisses la courbe est sur l\'axe.');
      if (q.options) return faux((c) => dire(lireSet(c)));
      return [sol.filter((k) => !bouts.includes(k)), sol.filter((k) => k > 0), sol.filter((k) => k >= 0), ext].filter((l) => l.length && String(l) !== String(sol)).map((l) => ({ a: valeurs(l), m: dire(l) }));
    }
    if (/^Dérivée d'une composée/.test(t)) {
      const inter = 'La fonction du dehors se dérive aussi, mais son intérieur ne change pas. Relis la formule rappelée dans l\'indice.', num = 'Au numérateur, on attend la dérivée de l\'intérieur $u$. La dérivée d\'une constante est $0$, et sinus et cosinus s\'échangent.';
      if (q.options) { const bon = q.options[q.correctIndex]; return faux((c) => (/ln/.test(s) ? (/\^2/.test(c) ? 'Le carré au dénominateur vient de la dérivée de $\\dfrac{1}{u}$. Pour $\\ln(u)$, la formule est $\\dfrac{u\'}{u}$.' : /\{\\sin/.test(c) ? 'La dérivée de $\\cos$ est $-\\sin$ : as-tu gardé le signe moins ?' : num)
        : /sqrt/.test(s) ? (!/\{2\\sqrt/.test(c) ? 'La dérivée de $\\sqrt{u}$ est $\\dfrac{u\'}{2\\sqrt{u}}$ : relis le dénominateur.' : /= -/.test(c) ? 'La dérivée de $\\sin$ est $\\cos$, sans signe moins.' : num)
          : /e\^/.test(s) ? (!/\}\}?e|\)e/.test(c) || c.split('e^')[1] !== bon.split('e^')[1] ? 'L\'exposant ne change pas quand on dérive $e^u$ : on le recopie, et on multiplie par $u\'$.' : /\\sin\(x\)e/.test(c) ? 'Devant l\'exponentielle, on attend $u\'$ : sinus et cosinus s\'échangent quand on dérive.' : 'Devant l\'exponentielle, on attend $u\'$, avec son coefficient et son signe. Dérive l\'exposant seul.')
            : /\\cos\(/.test(c) ? 'La dérivée de $\\cos(u)$ contient $\\sin(u)$, et non $\\cos(u)$.' : 'On multiplie par $u\'$, la dérivée de $x^2$ avec son coefficient, et la dérivée de $\\cos$ est $-\\sin$.')); }
      if (/ln/.test(s)) return [{ a: '1', m: 'La dérivée de $\\cos$ est $-\\sin$ : as-tu gardé le signe moins ?' }];
      if (/sqrt/.test(s)) return [{ a: ['1', '2'], m: 'La dérivée de $\\sqrt{u}$ est $\\dfrac{u\'}{2\\sqrt{u}}$ : relis le dénominateur.' }, { a: ['-1/2', '-1'], m: 'La dérivée de $\\sin$ est $\\cos$, sans signe moins.' }];
      const v = s.match(/(?:e\^\{|\\cos\()(-?\d*)/)[1], k = v === '' ? 1 : v === '-' ? -1 : +v;
      return /e\^/.test(s) ? [{ a: String(-k), m: 'Refais le signe : la dérivée de $\\sin$ est $\\cos$, sans signe moins.' }, { a: '1', m: 'Devant l\'exponentielle, on attend la dérivée de tout l\'exposant, avec son coefficient.' }] : [{ a: String(2 * k), m: 'Refais le signe : la dérivée de $\\cos$ est $-\\sin$.' }, { a: [String(-k), String(k)], m: 'La dérivée de $x^2$ est $2x$ : as-tu compté ce $2$ ?' }, { a: ['-2', '2'], m: 'L\'intérieur a un coefficient devant $x^2$ : il reste quand on dérive.' }];
    }
    if (/^Pour aller plus loin : limite/.test(t)) {
      const m = [...s.matchAll(/\\sin\((-?\d*)x\)\}\{(\d*)x/g)].pop(); if (!m) return []; const a = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], b = +(m[2] || 1);
      const l = [[0, 1, 'Le numérateur tend vers $0$, mais le dénominateur aussi : c\'est une forme indéterminée, on ne peut pas conclure ainsi.'], [b, a, 'Tu as inversé la fraction. Fais apparaître au dénominateur la même expression que dans le sinus.'], [1, 1, 'La limite $1$ est celle de $\\dfrac{\\sin(X)}{X}$, avec la **même** expression en haut et en bas. Est-ce le cas ici ?'], [-a, b, 'Vérifie le signe du coefficient de $x$ dans le sinus.'],
        [a, 1, 'Tu as tenu compte du coefficient qui est dans le sinus. Et celui du dénominateur ?'], [1, b, 'Tu as tenu compte du coefficient du dénominateur. Et celui qui est dans le sinus ?'], [a * b, 1, 'Tu as multiplié les deux coefficients. L\'un est au numérateur, l\'autre au dénominateur.']];
      return q.options ? faux((c) => (l.find(([n, d]) => rep(n, d) === tape(c.replace(/\$|\\ell = /g, ''))) || [])[2]) : l.map(([n, d, m2]) => ({ a: rep(n, d), m: m2 }));
    }
    if (/^Nombre de solutions d'une/.test(t)) {
      const k = +s.match(/\((\d)x\)/)[1], ext = /= -?1\$/.test(s);
      const l = [[ext ? 1 : 2, `C'est le nombre de solutions sur un seul tour. Ici, quand $x$ parcourt l'intervalle, $${k}x$ parcourt plusieurs tours.`], [ext ? 2 * k : k, ext ? 'La valeur est extrême : combien de points du cercle conviennent sur un tour ?' : 'As-tu compté tous les points du cercle qui conviennent sur chaque tour ?'], [2 * k + 1, 'La borne $2\\pi$ est exclue de l\'intervalle : ne compte pas deux fois le même point du cercle.'], [k + 1, 'La borne $2\\pi$ est exclue de l\'intervalle : ne compte pas deux fois le même point du cercle.'], [2, `Quand $x$ parcourt l'intervalle, $${k}x$ parcourt $${k}$ tours. Compte les solutions tour par tour.`], [4, 'Compte les points du cercle qui conviennent sur un tour, puis le nombre de tours.'], [2 * k + 2, 'Compte les points du cercle qui conviennent sur un tour, puis le nombre de tours.']];
      return q.options ? faux((c) => (l.find(([n]) => c === `$${n}$` || c === String(n)) || [])[1]) : l.slice(0, 4).map(([n, m]) => ({ a: String(n), m }));
    }
    if (/^Reconnaître une fonction trig/.test(t)) {
      const lit = (c) => { const m = c.match(/= (-?\d*)\\(sin|cos)\((\d*)x/); return [m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], m[2], +(m[3] || 1)]; }, b = lit(q.options[q.correctIndex]);
      return faux((c) => { const x = lit(c); return x[1] !== b[1] ? `Calcule la valeur en $0$ de cette expression : est-ce l'ordonnée du point de la courbe d'abscisse $0$ ?` : x[2] !== b[2] ? 'Quelle est la période de cette expression ? Compare-la à la distance entre deux sommets voisins de la courbe.' : abs(x[0]) !== abs(b[0]) ? 'Quelle est la plus grande valeur de cette expression ? Compare-la à la hauteur des sommets de la courbe.' : 'Juste après $0$, cette expression augmente-t-elle ou diminue-t-elle ? Compare avec la courbe.'; });
    }
    if (/dériver sinus et cosinus$/.test(t)) {
      const m = s.match(/f\(x\) = (\d+)\\(cos|sin)\((\d+)x(?: \+ (\d+))?/); if (!m) return [];
      const k = +m[1], a = +m[3];
      const som = s.match(/f\(x\) = (\d+)\\cos\((\d+)x\) \+ (\d+)\\sin\((\d+)x\)/);
      if (som) {
        const [m1, p, n, z] = som.slice(1).map(Number), al = /vaut \$\\alpha\$/.test(s), c = al ? m1 : n, d = al ? p : z;
        if (/^Trouver/.test(t)) return [{ a: ['1', '2', '3', '4'], m: 'Refais toi-même les deux dérivées, puis leur somme, puis le calcul en $0$. Compare ensuite avec chaque ligne.' }];
        return [{ a: String(al ? c * d : -c * d), m: 'Refais le signe : la dérivée de $\\cos$ est $-\\sin$, celle de $\\sin$ est $\\cos$.' }, { a: [String(c), String(-c)], m: 'Il faut aussi multiplier par la dérivée de l\'intérieur de la parenthèse.' }, { a: [String(c + d), String(-c - d)], m: 'Le coefficient et la dérivée de l\'intérieur se multiplient. Tu les as additionnés.' }, { a: String(al ? n * z : -m1 * p), m: 'C\'est le coefficient qui vient de l\'autre terme de la somme. Relis ce que la question demande.' }, { a: String(n * z - m1 * p), m: 'As-tu réuni les deux termes en un seul ? Regarde ce que valent le sinus et le cosinus en $0$.' }];
      }
      if (/^Trouver/.test(t)) return [{ a: ['1', '2', '3'], m: 'Refais chaque ligne à partir de la précédente : la dérivée de $u$, puis le signe, puis le facteur, puis le produit.' }];
      return [{ a: String(m[2] === 'cos' ? k * a : -k * a), m: 'Refais le signe : la dérivée de $\\cos$ est $-\\sin$, celle de $\\sin$ est $\\cos$.' }, { a: [String(-k), String(k)], m: 'Il faut aussi multiplier par $u\'(x)$, la dérivée de l\'intérieur.' }, { a: [String(k + a), String(-k - a)], m: 'Le coefficient et $u\'(x)$ se multiplient. Tu les as additionnés.' }].concat(m[4] ? [{ a: String((m[2] === 'cos' ? -k : k) * (a + +m[4])), m: 'La dérivée d\'une constante est $0$ : refais le calcul de $u\'(x)$ avant de multiplier.' }] : []);
    }
    return [];
  }

  Object.assign(G, {
    fautes_TA9(q, o) { return uniques(fautes(q, o), q.options ? '' : String(q.answer)); },

    // -------------------------------------------------------------- nouveaux types
    familles_TA9() {
      return {
        1: [
          () => { // sens de variation lu sur le cercle
            const d = pick([1, -1]), t = cherche(() => rnd(20, 340), (u) => u % 90 >= 25 && u % 90 <= 65) * PI / 180, P = (u, R = 78) => [110 + R * Math.cos(u), 105 - R * Math.sin(u)];
            const x = -Math.sin(t) * d > 0, y = Math.cos(t) * d > 0, dit = (a, b) => `$\\cos(x)$ ${a ? 'augmente' : 'diminue'} et $\\sin(x)$ ${b ? 'augmente' : 'diminue'}`;
            const m = (a, b) => `Avec ce choix, $M$ partirait vers la ${a ? 'droite' : 'gauche'} et vers le ${b ? 'haut' : 'bas'}. Suis la flèche un court instant : est-ce ce que tu vois ?`;
            const M = P(t), N = P(t, 98), arc = Array.from({ length: 15 }, (_, i) => P(t + d * (0.1 + 0.035 * i), 78));
            const ou = `${Math.sin(t) > 0 ? 'en haut' : 'en bas'} à ${Math.cos(t) > 0 ? 'droite' : 'gauche'}`;
            return qcm({
              title: 'Sens de variation lu sur le cercle', skill: 'Relier le mouvement d\'un point du cercle aux variations de cosinus et de sinus',
              statement: `Le point $M$ du cercle trigonométrique est associé au réel $x$. Quand $x$ ${d > 0 ? 'augmente' : 'diminue'} un peu, $M$ avance dans le sens de la flèche.${fig(`Cercle trigonométrique. Le point M est ${ou}. Une flèche part de M et suit le cercle dans le sens ${d > 0 ? 'direct, inverse des aiguilles d\'une montre' : 'des aiguilles d\'une montre'}.`,
                fleche([8, 105], [214, 105], { c: C.gris, w: 1.3 }) + fleche([110, 206], [110, 6], { c: C.gris, w: 1.3 }) + cercle(110, 105, 78, { w: 1.7 }) + ligne(arc, { c: C.orange, w: 4 }) + fleche(P(t + d * 0.56), P(t + d * 0.72), { c: C.orange, w: 4 }) + point(M, C.bleu) + T(N[0], N[1] + 5, 'M', { g: 700, c: C.bleu, h: 1 }) + T(101, 121, 'O', { g: 700 }))}Comment varient alors $\\cos(x)$ et $\\sin(x)$ ?`,
              bon: dit(x, y), faux: [[!x, y], [x, !y], [!x, !y]].map(([a, b]) => [dit(a, b), m(a, b)]),
              hint1: 'Le cosinus est l\'abscisse de $M$, le sinus est son ordonnée.', hint2: 'Au départ de la flèche, $M$ va-t-il vers la droite ou vers la gauche ? Vers le haut ou vers le bas ?',
              solution: `Le point $M$ part vers la ${x ? 'droite' : 'gauche'} : son abscisse $\\cos(x)$ ${x ? 'augmente' : 'diminue'}.\n\nIl part vers le ${y ? 'haut' : 'bas'} : son ordonnée $\\sin(x)$ ${y ? 'augmente' : 'diminue'}.`
            });
          },
          () => { // maximum ou minimum par encadrement
            const [c, k, a, b, max] = cherche(() => [rnd(-9, 9, [0]), rnd(-8, 8, [-1, 0, 1]), rnd(1, 5), rnd(-4, 4), pick([1, 0])], ([u, v, w, z, m]) => { const e = m ? u + abs(v) : u - abs(v); return ![u, v, w, z, 0, abs(v)].includes(e) && abs(u) !== abs(v) && abs(u) !== 2 * abs(v) && !(u === 7 && v === -2); });
            const fn = pick(['cos', 'sin']), e = max ? c + abs(k) : c - abs(k), u = `\\${fn}(${poly([a, b])})`, mot = max ? 'maximum' : 'minimum', nom = fn === 'cos' ? 'cosinus' : 'sinus';
            return exo({
              title: 'Maximum ou minimum sans dériver', skill: 'Encadrer une fonction trigonométrique',
              statement: `Soit $f(x) = ${c} ${plus(k)}${u}$, définie sur $\\mathbb{R}$. Quel est le ${mot} de $f$ ?`, answer: String(e),
              hint1: `Entre quels nombres un ${nom} est-il toujours compris ?`, hint2: `Multiplie l'encadrement $-1 \\le ${u} \\le 1$ par $${k}$, puis ajoute $${c}$. ${k < 0 ? 'Multiplier par un nombre négatif change le sens des inégalités.' : ''}`,
              solution: `Pour tout $x$, $-1 \\le ${u} \\le 1$.\n\nOn multiplie par $${k}$ :\n$$${-abs(k)} \\le ${k}${u} \\le ${abs(k)}$$\nEn ajoutant $${c}$ : $${c - abs(k)} \\le f(x) \\le ${c + abs(k)}$.\n\nCes valeurs sont atteintes, car le ${nom} prend les valeurs $-1$ et $1$. Le ${mot} de $f$ est donc $${e}$.`,
              fautes: [{ a: String(max ? c - abs(k) : c + abs(k)), m: k < 0 ? `Regarde le signe de $${k}$ : multiplier par un nombre négatif échange la plus grande et la plus petite valeur.` : `Relis la question : on demande le ${mot}. Quelle valeur du ${nom} rend $f(x)$ le plus ${max ? 'grand' : 'petit'} possible ?` },
                { a: String(c), m: `C'est la valeur de $f(x)$ quand le ${nom} est nul. Il prend aussi des valeurs plus grandes et plus petites.` }, { a: [String(max ? abs(k) : -abs(k))], m: `C'est l'extremum de $${k}${u}$ seul : pense au nombre ajouté.` },
                ...(a > 1 ? [{ a: String(max ? c + abs(k * a) : c - abs(k * a)), m: `Le coefficient $${a}$ est **dans** le ${nom} : il change la période, pas les valeurs extrêmes.` }] : [])]
            });
          },
          () => { // coefficient à partir de la période
            const reel = pick([0, 1]);
            if (reel) {
              const [quoi, u, Ts] = pick([['Un pendule oscille avec une période de', 's', [3, 4, 5]], ['Dans un port, la marée se répète toutes les', 'h', [12]], ['Une grande roue fait un tour complet en', 'min', [8, 10, 15, 18, 20]], ['Au repos, une respiration complète dure', 's', [3, 4, 5]], ['Une bouée monte et redescend avec une période de', 's', [5, 6, 7, 9]]]), Tn = pick(Ts);
              return exo({
                title: 'Coefficient retrouvé à partir de la période', skill: 'Relier la période et le coefficient de la variable',
                statement: `${quoi} $${Tn}$ ${u}. On modélise ce phénomène par une fonction de la forme $f(t) = m + A\\cos(at)$ où $a > 0$, avec $t$ en ${{ s: 'secondes', h: 'heures', min: 'minutes' }[u]}. Quelle est la valeur exacte de $a$ ?\n\n*Écrire $a$ avec $\\pi$, par exemple 3π/7.*`, answer: piR(2, Tn),
                hint1: 'Quand $t$ augmente d\'une période, de combien $at$ doit-il augmenter ?', hint2: `Résous $a \\times ${Tn} = 2\\pi$.`,
                solution: `La période de $\\cos(at)$ est $\\dfrac{2\\pi}{a}$. On veut donc $\\dfrac{2\\pi}{a} = ${Tn}$, soit $a = ${piT(2, Tn)}$.${Tn % 2 ? '' : `\n\nOn a simplifié : $\\dfrac{2\\pi}{${Tn}} = ${piT(2, Tn)}$.`}`,
                fautes: [{ a: piR(1, Tn), m: 'Avec ce coefficient, une période ne ferait parcourir que $\\pi$, un demi-tour. Il faut un tour complet.' }, { a: rep(1, Tn), m: 'Tu as pris l\'inverse de la période. En radians, un tour complet correspond à $2\\pi$, pas à $1$.' }, { a: [piR(2 * Tn), piR(Tn), piR(Tn, 2)], m: 'Une période longue correspond à un petit coefficient : $a$ s\'obtient en divisant $2\\pi$ par la période.' }, { a: String(Tn), m: 'C\'est la période elle-même. On cherche le coefficient $a$ pour lequel $\\cos(at)$ a cette période.' }]
              });
            }
            const [n, d] = pick([[3, 1], [4, 1], [5, 1], [6, 1], [8, 1], [1, 2], [1, 3], [1, 4], [3, 2], [5, 2], [2, 3], [4, 3], [5, 3], [3, 4], [2, 5]]), fn = pick(['cos', 'sin']);
            return exo({
              title: 'Coefficient retrouvé à partir de la période', skill: 'Relier la période et le coefficient de la variable',
              statement: `La plus petite période de la fonction $x \\mapsto \\${fn}(ax)$, avec $a > 0$, est $T = ${piT(2 * d, n)}$. Quelle est la valeur de $a$ ?\n\n*Écrire un entier ou une fraction irréductible.*`, answer: rep(n, d),
              hint1: 'Quand $x$ augmente d\'une période, de combien $ax$ doit-il augmenter ?', hint2: `Résous $a \\times ${piT(2 * d, n)} = 2\\pi$.`,
              solution: `La période de $\\${fn}(ax)$ est $\\dfrac{2\\pi}{a}$. On a donc $a = \\dfrac{2\\pi}{T}$, c'est-à-dire $2\\pi$ divisé par $${piT(2 * d, n)}$.\n\nDiviser revient à multiplier par l'inverse : $a = 2 \\times ${fr(n, 2 * d)} = ${fr(n, d)}$.`,
              fautes: [{ a: rep(d, n), m: 'Tu as inversé le quotient : c\'est $2\\pi$ que l\'on divise par la période.' }, { a: rep(2 * d, n), m: 'C\'est le nombre qui multiplie $\\pi$ dans la période, pas le coefficient $a$.' }, { a: rep(n, 2 * d), m: 'Le produit $a \\times T$ doit valoir un tour complet, $2\\pi$. Avec ta valeur, il vaut $\\pi$.' }]
            });
          }
        ],
        2: [
          () => { // parité et période
            const pr = pick([1, -1]), [Tn, v, i, j, n, r] = cherche(() => { const i1 = rnd(0, 2), j1 = rnd(0, 2, [i1]); return [rnd(7, 12), [rnd(-9, 9), rnd(-9, 9), rnd(-9, 9)], i1, j1, rnd(1, 4), rnd(1, 4)]; },
              ([t, w, a, b, n1, r1]) => w.every((z) => z && abs(z) > 1) && new Set(w.map(abs)).size === 3 && ![...w, ...w.map((z) => -z), 0].includes(w[a] + pr * w[b]) && ![0, ...w, ...w.map((z) => -z)].includes(w[a] - pr * w[b]) && ![n1 * t + a + 1, r1 * t - b - 1].includes(w[a] + pr * w[b]));
            const p = n * Tn + i + 1, q = r * Tn - j - 1, e = v[i] + pr * v[j], mot = pr > 0 ? 'paire' : 'impaire';
            return exo({
              title: 'Images obtenues avec la parité et la période', skill: 'Utiliser la parité et la périodicité d\'une fonction',
              statement: `Une fonction $f$ définie sur $\\mathbb{R}$ est **${mot}** et a pour période $${Tn}$. On sait que $f(1) = ${v[0]}$, $f(2) = ${v[1]}$ et $f(3) = ${v[2]}$.\n\nCalculer $f(${p}) + f(${q})$.`, answer: String(e),
              hint1: 'Ajouter ou retirer la période ne change pas l\'image. Ramène chaque nombre près de $0$.', hint2: `$${p} = ${n} \\times ${Tn} + ${i + 1}$ et $${q} = ${r} \\times ${Tn} - ${j + 1}$.`,
              solution: `On retire un nombre entier de périodes : $${p} = ${n} \\times ${Tn} + ${i + 1}$, donc $f(${p}) = f(${i + 1}) = ${v[i]}$.\n\nDe même, $${q} = ${r} \\times ${Tn} - ${j + 1}$, donc $f(${q}) = f(-${j + 1})$. Comme $f$ est ${mot}, $f(-${j + 1}) = ${pr > 0 ? '' : '-'}f(${j + 1}) = ${pr * v[j]}$.\n\nLa somme vaut $${v[i]} + ${par(pr * v[j])} = ${e}$.`,
              fautes: [{ a: String(v[i] - pr * v[j]), m: `Relis la parité : pour une fonction ${mot}, que vaut $f(-x)$ par rapport à $f(x)$ ?` }, { a: String(v[i]), m: `C'est $f(${p})$ seulement. Il reste à ajouter $f(${q})$.` }, { a: String(pr * v[j]), m: `C'est $f(${q})$ seulement. Il reste à ajouter $f(${p})$.` }]
            });
          },
          () => { // tangente au point d'abscisse 0
            const [k, a, c, b] = cherche(() => [rnd(-5, 5, [0]), rnd(2, 5), rnd(-6, 6, [0]), rnd(2, 5)], ([u, w, z, y]) => w !== y && abs(u * w) !== abs(z) && abs(z) !== abs(u) && ![abs(u), abs(u * w)].includes(abs(y * z)) && ![0, abs(u)].includes(abs(u * w - z * y))), g = k * a;
            const dr = (m, p) => `y=${m === 0 ? '' : `${m === 1 ? '' : m === -1 ? '-' : m}x`}${p > 0 && m !== 0 ? '+' : ''}${p === 0 ? '' : p}`;
            return exo({
              title: 'Tangente au point d\'abscisse 0', skill: 'Dériver une somme de fonctions trigonométriques et écrire une tangente',
              statement: `Soit $f(x) = ${K(k, `\\sin(${a}x)`)} ${c > 0 ? '+' : '-'} ${K(abs(c), `\\cos(${b}x)`)}$. Donner l'équation réduite de la tangente à la courbe de $f$ au point d'abscisse $0$.`, answer: dr(g, c), answerType: 'equationDroite',
              hint1: 'Il faut deux nombres : $f(0)$ et $f\'(0)$.', hint2: `$f'(x) = ${K(g, `\\cos(${a}x)`)} ${-c * b > 0 ? '+' : '-'} ${abs(c * b)}\\sin(${b}x)$. Remplace $x$ par $0$, avec $\\cos(0) = 1$ et $\\sin(0) = 0$.`,
              solution: `On calcule l'image de $0$ : comme $\\sin(0) = 0$ et $\\cos(0) = 1$, $f(0) = ${c}$.\n\nOn dérive : $f'(x) = ${K(g, `\\cos(${a}x)`)} ${-c * b > 0 ? '+' : '-'} ${abs(c * b)}\\sin(${b}x)$, donc $f'(0) = ${g}$.\n\nLa tangente a pour pente $f'(0)$ et passe par le point de coordonnées $(0 ; f(0))$. Son équation est donc $y = ${poly([g, c])}$.`,
              fautes: [{ a: dr(k, c), m: `La dérivée de $\\sin(${a}x)$ n'est pas $\\cos(${a}x)$ : il manque le facteur qui vient de l'intérieur.` }, { a: dr(-g, c), m: 'La dérivée de $\\sin$ est $\\cos$, sans signe moins. Refais le calcul de la pente.' }, { a: [dr(-c * b, c), dr(g - c * b, c)], m: `Dans $f'(0)$, le terme qui vient de $\\cos(${b}x)$ contient $\\sin(0)$ : combien vaut-il ?` }, { a: dr(c, g), m: 'La pente de la tangente est $f\'(0)$, son ordonnée à l\'origine est $f(0)$ : relis la place de chacun.' }, { a: [dr(g, 0), dr(g, k), dr(g, k + c)].filter((z) => z !== dr(g, c)), m: 'Recalcule $f(0)$ : $\\sin(0)$ et $\\cos(0)$ n\'ont pas la même valeur.' }]
            });
          },
          () => { // moyenne et amplitude lues
            const [intro, u, Tm, xm, pasX, ph, mins, maxs, nomX, py] = pick([
              ['Dans un port, on relève la hauteur de l\'eau, en mètres, pendant $24$ heures.', 'la hauteur de l\'eau, en mètres', 12, 24, 4, 0, [2, 4, 6], [8, 10, 12, 14], 'heures', 2], ['On relève la température d\'une serre, en degrés Celsius, pendant $24$ heures.', 'la température, en degrés Celsius', 24, 24, 4, 16, [8, 10, 12, 14], [20, 22, 24, 26, 28], 'heures', 4],
              ['Dans une piscine à vagues, on mesure la profondeur de l\'eau, en décimètres, au pied d\'une échelle.', 'la profondeur de l\'eau, en décimètres', 8, 16, 2, 2, [10, 12], [16, 18, 20], 'secondes', 2]]);
            const [lo, hi] = cherche(() => [pick(mins), pick(maxs)], ([p, q]) => q > p && (py === 2 || (p % 4 === 0 && q % 4 === 0)) && q - p !== 2 * p && q - p >= 4), m = (lo + hi) / 2, A = (hi - lo) / 2, f = (t) => m + A * Math.cos(2 * PI * (t - ph) / Tm);
            const H = repere({ x: [0, xm], y: [0, hi + py], pasX, pasY: py, courbes: [{ f, c: C.bleu }], n: 96, dit: `Courbe tracée entre les abscisses 0 et ${xm}, en ${nomX}. Elle ondule régulièrement. Ses sommets sont tous à la hauteur ${hi}, ses creux à la hauteur ${lo}. Deux sommets voisins sont séparés de ${Tm} ${nomX}${Tm === xm ? ' ; un seul est visible' : ''}. Une graduation verticale vaut ${py}.` });
            return exo({
              title: 'Moyenne et amplitude lues sur une courbe', skill: 'Lire les paramètres d\'un phénomène périodique',
              statement: `${intro}${H}La courbe donne ${u}, en fonction du temps $t$. On la modélise par $f(t) = m + A\\cos(at + b)$, avec $A > 0$.\n\nDéterminer $m$ et $A$. *Saisir le couple (m;A).*`, answer: `(${rep(m)};${rep(A)})`,
              hint1: 'Lis la plus grande et la plus petite valeur de la fonction. Que valent-elles en fonction de $m$ et de $A$ ?', hint2: `Le maximum est $m + A = ${hi}$ et le minimum est $m - A = ${lo}$.`,
              solution: `On lit le maximum, $${hi}$, et le minimum, $${lo}$. Comme un cosinus varie de $-1$ à $1$, $f(t)$ varie de $m - A$ à $m + A$.\n\nLe milieu donne la moyenne : $m = \\dfrac{${hi} + ${lo}}{2} = ${nb(m)}$.\n\nLa moitié de l'écart donne l'amplitude : $A = \\dfrac{${hi} - ${lo}}{2} = ${nb(A)}$.`,
              fautes: [{ a: [`(${hi};${lo})`, `(${lo};${hi})`], m: 'Tu as donné la plus grande et la plus petite valeur. Elles valent $m + A$ et $m - A$ : il reste à trouver $m$ et $A$.' }, { a: `(${rep(m)};${hi - lo})`, m: 'L\'écart entre le creux et le sommet compte l\'amplitude deux fois : une fois en dessous de la moyenne, une fois au-dessus.' }, { a: [`(${hi};${rep(A)})`, `(${lo};${rep(A)})`], m: 'La moyenne $m$ est à mi-hauteur entre les creux et les sommets, pas au bord.' }, { a: `(${rep(A)};${rep(m)})`, m: 'Relis l\'ordre de saisie : d\'abord $m$, puis $A$.' }]
            });
          },
          () => { // affirmations
            const n = rnd(3, 6), p = pick([2, 3]), S = () => [
              pick([[`L'équation $\\cos(x) = \\dfrac{${n - 1}}{${n}}$ a deux solutions dans $[0 ; 2\\pi[$.`, true, `$\\dfrac{${n - 1}}{${n}}$ est strictement entre $-1$ et $1$ : la droite coupe le cercle en deux points`], [`L'équation $\\sin(x) = \\dfrac{1}{${n}}$ a une seule solution dans $[0 ; 2\\pi[$.`, false, 'la droite horizontale coupe le cercle en deux points : si $\\alpha$ convient, $\\pi - \\alpha$ aussi'], [`L'équation $\\cos(x) = \\dfrac{${n + 1}}{${n}}$ a deux solutions dans $[0 ; 2\\pi[$.`, false, `$\\dfrac{${n + 1}}{${n}}$ est plus grand que $1$ : aucun cosinus n'atteint cette valeur`]]),
              pick([['La fonction $\\cos$ est décroissante sur $[0 ; \\pi]$.', true, 'sa dérivée $-\\sin$ est négative sur cet intervalle'], ['La fonction $\\sin$ est décroissante sur $[0 ; \\pi]$.', false, 'elle croît jusqu\'à $\\dfrac{\\pi}{2}$ avant de décroître'], ['La fonction $\\sin$ est croissante sur $\\left[-\\dfrac{\\pi}{2} ; \\dfrac{\\pi}{2}\\right]$.', true, 'sa dérivée $\\cos$ est positive sur cet intervalle'], ['La fonction $\\cos$ est croissante sur $\\left[-\\dfrac{\\pi}{2} ; \\dfrac{\\pi}{2}\\right]$.', false, 'elle croît jusqu\'à $0$, puis décroît']]),
              pick([[`Pour tout réel $x$, $\\sin(${p}x) = ${p}\\sin(x)$.`, false, p === 2 ? 'pour $x = \\dfrac{\\pi}{2}$, le premier membre vaut $0$ et le second vaut $2$' : 'pour $x = \\dfrac{\\pi}{2}$, le premier membre vaut $-1$ et le second vaut $3$'], ['Pour tout réel $x$, $\\cos(x + \\pi) = \\cos(x)$.', false, 'un demi-tour change le signe du cosinus : la période est $2\\pi$'], ['Pour tout réel $x$, $\\cos(-x) = \\cos(x)$.', true, 'la fonction $\\cos$ est paire'], ['Pour tout réel $x$, $\\sin(-x) = -\\sin(x)$.', true, 'la fonction $\\sin$ est impaire']]),
              pick([[`La fonction $x \\mapsto ${n}\\cos(x)$ a pour maximum $${n}$.`, true, `le cosinus a pour maximum $1$, multiplié ici par $${n}$`], [`La fonction $x \\mapsto \\cos(${n}x)$ a pour maximum $${n}$.`, false, `un cosinus ne dépasse jamais $1$ : le coefficient $${n}$ est à l'intérieur`]]),
              pick([[`La plus petite période de $x \\mapsto \\sin(${n}x)$ est $${piT(2, n)}$.`, true, `on divise $2\\pi$ par $${n}$`], [`La plus petite période de $x \\mapsto \\sin(${n}x)$ est $${piT(2 * n)}$.`, false, `on divise $2\\pi$ par $${n}$, on ne multiplie pas`], [`La plus petite période de $x \\mapsto \\sin\\left(\\dfrac{x}{${n}}\\right)$ est $${piT(2 * n)}$.`, true, `le coefficient de $x$ est $\\dfrac{1}{${n}}$ : la vague est $${n}$ fois plus longue`]])];
            const choix = cherche(() => melange(S()).slice(0, 4), (l) => l.some((z) => z[1]) && l.some((z) => !z[1]));
            return multi({ titre: 'Affirmations sur sinus et cosinus', competence: 'Contrôler une propriété des fonctions sinus et cosinus', sujet: 'On considère les affirmations suivantes.', propositions: choix.map(([t, v, z]) => ({ t, v, p: `${z[0].toUpperCase()}${z.slice(1)}.` })), indice: 'Pour chaque affirmation, dessine le cercle ou les deux vagues, puis essaie une valeur simple de $x$.', indice2: 'Une affirmation « pour tout réel $x$ » est fausse dès qu\'un seul réel la contredit : essaie $0$ ou $\\dfrac{\\pi}{2}$.' });
          }
        ],
        3: [
          () => { // premier ou deuxième passage
            const X = pick([['Dans un port, la hauteur d\'eau, en mètres, $t$ heures après minuit, est', 'h', [12], [3, 4], [2, 4], ['l\'eau est-elle', 'à $# m de hauteur'], 'heures'], ['La hauteur d\'une cabine de grande roue, en mètres, $t$ minutes après le départ, est', 'h', [12, 18, 24], [2, 3, 4], [20, 22, 26, 30], ['la cabine est-elle', 'à $# m de hauteur'], 'minutes'], ['Une bouée monte et descend avec la houle. Sa hauteur au-dessus d\'un repère fixe, en centimètres, $t$ secondes après le début des mesures, est', 'h', [6, 12], [20, 30, 50], [40, 60, 80], ['la bouée est-elle', 'à $# cm de hauteur'], 'secondes']]);
            const Tm = pick(X[2]), A = pick(X[4]), m = A + pick(X[3]), haut = X[6] === 'minutes' ? -1 : pick([1, -1]), v = pick([0.5, -0.5, 0]), y = m + haut * A * v, deux = pick([0, 0, 1]);
            const base = v === 0.5 ? Tm / 6 : v === 0 ? Tm / 4 : Tm / 3, e = deux ? Tm - base : base, ang = v === 0.5 ? [1, 3] : v === 0 ? [1, 2] : [2, 3], co = piT(2, Tm), cs = `\\cos\\left(${co}t\\right)`, val = v === 0 ? '0' : `${v < 0 ? '-' : ''}\\dfrac{1}{2}`;
            return exo({
              title: 'Instant où une valeur est atteinte', skill: 'Résoudre une équation trigonométrique dans une situation concrète',
              statement: `${X[0]}\n$$${X[1]}(t) = ${m} ${haut > 0 ? '+' : '-'} ${A}${cs}$$\nAu bout de combien ${X[6] === 'heures' ? 'd\'' : 'de '}${X[6]} ${X[5][0]} pour la **${deux ? 'deuxième' : 'première'} fois** ${X[5][1].replace('#', `${y}$`)} ?${Number.isInteger(e) ? '' : '\n\n*Donner la valeur exacte.*'}`, answer: rep(e),
              hint1: `Écris l'équation $${X[1]}(t) = ${y}$, puis isole le cosinus.`, hint2: `On obtient ${`$${cs} = ${val}$`}. Cherche d'abord les valeurs de $${co}t$ entre $0$ et $2\\pi$.`,
              solution: `On résout $${X[1]}(t) = ${y}$ : on obtient $${haut > 0 ? '' : '-'}${A}${cs} = ${y - m}$, donc $${cs} = ${val}$.\n\nEntre $0$ et $2\\pi$, il y a deux possibilités : $${co}t = ${piT(...ang)}$ ou $${co}t = 2\\pi - ${piT(...ang)}$.\n\nOn divise par $${co}$, c'est-à-dire qu'on multiplie par $\\dfrac{${Tm}}{2\\pi}$ : $t = ${nb(base)}$ ou $t = ${nb(Tm - base)}$.\n\nLa ${deux ? 'deuxième' : 'première'} fois, c'est donc au bout de $${nb(e)}$ ${e < 2 ? X[6].slice(0, -1) : X[6]}.`,
              fautes: [{ a: rep(deux ? base : Tm - base), m: `Le cosinus reprend chaque valeur deux fois par période. Relis la question : est-ce la première ou la deuxième fois que l'on cherche ?` }, { a: [piR(...ang), rep(...ang)], m: `C'est une valeur de $${co}t$, un angle. Il reste à trouver $t$.` }, ...(v ? [{ a: rep(deux ? Tm - (v > 0 ? Tm / 3 : Tm / 6) : v > 0 ? Tm / 3 : Tm / 6), m: 'Vérifie le signe du cosinus après l\'avoir isolé, puis le réel remarquable que tu as choisi.' }] : []), { a: rep(Tm + base), m: 'Cet instant est dans la période suivante : la valeur a déjà été atteinte avant.' }]
            });
          },
          () => { // durée du jour
            const V = pick([['Lille', 4.2], ['Paris', 4], ['Lyon', 3.6], ['Marseille', 3.2], ['Bordeaux', 3.4]]), J = [['10 février', 41], ['1er mars', 60], ['15 avril', 105], ['5 mai', 125], ['20 mai', 140], ['20 juillet', 201], ['10 août', 222], ['1er septembre', 244], ['15 octobre', 288], ['5 novembre', 309], ['20 novembre', 324], ['20 janvier', 20]];
            const w = 2 * PI / 365, val = (n) => 60 * V[1] * w * Math.cos(w * (n - 80)), [jour, n] = cherche(() => pick(J), ([, k]) => abs(val(k) * 10 - Math.floor(val(k) * 10) - 0.5) > 0.08 && Math.round(val(k) * 10) % 10 !== 0 && abs(Math.tan(w * (k - 80)) - 1) > 0.15), e = arr(val(n), 1), s = (x, d) => rep(arr(x, d));
            const u = '\\dfrac{2\\pi}{365}';
            return exo({
              title: 'Vitesse à laquelle les jours changent', skill: 'Interpréter une dérivée dans un modèle périodique',
              statement: `À ${V[0]}, la durée du jour, en heures, le $n$-ième jour de l'année est modélisée par\n$$D(n) = 12{,}2 + ${nb(V[1])}\\sin\\left(\\frac{2\\pi}{365}(n - 80)\\right)$$\nLe nombre $D'(n)$ indique de combien d'heures par jour cette durée change autour du jour $n$.\n\nCalculer ce changement le $${jour.replace(/^1er/, '1$er').replace(/ /, '$ ').replace('1$er$', '1^{\\text{er}}$')} ($n = ${n}$), en **minutes par jour**. Arrondir au dixième.\n\n*Le nombre est négatif si les jours raccourcissent.*`, answer: rep(e),
              hint1: 'On dérive une fonction de la forme $m + A\\sin(an + b)$. La calculatrice doit être en radians.', hint2: `$D'(n) = ${nb(V[1])} \\times ${u}\\cos\\left(${u}(n - 80)\\right)$, en heures par jour. Une heure dure $60$ minutes.`,
              solution: `On dérive : $D'(n) = ${nb(V[1])} \\times ${u}\\cos\\left(${u}(n - 80)\\right)$.\n\nPour $n = ${n}$, la calculatrice donne $D'(${n}) \\approx ${nb(arr(val(n) / 60, 4))}$ heure par jour.\n\nOn multiplie par $60$ : environ $${nb(e)}$ minutes par jour. Autour de cette date, les jours ${e > 0 ? 'rallongent' : 'raccourcissent'}.`,
              fautes: [{ a: [s(val(n) / 60, 1), s(val(n) / 60, 2), s(val(n) / 60, 3), s(val(n) / 60, 4)], m: 'Ce résultat est en heures par jour. L\'énoncé demande des minutes par jour.' }, { a: s(60 * V[1] * Math.cos(w * (n - 80)), 1), m: 'As-tu multiplié par la dérivée de l\'intérieur, le coefficient de $n$ ? Imagine un tel changement du jour au lendemain : est-ce plausible ?' }, { a: s(60 * V[1] * w * Math.cos(w * (n - 80) * PI / 180), 1), m: 'C\'est ce qu\'affiche une calculatrice réglée en degrés. Les formules de dérivation supposent des radians.' }, { a: s(60 * V[1] * w * Math.sin(w * (n - 80)), 1), m: 'La dérivée de $\\sin$ est $\\cos$ : relis la fonction que tu as calculée.' }, { a: s(-val(n), 1), m: 'Vérifie le signe : à cette date, les jours rallongent-ils ou raccourcissent-ils ?' }].map((z) => ({ a: [].concat(z.a).filter((t) => !/^-?0$/.test(t)), m: z.m })).filter((z) => z.a.length)
            });
          },
          () => { // programme
            const [m, A, t0, n] = cherche(() => [rnd(5, 9), pick([2, 3, 4]), pick([0.7, 0.25, -0.25, -0.7]), pick([24, 36, 48])], ([a, b, z, y]) => a - b >= 2 && !(y > 24 && abs(z) === 0.7)), sup = pick([1, 0]), fn = pick(['cos', 'sin']), seuil = arr(m + A * t0, 2), s = String(seuil);
            const par12 = { 0.7: 3, 0.25: 5, '-0.25': 7, '-0.7': 9 }[t0], un = sup ? par12 : 12 - par12, e = un * n / 12, op = sup ? '>' : '<';
            const L12 = Array.from({ length: 12 }, (_, t) => t).filter((t) => (Math[fn](PI * t / 6) > t0) === !!sup);
            return exo({
              title: 'Programme qui compte des heures de marée', skill: 'Lire un programme qui utilise une fonction périodique',
              statement: `La hauteur d'eau dans un port, en mètres, $t$ heures après minuit, est\n$$h(t) = ${m} + ${A}\\${fn}\\left(\\dfrac{\\pi t}{6}\\right)$$\n${programme([`from math import ${fn}, pi`, '', 'n = 0', `for t in range(${n}):`, `    h = ${m} + ${A}*${fn}(pi*t/6)`, `    if h ${op} ${s}:`, '        n = n + 1', 'print(n)'], 'python')}\n\nQuel nombre ce programme affiche-t-il ?`, answer: String(e),
              hint1: 'La hauteur est calculée pour chaque heure entière. Au bout de combien d\'heures les valeurs se répètent-elles ?', hint2: `La condition équivaut à $\\${fn}\\left(\\dfrac{\\pi t}{6}\\right) ${op} ${nb(t0)}$. Compte les valeurs de $t$ de $0$ à $11$ qui conviennent, avec $\\dfrac{\\sqrt{3}}{2} \\approx 0{,}87$.`,
              solution: `La condition $h ${op} ${nb(seuil)}$ équivaut à $\\${fn}\\left(\\dfrac{\\pi t}{6}\\right) ${op} ${nb(t0)}$.\n\nPour $t$ entier, ce ${fn === 'cos' ? 'cosinus' : 'sinus'} ne prend que les valeurs $0$, $\\pm\\dfrac{1}{2}$, $\\pm\\dfrac{\\sqrt{3}}{2}$ et $\\pm 1$.\n\nSur une période, de $t = 0$ à $t = 11$, la condition est vraie pour $t = ${L12.join('$, $')}$ : cela fait $${un}$ valeurs.\n\nLe programme parcourt $${n}$ valeurs, soit $${n / 12}$ périodes de $12$ : il affiche $${n / 12} \\times ${un} = ${e}$.`,
              fautes: [{ a: String(un), m: `C'est le compte sur une seule période de $12$ heures. Combien de valeurs de $t$ la boucle parcourt-elle ?` }, { a: String(n - e), m: `Relis la condition : le programme compte-t-il les hauteurs plus grandes ou plus petites que $${nb(seuil)}$ ?` }, { a: String(n), m: 'C\'est le nombre de tours de boucle. La variable n n\'augmente que si la condition est vraie.' }, { a: [String(e + 1), String(e - 1)], m: `La boucle commence à $t = 0$ et s'arrête à $t = ${n - 1}$. Refais la liste sur une période, sans oublier $0$.` }]
            });
          },
          () => { // démonstration
            const [k, a, b] = cherche(() => [rnd(2, 5), rnd(3, 9), rnd(2, 7)], ([x, y]) => y > x), F = pick([
              ['f(x) = ' + `${a}x + ${k}\\cos(x)`, 'est strictement croissante sur $\\mathbb{R}$', [`La fonction $f$ est dérivable et, pour tout $x$, $f'(x) = ${a} - ${k}\\sin(x)$.`, `Le sinus qui apparaît dans cette dérivée est compris entre $-1$ et $1$, donc $-${k}\\sin(x)$ est compris entre $-${k}$ et $${k}$.`, `On ajoute $${a}$ à cet encadrement : $f'(x)$ est compris entre $${a - k}$ et $${a + k}$.`, 'Le plus petit de ces deux nombres est strictement positif : la dérivée l\'est donc partout, et $f$ est strictement croissante.'], 'quand l\'encadrement de la dérivée ne contient pas $0$, on connaît son signe'],
              [`f(x) = ${a}x\\sin(${k}x)`, 'est paire', [`Soit $x$ un réel. On remplace $x$ par $-x$ : $f(-x) = ${a} \\times (-x) \\times \\sin(-${k}x)$.`, `Comme $\\sin$ est impaire, le dernier facteur de ce produit est égal à $-\\sin(${k}x)$.`, `Le produit contient maintenant deux signes moins, qui se compensent : il vaut $${a}x\\sin(${k}x)$.`, 'On reconnaît $f(x)$. L\'égalité $f(-x) = f(x)$ est donc vraie pour tout $x$, et $f$ est paire.'], 'le produit de deux fonctions impaires est une fonction paire'],
              [`f(x) = \\cos(${k}x + ${b})`, `a pour période $${piT(2, k)}$`, [`Soit $x$ un réel et $T = ${piT(2, k)}$. On calcule $f(x + T) = \\cos(${k}(x + T) + ${b})$.`, `On développe dans cette parenthèse : on obtient $\\cos(${k}x + 2\\pi + ${b})$.`, `Le $2\\pi$ apparu ne change pas la valeur du cosinus : il reste $\\cos(${k}x + ${b})$.`, 'Ce résultat est $f(x)$ : l\'image est la même, pour tout $x$, une période plus loin.'], 'diviser $2\\pi$ par le coefficient de $x$ donne une période']]);
            return ordre({ titre: 'Démonstration sur une fonction trigonométrique', competence: 'Rédiger une démonstration sur une fonction trigonométrique', sujet: `On veut démontrer que la fonction $${F[0]}$ ${F[1]}.`, etapes: F[2], retenir: `${F[3][0].toUpperCase()}${F[3].slice(1)}.`, indice: 'La première étape ne s\'appuie sur aucune autre. Cherche ensuite dans chaque phrase le mot qui renvoie à la précédente.', redaction: true });
          }
        ],
        4: [
          () => { // gouttière
            const c = pick([6, 8, 10, 12, 14, 15, 16, 18, 20]), i = rnd(0, 2), e = [2 * c, arr(c * R3 / 2, 1), Math.round(3 * R3 / 4 * c * c)][i], quoi = ['la largeur de l\'ouverture, en haut, en cm', 'la profondeur de la gouttière, en cm (arrondir au dixième)', 'l\'aire de la section, en cm² (arrondir à l\'unité)'][i];
            const h = 88 * Math.sin(1.3), d = 88 * Math.cos(1.3), A = [20, 20], B = [20 + d, 20 + h], D = [B[0] + 88, B[1]], E = [D[0] + d, 20];
            return exo({
              title: 'Gouttière qui contient le plus d\'eau', skill: 'Étudier une fonction trigonométrique pour trouver un optimum',
              statement: `On plie une bande de métal de $${3 * c}$ cm de large en trois parties égales de $${c}$ cm, pour former une gouttière. Voici un pliage possible.${fig(`Section de la gouttière, en forme de trapèze ouvert vers le haut : un fond horizontal de ${c} cm et deux bords inclinés de ${c} cm. Chaque bord fait un angle θ avec l'horizontale. Ce n'est pas forcément le meilleur pliage.`, polygone([A, B, D, E], { fond: C.bleu, f: 0.14, c: 'none' }) + ligne([A, B, D, E], { w: 3 }) + L(...D, D[0] + 62, D[1], { c: C.gris, w: 1.4, d: '5 4' }) + angle(D, [D[0] + 50, D[1]], E, 'θ') + T((B[0] + D[0]) / 2, B[1] + 19, `${c} cm`) + T((A[0] + B[0]) / 2 - 27, (A[1] + B[1]) / 2 + 9, `${c} cm`))}L'aire de la section, en cm², est\n$$\\mathcal{A}(\\theta) = ${c * c}\\sin(\\theta)(1 + \\cos(\\theta))$$\navec $\\theta$ entre $0$ et $\\dfrac{\\pi}{2}$.\n\nOn choisit $\\theta$ pour que cette aire soit **maximale**. Quelle est alors ${quoi} ?`, answer: rep(e),
              hint1: 'Dérive l\'aire comme un produit, puis exprime la dérivée avec $\\cos(\\theta)$ seulement.', hint2: `Avec $\\sin^2(\\theta) = 1 - \\cos^2(\\theta)$, on trouve que la dérivée est égale à $${c * c}$ fois $2\\cos^2(\\theta) + \\cos(\\theta) - 1$. Pose $X = \\cos(\\theta)$.`,
              solution: `L'aire vaut $${c * c}\\,g(\\theta)$, où\n$$g(\\theta) = \\sin(\\theta)(1 + \\cos(\\theta))$$\nOn dérive ce produit :\n$$g'(\\theta) = \\cos(\\theta)(1 + \\cos(\\theta)) - \\sin^2(\\theta)$$\nOn remplace $\\sin^2(\\theta)$ par $1 - \\cos^2(\\theta)$, puis on factorise :\n$$\\begin{aligned} g'(\\theta) &= 2\\cos^2(\\theta) + \\cos(\\theta) - 1 \\\\ &= (2\\cos(\\theta) - 1)(\\cos(\\theta) + 1) \\end{aligned}$$\nLe second facteur est strictement positif. Le signe est donc celui de $2\\cos(\\theta) - 1$ : positif jusqu'à $\\dfrac{\\pi}{3}$, négatif ensuite. L'aire est maximale pour $\\theta = \\dfrac{\\pi}{3}$.\n\n${[`Chaque bord dépasse le fond de $${c}\\cos\\left(\\dfrac{\\pi}{3}\\right) = ${nb(c / 2)}$ cm. L'ouverture mesure $${c} + 2 \\times ${nb(c / 2)} = ${2 * c}$ cm.`, `La profondeur est $${c}\\sin(\\theta)$, soit $${c} \\times \\dfrac{\\sqrt{3}}{2} \\approx ${nb(e)}$ cm.`, `Cette aire vaut $${c * c} \\times \\dfrac{\\sqrt{3}}{2} \\times \\dfrac{3}{2} \\approx ${e}$ cm².`][i]}`,
              fautes: [{ a: rep([c, c, c * c][i]), m: 'C\'est ce qu\'on obtient avec des bords verticaux. Compare avec des bords un peu plus écartés : l\'aire est-elle vraiment la plus grande ?' }, { a: rep([arr(c * (1 + Math.SQRT2), 1), arr(c * Math.SQRT1_2, 1), Math.round(c * c * Math.SQRT1_2 * (1 + Math.SQRT1_2))][i]), m: 'C\'est ce qu\'on obtient avec un angle de $45$ degrés. As-tu étudié le signe de la dérivée ?' }, { a: rep([arr(c * (1 + R3), 1), arr(c / 2, 1), Math.round(c * c / 2 * (1 + R3 / 2))][i]), m: 'C\'est ce qu\'on obtient avec $\\theta = \\dfrac{\\pi}{6}$. Vérifie le réel dont tu connais le cosinus.' }, ...(i === 0 ? [{ a: rep(c / 2 * 3), m: 'La section a deux bords inclinés, un de chaque côté du fond.' }] : [])]
            });
          },
          () => { // grande roue
            const [R, b, Tm, n] = cherche(() => [pick([20, 24, 28, 30, 36, 40, 50]), rnd(2, 5), pick([6, 9, 12, 15, 18, 24]), pick([1, 1, 3])], ([, , t, k]) => t * k <= 36), haut = pick([1, 0]), sup = pick([1, 0]), H = R + b + (haut ? R / 2 : -R / 2), part = haut === sup ? 1 : 2, e = n * part * Tm / 3, p = prenom(), z = `${sup ? 'plus' : 'moins'} de $${H}$ m`;
            const v = haut ? '-\\dfrac{1}{2}' : '\\dfrac{1}{2}', s = sup ? ['<', '>'] : ['>', '<'];
            return exo({
              title: 'Durée passée à une certaine hauteur', skill: 'Modéliser un mouvement circulaire et résoudre une inéquation',
              statement: `Une grande roue de rayon $${R}$ m tourne à vitesse constante et fait un tour en $${Tm}$ minutes. Son point le plus bas est à $${b}$ m du sol. ${p.nom} monte dans une cabine au point le plus bas et fait ${n === 1 ? 'un tour complet' : `$${n}$ tours complets`}.\n\nPendant combien de minutes, en tout, ${p.il} se trouve à ${z} du sol ?`.replace(/, elle se trouve/, ' se trouve-t-elle').replace(/, il se trouve/, ' se trouve-t-il').replace(/en tout se trouve/, 'en tout, se trouve'), answer: rep(e),
              hint1: 'À quelle hauteur est l\'axe ? Compare la hauteur demandée à celle de l\'axe, puis dessine le cercle.', hint2: `L'axe est à $${R + b}$ m. Si $x$ est l'angle parcouru depuis le bas, la hauteur est $${R + b} - ${R}\\cos(x)$.`,
              solution: `L'axe est à $${R} + ${b} = ${R + b}$ m du sol. Après un angle $x$ depuis le bas, la hauteur est $${R + b} - ${R}\\cos(x)$.\n\nÊtre à ${z} équivaut à $${R + b} - ${R}\\cos(x) ${s[1]} ${H}$, donc à $\\cos(x) ${s[0]} ${v}$.\n\nLe cosinus vaut $${v}$ en $${haut ? '\\dfrac{2\\pi}{3}' : '\\dfrac{\\pi}{3}'}$ et en $${haut ? '\\dfrac{4\\pi}{3}' : '\\dfrac{5\\pi}{3}'}$. L'arc qui convient a pour longueur $${piT(2 * part, 3)}$, soit $${fr(part, 3)}$ de tour.\n\nLa roue tourne à vitesse constante : cela dure $${fr(part, 3)} \\times ${Tm} = ${nb(part * Tm / 3)}$ minutes${n > 1 ? ` par tour, donc $${n} \\times ${nb(part * Tm / 3)} = ${nb(e)}$ minutes en tout` : ''}.`,
              fautes: [{ a: rep(n * (haut === sup ? 1 : 3) * Tm / 4), m: 'La hauteur ne varie pas à vitesse constante : la cabine change vite de hauteur au milieu, lentement en haut et en bas. Raisonne sur l\'angle parcouru.' }, { a: rep(n * (3 - part) * Tm / 3), m: `Place la hauteur sur le cercle et marque les deux points où la cabine y passe. Sur l'arc que tu as pris, la hauteur est-elle bien ${sup ? 'supérieure' : 'inférieure'} à celle de l'énoncé ?` }, ...(n > 1 ? [{ a: rep(part * Tm / 3), m: 'C\'est la durée pour un seul tour. Relis combien de temps dure le trajet.' }] : []), { a: rep(n * Tm / 2), m: 'La moitié du temps, c\'est pour la hauteur de l\'axe. Compare-la à la hauteur demandée.' }, ...(part === 2 ? [] : [{ a: rep(e / 2), m: 'La cabine passe à cette hauteur en montant et en descendant : compte les deux côtés du cercle.' }])]
            });
          },
          () => { // plus petit coefficient
            const [k, a, d, fn, b] = cherche(() => [rnd(-7, 7, [0]), pick([2, 3, 4, 5, 6, 7]), pick([1, 1, 1, 2, 3]), pick(['sin', 'cos']), rnd(1, 9)], ([x, y, z]) => abs(x) > 1 && G.gcd(y, z) === 1 && abs(x) * y / z !== 1), up = pick([1, 0]), M = [abs(k) * a, d], u = d === 1 ? `\\${fn}(${a}x)` : `\\${fn}\\left(\\dfrac{${a}x}{${d}}\\right)`, val = fr(...M), g = fn === 'sin' ? 'cos' : 'sin', du = u.replace(fn, g);
            const cd = fr(fn === 'sin' ? k * a : -k * a, d), sg = (fn === 'sin' ? k : -k) > 0 ? '+' : '';
            return exo({
              title: 'Valeur limite pour une fonction toujours monotone', skill: 'Utiliser l\'encadrement d\'un cosinus ou d\'un sinus pour le signe d\'une dérivée',
              statement: `Soit $m$ un réel et $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = mx ${plus(k)}${u} + ${b}$. Quelle est la plus ${up ? 'petite' : 'grande'} valeur de $m$ pour laquelle $f$ est **${up ? '' : 'dé'}croissante sur $\\mathbb{R}$** ?`, answer: rep(up ? M[0] : -M[0], M[1]),
              hint1: `Quel doit être le signe de $f'(x)$, pour **tous** les réels $x$ ?`, hint2: `$f'(x) = m ${sg}${cd}${du}$. Entre quelles valeurs le deuxième terme varie-t-il ?`,
              solution: `La dérivée est $f'(x) = m ${sg}${cd}${du}$ pour tout réel $x$.\n\nLe deuxième terme prend toutes les valeurs entre $-${val}$ et $${val}$. Donc $f'(x)$ varie entre $m - ${val}$ et $m + ${val}$.\n\nLa fonction est ${up ? 'croissante' : 'décroissante'} sur $\\mathbb{R}$ si $f'(x)$ est toujours ${up ? 'positif ou nul : il faut et il suffit que $m - ' + val + ' \\ge 0$' : 'négatif ou nul : il faut et il suffit que $m + ' + val + ' \\le 0$'}.\n\nLa valeur cherchée est $m = ${up ? '' : '-'}${val}$. Dans ce cas, la dérivée ne s'annule qu'en des points isolés.`,
              fautes: [{ a: rep(up ? -M[0] : M[0], M[1]), m: `Avec cette valeur, la dérivée atteint le mauvais signe. Écris sa plus ${up ? 'petite' : 'grande'} valeur en fonction de $m$.` }, { a: [String(abs(k)), String(-abs(k))], m: 'As-tu multiplié par la dérivée de l\'intérieur en dérivant ?' }, { a: '0', m: 'Avec $m = 0$, la fonction ondule : elle monte et descend tour à tour.' }]
            });
          },
          () => { // période d'une somme
            const g = (x, y) => (y ? g(y, x % y) : x), ppcm = (x, y) => x * y / g(x, y), red = ([n, d]) => { const k = g(n, d); return [n / k, d / k]; };
            const cas = cherche(() => { const l = [[2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [8, 1], [9, 1], [10, 1], [1, 2], [1, 3], [1, 4], [3, 2], [2, 3], [4, 3], [3, 4], [1, 5], [2, 5]]; const x = pick(l), y = pick(l), p = red([2 * x[1], x[0]]), q = red([2 * y[1], y[0]]); return { x, y, p, q, r: red([ppcm(p[0], q[0]), g(p[1], q[1])]) }; },
              ({ x, y, p, q, r }) => { const P = p[0] / p[1], Q = q[0] / q[1], Z = r[0] / r[1]; return P !== Q && Z <= 24 && Z !== P && Z !== Q && (Z !== 2 || Math.random() < 0.3) && x[1] + y[1] < 9; });
            const { x, y, p, q, r } = cas, U = ([n, d], f) => (d === 1 ? `\\${f}(${n}x)` : `\\${f}\\left(\\dfrac{${n === 1 ? '' : n}x}{${d}}\\right)`), f1 = pick(['sin', 'cos']), f2 = pick(['sin', 'cos']), t = (z) => piT(z[0], z[1]), P = p[0] / p[1], Q = q[0] / q[1], Z = r[0] / r[1];
            const so = red([p[0] * q[1] + q[0] * p[1], p[1] * q[1]]), pr = red([p[0] * q[0], p[1] * q[1]]), grand = P > Q ? p : q, petit = P > Q ? q : p, vu = (l) => l.filter((z) => z[0] / z[1] !== Z);
            return exo({
              title: 'Période d\'une somme', skill: 'Trouver une période commune à deux fonctions',
              statement: `Soit $f(x) = ${U(x, f1)} + ${U(y, f2)}$. On admet que la plus petite période de $f$ est la plus petite période **commune** aux deux termes.\n\nCette période s'écrit $T = k\\pi$. Quelle est la valeur de $k$ ?\n\n*Écrire un entier ou une fraction irréductible.*`, answer: rep(...r),
              hint1: 'Calcule d\'abord la période de chaque terme.', hint2: `Les périodes sont $${t(p)}$ et $${t(q)}$. Écris les premiers multiples de chacune, jusqu'à en trouver un commun.`,
              solution: `Le premier terme a pour période $2\\pi$ divisé par $${fr(...x)}$, soit $${t(p)}$. Le second a pour période $2\\pi$ divisé par $${fr(...y)}$, soit $${t(q)}$.\n\nOn cherche le plus petit multiple commun : $${Math.round(Z / P)} \\times ${t(p)} = ${t(r)}$ et $${Math.round(Z / Q)} \\times ${t(q)} = ${t(r)}$. Aucun multiple plus petit ne convient aux deux, car $${Math.round(Z / P)}$ et $${Math.round(Z / Q)}$ n'ont pas de diviseur commun autre que $1$.\n\nDonc $T = ${t(r)}$ et $k = ${fr(...r)}$.`,
              fautes: [{ a: rep(...grand), m: 'C\'est la plus grande des deux périodes. Au bout de ce temps, l\'autre terme a-t-il terminé un nombre entier de vagues ?' }, { a: rep(...petit), m: 'C\'est la plus petite des deux périodes. Au bout de ce temps, l\'autre terme n\'a pas fini sa vague.' }, ...[[[2, 1], '$2\\pi$ convient quand les deux coefficients sont entiers, mais est-ce ici une période de chaque terme, et la plus petite ?'], [so, 'On n\'additionne pas les deux périodes : on cherche une durée qui contient un nombre entier de fois chacune.'], [pr, 'On ne multiplie pas les deux périodes : on cherche leur plus petit multiple commun.']].filter(([z]) => vu([z]).length).map(([z, m]) => ({ a: rep(...z), m }))]
            });
          }
        ]
      };
    }
  });
})();
