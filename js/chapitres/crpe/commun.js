// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/generators6e.js, js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
window.MathsGenerators.registerCollege({
_h4_run(ch, tier, mastery) {
const t = this.resolveTier(tier);
const cfg = this._h4_cfg()[ch] || {};
const fams = this['_h4_fams' + ch](t) || [];
const wBase = cfg.bw && cfg.bw[t - 1] !== undefined ? cfg.bw[t - 1] : 2;
let q = null;
for (let k = 0; k < 20 && !q; k++) {
const r = Math.random() * (fams.length + wBase);
if (r < wBase) {
q = this['_h4_base' + ch](t, mastery);
if (q && cfg.skip && cfg.skip.test(q.title || '')) q = null;
} else {
q = fams[Math.min(fams.length - 1, Math.floor(r - wBase))].call(this);
}
}
return this._h4_finish(ch, t, q, cfg);
},
_h4_finish(ch, t, q, cfg) {
if (!q) return q;
q.chapterId = ch;
q.tier = t;
if (!q.type) q.type = 'exact';
q.title = String(q.title || '').replace(/\s*\(\d+ème\)\s*$/, '').replace(/^Défi \d+ème\s*:\s*/, 'Défi : ');
q.statement = String(q.statement).replace(/(Résoudre)\s+dans\s+\$\\mathbb\{R\}\$\s+/g, '$1 ');
if (!q._v) {
for (const [re, p] of (cfg.patch || [])) {
if (!re.test(q.title)) continue;
if (p.h1) q.hint1 = typeof p.h1 === 'function' ? p.h1.call(this, q) : p.h1;
if (p.h2) q.hint2 = typeof p.h2 === 'function' ? p.h2.call(this, q) : p.h2;
if (p.pre) q.solution = `${p.pre}\n\n${q.solution}`;
if (p.post) q.solution = `${q.solution}\n\n${typeof p.post === 'function' ? p.post.call(this, q) : p.post}`;
break;
}
}
if (/^(60|100|1000|90|180|360|3600)$/.test(String(q.answer))) q._hintLeakOk = true;
if (!q.hint2 || q.hint2 === q.hint1) q.hint2 = cfg.h2 || 'Relis la propriété du cours correspondant à cette question, puis applique-la étape par étape.';
if ((ch === '4N2' || ch === '4D2') && q.acceptUnreduced !== false) q.acceptUnreduced = true;
if (ch === '4G2' && !/Thalès/.test(q.title) && /milieu|cercle|médiane|centre|inscrit/i.test(q.title)) {
const defi = q.title.startsWith('Défi : ');
const titre = defi ? q.title.slice(7) : q.title;
q.title = (defi ? 'Défi, pour aller plus loin : ' : 'Pour aller plus loin : ') + titre.charAt(0).toLowerCase() + titre.slice(1);
q.statement = '**Pour aller plus loin** (non exigible en 4e).\n' + q.statement;
}
return q;
},
_h4_Q(ch, t, o) {
return Object.assign({ chapterId: ch, tier: t, type: 'exact' }, o);
},
_h4_mcq(ch, t, o, good, bad) {
const options = this.shuffle([good, ...bad]);
return Object.assign({ chapterId: ch, tier: t, type: 'mcq', options, correctIndex: options.indexOf(good), answer: good }, o);
},
_h4_r(v) {
const s = this.formatDecimal(v);
return v < 0 ? `(${s})` : s;
},
_h4_fr(n, d, simp = true) {
if (simp) return this.formatFraction(n, d);
const neg = (n < 0) !== (d < 0) && n !== 0;
return `${neg ? '-' : ''}\\frac{${Math.abs(n)}}{${Math.abs(d)}}`;
},
_h4_cfg() {
if (this._h4_cfgCache) return this._h4_cfgCache;
const C = {};
{
const VAR = 'Une variable contient une valeur ; « mettre [V] à … » remplace cette valeur, « ajouter … à [V] » l\'augmente. Les instructions s\'exécutent dans l\'ordre, de haut en bas.';
const SI = 'Instruction « si … alors … sinon … » : si la condition est vraie, seul le bloc « alors » est exécuté ; sinon, seul le bloc « sinon ».';
C['4A1'] = {
bw: [2, 2, 2, 2],
h2: VAR,
patch: [
[/Programme de calcul Scratch avec variables/, { h1: 'Suis les instructions dans l\'ordre en notant la valeur des variables après chaque ligne.', h2: `${VAR} Ici, la multiplication est faite avant l'ajout car elle est écrite avant dans le script.` }],
[/Affectation d'une variable/, { h1: 'La variable a une valeur de départ, puis l\'instruction « ajouter » modifie cette valeur.', h2: VAR }],
[/Test conditionnel Si/, { h1: 'Compare la valeur de la variable au nombre de la condition : la condition est-elle vraie ou fausse ?', h2: SI }],
[/nombre relatif/, { h1: 'Exécute les deux instructions dans l\'ordre, en commençant par la multiplication. Regarde bien le signe du nombre choisi.', h2: `${VAR} Règle des signes : le produit de deux nombres de signes contraires est négatif.` }],
[/Retrouver le nombre de départ/, { h1: 'Remonte le script en partant du résultat : chaque instruction est remplacée par l\'opération inverse, dans l\'ordre inverse.', h2: 'L\'opération inverse de « multiplier par $k$ » est « diviser par $k$ » ; celle de « ajouter $a$ » est « soustraire $a$ ».' }],
[/variable et condition/, { h1: 'Teste la condition avec la valeur donnée, puis effectue uniquement le calcul de la branche correspondante.', h2: SI }],
[/mise au carré/, { h1: 'Exécute les instructions dans l\'ordre : la mise au carré porte sur la nouvelle valeur de x.', h2: `${VAR} Mettre au carré : $x \\times x$.` }],
[/Boucle répéter jusqu'à/, { h1: 'Note la valeur du compteur après chaque tour et arrête-toi dès que la condition devient vraie.', h2: 'Boucle « répéter jusqu\'à ce que condition » : la condition est testée avant chaque tour ; dès qu\'elle est vraie, la boucle s\'arrête.' }]
]
};
}
{
const MOY = 'Moyenne d\'une série : $\\bar{x} = \\frac{\\text{somme des valeurs}}{\\text{effectif total}}$.';
const POND = 'Moyenne pondérée : $\\bar{x} = \\frac{\\text{somme des (valeur} \\times \\text{coefficient ou effectif)}}{\\text{somme des coefficients ou des effectifs}}$.';
C['4D1'] = {
bw: [1.5, 1.5, 0, 0],
h2: MOY,
patch: [
[/Calcul de la moyenne d'une série/, { h1: 'Additionne toutes les valeurs de la série, puis divise par le nombre de valeurs.', h2: MOY }],
[/Moyenne de \d+ notes/, { h1: 'Compte les notes, fais leur somme, puis partage cette somme équitablement entre les notes.', h2: MOY }],
[/Note manquante/, { h1: 'Calcule le total des points nécessaire pour atteindre la moyenne visée sur toutes les notes, puis retire les points déjà obtenus.', h2: `${MOY} Donc somme des valeurs = moyenne $\\times$ effectif.` }],
[/pondérée par les effectifs/, { h1: 'Chaque note compte autant de fois que d\'élèves l\'ont obtenue : multiplie chaque note par son effectif, additionne, puis divise par l\'effectif total.', h2: POND }],
[/coefficients d'évaluation/, { h1: 'Multiplie chaque note par son coefficient, additionne, puis divise par la somme des coefficients.', h2: POND }]
]
};
}
{
const CONTR = 'Événement contraire : $P(\\text{non } A) = 1 - P(A)$. La somme des probabilités de toutes les issues d\'une expérience vaut 1.';
const EQUI = 'Situation d\'équiprobabilité : $P = \\frac{\\text{nombre d\'issues favorables}}{\\text{nombre total d\'issues}}$.';
const ARBRE = 'Sur un arbre, on multiplie les probabilités le long d\'un chemin, et on additionne les probabilités des chemins qui réalisent l\'événement.';
C['4D2'] = {
bw: [2.5, 2.5, 0.5, 0.5],
h2: CONTR,
patch: [
[/Calcul de l'événement contraire/, { h1: 'L\'événement et son contraire se partagent toutes les issues : leurs probabilités se complètent jusqu\'à 1.', h2: CONTR }],
[/contraire sous forme de fraction/, { h1: 'Écris 1 sous la forme d\'une fraction de même dénominateur, puis soustrais.', h2: `${CONTR} Et $1 = \\frac{n}{n}$.` }],
[/Somme des probabilités/, { h1: 'Pense à un exemple simple (une pièce : pile ou face). Que vaut la somme des deux probabilités ?', h2: 'Une probabilité est comprise entre 0 et 1. L\'événement certain (« obtenir l\'une des issues possibles ») a pour probabilité 1.' }],
[/Tirage sans succès/, { h1: 'Compte les billets perdants, ou utilise l\'événement contraire de « gagner ».', h2: `${CONTR} ${EQUI}` }],
[/ne pas tirer une couleur/, { h1: 'Compte toutes les boules qui ne sont pas de la couleur citée, ou calcule la probabilité de cette couleur puis passe au contraire.', h2: `${CONTR} ${EQUI}` }],
[/Ne pas obtenir un résultat donné/, { h1: 'Commence par la probabilité d\'obtenir ce résultat, puis utilise l\'événement contraire.', h2: `${CONTR} ${EQUI}` }],
[/Deux lancers de pièces/, { h1: 'Dessine l\'arbre des deux lancers : combien y a-t-il de chemins, et lesquels conviennent ?', h2: `${ARBRE} Chaque chemin a ici la même probabilité.` }],
[/deux épreuves successives/, { h1: 'Fais un arbre : première épreuve la pièce, deuxième épreuve le dé. Cherche la probabilité de chaque branche du chemin demandé.', h2: ARBRE }],
[/tirage successif avec remise/i, { h1: 'Avec remise, la composition de l\'urne est la même aux deux tirages : la probabilité sur chaque branche du chemin est identique.', h2: ARBRE }],
[/couleurs distinctes avec remise/, { h1: 'Deux chemins de l\'arbre donnent deux couleurs différentes (l\'ordre compte) : calcule chacun puis additionne.', h2: ARBRE }]
]
};
}
{
const TH = '**Théorème de Pythagore** : si un triangle est rectangle, alors le carré de la longueur de l\'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.';
const REC = '**Réciproque** : si le carré du plus grand côté est égal à la somme des carrés des deux autres côtés, alors le triangle est rectangle (l\'angle droit est opposé au plus grand côté).';
const CONTRAP = `${REC} **Pour aller plus loin** (contraposée) : s'il n'y a pas égalité, le triangle n'est pas rectangle.`;
const HYP = 'Dans un triangle rectangle, l\'hypoténuse est le côté opposé à l\'angle droit ; c\'est le plus long des trois côtés.';
C['4G1'] = {
bw: [2, 1, 2, 2],
h2: TH,
patch: [
[/Égalité de Pythagore/, { h1: 'Commence par repérer l\'angle droit sur la figure : le côté qui lui fait face joue un rôle particulier dans l\'égalité.', h2: `${HYP} ${TH}` }],
[/Identifier l'hypoténuse/, { h1: 'Place ton doigt sur le sommet de l\'angle droit : l\'hypoténuse est le seul côté qui ne passe pas par ce sommet.', h2: HYP }],
[/Sommet de l'angle droit/, { h1: 'Dans l\'égalité, un côté est seul dans un membre : c\'est l\'hypoténuse. Cherche ensuite le sommet commun aux deux autres côtés.', h2: `${TH} L'angle droit est le sommet opposé à l'hypoténuse.` }],
[/Calcul de l'hypoténuse/, { h1: 'Écris l\'égalité de Pythagore en commençant par l\'hypoténuse, remplace les longueurs connues, puis termine par une racine carrée.', h2: TH }],
[/Calcul d'un côté de l'angle droit/, { h1: 'L\'inconnue est un côté de l\'angle droit : après avoir écrit l\'égalité de Pythagore, isole son carré par une soustraction.', h2: `${TH} Si $a^2 = c^2 - b^2$ avec $a > 0$, alors $a = \\sqrt{c^2 - b^2}$.` }],
[/Réciproque du théorème/, { h1: 'Repère le plus long côté, calcule séparément son carré et la somme des carrés des deux autres côtés, puis compare.', h2: REC }],
[/contraposée du théorème/i, { h1: 'Calcule d\'une part le carré du plus long côté, d\'autre part la somme des carrés des deux autres côtés : les deux résultats sont-ils égaux ?', h2: CONTRAP }],
[/Hauteur atteinte par une échelle/, { h1: 'Le mur et le sol sont perpendiculaires : l\'échelle est l\'hypoténuse du triangle rectangle et la hauteur cherchée est un côté de l\'angle droit.', h2: `${TH} Pour un côté de l'angle droit, on soustrait : $h^2 = L^2 - d^2$.` }],
[/Longueur de l'échelle/, { h1: 'Le mur et le sol sont perpendiculaires : l\'échelle est l\'hypoténuse du triangle rectangle formé avec le mur et le sol.', h2: `${TH} Ici $L^2 = d^2 + h^2$.` }]
]
};
}
{
const CERC = '**Propriété** : si un triangle est rectangle, alors le centre de son cercle circonscrit est le milieu de l\'hypoténuse ; l\'hypoténuse est un diamètre et le rayon en est la moitié.';
const MED = '**Propriété** : dans un triangle rectangle, la médiane issue du sommet de l\'angle droit mesure la moitié de l\'hypoténuse. **Réciproque** : si, dans un triangle, la médiane issue d\'un sommet mesure la moitié du côté opposé, alors le triangle est rectangle en ce sommet.';
const MIL = '**Théorème de la droite des milieux** : dans un triangle, le segment qui joint les milieux de deux côtés est parallèle au troisième côté et mesure la moitié de sa longueur.';
const INSC = '**Propriété** : si un triangle est inscrit dans un cercle et a pour côté un diamètre de ce cercle, alors il est rectangle et le diamètre est son hypoténuse.';
C['4G2'] = {
bw: [3, 3, 2, 2],
h2: CERC,
patch: [
[/Rayon du cercle circonscrit/, { h1: 'Quel segment du triangle rectangle est un diamètre du cercle circonscrit ? Le rayon s\'en déduit.', h2: CERC }],
[/hypoténuse via le cercle/, { h1: 'L\'hypoténuse est un diamètre du cercle circonscrit : compare un diamètre et un rayon.', h2: CERC }],
[/Position du centre/, { h1: 'Le centre d\'un cercle est le milieu de chacun de ses diamètres. Quel côté du triangle rectangle est un diamètre ?', h2: 'Propriété : l\'hypoténuse d\'un triangle rectangle est un diamètre de son cercle circonscrit.' }],
[/Médiane issue de l'angle droit/, { h1: 'La médiane cherchée relie le sommet de l\'angle droit au milieu de l\'hypoténuse : ce milieu est aussi le centre du cercle circonscrit.', h2: MED }],
[/Réciproque de la médiane/, { h1: 'Compare la longueur de la médiane avec celle du côté opposé au sommet d\'où elle part.', h2: MED }],
[/Distance du centre/, { h1: 'Le point $O$ est le centre du cercle circonscrit : il est à la même distance des trois sommets.', h2: CERC }],
[/Théorème de la droite des milieux/, { h1: '$[IJ]$ relie les milieux de deux côtés : il est associé au troisième côté du triangle.', h2: MIL }],
[/troisième côté via les milieux/, { h1: 'On connaît le segment qui joint deux milieux ; le troisième côté est dans le rapport inverse.', h2: MIL }],
[/Périmètre et droite des milieux/, { h1: 'Applique le théorème de la droite des milieux à chacun des trois côtés du petit triangle, puis additionne.', h2: MIL }],
[/demi-cercle/, { h1: 'Repère le côté qui est un diamètre du cercle : l\'angle droit est au sommet qui n\'appartient pas à ce côté.', h2: INSC }],
[/Angles d'un triangle inscrit/, { h1: 'Commence par démontrer que le triangle est rectangle, puis utilise la somme des angles d\'un triangle.', h2: `${INSC} Dans un triangle rectangle, les deux angles aigus sont complémentaires (leur somme vaut $90^\\circ$).` }]
]
};
}
{
const CONS = '**Propriété** : une translation conserve les longueurs, les angles, les aires, le parallélisme et les milieux : l\'image d\'une figure est une figure superposable.';
const DEF = 'Une translation fait glisser tous les points dans la même direction, dans le même sens et de la même longueur. Dans un repère, elle ajoute à chaque point le même décalage en abscisse et le même décalage en ordonnée.';
C['4G3'] = {
bw: [1, 2, 1, 0.6],
h2: CONS,
patch: [
[/Conservation de la distance/, { h1: 'Une lettre et la même lettre avec un prime désignent un point et son image : repère le côté de départ qui correspond au côté demandé.', h2: CONS }],
[/Conservation des angles/, { h1: 'Une lettre et la même lettre avec un prime désignent un point et son image : repère l\'angle de départ qui correspond à l\'angle demandé.', h2: CONS }],
[/Conservation de l'aire/, { h1: 'L\'image d\'une figure par translation est superposable à la figure de départ : calcule l\'aire du rectangle de départ.', h2: CONS }],
[/Image d'un point par une translation \(repère\)/, { h1: 'Calcule le décalage en abscisse et en ordonnée pour passer du premier point au deuxième, puis applique ce même décalage au troisième point.', h2: DEF }],
[/Nature du quadrilatère/, { h1: 'Les segments joignant chaque point à son image sont parallèles, de même longueur et de même sens.', h2: '**Propriété** : si une translation transforme un premier point en un deuxième, et un troisième point en un quatrième, alors ces quatre points (pris dans l\'ordre point, image, image, point) forment un parallélogramme.' }],
[/Image d'une droite/, { h1: 'Une translation fait glisser tous les points dans la même direction : la direction de la droite change-t-elle ?', h2: CONS }],
[/Glissement d'une translation/, { h1: 'Une translation fait glisser une figure sans la tourner ni la déformer : compare le déplacement de chaque point.', h2: 'Tous les points d\'une figure subissent exactement le même déplacement que celui qui mène un point à son image.' }],
[/Image d'un cercle et parallélogramme/, { h1: 'Les points $O$ et $M$ ont glissé de la même façon : quelle est la nature du quadrilatère $OO\'M\'M$ ?', h2: 'C\'est un parallélogramme : un de ses côtés a la longueur du glissement et un autre est un rayon du cercle.' }],
[/Image du milieu/, { h1: 'Les points $A$ et $I$ ont glissé de la même façon : quelle est la nature du quadrilatère $AII\'A\'$ ?', h2: 'C\'est un parallélogramme : un de ses côtés est la moitié du segment $[AB]$ et un autre a la longueur du glissement.' }],
[/Périmètre d'un parallélogramme formé/, { h1: 'Deux sommets du triangle ont glissé de la même façon : quelle est la nature du quadrilatère dont on cherche le périmètre ?', h2: 'C\'est un parallélogramme : un de ses côtés est un côté du triangle et un autre a la longueur du glissement.' }],
[/Coordonnées et translation/, { h1: 'Ajoute le décalage horizontal à l\'abscisse et le décalage vertical à l\'ordonnée.', h2: DEF }],
[/coordonnées négatives/, { h1: 'Un décalage vers la gauche diminue l\'abscisse ; un décalage vers le haut augmente l\'ordonnée.', h2: DEF }],
[/Translation de points relatifs/, { h1: 'Ajoute à chaque coordonnée le décalage correspondant, en respectant les règles d\'addition des nombres relatifs.', h2: DEF }],
[/Retrouver les coordonnées de départ/, { h1: 'Pour revenir au point de départ, on fait le déplacement inverse : on retranche chaque décalage.', h2: `${DEF} La translation inverse annule ce décalage.` }]
]
};
}
{
const PRISME = 'Volume d\'un prisme droit : $\\mathcal{V} = \\mathcal{B} \\times h$ (aire de la base $\\times$ hauteur).';
const CYL = 'Volume d\'un cylindre de rayon $R$ et de hauteur $h$ : $\\mathcal{V} = \\mathcal{B} \\times h$, avec $\\mathcal{B} = \\pi R^2$.';
const PYRA = 'Volume d\'une pyramide : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$ (aire de la base $\\times$ hauteur, le tout divisé par trois).';
const CONE = 'Volume d\'un cône de rayon $R$ et de hauteur $h$ : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$, avec $\\mathcal{B} = \\pi R^2$.';
const PYR = 'Volume d\'une pyramide ou d\'un cône : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$. Pour un cône de rayon $R$ : $\\mathcal{B} = \\pi R^2$.';
C['4G4'] = {
bw: [1, 1, 2, 0.5],
h2: PYR,
patch: [
[/Volume d'un pavé droit/, { h1: 'Le pavé droit est un prisme dont la base est un rectangle : multiplie les trois dimensions.', h2: PRISME }],
[/Volume d'un cube/, { h1: 'Les trois dimensions d\'un cube sont égales à son arête.', h2: `${PRISME} Pour un cube d'arête $c$ : $\\mathcal{V} = c^3$.` }],
[/prisme droit à base triangulaire/, { h1: 'Calcule d\'abord l\'aire du triangle de base (triangle rectangle), puis multiplie par la hauteur du prisme.', h2: `${PRISME} Aire d'un triangle rectangle : produit des côtés de l'angle droit divisé par 2.` }],
[/Volume d'un cylindre/, { h1: 'Calcule l\'aire du disque de base en gardant $\\pi$, puis multiplie par la hauteur.', h2: CYL }],
[/Hauteur d'un cylindre/, { h1: 'Écris le volume sous la forme « aire de la base $\\times$ hauteur » : la hauteur s\'obtient par une division.', h2: CYL }],
[/Aire de la base d'un cylindre/, { h1: 'La base d\'un cylindre est un disque : élève le rayon au carré.', h2: 'Aire d\'un disque de rayon $R$ : $\\mathcal{A} = \\pi R^2$.' }],
[/Volume d'un cône de révolution/, { h1: 'Calcule d\'abord l\'aire du disque de base (en gardant $\\pi$), puis multiplie par la hauteur et divise par 3.', h2: CONE }],
[/pyramide à base carrée/, { h1: 'L\'aire de la base est celle d\'un carré ; n\'oublie pas le facteur $\\frac{1}{3}$ propre aux pyramides.', h2: PYRA }],
[/Contenance d'un prisme/, { h1: 'Pour obtenir directement des litres, convertis toutes les longueurs en décimètres avant de calculer.', h2: `${PRISME} Conversion : $1\\text{ L} = 1\\text{ dm}^3$.` }]
]
};
}
{
const SIG = "**Règle des signes** : le produit (ou le quotient) de deux nombres de même signe est positif ; de deux nombres de signes contraires, il est négatif.";
const PRIO = "**Priorités opératoires** : parenthèses, puis puissances, puis multiplications et divisions (de gauche à droite), puis additions et soustractions.";
C['4N1'] = {
bw: [3, 3, 3, 1],
h2: SIG,
patch: [
[/Produit de deux nombres|Quotient de deux nombres relatifs/, { h2: SIG, pre: '**Méthode.** On détermine le signe avec la règle des signes, puis on calcule le produit (ou le quotient) des distances à zéro.' }],
[/Carré d'un nombre négatif entre parenthèses/, { h1: 'Le carré d\'un nombre est le produit de ce nombre par lui-même : écris ce produit en gardant les parenthèses.', h2: '$(-a)^2 = (-a) \\times (-a)$ : produit de deux nombres négatifs, donc positif.' }],
[/Opposé d'un carré/, { h1: 'Sans parenthèses, l\'exposant ne porte que sur le nombre, pas sur le signe « $-$ ».', h2: 'Les puissances sont prioritaires : $-a^2 = -(a \\times a)$, alors que $(-a)^2 = (-a) \\times (-a)$.' }],
[/Facteur manquant/, { h1: 'Pour trouver un facteur manquant, on divise le produit par le facteur connu.', h2: `Si $a \\times x = b$ (avec $a \\neq 0$), alors $x = \\frac{b}{a}$. ${SIG}`, pre: '**Méthode.** On cherche le nombre qui, multiplié par le facteur connu, donne le produit : c\'est un quotient.' }],
[/Produit de trois nombres/, { h1: 'Avec trois facteurs : compte combien sont négatifs pour fixer le signe, puis multiplie les trois distances à zéro.', h2: 'Un produit de nombres relatifs non nuls est positif si le nombre de facteurs négatifs est pair, négatif s\'il est impair.' }],
[/Produit de quatre nombres/, { h1: 'Regroupe les facteurs deux par deux : chaque paire de facteurs négatifs donne un produit positif. Il ne reste qu\'à regarder s\'il reste un signe « $-$ » isolé.', h2: 'Un produit de nombres relatifs non nuls est positif si le nombre de facteurs négatifs est pair, négatif s\'il est impair.' }],
[/facteur nul/, { h2: 'Propriété : si l\'un des facteurs d\'un produit est nul, alors le produit est nul.' }],
[/Signe d'un produit/, { h1: 'Les facteurs sans signe « $-$ » n\'influencent pas le signe du produit : concentre-toi uniquement sur les facteurs précédés d\'un signe « $-$ ».', h2: 'Regroupe ces facteurs deux par deux et applique la règle des signes à chaque paire ; regarde ensuite s\'il reste un facteur seul à la fin.' }],
[/différence de deux produits/, { h1: 'Calcule séparément chacun des deux produits (attention aux signes), puis soustrais le second du premier.', h2: `Soustraire un nombre relatif, c'est ajouter son opposé : $a - (-b) = a + b$. ${PRIO}` }],
[/addition et produit/, { h1: 'Le produit est prioritaire sur l\'addition : calcule-le d\'abord, puis ajoute le premier nombre.', h2: `${PRIO} ${SIG}` }],
[/avec parenthèses/, { h1: 'Commence par la différence entre parenthèses, puis multiplie le résultat obtenu.', h2: `Soustraire un nombre, c'est ajouter son opposé. ${SIG}` }],
[/Somme de deux produits/, { h1: 'Calcule séparément les deux produits en appliquant la règle des signes, puis additionne les deux résultats.', h2: `Pour additionner deux nombres de signes contraires, on soustrait les distances à zéro et on garde le signe de celui qui a la plus grande distance à zéro. ${PRIO}` }],
[/Chaîne complexe/, { h1: 'Sépare l\'expression en deux blocs : la fraction d\'un côté, le produit de puissances de l\'autre. Pour chaque bloc, commence par le signe.', h2: `Puissances : $(-1)^n$ vaut $1$ si $n$ est pair et $-1$ si $n$ est impair. ${SIG}` }]
]
};
}
{
const PROD = 'Produit de fractions : $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$ ; on simplifie les facteurs communs au numérateur et au dénominateur.';
const DIV = 'Diviser par un nombre non nul, c\'est multiplier par son inverse : $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.';
const SUM = 'Somme de fractions : on les réduit au même dénominateur, puis on additionne les numérateurs en gardant ce dénominateur.';
C['4N2'] = {
bw: [2.5, 2.5, 2.5, 1],
h2: PROD,
patch: [
[/^Produit de deux fractions/, { h1: 'Avant de multiplier, cherche si un numérateur et un dénominateur ont un diviseur commun : simplifier d\'abord évite les grands nombres.', h2: PROD }],
[/Produit d'un entier et d'une fraction/, { h1: 'Un entier peut s\'écrire comme une fraction de dénominateur 1 : seul le numérateur est multiplié par l\'entier.', h2: `${PROD} Ici $n = \\frac{n}{1}$.` }],
[/trois fractions en cascade/, { h1: 'Écris le produit sur une seule barre de fraction sans effectuer les multiplications, puis barre les facteurs présents à la fois en haut et en bas.', h2: PROD }],
[/simplification croisée/, { h1: 'Repère le nombre qui apparaît à la fois dans un numérateur et dans un dénominateur : il se simplifie avant tout calcul.', h2: `${PROD} Un même facteur au numérateur et au dénominateur se simplifie : $\\frac{a \\times k}{k \\times b} = \\frac{a}{b}$.` }],
[/Division de fractions/, { h1: 'Transforme la division en multiplication : garde la première fraction et renverse la seconde.', h2: DIV }],
[/Division d'une fraction par un entier/, { h1: 'Écris l\'entier comme une fraction, puis multiplie par son inverse.', h2: `${DIV} L'inverse de l'entier $n$ est $\\frac{1}{n}$.` }],
[/Division d'un entier par une fraction/, { h1: 'Remplace « diviser par la fraction » par « multiplier par la fraction renversée ».', h2: DIV }],
[/Inverse d'une fraction/, { h1: 'Deux nombres sont inverses l\'un de l\'autre lorsque leur produit est égal à 1.', h2: 'L\'inverse de $\\frac{a}{b}$ (avec $a \\neq 0$ et $b \\neq 0$) est $\\frac{b}{a}$ : on échange numérateur et dénominateur.' }],
[/soustraction et produit/, { h1: 'Le produit est prioritaire : commence par lui, puis soustrais en mettant au même dénominateur.', h2: `${PROD} ${SUM}` }],
[/division puis addition/, { h1: 'La division est prioritaire sur l\'addition : remplace-la par une multiplication par l\'inverse, puis additionne.', h2: `${DIV} ${SUM}` }],
[/addition et produit/, { h1: 'Ne commence pas par l\'addition : la multiplication est prioritaire.', h2: `${PROD} ${SUM}` }],
[/parenthèses prioritaires/, { h1: 'Calcule d\'abord la somme entre parenthèses (même dénominateur), puis multiplie le résultat par la dernière fraction.', h2: `${SUM} ${PROD}` }],
[/Fraction à étages/, { h1: 'Calcule séparément le numérateur et le dénominateur de la grande fraction, chacun sous la forme d\'une seule fraction, puis divise.', h2: `Une fraction de fractions est un quotient : $\\dfrac{\\frac{a}{b}}{\\frac{c}{d}} = \\frac{a}{b} \\times \\frac{d}{c}$. ${SUM}` }]
]
};
}
{
const P10 = 'Pour $n$ entier positif : $10^n = 1\\underbrace{0\\dots0}_{n \\text{ zéros}}$ et $10^{-n} = \\frac{1}{10^n}$, dont l\'écriture décimale a son chiffre 1 au $n$-ième rang après la virgule.';
const R10 = 'Règles de calcul : $10^n \\times 10^m = 10^{n+m}$, $\\frac{10^n}{10^m} = 10^{n-m}$ et $(10^n)^m = 10^{n \\times m}$.';
const SCI = 'Écriture scientifique : $a \\times 10^k$ avec $1 \\le a < 10$ et $k$ entier relatif.';
C['4N3'] = {
bw: [4, 2.5, 2, 1],
h2: R10,
patch: [
[/Écriture décimale d'une puissance/, { h1: 'Regarde le signe de l\'exposant : positif, on écrit des zéros après le 1 ; négatif, le 1 se place après la virgule.', h2: P10 , pre: '**Méthode.** Pour $n > 0$, $10^n$ s\'écrit avec un 1 suivi de $n$ zéros et $10^{-n} = \\frac{1}{10^n}$ a son chiffre 1 au $n$-ième rang après la virgule.' }],
[/Puissance d'un nombre entier/, { h1: 'L\'exposant indique combien de fois le nombre est écrit comme facteur : écris le produit puis calcule-le étape par étape.', h2: 'Pour $n$ entier positif, $a^n = a \\times a \\times \\dots \\times a$ ($n$ facteurs égaux à $a$).' , pre: '**Méthode.** On écrit la puissance comme un produit de facteurs égaux, puis on calcule de proche en proche.' }],
[/Nombre de zéros/, { h1: 'Écris quelques puissances de 10 simples ($10^1$, $10^2$…) et observe le lien entre l\'exposant et le nombre de zéros.', h2: P10 , pre: '**Méthode.** Pour $n$ entier positif, $10^n$ s\'écrit avec un 1 suivi de $n$ zéros.' }],
[/Exposant 0 ou 1/, { h1: 'Pense à la suite des puissances : chaque fois que l\'exposant diminue de 1, on divise par le nombre. Que se passe-t-il quand on descend jusqu\'aux petits exposants ?', h2: 'Une puissance d\'exposant $n$ est un produit de $n$ facteurs égaux. Avec un seul facteur, le nombre reste inchangé ; pour l\'exposant zéro, on prolonge la suite des puissances en divisant encore une fois par le nombre (la convention vaut pour tout nombre non nul).' }],
[/Puissance d'un nombre négatif/, { h1: 'Écris la puissance comme un produit de facteurs négatifs et compte-les pour trouver le signe.', h2: 'Un produit de facteurs négatifs est positif si leur nombre est pair, négatif s\'il est impair. Attention : $(-a)^n$ n\'est pas $-a^n$.' , pre: '**Méthode.** On écrit le produit des facteurs négatifs ; le signe dépend de la parité de l\'exposant.' }],
[/Regrouper des facteurs 2 et 5/, { h1: 'Écris chaque puissance sous forme développée, puis forme des paires $2 \\times 5$ : chaque paire vaut 10.', h2: 'Un produit de facteurs tous égaux à 10 s\'écrit comme une puissance de 10 : l\'exposant est le nombre de facteurs.' }],
[/Puissance d'une puissance de/, { h1: 'Écris la puissance extérieure comme un produit de puissances de 10 identiques.', h2: R10 }],
[/Calcul combiné de puissances/, { h1: 'Traite d\'abord le numérateur (produit de puissances de 10), puis la division.', h2: R10 }],
[/Produit de puissances de/, { h1: 'Même base 10 : seuls les exposants se combinent. Attention aux exposants négatifs.', h2: R10 }],
[/Quotient de puissances de/, { h1: 'Même base 10 : on soustrait l\'exposant du dénominateur à celui du numérateur, avec des parenthèses si l\'exposant est négatif.', h2: R10 }],
[/Écriture décimale à partir/, { h1: 'Multiplier par une puissance de 10 d\'exposant positif revient à décaler la virgule vers la droite (en ajoutant des zéros).', h2: P10 , pre: '**Méthode.** Multiplier par $10^n$ ($n > 0$) décale la virgule de $n$ rangs vers la droite.' }],
[/petit nombre décimal/, { h1: 'Repère le premier chiffre non nul : c\'est lui qui doit se retrouver seul avant la virgule. Compte de combien de rangs la virgule se déplace.', h2: `${SCI} Un nombre compris entre 0 et 1 a un exposant $k$ négatif.` , pre: '**Méthode.** On place la virgule après le premier chiffre non nul et on compte de combien de rangs elle s\'est déplacée vers la droite : l\'exposant est l\'opposé de ce nombre.' }],
[/grand nombre/, { h1: 'Place la virgule juste après le premier chiffre et compte de combien de rangs elle s\'est déplacée vers la gauche.', h2: `${SCI} Un nombre supérieur à 10 a un exposant $k$ positif.` , pre: '**Méthode.** On place la virgule après le premier chiffre et on compte de combien de rangs elle s\'est déplacée vers la gauche : c\'est l\'exposant.' }],
[/Grand quotient de puissances/, { h1: 'Regroupe les nombres décimaux d\'un côté et les puissances de 10 de l\'autre, puis normalise l\'écriture obtenue.', h2: `${R10} ${SCI}` }]
]
};
}
{
const DEF = 'Définition : pour $a \\ge 0$, $\\sqrt{a}$ est le nombre positif dont le carré vaut $a$. Ainsi $(\\sqrt{a})^2 = a$ et, pour $b \\ge 0$, $\\sqrt{b^2} = b$.';
const CAR = 'Le carré d\'un nombre $a$ est $a^2 = a \\times a$ ; il est toujours positif ou nul.';
C['4N4'] = {
bw: [3, 3, 2, 1],
h2: DEF,
patch: [
[/Carré d'un nombre entier/, { h1: 'Élever au carré, c\'est multiplier le nombre par lui-même.', h2: CAR , pre: '**Méthode.** Le carré d\'un nombre est le produit de ce nombre par lui-même.' }],
[/Carré d'une dizaine/, { h1: 'Écris le nombre comme un produit par 10, puis élève chaque facteur au carré.', h2: `${CAR} De plus $(a \\times b)^2 = a^2 \\times b^2$ et $10^2 = 100$.` , pre: '**Méthode.** $(a \\times 10)^2 = a^2 \\times 10^2 = a^2 \\times 100$.' }],
[/Carré d'un nombre négatif/, { h1: 'Écris le carré sous forme de produit de deux facteurs égaux, en gardant les parenthèses, puis applique la règle des signes.', h2: `${CAR} Le produit de deux nombres négatifs est positif.` , pre: '**Méthode.** $(-a)^2 = (-a) \\times (-a)$ : produit de deux nombres négatifs, donc positif.' }],
[/Carré d'un nombre décimal/, { h1: 'Multiplie comme des entiers, puis place la virgule : le résultat a deux fois plus de chiffres après la virgule que le nombre de départ.', h2: CAR , pre: '**Méthode.** On multiplie comme des entiers puis on place la virgule (deux fois plus de décimales).' }],
[/carré d'une racine carrée/, { h1: 'Relis la définition de la racine carrée : quel est le carré du nombre $\\sqrt{a}$ ?', h2: DEF , pre: '**Méthode.** Par définition, $\\sqrt{a}$ est le nombre positif dont le carré vaut $a$ : donc $(\\sqrt{a})^2 = a$.' }],
[/Racine carrée exacte/, { h1: 'Cherche parmi les carrés que tu connais celui qui est égal au nombre sous le radical.', h2: DEF , pre: '**Méthode.** On cherche le nombre positif dont le carré est égal au nombre sous le radical.' }],
[/centaine entière/, { h1: 'Le nombre sous la racine se termine par deux zéros : sa racine est un nombre terminé par un zéro. Utilise la table des carrés.', h2: `${DEF} Le carré d'un nombre terminé par un zéro se termine par deux zéros.` , pre: '**Méthode.** On cherche le nombre positif dont le carré est égal au nombre sous le radical (un multiple de 10).' }],
[/somme de carrés/, { h1: 'Calcule d\'abord l\'expression sous le radical (carrés puis somme), puis cherche sa racine carrée.', h2: `${DEF} Attention : $\\sqrt{a^2 + b^2} \\neq a + b$.` }],
[/Encadrement d'une racine/, { h1: 'Encadre le nombre sous le radical par deux carrés parfaits consécutifs.', h2: 'Pour des nombres positifs, $a^2 < N < b^2$ entraîne $a < \\sqrt{N} < b$.' }],
[/Somme et différence de racines/, { h1: 'Chaque radical contient un carré parfait : remplace chaque racine par sa valeur entière, puis calcule de gauche à droite.', h2: `${DEF} Attention : $\\sqrt{a} + \\sqrt{b} \\neq \\sqrt{a + b}$.` }],
[/différence de carrés/, { h1: 'Calcule les deux carrés, fais la différence sous le radical, puis cherche la racine carrée du résultat.', h2: `${DEF} Attention : $\\sqrt{a^2 - b^2} \\neq a - b$.` }],
[/Opérations combinées sous le radical/, { h2: `${DEF} Priorités : on calcule sous le radical avant d'extraire la racine, puis les produits avant les sommes.` }]
]
};
}
{
const DIST = 'Distributivité : $k(a + b) = k \\times a + k \\times b$ et $k(a - b) = k \\times a - k \\times b$ (attention au signe de $k$).';
const EQ = 'On ne change pas les solutions d\'une équation en ajoutant ou en soustrayant un même nombre aux deux membres, ni en les multipliant ou divisant par un même nombre non nul.';
const DD = 'Double distributivité : $(a + b)(c + d) = ac + ad + bc + bd$.';
C['4N5'] = {
bw: [3, 3, 4, 3],
skip: /degré 3|degré 4/,
h2: EQ,
patch: [
[/simple distributivité/, { h1: 'Multiplie le facteur placé devant la parenthèse par chacun des termes de la parenthèse, en gardant le signe qui précède chaque terme.', h2: DIST }],
[/Développer un produit par un nombre/, { h1: 'Écris les deux produits : le nombre placé devant la parenthèse fois le terme en $x$, puis ce nombre fois le second terme, avec son signe.', h2: DIST }],
[/facteur négatif/, { h1: 'Le facteur devant la parenthèse est négatif : multiplie-le par chacun des deux termes de la parenthèse, en appliquant la règle des signes.', h2: `${DIST} Le produit de deux nombres de signes contraires est négatif.` }],
[/Développer puis réduire avec constante/, { h1: 'Développe la parenthèse, puis regroupe les nombres sans $x$ entre eux.', h2: `${DIST} Réduire : on additionne les nombres entre eux et les termes en $x$ entre eux.` }],
[/Factorisation par un facteur commun/, { h1: 'Factoriser, c\'est faire le chemin inverse du développement : quel nombre faut-il multiplier par le facteur commun pour retrouver le second terme ?', h2: 'Factorisation : $k \\times a + k \\times b = k(a + b)$.' }],
[/ax \+ b = c/, { h1: 'Commence par éliminer le nombre ajouté au terme en $x$ (opération inverse dans les deux membres), puis divise par le coefficient de $x$.', h2: EQ }],
[/ax - b = c/, { h1: 'Commence par éliminer le nombre soustrait (ajoute-le aux deux membres), puis divise par le coefficient de $x$.', h2: EQ }],
[/b - ax = c/, { h1: 'Isole le terme en $x$ en soustrayant le nombre de gauche aux deux membres ; le coefficient de $x$ est alors négatif.', h2: `${EQ} Diviser par un nombre négatif change le signe du résultat.` }],
[/quotient \$\\frac\{x\}\{a\} \+ b = c\$|Équation avec quotient(?!s)/, { h1: 'Isole d\'abord le quotient $\\frac{x}{a}$, puis multiplie les deux membres par son dénominateur.', h2: EQ }],
[/Tester si un nombre est solution/, { h1: 'Remplace $x$ par la valeur proposée dans le membre de gauche, calcule, puis compare avec le membre de droite.', h2: 'Un nombre est solution d\'une équation si, en remplaçant l\'inconnue par ce nombre, les deux membres sont égaux.' }],
[/inconnue des deux côtés \(terme/, { h1: 'Rassemble les termes en $x$ dans un même membre et les nombres dans l\'autre ; le coefficient obtenu peut être négatif.', h2: EQ }],
[/l'inconnue des deux côtés/, { h1: 'Soustrais le plus petit terme en $x$ aux deux membres pour que $x$ n\'apparaisse plus que d\'un côté.', h2: EQ }],
[/parenthèses \$k\(x \+ a\) = b\$|Équation avec parenthèses/, { h1: 'Deux méthodes : développer le membre de gauche, ou diviser d\'abord les deux membres par le facteur placé devant la parenthèse.', h2: `${DIST} ${EQ}` }],
[/précédées d'un « - »/, { h1: 'Une parenthèse précédée d\'un signe « $-$ » : on la supprime en changeant le signe de chacun des termes qu\'elle contient.', h2: 'Règle de suppression des parenthèses : $a - (b + c) = a - b - c$ et $a - (b - c) = a - b + c$.' }],
[/parenthèse et inconnue des deux côtés/, { h1: 'Développe d\'abord le membre de gauche, puis regroupe les termes en $x$ d\'un côté et les nombres de l\'autre.', h2: `${DIST} ${EQ}` }],
[/forme fractionnaire/, { h1: 'Multiplie les deux membres par le dénominateur pour supprimer la fraction, puis résous l\'équation obtenue.', h2: EQ }],
[/somme de deux parenthèses/, { h1: 'Développe les deux produits, réduis le membre de gauche, puis résous.', h2: `${DIST} ${EQ}` }],
[/carré d'une parenthèse/, { h1: 'Écris le carré comme le produit de deux parenthèses identiques, puis multiplie chaque terme de la première par chaque terme de la seconde.', h2: `${DD} De plus $ax \\times ax = a^2x^2$.` }],
[/produit de deux parenthèses/, { h1: 'Multiplie chaque terme de la première parenthèse par chaque terme de la seconde : tu obtiens quatre produits. Réduis ensuite les deux termes en $x$.', h2: `${DD} De plus $ax \\times cx = (a \\times c)x^2$.` }],
[/distributivité des deux côtés/, { h1: 'Développe chacun des deux membres, puis regroupe les termes en $x$ d\'un côté et les nombres de l\'autre.', h2: `${DIST} ${EQ}` }],
[/termes en \$x\^2\$ se simplifient/, { h1: 'Développe le membre de gauche par double distributivité : que remarques-tu pour les termes en $x^2$ des deux côtés ?', h2: `${DD} Si un même terme apparaît dans les deux membres, on peut le soustraire des deux côtés.` }],
[/produits en croix/, { h1: 'Supprime les dénominateurs grâce à l\'égalité des produits en croix, puis développe et résous.', h2: `Pour $b \\neq 0$ et $d \\neq 0$ : $\\frac{a}{b} = \\frac{c}{d}$ équivaut à $a \\times d = b \\times c$. ${EQ}` }],
[/Équation complexe : suppression/, { h1: 'Développe le premier produit, puis supprime la parenthèse précédée d\'un « $-$ » en changeant les signes de ses termes.', h2: `${DIST} Et $a - (b + c) = a - b - c$.` }]
]
};
}
{
const PROP = 'Dans une situation de proportionnalité, on passe d\'une grandeur à l\'autre en multipliant toujours par le même nombre (coefficient de proportionnalité) ; on peut aussi utiliser le passage à l\'unité.';
const PCT = 'Prendre $t\\,\\%$ d\'une quantité $Q$, c\'est calculer $\\frac{t}{100} \\times Q$.';
const VIT = 'Vitesse moyenne : $v = \\frac{d}{t}$, donc $d = v \\times t$ et $t = \\frac{d}{v}$ ; la durée doit être exprimée dans l\'unité de la vitesse (en heures pour des km/h).';
C['4P1'] = {
bw: [3, 2, 2.5, 1],
h2: PROP,
patch: [
[/Quatrième proportionnelle/, { h1: 'Cherche par quel nombre on multiplie la première valeur pour obtenir celle qui lui correspond, puis applique ce même nombre.', h2: PROP }],
[/recette de cuisine/, { h1: 'Passe par la quantité nécessaire pour une seule personne, puis multiplie.', h2: PROP }],
[/Prix proportionnel/, { h1: 'Calcule le prix d\'un kilogramme (prix unitaire), puis multiplie par la masse voulue.', h2: PROP }],
[/montant d'une réduction/, { h1: 'La réduction est un pourcentage du prix de départ : traduis « $p$ % de » par une multiplication.', h2: PCT }],
[/Prix final après réduction/, { h1: 'Calcule le montant de la réduction, puis retire-le du prix de départ.', h2: PCT }],
[/Montant d'une augmentation/, { h1: 'L\'augmentation est un pourcentage du loyer de départ : traduis « $p$ % de » par une multiplication.', h2: PCT }],
[/Calculer un pourcentage/, { h1: 'Écris la proportion sous forme de fraction (partie sur total), puis exprime-la sur 100.', h2: 'Pourcentage $= \\frac{\\text{partie}}{\\text{total}} \\times 100$.' }],
[/Vitesse moyenne sur un trajet de \d+h/, { h1: 'Convertis la durée en heures décimales (une demi-heure, c\'est 0,5 h), puis divise la distance par la durée.', h2: VIT }],
[/Vitesse moyenne sur un trajet de \d+ min/, { h1: 'La vitesse est demandée en km/h : convertis d\'abord les minutes en fraction d\'heure (division par 60).', h2: VIT }],
[/Distance parcourue/, { h1: 'Convertis la durée en heures décimales, puis multiplie par la vitesse.', h2: VIT }],
[/Durée d'un trajet/, { h1: 'Calcule la durée en heures (distance divisée par vitesse), puis convertis-la en minutes.', h2: `${VIT} Et $1\\text{ h} = 60\\text{ min}$.` }],
[/Vitesse moyenne sur deux étapes/, { h1: 'La vitesse moyenne n\'est pas la moyenne des deux vitesses : calcule la durée de chaque tronçon, puis divise la distance totale par la durée totale.', h2: VIT }]
]
};
}
{
const IMG = 'Pour calculer la valeur obtenue à partir d\'une formule, on remplace $x$ par la valeur de départ (entre parenthèses si elle est négative) et on respecte les priorités opératoires.';
const ANT = 'Pour retrouver une valeur de départ, on remplace $y$ par la valeur obtenue dans la formule et on résout l\'équation ; dans un tableau de valeurs, on repère la colonne correspondante.';
const PROG = 'Un programme de calcul s\'effectue étape par étape, dans l\'ordre ; chaque étape porte sur le résultat de l\'étape précédente.';
C['4P2'] = {
bw: [2.5, 2, 2, 2],
h2: IMG,
patch: [
[/Calcul direct à partir d'une formule/, { h1: 'Remplace la lettre par le nombre donné, puis effectue d\'abord la multiplication.', h2: IMG }],
[/Formule avec soustraction/, { h1: 'Après avoir remplacé $x$, la multiplication passe avant la soustraction.', h2: IMG }],
[/Formule et valeur de départ négative/, { h1: 'Remplace $x$ par le nombre négatif entre parenthèses, applique la règle des signes au produit, puis ajoute.', h2: IMG }],
[/Formule avec un carré/, { h1: 'Le carré ne porte que sur $x$ : calcule-le d\'abord, puis multiplie par le coefficient.', h2: `${IMG} Les puissances passent avant les multiplications.` }],
[/Programme de calcul : résultat obtenu/, { h1: 'Suis le programme dans l\'ordre : la multiplication porte sur le résultat de l\'addition (pense aux parenthèses).', h2: PROG }],
[/Programme de calcul à deux opérations/, { h1: 'Effectue les deux étapes du programme dans l\'ordre où elles sont écrites.', h2: PROG }],
[/Lecture dans un tableau/, { h1: 'Dans un tableau de valeurs, la valeur obtenue se lit sous la valeur de départ, sur la ligne des $y$.', h2: 'Dans un tableau de valeurs, la première ligne contient les valeurs de départ $x$, la seconde les valeurs obtenues $y$.' }],
[/Carré d'un nombre négatif dans une formule/, { h1: 'Remplace $x$ par le nombre négatif entre parenthèses : le carré d\'un nombre négatif est positif.', h2: `${IMG} Attention : $(-a)^2 = a^2$ alors que $-a^2$ est négatif.` }],
[/parenthèse et carré/, { h1: 'Calcule d\'abord la parenthèse, puis le carré, et ajoute en dernier.', h2: `${IMG} Ordre : parenthèses, puissances, puis additions.` }],
[/Retrouver une valeur de départ$/, { h1: 'Remplace $y$ par la valeur donnée : tu obtiens une équation d\'inconnue $x$ à résoudre.', h2: ANT }],
[/Valeur de départ avec soustraction/, { h1: 'Écris l\'équation « formule = valeur donnée », puis isole $x$ en commençant par le nombre soustrait.', h2: ANT }],
[/Lire une valeur de départ dans un tableau/, { h1: 'Cette fois, cherche le nombre sur la ligne des $y$, puis remonte sur la ligne des $x$.', h2: ANT }],
[/Valeur de départ qui donne 0/, { h1: 'Écris l\'équation « formule = 0 », puis isole $x$.', h2: ANT }]
]
};
}
this._h4_cfgCache = C;
return C;
},
_h3a_run(chap, tier, mastery, table) {
const t = this.resolveTier(tier);
const list = table[t] || table[1];
let total = 0;
for (const f of list) total += Array.isArray(f) ? f[0] : 1;
let r = Math.random() * total;
let name = Array.isArray(list[0]) ? list[0][1] : list[0];
for (const f of list) {
const w = Array.isArray(f) ? f[0] : 1;
if (r < w) { name = Array.isArray(f) ? f[1] : f; break; }
r -= w;
}
const q = name === 'L' ? this._h3a_legacy(chap, t, mastery) : this['_h3a_' + chap + '_' + name](t);
q.chapterId = chap;
q.tier = t;
if (!q.type) q.type = 'exact';
return q;
},
_h3a_legacy(chap, t, mastery) {
const q = this['_h3a_orig' + chap](t, mastery);
if (chap === 'N2bis' && q.type === 'mcq' && Array.isArray(q.options) && q.correctIndex !== undefined) {
q.type = 'exact';
q.answer = String(q.options[q.correctIndex]).replace(/\$|\s+/g, '');
q.answerType = 'factorisation';
delete q.options; delete q.choices; delete q.correctIndex; delete q.explanations;
}
if (q.type === 'mcq' && t >= 3 && Array.isArray(q.options) && q.correctIndex !== undefined) {
const num = this._h3a_numFromTex(q.options[q.correctIndex]);
if (num !== null) {
q.type = 'exact';
q.answer = num;
delete q.options; delete q.choices; delete q.correctIndex; delete q.explanations;
q.placeholder = /\//.test(num) ? 'Ex : 7/6' : 'Ex : 12';
}
}
q.hint2 = q.h2 || this._h3a_course(chap, `${q.title || ''} ${q.statement || ''}`);
delete q.h2;
return this._h3a_legacyFix(chap, t, q);
},
_h3a_numFromTex(s) {
const t = String(s).replace(/\$/g, '').replace(/\\[dt]?frac/g, '\\frac').replace(/\s+/g, '').replace(/\{,\}/g, '.');
let m = /^(-?)\\frac\{(\d+)\}\{(\d+)\}$/.exec(t);
if (m) return `${m[1]}${m[2]}/${m[3]}`;
m = /^-?\d+(\.\d+)?$/.exec(t);
if (m) return t;
return null;
},
_h3a_course(chap, txt) {
const R = {
N1: [
[/divis|inverse|÷|\\div/i, "Rappel : diviser par une fraction non nulle, c'est multiplier par son inverse : $\\dfrac{a}{b} \\div \\dfrac{c}{d} = \\dfrac{a}{b} \\times \\dfrac{d}{c}$."],
[/étages/i, "Rappel : une fraction « à étages » se calcule en simplifiant séparément le numérateur et le dénominateur, puis en multipliant le numérateur par l'inverse du dénominateur."],
[/priorit|parenth/i, "Rappel des priorités : d'abord les calculs entre parenthèses, puis les multiplications et divisions, enfin les additions et soustractions (de gauche à droite)."],
[/Multiplication|Produit|×|\\times/i, "Rappel : $\\dfrac{a}{b} \\times \\dfrac{c}{d} = \\dfrac{a \\times c}{b \\times d}$ ; simplifie avant de multiplier quand c'est possible."],
[/./, "Rappel : pour additionner ou soustraire deux fractions, on les écrit avec le même dénominateur, puis on additionne (ou soustrait) les numérateurs : $\\dfrac{a}{d} + \\dfrac{b}{d} = \\dfrac{a + b}{d}$."]
],
N2: [
[/(Défi|carrés).*\^2|Différence de deux carrés/i, "Rappel : un carré s'écrit comme un produit, $(a + b)^2 = (a + b)(a + b)$, que l'on développe par double distributivité. Un signe « $-$ » devant une parenthèse change tous les signes à l'intérieur."],
[/somme par une différence/i, "Rappel : $(a - b)(a + b) = a^2 - b^2$, car les deux termes croisés s'annulent."],
[/carré/i, "Rappel : un carré s'écrit comme un produit, $(a + b)^2 = (a + b)(a + b)$, que l'on développe par double distributivité."],
[/identit/i, "Rappel : $(a - b)(a + b) = a^2 - b^2$ ; un carré s'écrit comme un produit, $(a + b)^2 = (a + b)(a + b)$, que l'on développe par double distributivité."],
[/Double/i, "Rappel (double distributivité) : $(a + b)(c + d) = ac + ad + bc + bd$."],
[/valeur/i, "Rappel : pour calculer une expression pour une valeur de $x$, on remplace chaque $x$ par cette valeur (entre parenthèses si elle est négative) et on respecte les priorités."],
[/./, "Rappel : $k(a + b) = ka + kb$ ; un signe « $-$ » devant une parenthèse change le signe de chaque terme quand on la supprime."]
],
N2bis: [
[/commun issu|commun parenth/i, "Rappel : $k \\times a + k \\times b = k(a + b)$, même quand le facteur commun $k$ est une parenthèse, et $k^2 = k \\times k$. Écris le facteur commun une fois, puis ce qui reste de chaque terme entre crochets."],
[/carr/i, "Rappel : $a^2 - b^2 = (a - b)(a + b)$. Repère ce qui est élevé au carré : $a$ et $b$ peuvent être des nombres, des monômes ou des parenthèses."],
[/./, "Rappel : factoriser, c'est transformer une somme en produit : $ka + kb = k(a + b)$. Le facteur commun peut être un nombre, une lettre ou les deux."]
],
N3: [
[/scientifique|Brevet/i, "Rappel : la notation scientifique d'un nombre positif est $a \\times 10^n$ avec $1 \\leq a < 10$ et $n$ entier relatif."],
[/préfixe/i, "Rappel des préfixes : giga $= 10^9$, méga $= 10^6$, kilo $= 10^3$, milli $= 10^{-3}$, micro $= 10^{-6}$, nano $= 10^{-9}$."],
[/./, "Rappel : $a^n$ est le produit de $n$ facteurs égaux à $a$, et $a^{-n} = \\dfrac{1}{a^n}$ (pour $a \\neq 0$). Écris les facteurs et compte-les : un produit les met bout à bout, un quotient en simplifie."]
],
N4: [
[/produit nul|factoris/i, "Rappel : un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul : $A \\times B = 0 \\iff A = 0$ ou $B = 0$."],
[/x\^2|carré/i, "Rappel : si $a > 0$, l'équation $x^2 = a$ a deux solutions $\\sqrt{a}$ et $-\\sqrt{a}$ ; si $a = 0$, une seule solution $0$ ; si $a < 0$, aucune solution."],
[/./, "Rappel : on ne change pas les solutions d'une équation en ajoutant (ou soustrayant) un même nombre aux deux membres, ni en les multipliant (ou divisant) par un même nombre non nul."]
],
N5: [
[/irréductible/i, "Un facteur premier présent en haut et en bas se simplifie : on divise les deux nombres par lui. Compte les répétitions : $2^3$, c'est trois facteurs $2$."],
[/dalle/i, "Divise chaque dimension par le côté d'une dalle. Multiplie ensuite le nombre de rangées par le nombre de dalles d'une rangée."],
[/premier|composé/i, "Rappel : un nombre premier est un entier qui a exactement deux diviseurs : 1 et lui-même (1 n'est donc pas premier)."],
[/divisible|critère/i, "Rappel des critères : divisible par 2 si le chiffre des unités est pair ; par 5 s'il finit par 0 ou 5 ; par 10 s'il finit par 0 ; par 3 (ou 9) si la somme des chiffres est divisible par 3 (ou 9) ; par 4 si ses deux derniers chiffres forment un multiple de 4."],
[/décomposition|irréductible/i, "Rappel : tout entier supérieur ou égal à 2 se décompose de façon unique en produit de facteurs premiers ; pour rendre une fraction irréductible, on supprime les facteurs premiers communs."],
[/./, "Rappel : pour répartir sans reste deux quantités en groupes identiques, le nombre de groupes doit être un diviseur commun des deux quantités ; le plus grand possible est leur plus grand diviseur commun."]
],
Org1: [
[/antécédent/i, "Rappel : un antécédent de $b$ par $f$ est un nombre $x$ tel que $f(x) = b$. Graphiquement, on part de $b$ sur l'axe des ordonnées."],
[/intersection/i, "Rappel : les abscisses des points d'intersection des courbes de $f$ et $g$ sont les solutions de l'équation $f(x) = g(x)$."],
[/nombre manquant/i, "Rappel : dire que $f(x_0) = y_0$, c'est dire qu'en remplaçant $x$ par $x_0$ dans la formule, on obtient $y_0$."],
[/./, "Rappel : l'image de $x$ par $f$ est le nombre $f(x)$ ; on l'obtient en remplaçant $x$ par sa valeur dans la formule (ou en lisant l'ordonnée du point d'abscisse $x$)."]
],
Org2: [
[/médiane/i, "Rappel : la médiane partage la série ordonnée en deux groupes de même effectif. Effectif $N$ impair : valeur de rang $\\dfrac{N + 1}{2}$ ; $N$ pair : moyenne des valeurs de rangs $\\dfrac{N}{2}$ et $\\dfrac{N}{2} + 1$."],
[/étendue/i, "Rappel : étendue = plus grande valeur $-$ plus petite valeur."],
[/./, "Rappel : moyenne pondérée $= \\dfrac{\\text{somme des produits valeur} \\times \\text{coefficient}}{\\text{somme des coefficients}}$."]
],
Org3: [
[/coefficient|variation/i, "Rappel : pour $f(x) = ax + b$, le coefficient directeur est $a = \\dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$ ; si $a > 0$ la droite « monte », si $a < 0$ elle « descend »."],
[/ordonnée/i, "Rappel : l'ordonnée à l'origine $b$ est l'ordonnée du point d'intersection de la droite avec l'axe des ordonnées : $b = f(0)$."],
[/./, "Rappel : une fonction linéaire s'écrit $f(x) = ax$ (situation de proportionnalité) ; une fonction affine s'écrit $f(x) = ax + b$."]
],
Org4: [
[/remise/i, "Rappel : on range les issues dans un tableau à double entrée (diagonale barrée si le tirage est sans remise) ; les cases étant équiprobables, $P = \\dfrac{\\text{nombre de cases favorables}}{\\text{nombre total de cases}}$."],
[/contraire/i, "Rappel : $P(\\overline{A}) = 1 - P(A)$."],
[/./, "Rappel : dans une situation d'équiprobabilité, $P(A) = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre total d'issues}}$."]
],
Algo: [
[/tant que|while/i, "Rappel : une boucle « tant que » répète son bloc tant que la condition est vraie ; la condition est testée avant chaque passage."],
[/si |condition/i, "Rappel : dans « si … alors … sinon … », on teste la condition avec la valeur actuelle de la variable, puis on n'exécute qu'une seule des deux branches."],
[/inverse|départ/i, "Rappel : pour remonter un programme de calcul, on part du résultat et on applique les opérations inverses dans l'ordre inverse (ou on résout une équation)."],
[/./, "Rappel : une variable ne contient qu'une valeur à la fois ; chaque instruction « mettre » remplace l'ancienne valeur. Exécute le script ligne par ligne en notant les valeurs dans un tableau."]
]
};
const list = R[chap] || [[/./, '']];
for (const [re, txt2] of list) if (re.test(txt)) return txt2;
return list[list.length - 1][1];
},
_h3a_p(n) {
const s = this.formatDecimal(n);
return n < 0 ? `(${s})` : s;
},
_h3a_fr(n, d) {
const [a, b] = this.simplifyFraction(n, d);
if (b === 1) return `${a}`;
return `${a < 0 ? '-' : ''}\\dfrac{${Math.abs(a)}}{${b}}`;
},
_h3a_svgWrap(W, H, inner, maxW = 340) {
return `\n<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">` +
`<svg class="geo-svg-figure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="max-width:${Math.min(W, maxW)}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">` +
inner + `</svg></div>\n\n`;
},
_h3a_factors(n) {
const f = [];
let m = Math.abs(n);
for (let p = 2; p * p <= m; p++) while (m % p === 0) { f.push(p); m /= p; }
if (m > 1) f.push(m);
return f;
},
_h3a_legacyFix(chap, t, q) {
const title = q.title || '';
if (chap === 'N3' && /Préfixes/.test(title)) {
q.hint1 = "Demande-toi d'abord si ce préfixe désigne un multiple (plus grand que l'unité) ou une fraction de l'unité : l'exposant sera positif ou négatif.";
q.hint2 = "Rappel : les préfixes usuels vont de trois en trois puissances de 10 : kilo = mille, méga = million, giga = milliard ; milli = millième, micro = millionième, nano = milliardième.";
}
if (chap === 'N3' && /combinés|Puissance de puissance et quotient|Puissances imbriquées/.test(title)) {
q.hint1 = /imbriquées|Puissance de puissance/.test(title)
? "Procède par étapes : d'abord la puissance de puissance, ensuite le produit éventuel au numérateur, enfin le quotient. Attention aux exposants négatifs."
: "Compte les facteurs $10$ : un exposant négatif place les facteurs de l'autre côté de la fraction ($10^{-3} = \\dfrac{1}{10^{3}}$). Simplifie ensuite les facteurs communs au numérateur et au dénominateur.";
}
if (chap === 'N4') {
const H = [
[/\$x \+ a = b\$/, "Pour isoler $x$, soustrais aux deux membres le nombre qui est ajouté à $x$."],
[/\$x - a = b\$/, "Pour isoler $x$, ajoute aux deux membres le nombre qui est soustrait à $x$."],
[/\$a - x = b\$/, "Soustrais d'abord aux deux membres le nombre écrit devant $-x$ pour isoler $-x$, puis passe à l'opposé."],
[/\$ax \+ c = b\$/, "Isole d'abord le terme en $x$ en soustrayant le terme constant aux deux membres, puis divise par le coefficient de $x$."],
[/\$ax - c = b\$/, "Isole d'abord le terme en $x$ en ajoutant aux deux membres le nombre soustrait, puis divise par le coefficient de $x$."],
[/\$c - ax = b\$/, "Soustrais d'abord aux deux membres le nombre seul du membre de gauche, puis divise par le coefficient de $x$ (attention : il est négatif)."],
[/quotient/, "Isole d'abord le quotient en soustrayant le terme constant aux deux membres, puis multiplie les deux membres par le dénominateur."],
[/\(ax - b\)\(x \+ c\)/, "Écris les deux équations du premier degré obtenues en annulant chaque facteur, puis résous chacune d'elles."],
[/terme en \$x\$ négatif/, "Regroupe les termes en $x$ dans un membre et les nombres dans l'autre, en ajoutant ou soustrayant le même terme aux deux membres."]
];
for (const [re, h] of H) if (re.test(title)) { q.hint1 = h; break; }
}
if (chap === 'Org2') {
if (/Rétro-calcul/.test(title)) q.hint1 = "Calcule le total des coefficients (examen final compris), puis le total de points nécessaire pour atteindre la moyenne visée ; la note de l'examen doit combler la différence avec les points déjà obtenus.";
else if (/médiane \(effectif pair\)/.test(title)) q.hint1 = "L'effectif est pair : repère les deux valeurs situées au milieu de la série rangée, puis calcule leur moyenne.";
else if (/médiane \(effectif impair\)/.test(title)) q.hint1 = "L'effectif est impair : repère la valeur située exactement au milieu de la série rangée (autant de valeurs avant qu'après).";
}
if (chap === 'Org4') {
const H = [
[/SANS remise \(Même couleur\)/, "Imagine le tableau à double entrée des boules numérotées (1er tirage en ligne, 2e tirage en colonne) : une boule ne sort pas deux fois, donc la diagonale est barrée. Compte les cases « deux rouges » et les cases « deux vertes », puis divise par le nombre de cases non barrées."],
[/SANS remise \(Couleurs différentes\)/, "Imagine le tableau à double entrée des boules numérotées, diagonale barrée (une boule ne sort pas deux fois). Compte les cases « rouge puis verte » et les cases « verte puis rouge », puis divise par le nombre de cases non barrées."],
[/SANS remise/, "Imagine le tableau à double entrée des boules numérotées, diagonale barrée (une boule ne sort pas deux fois). Compte les cases « deux rouges », puis divise par le nombre de cases non barrées."],
[/deux couleurs différentes/, "Avec remise, toutes les cases du tableau à double entrée des billes numérotées sont possibles. Compte les cases « rouge puis verte » et les cases « verte puis rouge », puis divise par le nombre total de cases."],
[/avec remise/, "Avec remise, toutes les cases du tableau à double entrée des billes numérotées (une ligne et une colonne par bille) sont possibles. Compte les cases qui conviennent, puis divise par le nombre total de cases."],
[/contraire/, "Calcule d'abord la probabilité de l'événement « tirer une boule gagnante », puis déduis celle de son contraire."],
[/tirage dans une urne/, "Compte les boules de la couleur demandée, puis le nombre total de boules : chaque boule a la même chance d'être tirée."],
[/événement simple/, "Écris la liste des faces du dé qui réalisent l'événement (attention à « inférieur ou égal » / « strictement »), puis compare au nombre total de faces."],
[/Probabilit/, "Compte les issues favorables à l'événement, puis le nombre total d'issues possibles (toutes équiprobables), et forme le quotient avant de le simplifier."]
];
for (const [re, h] of H) if (re.test(title)) { q.hint1 = h; break; }
}
const MAP = {
N1: [
[/Addition de fractions \(même/, "Les deux fractions ont déjà le même dénominateur : garde-le et additionne seulement les numérateurs, puis simplifie si possible."],
[/Soustraction de fractions \(même/, "Les deux fractions ont déjà le même dénominateur : garde-le et soustrais seulement les numérateurs, puis simplifie si possible."],
[/Soustraction avec dénominateurs multiples/, "L'un des dénominateurs est un multiple de l'autre : transforme la fraction qui a le plus petit dénominateur pour obtenir le même dénominateur que l'autre."],
[/Addition avec dénominateurs multiples/, "L'un des dénominateurs est un multiple de l'autre : c'est lui le dénominateur commun. Transforme l'autre fraction, puis additionne les numérateurs."],
[/Division de fractions/, "Remplace la division par une multiplication par l'inverse de la seconde fraction, puis simplifie avant de multiplier."],
[/parenthèses prioritaires/, "Commence par le calcul entre parenthèses (mise au même dénominateur), puis effectue la multiplication et simplifie."],
[/Priorité de la multiplication/, "La multiplication est prioritaire : calcule d'abord le produit des deux dernières fractions, puis fais l'addition en mettant au même dénominateur."]
],
Org1: [
[/Calcul d'image par une fonction affine/, "Remplace $x$ par le nombre donné dans la formule, puis calcule en commençant par la multiplication."],
[/Image d'un nombre négatif/, "Le nombre de départ est négatif : écris-le entre parenthèses à la place de $x$ et applique la règle des signes pour le produit avant d'ajouter."],
[/Image par une fonction linéaire/, "Pour une fonction linéaire $g$, définie par $g(x) = ax$, l'image d'un nombre s'obtient en le multipliant par le coefficient $a$."],
[/nombre manquant/, "Remplace $x$ et $f(x)$ par les valeurs connues : tu obtiens une équation d'inconnue $b$, qu'il reste à résoudre."],
[/Point d'une représentation/, "L'abscisse du point est connue : remplace $x$ par cette valeur (entre parenthèses si elle est négative) et calcule le carré avant le produit."],
[/intersection/, "Au point d'intersection, les deux fonctions prennent la même valeur : écris l'équation $f(x) = g(x)$ et résous-la."]
],
Org3: [
[/Image par une fonction affine/, "Remplace $x$ par le nombre donné (entre parenthèses s'il est négatif) : effectue d'abord la multiplication, puis l'addition."],
[/Image par une fonction linéaire/, "Remplace $x$ par le nombre donné dans $f(x) = ax$ : il suffit de le multiplier par le coefficient."],
[/Antécédent par une fonction linéaire/, "Chercher un antécédent, c'est résoudre $f(x) = $ (valeur donnée) : ici, il suffit de diviser par le coefficient."],
[/Antécédent par une fonction affine/, "Résous l'équation $f(x) = $ (valeur donnée) : soustrais d'abord le terme constant aux deux membres, puis divise par le coefficient de $x$."],
[/Calcul du coefficient directeur/, "Utilise les coordonnées des deux points : différence des ordonnées divisée par la différence des abscisses, en gardant le même ordre."],
[/Déterminer l'ordonnée à l'origine/, "Le point donné appartient à la droite : remplace ses coordonnées dans $f(x) = ax + b$ (avec la valeur connue de $a$), puis isole $b$."]
],
Algo: [
[/Programme de calcul Scratch \(Cycle 4\)/, "Applique les instructions du script dans l'ordre au nombre choisi, en notant le résultat après chaque bloc."],
[/Boucle de répétition/, "Compte combien de fois le bloc « ajouter » est exécuté et ce qu'il ajoute à chaque passage, sans oublier la valeur de départ de la variable."],
[/Si \/ Alors \/ Sinon/, "Teste d'abord la condition avec la valeur de départ de la variable : une seule des deux branches est exécutée."],
[/avec relatifs/, "Applique les blocs dans l'ordre au nombre choisi : attention aux règles de signes lors de la soustraction et de la multiplication."],
[/Boucle et calcul de puissances/, "Note la valeur de $x$ après chaque passage dans la boucle : à chaque tour, elle est multipliée par le même nombre."],
[/Égalité de deux programmes/, "Écris l'expression obtenue par chaque programme à partir d'un nombre $x$, puis cherche $x$ pour que les deux expressions soient égales."]
],
N5: [
[/Fraction irréductible via décomposition/, "Décompose le numérateur et le dénominateur en produits de facteurs premiers, puis supprime les facteurs premiers communs."],
[/Pavage/, "Combien de dalles tiennent dans la longueur du rectangle ? Et dans la largeur ?"]
]
};
for (const [re, h] of (MAP[chap] || [])) if (re.test(title)) { q.hint1 = h; break; }
return q;
},
_h5_run(ch, tier, mastery) {
const t = this.resolveTier(tier);
const cfg = this['_h5_cfg' + ch]();
const fams = cfg.f[t] || [];
const wOld = (cfg.old && cfg.old[t - 1]) || 0;
let q = null;
const r = Math.random() * (fams.length + wOld);
if (r >= fams.length) {
for (let i = 0; i < 40 && !q; i++) {
const c = this['_h5_old' + ch](t, mastery);
if (!(cfg.ban && cfg.ban.test(String(c.title || '')))) q = this._h5_fixOld(c, cfg, t);
}
}
if (!q) {
const fam = fams[Math.min(fams.length - 1, Math.floor(r))] || fams[0];
for (let i = 0; i < 25; i++) {
q = this['_h5_gen' + ch](t, fam);
if (!this._h5_hintBad(q.hint1, q) && !this._h5_hintBad(q.hint2, q) && q.hint1 !== q.hint2) break;
}
const h2Txt = String(q.hint2 || '');
const ownH2 = /^\*\*[^*]+\*\*\s*:/.test(h2Txt) && !/\bici\b/i.test(h2Txt) ? this._h5_h2spec(q) : null;
const ownOk = ownH2 && !this._h5_hintBad(ownH2, q) ? ownH2 : null;
if (ownOk || this._h5_h2Bare(q)) {
const spec = ownOk || this._h5_stepHint(q) || this._h5_firstStep(q);
if (spec && spec !== q.hint1) {
if (!/Rappel de cours/.test(String(q.solution || ''))) q.solution = `${q.solution}\n\n**Rappel de cours :** ${q.hint2}`;
q.hint2 = spec;
}
}
}
q.chapterId = ch;
q.tier = t;
if (q.type !== 'mcq' && [10, 12, 24, 60, 90, 100, 180, 360, 1000].includes(+String(q.answer).replace(',', '.'))) q._hintLeakOk = true;
if (!/irréductible/i.test(String(q.statement || ''))) q.acceptUnreduced = true;
return q;
},
_h5_fixOld(q, cfg, t) {
const title = String(q.title || '');
const look = (arr) => { for (const [re, txt] of (arr || [])) if (re.test(title)) return typeof txt === 'function' ? txt(q) : txt; return null; };
const h1 = look(cfg.h1), h2 = look(cfg.h2) || (cfg.h2def ? cfg.h2def[t - 1] : null);
if (h1 && ((cfg.force1 && cfg.force1.test(title)) || this._h5_hintBad(q.hint1, q))) q.hint1 = h1;
if (h2 && (cfg.forceH2 || !q.hint2 || q.hint2 === q.hint1 || this._h5_hintBad(q.hint2, q))) {
const spec = this._h5_h2spec(q) || this._h5_stepHint(q);
q.hint2 = spec && spec !== q.hint1 && !this._h5_hintBad(spec, q) ? spec : h2;
}
if (h2 && !/Propriété|Règle|Rappel/.test(String(q.solution || ''))) q.solution = `${q.solution}\n\n**Rappel de cours :** ${h2}`;
return q;
},
_h5_h2Bare(q) {
const h2 = String(q.hint2 || '');
if (!/^\*\*[^*]+\*\*\s*:/.test(h2) || /\bici\b/i.test(h2)) return false;
const st = new Set(this._h5_nums(q.statement));
return !this._h5_nums(h2).some(n => st.has(n) && !['1', '2', '3', '4', '10', '100', '180', '360'].includes(n));
},
_h5_firstStep(q) {
const sol = String(q.solution || '').replace(/\n\n\*\*Rappel de cours[\s\S]*$/, '');
const lines = sol.split('\n').map(l => l.trim()).filter(l => l && !/Conclusion|^\(|^On suppose\b/.test(l));
if (lines.length < 2) return null;
const s = lines[0].replace(/^\*\*Étape 1\*\*\s*:\s*/, '').replace(/^1\.\s*/, '');
if (/:$/.test(s) || /^[-•|]/.test(s)) return null;
const h = `Commence ainsi : ${s}`;
if (this._h5_hintBad(h, q)) return null;
if (q.type === 'mcq' && q.options) {
const words = x => String(x).toLowerCase().replace(/[$*]/g, ' ').split(/[^a-zà-ÿ0-9]+/).filter(w => w.length >= 4);
const good = words(q.options[q.correctIndex]), inH = new Set(words(h));
if (good.length && good.filter(w => inH.has(w)).length >= 0.6 * good.length) return null;
}
return h;
},
_h5_stepHint(q) {
const sol = String(q.solution || '').replace(/\n\n\*\*Rappel de cours[\s\S]*$/, '');
const maths = [...sol.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$\n]+)\$/g)].map(m => m[1] || m[2]);
const flat = s => String(s).replace(/\s/g, '');
const stFlat = flat(q.statement);
for (let i = 0; i < maths.length; i++) {
const m = maths[i].trim();
if (/\\implies|\\Rightarrow|\\quad|\\text\{ et/.test(m)) continue;
let parts = m.replace(/(^|[^<>\\])=(?!=)/g, '$1\u0001').split('\u0001').map(s => s.trim()).filter(Boolean);
parts = parts.filter((p, j) => j === 0 || p !== parts[j - 1]);
if (parts.length < 4) continue;
parts.splice(-2);
while (parts.length >= 2) {
const h = `Pose le calcul : $${parts.join(' = ')}$. Il te reste à le terminer.`;
if (!stFlat.includes(flat(parts[parts.length - 1])) && !this._h5_hintBad(h, q)) return h;
parts.pop();
}
}
return null;
},
_h5_h2spec(q) {
const title = String(q.title || '');
const st = String(q.statement || '').replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const sol = String(q.solution || '').replace(/\n\n\*\*Rappel de cours[\s\S]*$/, '');
const M = [...st.matchAll(/\$\$?([^$]+)\$\$?/g)].map(x => x[1].trim());
const m = re => st.match(re) || [];
const lens = [...st.matchAll(/= (\d+(?:\{,\}\d+)?)\\text\{ cm\}/g)].map(x => x[1]).sort((a, b) => parseFloat(a.replace('{,}', '.')) - parseFloat(b.replace('{,}', '.')));
const degs = [...st.matchAll(/= (\d+)\^\\circ/g)].map(x => x[1]);
const rows = [...st.matchAll(/^\|(?![:-])[^|]*\|\s*\$([^$]*)\$\s*\|\s*\$([^$]*)\$\s*\|/gm)].map(r => [r[1], r[2]]);
const pows = [...st.matchAll(/(\d+)\^\{?(\d+)\}?/g)].filter(x => +x[2] >= 2 && +x[2] <= 5).map(x => `$${x[0]} = ${Array(+x[2]).fill(x[1]).join(' \\times ')}$`);
const OP = { somme: 'additionne', différence: 'soustrait', produit: 'multiplie', quotient: 'divise', division: 'divise' };
const T = [
[/Vocabulaire fondamental/, () => { const w = (m(/\b(somme|différence|produit|quotient)\b/i)[1] || '').toLowerCase(); return OP[w] ? `Le mot « ${w} » indique que l'on ${OP[w]} les deux nombres : écris ce calcul, puis effectue-le.` : null; }],
[/Nommer les termes/, () => { const w = (m(/\b(somme|différence|produit|quotient|division)\b/i)[1] || '').toLowerCase(); return OP[w] ? `Il s'agit d'une ${w} : cherche le nom donné aux nombres que l'on ${OP[w]}.` : null; }],
[/Nature d'un calcul/, () => M[0] ? `Dans $${M[0]}$, repère ce qui est prioritaire, puis demande-toi quelle opération reste à faire tout à la fin.` : null],
[/Somme de deux nombres opposés/, () => { const d = m(/\d+/)[0]; return d ? `Deux nombres opposés ont la même distance à zéro, ici $${d}$, et des signes contraires.` : null; }],
[/Opposé d'un nombre/, () => { const d = m(/\d+/)[0]; return d ? `L'opposé a la même distance à zéro, ici $${d}$ : seul le signe change.` : null; }],
[/Comparaison de nombres relatifs \(le plus (grand|petit)\)/, () => {
const g = /grand/.test(title), n = [...st.matchAll(/\$([+-]?\d+)\$/g)].map(x => x[1]);
if (n.length < 2) return null;
if (n[0][0] === '-' && n[1][0] === '-') return `Les distances à zéro sont $${n[0].slice(1)}$ et $${n[1].slice(1)}$. Entre deux nombres négatifs, le plus ${g ? 'grand est le plus proche' : 'petit est le plus éloigné'} de zéro.`;
return `Regarde d'abord les signes de $${n[0]}$ et $${n[1]}$ : un nombre négatif est toujours plus petit qu'un nombre positif.`;
}],
[/Comparaison à l'aide de la distance à zéro/, () => { const n = [...st.matchAll(/\$-(\d+)\$/g)].map(x => x[1]); return n.length >= 2 ? `Les distances à zéro sont $${n[0]}$ et $${n[1]}$ : lequel des deux nombres est le plus proche de zéro, donc le plus à droite ?` : null; }],
[/Chaîne de calculs de relatifs/, () => { const c = m(/\[([^\]]+)\]/)[1]; return c ? `Commence par l'intérieur du crochet : $${c.trim()}$. Remplace chaque soustraction par l'addition de l'opposé, puis reporte le résultat.` : null; }],
[/numérateur manquant$/, () => { const f = m(/\\frac\{(\d+)\}\{(\d+)\}\s*=\s*\\frac\{x\}\{(\d+)\}/); return f[0] ? `Écris $\\frac{${f[1]} \\times ${f[3] / f[2]}}{${f[2]} \\times ${f[3] / f[2]}}$ et calcule le numérateur.` : null; }],
[/dénominateur manquant$/, () => { const f = m(/\\frac\{(\d+)\}\{(\d+)\}\s*=\s*\\frac\{(\d+)\}\{x\}/); return f[0] ? `Écris $\\frac{${f[1]} \\times ${f[3] / f[1]}}{${f[2]} \\times ${f[3] / f[1]}}$ et calcule le dénominateur.` : null; }],
[/Comparer une fraction à 1/, () => { const f = m(/\\frac\{(\d+)\}\{(\d+)\}/); return f[0] ? `Ici, compare le numérateur $${f[1]}$ et le dénominateur $${f[2]}$ : lequel est le plus grand ?` : null; }],
[/Coefficient multiplicateur entre fractions/, () => { const f = [...st.matchAll(/\\frac\{(\d+)\}\{(\d+)\}/g)]; return f.length >= 2 ? `Cherche le nombre $k$ tel que $${f[0][1]} \\times k = ${f[1][1]}$.` : null; }],
[/Comparaison de fractions de même dénominateur/, () => { const f = [...st.matchAll(/\\frac\{(\d+)\}\{(\d+)\}/g)]; return f.length >= 2 ? `Le dénominateur commun est $${f[0][2]}$ : compare seulement les numérateurs $${f[0][1]}$ et $${f[1][1]}$.` : null; }],
[/Addition à trou/, () => { const f = m(/\\frac\{(\d+)\}\{\d+\}\s*\+\s*\\frac\{x\}\{\d+\}\s*=\s*\\frac\{(\d+)\}/); return f[0] ? `Cherche le nombre qui, ajouté à $${f[1]}$, donne $${f[2]}$.` : null; }],
[/Identifier la base/, () => pows[0] ? `Écris ${pows[0]} : le nombre qui se répète est la base.` : null],
[/Identifier l'exposant/, () => pows[0] ? `Écris ${pows[0]} : le nombre de facteurs égaux est l'exposant.` : null],
[/dont le carré est donné/, () => { const n = m(/x\^2 = (\d+)/)[1]; return n ? `Cherche dans la table des carrés un nombre $x$ tel que $x \\times x = ${n}$.` : null; }],
[/Comparer deux puissances|Calcul combiné avec des puissances|Vrai ou Faux|Priorités opératoires : produits/, () => pows.length ? `Commence par écrire les puissances sous forme de produit : ${pows.join(' ; ')}.` : null],
[/Priorités opératoires : parenthèses/, () => { const c = m(/\(([^()]*\^[^()]*)\)/)[1]; return c ? `Commence par la parenthèse : dans $${c.trim()}$, la puissance est prioritaire.` : null; }],
[/Valeur d'une expression littérale \(b - ax\)/, () => { const f = m(/([A-Z]) = (\d+) - (\d+)x/), x = m(/x = (\d+)/)[1]; return f[0] && x ? `Remplace $x$ par sa valeur : $${f[1]} = ${f[2]} - ${f[3]} \\times ${x}$. Effectue d'abord le produit.` : null; }],
[/Résoudre ax \+ b = c/, () => { const f = m(/(\d+)x \+ (\d+) = (\d+)/); return f[0] ? `Cherche d'abord la valeur de $${f[1]}x$ : quel nombre, augmenté de $${f[2]}$, donne $${f[3]}$ ?` : null; }],
[/Distance à zéro sur un axe/, () => `Le signe de l'abscisse indique seulement de quel côté de l'origine se trouve le point. Compte les graduations qui le séparent de l'origine.`],
[/Lecture d'(ordonnée|abscisse)/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Dans $(${c[1]} ; ${c[2]})$, le premier nombre est l'abscisse et le second l'ordonnée.` : null; }],
[/Position d'un point sur les axes/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Pars de l'origine avec les coordonnées $(${c[1]} ; ${c[2]})$ : déplace-toi horizontalement de l'abscisse, puis verticalement de l'ordonnée. Sur quelle droite restes-tu ?` : null; }],
[/Symétrie par rapport à l'axe des abscisses/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Le point $(${c[1]} ; ${c[2]})$ et son symétrique sont sur une même droite verticale, de part et d'autre de l'axe horizontal $(Ox)$.` : null; }],
[/Symétrie par rapport à l'axe des ordonnées/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Le point $(${c[1]} ; ${c[2]})$ et son symétrique sont sur une même droite horizontale, de part et d'autre de l'axe vertical $(Oy)$.` : null; }],
[/Symétrie centrale par rapport à l'origine/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Le symétrique de $(${c[1]} ; ${c[2]})$ est de l'autre côté de l'origine, à la même distance : chaque coordonnée est remplacée par son opposée.` : null; }],
[/Définition de la symétrie centrale/, () => `Un demi-tour autour du centre amène le point sur son image : le point, le centre et l'image sont alignés. Où se trouve alors le centre, sachant qu'il est à la même distance des deux autres ?`],
[/Angle du demi-tour/, () => `Un tour complet mesure $360^\\circ$ : quelle fraction de ce tour représente un demi-tour ?`],
[/Position relative d'une droite/, () => `Imagine la droite tournée d'un demi-tour autour du centre : sa direction change-t-elle ? Regarde ensuite si, d'après l'énoncé, elle passe par le centre.`],
[/Conservation des angles/, () => `Découpe mentalement l'angle et fais-lui faire un demi-tour : son ouverture change-t-elle ?`],
[/Conservation de l'aire/, () => `Fais faire un demi-tour à la figure autour du centre : change-t-elle de forme ou de dimensions ?`],
[/Angles d'un triangle équilatéral/, () => `Note $a$ la mesure commune des trois angles : on a $a + a + a = 180^\\circ$.`],
[/Somme des angles d'un triangle/, () => degs.length >= 2 ? `Additionne d'abord les angles connus : $${degs[0]}^\\circ + ${degs[1]}^\\circ$.` : null],
[/isocèle \(Angle à la base connu\)/, () => degs[0] ? `Les deux angles à la base mesurent chacun $${degs[0]}^\\circ$ : additionne-les, puis pense à la somme des angles du triangle.` : null],
[/figure combinée/, () => degs[0] ? `Première étape, dans le triangle rectangle : les deux angles aigus ont pour somme $90^\\circ$, et l'un d'eux mesure $${degs[0]}^\\circ$.` : null],
[/Triangle possible/, () => lens.length === 3 ? `La plus grande longueur est $${lens[2]}$ cm : calcule $${lens[0]} + ${lens[1]}$, puis compare les deux résultats.` : null],
[/Trois longueurs et points alignés/, () => lens.length === 3 ? `Calcule $${lens[0]} + ${lens[1]}$ et compare le résultat à $${lens[2]}$.` : null],
[/Caractérisation des quadrilatères/, () => `Relève la seule information donnée en plus de « parallélogramme », associe-la à la famille qu'elle caractérise et ne conclus pas au-delà de ce qui est donné.`],
[/Diagonales d'un losange/, () => `L'angle demandé a pour sommet le centre $O$ : ses côtés portent les deux diagonales du losange. Quelle est leur position relative ?`],
[/Faces latérales d'un prisme/, () => `Chaque côté de la base donne exactement une face latérale : compte les côtés de la base.`],
[/Conversion de volume : dm/, () => `Un décimètre cube contient exactement un litre : compare l'unité de départ et l'unité demandée.`],
[/Lecture d'un effectif maximal/, () => { const n = [...st.matchAll(/ : \$(\d+)\$/g)].map(x => `$${x[1]}$`); return n.length >= 2 ? `Compare un à un les effectifs de la liste : ${n.join(', ')}, et retiens le plus grand.` : null; }],
[/Retrouver un effectif manquant/, () => { const n = [...st.matchAll(/\$(\d+)\$/g)].map(x => x[1]); return n.length >= 3 ? `Additionne d'abord les effectifs connus : $${n.slice(1).join(' + ')}$, puis compare à l'effectif total.` : null; }],
[/Fréquence sous forme de fraction/, () => { const n = [...st.matchAll(/\$(\d+)\$/g)].map(x => +x[1]); return n.length >= 2 ? `Repère les deux nombres utiles : l'effectif du groupe, $${Math.min(n[0], n[1])}$, et l'effectif total, $${Math.max(n[0], n[1])}$. Lequel va au numérateur ?` : null; }],
[/nombre premier/, () => `Écris la liste des numéros, puis barre $1$ (qui n'est pas premier) et tout nombre qui a un diviseur autre que $1$ et lui-même.`],
[/Probabilité en pourcentage (sur|dans)/, () => { const n = m(/soit \$?(\d+)\$? (?:jetons|boules)/)[1]; return n ? `Écris d'abord la probabilité sous forme de fraction de dénominateur $${n}$, puis cherche une fraction égale de dénominateur $100$.` : null; }],
[/Dé à \d+ faces/, () => { const n = m(/à \$?(\d+)\$? faces/)[1]; return n ? `Parmi les $${n}$ faces, écris la liste de celles qui conviennent, puis compte-les.` : null; }],
[/^Coefficient de proportionnalité/, () => rows.length >= 2 ? `Choisis une colonne : le coefficient est le nombre par lequel on multiplie $${rows[0][0]}$ pour obtenir $${rows[1][0]}$.` : null],
[/Reconnaître un tableau de proportionnalité/, () => rows.length >= 2 ? `Calcule le quotient dans la première colonne : $\\frac{${rows[1][0]}}{${rows[0][0]}}$, puis fais de même dans la seconde.` : null],
[/Calculer une valeur dans un tableau/, () => { const k = m(/vaut \$([\d{},]+)\$/)[1]; return rows.length >= 2 && k ? `Dans la colonne du point d'interrogation, la première ligne vaut $${rows[0][1]}$ : applique-lui le coefficient $${k}$.` : null; }],
[/Retrouver la valeur de départ/, () => { const k = m(/vaut \$([\d{},]+)\$/)[1]; return rows.length >= 2 && k ? `Cherche le nombre qui, multiplié par $${k}$, donne $${rows[1][1]}$.` : null; }],
[/Quatrième proportionnelle dans un tableau/, () => { const f = m(/\$(\d+)\\text\{ kg\}\$ de [^$]*\$(\d+)\$ €/); return f[0] ? `Commence par le prix d'un kilogramme : $${f[2]} \\div ${f[1]}$.` : null; }],
[/Consommation de carburant/, () => { const d = [...st.matchAll(/\$(\d+)\\text\{ km\}\$/g)].map(x => x[1]); return d.length >= 2 ? `Compare les distances : pose $${d[1]} \\div ${d[0]}$ pour savoir combien de fois le trajet contient $${d[0]}$ km.` : null; }],
[/Prix soldé après une réduction/, () => { const f = m(/\$(\d+)\$ €[\s\S]*?\$(\d+)\\?%\$/); return f[0] ? `Calcule d'abord la remise : $\\frac{${f[2]}}{100} \\times ${f[1]}$ euros.` : null; }],
[/Calcul d'un pourcentage d'une quantité/, () => { const f = m(/\$(\d+)\$[^$]*\$(\d+)\\?%\$/); return f[0] ? `Écris le calcul à effectuer : $\\frac{${f[2]}}{100} \\times ${f[1]}$.` : null; }],
[/Vitesse en \d+ minutes/, () => { const f = m(/en (\d+) minutes/)[1]; return f ? `Cherche combien de fois $${f}$ minutes sont contenues dans une heure : la distance est multipliée par ce nombre.` : null; }],
[/Programme de calcul Scratch/, () => { const c = (sol.match(/\$\$([^$=]+) =/) || [])[1]; return c ? `Remplace « réponse » par le nombre choisi : le lutin calcule $${c.trim()}$.` : null; }],
[/Distance totale dans une boucle/, () => { const p = m(/avancer de (\d+) pas/)[1]; return p ? `À chaque répétition, le lutin avance de $${p}$ pas : écris le produit à effectuer avec le nombre de répétitions.` : null; }],
[/Retrouver le nombre de départ dans Scratch/, () => { const c = (sol.match(/\(\$(\d+ - \d+) = /) || [])[1]; return c ? `Commence par annuler la dernière opération : $${c}$. Il restera à annuler la multiplication.` : null; }],
[/Reconnaissance de figure/, () => 'Le lutin trace un côté à chaque répétition : compte les répétitions pour connaître le nombre de côtés, puis cherche le nom du polygone régulier qui a ce nombre de côtés.'],
[/Longueur du segment image|Conservation de la longueur d'un segment/, () => "Un demi-tour déplace le segment sans l'étirer : compare $[A'B']$ avec le segment de départ et cherche sa longueur dans l'énoncé."],
[/Côtés opposés d'un parallélogramme/, () => { const a = m(/on donne \$([A-Z]+) =/)[1], b = m(/côté opposé \$([A-Z]+)\$/)[1]; return a && b ? `Ici, $[${a}]$ et $[${b}]$ se font face dans le parallélogramme : repère la longueur donnée et applique la propriété.` : null; }],
[/Angles opposés d'un parallélogramme/, () => "Ici, les sommets $A$ et $C$ se font face dans le parallélogramme $ABCD$ : repère la mesure donnée et applique la propriété."],
[/Reconnaître une paire d'angles/, () => {
const a = sol.match(/même sommet \$([A-Z])\$/), b = sol.match(/sommets différents \(\$([A-Z])\$ et \$([A-Z])\$\)/);
if (a) return `Ici, les angles $x$ et $y$ ont le même sommet $${a[1]}$ : ont-ils un côté commun, ou leurs côtés sont-ils dans le prolongement l'un de l'autre ?`;
if (b) return `Ici, les angles $x$ et $y$ ont deux sommets différents, $${b[1]}$ et $${b[2]}$ : sont-ils du même côté de la sécante ou de part et d'autre ? Sont-ils entre les deux droites ?`;
return null;
}],
[/Démontrer que deux droites/, () => { const k = sol.match(/marqués sont (alternes-internes|correspondants)/); return k ? `Ici, les deux angles marqués sont ${k[1]} : si les droites étaient parallèles, que saurais-tu de leurs mesures ? Compare ensuite avec ce que tu lis sur la figure.` : null; }],
[/les droites sont-elles parallèles/, () => { const k = sol.match(/angle de \$(\d+)°\$ mesure/); return k ? `Ici, commence par l'angle de $${k[1]}°$ : calcule l'angle qui lui est adjacent, puis compare-le à l'autre angle marqué.` : null; }],
[/Quelle mesure pour que les droites/, () => "Ici, repère le nom de la paire formée par l'angle $x$ et l'angle dont la mesure est écrite. Pour que $(d)$ et $(d')$ soient parallèles, que doit-on avoir entre ces deux mesures ?"],
[/Lire un diagramme en barres/, () => { const c = m(/catégorie « ([^»]+?) »/)[1]; return c ? `Ici, repère la barre « ${c} » et suis son sommet horizontalement jusqu'à l'axe des effectifs ; regarde d'abord de combien on avance à chaque graduation.` : null; }],
[/Repérer un maximum sur un graphique/, () => /\*\*(En quelle|Quel jour|Quel mois|À quel|Quelle heure)/.test(st) ? "Ici, repère le point le plus haut, puis descends verticalement jusqu'à l'axe horizontal : c'est cette graduation qu'il faut donner, pas la hauteur du point." : null],
[/Pourcentage simple/, () => { const k = sol.match(/\$(\d+) \\times \\dfrac\{(\d+)\}\{100\}/); return k ? `Ici, tu cherches $${k[2]}\\,\\%$ de $${k[1]}$ : écris le calcul $${k[1]} \\times \\dfrac{${k[2]}}{100}$, puis cherche comment le faire de tête.` : null; }],
[/Point à placer pour tracer/, () => { const k = sol.match(/Pour \$([a-zA-Z]) = ([^$]+)\$/); return k ? `Ici, cherche dans le tableau la colonne où $${k[1]} = ${k[2]}$ : ce nombre donne l'abscisse du point, et celui écrit juste en dessous donne son ordonnée.` : null; }],
[/Placer un point de coordonnées/, () => {
const c = m(/\$([A-Z])\((-?[\d{},]+) ; (-?[\d{},]+)\)\$/);
if (!c[3]) return null;
const sens = (v, pos, neg) => (/^-/.test(v) ? neg : (/^0(\{,\}0*)?$/.test(v) ? null : pos));
const a = sens(c[2], 'vers la droite', 'vers la gauche'), b = sens(c[3], 'vers le haut', 'vers le bas');
return `Ici, pour $${c[1]}(${c[2]} ; ${c[3]})$ : ${a ? `l'abscisse $${c[2]}$ te fait partir ${a}` : "l'abscisse nulle te laisse sur l'axe vertical"}, puis ${b ? `l'ordonnée $${c[3]}$ te fait aller ${b}` : "l'ordonnée nulle te laisse sur l'axe horizontal"}.`;
}],
[/Placer des parenthèses/, () => { const n = m(/donne \*\*(-?\d+)\*\*/)[1]; return M[0] && n ? `Ici, calcule d'abord $${M[0]}$ sans parenthèses : obtiens-tu $${n}$ ? Sinon, essaie d'entourer une addition ou une soustraction : quelle opération se fait alors en premier ?` : null; }],
[/Nature d'un parallélogramme/, () => { const d = m(/tel que : ([^\n]+?)\.(?:\n|$)/)[1]; return d ? `Ici, tu sais que : ${d}. Décide d'abord si cela donne un angle droit ou des diagonales de même longueur, puis si cela donne deux côtés consécutifs égaux ou des diagonales perpendiculaires.` : null; }],
[/Compléter un tableau de proportionnalité/, () => {
const tb = st.split('\n').filter(l => /^\|(?!\s*:?-)/.test(l)).map(l => l.split('|').slice(2, -1).map(c => c.replace(/\$/g, '').trim()));
if (tb.length < 2) return null;
const j = tb[0].findIndex((v, i) => v !== '?' && v !== '0' && tb[1][i] && tb[1][i] !== '?');
if (j < 0) return null;
const fin = tb[0].includes('?') ? "Dans la colonne du point d'interrogation, tu connais le nombre du bas : fais l'opération inverse." : "Fais de même dans la colonne du point d'interrogation.";
return `Ici, prends une colonne complète : pour passer de $${tb[0][j]}$ à $${tb[1][j]}$, on multiplie par le même nombre que dans toutes les colonnes, soit $${tb[1][j]} \\div ${tb[0][j]}$. ${fin}`;
}],
[/Trouver la solution parmi plusieurs nombres/, () => {
const a = m(/Parmi les nombres \$(-?[\d{},]+)/)[1], e = m(/égalité\*\* \$([^$]+)\$/)[1];
if (!a || !e) return null;
const l = (e.replace(/\\[a-zA-Z]+/g, '').match(/[a-zA-Z]/) || [])[0];
return l ? `Ici, commence par $${a}$ : remplace $${l}$ par $${a}$ dans $${e}$. Les deux membres sont-ils égaux ? Sinon, passe au nombre suivant.` : null;
}],
[/Comparer à un nombre donné/, () => { const k = m(/strictement (inférieurs|supérieurs) à \$(-?[\d{},]+)\$/); return k[2] ? `Ici, compare chaque nombre à $${k[2]}$, un par un : coche ceux qui lui sont strictement ${k[1]} (un nombre égal à $${k[2]}$ ne compte pas), puis compte les coches.` : null; }],
[/Signification d'une écriture littérale/, () => {
const e = M[0], f = '([a-z]|\\d+(?:\\{,\\}\\d+)?)';
if (!e) return null;
const pr = e.match(new RegExp(`^${f} \\\\times ${f}$`)), im = e.match(new RegExp(`^${f}([a-z])$`)), pw = e.match(/^([a-z])\^\{?(\d+)\}?$/);
const dbl = e.match(/^(\d+) \\times ([a-z]) \\times ([a-z])$/);
if (dbl && dbl[2] === dbl[3]) return `Ici, la lettre $${dbl[2]}$ est répétée : comment écrire $${dbl[2]} \\times ${dbl[2]}$ avec un exposant ? Vois ensuite quel signe $\\times$ tu peux supprimer.`;
if (pr) return pr[1] === pr[2] ? `Ici, le facteur $${pr[1]}$ est répété : comment écrire ce produit avec un exposant ?` : `Ici, dans $${e}$, peut-on supprimer le signe $\\times$ ? Rappelle-toi aussi dans quel ordre on écrit un nombre et une lettre.`;
if (im) return `Ici, aucun signe n'est écrit entre $${im[1]}$ et $${im[2]}$ : quelle opération est sous-entendue ? Réécris l'expression avec ce signe.`;
if (pw) return `Ici, l'exposant $${pw[2]}$ indique combien de fois $${pw[1]}$ est répété comme facteur : écris ce produit en entier.`;
return null;
}],
[/Choisir une justification/, () => { const d = m(/triangle \$\w+\$, ([^\n]+?)\.?\n/)[1]; return d ? `Ici, l'information donnée est : ${d}. Relis chaque justification : laquelle s'appuie sur cette information, et pas sur une autre ?` : null; }],
[/Patron d'un prisme droit/, () => { const a = m(/de côtés \$(\d+)\$ cm/)[1]; return a ? `Ici, les trois faces latérales sont posées côte à côte : la première a pour longueur $${a}$ cm. Quelles sont les longueurs des deux autres, et que faut-il en faire ?` : null; }],
[/Compter les issues/, () => {
if (/un dé /.test(st)) return "Ici, écris la liste des numéros que le dé peut afficher, du plus petit au plus grand, puis compte-les.";
if (/roue/.test(st)) return "Ici, chaque secteur de la roue donne une issue : deux secteurs différents sont deux issues différentes, même s'ils se ressemblent.";
if (/carton/.test(st)) return "Ici, chaque carton est une issue, même si deux cartons portent la même lettre : compte les cartons lettre par lettre, sans oublier les répétitions.";
return null;
}],
[/Comparer deux probabilités/, () => { const k = m(/contient \$(\d+)\$ boules dont \$(\d+)\$[^$]*\$(\d+)\$ boules dont \$(\d+)\$/); return k[4] ? `Ici, écris la probabilité dans chaque sac sous forme de fraction : $\\dfrac{${k[2]}}{${k[1]}}$ pour le sac A et $\\dfrac{${k[4]}}{${k[3]}}$ pour le sac B. Il te reste à les comparer.` : null; }],
[/Point de la médiatrice/, () => { const k = m(/point \$([A-Z])\$ appartient à la médiatrice du segment \$\[([A-Z])([A-Z])\]\$/); return k[3] ? `Ici, $${k[1]}$ est sur la médiatrice de $[${k[2]}${k[3]}]$ : compare sa distance à $${k[2]}$ et sa distance à $${k[3]}$.` : null; }],
[/Point équidistant et médiatrice/, () => { const k = m(/point \$([A-Z])\$ est le point d'intersection des médiatrices du triangle \$([A-Z])([A-Z])([A-Z])\$/); return k[4] ? `Ici, $${k[1]}$ est sur la médiatrice de $[${k[2]}${k[3]}]$ : que peux-tu dire de $${k[1]}${k[2]}$ et $${k[1]}${k[3]}$ ? Fais de même avec la médiatrice de $[${k[3]}${k[4]}]$.` : null; }],
[/Droites remarquables : point équidistant/, () => { const k = m(/point \$([A-Z])\$ vérifie \$[A-Z]([A-Z]) = [A-Z]([A-Z])\$/); return k[3] ? `Ici, $${k[1]}$ est à la même distance de $${k[2]}$ et de $${k[3]}$. Attention à « à coup sûr » : les points qui vérifient cela forment-ils un seul point, ou toute une droite ?` : null; }],
[/Droites remarquables : nommer une droite/, () => { const d = m(/s'appelle la droite ([^?]+?) \?/)[1]; return d ? `Ici, la droite est décrite ainsi : « ${d} ». Note ce qui est imposé (un sommet ? un milieu ? un angle droit ?), puis cherche le mot qui correspond exactement.` : null; }],
[/Droites remarquables : définition/, () => { const d = m(/\*\*(la (?:médiatrice|médiane|hauteur)[^*]*)\*\*/)[1]; return d ? `Ici, pour ${d}, demande-toi : la droite doit-elle passer par un sommet ? par le milieu d'un côté ? former un angle droit ? Écarte les propositions qui ne respectent pas tout cela.` : null; }],
[/Le plus (petit|grand) de quatre relatifs/, () => {
const ns = M[0] ? M[0].split(/\\; ; \\;/).map(x => x.trim()) : [];
if (ns.length < 2) return null;
const l = ns.map(x => `$${x}$`), liste = `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}`;
return `Ici, classe ${liste} en deux groupes : les négatifs d'un côté, les positifs de l'autre. ${/petit/.test(title) ? "S'il y a plusieurs négatifs, compare leurs distances à zéro." : "S'il y a plusieurs positifs, compare-les entre eux."}`;
}],
[/Choisir une représentation/, () => { const d = m(/pour \*\*([^*]+)\*\*/)[1]; return d ? `Ici, le but est de ${d}. Ces catégories forment-elles ensemble un total ? Une date ou une durée est-elle en jeu ?` : null; }],
[/Encadrer par deux carrés/, () => {
const X = +(m(/n\^2 < (\d+)/)[1] || 0), n = Math.floor(Math.sqrt(X)), b = n > 10 ? 10 : (n > 5 ? 5 : 0);
return b ? `Ici, essaie un premier carré : $${b}^2 = ${b * b}$ est-il plus petit que $${X}$ ? Monte ensuite d'un entier à la fois jusqu'à dépasser $${X}$.` : null;
}],
[/Calculer un carré/, () => { const k = (M[0] || '').match(/^([\d{},]+)\^\{?2\}?$/); return k ? `Ici, attention : $${M[0]}$ ne veut pas dire $${k[1]} \\times 2$. C'est $${k[1]}$ multiplié par lui-même : pose ce produit.` : null; }],
[/Calcul avec des carrés/, () => { const k = (M[0] || '').match(/(\d+)\^\{?2\}?/); return k ? `Ici, commence par les carrés, qui sont prioritaires : $${k[1]}^2 = ${k[1]} \\times ${k[1]}$. Fais de même pour les autres carrés, puis termine en respectant les priorités.` : null; }],
[/Tableur : choisir la bonne formule/, () => { const c = m(/saisir en ([A-Z]\d+) \?/)[1]; return c ? `Ici, la formule va dans la cellule ${c} : repère les cellules qui contiennent les valeurs (pas les titres), vérifie que ${c} n'est pas dans la plage, puis regarde si la formule fait bien le calcul demandé.` : null; }],
[/Reconnaître une droite remarquable/, () => "Ici, regarde d'abord si la droite rouge passe par un sommet. Cherche ensuite sur la figure un petit carré (angle droit), puis des traits identiques sur un côté (milieu) : note ce que tu vois avant de lire les propositions."],
[/Lire les codages d'une figure/, () => {
const k = m(/est la (médiane|hauteur) issue de \$([A-Z])\$ du triangle \$([A-Z]{3})\$/);
if (k[3]) {
const [a, b] = k[3].replace(k[2], '').split('');
return k[1] === 'médiane' ? `Ici, le côté opposé à $${k[2]}$ est $[${a}${b}]$ : cherche sur ce côté le point qui le partage en deux longueurs codées de la même façon.` : `Ici, le côté opposé à $${k[2]}$ est $[${a}${b}]$ : cherche la droite qui part de $${k[2]}$ et qui porte le petit carré d'angle droit sur $(${a}${b})$.`;
}
const s = m(/est la médiatrice de \$\[([A-Z]{2})\]\$/)[1];
return s ? `Ici, le segment est $[${s}]$ : cherche la droite qui le coupe en deux longueurs codées de la même façon et qui porte un petit carré d'angle droit.` : null;
}],
[/Hauteur extérieure : l'identifier/, () => {
const k = m(/hauteur issue de \$([A-Z])\$ du triangle \$([A-Z]{3})\$/);
if (!k[2]) return null;
const [a, b] = k[2].replace(k[1], '').split('');
return `Ici, le côté opposé à $${k[1]}$ est $[${a}${b}]$, prolongé en pointillés : cherche où se trouve l'angle droit sur ce prolongement, puis à quel point il est relié à $${k[1]}$.`;
}],
[/Volume et contenance/, () => { const k = m(/\\text\{ ?([^}]+)\}(\^3)? = \\dots\$ ?([^.\s]+)/); return k[3] ? `Ici, tu passes des ${k[1]}${k[2] ? '³' : ''} aux ${k[3]} : écris d'abord l'égalité qui relie ces deux unités, puis regarde comment le nombre change.` : null; }],
[/Prisme droit : nombre d(?:e |')(sommets|faces|arêtes)/, () => {
const n = m(/\((\d+) côtés\)/)[1];
if (!n) return null;
if (/sommets/.test(title)) return `Ici, chaque base a $${n}$ sommets : combien le prisme a-t-il de bases ?`;
if (/faces/.test(title)) return `Ici, il y a une face latérale par côté de la base, soit $${n}$ faces latérales : n'oublie pas de compter aussi les bases.`;
return `Ici, chaque base a $${n}$ arêtes ; compte ensuite les arêtes latérales, une pour chaque sommet d'une base.`;
}],
[/quelle expression \?/, () => { const u = m(/rayon \$[\d{},]+\$ (\w+)/)[1]; return u ? `Ici, le rayon est en $\\text{${u}}$ : le résultat cherché s'exprime-t-il en $\\text{${u}}$ ou en $\\text{${u}}^2$ ? Cela te dit si le rayon doit être élevé au carré.` : null; }],
[/Défi : cylindre dans un pavé/, () => { const a = m(/côté \$(\d+)\$/)[1], h = m(/hauteur \$(\d+)\$/)[1]; return a && h ? `Ici, commence par la boîte : base carrée de côté $${a}$ cm et hauteur $${h}$ cm, soit $${a} \\times ${a} \\times ${h}$. Calcule ensuite le volume du cylindre avant de soustraire.` : null; }]
];
for (const [re, fn] of T) if (re.test(title)) return fn();
return null;
},
_h5_nums(s) {
const txt = String(s == null ? '' : s).replace(/<svg[\s\S]*?<\/svg>/g, m => ' ' + (m.match(/>([^<>]+)</g) || []).map(x => x.slice(1, -1)).join(' ') + ' ')
.replace(/<[^>]*>/g, ' ').replace(/\\(?:dfrac|tfrac|frac)\{([^{}]*)\}\{([^{}]*)\}/g, ' $1 / $2 ')
.replace(/\{,\}/g, ',').replace(/(\d)\s(?=\d{3}\b)/g, '$1').replace(/(\d)\\,(?=\d{3}\b)/g, '$1');
return [...txt.matchAll(/(?:^|[^\w,.])(\d+(?:,\d+)?)(?!\w)/g)].map(m => m[1].replace(/^0+(?=\d)/, ''));
},
_h5_hintLeaks(h, q) {
const E = typeof MathsAdaptiveEngine !== 'undefined' ? MathsAdaptiveEngine : null;
if (!E || typeof E.validateAnswer !== 'function' || q.type === 'mcq') return false;
const ans = String(q.answer == null ? '' : q.answer).replace(/\s/g, '');
const fr = ans.match(/^-?(\d+)\/(\d+)$/);
if (fr && String(q.statement || '').replace(/\s/g, '').includes(`\\frac{${fr[1]}}{${fr[2]}}`)) return false;
const tq = Object.assign({}, q, { acceptUnreduced: q.acceptUnreduced || !/irréductible/i.test(String(q.statement || '')) });
const conv = s => String(s).replace(/\\left|\\right/g, '').replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/\{,\}/g, ',').replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/\\,/g, '').replace(/\\text\{[^}]*\}/g, '').trim();
for (const m of String(h).matchAll(/\$\$?([^$]+)\$\$?/g)) {
for (const p of m[1].replace(/([<>\\])=/g, '$1\u0000').split('=').map(s => s.replace(/\u0000/g, '=')).slice(1)) {
const u = conv(p);
if (!u || /[a-zA-Z]/.test(u)) continue;
try { if (E.validateAnswer(u, tq)) return true; } catch (e) { }
}
}
return false;
},
_h5_hintBad(h, q) {
if (!h || !String(h).trim()) return true;
if (this._h5_hintLeaks(h, q)) return true;
const K = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '12', '24', '60', '90', '100', '180', '360', '1000', '3,14', '3600', '0,5', '1,5', '2,5'];
const st = new Set([...this._h5_nums(q.statement), ...this._h5_nums(q.title), ...(q.options || []).flatMap(o => this._h5_nums(o))]);
const num = x => parseFloat(String(x).replace(',', '.'));
const pool = [...st, ...K].map(num).filter(Number.isFinite).filter(x => x !== 0);
for (const x of [...pool]) for (const f of [10, 100, 1000, 0.1, 0.01, 0.001]) pool.push(Math.round(x * f * 1e6) / 1e6);
const eq = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
const deriv = v => pool.some(a => eq(a * a, v) || eq(a * a * a, v) || pool.some(b => eq(a + b, v) || eq(Math.abs(a - b), v) || eq(a * b, v) || eq(a / b, v)));
for (const n of this._h5_nums(h)) {
const v = num(n);
if (v === 0 || st.has(n) || pool.some(x => eq(x, v))) continue;
if (deriv(v)) { pool.push(v); continue; }
return true;
}
const a = String(q.type === 'mcq' && q.options ? q.options[q.correctIndex] : q.answer).replace(/\$/g, '').replace(/\s/g, '').replace('.', ',').replace(/^-/, '');
if (/^\d+(,\d+)?(\/\d+)?$/.test(a) && a.length >= 2 && !st.has(a.split('/')[0])) {
const plain = String(h).replace(/<[^>]*>/g, ' ').replace(/\\(?:dfrac|tfrac|frac)\{([^{}]*)\}\{([^{}]*)\}/g, ' $1 / $2 ').replace(/\{,\}/g, ',').replace(/(\d)\\,(?=\d{3}\b)/g, '$1');
if (new RegExp('(?:^|[^\\d,])' + a.replace('/', '\\s*/\\s*') + '(?![\\d]|,\\d)').test(plain)) return true;
}
return false;
},
_h5_q(o) {
return Object.assign({ type: 'exact' }, o, { answer: String(o.answer) });
},
_h5_mcq(o, correct, distractors, max = 4) {
const opts = [correct];
for (const d of distractors) {
if (opts.length >= max) break;
if (d !== undefined && d !== null && !opts.includes(d)) opts.push(d);
}
const sh = this.shuffle(opts);
return Object.assign({}, o, { type: 'mcq', options: sh, correctIndex: sh.indexOf(correct), answer: correct });
},
_h5_n(x) {
const v = +(+x).toFixed(6);
const neg = v < 0;
const [ip, dp] = String(Math.abs(v)).split('.');
return (neg ? '-' : '') + ip.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (dp ? `{,}${dp}` : '');
},
_h5_a(x) {
const v = +(+x).toFixed(6);
return String(Object.is(v, -0) ? 0 : v).replace('.', ',');
},
_h5_svg(w, h, inner, maxW = 340) {
return `<div class="geo-figure-wrapper" style="text-align:center; margin:0.85rem auto;"><svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:${maxW}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">${inner}</svg></div>\n`;
},
_h5_tx(x, y, s, o = {}) {
return `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${o.anchor || 'middle'}" font-family="system-ui, -apple-system, sans-serif" font-size="${o.size || 12}" font-weight="${o.weight || 600}" fill="${o.fill || 'var(--text-main, #0f172a)'}">${s}</text>`;
},
_h5_ln(x1, y1, x2, y2, o = {}) {
return `<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${o.stroke || 'var(--text-main, #334155)'}" stroke-width="${o.w || 1.6}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
}
});
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6r(x, d = 6) {
const p = Math.pow(10, d);
return Math.round(x * p) / p;
},
_6ans(x) {
const v = this._6r(x);
return String(v).replace('.', ',');
},
_6group(intStr, sep) {
return intStr.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
},
_6tex(x) {
const v = this._6r(x);
const neg = v < 0;
const [ip, dp] = String(Math.abs(v)).split('.');
const s = this._6group(ip, '\\,') + (dp ? `{,}${dp}` : '');
return (neg ? '-' : '') + s;
},
_6txt(x) {
const v = this._6r(x);
const neg = v < 0;
const [ip, dp] = String(Math.abs(v)).split('.');
const s = this._6group(ip, ' ') + (dp ? `,${dp}` : '');
return (neg ? '-' : '') + s;
},
_6mcq(q, correct, distractors, max = 4) {
const opts = [correct];
for (const d of distractors) {
if (opts.length >= max) break;
if (d === undefined || d === null) continue;
if (!opts.includes(d)) opts.push(d);
}
const shuffled = this.shuffle(opts);
q.type = 'mcq';
q.options = shuffled;
q.correctIndex = shuffled.indexOf(correct);
q.answer = correct;
return q;
},
_6svg(w, h, inner, maxW = 320) {
return `<div class="geo-figure-wrapper" style="text-align:center; margin:0.85rem auto;">` +
`<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:${maxW}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">` +
inner + `</svg></div>\n`;
},
_6svgText(x, y, txt, opts = {}) {
const size = opts.size || 12;
const anchor = opts.anchor || 'middle';
const fill = opts.fill || 'var(--text-main, #0f172a)';
const weight = opts.weight || '600';
return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="system-ui, -apple-system, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}">${txt}</text>`;
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6A_q(id, t, skill, o) {
const q = Object.assign({ chapterId: id, tier: t, skill }, o);
if (t === 4 && q.title && !/^Défi/.test(q.title)) q.title = `Défi : ${q.title}`;
return q;
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6D1de(unit) { return (/^[aeiouyàâéèêî]/i.test(unit) ? "d'" : 'de ') + unit; }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const REG = G._6X_reg = G._6X_reg || {};
const slot = (id, t) => {
REG[id] = REG[id] || {};
REG[id][t] = REG[id][t] || { fams: [], w: 3, drop: new Set() };
return REG[id][t];
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6X_add(id, t, fn) { slot(id, t).fams.push(fn); },
_6X_origWeight(id, t, w) { slot(id, t).w = w; }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const net = (x) => +Number(x).toFixed(8);
const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
const rep = (x) => String(net(x)).replace('.', ',');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const casEleve = (sujets) => {
const s = pick(sujets), regle = pick(s.regles), voir = s.affiche || ((v) => nb(v)), calcul = (d) => (s.texte ? s.montre(d) : `$${s.montre(d)}$`), p = [];
for (let k = 0; k < 20000 && p.length < 3; k++) {
const d = s.tirer(), v = [...s.regles.map((x) => x.f(d)), s.juste.f(d)];
if (v.some((x) => typeof x === 'number' && (!Number.isFinite(x) || Math.abs(x - +x.toFixed(4)) > 1e-9 || (!s.decimal && Math.abs(x - Math.round(x)) > 1e-9)))) continue;
if (new Set(v.map(voir)).size < v.length || (s.valide && !s.valide(d)) || p.some((q) => s.montre(q) === s.montre(d))) continue;
p.push(d);
}
if (p.length < 3) throw new Error('règle fausse : données introuvables');
const lignes = p.slice(0, 2).map((d) => `- ${calcul(d)} : il répond **$${voir(regle.f(d))}$**.`).join('\n');
return { s, regle, voir, p, lignes, calcul };
};
const analyser = (sujets) => {
const { s, regle, voir, p, lignes, calcul } = casEleve(sujets);
return qcm({
title: 'Trouver la règle fausse d\'un élève', skill: 'Analyser l\'erreur d\'un élève à partir de ses réponses',
statement: `${s.consigne} Voici deux réponses du même élève.\n\n${lignes}\n\n**Quelle règle fausse explique ses deux réponses ?**`,
options: [regle.t].concat(s.regles.filter((x) => x !== regle).map((x) => x.t)),
hint1: 'Cherchez d\'abord la réponse juste, puis essayez chaque règle sur le premier calcul.', hint2: s.piste,
solution: `**La règle de l'élève.** ${regle.t} Sur les deux calculs, elle donne bien $${voir(regle.f(p[0]))}$ puis $${voir(regle.f(p[1]))}$. Les autres règles donnent d'autres nombres.\n\n**Réponses justes.** ${p.slice(0, 2).map((d) => `${calcul(d)} : $${voir(s.juste.f(d))}$`).join(' ; ')}. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
});
};
const prevoir = (sujets) => {
const { s, regle, voir, p, lignes, calcul } = casEleve(sujets), v = regle.f(p[2]);
return exo({
title: 'Prévoir la réponse d\'un élève qui se trompe', skill: 'Reproduire une erreur d\'élève pour la comprendre',
statement: `${s.consigne} Un élève applique toujours la même règle, qui est fausse.\n\n${lignes}\n\n**Que répondra-t-il pour ${s.texte ? 'le cas suivant' : calcul(p[2])} ?**${s.texte ? `\n\n- ${calcul(p[2])}` : ''}${s.note ? `\n\n*${s.note}*` : ''}`,
answer: s.saisie ? s.saisie(v) : rep(v), placeholder: 'La réponse de l\'élève', ...(s.plus || {}),
hint1: 'Ne donnez pas la réponse juste : cherchez comment l\'élève a obtenu ses deux réponses.', hint2: s.piste,
solution: `**La règle de l'élève.** ${regle.t}\n\nPour ${s.texte ? 'le dernier cas' : calcul(p[2])}, elle donne $${voir(v)}$. La réponse juste est $${voir(s.juste.f(p[2]))}$. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
});
};
const juger = (b, tier) => {
const n = tier === 4 ? 5 : 4, k = rnd(1, n - 1), prop = (v) => ([t, p]) => ({ t, v, p });
return G._multiQuestion({
titre: b.titre, competence: 'Juger une affirmation et le justifier', sujet: b.sujet,
propositions: G.shuffle(b.vrais.slice()).slice(0, k).map(prop(true)).concat(G.shuffle(b.faux.slice()).slice(0, n - k).map(prop(false))),
indice: b.indice || 'Pour chaque affirmation, cherchez un contre-exemple. Un seul suffit pour montrer qu\'elle est fausse.', indice2: b.indice2
});
};
const ordonner = (o) => G._orderQuestion(Object.assign({ indice: 'Cherchez d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.' }, o));
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_crpeAnalyser(sujets) { return analyser(sujets); },
_crpePrevoir(sujets) { return prevoir(sujets); },
_crpeJuger(banque, tier) { return juger(banque, tier); },
_crpeOrdonner(o) { return ordonner(o); }
});
})();
(window.MathsCommuns = window.MathsCommuns || {})["crpe"] = "16fc4d";
