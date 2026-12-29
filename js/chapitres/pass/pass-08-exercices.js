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
const tabTex = (a, b, c, d, r1, r2, c1, c2) =>
`$$\\begin{array}{c|c:c} & \\text{${c1}} & \\text{${c2}} \\\\ \\hline \\text{${r1}} & ${a} & ${b} \\\\ \\text{${r2}} & ${c} & ${d} \\end{array}$$`;
Object.assign(DEDICATED, {
'pass-08'(t, id) {
if (t >= 2 && Math.random() < (t === 2 ? 0.25 : 0.35)) {
const n = pick([200, 300, 400, 500]), rp = pick([0.1, 0.12, 0.15, 0.2, 0.25, 0.3]);
const red = pick([0.02, 0.04, 0.05, 0.08, 0.1].filter((r) => r < rp));
const eP = Math.round(rp * n), eT = Math.round((rp - red) * n);
const nnt = Math.ceil(rd(1 / red));
const intro = `Dans un essai randomisé, $${n}$ patients reçoivent le traitement et $${n}$ un placebo. Un événement grave survient chez $${eT}$ patients traités et chez $${eP}$ patients du groupe placebo.`;
if (t === 2) {
return Q(id, t, 'Réduction absolue du risque', 'Calculer une différence de risques',
`${intro} Calculer la réduction absolue du risque, en points de pourcentage.`,
`$${D(100 * red)}$`, [`$${D(100 * rd(1 - (rp - red) / rp), 1)}$`, `$${D(100 * rp)}$`, `$${D(eP - eT)}$`],
'La réduction absolue du risque est la différence entre le risque sous placebo et le risque sous traitement.',
`Risque sous placebo : $\\dfrac{${eP}}{${n}} = ${D(rp)}$ ; sous traitement : $\\dfrac{${eT}}{${n}}$.`,
`$RAR = ${D(rp)} - ${D(rd(rp - red))} = ${D(red)}$, soit $${D(100 * red)}$ points de pourcentage.`, inp(100 * red), 'Saisir le nombre seul, en points de pourcentage.');
}
return Q(id, t, 'Nombre de sujets à traiter', 'Calculer et interpréter le nombre de sujets à traiter',
`${intro} Combien faut-il traiter de patients, en moyenne, pour éviter un événement grave (nombre de sujets à traiter $NNT$, arrondi à l'entier supérieur) ?`,
`$${nnt}$`, [`$${Math.ceil(rd(1 / rp))}$`, `$${D(100 * red)}$`, `$${Math.ceil(rd(rp / red))}$`],
'Le nombre de sujets à traiter est l\'inverse de la réduction absolue du risque.',
`Risque sous placebo : $${D(rp)}$ ; sous traitement : $${D(rd(rp - red))}$ ; la réduction absolue vaut $${D(red)}$.`,
`$NNT = \\dfrac{1}{${D(red)}} ${Number.isInteger(rd(1 / red)) ? '=' : '\\approx'} ${D(1 / red, 2)}$, arrondi à l'entier supérieur : $${nnt}$ patients.`, String(nnt));
}
const a = R(15, 60), b = R(100, 300), c = R(5, 30), d = R(150, 400);
const rr = (a / (a + b)) / (c / (c + d)), or = (a * d) / (b * c);
if (t === 1 && Math.random() < 0.4) {
const exp = Math.random() < 0.5, num = exp ? a : c, den = exp ? a + b : c + d, r = 100 * num / den;
const F1 = (v) => rd(v, 1).toFixed(1).replace('.', '{,}');
return Q(id, t, 'Risque dans un groupe', 'Calculer un risque (incidence cumulée)',
`Dans une cohorte, on a suivi $${a + b}$ sujets exposés et $${c + d}$ sujets non exposés. À la fin du suivi, on relève :${tabTex(a, b, c, d, 'Exposés', 'Non exposés', 'Malades', 'Non malades')}Calculer le risque de maladie chez les sujets ${exp ? 'exposés' : 'non exposés'}, en pourcentage arrondi au dixième.`,
`$${F1(r)}$`, [100 * num / (exp ? b : d), 100 * num / (a + c), 100 * (exp ? c / (c + d) : a / (a + b))].map((v) => `$${F1(v)}$`).filter((str, i, arr) => str !== `$${F1(r)}$` && arr.indexOf(str) === i),
'Le risque est le nombre de nouveaux malades divisé par l\'effectif du groupe suivi.',
`Les sujets ${exp ? 'exposés' : 'non exposés'} sont $${den}$, dont $${num}$ malades.`,
`$\\dfrac{${num}}{${den}} \\approx ${D(num / den, 4)}$, soit environ $${F1(r)}\\,\\%$.`, inp(r, 1), 'Saisir le nombre seul, en pourcentage.');
}
const ccIntro = `Dans une étude cas-témoins, on a recruté $${a + c}$ cas et $${b + d}$ témoins, puis recherché leur exposition passée :${tabTex(a, b, c, d, 'Exposés', 'Non exposés', 'Cas', 'Témoins')}`;
if (t >= 2 && Math.random() < 0.2) {
return Q(id, t, 'Mesure calculable', 'Choisir la mesure d\'association adaptée au schéma d\'étude',
`${ccIntro}Quelle mesure peut-on estimer à partir de ce tableau ?`,
`L'odds ratio : $OR \\approx ${D(or, 2)}$`,
[[`Le risque relatif : $RR \\approx ${D(rr, 2)}$`, 'Un risque relatif compare deux risques. Peut-on calculer un risque quand c\'est l\'investigateur qui choisit le nombre de cas et de témoins ?'],
[`Le risque de maladie chez les exposés : environ $${D(100 * a / (a + b), 1)}\\,\\%$`, 'Avec deux fois plus de témoins recrutés, cette proportion changerait, alors que le risque réel resterait le même. Est-ce donc une estimation du risque ?'],
[`La prévalence de la maladie : environ $${D(100 * (a + c) / (a + b + c + d), 1)}\\,\\%$`, 'Ce rapport dépend seulement du nombre de cas et de témoins recrutés. Que dit-il de la fréquence de la maladie dans la population ?']],
'Repérer comment les sujets ont été recrutés : selon leur maladie ou selon leur exposition.',
'Ici, la proportion de malades est fixée par le recrutement : elle ne reflète pas la population.',
`Dans une étude cas-témoins, le nombre de cas et de témoins est choisi par l'investigateur : ni le risque, ni la prévalence, ni le $RR$ ne sont estimables. Seul l'odds ratio l'est : $OR = \\dfrac{${a} \\times ${d}}{${b} \\times ${c}} \\approx ${D(or, 2)}$.`, null);
}
const askOR = t >= 3 ? Math.random() < 0.6 : Math.random() < (t === 1 ? 0.45 : 0.3);
const ans = askOR ? or : rr;
const caseControl = askOR && Math.random() < 0.5;
const intro = caseControl ? ccIntro
: `Dans une cohorte, on a suivi $${a + b}$ sujets exposés et $${c + d}$ sujets non exposés. À la fin du suivi, on relève :${tabTex(a, b, c, d, 'Exposés', 'Non exposés', 'Malades', 'Non malades')}`;
return replis(Q(id, t, askOR ? 'Odds ratio' : 'Risque relatif', 'Calculer un risque relatif ou un odds ratio',
`${intro}Calculer ${askOR ? 'l\'odds ratio $OR$ associé à l\'exposition' : 'le risque relatif $RR$ de la maladie chez les exposés'}, arrondi au centième.`,
`$${D(ans, 2)}$`, [[`$${D(askOR ? rr : or, 2)}$`, askOR ? `C'est un rapport de proportions : dans chaque groupe, on a divisé par l'effectif total. Une cote divise par les ${caseControl ? 'témoins' : 'non-malades'} seulement.`
: 'C\'est l\'odds ratio, un rapport de cotes. Un risque se calcule en divisant les malades par tout l\'effectif du groupe.'],
[`$${D(1 / ans, 2)}$`, 'Le rapport est inversé : on compare les exposés aux non-exposés, dans cet ordre.'],
[`$${D((a / b) / (c / (c + d)), 2)}$`, `Les deux groupes ne sont pas traités de la même façon : pour les exposés, on a divisé par les ${caseControl ? 'témoins' : 'non-malades'} ; pour les non-exposés, par tout l'effectif.`]],
askOR ? '$OR = \\dfrac{a\\,d}{b\\,c}$ (rapport des cotes).' : '$RR = \\dfrac{\\text{risque chez les exposés}}{\\text{risque chez les non-exposés}}$.',
askOR ? `$OR = \\dfrac{${a} \\times ${d}}{${b} \\times ${c}}$.` : `Risque chez les exposés : $\\dfrac{${a}}{${a + b}}$ ; chez les non-exposés : $\\dfrac{${c}}{${c + d}}$.`,
askOR ? `$OR = \\dfrac{${a * d}}{${b * c}} \\approx ${D(or, 2)}$.${caseControl ? ' Dans une étude cas-témoins, seul l\'$OR$ est estimable, le $RR$ ne l\'est pas.' : ''}` : `$RR = \\dfrac{${a}/${a + b}}{${c}/${c + d}} \\approx ${D(rr, 2)}$.`, inp(ans, 2)),
'Contrôler le calcul : écrire d\'abord les deux quotients, un par groupe, puis diviser celui des exposés par celui des non-exposés.');
}
});
const replis = (q, m) => {
if (!q || !Array.isArray(q.options)) return q;
const dits = (q.fautes || []).map((f) => f.a), reste = q.options.filter((o, i) => i !== q.correctIndex && !dits.includes(o));
if (reste.length) q.fautes = (q.fautes || []).concat(reste.map((a) => ({ a, m })));
return q;
};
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
'pass-08': []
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
const persAnnees = () => {
let l, S, k; do { l = [0, 1, 2].map(() => [10 * rnd(2, 30), pick([1, 2, 3, 4, 5, 8, 10])]); S = l.reduce((s, [n, t]) => s + n * t, 0); k = rnd(2, 20); } while (new Set(l.map((x) => x[1])).size < 3 || arr(1000 * k / S, 1) !== G.roundNum(1000 * k / S, 8));
return ex('Taux d\'incidence en personnes-années', 'Calculer un taux d\'incidence', `Dans une cohorte, ${l.map(([n, t], i) => `$${n}$ personnes ont été suivies $${t}$ an${t > 1 ? 's' : ''}`).join(', ').replace(/, ([^,]*)$/, ' et $1')}. On a observé $${k}$ nouveaux cas en tout.\n\n**Quel est le taux d'incidence, en cas pour $1\\,000$ personnes-années ?**`, 1000 * k / S,
'Les personnes n\'ont pas toutes été suivies aussi longtemps : calcule le temps total de suivi.', 'Temps total $=$ somme des produits (nombre de personnes $\\times$ durée).',
`Temps de suivi : $${l.map(([n, t]) => `${n} \\times ${t}`).join(' + ')} = ${nb(S)}$ personnes-années.\n\nTaux : $\\dfrac{${k}}{${nb(S)}} \\times 1\\,000 = ${nb(1000 * k / S)}$ cas pour $1\\,000$ personnes-années.\n\nDiviser par le nombre de personnes ignorerait la durée de suivi.`);
};
const evites = () => {
let r0, r1, N; do { r0 = rnd(4, 30); r1 = r0 - rnd(1, Math.min(12, r0 - 1)); N = pick([100, 200, 500, 1000, 2000]); } while (!Number.isInteger(N * (r0 - r1) / 100));
const n = N * (r0 - r1) / 100;
return ex('Événements évités', 'Utiliser une différence de risques', `Le risque de récidive en un an est de $${r0}$ % avec le traitement habituel et de $${r1}$ % avec le médicament A.\n\n**Combien de récidives évite-t-on en moyenne en donnant le médicament A à $${nb(N)}$ patients, plutôt que le traitement habituel ?**`, n,
'Combien de récidives attend-on dans chaque cas ?', 'La différence de risques s\'applique au nombre de patients traités.',
`Différence de risques : $${r0} - ${r1} = ${r0 - r1}$ points de pourcentage.\n\n$${nb(N)} \\times ${nb((r0 - r1) / 100)} = ${nb(n)}$ récidive${n > 1 ? 's' : ''} évitée${n > 1 ? 's' : ''}.\n\nDire que le risque relatif est de $${nb(arr(r1 / r0, 2))}$ environ ne suffit pas : le bénéfice concret dépend du risque de départ.`);
};
const kmCourbe = (m, xm, px, nom = 'Survie') => {
const g = repere(xm, px, 1, 0.1, 'mois', nom), p = [[0, 1], ...m]; let b = g.b;
p.forEach(([t, s], i) => { const f = i + 1 < p.length ? p[i + 1][0] : xm; b += L(g.X(t), g.Y(s), g.X(f), g.Y(s), { c: BLEU, w: 2.5 }); if (i) b += L(g.X(t), g.Y(p[i - 1][1]), g.X(t), g.Y(s), { c: BLEU, w: 2.5 }); });
return svg(g.w, g.h, `Courbe de survie en escalier, temps en mois de 0 à ${xm}. Survie 1 au départ, puis ${m.map(([t, s]) => `${dec(s)} à partir de ${t} mois`).join(', ')}.`, b);
};
const marches = () => { const px = pick([2, 3, 4, 6]), t = melange([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5).sort((a, b) => a - b); let s = 10; const m = t.map((x) => { s -= rnd(1, 2); return [x * px, s / 10]; }); return m[4][1] < 0.45 && m[4][1] > 0.05 ? [m, 10 * px, px] : marches(); };
const lireKM = () => {
const [m, xm, px] = marches(), i = rnd(0, 3), t = m[i][0] + px / 2 < m[i + 1][0] ? m[i][0] + px / 2 : m[i][0], s = m[i][1], a = Math.random() < 0.5;
const te = nb(t);
return ex('Lire une probabilité de survie', 'Lire une courbe de Kaplan-Meier', `La courbe donne la proportion estimée de patients sans rechute en fonction du temps (en mois).${kmCourbe(m, xm, px, 'Sans rechute')}**Quelle est la probabilité estimée ${a ? `de ne pas avoir rechuté à $${te}$ mois` : `d'avoir rechuté au cours des $${te}$ premiers mois`} ?**`, a ? s : arr(1 - s, 1),
`Repère $${te}$ mois sur l'axe horizontal, puis lis la hauteur de la courbe.`, a ? 'À l\'endroit d\'une marche, la valeur est celle du bas de la marche.' : 'La courbe donne la proportion **sans** rechute : prends le complément à $1$.',
`À $${te}$ mois, la courbe est à la hauteur $${nb(s)}$${m.some((x) => x[0] === t) ? ' (en bas de la marche, car l\'événement a eu lieu)' : ''}.\n\n${a ? `La probabilité estimée de ne pas avoir rechuté est donc $${nb(s)}$.` : `La probabilité estimée d'avoir rechuté est $1 - ${nb(s)} = ${nb(arr(1 - s, 1))}$.`}\n\nEntre deux marches, la courbe est horizontale : aucune rechute n'a été observée dans cet intervalle.`);
};
const medianeKM = () => {
const [m, xm, px] = marches(), k = m.find((x) => x[1] <= 0.5);
return ex('Médiane de survie sur une courbe', 'Lire une médiane de survie', `La courbe donne la survie estimée d'un groupe de patients en fonction du temps (en mois). La **médiane de survie** est le premier temps où cette survie est inférieure ou égale à $0{,}5$.${kmCourbe(m, xm, px)}**Quelle est la médiane de survie, en mois ?**`, k[0],
'Repère la hauteur $0{,}5$ sur l\'axe vertical.', 'Suis la courbe depuis la gauche : à quelle date descend-elle à cette hauteur, ou au-dessous ?',
`Avant $${k[0]}$ mois, la courbe est au-dessus de $0{,}5$. À $${k[0]}$ mois, elle descend à $${nb(k[1])}$.\n\nMédiane : $${k[0]}$ mois.\n\nOn estime donc que la moitié des patients au moins ont eu l'événement à cette date. Contrairement à la moyenne, la médiane se lit même si certains patients n'ont pas encore eu l'événement à la fin de l'étude.`);
};
const jugerCohorte = () => {
let n1, n0, a, c, r1, r0; do { n1 = pick([200, 400, 500, 1000]); n0 = pick([200, 400, 500, 1000]); r1 = rnd(6, 30) / 100; r0 = rnd(2, 15) / 100; a = arr(n1 * r1, 6); c = arr(n0 * r0, 6); } while (r1 <= r0 || !Number.isInteger(a) || !Number.isInteger(c) || !clair(r1 / r0, 2) || arr(r1 / r0, 2) < 1.2 || a === c);
const rr = arr(r1 / r0, 2), or = a * (n0 - c) / ((n1 - a) * c), pc = (x) => arr(100 * x, 2); if (!clair(or, 2) || arr(or, 2) === rr) return jugerCohorte();
return juger('Lire une cohorte : juger des affirmations', 'Calculer et interpréter des risques', `Une cohorte suit pendant dix ans $${nb(n1)}$ fumeurs et $${nb(n0)}$ non-fumeurs. Une maladie apparaît chez $${a}$ fumeurs et $${c}$ non-fumeurs. Calculatrice utile.`,
() => [
C((y) => `Le risque sur dix ans est de $${y}$ % chez les fumeurs.`, pc(r1), [arr(100 * a / (a + c), 1), pc(r0)], `$\\dfrac{${a}}{${nb(n1)}} = ${nb(r1)}$.`),
C((y) => `Le risque relatif est d'environ $${y}$.`, rr, [arr(a / c, 2), arr(r1 - r0, 2)], `$\\dfrac{${nb(r1)}}{${nb(r0)}} ${eg(r1 / r0, 2)}$.`),
C((y) => `La différence de risques est de $${y}$ points de pourcentage.`, arr(100 * (r1 - r0), 2), [arr(100 * (rr - 1), 2), pc(r1)], `$${nb(pc(r1))} - ${nb(pc(r0))} = ${nb(arr(100 * (r1 - r0), 2))}$.`),
C((y) => `L'odds ratio est d'environ $${y}$.`, arr(or, 2), [arr(1 / or, 2), arr(a / c, 2)], `$\\dfrac{${a} \\times ${n0 - c}}{${n1 - a} \\times ${c}} ${eg(or, 2)}$.`),
P('Cette étude permet de calculer un risque relatif.', true, 'On est parti de l\'exposition et on a suivi les personnes : les risques ont un sens.'),
P('L\'étude prouve à elle seule que le tabac cause cette maladie.', false, 'Les fumeurs peuvent différer des non-fumeurs par d\'autres facteurs. Une association ne suffit pas à établir une cause.')
], 'Calcule d\'abord le risque dans chaque groupe.', '$RR = \\dfrac{R_1}{R_0}$, $DR = R_1 - R_0$, $OR = \\dfrac{ad}{bc}$.');
};
const etapeKM = () => {
let S, n, d, v; do { S = pick([0.9, 0.8, 0.75, 0.7, 0.6, 0.5, 0.96]); n = pick([8, 10, 12, 15, 16, 20, 24, 25, 40]); d = rnd(1, 3); v = S * (1 - d / n); } while (arr(v, 3) !== G.roundNum(v, 8));
const c = rnd(1, 4);
return ex('Une étape de la méthode de Kaplan-Meier', 'Mettre à jour une survie', `Juste avant le $${rnd(6, 24)}$e mois, la survie estimée est $${nb(S)}$. À ce moment, $${n + c}$ patients n'ont pas encore eu l'événement, mais $${c}$ d'entre eux ${c > 1 ? 'ont' : 'a'} déjà quitté l'étude. Parmi les patients **encore suivis**, $${d}$ ${d > 1 ? 'ont' : 'a'} l'événement ce mois-là.\n\n**Quelle est la nouvelle survie estimée ?**`.replace(/\$(\d+)\$e mois/, '$1e mois'), v,
'Combien de patients étaient réellement observables à cette date ?', 'Nouvelle survie $=$ ancienne survie $\\times \\left(1 - \\dfrac{\\text{événements}}{\\text{sujets encore suivis}}\\right)$.',
`Patients encore suivis : $${n + c} - ${c} = ${n}$.\n\nProportion qui passe cette date sans événement : $1 - \\dfrac{${d}}{${n}} = \\dfrac{${n - d}}{${n}}$.\n\nNouvelle survie : $${nb(S)} \\times \\dfrac{${n - d}}{${n}} = ${nb(v)}$.\n\nCompter les patients censurés parmi les sujets à risque ferait croire que la survie est meilleure qu'elle ne l'est.`);
};
const jugerSchema = () => juger('Schémas d\'étude et biais : juger des affirmations', 'Critiquer un protocole', 'Un comité de lecture examine plusieurs protocoles.',
() => [
P('Partir de $100$ malades et de $200$ témoins, puis relever leur exposition passée, est une étude cas-témoins.', true, 'On part de la maladie et on remonte vers l\'exposition.'),
P('Dans un essai, le tirage au sort équilibre en moyenne les facteurs de confusion, même inconnus.', true, 'C\'est son principal intérêt, à condition que l\'effectif soit suffisant.'),
P('L\'analyse en intention de traiter garde chaque patient dans le groupe où le sort l\'a placé.', true, 'Exclure ceux qui ont arrêté le traitement détruirait l\'équilibre créé par le tirage au sort.'),
P('Si les malades se souviennent mieux de leurs expositions que les témoins, l\'odds ratio peut être faussé.', true, 'C\'est le biais de mémoire, un biais de mesure.'),
P('L\'âge peut être un facteur de confusion entre une activité professionnelle et une maladie cardiaque.', true, 'Il est lié à l\'exposition et, indépendamment, à la maladie.'),
P('Une étude cas-témoins permet d\'estimer directement le risque de maladie chez les exposés.', false, 'L\'investigateur a choisi le nombre de malades : la proportion de malades n\'a pas de sens.'),
P('Augmenter l\'effectif supprime un biais de sélection.', false, 'L\'effectif réduit les fluctuations du hasard, pas une erreur systématique.'),
P('Une étude transversale permet de savoir si l\'exposition a précédé la maladie.', false, 'Les deux sont relevées au même moment : l\'ordre dans le temps reste inconnu.'),
P('Un ajustement statistique corrige aussi les facteurs qui n\'ont pas été mesurés.', false, 'On ne peut ajuster que sur des variables connues et relevées.'),
P('Pour étudier une maladie très rare, une cohorte est toujours le choix le moins coûteux.', false, 'Il faudrait suivre un très grand nombre de personnes : une étude cas-témoins est souvent plus réaliste.')
], 'Pour chaque protocole : de quoi part-on, de l\'exposition ou de la maladie ? Qui décide de l\'exposition ?', 'Cohorte : exposition, puis maladie. Cas-témoins : maladie, puis exposition. Essai : l\'exposition est tirée au sort.');
const kmTable = () => {
let n, l, S, ok; do { n = pick([20, 25, 30, 40, 50]); let k = n; S = 1; l = []; ok = true; [3, 6, 9].map((t) => t * pick([1, 1])).forEach((t) => { const d = rnd(1, 4), c = rnd(0, 5); l.push([t, k, d, c]); S *= 1 - d / k; k -= d + c; if (k < 5) ok = false; }); } while (!ok || !clair(S, 2) || S < 0.25 || l[0][3] + l[1][3] === 0);
const e = l.map(([, k, d]) => `\\left(1 - \\dfrac{${d}}{${k}}\\right)`).join(' \\times ');
return ex('Survie à partir d\'un tableau de suivi', 'Appliquer la méthode de Kaplan-Meier', `On suit $${n}$ patients. Une censure est comptée juste après l'événement du même mois.\n\n| Mois | $${l[0][0]}$ | $${l[1][0]}$ | $${l[2][0]}$ |\n| --- | --- | --- | --- |\n| Événements | $${l[0][2]}$ | $${l[1][2]}$ | $${l[2][2]}$ |\n| Censurés | $${l[0][3]}$ | $${l[1][3]}$ | $${l[2][3]}$ |\n\n**Quelle est la survie estimée à $${l[2][0]}$ mois ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(S, 2),
'Pour chaque mois, trouve le nombre de patients encore suivis juste avant.', 'On retire à chaque fois les événements **et** les censurés, puis on multiplie les proportions de survie.',
`Patients suivis juste avant chaque date : ${l.map(([t, k], i) => `$${k}$ à $${t}$ mois`).join(', ')}.\n\n$S(${l[2][0]}) = ${e} \\approx ${nb(arr(S, 2))}$.\n\nEn divisant simplement $${l.reduce((s, x) => s + x[2], 0)}$ événements par $${n}$ patients, on ferait comme si les censurés avaient tous été suivis jusqu'au bout.`);
};
const chaineRR = () => {
let n1, n0, a, c; do { n1 = pick([100, 200, 400, 500]); n0 = pick([200, 400, 500, 800]); a = rnd(2, 12) * n1 / 100 * pick([1, 2]); c = rnd(2, 10) * n0 / 100; } while (n1 === n0 || a / n1 <= c / n0 || !clair(a / n1 / (c / n0), 2) || !Number.isInteger(a) || !Number.isInteger(c) || a === c);
return travail({
sujet: 'risque relatif d\'une cohorte', corriger: Math.random() < 0.5 && '**Quel est le bon risque relatif, arrondi au centième ?**',
intro: `Une cohorte suit $${n1}$ personnes exposées à un solvant, dont $${a}$ tombent malades, et $${n0}$ personnes non exposées, dont $${c}$ tombent malades. On calcule le risque relatif.`,
etapes: [
{ juste: () => arr(a / n1, 4), faux: () => arr(a / (a + c), 4), dire: (v, f) => (f ? `risque chez les exposés : $${a} \\div ${a + c} ${eg(a / (a + c), 4)}$` : `risque chez les exposés : $${a} \\div ${n1} = ${nb(v[0])}$`), pourquoi: `$${a} \\div ${a + c}$ est la part des exposés parmi les malades. Un risque se calcule parmi les $${n1}$ exposés.` },
{ juste: () => arr(c / n0, 4), faux: () => arr(c / (n0 - c), 4), dire: (v, f) => (f ? `risque chez les non-exposés : $${c} \\div ${n0 - c} ${eg(c / (n0 - c), 4)}$` : `risque chez les non-exposés : $${c} \\div ${n0} = ${nb(v[1])}$`), pourquoi: `$${c} \\div ${n0 - c}$ est une **cote** (malades sur non-malades). Un risque se divise par l'effectif total du groupe, $${n0}$.` },
{ juste: (v) => arr(v[0] / v[1], 2), faux: (v) => arr(v[1] / v[0], 2), dire: (v, f) => (f ? `$RR = ${nb(v[1])} \\div ${nb(v[0])} ${eg(v[1] / v[0], 2)}$` : `$RR = ${nb(v[0])} \\div ${nb(v[1])} ${eg(v[0] / v[1], 2)}$`), pourquoi: 'Le quotient est inversé : on divise le risque des **exposés** par celui des non-exposés.' }
],
indice: 'À chaque ligne, demande-toi quel est le groupe au dénominateur.', indice2: '$RR = \\dfrac{a/(a + b)}{c/(c + d)}$ : chaque risque se calcule dans une ligne du tableau.',
controle: 'Le risque est plus élevé chez les exposés : le risque relatif doit dépasser $1$.'
});
};
const strates = () => {
const j = pick([0.02, 0.04, 0.05]), k = pick([3, 4, 5]), v = arr(j * k, 4), [ej, ev] = pick([[100, 900], [200, 800], [300, 700]]), a = ej * j + ev * v, c = ev * j + ej * v, rr = a / c;
if (!clair(rr, 1) || ![ej * j, ev * v, ev * j, ej * v].every((x) => Number.isInteger(arr(x, 6)))) return strates();
const I = (x) => arr(x, 4);
return ex('Un lien créé par l\'âge', 'Repérer une confusion par stratification', `Une cohorte étudie un lien entre une exposition et une maladie, séparément selon l'âge.\n\n| | Exposés | Malades | Non exposés | Malades |\n| --- | --- | --- | --- | --- |\n| Moins de 60 ans | $${ej}$ | $${I(ej * j)}$ | $${ev}$ | $${I(ev * j)}$ |\n| 60 ans et plus | $${ev}$ | $${I(ev * v)}$ | $${ej}$ | $${I(ej * v)}$ |\n\n**Donne le couple (risque relatif sans tenir compte de l'âge ; risque relatif chez les moins de 60 ans).**\n\n*Calculatrice utile. Arrondir au dixième.*`, `(${txt(arr(rr, 1))} ; 1)`,
'Additionne d\'abord les deux lignes, puis refais le calcul dans une seule ligne.', 'Compare ensuite le résultat global à celui obtenu à âge égal.',
`Tous âges réunis : $\\dfrac{${I(a)}/1\\,000}{${I(c)}/1\\,000} ${eg(rr, 1)}$.\n\nMoins de 60 ans : $\\dfrac{${I(ej * j)}/${ej}}{${I(ev * j)}/${ev}} = \\dfrac{${nb(j)}}{${nb(j)}} = 1$.\n\nChez les 60 ans et plus, le risque est de $${nb(v)}$ dans les deux groupes : le risque relatif vaut aussi $1$.\n\nLe lien global vient de l'âge : les personnes exposées sont plus âgées, et les plus âgées sont plus souvent malades. L'âge est un facteur de confusion.`, { placeholder: '(RR global ; RR chez les jeunes)' });
};
const jugerEssai = () => {
let n, r0, r1, ec, a, b, D; do { n = pick([400, 500, 800, 1000]); r0 = rnd(10, 30); r1 = r0 - rnd(2, 9); D = (r0 - r1) / 100; ec = Math.sqrt((r0 * (100 - r0) + r1 * (100 - r1)) / 1e4 / n); a = 100 * (D - 1.96 * ec); b = 100 * (D + 1.96 * ec); } while (r1 < 3 || !clair(a, 1) || !clair(b, 1) || Math.abs(a) < 0.3 || Math.abs(1 / D - Math.round(1 / D)) > 0 && !clair(1 / D, 0) || !clair(r1 / r0, 2));
const nnt = Math.ceil(1 / D - 1e-9), s = a > 0;
return juger('Lire les résultats d\'un essai : juger des affirmations', 'Juger un résultat d\'essai clinique', `Un essai randomisé compare un médicament A à un placebo, avec $${nb(n)}$ patients par groupe. Un accident survient en un an chez $${r0}$ % des patients sous placebo et $${r1}$ % des patients traités. L'intervalle de confiance à $95$ % de la différence de risques est $[${nb(arr(a, 1))} ; ${nb(arr(b, 1))}]$, en points de pourcentage.`,
() => [
P('La différence est significative au risque $5$ %.', s, `L'intervalle ${s ? 'ne contient pas' : 'contient'} $0$, la valeur « aucun effet » pour une différence.`),
C((y) => `D'après les proportions observées, il faut traiter $${y}$ patients pendant un an pour éviter un accident.`, nnt, [r0 - r1, nnt + 10], `$\\dfrac{1}{${nb(r0 / 100)} - ${nb(r1 / 100)}} = \\dfrac{1}{${nb(arr(D, 2))}}$, arrondi à l'entier supérieur : $${nnt}$.`),
C((y) => `Le risque relatif est d'environ $${y}$.`, arr(r1 / r0, 2), [arr(1 - r1 / r0, 2), arr(r0 / r1, 2)], `$\\dfrac{${r1}}{${r0}} ${eg(r1 / r0, 2)}$.`),
P('Pour un risque relatif, il faut regarder si l\'intervalle de confiance contient $1$, et non $0$.', true, 'Deux risques égaux donnent un quotient de $1$ et une différence de $0$.'),
P('Avec quatre fois plus de patients, l\'intervalle serait environ deux fois plus étroit.', true, 'La largeur varie comme $\\dfrac{1}{\\sqrt{n}}$.'),
P(`Le traitement évite un accident chez $${100 - r1}$ % des patients traités.`, false, `$${100 - r1}$ % des patients traités n'ont pas eu d'accident, mais $${100 - r0}$ % n'en auraient pas eu sans traitement.`),
P('Un résultat significatif garantit que le médicament est utile en pratique.', false, 'Il faut aussi juger la taille de l\'effet, les effets indésirables et le coût.')
], 'Pour une différence, quelle valeur correspond à « aucun effet » ?', '$NNT = \\dfrac{1}{R_0 - R_1}$, arrondi à l\'entier supérieur ; $RR = \\dfrac{R_1}{R_0}$.');
};
const nsnEssai = () => {
let p0, p1, x; do { p0 = pick([0.5, 0.4, 0.3, 0.2, 0.25, 0.1]); p1 = arr(p0 - pick([0.05, 0.1, 0.15, 0.2]), 2); x = 2.8 ** 2 * (p0 * (1 - p0) + p1 * (1 - p1)) / (p0 - p1) ** 2; } while (p1 <= 0.02 || Math.abs(x - Math.round(x)) < 0.02);
const n = Math.ceil(x), v0 = arr(p0 * (1 - p0), 4), v1 = arr(p1 * (1 - p1), 4);
return ex('Nombre de patients par groupe', 'Planifier un essai clinique', `On prévoit un essai contre placebo. On attend un risque de $${nb(100 * p0)}$ % sous placebo et de $${nb(arr(100 * p1, 2))}$ % sous médicament A. Avec un risque $\\alpha = 5$ % (bilatéral) et une puissance de $80$ %, il faut par groupe au moins $n = \\dfrac{(1{,}96 + 0{,}84)^{2}(v_0 + v_1)}{(p_0 - p_1)^{2}}$ patients, où $v = p(1 - p)$.\n\n**Combien de patients faut-il au minimum dans chaque groupe ?**\n\n*Calculatrice utile.*`, n,
'Calcule $v_0$ et $v_1$ avec des proportions entre $0$ et $1$.', '$(1{,}96 + 0{,}84)^{2} = 7{,}84$ ; arrondis à l\'entier supérieur à la fin.',
`$v_0 = ${nb(p0)} \\times ${nb(arr(1 - p0, 2))} = ${nb(v0)}$ et $v_1 = ${nb(p1)} \\times ${nb(arr(1 - p1, 2))} = ${nb(v1)}$.\n\n$n = \\dfrac{7{,}84 \\times (${nb(v0)} + ${nb(v1)})}{${nb(arr(p0 - p1, 2))}^{2}} \\approx ${nb(arr(x, 2))}$, donc $${nb(n)}$ patients par groupe, soit $${nb(2 * n)}$ en tout.\n\nPour détecter une différence deux fois plus petite, il en faudrait environ quatre fois plus.`, { placeholder: 'Un entier' });
};
const kmListe = () => {
const n = pick([8, 10]), l = melange(Array.from({ length: 24 }, (_, i) => i + 2)).slice(0, n).sort((a, b) => a - b).map((t) => [t, Math.random() < 0.6]); l[0][1] = true; l[n - 1][1] = false;
const c = l.filter((x) => !x[1]).length, T0 = l[n - 1][0]; let S = 1; const st = []; l.forEach(([t, e], i) => { if (e) { S *= 1 - 1 / (n - i); st.push([t, n - i]); } });
if (c < 3 || st.length < 3 || st.length > 5 || !clair(S, 2)) return kmListe();
const vm = st[st.length - 1][0], e = st.map((x) => `\\dfrac{${x[1] - 1}}{${x[1]}}`).join(' \\times ');
return ex('Survie à partir de la liste des patients', 'Construire une estimation de Kaplan-Meier', `Voici les durées de suivi (en mois) de $${n}$ patients. Le signe $+$ indique un patient **censuré** : il n'avait pas eu l'événement à la fin de son suivi.\n\n${l.map(([t, x]) => `$${t}${x ? '' : '^{+}'}$`).join(' ; ')}\n\n**Quelle est la survie estimée à $${vm}$ mois ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(S, 2),
'Seules les durées sans signe $+$ font descendre la courbe.', 'À chaque événement, compte les patients dont la durée est supérieure ou égale à cette date.',
`Événements et nombre de patients encore suivis juste avant : ${st.map(([t, k]) => `$${t}$ mois, $${k}$ patients`).join(' ; ')}.\n\n$S(${vm}) = ${e} \\approx ${nb(arr(S, 2))}$.\n\nSupprimer les $${c}$ patients censurés, ou les compter comme des événements, donnerait une survie trop basse.`);
};
const orVersRR = () => {
let p, o, v; do { p = pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5]); o = pick([1.5, 2, 2.5, 3, 4, 5]); v = o * p / (1 - p) / (1 + o * p / (1 - p)) / p; } while (!clair(v, 2));
const c = p / (1 - p), r1 = o * c / (1 + o * c);
return ex('De l\'odds ratio au risque relatif', 'Convertir un odds ratio', `Un article donne un odds ratio de $${nb(o)}$ entre une exposition et une complication. Chez les non-exposés, le risque de complication est de $${arr(100 * p)}$ %.\n\n**Quel est le risque relatif correspondant ?**\n\n*Calculatrice utile. Arrondir au centième.*`, arr(v, 2),
'Calcule la cote chez les non-exposés, puis chez les exposés.', 'Cote des exposés $= OR \\times$ cote des non-exposés ; ensuite, risque $= \\dfrac{\\text{cote}}{1 + \\text{cote}}$.',
`Cote des non-exposés : $\\dfrac{${nb(p)}}{${nb(arr(1 - p, 2))}} ${eg(c, 4)}$. Cote des exposés : ${o === arr(o) ? `$${o}` : `$${nb(o)}`} \\times \\dfrac{${nb(p)}}{${nb(arr(1 - p, 2))}} ${eg(o * c, 4)}$.\n\nRisque des exposés : $\\dfrac{\\text{cote}}{1 + \\text{cote}} ${eg(r1, 4)}$.\n\n$RR = \\dfrac{\\text{risque des exposés}}{${nb(p)}} ${eg(v, 2)}$.\n\n${p <= 0.1 ? 'La complication est peu fréquente : l\'odds ratio et le risque relatif restent assez proches.' : 'La complication est fréquente : l\'odds ratio est nettement plus éloigné de $1$ que le risque relatif. Le lire comme un risque relatif exagérerait le lien.'}`);
};
const intervalle = () => {
let mx, mn, T, v; do { mx = pick([10, 12, 15, 20, 24, 30]); mn = pick([2, 3, 4, 5, 6]); T = pick([3, 4, 5, 6, 8]); v = T * Math.log2(mx / mn); } while (!clair(v, 1) || mx / mn < 1.9);
return ex('Intervalle maximal entre deux injections', 'Choisir un rythme d\'administration', `À l'équilibre, on veut que la concentration du médicament A ne dépasse pas $${mx}$ mg/L et ne descende pas sous $${mn}$ mg/L. Sa demi-vie est de $${T}$ h.\n\n**Quel est l'intervalle maximal entre deux injections, en heures ?**${calc(1)}`, arr(v, 1),
'Pendant cet intervalle, la concentration passe du maximum au minimum.', `Résous $${mx}\\,e^{-k\\tau} = ${mn}$, avec $k = \\dfrac{\\ln 2}{${T}}$.`,
`$e^{-k\\tau} = \\dfrac{${mn}}{${mx}}$, donc $\\tau = \\dfrac{\\ln(${mx}/${mn})}{k} = ${T} \\times \\dfrac{\\ln(${mx}/${mn})}{\\ln 2} ${eg(v, 1)}$ h.\n\nContrôle : la concentration est divisée par $${nb(arr(mx / mn, 2))}$ environ, ce qui représente $${nb(arr(v / T, 2))}$ demi-vies.\n\nEn pratique, on choisit un intervalle plus court et facile à respecter, comme $6$, $8$, $12$ ou $24$ h.`.replace('environ, ce', Number.isInteger(mx / mn * 100) ? ', ce' : 'environ, ce').replace('$ ,', '$,'));
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_pass-08'(tier) {
return tire(tier, { 1: [persAnnees, evites, lireKM], 2: [jugerCohorte, etapeKM, medianeKM], 3: [jugerSchema, kmTable, chaineRR, chaineRR, strates], 4: [jugerEssai, nsnEssai, kmListe, orVersRR] });
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["pass-08"] = "b33a1a";
