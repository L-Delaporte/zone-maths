'use strict';
/** G2 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et description de la figure), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const nombre = (s) => Number(String(s).replace(/\\,|\u202f/g, '').replace(/\{,\}|,/g, '.'));
const DEG = Math.PI / 180;
/** Angle du triangle dont le sommet est V, d'après ses trois côtés seulement (loi des cosinus) ; L : longueurs par nom de côté */
const angleEn = (L, V) => {
  const l = Object.entries(L), [p, q] = l.filter(([k]) => k.includes(V)).map(([, v]) => v), [c] = l.filter(([k]) => !k.includes(V)).map(([, v]) => v);
  return Math.acos((p * p + q * q - c * c) / (2 * p * q));
};
/** Valeur affichée par une calculatrice en mode degré pour « 8 × cos(40) » ou « tan⁻¹(3 ÷ 4) » */
const touche = (s) => {
  const t = s.replace(/`/g, ''), m = t.match(/^(?:(\d+) ([×÷]) )?(cos|sin|tan)(⁻¹)?\((\d+)(?: ([×÷]) (\d+))?\)(?: ÷ (\d+))?$/);
  if (!m) { const [a, b] = t.split(' ÷ ').map(Number); return a / b; }
  const x = m[6] === '×' ? m[5] * m[7] : m[6] ? m[5] / m[7] : +m[5];
  let v = m[4] ? { cos: Math.acos, sin: Math.asin, tan: Math.atan }[m[3]](x) / DEG : Math[m[3]](x * DEG);
  if (m[1]) v = m[2] === '×' ? m[1] * v : m[1] / v;
  return m[8] ? v / m[8] : v;
};

module.exports = {
  // chaque choix est calculé à partir des trois longueurs de la figure
  'Retrouver l\'angle d\'un quotient': (q, o) => {
    const L = Object.fromEntries([...label(q).matchAll(/([A-Z]{2}) : (\d+)/g)].map((m) => [m[1], +m[2]])), [, u, v] = o.grab(texte(q), /quotient \$\\dfrac\{(\d+)\}\{(\d+)\}\$/);
    if (Object.keys(L).length !== 3) throw new Error('il faut trois longueurs');
    return q.options.map((t) => { const [, f, V] = t.match(/(cos|sin|tan)\w* de l'angle \$\\widehat\{\w(\w)\w\}\$/); return Math.abs(Math[f](angleEn(L, V)) - u / v) < 1e-9; });
  },
  // l'angle au sommet demandé, d'après les carreaux, puis sa tangente
  'Lire une tangente sur un quadrillage': (q, o) => {
    const d = label(q), R = d.match(/rectangle en (\w)/)[1], c = [...d.matchAll(/\[(\w\w)\], (?:horizontal|vertical), mesure (\d+) carreaux/g)].map((m) => [m[1].replace(R, ''), +m[2]]), V = o.grab(texte(q), /\\tan\(\\widehat\{\w(\w)\w\}\)/)[1];
    if (!d.includes(`marqué est en ${V}`)) throw new Error('angle marqué et angle demandé différents');
    const [[X, x], [Y, y]] = c;
    return Math.tan(angleEn({ [R + X]: x, [R + Y]: y, [X + Y]: Math.hypot(x, y) }, V));
  },
  // chaque suite de touches est calculée, puis reportée dans l'égalité de l'énoncé
  'Que taper sur la calculatrice ?': (q) => {
    const t = texte(q), a = t.match(/\\(cos|sin|tan)\(\\widehat\{\w+\}\) = \\dfrac\{(\d+)\}\{(\d+)\}/), b = t.match(/\\(cos|sin|tan)\((\d+)\^\\circ\) = \\dfrac\{x\}\{(\d+)\}/);
    return q.options.map((s) => { const v = touche(s); return a ? Math.abs(Math[a[1]](v * DEG) - a[2] / a[3]) < 1e-9 && v > 0 && v < 90 : Math.abs(Math[b[1]](b[2] * DEG) - v / b[3]) < 1e-9; });
  },
  // le calcul de l'énoncé, comparé à la longueur x de chaque figure (les côtés sont proportionnels aux sinus des angles opposés)
  'Du calcul à la figure': (q, o) => {
    const t = texte(q), m = t.match(/x = (?:(\d+) \\times \\(cos|sin|tan)\((\d+)\^\\circ\)|\\dfrac\{(\d+)\}\{\\(cos|sin|tan)\((\d+)\^\\circ\)\})/), x = m[1] ? m[1] * Math[m[2]](m[3] * DEG) : m[4] / Math[m[5]](m[6] * DEG), a = +(m[3] || m[6]);
    const taille = (ou) => Math.sin(DEG * (/en face de l'angle droit/.test(ou) ? 90 : /en face de l'angle de/.test(ou) ? a : 90 - a));
    const l = [...label(q).matchAll(/([A-D]) : (\d+) cm sur (le côté [^,;.]+), x sur (le côté [^,;.]+)/g)].filter((f) => Math.abs(f[2] * taille(f[4]) / taille(f[3]) - x) < 1e-9);
    if (l.length !== 1) throw new Error(l.length + ' figures possibles');
    return l[0][1];
  },
  // chaque affirmation est calculée
  'Comparer sans calculer': (q, o) => o.multi(q, (t) => {
    const val = (s) => { const [, k, op, f, a] = s.match(/^(?:(\d+) \\(times|div) )?\\(cos|sin|tan)\((\d+)\^\\circ\)$/), v = Math[f](a * DEG); return k ? (op === 'div' ? k / v : k * v) : v; }, nombreOu = (s) => (/^\d+$/.test(s) ? +s : val(s));
    const [, x, lien, y] = t.match(/^\$(.+?)\$ est (plus grand que|plus petit que|le double de|égal à) \$(.+?)\$\.$/), u = nombreOu(x), v = nombreOu(y);
    return lien === 'plus grand que' ? u > v : lien === 'plus petit que' ? u < v : Math.abs(u - (lien === 'le double de' ? 2 * v : v)) < 1e-9;
  }),
  // la longueur est calculée avec l'angle de l'énoncé, sans passer par la table
  'La table s\'arrête à 45°': (q, o) => {
    const d = label(q), [, V, a] = d.match(/angle (\w) : (\d+)°/), [, cote, H] = d.match(/(\w\w) : (\d+) cm/), X = d.match(/(\w\w) : \?/)[1];
    if (cote.includes(d.match(/rectangle en (\w)/)[1])) throw new Error('la longueur donnée doit être celle de l\'hypoténuse');
    if (!texte(q).includes('$' + (90 - a) + '^\\circ$') || texte(q).match(/longueur \$(\w+)\$/)[1] !== X) throw new Error('énoncé');
    return Math.round(10 * H * (X.includes(V) ? Math.cos(a * DEG) : Math.sin(a * DEG))) / 10;
  },
  // chaque erreur proposée est commise pour de bon, puis comparée au résultat annoncé
  'D\'où vient ce résultat faux ?': (q, o) => {
    const d = label(q), R = d.match(/rectangle en (\w)/)[1], [, V, a] = d.match(/angle (\w) : (\d+)°/), [, u, K] = d.match(/(\w\w) : (\d+) cm/), v = d.match(/(\w\w) : \?/)[1], faux = nombre(o.grab(texte(q), /environ \$([\d{},]+)\$ cm/)[1]);
    const role = (c) => (!c.includes(R) ? 'hyp' : c.includes(V) ? 'adj' : 'opp'), HAUT = { cos: 'adj', sin: 'opp', tan: 'opp' }, BAS = { cos: 'hyp', sin: 'hyp', tan: 'adj' };
    const g = Object.keys(HAUT).find((f) => [HAUT[f], BAS[f]].sort().join() === [role(u), role(v)].sort().join()), divise = role(v) === BAS[g], mot = { cosinus: 'cos', sinus: 'sin', tangente: 'tan' };
    const val = (f, div, x) => (div ? K / Math[f](x) : K * Math[f](x));
    return q.options.map((t) => {
      let r;
      if (/radians/.test(t)) r = val(g, divise, +a);
      else if (/a (multiplié|divisé) au lieu/.test(t)) { if (/a multiplié/.test(t) !== divise) throw new Error('le calcul juste n\'est pas celui-là : ' + t); r = val(g, !divise, a * DEG); }
      else { const [, f, k] = t.match(/a utilisé l[ea] (\w+) à la place (?:du|de la) (\w+)/); if (mot[k] !== g) throw new Error('mauvais outil de départ : ' + t); r = val(mot[f], divise, a * DEG); }
      return Math.abs(Math.round(r * 10) / 10 - faux) < 1e-9;
    });
  },
  // loi des cosinus dans le triangle isocèle, sans tracer la hauteur
  'L\'ouverture du compas': (q) => {
    const d = label(q), K = +d.match(/chaque branche mesure (\d+) cm/)[1], a = (d.match(/branches : (\d+)°/) || [])[1], r = (d.match(/mine : (\d+) cm/) || [])[1];
    if (!!a === !!r) throw new Error('une seule des deux données attendue');
    return a ? Math.round(10 * Math.sqrt(2 * K * K * (1 - Math.cos(a * DEG)))) / 10 : Math.round(Math.acos(1 - r * r / (2 * K * K)) / DEG);
  },
  // altitudes et distance lues sur la carte, échelle lue dans le texte
  'Une pente lue sur une carte': (q, o) => {
    const d = label(q).replace(/(\d)\s(?=\d{3})/g, '$1'), alt = (P) => +d.match(new RegExp(P + ' est sur la courbe (\\d+) ?m'))[1], cm = nombre(d.match(/entre G et H est ([\d,]+) ?cm/)[1]), echelle = nombre(o.grab(texte(q), /1\/([\d\\,]+)\$/)[1]);
    const courbes = d.match(/altitudes (.*?) ?m\. G/)[1].split(/ ?m, /).map(Number);
    if (![alt('G'), alt('H')].every((x) => courbes.includes(x))) throw new Error('altitude absente de la carte');
    return Math.round(Math.atan2(alt('H') - alt('G'), cm * echelle / 100) / DEG);
  },
  // le programme est exécuté ; l'angle manquant est celui qui remet le lutin face à son départ
  'Fermer le triangle': (q) => {
    const l = texte(q).match(/```scratch\n([\s\S]*?)```/)[1].trim().split('\n').slice(1), pos = [0, 0]; let dir = 0, rep = null;
    for (const ligne of l) {
      const pas = ligne.match(/^avancer de (\d+) pas$/), t = ligne.match(/^tourner à (gauche|droite) de (\d+|\(\?\)) degrés$/);
      if (pas) { pos[0] += pas[1] * Math.cos(dir); pos[1] += pas[1] * Math.sin(dir); continue; }
      if (!t) throw new Error('instruction inconnue : ' + ligne);
      const sens = t[1] === 'gauche' ? 1 : -1;
      if (t[2] !== '(?)') { dir += sens * t[2] * DEG; continue; }
      rep = (sens * (Math.atan2(-pos[1], -pos[0]) - dir) / DEG + 720) % 360;
      dir += sens * rep * DEG;
    }
    if (Math.hypot(...pos) > 1e-6) throw new Error('le lutin ne revient pas à son départ');
    return Math.round(rep);
  },
  // sommets placés sur le cercle, puis distances ajoutées une à une
  'Le grillage de l\'enclos': (q, o) => {
    const n = +o.grab(texte(q), /ses \$(\d+)\$ côtés/)[1], R = +label(q).match(/chaque sommet est (\d+) m/)[1], S = Array.from({ length: n + 1 }, (_, i) => [R * Math.cos(360 * i / n * DEG), R * Math.sin(360 * i / n * DEG)]);
    if (+label(q).match(/à (\d+) côtés/)[1] !== n) throw new Error('nombre de côtés');
    return Math.round(10 * S.slice(1).reduce((t, P, i) => t + Math.hypot(P[0] - S[i][0], P[1] - S[i][1]), 0)) / 10;
  },
  // loi des sinus dans le triangle formé par l'œil, le haut et le bas de ce qu'on mesure
  'Deux angles de visée': (q) => {
    const d = label(q), D = +d.match(/(?:distants de|sol, à) (\d+) m/)[1], [a, b] = [...d.matchAll(/mesure (\d+)°/g)].map((m) => +m[1]);
    if (/fenêtre/.test(d)) { const oeilHaut = D / Math.cos(a * DEG); return Math.round(10 * oeilHaut * Math.sin((a + b) * DEG) / Math.sin((90 - b) * DEG)) / 10; } // de F au pied, puis angle en F et angle en T
    const [bas, haut] = [Math.min(a, b), Math.max(a, b)], OS = D / Math.cos(bas * DEG);
    return Math.round(10 * OS * Math.sin((haut - bas) * DEG) / Math.sin((90 - haut) * DEG)) / 10;
  },
  // chaque affirmation est essayée sur des dizaines de triangles rectangles
  'Vrai dans tout triangle rectangle ?': (q, o) => {
    const R = texte(q).match(/rectangle en \$(\w)\$/)[1], L = {}, proche = (u, v) => Math.abs(u - v) < 1e-9;
    const [X, Y] = [...texte(q).match(/On note (.*?) ses deux/)[1].matchAll(/widehat\{(\w)\}/g)].map((m) => m[1]);
    const val = (s, t) => { const m = s.match(/^\\(cos|sin|tan)\(\\widehat\{(\w)\}\)$/); return m ? Math[m[1]](t[m[2]]) : /^\d+$/.test(s) ? +s : t[s] || t[s[1] + s[0]]; };
    const vrai = (p, t) => { // t : angles (en radians) et longueurs d'un triangle
      let m;
      if ((m = p.match(/^\$(\\\w+\(\\widehat\{\w\}\)) (=|\+|\\times) (.+?)(?: = (.+))?\$$/)) && /\(/.test(p)) { const u = val(m[1], t), v = val(m[3], t); return m[2] === '=' ? proche(u, v) : proche(m[2] === '+' ? u + v : u * v, +m[4]); }
      if ((m = p.match(/^\$(\w\w) = (\w\w) \\times (.+)\$$/))) return proche(val(m[1], t), val(m[2], t) * val(m[3], t));
      if ((m = p.match(/^\$(.+)\$ est plus petit que \$(.+)\$\.$/))) return val(m[1], t) < val(m[2], t);
      if ((m = p.match(/^Si \$\\tan\((.+)\) = 1\$, alors le triangle est isocèle\.$/))) return !proche(Math.tan(t[m[1].match(/\{(\w)\}/)[1]]), 1) || proche(val(R + X, t), val(R + Y, t));
      if ((m = p.match(/^Si on double les trois longueurs, \$(.+)\$ (ne change pas|double aussi)\.$/))) return m[2] === 'ne change pas'; // les angles sont ceux du triangle agrandi
      if ((m = p.match(/^Si on double l'angle \$\\widehat\{(\w)\}\$, alors \$\\sin\(.+\)\$ double aussi\.$/))) return proche(Math.sin(2 * t[m[1]]), 2 * Math.sin(t[m[1]]));
      throw new Error('affirmation non lue : ' + p);
    };
    return o.multi(q, (p) => Array.from({ length: 87 }, (_, i) => (i + 2) * DEG).every((a) => vrai(p.trim(), Object.assign({}, L, { [X]: a, [Y]: Math.PI / 2 - a, [R + X]: 7 * Math.cos(a), [R + Y]: 7 * Math.sin(a), [X + Y]: 7 }))));
  }
};
