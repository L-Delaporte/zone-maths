'use strict';
/** 4N2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const FR = /\\dfrac\{(\d+)\}\{(\d+)\}/g;
const frs = (s) => [...s.matchAll(FR)].map((m) => [+m[1], +m[2]]);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');

module.exports = {
  // aire : on compare la valeur de chaque choix à la part de cases bleues
  'Produit lu sur un rectangle partagé': (q) => {
    const [b, d, a, , c] = label(q).match(/\d+/g).map(Number);
    return q.options.map((o) => { const [[n, m], [u, v]] = frs(o); return / \\times /.test(o) && n * d * c / d === a * c && n === a && m === b && u === c && v === d; });
  },
  'Quotient lu sur une bande': (q, o) => { const [[n, d]] = frs(q.statement), L = o.num(o.grab(q.statement, /longueur \$(\d+)\$ est/)[1]); let k = 0; while (k * n < L * d) k++; return k; },
  'Choisir la bonne opération': (q) => { const op = /de cette partie/.test(q.statement) ? '\\times' : /ensemble/.test(q.statement) ? '+' : '\\div'; return q.options.map((o) => o.includes(op)); },
  'Plus grand que le nombre de départ, sans calculer': (q, o) => { const n = +o.grab(q.statement, /plus grands que \$(\d+)\$/)[1]; return o.multi(q, (t) => { const [[a, b]] = frs(t); return (/div/.test(t) ? n * b / a : n * a / b) > n; }); },
  'Lire une fraction sur une droite graduée': (q) => { const m = label(q).match(/partagée en (\d+) parts égales\. A : (?:(\d+) petites? graduations? après|sur) (-?\d+)/); return irr(+(m[2] || 0) + m[3] * m[1], +m[1]); },
  'Retrouver une vitesse avec une durée en fraction': (q, o) => { const D = +o.grab(q.statement, /parcourt \$(\d+)\$ km/)[1], [[n, d]] = frs(q.statement); return D * 60 / (60 * n / d); },
  'Exposant manquant dans une décomposition': (q, o) => { const [, N, p] = o.grab(q.statement, /décomposition de \$(\d+)\$ .*?forme \$(\d+)\^/); let n = +N, k = 0; while (n % p === 0) { n /= p; k++; } return k; },
  'Programme de calcul avec des fractions': (q, o) => { const [[a, b], [c, d]] = frs(q.statement), x = +o.grab(q.statement, /choisit \$(-?\d+)\$/)[1]; return irr(x * a * d + b * c, b * d); },
  "Contenu d'un lot dans un partage": (q, o) => { const [, a, b] = o.grab(q.statement, /Avec \$(\d+)\$ .*? et \$(\d+)\$/).map(Number); let g = Math.min(a, b); while (a % g || b % g) g--; return a / g; },
  "Fraction d'un reste": (q, o) => {
    let n = o.num(o.grab(q.statement, /contient \$([\d\\,]+)\$/)[1]);
    const part = (s) => (/moitié/.test(s) ? 1 / 2 : /tiers/.test(s) ? 1 / 3 : /quart/.test(s) ? 1 / 4 : frs(s)[0][0] / frs(s)[0][1]), [, x, y] = o.grab(q.statement, /on en utilise (.*?)\. L'après-midi, on utilise (.*?) \*\*de ce/);
    n -= n * part(x); n -= n * part(y); return Math.round(n * 1e6) / 1e6;
  },
  'Un long produit qui se simplifie': (q) => { const F = frs(q.statement); let n = 1, d = 1; for (let k = F[0][0]; k <= F[F.length - 1][0]; k++) { n *= k; d *= k + 1; const g = pgcd(n, d); n /= g; d /= g; } return irr(n, d); },
  'Deux roues dentées': (q, o) => { const [, a, b] = o.grab(q.statement, /a \$(\d+)\$ dents, la grande en a \$(\d+)\$/).map(Number); let t = 1; while ((t * a) % b) t++; return t; }
};
