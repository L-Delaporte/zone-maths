'use strict';
/** 5G5 : chaque réponse est retrouvée d'après le seul énoncé affiché (et la description de sa figure), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const sans = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '');
const num = (s) => Number(String(s).replace('{,}', '.').replace(',', '.').replace(/\\,/g, ''));
const RAD = Math.PI / 180;
/** Aire d'un polygone par la formule des lacets */
const aire = (P) => Math.abs(P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + x * v - y * u; }, 0)) / 2;
/** Nature d'un quadrilatère d'après les coordonnées de ses sommets : longueurs des côtés et produits scalaires */
const nature = (P) => {
  const v = P.map((p, i) => [P[(i + 1) % 4][0] - p[0], P[(i + 1) % 4][1] - p[1]]), l = v.map(([x, y]) => Math.hypot(x, y)), eg = (a, b) => Math.abs(a - b) < 1e-6;
  if (!eg(v[0][0], -v[2][0]) || !eg(v[0][1], -v[2][1])) throw new Error('pas un parallélogramme');
  const droit = eg(v[0][0] * v[1][0] + v[0][1] * v[1][1], 0), egaux = eg(l[0], l[1]);
  return droit ? (egaux ? 'carré' : 'rectangle') : egaux ? 'losange' : 'parallélogramme';
};
const debut = { carré: /^Un carré/, rectangle: /^Un rectangle/, losange: /^Un losange/, parallélogramme: /^Un parallélogramme/ };

// Exemples de quadrilatères, pour chercher un contre-exemple à une phrase : [nom, sommets]
const EX = [
  ['carré', [[0, 0], [4, 0], [4, 4], [0, 4]]], ['rectangle', [[0, 0], [6, 0], [6, 3], [0, 3]]], ['losange', [[0, 0], [5, 0], [8, 4], [3, 4]]], ['parallélogramme', [[0, 0], [7, 0], [9, 3], [2, 3]]],
  ['cerf-volant', [[0, 0], [2, 3], [9, 0], [2, -3]]], ['trapèze symétrique', [[0, 0], [8, 0], [6, 3], [2, 3]]], ['trapèze rectangle', [[0, 0], [8, 0], [5, 3], [0, 3]]], ['quelconque', [[0, 0], [7, 1], [5, 6], [1, 4]]],
  ['diagonales égales', [[0, 0], [4, -1], [6, 0], [4, 5]]], ['une diagonale coupée au milieu', [[0, 0], [3, -2], [6, 0], [4, 14 / 3 - 0.5]]]
];
const P0 = (P) => { // propriétés mesurées
  const d = (i, j) => Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]), V = (i, j) => [P[j][0] - P[i][0], P[j][1] - P[i][1]], eg = (a, b) => Math.abs(a - b) < 1e-6;
  const para = (a, b) => eg(a[0] * b[1] - a[1] * b[0], 0), perp = (a, b) => eg(a[0] * b[0] + a[1] * b[1], 0), m = (i, j) => [(P[i][0] + P[j][0]) / 2, (P[i][1] + P[j][1]) / 2], M = m(0, 2), N = m(1, 3);
  const angles = [0, 1, 2, 3].map((i) => perp(V(i, (i + 1) % 4), V(i, (i + 3) % 4)));
  return { d, para: (i, j, k, l) => para(V(i, j), V(k, l)), milieu: eg(M[0], N[0]) && eg(M[1], N[1]), egales: eg(d(0, 2), d(1, 3)), perp: perp(V(0, 2), V(1, 3)), angles, cotes: [0, 1, 2, 3].every((i) => eg(d(i, (i + 1) % 4), d(0, 1))), eg, coupe: para([M[0] - P[1][0], M[1] - P[1][1]], V(1, 3)) };
};
const F = EX.map(([n, P]) => ({ n, P, x: P0(P) }));
const estP = (f) => f.x.milieu, estR = (f) => f.x.angles.every(Boolean), estL = (f) => f.x.cotes, estC = (f) => estR(f) && estL(f), un = { carré: estC, rectangle: estR, losange: estL, parallélogramme: estP };

module.exports = {
  'Reconnaître un quadrilatère à son codage': (q) => {
    const t = label(q), c4 = /quatre côtés portent le même codage/.test(t), a4 = /quatre angles sont codés droits/.test(t), d4 = /quatre moitiés portent le même codage/.test(t), d2 = /chacune est coupée en son milieu/.test(t), p = /Un angle droit est codé au point/.test(t);
    if (!(c4 || a4 || d4 || d2 || /côtés opposés portent deux traits/.test(t))) throw new Error('codage illisible');
    const R = a4 || d4, Lo = c4 || ((d4 || d2) && p), n = R && Lo ? 'carré' : R ? 'rectangle' : Lo ? 'losange' : 'parallélogramme';
    return q.options.map((o) => debut[n].test(o));
  },
  'Le quatrième sommet d\'un parallélogramme': (q) => { // même milieu pour les deux diagonales
    const t = label(q), lu = [...t.matchAll(/([A-Z]|n° \d) : (\d+) vers la droite et (\d+) vers le haut/g)].map((m) => [m[1], +m[2], +m[3]]), [a, , c] = lu, b = lu[1];
    const ok = lu.slice(3).filter(([, x, y]) => x + b[1] === a[1] + c[1] && y + b[2] === a[2] + c[2]);
    if (lu.length !== 8 || ok.length !== 1) throw new Error('points illisibles');
    return ok[0][0].slice(3);
  },
  'Côtés, angles et diagonales sans figure': (q) => { // on place les lettres sur un vrai parallélogramme et on mesure
    const s = sans(q), n = s.match(/\$([A-Z]{4})\$ est un parallélogramme/)[1], X = [[0, 0], [7, 0], [9, 3], [2, 3]], P = (l) => X[n.indexOf(l)], d = (t) => Math.hypot(P(t[0])[0] - P(t[1])[0], P(t[0])[1] - P(t[1])[1]), seg = (o) => (o.match(/\[([A-Z]{2})\]/) || [])[1];
    if (/même longueur que/.test(s)) { const r = s.match(/que \$\[([A-Z]{2})\]/)[1]; return q.options.map((o) => Math.abs(d(seg(o)) - d(r)) < 1e-9); }
    if (/est une diagonale/.test(s)) return q.options.map((o) => Math.abs(n.indexOf(seg(o)[0]) - n.indexOf(seg(o)[1])) === 2);
    if (/De quel autre segment/.test(s)) return q.options.map((o) => { const g = seg(o); return Math.abs((P(g[0])[0] + P(g[1])[0]) / 2 - 4.5) < 1e-9 && Math.abs((P(g[0])[1] + P(g[1])[1]) / 2 - 1.5) < 1e-9; });
    const r = s.match(/l'angle de sommet \$([A-Z])\$/)[1];
    return q.options.map((o) => { const m = o.match(/sommet \$([A-Z])\$/); return !!m && Math.abs(P(m[1])[0] + P(r)[0] - 9) < 1e-9; });
  },
  'Aire d\'un parallélogramme sur un quadrillage': (q) => aire([...label(q).matchAll(/\((\d+) ; (\d+)\)/g)].map((m) => [+m[1], +m[2]])),
  'Choisir la phrase qui sert à prouver': (q) => { // le « si » parle de ce qu'on sait, le « alors » de ce qu'on veut
    const s = sans(q), sait = s.match(/On sait que\*\* (.*?)\.\n/)[1], veut = s.match(/prouver que\*\* (.*?)\.\n/)[1];
    const theme = (x) => (/perpendiculaires/.test(x) ? 'perp' : /quatre côtés|consécutifs/.test(x) ? 'cons' : /diagonales ont la même longueur|diagonales de même longueur/.test(x) ? 'egales' : /milieu/.test(x) ? 'milieu' : /côtés opposés/.test(x) ? 'cotes' : '');
    const donnee = (x) => { const t = s.match(/\$([A-Z]{4})\$/)[1], [a, b, c, d] = t; if (/perpendiculaires/.test(x)) return 'perp'; if (/milieu/.test(x) || x.includes(`$O${a} =`)) return 'milieu'; if (x.includes(`$${a}${c} = ${b}${d}`)) return 'egales'; if (x.includes(`$${a}${b} = ${b}${c}`)) return 'cons'; if (x.includes(`$${a}${b} = ${d}${c}`)) return 'cotes'; return ''; };
    const nat = (x) => (x.match(/losange|rectangle/) || x.match(/parallélogramme/) || [])[0], direct = !donnee(sait), fait = donnee(direct ? veut : sait), n = nat(direct ? sait : veut);
    if (!fait || !n) throw new Error('situation illisible');
    return q.options.map((o) => { const [, si, alors] = o.match(/^Si (.*), alors (.*)\.$/); return direct ? nat(si) === n && theme(alors) === fait && !theme(si) : nat(alors) === n && theme(si) === fait && !theme(alors); });
  },
  'Toujours vrai pour ces quadrilatères ?': (q, o) => o.multi(q, (t) => { // contre-exemple parmi des quadrilatères mesurés
    let m = t.match(/^Tout (\S+) est un (\S+?)\.?$/); if (m) return F.filter(un[m[1]]).every(un[m[2]]);
    m = t.match(/^Les diagonales d'un (\S+) (.*)$/);
    if (m) return F.filter(un[m[1]]).every((f) => (/perpendiculaires/.test(m[2]) ? f.x.perp : /longueur/.test(m[2]) ? f.x.egales : f.x.milieu));
    if (/^Un parallélogramme qui a un angle droit/.test(t)) return F.filter((f) => estP(f) && f.x.angles.some(Boolean)).every(estR);
    if (/^Un quadrilatère qui a un angle droit/.test(t)) return F.filter((f) => f.x.angles.some(Boolean)).every(estR);
    if (/^Un quadrilatère dont les diagonales sont perpendiculaires/.test(t)) return F.filter((f) => f.x.perp).every(estL);
    if (/^Un trapèze peut avoir deux angles droits/.test(t)) return F.some((f) => /trapèze/.test(f.n) && f.x.para(0, 1, 2, 3) && f.x.angles.filter(Boolean).length === 2);
    throw new Error('phrase inconnue : ' + t);
  }),
  'Quel quadrilatère le programme construit-il ?': (q) => { // on exécute la construction
    const s = sans(q), n = s.match(/quadrilatère \$([A-Z]{4})\$/)[1], [a, b, c, d] = n, X = {}, an = s.match(/= (\d+)\^\\circ/), t = an ? an[1] * RAD : 0;
    if (/diamètre/.test(s)) {
      const r = [...s.matchAll(/rayon \$(\d+)\$/g)].map((m) => +m[1]), r1 = r[0], r2 = r[1] || r[0];
      X[a] = [r1, 0]; X[c] = [-r1, 0]; X[b] = [r2 * Math.cos(t), r2 * Math.sin(t)]; X[d] = [-X[b][0], -X[b][1]];
    } else if (/symétrique/.test(s)) {
      const l = (x, y) => +s.match(new RegExp(`\\$${x}${y} = (\\d+)\\$`))[1];
      X[a] = [0, 0]; X[b] = [l(a, b), 0]; X[d] = [l(a, d) * Math.cos(t), l(a, d) * Math.sin(t)]; const O = [(X[b][0] + X[d][0]) / 2, (X[b][1] + X[d][1]) / 2]; X[c] = [2 * O[0], 2 * O[1]];
    } else {
      const L = +s.match(/de \$(\d+)\$ cm\./)[1], R = +s.match(/rayon \$(\d+)\$/)[1], y = Math.sqrt(R * R - L * L / 4);
      X[a] = [0, 0]; X[c] = [L, 0]; X[b] = [L / 2, y]; X[d] = [L / 2, -y]; if (Math.abs(2 * y - L) < 0.2) throw new Error('diagonales presque égales');
    }
    const k = nature([...n].map((l) => X[l])); return q.options.map((o) => debut[k].test(o));
  },
  'Aire d\'un logo': (q) => { // coordonnées des contours, puis formule des lacets
    const t = label(q), g = (re) => num(t.match(re)[1]);
    if (/flèche/.test(t)) { const e = g(/Base horizontale : (\d+)/), o = g(/oblique : (\d+)/), h = g(/Hauteur d'un parallélogramme : (\d+)/), d = Math.sqrt(o * o - h * h); return aire([[0, 0], [e, 0], [e + d, h], [e, 2 * h], [0, 2 * h], [d, h]]); }
    if (/Rectangle de/.test(t)) {
      const [, L, H] = t.match(/Rectangle de (\d+) cm sur (\d+) cm/).map(Number), e = g(/occupe (\d+) cm/), o = g(/mesure (\d+) cm/), d = Math.sqrt(o * o - H * H); if (e + d >= L) throw new Error('bande trop large');
      return /restée bleue/.test(sans(q)) ? aire([[0, 0], [1, 0], [1 + d, H], [0, H]]) + aire([[1 + e, 0], [L, 0], [L, H], [1 + e + d, H]]) : aire([[1, 0], [1 + e, 0], [1 + e + d, H], [1 + d, H]]);
    }
    const [, L, h] = t.match(/identiques de (\d+) cm sur (\d+) cm/).map(Number), e = g(/horizontaux mesurent (\d+)/), m = g(/distants de (\d+)/);
    return aire([[0, 0], [L, 0], [L, h], [e, h], [L, h + m], [L, 2 * h + m], [0, 2 * h + m], [0, h + m], [L - e, h + m], [0, h]]);
  },
  'Démonstration sur un quadrilatère à remettre dans l\'ordre': (q, o) => o.ordre(q, /Le point \$X\$/.test(q.statement) ? [/est un parallélogramme : ses diagonales/, /^On a donc/, /^De plus/, /^Ainsi/]
    : /deux parallélogrammes/.test(q.statement) ? [/^\$[A-Z]{4}\$ est un parallélogramme/, /^De même/, /^On en déduit/, /a donc deux côtés opposés/, /^Ses deux autres/]
      : /est un rectangle de centre/.test(q.statement) ? [/est un rectangle : ses/, /^Or \$O/, /^Les moitiés/, /^Le triangle/]
        : [/^On sait que/, /^Or un parallélogramme/, /^Donc \$[A-Z]{4}\$ est un rectangle/, /^Or les diagonales/, /^Donc \$[A-Z]{2} =/]),
  'Des données suffisantes pour un parallélogramme ?': (q, o) => { // une information suffit si aucun quadrilatère de la liste ne la vérifie sans être un parallélogramme
    const n = sans(q).match(/\$([A-Z]{4})\$/)[1], i = (l) => n.indexOf(l), tours = [0, 1, 2, 3].map((k) => (f) => { const P = [...f.P.slice(k), ...f.P.slice(0, k)]; return { P, x: P0(P) }; }), tous = F.flatMap((f) => tours.map((g) => g(f)));
    return o.multi(q, (t) => {
      const verifie = (f) => {
        const C = [];
        for (const m of t.matchAll(/\$\(([A-Z])([A-Z])\)\$ et \$\(([A-Z])([A-Z])\)\$ sont (parallèles|perpendiculaires)/g)) C.push(m[5] === 'parallèles' ? f.x.para(i(m[1]), i(m[2]), i(m[3]), i(m[4])) : f.x.perp);
        for (const m of t.matchAll(/\$((?:[A-Z]{2} = )+[A-Z]{2})\$/g)) { const l = m[1].split(' = ').map((s) => f.x.d(i(s[0]), i(s[1]))); C.push(l.every((x) => f.x.eg(x, l[0]))); }
        if (/ont le même milieu/.test(t)) C.push(f.x.milieu);
        let m = t.match(/sommets \$([A-Z])\$ et \$([A-Z])\$ sont droits/); if (m) C.push(f.x.angles[i(m[1])] && f.x.angles[i(m[2])]);
        m = t.match(/La droite \$\(([A-Z])([A-Z])\)\$ passe par le milieu/); if (m) { const M = [(f.P[0][0] + f.P[2][0]) / 2, (f.P[0][1] + f.P[2][1]) / 2], A = f.P[1], B = f.P[3]; C.push(Math.abs((M[0] - A[0]) * (B[1] - A[1]) - (M[1] - A[1]) * (B[0] - A[0])) < 1e-6); }
        if (!C.length) throw new Error('information inconnue : ' + t);
        return C.every(Boolean);
      };
      const l = tous.filter(verifie); if (!l.length) throw new Error('aucun exemple : ' + t);
      return l.every((f) => f.x.milieu);
    });
  },
  'Compter tous les parallélogrammes': (q) => { // énumération de tous les couples de droites
    const [, p, n] = label(q).match(/en (\d+) lignes? et (\d+) colonnes/).map(Number); let k = 0;
    for (let a = 0; a <= p; a++) for (let b = a + 1; b <= p; b++) for (let c = 0; c <= n; c++) for (let d = c + 1; d <= n; d++) k++;
    return k;
  },
  'Deux hauteurs pour une seule aire': (q) => { // l'angle en A donne les deux hauteurs
    const s = sans(q), g = (n) => { const m = s.match(new RegExp(`\\$${n} = ([\\d{},\\\\]+)\\$`)); return m ? num(m[1]) : null; }, a = g('AB'), h = g('DH'), b = g('AD'), k = g('BK');
    const r = b ? a * Math.sin(Math.asin(h / b)) : h / Math.sin(Math.asin(k / a)); return Math.round(r * 1e6) / 1e6;
  },
  'Chasse aux angles dans un parallélogramme': (q) => { // on place les points et on mesure l'angle demandé
    const s = sans(q), g = +s.match(/DAB\} = (\d+)\^/)[1], [, m] = s.match(/avec \$(AE = AD|DE = DA)\$/), A = [0, 0], D = [Math.cos(g * RAD), Math.sin(g * RAD)], E = m === 'AE = AD' ? [-D[0], D[1]] : [D[0] + 1, D[1]], C = [D[0] + 3, D[1]], P = { A, D, E, C }, [, x, o, y] = s.match(/mesure de l'angle \$\\widehat\{([A-Z])([A-Z])([A-Z])\}/);
    const v = (p) => Math.atan2(P[p][1] - P[o][1], P[p][0] - P[o][0]); let r = Math.abs(v(x) - v(y)) / RAD; if (r > 180) r = 360 - r; return Math.round(r * 1e6) / 1e6;
  }
};
