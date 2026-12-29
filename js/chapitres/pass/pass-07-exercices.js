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
`$${D(zz)}$`, dits(zz, [[-zz, 'Le signe est inversé : quelle valeur retranche-t-on à l\'autre dans la formule ? La valeur observée est-elle au-dessus ou au-dessous de la référence ?'],
[rd((fo - p0) / Math.sqrt(fo * (1 - fo) / nn), 2), 'L\'erreur standard a été calculée avec la fréquence observée $f$. Quelle proportion suppose-t-on vraie sous $H_0$ ?'],
[rd((fo - p0) / Math.sqrt(p0 * (1 - p0)), 3), 'L\'effectif $n$ a été oublié sous la racine carrée.'],
[rd((fo - p0) * nn / Math.sqrt(p0 * (1 - p0)), 2), 'On a divisé par $n$ en dehors de la racine carrée, au lieu de le garder dessous.']]),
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
`$${D(ans)}$`, dits(ans, [[rd(mu0 + (up ? 1 : -1) * 1.96 * ss, 4), 'L\'écart type $\\sigma$ a été utilisé tel quel. Or la moyenne d\'un échantillon varie moins que les valeurs individuelles.'],
[rd(mu0 + (up ? 1 : -1) * ess, 4), 'Cette valeur n\'est qu\'à une erreur standard de $\\mu_0$ : on y trouve $|Z| = 1$. Où se trouve la limite de rejet ?'],
[rd(mu0 + (up ? 1 : -1) * 1.96 * ss / ns, 4), 'L\'écart type a été divisé par $n$, et non par $\\sqrt n$ : cette limite est trop proche de $\\mu_0$.']]),
`La limite de rejet correspond à $Z = ${up ? '' : '-'}1{,}96$ : $\\bar x = \\mu_0 ${up ? '+' : '-'} 1{,}96\\,\\dfrac{\\sigma}{\\sqrt n}$.`,
`$\\dfrac{\\sigma}{\\sqrt n} = \\dfrac{${ss}}{${Math.sqrt(ns)}} = ${D(ess)}$.`,
`$\\dfrac{\\sigma}{\\sqrt n} = ${D(ess)}$ et $1{,}96 \\times ${D(ess)} = ${D(hw)}$, donc on rejette $H_0$ dès que $\\bar x ${up ? '>' : '<'} ${mu0} ${up ? '+' : '-'} ${D(hw)} = ${D(ans)}$ mmHg.`, inp(ans), 'Saisir le nombre seul, en mmHg.');
}
if (t <= 2 || Math.random() < 0.5) {
return Q(id, t, 'Statistique de test', 'Calculer la statistique d\'un test de comparaison d\'une moyenne à une norme',
`Sur $${n}$ patients, la pression artérielle systolique moyenne vaut $\\bar x = ${D(xb)}$ mmHg. On teste $H_0 : \\mu = ${mu0}$, l'écart type étant supposé connu, $\\sigma = ${s}$. Calculer $Z = \\dfrac{\\bar x - \\mu_0}{\\sigma / \\sqrt n}$.`,
`$${D(z)}$`, [[`$${D(-z)}$`, 'Le signe est inversé : quelle valeur retranche-t-on à l\'autre dans la formule ? La valeur observée est-elle au-dessus ou au-dessous de la référence ?'],
[`$${D((xb - mu0) / s, 3)}$`, 'L\'écart a été divisé par l\'écart type $\\sigma$. Par quoi divise-t-on quand il s\'agit d\'une moyenne de $n$ valeurs ?'],
[`$${D((xb - mu0) / (s / n), 3)}$`, 'Au dénominateur, $\\sigma$ a été divisé par $n$, et non par $\\sqrt n$.']],
'Calculer d\'abord l\'erreur standard de la moyenne $\\sigma / \\sqrt n$, puis diviser l\'écart $\\bar x - \\mu_0$ par cette erreur standard.',
`$\\dfrac{\\sigma}{\\sqrt n} = \\dfrac{${s}}{\\sqrt{${n}}} = \\dfrac{${s}}{${Math.sqrt(n)}} = ${D(se, 4)}$.`,
`$\\dfrac{\\sigma}{\\sqrt n} = ${D(se, 4)}$ et $\\bar x - \\mu_0 = ${D(xb)} - ${mu0} = ${D(rd(xb - mu0))}$, donc $Z = \\dfrac{${D(rd(xb - mu0))}}{${D(se, 4)}} = ${D(z)}$.`, inp(z));
}
const cas = R(0, 2), parP = Math.random() < 0.4;
const zc = pick([[0.4, 0.8, 1.1, 1.3, 1.5, 1.7, 1.8, 1.9], [2, 2.1, 2.2, 2.3, 2.4, 2.5], [2.7, 2.8, 2.9, 3, 3.1, 3.2, 3.5]][cas]) * pick([1, -1]);
const pv = pick([[0.06, 0.08, 0.11, 0.14, 0.23, 0.31], [0.012, 0.018, 0.02, 0.024, 0.03, 0.036, 0.041, 0.047], [0.001, 0.002, 0.003, 0.004, 0.006, 0.008]][cas]);
const [quoi, ref] = pick([[`la pression systolique moyenne ($H_0 : \\mu = ${mu0}$, en mmHg)`, 'la moyenne'], [`la glycémie moyenne à jeun ($H_0 : \\mu = ${pick([88, 90, 92, 95])}$, en mg/dL)`, 'la moyenne'], [`la fréquence cardiaque moyenne ($H_0 : \\mu = ${pick([68, 70, 72])}$, en battements par minute)`, 'la moyenne'], [`le taux de guérison ($H_0 : p = ${D(pick([0.6, 0.65, 0.7, 0.8]))}$)`, 'le taux']].slice(0, parP ? 3 : 4));
const C3 = ['On ne rejette $H_0$ à aucun des deux risques', 'On rejette $H_0$ au risque $5\\,\\%$, mais pas au risque $1\\,\\%$', 'On rejette $H_0$ aux deux risques, $5\\,\\%$ et $1\\,\\%$', 'On rejette $H_0$ au risque $1\\,\\%$, mais pas au risque $5\\,\\%$'];
const az = D(Math.abs(zc)), fin = [`${ref} observ${ref === 'le taux' ? 'é' : 'ée'} ne diffère pas significativement de la référence. Cela ne prouve pas que $H_0$ est vraie.`, 'la conclusion dépend du risque choisi, qu\'il faut donc fixer **avant** de voir les données.', 'la différence est significative même au risque le plus exigeant. Cela ne dit pas si elle est importante pour les patients.'][cas];
const q3 = Q(id, t, 'Conclusion d\'un test', 'Conclure un test bilatéral',
parP ? `Un test bilatéral porte sur ${quoi}. La valeur $p$ (ou degré de signification) vaut $${D(pv)}$. Quelle est la conclusion aux risques $5\\,\\%$ et $1\\,\\%$ ?`
: `Un test bilatéral porte sur ${quoi}. La statistique observée vaut $Z = ${D(zc)}$, et $Z$ suit la loi normale centrée réduite sous $H_0$. Les seuils sont $1{,}96$ au risque $5\\,\\%$ et $2{,}576$ au risque $1\\,\\%$. Quelle est la conclusion ?`,
C3[cas], C3.filter((x, i) => i !== cas),
parP ? 'On rejette $H_0$ quand la valeur $p$ est inférieure au risque choisi.' : 'En bilatéral, on compare la valeur absolue de $Z$ à chaque seuil.',
parP ? `Comparer $${D(pv)}$ à $0{,}05$, puis à $0{,}01$.` : `Comparer $${az}$ à $1{,}96$, puis à $2{,}576$.`,
`${parP ? ['$p > 0{,}05$', '$0{,}01 < p < 0{,}05$', '$p < 0{,}01$'][cas] : [`$|Z| = ${az} < 1{,}96$`, `$1{,}96 < |Z| = ${az} < 2{,}576$`, `$|Z| = ${az} > 2{,}576$`][cas]} : ${C3[cas].replace('On', 'on')}. En pratique, ${fin}`, null);
const absurde = 'C\'est impossible : une différence significative au risque $1\\,\\%$ l\'est toujours au risque $5\\,\\%$, moins exigeant.';
const compare = parP ? ['Compare la valeur $p$ à chaque risque : au-dessous du risque, on rejette $H_0$.', `Compare $${D(pv)}$ à $0{,}05$ et à $0{,}01$, en faisant attention aux zéros.`] : ['On rejette $H_0$ quand $|Z|$ dépasse le seuil. Ici, compare $|Z|$ aux deux seuils, l\'un après l\'autre.', `Compare $${az}$ à $1{,}96$ **et** à $2{,}576$.`];
if (Array.isArray(q3.options)) q3.explanations = q3.options.map((o) => { const i = C3.indexOf(o); return i === cas ? null : i === 3 ? absurde : compare[i === 1 || cas === 1 ? 1 : 0]; });
return q3;
}
});
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const dits = (ans, paires, ecrire = D) => paires.filter(([v], i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && paires.findIndex(([w]) => Math.abs(w - v) < 1e-9) === i)
.slice(0, 3).map(([v, m]) => [`$${ecrire(v)}$`, m]);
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
const courbe = (g, f, a, b, c = BLEU) => { const p = []; for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; p.push(`${i ? 'L' : 'M'}${R1(g.X(x))},${R1(g.Y(f(x)))}`); } return `<path d="${p.join(' ')}" fill="none" stroke="${c}" stroke-width="2.4"/>`; };
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const tableau = (a, la, b, lb) => `| ${la} | ${a.map((x) => `$${x}$`).join(' | ')} |\n|${' --- |'.repeat(a.length + 1)}\n| ${lb} | ${b.map((x) => `$${x}$`).join(' | ')} |`;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const frac = (a, b) => { const d = pgcd(a, b); return { t: `${a / d}/${b / d}`, l: `\\dfrac{${a / d}}{${b / d}}` }; };
const PH = (z) => { let u = z, s = z; for (let i = 1; i < 120; i++) { u *= z * z / (2 * i + 1); s += u; } return 0.5 + s * Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); };
const PH3 = (z) => arr(PH(z), 3);
const tabPhi = (l) => { const z = [...new Set(l)].sort((a, b) => a - b); return `| $z$ | ${z.map((x) => `$${nb(x)}$`).join(' | ')} |\n|${' --- |'.repeat(z.length + 1)}\n| $\\Phi(z)$ | ${z.map((x) => `$${nb(PH3(x))}$`).join(' | ')} |`; };
const NORM = [['pression systolique', 'mmHg', [118, 120, 124, 126, 130], [8, 10, 12, 15]], ['glycémie à jeun', 'mg/dL', [85, 88, 90, 92, 95], [5, 6, 8, 10]], ['taille de jeunes femmes', 'cm', [163, 164, 165], [5, 6]], ['masse à la naissance', 'g', [3200, 3300, 3400], [400, 450, 500]], ['concentration en hémoglobine', 'g/L', [134, 138, 142, 150], [8, 10, 12]], ['fréquence cardiaque au repos', 'battements par minute', [68, 70, 72], [6, 8, 10]]];
const cloche = (mu, sg, za, zb, infl) => {
const w = 440, h = 215, X = (z) => 220 + z * 58, Y = (z) => 175 - 140 * Math.exp(-z * z / 2), ligne = (a, b) => { const p = []; for (let i = 0; i <= 60; i++) { const z = a + (b - a) * i / 60; p.push(`${R1(X(z))},${R1(Y(z))}`); } return p; };
let b = ''; if (za !== undefined) b += `<polygon points="${R1(X(za))},175 ${ligne(za, zb).join(' ')} ${R1(X(zb))},175" fill="${BLEU}" fill-opacity="0.25"/>`;
b += `<polyline points="${ligne(-3.5, 3.5).join(' ')}" fill="none" stroke="${BLEU}" stroke-width="2.5"/>` + L(12, 175, 428, 175);
for (let z = -3; z <= 3; z++) b += L(X(z), 171, X(z), 179) + T(X(z), 196, dec(mu + z * sg));
if (infl) b += L(X(0), 175, X(0), Y(0), { c: SOFT, d: '4 4' }) + [-1, 1].map((z) => dot(X(z), Y(z), ROUGE) + L(X(z), 175, X(z), Y(z), { c: SOFT, d: '4 4' })).join('');
const v = (z) => dec(mu + z * sg), zone = za === undefined ? '' : ` La zone coloriée est comprise entre ${za <= -3.5 ? 'le bord gauche' : v(za)} et ${zb >= 3.5 ? 'le bord droit' : v(zb)}.`;
return svg(w, h, `Courbe en cloche symétrique autour de ${v(0)}, axe gradué : ${[-3, -2, -1, 0, 1, 2, 3].map(v).join(', ')}.${infl ? ` Points d'inflexion aux abscisses ${v(-1)} et ${v(1)}.` : ''}${zone}`, b);
};
const zone = () => {
const [v, u, M, S] = pick(NORM), m = pick(M), s = pick(S), [a, b, w, d] = pick([[-1, 1, 0.68, 'C\'est l\'intervalle $[\\mu - \\sigma ; \\mu + \\sigma]$.'], [0, 1, 0.34, 'C\'est la moitié droite de $[\\mu - \\sigma ; \\mu + \\sigma]$ : $0{,}68 \\div 2 = 0{,}34$.'], [-2, 0, 0.475, 'C\'est la moitié gauche de $[\\mu - 2\\sigma ; \\mu + 2\\sigma]$ : $0{,}95 \\div 2 = 0{,}475$.'], [1, 3.5, 0.16, 'À droite de la moyenne, il y a $0{,}5$ ; on retire $0{,}34$ : $0{,}16$.'], [-3.5, 1, 0.84, 'La moitié gauche vaut $0{,}5$ ; on ajoute $0{,}34$ : $0{,}84$.'], [-3.5, -2, 0.025, 'À gauche de la moyenne, il y a $0{,}5$ ; on retire $0{,}475$ : $0{,}025$.'], [-1, 2, 0.815, 'De $\\mu - \\sigma$ à $\\mu$ : $0{,}34$. De $\\mu$ à $\\mu + 2\\sigma$ : $0{,}475$. Total : $0{,}815$.'], [1, 2, 0.135, 'De $\\mu$ à $\\mu + 2\\sigma$ : $0{,}475$. On retire la partie de $\\mu$ à $\\mu + \\sigma$ : $0{,}475 - 0{,}34 = 0{,}135$.']]);
return ex('Aire coloriée sous la cloche', 'Calculer une probabilité par découpage', `La ${v} (en ${u}) suit une loi normale de moyenne $${nb(m)}$ et d'écart type $${s}$. On admet que l'aire entre $\\mu - \\sigma$ et $\\mu + \\sigma$ est $0{,}68$, et celle entre $\\mu - 2\\sigma$ et $\\mu + 2\\sigma$ est $0{,}95$.${cloche(m, s, a, b)}**Quelle est la probabilité représentée par la zone coloriée ?**`, w,
'Repère les bornes de la zone, en nombre d\'écarts types par rapport à la moyenne.', 'La cloche est symétrique : chaque moitié a une aire de $0{,}5$.',
`${d}\n\nLa probabilité cherchée est $${nb(w)}$.\n\nContrôle visuel : la zone coloriée occupe bien ${w < 0.2 ? 'une petite partie' : w > 0.6 ? 'une grande partie' : 'un peu moins de la moitié'} de l'aire totale.`);
};
const manqueEffet = () => {
const N = pick([20, 40, 50, 100, 200]), p = pick([70, 75, 80, 85, 90, 95]); if (!Number.isInteger(N * (100 - p) / 100)) return manqueEffet();
return ex('Études qui manquent un effet réel', 'Interpréter la puissance', `Un médicament A est réellement efficace. $${N}$ équipes l'étudient séparément, chacune avec une puissance de $${p}$ %.\n\n**Combien d'équipes, en moyenne, ne trouveront pas de différence significative ?**`, N * (100 - p) / 100,
'La puissance est la probabilité de détecter un effet qui existe.', 'La probabilité de manquer cet effet est $\\beta = 1 - \\text{puissance}$.',
`$\\beta = 1 - ${nb(p / 100)} = ${nb(arr(1 - p / 100, 2))}$.\n\n$${N} \\times ${nb(arr(1 - p / 100, 2))} = ${N * (100 - p) / 100}$ équipes en moyenne.\n\nElles ne se sont pas trompées dans leurs calculs : c'est le risque de deuxième espèce. Un résultat non significatif ne prouve donc pas l'absence d'effet.`);
};
const fauxAttendus = () => {
const N = pick([20, 40, 60, 80, 100, 200, 400, 500, 1000]), a = pick([1, 5, 10]); if (!Number.isInteger(N * a / 100)) return fauxAttendus();
return ex('Différences trouvées par hasard', 'Interpréter le risque alpha', `On compare $${nb(N)}$ marqueurs sanguins entre deux groupes tirés au sort dans la même population : il n'y a **aucune** vraie différence. Chaque test est fait au risque $\\alpha = ${a}$ %.\n\n**Combien de différences « significatives » attend-on en moyenne ?**`, N * a / 100,
'Que se passe-t-il quand $H_0$ est vraie ?', 'Chaque test rejette $H_0$ à tort avec la probabilité $\\alpha$.',
`$${nb(N)} \\times ${nb(a / 100)} = ${nb(N * a / 100)}$ différence${N * a / 100 > 1 ? 's' : ''} en moyenne.\n\nToutes sont de fausses découvertes. C'est pourquoi une étude qui teste beaucoup de critères doit abaisser son seuil ou confirmer ses résultats sur de nouvelles données.`);
};
const ddlTable = () => {
const [A, B, x] = pick([['groupes sanguins', 'services', 4], ['stades de la maladie', 'traitements', 5], ['classes d\'âge', 'niveaux de douleur', 5]]), l = rnd(2, x), c = rnd(2, 5);
return ex('Degrés de liberté d\'un tableau', 'Déterminer des degrés de liberté', `On étudie le lien entre deux variables qualitatives à l'aide d'un test du khi-deux. Le tableau croise $${l}$ ${A} et $${c}$ ${B}.\n\n**Quel est le nombre de degrés de liberté ?**`, (l - 1) * (c - 1),
'Les totaux des lignes et des colonnes sont fixés.', '$(l - 1)(c - 1)$, sans compter la ligne ni la colonne des totaux.',
`$(${l} - 1) \\times (${c} - 1) = ${(l - 1) * (c - 1)}$.\n\nUne fois ce nombre de cases rempli, toutes les autres se déduisent des totaux. Ce nombre ne dépend pas de l'effectif de l'étude.`);
};
const caseAttendue = () => {
let a, b, c, d, N, E; do { a = 5 * rnd(4, 16); b = 5 * rnd(4, 16); c = 5 * rnd(3, 20); N = a + b; d = N - c; E = a * c / N; } while (d < 15 || a === b || arr(E, 1) !== G.roundNum(E, 8));
return ex('Case attendue sous l\'indépendance', 'Calculer un effectif théorique', `Un essai porte sur $${N}$ patients : $${a}$ ont reçu le médicament A et $${b}$ un placebo. Au total, $${c}$ patients sont guéris.\n\n**Sous l'hypothèse « traitement et guérison sont indépendants », combien de guérisons attend-on dans le groupe du médicament A ?**`, E,
'Si le traitement n\'a pas d\'effet, la proportion de guérisons est la même dans les deux groupes.', '$E = \\dfrac{\\text{total ligne} \\times \\text{total colonne}}{\\text{total général}}$.',
`$E = \\dfrac{${a} \\times ${c}}{${N}} = ${nb(E)}$.\n\nAutre lecture : la proportion globale est $\\dfrac{${c}}{${N}}$, appliquée à $${a}$ patients.\n\nUn effectif théorique est une moyenne attendue : il n'a pas à être entier.`);
};
const jugerP = () => {
const p = pick([0.03, 0.02, 0.04, 0.01]), q = nb(p), pc = nb(arr(100 * p, 2));
return juger('Que dit une valeur p ? Juger des affirmations', 'Interpréter un degré de signification', `Un essai compare un médicament A à un placebo. Le test bilatéral donne $p = ${q}$. Le risque choisi avant l'essai est $\\alpha = 5$ %.`,
() => [
P('On rejette l\'hypothèse nulle au risque $5$ %.', true, `$${q} \\leq 0{,}05$.`),
P(`Si le médicament n'avait aucun effet, on observerait un écart au moins aussi grand avec une probabilité de $${q}$.`, true, 'C\'est la définition de la valeur $p$ : elle est calculée en supposant $H_0$ vraie.'),
P(`Il y a $${pc}$ % de chances que l'hypothèse nulle soit vraie.`, false, 'La valeur $p$ n\'est pas la probabilité de $H_0$ : elle est calculée en supposant $H_0$ vraie.'),
P(`Il y a $${nb(arr(100 - 100 * p, 2))}$ % de chances que le médicament soit efficace.`, false, 'Le complément de $p$ n\'est pas la probabilité que $H_1$ soit vraie.'),
P('Ce résultat montre que l\'effet du médicament est important pour les patients.', false, 'La valeur $p$ ne mesure pas la taille de l\'effet : avec beaucoup de patients, un effet minime devient significatif.'),
P(`Au risque $${p > 0.01 ? 1 : 0.5}$ %, on n'aurait pas rejeté l'hypothèse nulle.`.replace('0.5', '0{,}5'), true, `$${q} > ${p > 0.01 ? '0{,}01' : '0{,}005'}$.`),
P('L\'intervalle de confiance à $95$ % de la différence, obtenu avec le même modèle, ne contient pas $0$.', true, 'Le test bilatéral à $5$ % et l\'intervalle à $95$ % donnent alors la même conclusion.'),
P('Une nouvelle étude identique serait significative à coup sûr.', false, 'Le résultat dépend de l\'échantillon : la puissance est inférieure à $100$ %.'),
P('Un résultat de $p = 0{,}30$ aurait prouvé que le médicament est sans effet.', false, 'Ne pas rejeter $H_0$ n\'est pas la démontrer : l\'essai pouvait manquer de puissance.')
], 'La valeur $p$ se calcule en supposant quelque chose : quoi ?', '$p = P(\\text{écart au moins aussi grand} \\mid H_0 \\text{ vraie})$, et non $P(H_0 \\text{ vraie} \\mid \\text{données})$.');
};
const contribution = () => {
let O, E, v; do { E = pick([8, 10, 12, 15, 16, 20, 25, 30, 40]); O = E + pick([-1, 1]) * rnd(2, 9); v = (O - E) ** 2 / E; } while (O < 1 || !clair(v, 2));
return ex('Contribution d\'une case au khi-deux', 'Calculer un terme du khi-deux', `Dans une case d'un tableau croisé, on observe $${O}$ patients alors que l'hypothèse d'indépendance en prévoit $${E}$.\n\n**Quelle est la contribution de cette case à la statistique du khi-deux ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
'On compare l\'effectif observé et l\'effectif théorique.', '$\\dfrac{(O - E)^{2}}{E}$ : on divise par l\'effectif **théorique**.',
`$\\dfrac{(${O} - ${E})^{2}}{${E}} = \\dfrac{${(O - E) ** 2}}{${E}} ${eg(v, 2)}$.\n\nL'écart est élevé au carré : un manque et un excès de patients comptent de la même façon. Une grande contribution montre où se trouve le lien entre les variables.`);
};
const deuxCloches = () => {
const [b, z] = pick([[20, 0.84], [10, 1.28], [30, 0.52], [16, 1], [40, 0.25], [5, 1.645]]), c = 1.96, d = c + z, w = 440, h = 215, X = (x) => 110 + x * 48, Y = (x, m) => 170 - 135 * Math.exp(-((x - m) ** 2) / 2);
const li = (m, u, v) => { const p = []; for (let i = 0; i <= 50; i++) { const x = u + (v - u) * i / 50; p.push(`${R1(X(x))},${R1(Y(x, m))}`); } return p.join(' '); };
const zone = (m, u, v, col) => `<polygon points="${R1(X(u))},170 ${li(m, u, v)} ${R1(X(v))},170" fill="${col}" fill-opacity="0.3"/>`, al = 2.5;
let t = zone(0, c, 3.4, ROUGE) + zone(d, d - 3.2, c, BLEU) + `<polyline points="${li(0, -2.2, 3.4)}" fill="none" stroke="${ROUGE}" stroke-width="2"/><polyline points="${li(d, d - 3.2, d + 2.8)}" fill="none" stroke="${BLEU}" stroke-width="2"/>` + L(4, 170, 436, 170) + L(X(c), 14, X(c), 176, { w: 2, d: '5 4' });
t += T(X(0), 188, 'sans effet') + T(X(d), 188, 'avec effet') + T(X(c), 206, 'seuil') + T(X(c) - 32, 158, `${b} %`, { s: 13 }) + T(X(c) + 28, 142, `${dec(al)} %`, { s: 12 });
const q = Math.random() < 0.6;
return ex(q ? 'Lire la puissance sur deux cloches' : 'Lire le risque bêta sur deux cloches', 'Interpréter les risques d\'erreur', `La courbe de gauche donne la loi de la statistique de test si le traitement est sans effet ($H_0$), celle de droite s'il a l'effet attendu ($H_1$). On rejette $H_0$ à droite du seuil.${svg(w, h, `Deux courbes en cloche. Gauche : sans effet. Droite : avec effet. Seuil vertical entre les deux. Aire sous la courbe de gauche, à droite du seuil : ${dec(al)} %. Aire sous la courbe de droite, à gauche du seuil : ${b} %.`, t)}**${q ? 'Quelle est la puissance du test, en pourcentage ?' : 'Quel est le risque de deuxième espèce $\\beta$, en pourcentage ?'}**`, q ? 100 - b : b,
`${q ? 'La puissance' : 'Le risque $\\beta$'} se lit sur la courbe de droite, celle où l'effet existe.`, 'À gauche du seuil, on ne rejette pas $H_0$ ; à droite, on la rejette.',
`Si l'effet existe, la statistique suit la courbe de droite. Une aire de $${b}$ % se trouve à gauche du seuil : on y manque l'effet, c'est $\\beta = ${b}$ %.\n\n${q ? `La puissance est l'aire restante : $100 - ${b} = ${100 - b}$ %.` : `La puissance vaut $100 - ${b} = ${100 - b}$ %.`}\n\nL'autre aire, $${nb(al)}$ %, est le risque de rejeter $H_0$ à tort de ce côté. Déplacer le seuil vers la gauche diminuerait $\\beta$, mais augmenterait $\\alpha$.`);
};
const choisirTest = () => juger('Quel test choisir ? Juger des propositions', 'Choisir un test statistique', 'Une équipe prépare l\'analyse de plusieurs études et associe un test à chacune.',
() => [
P('Comparer le pourcentage de guérisons dans deux groupes de $200$ patients : test du khi-deux.', true, 'Deux variables qualitatives (groupe, guérison) et de grands effectifs.'),
P('Comparer la pression moyenne de deux groupes indépendants de $80$ patients : test $Z$ de comparaison de deux moyennes.', true, 'Variable quantitative, deux groupes indépendants, grands échantillons.'),
P('Comparer la fréquence cardiaque des mêmes $12$ sujets avant et après un effort : test de Student apparié.', true, 'Chaque sujet est son propre témoin : on teste la moyenne des différences, supposées normales.'),
P('Comparer le poids moyen à la naissance de $100$ nouveau-nés à la moyenne nationale connue : test d\'une moyenne par rapport à une référence.', true, 'Un seul échantillon, comparé à une valeur fixée.'),
P('Rechercher un lien entre groupe sanguin (A, B, AB, O) et une maladie : khi-deux à $3$ degrés de liberté.', true, 'Tableau à $4$ colonnes et $2$ lignes : $(4 - 1)(2 - 1) = 3$.'),
P('Comparer la glycémie des mêmes $15$ patients avant et après un traitement : test de Student pour deux groupes indépendants.', false, 'Les deux séries viennent des mêmes patients : il faut un test apparié.'),
P('Comparer deux groupes de $10$ patients sur un score très dissymétrique : test $Z$ de deux moyennes.', false, 'Petits effectifs et distribution non normale : on utilise plutôt un test sur les rangs.'),
P('Comparer un pourcentage de rechutes entre deux groupes quand un effectif théorique vaut $2$ : test du khi-deux.', false, 'La condition n\'est pas remplie : tous les effectifs théoriques doivent être au moins égaux à $5$.'),
P('Comparer les durées moyennes de séjour de deux services de $60$ patients : test du khi-deux.', false, 'La durée est quantitative : on compare des moyennes, pas des effectifs.'),
P('Rechercher un lien entre deux variables en faisant un khi-deux sur un tableau de pourcentages.', false, 'Le khi-deux se calcule sur des effectifs : les pourcentages perdent la taille de l\'échantillon.')
], 'Pour chaque étude : variable qualitative ou quantitative ? Groupes indépendants ou appariés ? Quels effectifs ?', 'Effectifs dans un tableau : khi-deux. Moyennes : test $Z$ ou de Student. Mêmes sujets : test apparié.');
const jugerTest = () => {
let m0, s, n, m, es, z; do { m0 = pick([70, 80, 100, 120, 140]); s = pick([8, 10, 12, 15, 18, 20]); n = pick([36, 64, 100, 144, 225]); m = m0 + pick([-1, 1]) * rnd(1, 6); es = s / Math.sqrt(n); z = (m - m0) / es; } while (arr(es, 2) !== G.roundNum(es, 8) || !clair(z, 2) || Math.abs(Math.abs(z) - 1.96) < 0.1 || Math.abs(Math.abs(z) - 2.58) < 0.1 || Math.abs(z) > 5);
const Z = Math.abs(z), r = Z > 1.96;
return juger('Tester une moyenne : juger des affirmations', 'Mener un test bilatéral', `La moyenne de référence d'un paramètre est $\\mu_0 = ${m0}$. Chez $${n}$ patients tirés au sort, on trouve une moyenne de $${m}$ et un écart type $s = ${s}$. On fait un test bilatéral. Calculatrice utile.`,
() => [
C((y) => `L'erreur standard de la moyenne est $${y}$.`, es, [s, arr(s / n, 3)], `$\\dfrac{${s}}{\\sqrt{${n}}} = ${nb(es)}$.`),
C((y) => `La statistique de test vaut environ $${y}$.`, arr(z, 2), [arr((m - m0) / s, 2), arr(z * 2, 2)], `$Z = \\dfrac{${m} - ${m0}}{${nb(es)}} ${eg(z, 2)}$.`),
P('On rejette $H_0$ au risque $5$ %.', r, `$|Z| ${eg(Z, 2)}$, ${r ? 'supérieur' : 'inférieur'} à $1{,}96$.`),
P('On rejette $H_0$ au risque $1$ %.', Z > 2.58, `$|Z| ${eg(Z, 2)}$, ${Z > 2.58 ? 'supérieur' : 'inférieur'} à $2{,}58$.`),
P(`L'intervalle de confiance à $95$ % de la moyenne contient $${m0}$.`, !r, `${r ? 'On rejette' : 'On ne rejette pas'} « $\\mu = ${m0}$ » au risque $5$ % : la valeur est ${r ? 'hors de' : 'dans'} l'intervalle.`),
P('Avec quatre fois plus de patients et les mêmes moyenne et écart type, $Z$ serait multipliée par $2$.', true, 'L\'erreur standard serait divisée par $\\sqrt{4} = 2$.'),
P(`L'hypothèse nulle est « la moyenne de l'échantillon vaut $${m0}$ ».`, false, `Elle porte sur la population : $\\mu = ${m0}$. La moyenne de l'échantillon, elle, est connue : $${m}$.`)
], 'Calcule d\'abord l\'erreur standard, puis la statistique.', '$Z = \\dfrac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}$, comparée à $1{,}96$ (risque $5$ %) ou à $2{,}58$ (risque $1$ %).');
};
const zDeuxProp = () => {
let n1, n2, a, b, f, z; do { n1 = pick([100, 150, 200, 250, 300]); n2 = pick([100, 150, 200, 250, 300]); a = arr(n1 * rnd(15, 60) / 100); b = arr(n2 * rnd(15, 60) / 100); f = (a + b) / (n1 + n2); z = (a / n1 - b / n2) / Math.sqrt(f * (1 - f) * (1 / n1 + 1 / n2)); } while (z < 0.8 || z > 4.5 || !clair(z, 2) || arr(f, 3) !== G.roundNum(f, 8) || Math.abs(z - 1.96) < 0.08 || arr(a / n1, 3) !== a / n1 || arr(b / n2, 3) !== b / n2);
return ex('Comparer deux proportions', 'Mener un test sur deux proportions', `Dans un essai, $${a}$ patients sur $${n1}$ sont soulagés avec le médicament A, et $${b}$ sur $${n2}$ avec le placebo.\n\n**Calcule la statistique $Z$ du test d'égalité des deux proportions (médicament A moins placebo).**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(z, 2),
'Sous $H_0$, les deux groupes ont la même proportion : estime-la en réunissant tous les patients.', '$Z = \\dfrac{f_1 - f_2}{\\sqrt{f(1 - f)\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}$, où $f$ est la proportion commune.',
`Proportions : $f_1 = \\dfrac{${a}}{${n1}} = ${nb(a / n1)}$ et $f_2 = \\dfrac{${b}}{${n2}} = ${nb(b / n2)}$.\n\nProportion commune : $f = \\dfrac{${a} + ${b}}{${n1} + ${n2}} = ${nb(f)}$.\n\nErreur standard : $\\sqrt{${nb(f)} \\times ${nb(arr(1 - f, 4))} \\times \\left(\\frac{1}{${n1}} + \\frac{1}{${n2}}\\right)} ${eg(Math.sqrt(f * (1 - f) * (1 / n1 + 1 / n2)), 4)}$.\n\n$Z = \\dfrac{${nb(a / n1)} - ${nb(b / n2)}}{\\text{erreur standard}} ${eg(z, 2)}$.\n\n${z > 1.96 ? '$Z > 1{,}96$ : la différence est significative au risque $5$ % (test bilatéral).' : '$Z < 1{,}96$ : la différence n\'est pas significative au risque $5$ % (test bilatéral).'}`);
};
const apparie = () => {
let d, n, m, s, t; do { n = 5; d = Array.from({ length: n }, () => rnd(-3, 12)); m = d.reduce((a, b) => a + b, 0) / n; s = Math.sqrt(d.reduce((a, b) => a + (b - m) ** 2, 0) / (n - 1)); t = m / (s / Math.sqrt(n)); } while (!Number.isInteger(m) || m < 2 || s < 1.5 || !clair(t, 2) || t > 9 || Math.abs(t - 2.78) < 0.1 || d.includes(0));
const av = d.map(() => 2 * rnd(66, 80)), ap = av.map((x, i) => x - d[i]), S = d.reduce((a, b) => a + (b - m) ** 2, 0);
return ex('Avant et après, chez les mêmes patients', 'Mener un test apparié', `On mesure la pression systolique (en mmHg) de $5$ patients avant et après un mois de traitement par le médicament A. Les différences suivent une loi normale.\n\n| Patient | 1 | 2 | 3 | 4 | 5 |\n| --- | --- | --- | --- | --- | --- |\n| Avant | ${av.map((x) => `$${x}$`).join(' | ')} |\n| Après | ${ap.map((x) => `$${x}$`).join(' | ')} |\n\n**Calcule la statistique $t$ du test apparié (différences avant moins après).**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(t, 2),
'Remplace les deux séries par une seule : celle des différences.', '$t = \\dfrac{\\bar{d}}{s_d/\\sqrt{n}}$, où $s_d$ est l\'écart type des différences (diviseur $n - 1$).',
`Différences : ${d.map((x) => `$${x}$`).join(', ')}. Leur moyenne est $\\bar{d} = ${m}$.\n\nSomme des carrés des écarts à $${m}$ : $${S}$, donc $s_d = \\sqrt{\\dfrac{${S}}{4}} ${eg(s, 3)}$.\n\n$t = \\dfrac{${m}}{s_d/\\sqrt{5}} ${eg(t, 2)}$, à comparer à $2{,}78$ ($4$ degrés de liberté, risque $5$ %) : la baisse ${t > 2.78 ? 'est' : 'n\'est pas'} significative.\n\nTraiter les deux séries comme indépendantes ferait perdre l'avantage de l'appariement : chaque patient est son propre témoin. Sans groupe témoin, une baisse peut aussi venir d'une autre cause que le médicament.`);
};
const chaineTest = () => {
const [s1, n1, s2, n2, es] = pick([[12, 100, 16, 100, 2], [15, 100, 20, 100, 2.5], [16, 100, 12, 100, 2], [9, 100, 12, 100, 1.5], [18, 100, 24, 100, 3]]), k = pick([1.5, 2, 2.4, 3, 1.2]), d = arr(es * k, 3), m2 = pick([120, 125, 130, 140]);
if (!Number.isInteger(d)) return chaineTest();
return travail({
sujet: 'comparaison de deux moyennes', corriger: Math.random() < 0.5 && '**Quelle est la bonne valeur de $Z$ ?**',
intro: `Deux groupes indépendants de $100$ patients : moyenne $${m2 + d}$ et écart type $${s1}$ dans le premier, moyenne $${m2}$ et écart type $${s2}$ dans le second. On calcule la statistique $Z$ de comparaison des moyennes.`,
etapes: [
{ juste: () => arr(s1 * s1 / 100, 4), faux: () => arr(s1 / 100, 4), dire: (v, f) => (f ? `variance de la première moyenne : $${s1} \\div 100 = ${nb(v[0])}$` : `variance de la première moyenne : $${s1}^{2} \\div 100 = ${nb(v[0])}$`), pourquoi: 'On divise la **variance**, $s^{2}$, par l\'effectif, et non l\'écart type.' },
{ juste: () => arr(s2 * s2 / 100, 4), dire: (v) => `variance de la seconde moyenne : $${s2}^{2} \\div 100 = ${nb(v[1])}$` },
{ juste: (v) => arr(Math.sqrt(v[0] + v[1]), 3), faux: (v) => arr(v[0] + v[1], 3), dire: (v, f) => (f ? `erreur standard de la différence : $${nb(v[0])} + ${nb(v[1])} = ${nb(v[2])}$` : `erreur standard de la différence : $\\sqrt{${nb(v[0])} + ${nb(v[1])}} ${eg(Math.sqrt(v[0] + v[1]), 3)}$`), pourquoi: 'La somme des variances est une variance : il manque la **racine carrée**.' },
{ juste: (v) => arr(d / v[2], 2), faux: (v) => arr(d / (s1 + s2), 2), dire: (v, f) => (f ? `$Z = ${d} \\div (${s1} + ${s2}) ${eg(d / (s1 + s2), 2)}$` : `$Z = ${d} \\div ${nb(v[2])} ${eg(d / v[2], 2)}$`), pourquoi: 'On divise par l\'erreur standard de la différence, pas par la somme des écarts types.' }
],
indice: 'Vérifie si chaque ligne manipule une variance ou un écart type.', indice2: '$Z = \\dfrac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{\\frac{s_1^{2}}{n_1} + \\frac{s_2^{2}}{n_2}}}$.',
controle: `$|Z| = ${nb(k)}$, ${k > 1.96 ? 'supérieur à $1{,}96$ : la différence est significative au risque $5$ %' : 'inférieur à $1{,}96$ : la différence n\'est pas significative au risque $5$ %'}.`
});
};
const ordreTest = () => (Math.random() < 0.5 ? G._orderQuestion({
titre: 'Conduire un test dans le bon ordre', competence: 'Ordonner une démarche', sujet: 'On veut savoir si un médicament A modifie la glycémie moyenne, au risque $5$ %.',
etapes: ['On formule $H_0$ (« pas de modification de la moyenne ») et $H_1$ (« modification »), et on fixe $\\alpha = 5$ %.', 'On recueille les données prévues, puis on vérifie les conditions du test.', 'En supposant $H_0$ vraie, on calcule la statistique de test.', 'On la compare au seuil correspondant à $\\alpha$ et on décide de rejeter ou non $H_0$.', 'On interprète cette décision : taille de l\'effet, intervalle de confiance, intérêt pour les patients.'],
retenir: 'Choisir $H_1$ ou $\\alpha$ après avoir vu les données fausse le risque d\'erreur.', indice: 'Les hypothèses et le risque se fixent avant de voir les données.'
}) : G._orderQuestion({
titre: 'Rédiger un test du khi-deux', competence: 'Ordonner une démarche', sujet: 'Un tableau à $2$ lignes et $2$ colonnes croise un traitement et une guérison. On teste leur indépendance au risque $5$ %.',
etapes: ['On pose $H_0$ : le traitement et la guérison sont indépendants.', 'Sous $H_0$, on calcule les effectifs théoriques à partir des totaux.', 'On vérifie que tous ces effectifs théoriques sont au moins égaux à $5$.', 'On additionne les quatre termes $\\dfrac{(O - E)^{2}}{E}$.', 'On compare la somme à $3{,}84$ ($1$ degré de liberté) et on conclut.'],
retenir: 'La condition porte sur les effectifs théoriques, pas sur les effectifs observés.', indice: 'La condition ne peut être vérifiée qu\'après un premier calcul.'
}));
const jugerPuissance = () => {
const a = pick([80, 90]);
return juger('Risques et puissance : juger des affirmations', 'Relier alpha, bêta et puissance', `Un essai est prévu avec un risque $\\alpha = 5$ % (bilatéral) et une puissance de $${a}$ % pour détecter une baisse moyenne de $5$ mmHg.`,
() => [
P(`Si la vraie baisse est de $5$ mmHg, l'essai a $${100 - a}$ % de risque de ne pas la détecter.`, true, `$\\beta = 1 - ${nb(a / 100)} = ${nb(arr(1 - a / 100, 2))}$.`),
P('Si le médicament n\'a aucun effet, l\'essai a $5$ % de risque de conclure à une différence.', true, 'C\'est la définition du risque $\\alpha$.'),
P('Si la vraie baisse est de $8$ mmHg, la puissance est plus élevée.', true, 'Un effet plus grand est plus facile à détecter.'),
P('Si la vraie baisse est de $2$ mmHg, la puissance est la même, puisqu\'elle est fixée par le protocole.', false, 'La puissance dépend de l\'effet réel : elle est plus faible pour un effet plus petit.'),
P('Passer à $\\alpha = 1$ % avec le même effectif augmenterait la puissance.', false, 'Le seuil deviendrait plus exigeant : on détecterait moins souvent un vrai effet.'),
P('Inclure davantage de patients augmenterait la puissance sans changer $\\alpha$.', true, 'L\'erreur standard diminue, donc un même effet donne une statistique plus grande.'),
P('$\\alpha + \\beta = 1$.', false, '$\\alpha$ se calcule quand $H_0$ est vraie et $\\beta$ quand $H_1$ est vraie : leur somme n\'a pas à valoir $1$.'),
P(`Si l'essai est significatif, le médicament a $${a}$ % de chances d'être efficace.`, false, 'La puissance est une probabilité calculée en supposant l\'effet réel, pas la probabilité que l\'effet soit réel.'),
P('Une mesure plus précise de la pression, donc moins dispersée, augmenterait la puissance.', true, 'Diminuer $\\sigma$ diminue l\'erreur standard.')
], 'Pour chaque phrase, demande-toi si l\'on suppose que l\'effet existe ou non.', '$\\alpha = P(\\text{rejeter } H_0 \\mid H_0)$ et puissance $= P(\\text{rejeter } H_0 \\mid H_1)$.');
};
const puissCalc = () => {
let s, n, es, d, z, v; do { s = pick([10, 12, 15, 16, 20]); n = pick([25, 36, 64, 100, 144]); es = s / Math.sqrt(n); d = rnd(2, 9); z = d / es - 1.645; v = PH(z); } while (arr(es, 2) !== G.roundNum(es, 8) || arr(d / es, 2) !== G.roundNum(d / es, 8) || !clair(v, 2) || v < 0.3 || v > 0.98 || z < 0.05);
const zz = arr(z, 2), t = arr(d / es, 2);
if (arr(PH3(zz), 2) !== arr(v, 2) || arr(1.645 * es, 3) !== arr(1.645 * es, 5)) return puissCalc();
return ex('Calculer la puissance d\'un test', 'Calculer une puissance', `Une variable a pour écart type $\\sigma = ${s}$. Avec $${n}$ patients, on teste $H_0$ : $\\mu = 0$ contre $H_1$ : $\\mu > 0$ au risque $5$ % : on rejette $H_0$ si $Z = \\dfrac{\\bar{X}}{\\sigma/\\sqrt{n}} > 1{,}645$.\n\n${tabPhi([zz, arr(zz + 0.4, 2), 1.645])}\n\n**Quelle est la puissance du test si la vraie moyenne est $\\mu = ${d}$ ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
'Si $\\mu = ' + d + '$, quelle est la loi de $Z$ ?', `$Z$ suit alors une loi normale d'écart type $1$, centrée sur $\\dfrac{${d}}{\\sigma/\\sqrt{n}}$.`,
`Erreur standard : $\\dfrac{${s}}{\\sqrt{${n}}} = ${nb(es)}$.\n\nSi $\\mu = ${d}$, $Z$ suit une loi normale de moyenne $\\dfrac{${d}}{${nb(es)}} = ${nb(t)}$ et d'écart type $1$.\n\nPuissance : $P(Z > 1{,}645) = 1 - \\Phi(1{,}645 - ${nb(t)}) = \\Phi(${nb(arr(t - 1.645, 3))}) \\approx ${nb(arr(v, 2))}$.\n\nLe risque de manquer cet effet est donc d'environ $${nb(arr(1 - arr(v, 2), 2))}$. On ${v >= 0.8 ? 'atteint' : 'n\'atteint pas'} la puissance de $80$ % souvent visée.`);
};
const nMini = () => {
const [z, p] = pick([[0.84, 80], [1.28, 90]]), s = pick([8, 10, 12, 15, 20]), d = pick([2, 3, 4, 5]), x = ((1.96 + z) * s / d) ** 2;
if (x < 12 || Math.abs(x - Math.round(x)) < 0.02) return nMini();
const n = Math.ceil(x);
return ex('Nombre de patients pour une puissance donnée', 'Planifier un essai', `On veut tester si un médicament A modifie une moyenne connue, avec un risque $\\alpha = 5$ % (bilatéral) et une puissance de $${p}$ %. L'écart type est $${s}$ et l'on veut détecter un écart de $${d}$ unités. L'effectif minimal vérifie $n \\geq \\left(\\dfrac{(1{,}96 + ${nb(z)})\\,\\sigma}{\\delta}\\right)^{2}$.\n\n**Combien de patients faut-il au minimum ?**\n\n*Calculatrice utile.*`, n,
'Repère $\\sigma$ et $\\delta$ dans l\'énoncé.', 'Calcule le quotient, élève-le au carré, puis arrondis à l\'entier supérieur.',
`$\\dfrac{(1{,}96 + ${nb(z)}) \\times ${s}}{${d}} = \\dfrac{${nb(arr(1.96 + z, 2))} \\times ${s}}{${d}} ${eg((1.96 + z) * s / d, 3)}$.\n\nAu carré : environ $${nb(arr(x, 2))}$, donc $n = ${n}$ patients.\n\nOn arrondit toujours vers le haut : avec un patient de moins, la puissance visée ne serait pas atteinte. Détecter un écart deux fois plus petit demanderait environ quatre fois plus de patients.`, { placeholder: 'Un entier' });
};
const bonferroni = () => {
const k = pick([4, 5, 8, 10, 20, 25]), v = 5 / k, w = 1 - 0.95 ** k, a = Math.random() < 0.5; if (!clair(w, 2)) return bonferroni();
return a ? ex('Corriger un seuil pour plusieurs tests', 'Corriger des tests multiples', `Un essai compare deux groupes sur $${k}$ critères. On veut que le risque de déclarer au moins une différence à tort, sur l'ensemble des tests, ne dépasse pas $5$ %. On utilise la correction de Bonferroni.\n\n**À quel risque, en pourcentage, faut-il faire chaque test ?**`, v, 'On répartit le risque total entre tous les tests.', 'Bonferroni : on divise $\\alpha$ par le nombre de tests.',
`$\\dfrac{5}{${k}} = ${nb(v)}$ %.\n\nSans correction, si les tests étaient indépendants, le risque d'au moins une fausse découverte serait $1 - 0{,}95^{${k}} \\approx ${nb(arr(w, 2))}$.\n\nLa correction a un prix : chaque test, plus exigeant, a moins de puissance. Mieux vaut choisir un seul critère principal avant l'essai.`)
: ex('Risque global de plusieurs tests', 'Mesurer l\'effet des tests multiples', `Un essai compare deux groupes sur $${k}$ critères indépendants, chacun au risque $5$ %. Le traitement n'a aucun effet.\n\n**Quelle est la probabilité de trouver au moins une différence « significative » ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(w, 2), 'Calcule d\'abord la probabilité de n\'en trouver aucune.', 'Les tests sont indépendants : $0{,}95$ élevé à la puissance du nombre de tests, puis le contraire.',
`Aucune fausse découverte : $0{,}95^{${k}}$.\n\nAu moins une : $1 - 0{,}95^{${k}} \\approx ${nb(arr(w, 2))}$.\n\nMettre en avant le seul critère « significatif » parmi $${k}$ est donc trompeur. Avec la correction de Bonferroni, chaque test se ferait au risque de $${nb(v)}$ %.`);
};
const khi2 = () => {
let a, b, c, d, N, k; do { [a, b, c, d] = [rnd(6, 45), rnd(6, 45), rnd(6, 45), rnd(6, 45)]; const x = pick([40, 50, 60, 80]), y = pick([40, 50, 60, 80]); b = x - a; d = y - c; N = x + y; k = b > 0 && d > 0 ? N * (a * d - b * c) ** 2 / ((a + b) * (c + d) * (a + c) * (b + d)) : 0; } while (b < 5 || d < 5 || k < 0.8 || k > 14 || !clair(k, 2) || Math.abs(k - 3.84) < 0.15 || Math.min((a + b) * (a + c), (a + b) * (b + d), (c + d) * (a + c), (c + d) * (b + d)) / N < 5 || arr((a + b) * (a + c) / N, 2) !== G.roundNum((a + b) * (a + c) / N, 8));
const E = [(a + b) * (a + c) / N, (a + b) * (b + d) / N, (c + d) * (a + c) / N, (c + d) * (b + d) / N].map((x) => arr(x, 4)), e = Math.abs(a - E[0]);
return ex('Khi-deux complet sur quatre cases', 'Mener un test du khi-deux', `Un essai compare deux traitements.\n\n| | Guéris | Non guéris |\n| --- | --- | --- |\n| Médicament A | $${a}$ | $${b}$ |\n| Médicament B | $${c}$ | $${d}$ |\n\n**Calcule la statistique du khi-deux, sans correction de continuité.**\n\n*Calculatrice utile. Garder les valeurs exactes jusqu'au bout, puis arrondir au centième.*`, arr(k, 2),
'Calcule d\'abord les totaux, puis les quatre effectifs théoriques.', 'Sur un tableau $2 \\times 2$, l\'écart $|O - E|$ est le même dans les quatre cases.',
`Totaux : lignes $${a + b}$ et $${c + d}$, colonnes $${a + c}$ et $${b + d}$, ensemble $${N}$.\n\nEffectifs théoriques : ${E.map((x) => `$${nb(x)}$`).join(', ')} (tous au moins égaux à $5$).\n\nÉcart commun : $|${a} - ${nb(E[0])}| = ${nb(arr(e, 4))}$.\n\n$\\chi^{2} = ${nb(arr(e, 4))}^{2} \\times \\left(${E.map((x) => `\\frac{1}{${nb(x)}}`).join(' + ')}\\right) ${eg(k, 2)}$.\n\n${k > 3.84 ? 'Cette valeur dépasse $3{,}84$ : au risque $5$ %, la guérison dépend du traitement.' : 'Cette valeur est inférieure à $3{,}84$ : au risque $5$ %, on ne met pas en évidence de différence.'}`);
};
const intervalle = () => {
let mx, mn, T, v; do { mx = pick([10, 12, 15, 20, 24, 30]); mn = pick([2, 3, 4, 5, 6]); T = pick([3, 4, 5, 6, 8]); v = T * Math.log2(mx / mn); } while (!clair(v, 1) || mx / mn < 1.9);
return ex('Intervalle maximal entre deux injections', 'Choisir un rythme d\'administration', `À l'équilibre, on veut que la concentration du médicament A ne dépasse pas $${mx}$ mg/L et ne descende pas sous $${mn}$ mg/L. Sa demi-vie est de $${T}$ h.\n\n**Quel est l'intervalle maximal entre deux injections, en heures ?**${calc(1)}`, arr(v, 1),
'Pendant cet intervalle, la concentration passe du maximum au minimum.', `Résous $${mx}\\,e^{-k\\tau} = ${mn}$, avec $k = \\dfrac{\\ln 2}{${T}}$.`,
`$e^{-k\\tau} = \\dfrac{${mn}}{${mx}}$, donc $\\tau = \\dfrac{\\ln(${mx}/${mn})}{k} = ${T} \\times \\dfrac{\\ln(${mx}/${mn})}{\\ln 2} ${eg(v, 1)}$ h.\n\nContrôle : la concentration est divisée par $${nb(arr(mx / mn, 2))}$ environ, ce qui représente $${nb(arr(v / T, 2))}$ demi-vies.\n\nEn pratique, on choisit un intervalle plus court et facile à respecter, comme $6$, $8$, $12$ ou $24$ h.`.replace('environ, ce', Number.isInteger(mx / mn * 100) ? ', ce' : 'environ, ce').replace('$ ,', '$,'));
};
const droite = (a, b) => `y = ${nb(a)}x ${b < 0 ? '-' : '+'} ${nb(Math.abs(b))}`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_pass-07'(tier) {
return tire(tier, { 1: [manqueEffet, fauxAttendus, ddlTable, caseAttendue], 2: [jugerP, contribution, deuxCloches, choisirTest], 3: [jugerTest, zDeuxProp, apparie, chaineTest, chaineTest, ordreTest], 4: [jugerPuissance, puissCalc, nMini, bonferroni, khi2] });
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["pass-07"] = "b33a1a";
