'use strict';
/** Org1 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et description de la figure), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const nombre = (s) => Number(String(s).replace(/\{,\}|,/g, '.').replace(/−/g, '-'));

/** Couple (départ, arrivée) dit par une phrase ou par une égalité ; null si ce n'est ni l'un ni l'autre */
const couple = (s) => {
  const t = s.replace(/\$/g, ''), N = '(-?\\d+)';
  for (const [re, i, j] of [[`\\b[fgh]\\(${N}\\) = ${N}`, 1, 2], [`${N} est l'image de ${N}`, 2, 1], [`${N} a pour image ${N}`, 1, 2], [`${N} est un antécédent de ${N}`, 1, 2], [`${N} a pour antécédent ${N}`, 2, 1]]) {
    const m = t.match(new RegExp(re)); if (m) return `${m[i]} donne ${m[j]}`;
  }
  return null;
};

/** Fonction donnée par une formule en LaTeX : « 3(x + 1)^2 », « -2x^2 + 7 », « 20 - 2t » */
const formule = (s, v) => {
  const js = s.replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/\^2/g, '**2').replace(/([\d)])\s*(?=[a-z(])/g, '$1*').replace(/^-/, '0-');
  if (!/^[\d\s.*+()a-z-]+$/.test(js)) throw new Error('formule illisible : ' + s);
  return Function(v, `return ${js};`);
};
/** Seul entier de -200 à 600 qui convient */
const seul = (ok) => { const l = []; for (let x = -200; x <= 600; x++) if (ok(x)) l.push(x); if (l.length !== 1) throw new Error(`${l.length} solutions entières`); return l[0]; };

/** Points cités par la description d'une courbe */
const points = (s) => [...s.matchAll(/\((-?[\d,]+) ; (-?[\d,]+)\)/g)].map((m) => [nombre(m[1]), nombre(m[2])]);

/** Phrases justes de chaque situation : # est ce qui entre dans la fonction, @ ce qui en sort */
const JUSTES = {
  T: ['À # h, il fait @ °C.', 'Il fait @ °C à # h.'], h: ['Au bout de # s, le ballon est à @ m du sol.', 'Le ballon est à @ m du sol au bout de # s.'], m: ['À # semaines, le chiot pèse @ kg.', 'Le chiot pèse @ kg à # semaines.'],
  p: ['Une course de # km coûte @ €.', 'On paie @ € pour une course de # km.'], d: ['À # km/h, il faut @ m pour s\'arrêter.', 'Il faut @ m pour s\'arrêter quand on roule à # km/h.'], b: ['Après # h, il reste @ % de batterie.', 'Il reste @ % de batterie après # h.']
};

module.exports = {
  // la phrase et l'égalité sont ramenées au même couple (départ, arrivée)
  'Traduire avec les mots image et antécédent': (q) => {
    const vu = couple(texte(q)); if (!vu) throw new Error('phrase non reconnue');
    return q.options.map((c) => couple(c) === vu);
  },
  // la machine devient un polynôme, calculé ensuite au nombre demandé
  'Suivre une machine à deux étapes': (q) => {
    let P = [0, 1, 0]; // coefficients de 1, x, x²
    for (const [, m] of label(q).matchAll(/boîte : ([^.]+)\./g)) {
      const n = Number((m.match(/\d+/) || [0])[0]);
      if (/^multiplier/.test(m)) P = P.map((c) => c * n);
      else if (/^mettre au carré/.test(m)) { if (P[2]) throw new Error('degré trop grand'); P = [P[0] ** 2, 2 * P[0] * P[1], P[1] ** 2]; } else P[0] += /^soustraire/.test(m) ? -n : n;
    }
    const x = Number(texte(q).match(/Calculer \$[fgh]\((-?\d+)\)\$/)[1]);
    return String((P[2] * x + P[1]) * x + P[0]);
  },
  'Que veut dire cette égalité ?': (q) => {
    const [, f, a, b] = texte(q).match(/l'égalité \$(\w)\((\d+)\) = (\d+)\$/);
    return q.options.map((c) => JUSTES[f].some((p) => p.replace('#', a).replace('@', b) === c.replace(/\$/g, '')));
  },

  // l'écart entre l'ordonnée et l'image est nul pour un seul point
  'Quel point est sur la courbe ?': (q) => {
    const f = formule(texte(q).match(/f\(x\) = ([^$]+)\$/)[1], 'x');
    return q.options.map((c) => { const [, x, y] = c.match(/^\$\((-?\d+) ; (-?\d+)\)\$$/); return f(+x) - y === 0; });
  },
  // chaque programme est exécuté sur quatre nombres
  'Quel programme pour cette formule ?': (q) => {
    const f = formule(texte(q).match(/f\(x\) = ([^$]+)\$/)[1], 'x');
    const execute = (c, x) => c.replace(/[$.]/g, '').split(', puis ').reduce((v, e) => { const n = Number((e.match(/\d+/) || [0])[0]); return /carré/i.test(e) ? v * v : /multiplier/i.test(e) ? v * n : /soustraire/i.test(e) ? v - n : v + n; }, x);
    return q.options.map((c) => [-3, 0, 2, 5].every((x) => execute(c, x) === f(x)));
  },
  'Tous les antécédents dans un tableau': (q) => {
    const [xs, ys] = q.statement.split('\n').filter((l) => /^\|.*\d/.test(l)).map((l) => l.split('|').slice(2, -1).map((c) => nombre(c.replace(/\$/g, '')))), b = Number(texte(q).match(/antécédents de \$(-?\d+)\$/)[1]);
    if (xs.length !== 7 || ys.length !== 7) throw new Error('tableau mal lu');
    return xs.filter((x, i) => ys[i] === b).join(';');
  },
  // « combien d'heures, de minutes, de semaines, de km d'altitude » : on essaie tous les départs entiers ; sinon on remplace
  'Image ou antécédent : que cherche-t-on ?': (q) => {
    const t = texte(q), [, v, s] = t.match(/\$\w\((\w)\) = ([^$]+)\$/), f = formule(s, v), question = t.match(/\*\*([^*]+)\*\*/)[1], n = Number(question.match(/\$(-?\d+)\$/)[1]);
    if (!/combien (?:d'heures|de minutes|de semaines|de km d'altitude)/.test(question)) return String(f(n));
    return String(seul((x) => f(x) === n));
  },

  // les deux points de la courbe placés à la hauteur demandée ; entre les deux, un point plus haut
  'Combien de temps au-dessus d\'un seuil ?': (q) => {
    const P = points(label(q)), N = nombre(texte(q).match(/(?:plus de|au moins) \$(\d+)\$/)[1]), l = P.filter((p) => p[1] === N).map((p) => p[0]);
    if (l.length !== 2 || !P.some(([x, y]) => x > l[0] && x < l[1] && y > N) || P.some(([x, y]) => (x < l[0] || x > l[1]) && y >= N)) throw new Error('seuil mal lu');
    return String(l[1] - l[0]).replace('.', ',');
  },
  // entre deux points voisins, la courbe monte ou descend : on compte les passages à la hauteur k
  'Affirmations sur une courbe': (q, o) => {
    const P = points(label(q)), f = (x) => { const p = P.find((t) => t[0] === x); return p ? p[1] : NaN; }, N = ['aucun', 'un', 'deux', 'trois', 'quatre', 'cinq'];
    if (P.length !== 8) throw new Error('huit points attendus');
    const nombreAnt = (k) => P.filter((p) => p[1] === k).length + P.slice(1).filter((p, i) => Math.min(p[1], P[i][1]) < k && Math.max(p[1], P[i][1]) > k).length;
    return o.multi(q, (t) => {
      const s = t.replace(/\$/g, ''), [u, v] = [...s.matchAll(/-?\d+/g)].map(Number), k = s.match(/ a exactement (\w+) antécédents?/);
      if (/^L'image de/.test(s)) return f(u) === v;
      if (/est un antécédent de/.test(s)) return f(u) === v;
      if (/^Le point/.test(s)) return f(u) === v;
      if (/n'a aucun antécédent/.test(s)) return nombreAnt(u) === 0;
      return nombreAnt(u) === N.indexOf(k[1]);
    });
  },
  'Retrouver la formule d\'un tableau': (q) => {
    const [xs, ys] = q.statement.split('\n').filter((l) => /^\|.*\d/.test(l)).map((l) => l.split('|').slice(2, -1).map((c) => nombre(c.replace(/\$/g, ''))));
    return q.options.map((c) => { const f = formule(c.match(/= ([^$]+)\$/)[1], 'x'); return xs.length === 4 && xs.every((x, i) => f(x) === ys[i]); });
  },
  // l'alphabet entier est codé, puis chaque nombre du message y est retrouvé
  'Décoder un message': (q) => {
    const t = texte(q), f = formule(t.match(/f\(x\) = ([^$]+)\$/)[1], 'x'), code = t.match(/mot codé : ([^.]+)\./)[1].replace(/\$/g, '').split(' ; ').map(Number), table = {};
    for (const [, l, r] of label(q).matchAll(/\b([A-Z]) (\d+)/g)) table[f(+r)] = l;
    return code.map((n) => table[n]).join('');
  },

  // plus une partie est large, plus elle est longue à remplir : une seule courbe range les trois durées comme les trois largeurs
  'Défi : un récipient qui se remplit': (q) => {
    const [forme, courbes] = [...q.statement.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]), l = [...forme.matchAll(/largeur (\d+)/g)].map((m) => +m[1]);
    const ok = [...courbes.matchAll(/Courbe (\d) : le premier tiers de la hauteur prend (\d+) % du temps, le deuxième (\d+) %, le troisième (\d+) %/g)]
      .filter((m) => { const d = m.slice(2).map(Number); return l.every((v, i) => l.every((w, j) => Math.sign(v - w) === Math.sign(d[i] - d[j]))); });
    if (l.length !== 3 || ok.length !== 1) throw new Error(`${ok.length} courbes possibles`);
    return ok[0][1];
  },
  // tous les entiers sont essayés
  'Défi : un nombre et son image': (q) => {
    const t = texte(q), f = formule(t.match(/f\(x\) = ([^$]+)\$/)[1], 'x'), k = { 'ce nombre lui-même': 1, 'le double de ce nombre': 2, 'le triple de ce nombre': 3, 'l\'opposé de ce nombre': -1 }[t.match(/est \*\*([^*]+)\*\*/)[1]];
    return String(seul((x) => f(x) === k * x));
  },
  // les étapes, après avoir vérifié que le carré demandé est bien négatif
  'Défi : prouver qu\'un nombre n\'a pas d\'antécédent': (q, o) => {
    const [, f, N] = texte(q).match(/f\(x\) = ([^$]+)\$\. On veut démontrer que \$(-?\d+)\$/), [, a, c] = f.match(/^(-?\d+)x\^2 ([+-] \d+)$/), carre = (N - Number(c.replace(' ', ''))) / a;
    if (!(carre < 0) || !texte(q).includes(`$x^2 = ${carre}$.`)) throw new Error('le carré attendu est négatif');
    return o.ordre(q, [/^On cherche un nombre/, /^On (?:ajoute|soustrait)/, /^On divise/, /^Or un carré/, /^Donc/]);
  },
  // la hauteur est nulle en 0 et en D : elle s'écrit c x (D - x)
  'Défi : une trajectoire à compléter': (q) => {
    const t = texte(q), c = nombre(t.match(/ax - ([\d{},]+)x\^2/)[1]), D = Number(t.match(/\$(\d+)\$ m (?:du point de tir|de large|du jet)\./)[1]), m = Number(t.match(/\*\*[^*]*\$(\d+)\$ m[^*]*\*\*/)[1]);
    return String(Math.round(1e6 * c * m * (D - m)) / 1e6).replace('.', ',');
  }
};
