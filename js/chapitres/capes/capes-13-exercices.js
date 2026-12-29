// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_cp_pc(p) {
return this.dec(p / 100);
},
gen_capes_13(t) {
if (this._cp_static()) return null;
const C = 'capes-13';
const pc = (p) => this._cp_pc(p);
if (t === 1) {
if (this.randInt(0, 1)) {
const pa = this.randChoice([20, 25, 40, 50, 60, 75, 80]);
const pab = this.randInt(1, pa / 5 - 1) * 5;
return this.makeExact(C, 1, 'Calcul d\'une probabilité conditionnelle',
'Appliquer la définition de $P_A(B)$',
`On donne $P(A) = ${pc(pa)}$ et $P(A \\cap B) = ${pc(pab)}$. Calculer $P_A(B)$.`,
this._cp_q(pab, pa),
'Par définition, $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$.',
'Divise la probabilité de l\'intersection par celle de l\'événement par lequel on conditionne.',
`$P_A(B) = \\frac{${pc(pab)}}{${pc(pa)}} = ${this.frac(pab, pa)}$.`);
}
const pa = this.randInt(1, 9) * 10; const pb = this.randInt(1, 19) * 5;
return this.makeExact(C, 1, 'Probabilités composées',
'Lire la probabilité d\'un chemin dans un arbre pondéré',
`On donne $P(A) = ${pc(pa)}$ et $P_A(B) = ${pc(pb)}$. Calculer $P(A \\cap B)$.`,
this._cp_q(pa * pb, 10000),
'La probabilité d\'un chemin est le produit des probabilités des branches qui le composent.',
'$P(A \\cap B) = P(A) \\times P_A(B)$.',
`$P(A \\cap B) = ${pc(pa)} \\times ${pc(pb)} = ${this.dec(pa * pb / 10000)}$.`);
}
if (t === 2) {
if (this.randInt(0, 1)) {
const pa = this.randInt(1, 9) * 10; const b1 = this.randInt(1, 19) * 5; let b2 = this.randInt(1, 19) * 5;
if (b2 === b1) b2 = b1 === 95 ? 50 : b1 + 5;
const num = pa * b1 + (100 - pa) * b2;
return this.makeExact(C, 2, 'Formule des probabilités totales',
'Utiliser la partition $\\{A, \\bar{A}\\}$',
`On donne $P(A) = ${pc(pa)}$, $P_A(B) = ${pc(b1)}$ et $P_{\\bar{A}}(B) = ${pc(b2)}$. Calculer $P(B)$.`,
this._cp_q(num, 10000),
'Additionner les probabilités des deux chemins de l\'arbre qui mènent à $B$.',
`$P(\\bar{A}) = ${pc(100 - pa)}$.`,
`$P(B) = P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B) = ${pc(pa)} \\times ${pc(b1)} + ${pc(100 - pa)} \\times ${pc(b2)} = ${this.dec(num / 10000)}$.`);
}
const pa = this.randInt(1, 9) * 10; const pb = this.randInt(1, 9) * 10;
const num = 100 * pa + 100 * pb - pa * pb;
return this.makeExact(C, 2, 'Événements indépendants',
'Utiliser l\'indépendance pour calculer une réunion',
`$A$ et $B$ sont deux événements indépendants tels que $P(A) = ${pc(pa)}$ et $P(B) = ${pc(pb)}$. Calculer $P(A \\cup B)$.`,
this._cp_q(num, 10000),
'Pour des événements indépendants, $P(A \\cap B) = P(A) \\times P(B)$.',
'$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
`$P(A \\cap B) = ${pc(pa)} \\times ${pc(pb)} = ${this.dec(pa * pb / 10000)}$, donc $P(A \\cup B) = ${pc(pa)} + ${pc(pb)} - ${this.dec(pa * pb / 10000)} = ${this.dec(num / 10000)}$.`);
}
if (t === 3) {
if (this.randInt(0, 1)) {
const pa = this.randChoice([1, 2, 4, 5, 10, 20]); const se = this.randChoice([80, 90, 95, 98, 99]); const fp = this.randChoice([1, 2, 5, 10]);
const num = pa * se; const den = pa * se + (100 - pa) * fp;
return this.makeExact(C, 3, 'Formule de Bayes',
'Inverser un conditionnement',
`Une maladie touche $${pa}$ % d'une population. Un test est positif chez $${se}$ % des malades et chez $${fp}$ % des personnes saines. On note $M$ l'événement « être malade » et $T$ l'événement « avoir un test positif ». Calculer $P_T(M)$ (valeur exacte).`,
this._cp_q(num, den),
'Construire l\'arbre ($M$ ou non, puis $T$ ou non), calculer $P(T)$ par la formule des probabilités totales.',
`$P_T(M) = \\frac{P(M \\cap T)}{P(T)}$.`,
`$P(M \\cap T) = ${pc(pa)} \\times ${pc(se)} = ${this.dec(num / 10000)}$ et $P(T) = ${this.dec(num / 10000)} + ${pc(100 - pa)} \\times ${pc(fp)} = ${this.dec(den / 10000)}$, donc $P_T(M) = ${this.frac(num, den)} ${num * 1000 % den ? '\\approx' : '='} ${this.dec(num / den, 3)}$.`);
}
const r = this.randInt(2, 8); const nn = this.randInt(2, 8);
const N = r + nn;
return this.makeExact(C, 3, 'Deux tirages sans remise',
'Utiliser un arbre pondéré pour des tirages successifs',
`Une urne contient $${r}$ boules rouges et $${nn}$ boules noires. On tire successivement et sans remise deux boules. Quelle est la probabilité d'obtenir deux boules de la même couleur ?`,
this._cp_q(r * (r - 1) + nn * (nn - 1), N * (N - 1)),
'Les probabilités du second tirage dépendent du résultat du premier.',
`Additionne les probabilités des chemins « rouge puis rouge » et « noire puis noire ».`,
`$P = P(R_1 \\cap R_2) + P(N_1 \\cap N_2) = ${this.frac(r, N)} \\times ${this.frac(r - 1, N - 1)} + ${this.frac(nn, N)} \\times ${this.frac(nn - 1, N - 1)} = ${this.frac(r * (r - 1) + nn * (nn - 1), N * (N - 1))}$.`);
}
if (this.randInt(0, 1)) {
const p = this.randChoice([5, 10, 15, 20, 25, 30, 40, 50]); const s = this.randChoice([90, 95, 99]);
let n = 0; let q = 1;
while (1 - q < s / 100 - 1e-12) { q *= (100 - p) / 100; n++; }
return this.makeExact(C, 4, 'Au moins un succès',
'Passer à l\'événement contraire pour des épreuves indépendantes',
`Un joueur gagne une partie avec probabilité $${pc(p)}$, les parties étant indépendantes. Quel est le nombre minimal $n$ de parties à jouer pour que la probabilité de gagner au moins une fois soit supérieure ou égale à $${pc(s)}$ ?`,
String(n),
'L\'événement contraire de « gagner au moins une fois » est « perdre toutes les parties ».',
`Résous $1 - ${pc(100 - p)}^n \\ge ${pc(s)}$ à l'aide du logarithme népérien.`,
`La probabilité de gagner au moins une fois en $n$ parties vaut $1 - ${pc(100 - p)}^n$. L'inéquation équivaut à $${pc(100 - p)}^n \\le ${this.dec(1 - s / 100)}$, soit $n \\ge \\frac{\\ln(${this.dec(1 - s / 100)})}{\\ln(${pc(100 - p)})} \\approx ${this.dec(Math.log(1 - s / 100) / Math.log(1 - p / 100), 2)}$ (on divise par un logarithme négatif). Le plus petit entier convenable est $n = ${n}$.`);
}
const r = this.randChoice([60, 70, 75, 80, 85, 90, 95]); const s = this.randChoice([5, 10, 15, 20, 25, 30, 40]);
return this.makeExact(C, 4, 'État stable d\'un système à deux états',
'Combiner probabilités totales et suites arithmético-géométriques',
`Chaque mois, un abonné reste abonné le mois suivant avec probabilité $${pc(r)}$, et une personne non abonnée s'abonne le mois suivant avec probabilité $${pc(s)}$. On note $p_n$ la probabilité qu'une personne soit abonnée le mois $n$. La suite $(p_n)$ converge vers $\\ell$. Calculer $\\ell$.`,
this._cp_q(s, 100 - r + s),
'Établir une relation de récurrence entre $p_{n+1}$ et $p_n$ par la formule des probabilités totales.',
`$p_{n+1} = ${pc(r)}\\,p_n + ${pc(s)}(1 - p_n)$ ; la limite est un point fixe.`,
`$p_{n+1} = ${this.dec((r - s) / 100)}\\,p_n + ${pc(s)}$. La suite est arithmético-géométrique de coefficient compris strictement entre $-1$ et $1$ ; sa limite vérifie $\\ell = ${this.dec((r - s) / 100)}\\,\\ell + ${pc(s)}$, d'où $\\ell = \\frac{${pc(s)}}{${this.dec((100 - r + s) / 100)}} = ${this.frac(s, 100 - r + s)}$.`);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list.slice());
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g + 0, b / g]; };
const fr = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
const ft = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
const vir = (x) => String(+x.toFixed(6)).replace('.', ',');
const rep = (l) => `(${l.join(';')})`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const juger = (o, vrai, faux, n = 4) => {
const k = rnd(1, 3);
return G._multiQuestion({
titre: o.titre, competence: o.competence || 'Juger une affirmation et savoir la justifier', sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: melange(vrai).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(melange(faux).slice(0, n - k).map(([t, p]) => ({ t, v: false, p })))
});
};
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
const manque = (banque, indice, indice2) => {
const b = pick(banque);
return qcm({
title: 'Hypothèse manquante', skill: 'Énoncer les hypothèses exactes d\'un théorème',
statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\n**Quelle hypothèse suffit-il d'ajouter pour pouvoir conclure ?**`,
options: b.h, explanations: b.f && ['', ...b.f], hint1: indice, hint2: indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
});
};
const refuter = (banque, indice, indice2) => {
const b = pick(banque);
return qcm({
title: 'Choisir un contre-exemple', skill: 'Réfuter une affirmation par un contre-exemple',
statement: `Un étudiant affirme : « ${b.a} »\n\nC'est faux. **Quel exemple le prouve ?**`,
options: b.o, explanations: b.f && ['', ...b.f], hint1: indice, hint2: indice2, solution: `Le contre-exemple est : ${b.o[0]}\n\n${b.p}`
});
};
const critique = (o) => exo(Object.assign({
title: `${o.juste ? 'Rectifier' : 'Critiquer'} une solution : ${o.titre}`, skill: o.juste ? 'Corriger une solution fausse' : 'Repérer la première étape fausse d\'une solution',
statement: `**Énoncé.** ${o.enonce}\n\n**Solution proposée par un étudiant.**\n\n${o.etapes.map((e, i) => `**Étape ${i + 1}.** ${e}`).join('\n\n')}\n\n${o.juste ? `Cette solution contient une erreur. ${o.juste.demande}` : 'Cette solution contient une erreur. **Quelle est la première étape fausse ?**\n\n*Écrire seulement son numéro.*'}`,
hint1: o.indice, hint2: o.indice2,
solution: `La première étape fausse est l'**étape ${o.fausse}**. ${o.pourquoi}\n\n**Solution correcte.** ${o.correction}`
}, o.juste ? { answer: o.juste.answer, placeholder: o.juste.placeholder } : { answer: String(o.fausse), acceptedAnswers: [`étape ${o.fausse}`], placeholder: 'Numéro de l\'étape' }));
const prevoir = (o) => exo({
title: `Prévoir une erreur d'élève : ${o.titre}`, skill: 'Comprendre une procédure d\'élève',
statement: `${o.contexte}\n\n${o.copies.map((c) => `• ${c}`).join('\n\n')}\n\nIl fait toujours la même erreur. **${o.demande}**${o.note ? `\n\n*${o.note}*` : ''}`,
answer: o.answer, placeholder: o.placeholder || 'Ce que l\'élève écrirait',
hint1: 'Refaire les calculs de l\'élève pour trouver la règle qu\'il applique, au lieu de chercher tout de suite le bon résultat.', hint2: o.indice,
solution: `**La règle de l'élève.** ${o.regle}\n\n**Ce qu'il répondrait.** ${o.calcul}\n\n**Le bon résultat.** ${o.juste}\n\n**Pour l'aider.** ${o.aide}`
});
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const divis = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
const arbre = (pa, ba, bn, noms = ['A', 'B']) => {
const [A, B] = noms, t = (x) => (x === null ? '?' : vir(x)), n = (x) => (x === null ? 'inconnue' : vir(x)), q = (x) => (x === null ? null : +(1 - x).toFixed(4)), bar = (x, y, s) => T(x, y, s) + L(x - 5, y - 13, x + 5, y - 13, { c: INK });
const feuille = (y, p, haut, x0, y0) => L(x0, y0, 232, y - 4, { c: SOFT }) + T((x0 + 232) / 2, (y0 + y - 4) / 2 - 6, t(p)) + (haut ? T(246, y, B) : bar(246, y, B));
return svg(290, 214, `Arbre pondéré. Première branche ${A} : probabilité ${n(pa)}. Branche contraire de ${A} : probabilité ${n(q(pa))}. Sachant ${A} : ${B} a la probabilité ${n(ba)}, son contraire ${n(q(ba))}. Sachant le contraire de ${A} : ${B} a la probabilité ${n(bn)}, son contraire ${n(q(bn))}.`,
L(20, 107, 102, 57, { c: SOFT }) + L(20, 107, 102, 157, { c: SOFT }) + T(54, 70, t(pa)) + T(54, 156, t(q(pa))) + T(116, 62, A) + bar(116, 164, A) + feuille(32, ba, true, 130, 57) + feuille(86, q(ba), false, 130, 57) + feuille(136, bn, true, 130, 159) + feuille(192, q(bn), false, 130, 159));
};
const d2 = (x) => +x.toFixed(4);
const pbArbre = () => {
const pa = rnd(1, 9) / 10, ba = rnd(1, 9) / 10, bn = rnd(1, 9) / 10; if (ba === bn || pa === 0.5) return pbArbre();
const [e, v, s] = pick([
[r`P(A \cap \bar B)`, pa * (1 - ba), r`$P(A \cap \bar B) = P(A) \times P_A(\bar B) = ${nb(pa)} \times ${nb(d2(1 - ba))}`], [r`P(\bar A \cap B)`, (1 - pa) * bn, r`$P(\bar A \cap B) = P(\bar A) \times P_{\bar A}(B) = ${nb(d2(1 - pa))} \times ${nb(bn)}`], [r`P(\bar A \cap \bar B)`, (1 - pa) * (1 - bn), r`$P(\bar A \cap \bar B) = P(\bar A) \times P_{\bar A}(\bar B) = ${nb(d2(1 - pa))} \times ${nb(d2(1 - bn))}`],
[r`P(\bar B)`, pa * (1 - ba) + (1 - pa) * (1 - bn), r`$A$ et $\bar A$ forment un système complet d'événements. $P(\bar B) = ${nb(pa)} \times ${nb(d2(1 - ba))} + ${nb(d2(1 - pa))} \times ${nb(d2(1 - bn))}`]
]);
return exo({
title: 'Lecture d\'un arbre pondéré', skill: 'Multiplier le long d\'un chemin',
statement: r`On donne l'arbre pondéré suivant ; un trait au-dessus d'une lettre désigne l'événement contraire.${arbre(pa, ba, bn)}**Calculer $${e}$.**

*Écrire un nombre décimal.*`,
answer: vir(v), placeholder: 'Un nombre décimal', hint1: e.includes('cap') ? 'Repérer le chemin qui correspond à cette intersection.' : r`Combien de chemins mènent à $\bar B$ ?`, hint2: r`La probabilité d'un chemin est le produit des probabilités de ses branches. Les probabilités du second niveau sont **conditionnelles**.`,
solution: r`Une probabilité du second niveau est conditionnelle : elle se lit sachant l'événement qui la précède.

${s} = ${nb(d2(v))}$.

Contrôle : les probabilités des quatre chemins ont pour somme $1$.`
});
};
const pbEffectifs = () => {
const [a, b, c, d] = Array.from({ length: 4 }, () => rnd(3, 28)), N = a + b + c + d, [q, num1, den, t] = pick([
['étudie l\'espagnol, sachant qu\'il est interne', a, a + b, 'internes'], ['est interne, sachant qu\'il étudie l\'espagnol', a, a + c, 'élèves qui étudient l\'espagnol'], ['n\'est pas interne, sachant qu\'il étudie l\'allemand', d, b + d, 'élèves qui étudient l\'allemand'], ['étudie l\'allemand, sachant qu\'il n\'est pas interne', d, c + d, 'élèves qui ne sont pas internes']]);
return exo({
title: 'Probabilité conditionnelle avec des effectifs', skill: 'Changer d\'univers de référence',
statement: r`Dans un lycée, chaque élève d'un groupe étudie l'espagnol ou l'allemand, mais pas les deux.

• Internes : $${a}$ étudient l'espagnol et $${b}$ l'allemand.

• Non internes : $${c}$ étudient l'espagnol et $${d}$ l'allemand.

On choisit un élève au hasard dans ce groupe. **Quelle est la probabilité qu'il ${q} ?**

*Fraction irréductible.*`,
answer: ft(num1, den), placeholder: 'Une fraction', hint1: r`« Sachant que » donne la population dans laquelle on travaille.`, hint2: r`$P_A(B) = \frac{\text{nombre d'issues de } A \cap B}{\text{nombre d'issues de } A}$ quand les issues sont équiprobables.`,
solution: r`Le choix est fait au hasard : les issues sont équiprobables. On ne garde que les ${t}, au nombre de $${den}$.

Parmi eux, $${num1}$ vérifient la condition. La probabilité est $\frac{${num1}}{${den}}${fr(num1, den) === `\\frac{${num1}}{${den}}` ? '' : ` = ${fr(num1, den)}`}$.

Diviser par l'effectif total, $${N}$, donnerait la probabilité de l'intersection.`
});
};
const pbIndep = () => {
const a = rnd(1, 8) / 10, b = rnd(1, 8) / 10, u = d2(a + b - a * b);
return exo({
title: 'Probabilité retrouvée avec l\'indépendance', skill: 'Traduire l\'indépendance par une équation',
statement: r`$A$ et $B$ sont deux événements **indépendants**, avec $P(A) = ${nb(a)}$ et $P(A \cup B) = ${nb(u)}$.

**Calculer $P(B)$.**

*Écrire un nombre décimal.*`,
answer: vir(b), placeholder: 'Un nombre décimal', hint1: r`Écrire $P(A \cup B)$ en fonction de $P(A)$, $P(B)$ et $P(A \cap B)$.`, hint2: r`L'indépendance donne $P(A \cap B) = P(A)P(B)$. Il reste une équation du premier degré.`,
solution: r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$, et $P(A \cap B) = P(A)P(B)$ par indépendance.

Avec $x = P(B)$ : $${nb(u)} = ${nb(a)} + x - ${nb(a)}x$, donc $${nb(d2(1 - a))}x = ${nb(d2(u - a))}$ et $x = ${nb(b)}$.

Indépendants ne veut pas dire incompatibles : ici $P(A \cap B) = ${nb(d2(a * b))} \neq 0$.`
});
};
const pbManquant = () => {
const pa = rnd(2, 8) / 10, ba = rnd(1, 9) / 10, bn = rnd(1, 9) / 10, pb = d2(pa * ba + (1 - pa) * bn); if (ba === bn || pa === 0.5) return pbManquant();
const w = Math.random() < 0.5;
return exo({
title: 'Branche manquante d\'un arbre', skill: 'Utiliser la formule des probabilités totales à l\'envers',
statement: r`Dans l'arbre pondéré suivant, deux probabilités sont inconnues ; un trait au-dessus d'une lettre désigne l'événement contraire.${arbre(pa, w ? null : ba, w ? bn : null)}On sait de plus que $P(B) = ${nb(pb)}$.

**Calculer $${w ? 'P_A(B)' : r`P_{\bar A}(B)`}$.**

*Écrire un nombre décimal.*`,
answer: vir(w ? ba : bn), placeholder: 'Un nombre décimal', hint1: r`Écrire $P(B)$ comme une somme de deux termes, un par chemin.`, hint2: r`$P(B) = P(A)P_A(B) + P(\bar A)P_{\bar A}(B)$ : une seule inconnue reste.`,
solution: r`$A$ et $\bar A$ forment un système complet d'événements : $P(B) = P(A)P_A(B) + P(\bar A)P_{\bar A}(B)$.

Donc $${nb(pb)} = ${w ? `${nb(pa)}x + ${nb(d2(1 - pa))} \\times ${nb(bn)}` : `${nb(pa)} \\times ${nb(ba)} + ${nb(d2(1 - pa))}x`}$, soit $${nb(w ? pa : d2(1 - pa))}x = ${nb(d2(w ? pa * ba : (1 - pa) * bn))}$.

On obtient $x = ${nb(w ? ba : bn)}$, qui est bien compris entre $0$ et $1$.`
});
};
const pbEleve = () => {
const f = () => { const N = 5 * rnd(8, 20), A = rnd(10, N - 10), k = rnd(4, A - 4); return [N, A, k]; }, L = [f(), f(), f()], [p, q, s] = L;
if (new Set(L.map(([n, a, k]) => a + '/' + k)).size < 3 || L.some(([n, a, k]) => pgcd(k, n) === 1 && n > 60)) return pbEleve();
return prevoir({
titre: 'intersection ou condition', contexte: r`Un élève calcule la probabilité $P_F(C)$ dans des groupes où $F$ est « être une fille » et $C$ « faire partie de la chorale ». Voici deux de ses copies.`,
copies: [p, q].map(([N, A, k]) => r`$${N}$ élèves, dont $${A}$ filles ; $${k}$ filles font partie de la chorale : $P_F(C) = ${fr(k, N)}$`), demande: r`Que trouverait-il avec $${s[0]}$ élèves, dont $${s[1]}$ filles, et $${s[2]}$ filles dans la chorale ? Donner une fraction irréductible.`,
answer: ft(s[2], s[0]), placeholder: 'Une fraction', indice: r`Dans la copie de départ, par quel effectif a-t-il divisé $${p[2]}$ ?`, regle: r`Il divise par l'effectif total, et non par le nombre de filles. Il calcule donc $P(F \cap C)$ au lieu de $P_F(C)$.`,
calcul: r`$\frac{${s[2]}}{${s[0]}}${pgcd(s[2], s[0]) > 1 ? ` = ${fr(s[2], s[0])}` : ''}$.`, juste: r`$P_F(C) = \frac{${s[2]}}{${s[1]}}${pgcd(s[2], s[1]) > 1 ? ` = ${fr(s[2], s[1])}` : ''}$.`,
aide: r`Lui faire dire la phrase en français : « parmi les filles, quelle proportion fait partie de la chorale ? ». Le groupe de référence est celui des filles.`
});
};
const pbTirages = () => {
const r0 = rnd(3, 7), v = rnd(2, 6), N = r0 + v, m = pick([['R', 'R', 'V'], ['R', 'V', 'R'], ['V', 'R', 'R'], ['V', 'V', 'R'], ['R', 'R', 'R'], ['V', 'R', 'V']]);
let a = r0, b = v, n = N; const F = m.map((c) => { const t = c === 'R' ? [a--, n--] : [b--, n--]; return t; });
if (F.some(([x]) => x <= 0)) return pbTirages();
const P = F.reduce((s, [x, y]) => [s[0] * x, s[1] * y], [1, 1]), nom = { R: 'rouge', V: 'verte' };
return exo({
title: 'Trois tirages successifs sans remise', skill: 'Appliquer la formule des probabilités composées',
statement: r`Une urne contient $${r0}$ boules rouges et $${v}$ boules vertes, indiscernables au toucher. On tire successivement trois boules, **sans remise**.

**Quelle est la probabilité d'obtenir, dans cet ordre, une boule ${m.map((c) => nom[c]).join(', puis une ')} ?**

*Fraction irréductible.*`,
answer: ft(...P), placeholder: 'Une fraction', hint1: r`Après chaque tirage, la composition de l'urne change.`, hint2: r`$P(A \cap B \cap C) = P(A) \times P_A(B) \times P_{A \cap B}(C)$.`,
solution: r`Soit $A$, $B$ et $C$ les résultats demandés pour les trois tirages. Formule des probabilités composées :

$P(A \cap B \cap C) = P(A) \times P_A(B) \times P_{A \cap B}(C) = ${F.map(([x, y]) => `\\frac{${x}}{${y}}`).join(r` \times `)} = ${fr(...P)}$.

Les tirages ne sont pas indépendants : la probabilité du deuxième dépend du résultat du premier.`
});
};
const pbCritique = (juste) => {
const pm1 = pick([1, 2, 4, 5, 10]) / 100, se = pick([90, 95, 98, 80]) / 100, fp = pick([5, 10, 2]) / 100, bad = juste === true ? pick([1, 3]) : rnd(1, 4), vp = d2(pm1 * se), fpn = d2((1 - pm1) * fp), pt = d2(vp + fpn), R = red(Math.round(vp * 10000), Math.round(pt * 10000)), sp = d2(1 - fp);
const v1 = bad === 1 ? d2((1 - pm1) * sp) : fpn, tot = d2(vp + v1);
if (bad === 3 && d2(pm1 + fp) === pt) return pbCritique(juste);
return critique({
titre: 'test de dépistage', enonce: r`Une maladie touche $${nb(d2(pm1 * 100))}\,\%$ d'une population. Un test est positif pour $${Math.round(se * 100)}\,\%$ des malades et négatif pour $${Math.round(sp * 100)}\,\%$ des personnes saines. On note $M$ « être malade » et $T$ « avoir un test positif ». Calculer $P_T(M)$.`,
etapes: [bad === 1 ? r`D'après l'énoncé, $P(M) = ${nb(pm1)}$, $P_M(T) = ${nb(se)}$ et $P_{\bar M}(T) = ${nb(sp)}$.` : r`D'après l'énoncé, $P(M) = ${nb(pm1)}$, $P_M(T) = ${nb(se)}$ et $P_{\bar M}(T) = 1 - ${nb(sp)} = ${nb(fp)}$.`,
bad === 2 ? r`Donc $P(M \cap T) = P_M(T) = ${nb(se)}$.` : r`Donc $P(M \cap T) = P(M)P_M(T) = ${nb(vp)}$.`,
bad === 2 ? r`Formule des probabilités totales : $P(T) = P(M \cap T) + P(\bar M \cap T) = ${nb(se)} + ${nb(fpn)} = ${nb(d2(se + fpn))}$.` : bad === 3 ? r`Formule des probabilités totales : $P(T) = P_M(T) + P_{\bar M}(T) = ${nb(se)} + ${nb(fp)} = ${nb(d2(se + fp))}$.` : r`Formule des probabilités totales : $P(T) = ${nb(vp)} + ${nb(d2(1 - pm1))} \times ${nb(bad === 1 ? sp : fp)} = ${nb(tot)}$.`,
bad === 4 ? r`On conclut : $P_T(M) = P_M(T) = ${nb(se)}$.` : r`On conclut : $P_T(M) = \frac{P(M \cap T)}{P(T)} = \frac{${nb(bad === 2 ? se : vp)}}{${nb(bad === 2 ? d2(se + fpn) : bad === 3 ? d2(se + fp) : tot)}}$.`],
fausse: bad,
pourquoi: [r`$${nb(sp)}$ est la probabilité d'un test **négatif** pour une personne saine : c'est $P_{\bar M}(\bar T)$. Donc $P_{\bar M}(T) = ${nb(fp)}$.`, r`$P_M(T)$ est une probabilité parmi les malades. Pour l'intersection, il faut multiplier par $P(M)$ : $${nb(pm1)} \times ${nb(se)} = ${nb(vp)}$.`,
r`Chaque probabilité conditionnelle doit être multipliée par le poids de sa condition : $P(T) = P(M)P_M(T) + P(\bar M)P_{\bar M}(T)$.`, r`On a échangé la condition et l'événement : $P_M(T)$ concerne les malades, $P_T(M)$ les personnes dont le test est positif.`][bad - 1],
correction: r`$P(M \cap T) = ${nb(pm1)} \times ${nb(se)} = ${nb(vp)}$ et $P(\bar M \cap T) = ${nb(d2(1 - pm1))} \times ${nb(fp)} = ${nb(fpn)}$, donc $P(T) = ${nb(pt)}$ et $P_T(M) = \frac{${nb(vp)}}{${nb(pt)}} = ${fr(...R)}$, ${d2(R[0] / R[1] * 100) % 1 === 0 ? 'soit' : 'soit environ'} $${nb(+(R[0] / R[1]).toFixed(2))}$.`,
indice: r`Écrire chaque probabilité avec une phrase : « parmi…, la proportion de… ».`, indice2: r`$P(T) = P(M)P_M(T) + P(\bar M)P_{\bar M}(T)$ et $P_T(M) = \frac{P(M \cap T)}{P(T)}$.`,
juste: juste === true ? { demande: r`**Quelle est la valeur exacte de $P_T(M)$ ?**

*Fraction irréductible.*`, answer: ft(...R), placeholder: 'Une fraction' } : null
});
};
const pbRectifier = () => pbCritique(true);
const pbTableau = () => {
const a = rnd(4, 24), b = rnd(4, 24), k = rnd(2, 5), c = a * k;
return exo({
title: 'Effectif à trouver pour l\'indépendance', skill: 'Caractériser l\'indépendance par des proportions',
statement: r`Dans un groupe, on note $S$ « faire du sport » et $M$ « faire de la musique ».

• Parmi ceux qui font du sport, $${a}$ font de la musique et $${b}$ n'en font pas.

• Parmi ceux qui ne font pas de sport, $${c}$ font de la musique et $n$ n'en font pas.

On choisit une personne au hasard. **Pour quel entier $n$ les événements $S$ et $M$ sont-ils indépendants ?**`,
answer: String(b * k), placeholder: 'Un entier', hint1: r`L'indépendance signifie que la proportion de musiciens est la même parmi les sportifs et parmi les autres.`, hint2: r`$P_S(M) = P_{\bar S}(M)$ s'écrit $\frac{${a}}{${a + b}} = \frac{${c}}{${c} + n}$.`,
solution: r`$S$ et $M$ sont indépendants si et seulement si $P_S(M) = P(M)$, ce qui équivaut à $P_S(M) = P_{\bar S}(M)$ (formule des probabilités totales).

$\frac{${a}}{${a + b}} = \frac{${c}}{${c} + n}$ équivaut à $${a}(${c} + n) = ${c} \times ${a + b}$, soit $${a}n = ${c * b}$ et $n = ${b * k}$.

Les deux lignes d'effectifs sont proportionnelles : $${c} = ${k} \times ${a}$ et $${b * k} = ${k} \times ${b}$.`
});
};
const pbDeuxTests = () => {
const [x, y] = [rnd(1, 9), rnd(1, 9)], se = pick([9, 8, 7, 6]), fp = pick([1, 2, 3]), n = rnd(2, 3), A = x * se ** n, B = y * fp ** n, R = red(A, A + B); if (x === y || pgcd(x, y) > 1 || R[1] > 400) return pbDeuxTests();
return exo({
title: 'Plusieurs indices indépendants', skill: 'Réviser une probabilité avec plusieurs observations',
statement: r`Une pièce provient de l'atelier $A$ avec la probabilité $${fr(x, x + y)}$, sinon de l'atelier $B$. Une mesure donne « conforme » avec la probabilité $${nb(se / 10)}$ si la pièce vient de $A$, et $${nb(fp / 10)}$ si elle vient de $B$. On fait ${n === 2 ? 'deux' : 'trois'} mesures, indépendantes une fois l'atelier connu. ${n === 2 ? 'Les deux' : 'Les trois'} résultats sont « conforme ».

**Quelle est la probabilité que la pièce vienne de l'atelier $A$ ?**

*Fraction irréductible.*`,
answer: ft(...R), placeholder: 'Une fraction', hint1: r`Calculer la probabilité d'avoir ${n === 2 ? 'deux' : 'trois'} résultats « conforme », en distinguant les deux ateliers.`, hint2: r`Sachant l'atelier, les mesures sont indépendantes : on obtient $${nb(se / 10)}^${n}$ ou $${nb(fp / 10)}^${n}$. Puis formule de Bayes.`,
solution: r`Soit $C$ « tous les résultats sont conformes ». $P_A(C) = ${nb(se / 10)}^${n}$ et $P_B(C) = ${nb(fp / 10)}^${n}$.

$A$ et $B$ forment un système complet d'événements : $P(C) = ${fr(x, x + y)} \times ${nb(se / 10)}^${n} + ${fr(y, x + y)} \times ${nb(fp / 10)}^${n}$.

Formule de Bayes : $P_C(A) = \frac{P(A)P_A(C)}{P(C)} = \frac{${x} \times ${se}^${n}}{${x} \times ${se}^${n} + ${y} \times ${fp}^${n}} = \frac{${A}}{${A + B}}${fr(A, A + B) === `\\frac{${A}}{${A + B}}` ? '' : ` = ${fr(A, A + B)}`}$ (on a multiplié les deux termes par $${x + y} \times 10^${n}$).

Les mesures ne sont pas indépendantes **sans** connaître l'atelier : un résultat « conforme » rend le suivant plus probable.`
});
};
const pbPrevalence = () => {
const pm1 = rnd(1, 18) * 5 / 100, se = pick([80, 90, 70, 60]) / 100, fp = pick([10, 20, 30]) / 100, pt = d2(pm1 * se + (1 - pm1) * fp);
return exo({
title: 'Proportion retrouvée avec un test imparfait', skill: 'Résoudre un problème inverse',
statement: r`Un test est positif pour $${se * 100 | 0}\,\%$ des personnes atteintes et pour $${Math.round(fp * 100)}\,\%$ des personnes non atteintes. Dans une population, $${nb(d2(pt * 100))}\,\%$ des tests sont positifs.

**Quelle est la proportion de personnes atteintes ?**

*Écrire un nombre décimal entre $0$ et $1$.*`,
answer: vir(pm1), placeholder: 'Un nombre décimal', hint1: r`Noter $p$ la proportion cherchée et exprimer la probabilité d'un test positif en fonction de $p$.`, hint2: r`Formule des probabilités totales : $P(T) = pP_M(T) + (1 - p)P_{\bar M}(T)$.`,
solution: r`Soit $p$ la proportion de personnes atteintes. Formule des probabilités totales :

$${nb(pt)} = ${nb(se)}p + ${nb(fp)}(1 - p) = ${nb(fp)} + ${nb(d2(se - fp))}p$.

Donc $${nb(d2(se - fp))}p = ${nb(d2(pt - fp))}$ et $p = ${nb(pm1)}$.

La proportion de tests positifs ($${nb(pt)}$) n'est donc pas la proportion de personnes atteintes.`
});
};
const pbManque = () => manque([
{ s: r`$A$ et $B$ sont deux événements de probabilité strictement positive.`, c: r`$P(A \cap B) = P(A)P(B)$.`, h: [r`$A$ et $B$ sont indépendants.`, r`$A$ et $B$ sont incompatibles.`, r`$A \cup B$ est l'univers.`, r`$P(A) = P(B)$`],
f: [
r`Si $A$ et $B$ sont incompatibles, $P(A \cap B) = 0$, alors que $P(A)P(B) > 0$.`,
r`Prenez un dé, $A$ « au plus $4$ » et $B$ « au moins $3$ » : $P(A \cap B) = \frac{1}{3}$ et $P(A)P(B) = \frac{4}{9}$.`,
r`Avec $B = A$ et $P(A) = \frac{1}{2}$, $P(A \cap B) = \frac{1}{2}$ et $P(A)P(B) = \frac{1}{4}$.`
], p: r`C'est la définition de l'indépendance. Si $A$ et $B$ sont incompatibles, $P(A \cap B) = 0$ alors que $P(A)P(B) > 0$.` },
{ s: r`$A_1, A_2, A_3$ sont trois événements de probabilité non nulle, et leur réunion est l'univers.`, c: r`Pour tout événement $B$ : $P(B) = \sum_{i=1}^{3} P(A_i)P_{A_i}(B)$.`, h: [r`$A_1$, $A_2$ et $A_3$ sont deux à deux incompatibles.`, r`$A_1$, $A_2$ et $A_3$ sont deux à deux indépendants.`, r`$A_1$, $A_2$ et $A_3$ ont la même probabilité.`, r`$B$ est inclus dans $A_1$.`],
f: [
r`Des événements indépendants de probabilité non nulle ont des issues communes : elles seraient comptées plusieurs fois.`,
r`L'égalité des probabilités n'empêche pas les $A_i$ d'avoir des issues communes, qui seraient comptées plusieurs fois.`,
r`Même si $B$ est inclus dans $A_1$, une partie de $B$ peut aussi être dans $A_2$ : elle serait comptée deux fois.`
], p: r`Il faut un système complet d'événements : la réunion est l'univers, **et** les événements sont deux à deux incompatibles. Sinon, certaines issues sont comptées plusieurs fois.` },
{ s: r`$A$ et $B$ sont deux événements de probabilité strictement positive.`, c: r`$P_A(B) = P_B(A)$.`, h: [r`$P(A) = P(B)$`, r`$A$ et $B$ sont indépendants.`, r`$A \cup B$ est l'univers.`, r`$A$ est inclus dans $B$.`],
f: [
r`Si $A$ et $B$ sont indépendants, $P_A(B) = P(B)$ et $P_B(A) = P(A)$ : ces deux nombres peuvent être différents.`,
r`Avec un dé, $A$ « au plus $5$ » et $B$ « au moins $4$ », $P_A(B) = \frac{2}{5}$ et $P_B(A) = \frac{2}{3}$.`,
r`Si $A$ est inclus dans $B$, $P_A(B) = 1$, mais $P_B(A)$ est en général plus petit.`
], p: r`$P_A(B) = \frac{P(A \cap B)}{P(A)}$ et $P_B(A) = \frac{P(A \cap B)}{P(B)}$ : l'égalité est vraie si $P(A) = P(B)$. Si $A$ et $B$ sont indépendants, ces deux nombres valent $P(B)$ et $P(A)$, en général différents.` },
{ s: r`$X$ compte les succès dans $n$ répétitions d'une épreuve de Bernoulli de paramètre $p$.`, c: r`$X$ suit la loi binomiale $\mathcal{B}(n ; p)$.`, h: [r`Les répétitions sont indépendantes.`, r`$n$ est grand.`, r`$p = \frac{1}{2}$`, r`Au moins un succès est obtenu.`],
f: [
r`Un grand nombre de tirages sans remise reste un cas où les épreuves s'influencent : la loi n'est pas binomiale.`,
r`La loi binomiale existe pour tout $p$ : cette valeur particulière n'apporte rien. Quel lien y a-t-il entre les épreuves ?`,
r`Au contraire, une variable binomiale peut valoir $0$. Citez les conditions sur les répétitions.`
], p: r`Il faut citer les trois points : $n$ répétitions, identiques, **indépendantes**. Des tirages sans remise sont des épreuves de même paramètre, mais pas indépendantes.` }
], 'Écrire la définition ou le théorème complet, puis repérer ce qui manque.', 'Tester avec un lancer de dé équilibré et des événements simples.');
const pbRefuter = () => refuter([
{ a: 'Deux événements incompatibles sont indépendants.', o: [r`Un dé équilibré : $A$ « obtenir $1$ », $B$ « obtenir $2$ »`, r`Un dé équilibré : $A$ « obtenir un nombre pair », $B$ « obtenir un multiple de $3$ »`, r`Un dé équilibré : $A$ « obtenir $7$ », $B$ « obtenir $1$ »`, r`Un dé équilibré : $A$ « obtenir au moins $3$ », $B$ « obtenir un nombre pair »`],
f: [
r`Le nombre $6$ réalise les deux événements : ils ne sont pas incompatibles.`,
r`$A$ est impossible : $P(A \cap B)$ et $P(A)P(B)$ sont nuls tous les deux, donc l'affirmation est vérifiée.`,
r`Les nombres $4$ et $6$ réalisent les deux événements : ils ne sont pas incompatibles.`
], p: r`$P(A \cap B) = 0$ et $P(A)P(B) = \frac{1}{36}$. Quand $A$ est « obtenir $7$ », événement impossible, les deux membres sont nuls. Dans les deux autres cas, les événements ne sont pas incompatibles.` },
{ a: 'Pour tous événements A et B de probabilité non nulle, la probabilité de B sachant A est égale à celle de A sachant B.', o: [r`Un dé équilibré : $A$ « obtenir $6$ », $B$ « obtenir un nombre pair »`, r`Un dé équilibré : $A$ « obtenir un nombre pair », $B$ « obtenir au plus $3$ »`, r`Un dé équilibré : $A$ « obtenir $1$ », $B$ « obtenir $2$ »`, r`Un dé équilibré : $A$ « obtenir au moins $5$ », $B$ « obtenir un multiple de $3$ »`],
f: [
r`$P(A) = P(B) = \frac{1}{2}$ : les deux probabilités conditionnelles sont égales, à $\frac{1}{3}$.`,
r`Les événements sont incompatibles : les deux probabilités conditionnelles sont nulles, donc égales.`,
r`$P(A) = P(B) = \frac{1}{3}$ : les deux probabilités conditionnelles sont égales, à $\frac{1}{2}$.`
], p: r`$P_A(B) = 1$, car $6$ est pair, et $P_B(A) = \frac{1}{3}$. Dans les trois autres cas, $P(A) = P(B)$ : les deux probabilités sont égales.` },
{ a: 'Si deux événements ont la même probabilité, ils sont égaux.', o: [r`Un dé équilibré : $A$ « obtenir un nombre pair », $B$ « obtenir un nombre impair »`, r`Un dé équilibré : $A$ « obtenir $6$ », $B$ « obtenir un nombre pair »`, r`Un dé équilibré : $A$ « obtenir au moins $5$ », $B$ « obtenir $5$ ou $6$ »`, r`Un dé équilibré : $A$ « obtenir au plus $2$ », $B$ « obtenir au plus $3$ »`],
f: [
r`Les probabilités sont $\frac{1}{6}$ et $\frac{1}{2}$ : l'hypothèse n'est pas vérifiée.`,
r`Ces deux phrases décrivent le même événement, $\{5 ; 6\}$ : l'affirmation est vérifiée.`,
r`Les probabilités sont $\frac{1}{3}$ et $\frac{1}{2}$ : l'hypothèse n'est pas vérifiée.`
], p: r`Ces deux événements ont la probabilité $\frac{1}{2}$ et n'ont aucune issue commune. « Obtenir au moins $5$ » et « obtenir $5$ ou $6$ » sont le même événement.` },
{ a: 'Connaître la réalisation de A augmente toujours la probabilité de B.', o: [r`Un dé équilibré : $A$ « obtenir un nombre impair », $B$ « obtenir $6$ »`, r`Un dé équilibré : $A$ « obtenir un nombre pair », $B$ « obtenir $6$ »`, r`Un dé équilibré : $A$ « obtenir au moins $4$ », $B$ « obtenir au moins $5$ »`, r`Un dé équilibré : $A$ « obtenir au plus $2$ », $B$ « obtenir $1$ »`],
f: [
r`La probabilité passe de $\frac{1}{6}$ à $\frac{1}{3}$ : elle augmente, comme le dit l'affirmation.`,
r`La probabilité passe de $\frac{1}{3}$ à $\frac{2}{3}$ : elle augmente, comme le dit l'affirmation.`,
r`La probabilité passe de $\frac{1}{6}$ à $\frac{1}{2}$ : elle augmente, comme le dit l'affirmation.`
], p: r`$P_A(B) = 0$ et $P(B) = \frac{1}{6}$ : la probabilité diminue. Dans les autres cas, elle passe de $\frac{1}{6}$ à $\frac{1}{3}$, de $\frac{1}{3}$ à $\frac{2}{3}$ et de $\frac{1}{6}$ à $\frac{1}{2}$.` }
], 'Écrire la liste des issues de chaque événement.', r`Sur un dé équilibré, $P_A(B)$ est la proportion d'issues de $A$ qui sont aussi dans $B$.`);
const pbJuger = (n) => juger({
titre: 'Conditionnement et indépendance : juger des affirmations', sujet: r`$A$ et $B$ sont deux événements tels que $0 < P(A) < 1$ et $0 < P(B) < 1$.`, indice: 'Tester sur un dé équilibré.', indice2: r`$P_A(B) = \frac{P(A \cap B)}{P(A)}$. L'application $B \mapsto P_A(B)$ est une probabilité.`
}, [
[r`$P_A(B) + P_A(\bar B) = 1$.`, r`$P_A$ est une probabilité, et $B$, $\bar B$ sont contraires.`],
[r`Si $A$ et $B$ sont indépendants, alors $A$ et $\bar B$ le sont aussi.`, r`$P(A \cap \bar B) = P(A) - P(A)P(B) = P(A)P(\bar B)$.`],
[r`Si $A$ et $B$ sont incompatibles, ils ne sont pas indépendants.`, r`$P(A \cap B) = 0$ alors que $P(A)P(B) > 0$.`],
[r`$P(A)P_A(B) = P(B)P_B(A)$.`, r`Ces deux produits sont égaux à $P(A \cap B)$.`],
[r`Si $A$ est inclus dans $B$, alors $P_A(B) = 1$.`, r`$A \cap B = A$.`],
[r`$P(B)$ est compris entre $P_A(B)$ et $P_{\bar A}(B)$.`, r`$P(B)$ est leur moyenne pondérée par $P(A)$ et $P(\bar A)$ : c'est la formule des probabilités totales.`]
], [
[r`$P_A(B) + P_{\bar A}(B) = 1$.`, r`Les conditions sont différentes. La formule juste est $P_A(B) + P_A(\bar B) = 1$.`],
[r`$P_A(B) = P_B(A)$.`, r`C'est vrai seulement si $P(A) = P(B)$ ou $P(A \cap B) = 0$.`],
[r`$P(A \cup B) = P(A) + P(B)$.`, r`Il faut que $P(A \cap B) = 0$. Sinon, on soustrait $P(A \cap B)$.`],
[r`Si $P_A(B) = 0{,}9$, alors $P(A \cap B) = 0{,}9$.`, r`$P(A \cap B) = 0{,}9 \times P(A)$, et $P(A) < 1$.`],
[r`Si $A$ et $B$ sont indépendants, alors $A \cap B = \emptyset$.`, r`Au contraire, $P(A \cap B) = P(A)P(B) > 0$.`],
[r`Trois événements indépendants deux à deux sont mutuellement indépendants.`, r`Faux : avec deux lancers d'une pièce équilibrée, « premier pile », « second pile » et « les deux résultats sont égaux ».`]
], n);
const pbOrdre = () => pick([
() => preuve('formule des probabilités totales', r`Soit $(A_1, \ldots, A_n)$ un système complet d'événements de probabilités non nulles, et $B$ un événement. On veut démontrer que $P(B) = \sum P(A_i)P_{A_i}(B)$.`, [
r`La réunion des $A_i$ est l'univers, donc $B$ est la réunion des événements $A_i \cap B$.`, r`Ces événements sont deux à deux incompatibles, car les $A_i$ le sont.`, r`La probabilité d'une telle réunion est donc une somme : $P(B) = \sum P(A_i \cap B)$.`, r`Enfin, on remplace chaque terme de cette somme par $P(A_i \cap B) = P(A_i)P_{A_i}(B)$, ce qui donne la formule.`
], 'Les deux propriétés d\'un système complet servent chacune une fois : la réunion est l\'univers, et les événements sont incompatibles.'),
() => preuve('indépendance et événement contraire', r`Soit $A$ et $B$ deux événements indépendants. On veut démontrer que $A$ et $\bar B$ sont indépendants.`, [
r`$A$ est la réunion des événements incompatibles $A \cap B$ et $A \cap \bar B$.`, r`Donc $P(A) = P(A \cap B) + P(A \cap \bar B)$, soit $P(A \cap \bar B) = P(A) - P(A \cap B)$.`, r`Par hypothèse d'indépendance, cette dernière égalité devient $P(A \cap \bar B) = P(A) - P(A)P(B)$.`, r`On met $P(A)$ en facteur : $P(A \cap \bar B) = P(A)(1 - P(B))$.`, r`On reconnaît $P(\bar B)$ dans le second facteur : $P(A \cap \bar B) = P(A)P(\bar B)$.`
], 'En appliquant deux fois ce résultat, on obtient aussi l\'indépendance des deux événements contraires.'),
() => preuve('formule de Bayes', r`Soit $A$ et $B$ deux événements, avec $0 < P(A) < 1$ et $P(B) > 0$. On veut exprimer $P_B(A)$ à l'aide de $P(A)$, $P_A(B)$ et $P_{\bar A}(B)$.`, [
r`Par définition, $P_B(A) = \frac{P(A \cap B)}{P(B)}$.`, r`On transforme d'abord le numérateur de ce quotient : $P(A \cap B) = P(A)P_A(B)$.`, r`Pour le dénominateur, $A$ et $\bar A$ forment un système complet d'événements : $P(B) = P(A \cap B) + P(\bar A \cap B)$.`, r`On applique à ces deux termes la même formule qu'au numérateur : $P(B) = P(A)P_A(B) + P(\bar A)P_{\bar A}(B)$.`, r`En remplaçant, on obtient $P_B(A) = \frac{P(A)P_A(B)}{P(A)P_A(B) + P(\bar A)P_{\bar A}(B)}$.`
], 'La formule de Bayes n\'est pas à apprendre seule : c\'est la définition, puis la formule des probabilités totales.'),
() => preuve('la probabilité conditionnelle est une probabilité', r`Soit $A$ un événement avec $P(A) > 0$. On veut démontrer que $P_A$ est une probabilité (cas d'un univers fini).`, [
r`Pour tout événement $B$, $A \cap B$ est inclus dans $A$ : donc $0 \le P(A \cap B) \le P(A)$.`, r`En divisant cet encadrement par $P(A) > 0$, on obtient $0 \le P_A(B) \le 1$.`, r`Ensuite, pour l'univers : $P_A(\Omega) = \frac{P(A \cap \Omega)}{P(A)} = \frac{P(A)}{P(A)} = 1$.`, r`Enfin, soit $B$ et $C$ incompatibles. Alors $A \cap B$ et $A \cap C$ le sont aussi, et $A \cap (B \cup C)$ est leur réunion.`, r`Donc $P(A \cap (B \cup C)) = P(A \cap B) + P(A \cap C)$, et on divise par $P(A)$ : $P_A(B \cup C) = P_A(B) + P_A(C)$.`
], 'Toutes les formules valables pour une probabilité s\'appliquent donc à $P_A$, par exemple celle de l\'événement contraire.')
])();
const plus = (l) => l.map((x, i) => (i ? (x < 0 ? ` + (${nb(x)})` : ` + ${nb(x)}`) : nb(x))).join('');
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1)), bino = (n, k) => { if (k < 0 || k > n) return 0; let r1 = 1; for (let i = 1; i <= k; i++) r1 = r1 * (n - k + i) / i; return Math.round(r1); }, bn = (n, k) => r`\binom{${n}}{${k}}`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-13'(tier) {
return tire(tier, {
1: [pbArbre, pbEffectifs, pbIndep],
2: [pbManquant, pbTirages, pbEleve, pbCritique, pbRefuter],
3: [pbTableau, pbDeuxTests, pbCritique, pbManque, pbRefuter, () => pbJuger(4), pbOrdre],
4: [pbPrevalence, pbDeuxTests, pbRectifier, () => pbJuger(5), pbOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-13"] = "4a2ea8";
