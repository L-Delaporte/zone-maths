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
    'agreg-27': []
  };

  /** Familles d'exercices hors du programme de l'interne, dans les chapitres communs : la mention est ajoutée à l'énoncé */
  const EXTERNE = new Set([
    'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
    'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
    'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
    'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale'
  ]);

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
        // Licence : palier relevé d'un cran
        q = useDed ? ded(t, chapterId) : window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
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
