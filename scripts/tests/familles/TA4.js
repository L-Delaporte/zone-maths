'use strict';
/** TA4 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (différences finies, balayage, fonctions d'essai). */

const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const N = (s) => +String(s).replace(/\{,\}/g, '.').replace(/,/g, '.').replace(/[\s$]|\\,/g, '');
/** Expression LaTeX d'une variable -> fonction (somme de termes simples, éventuellement un facteur exponentiel) */
const lire = (tex, v = 'x') => {
  let t = tex.replace(/\{,\}/g, '.').replace(/\\,|\s|\\left|\\right/g, '');
  const m = t.match(/^\(?([^()]*)\)?e\^\{-([\d.]+)t\}$/);
  if (m) { const u = lire(m[1], v), l = +m[2]; return (x) => u(x) * Math.exp(-l * x); }
  t = t.replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, '<$1|$2>');
  const T = (t.match(/[+-]?[^+-]+/g) || []).map((a) => {
    const s = a[0] === '-' ? -1 : 1, b = a.replace(/^[+-]/, ''), k = (w) => (w === '' ? 1 : +w); let r;
    if ((r = b.match(/^<(\d*)x\|(\d+)>$/))) return (x) => s * k(r[1]) * x / r[2];
    if ((r = b.match(/^<(\d+)\|x>$/))) return (x) => s * r[1] / x;
    if ((r = b.match(/^(\d*)\\sqrt\{x\}$/))) return (x) => s * k(r[1]) * Math.sqrt(x);
    if ((r = b.match(/^(\d*)e\^x$/))) return (x) => s * k(r[1]) * Math.exp(x);
    if ((r = b.match(/^([\d.]*)([xt])(?:\^(\d))?$/)) && r[2] === v) return (x) => s * k(r[1]) * x ** (r[3] || 1);
    if (/^[\d.]+$/.test(b)) return () => s * b;
    throw new Error('terme non lu : ' + b);
  });
  return (x) => T.reduce((z, f) => z + f(x), 0);
};
/** Points (x ; f(x)) à abscisses entières, puis points nommés */
const courbe = (q) => {
  const [a, b] = label(q).split('Points marqués'), f = new Map([...a.split('par les points')[1].matchAll(/\((-?\d+) ; (-?[\d,]+)\)/g)].map((m) => [+m[1], N(m[2])]));
  return { f, P: [...b.matchAll(/([A-Z])\((-?\d+) ;/g)].map((m) => [m[1], +m[2]]) };
};
const croit = (n) => (/croissante|augmente/.test(n) ? 1 : -1);

/** Fonctions d'essai et leurs propriétés, mesurées sur [-3 ; 3] */
const ESSAIS = [(x) => x * x, (x) => -x * x, (x) => x ** 3, (x) => -(x ** 3), (x) => x ** 4, (x) => -(x ** 4), Math.exp, (x) => -Math.exp(x), (x) => Math.exp(-x), (x) => 4 - x * x, (x) => x * x - 1, (x) => x * x - 5 * x, (x) => -x * x + x - 9, (x) => x, (x) => x ** 3 + x, (x) => Math.exp(x) - x].map((f) => {
  const X = [...Array(61).keys()].map((i) => (i - 30) / 10), h = 1e-3, d = (x) => (f(x + h) - f(x - h)) / (2 * h), s = (x) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h), e = 1e-3, tous = (g) => X.every(g);
  const change = s(-0.1) * s(0.1) < 0;
  return { croissante: tous((x) => d(x) > -e), dcroissante: X.slice(1).every((x) => d(x) >= d(x - 0.1) - e), convexe: tous((x) => s(x) > -e), concave: tous((x) => s(x) < e), dpos: tous((x) => d(x) > -e), dessus: tous((x) => f(x) >= f(0) + d(0) * x - e), dzero: Math.abs(d(0)) < e, min: tous((x) => f(x) >= f(0) - 1e-9), szero: Math.abs(s(0)) < e, change, neg: tous((x) => f(x) <= 1e-9), oppose: tous((x) => -s(x) > -e) };
});
const REGLES = [
  [/^Si \$f'\$ est croissante/, (p) => p.dcroissante, (p) => p.convexe], [/^Si \$f\$ est croissante/, (p) => p.croissante, (p) => p.convexe],
  [/convexe sur .* alors \$f'\$ est positive/, (p) => p.convexe, (p) => p.dpos], [/convexe sur .* alors \$f''\$ est positive/, (p) => p.convexe, (p) => p.convexe],
  [/est convexe .* au-dessus de sa tangente/, (p) => p.convexe, (p) => p.dessus], [/est concave .* au-dessus de sa tangente/, (p) => p.concave, (p) => p.dessus],
  [/^Si \$f''\(0\) = 0\$/, (p) => p.szero, (p) => p.change], [/en changeant de signe/, (p) => p.szero && p.change, (p) => p.change],
  [/convexe .*minimum/, (p) => p.convexe && p.dzero, (p) => p.min], [/concave .*minimum/, (p) => p.concave && p.dzero, (p) => p.min],
  [/alors \$-f\$ est convexe/, (p) => p.concave, (p) => p.oppose], [/alors \$f\$ est négative/, (p) => p.concave, (p) => p.neg]];

module.exports = {
  // une suite de quatre valeurs conforme à la phrase : signes des différences, puis des différences de différences
  'Traduire une phrase avec $f\'$ et $f\'\'$': (q) => {
    const s = q.statement, h = croit(s), lent = /moins en moins|ralentit/.test(s), pas = lent ? [9, 4, 1] : [1, 4, 9], u = pas.reduce((l, p) => [...l, l[l.length - 1] + h * p], [50]);
    const d = u.slice(1).map((x, i) => x - u[i]), sg = (x) => (x > 0 ? '>' : '<');
    return q.options.map((t) => { const [, a, b] = t.match(/f'\(t\) ([<>]) 0.*f''\(t\) ([<>]) 0/); return a === sg(d[0]) && b === sg(d[2] - d[1]); });
  },
  'Point d\'inflexion dans un tableau de signes': (q, o) => {
    const L = o.grab(q.statement, /\|([^\n]*)\|\n\|[-| :]+\|\n\|([^\n]*)\|/), x = L[1].split('|').map((c) => c.replace(/[$\s]/g, '')), s = L[2].split('|').map((c) => c.replace(/[$\s]/g, '')), r = [];
    s.forEach((c, i) => { if (c === '0' && s[i - 1] !== s[i + 1]) r.push(x[i]); });
    if (r.length !== 1) throw new Error('changements de signe : ' + r.length);
    return r[0];
  },
  'Choisir une fonction convexe ou concave sur un intervalle': (q, o) => {
    const [, mot, a, b] = o.grab(q.statement, /\*\*(convexe|concave)\*\* sur l'intervalle \$\[(-?\d+) ; (-?\d+)\]/), s = mot === 'convexe' ? 1 : -1;
    return q.options.map((t) => { const f = lire(t.replace(/\$/g, '').split(' = ')[1]); return [...Array(19).keys()].every((i) => { const x = +a + ((i + 1) * (b - a)) / 20, h = 0.05; return s * (f(x + h) + f(x - h) - 2 * f(x)) > 0; }); });
  },
  // milieu des cordes de part et d'autre de chaque point marqué
  'Repérer le point d\'inflexion sur la courbe de $f$': (q) => {
    const { f, P } = courbe(q), s = (x) => f.get(x + 1) + f.get(x - 1) - 2 * f.get(x), r = P.filter(([, x]) => f.has(x - 2) && f.has(x + 2) && s(x - 1) * s(x + 1) < 0);
    if (r.length !== 1) throw new Error('inflexions : ' + r.length);
    return r[0][1];
  },

  'Retrouver un point d\'après les signes de $f\'$ et de $f\'\'$': (q, o) => {
    const { f, P } = courbe(q), [, u, v] = o.grab(q.statement, /f'\(a\) ([<>]) 0\$ et \$f''\(a\) ([<>]) 0/), ok = (x, s) => (s === '>' ? x > 0 : x < 0);
    const r = P.filter(([, x]) => ok(f.get(x + 1) - f.get(x - 1), u) && ok(f.get(x + 1) + f.get(x - 1) - 2 * f.get(x), v));
    if (r.length !== 1) throw new Error('points : ' + r.length);
    return q.options.map((t) => t.includes(`$${r[0][0]}$`));
  },
  // parabole convexe (ou concave) passant par les deux points : on la compare à la corde
  'Inégalité donnée par une corde': (q, o) => {
    const [, mot, a, b, , A, , B] = o.grab(q.statement, /\*\*(convexe|concave)\*\* sur \$\[(-?\d+) ; (-?\d+)\]\$, avec \$f\((-?\d+)\) = (-?\d+)\$ et \$f\((-?\d+)\) = (-?\d+)\$/).map((x) => (isNaN(x) ? x : +x)), c = +o.grab(q.statement, /l'abscisse \$(-?\d+)\$ \?/)[1];
    const corde = (A * (b - c) + B * (c - a)) / (b - a), f = corde + (mot === 'convexe' ? 1 : -1) * (c - a) * (c - b);
    return q.options.map((t) => { const [, s, k] = t.match(/\\(le|ge) (-?\d+)/); return +k === corde && (s === 'le') === (f < corde); });
  },
  'Convexité, variations, inflexion : juger des affirmations': (q, o) => o.multi(q, (t) => {
    const R = REGLES.filter(([re]) => re.test(t)); if (R.length !== 1) throw new Error(`affirmation reconnue ${R.length} fois : ${t}`);
    const H = ESSAIS.filter(R[0][1]); if (H.length < 2) throw new Error('hypothèse jamais remplie : ' + t);
    return H.every(R[0][2]);
  }),

  // vitesse mesurée à chaque instant
  'Moment où une hausse est la plus rapide': (q, o) => {
    const f = lire(o.grab(q.statement, /f\(t\) = ([^$]*)\$/)[1], 't'), fin = +o.grab(q.statement, /t \\le (\d+)\$/)[1], h = 1e-4, v = (t) => (f(t + h) - f(t - h)) / (2 * h); let m = 0;
    for (let t = 0; t <= fin; t += 0.5) if (v(t) > v(m) + 1e-7) m = t;
    return /plus grande vitesse/.test(q.statement) ? String(Math.round(v(m) * 100) / 100).replace('.', ',') : m;
  },
  'Démonstration : la courbe et ses tangentes': (q, o) => o.ordre(q, [/On pose \$g\(x\)/, /est dérivable sur/, /^Or \$f'\$/, /^Ainsi/, /^Cet extremum/]),
  'Valeur approchée donnée par une tangente': (q, o) => {
    const [, c, F, a0] = o.grab(q.statement, /approcher \$(.*?)\$ sans.*?f\(x\) = (.*?)\$.*?abscisse \$(\d+)\$/), f = lire(F), b = N(c.replace(/\^3$/, '').match(/\d+(?:\{,\}\d+)?/g).pop()), a = +a0, h = 1e-5, T = f(a) + ((f(a + h) - f(a - h)) / (2 * h)) * (b - a);
    return q.options.map((t) => Math.abs(N(t.match(/\$(.*?)\$/)[1]) - T) < 5e-5 && /excès/.test(t) === (T > f(b)));
  },

  // plus petit écart entre la courbe et la droite passant par l'origine, par balayage
  'La meilleure constante dans une inégalité': (q, o) => {
    const [, F, s, D, dom] = o.grab(q.statement, /tel que \$(.*?) \\(ge|le) (.*?) \+ k\$ pour tout (.*?) \?/), f = lire(F), d = lire(D), reel = /réel/.test(dom); let e = s === 'ge' ? Infinity : -Infinity;
    for (let i = reel ? -6000 : 1; i <= 60000; i++) { const x = i / 1000, y = f(x) - d(x); e = s === 'ge' ? Math.min(e, y) : Math.max(e, y); }
    for (let n = 1; n < 12; n++) if (Math.abs(e * n - Math.round(e * n)) < 2e-5 * n) return n === 1 ? Math.round(e) : `${Math.round(e * n)}/${n}`;
    throw new Error('écart ' + e);
  },
  'Borner une fonction avec deux tangentes': (q, o) => {
    const D = [...q.statement.matchAll(/y = ([^$]*)\$/g)].map((m) => lire(m[1])), cx = /\*\*convexe/.test(q.statement); let r = cx ? Infinity : -Infinity;
    for (let x = -30; x <= 30; x++) { const y = D.map((d) => d(x)); r = cx ? Math.min(r, Math.max(...y)) : Math.max(r, Math.min(...y)); }
    return r;
  },
  // pente la plus forte de la descente
  'Quand la baisse commence à ralentir': (q, o) => {
    const f = lire(o.grab(q.statement, /f\(t\) = ([^$]*)\$/)[1], 't'), h = 1e-3, v = (t) => (f(t + h) - f(t - h)) / (2 * h); let m = 0.5;
    for (let t = 0.5; t <= 60; t += 0.25) if (v(t) < v(m) - 1e-12) m = t;
    return m;
  }
};
