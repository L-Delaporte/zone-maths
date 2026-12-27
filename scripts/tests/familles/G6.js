'use strict';
/** G6 : chaque réponse est retrouvée d'après l'énoncé et la description de la figure, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const apres = (q) => q.statement.replace(/<svg[\s\S]*<\/svg>/, ' ');
const seul = (l, quoi) => { if (l.length !== 1) throw new Error(`${quoi} : ${l.length} réponses possibles`); return l[0]; };

module.exports = {
  // directions lues sur un cadran : tourner de 30° dans le sens horaire, c'est avancer d'une heure ; la toile garde son côté
  'Le drapeau qui tourne': (q, o) => {
    const l = [...label(q).matchAll(/pied vers (\d+) h, hampe vers (\d+) h, toile à (droite|gauche)/g)].map((m) => [+m[1], +m[2], m[3]]);
    const [, al, sens] = o.grab(apres(q), /d'angle \$(\d+)\^\\circ\$, dans le sens \*\*(.*?)\*\*/), pas = (sens === 'horaire' ? 1 : -1) * al / 30, h = (x) => ((x + pas - 1) % 12 + 12) % 12 + 1, [D, ...R] = l;
    if (R.length !== 4) throw new Error('quatre dessins attendus');
    return seul(R.flatMap((E, i) => (E[0] === h(D[0]) && E[1] === h(D[1]) && E[2] === D[2] ? [i + 1] : [])), 'dessin');
  },
  // on avance d'une direction à la fois
  'Tourner sur une boussole': (q, o) => {
    const vents = o.grab(label(q), /à partir du haut : ([^.]*)\./)[1].split(', '), t = apres(q), dirs = [...t.matchAll(/vers (?:le |l')([a-z-]+)/g)].map((m) => m[1]), sens = o.grab(t, /sens \*\*(.*?)\*\*/)[1] === 'horaire' ? 1 : 7;
    let i = vents.indexOf(dirs[0]), n = 0;
    if (vents.length !== 8 || dirs.length !== 2 || i < 0) throw new Error('directions mal lues');
    while (vents[i] !== dirs[1] && n < 8) { i = (i + sens) % 8; n++; }
    return n * 360 / 8;
  },
  // la pièce est relue case par case, puis tournée en échangeant lignes et colonnes
  'Faire tourner une pièce de jeu': (q) => {
    const lire = (nom) => [...label(q).match(new RegExp(`Pièce ${nom}, [^:]*: ([^.]*)`))[1].matchAll(/ligne (\d+), colonnes? ([\d, et]+)/g)].flatMap((m) => m[2].match(/\d+/g).map((c) => [+m[1], +c]));
    const cle = (P) => { const l = Math.min(...P.map((x) => x[0])), c = Math.min(...P.map((x) => x[1])); return P.map((x) => `${x[0] - l},${x[1] - c}`).sort().join(' '); };
    let P = lire('bleue'), k = 0;
    const but = cle(lire('rouge'));
    // sens horaire : la première ligne devient la dernière colonne
    do { P = P.map(([l, c]) => [c, -l]); k++; } while (cle(P) !== but && k < 5);
    return q.options.map((x) => x === (k < 5 ? `$${k}$ fois` : 'C\'est impossible'));
  },
  // on cherche chaque information dans la phrase
  'Il manque peut-être une information': (q, o) => {
    const p = o.grab(q.statement, /« (.*?) »/)[1], centre = /autour du point/.test(p), demi = /demi-tour|\$180/.test(p), angle = demi || /quart de tour|\\circ/.test(p), sens = demi || /sens|aiguilles/.test(p);
    const manque = [['Le centre', centre], ['L\'angle', angle], ['Le sens', sens]].filter((x) => !x[1]);
    if (manque.length > 1) throw new Error('deux informations manquent');
    return q.options.map((x) => x === (manque.length ? manque[0][0] : 'Rien ne manque'));
  },
  // part de tour parcourue
  'Un tour complet en combien de temps ?': (q, o) => {
    const t = q.statement, T = +o.grab(t, /tour complet en \$(\d+)\$/)[1], d = t.match(/tourne-t-\w+ en \$(\d+)\$/), a = t.match(/tourner de \$(\d+)\^/);
    return d ? 360 * (d[1] / T) : T * (a[1] / 360);
  },
  // toutes les mesures sont reportées sur le triangle de départ, sans les « ' »
  'Un triangle et son image': (q, o) => {
    const d = label(q), m = {}, cle = (s) => s.replace(/[^A-Z]/g, '');
    for (const x of d.matchAll(/(\d+)(?: cm|°) sur (?:le côté|l'angle en) ([[\]A-Z']+)/g)) m[[...cle(x[2])].sort().join('')] = +x[1];
    const but = [...cle(o.grab(d, /interrogation est placé sur (?:le côté|l'angle en) ([[\]A-Z']+)/)[1])].sort().join(''), P = /périmètre/.test(apres(q)) ? +o.grab(apres(q), /est \$(\d+)\$ cm/)[1] : 180, v = Object.values(m), x = P - v[0] - v[1];
    if (v.length !== 2 || m[but] !== undefined || (P !== 180 && 2 * Math.max(x, ...v) >= P)) throw new Error('triangle impossible');
    return x;
  },
  // le point est tourné, puis l'angle est mesuré avec les coordonnées
  'Un point, son image et le centre': (q, o) => {
    const angle = (al) => { const B = [Math.cos(al * Math.PI / 180), Math.sin(al * Math.PI / 180)], u = [-1, 0], v = [B[0] - 1, B[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...v)) * 180 / Math.PI; };
    const t = apres(q), al = q.statement.match(/d'angle \$(\d+)\^/);
    if (al) return Math.round(angle(+al[1]));
    const b = +o.grab(t, /mesure \$(\d+)\^/)[1];
    return seul(Array.from({ length: 179 }, (_, i) => i + 1).filter((x) => Math.abs(angle(x) - b) < 1e-6), 'angle');
  },
  // sommets placés sur un cercle, puis tournés ; chaque phrase est contrôlée avec les coordonnées
  'Images dans un polygone régulier': (q, o) => {
    const [, N, nomme] = o.grab(label(q), /régulier ([A-Z]+), de centre O\. Ses sommets sont nommés dans le sens ([a-z-]+)/), [, al, sens] = o.grab(q.statement, /d'angle \$([\d{},]+)\^\\circ\$, dans le sens \*\*(.*?)\*\*/), n = N.length;
    const P = (c) => { if (c === 'O') return [0, 0]; const a = 2 * Math.PI * N.indexOf(c) / n * (nomme === 'horaire' ? -1 : 1); return [-Math.sin(a), Math.cos(a)]; }, a = +al * Math.PI / 180 * (sens === 'horaire' ? -1 : 1);
    const tourne = ([x, y]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)], egal = (A, B) => Math.hypot(A[0] - B[0], A[1] - B[1]) < 1e-6, im = (c) => [...`${N}O`].find((x) => egal(P(x), tourne(P(c)))) || '?', mots = (s) => [...s].sort().join('');
    return o.multi(q, (t) => {
      let m = t.match(/\$\[?([A-Z]+)\]?\$ a pour image (?:le triangle |le point )?\$\[?([A-Z]+)\]?\$/);
      if (m) return mots([...m[1]].map(im).join('')) === mots(m[2]);
      if (/entier a pour image lui-même/.test(t)) return [...N].every((c) => N.includes(im(c)));
      if (/même longueur/.test(t)) return true;
      if (/augmente/.test(t)) { m = t.match(/\{([A-Z])O([A-Z])\}/); const ang = (A, B) => Math.acos(A[0] * B[0] + A[1] * B[1]); return Math.abs(ang(tourne(P(m[1])), tourne(P(m[2]))) - ang(P(m[1]), P(m[2])) - Math.abs(a)) < 1e-6; }
      throw new Error(`phrase non lue : ${t}`);
    });
  },
  // autour de chaque point proposé, le triangle bleu entier est tourné d'un quart de tour
  'Retrouver le centre de la rotation': (q, o) => {
    const l = [...label(q).matchAll(/\((\d+) ; (\d+)\)/g)].map((m) => [+m[1], +m[2]]), z = o.grab(apres(q) + q.statement, /dans le sens \*\*(.*?)\*\*/)[1] === 'horaire' ? 1 : -1, bleu = l.slice(0, 3), rouge = l.slice(3, 6);
    if (l.length !== 11) throw new Error('cinq points attendus');
    // sens horaire : (x ; y) devient (y ; -x)
    return seul(l.slice(6).flatMap(([a, b], i) => (bleu.every(([x, y], k) => a + z * (y - b) === rouge[k][0] && b - z * (x - a) === rouge[k][1]) ? [i + 1] : [])), 'centre');
  },
  // l'arc parcouru au contact est le même, compté en dents ; les sens sont contraires
  'Deux roues dentées': (q, o) => {
    const [, a, b, al, sens] = o.grab(apres(q), /bleue a \$(\d+)\$ dents et la rouge \$(\d+)\$\. La bleue tourne de \$(\d+)\^\\circ\$ dans le sens \*\*(.*?)\*\*/), dents = a * al / 360;
    if (!Number.isInteger(+dents.toFixed(9)) || !label(q).includes(`bleue : ${a} dents`) || !label(q).includes(`rouge : ${b} dents`)) throw new Error('nombre de dents');
    return q.options.map((x) => { const [, v, s] = x.match(/^\$([\d{},]+)\^\\circ\$, sens ([a-z-]+)$/); return Math.abs(o.num(v) * b / 360 - dents) < 1e-6 && s !== sens; });
  },
  'Une égalité de longueurs à démontrer': (q, o) => o.ordre(q, [/\\widehat/, /^Ainsi/, /^De même/, /a donc pour image/, /^Or/]),
  // longueur d'un arc : rayon multiplié par l'angle en radians
  'Deux chevaux sur un manège': (q, o) => {
    const [, r1, r2] = o.grab(q.statement, /à \$([\d{},]+)\$ m du centre, et .*? à \$([\d{},]+)\$ m\./), al = +o.grab(apres(q), /tourne de \$(\d+)\^/)[1] * Math.PI / 180;
    return Math.round(10 * (o.num(r2) - o.num(r1)) * al) / 10;
  },
  // pour chaque pale de l'image 2, la pale la plus proche sur l'image 1
  'L\'hélice qui semble tourner à l\'envers': (q, o) => {
    const [, n] = o.grab(q.statement, /Elle a \$(\d+)\$ pales/), [, al, sens] = o.grab(q.statement, /elle tourne de \$(\d+)\^\\circ\$ dans le sens \*\*(.*?)\*\*/), croit = o.grab(q.statement, /lentement dans le sens \*\*(.*?)\*\*/)[1];
    const pales = Array.from({ length: +n }, (_, i) => i * 360 / n), ecarts = pales.map((x) => pales.map((y) => ((x + +al - y) % 360 + 540) % 360 - 180).sort((x1, x2) => Math.abs(x1) - Math.abs(x2))[0]);
    if (sens === croit || ecarts.some((x) => x >= 0 || Math.abs(x - ecarts[0]) > 1e-9)) throw new Error('l\'hélice ne semble pas tourner à l\'envers');
    return -ecarts[0];
  },
  // le carré rouge, tourné de 20° puis de 65°, est découpé par les bords du carré bleu ; aires calculées avec les coordonnées
  'Deux carrés qui se recouvrent': (q, o) => {
    const a = +o.grab(q.statement, /côtés de \$(\d+)\$ cm/)[1], aire = (P) => Math.abs(P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + x * v - u * y; }, 0)) / 2;
    const coupe = (P, [p, k, c]) => P.flatMap((A, i) => { const B = P[(i + 1) % P.length], f = ([x, y]) => c - p * x - k * y, u = f(A), v = f(B), l = u >= 0 ? [A] : []; if (u * v < 0) l.push([A[0] + (B[0] - A[0]) * u / (u - v), A[1] + (B[1] - A[1]) * u / (u - v)]); return l; });
    const commune = [20, 65].map((d) => { const c = a * Math.cos(d * Math.PI / 180), s = a * Math.sin(d * Math.PI / 180); return aire([[1, 0], [-1, 0], [0, 1], [0, -1]].reduce((P, [x, y]) => coupe(P, [x, y, a / 2]), [[0, 0], [c, s], [c - s, s + c], [-s, c]])); });
    if (Math.abs(commune[0] - commune[1]) > 1e-6) throw new Error('l\'aire dépend de la position');
    const t = apres(q), v = /partie commune/.test(t) ? commune[0] : /n'est pas recouverte/.test(t) ? a * a - commune[0] : 2 * a * a - commune[0];
    return Math.round(v * 1e6) / 1e6;
  },
  // le programme est exécuté : directions différentes
  'Combien de pétales différents ?': (q, o) => {
    const n = +o.grab(q.statement, /répéter (\d+) fois/)[1], al = +o.grab(q.statement, /droite de (\d+) degrés/)[1], vus = new Set();
    let d = 0;
    for (let i = 0; i < n; i++) { vus.add(d); d = (d + al) % 360; }
    return vus.size;
  },
  // quart de tour autour du centre de la photo
  'Un pixel dans une photo qui pivote': (q, o) => {
    const [m, n, l, c] = [/a \$([\d\\,]+)\$ lignes/, /et \$([\d\\,]+)\$ colonnes de pixels/, /de la ligne \$([\d\\,]+)\$/, /et de la colonne \$([\d\\,]+)\$ \?/].map((x) => +o.grab(q.statement, x)[1].replace(/\D/g, ''));
    const z = o.grab(q.statement, /dans le sens \*\*(.*?)\*\*/)[1] === 'horaire' ? 1 : -1, dl = l - (m + 1) / 2, dc = c - (n + 1) / 2;
    return '(' + ((n + 1) / 2 + z * dc) + ';' + ((m + 1) / 2 - z * dl) + ')';
  },
  // chaque secteur est placé en degrés, puis tourné ; on cherche celui qui est en haut
  'La roue de loterie': (q, o) => {
    const l = o.grab(label(q), /on lit : ([\d, ]+)\./)[1].split(', ').map(Number), [, al, sens] = o.grab(apres(q), /tourne de \$([\d\\,]+)\^\\circ\$ dans le sens \*\*(.*?)\*\*/), a = +al.replace(/\D/g, '') * (sens === 'horaire' ? 1 : -1);
    if (l.length !== +o.grab(q.statement, /en \$(\d+)\$ secteurs/)[1] || l[0] !== +o.grab(q.statement, /montre le numéro \$(\d+)\$/)[1]) throw new Error('roue mal décrite');
    return seul(l.filter((x, i) => Math.abs(((i * 360 / l.length + a) % 360 + 540) % 360 - 180) < 1e-6), 'numéro');
  }
};
