'use strict';
/** G0 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et description de la figure), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const nombre = (s) => Number(String(s).replace(/\\,|\u202f/g, '').replace(/\{,\}|,/g, '.'));
/** Troisième côté d'un triangle rectangle, par un angle aigu : hypoténuse si elle manque, sinon l'autre côté de l'angle droit */
const hypotenuse = (a, b) => a / Math.cos(Math.atan2(b, a)), autreCote = (c, a) => c * Math.sin(Math.acos(a / c));
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
/** Longueurs écrites sur un triangle : { RS: 7, ST: null (cherchée) } */
const cotes = (q) => Object.fromEntries([...label(q).matchAll(/\b([A-Z]{2}) : (\?|[\d,]+)/g)].map((m) => [m[1], m[2] === '?' ? null : nombre(m[2])]));

module.exports = {
  // les trois aires sont placées sur les côtés ; la seule valeur possible est cherchée une à une
  'L\'aire du troisième carré': (q) => {
    const [a, b, c] = ['un côté de l\'angle droit', 'l\'autre côté de l\'angle droit', 'le côté en face de l\'angle droit'].map((k) => { const m = label(q).match(new RegExp(`Sur ${k} : (\\?|\\d+)`)); return m[1] === '?' ? null : +m[1]; });
    const l = []; for (let x = 1; x < 400; x++) { const [u, v, w] = [a, b, c].map((t) => (t === null ? x : t)); if (Math.abs(hypotenuse(Math.sqrt(u), Math.sqrt(v)) - Math.sqrt(w)) < 1e-9) l.push(x); }
    if (l.length !== 1) throw new Error(`${l.length} aires possibles`);
    return l[0];
  },
  // la figure est construite dans un repère, puis les côtés du triangle demandé sont mesurés
  'L\'hypoténuse dans une figure': (q) => {
    const d = label(q), t = texte(q).match(/triangle \$(\w)(\w)(\w)\$/).slice(1), P = {};
    let m = d.match(/^Triangle (\w)(\w)(\w) rectangle en \1\. (\w) est sur \[\2\3\]/);
    if (m) { P[m[1]] = [0, 0]; P[m[2]] = [3, 0]; P[m[3]] = [0, 5]; const k = 9 / 34; P[m[4]] = [3 - 3 * k, 5 * k]; if (Math.abs(P[m[4]][0] * -3 + P[m[4]][1] * 5) > 1e-9) throw new Error('pied de la hauteur'); }
    else { m = d.match(/^Triangle (\w)(\w)(\w) rectangle en \2\. Triangle \1\3(\w) rectangle en \3/); P[m[2]] = [0, 0]; P[m[1]] = [0, 4]; P[m[3]] = [3, 0]; P[m[4]] = [3 + 4 * 0.5, 3 * 0.5]; }
    const max = Math.max(dist(P[t[0]], P[t[1]]), dist(P[t[1]], P[t[2]]), dist(P[t[0]], P[t[2]]));
    return q.options.map((o) => { const [, x, y] = o.match(/\[(\w)(\w)\]/); return t.includes(x) && t.includes(y) && Math.abs(dist(P[x], P[y]) - max) < 1e-9; });
  },
  // chaque calcul proposé est effectué, puis comparé à la longueur trouvée avec un angle
  'Ajouter ou soustraire ?': (q) => {
    const R = label(q).match(/rectangle en (\w)/)[1], V = cotes(q), l = Object.entries(V), connus = l.filter((x) => x[1] !== null), hyp = l.find(([k]) => !k.includes(R));
    const x = hyp[1] === null ? hypotenuse(connus[0][1], connus[1][1]) : autreCote(hyp[1], connus.find(([k]) => k !== hyp[0])[1]);
    return q.options.map((s) => { const [, r, a, c, op, b, e] = s.match(/^\$(\\sqrt\{)?(\d+)(\^2)? ([+-]) (\d+)(\^2)?\}?\$$/), v = (c ? a * a : +a) + (op === '+' ? 1 : -1) * (e ? b * b : +b); return Math.abs((r ? Math.sqrt(v) : v) - x) < 1e-9; });
  },
  // les deux nombres comparés doivent être égaux pour un triangle rectangle rangé de la même façon, et différents sinon
  'Que faut-il comparer ?': (q) => {
    const V = Object.fromEntries([...texte(q).matchAll(/\$([A-Z]{2}) = ([\d{},]+)\$ cm/g)].map((m) => [m[1], nombre(m[2])])), rang = Object.keys(V).sort((a, b) => V[a] - V[b]);
    const test = (s, L) => { const W = Object.fromEntries(rang.map((k, i) => [k, L[i]])), val = (e) => { let m; if ((m = e.match(/^\((\w\w) \+ (\w\w)\)\^2$/))) return (W[m[1]] + W[m[2]]) ** 2; return e.split(' + ').reduce((t, x) => t + (x.endsWith('^2') ? W[x.slice(0, 2)] ** 2 : W[x]), 0); }, [, a, b] = s.match(/^\$(.+)\$ et \$(.+)\$$/); return val(a) === val(b); };
    return q.options.map((s) => [[3, 4, 5], [8, 15, 17], [20, 21, 29]].every((L) => test(s, L)) && [[4, 5, 6], [5, 6, 7], [2, 3, 4]].every((L) => !test(s, L)));
  },
  // les entiers sont essayés l'un après l'autre
  'Entre deux entiers': (q, o) => { const x = +o.grab(texte(q), /\^2 = (\d+)\$/)[1]; let k = 0; while ((k + 1) * (k + 1) <= x) k++; return k; },
  // la longueur est calculée avec un angle ; le nombre sous la racine est l'entier le plus proche de son carré
  'Donner la valeur exacte': (q) => {
    const R = label(q).match(/rectangle en (\w)/)[1], l = Object.entries(cotes(q)), hyp = l.find(([k]) => !k.includes(R)), autres = l.filter((x) => x !== hyp), x = hyp[1] === null ? hypotenuse(autres[0][1], autres[1][1]) : autreCote(hyp[1], autres.find((c) => c[1] !== null)[1]), k = Math.round(x * x);
    if (texte(q).match(/exacte\*\* de \$(\w\w)\$/)[1] !== l.find((c) => c[1] === null)[0]) throw new Error('longueur demandée');
    if (Math.abs(x * x - k) > 1e-6 || Number.isInteger(Math.sqrt(k))) throw new Error('racine attendue');
    return `√${k}`;
  },
  // l'angle en face du plus grand côté est mesuré, puis chaque phrase est jugée
  'Quelle conclusion écrire ?': (q) => {
    const t = texte(q), [, U, V] = t.match(/côté est \$\[(\w)(\w)\]\$/), [, N] = t.match(/triangle \$(\w{3})\$/), S = [...N].find((x) => x !== U && x !== V), [, c] = t.match(/\w\w\^2 = ([\d{},]+)\^2 = /), [, a, b] = t.match(/= ([\d{},]+)\^2 \+ ([\d{},]+)\^2 = /).map((x) => x && nombre(x)), g = nombre(c);
    for (const m of t.matchAll(/ = ([\d{},]+)\^2 = ([\d{},\\]+)\$/g)) if (Math.abs(nombre(m[1]) ** 2 - nombre(m[2])) > 1e-9) throw new Error('carré faux');
    const angle = Math.acos((a * a + b * b - g * g) / (2 * a * b)) * 180 / Math.PI, droit = Math.abs(angle - 90) < 1e-6;
    if (!(g > a && g > b && g < a + b)) throw new Error('triangle impossible');
    return q.options.map((o) => (droit ? /réciproque/.test(o) && o.endsWith(`est rectangle en $${S}$.`) : /contraposée/.test(o) && /n'est pas rectangle/.test(o)));
  },
  // distance entre les deux points, lue avec leurs coordonnées en mètres
  'À vol d\'oiseau': (q, o) => {
    const e = nombre(o.grab(texte(q), /carré de \$(\d+)\$ m/)[1]), P = [...label(q).matchAll(/\w : colonne (\d+), ligne (\d+)/g)].map((m) => [e * m[1], e * m[2]]);
    return Math.round(dist(P[0], P[1]));
  },
  // diagonale convertie, puis angle entre la diagonale et le côté connu
  'Un écran vendu en pouces': (q, o) => {
    const d = label(q), D = nombre(o.grab(d, /Diagonale : (\d+) pouces/)[1]) * 2.54, [, quoi, c] = o.grab(d, /(Largeur|Hauteur) : ([\d,]+) cm/), t = texte(q);
    if (!t.includes(quoi === 'Largeur' ? 'est large de' : 'est haut de') || !t.includes(quoi === 'Largeur' ? 'sa hauteur' : 'sa largeur')) throw new Error('longueur demandée');
    return Math.round(autreCote(D, nombre(c)));
  },
  // les sommets d'un pan sont placés dans l'espace ; son aire est le produit de deux distances
  'Un toit à deux pans': (q, o) => {
    const t = texte(q), [, w, l] = o.grab(t, /mesure \$([\d{},]+)\$ m de large et \$(\d+)\$ m de long/).map(nombre), h = nombre(o.grab(t, /est à \$([\d{},]+)\$ m au-dessus/)[1]), pente = dist([0, 0], [w / 2, h]);
    if (nombre(o.grab(label(q), /Largeur : ([\d,]+) m/)[1]) !== w || +o.grab(label(q), /Longueur : (\d+) m/)[1] !== l || nombre(o.grab(label(q), /au sommet : ([\d,]+) m/)[1]) !== h) throw new Error('figure et texte différents');
    return pente * l + dist([w, 0], [w / 2, h]) * l;
  },
  // chaque pente est retrouvée avec son angle, puis les trois parties sont ajoutées
  'Un module de skatepark': (q, o) => {
    const d = label(q), v = (re) => { const m = d.match(re); return m && nombre(m[1]); }, h = v(/hauteur ([\d,]+) m/), p = v(/Plateau : ([\d,]+) m/), pentes = [v(/Montée : ([\d,]+) m/), v(/Descente : ([\d,]+) m/)], sol = [v(/sous la montée : ([\d,]+) m/), v(/sous la descente : ([\d,]+) m/)];
    if (/occupe-t-il/.test(texte(q)) !== (sol[0] === null)) throw new Error('question et données');
    return p + (sol[0] === null ? pentes.map((s) => s * Math.cos(Math.asin(h / s))) : sol.map((x) => hypotenuse(x, h))).reduce((s, x) => s + x, 0);
  },
  // les quatre sommets sont sur le cercle dont la diagonale est un diamètre : angles au centre
  'Deux angles droits opposés': (q) => {
    const [a, b, c] = [...label(q).matchAll(/ : (\d+) cm/g)].map((m) => +m[1]), D = hypotenuse(a, b), corde = (x) => 2 * Math.asin(x / D);
    if (Math.abs(corde(a) + corde(b) - Math.PI) > 1e-9) throw new Error('angle droit');
    return D * Math.sin((Math.PI - corde(c)) / 2);
  },
  // la profondeur est cherchée par essais : la longueur du roseau doit être la même, vertical ou incliné
  'Le roseau dans l\'étang': (q, o) => {
    const t = texte(q), e = nombre(o.grab(t, /dépasse la surface de \$([\d{},]+)\$ m/)[1]), d = nombre(o.grab(t, /à \$([\d{},]+)\$ m de l'endroit où il sortait/)[1]), ecart = (x) => x + e - dist([0, 0], [d, x]);
    if (nombre(o.grab(label(q), /à ([\d,]+) m de la tige/)[1]) !== d || nombre(o.grab(label(q), /de l'eau de ([\d,]+) m/)[1]) !== e) throw new Error('figure et texte différents');
    let a = 0, b = 50; for (let k = 0; k < 200; k++) { const m = (a + b) / 2; if (ecart(m) < 0) a = m; else b = m; }
    return Math.round(a * 1e6) / 1e6;
  },
  // angle au centre de la Terre, puis tangente
  'Jusqu\'à l\'horizon': (q, o) => {
    const t = texte(q), h = nombre(o.grab(t, /sont à \$([\d\\,]+)\$ m au-dessus/)[1]) / 1000, R = nombre(o.grab(t, /rayon \$([\d\\,]+)\$ km/)[1]);
    return Math.round(R * Math.tan(Math.acos(R / (R + h))));
  },
  // longueur de l'hélice, ajoutée petit bout par petit bout dans l'espace
  'Une guirlande autour d\'une colonne': (q, o) => {
    const t = texte(q), h = nombre(o.grab(t, /cylindre de \$([\d{},]+)\$ m de haut/)[1]), p = o.grab(t, /de \$(\d+)\$ cm de tour/)[1] / 100, n = +o.grab(t, /exactement \$(\d)\$ tours/)[1], r = p / (2 * Math.PI), N = 40000; let s = 0, avant = [r, 0, 0];
    for (let k = 1; k <= N; k++) { const a = 2 * Math.PI * n * k / N, ici = [r * Math.cos(a), r * Math.sin(a), h * k / N]; s += Math.hypot(ici[0] - avant[0], ici[1] - avant[1], ici[2] - avant[2]); avant = ici; }
    return Math.round(s * 1e4) / 1e4;
  },
  // chaque affirmation est essayée sur des dizaines de triangles rectangles
  'Vrai pour tous les triangles rectangles ?': (q, o) => {
    const T = []; for (let a = 1; a < 12; a++) for (let b = 1; b < 12; b++) T.push([a, b, Math.sqrt(a * a + b * b)]);
    const rect = (l) => { const [x, y, z] = l.slice().sort((u, v) => u - v); return Math.abs(Math.acos((x * x + y * y - z * z) / (2 * x * y)) - Math.PI / 2) < 1e-7; }, egal = (u, v) => Math.abs(u - v) < 1e-9;
    const JUGE = [[/double les trois côtés/, (a, b, c) => rect([2 * a, 2 * b, 2 * c])], [/ajoute \$1\$ cm/, (a, b, c) => rect([a + 1, b + 1, c + 1])], [/plus courte que la somme/, (a, b, c) => c < a + b], [/double un seul côté/, (a, b, c) => egal(Math.hypot(2 * a, b), 2 * c)], [/est isocèle/, (a, b, c) => a !== b || egal(c * c, 2 * a * a)],
      [/le double du plus petit côté\.$/, (a, b, c) => egal(c, 2 * Math.min(a, b))], [/avec la même hypoténuse/, (a, b, c) => T.every(([x, y, z]) => !egal(z, c) || (x === a && y === b) || (x === b && y === a))], [/avec les mêmes côtés/, (a, b, c) => T.every(([x, y, z]) => x !== a || y !== b || egal(z, c))], [/^Quatre fois l'aire/, (a, b, c) => 4 * a * b / 2 <= c * c + 1e-9]];
    return o.multi(q, (t) => { const j = JUGE.filter(([re]) => re.test(t)); if (j.length !== 1) throw new Error('affirmation non lue : ' + t); return T.every((l) => j[0][1](...l)); });
  }
};
