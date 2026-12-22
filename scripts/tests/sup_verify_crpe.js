'use strict';
/**
 * Recalcul indépendant des familles de js/complementsCrpe.js, crpe-01 à crpe-06 (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé affiché et retrouve la réponse par une autre voie : essais, simulation, évaluation des
 * expressions, lecture des coordonnées de la figure. Outils propres au CRPE exportés sous une clé non énumérable pour sup_verify_crpeb.js.
 */
const { grab, num, ordre: ordreRe, propositions, multi } = require('./sup_tools');

const near = (a, b, e = 1e-6) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
/** Tous les nombres écrits dans des formules $…$ réduites à un nombre */
const nombres = (s) => [...s.matchAll(/\$(-?\d(?:[\d\s]|\\,|\{,\})*)\$/g)].map((m) => num(m[1]));
const aria = (q) => grab(q.statement, /aria-label="([^"]*)"/)[1];
const fr = (s) => +String(s).replace(',', '.').replace('−', '-');

/** Valeur d'une expression LaTeX simple, les lettres recevant les valeurs v */
const ev = (tex, v = {}) => {
  let s = tex.replace(/\$/g, '').replace(/\\,/g, '').replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/\\div/g, '/').replace(/\\quad/g, ' ')
    .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/\\sqrt\{([^{}]*)\}/g, 'S($1)').replace(/\\lvert|\\rvert/g, '|').replace(/\\pi/g, '(P)');
  s = s.replace(/\|([^|]*)\|/g, 'A($1)').replace(/\^\{([^{}]*)\}/g, '**($1)').replace(/\^(\d)/g, '**($1)');
  s = s.replace(/([\d)a-zP])\s*(?=[a-zSA(])/g, (m, c, i, all) => (all.slice(0, i + 1).match(/[SA]$/) ? m : c + '*')).replace(/([a-z])/g, (m) => { if (!(m in v)) throw new Error('lettre ' + m + ' : ' + tex); return `(${v[m]})`; });
  s = s.replace(/-\s*(\(?[\d.]+\)?)\*\*/g, '-1*$1**').replace(/^\s*-1\*/, '-1*');
  if (/[^\d\s+\-*/().SAP]/.test(s)) throw new Error('expression non lue : ' + tex + ' → ' + s);
  return Function('S', 'A', 'P', `return (${s});`)(Math.sqrt, Math.abs, Math.PI);
};

/** Étapes dans le bon ordre, repérées par un extrait de leur texte */
const ordre = (...extraits) => (q) => ordreRe(q, extraits.map((e) => ({ test: (t) => t.includes(e) })));
/** Affirmations générales : extraits des vraies et des fausses */
const juger = (vrais, faux) => (q) => multi(q, (t) => {
  const v = vrais.filter((e) => t.includes(e)).length, f = faux.filter((e) => t.includes(e)).length;
  if (v + f !== 1) throw new Error(`affirmation reconnue ${v + f} fois : ${t.slice(0, 80)}`);
  return v === 1;
});

/**
 * Règle fausse d'un élève : lignes « - calcul : il répond **$valeur$**. ». sujets : [{ lit: texte => données ou null, regles: { extrait du texte de la règle: données => valeur } }].
 * Pour un QCM, une seule règle proposée doit expliquer les deux réponses ; pour une prévision, une seule règle de la liste.
 */
const eleve = (sujets) => (q) => {
  const lignes = [...q.statement.matchAll(/^- (.*?) : il répond \*\*\$(.*?)\$\*\*/gm)].map((m) => [m[1], m[2]]);
  if (lignes.length !== 2) throw new Error('deux réponses attendues');
  const s = sujets.find((x) => x.lit(lignes[0][0])); if (!s) throw new Error('calcul non lu : ' + lignes[0][0]);
  const val = s.valeur || ((t) => num(t)), egal = (a, b) => (typeof a === 'string' ? a === b : near(a, b));
  const colle = (f) => lignes.every(([c, v]) => egal(f(s.lit(c)), val(v)));
  if (colle(s.juste)) throw new Error('les réponses observées sont justes');
  if (q.type === 'mcq') return q.options.map((o) => { const k = Object.keys(s.regles).filter((x) => o.includes(x)); if (k.length !== 1) throw new Error(`règle reconnue ${k.length} fois : ${o}`); return colle(s.regles[k[0]]); });
  const bonnes = Object.values(s.regles).filter(colle); if (bonnes.length !== 1) throw new Error(`${bonnes.length} règles possibles`);
  const m = q.statement.match(/Que répondra-t-il pour (\$.*\$) \?/) || q.statement.match(/cas suivant \?\*\*\n\n- (.*)/), d = s.lit(m[1]), v = bonnes[0](d);
  if (egal(v, s.juste(d))) throw new Error('la règle fausse donne ici la bonne réponse');
  return s.sortie ? s.sortie(v) : v;
};
const lire = (re, f = (m) => m.slice(1).map(num)) => (t) => { const m = t.match(re); return m ? f(m) : null; };
/** Expressions d'élèves : justes si leur valeur est la cible */
const calculs = (cible) => (q) => { const c = cible(q); return multi(q, (t) => near(ev(t), c)); };
/** Seul entier de l'intervalle qui vérifie la condition */
const seul = (a, b, ok) => { const l = []; for (let i = a; i <= b; i++) if (ok(i)) l.push(i); if (l.length !== 1) throw new Error('solutions : ' + l.slice(0, 5)); return l[0]; };
const premier = (a, b, ok) => { for (let i = a; i <= b; i++) if (ok(i)) return i; throw new Error('aucune solution'); };
const estPremier = (n) => { if (n < 2) return false; for (let d = 2; d < n; d++) if (n % d === 0) return false; return true; };
/** Nombre de carreaux d'une étape de motif : lu dans la figure (étapes 1 à 3), prolongé par différences */
const motif = (q) => { const g = [...q.statement.matchAll(/<g>((?:<rect[^>]*>)+)<\/g>/g)].map((m) => (m[1].match(/<rect/g) || []).length); if (g.length !== 3) throw new Error('motif non lu'); const d1 = g[1] - g[0], d2 = g[2] - 2 * g[1] + g[0]; return (n) => g[0] + (n - 1) * d1 + (n - 1) * (n - 2) / 2 * d2; };

const signes = (q) => {
  const [, e, op] = grab(q.statement, /inéquation \$(.*?) (<|>|\\leq|\\geq) 0\$/), ok = { '<': (x) => x < 0, '>': (x) => x > 0, '\\leq': (x) => x <= 0, '\\geq': (x) => x >= 0 }[op], f = (x) => ok(+ev(e, { x: x }).toFixed(9));
  // Balayage au quart d'unité entre -30 et 30 ; les racines sont entières
  const pts = []; for (let x = -30; x <= 30; x += 0.25) pts.push([x, f(x)]);
  const out = []; let i = 0;
  while (i < pts.length) {
    if (!pts[i][1]) { i++; continue; }
    let j = i; while (j + 1 < pts.length && pts[j + 1][1]) j++;
    const b = (x, bord, inf) => (bord ? [inf, null] : Number.isInteger(x) ? [x, true] : [x, false]);
    const [g, gi] = i === 0 ? ['-∞', false] : b(pts[i][0]), [d, di] = j === pts.length - 1 ? ['+∞', false] : b(pts[j][0]);
    out.push(`${gi ? '[' : ']'}${gi || g === '-∞' ? g : g - 0.25} ; ${di || d === '+∞' ? d : d + 0.25}${di ? ']' : '['}`); i = j + 1;
  }
  return out.join(' ∪ ');
};
/** Points « (x ; y) » d'un texte alternatif */
const droite = (lab, f) => { const m = grab(lab, new RegExp(`La courbe de ${f} passe par les points \\(0 ; (-?\\d+)\\) et \\(6 ; (-?\\d+)\\)`)); return (x) => +m[1] + (m[2] - m[1]) * x / 6; };
const tarifs = (q) => { const [p, ab, qq, F] = nombres(q.statement.split('**')[0]); return (n) => [p * n, ab + qq * n, F]; };

const M = {
  // ----------------------------------------------------------------- crpe-01
  'crpe-01 | Corriger une division euclidienne': (q) => { const [, a, b] = grab(q.statement, /divise \$(\d+)\$ par \$(\d+)\$/).map(Number); let r = a; while (r >= b) r -= b; return r; },
  'crpe-01 | Commander par paquets de 10, 100 ou 1 000': (q) => { const [n, u] = nombres(q.statement); let k = 0; while (k * u < n) k++; return k; },
  'crpe-01 | Compléter un arbre de décomposition': (q) => {
    const m = grab(aria(q), /En haut : (\S+)\. En dessous : (\S+) et (\S+)\. Sous \S+ : (\S+) et (\S+)\. Sous \S+ : (\S+) et ([^\s.]+)/).slice(1);
    return seul(2, 20000, (x) => { const v = m.map((t) => (t === '?' ? x : t === '…' ? null : +t)); if (v[2] === null) v[2] = v[5] * v[6]; return v[1] === v[3] * v[4] && v[2] === v[5] * v[6] && v[0] === v[1] * v[2]; });
  },
  'crpe-01 | Le multiple le plus proche': (q) => { const [d, n] = nombres(q.statement); for (let e = 0; ; e++) { const c = [n - e, n + e].filter((x) => x % d === 0); if (c.length === 1 || (c.length && e === 0)) return c[0]; if (c.length) throw new Error('ex æquo'); } },
  'crpe-01 | Nombre premier : jusqu\'où essayer ?': (q) => { const n = nombres(q.statement)[0]; if (!estPremier(n)) throw new Error(n + ' n\'est pas premier'); let p = 0; for (let i = 2; i * i <= n; i++) if (estPremier(i)) p = i; return p; },
  'crpe-01 | Le plus petit contre-exemple': (q) => { const [a, b] = nombres(q.statement); return premier(1, 5000, (n) => n % a === 0 && n % b === 0 && n % (a * b) !== 0); },
  'crpe-01 | Compter les départs communs de deux bus': (q) => { const [h, p, r2, , f] = nombres(q.statement); let k = 0; for (let t = 0; t <= 60 * (f - h); t++) if (t % p === 0 && t % r2 === 0) k++; return k; },
  'crpe-01 | Retrouver un diviseur à partir des restes': (q) => { const [c, s, r] = nombres(q.statement); let best = 0; for (let n = 1; n <= s; n++) if (c % n === r && s % n === r) best = n; return best; },
  'crpe-01 | Retourner un nombre de trois chiffres': (q) => { const [a, D] = nombres(q.statement); const S = new Set(); for (let n = 100; n < 1000; n++) if (Math.floor(n / 100) === a && n - +[...String(n)].reverse().join('') === D) S.add(n % 10); if (S.size !== 1) throw new Error('chiffre non déterminé'); return [...S][0]; },
  'crpe-01 | Nombres entiers : juger des affirmations': (q) => multi(q, (t) => {
    // Chaque affirmation est testée sur tous les entiers de 1 à 60
    const T = [['trois entiers consécutifs', (n) => (3 * n + 3) % 3 === 0], ['produit de deux entiers consécutifs', (n) => n * (n + 1) % 2 === 0], ['divisible par $9$ est toujours divisible par $3$', (n) => n % 9 || n % 3 === 0], ['deux nombres impairs', (n, m) => !(n % 2 && m % 2) || (n + m) % 2 === 0],
      ['divise aussi leur somme', (n, m) => [2, 3, 4, 5, 7].every((d) => n % d || m % d || (n + m) % d === 0)], ['par $2$ et par $3$', (n) => n % 2 || n % 3 || n % 6 === 0], ['quatre entiers consécutifs', (n) => (4 * n + 6) % 4 === 0], ['divisible par $3$ est toujours divisible par $9$', (n) => n % 3 || n % 9 === 0],
      ['nombres premiers sont impairs', (n) => !estPremier(n) || n % 2 === 1], ['chiffre des unités est $3$', (n) => n % 10 !== 3 || n % 3 === 0], ['deux nombres premiers n\'est jamais', (n, m) => !(estPremier(n) && estPremier(m)) || !estPremier(n + m)],
      ['le plus de diviseurs', (n, m) => { const c = (x) => { let k = 0; for (let d = 1; d <= x; d++) if (x % d === 0) k++; return k; }; return n <= m || c(n) >= c(m); }]].filter(([e]) => t.includes(e));
    if (T.length !== 1) throw new Error('affirmation non lue : ' + t);
    for (let n = 1; n <= 60; n++) for (let m = 1; m <= 60; m++) if (!T[0][1](n, m)) return false;
    return true;
  }),
  'crpe-01 | Ordonner une preuve : critère de divisibilité par 9': ordre('On note $a$', 'numération de position', 'On fait apparaître', 'par hypothèse', 'En remplaçant'),
  'crpe-01 | Ordonner une preuve : le carré d\'un nombre impair': ordre('Soit $n$ un nombre impair', 'On élève', 'On met $2$ en facteur', 'Le nombre $m', 'Donc $n^2 = 2m'),
  'crpe-01 | Ordonner une preuve : somme de cinq entiers consécutifs': ordre('l\'entier du milieu.', 'Les cinq entiers', 'On les additionne', 'se compensent', 'Comme $n$ est entier'),

  // ----------------------------------------------------------------- crpe-02
  'crpe-02 | Combien de dixièmes, de centièmes, de millièmes ?': (q) => { const u = grab(q.statement, /de (\w+), en tout/u.test(q.statement) ? /de (\w+), en tout/u : /de ([a-zè]+), en tout/)[1], x = nombres(q.statement)[0], pas = { dixièmes: 0.1, centièmes: 0.01, millièmes: 0.001 }[u]; return Math.round(x / pas); },
  'crpe-02 | Assembler un nombre décimal': (q) => +ev(grab(q.statement, /décimale :\*\* (\$.*\$)/)[1]).toFixed(6),
  'crpe-02 | Fraction d\'une figure aux parts inégales': (q) => { const R = [...q.statement.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="([^"]+)"/g)].map((m) => [m[3] * m[4], m[5] !== 'none']), T = R.reduce((s, r) => s + r[0], 0), c = R.reduce((s, r) => s + (r[1] ? r[0] : 0), 0); return `${Math.round(c / T * 16)}/16`.replace(/^(\d+)\/16$/, (m, n) => { let a = +n, b = 16; while (a % 2 === 0) { a /= 2; b /= 2; } return b === 1 ? String(a) : `${a}/${b}`; }); },
  'crpe-02 | Multiplier par un décimal : comparer des procédures': calculs((q) => ev(grab(q.statement, /mentalement (\$.*?\$)/)[1])),
  'crpe-02 | Rendre un quotient décimal': (q) => { const D = +grab(q.statement, /frac\{n\}\{(\d+)\}/)[1]; return premier(1, D, (n) => (n * 1e6) % D === 0); },
  'crpe-02 | Part globale de deux groupes': (q) => { const [f, g] = [...q.statement.matchAll(/frac\{(\d+)\}\{(\d+)\}/g)].map((m) => [+m[1], +m[2]]), [n, m] = nombres(q.statement); let c = 0; for (let i = 0; i < n; i++) if (i % f[1] < f[0]) c++; for (let i = 0; i < m; i++) if (i % g[1] < g[0]) c++; let a = c, b = n + m; for (let d = 2; d <= a; d++) while (a % d === 0 && b % d === 0) { a /= d; b /= d; } return `${a}/${b}`; },
  'crpe-02 | Travailler à deux : fraction par minute': (q) => { const [a, b] = nombres(q.statement); let t = 0, x = 0; while (x < 1 - 1e-9) { x += (1 / a + 1 / b) / 100; t++; } return Math.round(t / 100 * 10) / 10; },
  'crpe-02 | Ajouter un même nombre en haut et en bas': (q) => { const [f, g] = [...q.statement.matchAll(/frac\{(\d+)\}\{(\d+)\}/g)].map((m) => [+m[1], +m[2]]); return seul(0, 300, (n) => near((f[0] + n) / (f[1] + n), g[0] / g[1], 1e-12)); },
  'crpe-02 | Décimaux et fractions : juger des affirmations': juger(['Le produit de deux nombres décimaux', 'Entre deux nombres décimaux', 'dénominateur $25$', 'Diviser un nombre par $\\frac{1}{2}$', 'Tout nombre entier', 'Multiplier le numérateur et le dénominateur'], ['Multiplier un nombre positif par un autre', 'Le quotient de deux nombres décimaux', 'le plus de chiffres après', 'qui suit $3{,}4$', 'Ajouter un même nombre', 'est égal à $0{,}33$']),
  'crpe-02 | Ordonner une preuve : diviser par une fraction': ordre('Soit $a$ un nombre', 'Par définition', 'On multiplie par', 'Dans le membre de gauche', 'On conclut'),
  'crpe-02 | Ordonner une preuve : un tiers n\'est pas décimal (Voie bac+5)': ordre('par l\'absurde', 'Il existe alors', 'produit en croix', 'Cette égalité dit', 'contradiction'),
  'crpe-02 | Ordonner une preuve : un nombre entre deux autres': ordre('On part de l\'hypothèse', 'On reprend', 'On réunit', 'On divise'),

  // ----------------------------------------------------------------- crpe-03
  'crpe-03 | Calculer avec des valeurs absolues': (q) => ev(grab(q.statement, /\$A = (.*?)\$/)[1]),
  'crpe-03 | Ordre de grandeur d\'un produit': (q) => { const [, a, b] = grab(q.statement, /contrôler \$(.*?) \\times (.*?)\$/), un = (x) => { let e = 1; while (x >= 10 * e) e *= 10; while (x < e) e /= 10; let k = 1; for (let i = 1; i <= 10; i++) if (Math.abs(x - i * e) < Math.abs(x - k * e)) k = i; return k * e; }; return +(un(num(a)) * un(num(b))).toFixed(8); },
  'crpe-03 | Pyramide de nombres relatifs': (q) => {
    const m = grab(aria(q), /En haut : (\S+)\. Au milieu : (\S+) et (\S+)\. En bas : (\S+), (\S+) et ([^\s.]+)\./).slice(1), k = m.indexOf('?'), v = (i) => (m[i] === '?' || m[i] === 'vide' ? null : +m[i]);
    const S = new Set(); for (let a = -40; a <= 40; a++) for (let b = -40; b <= 40; b++) { if (v(3) !== null && a !== v(3)) continue; if (v(4) !== null && b !== v(4)) continue; const c = v(5), t = [a + 2 * b + c, a + b, b + c, a, b, c]; if (t.every((x, i) => v(i) === null || v(i) === x)) S.add(t[k]); }
    if (S.size !== 1) throw new Error('pyramide : ' + S.size + ' solutions'); return [...S][0];
  },
  'crpe-03 | Placer la virgule sans poser l\'opération': (q) => { const [, a, b, p] = grab(q.statement, /que \$(\d+) \\times (\d+) = (.*?)\$/).map((x, i) => (i ? num(x) : x)); if (a * b !== p) throw new Error('produit donné faux'); return +ev(grab(q.statement, /combien vaut (\$.*?\$)/)[1]).toFixed(9); },
  'crpe-03 | Multiplier encore et encore : modéliser par une puissance': (q) => {
    const n = nombres(q.statement); let v;
    if (/papier/.test(q.statement)) { v = 1; for (let i = 0; i < n[1]; i++) v += v; return +(v / 10).toFixed(4); }
    if (/bactéries/.test(q.statement)) { v = n[1]; const min = n[2] * 60 + (n[3] || 0); for (let t = 20; t <= min; t += 20) v += v; return v; }
    const jour = +grab(q.statement, /message le \$(\d+)\$e jour/)[1]; v = 3; for (let j = 2; j <= jour; j++) v = v + v + v; return v;
  },
  'crpe-03 | Compter les entiers entre deux racines carrées': (q) => { const [a, b] = [...q.statement.matchAll(/sqrt\{(\d+)\}/g)].map((m) => Math.sqrt(+m[1])); let k = 0; for (let n = 0; n < 100; n++) if (n > a && n < b) k++; return k; },
  'crpe-03 | Combien de chiffres a ce produit ?': (q) => { const [, a, b] = grab(q.statement, /2\^\{(\d+)\} \\times 5\^\{(\d+)\}/); return String(2n ** BigInt(a) * 5n ** BigInt(b)).length; },
  'crpe-03 | Chiffre des unités d\'une grande puissance': (q) => { const [, a, n] = grab(q.statement, /\$(\d+)\^\{(\d+)\}\$/); return Number(BigInt(a) ** BigInt(n) % 10n); },
  'crpe-03 | Dépasser un seuil avec des puissances': (q) => { const [, b, s] = grab(q.statement, /\$(\d)\^n > (.*?)\$/); return Math.floor(Math.log(num(s)) / Math.log(+b) + 1e-12) + 1; },
  'crpe-03 | Relatifs, puissances et racines : juger des affirmations': juger(['son opposé ont toujours', '$10^{-3}$', '2^5 \\times 2^3', '\\sqrt{a \\times b}', 'Soustraire un nombre revient', 'Le quotient de deux nombres négatifs'], ['\\sqrt{a + b}', 'Le carré d\'un nombre est toujours plus grand', 'La somme de deux nombres négatifs', '-5^2 = 25', '2^3 + 2^4', 'Si $a^2 = b^2$']),
  'crpe-03 | Ordonner une preuve : la racine carrée de 2 (Voie bac+5)': ordre('par l\'absurde', 'On élève', 'On lit que', 'On remplace $p$', 'À son tour', 'Les deux termes'),
  'crpe-03 | Ordonner une preuve : « moins par moins »': ordre('On part d\'une somme nulle', 'On multiplie par', 'On développe', 'Le premier de ces deux produits', 'Le nombre à ajouter'),
  'crpe-03 | Ordonner une preuve : racine carrée d\'un produit': ordre('On pose', 'On calcule le carré', 'De plus', 'Ainsi'),

  // ----------------------------------------------------------------- crpe-04
  'crpe-04 | Motif évolutif : compter à une étape': (q) => motif(q)(+grab(q.statement, /à l'étape \$(\d+)\$ \?/)[1]),
  'crpe-04 | Motif évolutif : un motif qui grandit de plus en plus vite': (q) => motif(q)(+grab(q.statement, /à l'étape \$(\d+)\$ \?/)[1]),
  'crpe-04 | Motif évolutif : écrire l\'expression en n': (q) => { const f = motif(q); return `${f(2) - f(1)}n+${2 * f(1) - f(2)}`; },
  'crpe-04 | Motif évolutif : retrouver l\'étape': (q) => { const f = motif(q), T = +grab(q.statement, /exactement \$(\d+)\$/)[1]; return seul(1, 300, (n) => f(n) === T); },
  'crpe-04 | Motif évolutif : comparer les expressions d\'élèves': (q) => { const f = motif(q); return multi(q, (t) => [1, 2, 3, 10].every((n) => near(ev(t, { n }), f(n)))); },
  'crpe-04 | Tester l\'égalité écrite par un élève': (q) => { const [, g, d] = grab(q.statement, /nombre \$x\$, \$(.*?) = (.*?)\$/), x = +grab(q.statement, /\$x\$ par \$(\d+)\$/)[1]; return Math.abs(ev(g, { x }) - ev(d, { x })); },
  'crpe-04 | Équation sur une balance': (q) => {
    const lit = (t) => { const b = t.match(/(\d+) boîte/), g = t.match(/masse de (\d+) g/); return (x) => (b ? +b[1] * x : 0) + (g ? +g[1] : 0); }, [, g, d] = grab(aria(q), /gauche : (.*?)\. Plateau de droite : (.*?)\./);
    return seul(1, 1000, (x) => lit(g)(x) === lit(d)(x));
  },
  'crpe-04 | Périmètre littéral d\'une figure en L': (q) => {
    // Longueurs mesurées sur la figure : les côtés de l'angle rentrant sont des fractions des deux grands côtés
    const [, b, h] = grab(aria(q), /plus long, mesure (.*?)\. Le côté de gauche, le plus haut, mesure (.*?)\./), P = grab(q.statement, /polygon points="([^"]+)"/)[1].split(' ').map((p) => p.split(',').map(Number)), W = P[3][0] - P[0][0], H = P[4][1] - P[0][1];
    const per = (x) => P.reduce((s, p, i) => { const r = P[(i + 1) % P.length]; return s + Math.abs(r[0] - p[0]) / W * ev(b, { x }) + Math.abs(r[1] - p[1]) / H * ev(h, { x }); }, 0), c = Math.round(per(0)), a = Math.round(per(1) - per(0)); return `${a}x+${c}`;
  },
  'crpe-04 | Choisir un coefficient pour imposer la solution': (q) => { const [, a, d, x] = grab(q.statement, /équation \$(\d+)x \+ m = (.*?)\$ ait pour solution \$x = (-?\d+)\$/); return seul(-300, 300, (m) => a * x + m === ev(d, { x: +x })); },
  'crpe-04 | Signe d\'un produit (Voie bac+5)': signes,
  'crpe-04 | Calcul littéral : juger des affirmations': juger(['(x + 3)^2', 'Si $a \\times b = 0$', '-(x - 4)', '(n + 1)^2 - n^2', 'Ajouter un même nombre aux deux membres', '(x - 5)(x + 5)'], ['(a + b)^2', '2x + 3 = 5x', 'une seule solution, $3$', 'Si $-2x > 6$', 'on peut diviser par $x$', '$-x$ est un nombre négatif']),
  'crpe-04 | Ordonner une preuve : un programme de calcul': ordre('On note $x$', 'On lui ajoute', 'On multiplie cette somme', 'On soustrait', 'On développe'),
  'crpe-04 | Ordonner une preuve : le carré d\'une somme': ordre('Par définition du carré', 'On distribue', 'On développe les deux produits', 'Dans cette somme', 'On obtient'),
  'crpe-04 | Ordonner une résolution : ne pas perdre de solution': ordre('On retranche', 'On met $x$ en facteur', 'Ce produit est nul', 'Le premier facteur', 'L\'équation a donc'),

  // ----------------------------------------------------------------- crpe-05
  'crpe-05 | Lire une double droite graduée': (q) => { const m = grab(aria(q), /0 sous 0, (\S+) sous (\S+), et un point d’interrogation sous (\S+)\./).slice(1).map(fr); return +(m[0] * m[2] / m[1]).toFixed(6); },
  'crpe-05 | Calculer une grandeur quotient': (q) => { const n = nombres(q.statement), [t, u] = /commune/.test(q.statement) ? [n[1], n[0]] : /champ/.test(q.statement) ? [n[1], n[0]] : [n[0], n[1]]; const v = t / u; if (!near(v * u, t)) throw new Error('quotient'); return +v.toFixed(6); },
  'crpe-05 | Du ratio à la fraction du total': (q) => { const [, a, b] = grab(q.statement, /\$(\d+) : (\d+)\$/).map(Number), x = grab(q.statement, /part « (.*?) »/)[1], i = q.statement.indexOf(x) < q.statement.indexOf({ adultes: 'enfants', bleu: 'jaune', sirop: 'l\'eau', enfants: 'adultes', jaune: 'bleu', eau: 'sirop' }[x]) ? a : b; return `${i}/${a + b}`; },
  'crpe-05 | Lire une vitesse sur un graphique': (q) => { const P = [...aria(q).matchAll(/\((\d+) h( 30)? ; (\d+) km\)/g)].map((m) => [+m[1] + (m[2] ? 0.5 : 0), +m[3]]), k = /avant/.test(q.statement) ? 0 : 2; if (P[1][1] !== P[2][1]) throw new Error('arrêt'); return (P[k + 1][1] - P[k][1]) / (P[k + 1][0] - P[k][0]); },
  'crpe-05 | Vitesse moyenne sur un graphique avec arrêt': (q) => { const P = [...aria(q).matchAll(/\((\d+) h( 30)? ; (\d+) km\)/g)].map((m) => [+m[1] + (m[2] ? 0.5 : 0), +m[3]]); return +(P[3][1] / P[3][0]).toFixed(6); },
  'crpe-05 | Quatrième proportionnelle : comparer des procédures': calculs((q) => { const [a, p, c] = nombres(q.statement); return p * c / a; }),
  'crpe-05 | Travail partagé : une grandeur produit': (q) => { const [n, j, m] = nombres(q.statement); let t = 0, fait = 0; const tot = n * j; while (fait < tot - 1e-9) { fait += m / 60; t++; } return t / 60; },
  'crpe-05 | Deux cyclistes à la rencontre l\'un de l\'autre': (q) => { const [d, v, w] = nombres(q.statement); let lo = 0, hi = 1000; for (let i = 0; i < 80; i++) { const t = (lo + hi) / 2; if (v * t / 60 >= d - w * t / 60) hi = t; else lo = t; } return Math.round(hi * 1e4) / 1e4; },
  'crpe-05 | Corriger un mélange': (q) => { const T = nombres(q.statement)[0], [r1, r2] = [...q.statement.matchAll(/\$(\d+) : (\d+)\$/g)].map((m) => [+m[1], +m[2]]), b = T * r1[0] / (r1[0] + r1[1]), j = T - b; return premier(1, 400, (x) => near(b * r2[1], (j + x) * r2[0])); },
  'crpe-05 | Atteindre une vitesse moyenne': (q) => { const [d, v, m] = nombres(q.statement); return seul(1, 200, (w) => near(2 * d / (d / v + d / w), m, 1e-9)); },
  'crpe-05 | Proportionnalité et pourcentages : juger des affirmations': juger(['de $100\\,\\%$, c\'est le doubler', 'Deux baisses successives de $10', 'Une hausse de $25', '$20\\,\\%$ de $50$', 'Le périmètre d\'un carré', 'Si l\'on roule une heure'], ['Une hausse de $10', 'L\'aire d\'un carré', 'Si l\'on fait un aller', 'Deux baisses successives de $50', 'dans le ratio $2 : 3$', 'Une durée de $1{,}3$']),
  'crpe-05 | Ordonner une preuve : vitesse moyenne d\'un aller-retour': ordre('On note $d$', 'Le trajet aller', 'On additionne', 'On divise la distance', 'a disparu'),
  'crpe-05 | Ordonner une preuve : hausse puis baisse du même pourcentage': ordre('On note $P$', 'Après la hausse', 'La baisse de', 'On calcule le produit', 'Le prix final'),
  'crpe-05 | Ordonner une preuve : échanger pourcentage et nombre': ordre('Par définition', 'On regroupe', 'L\'ordre des facteurs', 'On reconnaît', 'On applique'),

  // ----------------------------------------------------------------- crpe-06
  'crpe-06 | Tableur : prévoir la valeur affichée': (q) => feuille(q),
  'crpe-06 | Tableur : étirer une formule vers le bas': (q) => feuille(q),
  'crpe-06 | Accroissement d\'une fonction affine': (q) => { const e = grab(q.statement, /f\(x\) = (.*?)\$/)[1], h = nombres(q.statement)[0], d = ev(e, { x: 7 + h }) - ev(e, { x: 7 }); if (/diminue/.test(q.statement) !== d < 0) throw new Error('sens de variation'); return Math.abs(d); },
  'crpe-06 | Calculer une image sans connaître la formule': (q) => { const a = nombres(q.statement)[0], [, x, y] = grab(q.statement, /\$f\((-?\d+)\) = (-?\d+)\$/).map(Number), z = +grab(q.statement, /vaut \$f\((-?\d+)\)/)[1]; let v = y; for (let t = x; t < z; t++) v += a; return v; },
  'crpe-06 | Graphique en escalier : lire un prix': (q) => { const P = marches(q), m = grab(q.statement, /paie-t-on pour (.*?) \?/)[1], t = /min/.test(m) ? (/h/.test(m) ? +m.match(/(\d+)\$ h/)[1] : 0) + +m.match(/(\d+)\$ min/)[1] / 60 : +m.match(/(\d+)/)[1]; return P.find(([a, b]) => t > a && t <= b)[2]; },
  'crpe-06 | Graphique en escalier : durée maximale': (q) => { const B = nombres(q.statement)[0]; return Math.max(...marches(q).filter((p) => p[2] <= B).map((p) => p[1])); },
  'crpe-06 | Deux droites : juger des lectures graphiques': (q) => {
    const f = droite(aria(q), 'f'), g = droite(aria(q), 'g'), F = { f, g };
    return multi(q, (t) => {
      let m;
      if ((m = t.match(/^\$f\((\d)\) = (-?\d+)\$/))) return near(f(+m[1]), +m[2]);
      if ((m = t.match(/a pour solution \$(-?\d+)\$/))) return near(f(+m[1]), g(+m[1]));
      if ((m = t.match(/f\((\d)\) < g\(\1\)/))) return f(+m[1]) < g(+m[1]);
      if ((m = t.match(/droite de \$(\w)\$ est \$(-?\d+)\$/))) return near(F[m[1]](3) - F[m[1]](2), +m[2]);
      if (/linéaire/.test(t)) return near(f(0), 0);
      throw new Error('lecture non reconnue : ' + t);
    });
  },
  'crpe-06 | Trois tarifs : payer le moins possible': (q) => Math.min(...tarifs(q)(+grab(q.statement, /pour \$(\d+)\$ entrées/)[1])),
  'crpe-06 | Trois tarifs : quand choisir l\'abonnement ?': (q) => { const t = tarifs(q); let k = 0; for (let n = 0; n < 500; n++) { const [a, b, c] = t(n); if (b < a && b < c) k++; } return k; },
  'crpe-06 | Trouver la valeur fausse d\'un tableau': (q) => { const L = (e) => grab(q.statement, new RegExp(`\\| \\$${e}\\$ \\| (.*) \\|`))[1].split(' | ').map(num), x = L('x'), y = L('f\\(x\\)'), k = seul(0, 4, (i) => { const r = [0, 1, 2, 3, 4].filter((j) => j !== i), a = (y[r[1]] - y[r[0]]) / (x[r[1]] - x[r[0]]); return r.every((j) => near(y[j] - y[r[0]], a * (x[j] - x[r[0]]))); }); return y[k]; },
  'crpe-06 | Prévoir quand une cuve sera vide': (q) => { const [t1, v1, t2, v2] = nombres(q.statement); return +(t1 + v1 * (t2 - t1) / (v1 - v2)).toFixed(6); },
  'crpe-06 | Retrouver un rectangle par sa fonction aire': (q) => { const [p, A] = nombres(q.statement); let r = null; for (let x = 0.5; x < p / 2; x += 0.5) if (near(x * (p / 2 - x), A)) r = x; return r; },
  'crpe-06 | Fonctions : juger des affirmations': juger(['Toute fonction linéaire', 'peut avoir plusieurs antécédents', 'f(2x) = 2f(x)', 'La courbe d\'une fonction affine', 'Le point $(3 ; 7)$', 'Une fonction constante'], ['Toute situation représentée', 'par la fonction carré.', 'Pour toute fonction affine', 'deux images différentes', '« $f$ multiplié', 'il suffit de placer deux points']),
  'crpe-06 | Ordonner une preuve : les accroissements d\'une fonction affine': ordre('On prend un nombre', 'On calcule aussi', 'On soustrait', 'On réduit', 'Le résultat ne dépend pas'),
  'crpe-06 | Ordonner une rédaction : trouver une fonction affine': ordre('Comme $f$ est affine', 'Le coefficient $a$', 'On remplace $a$', 'On en déduit', 'On contrôle'),
  'crpe-06 | Ordonner une rédaction : comparer deux tarifs': ordre('On note $x$', 'Pour ce nombre de séances', 'On compare', 'On soustrait', 'On divise', 'est entier')
};

/** Feuille de calcul à deux colonnes : formule de B2 recopiée vers le bas, puis évaluée */
function feuille(q) {
  const f = grab(q.statement, /formule `=([^`]+)`/)[1], L = +grab(q.statement, /cellule B(\d) \?/)[1], A = {};
  for (const m of q.statement.matchAll(/\| \*\*(\d)\*\* \| \$(-?\d+)\$ \|/g)) A[m[1]] = +m[2];
  const g = f.replace(/A2/g, `(${A[L]})`); if (!/^[-+*()\d]+$/.test(g)) throw new Error('formule : ' + g);
  return Function(`return ${g};`)();
}
function marches(q) { return [...aria(q).matchAll(/De plus de (\d) h à (\d) h compris : ([\d,]+) euros/g)].map((m) => [+m[1], +m[2], fr(m[3])]); }

const FRAC = /\\dfrac\{(\d+)\}\{(\d+)\}/, puis = (a, n) => { let v = 1; for (let i = 0; i < n; i++) v *= a; return v; };
const ELEVES = {
  'crpe-01': [
    { lit: lire(/^\$(\d(?:\\,)?\d{3})\$$/, (m) => String(num(m[1]))), juste: (c) => +c.slice(0, -1), regles: { 'le chiffre des dizaines': (c) => +c[2], 'le nombre de centaines': (c) => +c.slice(0, 2), 'deux derniers chiffres': (c) => +c.slice(2), 'le chiffre des centaines': (c) => +c[1] } },
    { lit: lire(/^\$(\d+)\$ élèves, \$(\d+)\$ places/), juste: ([a, b]) => { let k = 0; while (k * b < a) k++; return k; }, regles: { 'oublie le reste': ([a, b]) => (a - a % b) / b, 'Il donne le reste': ([a, b]) => a % b, 'le quotient et le reste': ([a, b]) => (a - a % b) / b + a % b, 'Il soustrait': ([a, b]) => a - b } }
  ],
  'crpe-02': [
    { lit: lire(new RegExp('^\\$' + FRAC.source + ' \\+ ' + FRAC.source + '\\$$')), valeur: (t) => t.match(FRAC).slice(1).join('/'), juste: ([a, b, c, d]) => `${a * d + c * b}/${b * d}`, regles: { 'les dénominateurs entre eux.': null, 'sans les transformer': ([a, b, c, d]) => `${a + c}/${b * d}`, 'garde le plus grand': ([a, b, c, d]) => `${a + c}/${b > d ? b : d}`, 'additionne les numérateurs entre eux et': ([a, b, c, d]) => `${a + c}/${b + d}`, 'multiplie les numérateurs entre eux': ([a, b, c, d]) => `${a * c}/${b * d}` } },
    { lit: lire(/^\$(0\{,\}\d) \\times (0\{,\}\d)\$$/), juste: ([a, b]) => a * b, regles: { 'un seul chiffre après': ([a, b]) => Math.round(a * 10) * Math.round(b * 10) / 10, 'additionne les deux': ([a, b]) => a + b, 'ne remet pas': ([a, b]) => Math.round(a * 10) * Math.round(b * 10), 'trois chiffres': ([a, b]) => Math.round(a * 10) * Math.round(b * 10) / 1000 } }
  ],
  'crpe-03': [
    { lit: lire(/^\$(\d)\^\{(\d)\}\$$/), juste: ([a, n]) => puis(a, n), regles: { 'multiplie la base': ([a, n]) => a * n, 'échange': ([a, n]) => puis(n, a), 'additionne la base': ([a, n]) => a + n, 'facteur de trop': ([a, n]) => puis(a, n) * a } },
    { lit: lire(/^\$(\d) \+ (\d) \\times (\d)\$$/), juste: ([a, b, c]) => ev(`${a} + ${b} * ${c}`), regles: { 'de gauche à droite': ([a, b, c]) => ev(`(${a} + ${b}) * ${c}`), 'la multiplication par une addition': ([a, b, c]) => a + b + c, 'l\'addition par une multiplication': ([a, b, c]) => a * b * c, 'les deux premiers nombres': ([a, b, c]) => a * b + c } },
    { lit: lire(/^\$-(\d+) - (\d+)\$$/), juste: ([a, b]) => -(a + b), regles: { 'moins et moins': ([a, b]) => a + b, 'ignore le premier': ([a, b]) => a - b, 'remplace la soustraction': ([a, b]) => b - a, 'multiplie les deux': ([a, b]) => -(a * b) } }
  ],
  'crpe-04': [
    { lit: lire(/^\$(\d)\(x \+ (\d)\)\$$/), valeur: (t) => [ev(t, { x: 0 }), ev(t, { x: 1 })].join(), juste: ([k, a]) => [k * a, k * (1 + a)].join(), sortie: (v) => { const [p, s] = v.split(',').map(Number); return `${s - p}x${p ? '+' + p : ''}`; }, regles: { 'seulement le premier': ([k, a]) => [a, k + a].join(), 'seulement le second': ([k, a]) => [k * a, 1 + k * a].join(), 'mais ajoute': ([k, a]) => [k + a, k + k + a].join(), 'tous les nombres entre eux': ([k, a]) => [0, k * a].join() } },
    { lit: lire(/^\$(\d+)x = (\d+)\$$/), juste: ([a, b]) => b / a, regles: { 'Il soustrait': ([a, b]) => b - a, 'Il multiplie': ([a, b]) => b * a, 'Il ajoute': ([a, b]) => b + a, 'divise deux fois': ([a, b]) => b / a / a } }
  ],
  'crpe-05': [
    { lit: lire(/^\$(\d+)\$ œufs pour \$(\d+)\$ personnes ; pour \$(\d+)\$ personnes/), juste: ([a, b, c]) => a / b * c, regles: { 'ajoute aux œufs': ([a, b, c]) => a + (c - b), 'multiplie le nombre d\'œufs': ([a, , c]) => a * c, 'ajoute le nombre d\'œufs': ([a, , c]) => a + c, 'répond l\'écart': ([, b, c]) => c - b } },
    { lit: lire(/article à \$(\d+)\$ €, hausse de \$(\d+)\\,\\%\$/), juste: ([p, t]) => p + p / 100 * t, regles: { 'le nombre écrit devant': ([p, t]) => p + t, 'seulement le montant': ([p, t]) => p / 100 * t, 'Il retire': ([p, t]) => p - p / 100 * t, 'dixièmes': ([p, t]) => p + p / 10 * t } }
  ],
  'crpe-06': [
    { lit: lire(/^\$f\(x\) = x\^2 \+ (\d+)\$, image de \$-(\d+)\$/, (m) => [+m[2], +m[1]]), juste: ([x, b]) => x * x + b, regles: { 'le double au lieu': ([x, b]) => b - 2 * x, 'garde le signe': ([x, b]) => b - x * x, 'ajoute d\'abord': ([x, b]) => (b - x) * (b - x), 'oublie d\'ajouter': ([x]) => x * x } },
    { lit: lire(/^\$f\(x\) = (\d+)x \+ (\d+)\$, antécédent de \$(\d+)\$/), juste: ([a, b, y]) => (y - b) / a, regles: { 'calcule l\'image': ([a, b, y]) => a * y + b, 'ajoute la constante': ([a, b, y]) => (y + b) / a, 'divise d\'abord': ([a, b, y]) => y / a - b, 'puis soustrait le coefficient': ([a, b, y]) => y - b - a } }
  ]
};
delete ELEVES['crpe-02'][0].regles['les dénominateurs entre eux.'];
for (const [id, s] of Object.entries(ELEVES)) { M[`${id} | Trouver la règle fausse d'un élève`] = eleve(s); M[`${id} | Prévoir la réponse d'un élève qui se trompe`] = eleve(s); }

Object.defineProperty(M, 'outils', { enumerable: false, value: { near, nombres, aria, fr, ev, ordre, juger, eleve, lire, calculs, seul, premier, grab, num, propositions, multi } });
module.exports = M;
