'use strict';
/** 1T7 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (énumération des cas, effectifs, essais). */
const v = (s) => Number(String(s).replace(/[$\s]|\\,/g, '').replace(/\{,\}/g, '.').replace(',', '.'));
const ar = (x, k = 6) => Math.round(x * 10 ** k) / 10 ** k;
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
const lit = (q, re) => { const m = texte(q).match(re); if (!m) throw new Error(`énoncé non lu : ${re}`); return m; };
const rangs = (q) => q.statement.split('\n').filter((l) => /^\|/.test(l) && !/-{3}/.test(l)).map((l) => l.split('|').slice(1, -1).map((x) => x.trim()));
const NB = '\\$([\\d{},\\\\]+)\\$';
/** Toutes les listes de n résultats (1 : succès, 0 : échec) */
const listes = (n) => (n ? listes(n - 1).flatMap((l) => [[...l, 1], [...l, 0]]) : [[]]);

module.exports = {
  // Le groupe est donné par les mots placés juste après « % »
  'Traduire une phrase par une probabilité': (q) => {
    const [, X, dx, Y] = lit(q, /On note \$([A-Z])\$ : « (.*?) » et \$([A-Z])\$ : «/), phrase = lit(q, /affirme : « .*?\\%\$ (.*?) »\./)[1];
    const debut = { matin: /^des abonnés du matin/, express: /^des colis express/, '25 ans': /^des clients de moins/, nuit: /^des pièces fabriquées la nuit/, ligne: /^des clients qui commandent/ };
    const siX = debut[Object.keys(debut).find((k) => dx.includes(k))].test(phrase), siY = /^des (nageurs|colis en retard|clients qui ont eu|pièces rejetées|clients qui rendent)/.test(phrase);
    const attendu = siX ? `P_{${X}}(${Y})` : siY ? `P_{${Y}}(${X})` : / et /.test(phrase) ? `P(${X} \\cap ${Y})` : `P(${Y})`;
    return q.options.map((o) => o === `$${attendu}$`);
  },
  // On relit les branches écrites, et on compte sur 1 000 cas
  'Lire un arbre en situation': (q) => {
    const A = {}; label(q).replace(/^Arbre pondéré\. /, '').replace(/\.$/, '').split(' ; ').forEach((t) => { const [n, p] = t.split(' : '); A[n] = p === undefined ? null : v(p); });
    const [, X, Y] = lit(q, /On note \$([A-Z])\$ : .*? et \$([A-Z])\$ : «/), [, qui, quoi] = lit(q, /On choisit (une? .*?)\. Quelle est la probabilité (.*?) \?/);
    const g = /récente|Internet|qui a la carte|de moins d'une minute/.test(qui) ? X : `contraire de ${X}`, non = /pas/.test(quoi), ici = A[`${g} puis ${non ? `contraire de ${Y}` : Y}`], soeur = A[`${g} puis ${non ? Y : `contraire de ${Y}`}`];
    return ar(ici === null || ici === undefined ? (1000 - 1000 * soeur) / 1000 : ici);
  },
  'Lire une loi sur un diagramme en bâtons': (q) => {
    const loi = [...label(q).matchAll(/P\(X = (\d)\) = ([\d,]+)/g)].map((m) => [+m[1], v(m[2])]), [, S, m] = lit(q, /(au moins|plus d[e']|au plus|moins d[e']) ?(une?|deux|trois|quatre) /), k = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4 }[m];
    const nonOK = { 'au moins': (x) => x < k, plus: (x) => x <= k, 'au plus': (x) => x > k, moins: (x) => x >= k }[/^au/.test(S) ? S : S.split(' ')[0]];
    return ar(1 - loi.reduce((t, [x, p]) => (nonOK(x) ? t + p : t), 0));
  },
  // Effectifs sur un quadrillage de 100 × 100 cas équiprobables
  'Deux épreuves indépendantes': (q) => {
    const [p, r] = [...texte(q).matchAll(new RegExp(`probabilité ${NB}`, 'g'))].map((m) => Math.round(100 * v(m[1]))), quoi = lit(q, /Quelle est la probabilité (.*?) \?/)[1];
    const veut = /aucun|ne touche/.test(quoi) ? 0 : /seule?/.test(quoi) ? 1 : 2; let n = 0;
    for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) if ((i < p) + (j < r) === veut) n++;
    return n / 1e4;
  },
  'Ce que dit une espérance': (q, o) => {
    const [, m, g, p] = lit(q, new RegExp(`coûte \\$(\\d+)\\$ €\\. On reçoit \\$(\\d+)\\$ € avec la probabilité ${NB}`)), P = v(p), G1 = g - m, G2 = -m, E = ar(G1 * P + G2 * (1 - P));
    return o.multi(q, (t) => {
      const x = [...t.matchAll(/\$([\d{},\\]+)\$/g)].map((y) => v(y[1]));
      if (/on peut prévoir/.test(t)) return (/perte/.test(t) ? -1 : 1) * x[1] === ar(E * x[0]);
      if (/À chaque partie, le joueur va/.test(t)) return G1 === E && G2 === E;
      if (/ne peut pas (perdre|gagner) exactement/.test(t)) return ![G1, G2].includes(/perdre/.test(t) ? -x[0] : x[0]);
      if (/est sûr de/.test(t)) return /perdre/.test(t) ? Math.max(G1, G2) < 0 : Math.min(G1, G2) > 0;
      if (/peut (gagner|perdre)/.test(t)) return /gagner/.test(t) ? Math.max(G1, G2) > 0 : Math.min(G1, G2) < 0;
      if (/augmente de/.test(t)) return /diminue de/.test(t) === (ar((G1 - 1) * P + (G2 - 1) * (1 - P) - E) === -1);
      if (/équitable/.test(t)) return E === 0;
      if (/favorable/.test(t)) return /joueur/.test(t) ? E > 0 : E < 0;
      throw new Error('affirmation non lue : ' + t);
    });
  },
  'Situer une fréquence observée': (q) => {
    const p = v(lit(q, new RegExp(`\\$p = ([\\d{},]+)\\$`))[1]), s = v(lit(q, new RegExp(`\\$s = ([\\d{},]+)\\$`))[1]), [, n, c] = lit(q, new RegExp(`échantillon réel de ${NB} \\S+, on observe que ${NB}`)).map(v);
    let k = 0; while (k < 3 && Math.abs(c - p * n) > (k + 1) * s * n) k++;
    return q.options.map((o) => (/^Moins/.test(o) ? 0 : /^Plus/.test(o) ? 3 : /entre \$s/i.test(o) ? 1 : 2) === k);
  },
  "Sensibilité et spécificité d'un test": (q) => {
    const t = rangs(q), [[a, b], [c, d]] = [1, 2].map((i) => [v(t[i][1]), v(t[i][2])]), s = texte(q);
    return ar(/sensibilité/.test(s) ? 1 - b / (a + b) : /spécificité/.test(s) ? 1 - c / (c + d) : 1 - d / (c + d));
  },
  // Bilan sur 10 000 contrats
  "Le prix d'une assurance": (q) => {
    const s = texte(q), [, p1, c1, p2, c2] = lit(q, new RegExp(`avec la probabilité ${NB} \\(la compagnie verse alors ${NB} €\\), ou .*? avec la probabilité ${NB} \\(elle verse ${NB} €\\)`)).map(v), verse = 1e4 * p1 * c1 + 1e4 * p2 * c2;
    return /Quel prix/.test(s) ? ar((verse + 1e4 * v(lit(q, new RegExp(`en moyenne ${NB} €`))[1])) / 1e4) : ar((1e4 * v(lit(q, /contrat coûte \$(\d+)\$/)[1]) - verse) / 1e4);
  },
  // On exécute le programme complété par chaque choix, avec un hasard reproductible
  'Compléter une simulation en Python': (q) => {
    const code = q.statement.match(/```python\n([\s\S]*?)```/)[1], n = +lit(q, /frequence\((\d+)\)/)[1], dit = lit(q, /On admet qu(?:e |')(.*?)\. /)[1];
    const p = { 'un client sur dix': 0.1, 'une réservation sur cinq': 0.2, 'une graine sur quatre': 0.25, 'trois appels sur dix': 0.3, 'deux spectateurs sur cinq': 0.4, 'trois colis sur vingt': 0.15 }[Object.keys({ 'un client sur dix': 1, 'une réservation sur cinq': 1, 'une graine sur quatre': 1, 'trois appels sur dix': 1, 'deux spectateurs sur cinq': 1, 'trois colis sur vingt': 1 }).find((k) => dit.startsWith(k))];
    const essai = (choix) => {
      const l = code.replace('______', choix), cond = l.match(/if random\(\) (<|>|==) ([\d.]+)/), tours = l.match(/in range\((.*?)\)/)[1], plus = l.match(/c = (.*)\n\s*return/)[1].trim(), fin = l.match(/return (.*)/)[1].trim();
      let g = 12345, tot = 0; const R = () => { g = (g * 16807) % 2147483647; return g / 2147483647; };
      for (let k = 0; k < 400; k++) {
        let c = 0, N = tours === 'n' ? n : tours === '1, n' ? n - 1 : tours === 'c' ? 0 : Number(tours), a = 0;
        for (let i = 0; i < N; i++) { a++; const x = R(); if (cond[1] === '<' ? x < cond[2] : cond[1] === '>' ? x > cond[2] : x === +cond[2]) c = plus === 'c + 1' ? c + 1 : plus === '1' ? 1 : plus === 'c + n' ? c + n : c + R(); }
        if (a !== n) return false;
        const r = fin === 'c / n' ? c / n : fin === 'c' ? c : fin === 'n / c' ? n / c : NaN;
        tot += r;
      }
      return Math.abs(tot / 400 - p) < 0.02;
    };
    return q.options.map((o) => essai(o.replace(/`/g, '')));
  },
  // On relit chaque ligne et on la compare à la vraie valeur, calculée avec un arbre d'effectifs
  "Trouver l'erreur : une alerte est-elle fiable ?": (q) => {
    const s = texte(q), pc = v(lit(q, /, \$([\d{},]+)\\,\\%\$ des/)[1]), [, u, w] = lit(q, /On sait que \$P_\{[A-Z]\}\([A-Z]\) = ([\d{},]+)\$ et \$P_\{\\overline\{[A-Z]\}\}\([A-Z]\) = ([\d{},]+)\$/).map(v), T = 1e6, X = T * pc / 100, a = X * u, b = (T - X) * w;
    const vrai = [(T - X) / T, a / T, b / T, (a + b) / T, a / (a + b)];
    for (let i = 0; i < 5; i++) { const t = s.match(new RegExp(`\\*\\*Ligne ${i + 1}\\*\\* : \\$(.*?)\\$`))[1], x = v(t.split(/=|\\approx/).pop()); if (Math.abs(x - vrai[i]) > (i === 4 ? 0.0051 : 1e-6)) return i + 1; }
    throw new Error('aucune ligne fausse');
  },
  "Combien d'appareils pour être presque sûr ?": (q) => {
    const p = v(lit(q, new RegExp(`avec la probabilité ${NB}\\.`))[1]), t = v(lit(q, new RegExp(`au moins ${NB} \\?`))[1]); let n = 1;
    while (listes(n).reduce((s, l) => (l.some((x) => x) ? s + l.reduce((y, x) => y * (x ? p : 1 - p), 1) : s), 0) < t) n++;
    return n;
  },
  // On énumère toutes les suites possibles de résultats, puis on applique le protocole
  'Contrôler un lot en deux temps': (q) => {
    const s = texte(q), g = v(lit(q, new RegExp(`avec la probabilité ${NB}, indépendamment`))[1]), deux = /On teste deux/.test(s), k = /en teste une autre/.test(s) ? 1 : /en teste deux autres/.test(s) ? 2 : 3, n = (deux ? 2 : 1) + k; let P = 0;
    for (const l of listes(n)) { const d = l.slice(0, n - k), f = l.slice(n - k).every((x) => x), b = d.filter((x) => x).length; if (b === d.length || (deux ? b === 1 && f : f)) P += l.reduce((y, x) => y * (x ? g : 1 - g), 1); }
    return ar(/\*\*refusé\*\*/.test(s) ? 1 - P : P, 3);
  },
  // On essaie toutes les valeurs possibles jusqu'au bénéfice voulu
  'Régler un jeu pour un bénéfice donné': (q) => {
    const m = +lit(q, /coûte \$(\d+)\$/)[1], [, L1, p1] = lit(q, new RegExp(`gros lot de ${NB} € avec la probabilité ${NB}`)).map(v), b = v(lit(q, new RegExp(`en moyenne ${NB} €`))[1]), lot = /de \$L\$ euros/.test(texte(q));
    const x = v(lit(q, lot ? new RegExp(`\\$L\\$ euros avec la probabilité ${NB}`) : new RegExp(`petit lot de ${NB} €`))[1]);
    for (let i = 1; i <= 1000; i++) { const t = lot ? i / 10 : i / 1000; if (Math.abs(m - L1 * p1 - x * t - b) < 1e-7) return t; }
    throw new Error('aucune valeur');
  },
  "Changer la taille de l'échantillon": (q) => {
    const p = v(lit(q, /\$p = ([\d{},]+)\$/)[1]), s = v(lit(q, /\$s = ([\d{},]+)\$/)[1]), h = v(lit(q, /\$f = ([\d{},]+)\$/)[1]), n = +lit(q, /échantillons de \$(\d+)\$/)[1], n2 = v(lit(q, new RegExp(`un échantillon de ${NB}`))[1]);
    return ar(Math.sqrt((h - p) ** 2 / (s * s * n / n2)), 3);
  }
};
