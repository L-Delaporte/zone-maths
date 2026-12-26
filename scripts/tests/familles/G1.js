'use strict';
/** G1 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte, description et tracé de la figure), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const nombre = (s) => Number(String(s).replace(/\\,|\u202f/g, '').replace(/\{,\}|,/g, '.'));

/** Traits d'une figure : [[x1, y1, x2, y2], couleur] */
const traits = (q) => [...q.statement.matchAll(/<line x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)" stroke="([^"]+)"/g)].map((m) => [m.slice(1, 5).map(Number), m[5]]);
/** Intersection de deux droites, avec sa position sur chaque trait (0 à 1), ou null si elles sont parallèles (à un degré près) */
const croise = (a, b) => {
  const [dx, dy, ex, ey] = [a[2] - a[0], a[3] - a[1], b[2] - b[0], b[3] - b[1]], det = dx * ey - dy * ex;
  if (Math.abs(det) < 0.02 * Math.hypot(dx, dy) * Math.hypot(ex, ey)) return null;
  const t = ((b[0] - a[0]) * ey - (b[1] - a[1]) * ex) / det, s = ((b[0] - a[0]) * dy - (b[1] - a[1]) * dx) / det;
  return { t, s, p: [a[0] + t * dx, a[1] + t * dy] };
};
const dedans = (v) => v > -0.03 && v < 1.03;

module.exports = {
  // distances calculées avec les coordonnées, sur la sécante elle-même
  'Thalès sur un quadrillage': (q, o) => {
    const P = Object.fromEntries([...label(q).matchAll(/([A-Z]) \((-?\d+) ; (-?\d+)\)/g)].map((m) => [m[1], [+m[2], +m[3]]])), t = texte(q), [, , v] = o.grab(t, /\$([A-Z]{2}) = ([\d{},]+)\$ cm/);
    const donne = t.match(/\$([A-Z]{2}) = /)[1], cherche = t.match(/longueur \$([A-Z]{2})\$, en cm/)[1], d = ([a, b]) => Math.hypot(P[a][0] - P[b][0], P[a][1] - P[b][1]);
    return nombre(v) / d(donne) * d(cherche);
  },
  // les conditions du théorème sont vérifiées sur les traits eux-mêmes
  'Reconnaître une configuration de Thalès': (q) => {
    const l = traits(q), bonnes = [0, 1, 2, 3].filter((k) => {
      const ici = l.filter(([t]) => (t[0] + t[2]) / 2 < 150 === (k % 2 === 0) && (t[1] + t[3]) / 2 < 103 === k < 2), bleus = ici.filter((x) => /fig-bleu/.test(x[1])).map((x) => x[0]), noirs = ici.filter((x) => !/fig-bleu/.test(x[1])).map((x) => x[0]);
      if (bleus.length !== 2 || noirs.length !== 2) return false;
      if (croise(bleus[0], bleus[1])) throw new Error('droites bleues non parallèles');
      const c = croise(noirs[0], noirs[1]);
      if (!c || !dedans(c.t) || !dedans(c.s)) return false;
      return bleus.every((b) => noirs.every((n) => { const x = croise(b, n); return x && dedans(x.t) && dedans(x.s) && Math.hypot(x.p[0] - c.p[0], x.p[1] - c.p[1]) > 8; }));
    });
    if (bonnes.length !== 1) throw new Error(`${bonnes.length} figures possibles`);
    return String(bonnes[0] + 1);
  },
  // les points sont placés sur un axe d'après la figure ; chaque égalité est testée avec la vraie valeur de l'inconnue
  'Quelle égalité faut-il écrire ?': (q) => {
    const t = texte(q), d = label(q), [, M, N, P, Q] = t.match(/\((\w)(\w)\) \\parallel \((\w)(\w)\)/), S = d.match(/se coupent en (\w)/)[1], V = Object.fromEntries([...t.matchAll(/\$([A-Z]{2}) = (\d+)\$/g)].map((m) => [m[1], +m[2]])), u = t.match(/On cherche \$(\w\w)\$/)[1];
    const pap = d.includes(`${S} est entre ${M} et ${P}`), sols = []; // SM et SP : seuls entiers qui redonnent les longueurs affichées
    for (let m = 1; m < 40; m++) for (let p = m + 1; p < 40; p++) { const W = { [S + M]: m, [S + P]: p, [M + P]: Math.abs((pap ? -m : m) - p) }; if (Object.keys(W).every((k) => !(k in V) || V[k] === W[k])) sols.push([m, p]); }
    if (sols.length !== 1) throw new Error(`${sols.length} figures possibles`);
    const [m, p] = sols[0], couple = { [S + N]: [S + Q, m / p], [S + Q]: [S + N, p / m], [M + N]: [P + Q, m / p], [P + Q]: [M + N, p / m] }[u], x = V[couple[0]] * couple[1];
    return q.options.map((s) => { const n = [...s.matchAll(/\{(\w+)\}/g)].map((z) => (z[1] === u ? x : +z[1])); if (n.length !== 4 || n.some(Number.isNaN)) throw new Error(s); return Math.abs(n[0] * n[3] - n[1] * n[2]) < 1e-6; });
  },
  // les points sont placés dans un repère, puis le parallélisme est testé avec les coordonnées
  'La réciproque s\'applique-t-elle ?': (q) => {
    const V = Object.fromEntries([...texte(q).matchAll(/\$([A-Z]{2}) = ([\d{},]+)\$ cm/g)].map((m) => [m[1], Math.round(10 * nombre(m[2]))])), S = label(q).match(/se coupent en (\w)/)[1];
    const droites = [...label(q).matchAll(/dans l'ordre (\w), (\w), (\w)/g)].map((m) => { const l = m.slice(1, 4), X = l.find((x) => x !== S && x !== l[2]); return [l[0] === S ? V[S + X] : -V[S + X], V[S + l[2]]]; });
    const [[m, p], [n, r]] = droites, det = (-m) * r - n * (-p); // M (m ; 0), P (p ; 0), N (0 ; n), Q (0 ; r) : vecteurs MN et PQ
    if (det === 0) return 'Oui : les quotients sont égaux et les points sont dans le même ordre.';
    const egaux = Math.abs(m) * r === Math.abs(n) * p, meme = m * n > 0;
    if (egaux === meme) throw new Error('deux raisons possibles');
    return egaux ? 'Non : les points ne sont pas dans le même ordre.' : 'Non : les quotients ne sont pas égaux.';
  },
  // le rayon lumineux (AO) est une droite passant par l'origine : A (-OB ; AB), C (OD ; -CD), en centimètres
  'La boîte qui renverse les images': (q) => {
    const V = Object.fromEntries([...texte(q).matchAll(/\$(AB|OB|OD|CD) = ([\d{},]+)\$ (c?m)/g)].map((m) => [m[1], nombre(m[2]) * (m[3] === 'm' ? 100 : 1)])), veut = texte(q).match(/image de \$(\d+)\$ cm/); if (veut) V.CD = +veut[1];
    const u = ['AB', 'OB', 'CD'].filter((k) => !(k in V)); if (u.length !== 1) throw new Error('données');
    const ecart = (x) => { const W = Object.assign({ [u[0]]: x }, V); return -W.AB / W.OB * W.OD + W.CD; }; // ordonnée du rayon au fond de la boîte, comparée à C
    let a = 0.01, b = 1e5; const s = Math.sign(ecart(a)); if (s === Math.sign(ecart(b))) throw new Error('pas de solution');
    for (let k = 0; k < 200; k++) { const m = (a + b) / 2; if (Math.sign(ecart(m)) === s) a = m; else b = m; }
    return a / (/en \*\*m\*\*/.test(texte(q)) ? 100 : 1);
  },
  // hauteur du toit : fonction affine de la distance au mur
  'Sous un toit en pente': (q, o) => {
    const t = texte(q), H = nombre(o.grab(t, /\[PQ\]\$, vertical, mesure \$([\d{},]+)\$ m/)[1]), S = nombre(o.grab(t, /\[SP\]\$ mesure \$([\d{},]+)\$ m/)[1]), toit = (d) => H - H / S * d, p = t.match(/profonde de \$(\d+)\$ cm/);
    if (p) return toit(p[1] / 100);
    const h = nombre(o.grab(t, /[^\s]+ mesure \$([\d{},]+)\$ m\. (?:Il|Elle) part/)[1]); let d = 0; while (toit(d) > h + 1e-9) d += 0.01;
    return Math.round(100 * d) / 100;
  },
  // intersection des deux câbles dans un repère, avec deux écarts différents entre les poteaux
  'Deux câbles croisés': (q, o) => {
    const [, a, b] = o.grab(texte(q), /mesurent \$([\d{},]+)\$ m et \$([\d{},]+)\$ m/).map(nombre), h = [7, 23].map((d) => { const x = a / ((a + b) / d); return b / d * x; }); // y = a - (a/d) x et y = (b/d) x
    if (Math.abs(h[0] - h[1]) > 1e-9) throw new Error('la réponse dépend de l\'écart');
    return h[0];
  },
  // la figure est construite dans un repère : A (0 ; 0), C (AC ; 0), B quelconque ; on cherche la position de N qui redonne les longueurs
  'Deux paires de parallèles': (q) => {
    const t = texte(q), V = Object.fromEntries([...t.matchAll(/\$([A-Z]{2}) = ([\d{},]+)\$ cm/g)].map((m) => [m[1], nombre(m[2])])), u = t.match(/Calculer \$(\w\w)\$/)[1], B = [-2, 5];
    const figure = (AN, AC) => { const k = AN / AC, M = [B[0] * k, B[1] * k], w = [AN - B[0], -B[1]], s = -M[1] / w[1]; return { AN, AC, AP: M[0] + s * w[0], NC: AC - AN }; }; // (MP) a la direction de (BN)
    const dicho = (f, a, b) => { for (let k = 0; k < 200; k++) { const m = (a + b) / 2; if (Math.sign(f(m)) === Math.sign(f(a))) a = m; else b = m; } return a; };
    const F = 'AC' in V ? ('AN' in V ? figure(V.AN, V.AC) : figure(dicho((x) => figure(x, V.AC).AP - V.AP, 1e-6, V.AC), V.AC)) : figure(V.AN, dicho((x) => figure(V.AN, x).AP - V.AP, V.AN, 1e4));
    for (const k of Object.keys(V)) if (Math.abs(F[k] - V[k]) > 1e-6) throw new Error('figure impossible');
    return F[u];
  },
  // la hauteur de l'ombre est mesurée pour chaque position, de 0,5 cm en 0,5 cm
  'L\'ombre d\'une marionnette': (q, o) => {
    const t = texte(q), D = 100 * nombre(o.grab(t, /LP = ([\d{},]+)\$ m/)[1]), [, h, x] = o.grab(t, /haute de \$(\d+)\$ cm, à \$([\d{},]+)\$ m/), S = +o.grab(t, /ombre de \$(\d+)\$ cm/)[1], l = [];
    for (let p = 1; p < 2 * D; p++) if (Math.abs(h / (p / 2) * D - S) < 1e-9) l.push(p / 2);
    if (l.length !== 1) throw new Error(`${l.length} positions`);
    return Math.abs(l[0] - 100 * nombre(x));
  }
};
