'use strict';
/** 4D1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const dec = (s) => Number(String(s).replace(/[{}\s$]/g, '').replace(',', '.'));
const serie = (q) => q.statement.match(/\$\$([^$]+)\$\$/)[1].split(';').map((x) => (/x/.test(x) ? null : dec(x.replace(/~/g, ''))));
/** Médiane par définition : on retire la plus petite et la plus grande valeur tant qu'il en reste plus de deux. */
const mediane = (l) => { const s = [...l]; while (s.length > 2) { s.splice(s.indexOf(Math.min(...s)), 1); s.splice(s.indexOf(Math.max(...s)), 1); } return s.reduce((a, b) => a + b, 0) / s.length; };
/** Moyenne : le nombre pour lequel les écarts se compensent. */
const estMoyenne = (l, m) => Math.abs(l.reduce((a, x) => a + (x - m), 0)) < 1e-9;
const signe = (x) => (x > 1e-9 ? 'augmente' : x < -1e-9 ? 'baisse' : 'ne change pas');
const seule = (l) => { if (l.length !== 1) throw new Error(`${l.length} solutions`); return l[0]; };

module.exports = {
  // rangs du choix : autant de valeurs avant qu'après
  'Où se trouve la médiane ?': (q, o) => {
    const n = +o.grab(q.statement, /croissant les .*? de \$(\d+)\$/)[1];
    return q.options.map((t) => { const r = (t.match(/\d+/g) || [1, n]).map(Number); return r[0] - 1 === n - r[r.length - 1] && r[0] > 1; });
  },
  'Laquelle peut être la moyenne ?': (q) => { const v = serie(q); return q.options.map((t) => estMoyenne(v, +t.match(/\d+/)[0])); },
  '« Au plus », « au moins » sur un diagramme': (q, o) => {
    const e = [...label(q).split(' : ').slice(1).join(' : ').matchAll(/(\d+) (\d+)/g)].map((m) => [+m[1], +m[2]]), [, sens, k] = o.grab(texte(q), /\*\*(au plus|au moins|moins de|plus de) \$(\d)\$/);
    if (e.length !== 5) throw new Error('diagramme mal lu');
    let n = 0;
    for (const [v, x] of e) for (let i = 0; i < x; i++) if (sens === 'au plus' ? !(v > k) : sens === 'au moins' ? !(v < k) : sens === 'moins de' ? v < k : v > k) n++;
    return n;
  },
  // on compare les écarts à la valeur proposée : le total des écarts est négatif, nul ou positif
  'Réunir deux groupes, sans calculer': (q) => {
    const [a, x, b, y] = [...texte(q).matchAll(/\$(\d+)\$/g)].map((m) => +m[1]);
    return q.options.map((t) => { const s = +t.match(/\d+/)[0], e = a * (x - s) + b * (y - s); return /exactement/.test(t) ? e === 0 : /moins/.test(t) ? e < 0 : e > 0; });
  },
  'Une valeur cachée, la médiane connue': (q, o) => {
    const v = serie(q), k = v.indexOf(null), m = dec(o.grab(texte(q), /cette série est \$([\d{},]+)\$/)[1]), sol = [];
    for (let x = v[k - 1] === undefined ? 0 : v[k - 1]; x <= (v[k + 1] === undefined ? 99 : v[k + 1]); x++) if (mediane(v.map((z) => (z === null ? x : z))) === m) sol.push(x);
    return seule(sol);
  },
  'Quel nombre répond à la question ?': (q) => {
    const s = q.statement, w = /total|partageant/.test(s) ? 'la moyenne' : /moitié/.test(s) ? 'la médiane' : /plus grande quantité|quel jour/.test(s) ? 'la valeur la plus fréquente' : /passeront tous|personne ne se baisse/.test(s) ? 'la plus grande valeur' : '';
    return q.options.map((t) => t === w);
  },
  'Un prix change : moyenne et médiane': (q, o) => {
    const v = serie(q), s = texte(q), w = [...v], tous = s.match(/Tous les prix (augmentent|baissent) de \$(\d+)\$/), passe = s.match(/à \$(\d+)\$ € passe à \$(\d+)\$/);
    if (tous) w.forEach((x, i) => { w[i] = x + (tous[1] === 'augmentent' ? 1 : -1) * tous[2]; });
    else if (passe) w[v.indexOf(+passe[1])] = +passe[2];
    else { const [, a, x, k, b, y, h] = o.grab(s, /à \$(\d+)\$ € (augmente|baisse) de \$(\d+)\$ €, et celui à \$(\d+)\$ € (augmente|baisse) de \$(\d+)\$/); w[v.indexOf(+a)] += (x === 'augmente' ? 1 : -1) * k; w[v.indexOf(+b)] += (y === 'augmente' ? 1 : -1) * h; }
    const moy = signe(w.reduce((a, x, i) => a + x - v[i], 0)), med = signe(mediane(w) - mediane(v));
    return q.options.map((t) => t === `La moyenne ${moy}, la médiane ${med}.`);
  },
  'Pour aller plus loin : deux séries sur un axe': (q, o) => {
    const [, a, la, b, lb] = o.grab(label(q), /de 0 à 20\. ([^.:]+) : ([\d, ]+)\. ([^.:]+) : ([\d, ]+)\./), N = { [a]: la.split(',').map(Number), [b]: lb.split(',').map(Number) };
    const qui = (t) => N[[a, b].map((n) => [t.indexOf(n), n]).filter((x) => x[0] >= 0).sort((x, y) => x[0] - y[0])[0][1]], autre = (l) => (l === N[a] ? N[b] : N[a]), et = (l) => Math.max(...l.map((x) => Math.max(...l.map((y) => x - y))));
    return o.multi(q, (t) => {
      if (/forcément/.test(t)) return false; // une étendue ne détermine pas une moyenne
      const l = qui(t), k = +(t.match(/\$(\d+)\$/) || [])[1];
      if (/^La médiane/.test(t)) return mediane(l) === k;
      if (/même moyenne/.test(t)) return N[a].reduce((s, x, i) => s + x - N[b][i], 0) === 0;
            if (/^L'étendue/.test(t)) return et(l) === k;
      if (/plus étalées/.test(t)) return et(l) > et(autre(l));
      if (/Au moins trois/.test(t)) return l.filter((x) => x >= k).length >= 3;
      throw new Error(`affirmation inconnue : ${t}`);
    });
  },
  // tous les effectifs possibles sont essayés
  'Un effectif caché par une tache': (q, o) => {
    const l = q.statement.split('\n').filter((x) => /^\|/.test(x)).map((x) => x.split('|').slice(2, -1).map((y) => y.trim())), v = l[0].map(Number), m = dec(o.grab(texte(q), /est exactement \$([\d{},]+)\$/)[1]), sol = [];
    for (let n = 0; n <= 200; n++) { const f = []; l[2].forEach((e, i) => { for (let k = 0; k < (e === '?' ? n : +e); k++) f.push(v[i]); }); if (estMoyenne(f, m)) sol.push(n); }
    return seule(sol);
  },
  // énumération : on cherche une série rangée qui respecte tout, en partant du plus grand nombre possible
  'La plus grande valeur possible': (q, o) => {
    const [, n, m, M] = o.grab(texte(q), /des \$(\d)\$ nombres est \$(\d+)\$ et leur \*\*moyenne\*\* est \$(\d+)\$/).map(Number), S = n * M, h = (n - 1) / 2;
    const existe = (rang, mini, reste, x) => {
      if (rang === n) return reste === x && x >= mini;
      if (rang === h + 1) return m >= mini && existe(rang + 1, m, reste - m, x);
      for (let k = mini; k <= (rang <= h ? m : x) && k <= reste; k++) if (existe(rang + 1, k, reste - k, x)) return true;
      return false;
    };
    for (let x = S; x > 0; x--) if (existe(1, 1, S, x)) return x;
    throw new Error('aucune série');
  },
  'Ajouter deux valeurs sans changer la médiane': (q, o) => { const v = serie(q), m = mediane(v); return o.multi(q, (t) => mediane([...v, ...t.match(/\d+/g).map(Number)]) === m); }
};
