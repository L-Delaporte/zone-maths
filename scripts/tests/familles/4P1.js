'use strict';
/** 4P1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const sansFigure = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const rond = (x) => Math.round(x * 1e6) / 1e6;
/** Nombres écrits entre dollars, dans l'ordre : 7{,}5 et 1\,200 compris */
const nombres = (s) => [...s.matchAll(/\d+(?:\\,\d{3})*(?:\{,\}\d+)?/g)].map((m) => +m[0].replace(/\\,/g, '').replace('{,}', '.'));
/** Valeur d'un calcul affiché dans un choix : 15 \div 6 \times 10 */
const valeur = (t) => { const s = t.replace(/\$/g, '').replace(/\\div/g, '/').replace(/\\times/g, '*').replace(/\{,\}/g, '.').replace(/\s/g, ''); if (!/^[\d.+\-*/()]+$/.test(s)) throw new Error('calcul non lu : ' + t);
  const p = s.match(/^(\d+)\+\((\d+)-(\d+)\)$/); if (p) return +p[1] + +p[2] - +p[3];
  const [x, ...l] = s.match(/^[\d.]+|[*/][\d.]+/g); return l.reduce((r, y) => (y[0] === '*' ? r * +y.slice(1) : r / +y.slice(1)), +x); };
const juste = (q, x) => q.options.map((t) => Math.abs(valeur(t) - x) < 1e-9);

module.exports = {
  // on compte les parts décrites sur la figure
  'Du ratio à la fraction du total': (q, o) => {
    const [, s, a, n1, b, n2] = o.grab(label(q), /en (\d+) parts égales : (\d+) parts? pour « (\S+) », puis (\d+) parts? pour « (\S+) »\./), qui = o.grab(sansFigure(q), /du mélange\*\* représente(?:nt)? (?:le |les |l')(\S+) \?/)[1];
    if (+a + +b !== +s) throw new Error('parts');
    return irr(qui === n1 ? +a : qui === n2 ? +b : NaN, +s);
  },
  // on cherche la valeur en avançant pas à pas, puis on compare la valeur de chaque calcul
  'Choisir le bon calcul pour un prix': (q) => { const [n, P, x] = nombres(q.statement); let k = 0; if (/quantité qu'on/.test(q.statement)) { while (k * P < x * n) k++; } else { while (k * n < x * P) k++; } return juste(q, k); },
  "Une quantité connue, l'autre à trouver": (q, o) => {
    const [, A, B, a, b, x, X] = o.grab(q.statement, /on mélange (.*?) et (.*?) dans le ratio \$(\d+) : (\d+)\$\. On utilise \$(\d+)\$ \S+ (.*?)\. Combien/), mot = (s) => s.split(/[ ']/).pop(), premier = mot(A) === mot(X);
    if (!premier && mot(B) !== mot(X)) throw new Error('ingrédient');
    let y = 0; while (premier ? y * a < x * b : y * b < x * a) y++; return y; // égalité des produits en croix
  },
  'De 10 % à un autre pourcentage': (q) => { const N = nombres(q.statement), total = N[1] / 0.1; return rond(total * N[2] / 100); },
  "Retrouver le total à partir d'un pourcentage": (q) => { const [t, e] = nombres(q.statement); let n = 1; while (n * t / 100 < e - 1e-9) n++; return n; },
  'Des grandeurs proportionnelles ou non': (q, o) => o.multi(q, [[/périmètre d'un carré/, true], [/longueur d'un cercle/, true], [/distance parcourue à vitesse constante/, true], [/tomates/, true], [/robinet/, true], [/bloc de fer/, true], [/aire d'un carré/, false], [/taille d'une personne/, false], [/taxi/, false], [/durée d'un trajet/, false], [/salle de sport/, false], [/aire d'un disque/, false]]),
  'Heures et minutes, heures décimales': (q) => { const N = nombres(q.statement); if (/combien de minutes/.test(q.statement)) { let m = 0; while (Math.abs(N[1] + m / 60 - N[0]) > 1e-6) { if (++m > 60) throw new Error('durée'); } return m; } return rond((N[0] * 60 + N[1]) / 60); },
  "Retrouver une quantité à partir d'un graphique": (q, o) => { const [, x, y] = o.grab(label(q), /point M \((\d+) ; (\d+)\)/).map(Number), Y = +o.grab(sansFigure(q), /avec \$(\d+)\$ €/)[1]; let n = 0; while (n * y < Y * x) n++; return n; },
  'Choisir le bon calcul avec une vitesse': (q) => { const [a, b] = nombres(q.statement); return juste(q, /durée du trajet/.test(q.statement) ? 3600 * b / a / 60 : /distance parcourue, en km/.test(q.statement) ? a * 1000 * b / 60 / 1000 : a / (b / 60)); },
  // on simule le passage en caisse, article par article
  "Trouver l'offre la moins chère": (q, o) => {
    const [n, p] = nombres(q.statement), L = [...q.statement.matchAll(/- magasin \d : (.*)/g)].map((m) => m[1]); if (L.length !== 3) throw new Error('offres');
    const prix = L.map((s) => { let S = 0;
      for (let i = 1; i <= n; i++) S += /pour le prix de/.test(s) ? (i % 3 ? p : 0) : /moitié prix/.test(s) ? (i % 2 ? p : p / 2) : p;
      if (/remise/.test(s)) S -= S * nombres(s)[0] / 100; if (/de réduction dès/.test(s)) S -= nombres(s)[0]; return S; });
    return rond(Math.min(...prix));
  },
  // on essaie les valeurs d'une part jusqu'à obtenir l'écart
  'Un ratio et un écart': (q, o) => {
    const [r1, r2, E] = nombres(q.statement), p = Math.min(r1, r2), g = Math.max(r1, r2); let u = 1; while (g * u - p * u < E) u++;
    const S = q.statement; if (/se partagée|se sont-|membres|volume du mélange/.test(S)) return (p + g) * u;
    if (/€ de plus/.test(S)) { const [, A] = o.grab(S, /^(\S+) et /), qui = o.grab(S, /Combien (\S+) reçoit-/)[1]; return (qui === A ? r1 : r2) * u; }
    if (/club/.test(S)) return (/Combien y a-t-il d'adultes/.test(S) ? r1 : r2) * u;
    return (/volume de sirop/.test(S) ? r1 : r2) * u;
  },
  'Deux ratios à enchaîner': (q, o) => {
    const [N, a, b, c, d] = nombres(q.statement), [, A, B, D] = o.grab(q.statement, / (\S+), (\S+) et (\S+), \$/), qui = o.grab(q.statement, /Combien y a-t-il de (\S+) \?/)[1], hits = [];
    for (let y = 1; y < N; y++) { const x = y * a / b, z = y * d / c; if (Number.isInteger(x) && Number.isInteger(z) && x + y + z === N) hits.push({ [A]: x, [B]: y, [D]: z }); }
    if (hits.length !== 1) throw new Error('solutions : ' + hits.length); return hits[0][qui];
  },
  'Deux évolutions de suite, un seul pourcentage': (q) => {
    const E = [...q.statement.replace(/^.*\n/, '').matchAll(/(augmente|baisse) (?:encore )?de \$(\d+)/g)].map((m) => (m[1] === 'augmente' ? 1 : -1) * m[2]); let x = 1700; for (const p of E) x += x * p / 100;
    const g = rond((x - 1700) / 17); if (E.length !== 2 || (g > 0) !== /\*\*augmenté\*\*/.test(q.statement)) throw new Error('sens'); return Math.abs(g);
  },
  // on avance minute par minute
  'Se croiser en route': (q) => { const [D, v, w] = nombres(q.statement); let t = 0; while (t * v + t * w < D * 60) t++; return t; },
  "Ajouter de l'eau à une solution": (q) => { const [V, k, x] = nombres(q.statement); if (/On ajoute/.test(q.statement)) return rond(V * k / (V + x)); let y = 0; while (V * k / (V + y) > x + 1e-9) y++; return y; }
};
