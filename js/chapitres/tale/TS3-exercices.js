// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFiguresTale.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementairesGenerators.js, js/complementsLycee.js, js/familles/TA1.js, js/familles/TA2.js, js/familles/TA3.js, js/familles/TA4.js, js/familles/TA5.js, js/familles/TA6.js, js/familles/TA7.js, js/familles/TA8.js, js/familles/TA9.js, js/familles/TG1.js, js/familles/TG2.js, js/familles/TS1.js, js/familles/TS2.js, js/familles/TS3.js, js/familles/TS4.js, js/familles/TX1.js, js/familles/TX2.js, js/familles/TX3.js, js/familles/TX4.js, js/familles/TX5.js, js/familles/TC1.js, js/familles/TC2.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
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
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_TS3() {
const f = rnd(1, 3), n = f === 1 ? pick([6, 7, 9, 10]) : rnd(5, 10), A = n * (n - 1) * (n - 2), a = f === 1 ? n * (n - 1) : A, d = f === 2 ? pick([2, 3]) : 6, V = f === 3 ? A - 6 : a / d;
const trois = '$3$ élèves peuvent être rangés de $3! = 3 \\times 2 \\times 1 = 6$ façons';
return {
type: 'relations', sujet: 'l\'ordre compte-t-il ?', intro: `On choisit $3$ délégués parmi $${n}$ élèves, sans ordre. ${nom()} compte les choix possibles.`, fausse: f,
lignes: [{ t: `En tenant compte de l'ordre, il y a $${n} \\times ${n - 1}${f === 1 ? '' : ` \\times ${n - 2}`} = ${a}$ choix.`, c: `${n}*${n - 1}*${n - 2} = ${a}` }, { t: `Chaque groupe de $3$ élèves est ainsi compté $${d}$ fois.`, c: `${d} = 3*2*1` }, { t: `Il y a donc $${a} ${f === 3 ? '-' : '\\div'} ${d} = ${V}$ choix.`, c: `${V} = binom(${n};3)` }],
pourquoi: [`On choisit $3$ élèves : il faut $3$ facteurs, $${n} \\times ${n - 1} \\times ${n - 2} = ${A}$.`, `${trois} : chaque groupe est compté $6$ fois.`, 'Chaque groupe est compté $6$ fois : pour ne le compter qu\'une fois, on divise par $6$.'][f - 1],
correction: `${trois}. On divise donc le nombre de listes par $6$ : $${A} \\div 6 = ${A / 6}$ choix.`,
demande: 'Combien y a-t-il de choix possibles ?', reponse: A / 6, cible: `binom(${n};3)`,
indice: 'Pour chaque ligne, dis ce que l\'on compte : des listes, les ordres d\'un groupe, ou des groupes.', indice2: 'Vérifie le nombre de facteurs, puis le nombre de façons de ranger Ana, Bob et Cléo, puis l\'opération finale.'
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
const cherche = G.atelier.cherche;
const prenom = G.atelier.prenom;
const prenoms = G.atelier.prenoms;
const nb = G.atelier.nb;
const liste = G.atelier.liste;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const point = G.atelierFigures.point;
const nom = G.atelierFigures.nom;
const suite = (n) => Array.from({ length: n }, (_, i) => i);
const A = (n, k) => suite(k).reduce((p, i) => p * (n - i), 1), F = (n) => A(n, n), B = (n, k) => (k < 0 || k > n ? 0 : Math.round(A(n, k) / F(k)));
const pr = (n, k) => suite(k).map((i) => n - i).join(' \\times '), bi = (n, k) => `\\binom{${n}}{${k}}`;
const M = {
pow: 'Cette puissance compte des listes où le même élément peut revenir. Est-ce ce que l\'on compte ici ?',
arr: 'Ce produit compte des listes ordonnées, sans répétition. Échange deux éléments : est-ce un autre résultat ?',
comb: 'Ce nombre compte des groupes, sans ordre. Échange deux éléments : est-ce vraiment le même résultat ?',
inv: 'Vérifie le rôle des deux nombres : combien de choix fait-on, et combien de possibilités pour chaque choix ?',
prod: 'Multiplier ces deux nombres, c\'est faire un choix dans un groupe, puis un choix dans un autre. Est-ce la situation ici ?'
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_TS3(q, o) {
const s = q.statement.replace(/\\,/g, ''), N = o.nombres(s);
const v = (x, m) => {
if (!Number.isInteger(x) || x < 1) return null;
if (!q.options) return { a: String(x), m };
const t = q.options.find((c) => /^\$?(N = )?[\d\\, ]+\$?$/.test(c) && c.replace(/\D/g, '') === String(x));
return t ? { a: t, m } : null;
};
const p = (n, d, m) => {
if (!q.options) return { a: o.fraction(n, d), m };
const f = o.fraction(n, d).split('/'), t = q.options.find((c) => { const [x] = o.fractions(c); return x && String(x[0]) === f[0] && String(x[1]) === f[1]; });
return t ? { a: t, m } : null;
};
const garde = (l) => l.filter((x, i) => x && l.findIndex((y) => y && y.a === x.a) === i);
const modeles = (n, k) => [v(n ** k, M.pow), v(A(n, k), M.arr), v(B(n, k), M.comb), v(k ** n, M.inv), v(n * k, M.prod)];
switch (q.title) {
case 'Listes avec répétition (k-uplets)': case 'Codes à chiffres': {
const [n, k] = /digicode/.test(s) ? [10, 4] : N;
return garde([...modeles(n, k), v(n ** (k - 1), 'Il manque un choix : compte de nouveau les places à remplir.')]);
}
case 'Permutations': {
const [n] = N;
return garde([v(n ** n, 'Cette puissance permet de placer plusieurs fois le même élément. Que reste-t-il après chaque choix ?'), v(F(n - 1), 'Il manque un facteur : combien de possibilités y a-t-il pour la toute première place ?'),
v(n * (n - 1), 'Tu as rempli les deux premières places seulement. Il faut continuer jusqu\'à la dernière.'), v(F(n + 1), 'Tu as commencé le produit trop haut : combien d\'éléments y a-t-il à ranger ?'),
v(n * n, 'Tu as multiplié deux nombres seulement. Remplis les places l\'une après l\'autre, jusqu\'à la dernière.')]);
}
case 'Arrangements': case 'Podium d\'une course': {
const [n, k] = /podium/.test(s) ? [N[0], 3] : N;
return garde([...modeles(n, k), v(A(n, k - 1), 'Il manque un facteur : écris un facteur par place à attribuer.'), v(A(n, k + 1), 'Il y a un facteur de trop : écris un facteur par place à attribuer.')]);
}
case 'Combinaisons': {
const [n, k] = N;
return garde([...modeles(n, k), v(B(n, k - 1), 'Tu as choisi un élément de moins que demandé.'), v(B(n, k + 1), 'Tu as choisi un élément de plus que demandé.')]);
}
case 'Tirages dans une urne': {
const n = N[0], k = N[N.length - 1];
return garde(modeles(n, k));
}
case 'Anagrammes': {
const mot = (s.match(/« ([A-Z]+) »/) || [])[1]; if (!mot) return [];
const n = mot.length, r = [...new Set(mot)].map((c) => mot.split(c).length - 1).filter((c) => c > 1);
return garde([v(F(n), 'Tu as compté comme si toutes les lettres étaient différentes. Échange deux lettres identiques : le mot change-t-il ?'),
v(n ** n, 'Cette puissance permet d\'utiliser plusieurs fois la même lettre du mot. Ici, chaque lettre sert une seule fois.'),
r.length > 1 && v(F(n) / F(r[0]), 'Tu as tenu compte d\'une seule lettre répétée. Relis bien le mot.'),
r.length > 1 && v(F(n) / r.map(F).reduce((x, y) => x + y, 0), 'Tu as additionné les factorielles. Ces échanges se combinent : on multiplie les nombres de façons.'),
r.length === 1 && v(F(n) / r[0], 'Tu as divisé par le nombre de lettres identiques, et non par le nombre de façons de les échanger entre elles.'),
new Set(mot).size === n - 1 ? null : v(F(n - 1), 'Il manque un facteur : compte de nouveau les lettres du mot.'), v(F(new Set(mot).size), 'Tu as oublié les lettres répétées : elles occupent aussi une place dans le mot.'),
v(2 * F(n) / r.map(F).reduce((x, y) => x * y, 1), 'Reprends les deux étapes : la factorielle du nombre de lettres, puis la division par le nombre d\'échanges qui ne changent pas le mot, s\'il y en a.')]);
}
case 'Relation de Pascal': case 'Triangle de Pascal': {
const x = [...s.matchAll(/\\binom\{(\d+)\}\{(\d+)\}/g)].map((m) => B(+m[1], +m[2])), [, n, k] = (/N = \\binom\{(\d+)\}\{(\d+)\}/.exec(s) || []).map(Number);
return garde([v(x[0] * x[1], 'Tu as multiplié les deux coefficients. Dans le triangle de Pascal, on additionne.'), v(Math.abs(x[1] - x[0]), 'Tu as soustrait les deux coefficients. Dans le triangle de Pascal, on additionne.'),
v(2 * x[1], 'Tu as doublé le second coefficient. La relation utilise les deux nombres donnés.'), v(2 * x[0], 'Tu as doublé le premier coefficient. La relation utilise les deux nombres donnés.'),
v(x[0] + x[1] + 1, 'Pose de nouveau l\'opération, puis contrôle le chiffre des unités.'),
k ? v(B(n, k - 1), 'C\'est un autre coefficient de la même ligne du triangle. Relis le nombre du bas dans le coefficient demandé.') : null]);
}
case 'Parties d\'un ensemble': {
const [n, k] = N;
return garde([k ? v(A(n, k), M.arr) : null, k ? v(n * k, M.prod) : null, v(2 ** n, k ? 'Tu as compté toutes les parties. On demande seulement celles d\'une taille donnée.' : 'Tu as compté toutes les parties. Relis la question : l\'une d\'elles est-elle exclue ?'),
v(2 ** n - 1, k ? 'Tu as compté des parties de toutes les tailles. Relis la question.' : 'Tu as retiré une partie du total. Relis la question : quelles parties faut-il compter ?'),
...(k ? [v(n * n, 'Ce carré compte des couples d\'éléments, où l\'ordre et les répétitions comptent. Une partie n\'a ni l\'un ni l\'autre.'), v(2 * n, 'Ce nombre ne tient pas compte de la taille demandée. Combien d\'éléments faut-il choisir, sans ordre ?')]
: [v(2 ** (n - 1), 'Refais le compte choix par choix : combien d\'éléments faut-il examiner, et combien de possibilités pour chacun ?'), v(n * n, 'Vérifie les rôles : pour chaque élément, il y a $2$ possibilités, pris ou non.'), v(2 * n, 'Tu as multiplié par $2$ une seule fois. Il y a un choix à faire pour chaque élément.')]),
v(F(n), 'La factorielle compte des rangements. Une partie n\'a pas d\'ordre.')]);
}
case 'Trouver l\'erreur : l\'ordre compte-t-il ?':
return [{ a: ['1', '2', '3'], m: 'Dis avec tes mots ce que compte cette ligne, puis refais son calcul. Procède dans l\'ordre, à partir de la première ligne.' }];
case 'Corriger l\'erreur : l\'ordre compte-t-il ?': {
const n = N[1];
return garde([v(A(n, 3), 'C\'est le nombre de listes ordonnées. Les délégués forment un groupe : chaque groupe est compté plusieurs fois.'), v(A(n, 3) / 3, 'Tu as divisé par $3$. De combien de façons peut-on ranger trois personnes ?'),
v(A(n, 3) / 2, 'Tu as divisé par $2$. De combien de façons peut-on ranger trois personnes ?'), v(A(n, 3) - 6, 'Tu as soustrait. Quand chaque groupe est compté le même nombre de fois, on divise.'),
v(n * n * n, 'Un même élève ne peut pas être choisi deux fois.'), v(n * (n - 1) / 6, 'Vérifie la première ligne : on choisit trois élèves, combien faut-il de facteurs ?')]);
}
case 'Délégation avec contrainte': case 'Comité avec au moins une femme': {
const [f, g, k] = N, S = f + g, e = o.nombres((s.match(/exactement [^.]*/) || [''])[0])[0], au = /au moins/.test(s), W = /femme/.test(s) ? 'femme' : 'fille', H = /femme/.test(s) ? 'hommes' : 'garçons';
return garde([v(B(S, k), 'C\'est le nombre total de groupes. Il reste à tenir compte de la condition.'), v(f * B(S - 1, k - 1), `En choisissant d'abord une ${W}, puis des personnes quelconques, tu comptes deux fois un groupe qui contient deux ${W}s.`),
v(A(S, k), 'Tu as compté des listes ordonnées, sans la condition. Un groupe n\'a pas d\'ordre.'),
v(B(g, k), `Ce sont les groupes formés uniquement de ${H}.`), e === 1 ? null : v(f * B(g, k - 1), `Ce sont les groupes qui ont exactement une ${W}. Relis la condition.`),
au ? null : v(B(S, k) - B(g, k), `Ce sont tous les groupes qui ont au moins une ${W}. Relis la condition.`), v(B(S, k) - B(f, k), `Tu as retiré les groupes formés uniquement de ${W}s. Quel est le contraire de la condition ?`),
e ? v(B(f, e) + B(g, k - e), 'Tu as additionné. Le choix des filles et celui des garçons se suivent : on multiplie.') : null, e ? v(B(f, e), 'Tu as choisi les filles. Il reste à compléter la délégation.') : null,
v(B(g, k) + f * B(g, k - 1), 'Ce sont les groupes qui ont au plus une fille. Relis la condition.'), e === 2 ? null : v(B(f, 2) * B(g, k - 2), 'Ce sont les groupes qui ont exactement deux filles. Relis la condition.')]);
}
case 'Mains de cartes': {
const [D, a, k, i] = N;
return garde([v(B(D, k), 'C\'est le nombre total de mains. Il reste à tenir compte de la condition.'), v(B(a, i) * B(D - i, k - i), 'Tu as complété la main avec des cartes prises dans tout le reste du jeu : il peut y en avoir une de trop du type demandé.'), v(B(a, i) * B(D, k - i), 'Tu as choisi les autres cartes dans tout le jeu. Elles ne doivent pas être du type demandé.'),
v(B(a, i) + B(D - a, k - i), 'Tu as additionné. Les deux choix se suivent : on les multiplie.'), v(B(a, i), 'Il reste à choisir les autres cartes de la main.'),
v(B(D - a, k - i), 'Tu as choisi les autres cartes. Il manque le choix de celles qui sont imposées.'), v(A(a, i) * A(D - a, k - i), 'Tu as compté des listes ordonnées. Dans une main, l\'ordre ne compte pas.'), v(B(a, i) * B(D - a, k), 'Compte de nouveau les cartes qui restent à tirer après les cartes imposées.')]);
}
case 'Codes mixtes': {
const l = N[0], c = o.nombres((s.match(/suivies? de [^.]*/) || [''])[0])[0], dl = /lettres sont deux à deux distinctes/.test(s), dc = /deux à deux distincts|les chiffres aussi/.test(s);
const [u, u2] = dl ? [A(26, l), 26 ** l] : [26 ** l, A(26, l)], [w, w2] = dc ? [A(10, c), 10 ** c] : [10 ** c, A(10, c)], mal = (d, x) => (d ? `Tu as permis de répéter ${x}. Relis l'énoncé.` : `Tu as interdit de répéter ${x}. Relis l'énoncé.`);
return garde([v(u + w, 'Tu as additionné. Le code contient des lettres, puis des chiffres : ces choix se suivent.'), l > 1 && v(u2 * w, mal(dl, 'une lettre')), c > 1 && v(u * w2, mal(dc, 'un chiffre')),
l > 1 && c > 1 && v(u2 * w2, 'Deux règles à relire dans l\'énoncé : celle des lettres et celle des chiffres. Les répétitions sont-elles permises ?'),
l > 1 && v(B(26, l) * w, 'Tu as compté des groupes de lettres. Dans un code, l\'ordre des lettres compte.'), v(36 ** (l + c), 'Tu as permis une lettre ou un chiffre à chaque place. Or les places des lettres sont fixées.'),
v(u * (dc ? A(9, c) : 9 ** c), 'De $0$ à $9$, compte les chiffres : n\'oublie pas le zéro.'), v(26 * l * 10 * c, 'Tu as multiplié par le nombre de places. Il faut un facteur pour chaque place.')]);
}
case 'Nombres entiers et chiffres': {
const k = N[0], dis = /distincts/.test(s), t = 9 * 10 ** (k - 1), cas = /ne contiennent pas/.test(s) ? 0 : /au moins une fois/.test(s) ? 1 : /tous les chiffres sont pairs/.test(s) ? 2 : /qui sont pairs/.test(s) ? 3 : /multiples de 5/.test(s) ? 4 : -1;
if (cas >= 0) {
const ZERO = 'Un nombre ne commence pas par $0$ : la première place a moins de choix que les autres.', TOUS = 'Ce sont tous les entiers qui ont ce nombre de chiffres. Tiens compte de la condition de l\'énoncé.';
return garde([
[v(9 ** k, ZERO), v(t, TOUS), v(t - 9 ** (k - 1), 'As-tu retiré seulement les entiers qui commencent par ce chiffre ? Il est interdit à toutes les places.'), v(8 ** k, 'Le zéro est interdit en première place seulement. Ensuite, il est de nouveau disponible.')],
[v(8 * 9 ** (k - 1), 'Ce sont les entiers qui ne contiennent jamais ce chiffre. On demande le contraire.'), v(10 ** k - 9 ** k, ZERO), v(k * 10 ** (k - 1), 'Un entier où ce chiffre figure deux fois est compté deux fois. Le premier chiffre pose aussi problème.'), v(t, TOUS)],
[v(5 ** k, ZERO), v(t / 2, 'As-tu compté tous les nombres pairs ? Ici, **chaque** chiffre doit être pair.'), v(4 ** k, 'Le zéro est interdit en première place seulement. Ensuite, il est de nouveau disponible.'), v(5 * 10 ** (k - 1), 'As-tu imposé la parité à un seul chiffre ? Ici, **chaque** chiffre doit être pair.')],
[v(4 * 5 ** (k - 1), 'As-tu imposé à tous les chiffres d\'être pairs ? Seul le dernier compte pour la parité.'), v(5 * 10 ** (k - 1), ZERO), v(t, TOUS), v(5 * 9 ** (k - 1), 'Entre le premier et le dernier chiffre, tous les chiffres sont permis, le zéro aussi.')],
[v(t / 10, 'Quels sont les derniers chiffres possibles pour un multiple de $5$ ? Il y en a plus d\'un.'), v(2 * 10 ** (k - 1), ZERO), v(t, TOUS), v(t / 2, 'Ce serait le nombre d\'entiers pairs. Quels derniers chiffres donnent un multiple de $5$ ?')]][cas]);
}
return garde([v(dis ? A(10, k) : 10 ** k, 'Tu as permis au premier chiffre d\'être $0$. Le nombre aurait alors un chiffre de moins.'), dis ? v(9 * 10 ** (k - 1), 'Tu as permis de répéter un chiffre. Relis l\'énoncé.') : v(9 * A(9, k - 1), 'Tu as interdit de répéter un chiffre. Relis l\'énoncé.'),
v(9 ** k, 'Le zéro est interdit en première place seulement. Ensuite, il est de nouveau disponible.'), dis ? v(A(9, k), 'Le zéro est interdit en première place seulement. Ensuite, il est de nouveau disponible.') : null, dis ? v(10 ** k, 'Tu as compté tous les codes, sans aucune des deux conditions de l\'énoncé.') : v(A(10, k), 'Tu as interdit les répétitions et permis un zéro au début. Relis l\'énoncé.')]).filter((f) => f.a.replace(/\D/g, '') !== String(dis ? 9 * A(9, k - 1) : t));
}
case 'Probabilité par dénombrement': case 'Probabilité d\'une main': {
const [D, a, k, i] = /deux as/.test(s) ? [32, 4, 2, 2] : N, t = B(D, k), f = B(a, i) * B(D - a, k - i);
return garde([/deux as/.test(s) ? p(12, 62, 'Compte de nouveau les mains possibles : de combien de façons peut-on choisir $2$ cartes parmi $32$, sans ordre ?') : null, k > i ? p(B(a, i), t, 'Tu as choisi les cartes ou les boules imposées. Il faut aussi choisir les autres.') : null, p(f, A(D, k), 'Tu comptes des groupes en haut et des listes ordonnées en bas. Garde le même modèle.'),
p(a, D, 'C\'est la probabilité pour un seul tirage. Ici, on en tire plusieurs en même temps.'), p(t - f, t, 'C\'est la probabilité de l\'événement contraire.'), p(B(D - a, k), t, 'C\'est la probabilité de n\'obtenir aucun élément du type cherché.'),
p(i, k, 'Tu as comparé le nombre voulu au nombre tiré. Compte les tirages possibles, puis ceux qui conviennent.'), p(a ** i * (D - a) ** (k - i) * B(k, i), D ** k, 'Ce calcul correspond à des tirages avec remise. Ici, tout est tiré en même temps.')]);
}
case 'Chemins dans un quadrillage': {
const m = s.match(/B\((\d+) ; (\d+)\)/); if (!m) return [];
const [a, b] = [+m[1], +m[2]], n = a + b;
return garde([v(2 ** n, 'Tu as laissé le choix libre à chaque pas. Le nombre de pas vers la droite est imposé par l\'arrivée.'), v(a * b, 'Tu as compté les cases du rectangle. On compte des chemins.'), v(n, 'C\'est le nombre de pas d\'un seul chemin. On compte les chemins possibles.'),
v(F(n), 'Tu as distingué tous les pas. Échanger deux pas vers la droite ne change pas le chemin.'), v(A(n, a), 'L\'ordre dans lequel on choisit les places des pas vers la droite ne compte pas.'), v(2 * B(n, a), 'Placer les pas vers la droite fixe aussi ceux vers le haut : chaque chemin est ici compté deux fois.')]);
}
case 'Poignées de main': case 'Diagonales d\'un polygone': {
const [n] = N, di = /polygone/.test(s);
return garde([v(n * (n - 1), di ? 'Le segment $[AB]$ est aussi le segment $[BA]$ : tu l\'as compté deux fois. Pense aussi aux côtés.' : 'Quand Ana serre la main de Tom, Tom serre celle d\'Ana : tu as compté deux fois chaque poignée de main.'),
di ? v(n * (n - 1) / 2, 'Tu as compté tous les segments entre deux sommets, y compris les côtés.') : v(n * (n - 3) / 2, 'Tu as retiré les voisins. Ici, chacun salue toutes les autres personnes.'),
v(n * n, di ? 'Un sommet ne se relie pas à lui-même, et $[AB]$ est le même segment que $[BA]$.' : 'Personne ne se serre la main à soi-même, et une poignée de main concerne deux personnes.'),
di ? v(n * (n - 3), 'Chaque diagonale a deux extrémités : tu l\'as comptée à partir de chacune.') : null, v(n * (n + 1) / 2, 'Vérifie le nombre de partenaires possibles pour chacun : on ne se choisit pas soi-même.'), v(n - 1, 'C\'est le nombre de liaisons d\'un seul point ou d\'une seule personne.')]);
}
case 'Probabilité et listes': {
const k = N[0], n = N[1], t = n ** k, id = /identiques/.test(s), bon = o.fraction(id ? t - A(n, k) : A(n, k), t);
return garde([p(B(n, k), t, 'En haut, tu comptes des groupes ; en bas, des listes ordonnées. Garde le même modèle.'), id ? p(A(n, k), t, 'C\'est la probabilité du contraire : des résultats deux à deux distincts.') : p(t - A(n, k), t, 'C\'est la probabilité du contraire : au moins deux résultats identiques.'), id && k > 2 ? p(n, t, 'C\'est la probabilité que tous les résultats soient égaux. « Au moins deux » en demande moins.') : null, p(1, F(k), 'La factorielle compte des rangements. Compte plutôt les listes possibles, puis celles qui conviennent.'),
p(n - k, n, 'Construis les listes résultat après résultat : combien de résultats restent permis à chaque fois ?'), p(k, n, 'Tu as comparé le nombre de tirages au nombre de résultats possibles. Il faut compter des listes.'), p(id ? t - A(n, k) : A(n, k), 2 * t, 'Compte de nouveau toutes les listes possibles : à chaque fois, combien de résultats ?')]).filter((f) => f.a !== bon);
}
case 'Parties d\'au moins deux éléments': {
const [n] = N;
if (/possède exactement/.test(s)) { const r = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].find((i) => 2 ** i - 1 - i === n); return garde([r - 2, r - 1, r + 1, r + 2].map((i) => v(i, `Contrôle : avec $${i}$ éléments, il y a $2^{${i}} - 1 - ${i} = ${String(2 ** i - 1 - i).replace(/\B(?=(\d{3})+$)/g, '\\,')}$ parties d'au moins deux éléments.`))); }
return garde([v(2 ** n, 'Tu as compté toutes les parties. Lesquelles ont moins de deux éléments ?'), v(2 ** n - 1, 'Tu as retiré la partie vide. D\'autres parties sont aussi trop petites.'), v(2 ** n - n, 'Tu as retiré les parties à un élément. Il existe une partie encore plus petite.'),
v(B(n, 2), 'Ce sont les parties qui ont exactement deux éléments. « Au moins » permet d\'en avoir plus.'), v(2 ** n - 2, 'Combien de parties ont un seul élément ? Pense à toutes celles qui ne contiennent qu\'un élément.'), v(2 ** n - 1 - n - B(n, 2), 'Tu as aussi retiré les parties à deux éléments. « Au moins deux » les garde.')]);
}
default: return [];
}
},
familles_TS3() {
return {
1: [
() => {
const [noms, suites, trois, quoi, objet] = pick([
[['blanc', 'complet', 'galette'], ['thon', 'poulet', 'œuf', 'fromage'], 'une boisson', 'boissons', ['Un stand vend des sandwichs. L\'arbre montre les garnitures possibles pour chaque pain.', 'un sandwich et une boisson']],
[['voile', 'canoë', 'plongée'], ['tennis', 'vélo', 'escalade', 'arc'], 'une activité du soir', 'activités du soir', ['Dans un camp, l\'arbre montre les activités possibles l\'après-midi, selon celle du matin.', 'une journée : matin, après-midi et soir']],
[['rouge', 'gris', 'bleu'], ['toile', 'cuir', 'velours', 'laine'], 'une forme de pieds', 'formes de pieds', ['Un fabricant propose un fauteuil en trois couleurs. L\'arbre montre les matières possibles pour chaque couleur.', 'un fauteuil : couleur, matière et pieds']]
]);
const [n, d] = cherche(() => [suite(3).map(() => rnd(1, 4)), rnd(2, 6)], ([l, x]) => { const t = l[0] + l[1] + l[2]; return new Set(l).size > 1 && t <= 8 && l.every((y) => 3 * y !== t) && t !== x && t * x !== t + x && 2 * x !== t && t !== 3 * x && !l.some((y) => [t, t + x].includes(3 * y * x)); });
const S = n[0] + n[1] + n[2], h = 25; let y = 0, g = '';
const prem = n.map((k) => { const y0 = y; y += k * h + 8; return y0 + (k - 1) * h / 2; });
const mil = (prem[0] + prem[2]) / 2;
n.forEach((k, i) => {
g += L(0, mil, 62, prem[i], { w: 1.6, c: C.gris }) + T(68, prem[i] + 5, noms[i], { a: 'start', c: C.bleu, g: 700 });
const y0 = prem[i] - (k - 1) * h / 2;
suite(k).forEach((j) => { g += L(130, prem[i], 196, y0 + j * h, { w: 1.6, c: C.gris }) + T(202, y0 + j * h + 5, suites[j], { a: 'start' }); });
});
return exo({
title: 'Choix lus sur un arbre', skill: 'Utiliser un arbre pour dénombrer',
statement: `${objet[0]}${fig(`Arbre de choix. ${noms.map((x, i) => `De ${x} ${n[i] > 1 ? `partent ${n[i]} branches` : 'part 1 branche'} : ${suites.slice(0, n[i]).join(', ')}.`).join(' ')}`, g)}On ajoute ensuite ${trois}, au choix parmi $${d}$. De combien de façons peut-on composer ${objet[1]} ?`, answer: String(S * d),
hint1: 'Compte d\'abord les chemins de l\'arbre. Toutes les branches ont-elles le même nombre de suites ?', hint2: `Les chemins sont au nombre de $${n.join(' + ')}$. Chacun se prolonge ensuite de $${d}$ façons.`,
solution: `Le nombre de branches change d'un cas à l'autre : on additionne les chemins, $${n.join(' + ')} = ${S}$.\n\nPour chacun d'eux, il y a $${d}$ ${quoi} possibles : on multiplie, $${S} \\times ${d} = ${S * d}$.\n\nIl y a $${S * d}$ façons.`,
fautes: [{ a: String(S), m: 'Tu as compté les chemins de l\'arbre. Il reste un dernier choix à faire.' }, { a: String(S + d), m: 'Tu as additionné le dernier choix. Il se fait après les autres, pour chaque chemin de l\'arbre.' },
{ a: [...new Set([3 * d, 12 * d, ...n.map((x) => 3 * x * d)])].map(String), m: 'Compte les chemins de l\'arbre un par un : le nombre de suites dépend de la première branche.' }]
});
},
() => {
const t = pick(['pow', 'arr', 'comb']), [n, k] = [rnd(7, 15), rnd(3, 5)];
const texte = pick({
pow: [`Un mot de passe est formé de $${k}$ lettres, prises dans un alphabet de $${n}$ lettres. Une lettre peut servir plusieurs fois. On compte les mots de passe.`, `Chacun des $${k}$ enfants d'un groupe choisit une glace parmi $${n}$ parfums. Plusieurs enfants peuvent prendre le même parfum. On compte les répartitions : qui mange quoi.`,
`On fait tourner $${k}$ fois une roue partagée en $${n}$ secteurs numérotés, et on note la liste des numéros obtenus. On compte ces listes.`, `Pour chacun des $${k}$ jours d'un stage, un cuisinier choisit un plat parmi $${n}$. Un plat peut revenir. On compte les programmes possibles.`],
arr: [`Lors d'une course de $${n}$ kayaks, on affiche le classement des $${k}$ premiers, sans ex æquo. On compte ces classements.`, `Un metteur en scène attribue $${k}$ rôles différents à $${k}$ personnes, choisies parmi $${n}$ candidats. On compte les distributions.`,
`On accroche en ligne, de gauche à droite, $${k}$ photos différentes choisies parmi $${n}$. On compte les expositions possibles.`, `Un code est formé de $${k}$ symboles tous différents, choisis parmi $${n}$. On compte les codes.`],
comb: [`Parmi $${n}$ bénévoles, on en choisit $${k}$ pour tenir ensemble la buvette. On compte les groupes possibles.`, `Sur une grille de $${n}$ numéros, on coche $${k}$ numéros différents. On compte les grilles possibles.`,
`On prépare une salade avec $${k}$ ingrédients différents, choisis parmi $${n}$ et mélangés. On compte les salades possibles.`, `Un technicien prélève en même temps $${k}$ pièces dans une boîte de $${n}$ pièces numérotées. On compte les prélèvements possibles.`]
}[t]);
const X = { pow: `$${n}^{${k}}$`, arr: `$${pr(n, k)}$`, comb: `$${bi(n, k)}$`, inv: `$${k}^{${n}}$`, prod: `$${n} \\times ${k}$` };
const autres = ['pow', 'arr', 'comb'].filter((x) => x !== t);
const pourquoi = { pow: 'L\'ordre compte et un élément peut revenir', arr: 'L\'ordre compte et tous les éléments sont différents', comb: 'L\'ordre ne compte pas et tous les éléments sont différents' }[t];
return qcm({
title: 'Choisir le modèle, sans calculer', skill: 'Reconnaître les objets à dénombrer', statement: `${texte}\n\nQuel calcul donne ce nombre ?`, bon: X[t], faux: [...autres, pick(['inv', 'prod'])].map((x) => [X[x], M[x]]),
hint1: 'Échange deux éléments : obtient-on un autre résultat ? Un même élément peut-il revenir ?', hint2: 'Avec ordre et répétitions : $n^k$. Avec ordre, sans répétition : un facteur de moins en moins grand à chaque choix. Sans ordre : $\\binom{n}{k}$.',
solution: `${pourquoi} : on compte des ${{ pow: `$${k}$-uplets`, arr: 'arrangements', comb: `parties à $${k}$ éléments` }[t]}.\n\nLe calcul est ${X[t]}.`
});
},
() => {
const [lieu, a1, b1, c1, verbe, un, deux, trois] = pick([
['Une médiathèque présente', 'romans', 'bandes dessinées', 'films', 'emprunte', 'un seul document, de n\'importe quel type', 'un roman et une bande dessinée', ['soit un roman seul', 'soit une bande dessinée avec un film']],
['Une boulangerie vend', 'sortes de sandwichs', 'desserts', 'boissons', 'achète', 'un seul article', 'un sandwich et un dessert', ['soit un sandwich seul', 'soit un dessert avec une boisson']],
['Un club propose', 'sports collectifs', 'sports de raquette', 'ateliers de danse', 'choisit', 'une seule activité', 'un sport collectif et un sport de raquette', ['soit un sport collectif seul', 'soit un sport de raquette avec un atelier de danse']]
]);
const mode = rnd(1, 3), [a, b, c] = cherche(() => [rnd(4, 14), rnd(4, 12), rnd(3, 9)], ([x, y, z]) => new Set([x, y, z]).size === 3 && new Set([x + y + z, x * y, x + y * z, x * y * z, (x + y) * z, x + y, x * y + z, x * z, y * z]).size === 9);
const p = prenom(), V = [0, a + b + c, a * b, a + b * c][mode], calc = [0, `${a} + ${b} + ${c}`, `${a} \\times ${b}`, `${a} + ${b} \\times ${c}`][mode];
const demande = [0, un, deux, `une formule : ${trois.join(', ')}`][mode];
return exo({
title: 'Cas séparés ou choix successifs', skill: 'Choisir entre le principe additif et le principe multiplicatif',
statement: `${lieu} $${a}$ ${a1}, $${b}$ ${b1} et $${c}$ ${c1}. ${p.nom} ${verbe} ${demande}. Combien de possibilités a-t-${p.il} ?`, answer: String(V),
hint1: 'Des choix qui s\'enchaînent se multiplient. Des cas séparés s\'additionnent. Qu\'y a-t-il ici ?', hint2: ['', 'On prend un seul élément : il est dans un groupe, ou bien dans un autre.', 'On fait un premier choix, puis un second.', 'Il y a deux cas séparés. Dans le second cas, on fait deux choix.'][mode],
solution: `${['', 'Il y a un seul choix à faire, dans l\'un des trois groupes. Ces cas sont disjoints : on additionne.', 'Il y a deux choix successifs : on multiplie.', 'Les deux formules sont des cas séparés : on additionne. Dans la seconde, il y a deux choix successifs : on multiplie.'][mode]}\n\n$${calc} = ${V}$ : il y a $${V}$ possibilités.`,
fautes: [{ a: String(a * b * c), m: 'Tu as multiplié les trois nombres : c\'est ce qu\'on fait pour prendre un élément de chaque groupe. Relis la demande.' }, ...(mode === 1 ? [] : [{ a: String(a + b + c), m: 'Tu as additionné les trois nombres. Relis la demande : combien d\'éléments sont pris à la fois ?' }]),
{ a: String(a + b), m: 'Tu as additionné les deux premiers nombres. Relis la demande : quels groupes sont concernés, et combien de choix fait-on ?' }, { a: [a * b, a * b + c, (a + b) * c, a * c, b * c].filter((x) => x !== V).map(String), m: 'Écris la liste des choix à faire, dans l\'ordre. Lesquels s\'enchaînent ? Lesquels sont des cas séparés ?' }]
});
},
() => {
const mode = rnd(1, 4), n = cherche(() => (mode === 2 ? rnd(8, 14) : rnd(9, 40)), (x) => ![13, 14, 10, 30].includes(x) && !(mode === 4 && x === 29)), j = mode === 2 ? 3 : 2;
const V = mode === 3 ? n * (n - 1) / 2 : mode === 4 ? n * (n + 1) : A(n, j);
const e = [0, `\\dfrac{${n}!}{${n - 2}!}`, `\\dfrac{${n}!}{${n - 3}!}`, `\\dfrac{${n}!}{2! \\times ${n - 2}!}`, `\\dfrac{${n + 1}!}{${n - 1}!}`][mode];
const h = mode === 4 ? n + 1 : n, bas = mode === 4 ? n - 1 : n - j;
return exo({
title: 'Simplifier un quotient de factorielles', skill: 'Calculer avec des factorielles', statement: `Calculer, sans calculatrice, le nombre entier $${e}$.`, answer: String(V),
hint1: `Écris les premiers facteurs de $${h}!$, du plus grand au plus petit. Où retrouve-t-on $${bas}!$ ?`, hint2: `$${h}! = ${pr(h, j)} \\times ${bas}!$`,
solution: `On écrit $${h}! = ${pr(h, j)} \\times ${bas}!$, puis on simplifie par $${bas}!$.\n\n${mode === 3 ? `Il reste $\\dfrac{${n} \\times ${n - 1}}{2} = ${nb(V)}$.` : `Il reste $${pr(h, j)} = ${nb(V)}$.`}`,
fautes: [mode === 3 ? { a: String(n * (n - 1)), m: 'Tu as bien simplifié les grandes factorielles. Il reste à tenir compte de $2!$ au dénominateur.' } : { a: String(h), m: 'Tu as gardé un seul facteur. Écris tous ceux qui ne sont pas au dénominateur.' },
{ a: String(F(j)), m: 'Tu as soustrait les deux nombres, puis pris la factorielle. Un quotient de factorielles se simplifie facteur par facteur.' },
...(mode === 2 ? [{ a: String(n * (n - 1)), m: 'Il manque un facteur : compare les deux factorielles.' }] : []), ...(mode === 3 ? [{ a: String(n), m: 'Écris tous les facteurs du haut qui ne se simplifient pas.' }, { a: '1', m: 'Le nombre du haut n\'est pas égal au produit du bas : simplifie facteur par facteur.' }] : []),
{ a: [h + h - 1, ...(j === 3 ? [3 * h - 3] : [])].map(String), m: 'Une factorielle est un produit : les facteurs qui restent se multiplient.' }]
});
}
],
2: [
() => {
const t = pick(['pow', 'arr', 'comb', 'diag', 'ligne']), n = rnd(4, 7), r = rnd(2, n), u = Math.min(34, 190 / n), [obj, un] = pick([['boules', 'boule'], ['jetons', 'jeton'], ['cartes', 'carte']]);
const ok = { pow: () => true, arr: (i, j) => i !== j, comb: (i, j) => i < j, diag: (i, j) => i === j, ligne: (i) => i === r }[t];
const dit = { pow: 'Toutes les cases sont colorées.', arr: `Toutes les cases sont colorées, sauf celles de la diagonale, de (1 ; 1) à (${n} ; ${n}).`, comb: 'Les cases colorées sont celles où le second numéro est plus grand que le premier.', diag: `Les cases colorées sont celles de la diagonale, de (1 ; 1) à (${n} ; ${n}).`, ligne: `Les cases colorées sont toutes celles de la ligne ${r}.` }[t];
let g = T(n * u / 2, -26, 'second numéro', { t: 13, c: C.gris }) + T(-24, n * u / 2 - 2, 'premier', { t: 13, c: C.gris, a: 'end' }) + T(-24, n * u / 2 + 14, 'numéro', { t: 13, c: C.gris, a: 'end' });
suite(n).forEach((i) => { g += T(-12, (i + 0.5) * u + 5, i + 1, { t: 13 }) + T((i + 0.5) * u, -8, i + 1, { t: 13 }); suite(n).forEach((j) => { g += rect(j * u, i * u, u, u, { w: 1.2, c: C.gris, fond: ok(i + 1, j + 1) ? C.bleu : undefined, f: 0.45 }); }); });
const X = { pow: 'Deux tirages successifs, avec remise', arr: 'Deux tirages successifs, sans remise', comb: `Un tirage simultané de deux ${obj}`, diag: 'Deux tirages avec remise, donnant deux fois le même numéro', ligne: `Deux tirages avec remise, le premier donnant ${r}` };
const W = { pow: 'Avec remise, $(1 ; 1)$ et $(3 ; 2)$ sont deux résultats possibles. Ces deux cases sont-elles colorées ?', arr: 'Sans remise, $(1 ; 1)$ est impossible, mais $(2 ; 3)$ et $(3 ; 2)$ sont deux résultats différents. Vérifie ces trois cases.', comb: 'En même temps, $(2 ; 3)$ et $(3 ; 2)$ sont le même tirage, et un numéro ne peut pas sortir deux fois. Vérifie ces cases.', diag: 'Ces résultats sont $(1 ; 1)$, $(2 ; 2)$, etc. Sont-ils tous colorés, et sont-ils les seuls ?', ligne: 'Le premier numéro se lit au début des lignes. Quelles cases faudrait-il colorer ?' };
return qcm({
title: 'Une grille, une expérience', skill: 'Relier une représentation et un modèle de dénombrement',
statement: `Un sac contient $${n}$ ${obj}, numérotées de $1$ à $${n}$.`.replace('jetons, numérotées', 'jetons, numérotés') + fig(`Grille de ${n} lignes et ${n} colonnes numérotées de 1 à ${n}. Le premier numéro se lit en ligne, le second en colonne. ${dit}`, g) + 'Quelle expérience a pour résultats possibles les cases colorées, chaque résultat étant représenté **une seule fois** ?',
bon: X[t], faux: melange(Object.keys(X).filter((x) => x !== t)).map((x) => [X[x], W[x]]),
hint1: 'Regarde la diagonale : que signifie une case comme $(2 ; 2)$ ?', hint2: 'Regarde ensuite les cases $(1 ; 3)$ et $(3 ; 1)$ : sont-elles colorées toutes les deux, une seule, ou aucune ?',
solution: { pow: `Toutes les cases sont colorées : on peut obtenir deux fois le même numéro, et l'ordre compte. Ce sont les $${n}^2 = ${n * n}$ couples de deux tirages avec remise.`, arr: `La diagonale manque : un numéro ne sort pas deux fois. Les cases $(1 ; 3)$ et $(3 ; 1)$ sont colorées toutes les deux : l'ordre compte. Ce sont les $${n} \\times ${n - 1} = ${n * (n - 1)}$ tirages successifs sans remise.`,
comb: `La diagonale manque : un numéro ne sort pas deux fois. Entre $(1 ; 3)$ et $(3 ; 1)$, une seule case est colorée : l'ordre ne compte pas. Ce sont les $${bi(n, 2)} = ${B(n, 2)}$ tirages simultanés.`, diag: `Les cases colorées sont celles où les deux numéros sont égaux. Il faut deux tirages avec remise, et deux fois la même ${un}.`.replace('la même jeton', 'le même jeton'), ligne: `Dans la ligne ${r}, le premier numéro est toujours $${r}$. Le second est quelconque, $${r}$ compris : les tirages se font avec remise.` }[t]
});
},
() => {
const mode = rnd(1, 3), [n, k] = cherche(() => { const x = rnd(5, 12); return [x, rnd(1, Math.min(4, x - 3))]; }, ([x, y]) => new Set([B(x, y), B(x, y + 1), B(x, y + 2)]).size === 3);
const [x, y, z] = [B(n, k), B(n, k + 1), B(n, k + 2)], p = x + y, t = y + z, s = p + t;
const vu = [0, [[x, '?'], ['', p]], [[x, y, '?'], ['', '', ''], ['', '', s]], [[x, '', '?'], ['', p, ''], ['', '', s]]][mode], V = mode === 1 ? y : z;
const w = 62, g = vu.map((l, i) => l.map((v, j) => (j < i ? '' : rect(j * w, i * 42, w, 42, { w: 1.4, c: C.gris, fond: v === '?' ? C.orange : undefined, f: 0.25 }) + (v === '' ? '' : T(j * w + w / 2, i * 42 + 27, v, { t: 17, g: 700, c: v === '?' ? C.orange : C.encre })))).join('')).join('');
return exo({
title: 'Nombre caché dans le triangle de Pascal', skill: 'Utiliser la relation de Pascal dans les deux sens',
statement: `Voici un extrait du triangle de Pascal. Comme dans le triangle complet, chaque nombre est la somme de celui du dessus et du voisin de gauche de celui-ci. Certaines cases sont vides.${fig(`Extrait du triangle de Pascal, ligne par ligne. ${vu.map((l, i) => `Ligne ${i + 1} : ${l.map((v, j) => (j < i ? 'hors de l\'extrait' : v === '' ? 'case vide' : v === '?' ? 'nombre cherché' : v)).join(', ')}.`).join(' ')}`, g)}Quel nombre se cache derrière le point d'interrogation ?`, answer: String(V),
hint1: mode === 1 ? 'Le nombre du bas est la somme des deux nombres du haut.' : 'Remplis les cases vides, en commençant par celle dont tu connais deux nombres sur trois.',
hint2: mode === 1 ? `Résous $${x} + {?} = ${p}$.`.replace('{?}', 'c') : mode === 2 ? `Au centre de la deuxième ligne, on trouve $${x} + ${y} = ${p}$.` : `En haut, la case vide contient $${p} - ${x} = ${y}$.`,
solution: mode === 1 ? `D'après la relation de Pascal, le nombre du bas est la somme des deux nombres du haut.\n\nLe nombre caché est donc $${p} - ${x} = ${y}$.` : `On utilise la relation de Pascal trois fois.\n\n• ${mode === 2 ? `Deuxième ligne, première case : $${x} + ${y} = ${p}$.` : `Première ligne, case vide : $${p} - ${x} = ${y}$.`}\n• Deuxième ligne, dernière case : $${s} - ${p} = ${t}$.\n• Première ligne, nombre caché : $${t} - ${y} = ${z}$.\n\nLe nombre caché est $${z}$.`,
fautes: mode === 1 ? [{ a: String(x + p), m: 'Tu as additionné les deux nombres visibles. Lequel est la somme des deux autres ?' }]
: [{ a: String(t), m: 'C\'est le nombre d\'une case vide de la deuxième ligne. Il reste une étape pour remonter à la première.' }, { a: String(mode === 2 ? p : y), m: 'C\'est le nombre d\'une case vide. Continue avec les autres relations.' }, ...(mode === 2 ? [] : [{ a: String(s - x - p), m: 'Tu as enlevé à la fois tous les nombres visibles. Avance ligne par ligne : chaque nombre est la somme de deux nombres.' }])]
});
},
() => {
const [n, k] = cherche(() => { const x = rnd(5, 10); return [x, rnd(2, x - 2)]; }, ([x, y]) => 2 * y !== x && B(x, y) !== x * y && x !== 6 && !(x === 10 && y === 4));
const [s, place] = pick([
[`On lance $${n}$ fois une pièce et on note la suite des résultats, par exemple P, F, F, P… Combien de suites ont exactement $${k}$ piles ?`, 'les piles'],
[`Un message est une suite de $${n}$ chiffres, tous égaux à $0$ ou à $1$. Combien de messages contiennent exactement $${k}$ fois le chiffre $1$ ?`, 'les chiffres $1$'],
[`Le long d'une allée, on plante en ligne $${n}$ arbres : $${k}$ cerisiers identiques et $${n - k}$ pommiers identiques. Combien d'alignements différents peut-on obtenir ?`, 'les cerisiers'],
[`Un archer tire $${n}$ flèches. On note pour chaque tir « réussi » ou « manqué », dans l'ordre. Combien de listes comportent exactement $${k}$ tirs réussis ?`, 'les tirs réussis'],
[`Un collier plat est un fil tendu sur lequel on enfile $${n}$ perles, de gauche à droite : $${k}$ perles dorées identiques et $${n - k}$ perles blanches identiques. Combien de motifs différents peut-on lire de gauche à droite ?`, 'les perles dorées']
]);
return exo({
title: 'Suites à deux issues', skill: 'Compter des mots écrits avec deux lettres', statement: s, answer: String(B(n, k)),
hint1: 'Une telle suite est connue dès qu\'on sait quelles places sont occupées par l\'une des deux issues.', hint2: `On choisit les places occupées par ${place} : $${k}$ places parmi $${n}$, sans ordre.`,
solution: `La suite est déterminée par les places occupées par ${place}. On choisit $${k}$ places parmi $${n}$, et l'ordre de ce choix ne compte pas :\n$$${bi(n, k)} = \\frac{${pr(n, k)}}{${pr(k, k)}} = ${B(n, k)}$$\n\nIl y en a $${B(n, k)}$.`,
fautes: [{ a: String(2 ** n), m: 'Tu as compté toutes les suites, sans tenir compte du nombre imposé.' }, { a: String(A(n, k)), m: 'Les éléments d\'une même sorte sont identiques : les échanger ne change pas la suite.' }, { a: String(n * k), m: M.prod }, { a: [String(k * (n - k)), String(F(n))], m: 'Pense aux places : lesquelles sont occupées par l\'une des deux issues ?' }]
});
},
() => {
const T0 = [
() => { const n = rnd(7, 15), k = rnd(2, 3), v = rnd(0, 1); return { t: `$${bi(n, k)} = ${bi(n, v ? n - k : n - k + 1)}$`, v: !!v, p: `Choisir $${k}$ éléments, c'est en laisser $${n - k}$ : $${bi(n, k)} = ${bi(n, n - k)}$.` }; },
() => { const n = rnd(5, 20), v = rnd(0, 1); return { t: `$${bi(n, 0)} = ${v}$`, v: !!v, p: 'Il y a une seule partie sans élément, la partie vide : ce coefficient vaut $1$.' }; },
() => { const n = rnd(5, 20), v = rnd(0, 1); return { t: `$${bi(n, 1)} = ${v ? n : 1}$`, v: !!v, p: `Il y a une partie à un élément pour chaque élément : ce coefficient vaut $${n}$.` }; },
() => { const n = rnd(7, 15), k = rnd(3, 4), v = rnd(0, 1); return { t: `$${bi(n, k - 1)} + ${bi(n, k)} = ${v ? bi(n + 1, k) : bi(2 * n, 2 * k - 1)}$`, v: !!v, p: `La relation de Pascal donne $${bi(n, k - 1)} + ${bi(n, k)} = ${bi(n + 1, k)}$.` }; },
() => { const n = rnd(6, 12), v = rnd(0, 1); return { t: `$${bi(n, 2)} = ${n * (n - 1) / (v ? 2 : 1)}$`, v: !!v, p: `$${bi(n, 2)} = \\dfrac{${n} \\times ${n - 1}}{2} = ${n * (n - 1) / 2}$.` }; },
() => { const n = rnd(5, 9), v = rnd(0, 1); return { t: `Un ensemble à $${n}$ éléments a $${v ? 2 ** n : n * n}$ parties.`, v: !!v, p: `Chaque élément est pris ou non : il y a $2^{${n}} = ${2 ** n}$ parties.` }; }
];
const l = cherche(() => melange(T0).slice(0, 4).map((f) => f()), (x) => x.some((y) => y.v) && x.some((y) => !y.v));
return multi({ titre: 'Coefficients binomiaux : vrai ou faux', competence: 'Utiliser les propriétés des coefficients binomiaux', sujet: 'Juger chaque affirmation, avec le moins de calculs possible.', question: 'Quelles affirmations sont vraies ?', propositions: l,
indice: 'Traduis chaque coefficient par une phrase : « nombre de façons de choisir… parmi… ».', indice2: 'Pense à la symétrie, à la relation de Pascal et aux petites valeurs de $k$.' });
}
],
3: [
() => {
const [k, a, b] = cherche(() => [rnd(3, 5), rnd(5, 12), rnd(5, 12)], ([x, y, z]) => y !== z && !(x === 4 && y === 9 && z === 6)), n = a + b, t = pick(['moins', 'plus', 'exact', 'deux']);
const [ctx, un, les, y1, unY] = pick([
[`Un club compte $${a}$ joueuses et $${b}$ joueurs. On choisit un groupe de $${k}$ personnes.`, 'une joueuse', 'joueuses', 'joueurs', 'un joueur'],
[`Une boîte contient $${a}$ piles usées et $${b}$ piles neuves, toutes numérotées. On prend $${k}$ piles en même temps.`, 'une pile usée', 'piles usées', 'piles neuves', 'une pile neuve'],
[`Une étagère porte $${a}$ bandes dessinées et $${b}$ revues, toutes différentes. On en emporte $${k}$.`, 'une bande dessinée', 'bandes dessinées', 'revues', 'une revue']
]), aucune = un.replace('une', 'aucune');
const X = {
moins: [`${bi(n, k)} - ${bi(b, k)}`, `Ce calcul retire du total les choix sans ${aucune}. Quels choix garde-t-il ?`],
plus: [`${bi(b, k)} + ${a} \\times ${bi(b, k - 1)}`, `Ce calcul réunit deux cas : ${aucune}, ou exactement ${un}.`],
exact: [`${bi(a, 2)} \\times ${bi(b, k - 2)}`, `Ce calcul compte les choix qui ont exactement deux ${les}.`],
deux: [`${bi(n, k)} - ${bi(a, k)} - ${bi(b, k)}`, 'Ce calcul retire du total les choix faits dans un seul des deux groupes.'],
double: [`${a} \\times ${bi(n - 1, k - 1)}`, `On choisit ${un}, puis on complète librement. Un choix qui contient deux ${les} est alors compté deux fois.`],
un: [`${a} \\times ${bi(b, k - 1)}`, `Ce calcul compte seulement les choix qui ont exactement ${un}.`],
somme: [`${bi(a, 2)} + ${bi(b, k - 2)}`, 'Les deux choix se suivent pour former un même groupe : on ne les additionne pas.'],
reste: [`${bi(a, 2)} \\times ${bi(n - 2, k - 2)}`, `Les derniers éléments sont pris parmi tous ceux qui restent : il peut y avoir plus de deux ${les}.`],
autre: [`${bi(n, k)} - ${bi(a, k)}`, `Ce calcul retire seulement les choix formés uniquement de ${les}. Quels choix garde-t-il ?`],
fois: [`${bi(b, k)} \\times ${a} \\times ${bi(b, k - 1)}`, 'Ce calcul multiplie deux cas qui ne peuvent pas se produire ensemble.'],
paire: [`${a} \\times ${b} \\times ${bi(n - 2, k - 2)}`, 'On choisit un élément de chaque groupe, puis on complète librement : un même choix est compté plusieurs fois.']
};
const cond = { moins: `au moins ${un}`, plus: `au plus ${un}`, exact: `exactement deux ${les}`, deux: `au moins ${un} et au moins ${unY}` }[t];
const faux = { moins: ['double', ...melange(['un', 'autre', 'plus', 'deux'])], plus: melange(['un', 'fois', 'moins', 'double', 'autre']), exact: melange(['somme', 'reste', 'moins', 'un']), deux: ['paire', ...melange(['moins', 'autre', 'un'])] }[t];
return qcm({
title: 'Traduire une condition par un calcul', skill: 'Dénombrer avec une condition',
statement: `${ctx}\n\nOn compte les choix qui contiennent **${cond}**. Quel calcul convient ?`, bon: `$${X[t][0]}$`, faux: faux.map((f) => [`$${X[f][0]}$`, X[f][1]]),
hint1: 'Pour chaque calcul, imagine un choix précis. Est-il compté une fois, plusieurs fois, ou jamais ?', hint2: { moins: 'Quel est le contraire de « au moins un » ?', plus: '« Au plus un » réunit deux cas séparés : lesquels ?', exact: 'Il faut choisir dans un groupe, puis compléter avec l\'autre groupe seulement.', deux: 'Quels choix ne conviennent pas ? Il y en a deux sortes, qui ne se recoupent pas.' }[t],
solution: { moins: `Le contraire est « aucune ». Au total, il y a $${bi(n, k)}$ choix, dont $${bi(b, k)}$ pris uniquement parmi les ${y1}.`, plus: `Deux cas disjoints. Aucune : $${bi(b, k)}$ choix. Exactement une : $${a} \\times ${bi(b, k - 1)}$ choix. On additionne.`,
exact: `On choisit $2$ éléments parmi les $${a}$ ${les}, puis on complète avec $${k - 2}$ des $${b}$ ${y1}. Ces choix se suivent : on multiplie.`, deux: `On retire du total les choix formés uniquement de ${les}, et ceux formés uniquement de ${y1}. Ces deux cas sont disjoints.` }[t] + `\n\nLe calcul est $${X[t][0]}$.`
});
},
() => {
const t = pick(['cote', 'sep', 'bout']), n = rnd(5, 8, t === 'bout' ? [] : [6]), [P, Q] = prenoms(2);
const [ctx, qui, act, pres] = pick([
[`$${n}$ amis, dont ${P.nom} et ${Q.nom}, s'assoient en ligne sur un banc.`, [P.nom, Q.nom], 'placements', 'côte à côte'],
[`On range $${n}$ livres différents sur une étagère. Parmi eux se trouvent un atlas et un dictionnaire.`, ['l\'atlas', 'le dictionnaire'], 'rangements', 'côte à côte'],
[`On passe $${n}$ chansons différentes l'une après l'autre. Parmi elles se trouvent un slow et un rock.`, ['le slow', 'le rock'], 'ordres de passage', 'l\'un à côté de l\'autre']
]);
const [u, v] = qui, U = u[0].toUpperCase() + u.slice(1), c = 2 * F(n - 1), V = { cote: c, sep: F(n) - c, bout: 2 * F(n - 2) }[t];
const cond = { cote: `mettent ${u} et ${v} ${pres}`, sep: `ne mettent pas ${u} et ${v} ${pres}`, bout: `mettent ${u} et ${v} aux deux extrémités` }[t];
return exo({
title: 'Voisins, séparés ou aux extrémités', skill: 'Dénombrer des permutations avec une contrainte', statement: `${ctx} Combien ${act[0] === 'o' ? 'd\'' : 'de '}${act} ${cond} ?`, answer: String(V),
hint1: { cote: 'Colle les deux éléments pour n\'en faire qu\'un seul bloc.', sep: 'Compte plutôt les cas où les deux éléments se touchent.', bout: 'Place d\'abord les deux éléments imposés.' }[t],
hint2: { cote: `Il y a $${n - 1}$ objets à ranger, le bloc compris. À l'intérieur du bloc, il reste un choix.`, sep: `Il y a $${n}! = ${nb(F(n))}$ ${act} au total. Les deux voisins forment un bloc : on range alors $${n - 1}$ objets.`, bout: `Il y a $2$ façons d'occuper les deux extrémités. Il reste $${n - 2}$ places à remplir.` }[t],
solution: { cote: `On colle ${u} et ${v}. On range alors $${n - 1}$ objets : $${n - 1}! = ${nb(F(n - 1))}$ façons.\n\nDans le bloc, il y a $2$ ordres possibles. Il y a donc $2 \\times ${nb(F(n - 1))} = ${nb(V)}$ ${act}.`,
sep: `On compte les cas contraires : ${u} et ${v} se touchent. On colle les deux et on range $${n - 1}$ objets, avec $2$ ordres dans le bloc : $2 \\times ${n - 1}! = ${nb(c)}$.\n\nAu total, il y a $${n}! = ${nb(F(n))}$ ${act}. Il en reste $${nb(F(n))} - ${nb(c)} = ${nb(V)}$.`,
bout: `${U} occupe l'une des deux extrémités ($2$ choix), et l'autre place est alors imposée.\n\nOn range les $${n - 2}$ autres : $${n - 2}! = ${nb(F(n - 2))}$ façons. Il y a donc $2 \\times ${nb(F(n - 2))} = ${nb(V)}$ ${act}.` }[t],
fautes: [...(t === 'cote' ? [{ a: String(F(n - 1)), m: 'Tu as bien formé un bloc. Vérifie l\'ordre des deux éléments à l\'intérieur.' }, { a: String(F(n) - c), m: 'Ce nombre compte les cas où les deux éléments ne se touchent pas.' }, { a: String(2 * F(n)), m: 'Ce nombre dépasse le total de tous les rangements. Un bloc compte pour un seul objet.' }]
: t === 'sep' ? [{ a: String(F(n) - F(n - 1)), m: 'Vérifie ce que tu retires : les deux voisins peuvent être dans un ordre ou dans l\'autre.' }, { a: String(c), m: 'Ce nombre compte les cas où les deux éléments se touchent.' }, { a: String(F(n - 1)), m: 'Ce nombre compte les rangements d\'un bloc avec les autres éléments, pour un seul ordre dans le bloc.' }]
: [{ a: String(F(n - 2)), m: 'Tu as rangé les autres éléments. Qui est à gauche, et qui est à droite ?' }, { a: String(c), m: 'Ce nombre correspond à deux voisins. Ici, les deux éléments occupent les bouts de la ligne.' }]),
{ a: String(F(n)), m: 'C\'est le nombre total de rangements. Il reste à tenir compte de la condition.' }, ...(t === 'sep' ? [] : [{ a: String(2 * n), m: 'Tu as oublié de ranger les autres éléments : leurs places peuvent changer aussi.' }])]
});
},
() => {
const t = pick(['pow', 'arr', 'comb', 'mult', 'trois']), n = t === 'trois' ? rnd(6, 9) : rnd(5, 12), sim = (z, h, ok) => { let k = 0; for (let i = 0; i < z; i++) for (let j = h(i); j < z; j++) if (ok(i, j)) k++; return k; };
const f = (z, x = t) => ({ pow: z * z, arr: z * (z - 1), comb: sim(z, (i) => i + 1, () => true), mult: sim(z, (i) => i, () => true), trois: B(z, 3) }[x]);
const L0 = { pow: ['    for j in range(n):', '        c = c + 1'], arr: ['    for j in range(n):', '        if i != j:', '            c = c + 1'], comb: ['    for j in range(i+1, n):', '        c = c + 1'], mult: ['    for j in range(i, n):', '        c = c + 1'], trois: ['    for j in range(i+1, n):', '        for k in range(j+1, n):', '            c = c + 1'] }[t];
const V = f(n), quoi = { pow: `tous les couples $(i ; j)$ : $${n}^2`, arr: `les couples $(i ; j)$ avec $i \\neq j$ : $${n} \\times ${n - 1}`, comb: `les couples $(i ; j)$ avec $i < j$, donc les parties à deux éléments : $${bi(n, 2)}`, mult: `les couples $(i ; j)$ avec $i \\leqslant j$. Il y en a $${bi(n, 2)}$ avec $i < j$, et $${n}$ avec $i = j$ : $${bi(n, 2)} + ${n}`, trois: `les triplets $(i ; j ; k)$ avec $i < j < k$, donc les parties à trois éléments : $${bi(n, 3)}` }[t];
const E = { pow: 'Tu as compté tous les couples. Regarde où commence la seconde boucle, et s\'il y a une condition.', arr: 'Tu as compté les couples de nombres différents, dans les deux ordres. Le programme fait-il cela ?', comb: 'Tu as compté les couples où $i$ est plus petit que $j$. Quels couples le programme compte-t-il ?' };
return exo({
title: 'Ce que compte un programme', skill: 'Interpréter un programme de dénombrement', statement: `Quel nombre ce programme affiche-t-il ?${programme([`n = ${n}`, 'c = 0', 'for i in range(n):', ...L0, 'print(c)'], 'python')}`, answer: String(V),
hint1: 'Quels couples $(i ; j)$ font avancer le compteur ? Écris-les pour une petite valeur de $n$, par exemple $n = 3$.'.replace('couples $(i ; j)$', t === 'trois' ? 'triplets $(i ; j ; k)$' : 'couples $(i ; j)$').replace(/\$n = 3\$|n = 3/, t === 'trois' ? '$n = 4$' : '$n = 3$'),
hint2: { pow: 'Les deux boucles sont indépendantes : pour chaque valeur de $i$, combien de valeurs de $j$ ?', arr: 'Pour chaque valeur de $i$, une seule valeur de $j$ est refusée.', comb: 'On a toujours $i < j$ : chaque groupe de deux nombres est rencontré une seule fois.', mult: 'On a toujours $i \\leqslant j$ : sépare le cas $i < j$ et le cas $i = j$.', trois: 'On a toujours $i < j < k$ : chaque groupe de trois nombres est rencontré une seule fois.' }[t],
solution: `Les variables prennent leurs valeurs de $0$ à $${n - 1}$, soit $${n}$ valeurs.\n\nLe compteur compte ${quoi} = ${V}$.\n\nLe programme affiche $${V}$.`,
fautes: [...(t === 'trois' ? [{ a: String(n ** 3), m: 'Tu as compté tous les triplets. Regarde où commencent la deuxième et la troisième boucle.' }, { a: String(A(n, 3)), m: 'Tu as compté les triplets de nombres différents, dans tous les ordres. Le programme fait-il cela ?' }, { a: String(B(n, 2)), m: 'Tu as tenu compte de deux boucles seulement.' + ' La troisième compte aussi.' }]
: ['pow', 'arr', 'comb'].filter((x) => x !== t).map((x) => ({ a: String(f(n, x)), m: E[x] }))), { a: [...(t === 'mult' ? [] : [String(f(n - 1))]), ...(t === 'comb' ? [] : [String(f(n + 1))])], m: 'Vérifie les bornes : avec range(n), la variable va de $0$ à $n - 1$ et prend $n$ valeurs.' }, { a: String(n), m: 'Tu as compté les tours de la première boucle. À chaque tour, la boucle intérieure recommence.' }]
});
},
() => ordre({
titre: 'Démonstration par dénombrement à reconstituer', competence: 'Rédiger une démonstration par dénombrement', redaction: true,
...pick([
{ sujet: 'Soit $E$ un ensemble à $n$ éléments et $1 \\leqslant k \\leqslant n - 1$. On veut démontrer la relation de Pascal par dénombrement.', etapes: ['On fixe un élément $a$ de $E$.', 'On sépare les parties à $k$ éléments de $E$ en deux cas disjoints : celles qui contiennent $a$, puis les autres.', 'Dans le premier cas, on complète $a$ avec $k - 1$ des $n - 1$ autres éléments : $\\binom{n-1}{k-1}$ parties.', 'Dans le second cas, on choisit les $k$ éléments sans prendre $a$ : $\\binom{n-1}{k}$ parties.', 'On additionne les deux nombres obtenus : le total est $\\binom{n}{k}$.'], retenir: 'Fixer un élément permet de séparer les parties en deux cas disjoints.', indice: 'De quel élément parlent les deux cas ?' },
{ sujet: 'Soit $E$ un ensemble à $n$ éléments. On veut démontrer que $E$ a $2^n$ parties.', etapes: ['On numérote les éléments de $E$, de $1$ à $n$.', 'À chaque partie, on associe une liste de $n$ chiffres : le chiffre de rang $i$ est $1$ si l\'élément numéro $i$ est pris, et $0$ sinon.', 'Chaque liste ainsi formée vient d\'une partie et d\'une seule : il y a autant de listes que de parties.', 'Le principe multiplicatif donne le nombre de ces listes, donc aussi celui des parties : $2^n$.'], retenir: 'On compte des listes de $0$ et de $1$ à la place des parties.', indice: 'Pour coder une partie par une liste, que faut-il avoir fait avant ?' },
{ sujet: 'Soit $E$ un ensemble à $n$ éléments. On veut démontrer que $\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}$.', etapes: ['On va compter de deux façons les listes de $k$ éléments différents de $E$.', 'Première façon : on choisit les éléments l\'un après l\'autre, ce qui donne $\\frac{n!}{(n-k)!}$ listes.', 'Seconde façon : on choisit d\'abord les $k$ éléments, sans ordre, puis on les range, ce qui donne $\\binom{n}{k} \\times k!$ listes.', 'Les deux résultats comptent les mêmes listes : ils sont égaux.', 'On divise les deux membres de cette égalité par $k!$ et on obtient la formule.'], retenir: 'Chaque partie à $k$ éléments donne $k!$ listes.', indice: 'La démonstration annonce d\'abord ce que l\'on va compter deux fois.' },
{ sujet: 'On sait qu\'un ensemble $E$ à $n$ éléments a $2^n$ parties. On veut en déduire la valeur de la somme $\\binom{n}{0} + \\binom{n}{1} + \\dots + \\binom{n}{n}$.', etapes: ['On classe les parties de $E$ selon leur nombre d\'éléments $k$, de $0$ à $n$.', 'La classe numéro $k$ contient $\\binom{n}{k}$ parties.', 'Une partie est dans une seule classe : on additionne donc ces nombres pour obtenir le nombre total de parties.', 'Or ce total est connu : c\'est $2^n$. La somme est donc égale à $2^n$.'], retenir: 'Classer des objets par taille, puis additionner, c\'est utiliser le principe additif.', indice: 'De quelles classes parle-t-on ?' }
])
})
],
4: [
() => {
const t = pick(['paire', 'couple', 'diag', 'parties']), n = t === 'parties' ? rnd(5, 10) : rnd(7, 30, [10, 13, 14]);
const V = { paire: n * (n - 1) / 2, couple: n * (n - 1), diag: n * (n - 3) / 2, parties: 2 ** n - 1 }[t];
const [s, u] = pick({
paire: [[`À la fin d'une réunion, chaque personne a échangé une seule poignée de main avec chacune des autres. On a compté $${V}$ poignées de main. Combien de personnes étaient présentes ?`, 'personnes'], [`Dans un tournoi d'échecs, chaque participant joue une seule partie contre chacun des autres. Il y a eu $${V}$ parties. Combien y avait-il de participants ?`, 'participants'], [`On place des points sur un cercle et on trace tous les segments qui les joignent deux à deux. On obtient $${V}$ segments. Combien de points a-t-on placés ?`, 'points']],
couple: [[`Sur une ligne de train, un billet porte le nom de la gare de départ et celui de la gare d'arrivée, toujours différentes. Il existe $${V}$ billets différents. Combien la ligne a-t-elle de gares ?`, 'gares'], [`Dans un championnat, chaque équipe reçoit une fois chacune des autres. Il y a $${V}$ matchs en tout. Combien d'équipes participent ?`, 'équipes'], [`Dans un groupe d'amis, chacun envoie une carte à chacun des autres. On compte $${V}$ cartes envoyées. Combien sont-ils ?`, 'amis']],
diag: [[`Un polygone convexe a $${V}$ diagonales. Combien a-t-il de côtés ?`, 'côtés']],
parties: [[`Un glacier permet de mélanger autant de parfums différents que l'on veut, avec au moins un parfum. Il annonce $${nb(V)}$ mélanges possibles. Combien a-t-il de parfums ?`, 'parfums'], [`Un panneau porte des lampes différentes. Un signal est formé des lampes allumées, et il y en a au moins une. On peut former $${nb(V)}$ signaux. Combien le panneau a-t-il de lampes ?`, 'lampes']]
}[t]);
const eq = { paire: ['Chaque liaison est une paire', `\\dfrac{n(n-1)}{2} = ${V}`, 1, 2 * V], couple: ['L\'ordre compte : on compte des couples d\'éléments différents', `n(n-1) = ${V}`, 1, V], diag: ['On compte les segments entre deux sommets, puis on retire les $n$ côtés', `\\dfrac{n(n-1)}{2} - n = ${V}`, 3, 2 * V] }[t];
const D = eq && eq[2] ** 2 + 4 * eq[3], autre = t === 'paire' ? (1 + Math.sqrt(1 + 4 * V)) / 2 : t === 'couple' ? (1 + Math.sqrt(1 + 8 * V)) / 2 : t === 'diag' ? (1 + Math.sqrt(1 + 8 * V)) / 2 : 0;
return exo({
title: 'Retrouver un effectif', skill: 'Traduire un dénombrement par une équation', statement: s, answer: String(n),
hint1: `Note $n$ le nombre ${/^[aeiouéê]/.test(u) ? 'd\'' : 'de '}${u}. Avec $n = 4$, quel nombre obtiendrait-on à la place de $${nb(V)}$ ? Généralise ensuite.`, hint2: t === 'parties' ? 'Chaque élément est pris ou non. Un seul des cas est exclu : lequel ?' : `On obtient l'équation $${eq[1]}$.`,
solution: t === 'parties' ? `Chaque élément est pris ou non : il y a $2^n$ choix. On retire celui où rien n'est pris : $2^n - 1 = ${nb(V)}$, donc $2^n = ${nb(V + 1)}$.\n\nOr $2^{${n}} = ${nb(V + 1)}$. Il y a donc $${n}$ ${u}.`
: `Soit $n$ le nombre ${/^[aeiouéê]/.test(u) ? 'd\'' : 'de '}${u}. ${eq[0]} : $${eq[1]}$.\n\nOn obtient $n^2 - ${eq[2] === 1 ? '' : eq[2]}n - ${eq[3]} = 0$. Le discriminant est $${D} = ${Math.sqrt(D)}^2$. Les solutions sont $${n}$ et $${eq[2] - n}$.\n\nUn effectif est positif : il y a $${n}$ ${u}.`,
fautes: [...(Number.isInteger(autre) && autre ? [{ a: String(autre), m: t === 'diag' ? 'Tu as compté aussi les côtés du polygone. Une diagonale joint deux sommets qui ne se suivent pas.' : 'Vérifie si chaque liaison est comptée une fois ou deux fois.' }] : []),
...(eq ? [{ a: String(eq[2] - n), m: 'Un effectif ne peut pas être négatif : regarde l\'autre solution de l\'équation.' }] : []),
{ a: [String(n - 1), String(n + 1)], m: t === 'parties' ? 'Compare avec les puissances de $2$. As-tu bien tenu compte du choix vide ?' : t === 'diag' ? 'Reprends avec un petit polygone, par exemple un hexagone : combien de diagonales partent d\'un sommet ?' : 'Vérifie avec un petit effectif, par exemple $4$ : combien de liaisons partent de chacun ?' }]
});
},
() => {
const t = pick(['par', 'evite']), [a, b, x, y] = cherche(() => [rnd(3, 6), rnd(3, 5), rnd(1, 5), rnd(1, 4)], ([p, q, r, s]) => r < p && s < q && !(p === 5 && q === 3) && !(p === 4 && s === 2 && q === 2) && B(p + q, p) !== 2 * B(r + s, r) * B(p + q - r - s, p - r) && B(r + s, r) !== B(p + q - r - s, p - r));
const m = B(x + y, x), k = B(a + b - x - y, a - x), tot = B(a + b, a), V = t === 'par' ? m * k : tot - m * k, u = Math.min(48, 270 / a), P = (i, j) => [i * u, (b - j) * u];
let g = ''; for (let i = 0; i <= a; i++) g += L(...P(i, 0), ...P(i, b), { c: C.gris, w: 1.2 }); for (let j = 0; j <= b; j++) g += L(...P(0, j), ...P(a, j), { c: C.gris, w: 1.2 });
g += point(P(0, 0)) + point(P(a, b)) + point(P(x, y), t === 'par' ? C.bleu : C.rouge) + nom(P(0, 0), 'O', P(1, 1)) + nom(P(a, b), 'B', P(a - 1, b - 1)) + T(P(x, y)[0] + 13, P(x, y)[1] - 9, 'K', { t: 16, g: 700, c: t === 'par' ? C.bleu : C.rouge });
const p = prenom();
return exo({
title: 'Chemins et point de passage', skill: 'Décomposer un dénombrement de chemins',
statement: `${p.nom} va de $O(0 ; 0)$ à $B(${a} ; ${b})$ en suivant les lignes du quadrillage, toujours d'une unité vers la droite ou vers le haut.${fig(`Quadrillage de ${a} unités de large et ${b} de haut. O(0 ; 0) est en bas à gauche, B(${a} ; ${b}) en haut à droite. Le point K a pour coordonnées (${x} ; ${y}).`, g)}${t === 'par' ? `${p.nom} veut passer par $K(${x} ; ${y})$.` : `Des travaux empêchent de passer par $K(${x} ; ${y})$.`} Combien de chemins sont possibles ?`, answer: String(V),
hint1: t === 'par' ? 'Découpe le chemin en deux morceaux : avant $K$, puis après $K$.' : 'Compte tous les chemins, puis ceux qui ne conviennent pas.', hint2: `De $O$ à $K$, il y a $${x + y}$ pas, dont $${x}$ vers la droite : $${bi(x + y, x)} = ${m}$ chemins.`,
solution: `• De $O$ à $K$ : $${bi(x + y, x)} = ${m}$ chemins.\n• De $K$ à $B$ : $${a + b - x - y}$ pas, dont $${a - x}$ vers la droite, soit $${bi(a + b - x - y, a - x)} = ${k}$ chemins.\n\nCes choix se suivent : $${m} \\times ${k} = ${m * k}$ chemins passent par $K$.` + (t === 'par' ? '' : `\n\nAu total, il y a $${bi(a + b, a)} = ${tot}$ chemins. Il en reste $${tot} - ${m * k} = ${V}$ qui évitent $K$.`),
fautes: [{ a: String(t === 'par' ? tot - m * k : m * k), m: t === 'par' ? 'Ce nombre compte les chemins qui évitent $K$. Relis la question.' : 'Ce nombre compte les chemins qui passent par $K$. Relis la question.' }, { a: String(tot), m: 'C\'est le nombre de tous les chemins de $O$ à $B$. Il reste à tenir compte du point $K$.' },
{ a: String(t === 'par' ? m + k : tot - m - k), m: 'Tu as additionné les nombres de chemins des deux morceaux. Chaque début se prolonge par chaque fin.' }, { a: [...new Set([m, k])].map(String), m: 'Tu as compté un seul morceau du trajet, avant ou après $K$.' }]
});
},
() => {
const t = pick(['nom', 'sans', 'inegal', 'trois']), nomme = t === 'trois' && rnd(0, 1) === 1, m = t === 'trois' ? (nomme ? rnd(2, 3) : rnd(3, 4)) : rnd(3, 6, t === 'nom' ? [5] : []), d = rnd(1, 2), n = t === 'inegal' ? 2 * m + d : t === 'trois' ? 3 * m : 2 * m, c = B(n, m);
const [qui, le] = pick([['élèves', 'un exposé'], ['joueurs', 'un entraînement'], ['randonneurs', 'une course d\'orientation'], ['bénévoles', 'une collecte']]);
const V = t === 'nom' || t === 'inegal' ? c : t === 'sans' ? c / 2 : c * B(2 * m, m) / (nomme ? 1 : 6);
const suiteE = { nom: `On forme une équipe rouge et une équipe bleue de $${m}$ personnes chacune.`, sans: `On forme deux équipes de $${m}$ personnes, sans nom ni rôle : seule compte la composition des équipes.`, inegal: `On forme une équipe de $${m}$ personnes et une équipe de $${m + d}$ personnes.`,
trois: nomme ? `On forme trois équipes de $${m}$ personnes : la rouge, la bleue et la verte.` : `On forme trois équipes de $${m}$ personnes, sans nom ni rôle : seule compte la composition des équipes.` }[t];
return exo({
title: 'Partager un groupe en équipes', skill: 'Éviter de compter plusieurs fois le même résultat', statement: `On répartit $${n}$ ${qui} pour ${le}. ${suiteE} Chaque personne est dans une seule équipe. Combien y a-t-il de répartitions ?`, answer: String(V),
hint1: 'Choisis une première équipe. Que deviennent les autres personnes ? Demande-toi ensuite si échanger deux équipes entières donne une autre répartition.', hint2: t === 'trois' ? `On choisit une équipe, $${bi(n, m)}$ façons, puis une deuxième parmi les $${2 * m}$ personnes restantes.` : `Choisir $${m}$ personnes parmi $${n}$ : $${bi(n, m)} = ${c}$ façons. Une même répartition est-elle comptée une ou plusieurs fois ?`,
solution: { nom: `On choisit l'équipe rouge : $${bi(n, m)} = ${c}$ façons. Les autres forment l'équipe bleue.\n\nÉchanger les deux équipes change les couleurs, donc la répartition : rien n'est compté deux fois. Il y a $${c}$ répartitions.`, sans: `On choisit une équipe : $${bi(n, m)} = ${c}$ façons. Les autres forment la seconde équipe.\n\nLes équipes n'ont pas de nom. Choisir un groupe ou choisir les personnes restantes donne la même répartition : chacune est comptée deux fois. Il y a $${c} \\div 2 = ${V}$ répartitions.`,
inegal: `On choisit l'équipe de $${m}$ personnes : $${bi(n, m)} = ${c}$ façons. Les autres forment l'équipe de $${m + d}$.\n\nLes équipes n'ont pas la même taille : on ne peut pas les échanger, et rien n'est compté deux fois. Il y a $${c}$ répartitions.`,
trois: `On choisit une équipe, puis une deuxième ; les autres forment la troisième : $${bi(n, m)} \\times ${bi(2 * m, m)} = ${c} \\times ${B(2 * m, m)} = ${nb(c * B(2 * m, m))}$.\n\n` + (nomme ? `Les équipes ont un nom : échanger deux équipes change la répartition. Il y a $${nb(V)}$ répartitions.` : `Les équipes n'ont pas de nom. On peut les ranger de $3! = 6$ façons : chaque répartition est comptée $6$ fois. Il y a $${nb(c * B(2 * m, m))} \\div 6 = ${nb(V)}$ répartitions.`) }[t],
fautes: [...(t === 'nom' ? [{ a: String(c / 2), m: 'Tu as divisé par $2$. Échanger les deux équipes change-t-il qui porte quelle couleur ?' }, { a: String(2 * c), m: 'Choisir une équipe fixe aussi l\'autre : ce choix ne se fait qu\'une fois.' }] : t === 'sans' ? [{ a: String(c), m: 'Prends une répartition précise. En choisissant une équipe, de combien de façons peux-tu l\'obtenir ?' }]
: t === 'inegal' ? [...(c % 2 ? [] : [{ a: String(c / 2), m: 'Tu as divisé par $2$. Ici, peut-on échanger les deux équipes ?' }]), { a: String(2 * c), m: 'Choisir une équipe fixe aussi l\'autre : ce choix ne se fait qu\'une fois.' }]
: nomme ? [...(m === 2 ? [] : [{ a: String(V / 6), m: 'Tu as divisé par $3!$. Échanger deux équipes change-t-il qui porte quelle couleur ?' }]), { a: String(c), m: 'Tu as choisi une équipe. Il reste à partager les autres personnes en deux équipes.' }] : [{ a: String(6 * V), m: 'Prends une répartition précise. Dans combien d\'ordres peux-tu choisir ses équipes ?' }, { a: String(2 * V), m: 'De combien de façons peut-on ranger les équipes d\'une même répartition ?' }, { a: String(c), m: 'Tu as choisi une équipe. Il reste à partager les autres personnes en deux équipes.' }]),
{ a: String(A(n, m)), m: 'L\'ordre des personnes dans une équipe ne compte pas.' }, ...(t === 'inegal' ? [] : [{ a: String(F(n)), m: 'Tu as rangé toutes les personnes. Dans une équipe, l\'ordre ne compte pas.' }])]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["TS3"] = "e7edd9";
