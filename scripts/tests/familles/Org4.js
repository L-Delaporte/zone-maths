'use strict';
/** Org4 : chaque réponse est retrouvée d'après le seul énoncé affiché, en énumérant les issues une par une. */
const lire = (s) => Number(String(s).replace(/\\,|\s/g, '').replace('{,}', '.').replace(',', '.'));
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const suite = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
/** Toutes les listes de n éléments pris dans L */
const listes = (L, n) => (n ? listes(L, n - 1).flatMap((l) => L.map((x) => [...l, x])) : [[]]);

/** Issues d'une expérience décrite en une phrase, et sens d'un événement écrit en mots : une fonction vraie ou fausse sur chaque issue */
const issues = (s) => {
  let m;
  if ((m = s.match(/jeton numéroté de \$1\$ à \$(\d+)\$/))) return suite(1, +m[1]);
  if ((m = s.match(/On lance \$(\d)\$ fois de suite une pièce/))) return listes(['pile', 'face'], +m[1]);
  if (/jetons bleus, rouges et verts/.test(s)) return ['bleu', 'rouge', 'vert'];
  if (/deux dés/.test(s)) return listes(suite(1, 6), 2);
  if (/\$10\$ questions/.test(s)) return suite(0, 10);
  throw new Error('expérience inconnue');
};
const evenement = (phrase) => {
  const t = phrase.replace(/\$/g, '').trim(), n = Number((t.match(/\d+/) || [])[0]), nombre = (f) => (l) => l.filter(f).length;
  let m;
  if ((m = t.match(/^obtenir (?:au moins une fois (pile|face)|(pile|face) à chaque lancer|une seule fois (pile|face))$/))) {
    const c = nombre((x) => x === (m[1] || m[2] || m[3]));
    return (l) => (m[1] ? c(l) > 0 : m[2] ? c(l) === l.length : c(l) === 1);
  }
  if ((m = t.match(/^(ne pas )?tirer un jeton (.*)$/))) { const L = m[2].split(' ou '); return (c) => L.includes(c) !== !!m[1]; }
  if ((m = t.match(/^obtenir (deux nombres|au moins un nombre|un seul nombre) (pair|impair)s?$/))) { const c = nombre((x) => (x % 2 === 0) === (m[2] === 'pair')); return (l) => (/deux/.test(m[1]) ? c(l) === 2 : /moins/.test(m[1]) ? c(l) > 0 : c(l) === 1); }
  if (/strictement (inférieur|moins)/.test(t)) return (x) => x < n;
  if (/strictement (supérieur|plus)/.test(t)) return (x) => x > n;
  if (/ou moins|au plus/.test(t)) return (x) => x <= n;
  if (/ou plus|au moins/.test(t)) return (x) => x >= n;
  if (/exactement/.test(t)) return (x) => x === n;
  throw new Error(`événement inconnu : ${phrase}`);
};

/** Fraction irréductible écrite comme l'élève la tape */
const quotient = (n, d, o) => { const g = o.pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
/** Loi binomiale : probabilité d'obtenir k succès en n essais, à une chance sur deux */
const binome = (n, k) => { let l = -n * Math.log(2); for (let i = 1; i <= k; i++) l += Math.log(n - k + i) - Math.log(i); return Math.exp(l); };
const COUPLES = listes([1, 2, 3, 4, 5, 6], 2);
/** Événement sur deux dés (bleu, rouge), écrit en une phrase */
const surDeuxDes = (phrase) => {
  const t = phrase.replace(/\$/g, ''), n = Number((t.match(/\d+/) || [])[0]), m = t.match(/(im)?pairs?\b/), p = (x) => (m ? x % 2 === (m[1] ? 1 : 0) : x === n);
  if (/^La somme/.test(t)) return ([b, r]) => (/égale à/.test(t) ? (/au plus/.test(t) ? b + r <= n : /au moins/.test(t) ? b + r >= n : b + r === n) : b + r > n);
  if (/plus grand des deux/.test(t)) return ([b, r]) => (b === n || r === n) && b <= n && r <= n;
  if (/plus petit des deux/.test(t)) return ([b, r]) => (b === n || r === n) && b >= n && r >= n;
  if (/plus grand que le dé rouge/.test(t)) return ([b, r]) => b > r;
  if (/au moins égal à celui/.test(t)) return ([b, r]) => b >= r;
  if (/se suivent/.test(t)) return ([b, r]) => b + 1 === r || r + 1 === b;
  if (/de plus que le dé rouge/.test(t)) return ([b, r]) => b - r === n;
  if (/nombres différents/.test(t)) return ([b, r]) => b !== r;
  if (/^Aucun .* ne dépasse/.test(t)) return ([b, r]) => !(b > n) && !(r > n);
  if (/^Chacun des deux dés donne au moins/.test(t)) return ([b, r]) => !(b < n) && !(r < n);
  if (/^Au moins un des deux dés dépasse/.test(t)) return ([b, r]) => b > n || r > n;
  if (/^Le dé bleu ne dépasse pas/.test(t)) return ([b]) => !(b > n);
  if (/^Chacun des deux dés donne un nombre/.test(t)) return ([b, r]) => p(b) && p(r);
  if (/^Au moins un des deux dés donne/.test(t)) return ([b, r]) => p(b) || p(r);
  if (/^Un seul des deux dés donne/.test(t)) return ([b, r]) => p(b) + p(r) === 1;
  if (/^Le dé bleu donne un nombre (im)?pair/.test(t)) return ([b]) => p(b);
  throw new Error(`événement inconnu : ${phrase}`);
};
/** Situation : les issues citées ont-elles la même chance ? On compte les cas de chacune ; faux s'il n'y a rien à compter */
const memeChance = (t) => {
  const N = [...t.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]), I = t.split('Les issues :')[1] || '', egaux = (l) => l.every((x) => x === l[0]), compte = (L, f) => L.filter(f).length;
  if (/deux dés/.test(t)) return egaux(suite(2, 12).map((s) => compte(COUPLES, ([b, r]) => b + r === s)));
  if (/deux fois une pièce/.test(t)) return egaux(I.replace('.', '').split(',').map((c) => compte(listes(['pile', 'face'], 2), (l) => l.join(' puis ') === c.trim())));
  if (/deux pièces/.test(t)) return egaux([2, 0, 1].map((k) => compte(listes([0, 1], 2), ([x, y]) => x + y === k)));
  if (/pair, un nombre impair/.test(I)) return egaux([0, 1].map((z) => compte(suite(1, N[0]), (x) => x % 2 === z)));
  if (/ne pas obtenir/.test(I)) return egaux([compte(suite(1, N[0]), (x) => x === N[1]), compte(suite(1, N[0]), (x) => x !== N[1])]);
  if (/dé équilibré/.test(t)) return N[0] === N[2] && N[1] === 1;
  if (/dans un sac/.test(t)) return N[0] === N[1];
  if (/32\$ cartes bien mélangé|secteurs de même taille|tire au sort/.test(t)) return N[0] === N[1];
  if (/lettre du mot/.test(t)) { const mot = [...t.match(/mot ([A-Z]+)/)[1]]; return egaux(I.replace('.', '').split(',').map((c) => compte(mot, (x) => x === c.trim()))); }
  if (/dont un seul est juste/.test(t)) return N[0] - 1 === 1;
  if (/gobelet|équipes/.test(t)) return false;
  throw new Error(`situation inconnue : ${t}`);
};

/** Condition d'un script sur deux dés : « a + b > 7 », « a = 4 ou b = 4 », « a = b » */
const condition = (t) => {
  const [mot] = t.match(/ ou | et /) || [], L = (mot ? t.split(mot) : [t]).map((c) => {
    const m = c.match(/^(a \+ b|a|b) ([<>=]) (\d+|b)$/);
    if (!m) throw new Error(`condition inconnue : ${c}`);
    return (a, b) => { const x = { a, b, 'a + b': a + b }[m[1]], y = m[3] === 'b' ? b : +m[3]; return m[2] === '=' ? x === y : m[2] === '<' ? x < y : x > y; };
  });
  return ([a, b]) => (mot === ' ou ' ? L.some((f) => f(a, b)) : L.every((f) => f(a, b)));
};
/** Règle d'un jeu avec deux dés, écrite en une phrase */
const regle = (t) => {
  const n = +(t.match(/\$(\d+)\$/) || [])[1], combien = (l, f) => l.filter(f).length;
  if (/le même nombre/.test(t)) return ([a, b]) => a - b === 0;
  if (/^la somme .* au moins égale/.test(t)) return ([a, b]) => a + b >= n;
  if (/^la somme .* est égale/.test(t)) return ([a, b]) => a + b === n;
  if (/^les deux dés donnent (chacun )?un nombre pair$/.test(t)) return ([a, b]) => (a * b) % 4 === 0 && (a + b) % 2 === 0;
  if (/^aucun des deux dés ne donne/.test(t)) return (l) => combien(l, (x) => x === n) === 0;
  if (/^les deux dés donnent (chacun )?un nombre strictement supérieur/.test(t)) return (l) => combien(l, (x) => x > n) === 2;
  if (/au moins, donne \$\d\$ ou moins$/.test(t)) return (l) => combien(l, (x) => x <= n) >= 1;
  if (/^au moins un des deux dés donne \$\d\$$/.test(t)) return (l) => combien(l, (x) => x === n) >= 1;
  throw new Error(`règle inconnue : ${t}`);
};

module.exports = {
  // secteurs comptés dans la description, un par un
  'Lire une roue coloriée': (q, o) => {
    const S = label(q).match(/montre : ([^.]*)\./)[1].split(', '), m = q.statement.match(/la flèche (ne désigne pas|désigne) un secteur ([a-z ]+) \?/), C = m[2].split(' ou ');
    const n = S.filter((s) => C.includes(s) !== /ne/.test(m[1].slice(0, 3))).length, g = o.pgcd(n, S.length);
    if (S.length !== +label(q).match(/en (\d+) secteurs/)[1]) throw new Error('nombre de secteurs');
    return `${n / g}/${S.length / g}`;
  },
  // on cherche le pourcentage entier p tel que p × total = 100 × effectif
  'Écrire une probabilité en pourcentage': (q) => {
    const s = q.statement, [a, b] = [...s.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]), [k, n] = /, dont |classe de/.test(s) ? [b, a] : [a, a + b];
    return suite(0, 100).find((p) => p * n === 100 * k);
  },
  // toutes les issues : le contraire se réalise exactement quand E ne se réalise pas
  "Choisir l'événement contraire": (q) => {
    const O = issues(q.statement), E = evenement(q.statement.match(/événement E : « (.*?) »\./)[1]);
    return q.options.map((t) => { const f = evenement(t); return O.every((x) => f(x) !== E(x)); });
  },
  'Quel jeu donne le plus de chances ?': (q) => {
    const J = [...q.statement.matchAll(/- pour ([a-zé ]+) : \$(.*?)\$(?=\n|$)/g)].map((m) => { const f = m[2].match(/dfrac\{(\d+)\}\{(\d+)\}/); return [m[1], f ? f[1] / f[2] : /%/.test(m[2]) ? parseInt(m[2], 10) / 100 : lire(m[2])]; });
    if (J.length !== 3) throw new Error('trois jeux attendus');
    return J.sort((x, y) => y[1] - x[1])[0][0];
  },
  // chaque personne ou objet du tableau est compté une fois
  "Choisir au hasard dans un tableau d'effectifs": (q, o) => {
    const T = q.statement.split('\n').filter((l) => /^\|/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.replace(/[$*]/g, '').trim())), que = q.statement.match(/probabilité que ce soit un (.*?) \?/)[1];
    const vise = (h) => que.includes(h.replace(' et plus', ' ou plus').replace(/s$/, '')), tous = T.slice(2).flatMap((l) => l.slice(1).flatMap((n, j) => Array(+n).fill([l[0], T[0][j + 1]])));
    const parLigne = T.slice(2).some((l) => vise(l[0])), parColonne = T[0].slice(1).some(vise);
    return quotient(tous.filter(([a, b]) => (!parLigne || vise(a)) && (!parColonne || vise(b))).length, tous.length, o);
  },
  'Toutes les issues ont-elles la même chance ?': (q, o) => o.multi(q, memeChance),
  'Ce que le hasard permet de prévoir': (q) => {
    const s = q.statement, n = /pièce/.test(s) ? 2 : /un dé équilibré/.test(s) ? 6 : +(s.match(/a \$(\d)\$ secteurs/) || [])[1];
    if (/(lancer|tour) suivant/.test(s)) return q.options.map((t) => { const m = t.match(/\$1\$ chance sur \$(\d)\$/); return !!m && +m[1] === n && /comme à chaque/.test(t); });
    if (/Combien de fois/.test(s)) { const N = lire(s.match(/\$([\d\\,]+)\$ fois/)[1]); return q.options.map((t) => /^Environ/.test(t) && lire(t.match(/\$([\d\\,]+)\$/)[1]) * n === N); }
    if (/Laquelle/.test(s)) { // probabilité, pour chaque série, d'une fréquence au-dessus de 0,6
      const P = [...s.matchAll(/([A-ZÉ][a-zéèê]+) la lance \$([\d\\,]+)\$ fois/g)].map((m) => { const N = lire(m[2]); return [m[1], suite(0, N).filter((k) => k / N > 0.6).reduce((r, k) => r + binome(N, k), 0)]; }).sort((a, b) => a[1] - b[1]);
      const qui = /dépasser/.test(s) ? P[1][0] : P[0][0]; return q.options.map((t) => t.includes(qui));
    }
    const [N, k] = [...s.matchAll(/\$([\d\\,]+)\$ fois/g)].map((m) => lire(m[1]));
    return q.options.map((t) => /sans doute proche/.test(t) && Math.abs(lire(t.match(/\$(.*?)\$/)[1]) - k / N) < 1e-9);
  },
  // tous les couples de deux objets différents dont le premier est de la sorte annoncée
  'Un second tirage, sans remettre': (q, o) => {
    const s = q.statement, [a, b] = [...s.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]), objets = suite(1, a + b), premier = (x) => x <= a;
    const [un, autre] = [['au lait', 'noir'], ['gagnant', 'perdant'], ['grise', 'noire'], ['rouge', 'noire']].find(([x]) => s.includes(x)), fin = s.match(/probabilité (.*?) \?/)[1], vise = fin.endsWith(un) ? premier : fin.endsWith(autre) ? (x) => !premier(x) : null;
    const C = objets.filter(premier).flatMap((x) => objets.filter((y) => y !== x).map((y) => [x, y]));
    return quotient(C.filter(([, y]) => vise(y)).length, C.length, o);
  },
  'Reconnaître un événement dans un tableau': (q) => {
    const cases = [...label(q).split('(bleu ; rouge) :')[1].matchAll(/\((\d) ; (\d)\)/g)].map((m) => m[1] + m[2]);
    return q.options.map((t) => { const f = surDeuxDes(t); return COUPLES.every(([b, r]) => !!f([b, r]) === cases.includes(`${b}${r}`)); });
  },
  // comparaison aux vingt points, confirmée par l'écart à la moyenne d'un dé équilibré
  'Trouver un dé truqué grâce à une simulation': (q) => {
    const P = label(q).match(/série simulée : ([\d, ]+)\./)[1].split(', ').map(Number), n = +q.statement.match(/séries de \$(\d+)\$ lancers/)[1], D = [...q.statement.matchAll(/- dé ([a-z]+) : \$(\d+)\$ fois/g)].map((m) => [m[1], +m[2]]);
    if (P.length !== 20 || D.length !== 3) throw new Error('vingt points et trois dés attendus');
    const loin = D.filter(([, v]) => v < Math.min(...P) || v > Math.max(...P)), rare = D.filter(([, v]) => Math.abs(v - n / 6) / Math.sqrt((n * 5) / 36) > 3.1);
    if (loin.length > 1 || loin.join() !== rare.join()) throw new Error('cas douteux');
    return loin.length ? `Oui, le dé ${loin[0][0]}.` : 'Non, aucun des trois.';
  },
  // contenu le plus vraisemblable : on compare la probabilité de cette série pour chaque nombre de rouges possible
  "Estimer le contenu d'une urne avec des fréquences": (q) => {
    const N = +q.statement.match(/contient \$(\d+)\$ boules/)[1], f = lire(label(q).match(/Après 1 000 tirages : ([\d,]+)/)[1]), r = 1000 * f, vrai = (k) => r * Math.log(k / N) + (1000 - r) * Math.log(1 - k / N);
    return suite(1, N - 1).sort((x, y) => vrai(y) - vrai(x))[0];
  },
  // chaque condition est essayée sur les 36 résultats
  'Compléter un script qui simule un jeu': (q) => {
    const R = regle(q.statement.match(/On gagne quand (.*?)\. [A-ZÉ]/)[1]);
    return q.options.map((t) => { const f = condition(t.replace(/`/g, '')); return COUPLES.every((c) => f(c) === R(c)); });
  },
  // tous les duels, face contre face
  'Un duel entre deux dés inhabituels': (q, o) => {
    const [R, B] = ['rouge', 'bleu'].map((c) => label(q).match(new RegExp(`dé ${c} : ([\\d, ]+)`))[1].split(',').map((x) => parseInt(x, 10)));
    if (R.length !== 6 || B.length !== 6 || [R, B].some((D) => D.reduce((x, y) => x + y) !== +q.statement.match(/la somme des six nombres est \$(\d+)\$/)[1])) throw new Error('six faces et la somme annoncée');
    return quotient(R.flatMap((r) => B.filter((b) => r - b > 0)).length, 36, o);
  },
  // chaque résultat des deux dés se produit le même nombre de fois : on additionne ce que chaque partie rapporte
  "Prévoir le bénéfice d'un stand": (q) => {
    const s = q.statement, G = regle(s.match(/équilibrés\. Si (.*?), il reçoit/)[1]), [mise, lot, N] = [/coûte \$(\d+)\$/, /a coûté \$(\d+)\$/, /prévoient \$(\d+)\$/].map((r) => +s.match(r)[1]);
    return COUPLES.reduce((x, c) => x + (N / 36) * (mise - (G(c) ? lot : 0)), 0);
  },
  "Rédiger avec l'événement contraire": (q, o) => o.ordre(q, [/L'événement contraire est/, /de ce contraire, on compte d'abord/, /^Parmi ces/, /du contraire est donc/, /^On soustrait cette probabilité/]),
  // nombres entiers de suites de résultats : on allonge les suites jusqu'à dépasser le seuil
  "Combien d'essais faut-il prévoir ?": (q) => {
    const s = q.statement, d = /pièce/.test(s) ? 2 : /un dé équilibré/.test(s) ? 6 : +s.match(/\$(\d)\$ (?:secteurs|réponses)/)[1], seuil = +s.match(/dépasse \$(\d+)\\,\\%\$/)[1];
    let toutes = d, ratees = d - 1, n = 1;
    while (100 * (toutes - ratees) <= seuil * toutes) { toutes *= d; ratees *= d - 1; n++; }
    return n;
  },
  // on essaie tous les totaux possibles
  'Passer des probabilités aux effectifs': (q) => {
    const s = q.statement, c = +s.match(/\$(\d+)\$/)[1], [, x, y] = s.match(/dfrac\{(\d+)\}\{(\d+)\}/).map(Number), v = lire(s.match(/celle .*? est \$([\d{},]+)\$/)[1]), entier = (z) => Math.abs(z - Math.round(z)) < 1e-9;
    const T = suite(1, 1000).filter((n) => entier((n * x) / y) && entier(n * v) && Math.abs(n - (n * x) / y - n * v - c) < 1e-9);
    if (T.length !== 1) throw new Error('un seul total attendu');
    return /en tout/.test(s.split('**')[1]) ? T[0] : (T[0] * x) / y;
  }
};
