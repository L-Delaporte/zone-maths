// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const pick = (arr) => U.randChoice(arr);
const rd = (x, d = 6) => U.round(x, d);
const inp = (x, d = 6) => String(rd(x, d));
const D = (x, d = 4) => U.dec(x, d);
function Q(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
    const q = U.makeMcq(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol);
    if (exact === null) q.keepMcq = true;
    else if (exact !== undefined) {
      q.exactAnswer = exact;
      if (instruction) q.exactInstruction = instruction;
    }
    return U.applyExactPolicy(q, tier);
  }
const DEDICATED = {};
Object.assign(DEDICATED, {
'pass-07'(t, id) {
      const [n, s] = pick([[25, 10], [25, 15], [36, 9], [36, 12], [36, 18], [49, 14], [49, 21], [64, 12], [64, 16], [100, 15], [100, 20], [100, 25]]);
      const se = s / Math.sqrt(n);
      const z = pick([-3, -2.5, -2, -1.5, -1, 1, 1.5, 2, 2.4, 3].filter((v) => Math.abs(v) !== se));
      const mu0 = pick([115, 120, 125, 130, 135, 140]);
      const xb = rd(mu0 + z * se);
      if (t >= 3 && Math.random() < 0.4) {
        const [lab, unit, base] = pick([['la pression artérielle systolique', 'mmHg', 130], ['la fréquence cardiaque de repos', 'bpm', 72], ['la glycémie à jeun', 'mg/dL', 98]]);
        if (t === 4 && Math.random() < 0.5) {
          const [n1, n2, v1, v2, es2, seuil] = pick([
            [13, 13, 5, 8, 1, '2{,}06'], [13, 13, 4, 9, 1, '2{,}06'], [13, 13, 20, 32, 2, '2{,}06'], [13, 13, 16, 36, 2, '2{,}06'],
            [9, 9, 16, 20, 2, '2{,}12'], [9, 9, 12, 24, 2, '2{,}12'], [9, 9, 4, 5, 1, '2{,}12'],
            [10, 15, 38, 15, 2, '2{,}07'], [10, 15, 10, 33, 2, '2{,}07'],
            [6, 12, 27, 11, 2, '2{,}12'], [6, 12, 5, 21, 2, '2{,}12']
          ]);
          const ddl = n1 + n2 - 2;
          const s2 = rd(((n1 - 1) * v1 + (n2 - 1) * v2) / ddl);
          const ts = pick([-3, -2.5, -1.5, 1.5, 2.5, 3]);
          const diff = rd(ts * es2);
          const x2 = base;
          const x1 = rd(x2 + diff);
          const rej = Math.abs(ts) > parseFloat(seuil.replace('{,}', '.'));
          return Q(id, t, 'Test de Student sur deux moyennes', 'Comparer deux moyennes sur petits échantillons indépendants',
            `On compare ${lab} dans deux groupes indépendants : groupe $1$ ($n_1 = ${n1}$, moyenne $${D(x1)}$ ${unit}, variance $s_1^2 = ${v1}$) et groupe $2$ ($n_2 = ${n2}$, moyenne $${D(x2)}$ ${unit}, variance $s_2^2 = ${v2}$). On suppose les lois normales et les variances égales. Calculer la statistique $t$ du test de Student à variance commune, pour $H_0 : \\mu_1 = \\mu_2$.`,
            `$${D(ts)}$`, [`$${D(-ts)}$`, `$${D(diff / Math.sqrt(s2), 2)}$`, `$${D(diff / (Math.sqrt(v1 / n1) + Math.sqrt(v2 / n2)), 2)}$`],
            'Calculer d\'abord la variance commune $s^2 = \\dfrac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}$.',
            `$s^2 = \\dfrac{${n1 - 1} \\times ${v1} + ${n2 - 1} \\times ${v2}}{${ddl}} = ${D(s2)}$.`,
            `$s^2 = ${D(s2)}$ et $\\sqrt{s^2\\left(\\dfrac{1}{${n1}} + \\dfrac{1}{${n2}}\\right)} = ${es2}$, donc $t = \\dfrac{${D(x1)} - ${D(x2)}}{${es2}} = ${D(ts)}$. À $${ddl}$ degrés de liberté, le seuil bilatéral à $5\\,\\%$ est d'environ $${seuil}$ : la différence ${rej ? 'est' : 'n\'est pas'} significative.`, inp(ts));
        }
        const [n1, n2] = pick([[100, 64], [36, 49], [64, 36], [100, 36], [49, 81], [36, 100], [81, 49], [64, 100]]);
        const [a, b] = pick([[0.6, 0.8], [0.8, 0.6], [1.2, 1.6], [1.6, 1.2], [1.5, 2], [0.9, 1.2]]);
        const s1 = rd(a * Math.sqrt(n1)), s2 = rd(b * Math.sqrt(n2));
        const es = rd(Math.sqrt(a * a + b * b));
        const zs = pick([-3, -2.5, -2.2, -1.8, -1.5, 1.2, 1.5, 1.8, 2, 2.2, 2.4, 2.5, 3]);
        const diff = rd(zs * es);
        const x2 = base;
        const x1 = rd(x2 + diff);
        const rej = Math.abs(zs) > 1.96;
        return Q(id, t, 'Comparaison de deux moyennes', 'Comparer deux moyennes sur grands échantillons indépendants',
          `On compare ${lab} dans deux groupes indépendants : groupe $1$ ($n_1 = ${n1}$, moyenne $${D(x1)}$ ${unit}, écart type $s_1 = ${D(s1)}$) et groupe $2$ ($n_2 = ${n2}$, moyenne $${D(x2)}$ ${unit}, écart type $s_2 = ${D(s2)}$). Calculer $Z = \\dfrac{\\bar x_1 - \\bar x_2}{\\sqrt{s_1^2 / n_1 + s_2^2 / n_2}}$.`,
          `$${D(zs)}$`, [`$${D(-zs)}$`, `$${D(diff / (a + b), 2)}$`, `$${D(diff / Math.sqrt(s1 * s1 + s2 * s2), 2)}$`],
          'Les groupes étant indépendants, on additionne les variances des deux moyennes avant de prendre la racine carrée.',
          `$\\dfrac{s_1^2}{n_1} + \\dfrac{s_2^2}{n_2} = ${D(rd(a * a))} + ${D(rd(b * b))} = ${D(rd(a * a + b * b))}$.`,
          `L'erreur standard de la différence vaut $\\sqrt{${D(rd(a * a + b * b))}} = ${D(es)}$, donc $Z = \\dfrac{${D(x1)} - ${D(x2)}}{${D(es)}} = ${D(zs)}$. Comme $|Z| = ${D(Math.abs(zs))}$ ${rej ? '>' : '<'} $1{,}96$, la différence ${rej ? 'est' : 'n\'est pas'} significative au risque $5\\,\\%$ en bilatéral.`, inp(zs));
      }
      const fam07p = t <= 2 ? pick(['stat', 'prop', 'seuil']) : 'stat';
      if (fam07p === 'prop') {
        const cas = [];
        [[0.5, 100, 0.05], [0.2, 100, 0.04], [0.1, 100, 0.03], [0.2, 400, 0.02], [0.5, 400, 0.025], [0.1, 900, 0.01], [0.4, 600, 0.02], [0.3, 2100, 0.01]].forEach(([p0, nn, es]) => {
          [-3, -2.5, -2, -1.5, -1, 1, 1.5, 2, 2.5, 3].forEach((zz) => {
            const k = rd(nn * (p0 + zz * es));
            if (Number.isInteger(k) && k > 0 && k < nn) cas.push([p0, nn, es, zz, k]);
          });
        });
        const [p0, nn, es, zz, k] = pick(cas);
        const fo = rd(k / nn);
        const [lab, ref] = pick([['ont présenté un effet indésirable', 'la fréquence habituelle de cet effet'], ['sont guéris à un mois', 'le taux de guérison habituel'], ['sont porteurs du germe', 'la prévalence de référence']]);
        return Q(id, t, 'Test sur une proportion', 'Calculer la statistique d\'un test de comparaison d\'une proportion à une référence',
          `Sur $${NB(nn)}$ patients, $${NB(k)}$ ${lab}. On teste $H_0 : p = ${D(p0)}$, où $${D(p0)}$ est ${ref}. Calculer $Z = \\dfrac{f - p_0}{\\sqrt{p_0(1 - p_0)/n}}$.`,
          `$${D(zz)}$`, distinct(zz, [-zz, rd((fo - p0) / Math.sqrt(fo * (1 - fo) / nn), 2), rd((fo - p0) / Math.sqrt(p0 * (1 - p0)), 3)]).map((v) => `$${D(v)}$`),
          'Calculer la fréquence observée $f = \\dfrac{k}{n}$, puis l\'erreur standard sous $H_0$, calculée avec $p_0$ et non avec $f$.',
          `$f = \\dfrac{${NB(k)}}{${NB(nn)}} = ${D(fo)}$ et $\\sqrt{\\dfrac{${D(p0)} \\times ${D(rd(1 - p0))}}{${NB(nn)}}} = ${D(es)}$.`,
          `$f = ${D(fo)}$, $ES = ${D(es)}$, donc $Z = \\dfrac{${D(fo)} - ${D(p0)}}{${D(es)}} = ${D(zz)}$. Conditions : $np_0 = ${D(rd(nn * p0))}$ et $n(1 - p_0) = ${D(rd(nn * (1 - p0)))}$ sont au moins égaux à $5$.`, inp(zz));
      }
      if (fam07p === 'seuil') {
        const [ns, ss] = pick([[25, 5], [25, 10], [36, 9], [36, 12], [49, 7], [49, 14], [64, 4], [64, 12], [100, 15], [100, 25]]);
        const ess = rd(ss / Math.sqrt(ns)), up = Math.random() < 0.5;
        const mu0 = pick([115, 120, 125, 130, 135, 140]);
        const hw = rd(1.96 * ess, 4), ans = rd(mu0 + (up ? hw : -hw), 4);
        return Q(id, t, 'Seuil de rejet', 'Déterminer la région de rejet d\'un test bilatéral sur une moyenne',
          `On teste $H_0 : \\mu = ${mu0}$ (pression artérielle systolique, en mmHg) sur un échantillon de $${ns}$ patients, l'écart type étant supposé connu, $\\sigma = ${ss}$, au risque $5\\,\\%$ en bilatéral. On rejette $H_0$ lorsque $|Z| > 1{,}96$, avec $Z = \\dfrac{\\bar x - \\mu_0}{\\sigma / \\sqrt n}$. À partir de quelle valeur de $\\bar x$, ${up ? 'au-dessus' : 'au-dessous'} de $${mu0}$, rejette-t-on $H_0$ ?`,
          `$${D(ans)}$`, distinct(ans, [rd(mu0 + (up ? 1 : -1) * 1.96 * ss, 4), rd(mu0 + (up ? 1 : -1) * ess, 4), rd(mu0 + (up ? 1 : -1) * 1.96 * ss / ns, 4)]).map((v) => `$${D(v)}$`),
          `La limite de rejet correspond à $Z = ${up ? '' : '-'}1{,}96$ : $\\bar x = \\mu_0 ${up ? '+' : '-'} 1{,}96\\,\\dfrac{\\sigma}{\\sqrt n}$.`,
          `$\\dfrac{\\sigma}{\\sqrt n} = \\dfrac{${ss}}{${Math.sqrt(ns)}} = ${D(ess)}$.`,
          `$\\dfrac{\\sigma}{\\sqrt n} = ${D(ess)}$ et $1{,}96 \\times ${D(ess)} = ${D(hw)}$, donc on rejette $H_0$ dès que $\\bar x ${up ? '>' : '<'} ${mu0} ${up ? '+' : '-'} ${D(hw)} = ${D(ans)}$ mmHg.`, inp(ans), 'Saisir le nombre seul, en mmHg.');
      }
      if (t <= 2 || Math.random() < 0.5) {
        return Q(id, t, 'Statistique de test', 'Calculer la statistique d\'un test de comparaison d\'une moyenne à une norme',
          `Sur $${n}$ patients, la pression artérielle systolique moyenne vaut $\\bar x = ${D(xb)}$ mmHg. On teste $H_0 : \\mu = ${mu0}$, l'écart type étant supposé connu, $\\sigma = ${s}$. Calculer $Z = \\dfrac{\\bar x - \\mu_0}{\\sigma / \\sqrt n}$.`,
          `$${D(z)}$`, [`$${D(-z)}$`, `$${D((xb - mu0) / s, 3)}$`, `$${D((xb - mu0) / (s / n), 3)}$`],
          'Calculer d\'abord l\'erreur standard de la moyenne $\\sigma / \\sqrt n$, puis diviser l\'écart $\\bar x - \\mu_0$ par cette erreur standard.',
          `$\\dfrac{\\sigma}{\\sqrt n} = \\dfrac{${s}}{\\sqrt{${n}}} = \\dfrac{${s}}{${Math.sqrt(n)}} = ${D(se, 4)}$.`,
          `$\\dfrac{\\sigma}{\\sqrt n} = ${D(se, 4)}$ et $\\bar x - \\mu_0 = ${D(xb)} - ${mu0} = ${D(rd(xb - mu0))}$, donc $Z = \\dfrac{${D(rd(xb - mu0))}}{${D(se, 4)}} = ${D(z)}$.`, inp(z));
      }
      const rej = Math.abs(z) > 1.96;
      return Q(id, t, 'Conclusion d\'un test', 'Conclure un test bilatéral au risque $5\\,\\%$',
        `Pour un test bilatéral de $H_0 : \\mu = ${mu0}$ au risque $\\alpha = 5\\,\\%$, la statistique observée vaut $Z = ${D(z)}$, $Z$ suivant la loi normale centrée réduite sous $H_0$. Quelle est la conclusion ?`,
        rej ? 'On rejette $H_0$' : 'On ne rejette pas $H_0$',
        [rej ? 'On ne rejette pas $H_0$' : 'On rejette $H_0$', 'On accepte $H_1$ avec une probabilité de $95\\,\\%$', '$H_0$ est vraie avec une probabilité de $95\\,\\%$'],
        'Au risque $5\\,\\%$ en bilatéral, on compare $|Z|$ à $1{,}96$.',
        `$|Z| = ${D(Math.abs(z))}$ ${rej ? '>' : '<'} $1{,}96$.`,
        `$|Z| = ${D(Math.abs(z))}$ ${rej ? 'dépasse' : 'ne dépasse pas'} $1{,}96$ : ${rej ? 'on rejette $H_0$ au risque $5\\,\\%$ (différence significative)' : 'on ne rejette pas $H_0$ ; cela ne prouve pas que $H_0$ est vraie'}.`, null);
    }
});
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
const THEMES = {};
const LYC_EXCLUDE = {};
const LYC_ONLY = {};
function lyceeDraw(chapterId, t, lycee) {
    const L = window.MathsLyceeGenerators, theme = L && THEMES[chapterId];
    const saved = {};
    if (theme) Object.keys(theme).forEach((k) => { saved[k] = L[k]; L[k] = theme[k]; });
    try {
      for (let essai = 0; essai < 30; essai++) {
        const src = pick(lycee);
        const srcTier = t >= 3 && Math.random() < 0.5 ? Math.min(4, t + 1) : t;
        let q = null;
        try {
          q = window.MathsAdvancedGenerators.generate(src, srcTier);
        } catch (e) {
          q = null;
        }
        if (!q || !q.statement) continue;
        const txt = `${q.title || ''} ${q.statement}`;
        const ex = LYC_EXCLUDE[chapterId], only = (LYC_ONLY[chapterId] || {})[src];
        if ((ex && ex.test(txt)) || (only && !only.test(txt))) continue;
        return q;
      }
      return null;
    } finally {
      if (theme) Object.keys(saved).forEach((k) => { L[k] = saved[k]; });
    }
  }
const SOURCES = {
'pass-07': []
};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.4, 4: 0.55 };
const api = {
    SANTE_SOURCES: Object.assign({}, window.MathsGenerators.SANTE_SOURCES, SOURCES),
    SANTE_DEDICATED: Object.assign({}, window.MathsGenerators.SANTE_DEDICATED, DEDICATED),
    _santeGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
      const lycee = (SOURCES[chapterId] || []).filter(() => window.MathsAdvancedGenerators);
      const ded = DEDICATED[chapterId];
      let useDed = ded && (!lycee.length || Math.random() < 0.67);
      let q = null;
      try {
        if (useDed) q = ded(t, chapterId);
        else if (lycee.length) {
          q = lyceeDraw(chapterId, t, lycee);
          if (!q && ded) { useDed = true; q = ded(t, chapterId); }
        }
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${useDed ? 'ded' : 'lyc'}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._santeGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["pass-07"] = "ea282b";
