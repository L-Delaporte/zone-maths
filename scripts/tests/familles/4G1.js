'use strict';
/** 4G1 : chaque réponse est retrouvée d'après le seul énoncé affiché (et la description des figures), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/&#39;/g, "'");
const nu = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const nombres = (s) => [...s.replace(/\{,\}/g, '.').matchAll(/\d+(?:\.\d+)?/g)].map((m) => +m[0]);
/** Longueur cherchée pas à pas, au dixième : le premier dixième dont le milieu suivant dépasse la cible au carré */
const auDixieme = (carre) => { let k = 0; while ((2 * k + 1) ** 2 < 400 * carre) k++; return k / 10; };
const val = (t) => { // valeur d'un choix : √(x² ± y²), x² ± y² ou x ± y
  const m = t.match(/(\\sqrt\{)?(\d+)(\^2)? ([+-]) (\d+)/), c = (x) => (m[3] ? x * x : x), v = m[4] === '+' ? c(+m[2]) + c(+m[5]) : c(+m[2]) - c(+m[5]);
  return m[1] ? Math.sqrt(v) : v;
};

module.exports = {
  // le plus grand carré est exactement recouvert par les deux autres : on essaie les aires une à une
  "L'aire du troisième carré": (q) => {
    const [, x, y, z] = label(q).match(/angle droit : (.*?) et (.*?)\. Carré construit sur l'hypoténuse : (.*?)\./), n = (s) => (/inconnue/.test(s) ? null : parseInt(s, 10));
    for (let k = 1; k < 400; k++) { const [a, b, c] = [x, y, z].map((s) => n(s) || k); if (c - a - b === 0) return k; }
    return null;
  },
  // le sommet de l'angle droit est au milieu du nom de l'angle : l'hypoténuse évite ce sommet et reste dans le triangle
  "Trouver l'hypoténuse dans une figure": (q, o) => {
    const t = o.grab(nu(q.statement), /hypoténuse du triangle \$([A-Z]{3})\$/)[1], a = label(q).match(/Angles droits : (.*)\./)[1].split(', ').find((x) => [...x].every((l) => t.includes(l)));
    return q.options.map((c) => { const [x, y] = c.replace(/[^A-Z]/g, ''); return x !== a[1] && y !== a[1] && t.includes(x) && t.includes(y); });
  },
  'Peut-on utiliser le théorème de Pythagore ?': (q, o) => o.multi(q, (t) => {
    if (/perpendiculaires|trois sommets d'un (carré|rectangle)/.test(t)) return true;
    const d = [...t.matchAll(/(\d+)\^\\circ/g)].map((m) => +m[1]);
    return d.length === 2 && 180 - d[0] - d[1] === 90;
  }),
  "Longueur d'un segment sur un quadrillage": (q) => { const [, x, y] = label(q).match(/lignes : (\d+) carreaux en largeur et (\d+) en hauteur/).map(Number); return auDixieme(x * x + y * y); },
  // on place les points, puis on compare chaque calcul à la distance mesurée sur ce plan
  'Quel calcul donne la longueur cherchée ?': (q) => {
    const s = nu(q.statement), [x, y] = nombres(s); let d;
    if (/mât|drone|voilier/.test(s)) d = Math.hypot(x, y);
    else { let bas = 0, haut = x; for (let i = 0; i < 60; i++) { const m = (bas + haut) / 2; if (Math.hypot(m, y) < x) bas = m; else haut = m; } d = bas; }
    return q.options.map((c) => Math.abs(val(c) - d) < 1e-6);
  },
  // le bon choix ferme un triangle dont l'angle est droit, à un degré près
  'Une longueur possible, sans calculer': (q) => {
    const s = nu(q.statement), f = s.match(/rectangle en \$([A-Z])\$/)[1], L = {}; for (const m of s.matchAll(/\$([A-Z]{2}) = (\d+)\$/g)) L[m[1]] = +m[2];
    const [t] = s.match(/\$\[([A-Z]{2})\]\$/).slice(1), cotes = Object.keys(L);
    return q.options.map((c) => {
      const v = nombres(c)[0], X = (n) => (n === t ? v : L[n]), hyp = [...cotes, t].find((n) => !n.includes(f)), [p, r] = [...cotes, t].filter((n) => n !== hyp).map(X), h = X(hyp);
      if (h >= p + r - 1e-9 || h <= Math.abs(p - r)) return false;
      return Math.abs(Math.acos((p * p + r * r - h * h) / (2 * p * r)) * 180 / Math.PI - 90) < 2;
    });
  },
  // aire par la formule des trois côtés
  "Aire d'un triangle isocèle": (q) => { const [c, b] = nombres(label(q)), p = (2 * c + b) / 2; return Math.round(Math.sqrt(p * (p - c) * (p - c) * (p - b))); },
  'Théorème ou réciproque ?': (q) => {
    const s = nu(q.statement), longueurs = [...s.matchAll(/[A-Z]{2} = \d+/g)].length, angles = /mesure \$\d+\^/.test(s), droit = /est rectangle en|est un rectangle/.test(s);
    const but = angles ? /somme des angles/ : longueurs === 3 ? /^La réciproque/ : droit ? /^Le théorème/ : /^Aucun/;
    return q.options.map((c) => but.test(c));
  },
  'Un programme qui teste un triangle': (q, o) => o.multi(q, (t) => { const [x, y, z] = nombres(t); let s = 0; for (let i = 0; i < x; i++) s += x; for (let i = 0; i < y; i++) s += y; return s === z * z; }),
  // on essaie tous les points de l'arête commune, au centième
  "Le plus court chemin d'une fourmi": (q) => {
    const [h, p, r] = nombres(label(q)); let min = Infinity;
    for (let k = 0; k <= h * 200; k++) min = Math.min(min, Math.hypot(p, k / 200) + Math.hypot(r, h - k / 200));
    return Math.round(min * 100) / 100;
  },
  // hauteur cherchée millimètre par millimètre
  "L'échelle qui glisse": (q) => {
    const s = nu(q.statement), [l, x, d] = nombres(s).map((v) => Math.round(v * 1000)), y = (z) => { let k = 0; while (Math.hypot(z, k) < l - 1e-7) k++; return k; };
    return Math.abs(y(x) - y(/éloigne/.test(s) ? x + d : x - d)) / 1000;
  },
  'Un triangle rectangle, deux possibilités': (q) => { const [a, b] = nombres(nu(q.statement)).sort((x, y) => x - y), t = (v) => String(v).replace('.', ','); return `${t(auDixieme(b * b - a * a))};${t(auDixieme(a * a + b * b))}`; }
};
