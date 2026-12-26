'use strict';
/** Org3 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const lire = (s) => Number(String(s).replace(/\\,|\s/g, '').replace('{,}', '.').replace(',', '.'));
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/\u202f/g, '');
/** Droites d'une figure : { nom: [x1, y1, x2, y2] }, lues dans la description */
const droites = (q) => [...label(q).matchAll(/courbe de ([^;]*?) passant par \((-?[\d,]+) ; (-?[\d,]+)\)(?:,| et) \((-?[\d,]+) ; (-?[\d,]+)\)/g)].map((m) => ({ nom: m[1], p: m.slice(2, 6).map(lire) }));
const image = ({ p: [x, y, u, v] }, t) => y + (t - x) * (v - y) / (u - x);
/** Fonction affichée dans l'énoncé : f(x) = 3x + 12, 300 - 20x… */
const expr = (s) => { const t = s.match(/f\(x\) = ([^$]*)\$/)[1].replace(/\\,|\s/g, '').replace(/\{,\}/g, '.').match(/[+-]?[^+-]+/g); return (x) => t.reduce((r, u) => r + (/x/.test(u) ? Number(u.replace(/^([+-]?)x$/, '$11').replace('x', '')) * x : Number(u)), 0); };

module.exports = {
  // on suit la situation unité par unité : valeur au départ, puis après 1 et après 2
  'Traduire une situation par une expression': (q) => {
    const n = [...q.statement.split('On note')[0].matchAll(/\$([\d\\,{}]+)\$/g)].map((m) => lire(m[1])), [b, a] = n.length === 2 ? n : [0, n[0]];
    const suite = [b]; for (let i = 0; i < 2; i++) suite.push(suite[i] + (/utilise|baisse/.test(q.statement) ? -a : a));
    const pente = Math.round((suite[2] - suite[1]) * 10) / 10;
    return `${pente === 1 ? '' : pente}x${suite[0] ? `+${suite[0]}` : ''}`.replace('.', ',');
  },
  // le nombre demandé est-il f(0), ou l'écart entre f(1) et f(0) ?
  'Que représente ce nombre ?': (q) => {
    const f = q.statement.match(/\$\$f\(x\) = (.*?)\$\$/)[1].replace(/\\,|\s/g, ''), n = lire(q.statement.match(/le nombre \$(.*?)\$/)[1]);
    const val = (x) => f.match(/[+-]?[^+-]+/g).reduce((s, t) => s + (/x/.test(t) ? Number(t.replace('x', '')) * x : Number(t)), 0);
    const depart = val(0) === n, taux = Math.abs(val(1) - val(0)) === n;
    if (depart === taux) throw new Error('le nombre a deux rôles');
    return q.options.map((o) => (/au bout d'un|pour une heure|à un kilomètre/.test(o) || /^(Le nombre (de (semaines|jours|mois)|d'heures)|L'altitude,)/.test(o) ? false : /chaque|d'une heure de travail/.test(o) ? taux : depart));
  },
  "Reconnaître une droite d'un coup d'œil": (q) => {
    const D = droites(q), k = (q.statement.match(/origine \$(-?\d+)\$/) || [])[1];
    const convient = (d) => { const h = image(d, 3) - image(d, 2); return /linéaire/.test(q.statement) ? image(d, 0) === 0 && h !== 0 : /constante/.test(q.statement) ? h === 0 : /positif/.test(q.statement) ? h > 0 : /négatif/.test(q.statement) ? h < 0 : image(d, 0) === +k; };
    return q.options.map((o) => convient(D['123456'.indexOf(o.match(/d_(\d)/)[1])]));
  },
  // on parcourt les nombres un par un sur les deux droites
  'Lire deux tarifs sur un même graphique': (q) => {
    const D = [...label(q).matchAll(/(?:Sans|Avec) carte : droite qui passe par \((\d+) ; (\d+)\) et \((\d+) ; (\d+)\)/g)].map((m) => ({ p: m.slice(1, 5).map(Number) })), prix = (t) => D.map((d) => Math.round(image(d, t) * 1e6) / 1e6), s = q.statement, X = D[0].p[2];
    const N = Array.from({ length: X + 1 }, (_, t) => t);
    if (/le même avec et sans/.test(s)) return N.find((t) => prix(t)[0] === prix(t)[1]);
    if (/économise/.test(s)) { const [x, y] = prix(lire(s.match(/Pour \$(\d+)\$/)[1])); return Math.abs(x - y); }
    const B = lire(s.match(/Avec \$(\d+)\$/)[1]);
    return Math.max(...N.filter((t) => Math.min(...prix(t)) <= B));
  },
  'Des frais qui ne se paient qu\'une fois': (q) => {
    const [f, n, P, m] = [...q.statement.matchAll(/\$([\d\\,{}]+)\$/g)].map((x) => lire(x[1])), u = (P - f) / n;
    let s = f; for (let i = 0; i < m; i++) s += u; // on ajoute les prix un par un
    return Math.round(s * 100) / 100;
  },
  // l'écart est le même à partir de n'importe quelle valeur : on part de 10, puis de 23
  'Raisonner sur les écarts': (q) => {
    const f = expr(q.statement), s = q.statement, ecart = (h) => [10, 23].map((x) => Math.abs(f(x + h) - f(x)));
    if (/faut-il augmenter/.test(s)) { const E = lire(s.match(/augmente de \$([\d{},]+)\$ \?/)[1]); let h = 1; while (Math.abs(f(h) - f(0) - E) > 1e-9 && h < 200) h++; return h; }
    const h = lire((s.match(/x\$ augmente de \$(\d+)\$/) || s.match(/(?:en|monte de|dure) \$(\d+)\$/))[1]), [x, y] = ecart(h);
    if (Math.abs(x - y) > 1e-9) throw new Error('écart variable');
    return Math.round(x * 100) / 100;
  },
  // on essaie toutes les valeurs de départ entières : la variation doit être la même jusqu'aux deux mesures
  'Deux mesures pour retrouver le départ': (q) => {
    const m = [...q.statement.matchAll(/Après \$(\d+)\$ \w+, [^$]*\$(\d+)\$/g)].map((x) => [+x[1], +x[2]]), bons = [];
    for (let b = 0; b <= 400; b++) if (Math.abs((m[0][1] - b) * m[1][0] - (m[1][1] - b) * m[0][0]) < 1e-9) bons.push(b);
    if (bons.length !== 1) throw new Error('départ non unique');
    return bons[0];
  },
  // on remplace chaque image à son tour : une seule correction rend les cinq points alignés
  'Une valeur fausse dans un tableau': (q) => {
    const [X, Y] = q.statement.split('\n').filter((l) => /^\| \$(x|f\(x\))\$/.test(l)).map((l) => [...l.matchAll(/\$(-?\d+)\$/g)].map((m) => +m[1]));
    const bons = [];
    for (let i = 0; i < 5; i++) for (let y = -120; y <= 120; y++) {
      const Z = Y.slice(); Z[i] = y;
      if (y !== Y[i] && Z.every((z, k) => (z - Z[0]) * (X[4] - X[0]) === (Z[4] - Z[0]) * (X[k] - X[0]))) bons.push(y);
    }
    if (bons.length !== 1) throw new Error(`${bons.length} corrections possibles`);
    return bons[0];
  },
  // distance parcourue de la minute 0 à la minute 60, en prolongeant la droite
  'Lire une vitesse sur un graphique': (q) => {
    const [x, y, u, v] = label(q).match(/passant par \((-?[\d,]+) ; (-?[\d,]+)\), \((-?[\d,]+) ; (-?[\d,]+)\)/).slice(1).map(lire), d = { p: [x, y, u, v] };
    return Math.round(Math.abs(image(d, 60) - image(d, 0)) * 100) / 100;
  },
  // on applique chaque phrase à 100
  'Hausses et baisses : quelles phrases sont vraies ?': (q, o) => o.multi(q, (t) => {
    const n = [...t.matchAll(/\$([\d{},]+)(?:\\,\\%)?\$/g)].map((m) => lire(m[1])), egal = (a, b) => Math.abs(a - b) < 1e-9;
    if (/^Augmenter .* multiplier/.test(t)) return egal(100 + n[0], 100 * n[1]);
    if (/^Multiplier/.test(t)) return egal(100 * n[0], 100 - n[1]);
    if (/puis encore/.test(t)) return egal(100 * (1 - n[0] / 100) * (1 - n[1] / 100), 100 - n[2]);
    if (/c'est doubler/.test(t)) return egal(100 + n[0], 200);
    if (/^Doubler, puis/.test(t)) return egal(200 * (1 - n[0] / 100), 100);
    if (/revenir au départ/.test(t)) return egal(100 * (1 + n[0] / 100) * (1 - n[1] / 100), 100);
    if (/diviser par/.test(t)) return egal(100 - n[0], 100 / n[1]);
    throw new Error(`phrase inconnue : ${t}`);
  }),
  // on ajoute les tables une à une, d'après les trois premiers dessins, jusqu'à asseoir tout le monde
  'Défi : des tables bout à bout': (q) => {
    const [a, b, c] = label(q).match(/Avec 1 table, (\d+) chaises ; avec 2 tables, (\d+) chaises ; avec 3 tables, (\d+) chaises/).slice(1).map(Number), N = lire(q.statement.match(/attend \$(\d+)\$/)[1]);
    if (b - a !== c - b || (q.statement.match(/<circle/g) || []).length !== a + b + c) throw new Error('dessin et description différents');
    let n = 1, places = a; while (places < N) { n++; places += b - a; }
    return n;
  },
  // on essaie tous les montants entiers
  'Défi : fixer un tarif': (q) => {
    const s = q.statement, p = lire(s.match(/payer \$(\d+)\$/)[1]), n = lire(s.match(/autant pour \$(\d+)\$/)[1]), S = (s.match(/paie \$(\d+)\$ € au départ/) || [])[1], r = (s.match(/seulement \$(\d+)\$ € par/) || [])[1];
    const cout = (x) => (S ? +S + n * x : x + n * r); let x = 0; while (cout(x) < n * p) x++;
    if (cout(x) !== n * p) throw new Error('pas de montant entier');
    return x;
  },
  // on essaie les pourcentages de demi-point en demi-point
  'Défi : revenir à la valeur de départ': (q) => {
    const [, sens, n] = q.statement.match(/(augmente|baisse) (?:un prix )?de \$([\d{},]+)\\,\\%\$/), x = lire(n), hausse = sens === 'augmente', prix = hausse ? 100 + x : 100 - x; let y = 0;
    while (Math.abs(prix * (hausse ? 1 - y / 100 : 1 + y / 100) - 100) > 1e-9) { y += 0.5; if (y > 1000) throw new Error('aucun pourcentage'); }
    return y;
  },
  // zéro cherché parmi les entiers, puis aire du triangle par ses coordonnées
  'Défi : un triangle entre une droite et les axes': (q) => {
    const f = expr(q.statement); let z = -20; while (Math.abs(f(z)) > 1e-9) { z++; if (z > 20) throw new Error('pas de zéro'); }
    return Math.abs(0 * f(0) - z * f(0)) / 2;
  }
};
