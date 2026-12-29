// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/generators1T8.js, js/complementsLycee.js, js/familles/1T1.js, js/familles/1T2.js, js/familles/1T3.js, js/familles/1T4.js, js/familles/1T5.js, js/familles/1T6.js, js/familles/1T7.js, js/familles/1T8.js : ne pas modifier.
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_TX: 'Saisir le taux en pourcentage, sans le symbole %, précédé du signe « - » pour une baisse (par exemple -12,5).',
_PC: 'Saisir le pourcentage sans le symbole % (par exemple 12,5).',
_pct(x, d = 2) { return `${this.dec(x, d)}\\,\\%`; },
_sg(x, d = 2) { return `${x > 0 ? '+' : '-'}${this._pct(Math.abs(x), d)}`; },
_1T1_set(arr) {
const s = [...new Set(arr)].sort((a, b) => a - b);
return s.length ? `\\{${s.join(' ; ')}\\}` : '\\varnothing';
},
_1T1_iv(lo, a, b, hi) { return `${lo ? '[' : ']'}${a} ; ${b}${hi ? ']' : '['}`; },
_1T1_de(w) { return /^[aeiouéèêh]/i.test(w) ? `d'${w}` : `de ${w}`; },
_1T1_que(s) { return /^(il|elle|on|un|une)\b/.test(s) ? `qu'${s}` : `que ${s}`; },
_1T1_PROPS: [
{ t: 'pair', f: (n) => n % 2 === 0 },
{ t: 'impair', f: (n) => n % 2 === 1 },
{ t: 'multiple de $3$', f: (n) => n % 3 === 0 },
{ t: 'multiple de $4$', f: (n) => n % 4 === 0 },
{ t: 'multiple de $5$', f: (n) => n % 5 === 0 },
{ t: 'supérieur ou égal à $20$', f: (n) => n >= 20 },
{ t: 'strictement inférieur à $15$', f: (n) => n < 15 }
],
_1T1_EVO: [
{ s: 'Le chiffre d\'affaires mensuel d\'une boulangerie (en euros)', v: [12000, 15000, 18000, 20000, 24000] },
{ s: 'La consommation électrique annuelle d\'un gymnase (en MWh)', v: [80, 120, 150, 200, 250] },
{ s: 'Le nombre de voyageurs quotidiens d\'une ligne de tramway', v: [8000, 12000, 15000, 20000] },
{ s: 'Le prix d\'un ordinateur portable (en euros)', v: [500, 600, 800, 900, 1200] },
{ s: 'Le nombre de colis traités chaque jour par un entrepôt', v: [2000, 2500, 4000, 5000] }
],
_1T1_POP: [
{ pre: 'Un club omnisports compte', who: 'adhérents', A: 'pratiquent la natation', B: 'pratiquent le cyclisme', AB: 'pratiquent les deux sports', onlyA: 'pratiquent seulement la natation', cup: 'pratiquent au moins un des deux sports', none: 'ne pratiquent aucun de ces deux sports', N: [120, 150, 180, 200] },
{ pre: 'Une entreprise de transport emploie', who: 'salariés', A: 'ont le permis poids lourd', B: 'ont le permis transport en commun', AB: 'ont les deux permis', onlyA: 'ont seulement le permis poids lourd', cup: 'ont au moins un des deux permis', none: 'n\'ont aucun de ces deux permis', N: [60, 80, 90, 120] },
{ pre: 'Un samedi, une médiathèque a accueilli', who: 'visiteurs', A: 'ont emprunté un livre', B: 'ont emprunté un DVD', AB: 'ont emprunté les deux', onlyA: 'ont emprunté seulement un livre', cup: 'ont emprunté au moins un livre ou un DVD', none: 'n\'ont emprunté ni livre ni DVD', N: [150, 200, 240, 300] },
{ pre: 'Une classe de Première STMG compte', who: 'élèves', A: 'pratiquent un sport en club', B: 'jouent d\'un instrument de musique', AB: 'sont dans les deux cas', onlyA: 'pratiquent un sport en club sans jouer d\'un instrument', cup: 'pratiquent un sport en club ou jouent d\'un instrument', none: 'ne sont dans aucun des deux cas', N: [28, 30, 32, 35] }
],
_1T1_IMP: [
['l\'entier $n$ est multiple de $6$', 'l\'entier $n$ est multiple de $3$', 'l\'entier $n$ n\'est pas multiple de $6$', 'l\'entier $n$ n\'est pas multiple de $3$', 'imp', '$n = 9$ est multiple de $3$ sans être multiple de $6$'],
['l\'entier $n$ se termine par $0$', 'l\'entier $n$ est multiple de $5$', 'l\'entier $n$ ne se termine pas par $0$', 'l\'entier $n$ n\'est pas multiple de $5$', 'imp', '$n = 15$ est multiple de $5$ mais ne se termine pas par $0$'],
['le réel $x$ est strictement supérieur à $5$', 'le réel $x$ est strictement supérieur à $2$', 'le réel $x$ est inférieur ou égal à $5$', 'le réel $x$ est inférieur ou égal à $2$', 'imp', '$x = 3$ est strictement supérieur à $2$ sans être strictement supérieur à $5$'],
['le quadrilatère $ABCD$ est un carré', 'le quadrilatère $ABCD$ est un rectangle', 'le quadrilatère $ABCD$ n\'est pas un carré', 'le quadrilatère $ABCD$ n\'est pas un rectangle', 'imp', 'un rectangle de côtés $2$ et $5$ n\'est pas un carré'],
['le réel $x$ est égal à $3$', 'le réel $x$ vérifie $x^2 = 9$', 'le réel $x$ est différent de $3$', 'le réel $x$ vérifie $x^2 \\neq 9$', 'imp', '$x = -3$ vérifie $x^2 = 9$ mais n\'est pas égal à $3$'],
['l\'entier $n$ est multiple de $4$', 'l\'entier $n$ est pair', 'l\'entier $n$ n\'est pas multiple de $4$', 'l\'entier $n$ est impair', 'imp', '$n = 6$ est pair sans être multiple de $4$'],
['le triangle $ABC$ est équilatéral', 'le triangle $ABC$ est isocèle', 'le triangle $ABC$ n\'est pas équilatéral', 'le triangle $ABC$ n\'est pas isocèle', 'imp', 'un triangle de côtés $5$, $5$ et $3$ est isocèle sans être équilatéral'],
['le réel $x$ vérifie $2x + 1 = 7$', 'le réel $x$ est égal à $3$', 'le réel $x$ vérifie $2x + 1 \\neq 7$', 'le réel $x$ est différent de $3$', 'eq', '$2x + 1 = 7$ équivaut à $2x = 6$, c\'est-à-dire à $x = 3$'],
['l\'entier $n$ est multiple de $2$ et de $5$', 'l\'entier $n$ est multiple de $10$', 'l\'entier $n$ n\'est pas multiple à la fois de $2$ et de $5$', 'l\'entier $n$ n\'est pas multiple de $10$', 'eq', 'être multiple de $2$ et de $5$ revient à être multiple de $2 \\times 5 = 10$'],
['le réel $x$ vérifie $x - 4 > 0$', 'le réel $x$ est strictement supérieur à $4$', 'le réel $x$ vérifie $x - 4 \\leqslant 0$', 'le réel $x$ est inférieur ou égal à $4$', 'eq', '$x - 4 > 0$ équivaut à $x > 4$ (on ajoute $4$ aux deux membres)'],
['l\'entier $n$ est multiple de $9$', 'l\'entier $n$ est multiple de $3$', 'l\'entier $n$ n\'est pas multiple de $9$', 'l\'entier $n$ n\'est pas multiple de $3$', 'imp', '$n = 6$ est multiple de $3$ sans être multiple de $9$'],
['l\'entier $n$ se termine par $5$', 'l\'entier $n$ est multiple de $5$', 'l\'entier $n$ ne se termine pas par $5$', 'l\'entier $n$ n\'est pas multiple de $5$', 'imp', '$n = 20$ est multiple de $5$ mais ne se termine pas par $5$'],
['l\'entier $n$ est supérieur ou égal à $10$', 'l\'entier $n$ est strictement supérieur à $7$', 'l\'entier $n$ est strictement inférieur à $10$', 'l\'entier $n$ est inférieur ou égal à $7$', 'imp', '$n = 8$ est strictement supérieur à $7$ sans être supérieur ou égal à $10$'],
['le réel $x$ est strictement inférieur à $-2$', 'le réel $x$ est strictement négatif', 'le réel $x$ est supérieur ou égal à $-2$', 'le réel $x$ est positif ou nul', 'imp', '$x = -1$ est strictement négatif sans être strictement inférieur à $-2$'],
['le réel $x$ est strictement supérieur à $3$', 'le réel $x$ vérifie $x^2 > 9$', 'le réel $x$ est inférieur ou égal à $3$', 'le réel $x$ vérifie $x^2 \\leqslant 9$', 'imp', '$x = -4$ vérifie $x^2 > 9$ mais n\'est pas strictement supérieur à $3$'],
['le réel $x$ est strictement positif', 'le réel $x$ est différent de $0$', 'le réel $x$ est négatif ou nul', 'le réel $x$ est égal à $0$', 'imp', '$x = -1$ est différent de $0$ sans être strictement positif'],
['le réel $x$ est égal à $0$', 'le réel $x$ vérifie $x(x - 4) = 0$', 'le réel $x$ est différent de $0$', 'le réel $x$ vérifie $x(x - 4) \\neq 0$', 'imp', '$x = 4$ vérifie $x(x - 4) = 0$ mais n\'est pas égal à $0$'],
['le réel $x$ appartient à $[2 ; 5]$', 'le réel $x$ appartient à $[0 ; 8]$', 'le réel $x$ n\'appartient pas à $[2 ; 5]$', 'le réel $x$ n\'appartient pas à $[0 ; 8]$', 'imp', '$x = 7$ appartient à $[0 ; 8]$ mais pas à $[2 ; 5]$'],
['le quadrilatère $ABCD$ est un losange', 'le quadrilatère $ABCD$ est un parallélogramme', 'le quadrilatère $ABCD$ n\'est pas un losange', 'le quadrilatère $ABCD$ n\'est pas un parallélogramme', 'imp', 'un parallélogramme de côtés $3$ et $5$ n\'est pas un losange'],
['le quadrilatère $ABCD$ est un rectangle', 'les diagonales de $ABCD$ ont la même longueur', 'le quadrilatère $ABCD$ n\'est pas un rectangle', 'les diagonales de $ABCD$ n\'ont pas la même longueur', 'imp', 'certains trapèzes ont deux diagonales de même longueur sans être des rectangles'],
['la carte tirée est un roi', 'la carte tirée est une figure', 'la carte tirée n\'est pas un roi', 'la carte tirée n\'est pas une figure', 'imp', 'une dame est une figure sans être un roi'],
['l\'animal est un dauphin', 'l\'animal est un mammifère', 'l\'animal n\'est pas un dauphin', 'l\'animal n\'est pas un mammifère', 'imp', 'un chat est un mammifère sans être un dauphin'],
['la personne habite à Lyon', 'la personne habite en France', 'la personne n\'habite pas à Lyon', 'la personne n\'habite pas en France', 'imp', 'une personne qui habite à Lille habite en France mais pas à Lyon'],
['le véhicule est une moto', 'le véhicule a un moteur', 'le véhicule n\'est pas une moto', 'le véhicule n\'a pas de moteur', 'imp', 'une voiture a un moteur sans être une moto'],
['le mois en cours est février', 'le mois en cours a moins de $31$ jours', 'le mois en cours n\'est pas février', 'le mois en cours a $31$ jours', 'imp', 'avril a moins de $31$ jours, et ce n\'est pas février'],
['l\'élève a eu $16$ à ce contrôle', 'l\'élève a eu plus de $10$ à ce contrôle', 'l\'élève n\'a pas eu $16$ à ce contrôle', 'l\'élève a eu $10$ ou moins à ce contrôle', 'imp', 'un élève qui a eu $12$ a eu plus de $10$ sans avoir eu $16$'],
['l\'entier $p$ est un nombre premier strictement supérieur à $2$', 'l\'entier $p$ est impair', 'l\'entier $p$ n\'est pas un nombre premier strictement supérieur à $2$', 'l\'entier $p$ est pair', 'imp', '$p = 9$ est impair sans être premier'],
['le réel $x$ est égal à $-5$', 'le réel $x$ vérifie $x^2 = 25$', 'le réel $x$ est différent de $-5$', 'le réel $x$ vérifie $x^2 \\neq 25$', 'imp', '$x = 5$ vérifie $x^2 = 25$ mais n\'est pas égal à $-5$'],
['l\'entier $n$ est multiple de $2$ et de $3$', 'l\'entier $n$ est multiple de $6$', 'l\'entier $n$ n\'est pas multiple à la fois de $2$ et de $3$', 'l\'entier $n$ n\'est pas multiple de $6$', 'eq', 'être multiple de $2$ et de $3$ revient à être multiple de $2 \\times 3 = 6$'],
['le triangle $ABC$ est rectangle en $A$', 'le triangle $ABC$ vérifie $BC^2 = AB^2 + AC^2$', 'le triangle $ABC$ n\'est pas rectangle en $A$', 'le triangle $ABC$ vérifie $BC^2 \\neq AB^2 + AC^2$', 'eq', 'c\'est le théorème de Pythagore et sa réciproque'],
['le réel $x$ vérifie $5 - x < 0$', 'le réel $x$ est strictement supérieur à $5$', 'le réel $x$ vérifie $5 - x \\geqslant 0$', 'le réel $x$ est inférieur ou égal à $5$', 'eq', '$5 - x < 0$ équivaut à $5 < x$ (on ajoute $x$ aux deux membres)'],
['l\'entier $n$ est multiple de $4$', 'l\'entier $n$ est multiple de $6$', 'l\'entier $n$ n\'est pas multiple de $4$', 'l\'entier $n$ n\'est pas multiple de $6$', 'ni', '$n = 8$ est multiple de $4$ sans être multiple de $6$, et $n = 6$ est multiple de $6$ sans être multiple de $4$'],
['le réel $x$ est strictement supérieur à $2$', 'le réel $x$ est strictement inférieur à $6$', 'le réel $x$ est inférieur ou égal à $2$', 'le réel $x$ est supérieur ou égal à $6$', 'ni', '$x = 7$ est strictement supérieur à $2$ sans être strictement inférieur à $6$, et $x = 0$ est strictement inférieur à $6$ sans être strictement supérieur à $2$'],
['le triangle $ABC$ est isocèle', 'le triangle $ABC$ est rectangle', 'le triangle $ABC$ n\'est pas isocèle', 'le triangle $ABC$ n\'est pas rectangle', 'ni', 'un triangle de côtés $5$, $5$ et $3$ est isocèle sans être rectangle, et un triangle de côtés $3$, $4$ et $5$ est rectangle sans être isocèle'],
['la carte tirée est rouge', 'la carte tirée est un as', 'la carte tirée est noire', 'la carte tirée n\'est pas un as', 'ni', 'le roi de cœur est rouge sans être un as, et l\'as de pique est un as sans être rouge'],
['l\'entier $n$ est pair', 'l\'entier $n$ est multiple de $3$', 'l\'entier $n$ est impair', 'l\'entier $n$ n\'est pas multiple de $3$', 'ni', '$n = 4$ est pair sans être multiple de $3$, et $n = 9$ est multiple de $3$ sans être pair'],
['le quadrilatère $ABCD$ est un rectangle', 'le quadrilatère $ABCD$ est un losange', 'le quadrilatère $ABCD$ n\'est pas un rectangle', 'le quadrilatère $ABCD$ n\'est pas un losange', 'ni', 'un rectangle de côtés $2$ et $5$ n\'est pas un losange, et un losange non carré n\'est pas un rectangle']
],
_1T1_DED: [
['Si un entier est multiple de $6$, alors il est multiple de $3$.', 'l\'entier $m$', '$m$ est multiple de $6$', '$m$ est multiple de $3$', '$m$ n\'est pas multiple de $6$', '$m$ n\'est pas multiple de $3$'],
['Si un quadrilatère est un carré, alors ses diagonales ont la même longueur.', 'le quadrilatère $ABCD$', '$ABCD$ est un carré', 'les diagonales de $ABCD$ ont la même longueur', '$ABCD$ n\'est pas un carré', 'les diagonales de $ABCD$ n\'ont pas la même longueur'],
['Si un réel est strictement supérieur à $4$, alors son carré est strictement supérieur à $16$.', 'le réel $a$', '$a$ est strictement supérieur à $4$', '$a^2$ est strictement supérieur à $16$', '$a$ est inférieur ou égal à $4$', '$a^2$ est inférieur ou égal à $16$'],
['Si une pièce est conforme, alors sa masse est comprise entre $48$ g et $52$ g.', 'une pièce tirée de la production', 'la pièce est conforme', 'sa masse est comprise entre $48$ g et $52$ g', 'la pièce n\'est pas conforme', 'sa masse n\'est pas comprise entre $48$ g et $52$ g'],
['S\'il pleut, alors le terrain de football est mouillé.', 'ce matin', 'il pleut', 'le terrain est mouillé', 'il ne pleut pas', 'le terrain n\'est pas mouillé'],
['Si une commande dépasse $50$ €, alors la livraison est gratuite.', 'la commande de Nadia', 'la commande dépasse $50$ €', 'la livraison est gratuite', 'la commande ne dépasse pas $50$ €', 'la livraison est payante'],
['Si un badge est périmé, alors la porte reste fermée.', 'le badge de Karim', 'le badge est périmé', 'la porte reste fermée', 'le badge n\'est pas périmé', 'la porte s\'ouvre'],
['Si la température du congélateur dépasse $-15$ °C, alors l\'alarme sonne.', 'le congélateur d\'un restaurant', 'la température dépasse $-15$ °C', 'l\'alarme sonne', 'la température ne dépasse pas $-15$ °C', 'l\'alarme ne sonne pas'],
['Si un salarié travaille le dimanche, alors il touche une prime.', 'un salarié de l\'entreprise', 'ce salarié travaille le dimanche', 'ce salarié touche une prime', 'ce salarié ne travaille pas le dimanche', 'ce salarié ne touche pas de prime'],
['Si un fichier pèse plus de $20$ Mo, alors la messagerie refuse de l\'envoyer.', 'le fichier de Lucas', 'le fichier pèse plus de $20$ Mo', 'la messagerie refuse de l\'envoyer', 'le fichier ne pèse pas plus de $20$ Mo', 'la messagerie accepte de l\'envoyer'],
['Si la batterie est vide, alors le téléphone est éteint.', 'le téléphone de Sofia', 'la batterie est vide', 'le téléphone est éteint', 'la batterie n\'est pas vide', 'le téléphone est allumé'],
['Si un quadrilatère est un losange, alors ses diagonales sont perpendiculaires.', 'le quadrilatère $EFGH$', '$EFGH$ est un losange', 'les diagonales de $EFGH$ sont perpendiculaires', '$EFGH$ n\'est pas un losange', 'les diagonales de $EFGH$ ne sont pas perpendiculaires'],
['Si un triangle est équilatéral, alors il est isocèle.', 'le triangle $RST$', '$RST$ est équilatéral', '$RST$ est isocèle', '$RST$ n\'est pas équilatéral', '$RST$ n\'est pas isocèle'],
['Si un réel est strictement inférieur à $-1$, alors son carré est strictement supérieur à $1$.', 'le réel $b$', '$b$ est strictement inférieur à $-1$', '$b^2$ est strictement supérieur à $1$', '$b$ est supérieur ou égal à $-1$', '$b^2$ est inférieur ou égal à $1$'],
['Si un entier est multiple de $10$, alors il est pair.', 'l\'entier $k$', '$k$ est multiple de $10$', '$k$ est pair', '$k$ n\'est pas multiple de $10$', '$k$ est impair'],
['Si un entier se termine par $5$, alors il est multiple de $5$.', 'l\'entier $m$', '$m$ se termine par $5$', '$m$ est multiple de $5$', '$m$ ne se termine pas par $5$', '$m$ n\'est pas multiple de $5$']
],
gen_1T1(tier) {
const T = '1T1';
const P = (x, d) => this._pct(x, d);
const S = (x, d) => this._sg(x, d);
const I = (x) => this._int(x);
const D = (x) => this.dec(x, 4);
const fam = this.randInt(0, 2);
if (tier === 1) {
if (fam === 0) {
const v = this.randInt(0, 2);
if (v === 0) {
const N = this.randChoice([400, 500, 600, 800, 1000, 1200]);
const p = this.randChoice([15, 20, 25, 30, 35, 40, 45, 60]);
const n = N * p / 100;
const [grp, what] = this.randChoice([['lycée technologique', 'sont en série STMG'], ['lycée technologique', 'sont demi-pensionnaires'], ['lycée technologique', 'viennent en transport scolaire'], ['entreprise', 'travaillent en équipe de nuit']]);
const u = grp === 'entreprise' ? 'salariés' : 'élèves';
return this._xa([String(n), this._VAL], T, 1, 'Appliquer un pourcentage',
'Calculer un pourcentage d\'un effectif',
`Un${grp === 'entreprise' ? 'e' : ''} ${grp} compte $${I(N)}$ ${u}, dont $${P(p)}$ ${what}. Combien ${this._1T1_de(u)} cela représente-t-il ?`,
`$${I(n)}$`,
[`$${I(N - n)}$`, `$${I(N * p / 10)}$`, `$${I(N + n)}$`],
'Prendre $t\\,\\%$ d\'un effectif revient à le multiplier par $\\frac{t}{100}$.',
`Multiplie l'effectif total $${I(N)}$ par $${D(p / 100)}$.`,
`$${P(p)}$ de $${I(N)}$ : $${D(p / 100)} \\times ${I(N)} = ${I(n)}$ ${u}.`
);
}
if (v === 1) {
const N = this.randChoice([20, 25, 40, 50, 200, 250, 400, 500]);
let p;
do { p = this.randChoice([4, 8, 10, 12, 15, 20, 24, 30, 35, 40, 45, 60, 64, 75, 80]); } while (!Number.isInteger(N * p / 100));
const n = N * p / 100;
const [a, b] = this.randChoice([['Sur', 'pièces contrôlées, $X$ sont défectueuses'], ['Sur', 'clients interrogés, $X$ se déclarent satisfaits'], ['Sur', 'trajets d\'une ligne de bus, $X$ sont arrivés à l\'heure']]);
return this._xa([String(p), this._PC], T, 1, 'Proportion en pourcentage',
'Exprimer une proportion en pourcentage',
`${a} $${I(N)}$ ${b.replace('$X$', `$${I(n)}$`)}. Quelle proportion cela représente-t-il, en pourcentage ?`,
`$${P(p)}$`,
[`$${P(this._r(100 * N / n) > 100 ? this._r(100 - p) : this._r(100 * N / n))}$`, `$${P(this._r(100 - p))}$`, `$${P(n)}$`],
'La proportion d\'une partie dans un tout est $\\frac{\\text{effectif de la partie}}{\\text{effectif total}}$ ; on la multiplie par $100$ pour l\'exprimer en pourcentage.',
`Calcule le quotient $${I(n)} \\div ${I(N)}$, puis multiplie par $100$.`,
`$${I(n)} \\div ${I(N)} = ${D(p / 100)}$, soit $${P(p)}$.`
);
}
const [num, den] = this.randChoice([[1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8], [7, 8], [1, 20], [3, 20], [7, 20], [9, 25], [1, 40]]);
const p = this._r(100 * num / den);
const who = this.randChoice(['des adhérents d\'une association utilisent l\'application de réservation', 'des salariés d\'une PME viennent au travail à vélo', 'des foyers d\'une commune trient leurs biodéchets', 'des élèves d\'un lycée déjeunent à la cantine']);
return this._xa([this.decText(p), this._PC], T, 1, 'Fraction et pourcentage',
'Passer d\'une fraction à un pourcentage',
`${num === 1 ? '' : 'Les '}$\\frac{${num}}{${den}}$ ${who}. Quel pourcentage cela représente-t-il ?`,
`$${P(p)}$`,
[`$${P(this._r(num * 100 / (den * 10)) === p ? p + 10 : this._r(num * 10 / den))}$`, `$${P(den)}$`, `$${P(this._r(100 - p))}$`],
'Un pourcentage est une fraction de dénominateur $100$ : on écrit la fraction sous forme décimale, puis on multiplie par $100$.',
`Calcule $${num} \\div ${den}$.`,
`$\\frac{${num}}{${den}} = ${num} \\div ${den} = ${D(num / den)}$, soit $${P(p)}$.`
);
}
if (fam === 1) {
let A; let B; let inter;
do {
A = this.pickDistinct([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 5);
B = this.pickDistinct([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], this.randInt(4, 5));
inter = A.filter((x) => B.includes(x));
} while (inter.length < 1 || inter.length > 3);
const op = this.randChoice(['cap', 'cup', 'comp']);
const st = this._1T1_set.bind(this);
const cup = [...new Set([...A, ...B])];
const AmB = A.filter((x) => !B.includes(x));
const BmA = B.filter((x) => !A.includes(x));
const E = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const comp = E.filter((x) => !A.includes(x));
const a0 = [...A].sort((x, y) => x - y)[0];
if (op === 'comp') {
const extra = [...A].sort((x, y) => x - y)[1];
return this._xa('keep', T, 1, 'Complémentaire d\'un ensemble',
'Déterminer le complémentaire d\'un ensemble',
`On note $E$ l'ensemble des entiers de $1$ à $12$ et $A = ${st(A)}$. Quel est le complémentaire $\\bar{A}$ de $A$ dans $E$ ?`,
`$\\bar{A} = ${st(comp)}$`,
[`$\\bar{A} = ${st(comp.slice(1))}$`, `$\\bar{A} = ${st([...comp, extra])}$`, `$\\bar{A} = ${st(E.filter((x) => !B.includes(x)))}$`, `$\\bar{A} = ${st(comp.filter((x) => x % 2 === 0))}$`],
'Le complémentaire $\\bar{A}$ contient exactement les éléments de $E$ qui n\'appartiennent pas à $A$.',
`Parcours les entiers de $1$ à $12$ et barre ceux de $A$ : $${a0}$ est barré, par exemple.`,
`On retire de $E$ les éléments de $A$, à savoir ${[...A].sort((x, y) => x - y).map((x) => `$${x}$`).join(', ')} : $\\bar{A} = ${st(comp)}$. Ces deux ensembles n'ont aucun élément commun et leur réunion est $E$.`
);
}
const isCap = op === 'cap';
const ans = isCap ? inter : cup;
const sym = isCap ? '\\cap' : '\\cup';
const wr = isCap
? [cup, AmB, BmA, [...inter, ...AmB.slice(0, 1)]]
: [inter, [...AmB, ...BmA], cup.filter((x) => x !== a0), A];
return this._xa('keep', T, 1, isCap ? 'Intersection de deux ensembles' : 'Réunion de deux ensembles',
isCap ? 'Déterminer une intersection' : 'Déterminer une réunion',
`On considère les ensembles $A = ${st(A)}$ et $B = ${st(B)}$. Quel est l'ensemble $A ${sym} B$ ?`,
`$A ${sym} B = ${st(ans)}$`,
wr.filter((w) => st(w) !== st(ans)).map((w) => `$A ${sym} B = ${st(w)}$`),
isCap ? 'L\'intersection $A \\cap B$ est formée des éléments qui appartiennent à la fois à $A$ et à $B$.' : 'La réunion $A \\cup B$ est formée des éléments qui appartiennent à $A$ ou à $B$ (ou aux deux), chacun écrit une seule fois.',
isCap ? `Pour chaque élément de $A$, regarde s'il figure aussi dans $B$ : commence par $${a0}$.` : `Écris tous les éléments de $A$, puis ajoute ceux de $B$ qui n'y figurent pas encore.`,
isCap
? `Les éléments communs à $A$ et à $B$ sont ${inter.sort((x, y) => x - y).map((x) => `$${x}$`).join(', ')} : $A \\cap B = ${st(inter)}$.`
: `On réunit les éléments des deux ensembles sans répéter les éléments communs (${inter.sort((x, y) => x - y).map((x) => `$${x}$`).join(', ')}) : $A \\cup B = ${st(cup)}$.`
);
}
for (let k = 0; k < 200; k++) {
const [p, q] = this.pickDistinct(this._1T1_PROPS, 2);
const et = Math.random() < 0.5;
const R = Array.from({ length: 40 }, (_, i) => i + 1);
const both = R.filter((n) => p.f(n) && q.f(n));
const onlyP = R.filter((n) => p.f(n) && !q.f(n));
const onlyQ = R.filter((n) => !p.f(n) && q.f(n));
const none = R.filter((n) => !p.f(n) && !q.f(n));
let ans; let wr;
if (et) {
if (!both.length || !onlyP.length || !onlyQ.length || !none.length) continue;
ans = this.randChoice(both);
wr = [this.randChoice(onlyP), this.randChoice(onlyQ), this.randChoice(none)];
} else {
if (none.length < 3 || !(onlyP.length + onlyQ.length)) continue;
ans = this.randChoice([...onlyP, ...onlyQ]);
wr = this.pickDistinct(none, 3);
}
const conn = et ? 'et' : 'ou';
const desc = (n) => `$${n}$ ${p.f(n) ? 'est' : 'n\'est pas'} ${p.t} et ${q.f(n) ? 'est' : 'n\'est pas'} ${q.t}`;
const all = [ans, ...wr].sort((x, y) => x - y);
return this._xa('keep', T, 1, `Connecteur « ${conn} »`,
`Utiliser le connecteur logique « ${conn} »`,
`Lequel des entiers suivants vérifie la proposition « $n$ est ${p.t} ${conn} $n$ est ${q.t} » ?`,
`$${ans}$`,
wr.map((w) => `$${w}$`),
et ? 'Une proposition « $P$ et $Q$ » est vraie seulement lorsque $P$ et $Q$ sont vraies toutes les deux.' : 'Une proposition « $P$ ou $Q$ » est vraie dès que l\'une au moins des deux est vraie : le « ou » mathématique est inclusif.',
`Pour chacun des quatre entiers, teste d'abord la condition « $n$ est ${p.t} ».`,
`${all.map(desc).join(' ; ')}. ${et ? `Seul $${ans}$ vérifie les deux conditions à la fois.` : `Seul $${ans}$ vérifie au moins l'une des deux conditions.`}`
);
}
return this.gen_1T1(1);
}
if (tier === 2) {
if (fam === 0) {
const c = this.randChoice(this._1T1_EVO);
const V0 = this.randChoice(c.v);
const t = this.randChoice([-30, -25, -20, -15, -12, -10, -8, -5, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40]);
const V1 = this._r(V0 * (1 + t / 100));
if (Math.random() < 0.5) {
return this._xa([String(t), this._TX], T, 2, 'Taux d\'évolution',
'Calculer un taux d\'évolution entre deux valeurs',
`${c.s} passe de $${I(V0)}$ à $${I(V1)}$. Quel est le taux d'évolution ?`,
`$${S(t)}$`,
[`$${S(-t)}$`, `$${S(this._r((V1 - V0) / V1 * 100))}$`, `$${S(this._r(100 * V1 / V0))}$`],
'Le taux d\'évolution d\'une valeur $V_0$ à une valeur $V_1$ est $\\frac{V_1 - V_0}{V_0}$, à écrire ensuite en pourcentage.',
`Calcule d'abord la variation $V_1 - V_0 = ${I(V1)} - ${I(V0)}$, puis divise par la valeur de départ.`,
`$\\frac{${I(V1)} - ${I(V0)}}{${I(V0)}} = \\frac{${I(this._r(V1 - V0))}}{${I(V0)}} = ${D(t / 100)}$, soit un taux de $${S(t)}$.`
);
}
return this._xa([this.decText(V1), this._VAL], T, 2, 'Valeur après une évolution',
'Appliquer un taux d\'évolution',
`${c.s} vaut $${I(V0)}$, puis ${t > 0 ? 'augmente' : 'diminue'} de $${P(Math.abs(t))}$. Quelle est sa nouvelle valeur ?`,
`$${I(V1)}$`,
[`$${I(this._r(V0 * (1 - t / 100)))}$`, `$${I(this._r(V0 * Math.abs(t) / 100))}$`, `$${I(V0 + t)}$`],
`${t > 0 ? 'Augmenter' : 'Diminuer'} de $t\\,\\%$ revient à multiplier par le coefficient multiplicateur $1 ${t > 0 ? '+' : '-'} \\frac{t}{100}$.`,
`Le coefficient multiplicateur vaut $${D(1 + t / 100)}$ ; multiplie $${I(V0)}$ par ce nombre.`,
`$${I(V0)} \\times ${D(1 + t / 100)} = ${I(V1)}$.`
);
}
if (fam === 1) {
const c = this.randChoice(this._1T1_POP);
let N; let a; let b; let ab;
do {
N = this.randChoice(c.N);
a = this.randInt(Math.round(N * 0.25), Math.round(N * 0.6));
b = this.randInt(Math.round(N * 0.2), Math.round(N * 0.5));
ab = this.randInt(2, Math.min(a, b) - 2);
} while (a + b - ab >= N || a === b);
const cupN = a + b - ab;
const v = this.randInt(0, 2);
const q = v === 0 ? c.cup : v === 1 ? c.none : c.onlyA;
const r = v === 0 ? cupN : v === 1 ? N - cupN : a - ab;
const st = `${c.pre} $${N}$ ${c.who}. Parmi eux, $${a}$ ${c.A}, $${b}$ ${c.B} et $${ab}$ ${c.AB}. Combien ${this._1T1_de(c.who)} ${q} ?`;
const sol0 = `Notons $A$ l'ensemble des ${c.who} qui ${c.A.replace(/^(\S+)/, '$1')} et $B$ celui des ${c.who} qui ${c.B}. $\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B) = ${a} + ${b} - ${ab} = ${cupN}$.`;
return this._xa([String(r), this._VAL], T, 2, v === 0 ? 'Cardinal d\'une réunion' : v === 1 ? 'Complémentaire d\'une réunion' : 'Éléments d\'un seul ensemble',
'Dénombrer à l\'aide d\'une réunion et d\'une intersection',
st,
`$${r}$`,
v === 0 ? [`$${a + b}$`, `$${N - cupN}$`, `$${a + b - 2 * ab}$`] : v === 1 ? [`$${cupN}$`, `$${N - a - b}$` , `$${N - a - b + 2 * ab}$`] : [`$${a}$`, `$${b - ab}$`, `$${a + ab}$`],
v === 2 ? 'Les éléments de $A$ se partagent entre ceux qui sont aussi dans $B$ et ceux qui n\'y sont pas : $\\text{Card}(A) = \\text{Card}(A \\cap B) + \\text{Card}(A \\cap \\bar{B})$.' : v === 1 ? 'On dénombre d\'abord la réunion $A \\cup B$ grâce à $\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B)$, puis on passe au complémentaire dans la population totale.' : 'Pour deux ensembles finis : $\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B)$, car les éléments communs sont comptés deux fois dans la somme.',
v === 2 ? `Parmi les $${a}$ ${c.who} concernés, retire ceux qui ${c.AB}.` : `Les $${ab}$ ${c.who} qui ${c.AB} sont comptés deux fois dans $${a} + ${b}$.`,
v === 0 ? sol0 : v === 1 ? `${sol0} Les autres ${c.who} ${c.none} : $${N} - ${cupN} = ${r}$.` : `Parmi les $${a}$ ${c.who} qui ${c.A}, $${ab}$ ${c.AB} : il en reste $${a} - ${ab} = ${r}$ qui ${c.onlyA}.`
);
}
let a; let b; let c; let d;
do {
[a, c, b, d] = this.pickDistinct([-9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 4).sort((x, y) => x - y);
} while (b - c < 1);
const [il, ih, jl, jh] = [0, 0, 0, 0].map(() => Math.random() < 0.5);
const iv = this._1T1_iv.bind(this);
const Itx = iv(il, a, b, ih); const Jtx = iv(jl, c, d, jh);
const isCap = Math.random() < 0.5;
const capT = iv(jl, c, b, ih); const cupT = iv(il, a, d, jh);
const ans = isCap ? capT : cupT;
const wr = isCap ? [cupT, iv(!jl, c, b, !ih), iv(il, a, c, !jl)] : [capT, iv(!il, a, d, !jh), Itx];
const sym = isCap ? '\\cap' : '\\cup';
const inc = (x) => (x ? 'incluse' : 'exclue');
return this._xa('keep', T, 2, isCap ? 'Intersection d\'intervalles' : 'Réunion d\'intervalles',
isCap ? 'Déterminer l\'intersection de deux intervalles' : 'Déterminer la réunion de deux intervalles',
`On considère les intervalles $I = ${Itx}$ et $J = ${Jtx}$. Quel est l'ensemble $I ${sym} J$ ?`,
`$I ${sym} J = ${ans}$`,
wr.filter((w) => w !== ans).map((w) => `$I ${sym} J = ${w}$`),
isCap ? 'Un réel appartient à $I \\cap J$ lorsqu\'il appartient aux deux intervalles : on garde la partie commune, avec ses crochets d\'origine.' : 'Un réel appartient à $I \\cup J$ lorsqu\'il appartient à l\'un au moins des deux intervalles : on regroupe les deux parties.',
`Place les bornes $${a}$, $${c}$, $${b}$ et $${d}$ sur une droite graduée et colorie chacun des deux intervalles.`,
isCap
? `Les deux intervalles se chevauchent entre $${c}$ et $${b}$. La borne $${c}$ vient de $J$ (${inc(jl)}) et la borne $${b}$ vient de $I$ (${inc(ih)}) : $I \\cap J = ${capT}$.`
: `Comme $${c} < ${b}$, les deux intervalles se chevauchent et leur réunion est d'un seul tenant, de $${a}$ (borne de $I$, ${inc(il)}) à $${d}$ (borne de $J$, ${inc(jh)}) : $I \\cup J = ${cupT}$.`
);
}
if (tier === 3) {
if (fam === 0) {
const c = this.randChoice(this._1T1_EVO);
if (Math.random() < 0.6) {
let t1; let t2; let g;
do {
t1 = this.randChoice([-40, -30, -25, -20, -10, -5, 5, 10, 20, 25, 30, 40, 50]);
t2 = this.randChoice([-40, -30, -20, -10, -5, 5, 10, 20, 30, 50]);
g = this._r(((1 + t1 / 100) * (1 + t2 / 100) - 1) * 100);
} while (g === 0 || g === t1 + t2);
return this._xa([this.decText(g), this._TX], T, 3, 'Deux évolutions successives',
'Calculer un taux d\'évolution global',
`${c.s} ${t1 > 0 ? 'augmente' : 'diminue'} de $${P(Math.abs(t1))}$ une première année, puis ${t2 > 0 ? 'augmente' : 'diminue'} de $${P(Math.abs(t2))}$ l'année suivante. Quel est le taux d'évolution global sur les deux années ?`,
`$${S(g)}$`,
[`$${S(t1 + t2 === 0 ? -g : t1 + t2)}$`, `$${S(-g)}$`, `$${S(this._r(t1 * t2 / 100) || 3)}$`],
'Le coefficient multiplicateur global d\'évolutions successives est le produit des coefficients multiplicateurs.',
`Les coefficients sont $${D(1 + t1 / 100)}$ et $${D(1 + t2 / 100)}$ : multiplie-les.`,
`$CM = ${D(1 + t1 / 100)} \\times ${D(1 + t2 / 100)} = ${D(1 + g / 100)}$, donc le taux global est $${D(1 + g / 100)} - 1 = ${D(g / 100)}$, soit $${S(g)}$. Les taux ne s'additionnent pas : $${S(t1 + t2)}$ serait faux.`
);
}
const [t, r] = this.randChoice([[25, -20], [100, -50], [60, -37.5], [56.25, -36], [-20, 25], [-50, 100], [-37.5, 60], [-36, 56.25]]).filter(() => true);
if (Math.abs(r - 11.1111) < 1e-3) return this.gen_1T1(3);
return this._xa([this.decText(r), this._TX], T, 3, 'Évolution réciproque',
'Calculer un taux réciproque',
`${c.s} a ${t > 0 ? 'augmenté' : 'diminué'} de $${P(Math.abs(t))}$. De quel pourcentage cette grandeur doit-elle évoluer pour revenir à sa valeur de départ ?`,
`$${S(r)}$`,
[`$${S(-t)}$`, `$${S(-r)}$`, `$${S(this._r(-t / 2))}$`],
'L\'évolution réciproque a pour coefficient multiplicateur l\'inverse du coefficient de départ.',
`Le coefficient de départ vaut $${D(1 + t / 100)}$ ; calcule son inverse.`,
`$\\frac{1}{${D(1 + t / 100)}} = ${D(1 + r / 100)}$, donc il faut une évolution de $${D(1 + r / 100)} - 1 = ${D(r / 100)}$, soit $${S(r)}$ (et non $${S(-t)}$).`
);
}
if (fam === 1) {
const row = this.randChoice(this._1T1_IMP);
const [p, q, np, nq, kind, why] = row;
if (Math.random() < 0.5 || kind !== 'imp') {
const swap = kind === 'imp' && Math.random() < 0.5;
const [X, Y] = swap ? [q, p] : [p, q];
const ans = kind === 'eq' ? 'nécessaire et suffisante' : kind === 'ni' ? 'ni nécessaire ni suffisante' : swap ? 'nécessaire mais pas suffisante' : 'suffisante mais pas nécessaire';
const all = ['suffisante mais pas nécessaire', 'nécessaire mais pas suffisante', 'nécessaire et suffisante', 'ni nécessaire ni suffisante'];
const expl = kind === 'eq'
? `Les deux propositions sont équivalentes : ${why}. Chacune implique l'autre, donc $P$ est une condition nécessaire et suffisante pour $Q$.`
: kind === 'ni'
? `Aucune des deux implications n'est vraie : ${why}. La condition $P$ n'est donc ni nécessaire ni suffisante pour $Q$.`
: swap
? `L'implication « $Q \\Rightarrow P$ » est vraie : dès que ${p}, ${q}. Donc $P$ est nécessaire pour $Q$. En revanche « $P \\Rightarrow Q$ » est fausse : ${why}. Donc $P$ n'est pas suffisante.`
: `L'implication « $P \\Rightarrow Q$ » est vraie : dès que ${p}, ${q}. Donc $P$ est suffisante pour $Q$. La réciproque est fausse : ${why}. Donc $P$ n'est pas nécessaire.`;
return this._xa('keep', T, 3, 'Condition nécessaire, condition suffisante',
'Distinguer condition nécessaire et condition suffisante',
`On considère les propositions $P$ : « ${X} » et $Q$ : « ${Y} ». Pour que $Q$ soit vraie, la condition $P$ est :`,
ans,
all.filter((x) => x !== ans),
'$P$ est suffisante pour $Q$ lorsque « $P \\Rightarrow Q$ » est vraie ; $P$ est nécessaire pour $Q$ lorsque « $Q \\Rightarrow P$ » est vraie.',
'Examine séparément les deux implications « $P \\Rightarrow Q$ » et « $Q \\Rightarrow P$ », en cherchant un contre-exemple pour chacune.',
expl
);
}
const rec = Math.random() < 0.5;
const cap = (s) => `Si ${s.replace(/^le /, 'le ').replace(/^l'/, 'l\'')}`;
const imp = (u, v) => `${cap(u)}, alors ${v}.`;
const opts = { rec: imp(q, p), contra: imp(nq, np), inv: imp(np, nq), neg: imp(p, nq) };
const ans = rec ? opts.rec : opts.contra;
return this._xa('keep', T, 3, rec ? 'Réciproque d\'une implication' : 'Contraposée d\'une implication',
rec ? 'Écrire la réciproque d\'une implication' : 'Écrire la contraposée d\'une implication',
`On considère l'implication « ${imp(p, q).slice(0, -1)} ». Quelle est sa ${rec ? 'réciproque' : 'contraposée'} ?`,
ans,
Object.values(opts).filter((x) => x !== ans),
rec ? 'La réciproque de « si $P$, alors $Q$ » est « si $Q$, alors $P$ » : on échange l\'hypothèse et la conclusion.' : 'La contraposée de « si $P$, alors $Q$ » est « si non $Q$, alors non $P$ » : on échange et on nie l\'hypothèse et la conclusion.',
`Repère l'hypothèse « ${p} » et la conclusion « ${q} ».`,
rec
? `On échange l'hypothèse et la conclusion : « ${opts.rec} » Ici l'implication de départ est vraie mais sa réciproque est fausse : ${why}.`
: `On échange l'hypothèse et la conclusion en les niant : « ${opts.contra} » Une implication et sa contraposée sont toujours vraies ou fausses en même temps.`
);
}
if (Math.random() < 0.5) {
const paires = [];
for (let x = 4; x <= 15; x++) for (let y = 4; y <= 15; y++) if (x % y && this.gcd(x, y) > 1) paires.push([x, y]);
const forme = this.randInt(0, 5);
if (forme < 3) {
let dit; let n; let pourquoi; let faux;
if (forme === 0) {
const [x, y] = this.randChoice(paires.filter(([u, v]) => u < v && v % u)), m = x * y / this.gcd(x, y);
dit = `tout entier multiple de $${x}$ et de $${y}$ est multiple de $${x * y}$`; n = m; faux = [x * y, x + y, y];
pourquoi = `Les multiples communs à $${x}$ et à $${y}$ sont $${m}$, $${2 * m}$, $${3 * m}$, etc. Le plus petit, $${m} = ${m / x} \\times ${x} = ${m / y} \\times ${y}$, n'est pas multiple de $${x * y}$.`;
} else if (forme === 1) {
const c = this.randChoice([3, 4, 6, 7, 8, 9]);
dit = `tout entier dont le chiffre des unités est $${c}$ est multiple de $${c}$`; n = 10 + c; faux = [c, 2 * c, 20 + c];
pourquoi = `Les entiers dont le chiffre des unités est $${c}$ sont $${c}$, $${10 + c}$, $${20 + c}$, etc. $${c}$ est multiple de $${c}$, mais $${10 + c}$ ne l'est pas.`;
} else {
const k = this.randInt(2, 40), compose = (x) => { for (let d = 2; d * d <= x; d++) if (x % d === 0) return d; return 0; };
n = k + 1; while (n % 2 === 0 || !compose(n)) n++;
const d = compose(n), avant = []; for (let x = k + 1; x < n; x++) if (x % 2) avant.push(x);
dit = `tout entier impair strictement supérieur à $${k}$ est un nombre premier`; const suivant = (f) => { let x = n + 2; while (!f(x)) x += 2; return x; };
faux = [suivant(compose), ...[n - 2, n - 1, n + 1, suivant((x) => !compose(x))].sort(() => Math.random() - 0.5).slice(0, 2)];
pourquoi = `${avant.length ? `On essaie les entiers impairs dans l'ordre. ${avant.map((x) => `$${x}$`).join(', ')} : ${avant.length > 1 ? 'ces nombres sont premiers' : 'ce nombre est premier'}. ` : ''}$${n} = ${d} \\times ${n / d}$ n'est pas premier.`;
}
return this._xa([String(n), 'Saisir un entier.'], T, 3, 'Trouver un contre-exemple',
'Réfuter une affirmation par un contre-exemple',
`On considère l'affirmation : « ${dit} ». Quel est le plus petit entier strictement positif qui est un contre-exemple à cette affirmation ?`,
`$${n}$`,
faux.map((x) => `$${x}$`),
'Un contre-exemple remplit la condition de départ, mais pas la conclusion annoncée.',
'Écris, dans l\'ordre, les premiers entiers qui remplissent la condition de départ. Teste la conclusion sur chacun d\'eux.',
`${pourquoi}\n\nLe plus petit contre-exemple est $${n}$ : l'affirmation est fausse.`
);
}
const [a, b] = this.randChoice(paires);
const M = 60;
const ok = (n) => n % a === 0 && n % b !== 0;
const all = Array.from({ length: M }, (_, i) => i + 1).filter(ok);
const wr = [...new Set([a * b / this.gcd(a, b), 2 * a * b / this.gcd(a, b), 2 * b, a + b, a + 1, a + 2])].filter((x) => x > a && x <= M && !ok(x)).slice(0, 3), r = all[1];
return this._xa([String(r), 'Saisir un entier.', all.slice(2).map(String)], T, 3, 'Trouver un contre-exemple',
'Réfuter une affirmation par un contre-exemple',
`On considère l'affirmation : « tout entier multiple de $${a}$ est multiple de $${b}$ ». Quel entier strictement supérieur à $${a}$, et inférieur ou égal à $${M}$, est un contre-exemple à cette affirmation ?`,
`$${r}$`,
wr.map((x) => `$${x}$`),
'Un contre-exemple à « tout objet qui vérifie $P$ vérifie $Q$ » est un objet qui vérifie $P$ mais pas $Q$.',
`Cherche un multiple de $${a}$ qui n'est pas multiple de $${b}$ : essaie les multiples de $${a}$, l'un après l'autre.`,
`$${r} = ${r / a} \\times ${a}$ est multiple de $${a}$ mais n'est pas multiple de $${b}$ : c'est un contre-exemple, et l'affirmation est fausse. ${all.length > 2 ? `Autres réponses possibles : ${all.slice(2).map((x) => `$${x}$`).join(', ')}.` : ''}`
);
}
if (Math.random() < 0.85) {
let g; let d; let f; let h; let strict; let r;
do {
strict = Math.random() < 0.5;
const forme = this.randInt(0, 2);
if (forme === 0) { const a = this.randInt(1, 7), b = a + this.randInt(2, 4); g = `n^2 + ${a * b}`; d = `${a + b}n`; f = (n) => n * n + a * b; h = (n) => (a + b) * n; }
else { const m = this.randInt(2, 6), c = this.randInt(1, 20); g = `${m}n + ${c}`; f = (n) => m * n + c; d = forme === 1 ? 'n^2' : '2^n'; h = (n) => (forme === 1 ? n * n : 2 ** n); }
r = 0; while (r < 12 && (strict ? f(r) > h(r) : f(r) >= h(r))) r++;
} while (r < 2 || r > 9);
const rel = strict ? '>' : '\\geqslant', debut = Math.max(0, r - 3), rangs = Array.from({ length: r - debut + 1 }, (_, i) => debut + i);
const ligne = (nom, val) => `| ${nom} | ${rangs.map(val).join(' | ')} |`;
return this._xa([String(r), 'Saisir un entier naturel.'], T, 3, 'Contre-exemple et inégalité',
'Réfuter une affirmation par un contre-exemple',
`On considère l'affirmation : « pour tout entier naturel $n$, $${g} ${rel} ${d}$ ». Quel est le plus petit entier naturel qui est un contre-exemple à cette affirmation ?`,
`$${r}$`,
['$0$', `$${r - 1}$`, `$${r + 1}$`],
'Un contre-exemple est une valeur de $n$ pour laquelle l\'inégalité annoncée est fausse.',
'Calcule les deux membres pour $n = 0$, puis $n = 1$, puis $n = 2$, et ainsi de suite. Arrête-toi dès que l\'inégalité est fausse.',
`On calcule les deux membres pour des entiers de plus en plus grands.\n\n${ligne('$n$', (n) => `$${n}$`)}\n|${'---|'.repeat(rangs.length + 1)}\n${ligne(`$${g}$`, (n) => `$${f(n)}$`)}\n${ligne(`$${d}$`, (n) => `$${h(n)}$`)}\n\n${debut ? 'L\'inégalité est vraie aussi pour les entiers plus petits. ' : ''}Pour $n = ${r}$, l'inégalité est fausse : $${f(r)}$ n'est pas ${strict ? 'strictement supérieur' : 'supérieur ou égal'} à $${h(r)}$.\n\nLe plus petit contre-exemple est donc $${r}$. Un seul contre-exemple suffit pour dire que l'affirmation est fausse.`
);
}
const k = this.randInt(3, 9);
const all = Array.from({ length: k + 1 }, (_, i) => i);
return this._xa([String(k - 1), 'Saisir un entier naturel.', all.slice(1, -2).map(String)], T, 3, 'Contre-exemple et inégalité',
'Réfuter une affirmation par un contre-exemple',
`On considère l'affirmation : « pour tout entier naturel $n$, $n^2 \\geqslant ${k}n$ ». Quel entier naturel est un contre-exemple à cette affirmation ?`,
`$${k - 1}$`,
[`$${k + 1}$`, `$${k + 2}$`, `$${2 * k}$`],
'Un contre-exemple est une valeur de $n$ pour laquelle l\'inégalité annoncée est fausse.',
`Compare $n^2$ et $${k}n$ pour quelques entiers, par exemple $n = 0$, puis $n = ${k + 1}$. Essaie ensuite entre les deux.`,
`Pour $n = ${k - 1}$ : $n^2 = ${(k - 1) ** 2}$ et $${k}n = ${k * (k - 1)}$, donc $n^2 \\geqslant ${k}n$ est fausse. L'affirmation est fausse. (Les entiers de $1$ à $${k - 1}$ sont tous des contre-exemples : pour $n \\geqslant 1$, $n^2 \\geqslant ${k}n$ équivaut à $n \\geqslant ${k}$.)`
);
}
if (fam === 0) {
const c = this.randChoice(this._1T1_POP);
let N; let a; let b; let ab; let none;
do {
N = this.randChoice(c.N);
a = this.randInt(Math.round(N * 0.3), Math.round(N * 0.6));
b = this.randInt(Math.round(N * 0.25), Math.round(N * 0.55));
ab = this.randInt(2, Math.min(a, b) - 2);
none = N - (a + b - ab);
} while (none < 1 || a === b);
return this._xa([String(ab), this._VAL], T, 4, 'Retrouver une intersection',
'Dénombrer une intersection à partir d\'une réunion',
`${c.pre} $${N}$ ${c.who}. On sait que $${a}$ ${c.A}, que $${b}$ ${c.B} et que $${none}$ ${c.none}. Combien ${this._1T1_de(c.who)} ${c.AB} ?`,
`$${ab}$`,
[a + b - N, N - a - b + none, a + b - none].map((v) => `$${v > 0 ? v : a + b}$`),
'On calcule d\'abord le nombre d\'éléments de la réunion à l\'aide du complémentaire, puis on utilise $\\text{Card}(A \\cap B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cup B)$.',
`Les ${c.who} qui ${c.cup} sont au nombre de $${N} - ${none}$.`,
`$\\text{Card}(A \\cup B) = ${N} - ${none} = ${N - none}$. Donc $\\text{Card}(A \\cap B) = ${a} + ${b} - ${N - none} = ${ab}$ : $${ab}$ ${c.who} ${c.AB}.`
);
}
if (fam === 1) {
const [t1, t2] = this.randChoice([[20, -25], [-20, 50], [10, -20], [50, -40], [-10, -20], [20, 25], [-25, 20], [40, -50], [-30, 50], [60, -25], [-40, 25], [25, -12], [-20, -25], [30, 10]]);
const g = this._r(((1 + t1 / 100) * (1 + t2 / 100) - 1) * 100);
const c = this.randChoice(this._1T1_EVO);
return this._xa([this.decText(t2), this._TX], T, 4, 'Évolution manquante',
'Déterminer une évolution connaissant le taux global',
`${c.s} ${t1 > 0 ? 'augmente' : 'diminue'} de $${P(Math.abs(t1))}$ une première année. Sur les deux années, l'évolution globale est ${g > 0 ? 'une hausse' : 'une baisse'} de $${P(Math.abs(g))}$. Quel a été le taux d'évolution la deuxième année ?`,
`$${S(t2)}$`,
[`$${S(this._r(g - t1) || 2)}$`, `$${S(-t2)}$`, `$${S(this._r(t1 - g) || 3)}$`],
'Le coefficient global est le produit des coefficients annuels : on obtient celui de la deuxième année par un quotient.',
`Le coefficient global vaut $${D(1 + g / 100)}$ et celui de la première année $${D(1 + t1 / 100)}$.`,
`$CM_2 = \\frac{${D(1 + g / 100)}}{${D(1 + t1 / 100)}} = ${D(1 + t2 / 100)}$, donc le taux de la deuxième année est $${D(t2 / 100)}$, soit $${S(t2)}$ (on ne soustrait pas les taux).`
);
}
const [imp, obj, p, q, np, nq] = this.randChoice(this._1T1_DED);
const kase = this.randChoice(['P', 'P', 'nQ', 'nQ', 'Q', 'nP']);
const fact = { P: p, nQ: nq, Q: q, nP: np }[kase];
const rien = 'On ne peut rien en déduire.';
const ccl = (s) => `On peut en déduire ${this._1T1_que(s)}.`;
const ans = kase === 'P' ? ccl(q) : kase === 'nQ' ? ccl(np) : rien;
const pool = [ccl(q), ccl(np), ccl(p), ccl(nq), rien].filter((x) => x !== ans && x !== ccl(fact));
const objTxt = obj === 'ce matin' ? 'Ce matin' : `Pour ${obj}`;
const expl = kase === 'P'
? `L'hypothèse de l'implication est vérifiée, donc sa conclusion l'est aussi : ${q}.`
: kase === 'nQ'
? `On utilise la contraposée, qui est vraie elle aussi : « si ${nq}, alors ${np} ». Comme ${nq}, on en déduit ${this._1T1_que(np)}.`
: kase === 'Q'
? `Savoir ${this._1T1_que(q)} ne permet pas de conclure : ce serait utiliser la réciproque, qui n'est pas forcément vraie. On ne peut rien en déduire sur la proposition « ${p} ».`
: `Savoir ${this._1T1_que(np)} ne permet pas de conclure : une implication ne dit rien lorsque son hypothèse est fausse. On ne peut rien en déduire sur la proposition « ${q} ».`;
return this._xa('keep', T, 4, 'Raisonner avec une implication',
'Utiliser une implication et sa contraposée',
`On admet la proposition : « ${imp} » ${objTxt}, on sait ${this._1T1_que(fact)}. Que peut-on en déduire ?`,
ans,
pool,
'Une implication vraie « si $P$, alors $Q$ » permet de conclure que $Q$ est vraie lorsque $P$ est vraie, et que $P$ est fausse lorsque $Q$ est fausse (contraposée) ; dans les autres cas, on ne peut rien conclure.',
`Repère si l'information « ${fact} » correspond à l'hypothèse, à la conclusion ou à la négation de l'une d'elles.`,
expl
);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const ff = (n, d) => G.formatFraction(n, d);
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const FRACTION = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1T1() {
const a = rnd(2, 6), b = a + rnd(1, 5), tard = Math.random() < 0.5;
return {
type: 'calcul', sujet: 'différence de fractions', intro: `Voici le calcul ${de(nom())}.`, fausse: tard ? 3 : 2,
lignes: [`$${fr(1, a)} - ${fr(1, b)} + 1$`, tard ? `$= ${fr(b - a, a * b)} + 1$` : `$= ${fr(1, b - a)} + 1$`.replace(fr(1, 1), '1'), `$= ${tard ? fr(b - a + 1, a * b) : ff(1 + b - a, b - a)}$`],
pourquoi: tard ? `On n'ajoute pas $1$ au numérateur : il faut d'abord écrire $1 = ${fr(a * b, a * b)}$.` : 'On ne soustrait pas les dénominateurs : il faut d\'abord réduire au même dénominateur.',
correction: `$${fr(1, a)} - ${fr(1, b)} = ${fr(`${b} - ${a}`, a * b)} = ${fr(b - a, a * b)}$, donc le résultat est $${ff(b - a + a * b, a * b)}$.`,
demande: `Quel est le résultat juste ?${FRACTION}`, reponse: qa(b - a + a * b, a * b),
indice: `Refais le calcul en deux temps : $${fr(1, a)} - ${fr(1, b)}$, puis « $+ 1$ ». Compare chaque résultat au travail.`, indice2: `Un dénominateur commun est $${a} \\times ${b}$.`
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = G.atelier.rnd;
const pick = G.atelier.pick;
const melange = G.atelier.melange;
const tire = G.atelier.tire;
const cherche = G.atelier.cherche;
const prenoms = G.atelier.prenoms;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const plus = G.atelier.plus;
const liste = G.atelier.liste;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const cercle = G.atelierFigures.cercle;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const R = (x, k = 6) => +x.toFixed(k);
const ens = (l) => (l.length ? `\\{${[...l].sort((a, b) => a - b).join(' ; ')}\\}` : '\\varnothing');
const maj = (s) => s[0].toUpperCase() + s.slice(1);
const lu = (t) => { const m = String(t).replace(/^Une baisse de /, '-').replace(/\$|\\,|\\%|%|\s/g, '').replace(/\{,\}|,/g, '.'); return /^[+-]?\d+(\.\d+)?$/.test(m) ? Number(m) : null; };
const range = (q, o, E) => E.filter(([v], i) => Number.isFinite(v) && !E.slice(0, i).some(([w]) => Math.abs(w - v) < 1e-6)).flatMap(([v, m]) => (q.options
? q.options.filter((t) => lu(t) !== null && Math.abs(lu(t) - v) < 0.006).map((t) => ({ a: t, m }))
: [{ a: R(v) === 0 ? '0' : o.decimal(R(v), 6), m }]));
const parChoix = (q, dit) => (q.options || []).filter((t, i) => i !== q.correctIndex).map((t) => ({ a: t, m: dit(String(t).replace(/\$/g, '')) })).filter((f) => f.m);
const liste1 = (s) => (/varnothing/.test(s) ? [] : ((s.match(/\\\{([^}]*)\\\}/) || [])[1] || '').split(';').map(Number));
const pareil = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
const signes = (s) => [...s.matchAll(/(augment[a-zé]*|hausse|baiss?e?|diminu[a-zé]*) de \$([\d{},]+)\\,\\%\$/g)].map((m) => (/^(bais|dim)/.test(m[1]) ? -1 : 1) * Number(m[2].replace('{,}', '.')));
const CM100 = 'C\'est la valeur d\'arrivée, en pourcentage de la valeur de départ. Le taux d\'évolution, lui, mesure seulement le changement.';
const DECIMAL = 'C\'est l\'écriture décimale. L\'énoncé demande un pourcentage.';
const COEF = 'C\'est un coefficient multiplicateur. L\'énoncé demande le taux, en pourcentage.';
const SOMME = 'Tu as additionné ou soustrait des pourcentages. Le deuxième porte sur une valeur qui a déjà changé : on travaille avec les coefficients multiplicateurs.';
const CONDITIONS = [[/^suffisante,? mais/i, 'Ce choix veut dire : « si $P$, alors $Q$ » est vraie, et « si $Q$, alors $P$ » est fausse. Teste ces deux phrases sur des exemples.'],
[/^nécessaire,? mais/i, 'Ce choix veut dire : « si $Q$, alors $P$ » est vraie, et « si $P$, alors $Q$ » est fausse. Teste ces deux phrases sur des exemples.'],
[/^nécessaire et/i, 'Ce choix veut dire que les deux phrases « si $P$, alors $Q$ » et « si $Q$, alors $P$ » sont vraies. Cherche un contre-exemple pour chacune.'],
[/^ni/i, 'Ce choix veut dire que « si $P$, alors $Q$ » et « si $Q$, alors $P$ » sont fausses toutes les deux. As-tu un contre-exemple pour chacune ?']];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1T1(q, o) {
const s = q.statement, N = o.nombres(s), F = (E) => range(q, o, E);
switch (q.title) {
case 'Appliquer un pourcentage': {
const [n, p] = N;
return F([[n - n * p / 100, 'C\'est l\'effectif de tous les autres. Relis la question.'], [n + n * p / 100, 'Tu as ajouté le pourcentage à l\'effectif total. On demande seulement une partie de cet effectif.'],
[n * p / 10, 'La virgule est mal placée : un pourcentage compte des centièmes, pas des dixièmes.'], [n * p / 1000, 'La virgule est mal placée : un pourcentage compte des centièmes.'], [n / p, `Tu as divisé par $${p}$. Prendre un pourcentage, c'est multiplier par un nombre de centièmes.`], [n === 240 && p === 35 ? 96 : NaN, 'Refais le calcul en deux morceaux : $30\\,\\%$, puis $5\\,\\%$.']]);
}
case 'Proportion en pourcentage': {
const [n, k] = N;
return F([[100 - 100 * k / n, 'C\'est la proportion de tous les autres. Relis ce qui est demandé.'], [k, 'C\'est un effectif, pas un pourcentage. Compare-le au total.'], [k / n, DECIMAL], [100 * n / k, 'Tu as divisé le total par la partie. Une proportion se calcule dans l\'autre sens.'], [n / k, 'Tu as divisé le total par la partie. Une proportion se calcule dans l\'autre sens.'], [n - k, 'C\'est l\'effectif de tous les autres. Relis ce qui est demandé.'], [100 * k / n + 1, 'Vérifie : multiplie ce pourcentage par le total, puis divise par $100$. Retrouves-tu la partie ?']]);
}
case 'Fraction et pourcentage': {
const [[a, b]] = o.fractions(s), p = 100 * a / b;
return F([[a / b, DECIMAL], [p / 10, 'La virgule est mal placée : multiplie l\'écriture décimale par $100$.'], [100 - p, 'C\'est le pourcentage de tous les autres. Relis la question.'], [b, 'C\'est le dénominateur de la fraction. Un pourcentage est une fraction de dénominateur $100$.'], [a, 'C\'est le numérateur de la fraction. Un pourcentage est une fraction de dénominateur $100$.'], [p + 10, 'Refais la division du numérateur par le dénominateur.'], [100 * b / a, 'Tu as divisé le dénominateur par le numérateur. C\'est l\'autre sens qu\'il faut.']]);
}
case 'Connecteur « ou »': return parChoix(q, (t) => `$${t}$ ne vérifie ni la première condition, ni la seconde. Avec « ou », il en faut au moins une.`);
case 'Connecteur « et »': return parChoix(q, (t) => `Teste $${t}$ sur chacune des deux conditions, l'une après l'autre. Avec « et », il faut les vérifier toutes les deux.`);
case 'Intersection de deux ensembles': case 'Réunion de deux ensembles': {
const [A, B] = [...s.matchAll(/\\\{[^}]*\\\}/g)].map((m) => liste1(m[0])), cup = [...new Set([...A, ...B])], cap = A.filter((x) => B.includes(x)), et = /^Int/.test(q.title);
return parChoix(q, (t) => {
const l = liste1(t);
if (pareil(l, cup)) return 'Tu as réuni tous les éléments. $\\cap$ se lit « et » : l\'élément doit être dans les deux ensembles.';
if (pareil(l, cap)) return 'Tu as gardé seulement les éléments communs. $\\cup$ se lit « ou » : un élément d\'un seul des deux ensembles convient aussi.';
if (pareil(l, cup.filter((x) => !cap.includes(x)))) return 'Tu as enlevé les éléments communs. En mathématiques, « ou » est inclusif : être dans les deux ensembles convient aussi.';
if (pareil(l, A)) return 'C\'est l\'ensemble $A$ seul. Regarde aussi les éléments de $B$.';
const x = et ? l.find((y) => !cap.includes(y)) : cup.find((y) => !l.includes(y));
return et ? `Vérifie chaque nombre de cette liste : $${x}$ est-il à la fois dans $A$ et dans $B$ ?` : `Cette liste ne contient pas $${x}$. Est-il dans $A$ ou dans $B$ ?`;
});
}
case 'Complémentaire d\'un ensemble': {
const A = liste1(s.match(/A = (\\\{[^}]*\\\})/)[1]), comp = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((x) => !A.includes(x));
return parChoix(q, (t) => {
const l = liste1(t), x = l.find((y) => A.includes(y)), y = comp.find((z) => !l.includes(z));
return x ? `$${x}$ est dans cette liste. Est-il dans $A$ ? Le complémentaire ne garde que les éléments de $E$ qui ne sont pas dans $A$.` : `Cette liste ne contient pas $${y}$. Est-il dans $A$ ? Parcours tous les entiers de $1$ à $12$.`;
});
}
case 'Complémentaire et intersection': return parChoix(q, (t) => (/2 ; 4\\\}/.test(t) && !/1/.test(t) ? 'Ce sont les nombres pairs de $B$. La barre sur $A$ demande les éléments qui ne sont pas dans $A$.' : /5 ; 7/.test(t) && /1/.test(t) ? 'Tu as réuni les deux ensembles. Le symbole $\\cap$ demande les éléments communs.' : 'Ces nombres ne sont pas dans $B$. L\'intersection demande d\'être dans les deux ensembles.'));
case 'Intersection d\'intervalles': case 'Réunion d\'intervalles': {
const bornes = (x) => (x.match(/([[\]])(-?\d+) ; (-?\d+)([[\]])/) || []).slice(2, 4).map(Number), [I, J] = [...s.matchAll(/[[\]]-?\d+ ; -?\d+[[\]]/g)].map((m) => bornes(m[0])), et = /^Int/.test(q.title);
const cap = [J[0], I[1]], cup = [I[0], J[1]], egal = (a, b) => a[0] === b[0] && a[1] === b[1];
return parChoix(q, (t) => {
const b = bornes(t);
if (egal(b, et ? cap : cup)) return 'Regarde de nouveau les crochets. Pour chaque borne, demande-toi si ce nombre appartient à l\'ensemble cherché.';
if (egal(b, cup)) return 'Tu as réuni les deux intervalles. $\\cap$ se lit « et » : garde seulement la partie commune.';
if (egal(b, cap)) return 'C\'est la partie commune. $\\cup$ se lit « ou » : garde tout ce qui est dans l\'un au moins des deux intervalles.';
return et ? 'Ces nombres sont dans $I$, mais sont-ils aussi dans $J$ ? Dessine les deux intervalles l\'un sous l\'autre.' : 'C\'est l\'intervalle $I$ seul. Place aussi $J$ sur la droite.';
});
}
case 'Taux d\'évolution': {
const [a, b] = N.slice(-2);
return F([[100 * (a - b) / a, 'Une valeur qui augmente a un taux positif, une valeur qui baisse a un taux négatif.'], [R(100 * (b - a) / b, 2), 'Tu as divisé par la valeur d\'arrivée. Le taux se calcule à partir de la valeur de départ.'], [Math.round(100 * (b - a) / b), 'Tu as divisé par la valeur d\'arrivée. Le taux se calcule à partir de la valeur de départ.'], [100 * b / a, CM100], [b / a, COEF], [b - a, 'C\'est la variation, pas un pourcentage. Compare-la à la valeur de départ.'], [(b - a) / a, DECIMAL]]);
}
case 'Valeur après une évolution': {
const t = signes(s)[0], v = N[0];
return F([[v * (1 - t / 100), 'Tu as fait évoluer la valeur dans l\'autre sens. Relis : augmente ou diminue ?'], [v * Math.abs(t) / 100, 'C\'est la variation seule. Il reste à la combiner avec la valeur de départ.'], [v + t, 'Un pourcentage n\'est pas une quantité : on ne peut pas l\'ajouter ni le retirer directement.'], [v * (1 + t / 10), 'La virgule du coefficient est mal placée : un pourcentage compte des centièmes.']]);
}
case 'Cardinal d\'une réunion': {
const [n, a, b, c] = N;
return F([[a + b, 'Ceux qui sont dans les deux cas sont comptés deux fois dans cette somme.'], [a + b - 2 * c, 'Tu as compté ceux qui sont dans un seul des deux cas. « Au moins un » comprend aussi ceux qui sont dans les deux.'], [n - a - b + c, 'C\'est le nombre de ceux qui ne sont dans aucun des deux cas.'], [a + b + c, 'Les éléments communs sont déjà comptés dans chacun des deux effectifs : on ne les ajoute pas.'], [n, 'C\'est l\'effectif total. Certains ne sont dans aucun des deux cas.'], [n === 30 && a === 18 && c === 5 ? 20 : NaN, 'Fais un diagramme : place d\'abord les $5$ élèves qui suivent les deux options.']]);
}
case 'Complémentaire d\'une réunion': {
const [n, a, b, c] = N;
return F([[a + b - c, 'C\'est le nombre de ceux qui sont dans au moins un des deux cas. Relis la question.'], [n - a - b, 'Ceux qui sont dans les deux cas ont été retirés deux fois.'], [n - a - b + 2 * c, 'Les éléments communs ont été retirés deux fois : combien de fois faut-il les remettre ?'], [n - c, 'Tu as retiré seulement ceux qui sont dans les deux cas. Que fais-tu de ceux qui sont dans un seul ?'], [n - a - b - c, 'Les éléments communs sont déjà comptés dans chacun des deux effectifs.']]);
}
case 'Éléments d\'un seul ensemble': {
const [n, a, b, c] = N;
return F([[a, 'Cet effectif comprend aussi ceux qui sont dans les deux cas. Relis le mot « seulement » ou « sans ».'], [b - c, 'C\'est la zone de l\'autre ensemble. Relis lequel des deux est demandé.'], [a + c, 'Tu as ajouté la partie commune. Elle est déjà comptée dans le premier effectif.'], [n - b, 'Tu as retiré le second ensemble de l\'effectif total : il reste aussi ceux qui ne sont dans aucun cas.'], [a - b, 'Tu as soustrait les deux effectifs. Quelle partie du premier ensemble faut-il vraiment enlever ?']]);
}
case 'Trouver l\'erreur : différence de fractions': return [{ a: '1', m: 'La ligne $1$ donne le calcul à faire : elle ne peut pas être fausse. Compare ensuite chaque ligne à la précédente.' }, { a: ['2', '3'].filter((x) => x !== String(q.answer)), m: 'Recalcule chaque ligne toi-même, puis compare-la à celle du travail. On cherche la première qui n\'est pas égale à la ligne $1$.' }];
case 'Corriger l\'erreur : différence de fractions': {
const f = [...s.matchAll(/\\d?frac\{(\d+)\}\{(\d+)\}/g)].map((m) => [+m[1], +m[2]]), d = (s.match(/Ligne 3\*\* : \$= ([^$]*)\$/) || [])[1] || '', g = d.match(/\\d?frac\{(\d+)\}\{(\d+)\}/), [, a] = f[0], [, b] = f[1];
return [{ a: g ? o.fraction(+g[1], +g[2]) : d.trim(), m: 'C\'est le résultat du travail, qui contient une erreur. Refais le calcul à partir de la ligne $1$.' }, { a: o.fraction(b - a, a * b), m: 'C\'est la différence des deux fractions. Il reste à ajouter $1$.' }];
}
case 'Deux évolutions successives': case 'Évolutions successives': {
const T0 = signes(s), S = T0.length === 3 ? T0 : T0.slice(0, 2), g = S.reduce((x, t) => x * (1 + t / 100), 1);
return S.length < 2 ? [] : F([[S.reduce((x, y) => x + y, 0), SOMME], [100 * g, CM100], [g, COEF], [(1 - g) * 100, 'Compare le coefficient global à $1$ : au-dessus, c\'est une hausse ; en dessous, c\'est une baisse.'], [S[0] * S[1] / 100, 'Tu as multiplié les taux. Ce sont les coefficients multiplicateurs qu\'on multiplie.'], [3, 'Refais le produit des coefficients : une hausse ajoute à $1$, une baisse retire de $1$.'], [S.length > 2 ? 11.4 : NaN, 'Refais le produit des trois coefficients, un par un.'], [S.length > 2 ? 3.4 : NaN, 'Refais le produit des trois coefficients, un par un.']]);
}
case 'Évolution réciproque': {
const t = signes(s)[0], c = 1 / (1 + t / 100), d = Math.abs(100 * (c - 1)) === 100 ? '1\\,000' : 100;
return F([[-t, `Tu as pris le taux opposé. Il porterait sur une valeur différente du départ : essaie avec $${d}$.`], [100 * c, CM100], [-100 * c, 'Tu as lu le coefficient comme une baisse. Un coefficient dit ce qui reste, pas ce qu\'on enlève.'], [c, COEF], [(1 - c) * 100, 'Pour revenir au départ, la valeur doit-elle augmenter ou diminuer ? Vérifie le signe.'], [-t / 2, `Prendre la moitié du taux n'a pas de sens ici. Essaie avec une valeur de départ égale à $${d}$.`], [t === 25 ? -75 : NaN, 'Cette baisse est bien trop forte. Essaie avec un prix de départ de $100$ €.']]);
}
case 'Condition nécessaire, condition suffisante': return parChoix(q, (t) => (CONDITIONS.find(([r]) => r.test(t)) || [])[1]);
case 'Trouver un contre-exemple': {
if (/plus petit entier/.test(s)) {
const K = [...s.matchAll(/multiple de \$(\d+)\$/g)].map((m) => +m[1]), et = +(s.match(/multiple de \$\d+\$ et de \$(\d+)\$/) || [])[1], c = +(s.match(/chiffre des unités est \$(\d)\$/) || [])[1], k = +(s.match(/strictement supérieur à \$(\d+)\$/) || [])[1];
const premier = (n) => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return n > 1; }, si = (n) => (et ? n % K[0] === 0 && n % et === 0 : c ? n % 10 === c : n % 2 === 1 && n > k), alors = (n) => (et ? n % K[1] === 0 : c ? n % c === 0 : premier(n));
const M = [[(n) => !si(n), 'Ce nombre ne remplit pas la condition de départ : l\'affirmation ne dit rien de lui.'], [(n) => si(n) && alors(n), 'Ce nombre est d\'accord avec l\'affirmation : la condition et la conclusion sont vraies toutes les deux.'], [(n) => si(n) && !alors(n), 'C\'est bien un contre-exemple, mais on demande le plus petit.']];
return q.options ? parChoix(q, (t) => M.find(([f]) => f(+t))[1]) : M.map(([f, m]) => ({ a: [...Array(et ? K[1] : 60)].map((_, i) => i + 1).filter((n) => (n < 31 || !et || n % K[0] === 0 || n % et === 0) && f(n) && String(n) !== String(q.answer)).map(String), m }));
}
const [a, b] = [...s.matchAll(/multiple de \$(\d+)\$/g)].map((m) => +m[1]), E = [...Array(60)].map((_, i) => i + 1), ok = (n) => n % a === 0 && n % b !== 0;
return q.options ? parChoix(q, (t) => (t % a ? 'Ce nombre ne remplit pas la première condition : l\'affirmation ne dit rien de lui.' : 'Ce nombre remplit les deux conditions : il est d\'accord avec l\'affirmation.'))
: [{ a: E.filter((n) => n % a === 0 && !ok(n)).map(String), m: 'Ce nombre remplit les deux conditions : il est d\'accord avec l\'affirmation.' }, { a: E.filter((n) => n % a).map(String), m: 'Ce nombre ne remplit pas la première condition : l\'affirmation ne dit rien de lui.' }, { a: String(a), m: 'Ce nombre est trop petit. Relis les limites données dans l\'énoncé.' }].filter((f) => f.a.length);
}
case 'Contre-exemple et inégalité': {
if (/plus petit entier/.test(s)) {
const [, g, rel, d] = s.match(/\$([^$]+) (>|\\geqslant) ([^$]+)\$/), val = (e, n) => e.split(' + ').reduce((v, t) => v + (t === '2^n' ? 2 ** n : t === 'n^2' ? n * n : /n$/.test(t) ? parseInt(t, 10) * n : +t), 0), vrai = (n) => (rel === '>' ? val(g, n) > val(d, n) : val(g, n) >= val(d, n)), dit = (n) => (vrai(n) ? 'Remplace $n$ par ce nombre dans les deux membres : l\'inégalité est vraie. Un contre-exemple doit la rendre fausse.' : 'C\'est bien un contre-exemple, mais on demande le plus petit.');
const E = [...Array(41)].map((_, n) => n).filter((n) => String(n) !== String(q.answer));
return q.options ? parChoix(q, (t) => dit(+t)) : [true, false].map((v) => E.filter((n) => vrai(n) === v)).filter((l) => l.length).map((l) => ({ a: l.map(String), m: dit(l[0]) }));
}
const m = s.match(/n\^2 (>|\\geqslant) (\d+)n/), k = +m[2], vrai = (n) => (m[1] === '>' ? n * n > k * n : n * n >= k * n);
return q.options ? parChoix(q, (t) => (vrai(+t) ? `Pour $n = ${t}$, calcule les deux membres : l'inégalité est vraie. Un contre-exemple doit la rendre fausse.` : ''))
: [{ a: [...Array(40)].map((_, n) => n).filter((n) => n && vrai(n)).map(String), m: 'Remplace $n$ par ce nombre dans les deux membres : l\'inégalité est vraie. Un contre-exemple doit la rendre fausse.' }, { a: '0', m: 'Pour $n = 0$, les deux membres valent $0$. Relis le symbole de l\'inégalité.' }];
}
case 'Contre-exemple': return parChoix(q, (t) => { const x = Number(t.replace(/^x = /, '').replace('{,}', '.')); return `Pour $x = ${nb(x)}$, $x^2 = ${nb(x * x)}$ : l'inégalité est vraie. Un contre-exemple doit la rendre fausse.`; });
case 'Contraposée': case 'Contraposée d\'une implication': case 'Réciproque d\'une implication': {
const net = (t) => t.replace(/[$.\s]/g, '').replace(/^si/i, ''), [, p, c] = net(s.replace(/^[\s\S]*?«\s*/, '').replace(/\s*»[\s\S]*$/, '')).match(/^(.*?),alors(.*)$/), rec = /^Réc/.test(q.title), neg = (t) => /n'est|n'a|nesetermine|neq|impair|inférieur|différent/.test(t), red = q.title === 'Contraposée';
return parChoix(q, (t) => {
const [, x, y] = net(t).match(/^(.*?),alors(.*)$/) || [], nx = neg(x), ny = neg(y);
if (!x) return '';
if (red ? !nx && !ny : x === c && y === p) return 'Tu as échangé les deux parties sans les nier : c\'est la réciproque.';
if (red ? nx && ny : x !== p && y !== c && x !== c && y !== p) return x !== p && !rec ? 'Tu as mis chaque partie au négatif, mais l\'ordre est resté le même.' : 'Les deux parties sont niées. Relis la définition du mot demandé : change-t-elle les phrases en leur contraire ?';
return x === p || !nx ? 'La première partie n\'a pas bougé. Dans une réciproque comme dans une contraposée, on commence par ce qui parlait de la conclusion.' : '';
});
}
case 'Retrouver une intersection': {
const [n, a, b, z] = N;
return F([[n - z, 'C\'est le nombre de ceux qui sont dans au moins un des deux cas. Il reste une étape.'], [a + b - n, 'Tu as compté tout le monde dans la réunion. Certains ne sont dans aucun des deux cas.'], [a + b - z, 'Retire d\'abord de l\'effectif total ceux qui ne sont dans aucun cas.'], [n - a - b, 'Tu as retiré les deux effectifs du total. Ceux qui sont dans les deux cas sont alors retirés deux fois.'], [n - a - b + z, 'Compare la somme des deux effectifs au nombre de ceux qui sont dans au moins un cas.'], [a + b, 'Cette somme compte deux fois ceux qui sont dans les deux cas.'], [Math.abs(a - b), 'Tu as soustrait les deux effectifs. Fais plutôt un diagramme avec les quatre zones.']]);
}
case 'Évolution manquante': {
const [t, g] = signes(s), c = (1 + g / 100) / (1 + t / 100);
return F([[g - t, SOMME], [100 * c, CM100], [c, COEF], [(1 - c) * 100, 'Compare le coefficient de la deuxième année à $1$ : au-dessus, c\'est une hausse ; en dessous, une baisse.'], [t - g, SOMME], [g + t, SOMME], [((1 + g / 100) * (1 + t / 100) - 1) * 100, 'Tu as multiplié les deux coefficients. Le coefficient global est déjà un produit : on cherche l\'un de ses facteurs.']]);
}
case 'Raisonner avec une implication': return parChoix(q, (t) => (/rien/.test(t) ? 'Compare l\'information donnée à la condition placée après « si », puis au contraire de ce qui suit « alors ».' : 'Cette conclusion est-elle forcée ? Imagine une situation qui respecte la règle et l\'information donnée, mais où cette phrase est fausse.'));
default: return [];
}
},
familles_1T1() {
return { 1: [vennEffectif, intervalleLu, contraire, puissances], 2: [vennZone, identites, symboles, couples], 3: [filtre, contraireDouble, entiers], 4: [cartes, uneVraie, troisActivites, minimum, premierContreExemple, chaine] };
}
});
const DEUX = [
{ q: 'Un centre social a relevé les activités de ses adhérents.', t: 'adhérents', nx: 'Danse', ny: 'Théâtre', x: 'font de la danse', non: 'ne font pas de danse', ou: 'font de la danse ou du théâtre', un: 'font une seule de ces deux activités', mais: 'font de la danse, mais pas de théâtre', y: 'font du théâtre' },
{ q: 'Une agence a relevé les langues parlées par ses employés.', t: 'employés', nx: 'Anglais', ny: 'Allemand', x: 'parlent anglais', non: 'ne parlent pas anglais', ou: 'parlent anglais ou allemand', un: 'parlent une seule de ces deux langues', mais: 'parlent anglais, mais pas allemand', y: 'parlent allemand' },
{ q: 'Une épicerie a relevé les achats de ses clients de la matinée.', t: 'clients', nx: 'Pain', ny: 'Fruits', x: 'ont acheté du pain', non: 'n\'ont pas acheté de pain', ou: 'ont acheté du pain ou des fruits', un: 'ont acheté un seul de ces deux produits', mais: 'ont acheté du pain, mais pas de fruits', y: 'ont acheté des fruits' },
{ q: 'Un garage a relevé les travaux faits sur les voitures du mois.', t: 'voitures', nx: 'Pneus', ny: 'Freins', x: 'ont eu des pneus neufs', non: 'n\'ont pas eu de pneus neufs', ou: 'ont eu des pneus neufs ou des freins neufs', un: 'ont eu un seul de ces deux travaux', mais: 'ont eu des pneus neufs, mais pas de freins neufs', y: 'ont eu des freins neufs' }];
const disques = (nx, ny, plus = '') => plus + cercle(112, 92, 58, { c: C.bleu, w: 2 }) + cercle(186, 92, 58, { c: C.orange, w: 2 }) + rect(0, 0, 300, 166, { w: 1.6 })
+ T(82, 24, nx, { t: 14, g: 700, c: C.bleu }) + T(216, 24, ny, { t: 14, g: 700, c: C.orange });
function vennEffectif() {
const c = pick(DEUX), k = rnd(0, 4);
const [a, i, b, z] = cherche(() => [rnd(6, 25), rnd(3, 14), rnd(6, 25), rnd(4, 20)], ([a1, i1, b1, z1]) => new Set([a1, i1, b1, z1, a1 + i1, b1 + i1, a1 + b1, a1 + i1 + b1, b1 + z1, a1 + z1]).size === 10);
const V = [a + i, b + z, a + i + b, a + b, a], Q = [c.x, c.non, c.ou, c.un, c.mais];
const E = [[a, `Tu as compté la zone « ${c.nx} » sans la partie commune.`], [i, 'C\'est la partie commune aux deux disques.'], [b, `Tu as compté la zone « ${c.ny} » sans la partie commune.`], [a + i, `Tu as compté tout le disque « ${c.nx} », et lui seul.`], [b + i, `Tu as compté tout le disque « ${c.ny} ».`],
[a + b, 'Tu as laissé de côté la partie commune aux deux disques.'], [a + i + b, 'Tu as compté tous ceux qui sont dans au moins un des deux disques.'], [z, 'Tu as compté seulement ce qui est hors des deux disques.'], [b + z, `Tu as compté tout ce qui est hors du disque « ${c.nx} ».`], [a + z, `Tu as compté tout ce qui est hors du disque « ${c.ny} ».`], [a + i + b + z, 'C\'est l\'effectif total.']];
return exo({
title: 'Effectifs lus sur un diagramme de Venn', skill: 'Lire une réunion, une intersection ou un complémentaire',
statement: `${c.q} Les nombres sont des effectifs.${fig(`Diagramme de Venn : deux disques qui se coupent dans un rectangle. ${c.nx} seulement : ${a}. Dans les deux disques : ${i}. ${c.ny} seulement : ${b}. Hors des deux disques : ${z}.`, disques(c.nx, c.ny, cercle(112, 92, 58, { fond: C.bleu, f: 0.14, w: 0, c: C.bleu }) + cercle(186, 92, 58, { fond: C.orange, f: 0.14, w: 0, c: C.orange })) + [[84, 97, a], [149, 97, i], [214, 97, b], [274, 152, z]].map(([x, y, n]) => T(x, y, n, { t: 16, g: 700 })).join(''))}Combien ${c.t === 'adhérents' || c.t === 'employés' ? 'd\'' : 'de '}${c.t} ${Q[k]} ?`, answer: String(V[k]),
hint1: 'Repère d\'abord, sur le dessin, toutes les zones qui conviennent.', hint2: ['Un disque comprend aussi la partie commune.', 'Regarde tout ce qui est en dehors du disque, dans le rectangle.', '« Ou » est inclusif : la partie commune convient aussi.', 'Laquelle des trois zones des disques correspond à deux réponses « oui » ?', 'Reste dans le premier disque, mais sors du second.'][k],
solution: [`Tout le disque « ${c.nx} » convient, partie commune comprise : $${a} + ${i} = ${a + i}$.`, `On prend tout ce qui est hors du disque « ${c.nx} » : $${b} + ${z} = ${b + z}$.`, `Le « ou » est inclusif : on prend les trois zones des disques, $${a} + ${i} + ${b} = ${a + i + b}$.`, `On prend chaque disque sans la partie commune : $${a} + ${b} = ${a + b}$.`, `On prend le disque « ${c.nx} » sans la partie commune : $${a}$.`][k] + `\n\n$${V[k]}$ ${c.t} ${Q[k]}.`,
fautes: E.filter(([v]) => v !== V[k]).map(([v, m]) => ({ a: String(v), m: `${m} Relis la question, puis repère toutes les zones qui conviennent.` }))
});
}
const segment = (X, a, b, ia, ib, y, c) => L(X(a), y, X(b), y, { c, w: 5 }) + [[a, ia], [b, ib]].map(([v, inc]) => cercle(X(v), y, 6, { fond: inc ? c : C.fond, f: 1, c, w: 2.5 })).join('');
const crochets = (a, b, ia, ib, sep = ' ; ') => `${ia ? '[' : ']'}${a}${sep}${b}${ib ? ']' : '['}`;
function intervalleLu() {
const p = pick([1, 2, 5, 10]), m = rnd(-6, -1), [i, j] = cherche(() => [rnd(m + 1, m + 6), rnd(m + 3, m + 9)], ([x, y]) => y - x >= 2 && (x + y) !== 0), a = i * p, b = j * p, [ia, ib] = pick([[1, 1], [1, 0], [0, 1], [0, 0]]);
const X = (v) => 16 + 30 * (v / p - m), ax = [...Array(11)].map((_, k) => m + k), nom = (v) => (v % 2 === 0 || p < 5 && p > 0 && Math.abs(v * p) < 10 && p === 1);
const d = fig(`Droite graduée de ${m * p} à ${(m + 10) * p}, de ${p} en ${p}. Un segment épais va de ${a}, rond ${ia ? 'plein' : 'vide'}, à ${b}, rond ${ib ? 'plein' : 'vide'}.`.replace(/-(?=\d)/g, '−'),
L(X(m * p) - 8, 40, X((m + 10) * p) + 8, 40) + ax.map((v) => L(X(v * p), 34, X(v * p), 46) + (nom(v) ? T(X(v * p), 64, txt(v * p), { t: 14 }) : '')).join('') + segment(X, a, b, ia, ib, 16, C.bleu));
const rep = (x, y, u, v) => crochets(x, y, u, v, ';');
return exo({
title: 'Intervalle lu sur une droite graduée', skill: 'Passer d\'un dessin à la notation d\'un intervalle',
statement: `Quel intervalle le segment épais représente-t-il ? Un rond plein signifie que la borne appartient à l'intervalle ; un rond vide, qu'elle n'y appartient pas.${d}*Écrire l'intervalle avec ses crochets, par exemple [2;7[.*`, answer: rep(a, b, ia, ib), answerType: 'intervalle',
hint1: 'Lis d\'abord les deux bornes : combien vaut une graduation ?', hint2: `Une graduation vaut $${p}$. Un crochet tourné vers l'intérieur garde la borne.`,
solution: `Une graduation vaut $${p}$ : l'intervalle va de $${a}$ à $${b}$.\n\nLa borne $${a}$ est ${ia ? 'dans' : 'hors de'} l'intervalle, et la borne $${b}$ est ${ib ? 'dans' : 'hors de'} l'intervalle : c'est $${crochets(a, b, ia, ib)}$.`,
fautes: [{ a: [[1, 1], [1, 0], [0, 1], [0, 0]].filter(([u, v]) => u !== ia || v !== ib).map(([u, v]) => rep(a, b, u, v)), m: 'Regarde bien chaque rond. Plein : le crochet est tourné vers l\'intérieur de l\'intervalle. Vide : il est tourné vers l\'extérieur.' }]
.concat(p > 1 ? [{ a: [[1, 1], [1, 0], [0, 1], [0, 0]].map(([u, v]) => rep(i, j, u, v)), m: 'Tu as compté les graduations. Lis les nombres écrits sous l\'axe : combien vaut une graduation ?' }] : [])
});
}
const PHRASES = [
['colis', 0, 'Tous les colis sont arrivés.', 'Au moins un colis est arrivé.', 'Au moins un colis n\'est pas arrivé.', 'Aucun colis n\'est arrivé.', 'Un seul colis est arrivé.', 'Un seul colis n\'est pas arrivé.', 'arrivé'],
['machines', 1, 'Toutes les machines sont réparées.', 'Au moins une machine est réparée.', 'Au moins une machine n\'est pas réparée.', 'Aucune machine n\'est réparée.', 'Une seule machine est réparée.', 'Une seule machine n\'est pas réparée.', 'réparée'],
['tickets', 0, 'Tous les tickets sont gagnants.', 'Au moins un ticket est gagnant.', 'Au moins un ticket n\'est pas gagnant.', 'Aucun ticket n\'est gagnant.', 'Un seul ticket est gagnant.', 'Un seul ticket n\'est pas gagnant.', 'gagnant'],
['places', 1, 'Toutes les places sont réservées.', 'Au moins une place est réservée.', 'Au moins une place n\'est pas réservée.', 'Aucune place n\'est réservée.', 'Une seule place est réservée.', 'Une seule place n\'est pas réservée.', 'réservée'],
['extincteurs', 0, 'Tous les extincteurs sont contrôlés.', 'Au moins un extincteur est contrôlé.', 'Au moins un extincteur n\'est pas contrôlé.', 'Aucun extincteur n\'est contrôlé.', 'Un seul extincteur est contrôlé.', 'Un seul extincteur n\'est pas contrôlé.', 'contrôlé'],
['fenêtres', 1, 'Toutes les fenêtres sont fermées.', 'Au moins une fenêtre est fermée.', 'Au moins une fenêtre n\'est pas fermée.', 'Aucune fenêtre n\'est fermée.', 'Une seule fenêtre est fermée.', 'Une seule fenêtre n\'est pas fermée.', 'fermée'],
['ordinateurs', 0, 'Tous les ordinateurs sont allumés.', 'Au moins un ordinateur est allumé.', 'Au moins un ordinateur n\'est pas allumé.', 'Aucun ordinateur n\'est allumé.', 'Un seul ordinateur est allumé.', 'Un seul ordinateur n\'est pas allumé.', 'allumé'],
['clés', 1, 'Toutes les clés sont rangées.', 'Au moins une clé est rangée.', 'Au moins une clé n\'est pas rangée.', 'Aucune clé n\'est rangée.', 'Une seule clé est rangée.', 'Une seule clé n\'est pas rangée.', 'rangée']];
const VRAI = [(k) => k === 10, (k) => k > 0, (k) => k < 10, (k) => k === 0, (k) => k === 1, (k) => k === 9];
function contraire() {
const c = pick(PHRASES), [n, f] = c, p = c[8], k = rnd(0, 3), bon = [2, 3, 0, 1][k];
const imagine = (j) => {
const x = [4, 8, 1, 9, 10, 0].find((y) => VRAI[k](y) === VRAI[j](y));
return `Imagine $10$ ${n}, ${x === 10 ? `${f ? 'toutes' : 'tous'} ${p}s` : x === 0 ? `dont ${f ? 'aucune' : 'aucun'} n'est ${p}` : x === 1 ? `dont ${f ? 'une seule' : 'un seul'} est ${p}` : `dont $${x}$ sont ${p}s`} : les deux phrases seraient ${VRAI[k](x) ? 'vraies' : 'fausses'} en même temps. Deux phrases contraires ne le sont jamais.`;
};
return qcm({
title: 'Le contraire d\'une phrase', skill: 'Écrire la négation d\'une phrase avec « tous », « aucun » ou « au moins un »',
statement: `Quelqu'un affirme : « ${c[2 + k]} » Quelle phrase dit exactement le **contraire** ?`, bon: c[2 + bon], faux: [0, 1, 2, 3].filter((j) => j !== k && j !== bon).concat(k === 0 || k === 2 ? 5 : 4).map((j) => [c[2 + j], imagine(j)]),
hint1: 'Le contraire est vrai exactement quand la phrase de départ est fausse.', hint2: ['Que faut-il trouver pour prouver que cette phrase est fausse ?', 'Dans quel cas cette phrase est-elle fausse ?', 'Dans quel cas cette phrase est-elle fausse ?', 'Que faut-il trouver pour prouver que cette phrase est fausse ?'][k],
solution: [`Pour que « ${f ? 'toutes' : 'tous'} » soit faux, il suffit d'un seul contre-exemple.`, `Pour qu'il n'y en ait pas « au moins ${f ? 'une' : 'un'} », il ne doit y en avoir ${f ? 'aucune' : 'aucun'}.`, `S'il n'existe aucune exception, c'est que la phrase est vraie pour ${f ? 'toutes' : 'tous'}.`, `Pour que « ${f ? 'aucune' : 'aucun'} » soit faux, il suffit d'en trouver ${f ? 'une' : 'un'}.`][k] + `\n\nLe contraire est : « ${c[2 + bon]} »`
});
}
function puissances() {
const B = pick([10, 10, 10, 2, 3, 5]), h = pick([0, 1]);
const [a, b, c] = cherche(() => [rnd(-6, 9), rnd(-6, 9), rnd(-5, 8)], ([x, y, z]) => { const r = x + y - z; return [x, y, z].every((t) => Math.abs(t) > 1) && Math.abs(r) > 1 && Math.abs(r) < 13 && Math.abs(x + y) > 1 && new Set([r, x + y + z, x * y - z, x + y, x - y - z, -r, x * y]).size === 7 && x !== y && ![x, y, z].includes(r) && (h || x > 0 || y > 0); });
const r = a + b - c, e = (n) => `${B}^{${n}}`;
return exo({
title: 'Exposant d\'un produit et d\'un quotient', skill: 'Calculer avec des puissances',
statement: `Sans calculatrice, écrire ce nombre sous la forme $${B}^n$, où $n$ est un entier :\n\n$$\\frac{${e(a)} \\times ${e(b)}}{${e(c)}}$$\n\nQuel est l'exposant $n$ ?`, answer: String(r),
hint1: 'Commence par le numérateur : que devient l\'exposant dans un produit de puissances d\'un même nombre ?', hint2: `Le numérateur est égal à $${e(a + b)}$.`,
solution: `Dans un produit, on additionne les exposants : $${e(a)} \\times ${e(b)} = ${e(a + b)}$.\n\nDans un quotient, on les soustrait : $${a + b} - ${c < 0 ? `(${c})` : c} = ${r}$. L'exposant est $${r}$.`,
fautes: [{ a: String(a + b), m: 'Tu as calculé l\'exposant du numérateur. Il reste à diviser par le dénominateur.' }, { a: String(a + b + c), m: 'Tu as additionné les trois exposants. Que fait-on des exposants dans un quotient ?' }, { a: [String(a * b - c), String(a * b)], m: 'Tu as multiplié les exposants du numérateur. Pense à $2^3 \\times 2^2 = (2 \\times 2 \\times 2) \\times (2 \\times 2)$ : combien de facteurs ?' }, { a: String(a - b - c), m: 'Tu as soustrait les exposants du numérateur. C\'est la règle du quotient ; ici, on a un produit.' }]
});
}
const ZONES = {
a: 'M149 47.3 A58 58 0 10 149 136.7 A58 58 0 01 149 47.3 Z', i: 'M149 47.3 A58 58 0 01 149 136.7 A58 58 0 01 149 47.3 Z', b: 'M149 47.3 A58 58 0 11 149 136.7 A58 58 0 00 149 47.3 Z',
z: 'M0 0 H300 V166 H0 Z M149 47.3 A58 58 0 10 149 136.7 A58 58 0 10 149 47.3 Z' };
const ZDIT = { a: (x, y) => `dans ${x} seulement`, i: (x, y) => `dans ${x} et dans ${y} à la fois`, b: (x, y) => `dans ${y} seulement`, z: (x, y) => 'hors des deux disques' };
const NOTES = [
['i', (x, y) => `${x} \\cap ${y}`, 'C\'est la partie commune aux deux disques.'], ['aib', (x, y) => `${x} \\cup ${y}`, 'C\'est la réunion : les deux disques entiers, partie commune comprise.'],
['bz', (x, y) => `\\overline{${x}}`, (x) => `La barre veut dire « hors de » : c'est tout ce qui est en dehors du disque $${x}$, y compris hors des deux disques.`], ['az', (x, y) => `\\overline{${y}}`, (x, y) => `La barre veut dire « hors de » : c'est tout ce qui est en dehors du disque $${y}$, y compris hors des deux disques.`],
['a', (x, y) => `${x} \\cap \\overline{${y}}`, (x, y) => `C'est ce qui est dans $${x}$, mais pas dans $${y}$.`], ['b', (x, y) => `\\overline{${x}} \\cap ${y}`, (x, y) => `C'est ce qui est dans $${y}$, mais pas dans $${x}$.`],
['z', (x, y) => `\\overline{${x} \\cup ${y}}`, 'C\'est tout ce qui est hors des deux disques.'], ['abz', (x, y) => `\\overline{${x} \\cap ${y}}`, 'C\'est tout, sauf la partie commune aux deux disques.']];
function vennZone() {
const [x, y, sx, sy] = pick([['A', 'B', '', ''], ['S', 'T', '', ''], ['M', 'N', '', ''], ['F', 'G', '', ''], ['C', 'D', '', '']]), k = rnd(0, 7), [z, ecr] = NOTES[k];
const dessin = [...z].map((u) => `<path d="${ZONES[u]}" fill="${C.vert}" fill-opacity="0.32" fill-rule="evenodd"/>`).join('');
const autres = melange(NOTES.filter((n, j) => j !== k)).sort((u, v) => [...v[0]].filter((w) => z.includes(w)).length - [...u[0]].filter((w) => z.includes(w)).length);
return qcm({
title: 'Nommer la partie colorée d\'un diagramme', skill: 'Traduire une zone avec les symboles des ensembles',
statement: `Dans un ensemble $E$ (le rectangle), on a dessiné deux ensembles $${x}$ et $${y}$.${fig(`Diagramme de Venn : dans un rectangle, le disque ${x} à gauche et le disque ${y} à droite se coupent. Parties colorées : ${[...z].map((u) => ZDIT[u](x, y)).join(' ; ')}.`, disques(x, y, dessin))}Quelle écriture désigne la partie colorée ?`,
bon: `$${ecr(x, y)}$`, faux: melange(autres.slice(0, 4)).map((n) => [`$${n[1](x, y)}$`, `${typeof n[2] === 'function' ? n[2](x, y) : n[2]} Compare avec le dessin.`]),
hint1: 'Prends un point de la partie colorée : est-il dans le premier ensemble ? dans le second ?', hint2: '$\\cap$ se lit « et », $\\cup$ se lit « ou », et la barre se lit « non ».',
solution: `La partie colorée regroupe les éléments qui sont ${liste([...z].map((u) => ZDIT[u](`$${x}$`, `$${y}$`)), 'ou')}.\n\nEn langage courant : ${[`dans $${x}$ **et** dans $${y}$`, `dans $${x}$ **ou** dans $${y}$, ou dans les deux`, `**pas** dans $${x}$`, `**pas** dans $${y}$`, `dans $${x}$, mais **pas** dans $${y}$`, `dans $${y}$, mais **pas** dans $${x}$`, `**ni** dans $${x}$, **ni** dans $${y}$`, `**pas dans les deux** à la fois`][k]}. On écrit $${ecr(x, y)}$.`
});
}
function identites() {
const nul = (l) => l.filter(([c]) => c !== 0).map(([c, m], j) => { const v = m && Math.abs(c) === 1 ? m : `${Math.abs(c)}${m}`; return j ? `${c < 0 ? '-' : '+'} ${v}` : `${c < 0 ? '-' : ''}${v}`; }).join(' ') || '0';
const a = rnd(2, 9), b = cherche(() => rnd(2, 9), (x) => x !== a), c = rnd(3, 9), d = cherche(() => rnd(2, 6), (x) => x !== c), e = rnd(2, 7), g = rnd(2, 9), v = () => pick([true, false]);
const val = (t, l, m, x, v0) => ({ t: `$${t}$`, v: v0, p: v0 ? '' : `Pour $x = ${x}$, le membre de gauche vaut $${nb(l)}$ et celui de droite vaut $${nb(m)}$.` });
const f = [
() => { const u = v(); return { ...val(`(x + ${a})^2 = ${u ? nul([[1, 'x^2'], [2 * a, 'x'], [a * a, '']]) : `x^2 + ${a * a}`}`, (1 + a) ** 2, 1 + a * a, 1, u), q: `En développant, on obtient bien $x^2 + 2 \\times ${a} \\times x + ${a}^2$.` }; },
() => { const u = v(); return { ...val(`${c}(x + ${d}) = ${c}x + ${u ? c * d : d}`, c * d, d, 0, u), q: `On distribue $${c}$ sur les deux termes : $${c} \\times x + ${c} \\times ${d}$.` }; },
() => { const u = v(); return { ...val(`(x - ${b})(x + ${b}) = x^2 ${u ? '-' : '+'} ${b * b}`, -b * b, b * b, 0, u), q: `En développant, $${b}x$ et $-${b}x$ se compensent : il reste $x^2 - ${b * b}$.` }; },
() => { const u = v(); return { ...val(`(x + ${e}) - (x - ${g}) = ${u ? e + g : e - g}`, e + g, e - g, 0, u), q: `On retire la parenthèse : $x + ${e} - x + ${g} = ${e + g}$.` }; },
() => val(`${c}x + ${d} = ${c * 3 + d}`, d, c * 3 + d, 0, false),
() => val(`x^2 = ${a}x`, 1, a, 1, false)];
const L0 = cherche(() => tire(f, 4).map((h) => h()), (l) => { const n = l.filter((x) => x.v).length; return n > 0 && n < 4; });
return multi({
titre: 'Vraie pour toutes les valeurs, ou pas', competence: 'Reconnaître une identité',
sujet: 'Une **identité** est une égalité vraie pour toutes les valeurs de $x$.', question: 'Quelles égalités sont des identités ?',
propositions: L0.map((x) => ({ t: x.t, v: x.v, p: x.v ? x.q : `${x.p} L'égalité n'est donc pas toujours vraie.` })),
indice: 'Développe et réduis chaque membre, ou essaie une valeur de $x$.', indice2: 'Une seule valeur de $x$ qui rend l\'égalité fausse suffit pour dire que ce n\'est pas une identité.'
});
}
function symboles() {
const n = rnd(3, 5), A = cherche(() => tire([...Array(16)].map((_, i) => i + 1), n), (l) => Math.max(...l) - Math.min(...l) > 4), H = [...Array(16)].map((_, i) => i + 1).filter((x) => !A.includes(x)), v = () => pick([true, false]);
const [x, y, z] = tire(A, 3), [h, l, u] = tire(H, 3), nom = pick(['A', 'B', 'M', 'S']);
const f = [
() => { const t = v(); return t ? { t: `$${x} \\in ${nom}$`, v: true, p: `$${x}$ est bien dans la liste.` } : { t: `$${h} \\in ${nom}$`, v: false, p: `$${h}$ n'est pas dans la liste.` }; },
() => { const t = v(); return { t: `$${t ? u : z} \\notin ${nom}$`, v: t, p: t ? `$${u}$ n'est pas dans la liste.` : `$${z}$ est dans la liste, donc $${z} \\in ${nom}$.` }; },
() => { const t = v(); return { t: `$${ens(t ? [x, y] : [y, l])} \\subset ${nom}$`, v: t, p: t ? `$${x}$ et $${y}$ sont tous les deux dans $${nom}$.` : `$${l}$ n'est pas dans $${nom}$ : l'ensemble n'est pas inclus dans $${nom}$.` }; },
() => { const t = v(); return { t: t ? `$${ens([z])} \\subset ${nom}$` : `$${ens([z])} \\in ${nom}$`, v: t, p: t ? `L'ensemble formé du seul nombre $${z}$ est inclus dans $${nom}$.` : `$${ens([z])}$ est un ensemble, pas un nombre de la liste : on écrirait $\\subset$.` }; },
() => ({ t: `$${y} \\subset ${nom}$`, v: false, p: `$${y}$ est un élément, pas un ensemble : on écrirait $\\in$.` }),
() => { const t = v(), k = t ? n : pick([n - 1, n + 1, Math.max(...A)].filter((w) => w !== n)); return { t: `$\\text{Card}(${nom}) = ${k}$`, v: t, p: t ? `L'ensemble a bien $${n}$ éléments.` : `L'ensemble a $${n}$ éléments. Le cardinal compte les éléments, il ne les lit pas.` }; }];
return multi({
titre: 'Appartenance ou inclusion', competence: 'Utiliser les symboles d\'appartenance et d\'inclusion',
sujet: `On considère l'ensemble $${nom} = ${ens(A)}$.`, question: 'Quelles écritures sont justes ?',
propositions: cherche(() => tire(f, 4).map((g) => g()), (r) => { const k = r.filter((w) => w.v).length; return k > 0 && k < 4; }),
indice: 'Devant $\\in$ ou $\\notin$, on écrit un élément. Devant $\\subset$, on écrit un ensemble.', indice2: 'Les accolades font un ensemble, même s\'il n\'a qu\'un seul élément.'
});
}
const COUPLES = [
{ p: 'Une boutique vend un modèle de T-shirt. Chaque article est un couple (taille ; couleur).', x: 'tailles', y: 'couleurs', t: 'articles différents', a: [4, 8], b: [5, 14] },
{ p: 'Dans une salle de spectacle, une place est un couple (rangée ; siège). Toutes les rangées ont le même nombre de sièges.', x: 'rangées', y: 'sièges par rangée', t: 'places', a: [9, 22], b: [12, 26] },
{ p: 'Un tournoi oppose deux clubs. Chaque joueur du premier rencontre une fois chaque joueur du second : un match est un couple (joueur du premier ; joueur du second).', x: 'joueurs dans le premier club', y: 'joueurs dans le second', t: 'matchs', a: [4, 9], b: [5, 12] },
{ p: 'Un café propose des boissons. Une commande est un couple (boisson ; taille du verre).', x: 'boissons', y: 'tailles de verre', t: 'commandes différentes', a: [7, 15], b: [3, 5] },
{ p: 'Un casier est repéré par un couple (lettre ; numéro). Toutes les lettres ont les mêmes numéros.', x: 'lettres', y: 'numéros par lettre', t: 'casiers', a: [5, 12], b: [15, 40] }];
function couples() {
const c = pick(COUPLES), sens = pick([0, 0, 1, 2]), [a, b] = cherche(() => [rnd(...c.a), rnd(...c.b)], ([x, y]) => x !== y && y !== 2 * x && x !== 2 * y), t = a * b, de = (s) => (/^[aeiouéè]/.test(s) ? `d'${s}` : `de ${s}`);
const [u, v, U] = sens === 1 ? [b, a, c.x] : [a, b, c.y], V = sens === 1 ? c.y : c.x;
if (!sens) return exo({
title: 'Compter des couples', skill: 'Utiliser le cardinal d\'un produit cartésien',
statement: `${c.p} Il y a $${a}$ ${c.x} et $${b}$ ${c.y}. Combien ${de(c.t)} y a-t-il ?`, answer: String(t),
hint1: 'Fixe la première composante du couple : combien de couples commencent par elle ?', hint2: `Pour chacun des $${a}$ premiers choix, il y a $${b}$ seconds choix.`,
solution: `Pour chacun des $${a}$ premiers choix, il y a $${b}$ seconds choix possibles : $${a} \\times ${b} = ${nb(t)}$.\n\nIl y a $${nb(t)}$ ${c.t}.`,
fautes: [{ a: String(a + b), m: 'Tu as additionné. Chaque premier choix se combine avec **tous** les seconds choix : essaie avec $2$ et $3$, en écrivant tous les couples.' }, { a: [String(a * a), String(b * b)], m: 'Tu as multiplié un nombre par lui-même. Les deux composantes du couple ne viennent pas du même ensemble.' }, { a: String(2 * t), m: 'Tu as compté chaque couple deux fois. La première composante vient toujours du premier ensemble.' }]
});
return exo({
title: 'Compter des couples', skill: 'Utiliser le cardinal d\'un produit cartésien',
statement: `${c.p} On compte $${u}$ ${V} et $${nb(t)}$ ${c.t} en tout. Combien y a-t-il ${de(U)} ?`, answer: String(v),
hint1: 'Quelle opération relie le nombre de couples aux deux nombres de choix ?', hint2: `On cherche le nombre qui, multiplié par $${u}$, donne $${nb(t)}$.`,
solution: `Le nombre de couples est le produit des deux nombres de choix.\n\n$${nb(t)} \\div ${u} = ${v}$ : il y a $${v}$ ${U}.`,
fautes: [{ a: String(t * u), m: `Tu as multiplié. Or $${nb(t)}$ est déjà le nombre total de couples.` }, { a: [String(t - u), String(t + u)], m: 'Les nombres de choix se multiplient pour former les couples : ni addition, ni soustraction.' }]
});
}
const FICHIERS = [
{ q: 'Voici le stock d\'un magasin.', l: 'produit', n: ['lampe', 'chaise', 'tapis', 'vase', 'miroir', 'cadre', 'panier', 'horloge'], x: 'prix', ux: ' €', y: 'stock', uy: '', dx: [8, 60], dy: [0, 30], g: 'produits', de: 'de ' },
{ q: 'Voici les relevés d\'une station météo.', l: 'jour', n: ['1er mai', '2 mai', '3 mai', '4 mai', '5 mai', '6 mai', '7 mai', '8 mai'], x: 'température', ux: ' °C', y: 'pluie', uy: ' mm', dx: [9, 26], dy: [0, 22], g: 'jours', de: 'de ' },
{ q: 'Voici les résultats de candidats à un test.', l: 'candidat', n: ['n° 11', 'n° 12', 'n° 13', 'n° 14', 'n° 15', 'n° 16', 'n° 17', 'n° 18'], x: 'écrit', ux: '', y: 'oral', uy: '', dx: [5, 19], dy: [6, 18], g: 'candidats', de: 'de ' }];
const COMPARE = { '<': (a, b) => a < b, '>': (a, b) => a > b, '\\leqslant': (a, b) => a <= b, '\\geqslant': (a, b) => a >= b };
const OPP = { '<': '\\geqslant', '>': '\\leqslant', '\\leqslant': '>', '\\geqslant': '<' };
function filtre() {
const f = pick(FICHIERS), k = rnd(0, 3), cible = pick([[1, 2, 3, 4], [5, 6, 7], [1, 2, 3, 4], [1, 2, 3]][k]), forme = (s, t) => [s && t, s || t, s && !t, !(s || t)][k];
const d = cherche(() => {
const X = [...Array(8)].map(() => rnd(...f.dx)), Y = [...Array(8)].map(() => rnd(...f.dy)), sx = pick(X), sy = pick(Y), ox = pick(Object.keys(COMPARE)), oy = pick(Object.keys(COMPARE));
const P = X.map((v) => COMPARE[ox](v, sx)), Q = Y.map((v) => COMPARE[oy](v, sy)), n = (h) => P.filter((p, i) => h(p, Q[i])).length;
return { X, Y, sx, sy, ox, oy, P, Q, r: n(forme), et: n((s, t) => s && t), ou: n((s, t) => s || t), an: n((s, t) => s && !t), nn: n((s, t) => !s && !t), np: n((s) => s), nq: n((s, t) => t), xor: n((s, t) => s !== t), nou: n((s, t) => !s || !t) };
}, (e) => e.r === cible && e.sy > 0 && e.et > 0 && e.an > 0 && e.nn > 0 && new Set([e.et, e.ou, e.an, e.nn]).size === 4 && e.np !== e.r && e.nq !== e.r && e.xor !== e.r && (k !== 3 || e.nou !== e.r));
const a = `(${f.x} $${d.ox} ${d.sx}$)`, b = `(${f.y} $${d.oy} ${d.sy}$)`, cond = [`${a} **ET** ${b}`, `${a} **OU** ${b}`, `${a} **ET NON** ${b}`, `**NON** (${a} **OU** ${b})`][k];
const E = [[d.et, 'C\'est le résultat avec « ET » : les deux conditions vraies.'], [d.ou, 'C\'est le nombre de lignes où au moins une des deux conditions est vraie.'], [d.xor, 'Tu as compté les lignes où une seule des deux conditions est vraie.'], [d.an, 'Tu as compté les lignes où la première condition est vraie et la seconde fausse.'], [d.nn, 'Tu as compté les lignes où les deux conditions sont fausses.'], [d.np, 'Tu as compté les lignes qui vérifient la première condition, sans regarder la seconde.'], [d.nq, 'Tu as compté les lignes qui vérifient la seconde condition, sans regarder la première.']];
const oui = f.n.filter((x, i) => forme(d.P[i], d.Q[i]));
return exo({
title: 'Filtrer un tableau avec ET, OU, NON', skill: 'Traduire une condition composée',
statement: `${f.q}${tableau([[f.l, f.x + (f.ux && ` (${f.ux.trim()})`), f.y + (f.uy && ` (${f.uy.trim()})`)], ...f.n.map((x, i) => [x, `$${d.X[i]}$`, `$${d.Y[i]}$`])])}On garde seulement les lignes qui vérifient :\n\n${cond}\n\nCombien de lignes reste-t-il ?`, answer: String(d.r),
hint1: 'Traite une ligne à la fois : écris « vrai » ou « faux » pour chacune des deux conditions.', hint2: ['ET : les deux conditions doivent être vraies.', 'OU : une condition vraie suffit, et les deux peuvent l\'être.', 'NON change la seconde condition en son contraire.', 'Cherche d\'abord les lignes qui vérifient la parenthèse, puis garde les autres.'][k],
solution: `${[`Il faut que les deux conditions soient vraies.`, `Il faut qu'au moins une des deux conditions soit vraie.`, `Il faut que la première soit vraie et que la seconde soit fausse, c'est-à-dire ${f.y} $${OPP[d.oy]} ${d.sy}$.`, `La parenthèse doit être fausse : les deux conditions sont fausses, donc ${f.x} $${OPP[d.ox]} ${d.sx}$ et ${f.y} $${OPP[d.oy]} ${d.sy}$.`][k]}\n\nLes lignes gardées sont : ${liste(oui)}. Il reste $${d.r}$ ${d.r > 1 ? 'lignes' : 'ligne'}.`,
fautes: E.filter(([v], i) => v !== d.r && !E.slice(0, i).some(([w]) => w === v)).map(([v, m]) => ({ a: String(v), m: `${m} Relis la condition, mot par mot.` }))
});
}
const ALERTES = [
{ p: (c) => `Dans une serre, une alarme sonne quand ${c}. On note $T$ la température (en °C) et $H$ l'humidité (en %).`, q: 'Dans quel cas l\'alarme ne sonne-t-elle **pas** ?', x: 'T', y: 'H', a: [18, 38], b: [35, 85], libre: 1 },
{ p: (c) => `Un site accorde une remise quand ${c}. On note $m$ le montant de la commande (en €) et $n$ le nombre d'articles.`, q: 'Dans quel cas n\'a-t-on **pas** la remise ?', x: 'm', y: 'n', a: [30, 90], b: [3, 12] },
{ p: (c) => `Une machine s'arrête quand ${c}. On note $V$ sa vitesse (en tours par minute) et $P$ sa pression (en bars).`, q: 'Dans quel cas la machine ne s\'arrête-t-elle **pas** ?', x: 'V', y: 'P', a: [200, 900], b: [4, 12], k: 10 },
{ p: (c) => `Un jeu s'arrête quand ${c}. On note $s$ le score du joueur et $t$ le temps de jeu (en minutes).`, q: 'Dans quel cas le jeu ne s\'arrête-t-il **pas** ?', x: 's', y: 't', a: [100, 500], b: [5, 30], k: 10 }];
function contraireDouble() {
const c = pick(ALERTES), et = pick([true, false]), k = c.k || 1, a = Math.round(rnd(...c.a) / k) * k, b = rnd(...c.b), H = c.libre ? Object.keys(OPP) : ['>', '\\geqslant'], [u, v] = [pick(H), pick(H)];
const S = { '<': '\\leqslant', '>': '\\geqslant', '\\leqslant': '<', '\\geqslant': '>' }, w = (p, m, q) => `$${c.x} ${p} ${a}$ ${m} $${c.y} ${q} ${b}$`, [m, n] = et ? ['et', 'ou'] : ['ou', 'et'];
return qcm({
title: 'Le contraire d\'une condition double', skill: 'Écrire la négation de « et », de « ou »',
statement: `${c.p(w(u, m, v))} ${c.q}`, bon: w(OPP[u], n, OPP[v]),
faux: [[w(OPP[u], m, OPP[v]), `Essaie un cas où une seule des deux conditions de l'énoncé est vraie. ${et ? 'Que se passe-t-il alors ? Ta réponse compte-t-elle ce cas ?' : 'Ta réponse et l\'énoncé sont alors vrais en même temps.'}`], ...melange([[w(S[OPP[u]], n, S[OPP[v]]), `Regarde $${c.x}$ seul, avec $${c.x} = ${a}$ : ton inégalité et celle de l'énoncé sont ${/slant/.test(u) ? 'vraies' : 'fausses'} en même temps.`], [w(OPP[u], n, v), 'Tu n\'as pris le contraire que d\'une seule des deux conditions.'], [w(u, n, v), 'Tu as changé le mot de liaison, mais pas les deux inégalités.']])].slice(0, 3),
hint1: 'Une phrase et son contraire ne sont jamais vraies ensemble, ni fausses ensemble.', hint2: et ? 'Il suffit qu\'une des deux conditions soit fausse pour que « … et … » soit fausse.' : 'Pour que « … ou … » soit fausse, combien de conditions doivent être fausses ?',
solution: `Le contraire de « $${c.x} ${u} ${a}$ » est « $${c.x} ${OPP[u]} ${a}$ », et le contraire de « $${c.y} ${v} ${b}$ » est « $${c.y} ${OPP[v]} ${b}$ ».\n\n${et ? 'La phrase avec « et » est fausse dès qu\'une des deux conditions est fausse : son contraire s\'écrit avec « ou ».' : 'La phrase avec « ou » est fausse seulement si les deux conditions sont fausses : son contraire s\'écrit avec « et ».'}\n\nLa réponse est : ${w(OPP[u], n, OPP[v])}.`
});
}
function entiers() {
const k = rnd(0, 3), dans = (n, [a, b, x, y]) => (x ? n >= a : n > a) && (y ? n <= b : n < b), Z = [...Array(41)].map((_, i) => i - 20);
const nbr = (h, I, J) => Z.filter((n) => h(dans(n, I), dans(n, J))), H = [(p, q) => p && !q, (p, q) => !p && q, (p, q) => p && q, (p, q) => p || q];
const [I, J] = cherche(() => { const [a, c, b, d] = tire([...Array(19)].map((_, i) => i - 9), 4).sort((x, y) => x - y), g = () => pick([0, 1]), l = [[a, b, g(), g()], [c, d, g(), g()]]; return pick([0, 1]) ? l : l.reverse(); }, ([i, j]) => {
const n = H.map((h) => nbr(h, i, j).length), f = nbr(H[k], [i[0], i[1], 1, 1], [j[0], j[1], 1, 1]).length;
return Math.min(...n) > 1 && new Set(n).size === 4 && f !== n[k] && Math.abs(i[0] - j[0]) > 1 && Math.abs(i[1] - j[1]) > 1 && Math.min(Math.abs(i[1] - j[0]), Math.abs(j[1] - i[0])) > 1;
});
const A = nbr(H[k], I, J), r = A.length, N = H.map((h) => nbr(h, I, J).length), nom = ['I \\cap \\overline{J}', '\\overline{I} \\cap J', 'I \\cap J', 'I \\cup J'][k], tI = nbr((p) => p, I, J).length, tJ = nbr((p, q) => q, I, J).length;
const m = Math.min(I[0], J[0]) - 1, M = Math.max(I[1], J[1]) + 1, X = (v) => 12 + 236 * (v - m) / (M - m), nt = [...new Set([I[0], I[1], J[0], J[1]])];
const dessin = fig(`Droite graduée. I va de ${I[0]} (rond ${I[2] ? 'plein' : 'vide'}) à ${I[1]} (rond ${I[3] ? 'plein' : 'vide'}). J va de ${J[0]} (rond ${J[2] ? 'plein' : 'vide'}) à ${J[1]} (rond ${J[3] ? 'plein' : 'vide'}).`.replace(/-(?=\d)/g, '−'),
segment(X, ...I, 14, C.bleu) + T(X(I[1]) + 14, 19, 'I', { a: 'start', t: 14, g: 700, c: C.bleu }) + segment(X, ...J, 40, C.orange) + T(X(J[1]) + 14, 45, 'J', { a: 'start', t: 14, g: 700, c: C.orange })
+ L(X(m) - 6, 64, X(M) + 6, 64) + [...Array(M - m + 1)].map((_, i) => L(X(m + i), 59, X(m + i), 69)).join('') + nt.map((v) => T(X(v), 86, txt(v), { t: 13 })).join(''));
const E = [[nbr(H[k], [I[0], I[1], 1, 1], [J[0], J[1], 1, 1]).length, 'Regarde de nouveau les crochets : une borne exclue n\'appartient pas à l\'intervalle.'], [N[0], 'Tu as compté les entiers qui sont dans $I$, mais pas dans $J$.'], [N[1], 'Tu as compté les entiers qui sont dans $J$, mais pas dans $I$.'], [N[2], 'Tu as compté les entiers communs aux deux intervalles.'], [N[3], 'Tu as compté les entiers qui sont dans au moins un des deux intervalles.'], [tI, 'Tu as compté tous les entiers de $I$, sans tenir compte de $J$.'], [tJ, 'Tu as compté tous les entiers de $J$, sans tenir compte de $I$.']];
return exo({
title: 'Compter les entiers d\'un ensemble', skill: 'Combiner deux intervalles',
statement: `On considère les intervalles $I = ${crochets(...I)}$ et $J = ${crochets(...J)}$. Combien de nombres **entiers** l'ensemble $${nom}$ contient-il ?`, answer: String(r),
hint1: 'Traduis d\'abord les symboles par des mots : « et », « ou », « pas dans ».', hint2: ['On cherche les entiers qui sont dans $I$, mais pas dans $J$.', 'On cherche les entiers qui sont dans $J$, mais pas dans $I$.', 'On cherche les entiers qui sont à la fois dans $I$ et dans $J$.', 'On cherche les entiers qui sont dans au moins un des deux intervalles.'][k],
solution: `On place les deux intervalles l'un sous l'autre.${dessin}${['On garde ce qui est dans $I$, mais pas dans $J$', 'On garde ce qui est dans $J$, mais pas dans $I$', 'On garde ce qui est dans les deux intervalles', 'On garde ce qui est dans au moins un des deux intervalles'][k]} : ${r > 6 ? `les entiers de $${A[0]}$ à $${A[r - 1]}$` : `$${A.join('$, $')}$`}. Il y en a $${r}$.`,
fautes: E.filter(([v], i) => v !== r && !E.slice(0, i).some(([w]) => w === v)).map(([v, t]) => ({ a: String(v), m: i0(t) }))
});
}
const i0 = (t) => `${t} Dessine les deux intervalles, puis relis la question.`;
const REGLES = [
{ q: 'Un contrôleur vérifie cette règle.', r: 'Si une personne voyage au tarif réduit, alors elle a une carte d\'abonné.', c: 'Il ne connaît qu\'une information sur chaque voyageur.', d: 'Quels voyageurs doit-il absolument contrôler ?', P: 'un voyageur au tarif réduit', nP: 'un voyageur au plein tarif', Q: 'un voyageur qui a une carte d\'abonné', nQ: 'un voyageur qui n\'a pas de carte d\'abonné' },
{ q: 'Dans un entrepôt, on vérifie cette règle.', r: 'Si un colis contient du verre, alors il porte une étiquette rouge.', c: 'On ne connaît qu\'une information sur chaque colis.', d: 'Quels colis faut-il absolument vérifier ?', P: 'un colis qui contient du verre', nP: 'un colis qui ne contient pas de verre', Q: 'un colis à étiquette rouge', nQ: 'un colis sans étiquette rouge' },
{ q: 'Dans un atelier, on vérifie cette règle.', r: 'Si une personne utilise la scie, alors elle porte des lunettes de protection.', c: 'On ne connaît qu\'une information sur chaque personne.', d: 'Quelles personnes faut-il absolument aller voir ?', P: 'une personne qui utilise la scie', nP: 'une personne qui range les outils, sans scie', Q: 'une personne qui porte des lunettes de protection', nQ: 'une personne sans lunettes de protection' }];
function cartes() {
if (rnd(0, 3) === 0) {
const c = pick(REGLES), W = 'Quand la première partie de la règle est fausse, la règle ne demande rien.';
return multi({
titre: 'Que faut-il vérifier ?', competence: 'Contrôler une implication', sujet: `${c.q}\n\n« ${c.r} »\n\n${c.c}`, question: c.d,
propositions: [{ t: c.P, v: true, p: 'La règle s\'applique : il faut voir si la seconde partie est vraie.' }, { t: c.nP, v: false, p: W }, { t: c.Q, v: false, p: 'La règle est respectée dans tous les cas : elle ne dit pas que la réciproque est vraie.' }, { t: c.nQ, v: true, p: 'La seconde partie est fausse : la première ne doit pas être vraie. Il faut le vérifier.' }],
indice: 'Quelle situation, et une seule, viole la règle ?', indice2: 'Pour chaque cas, imagine l\'information cachée : pourrait-elle montrer que la règle est violée ?'
});
}
const lettre = { voyelle: ['A', 'E', 'I', 'O', 'U'], consonne: ['B', 'D', 'F', 'K', 'M', 'R', 'T'] }, nombre = { pair: [2, 4, 6, 8, 12, 14], impair: [3, 5, 7, 9, 11, 13] }, sens = pick([0, 1]), l = pick(['voyelle', 'consonne']), n = pick(['pair', 'impair']), nl = l === 'voyelle' ? 'consonne' : 'voyelle', nn = n === 'pair' ? 'impair' : 'pair';
const dL = `une ${l}`, dN = `un nombre ${n}`, [P, Q] = sens ? [dN, dL] : [dL, dN], k = cherche(() => [rnd(0, 2), rnd(0, 2), rnd(0, 2), rnd(0, 2)], (x) => x.reduce((a, b) => a + b) === 5 && x[0] + x[3] > 0 && x[1] + x[2] > 0 && x[0] + x[1] > 0 && x[2] + x[3] > 0);
const src = sens ? [nombre[n], nombre[nn], lettre[l], lettre[nl]] : [lettre[l], lettre[nl], nombre[n], nombre[nn]];
const p = [`Elle porte ${P} : il faut voir si l'autre face porte ${Q}.`, `Elle ne porte pas ${P} : la règle ne demande rien.`, `Elle porte ${Q} : quelle que soit l'autre face, la règle est respectée.`, `Elle ne porte pas ${Q} : si l'autre face porte ${P}, la règle est violée. Il faut le vérifier.`];
const cs = k.flatMap((m, i) => tire(src[i], m).map((x) => ({ t: `la carte « $${sens === (i < 2 ? 1 : 0) ? x : `\\text{${x}}`}$ »`, v: i === 0 || i === 3, p: p[i] })));
return multi({
titre: 'Que faut-il vérifier ?', competence: 'Contrôler une implication',
sujet: `Des cartes ont une lettre sur une face et un nombre entier sur l'autre. On ne voit qu'une face de chacune. On veut savoir si cette règle est respectée :\n\n« Si une carte porte ${P}, alors elle porte ${Q} sur l'autre face. »`, question: 'Quelles cartes faut-il absolument retourner ?', propositions: cs,
indice: 'Quelle sorte de carte, et une seule, viole la règle ?', indice2: 'Pour chaque carte, imagine l\'autre face : pourrait-elle montrer que la règle est violée ?'
});
}
const ENIGMES = ['Une personne, et une seule, a gagné le gros lot de la tombola', 'Une personne, et une seule, a oublié d\'éteindre la lumière', 'Une personne, et une seule, a la clé du local', 'Une personne, et une seule, a caché le ballon', 'Une personne, et une seule, a apporté le gâteau'];
function uneVraie() {
const noms = prenoms(4).map((p) => p.nom), vraie = pick([true, false]);
const S = [
(i) => { const j = pick([0, 1, 2, 3].filter((x) => x !== i)); return [`C'est ${noms[j]}.`, (c) => c === j, `est${j}`]; }, (i) => { const j = pick([0, 1, 2, 3].filter((x) => x !== i)); return [`Ce n'est pas ${noms[j]}.`, (c) => c !== j, `non${j}`]; },
(i) => ['Ce n\'est pas moi.', (c) => c !== i, `non${i}`], (i) => { const [j, k] = tire([0, 1, 2, 3].filter((x) => x !== i), 2); return [`C'est ${noms[j]} ou ${noms[k]}.`, (c) => c === j || c === k, `ou${Math.min(j, k)}${Math.max(j, k)}`]; }];
const cible = (l, c) => l.filter((x) => x[1](c) === vraie).length;
const { l, c } = cherche(() => { const m = [0, 1, 2].map((i) => pick(S)(i)), ok = [0, 1, 2, 3].filter((x) => cible(m, x) === 1); return { l: m, c: ok.length === 1 ? ok[0] : -1 }; }, (x) => x.c >= 0 && new Set(x.l.map((m) => m[2])).size === 3 && new Set(x.l.map((m) => m[2].replace(/\d/g, ''))).size > 1);
const adj = vraie ? 'vraie' : 'fausse';
return qcm({
title: 'Enquête : de qui s\'agit-il ?', skill: 'Raisonner en étudiant tous les cas',
statement: `${pick(ENIGMES)} : c'est ${liste(noms, 'ou')}. Trois de ces quatre personnes parlent.\n\n${l.map((x, i) => `- **${noms[i]}** : « ${x[0]} »`).join('\n')}\n\nOn sait qu'**exactement une** de ces trois phrases est **${adj}**. De qui s'agit-il ?`,
bon: noms[c], faux: melange([0, 1, 2, 3].filter((x) => x !== c)).map((x) => { const n = cible(l, x); return [noms[x], `Si c'était ${noms[x]}, il y aurait ${n ? `$${n}$ phrases ${adj}s` : `$0$ phrase ${adj}`}. Recompte dans ce cas, phrase par phrase.`]; }),
hint1: 'Suppose que c\'est la première personne : quelles phrases seraient vraies ? Recommence avec les autres.', hint2: `Fais un tableau : une ligne par personne possible, une colonne par phrase. Cherche la ligne avec une seule phrase ${adj}.`,
solution: `On étudie les quatre cas possibles (V : phrase vraie, F : phrase fausse).${tableau([['si c\'est…', ...noms.slice(0, 3)], ...noms.map((x, i) => [x, ...l.map((m) => (m[1](i) ? 'V' : 'F'))])])}Une seule ligne contient exactement une phrase ${adj} : c'est ${noms[c]}.`
});
}
const TROIS = [
{ q: 'Une colonie de vacances propose trois activités', t: 'jeunes', de: 'de jeunes', v: 'font', n: ['Voile', 'Escalade', 'Tir à l\'arc'], a: ['de la voile', 'de l\'escalade', 'du tir à l\'arc'], u: 'activité' },
{ q: 'Un festival programme trois concerts', t: 'spectateurs', de: 'de spectateurs', v: 'ont vu', n: ['Rock', 'Jazz', 'Rap'], a: ['le concert de rock', 'le concert de jazz', 'le concert de rap'], u: 'concert' },
{ q: 'Une salle de sport propose trois cours', t: 'inscrits', de: 'd\'inscrits', v: 'suivent', n: ['Yoga', 'Boxe', 'Danse'], a: ['le yoga', 'la boxe', 'la danse'], u: 'cours' }];
function troisActivites() {
const c = pick(TROIS), k = rnd(0, 3), z = cherche(() => ({ g: rnd(2, 7), p: [rnd(2, 9), rnd(2, 9), rnd(2, 9)], s: [rnd(4, 18), rnd(4, 18), rnd(4, 18)], o: rnd(3, 16) }), ({ g, p: [ab, ac, bc], s: [x, y, w], o }) => {
const n = g + ab + ac + bc + x + y + w + o, T3 = [x + ab + ac + g, y + ab + bc + g, w + ac + bc + g], R4 = [o, x + y + w, ab + ac + bc, x], sum = T3[0] + T3[1] + T3[2];
return new Set([...R4, ...T3, ab + g, ac + g, bc + g, g, n - o, Math.abs(n - sum), ab + ac + bc + 3 * g, T3[0] - ab - ac - 2 * g]).size === 15 && x !== y && n !== sum;
});
const { g, p: [ab, ac, bc], s: [x, y, w], o } = z, n = g + ab + ac + bc + x + y + w + o, A = x + ab + ac + g, B = y + ab + bc + g, D = w + ac + bc + g, fem = c.u === 'activité', V = [o, x + y + w, ab + ac + bc, x];
const Q = [`${c.v === 'ont vu' ? 'n\'ont vu' : c.v === 'font' ? 'ne font' : 'ne suivent'} ${fem ? 'aucune des trois activités' : `aucun des trois ${c.u === 'cours' ? 'cours' : 'concerts'}`}`, `${c.v} ${fem ? 'une seule activité' : `un seul ${c.u}`}`, `${c.v} exactement deux ${c.u === 'cours' ? 'cours' : `${c.u}s`}`, `${c.v} ${c.a[0]}, et ${fem ? 'aucune autre activité' : `aucun autre ${c.u}`}`][k];
const dessin = fig(`Diagramme de Venn à trois disques. ${c.n[0]} seulement : ${x}. ${c.n[1]} seulement : ${y}. ${c.n[2]} seulement : ${w}. ${c.n[0]} et ${c.n[1]} seulement : ${ab}. ${c.n[0]} et ${c.n[2]} seulement : ${ac}. ${c.n[1]} et ${c.n[2]} seulement : ${bc}. Les trois : ${g}. Aucun : ${o}.`,
rect(0, 0, 270, 214, { w: 1.6 }) + [[104, 86, C.bleu], [166, 86, C.orange], [135, 138, C.vert]].map(([X, Y, m]) => cercle(X, Y, 54, { fond: m, f: 0.13, c: m, w: 2 })).join('')
+ T(72, 22, c.n[0], { t: 13, g: 700, c: C.bleu }) + T(204, 22, c.n[1], { t: 13, g: 700, c: C.orange }) + T(135, 208, c.n[2], { t: 13, g: 700, c: C.vert })
+ [[76, 82, x], [194, 82, y], [135, 172, w], [135, 66, ab], [98, 124, ac], [172, 124, bc], [135, 108, g], [248, 200, o]].map(([X, Y, m]) => T(X, Y, m, { t: 14, g: 700 })).join(''));
const E = [[Math.abs(n - A - B - D), 'Tu as combiné les trois premiers effectifs et le total. Certains y sont comptés deux ou trois fois : remplis un diagramme en partant du centre.'], [n - o, `C'est le nombre de ceux qui ont au moins ${fem ? 'une activité' : `un ${c.u}`}.`], [ab + ac + bc + 3 * g, 'Dans chacun de ces trois effectifs, ceux qui sont dans les trois cas sont comptés aussi.'], [A, 'Cet effectif comprend aussi ceux qui sont dans deux ou trois cas.'], [A - ab - ac - 2 * g, 'Tu as retiré deux fois ceux qui sont dans les trois cas. Remplis d\'abord le centre du diagramme.'], [g, 'C\'est le centre du diagramme, seulement.'], [o, 'C\'est ce qui est hors des trois disques.'], [x + y + w, 'Tu as compté ceux qui sont dans un seul disque.'], [ab + ac + bc, 'Tu as compté ceux qui sont dans exactement deux disques.']];
return exo({
title: 'Trois disques à remplir', skill: 'Dénombrer avec trois ensembles',
statement: `${c.q} à $${n}$ ${c.t}.\n\n- $${A}$ ${c.v} ${c.a[0]}, $${B}$ ${c.a[1]} et $${D}$ ${c.a[2]}.\n- $${ab + g}$ ${c.v} ${c.a[0]} et ${c.a[1]}, $${ac + g}$ ${c.a[0]} et ${c.a[2]}, $${bc + g}$ ${c.a[1]} et ${c.a[2]}.\n- Parmi eux, $${g}$ ${c.v} les trois : ils sont comptés dans tous les nombres précédents.\n\nCombien ${c.de} ${Q} ?`, answer: String(V[k]),
hint1: 'Dessine trois disques qui se coupent, et remplis-les en partant du centre.', hint2: `Au centre, il y a $${g}$. Dans la zone « ${c.n[0]} et ${c.n[1]} seulement », il y a $${ab + g} - ${g} = ${ab}$.`,
solution: `On remplit le diagramme en partant du centre : les trois ($${g}$), puis les zones « deux seulement », puis « un seul ».${dessin}${['Par exemple', 'Par exemple', 'Par exemple', 'Ainsi'][k]}, pour « ${c.n[0]} » seulement : $${A} - ${ab} - ${ac} - ${g} = ${x}$.\n\n${[`Au total, $${n - o}$ sont dans au moins un disque : il en reste $${n} - ${n - o} = ${o}$.`, `On additionne les trois zones extérieures : $${x} + ${y} + ${w} = ${x + y + w}$.`, `On additionne les trois zones communes à deux disques seulement : $${ab} + ${ac} + ${bc} = ${ab + ac + bc}$.`, `Il y en a donc $${x}$.`][k]}`,
fautes: E.filter(([v], i) => v !== V[k] && !E.slice(0, i).some(([u]) => u === v)).map(([v, m]) => ({ a: String(v), m }))
});
}
const GROUPES = [
{ q: 'Dans une classe de', t: 'élèves', de: 'd\'élèves', x: 'ont un ordinateur', y: 'ont une tablette', les2: 'ont les deux appareils', z: 'n\'ont aucun des deux', N: [24, 35] },
{ q: 'Dans un immeuble de', t: 'foyers', de: 'de foyers', x: 'trient le verre', y: 'trient le carton', les2: 'trient les deux', z: 'ne trient ni l\'un ni l\'autre', N: [40, 80] },
{ q: 'Dans un groupe de', t: 'touristes', de: 'de touristes', x: 'ont visité le château', y: 'ont visité le musée', les2: 'ont visité les deux', z: 'n\'ont visité ni l\'un ni l\'autre', N: [30, 55] },
{ q: 'Dans une entreprise de', t: 'salariés', de: 'de salariés', x: 'ont suivi la formation aux premiers secours', y: 'ont suivi la formation incendie', les2: 'ont suivi les deux formations', z: 'n\'ont suivi aucune des deux', N: [50, 120] }];
function minimum() {
const c = pick(GROUPES), k = pick([0, 0, 1, 2]);
const [n, a, b] = cherche(() => { const N = rnd(...c.N); return [N, rnd(Math.round(0.45 * N), Math.round(0.9 * N)), rnd(Math.round(0.45 * N), Math.round(0.9 * N))]; }, ([N, x, y]) => x + y - N > 2 && Math.abs(x - y) > 2 && new Set([x + y - N, Math.min(x, y), N - Math.max(x, y), Math.abs(x - y), N - Math.min(x, y), Math.max(x, y), 2 * N - x - y]).size === 7);
const mi = Math.min(a, b), ma = Math.max(a, b), V = [a + b - n, mi, n - ma], r = V[k];
const E = [[a + b - n, `C'est le plus **petit** nombre possible dans les deux groupes à la fois. Relis la question.`], [mi, k === 2 ? 'C\'est l\'effectif du plus petit des deux groupes. On demande ceux qui ne sont dans aucun groupe.' : 'Ce nombre est possible si le plus petit groupe est tout entier dans l\'autre. Est-ce le cas extrême demandé ?'], [n - ma, k === 0 ? 'C\'est le nombre de ceux qui ne sont pas dans le plus grand groupe. Peut-on faire tenir les deux groupes sans éléments communs ?' : 'C\'est le nombre de ceux qui ne sont pas dans le plus grand groupe. Relis la question.'], [ma, 'C\'est l\'effectif du plus grand des deux groupes. Relis la question.'], [a + b, 'Cette somme dépasse l\'effectif total : certains y sont comptés deux fois.'], [Math.abs(a - b), 'Tu as soustrait les deux effectifs. Compare plutôt chacun d\'eux, ou leur somme, à l\'effectif total.'], [n - mi, 'C\'est le nombre de ceux qui ne sont pas dans le plus petit groupe. Relis la question.'], ['0', k === 0 ? 'Les deux groupes peuvent-ils ne pas se toucher du tout ? Compare leur somme à l\'effectif total.' : 'C\'est le plus petit nombre qu\'on puisse imaginer. L\'énoncé demande le plus **grand** possible.']];
return exo({
title: 'Le minimum ou le maximum possible', skill: 'Raisonner sur une intersection inconnue',
statement: `${c.q} $${n}$ ${c.t}, $${a}$ ${c.x} et $${b}$ ${c.y}. On ne sait rien d'autre.\n\nQuel est le plus **${k ? 'grand' : 'petit'}** nombre possible ${c.de} qui ${k === 2 ? c.z : c.les2} ?`, answer: String(r),
hint1: 'Représente l\'effectif total par une bande, puis place les deux groupes dessus. On peut les faire glisser.', hint2: ['Place les deux groupes le plus loin possible l\'un de l\'autre : l\'un au début de la bande, l\'autre à la fin.', 'Place les deux groupes l\'un sur l\'autre, le plus possible.', 'Pour laisser le plus de place vide, fais se superposer les deux groupes le plus possible.'][k],
solution: [`$${a} + ${b} = ${a + b}$, soit $${a + b - n}$ de plus que les $${n}$ ${c.t}. Au moins $${a + b - n}$ sont donc comptés deux fois.\n\nCe nombre est possible : il suffit que tout le monde soit dans au moins un des deux groupes. Le minimum est $${r}$.`, `Ceux qui sont dans les deux cas font partie du plus petit groupe : il y en a au plus $${mi}$.\n\nCe nombre est possible : il suffit que tout le plus petit groupe soit aussi dans l'autre. Le maximum est $${r}$.`, `Le plus grand groupe compte $${ma}$ ${c.t} : il en reste au plus $${n} - ${ma} = ${n - ma}$ en dehors.\n\nCe nombre est possible : il suffit que tout le plus petit groupe soit aussi dans le plus grand. Le maximum est $${r}$.`][k],
fautes: E.filter(([v]) => String(v) !== String(r)).map(([v, m]) => ({ a: String(v), m }))
});
}
const premier = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const facteur = (n) => { let d = 2; while (n % d) d++; return d; };
function premierContreExemple() {
const but = pick([2, 3, 3, 4, 4, 5, 6]), { a, b, c, k } = cherche(() => {
const a1 = rnd(0, 4), b1 = a1 ? rnd(0, 8) : rnd(4, 30), c1 = pick([3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43]); let n = 0;
while (premier(a1 * n * n + b1 * n + c1)) n++;
return { a: a1, b: b1, c: c1, k: n };
}, (x) => { const v = x.a * x.k * x.k + x.b * x.k + x.c; return x.k === but && v < 230 && facteur(v) < 12 && x.k !== x.c && x.k !== x.b && x.k !== x.a; });
const f = (n) => a * n * n + b * n + c, e = [a ? `${a > 1 ? a : ''}n^2` : '', b ? `${b > 1 ? b : ''}n` : ''].filter(Boolean).concat(String(c)).join(' + '), v = f(k), d = facteur(v), plusGrands = [...Array(20)].map((_, i) => k + 1 + i).filter((n) => !premier(f(n)));
return exo({
title: 'Le plus petit contre-exemple', skill: 'Réfuter une affirmation avec « pour tout »',
statement: `Quelqu'un affirme : « Pour tout entier naturel $n$, le nombre $${e}$ est un nombre premier. »\n\nQuel est le **plus petit** entier naturel $n$ qui prouve que c'est faux ?`, answer: String(k),
hint1: 'Calcule le nombre pour $n = 0$, puis pour $n = 1$, et ainsi de suite. Un nombre premier a exactement deux diviseurs : $1$ et lui-même.', hint2: `Pour chaque résultat, essaie les diviseurs $3$, $5$, $7$ et $11$. Par exemple, pour $n = 1$, on trouve $${f(1)}$, qui est premier.`,
solution: `On calcule, dans l'ordre.${tableau([['$n$', ...[...Array(k + 1)].map((_, i) => `$${i}$`)], ['nombre', ...[...Array(k + 1)].map((_, i) => `$${f(i)}$`)]])}Les premiers résultats sont des nombres premiers. Mais $${v} = ${d} \\times ${v / d}$ n'est pas premier.\n\nLe plus petit contre-exemple est $n = ${k}$. Des exemples justes, même nombreux, ne prouvent donc rien.`,
fautes: [{ a: String(v), m: 'C\'est la valeur de l\'expression. On demande le nombre $n$ qu\'on a remplacé.' }, { a: plusGrands.map(String), m: 'Cet entier est bien un contre-exemple, mais il en existe un plus petit.' }, { a: [...Array(k)].map((_, i) => String(i)), m: 'Pour cet entier, le résultat est un nombre premier : l\'affirmation n\'est pas contredite.' }].map((x) => ({ a: x.a, m: x.m }))
});
}
const CHAINES = [
['On a programmé une chaîne de montage.', ['le capteur est mouillé', 'le capteur est sec'], ['l\'alarme sonne', 'l\'alarme ne sonne pas'], ['le tapis est à l\'arrêt', 'le tapis avance'], ['la porte est ouverte', 'la porte est fermée']],
['Voici les règles d\'un jeu vidéo. La musique n\'a que deux vitesses : lente ou rapide.', ['le coffre est vide', 'le coffre n\'est pas vide'], ['la grille est levée', 'la grille est baissée'], ['le dragon est réveillé', 'le dragon dort'], ['la musique est rapide', 'la musique est lente']],
['Un serveur informatique suit ces règles. Son voyant est toujours rouge ou vert.', ['le disque est plein', 'le disque n\'est pas plein'], ['la sauvegarde échoue', 'la sauvegarde réussit'], ['le voyant est rouge', 'le voyant est vert'], ['un message est envoyé', 'aucun message n\'est envoyé']],
['Un théâtre en plein air suit ces règles.', ['l\'orage est annoncé', 'l\'orage n\'est pas annoncé'], ['le spectacle est annulé', 'le spectacle a lieu'], ['la billetterie est fermée', 'la billetterie est ouverte'], ['le parking est gratuit', 'le parking est payant']]];
function chaine() {
const [q, ...F] = pick(CHAINES), [i, neg] = pick([[0, 0], [1, 0], [2, 0], [1, 1], [2, 1], [3, 1]]);
const contra = [0, 1, 2].map(() => pick([0, 0, 1])), regles = melange([0, 1, 2].map((j) => (contra[j] ? `Si ${F[j + 1][1]}, alors ${F[j][1]}.` : `Si ${F[j][0]}, alors ${F[j + 1][0]}.`)));
const sur = (j, s) => (neg ? j < i && s === 1 : j > i && s === 0), sait = (j) => (neg ? j < i : j > i);
const P = cherche(() => { const l = [0, 1, 2, 3].filter((j) => j !== i).map((j) => [j, rnd(0, 1)]), [j, s] = pick(l); return melange([...l, [j, 1 - s]]); }, (l) => { const n = l.filter(([j, s]) => sur(j, s)).length; return n > 0 && n < 4; });
const route = neg ? [...Array(i + 1)].map((_, j) => F[i - j][1]) : [...Array(4 - i)].map((_, j) => F[i + j][0]);
return multi({
titre: 'Enchaîner des règles', competence: 'Enchaîner des implications et des contraposées',
sujet: `${q}\n\n${regles.map((x) => `- ${x}`).join('\n')}\n\nOn constate : **${F[i][neg]}**.`, question: 'Quelles phrases sont certaines ?',
propositions: P.map(([j, s]) => ({ t: maj(F[j][s]), v: sur(j, s), p: sur(j, s) ? `Les règles mènent de « ${F[i][neg]} » à cette phrase : ${route.slice(1, Math.abs(j - i) + 1).join(', donc ')}.` : sait(j) ? 'Les règles prouvent le contraire.' : 'Ce n\'est pas certain. Aucune règle ne permet de le savoir : une implication ne se lit pas à l\'envers.' })),
indice: 'Cherche une règle qui parle du fait constaté. Peut-on l\'utiliser telle quelle, ou par sa contraposée ?', indice2: '« Si $P$, alors $Q$ » permet de conclure quand $P$ est vraie, ou quand $Q$ est fausse. Chaque nouvelle phrase certaine peut resservir.'
});
}
})();
(window.MathsChapitres = window.MathsChapitres || {})["1T1"] = "6dd04a";
