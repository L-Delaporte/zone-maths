'use strict';
/** N5 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (essais successifs). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const nombres = (s) => (s.match(/\d+/g) || []).map(Number);

module.exports = {
  // on essaie tous les nombres à la place du point d'interrogation
  'Compléter un arbre de facteurs': (q) => {
    const m = label(q).match(/En haut : (\S+)\. .*gauche : (\S+), à droite : (\S+)\. .* gauche : (\S+) et (\S+)\. .* droite : (\S+) et (\S+)\.$/).slice(1);
    for (let x = 1; x <= 1000; x++) { const [h, g, d, a, b, c, e] = m.map((v) => (v === '?' ? x : +v)); if (a * b === g && c * e === d && g * d === h) return x; }
    return 'rien';
  },
  'Multiple ou diviseur : juger des phrases': (q, o) => o.multi(q, (t) => {
    const [x, y] = nombres(t);
    if (/seulement/.test(t)) return x === 1;
    return /est un diviseur de/.test(t) ? y % x === 0 : /est un multiple de/.test(t) ? x % y === 0 : null;
  }),
  'Former des rectangles avec des carreaux': (q, o) => { const n = +o.grab(q.statement, /former avec \$(\d+)\$ carreaux/)[1]; let k = 0; for (let l = 1; l <= n; l++) for (let L = l; L <= n; L++) if (l * L === n) k++; return k; },
  // premier : exactement deux diviseurs, comptés un par un ; la figure doit barrer ce que dit l'énoncé
  "Terminer un crible d'Ératosthène": (q, o) => {
    const [, a, b] = o.grab(q.statement, /y a-t-il de \$(\d+)\$ à \$(\d+)\$/).map(Number), P = nombres(o.grab(q.statement, /barré les multiples (.*?)\./)[1]);
    const nd = (n) => { let k = 0; for (let d = 1; d <= n; d++) if (n % d === 0) k++; return k; }, restent = [];
    let k = 0;
    for (let n = a; n <= b; n++) { if (nd(n) === 2) k++; if (P.every((p) => n % p || n === p)) restent.push(n); }
    if (label(q) !== `Tableau des nombres de ${a} à ${b}, dix par ligne. Nombres non barrés : ${restent.join(', ')}.`) return 'figure fausse';
    return k;
  },
  // on parcourt la guirlande lampe par lampe
  'Une guirlande à motif répété': (q, o) => {
    const m = +o.grab(q.statement, /motif de \$(\d+)\$ lampes/)[1], n = +o.grab(q.statement, /compte \$(\d+)\$ lampes/)[1], c = o.grab(q.statement, /lampes \*\*(\w+)s\*\*/)[1], M = o.grab(label(q), /deux motifs : (.*?), puis/)[1].split(', ');
    if (M.length !== 2 * m || M.some((x, i) => x !== M[i % m])) return 'motif faux';
    let k = 0; for (let i = 0; i < n; i++) if (M[i % m] === c) k++; return k;
  },
  'Lire les diviseurs dans une décomposition': (q, o) => {
    const N = o.grab(q.statement, /\$\$N = (.*?)\$\$/)[1].split('\\times').reduce((t, f) => { const [p, k] = f.trim().split('^').map(Number); return t * p ** (k || 1); }, 1);
    return o.multi(q, (t) => N % nombres(t)[0] === 0);
  },
  // la situation décide : en descendant pour un partage, en montant pour une rencontre
  'Choisir entre diviseur commun et multiple commun': (q) => {
    const [a, b] = [...q.statement.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]), partage = /cahiers|ruban|plateau/.test(q.statement), rencontre = /balises|roue|pains|livres/.test(q.statement);
    if (partage === rencontre) return 'situation inconnue';
    let x = partage ? Math.min(a, b) : 1;
    while (partage ? a % x || b % x : x % a || x % b) x += partage ? -1 : 1;
    return x;
  },
  // on parcourt les secondes une par une
  'Deux signaux sur une frise du temps': (q, o) => {
    const [, l1, l2] = o.grab(label(q), /bleu s'allume aux instants ([\d, ]+)\. .*orange s'allume aux instants ([\d, ]+)\./), [A, B] = [l1, l2].map(nombres), D = +o.grab(q.statement, /pendant les \$(\d+)\$ premières minutes/)[1];
    for (const l of [A, B]) if (l[0] !== 0 || l.length < 3 || l.some((t, i) => t !== i * l[1])) return 'frise irrégulière';
    if (A.some((t) => t && B.includes(t))) return 'la rencontre se lit sur la frise';
    let k = 0; for (let t = 0; t <= 60 * D; t++) if (t % A[1] === 0 && t % B[1] === 0) k++; return k;
  },
  // on exécute le programme affiché
  'Programme : le premier diviseur trouvé': (q, o) => {
    const N = +o.grab(q.statement, /On entre \$N = (\d+)\$/)[1], d0 = +o.grab(q.statement, /mettre d à (\d+)/)[1], pas = +o.grab(q.statement, /ajouter (\d+) à d\n/)[1];
    let d = d0, n = 0; while (N % d !== 0) { d += pas; n++; }
    return /Combien de fois la ligne/.test(q.statement) ? n : d;
  },
  // on fait le tour du terrain mètre par mètre
  "Défi : des poteaux autour d'un terrain": (q, o) => {
    const S = o.grab(q.statement, /côtés de \$(\d+)\$ m, \$(\d+)\$ m et \$(\d+)\$ m/).slice(1).map(Number), lu = nombres(label(q));
    if (lu.slice().sort((x, y) => x - y).join() !== S.slice().sort((x, y) => x - y).join() || S.some((c) => 2 * c >= S[0] + S[1] + S[2])) return 'triangle impossible';
    let e = Math.max(...S); while (S.some((c) => c % e)) e--;
    let k = 0; for (let t = 0; t < S[0] + S[1] + S[2]; t++) if (t % e === 0) k++; return k;
  },
  // on trace les traits un par un
  'Défi : une étoile tracée sur un cercle': (q, o) => {
    const [, n, k] = o.grab(q.statement, /\$(\d+)\$ points sont numérotés .*? avance de \$(\d+)\$ points/).map(Number), F = [...label(q).matchAll(/de (\d+) à (\d+)(?=[,.])/g)].map((m) => [+m[1], +m[2]]).slice(-3);
    let x = 0, t = 0; do { const y = (x + k) % n; if (t < 3 && (F[t][0] !== x || F[t][1] !== y)) return 'flèche fausse'; x = y; t++; } while (x); return t;
  },
  // chaque condition est relue dans l'énoncé, et tous les nombres à deux chiffres sont essayés
  'Défi : le nombre mystère': (q) => {
    const pr = (n) => { let k = 0; for (let d = 1; d <= n; d++) if (n % d === 0) k++; return k === 2; }, L = q.statement.split('\n').filter((l) => /^• /.test(l));
    const vrai = (l, x) => {
      const m = +(l.match(/multiple de \$(\d+)\$/) || [])[1], u = x % 10, d = (x - u) / 10;
      if (/ne suis pas un multiple/.test(l)) return x % m !== 0;
      if (/suis un multiple/.test(l)) return x % m === 0;
      if (/somme de mes chiffres/.test(l)) return pr(u + d);
      if (/dizaines est/.test(l)) return pr(d);
      if (/unités est/.test(l)) return pr(u);
      if (/plus petit que \$50\$/.test(l)) return x < 50;
      if (/plus grand que \$50\$/.test(l)) return x > 50;
      if (/échange mes deux chiffres/.test(l)) return 10 * u + d > 9 && pr(10 * u + d);
      if (/qui me suit/.test(l)) return pr(x + 1);
      if (/qui me précède/.test(l)) return pr(x - 1);
      throw new Error('condition inconnue : ' + l);
    };
    const S = []; for (let x = 10; x <= 99; x++) if (L.every((l) => vrai(l, x))) S.push(x);
    return L.length === 3 && S.length === 1 ? S[0] : `${S.length} solutions`;
  }
};
