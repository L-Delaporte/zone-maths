'use strict';
/** N3 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
/** Écriture LaTeX d'un nombre, avec ou sans puissance : « 2{,}5 \times 10^{-3} », « 3^{4} », « 45\,000 » */
const lire = (s) => {
  const t = String(s).replace(/\\,/g, '').replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/[{}$ ]/g, '').replace(/−/g, '-');
  return t.split('*').reduce((p, f) => { const m = f.match(/^(-?)(\(?)(-?[\d.]+)\)?(?:\^(-?\d+))?$/); if (!m) throw new Error('illisible : ' + s); let v = 1; const b = Number(m[3]), n = m[4] === undefined ? 1 : Number(m[4]); for (let i = 0; i < Math.abs(n); i++) v = n < 0 ? v / b : v * b; return p * (m[1] ? -v : v); }, 1);
};
/** Longueurs mesurées, en mètres : la puissance de 10 attendue s'en déduit (a < 5 ou a ≥ 5) */
const MESURES = [[/atome/, 1.1e-10], [/virus/, 1.1e-7], [/bactérie/, 2e-6], [/globule/, 7.2e-6], [/cheveu/, 7e-5], [/épingle/, 1.5e-3], [/doigt/, 1.6e-2], [/enfant/, 1.3], [/football/, 105], [/Everest/, 8849], [/France/, 973e3],
  [/diamètre de la Terre/, 12742e3], [/la Lune/, 384400e3], [/diamètre du Soleil/, 1391400e3], [/au Soleil/, 149597870.7e3]];
const ordre = (x) => { let n = 0; while (x >= 10) { x /= 10; n++; } while (x < 1) { x *= 10; n--; } return x < 5 ? n : n + 1; };
const mesure = (t) => MESURES.find(([r]) => r.test(t))[1];
const expo = (t) => Number(t.match(/10\^\{(-?\d+)\}/)[1]);

module.exports = {
  // on multiplie la base par elle-même jusqu'à retrouver le dénominateur
  'Une puissance d\'exposant négatif': (q) => {
    const d = q.statement.match(/Écrire \$(\d+)\^\{-(\d+)\}\$/);
    if (d) { let v = 1; for (let i = 0; i < d[2]; i++) v *= d[1]; return `1/${v}`; }
    const [, v, a] = q.statement.match(/dfrac\{1\}\{(\d+)\}\$ sous la forme \$(\d+)\^k/).map(Number);
    let k = 0, x = 1; while (x > 1 / v + 1e-12) { x /= a; k--; }
    return k;
  },
  'Des puissances négatives ?': (q, o) => o.multi(q, (t) => lire(t) < 0),
  'Écriture scientifique, ou presque': (q, o) => o.multi(q, (t) => { const m = t.match(/^\$-?(\d+)(\{,\}\d+)? \\times 10\^\{-?\d+\}\$$/); return !!m && m[1].length === 1 && m[1] !== '0'; }),
  'L\'ordre de grandeur d\'une longueur': (q) => (/Quelle longueur/.test(q.statement) ? q.options.map((c) => ordre(mesure(c)) === expo(q.statement)) : q.options.map((c) => expo(c) === ordre(mesure(q.statement)))),
  // on avance d'une graduation à la fois sur l'échelle décrite
  'Lire une échelle en puissances de 10': (q) => {
    const P = [...q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').matchAll(/ sur 10 exposant (-?\d+)/g)].map((m) => Number(m[1]));
    if (P.length === 2) { let v = 1; for (let i = Math.min(...P); i < Math.max(...P); i++) v *= 10; return v; }
    const [, n, sens] = q.statement.match(/environ (\$[\d\\,]+\$) fois plus (grande|petite)/);
    let x = lire(n), e = P[0]; while (x > 1) { x /= 10; e += sens === 'grande' ? 1 : -1; }
    return `10^${e}`;
  },
  'Une somme de puissances de 10': (q) => { const [, a, s, b] = q.statement.match(/A = (.+?) ([+-]) (.+?)\$/); return Math.round((lire(a) + (s === '+' ? 1 : -1) * lire(b)) * 1e6) / 1e6; },
  'Ranger des mesures en notation scientifique': (q) => {
    const L = [...q.statement.matchAll(/\| ([^|$]+) \| (\$[^$]+\$) \|/g)].map((m) => [m[1].trim(), lire(m[2])]), suite = [];
    while (L.length) { let k = 0; L.forEach((x, i) => { if (x[1] < L[k][1]) k = i; }); suite.push(L.splice(k, 1)[0][0]); }
    return suite.join(', ');
  },
  // on compare les logarithmes : la somme pour un produit, la différence pour un quotient
  'Un seul résultat possible': (q) => {
    const f = q.statement.match(/dfrac\{(.+?\})\}\{(.+?\})\}\$/), g = q.statement.match(/égal à (\$[^$]+\$)/)[1].split(' \\times '), lg = (s) => Math.log10(lire(s));
    const v = f ? lg(f[1]) - lg(f[2]) : lg(g[0]) + lg(g[1]);
    return q.options.map((c) => Math.abs(lg(c) - v) < 1e-6);
  },
  'Compter des atomes': (q) => {
    const a = lire(q.statement.match(/est d'environ (\$[^$]+\$) g/)[1]);
    if (/Quelle est sa masse/.test(q.statement)) return Math.round(a * lire(q.statement.match(/contient environ (\$[^$]+\$) atomes/)[1]) * 1e6) / 1e6;
    let v = lire(q.statement.match(/a une masse de (\$[^$]+\$) g/)[1]) / a, n = 0; while (v >= 10) { v /= 10; n++; }
    return `${String(+v.toFixed(6)).replace('.', ',')}*10^${n}`;
  },
  // on suit la surface jour après jour, en avant ou en arrière
  'Une croissance très rapide': (q) => {
    const s = q.statement, b = /double/.test(s) ? 2 : 3, r = s.match(/entre le jour \$(\d+)\$ et le jour \$(\d+)\$/);
    let v = 1;
    if (r) { for (let t = Number(r[1]); t < Number(r[2]); t++) v *= b; return v; }
    let t = Number(s.match(/bout de \$(\d+)\$ jours/)[1]); const d = Number(s.match(/dfrac\{1\}\{(\d+)\}/)[1]);
    while (v > 1 / d + 1e-9) { v /= b; t--; }
    return t;
  },
  // calcul exact en grands entiers
  'Défi : le chiffre des unités d\'une grande puissance': (q) => { const [, b, n, c] = q.statement.match(/\$(\d+)\^\{(\d+)\}\$ s'écrit avec \$(\d+)\$/), v = String(BigInt(b) ** BigInt(n)); if (v.length !== Number(c)) throw new Error('nombre de chiffres'); return v.slice(-1); },
  // le Soleil : de 1,4 milliard de mètres à quelques centimètres ; proportionnalité entre les deux objets
  'Défi : le système solaire en modèle réduit': (q) => {
    const s = q.statement, cm = lire(s.match(/c'est une? \S+ de (\$[^$]+\$) cm/)[1]), reel = lire(s.match(/maquette, c'est[\s\S]*?d?'?environ (\$[^$]+\$) m/)[1]);
    const enCm = reel * cm / 1.4e9;
    return Math.round((/en millimètres/.test(s) ? enCm * 10 : enCm / 100) * 1e6) / 1e6;
  },
  'Défi : une puissance cachée dans une somme': (q) => {
    const [, A, p] = q.statement.match(/A = (.+?)\$ sous la forme \$(\d+)\^k/), terme = (t) => t.split(' \\times ').reduce((v, f) => { const [b, n] = f.replace(/[{}]/g, '').split('^'); return v * BigInt(b) ** BigInt(n || 1); }, 1n);
    let v = A.split(/ (?=[+-] )/).reduce((s, t) => (/^- /.test(t) ? s - terme(t.slice(2)) : s + terme(t.replace(/^\+ /, ''))), 0n), k = 0;
    while (v % BigInt(p) === 0n) { v /= BigInt(p); k++; }
    if (v !== 1n) throw new Error('pas une puissance');
    return k;
  },
  // on allonge le code d'un chiffre à la fois
  'Défi : un cadenas assez long': (q) => {
    const s = q.statement, t = lire(s.match(/essai dure (\$[^$]+\$) s/)[1]), jours = [[/journée/, 1], [/semaine/, 7], [/d'une année/, 365], [/dix années/, 3650], [/siècle/, 36500]].find(([r]) => r.test(s))[1];
    let n = 0, codes = 1; while (codes * t <= jours * 86400) { codes *= 10; n++; }
    return n;
  }
};
