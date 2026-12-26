'use strict';
/** G3 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et description des figures), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/&#39;/g, "'");
/** Points « (2 ; -1) » d'un texte */
const points = (s) => [...s.matchAll(/\((-?[\d,]+) ; (-?[\d,]+)\)/g)].map((m) => [m[1], m[2]].map((x) => +x.replace(',', '.')));
const pres = (a, b) => Math.abs(a - b) < 1e-9;
const moins = (P, Q) => [P[0] - Q[0], P[1] - Q[1]];
/** Nombre x tel que v = x × u, ou NaN si les deux vecteurs n'ont pas la même direction */
const multiple = (u, v) => (pres(u[0] * v[1], u[1] * v[0]) ? (u[0] ? v[0] / u[0] : v[1] / u[1]) : NaN);
const arrondi = (x) => Math.round(x * 1e8) / 1e8;

module.exports = {
  // le milieu de chaque côté de l'image doit être à k fois le milieu du côté de départ
  'Quelle figure est l\'image ?': (q, o) => {
    const k = o.num(o.grab(q.statement, /rapport \$([^$]+)\$/)[1]), [bleue, ...rouges] = label(q).split(/Figure rouge \d, /).map(points);
    const milieux = (S) => S.map((P, i) => { const Q = S[(i + 1) % S.length]; return [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]; });
    const bons = rouges.map((F, i) => [i + 1, milieux(F).every((m, j) => { const d = milieux(bleue)[j]; return pres(m[0], k * d[0]) && pres(m[1], k * d[1]); })]).filter((x) => x[1]);
    return bons.length === 1 ? bons[0][0] : NaN;
  },
  // on compare les côtés, vus comme des déplacements, avant et après
  'Homothétie, translation ou symétrie ?': (q) => {
    const [M, N, P, M1, N1, P1] = points(label(q)), a = multiple(moins(N, M), moins(N1, M1)), b = multiple(moins(P, M), moins(P1, M1));
    const quoi = pres(a, 1) && pres(b, 1) ? /translation/ : pres(a, b) ? (a > 0 ? /rapport positif/ : /rapport négatif/) : /symétrie axiale/;
    if (pres(a, -1) && pres(b, -1)) return NaN; // un demi-tour rendrait deux choix défendables
    if (/axiale/.test(quoi.source)) { // [MM'], [NN'] et [PP'] : même direction, et milieux sur une perpendiculaire commune
      const paires = [[M, M1], [N, N1], [P, P1]].filter(([U, V]) => !pres(U[0], V[0]) || !pres(U[1], V[1])), d = moins(paires[0][1], paires[0][0]), scal = (u) => u[0] * d[0] + u[1] * d[1];
      const milieu = ([U, V]) => [(U[0] + V[0]) / 2, (U[1] + V[1]) / 2], m0 = scal(milieu([M, M1]));
      if (![[M, M1], [N, N1], [P, P1]].every(([U, V]) => { const e = moins(V, U); return pres(e[0] * d[1], e[1] * d[0]) && pres(scal(milieu([U, V])), m0); })) return NaN;
    }
    return q.options.map((t) => quoi.test(t));
  },
  // on agrandit un cube, un carré ou un segment de côté 1 et on mesure
  'Par quel nombre multiplier ?': (q, o) => {
    const cote = Math.abs(o.num(o.grab(q.statement, /rapport \$([^$]+)\$/)[1])), s = q.statement;
    if (/\*\*angle\*\*/.test(s)) return 1;
    return arrondi(/volume|contenance/.test(s) ? cote * cote * cote : /aire/.test(s) ? cote * cote : cote);
  },
  // produit en croix entre l'ancien et le nouveau format, y compris en tournant la photo d'un quart de tour
  'Agrandir une photo sans la déformer': (q, o) => {
    const f = (t) => o.grab(t, /\$([^$]+)\$ cm sur \$([^$]+)\$ cm/).slice(1).map(o.num), [l, h] = f(q.statement), grand = /agrandir/.test(q.statement);
    return q.options.map((t) => { const [a, b] = f(t); return (pres(a * h, b * l) || pres(a * l, b * h)) && (grand ? a * b > l * h : a * b < l * h); });
  },
  // on compte carreau par carreau l'image de chaque carreau
  'Des carreaux à compter': (q, o) => {
    const k = +o.grab(q.statement, /rapport \$(\d+)\$/)[1], n = +label(q).match(/formée de (\d+) carreaux/)[1], bleus = (q.statement.match(/<rect[^>]*fill="var\(--fig-bleu/g) || []).length;
    let total = 0;
    for (let c = 0; c < n; c++) for (let i = 0; i < k; i++) total += k;
    return bleus && bleus !== n ? NaN : total;
  },
  // on exécute le programme modifié par chaque choix et on compare les dessins, segment par segment
  'Agrandir un dessin avec Scratch': (q, o) => {
    const n = o.grab(q.statement, /avancer de (\d+) pas\s+tourner à gauche de (\d+) degrés\s+avancer de (\d+) pas\s+tourner à gauche de (\d+) degrés/).slice(1).map(Number), k = +(q.statement.match(/rapport \$(\d+)\$/) || [])[1];
    const trace = ([a, s, b, t], fois) => { // traits parcourus, sans tenir compte des passages en double
      let [x, y, cap] = [0, 0, 0]; const traits = new Set(), z = (v) => Math.round(v * 1000) / 1000 + 0;
      for (let i = 0; i < 2 * fois; i++) { const [l, d] = i % 2 ? [b, t] : [a, s], X = x + l * Math.cos(cap * Math.PI / 180), Y = y + l * Math.sin(cap * Math.PI / 180); traits.add([[z(x), z(y)], [z(X), z(Y)]].sort((p, w) => p[0] - w[0] || p[1] - w[1]).join('|')); [x, y, cap] = [X, Y, cap + d]; }
      return [...traits].sort().join(' ');
    };
    const remplace = q.statement.match(/remplace (.*), sans rien changer d'autre/);
    if (remplace) { // on trace les deux dessins, puis on compare leurs formes (petit côté sur grand côté : 120 sur 60 a la forme de 30 sur 60)
      const fois = remplace[1].match(/répéter \$2\$ fois » par « répéter \$(\d+)\$ fois/), N = n.slice();
      for (const [, x, y] of remplace[1].matchAll(/\$(\d+)\$ pas par \$(\d+)\$ pas/g)) N[+x === n[0] ? 0 : 2] = +y;
      const allure = (u) => Math.min(u[0], u[2]) / Math.max(u[0], u[2]), apres = trace(N, fois ? +fois[1] : 2);
      const nature = apres === trace(n, 2) ? 'Exactement le même dessin' : !pres(allure(N), allure(n)) ? 'Un dessin déformé' : N[0] + N[2] > n[0] + n[2] ? 'Le même dessin, agrandi' : 'Le même dessin, réduit';
      return q.options.map((t) => t === nature);
    }
    const voulu = trace([k * n[0], n[1], k * n[2], n[3]], 2);
    return q.options.map((t) => {
      const v = o.num((t.match(/\$(\d+)\$/) || [])[1]);
      if (/les longueurs et les angles/.test(t)) return trace(n.map((x) => x * v), 2) === voulu;
      if (/^Répéter/.test(t)) return trace(n, v) === voulu;
      if (/^Ajouter/.test(t)) return trace([n[0] + v, n[1], n[2] + v, n[3]], 2) === voulu;
      if (/première longueur/.test(t)) return trace([n[0] * v, n[1], n[2], n[3]], 2) === voulu;
      return /les deux longueurs, et rien d'autre/.test(t) && trace([n[0] * v, n[1], n[2] * v, n[3]], 2) === voulu;
    });
  },
  // la valeur humaine est multipliée ou divisée autant de fois que la grandeur a de dimensions
  'Chez les géants et les lutins': (q, o) => {
    const s = q.statement, geant = /un géant est/.test(s), n = +(geant ? o.grab(s, /rapport \$(\d+)\$/)[1] : o.grab(s, /\\dfrac\{1\}\{(\d+)\}/)[1]), [, v, u] = o.grab(s, /\n\n.*?\$([\d{},\\]+)\$ (cm²|cm|m²|mL|L|kg)/);
    let x = o.num(v);
    for (let i = 0; i < { cm: 1, 'cm²': 2, 'm²': 2, mL: 3, L: 3, kg: 3 }[u]; i++) x = geant ? x * n : x / n;
    return arrondi(x);
  },
  // tous les sommets doivent donner le même rapport, signe compris
  'Le rapport lu sur un quadrillage': (q) => { const P = points(label(q)), n = P.length / 2, R = P.slice(0, n).map((X, i) => multiple(X, P[n + i])); return R.every((x) => pres(x, R[0])) ? arrondi(R[0]) : NaN; },
  // point commun aux droites (AA') et (BB'), par un système d'équations, puis contrôle sur (CC')
  'Retrouver le centre de l\'homothétie': (q) => {
    const [A, B, D, A1, B1, D1] = points(label(q)), dr = (P, Q) => [Q[1] - P[1], P[0] - Q[0], P[0] * (Q[1] - P[1]) + P[1] * (P[0] - Q[0])], [a, b, c] = [dr(A, A1), dr(B, B1), dr(D, D1)];
    const [u, v] = [[a, b], [a, c]].map(([m, n]) => { const d = m[0] * n[1] - n[0] * m[1]; return [(m[2] * n[1] - n[2] * m[1]) / d, (m[0] * n[2] - n[0] * m[2]) / d]; }), w = u.some(Number.isNaN) ? v : u;
    return pres(c[0] * w[0] + c[1] * w[1], c[2]) ? `(${arrondi(w[0])};${arrondi(w[1])})` : NaN;
  },
  // aire du polygone dessiné (formule des sommets), en carreaux puis en m²
  'Une aire lue sur une carte': (q, o) => {
    const [, w] = q.statement.match(/<rect[^>]*? width="([\d.]+)"/), P = q.statement.match(/<polygon[^>]*points="([^"]*)"/)[1].trim().split(/\s+/).map((t) => t.split(',').map(Number)), n = Math.abs(P.reduce((s, A, i) => { const B = P[(i + 1) % P.length]; return s + A[0] * B[1] - B[0] * A[1]; }, 0)) / 2 / w / w;
    const [, e, d] = label(q).match(/recouvre (\d+) carreaux entiers et (\d+) demi/), c = +o.grab(q.statement, /représente \$(\d+)\$ m/)[1];
    return Math.abs(n - e - d / 2) < 0.01 ? (+e + d / 2) * c * c / 10000 : NaN;
  },
  // on suit un côté de 10 cm de copie en copie
  'Régler un photocopieur': (q, o) => {
    const R = [...q.statement.matchAll(/réglage \$([^$]+)\$ %/g)].map((m) => o.num(m[1])), cote = 10 * R[0] / 100;
    if (/retrouver la taille/.test(q.statement)) return arrondi(100 * 10 / cote);
    return arrondi(cote * R[1] / 100 / 10 * 100);
  },
  // masse par centimètre cube « fictif » : le volume suit le cube de la hauteur
  'La copie réduite d\'une statue': (q, o) => { const [, H, M] = o.grab(q.statement, /haute de \$([^$]+)\$ m et pèse \$([^$]+)\$ kg/), h = o.num(o.grab(q.statement, /haute de \$([^$]+)\$ cm/)[1]), G = o.num(H) * 100; return Math.round(o.num(M) / (G * G * G) * (h * h * h) * 1e6) / 1e6; },
  // on cherche l'aire du bassin par encadrements successifs
  'L\'allée autour du bassin': (q, o) => { const k = o.num(o.grab(q.statement, /rapport \$([^$]+)\$/)[1]), A = o.num(o.grab(q.statement, /aire de \$([^$]+)\$ m²/)[1]); let [a, b] = [0, 1e5]; for (let i = 0; i < 200; i++) { const m = (a + b) / 2, r = Math.sqrt(m / Math.PI); if (Math.PI * (k * r) ** 2 - Math.PI * r * r < A) a = m; else b = m; } return Math.round(a * 1e6) / 1e6; },
  // on agrandit le côté d'une image carrée, clic après clic
  'Combien de clics sur le zoom ?': (q, o) => { const [k, S, B] = [/multiplie par \$([^$]+)\$/, /occupe \$(\d+)\$ cm² sur/, /plus de \$(\d+)\$ cm²/].map((e) => o.num(o.grab(q.statement, e)[1])); let [c, n] = [Math.sqrt(S), 0]; while (c * c <= B) { c *= k; n++; } return n; },
  // hauteurs des deux triangles, puis aires ou base
  'Deux triangles dans un trapèze': (q, o) => {
    const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/, ''), a = +o.grab(s, /AB = (\d+)\$/)[1], h = (S, b) => 2 * S / b;
    if (/aire du triangle \$OCD\$, en/.test(s)) { const b = +o.grab(s, /CD = (\d+)\$/)[1], S = +o.grab(s, /\$OAB\$ : \$(\d+)\$/)[1]; return Math.round(b * (h(S, a) / a * b) / 2 * 1e6) / 1e6; }
    const [S, U] = [+o.grab(s, /\$OAB\$ a une aire de \$(\d+)\$/)[1], +o.grab(s, /\$OCD\$ une aire de \$(\d+)\$/)[1]]; let b = 0; while (b < 1000 && Math.abs(b * (h(S, a) / a * b) / 2 - U) > 1e-6) b++; return b;
  }
};
