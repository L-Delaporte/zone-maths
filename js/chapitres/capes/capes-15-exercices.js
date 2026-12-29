// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
gen_capes_15(t) {
if (this._cp_static()) return null;
const C = 'capes-15';
const binom = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
if (t === 1) {
const n = this.randInt(3, 12); const k = this.randInt(2, Math.min(5, n));
const br15 = this.randInt(0, 2);
if (br15 === 2) {
const m = this.randInt(4, 10), kind = this.randInt(0, 2);
const E = `\\{1, 2, \\dots, ${m}\\}`;
const q = kind === 0 ? `Combien l'ensemble $E = ${E}$ possède-t-il de parties (en comptant $\\varnothing$ et $E$) ?`
: kind === 1 ? `Combien de parties de $E = ${E}$ contiennent l'élément $1$ ?`
: `Combien de parties de $E = ${E}$ contiennent l'élément $1$ mais pas l'élément $2$ ?`;
const e = m - kind;
return this.makeExact(C, 1, 'Nombre de parties d\'un ensemble',
'Dénombrer des parties à l\'aide du principe multiplicatif',
q,
String(2 ** e),
'Pour construire une partie, tu décides pour chaque élément s\'il y appartient ou non : deux possibilités par élément.',
kind === 0 ? `Il y a $${m}$ éléments, chacun offrant $2$ choix.` : kind === 1 ? `L'élément $1$ est imposé : seuls les $${m - 1}$ autres éléments offrent $2$ choix.` : `Les éléments $1$ et $2$ sont fixés : seuls les $${m - 2}$ autres éléments offrent $2$ choix.`,
kind === 0 ? `Par le principe multiplicatif, $E$ possède $2^{${m}} = ${2 ** m}$ parties.`
: kind === 1 ? `Une telle partie s'écrit $\\{1\\} \\cup B$ avec $B$ partie quelconque de $\\{2, \\dots, ${m}\\}$ : il y en a $2^{${m - 1}} = ${2 ** (m - 1)}$.`
: `Une telle partie s'écrit $\\{1\\} \\cup B$ avec $B$ partie quelconque de $\\{3, \\dots, ${m}\\}$ : il y en a $2^{${m - 2}} = ${2 ** (m - 2)}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (br15 === 1) {
return this.makeExact(C, 1, 'Nombre de k-uplets',
'Appliquer le principe multiplicatif',
`Un code est formé de $${k}$ symboles choisis parmi $${n}$ symboles distincts, les répétitions étant autorisées et l'ordre comptant. Combien de codes peut-on former ?`,
String(n ** k),
'Pour chaque position, compter le nombre de choix possibles.',
`Chaque position offre $${n}$ choix.`,
`Il s'agit de $${k}$-uplets d'un ensemble à $${n}$ éléments : $${n}^{${k}} = ${n ** k}$ codes.`);
}
let A = 1; for (let i = 0; i < k; i++) A *= n - i;
return this.makeExact(C, 1, 'Classements et arrangements',
'Dénombrer des $k$-uplets d\'éléments distincts',
`$${n}$ concurrents participent à une course. Combien y a-t-il de classements possibles des $${k}$ premiers (sans ex aequo) ?`,
String(A),
'L\'ordre compte et un concurrent ne peut occuper qu\'une seule place.',
`Il y a $${n}$ choix pour la première place, puis $${n - 1}$ pour la deuxième.`,
`On compte les $${k}$-uplets d'éléments distincts : $${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')} = ${A}$.`);
}
if (t === 2) {
if (this.randInt(0, 1)) {
const n = this.randInt(5, 20); const k = this.randInt(2, Math.min(5, n - 1));
return this.makeExact(C, 2, 'Nombre de combinaisons',
'Dénombrer des parties à $k$ éléments',
`De combien de façons peut-on choisir un groupe de $${k}$ personnes parmi $${n}$ (l'ordre ne compte pas) ?`,
String(binom(n, k)),
'L\'ordre ne compte pas et il n\'y a pas de répétition : on dénombre des parties.',
`$\\binom{n}{k} = \\frac{n!}{k!\\,(n - k)!}$.`,
`$\\binom{${n}}{${k}} = \\frac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${k}!} = ${binom(n, k)}$.`);
}
const f = this.randInt(3, 10); const h = this.randInt(3, 10); const k = this.randInt(3, 5); const j = this.randInt(1, k - 1);
const res = binom(f, j) * binom(h, k - j);
return this.makeExact(C, 2, 'Comité avec contrainte',
'Combiner principe multiplicatif et combinaisons',
`Une association compte $${f}$ femmes et $${h}$ hommes. Combien de comités de $${k}$ personnes comportant exactement $${j}$ femme${j > 1 ? 's' : ''} peut-on former ?`,
String(res),
'Choisir séparément les femmes et les hommes, puis appliquer le principe multiplicatif.',
`Il faut choisir $${k - j}$ homme${k - j > 1 ? 's' : ''} parmi $${h}$.`,
`$\\binom{${f}}{${j}} \\times \\binom{${h}}{${k - j}} = ${binom(f, j)} \\times ${binom(h, k - j)} = ${res}$.`);
}
if (t === 3) {
if (Math.random() < 0.4) {
const w = this.randChoice(['ANANAS', 'BANANE', 'PAPAYE', 'TOMATE', 'CERCLE', 'ENTIER', 'MATHS', 'RADAR', 'NOMBRE', 'PARALLELE', 'COLLEGE', 'SOMME', 'CARRE', 'DIVISEUR', 'POLYGONE', 'ENSEMBLE', 'PARABOLE', 'ELLIPSE', 'RECTANGLE', 'TANGENTE', 'ADDITION', 'FRACTION', 'VECTEUR', 'DROITE', 'MEDIANE', 'MOYENNE', 'PYRAMIDE', 'CYLINDRE', 'SECANTE', 'SOMMET', 'ALGEBRE', 'PREMIER', 'RACINE', 'PUISSANCE', 'LOSANGE', 'TRAPEZE', 'HAUTEUR', 'PRISME', 'ARETE', 'CENTRE']);
const cnt = {}; for (const ch of w) cnt[ch] = (cnt[ch] || 0) + 1;
const rep = Object.values(cnt).filter((v) => v > 1);
let res = this._cp_fact(w.length); for (const v of rep) res /= this._cp_fact(v);
const repTxt = Object.entries(cnt).filter(([, v]) => v > 1).map(([c, v]) => `${v} lettres ${c}`).join(', ');
return this.makeExact(C, 3, 'Anagrammes',
'Dénombrer des permutations avec répétitions',
`Combien le mot ${w} possède-t-il d'anagrammes (ayant un sens ou non, le mot lui-même compris) ?`,
String(res),
'Compter les rangements des lettres comme si elles étaient distinctes, puis tenir compte des lettres identiques.',
`Le mot comporte $${w.length}$ lettres${rep.length ? ', dont certaines répétées' : ', toutes distinctes'}.`,
`${rep.length ? `Le mot comporte ${repTxt}. ` : ''}Le nombre d'anagrammes est $${rep.length ? `\\frac{${w.length}!}{${rep.map((v) => `${v}!`).join('\\,')}}` : `${w.length}!`} = ${res}$.`);
}
const p = this.randInt(2, 12); const q = this.randInt(2, 10);
return this.makeExact(C, 3, 'Chemins dans un quadrillage',
'Coder un chemin par un mot et dénombrer',
`Dans un quadrillage, on va du point $(0 ; 0)$ au point $(${p} ; ${q})$ par des pas unitaires vers la droite ou vers le haut. Combien y a-t-il de chemins ?`,
String(binom(p + q, q)),
'Un chemin est une suite de pas « droite » et « haut » ; il est déterminé par la position des pas « haut ».',
`Un chemin comporte $${p + q}$ pas, dont $${q}$ vers le haut.`,
`On choisit les positions des $${q}$ pas vers le haut parmi les $${p + q}$ pas : $\\binom{${p + q}}{${q}} = ${binom(p + q, q)}$ chemins.`);
}
if (this.randInt(0, 1)) {
const n = this.randInt(4, 8); const k = this.randInt(2, n - 2);
const a = this.randChoice([1, 2, 3, -1, -2]); const b = this.randChoice([1, 2, 3, -1, -2, -3]);
const coef = binom(n, k) * a ** k * b ** (n - k);
const ax = a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`;
return this.makeExact(C, 4, 'Coefficient d\'un développement',
'Appliquer la formule du binôme',
`Quel est le coefficient de $x^{${k}}$ dans le développement de $(${ax} ${b > 0 ? '+' : '-'} ${Math.abs(b)})^{${n}}$ ?`,
String(coef),
'Formule du binôme : $(u + v)^n = \\sum_{k=0}^{n}\\binom{n}{k}u^kv^{n-k}$.',
`Le terme en $x^{${k}}$ est $\\binom{${n}}{${k}}${a === 1 ? 'x' : `(${ax})`}^{${k}} \\times ${this.paren(b)}^{${n - k}}$.`,
`$\\binom{${n}}{${k}} \\times ${this.paren(a)}^{${k}} \\times ${this.paren(b)}^{${n - k}} = ${binom(n, k)} \\times ${this.paren(a ** k)} \\times ${this.paren(b ** (n - k))} = ${coef}$.`);
}
const f = this.randInt(3, 9); const h = this.randInt(3, 9); const k = this.randInt(3, Math.min(5, h));
const res = binom(f + h, k) - binom(h, k);
return this.makeExact(C, 4, 'Au moins un élément d\'une catégorie',
'Passer au complémentaire dans un dénombrement',
`Une classe compte $${f}$ filles et $${h}$ garçons. Combien de groupes de $${k}$ élèves comportant au moins une fille peut-on former ?`,
String(res),
'Dénombrer plutôt le complémentaire : les groupes sans aucune fille.',
`Il y a $\\binom{${f + h}}{${k}}$ groupes au total.`,
`$\\binom{${f + h}}{${k}} - \\binom{${h}}{${k}} = ${binom(f + h, k)} - ${binom(h, k)} = ${res}$. Additionner des cas « choisir une fille puis le reste » compterait plusieurs fois les mêmes groupes.`);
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
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const ppcm = (a, b) => a * b / pgcd(a, b);
const plus = (l) => l.map((x, i) => (i ? (x < 0 ? ` + (${nb(x)})` : ` + ${nb(x)}`) : nb(x))).join('');
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1)), bino = (n, k) => { if (k < 0 || k > n) return 0; let r1 = 1; for (let i = 1; i <= k; i++) r1 = r1 * (n - k + i) / i; return Math.round(r1); }, bn = (n, k) => r`\binom{${n}}{${k}}`;
const dnRectangles = () => {
const a = rnd(2, 6), b = rnd(2, 5), u = 34, w = a * u + 20, h = b * u + 20, A = bino(a + 1, 2), B = bino(b + 1, 2);
return exo({
title: 'Rectangles dans un quadrillage', skill: 'Compter en choisissant des droites',
statement: r`Voici un quadrillage.${svg(w, h, `Quadrillage de ${a} carreaux de large sur ${b} carreaux de haut.`, Array.from({ length: a + 1 }, (_, i) => L(10 + i * u, 10, 10 + i * u, 10 + b * u, { c: INK })).join('') + Array.from({ length: b + 1 }, (_, i) => L(10, 10 + i * u, 10 + a * u, 10 + i * u, { c: INK })).join(''))}**Combien de rectangles, de toutes tailles, peut-on dessiner en suivant les lignes de ce quadrillage ?**

*Un carré est un rectangle.*`,
answer: String(A * B), placeholder: 'Un entier', hint1: r`Par quelles droites un rectangle est-il délimité ?`, hint2: r`Un rectangle est déterminé par deux droites verticales et deux droites horizontales. L'ordre du choix ne compte pas.`,
solution: r`Il y a $${a + 1}$ droites verticales et $${b + 1}$ droites horizontales.

Un rectangle correspond à une paire de verticales **et** à une paire d'horizontales, et chaque choix donne un seul rectangle : $${bn(a + 1, 2)} \times ${bn(b + 1, 2)} = ${A} \times ${B} = ${A * B}$.

Le principe multiplicatif s'applique, car les deux choix sont indépendants l'un de l'autre.`
});
};
const dnPascal = () => {
const n = rnd(7, 15), k = rnd(2, n - 3), v = Math.random() < 0.5, [K, N] = v ? [k + 1, n + 1] : [k, n + 1];
const a = bino(n, k), b = bino(n, k + 1);
return v ? exo({
title: 'Relation de Pascal', skill: 'Reconnaître la relation de Pascal',
statement: r`On donne $${bn(n, k)} = ${nb(a)}$ et $${bn(n, k + 1)} = ${nb(b)}$.

**En déduire $${bn(N, K)}$.**`,
answer: String(a + b), placeholder: 'Un entier', hint1: r`Placer les trois coefficients dans le triangle de Pascal.`, hint2: r`$\binom{n}{k} + \binom{n}{k + 1} = \binom{n + 1}{k + 1}$.`,
solution: r`Relation de Pascal : $${bn(n, k)} + ${bn(n, k + 1)} = ${bn(N, K)}$.

Donc $${bn(N, K)} = ${nb(a)} + ${nb(b)} = ${nb(a + b)}$.

Interprétation : parmi les parties à $${K}$ éléments d'un ensemble de $${N}$ éléments, on sépare celles qui contiennent un élément fixé et les autres.`
}) : exo({
title: 'Différence de deux coefficients binomiaux', skill: 'Reconnaître la relation de Pascal',
statement: r`On donne $${bn(n + 1, k + 1)} = ${nb(a + b)}$ et $${bn(n, k)} = ${nb(a)}$.

**En déduire $${bn(n, k + 1)}$.**`,
answer: String(b), placeholder: 'Un entier', hint1: r`Placer les trois coefficients dans le triangle de Pascal.`, hint2: r`$\binom{n}{k} + \binom{n}{k + 1} = \binom{n + 1}{k + 1}$ : isoler le coefficient cherché.`,
solution: r`Relation de Pascal : $${bn(n, k)} + ${bn(n, k + 1)} = ${bn(n + 1, k + 1)}$.

Donc $${bn(n, k + 1)} = ${nb(a + b)} - ${nb(a)} = ${nb(b)}$.`
});
};
const dnModele = () => {
const n = rnd(6, 12), k = rnd(2, 3), [t, v, e, s] = pick([
[`Un concours réunit $${n}$ candidats. On en désigne $${k}$ pour former un jury, sans rôle particulier.`, bino(n, k), bn(n, k), r`Le jury est un ensemble : l'ordre ne compte pas et il n'y a pas de répétition. C'est une combinaison.`],
[`Un concours réunit $${n}$ candidats. On attribue ${k === 2 ? 'un premier et un deuxième prix' : 'un premier, un deuxième et un troisième prix'}, à des candidats différents.`, fact(n) / fact(n - k), Array.from({ length: k }, (_, i) => n - i).join(r` \times `), r`Les prix sont différents, donc l'ordre compte, et un candidat a au plus un prix. C'est un arrangement.`],
[`On répartit $${k}$ prix différents entre $${n}$ candidats ; un même candidat peut en recevoir plusieurs.`, n ** k, `${n}^${k}`, r`Pour chacun des prix, il y a $${n}$ choix, sans contrainte. C'est un $${k}$-uplet.`]
]);
return exo({
title: 'Choix du bon modèle', skill: 'Distinguer les trois modèles de dénombrement',
statement: r`${t}

**Combien y a-t-il de possibilités ?**`,
answer: String(v), placeholder: 'Un entier', hint1: r`Deux questions : l'ordre compte-t-il ? Une répétition est-elle possible ?`, hint2: r`Ordre et répétition : $n^k$. Ordre sans répétition : $n(n - 1) \cdots (n - k + 1)$. Sans ordre ni répétition : $\binom{n}{k}$.`,
solution: r`${s}

Le nombre de possibilités est $${e} = ${nb(v)}$.`
});
};
const dnVoisins = () => {
const n = rnd(4, 7), non = Math.random() < 0.5, e = 2 * fact(n - 1), v = non ? fact(n) - e : e;
return exo({
title: non ? 'File où deux personnes sont séparées' : 'File où deux personnes sont voisines', skill: 'Regrouper des éléments',
statement: r`Léa, Marc et $${n - 2}$ autres personnes se placent en file.

**Dans combien de files Léa et Marc ${non ? 'ne sont-ils pas' : 'sont-ils'} l'un juste derrière l'autre ?**`,
answer: String(v), placeholder: 'Un entier', hint1: non ? 'Compter d\'abord les files où ils sont voisins.' : 'Considérer Léa et Marc comme un seul bloc.', hint2: r`Avec le bloc, il y a $${n - 1}$ objets à ordonner. Le bloc a deux ordres possibles.`,
solution: r`On regroupe Léa et Marc en un bloc : il reste $${n - 1}$ objets à ordonner, soit $${n - 1}! = ${fact(n - 1)}$ façons. Dans le bloc, il y a $2$ ordres.

Ils sont voisins dans $2 \times ${fact(n - 1)} = ${e}$ files.${non ? r`

Au total, il y a $${n}! = ${nb(fact(n))}$ files. Ils sont donc séparés dans $${nb(fact(n))} - ${e} = ${nb(v)}$ files.` : ''}`
});
};
const dnPoignees = () => {
const [q, f, dem, eq, rac] = pick([
[(n) => r`Lors d'une réunion, chaque participant serre une fois la main de chacun des autres. On compte $${n * (n - 1) / 2}$ poignées de main.`, 1, 'Combien y a-t-il de participants ?', (n) => r`\frac{n(n - 1)}{2} = ${n * (n - 1) / 2}`, (n) => r`$n(n - 1) = ${n * (n - 1)} = ${n} \times ${n - 1}$`],
[(n) => r`Un polygone convexe a $${n * (n - 3) / 2}$ diagonales.`, 1, 'Combien a-t-il de sommets ?', (n) => r`\frac{n(n - 3)}{2} = ${n * (n - 3) / 2}`, (n) => r`$n(n - 3) = ${n * (n - 3)} = ${n} \times ${n - 3}$`],
[(n) => r`Dans un tournoi, chaque équipe reçoit une fois chacune des autres. On joue $${n * (n - 1)}$ matchs.`, 1, 'Combien y a-t-il d\'équipes ?', (n) => r`n(n - 1) = ${n * (n - 1)}`, (n) => r`$n(n - 1) = ${n} \times ${n - 1}$`]
]), n = rnd(6, 20);
return exo({
title: 'Nombre retrouvé à partir de paires', skill: 'Résoudre un problème inverse de dénombrement',
statement: r`${q(n)}

**${dem}**`,
answer: String(n), placeholder: 'Un entier', hint1: r`Noter $n$ le nombre cherché et compter en fonction de $n$.`, hint2: r`Le nombre de paires d'éléments parmi $n$ est $\binom{n}{2} = \frac{n(n - 1)}{2}$ ; celui des couples ordonnés est $n(n - 1)$.`,
solution: r`${/polygone/.test(q(n)) ? r`Chaque sommet est relié par une diagonale aux $n - 3$ sommets non voisins, et chaque diagonale est ainsi comptée deux fois.` : /tournoi/.test(q(n)) ? r`Un match est un couple ordonné : l'équipe qui reçoit et l'équipe reçue.` : r`Une poignée de main correspond à une paire de participants.`}

On résout $${eq(n)}$. On a ${rac(n)}, et cette expression augmente avec $n$ : la seule solution entière positive est $n = ${n}$.`
});
};
const dnEleve = () => {
const f = () => { const n = rnd(5, 11), k = rnd(2, 3); return [n, k]; }, L = []; while (L.length < 3) { const x = f(); if (!L.some((y) => y[0] === x[0])) L.push(x); }
L[0][1] = 2; L[1][1] = 3; const e = ([n, k]) => fact(n) / fact(n - k), [A, B, C] = L;
return prevoir({
titre: 'nombre de groupes', contexte: 'Un élève cherche combien de groupes on peut former avec des élèves d\'une classe. Voici deux de ses réponses.', copies: [A, B].map((x) => r`un groupe de $${x[1]}$ élèves parmi $${x[0]}$ : il répond $${nb(e(x))}$`),
demande: r`Que répondrait-il pour un groupe de $${C[1]}$ élèves parmi $${C[0]}$ ?`, answer: String(e(C)), placeholder: 'Un entier', indice: r`Décomposer $${A[0]} \times ${A[0] - 1}$, puis se demander combien de fois chaque groupe a été compté.`,
regle: r`Il multiplie les nombres de choix successifs, $${A[0]} \times ${A[0] - 1}$ pour la première réponse. Il compte des listes ordonnées, et non des groupes.`, calcul: r`$${Array.from({ length: C[1] }, (_, i) => C[0] - i).join(r` \times `)} = ${nb(e(C))}$.`,
juste: r`Chaque groupe est compté $${C[1]}! = ${fact(C[1])}$ fois. Il y a $${bn(...C)} = \frac{${nb(e(C))}}{${fact(C[1])}} = ${bino(...C)}$ groupes.`, aide: r`Lui faire écrire tous les groupes de $2$ élèves parmi $4$ : il en trouve $6$, et non $12$. Il voit que $AB$ et $BA$ sont le même groupe.`
});
};
const dnCritique = (juste) => {
const f = rnd(3, 6), h = rnd(4, 7), k = 3, N = f + h, T0 = bino(N, k), H = bino(h, k), v = T0 - H, x1 = f * bino(h, 2), x2 = bino(f, 2) * h, x3 = bino(f, 3), q = bino(N - 1, 2);
const tot = r`Il y a $${bn(N, k)} = ${T0}$ comités de $${k}$ personnes au total.`, sans = r`Le contraire de « au moins une femme » est « aucune femme » : il y a $${bn(h, k)} = ${H}$ comités de ce type.`;
const une = r`Comités avec exactement une femme : $${f} \times ${bn(h, 2)} = ${x1}$.`, deux = r`Comités avec exactement deux femmes : $${bn(f, 2)} \times ${h} = ${x2}$.`, trois = r`Comités avec trois femmes : $${bn(f, 3)} = ${x3}$.`;
const somme = (a, b, c) => r`On additionne les trois cas : il y a donc $${a} + ${b} + ${c} = ${nb(a + b + c)}$ comités.`, moins = (a, b) => r`Il y a donc $${nb(a)} - ${b} = ${nb(a - b)}$ comités.`, L = N * (N - 1) * (N - 2), B = H + x1;
const bad = rnd(1, 3), [etapes, pourquoi] = pick([[
() => [[r`On compte les listes ordonnées de $${k}$ personnes : il y a donc $${N} \times ${N - 1} \times ${N - 2} = ${nb(L)}$ comités au total.`, sans, moins(L, H)],
r`Un comité est un ensemble : l'ordre ne compte pas. Chaque comité est compté $${k}! = 6$ fois dans les listes ordonnées. Il y en a $${bn(N, k)} = ${T0}$.`],
() => [[r`Comités avec exactement une femme : on choisit cette femme, puis deux autres personnes, soit $${f} \times ${bn(N - 1, 2)} = ${f * q}$.`, deux, trois, somme(f * q, x2, x3)],
r`Pour avoir **exactement** une femme, les deux autres personnes sont des hommes : il y a $${bn(h, 2)}$ choix, et non $${bn(N - 1, 2)}$.`]
], [
() => [[r`On choisit d'abord une femme, ce qui assure la condition : $${f}$ possibilités.`, r`On complète avec deux personnes quelconques parmi les $${N - 1}$ restantes : $${bn(N - 1, 2)} = ${q}$ possibilités. Chaque comité est obtenu une seule fois.`, r`Il y a donc $${f} \times ${q} = ${f * q}$ comités.`],
r`Un comité qui contient deux femmes $F_1$ et $F_2$ est compté deux fois : une fois avec $F_1$ choisie d'abord, une fois avec $F_2$. Avec trois femmes, il est compté trois fois.`],
() => [[tot, r`Le contraire de « au moins une femme » est « au plus une femme ». Il y a $${H} + ${f} \times ${bino(h, 2)} = ${B}$ comités de ce type.`, moins(T0, B)],
r`Le contraire de « au moins une » est « **aucune** ». Ici, on a retiré aussi les comités qui ont exactement une femme.`],
() => [[une, r`Comités avec exactement deux femmes : $${f} \times ${f - 1} \times ${h} = ${f * (f - 1) * h}$.`, trois, somme(x1, 2 * x2, x3)],
r`Les deux femmes ne sont pas ordonnées : choisir $F_1$ puis $F_2$, ou $F_2$ puis $F_1$, donne le même comité. Il y a $${bn(f, 2)} = ${bino(f, 2)}$ paires, et non $${f * (f - 1)}$.`]
], [
() => [[une, deux, r`« Au moins une femme » veut dire une ou deux femmes : il y a donc $${x1} + ${x2} = ${x1 + x2}$ comités.`],
r`« Au moins une » veut dire une, deux **ou trois** : on a oublié ${x3 === 1 ? 'le comité formé' : r`les $${bn(f, 3)} = ${x3}$ comités formés`} seulement de femmes.`],
() => [[tot, sans, r`Les autres comités ont une femme et deux hommes : il y en a donc $${f} \times ${bn(h, 2)} = ${x1}$.`],
r`Les comités qui ont au moins une femme peuvent aussi en avoir deux ou trois. Il suffisait de soustraire les deux nombres précédents.`],
() => [[une, deux, r`Comités avec trois femmes : $${f} \times ${f - 1} \times ${f - 2} = ${6 * x3}$.`, somme(x1, x2, 6 * x3)],
r`Les trois femmes ne sont pas ordonnées : chaque comité est compté $3! = 6$ fois. Il y en a $${bn(f, 3)} = ${x3}$.`]
]][bad - 1])();
return critique({
titre: 'comité avec au moins une femme', enonce: r`Un groupe compte $${f}$ femmes et $${h}$ hommes. Combien de comités de $${k}$ personnes contiennent au moins une femme ?`, etapes, fausse: bad, pourquoi,
correction: r`Il y a $${bn(N, k)} = ${T0}$ comités au total, dont $${bn(h, k)} = ${H}$ sans aucune femme. Il y a donc $${T0} - ${H} = ${v}$ comités avec au moins une femme.`,
indice: r`À chaque étape : l'ordre compte-t-il ? Un même comité est-il compté plusieurs fois ? Un cas est-il oublié ?`, indice2: r`Prendre des comités particuliers (une, deux ou trois femmes) et regarder combien de fois chaque étape les compte.`,
juste: juste === true ? { demande: '**Quel est le bon nombre de comités ?**', answer: String(v), placeholder: 'Un entier' } : null
});
};
const dnRectifier = () => dnCritique(true);
const dnCrible = () => {
const [a, b] = pick([[2, 3], [2, 5], [3, 5], [2, 7], [3, 7], [4, 6], [6, 9], [5, 7], [4, 10], [6, 10]]), N = 10 * rnd(5, 30), g = pgcd(a, b), m = a * b / g, A = Math.floor(N / a), B = Math.floor(N / b), C = Math.floor(N / m), non = Math.random() < 0.5, u = A + B - C;
return exo({
title: 'Multiples de deux nombres', skill: 'Appliquer la formule du cardinal d\'une réunion',
statement: r`**Combien d'entiers de $1$ à $${N}$ ${non ? r`ne sont divisibles ni par $${a}$ ni par $${b}$` : r`sont divisibles par $${a}$ ou par $${b}$`} ?**

*Le « ou » est inclusif.*`.replace(non ? '\n\n*Le « ou » est inclusif.*' : '\u0000', ''),
answer: String(non ? N - u : u), placeholder: 'Un entier', hint1: r`Compter les multiples de $${a}$, puis ceux de $${b}$. Lesquels sont comptés deux fois ?`, hint2: r`$\mathrm{card}(A \cup B) = \mathrm{card}(A) + \mathrm{card}(B) - \mathrm{card}(A \cap B)$. Les multiples communs sont les multiples du **ppcm**.`,
solution: r`Multiples de $${a}$ : $${A}$. Multiples de $${b}$ : $${B}$. Multiples communs, c'est-à-dire multiples de $${a} \vee ${b} = ${m}$ : $${C}$.

Réunion : $${A} + ${B} - ${C} = ${u}$.${non ? r`

Le complémentaire contient $${N} - ${u} = ${N - u}$ entiers.` : ''}${g > 1 ? r`

Le ppcm n'est pas le produit $${a * b}$, car $${a}$ et $${b}$ ne sont pas premiers entre eux.` : ''}`
});
};
const dnSurjections = () => {
const n = rnd(4, 9), p = pick([2, 3]); if (p === 3 && n > 7) return dnSurjections();
const v = p === 2 ? 2 ** n - 2 : 3 ** n - 3 * 2 ** n + 3;
return exo({
title: 'Répartition sans groupe vide', skill: 'Retirer les cas interdits',
statement: r`On répartit $${n}$ élèves dans ${p === 2 ? 'deux' : 'trois'} ateliers différents. Chaque élève va dans un seul atelier, et **aucun atelier ne doit être vide**.

**Combien y a-t-il de répartitions ?**`,
answer: String(v), placeholder: 'Un entier', hint1: r`Compter d'abord toutes les répartitions, sans la condition sur les ateliers vides.`, hint2: p === 2 ? r`Il y a $2^{${n}}$ répartitions en tout. Dans lesquelles un atelier est-il vide ?` : r`Il y a $3^{${n}}$ répartitions en tout. Pour les cas interdits, distinguer « exactement un atelier vide » et « exactement deux ateliers vides ».`,
solution: p === 2 ? r`Chaque élève a $2$ choix : $2^{${n}} = ${2 ** n}$ répartitions.

Un atelier est vide quand tous les élèves sont dans l'autre : $2$ répartitions.

Il en reste $${2 ** n} - 2 = ${v}$.` : r`Chaque élève a $3$ choix : $3^{${n}} = ${nb(3 ** n)}$ répartitions.

• Exactement deux ateliers vides : tous les élèves sont dans le même atelier, $3$ répartitions.

• Exactement un atelier vide : $3$ façons de choisir cet atelier, puis $2^{${n}} - 2 = ${2 ** n - 2}$ façons de remplir les deux autres, soit $${3 * (2 ** n - 2)}$.

Il reste $${nb(3 ** n)} - 3 - ${3 * (2 ** n - 2)} = ${nb(v)}$ répartitions. Ce sont les surjections de l'ensemble des élèves dans celui des ateliers.`
});
};
const dnSolutions = () => {
const n = rnd(5, 14), k = pick([3, 4]), str = Math.random() < 0.5, v = str ? bino(n - 1, k - 1) : bino(n + k - 1, k - 1), X = Array.from({ length: k }, (_, i) => `x_{${i + 1}}`);
return exo({
title: 'Nombre de façons d\'écrire une somme', skill: 'Coder un problème par des barres de séparation',
statement: r`**Combien l'équation $${X.join(' + ')} = ${n}$ a-t-elle de solutions $(${X.join(' ; ')})$ formées d'entiers ${str ? 'strictement positifs' : 'positifs ou nuls'} ?**`,
answer: String(v), placeholder: 'Un entier', hint1: r`Représenter $${n}$ par $${n}$ points alignés, et la séparation entre les $${k}$ termes par $${k - 1}$ barres.`, hint2: str ? r`Aucun terme n'est nul : on place au plus une barre dans chacun des $${n - 1}$ intervalles entre deux points.` : r`Les barres peuvent se suivre : on choisit la position des $${k - 1}$ barres parmi $${n + k - 1}$ symboles.`,
solution: r`On code une solution par $${n}$ points et $${k - 1}$ barres : le nombre de points entre deux barres donne chaque terme. Ce codage est une bijection.

${str ? r`Les termes sont non nuls : les barres sont dans des intervalles différents, parmi $${n - 1}$. Il y a $${bn(n - 1, k - 1)} = ${v}$ solutions.` : r`Les termes peuvent être nuls : on choisit les places des barres parmi $${n} + ${k - 1} = ${n + k - 1}$ symboles. Il y a $${bn(n + k - 1, k - 1)} = ${v}$ solutions.`}`
});
};
const dnSomme = () => {
const n = rnd(5, 10), [e, v, s] = pick([
[r`\sum_{k=0}^{${n}} k${bn(n, 'k')}`, n * 2 ** (n - 1), r`Pour $k \ge 1$, $k${bn(n, 'k')} = ${n}${bn(n - 1, 'k - 1')}$. Donc la somme vaut $${n}\sum_{k=1}^{${n}} ${bn(n - 1, 'k - 1')} = ${n} \times 2^{${n - 1}} = ${nb(n * 2 ** (n - 1))}$.

Interprétation : on compte les parties d'un ensemble de $${n}$ éléments avec un élément distingué.`],
[r`\sum_{k=0}^{${n}} 2^k${bn(n, 'k')}`, 3 ** n, r`C'est la formule du binôme de Newton avec $a = 2$ et $b = 1$ : la somme vaut $(2 + 1)^{${n}} = 3^{${n}} = ${nb(3 ** n)}$.

Interprétation : on classe chaque élément dans l'une de trois catégories.`],
[r`\sum_{k=0}^{${n}} ${bn(n, 'k')}^2`, bino(2 * n, n), r`$${bn(n, 'k')}^2 = ${bn(n, 'k')}${bn(n, `${n} - k`)}$. On compte ainsi les façons de choisir $${n}$ personnes parmi $${n}$ femmes et $${n}$ hommes, selon le nombre $k$ de femmes.

La somme vaut donc $${bn(2 * n, n)} = ${nb(bino(2 * n, n))}$.`]
]);
return exo({
title: 'Somme de coefficients binomiaux', skill: 'Utiliser une interprétation ou la formule du binôme',
statement: r`**Calculer $${e}$.**`, answer: String(v), placeholder: 'Un entier', hint1: r`Chercher une situation de dénombrement, ou reconnaître un développement du binôme.`,
hint2: r`Outils possibles : $k\binom{n}{k} = n\binom{n - 1}{k - 1}$ ; $(a + b)^n = \sum_{k=0}^{n} \binom{n}{k}a^kb^{n - k}$ ; $\binom{n}{k} = \binom{n}{n - k}$.`, solution: s
});
};
const dnSepares = () => {
const n = rnd(7, 14), k = rnd(2, 4); if (n - k + 1 < k + 1) return dnSepares();
return exo({
title: 'Sièges non voisins', skill: 'Transformer un problème par une bijection',
statement: r`Une rangée compte $${n}$ sièges. On choisit $${k}$ sièges, sans que deux sièges choisis soient côte à côte.

**Combien y a-t-il de choix possibles ?**`,
answer: String(bino(n - k + 1, k)), placeholder: 'Un entier', hint1: r`Partir des $${n - k}$ sièges **non** choisis, placés en ligne.`, hint2: r`Entre ces sièges et aux deux bouts, il y a $${n - k + 1}$ emplacements. Chacun reçoit au plus un siège choisi.`,
solution: r`On aligne les $${n - k}$ sièges non choisis. Ils laissent $${n - k + 1}$ emplacements : entre deux sièges, et aux deux bouts.

Deux sièges choisis ne sont pas voisins si et seulement si chaque emplacement en reçoit au plus un. Il suffit de choisir $${k}$ emplacements parmi $${n - k + 1}$.

Il y a $${bn(n - k + 1, k)} = ${bino(n - k + 1, k)}$ choix.`
});
};
const dnManque = () => manque([
{ s: r`$A$ et $B$ sont deux ensembles finis non vides.`, c: r`$\mathrm{card}(A \cup B) = \mathrm{card}(A) + \mathrm{card}(B)$.`, h: [r`$A \cap B = \emptyset$`, r`$A \neq B$`, r`$A$ n'est pas inclus dans $B$.`, r`$\mathrm{card}(A) = \mathrm{card}(B)$`],
f: [
r`$\{1 ; 2\}$ et $\{2 ; 3\}$ sont différents, mais leur réunion a $3$ éléments : $2$ serait compté deux fois.`,
r`$\{1 ; 2\}$ n'est pas inclus dans $\{2 ; 3\}$, mais leur réunion a $3$ éléments, et non $4$.`,
r`$\{1 ; 2\}$ et $\{2 ; 3\}$ ont le même cardinal, mais leur réunion a $3$ éléments, et non $4$.`
], p: r`$\mathrm{card}(A \cup B) = \mathrm{card}(A) + \mathrm{card}(B) - \mathrm{card}(A \cap B)$. Avec $A = \{1 ; 2\}$ et $B = \{2 ; 3\}$, les trois autres conditions sont vérifiées, et la réunion a $3$ éléments.` },
{ s: r`$E$ et $F$ sont deux ensembles finis et $f : E \to F$ est injective.`, c: r`$f$ est bijective.`, h: [r`$\mathrm{card}(E) = \mathrm{card}(F)$`, r`$\mathrm{card}(E) \le \mathrm{card}(F)$`, r`$E$ est inclus dans $F$.`, r`$f$ est croissante.`],
f: [
r`C'est déjà une conséquence de l'injectivité : cela n'apporte rien. Combien d'éléments l'image de $f$ a-t-elle ?`,
r`L'inclusion laisse la place à des éléments de $F$ sans antécédent : prenez $E = \{1\}$ et $F = \{1 ; 2\}$.`,
r`La croissance ne garantit pas que tout élément de $F$ est atteint. Comparez le nombre d'éléments de l'image et celui de $F$.`
], p: r`L'image de $f$ a $\mathrm{card}(E)$ éléments : c'est $F$ tout entier si et seulement si les deux cardinaux sont égaux. $\mathrm{card}(E) \le \mathrm{card}(F)$ est une conséquence de l'injectivité, elle n'apporte rien.` },
{ s: r`$n$ et $k$ sont deux entiers tels que $1 \le k \le n$. On range $k$ boules dans $n$ boîtes numérotées, avec au plus une boule par boîte.`, c: r`Il y a $\binom{n}{k}$ rangements.`, h: [r`Les boules sont indiscernables.`, r`Les boules sont numérotées.`, r`$k < n$`, r`Les boîtes sont toutes de même taille.`],
f: [
r`Avec des boules numérotées, échanger deux boules donne un autre rangement : on en compte $k!$ fois plus.`,
r`La formule vaut aussi pour $k = n$. La question est de savoir si échanger deux boules change le rangement.`,
r`La taille des boîtes ne change pas le nombre de rangements. Que se passe-t-il si l'on échange deux boules ?`
], p: r`Un rangement est alors déterminé par l'ensemble des $k$ boîtes occupées. Avec des boules numérotées, on obtient $n(n - 1) \cdots (n - k + 1)$ rangements.` },
{ s: r`Une expérience a un nombre fini d'issues, et $A$ est un événement.`, c: r`$P(A) = \frac{\mathrm{card}(A)}{\mathrm{card}(\Omega)}$.`, h: ['Les issues sont équiprobables.', 'Les issues sont incompatibles.', r`$A$ est non vide.`, 'L\'expérience peut être répétée.'],
f: [
r`Les issues d'une expérience sont toujours incompatibles deux à deux : cela n'apporte rien.`,
r`Avec la somme de deux dés, « obtenir $2$ » n'est pas vide, mais sa probabilité n'est pas $\frac{1}{11}$.`,
r`Pouvoir répéter l'expérience permet d'observer des fréquences, mais ne donne pas la même probabilité à chaque issue.`
], p: r`Compter ne donne une probabilité que si toutes les issues ont la même. Pour la somme de deux dés, les valeurs $2$ à $12$ ne sont pas équiprobables.` }
], 'Chercher un petit exemple où la conclusion est fausse.', 'Se demander ce qui serait compté deux fois, ou oublié.');
const dnRefuter = () => refuter([
{ a: 'Pour tous entiers n et k avec 0 ≤ k ≤ n, le nombre de parties à k éléments augmente avec k.', o: [r`$n = 4$ : $k = 2$ et $k = 3$`, r`$n = 5$ : $k = 1$ et $k = 2$`, r`$n = 7$ : $k = 2$ et $k = 3$`, r`$n = 6$ : $k = 2$ et $k = 3$`],
f: [
r`$\binom{5}{1} = 5$ et $\binom{5}{2} = 10$ : le nombre augmente, l'affirmation est vérifiée.`,
r`$\binom{7}{2} = 21$ et $\binom{7}{3} = 35$ : le nombre augmente, l'affirmation est vérifiée.`,
r`$\binom{6}{2} = 15$ et $\binom{6}{3} = 20$ : le nombre augmente, l'affirmation est vérifiée. Que se passe-t-il après le milieu de la ligne ?`
], p: r`$\binom{4}{2} = 6$ et $\binom{4}{3} = 4$. Les coefficients d'une ligne augmentent jusqu'au milieu, puis diminuent, par symétrie.` },
{ a: 'Si n divise le nombre de parties à k éléments d\'un ensemble à n éléments, alors n et k sont premiers entre eux.', o: [r`$n = 10$ et $k = 4$`, r`$n = 6$ et $k = 2$`, r`$n = 6$ et $k = 3$`, r`$n = 7$ et $k = 3$`],
f: [
r`$\binom{6}{2} = 15$ n'est pas divisible par $6$ : l'hypothèse n'est pas vérifiée.`,
r`$\binom{6}{3} = 20$ n'est pas divisible par $6$ : l'hypothèse n'est pas vérifiée.`,
r`$7$ divise $\binom{7}{3} = 35$, et $7$ et $3$ sont premiers entre eux : l'affirmation est vérifiée.`
], p: r`$\binom{10}{4} = 210$ est divisible par $10$, et pourtant $10$ et $4$ ne sont pas premiers entre eux. $\binom{6}{2} = 15$ et $\binom{6}{3} = 20$ ne sont pas divisibles par $6$ : l'hypothèse n'est pas vérifiée. $7$ et $3$ sont premiers entre eux.` },
{ a: 'Dans un ensemble à n éléments, il y a autant de listes de k éléments distincts que de parties à k éléments.', o: [r`$n = 3$ et $k = 2$`, r`$n = 3$ et $k = 1$`, r`$n = 8$ et $k = 1$`, r`$n = 5$ et $k = 1$`],
f: [
r`Pour $k = 1$, il y a $3$ listes et $3$ parties : les deux nombres sont égaux.`,
r`Pour $k = 1$, il y a $8$ listes et $8$ parties : les deux nombres sont égaux.`,
r`Pour $k = 1$, il y a $5$ listes et $5$ parties : l'affirmation est vérifiée.`
], p: r`Il y a $3 \times 2 = 6$ listes et $\binom{3}{2} = 3$ parties. Il y a $k!$ fois plus de listes que de parties : l'égalité est vraie pour $k = 1$.` },
{ a: 'Pour tout entier n, le nombre de parties d\'un ensemble à n éléments est supérieur à n².', o: [r`$n = 3$`, r`$n = 5$`, r`$n = 0$`, r`$n = 10$`],
f: [
r`$2^5 = 32$ est supérieur à $5^2 = 25$ : l'affirmation est vérifiée.`,
r`$2^0 = 1$ est supérieur à $0^2 = 0$ : l'affirmation est vérifiée.`,
r`$2^{10} = 1\,024$ est supérieur à $10^2 = 100$ : l'affirmation est vérifiée.`
], p: r`$2^3 = 8 < 9 = 3^2$. Pour $n = 5$, $32 > 25$ ; pour $n = 0$, $1 > 0$ ; pour $n = 10$, $1024 > 100$.` }
], 'Calculer les deux nombres pour chaque proposition.', r`$\binom{n}{k} = \frac{n!}{k!(n - k)!}$.`);
const dnJuger = (n) => juger({
titre: 'Dénombrement : juger des affirmations', sujet: r`$E$ est un ensemble fini à $n$ éléments, avec $n \ge 3$.`, indice: r`Tester avec $n = 3$ ou $n = 4$, en écrivant la liste.`, indice2: r`Formules : $2^n$ parties, $\binom{n}{k}$ parties à $k$ éléments, $n!$ permutations, $n^k$ listes de $k$ éléments.`
}, [
[r`$E$ a autant de parties à $2$ éléments que de parties à $n - 2$ éléments.`, r`Le passage au complémentaire est une bijection.`],
[r`Une application injective de $E$ dans $E$ est bijective.`, r`Vrai, car $E$ est fini : l'image a $n$ éléments.`],
[r`$\binom{n}{0} + \binom{n}{1} + \ldots + \binom{n}{n} = 2^n$.`, r`On compte toutes les parties de $E$ selon leur nombre d'éléments.`],
[r`Il y a $n^2$ couples $(x ; y)$ d'éléments de $E$, en comptant ceux où $x = y$.`, r`Il y a $n$ choix pour $x$ et $n$ choix pour $y$.`],
[r`$E$ a autant de parties de cardinal pair que de parties de cardinal impair.`, r`La formule du binôme donne $\sum (-1)^k\binom{n}{k} = (1 - 1)^n = 0$.`],
[r`Si $n = 13$, deux éléments de $E$ au moins ont le même mois de naissance, quand $E$ est un groupe de personnes.`, r`Principe des tiroirs : $13$ personnes et $12$ mois.`]
], [
[r`$E$ a $2n$ parties.`, r`Il y en a $2^n$ : chaque élément est pris ou non.`],
[r`Il y a $n^2$ parties à $2$ éléments dans $E$.`, r`Il y en a $\binom{n}{2} = \frac{n(n - 1)}{2}$ : l'ordre ne compte pas et les deux éléments sont distincts.`],
[r`L'ensemble vide n'est pas une partie de $E$.`, r`$\emptyset$ est inclus dans tout ensemble : il compte parmi les $2^n$ parties.`],
[r`Pour toutes parties $A$ et $B$ de $E$, $\mathrm{card}(A \cup B) = \mathrm{card}(A) + \mathrm{card}(B)$.`, r`Il faut retirer $\mathrm{card}(A \cap B)$.`],
[r`$(a + b)^n = a^n + b^n$ pour tous réels $a$ et $b$.`, r`Il manque les termes $\binom{n}{k}a^kb^{n - k}$ pour $1 \le k \le n - 1$.`],
[r`Le nombre de listes de $2$ éléments distincts de $E$ est $\binom{n}{2}$.`, r`C'est $n(n - 1)$, deux fois plus : dans une liste, l'ordre compte.`]
], n);
const dnOrdre = () => pick([
() => preuve('relation de Pascal', r`Soit $1 \le k \le n - 1$. On veut démontrer, sans calcul de factorielles, que $\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k}$.`, [
r`Soit $E$ un ensemble à $n$ éléments. On fixe un élément $a$ de $E$.`, r`On sépare les parties à $k$ éléments de $E$ en deux familles : celles qui contiennent $a$ et celles qui ne le contiennent pas.`, r`Pour la première famille, il reste $k - 1$ éléments à choisir parmi les $n - 1$ autres que $a$ : il y a $\binom{n - 1}{k - 1}$ parties.`, r`Pour la seconde, on choisit les $k$ éléments parmi ces mêmes $n - 1$ éléments : il y a $\binom{n - 1}{k}$ parties.`, r`Les deux familles sont disjointes et recouvrent tout : on additionne les deux résultats et on obtient $\binom{n}{k}$.`
], 'Compter le même ensemble de deux façons donne une égalité, sans aucun calcul.'),
() => preuve('formule des combinaisons', r`Soit $E$ un ensemble à $n$ éléments et $1 \le k \le n$. On note $\binom{n}{k}$ le nombre de parties à $k$ éléments de $E$. On veut démontrer que $\binom{n}{k} = \frac{n!}{k!(n - k)!}$.`, [
r`On compte de deux façons les listes de $k$ éléments **distincts** de $E$. En choisissant les termes l'un après l'autre, on trouve $n(n - 1) \cdots (n - k + 1)$ listes.`, r`Ce produit s'écrit aussi $\frac{n!}{(n - k)!}$.`, r`Autre façon de compter les mêmes listes : on choisit d'abord l'ensemble des $k$ éléments, puis leur ordre.`, r`Cette seconde méthode donne $\binom{n}{k} \times k!$ listes.`, r`Les deux résultats sont égaux : $\binom{n}{k} \times k! = \frac{n!}{(n - k)!}$. On divise par $k!$ pour conclure.`
], r`Le facteur $k!$ corrige l'ordre : chaque partie correspond à $k!$ listes.`),
() => preuve('nombre de parties, par récurrence', r`On veut démontrer par récurrence que tout ensemble à $n$ éléments a $2^n$ parties.`, [
r`Initialisation : pour $n = 0$, l'ensemble vide a une seule partie, lui-même, et $2^0 = 1$.`, r`Hérédité : on suppose le résultat vrai pour un entier $n$. Soit $E$ un ensemble à $n + 1$ éléments ; on fixe $a \in E$.`, r`Les parties de $E$ qui ne contiennent pas cet élément $a$ sont les parties de $E \setminus \{a\}$ : par hypothèse de récurrence, il y en a $2^n$.`, r`Les parties qui contiennent $a$ s'obtiennent en ajoutant $a$ à chacune des précédentes : il y en a aussi $2^n$.`, r`Au total, $E$ a $2^n + 2^n = 2^{n + 1}$ parties : l'hérédité est démontrée.`, r`Par récurrence, le résultat est vrai pour tout entier naturel $n$.`
], r`Une preuve directe existe : une partie correspond à une suite de $n$ réponses « pris » ou « non pris ».`),
() => preuve('formule du binôme, hérédité', r`On suppose que $(a + b)^n = \sum_{k=0}^{n} \binom{n}{k}a^kb^{n - k}$. On veut en déduire la formule au rang $n + 1$.`, [
r`On écrit $(a + b)^{n + 1} = (a + b)(a + b)^n = a\sum_{k=0}^{n} \binom{n}{k}a^kb^{n - k} + b\sum_{k=0}^{n} \binom{n}{k}a^kb^{n - k}$.`, r`On fait entrer $a$ et $b$ dans ces deux sommes : on obtient $\sum_{k=0}^{n} \binom{n}{k}a^{k + 1}b^{n - k}$ et $\sum_{k=0}^{n} \binom{n}{k}a^kb^{n + 1 - k}$.`, r`Dans la première, on décale l'indice pour retrouver $a^k$ : elle devient $\sum_{k=1}^{n + 1} \binom{n}{k - 1}a^kb^{n + 1 - k}$.`, r`Les deux sommes ont maintenant les mêmes puissances : pour $1 \le k \le n$, le coefficient de $a^kb^{n + 1 - k}$ est $\binom{n}{k - 1} + \binom{n}{k}$.`, r`La relation de Pascal remplace ce coefficient par $\binom{n + 1}{k}$. Les termes extrêmes, $a^{n + 1}$ et $b^{n + 1}$, ont bien le coefficient $1$ : la formule est vraie au rang $n + 1$.`
], 'Le décalage d\'indice sert à regrouper les termes de même puissance : c\'est l\'étape à soigner.')
])();
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-15'(tier) {
return tire(tier, {
1: [dnRectangles, dnPascal, dnModele],
2: [dnVoisins, dnPoignees, dnEleve, dnCritique, dnRefuter],
3: [dnCrible, dnSurjections, dnCritique, dnManque, dnRefuter, () => dnJuger(4), dnOrdre],
4: [dnSolutions, dnSomme, dnSepares, dnRectifier, () => dnJuger(5), dnOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-15"] = "4a2ea8";
