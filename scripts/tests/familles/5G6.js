'use strict';
/** 5G6 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et description de la figure), par une autre voie que le générateur. */
const label = (q) => (q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1];
const nus = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const nombres = (s) => (s.replace(/\\,/g, '').replace(/\{,\}/g, ',').match(/\d+(?:,\d+)?/g) || []).map((x) => Number(x.replace(',', '.')));
const arrondi = (x) => Math.round(x * 1e6) / 1e6;
/** Valeur d'un choix : nombres, π, parenthèses, carrés, fractions, + et × */
const valeur = (t) => {
  const J = t.replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, '($1)/$2').match(/\d+|\\pi|\\times|[+()^/]/g);
  let i = 0;
  const atome = () => { const j = J[i++]; let v = j === '\\pi' ? Math.PI : Number(j); if (j === '(') { v = somme(); i++; } if (J[i] === '^') { v **= Number(J[i + 1]); i += 2; } return v; };
  const produit = () => { let v = atome(); while (J[i] === '\\times' || J[i] === '/') v = J[i++] === '/' ? v / atome() : v * atome(); return v; };
  const somme = () => { let v = produit(); while (J[i] === '+') { i++; v += produit(); } return v; };
  return somme();
};
/** Aire d'un polygone par ses sommets */
const aire = (P) => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
/** Volume par couches de 1 cm d'épaisseur */
const couches = (B, h) => { let v = 0; for (let k = 0; k < h; k++) v += B; return v; };

module.exports = {
  'Hauteur d\'un prisme couché ou debout': (q) => +label(q).match(/(?:mesurent|mesure) (\d+) cm\.$/)[1],
  'Quel solide obtient-on avec ce patron ?': (q) => {
    const d = label(q), bon = /disques/.test(d) ? /cylindre/ : /six carrés/.test(d) ? /cube/ : /six rectangles : /.test(d) ? /pavé/ : /triangles/.test(d) ? /prisme droit à base triang/ : /pentagones/.test(d) ? /prisme droit à base pentag/ : /prisme droit à base hexag/;
    return q.options.map((o) => bon.test(o));
  },
  'Quel calcul donne le volume ?': (q) => {
    const d = label(q), n = nombres(d), V = /Cylindre/.test(d) ? Math.PI * n[0] * n[0] / 4 * n[1] : couches(aire([[0, 0], [n[0], 0], [n[0], n[1]]]), n[3]);
    return q.options.map((o) => Math.abs(valeur(o) - V) < 1e-6 * V);
  },
  'Deux segments qui se recollent': (q) => {
    // on plie : chaque point du patron devient un sommet du prisme ; deux segments se recollent s'ils ont les mêmes extrémités
    const d = label(q), [, haut, bas] = d.match(/gauche à droite, (.*?) en haut et (.*?) en bas/), S = {};
    haut.split(', ').forEach((p, i) => { S[p] = `h${i % 3}`; });
    bas.split(', ').forEach((p, i) => { S[p] = `b${i % 3}`; });
    for (const m of d.matchAll(/triangle de sommets (\w), (\w) et (\w)/g)) { const c = S[m[1]][0]; S[m[3]] = c + [0, 1, 2].find((k) => ![S[m[1]], S[m[2]]].includes(c + k)); }
    const cle = (s) => { const m = s.match(/\[(\w)(\w)\]/); return [S[m[1]], S[m[2]]].sort().join('-'); };
    const but = cle(q.statement.match(/recolle avec (\$\[\w\w\]\$)/)[1]);
    return q.options.map((o) => cle(o) === but);
  },
  'Des égalités de volumes à trier': (q, o) => {
    const ml = { 'mL': 1, 'cm³': 1, 'cL': 10, 'L': 1000, 'dm³': 1000, 'm³': 1e6 };
    return o.multi(q, (t) => { const m = t.match(/\$([^$]*)\$ (\S+) \$= ([^$]*)\$ ([a-zA-Z]+³?)/); return Math.abs(nombres(m[1])[0] * ml[m[2]] - nombres(m[3])[0] * ml[m[4]]) < 1e-6; });
  },
  'Volume d\'un prisme à base composée': (q) => {
    const d = label(q), n = nombres(d);
    if (/forme d'un L/.test(d)) { const [W, H, w, y, h] = n; return couches(aire([[0, 0], [W, 0], [W, H - y], [W - w, H - y], [W - w, H], [0, H]]), h); }
    const [w, m, t, h] = n;
    return couches(aire([[0, 0], [w, 0], [w, m], [w / 2, t], [0, m]]), h);
  },
  // en dm³, puis en m³
  'Volume avec deux unités de longueur': (q) => { const [a, b, e] = nombres(nus(q.statement)); return arrondi(a * 10 * (b * 10) * (e / 10) / 1000); },
  // on remplit demi-centimètre par demi-centimètre
  'Jusqu\'où monte l\'eau ?': (q) => { const [a, b, H, n] = nombres(nus(q.statement)); let e = 0; while (a * b * e < 1000 * n) e += 0.5; if (e >= H || a * b * e !== 1000 * n) throw new Error('déborde ou ne tombe pas juste'); return e; },
  // le jus occupe la même part de la brique dans les deux positions
  'La brique de jus que l\'on couche': (q) => { const [a, , H, x] = nombres(nus(q.statement)); return arrondi(x / H * a); },
  'Transvaser l\'eau d\'un vase dans un autre': (q) => { const [r, h, R] = nombres(nus(q.statement)); return arrondi(h * (r / R) * (r / R)); },
  'La plus grande boîte sans couvercle': (q) => { const [A, B] = nombres(nus(q.statement)); let m = 0; for (let x = 1; 2 * x < Math.min(A, B); x++) m = Math.max(m, couches((A - x - x) * (B - x - x), x)); return m; },
  'Du patron au volume': (q) => {
    const [P, h, a, c] = nombres(label(q)), b = P - a - c;
    if (Math.abs(a * a + b * b - c * c) > 1e-9) throw new Error('triangle non rectangle');
    return couches(aire([[0, 0], [a, 0], [0, b]]), h);
  },
  'Une pièce faite de deux cylindres': (q) => {
    const n = nombres(nus(q.statement)), v = (d, h) => Math.PI * d * d / 4 * h;
    return Math.round((/gâteau/.test(q.statement) ? v(n[0], n[1]) + v(n[2], n[3]) : v(n[1], n[0]) - v(n[2], n[0])) / Math.PI);
  }
};
