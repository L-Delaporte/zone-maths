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
function table2x2() {
    const VP = R(40, 95), FN = R(2, 20), FP = R(5, 60), VN = R(100, 400);
    return { VP, FN, FP, VN };
  }
const tabTex = (a, b, c, d, r1, r2, c1, c2) =>
    `$$\\begin{array}{c|cc} & \\text{${c1}} & \\text{${c2}} \\\\ \\hline \\text{${r1}} & ${a} & ${b} \\\\ \\text{${r2}} & ${c} & ${d} \\end{array}$$`;
Object.assign(DEDICATED, {
'pass-03'(t, id) {
      const fam = t === 1 ? pick(['tab', 'count', 'prev']) : t === 2 ? pick(['tab', 'tab', 'count', 'prev'])
        : t === 3 ? pick(['tab', 'lr', 'bayes']) : pick(['tab', 'lr', 'lr', 'bayes', 'bayes', 'bayes']);
      const F3 = (x) => rd(x, 3).toFixed(3).replace('.', '{,}');
      const F2 = (x) => rd(x, 2).toFixed(2).replace('.', '{,}');
      const opts3 = (ans, cands) => optsMil(ans, cands, 0.005);
      if (fam === 'count') {
        const N = pick([200, 300, 400, 500, 800, 1000, 1200]), sick = Math.random() < 0.5;
        const q = sick ? pick([0.8, 0.85, 0.88, 0.9, 0.92, 0.95]) : pick([0.9, 0.92, 0.95, 0.96, 0.98, 0.99]);
        const ans = Math.round(N * (1 - q));
        return Q(id, t, sick ? 'Faux négatifs attendus' : 'Faux positifs attendus', 'Exploiter la sensibilité ou la spécificité d\'un test',
          `Un test a une ${sick ? 'sensibilité' : 'spécificité'} de $${D(q)}$. On l'applique à $${NB(N)}$ personnes ${sick ? 'atteintes de la maladie' : 'indemnes de la maladie'}. Combien de ${sick ? 'faux négatifs' : 'faux positifs'} peut-on attendre ?`,
          `$${NB(ans)}$`, distinct(ans, [Math.round(N * q), Math.round(N * (1 - q) / 2), Math.round(N * q * (1 - q)), Math.round(N * (1 - q) * 10), 2 * ans]).slice(0, 3).map((v) => `$${NB(v)}$`),
          sick ? 'La sensibilité est la proportion de tests positifs chez les malades.' : 'La spécificité est la proportion de tests négatifs chez les non-malades.',
          sick ? `Parmi les malades, la proportion de tests négatifs est $1 - Se = ${D(rd(1 - q))}$.` : `Parmi les non-malades, la proportion de tests positifs est $1 - Sp = ${D(rd(1 - q))}$.`,
          `$${NB(N)} \\times ${D(rd(1 - q))} = ${NB(ans)}$ ${sick ? 'faux négatifs' : 'faux positifs'} attendus.`, String(ans));
      }
      if (fam === 'prev') {
        const tb = table2x2(), tot = tb.VP + tb.FN + tb.FP + tb.VN, pv = (tb.VP + tb.FN) / tot;
        return Q(id, t, 'Prévalence dans l\'échantillon', 'Lire un tableau de contingence',
          `On a évalué un test diagnostique sur des patients dont le statut est connu :${tabTex(tb.VP, tb.FP, tb.FN, tb.VN, 'Test +', 'Test -', 'Malades', 'Non malades')}Calculer la proportion de malades dans cet échantillon, arrondie au millième.`,
          `$${F3(pv)}$`, opts3(pv, [(tb.VP + tb.FP) / tot, tb.VP / tot, (tb.VP + tb.FN) / (tb.FP + tb.VN), 1 - pv, (tb.VP + tb.FN) / (tb.VP + tb.FN + tb.FP)]),
          'La prévalence dans l\'échantillon est le nombre de malades divisé par l\'effectif total.',
          `Les malades forment la colonne « Malades » : $${tb.VP} + ${tb.FN} = ${tb.VP + tb.FN}$ sur $${tot}$ patients.`,
          `$\\dfrac{${tb.VP + tb.FN}}{${tot}} \\approx ${F3(pv)}$. Attention : $\\dfrac{VP + FP}{N}$ est la proportion de tests positifs, pas la prévalence.`, inp(pv, 3));
      }
      if (fam === 'lr') {
        const se = pick([0.8, 0.85, 0.9, 0.95]), sp = pick([0.8, 0.9, 0.95, 0.98]);
        const pos = Math.random() < 0.6;
        const lr = pos ? se / (1 - sp) : (1 - se) / sp;
        return Q(id, t, 'Rapport de vraisemblance', 'Calculer un rapport de vraisemblance',
          `Un test diagnostique a une sensibilité de $${D(se)}$ et une spécificité de $${D(sp)}$. Calculer son rapport de vraisemblance ${pos ? 'positif $RV^{+}$' : 'négatif $RV^{-}$'}, arrondi au centième.`,
          `$${F2(lr)}$`, (pos ? [se / sp, (1 - sp) / se, (1 - se) / sp, sp / (1 - se), se * (1 - sp)] : [se / (1 - sp), sp / (1 - se), (1 - sp) / (1 - se), (1 - se) * sp, sp / se])
            .map((v) => `$${F2(v)}$`).filter((str, i, arr) => str !== `$${F2(lr)}$` && arr.indexOf(str) === i).slice(0, 3),
          pos ? '$RV^{+} = \\dfrac{P(T^{+} \\mid M)}{P(T^{+} \\mid \\overline{M})}$ : probabilité d\'un test positif chez un malade, divisée par celle chez un non-malade.'
            : '$RV^{-} = \\dfrac{P(T^{-} \\mid M)}{P(T^{-} \\mid \\overline{M})}$ : probabilité d\'un test négatif chez un malade, divisée par celle chez un non-malade.',
          pos ? `Chez un non-malade, le test est positif avec la probabilité $1 - Sp = ${D(rd(1 - sp))}$.` : `Chez un malade, le test est négatif avec la probabilité $1 - Se = ${D(rd(1 - se))}$.`,
          pos ? `$RV^{+} = \\dfrac{Se}{1 - Sp} = \\dfrac{${D(se)}}{${D(rd(1 - sp))}} ${Math.abs(lr - rd(lr, 2)) < 1e-9 ? '=' : '\\approx'} ${F2(lr)}$ : un test positif est d'autant plus informatif que $RV^{+}$ est grand.`
            : `$RV^{-} = \\dfrac{1 - Se}{Sp} = \\dfrac{${D(rd(1 - se))}}{${D(sp)}} ${Math.abs(lr - rd(lr, 2)) < 1e-9 ? '=' : '\\approx'} ${F2(lr)}$ : un test négatif est d'autant plus rassurant que $RV^{-}$ est proche de $0$.`,
          inp(lr, 2));
      }
      if (fam === 'bayes') {
        const vpp = Math.random() < 0.65;
        let se, sp, p, a, b, c, e, ans;
        do {
          se = pick([0.8, 0.9, 0.95, 0.99]); sp = pick([0.9, 0.95, 0.98, 0.99]); p = pick([0.01, 0.02, 0.05, 0.1, 0.2]);
          a = se * p; b = (1 - sp) * (1 - p); c = sp * (1 - p); e = (1 - se) * p;
          ans = vpp ? a / (a + b) : c / (c + e);
        } while (ans >= 0.9985);
        return Q(id, t, vpp ? 'Valeur prédictive positive et prévalence' : 'Valeur prédictive négative et prévalence', 'Calculer une valeur prédictive à partir de la prévalence',
          `Un test de dépistage a une sensibilité de $${D(se)}$ et une spécificité de $${D(sp)}$. On l'applique dans une population où la prévalence de la maladie est $${D(p)}$. Calculer la valeur prédictive ${vpp ? 'positive' : 'négative'} du test dans cette population, arrondie au millième.`,
          `$${F3(ans)}$`, vpp ? opts3(ans, [se, a, a / (a + (1 - sp)), 1 - ans, se / (se + 1 - sp)]) : opts3(ans, [sp, c, c / (c + (1 - se)), 1 - ans, sp / (sp + 1 - se)]),
          vpp ? 'Écrire $VPP = P_{T^{+}}(M) = \\dfrac{P(M \\cap T^{+})}{P(T^{+})}$ et calculer $P(T^{+})$ par la formule des probabilités totales.'
            : 'Écrire $VPN = P_{T^{-}}(\\overline{M}) = \\dfrac{P(\\overline{M} \\cap T^{-})}{P(T^{-})}$ et calculer $P(T^{-})$ par la formule des probabilités totales.',
          vpp ? `$P(M \\cap T^{+}) = ${D(se)} \\times ${D(p)} = ${D(rd(a))}$ et $P(\\overline{M} \\cap T^{+}) = ${D(rd(1 - sp))} \\times ${D(rd(1 - p))}$.`
            : `$P(\\overline{M} \\cap T^{-}) = ${D(sp)} \\times ${D(rd(1 - p))} = ${D(rd(c))}$ et $P(M \\cap T^{-}) = ${D(rd(1 - se))} \\times ${D(p)}$.`,
          vpp ? `$VPP = \\dfrac{${D(rd(a))}}{${D(rd(a))} + ${D(rd(b))}} \\approx ${F3(ans)}$.${p <= 0.05 && ans < 0.5 ? ' À faible prévalence, la $VPP$ reste modeste, même avec un bon test : une bonne partie des tests positifs sont des faux positifs.' : ''}`
            : `$VPN = \\dfrac{${D(rd(c))}}{${D(rd(c))} + ${D(rd(e))}} \\approx ${F3(ans)}$.${p <= 0.05 && ans >= 0.99 ? ' À faible prévalence, la $VPN$ est très proche de $1$.' : ''}`,
          inp(ans, 3));
      }
      const { VP, FN, FP, VN } = table2x2();
      const which = t === 1 ? pick(['Se', 'Sp']) : t === 2 ? pick(['Se', 'Sp', 'VPP']) : pick(['VPP', 'VPN']);
      const val = { Se: VP / (VP + FN), Sp: VN / (VN + FP), VPP: VP / (VP + FP), VPN: VN / (VN + FN) };
      const nm = { Se: 'la sensibilité', Sp: 'la spécificité', VPP: 'la valeur prédictive positive', VPN: 'la valeur prédictive négative' };
      const fm = { Se: `\\dfrac{VP}{VP + FN} = \\dfrac{${VP}}{${VP + FN}}`, Sp: `\\dfrac{VN}{VN + FP} = \\dfrac{${VN}}{${VN + FP}}`,
        VPP: `\\dfrac{VP}{VP + FP} = \\dfrac{${VP}}{${VP + FP}}`, VPN: `\\dfrac{VN}{VN + FN} = \\dfrac{${VN}}{${VN + FN}}` };
      const others = opts3(val[which], [...Object.keys(val).filter((k) => k !== which).map((k) => val[k]), 1 - val[which], VP / (VP + FN + FP + VN), VN / (VP + FN + FP + VN)]);
      const ttl = { Se: 'Sensibilité d\'un test', Sp: 'Spécificité d\'un test', VPP: 'Valeur prédictive positive sur un tableau', VPN: 'Valeur prédictive négative sur un tableau' };
      return Q(id, t, ttl[which], 'Calculer sensibilité, spécificité et valeurs prédictives',
        `On a évalué un test diagnostique sur des patients dont le statut est connu :${tabTex(VP, FP, FN, VN, 'Test +', 'Test -', 'Malades', 'Non malades')}Calculer ${nm[which]} du test, arrondie au millième.`,
        `$${F3(val[which])}$`, others,
        which === 'Se' || which === 'Sp' ? 'Sensibilité et spécificité se lisent en colonne (selon le statut réel).' : 'Les valeurs prédictives se lisent en ligne (selon le résultat du test).',
        `${nm[which].charAt(0).toUpperCase() + nm[which].slice(1)} vaut $${fm[which].split(' = ')[0]}$.`,
        `$${fm[which]} \\approx ${F3(val[which])}$.`, inp(val[which], 3));
    }
});
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
function optsMil(ans, cands, minGap) {
    const f3 = (x) => rd(x, 3).toFixed(3).replace('.', '{,}');
    const out = [], seen = new Set([f3(ans)]);
    const add = (v) => {
      if (out.length >= 3 || !Number.isFinite(v)) return;
      const r = rd(v, 3), str = f3(v);
      if (r > 0 && r < 1 && Math.abs(r - rd(ans, 3)) >= minGap - 1e-9 && !seen.has(str)) { seen.add(str); out.push(`$${str}$`); }
    };
    cands.forEach(add);
    [0.05, -0.05, 0.1, -0.1, 0.02, -0.02, 0.2, -0.2].forEach((d) => add(ans + d));
    return out;
  }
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
'pass-03': []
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
const courbe = (g, f, a, b, c = BLEU) => { const p = []; for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; p.push(`${i ? 'L' : 'M'}${R1(g.X(x))},${R1(g.Y(f(x)))}`); } return `<path d="${p.join(' ')}" fill="none" stroke="${c}" stroke-width="2.4"/>`; };
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const tableau = (a, la, b, lb) => `| ${la} | ${a.map((x) => `$${x}$`).join(' | ')} |\n|${' --- |'.repeat(a.length + 1)}\n| ${lb} | ${b.map((x) => `$${x}$`).join(' | ')} |`;
const MAL = ['une angine à streptocoque', 'une infection urinaire', 'une embolie pulmonaire', 'une maladie cœliaque', 'une carence en fer'];
const completer = () => {
    const M = 10 * rnd(3, 12), NM = 10 * rnd(8, 40), vp = rnd(Math.ceil(M * 0.6), M - 2), fp = rnd(3, Math.floor(NM * 0.35)), N = M + NM;
    const [d, v, why] = pick([['vrais négatifs', NM - fp, `Non-malades : $${N} - ${M} = ${NM}$. Faux positifs : $${vp + fp} - ${vp} = ${fp}$. Vrais négatifs : $${NM} - ${fp} = ${NM - fp}$.`], ['faux négatifs', M - vp, `Un faux négatif est un malade dont le test est négatif : $${M} - ${vp} = ${M - vp}$.`], ['faux positifs', fp, `Un faux positif est un test positif chez un non-malade : $${vp + fp} - ${vp} = ${fp}$.`]]);
    return ex('Compléter le tableau d\'un test', 'Remplir un tableau de contingence', `On évalue un test sur $${N}$ patients. $${M}$ sont malades. Le test est positif chez $${vp + fp}$ patients, dont $${vp}$ malades.\n\n**Combien y a-t-il de ${d} ?**`, v,
      'Place les nombres connus dans un tableau : malades et non-malades en colonnes, test positif et négatif en lignes.', 'Chaque ligne et chaque colonne doit retrouver son total.',
      `${why}\n\n| | Malades | Non-malades | Total |\n| --- | --- | --- | --- |\n| Test $+$ | $${vp}$ | $${fp}$ | $${vp + fp}$ |\n| Test $-$ | $${M - vp}$ | $${NM - fp}$ | $${N - vp - fp}$ |\n| Total | $${M}$ | $${NM}$ | $${N}$ |`, { placeholder: 'Un entier' });
  };
const roc = (points, relie = true) => {
    const g = repere(1, 0.1, 1, 0.1, '1 − Sp', 'Se'), l = [[0, 0], ...points.map((p) => [p[1], p[2]]), [1, 1]];
    let b = g.b + L(g.X(0), g.Y(0), g.X(1), g.Y(1), { c: SOFT, d: '5 4' });
    if (relie) for (let i = 1; i < l.length; i++) b += L(g.X(l[i - 1][0]), g.Y(l[i - 1][1]), g.X(l[i][0]), g.Y(l[i][1]), { c: BLEU, w: 2 });
    points.forEach(([n, x, y]) => { b += dot(g.X(x), g.Y(y), ROUGE) + T(g.X(x) + 13, g.Y(y) + 17, n, { s: 14 }); });
    return svg(g.w, g.h, `Courbe ROC, en abscisse 1 moins la spécificité, en ordonnée la sensibilité. Points : ${points.map(([n, x, y]) => `${n} (${dec(x)} ; ${dec(y)})`).join(', ')}. La diagonale est tracée en pointillés.`, b);
  };
const troisPoints = () => { let a; do { a = [[rnd(1, 2), rnd(4, 6)], [rnd(2, 4), rnd(6, 8)], [rnd(5, 7), rnd(8, 9)]]; } while (!(a[0][0] < a[1][0] && a[1][0] < a[2][0] && a[0][1] < a[1][1] && a[1][1] < a[2][1]) || (a[1][1] - a[0][1]) / (a[1][0] - a[0][0]) <= (a[2][1] - a[1][1]) / (a[2][0] - a[1][0]) || a[0][1] / a[0][0] <= (a[1][1] - a[0][1]) / (a[1][0] - a[0][0])); return a.map(([x, y], i) => ['ABC'[i], x / 10, y / 10]); };
const pointRoc = () => {
    const p = troisPoints(), [n, x, y] = pick(p);
    return ex('Lire un point de la courbe ROC', 'Lire une courbe ROC', `Chaque point de la courbe correspond à un seuil du même dosage.${roc(p)}**Donne le couple (sensibilité ; spécificité) au point ${n}.**`, `(${txt(y)} ; ${txt(1 - x)})`,
      'Une des deux valeurs se lit directement ; l\'autre demande un petit calcul.', 'L\'abscisse est $1 - Sp$, la proportion de faux positifs parmi les non-malades.',
      `Le point ${n} a pour coordonnées $(${nb(x)} ; ${nb(y)})$.\n\nSensibilité : c'est l'ordonnée, $${nb(y)}$.\n\nSpécificité : $1 - ${nb(x)} = ${nb(arr(1 - x, 2))}$.\n\nPlus un point est proche du coin en haut à gauche, meilleur est le compromis.`, { placeholder: '(Se ; Sp)' });
  };
const versCote = () => {
    if (Math.random() < 0.5) { const p = pick([0.2, 0.5, 0.6, 0.75, 0.8, 0.9, 0.95, 0.36, 0.84, 0.98]), c = p / (1 - p); return ex('De la probabilité à la cote', 'Passer d\'une probabilité à une cote', `Après l'examen clinique, un médecin estime à $${nb(p)}$ la probabilité que son patient ait ${pick(MAL)}.\n\n**Quelle est la cote correspondante ?**`, c, 'La cote compare « malade » à « non malade ».', 'Cote $= \\dfrac{p}{1 - p}$.', `$\\dfrac{${nb(p)}}{1 - ${nb(p)}} = \\dfrac{${nb(p)}}{${nb(arr(1 - p, 4))}} = ${nb(arr(c, 6))}$.\n\nUne cote supérieure à $1$ signifie que « malade » est plus probable que « non malade ». Contrairement à une probabilité, une cote peut dépasser $1$.`); }
    const c = pick([0.25, 1.5, 3, 4, 9, 19, 24, 49, 0.6, 7]), p = c / (1 + c);
    return ex('De la cote à la probabilité', 'Passer d\'une cote à une probabilité', `La cote d'un diagnostic (${pick(MAL)}) vaut $${nb(c)}$.\n\n**Quelle est la probabilité de ce diagnostic ?**`, p, 'Une cote de $c$ signifie « $c$ chances pour, contre $1$ ».', '$p = \\dfrac{\\text{cote}}{1 + \\text{cote}}$.', `$p = \\dfrac{${nb(c)}}{1 + ${nb(c)}} = \\dfrac{${nb(c)}}{${nb(c + 1)}} = ${nb(arr(p, 6))}$.\n\nLe dénominateur compte toutes les chances, pour et contre. Contrôle : $\\dfrac{${nb(arr(p, 6))}}{${nb(arr(1 - p, 6))}} = ${nb(c)}$.`);
  };
const jugerContin = () => {
    let vp, fn, fp, vn, M, W, N; do { M = 10 * rnd(4, 20); W = 10 * rnd(10, 60); vp = Math.round(M * rnd(60, 95) / 100); fn = M - vp; vn = Math.round(W * rnd(60, 95) / 100); fp = W - vn; N = M + W; } while (![vp / M, vn / W, vp / (vp + fp), vn / (vn + fn), M / N, (vp + vn) / N].every((x) => clair(100 * x, 0)) || new Set([vp / M, vn / W, vp / (vp + fp), vn / (vn + fn)].map((x) => arr(100 * x))).size < 4);
    const pc = (x) => arr(100 * x), q = (n, d) => `$\\dfrac{${n}}{${d}} ${eg(n / d, 2)}$`;
    return juger('Tableau d\'un test : juger des affirmations', 'Exploiter un tableau de contingence', `On évalue un test dans un service hospitalier. Calculatrice utile ; les pourcentages sont arrondis à l'unité.\n\n| | Malades | Non-malades |\n| --- | --- | --- |\n| Test $+$ | $${vp}$ | $${fp}$ |\n| Test $-$ | $${fn}$ | $${vn}$ |`,
      () => [
        C((y) => `La sensibilité est d'environ $${y}$ %.`, pc(vp / M), [pc(vp / (vp + fp)), pc(vn / W)], `$\\dfrac{VP}{VP + FN}$ : ${q(vp, M)}.`),
        C((y) => `La spécificité est d'environ $${y}$ %.`, pc(vn / W), [pc(vn / (vn + fn)), pc(vp / M)], `$\\dfrac{VN}{VN + FP}$ : ${q(vn, W)}.`),
        C((y) => `Un patient positif du service est malade avec une probabilité d'environ $${y}$ %.`, pc(vp / (vp + fp)), [pc(vp / M), pc(vp / N)], `C'est la valeur prédictive positive : ${q(vp, vp + fp)}.`),
        C((y) => `Un patient négatif du service est indemne avec une probabilité d'environ $${y}$ %.`, pc(vn / (vn + fn)), [pc(vn / W), pc(vn / N)], `C'est la valeur prédictive négative : ${q(vn, vn + fn)}.`),
        C((y) => `La prévalence dans cet échantillon est d'environ $${y}$ %.`, pc(M / N), [pc((vp + fp) / N), pc(M / W)], `${q(M, N)} : on compte tous les malades, quel que soit leur résultat.`),
        P('Dans une population générale où la maladie est plus rare, la valeur prédictive positive serait plus faible.', true, 'La valeur prédictive positive diminue avec la prévalence, à $Se$ et $Sp$ fixées.')
      ], 'Pour chaque proposition, demande-toi à quel groupe on se limite : malades, positifs, ou tout le monde.', '$Se$ et $Sp$ se lisent en colonnes ; $VPP$ et $VPN$ se lisent en lignes.');
  };
const seuilSeries = () => {
    const m = 10, n = pick([5, 10]), c = rnd(20, 30), M = [], W = []; while (M.length < m) M.push(c + rnd(-4, 14)); while (W.length < n) W.push(c + rnd(-14, 4));
    const s = c + rnd(-2, 3), vp = M.filter((x) => x >= s).length, vn = W.filter((x) => x < s).length;
    if (vp < 5 || vp === m || vn / n < 0.5 || vn === n || vp / m === vn / n) return seuilSeries();
    const l = (t) => t.map((x) => `$${x}$`).join(', ');
    return ex('Appliquer un seuil à deux séries', 'Calculer Se et Sp pour un seuil', `Un dosage sanguin (en µg/L) donne les valeurs suivantes.\n\n• Malades : ${l(M)}.\n\n• Non-malades : ${l(W)}.\n\nLe test est dit positif si la valeur est **supérieure ou égale à $${s}$**.\n\n**Donne le couple (sensibilité ; spécificité), en écriture décimale.**`, `(${txt(vp / m)} ; ${txt(vn / n)})`,
      'Compte d\'abord les malades positifs, puis les non-malades négatifs.', '$Se$ : proportion de positifs parmi les malades. $Sp$ : proportion de négatifs parmi les non-malades.',
      `Malades avec une valeur d'au moins $${s}$ : $${vp}$ sur $${m}$, donc $Se = ${nb(vp / m)}$.\n\nNon-malades avec une valeur inférieure à $${s}$ : $${vn}$ sur $${n}$, donc $Sp = ${nb(vn / n)}$.\n\nAbaisser le seuil ferait gagner en sensibilité et perdre en spécificité.`, { placeholder: '(Se ; Sp)' });
  };
const youdenTable = () => {
    let S, Se, Sp, J; do { const d = pick([10, 20, 40, 100]); S = [1, 2, 3, 4].map((i) => d * i); Se = [rnd(93, 99)]; Sp = [rnd(45, 62)]; for (let i = 1; i < 4; i++) { Se.push(Se[i - 1] - rnd(3, 22)); Sp.push(Sp[i - 1] + rnd(5, 18)); } J = Se.map((x, i) => x + Sp[i] - 100); } while (Sp[3] > 99 || Se[3] < 35 || J.filter((x) => x > Math.max(...J) - 2).length > 1);
    const k = J.indexOf(Math.max(...J));
    return ex('Seuil optimal selon Youden', 'Choisir un seuil', `On hésite entre quatre seuils (en ng/mL) pour un dosage.\n\n| Seuil | ${S.map((x) => `$${x}$`).join(' | ')} |\n| --- | --- | --- | --- | --- |\n| $Se$ (%) | ${Se.map((x) => `$${x}$`).join(' | ')} |\n| $Sp$ (%) | ${Sp.map((x) => `$${x}$`).join(' | ')} |\n\n**Quel seuil a le plus grand indice de Youden ?**\n\n*Écrire la valeur du seuil.*`, S[k],
      'Calcule un indice par colonne.', '$J = Se + Sp - 1$, avec des valeurs entre $0$ et $1$ ; en pourcentages, $Se + Sp - 100$.',
      `${S.map((x, i) => `• Seuil $${x}$ : $${nb(Se[i] / 100)} + ${nb(Sp[i] / 100)} - 1 = ${nb(arr(J[i] / 100, 2))}$.`).join('\n\n')}\n\nLe maximum est atteint pour le seuil $${S[k]}$ ng/mL.\n\nCet indice donne le même poids aux deux erreurs. Si manquer un malade est grave, on préfère un seuil plus bas, plus sensible.`);
  };
const jugerPrev = () => {
    let p1, p2, Se, Sp, a, b; const v = (p) => Se * p / (Se * p + (1 - Sp) * (1 - p)), w = (p) => Sp * (1 - p) / (Sp * (1 - p) + (1 - Se) * p);
    do { Se = pick([0.8, 0.85, 0.9, 0.95]); Sp = pick([0.8, 0.85, 0.9, 0.95]); p1 = pick([0.01, 0.02, 0.05]); p2 = pick([0.3, 0.4, 0.5]); a = v(p1); b = v(p2); } while (Se === Sp || !clair(100 * a, 0) || !clair(100 * b, 0) || !clair(1000 * w(p1), 0));
    const pc = (x) => nb(arr(100 * x, 4)), fp = arr(10000 * (1 - p1) * (1 - Sp)), vp = arr(10000 * p1 * Se);
    return juger('Un même test, deux populations : juger des affirmations', 'Évaluer l\'effet de la prévalence', `Un test a une sensibilité de $${pc(Se)}$ % et une spécificité de $${pc(Sp)}$ %. On l'utilise pour un dépistage dans la population générale (prévalence $${pc(p1)}$ %), puis dans un service spécialisé (prévalence $${pc(p2)}$ %). Calculatrice utile.`,
      () => [
        C((y) => `En dépistage, la valeur prédictive positive est d'environ $${y}$ %.`, arr(100 * a), [arr(100 * Se), arr(100 * b)], `Sur $10\\,000$ personnes : $${nb(vp)}$ vrais positifs et $${nb(fp)}$ faux positifs, soit $\\dfrac{${nb(vp)}}{${nb(vp + fp)}} \\approx ${nb(arr(a, 2))}$.`),
        C((y) => `Dans le service, la valeur prédictive positive est d'environ $${y}$ %.`, arr(100 * b), [arr(100 * a), arr(100 * p2)], `$\\dfrac{${nb(Se)} \\times ${nb(p2)}}{${nb(Se)} \\times ${nb(p2)} + ${nb(arr(1 - Sp, 2))} \\times ${nb(1 - p2)}} \\approx ${nb(arr(b, 2))}$.`),
        C((y) => `Sur $10\\,000$ personnes dépistées dans la population générale, on attend $${y}$ faux positifs.`, fp, [arr(10000 * (1 - Sp)), arr(10000 * p1 * (1 - Se))], `$10\\,000 \\times ${nb(1 - p1)} \\times ${nb(arr(1 - Sp, 2))} = ${nb(fp)}$ : seuls les non-malades peuvent donner des faux positifs.`),
        P('Une prévalence plus faible suffit à faire baisser la sensibilité du test.', false, 'La sensibilité se calcule parmi les malades : elle ne dépend pas de la prévalence.'),
        P('La valeur prédictive négative est plus élevée en dépistage que dans le service.', true, 'Quand la maladie est rare, un résultat négatif est presque toujours juste.'),
        P('En dépistage, la plupart des tests positifs concernent des personnes non malades.', a < 0.5, `$VPP \\approx ${nb(arr(a, 2))}$ : la part des faux positifs parmi les positifs est d'environ $${nb(arr(1 - arr(a, 2), 2))}$.`),
        P('Avec une prévalence plus élevée, le rapport de vraisemblance positif du test serait plus grand.', false, '$RV^{+} = \\dfrac{Se}{1 - Sp}$ ne dépend pas de la prévalence.')
      ], 'Raisonne sur $10\\,000$ personnes : combien de malades, combien de positifs dans chaque groupe ?', '$Se$, $Sp$ et $RV$ ne dépendent pas de la prévalence ; $VPP$ et $VPN$, si.');
  };
const chaineVPP = () => {
    let p, Se, Sp, m; do { p = pick([1, 2, 4, 5]); Se = pick([80, 90, 95]); Sp = pick([90, 95, 96, 98]); m = 100 * p; } while (!clair(m * Se / (m * Se + (1e4 - m) * (100 - Sp)), 2));
    return travail({
      sujet: 'valeur prédictive positive', corriger: Math.random() < 0.5 && '**Quelle est la bonne valeur prédictive positive, arrondie au centième ?**',
      intro: `Un test de dépistage ($Se = ${Se}$ %, $Sp = ${Sp}$ %) est appliqué à $10\\,000$ personnes. La prévalence est de $${p}$ %. On calcule la valeur prédictive positive.`,
      etapes: [
        { juste: () => m, dire: (v) => `malades : $${nb(p / 100)} \\times 10\\,000 = ${v[0]}$` },
        { juste: (v) => v[0] * Se / 100, dire: (v) => `vrais positifs : $${nb(Se / 100)} \\times ${v[0]} = ${nb(v[1])}$` },
        { juste: (v) => (1e4 - v[0]) * (100 - Sp) / 100, faux: () => 100 * (100 - Sp), dire: (v, f) => (f ? `faux positifs : $${nb((100 - Sp) / 100)} \\times 10\\,000 = ${nb(v[2])}$` : `faux positifs : $${nb((100 - Sp) / 100)} \\times ${nb(1e4 - v[0])} = ${nb(v[2])}$`), pourquoi: `$1 - Sp$ s'applique aux non-malades seulement : ils sont $10\\,000 - ${m} = ${nb(1e4 - m)}$.` },
        { juste: (v) => v[1] + v[2], faux: (v) => v[2] + v[0], dire: (v, f) => (f ? `dénominateur, faux positifs et malades : $${nb(v[2])} + ${v[0]} = ${nb(v[3])}$` : `dénominateur, tous les positifs : $${nb(v[1])} + ${nb(v[2])} = ${nb(v[3])}$`), pourquoi: 'Le dénominateur est le nombre de tests **positifs** : vrais positifs et faux positifs.' },
        { juste: (v) => arr(v[1] / v[3], 2), dire: (v) => `$VPP = ${nb(v[1])} \\div ${nb(v[3])} ${eg(v[1] / v[3], 2)}$` }
      ],
      indice: 'Vérifie à quel groupe s\'applique chaque pourcentage.', indice2: '$VPP = \\dfrac{VP}{VP + FP}$, avec $FP = (1 - Sp) \\times \\text{non-malades}$.',
      controle: 'La maladie étant rare, la valeur prédictive positive est nettement plus petite que la sensibilité.'
    });
  };
const aucPaires = () => {
    const m = rnd(3, 5), n = rnd(4, 5), tout = melange(Array.from({ length: 26 }, (_, i) => i + 10)), M = [], W = []; let i = 0;
    while (M.length < m) M.push(tout[i++] + 6); while (W.length < n && i < 26) { if (!M.includes(tout[i])) W.push(tout[i]); i++; }
    const c = M.reduce((s, x) => s + W.filter((y) => x > y).length, 0), v = c / (m * n);
    if (v < 0.6 || v > 0.96 || !clair(v, 2)) return aucPaires();
    const l = (t) => t.map((x) => `$${x}$`).join(', ');
    return ex('Aire sous la courbe ROC par les paires', 'Interpréter l\'aire sous la courbe ROC', `Un marqueur est plus élevé, en général, chez les malades.\n\n• Malades : ${l(M)}.\n\n• Non-malades : ${l(W)}.\n\nL'aire sous la courbe ROC est égale à la proportion de paires (un malade, un non-malade) où le malade a la valeur la plus élevée.\n\n**Calcule cette aire.**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
      `Combien de paires peut-on former avec $${m}$ malades et $${n}$ non-malades ?`, 'Pour chaque malade, compte les non-malades qui ont une valeur plus petite.',
      `Il y a $${m} \\times ${n} = ${m * n}$ paires.\n\n${M.map((x) => `• Malade à $${x}$ : au-dessus de $${W.filter((y) => x > y).length}$ non-malade${W.filter((y) => x > y).length > 1 ? 's' : ''}.`).join('\n\n')}\n\nAu total, $${c}$ paires bien rangées : aire $= \\dfrac{${c}}{${m * n}} ${eg(v, 2)}$.\n\nUne aire de $0{,}5$ correspondrait au hasard, une aire de $1$ à une séparation parfaite.`);
  };
const meilleurRV = () => {
    let l; do l = [0, 1, 2].map(() => [pick([0.6, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95]), pick([0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 0.96, 0.98])]); while (new Set(l.map((x) => x[0])).size < 3 || new Set(l.map((x) => x[1])).size < 3 || Math.max(...l.map((x) => x[0])) === l.reduce((a, b) => (a[0] / (1 - a[1]) > b[0] / (1 - b[1]) ? a : b))[0] || l.some((x) => !clair(x[0] / (1 - x[1]), 1)));
    const R = l.map(([a, b]) => arr(a / (1 - b), 1)), k = R.indexOf(Math.max(...R));
    if (R.filter((x) => x === R[k]).length > 1) return meilleurRV();
    return ex('Quel test confirme le mieux ?', 'Comparer des tests', `Pour **confirmer** un diagnostic, on veut un résultat positif aussi convaincant que possible.\n\n| Test | 1 | 2 | 3 |\n| --- | --- | --- | --- |\n| $Se$ | ${l.map((x) => `$${nb(x[0])}$`).join(' | ')} |\n| $Sp$ | ${l.map((x) => `$${nb(x[1])}$`).join(' | ')} |\n\n**Donne le rapport de vraisemblance positif du test à choisir.**${calc(1)}`, R[k],
      'Un résultat positif est convaincant s\'il est rare chez les non-malades.', '$RV^{+} = \\dfrac{Se}{1 - Sp}$ : compare les trois tests.',
      `${l.map(([a, b], i) => `• Test $${i + 1}$ : $\\dfrac{${nb(a)}}{${nb(arr(1 - b, 2))}} ${eg(a / (1 - b), 1)}$.`).join('\n\n')}\n\nLe test $${k + 1}$ est le plus convaincant : $RV^{+} ${eg(l[k][0] / (1 - l[k][1]), 1)}$.\n\nCe n'est pas le plus sensible : pour confirmer, c'est surtout la spécificité qui compte.`);
  };
const ordreRV = () => {
    const neg = Math.random() < 0.5, t = neg ? 'T^{-}' : 'T^{+}', s = neg ? '-' : '+', a = neg ? '(1 - Se)' : 'Se', b = neg ? 'Sp' : '(1 - Sp)';
    return G._orderQuestion({
      titre: 'Démontrer la mise à jour de la cote', competence: 'Ordonner une démonstration', sujet: `On note $p$ la probabilité de la maladie avant le test. On veut démontrer que, après un résultat ${neg ? 'négatif' : 'positif'}, la cote de la maladie est multipliée par $RV^{${s}}$.`,
      etapes: [`Après le résultat, la cote de la maladie est $\\dfrac{P(M \\mid ${t})}{P(\\bar{M} \\mid ${t})}$.`, `Les deux probabilités ont le même dénominateur $P(${t})$, qui se simplifie : la cote vaut $\\dfrac{P(M \\cap ${t})}{P(\\bar{M} \\cap ${t})}$.`, `On calcule ces deux intersections sur l'arbre : la cote vaut $\\dfrac{${a} \\times p}{${b} \\times (1 - p)}$.`, `On sépare en deux facteurs : $\\dfrac{${a.replace(/[()]/g, '')}}{${b.replace(/[()]/g, '')}} \\times \\dfrac{p}{1 - p}$.`, `On reconnaît $RV^{${s}}$ et la cote avant le test, ce qui termine la démonstration.`],
      retenir: 'Le résultat du test et la situation de départ interviennent dans deux facteurs séparés.', indice: 'On écrit d\'abord la définition de la cote après le test.'
    });
  };
const jugerRoc = () => {
    const p = troisPoints(), J = p.map((x) => arr(x[2] - x[1], 2)), i = rnd(0, 2), [n, x, y] = p[i], k = J.indexOf(Math.max(...J));
    if (J.filter((z) => z === J[k]).length > 1 || !clair(y / x, 1)) return jugerRoc();
    return juger('Courbe ROC : juger des affirmations', 'Interpréter une courbe ROC', `Un dosage est élevé chez les malades : le test est positif **au-dessus** du seuil. Chaque point de la courbe correspond à un seuil.${roc(p)}`,
      () => [
        P('Le seuil du point C est plus bas que celui du point A.', true, 'Abaisser le seuil augmente à la fois les vrais et les faux positifs : on se déplace vers la droite et vers le haut.'),
        P('En passant de A à C, on gagne en sensibilité et en spécificité.', false, 'On gagne en sensibilité (ordonnée), mais $1 - Sp$ augmente : on perd en spécificité.'),
        C((z) => `Au point ${n}, le rapport de vraisemblance positif est d'environ $${z}$.`, arr(y / x, 1), [arr(y / (1 - x), 1), arr((1 - y) / x, 1)], `$\\dfrac{Se}{1 - Sp} = \\dfrac{${nb(y)}}{${nb(x)}} ${eg(y / x, 1)}$ : c'est l'ordonnée divisée par l'abscisse.`),
        Ct((z) => `L'indice de Youden est maximal au point ${z}.`, p[k][0], p.map((z) => z[0]).filter((z) => z !== p[k][0]), `$J = Se - (1 - Sp)$ : ${p.map((z, j) => `${z[0]}, $${nb(J[j])}$`).join(' ; ')}. C'est la hauteur au-dessus de la diagonale.`),
        C((z) => `Au point ${n}, le test manque $${z}$ % des malades.`, arr(100 * (1 - y)), [arr(100 * x), arr(100 * y)], `Proportion de faux négatifs parmi les malades : $1 - ${nb(y)} = ${nb(arr(1 - y, 2))}$.`),
        P('Un test dont la courbe serait la diagonale ne vaudrait pas mieux que le hasard.', true, 'Sur la diagonale, un malade et un non-malade ont la même probabilité d\'être positifs.'),
        P('Une aire sous la courbe de $0{,}8$ signifie que $80$ % des patients sont bien classés.', false, 'C\'est la probabilité qu\'un malade tiré au sort ait une valeur plus élevée qu\'un non-malade tiré au sort.')
      ], 'Rappelle-toi ce que mesure chaque axe.', 'Abscisse : faux positifs parmi les non-malades. Ordonnée : vrais positifs parmi les malades.');
  };
const prevPourVPP = () => {
    let Se, Sp, V, p; do { Se = pick([0.8, 0.85, 0.9, 0.95]); Sp = pick([0.8, 0.9, 0.95, 0.96, 0.98]); V = pick([0.5, 0.6, 0.75, 0.8, 0.9]); p = V * (1 - Sp) / (Se * (1 - V) + V * (1 - Sp)); } while (!clair(100 * p, 1));
    const cote = V / (1 - V), RV = Se / (1 - Sp);
    return ex('Prévalence nécessaire', 'Résoudre un problème inverse', `Un test a une sensibilité de $${nb(100 * Se)}$ % et une spécificité de $${nb(arr(100 * Sp, 2))}$ %.\n\n**À partir de quelle prévalence, en pourcentage, sa valeur prédictive positive atteint-elle $${nb(100 * V)}$ % ?**${calc(1)}`, arr(100 * p, 1),
      'Tu connais la situation après le test : remonte à la situation avant le test.', 'Cote après $= RV^{+} \\times$ cote avant.',
      `Cote voulue après le test : $\\dfrac{${nb(V)}}{${nb(arr(1 - V, 2))}} = ${nb(arr(cote, 4))}$.\n\n$RV^{+} = \\dfrac{${nb(Se)}}{${nb(arr(1 - Sp, 2))}} ${eg(RV, 2)}$.\n\nCote avant : $\\dfrac{${nb(arr(cote, 4))}}{RV^{+}} = \\dfrac{${nb(arr(cote, 4))} \\times ${nb(arr(1 - Sp, 2))}}{${nb(Se)}} ${eg(cote / RV, 4)}$.\n\nPrévalence : $\\dfrac{\\text{cote}}{1 + \\text{cote}} ${eg(p, 3)}$, soit $${nb(arr(100 * p, 1))}$ %.\n\nEn dessous, il vaut mieux sélectionner les patients avant de faire le test, par exemple sur les symptômes.`);
  };
const deuxRV = () => {
    let p, a, b, c, v; do { p = pick([0.1, 0.2, 0.25, 0.3, 0.4]); a = pick([2, 3, 4, 5, 6, 8]); b = pick([0.1, 0.2, 0.25, 0.5, 2, 3, 4, 5]); c = p / (1 - p) * a * b; v = c / (1 + c); } while (a === b || !clair(v, 2));
    return ex('Deux résultats à la suite', 'Enchaîner deux mises à jour', `Avant tout examen, la probabilité d'${pick(['une embolie pulmonaire', 'une appendicite', 'une angine à streptocoque'])} est estimée à $${nb(p)}$. Un premier examen est positif ($RV^{+} = ${a}$). Un second examen, indépendant du premier chez les malades comme chez les non-malades, est ${b < 1 ? `négatif ($RV^{-} = ${nb(b)}$)` : `positif ($RV^{+} = ${b}$)`}.\n\n**Quelle est la probabilité de la maladie après les deux examens ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
      'Travaille avec la cote, puis reviens à la probabilité à la fin.', 'Chaque résultat multiplie la cote par son rapport de vraisemblance.',
      `Cote de départ : $\\dfrac{${nb(p)}}{${nb(arr(1 - p, 2))}} ${eg(p / (1 - p), 4)}$.\n\nAprès les deux examens : $\\dfrac{${nb(p)}}{${nb(arr(1 - p, 2))}} \\times ${a} \\times ${nb(b)} ${eg(c, 4)}$.\n\nProbabilité : $\\dfrac{\\text{cote}}{1 + \\text{cote}} ${eg(v, 2)}$.\n\n${b < 1 ? 'Le second résultat, négatif, fait baisser la probabilité.' : 'Deux résultats positifs renforcent la probabilité.'} Le calcul n'est valable que si les deux examens ne se trompent pas pour la même raison.`);
  };
const coutSeuil = () => {
    let N, M, c, l, K; do { N = 1000; M = pick([50, 100, 200, 300]); c = pick([5, 10, 20, 50]); l = [[95, rnd(12, 14) * 5], [rnd(16, 18) * 5, rnd(15, 17) * 5], [rnd(12, 15) * 5, 95]]; K = l.map(([a, b]) => M * (100 - a) / 100 * c + (N - M) * (100 - b) / 100); } while (l[1][0] <= l[2][0] || l[1][1] <= l[0][1] || new Set(K).size < 3 || K.some((x) => x !== G.roundNum(x, 4)));
    const k = K.indexOf(Math.min(...K));
    return ex('Choisir un seuil selon la gravité des erreurs', 'Peser deux types d\'erreurs', `Sur $1\\,000$ patients, $${M}$ sont malades. On attribue $${c}$ points de gravité à chaque malade manqué et $1$ point à chaque fausse alerte. Trois seuils sont possibles.\n\n| Seuil | bas | moyen | haut |\n| --- | --- | --- | --- |\n| $Se$ (%) | ${l.map((x) => `$${x[0]}$`).join(' | ')} |\n| $Sp$ (%) | ${l.map((x) => `$${x[1]}$`).join(' | ')} |\n\n**Quel est le plus petit total de points que l'on puisse attendre ?**`, K[k],
      'Pour chaque seuil, calcule le nombre de faux négatifs et de faux positifs.', `Total $= ${c} \\times FN + FP$, avec $FN = ${M}(1 - Se)$ et $FP = ${N - M}(1 - Sp)$.`,
      `${l.map(([a, b], i) => { const fn = M * (100 - a) / 100, fp = (N - M) * (100 - b) / 100; return `• Seuil ${['bas', 'moyen', 'haut'][i]} : $${nb(fn)}$ malades manqués et $${nb(fp)}$ fausses alertes, soit $${c} \\times ${nb(fn)} + ${nb(fp)} = ${nb(K[i])}$ points.`; }).join('\n\n')}\n\nLe seuil ${['bas', 'moyen', 'haut'][k]} donne le plus petit total : $${nb(K[k])}$ points.\n\nLe bon seuil dépend donc de la prévalence et de la gravité attribuée à chaque erreur, pas seulement de la courbe ROC.`);
  };
const droite = (a, b) => `y = ${nb(a)}x ${b < 0 ? '-' : '+'} ${nb(Math.abs(b))}`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_pass-03'(tier) {
      return tire(tier, { 1: [completer, pointRoc, versCote], 2: [jugerContin, seuilSeries, youdenTable], 3: [jugerPrev, chaineVPP, chaineVPP, aucPaires, meilleurRV, ordreRV], 4: [jugerRoc, prevPourVPP, deuxRV, coutSeuil] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["pass-03"] = "a943a5";
