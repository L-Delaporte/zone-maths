'use strict';
/** TA9 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (valeurs approchées, balayage). */
const PI = Math.PI;
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const net = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\\d?frac/g, '\\frac').replace(/\{,\}/g, '.').replace(/\\left|\\right/g, '');
/** Formule LaTeX simple en fonction JavaScript de la variable v */
const fonction = (tex, v, extra = '') => {
  let s = tex.replace(/\{,\}/g, '.').replace(/\\left|\\right|\\,/g, '').replace(/\\d?frac/g, '\\frac');
  for (let i = 0; i < 4; i++) s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '((($1))/($2))');
  s = s.replace(/\\cos/g, 'C').replace(/\\sin/g, 'S').replace(/\\pi/g, 'p').replace(/\\times/g, '*').replace(/\s+/g, '');
  s = s.replace(new RegExp(`([\\d)p${v}${extra}])(?=[CSp(${v}${extra}])`, 'g'), '$1*');
  return new Function(v, ...(extra ? [extra] : []), 'const C = Math.cos, S = Math.sin, p = Math.PI; return ' + s + ';');
};
const pres = (a, b, e = 1e-6) => Math.abs(a - b) < e;
const irr = (x) => { for (let d = 1; d < 400; d++) if (pres(x * d, Math.round(x * d), 1e-7)) return d === 1 ? String(Math.round(x * d)) : `${Math.round(x * d)}/${d}`; return null; };
const extremes = (f, a, b, n = 40000) => { let lo = Infinity, hi = -Infinity; for (let i = 0; i <= n; i++) { const y = f(a + (b - a) * i / n); if (y < lo) lo = y; if (y > hi) hi = y; } return [lo, hi]; };
const FCT = (q) => net(q).match(/f\(x\) = ([^$]*)\$/)[1];

/** Vérité d'une affirmation, par essais numériques */
const vrai = (t) => {
  const s = t.replace(/\\d?frac/g, '\\frac').replace(/\\left|\\right/g, '');
  let m = s.match(/L'équation \$\\(cos|sin)\(x\) = \\frac\{(\d+)\}\{(\d+)\}\$ a (deux|une seule)/);
  if (m) { let n = 0; const f = (x) => Math[m[1]](x) - m[2] / m[3]; for (let i = 0; i < 6000; i++) if (f(2 * PI * (i + 0.37) / 6000) * f(2 * PI * (i + 1.37) / 6000) < 0) n++; return n === (m[4] === 'deux' ? 2 : 1); }
  m = s.match(/fonction \$\\(cos|sin)\$ est (dé)?croissante sur \$\[(.*?) ; (.*?)\]/);
  if (m) { const [a, b] = [m[3], m[4]].map((z) => fonction(z, 'z')(0)); for (let i = 0; i < 500; i++) { const d = Math[m[1]](a + (b - a) * (i + 1) / 500) - Math[m[1]](a + (b - a) * i / 500); if (m[2] ? d > 0 : d < 0) return false; } return true; }
  m = s.match(/Pour tout réel \$x\$, \$(.*?) = (.*?)\$/);
  if (m) { const g = (z) => fonction(z.replace('(-x)', '((-1)*x)').replace(/^-/, '(-1)*'), 'x'); return [0.3, 1.1, 2.4, -0.7].every((x) => pres(g(m[1])(x), g(m[2])(x))); }
  m = s.match(/mapsto (.*?)\$ a pour maximum \$(\d+)\$/);
  if (m) return pres(extremes(fonction(m[1], 'x'), 0, 2 * PI)[1], +m[2], 1e-3);
  m = s.match(/période de \$x \\mapsto (.*?)\$ est \$(.*?)\$/);
  if (m) { const f = fonction(m[1], 'x'), T = fonction(m[2], 'z')(0), per = (P) => [0.2, 1.3, 2.9].every((x) => pres(f(x + P), f(x))); return per(T) && ![2, 3, 4, 5, 6, 7, 9, 16, 25, 36].some((d) => per(T / d)); }
  throw new Error('affirmation non reconnue : ' + t);
};

module.exports = {
  // on avance vraiment le point sur le cercle
  'Sens de variation lu sur le cercle': (q) => {
    const d = label(q), t = PI / 180 * (/en haut à droite/.test(d) ? 45 : /en haut à gauche/.test(d) ? 135 : /en bas à gauche/.test(d) ? 225 : 315), u = t + (/sens direct/.test(d) ? 0.01 : -0.01);
    const mot = (f) => (f(u) > f(t) ? 'augmente' : 'diminue');
    return q.options.map((c) => c.includes(`\\cos(x)$ ${mot(Math.cos)}`) && c.includes(`\\sin(x)$ ${mot(Math.sin)}`));
  },
  'Maximum ou minimum sans dériver': (q) => Math.round(extremes(fonction(FCT(q), 'x'), 0, 2 * PI)[/le maximum/.test(q.statement) ? 1 : 0] * 1000) / 1000,
  'Coefficient retrouvé à partir de la période': (q) => {
    const s = net(q), r = s.match(/T = ([^$]*)\$/), T = r ? fonction(r[1], 'z')(0) : +s.match(/\$(\d+)\$ (?:s|h|min)\./)[1];
    // plus petit a > 0 tel que cos(aT) = 1, parmi les candidats usuels
    const pas = r ? 1 : PI;
    for (const c of [...Array(400).keys()].map((i) => (i + 1) / 60).concat([...Array(200).keys()].map((i) => (i + 1) / 63))
      .sort((a, b) => a - b)) if (pres(Math.cos(c * pas * T), 1, 1e-9)) { const k = irr(c); return r ? k : (([n, d]) => `${n === '1' ? '' : n}π${d ? `/${d}` : ''}`)(k.split('/')); }
    return null;
  },
  'Images obtenues avec la parité et la période': (q) => {
    const s = net(q), T = +s.match(/période \$(\d+)\$/)[1], pr = /\*\*paire/.test(s) ? 1 : -1, f = {};
    for (const [, x, y] of s.matchAll(/f\((\d)\) = (-?\d+)/g)) for (let k = -60; k <= 60; k++) { f[+x + k * T] = +y; f[-x + k * T] = pr * y; }
    const [, a, b] = s.match(/Calculer \$f\((\d+)\) \+ f\((\d+)\)/); return f[a] + f[b];
  },
  'Tangente au point d\'abscisse 0': (q) => { const f = fonction(FCT(q).replace(/^-(?=\\)/, '(-1)*'), 'x'), h = 1e-5, m = Math.round((f(h) - f(-h)) / (2 * h) * 1000) / 1000, p = Math.round(f(0) * 1000) / 1000; return `y=${m === 1 ? '' : m === -1 ? '-' : m}x${p > 0 ? '+' : ''}${p}`; },
  'Moyenne et amplitude lues sur une courbe': (q) => { const d = label(q), hi = +d.match(/sommets sont tous à la hauteur (\d+)/)[1], lo = +d.match(/creux à la hauteur (\d+)/)[1]; for (let m = 0; m <= 30; m += 0.5) for (let A = 0.5; A <= 30; A += 0.5) if (m + A === hi && m - A === lo) return `(${String(m).replace('.', ',')};${String(A).replace('.', ',')})`; return null; },
  'Affirmations sur sinus et cosinus': (q, o) => o.multi(q, vrai),
  // balayage du temps : instants où la fonction traverse la valeur
  'Instant où une valeur est atteinte': (q) => {
    const s = net(q), f = fonction(s.match(/\(t\) = ([^$]*)\$\$/)[1].trim(), 't'), y = +s.match(/fois\*\* (?:à )?\$(\d+)\$/)[1], l = [];
    for (let i = 0; i < 48000 && l.length < 2; i++) { const a = i / 1000 + 0.0003, b = a + 0.001; if ((f(a) - y) * (f(b) - y) < 0) l.push(Math.round((a + b) / 2 * 100) / 100); }
    return l[/deuxième fois/.test(s) ? 1 : 0];
  },
  'Vitesse à laquelle les jours changent': (q) => { const s = net(q), D = fonction(s.match(/D\(n\) = ([^$]*)\$\$/)[1].trim(), 'n'), n = +s.match(/\(\$n = (\d+)\$\)/)[1]; return Math.round((D(n + 0.01) - D(n - 0.01)) / 0.02 * 600) / 10; },
  'Programme qui compte des heures de marée': (q) => {
    const s = q.statement.replace(/&lt;/g, '<').replace(/&gt;/g, '>'), N = +s.match(/range\((\d+)\)/)[1], [, m, A, fn] = s.match(/h = (\d+) \+ (\d+)\*(cos|sin)\(pi\*t\/6\)/), [, op, v] = s.match(/if h ([<>]) ([\d.]+):/); let n = 0;
    for (let t = 0; t < N; t++) { const h = +m + A * Math[fn](PI * t / 6); if (op === '>' ? h > +v : h < +v) n++; } return n;
  },
  // l'ordre : chaque étape reprend un objet introduit par la précédente
  'Démonstration sur une fonction trigonométrique': (q, o) => o.ordre(q, /croissante sur/.test(q.statement) && /encadrement/.test(q.statement) ? [/est dérivable/, /Le sinus qui apparaît/, /cet encadrement/, /Le plus petit de ces/] : /est paire/.test(q.statement) ? [/On remplace/, /Comme \$\\sin\$ est impaire/, /deux signes moins/, /On reconnaît/] : [/On calcule/, /On développe/, /apparu ne change pas/, /Ce résultat est/]),
  'Gouttière qui contient le plus d\'eau': (q) => {
    const s = net(q), c = +s.match(/égales de \$(\d+)\$ cm/)[1]; let best = 0, th = 0;
    // aire du trapèze calculée par sa géométrie, sans la formule de l'énoncé
    for (let i = 0; i <= 90000; i++) { const t = PI / 2 * i / 90000, h = c * Math.sin(t), g = c + 2 * c * Math.cos(t), S = (c + g) / 2 * h; if (S > best) { best = S; th = t; } }
    return /largeur de l'ouverture/.test(s) ? Math.round((c + 2 * c * Math.cos(th)) * 100) / 100 : /profondeur/.test(s) ? Math.round(c * Math.sin(th) * 10) / 10 : Math.round(best);
  },
  // simulation du tour, instant par instant
  'Durée passée à une certaine hauteur': (q) => {
    const s = net(q), R = +s.match(/rayon \$(\d+)\$/)[1], T = +s.match(/un tour en \$(\d+)\$/)[1], b = +s.match(/plus bas est à \$(\d+)\$/)[1], n = /un tour complet/.test(s) ? 1 : +s.match(/\$(\d+)\$ tours complets/)[1], [, sens, H] = s.match(/à (plus|moins) de \$(\d+)\$ m du sol/), N = 60000; let k = 0;
    for (let i = 0; i < N; i++) { const h = b + R - R * Math.cos(2 * PI * n * (i + 0.5) / N); if (sens === 'plus' ? h > +H : h < +H) k++; }
    return Math.round(k / N * n * T * 100) / 100;
  },
  'Valeur limite pour une fonction toujours monotone': (q) => {
    const s = net(q), g = fonction(FCT(q).replace(/^mx/, '0*x'), 'x'), h = 1e-5, [lo, hi] = extremes((x) => (g(x + h) - g(x - h)) / (2 * h), 0, 6 * PI, 90000);
    return irr(Math.round((/décroissante/.test(s) ? -hi : -lo) * 6000) / 6000 === 0 ? 0 : Math.round((/décroissante/.test(s) ? -hi : -lo) * 6) / 6);
  },
  'Période d\'une somme': (q) => { const f = fonction(FCT(q), 'x'); for (let i = 1; i <= 24 * 60; i++) { const k = i / 60; if ([0.13, 0.71, 1.9, 3.3, 5.7].every((x) => pres(f(x + k * PI), f(x), 1e-7))) return irr(k); } return null; }
};
