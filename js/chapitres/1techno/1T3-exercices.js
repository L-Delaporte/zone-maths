// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/generators1T8.js, js/complementsLycee.js, js/familles/1T1.js, js/familles/1T2.js, js/familles/1T3.js, js/familles/1T4.js, js/familles/1T5.js, js/familles/1T6.js, js/familles/1T7.js, js/familles/1T8.js : ne pas modifier.
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_pct(x, d = 2) { return `${this.dec(x, d)}\\,\\%`; },
_1T3_sub(a, b, c, k) {
const parts = [];
const push = (v, body) => { if (v) parts.push({ neg: v < 0, txt: body(Math.abs(v)) }); };
push(a, (v) => (v === 1 ? `${k}^2` : `${v} \\times ${k}^2`));
push(b, (v) => (v === 1 ? `${k}` : `${v} \\times ${k}`));
push(c, (v) => `${v}`);
return parts.map((p, i) => (i === 0 ? (p.neg ? '-' : '') + p.txt : `${p.neg ? '-' : '+'} ${p.txt}`)).join(' ');
},
_1T3_terms(L) { return L.map((x) => `$${this.dec(x, 4)}$`).join(', '); },
gen_1T3(tier) {
const T = '1T3';
const N = (x) => this.dec(x, 4);
const I = (x) => this._int(x);
const P = (x) => this._pct(x);
const VAL = this._VAL;
const RNG = 'Saisir le rang (un entier naturel).';
const fam = this.randInt(0, 2);
if (tier === 1) {
if (fam === 0) {
const u0 = this.randInt(-10, 20);
const r = this.randNonZero(-6, 9);
const k = this.randInt(4, 15);
const res = u0 + k * r;
return this._xa([String(res), VAL], T, 1, 'Terme d\'une suite arithmétique',
'Calculer un terme d\'une suite arithmétique',
`$(u_n)$ est la suite arithmétique de premier terme $u_0 = ${u0}$ et de raison $${r}$. Calculer $u_{${k}}$.`,
`$${res}$`,
[`$${u0 + (k - 1) * r}$`, `$${u0 + (k + 1) * r}$`, `$${u0 * k + r === res ? res + 2 : u0 * k + r}$`],
'Pour une suite arithmétique de raison $r$ : $u_n = u_0 + n \\times r$.',
`Ici $u_{${k}} = ${u0} + ${k} \\times ${r < 0 ? `(${r})` : r}$.`,
`$u_{${k}} = u_0 + ${k} \\times r = ${u0} + ${k} \\times ${r < 0 ? `(${r})` : r} = ${u0} ${k * r < 0 ? '-' : '+'} ${Math.abs(k * r)} = ${res}$.`
);
}
if (fam === 1) {
const half = Math.random() < 0.3;
const q = half ? 0.5 : this.randChoice([2, 3]);
const k = half ? this.randInt(2, 5) : q === 2 ? this.randInt(3, 7) : this.randInt(2, 5);
const u0 = half ? this.randChoice([64, 96, 160, 320, 480]) : this.randChoice([1, 2, 3, 5, 10]);
const res = u0 * q ** k;
return this._xa([this.decText(res), VAL], T, 1, 'Terme d\'une suite géométrique',
'Calculer un terme d\'une suite géométrique',
`$(u_n)$ est la suite géométrique de premier terme $u_0 = ${u0}$ et de raison $${N(q)}$. Calculer $u_{${k}}$.`,
`$${N(res)}$`,
[`$${N(u0 * q ** (k - 1))}$`, `$${N(u0 + k * q)}$`, `$${N(u0 * q * k)}$`],
'Pour une suite géométrique de raison $q$ : $u_n = u_0 \\times q^n$.',
`Ici $u_{${k}} = ${u0} \\times ${N(q)}^{${k}}$.`,
`$u_{${k}} = u_0 \\times q^{${k}} = ${u0} \\times ${N(q)}^{${k}} = ${half ? `\\frac{${u0}}{2^{${k}}} = \\frac{${u0}}{${2 ** k}}` : `${u0} \\times ${N(q ** k)}`} = ${N(res)}$.`
);
}
if (Math.random() < 0.5) {
const a = this.randChoice([2, 3, -2]);
const b = this.randNonZero(-5, 5);
const u0 = this.randChoice([-3, -2, -1, 0, 1, 2, 3, 4].filter((x) => a * x + b !== x));
const u1 = a * u0 + b; const u2 = a * u1 + b; const u3 = a * u2 + b;
const k = this.randChoice([2, 3]);
const res = k === 2 ? u2 : u3;
const bt = `${b < 0 ? '-' : '+'} ${Math.abs(b)}`;
return this._xa([String(res), VAL], T, 1, 'Suite définie par récurrence',
'Calculer les termes d\'une suite définie par récurrence',
`La suite $(u_n)$ est définie par $u_0 = ${u0}$ et, pour tout entier naturel $n$, $u_{n+1} = ${a === -1 ? '-' : a}u_n ${bt}$. Calculer $u_{${k}}$.`,
`$${res}$`,
[`$${k === 2 ? u1 : u2}$`, `$${k === 2 ? u3 : u3 + a}$`, `$${a * k + b === res ? res + 1 : a * k + b}$`],
'Une relation de récurrence donne chaque terme à partir du précédent : on calcule les termes un par un, à partir du premier.',
`Commence par $u_1 = ${a} \\times (${u0}) ${bt}$.`,
`$u_1 = ${a} \\times (${u0}) ${bt} = ${u1}$ ; $u_2 = ${a} \\times (${u1}) ${bt} = ${u2}$${k === 3 ? ` ; $u_3 = ${a} \\times (${u2}) ${bt} = ${u3}$` : ''}. Donc $u_{${k}} = ${res}$.`
);
}
const a = this.randNonZero(-3, 3); const b = this.randInt(-6, 6); const c = this.randNonZero(-9, 9);
const k = this.randInt(3, 8);
const res = a * k * k + b * k + c;
const ex = this.poly([[a, 'n^2'], [b, 'n'], [c, '']]);
return this._xa([String(res), VAL], T, 1, 'Suite définie explicitement',
'Calculer un terme d\'une suite définie explicitement',
`La suite $(u_n)$ est définie, pour tout entier naturel $n$, par $u_n = ${ex}$. Calculer $u_{${k}}$.`,
`$${res}$`,
[`$${a * 2 * k + b * k + c}$`, `$${a * (k - 1) ** 2 + b * (k - 1) + c}$`, `$${res + 2 * a * k + a + b}$`],
'Lorsque $u_n$ est donné en fonction de $n$, on obtient un terme en remplaçant $n$ par son rang, comme pour l\'image d\'un nombre par une fonction.',
`Remplace $n$ par $${k}$ dans l'expression : calcule d'abord le carré, puis les produits.`,
`$u_{${k}} = ${this._1T3_sub(a, b, c, k)} = ${res}$.`
);
}
if (tier === 2) {
if (fam === 0) {
const kind = this.randChoice(['ar', 'geo', 'ar', 'geo', 'ni', 'ni2']);
let L; let ans;
const QF = (x, y) => (y === 0 ? 'Infinity' : this.isDecimal(x / y, 2) ? N(x / y) : this.frac(x, y));
const r = this.randNonZero(-7, 9);
const q = this.randChoice([2, 3, 0.5]);
if (kind === 'ar') { const a = this.randInt(-5, 20); L = [0, 1, 2, 3].map((i) => a + i * r); ans = `arithmétique de raison $${r}$`; }
else if (kind === 'geo') { const a = q === 0.5 ? this.randChoice([16, 48, 80, 112]) : this.randChoice([1, 2, 3, 5]); L = [0, 1, 2, 3].map((i) => a * q ** i); ans = `géométrique de raison $${N(q)}$`; }
else if (kind === 'ni') { const a = this.randInt(1, 5); L = [0, 1, 2, 3].map((i) => (a + i) ** 2); ans = 'ni arithmétique ni géométrique'; }
else { const a = this.randInt(1, 9); const d = this.randInt(1, 4); L = [a, a + d, a + 3 * d, a + 6 * d]; ans = 'ni arithmétique ni géométrique'; }
const wr = [
`arithmétique de raison $${L[1] - L[0]}$`,
`géométrique de raison $${QF(L[1], L[0])}$`,
'ni arithmétique ni géométrique',
`arithmétique de raison $${L[0]}$`,
`géométrique de raison $${N(L[0])}$`,
`arithmétique de raison $${(L[1] - L[0]) + 1}$`
].filter((x, i, arr) => x !== ans && arr.indexOf(x) === i && !/Infinity|NaN/.test(x));
const diffs = L.slice(1).map((x, i) => x - L[i]);
const quots = L.slice(1).map((x, i) => (L[i] !== 0 ? QF(x, L[i]) : '?'));
const expl = kind === 'ar' ? `Les différences entre termes consécutifs valent toutes $${r}$ : on passe d'un terme au suivant en ajoutant $${r}$. Les premiers termes sont ceux d'une suite arithmétique de raison $${r}$.`
: kind === 'geo' ? `Les quotients de termes consécutifs valent tous $${N(q)}$ : on passe d'un terme au suivant en multipliant par $${N(q)}$. Les premiers termes sont ceux d'une suite géométrique de raison $${N(q)}$.`
: `Les différences successives valent ${diffs.map((x) => `$${x}$`).join(', ')} : elles ne sont pas constantes, donc la suite n'est pas arithmétique. Les quotients successifs valent ${quots.map((x) => `$${x}$`).join(', ')} : ils ne sont pas constants non plus, donc elle n'est pas géométrique.`;
return this._xa('keep', T, 2, 'Reconnaître une suite',
'Reconnaître une suite arithmétique ou géométrique',
`${L.every((x) => x > 0 && Number.isInteger(x)) && Math.random() < 0.75 ? `${this.randChoice(['On compte chaque semaine les pucerons présents sur un rosier', 'On relève chaque jour le nombre de messages reçus par un service client', 'On compte chaque matin les colis en attente dans un entrepôt', 'On note chaque mois le nombre de nouveaux inscrits dans une salle de sport', 'On relève chaque heure le nombre de personnes présentes dans un musée', 'On compte chaque samedi les vélos réparés par un atelier'])}. Les quatre premiers relevés, notés $u_0$, $u_1$, $u_2$ et $u_3$, sont, dans l'ordre : ${this._1T3_terms(L)}.` : `Les quatre premiers termes d'une suite $(u_n)$ sont ${this._1T3_terms(L)}.`} D'après ces termes, quelle est la nature de la suite ?`,
ans,
wr.slice(0, 3),
'Une suite est arithmétique lorsque la différence entre deux termes consécutifs est constante, géométrique lorsque leur quotient est constant.',
'Calcule $u_1 - u_0$, $u_2 - u_1$ et $u_3 - u_2$, puis, si besoin, les quotients $\\frac{u_1}{u_0}$, $\\frac{u_2}{u_1}$ et $\\frac{u_3}{u_2}$.',
expl
);
}
if (fam === 1) {
if (Math.random() < 0.5) {
const r = this.randNonZero(-8, 9);
const p = this.randInt(1, 6); const m = p + this.randInt(2, 6);
const up = this.randInt(-20, 40);
const um = up + (m - p) * r;
return this._xa([String(r), VAL], T, 2, 'Raison d\'une suite arithmétique',
'Déterminer la raison d\'une suite arithmétique',
`$(u_n)$ est une suite arithmétique telle que $u_{${p}} = ${up}$ et $u_{${m}} = ${um}$. Quelle est sa raison ?`,
`$${r}$`,
[`$${um - up}$`, `$${-r}$`, `$${r + 1}$`],
'Entre deux rangs, une suite arithmétique augmente d\'autant de fois la raison qu\'il y a de pas : $u_m - u_p = (m - p) \\times r$.',
`Il y a $${m} - ${p} = ${m - p}$ pas entre les deux termes donnés.`,
`$u_{${m}} - u_{${p}} = (${m} - ${p}) \\times r$, donc $${um} - (${up}) = ${m - p}r$, soit $${um - up} = ${m - p}r$ et $r = ${r}$.`
);
}
const q = this.randChoice([3, 4, 5, 6, 10]);
const u0 = this.randChoice([1, 2, 3, 4, 5, 6]);
const u2 = u0 * q * q;
return this._xa([String(q), VAL], T, 2, 'Raison d\'une suite géométrique',
'Déterminer la raison d\'une suite géométrique',
`$(u_n)$ est une suite géométrique de raison $q > 0$ telle que $u_0 = ${u0}$ et $u_2 = ${u2}$. Quelle est sa raison ?`,
`$${q}$`,
[`$${q * q}$`, `$${2 * q}$`, `$${q + 1}$`],
'Pour une suite géométrique : $u_2 = u_0 \\times q^2$.',
`On obtient $q^2 = ${u2} \\div ${u0}$.`,
`$u_2 = u_0 \\times q^2$, donc $q^2 = ${u2} \\div ${u0} = ${q * q}$. Comme $q > 0$, $q = ${q}$.`
);
}
const v = this.randInt(0, 2);
const opts = ['strictement croissante', 'strictement décroissante', 'constante', 'ni croissante ni décroissante'];
if (v === 0) {
const s = this.randChoice([1, 1, 1, -1, -1, -1, 0, 0]);
const r = s * this.randInt(1, 9);
const ans = opts[r > 0 ? 0 : r < 0 ? 1 : 2];
const forme = r ? this.randInt(0, 4) : this.randChoice([0, 2, 3, 3]);
let st; let why;
if (forme === 0) {
const m = Math.max(2, 2 - r) + this.randInt(0, 3); const p = m + r; const c = this.randInt(1, 6);
st = `La suite $(u_n)$ est définie, pour tout entier naturel $n$, par $u_n = ${p}(n + ${c}) - ${m}n$.`;
why = `On développe et on réduit : $u_n = ${p}n + ${p * c} - ${m}n = ${r ? `${this.poly([[r, 'n'], [p * c, '']])}` : p * c}$.`;
} else if (forme === 1) {
const a = this.randInt(-20, 30);
st = `La suite $(u_n)$ est définie, pour tout entier naturel $n$, par $u_n = ${a} ${r < 0 ? '-' : '+'} ${Math.abs(r) === 1 ? '' : Math.abs(r)}n$.`;
why = 'On lit la raison dans la forme $u_n = u_0 + nr$ : c\'est le nombre qui multiplie $n$.';
} else if (forme === 2) {
const p = this.randInt(1, 5); const e = this.randInt(2, 6); const up = this.randNonZero(-15, 40);
st = `$(u_n)$ est une suite arithmétique telle que $u_{${p}} = ${up}$ et $u_{${p + e}} = ${up + e * r}$.`;
why = `Entre ces deux termes, il y a $${e}$ pas : $r = \\frac{${up + e * r} - ${up < 0 ? `(${up})` : up}}{${e}} = ${r}$.`;
} else if (forme === 3) {
const [lieu, u, plus, moins, V, l = ''] = this.randChoice([['Une cuve contient', 'litres d\'eau', 'on y verse', 'on en prélève', [600, 800, 900], ' litres'], ['Un entrepôt contient', 'cartons', 'il en arrive', 'il en repart', [450, 700, 1000]], ['Un parc de location compte', 'vélos disponibles', 'on en rend', 'on en emprunte', [250, 300, 400]]]);
const b = this.randInt(12, 40); const x = b + Math.max(r, 0); const y = b + Math.max(-r, 0); const u0 = this.randChoice(V);
st = `${lieu} $${u0}$ ${u}. Chaque jour, ${plus} $${x}$${l} et ${moins} $${y}$${l}. On note $u_n$ la quantité au bout de $n$ jours, tant que ce rythme est possible.`;
why = `Chaque jour, la quantité change de $${x} - ${y} = ${r}$.`;
} else {
const a = this.randInt(-12, 25);
st = `La suite $(u_n)$ est définie par $u_0 = ${a}$ et, pour tout entier naturel $n$, $u_{n+1} = u_n ${r < 0 ? '-' : '+'} ${Math.abs(r)}$.`;
why = `Pour tout $n$, $u_{n+1} - u_n = ${r}$.`;
}
return this._xa('keep', T, 2, 'Variations d\'une suite arithmétique',
'Déterminer le sens de variation d\'une suite arithmétique',
`${st} Quel est ${forme === 3 ? 'le sens de variation de la suite $(u_n)$' : 'son sens de variation'} ?`,
ans,
opts.filter((x) => x !== ans),
'C\'est le signe de la raison qui donne le sens de variation d\'une suite arithmétique.',
'Cherche ce que l\'on ajoute pour passer d\'un terme au suivant. Ce nombre est-il positif, négatif ou nul ?',
`${why} La suite $(u_n)$ est arithmétique de raison $${r}$. ${r ? `Cette raison est strictement ${r > 0 ? 'positive' : 'négative'}, donc la suite est ${ans}.` : 'On ajoute $0$ à chaque pas : tous les termes sont égaux, la suite est constante.'}`
);
}
const forme = this.randChoice([0, 1, 2, 3, 3, 3, 4, 4, 4]);
const cas = this.randChoice([0, 0, 1, 1, 2, 2]);
let u0 = this.randChoice([2, 5, 10, 20, 100]);
let q; let raison; let st; let why = '';
if (forme < 2) {
q = this.randChoice([0.2, 0.5, 0.8, 0.9, 0.95, 1.05, 1.1, 1.2, 1.5, 3]); raison = N(q);
st = forme ? `La suite $(u_n)$ est définie, pour tout entier naturel $n$, par $u_n = ${u0} \\times ${raison}^n$.` : `La suite $(u_n)$ est définie par $u_0 = ${u0}$ et, pour tout entier naturel $n$, $u_{n+1} = ${raison}u_n$.`;
} else if (forme === 2) {
const [x, y] = this.randChoice([[2, 3], [3, 4], [4, 5], [5, 6], [7, 9], [3, 7]]); const haut = Math.random() < 0.5;
q = haut ? y / x : x / y; raison = haut ? `\\frac{${y}}{${x}}` : `\\frac{${x}}{${y}}`;
st = `La suite $(u_n)$ est définie par $u_0 = ${u0}$ et, pour tout entier naturel $n$, $u_{n+1} = ${raison}u_n$.`;
} else if (forme === 3) {
const [t1, t2] = this.randChoice([[[20, -10], [30, -20], [50, -30], [40, -25], [-10, 20], [-20, 30]], [[10, -10], [20, -20], [50, -40], [30, -25], [-10, 10], [-30, 40]], [[25, -20], [100, -50], [-20, 25]]][cas]);
const [quoi, unite, s1, s2, V] = this.randChoice(t1 > 0 ? [['le tarif d\'une nuit dans un gîte', '€', 'au printemps', 'à l\'automne', [80, 100]], ['le nombre de visiteurs quotidiens d\'un zoo', 'visiteurs', 'en avril', 'en novembre', [200, 400]], ['la fréquentation quotidienne d\'une piscine', 'personnes', 'en juin', 'en octobre', [400, 600]]] : [['le tarif d\'une nuit dans un gîte', '€', 'en janvier', 'en juillet', [80, 100]], ['le nombre d\'adhérents d\'un club', 'adhérents', 'en janvier', 'en septembre', [200, 400]], ['la fréquentation quotidienne d\'une piscine', 'personnes', 'en février', 'en juin', [400, 600]]]);
const evo = (t) => `${t > 0 ? 'augmente' : 'baisse'} de $${P(Math.abs(t))}$`; const c1 = 1 + t1 / 100; const c2 = 1 + t2 / 100;
u0 = this.randChoice(V); q = this._r(c1 * c2); raison = N(q);
st = `Chaque année, ${quoi} ${evo(t1)} ${s1}, puis ${evo(t2)} ${s2}. On note $u_0 = ${u0}$ sa valeur de départ (en ${unite}) et $u_n$ sa valeur au bout de $n$ années.`;
why = `En une année, on multiplie par $${N(c1)} \\times ${N(c2)} = ${raison}$. `;
} else {
const [x, y] = this.randChoice([[[3, 0.5], [2, 0.6], [5, 0.3], [4, 0.3], [10, 0.12]], [[2, 0.4], [4, 0.2], [5, 0.1], [3, 0.3], [10, 0.08]], [[2, 0.5], [4, 0.25], [5, 0.2], [10, 0.1], [1.25, 0.8]]][cas]);
q = this._r(x * y); raison = N(q);
st = `La suite $(u_n)$ est définie, pour tout entier naturel $n$, par $u_n = ${u0} \\times ${N(x)}^n \\times ${N(y)}^n$.`;
why = `$${N(x)}^n \\times ${N(y)}^n = (${N(x)} \\times ${N(y)})^n = ${raison}^n$. `;
}
const ans = opts[Math.abs(q - 1) < 1e-9 ? 2 : q > 1 ? 0 : 1];
return this._xa('keep', T, 2, 'Variations d\'une suite géométrique',
'Déterminer le sens de variation d\'une suite géométrique',
`${st} Quel est ${forme === 3 ? 'le sens de variation de la suite $(u_n)$' : 'son sens de variation'} ?`,
ans,
opts.filter((x) => x !== ans),
'Quand le premier terme est strictement positif, le sens de variation d\'une suite géométrique dépend de la position de la raison par rapport à $1$.',
forme === 3 ? 'Par quel nombre multiplie-t-on en une année entière ? Écris les deux coefficients multiplicateurs, puis leur produit.' : forme === 4 ? 'Regroupe les deux puissances en une seule, puis repère la raison.' : 'Repère le premier terme et la raison, puis compare la raison à $1$.',
`${why}$(u_n)$ est géométrique de premier terme $u_0 = ${u0} > 0$ et de raison $${raison}$. ${ans === opts[2] ? `On multiplie par $1$ à chaque pas : tous les termes sont égaux à $${u0}$, la suite est constante.` : `Comme $${raison} ${q > 1 ? '> 1' : '< 1'}$, chaque terme est ${q > 1 ? 'plus grand' : 'plus petit'} que le précédent : la suite est ${ans}.`}`
);
}
if (tier === 3) {
if (fam === 0) {
const up = Math.random() < 0.5;
if (up) {
const u0 = this.randChoice([150, 200, 250, 300, 400]);
const r = this.randChoice([12, 15, 18, 20, 25, 30, 35, 40]);
const S = u0 + r * this.randInt(6, 20) + this.randInt(1, r - 1);
const n = Math.floor((S - u0) / r) + 1;
return this._xa([String(n), RNG], T, 3, 'Seuil d\'une suite arithmétique',
'Déterminer un seuil pour une suite arithmétique',
(([lieu, noms, de]) => `${lieu} compte $${u0}$ ${noms} en 2025, et le nombre ${de} augmente de $${r}$ chaque année. On note $u_n$ le nombre ${de} en $2025 + n$. À partir de quel rang $n$ le nombre ${de} dépasse-t-il $${S}$ ?`)(this.randChoice([['Une salle de concert', 'abonnés', 'd\'abonnés'], ['Un club omnisports', 'adhérents', 'd\'adhérents'], ['Une médiathèque', 'lecteurs inscrits', 'de lecteurs inscrits'], ['Un verger', 'arbres', 'd\'arbres'], ['Une école de musique', 'élèves', 'd\'élèves'], ['Un festival', 'bénévoles', 'de bénévoles']])),
`$${n}$`,
[`$${n - 1}$`, `$${n + 1}$`, `$${2025 + n}$`],
'La suite est arithmétique : on écrit $u_n$ en fonction de $n$, puis on résout l\'inéquation $u_n > S$ dans les entiers naturels.',
`$u_n = ${u0} + ${r}n$ ; résous $${u0} + ${r}n > ${S}$.`,
`$u_n = ${u0} + ${r}n$. $${u0} + ${r}n > ${S}$ équivaut à $${r}n > ${S - u0}$, soit $n > \\frac{${S - u0}}{${r}} ${(S - u0) * 100 % r ? '\\approx' : '='} ${N(Math.round((S - u0) / r * 100) / 100)}$. Le plus petit entier qui convient est $n = ${n}$ : $u_{${n - 1}} = ${u0 + (n - 1) * r}$ et $u_{${n}} = ${u0 + n * r}$. Le seuil est dépassé en $${2025 + n}$.`
);
}
const u0 = this.randChoice([800, 1000, 1200, 1500]);
const r = this.randChoice([35, 45, 55, 60, 70, 80]);
const S = u0 - r * this.randInt(5, Math.min(12, Math.floor(u0 / r) - 2)) - this.randInt(1, r - 1);
const n = Math.floor((u0 - S) / r) + 1;
return this._xa([String(n), RNG], T, 3, 'Seuil d\'une suite arithmétique décroissante',
'Déterminer un seuil pour une suite arithmétique',
(([lieu, u, debut]) => `${lieu} contient $${I(u0)}$ ${u} au début ${debut} et perd $${r}$ ${u} chaque semaine. On note $u_n$ le volume, en ${u}, au bout de $n$ semaines. Au bout de combien de semaines le volume devient-il strictement inférieur à $${I(S)}$ ${u} ?`)(this.randChoice([['Une réserve d\'eau', 'm³', 'de l\'été'], ['La cuve de fioul d\'un gîte', 'litres', 'de l\'hiver'], ['La citerne d\'un jardin partagé', 'litres', 'du printemps'], ['Le silo à granulés d\'une chaufferie', 'm³', 'de l\'automne']])),
`$${n}$`,
[`$${n - 1}$`, `$${n + 1}$`, `$${u0 - n * r}$`],
'La suite est arithmétique de raison négative : on écrit $u_n$ en fonction de $n$ et l\'on résout l\'inéquation dans les entiers naturels.',
`$u_n = ${I(u0)} - ${r}n$ ; résous $${I(u0)} - ${r}n < ${I(S)}$.`,
`$${I(u0)} - ${r}n < ${I(S)}$ équivaut à $${r}n > ${u0 - S}$, soit $n > \\frac{${u0 - S}}{${r}} ${(u0 - S) * 100 % r ? '\\approx' : '='} ${N(Math.round((u0 - S) / r * 100) / 100)}$. Donc $n = ${n}$ : $u_{${n - 1}} = ${I(u0 - (n - 1) * r)}$ et $u_{${n}} = ${I(u0 - n * r)}$.`
);
}
if (fam === 1) {
const [t, n, V0] = this.randChoice([[10, 2, 5000], [10, 3, 2000], [20, 2, 1500], [20, 3, 2500], [5, 2, 4000], [-10, 2, 3000], [-20, 2, 2500], [-20, 3, 5000], [40, 2, 500], [-40, 2, 2500], [30, 2, 1000], [-30, 2, 2000], [10, 3, 5000]]);
const q = 1 + t / 100;
const res = this._r(V0 * q ** n);
const [what, unit] = this.randChoice([['La production annuelle d\'une usine de panneaux solaires', 'panneaux'], ['Le nombre d\'abonnés d\'une plateforme de covoiturage', 'abonnés'], ['La quantité de déchets collectés par une commune', 'tonnes'], ['Le nombre de trajets quotidiens à vélo dans une ville', 'trajets'], ['Le nombre de repas servis chaque mois par une association', 'repas'], ['La consommation annuelle d\'eau d\'une piscine', 'm³']]);
return this._xa([this.decText(res), VAL], T, 3, 'Évolution à taux constant',
'Modéliser une évolution à taux constant par une suite géométrique',
`${what} est de $${I(V0)}$ ${unit} l'année $0$ et ${t > 0 ? 'augmente' : 'diminue'} de $${P(Math.abs(t))}$ par an. On note $u_n$ cette quantité l'année $n$. Calculer $u_{${n}}$.`,
`$${I(res)}$`,
[`$${I(this._r(V0 * (1 + n * t / 100)))}$`, `$${I(this._r(V0 * q ** (n - 1)))}$`, `$${I(this._r(V0 * q ** (n + 1)))}$`],
`${t > 0 ? 'Augmenter' : 'Diminuer'} de $t\\,\\%$ chaque année revient à multiplier par le même coefficient : la suite est géométrique.`,
`La raison vaut $q = ${N(q)}$ et $u_0 = ${I(V0)}$.`,
`$(u_n)$ est géométrique de raison $q = 1 ${t > 0 ? '+' : '-'} ${N(Math.abs(t) / 100)} = ${N(q)}$, donc $u_{${n}} = ${I(V0)} \\times ${N(q)}^{${n}} = ${I(V0)} \\times ${N(this._r(q ** n))} = ${I(res)}$ ${unit}. On ne trouve pas $${I(this._r(V0 * (1 + n * t / 100)))}$ : les pourcentages ne s'additionnent pas.`
);
}
if (Math.random() < 0.5) {
const a = this.randNonZero(-7, 7); const b = this.randInt(-9, 15);
const ans = `arithmétique de raison $${a}$`;
const ex = `${a === 1 ? '' : a === -1 ? '-' : a}n${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}` : ''}`;
return this._xa('keep', T, 3, 'Démontrer qu\'une suite est arithmétique',
'Démontrer la nature d\'une suite',
`La suite $(u_n)$ est définie, pour tout entier naturel $n$, par $u_n = ${ex}$. Que peut-on affirmer ?`,
ans,
[`arithmétique de raison $${b === a ? a + 1 : b}$`, `géométrique de raison $${a === 1 || a === 0 ? 2 : a}$`, 'ni arithmétique ni géométrique'],
'Pour démontrer qu\'une suite est arithmétique, on calcule $u_{n+1} - u_n$ et l\'on vérifie que cette différence ne dépend pas de $n$.',
`Écris $u_{n+1} = ${a === 1 ? '' : a === -1 ? '-' : a}(n + 1)${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}` : ''}$ puis calcule la différence avec $u_n$.`,
`Pour tout entier naturel $n$ : $u_{n+1} - u_n = ${a === 1 ? '' : a === -1 ? '-' : a}(n + 1)${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}` : ''} - (${ex}) = ${a}$. La différence est constante : $(u_n)$ est arithmétique de raison $${a}$ et de premier terme $u_0 = ${b}$.`
);
}
const q = this.randChoice([2, 3, 4, 5, 0.5, 1.5]);
const b = this.randChoice([2, 3, 5, 7, 10]);
const ans = `géométrique de raison $${N(q)}$`;
return this._xa('keep', T, 3, 'Démontrer qu\'une suite est géométrique',
'Démontrer la nature d\'une suite',
`La suite $(u_n)$ est définie, pour tout entier naturel $n$, par $u_n = ${b} \\times ${N(q)}^n$. Que peut-on affirmer ?`,
ans,
[`géométrique de raison $${b}$`, `arithmétique de raison $${N(q)}$`, 'ni arithmétique ni géométrique'],
'Pour démontrer qu\'une suite à termes strictement positifs est géométrique, on calcule $\\frac{u_{n+1}}{u_n}$ et l\'on vérifie que ce quotient ne dépend pas de $n$.',
`Écris $u_{n+1} = ${b} \\times ${N(q)}^{n+1}$, puis calcule le quotient par $u_n$.`,
`Pour tout entier naturel $n$, $u_n > 0$ et $\\frac{u_{n+1}}{u_n} = \\frac{${b} \\times ${N(q)}^{n+1}}{${b} \\times ${N(q)}^n} = ${N(q)}$. Le quotient est constant : $(u_n)$ est géométrique de raison $${N(q)}$ et de premier terme $u_0 = ${b}$.`
);
}
if (fam === 0) {
const [t, k] = this.randChoice([[10, 2], [20, 2], [5, 2], [15, 2], [25, 3], [20, 3], [50, 4], [10, 3], [30, 4], [-10, 0.5], [-20, 0.5], [-15, 0.5], [-30, 0.25], [-25, 0.5]]);
const q = 1 + t / 100;
const u0 = this.randChoice([100, 200, 500, 1000]);
let n = 0; let u = u0;
while (t > 0 ? u < k * u0 : u > k * u0) { u = this._r(u * q); n++; }
const [what, unit] = t > 0 ? ['Le nombre d\'utilisateurs d\'un service de vélos partagés', 'utilisateurs'] : ['La masse d\'un médicament présente dans le sang', 'mg'];
const goal = t > 0 ? (k === 2 ? 'aura-t-il doublé' : k === 3 ? 'aura-t-il triplé' : `aura-t-il été multiplié par $${k}$`) : (k === 0.5 ? 'aura-t-elle été divisée par deux' : 'aura-t-elle été divisée par quatre');
return this._xa([String(n), RNG], T, 4, 'Seuil d\'une suite géométrique',
'Déterminer un seuil pour une suite géométrique',
`${what} vaut $${I(u0)}$ ${unit} au départ et ${t > 0 ? 'augmente' : 'diminue'} de $${P(Math.abs(t))}$ ${t > 0 ? 'chaque mois' : 'chaque heure'}. Au bout de combien ${t > 0 ? 'de mois' : 'd\'heures'} ce${t > 0 ? '' : 'tte'} ${t > 0 ? 'nombre' : 'masse'} ${goal} pour la première fois ?`,
`$${n}$`,
[`$${n - 1}$`, `$${n + 1}$`, `$${Math.round(Math.abs((k - 1) * 100 / t))}$`],
'La suite est géométrique ; on calcule ses termes successifs, à la calculatrice ou avec une boucle, jusqu\'à atteindre le seuil.',
`$u_n = ${I(u0)} \\times ${N(q)}^n$ : compare les termes successifs à $${I(k * u0)}$.`,
`$u_n = ${I(u0)} \\times ${N(q)}^n$. On trouve ${[n - 1, n].map((m) => { const v = u0 * q ** m; const w = Math.round(v * 100) / 100; return `$u_{${m}} ${Math.abs(v - w) < 1e-7 ? '=' : '\\approx'} ${I(w)}$`; }).join(' et ')} : le seuil $${I(k * u0)}$ est franchi pour la première fois pour $n = ${n}$.`
);
}
if (fam === 1) {
const a = this.randChoice([300, 400, 500, 600]);
const r = this.randChoice([20, 25, 30, 40, 50]);
const b = this.randChoice([100, 150, 200, 250]);
const t = this.randChoice([10, 15, 20, 25]);
const q = 1 + t / 100;
let n = 0;
while (b * q ** n <= a + r * n) n++;
if (n < 3 || n > 14) return this.gen_1T3(4);
return this._xa([String(n), RNG], T, 4, 'Croissance linéaire et exponentielle',
'Comparer une croissance linéaire et une croissance exponentielle',
`Un laboratoire élève deux colonies d'insectes et les compte chaque semaine. On note $u_n = ${a} + ${r}n$ et $v_n = ${b} \\times ${N(q)}^n$ leurs populations au bout de $n$ semaines. À partir de quelle semaine $n$ la population $v_n$ dépasse-t-elle $u_n$ ?`,
`$${n}$`,
[`$${n - 1}$`, `$${n + 1}$`, `$${Math.ceil((a - b) / r)}$`],
'Une suite arithmétique croît en ajoutant toujours la même quantité, une suite géométrique de raison supérieure à $1$ finit toujours par la dépasser : on compare les termes rang par rang.',
`Calcule $u_n$ et $v_n$ pour des valeurs successives de $n$, par exemple dans un tableau à partir de $n = ${Math.max(0, n - 3)}$.`,
`$u_{${n - 1}} = ${a + r * (n - 1)}$ et $v_{${n - 1}} \\approx ${I(Math.round(b * q ** (n - 1) * 100) / 100)}$, donc $v_{${n - 1}} \\leqslant u_{${n - 1}}$ ; $u_{${n}} = ${a + r * n}$ et $v_{${n}} \\approx ${I(Math.round(b * q ** n * 100) / 100)}$, donc $v_{${n}} > u_{${n}}$. La population $v_n$ dépasse $u_n$ à partir de $n = ${n}$.`
);
}
if (Math.random() < 0.55) {
const u1 = this.randChoice([20, 30, 40, 50, 60]);
const r = this.randChoice([5, 10, 15, 20]);
const n = this.randChoice([6, 8, 10, 12]);
const un = u1 + (n - 1) * r;
const S = n * (u1 + un) / 2;
return this._xa([String(S), VAL], T, 4, 'Somme de termes d\'une suite arithmétique',
'Calculer une somme de termes consécutifs',
`**Pour aller plus loin** (non exigible).\n\nPour économiser, Léa dépose $${u1}$ € le premier mois sur un compte, puis chaque mois $${r}$ € de plus que le mois précédent. On note $u_1$, $u_2$, … les dépôts mensuels. Quel montant total, en euros, aura-t-elle déposé au bout de $${n}$ mois ?`,
`$${I(S)}$`,
[`$${I(un)}$`, `$${I(n * u1)}$`, `$${I(S - un)}$`],
'Les dépôts forment une suite arithmétique : écris-les mois par mois, puis additionne-les (un tableur ou une boucle Python avec un accumulateur fait ce calcul).',
`Le premier dépôt est $${u1}$, le dernier est $u_{${n}} = ${u1} + ${n - 1} \\times ${r}$. Astuce : le premier et le dernier dépôts, le deuxième et l'avant-dernier, etc., ont toujours la même somme.`,
`Les dépôts sont ${Array.from({ length: n }, (_, i) => `$${I(u1 + i * r)}$`).join(', ')}. En les regroupant deux par deux (premier et dernier, deuxième et avant-dernier…), on obtient $${n / 2}$ paires valant chacune $${u1} + ${un} = ${u1 + un}$. Total : $${n / 2} \\times ${u1 + un} = ${I(S)}$ €.`
);
}
const u0 = this.randChoice([1, 2, 3, 5]);
const q = this.randChoice([2, 3]);
const n = q === 2 ? this.randInt(5, 9) : this.randInt(4, 6);
const S = u0 * (q ** n - 1) / (q - 1);
return this._xa([String(S), VAL], T, 4, 'Somme de termes d\'une suite géométrique',
'Calculer une somme de termes consécutifs',
`**Pour aller plus loin** (non exigible).\n\nDans un jeu, on gagne $${u0}$ point${u0 > 1 ? 's' : ''} au premier niveau, puis à chaque niveau ${q === 2 ? 'le double' : 'le triple'} des points du niveau précédent. On note $u_0 = ${u0}$, $u_1$, … les points gagnés à chaque niveau. Quel est le total des points après les $${n}$ premiers niveaux, c'est-à-dire $u_0 + u_1 + \\dots + u_{${n - 1}}$ ?`,
`$${I(S)}$`,
[`$${I(u0 * q ** (n - 1))}$`, `$${I(u0 * q ** n)}$`, `$${I(S - u0 * q ** (n - 1))}$`],
'Les points forment une suite géométrique : écris tous les termes, puis additionne-les (un tableur ou une boucle Python avec un accumulateur fait ce calcul).',
`Les termes sont $${u0}$, $${u0 * q}$, $${u0 * q * q}$, … jusqu'à $u_{${n - 1}}$.`,
`Les termes sont ${Array.from({ length: n }, (_, i) => `$${I(u0 * q ** i)}$`).join(', ')}. Leur somme vaut $${Array.from({ length: n }, (_, i) => I(u0 * q ** i)).join(' + ')} = ${I(S)}$.`
);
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
erreur_1T3() {
const u0 = rnd(3, 9), q = rnd(2, 3), n = rnd(4, 5), f = rnd(1, 3), juste = (k) => u0 * q ** k;
const a = f === 1 ? u0 + q : u0 * q, b = f === 2 ? 2 * a - u0 : a * q, p = f === 3 ? n : n - 2;
return {
type: 'relations', sujet: 'terme d\'une suite géométrique', intro: `$(u_n)$ est géométrique, de premier terme $u_0 = ${u0}$ et de raison $${q}$. ${nom()} calcule $u_{${n}}$.`, fausse: f, v: { u_1: juste(1), u_2: juste(2), [`u_{${n}}`]: juste(n) },
lignes: [`$u_1 = ${u0} ${f === 1 ? '+' : '\\times'} ${q} = ${a}$`, `$u_2 = ${a} ${f === 2 ? `+ ${a - u0}` : `\\times ${q}`} = ${b}$`, `$u_{${n}} = ${b} \\times ${q}^{${p}} = ${b * q ** p}$`],
pourquoi: f === 1 ? `La suite est géométrique : pour passer de $u_0$ à $u_1$, on multiplie par $${q}$. Ici, on a ajouté $${q}$.`
: f === 2 ? `De $u_0$ à $u_1$, le terme a augmenté de $${a - u0}$. Mais cette augmentation change à chaque étape : il faut encore multiplier par $${q}$.`
: `De $u_2$ à $u_{${n}}$, on multiplie $${n - 2}$ fois par $${q}$, et non $${n}$ fois.`,
correction: `${f === 3 ? '' : `${f === 1 ? `$u_1 = ${u0} \\times ${q} = ${juste(1)}$, puis ` : ''}$u_2 = ${juste(1)} \\times ${q} = ${juste(2)}$, et `}$u_{${n}} = ${juste(2)} \\times ${q}^{${n - 2}} = ${juste(n)}$.`,
demande: `Combien vaut $u_{${n}}$ ?`, reponse: juste(n), cible: `u_{${n}}`,
indice: 'Refais les calculs toi-même, un terme après l\'autre.', indice2: 'À chaque ligne, demande-toi combien de fois on doit multiplier par la raison.'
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
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const plus = G.atelier.plus;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const cercle = G.atelierFigures.cercle;
const ligne = G.atelierFigures.ligne;
const r6 = (x) => Math.round(x * 1e6) / 1e6;
const suite = (n, u, f) => { const l = [u]; for (let i = 1; i < n; i++) l.push(r6(f(l[i - 1], i))); return l; };
const somme = (l) => r6(l.reduce((s, x) => s + x, 0));
const lu = (s, e) => { const m = e.exec(s); return m ? Number(m[1].replace('{,}', '.').replace(/[\\,]/g, '')) : NaN; };
const NB = '(-?\\d[\\d\\\\,{}]*)', apres = (s, avant) => lu(s, new RegExp(avant + NB));
const PCT = '\\,\\%';
const feuille = (lignes, f) => {
const Y = (i) => 40 + 26 * i, bas = Y(lignes.length), W = [26, 60, 96], X = [26, 86], g = { c: C.gris, w: 1 };
return fig(`Feuille de calcul. ${lignes.map((l, i) => `Ligne ${i + 1} : ${l.map((x) => x || 'vide').join(', ')}`).join('. ')}. ${f ? `La cellule B3 est choisie, sa formule est ${f}` : 'La cellule B3 est choisie'}.`,
rect(0, -20, 182, 26, { w: 1.2, c: C.gris }) + T(20, -2, 'B3', { g: 700 }) + L(40, -20, 40, 6, g) + T(50, -2, f || '= …', { a: 'start', c: C.bleu, g: 700 })
+ rect(0, 14, 182, 26, { fond: C.gris, f: 0.15, w: 0 }) + rect(0, 14, 26, bas - 14, { fond: C.gris, f: 0.15, w: 0 }) + rect(0, 14, 182, bas - 14, { c: C.gris, w: 1.4 })
+ ['A', 'B'].map((s, j) => T(X[j] + W[j + 1] / 2, 32, s, { t: 13, c: C.gris }) + L(X[j], 14, X[j], bas, g)).join('')
+ lignes.map((l, i) => L(0, Y(i), 182, Y(i), g) + T(13, Y(i) + 18, i + 1, { t: 13, c: C.gris }) + l.map((s, j) => T(X[j] + W[j + 1] - 8, Y(i) + 18, s, { a: 'end', g: i ? 400 : 700 })).join('')).join('')
+ rect(86, Y(2), 96, 26, { c: C.bleu, w: 2.6 }));
};
const nuage = (S, ym, px, h = 200) => {
const n = S[0][0].length - 1, l = 260, x = (i) => 14 + i * (l - 28) / n, y = (v) => h - v * h / ym, lignes = Math.round(ym / px);
let d = '';
for (let i = 0; i <= n; i++) d += L(x(i), 0, x(i), h, { c: C.gris, w: 0.5 }) + T(x(i), h + 19, i, { t: 14 });
for (let i = 0; i <= lignes; i++) d += L(0, y(i * px), l, y(i * px), { c: C.gris, w: i ? 0.6 : 1.8 }) + T(-7, y(i * px) + 5, txt(i * px), { a: 'end', t: 13 });
S.forEach(([V, forme]) => V.forEach((v, i) => { d += forme === 'carrés' ? rect(x(i) - 5, y(v) - 5, 10, 10, { fond: C.fond, f: 1, c: C.rouge, w: 2.2 }) : cercle(x(i), y(v), 5, { fond: C.bleu, f: 1, c: C.bleu, w: 1 }); }));
return fig(`Nuage de points, une ligne horizontale tous les ${txt(px)}. ${S.map(([V, forme, nom]) => `${S.length > 1 ? `Points ${forme}, suite ${nom}` : 'Points'} : ${V.map((v, i) => `(${i} ; ${txt(v)})`).join(', ')}`).join('. ')}.`,
d + T(l + 12, h + 19, 'n', { t: 14 }) + (S.length === 1 ? T(0, -12, 'u(n)', { t: 14 }) : ''));
};
const PAS = 'C\'est un terme voisin de celui que l\'on cherche. Écris les rangs sous les termes, en partant du premier, et compte les passages de l\'un à l\'autre.';
const PREMIER = [
'À ce rang, calcule le terme : la condition demandée est-elle déjà remplie ?',
'À ce rang, la condition est bien remplie. Est-ce le premier rang où cela arrive ? Calcule aussi les termes d\'avant.'
];
const seuil = (n) => [{ a: String(n - 1), m: PREMIER[0] }, { a: String(n + 1), m: PREMIER[1] }];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1T3(q, o) {
const s = q.statement, choix = !!q.options, bon = choix ? null : Number(String(q.answer).replace(',', '.')), D = (x) => o.decimal(r6(x));
const t0 = apres(s, 'premier terme \\$[uv](?:_0|\\(0\\)) = '), rang = lu(s, /Calculer \$[uv](?:_\{|\()(\d+)[})]\$/), raison = apres(s, 'de raison \\$');
switch (q.title) {
case 'Terme d\'une suite arithmétique': return [
{ a: [t0 + (rang - 1) * raison, t0 + (rang + 1) * raison].map(D), m: PAS },
...(t0 ? [{ a: D(rang * raison), m: 'C\'est ce que l\'on ajoute en tout. Il faut partir du premier terme.' }] : []),
...(!t0 || t0 === raison ? [] : [{ a: D(t0 * rang + raison), m: 'Tu as multiplié le premier terme par le rang. C\'est la raison que l\'on ajoute plusieurs fois.' }]),
...(t0 ? [{ a: D(t0 - rang * raison), m: `Vérifie le signe : à chaque pas, on ajoute $${raison}$.` }] : []),
{ a: D(t0 + raison), m: 'C\'est le terme de rang $1$. Continue de proche en proche.' },
...(choix ? [{ a: /./, m: 'Pars du premier terme et ajoute la raison, une étape après l\'autre, jusqu\'au rang demandé.' }] : [])];
case 'Terme d\'une suite géométrique': return [
{ a: [t0 * raison ** (rang - 1), t0 * raison ** (rang + 1)].map(D), m: PAS },
{ a: D(t0 * raison * rang), m: 'C\'est ce qu\'on obtient en multipliant la raison par le rang. Or on multiplie plusieurs fois de suite par la raison : c\'est une puissance.' },
{ a: D(t0 + rang * raison), m: 'C\'est ce qu\'on obtient en ajoutant la raison à chaque pas. C\'est la règle d\'une suite arithmétique.' },
...(t0 === 1 ? [] : [{ a: D((t0 * raison) ** rang), m: 'Tu as mis tout le produit à la puissance. Le premier terme ne compte qu\'une fois.' },
{ a: D(raison ** rang), m: 'C\'est la puissance de la raison. Il reste à tenir compte du premier terme.' }]),
...(choix ? [{ a: /./, m: 'Pars du premier terme et multiplie par la raison, une étape après l\'autre, jusqu\'au rang demandé.' }] : [])];
case 'Suite définie explicitement': {
const e = /par \$u_n = ([^$]+)\$/.exec(s)[1].replace(/\s/g, ''), c = (x) => (x === '' || x === '+' ? 1 : x === '-' ? -1 : Number(x)), m2 = /^(-?\d*)n\^2/.exec(e), m1 = /([+-]\d*)n(?!\^)/.exec(e), m0 = /([+-]\d+)$/.exec(e.replace(/n\^2/, 'n'));
const [a, b, d] = [c(m2[1]), m1 ? c(m1[1]) : 0, m0 ? Number(m0[1]) : 0], f = (n) => a * n * n + b * n + d;
return [
{ a: D(a * 2 * rang + b * rang + d), m: `$${rang}^2$ n'est pas $2 \\times ${rang}$ : c'est $${rang} \\times ${rang}$.` },
...(a === 1 ? [] : [{ a: D((a * rang) ** 2 + b * rang + d), m: 'Le carré ne porte que sur $n$, pas sur le nombre écrit devant. Calcule d\'abord le carré.' }]),
{ a: [f(rang - 1), f(rang + 1)].map(D), m: `Tu as remplacé $n$ par un rang voisin. Ici, $n$ vaut $${rang}$.` },
...(b ? [{ a: D(a * rang * rang + d), m: 'Tu as oublié un terme : la lettre $n$ apparaît deux fois dans l\'expression.' }] : []),
...(choix ? [{ a: /./, m: `Remplace $n$ par $${rang}$ partout, puis calcule dans cet ordre : le carré, les produits, les sommes.` }] : [])];
}
case 'Suite définie par récurrence': {
const u0 = lu(s, /u_0 = (-?\d+)/), [, x, y] = /= (-?\d*)u_n ([+-] \d+)/.exec(s), a = x === '-' ? -1 : Number(x), b = Number(y.replace(' ', '')), U = suite(rang + 2, u0, (u) => a * u + b);
return [
...[U[rang - 1], U[rang + 1]].filter((x) => x !== U[rang]).map((x) => ({ a: D(x), m: PAS })),
...(a * rang + b === U[rang] ? [] : [{ a: D(a * rang + b), m: 'Tu as remplacé $u_n$ par le rang. $u_n$ est le terme précédent, et non son numéro.' }]),
{ a: D(a * U[rang - 1]), m: `Il manque la fin du dernier calcul : après le produit, il reste $${y}$.` },
...(choix ? [{ a: /./, m: `Reprends le dernier passage : on multiplie le terme précédent par $${a}$, puis on termine par $${y}$.` }] : [])];
}
case 'Reconnaître une suite': case 'Nature d\'une suite': case 'Démontrer qu\'une suite est arithmétique': case 'Démontrer qu\'une suite est géométrique':
return [
{ a: /ni arithm/, m: 'Calcule les premiers termes, puis leurs différences et leurs quotients. L\'une de ces deux listes est-elle constante ?' },
{ a: /arithm/, m: 'Écris les premiers termes et ajoute ce nombre à chacun d\'eux : retrouves-tu à chaque fois le terme suivant ?' },
{ a: /géom/, m: 'Écris les premiers termes et multiplie chacun d\'eux par ce nombre : retrouves-tu à chaque fois le terme suivant ?' }];
case 'Raison d\'une suite arithmétique': {
const m = [...s.matchAll(/u_\{(\d+)\} = (-?\d+)/g)].map((z) => [+z[1], +z[2]]), [[p, a], [n, b]] = m;
return [
{ a: D(b - a), m: `C'est l'écart entre les deux termes. Il correspond à plusieurs pas, du rang $${p}$ au rang $${n}$.` },
{ a: D((a - b) / (n - p)), m: 'Tu as soustrait dans l\'autre sens. On calcule « terme de plus grand rang moins terme de plus petit rang ».' },
{ a: D((b - a) / n), m: `Tu as divisé par $${n}$. Compte les pas à partir du rang $${p}$, et non du rang $0$.` },
...(choix ? [{ a: /./, m: `Vérifie : en partant de $${a}$ et en ajoutant ce nombre à chaque pas, arrives-tu à $${b}$ au rang $${n}$ ?` }] : [])];
}
case 'Raison d\'une suite géométrique': {
const [a, b] = [lu(s, /u_0 = (\d+)/), lu(s, /u_2 = (\d+)/)], k = b / a;
return [
{ a: D(k), m: 'C\'est le quotient des deux termes. Entre eux, on multiplie deux fois de suite par la raison.' },
{ a: D(k / 2), m: 'Tu as divisé par $2$. On cherche plutôt le nombre qui, multiplié par lui-même, donne ce quotient.' },
{ a: D((b - a) / 2), m: 'Tu as partagé l\'écart en deux : c\'est la méthode pour une suite arithmétique.' },
...(choix ? [{ a: /./, m: `Vérifie : multiplie $${a}$ deux fois de suite par ce nombre. Arrives-tu à $${b}$ ?` }] : [])];
}
case 'Variations d\'une suite arithmétique': return [
{ a: /ni crois|constante/, m: 'Que fait-on pour passer d\'un terme au suivant ? Écris trois termes qui se suivent, puis compare-les.' },
{ a: /crois/, m: 'Seul compte ce que l\'on ajoute pour passer d\'un terme au suivant. Ce nombre est-il positif, négatif ou nul ?' }];
case 'Variations d\'une suite géométrique': case 'Sens de variation': return [
{ a: /ni crois|ni décrois|constante/, m: 'Calcule les trois premiers termes, puis compare-les.' },
...(/Chaque année/.test(s) ? [{ a: /crois/, m: 'Les deux pourcentages ne portent pas sur la même valeur. Calcule les deux coefficients multiplicateurs, puis leur produit : est-il plus grand que $1$, plus petit que $1$ ou égal à $1$ ?' }] : /\^n \\times/.test(s) ? [{ a: /crois/, m: 'Deux puissances de même exposant se regroupent en une seule. Compare ensuite la raison obtenue à $1$.' }] : []),
{ a: /crois/, m: 'On compare la raison à $1$. Prends le premier terme et multiplie-le par la raison : le résultat est-il plus grand ou plus petit ?' }];
case 'Trouver l\'erreur : terme d\'une suite géométrique':
return ['1', '2', '3', '4'].filter((x) => x !== String(q.answer)).map((a) => ({ a, m: 'Ce n\'est pas la première ligne fausse. Pars du premier terme et refais chaque calcul toi-même, une ligne après l\'autre.' }));
case 'Corriger l\'erreur : terme d\'une suite géométrique': {
const l = s.split('\n').filter((x) => /^\*\*Ligne/.test(x)).map((x) => /(\d[\d\\,]*)\$$/.exec(x.trim())).filter(Boolean).pop(), n = lu(s, /calcule \$u_\{(\d+)\}/);
return [
...(l ? [{ a: l[1].replace(/\\,/g, ''), m: 'C\'est le résultat du travail proposé. Or il contient une erreur : cherche la première ligne fausse, puis reprends à partir de là.' }] : []),
{ a: [t0 * raison ** (n - 1), t0 * raison ** (n + 1)].map(D), m: PAS },
...(l && lu(l[1], /(.+)/) === t0 * raison * n || n === raison ** (n - 2) ? [] : [{ a: D(t0 * raison * n), m: 'Tu as multiplié la raison par le rang. On multiplie plusieurs fois de suite par la raison.' }])];
}
case 'Seuil d\'une suite arithmétique': {
if (/réservoir/.test(s)) return [
{ a: '15', m: 'Au bout de $15$ jours, il reste $1200 - 45 \\times 15 = 525$ litres. Compare ce volume au seuil.' },
{ a: '27', m: 'Tu as cherché quand le réservoir est presque vide. Le seuil est de $500$ litres.' },
{ a: '11', m: 'Tu as divisé le seuil par la perte quotidienne. C\'est la quantité perdue depuis le départ qu\'il faut partager.' }];
const [a, r, S] = [apres(s, 'compte \\$'), apres(s, 'augmente de \\$'), apres(s, 'dépasse-t-il \\$')], n = Math.floor((S - a) / r) + 1;
return [...seuil(n), { a: String(2025 + n), m: 'C\'est une année. On demande le rang $n$, compté à partir de 2025.' },
{ a: D(r6((S - a) / r)), m: 'Un rang est un nombre entier. Calcule les termes pour les entiers les plus proches.' },
{ a: [Math.ceil(S / r), Math.floor(S / r)].map(String), m: `Tu as divisé le seuil entier par $${r}$. La suite ne part pas de $0$, mais de $${a}$.` }];
}
case 'Seuil d\'une suite arithmétique décroissante': {
const [a, r, S] = [apres(s, 'contient \\$'), apres(s, 'perd \\$'), apres(s, 'inférieur à \\$')], n = Math.floor((a - S) / r) + 1;
return [...seuil(n), { a: D(a - n * r), m: 'C\'est le volume restant. On demande un nombre de semaines.' },
...[Math.floor(S / r), Math.floor(S / r) + 1].filter((x) => Math.abs(x - n) > 1).map((x) => ({ a: String(x), m: 'Tu as divisé le seuil par la perte d\'une semaine. C\'est le volume perdu depuis le départ qu\'il faut partager.' }))];
}
case 'Évolution à taux constant': {
const V = apres(s, ' est de \\$'), t = apres(s, '(?:augmente|diminue) de \\$') / 100 * (/diminue/.test(s) ? -1 : 1);
return [
{ a: D(V * (1 + rang * t)), m: 'Tu as additionné les pourcentages. Chaque année, le pourcentage porte sur la quantité de l\'année d\'avant, qui a changé.' },
{ a: [V * (1 + t) ** (rang - 1), V * (1 + t) ** (rang + 1)].map(D), m: PAS },
{ a: D(V * (1 - t) ** rang), m: 'Relis l\'énoncé : la quantité augmente-t-elle, ou diminue-t-elle ?' },
{ a: D(V * Math.abs(t) ** rang), m: 'Tu as multiplié par le taux seul. La raison tient compte de toute la quantité, à laquelle on ajoute ou retire le pourcentage.' }];
}
case 'Seuil d\'une suite géométrique': {
const t = lu(s, /de \$(\d+)\\,/), k = /quatre/.test(s) ? 0.75 : /divisée/.test(s) ? 0.5 : /doublé/.test(s) ? 1 : /triplé/.test(s) ? 2 : 3;
const m = bon || lu(q.options[q.correctIndex], /(\d+)/);
return [...seuil(m),
...[...new Set([Math.ceil(100 * k / t), Math.floor(100 * k / t)])].filter((x) => Math.abs(x - m) !== 1).map((x) => ({ a: String(x), m: 'Tu as raisonné comme si la quantité changeait toujours d\'autant. Ici, le pourcentage porte sur une quantité qui change à chaque étape.' })),
...(choix ? [{ a: /./, m: 'Calcule la quantité au bout de ce nombre d\'étapes, puis juste avant, et compare avec l\'objectif.' }] : [])];
}
case 'Croissance linéaire et exponentielle': {
const [, a, r, b] = /u_n = (\d+) \+ (\d+)n\$ et \$v_n = (\d+) /.exec(s).map(Number), n = bon || lu(q.options[q.correctIndex], /(\d+)/), e = Math.ceil((a - b) / r);
return [...seuil(n), ...(Math.abs(e - n) <= 1 ? [] : [{ a: String(e), m: 'Tu as partagé l\'écart de départ par ce que gagne $u_n$ à chaque étape. Mais les deux suites changent en même temps : calcule-les côte à côte.' }]),
...(choix ? [{ a: /./, m: 'Calcule $u_n$ et $v_n$ à ce rang, puis au rang d\'avant. Que constates-tu ?' }] : [])];
}
case 'Somme de termes d\'une suite arithmétique': {
const [a, r, n] = [apres(s, 'dépose \\$'), apres(s, 'chaque mois \\$'), apres(s, 'bout de \\$')], z = a + (n - 1) * r, S = n * (a + z) / 2;
return [
{ a: D(z), m: 'C\'est le dernier dépôt. On demande le total de tous les dépôts.' },
{ a: D(n * a), m: 'Tu as compté le même dépôt chaque mois. Or il augmente.' },
{ a: [S - z, S + z + r].map(D), m: `Compte les dépôts que tu as additionnés : il y en a un par mois, pendant $${n}$ mois.` },
{ a: D(n * (a + z)), m: 'En regroupant les dépôts deux par deux, combien de paires obtient-on ?' },
...(choix ? [{ a: /./, m: 'Écris tous les dépôts l\'un sous l\'autre, puis additionne-les pas à pas.' }] : [])];
}
case 'Somme de termes d\'une suite géométrique': {
const a = apres(s, 'on gagne \\$'), k = /double/.test(s) ? 2 : 3, n = apres(s, 'les \\$'), U = suite(n + 1, a, (u) => u * k), S = somme(U.slice(0, n));
return [
{ a: D(U[n - 1]), m: 'Ce sont les points du dernier niveau. On demande le total de tous les niveaux.' },
{ a: D(U[n]), m: `Ce sont les points d'un seul niveau. On demande le total des $${n}$ premiers.` },
{ a: [S - U[n - 1], S + U[n]].map(D), m: `Compte les niveaux que tu as additionnés : il en faut $${n}$, en commençant par $u_0$.` }];
}
case 'Modéliser une évolution à taux constant': return [
{ a: /0\{?,\}?04n/, m: 'Avec cette formule, il n\'y aurait même pas un adhérent de plus après dix ans. Une hausse de $4\\,\\%$ se traduit par une multiplication.' },
{ a: /times 0\{?,\}?04/, m: 'Multiplier par $0{,}04$, c\'est ne garder que $4\\,\\%$ des adhérents.' },
{ a: /80n/, m: 'Cette formule ajoute $80$ adhérents chaque année. Or les $4\\,\\%$ portent sur un effectif qui grandit.' }];
case 'Somme de termes arithmétiques': return [
{ a: '144', m: 'De $u(0)$ à $u(9)$, combien y a-t-il de termes ? Compte-les, sans oublier le premier.' },
{ a: '190', m: 'Vérifie le dernier terme : pour aller de $u(0)$ à $u(9)$, combien de fois ajoute-t-on la raison ?' },
{ a: '35', m: 'C\'est la somme du premier et du dernier terme : une seule paire. Combien y a-t-il de paires ?' }];
case 'Somme de termes géométriques': return [
{ a: '1024', m: 'C\'est $2^{10}$. Relis la formule rappelée : il reste une soustraction au numérateur.' },
{ a: '511', m: 'Dans la formule, l\'exposant est $n + 1$. Que vaut $n$ dans cette somme ?' },
{ a: '2047', m: 'Dans la formule, l\'exposant est $n + 1$. Que vaut $n$ dans cette somme ?' }];
default: return [];
}
},
familles_1T3() {
return {
1: [
() => {
const [u, dit, f] = pick([
() => { const r = rnd(3, 25); return [10 * rnd(2, 30), `+${r}`, (x) => x + r]; },
() => { const r = rnd(3, 15); return [10 * rnd(12, 40), `-${r}`, (x) => x - r]; },
() => { const k = pick([2, 3]); return [rnd(3, 12), `*${k}`, (x) => x * k]; },
() => [16 * rnd(3, 20), '/2', (x) => x / 2]
])();
const l = rnd(5, 7), U = suite(9, u, f), n = l - 2;
return exo({
title: 'Une formule recopiée vers le bas', skill: 'Calculer les termes d\'une suite avec un tableur', answer: rep(U[n]),
statement: `On calcule les termes d'une suite $u$ avec un tableur. La formule de la cellule B3 est recopiée vers le bas.${feuille([['n', 'u(n)'], ...[0, 1, 2, 3, 4, 5].map((i) => [String(i), i ? (i === 1 ? txt(U[1]) : '') : txt(u)])], `=B2${dit}`)}Quel nombre s'affiche dans la cellule B${l} ?`,
hint1: 'Recopiée d\'une ligne vers le bas, la formule utilise toujours la cellule juste au-dessus.', hint2: `En B4, la formule devient \`=B3${dit}\` : elle affiche $${nb(U[2])}$.`,
solution: `Chaque cellule se calcule avec celle du dessus :\n\n${U.slice(1, n + 1).map((x, i) => `• B${i + 3} affiche $${nb(x)}$`).join('\n')}\n\nLa cellule B${l} affiche $${nb(U[n])}$. C'est $u(${n})$, le terme de rang $${n}$.`,
fautes: [
{ a: [U[n + 1], U[n + 2]].map((x) => rep(x)), m: 'Le rang n\'est pas le numéro de la ligne : lis le rang dans la colonne A, sur la même ligne.' },
{ a: rep(U[n - 1]), m: 'C\'est le nombre d\'une autre cellule. Écris les valeurs de B3, B4 et des suivantes, une par ligne.' },
{ a: rep(U[1]), m: 'C\'est le nombre de la cellule B3. En la recopiant, la formule change de cellule de départ à chaque ligne.' }]
});
},
() => {
const g = pick(['valeur', 'rang', 'suivant', 'plus']), [V, k] = cherche(() => [Array.from({ length: 7 }, () => rnd(1, 9)), rnd(1, 5)],
([l, i]) => new Set(l).size > 4 && l[i] !== i && l[i] !== i + 1 && l[i + 1] !== l[i] && l[i + 1] !== l[i] + 1 && (g !== 'rang' || (l[i] < 7 && l[l[i]] !== i && l.filter((x) => x === l[i]).length === 1))), v = V[k];
const [quoi, bon, sol, fautes] = {
valeur: [`Combien vaut $u(${k})$ ?`, v, `On se place au rang $n = ${k}$ sur l'axe horizontal. Le point a pour ordonnée $${v}$ : $u(${k}) = ${v}$.`, V.indexOf(k) >= 0 && V.indexOf(k) !== v ? [{ a: String(V.indexOf(k)), m: `Tu as cherché le point de hauteur $${k}$. Entre les parenthèses, on lit le rang, sur l'axe horizontal.` }] : []],
rang: [`Quel est le rang du terme égal à $${v}$ ?`, k, `Le point d'ordonnée $${v}$ est au-dessus de $n = ${k}$ : c'est le terme de rang $${k}$.`, [{ a: String(V[v]), m: `Tu as lu $u(${v})$. Ici, $${v}$ est la valeur du terme : on la cherche sur l'axe vertical.` }]],
suivant: [`Combien vaut $u(${k} + 1)$ ?`, V[k + 1], `$u(${k} + 1) = u(${k + 1})$ : c'est le terme de rang $${k + 1}$. On lit $${V[k + 1]}$.`, [{ a: String(v + 1), m: `Tu as calculé $u(${k}) + 1$. Ici, on ajoute $1$ au rang, entre les parenthèses, avant de lire.` }, { a: String(v), m: `Tu as lu $u(${k})$. Quel est le rang, une fois le calcul entre parenthèses effectué ?` }]],
plus: [`Combien vaut $u(${k}) + 1$ ?`, v + 1, `On lit d'abord $u(${k}) = ${v}$, puis on ajoute $1$ : $u(${k}) + 1 = ${v + 1}$.`, [{ a: String(V[k + 1]), m: `Tu as lu $u(${k + 1})$. Ici, le $+ 1$ est hors des parenthèses : on l'ajoute au terme, et non au rang.` }, { a: String(v), m: 'C\'est la valeur lue sur la figure. Il reste un calcul à faire.' }]]
}[g];
return exo({
title: 'Lire une suite sur un nuage de points', skill: 'Exploiter la représentation graphique d\'une suite', answer: String(bon),
statement: `Voici le nuage des premiers points $(n\\ ;\\ u(n))$ d'une suite $u$.${nuage([[V, 'ronds']], 10, 1, 210)}${quoi}`,
hint1: 'Le rang se lit sur l\'axe horizontal, la valeur du terme sur l\'axe vertical.', hint2: g === 'rang' ? `Cherche le point placé à la hauteur $${v}$.` : g === 'suivant' ? 'Calcule d\'abord le nombre entre parenthèses : c\'est le rang.' : `Commence par le point placé au-dessus de $n = ${k}$.`,
solution: sol, fautes
});
},
() => {
const [sujet, sens, taux] = pick([['Le nombre d\'abonnés d\'une salle de sport', 1, [2, 5, 8, 9, 11, 2.5]], ['Le loyer d\'un local', 1, [0.5, 1, 2, 1.5, 2.5]], ['La valeur d\'une voiture', -1, [8, 14, 16, 18, 22]], ['La masse d\'un produit dans un réacteur', -1, [2, 5, 9, 35, 45]], ['Le nombre de spectateurs d\'une série', -1, [5, 9, 11, 25, 30]], ['La consommation d\'eau d\'une usine', -1, [1, 2, 5, 8, 2.5]]]);
const t = pick(taux), q = r6(1 + sens * t / 100), inverse = rnd(0, 2) === 0, [verbe, mot] = sens > 0 ? ['augmente', 'hausse'] : ['diminue', 'baisse'], temps = /réacteur/.test(sujet) ? 'heure' : /série/.test(sujet) ? 'semaine' : 'année';
return exo({
title: 'D\'un pourcentage à la raison', skill: 'Relier un taux d\'évolution et la raison d\'une suite géométrique', answer: rep(inverse ? t : q),
statement: inverse ? `${sujet} suit une suite géométrique de raison $${nb(q)}$ : on passe d'un terme au suivant chaque ${temps}. Quel est, en %, le taux de la ${mot} ${temps === 'année' ? 'annuelle' : `à chaque ${temps}`} ?\n\n*Écrire seulement le nombre, sans signe.*`
: `${sujet} ${verbe} de $${nb(t)}${PCT}$ chaque ${temps}. Cette évolution est modélisée par une suite géométrique. Quelle est sa raison ?\n\n*Écrire un nombre décimal.*`,
hint1: inverse ? 'Compare la raison à $1$ : $1$ représente $100\\,\\%$ de la quantité.' : 'Quelle part de la quantité a-t-on après l\'évolution, si l\'on part de $100\\,\\%$ ?',
hint2: inverse ? `Calcule l'écart entre $${nb(q)}$ et $1$, puis écris-le en pourcentage.` : `Après la ${mot}, on a $100\\,\\% ${sens > 0 ? '+' : '-'} ${nb(t)}${PCT}$ de la quantité.`,
solution: inverse ? `$1$ représente toute la quantité. ${sens > 0 ? `$${nb(q)} - 1` : `$1 - ${nb(q)}`} = ${nb(t / 100)} = ${nb(t)}${PCT}$.\n\nLa ${mot} est de $${nb(t)}${PCT}$.`
: `Après la ${mot}, on a $100\\,\\% ${sens > 0 ? '+' : '-'} ${nb(t)}${PCT} = ${nb(100 + sens * t)}${PCT}$ de la quantité.\n\nLa raison est donc $q = ${nb(q)}$.`,
fautes: inverse ? [{ a: rep(r6(100 * q)), m: 'C\'est la part de la quantité que l\'on a après une étape. On demande de combien elle a changé.' }, { a: rep(t / 100), m: 'On demande un pourcentage : le nombre $1$ représente $100\\,\\%$.' }]
: [{ a: rep(t / 100), m: `Multiplier par ce nombre, c'est ne garder que $${nb(t)}${PCT}$ de la quantité.` }, { a: rep(r6(1 - sens * t / 100)), m: 'Relis l\'énoncé : est-ce une hausse ou une baisse ? La raison est plus grande que $1$ dans un cas, plus petite dans l\'autre.' },
...(t < 10 ? [{ a: rep(r6(1 + sens * t / 10)), m: `$${nb(t)}${PCT}$ s'écrit $\\dfrac{${nb(t)}}{100}$, et non $\\dfrac{${nb(t)}}{10}$.` }] : []), { a: rep(100 + sens * t), m: 'C\'est un pourcentage. Écris-le en nombre décimal.' }]
});
},
() => {
const [dit, sens, abs, val] = pick([
['Une cuve se remplit : son volume augmente de § L par minute', 1, 1, [8, 12, 15, 25]], ['Un stock de vis diminue de § par jour', -1, 1, [20, 35, 40, 60]], ['Un atelier produit chaque mois § meubles de plus que le mois d\'avant', 1, 1, [5, 8, 12, 20]], ['Une batterie perd § mAh par heure', -1, 1, [15, 20, 25, 40]],
['Une culture de levures augmente de § % par heure', 1, 0, [5, 8, 20, 30]], ['Une machine perd § % de sa valeur chaque année', -1, 0, [8, 20, 25, 30]], ['Les ventes d\'un magasin augmentent de § % par mois', 1, 0, [2, 5, 8]], ['À chaque lavage, un tissu perd § % de sa couleur', -1, 0, [2, 5, 8, 20]]
]), x = pick(val), sg = sens > 0 ? '+' : '-', R = (e) => `$u(n + 1) = ${e}$`, t = nb(x / 100);
const bon = abs ? R(`u(n) ${sg} ${x}`) : R(`${nb(1 + sens * x / 100)} \\times u(n)`);
const faux = abs ? [
[R(`${x} \\times u(n)`), `Avec cette relation, la quantité est multipliée par $${x}$ à chaque étape. Relis ce que dit l'énoncé.`],
[R(`u(n) ${sg === '+' ? '-' : '+'} ${x}`), 'Relis l\'énoncé : la quantité augmente-t-elle, ou diminue-t-elle ?'],
[R(`u(n) ${sg} ${x}n`), `Avec $${x}n$, on changerait de $0$, puis de $${x}$, puis de $${2 * x}$ : le changement ne serait pas toujours le même.`],
[R(`${nb(1 + sens * x / 100)} \\times u(n)`), `Cette relation traduit une évolution de $${x}${PCT}$. L'énoncé donne-t-il un pourcentage ?`]]
: [[R(`${t} \\times u(n)`), `Multiplier par $${t}$, c'est ne garder que $${x}${PCT}$ de la quantité.`],
[R(`u(n) ${sg} ${t}`), `Un pourcentage se prend **sur** une quantité. Ici, on change toujours de $${t}$, quelle que soit la quantité.`.replace(/\*\*/g, '')],
[R(`u(n) ${sg} ${x}`), `Cette relation change la quantité de $${x}$ unités à chaque étape. L'énoncé parle de $${x}${PCT}$.`],
[R(`${nb(1 - sens * x / 100)} \\times u(n)`), 'Relis l\'énoncé : la quantité augmente-t-elle, ou diminue-t-elle ?']];
return qcm({
title: 'Choisir la relation de récurrence', skill: 'Modéliser une situation par une relation de récurrence',
statement: `${dit.replace('§ %', `$${x}${PCT}$`).replace('§', `$${x}$`)}. On note $u(n)$ la quantité étudiée, à l'étape $n$.\n\nQuelle relation de récurrence traduit cette situation ?`, bon, faux: melange(faux),
hint1: 'Change-t-on toujours de la même quantité, ou toujours du même pourcentage ?', hint2: abs ? 'Le changement est le même à chaque étape : on part de $u(n)$, et on ajoute ou on retire.' : `Une évolution en pourcentage se traduit par une multiplication. Que devient $100\\,\\%$ après l'évolution ?`,
solution: abs ? `On ${sens > 0 ? 'ajoute' : 'retire'} toujours $${x}$ : ${bon}.\n\nLa suite est arithmétique, de raison $${sens * x}$.` : `Une ${sens > 0 ? 'hausse' : 'baisse'} de $${x}${PCT}$, c'est multiplier par $1 ${sg} ${t} = ${nb(1 + sens * x / 100)}$ : ${bon}.\n\nLa suite est géométrique, de raison $${nb(1 + sens * x / 100)}$.`
});
}
],
2: [
() => {
const geo = rnd(0, 1) > 0, x = rnd(2, 9), t = pick([2, 5, 8, 10]);
const A = [
[`Un loyer augmente de $${10 * x}$ € chaque année.`, `On ajoute toujours $${10 * x}$ : suite arithmétique.`],
[`Un camion se vide de $${100 * x}$ kg de sable par minute.`, `On retire toujours $${100 * x}$ : suite arithmétique.`],
['Une bougie raccourcit de $2$ cm par heure.', 'On retire toujours $2$ : suite arithmétique.'],
[`Chaque jour, une couturière coud $${x}$ pièces de plus que la veille.`, `On ajoute toujours $${x}$ : suite arithmétique.`]];
const B = [
[`Une facture augmente de $${t}${PCT}$ chaque année.`, `On multiplie toujours par $${nb(1 + t / 100)}$ : suite géométrique.`],
['Le nombre de cellules d\'une culture double toutes les heures.', 'On multiplie toujours par $2$ : suite géométrique.'],
['Chaque filtre arrête la moitié des poussières qui lui arrivent.', 'On multiplie toujours par $0{,}5$ : suite géométrique.'],
[`Une photocopieuse perd $${t + 10}${PCT}$ de sa valeur chaque année.`, `On multiplie toujours par $${nb(0.9 - t / 100)}$ : suite géométrique.`]];
const Z = [
[`Chaque mois, un club perd $${t}${PCT}$ de ses membres, puis en accueille $${10 * x}$.`, 'On multiplie, puis on ajoute : la suite n\'est en général ni arithmétique ni géométrique.'],
['On note l\'aire d\'un carré dont le côté mesure $1$ cm, puis $2$ cm, puis $3$ cm, etc.', 'Les aires sont $1$, $4$, $9$ : ni les différences ni les quotients ne sont égaux.']];
const [oui, non] = geo ? [B, A] : [A, B], k = rnd(1, 3);
const P = [...tire(oui, k).map((l) => [...l, true]), ...tire(non, 4 - k).map((l) => [...l, false]), [...pick(Z), false]];
return multi({
titre: 'Trier des situations', competence: 'Reconnaître si une situation relève d\'une suite arithmétique ou géométrique',
sujet: 'Dans chaque situation, on note la quantité obtenue à chaque étape. On obtient une suite.', question: `Quelles situations donnent une suite ${geo ? 'géométrique' : 'arithmétique'} ?`,
propositions: P.map(([a, p, v]) => ({ t: a, v, p })),
indice: 'Pour chaque situation, demande-toi quel calcul mène d\'une étape à la suivante.', indice2: 'Toujours la même quantité en plus ou en moins : suite arithmétique. Toujours la même multiplication : suite géométrique.'
});
},
() => {
const [dit, u, x, p, sens] = pick([['Une ville achète $§$ vélos la première année. Ce nombre augmente ensuite chaque année de', 200, [5, 10, 20], 1, 1], ['Une usine rejette $§$ tonnes de déchets. Cette masse diminue chaque année de', 400, [5, 10, 20], 1, -1], ['Un forfait coûte $§$ € par mois. Son prix augmente chaque année de', 40, [5, 2], 1, 1],
['Une réserve contient $§$ sacs de ciment. Ce nombre diminue chaque jour de', 400, [5, 8, 20], 0, -1], ['Un atelier fabrique $§$ lampes le premier mois. Ce nombre augmente ensuite chaque mois de', 80, [5, 8, 20], 0, 1]]), t = pick(x), sg = sens > 0 ? '+' : '-', c = (e) => `\`${e}\``;
const u0 = u * rnd(1, 3), q = txt(1 + sens * t / 100), bon = p ? c(`=B2*${q}`) : c(`=B2${sg}${t}`), fixe = p ? c(`=${u0}*${q}`) : c(`=${u0}${sg}${t}`);
const faux = [[fixe, 'Cette formule ne cite aucune cellule. Recopiée vers le bas, elle affiche le même nombre à toutes les lignes.'],
...(p ? [[c(`=B2*${txt(t / 100)}`), `Cette formule calcule $${t}${PCT}$ du terme précédent : c'est la variation, et non le nouveau terme.`], [c(`=B2${sg}${t}`), `Cette formule ${sens > 0 ? 'ajoute' : 'retire'} toujours $${t}$. L'énoncé parle de $${t}${PCT}$.`], [c(`=B2${sg}${txt(t / 100)}`), `Dans un tableur, un pourcentage n'est qu'un nombre : ici, on ${sens > 0 ? 'ajoute' : 'retire'} seulement $${nb(t / 100)}$.`]]
: [[c(`=A2${sg}${t}`), 'La colonne A contient les rangs. Dans quelle colonne sont les termes de la suite ?'], [c(`=B2*${t}`), `Cette formule multiplie par $${t}$. Relis ce que l'on fait à chaque étape.`], [c(`=B2${sg}${t}*A3`), `Avec cette formule, on changerait de $${t}$, puis de $${2 * t}$, puis de $${3 * t}$ : relis l'énoncé.`]])];
return qcm({
title: 'Choisir la formule à recopier', skill: 'Générer les termes d\'une suite avec un tableur',
statement: `${dit.replace('§', () => nb(u0))} $${t}${p ? PCT : ''}$. On veut calculer les termes de cette suite avec un tableur.${feuille([['n', 'u(n)'], ['0', txt(u0)], ['1', ''], ['2', ''], ['3', '']])}Quelle formule saisir en B3, avant de la recopier vers le bas ?`, bon, faux: melange(faux),
hint1: 'La formule doit partir du terme précédent. Dans quelle cellule est-il ?', hint2: p ? `Une ${sens > 0 ? 'hausse' : 'baisse'} de $${t}${PCT}$ se traduit par une seule multiplication.` : `À chaque étape, on ${sens > 0 ? 'ajoute' : 'retire'} la même quantité.`,
solution: `${p ? `Une ${sens > 0 ? 'hausse' : 'baisse'} de $${t}${PCT}$, c'est multiplier par $${nb(1 + sens * t / 100)}$` : `À chaque étape, on ${sens > 0 ? 'ajoute' : 'retire'} $${t}$`}. Le terme précédent est en B2 : on saisit ${bon}.\n\nRecopiée en B4, la formule devient ${bon.replace('B2', 'B3')} : elle part bien du terme précédent.`
});
},
() => {
const add = rnd(0, 2) > 0, p = prenom(), n = add ? rnd(6, 15) : rnd(4, 7);
const [dit, u, r] = add ? pick([
[`${p.nom} apprend la soudure : § pièces le premier jour, puis ¤ de plus chaque jour`, rnd(5, 14), rnd(2, 4)], ['Dans un théâtre, le premier rang a § sièges. Chaque rang en a ¤ de plus que le rang d\'avant', rnd(12, 24), rnd(2, 4)],
['Une borne de recharge est utilisée § fois la première semaine, puis ¤ fois de plus chaque semaine', rnd(15, 40), rnd(3, 9)]
]) : pick([['Une vidéo est vue § fois le premier jour. Ce nombre est multiplié par ¤ chaque jour', pick([20, 30, 50]), pick([2, 3])], ['Une culture compte § bactéries la première heure. Ce nombre est multiplié par ¤ chaque heure', rnd(3, 9), 2]]);
const f = (k) => (add ? u + k * r : u * r ** k), U = suite(n, u, (x) => (add ? x + r : x * r));
return exo({
title: 'Une suite qui commence au rang 1', skill: 'Tenir compte du rang de départ d\'une suite', answer: String(f(n - 1)),
statement: `${dit.replace('§', `$${u}$`).replace('¤', `$${r}$`)}. On note $u(1) = ${u}$, puis $u(2)$, $u(3)$, etc.\n\nCombien vaut $u(${n})$ ?`,
hint1: `Combien de passages y a-t-il du rang $1$ au rang $2$ ? Du rang $1$ au rang $3$ ? Et du rang $1$ au rang $${n}$ ?`, hint2: `Commence ainsi : $u(2) = ${f(1)}$, $u(3) = ${f(2)}$. Compte les étapes au fur et à mesure.`,
solution: `Du rang $1$ au rang $${n}$, il y a $${n} - 1 = ${n - 1}$ passages. À chacun, on ${add ? 'ajoute' : 'multiplie par'} $${r}$ :\n\n$u(${n}) = ${u} ${add ? `+ ${n - 1} \\times ${r}` : `\\times ${r}^{${n - 1}}`} = ${nb(f(n - 1))}$.`,
fautes: [{ a: String(f(n)), m: `On part de $u(1)$, et non de $u(0)$. Compte les passages d'un terme au suivant, du rang $1$ au rang $${n}$.` }, { a: String(f(n - 2)), m: 'C\'est un terme voisin. Écris les termes un par un, avec leur rang au-dessous.' },
{ a: String(somme(U)), m: 'Tu as additionné tous les termes. On demande seulement le dernier.' }, { a: String(add ? (n - 1) * r : r ** (n - 1)), m: 'Il manque le premier terme : c\'est de lui que l\'on part.' }]
});
}
],
3: [
() => {
const [dit, u, op, S, calc, f, n, compteur] = cherche(() => {
const [a, b, c, g, sens] = pick([
() => { const r = pick([15, 20, 25, 30]); return ['Le niveau d\'une cuve, en litres, minute après minute', 10 * rnd(5, 15), `u + ${r}`, (x) => x + r, 1]; },
() => { const r = pick([15, 20, 30, 35]); return ['Le stock d\'un atelier, jour après jour', 10 * rnd(20, 40), `u - ${r}`, (x) => x - r, -1]; },
() => { const k = pick([2, 3]); return ['Le nombre de vues d\'une vidéo, jour après jour', rnd(3, 25), `u * ${k}`, (x) => x * k, 1]; }
])(), m = rnd(3, 5), U = suite(8, b, g), egal = rnd(0, 2) === 0, s = egal ? U[m] : r6(U[m - 1] + (U[m] - U[m - 1]) / 2), o = pick(sens > 0 ? ['<', '<='] : ['>', '>=']);
const va = (x) => (o === '<' ? x < s : o === '<=' ? x <= s : o === '>' ? x > s : x >= s);
let k = 0; while (k < 7 && va(U[k])) k++;
return [a, b, o, s, c, g, k, rnd(0, 2) > 0];
}, ([, u0, , s, , g, k]) => Number.isInteger(s) && k > 2 && k < 7 && u0 > 9 && suite(k + 2, u0, g).every((x) => x > 0 && x !== k));
const U = suite(n + 2, u, f), bon = compteur ? n : U[n];
return exo({
title: 'Prévoir l\'affichage d\'une boucle while', skill: 'Déterminer un seuil avec un programme', answer: String(bon),
statement: `${dit}, est calculé par ce programme.${programme([`u = ${u}`, 'n = 0', `while u ${op} ${S}:`, `    u = ${calc}`, '    n = n + 1', `print(${compteur ? 'n' : 'u'})`], 'python')}Quel nombre affiche-t-il ?`,
hint1: 'Fais un tableau avec une colonne pour `n` et une colonne pour `u`. Avant chaque tour, la condition est-elle vraie ?', hint2: `Au départ, \`u\` vaut $${u}$. Après un tour, \`n\` vaut $1$ et \`u\` vaut $${U[1]}$. Continue.`,
solution: `On suit la boucle, tour après tour.${tableau([['`n`', '`u`', `\`u ${op} ${S}\``], ...U.slice(0, n + 1).map((x, i) => [i, `$${nb(x)}$`, i < n ? 'vrai' : '**faux**'])])}La condition est fausse quand \`u\` vaut $${nb(U[n])}$ : la boucle s'arrête. Le programme affiche $${nb(bon)}$, ${compteur ? 'le nombre de tours' : 'la dernière valeur de `u`'}.`,
fautes: [{ a: String(compteur ? U[n] : n), m: `Regarde la dernière ligne : quelle variable affiche-t-elle ?` },
{ a: compteur ? [String(n - 1), String(n + 1)] : [String(U[n - 1]), String(U[n + 1])], m: `Reprends ton tableau à partir du dernier tour. La boucle continue tant que la condition est vraie.${U.includes(S) ? ' Est-elle vraie quand les deux nombres comparés sont égaux ?' : ''}` },
{ a: U.includes(S) ? '' : String(S), m: 'C\'est le nombre auquel on compare `u`. La boucle s\'arrête quand la condition devient fausse : que vaut alors `u` ?' }].filter((x) => x.a && x.a !== String(bon))
});
},
() => {
const [genre, V, x] = cherche(() => pick([
() => { const r = rnd(1, 3), a = rnd(1, 6); return ['+', suite(6, a, (u) => u + r), r]; }, () => { const r = rnd(1, 3), a = rnd(5 * r + 1, 18); return ['-', suite(6, a, (u) => u - r), r]; },
() => ['*', suite(5, 1, (u) => 2 * u), 2], () => ['*', suite(4, pick([2, 3]), (u) => 2 * u), 2], () => ['*', suite(3, pick([1, 2]), (u) => 3 * u), 3], () => ['*', suite(4, pick([8, 16, 24]), (u) => u / 2), 0.5],
() => ['*', suite(4, 8, (u) => u * 1.5), 1.5]
])(), ([g, l, r]) => Math.max(...l) <= 27 && l[0] !== r);
const R = (e) => `$u(n + 1) = ${e}$`, a = V[0], d = V[1] - V[0], sg = d > 0 ? '+' : '-', bon = genre === '*' ? R(`${nb(x)} \\times u(n)`) : R(`u(n) ${genre} ${x}`);
const rate = (f) => V.slice(1).findIndex((v, n) => Math.abs(f(V[n], n) - v) > 1e-9), passe = (f, n) => `Essaie cette relation sur les points : à partir de $u(${n}) = ${nb(V[n])}$, elle donnerait $u(${n + 1}) = ${nb(r6(f(V[n], n)))}$.`;
const autres = [[`u(n) ${sg} ${nb(Math.abs(d))}`, (u) => u + d], [`${nb(d > 0 ? 2 : 0.5)} \\times u(n)`, (u) => u * (d > 0 ? 2 : 0.5)], [`${nb(d > 0 ? 3 : 0.8)} \\times u(n)`, (u) => u * (d > 0 ? 3 : 0.8)], [`u(n) ${sg} ${nb(Math.abs(d) + 1)}`, (u) => u + d + Math.sign(d)],
[`u(n) ${sg} ${a}`, (u) => u + Math.sign(d) * a], [`u(n) ${sg} ${nb(Math.abs(d))}n`, (u, n) => u + d * n]].filter(([, f]) => rate(f) >= 0);
const vus = new Set(), faux = autres.filter(([e]) => !vus.has(e) && vus.add(e)).map(([e, f]) => [R(e), passe(f, rate(f))]), haut = Math.max(...V) > 10 ? 2 * Math.ceil((Math.max(...V) + 1) / 2) : 10;
return qcm({
title: 'Du nuage de points à la relation', skill: 'Conjecturer la nature d\'une suite à partir de sa représentation graphique',
statement: `Voici les premiers points $(n\\ ;\\ u(n))$ d'une suite $u$.${nuage([[V, 'ronds']], haut, haut > 10 ? 2 : 1, haut > 10 ? 220 : 200)}Quelle relation de récurrence convient à tous ces points ?`, bon, faux: melange(faux),
hint1: 'Les points sont-ils alignés ? Lis les valeurs des termes, l\'une après l\'autre.', hint2: `On lit $u(0) = ${nb(V[0])}$ et $u(1) = ${nb(V[1])}$. Plusieurs calculs mènent de l'un à l'autre : vérifie ensuite sur $u(2)$.`,
solution: `On lit ${V.map((v, i) => `$u(${i}) = ${nb(v)}$`).join(', ')}.\n\n${genre === '*' ? `Les points ne sont pas alignés. Chaque terme est égal au précédent multiplié par $${nb(x)}$` : `Les points sont alignés. À chaque rang, on ${genre === '+' ? 'ajoute' : 'retire'} $${x}$`} : la relation qui convient est ${bon}.`
});
},
() => {
const [dit, p, u, c, quoi] = cherche(() => {
const [a, t, l, m, q] = pick([
['Une coopérative possède § tonnes de bois. Chaque année, elle en vend ¤, puis en coupe £ tonnes', [20, 25, 40], [100, 200, 300, 400], [30, 120], 'le stock de bois, en tonnes'],
['Un parking à vélos compte § abonnés. Chaque année, ¤ des abonnés partent, puis £ personnes s\'abonnent', [10, 20, 30, 40], [100, 200, 300, 400, 500], [20, 90], 'le nombre d\'abonnés'],
['Un patient reçoit § mg d\'un médicament. En six heures, son corps en élimine ¤ ; on lui en injecte alors £ mg, et ainsi de suite toutes les six heures', [30, 40, 60], [100, 200], [20, 60], 'la masse de médicament, en mg'],
['Un étang contient § truites. Chaque saison, les pêcheurs en prennent ¤, puis on en remet £', [20, 30, 40], [100, 200, 300, 500], [30, 120], 'le nombre de truites']]);
return [a, pick(t), pick(l), 10 * rnd(m[0] / 10, m[1] / 10), q];
}, ([, t, a, k]) => { const g = 1 - t / 100, [y, z] = [a * g + k, (a * g + k) * g + k]; return Number.isInteger(r6(y)) && Number.isInteger(r6(z)) && a !== k && r6(z) !== t && r6(z) !== 100 - t && Math.abs(y - a) > 5 && r6(z) !== r6(a + 2 * (y - a)) && t !== k; });
const q = r6(1 - p / 100), v = r6(u * q + c), w = r6(v * q + c), l = [];
const F0 = [[v, 'C\'est $u(1)$. Il reste une étape complète à faire.'], [r6((r6((u + c) * q) + c) * q), 'Tu as ajouté avant de prendre le pourcentage. Relis l\'ordre des deux changements.'], [r6(u + 2 * (v - u)), 'Tu as supposé que le changement était le même aux deux étapes. Or le pourcentage porte sur une quantité qui a changé.'],
[r6(u * q * q + c), 'Tu as oublié la quantité ajoutée à la fin de la première étape.'], [r6((u * p / 100 + c) * p / 100 + c), `Tu as gardé $${p}${PCT}$ de la quantité. Quelle part reste-t-il quand $${p}${PCT}$ s'en vont ?`]].filter(([x]) => x > 0 && !l.includes(x) && l.push(x));
return exo({
title: 'Un pourcentage, puis une quantité fixe', skill: 'Calculer les termes d\'une suite ni arithmétique ni géométrique', answer: rep(w),
statement: `${dit.replace('§', `$${u}$`).replace('¤', `$${p}${PCT}$`).replace('£', `$${c}$`)}. On note $u(n)$ ${quoi}, après $n$ étapes complètes : $u(0) = ${u}$.\n\nCombien vaut $u(2)$ ?`,
hint1: 'Une étape complète comporte deux changements. Traduis-les dans l\'ordre de l\'énoncé.', hint2: `Quand $${p}${PCT}$ s'en vont, on multiplie par $${nb(q)}$ : $u(n + 1) = ${nb(q)} \\times u(n) + ${c}$.`,
solution: `Il reste $${100 - p}${PCT}$ de la quantité, puis on ajoute $${c}$ : $u(n + 1) = ${nb(q)} \\times u(n) + ${c}$.\n\n• $u(1) = ${nb(q)} \\times ${u} + ${c} = ${nb(v)}$\n• $u(2) = ${nb(q)} \\times ${nb(v)} + ${c} = ${nb(w)}$\n\nCette suite n'est ni arithmétique ni géométrique : on n'ajoute pas toujours la même quantité, et on ne fait pas que multiplier.`,
fautes: F0.map(([x, m]) => ({ a: rep(x), m }))
});
},
() => {
const sens = pick([1, -1]), abs = rnd(0, 1) > 0, [quoi, val, quand] = pick(abs ? (sens > 0 ? [['Le nombre de clients d\'un traiteur', [6, 12, 25], 'mois'], ['La hauteur d\'eau dans un bassin, en cm,', [2, 3, 5], 'jour']] : [['Le stock de papier d\'un imprimeur, en rames,', [15, 25, 40], 'semaine'], ['La longueur d\'un ruban sur sa bobine, en m,', [4, 6, 9], 'jour']])
: (sens > 0 ? [['Le salaire d\'une technicienne', [2, 3, 5], 'année'], ['Le prix d\'une matière première', [4, 8, 11], 'année']] : [['La pression dans une bouteille de gaz', [4, 9, 14], 'jour'], ['La valeur d\'un ordinateur', [18, 24, 35], 'année']])), x = pick(val), q = nb(1 + sens * x / 100), [mot, verbe] = sens > 0 ? ['croissante', 'augmente'] : ['décroissante', 'diminue'], sg = sens > 0 ? '+' : '-';
return ordre({
titre: 'Une justification à remettre dans l\'ordre', competence: 'Démontrer la nature et le sens de variation d\'une suite', redaction: true,
sujet: `${quoi} ${verbe} de $${x}${abs ? '' : PCT}$ chaque ${quand}. On note $u(n)$ cette quantité${abs ? '' : ', strictement positive,'} après $n$ étapes. On justifie que la suite $u$ est ${mot}.`,
etapes: abs ? [`Pour passer d'un terme au suivant, on ${sens > 0 ? 'ajoute' : 'retire'} $${x}$.`, `On a donc, pour tout $n$, $u(n + 1) = u(n) ${sg} ${x}$.`, `Cette relation est celle d'une suite arithmétique, de raison $${sens * x}$.`, `Or cette raison est ${sens > 0 ? 'positive' : 'négative'}.`, `La suite $u$ est donc ${mot}.`]
: [`Après une ${sens > 0 ? 'hausse' : 'baisse'} de $${x}${PCT}$, on a $${100 + sens * x}${PCT}$ de la quantité.`, `Avoir $${100 + sens * x}${PCT}$ de la quantité, c'est la multiplier par $${q}$.`, `On a donc, pour tout $n$, $u(n + 1) = ${q} \\times u(n)$.`, `Cette relation est celle d'une suite géométrique, de raison $${q}$.`, `Cette raison est ${sens > 0 ? 'plus grande que $1$' : 'comprise entre $0$ et $1$'}, et les termes sont positifs : la suite $u$ est donc ${mot}.`],
indice: 'On part de la situation, on écrit une relation, on reconnaît le type de suite, puis on conclut avec la raison.', retenir: 'La nature de la suite se lit sur la relation de récurrence. Le sens de variation se lit ensuite sur la raison.'
});
}
],
4: [
() => {
const k = rnd(3, 4), T2 = (a, r) => suite(k + 1, a, (x) => x + r), Q = (a, t) => suite(k + 1, a, (x) => x * (1 + t / 100)), tot = (l) => somme(l.slice(0, k));
const [a, r, b, t] = cherche(() => [50 * rnd(4, 16), 10 * rnd(2, 9), 50 * rnd(4, 16), pick([5, 10])], ([x, y, z, w]) => { const e = Math.abs(tot(T2(x, y)) - tot(Q(z, w))), h = Math.abs(x - z); return h >= 50 && h <= 150 && e >= 20 && e <= 300 && r6(e * 10) % 1 === 0 && Math.abs(e - h) > 5; });
const A = T2(a, r), B = Q(b, t), [tA, tB] = [tot(A), tot(B)], bon = r6(Math.abs(tA - tB)), l = (U) => U.slice(0, k).map((x) => nb(x)).join(' + '), quoi = pick(['une nacelle', 'une mini-pelle', 'un échafaudage', 'une imprimante 3D professionnelle']), mois = k === 3 ? 'trois' : 'quatre';
const vus = [], F0 = [[A[k - 1] - B[k - 1], 'C\'est l\'écart entre les deux prix du dernier mois. L\'entreprise paie aussi les mois précédents.'], [a - b, 'C\'est l\'écart entre les deux prix du premier mois. Il change ensuite.'], [somme(A) - somme(B), `Compte les mois : l'entreprise loue pendant ${mois} mois, premier mois compris.`],
[tA - somme(suite(k, b, (x) => x + b * t / 100)), `Avec le contrat B, les $${t}${PCT}$ se calculent sur le prix du mois d'avant, et non toujours sur $${b}$ €.`], [k * (a - b), 'Tu as compté le même prix chaque mois. Or les deux prix augmentent.']].map(([x, m]) => [r6(Math.abs(x)), m]).filter(([x]) => x && x !== bon && !vus.includes(x) && vus.push(x));
return exo({
title: 'Deux contrats de location', skill: 'Comparer les sommes de termes de deux suites', answer: rep(bon),
statement: `Une entreprise loue ${quoi} pendant ${mois} mois. Elle hésite entre deux contrats.${tableau([['', 'Premier mois', 'Ensuite, chaque mois'], ['Contrat A', `$${a}$ €`, `$${r}$ € de plus`], ['Contrat B', `$${b}$ €`, `$${t}${PCT}$ de plus`]])}Sur les ${mois} mois, combien d'euros économise-t-elle en choisissant le contrat le moins cher au total ?`,
hint1: 'Pour chaque contrat, écris le prix de chaque mois. Que faut-il calculer ensuite, avant de comparer ?', hint2: `Les prix du contrat A forment une suite arithmétique : $${nb(A[0])}$, $${nb(A[1])}$, etc. Ceux du contrat B, une suite géométrique : $${nb(B[0])}$, $${nb(B[1])}$, etc.`,
solution: `Contrat A : on ajoute $${r}$ chaque mois.\n$$${l(A)} = ${nb(tA)}$$\n\nContrat B : on multiplie par $${nb(1 + t / 100)}$ chaque mois.\n$$${l(B)} = ${nb(tB)}$$\n\nLe contrat ${tA < tB ? 'A' : 'B'} est le moins cher. L'entreprise économise $${nb(Math.max(tA, tB))} - ${nb(Math.min(tA, tB))} = ${nb(bon)}$ €.`,
fautes: F0.map(([x, m]) => ({ a: rep(x), m }))
});
},
() => {
const [q, e] = pick([[2, 2], [2, 3], [2, 4], [3, 2], [3, 3]]), p = q ** e, nom = { 4: ['quart', 'quatre'], 8: ['huitième', 'huit'], 16: ['seizième', 'seize'], 9: ['neuvième', 'neuf'], 27: ['vingt-septième', 'vingt-sept'] }[p], N = cherche(() => rnd(e + 5, 24), (x) => x - e !== x / p && x - e !== p);
const [chose, du, u] = pick([['Des bactéries se développent sur une plaque de culture', 'de la plaque', 'heure'], ['Des algues envahissent un bassin', 'du bassin', 'jour'], ['Une moisissure gagne une cloison humide', 'de la cloison', 'semaine']]), [mot, inv] = q === 2 ? ['double', 'la moitié'] : ['triple', 'le tiers'], des = u === 'heure' ? 'd\'heures' : `de ${u}s`, depart = rnd(0, 1) > 0;
return exo({
title: 'Remonter une croissance exponentielle', skill: 'Raisonner à rebours sur une suite géométrique', answer: String(N - e),
statement: `${chose}. La surface occupée ${mot} chaque ${u}. Au bout de $${N}$ ${u}s, il ne reste plus de place.\n\n` + (depart ? `On recommence l'expérience avec une surface de départ ${nom[1]} fois plus grande. Au bout de combien ${des} n'y aura-t-il plus de place ?` : `Au bout de combien ${des} un ${nom[0]} ${du} était-il occupé ?`),
hint1: depart ? 'Dans la première expérience, à quel moment la surface occupée atteint-elle cette nouvelle surface de départ ?' : 'Pars de la fin et recule, étape par étape. Quelle part était occupée juste avant ?', hint2: depart ? `Au bout d'une ${u}, la surface de départ est multipliée par $${q}$. Continue jusqu'à $${p}$.`.replace('une jour', 'un jour') : `Au bout de $${N - 1}$ ${u}s, la surface occupée valait ${inv} de la surface totale.`,
solution: depart ? `Dans la première expérience, la surface est multipliée par $${Array(e).fill(q).join(' \\times ')} = ${p}$ après $${e}$ ${u}s.\n\nPartir d'une surface ${nom[1]} fois plus grande fait donc gagner $${e}$ ${u}s : il en faut $${N} - ${e} = ${N - e}$.`
: `En reculant d'une étape, on divise la surface par $${q}$.\n\n${Array.from({ length: e }, (_, i) => `• Au bout de $${N - i - 1}$ ${u}s : $\\dfrac{1}{${q ** (i + 1)}}$ de la surface.`).join('\n')}\n\nC'était donc au bout de $${N - e}$ ${u}s.`,
fautes: [[N / p, `Tu as divisé la durée par $${p}$. Cela marcherait si la surface augmentait toujours d'autant. Ici, elle est multipliée à chaque étape.`], ...(e > 2 ? [[N - 1, `Reculer d'une étape divise la surface par $${q}$ seulement.`]] : [[N - 1, `Une étape ne fait que multiplier ou diviser la surface par $${q}$. Est-ce assez ?`]]), [N - p, `On ne retire pas $${p}$ étapes : cherche combien de fois il faut multiplier par $${q}$ pour obtenir $${p}$.`], [N + e, 'Il faut moins de temps, pas davantage : relis la question.']].filter(([x]) => x > 0).map(([x, m]) => ({ a: [...new Set([Math.round(x * 100) / 100, r6(x)])].map((y) => rep(y)), m }))
});
},
() => {
const c = pick([3, 4, 6]), nomC = { 3: 'triangulaires', 4: 'carrés', 6: 'hexagonaux' }[c], pas = c - 1, s = 54, g = { c: C.bleu, w: 3.4 };
let d = '';
if (c === 4) d = [0, 1, 2].map((i) => L(i * s, 0, i * s + s, 0, g) + L(i * s, s, i * s + s, s, g)).join('') + [0, 1, 2, 3].map((i) => L(i * s, 0, i * s, s, g)).join('');
else if (c === 3) { const P = (i) => [i * s / 2 * 1.2, i % 2 ? 0 : s]; d = [0, 1, 2, 3].map((i) => L(...P(i), ...P(i + 1), g)).join('') + [0, 1, 2].map((i) => L(...P(i), ...P(i + 2), g)).join(''); }
else { const w = 62, h = 18, v = 36; d = [0, 1, 2].map((i) => ligne([[i * w, h], [i * w + w / 2, 0], [i * w + w, h]], g) + ligne([[i * w, h + v], [i * w + w / 2, 2 * h + v], [i * w + w, h + v]], g)).join('') + [0, 1, 2, 3].map((i) => L(i * w, h, i * w, h + v, g)).join(''); }
const [B, bon] = cherche(() => { const x = rnd(40, 120); return [x, Math.floor((x - 1) / pas)]; }, ([x, y]) => Math.floor(x / pas) !== y || Math.floor(x / c) !== y && rnd(0, 2) === 0), n = rnd(12, 40), inverse = rnd(0, 2) > 0, u = (k) => 1 + pas * k;
return exo({
title: 'Des cadres soudés en ligne', skill: 'Modéliser un motif par une suite arithmétique', answer: String(inverse ? bon : u(n)),
statement: `Un métallier soude des barres de même longueur pour former des cadres ${nomC} en ligne. Deux cadres voisins ont une barre en commun. Voici une ligne de $3$ cadres.${fig(`Trois cadres ${nomC} en ligne, chacun à ${c} côtés. Deux cadres voisins partagent une barre. Il y a ${u(3)} barres en tout.`, d)}` + (inverse ? `Il dispose de $${B}$ barres. Combien de cadres peut-il former, au maximum, sur une seule ligne ?` : `Combien de barres faut-il pour une ligne de $${n}$ cadres ?`),
hint1: 'Combien de barres faut-il pour le premier cadre ? Et pour chaque cadre ajouté ensuite ?', hint2: `Le premier cadre demande $${c}$ barres. Chaque cadre ajouté en utilise une déjà posée.`,
solution: `On note $u(n)$ le nombre de barres pour $n$ cadres. $u(1) = ${c}$, et chaque nouveau cadre demande $${pas}$ barres : $u(n + 1) = u(n) + ${pas}$. La suite est arithmétique, de raison $${pas}$.\n\n` + (inverse ? `Après le premier cadre, il reste $${B} - ${c} = ${B - c}$ barres. Or $${B - c} = ${pas} \\times ${bon - 1}${B - u(bon) ? ` + ${B - u(bon)}` : ''}$ : on ajoute $${bon - 1}$ cadres.\n\nIl peut former $${bon}$ cadres. On vérifie : $u(${bon}) = ${u(bon)}$ et $u(${bon + 1}) = ${u(bon + 1)}$, pour $${B}$ barres.`
: `Du rang $1$ au rang $${n}$, on ajoute $${n - 1}$ fois $${pas}$ :\n\n$u(${n}) = ${c} + ${n - 1} \\times ${pas} = ${u(n)}$ barres.`),
fautes: (inverse ? [[Math.floor(B / c), `Tu as compté $${c}$ barres pour chaque cadre. Or deux cadres voisins ont une barre en commun.`], [Math.floor(B / pas), `Tu as compté $${pas}$ barres pour chaque cadre. Est-ce vrai pour le premier ?`], [Math.floor((B - c) / pas), 'C\'est le nombre de cadres ajoutés. As-tu compté le premier ?']]
: [[c * n, `Tu as compté $${c}$ barres pour chaque cadre. Or deux cadres voisins ont une barre en commun.`], [pas * n, `Tu as compté $${pas}$ barres pour chaque cadre. Est-ce vrai pour le premier ?`], [c + pas * n, `Le premier cadre est déjà compté : combien de cadres ajoute-t-on ensuite pour en avoir $${n}$ ?`]]).filter(([x], i, l) => x !== (inverse ? bon : u(n)) && l.findIndex((y) => y[0] === x) === i).map(([x, m]) => ({ a: String(x), m }))
});
},
() => {
const [q, b, m, a, r] = cherche(() => [...pick([[2, 1, 5], [2, 2, 4], [2, 3, 4], [3, 1, 4]]), rnd(3, 12), rnd(1, 4)], ([k, v0, n, u0, s]) => { const x = Array.from({ length: n }, (_, i) => i).findIndex((i) => v0 * k ** i > u0 + s * i); return x > 1 && x < n && Array.from({ length: n }, (_, i) => i).every((i) => v0 * k ** i !== u0 + s * i); });
const U = suite(m, a, (x) => x + r), W = suite(m, b, (x) => x * q), k = U.findIndex((x, i) => W[i] > x), der = W[m - 1], haut = 2 * Math.ceil((Math.max(...W, ...U) + 1) / 2), sg = () => pick([1, -1]);
const props = [0, 1, 2, 3, 4].map((g) => {
const v = rnd(0, 1) > 0, s = sg();
return [
() => { const x = v ? r : r === 1 ? 2 : r + s; return { t: `D'un rang au suivant, $u$ augmente de $${x}$.`, p: `Les termes de $u$ sont ${U.map((y) => `$${y}$`).join(', ')} : on ajoute $${r}$ à chaque rang.` }; },
() => ({ t: `D'un rang au suivant, $v$ augmente de $${v ? 100 * (q - 1) : s > 0 ? 100 * q : q === 2 ? 50 : 100}${PCT}$.`, p: `Chaque terme de $v$ est ${q === 2 ? 'le double' : 'le triple'} du précédent. C'est une hausse de $${100 * (q - 1)}${PCT}$.` }),
() => ({ t: `Le premier rang où $v$ dépasse $u$ est le rang $${v ? k : k + s}$.`, p: `$v(${k - 1}) = ${W[k - 1]}$ et $u(${k - 1}) = ${U[k - 1]}$ ; $v(${k}) = ${W[k]}$ et $u(${k}) = ${U[k]}$. C'est donc au rang $${k}$.` }),
() => ({ t: `Au rang $${m}$, on aura $v(${m}) = ${v ? der * q : s > 0 ? der * (q + 1) : 2 * der - W[m - 2]}$.`, p: `$v(${m}) = ${q} \\times v(${m - 1}) = ${q} \\times ${der} = ${der * q}$.` }),
() => ({ t: `Au rang $10$, on aura $u(10) = ${v ? a + 10 * r : a + (10 + s) * r}$.`, p: `De $u(0)$ à $u(10)$, on ajoute $10$ fois $${r}$ : $u(10) = ${a} + 10 \\times ${r} = ${a + 10 * r}$.` })
].map((f) => ({ ...f(), v }))[g];
});
if (!props.some((x) => x.v)) return this.familles_1T3()[4][3]();
if (props.every((x) => x.v)) return this.familles_1T3()[4][3]();
return multi({
titre: 'Juger des affirmations sur deux suites', competence: 'Exploiter les représentations graphiques de deux suites',
sujet: `La suite $u$ (points ronds) est arithmétique. La suite $v$ (points carrés) est géométrique. Voici leurs premiers termes.${nuage([[U, 'ronds', 'u'], [W, 'carrés', 'v']], haut, 2, 230)}`, propositions: props,
indice: 'Écris les termes de chaque suite dans un tableau, rang par rang, avant de juger.', indice2: `On lit $u(0) = ${U[0]}$ et $u(1) = ${U[1]}$, puis $v(0) = ${W[0]}$ et $v(1) = ${W[1]}$.`
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1T3"] = "6dd04a";
