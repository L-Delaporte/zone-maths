// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js, js/complementsVeto.js, js/complementsVetoB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL1_LOG(tier) {
return this._L1tag(this._PSA_more('L1LOG', tier) || this._L1LOG_gen(tier));
},
_L1LOG_gen(tier) {
if (Math.random() < 0.3) {
if (tier === 1) return this._L1LOG_ensembles();
if (tier === 2) return this._L1LOG_denombre(2);
if (tier === 3) return this._L1LOG_ordres(3);
if (tier === 4) return Math.random() < 0.5 ? this._L1LOG_denombre(4) : this._L1LOG_ordres(4);
}
if (tier === 2 && Math.random() < 0.3) return this._L1LOG_homog();
if (tier === 1 && Math.random() < 0.75) return this._L1LOG_neg();
if (tier === 3 && Math.random() < 0.8) return this._L1LOG_equiv();
if (tier === 4 && Math.random() < 0.8) return this._L1LOG_images();
return this._L1LOG_legacy(tier);
},
_L1LOG_legacy(tier) {
if (tier === 1) {
const variants = [
{
stmt: "$\\forall x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, x + y > 0$",
ans: "$\\exists x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, x + y \\le 0$",
dists: [
["$\\forall x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, x + y \\le 0$", "L'inégalité est bien niée, mais le premier quantificateur a été gardé : « pour tout $x$ » est faux dès qu'un seul $x$ ne convient pas."],
["$\\exists x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, x + y \\le 0$", "L'inégalité est bien niée, mais le second quantificateur a été gardé : que signifie « il n'existe aucun $y$ qui convient » ?"],
["$\\exists y \\in \\mathbb{R}, \\forall x \\in \\mathbb{R}, x + y \\le 0$", "L'ordre des variables a été modifié : la négation change chaque quantificateur, mais chacun garde sa variable et sa place."]
],
exp: "La négation échange $\\forall$ et $\\exists$ et inverse l'inégalité stricte en inégalité large."
},
{
stmt: "$\\exists x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, x \\le y^2$",
ans: "$\\forall x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, x > y^2$",
dists: [
["$\\exists x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, x > y^2$", "Le premier quantificateur a été gardé : pour nier « il existe un $x$ tel que », il faut considérer chaque $x$."],
["$\\forall x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, x > y^2$", "Le second quantificateur a été gardé : pour nier « pour tout $y$ », un seul contre-exemple suffit."],
["$\\forall y \\in \\mathbb{R}, \\exists x \\in \\mathbb{R}, x \\ge y^2$", "Les variables ont changé de place, et l'inégalité $\\le$ est mal niée : le cas d'égalité ne doit pas rester."]
],
exp: "$\\neg(\\exists x, \\forall y, P(x, y)) \\iff \\forall x, \\exists y, \\neg P(x, y)$ avec $\\neg(x \\le y^2) \\iff x > y^2$."
},
{
stmt: "$\\forall \\varepsilon > 0, \\exists \\eta > 0, |x - x_0| < \\eta \\implies |f(x) - f(x_0)| < \\varepsilon$",
ans: "$\\exists \\varepsilon > 0, \\forall \\eta > 0, |x - x_0| < \\eta \\text{ et } |f(x) - f(x_0)| \\ge \\varepsilon$",
dists: [
["$\\exists \\varepsilon > 0, \\exists \\eta > 0, |x - x_0| \\ge \\eta \\implies |f(x) - f(x_0)| \\ge \\varepsilon$", "Nier une implication ne donne pas une implication : quand « $P \\implies Q$ » est-elle fausse ? Le quantificateur sur $\\eta$ est aussi à revoir."],
["$\\forall \\varepsilon > 0, \\forall \\eta > 0, |x - x_0| < \\eta \\text{ et } |f(x) - f(x_0)| \\ge \\varepsilon$", "L'implication est bien niée, mais le quantificateur sur $\\varepsilon$ a été gardé : un seul $\\varepsilon$ qui ne convient pas suffit."],
["$\\exists \\varepsilon > 0, \\forall \\eta > 0, |x - x_0| \\ge \\eta \\text{ ou } |f(x) - f(x_0)| < \\varepsilon$", "Les quantificateurs sont justes, mais « non $P$ ou $Q$ » est l'implication elle-même, écrite autrement : ce n'est pas sa négation."]
],
exp: "La négation de $P \\implies Q$ est $P \\text{ et } \\neg Q$."
},
{
stmt: "$\\forall n \\in \\mathbb{N}, \\exists p \\ge n, p \\text{ est premier}$",
ans: "$\\exists n \\in \\mathbb{N}, \\forall p \\ge n, p \\text{ n'est pas premier}$",
dists: [
["$\\exists n \\in \\mathbb{N}, \\exists p \\ge n, p \\text{ n'est pas premier}$", "Le second quantificateur a été gardé : pour nier « il existe un $p$ premier », un seul $p$ non premier ne suffit pas."],
["$\\forall n \\in \\mathbb{N}, \\forall p \\ge n, p \\text{ n'est pas premier}$", "Le premier quantificateur a été gardé : pour nier « pour tout $n$ », un seul entier $n$ suffit."],
["$\\exists p \\in \\mathbb{N}, \\forall n \\ge p, p \\text{ est premier}$", "Les variables ont été échangées et la propriété « $p$ est premier » n'a pas été niée : la négation agit aussi sur la fin de la phrase."]
],
exp: "Échange des quantificateurs et négation de la proposition finale."
},
{
stmt: "$\\exists M > 0, \\forall x \\in E, \\|f(x)\\| \\le M \\|x\\|$",
ans: "$\\forall M > 0, \\exists x \\in E, \\|f(x)\\| > M \\|x\\|$",
dists: [
["$\\forall M > 0, \\forall x \\in E, \\|f(x)\\| > M \\|x\\|$", "Le second quantificateur a été gardé : pour nier « pour tout $x$ », un seul $x$ qui ne convient pas suffit."],
["$\\exists M > 0, \\exists x \\in E, \\|f(x)\\| > M \\|x\\|$", "Le premier quantificateur a été gardé : pour nier « il existe un $M$ », aucun $M$ ne doit convenir."],
["$\\forall M \\le 0, \\exists x \\in E, \\|f(x)\\| > M \\|x\\|$", "La condition $M > 0$ indique où $M$ est choisi : elle ne se nie pas. Seuls les quantificateurs et la propriété finale changent."]
],
exp: "Négation standard d'une assertion bornée $\\exists M, \\forall x$."
}
];
const pick = this.randChoice(variants);
return this.makeMcq(
'L1-LOG', 1, "Négation d'une assertion quantifiée",
"Manipuler les quantificateurs universel et existentiel",
`Quelle est la négation logique exacte de l'assertion : « ${pick.stmt} » ?`,
pick.ans, pick.dists,
"La négation inverse les quantificateurs et la condition terminale.",
"$\\neg(\\forall x, P(x)) \\iff \\exists x, \\neg P(x)$.",
`La négation est : ${pick.ans}. ${pick.exp}`
);
} else if (tier === 2) {
const problemKind = this.randChoice([
'inj_false_quad',
'inj_false_poly',
'inj_false_abs',
'inj_true_affine',
'inj_true_quad_pos',
'inj_true_exp',
'inj_true_homo',
'surj_false_quad',
'surj_false_exp',
'surj_false_homo',
'surj_false_trig',
'surj_true_affine',
'surj_true_exp_pos',
'surj_true_cube',
'bij_affine',
'bij_false_quad'
]);
if (problemKind === 'inj_false_quad') {
const a = this.randChoice([2, 3, 4, 5]);
const a2 = a * a;
return this.makeMcq(
'L1-LOG', 2, "Injectivité d'un polynôme du second degré",
"Démontrer la non-injectivité à l'aide d'un contre-exemple",
`Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^2 - ${a2}$. L'application $f$ est-elle injective ?`,
`Non, car $f(-${a}) = f(${a}) = 0$ avec $-${a} \\neq ${a}$`,
[
`Oui, car $\\forall x \\in \\mathbb{R}, f(x) \\ge -${a2}$`,
`Non, car la fonction ne s'annule pas sur $\\mathbb{R}$`,
`Oui, car tout réel admet au moins un antécédent`
],
"Rappel : $f$ est injective si $\\forall x, x' \\in \\mathbb{R}, f(x) = f(x') \\implies x = x'$.",
`Calcule les images de $${a}$ et de $-${a}$ par $f$.`,
`Pour prouver qu'une application n'est pas injective, il suffit d'exhiber deux antécédents distincts ayant la même image (contre-exemple). Ici, $f(-${a}) = (-${a})^2 - ${a2} = 0$ et $f(${a}) = ${a}^2 - ${a2} = 0$. Comme $-${a} \\neq ${a}$ et $f(-${a}) = f(${a})$, l'application $f$ n'est pas injective.`
);
} else if (problemKind === 'inj_false_poly') {
const k = this.randChoice([1, 2, 3]);
const twoK = 2 * k;
return this.makeMcq(
'L1-LOG', 2, "Injectivité d'une fonction polynomiale",
"Rechercher deux antécédents distincts pour une même image",
`Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^2 - ${twoK}x$. L'application $f$ est-elle injective ?`,
`Non, car $f(0) = f(${twoK}) = 0$ avec $0 \\neq ${twoK}$`,
[
`Oui, car pour tout $x \\neq x'$, $f(x) \\neq f(x')$`,
`Oui, car le discriminant $\\Delta > 0$`,
`Non, car la dérivée ne s'annule jamais`
],
"Résous l'équation $f(x) = 0$ pour chercher plusieurs antécédents de $0$.",
`Factorise par $x$ : $x(x - ${twoK}) = 0$.`,
`On a $f(x) = x(x - ${twoK})$. Les réels $0$ et $${twoK}$ sont deux antécédents distincts de $0$ ($f(0) = f(${twoK}) = 0$). Comme $0 \\neq ${twoK}$, l'application n'est pas injective.`
);
} else if (problemKind === 'inj_false_abs') {
const c = this.randChoice([1, 2, 3, 4]);
const x1 = c - 1;
const x2 = c + 1;
return this.makeMcq(
'L1-LOG', 2, "Injectivité et valeur absolue",
"Tester l'injectivité d'une fonction avec valeur absolue",
`Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = |x - ${c}|$. L'application $f$ est-elle injective ?`,
`Non, car $f(${x1}) = f(${x2}) = 1$ avec $${x1} \\neq ${x2}$`,
[
`Oui, car une valeur absolue est toujours positive ou nulle`,
`Oui, car $f(x) = 0 \\implies x = ${c}$`,
`Non, car $f$ n'est pas dérivable en $x = ${c}$`
],
`Évalue la fonction $f$ pour deux réels situés symétriquement par rapport à ${c}.`,
`Compare les valeurs de $f(${x1})$ et $f(${x2})$.`,
`On a $f(${x1}) = |${x1} - ${c}| = |-1| = 1$ et $f(${x2}) = |${x2} - ${c}| = |1| = 1$. Deux éléments distincts (${x1} et ${x2}) ont la même image $1$ : l'application n'est donc pas injective.`
);
} else if (problemKind === 'inj_true_affine') {
const a = this.randChoice([2, 3, 4, 5]);
const b = this.randChoice([-5, -3, 1, 3, 7]);
const sign = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
return this.makeMcq(
'L1-LOG', 2, "Injectivité d'une fonction affine",
"Appliquer la définition formelle de l'injectivité",
`Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = ${a}x ${sign}$. L'application $f$ est-elle injective ?`,
`Oui, car $\\forall x, x' \\in \\mathbb{R}, f(x) = f(x') \\implies ${a}x = ${a}x' \\implies x = x'$`,
[
`Non, car $f(0) = ${b}$`,
`Non, car sa droite représentative coupe les axes de coordonnées`,
`Oui, car elle ne prend que des valeurs positives`
],
"Pars de l'égalité $f(x) = f(x')$ et résous en isolant $x$ et $x'$.",
`Simplifie la constante des deux côtés, puis divise par le coefficient directeur $${a} \\neq 0$.`,
`Soient $x, x' \\in \\mathbb{R}$ tels que $f(x) = f(x')$. Alors $${a}x ${sign} = ${a}x' ${sign} \\iff ${a}x = ${a}x'$. Comme $${a} \\neq 0$, on obtient directement $x = x'$. L'application est donc injective.`
);
} else if (problemKind === 'inj_true_quad_pos') {
const c = this.randChoice([1, 2, 4]);
return this.makeMcq(
'L1-LOG', 2, "Injectivité sur un domaine restreint",
"Vérifier l'injectivité en tenant compte de l'ensemble de départ",
`Soit l'application $f : [0 ; +\\infty[ \\to \\mathbb{R}$ définie par $f(x) = x^2 + ${c}$. L'application $f$ est-elle injective ?`,
`Oui, car sur $[0 ; +\\infty[$, $x^2 + ${c} = x'^2 + ${c} \\implies x^2 = x'^2 \\implies x = x'$`,
[
[`Non, car $f(-1) = f(1)$`, "Pour comparer deux images, les deux nombres doivent appartenir à l'ensemble de départ : est-ce le cas de $-1$ ?"],
[`Non, car $f(x) \\ge ${c}$ pour tout $x$`, "Cette inégalité est vraie, mais elle porte sur les valeurs atteintes : elle concerne la surjectivité, pas l'injectivité."],
[`Non, car la dérivée s'annule en $x = 0$`, "Une dérivée nulle en un seul point n'empêche pas l'injectivité : penser à la fonction $x \\mapsto x^3$ sur $\\mathbb{R}$."]
],
"Attention à l'ensemble de départ : les antécédents doivent appartenir à $[0 ; +\\infty[$ !",
"Sur $\\mathbb{R}_+$, deux réels qui ont le même carré sont nécessairement égaux.",
`Soient $x, x' \\in [0 ; +\\infty[$ tels que $f(x) = f(x')$. Alors $x^2 + ${c} = x'^2 + ${c} \\iff x^2 = x'^2$. Comme $x \\ge 0$ et $x' \\ge 0$, la seule solution est $x = x'$ (la solution négative $-x'$ n'appartient pas au domaine $[0 ; +\\infty[$). L'application est donc injective sur son domaine de définition.`
);
} else if (problemKind === 'inj_true_exp') {
const k = this.randChoice([2, 3]);
return this.makeMcq(
'L1-LOG', 2, "Injectivité de la fonction exponentielle",
"Exploiter la stricte monotonie pour établir l'injectivité",
`Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = e^{${k}x + 1}$. L'application $f$ est-elle injective ?`,
`Oui, car $e^{${k}x+1} = e^{${k}x'+1} \\implies ${k}x+1 = ${k}x'+1 \\implies x = x'$`,
[
`Non, car $e^x > 0$ pour tout réel $x$`,
`Non, car $f(0) = e \\neq 0$`,
`Oui, car l'image réciproque de $\\mathbb{R}$ est vide`
],
"Applique la fonction logarithme népérien $\\ln$ de part et d'autre de l'égalité $f(x) = f(x')$.",
"La fonction exponentielle est strictement croissante sur $\\mathbb{R}$.",
`Soient $x, x' \\in \\mathbb{R}$ tels que $f(x) = f(x')$. Alors $e^{${k}x+1} = e^{${k}x'+1}$. En appliquant $\\ln$ (strictement croissante sur $\\mathbb{R}_+^*$) : $${k}x+1 = ${k}x'+1 \\iff ${k}x = ${k}x' \\iff x = x'$. L'application est donc injective.`
);
} else if (problemKind === 'inj_true_homo') {
const a = this.randChoice([2, 3, 5]);
const b = this.randChoice([1, 2, 4]);
const d = this.randChoice([1, 2, 3]);
const expr = `f(x) = \\frac{${a}x + ${b}}{x - ${d}}`;
return this.makeMcq(
'L1-LOG', 2, "Injectivité d'une fonction rationnelle",
"Démontrer l'injectivité par produit en croix",
`Soit l'application $f : \\mathbb{R} \\setminus \\{${d}\\} \\to \\mathbb{R}$ définie par $${expr}$. L'application $f$ est-elle injective ?`,
`Oui, car $f(x) = f(x') \\implies (${a}x + ${b})(x' - ${d}) = (${a}x' + ${b})(x - ${d}) \\implies x = x'$`,
[
`Non, car le dénominateur s'annule en $x = ${d}$`,
`Non, car $f(0) = ${this.frac(-b, d)}$`,
`Oui, car la fonction est bornée sur son domaine`
],
"Pars de l'égalité $f(x) = f(x')$ et effectue le produit en croix.",
"Développe et simplifie les termes de plus haut degré $xx'$.",
`En posant $f(x) = f(x')$, le produit en croix donne $(${a}x + ${b})(x' - ${d}) = (${a}x' + ${b})(x - ${d})$. En développant : $${a}xx' - ${a*d}x + ${b === 1 ? '' : b}x' - ${b*d} = ${a}xx' - ${a*d}x' + ${b === 1 ? '' : b}x - ${b*d}$. Les termes $${a}xx'$ et $-${b*d}$ s'annulent : $(${a*d + b})x' = (${a*d + b})x$. Comme $${a*d + b} \\neq 0$, on obtient $x = x'$. L'application est donc injective.`
);
} else if (problemKind === 'surj_false_quad') {
const c = this.randChoice([0, 1, 2]);
const y0 = c - 1;
const expr = c === 0 ? 'x^2' : `x^2 + ${c}`;
return this.makeMcq(
'L1-LOG', 2, "Surjectivité d'un polynôme du second degré",
"Identifier un élément de l'ensemble d'arrivée sans antécédent",
`Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = ${expr}$. L'application $f$ est-elle surjective ?`,
`Non, car le réel $${y0}$ n'admet aucun antécédent par $f$ dans $\\mathbb{R}$`,
[
`Oui, car $f(0) = ${c}$`,
`Oui, car l'ensemble de départ est $\\mathbb{R}$ tout entier`,
`Non, car la fonction n'est pas continue`
],
"Rappel : $f : E \\to F$ est surjective si $\\forall y \\in F, \\exists x \\in E, y = f(x)$.",
`Regarde les valeurs possibles de $x^2$ : un carré dans $\\mathbb{R}$ est toujours positif ou nul.`,
`Pour tout $x \\in \\mathbb{R}$, $x^2 \\ge 0$, donc $f(x) \\ge ${c}$. L'équation $f(x) = ${y0}$ équivaut à $x^2 = ${y0 - c} < 0$, ce qui n'admet aucune solution réelle. Le réel $${y0} \\in \\mathbb{R}$ n'a donc aucun antécédent par $f$. L'application n'est pas surjective.`
);
} else if (problemKind === 'surj_false_exp') {
return this.makeMcq(
'L1-LOG', 2, "Surjectivité de la fonction exponentielle",
"Comparer l'image de la fonction à l'ensemble d'arrivée",
"Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = e^x$. L'application $f$ est-elle surjective ?",
"Non, car aucun réel négatif ou nul (par exemple $-1$) n'a d'antécédent dans $\\mathbb{R}$",
[
["Oui, car pour tout réel $y > 0$, $\\ln(y)$ est un antécédent", "Le calcul est juste pour $y > 0$, mais la surjectivité concerne tous les réels de l'ensemble d'arrivée, qui est ici $\\mathbb{R}$."],
["Oui, car la fonction exponentielle est strictement croissante", "La stricte croissance prouve l'injectivité. Pour la surjectivité, il faut chercher quelles valeurs sont atteintes."],
["Non, car $f(0) = 1 \\neq 0$", "Cette justification ne prouve rien : $x \\mapsto x + 1$ vérifie aussi $f(0) = 1$, et elle est surjective de $\\mathbb{R}$ dans $\\mathbb{R}$."]
],
"Vérifie si tous les éléments de l'ensemble d'arrivée $\\mathbb{R}$ peuvent être atteints par $e^x$.",
"Quel est le signe de $e^x$ pour n'importe quel réel $x$ ?",
"L'ensemble d'arrivée spécifié est $\\mathbb{R}$. Or pour tout $x \\in \\mathbb{R}$, $e^x > 0$. Les réels $y \\le 0$ (comme $y = -1$) ne possèdent aucun antécédent dans $\\mathbb{R}$ car l'équation $e^x = -1$ n'a pas de solution. L'ensemble image est $f(\\mathbb{R}) = ]0 ; +\\infty[ \\neq \\mathbb{R}$, donc $f$ n'est pas surjective."
);
} else if (problemKind === 'surj_false_homo') {
const a = this.randChoice([2, 3, 4]);
const b = this.randChoice([1, 3, 5]);
return this.makeMcq(
'L1-LOG', 2, "Surjectivité d'une fonction homographique",
"Trouver la valeur interdite de l'ensemble image",
`Soit l'application $f : \\mathbb{R} \\setminus \\{1\\} \\to \\mathbb{R}$ définie par $f(x) = \\frac{${a}x + ${b}}{x - 1}$. L'application $f$ est-elle surjective ?`,
`Non, car le réel $${a}$ n'admet aucun antécédent par $f$ dans $\\mathbb{R} \\setminus \\{1\\}$`,
[
["Oui, car la fonction est injective", "L'injectivité assure au plus un antécédent. La surjectivité en demande au moins un, pour chaque réel de l'ensemble d'arrivée."],
["Oui, car le numérateur ne s'annule pas en $1$", "Cela montre que $f$ tend vers l'infini en $1$, pas que toutes les valeurs sont atteintes : résoudre l'équation $f(x) = y$."],
["Non, car $1$ n'appartient pas à l'ensemble de départ", "La surjectivité porte sur l'ensemble d'arrivée : c'est là qu'il faut chercher un réel sans antécédent."]
],
`Tente de résoudre l'équation $f(x) = ${a}$ pour trouver un antécédent éventuel.`,
`Que devient l'égalité en multipliant par $(x - 1)$ ?`,
`Pour tout $x \\neq 1$, $f(x) = ${a} \\iff \\frac{${a}x + ${b}}{x - 1} = ${a} \\iff ${a}x + ${b} = ${a}x - ${a} \\iff ${b} = -${a}$. Comme $${b} \\neq -${a}$, cette équation n'a aucune solution. Ainsi le réel $${a} \\in \\mathbb{R}$ n'admet aucun antécédent par $f$. L'image de $f$ est $\\mathbb{R} \\setminus \\{${a}\\}$, donc $f$ n'est pas surjective de $\\mathbb{R} \\setminus \\{1\\}$ dans $\\mathbb{R}$.`
);
} else if (problemKind === 'surj_false_trig') {
return this.makeMcq(
'L1-LOG', 2, "Surjectivité d'une fonction trigonométrique",
"Déterminer si l'ensemble image recouvre le codomaine",
"Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = \\cos(x)$. L'application $f$ est-elle surjective ?",
"Non, car tout réel strictement supérieur à $1$ (par exemple $2$) n'a aucun antécédent",
[
"Oui, car la fonction cosinus est périodique de période $2\\pi$",
"Oui, car $\\cos(0) = 1$",
"Non, car la fonction cosinus est paire"
],
"Quelles sont les bornes de la fonction cosinus sur $\\mathbb{R}$ ?",
"L'image de $\\mathbb{R}$ par la fonction cosinus est le segment $[-1 ; 1]$.",
"Pour tout $x \\in \\mathbb{R}$, on a $-1 \\le \\cos(x) \\le 1$. L'ensemble d'arrivée est $\\mathbb{R}$. Un élément tel que $y = 2$ n'a aucun antécédent réel car l'équation $\\cos(x) = 2$ n'admet aucune solution dans $\\mathbb{R}$. L'application n'est donc pas surjective."
);
} else if (problemKind === 'surj_true_affine') {
const a = this.randChoice([2, 3, 4, 5]);
const b = this.randChoice([-4, -2, 3, 5]);
const sign = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
const invSign = b >= 0 ? `- ${b}` : `+ ${Math.abs(b)}`;
return this.makeMcq(
'L1-LOG', 2, "Surjectivité d'une application affine",
"Résoudre formellement l'équation $y = f(x)$",
`Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = ${a}x ${sign}$. L'application $f$ est-elle surjective ?`,
`Oui, car pour tout $y \\in \\mathbb{R}$, $x = \\frac{y ${invSign}}{${a}} \\in \\mathbb{R}$ est un antécédent de $y$`,
[
"Non, car la fonction n'est pas bornée",
"Oui, mais uniquement pour les réels $y > 0$",
`Non, car $f(0) = ${b} \\neq 0$`
],
"Soit $y \\in \\mathbb{R}$. Résous l'équation $y = f(x)$ d'inconnue $x$.",
`Isole $x$ : $${a}x = y ${invSign}$.`,
`Soit $y \\in \\mathbb{R}$ quelconque. On résout $y = ${a}x ${sign} \\iff ${a}x = y ${invSign} \\iff x = \\frac{y ${invSign}}{${a}}$. Comme $${a} \\neq 0$, ce réel $x$ existe toujours et appartient bien à l'ensemble de départ $\\mathbb{R}$. Tout réel de l'ensemble d'arrivée admet donc au moins un antécédent : $f$ est surjective.`
);
} else if (problemKind === 'surj_true_exp_pos') {
return this.makeMcq(
'L1-LOG', 2, "Surjectivité sur un codomaine restreint",
"Calculer un antécédent explicite selon le codomaine",
"Soit l'application $f : \\mathbb{R} \\to ]0 ; +\\infty[$ définie par $f(x) = e^x$. L'application $f$ est-elle surjective ?",
"Oui, car tout réel $y \\in ]0 ; +\\infty[$ admet pour antécédent $x = \\ln(y) \\in \\mathbb{R}$",
[
"Non, car $-1$ n'a pas d'antécédent",
"Non, car la fonction exponentielle ne s'annule jamais",
"Oui, uniquement pour $y \\ge 1$"
],
"Prends garde à l'ensemble d'arrivée : il s'agit ici de $]0 ; +\\infty[$, et non de $\\mathbb{R}$ !",
"Pour tout $y > 0$, quelle fonction permet de résoudre $e^x = y$ ?",
"L'ensemble d'arrivée est $]0 ; +\\infty[$. Pour tout $y \\in ]0 ; +\\infty[$, l'équation $e^x = y$ admet pour unique solution $x = \\ln(y)$. Comme la fonction $\\ln$ est définie sur tout $]0 ; +\\infty[$, tout élément de l'ensemble d'arrivée possède un antécédent bien défini dans $\\mathbb{R}$. L'application est donc surjective."
);
} else if (problemKind === 'surj_true_cube') {
const c = this.randChoice([1, 2, 7]);
return this.makeMcq(
'L1-LOG', 2, "Surjectivité de la fonction cube",
"Justifier l'existence d'antécédents sur $\\mathbb{R}$ tout entier",
`Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^3 - ${c}$. L'application $f$ est-elle surjective ?`,
`Oui, car tout réel $y \\in \\mathbb{R}$ admet pour antécédent $x = \\sqrt[3]{y + ${c}} \\in \\mathbb{R}$`,
[
"Non, car un cube ne peut pas être strictement négatif",
"Non, car la dérivée de $f$ s'annule en $0$",
`Oui, uniquement pour les réels $y \\ge ${c}$`
],
`Soit $y \\in \\mathbb{R}$. Résous l'équation $y = x^3 - ${c}$ d'inconnue $x$.`,
"La fonction racine cubique est définie sur $\\mathbb{R}$ tout entier (y compris pour les réels négatifs).",
`Soit $y \\in \\mathbb{R}$. L'équation $x^3 - ${c} = y$ équivaut à $x^3 = y + ${c}$. Tout réel admet une unique racine cubique dans $\\mathbb{R}$ : $x = \\sqrt[3]{y + ${c}}$. Ce réel $x$ existe toujours dans $\\mathbb{R}$. Tout élément de l'ensemble d'arrivée admet donc au moins un antécédent : $f$ est surjective.`
);
} else if (problemKind === 'bij_affine') {
const a = this.randChoice([2, 3, 5]);
const b = this.randChoice([-3, 1, 4]);
const sign = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
const invSign = b >= 0 ? `- ${b}` : `+ ${Math.abs(b)}`;
return this.makeMcq(
'L1-LOG', 2, "Bijectivité d'une application",
"Vérifier conjointement l'injectivité et la surjectivité",
`Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = ${a}x ${sign}$. L'application $f$ est-elle bijective ?`,
"Oui, car elle est à la fois injective et surjective (chaque réel admet un unique antécédent)",
[
"Non, car elle est injective mais non surjective",
"Non, car elle est surjective mais non injective",
`Non, car $f(0) = ${b} \\neq 0$`
],
"Une application est bijective si et seulement si tout élément du codomaine admet exactement un antécédent.",
"Vérifie si l'équation $f(x) = y$ possède une unique solution pour tout $y \\in \\mathbb{R}$.",
`Pour tout $y \\in \\mathbb{R}$, l'équation $${a}x ${sign} = y$ admet pour unique solution $x = \\frac{y ${invSign}}{${a}} \\in \\mathbb{R}$. Comme tout élément de l'ensemble d'arrivée admet un unique antécédent dans l'ensemble de départ, l'application $f$ est bijective.`
);
} else {
return this.makeMcq(
'L1-LOG', 2, "Bijectivité et contre-exemples",
"Tester les conditions d'injectivité et de surjectivité",
"Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^2$. L'application $f$ est-elle bijective ?",
"Non, car elle n'est ni injective (par exemple $f(-1) = f(1)$) ni surjective ($-1$ n'a pas d'antécédent)",
[
"Oui, car $\\forall x \\in \\mathbb{R}, f(x) \\ge 0$",
"Elle est injective mais non surjective",
"Elle est surjective mais non injective"
],
"Vérifie l'injectivité avec $1$ et $-1$, et vérifie la surjectivité avec $-1$.",
"Pour être bijective, l'application doit satisfaire les deux propriétés simultanément.",
"D'une part, $f(-1) = 1$ et $f(1) = 1$ avec $-1 \\neq 1$, donc $f$ n'est pas injective. D'autre part, pour $y = -1$, l'équation $x^2 = -1$ n'a aucune solution réelle, donc $f$ n'est pas surjective. Comme elle n'est ni injective ni surjective, elle n'est pas bijective."
);
}
} else if (tier === 3) {
const n = this.randChoice([3, 4, 5, 6, 7, 8, 9, 11]);
return this.makeMcq(
'L1-LOG', 3, "Relation d'équivalence et ensemble quotient",
"Calculer le cardinal d'un ensemble quotient fini",
`Sur $\\mathbb{Z}$, la relation $x \\mathcal{R} y \\iff x \\equiv y \\pmod{${n}}$ est une relation d'équivalence. Combien y a-t-il d'éléments dans le quotient $\\mathbb{Z}/${n}\\mathbb{Z}$ ?`,
`$${n}$`,
[`$${n - 1}$`, "Une infinité", "$1$"],
`Le reste de la division euclidienne par ${n} ne prend qu'un nombre fini de valeurs.`,
`Les classes sont $\\bar{0}, \\bar{1}, \\dots, \\overline{${n-1}}$.`,
`Tout entier admet un unique reste $r \\in \\{0, 1, \\dots, ${n-1}\\}$ modulo ${n}. Il y a donc exactement ${n} classes d'équivalence disjointes, d'où $|\\mathbb{Z}/${n}\\mathbb{Z}| = ${n}$.`
);
} else {
const variant = this.randChoice([
{
q: "Que vaut l'image réciproque de l'intersection : $f^{-1}(A \\cap B)$ ?",
ans: "$f^{-1}(A) \\cap f^{-1}(B)$",
dists: [["$f^{-1}(A) \\cup f^{-1}(B)$", "Un élément $x$ de cette réunion vérifie $f(x) \\in A$ ou $f(x) \\in B$ : l'énoncé demande que $f(x)$ soit dans $A \\cap B$."], ["$f^{-1}(A) \\setminus f^{-1}(B)$", "Un élément $x$ de cet ensemble vérifie $f(x) \\in A$ et $f(x) \\notin B$ : peut-il avoir son image dans $A \\cap B$ ?"], ["$\\emptyset$", "Prendre $A = B = F$ : tous les éléments de $E$ ont leur image dans $A \\cap B$. L'image réciproque n'est donc pas toujours vide."]],
exp: "$x \\in f^{-1}(A \\cap B) \\iff f(x) \\in A \\text{ et } f(x) \\in B \\iff x \\in f^{-1}(A) \\cap f^{-1}(B)$."
},
{
q: "Que vaut l'image réciproque de la réunion : $f^{-1}(A \\cup B)$ ?",
ans: "$f^{-1}(A) \\cup f^{-1}(B)$",
dists: [["$f^{-1}(A) \\cap f^{-1}(B)$", "Un élément $x$ de cette intersection a son image à la fois dans $A$ et dans $B$ : c'est plus que ce que demande $f(x) \\in A \\cup B$."], ["$f(A) \\cup f(B)$", "Les parties $A$ et $B$ sont dans l'ensemble d'arrivée $F$ : leurs images directes par $f$ n'ont pas de sens ici."], ["$A \\cup B$", "$A \\cup B$ est une partie de $F$, alors qu'une image réciproque est une partie de $E$, l'ensemble de départ."]],
exp: "$x \\in f^{-1}(A \\cup B) \\iff f(x) \\in A \\text{ ou } f(x) \\in B \\iff x \\in f^{-1}(A) \\cup f^{-1}(B)$."
},
{
q: "Que vaut l'image réciproque du complémentaire : $f^{-1}(F \\setminus B)$ pour $B \\subset F$ ?",
ans: "$E \\setminus f^{-1}(B)$",
dists: [["$f^{-1}(F) \\setminus B$", "$f^{-1}(F)$ est une partie de $E$ et $B$ une partie de $F$ : retirer $B$ n'a pas de sens, il faut rester dans $E$."], ["$E \\cap f(B)$", "$B$ est une partie de l'ensemble d'arrivée $F$ : son image directe par $f$ n'a pas de sens ici."], ["$\\emptyset$", "Prendre $B = \\emptyset$ : on obtient $f^{-1}(F)$, qui contient tous les éléments de $E$. Ce n'est donc pas toujours l'ensemble vide."]],
exp: "$x \\in f^{-1}(F \\setminus B) \\iff f(x) \\notin B \\iff x \\notin f^{-1}(B) \\iff x \\in E \\setminus f^{-1}(B)$."
}
]);
return this.makeMcq(
'L1-LOG', 4, "Image réciproque et opérations ensemblistes",
"Démontrer des identités ensemblistes formelles",
`Soit $f : E \\to F$ une application, et $A, B \\subset F$. ${variant.q}`,
variant.ans, variant.dists,
"Reviens à la définition formelle de l'image réciproque $x \\in f^{-1}(S) \\iff f(x) \\in S$.",
"Applique les connecteurs logiques « et » / « ou » sur les appartenances.",
variant.exp
);
}
},
_L1LOG_ensembles() {
const fam = this.randChoice(['ops', 'ops', 'morgan', 'card']);
if (fam === 'card') {
const i = this.randInt(2, 12);
const a = i + this.randInt(3, 20);
const b = i + this.randInt(3, 20);
const u = a + b - i;
const C = (v) => `$${v}$`;
if (this.randInt(0, 1) === 0) {
return this._L1x(this.makeMcq(
'L1-LOG', 1, "Cardinal d'une réunion",
'Utiliser $|A \\cup B| = |A| + |B| - |A \\cap B|$',
`Soient $A$ et $B$ deux ensembles finis tels que $|A| = ${a}$, $|B| = ${b}$ et $|A \\cap B| = ${i}$. Combien $A \\cup B$ contient-il d'éléments ?`,
C(u),
[C(a + b), C(a + b + i), C(a + b - 2 * i), C(Math.max(a, b))],
'Les éléments de $A \\cap B$ sont comptés deux fois dans $|A| + |B|$.',
`Calcule $|A| + |B| = ${a + b}$, puis corrige le double comptage.`,
`$|A \\cup B| = |A| + |B| - |A \\cap B| = ${a} + ${b} - ${i} = ${u}$.`
), String(u), 'Saisir le nombre demandé (nombre entier).');
}
const N = u + this.randInt(2, 15);
const r = N - u;
return this._L1x(this.makeMcq(
'L1-LOG', 1, "Cardinal du complémentaire d'une réunion",
'Combiner cardinal d\'une réunion et complémentaire',
`Soit $E$ un ensemble fini à $${N}$ éléments, et $A$, $B$ deux parties de $E$ telles que $|A| = ${a}$, $|B| = ${b}$ et $|A \\cap B| = ${i}$. Combien le complémentaire de $A \\cup B$ dans $E$ contient-il d'éléments ?`,
C(r),
[C(u), C(N - i), C(N - a), C(N - b), C(r + 2 * i)].filter((s) => +s.slice(1, -1) >= 0),
'Calcule d\'abord $|A \\cup B|$, puis retranche ce cardinal de celui de $E$.',
`$|A \\cup B| = ${a} + ${b} - ${i}$ ; il reste à le soustraire à $${N}$.`,
`$|A \\cup B| = ${a} + ${b} - ${i} = ${u}$, donc le complémentaire contient $${N} - ${u} = ${r}$ éléments.`
), String(r), 'Saisir le nombre demandé (nombre entier).');
}
const n = this.randInt(6, 9);
const E = Array.from({ length: n }, (_, k) => k + 1);
const part = () => this.pickDistinct(E, this.randInt(3, n - 2)).sort((x, y) => x - y);
const A = part();
let B = part();
for (let guard = 0; guard < 30 && A.join() === B.join(); guard++) B = part();
const inter = (X, Y) => X.filter((x) => Y.includes(x));
const minus = (X, Y) => X.filter((x) => !Y.includes(x));
const union = (X, Y) => E.filter((x) => X.includes(x) || Y.includes(x));
const compl = (X) => minus(E, X);
const tex = (X) => (X.length ? `\\{${X.join(', ')}\\}` : '\\varnothing');
const S = (X) => `$${tex(X)}$`;
const setup = `Dans $E = \\{1, 2, \\dots, ${n}\\}$, on considère $A = ${tex(A)}$ et $B = ${tex(B)}$.`;
const UAB = union(A, B);
const IAB = inter(A, B);
const CA = compl(A);
const CB = compl(B);
if (fam === 'morgan') {
const isUnion = this.randInt(0, 1) === 0;
const target = isUnion ? '\\overline{A \\cup B}' : '\\overline{A \\cap B}';
const ans = compl(isUnion ? UAB : IAB);
const wrong = isUnion ? union(CA, CB) : inter(CA, CB);
return this.makeMcq(
'L1-LOG', 1, 'Lois de De Morgan sur un exemple',
'Appliquer les lois de De Morgan',
`${setup} On note $\\overline{X}$ le complémentaire de $X$ dans $E$. Déterminer $${target}$.`,
S(ans),
[wrong, UAB, IAB, CA, CB, E, []].map(S),
isUnion ? 'Applique la loi de De Morgan : $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$.' : 'Applique la loi de De Morgan : $\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}$.',
`On a $\\overline{A} = ${tex(CA)}$ ; détermine $\\overline{B}$ de la même façon.`,
`$\\overline{A} = ${tex(CA)}$ et $\\overline{B} = ${tex(CB)}$. Par la loi de De Morgan, $${target} = ${isUnion ? '\\overline{A} \\cap \\overline{B}' : '\\overline{A} \\cup \\overline{B}'} = ${tex(ans)}$.`
);
}
const op = this.randChoice([
{ t: 'A \\cup B', v: UAB, d: 'les éléments appartenant à $A$ ou à $B$' },
{ t: 'A \\cap B', v: IAB, d: 'les éléments appartenant à la fois à $A$ et à $B$' },
{ t: 'A \\setminus B', v: minus(A, B), d: 'les éléments de $A$ qui ne sont pas dans $B$' },
{ t: 'B \\setminus A', v: minus(B, A), d: 'les éléments de $B$ qui ne sont pas dans $A$' }
]);
return this.makeMcq(
'L1-LOG', 1, 'Opérations ensemblistes sur un ensemble fini',
'Calculer réunion, intersection et différence',
`${setup} Déterminer $${op.t}$.`,
S(op.v),
[[UAB, `C'est $A \\cup B$, les éléments qui sont dans $A$ ou dans $B$ : l'opération demandée, $${op.t}$, en garde moins.`], [IAB, `C'est $A \\cap B$, l'ensemble des éléments communs à $A$ et à $B$ : relire l'opération demandée, $${op.t}$.`], [minus(A, B), `C'est $A \\setminus B$, les éléments de $A$ qui ne sont pas dans $B$ : relire l'opération demandée, $${op.t}$.`], [minus(B, A), `C'est $B \\setminus A$, les éléments de $B$ qui ne sont pas dans $A$ : relire l'opération demandée, $${op.t}$.`], [CA, `C'est le complémentaire de $A$ dans $E$ : relire l'opération demandée, $${op.t}$, où $A$ et $B$ interviennent tous deux.`], [CB, `C'est le complémentaire de $B$ dans $E$ : relire l'opération demandée, $${op.t}$, où $A$ et $B$ interviennent tous deux.`], [E, `C'est $E$ tout entier : chacun de ses éléments vérifie-t-il la condition qui définit $${op.t}$ ?`]].map(([Z, m]) => [S(Z), m]),
`Reviens à la définition de $${op.t}$ avec les connecteurs « et », « ou », « non ».`,
`Passe en revue les éléments de $E$ : on cherche ${op.d}.`,
`Par définition, $${op.t}$ est formé par ${op.d}, donc $${op.t} = ${tex(op.v)}$.`
);
},
_L1LOG_denombre(tier) {
const V = (v) => `$${v}$`;
const fact = (k) => (k <= 1 ? 1 : k * fact(k - 1));
const arr = (n, p) => { let r = 1; for (let j = 0; j < p; j++) r *= n - j; return r; };
const comb = (n, p) => (p < 0 || p > n ? 0 : Math.round(arr(n, p) / fact(p)));
const prod = (n, p) => Array.from({ length: p }, (_, j) => n - j).join(' \\times ');
const done = (q, v) => this._L1x(q, String(v), 'Saisir le nombre demandé (nombre entier).');
if (tier === 2) {
const fam = this.randChoice(['apps', 'codes', 'inj', 'mots', 'parties_p', 'comite', 'parties']);
if (fam === 'apps' || fam === 'codes') {
const n = this.randInt(2, 6);
const p = this.randInt(2, 4);
const isApps = fam === 'apps';
const v = n ** p;
return done(this.makeMcq(
'L1-LOG', 2, isApps ? "Nombre d'applications entre ensembles finis" : 'Nombre de listes avec répétitions',
isApps ? 'Utiliser $|F^E| = |F|^{|E|}$' : 'Reconnaître une liste avec répétitions',
isApps
? `Soient $E$ et $F$ deux ensembles finis avec $|E| = ${p}$ et $|F| = ${n}$. Combien existe-t-il d'applications de $E$ dans $F$ ?`
: `On forme des codes de $${p}$ symboles, chacun choisi parmi $${n}$ symboles, les répétitions étant autorisées. Combien de codes peut-on former ?`,
V(v),
[V(p ** n), V(n * p), V(n + p), V(fact(n)), V(comb(n + p, p))],
isApps ? 'Pour définir une application, on choisit indépendamment l\'image de chaque élément de $E$.' : 'Chaque position du code est remplie indépendamment des autres.',
isApps ? `Chacun des $${p}$ éléments de $E$ a $${n}$ images possibles.` : `Chacune des $${p}$ positions admet $${n}$ choix.`,
`Par le principe multiplicatif, il y a $${n}^{${p}} = ${v}$ ${isApps ? 'applications' : 'codes'}.`
), v);
}
if (fam === 'inj' || fam === 'mots') {
const n = this.randInt(4, 8);
const p = this.randInt(2, Math.min(4, n));
const v = arr(n, p);
const isInj = fam === 'inj';
return done(this.makeMcq(
'L1-LOG', 2, isInj ? 'Nombre d\'injections entre ensembles finis' : 'Listes sans répétition (arrangements)',
isInj ? 'Dénombrer les injections de $E$ dans $F$' : 'Reconnaître un arrangement',
isInj
? `Soient $E$ et $F$ deux ensembles finis avec $|E| = ${p}$ et $|F| = ${n}$. Combien existe-t-il d'applications injectives de $E$ dans $F$ ?`
: `On forme des mots de $${p}$ lettres distinctes à partir d'un alphabet de $${n}$ lettres. Combien de mots peut-on former ?`,
V(v),
[V(n ** p), V(comb(n, p)), V(fact(n)), V(fact(p)), V(n * p)],
isInj ? 'Choisis successivement l\'image de chaque élément de $E$ : les images doivent être distinctes.' : 'L\'ordre des lettres compte et chaque lettre sert au plus une fois.',
`Le premier choix offre $${n}$ possibilités, le suivant $${n - 1}$, et ainsi de suite.`,
`Il y a $${prod(n, p)} = ${v}$ ${isInj ? 'injections' : 'mots'}.`
), v);
}
if (fam === 'parties') {
const n = this.randInt(3, 10);
const v = 2 ** n;
return done(this.makeMcq(
'L1-LOG', 2, "Nombre de parties d'un ensemble fini",
'Utiliser $|\\mathcal{P}(E)| = 2^{|E|}$',
`Combien un ensemble à $${n}$ éléments possède-t-il de parties (y compris l'ensemble vide et l'ensemble entier) ?`,
V(v),
[V(n * n), V(2 * n), V(fact(n)), V(2 ** (n - 1)), V(v - 1)],
'Pour former une partie, on décide pour chaque élément s\'il y appartient ou non.',
`Chacun des $${n}$ éléments offre $2$ possibilités.`,
`Il y a $2^{${n}} = ${v}$ parties.`
), v);
}
const n = this.randInt(5, 12);
const p = this.randInt(2, Math.min(4, n - 2));
const v = comb(n, p);
const isSet = fam === 'parties_p';
return done(this.makeMcq(
'L1-LOG', 2, isSet ? 'Nombre de parties à p éléments' : 'Choix d\'un comité (combinaisons)',
isSet ? 'Calculer un coefficient binomial' : 'Reconnaître une combinaison',
isSet
? `Combien un ensemble à $${n}$ éléments possède-t-il de parties à $${p}$ éléments ?`
: `Dans un groupe de $${n}$ personnes, on forme un comité de $${p}$ membres, sans fonction particulière. Combien de comités différents peut-on former ?`,
V(v),
[V(arr(n, p)), V(n ** p), V(comb(n, p - 1)), V(fact(p))],
isSet ? 'Les éléments d\'une partie ne sont pas ordonnés : on compte des combinaisons $\\binom{n}{p}$.' : 'Dans un comité sans fonction, l\'ordre des membres ne compte pas : on compte des combinaisons $\\binom{n}{p}$.',
`Il s'agit de $\\binom{${n}}{${p}} = \\dfrac{${prod(n, p)}}{${p}!}$.`,
`$\\binom{${n}}{${p}} = \\dfrac{${prod(n, p)}}{${p}!} = \\dfrac{${arr(n, p)}}{${fact(p)}} = ${v}$.`
), v);
}
const fam = this.randChoice(['contient', 'evite', 'deux', 'surj2', 'pair', 'binome']);
if (fam === 'contient' || fam === 'evite') {
const n = this.randInt(6, 12);
const p = this.randInt(3, 5);
const x = this.randInt(1, n);
const con = fam === 'contient';
const v = con ? comb(n - 1, p - 1) : comb(n - 1, p);
return done(this.makeMcq(
'L1-LOG', 4, con ? 'Parties contenant un élément donné' : 'Parties évitant un élément donné',
'Se ramener à un dénombrement de parties par bijection',
`Combien l'ensemble $\\{1, 2, \\dots, ${n}\\}$ possède-t-il de parties à $${p}$ éléments ${con ? 'contenant' : 'ne contenant pas'} l'élément $${x}$ ?`,
V(v),
[V(comb(n, p)), V(con ? comb(n - 1, p) : comb(n - 1, p - 1)), V(comb(n, p - 1)), V(p * v)],
con ? `Une telle partie est déterminée par ses éléments autres que $${x}$.` : `Une telle partie est une partie de l'ensemble privé de $${x}$.`,
con ? `Il reste $${p - 1}$ éléments à choisir parmi les $${n - 1}$ autres.` : `Il faut choisir $${p}$ éléments parmi les $${n - 1}$ éléments restants.`,
con
? `La partie est déterminée par ses $${p - 1}$ autres éléments, choisis parmi $${n - 1}$ : il y en a $\\binom{${n - 1}}{${p - 1}} = ${v}$.`
: `On choisit $${p}$ éléments parmi les $${n - 1}$ éléments autres que $${x}$ : il y en a $\\binom{${n - 1}}{${p}} = ${v}$.`
), v);
}
if (fam === 'deux') {
const n = this.randInt(7, 12);
const p = this.randInt(4, 5);
const v = comb(n - 2, p - 2);
return done(this.makeMcq(
'L1-LOG', 4, 'Parties contenant deux éléments donnés',
'Se ramener à un dénombrement de parties par bijection',
`Combien l'ensemble $\\{1, 2, \\dots, ${n}\\}$ possède-t-il de parties à $${p}$ éléments contenant à la fois $1$ et $2$ ?`,
V(v),
[V(comb(n, p)), V(comb(n - 2, p)), V(comb(n - 1, p - 1)), V(comb(n - 2, p - 1))],
'Une telle partie est déterminée par ses éléments autres que $1$ et $2$.',
`Il reste $${p - 2}$ éléments à choisir parmi les $${n - 2}$ autres.`,
`La partie est déterminée par ses $${p - 2}$ autres éléments, choisis parmi $${n - 2}$ : il y en a $\\binom{${n - 2}}{${p - 2}} = ${v}$.`
), v);
}
if (fam === 'surj2') {
const n = this.randInt(3, 10);
const v = 2 ** n - 2;
return done(this.makeMcq(
'L1-LOG', 4, 'Surjections sur un ensemble à deux éléments',
'Compter les applications non surjectives et les retirer',
`Soit $E$ un ensemble à $${n}$ éléments. Combien existe-t-il d'applications surjectives de $E$ dans $\\{0, 1\\}$ ?`,
V(v),
[V(2 ** n), V(2 ** n - 1), V(n * n), V(2 ** (n - 1)), V(2 * n)],
'Compte toutes les applications de $E$ dans $\\{0, 1\\}$, puis retire celles qui ne sont pas surjectives.',
'Une application non surjective vers $\\{0, 1\\}$ est constante.',
`Il y a $2^{${n}} = ${2 ** n}$ applications, dont $2$ constantes (les seules non surjectives). Il reste $${2 ** n} - 2 = ${v}$ surjections.`
), v);
}
if (fam === 'pair') {
const n = this.randInt(3, 10);
const v = 2 ** (n - 1);
return done(this.makeMcq(
'L1-LOG', 4, 'Parties de cardinal pair',
'Exploiter une bijection ou la formule du binôme',
`Combien un ensemble $E$ à $${n}$ éléments possède-t-il de parties de cardinal pair ?`,
V(v),
[V(2 ** n), V(2 ** n - 1), V(comb(n, Math.floor(n / 2))), V(2 * n), V(2 ** (n - 2))],
'Utilise la formule du binôme pour $(1 + 1)^n$ et $(1 - 1)^n$.',
'Les nombres de parties de cardinal pair et de cardinal impair ont une somme et une différence faciles à déterminer.',
`$\\sum_k \\binom{${n}}{k} = 2^{${n}}$ et $\\sum_k (-1)^k \\binom{${n}}{k} = (1 - 1)^{${n}} = 0$ : les parties de cardinal pair et impair sont aussi nombreuses, soit $2^{${n - 1}} = ${v}$ de chaque.`
), v);
}
const a = this.randInt(2, 3);
const n = this.randInt(3, 6);
const v = (1 + a) ** n;
return done(this.makeMcq(
'L1-LOG', 4, 'Somme binomiale',
'Reconnaître une formule du binôme de Newton',
`Calculer $\\displaystyle \\sum_{k=0}^{${n}} \\binom{${n}}{k} ${a}^k$.`,
V(v),
[V(a ** n), V((1 + a) ** (n - 1)), V(a ** (n + 1)), V(2 ** n * a)],
'Reconnais le développement de $(x + y)^n$ pour des valeurs bien choisies de $x$ et $y$.',
`La somme s'écrit $\\sum_k \\binom{${n}}{k} ${a}^k \\, 1^{${n}-k}$.`,
`Par la formule du binôme, la somme vaut $(${a} + 1)^{${n}} = ${1 + a}^{${n}} = ${v}$.`
), v);
},
_L1LOG_ordres(tier) {
const V = (v) => `$${v}$`;
const lcm = (a, b) => (a * b) / this.gcd(a, b);
const tex = (X) => `\\{${X.join(', ')}\\}`;
if (tier === 3) {
const fam = this.randChoice(['maj', 'pge', 'pge', 'isorder']);
if (fam === 'maj') {
let A; let L;
do {
A = this.pickDistinct([2, 3, 4, 5, 6, 8, 9, 10, 12], 3).sort((x, y) => x - y);
L = A.reduce(lcm, 1);
} while (L > 120);
const k = this.randInt(1, 2);
const ans = L * k;
const sum = A[0] + A[1] + A[2];
const bad = [sum, A[2], A[2] * 2, L + 1, L + 2, 2 * L + 1, 3 * L + 1, A[0] * A[1], A[1] * A[2]].filter((d) => d % L !== 0);
const q = this.makeMcq(
'L1-LOG', 3, 'Majorant pour la divisibilité',
'Traduire la notion de majorant dans un ordre partiel',
`On munit $\\mathbb{N}^{\\ast}$ de la relation d'ordre « divise ». Lequel des entiers suivants est un majorant de la partie $${tex(A)}$ ?`,
V(ans),
bad.map(V),
'Pour cet ordre, $M$ est un majorant de $A$ si tout élément de $A$ divise $M$.',
`Cherche un multiple commun de $${A[0]}$, $${A[1]}$ et $${A[2]}$.`,
`Un majorant est un multiple commun de $${A[0]}$, $${A[1]}$ et $${A[2]}$, c'est-à-dire un multiple de leur ppcm $${L}$. Parmi les propositions, seul $${ans}$ convient.`
);
q.keepMcq = true;
return q;
}
if (fam === 'pge') {
const N = this.randChoice([12, 18, 20, 24, 30, 36, 40, 48, 60]);
const divs = [];
for (let d = 2; d < N; d++) if (N % d === 0) divs.push(d);
const withN = this.randInt(0, 1) === 1;
const A = this.pickDistinct(divs, withN ? 3 : 4);
if (withN) A.push(N);
A.sort((x, y) => x - y);
const M = A[A.length - 1];
const isG = A.every((a) => M % a === 0);
const NONE = '$A$ n\'a pas de plus grand élément';
const PG = (a) => `Le plus grand élément est $${a}$`;
const q = this.makeMcq(
'L1-LOG', 3, 'Plus grand élément pour la divisibilité',
'Distinguer plus grand élément et plus grand entier',
`On munit $\\mathbb{N}^{\\ast}$ de la relation d'ordre « divise ». Quel est le plus grand élément de la partie $A = ${tex(A)}$ ?`,
isG ? PG(M) : NONE,
isG ? [...A.filter((a) => a !== M).map((a) => [PG(a), `Tous les éléments de $A$ devraient diviser $${a}$ : est-ce possible pour ceux qui sont plus grands que lui ?`]), [NONE, 'Un des éléments de $A$ est-il un multiple de tous les autres ? Tester le plus grand entier de $A$.']] : A.map((a) => [PG(a), a === M ? `C'est le plus grand entier de $A$ au sens usuel. Mais tous les éléments de $A$ divisent-ils $${a}$ ?` : `Tous les éléments de $A$ devraient diviser $${a}$ : est-ce possible pour ceux qui sont plus grands que lui ?`]),
'Pour cet ordre, le plus grand élément de $A$ est un élément de $A$ multiple de tous les autres.',
'Repère le plus grand entier de $A$ au sens usuel : c\'est le seul candidat possible. Tout élément de $A$ le divise-t-il ?',
isG
? `Tout élément de $A$ divise $${M}$ : le plus grand élément de $A$ pour la divisibilité est $${M}$.`
: `Un plus grand élément serait un multiple de tous les éléments de $A$, donc forcément $${M}$. Or $${A.find((a) => M % a !== 0)}$ ne divise pas $${M}$ : $A$ n'a pas de plus grand élément pour la divisibilité.`
);
q.keepMcq = true;
return q;
}
const mod = this.randInt(2, 7);
const good = this.randChoice([
{ t: '$x \\le y$ sur $\\mathbb{R}$', w: 'l\'ordre usuel sur $\\mathbb{R}$ est réflexif, antisymétrique et transitif' },
{ t: '$x \\mid y$ sur $\\mathbb{N}^{\\ast}$', w: 'la divisibilité sur $\\mathbb{N}^{\\ast}$ est réflexive, antisymétrique et transitive' },
{ t: '$A \\subset B$ sur $\\mathcal{P}(E)$', w: 'l\'inclusion est réflexive, antisymétrique et transitive' }
]);
const bads = this.pickDistinct([
{ t: '$x < y$ sur $\\mathbb{R}$', w: '$x < y$ n\'est pas réflexive' },
{ t: '$x \\mid y$ sur $\\mathbb{Z}$', w: 'la divisibilité sur $\\mathbb{Z}$ n\'est pas antisymétrique ($1 \\mid -1$ et $-1 \\mid 1$)' },
{ t: `$x \\equiv y \\pmod{${mod}}$ sur $\\mathbb{Z}$`, w: `la congruence modulo $${mod}$ n\'est pas antisymétrique (c\'est une relation d\'équivalence)` },
{ t: '$|x| \\le |y|$ sur $\\mathbb{R}$', w: '$|x| \\le |y|$ n\'est pas antisymétrique ($|1| \\le |-1|$ et $|-1| \\le |1|$)' },
{ t: '$x + y$ pair sur $\\mathbb{Z}$', w: 'la relation « $x + y$ pair » n\'est pas antisymétrique ($1$ et $3$ sont en relation dans les deux sens)' }
], 3);
const q = this.makeMcq(
'L1-LOG', 3, "Reconnaître une relation d'ordre",
'Vérifier réflexivité, antisymétrie et transitivité',
"Laquelle de ces relations est une relation d'ordre ?",
good.t,
bads.map((d) => d.t),
"Une relation d'ordre est réflexive, antisymétrique et transitive.",
'Pour éliminer une proposition, cherche un cas où $x \\mathcal{R} y$ et $y \\mathcal{R} x$ avec $x \\neq y$, ou un cas où $x \\mathcal{R} x$ est faux.',
`${good.w.charAt(0).toUpperCase()}${good.w.slice(1)} : c'est une relation d'ordre. En revanche, ${bads.map((d) => d.w).join(' ; ')}.`
);
q.keepMcq = true;
return q;
}
const fam = this.randChoice(['sup_div', 'sup_div', 'sup_incl']);
if (fam === 'sup_div') {
const isSup = this.randInt(0, 1) === 0;
const a = isSup ? this.randInt(2, 20) : this.randChoice([6, 8, 9, 10, 12, 14, 15, 16, 18, 20]);
const invalid = (u, w) => u === w || u % w === 0 || w % u === 0 || (!isSup && this.gcd(u, w) === 1);
let b = this.randInt(2, 20);
for (let guard = 0; guard < 200 && invalid(a, b); guard++) b = this.randInt(2, 20);
if (invalid(a, b)) b = a % 2 === 0 ? a + 2 : a + 6;
const g = this.gcd(a, b);
const L = lcm(a, b);
const v = isSup ? L : g;
return this._L1x(this.makeMcq(
'L1-LOG', 4, isSup ? 'Borne supérieure pour la divisibilité' : 'Borne inférieure pour la divisibilité',
'Déterminer une borne dans un ensemble ordonné',
`On munit $\\mathbb{N}^{\\ast}$ de la relation d'ordre « divise ». Déterminer la borne ${isSup ? 'supérieure' : 'inférieure'} de la partie $\\{${a}, ${b}\\}$.`,
V(v),
[V(isSup ? g : L), V(a * b), V(Math.max(a, b)), V(Math.min(a, b)), V(a + b)],
isSup ? 'Un majorant de cette partie est un multiple commun des deux entiers.' : 'Un minorant de cette partie est un diviseur commun des deux entiers.',
isSup ? 'La borne supérieure est le majorant qui divise tous les autres majorants.' : 'La borne inférieure est le minorant que tous les autres minorants divisent.',
isSup
? `Les majorants sont les multiples communs de $${a}$ et $${b}$, c'est-à-dire les multiples de leur ppcm, et le plus petit pour la divisibilité est $\\operatorname{ppcm}(${a}, ${b}) = ${L}$.`
: `Les minorants sont les diviseurs communs de $${a}$ et $${b}$, c'est-à-dire les diviseurs de leur pgcd, et le plus grand pour la divisibilité est $\\operatorname{pgcd}(${a}, ${b}) = ${g}$.`
), String(v), 'Saisir la valeur (nombre entier).');
}
const n = this.randInt(5, 8);
const E = Array.from({ length: n }, (_, k) => k + 1);
const part = () => this.pickDistinct(E, this.randInt(2, n - 2)).sort((x, y) => x - y);
let X = part();
let Y = part();
for (let guard = 0; guard < 50 && (X.every((x) => Y.includes(x)) || Y.every((y) => X.includes(y))); guard++) {
X = part();
Y = part();
}
if (X.every((x) => Y.includes(x)) || Y.every((y) => X.includes(y))) {
X = [1, 2];
Y = [2, 3];
}
const U = E.filter((x) => X.includes(x) || Y.includes(x));
const I = X.filter((x) => Y.includes(x));
const S = (Z) => `$${Z.length ? tex(Z) : '\\varnothing'}$`;
const isSup = this.randInt(0, 1) === 0;
const ans = isSup ? U : I;
return this.makeMcq(
'L1-LOG', 4, isSup ? "Borne supérieure pour l'inclusion" : "Borne inférieure pour l'inclusion",
"Identifier réunion et intersection comme bornes dans $(\\mathcal{P}(E), \\subset)$",
`Dans $E = \\{1, \\dots, ${n}\\}$, on munit $\\mathcal{P}(E)$ de l'inclusion. Soient $X = ${S(X).slice(1, -1)}$ et $Y = ${S(Y).slice(1, -1)}$. Déterminer la borne ${isSup ? 'supérieure' : 'inférieure'} de $\\{X, Y\\}$.`,
S(ans),
[isSup ? [I, 'C\'est $X \\cap Y$ : cette partie contient-elle tous les éléments de $X$ et tous ceux de $Y$ ?'] : [U, 'C\'est $X \\cup Y$ : cette partie est-elle contenue dans $X$ et dans $Y$ ?'], [X, isSup ? 'C\'est $X$, qui ne contient pas tous les éléments de $Y$ : ce n\'est donc pas un majorant de $\\{X, Y\\}$.' : 'C\'est $X$, qui n\'est pas contenu dans $Y$ : ce n\'est donc pas un minorant de $\\{X, Y\\}$.'], [Y, isSup ? 'C\'est $Y$, qui ne contient pas tous les éléments de $X$ : ce n\'est donc pas un majorant de $\\{X, Y\\}$.' : 'C\'est $Y$, qui n\'est pas contenu dans $X$ : ce n\'est donc pas un minorant de $\\{X, Y\\}$.'], [E, isSup ? '$E$ contient bien $X$ et $Y$, mais une partie plus petite convient aussi : la borne supérieure est le plus petit des majorants.' : '$E$ n\'est contenu ni dans $X$ ni dans $Y$ : ce n\'est donc pas un minorant de $\\{X, Y\\}$.'], [[], isSup ? 'L\'ensemble vide est contenu dans $X$ et dans $Y$ : c\'est un minorant, pas un majorant.' : 'L\'ensemble vide est bien un minorant, mais une partie plus grande convient aussi : la borne inférieure est le plus grand des minorants.']].map(([Z, m]) => [S(Z), m]),
isSup ? 'Un majorant de $\\{X, Y\\}$ est une partie contenant $X$ et $Y$.' : 'Un minorant de $\\{X, Y\\}$ est une partie contenue dans $X$ et dans $Y$.',
isSup ? 'Quelle est la plus petite partie contenant à la fois $X$ et $Y$ ?' : 'Quelle est la plus grande partie contenue à la fois dans $X$ et dans $Y$ ?',
isSup
? `Une partie majore $\\{X, Y\\}$ si et seulement si elle contient $X \\cup Y$ : la borne supérieure est $X \\cup Y = ${S(U).slice(1, -1)}$.`
: `Une partie minore $\\{X, Y\\}$ si et seulement si elle est contenue dans $X \\cap Y$ : la borne inférieure est $X \\cap Y = ${S(I).slice(1, -1)}$.`
);
},
_L1LOG_homog() {
let a; let b; let d;
do { a = this.randNonZero(-5, 5); b = this.randInt(-6, 6); d = this.randInt(-5, 5); } while (a * d - b === 0);
const f = `\\dfrac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[1, 'x'], [d, '']])}}`;
const inv = (al, be, de) => `$f^{-1}(y) = \\dfrac{${this.poly([[al, 'y'], [be, '']])}}{${this.poly([[1, 'y'], [de, '']])}}$`;
const dom = (v) => `\\mathbb{R} \\setminus \\{${v}\\}`;
return this._L1x(this.makeMcq(
'L1-LOG', 2, "Bijection réciproque d'une homographie",
'Démontrer la bijectivité en résolvant $y = f(x)$ et expliciter la réciproque',
`On admet que $f : ${dom(-d)} \\to ${dom(a)}$, $f(x) = ${f}$, est bijective. Déterminer sa bijection réciproque $f^{-1}$.`,
inv(-d, b, -a),
[[inv(d, -b, -a), 'Le dénominateur est juste, mais tout le numérateur a le signe opposé : reprendre le regroupement des termes en $x$ dans un seul membre.'], [inv(-d, b, a), `Contrôler le dénominateur : il doit s'annuler pour la valeur que $f$ n'atteint pas, $${a}$.`], [inv(a, b, d), 'C\'est $f$ elle-même, avec $y$ à la place de $x$ : il faut résoudre $y = f(x)$ pour exprimer $x$ en fonction de $y$.'], [inv(-d, -b, -a), 'Le dénominateur et le terme en $y$ sont justes : contrôler le signe du terme constant du numérateur.'], [inv(1, -b, -a), 'Contrôler le numérateur : développer $y$ fois le dénominateur de $f$, regrouper les termes en $x$ dans un membre, puis relire ce qui reste dans l\'autre.']],
`Pour $y \\neq ${a}$, résous l'équation $y = f(x)$ d'inconnue $x \\neq ${-d}$.`,
`Multiplie par $${this.poly([[1, 'x'], [d, '']])}$ puis regroupe les termes en $x$ : $x(y ${a < 0 ? '+' : '-'} ${Math.abs(a)}) = \\dots$`,
`Pour $y \\neq ${a}$ : $${d === 0 ? 'yx' : `y(${this.poly([[1, 'x'], [d, '']])})`} = ${this.poly([[a, 'x'], [b, '']])} \\iff x(${this.poly([[1, 'y'], [-a, '']])}) = ${this.poly([[-d, 'y'], [b, '']])} \\iff x = \\dfrac{${this.poly([[-d, 'y'], [b, '']])}}{${this.poly([[1, 'y'], [-a, '']])}}$. Cette solution est unique et différente de $${-d}$ (sinon on aurait $${a * d - b} = 0$) : tout $y$ de $${dom(a)}$ a exactement un antécédent, donc ${inv(-d, b, -a)}.`
), `(${-d};${b};${-a})`, 'Écrire $f^{-1}(y) = \\dfrac{\\alpha y + \\beta}{y + \\delta}$ et saisir (α ; β ; δ), par exemple (2;-1;3).');
},
_L1LOG_neg() {
const Q = { A: '\\forall', E: '\\exists' };
const neg = { '<': '\\ge', '\\le': '>', '>': '\\le', '\\ge': '<' };
const bad = { '<': '>', '\\le': '\\ge', '>': '<', '\\ge': '\\le' };
const dom = this.randChoice(['\\mathbb{R}', '\\mathbb{N}', '\\mathbb{Z}']);
const q1 = this.randChoice(['A', 'E']);
const q2 = this.randChoice(['A', 'E']);
const op = this.randChoice(['<', '\\le', '>', '\\ge']);
const a = this.randNonZero(-4, 4);
const b = this.randInt(-6, 6);
const lhs = this.randChoice([
this.poly([[1, 'x'], [a, 'y']]),
this.poly([[1, 'x^2'], [a, 'y']]),
`|${this.poly([[1, 'x'], [-1, 'y']])}|`,
this.poly([[a, 'xy']])
]);
const sw = (q) => (q === 'A' ? 'E' : 'A');
const S = (x1, x2, o, inv) => {
const vars = inv ? [['y', x2], ['x', x1]] : [['x', x1], ['y', x2]];
return `$${Q[vars[0][1]]} ${vars[0][0]} \\in ${dom}, ${Q[vars[1][1]]} ${vars[1][0]} \\in ${dom}, ${lhs} ${o} ${b}$`;
};
const stmt = S(q1, q2, op, false);
const ans = S(sw(q1), sw(q2), neg[op], false);
return this.makeMcq(
'L1-LOG', 1, "Négation d'une assertion quantifiée",
'Manipuler les quantificateurs universel et existentiel',
`Quelle est la négation logique exacte de l'assertion : « ${stmt} » ?`,
ans,
[[S(sw(q1), sw(q2), op, false), 'Les quantificateurs sont justes, mais la propriété finale n\'a pas été niée : l\'inégalité est la même que dans l\'énoncé.'], [S(q1, q2, neg[op], false), 'L\'inégalité est bien niée, mais les quantificateurs sont ceux de l\'énoncé : la négation agit aussi sur eux.'], [S(sw(q1), sw(q2), bad[op], false), 'Les quantificateurs sont justes. Pour l\'inégalité, examiner le cas d\'égalité : il doit figurer dans l\'énoncé ou dans sa négation, jamais dans les deux.'], ...(q1 !== q2 ? [[S(sw(q2), sw(q1), neg[op], true), 'L\'inégalité est bien niée, mais l\'ordre des variables a changé : chaque variable doit garder sa place, seul son quantificateur change.']] : [[S(q1, sw(q2), neg[op], false), 'L\'inégalité et le second quantificateur sont justes, mais le premier quantificateur est resté celui de l\'énoncé.']])],
'La négation échange $\\forall$ et $\\exists$, sans changer l\'ordre des variables, puis nie la propriété finale.',
`La négation de « $A ${op} B$ » est « $A ${neg[op]} B$ ».`,
`On échange chaque quantificateur (dans le même ordre) et on nie l'inégalité : la négation est ${ans}. Attention : la négation d'une inégalité ${op === '<' || op === '>' ? 'stricte est une inégalité large' : 'large est une inégalité stricte'}.`
);
},
_L1LOG_equiv() {
const fam = this.randChoice(['mod_set', 'squares', 'sum', 'rep']);
if (fam === 'mod_set') {
const n = this.randInt(2, 6);
const N = this.randInt(n + 3, 25);
const k = this.randInt(1, n);
const size = Math.floor((N - k) / n) + 1;
const C = (v) => `$${v}$ élément${v > 1 ? 's' : ''}`;
return this.makeMcq(
'L1-LOG', 3, "Classe d'équivalence modulo n sur un ensemble fini",
'Décrire une classe d\'équivalence et la dénombrer',
`Sur $E = \\{1, 2, \\dots, ${N}\\}$, on définit la relation d'équivalence $x \\mathcal{R} y \\iff x \\equiv y \\pmod{${n}}$. Combien d'éléments contient la classe de $${k}$ ?`,
C(size),
[size + 1, size - 1, n, Math.ceil(N / n), size + 2, size + 3, size + 4]
.filter((v, i, a) => v >= 1 && v !== size && a.indexOf(v) === i).slice(0, 4).map(C),
`La classe de $${k}$ est $\\{${k}, ${k + n}, ${k + 2 * n}, \\dots\\} \\cap E$.`,
`Compte les entiers de la forme $${k} + ${n}j \\le ${N}$ avec $j \\ge 0$.`,
`Les éléments de la classe de $${k}$ sont les $${k} + ${n}j$ avec $0 \\le j \\le ${Math.floor((N - k) / n)}$ (car $${k} + ${n} \\times ${Math.floor((N - k) / n)} = ${k + n * Math.floor((N - k) / n)} \\le ${N}$). Il y en a donc $${size}$.`
);
}
if (fam === 'squares') {
const m = this.randInt(2, 9);
const C = (v) => `$${v}$ classes`;
return this.makeMcq(
'L1-LOG', 3, "Nombre de classes d'une relation d'équivalence",
'Identifier les classes de la relation $f(x) = f(y)$',
`Sur $E = \\{-${m}, \\dots, ${m}\\}$ (entiers), on définit $x \\mathcal{R} y \\iff x^2 = y^2$. Combien y a-t-il de classes d'équivalence ?`,
C(m + 1),
[C(2 * m + 1), C(m), C(2 * m), C(m + 2)],
'La classe de $x$ est $\\{x, -x\\}$.',
'Le cas $x = 0$ est particulier : sa classe est un singleton.',
`Les classes sont $\\{0\\}$ et les $${m}$ paires $\\{-k, k\\}$ pour $1 \\le k \\le ${m}$, soit $${m + 1}$ classes (autant que de valeurs prises par $x \\mapsto x^2$).`
);
}
if (fam === 'sum') {
const a = this.randInt(-5, 5);
const b = this.randInt(-5, 5);
const s = a + b;
let t;
do { t = this.randNonZero(-4, 4); } while (b - t === 0 || a + t === 0);
const P = (x, y) => `$(${x}, ${y})$`;
return this.makeMcq(
'L1-LOG', 3, "Classe d'équivalence dans le plan",
'Utiliser la caractérisation $f(x) = f(y)$ d\'une relation d\'équivalence',
`Sur $\\mathbb{R}^2$, on pose $(x, y) \\mathcal{R} (x', y') \\iff x + y = x' + y'$. Lequel de ces points appartient à la classe de $(${a}, ${b})$ ?`,
P(a + t, b - t),
[[P(a + t, b + t), `Les deux coordonnées ont varié du même nombre, dans le même sens : la somme $x + y$ reste-t-elle la même ?`], [P(b + 1, a + 1), `Échanger les coordonnées ne change pas leur somme, mais ici $1$ a aussi été ajouté à chacune d'elles.`], [P(a - t, b - t), `Les deux coordonnées ont varié du même nombre, dans le même sens : la somme $x + y$ reste-t-elle la même ?`], [P(-a, -b === b ? b + 1 : -b), `La somme des coordonnées de ce point vaut $${-a + (-b === b ? b + 1 : -b)}$ : est-ce celle des coordonnées de $(${a}, ${b})$ ?`]].filter(([x]) => { const m = x.match(/-?\d+/g).map(Number); return m[0] + m[1] !== s; }),
`La classe de $(${a}, ${b})$ est la droite d'équation $x + y = ${s}$.`,
'Calcule $x + y$ pour chaque proposition.',
`$${a + t} ${b - t < 0 ? '-' : '+'} ${Math.abs(b - t)} = ${s}$, la même somme que pour $(${a}, ${b})$ : ce point est dans la classe, qui est la droite $x + y = ${s}$.`
);
}
const n = this.randInt(3, 9);
const a = this.randInt(-20, 20);
const k = this.randNonZero(-4, 4);
const good = a + k * n;
const I = (v) => `$${v}$`;
return this.makeMcq(
'L1-LOG', 3, 'Représentants d\'une classe de congruence',
'Reconnaître les éléments d\'une même classe modulo $n$',
`Dans $\\mathbb{Z}$, on considère $x \\mathcal{R} y \\iff ${n} \\mid (x - y)$. Lequel de ces entiers est dans la classe de $${a}$ ?`,
I(good),
[good + 1, good - 1, a + k * (n + 1), -a === a ? a + 2 : -a].map((v) => [I(v), v - a === good ? `Calculer la différence entre ce nombre et $${a}$ : est-ce un multiple de $${n}$ ?` : `La différence entre ce nombre et $${a}$ est $${v - a}$ : est-ce un multiple de $${n}$ ?`]).filter(([x]) => ((+x.slice(1, -1) - a) % n + n) % n !== 0).concat(Math.abs(k) === 1 && 2 * a % n === 0 ? [[I(good + 2), a === 2 ? `Calculer la différence entre ce nombre et $${a}$ : est-ce un multiple de $${n}$ ?` : `La différence entre ce nombre et $${a}$ est $${good + 2 - a}$ : est-ce un multiple de $${n}$ ?`]] : []),
'Deux entiers sont équivalents si leur différence est un multiple de ' + n + '.',
`Calcule $x - (${a})$ pour chaque proposition.`,
`$${a === 0 ? '' : `${good} - ${this.paren(a)} = `}${k * n} = ${k} \\times ${n}$ est divisible par $${n}$ : $${good}$ est dans la classe de $${a}$.`
);
},
_L1LOG_images() {
const fam = this.randChoice(['direct', 'direct', 'recip', 'recip2']);
const I = (s) => `$${s}$`;
if (fam === 'direct') {
let a = this.randInt(-6, 5);
let b = a + this.randInt(1, 6);
let ans;
if (a >= 0) ans = `[${a * a} ; ${b * b}]`;
else if (b <= 0) ans = `[${b * b} ; ${a * a}]`;
else ans = `[0 ; ${Math.max(a * a, b * b)}]`;
const d = [`[${a * a} ; ${b * b}]`, `[${Math.min(a * a, b * b)} ; ${Math.max(a * a, b * b)}]`, `[0 ; ${a * a + b * b}]`, `[${a} ; ${b * b}]`, `[-${Math.max(a * a, b * b)} ; ${Math.max(a * a, b * b)}]`];
return this.makeMcq(
'L1-LOG', 4, 'Image directe d\'un intervalle',
'Déterminer $f(A)$ à l\'aide des variations de $f$',
`Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2$. Déterminer l'image directe $f([${a} ; ${b}])$.`,
I(ans), d.map(I),
'$f(A) = \\{f(x) \\mid x \\in A\\}$ : étudie les variations de $f$ sur $A$.',
a < 0 && b > 0 ? 'L\'intervalle contient $0$, où $f$ atteint son minimum.' : 'Sur cet intervalle, $f$ est strictement monotone.',
`$f$ est continue ; ${a < 0 && b > 0 ? `comme $0 \\in [${a} ; ${b}]$, le minimum de $f$ y vaut $0$ et le maximum vaut $\\max(${a * a}, ${b * b})$` : `$f$ est monotone sur $[${a} ; ${b}]$, donc l'image est l'intervalle d'extrémités $f(${a}) = ${a * a}$ et $f(${b}) = ${b * b}$`}. D'où $f([${a} ; ${b}]) = ${ans}$.`
);
}
if (fam === 'recip') {
const p = this.randInt(1, 4);
const q = p + this.randInt(1, 4);
const ans = `[-${q} ; -${p}] \\cup [${p} ; ${q}]`;
return this.makeMcq(
'L1-LOG', 4, 'Image réciproque d\'un intervalle',
'Résoudre $f(x) \\in B$ pour déterminer $f^{-1}(B)$',
`Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2$. Déterminer $f^{-1}([${p * p} ; ${q * q}])$.`,
I(ans),
[I(`[${p} ; ${q}]`), I(`[-${q} ; ${q}]`), I(`[${p * p * p * p} ; ${q ** 4}]`), I(`[-${q} ; -${p}]`)],
'$f^{-1}(B) = \\{x \\in \\mathbb{R} \\mid f(x) \\in B\\}$.',
`Résous $${p * p} \\le x^2 \\le ${q * q}$.`,
`$${p * p} \\le x^2 \\le ${q * q} \\iff ${p} \\le |x| \\le ${q}$, donc $f^{-1}([${p * p} ; ${q * q}]) = ${ans}$.`
);
}
const c = this.randInt(1, 6);
const d = this.randInt(1, 9);
const ans = `[-${c} ; ${c}]`;
return this.makeMcq(
'L1-LOG', 4, 'Image réciproque et valeurs négatives',
'Déterminer une image réciproque contenant des valeurs non atteintes',
`Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2$. Déterminer $f^{-1}([-${d} ; ${c * c}])$.`,
I(ans),
[[I(`[-${d} ; ${c}]`), `La borne $-${d}$ a été recopiée : elle concerne les valeurs de $x^2$, alors que l'on cherche les valeurs de $x$.`], [I(`[0 ; ${c}]`), 'Seuls les antécédents positifs ou nuls sont donnés : un nombre et son opposé ont le même carré.'], [I(`[-${c * c} ; ${c * c}]`), `Contrôle : si $x = ${c * c}$, alors $x^2 = ${c ** 4}$. Il faut revenir de $x^2$ à $x$ par une racine carrée.`], ['$\\emptyset$', `Les valeurs négatives n'ont pas d'antécédent, mais $0$ appartient à l'intervalle : a-t-il un antécédent ?`], ...(c === 1 && d === 1 ? [[I('[0 ; +\\infty['), 'C\'est l\'ensemble des valeurs prises par $f$ : on cherche ici des valeurs de $x$.']] : [])],
'Les valeurs négatives de $[-' + d + ' ; ' + c * c + ']$ n\'ont aucun antécédent.',
`Résous $-${d} \\le x^2 \\le ${c * c}$.`,
`$x^2 \\ge 0 > -${d}$ est toujours vrai, donc la condition se réduit à $x^2 \\le ${c * c} \\iff |x| \\le ${c}$ : $f^{-1}([-${d} ; ${c * c}]) = ${ans}$.`
);
},
_cp_fact(n) {
let r = 1;
for (let k = 2; k <= n; k++) r *= k;
return r;
},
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
},
_L1LOG_psa(tier) {
return { 1: { p: 0.6, f: [this._PSA_logTable, this._PSA_logRang] }, 3: { p: 0.3, f: [this._PSA_logEquiv, this._PSA_logMajorants] } }[tier] || null;
},
_PSA_logTable() {
const T = [
['(p \\wedge q) \\vee r', (p, q, r) => (p && q) || r],
['(p \\Rightarrow q) \\wedge r', (p, q, r) => (!p || q) && r],
['p \\Rightarrow (q \\vee r)', (p, q, r) => !p || q || r],
['(p \\vee q) \\Rightarrow r', (p, q, r) => !(p || q) || r],
['\\neg p \\wedge (q \\vee r)', (p, q, r) => !p && (q || r)],
['(p \\Leftrightarrow q) \\vee r', (p, q, r) => (p === q) || r],
['(p \\wedge \\neg q) \\Rightarrow r', (p, q, r) => !(p && !q) || r],
['\\neg (p \\vee q) \\vee r', (p, q, r) => !(p || q) || r],
['(p \\Rightarrow q) \\Rightarrow r', (p, q, r) => !(!p || q) || r],
['(p \\wedge q) \\Leftrightarrow r', (p, q, r) => (p && q) === r],
['p \\vee (q \\Rightarrow \\neg r)', (p, q, r) => p || !q || !r],
['(p \\vee q) \\wedge (\\neg p \\vee r)', (p, q, r) => (p || q) && (!p || r)],
['(p \\Leftrightarrow q) \\wedge \\neg r', (p, q, r) => (p === q) && !r],
['(p \\Rightarrow r) \\wedge (q \\Rightarrow r)', (p, q, r) => (!p || r) && (!q || r)]
];
const [tex, f] = this.randChoice(T);
const vr = Math.random() < 0.5, mot = vr ? 'vraie' : 'fausse';
let n = 0, n0 = 0;
for (const p of [false, true]) for (const q of [false, true]) for (const r of [false, true]) if (Boolean(f(p, q, r)) === vr) { n++; if (!p) n0++; }
const pl = (k) => `$${k}$ valuation${k > 1 ? 's' : ''}`;
return this.makeExact('L1-LOG', 1, 'Table de vérité : nombre de valuations', 'Dresser une table de vérité',
`On considère la proposition $P = ${tex}$, où $p$, $q$ et $r$ sont trois propositions.\n**Pour combien des $8$ valuations possibles de $(p, q, r)$ la proposition $P$ est-elle ${mot} ?**`,
String(n),
'Dresse la table de vérité : il y a $2^3 = 8$ valuations de $(p, q, r)$ ; calcule les sous-formules colonne par colonne.',
`Traite d'abord les $4$ valuations où $p$ est faux : $P$ est ${mot} pour $${n0}$ d'entre elles. Il reste à examiner les $4$ valuations où $p$ est vrai.`,
`En parcourant les $8$ lignes de la table de vérité, $P$ est ${mot} pour ${pl(n0)} avec $p$ faux et ${pl(n - n0)} avec $p$ vrai, soit ${pl(n)} au total.`,
{ instruction: 'Saisir un nombre entier entre 0 et 8.' });
},
_PSA_logRang() {
const fmt = (v) => { const s = v.toString(); return s.length <= 4 ? s : s.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); };
const fact = (n) => { let r = 1n; for (let i = 2n; i <= BigInt(n); i++) r *= i; return r; };
const P = (a, n) => BigInt(a) ** BigInt(n);
const V = [];
for (let c = 3; c <= 12; c++) V.push([`2^n > ${c}n`, (n) => P(2, n), (n) => BigInt(c * n), (m) => `2^{${m}}`, (m) => `${c} \\times ${m}`]);
for (const k of [2, 3]) V.push([`2^n > n^${k}`, (n) => P(2, n), (n) => P(n, k), (m) => `2^{${m}}`, (m) => `${m}^${k}`]);
for (const k of [3, 4, 5]) V.push([`3^n > n^${k}`, (n) => P(3, n), (n) => P(n, k), (m) => `3^{${m}}`, (m) => `${m}^${k}`]);
for (const a of [2, 3, 4, 5]) V.push([`n! > ${a}^n`, (n) => fact(n), (n) => P(a, n), (m) => `${m}!`, (m) => `${a}^{${m}}`]);
const [tex, L, Rr, lt, rt] = this.randChoice(V);
let last = 0;
for (let n = 1; n <= 200; n++) if (!(L(n) > Rr(n))) last = n;
const N = last + 1, m = Math.max(1, Math.floor(N / 2));
const cmp = (n) => (L(n) > Rr(n) ? '>' : (L(n) === Rr(n) ? '=' : '<'));
return this.makeExact('L1-LOG', 1, 'Rang à partir duquel une assertion est vraie', 'Quantifier une assertion dépendant d\'un entier',
`On considère, pour $n \\in \\mathbb{N}^*$, l'assertion $P(n)$ : « $${tex}$ ».\n**Déterminer le plus petit entier $N \\geq 1$ tel que $P(n)$ soit vraie pour tout entier $n \\geq N$.**`,
String(N),
'Calcule les deux membres pour les premières valeurs de $n$ : $N$ est le rang qui suit la dernière valeur où $P(n)$ est fausse. Une récurrence montre ensuite que $P(n)$ reste vraie.',
`Par exemple, pour $n = ${m}$ : $${lt(m)} = ${fmt(L(m))}$ et $${rt(m)} = ${fmt(Rr(m))}$. Continue le calcul pour les valeurs suivantes de $n$.`,
`Pour $n = ${N - 1}$ : $${lt(N - 1)} = ${fmt(L(N - 1))}$ et $${rt(N - 1)} = ${fmt(Rr(N - 1))}$, donc $P(${N - 1})$ est fausse. Pour $n = ${N}$ : $${lt(N)} = ${fmt(L(N))} ${cmp(N)} ${fmt(Rr(N))} = ${rt(N)}$, donc $P(${N})$ est vraie, et une récurrence montre que $P(n)$ est vraie pour tout $n \\geq ${N}$ (le membre de gauche est multiplié par davantage que celui de droite d'un rang au suivant). Donc $N = ${N}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_PSA_logEquiv() {
const k = this.randInt(2, 5), N = this.randInt(8, 30);
const q = Math.floor(N / k), r = N % k;
const n = r * (q + 1) * (q + 1) + (k - r) * q * q;
const cl = r === 0 ? `Les $${k}$ classes ont toutes $${q}$ éléments.` : `Il y a $${r}$ classe${r > 1 ? 's' : ''} à $${q + 1}$ éléments et $${k - r}$ classe${k - r > 1 ? 's' : ''} à $${q}$ éléments.`;
const sum = r === 0 ? `${k} \\times ${q}^2` : `${r} \\times ${q + 1}^2 + ${k - r} \\times ${q}^2`;
return this.makeExact('L1-LOG', 3, 'Nombre de couples d\'une relation d\'équivalence', 'Dénombrer une relation d\'équivalence par ses classes',
`Sur $E = \\{1, 2, \\dots, ${N}\\}$, on considère la relation d'équivalence $\\mathcal{R}$ définie par : $x \\,\\mathcal{R}\\, y$ si et seulement si $x \\equiv y \\pmod{${k}}$.\n**Combien de couples $(x, y) \\in E^2$ vérifient $x \\,\\mathcal{R}\\, y$ ?**`,
String(n),
'Le graphe d\'une relation d\'équivalence est la réunion des produits $C \\times C$ de ses classes : une classe à $c$ éléments fournit $c^2$ couples.',
`Les classes sont les ensembles de nombres de même reste modulo $${k}$. ${cl}`,
`${cl} Le nombre de couples est donc $${sum} = ${n}$.`,
{ instruction: 'Saisir un nombre entier.' });
},
_PSA_logMajorants() {
let a, b;
do { a = this.randInt(2, 15); b = this.randInt(2, 15); } while (a === b || a % b === 0 || b % a === 0);
const L = this.lcm(a, b);
const N = this.randInt(Math.max(50, 2 * L), Math.max(200, 4 * L));
const n = Math.floor(N / L);
return this.makeExact('L1-LOG', 3, 'Nombre de majorants pour la divisibilité', 'Majorants pour une relation d\'ordre',
`On ordonne $E = \\{1, 2, \\dots, ${N}\\}$ par la divisibilité : $x \\preceq y$ si et seulement si $x$ divise $y$.\n**Combien d'éléments de $E$ sont des majorants de la partie $\\{${a}, ${b}\\}$ ?**`,
String(n),
`Pour la divisibilité, un majorant de $\\{${a}, ${b}\\}$ est un multiple commun de $${a}$ et de $${b}$, c'est-à-dire un multiple de leur PPCM.`,
`Le PPCM de $${a}$ et $${b}$ vaut $${L}$ ; il reste à compter ses multiples dans $E$.`,
`Les majorants sont les multiples de $\\operatorname{ppcm}(${a}, ${b}) = ${L}$ compris entre $1$ et $${N}$. Comme $${N} = ${L} \\times ${n}${N === L * n ? '' : ` + ${N - L * n}`}$, il y en a $${n}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
});
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_TA1(tier) {
const xq = this._lyX('TA1', tier, 2); if (xq) return xq;
const T = 'TA1';
const cf = (A, b, e, L) => {
const head = A === 1 ? `${b}^{${e}}` : A === -1 ? `-${b}^{${e}}` : `${A} \\times ${b}^{${e}}`;
return L === 0 ? head : `${head} ${this.formatSign(L)}`;
};
if (tier === 1) {
if (Math.random() < 0.5) {
const u0 = this.randInt(-3, 5);
const b = this.randInt(2, 4);
const c = this.randNonZero(-5, 5);
const k = this.randChoice([2, 3]);
const u = [u0];
for (let i = 0; i < 4; i++) u.push(b * u[i] + c);
const steps = [];
for (let i = 1; i <= k; i++) steps.push(`$u_${i} = ${b} \\times ${this.paren(u[i - 1])} ${this.formatSign(c)} = ${u[i]}$`);
return this.makeMcq(T, 1, "Premiers termes d'une suite définie par récurrence",
'Calculer des termes successifs avant de conjecturer une propriété',
`Soit la suite $(u_n)$ définie par $u_0 = ${u0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = ${this.poly([[b, 'u_n'], [c, '']])}$. Avant de démontrer une propriété par récurrence, on calcule les premiers termes. Que vaut $u_${k}$ ?`,
`$u_${k} = ${u[k]}$`,
[`$u_${k} = ${u[k - 1]}$`, `$u_${k} = ${u[k + 1]}$`, `$u_${k} = ${u[k] + c}$`, `$u_${k} = ${b ** k * u0}$`, `$u_${k} = ${u[k] - b}$`],
'Applique la relation de récurrence en partant de $u_0$, un rang après l\'autre.',
`Commence par $u_1 = ${b} \\times ${this.paren(u0)} ${this.formatSign(c)}$.`,
`On calcule de proche en proche : ${steps.join(', ')}.`
);
}
const p = this.randInt(2, 5);
const q = this.randInt(-3, 3);
const m = this.randInt(4, 9);
const S = p * m * (m + 1) / 2 + q * m;
const term = this.poly([[p, 'k'], [q, '']]);
return this.makeMcq(T, 1, "Contrôle numérique d'une formule de somme",
'Calculer une somme pour initialiser ou contrôler une formule démontrée par récurrence',
`Pour tout entier $n \\ge 1$, on pose $S_n = \\sum_{k=1}^{n} (${term})$. Que vaut $S_{${m}}$ ?`,
`$S_{${m}} = ${S}$`,
[`$S_{${m}} = ${S - (p * m + q)}$`, `$S_{${m}} = ${S + p * (m + 1) + q}$`, `$S_{${m}} = ${p * m * m + q * m}$`, `$S_{${m}} = ${p * m * (m + 1) + q * m}$`],
`Utilise $\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}$ et la linéarité de la somme.`,
`$S_n = ${p} \\times \\frac{n(n+1)}{2}${q ? ` ${Math.abs(q) === 1 ? (q > 0 ? '+' : '-') : `${this.formatSign(q)} \\times`} n` : ''}$.`,
(q ? `$S_{${m}} = ${p} \\times \\frac{${m} \\times ${m + 1}}{2} ${Math.abs(q) === 1 ? (q > 0 ? '+' : '-') : `${this.formatSign(q)} \\times`} ${m} = ${p * m * (m + 1) / 2} ${this.formatSign(q * m)} = ${S}$.`
: `$S_{${m}} = ${p} \\times \\frac{${m} \\times ${m + 1}}{2} = ${S}$.`)
);
}
if (tier === 2) {
if (Math.random() < 0.55) {
const b = this.randInt(2, 5);
const L = this.randInt(-4, 4);
const A = this.randNonZero(-3, 4);
const c = L * (1 - b);
const u0 = A + L;
const rec = this.poly([[b, 'u_n'], [c, '']]);
const ans = cf(A, b, 'n', L);
const ds = [cf(A, b, 'n+1', L), cf(A, b + 1, 'n', L), cf(A + 1, b, 'n', L)];
if (L !== 0) ds.push(cf(A, b, 'n', -L));
if (c !== L) ds.push(cf(A, b, 'n', c));
if (u0 !== A && u0 !== 0) ds.push(cf(u0, b, 'n', L));
const hk = L === 0
? `u_{k+1} = ${b} \\times (${cf(A, b, 'k', 0)}) = ${cf(A, b, 'k+1', 0)}`
: `u_{k+1} = ${b}(${cf(A, b, 'k', L)}) ${this.formatSign(c)} = ${cf(A, b, 'k+1', b * L)} ${this.formatSign(c)} = ${cf(A, b, 'k+1', L)}`;
return this._Tx(this.makeMcq(T, 2, "Conjecturer puis démontrer une formule explicite",
'Vérifier une formule explicite au rang initial et sa transmission (hérédité)',
`Soit $(u_n)$ définie par $u_0 = ${u0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = ${rec}$. Quelle formule explicite peut-on démontrer par récurrence ?`,
`$u_n = ${ans}$`,
ds.map((d) => `$u_n = ${d}$`),
'Une formule correcte doit déjà donner la bonne valeur de $u_0$ (initialisation).',
'Pour l\'hérédité, suppose la formule vraie au rang $k$ et calcule $u_{k+1}$ avec la relation de récurrence.',
`Initialisation : $${cf(A, b, '0', L)} = ${u0} = u_0$. Hérédité : si $u_k = ${cf(A, b, 'k', L)}$, alors $${hk}$. Par récurrence, $u_n = ${ans}$ pour tout $n$.`
), [A, b, L], 'La formule s\'écrit $u_n = \\alpha \\times \\beta^{n} + \\gamma$ : saisir (α ; β ; γ).');
}
const forme = Math.random();
if (forme < 0.35) {
const t = this.randChoice([2, 4, 5, 10, 15, 20, 25, 30, 40, 50, 60, 80]);
const td = this.dec(t / 100); const Bd = this.dec(1 + t / 100); const p = this.dec(t * (100 + t) / 10000);
const res = this.poly([[p, 'k'], [Bd, '']]);
return this._Tx(this.makeMcq(T, 2, "Hérédité de l'inégalité de Bernoulli",
"Rédiger l'étape d'hérédité d'une inégalité",
`On démontre par récurrence que, pour tout $n \\in \\mathbb{N}$, $${Bd}^{n} \\ge 1 + ${td}n$. Pour l'hérédité, on suppose $${Bd}^{k} \\ge 1 + ${td}k$ pour un entier $k$ fixé, puis on multiplie les deux membres par $${Bd} > 0$. Quelle minoration de $${Bd}^{k+1}$ obtient-on en développant le membre de droite ?`,
`$${Bd}^{k+1} \\ge ${res}$`,
[this.poly([[td, 'k'], [Bd, '']]), this.poly([[p, 'k'], [1, '']]), this.poly([[Bd, 'k'], [td, '']]), this.poly([[p, 'k'], [td, '']])].map((d) => `$${Bd}^{k+1} \\ge ${d}$`),
'Multiplier une inégalité par un réel strictement positif conserve son sens.',
`Développe $${Bd}(1 + ${td}k)$.`,
`$${Bd}^{k+1} = ${Bd} \\times ${Bd}^{k} \\ge ${Bd}(1 + ${td}k) = ${res}$. Comme $${p}k \\ge ${td}k$ et $${Bd} = 1 + ${td}$, ce minorant est supérieur ou égal à $1 + ${td}(k+1)$ : la propriété est vraie au rang $k+1$.`
), [this.decText(t * (100 + t) / 10000), this.decText(1 + t / 100)], 'Le minorant obtenu s\'écrit $\\alpha k + \\beta$ : saisir (α ; β).');
}
const a = this.randInt(2, 12);
const B = a + 1;
if (forme < 0.65 && a > 2) {
return this._Tx(this.makeMcq(T, 2, "Hérédité de l'inégalité de Bernoulli",
"Rédiger l'étape d'hérédité d'une inégalité",
`On démontre par récurrence que, pour tout $n \\in \\mathbb{N}$, $${B}^{n} \\ge 1 + ${a}n$. Dans l'hérédité, on a déjà obtenu $${B}^{k+1} \\ge ${B}(1 + ${a}k)$. Pour conclure, on compare ce minorant à celui que l'on veut. Que vaut la différence $${B}(1 + ${a}k) - (1 + ${a}(k+1))$ ?`,
`$${a * a}k$`,
[`$${a * B}k$`, `$${a * a}k + ${a}$`, `$${a * a}k + ${2 * a}$`, `$${a * B}k + ${B}$`],
'Développe les deux expressions séparément avant de les soustraire.',
`$${B}(1 + ${a}k) = ${a * B}k + ${B}$. Développe de même $1 + ${a}(k+1)$.`,
`$${B}(1 + ${a}k) = ${a * B}k + ${B}$ et $1 + ${a}(k+1) = ${a}k + ${B}$. La différence vaut $${a * B}k - ${a}k = ${a * a}k$. Elle est positive ou nulle, donc $${B}^{k+1} \\ge 1 + ${a}(k+1)$ : la propriété est vraie au rang $k+1$.`
), a * a, 'Cette différence s\'écrit $\\alpha k$ : saisir α.');
}
const ans = this.poly([[a * B, 'k'], [B, '']]);
return this._Tx(this.makeMcq(T, 2, "Hérédité de l'inégalité de Bernoulli",
"Rédiger l'étape d'hérédité d'une inégalité",
`On démontre par récurrence que, pour tout $n \\in \\mathbb{N}$, $${B}^{n} \\ge 1 + ${a}n$. Pour l'hérédité, on suppose $${B}^{k} \\ge 1 + ${a}k$ pour un entier $k$ fixé, puis on multiplie les deux membres par $${B} > 0$. Quelle minoration de $${B}^{k+1}$ obtient-on en développant le membre de droite ?`,
`$${B}^{k+1} \\ge ${ans}$`,
[this.poly([[a, 'k'], [B, '']]), this.poly([[a * B, 'k'], [1, '']]), this.poly([[B, 'k'], [a, '']]), this.poly([[a * B, 'k'], [a, '']])].map((d) => `$${B}^{k+1} \\ge ${d}$`),
'Multiplier une inégalité par un réel strictement positif conserve son sens.',
`Développe $${B}(1 + ${a}k)$.`,
`$${B}^{k+1} = ${B} \\times ${B}^{k} \\ge ${B}(1 + ${a}k) = ${ans}$. Comme $${ans} \\ge 1 + ${a}(k+1)$ (car $${a * B}k + ${B} - (1 + ${a}k + ${a}) = ${a * a}k \\ge 0$), la propriété est vraie au rang $k+1$.`
), [a * B, B], 'Le minorant obtenu s\'écrit $\\alpha k + \\beta$ : saisir (α ; β).');
}
if (tier === 3) {
const r3 = Math.random();
if (r3 < 0.3) {
let b; let p; let q; let n0;
do {
b = this.randChoice([2, 2, 3]); p = this.randInt(2, b === 2 ? 12 : 20); q = this.randInt(0, 12);
n0 = 60; while (n0 > 0 && b ** (n0 - 1) > p * (n0 - 1) + q) n0--;
} while (n0 < 2 || n0 > 7);
const v = (n) => `$${b}^{${n}} = ${b ** n}$ et $${p} \\times ${n}${q ? ' + ' + q : ''} = ${p * n + q}$`;
return this._Tx(this.makeMcq(T, 3, 'Initialisation : rang de départ d\'une récurrence',
'Déterminer le rang à partir duquel une propriété est vraie, puis la démontrer par récurrence',
`On note $P(n)$ la propriété « $${b}^{n} > ${this.poly([[p, 'n'], [q, '']])}$ ». On admet l'hérédité : pour tout entier $k \\ge 1$, si $P(k)$ est vraie alors $P(k+1)$ l'est aussi. Déterminer le plus petit entier naturel $n_0$ tel que $P(n)$ soit vraie pour tout entier $n \\ge n_0$.`,
`$n_0 = ${n0}$`,
[`$n_0 = ${n0 - 1}$`, `$n_0 = ${n0 + 1}$`, `$n_0 = ${n0 + 2}$`, `$n_0 = ${Math.max(0, n0 - 2) === n0 - 1 ? n0 + 3 : Math.max(0, n0 - 2)}$`],
`Compare $${b}^{n}$ et $${this.poly([[p, 'n'], [q, '']])}$ pour $n = 1, 2, 3, \\dots$ jusqu'à ce que l'inégalité devienne vraie.`,
`Hérédité : $${b}^{k+1} = ${b} \\times ${b}^{k} > ${b}(${this.poly([[p, 'k'], [q, '']])})$, et ce nombre dépasse $${this.poly([[p, 'k'], [p + q, '']])}$ dès que $k \\ge 1$.`,
`Pour $n = ${n0 - 1}$ : ${v(n0 - 1)}, l'inégalité est fausse. Pour $n = ${n0}$ : ${v(n0)}, elle est vraie (initialisation au rang $${n0}$). Par l'hérédité admise, $P(n)$ est vraie pour tout $n \\ge ${n0}$, et $${n0}$ est le plus petit rang possible puisque $P(${n0 - 1})$ est fausse : $n_0 = ${n0}$.`
), n0, 'Saisir un nombre entier.');
}
if (r3 < 0.65) {
const a = this.randInt(3, 12);
const d = a - 1;
return this._Tx(this.makeMcq(T, 3, 'Récurrence et divisibilité',
"Rédiger l'hérédité d'une propriété de divisibilité",
`On veut démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $${a}^{n} - 1$ est divisible par $${d}$. Hérédité : on suppose $${a}^{k} - 1 = ${d}m$ avec $m$ entier. Quelle écriture de $${a}^{k+1} - 1$ permet de conclure ?`,
`$${a}^{k+1} - 1 = ${d}(${a}m + 1)$`,
[`$${a}^{k+1} - 1 = ${d}(m + 1)$`, `$${a}^{k+1} - 1 = ${d}(${a}m + ${a})$`, `$${a}^{k+1} - 1 = ${a}(${d}m + 1)$`, `$${a}^{k+1} - 1 = ${d}(${a}m - 1)$`],
`Écris $${a}^{k+1} - 1 = ${a} \\times ${a}^{k} - 1$ et remplace $${a}^{k}$ par $${d}m + 1$.`,
`Remplace $${a}^{k}$ par $${d}m + 1$, développe, puis factorise par $${d}$.`,
`$${a}^{k+1} - 1 = ${a}(${d}m + 1) - 1 = ${a * d}m + ${d} = ${d}(${a}m + 1)$ avec $${a}m + 1$ entier : $${a}^{k+1} - 1$ est divisible par $${d}$. Initialisation : $${a}^{0} - 1 = 0$ est divisible par $${d}$.`
), [a, 1], `L'écriture cherchée est de la forme $${a}^{k+1} - 1 = ${d}(\\alpha m + \\beta)$ : saisir (α ; β).`);
}
const d = this.randInt(2, 6);
const t = this.randInt(1, 3);
const a = 1 + d * t;
const s = this.randInt(1, 3);
const c = d * s - 1;
const ct = c * t;
return this._Tx(this.makeMcq(T, 3, 'Récurrence et divisibilité',
"Rédiger l'hérédité d'une propriété de divisibilité",
`On veut démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $${a}^{n} + ${c}$ est divisible par $${d}$. Hérédité : on suppose $${a}^{k} + ${c} = ${d}m$ avec $m$ entier. Quelle écriture de $${a}^{k+1} + ${c}$ permet de conclure ?`,
`$${a}^{k+1} + ${c} = ${d}(${a}m - ${ct})$`,
[`$${a}^{k+1} + ${c} = ${d}(${a}m + ${ct})$`, `$${a}^{k+1} + ${c} = ${d}(${a}m - ${c})$`, `$${a}^{k+1} + ${c} = ${a}(${d}m - ${ct})$`, `$${a}^{k+1} + ${c} = ${d}(m - ${ct})$`],
`Écris $${a}^{k+1} = ${a} \\times ${a}^{k}$ et remplace $${a}^{k}$ par $${d}m - ${c}$.`,
`Remplace $${a}^{k}$ par $${d}m - ${c}$, développe, puis factorise par $${d}$.`,
`Initialisation : $${a}^{0} + ${c} = ${c + 1} = ${d} \\times ${s}$. Hérédité : $${a}^{k+1} + ${c} = ${a}(${d}m - ${c}) + ${c} = ${a * d}m - ${c * (a - 1)} = ${d}(${a}m - ${ct})$, multiple de $${d}$.`
), [a, -ct], `L'écriture cherchée est de la forme $${a}^{k+1} + ${c} = ${d}(\\alpha m + \\beta)$ : saisir (α ; β).`);
}
if (Math.random() < 0.5) {
const a0 = this.randInt(-3, 5);
const p = this.randChoice([2, 4, 6]);
const q = this.randInt(-4, 4);
const h = p / 2;
const ans = this.poly([[h, 'n^2'], [q - h, 'n'], [a0, '']]);
const ds = [this.poly([[h, 'n^2'], [q, 'n'], [a0, '']]), this.poly([[p, 'n^2'], [q - p, 'n'], [a0, '']]),
this.poly([[h, 'n^2'], [q + h, 'n'], [a0, '']]), this.poly([[h, 'n^2'], [q - h, 'n'], [a0 + 1, '']])];
const inc = this.poly([[p, 'k'], [q, '']]);
const nxt = this.poly([[h, 'k^2'], [q + h, 'k'], [a0 + q, '']]);
return this._Tx(this.makeMcq(T, 4, 'Formule explicite d\'une suite à accroissements affines',
'Conjecturer une formule et la démontrer par récurrence',
`Soit $(u_n)$ définie par $u_0 = ${a0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = ${this.poly([[1, 'u_n'], [p, 'n'], [q, '']])}$. Quelle formule explicite, démontrable par récurrence, est vérifiée par $u_n$ ?`,
`$u_n = ${ans}$`,
ds.map((d) => `$u_n = ${d}$`),
`Calcule $u_1$, $u_2$, $u_3$ : les écarts successifs $${this.poly([[p, 'n'], [q, '']])}$ sont affines, donc on cherche $u_n$ sous la forme $\\alpha n^2 + \\beta n + \\gamma$.`,
`Hérédité : si $u_k$ vérifie la formule, calcule $u_k + ${inc}$ et compare à la formule au rang $k+1$.`,
`Initialisation : la formule donne $${a0}$ pour $n = 0$. Hérédité : si $u_k = ${this.poly([[h, 'k^2'], [q - h, 'k'], [a0, '']])}$, alors $u_{k+1} = u_k ${inc.startsWith('-') ? '- ' + inc.slice(1) : '+ ' + inc} = ${nxt}$, qui est bien le développement de $${this.poly([[h, '(k+1)^2'], [q - h, '(k+1)'], [a0, '']])}$. Donc $u_n = ${ans}$ pour tout $n$.`
), this.polyPlain([h, q - h, a0], 'n'), 'Écrire $u_n$ en fonction de $n$ sous forme développée et réduite.', null, 'developpement');
}
const a = this.randInt(1, 5);
const b = this.randInt(1, 4);
const u0 = a === 1 ? '1' : `\\frac{1}{${a}}`;
const den = (bb, aa) => this.poly([[bb, 'n'], [aa, '']]);
const ds = [`\\frac{1}{${den(b + 1, a)}}`, `\\frac{1}{${this.poly([[b, 'n^2'], [a, '']])}}`, `\\frac{n}{${den(b, a)}}`];
if (a !== b) ds.push(`\\frac{1}{${den(a, b)}}`);
return this._Tx(this.makeMcq(T, 4, 'Formule explicite d\'une suite homographique',
'Conjecturer une formule et la démontrer par récurrence',
`Soit $(u_n)$ définie par $u_0 = ${u0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\frac{u_n}{1 + ${this.coefStr(b, 'u_n')}}$. Quelle formule, démontrable par récurrence, donne $u_n$ ?`,
`$u_n = \\frac{1}{${den(b, a)}}$`,
ds.map((d) => `$u_n = ${d}$`),
'Calcule $u_1$ et $u_2$ sous forme de fractions et observe les dénominateurs.',
`Conjecture $u_k = \\frac{1}{\\alpha k + \\beta}$ ; pour l'hérédité, simplifie $\\frac{u_k}{1 + ${this.coefStr(b, 'u_k')}}$ en multipliant numérateur et dénominateur par $\\alpha k + \\beta$.`,
`Initialisation : $${a === 1 ? '1' : `\\frac{1}{${a}}`} = u_0$. Hérédité : $u_{k+1} = \\frac{1}{${den(b, a).replace('n', 'k')} + ${b}} = \\frac{1}{${den(b, a).replace('n', '(k+1)')}}$. Donc $u_n = \\frac{1}{${den(b, a)}}$ pour tout $n$.`
), [b, a], 'La formule s\'écrit $u_n = \\frac{1}{\\alpha n + \\beta}$ : saisir (α ; β).');
},
_TS3_fact(n) { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; },
_TS3_A(n, k) { let r = 1; for (let i = 0; i < k; i++) r *= n - i; return r; },
_TS3_C(n, k) {
if (k < 0 || k > n) return 0;
let r = 1;
for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
return Math.round(r);
},
_TS3_n(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); },
_TS3_mcq(tier, title, skill, statement, val, wrongs, h1, h2, sol) {
const F = (x) => `$N = ${this._TS3_n(x)}$`;
const ws = [...new Set(wrongs.filter((w) => Number.isInteger(w) && w > 0 && w !== val))].map(F);
const q = this.makeMcq('TS3', tier, title, skill, statement, F(val), ws, h1, h2, sol);
if (q) q.exactInstruction = 'Saisir un nombre entier.';
return q;
},
gen_TS3(tier) {
const fa = (n) => this._TS3_fact(n);
const A = (n, k) => this._TS3_A(n, k);
const C = (n, k) => this._TS3_C(n, k);
const N = (v) => this._TS3_n(v);
const pw = (n, k) => n ** k;
const sg = (i, t) => (i > 1 ? t : { as: 'as', rois: 'roi', figures: 'figure', 'cœurs': 'cœur', piques: 'pique', 'boules rouges': 'boule rouge' }[t]);
if (tier === 1) {
const fam = this.randInt(0, 3);
if (fam === 0) {
const n = this.randInt(2, 10);
const k = this.randInt(2, 5);
if (n === k || (n === 2 && k === 4) || (n === 4 && k === 2)) return this.gen_TS3(1);
const ctx = this.randChoice([
`Avec un alphabet de ${n} lettres, on forme des mots de ${k} lettres (ayant un sens ou non), une même lettre pouvant être répétée.`,
`Un cadenas possède des molettes portant chacune ${n} symboles ; il comporte ${k} molettes, et un code est la liste des symboles affichés (répétitions possibles).`,
`Chaque question d'un QCM propose ${n} réponses dont on coche exactement une ; le QCM comporte ${k} questions et l'on s'intéresse aux grilles de réponses possibles.`
]);
return this._TS3_mcq(1, 'Listes avec répétition (k-uplets)', 'Dénombrer des $k$-uplets : $n^k$',
`${ctx} Déterminer le nombre $N$ de possibilités.`,
pw(n, k), [pw(k, n), A(n, k), C(n, k), n * k, pw(n, k - 1)],
'Chaque position se choisit indépendamment des autres, parmi les mêmes possibilités.',
`Il y a ${n} choix pour chacune des ${k} positions : principe multiplicatif.`,
`On dénombre des ${k}-uplets d'un ensemble à ${n} éléments : $N = ${n}^{${k}} = ${N(pw(n, k))}$.`);
}
if (fam === 1) {
const n = this.randInt(4, 9);
const ctx = this.randChoice([
`De combien de façons peut-on ranger ${n} livres distincts côte à côte sur une étagère ?`,
`${n} élèves passent un oral l'un après l'autre. Combien d'ordres de passage sont possibles ?`,
`${n} personnes s'assoient sur ${n} chaises alignées. Combien de placements sont possibles ?`,
`${n} coureurs franchissent la ligne d'arrivée l'un après l'autre, sans ex æquo. Combien d'ordres d'arrivée sont possibles ?`,
`${n} morceaux différents sont au programme d'un concert, chacun étant joué une seule fois. Combien d'ordres de passage sont possibles ?`,
`On accroche ${n} tableaux différents en ligne sur un mur. Combien de dispositions sont possibles ?`
]);
return this._TS3_mcq(1, 'Permutations', 'Dénombrer les permutations : $n!$',
`${ctx} On note $N$ ce nombre.`,
fa(n), [pw(n, n), fa(n - 1), n * (n - 1), fa(n + 1), pw(n, 2)],
'On ordonne tous les éléments : c\'est une permutation.',
`$N = ${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(' \\times ')}$.`,
`Il y a ${n} choix pour la première place, ${n - 1} pour la deuxième, etc. : $N = ${n}! = ${N(fa(n))}$.`);
}
if (fam === 2) {
const n = this.randInt(6, 20);
const k = this.randInt(2, 4);
const ctx = this.randChoice([
`Une association de ${n} membres élit un bureau de ${k} personnes occupant des postes tous différents.`,
`Une course oppose ${n} concurrents ; on s'intéresse au classement des ${k} premiers (sans ex æquo).`,
`Parmi ${n} candidats, un jury attribue ${k} prix différents (premier prix, deuxième prix, etc.), chaque candidat recevant au plus un prix.`
]);
return this._TS3_mcq(1, 'Arrangements', 'Dénombrer des arrangements : $\\frac{n!}{(n-k)!}$',
`${ctx} Déterminer le nombre $N$ de résultats possibles.`,
A(n, k), [C(n, k), pw(n, k), n * k, A(n, k - 1), A(n, k + 1)],
'L\'ordre compte et il n\'y a pas de répétition : c\'est un arrangement.',
`$N = ${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}$.`,
`On choisit successivement ${k} personnes distinctes parmi ${n}, l'ordre comptant : $N = \\frac{${n}!}{${n - k}!} = ${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')} = ${N(A(n, k))}$.`);
}
const n = this.randInt(8, 35);
const k = this.randInt(2, 4);
const ctx = this.randChoice([
`Une classe de ${n} élèves désigne ${k} représentants, sans distinction de rôle.`,
`Un restaurant propose ${n} desserts ; un menu dégustation en comporte ${k} différents (l'ordre de service n'importe pas).`,
`Dans un sac de ${n} jetons tous différents, on prend une poignée de ${k} jetons.`
]);
return this._TS3_mcq(1, 'Combinaisons', 'Dénombrer des combinaisons : $\\binom{n}{k}$',
`${ctx} Déterminer le nombre $N$ de choix possibles.`,
C(n, k), [A(n, k), pw(n, k), n * k, C(n, k - 1), C(n, k + 1)],
'L\'ordre ne compte pas et il n\'y a pas de répétition : c\'est une combinaison.',
`$N = \\binom{${n}}{${k}} = \\frac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${k}!}$.`,
`On choisit une partie à ${k} éléments d'un ensemble à ${n} éléments : $N = \\binom{${n}}{${k}} = \\frac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${Array.from({ length: k }, (_, i) => k - i).join(' \\times ')}} = ${N(C(n, k))}$.`);
}
if (tier === 2) {
const fam = this.randInt(0, 3);
if (fam === 0) {
const word = this.randChoice(['CUBE', 'AIRE', 'TETE', 'COCO', 'SENS', 'RARE', 'MATHS', 'CHIEN', 'PIANO', 'FLEUR', 'CARRE', 'POMME', 'LYCEE', 'ANANAS', 'ERREUR', 'RADAR', 'KAYAK', 'TENTE', 'CACAO', 'ELEVE', 'NONNE', 'NOMBRE', 'JARDIN', 'VOLUME', 'TOMATE', 'CERISE', 'SOLEIL', 'TENNIS', 'BANANE', 'CALCUL', 'CERCLE', 'SUCCES', 'FENETRE', 'ELEMENT', 'ASSASSIN', 'TARTARE', 'COCOTTE', 'COLLEGE', 'MEMOIRE', 'NAVETTE', 'ALGEBRE', 'VECTEUR', 'TABLEAU', 'DIVISION', 'THEOREME', 'PAPILLON', 'PARABOLE', 'FRACTION']);
const cnt = {};
for (const ch of word) cnt[ch] = (cnt[ch] || 0) + 1;
const reps = Object.entries(cnt).filter(([, m]) => m > 1);
const den = reps.reduce((p, [, m]) => p * fa(m), 1);
const val = fa(word.length) / den;
const denTex = reps.map(([, m]) => `${m}!`).join(' \\times ');
const sol = reps.length
? `Le mot a ${word.length} lettres ; ${reps.map(([c, m]) => `la lettre ${c} apparaît ${m} fois`).join(', ')}. Permuter des lettres identiques ne change pas le mot, d'où $N = \\frac{${word.length}!}{${denTex}} = \\frac{${N(fa(word.length))}}{${den}} = ${N(val)}$.`
: `Les ${word.length} lettres sont distinctes : $N = ${word.length}! = ${N(val)}$.`;
return this._TS3_mcq(2, 'Anagrammes', 'Dénombrer les permutations d\'un mot',
`Déterminer le nombre $N$ d'anagrammes (ayant un sens ou non, le mot lui-même compris) du mot « ${word} ».`,
val, [fa(word.length), pw(word.length, word.length), fa(word.length - 1), val * 2, fa(Object.keys(cnt).length)],
'Commence par compter les permutations des lettres comme si elles étaient toutes distinctes.',
'Divise ensuite par le nombre de façons de permuter entre elles les lettres répétées.',
sol);
}
if (fam === 1) {
const n = this.randInt(5, 12);
const k = this.randInt(2, 4);
const mode = this.randInt(0, 2);
const val = mode === 0 ? pw(n, k) : mode === 1 ? A(n, k) : C(n, k);
const how = ['successivement et avec remise', 'successivement et sans remise', 'simultanément'][mode];
const what = mode === 2 ? 'tirages (ensembles de boules) possibles' : 'tirages (listes ordonnées de numéros) possibles';
const sol = mode === 0 ? `Avec remise, chaque tirage offre ${n} possibilités : $N = ${n}^{${k}} = ${N(val)}$ ($${k}$-uplets).`
: mode === 1 ? `Sans remise et dans l'ordre : arrangements, $N = ${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')} = ${N(val)}$.`
: `Simultanément, l'ordre ne compte pas : $N = \\binom{${n}}{${k}} = ${N(val)}$.`;
return this._TS3_mcq(2, 'Tirages dans une urne', 'Choisir le bon modèle de dénombrement',
`Une urne contient ${n} boules numérotées de 1 à ${n}. On tire ${how} ${k} boules. Déterminer le nombre $N$ de ${what}.`,
val, [pw(n, k), A(n, k), C(n, k), pw(k, n), n * k],
'Demande-toi si l\'ordre compte et si les répétitions sont possibles.',
'Avec remise : $n^k$ ; sans remise et ordonné : $\\frac{n!}{(n-k)!}$ ; simultané : $\\binom{n}{k}$.',
sol);
}
if (fam === 2) {
const n = this.randInt(5, 14);
const k = this.randInt(1, n - 2);
const a = C(n, k); const b = C(n, k + 1);
return this._TS3_mcq(2, 'Relation de Pascal', 'Utiliser $\\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}$',
`On donne $\\binom{${n}}{${k}} = ${N(a)}$ et $\\binom{${n}}{${k + 1}} = ${N(b)}$. Déterminer $N = \\binom{${n + 1}}{${k + 1}}$.`,
a + b, [a * b, Math.abs(b - a), C(n + 1, k), 2 * b, a + b + 1],
'Pense au triangle de Pascal : chaque coefficient est la somme des deux coefficients situés au-dessus.',
`$\\binom{${n + 1}}{${k + 1}} = \\binom{${n}}{${k}} + \\binom{${n}}{${k + 1}}$.`,
`Par la relation de Pascal, $N = ${N(a)} + ${N(b)} = ${N(a + b)}$.`);
}
const n = this.randInt(3, 12);
const mode = this.randInt(0, 2);
const k = this.randInt(2, n - 1);
const val = mode === 0 ? pw(2, n) : mode === 1 ? pw(2, n) - 1 : C(n, k);
const what = mode === 0 ? 'parties de $E$ (y compris l\'ensemble vide et $E$ lui-même)' : mode === 1 ? 'parties non vides de $E$' : `parties de $E$ à ${k} éléments`;
return this._TS3_mcq(2, 'Parties d\'un ensemble', 'Dénombrer les parties d\'un ensemble fini',
`Un ensemble $E$ possède ${n} éléments. Déterminer le nombre $N$ de ${what}.`,
val, [pw(2, n), pw(2, n) - 1, ...(mode === 2 ? [A(n, k), n * k] : [pw(2, n - 1)]), pw(n, 2), 2 * n, fa(n)],
'Pour former une partie, chaque élément est soit pris, soit laissé.',
mode === 2 ? 'Une partie à $k$ éléments est une combinaison.' : `Il y a $2^{${n}}$ parties au total.`,
mode === 0 ? `Chaque élément est pris ou non : $N = 2^{${n}} = ${N(val)}$.` : mode === 1 ? `Il y a $2^{${n}} = ${N(val + 1)}$ parties, dont une seule est vide : $N = ${N(val)}$.` : `$N = \\binom{${n}}{${k}} = ${N(val)}$.`);
}
if (tier === 3) {
const fam = this.randInt(0, 3);
if (fam === 0) {
const k = this.randInt(3, 5);
const f = this.randInt(k, 12); const g = this.randInt(k + 1, 12);
const mode = this.randInt(0, 2);
let val; let what; let sol;
if (mode === 0) {
const i = this.randInt(1, Math.min(k - 1, f));
val = C(f, i) * C(g, k - i);
what = `exactement ${i} fille${i > 1 ? 's' : ''}`;
sol = `On choisit les ${i} fille${i > 1 ? 's' : ''} parmi ${f} puis les ${k - i} garçon${k - i > 1 ? 's' : ''} parmi ${g} : $N = \\binom{${f}}{${i}} \\times \\binom{${g}}{${k - i}} = ${C(f, i)} \\times ${C(g, k - i)} = ${N(val)}$.`;
} else if (mode === 1) {
val = C(f + g, k) - C(g, k);
what = 'au moins une fille';
sol = `On passe par le contraire « aucune fille » : $N = \\binom{${f + g}}{${k}} - \\binom{${g}}{${k}} = ${N(C(f + g, k))} - ${N(C(g, k))} = ${N(val)}$.`;
} else {
val = C(g, k) + f * C(g, k - 1);
what = 'au plus une fille';
sol = `Aucune fille : $\\binom{${g}}{${k}} = ${N(C(g, k))}$ ; exactement une fille : $${f} \\times \\binom{${g}}{${k - 1}} = ${N(f * C(g, k - 1))}$. Cas disjoints : $N = ${N(val)}$.`;
}
return this._TS3_mcq(3, 'Délégation avec contrainte', 'Combiner principe multiplicatif, additif et complémentaire',
`Un groupe est formé de ${f} filles et ${g} garçons. On choisit une délégation de ${k} personnes (sans rôle particulier). Déterminer le nombre $N$ de délégations comprenant ${what}.`,
val, [C(f + g, k), C(f + g, k) - C(g, k), C(g, k) + f * C(g, k - 1), C(f, 1) * C(g, k - 1), A(f + g, k), C(f, 2) * C(g, k - 2) || 0],
'Découpe le problème : choix des filles, puis choix des garçons.',
mode === 1 ? 'Le contraire de « au moins une fille » est « aucune fille ».' : 'Utilise le principe multiplicatif pour chaque cas, puis additionne les cas disjoints.',
sol);
}
if (fam === 1) {
const deck = this.randChoice([[32, 4, 'as'], [52, 4, 'rois'], [32, 8, 'cœurs'], [52, 13, 'piques'], [32, 12, 'figures'], [52, 12, 'figures']]);
const [D, a, type] = deck;
const k = this.randInt(3, 5);
const i = this.randInt(1, Math.min(3, k - 1));
const val = C(a, i) * C(D - a, k - i);
return this._TS3_mcq(3, 'Mains de cartes', 'Dénombrer des mains avec une condition',
`Un jeu de ${D} cartes contient ${a} ${type}. On tire simultanément ${k} cartes. Déterminer le nombre $N$ de mains contenant exactement ${i} ${sg(i, type)}.`,
val, [C(D, k), C(a, i), C(a, i) + C(D - a, k - i), C(a, i) * C(D, k - i), A(a, i) * A(D - a, k - i), C(a, i) * C(D - a, k)],
'Une main est une partie de l\'ensemble des cartes : l\'ordre ne compte pas.',
`Choisis ${i} ${sg(i, type)} parmi ${a}, puis ${k - i > 1 ? `les ${k - i} autres cartes` : 'la dernière carte'} parmi les ${D - a} restantes.`,
`$N = \\binom{${a}}{${i}} \\times \\binom{${D - a}}{${k - i}} = ${N(C(a, i))} \\times ${N(C(D - a, k - i))} = ${N(val)}$.`);
}
if (fam === 2) {
const l = this.randInt(1, 3), c = this.randInt(1, 4), dl = l > 1 && Math.random() < 0.5, dc = c > 1 && Math.random() < 0.5;
const [u, u2] = dl ? [A(26, l), pw(26, l)] : [pw(26, l), A(26, l)], [w, w2] = dc ? [A(10, c), pw(10, c)] : [pw(10, c), A(10, c)], val = u * w;
const tex = (b, n, d) => (n < 2 ? String(b) : d ? Array.from({ length: n }, (_, i) => b - i).join(' \\times ') : `${b}^{${n}}`);
const regle = dl && dc ? 'Les lettres sont deux à deux distinctes, les chiffres aussi. ' : dl ? `Les lettres sont deux à deux distinctes${c > 1 ? ', les chiffres peuvent se répéter' : ''}. ` : dc ? `Les chiffres sont deux à deux distincts${l > 1 ? ', les lettres peuvent se répéter' : ''}. ` : l + c > 2 ? 'Les répétitions sont autorisées. ' : '';
const [sujet, quoi] = this.randChoice([['Un identifiant', 'd\'identifiants'], ['Un code d\'accès', 'de codes'], ['Un mot de passe', 'de mots de passe']]);
return this._TS3_mcq(3, 'Codes mixtes', 'Appliquer le principe multiplicatif à des codes',
`${sujet} est formé de ${l} lettre${l > 1 ? 's' : ''} (choisie${l > 1 ? 's' : ''} dans l'alphabet de 26 lettres) suivie${l > 1 ? 's' : ''} de ${c} chiffre${c > 1 ? 's' : ''} (de 0 à 9). ${regle}Déterminer le nombre $N$ ${quoi} possibles.`,
val, [u2 * w, u * w2, u2 * w2, u + w, u * (dc ? A(9, c) : pw(9, c)), C(26, l) * w, pw(36, l + c)],
'Les choix des lettres et des chiffres sont successifs : on multiplie.',
dl || dc ? `Quand ${dl && dc ? 'les lettres ou les chiffres' : dl ? 'les lettres' : 'les chiffres'} sont distincts, il reste une possibilité de moins à chaque choix.`.replace(/(les lettres) sont distincts/, '$1 sont distinctes') : 'Chaque position offre 26 (lettre) ou 10 (chiffre) possibilités.',
`$N = ${tex(26, l, dl)} \\times ${tex(10, c, dc)} = ${N(val)}$.`);
}
const ev = this.randInt(0, 6), k = this.randInt(ev > 3 ? 3 : 2, ev > 1 ? 5 : 6), c = this.randInt(1, 9), t = 9 * pw(10, k - 1), e = (b, n) => (n > 1 ? `${b}^{${n}}` : String(b));
const [cond, val, faux, h2, calc] = [
['(sans autre contrainte)', t, [9 * A(9, k - 1), A(10, k), pw(10, k), pw(9, k)], 'Le premier chiffre : 9 choix ; chacun des autres : 10 choix.', `9 \\times ${e(10, k - 1)}`],
['dont les chiffres sont deux à deux distincts', 9 * A(9, k - 1), [t, pw(10, k), A(9, k), pw(9, k), A(10, k)], 'Le premier chiffre : 9 choix ; ensuite il reste 9, puis 8, … chiffres disponibles.', `9 \\times ${Array.from({ length: k - 1 }, (_, i) => 9 - i).join(' \\times ')}`],
[`qui ne contiennent pas le chiffre ${c}`, 8 * pw(9, k - 1), [pw(9, k), t, t - pw(9, k - 1), pw(8, k)], `Deux chiffres sont interdits à la première place, et un seul ensuite.`, `8 \\times ${e(9, k - 1)}`],
[`qui contiennent au moins une fois le chiffre ${c}`, t - 8 * pw(9, k - 1), [8 * pw(9, k - 1), pw(10, k) - pw(9, k), k * pw(10, k - 1), t], `Compte plutôt les entiers à ${k} chiffres qui ne contiennent jamais le chiffre ${c}.`, `9 \\times ${e(10, k - 1)} - 8 \\times ${e(9, k - 1)} = ${N(t)} - ${N(8 * pw(9, k - 1))}`],
['dont tous les chiffres sont pairs', 4 * pw(5, k - 1), [pw(5, k), t / 2, pw(4, k), 5 * pw(10, k - 1)], 'Parmi les chiffres pairs, 0, 2, 4, 6 et 8, lesquels peuvent être en première place ?', `4 \\times ${e(5, k - 1)}`],
['qui sont pairs', t / 2, [4 * pw(5, k - 1), 5 * pw(10, k - 1), t, 5 * pw(9, k - 1)], 'La parité ne dépend que du dernier chiffre. Combien de choix à la première place, à la dernière, et entre les deux ?', `9 \\times ${e(10, k - 2)} \\times 5`],
['qui sont des multiples de 5', t / 5, [t / 10, 2 * pw(10, k - 1), t, t / 2], 'Un multiple de 5 se termine par 0 ou par 5. Combien de choix à la première place, à la dernière, et entre les deux ?', `9 \\times ${e(10, k - 2)} \\times 2`]
][ev];
return this._TS3_mcq(3, 'Nombres entiers et chiffres', 'Dénombrer avec une contrainte sur la première position',
`On considère les entiers naturels qui s'écrivent avec exactement ${k} chiffres (le premier chiffre n'est donc pas 0). Déterminer le nombre $N$ de ces entiers ${cond}.`,
val, faux,
'Traite d\'abord le premier chiffre, qui ne peut pas être 0.',
h2,
`$N = ${calc} = ${N(val)}$.`);
}
const fam = this.randInt(0, 4);
if (fam === 0) {
const deck = this.randChoice([[32, 4, 'as'], [52, 4, 'rois'], [32, 8, 'cœurs'], [52, 13, 'piques'], [10, 4, 'boules rouges'], [12, 5, 'boules rouges']]);
const [D, a, type] = deck;
const k = this.randInt(2, 4);
const i = this.randInt(1, Math.min(2, k));
const fav = C(a, i) * C(D - a, k - i); const tot = C(D, k);
const Fr = (x, y) => `$${this.frac(x, y)}$`;
return this.makeMcq('TS3', 4, 'Probabilité par dénombrement', 'Calculer une probabilité dans une situation d\'équiprobabilité',
`Un ${D <= 12 ? 'sac' : 'jeu'} de ${D} ${D <= 12 ? 'boules' : 'cartes'} contient ${a} ${type}. On tire simultanément et au hasard ${k} ${D <= 12 ? 'boules' : 'cartes'}. Quelle est la probabilité d'obtenir exactement ${i} ${sg(i, type)} ?`,
Fr(fav, tot),
[[C(a, i), tot], [a, D], [fav, A(D, k)], [C(D - a, k), tot], [tot - fav, tot], [i, k]].filter(([x, y]) => x > 0 && x < y).map(([x, y]) => Fr(x, y)),
'Équiprobabilité : $P = \\frac{\\text{nombre de cas favorables}}{\\text{nombre de cas possibles}}$.',
`Cas possibles : $\\binom{${D}}{${k}} = ${N(tot)}$.`,
`Cas possibles : $\\binom{${D}}{${k}} = ${N(tot)}$. Cas favorables : $\\binom{${a}}{${i}} \\times \\binom{${D - a}}{${k - i}} = ${N(fav)}$. Donc $P = \\frac{${N(fav)}}{${N(tot)}}${this.gcd(fav, tot) > 1 ? ' = ' + this.frac(fav, tot) : ''}$.`);
}
if (fam === 1) {
const a = this.randInt(2, 7); const b = this.randInt(2, 7);
return this._TS3_mcq(4, 'Chemins dans un quadrillage', 'Modéliser un chemin par une combinaison',
`Dans un repère, on va du point $O(0 ; 0)$ au point $B(${a} ; ${b})$ en se déplaçant uniquement d'une unité vers la droite ou d'une unité vers le haut. Déterminer le nombre $N$ de chemins possibles.`,
C(a + b, a), [pw(2, a + b), a * b, A(a + b, a), fa(a + b), C(a + b, a) * 2],
`Un chemin compte ${a + b} pas au total, dont ${a} vers la droite.`,
`Un chemin est déterminé par le choix des positions des ${a} pas vers la droite parmi les ${a + b} pas.`,
`$N = \\binom{${a + b}}{${a}} = ${N(C(a + b, a))}$.`);
}
if (fam === 2) {
const n = this.randInt(5, 30);
const diag = Math.random() < 0.5;
const val = diag ? n * (n - 3) / 2 : C(n, 2);
return this._TS3_mcq(4, diag ? 'Diagonales d\'un polygone' : 'Poignées de main', 'Modéliser par des paires (combinaisons de 2 éléments)',
diag ? `Un polygone convexe possède ${n} sommets. Déterminer le nombre $N$ de ses diagonales.`
: `Lors d'une réunion de ${n} personnes, chacune serre une fois la main de chacune des autres. Déterminer le nombre $N$ de poignées de main échangées.`,
val, [C(n, 2), n * (n - 3) / 2, n * (n - 1), n * n, C(n, 2) + n],
diag ? 'Un segment joignant deux sommets correspond à une paire de sommets, sans ordre.' : 'Une poignée de main correspond à une paire de personnes, sans ordre.',
diag ? `Parmi les $\\binom{${n}}{2}$ segments joignant deux sommets, ${n} sont des côtés.` : `Il s'agit de $\\binom{${n}}{2}$.`,
diag ? `$N = \\binom{${n}}{2} - ${n} = ${C(n, 2)} - ${n} = ${val}$.` : `$N = \\binom{${n}}{2} = \\frac{${n} \\times ${n - 1}}{2} = ${val}$.`);
}
if (fam === 3) {
const obj = this.randInt(0, 2), n = this.randChoice([[4, 6, 6, 8, 10, 12], [5, 6, 8, 10, 12], [5, 7, 8, 9, 10]][obj]);
const k = this.randInt(2, n < 6 ? 3 : 4), contr = Math.random() < 0.5;
const dis = A(n, k); const tot = pw(n, k), fav = contr ? tot - dis : dis, P = Array.from({ length: k }, (_, i) => n - i).join(' \\times ');
const Fr = (x, y) => `$${this.frac(x, y)}$`;
return this.makeMcq('TS3', 4, 'Probabilité et listes', 'Comparer arrangements et $k$-uplets',
`${[`On lance ${k} fois un dé équilibré à ${n} faces numérotées de 1 à ${n}`, `On fait tourner ${k} fois une roue partagée en ${n} secteurs égaux, numérotés de 1 à ${n},`, `On tire ${k} fois une boule, en la remettant à chaque fois, dans une urne de ${n} boules numérotées de 1 à ${n}`][obj]} et on note la liste des résultats. Quelle est la probabilité ${!contr ? k === 2 ? 'que les deux résultats soient distincts' : `que les ${k} résultats soient deux à deux distincts` : k === 2 ? 'que les deux résultats soient identiques' : `qu'au moins deux des ${k} résultats soient identiques`} ?`,
Fr(fav, tot),
[Fr(C(n, k), tot), Fr(tot - fav, tot), ...(contr && k > 2 ? [Fr(n, tot)] : []), Fr(fav, tot * 2), Fr(1, fa(k)), Fr(n - k, n)],
`Il y a $${n}^{${k}}$ listes équiprobables.`,
contr ? `L'événement contraire est « les résultats sont deux à deux distincts ». Il correspond à $${P}$ listes.` : `Les listes sans répétition sont des arrangements : $${P}$.`,
contr ? `Le contraire est « les résultats sont deux à deux distincts », de probabilité $\\frac{${P}}{${n}^{${k}}}$.\n\nDonc $P = 1 - \\frac{${P}}{${n}^{${k}}} = \\frac{${tot} - ${dis}}{${tot}} = \\frac{${fav}}{${tot}}${this.gcd(fav, tot) > 1 ? ` = ${this.frac(fav, tot)}` : ''}$.`
: `$P = \\frac{${P}}{${n}^{${k}}} = \\frac{${fav}}{${tot}}${this.gcd(fav, tot) > 1 ? ` = ${this.frac(fav, tot)}` : ''}$.`);
}
const forme = this.randInt(0, 5), n = this.randInt(4, forme < 2 ? 14 : 10);
const val = pw(2, n) - 1 - n;
if (forme === 1) {
return this._TS3_mcq(4, 'Parties d\'au moins deux éléments', 'Utiliser $\\sum \\binom{n}{k} = 2^n$',
`Un ensemble $E$ possède exactement $${N(val)}$ parties comportant au moins deux éléments. Déterminer le nombre $N$ d'éléments de $E$.`,
n, [n + 1, n - 1, n + 2, n - 2],
'Si $E$ a $n$ éléments, exprime en fonction de $n$ le nombre de parties qui ont au moins deux éléments.',
`Il y a $2^n - 1 - n$ parties d'au moins deux éléments. Cherche une puissance de $2$ un peu plus grande que $${N(val)}$.`,
`Un ensemble à $n$ éléments a $2^n$ parties, dont $1$ à 0 élément et $n$ à 1 élément. Il en reste $2^n - 1 - n$ : ce nombre augmente avec $n$.\n\nOr $2^{${n}} - 1 - ${n} = ${N(pw(2, n))} - ${n + 1} = ${N(val)}$, donc $N = ${n}$.`);
}
return this._TS3_mcq(4, 'Parties d\'au moins deux éléments', 'Utiliser $\\sum \\binom{n}{k} = 2^n$',
['', '', `Un glacier propose ${n} parfums de sorbet. Une coupe « découverte » mélange au moins deux parfums, tous différents. Déterminer le nombre $N$ de coupes possibles, sans tenir compte de l'ordre des parfums.`,
`Un club compte ${n} bénévoles. Pour tenir le stand, il faut former une équipe d'au moins deux personnes. Déterminer le nombre $N$ d'équipes possibles.`,
`Une table de mixage possède ${n} pistes, que l'on active ou non. Déterminer le nombre $N$ de réglages où au moins deux pistes sont actives.`,
`Un atelier dispose de ${n} pigments. Une teinte est définie par les pigments mélangés, à parts égales, et il en faut au moins deux. Déterminer le nombre $N$ de mélanges possibles.`][forme] || `Un ensemble $E$ possède ${n} éléments. Déterminer le nombre $N$ de parties de $E$ comportant au moins deux éléments.`,
val, [pw(2, n), pw(2, n) - 1, pw(2, n) - n, C(n, 2), pw(2, n) - 2],
`${forme ? 'Un choix, sans ordre, est une partie d\'un ensemble. ' : ''}Compte toutes les parties, puis retire celles qui ont 0 ou 1 élément.`,
`Il y a $2^{${n}}$ parties, dont $\\binom{${n}}{0} = 1$ à 0 élément et $\\binom{${n}}{1} = ${n}$ à 1 élément.`,
`$N = 2^{${n}} - 1 - ${n} = ${N(pw(2, n))} - ${n + 1} = ${N(val)}$.`);
},
_xTA1init(tier) {
let p; do { p = this.randNonZero(-4, 4); } while (p === -1);
const v = this.randInt(-5, 9);
const c = v - 1 - p;
const fn = this.poly([[1, 'n^2'], [p, 'n'], [1, 'c']]);
return this.makeExact('TA1', tier, 'Initialisation d\'une formule conjecturée',
'Vérifier l\'initialisation d\'un raisonnement par récurrence',
`On considère la suite $(u_n)$ définie par $u_1 = ${v}$ et, pour tout entier $n \\ge 1$, $u_{n+1} = ${this.poly([[1, 'u_n'], [2, 'n'], [1 + p, '']])}$. On veut démontrer par récurrence que, pour tout entier $n \\ge 1$, $u_n = ${fn}$, où $c$ est un réel. L'hérédité est vraie quelle que soit la valeur de $c$. Pour quelle valeur de $c$ l'initialisation est-elle vraie ?`,
String(c),
'L\'initialisation consiste à vérifier la formule au premier rang de la récurrence, ici $n = 1$.',
`Pour $n = 1$, la formule donne $1^2 + ${this.paren(p)} \\times 1 + c = ${1 + p} + c$ : compare avec $u_1$.`,
`Pour $n = 1$ : $1^2 + ${this.paren(p)} \\times 1 + c = ${1 + p} + c$ doit être égal à $u_1 = ${v}$, donc $c = ${v} - ${this.paren(1 + p)} = ${c}$. (Hérédité : si $u_n = ${fn}$, alors $u_{n+1} = ${fn} + ${this.poly([[2, 'n'], [1 + p, '']])} = ${this.poly([[1, '(n+1)^2'], [p, '(n+1)'], [1, 'c']])}$.)`,
{ instruction: 'Saisir un nombre entier.' });
},
_xTA1somh(tier) {
const A = this.randInt(1, 4); const B = this.randNonZero(-3, 5);
const term = (v) => this.poly([[2 * A, v], [B - A, '']]);
const S = this.poly([[A, 'n^2'], [B, 'n']]);
return this.makeExact('TA1', tier, 'Hérédité d\'une formule de somme',
'Rédiger l\'hérédité d\'une récurrence portant sur une somme',
`Pour tout entier $n \\ge 1$, on pose $S_n = \\sum_{k=1}^{n} (${term('k')})$. On démontre par récurrence que $S_n = ${S}$. Dans l'hérédité, on suppose cette égalité vraie au rang $n$ ; on a alors $S_{n+1} = S_n + ${this.poly([[2 * A, '(n+1)'], [B - A, '']])}$. Écrire $S_{n+1}$ sous la forme $${this.coefStr(A, 'n^2')} + Cn + D$ et donner $C$ et $D$.`,
`(${2 * A + B};${A + B})`,
'Remplace $S_n$ par l\'expression supposée vraie au rang $n$, puis développe et regroupe les termes de même degré.',
'Commence par développer le terme ajouté, celui d\'indice $k = n + 1$.',
`$S_{n+1} = ${S} + ${this.poly([[2 * A, 'n'], [A + B, '']])} = ${this.poly([[A, 'n^2'], [2 * A + B, 'n'], [A + B, '']])}$, donc $C = ${2 * A + B}$ et $D = ${A + B}$. C'est bien $${this.poly([[A, '(n+1)^2'], [B, '(n+1)']])}$ développé : la formule est vraie au rang $n + 1$.`,
{ instruction: 'Saisir la réponse sous la forme (C;D), par exemple (5;-2).' });
},
_xTA1maj(tier) {
const [p, d] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]]);
const b = this.randInt(1, 9);
const Ln = b * d; const Ld = d - p;
const u0 = Math.floor(Ln / Ld) - this.randInt(1, 5);
const a = this.frac(p, d); const L = this.frac(Ln, Ld);
return this.makeExact('TA1', tier, 'Majoration par récurrence : choix du majorant',
'Choisir un majorant pour lequel une récurrence aboutit',
`Soit $(u_n)$ la suite définie par $u_0 = ${u0}$ et, pour tout entier naturel $n$, $u_{n+1} = ${a}u_n + ${b}$. On veut démontrer par récurrence que $u_n \\le M$ pour tout $n$. L'hérédité fonctionne lorsque $${a}M + ${b} \\le M$. Quel est le plus petit réel $M$ pour lequel la récurrence aboutit (initialisation comprise) ?`,
this._Tq(Ln, Ld),
'Résous l\'inéquation d\'inconnue $M$ donnée par l\'hérédité, puis vérifie que l\'initialisation est vraie.',
`L'inéquation s'écrit $${b} \\le ${this.frac(d - p, d)}M$.`,
`$${a}M + ${b} \\le M \\iff ${b} \\le ${this.frac(d - p, d)}M \\iff M \\ge ${L}$. Comme $u_0 = ${u0} \\le ${L}$, l'initialisation est vraie pour $M = ${L}$ : le plus petit réel qui convient est $${L}$.`,
{ instruction: this._XQ });
},
_xTA1quo(tier) {
const z = Math.random() < 0.4;
const k = z ? 2 : this.randChoice([2, 3]); const c = this.randInt(2, 12);
const co = z ? [[c, 2], [3 * c, 2], [c, 1]] : k === 2 ? [[c, 2], [c, 2]] : [[c, 6], [c, 2], [c, 3]];
const ans = `(${co.map(([n, d]) => this._Tq(n, d)).join(';')})`;
const form = z ? 'an^2 + bn + c' : k === 2 ? 'an^2 + bn' : 'an^3 + bn^2 + cn';
const mono = z ? ['n^2', 'n', ''] : k === 2 ? ['n^2', 'n'] : ['n^3', 'n^2', 'n'];
const pol = this.poly(co.map(([n, d], i) => [this.frac(n, d), mono[i]]));
const rap = z ? '\\frac{n + 3}{n + 1}' : `\\frac{n + ${k}}{n}`;
const prodF = z ? '\\frac{(n+1)(n+2)}{2}' : k === 2 ? '\\frac{n(n+1)}{2}' : '\\frac{n(n+1)(n+2)}{6}';
const suiv = z ? '\\frac{(n+2)(n+3)}{2}' : k === 2 ? '\\frac{(n+1)(n+2)}{2}' : '\\frac{(n+1)(n+2)(n+3)}{6}';
const chaine = z ? '\\frac{3 \\times 4 \\times \\cdots \\times (n+2)}{1 \\times 2 \\times \\cdots \\times n}' : k === 2 ? '\\frac{3 \\times 4 \\times \\cdots \\times (n+1)}{1 \\times 2 \\times \\cdots \\times (n-1)}' : '\\frac{4 \\times 5 \\times \\cdots \\times (n+2)}{1 \\times 2 \\times \\cdots \\times (n-1)}';
const n0 = z ? 0 : 1; const cf = `${c} \\times `;
return this.makeExact('TA1', tier, 'Formule explicite d\'une suite définie par un quotient',
'Conjecturer puis démontrer par récurrence une formule explicite',
`Soit $(u_n)$ la suite définie par $u_${n0} = ${c}$ et, pour tout entier $n \\ge ${n0}$, $u_{n+1} = ${rap}\\,u_n$. On peut démontrer par récurrence que $u_n = ${form}$ pour tout $n \\ge ${n0}$. Déterminer ${co.length === 2 ? '$a$ et $b$' : '$a$, $b$ et $c$'}.`,
ans,
'Calcule les premiers termes en les laissant sous forme de produits pour deviner la formule, puis vérifie qu\'elle passe du rang $n$ au rang $n + 1$.',
z ? `$u_1 = 3 \\times ${c} = ${3 * c}$ et $u_2 = 2 \\times ${3 * c} = ${6 * c}$.` : `$u_2 = ${1 + k} \\times ${c} = ${(1 + k) * c}$.`,
`Les quotients se simplifient en chaîne : $u_n = ${cf}${chaine} = ${cf}${prodF}$. Hérédité : $${rap} \\times ${cf}${prodF} = ${cf}${suiv}$, et l'initialisation $u_${n0} = ${c}$ est vraie. En développant, $u_n = ${pol}$.`,
{ instruction: co.length === 2 ? 'Saisir la réponse sous la forme (a;b), par exemple (5/7;-4).' : 'Saisir la réponse sous la forme (a;b;c), par exemple (5/7;-4;2/9).' });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
TA1: { 1: ['_xTA1init'], 2: ['_xTA1somh'], 3: ['_xTA1maj'], 4: ['_xTA1quo'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const rd = (x, d = 6) => U.round(x, d);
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
'veto-01'(t, id) { return veto01Dedie(t, id); }
};
function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
function fracTex(p, q) { const g = gcd(p, q); return q / g === 1 ? String(p / g) : `\\dfrac{${p / g}}{${q / g}}`; }
function remplacer(q, de, vers) {
['statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { if (typeof q[k] === 'string') q[k] = q[k].replace(de, vers); });
['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map((o) => (typeof o === 'string' ? o.replace(de, vers) : o)); });
const conv = (x) => (typeof x === 'string' ? x.replace(de, vers) : x);
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: conv(x.a), m: conv(x.m) }));
return q;
}
const RETOUCHES = {};
function sansChi(q) {
const DET = '\\det(A - \\lambda I_2)';
const enLambda = (c) => c.replace(/(\\[A-Za-z]+)|X(?![A-Za-z])/g, (m, cmd) => (cmd ? m : '\\lambda '));
const math = (s) => s.replace(/\$([^$]*)\$/g, (m, c) => {
if (/^X\^2[^$]*= 0$/.test(c)) return `$${enLambda(c)}$`;
if (!/\\chi_A/.test(c) || c === '\\chi_A') return m;
const r = enLambda(c.replace(/\\chi_A\(X\) = \\det\(XI_2 - A\)/g, DET).replace(/\\chi_A\(X\)/g, DET));
return `$${r}$`;
});
const texte = (s) => (typeof s !== 'string' ? s : math(s)
.replace(/\$\\chi_A\$/g, `le polynôme $${DET}$`)
.replace(/Polynôme caractéristique/g, `Polynôme $${DET}$`)
.replace(/le polynôme caractéristique/g, `le polynôme $${DET}$`)
.replace(/polynôme caractéristique/g, `polynôme $${DET}$`)
.replace(/ de le polynôme /g, ' du polynôme '));
const message = (m) => {
if (typeof m !== 'string') return m;
const r = texte(m.replace('développer $\\det(XI_2 - A)$, où les coefficients diagonaux deviennent $X - a_{11}$ et $X - a_{22}$', `développer $${DET}$, où les coefficients diagonaux deviennent $a_{11} - \\lambda$ et $a_{22} - \\lambda$`)
.replace('dans $\\det(XI_2 - A)$, les coefficients diagonaux de $A$ sont retranchés de $X$', 'le terme en $\\lambda$ vient du produit $(a_{11} - \\lambda)(a_{22} - \\lambda)$')
.replace('$c = \\chi_A(0) = \\det(-A)$, et la matrice est de taille $2$', 'c\'est la valeur du polynôme pour $\\lambda = 0$')
.replace('le terme constant du polynôme caractéristique est $\\det(-A)$, pour une matrice de taille $2$', 'c\'est la valeur du polynôme pour $\\lambda = 0$')
.replace(/(à|avec|sont) la trace(?![a-z])/g, '$1 la somme des coefficients diagonaux'));
return /\\operatorname\{tr\}|\\mathrm\{Tr\}/.test(r) ? `${r} Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.` : r;
};
['title', 'skill', 'statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { q[k] = texte(q[k]); });
['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map(texte); });
if (q.fautes) q.fautes = q.fautes.map((x) => ({ ...x, a: texte(x.a), m: message(x.m) }));
remplacer(q, '(trace et déterminant)', `: ce sont les racines du polynôme $${DET}$`);
remplacer(q, /\\operatorname\{tr\}/g, '\\mathrm{Tr}');
['hint1', 'hint2'].filter((k) => /\\mathrm\{Tr\}/.test(q[k])).slice(0, 1).forEach((k) => { q[k] += ' Ici, $\\mathrm{Tr}(A)$ désigne la somme des coefficients diagonaux de $A$.'; });
if (!/\\det\(A - \\lambda I_2\)/.test(q.statement)) q.statement = `On rappelle que $\\lambda$ est valeur propre de $A$ si et seulement si $${DET} = 0$.\n` + q.statement;
return q;
}
if (RETOUCHES['veto-09']) ['Polynôme caractéristique d\'une matrice 2x2', 'Polynôme caractéristique d\'une matrice 2×2', 'Valeurs propres d\'une matrice 2×2',
'Valeurs propres d\'une matrice 2x2', 'Spectre d\'un polynôme en A',
'Critère de diagonalisabilité'].forEach((t) => { RETOUCHES['veto-09'][t] = sansChi; });
function fracS(p, q) { return p < 0 ? `-${fracTex(-p, q)}` : fracTex(p, q); }
const virg = (x) => D(x, 6);
function veto01Dedie(t, id) {
const FAM = {
1: ['partieEntiere', 'injSurj'],
2: ['partieEntiere', 'equationPE', 'multiples', 'bornes', 'injSurj'],
3: ['equationPE', 'multiples', 'bornes', 'injSurj'],
4: ['bornes', 'multiples']
};
const fam = pick(FAM[t] || FAM[2]);
const H1PE = 'Par définition, $\\lfloor x \\rfloor$ est l\'unique entier $n$ tel que $n \\leq x < n + 1$.';
if (fam === 'partieEntiere') {
const v = t === 1 ? pick(['frac', 'dec']) : pick(['frac', 'dec', 'rac']);
let x, xTex, h2, just;
if (v === 'frac') {
let p, q;
do { q = R(3, 9); p = R(-60, 60); } while (p % q === 0 || Math.abs(p) < q);
const g = gcd(p, q); p /= g; q /= g;
x = p / q; xTex = fracS(p, q);
const f = Math.floor(x);
h2 = `Encadre $${p}$ entre deux multiples consécutifs de $${q}$.`;
const par = (z) => (z < 0 ? `(${z})` : String(z));
just = `$${par(f)} \\times ${q} = ${f * q} \\leq ${p} < ${(f + 1) * q} = ${par(f + 1)} \\times ${q}$, donc en divisant par $${q} > 0$ : $${f} \\leq ${xTex} < ${f + 1}$.`;
} else if (v === 'dec') {
const s = pick([1, -1]);
x = rd(s * (R(1, 12) + R(1, 9) / 10)); xTex = virg(x);
const f = Math.floor(x);
h2 = s < 0 ? 'Pour un réel négatif non entier, la partie entière ne s\'obtient pas en effaçant les décimales : par exemple $\\lfloor -0{,}5 \\rfloor = -1$, car $-1 \\leq -0{,}5 < 0$.' : 'Repère les deux entiers consécutifs entre lesquels se trouve ce nombre.';
just = `$${f} \\leq ${xTex} < ${f + 1}$.`;
} else {
let n;
do { n = R(5, 150); } while (Number.isInteger(Math.sqrt(n)));
const k = Math.floor(Math.sqrt(n)), s = pick([1, -1]);
x = s * Math.sqrt(n); xTex = `${s < 0 ? '-' : ''}\\sqrt{${n}}`;
h2 = `Encadre $${n}$ entre deux carrés d'entiers consécutifs.`;
const enc = `$${k}^{2} = ${k * k} < ${n} < ${(k + 1) ** 2} = ${k + 1}^{2}$, donc $${k} < \\sqrt{${n}} < ${k + 1}$`;
just = s > 0 ? `${enc}.` : `${enc}, puis $${-k - 1} < -\\sqrt{${n}} < ${-k}$.`;
}
const f = Math.floor(x);
return Q(id, t, 'Partie entière d\'un réel', 'Calculer la partie entière d\'un réel',
`Calculer la partie entière $\\left\\lfloor ${xTex} \\right\\rfloor$.`,
`$${f}$`, [`$${f + 1}$`, `$${f - 1}$`, `$${Math.trunc(x) === f ? f + 2 : Math.trunc(x)}$`, `$${-f}$`],
H1PE, h2,
`${just}\nL'entier $${f}$ vérifie $${f} \\leq ${xTex} < ${f} + 1$ : par définition, $\\left\\lfloor ${xTex} \\right\\rfloor = ${f}$.`,
String(f));
}
if (fam === 'equationPE') {
const a = R(2, 5) * (t >= 3 && Math.random() < 0.5 ? -1 : 1), b = R(-5, 5), m = R(-4, 8);
const axb = U.poly([[a, 'x'], [b, '']]);
const itv = (lo, hi, g, d) => `$x \\in \\left${g}${lo} ; ${hi}\\right${d}$`;
let ans, dis, etape;
if (a > 0) {
const lo = fracS(m - b, a), hi = fracS(m + 1 - b, a);
ans = itv(lo, hi, '[', '[');
dis = [itv(lo, hi, '[', ']'), itv(lo, hi, ']', ']'), itv(fracS(m + b, a), fracS(m + 1 + b, a), '[', '['), itv(lo, fracS(m - b + a, a), '[', '[')];
etape = `${b === 0 ? '' : `$${m - b} \\leq ${a}x < ${m + 1 - b}$, puis, `}en divisant par $${a} > 0$ : $${lo} \\leq x < ${hi}$.`;
} else {
const lo = fracS(b - m - 1, -a), hi = fracS(b - m, -a);
ans = itv(lo, hi, ']', ']');
dis = [itv(lo, hi, '[', '['), itv(fracS(m - b, -a), fracS(m + 1 - b, -a), '[', '['), itv(lo, hi, '[', ']'), itv(fracS(-m - 1 - b, -a), fracS(-m - b, -a), ']', ']')];
etape = `$${m - b} \\leq ${a}x < ${m + 1 - b}$, puis, en divisant par $${a} < 0$, ce qui change le sens des inégalités : $${lo} < x \\leq ${hi}$.`;
}
return Q(id, t, 'Équation avec une partie entière', 'Résoudre une équation faisant intervenir la partie entière',
`Résoudre dans $\\mathbb{R}$ l'équation $\\lfloor ${axb} \\rfloor = ${m}$.`,
ans, dis,
`${H1PE} Traduis l'équation par un encadrement de $${axb}$.`,
`L'équation équivaut à $${m} \\leq ${axb} < ${m + 1}$.`,
`Comme $${m}$ est un entier, $\\lfloor ${axb} \\rfloor = ${m} \\iff ${m} \\leq ${axb} < ${m + 1}$, c'est-à-dire ${etape}\nL'ensemble des solutions est donc ${ans.replace('x \\in ', '')}.`,
null);
}
if (fam === 'multiples') {
const v = t === 2 ? 'simple' : t === 3 ? pick(['simple', 'entre']) : pick(['entre', 'union']);
const H1 = 'Les multiples de $d$ compris entre $1$ et $N$ sont $d, 2d, \\ldots, kd$, où $k$ est le plus grand entier tel que $kd \\leq N$ : exprime $k$ avec une partie entière.';
if (v === 'simple') {
const d = R(3, 13); let N;
do { N = R(100, 999); } while (N % d === 0);
const k = Math.floor(N / d);
return Q(id, t, 'Compter des multiples', 'Dénombrer des multiples à l\'aide de la partie entière',
`Les $${N}$ souris d'un élevage sont numérotées de $1$ à $${N}$. On contrôle celles dont le numéro est un multiple de $${d}$. Combien de souris sont contrôlées ?`,
`$${k}$`, [`$${k + 1}$`, `$${k - 1}$`, `$${Math.round(N / d)}$`, `$${N - k}$`],
H1, `Il s'agit du plus grand entier $k$ tel que $k \\leq \\dfrac{${N}}{${d}}$.`,
`Les multiples de $${d}$ compris entre $1$ et $${N}$ sont les nombres $${d}k$, où $k$ est un entier tel que $k \\geq 1$ et $${d}k \\leq ${N}$, c'est-à-dire $k \\leq \\dfrac{${N}}{${d}}$. Le nombre de multiples est donc $\\left\\lfloor \\dfrac{${N}}{${d}} \\right\\rfloor = ${k}$, car $${d} \\times ${k} = ${d * k} \\leq ${N} < ${d * (k + 1)} = ${d} \\times ${k + 1}$.\n**${k} souris** sont contrôlées.`,
String(k));
}
if (v === 'entre') {
const d = R(3, 12), A = R(50, 300), B = A + R(100, 600);
const kB = Math.floor(B / d), kA = Math.floor((A - 1) / d), n = kB - kA;
return Q(id, t, 'Multiples dans un intervalle d\'entiers', 'Dénombrer des multiples à l\'aide de la partie entière',
`Combien y a-t-il de multiples de $${d}$ parmi les entiers compris entre $${A}$ et $${B}$ (inclus) ?`,
`$${n}$`, [`$${n + 1}$`, `$${n - 1}$`, `$${Math.floor((B - A) / d)}$`, `$${kB}$`],
`${H1} Compte ensuite les multiples de $${d}$ entre $1$ et $${B}$, puis retire ceux compris entre $1$ et $${A - 1}$.`,
`Entre $1$ et $${B}$, il y a $\\left\\lfloor \\dfrac{${B}}{${d}} \\right\\rfloor$ multiples de $${d}$ ; entre $1$ et $${A - 1}$, il y en a $\\left\\lfloor \\dfrac{${A - 1}}{${d}} \\right\\rfloor$.`,
`Entre $1$ et $${B}$ : $\\left\\lfloor \\dfrac{${B}}{${d}} \\right\\rfloor = ${kB}$ multiples de $${d}$. Entre $1$ et $${A - 1}$ : $\\left\\lfloor \\dfrac{${A - 1}}{${d}} \\right\\rfloor = ${kA}$. Les multiples compris entre $${A}$ et $${B}$ sont donc au nombre de $${kB} - ${kA} = ${n}$.`,
String(n));
}
const [d1, d2] = pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [5, 7]]);
const N = R(200, 2000), p = d1 * d2;
const n1 = Math.floor(N / d1), n2 = Math.floor(N / d2), n12 = Math.floor(N / p), n = n1 + n2 - n12;
return Q(id, t, 'Multiples de l\'un ou de l\'autre', 'Dénombrer une réunion avec la partie entière',
`Combien d'entiers compris entre $1$ et $${N}$ sont multiples de $${d1}$ ou de $${d2}$ ?`,
`$${n}$`, [`$${n1 + n2}$`, `$${n1 + n2 - 2 * n12}$`, `$${n1 * n2 === n ? n + 1 : n - 1}$`, `$${n + n12}$`],
'Utilise le cardinal d\'une réunion, $\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B)$, et compte chaque ensemble de multiples avec une partie entière.',
`Un entier est multiple de $${d1}$ et de $${d2}$ si et seulement s'il est multiple de $${p}$.`,
`Soit $A$ (resp. $B$) l'ensemble des multiples de $${d1}$ (resp. $${d2}$) entre $1$ et $${N}$. $\\text{Card}(A) = \\left\\lfloor \\dfrac{${N}}{${d1}} \\right\\rfloor = ${n1}$, $\\text{Card}(B) = \\left\\lfloor \\dfrac{${N}}{${d2}} \\right\\rfloor = ${n2}$ et $A \\cap B$ est l'ensemble des multiples de $${p}$ : $\\text{Card}(A \\cap B) = \\left\\lfloor \\dfrac{${N}}{${p}} \\right\\rfloor = ${n12}$.\nDonc $\\text{Card}(A \\cup B) = ${n1} + ${n2} - ${n12} = ${n}$.`,
String(n));
}
if (fam === 'bornes') {
const v = t === 2 ? pick(['moins', 'plus', 'itv']) : t === 3 ? pick(['moins', 'plus', 'homo']) : pick(['homo', 'alterne']);
let ens, quoi, val, atteinte, autre, h2, sol;
if (v === 'moins' || v === 'plus') {
const a = R(-5, 6), b = R(1, 6), s = v === 'moins' ? -1 : 1;
ens = `A = \\left\\{${a === 0 ? (s < 0 ? '-' : '') : `${a} ${s < 0 ? '-' : '+'} `}\\dfrac{${b}}{n} : n \\in \\mathbb{N}^{*}\\right\\}`;
const un = `u_n = ${a === 0 ? (s < 0 ? '-' : '') : `${a} ${s < 0 ? '-' : '+'} `}\\dfrac{${b}}{n}`;
const ext = a + s * b;
quoi = pick(['sup', 'inf']);
const croiss = s < 0 ? 'croissante' : 'décroissante';
h2 = `La suite $(u_n)$ définie par $${un}$ est ${croiss} et tend vers $${a}$.`;
if ((quoi === 'sup') === (s < 0)) { val = a; atteinte = false; autre = ext; } else { val = ext; atteinte = true; autre = a; }
sol = `Posons $${un}$ pour $n \\geq 1$ : $n \\mapsto \\dfrac{${b}}{n}$ est décroissante, donc $(u_n)$ est ${croiss}, de premier terme $u_1 = ${ext}$ et de limite $${a}$. `
+ (s < 0
? `Ainsi $${ext} \\leq u_n < ${a}$ pour tout $n$. `
: `Ainsi $${a} < u_n \\leq ${ext}$ pour tout $n$. `)
+ (atteinte
? `$${ext} = u_1$ appartient à $A$ et ${quoi === 'sup' ? 'majore' : 'minore'} $A$ : c'est le ${quoi === 'sup' ? 'plus grand' : 'plus petit'} élément, donc $\\${quoi} A = ${ext}$, atteinte.`
: `$${a}$ ${quoi === 'sup' ? 'majore' : 'minore'} $A$ ; pour tout $\\varepsilon > 0$, il existe $n$ tel que $u_n ${quoi === 'sup' ? '>' : '<'} ${a} ${quoi === 'sup' ? '-' : '+'} \\varepsilon$ (car $u_n \\to ${a}$), donc aucun ${quoi === 'sup' ? 'majorant' : 'minorant'} n'est ${quoi === 'sup' ? 'plus petit' : 'plus grand'} que $${a}$ : $\\${quoi} A = ${a}$. Elle n'est pas atteinte, car $u_n \\neq ${a}$ pour tout $n$.`);
} else if (v === 'itv') {
const a = R(-6, 2), b = a + R(2, 7);
ens = `A = [${a} ; ${b}[`;
quoi = pick(['sup', 'inf']);
if (quoi === 'sup') { val = b; atteinte = false; autre = a; } else { val = a; atteinte = true; autre = b; }
h2 = quoi === 'sup' ? `$${b}$ majore $A$ ; un réel $M < ${b}$ peut-il majorer $A$ ?` : `$${a}$ appartient-il à $A$ ?`;
sol = quoi === 'sup'
? `$${b}$ majore $A$. Si $M < ${b}$, le réel $\\max\\left(${a}, \\dfrac{M ${b < 0 ? '-' : '+'} ${Math.abs(b)}}{2}\\right)$ appartient à $A$ et dépasse $M$, donc $M$ ne majore pas $A$ : $\\sup A = ${b}$. Elle n'est pas atteinte, car $${b} \\notin A$ ; $A$ n'a pas de plus grand élément.`
: `$${a}$ minore $A$ et appartient à $A$ : c'est le plus petit élément de $A$, donc $\\inf A = ${a}$, atteinte.`;
} else if (v === 'homo') {
let p, q;
do { p = R(-4, 6); q = R(-6, 8); } while (p === q);
const croiss = q < p;
ens = `A = \\left\\{\\dfrac{${U.poly([[p, 'n'], [q, '']]) || '0'}}{n + 1} : n \\in \\mathbb{N}\\right\\}`;
const c = q - p;
const un = `u_n = ${p === 0 ? '' : `${p} ${c < 0 ? '-' : '+'} `}${p === 0 && c < 0 ? '-' : ''}\\dfrac{${Math.abs(c)}}{n + 1}`;
quoi = pick(['sup', 'inf']);
h2 = `Écris $\\dfrac{${U.poly([[p, 'n'], [q, '']]) || '0'}}{n + 1}$ sous la forme $${p} + \\dfrac{c}{n + 1}$ et étudie le sens de variation.`;
if ((quoi === 'inf') === croiss) { val = q; atteinte = true; autre = p; } else { val = p; atteinte = false; autre = q; }
sol = `Pour $n \\in \\mathbb{N}$, $${un}$. La suite $(u_n)$ est ${croiss ? 'croissante' : 'décroissante'}, de premier terme $u_0 = ${q}$ et de limite $${p}$ : `
+ (croiss ? `$${q} \\leq u_n < ${p}$` : `$${p} < u_n \\leq ${q}$`) + ' pour tout $n$. '
+ (atteinte
? `$${q} = u_0$ appartient à $A$ et ${quoi === 'sup' ? 'majore' : 'minore'} $A$ : c'est le ${quoi === 'sup' ? 'plus grand' : 'plus petit'} élément, donc $\\${quoi} A = ${q}$, atteinte.`
: `$${p}$ ${quoi === 'sup' ? 'majore' : 'minore'} $A$, et comme $u_n \\to ${p}$, aucun réel ${quoi === 'sup' ? 'strictement inférieur' : 'strictement supérieur'} à $${p}$ ne ${quoi === 'sup' ? 'majore' : 'minore'} $A$ : $\\${quoi} A = ${p}$. Elle n'est pas atteinte, car $u_n \\neq ${p}$ pour tout $n$.`);
} else {
const a = R(1, 4), b = R(1, Math.min(5, 4 * a - 1));
ens = `A = \\left\\{${a === 1 ? '' : a}(-1)^{n} + \\dfrac{${b}}{n} : n \\in \\mathbb{N}^{*}\\right\\}`;
quoi = pick(['sup', 'inf']);
const maxi = fracS(2 * a + b, 2);
if (quoi === 'sup') { val = maxi; atteinte = true; autre = a; } else { val = -a; atteinte = false; autre = b - a; }
h2 = 'Sépare les rangs pairs et les rangs impairs, puis étudie chacune des deux sous-suites.';
sol = `Pour $n = 2p$ pair, $u_{2p} = ${a} + \\dfrac{${b}}{2p}$ décroît de $u_2 = ${maxi}$ vers $${a}$. Pour $n = 2p + 1$ impair, $u_{2p+1} = ${-a} + \\dfrac{${b}}{2p + 1}$ décroît de $u_1 = ${b - a}$ vers $${-a}$, en restant strictement supérieur à $${-a}$. `
+ `Comme $${b - a} < ${maxi}$, on a $${-a} < u_n \\leq ${maxi}$ pour tout $n \\geq 1$. `
+ (quoi === 'sup'
? `$${maxi} = u_2$ appartient à $A$ et le majore : $\\sup A = ${maxi}$, atteinte (plus grand élément).`
: `$${-a}$ minore $A$, et comme $u_{2p+1} \\to ${-a}$, aucun réel strictement supérieur à $${-a}$ ne minore $A$ : $\\inf A = ${-a}$. Elle n'est pas atteinte.`);
}
const B = quoi === 'sup' ? '\\sup' : '\\inf';
const opt = (x, att) => `$${B} A = ${x}$, ${att ? 'atteinte' : 'non atteinte'}`;
const pas = quoi === 'sup' ? '$A$ n\'est pas majorée' : '$A$ n\'est pas minorée';
const ditAtt = (x, att) => (att ? `« Atteinte » veut dire que $${x}$ est l'un des éléments de $A$. Lequel ?` : `« Non atteinte » veut dire que $${x}$ n'est pas un élément de $A$. Cherche s'il en est un.`);
const ditAutre = `$${autre}$ ne ${quoi === 'sup' ? 'majore' : 'minore'} pas $A$ : trouve un élément de $A$ plus ${quoi === 'sup' ? 'grand' : 'petit'}.`;
const ditPas = `Cela voudrait dire que $A$ contient des nombres aussi ${quoi === 'sup' ? 'grands' : 'petits'} qu'on veut. Trouves-tu un élément ${quoi === 'sup' ? 'plus grand que $1\\,000$' : 'plus petit que $-1\\,000$'} ?`;
return Q(id, t, quoi === 'sup' ? 'Borne supérieure d\'une partie de R' : 'Borne inférieure d\'une partie de R', 'Déterminer une borne et dire si elle est atteinte',
`On considère $${ens}$. Déterminer $${B} A$ et préciser si elle est atteinte (c'est-à-dire si elle appartient à $A$).`,
opt(val, atteinte), [[opt(val, !atteinte), ditAtt(val, !atteinte)], [opt(autre, !atteinte), ditAutre], [opt(autre, atteinte), ditAutre], [pas, ditPas]],
`${quoi === 'sup' ? 'La borne supérieure est le plus petit des majorants' : 'La borne inférieure est le plus grand des minorants'} ; elle est atteinte si elle appartient à $A$. Pour un ensemble de valeurs d'une suite, étudie son sens de variation et sa limite.`,
h2, sol, null);
}
const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]), b = R(-6, 6), c = R(1, 6);
const P = '[0 ; +\\infty[', Rr = '\\mathbb{R}';
const affine = U.poly([[a, 'x'], [b, '']]);
const CAS = [
['x^{2}', Rr, Rr, 'ni', 'Compare $f(-1)$ et $f(1)$, puis cherche un antécédent de $-1$.', '$f(-1) = f(1) = 1$ : $f$ n\'est pas injective. Un carré est positif, donc $-1$ n\'a pas d\'antécédent : $f$ n\'est pas surjective.'],
['x^{2}', Rr, P, 'surj', 'Compare $f(-1)$ et $f(1)$ ; pour $y \\geq 0$, pense à $\\sqrt{y}$.', '$f(-1) = f(1)$ : $f$ n\'est pas injective. Tout $y \\geq 0$ s\'écrit $y = (\\sqrt{y})^{2}$ : $f$ est surjective.'],
['x^{2}', P, Rr, 'inj', 'Étudie la monotonie de $f$ sur $[0 ; +\\infty[$, puis cherche un antécédent de $-1$.', '$f$ est strictement croissante sur $[0 ; +\\infty[$, donc injective. $-1$ n\'a pas d\'antécédent (un carré est positif) : $f$ n\'est pas surjective.'],
['x^{2}', P, P, 'bij', 'Pour $y \\geq 0$, combien de réels $x \\geq 0$ vérifient $x^{2} = y$ ?', 'Pour tout $y \\geq 0$, l\'équation $x^{2} = y$ a une unique solution $x \\geq 0$, à savoir $\\sqrt{y}$ : $f$ est bijective, de réciproque $y \\mapsto \\sqrt{y}$.'],
['e^{x}', Rr, Rr, 'inj', 'Étudie la monotonie de $\\exp$, puis cherche un antécédent de $-1$.', '$\\exp$ est strictement croissante, donc injective. Comme $e^{x} > 0$, $-1$ n\'a pas d\'antécédent : $f$ n\'est pas surjective.'],
['e^{x}', Rr, ']0 ; +\\infty[', 'bij', 'Pour $y > 0$, résous $e^{x} = y$.', 'Pour tout $y > 0$, l\'équation $e^{x} = y$ a pour unique solution $x = \\ln y$ : $f$ est bijective, de réciproque $\\ln$.'],
['\\ln x', ']0 ; +\\infty[', Rr, 'bij', 'Pour $y \\in \\mathbb{R}$, résous $\\ln x = y$.', 'Pour tout réel $y$, l\'équation $\\ln x = y$ a pour unique solution $x = e^{y}$ : $f$ est bijective, de réciproque $\\exp$.'],
['x^{3}', Rr, Rr, 'bij', 'Étudie la monotonie, la continuité et les limites de $f$ en $-\\infty$ et en $+\\infty$.', '$f$ est continue et strictement croissante sur $\\mathbb{R}$, de limites $-\\infty$ et $+\\infty$ : d\'après le théorème de la bijection, $f$ est une bijection de $\\mathbb{R}$ sur $\\mathbb{R}$.'],
[affine, Rr, Rr, 'bij', `Pour $y \\in \\mathbb{R}$, résous $${affine} = y$.`, `Pour tout réel $y$, l'équation $${affine} = y$ a pour unique solution $x = \\dfrac{${b === 0 ? 'y' : `y ${b < 0 ? '+' : '-'} ${Math.abs(b)}`}}{${a}}$ : $f$ est bijective.`],
['\\dfrac{1}{x}', ']0 ; +\\infty[', Rr, 'inj', 'Étudie la monotonie de $f$ sur $]0 ; +\\infty[$, puis le signe de ses valeurs.', '$f$ est strictement décroissante sur $]0 ; +\\infty[$, donc injective. Ses valeurs sont strictement positives, donc $-1$ n\'a pas d\'antécédent : $f$ n\'est pas surjective.'],
['\\dfrac{1}{x}', '\\mathbb{R}^{*}', '\\mathbb{R}^{*}', 'bij', 'Pour $y \\neq 0$, résous $\\dfrac{1}{x} = y$.', 'Pour tout $y \\neq 0$, l\'équation $\\dfrac{1}{x} = y$ a pour unique solution $x = \\dfrac{1}{y}$ : $f$ est bijective et elle est sa propre réciproque.'],
['|x|', Rr, Rr, 'ni', 'Compare $f(-1)$ et $f(1)$, puis cherche un antécédent de $-1$.', '$f(-1) = f(1) = 1$ : $f$ n\'est pas injective. Une valeur absolue est positive, donc $-1$ n\'a pas d\'antécédent : $f$ n\'est pas surjective.'],
['|x|', Rr, P, 'surj', 'Compare $f(-1)$ et $f(1)$ ; pour $y \\geq 0$, cherche un antécédent.', '$f(-1) = f(1)$ : $f$ n\'est pas injective. Tout $y \\geq 0$ vérifie $|y| = y$ : $f$ est surjective.'],
['\\cos x', Rr, '[-1 ; 1]', 'surj', 'Compare $f(0)$ et $f(2\\pi)$ ; quelles valeurs prend $\\cos$ sur $[0 ; \\pi]$ ?', '$\\cos 0 = \\cos 2\\pi$ : $f$ n\'est pas injective. $\\cos$ est continue sur $[0 ; \\pi]$, avec $\\cos 0 = 1$ et $\\cos \\pi = -1$ : par le théorème des valeurs intermédiaires, tout $y \\in [-1 ; 1]$ a un antécédent, donc $f$ est surjective.'],
['\\cos x', '[0 ; \\pi]', '[-1 ; 1]', 'bij', 'Étudie la monotonie et la continuité de $\\cos$ sur $[0 ; \\pi]$.', '$\\cos$ est continue et strictement décroissante sur $[0 ; \\pi]$, avec $\\cos 0 = 1$ et $\\cos \\pi = -1$ : d\'après le théorème de la bijection, $f$ est bijective, de réciproque $\\arccos$.'],
['\\sin x', '\\left[-\\dfrac{\\pi}{2} ; \\dfrac{\\pi}{2}\\right]', '[-1 ; 1]', 'bij', 'Étudie la monotonie et la continuité de $\\sin$ sur $\\left[-\\dfrac{\\pi}{2} ; \\dfrac{\\pi}{2}\\right]$.', '$\\sin$ est continue et strictement croissante sur $\\left[-\\dfrac{\\pi}{2} ; \\dfrac{\\pi}{2}\\right]$, de $-1$ à $1$ : d\'après le théorème de la bijection, $f$ est bijective, de réciproque $\\arcsin$.'],
['\\sin x', Rr, Rr, 'ni', 'Compare $f(0)$ et $f(\\pi)$, puis cherche un antécédent de $2$.', '$\\sin 0 = \\sin \\pi = 0$ : $f$ n\'est pas injective. $|\\sin x| \\leq 1$, donc $2$ n\'a pas d\'antécédent : $f$ n\'est pas surjective.'],
[`x^{2} + ${c}`, Rr, `[${c} ; +\\infty[`, 'surj', `Compare $f(-1)$ et $f(1)$ ; pour $y \\geq ${c}$, pense à $\\sqrt{y - ${c}}$.`, `$f(-1) = f(1)$ : $f$ n'est pas injective. Pour $y \\geq ${c}$, $f\\left(\\sqrt{y - ${c}}\\right) = y$ : $f$ est surjective.`],
[`x^{2} + ${c}`, P, `[${c} ; +\\infty[`, 'bij', `Pour $y \\geq ${c}$, combien de réels $x \\geq 0$ vérifient $x^{2} + ${c} = y$ ?`, `Pour tout $y \\geq ${c}$, l'équation $x^{2} + ${c} = y$ a une unique solution $x \\geq 0$, à savoir $\\sqrt{y - ${c}}$ : $f$ est bijective.`],
[`e^{x} + ${c}`, Rr, Rr, 'inj', `Étudie la monotonie de $f$, puis cherche un antécédent de $${c}$.`, `$f$ est strictement croissante, donc injective. Comme $e^{x} > 0$, $f(x) > ${c}$ : $${c}$ n'a pas d'antécédent, et $f$ n'est pas surjective.`]
];
const [expr, E, F, nat, h2, sol] = pick(CAS);
const NAT = { inj: 'Injective mais non surjective', surj: 'Surjective mais non injective', bij: 'Bijective', ni: 'Ni injective ni surjective' };
const estInj = (k) => k === 'inj' || k === 'bij', estSurj = (k) => k === 'surj' || k === 'bij';
const dit = (k) => (estInj(k) !== estInj(nat)
? (estInj(k) ? `Revois l'injectivité : cherche deux éléments distincts de l'ensemble de départ, $${E}$, qui ont la même image.`
: `Pour affirmer que $f$ n'est pas injective, il faut deux éléments distincts de $${E}$ qui ont la même image. En trouves-tu ?`)
: (estSurj(k) ? `Revois la surjectivité : cherche un élément de l'ensemble d'arrivée, $${F}$, qui n'a pas d'antécédent.`
: `Pour affirmer que $f$ n'est pas surjective, il faut un élément de $${F}$ sans antécédent. En trouves-tu un ?`));
return Q(id, t, 'Injection, surjection, bijection', 'Reconnaître une application injective, surjective ou bijective',
`On considère l'application $f : ${E} \\to ${F}$, $x \\mapsto ${expr}$. Cette application est :`,
NAT[nat], Object.keys(NAT).filter((k) => k !== nat).map((k) => [NAT[k], dit(k)]),
'Injective : deux éléments distincts de l\'ensemble de départ ont des images distinctes. Surjective : tout élément de l\'ensemble d\'arrivée a au moins un antécédent. La réponse dépend des ensembles de départ et d\'arrivée.',
h2, `${sol}\nConclusion : ${NAT[nat].toLowerCase()}.`, null);
}
const REMPLACES = {};
const SOURCES = {
'veto-01': { sup: ['L1-LOG', 'capes-15'], lyc: ['TA1', 'TS3'] }
};
const EXCLUDED = {};
const AUTORISES = {
'veto-01': [
'Anagrammes', 'Au moins un élément d\'une catégorie', 'Bijection réciproque d\'une homographie', 'Bijectivité d\'une application',
'Bijectivité et contre-exemples', 'Cardinal du complémentaire d\'une réunion', 'Cardinal d\'une réunion', 'Chemins dans un quadrillage',
'Choix d\'un comité (combinaisons)', 'Classements et arrangements', 'Codes mixtes', 'Coefficient d\'un développement',
'Comité avec contrainte', 'Conjecturer puis démontrer une formule explicite', 'Délégation avec contrainte',
'Hérédité de l\'inégalité de Bernoulli', 'Image directe d\'un intervalle', 'Initialisation : rang de départ d\'une récurrence',
'Injectivité de la fonction exponentielle', 'Injectivité d\'une fonction affine', 'Injectivité d\'une fonction polynomiale',
'Injectivité d\'une fonction rationnelle', 'Injectivité d\'un polynôme du second degré', 'Injectivité et valeur absolue',
'Injectivité sur un domaine restreint', 'Listes sans répétition (arrangements)', 'Lois de De Morgan sur un exemple', 'Mains de cartes',
'Négation d\'une assertion quantifiée', 'Nombre d\'applications entre ensembles finis', 'Nombre de combinaisons', 'Nombre de k-uplets',
'Nombre de listes avec répétitions', 'Nombre de parties à p éléments', 'Nombre de parties d\'un ensemble fini',
'Nombre d\'injections entre ensembles finis', 'Nombres entiers et chiffres', 'Opérations ensemblistes sur un ensemble fini',
'Parties contenant deux éléments donnés', 'Parties contenant un élément donné', 'Parties de cardinal pair', 'Parties d\'un ensemble',
'Parties évitant un élément donné', 'Récurrence et divisibilité', 'Relation de Pascal', 'Somme binomiale',
'Surjections sur un ensemble à deux éléments', 'Surjectivité de la fonction cube', 'Surjectivité de la fonction exponentielle',
'Surjectivité d\'une application affine', 'Surjectivité d\'une fonction homographique', 'Surjectivité d\'une fonction trigonométrique',
'Surjectivité d\'un polynôme du second degré', 'Surjectivité sur un codomaine restreint', 'Tirages dans une urne'
]
};
const TITRES = {
'Valeurs propres d\'une matrice 2x2': 'Valeurs propres d\'une matrice 2×2',
'Valeur propre associée à un vecteur': 'Valeur propre associée à un vecteur propre',
'Dimension d\'un sous-espace de polynômes $\\mathbb{R}_n[X]$': 'Dimension d\'un sous-espace de polynômes',
'Application de dérivation concrète sur $\\mathbb{R}_2[X]$': 'Application de dérivation sur $\\mathbb{R}_2[X]$',
'Calcul concret de l\'image d\'un vecteur par une application linéaire': 'Image d\'un vecteur par une application linéaire',
'Détection concrète de non-linéarité': 'Reconnaître une application non linéaire',
'Théorème du rang appliqué à un exemple concret': 'Théorème du rang sur un exemple',
'Inverse d\'une matrice triangulaire unipotente 3x3': 'Inverse d\'une matrice triangulaire de diagonale 1',
'Puissance n-ième d\'une matrice triangulaire unipotente': 'Puissance n-ième d\'une matrice triangulaire',
'Théorème du cardinal : Famille de 4 vecteurs dans $\\mathbb{R}^3$': 'Famille de quatre vecteurs dans $\\mathbb{R}^3$'
};
function harmoniser(q) {
q.title = (TITRES[q.title] || q.title).replace(/^Polynôme \$\\det\(A - \\lambda I_2\)\$ d'une matrice 2x2$/, 'Polynôme $\\det(A - \\lambda I_2)$ d\'une matrice 2×2')
.replace(/\b([23])x([23])\b/g, '$1×$2')
.replace(/^Caractérisation d'un SEV : (.)/, (m, c) => `Sous-espace vectoriel ou non : ${c.toLowerCase()}`);
remplacer(q, /\{\}\^t\s?([A-Z])(?![A-Za-z])/g, '$1^{T}');
remplacer(q, /(^|[^A-Za-zÀ-ÿ$\\{])(DOIT|TOUJOURS|JAMAIS|PAS|FINIE|FINI|UNIQUEMENT)(?![A-Za-zÀ-ÿ])/g, (m, a, w) => a + w.toLowerCase());
remplacer(q, ' stricte (nilpotente)', ', de diagonale nulle');
remplacer(q, ', d\'où la nilpotence', '');
remplacer(q, /la matrice est nilpotente d'indice \d+ et triangulaire supérieure stricte/, 'la matrice est triangulaire supérieure, de diagonale nulle');
remplacer(q, 'le noyau de la forme linéaire', 'le noyau de l\'application linéaire');
remplacer(q, ' (point d\'inflexion)', '');
if (typeof q.skill === 'string') q.skill = q.skill.replace('avec matrice nilpotente', 'où une puissance de $N$ est nulle').replace('Décomposer en éléments simples', 'Écrire le terme général comme une différence');
if (typeof q.solution === 'string') q.solution = q.solution.replace(/ Attention : (?:pour estimer la variance d'une population, on divise par \$n - 1\$ et non par \$n\$|l'estimateur sans biais divise par \$n - 1\$)\./, '');
return q;
}
const AUTORISES_SET = {};
Object.keys(AUTORISES).forEach((c) => { AUTORISES_SET[c] = new Set(AUTORISES[c]); });
const DEDICATED_TIERS = {};
const DED_WEIGHT = {
'veto-01': 1
};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.35, 4: 0.5 };
const api = {
VETO_SOURCES: Object.assign({}, window.MathsGenerators.VETO_SOURCES, SOURCES),
_vetoGenerate(chapterId, tier) {
const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
const src = SOURCES[chapterId] || {};
const AG = window.MathsAdvancedGenerators;
const SD = window.MathsGenerators.SANTE_DEDICATED || {};
const pool = [];
if (DEDICATED[chapterId] && (!DEDICATED_TIERS[chapterId] || DEDICATED_TIERS[chapterId].includes(t))) {
const poids = DED_WEIGHT[chapterId] || 2;
for (let i = 0; i < poids; i++) pool.push(['ded', () => DEDICATED[chapterId](t, chapterId)]);
}
if (AG) {
(src.sup || []).forEach((s) => pool.push(['sup', () => AG.generate(s, t)]));
if (t <= 2) (src.lyc || []).forEach((s) => pool.push(['lyc', () => AG.generate(s, t + 1)]));
}
(src.sante || []).filter((s) => SD[s]).forEach((s) => pool.push(['ded', () => SD[s](Math.min(4, t + 1), chapterId)]));
if (!pool.length) return null;
const exclu = EXCLUDED[chapterId];
let kind, q = null;
for (let essai = 0; essai < 40; essai++) {
const [k, fn] = pick(pool);
kind = k;
try {
q = fn();
} catch (e) {
q = null;
}
if (!q || !q.statement) return null;
const remplace = REMPLACES[chapterId] && REMPLACES[chapterId][q.title];
if (remplace) {
q = remplace(t, chapterId);
kind = 'ded';
break;
}
if ((k === 'sup' || k === 'lyc') && AUTORISES_SET[chapterId] && !AUTORISES_SET[chapterId].has(q.title)) {
q = null;
continue;
}
if (!exclu || !exclu.test([q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution].concat(q.options || []).join(' '))) break;
q = null;
}
if (!q) return null;
const retouche = kind !== 'ded' && RETOUCHES[chapterId] && RETOUCHES[chapterId][q.title];
if (retouche) q = retouche(q);
harmoniser(q);
q.chapterId = chapterId;
q.tier = t;
q.id = `${chapterId}-${kind}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
return q;
}
};
Object.keys(SOURCES).forEach((id) => {
api['generate' + id] = function (tier) {
return api._vetoGenerate(id, tier);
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
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? bornes(pick(familles[tier])(tier)) : null);
const borne1 = (s) => (typeof s === 'string' ? s.replace(/(_(?:\{[^{}]*\}|\w))\^(?:\{1\}|1(?!\d))/g, '$1^{{1}}').replace(/\bC\^1\b/g, 'C^{{1}}') : s);
const bornes = (q) => {
for (const k of ['statement', 'solution', 'hint1', 'hint2']) q[k] = borne1(q[k]);
if (q.options) q.options = q.options.map(borne1);
return q;
};
const fr = (n, d) => G.formatFraction(n, d).replace('\\frac', '\\dfrac');
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
const pm = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const total = (l) => G.roundNum(l.reduce((s, x) => s + x, 0), 8);
const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
const code = (lignes) => '\n\n```python\n' + lignes.join('\n') + '\n```\n\n';
const juger = (o) => {
const k = rnd(1, 3), carte = (v) => ([t, p]) => ({ t, v, p });
return G._multiQuestion({
titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: G.shuffle(o.vrais).slice(0, k).map(carte(true)).concat(G.shuffle(o.faux).slice(0, 4 - k).map(carte(false)))
});
};
const preuve = (o) => G._orderQuestion(Object.assign({}, o, { titre: 'Ordonner une preuve : ' + o.titre }));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const R2 = (v) => Math.round(v * 100) / 100;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const sommeConstante01 = () => {
const p = pick([0, 1, 2, 3, 5]), n = rnd(p + 6, 30), c = pick([-3, -2, 2, 3, 4, 5]);
return exo({
title: 'Somme d\'une constante', skill: 'Compter les termes d\'une somme',
statement: r`Calcule $\displaystyle S = \sum_{k=${p}}^{${n}} ${par(c)}$.`, answer: String(c * (n - p + 1)), placeholder: 'Un entier',
hint1: r`Le nombre $${c}$ ne dépend pas de $k$. Combien de fois est-il écrit dans la somme ?`,
hint2: r`Il y a $n - p + 1$ entiers $k$ tels que $p \le k \le n$ : on compte les deux bornes.`,
solution: r`L'indice $k$ prend toutes les valeurs entières de $${p}$ à $${n}$, soit $${n} - ${p} + 1 = ${n - p + 1}$ valeurs.

Le même nombre est donc ajouté $${n - p + 1}$ fois : $S = ${n - p + 1} \times ${par(c)} = ${c * (n - p + 1)}$.`
});
};
const changeIndice01 = () => {
const d = pick([-3, -2, -1, 1, 2, 3]), a = rnd(Math.max(0, -d), 5), b = rnd(12, 40);
return exo({
title: 'Bornes après un changement d\'indice', skill: 'Changer d\'indice dans une somme',
statement: r`On pose $j = k ${pm(d)}$ dans la somme $\displaystyle \sum_{k=${a}}^{${b}} u_{k ${pm(d)}}$. Elle s'écrit alors $\displaystyle \sum_{j=p}^{q} u_j$.

**Donne le couple $(p ; q)$.**${COUPLE}`, answer: `(${a + d} ; ${b + d})`, placeholder: '(p ; q)',
hint1: r`Cherche la valeur de $j$ pour la première valeur de $k$, puis pour la dernière.`, hint2: r`Ici, $p = ${a} ${pm(d)}$.`,
solution: r`Quand $k = ${a}$, $j = ${a} ${pm(d)} = ${a + d}$. Quand $k = ${b}$, $j = ${b} ${pm(d)} = ${b + d}$.

Donc $(p ; q) = (${a + d} ; ${b + d})$.

**Contrôle.** Les deux sommes ont le même nombre de termes : $${b} - ${a} + 1 = ${b - a + 1}$ et $${b + d} - ${a + d} + 1 = ${b - a + 1}$.`
});
};
const valeurAbsolue01 = () => {
const a = rnd(-6, 7, [0]), h = rnd(1, 6), large = Math.random() < 0.5, op = large ? r`\le` : '<';
return exo({
title: 'Valeur absolue et intervalle', skill: 'Traduire une inégalité avec une valeur absolue', answerType: 'intervalle',
statement: r`Quel est l'ensemble des réels $x$ tels que $|x ${pm(-a)}| ${op} ${h}$ ?

*Écrire un intervalle, par exemple [-1 ; 4] ou ]-1 ; 4[.*`, answer: large ? `[${a - h} ; ${a + h}]` : `]${a - h} ; ${a + h}[`, placeholder: 'Un intervalle',
hint1: r`$|x ${pm(-a)}|$ est la distance entre $x$ et un nombre à repérer.`, hint2: r`$|x - a| \le r$ équivaut à $a - r \le x \le a + r$. L'inégalité est ici ${large ? 'large' : 'stricte'} : pense aux crochets.`,
solution: r`$|x ${pm(-a)}|$ est la distance de $x$ à $${a}$. Elle doit être ${large ? 'inférieure ou égale' : 'strictement inférieure'} à $${h}$.

Donc $${a} - ${h} ${op} x ${op} ${a} + ${h}$, c'est-à-dire $x \in ${large ? '[' : ']'}${a - h} ; ${a + h}${large ? ']' : '['}$.`
});
};
const REGLES01 = [
{ r: 'Si un chien est vacciné, alors il est immunisé.', s: 'des chiens', A: 'Vacciné', a: 'Non vacciné', B: 'Immunisé', b: 'Non immunisé' },
{ r: 'Si une vache est traitée, alors elle guérit.', s: 'des vaches', A: 'Traitée', a: 'Non traitée', B: 'Guérie', b: 'Non guérie' },
{ r: 'Si une plante est arrosée, alors elle fleurit.', s: 'des plantes', A: 'Arrosée', a: 'Non arrosée', B: 'Fleurie', b: 'Non fleurie' },
{ r: 'Si un chat est stérilisé, alors il est en surpoids.', s: 'des chats', A: 'Stérilisé', a: 'Non stérilisé', B: 'En surpoids', b: 'Sans surpoids' }
];
const contreExemples01 = () => {
const x = pick(REGLES01), n = [rnd(12, 60), rnd(2, 11), rnd(5, 30), rnd(8, 40)];
return exo({
title: 'Compter les contre-exemples d\'une règle', skill: 'Nier une implication',
statement: r`Une équipe observe ${x.s} et veut tester la règle : « ${x.r} »

|  | ${x.B} | ${x.b} |
| --- | --- | --- |
| ${x.A} | $${n[0]}$ | $${n[1]}$ |
| ${x.a} | $${n[2]}$ | $${n[3]}$ |

**Combien de cas observés contredisent cette règle ?**`, answer: String(n[1]), placeholder: 'Un entier',
hint1: 'La règle ne dit rien des individus qui ne vérifient pas sa condition.', hint2: r`La négation de « $P \Rightarrow Q$ » est « $P$ et non $Q$ ».`,
solution: r`Un contre-exemple vérifie la condition (${x.A.toLowerCase()}) sans vérifier la conclusion (${x.b.toLowerCase()}). Le tableau en compte $${n[1]}$.

Les $${n[2] + n[3]}$ cas de la seconde ligne ne prouvent rien contre la règle, car la condition n'y est pas remplie.`
});
};
const toursBoucle01 = () => {
const a = rnd(0, 6), p = pick([1, 2, 3, 4, 5]), b = rnd(a + 9, a + 34), list = [];
for (let k = a; k < b; k += p) list.push(k);
const n = list.length, z = list[n - 1];
return exo({
title: 'Nombre de tours d\'une boucle', skill: 'Lire l\'instruction range en Python',
statement: `Combien d'éléments contient la liste L à la fin de ce programme ?${code(['L = []', `for k in range(${a}, ${b}${p > 1 ? `, ${p}` : ''}):`, '    L.append(k)'])}*Écrire un entier.*`, answer: String(n), placeholder: 'Un entier',
hint1: 'Écris les premières valeurs de k, puis cherche la dernière.', hint2: `La borne ${b} n'est jamais atteinte${p > 1 ? `, et k augmente de ${p} à chaque tour` : ''}.`,
solution: r`La variable $k$ part de $${a}$, augmente de $${p}$ à chaque tour et reste strictement inférieure à $${b}$. Sa dernière valeur est $${z}$.

Nombre de tours : ${p > 1 ? r`$\dfrac{${z} - ${a}}{${p}} + 1 = ${n}$` : r`$${b} - ${a} = ${n}$`}. La liste a donc $${n}$ éléments.`
});
};
const intervalleVersAbs01 = () => {
const h = rnd(2, 9), a = rnd(-8, 9, [0, h, -h]);
return exo({
title: 'Écrire un intervalle avec une valeur absolue', skill: 'Trouver le centre et le rayon d\'un intervalle',
statement: r`L'intervalle $[${a - h} ; ${a + h}]$ est l'ensemble des réels $x$ tels que $|x - a| \le r$.

**Donne le couple $(a ; r)$.**${COUPLE}`, answer: `(${a} ; ${h})`, placeholder: '(a ; r)',
hint1: r`$a$ est le milieu de l'intervalle.`, hint2: r`$r$ est la distance du milieu à une borne : la moitié de la longueur.`,
solution: r`Le milieu est $a = \dfrac{${a - h} ${pm(a + h)}}{2} = ${a}$. La longueur est $${a + h} - ${par(a - h)} = ${2 * h}$, donc $r = ${h}$.

**Contrôle.** $${a} - ${h} = ${a - h}$ et $${a} + ${h} = ${a + h}$.`
});
};
const sommeDouble01 = () => {
const n = rnd(4, 9), c = pick([1, 2, 3]), f = pick(['c', 'j', 'i']), k = c === 1 ? '' : String(c), t = f === 'c' ? String(c) : k + f;
const S = c * (f === 'c' ? n * (n + 1) / 2 : f === 'j' ? n * (n + 1) * (n + 2) / 6 : n * (n + 1) * (2 * n + 1) / 6);
const dedans = { c: r`${k}i`, j: c === 2 ? 'i(i+1)' : r`${k}\dfrac{i(i+1)}{2}`, i: r`${k}i^2` }[f];
const rows = suite(n, (z) => c * (f === 'c' ? z + 1 : f === 'j' ? (z + 1) * (z + 2) / 2 : (z + 1) ** 2)), x = k ? k + r` \times ` : '';
return exo({
title: 'Somme double sur un triangle', skill: 'Calculer une somme double en commençant par l\'intérieur',
statement: r`Calcule $\displaystyle S = \sum_{i=1}^{${n}} \sum_{j=1}^{i} ${t}$.`, answer: String(S), placeholder: 'Un entier',
hint1: r`Fixe $i$ et calcule d'abord la somme intérieure, où seul $j$ varie.`,
hint2: { c: r`La somme intérieure a $i$ termes égaux.`, j: r`$1 + 2 + \dots + i = \dfrac{i(i+1)}{2}$.`, i: r`Dans la somme intérieure, $i$ est une constante : on l'ajoute $i$ fois.` }[f],
solution: r`Pour $i$ fixé, $\displaystyle \sum_{j=1}^{i} ${t} = ${dedans}$.

On ajoute ensuite ces valeurs pour $i$ allant de $1$ à $${n}$ : $S = ${rows.join(' + ')} = ${S}$.${f === 'j' ? '' : r`

**Contrôle avec la formule.** ${f === 'c' ? r`$${x}\dfrac{${n} \times ${n + 1}}{2} = ${S}$.` : r`$${x}\dfrac{${n} \times ${n + 1} \times ${2 * n + 1}}{6} = ${S}$.`}`}`
});
};
const programmeDouble01 = () => {
const n = rnd(3, 4), forme = pick([['1, i + 1', (i, j) => j <= i, r`de $1$ à $i$`], ['i, n + 1', (i, j) => j >= i, r`de $i$ à $n$`], ['i + 1, n + 1', (i, j) => j > i, r`de $i + 1$ à $n$`]]);
const e = pick([['1', () => 1], ['j', (i, j) => j], ['i', (i) => i], ['i * j', (i, j) => i * j]]);
const rows = [];
for (let i = 1; i <= n; i++) { const l = []; for (let j = 1; j <= n; j++) if (forme[1](i, j)) l.push(e[1](i, j)); rows.push(l); }
const S = total(rows.flat());
return exo({
title: 'Programme : deux boucles imbriquées', skill: 'Exécuter à la main une somme double programmée',
statement: `On définit la fonction suivante.${code(['def f(n):', '    s = 0', '    for i in range(1, n + 1):', `        for j in range(${forme[0]}):`, `            s = s + ${e[0]}`, '    return s'])}**Que renvoie \`f(${n})\` ?**`, answer: String(S), placeholder: 'Un entier',
hint1: 'Fais un tableau : une ligne par valeur de i, avec les valeurs prises par j.', hint2: r`Pour chaque $i$, $j$ prend les valeurs entières ${forme[2]}, bornes comprises.`,
solution: r`Pour chaque valeur de $i$, l'indice $j$ va ${forme[2]}. Les nombres ajoutés à $s$ sont :

${rows.map((l, k) => r`• $i = ${k + 1}$ : ${l.length ? '$' + l.join(' + ') + (l.length > 1 ? ' = ' + total(l) : '') + '$' : 'aucun, la boucle est vide'}`).join(' ;\n')}.

Au total, la fonction renvoie $${S}$.`
});
};
const intervertir01 = () => {
const c = pick([1, 2, 3, 4]), k = pick(['c', 'i', 'k']), n = pick([8, 12, 20, 40]), K = c === 1 ? '' : String(c);
const S = k === 'c' ? c * n : k === 'i' ? c * n * (n + 3) / 4 : c * n / 2;
const tex = k === 'c' ? r`\dfrac{${c}}{j}` : k === 'i' ? r`\dfrac{${K}i}{j}` : r`\dfrac{${K}i}{j(j+1)}`;
return exo({
title: 'Intervertir une somme double', skill: 'Changer l\'ordre de sommation sur un triangle',
statement: r`Calcule $\displaystyle S = \sum_{i=1}^{${n}} \sum_{j=i}^{${n}} ${tex}$.`, answer: String(S), placeholder: 'Un entier',
hint1: r`La somme intérieure en $j$ n'a pas de formule simple. Commence plutôt par sommer sur $i$.`, hint2: r`Les couples vérifient $1 \le i \le j \le ${n}$ : pour $j$ fixé, $i$ va de $1$ à $j$.`,
solution: r`On décrit autrement les couples $1 \le i \le j \le ${n}$ : $j$ va de $1$ à $${n}$ et, pour $j$ fixé, $i$ va de $1$ à $j$.

$$S = \sum_{j=1}^{${n}} \sum_{i=1}^{j} ${tex}$$

${k === 'c' ? r`Pour $j$ fixé, on ajoute $j$ fois le nombre $\dfrac{${c}}{j}$ : la somme intérieure vaut $${c}$. Donc $S = ${n} \times ${c} = ${S}$.`
    : k === 'i' ? r`Pour $j$ fixé, $\displaystyle \sum_{i=1}^{j} i = \dfrac{j(j+1)}{2}$, donc la somme intérieure vaut $\dfrac{${K}(j+1)}{2}$.

Alors $S = \dfrac{${c}}{2}\displaystyle\sum_{j=1}^{${n}}(j + 1) = \dfrac{${c}}{2}\left(\dfrac{${n} \times ${n + 1}}{2} + ${n}\right) = \dfrac{${c}}{2} \times ${n * (n + 3) / 2} = ${S}$.`
    : r`Pour $j$ fixé, $\displaystyle \sum_{i=1}^{j} i = \dfrac{j(j+1)}{2}$, donc la somme intérieure vaut $${fr(c, 2)}$, quel que soit $j$. Donc $S = ${n} \times ${fr(c, 2)} = ${S}$.`}`
});
};
const erreurSomme01 = () => {
const faux = rnd(2, 3), commun = { competence: 'Contrôler le calcul d\'une somme', indice: 'Vérifie chaque ligne à partir de la précédente, sans refaire tout de suite tout le calcul.' };
if (Math.random() < 0.5) {
const q = pick([2, 3]), m = rnd(4, 6), e = faux === 2 ? m : m + 1, x = q ** e - 1, l3 = faux === 3 ? 1 - q ** e : x;
return G._errorQuestion(Object.assign({
sujet: 'somme géométrique', intro: r`On veut calculer $S = \displaystyle\sum_{k=0}^{${m}} ${q}^k$. Voici le travail d'un étudiant.`,
lignes: [r`$S$ est une somme de $${m + 1}$ termes. Le premier est $1$ et la raison est $${q}$.`, r`$S = \dfrac{${q}^{${e}} - 1}{${q} - 1}$`, r`$S = \dfrac{${l3}}{${q - 1}}$`, r`$S = ${l3 / (q - 1)}$`],
fausse: faux, pourquoi: faux === 2 ? r`L'exposant est le nombre de termes, $${m + 1}$, et non le dernier exposant $${m}$.` : r`$${q}^{${e}} - 1 = ${x}$ : le signe a été changé en route.`,
correction: r`$S = \dfrac{${q}^{${m + 1}} - 1}{${q} - 1} = \dfrac{${q ** (m + 1) - 1}}{${q - 1}} = ${(q ** (m + 1) - 1) / (q - 1)}$.`, indice2: r`$\displaystyle\sum_{k=0}^{n} q^k$ comporte $n + 1$ termes.`
}, commun), 'veto-01', 3);
}
const n = rnd(5, 12), a = rnd(2, 5), b = rnd(2, 7), s = n * (n + 1) / 2, cst = faux === 2 ? b : b * n, l3 = faux === 3 ? s + a * n : a * s;
return G._errorQuestion(Object.assign({
sujet: 'linéarité d\'une somme', intro: r`On veut calculer $S = \displaystyle\sum_{k=1}^{${n}} (${a}k + ${b})$. Voici le travail d'un étudiant.`,
lignes: [r`$S = ${a}\displaystyle\sum_{k=1}^{${n}} k + \sum_{k=1}^{${n}} ${b}$`, r`$S = ${a} \times \dfrac{${n} \times ${n + 1}}{2} + ${faux === 2 ? '' : n + r` \times `}${b}$`, r`$S = ${l3} + ${cst}$`, r`$S = ${l3 + cst}$`],
fausse: faux, pourquoi: faux === 2 ? r`La somme de la constante $${b}$ comporte $${n}$ termes : elle vaut $${n} \times ${b} = ${n * b}$.` : r`$${a} \times \dfrac{${n} \times ${n + 1}}{2} = ${a} \times ${s} = ${a * s}$.`,
correction: r`$S = ${a} \times ${s} + ${n} \times ${b} = ${a * s} + ${n * b} = ${a * s + n * b}$.`, indice2: r`La somme d'une constante $c$ pour $k$ allant de $1$ à $n$ vaut $nc$.`
}, commun), 'veto-01', 3);
};
const VRAI01 = [
[r`La négation de « $\forall x \in E,\ P(x)$ » est « $\exists x \in E,\ \text{non } P(x)$ ».`, r`Dire que « tous » est faux, c'est dire qu'il existe au moins une exception.`],
[r`Pour démontrer $P \Rightarrow Q$, on peut démontrer $\text{non } Q \Rightarrow \text{non } P$.`, r`C'est la contraposée : elle a toujours la même valeur de vérité que $P \Rightarrow Q$.`],
[r`Si $f : E \to F$ et $g : F \to H$ sont injectives, alors $g \circ f$ est injective.`, r`$g(f(x)) = g(f(x'))$ donne $f(x) = f(x')$, puis $x = x'$.`],
[r`Toute partie non vide et majorée de $\mathbb{R}$ a une borne supérieure.`, r`C'est le résultat admis du cours : le plus petit des majorants existe.`],
[r`Un ensemble à $10$ éléments a autant de parties à $3$ éléments que de parties à $7$ éléments.`, r`Choisir $3$ éléments à garder revient à choisir les $7$ que l'on laisse : $\binom{10}{3} = \binom{10}{7}$.`],
[r`Pour tous réels $x$ et $y$, $|x + y| \le |x| + |y|$.`, r`C'est l'inégalité triangulaire.`]
];
const FAUX01 = [
[r`La négation de $P \Rightarrow Q$ est $P \Rightarrow \text{non } Q$.`, r`La négation de $P \Rightarrow Q$ est « $P$ et non $Q$ » : ce n'est pas une implication.`],
[r`Si $P \Rightarrow Q$ est vraie, alors $Q \Rightarrow P$ est vraie.`, r`« $x = 2 \Rightarrow x^2 = 4$ » est vraie, mais $x^2 = 4$ n'entraîne pas $x = 2$ (penser à $-2$).`],
[r`Toute partie non vide et majorée de $\mathbb{R}$ a un maximum.`, r`$[0 ; 1[$ est majorée et sa borne supérieure est $1$, mais $1$ n'appartient pas à l'ensemble.`],
[r`Pour tous réels $x$ et $y$, $\lfloor x + y \rfloor = \lfloor x \rfloor + \lfloor y \rfloor$.`, r`Avec $x = y = 0{,}5$ : $\lfloor 1 \rfloor = 1$, alors que $\lfloor 0{,}5 \rfloor + \lfloor 0{,}5 \rfloor = 0$.`],
[r`Pour tous ensembles finis $A$ et $B$, $\text{card}(A \cup B) = \text{card}(A) + \text{card}(B)$.`, r`Il faut retirer $\text{card}(A \cap B)$ : si $A = B = \{1\}$, la réunion n'a qu'un élément.`],
[r`Si $f : E \to F$ et $g : F \to H$ sont telles que $g \circ f$ est injective, alors $g$ est injective.`, r`Prends $f : \{0\} \to \{0, 1\}$ avec $f(0) = 0$, et $g : \{0, 1\} \to \{0\}$. Alors $g \circ f$ est injective, mais $g(0) = g(1)$.`],
[r`« $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x$ » et « $\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ y > x$ » ont le même sens.`, r`La première est vraie ($y = x + 1$ convient). La seconde est fausse : aucun réel ne dépasse tous les autres.`]
];
const juger01 = () => juger({
titre: 'Logique et ensembles : juger des affirmations', competence: 'Distinguer une règle vraie d\'une règle fausse', sujet: r`$P$ et $Q$ sont des propositions. $E$, $F$ et $H$ sont des ensembles non vides.`,
vrais: VRAI01, faux: FAUX01, indice: 'Pour chaque affirmation générale, cherche un contre-exemple tout simple avant de la croire.', indice2: r`Pense à l'intervalle $[0 ; 1[$, au nombre $0{,}5$ et aux ensembles à un ou deux éléments.`
});
const ordre01 = () => pick([
() => preuve({
titre: 'une inégalité par récurrence', sujet: r`On veut démontrer que, pour tout entier $n \ge 0$, $2^n \ge n + 1$, en commençant par l'initialisation.`,
etapes: [
r`**Initialisation.** Pour $n = 0$ : $2^0 = 1$ et $n + 1 = 1$, donc l'inégalité est vraie.`,
r`**Hérédité.** On fixe un entier $n \ge 0$ tel que $2^n \ge n + 1$.`,
r`On multiplie cette hypothèse par $2$ : $2^{n+1} \ge 2n + 2$.`,
r`Or $2n + 2 \ge n + 2$, car $n \ge 0$. Donc $2^{n+1} \ge (n + 1) + 1$ : l'inégalité est vraie au rang suivant.`,
r`**Conclusion.** Par récurrence, l'inégalité est vraie pour tout $n \ge 0$.`
],
retenir: r`Dans l'hérédité, on fixe un seul entier $n$, on part de l'hypothèse et on arrive à l'énoncé au rang $n + 1$.`
}),
() => preuve({
titre: 'l\'irrationalité de la racine de 2', sujet: r`On veut démontrer par l'absurde que $\sqrt 2$ n'est pas un nombre rationnel. On sait que, si $n^2$ est pair, alors $n$ est pair.`,
etapes: [
r`On suppose que $\sqrt 2 = \dfrac{p}{q}$, avec $p$ et $q$ entiers et une fraction irréductible.`,
r`En élevant cette égalité au carré, on obtient $p^2 = 2q^2$. Donc $p^2$ est pair, et $p$ aussi.`,
r`On peut donc écrire $p = 2k$ avec $k$ entier. On remplace : $4k^2 = 2q^2$, soit $q^2 = 2k^2$.`,
r`Alors $q^2$ est pair, donc $q$ est pair lui aussi.`,
r`Ainsi $p$ et $q$ sont tous les deux divisibles par $2$ : la fraction n'était pas irréductible, c'est absurde.`
],
retenir: r`Un raisonnement par l'absurde commence par « on suppose le contraire » et se termine sur une contradiction avec une hypothèse précise.`
}),
() => preuve({
titre: 'injectivité et composition', sujet: r`Soit $f : E \to F$ et $g : F \to H$. On suppose que $g \circ f$ est injective. On veut démontrer que $f$ est injective.`,
etapes: [
r`Soient $x$ et $x'$ dans $E$ tels que $f(x) = f(x')$.`,
r`On applique $g$ aux deux membres de cette égalité : $g(f(x)) = g(f(x'))$.`,
r`Cela s'écrit aussi $(g \circ f)(x) = (g \circ f)(x')$.`,
r`Comme $g \circ f$ est injective, on en déduit $x = x'$ : l'application $f$ est injective.`
],
retenir: r`Pour montrer qu'une application est injective, on part toujours de $f(x) = f(x')$ et on arrive à $x = x'$.`
})
])();
const telescopeFactorielle01 = () => {
const p = rnd(1, 4), n = rnd(p + 4, 30), commun = { title: 'Télescopage avec des factorielles', skill: 'Reconnaître une différence de termes consécutifs', placeholder: '(a ; b)' };
if (Math.random() < 0.5) return exo(Object.assign({
statement: r`On admet que, pour tout $k \ge 1$, $\dfrac{k}{(k+1)!} = \dfrac{1}{k!} - \dfrac{1}{(k+1)!}$. La somme $\displaystyle S = \sum_{k=${p}}^{${n}} \dfrac{k}{(k+1)!}$ s'écrit $S = \dfrac{1}{a!} - \dfrac{1}{b!}$, avec $a$ et $b$ entiers, $a \ge 1$.

**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${p} ; ${n + 1})`,
hint1: r`Écris les deux premiers termes et le dernier avec l'égalité admise.`, hint2: r`Chaque $-\dfrac{1}{(k+1)!}$ est compensé par le premier morceau du terme suivant.`,
solution: r`$$S = \left(\frac{1}{${p}!} - \frac{1}{${p + 1}!}\right) + \left(\frac{1}{${p + 1}!} - \frac{1}{${p + 2}!}\right) + \dots + \left(\frac{1}{${n}!} - \frac{1}{${n + 1}!}\right)$$

Tout se simplifie, sauf le premier et le dernier nombre : $S = \dfrac{1}{${p}!} - \dfrac{1}{${n + 1}!}$, donc $(a ; b) = (${p} ; ${n + 1})$.

**L'égalité admise.** $\dfrac{1}{k!} - \dfrac{1}{(k+1)!} = \dfrac{(k+1) - 1}{(k+1)!} = \dfrac{k}{(k+1)!}$.`
}, commun));
return exo(Object.assign({
statement: r`Soit $\displaystyle S = \sum_{k=${p}}^{${n}} k \times k!$. En écrivant $k = (k + 1) - 1$, on montre que $S = a! - b!$, avec $a$ et $b$ entiers, $b \ge 1$.

**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${n + 1} ; ${p})`,
hint1: r`Développe $\left((k+1) - 1\right) \times k!$.`, hint2: r`$(k+1) \times k! = (k+1)!$ : chaque terme est une différence de deux factorielles consécutives.`,
solution: r`$k \times k! = (k+1) \times k! - k! = (k+1)! - k!$.

La somme est télescopique : dans $\displaystyle\sum_{k=${p}}^{${n}} \left((k+1)! - k!\right)$, il ne reste que le dernier et le premier nombre.

$S = ${n + 1}! - ${p}!$, donc $(a ; b) = (${n + 1} ; ${p})$.

**Contrôle avec un seul terme** ($k = ${p}$) : $${p} \times ${p}! = ${p * [1, 1, 2, 6, 24][p]}$ et $${p + 1}! - ${p}! = ${(p + 1) * [1, 1, 2, 6, 24][p]} - ${[1, 1, 2, 6, 24][p]} = ${p * [1, 1, 2, 6, 24][p]}$.`
}, commun));
};
const ADN01 = [
{ t: 'deux A consécutifs', s: 1, a: 'un A', b: 'C, G ou T' }, { t: 'deux T consécutifs', s: 1, a: 'un T', b: 'A, C ou G' },
{ t: 'deux purines consécutives (les purines sont A et G)', s: 2, a: 'une purine (A ou G)', b: 'C ou T' }, { t: 'deux pyrimidines consécutives (les pyrimidines sont C et T)', s: 2, a: 'une pyrimidine (C ou T)', b: 'A ou G' }
];
const adn01 = () => {
const m = pick(ADN01), s = m.s, n = rnd(3, s === 1 ? 5 : 6), u = [1, 4];
for (let i = 2; i <= n; i++) u.push((4 - s) * u[i - 1] + s * (4 - s) * u[i - 2]);
return exo({
title: 'Séquences d\'ADN évitant un motif', skill: 'Compter en établissant une relation de récurrence',
statement: r`Une séquence d'ADN de longueur $n$ est une suite de $n$ lettres choisies parmi A, C, G et T. On note $u_n$ le nombre de séquences de longueur $n$ qui ne contiennent pas ${m.t}. Ainsi $u_1 = 4$.

**Calcule $u_{${n}}$.**`, answer: String(u[n]), placeholder: 'Un entier',
hint1: r`Trie les séquences de longueur $n + 2$ selon leur dernière lettre, pour relier $u_{n+2}$ à $u_{n+1}$ et $u_n$.`, hint2: r`Si la dernière lettre est ${m.b}, les $n + 1$ premières forment une séquence permise quelconque. Sinon, l'avant-dernière lettre est forcément ${m.b}.`,
solution: r`On trie les séquences permises de longueur $n + 2$ selon leur dernière lettre.

• C'est ${m.b} : $${4 - s}$ choix, et les $n + 1$ premières lettres forment une séquence permise. Cela fait $${4 - s}u_{n+1}$ séquences.
• C'est ${m.a} : l'avant-dernière lettre est alors ${m.b}, et les $n$ premières forment une séquence permise. Cela fait ${s === 1 ? r`$3u_n$` : r`$2 \times 2 \times u_n = 4u_n$`} séquences.

Donc $u_{n+2} = ${4 - s}u_{n+1} + ${s * (4 - s)}u_n$, avec $u_1 = 4$ et $u_2 = 16 - ${s * s} = ${u[2]}$ (on retire les séquences interdites de deux lettres).

${u.slice(3).map((x, i) => r`$u_{${i + 3}} = ${4 - s} \times ${u[i + 2]} + ${s * (4 - s)} \times ${u[i + 1]} = ${x}$.`).join('\n\n')}`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_veto-01'(tier) {
return tire(tier, { 1: [sommeConstante01, changeIndice01, valeurAbsolue01, contreExemples01, toursBoucle01], 2: [sommeDouble01, programmeDouble01, intervalleVersAbs01, juger01], 3: [intervertir01, juger01, ordre01, erreurSomme01], 4: [telescopeFactorielle01, adn01, ordre01, intervertir01] });
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["veto-01"] = "2dfd20";
