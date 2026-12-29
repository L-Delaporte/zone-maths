'use strict';
/** 1TC3 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (effectifs, énumération de tous les cas, essais). */
const v = (s) => Number(String(s).replace(/[$\s]|\\,/g, '').replace(/\{,\}/g, '.').replace(',', '.'));
const ar = (x) => Math.round(x * 1e6) / 1e6;
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
const rangs = (q) => q.statement.split('\n').filter((l) => /^\|/.test(l) && !/-{3}/.test(l)).map((l) => l.split('|').slice(1, -1).map((x) => x.trim()));
const pc = (s) => [...s.matchAll(/\$([\d{},]+)\\,\\%\$/g)].map((m) => v(m[1]));
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const F = (n, d) => { const g = pgcd(n, d); return d === g ? String(n / g) : `${n / g}/${d / g}`; };
/** Toutes les listes de n issues prises dans une liste d'issues équiprobables */
const listes = (issues, n) => (n ? listes(issues, n - 1).flatMap((l) => issues.map((x) => [...l, x])) : [[]]);

module.exports = {
  // On relit les branches écrites sur la figure
  'Lire un arbre pondéré': (q) => {
    const A = {}, s = texte(q), [, X, dx, Y] = s.match(/on note \$([A-Z])\$ : « (.*?) » et \$([A-Z])\$ : «/);
    label(q).replace(/^Arbre pondéré\. /, '').replace(/\.$/, '').split(' ; ').forEach((t) => { const [n, p] = t.split(' : '); A[n] = p === undefined ? null : v(p); });
    const [, qui, quoi] = s.match(/On choisit (une?.*?)\. Quelle est la probabilité (.*?) \?/), avec = /livrée|grande ligne|abonnée|l'an dernier/.test(qui), non = /ne contienne pas|n'arrive pas|n'écoute pas|ne germe pas/.test(quoi);
    if (!dx) throw new Error('énoncé non lu');
    const d = avec ? X : `contraire de ${X}`, ici = A[`${d} puis ${non ? `contraire de ${Y}` : Y}`], soeur = A[`${d} puis ${non ? Y : `contraire de ${Y}`}`];
    return ar(ici === null ? (1000 - 1000 * soeur) / 1000 : ici);
  },
  // On compte les individus décrits par la question
  'Choisir le bon quotient': (q) => {
    const t = rangs(q), s = texte(q), n = [1, 2].map((i) => [1, 2].map((j) => v(t[i][j]))), parmi = s.match(/\*\*parmi (.*?)\*\*/)[1], fin = s.split('**.').pop();
    const M = { Chiens: /chien/, Chats: /chat/, Mineurs: /mineur/, Adultes: /adulte/, 'En tente': /tente/, 'En bungalow': /bungalow/, Romans: /roman/, Documentaires: /documentaire/, Adoptés: /adopté/, 'En attente': /attente/, Papier: /papier/, Numérique: /numérique/, Compétition: /compéti/, Loisir: /loisir/, 'Une semaine': /semaine/, 'Un week-end': /week-end/ };
    const L = [t[1][0], t[2][0]], C = [t[0][1], t[0][2]], ok = (i, j, x) => (!L.some((l) => M[l].test(x)) || M[L[i]].test(x)) && (!C.some((c) => M[c].test(x)) || M[C[j]].test(x));
    let tot = 0, bon = 0; [0, 1].forEach((i) => [0, 1].forEach((j) => { if (ok(i, j, parmi)) { tot += n[i][j]; if (ok(i, j, fin)) bon += n[i][j]; } }));
    return q.options.map((o) => { const [, a, b] = o.match(/frac\{(\d+)\}\{(\d+)\}/); return +a === bon && +b === tot; });
  },
  'Quels chemins conviennent ?': (q, o) => {
    const [, m, k, S0] = q.statement.match(/obtenir \*\*(exactement|au moins|au plus) (une?|deux) (.*?)\*\*/), S = q.statement.match(/On note \$([A-Z])\$/)[1], n = k === 'deux' ? 2 : 1;
    if (!S0) throw new Error('événement non lu');
    return o.multi(q, (t) => { const c = t.replace(/[^A-Z]/g, '').split('').filter((x) => x === S).length; return m === 'exactement' ? c === n : m === 'au moins' ? c >= n : c <= n; });
  },
  'Interpréter un tableau croisé': (q, o) => {
    const t = rangs(q), [[a, b], [c, d]] = [1, 2].map((i) => [v(t[i][1]), v(t[i][2])]), N = a + b + c + d, G = { chiens: 0, chats: 1, mineurs: 0, adultes: 1, tente: 0, bungalow: 1, romans: 0, documentaires: 1 }, mot = Object.keys(G);
    const ligne = (x) => G[mot.map((m) => [x.indexOf(m), m]).filter(([i]) => i >= 0).sort((x1, y1) => x1[0] - y1[0])[0][1]];
    return o.multi(q, (p) => {
      if (/^Les événements/.test(p)) return a * N === (a + b) * (a + c);
      if (/^La part/.test(p)) return /plus grande/.test(p) ? a * (c + d) > c * (a + b) : a * (c + d) < c * (a + b);
      if (/^Plus de la moitié/.test(p)) { const suj = p.split(' sont ')[0]; return mot.some((m) => suj.includes(m)) ? (ligne(suj) ? c > d : a > b) : a > c; }
      const x = v(p.match(/^\$([\d{},]+)/)[1]); return Math.abs((ligne(p.split('à la fois')[1]) ? c : a) - x * N / 100) < 1e-9;
    });
  },
  // Toutes les suites de résultats possibles
  'Pierre-feuille-ciseaux': (q) => {
    const s = q.statement, n = +s.match(/jouent \$(\d)\$ manches/)[1], T = listes(['G', 'N', 'P'], n), g = (l, x) => l.filter((y) => y === x).length;
    const f = /ne perde aucune/.test(s) ? (l) => !g(l, 'P') : /au moins une/.test(s) ? (l) => g(l, 'G') > 0 : /exactement une/.test(s) ? (l) => g(l, 'G') === 1 : /exactement deux/.test(s) ? (l) => g(l, 'G') === 2 : /gagne les (deux|trois|quatre) manches/.test(s) ? (l) => g(l, 'G') === n : null;
    return F(T.filter(f).length, T.length);
  },
  'Compter les erreurs d\'un test': (q) => {
    const s = texte(q), N = v(s.match(/\$([\d\\,]+)\$ (?:personnes|messages|billets)/)[1]), [p, u, w] = pc(s), Q = s.split('\n\n').pop(), vise = N / 100 * p, autre = N - vise;
    if (/en tout/.test(Q)) return ar(vise / 100 * u + autre / 100 * w);
    return /non malades|normaux|vrais/.test(Q) ? ar(autre / 100 * w) : ar(vise - vise / 100 * u);
  },
  // On refait le travail et on cherche la première égalité qui ne tient pas
  'Trouver l\'erreur : l\'arbre à retourner': (q) => {
    const s = q.statement, lu = [...s.split('\n\n')[0].matchAll(/\) = ([\d{},]+)\$/g)].map((m) => v(m[1])), [p, a, b] = lu;
    const t = p * a, r = (1 - p) * b, bon = [t, r, t + r, t / (t + r)], L = [...s.matchAll(/\*\*Ligne \d\*\* : \$(.*?)\$/g)].map((m) => m[1]), dit = L.map((l) => v(l.match(/([\d{},]+)$/)[1]));
    const F0 = L.findIndex((l, i) => Math.abs(dit[i] - bon[i]) > (i === 3 ? 0.0051 : 1e-9));
    const f4 = L[3].match(/frac\{([\d{},]+?)\}\{([\d{},]+?)\} /);
    return F0 >= 0 && F0 < 3 ? F0 + 1 : f4 && Math.abs(v(f4[1]) - t) < 1e-9 && Math.abs(v(f4[2]) - t - r) < 1e-9 ? 0 : 4;
  },
  'Un titre trompeur : comparer deux risques': (q) => { const [a, b, c, d] = [...q.statement.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]); return ar((d * a) / (c * b)); },
  'Un dé, trois événements': (q, o) => {
    const s = q.statement, N = +s.match(/à \$(\d+)\$ faces/)[1], E = {};
    [...s.matchAll(/\$([FGH])\$ : « obtenir (.*?) »/g)].forEach(([, n, d]) => { const k = +(d.match(/\d+/) || [0])[0]; E[n] = [...Array(N)].map((_, i) => i + 1).filter((x) => (/impair/.test(d) ? x % 2 : /pair/.test(d) ? !(x % 2) : /multiple/.test(d) ? !(x % k) : /inférieur/.test(d) ? x <= k : x >= k)); });
    const P = (l) => l.length / N, et = (x, y) => E[x].filter((n) => E[y].includes(n)), eg = (x, y) => Math.abs(x - y) < 1e-9;
    return o.multi(q, (p) => {
      const n = [...p.matchAll(/\$([FGH])\$/g)].map((m) => m[1]);
      if (/indépendants/.test(p)) return eg(P(et(...n)), P(E[n[0]]) * P(E[n[1]]));
      if (/incompatibles/.test(p)) return !et(...n).length;
      if (/^Savoir/.test(p)) { const d = et(...n).length / E[n[0]].length - P(E[n[1]]); return /plus/.test(p) ? d > 1e-9 : d < -1e-9; }
      const f = p.match(/frac\{(\d+)\}\{(\d+)\}/), x = f ? f[1] / f[2] : v(p.match(/= (\d+)/)[1]); return eg(et('F', 'G').length / E.F.length, x);
    });
  },
  // Toutes les suites de lancers, même après l'arrivée du lièvre
  'Le lièvre et la tortue': (q) => {
    const s = q.statement, f = +s.match(/à \$(\d+)\$ faces/)[1], n = +s.match(/à \$(\d)\$ cases/)[1], L = [...s.match(/Si le dé donne (.*?), le lièvre court/)[1].matchAll(/\d+/g)].map(Number);
    const T = listes([...Array(f)].map((_, i) => i + 1), n), l = T.filter((x) => x.some((y) => L.includes(y))).length; return /que le lièvre gagne/.test(s) ? F(l, T.length) : F(T.length - l, T.length);
  },
  // Manche après manche, sans prolonger la partie
  'Partager la mise d\'une partie interrompue': (q) => {
    const s = q.statement, M = v(s.match(/misé \$(\d+)\$/)[1]), T = v(s.match(/gagne \$(\d)\$ manches/)[1]), [, x, y] = s.match(/a gagné \$(\d)\$ manches? et \S+ \$(\d)\$/).map(Number);
    const g = (a, b) => (a === T ? 1 : b === T ? 0 : (g(a + 1, b) + g(a, b + 1)) / 2); return ar(M * g(x, y));
  },
  // Voiture, premier choix : on joue tous les cas
  'Garder sa porte ou en changer ?': (q) => {
    const s = q.statement, n = +s.match(/l'une de \$(\d+)\$ portes/)[1], garde = /garde toujours/.test(s), P = [...Array(n)].map((_, i) => i), un = P.flatMap((v0) => P.map((c) => { const autre = c === v0 ? P.find((x) => x !== c) : v0; return (garde ? c : autre) === v0; }));
    if (!/deux parties/.test(s)) return F(un.filter(Boolean).length, un.length);
    const T = listes(un, 2); return F(T.filter(([a, b]) => (/au moins une/.test(s) ? a || b : a && b)).length, T.length);
  },
  'Le stand de la kermesse': (q) => {
    const s = q.statement, S = +s.match(/a \$(\d+)\$ secteurs/)[1], g = /un seul est gagnant/.test(s) ? 1 : +s.match(/dont \$(\d)\$ sont/)[1], c = +s.match(/Pour \$(\d+)\$ €/)[1], l = +s.match(/coûte \$(\d+)\$/)[1], N = v(s.match(/prévoit \$(\d+)\$/)[1]);
    const T = listes([...Array(S)].map((_, i) => i < g), 2), k = T.filter(([a, b]) => (/au moins une fois/.test(s) ? a || b : a && b)).length; return ar(N * c - N * l * k / T.length);
  },
  // On ajoute des fausses alertes tant que la condition est remplie
  'Limiter les fausses alertes': (q) => {
    const s = texte(q), [p, a] = pc(s), [, r, n] = s.match(/au moins \$(\d+)\$ sur \$(\d+)\$/).map(Number), N = v(s.match(/, sur \$([\d\\,]+)\$/)[1]), V = Math.round(N * p * a / 1e4); let k = 0; while ((V * n) >= r * (V + k + 1)) k++; return k;
  }
};
