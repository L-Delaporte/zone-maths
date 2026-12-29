/**
 * Exercices aléatoires du niveau « Agrégation de mathématiques » (agreg-XX), cycle Concours.
 *
 * Chargé à la demande avec ce niveau (index.html, level-bundles), APRÈS js/advancedGenerators.js et les fichiers
 * js/agregGen*.js, qui déclarent les générateurs dédiés (window.MathsGenerators.AGREG_DEDICATED[chapitre](palier, id)).
 * Chaque tirage provient :
 *  - d'un générateur dédié (en priorité) ;
 *  - d'un générateur de Licence couvrant la notion (SOURCES), pour les réflexes de calcul des paliers 1 à 3 ;
 *  - ou, avec une probabilité croissante avec le palier (STATIC_SHARE), de la banque rédigée
 *    (js/data/data_agreg_NN.js) : la fonction renvoie alors null.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
  const pick = (arr) => window.MathsGenUtils.randChoice(arr);

  /** Générateurs de Licence réutilisés */
  const SOURCES = {
    'agreg-01': ['L2-DET', 'L2-DUA'],
    'agreg-02': ['L2-RED1', 'L2-RED2'],
    'agreg-03': ['L3-GRP1', 'L3-GRP2'],
    'agreg-04': [],
    'agreg-05': ['L3-ANN'],
    'agreg-06': [],
    'agreg-07': [],
    'agreg-08': ['L2-SYM'],
    'agreg-09': ['L3-GPR'],
    'agreg-10': ['L2-SER'],
    'agreg-11': ['L1-TAY'],
    'agreg-12': ['L3-CMP'],
    'agreg-13': ['L3-BAN'],
    'agreg-14': ['L3-SDF', 'L3-SER'],
    'agreg-15': ['L2-CAL'],
    'agreg-16': ['L2-EDO'],
    'agreg-17': ['L2-PAR', 'L2-MUL'],
    'agreg-18': [],
    'agreg-19': ['L3-FOU'],
    'agreg-20': ['L2-PRB'],
    'agreg-21': ['L3-PRC'],
    'agreg-22': ['L3-NUM'],
    'agreg-23': [],
    'agreg-24': [],
    'agreg-25': [],
    'agreg-26': [],
    'agreg-27': [],
    'agreg-28': []
  };

  /** Familles d'exercices hors du programme de l'interne, dans les chapitres communs : la mention est ajoutée à l'énoncé */
  const EXTERNE = new Set([
    'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
    'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
    'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
    'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale',
    'Degré d\'une extension de corps', 'Exposant d\'un groupe quotient'
  ]);

  /** Exercices de Licence écartés d'un chapitre : trop directs pour le concours, ou doublons d'un générateur dédié */
  const SKIPPED = {
    'agreg-03': ['Éléments d\'ordre donné dans un groupe cyclique', 'Ordre d\'un élément d\'un produit direct', 'Morphismes entre groupes cycliques',
      'Coloriages d\'un polygone à isométrie près'], // coloriages : « Colliers » et « Bracelets », paliers 3 et 4
    'agreg-08': ['Signature d\'une forme quadratique', 'Extremum d\'une forme quadratique sur le cercle unité', 'Extremum d\'une forme quadratique sur la sphère unité'],
    'agreg-11': ['DL d\'une fonction composée'],
    'agreg-15': ['Nature d\'un point critique', 'Plan tangent à une surface'],
    'agreg-16': ['Intervalle maximal d\'une solution'],
    'agreg-17': ['Intégrale double sur un triangle', 'Intégrale gaussienne sur le plan'],
    'agreg-19': ['Théorème de Dirichlet en un point de discontinuité'],
    'agreg-22': ['Conditionnement d\'une matrice 2×2', 'Factorisation LU d\'une matrice 3×3', 'Méthode du gradient : pas et convergence']
  };

  /** Impératifs et tutoiement des générateurs de Licence → vouvoiement, comme dans le reste du niveau */
  const VOUS_SURS = { // formes propres à la deuxième personne : converties partout
    fais: 'faites', refais: 'refaites', écris: 'écrivez', réécris: 'réécrivez', décris: 'décrivez', résous: 'résolvez', construis: 'construisez',
    reconnais: 'reconnaissez', soustrais: 'soustrayez', choisis: 'choisissez', descends: 'descendez', déduis: 'déduisez', réduis: 'réduisez',
    prends: 'prenez', mets: 'mettez', lis: 'lisez', retiens: 'retenez', dois: 'devez', peux: 'pouvez', obtiens: 'obtenez', tu: 'vous',
    reprends: 'reprenez', relis: 'relisez', pars: 'partez', comprends: 'comprenez', vois: 'voyez', sais: 'savez', viens: 'venez', perds: 'perdez', remets: 'remettez', as: 'avez',
    ta: 'votre', ton: 'votre', tes: 'vos', toi: 'vous'
  };
  const VOUS_VERBES = Object.assign({ // formes communes à la troisième personne : converties seulement en position d'impératif
    essaie: 'essayez', complète: 'complétez', intègre: 'intégrez', procède: 'procédez', considère: 'considérez', sépare: 'séparez', repère: 'repérez'
  }, ...('calcule cherche commence développe utilise remplace décompose pose compte factorise divise multiplie identifie passe compare annule isole diagonalise '
    + 'étudie majore minore applique compose pense note exploite vérifie change élimine ajoute reporte trigonalise dérive additionne dresse teste regroupe '
    + 'détermine traite regarde contrôle montre relie recommence oublie trouve simplifie recalcule recopie place garde évalue dessine trace résume rappelle distingue raisonne normalise').split(' ').map((v) => ({ [v]: `${v}z` })));
  const SUJETS = new Set('on il elle ils elles qui je nous vous ce cela ça'.split(' '));

  function vouvoyer(text) {
    const kept = [];
    const s = String(text).replace(/-tu(?!\p{L})/gu, '-vous').replace(/(^|[^\p{L}])(as|es|\p{L}+es)-vous/giu, (m, a, v) => `${a}${/^as$/i.test(v) ? (v[0] === 'A' ? 'Avez' : 'avez') : /^es$/i.test(v) ? 'êtes' : v.replace(/es$/, 'ez')}-vous`)
      .replace(/(^|[^\p{L}])(tu (?:(?:ne|le|la|les|l'|n'|y|en) ?)*)(\p{L}+)es(?!\p{L})/giu, '$1$2$3ez').replace(/```[\s\S]*?```|`[^`\n]+`|\$\$[\s\S]+?\$\$|\$[^$]+?\$|<[^>]+>/g, (m) => `\uE000${kept.push(m) - 1}\uE001`);
    let start = true, link = 0, imperative = false, subject = false; // link : 2 après une virgule ou « puis », 1 après « et »
    const out = s.replace(/[\p{L}]+|\uE000\d+\uE001|[^\p{L}\uE000]+/gu, (tok) => {
      if (!/^\p{L}/u.test(tok)) {
        if (/[.!?:;\n•]/.test(tok)) { start = true; link = 0; imperative = false; subject = false; }
        else if (tok[0] === '\uE000') { start = false; link = 0; }
        else if (/[,(]/.test(tok)) link = 2;
        return tok;
      }
      const w = tok.toLowerCase();
      const v = VOUS_SURS[w] || ((start || (!subject && (link === 2 || (link && imperative)))) && VOUS_VERBES[w]);
      if (v) { imperative = true; subject = false; start = false; link = 0; return tok[0] === w[0] ? v : v[0].toUpperCase() + v.slice(1); }
      if (SUJETS.has(w)) subject = true;
      link = w === 'puis' ? 2 : /^(et|ou|mais|ensuite|enfin)$/.test(w) ? link || 1 : w === 'n' ? link : 0;
      start = false;
      return tok;
    });
    return out.replace(/(^|[^\p{L}])te ramener/gu, '$1vous ramener').replace(/\uE000(\d+)\uE001/g, (m, i) => kept[+i]);
  }

  /** Notations de Licence → notations des cours : probabilités (20, 21), transposée (22) */
  const NOTATIONS = {
    'agreg-20': (s) => s.replace(/\\[a-zA-Z]+|[EVP](?=\()/g, (m) => ({ E: '\\mathbb{E}', V: '\\operatorname{Var}', P: '\\mathbb{P}' }[m] || m)).replace(/\\(?:text|mathrm)\{Var\}/g, '\\operatorname{Var}'),
    'agreg-22': (s) => s.replace(/L\\,\{\}\^t\s*L/g, 'LL^{\\mathsf T}')
  };
  NOTATIONS['agreg-21'] = NOTATIONS['agreg-20'];

  /** Exercice de Licence : palier relevé d'un cran, titres écartés, vouvoiement et notations du chapitre */
  function licence(chapterId, sources, t) {
    const skipped = SKIPPED[chapterId] || [];
    let q = null;
    for (let i = 0; i < 20 && !q; i++) {
      q = window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
      if (q && skipped.includes(q.title)) q = null;
    }
    if (!q) return null;
    const notation = NOTATIONS[chapterId];
    if (notation) {
      const conv = (x) => (typeof x === 'string' ? x.replace(/\$[^$]+\$/g, notation) : Array.isArray(x) ? x.map(conv) : x);
      ['statement', 'hint1', 'hint2', 'solution', 'answer', 'options', 'explanations'].forEach((k) => { if (q[k]) q[k] = conv(q[k]); });
      if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: conv(x.a), m: conv(x.m) }));
    }
    ['statement', 'hint1', 'hint2', 'solution'].forEach((k) => {
      if (typeof q[k] !== 'string') return;
      q[k] = vouvoyer(q[k]);
      if (chapterId === 'agreg-08') {
        q[k] = q[k].replace(/\\,\{\}\^\{t\}\s*u/g, '\\,u^{\\mathsf T}').replace(/(signature[^.]{0,20}\(\d), (\d\))/gi, '$1 ; $2');
      }
    });
    if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, m: vouvoyer(x.m) }));
    return q;
  }

  /** Probabilité de servir un exercice de la banque rédigée, par palier */
  const STATIC_SHARE = { 1: 0.35, 2: 0.35, 3: 0.45, 4: 0.6 };
  /** Part des générateurs dédiés quand une source de Licence existe aussi */
  const DEDICATED_SHARE = 0.7;

  const api = {
    AGREG_SOURCES: Object.assign({}, window.MathsGenerators.AGREG_SOURCES, SOURCES),

    _agregGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      const ded = (window.MathsGenerators.AGREG_DEDICATED || {})[chapterId];
      const sources = t <= 3 && window.MathsAdvancedGenerators ? SOURCES[chapterId] || [] : [];
      if (!ded && !sources.length) return null;
      if (Math.random() < STATIC_SHARE[t]) return null;
      const useDed = ded && (!sources.length || Math.random() < DEDICATED_SHARE);
      let q = null;
      try {
        q = useDed ? ded(t, chapterId) : licence(chapterId, sources, t);
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      if (EXTERNE.has(q.title)) q.statement = `(Programme de l'externe.) ${q.statement}`;
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${useDed ? 'ded' : 'lic'}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };

  Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._agregGenerate(id, tier);
    };
  });

  Object.assign(window.MathsGenerators, api);
})();
