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
Object.assign(DEDICATED, {
'pass-06'(t, id) {
      const D = (v, d = 4) => (d === 3 ? rd(v, 3).toFixed(3).replace('.', '{,}') : U.dec(v, d)).replace(/^-?\d+/, (m) => NB(m));
      const midway = (x) => Math.abs(Math.abs(x * 1000) % 1 - 0.5) < 1e-6;
      let n, f, essai06 = 0;
      do {
        n = pick([100, 400, 625, 900, 1600, 2500]);
        f = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]);
        const h0 = 1.96 * Math.sqrt(f * (1 - f) / n);
        if (!midway(h0) && !midway(f - h0) && !midway(f + h0)
          && rd(f - rd(h0, 3), 3) === rd(f - h0, 3) && rd(f + rd(h0, 3), 3) === rd(f + h0, 3)) break;
      } while (++essai06 < 200);
      const half = 1.96 * Math.sqrt(f * (1 - f) / n);
      const fam06 = t <= 2 ? pick(['prop', 'esm', 'icm']) : 'demi';
      if (fam06 === 'esm' || fam06 === 'icm') {
        const [lab, unit, base, sMin, sMax] = pick([['la glycémie à jeun', 'mg/dL', 95, 8, 15], ['la pression artérielle systolique', 'mmHg', 128, 12, 20], ['le cholestérol total', 'mg/dL', 190, 30, 40], ['la fréquence cardiaque au repos', 'bpm', 70, 8, 12]]);
        let nm, es, s;
        do {
          nm = pick([36, 49, 64, 100, 144, 400]); s = R(sMin, sMax); es = rd(s / Math.sqrt(nm));
        } while (!Number.isInteger(rd(10 * es)));
        const xb = base + R(-6, 6);
        const rn = Math.sqrt(nm);
        if (fam06 === 'esm') {
          return Q(id, t, 'Erreur standard d\'une moyenne', 'Calculer l\'erreur standard d\'une moyenne',
            `Sur un échantillon de $${nm}$ patients, ${lab} a pour moyenne $${xb}$ ${unit} et pour écart type $s = ${s}$ ${unit}. Calculer l'erreur standard de la moyenne, $ES = \\dfrac{s}{\\sqrt n}$.`,
            `$${D(es)}$`, distinct(es, [rd(s / nm, 4), rd(s * s / nm, 2), rd(s * rn)]).map((v) => `$${D(v)}$`),
            'L\'erreur standard de la moyenne est l\'écart type divisé par la racine carrée de l\'effectif.',
            `$\\sqrt{${nm}} = ${rn}$.`,
            `$ES = \\dfrac{${s}}{\\sqrt{${nm}}} = \\dfrac{${s}}{${rn}} = ${D(es)}$ ${unit}. Elle mesure la dispersion des moyennes d'échantillons, pas celle des individus ($s = ${s}$).`, inp(es), `Saisir le nombre seul, en ${unit}.`);
        }
        const lower = Math.random() < 0.5, sgn = lower ? -1 : 1, hw = rd(1.96 * es, 4);
        const ans = rd(xb + sgn * hw, 4);
        return Q(id, t, 'Intervalle de confiance d\'une moyenne', 'Calculer un intervalle de confiance d\'une moyenne (grand échantillon)',
          `Sur un échantillon de $${nm}$ patients, ${lab} a pour moyenne $\\bar x = ${xb}$ ${unit} et pour écart type $s = ${s}$ ${unit}. Calculer la borne ${lower ? 'inférieure' : 'supérieure'} de l'intervalle de confiance à $95\\,\\%$ de la moyenne, $\\left[\\bar x - 1{,}96\\dfrac{s}{\\sqrt n}\\,;\\,\\bar x + 1{,}96\\dfrac{s}{\\sqrt n}\\right]$.`,
          `$${D(ans)}$`, distinct(ans, [rd(xb - sgn * hw, 4), rd(xb + sgn * 1.96 * s, 4), rd(xb + sgn * es, 4)]).map((v) => `$${D(v)}$`),
          'Calculer d\'abord l\'erreur standard $\\dfrac{s}{\\sqrt n}$, puis la multiplier par $1{,}96$.',
          `$ES = \\dfrac{${s}}{\\sqrt{${nm}}} = ${D(es)}$.`,
          `$ES = \\dfrac{${s}}{${rn}} = ${D(es)}$, demi-largeur $1{,}96 \\times ${D(es)} = ${D(hw)}$, borne : $${xb} ${lower ? '-' : '+'} ${D(hw)} = ${D(ans)}$ ${unit}. L'échantillon est grand ($n \\geq 30$), la formule s'applique.`, inp(ans), `Saisir le nombre seul, en ${unit}.`);
      }
      if (t <= 2) {
        const [f2, n2] = pick([0.5, 0.2, 0.8, 0.1, 0.9, 0.36, 0.64].flatMap((p) =>
          [100, 400, 625, 1600, 2500].map((m) => [p, m])).filter(([p, m]) => Number.isInteger(rd(p * m)) && !(p === 0.5 && m === 1600)));
        const se = rd(Math.sqrt(f2 * (1 - f2) / n2), 6);
        const hw = rd(1.96 * se, 6);
        const lower = Math.random() < 0.5;
        const sgn = lower ? -1 : 1;
        const ans = rd(f2 + sgn * hw, 6);
        const op = lower ? '-' : '+';
        const cond = `Conditions vérifiées : $nf = ${D(n2 * f2)}$ et $n(1 - f) = ${D(n2 * (1 - f2))}$ sont au moins égaux à $5$.`;
        const formule = '\\left[f - 1{,}96\\,ES\\,;\\,f + 1{,}96\\,ES\\right]$ avec $ES = \\sqrt{\\dfrac{f(1-f)}{n}}';
        if (t === 1) {
          return Q(id, t, 'Borne d\'un intervalle de confiance', 'Calculer un intervalle de confiance asymptotique d\'une proportion',
            `Dans un échantillon de $${NB(n2)}$ patients, la fréquence observée de guérison est $f = ${D(f2)}$ et l'erreur standard vaut $\\sqrt{\\dfrac{f(1-f)}{n}} = ${D(se, 6)}$. Calculer la borne ${lower ? 'inférieure' : 'supérieure'} de l'intervalle de confiance à $95\\,\\%$ de la proportion, $${formule}$, arrondie au millième.`,
            `$${D(ans, 3)}$`, [`$${D(f2 - sgn * hw, 3)}$`, `$${D(f2 + sgn * se, 3)}$`, `$${D(f2 + sgn * 2.58 * se, 3)}$`],
            'Multiplier l\'erreur standard par $1{,}96$, puis retrancher ou ajouter le résultat à $f$.',
            `$1{,}96 \\times ${D(se, 6)} = ${D(hw, 6)}$.`,
            `Demi-largeur : $1{,}96 \\times ${D(se, 6)} = ${D(hw, 6)}$. Borne : $${D(f2)} ${op} ${D(hw, 6)} \\approx ${D(ans, 3)}$. ${cond}`, inp(ans, 3));
        }
        return Q(id, t, 'Borne d\'un intervalle de confiance', 'Calculer un intervalle de confiance asymptotique d\'une proportion',
          `Dans un échantillon de $${NB(n2)}$ patients, la fréquence observée de guérison est $f = ${D(f2)}$. Calculer la borne ${lower ? 'inférieure' : 'supérieure'} de l'intervalle de confiance à $95\\,\\%$ de la proportion, $${formule}$, arrondie au millième.`,
          `$${D(ans, 3)}$`, [`$${D(f2 - sgn * hw, 3)}$`, `$${D(f2 + sgn * se, 3)}$`, `$${D(f2 + sgn * 1.96 * f2 * (1 - f2) / Math.sqrt(n2), 3)}$`],
          'Calculer d\'abord l\'erreur standard $\\sqrt{\\dfrac{f(1-f)}{n}}$, puis la multiplier par $1{,}96$.',
          `$f(1 - f) = ${D(f2 * (1 - f2))}$, donc $\\sqrt{\\dfrac{${D(f2 * (1 - f2))}}{${NB(n2)}}} = ${D(se, 6)}$.`,
          `Erreur standard : $${D(se, 6)}$. Demi-largeur : $1{,}96 \\times ${D(se, 6)} = ${D(hw, 6)}$. Borne : $${D(f2)} ${op} ${D(hw, 6)} \\approx ${D(ans, 3)}$. ${cond}`, inp(ans, 3));
      }
      return Q(id, t, 'Demi-largeur d\'un intervalle de confiance', 'Calculer un intervalle de confiance asymptotique d\'une proportion',
        `Dans un échantillon de $${NB(n)}$ patients, la fréquence observée d'un effet secondaire est $f = ${D(f)}$. Calculer la demi-largeur $1{,}96\\sqrt{\\dfrac{f(1-f)}{n}}$ de l'intervalle de confiance à $95\\,\\%$, arrondie au millième.`,
        `$${D(half, 3)}$`, [`$${D(1.96 * f * (1 - f) / Math.sqrt(n), 3)}$`, `$${D(1 / Math.sqrt(n), 3)}$`, `$${D(1.645 * Math.sqrt(f * (1 - f) / n), 3)}$`],
        '$f(1 - f)$ se calcule avant de diviser par $n$.',
        `$f(1 - f) = ${D(f * (1 - f))}$ et $\\sqrt{\\dfrac{${D(f * (1 - f))}}{${NB(n)}}} \\approx ${D(Math.sqrt(f * (1 - f) / n), 5)}$.`,
        `Demi-largeur $= 1{,}96 \\times ${D(Math.sqrt(f * (1 - f) / n), 5)} \\approx ${D(half, 3)}$ : l'intervalle est $[${D(f - half, 3)}\\,;\\,${D(f + half, 3)}]$.`, inp(half, 3));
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
'pass-06': []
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
const arrondi = (d) => `\n\n*Arrondir ${ARR[d]}.*`;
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
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const cinq = (dep, pas) => { let x = dep + pas * rnd(0, 2); return [0, 1, 2, 3, 4].map((i) => (x += i ? pas * rnd(1, 3) : 0)); };
const MES = [['cholestérolémie', 'g/L', [1.8, 2, 2.1, 2.2], 2], ['pression systolique', 'mmHg', [124, 128, 132, 136], 1], ['masse', 'kg', [68, 72, 75, 78], 1], ['durée de cicatrisation', 'jours', [14, 16, 18, 21], 1], ['glycémie à jeun', 'mg/dL', [92, 98, 104, 110], 1]];
const centreMarge = () => {
    const [v, u, M, d] = pick(MES), m = pick(M), e = d === 2 ? pick([0.05, 0.08, 0.12]) : pick([0.8, 1.2, 1.5, 2.4, 3]), a = arr(m - e, 2), b = arr(m + e, 2);
    return ex('Estimation et marge d\'erreur', 'Lire un intervalle de confiance publié', `Un article donne, pour la ${v} moyenne d'une population, l'intervalle de confiance à $95$ % $[${nb(a)} ; ${nb(b)}]$ (en ${u}).\n\n**Donne le couple (moyenne observée ; demi-largeur de l'intervalle).**`, `(${txt(m)} ; ${txt(e)})`,
      'L\'intervalle est centré sur la moyenne observée dans l\'échantillon.', 'Centre : demi-somme des bornes. Demi-largeur : demi-différence.',
      `Centre : $\\dfrac{${nb(a)} + ${nb(b)}}{2} = ${nb(m)}$ ${u}.\n\nDemi-largeur : $\\dfrac{${nb(b)} - ${nb(a)}}{2} = ${nb(e)}$ ${u}.\n\nOn écrit souvent le résultat sous la forme $${nb(m)} \\pm ${nb(e)}$. La demi-largeur mesure la précision de l'estimation.`, { placeholder: '(moyenne ; demi-largeur)' });
  };
const plusDeSujets = () => {
    const k = pick([2, 3, 4, 5]), n = pick([25, 40, 50, 60, 80, 100, 150]), w = k * pick([0.3, 0.4, 0.6, 0.8, 1.2, 1.5]), inv = Math.random() < 0.5, [v, u] = pick(MES.filter((x) => x[3] === 1));
    return inv ? ex('Effectif pour une précision donnée', 'Relier effectif et précision', `Avec $${n}$ patients, l'intervalle de confiance de la ${v} moyenne a une largeur de $${nb(arr(w, 2))}$ ${u}.\n\n**Combien faudrait-il de patients pour que la largeur soit de $${nb(arr(w / k, 2))}$ ${u}, à écart type égal ?**`, n * k * k, 'Par combien faut-il diviser la largeur ?', 'La largeur est proportionnelle à $\\dfrac{1}{\\sqrt{n}}$.', `$${nb(arr(w, 2))} \\div ${nb(arr(w / k, 2))} = ${k}$ : il faut diviser la largeur par $${k}$.\n\nL'effectif doit donc être multiplié par $${k}^{2} = ${k * k}$ : $${n} \\times ${k * k} = ${nb(n * k * k)}$ patients.\n\nMultiplier seulement par $${k}$ ne diviserait la largeur que par $\\sqrt{${k}}$.`, { placeholder: 'Un entier' })
      : ex('Largeur d\'un intervalle avec plus de sujets', 'Relier effectif et précision', `Avec $${n}$ patients, l'intervalle de confiance de la ${v} moyenne a une largeur de $${nb(arr(w, 2))}$ ${u}.\n\n**Quelle serait sa largeur avec $${nb(n * k * k)}$ patients, à écart type égal ?**`, arr(w / k, 2), 'Par combien l\'effectif est-il multiplié ?', 'La largeur est proportionnelle à $\\dfrac{1}{\\sqrt{n}}$, pas à $\\dfrac{1}{n}$.', `$${nb(n * k * k)} \\div ${n} = ${k * k}$ : l'effectif est multiplié par $${k * k}$.\n\nLa largeur est divisée par $\\sqrt{${k * k}} = ${k}$ : $${nb(arr(w, 2))} \\div ${k} = ${nb(arr(w / k, 2))}$ ${u}.\n\nGagner en précision coûte cher en nombre de patients.`);
  };
const esDepuisIC = () => {
    const [v, u, M, d] = pick(MES), m = pick(M), e = d === 2 ? pick([0.05, 0.1]) : pick([0.5, 1, 1.5, 2]), a = arr(m - 1.96 * e, 3), b = arr(m + 1.96 * e, 3);
    return ex('Erreur standard cachée dans un intervalle', 'Exploiter la formule d\'un intervalle', `L'intervalle de confiance à $95$ % de la ${v} moyenne est $[${nb(a)} ; ${nb(b)}]$ (en ${u}), sur un grand échantillon.\n\n**Quelle est l'erreur standard de cette moyenne ?**\n\n*Calculatrice utile.*`, e,
      'Combien d\'erreurs standard y a-t-il entre les deux bornes ?', 'La largeur vaut $2 \\times 1{,}96 \\times ES$.',
      `Largeur : $${nb(b)} - ${nb(a)} = ${nb(arr(b - a, 3))}$.\n\n$ES = \\dfrac{${nb(arr(b - a, 3))}}{2 \\times 1{,}96} = ${nb(e)}$ ${u}.\n\nCe calcul permet de comparer des études qui ne publient que leurs intervalles.`);
  };
const jugerInterp = () => {
    const [v, u, M, d] = pick(MES), m = pick(M), e = d === 2 ? pick([0.05, 0.08, 0.12]) : pick([1.2, 1.5, 2.4, 3]), a = nb(arr(m - e, 2)), b = nb(arr(m + e, 2)), I = `$[${a} ; ${b}]$`, hors = nb(arr(m + e * 1.5, 2)), dans = nb(arr(m - e / 2, 2));
    return juger('Interpréter un intervalle : juger des affirmations', 'Interpréter un intervalle de confiance', `Une étude sur un grand échantillon tiré au sort donne, pour la ${v} moyenne $\\mu$ (en ${u}), l'intervalle de confiance à $95$ % ${I}.`,
      () => [
        P('Si l\'on répétait l\'étude de nombreuses fois, environ $95$ % des intervalles obtenus contiendraient $\\mu$.', true, 'C\'est la définition du niveau de confiance : il qualifie la méthode.'),
        P(`$95$ % des personnes de la population ont une ${v} comprise dans ${I}.`, false, 'Ce serait un intervalle de référence, qui décrit les individus. L\'intervalle de confiance porte sur la moyenne.'),
        P(`La moyenne observée dans l'échantillon est $${nb(m)}$ ${u}.`, true, 'C\'est le centre de l\'intervalle.'),
        P(`On peut rejeter, au risque $5$ %, l'hypothèse « $\\mu = ${hors}$ » (test bilatéral).`, true, `$${hors}$ n'est pas dans l'intervalle à $95$ %.`),
        P(`On peut rejeter, au risque $5$ %, l'hypothèse « $\\mu = ${dans}$ » (test bilatéral).`, false, `$${dans}$ est dans l'intervalle à $95$ % : cette valeur est compatible avec les données.`),
        P('Un intervalle à $99$ % calculé sur les mêmes données serait plus étroit.', false, 'Il serait plus large : pour être plus sûr, on accepte d\'être moins précis.'),
        P('Avec davantage de patients, l\'intervalle serait en général plus étroit.', true, 'L\'erreur standard diminue quand l\'effectif augmente.'),
        P('Si l\'échantillon a été mal choisi, l\'intervalle peut être étroit et pourtant loin de la vérité.', true, 'L\'intervalle ne tient compte que du hasard de l\'échantillonnage, pas des biais.'),
        P('Une nouvelle étude a exactement $95$ % de chances de donner une moyenne comprise dans cet intervalle.', false, 'Le niveau de $95$ % concerne la vraie moyenne et la méthode, pas la prochaine moyenne observée.')
      ], 'Demande-toi si la phrase parle des individus, de la moyenne ou de la méthode.', '$\\mu$ est fixe ; c\'est l\'intervalle qui varie d\'un échantillon à l\'autre.');
  };
const icProp = () => {
    let n, f, h, a, b; do { n = pick([100, 150, 200, 250, 400, 500, 800, 1000]); f = pick([0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.6]); h = 1.96 * Math.sqrt(f * (1 - f) / n); a = 100 * (f - h); b = 100 * (f + h); } while (!Number.isInteger(arr(n * f, 6)) || !clair(a, 1) || !clair(b, 1) || !clair(100 * h, 2) || arr(100 * f - arr(100 * h, 2), 1) !== arr(a, 1) || arr(100 * f + arr(100 * h, 2), 1) !== arr(b, 1));
    const q = pick(['ont reçu le vaccin contre la grippe', 'présentent une carence en vitamine D', 'déclarent des troubles du sommeil', 'fument']);
    return ex('Intervalle de confiance en pourcentages', 'Calculer un intervalle de confiance', `Parmi $${nb(n)}$ patients tirés au sort, $${arr(n * f)}$ ${q}.\n\n**Donne l'intervalle de confiance à $95$ % du pourcentage dans la population, sous la forme $[a ; b]$.**\n\n*Calculatrice utile. Arrondir chaque borne au dixième de pour cent.*`, `[${txt(arr(a, 1))} ; ${txt(arr(b, 1))}]`,
      'Calcule la proportion observée, puis son erreur standard.', '$f \\pm 1{,}96\\sqrt{\\dfrac{f(1 - f)}{n}}$.',
      `Proportion observée : $f = \\dfrac{${arr(n * f)}}{${nb(n)}} = ${nb(f)}$. Conditions : $nf = ${arr(n * f)} \\geq 5$ et $n(1 - f) = ${arr(n * (1 - f))} \\geq 5$.\n\n$1{,}96\\sqrt{\\dfrac{${nb(f)} \\times ${nb(arr(1 - f, 2))}}{${nb(n)}}} \\approx ${nb(arr(h, 4))}$, soit $${nb(arr(100 * h, 2))}$ points de pourcentage.\n\nIntervalle : $[${nb(arr(a, 1))} ; ${nb(arr(b, 1))}]$, en pour cent.\n\nUn effectif quatre fois plus grand diviserait la largeur par deux.`, { placeholder: '[a ; b]' });
  };
const foret = (l, ref, min, max, pas, noms, titre, logx) => {
    const w = 440, h = 60 + 30 * l.length, f = logx ? Math.log : (x) => x, X = (x) => 60 + (f(x) - f(min)) / (f(max) - f(min)) * 360, gr = logx ? pas : Array.from({ length: Math.round((max - min) / pas) + 1 }, (_, i) => arr(min + i * pas, 4)); let b = '';
    gr.forEach((x) => { b += L(X(x), 12, X(x), h - 40, { c: SOFT, w: 0.5 }) + T(X(x), h - 22, dec(x)); });
    b += L(X(ref), 12, X(ref), h - 40, { c: ROUGE, w: 2, d: '5 4' });
    l.forEach(([a, m, c], i) => { const y = 28 + 30 * i; b += T(50, y + 5, noms[i], { a: 'end' }) + L(X(a), y, X(c), y, { w: 2 }) + L(X(a), y - 5, X(a), y + 5, { w: 2 }) + L(X(c), y - 5, X(c), y + 5, { w: 2 }) + dot(X(m), y); });
    return svg(w, h, `${titre} Ligne verticale en ${dec(ref)}. ${l.map(([a, m, c], i) => `Étude ${noms[i]} : de ${dec(a)} à ${dec(c)}, estimation ${dec(m)}`).join(' ; ')}.`, b);
  };
const lireForet = () => {
    const ref = pick([120, 130, 140]), l = [0, 1, 2, 3, 4].map(() => { const e = pick([2, 4, 6, 8]), m = ref + 2 * rnd(-4, 4); return [m - e, m, m + e]; }), sig = l.filter(([a, , c]) => a > ref || c < ref).length, bord = l.some(([a, , c]) => a === ref || c === ref), W = l.map((x) => x[2] - x[0]), mi = Math.min(...W);
    if (bord || sig === 0 || sig === 5 || W.filter((x) => x === mi).length > 1) return lireForet();
    const t = Math.random() < 0.5, k = W.indexOf(mi);
    return ex(t ? 'Comparer cinq intervalles à une référence' : 'Repérer l\'étude la plus précise', 'Lire un graphique d\'intervalles', `Cinq études estiment la pression systolique moyenne (en mmHg) d'une même population. Le graphique montre leurs intervalles de confiance à $95$ %. La ligne verticale marque la valeur $${ref}$.${foret(l, ref, ref - 16, ref + 16, 4, ['1', '2', '3', '4', '5'], 'Intervalles de confiance de cinq études.')}**${t ? `Combien d'études permettent de rejeter, au risque $5$ %, l'hypothèse d'une moyenne égale à $${ref}$ ?` : 'Quel est le numéro de l\'étude la plus précise ?'}**`, t ? sig : k + 1,
      t ? 'Regarde si la ligne verticale traverse l\'intervalle.' : 'La précision se lit sur la largeur, pas sur la position.', t ? 'Une valeur hors de l\'intervalle à $95$ % est rejetée au risque $5$ % (test bilatéral).' : 'Plus l\'intervalle est étroit, plus l\'étude est précise.',
      t ? `${l.map(([a, , c], i) => `• Étude ${i + 1}, $[${a} ; ${c}]$ : ${a > ref || c < ref ? `ne contient pas $${ref}$, on rejette.` : `contient $${ref}$, on ne rejette pas.`}`).join('\n\n')}\n\nSoit $${sig}$ étude${sig > 1 ? 's' : ''}.\n\nNe pas rejeter ne prouve pas que la moyenne vaut $${ref}$.` : `Largeurs, de l'étude 1 à l'étude 5 : ${W.map((x) => `$${x}$`).join(', ')}.\n\nL'étude ${k + 1} a l'intervalle le plus étroit : c'est la plus précise, sans doute grâce à un effectif plus grand ou à une dispersion plus faible.\n\nPrécis ne veut pas dire sans biais : cela dépend de la façon dont les patients ont été choisis.`, { placeholder: 'Un entier' });
  };
const jugerIC = () => {
    let m, s, n, es, a, b; do { m = pick([70, 80, 120, 125, 130]); s = pick([8, 10, 12, 15]); n = pick([64, 100, 144, 225, 400]); es = s / Math.sqrt(n); a = m - 1.96 * es; b = m + 1.96 * es; } while (!clair(a, 1) || !clair(b, 1) || arr(es, 3) !== G.roundNum(es, 8));
    const r = Math.sqrt(n);
    return juger('Moyenne d\'un échantillon : juger des affirmations', 'Distinguer écart type et erreur standard', `Chez $${n}$ patients tirés au sort, une variable a pour moyenne $${m}$ et pour écart type estimé $s = ${s}$. Calculatrice utile.`,
      () => [
        C((y) => `L'erreur standard de la moyenne est $${y}$.`, es, [s, arr(s / n, 3)], `$\\dfrac{s}{\\sqrt{n}} = \\dfrac{${s}}{${r}} = ${nb(es)}$.`),
        Ct((y) => `L'intervalle de confiance à $95$ % de la moyenne est environ $${y}$.`, `[${nb(arr(a, 1))} ; ${nb(arr(b, 1))}]`, [`[${nb(arr(m - 1.96 * s, 1))} ; ${nb(arr(m + 1.96 * s, 1))}]`, `[${nb(arr(m - s, 1))} ; ${nb(arr(m + s, 1))}]`], `$${m} \\pm 1{,}96 \\times ${nb(es)}$ donne $[${nb(arr(a, 1))} ; ${nb(arr(b, 1))}]$.`),
        P(`Si la variable suit une loi normale, environ $95$ % des patients sont entre $${nb(arr(m - 1.96 * s, 1))}$ et $${nb(arr(m + 1.96 * s, 1))}$.`, true, `Pour les individus, on utilise l'écart type : $${m} \\pm 1{,}96 \\times ${s}$.`),
        P(`Avec $${4 * n}$ patients, l'écart type $s$ serait à peu près divisé par deux.`, false, 'C\'est l\'erreur standard qui serait divisée par deux. L\'écart type décrit les individus : il reste du même ordre.'),
        C((y) => `Avec $${4 * n}$ patients et le même écart type, l'erreur standard serait $${y}$.`, arr(es / 2, 4), [arr(es / 4, 4), es], `L'effectif est multiplié par $4$, donc l'erreur standard est divisée par $\\sqrt{4} = 2$.`),
        P('L\'intervalle de confiance est valable seulement si la variable suit une loi normale.', false, `Avec $${n}$ patients, le théorème central limite suffit, même si la variable n'est pas normale.`)
      ], 'Sépare ce qui décrit les patients et ce qui décrit la moyenne.', '$ES = \\dfrac{s}{\\sqrt{n}}$ ; intervalle : $\\bar{x} \\pm 1{,}96\\,ES$.');
  };
const chaineIC = () => {
    let m, s, n, es, b; do { m = pick([64, 72, 85, 96, 118]); s = pick([6, 9, 12, 15, 18]); n = pick([36, 64, 100, 144, 225]); es = s / Math.sqrt(n); b = m + 1.96 * es; } while (arr(es, 2) !== G.roundNum(es, 8));
    const r = Math.sqrt(n);
    return travail({
      sujet: 'borne d\'un intervalle de confiance', corriger: Math.random() < 0.5 && '**Quelle est la bonne borne supérieure, arrondie au dixième ?**',
      intro: `Dans un échantillon de $${n}$ patients, une mesure a pour moyenne $${m}$ et pour écart type $${s}$. On calcule la borne supérieure de l'intervalle de confiance à $95$ % de la moyenne.`,
      etapes: [
        { juste: () => r, faux: () => n, dire: (v, f) => (f ? `diviseur : $n = ${n}$` : `diviseur : $\\sqrt{${n}} = ${v[0]}$`), pourquoi: 'On divise par la **racine carrée** de l\'effectif, pas par l\'effectif.' },
        { juste: (v) => arr(s / v[0], 4), faux: () => s, dire: (v, f) => (f ? `erreur standard : $${s}$` : `erreur standard : $${s} \\div ${v[0]} ${eg(s / v[0], 4)}$`), pourquoi: `$${s}$ est l'écart type des patients. L'erreur standard de la moyenne est $${s} \\div ${r}$.` },
        { juste: (v) => arr(1.96 * v[1], 3), faux: (v) => arr(0.95 * v[1], 3), dire: (v, f) => `demi-largeur : $${f ? '0{,}95' : '1{,}96'} \\times ${nb(v[1])} ${eg((f ? 0.95 : 1.96) * v[1], 3)}$`, pourquoi: 'Le coefficient associé à $95$ % est $1{,}96$, et non $0{,}95$.' },
        { juste: (v) => arr(m + v[2], 1), dire: (v) => `borne supérieure : $${m} + ${nb(v[2])} ${eg(m + v[2], 1)}$` }
      ],
      indice: 'Écart type ou erreur standard ? Vérifie chaque division.', indice2: 'Demi-largeur : $1{,}96 \\times \\dfrac{s}{\\sqrt{n}}$.',
      controle: `La demi-largeur est bien plus petite que l'écart type $${s}$ : une moyenne de $${n}$ patients varie peu.`
    });
  };
const retrouverN = () => {
    let s, n, es, e; do { s = pick([5, 8, 10, 12, 15, 20]); n = pick([25, 49, 64, 100, 144, 196, 225, 256, 400, 625, 900]); es = s / Math.sqrt(n); e = arr(1.96 * es, 4); } while (arr(e, 3) !== e);
    const m = pick([60, 75, 90, 110, 125]);
    return ex('Effectif caché d\'une publication', 'Remonter à l\'effectif', `Un résumé d'article annonce : moyenne $${m}$, écart type $${s}$, intervalle de confiance à $95$ % $[${nb(arr(m - e, 3))} ; ${nb(arr(m + e, 3))}]$. L'effectif a été oublié.\n\n**Combien de patients ont été inclus ?**\n\n*Calculatrice utile.*`, n,
      'Trouve d\'abord la demi-largeur, puis l\'erreur standard.', '$1{,}96 \\times \\dfrac{s}{\\sqrt{n}} =$ demi-largeur.',
      `Demi-largeur : $${nb(arr(m + e, 3))} - ${m} = ${nb(e)}$.\n\nErreur standard : $\\dfrac{${nb(e)}}{1{,}96} ${eg(es, 4)}$.\n\n$\\sqrt{n} = \\dfrac{${s} \\times 1{,}96}{${nb(e)}} = ${Math.sqrt(n)}$, donc $n = ${n}$ patients.\n\nUn article qui oublie son effectif peut ainsi être contrôlé.`, { placeholder: 'Un entier' });
  };
const ordreES = () => (Math.random() < 0.5 ? G._orderQuestion({
    titre: 'Démontrer l\'écart type de la moyenne', competence: 'Ordonner une démonstration', sujet: '$X_1, \\dots, X_n$ sont indépendantes, de même variance $\\sigma^{2}$, et $\\bar{X}$ est leur moyenne. On veut démontrer que $\\sigma(\\bar{X}) = \\dfrac{\\sigma}{\\sqrt{n}}$.',
    etapes: ['On écrit $\\bar{X} = \\dfrac{1}{n}(X_1 + \\dots + X_n)$, donc $V(\\bar{X}) = \\dfrac{1}{n^{2}}V(X_1 + \\dots + X_n)$.', 'Les variables sont indépendantes : la variance de la somme est la somme des variances, soit $n\\sigma^{2}$.', 'On remplace et on simplifie : $V(\\bar{X}) = \\dfrac{n\\sigma^{2}}{n^{2}} = \\dfrac{\\sigma^{2}}{n}$.', 'On prend la racine carrée : $\\sigma(\\bar{X}) = \\dfrac{\\sigma}{\\sqrt{n}}$.'],
    retenir: 'Sans indépendance, la deuxième étape est fausse : mesurer dix fois le même patient n\'apporte pas dix patients.', indice: 'On sort d\'abord le facteur $\\dfrac{1}{n}$ de la variance.'
  }) : G._orderQuestion({
    titre: 'Construire l\'intervalle de confiance', competence: 'Ordonner une démonstration', sujet: 'On suppose $n$ grand et $\\sigma$ connu. On veut établir l\'intervalle de confiance à $95$ % de $\\mu$.',
    etapes: ['D\'après le théorème central limite, $Z = \\dfrac{\\bar{X} - \\mu}{\\sigma/\\sqrt{n}}$ suit à peu près la loi $\\mathcal{N}(0 ; 1)$.', 'On a donc $P(-1{,}96 \\leq Z \\leq 1{,}96) \\approx 0{,}95$.', 'On multiplie l\'encadrement par $\\dfrac{\\sigma}{\\sqrt{n}}$ : $-1{,}96\\dfrac{\\sigma}{\\sqrt{n}} \\leq \\bar{X} - \\mu \\leq 1{,}96\\dfrac{\\sigma}{\\sqrt{n}}$.', 'On isole $\\mu$ : $\\bar{X} - 1{,}96\\dfrac{\\sigma}{\\sqrt{n}} \\leq \\mu \\leq \\bar{X} + 1{,}96\\dfrac{\\sigma}{\\sqrt{n}}$, avec une probabilité d\'environ $0{,}95$.'],
    retenir: 'Ce sont les bornes, calculées à partir de $\\bar{X}$, qui sont aléatoires ; $\\mu$ ne l\'est pas.', indice: 'On part d\'une variable dont on connaît la loi.'
  }));
const jugerPlan = () => {
    const f = pick([0.1, 0.2, 0.3, 0.4]), d = pick([0.02, 0.03, 0.04, 0.05]), x = 1.96 ** 2 * f * (1 - f) / d ** 2, n = Math.ceil(x - 1e-9), n5 = Math.ceil(1.96 ** 2 * 0.25 / d ** 2 - 1e-9), pf = pick([10, 20]), np = Math.ceil(n / (1 - pf / 100) - 1e-9);
    return juger('Préparer une enquête : juger des affirmations', 'Planifier un nombre de sujets', `On veut estimer une prévalence voisine de $${arr(100 * f)}$ % avec un intervalle de confiance à $95$ % de demi-largeur $${arr(100 * d)}$ points de pourcentage. Calculatrice utile.`,
      () => [
        C((y) => `Le nombre minimal de sujets est $${y}$.`, n, [Math.ceil(x / 1.96 ** 2 * 1.96), Math.ceil(x / 4)], `$\\dfrac{1{,}96^{2} \\times ${nb(f)} \\times ${nb(arr(1 - f, 2))}}{${nb(d)}^{2}} \\approx ${nb(arr(x, 1))}$, arrondi à l'entier supérieur : $${nb(n)}$.`),
        C((y) => `Sans aucune idée de la prévalence, il faudrait prévoir $${y}$ sujets.`, n5, [n, 2 * n], `On prend la proportion la plus défavorable, $0{,}5$ : $\\dfrac{1{,}96^{2} \\times 0{,}25}{${nb(d)}^{2}}$ donne $${nb(n5)}$.`),
        P('Pour une demi-largeur deux fois plus petite, il faudrait environ quatre fois plus de sujets.', true, '$n$ est proportionnel à $\\dfrac{1}{d^{2}}$.'),
        P('Pour une confiance de $99$ %, il faudrait moins de sujets.', false, 'Le coefficient passe de $1{,}96$ à $2{,}58$ : il en faut davantage.'),
        C((y) => `Si l'on prévoit $${pf}$ % de réponses inexploitables, le nombre minimal de personnes à contacter est $${y}$.`, np, [n, Math.ceil(n * (1 - pf / 100))], `Il faut que $${100 - pf}$ % des personnes contactées fassent au moins $${nb(n)}$ : $\\dfrac{${nb(n)}}{${nb(1 - pf / 100)}}$, arrondi à $${nb(np)}$. Ajouter seulement $${pf}$ % de $${nb(n)}$ ne suffirait pas.`),
        P('Interroger seulement des volontaires rencontrés à l\'hôpital conviendrait, pourvu que leur nombre soit suffisant.', false, 'Un grand effectif ne corrige pas un mauvais choix de l\'échantillon.')
      ], 'Écris la formule de la demi-largeur, puis isole $n$.', '$n \\geq \\dfrac{1{,}96^{2} f(1 - f)}{d^{2}}$, arrondi à l\'entier supérieur.');
  };
const icDiff = () => {
    const [s1, n1, s2, n2, es] = pick([[6, 36, 8, 64, Math.SQRT2], [9, 81, 8, 64, Math.SQRT2], [12, 100, 16, 100, 2], [15, 100, 20, 100, 2.5], [3, 25, 4, 25, 1], [6, 100, 8, 100, 1], [9, 100, 12, 100, 1.5], [18, 144, 20, 100, 2.5]]), d = rnd(2, 9), m2 = pick([110, 120, 130, 140]), m1 = m2 - d, a = d - 1.96 * es, b = d + 1.96 * es;
    if (n1 < 30 || !clair(a, 1) || !clair(b, 1) || Math.abs(a) < 0.1) return icDiff();
    return ex('Intervalle de confiance d\'une différence', 'Comparer deux groupes par un intervalle', `Un essai compare deux groupes de patients indépendants, sur la pression systolique (en mmHg) en fin de traitement.\n\n| Groupe | Effectif | Moyenne | Écart type |\n| --- | --- | --- | --- |\n| Médicament A | $${n1}$ | $${m1}$ | $${s1}$ |\n| Placebo | $${n2}$ | $${m2}$ | $${s2}$ |\n\n**Donne l'intervalle de confiance à $95$ % de la différence de moyennes (placebo moins médicament A), sous la forme $[a ; b]$.**\n\n*Calculatrice utile. Arrondir chaque borne au dixième.*`, `[${txt(arr(a, 1))} ; ${txt(arr(b, 1))}]`,
      'Calcule la différence observée, puis son erreur standard.', 'Les variances des deux moyennes s\'additionnent : $ES = \\sqrt{\\dfrac{s_1^{2}}{n_1} + \\dfrac{s_2^{2}}{n_2}}$.',
      `Différence observée : $${m2} - ${m1} = ${d}$ mmHg.\n\n$ES = \\sqrt{\\dfrac{${s1}^{2}}{${n1}} + \\dfrac{${s2}^{2}}{${n2}}} ${eg(es, 3)}$.\n\n$${d} \\pm 1{,}96 \\times ${nb(arr(es, 3))}$ donne $[${nb(arr(a, 1))} ; ${nb(arr(b, 1))}]$.\n\n${a > 0 ? 'L\'intervalle ne contient pas $0$ : la différence est significative au risque $5$ %. Reste à juger si elle est utile aux patients.' : 'L\'intervalle contient $0$ : on ne peut pas conclure à une différence au risque $5$ %. Cela ne prouve pas que les traitements se valent.'}`, { placeholder: '[a ; b]' });
  };
const studentIC = () => {
    const [n, t] = pick([[9, 2.31], [16, 2.13], [25, 2.06]]), s = pick([3, 4, 6, 8, 10, 12]), m = pick([48, 65, 72, 90, 115]), es = s / Math.sqrt(n), h = t * es, inf = Math.random() < 0.5, v = inf ? m - h : m + h;
    if (!clair(v, 1) || arr(m + (inf ? -1 : 1) * arr(h, 3), 1) !== arr(v, 1)) return studentIC();
    return ex('Petit échantillon : une borne avec Student', 'Choisir la bonne loi', `On mesure une variable de loi normale chez $${n}$ patients : moyenne $${m}$, écart type estimé $${s}$.\n\nOn donne, pour $95$ % de confiance en bilatéral, les valeurs de la loi de Student.\n\n| Degrés de liberté | $8$ | $9$ | $15$ | $16$ | $24$ | $25$ |\n| --- | --- | --- | --- | --- | --- | --- |\n| $t$ | $2{,}31$ | $2{,}26$ | $2{,}13$ | $2{,}12$ | $2{,}06$ | $2{,}06$ |\n\n**Calcule la borne ${inf ? 'inférieure' : 'supérieure'} de l'intervalle de confiance de la moyenne.**${calc(1)}`, arr(v, 1),
      'L\'effectif est petit et l\'écart type est estimé : le coefficient n\'est pas $1{,}96$.', `Lis $t$ pour $n - 1 = ${n - 1}$ degrés de liberté.`,
      `Degrés de liberté : $${n} - 1 = ${n - 1}$, donc $t = ${nb(t)}$.\n\n$ES = \\dfrac{${s}}{\\sqrt{${n}}} ${eg(es, 3)}$ et demi-largeur $${nb(t)} \\times \\dfrac{${s}}{${Math.sqrt(n)}} ${eg(h, 3)}$.\n\nBorne ${inf ? 'inférieure' : 'supérieure'} : $${m} ${inf ? '-' : '+'} ${nb(arr(h, 3))} \\approx ${nb(arr(v, 1))}$.\n\nAvec $1{,}96$, l'intervalle serait trop étroit : il ne tiendrait pas compte de l'incertitude sur l'écart type.`);
  };
const plusieursIC = () => {
    let n, v; do { n = rnd(3, 20); v = 1 - 0.95 ** n; } while (!clair(v, 2));
    return Math.random() < 0.5 ? ex('Plusieurs intervalles à la fois', 'Répéter une procédure', `Une étude publie $${n}$ intervalles de confiance à $95$ %, calculés sur des échantillons indépendants.\n\n**Quelle est la probabilité que tous contiennent la valeur qu'ils estiment ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(1 - v, 2), 'Chaque intervalle est réussi avec une probabilité de $0{,}95$.', 'Les échantillons sont indépendants : on multiplie.', `$0{,}95^{${n}} \\approx ${nb(arr(1 - v, 2))}$.\n\nLe niveau de $95$ % vaut pour chaque intervalle pris séparément, pas pour l'ensemble. Pour garantir l'ensemble, il faut des intervalles individuels plus larges.`)
      : (() => { const N = pick([20, 40, 60, 100, 120, 200, 300, 400]), c = pick([95, 95, 90, 99]); if (!Number.isInteger(N * (100 - c) / 100)) return plusieursIC(); return ex('Intervalles qui manquent leur cible', 'Interpréter un niveau de confiance', `$${N}$ équipes estiment la même moyenne, chacune sur son échantillon, et donnent chacune un intervalle de confiance à $${c}$ %.\n\n**Combien d'intervalles, en moyenne, ne contiendront pas la vraie moyenne ?**`, N * (100 - c) / 100, 'Que garantit un niveau de confiance, sur un grand nombre d\'études ?', `Chaque intervalle manque la vraie valeur avec une probabilité de $${nb((100 - c) / 100)}$.`, `$${N} \\times ${nb((100 - c) / 100)} = ${N * (100 - c) / 100}$ intervalles en moyenne.\n\nAucune équipe ne peut savoir si le sien en fait partie : le niveau de confiance est une propriété de la méthode, pas d'un intervalle donné.`); })();
  };
const intervalle = () => {
    let mx, mn, T, v; do { mx = pick([10, 12, 15, 20, 24, 30]); mn = pick([2, 3, 4, 5, 6]); T = pick([3, 4, 5, 6, 8]); v = T * Math.log2(mx / mn); } while (!clair(v, 1) || mx / mn < 1.9);
    return ex('Intervalle maximal entre deux injections', 'Choisir un rythme d\'administration', `À l'équilibre, on veut que la concentration du médicament A ne dépasse pas $${mx}$ mg/L et ne descende pas sous $${mn}$ mg/L. Sa demi-vie est de $${T}$ h.\n\n**Quel est l'intervalle maximal entre deux injections, en heures ?**${calc(1)}`, arr(v, 1),
      'Pendant cet intervalle, la concentration passe du maximum au minimum.', `Résous $${mx}\\,e^{-k\\tau} = ${mn}$, avec $k = \\dfrac{\\ln 2}{${T}}$.`,
      `$e^{-k\\tau} = \\dfrac{${mn}}{${mx}}$, donc $\\tau = \\dfrac{\\ln(${mx}/${mn})}{k} = ${T} \\times \\dfrac{\\ln(${mx}/${mn})}{\\ln 2} ${eg(v, 1)}$ h.\n\nContrôle : la concentration est divisée par $${nb(arr(mx / mn, 2))}$ environ, ce qui représente $${nb(arr(v / T, 2))}$ demi-vies.\n\nEn pratique, on choisit un intervalle plus court et facile à respecter, comme $6$, $8$, $12$ ou $24$ h.`.replace('environ, ce', Number.isInteger(mx / mn * 100) ? ', ce' : 'environ, ce').replace('$ ,', '$,'));
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_pass-06'(tier) {
      return tire(tier, { 1: [centreMarge, plusDeSujets, esDepuisIC], 2: [jugerInterp, icProp, lireForet], 3: [jugerIC, chaineIC, chaineIC, retrouverN, ordreES], 4: [jugerPlan, icDiff, studentIC, plusieursIC] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["pass-06"] = "a943a5";
