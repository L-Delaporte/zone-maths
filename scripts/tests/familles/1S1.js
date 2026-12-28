'use strict';
/** 1S1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (effectifs, énumération, essais). */
const v = (s) => Number(String(s).replace(/[$\s]|\\,/g, '').replace(/\{,\}/g, '.').replace(',', '.'));
const ar = (x) => Math.round(x * 1e6) / 1e6;
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
const rangs = (q) => q.statement.split('\n').filter((l) => /^\|/.test(l) && !/-{3}/.test(l)).map((l) => l.split('|').slice(1, -1).map((x) => x.trim()));
const arbre = (q) => Object.fromEntries(label(q).replace(/^Arbre pondéré\. /, '').replace(/\.$/, '').split(' ; ').map((s) => { const [n, p] = s.split(' : '); return [n.replace(/contraire de /g, '!').replace(' puis ', '>'), v(p)]; }));
/** Toutes les listes de n lettres 1 (succès) ou 0 (échec) */
const mots = (n) => Array.from({ length: 2 ** n }, (_, i) => i.toString(2).padStart(n, '0').split('').map(Number));
const nombre = { deux: 2, trois: 3 };
const pc = (q) => [...texte(q).matchAll(/\$([\d{},]+)\\,\\%\$/g)].map((m) => v(m[1]));

module.exports = {
  // On lit dans la phrase le groupe de départ, puis ce qui en est dit
  'Traduire un pourcentage en probabilité': (q) => {
    const s = q.statement, [, X, dx, Y] = s.match(/On note \$([A-Z])\$ : « (.*?) » et \$([A-Z])\$ :/), ph = s.match(/\*\*« (.*?) »\*\*/)[1];
    const CX = { D: /défectueuses/, M: /malades/, E: /étranger/, J: /moins de 18 ans/ }[X], CY = { D: /rejetées/, M: /positif/, E: /en retard/, J: /pop-corn/ }[X];
    const i = Math.min(...[' sont ', ' ont un ', ' partent ', ' arrivent ', ' ont moins', ' ont acheté'].map((w) => (ph.replace('qui ont acheté', 'qui_ont acheté').indexOf(w) + 1 || 999) - 1)), t = ph.replace('qui ont acheté', 'qui_ont acheté').replace('dont le test est', 'dont_le_test'), sujet = t.slice(0, i), dit = t.slice(i);
    if (!dx || i > 900) throw new Error('phrase illisible');
    const sx = CX.test(sujet), sy = CY.test(sujet), at = sx ? `P_${X}(${Y})` : sy ? `P_${Y}(${X})` : CX.test(dit) ? `P(${X} \\cap ${Y})` : `P(${Y})`;
    if ((sx && !CY.test(dit)) || (sy && !CX.test(dit))) throw new Error('phrase inattendue');
    return q.options.map((o) => o.startsWith(`$${at} =`));
  },
  // 10 000 essais : effectif de la ligne, puis part de la colonne
  'Une case du tableau de deux épreuves': (q) => {
    const t = rangs(q), tot = t[3].slice(1).map(v), i = [1, 2].find((k) => t[k].includes('$?$')), j = t[i].indexOf('$?$') - 1, ligne = Math.round(10000 * v(t[i][3]));
    return ar(ligne / 10000 * (tot[j] / tot[2]));
  },
  'L\'information change-t-elle la probabilité ?': (q) => {
    const [, y] = texte(q).match(/\$([\d{},]+)\\,\\%\$/), [, n, k] = q.statement.match(/Parmi les \$(\d+)\$ .*?, il y en a \$(\d+)\$/).map(Number), d = 100 * k - v(y) * n;
    return q.options.map((o) => (/^Oui/.test(o) ? d === 0 : /plus probable/.test(o) ? d > 0 : /moins probable/.test(o) ? d < 0 : false));
  },
  'Compter les chemins qui conviennent': (q) => {
    const n = +q.statement.match(/ces \$(\d)\$ épreuves/)[1], [, m, k] = q.statement.match(/\*\*(exactement|au moins|au plus) \$(\d)\$/), f = { exactement: (s) => s === +k, 'au moins': (s) => s >= +k, 'au plus': (s) => s <= +k }[m];
    return mots(n).filter((w) => f(w.filter(Boolean).length)).length;
  },
  // Valeur de chaque choix, comparée à celle tirée d'une population de 10 000 cas
  'Quel calcul répond à la question ?': (q) => {
    const A = arbre(q), [X, Y] = q.statement.match(/On note \$([A-Z])\$ : .*? et \$([A-Z])\$ :/).slice(1), N = 1e4, x = N * A[X], xy = x * A[`${X}>${Y}`], ny = (N - x) * A[`!${X}>${Y}`], Q = q.statement.match(/\*\*([^*]*\?)\*\*/)[1], [avant, apres] = Q.split('Quelle est');
    const EX = /défectueuse|malade|étranger|moins de 18/, EY = /rejetée|positif|en retard|pop-corn/;
    const r = avant.trim() ? (EY.test(avant) ? xy / (xy + ny) : xy / x) : EX.test(apres) ? xy / N : (xy + ny) / N;
    if (!EX.test(Q) && !EY.test(Q)) throw new Error('question inattendue');
    const calc = (s) => s.split('+').reduce((t, k) => t + k.split('\\times').reduce((a, b) => a * v(b), 1), 0);
    return q.options.map((o) => { const f = o.match(/\\dfrac\{(.*\d)\}\{(\d.*)\}\$$/), z = f && f[1].split('}{') .length ? o.replace(/\$/g, '').replace('\\dfrac{', '').replace(/\}$/, '').split(/(?<=\d)\}\{(?=\d)/) : null; return Math.abs((z && /dfrac/.test(o) ? calc(z[0]) / calc(z[1]) : calc(o.replace(/\$/g, ''))) - r) < 1e-9; });
  },
  // On essaie tous les effectifs de la case
  'L\'effectif qui rend deux événements indépendants': (q) => {
    const t = rangs(q), j = t[1].indexOf('$?$'), a = v(t[1][3]), b = v(t[3][j]), n = v(t[3][3]), l = [];
    for (let k = 0; k <= Math.min(a, b); k++) if (n - a - b + k >= 0 && k * (n - b - a + k) === (a - k) * (b - k)) l.push(k);
    if (l.length !== 1) throw new Error(`${l.length} effectifs`);
    return l[0];
  },
  'Au moins un, un seul ou aucun': (q) => { // les quatre cases du tableau
    const [a, b] = [...q.statement.matchAll(/probabilité \$([\d{},]+)\$/g)].map((m) => v(m[1])), f = /au moins un/.test(q.statement) ? (s) => s > 0 : /aucun/.test(q.statement) ? (s) => s === 0 : (s) => s === 1;
    return ar(mots(2).filter(([x, y]) => f(x + y)).reduce((t, [x, y]) => t + (x ? a : 1 - a) * (y ? b : 1 - b), 0));
  },
  'Indépendants ou incompatibles ?': (q) => {
    const n = +q.statement.match(/de \$1\$ à \$(\d+)\$/)[1], E = ['A', 'B'].map((L) => { const s = q.statement.match(new RegExp(`\\$${L}\\$ : « (.*?) »`))[1], m = +(s.match(/\$(\d+)\$/) || [0, 0])[1]; return Array.from({ length: n }, (_, i) => i + 1).filter((x) => (/multiple/.test(s) ? Number.isInteger(x / m) : /impair/.test(s) ? x % 2 : /inférieur/.test(s) ? x <= m : x >= m)); });
    const i = E[0].filter((x) => E[1].includes(x)).length, ind = Math.abs(i / E[1].length - E[0].length / n) < 1e-12, inc = !i;
    return q.options.map((o) => (/fois/.test(o) ? ind && inc : /ni indép/.test(o) ? !ind && !inc : /sont indép/.test(o) ? ind && !inc : inc && !ind));
  },
  // On exécute la fonction sur toutes les suites de tests vrais ou faux
  'Ce qu\'estime une simulation': (q) => {
    const s = q.statement.replace(/&lt;/g, '<').replace(/&gt;/g, '>'), p = [...s.matchAll(/random\(\) < ([\d.]+)/g)].map((m) => +m[1]), b = s.match(/for k in range\((\d)\)/);
    if (!b) { if (!/if random.*\n\s+return.*\n\s+else:\n\s+return/.test(s)) throw new Error('programme inattendu'); return ar(mots(2).reduce((t, [x, y]) => t + (x ? p[0] : 1 - p[0]) * (y ? (x ? p[1] : p[2]) : 0), 0)); }
    const [, op, k] = s.match(/return s (>=|==|<=) (\d)/), f = { '>=': (x) => x >= +k, '==': (x) => x === +k, '<=': (x) => x <= +k }[op];
    return ar(mots(+b[1]).filter((w) => f(w.filter(Boolean).length)).reduce((t, w) => t + w.reduce((a, x) => a * (x ? p[0] : 1 - p[0]), 1), 0));
  },
  'Estimer une aire avec des points au hasard': (q) => { // aire représentée par un point ; et contrôle : l'aire vraie est proche
    const s = texte(q), [, l, h] = s.match(/largeur \$(\d+)\$ et de hauteur \$(\d+)\$/).map(Number), [, N, k] = s.match(/place \$(.*?)\$ points .*? : \$(.*?)\$ tombent/).map(v), eq = s.match(/équation \$y = (.*?)\$/)[1], f = { 'x^2': (x) => x * x, 'x^2 + 1': (x) => x * x + 1, '4 - x^2': (x) => 4 - x * x, '9 - x^2': (x) => 9 - x * x }[eq];
    let A = 0; for (let i = 0; i < 3000; i++) A += f((i + 0.5) * l / 3000) * l / 3000; if (/au-dessus/.test(s)) A = l * h - A;
    const r = l * h / N * k; if (Math.abs(r - A) > 0.25 * A) throw new Error('estimation trop loin de l\'aire'); return ar(r);
  },
  'Une démonstration à reconstituer': (q, o) => {
    const s = q.statement;
    if (/probabilités totales/.test(s)) return o.ordre(q, [/^Chaque issue de/, /^Donc \$B\$ est/, /car cette réunion/, /^On écrit chaque terme/]);
    if (/P_B\(A\) = P\(A\)\$\. Les/.test(s)) return o.ordre(q, [/^On part de/, /^On y remplace/, /^On multiplie/, /^On divise/, /^On reconnaît/]);
    if (/\\overline\{A\}\$ et \$\\overline\{B\}\$ le sont/.test(s)) return o.ordre(q, [/^L'événement/, /^On y remplace/, /^Par indépendance/, /^On la factorise/, /^Ces deux facteurs/]);
    return o.ordre(q, [/^\$B\$ est la réunion/, /car cette réunion/, /^On isole/, /^Dans cette différence/, /^On factorise/]);
  },
  'Deux tests valent mieux qu\'un': (q) => { // dix milliards de personnes, un résultat après l'autre
    const [p, u, w] = pc(q); let m = 1e10 * p / 100, s = 1e10 - m; for (let i = 0; i < 2; i++) { m = m * u / 100; s = s * w / 100; } return Math.round(100 * m / (m + s)) / 100;
  },
  'Retrouver la part d\'un groupe': (q) => { // on essaie toutes les parts
    const [u, w, t] = pc(q), l = []; for (let x = 0; x <= 100; x++) if (Math.abs(x * u + (100 - x) * w - 100 * t) < 1e-7) l.push(x); if (l.length !== 1) throw new Error('part introuvable'); return l[0];
  },
  'Gagner deux fois de suite': (q) => { // les huit chemins
    const s = q.statement, [, f, , g] = s.match(/probabilité \$([\d{},]+)\$ (contre .*?), et \$([\d{},]+)\$/).map((x, i) => (i % 2 ? v(x) : x)), noms = s.match(/dans l'ordre : (.*?)\./)[1].split(', '), P = noms.map((n) => (/confirmée|classé|difficile/.test(n) ? f : g));
    if (P[0] !== P[2] || P[0] === P[1]) throw new Error('ordre inattendu');
    return ar(mots(3).filter((w) => /11/.test(w.join(''))).reduce((t, w) => t + w.reduce((a, x, i) => a * (x ? P[i] : 1 - P[i]), 1), 0));
  },
  'Retrouver la probabilité d\'un seul essai': (q) => { // on essaie p de 0,01 à 0,99
    const n = nombre[q.statement.match(/ (deux|trois) /)[1]], t = v(q.statement.match(/est égale à \$([\d{},]+)\$/)[1]);
    for (let i = 1; i < 100; i++) if (Math.abs(mots(n).filter((w) => w.some(Boolean)).reduce((a, w) => a + w.reduce((b, x) => b * (x ? i / 100 : 1 - i / 100), 1), 0) - t) < 1e-9) return i / 100;
    throw new Error('aucune valeur');
  }
};
