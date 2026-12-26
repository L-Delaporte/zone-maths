'use strict';
/** TA6 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (dérivée numérique, simulation, essais). */

/** Expression LaTeX affichée -> fonction des valeurs de ses lettres : lire('2x^2 + 1')({ x: 3 }) donne 19 */
const lire = (tex) => {
  const s = tex.replace(/\\left|\\right|\\,|\\!|\$|\s/g, '').replace(/\{,\}/g, '.').replace(/−/g, '-'); let i = 0;
  const voit = (t) => s.startsWith(t, i) && ((i += t.length), true);
  const groupe = () => { if (voit('{')) { const f = somme(); if (!voit('}')) throw new Error('accolade : ' + s); return f; } const c = s[i++]; return /\d/.test(c) ? () => +c : (v) => v[c]; };
  const somme = () => { let f = terme(); for (;;) { const g = f; if (voit('+')) { const h = terme(); f = (v) => g(v) + h(v); } else if (voit('-')) { const h = terme(); f = (v) => g(v) - h(v); } else return f; } };
  const terme = () => {
    if (voit('-')) { const f = terme(); return (v) => -f(v); }
    let f = facteur();
    while (i < s.length && !/[+\-)}\]=;]/.test(s[i])) { voit('\\times'); const g = f, h = facteur(); f = (v) => g(v) * h(v); }
    return f;
  };
  const facteur = () => { let f = atome(); while (voit('^')) { const g = f, h = groupe(); f = (v) => g(v) ** h(v); } return f; };
  const atome = () => {
    const n = s.slice(i).match(/^\d+(?:\.\d+)?/);
    if (n) { i += n[0].length; return () => +n[0]; }
    if (voit('(')) { const f = somme(); if (!voit(')')) throw new Error('parenthèse : ' + s); return f; }
    if (voit('\\dfrac') || voit('\\frac')) { const a = groupe(), b = groupe(); return (v) => a(v) / b(v); }
    if (voit('\\sqrt')) { const a = groupe(); return (v) => Math.sqrt(a(v)); }
    for (const [k, g] of [['\\ln', Math.log], ['\\sin', Math.sin], ['\\cos', Math.cos]]) if (voit(k)) { const a = atome(); return (v) => g(a(v)); }
    if (s[i] === 'e' && s[i + 1] === '^') { i++; return () => Math.E; }
    if (/[a-zA-Z]/.test(s[i] || '')) { const c = s[i++]; return (v) => { if (!(c in v)) throw new Error('lettre ' + c); return v[c]; }; }
    throw new Error(`non lu : ${s.slice(i)} dans ${s}`);
  };
  const f = somme(); if (i < s.length) throw new Error(`reste ${s.slice(i)}`); return f;
};
const enX = (tex) => { const f = lire(tex); return (x) => f({ x }); };
const derivee = (f) => (x) => (f(x + 1e-5) - f(x - 1e-5)) / 2e-5;
const egales = (f, g, X = [0.7, 1.9, 3.1]) => X.every((x) => Math.abs(f(x) - g(x)) < 1e-4 * Math.max(1, Math.abs(g(x))));
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d) * (d < 0 ? -1 : 1); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const poly = (c) => c.map((a, i) => (a ? `${a < 0 ? '-' : '+'}${Math.abs(a)}${['', 'x', 'x^2', 'x^3'][c.length - 1 - i]}` : '')).join('').replace(/^\+/, '') || '0';

module.exports = {
  // dérivée numérique de F en trois points, puis coefficients du trinôme
  'Retrouver une fonction dont on connaît une primitive': (q, o) => {
    const f = derivee(enX(o.grab(q.statement, /F\(x\) = (.*?)\$/)[1])), [u, v, w] = [-1, 0, 1].map((x) => Math.round(f(x) * 1e4) / 1e4);
    return poly([(u + w) / 2 - v, (w - u) / 2, v]);
  },
  "Primitive d'une fonction usuelle": (q, o) => { const f = enX(o.grab(q.statement, /f\(x\) = (.*?)\$/)[1]); return q.options.map((t) => egales(derivee(enX(t.split('=')[1])), f)); },
  "Pente d'une tangente à la courbe d'une primitive": (q) => { const [a, b, c, d] = label(q).match(/A\((-?\d+) ; (-?\d+)\).*B\((-?\d+) ; (-?\d+)\)/).slice(1).map(Number); return irr(d - b, c - a); },
  // même accroissement pour F et pour G
  'Deux primitives de la même fonction': (q, o) => { const l = (k) => o.grab(q.statement, new RegExp(`\\| \\$${k}\\(x\\)\\$ \\| \\$(-?\\d+)\\$ \\| (?:\\$(-?\\d+)\\$|\\?)`)), F = l('F'), g = l('G'); return +g[1] + (F[2] - F[1]); },
  // vitesse annoncée par la phrase, comparée à celle que donne chaque équation pour plusieurs couples (t ; y)
  'Traduire une phrase par une équation différentielle': (q, o) => {
    const s = q.statement, n = (re) => o.num(o.grab(s, re)[1]);
    const v = /par minute/.test(s) ? ((d) => () => d)(n(/reçoit \$(\d+)\$/)) : /écart/.test(s) ? ((k, T) => ({ y }) => k * (T - y))(n(/égale à \$([\d{},]+)\$/), n(/pièce, \$(\d+)\$/)) : ((k) => ({ y }) => (/diminue/.test(s) ? -k * y : k * y))(n(/égale à \$([\d{},]+)\$/));
    return q.options.map((t) => /^\$y' =/.test(t) && [[1, 5], [3, 8], [6, 12.5]].every(([t0, y]) => Math.abs(lire(t.split('=')[1])({ t: t0, y }) - v({ t: t0, y })) < 1e-9));
  },

  // aire sous la courbe de la vitesse, jusqu'à l'instant où elle s'annule
  'Distance parcourue pendant un freinage': (q, o) => { const v = lire(o.grab(q.statement, /v\(t\) = (.*?)\$/)[1]); let T = 0; while (v({ t: T }) > 1e-9) T++; if (T !== +o.grab(q.statement, /au bout de \$(\d+)\$ secondes/)[1]) throw new Error('durée'); return Math.round(o.simpson((t) => v({ t }), 0, T) * 1e6) / 1e6; },
  "Reconnaître des solutions de $y' = ay$": (q, o) => { const k = +o.grab(q.statement, /y' = (-?\d+)y\$/)[1]; return o.multi(q, (t) => { const f = enX(t.match(/mapsto (.*?)\$/)[1]); return egales(derivee(f), (x) => k * f(x), [-0.8, 0.3, 1.1]); }); },
  // chaque courbe est décrite par trois points : elle doit avoir la bonne ordonnée en 0 et avancer comme une solution calculée pas à pas
  "Courbe d'une solution de $y' = ay$": (q, o) => {
    const p = lire(o.grab(q.statement, /y' = (.*?)\$/)[1]), y0 = +o.grab(q.statement, /y\(0\) = (-?\d+)\$/)[1];
    const suit = (h) => { let y = y0; for (let i = 0; i < 1e4; i++) y += h / 1e4 * p({ y: y + h / 2e4 * p({ y }) }); return y; }, bons = [suit(-0.5), y0, suit(0.5)];
    const P = Object.fromEntries([...label(q).matchAll(/Courbe (\d) : elle passe par ([^.]*)/g)].map((m) => [m[1], [...m[2].matchAll(/ ; (-?[\d,]+)\)/g)].map((x) => o.num(x[1]))]));
    if (Object.keys(P).length !== 4) throw new Error('quatre courbes attendues');
    return q.options.map((t) => P[t.match(/\d/)[0]].every((y, i) => Math.abs(y - bons[i]) < 0.01));
  },
  "Deux pas de la méthode d'Euler": (q, o) => {
    const p = lire(o.grab(q.statement, /y' = (.*?)\$/)[1]), h = o.num(o.grab(q.statement, /h = (.*?)\$/)[1]), fin = o.num(o.grab(q.statement, /approchée de \$f\((.*?)\)\$/)[1]); let y = +o.grab(q.statement, /f\(0\) = (-?\d+)\$/)[1];
    for (let x = 0; x < fin - 1e-9; x += h) y += h * p({ y });
    return Math.round(y * 1e6) / 1e6;
  },

  // la courbe est une parabole : trois points de la description la donnent, le quatrième contrôle ; F est calculée comme une aire
  "Extremum d'une primitive": (q, o) => {
    const P = [...label(q).matchAll(/\((-?[\d,]+) ; (-?[\d,]+)\)/g)].map((m) => [o.num(m[1]), o.num(m[2])]), [A, B] = o.grab(q.statement, /\[(-?\d+) ; (-?\d+)\]/).slice(1).map(Number);
    const f = (x) => P.slice(0, 3).reduce((s, [a, b], i) => s + b * P.slice(0, 3).reduce((p, [c], j) => (i === j ? p : p * (x - c) / (a - c)), 1), 0);
    if (P.length !== 4 || Math.abs(f(P[3][0]) - P[3][1]) > 1e-9 || P[0][0] !== A || P[3][0] !== B) throw new Error('courbe');
    const s = /\*\*maximale\*\*/.test(q.statement) ? 1 : -1; let mieux = [A, 0];
    for (let x = A + 0.25; x <= B + 1e-9; x += 0.25) { const v = s * o.simpson(f, A, x, 40); if (v > mieux[1] + 1e-9) mieux = [x, v]; }
    if (mieux[0] === A || mieux[0] === B) throw new Error('extremum au bord');
    return mieux[0];
  },
  // la température est simulée à partir de l'équation, par très petits pas
  'Quand la température atteint-elle une valeur donnée ?': (q, o) => {
    const p = lire(o.grab(q.statement, /y' = (.*?)\$/)[1]), [y0, m] = [/à \$(\d+)\$ °C/, /atteint-elle \$(\d+)\$|atteint-il \$(\d+)\$/].map((re) => { const g = o.grab(q.statement, re); return +(g[1] || g[2]); });
    let y = y0, t = 0; const dt = 1e-3, s = Math.sign(m - y0);
    while (s * (m - y) > 0) { const k1 = p({ y }), k2 = p({ y: y + dt * k1 }); y += dt * (k1 + k2) / 2; t += dt; if (t > 200) throw new Error('jamais atteint'); }
    return Math.round(t);
  },
  'Démonstration du cours à reconstituer': (q, o) => o.ordre(q, /deux primitives/.test(q.statement.split('**A.**')[0]) ? [/On pose \$H/, /H' = G' - F'/, /donc \$H' = 0/, /il existe un réel/, /G\(x\) = F\(x\) \+ C/]
    : /toute solution/.test(q.statement) ? [/On pose \$g\(x\)/, /On dérive ce produit/, /donc \$g'\(x\) = 0/, /est constante, égale/, /on tire \$f\(x\)/]
      : [/une solution constante/, /en posant \$g/, /On calcule \$g'/, /On reconnaît \$g'/, /on conclut/]),

  // essais : la dérivée numérique de (ax + b)e^{kx} doit être f
  'Primitive de la forme $(ax + b)e^{kx}$': (q, o) => {
    const f = enX(o.grab(q.statement, /f\(x\) = (.*?)\$/)[1]), k = lire(o.grab(q.statement, /\(ax \+ b\)e\^\{(.*?)\}\$/)[1])({ x: 1 }), bons = [];
    for (let a = -6; a <= 6; a++) for (let b = -7; b <= 7; b++) if (egales(derivee((x) => (a * x + b) * Math.exp(k * x)), f, [-0.5, 0.2, 0.9])) bons.push(`(${a};${b})`);
    if (bons.length !== 1) throw new Error(`${bons.length} couples`);
    return bons[0];
  },
  // F' est proportionnelle à lambda : on compare la dérivée de u^(n+1) à f
  "Primitive d'une forme $u'u^n$": (q, o) => { const f = enX(o.grab(q.statement, /f\(x\) = (.*?)\$/)[1]), g = derivee(enX(o.grab(q.statement, /\\lambda(\(.*?)\$/)[1])), r = [0.4, 0.9, 1.3].map((x) => f(x) / g(x)); if (Math.max(...r) - Math.min(...r) > 1e-6) throw new Error('pas proportionnelles'); for (let d = 1; d <= 60; d++) if (Math.abs(r[0] * d - Math.round(r[0] * d)) < 1e-6) return irr(Math.round(r[0] * d), d); return NaN; },
  // température de la pièce : l'écart diminue dans le même rapport d'une mesure à la suivante
  'Température de la pièce à partir de trois mesures': (q, o) => { const [, a, b, c] = o.grab(q.statement, /de \$(\d+)\$ °C, puis de \$(\d+)\$ .*? et de \$(\d+)\$/).map(Number), T = []; for (let t = 0; t < c; t++) if (Math.abs((b - t) * (b - t) - (a - t) * (c - t)) < 1e-9) T.push(t); if (T.length !== 1) throw new Error('température'); return T[0]; },
  // intersection des tangentes à deux solutions, contrôlée avec une troisième
  'Point commun à toutes les tangentes en 0': (q, o) => {
    const p = lire(o.grab(q.statement, /y' = (.*?)\$/)[1]), [u, v, w] = [1, 5, -3].map((c) => ({ c, s: p({ y: c }) })), x = (v.c - u.c) / (u.s - v.s), y = u.c + u.s * x;
    if (Math.abs(w.c + w.s * x - y) > 1e-9) throw new Error('non concourantes');
    return `(${String(x).replace('.', ',')};${String(y).replace('.', ',')})`;
  },
  // bilan pendant une très courte durée, pour deux masses de départ
  'Mettre une cuve en équation': (q, o) => {
    const [, V, c, d] = o.grab(q.statement, /contient \$(\d+)\$ litres.*?à \$(\d+)\$ g .*?raison de \$(\d+)\$ litres/).map(Number), dt = 1e-3, vitesse = (Q) => (Q - Q / V * d * dt + c * d * dt - Q) / dt, b = vitesse(0), a = (vitesse(1000) - b) / 1000, r = (x) => String(+x.toFixed(6)).replace('.', ',');
    return `(${r(a)};${r(b)})`;
  }
};
