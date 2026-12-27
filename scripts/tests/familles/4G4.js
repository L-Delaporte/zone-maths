'use strict';
/** 4G4 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (produit scalaire, tranches, comptage). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\{,\}/g, '.').replace(/\\,/g, '');
const num = (s) => Number(s.replace(',', '.'));
const lit = (s, re) => { const m = s.match(re); if (!m) throw new Error(`introuvable : ${re} dans ${s.slice(0, 200)}`); return m.slice(1).map(num); };
/** Volume d'un solide en pointe, coupé en tranches fines : la section à la distance x du sommet est réduite de x/h */
const tranches = (B, h) => { const n = 2000; let s = 0; for (let i = 0; i < n; i++) s += B * ((i + 0.5) / n) ** 2 * h / n; return s; };
const proche = (x, y) => Math.abs(x - y) < 1e-3 * Math.max(1, Math.abs(y));

module.exports = {
  // coordonnées dans l'espace : le segment part du sommet et son produit scalaire avec deux côtés de la base est nul
  'La hauteur parmi les arêtes': (q) => {
    const noms = label(q).match(/Pavé droit (\w{8})/)[1], X = [[0, 0, 0], [5, 0, 0], [5, 4, 0], [0, 4, 0], [0, 0, 3], [5, 0, 3], [5, 4, 3], [0, 4, 3]], P = (l) => X[noms.indexOf(l)];
    const [, S, B] = texte(q).match(/sommet \$(\w)\$ et de base \$(\w{4})\$/), v = (a, b) => P(a).map((x, i) => P(b)[i] - x), dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
    return q.options.map((t) => { const [a, b] = t.replace(/[^A-Z]/g, ''); return a === S && B.includes(b) && dot(v(a, b), v(B[0], B[1])) === 0 && dot(v(a, b), v(B[1], B[2])) === 0; });
  },
  'Le solide et sa boîte': (q) => {
    const s = texte(q), petit = proche(tranches(1, 1), 1 / 3) ? 3 : 0; // nombre de petits solides dans le grand
    if (/Combien de fois/.test(s)) return petit * lit(s, /remplir \$(\d+)\$/)[0];
    const [v] = lit(s, /\$(\d+)\$ cm³/);
    return /^[\s\S]*Le volume (du cône|de la pyramide) est/.test(s) ? v * petit : /autour/.test(s) ? v - v / petit : v / petit;
  },
  'Retrouver la base d\'une pyramide': (q) => {
    const s = texte(q), [v] = lit(s, /\$(\d+)\$/);
    for (let n = 3; n < 40; n++) {
      const S = [...Array(n + 1).keys()], faces = [S.slice(0, n)], ar = new Set();
      for (let i = 0; i < n; i++) faces.push([i, (i + 1) % n, n]);
      faces.forEach((f) => f.forEach((x, i) => ar.add([x, f[(i + 1) % f.length]].sort((a, b) => a - b).join('-'))));
      if ((/arêtes\./.test(s) ? ar.size : /compte les faces/.test(s) ? faces.length + S.length : /sommets,/.test(s) ? S.length : faces.length) === v) return n;
    }
    return null;
  },
  'Quel calcul donne le volume ?': (q) => {
    const d = label(q), n = (re) => lit(d, re)[0]; let V;
    if (/^Pyramide/.test(d)) { const [, a, b] = d.match(/base : ([\d,]+) cm et ([\d,]+) cm/); V = tranches(num(a) * num(b), n(/sommet au centre de la base : ([\d,]+)/)); } else {
      const h = n(/hauteur ([\d,]+)/), r = /rayon/.test(d) ? n(/rayon de la base ([\d,]+)/) : lit(texte(q), /diamètre\*\* \$(\d+)\$/)[0] / 2;
      V = tranches(Math.PI * r * r, h);
    }
    const val = (t) => { const e = t.replace(/\$/g, '').replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/\\pi/g, String(Math.PI)).replace(/(\d+)\^2/g, '$1*$1'), m = e.match(/^\\dfrac\{(.*)\}\{(\d)\}$/), s = (m ? m[1] : e).replace(/\((\d+) \+ (\d+)\)/, (_, x, y) => String(+x + +y)); return s.split('*').reduce((p, x) => p * Number(x), 1) / (m ? +m[2] : 1); };
    return q.options.map((t) => proche(val(t), V));
  },
  'Faire tourner un triangle rectangle': (q) => { const [h, r] = lit(label(q), /KL = (\d+) cm et KM = (\d+) cm/); return Math.round(tranches(r * r, h) * 10) / 10; },
  // chaque triangle extérieur a deux côtés sur le bord : on les additionne un par un
  'Le tour d\'un patron': (q) => { const [a, b, c] = lit(label(q), /triangle extérieur : (\d+), (\d+) et (\d+)/); return [[a, b], [b, c], [c, a]].reduce((s, [x, y]) => s + x + y, 0); },
  'Changer certaines dimensions': (q) => {
    const s = texte(q), [V] = lit(s, /volume de \$(\d+)\$/); let x = 1, h = 1;
    for (const m of s.matchAll(/(double|triple|divise par \$(\d+)\$) (sa hauteur|le (?:rayon|côté))/g)) { const k = m[1] === 'double' ? 2 : m[1] === 'triple' ? 3 : 1 / +m[2]; if (m[3] === 'sa hauteur') h = k; else x = k; }
    return Math.round(V * tranches(x * x, h) / tranches(1, 1) * 100) / 100;
  },
  'Combien dans la tente ?': (q) => {
    const s = texte(q), [h] = lit(s, /hauteur est \$([\d.]+)\$/), [e] = lit(s, /moins \$([\d.]+)\$/), B = /tipi/.test(s) ? Math.PI * (lit(s, /est \$([\d.]+)\$ m, et sa/)[0] / 2) ** 2 : lit(s, /côté \$([\d.]+)\$/)[0] ** 2, V = tranches(B, h);
    let n = 0; while ((n + 1) * e <= V) n++; return n;
  },
  'Maquette d\'une pyramide d\'Égypte': (q) => { const s = texte(q), [c] = lit(s, /côté \$(\d+)\$/), [h] = lit(s, /hauteur de \$(\d+)\$/), [k] = lit(s, /représente \$(\d+)\$/); return Math.round(c * c * h / 3 / k ** 3); },
  'Après un agrandissement ou une réduction': (q, o) => {
    const [k] = lit(texte(q), /(?:multipliées|divisées) par \$(\d+)\$/), mes = (z) => ({ long: z * 7, per: 4 * z * 5, aire: (z * 5) ** 2, vol: tranches((z * 5) ** 2, z * 6) }), A = mes(1), B = mes(k);
    return o.multi(q, (t) => { if (/angles/.test(t)) return /ne changent pas/.test(t); const [n] = lit(t, /par \$(\d+)\$/), c = /périmètre/.test(t) ? 'per' : /[Aa]ire/.test(t) ? 'aire' : /volume/.test(t) ? 'vol' : 'long'; return proche(B[c] / A[c], n); });
  },
  'Le sable du sablier': (q) => {
    const s = texte(q), T = 60 * lit(s, /en \$(\d+)\$ minutes/)[0], k = /deux tiers/.test(s) ? 2 / 3 : /tiers/.test(s) ? 1 / 3 : 1 / 2, reste = T * tranches(k * k, k) / tranches(1, 1);
    return Math.round(/Dans combien/.test(s) ? reste : T - reste);
  },
  // O a pour coordonnées (AB/2 ; BC/2) : on cherche la hauteur par dichotomie
  'De l\'arête latérale au volume': (q) => {
    const s = texte(q), [a, b, c] = lit(s, /AB = (\d+)\$ cm, \$BC = (\d+)\$ cm et \$SC = ([\d.]+)\$/); let u = 0, v = c;
    for (let i = 0; i < 60; i++) { const h = (u + v) / 2; if (Math.hypot(a / 2, b / 2, h) < c) u = h; else v = h; }
    return Math.round(tranches(a * b, u) * 10) / 10;
  },
  'Des aires aux volumes': (q) => {
    const s = texte(q), aires = /ont pour aires/.test(s), [x, y] = lit(s, aires ? /aires \$(\d+)\$ cm² et \$(\d+)\$/ : /sont \$(\d+)\$ cm³ et \$(\d+)\$/), [z] = lit(s, aires ? /a un volume de \$(\d+)\$/ : /une aire de \$(\d+)\$/);
    for (let d = 1; d <= 6; d++) for (let n = d + 1; n <= 30; n++) { const e = aires ? 2 : 3; if (y * d ** e === x * n ** e) return z * n ** (5 - e) / d ** (5 - e); }
    return null;
  }
};
