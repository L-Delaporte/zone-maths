'use strict';
/**
 * 1T3 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur :
 * formules de tableur et programmes exécutés, relations essayées sur les points de la figure, termes énumérés un par un.
 */
const erreur = (m) => { throw new Error(m); };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const N = (s) => Number(String(s).replace(/\\,|[\s\u202f\u00a0]/g, '').replace('{,}', '.').replace(',', '.'));
const r6 = (x) => Math.round(x * 1e6) / 1e6;
const proche = (a, b) => Math.abs(a - b) < 1e-6;
/** Calcul simple : nombres, + - * / et parenthèses, de gauche à droite avec priorités */
const calcule = (s) => {
  const t = s.match(/\d+(?:\.\d+)?|[-+*/()]/g); let i = 0;
  const facteur = () => { if (t[i] === '-') { i++; return -facteur(); } if (t[i] === '(') { i++; const v = expr(); i++; return v; } return Number(t[i++]); };
  const terme = () => { let v = facteur(); while (t[i] === '*' || t[i] === '/') { const o = t[i++], w = facteur(); v = o === '*' ? v * w : v / w; } return v; };
  const expr = () => { let v = terme(); while (t[i] === '+' || t[i] === '-') { const o = t[i++], w = terme(); v = o === '+' ? v + w : v - w; } return v; };
  const v = expr(); return i === t.length ? v : erreur(`calcul « ${s} »`);
};
/** Relation « u(n + 1) = … » appliquée à une valeur u et à un rang n */
const applique = (rel, u, n) => calcule(rel.split('= ')[1].replace(/\$/g, '').replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/u\(n\)/g, `(${u})`).replace(/(\d)n/g, `$1*${n}`).replace(/\bn\b/g, n));
/** Points « (n ; u) » lus dans la description de la figure, une liste par suite */
const points = (q) => label(q).split(/\. (?=Points)/).slice(1).map((s) => [...s.matchAll(/\((\d+) ; (-?[\d,]+)\)/g)].map((m) => N(m[2])));

module.exports = {
  // la formule est vraiment recopiée : à chaque ligne, sa référence descend d'une cellule
  'Une formule recopiée vers le bas': (q, o) => {
    const [, f] = o.grab(label(q), /sa formule est =B2(\S+)\./), B = { 2: N(o.grab(label(q), /Ligne 2 : 0, ([\d\s\u202f\u00a0,]+)\./)[1]) }, l = +o.grab(q.statement, /cellule B(\d) \?/)[1];
    for (let i = 3; i <= l; i++) B[i] = calcule(`${B[i - 1]}${f}`);
    return B[l];
  },
  'Lire une suite sur un nuage de points': (q, o) => {
    const [U] = points(q), r = /rang du terme égal à \$(\d+)\$/.exec(q.statement);
    if (r) { const l = U.map((x, i) => i).filter((i) => U[i] === +r[1]); return l.length === 1 ? l[0] : erreur('rang ambigu'); }
    const [, k, dedans, dehors] = o.grab(q.statement, /vaut \$u\((\d)( \+ 1)?\)( \+ 1)?\$/);
    return U[+k + (dedans ? 1 : 0)] + (dehors ? 1 : 0);
  },
  // on essaie sur une quantité de 1 000
  "D'un pourcentage à la raison": (q, o) => {
    const inv = /de raison \$([\d{},]+)\$/.exec(q.statement);
    if (inv) return r6(Math.abs(1000 * N(inv[1]) - 1000) / 10);
    const t = N(o.grab(q.statement, /de \$([\d{},]+)\\,\\%\$/)[1]); return r6((1000 + (/augmente/.test(q.statement) ? 10 : -10) * t) / 1000);
  },
  // chaque relation est essayée sur plusieurs quantités et plusieurs rangs
  'Choisir la relation de récurrence': (q, o) => {
    const [, x, p] = o.grab(q.statement, /\$(\d+)(\\,\\%)?\$/), sens = /augmente|se remplit|de plus/.test(q.statement) ? 1 : -1, vrai = (u) => u + sens * (p ? u * x / 100 : +x);
    return q.options.map((r) => [[1000, 1], [730, 4], [90, 2]].every(([u, n]) => proche(applique(r, u, n), vrai(u))));
  },
  // chaque situation est jouée sur trois étapes, puis on compare différences et quotients
  'Trier des situations': (q, o) => o.multi(q, (t) => {
    const x = N((/\$(\d+)(?:\\,\\%)?\$/.exec(t) || [0, '0'])[1]), y = N((/accueille \$(\d+)\$/.exec(t) || [0, '0'])[1]);
    const f = /accueille/.test(t) ? (u) => u * (1 - x / 100) + y : /double/.test(t) ? (u) => u + u : /moitié/.test(t) ? (u) => u - u / 2 : /%/.test(t) ? (u) => u + (/augmente/.test(t) ? 1 : -1) * u * x / 100 : (u) => u + (/plus|augmente/.test(t) ? x : -x);
    const l = /carré/.test(t) ? [1, 4, 9, 16] : [5123, 0, 0, 0]; if (l[1] === 0) for (let i = 1; i < 4; i++) l[i] = f(l[i - 1]);
    return (/suite géom/.test(q.statement) ? [l[1] / l[0], l[2] / l[1], l[3] / l[2]] : [l[1] - l[0], l[2] - l[1], l[3] - l[2]]).every((d, i, a) => Math.abs(d - a[0]) < 1e-9);
  }),
  // chaque formule est recopiée sur trois lignes
  'Choisir la formule à recopier': (q, o) => {
    const u0 = N(o.grab(label(q), /Ligne 2 : 0, ([\d\s\u202f\u00a0]+)\./)[1]), [, sens, x, p] = o.grab(q.statement, /(augmente|diminue)[^.$]*\$(\d+)(\\,\\%)?\$/), s = sens === 'augmente' ? 1 : -1, U = [u0];
    for (let i = 1; i < 4; i++) U.push(p ? U[i - 1] * (100 + s * x) / 100 : U[i - 1] + s * x);
    return q.options.map((f) => {
      const B = { 2: u0 }, e = f.replace(/[`=]/g, '').replace(/,/g, '.');
      for (let l = 3; l < 6; l++) B[l] = calcule(e.replace(/([AB])(\d)/g, (_, c, k) => (c === 'A' ? +k + l - 5 : `(${B[+k + l - 3]})`)));
      return U.every((u, i) => proche(u, B[i + 2]));
    });
  },
  // les termes sont écrits un par un, du rang 1 au rang demandé
  'Une suite qui commence au rang 1': (q, o) => {
    const x = +o.grab(q.statement.replace(/^[^$]*\$\d+\$/, ''), /\$(\d+)\$/)[1], n = +o.grab(q.statement, /Combien vaut \$u\((\d+)\)\$/)[1]; let u = +o.grab(q.statement, /u\(1\) = (\d+)/)[1];
    for (let k = 1; k < n; k++) u = /multiplié par/.test(q.statement) ? u * x : u + x;
    return u;
  },
  // le programme affiché est exécuté ligne par ligne
  "Prévoir l'affichage d'une boucle while": (q, o) => {
    const l = o.grab(q.statement, /```python\n([\s\S]*?)\n```/)[1].split('\n'), m = { u: +l[0].split('= ')[1], n: +l[1].split('= ')[1] }, [, op, S] = o.grab(l[2], /^while u (<=?|>=?) (\d+):$/), t = (e) => calcule(e.replace(/[un]/g, (c) => `(${m[c]})`));
    const vrai = () => ({ '<': m.u < +S, '<=': m.u <= +S, '>': m.u > +S, '>=': m.u >= +S })[op];
    for (let k = 0; vrai(); k++) { if (k > 50) erreur('boucle sans fin'); m.u = t(l[3].split('= ')[1]); m.n = t(l[4].split('= ')[1]); }
    return m[o.grab(l[5], /^print\((.)\)$/)[1]];
  },
  // chaque relation est essayée sur tous les points de la figure
  'Du nuage de points à la relation': (q) => { const [U] = points(q); return q.options.map((r) => U.slice(1).every((v, n) => proche(applique(r, U[n], n), v))); },
  // les départs et les arrivées sont comptés à chaque étape
  'Un pourcentage, puis une quantité fixe': (q, o) => {
    const [u0, p, c] = [...q.statement.matchAll(/\$(\d+)(?:\\,\\%)?\$/g)].map((m) => +m[1]); let u = u0;
    for (let k = 0; k < 2; k++) { u -= u * p / 100; u += c; }
    return r6(u);
  },
  // chaque étape est reconnue à ce qu'elle dit, puis placée après celle dont elle a besoin
  "Une justification à remettre dans l'ordre": (q, o) => {
    const rang = [/^(Pour passer|Après une)/, /c'est la multiplier/, /pour tout/, /Cette relation est/, /^Or cette/, /^(La suite|Cette raison)/], l = o.propositions(q).map(([a, t]) => [a, rang.findIndex((e) => e.test(t))]);
    return l.some((x) => x[1] < 0) ? erreur('étape inconnue') : l.sort((a, b) => a[1] - b[1]).map((x) => x[0]).join('');
  },
  // les prix sont écrits mois par mois, en centimes
  'Deux contrats de location': (q, o) => {
    const mois = /pendant trois mois/.test(q.statement) ? 3 : 4, [, a, r] = o.grab(q.statement, /Contrat A \| \$(\d+)\$ € \| \$(\d+)\$ €/).map(Number), [, b, t] = o.grab(q.statement, /Contrat B \| \$(\d+)\$ € \| \$(\d+)/).map(Number);
    let [x, y, s] = [100 * a, 100 * b, 0]; for (let k = 0; k < mois; k++) { s += x - y; x += 100 * r; y += y * t / 100; }
    return r6(Math.abs(s) / 100);
  },
  // l'expérience est refaite jour après jour
  'Remonter une croissance exponentielle': (q, o) => {
    const k = /double/.test(q.statement) ? 2 : 3, n = +o.grab(q.statement, /Au bout de \$(\d+)\$/)[1], fin = k ** n, m = { quatre: 4, huit: 8, seize: 16, neuf: 9, 'vingt-sept': 27 }, d = { quart: 4, 'huitième': 8, 'seizième': 16, 'neuvième': 9, 'vingt-septième': 27 };
    const r = /départ (\S+) fois plus grande/.exec(q.statement); let [s, t] = r ? [m[r[1]], 0] : [1, 0]; const but = r ? fin : fin / d[o.grab(q.statement, /combien [^?]* un (\S+) d[eu] /)[1]];
    while (s < but) { s *= k; t++; } return s === but ? t : erreur('jamais atteint');
  },
  // les barres sont posées cadre après cadre
  'Des cadres soudés en ligne': (q, o) => {
    const c = +o.grab(label(q), /chacun à (\d) côtés/)[1], b = /dispose de \$(\d+)\$ barres/.exec(q.statement), n = /ligne de \$(\d+)\$ cadres \?/.exec(q.statement); let [k, s] = [1, c];
    while (b ? s + c - 1 <= +b[1] : k < +n[1]) { k++; s += c - 1; }
    return b ? k : s;
  },
  // les deux suites sont prolongées à partir des points lus
  'Juger des affirmations sur deux suites': (q, o) => {
    const [U, W] = points(q), r = U[1] - U[0], k = W[1] / W[0]; while (U.length < 14) { U.push(U[U.length - 1] + r); W.push(W[W.length - 1] * k); }
    return o.multi(q, (t) => {
      let m;
      if ((m = /\$u\$ augmente de \$(\d+)\$/.exec(t))) return U.slice(1).every((x, i) => x - U[i] === +m[1]);
      if ((m = /\$v\$ augmente de \$(\d+)/.exec(t))) return W.slice(1).every((x, i) => proche(100 * (x - W[i]) / W[i], +m[1]));
      if ((m = /est le rang \$(\d+)\$/.exec(t))) return W.findIndex((x, i) => x > U[i]) === +m[1];
      if ((m = /\$([uv])\((\d+)\) = (\d+)\$/.exec(t))) return (m[1] === 'u' ? U : W)[+m[2]] === +m[3];
      return erreur('affirmation inconnue');
    });
  }
};
