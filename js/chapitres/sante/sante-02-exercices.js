// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSante.js : ne pas modifier.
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
const DEDICATED = {
'sante-02'(t, id) {
const k = t === 1 ? pick([0, 1, 4]) : t === 2 ? pick([0, 1, 2, 4]) : R(1, 3);
if (k === 4) {
let dk, m, c, dose, n;
do {
dk = pick([5, 10, 15, 20, 25]); m = pick([10, 12, 16, 20, 24, 25, 30, 40, 50, 60]);
c = pick([50, 100, 125, 200, 250, 500]); dose = dk * m; n = dose / c;
} while (!Number.isInteger(2 * n) || n < 1 || n > 4);
return Q(id, t, 'Nombre de comprimés', 'Calculer un nombre de comprimés à partir d\'une posologie en mg/kg',
`Un patient de $${m}\\ \\mathrm{kg}$ doit recevoir $${dk}\\ \\mathrm{mg/kg}$ de principe actif par prise. Les comprimés, sécables, sont dosés à $${c}\\ \\mathrm{mg}$. Combien de comprimés faut-il lui donner par prise ?`,
`$${D(n)}$`, distinct(n, [rd(c / dose, 2), dose / 100, n + 1, 2 * n, n / 2]).slice(0, 3).map((v) => `$${D(v)}$`),
'Calculer d\'abord la dose à administrer, puis la diviser par le dosage d\'un comprimé.',
`Dose à administrer : $${dk} \\times ${m} = ${dose}\\ \\mathrm{mg}$.`,
`Dose $= ${dk} \\times ${m} = ${dose}\\ \\mathrm{mg}$, puis $\\dfrac{${dose}}{${c}} = ${D(n)}$ comprimé${n >= 2 ? 's' : ''}.`, inp(n), 'Saisir le nombre seul (par exemple 1,5 pour un comprimé et demi).');
}
if (k === 0) {
const dk = pick([2, 5, 10, 15, 20, 25]), m = pick([12, 18, 20, 24, 30, 40, 60, 70]);
const dose = dk * m;
return Q(id, t, 'Posologie', 'Calculer une dose à partir d\'une posologie en mg/kg',
`La posologie d'un médicament est de $${dk}\\ \\mathrm{mg/kg}$ par prise. Quelle dose, en $\\mathrm{mg}$, faut-il administrer à un patient de $${m}\\ \\mathrm{kg}$ ?`,
`$${dose}$`, [[`$${dk + m}$`, `La posologie et la masse ont été additionnées. Or $${dk}\\ \\mathrm{mg/kg}$ signifie $${dk}\\ \\mathrm{mg}$ pour **chaque** kilogramme.`],
[`$${D(m / dk)}$`, 'La masse a été divisée par la posologie. Quand la posologie prescrite augmente, la dose doit-elle augmenter ou diminuer ?'],
[`$${dose * 10}$`, 'Il y a un facteur $10$ de trop. Refaire le calcul en contrôlant le nombre de zéros : l\'erreur serait grave pour le patient.']],
'La dose est proportionnelle à la masse du patient.',
`Multiplier la posologie par la masse : $${dk} \\times ${m}$.`,
`Dose $= ${dk}\\ \\mathrm{mg/kg} \\times ${m}\\ \\mathrm{kg} = ${dose}\\ \\mathrm{mg}$.`, String(dose), 'Saisir le nombre seul, en mg.');
}
if (k === 1) {
const c = pick([2, 4, 5, 10, 20, 25, 50]), V = pick([1.5, 2, 2.5, 3, 4, 6, 7.5, 8]);
const dose = rd(c * V);
return Q(id, t, 'Volume à prélever', 'Calculer un volume à prélever à partir d\'une concentration',
`Une solution injectable contient $${c}\\ \\mathrm{mg}$ de principe actif par $\\mathrm{mL}$. Quel volume, en $\\mathrm{mL}$, faut-il prélever pour administrer $${D(dose)}\\ \\mathrm{mg}$ ?`,
`$${D(V)}$`, [[`$${D(rd(c / dose, 2), 2)}$`, 'Le quotient est inversé : c\'est la concentration divisée par la dose. Contrôler : combien de mg y a-t-il dans ce volume ?'],
[`$${D(V * 10)}$`, 'Contrôler en multipliant par la concentration : ce volume contient dix fois la dose prescrite.'],
[`$${D(V / 10)}$`, 'Contrôler en multipliant par la concentration : ce volume ne contient qu\'un dixième de la dose prescrite.']],
'Volume $= \\dfrac{\\text{dose}}{\\text{concentration}}$.',
`$V = \\dfrac{${D(dose)}}{${c}}$.`,
`$V = \\dfrac{${D(dose)}\\ \\mathrm{mg}}{${c}\\ \\mathrm{mg/mL}} = ${D(V)}\\ \\mathrm{mL}$.`, inp(V), 'Saisir le nombre seul, en mL.');
}
if (k === 2) {
const f = pick([2, 4, 5, 10, 20, 25]);
const C2 = pick([0.5, 1, 2, 4, 5]), C1 = C2 * f;
const V2 = pick([50, 100, 200, 250, 500]);
const V1 = rd(V2 / f);
return replis(Q(id, t, 'Dilution', 'Utiliser la conservation de la quantité de soluté : $C_1V_1 = C_2V_2$',
`On veut préparer $${V2}\\ \\mathrm{mL}$ d'une solution à $${D(C2)}\\ \\mathrm{g/L}$ à partir d'une solution mère à $${D(C1)}\\ \\mathrm{g/L}$. Quel volume de solution mère, en $\\mathrm{mL}$, faut-il prélever ?`,
`$${D(V1)}$`, [[`$${D(V2 * f)}$`, 'Ce volume dépasse celui de la solution à préparer. La solution mère est plus concentrée : en faut-il plus, ou moins ?'],
[`$${D(V2 - V1)}$`, 'C\'est le volume d\'eau à ajouter. L\'énoncé demande l\'autre partie, celle qui vient de la solution mère.'],
[`$${D(C1 * C2)}$`, 'Un produit de deux concentrations n\'est pas un volume : contrôler les unités, puis écrire que la masse de soluté se conserve.']],
'Lors d\'une dilution, la masse de soluté se conserve : $C_1V_1 = C_2V_2$.',
`$V_1 = \\dfrac{C_2 V_2}{C_1}$ ; le facteur de dilution vaut $\\dfrac{C_1}{C_2} = ${f}$.`,
`$V_1 = \\dfrac{${D(C2)} \\times ${V2}}{${D(C1)}} = ${D(V1)}\\ \\mathrm{mL}$ (facteur de dilution $${f}$).`, inp(V1), 'Saisir le nombre seul, en mL.'),
'Contrôler : la masse de soluté contenue dans ce volume de solution mère doit être celle de la solution à préparer.');
}
const [V, h] = pick([[250, 2], [250, 4], [250, 5], [500, 2], [500, 4], [500, 5], [500, 8], [500, 10], [500, 12], [1000, 4], [1000, 5], [1000, 8], [1000, 10], [1000, 12]]);
const gm = V * 20 / (h * 60);
const ans = Math.round(gm);
return Q(id, t, 'Débit de perfusion', 'Calculer un débit de perfusion',
`On doit perfuser $${V}\\ \\mathrm{mL}$ en $${h}$ heures avec une tubulure où $1\\ \\mathrm{mL}$ correspond à $20$ gouttes. Quel débit, en gouttes par minute, faut-il régler ? Arrondir à l'unité.`,
`$${ans}$`, [`$${Math.round(V / h)}$`, `$${Math.round(V / (h * 60))}$`, `$${Math.round(V * 20 / h)}$`],
'Calculer d\'abord le nombre total de gouttes, puis la durée en minutes.',
`Nombre de gouttes : $${V} \\times 20 = ${V * 20}$ ; durée : $${h} \\times 60 = ${h * 60}$ min.`,
`Débit $= \\dfrac{${V * 20}}{${h * 60}} \\approx ${D(gm, 2)}$, soit environ $${ans}$ gouttes par minute.`, String(ans));
}
};
const replis = (q, m) => {
if (!q || !Array.isArray(q.options)) return q;
const dits = (q.fautes || []).map((f) => f.a), reste = q.options.filter((o, i) => i !== q.correctIndex && !dits.includes(o));
if (reste.length) q.fautes = (q.fautes || []).concat(reste.map((a) => ({ a, m })));
return q;
};
const dits = (ans, paires, ecrire = D) => paires.filter(([v], i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && paires.findIndex(([w]) => Math.abs(w - v) < 1e-9) === i)
.slice(0, 3).map(([v, m]) => [`$${ecrire(v)}$`, m]);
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
'sante-02': []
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
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const pourcentMV = () => {
const p = pick([0.1, 0.5, 0.9, 1, 2, 5, 10, 20, 30]);
return ex('Solution en pourcentage : mg par mL', 'Traduire une concentration en % (masse/volume)',
`Une ampoule de médicament A porte la mention « solution à $${nb(p)}$ % (masse/volume) ».\n\n**Combien de milligrammes contient $1$ mL de cette solution ?**`, 10 * p,
'Que signifie $1$ % pour une solution ? Écris une masse et un volume.', '$1$ % (masse/volume) signifie $1$ g pour $100$ mL.',
`$${nb(p)}$ g pour $100$ mL, c'est $${nb(p * 1000)}$ mg pour $100$ mL.\n\nPour $1$ mL, on divise par $100$ : $\\dfrac{${nb(p * 1000)}}{100} = ${nb(10 * p)}$ mg.\n\n**À retenir.** $1$ % correspond à $10$ mg/mL, et non à $1$ mg/mL.`);
};
const debitPompe = () => {
const [V, t] = pick([[250, 2], [500, 4], [500, 5], [500, 8], [1000, 8], [1000, 10], [1000, 12], [100, 0.5], [250, 1.25], [50, 0.25]]), min = t < 2, res = arr(V / t, 1), d = Number.isInteger(res) ? 0 : 1;
return ex('Régler une pompe en mL/h', 'Calculer un débit horaire',
`Une pompe doit faire passer $${nb(V)}$ mL de solution en $${min ? t * 60 : t}$ ${min ? 'minutes' : 'heures'}, à débit constant.\n\n**Quel débit faut-il régler, en mL/h ?**${d ? arrondi(d) : ''}`, res,
'Le débit en mL/h est le volume qui passe en une heure.', min ? `Convertis d'abord $${t * 60}$ minutes en heures.` : 'Divise le volume par la durée.',
`${min ? `$${t * 60}$ min $= ${nb(t)}$ h.\n\n` : ''}Débit : $\\dfrac{${nb(V)}}{${nb(t)}} ${eg(V / t, d)}$ mL/h.\n\n**Contrôle.** $${nb(res)} \\times ${nb(t)} ${eg(res * t, 0)}$ mL : on retrouve le volume.`);
};
const dureePerf = () => {
const D = pick([25, 40, 50, 60, 80, 100, 125]), t = pick([2, 2.5, 3, 4, 5, 6, 8]), V = D * t; if (V % 10) return dureePerf();
return ex('Durée d\'une perfusion', 'Calculer une durée à partir d\'un débit',
`Une poche contient $${nb(V)}$ mL de solution. La pompe est réglée à $${D}$ mL/h.\n\n**Combien d'heures dure la perfusion ?**\n\n*Écrire un nombre décimal si nécessaire.*`, t,
`En une heure, il passe $${D}$ mL.`, 'La durée est le volume divisé par le débit.',
`Durée : $\\dfrac{${nb(V)}}{${D}} = ${nb(t)}$ h${t % 1 ? `, soit $${Math.floor(t)}$ h $30$ min` : ''}.\n\n**Contrôle.** $${nb(t)} \\times ${D} = ${nb(V)}$ mL.`);
};
const ampoules = () => {
let c, V, dose; do { c = pick([40, 50, 80, 100, 250, 500]); V = pick([1, 2, 5, 10]); dose = arr(c * pick([1.2, 1.5, 1.6, 2.4, 2.5, 3.2, 3.5]), 6); } while (dose % 1 || c / V < 5);
const n = Math.ceil(dose / c - 1e-9);
return ex('Nombre d\'ampoules à ouvrir', 'Arrondir au nombre entier utile',
`On doit préparer une dose de $${nb(dose)}$ mg de médicament A. Chaque ampoule contient $${c}$ mg dans $${V}$ mL.\n\n**Combien d'ampoules faut-il ouvrir ?**`, n,
'Combien de fois le contenu d\'une ampoule faut-il pour atteindre la dose ?', 'On ne peut pas ouvrir une fraction d\'ampoule : il faut le nombre entier suffisant.',
`$\\dfrac{${nb(dose)}}{${c}} = ${nb(dose / c)}$ : $${n - 1}$ ampoule${s(n - 1)} ne suffi${n > 2 ? 'sen' : ''}t pas. Il faut en ouvrir $${n}$.\n\nOn n'utilise pas tout : on prélève en tout $${nb(dose / c)} \\times ${V} = ${nb(dose / c * V)}$ mL sur les $${n * V}$ mL disponibles.`, { placeholder: 'Un entier' });
};
const dureeGouttes = () => {
let g, d, V; do { g = pick([20, 60]); d = pick([20, 25, 30, 40, 50]); V = pick([50, 100, 125, 250, 500]); } while ((V * g) % d || V * g / d > 480 || V * g / d < 30);
const t = V * g / d;
return ex('Durée à partir du nombre de gouttes', 'Passer des gouttes aux millilitres',
`Une poche de $${V}$ mL s'écoule par un perfuseur dont $1$ mL correspond à $${g}$ gouttes. On compte $${d}$ gouttes par minute.\n\n**Au bout de combien de minutes la poche est-elle vide ?**`, t,
'Combien de gouttes la poche contient-elle en tout ?', `Nombre de gouttes : $${V} \\times ${g}$. Divise-le par le nombre de gouttes par minute.`,
`La poche contient $${V} \\times ${g} = ${nb(V * g)}$ gouttes.\n\nDurée : $\\dfrac{${nb(V * g)}}{${d}} = ${nb(t)}$ minutes${t > 60 ? `, soit environ $${nb(arr(t / 60, 1))}$ h` : ''}.`, { placeholder: 'Un entier' });
};
const doseMax = () => {
let p, m, M, n; do { p = pick([20, 30, 40, 50, 60, 75]); m = pick([12, 18, 24, 30, 45, 54, 60, 72, 80]); M = pick([1000, 1500, 2000, 3000, 4000]); n = pick([2, 3, 4]); } while (p * m === M || Math.min(p * m, M) % n || p * m > 3 * M || p * m < M / 3);
const j = Math.min(p * m, M);
return ex('Respecter la dose maximale', 'Comparer une dose calculée à une dose maximale',
`Médicament A : $${p}$ mg/kg/jour, à répartir en $${n}$ prises égales, **sans dépasser $${nb(M)}$ mg par jour**. Le patient pèse $${m}$ kg.\n\n**Quelle est la dose d'une prise, en mg ?**`, j / n,
'Calcule la dose de la journée, puis compare-la au maximum avant de diviser.', 'Si la dose calculée dépasse le maximum, c\'est le maximum que l\'on répartit.',
`Dose calculée pour la journée : $${p} \\times ${m} = ${nb(p * m)}$ mg.\n\nElle est ${p * m > M ? 'supérieure' : 'inférieure'} au maximum de $${nb(M)}$ mg : on retient $${nb(j)}$ mg par jour.\n\nDose par prise : $\\dfrac{${nb(j)}}{${n}} = ${nb(j / n)}$ mg.`);
};
const unitesInt = () => {
let p, m, c; do { p = pick([10, 12, 15, 18, 20]); m = pick([50, 55, 60, 65, 70, 75, 80, 90]); c = pick([100, 200, 500]); } while (Math.abs(arr(p * m / c, 1) - p * m / c) > 1e-9);
const D = arr(p * m / c, 1);
return ex('Seringue en unités internationales', 'Régler un débit pour une dose en UI/kg/h',
`Une seringue de $50$ mL contient $${nb(50 * c)}$ unités internationales (UI) de médicament A. La prescription est de $${p}$ UI/kg/h pour un patient de $${m}$ kg.\n\n**Quel débit faut-il régler, en mL/h ?**`, D,
'Une UI se traite comme une masse : cherche combien le patient doit en recevoir par heure.', 'Il faut ensuite la concentration de la seringue, en UI par mL.',
`Dose par heure : $${p} \\times ${m} = ${nb(p * m)}$ UI/h.\n\nConcentration : $\\dfrac{${nb(50 * c)}}{50} = ${c}$ UI/mL.\n\nDébit : $\\dfrac{${nb(p * m)}}{${c}} = ${nb(D)}$ mL/h.\n\n**Contrôle.** La seringue dure environ $${nb(arr(50 / D, 0))}$ h : c'est vraisemblable.`);
};
const poudre = () => {
let m, a, Vf, dose; do { m = pick([500, 1000, 2000]); Vf = pick([5, 10, 20]); a = arr(Vf - pick([0.3, 0.4, 0.5, 0.6, 0.8]), 1); dose = pick([100, 150, 200, 250, 300, 350, 400, 600, 750]); } while (dose >= m || dose * Vf / m < 1);
const V = dose * Vf / m;
return ex('Reconstituer une poudre', 'Utiliser le volume final d\'une solution reconstituée',
`Un flacon contient $${nb(m)}$ mg de médicament A en poudre. On ajoute $${nb(a)}$ mL de solvant : la poudre occupe elle-même de la place, et le volume final est de $${Vf}$ mL.\n\n**Quel volume faut-il prélever pour administrer $${dose}$ mg, en mL ?**`, V,
`Quel volume contient les $${nb(m)}$ mg : celui du solvant ou celui de la solution finale ?`, `La concentration se calcule avec le volume **final** : $${Vf}$ mL.`,
`Concentration : $\\dfrac{${nb(m)}}{${Vf}} = ${nb(m / Vf)}$ mg/mL.\n\nVolume à prélever : $\\dfrac{${dose}}{${nb(m / Vf)}} = ${nb(V)}$ mL.\n\nCalculer la concentration avec $${nb(a)}$ mL, le volume de solvant ajouté, la surestimerait : la dose prélevée serait trop faible.`);
};
const chaineDose = (tier) => {
let p, m, n, c, v; do { p = pick([30, 40, 50, 60, 80]); m = pick([6, 8, 9, 10, 12, 15, 18]); n = pick([2, 3, 4]); c = pick([100, 125, 200, 250]); v = p * m / n / (c / 5); } while ((p * m) % n || Math.abs(arr(v, 1) - v) > 1e-9 || v > 15);
return travail({
sujet: 'dose d\'un sirop', corriger: tier === 3 && Math.random() < 0.6 && '**Quel volume faut-il donner à chaque prise, en mL ?**',
intro: `Prescription : $${p}$ mg/kg/jour en $${n}$ prises égales, pour un enfant de $${m}$ kg. Le sirop contient $${c}$ mg de médicament A pour $5$ mL. On calcule le volume d'une prise.`,
etapes: [
{ juste: () => p * m, dire: (w) => `dose de la journée : $${p} \\times ${m} = ${nb(w[0])}$ mg` },
{ juste: (w) => w[0] / n, faux: (w) => w[0], dire: (w, f) => (f ? `dose d'une prise : on garde $${nb(w[1])}$ mg` : `dose d'une prise : $${nb(w[0])} \\div ${n} = ${nb(w[1])}$ mg`), pourquoi: `La dose est donnée **par jour** : il faut la répartir en $${n}$ prises. Sans cette division, l'enfant recevrait $${n}$ fois la dose prévue.` },
{ juste: () => c / 5, faux: () => c, dire: (w, f) => (f ? `concentration du sirop : $${nb(w[2])}$ mg/mL` : `concentration du sirop : $${c} \\div 5 = ${nb(w[2])}$ mg/mL`), pourquoi: `$${c}$ mg sont contenus dans $5$ mL, pas dans $1$ mL.` },
{ juste: (w) => arr(w[1] / w[2], 3), faux: (w) => arr(w[1] * w[2], 3), dire: (w, f) => `volume d'une prise : $${nb(w[1])} ${f ? r`\times` : r`\div`} ${nb(w[2])} = ${nb(w[3])}$ mL`, pourquoi: 'Le volume est la dose **divisée** par la concentration.' }
],
indice: 'Relis la prescription : la dose est-elle donnée par prise ou par jour ? Le sirop est-il dosé pour $1$ mL ?', indice2: 'Dose du jour, puis dose d\'une prise, puis concentration en mg/mL, puis volume.',
controle: `Une prise de $${nb(v)}$ mL de sirop apporte $${nb(v)} \\times ${nb(c / 5)} = ${nb(p * m / n)}$ mg. Ce volume est réaliste pour un enfant.`
});
};
const changerDebit = () => {
let V, D1, t1, D2; do { V = pick([500, 1000]); D1 = pick([50, 60, 75, 80, 100]); t1 = pick([2, 3, 4, 5]); D2 = pick([40, 50, 100, 120, 125, 150]); } while (D1 === D2 || V - D1 * t1 <= 0 || ((V - D1 * t1) / D2 * 2) % 1 || (V - D1 * t1) / D2 < 1);
const res = t1 + (V - D1 * t1) / D2;
return ex('Changer le débit en cours de perfusion', 'Résoudre un problème de débit en deux temps',
`Une perfusion de $${nb(V)}$ mL commence à $${D1}$ mL/h. Au bout de $${t1}$ heures, on règle la pompe sur $${D2}$ mL/h.\n\n**Combien d'heures dure la perfusion en tout ?**\n\n*Écrire un nombre décimal si nécessaire.*`, res,
'Quel volume est déjà passé au moment du changement ?', 'Calcule le volume restant, puis la durée nécessaire avec le nouveau débit. N\'oublie pas la première partie.',
`Volume déjà passé : $${D1} \\times ${t1} = ${D1 * t1}$ mL.\n\nVolume restant : $${nb(V)} - ${D1 * t1} = ${nb(V - D1 * t1)}$ mL, qui passe en $\\dfrac{${nb(V - D1 * t1)}}{${D2}} = ${nb(res - t1)}$ h.\n\nDurée totale : $${t1} + ${nb(res - t1)} = ${nb(res)}$ h.`);
};
const debitVersDose = () => {
let Q, m, k, D; do { Q = pick([4, 8, 10, 20, 50, 100, 200]); m = pick([50, 60, 70, 75, 80, 100]); k = pick([0.1, 0.2, 0.3, 0.5, 1, 2, 4, 5]); D = k * m * 60 / (1000 * Q / 50); } while (Math.abs(arr(D, 1) - D) > 1e-7 || D < 1 || D > 25);
D = arr(D, 1);
return ex('Retrouver la dose reçue en µg/kg/min', 'Remonter d\'un débit à la dose reçue',
`Une seringue électrique contient $${Q}$ mg de médicament A dans $50$ mL. Elle est réglée à $${nb(D)}$ mL/h. Le patient pèse $${m}$ kg.\n\n**Quelle dose reçoit-il, en µg/kg/min ?**`, k,
'Cherche d\'abord combien de milligrammes passent en une heure.', 'Convertis en µg, puis divise par $60$ pour une minute et par la masse du patient.',
`Concentration : $\\dfrac{${Q}}{50} = ${nb(Q / 50)}$ mg/mL.\n\nEn une heure : $${nb(D)} \\times ${nb(Q / 50)} = ${nb(D * Q / 50)}$ mg, soit $${nb(D * Q * 20)}$ µg.\n\nEn une minute : $\\dfrac{${nb(D * Q * 20)}}{60} = ${nb(D * Q / 3)}$ µg.\n\nPar kilogramme : $\\dfrac{${nb(D * Q / 3)}}{${m}} = ${nb(k)}$ µg/kg/min.`);
};
const deuxDilutions = () => {
let C0, F, c, V2, v; do { C0 = pick([1, 2, 5, 10, 20]); F = pick([10, 20, 50, 100]); c = pick([1, 2, 4, 5, 10, 20]); V2 = pick([20, 50, 100, 200]); v = c * V2 / (C0 * 1000 / F); } while (v < 1 || v > V2 / 2 || Math.abs(v * 2 % 1) > 1e-9);
return ex('Dilution en deux étapes', 'Enchaîner deux dilutions',
`Une solution mère de médicament A est à $${C0}$ mg/mL.\n\n**Étape 1.** On prélève $1$ mL de solution mère et on complète à $${F}$ mL.\n\n**Étape 2.** On veut $${V2}$ mL de solution à $${c}$ µg/mL, à partir de la solution de l'étape 1.\n\n**Quel volume de la solution de l'étape 1 faut-il prélever, en mL ?**`, v,
'Quelle est la concentration après l\'étape 1, en µg/mL ?', 'Pour l\'étape 2, la masse de produit ne change pas : $C_1V_1 = C_2V_2$.',
`Solution mère : $${C0}$ mg/mL $= ${nb(C0 * 1000)}$ µg/mL.\n\nAprès l'étape 1 : $\\dfrac{${nb(C0 * 1000)}}{${F}} = ${nb(C0 * 1000 / F)}$ µg/mL.\n\nÉtape 2 : il faut $${c} \\times ${V2} = ${nb(c * V2)}$ µg, donc $V = \\dfrac{${nb(c * V2)}}{${nb(C0 * 1000 / F)}} = ${nb(v)}$ mL.\n\n**Intérêt.** En une seule étape, il faudrait prélever $${nb(v / F)}$ mL de solution mère : un volume bien plus petit, donc moins précis.`);
};
const cumulMax = () => {
let M, d, x, n; do { M = pick([300, 400, 450, 500, 550]); d = pick([40, 50, 60, 75]); x = d * rnd(1, 3); n = Math.floor((M - x) / d); } while ((M - x) % d === 0 || n < 2);
return ex('Dose cumulée maximale', 'Tenir compte d\'une dose cumulée',
`Médicament A : la dose cumulée, additionnée sur toute la vie du patient, ne doit pas dépasser $${M}$ mg/m². Une cure apporte $${d}$ mg/m². Le patient a déjà reçu $${x}$ mg/m².\n\n**Combien de cures supplémentaires peut-il recevoir au maximum ?**`, n,
'Combien de mg/m² reste-t-il avant le maximum ?', 'Il ne faut jamais dépasser : on arrondit à l\'entier inférieur.',
`Il reste $${M} - ${x} = ${M - x}$ mg/m².\n\n$\\dfrac{${M - x}}{${d}} ${eg((M - x) / d, 2)}$ : on peut faire $${n}$ cures complètes.\n\n**Contrôle.** $${x} + ${n} \\times ${d} = ${x + n * d}$ ne dépasse pas $${M}$, mais avec une cure de plus on atteindrait $${x + (n + 1) * d}$.`, { placeholder: 'Un entier' });
};
const ficheSoins = () => {
let p, m, n, c, F; const net = (x) => Math.abs(arr(x, 1) - x) < 1e-9;
do { p = pick([20, 30, 40, 50, 60]); m = pick([10, 12, 15, 16, 20, 24]); n = pick([2, 3, 4]); c = pick([20, 25, 40, 50]); F = pick([60, 100, 125, 150]); } while ((p * m) % n || !net(p * m / c) || !net(p * m / n / c) || p * m / n / c > 15 || F * c / (p * m) < 3 || (F * c) % (p * m) === 0);
const j = p * m, v = j / n / c, nj = Math.floor(F * c / j);
return juger('Fiche de soins d\'un enfant : juger des calculs', 'Contrôler une fiche de soins',
`Prescription : $${p}$ mg/kg/jour de médicament A, en $${n}$ prises égales, pour un enfant de $${m}$ kg. Le sirop contient $${c}$ mg/mL. Le flacon contient $${F}$ mL.`,
() => [
C((y) => `L'enfant reçoit $${y}$ mg par jour.`, j, [p + m, j / n, j * n], `$${p} \\times ${m} = ${nb(j)}$ mg par jour.`),
C((y) => `Une prise contient $${y}$ mg de médicament A.`, j / n, [j, j * n], `$\\dfrac{${nb(j)}}{${n}} = ${nb(j / n)}$ mg.`),
C((y) => `Le volume d'une prise est de $${y}$ mL.`, v, [arr(v * n, 2), arr(v * 10, 2), arr(v / 10, 3)], `$\\dfrac{${nb(j / n)}}{${c}} = ${nb(v)}$ mL.`),
C((y) => `L'enfant prend $${y}$ mL de sirop par jour.`, j / c, [arr(j / c / n, 2), arr(j / c * n, 2)], `$\\dfrac{${nb(j)}}{${c}} = ${nb(j / c)}$ mL.`),
C((y) => `Un flacon suffit pour $${y}$ jours complets de traitement, mais pas pour un jour de plus.`, nj, [nj + 1, nj * n, nj - 1], `Le flacon contient $${F} \\times ${c} = ${nb(F * c)}$ mg et $\\dfrac{${nb(F * c)}}{${nb(j)}} ${eg(F * c / j, 2)}$ : on garde l'entier inférieur, $${nj}$.`),
C((y) => `Pour un enfant de $${2 * m}$ kg, avec la même prescription, la dose par jour serait de $${y}$ mg.`, 2 * j, [j, 4 * j], `La dose est proportionnelle à la masse : elle double, $2 \\times ${nb(j)} = ${nb(2 * j)}$ mg.`)
], 'Calcule d\'abord la dose de la journée ; tout le reste en découle.', 'Par prise : on divise par le nombre de prises. En volume : on divise par la concentration.');
};
const jugerSeringue = () => {
let Q, D, m, k0; do { Q = pick([25, 50, 100, 200, 250]); D = pick([1.5, 3, 6, 7.5, 9, 12]); m = pick([50, 60, 80, 100]); k0 = D * Q / 50 * 1000 / 60 / m; } while (Math.abs(arr(k0, 2) - k0) > 1e-7);
const c = Q / 50, h = arr(D * c, 4), k = arr(k0, 2);
return juger('Seringue électrique : juger des calculs', 'Contrôler le réglage d\'une seringue électrique',
`Une seringue électrique contient $${Q}$ mg de médicament A dans $50$ mL. Elle est réglée à $${nb(D)}$ mL/h, pour un patient de $${m}$ kg.`,
() => [
C((y) => `La concentration de la seringue est de $${y}$ mg/mL.`, c, [c * 10, 50 / Q, c / 10], `$\\dfrac{${Q}}{50} = ${nb(c)}$ mg/mL.`),
C((y) => `Le patient reçoit $${y}$ mg par heure.`, h, [arr(D / c, 2), D, h * 10], `$${nb(D)} \\times ${nb(c)} = ${nb(h)}$ mg/h.`),
C((y) => `Le patient reçoit $${y}$ µg/kg/min.`, k, [arr(k * 60, 2), arr(k / 10, 3), arr(k * m, 2)], `$${nb(h)}$ mg/h $= ${nb(h * 1000)}$ µg/h ; on divise par $60$, puis par $${m}$ : $${nb(k)}$ µg/kg/min.`),
C((y) => `La seringue sera vide au bout de $${y}$ h environ.`, arr(50 / D, 1), [Q / D, 100 / D, 25 / D].map((x) => arr(x, 1)), `$\\dfrac{50}{${nb(D)}} ${eg(50 / D, 1)}$ h.`),
P('Doubler la quantité de médicament dans la seringue, sans changer le volume ni le réglage, double la dose reçue.', true, 'La concentration double, le débit en mL/h ne change pas : la dose par heure double.'),
P('Si le patient était deux fois plus lourd, le même réglage lui apporterait deux fois plus de µg/kg/min.', false, 'La même quantité serait répartie sur une masse double : la dose par kilogramme serait divisée par $2$.')
], 'Commence par la concentration, puis par la quantité délivrée en une heure.', 'De mg/h à µg/kg/min : multiplie par $1\\,000$, divise par $60$, puis par la masse.');
};
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_sante-02'(tier) {
return tire(tier, { 1: [pourcentMV, debitPompe, dureePerf, ampoules], 2: [dureeGouttes, doseMax, unitesInt, ficheSoins, chaineDose], 3: [poudre, chaineDose, chaineDose, changerDebit, ficheSoins, unitesInt], 4: [debitVersDose, deuxDilutions, cumulMax, jugerSeringue, changerDebit] });
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["sante-02"] = "edeaa3";
