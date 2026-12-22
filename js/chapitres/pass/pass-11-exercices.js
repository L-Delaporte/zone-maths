// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSanteB.js, js/complementsSanteC.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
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
DEDICATED['pass-11'] = function (t, id) {
    const k = t === 1 ? pick([0, 1, 6, 7]) : t === 2 ? R(0, 3) : R(2, 5);
    if (k === 6) {
      let ys, ybm, essai = 0;
      const x0 = pick([1, 2, 5, 10]), dx = pick([1, 2, 5]);
      const xs = [0, 1, 2, 3, 4].map((i) => x0 + i * dx);
      const base = R(65, 85);
      do {
        ys = xs.map((_, i) => base + 30 - 6 * i + R(-4, 4));
        ybm = ys.reduce((s2, y) => s2 + y, 0) / 5; essai++;
      } while (!Number.isInteger(ybm) && essai < 300);
      if (!Number.isInteger(ybm)) { ys[4] -= ys.reduce((s2, y) => s2 + y, 0) % 5; ybm = ys.reduce((s2, y) => s2 + y, 0) / 5; }
      const xbm = x0 + 2 * dx;
      const sy = ys.reduce((s2, y) => s2 + y, 0);
      return Q(id, t, 'Point moyen', 'Calculer les coordonnées du point moyen d\'un nuage',
        `On mesure la fréquence cardiaque $y$ (en battements par minute) d'un patient $x$ minutes après un effort : $$\\begin{array}{c|ccccc} x & ${xs.join(' & ')} \\\\ \\hline y & ${ys.join(' & ')} \\end{array}$$ Le point moyen du nuage est $G(\\bar x ; \\bar y)$, avec $\\bar x = ${xbm}$. Calculer $\\bar y$.`,
        `$${ybm}$`, distinct(ybm, [ys[2], rd((Math.min(...ys) + Math.max(...ys)) / 2, 1), rd(sy / 4, 2), xbm]).slice(0, 3).map((v) => `$${D(v)}$`),
        'Le point moyen a pour coordonnées la moyenne des abscisses et la moyenne des ordonnées.',
        `Somme des ordonnées : $${ys.join(' + ')} = ${sy}$.`,
        `$\\bar y = \\dfrac{${sy}}{5} = ${ybm}$, donc $G(${xbm} ; ${ybm})$. La droite de régression passe par ce point.`, String(ybm));
    }
    if (k === 7) {
      const [ctx, a, b, xs0, ux, uy] = pick([
        ['la pression artérielle systolique $y$ (en mmHg) en fonction de l\'âge $x$ (en années)', pick([0.4, 0.5, 0.6, 0.8]), pick([95, 100, 105, 110]), [30, 35, 40, 45, 50, 55, 60, 65, 70], 'ans', 'mmHg'],
        ((am) => ['la masse $y$ (en kg) en fonction de la taille $x$ (en cm)', am, rd(70 - 170 * am), [155, 160, 165, 175, 180, 185], 'cm', 'kg'])(pick([0.6, 0.8, 0.9, 1])),
        ['la baisse de glycémie $y$ (en mg/dL) en fonction de la dose $x$ (en mg)', pick([0.15, 0.2, 0.25, 1.2]), pick([2, 3, 4, 5]), [10, 20, 30, 40, 50], 'mg', 'mg/dL']]);
      const x1 = pick(xs0);
      const ans = rd(a * x1 + b, 4);
      return Q(id, t, 'Prédiction', 'Utiliser une droite de régression pour estimer une valeur',
        `Sur un échantillon de patients, la droite de régression de ${ctx} a pour équation $y = ${D(a)}\\,x ${b < 0 ? '-' : '+'} ${Math.abs(b)}$. Quelle valeur de $y$ cette droite prédit-elle pour $x = ${x1}$ ${ux} ?`,
        `$${D(ans)}$`, distinct(ans, [rd(a * x1, 4), rd(a + b * x1, 4), rd((x1 - b) / a, 2), rd(a * x1 - b, 4)]).slice(0, 3).map((v) => `$${D(v)}$`),
        'Il suffit de remplacer $x$ par la valeur donnée dans l\'équation de la droite.',
        `$y = ${D(a)} \\times ${x1} ${b < 0 ? '-' : '+'} ${Math.abs(b)}$, avec $${D(a)} \\times ${x1} = ${D(rd(a * x1, 4))}$.`,
        `$y = ${D(a)} \\times ${x1} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${D(ans)}$ ${uy}. Ce n'est qu'une estimation : les patients se répartissent autour de la droite.`, inp(ans), `Saisir le nombre seul, en ${uy}.`);
    }
    if (k === 0 || k === 1) {
      const [vx, a] = pick([[2, 1.5], [4, 0.5], [5, 2], [2, -1.5], [4, 3], [10, 0.4], [5, -1.2], [8, 0.25], [4, -0.75], [6, 1.5], [3, 2.5], [12, -0.5], [9, 0.8], [16, 1.25]]);
      const cov = rd(a * vx), xb = R(2, 20), yb = R(10, 90);
      const b = rd(yb - a * xb);
      if (k === 0) {
        return Q(id, t, 'Pente de la droite de régression', 'Calculer la pente de la droite des moindres carrés',
          `Pour une série $(x_i ; y_i)$, on a $\\mathrm{cov}(x, y) = ${D(cov)}$ et $s_x^2 = ${vx}$ (variance de $x$). Quelle est la pente $a$ de la droite de régression de $y$ en $x$ ?`,
          `$${D(a)}$`, [`$${D(rd(vx / cov))}$`, `$${D(rd(cov * vx))}$`, `$${D(rd(cov / Math.sqrt(vx), 3))}$`].filter((x) => x !== `$${D(a)}$`),
          'La pente des moindres carrés est un quotient : covariance et variance de la variable explicative.',
          '$a = \\dfrac{\\mathrm{cov}(x, y)}{s_x^2}$.',
          `$a = \\dfrac{${D(cov)}}{${vx}} = ${D(a)}$.`, inp(a));
      }
      return Q(id, t, 'Ordonnée à l\'origine', 'Utiliser le point moyen pour déterminer la droite de régression',
        `La droite de régression de $y$ en $x$ a pour pente $a = ${D(a)}$, et le point moyen du nuage est $G(${xb} ; ${yb})$. Calculer l'ordonnée à l'origine $b$ de cette droite.`,
        `$${D(b)}$`, [`$${D(rd(yb + a * xb))}$`, `$${D(rd(xb - a * yb))}$`, `$${D(rd(yb / a))}$`],
        'La droite des moindres carrés passe toujours par le point moyen.',
        `Écrire $${yb} = ${D(a)} \\times ${xb} + b$.`,
        `$b = \\bar y - a\\bar x = ${yb} - ${a < 0 ? '(' + D(a) + ')' : D(a)} \\times ${xb} = ${D(b)}$.`, inp(b));
    }
    if (k === 2) {
      const [vx, vy, sx, sy, r] = pick([
        ['l\'âge $x$ (en années)', 'la pression artérielle systolique $y$ (en mmHg)', 10, 12, 0.6],
        ['l\'âge $x$ (en années)', 'la pression artérielle systolique $y$ (en mmHg)', 12, 15, 0.75],
        ['l\'âge $x$ (en années)', 'la pression artérielle systolique $y$ (en mmHg)', 8, 16, 0.5],
        ['la durée hebdomadaire d\'activité physique $x$ (en heures)', 'la fréquence cardiaque au repos $y$ (en battements par minute)', 2, 8, -0.6],
        ['la durée hebdomadaire d\'activité physique $x$ (en heures)', 'la fréquence cardiaque au repos $y$ (en battements par minute)', 3, 10, -0.85],
        ['la durée hebdomadaire d\'activité physique $x$ (en heures)', 'la fréquence cardiaque au repos $y$ (en battements par minute)', 2.5, 6, -0.5],
        ['l\'indice de masse corporelle $x$ (en kg/m²)', 'la glycémie à jeun $y$ (en mg/dL)', 4, 12, 0.45],
        ['l\'indice de masse corporelle $x$ (en kg/m²)', 'la glycémie à jeun $y$ (en mg/dL)', 5, 15, 0.8],
        ['l\'indice de masse corporelle $x$ (en kg/m²)', 'la glycémie à jeun $y$ (en mg/dL)', 3, 10, 0.7]]);
      const cov = rd(r * sx * sy);
      return Q(id, t, 'Coefficient de corrélation', 'Calculer un coefficient de corrélation linéaire',
        `Sur un échantillon de patients, ${vx} et ${vy} ont pour écarts types $s_x = ${D(sx)}$ et $s_y = ${D(sy)}$, et $\\mathrm{cov}(x, y) = ${D(cov)}$. Calculer le coefficient de corrélation linéaire $r$.`,
        `$${D(r)}$`, [`$${D(-r)}$`, `$${D(rd(cov / (sx * sx), 3))}$`, `$${D(rd(r * r, 4))}$`],
        '$r$ est la covariance divisée par le produit des écarts types.',
        `$r = \\dfrac{\\mathrm{cov}(x, y)}{s_x s_y}$, ici $s_x s_y = ${D(rd(sx * sy))}$.`,
        `$r = \\dfrac{${D(cov)}}{${D(rd(sx * sy))}} = ${D(r)}$ : liaison linéaire ${r > 0 ? 'positive' : 'négative'} ${Math.abs(r) >= 0.8 ? 'forte' : 'modérée'}.`, inp(r));
    }
    if (k === 3) {
      const r = pick([0.9, -0.8, 0.7, 0.6, -0.5, 0.95, -0.3]);
      const r2 = rd(r * r * 100, 2);
      return Q(id, t, 'Coefficient de détermination', 'Interpréter le coefficient de détermination',
        `Le coefficient de corrélation entre la dose d'un traitement et la baisse de la glycémie vaut $r = ${D(r)}$. Quel pourcentage de la variance de la baisse de glycémie est expliqué par la régression linéaire sur la dose ?`,
        `$${D(r2)}\\,\\%$`, [`$${D(Math.abs(r) * 100)}\\,\\%$`, `$${D(100 - r2)}\\,\\%$`, `$${D(rd(Math.sqrt(Math.abs(r)) * 100, 1))}\\,\\%$`],
        'La part de variance expliquée est le coefficient de détermination.',
        'Le coefficient de détermination vaut $r^2$.',
        `$r^2 = (${D(r)})^2 = ${D(rd(r * r, 4))}$, soit **$${D(r2)}\\,\\%$** de la variance expliquée.`, inp(r2), 'Saisir le pourcentage sans le symbole %.');
    }
    if (k === 4) {
      const a = pick([-3, -2, 2, 3, 4]), yb = R(12, 30), s = R(0, 1);
      const e = [1, -2, 2, -2, 1].map((v) => v * s);
      const ys = [1, 2, 3, 4, 5].map((x, i) => yb + a * (x - 3) + e[i]);
      const askB = Math.random() < 0.5;
      const b = yb - 3 * a;
      const sxy = [1, 2, 3, 4, 5].reduce((acc, x, i) => acc + (x - 3) * (ys[i] - yb), 0);
      return Q(id, t, askB ? 'Droite des moindres carrés' : 'Pente à partir des données', 'Déterminer une droite de régression à partir des données',
        `On relève la masse $y$ (en g) d'une culture au jour $x$ : $\\begin{array}{c|ccccc} x & 1 & 2 & 3 & 4 & 5 \\\\ \\hline y & ${ys.join(' & ')} \\end{array}$. Déterminer ${askB ? 'l\'ordonnée à l\'origine $b$' : 'la pente $a$'} de la droite des moindres carrés $y = ax + b$.`,
        askB ? `$${b}$` : `$${a}$`, askB ? [`$${yb}$`, `$${yb + 3 * a}$`, `$${ys[0]}$`] : [`$${D(sxy / 5)}$`, `$${ys[4] - ys[3]}$`, `$${-a}$`],
        'Calculer d\'abord les moyennes $\\bar x$ et $\\bar y$.',
        '$a = \\dfrac{\\sum (x_i - \\bar x)(y_i - \\bar y)}{\\sum (x_i - \\bar x)^2}$, puis $b = \\bar y - a\\bar x$.',
        `$\\bar x = 3$, $\\bar y = ${yb}$, $\\sum (x_i - \\bar x)(y_i - \\bar y) = ${sxy}$, $\\sum (x_i - \\bar x)^2 = 10$, donc $a = ${a}$ et $b = ${yb} - ${a < 0 ? '(' + a + ')' : a} \\times 3 = ${b}$.`, String(askB ? b : a));
    }
    const ctx = pick([
      ['le nombre de cigognes et le nombre de naissances dans plusieurs communes', 'la taille des communes (facteur de confusion)'],
      ['la consommation de glaces et le nombre de noyades selon les mois', 'la température (facteur de confusion)'],
      ['le nombre de médecins et le nombre de décès dans plusieurs villes', 'la population des villes (facteur de confusion)'],
      ['la pointure et le score en lecture chez des enfants de 6 à 11 ans', 'l\'âge des enfants (facteur de confusion)']
    ]);
    const r = pick([0.82, 0.88, 0.91, 0.76]);
    return Q(id, t, 'Corrélation et causalité', 'Ne pas confondre corrélation et causalité',
      `Une étude trouve un coefficient de corrélation $r = ${D(r)}$ entre ${ctx[0]}. Quelle conclusion est correcte ?`,
      `La liaison linéaire est forte, mais elle peut s'expliquer par ${ctx[1]} : on ne peut pas conclure à une causalité.`,
      ['La première variable cause la seconde, puisque $r$ est proche de 1.',
        `$${D(r * 100)}\\,\\%$ des individus vérifient la relation.`,
        'La corrélation est faible, car $r$ est inférieur à 1.'],
      'Une corrélation mesure une liaison statistique, pas un mécanisme.',
      'Cherchez une troisième variable qui pourrait agir sur les deux.',
      `$r = ${D(r)}$ traduit une liaison linéaire forte, mais une étude observationnelle ne prouve pas la causalité : ${ctx[1]} peut expliquer la liaison.`, null);
  };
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
'pass-11': []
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
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const arr = (x, d = 0) => G.roundNum(Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7) / 10 ** d, 8);
const nb = (v) => { const x = G.roundNum(v, 8), [e, f] = String(Math.abs(x)).split('.'); return (x < 0 ? '-' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (f ? `{,}${f}` : ''); };
const txt = (x) => String(G.roundNum(x, 8)).replace('.', ',');
const eg = (x, d = 2) => (Math.abs(arr(x, d) - x) < 1e-9 ? '= ' : r`\approx `) + nb(arr(x, d));
const ARR = ['à l\'unité', 'au dixième', 'au centième', 'au millième'];
const s = (n) => (n >= 2 ? 's' : '');
const ex = (title, skill, statement, answer, hint1, hint2, solution, plus) => Object.assign({ type: 'exact', title, skill, statement, answer: typeof answer === 'number' ? txt(answer) : answer, placeholder: 'Un nombre', hint1, hint2, solution }, plus);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const P = (t, v, p) => ({ t, v, p });
const Ct = (dire, juste, faux, p) => { const f = faux.filter((x) => x !== juste), v = !f.length || Math.random() < 0.5; return { t: dire(v ? juste : pick(f)), v, p }; };
const C = (dire, juste, faux, p) => Ct(dire, nb(juste), faux.filter(Number.isFinite).map(nb), p);
const juger = (titre, competence, sujet, faire, indice, indice2, n = 5) => {
    let l, i = 0;
    do l = melange(faire()).slice(0, n); while (++i < 60 && (!l.some((x) => x.v) || l.every((x) => x.v)));
    return G._multiQuestion({ titre, competence, sujet, propositions: l, indice, indice2 });
  };
const travail = (o) => {
    const calc = (err) => o.etapes.reduce((v, e, i) => v.concat(i === err ? e.faux(v) : e.juste(v)), []), fin = (err) => calc(err).pop();
    const ks = o.etapes.map((e, i) => (e.faux ? i : -1)).filter((i) => i >= 0), utiles = ks.filter((i) => txt(fin(i)) !== txt(fin(-1)));
    if (!utiles.length) o.corriger = false;
    const k = pick(o.corriger ? utiles : ks);
    const dits = calc(k), bons = calc(-1), der = bons[bons.length - 1];
    return Object.assign({
      type: 'exact', title: `${o.corriger ? 'Corriger' : 'Trouver'} l'erreur : ${o.sujet}`, skill: 'Repérer et corriger une erreur',
      statement: `${o.intro}\n\n${o.etapes.map((e, i) => `**Ligne ${i + 1}** : ${e.dire(dits, i === k)}`).join('\n\n')}\n\n${o.corriger ? `Une des lignes est fausse. ${o.corriger}` : 'Une des lignes est fausse, et les suivantes utilisent son résultat. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*'}`,
      hint1: o.indice, hint2: o.indice2,
      solution: `La première ligne fausse est la **ligne ${k + 1}**. ${o.etapes[k].pourquoi}\n\n**Calcul corrigé.**\n\n${o.etapes.map((e, i) => `• ${e.dire(bons, false)}`).join('\n\n')}${o.controle ? `\n\n**Contrôle.** ${o.controle}` : ''}`
    }, o.corriger ? { answer: txt(der), placeholder: 'Le résultat juste' } : { answer: String(k + 1), acceptedAnswers: [`ligne ${k + 1}`], placeholder: 'Numéro de la ligne' });
  };
const R1 = (v) => Math.round(v * 10) / 10;
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, t, o = {}) => `<text x="${R1(x)}" y="${R1(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 13}" fill="${o.c || INK}">${t}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = BLEU) => `<circle cx="${R1(x)}" cy="${R1(y)}" r="4" fill="${c}"/>`;
const dec = (v) => String(G.roundNum(v, 6)).replace('.', ',');
const repere = (xm, px, ym, py, nomX, nomY) => {
    const w = 440, h = 270, X = (x) => 50 + x / xm * 370, Y = (y) => 225 - y / ym * 195;
    let b = '';
    for (let i = 0; i <= Math.round(xm / px); i++) b += L(X(i * px), Y(0), X(i * px), Y(ym), { c: SOFT, w: 0.5 }) + T(X(i * px), Y(0) + 17, dec(i * px), { c: SOFT });
    for (let i = 0; i <= Math.round(ym / py); i++) b += L(X(0), Y(i * py), X(xm), Y(i * py), { c: SOFT, w: 0.5 }) + T(X(0) - 6, Y(i * py) + 4.5, dec(i * py), { a: 'end', c: SOFT });
    b += L(X(0), Y(0), X(xm), Y(0)) + L(X(0), Y(0), X(0), Y(ym)) + T(X(xm), Y(0) + 36, nomX, { a: 'end' }) + T(X(0) - 40, 16, nomY, { a: 'start' });
    return { X, Y, b, w, h };
  };
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const tableau = (a, la, b, lb) => `| ${la} | ${a.map((x) => `$${x}$`).join(' | ')} |\n|${' --- |'.repeat(a.length + 1)}\n| ${lb} | ${b.map((x) => `$${x}$`).join(' | ')} |`;
const cinq = (dep, pas) => { let x = dep + pas * rnd(0, 2); return [0, 1, 2, 3, 4].map((i) => (x += i ? pas * rnd(1, 3) : 0)); };
const manquant = () => {
    const n = pick([4, 5]), x = Array.from({ length: n }, () => rnd(12, 40)), S = x.reduce((a, b) => a + b, 0), t = x[n - 1], g = S / n; if (arr(g, 2) !== g) return manquant();
    const [nom, u] = pick([['baisse de pression', 'mmHg'], ['score de vigilance', 'points'], ['dose', 'mg'], ['concentration', 'mg/L']]), v = nom === 'dose' ? 'x' : 'y';
    return ex('Valeur perdue et point moyen', 'Exploiter le point moyen', `Dans un nuage de $${n}$ points, une valeur de $${v}$ (${nom}, en ${u}) a été effacée. Les autres sont $${x.slice(0, n - 1).join('$ ; $')}$. ${v === 'x' ? 'L\'abscisse' : 'L\'ordonnée'} du point moyen est $\\bar{${v}} = ${nb(g)}$.\n\n**Quelle est la valeur effacée ?**`, t,
      'La moyenne permet de retrouver la somme de toutes les valeurs.', `Somme totale $= ${n} \\times \\bar{${v}}$ ; retranche ensuite les valeurs connues.`,
      `Somme des $${n}$ valeurs : $${n} \\times ${nb(g)} = ${S}$.\n\nSomme des valeurs connues : $${x.slice(0, n - 1).join(' + ')} = ${S - t}$.\n\nValeur effacée : $${S} - ${S - t} = ${t}$ ${u}.\n\nContrôle : la moyenne des $${n}$ valeurs redonne bien $${nb(g)}$.`);
  };
const rSigne = () => {
    const m = pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), a = pick([-3, -2, -1.5, -0.8, -0.4, 0.4, 0.6, 1.2, 2, 3]), b = rnd(40, 160), v = a < 0 ? -m : m, p = arr(100 * m * m);
    return ex('Retrouver r à partir de la droite', 'Relier r, r² et la pente', `Une droite de régression a pour équation $y = ${nb(a)}x + ${b}$. Elle explique $${p}$ % de la variance de $y$.\n\n**Quel est le coefficient de corrélation $r$ ?**`, v,
      'La part de variance expliquée donne $r^{2}$, qui a deux racines carrées possibles.', 'Le signe de $r$ est celui de la pente de la droite.',
      `$r^{2} = ${nb(p / 100)}$, donc $r = ${nb(m)}$ ou $r = ${nb(-m)}$.\n\nLa pente $${nb(a)}$ est ${a < 0 ? 'négative : $y$ diminue quand $x$ augmente' : 'positive : $y$ augmente avec $x$'}. Donc $r = ${nb(v)}$.\n\nLa valeur de la pente n'intervient pas, seulement son signe.`);
  };
const residu = () => {
    const [x, ux, y, uy, a, b, X] = pick([['âge', 'ans', 'pression systolique', 'mmHg', 0.5, 100, [30, 40, 50, 60, 70]], ['dose', 'mg', 'baisse de pression', 'mmHg', 2.5, 4, [2, 4, 6, 8]], ['durée de sommeil', 'h', 'score de vigilance', 'points', 6, 20, [5, 6, 7, 8]], ['taille', 'cm', 'masse', 'kg', 0.8, -66, [160, 165, 170, 175, 180]]]), x0 = pick(X), h = a * x0 + b, e = pick([-9, -7, -6, -5, -4, -3, 3, 4, 5, 6, 7, 8]), o = arr(h + e, 3);
    return ex('Résidu d\'une observation', 'Comparer une mesure à la droite', `La droite de régression de $y$ (${y}, en ${uy}) en $x$ (${x}, en ${ux}) a pour équation $y = ${nb(a)}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}$. Pour un patient, on a mesuré $x = ${x0}$ et $y = ${nb(o)}$.\n\n**Calcule le résidu : valeur observée moins valeur prédite.**`, e,
      'Commence par la valeur que la droite prédit pour ce patient.', 'Résidu $= y - \\hat{y}$ : il est positif si le point est au-dessus de la droite.',
      `Valeur prédite : $\\hat{y} = ${nb(a)} \\times ${x0} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${nb(h)}$ ${uy}.\n\nRésidu : $${nb(o)} - ${nb(h)} = ${nb(e)}$ ${uy}.\n\nLe point est ${e > 0 ? 'au-dessus' : 'au-dessous'} de la droite : la prédiction est une moyenne, pas une certitude.`);
  };
const jeu = () => { let x, y, mx, my, c, vx, vy; const n = 5; do { const p = pick([1, 2, 5, 10]); x = [1, 2, 3, 4, 5].map((i) => i * p); const a = pick([-3, -2, 2, 3, 4]), d = rnd(12, 40); y = [1, 2, 3, 4, 5].map((i) => d + a * i + rnd(-3, 3)); mx = 3 * p; my = y.reduce((s, z) => s + z, 0) / n; c = x.reduce((s, z, i) => s + (z - mx) * (y[i] - my), 0) / n; vx = 2 * p * p; vy = y.reduce((s, z) => s + (z - my) ** 2, 0) / n; } while (!Number.isInteger(my) || Math.min(...y) < 2 || !c || new Set(y).size < 4); return { x, y, mx, my, c, vx, vy, n }; };
const covEcarts = () => {
    const { x, y, mx, my, c, n } = jeu(), e = x.map((z) => z - mx), f = y.map((z) => z - my), p = (z) => (z < 0 ? `(${z})` : z);
    return ex('Covariance à partir des écarts', 'Calculer une covariance', `Pour $5$ patients, on a déjà calculé les écarts à la moyenne.\n\n${tableau(e, '$x_i - \\bar{x}$', f, '$y_i - \\bar{y}$')}\n\n**Quelle est la covariance de $x$ et $y$ ?** (diviseur $n$)`, arr(c, 4),
      'Multiplie les deux écarts de chaque patient.', 'La covariance est la moyenne de ces produits.',
      `Produits : $${e.map((z, i) => z * f[i] || 0).join('$ ; $')}$.\n\nLeur somme est $${nb(c * n)}$, donc $\\text{cov}(x, y) = \\dfrac{${nb(c * n)}}{5} = ${nb(arr(c, 4))}$.\n\nElle est ${c > 0 ? 'positive : dans l\'ensemble, les deux grandeurs varient dans le même sens' : 'négative : dans l\'ensemble, les deux grandeurs varient en sens contraire'}.`.replace(/\$-0\$/g, '$0$'));
  };
const resume = () => { let sx, sy, r, a, mx, my, b, c; do { sx = pick([2, 4, 5, 8, 10, 12]); sy = pick([5, 8, 10, 12, 15, 16, 20]); r = pick([-0.8, -0.6, -0.5, -0.4, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]); c = r * sx * sy; a = c / (sx * sx); mx = rnd(6, 12) * 5; my = rnd(20, 32) * 5; b = my - a * mx; } while (arr(a, 2) !== G.roundNum(a, 8) || arr(b, 2) !== G.roundNum(b, 8) || arr(c, 2) !== G.roundNum(c, 8) || Math.abs(a) === 1 || sx === sy || !b); return { sx, sy, r: r, a: arr(a, 4), mx, my, b: arr(b, 4), c: arr(c, 4) }; };
const droite = (a, b) => `y = ${nb(a)}x ${b < 0 ? '-' : '+'} ${nb(Math.abs(b))}`;
const jugerResumeR = () => {
    let R; do R = resume(); while (R.r < 0 || R.sx < 8 || R.a > 1.2 || R.my < 115 || R.my > 145);
    const { sx, sy, r, a, mx, my, b, c } = R, n = pick([40, 60, 80, 120]), x0 = mx + pick([-1, 1]) * sx, h = arr(a * x0 + b, 4);
    return juger('Résultats résumés : juger des affirmations', 'Calculer à partir d\'un résumé', `Chez $${n}$ adultes, on étudie l'âge $x$ (en années) et la pression systolique $y$ (en mmHg). Résumé : $\\bar{x} = ${mx}$, $\\bar{y} = ${my}$, $s_x = ${sx}$, $s_y = ${sy}$, $\\text{cov}(x, y) = ${nb(c)}$.`,
      () => [
        C((y) => `Le coefficient de corrélation est $r = ${y}$.`, r, [arr(c / (sx * sx), 3), arr(r * r, 3)], `$\\dfrac{${nb(c)}}{${sx} \\times ${sy}} = ${nb(r)}$.`),
        C((y) => `La pente de la droite de régression de $y$ en $x$ est $${y}$ mmHg par an.`, a, [r, arr(c / (sy * sy), 3)], `$\\dfrac{\\text{cov}(x, y)}{s_x^{2}} = \\dfrac{${nb(c)}}{${sx * sx}} = ${nb(a)}$.`),
        C((y) => `La droite explique $${y}$ % de la variance de la pression.`, arr(100 * r * r, 2), [arr(100 * Math.abs(r), 2)], `$r^{2} = ${nb(arr(r * r, 4))}$.`),
        C((y) => `Pour un âge de $${x0}$ ans, la droite prédit $${y}$ mmHg.`, h, [arr(2 * my - h, 4), arr(a * x0, 4)], `$${my} ${a * (x0 - mx) < 0 ? '-' : '+'} ${nb(arr(Math.abs(a * (x0 - mx)), 4))} = ${nb(h)}$, car la droite passe par $(${mx} ; ${my})$.`),
        P('La droite passe forcément par au moins un des patients.', false, 'Elle passe par le point moyen, qui n\'est en général celui d\'aucun patient.'),
        P(`Un patient de $${mx}$ ans a forcément une pression de $${my}$ mmHg.`, false, 'C\'est une valeur moyenne attendue ; chaque patient peut s\'en écarter.'),
        P('Si l\'âge était donné en mois, $r$ ne changerait pas.', true, 'Le coefficient de corrélation n\'a pas d\'unité.')
      ], 'Calcule $r$, puis la pente ; ne confonds pas leurs diviseurs.', '$r = \\dfrac{\\text{cov}(x, y)}{s_x\\,s_y}$, $a = \\dfrac{\\text{cov}(x, y)}{s_x^{2}}$, et la droite passe par $G(\\bar{x} ; \\bar{y})$.');
  };
const penteR = () => {
    const { sx, sy, r, a, mx, my, b } = resume(), q = rnd(0, 2);
    if (q === 0) return ex('Du coefficient de corrélation à la pente', 'Relier r et la pente', `Pour une étude, on donne $r = ${nb(r)}$, $s_x = ${sx}$ et $s_y = ${sy}$.\n\n**Quelle est la pente de la droite de régression de $y$ en $x$ ?**`, a, 'La pente dépend de $r$, mais aussi de la dispersion des deux séries.', '$a = r\\,\\dfrac{s_y}{s_x}$.', `$a = ${nb(r)} \\times \\dfrac{${sy}}{${sx}} = ${nb(a)}$.\n\nContrôle : la pente a le même signe que $r$.\n\nCette formule vient de $a = \\dfrac{\\text{cov}(x, y)}{s_x^{2}}$ et $\\text{cov}(x, y) = r\\,s_x\\,s_y$.`);
    if (q === 1) return ex('De la pente au coefficient de corrélation', 'Relier r et la pente', `La droite de régression de $y$ en $x$ a pour pente $${nb(a)}$. On donne $s_x = ${sx}$ et $s_y = ${sy}$.\n\n**Quel est le coefficient de corrélation $r$ ?**`, r, 'La pente a une unité, $r$ n\'en a pas : il faut utiliser les écarts types.', '$a = r\\,\\dfrac{s_y}{s_x}$, donc $r = a\\,\\dfrac{s_x}{s_y}$.', `$r = ${nb(a)} \\times \\dfrac{${sx}}{${sy}} = ${nb(r)}$.\n\nContrôle : $r$ est bien compris entre $-1$ et $1$, et a le signe de la pente.`);
    return ex('Équation de la droite à partir de r', 'Déterminer une droite de régression', `On donne $r = ${nb(r)}$, $\\bar{x} = ${mx}$, $\\bar{y} = ${my}$, $s_x = ${sx}$ et $s_y = ${sy}$. La droite de régression de $y$ en $x$ est $y = ax + b$.\n\n**Donne le couple $(a ; b)$.**`, `(${txt(a)} ; ${txt(b)})`, 'Calcule d\'abord la pente à l\'aide de $r$ et des écarts types.', '$a = r\\,\\dfrac{s_y}{s_x}$ ; la droite passe par $(\\bar{x} ; \\bar{y})$, donc $b = \\bar{y} - a\\bar{x}$.', `$a = ${nb(r)} \\times \\dfrac{${sy}}{${sx}} = ${nb(a)}$.\n\n$b = ${my} - ${a < 0 ? `(${nb(a)})` : nb(a)} \\times ${mx} = ${nb(b)}$.\n\nLa droite est $${droite(a, b)}$. Contrôle : pour $x = ${mx}$, elle donne bien $${my}$.`, { placeholder: '(a ; b)' });
  };
const nuage = () => { let x, y, a, b, r; do { a = pick([-2, -1.5, -1, 1, 1.5, 2]); b = a > 0 ? pick([4, 6, 8]) : pick([20, 22, 24]); const e = melange([[1, -2, 1, 0, 0, 0], [0, 1, -2, 1, 0, 0], [2, -3, 0, 1, 0, 0], [1, -1, -1, 1, 0, 0], [0, 0, 1, -1, -1, 1], [1, 0, -2, 0, 1, 0]])[0], k = pick([1, 1.5]); x = [1, 2, 3, 4, 5, 6]; const sum = (f) => x.reduce((s, z, i) => s + f(z, i), 0); y = x.map((z, i) => a * z + b + k * e[i]); const c = sum((z, i) => (z - 3.5) * k * e[i]); if (Math.abs(c) > 1e-9 || Math.abs(sum((z, i) => e[i])) > 1e-9) { r = NaN; continue; } const my = a * 3.5 + b; r = sum((z, i) => (z - 3.5) * (y[i] - my)) / Math.sqrt(17.5 * sum((z, i) => (y[i] - my) ** 2)); } while (!(Math.abs(r) < 0.995) || Math.min(...y) < 1); return { x, y, a, b, r }; };
const figNuage = ({ x, y, a, b }) => { const g = repere(7, 1, 28, 4, 'x', 'y'); return svg(g.w, g.h, `Nuage de six points : ${x.map((z, i) => `(${z} ; ${dec(y[i])})`).join(', ')}, et sa droite de régression, qui coupe l'axe vertical en ${dec(b)} et passe par le point (6 ; ${dec(6 * a + b)}).`, g.b + L(g.X(0), g.Y(b), g.X(7), g.Y(7 * a + b), { c: ROUGE, w: 2 }) + x.map((z, i) => dot(g.X(z), g.Y(y[i]))).join('')); };
const lireDroite = () => {
    const o = nuage(), { a, b } = o; if (b % 4) return lireDroite();
    return ex('Équation lue sur un nuage', 'Lire une droite de régression', `La droite rouge est la droite de régression de $y$ en $x$. Elle passe par le point $(4 ; ${nb(4 * a + b)})$.${figNuage(o)}**Son équation est $y = ax + b$. Donne le couple $(a ; b)$.**`, `(${txt(a)} ; ${txt(b)})`,
      'Lis d\'abord l\'endroit où la droite coupe l\'axe vertical.', 'La pente est le quotient de la variation de $y$ par la variation de $x$ entre deux points de la droite, pas du nuage.',
      `La droite coupe l'axe vertical en $${nb(b)}$ : $b = ${nb(b)}$.\n\nPente : $\\dfrac{${nb(4 * a + b)} - ${nb(b)}}{4 - 0} = ${nb(a)}$.\n\nÉquation : $y = ${Math.abs(a) === 1 ? (a < 0 ? '-' : '') : nb(a)}x + ${nb(b)}$.\n\nLes points du nuage ne sont pas tous sur la droite : elle passe au plus près de l'ensemble.`, { placeholder: '(a ; b)' });
  };
const jugerNuage = () => {
    const o = nuage(), { x, y, a, b, r } = o, i = rnd(0, 5), e = arr(y[i] - a * x[i] - b, 3); if (!e) return jugerNuage();
    return juger('Lire un nuage : juger des affirmations', 'Interpréter un nuage et sa droite', `La figure montre un nuage de six points et la droite de régression de $y$ en $x$, d'équation $y = ${Math.abs(a) === 1 ? (a < 0 ? '-' : '') : nb(a)}x + ${nb(b)}$.${figNuage(o)}`,
      () => [
        P(`Le coefficient de corrélation est ${a > 0 ? 'positif' : 'négatif'}.`, true, `La droite ${a > 0 ? 'monte' : 'descend'} : $r$ a le signe de la pente.`),
        P(`Le coefficient de corrélation vaut $${nb(a)}$, comme la pente.`, false, `La pente et $r$ sont deux nombres différents : seul leur signe est le même. Ici, $r ${eg(r, 2)}$.`),
        C((z) => `L'ordonnée du point moyen est $${z}$.`, arr(3.5 * a + b, 3), [arr(3 * a + b, 3), b], `$\\bar{x} = 3{,}5$ et la droite passe par le point moyen : $\\bar{y} = ${nb(arr(3.5 * a + b, 3))}$.`),
        P(`Le point d'abscisse $${x[i]}$ est ${e > 0 ? 'au-dessus' : 'au-dessous'} de la droite : son résidu est ${e > 0 ? 'positif' : 'négatif'}.`, true, `Résidu : $${nb(y[i])} - ${nb(arr(a * x[i] + b, 3))} = ${nb(e)}$.`),
        P('$r$ est exactement égal à $1$ ou à $-1$.', false, 'Il faudrait que tous les points soient alignés.'),
        P(`La droite permet de prédire $y$ avec confiance pour $x = ${pick([20, 30, 40])}$.`, false, 'Cette valeur est très loin des abscisses observées, qui vont de $1$ à $6$.'),
        P('La somme des six résidus est nulle.', true, 'C\'est une propriété de la droite des moindres carrés, qui passe par le point moyen.')
      ], 'Regarde le sens de la droite et la position des points.', '$r$ a le signe de la pente ; un résidu est positif au-dessus de la droite.');
  };
const jugerTransfoR = () => {
    const { r, a, sx, sy } = resume(), k = pick([10, 100, 1000]);
    return juger('Transformer les données : juger des affirmations', 'Distinguer r et la pente', `Dans une étude, $r = ${nb(r)}$ et la droite de régression de $y$ en $x$ a pour pente $a = ${nb(a)}$. On transforme les données, sans rien changer d'autre.`,
      () => [
        C((z) => `Si l'on multiplie toutes les valeurs de $x$ par $${k}$, la pente devient $${z}$.`, arr(a / k, 7), [arr(a * k, 4), a], `La pente est un quotient « $y$ sur $x$ » : elle est divisée par $${k}$.`),
        C((z) => `Si l'on multiplie toutes les valeurs de $x$ par $${k}$, $r$ devient $${z}$.`, r, [arr(r / k, 7)], '$r$ ne dépend pas des unités.'),
        C((z) => `Si l'on ajoute $5$ à toutes les valeurs de $y$, la pente devient $${z}$.`, a, [arr(a + 5, 4)], 'Tout le nuage monte de $5$ : seule l\'ordonnée à l\'origine change.'),
        C((z) => `Si l'on échange les rôles de $x$ et de $y$, $r$ devient $${z}$.`, r, [-r, arr(1 / r, 3)], 'La formule de $r$ est symétrique en $x$ et $y$.'),
        P(`Si l'on échange les rôles de $x$ et de $y$, la nouvelle pente est toujours l'inverse de $${nb(a)}$.`, false, `Le produit des deux pentes vaut $r^{2} = ${nb(arr(r * r, 4))}$, et non $1$ : les deux droites sont différentes.`),
        C((z) => `Si l'on remplace chaque $y$ par son opposé, $r$ devient $${z}$.`, -r, [r], 'Le sens de variation est inversé : $r$ change de signe.')
      ], 'Imagine ce que devient le nuage : agrandi, décalé ou retourné ?', '$r = \\dfrac{\\text{cov}(x, y)}{s_x\\,s_y}$ n\'a pas d\'unité ; $a = \\dfrac{\\text{cov}(x, y)}{s_x^{2}}$ en a une.');
  };
const convPente = () => {
    const [t, u, a, v, s] = pick([
      ['On étudie la baisse de pression $y$ (en mmHg) selon la dose $x$ (en g)', 'mmHg par gramme', [20, 40, 50, 80], (a) => a / 1000, ['mmHg par milligramme', 'Un milligramme est $1\\,000$ fois plus petit qu\'un gramme : l\'effet par milligramme est $1\\,000$ fois plus petit.']],
      ['On étudie la pression $y$ (en mmHg) selon l\'âge $x$ (en années)', 'mmHg par an', [0.4, 0.5, 0.6, 0.8], (a) => a * 10, ['mmHg par décennie', 'Une décennie compte $10$ années : on multiplie par $10$.']],
      ['On étudie la masse $y$ (en kg) d\'un nourrisson selon son âge $x$ (en semaines)', 'kg par semaine', [0.12, 0.15, 0.18, 0.2], (a) => a * 1000 / 7, ['grammes par jour', 'On convertit les kilogrammes en grammes ($\\times 1\\,000$), puis on divise par les $7$ jours d\'une semaine.']],
      ['On étudie la taille $y$ (en m) d\'enfants selon leur âge $x$ (en années)', 'm par an', [0.06, 0.054, 0.066, 0.072], (a) => a * 100 / 12, ['centimètres par mois', 'On convertit les mètres en centimètres ($\\times 100$), puis on divise par les $12$ mois d\'une année.']],
      ['On étudie la clairance $y$ (en mL/min) selon l\'âge $x$ (en années)', 'mL/min par an', [-0.8, -0.9, -1.2, -1.5], (a) => a * 60 / 1000, ['L/h par an', 'Un débit de $1$ mL/min correspond à $60$ mL/h, donc à $0{,}06$ L/h.']]]), p = pick(a), w = v(p); if (!clair(w, 1) && arr(w, 4) !== G.roundNum(w, 8)) return convPente();
    const ex4 = arr(w, 4) === G.roundNum(w, 8), z = ex4 ? arr(w, 4) : arr(w, 1);
    return ex('Convertir la pente d\'une droite', 'Changer l\'unité d\'une pente', `${t}. La pente de la droite de régression vaut $${nb(p)}$ ${u}.\n\n**Exprime cette pente en ${s[0]}.**${ex4 ? '' : calc(1)}`, z, 'Une pente est un quotient : ses deux unités comptent.', 'Convertis l\'unité du numérateur, puis celle du dénominateur.', `${s[1]}\n\nLa pente vaut donc $${nb(z)}$ ${s[0]}${ex4 ? '' : ' environ'}.\n\nLe coefficient $r$, lui, resterait le même : le lien n'est ni plus fort, ni plus faible.`);
  };
const chaineReg = () => {
    let mx, my, a, vx, c, xy, b, sx; do { sx = pick([2, 3, 4, 5]); vx = sx * sx; a = pick([-2, -1.5, -0.5, 0.5, 1.5, 2, 3]); mx = rnd(5, 20); my = rnd(30, 90); c = a * vx; xy = c + mx * my; b = my - a * mx; } while (b <= 0 || arr(c / sx, 3) === arr(c / vx, 3) || !Number.isInteger(c * 2));
    return travail({
      sujet: 'droite de régression', corriger: Math.random() < 0.5 && '**Quelle est la bonne ordonnée à l\'origine $b$ ?**',
      intro: `Pour une série de patients, on a $\\bar{x} = ${mx}$, $\\bar{y} = ${my}$, $\\overline{xy} = ${nb(xy)}$ et $s_x = ${sx}$. On cherche la droite de régression $y = ax + b$ de $y$ en $x$.`,
      etapes: [
        { juste: () => mx * my, dire: (v) => `produit des moyennes : $${mx} \\times ${my} = ${nb(v[0])}$` },
        { juste: (v) => arr(xy - v[0], 4), faux: (v) => arr(v[0] - xy, 4), dire: (v, f) => (f ? `covariance : $${nb(v[0])} - ${nb(xy)} = ${nb(v[1])}$` : `covariance : $${nb(xy)} - ${nb(v[0])} = ${nb(v[1])}$`), pourquoi: 'La covariance est la « moyenne des produits, **moins** le produit des moyennes » : l\'ordre compte, car il donne le signe.' },
        { juste: (v) => arr(v[1] / vx, 4), faux: (v) => arr(v[1] / sx, 4), dire: (v, f) => (f ? `pente : $${nb(v[1])} \\div ${sx} ${eg(v[1] / sx, 4)}$` : `pente : $${nb(v[1])} \\div ${sx}^{2} = ${nb(v[2])}$`), pourquoi: 'La pente est la covariance divisée par la **variance** $s_x^{2}$, pas par l\'écart type.' },
        { juste: (v) => arr(my - v[2] * mx, 4), faux: (v) => arr(my + v[2] * mx, 4), dire: (v, f) => `ordonnée à l'origine : $${my} ${f ? '+' : '-'} ${v[2] < 0 ? `(${nb(v[2])})` : nb(v[2])} \\times ${mx} = ${nb(v[3])}$`, pourquoi: 'La droite passe par le point moyen : $\\bar{y} = a\\bar{x} + b$, donc $b = \\bar{y} - a\\bar{x}$.' }
      ],
      indice: 'Contrôle dans l\'ordre : covariance, pente, ordonnée à l\'origine.', indice2: '$\\text{cov} = \\overline{xy} - \\bar{x}\\,\\bar{y}$, $a = \\dfrac{\\text{cov}}{s_x^{2}}$, $b = \\bar{y} - a\\bar{x}$.',
      controle: `La droite $${droite(a, b)}$ passe bien par le point moyen $(${mx} ; ${my})$.`
    });
  };
const ordreReg = () => (Math.random() < 0.5 ? G._orderQuestion({
    titre: 'Démontrer que la somme des résidus est nulle', competence: 'Ordonner une démonstration', sujet: 'La droite de régression a pour équation $y = ax + b$, avec $b = \\bar{y} - a\\bar{x}$. On note $e_i = y_i - (ax_i + b)$ les $n$ résidus. On veut démontrer que leur somme est nulle.',
    etapes: ['On additionne les $n$ égalités $e_i = y_i - ax_i - b$ : $\\sum e_i = \\sum y_i - a\\sum x_i - nb$.', 'On remplace les sommes par les moyennes : $\\sum y_i = n\\bar{y}$ et $\\sum x_i = n\\bar{x}$, donc $\\sum e_i = n(\\bar{y} - a\\bar{x} - b)$.', 'Or $b = \\bar{y} - a\\bar{x}$ : la parenthèse est égale à $b - b = 0$.', 'Donc $\\sum e_i = n \\times 0 = 0$.'],
    retenir: 'Les points au-dessus et au-dessous de la droite se compensent exactement.', indice: 'On part de la somme des résidus, puis on fait apparaître les moyennes.'
  }) : G._orderQuestion({
    titre: 'Démontrer le lien entre la pente et r', competence: 'Ordonner une démonstration', sujet: 'On suppose $s_x \\neq 0$ et $s_y \\neq 0$. On veut démontrer que la pente de la droite de régression de $y$ en $x$ vérifie $a = r\\,\\dfrac{s_y}{s_x}$.',
    etapes: ['Par définition, $r = \\dfrac{\\text{cov}(x, y)}{s_x\\,s_y}$.', 'On isole la covariance : $\\text{cov}(x, y) = r\\,s_x\\,s_y$.', 'On remplace dans la formule de la pente : $a = \\dfrac{\\text{cov}(x, y)}{s_x^{2}} = \\dfrac{r\\,s_x\\,s_y}{s_x^{2}}$.', 'On simplifie par $s_x$, qui n\'est pas nul : $a = r\\,\\dfrac{s_y}{s_x}$.'],
    retenir: 'Les écarts types étant positifs, la pente et $r$ ont le même signe.', indice: 'La covariance est la quantité commune aux deux formules.'
  }));
const jugerConf = () => {
    const [x, y, z, r] = pick([['la consommation de café', 'la fréquence des cancers du poumon', 'le tabagisme', 0.4], ['le nombre de jours passés à l\'hôpital', 'la mortalité', 'la gravité de la maladie', 0.6], ['la vente de glaces', 'le nombre de noyades', 'la température extérieure', 0.8], ['la pratique sportive', 'l\'absence de maladie cardiaque', 'l\'âge', 0.3], ['le nombre de médicaments pris', 'le nombre de chutes', 'l\'âge', 0.5]]), n = pick([150, 200, 300, 400]), p = 0.001;
    return juger('Corrélation et conclusion : juger des affirmations', 'Interpréter une étude', `Une étude observationnelle porte sur $${n}$ observations. Entre ${x} et ${y}, elle trouve $r = ${nb(r)}$, avec une p-valeur inférieure à $${nb(p)}$ pour le test de « $H_0$ : la corrélation linéaire est nulle dans la population ».`,
      () => [
        P('Au seuil de $5$ %, on rejette $H_0$.', true, `La p-valeur est inférieure à $${nb(p)}$, donc à $0{,}05$ : la corrélation est significative.`),
        C((v) => `Une droite explique environ $${v}$ % de la variance.`, arr(100 * r * r, 1), [100 * r], `$r^{2} = ${nb(r)}^{2} = ${nb(arr(r * r, 4))}$.`),
        P('L\'étude démontre une relation de cause à effet.', false, 'Une étude observationnelle ne suffit pas : une autre variable peut expliquer le lien.'),
        P(`Un facteur comme ${z} peut expliquer au moins une partie de cette corrélation.`, true, 'Il est lié aux deux grandeurs à la fois : c\'est un facteur de confusion possible.'),
        P('Une p-valeur aussi petite prouve que le lien est très fort.', false, 'La p-valeur dépend beaucoup de $n$ ; c\'est $r$ qui mesure la force du lien linéaire.'),
        P(`La p-valeur signifie que $H_0$ a moins de $${nb(arr(100 * p, 2))}$ % de chances d'être vraie.`, false, 'C\'est la probabilité, **si $H_0$ est vraie**, d\'observer une corrélation au moins aussi forte.'),
        P('Augmenter la taille de l\'échantillon suffirait à éliminer un facteur de confusion.', false, 'Un échantillon plus grand réduit le hasard, pas ce biais. Il faut ajuster, stratifier ou randomiser.')
      ], 'Sépare trois questions : est-ce significatif ? est-ce fort ? est-ce causal ?', '$r^{2}$ est la part de variance expliquée ; la p-valeur est calculée en supposant $H_0$ vraie.');
  };
const rPetit = () => {
    const { x, y, mx, my, c, vx, vy } = jeu(), r = c / Math.sqrt(vx * vy); if (!clair(r, 2) || Math.abs(r) > 0.994) return rPetit();
    return ex('Coefficient de corrélation d\'un petit tableau', 'Mener un calcul complet', `On mesure deux grandeurs chez $5$ patients.\n\n${tableau(x, '$x_i$', y, '$y_i$')}\n\n**Calcule le coefficient de corrélation $r$.**${calc(2)}`, arr(r, 2),
      'Commence par les deux moyennes, puis les écarts à la moyenne.', '$r = \\dfrac{\\text{cov}(x, y)}{s_x\\,s_y}$, avec le même diviseur $n = 5$ partout.',
      `$\\bar{x} = ${mx}$ et $\\bar{y} = ${my}$.\n\n$\\text{cov}(x, y) = ${nb(arr(c, 4))}$ ; $s_x^{2} = ${vx}$ ; $s_y^{2} = ${nb(arr(vy, 4))}$ (moyennes des produits et des carrés des écarts).\n\n$r = \\dfrac{${nb(arr(c, 4))}}{\\sqrt{${vx} \\times ${nb(arr(vy, 4))}}} ${eg(r, 2)}$.\n\nContrôle : $r$ est entre $-1$ et $1$, et les valeurs de $y$ ${c > 0 ? 'augmentent' : 'diminuent'} bien dans l'ensemble. Avec $5$ points seulement, on reste prudent.`);
  };
const rMin = () => {
    const [n, t] = pick([[10, 2.31], [12, 2.23], [15, 2.16], [18, 2.12], [20, 2.1], [22, 2.09], [27, 2.06], [30, 2.05], [32, 2.04], [42, 2.02], [62, 2], [102, 1.98]]), v = t / Math.sqrt(t * t + n - 2); if (!clair(v, 2)) return rMin();
    return ex('Plus petite corrélation significative', 'Inverser une statistique de test', `Pour $n = ${n}$ patients, on rejette « $H_0$ : pas de corrélation linéaire » au seuil de $5$ % quand $|t| \\geq ${nb(t)}$, avec $t = \\dfrac{r\\sqrt{n - 2}}{\\sqrt{1 - r^{2}}}$.\n\n**À partir de quelle valeur positive de $r$ la corrélation est-elle significative ?**${calc(2)}`, arr(v, 2),
      'Écris l\'équation qui correspond à la valeur limite de $t$, puis élève au carré.', '$t^{2}(1 - r^{2}) = r^{2}(n - 2)$ donne $r^{2} = \\dfrac{t^{2}}{t^{2} + n - 2}$.',
      `À la limite, $${nb(t)}^{2}(1 - r^{2}) = ${n - 2}\\,r^{2}$, donc $r^{2} = \\dfrac{${nb(t)}^{2}}{${nb(t)}^{2} + ${n - 2}} ${eg(v * v, 4)}$.\n\n$r ${eg(v, 2)}$.\n\n${n < 25 ? 'Avec peu de patients, seule une corrélation assez forte peut être significative.' : 'Plus $n$ est grand, plus ce seuil baisse : une corrélation faible peut alors être significative sans être importante.'}`);
  };
const aberrant = () => {
    const a = pick([1, 2, 3, -1, -2]), b = a > 0 ? rnd(2, 10) : rnd(16, 24), d = pick([10, 20, -10]) * 1, x = [1, 2, 3, 4, 5], y = x.map((z, i) => a * z + b + (i === 4 ? d : 0)); if (Math.min(...y) < 1) return aberrant();
    const w = arr(a + d / 5, 4); if (!w) return aberrant();
    return ex('Effet d\'une valeur aberrante', 'Mesurer la sensibilité d\'une droite', `Voici cinq mesures. La dernière est suspecte : une erreur de saisie est possible.\n\n${tableau(x, '$x_i$', y, '$y_i$')}\n\n**Donne le couple (pente de la droite de régression avec les cinq points ; pente sans le dernier point).**`, `(${txt(w)} ; ${txt(a)})`,
      'Sans le dernier point, regarde comment $y$ varie quand $x$ augmente de $1$.', 'Avec les cinq points : $a = \\dfrac{\\sum(x_i - \\bar{x})(y_i - \\bar{y})}{\\sum(x_i - \\bar{x})^{2}}$, avec $\\bar{x} = 3$.',
      `Sans le dernier point, les quatre points sont alignés : $y$ varie de $${a}$ quand $x$ augmente de $1$. La pente est $${a}$.\n\nAvec les cinq points, $\\bar{x} = 3$ et $\\bar{y} = ${nb(y.reduce((s, z) => s + z, 0) / 5)}$. La somme des $(x_i - \\bar{x})^{2}$ vaut $10$ et celle des produits vaut $${nb(10 * w)}$.\n\nPente : $\\dfrac{${nb(10 * w)}}{10} = ${nb(w)}$.\n\nUn seul point change beaucoup la droite. On ne supprime pas une valeur parce qu'elle gêne : on vérifie d'abord la mesure, et on le signale.`, { placeholder: '(avec ; sans)' });
  };
const deuxDroites = () => {
    let r, a, c; do { r = pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]); a = pick([0.2, 0.25, 0.4, 0.5, 0.8, 1.25, 1.5, 2, 2.5]); c = r * r / a; } while (arr(c, 3) !== G.roundNum(c, 8)); const s = pick([-1, 1]), v = s * r;
    return ex('Deux droites de régression', 'Relier les deux droites et r', `Pour un même nuage, la droite de régression de $y$ en $x$ a pour pente $${nb(s * a)}$. La droite de régression de $x$ en $y$, écrite $x = a'y + b'$, a pour coefficient $a' = ${nb(arr(s * c, 3))}$.\n\n**Quel est le coefficient de corrélation $r$ ?**`, v,
      'Écris les deux coefficients avec la covariance et multiplie-les.', '$a = \\dfrac{\\text{cov}}{s_x^{2}}$ et $a\' = \\dfrac{\\text{cov}}{s_y^{2}}$, donc $a \\times a\' = r^{2}$.',
      `$r^{2} = a \\times a' = ${s < 0 ? `(${nb(-a)}) \\times (${nb(arr(-c, 3))})` : `${nb(a)} \\times ${nb(arr(c, 3))}`} = ${nb(arr(r * r, 4))}$, donc $r = ${nb(r)}$ ou $r = ${nb(-r)}$.\n\nLes deux coefficients sont ${s < 0 ? 'négatifs' : 'positifs'}, comme la covariance : $r = ${nb(v)}$.\n\nLes deux droites ne sont confondues que si $r^{2} = 1$, c'est-à-dire si les points sont alignés.`);
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_pass-11'(tier) {
      return tire(tier, { 1: [manquant, rSigne, residu, covEcarts], 2: [jugerResumeR, penteR, lireDroite], 3: [jugerNuage, jugerTransfoR, convPente, chaineReg, chaineReg, ordreReg], 4: [jugerConf, rPetit, rMin, aberrant, deuxDroites] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["pass-11"] = "a943a5";
