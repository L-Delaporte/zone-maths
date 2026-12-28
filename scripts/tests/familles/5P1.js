'use strict';
/** 5P1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/&#39;|&apos;/g, "'");
const num = (s) => Number(String(s).replace(/\\,/g, '').replace('{,}', '.').replace(',', '.'));
/** Nombres placés entre dollars, figure retirée */
const nums = (q) => [...q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').matchAll(/\$([\d\\,{}]+)(?:\\,\\%)?\$/g)].map((m) => num(m[1].replace(/\\,$/, '')));
const pres = (a, b) => Math.abs(a - b) < 1e-6;
const net = (x) => Math.round(x * 1e6) / 1e6;
/** Valeur d'un calcul écrit en LaTeX : + - × ÷ et fractions de deux entiers */
const calcule = (t) => {
  const s = t.replace(/\$/g, '').replace(/\\dfrac\{(\d+)\}\{(\d+)\}/g, (_, a, b) => String(a / b)).replace(/\\times/g, '*').replace(/\\div/g, '/').replace(/\{,\}/g, '.').replace(/\s+/g, ' ').trim().split(' ');
  const termes = [[1, Number(s[0])]];
  for (let i = 1; i < s.length; i += 2) {
    const x = Number(s[i + 1]), z = termes[termes.length - 1];
    if (s[i] === '*') z[1] *= x; else if (s[i] === '/') z[1] /= x; else termes.push([s[i] === '+' ? 1 : -1, x]);
  }
  return termes.reduce((r, [g, v]) => r + g * v, 0);
};

module.exports = {
  // produit de deux rapports : valeur connue en bas, comparée aux nombres du haut
  'Lire une double règle': (q) => {
    const [, h, b] = label(q).match(/En haut, [^:]* : ([^.]*)\. En bas, [^:]* : ([^.]*)\./).map((s) => s.split(' ; ')), j = b.indexOf('?'), i = b.findIndex((t, k) => k && /^\d/.test(t));
    let u = 0; while (u * h[i] < b[i] * h[j]) u++;
    return u;
  },
  // comptage case par case dans le dessin
  'Un pourcentage sur une figure': (q) => { const c = [...q.statement.matchAll(/<rect[^>]*>/g)].map((m) => m[0]), bleu = c.filter((s) => /fill="var\(--fig-bleu/.test(s)).length, [n, m] = label(q).match(/\d+/g).map(Number); if (c.length !== n || bleu !== m) throw new Error('figure et description en désaccord'); return Math.round(bleu / c.length * 100); },
  'Proportionnel ou non ?': (q) => { const non = /ne sont pas/.test(q.statement); return q.options.map((t) => /enfant|taxi|aire|membre|pointure|température|bougie|seau/.test(t) === non); },
  'Quel calcul donne la réponse ?': (q) => {
    const N = nums(q); let v;
    if (/à la quantité/.test(q.statement)) { const [a, B, c] = N; let cent = 0; while (cent * a < B * 100) cent++; v = cent * c / 100; } else if (/%/.test(q.statement)) { const [P, t] = N, montant = Array.from({ length: t }, () => P / 100).reduce((s, x) => s + x, 0); v = /augmente/.test(q.statement) ? P + montant : P - montant; } else v = 1 - N[1] / (N[0] + N[1]);
    return q.options.map((t) => pres(calcule(t), v));
  },
  "L'élection des délégués": (q) => {
    const l = q.statement.split('\n').filter((s) => /^\|/.test(s) && !/---|:-/.test(s)).map((s) => s.split('|').slice(1, -1).map((t) => t.replace(/[$*]/g, '').trim())), nom = q.statement.match(/des voix (\S+) a-t-/)[1], v = l[1].slice(1).map(Number), i = l[0].slice(1).indexOf(nom);
    const autres = v.filter((_, k) => k !== i).reduce((s, x) => s + x, 0); return net(100 - autres * 100 / (autres + v[i]));
  },
  'À vitesse constante': (q) => {
    const [d0, t0, x, y] = nums(q);
    if (/Quelle distance/.test(q.statement)) return net((x * 60 + y) / t0 * d0);
    let t = 0; while (t * d0 < x * t0 - 1e-6) t++; return t;
  },
  // le prix de l'unité est celui de la majorité des points
  'Le point mal placé': (q) => {
    const P = [...label(q).matchAll(/\((\d+) ; (\d+)\)/g)].map((m) => [+m[1], +m[2]]), r = P.map(([x, y]) => y / x), faux = P.find((_, i) => r.filter((z) => pres(z, r[i])).length === 1), bon = P.filter((p) => p !== faux);
    if (!faux || new Set(bon.map(([x, y]) => net(y / x))).size !== 1) throw new Error('un seul point doit être mal placé');
    return net(bon.reduce((s, p) => s + p[1], 0) / bon.reduce((s, p) => s + p[0], 0) * faux[0]);
  },
  'Agrandir une photo sans la déformer': (q) => {
    const [, w, h, W, H] = label(q).match(/mesure (\d+) cm de large et (\d+) cm de haut.*mesure (\?|\d+(?= cm))(?: cm)? de large et (\?|\d+(?= cm))/), libre = W === '?';
    if (libre !== /\*\*largeur\*\*/.test(q.statement)) throw new Error('question et figure en désaccord');
    let u = 0; const [a, b, c] = libre ? [w, h, H] : [h, w, W].map(Number); while (u * b < a * c) u++; return u; // produits égaux
  },
  // proportion de produit dans la boisson entière
  'Le mélange le plus sucré': (q) => {
    const l = q.statement.split('\n').filter((s) => /^\|/.test(s) && !/---|:-/.test(s)).map((s) => s.split('|').slice(2, -1).map((t) => t.replace(/[$*]/g, '').trim())), t = l[1].map((s, i) => +s / (+s + +l[2][i])), m = Math.max(...t);
    if (t.filter((x) => pres(x, m)).length > 1) throw new Error('ex æquo');
    const nom = l[0][t.indexOf(m)]; return q.options.map((o) => new RegExp(`Celle d(e |')${nom}$`).test(o));
  },
  'Des affirmations sur les pourcentages': (q, o) => o.multi(q, (t) => {
    const n = [...t.matchAll(/\$([\d\\,{}]+?)(?:\\,\\%)?\$/g)].map((m) => num(m[1])), pc = (p, x) => p * x / 100;
    if (/baisse de \$50/.test(t)) return pres(n[0] / 2 / 2, n[3]);
    if (/puis augmente/.test(t)) return /plus bas/.test(t) === (1 - n[0] / 100) * (1 + n[1] / 100) < 1;
    if (/élèves/.test(t)) return pres(pc(n[2], n[1]), n[0]);
    if (/moitié/.test(t)) return pres(2 * pc(n[0], n[1]), pc(n[2], n[3]));
    if (n.length === 3) return pres(pc(n[0], n[1]), n[2]);
    const [x, y] = [pc(n[0], n[1]), pc(n[2], n[3])]; return /égal/.test(t) ? pres(x, y) : x > y + 1e-9;
  }),
  'Une hausse et une baisse qui se suivent': (q) => { const [P, p, r] = nums(q), s = /Son prix baisse/.test(q.statement) ? -1 : 1; return net(P * (100 + s * p) * (100 - s * r) / 10000); },
  'Retrouver le prix avant la remise': (q) => { const [N, p] = nums(q); let P = N; while (P - P * p / 100 < N - 1e-9) P++; return P; },
  'À partir de combien de fois la carte est-elle avantageuse ?': (q) => { const [a, c, b] = nums(q); let n = 1; while (c + n * b >= n * a) { if (c + n * b === n * a) throw new Error('égalité des deux tarifs'); n++; } return n; }
};
