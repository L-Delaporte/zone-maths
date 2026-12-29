// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/4N2.js, js/familles/4N1.js, js/familles/4N3.js, js/familles/4N4.js, js/familles/4N5.js, js/familles/4G1.js, js/familles/4G2.js, js/familles/4G3.js, js/familles/4G4.js, js/familles/4D1.js, js/familles/4D2.js, js/familles/4P1.js, js/familles/4P2.js, js/familles/4A1.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const milliers = (s, sep) => s.replace(/^(-?)(\d{4,})/, (m, a, b) => a + b.replace(/\B(?=(\d{3})+$)/g, sep));
const nb = (x) => milliers(G.formatDecimal(x), '\\,');
const frac = (n, d) => `${n * d < 0 ? '-' : ''}\\dfrac{${nb(Math.abs(n))}}{${nb(Math.abs(d))}}`;
const abs = (x) => (typeof x === 'string' ? x.replace(/^\s*-\s*/, '') : nb(Math.abs(x)));
const C = {
encre: 'var(--text-main, #0f172a)', gris: 'var(--text-muted, #64748b)', fond: 'var(--bg-surface, #ffffff)',
bleu: 'var(--fig-bleu, #2563eb)', rouge: 'var(--fig-rouge, #dc2626)', vert: 'var(--fig-vert, #047857)', violet: 'var(--fig-violet, #7c3aed)', orange: 'var(--fig-orange, #b45309)'
};
const R = (v) => Math.round(v * 10) / 10;
const moins = (s) => String(s).replace(/-(?=[\d∞])/g, '\u2212');
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.t || 14}" font-weight="${o.g || 600}" fill="${o.c || C.encre}"${o.h ? ` stroke="${C.fond}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"` : ''}>${moins(s)}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || C.encre}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''} stroke-linecap="round"/>`;
const plein = (o) => `fill="${o.fond || 'none'}" fill-opacity="${o.fond ? o.f || 0.18 : 0}" stroke="${o.c || C.encre}" stroke-width="${o.w === undefined ? 2 : o.w}"${o.d ? ` stroke-dasharray="${o.d}"` : ''} stroke-linejoin="round"`;
const rect = (x, y, w, h, o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" ${plein(o)}/>`;
const ligne = (P, o = {}) => `<polyline points="${P.map((p) => `${R(p[0])},${R(p[1])}`).join(' ')}" fill="none" stroke="${o.c || C.encre}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
const ellipse = (x, y, rx, ry, o = {}) => `<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(rx)}" ry="${R(ry)}" ${plein(o)}/>`;
const vers = (A, B, d) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return [A[0] + (B[0] - A[0]) * d / l, A[1] + (B[1] - A[1]) * d / l]; };
const long = (s, t = 14) => String(s).replace(/<[^>]*>/g, '').length * t * 0.56;
const nom = (P, s, centre, o = {}) => { const Q = vers(P, centre, -14); return T(Q[0], Q[1] + 5, s, Object.assign({ g: 700, h: 1 }, o)); };
const cadre = (dessin) => {
const X = [], Y = [], add = (x, y) => { X.push(x); Y.push(y); };
for (const m of dessin.matchAll(/<(line|rect|polygon|polyline|circle|ellipse|text|path)\b([^>]*)>([^<]*)/g)) {
const v = (k) => Number((m[2].match(new RegExp(`(?:^|\\s)${k}="([^"]*)"`)) || [])[1] || 0);
if (m[1] === 'line') { add(v('x1'), v('y1')); add(v('x2'), v('y2')); }
if (m[1] === 'rect') { add(v('x'), v('y')); add(v('x') + v('width'), v('y') + v('height')); }
if (m[1] === 'circle') { add(v('cx') - v('r'), v('cy') - v('r')); add(v('cx') + v('r'), v('cy') + v('r')); }
if (m[1] === 'ellipse') { add(v('cx') - v('rx'), v('cy') - v('ry')); add(v('cx') + v('rx'), v('cy') + v('ry')); }
if (m[1] === 'polygon' || m[1] === 'polyline') for (const p of m[2].match(/points="([^"]*)"/)[1].split(' ')) { const [x, y] = p.split(',').map(Number); add(x, y); }
if (m[1] === 'path') for (const p of m[2].matchAll(/[MLQTC ,]\s*(-?[\d.]+)[ ,](-?[\d.]+)/g)) add(+p[1], +p[2]);
if (m[1] === 'text') {
const l = long(m[3], v('font-size')), a = (m[2].match(/text-anchor="(\w+)"/) || [])[1], x = v('x') - (a === 'end' ? l : a === 'start' ? 0 : l / 2);
add(x, v('y') - v('font-size') * 0.85); add(x + l, v('y') + v('font-size') * 0.3);
}
}
return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)];
};
const fig = (description, dessin, marge = 6) => {
const [x0, y0, x1, y1] = cadre(dessin), w = Math.ceil(x1 - x0 + 2 * marge), h = Math.ceil(y1 - y0 + 2 * marge);
return `\n\n<svg class="geo-svg-figure" viewBox="${Math.floor(x0 - marge)} ${Math.floor(y0 - marge)} ${w + 1} ${h + 1}" width="${w + 1}" height="${h + 1}" style="width:100%; max-width:${w + 1}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${moins(description).replace(/"/g, '&quot;').replace(/\s+/g, ' ').trim()}" xmlns="http://www.w3.org/2000/svg">${dessin}</svg>\n\n`;
};
const barre = (x, y, s, o = {}) => (s[0] === '!' ? T(x, y, s.slice(1), o) + L(x - 5, y - 13, x + 5, y - 13, { c: o.c, w: 1.6 }) : T(x, y, s, o));
const arbre = (branches, o = {}) => {
const e = 40, feuilles = branches.reduce((n, b) => n + Math.max(1, (b.suites || []).length), 0), mot = (s) => (s[0] === '!' ? `contraire de ${s.slice(1)}` : s); let k = 0, s = ''; const dit = [];
const trait = (A, B, p) => { const M = [A[0] + (B[0] - A[0]) * 0.55, A[1] + (B[1] - A[1]) * 0.55]; return L(A[0], A[1], B[0], B[1], { w: 1.6 }) + (p === undefined ? '' : T(M[0], M[1] + 5, p, { t: 13, h: 1, c: C.bleu })); };
const O = [0, (feuilles - 1) * e / 2];
for (const b of branches) {
const n = Math.max(1, (b.suites || []).length), y = (k + (n - 1) / 2) * e, N = [112, y];
s += trait(O, [N[0] - 12, y], b.p) + barre(N[0], y + 5, b.nom, { g: 700 }); dit.push(`${mot(b.nom)}${b.p === undefined ? '' : ` : ${b.p}`}`);
(b.suites || []).forEach((c, i) => { const z = (k + i) * e; s += trait([N[0] + 12, y], [218, z], c.p) + barre(230, z + 5, c.nom, { g: 700 }); dit.push(`${mot(b.nom)} puis ${mot(c.nom)}${c.p === undefined ? '' : ` : ${c.p}`}`); });
k += n;
}
return fig(o.dit || `Arbre pondéré. ${dit.join(' ; ')}.`, s);
};
const caseT = (v) => {
const t = String(v).trim();
if (!t || t.includes('$') || /[a-zà-ÿ]{3,}/i.test(t.replace(/infini/g, ''))) return t;
return `$${t.replace(/\u2212/g, '-').replace(/infini|∞/g, '\\infty').replace(/√(\d+)/g, '\\sqrt{$1}').replace(/(\d),(\d)/g, '$1{,}$2').replace(/(\\sqrt\{\d+\}|\d+)\/(\d+)/g, '\\frac{$1}{$2}')}$`;
};
const tableauMd = (lignes) => `\n\n${[lignes[0], lignes[0].map(() => '---'), ...lignes.slice(1)].map((l) => `| ${l.join(' | ')} |`).join('\n')}\n\n`;
const signes = (o) => tableauMd([[caseT(o.nom || 'x'), ...[].concat(...o.x.map((v, i) => (i ? ['', caseT(v)] : [caseT(v)])))],
...o.lignes.map((l) => [caseT(l[0]), '', ...l.slice(1).map((m) => (m === '||' ? '$\\Vert$' : caseT(m))), ''])]);
const variations = (o) => {
const lu = (t) => { const s = String(t).trim().replace(',', '.').replace('\u2212', '-'); if (/∞|infini/.test(s)) return /-/.test(s) ? -Infinity : Infinity; const m = s.match(/^(-?[\d.]+)(?:\/([\d.]+))?$/); return m ? m[1] / (m[2] || 1) : NaN; };
const interdit = (i) => String(o.v[i]).includes('||'), bord = (i, k) => lu(interdit(i) ? o.v[i].split('||')[k] : o.v[i]);
const nomF = o.nom || 'f(x)', dernier = o.x.length - 1, sens = o.sens || o.signe || o.v.slice(1).map((_, i) => (bord(i + 1, 0) > bord(i, 1) ? '+' : '-'));
const ligne = (nom, entre, sous) => [nom, ...[].concat(...o.x.map((_, i) => (i ? [entre(i - 1), sous(i)] : [sous(0)])))];
const val = (i) => (interdit(i) ? `$${o.v[i].split('||').map((t) => caseT(t).replace(/\$/g, '')).join(' \\Vert ').trim()}$` : caseT(o.v[i]));
return tableauMd([ligne(caseT(o.var || 'x'), () => '', (i) => caseT(o.x[i])),
...(o.signe ? [ligne(caseT(nomF.replace(/^(\w)/, "$1'")), (i) => caseT(o.signe[i]), (i) => (interdit(i) ? '$\\Vert$' : i && i < dernier ? '$0$' : ''))] : []),
ligne(caseT(nomF), (i) => ({ '+': '↗', '=': '→' }[sens[i]] || '↘'), val)]);
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
atelierTableaux: { arbre, signes, variations }
});
})();
window.MathsGenerators.registerCollege({
generate4D2(tier = 1, mastery = 0) {
return this._h4_run('4D2', tier, mastery);
},
_h4_cfg4D2() {
const CONTR = 'Événement contraire : $P(\\text{non } A) = 1 - P(A)$. La somme des probabilités de toutes les issues d\'une expérience vaut 1.';
const EQUI = 'Situation d\'équiprobabilité : $P = \\frac{\\text{nombre d\'issues favorables}}{\\text{nombre total d\'issues}}$.';
const ARBRE = 'Sur un arbre, on multiplie les probabilités le long d\'un chemin, et on additionne les probabilités des chemins qui réalisent l\'événement.';
return {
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
},
_h4_apl4D2(q) {
const t = String(q.title).replace(/\s*\(4ème\)\s*$/, '').replace(/^Défi\s*:\s*/, '').replace(/ : /g, ', ');
q.title = 'Pour aller plus loin : ' + t.charAt(0).toLowerCase() + t.slice(1);
q.statement = '**Pour aller plus loin** (deux épreuves).\n' + q.statement;
return q;
},
_h4_base4D2(tier = 1, mastery = 0) {
const q = this._h4_baseCore4D2(tier, mastery);
return this.resolveTier(tier) >= 3 ? this._h4_apl4D2(q) : q;
},
_h4_baseCore4D2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const vtype = this.randChoice(['contrary_dec', 'contrary_frac', 'sum_probs']);
if (vtype === 'contrary_dec') {
let pStep; do { pStep = this.randInt(1, 19); } while (pStep === 10);
const p = +(pStep * 0.05).toFixed(2);
const ans = +(1 - p).toFixed(2);
return {
chapterId: '4D2',
tier: 1,
title: "Calcul de l'événement contraire (4ème)",
statement: `La probabilité d'un événement $A$ est $P(A) = ${p}$.\n**Quelle est la probabilité de l'événement contraire $\\bar{A}$ ?**`,
type: "exact",
answer: this.formatDecimal(ans, { text: true }),
hint1: "Formule fondamentale : $P(\\bar{A}) = 1 - P(A)$.",
solution: `$$P(\\bar{A}) = 1 - ${p} = ${ans}$$`
};
} else if (vtype === 'contrary_frac') {
const den = this.randInt(3, 15);
const num = this.randInt(1, den - 1);
const ansNum = den - num;
const [sN, sD] = this.simplifyFraction(ansNum, den);
const ans = sD === 1 ? `${sN}` : `${sN}/${sD}`;
const needSimp = (sN !== ansNum || sD !== den);
return {
chapterId: '4D2',
tier: 1,
title: "Événement contraire sous forme de fraction (4ème)",
statement: `La probabilité d'un événement $E$ est $P(E) = \\frac{${num}}{${den}}$.\n**Quelle est la probabilité de l'événement contraire $\\bar{E}$ ?**\n*(Réponse sous forme de fraction)*`,
type: "exact",
answer: ans,
hint1: `Calcule $1 - \\frac{${num}}{${den}} = \\frac{${den}}{${den}} - \\frac{${num}}{${den}}$.`,
solution: needSimp
? `$$P(\\bar{E}) = 1 - \\frac{${num}}{${den}} = \\frac{${den} - ${num}}{${den}} = \\frac{${ansNum}}{${den}} = ${this.formatFraction(ansNum, den)}$$`
: `$$P(\\bar{E}) = 1 - \\frac{${num}}{${den}} = \\frac{${den} - ${num}}{${den}} = \\frac{${ansNum}}{${den}}$$`
};
} else {
const n = this.randInt(3, 20), q = this.randChoice(['sum', 'sum', 'each']);
if (q === 'sum' && this.randInt(1, 4) > 1) {
let a, b; do { a = this.randInt(5, 45); b = 10 * this.randInt(1, 4); } while (a % 10 === 0 || a + b > 80);
const c = 100 - a - b, liste = (...l) => l.map(x => `$${this.formatDecimal(x / 100)}$`).join(' ; ');
const bon = liste(a, b, c), choix = this.shuffle([bon, liste(a, b, c - 10), liste(a, b, c + 10), liste(a, b, 100 - a - b / 10)]);
const col = this.randChoice(['rouge, bleu et vert', 'jaune, vert et rose', 'blanc, gris et noir']);
return {
chapterId: '4D2', tier: 1, title: "Somme des probabilités de toutes les issues (4ème)",
statement: `Une roue a trois secteurs : ${col}. Ils n'ont pas tous la même taille.\n**Quelle liste peut donner les probabilités de ces trois issues ?**`,
type: "mcq", options: choix, answer: bon, correctIndex: choix.indexOf(bon),
hint1: 'La roue s\'arrête forcément sur l\'une des trois couleurs. Que vaut la somme des trois probabilités ?',
hint2: 'Additionne les trois nombres de chaque liste, en écrivant deux chiffres après la virgule.',
solution: `La somme des probabilités de toutes les issues vaut $1$. Une seule liste convient :\n$$${this.formatDecimal(a / 100)} + ${this.formatDecimal(b / 100)} + ${this.formatDecimal(c / 100)} = 1$$`
};
}
const ctx = this.randChoice([
`On lance un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.`,
`Une roue est partagée en $${n}$ secteurs identiques, numérotés de 1 à $${n}$ ; on la fait tourner.`,
`Une urne contient $${n}$ boules indiscernables au toucher, numérotées de 1 à $${n}$ ; on en tire une au hasard.`,
`On écrit les prénoms de $${n}$ amis sur des papiers identiques et on en tire un au sort.`
]);
const fr1 = `1/${n}`;
const [ans, bad] = q === 'sum' ? ['1', ['0', '100', String(n), fr1]] : [fr1, ['1', String(n), `1/${n - 1}`, '1/2']];
const opts = this.shuffle([ans, ...this.shuffle(bad.filter((x, i, l) => x !== ans && l.indexOf(x) === i)).slice(0, 3)]);
return {
chapterId: '4D2',
tier: 1,
title: q === 'sum' ? "Somme des probabilités de toutes les issues (4ème)" : "Probabilité d'une issue en situation d'équiprobabilité (4ème)",
statement: q === 'sum' ? `${ctx}\n**Que vaut la somme des probabilités de toutes les issues possibles de cette expérience ?**` : `${ctx}\nToutes les issues ont la même probabilité.\n**Quelle est la probabilité de chacune des issues ?**`,
type: "mcq",
options: opts,
answer: ans,
correctIndex: opts.indexOf(ans),
hint1: q === 'sum' ? 'Il est certain que l\'une des issues se produira : quelle est la probabilité d\'un événement certain ?' : 'Les probabilités de toutes les issues ont pour somme 1 et elles sont toutes égales.',
hint2: 'Une probabilité est comprise entre 0 et 1 ; la somme des probabilités de toutes les issues d\'une expérience vaut 1 (événement certain).',
solution: q === 'sum'
? `L'événement « obtenir l'une des $${n}$ issues » est certain : la somme des probabilités de toutes les issues vaut toujours **1** (et non le nombre d'issues, ni 100 : 100 % correspond à 1).`
: `Les $${n}$ issues sont équiprobables et leurs probabilités ont pour somme 1, donc chacune a pour probabilité $\\frac{1}{${n}}$.`,
_v: { k: '4D2.sum', q, n }
};
}
} else if (t === 2) {
const vtype = this.randChoice(['lottery_loss', 'not_red_urn', 'die_not_value']);
if (vtype === 'lottery_loss') {
const tot = this.randChoice([100, 1000]);
const gag = tot === 100 ? this.randInt(5, 45) : this.randInt(20, 250);
const perd = +((tot - gag) / tot).toFixed(3);
return {
chapterId: '4D2',
tier: 2,
title: "Tirage sans succès (4ème)",
statement: `Une loterie compte $${tot}$ billets dont $${gag}$ sont gagnants. Quelle est la probabilité de tirer un billet perdant sous forme décimale ?`,
type: "exact",
answer: this.formatDecimal(perd, { text: true }),
hint1: `Il y a $${tot} - ${gag}$ billets perdants sur $${tot}$.`,
solution: `$$P(\\text{Perdant}) = 1 - \\frac{${gag}}{${tot}} = \\frac{${tot - gag}}{${tot}} = ${perd}$$`
};
} else if (vtype === 'not_red_urn') {
const colors = [
{ name: 'rouges', single: 'rouge', count: this.randInt(2, 8) },
{ name: 'vertes', single: 'verte', count: this.randInt(2, 8) },
{ name: 'bleues', single: 'bleue', count: this.randInt(2, 8) }
];
if (Math.random() < 0.35) {
colors.push({ name: 'jaunes', single: 'jaune', count: this.randInt(2, 6) });
}
const tot = colors.reduce((acc, c) => acc + c.count, 0);
const targetColor = this.randChoice(colors);
const notCount = tot - targetColor.count;
const [sN, sD] = this.simplifyFraction(notCount, tot);
const ans = `${sN}/${sD}`;
const descList = colors.map(c => `$${c.count}$ boules ${c.name}`).join(', ');
return {
chapterId: '4D2',
tier: 2,
title: "Probabilité de ne pas tirer une couleur (4ème)",
statement: `Une boîte contient ${descList} (soit $${tot}$ boules au total).\n**Quelle est la probabilité de tirer une boule qui NE soit PAS ${targetColor.single} ?**\n*(Réponse sous forme de fraction)*`,
type: "exact",
answer: ans,
hint1: `Les boules non ${targetColor.name} sont au nombre de $${tot} - ${targetColor.count} = ${notCount}$ boules sur $${tot}$.`,
solution: `$$P(\\text{non ${targetColor.single}}) = \\frac{${tot} - ${targetColor.count}}{${tot}} = \\frac{${notCount}}{${tot}} = ${this.formatFraction(notCount, tot)}$$`
};
} else {
const faces = this.randChoice([6, 8, 10, 12]);
const target = this.randInt(1, faces);
const notCount = faces - 1;
const [sN, sD] = this.simplifyFraction(notCount, faces);
const ans = `${sN}/${sD}`;
return {
chapterId: '4D2',
tier: 2,
title: "Ne pas obtenir un résultat donné au dé (4ème)",
statement: `On lance un dé équilibré à $${faces}$ faces numérotées de 1 à $${faces}$.\n**Quelle est la probabilité de NE PAS obtenir le nombre ${target} ?**\n*(Réponse sous forme de fraction)*`,
type: "exact",
answer: ans,
hint1: `Il y a $${faces} - 1 = ${notCount}$ faces différentes de ${target} sur ${faces} faces au total.`,
solution: `$$P(\\text{non } ${target}) = 1 - P(${target}) = 1 - \\frac{1}{${faces}} = \\frac{${notCount}}{${faces}} = ${this.formatFraction(notCount, faces)}$$`
};
}
} else if (t === 3) {
const vtype = this.randChoice(['two_coins', 'coin_and_die']);
const FR = (a, b) => { const [p, q] = this.simplifyFraction(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
const ARBRE = 'Dans un arbre de probabilités, la probabilité d\'une issue (un chemin) est le **produit** des probabilités rencontrées sur les branches de ce chemin ; la probabilité d\'un événement est la **somme** des probabilités des chemins qui le réalisent.';
if (vtype === 'two_coins') {
const obj = this.randChoice([
{ txt: 'On lance consécutivement deux pièces de monnaie équilibrées.', a: 'Pile', b: 'Face', sa: 'P', sb: 'F' },
{ txt: 'On lance deux fois de suite une pièce de monnaie équilibrée.', a: 'Pile', b: 'Face', sa: 'P', sb: 'F' },
{ txt: 'Un jeton a une face rouge et une face bleue ; on le lance deux fois de suite (chaque face a autant de chances d\'apparaître).', a: 'rouge', b: 'bleu', sa: 'R', sb: 'B' },
{ txt: 'Une roue est partagée en deux secteurs égaux, l\'un blanc et l\'autre noir ; on la fait tourner deux fois.', a: 'blanc', b: 'noir', sa: 'B', sb: 'N' }
]);
const [A, B] = [obj.sa, obj.sb];
const E = [
{ id: 'aa', txt: `obtenir deux fois « ${obj.a} »`, f: 1, bad: 3 },
{ id: 'bb', txt: `obtenir deux fois « ${obj.b} »`, f: 1, bad: 3 },
{ id: 'ab', txt: `obtenir exactement une fois « ${obj.a} » (dans n'importe quel ordre)`, f: 2, bad: 3 },
{ id: 'a+', txt: `obtenir au moins une fois « ${obj.a} »`, f: 3, bad: 1.5 },
{ id: 'b+', txt: `obtenir au moins une fois « ${obj.b} »`, f: 3, bad: 1.5 },
{ id: 'eq', txt: 'obtenir deux fois le même résultat', f: 2, bad: 1.5 },
{ id: 'ne', txt: 'obtenir deux résultats différents', f: 2, bad: 3 }
];
const ev = this.randChoice(E), ans = FR(ev.f, 4);
const dal = ev.bad === 3 ? '1/3' : '2/3';
const opts = this.shuffle([ans, dal, ...this.shuffle(['1/4', '1/2', '3/4'].filter(x => x !== ans)).slice(0, 2)]);
const paths = [[A, A], [A, B], [B, A], [B, B]];
const ok = { aa: p => p[0] === A && p[1] === A, bb: p => p[0] === B && p[1] === B, ab: p => p[0] !== p[1], 'a+': p => p.includes(A), 'b+': p => p.includes(B), eq: p => p[0] === p[1], ne: p => p[0] !== p[1] }[ev.id];
const good = paths.filter(ok).map(p => `(${p[0]} ; ${p[1]})`);
return {
chapterId: '4D2',
tier: 3,
title: obj.sa === 'P' ? "Deux lancers de pièces (4ème)" : obj.sa === 'R' ? "Deux lancers d'un jeton bicolore (4ème)" : "Deux tours de roue (4ème)",
statement: `${obj.txt}\n**Quelle est la probabilité d'${ev.txt} ?**`,
type: "mcq",
options: opts,
answer: ans,
correctIndex: opts.indexOf(ans),
hint1: 'Dessine l\'arbre des deux lancers : combien y a-t-il de chemins, et lesquels conviennent ?',
hint2: `${ARBRE} Chaque chemin a ici la même probabilité.`,
solution: `**Étape 1 (arbre).** Notons ${A} pour « ${obj.a} » et ${B} pour « ${obj.b} ». L'arbre a $4$ chemins équiprobables : $(${A} ; ${A})$, $(${A} ; ${B})$, $(${B} ; ${A})$, $(${B} ; ${B})$, chacun de probabilité $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$.\n**Étape 2.** Chemins favorables : $${good.join(' ~;~ ')}$, soit $${ev.f}$ chemin${ev.f > 1 ? 's' : ''}.\n**Conclusion :** $P = \\frac{${ev.f}}{4}${ev.f === 2 ? ' = \\frac{1}{2}' : ''}$.\n**Attention :** « ${obj.a} puis ${obj.b} » et « ${obj.b} puis ${obj.a} » sont deux issues distinctes ; compter seulement trois cas (deux « ${obj.a} », deux « ${obj.b} », un de chaque) est faux car ces trois cas ne sont pas équiprobables.`,
_v: { k: '4D2.pp', id: ev.id }
};
} else {
const n = this.randChoice([4, 6, 8, 10, 12]), side = this.randChoice(['Pile', 'Face']);
const ty = this.randChoice(['pair', 'impair', 'multiple', 'face', 'sup_eg', 'inf_eg']);
const m = this.randChoice([3, 4, 5].filter(d => d < n)), s = ty === 'face' ? this.randInt(1, n) : this.randInt(2, n - 1);
const txt = { pair: 'un nombre pair', impair: 'un nombre impair', multiple: `un multiple de $${m}$`, face: `le nombre $${s}$`, sup_eg: `un nombre supérieur ou égal à $${s}$`, inf_eg: `un nombre inférieur ou égal à $${s}$` }[ty];
const L = []; for (let x = 1; x <= n; x++) if ({ pair: x % 2 === 0, impair: x % 2 === 1, multiple: x % m === 0, face: x === s, sup_eg: x >= s, inf_eg: x <= s }[ty]) L.push(x);
const fav = L.length, ans = FR(fav, 2 * n);
const bad = [FR(fav, n), FR(n + 2 * fav, 2 * n), FR(fav + 1, n + 2), FR(1, 2 * n), FR(fav + 1, 2 * n)]
.filter((d, i, a) => d !== ans && a.indexOf(d) === i && this._h5_pval(d) < 1).slice(0, 3);
const opts = this.shuffle([ans, ...bad]);
return {
chapterId: '4D2',
tier: 3,
title: "Événement à deux épreuves successives (4ème)",
statement: `On lance une pièce de monnaie équilibrée, puis un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.\n**Quelle est la probabilité d'obtenir « ${side} » et ${txt} ?**`,
type: "mcq",
options: opts,
answer: ans,
correctIndex: opts.indexOf(ans),
hint1: 'Fais un arbre : première épreuve la pièce, deuxième épreuve le dé. Cherche la probabilité de chaque branche du chemin demandé.',
hint2: ARBRE,
solution: `**Étape 1 (pièce).** $P(\\text{${side}}) = \\frac{1}{2}$.\n**Étape 2 (dé).** Faces qui conviennent : $${L.join(' ; ')}$, soit $${fav}$ sur $${n}$ : probabilité $\\frac{${fav}}{${n}}$.\n**Étape 3 (chemin).** On **multiplie** les probabilités le long du chemin : $P = \\frac{1}{2} \\times \\frac{${fav}}{${n}} = \\frac{${fav}}{${2 * n}}${this.gcd(fav, 2 * n) > 1 ? ` = ${this._h4_fr(fav, 2 * n)}` : ''}$.\n**Attention :** il ne faut pas additionner les deux probabilités : « ${side} » **et** ${txt.replace(/\$/g, '')} est un seul chemin de l'arbre.`,
_v: { k: '4D2.pd', n, ty, s, m }
};
}
} else {
const vtype = this.randChoice(['same_color_replace', 'diff_color_replace']);
const c1 = this.randInt(2, 7);
const c2 = this.randInt(2, 7);
const tot = c1 + c2;
if (vtype === 'same_color_replace') {
const colorName = this.randChoice(['vertes', 'rouges', 'blanches', 'bleues']);
const num = c1 * c1;
const den = tot * tot;
const [sN, sD] = this.simplifyFraction(num, den);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: '4D2',
tier: 4,
title: "Défi : Tirage successif avec remise (4ème)",
statement: `Dans une urne contenant $${c1}$ boules ${colorName} et $${c2}$ boules noires (soit $${tot}$ boules au total), on tire $2$ boules successivement **avec remise**.\n**Quelle est la probabilité de tirer $2$ boules ${colorName} ?**\n*(Réponse sous forme de fraction)*`,
type: "exact",
answer: ansStr,
hint1: `À chaque tirage, la probabilité est $\\frac{${c1}}{${tot}}$. Les deux tirages étant indépendants avec remise, multiplie les probabilités.`,
solution: `$$P = \\frac{${c1}}{${tot}} \\times \\frac{${c1}}{${tot}} = \\frac{${num}}{${den}} = ${this.formatFraction(num, den)}$$`
};
} else {
const num = 2 * c1 * c2;
const den = tot * tot;
const [sN, sD] = this.simplifyFraction(num, den);
const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
return {
chapterId: '4D2',
tier: 4,
title: "Défi : Deux boules de couleurs distinctes avec remise (4ème)",
statement: `Une boîte contient $${c1}$ boules blanches et $${c2}$ boules noires ($${tot}$ au total). On tire deux boules successivement **avec remise**.\n**Quelle est la probabilité de tirer une boule blanche et une boule noire (dans n'importe quel ordre) ?**\n*(Réponse sous forme de fraction)*`,
type: "exact",
answer: ansStr,
hint1: `Deux chemins réalisent cet événement : $(B, N)$ et $(N, B)$. Calcule $2 \\times \\left(\\frac{${c1}}{${tot}} \\times \\frac{${c2}}{${tot}}\\right)$.`,
solution: `$$P = 2 \\times \\left(\\frac{${c1}}{${tot}} \\times \\frac{${c2}}{${tot}}\\right) = \\frac{${num}}{${den}} = ${this.formatFraction(num, den)}$$`
};
}
}
},
_h4_fams4D2(t) {
const Q = o => this._h4_Q('4D2', t, o);
const fd = v => this.formatDecimal(v);
const F = (n, d) => this._h4_fr(n, d);
const A = (n, d) => this.fracAnswer(n, d);
const ARBRE = 'Dans un arbre de probabilités, la probabilité d\'une issue (un chemin) est le **produit** des probabilités rencontrées sur les branches de ce chemin ; la probabilité d\'un événement est la **somme** des probabilités des chemins qui le réalisent.';
const CONTR = 'Événement contraire : $P(\\text{non } A) = 1 - P(A)$. La somme des probabilités de toutes les issues d\'une expérience vaut 1.';
const EQUI = 'Dans une situation d\'équiprobabilité : $P = \\frac{\\text{nombre d\'issues favorables}}{\\text{nombre total d\'issues}}$.';
const FS = (n, d) => this.gcd(n, d) > 1 ? `\\frac{${n}}{${d}} = ${F(n, d)}` : `\\frac{${n}}{${d}}`;
const dt = v => this.formatDecimal(v, { text: true });
const T = {
1: [
() => {
let a, b; do { a = this.randInt(5, 60); b = this.randInt(5, 60); } while (a + b >= 95);
const c = 100 - a - b;
const col = this.randChoice([['rouge', 'vert', 'bleu'], ['A', 'B', 'C'], ['pique', 'cœur', 'trèfle']]);
return Q({
title: 'Probabilité de la dernière issue',
statement: `Une roue de loterie a trois secteurs : ${col[0]}, ${col[1]} et ${col[2]}. La probabilité d'obtenir ${col[0]} est $${fd(a / 100)}$ et celle d'obtenir ${col[1]} est $${fd(b / 100)}$.\n**Quelle est la probabilité d'obtenir ${col[2]} ?** (écriture décimale)`,
answer: dt(c / 100),
hint1: 'Les trois issues sont les seules possibles : que vaut la somme de leurs probabilités ?',
hint2: CONTR,
solution: `La somme des probabilités des trois issues vaut 1, donc :\n$$P(\\text{${col[2]}}) = 1 - ${fd(a / 100)} - ${fd(b / 100)} = ${fd(c / 100)}$$`,
_v: { k: '4D2.derniere', a, b }
});
},
() => {
const parts = this.shuffle(this.randChoice([[1, 2, 9], [1, 3, 8], [1, 4, 7], [1, 5, 6], [2, 3, 7], [2, 4, 6], [3, 4, 5], [1, 2, 3, 6], [1, 2, 4, 5]]));
const coul = ['rouge', 'bleu', 'vert', 'jaune'].slice(0, parts.length);
const i = this.randInt(0, parts.length - 1), ang = parts[i] * 30;
const liste = coul.map((c, j) => `${c} ($${parts[j] * 30}^\\circ$)`).join(', ');
return Q({
title: 'Probabilité sur une roue à secteurs inégaux',
statement: `Une roue bien équilibrée est partagée en secteurs de tailles différentes : ${liste}.\n**Quelle est la probabilité que la roue s'arrête sur le secteur ${coul[i]} ?** (Réponse sous forme de fraction)`,
answer: A(ang, 360),
hint1: 'Les secteurs n\'ont pas la même taille : la probabilité de s\'arrêter sur un secteur est le quotient de son angle par l\'angle d\'un tour complet.',
hint2: `Un tour complet mesure $360^\\circ$ : écris le quotient $\\frac{${ang}}{360}$, puis simplifie-le.`,
solution: `Le secteur ${coul[i]} mesure $${ang}^\\circ$ sur $360^\\circ$, donc :\n$$P(\\text{${coul[i]}}) = ${FS(ang, 360)}$$\n**Attention :** les secteurs n'ont pas la même taille : c'est l'angle qui compte, pas le nombre de secteurs.`,
_v: { k: '4D2.secteur', ang }
});
},
() => {
let a, b, c, d;
do { a = this.randInt(25, 45); b = this.randInt(25, 45); c = this.randInt(5, 15); d = 100 - a - b - c; } while (d < 5);
const mode = this.randChoice(['last', 'contraire', 'ou']);
const val = mode === 'last' ? d : mode === 'contraire' ? 100 - a : a + b;
const quest = { last: 'retombe sur la face D', contraire: 'ne retombe pas sur la face A', ou: 'retombe sur la face A ou sur la face B' }[mode];
return Q({
title: 'Probabilités d\'un osselet',
statement: `Un osselet peut retomber sur quatre faces notées A, B, C et D, qui ne sont pas équiprobables. Après un très grand nombre de lancers, on a estimé : $P(A) = ${fd(a / 100)}$, $P(B) = ${fd(b / 100)}$ et $P(C) = ${fd(c / 100)}$.\n**Quelle est la probabilité que l'osselet ${quest} ?** (écriture décimale)`,
answer: dt(val / 100),
hint1: { last: 'Les quatre faces sont les seules issues possibles : que vaut la somme de leurs probabilités ?', contraire: 'Ne pas retomber sur la face A est l\'événement contraire de « retomber sur la face A ».', ou: 'La probabilité d\'un événement est la somme des probabilités des issues qui le réalisent.' }[mode],
hint2: { last: 'Additionne d\'abord les trois probabilités données, puis regarde ce qu\'il manque pour atteindre 1.', contraire: `Ici $P(A) = ${fd(a / 100)}$ : cherche ce qu'il manque à ce nombre pour atteindre 1.`, ou: 'Repère dans l\'énoncé les deux probabilités concernées, puis additionne-les.' }[mode],
solution: {
last: `La somme des probabilités des quatre faces vaut 1, donc :\n$$P(D) = 1 - ${fd(a / 100)} - ${fd(b / 100)} - ${fd(c / 100)} = ${fd(val / 100)}$$`,
contraire: `« Ne pas retomber sur A » est l'événement contraire de « retomber sur A » :\n$$P(\\text{non } A) = 1 - ${fd(a / 100)} = ${fd(val / 100)}$$`,
ou: `La probabilité de l'événement est la somme des probabilités de ses issues :\n$$P(A \\text{ ou } B) = ${fd(a / 100)} + ${fd(b / 100)} = ${fd(val / 100)}$$`
}[mode],
_v: { k: '4D2.osselet', a, b, c, mode }
});
}
],
2: [
() => {
const kind = this.randChoice(['pd', 'dd', 'pp', 'urne']);
const n = this.randChoice([4, 6, 8, 10, 12]), m = this.randChoice([4, 6, 8]), k = this.randInt(3, 5);
const [txt, N, how] = kind === 'pd' ? [`on lance une pièce de monnaie, puis un dé équilibré à $${n}$ faces`, 2 * n, `$2$ issues pour la pièce et $${n}$ pour le dé : $2 \\times ${n} = ${2 * n}$`]
: kind === 'dd' ? [`on lance un dé à $${n}$ faces puis un dé à $${m}$ faces`, n * m, `$${n} \\times ${m} = ${n * m}$`]
: kind === 'pp' ? ['on lance trois fois de suite une pièce de monnaie', 8, '$2 \\times 2 \\times 2 = 8$']
: [`une urne contient $${k}$ boules numérotées de 1 à $${k}$ ; on tire une boule, on note son numéro, on la remet, puis on tire une seconde boule`, k * k, `$${k} \\times ${k} = ${k * k}$`];
return Q({
title: 'Pour aller plus loin : nombre d\'issues d\'une expérience à plusieurs épreuves',
statement: `**Pour aller plus loin** (plusieurs épreuves).\nOn réalise l'expérience suivante : ${txt}.\n**Combien y a-t-il d'issues possibles ?**`,
answer: String(N),
hint1: 'Représente l\'expérience par un arbre (ou un tableau à double entrée) : chaque issue de la première épreuve se combine avec chaque issue de la suivante.',
hint2: 'Dans un arbre, chaque branche de la première épreuve se divise en autant de branches qu\'il y a d\'issues pour l\'épreuve suivante ; le nombre total d\'issues est le nombre de chemins.',
solution: `Chaque issue d'une épreuve se combine avec chaque issue de l'autre : le nombre de chemins de l'arbre est ${how}.\n**Conclusion :** il y a $${N}$ issues possibles.`,
_v: { k: '4D2.issues', N }
});
},
() => {
const p = this.randChoice([0.1, 0.2, 0.3, 0.4, 0.15, 0.25, 0.35, 0.05, 0.45]);
const q = this.roundNum(1 - p);
const ctx = this.randChoice(['qu\'un bus soit en retard un jour donné', 'qu\'une graine plantée ne germe pas', 'qu\'un tir au but soit raté']);
return Q({
title: 'Événement contraire en pourcentage',
statement: `On estime à $${Math.round(p * 100)}$ % la probabilité ${ctx}.\n**Quelle est la probabilité de l'événement contraire ?** (écriture décimale)`,
answer: dt(q),
hint1: 'Écris d\'abord le pourcentage sous forme décimale (division par 100), puis utilise l\'événement contraire.',
hint2: `${CONTR} Et $p\\,\\% = \\frac{p}{100}$.`,
solution: `**Étape 1.** $${Math.round(p * 100)}\\,\\% = ${fd(p)}$.\n**Étape 2.** $P(\\text{contraire}) = 1 - ${fd(p)} = ${fd(q)}$.\n**Conclusion :** la probabilité de l'événement contraire est $${fd(q)}$ (soit $${Math.round(q * 100)}$ %).`,
_v: { k: '4D2.pct', p }
});
},
() => {
const [W, H] = this.randChoice([[10, 10], [12, 12], [20, 20], [30, 30], [20, 10], [30, 20], [40, 30], [50, 40], [24, 18]]);
const a = this.randInt(2, W - 2), b = this.randInt(2, H - 2), mode = this.randChoice(['dedans', 'dedans', 'dehors']);
const z = a * b, S = W * H, rep = mode === 'dedans' ? z : S - z;
const cible = W === H ? `carrée de côté $${W}$ cm` : `rectangulaire de $${W}$ cm sur $${H}$ cm`;
const zone = a === b ? `carrée de côté $${a}$ cm` : `rectangulaire de $${a}$ cm sur $${b}$ cm`;
return Q({
title: mode === 'dedans' ? 'Probabilité sur une cible : rapport d\'aires' : 'Cible : ne pas atteindre la zone',
statement: `Une cible ${cible} contient une zone ${zone}. Une fléchette atteint la cible en un point pris au hasard.\n**Quelle est la probabilité ${mode === 'dedans' ? 'd\'atteindre la zone' : 'de ne pas atteindre la zone'} ?** (Réponse sous forme de fraction)`,
answer: A(rep, S),
hint1: 'La probabilité d\'atteindre une zone est le quotient de l\'aire de cette zone par l\'aire totale de la cible.',
hint2: `Aire de la zone : $${a} \\times ${b}$ cm². Aire de la cible : $${W} \\times ${H}$ cm². Écris le quotient${mode === 'dehors' ? ', puis passe à l\'événement contraire' : ''}, et simplifie.`,
solution: `**Étape 1 (aires).** Aire de la zone : $${a} \\times ${b} = ${z}$ cm². Aire de la cible : $${W} \\times ${H} = ${S}$ cm².\n` + (mode === 'dedans'
? `**Étape 2 (probabilité).** $$P = ${FS(z, S)}$$`
: `**Étape 2 (probabilité d'atteindre la zone).** $P(\\text{zone}) = \\frac{${z}}{${S}}$.\n**Étape 3 (contraire).** $$P(\\text{hors zone}) = 1 - \\frac{${z}}{${S}} = ${FS(S - z, S)}$$`),
_v: { k: '4D2.cibleRect', W, H, a, b, mode }
});
},
() => {
const N = this.randChoice([12, 20, 24, 30]);
let p1, p2; do { p1 = this.randInt(2, N / 2 - 1); p2 = this.randInt(2, N / 2 - 1); } while (p1 === p2);
const mode = this.randChoice(['dernier', 'nonA', 'ouAB']);
const rep = mode === 'dernier' ? N - p1 - p2 : mode === 'nonA' ? N - p1 : p1 + p2;
const quest = { dernier: 'd\'obtenir vert', nonA: 'de ne pas obtenir rouge', ouAB: 'd\'obtenir rouge ou bleu' }[mode];
return Q({
title: 'Roue à secteurs inégaux : calculs avec des fractions',
statement: `Une roue a trois secteurs qui n'ont pas tous la même taille : rouge, bleu et vert. On sait que $P(\\text{rouge}) = ${F(p1, N)}$ et $P(\\text{bleu}) = ${F(p2, N)}$.\n**Quelle est la probabilité ${quest} ?** (Réponse sous forme de fraction)`,
answer: A(rep, N),
hint1: 'La somme des probabilités de toutes les issues vaut 1, et la probabilité d\'un événement est la somme des probabilités des issues qui le réalisent.',
hint2: { dernier: 'Réduis les deux fractions au même dénominateur, additionne-les, puis regarde ce qu\'il manque pour atteindre 1.', nonA: 'Écris 1 sous la forme d\'une fraction de même dénominateur que $P(\\text{rouge})$, puis soustrais.', ouAB: 'Réduis les deux fractions au même dénominateur, puis additionne-les.' }[mode],
solution: `On écrit les probabilités avec le dénominateur $${N}$ : $P(\\text{rouge}) = \\frac{${p1}}{${N}}$ et $P(\\text{bleu}) = \\frac{${p2}}{${N}}$.\n` + {
dernier: `La somme des probabilités des trois secteurs vaut 1, donc :\n$$P(\\text{vert}) = 1 - \\frac{${p1}}{${N}} - \\frac{${p2}}{${N}} = ${FS(rep, N)}$$`,
nonA: `Avec l'événement contraire :\n$$P(\\text{non rouge}) = 1 - \\frac{${p1}}{${N}} = ${FS(rep, N)}$$`,
ouAB: `On additionne les probabilités des deux issues :\n$$P(\\text{rouge ou bleu}) = \\frac{${p1}}{${N}} + \\frac{${p2}}{${N}} = ${FS(rep, N)}$$`
}[mode],
_v: { k: '4D2.roueFrac', p1, p2, N, mode }
});
}
],
3: [
() => {
const R = this.randChoice([5, 6, 8, 10, 12, 15, 20]), r = this.randInt(2, R - 1), mode = this.randChoice(['centre', 'couronne']);
const S = R * R, c = r * r, D = S - c, rep = mode === 'centre' ? c : D;
return Q({
title: mode === 'centre' ? 'Cible circulaire : atteindre le disque central' : 'Cible circulaire : rester hors du disque central',
statement: `Une cible circulaire de rayon $${R}$ cm contient, en son centre, un disque rouge de rayon $${r}$ cm. Une fléchette atteint la cible en un point pris au hasard.\n**Quelle est la probabilité ${mode === 'centre' ? 'd\'atteindre le disque rouge' : 'd\'atteindre la cible en dehors du disque rouge'} ?** (Réponse sous forme de fraction)`,
answer: A(rep, S),
hint1: 'La probabilité d\'atteindre une zone est le quotient de son aire par l\'aire totale. L\'aire d\'un disque de rayon $r$ est $\\pi r^2$.',
hint2: `Aire totale : $\\pi \\times ${R}^2$ ; aire du disque rouge : $\\pi \\times ${r}^2$. Dans le quotient, $\\pi$ se simplifie.${mode === 'couronne' ? ' Pense ensuite à l\'événement contraire.' : ''}`,
solution: `**Étape 1 (aires).** Aire de la cible : $\\pi \\times ${R}^2 = ${S}\\pi$ cm². Aire du disque rouge : $\\pi \\times ${r}^2 = ${c}\\pi$ cm².\n` + (mode === 'centre'
? `**Étape 2 (probabilité).** $$P = \\frac{${c}\\pi}{${S}\\pi} = ${FS(c, S)}$$`
: `**Étape 2 (zone hors du disque).** $${S}\\pi - ${c}\\pi = ${D}\\pi$ cm².\n**Étape 3 (probabilité).** $$P = \\frac{${D}\\pi}{${S}\\pi} = ${FS(D, S)}$$`),
_v: { k: '4D2.cibleDisque', R, r, mode }
});
},
() => {
let a, b, c, d;
do { a = 2 * this.randInt(13, 22); b = 2 * this.randInt(13, 22); c = 2 * this.randInt(3, 7); d = 100 - a - b - c; } while (d < 6);
const N = this.randChoice([100, 200, 250, 400, 500, 1000]);
const [na, nb, nc, nd] = [a, b, c, d].map(x => x * N / 100);
const mode = this.randChoice(['une', 'ni', 'ou']), X = this.randChoice(['A', 'B', 'C', 'D']);
const eff = { A: na, B: nb, C: nc, D: nd }[X];
const s = mode === 'une' ? eff : mode === 'ni' ? nc + nd : na + nc;
const quest = { une: `que l'osselet retombe sur la face ${X}`, ni: 'que l\'osselet ne retombe ni sur la face A ni sur la face B', ou: 'que l\'osselet retombe sur la face A ou sur la face C' }[mode];
return Q({
title: 'Osselet : estimer une probabilité par la fréquence',
statement: `On lance un osselet $${N}$ fois et on note la face sur laquelle il retombe :\n\n| Face | A | B | C | D |\n|:-:|:-:|:-:|:-:|:-:|\n| Effectif | $${na}$ | $${nb}$ | $${nc}$ | $${nd}$ |\n\nOn prend les fréquences observées comme estimations des probabilités.\n**Estimer la probabilité ${quest}.** (écriture décimale)`,
answer: dt(s / N),
hint1: 'Les faces d\'un osselet ne sont pas équiprobables : on estime la probabilité d\'un événement par sa fréquence, c\'est-à-dire l\'effectif concerné divisé par le nombre total de lancers.',
hint2: { une: `Repère l'effectif de la face ${X} et divise-le par $${N}$.`, ni: `« Ni A ni B » signifie que l'osselet retombe sur C ou sur D : additionne ces deux effectifs, puis divise par $${N}$.`, ou: `Additionne les effectifs des faces A et C, puis divise par $${N}$.` }[mode],
solution: { une: `La face ${X} a été obtenue $${eff}$ fois sur $${N}$ lancers, donc :`, ni: `« Ni A ni B » correspond aux faces C et D, soit $${nc} + ${nd} = ${s}$ lancers sur $${N}$, donc :`, ou: `Les faces A et C ont été obtenues $${na} + ${nc} = ${s}$ fois sur $${N}$ lancers, donc :` }[mode] + `\n$$P \\approx \\frac{${s}}{${N}} = ${fd(s / N)}$$`,
_v: { k: '4D2.osseletFreq', N, na, nb, nc, nd, mode, X }
});
},
() => {
const k = this.randChoice([2, 3, 4, 5, 7]), j = this.randInt(1, 6), D = 5 + k;
const mode = this.randChoice(['ordinaire', 'speciale', 'nonSpeciale', 'pair', 'impair']);
const o = this.randChoice([1, 2, 3, 4, 5, 6].filter(x => x !== j));
const par = mode === 'pair' ? 0 : 1, faces = [1, 2, 3, 4, 5, 6].filter(x => x % 2 === par), avec = faces.includes(j);
const num = { ordinaire: 1, speciale: k, nonSpeciale: 5 }[mode] || (avec ? k + 2 : 3);
const quest = { ordinaire: `d'obtenir la face $${o}$`, speciale: `d'obtenir la face $${j}$`, nonSpeciale: `de ne pas obtenir la face $${j}$`, pair: 'd\'obtenir un nombre pair', impair: 'd\'obtenir un nombre impair' }[mode];
const nom = mode === 'pair' ? 'paires' : 'impaires';
const fin = {
ordinaire: `La face $${o}$ est une face ordinaire : $P(${o}) = p = ${F(1, D)}$.`,
speciale: `$P(${j}) = ${k}p = ${FS(k, D)}$.`,
nonSpeciale: `Avec l'événement contraire : $P(\\text{non } ${j}) = 1 - \\frac{${k}}{${D}} = ${FS(5, D)}$.`
}[mode] || (avec
? `Les faces ${nom} sont $${faces.join(' ; ')}$, dont la face truquée : $P = ${k}p + 2p = ${FS(k + 2, D)}$.`
: `Les faces ${nom} sont $${faces.join(' ; ')}$, toutes ordinaires : $P = 3p = ${FS(3, D)}$.`);
return Q({
title: 'Dé truqué : une situation non équiprobable',
statement: `Un dé à six faces est truqué : la face $${j}$ a $${k}$ fois plus de chances de sortir que chacune des cinq autres faces, qui sont équiprobables entre elles.\n**Quelle est la probabilité ${quest} ?** (Réponse sous forme de fraction)`,
answer: A(num, D),
hint1: 'Note $p$ la probabilité d\'une face ordinaire. Exprime la probabilité de la face truquée en fonction de $p$, puis utilise le fait que la somme des six probabilités vaut 1.',
hint2: `On obtient $5p + ${k}p = 1$ : déduis-en $p$, puis ${{ ordinaire: 'regarde si la face demandée est ordinaire ou truquée', speciale: 'regarde si la face demandée est ordinaire ou truquée', nonSpeciale: 'passe par l\'événement contraire' }[mode] || 'additionne les probabilités des faces qui conviennent'}.`,
solution: `**Étape 1.** Soit $p$ la probabilité d'une face ordinaire : la face $${j}$ a pour probabilité $${k}p$. La somme des six probabilités vaut 1, donc $5p + ${k}p = 1$, soit $${D}p = 1$ et $p = ${F(1, D)}$.\n**Étape 2.** ${fin}`,
_v: { k: '4D2.dePipe', kk: k, j, mode, o }
});
},
() => this._h4_apl4D2(this.randChoice([
() => {
const [c1, c2] = this.randChoice([['rouge', 'bleu'], ['vert', 'jaune'], ['blanc', 'noir']]);
const mode = this.randChoice(['eq', 'eq', 'ge', 'le', 'ecart', 'double']);
const s = mode === 'eq' ? this.randInt(2, 12) : mode === 'ge' ? this.randInt(8, 12) : mode === 'le' ? this.randInt(2, 6) : mode === 'ecart' ? this.randInt(1, 5) : 0;
const test = { eq: (i, j) => i + j === s, ge: (i, j) => i + j >= s, le: (i, j) => i + j <= s, ecart: (i, j) => Math.abs(i - j) === s, double: (i, j) => i === j }[mode];
const fav = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (test(i, j)) fav.push(`(${i};${j})`);
const [what, lab] = {
eq: [`on additionne les deux nombres obtenus.\n**Quelle est la probabilité que la somme soit égale à $${s}$ ?**`, `Somme $${s}$`],
ge: [`on additionne les deux nombres obtenus.\n**Quelle est la probabilité que la somme soit supérieure ou égale à $${s}$ ?**`, `Somme $\\geqslant ${s}$`],
le: [`on additionne les deux nombres obtenus.\n**Quelle est la probabilité que la somme soit inférieure ou égale à $${s}$ ?**`, `Somme $\\leqslant ${s}$`],
ecart: [`on calcule l'écart entre les deux nombres obtenus (le plus grand moins le plus petit).\n**Quelle est la probabilité que cet écart soit égal à $${s}$ ?**`, `Écart $${s}$`],
double: ['on regarde si les deux dés donnent le même nombre (un « double »).\n**Quelle est la probabilité d\'obtenir un double ?**', 'Doubles']
}[mode];
return Q({
title: mode === 'ecart' ? 'Écart entre deux dés' : mode === 'double' ? 'Obtenir un double avec deux dés' : 'Somme de deux dés',
statement: `On lance deux dés équilibrés à six faces (un ${c1} et un ${c2}) et ${what} (Réponse sous forme de fraction)`,
answer: A(fav.length, 36),
hint1: `Construis un tableau à double entrée (dé ${c1} en ligne, dé ${c2} en colonne) et compte les cases qui conviennent.`,
hint2: `${EQUI} Avec deux dés, les issues sont les couples (dé ${c1} ; dé ${c2}), tous équiprobables.`,
solution: `**Étape 1 (issues).** Le tableau compte $6 \\times 6 = 36$ issues équiprobables (couples (dé ${c1} ; dé ${c2})).\n**Étape 2 (favorables).** ${lab} : $${fav.join(' ~;~ ')}$, soit $${fav.length}$ issue${fav.length > 1 ? 's' : ''}.\n**Étape 3.** $P = \\frac{${fav.length}}{36} = ${F(fav.length, 36)}$.\n**Conclusion :** la probabilité est $${F(fav.length, 36)}$.`,
_v: { k: '4D2.somme', s, mode }
});
},
() => {
const n = this.randChoice([4, 6, 8, 10, 12, 20]);
const ty = this.randChoice(['le', 'le', 'ge', 'ge', 'face', 'face', 'pair']);
const k = ty === 'face' ? 1 : ty === 'pair' ? n / 2 : this.randInt(2, Math.max(2, Math.min(5, n / 2 - 1)));
const j = this.randInt(1, n);
const cond = { le: `un numéro inférieur ou égal à $${k}$`, ge: `un numéro supérieur ou égal à $${n - k + 1}$`, face: `le numéro $${j}$`, pair: 'un numéro pair' }[ty];
const bad = { le: `supérieur à $${k}$`, ge: `inférieur à $${n - k + 1}$`, face: `différent de $${j}$`, pair: 'impair' }[ty];
const ctx = this.randChoice([`On lance deux fois un dé équilibré à $${n}$ faces numérotées de 1 à $${n}$.`, `On fait tourner deux fois une roue partagée en $${n}$ secteurs identiques numérotés de 1 à $${n}$.`]);
const N = n * n, notK = (n - k) * (n - k);
return Q({
title: 'Au moins une fois : passer par le contraire',
statement: `${ctx} On gagne si l'on obtient **au moins une fois** ${cond}.\n**Quelle est la probabilité de gagner ?** (Réponse sous forme de fraction)`,
answer: A(N - notK, N),
hint1: '« Au moins une fois » est difficile à compter directement : décris l\'événement contraire (ne jamais obtenir un tel numéro) et calcule sa probabilité avec un arbre.',
hint2: `${CONTR} ${ARBRE}`,
solution: `**Étape 1 (contraire).** Perdre, c'est obtenir aux deux essais un numéro ${bad} : $${n - k}$ numéros sur $${n}$, soit une probabilité $\\frac{${n - k}}{${n}}$ à chaque essai.\n**Étape 2 (arbre).** $P(\\text{perdre}) = \\frac{${n - k}}{${n}} \\times \\frac{${n - k}}{${n}} = \\frac{${notK}}{${N}}$.\n**Étape 3.** $P(\\text{gagner}) = 1 - \\frac{${notK}}{${N}} = ${this.gcd(N - notK, N) > 1 ? `\\frac{${N - notK}}{${N}} = ` : ''}${F(N - notK, N)}$.\n**Conclusion :** la probabilité de gagner est $${F(N - notK, N)}$.\n**Attention :** additionner les probabilités des deux essais ($\\frac{${k}}{${n}} + \\frac{${k}}{${n}}$) est faux, car le cas où l'on gagne aux deux essais serait compté deux fois.`,
_v: { k: '4D2.auMoins', n, kk: k, ty, j }
});
},
() => {
const r1 = this.randInt(1, 6), b1 = this.randInt(1, 6), r2 = this.randInt(1, 6), b2 = this.randInt(1, 6);
const N1 = r1 + b1, N2 = r2 + b2;
return Q({
title: 'Deux urnes : probabilité d\'un chemin',
statement: `L'urne n° 1 contient $${r1}$ boule${r1 > 1 ? 's' : ''} rouge${r1 > 1 ? 's' : ''} et $${b1}$ boule${b1 > 1 ? 's' : ''} verte${b1 > 1 ? 's' : ''} ; l'urne n° 2 contient $${r2}$ boule${r2 > 1 ? 's' : ''} rouge${r2 > 1 ? 's' : ''} et $${b2}$ boule${b2 > 1 ? 's' : ''} verte${b2 > 1 ? 's' : ''}. On tire au hasard une boule dans chaque urne.\n**Quelle est la probabilité d'obtenir deux boules rouges ?** (Réponse sous forme de fraction)`,
answer: A(r1 * r2, N1 * N2),
hint1: 'Construis l\'arbre : première épreuve l\'urne n° 1, deuxième épreuve l\'urne n° 2. Un seul chemin correspond à « deux rouges ».',
hint2: ARBRE,
solution: `**Étape 1.** $P(\\text{rouge dans l'urne 1}) = \\frac{${r1}}{${N1}}$ et $P(\\text{rouge dans l'urne 2}) = \\frac{${r2}}{${N2}}$.\n**Étape 2 (chemin R-R).** $\\frac{${r1}}{${N1}} \\times \\frac{${r2}}{${N2}} = \\frac{${r1 * r2}}{${N1 * N2}}${this.gcd(r1 * r2, N1 * N2) > 1 ? ` = ${F(r1 * r2, N1 * N2)}` : ''}$.\n**Conclusion :** la probabilité est $${F(r1 * r2, N1 * N2)}$.`,
_v: { k: '4D2.urnes', r1, b1, r2, b2 }
});
}
])())
],
4: [
() => {
const r1 = this.randInt(2, 6), r2 = this.randInt(r1 + 1, 10), r3 = this.randInt(r2 + 1, 15);
const mode = this.randChoice(['milieu', 'ext', 'centreOuMilieu']);
const S = r3 * r3, Z = mode === 'milieu' ? r2 * r2 - r1 * r1 : mode === 'ext' ? S - r2 * r2 : r2 * r2;
const quest = { milieu: 'd\'atteindre l\'anneau du milieu', ext: 'd\'atteindre l\'anneau extérieur', centreOuMilieu: 'd\'atteindre le disque central ou l\'anneau du milieu' }[mode];
return Q({
title: 'Défi : cible à trois zones',
statement: `Une cible est formée de trois disques de même centre, de rayons $${r1}$ cm, $${r2}$ cm et $${r3}$ cm : elle comporte un disque central, un anneau du milieu et un anneau extérieur. Une fléchette atteint la cible en un point pris au hasard.\n**Quelle est la probabilité ${quest} ?** (Réponse sous forme de fraction)`,
answer: A(Z, S),
hint1: 'La probabilité est le quotient de l\'aire de la zone par l\'aire totale. Un anneau a pour aire la différence des aires de deux disques, et l\'aire d\'un disque de rayon $r$ est $\\pi r^2$.',
hint2: `L'aire totale est $\\pi \\times ${r3}^2$. ` + { milieu: `Pour l'anneau du milieu, calcule $\\pi \\times ${r2}^2 - \\pi \\times ${r1}^2$.`, ext: `Pour l'anneau extérieur, calcule $\\pi \\times ${r3}^2 - \\pi \\times ${r2}^2$.`, centreOuMilieu: `Le disque central et l'anneau du milieu forment ensemble le disque de rayon $${r2}$ cm.` }[mode],
solution: `**Étape 1 (aire totale).** $\\pi \\times ${r3}^2 = ${S}\\pi$ cm².\n**Étape 2 (zone).** ` + { milieu: `Aire de l'anneau du milieu : $${r2 * r2}\\pi - ${r1 * r1}\\pi = ${Z}\\pi$ cm².`, ext: `Aire de l'anneau extérieur : $${S}\\pi - ${r2 * r2}\\pi = ${Z}\\pi$ cm².`, centreOuMilieu: `Le disque central et l'anneau du milieu forment le disque de rayon $${r2}$ cm, d'aire $${Z}\\pi$ cm².` }[mode] + `\n**Étape 3 (probabilité).** $$P = \\frac{${Z}\\pi}{${S}\\pi} = ${FS(Z, S)}$$`,
_v: { k: '4D2.cibleAnneau', r1, r2, r3, mode }
});
},
() => {
let P, c1, c2, J;
do { P = this.randChoice([5, 10, 15]); c1 = this.randChoice([2, 3]); c2 = this.randChoice([2, 3, 4]); J = 100 - P * (1 + c1 + c2); } while (c1 === c2 || J <= 0);
const R = c1 * P, V = c2 * P, mode = this.randChoice(['jaune', 'nonRouge', 'rougeOuJaune']);
const val = mode === 'jaune' ? J : mode === 'nonRouge' ? 100 - R : R + J;
const mot = { 2: 'le double', 3: 'le triple', 4: 'le quadruple' };
const quest = { jaune: 'd\'obtenir jaune', nonRouge: 'de ne pas obtenir rouge', rougeOuJaune: 'd\'obtenir rouge ou jaune' }[mode];
const calcJ = `$P(\\text{jaune}) = 1 - ${fd(P / 100)} - ${fd(R / 100)} - ${fd(V / 100)} = ${fd(J / 100)}$`;
return Q({
title: 'Défi : roue à quatre secteurs inégaux',
statement: `Une roue a quatre secteurs : bleu, rouge, vert et jaune. La probabilité d'obtenir bleu est $${fd(P / 100)}$. Celle d'obtenir rouge est ${mot[c1]} de celle d'obtenir bleu, et celle d'obtenir vert est ${mot[c2]} de celle d'obtenir bleu.\n**Quelle est la probabilité ${quest} ?** (écriture décimale)`,
answer: dt(val / 100),
hint1: 'Exprime la probabilité de chaque couleur à partir de celle du bleu, puis utilise le fait que la somme des probabilités des quatre secteurs vaut 1.',
hint2: { jaune: `$P(\\text{rouge}) = ${c1} \\times ${fd(P / 100)}$ et $P(\\text{vert}) = ${c2} \\times ${fd(P / 100)}$ : calcule-les, puis regarde ce qu'il manque pour atteindre 1.`, nonRouge: `$P(\\text{rouge}) = ${c1} \\times ${fd(P / 100)}$ : calcule-la, puis pense à l'événement contraire.`, rougeOuJaune: 'Calcule d\'abord les probabilités du rouge et du vert, puis celle du jaune grâce à la somme égale à 1.' }[mode],
solution: `**Étape 1.** $P(\\text{rouge}) = ${c1} \\times ${fd(P / 100)} = ${fd(R / 100)}$ et $P(\\text{vert}) = ${c2} \\times ${fd(P / 100)} = ${fd(V / 100)}$.\n**Étape 2.** ` + {
jaune: `La somme des probabilités vaut 1, donc ${calcJ}.`,
nonRouge: `Avec l'événement contraire : $P(\\text{non rouge}) = 1 - ${fd(R / 100)} = ${fd(val / 100)}$.`,
rougeOuJaune: `La somme des probabilités vaut 1, donc ${calcJ}.\n**Étape 3.** $P(\\text{rouge ou jaune}) = ${fd(R / 100)} + ${fd(J / 100)} = ${fd(val / 100)}$.`
}[mode],
_v: { k: '4D2.rouePart', P, c1, c2, mode }
});
},
() => {
const [W, H, a, b] = this.randChoice([[20, 20, 4, 5], [25, 20, 10, 10], [30, 20, 12, 10], [40, 20, 16, 15], [40, 30, 20, 18], [50, 40, 25, 16], [25, 16, 10, 8], [40, 25, 10, 10], [20, 15, 10, 9], [30, 30, 12, 15], [50, 20, 25, 12], [40, 40, 10, 8]]);
const z = a * b, S = W * H, g = this.gcd(z, S), den = S / g, num = z / g;
const k = this.randChoice([10, 20, 25, 30, 40, 50]), N = den * k, res = num * k;
const cible = W === H ? `carrée de côté $${W}$ cm` : `rectangulaire de $${W}$ cm sur $${H}$ cm`;
const zone = a === b ? `carrée de côté $${a}$ cm` : `rectangulaire de $${a}$ cm sur $${b}$ cm`;
return Q({
title: 'Défi : nombre de réussites attendu sur une cible',
statement: `Une cible ${cible} contient une zone ${zone}. On lance $${N}$ fléchettes, et chacune atteint la cible en un point pris au hasard.\n**Environ combien de fléchettes peut-on s'attendre à voir atteindre la zone ?**`,
answer: String(res),
hint1: 'Calcule d\'abord la probabilité d\'atteindre la zone (rapport des aires), puis multiplie-la par le nombre de lancers.',
hint2: `Aire de la zone : $${a} \\times ${b}$ cm². Aire de la cible : $${W} \\times ${H}$ cm². Simplifie le quotient avant de le multiplier par $${N}$.`,
solution: `**Étape 1 (aires).** Aire de la zone : $${a} \\times ${b} = ${z}$ cm². Aire de la cible : $${W} \\times ${H} = ${S}$ cm².\n**Étape 2 (probabilité).** $P = ${FS(z, S)}$.\n**Étape 3 (estimation).** Sur un grand nombre de lancers, la fréquence se rapproche de la probabilité : $${N} \\times ${F(z, S)} = ${res}$.\n**Conclusion :** on peut s'attendre à environ $${res}$ fléchettes dans la zone.`,
_v: { k: '4D2.attendu', W, H, a, b, N }
});
},
() => this._h4_apl4D2(this.randChoice([
() => {
const r = this.randInt(2, 6), b = this.randInt(2, 6), N = r + b;
const same = r * (r - 1) + b * (b - 1), tot = N * (N - 1);
return Q({
title: 'Défi : deux tirages sans remise',
statement: `Une urne contient $${r}$ boules rouges et $${b}$ boules bleues. On tire une boule, on **ne la remet pas**, puis on tire une seconde boule.\n**Quelle est la probabilité d'obtenir deux boules de la même couleur ?** (Réponse sous forme de fraction)`,
answer: A(same, tot),
hint1: 'Fais un arbre : au second tirage, il reste une boule de moins dans l\'urne, et une boule de moins de la couleur déjà tirée. Deux chemins réalisent l\'événement.',
hint2: ARBRE,
solution: `**Étape 1 (chemin R-R).** $\\frac{${r}}{${N}} \\times \\frac{${r - 1}}{${N - 1}} = \\frac{${r * (r - 1)}}{${tot}}$.\n**Étape 2 (chemin B-B).** $\\frac{${b}}{${N}} \\times \\frac{${b - 1}}{${N - 1}} = \\frac{${b * (b - 1)}}{${tot}}$.\n**Étape 3 (somme).** $\\frac{${r * (r - 1)}}{${tot}} + \\frac{${b * (b - 1)}}{${tot}} = \\frac{${same}}{${tot}} = ${F(same, tot)}$.\n**Conclusion :** la probabilité est $${F(same, tot)}$.`,
_v: { k: '4D2.sansRemise', r, b }
});
},
() => {
const de = o => [...this.shuffle([1, 3, 5, 7, 9]).slice(0, o), ...this.shuffle([2, 4, 6, 8]).slice(0, 6 - o)].sort((x, y) => x - y);
let o1, o2; do { o1 = this.randInt(2, 5); o2 = this.randInt(2, 5); } while (o1 === 3 && o2 === 3);
const L1 = de(o1), L2 = de(o2), odd = o1 * o2, N = 36;
return Q({
title: 'Défi : produit pair avec deux dés',
statement: `On lance deux dés équilibrés à six faces. Les faces du premier portent les nombres $${L1.join(' ; ')}$. Celles du second portent les nombres $${L2.join(' ; ')}$. On **multiplie** les deux nombres obtenus.\n**Quelle est la probabilité que le produit soit pair ?** (Réponse sous forme de fraction)`,
answer: A(N - odd, N),
hint1: 'Un produit est impair seulement dans un cas précis : lequel ? Calcule la probabilité de ce cas, puis passe à l\'événement contraire.',
hint2: `Un produit de deux entiers est impair seulement si les deux nombres sont impairs. Compte les faces impaires de chaque dé. ${CONTR}`,
solution: `**Étape 1.** Le produit est impair seulement si les deux nombres sont impairs : probabilités $\\frac{${o1}}{6}$ et $\\frac{${o2}}{6}$.\n**Étape 2.** $P(\\text{impair}) = \\frac{${o1}}{6} \\times \\frac{${o2}}{6} = \\frac{${odd}}{36}$.\n**Étape 3.** $P(\\text{pair}) = 1 - \\frac{${odd}}{36} = ${FS(N - odd, N)}$.\n**Conclusion :** la probabilité est $${F(N - odd, N)}$.`,
_v: { k: '4D2.prodPair', L1, L2 }
});
}
])())
]
};
return T[t];
},
_h5_pval(s) {
const [a, b] = String(s).split('/').map(Number);
return a / (b || 1);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4D2() {
const fausse = rnd(1, 3), [n, d, v, w] = pick([[1, 4, 25, 14], [3, 20, 15, 32], [1, 20, 5, 12], [2, 25, 8, 25], [3, 25, 12, 32]]), b = rnd(1, 4), h = (x) => dec(Math.round(x) / 100);
const A = fausse === 1 ? w : v, S = fausse === 2 ? A + b : A + 10 * b, V = fausse === 3 ? 100 - S + 10 : 100 - S, T = v + 10 * b;
return {
type: 'relations', sujet: 'somme des probabilités', intro: `Une roue a trois couleurs. La probabilité d'obtenir rouge est $\\dfrac{${n}}{${d}}$ et celle d'obtenir bleu est $0{,}${b}$. ${nom()} cherche celle d'obtenir vert.`, fausse, v: { p: (100 - T) / 100 },
lignes: [{ t: `$\\dfrac{${n}}{${d}} = ${h(A)}$`, c: `${n}/${d} = ${A / 100}` }, `$${h(A)} + 0{,}${b} = ${h(S)}$`, { t: `La probabilité d'obtenir vert est $1 - ${h(S)} = ${h(V)}$.`, c: `p = ${V / 100}` }],
pourquoi: [`On divise $${n}$ par $${d}$ : $\\dfrac{${n}}{${d}} = \\dfrac{${v}}{100}$.`, `$0{,}${b} = 0{,}${b}0$ : on ajoute $${b}0$ centièmes, et non $${b}$.`, `La réponse et $${h(S)}$ doivent avoir pour somme $1$, et ce n'est pas le cas.`][fausse - 1],
correction: `$\\dfrac{${n}}{${d}} = ${h(v)}$ et $${h(v)} + 0{,}${b}0 = ${h(T)}$. La probabilité cherchée est donc $1 - ${h(T)} = ${h(100 - T)}$.`,
demande: 'Quelle est la probabilité d\'obtenir vert ?', reponse: txt((100 - T) / 100), cible: 'p',
indice: 'Vérifie chaque calcul, un par un, en commençant par la première ligne.', indice2: 'Écris tous les nombres avec deux chiffres après la virgule.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const INK = 'var(--text-main, #0f172a)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--fig-rouge, #dc2626)';
const FRACTION = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const sector = (cx, cy, r, a, b, fill, f) => {
const P = (t) => `${R(cx + r * Math.sin(t * Math.PI / 180))} ${R(cy - r * Math.cos(t * Math.PI / 180))}`;
return `<path d="M ${cx} ${cy} L ${P(a)} A ${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${P(b)} Z" fill="${fill}" fill-opacity="${f}" stroke="${INK}" stroke-width="1.6"/>`;
};
const polar = (cx, cy, r, t) => [cx + r * Math.sin(t * Math.PI / 180), cy - r * Math.cos(t * Math.PI / 180)];
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_4D2(tier) {
if (tier > 3) return null;
const [a, b] = pick([36, 40, 45, 54, 60, 72, 80, 90, 100, 108, 126, 135, 140, 144, 150, 162, 180, 198, 210].flatMap((u, i, V) => V.filter((v) => V.includes(360 - u - v) && new Set([u, v, 360 - u - v]).size === 3).map((v) => [u, v]))), c = 360 - a - b;
const parts = [['rouge', a], ['bleu', b], ['vert', c]], cache = tier === 1 ? '' : 'vert', q = tier === 1 ? pick(['rouge', 'bleu', 'vert']) : 'vert';
let t = 0, body = '';
parts.forEach(([name, w], i) => {
const [x, y] = polar(120, 105, 58, t + w / 2);
body += sector(120, 105, 90, t, t + w, [RED, BLUE, 'var(--success, #16a34a)'][i], 0.3) + T(x, y, name, { s: 13 }) + T(x, y + 15, name === cache ? '?' : `${w}°`, { s: 13 });
t += w;
});
const val = { rouge: a, bleu: b, vert: c }[q];
return exo({
title: 'Roue à secteurs inégaux : lire les angles', skill: 'Relier l\'angle d\'un secteur et une probabilité',
statement: `${svg(240, 205, `Roue à trois secteurs. rouge : ${a} degrés ; bleu : ${b} degrés ; vert : ${cache ? '?' : `${c} degrés`}.`, body)}La probabilité d'obtenir une couleur est proportionnelle à l'angle de son secteur. Quelle est la probabilité d'obtenir ${q} ?${FRACTION}`, answer: qa(val, 360),
hint1: 'Quelle fraction du disque ce secteur occupe-t-il ?', hint2: 'Un tour complet mesure $360^\\circ$.',
solution: `${cache ? `Le secteur vert mesure $360 - ${a} - ${b} = ${c}^\\circ$.\n\n` : ''}Le secteur ${q} occupe $${val}^\\circ$ sur $360^\\circ$ : la probabilité est $${fr(val, 360)} = ${ff(val, 360)}$.`
});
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
const fr = G.atelier.fr;
const frac = G.atelier.frac;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const IRR = G.atelier.IRR;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const cercle = G.atelierFigures.cercle;
const T = G.atelierFigures.T;
const barres = G.atelierFigures.barres;
const pgcd = (a, b) => G.gcd(a, b);
const PLUS = '**Pour aller plus loin** (deux épreuves).\n\n';
const suite = (n) => [...Array(n).keys()].map((i) => i + 1);
const quo = (n, d) => `${frac(n, d)}${pgcd(n, d) > 1 ? ` = ${fr(n, d)}` : ''}`;
const r2 = (x) => Math.round(x * 1e6) / 1e6;
const CONTRAIRE = 'C\'est la probabilité de l\'événement contraire. Relis la question : que veut-on voir se produire ?';
const DONNEE = 'C\'est la probabilité de l\'événement donné. On demande celle de son contraire : ensemble, elles font $1$.';
const NOMBRE = 'C\'est un nombre d\'issues, pas encore une probabilité : divise-le par le nombre total d\'issues.';
const LONGUEURS = 'Tu as comparé des longueurs. La fléchette tombe sur une surface : compare l\'aire de la zone et l\'aire de la cible.';
const LONG_CHEMIN = 'Tu as additionné les probabilités des deux épreuves. Le long d\'un chemin de l\'arbre, on multiplie.';
const LIGNE = 'Refais toi-même le calcul de chaque ligne, en partant de la première. On cherche la première erreur, pas celles qui en découlent.';
const UN_CHEMIN = 'C\'est la probabilité d\'un seul chemin de l\'arbre. Un autre chemin réalise-t-il aussi l\'événement ?';
const PHRASES = [
() => { const n = pick([6, 8, 10, 12]), k = rnd(3, n - 2); return pick([
[n, `obtenir plus de $${k}$`, `obtenir $${k}$ ou moins`, [[`obtenir moins de $${k}$`, `Si le dé donne $${k}$, aucune des deux phrases n'est vraie. Une issue est oubliée.`], [`obtenir $${k}$ ou plus`, `Si le dé donne $${n}$, les deux phrases sont vraies. Un événement et son contraire ne se produisent jamais ensemble.`], [`obtenir $${k}$`, 'Ces deux phrases oublient plusieurs issues. Le contraire doit être vrai chaque fois que l\'événement ne se produit pas.']]],
[n, `obtenir $${k}$ ou plus`, `obtenir moins de $${k}$`, [[`obtenir $${k}$ ou moins`, `Si le dé donne $${k}$, les deux phrases sont vraies. Un événement et son contraire ne se produisent jamais ensemble.`], [`obtenir plus de $${k}$`, `Si le dé donne $${n}$, les deux phrases sont vraies. Un événement et son contraire ne se produisent jamais ensemble.`], [`obtenir un nombre différent de $${k}$`, `Si le dé donne $${n}$, les deux phrases sont vraies : ce n'est pas possible pour un événement et son contraire.`]]],
[n, `obtenir moins de $${k}$`, `obtenir $${k}$ ou plus`, [[`obtenir plus de $${k}$`, `Si le dé donne $${k}$, aucune des deux phrases n'est vraie. Une issue est oubliée.`], [`obtenir $${k}$ ou moins`, 'Si le dé donne $1$, les deux phrases sont vraies. Un événement et son contraire ne se produisent jamais ensemble.'], [`obtenir $${n}$`, 'Ces deux phrases oublient plusieurs issues. Le contraire doit être vrai chaque fois que l\'événement ne se produit pas.']]],
[n, 'obtenir un multiple de $3$', 'obtenir un nombre qui n\'est pas un multiple de $3$', [['obtenir un nombre impair', 'Si le dé donne $3$, les deux phrases sont vraies. Un événement et son contraire ne se produisent jamais ensemble.'], ['obtenir un nombre pair', 'Si le dé donne $6$, les deux phrases sont vraies. Un événement et son contraire ne se produisent jamais ensemble.'], ['obtenir $1$ ou $2$', 'Si le dé donne $4$, aucune des deux phrases n\'est vraie : il manque des issues.']]]
]).map((x, i) => (i ? x : `On lance un dé équilibré à $${x}$ faces, numérotées de $1$ à $${x}$.`)); },
() => { const [a, b, c] = melange(['rouge', 'verte', 'jaune', 'noire']); return ['Un sac contient des boules ' + [a, b, c].map((x) => x + 's').join(', ').replace(/, ([^,]*)$/, ' et $1') + '. On en tire une au hasard.', `tirer une boule ${a}`, `tirer une boule ${b} ou une boule ${c}`, [[`tirer une boule ${b}`, `Et si la boule est ${c} ? Aucune des deux phrases n'est vraie : une couleur est oubliée.`], [`tirer une boule ${c}`, `Et si la boule est ${b} ? Aucune des deux phrases n'est vraie : une couleur est oubliée.`], [`tirer une boule ${a} ou une boule ${b}`, `Si la boule est ${a}, les deux phrases sont vraies. Un événement et son contraire ne se produisent jamais ensemble.`]]]; },
() => { const n = rnd(3, 5), [ctx, oui, non, m] = pick([[`Un archer tire $${n}$ flèches.`, 'atteint la cible', 'manque la cible', 'flèche'], [`On sème $${n}$ graines.`, 'germe', 'ne germe pas', 'graine'], [`On allume $${n}$ lampes.`, 'fonctionne', 'est en panne', 'lampe']]);
const plur = { 'atteint la cible': 'atteignent la cible', germe: 'germent', fonctionne: 'fonctionnent' }[oui], nég = { 'atteint la cible': 'n\'atteint la cible', germe: 'ne germe', fonctionne: 'ne fonctionne' }[oui];
const A = `au moins une ${m} ${oui}`, Z = `aucune ${m} ${nég}`, B = `au moins une ${m} ${non}`, Q = `toutes les ${m}s ${plur}`, U = `une seule ${m} ${oui}`;
return pick([[ctx, A, Z, [[B, `Imagine une ${m} qui ${oui} et une autre qui ${non} : les deux phrases sont vraies. Ce ne sont pas des contraires.`], [Q, `Si toutes les ${m}s conviennent, l'événement de départ est vrai lui aussi. Ce ne sont pas des contraires.`], [U, '« Au moins une » veut dire une ou plus. Avec une seule, les deux phrases sont vraies.']]],
[ctx, Q, B, [[Z, `Imagine une ${m} qui ${oui} et une autre qui ${non} : aucune des deux phrases n'est vraie. Il manque des cas.`], [U, `Imagine $2$ ${m}s sur $${n}$ : aucune des deux phrases n'est vraie. Il manque des cas.`], [A, 'Cette phrase est vraie dès que l\'événement de départ est vrai. Ce ne sont pas des contraires.']]]]); }
];
const TEINTE = { B: ['bleue', C.bleu], O: ['orange', C.orange], V: ['verte', C.vert] };
const boules = (S) => { const c = Math.ceil(S.length / 2); return fig(`${S.length} boules numérotées : ${S.map((x, i) => `${i + 1} ${TEINTE[x][0]}`).join(', ')}.`,
S.map((x, i) => { const X = 48 * (i % c), Y = 50 * Math.floor(i / c); return cercle(X, Y, 21, { fond: TEINTE[x][1], f: 0.25, w: 1.8, c: TEINTE[x][1] }) + T(X, Y + 1, i + 1, { t: 16, g: 700 }) + T(X, Y + 15, x, { t: 12 }); }).join('')); };
const TRAVAUX = {
1: [
() => { const s = rnd(4, 10); return [`On lance deux dés équilibrés à six faces. Quelle est la probabilité que la somme soit $${s}$ ?`, ['Les sommes vont de $2$ à $12$ : il y a $11$ issues équiprobables.', `Une seule de ces issues est la somme $${s}$.`, `La probabilité est $${frac(1, 11)}$.`], [], 'Les sommes n\'ont pas toutes la même chance. Les issues équiprobables sont les $6 \\times 6 = 36$ couples de nombres.', `$${quo(6 - Math.abs(s - 7), 36)}$`]; },
() => { const n = rnd(4, 9), p = n - 1; return [`Une roue a $${n}$ secteurs égaux, dont un seul gagnant. On la fait tourner deux fois. Quelle est la probabilité de gagner au moins une fois ?`, ['Le contraire de « gagner au moins une fois » est « perdre au moins une fois ».', `La probabilité de perdre un tour est $${frac(p, n)}$.`, `La probabilité cherchée est $1 - ${frac(p, n)} = ${frac(1, n)}$.`], [], 'Si on gagne un tour et qu\'on perd l\'autre, les deux phrases sont vraies. Le contraire est « perdre les deux fois ».', `$1 - ${frac(p, n)} \\times ${frac(p, n)} = ${frac(n * n - p * p, n * n)}$`]; }
],
2: [
() => { const [n, a] = pick([[5, 2], [7, 2], [7, 3], [8, 3], [9, 2], [9, 4], [11, 3], [11, 4]]); return [`Une roue a $${n}$ secteurs égaux, dont $${a}$ rouges. On la fait tourner deux fois. Quelle est la probabilité d'obtenir deux fois rouge ?`, [`À chaque tour, la probabilité d'obtenir rouge est $${frac(a, n)}$.`, `Pour les deux tours, on calcule $${frac(a, n)} + ${frac(a, n)}$.`, `La probabilité est $${frac(2 * a, n)}$.`], ['Cette ligne est juste : on compte les secteurs rouges parmi tous les secteurs.'], 'Le long d\'un chemin, on multiplie. Avec l\'addition, réussir deux fois serait plus facile que réussir une fois.', `$${frac(a, n)} \\times ${frac(a, n)} = ${frac(a * a, n * n)}$`]; },
() => { const s = rnd(3, 6), k = Math.floor(s / 2), L = suite(k).map((i) => `$(${i} ; ${s - i})$`); return [`On lance deux dés équilibrés à six faces. Quelle est la probabilité que la somme soit $${s}$ ?`, ['Il y a $6 \\times 6 = 36$ issues équiprobables.', `${k > 1 ? 'Les seules issues favorables sont' : 'La seule issue favorable est'} ${L.join(' et ')}.`, `La probabilité est $${quo(k, 36)}$.`], ['Cette ligne est juste : chaque nombre du premier dé se combine avec chaque nombre du second.'], `$(1 ; ${s - 1})$ et $(${s - 1} ; 1)$ sont deux issues différentes : l'élève en a oublié. Il y en a $${s - 1}$ en tout.`, `$${quo(s - 1, 36)}$`]; }
],
3: [
() => { const n = rnd(4, 9), p = n - 1; return [`Une roue a $${n}$ secteurs égaux, dont un seul gagnant. On la fait tourner deux fois. Quelle est la probabilité de gagner au moins une fois ?`, ['Le contraire de « gagner au moins une fois » est « perdre les deux fois ».', `La probabilité de perdre les deux fois est $${frac(p, n)} \\times ${frac(p, n)} = ${frac(p * p, n * n)}$.`, `La probabilité cherchée est $${frac(p * p, n * n)}$.`], ['Cette ligne est juste : ne jamais gagner, c\'est perdre à chaque tour.', 'Cette ligne est juste : le long d\'un chemin, on multiplie.'], 'L\'élève a donné la probabilité de l\'événement contraire. Il restait à la soustraire de $1$.', `$1 - ${frac(p * p, n * n)} = ${frac(n * n - p * p, n * n)}$`]; },
() => { const [a, b] = cherche(() => [rnd(1, 5), rnd(1, 5)], ([x, y]) => x + y > 3 && x !== y && pgcd(x, y) === 1), n = a + b; return [`Un sac contient $${a}$ ${pl(a, 'boule rouge', 'boules rouges')} et $${b}$ ${pl(b, 'boule noire', 'boules noires')}. On tire une boule, on la remet, puis on en tire une autre. Quelle est la probabilité d'obtenir deux couleurs différentes ?`, [`La probabilité de « rouge puis noire » est $${frac(a, n)} \\times ${frac(b, n)} = ${frac(a * b, n * n)}$.`, `La probabilité de « noire puis rouge » est aussi $${frac(a * b, n * n)}$.`, `La probabilité cherchée est $${frac(a * b, n * n)} \\times ${frac(a * b, n * n)}$.`], ['Cette ligne est juste : le long d\'un chemin, on multiplie.', 'Cette ligne est juste : on multiplie les deux mêmes fractions, dans l\'autre ordre.'], 'Deux chemins différents réalisent l\'événement : on additionne leurs probabilités.', `$${frac(a * b, n * n)} + ${frac(a * b, n * n)} = ${quo(2 * a * b, n * n)}$`]; }
]
};
const PARIS = [
...[3, 4, 5, 6, 7, 8, 9, 10, 11].map((s) => [`La somme est $${s}$`, (i, j) => i + j === s]),
['On obtient un double', (i, j) => i === j], ['L\'écart est $1$', (i, j) => Math.abs(i - j) === 1], ['L\'écart est $2$', (i, j) => Math.abs(i - j) === 2],
['La somme est $10$ ou plus', (i, j) => i + j >= 10], ['La somme est $5$ ou moins', (i, j) => i + j <= 5], ['Les deux nombres sont impairs', (i, j) => i % 2 === 1 && j % 2 === 1],
['On obtient au moins un $6$', (i, j) => i === 6 || j === 6], ['On obtient exactement un $1$', (i, j) => (i === 1) !== (j === 1)], ['Les deux nombres sont plus petits que $4$', (i, j) => i < 4 && j < 4]
].map(([t, f]) => [t, suite(6).reduce((s, i) => s + suite(6).filter((j) => f(i, j)).length, 0)]);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_4D2(q, o) {
const s = q.statement, N = o.nombres(s), F = o.fractions(s), x = (n, d) => o.fraction(n, d), dec = (v) => o.decimal(v, 6);
switch (q.title) {
case 'Probabilité de la dernière issue': {
const [a, b] = N;
return [
{ a: dec(a + b), m: 'C\'est la probabilité d\'obtenir l\'un des deux premiers secteurs. Que manque-t-il pour arriver à $1$ ?' },
{ a: [dec(1 - a), dec(1 - b)], m: 'Tu n\'as soustrait qu\'une des deux probabilités données. Les trois ensemble doivent faire $1$.' },
{ a: ['1/3', '0,33'], m: 'Il y a trois secteurs, mais ils n\'ont pas la même chance : sers-toi des probabilités données.' }
];
}
case 'Probabilité sur une roue à secteurs inégaux': case 'Roue à secteurs inégaux : lire les angles': {
const T0 = s.replace(/<svg[^>]*aria-label="([^"]*)"[\s\S]*?<\/svg>/, '$1 '), nom = (T0.match(/(?:secteur|obtenir) (rouge|bleu|vert|jaune) \?/) || [])[1];
const A = [...T0.matchAll(/(rouge|bleu|vert|jaune) (?:\(\$|: )(\d+)/g)].map((m) => [m[1], +m[2]]), connu = A.reduce((t, l) => t + l[1], 0), v = (A.find((l) => l[0] === nom) || [0, 360 - connu])[1], n = /: \?/.test(T0) ? 3 : A.length;
return [
{ a: x(1, n), m: `Il y a $${n}$ secteurs, mais ils n'ont pas la même taille. Compare l'angle du secteur à un tour complet.` },
...(v === 180 ? [{ a: '1', m: '$1$ est la probabilité d\'un événement certain. La roue s\'arrête-t-elle toujours sur ce secteur ?' }] : []),
{ a: String(v), m: 'C\'est l\'angle du secteur, en degrés. Pour une probabilité, on le compare à un tour complet.' },
{ a: x(v, 100), m: 'Tu as divisé par $100$. Un tour complet mesure $360^\\circ$.' },
{ a: x(360 - v, 360), m: CONTRAIRE },
{ a: v !== 180 && x(v, 180), m: 'Tu as divisé par $180$. Un tour complet mesure $360^\\circ$.' },
{ a: v !== 180 && x(v, 360 - v), m: 'Tu as divisé par l\'angle des autres secteurs. Au dénominateur, il faut le tour complet.' }
].filter((z) => z.a);
}
case 'Probabilités d\'un osselet': {
const [a, b, c] = N, ou = /face A ou sur/.test(s), non = /ne retombe pas/.test(s);
return ou ? [{ a: dec(1 - a - b), m: CONTRAIRE }, { a: [dec(a), dec(b)], m: 'C\'est la probabilité d\'une seule des deux faces. L\'événement est réalisé par l\'une **ou** l\'autre.' }, { a: dec(a * b), m: 'Tu as multiplié. Pour « A ou B », on additionne les probabilités des issues favorables.' }]
: non ? [{ a: dec(a), m: DONNEE }, { a: dec(b + c), m: 'Tu as oublié une face : il y en a quatre. Pense plutôt à soustraire de $1$.' }]
: [{ a: dec(a + b + c), m: CONTRAIRE }, { a: '0,25', m: 'Il y a quatre faces, mais l\'énoncé dit qu\'elles ne sont pas équiprobables.' }, { a: [dec(1 - a - b), dec(1 - a - c), dec(1 - b - c)], m: 'Tu as oublié une des trois probabilités données. Les quatre faces ensemble doivent faire $1$.' }];
}
case 'Calcul de l\'événement contraire': {
const p = N[0];
return [{ a: dec(p), m: DONNEE }, { a: dec(1.1 - p), m: 'Vérifie ta soustraction : ajoute ta réponse à la probabilité donnée. Trouves-tu exactement $1$ ?' }, { a: dec(100 - p), m: 'Tu as soustrait de $100$. La probabilité est écrite en décimal : ensemble, les deux font $1$.' }];
}
case 'Événement contraire sous forme de fraction': {
const [[n, d]] = F;
return [{ a: x(n, d), m: DONNEE }, { a: String(d - n), m: `Pense au dénominateur : $1$ s'écrit $${frac(d, d)}$, et on soustrait des parts de même taille.` }, { a: x(d, n), m: 'Tu as inversé la fraction. Le contraire se trouve par une soustraction : pars de $1$.' }, { a: x(n - 1, d), m: `Tu as retiré $1$ au numérateur. Ici, $1$ s'écrit $${frac(d, d)}$.` }];
}
case 'Somme des probabilités de toutes les issues':
return q.options.filter((t) => t !== q.options[q.correctIndex]).map((t) => {
const l = o.nombres(t);
if (l.length === 3) return { a: t, m: `Additionne ces trois nombres : on trouve $${nb(r2(l[0] + l[1] + l[2]))}$. Est-ce la probabilité d'un événement certain ?` };
return { a: t, m: t === '100' ? 'Il faut penser à $100\\,\\%$, et non à $100$. Comment s\'écrit $100\\,\\%$ sans le signe % ?' : t === '0' ? '$0$ est la probabilité d\'un événement impossible. Ici, on est sûr d\'obtenir l\'une des issues.' : /\//.test(t) ? 'C\'est la probabilité d\'une seule issue. On demande ce qu\'elles font toutes ensemble.' : 'C\'est le nombre d\'issues. On additionne leurs probabilités, qui sont des nombres plus petits que $1$.' };
});
case 'Probabilité d\'une issue en situation d\'équiprobabilité':
return q.options.filter((t) => t !== q.options[q.correctIndex]).map((t) => ({ a: t, m: t === '1' ? '$1$ est la probabilité d\'un événement certain. Ici, plusieurs issues sont possibles.' : t === '1/2' ? 'Il y a bien plus de deux issues. Compte-les, puis partage $1$ en parts égales.' : /\//.test(t) ? 'Il manque une issue au dénominateur. Compte toutes les issues, celle que tu regardes comprise.' : 'C\'est le nombre d\'issues. Une probabilité ne dépasse jamais $1$.' }));
case 'Événement contraire en pourcentage': {
const p = N[0];
return [{ a: dec(p / 100), m: DONNEE }, { a: String(100 - p), m: 'Le calcul est bon en pourcentage. On demande une écriture décimale : divise par $100$.' }];
}
case 'Pour aller plus loin : nombre d\'issues d\'une expérience à plusieurs épreuves': {
if (/trois fois/.test(s)) return [{ a: '6', m: 'Tu as additionné les issues. À chaque lancer, le nombre de chemins de l\'arbre est multiplié par $2$.' }, { a: '4', m: 'C\'est le nombre d\'issues de deux lancers. Ajoute une étape à ton arbre.' }];
const urne = /urne/.test(s), a = /pièce/.test(s) ? 2 : N[0], b = urne ? N[0] : N[N.length - 1];
return [{ a: String(a + b), m: urne && a === 3 ? 'Dessine l\'arbre. De chaque première boule partent autant de branches qu\'il y a de boules, car la boule est remise.' : 'Tu as additionné. Chaque issue de la première épreuve se combine avec toutes celles de la seconde.' }, ...(urne ? [{ a: String(a * (a - 1)), m: 'La première boule est remise dans l\'urne : on peut la tirer une seconde fois.' }] : [])];
}
case 'Ne pas obtenir un résultat donné au dé': {
const n = N[0], k = +(s.match(/le nombre (\d+)/) || [])[1];
return [{ a: x(1, n), m: CONTRAIRE }, { a: x(k, n), m: `Le nombre $${k}$ est inscrit sur une seule face. On compte les faces, pas ce qui est écrit dessus.` }, { a: [x(n - k, n)], m: `Tu as retiré $${k}$ faces. Une seule face porte le nombre $${k}$.` }, { a: String(n - 1), m: NOMBRE }];
}
case 'Probabilité de ne pas tirer une couleur': {
const L = [...s.matchAll(/\$(\d+)\$ boules (rouge|verte|bleue|jaune)s/g)].map((m) => [m[2], +m[1]]), t = L.reduce((u, l) => u + l[1], 0), c = L.find((l) => l[0] === s.match(/PAS (\w+)/)[1])[1];
return [{ a: x(c, t), m: CONTRAIRE }, { a: x(c, t - c), m: 'Tu as divisé par le nombre des autres boules. Au dénominateur, il faut toutes les boules.' }, { a: String(t - c), m: NOMBRE }, { a: x(L.length - 1, L.length), m: 'Tu as compté les couleurs. Ce sont les boules qui ont toutes la même chance : compte les boules.' }, { a: L.filter((l) => l[1] !== c).map((l) => x(l[1], t)), m: 'Tu n\'as compté qu\'une seule des autres couleurs. Toutes les autres conviennent.' }];
}
case 'Roue à secteurs inégaux : calculs avec des fractions': {
const [[a, b], [c, d]] = F, n = a * d + b * c, D = b * d;
return [
...(/ne pas obtenir/.test(s) && 3 * a === b ? [] : [{ a: '1/3', m: 'Est-ce une chance sur trois parce qu\'il y a trois secteurs ? Ils n\'ont pas la même taille : sers-toi des probabilités données.' }]),
...(/rouge ou bleu/.test(s) ? [{ a: x(D - n, D), m: CONTRAIRE }] : /ne pas obtenir/.test(s) ? [{ a: x(a, b), m: DONNEE }, { a: x(d - c, d), m: 'Tu as pris le contraire de bleu. Relis la couleur demandée.' }] : [{ a: x(n, D), m: CONTRAIRE }, { a: [x(b - a, b), x(d - c, d)], m: 'Tu n\'as soustrait qu\'une des deux probabilités. Les trois secteurs ensemble font $1$.' }]),
{ a: [x(a + c, b + d), x(b + d - a - c, b + d)], m: 'Tu as additionné les dénominateurs. Écris d\'abord les deux fractions avec le même dénominateur.' }
];
}
case 'Tirage sans succès': {
const [t, g] = N;
return [{ a: dec(g / t), m: 'C\'est la probabilité de tirer un billet gagnant. On demande un billet perdant.' }, { a: String(t - g), m: 'C\'est le nombre de billets perdants. Pour une probabilité, divise-le par le nombre total de billets.' }, { a: dec(+(g / (t - g)).toFixed(3)), m: 'Tu as divisé par le nombre de billets perdants. Au dénominateur, il faut tous les billets.' }];
}
case 'Probabilité sur une cible : rapport d\'aires': case 'Cible : ne pas atteindre la zone': case 'Probabilité sur une cible carrée': {
const L = N.filter((v) => v > 1), W = L[0], H = /cible carrée/.test(s) ? W : L[1], k = /cible carrée/.test(s) ? 1 : 2, a = L[k], b = /zone (rouge )?carrée/.test(s) ? a : L[k + 1], z = a * b, S = W * H, non = /ne pas atteindre/.test(s);
return [{ a: non ? x(z, S) : x(S - z, S), m: CONTRAIRE }, { a: [x(a, W), x(b, H), x(a + b, W + H)].concat(non ? [x(W - a, W), x(H - b, H)] : []), m: LONGUEURS }, { a: x(z, S - z), m: 'Tu as divisé par l\'aire du reste de la cible. Au dénominateur, il faut l\'aire de toute la cible.' }, { a: String(z), m: 'C\'est l\'aire de la zone, en cm². Compare-la à l\'aire de la cible.' }];
}
case 'Trouver l\'erreur : somme des probabilités': return [{ a: ['1', '2', '3'], m: LIGNE }];
case 'Corriger l\'erreur : somme des probabilités': {
const l = o.nombres(s.split('**Ligne 3**')[1] || '');
return [{ a: l.slice(1, 3).map(dec), m: 'Ce nombre vient du travail à corriger. Trouve la première ligne fausse, puis refais les calculs à partir d\'elle.' }];
}
case 'Cible circulaire : atteindre le disque central': case 'Cible circulaire : rester hors du disque central': {
const [R, r] = N, non = /en dehors/.test(s), c = r * r, S = R * R;
return [{ a: non ? x(c, S) : x(S - c, S), m: CONTRAIRE }, { a: [x(r, R), x(R - r, R)], m: LONGUEURS }, { a: x((R - r) * (R - r), S), m: 'L\'aire d\'un anneau n\'est pas celle d\'un disque de rayon la différence. Soustrais les deux **aires**.' }, { a: x(c, S - c), m: 'Tu as divisé par l\'aire de l\'anneau. Au dénominateur, il faut l\'aire de toute la cible.' }];
}
case 'Osselet : estimer une probabilité par la fréquence': case 'Estimer des probabilités avec un osselet': {
const n = N[0], E = /Effectif/.test(s) ? o.nombres(s.split('Effectif')[1]).slice(0, 4) : N.slice(1, 5), u = Number(String(q.answer).replace(',', '.')) * n, f = (v) => dec(v / n);
return [{ a: f(n - u), m: CONTRAIRE }, { a: dec(u), m: `C'est un effectif. Divise-le par le nombre total de lancers, $${nb(n)}$.` }, ...(/ni sur/.test(s) || /face A ou/.test(s) ? [{ a: E.map(f), m: 'C\'est la fréquence d\'une seule face. Deux faces réalisent l\'événement.' }] : []), { a: ['0,25', '0,5'], m: 'Les faces ne sont pas équiprobables : sers-toi des effectifs observés.' }];
}
case 'Dé truqué : une situation non équiprobable': {
const j = +s.match(/la face \$(\d)\$/)[1], k = +s.match(/a \$(\d)\$ fois/)[1], ask = s.split('**')[1] || '', D = 5 + k;
const faces = /nombre pair/.test(ask) ? [2, 4, 6] : /nombre impair/.test(ask) ? [1, 3, 5] : /ne pas/.test(ask) ? suite(6).filter((v) => v !== j) : [+(ask.match(/face \$(\d)\$/) || [0, j])[1]], v = faces.reduce((t, i) => t + (i === j ? k : 1), 0);
const L = [
{ a: x(faces.length, 6), m: 'Tu as fait comme si les six faces avaient la même chance. Ce dé est truqué : ce n\'est pas le cas.' },
{ a: x(D - v, D), m: faces.length === D - v && faces.includes(j) ? `As-tu compté la face $${j}$ comme une face ordinaire, ou pris l'événement contraire ? Cette face convient, et elle compte pour $${k}$ faces ordinaires.` : CONTRAIRE },
{ a: [x(v, 6 + k), ...(faces.includes(j) ? [x(v, 6)] : [])], m: `La somme des six probabilités doit faire $1$ : cinq faces ordinaires, et une face qui compte pour $${k}$.` },
faces.includes(j) && faces.length !== D - v && { a: x(faces.length, D), m: `La face $${j}$ convient aussi, mais elle compte pour $${k}$ faces ordinaires, pas pour une.` },
{ a: [x(1, k), x(k, 1)], m: 'Ce nombre compare deux faces entre elles. Écris que les six probabilités ont pour somme $1$.' }
].filter(Boolean);
return L.map((l, i) => ({ m: l.m, a: [].concat(l.a).filter((t) => !L.slice(0, i).some((p) => [].concat(p.a).includes(t))) })).filter((l) => l.a.length);
}
case 'Pour aller plus loin : au moins une fois, passer par le contraire': {
const n = +s.match(/(?:à|en) \$(\d+)\$ (?:faces|secteurs)/)[1], u = s.split('au moins une fois')[1], v = o.nombres(u)[0], k = /pair/.test(u) ? n / 2 : /inférieur/.test(u) ? v : /supérieur/.test(u) ? n - v + 1 : 1;
if (2 * k === n) return [{ a: '1/2', m: 'C\'est la probabilité de réussir à un essai donné. Avec deux essais, on a plus de chances.' }, { a: '1/4', m: 'C\'est la probabilité d\'un seul des quatre chemins de l\'arbre. Lesquels contiennent au moins une réussite ?' }, { a: '1', m: 'Tu as additionné les deux essais. Est-on vraiment certain de gagner ? Pense au contraire.' }];
return [
{ a: x(k, n), m: 'C\'est la probabilité de réussir en un seul essai. Avec deux essais, on a plus de chances.' },
{ a: x((n - k) * (n - k), n * n), m: 'C\'est la probabilité de ne jamais réussir. Que faut-il encore faire pour obtenir le contraire ?' },
{ a: x(2 * k, n), m: 'Tu as additionné les deux essais : le cas où l\'on réussit deux fois est compté deux fois. Pense au contraire.' },
{ a: x(k * k, n * n), m: 'C\'est la probabilité de réussir **deux** fois. « Au moins une fois » veut dire une fois ou deux.' },
{ a: x(k * (n - k), n * n), m: UN_CHEMIN }, { a: x(2 * k * (n - k), n * n), m: 'C\'est la probabilité de réussir exactement une fois. « Au moins une fois » contient aussi deux réussites.' }
];
}
case 'Pour aller plus loin : deux lancers de pièces': case 'Pour aller plus loin : deux lancers d\'un jeton bicolore': case 'Pour aller plus loin : deux tours de roue': case 'Pour aller plus loin : expérience à deux épreuves (pièces)':
return [
{ a: ['1/3', '2/3'], m: 'Tu as compté trois cas. Mais « un de chaque » correspond à deux issues, selon l\'ordre : dessine l\'arbre.' },
{ a: '1/4', m: 'C\'est la probabilité d\'un seul des quatre chemins. Écris les quatre issues, puis entoure toutes celles qui conviennent.' },
{ a: '1/2', m: 'C\'est la probabilité de deux chemins sur quatre. Écris les quatre issues, puis relis la question pour chacune.' },
{ a: '3/4', m: 'C\'est la probabilité de trois chemins sur quatre. Vérifie que chacun des trois réalise l\'événement.' }
];
case 'Pour aller plus loin : événement à deux épreuves successives': {
const n = N[0], good = q.options[q.correctIndex], [g, h] = good.split('/').map(Number), k = Math.round(2 * n * g / h);
return [
{ a: x(k, n), m: 'C\'est la probabilité pour le dé tout seul. Il faut aussi que la pièce donne le bon côté.' },
{ a: x(n + 2 * k, 2 * n), m: LONG_CHEMIN },
{ a: x(k + 1, n + 2), m: 'Tu as additionné les faces de la pièce et celles du dé. Chaque côté de la pièce se combine avec chaque face : multiplie.' },
{ a: x(1, 2 * n), m: 'C\'est la probabilité d\'une seule issue, par exemple « Pile » et $1$. Compte tous les nombres qui conviennent.' },
{ a: x(k + 1, 2 * n), m: 'Recompte les nombres du dé qui conviennent, en les écrivant tous.' }
];
}
case 'Pour aller plus loin : deux urnes, probabilité d\'un chemin': {
const [r, b, u, v] = [...s.matchAll(/\$(\d+)\$ boule/g)].map((m) => +m[1]);
return [
{ a: x(r * (u + v) + u * (r + b), (r + b) * (u + v)), m: LONG_CHEMIN }, { a: x(r + u, r + b + u + v), m: 'Tu as mélangé les deux urnes. On tire une boule dans chacune : calcule deux probabilités, puis multiplie.' },
{ a: [x(r, r + b), x(u, u + v)], m: 'C\'est la probabilité de tirer une rouge dans une seule des deux urnes.' }, { a: x(b * v, (r + b) * (u + v)), m: 'C\'est la probabilité d\'obtenir deux boules vertes. Relis la couleur demandée.' }
];
}
case 'Pour aller plus loin : obtenir un double avec deux dés':
return [{ a: '1/36', m: 'C\'est la probabilité d\'un seul double, par exemple $(1 ; 1)$. Il y en a d\'autres.' }, { a: '1/12', m: 'Compte les cases de la diagonale du tableau, puis toutes les cases.' }, { a: ['2/7', '6/21'], m: 'Tu as compté $(1 ; 2)$ et $(2 ; 1)$ pour une seule issue. Le tableau a $6 \\times 6$ cases.' }];
case 'Pour aller plus loin : somme de deux dés': case 'Pour aller plus loin : écart entre deux dés': {
const ec = /écart/i.test(q.title), v = o.nombres(s.split('**')[3] || s).pop(), ok = (i, j) => (ec ? Math.abs(i - j) === v : /supérieure/.test(s) ? i + j >= v : /inférieure/.test(s) ? i + j <= v : i + j === v);
let c = 0, c2 = 0, e = 0; for (const i of suite(6)) for (const j of suite(6)) { if (ok(i, j)) { c++; if (i <= j) c2++; } if (!ec && i + j === v) e++; }
const L = ec ? 6 : /égale à/.test(s) && !/ou égale/.test(s) ? 1 : /supérieure/.test(s) ? 13 - v : v - 1;
return [
{ a: [x(c2, 36), x(c2, 21)], m: 'Attention à l\'ordre : $(1 ; 2)$ et $(2 ; 1)$ sont deux issues différentes, donc deux cases du tableau.' },
...(ec ? [] : [{ a: x(L, 11), m: 'Tu as compté les sommes de $2$ à $12$. Elles n\'ont pas la même chance : compte les $36$ cases du tableau.' }, { a: L > 1 && x(e, 36), m: `Tu n'as compté que la somme égale à $${v}$. Relis la question : d'autres sommes conviennent.` }, { a: x(c - e, 36), m: `La somme $${v}$ convient aussi : relis « ou égale ».` }].filter((z) => z.a)),
{ a: [String(c), x(c, 12)], m: 'Deux dés donnent $6 \\times 6$ issues : c\'est ce nombre qui va au dénominateur.' }
];
}
case 'Défi : nombre de réussites attendu sur une cible': {
const n = N[N.length - 1], v = Number(q.answer);
return [{ a: x(v, n), m: 'C\'est la probabilité d\'atteindre la zone. On demande un nombre de fléchettes.' }, { a: String(n - v), m: 'C\'est le nombre de fléchettes attendues en dehors de la zone.' }, { a: String(n), m: 'C\'est le nombre de fléchettes lancées. Toutes n\'atteindront pas la zone.' }];
}
case 'Défi : cible à trois zones': case 'Défi : une cible à trois zones': {
const [a, b, c] = N, S = c * c, m = /anneau du milieu/.test(s.split('la probabilité')[1]) && !/ou l'anneau/.test(s), e = /l'anneau extérieur \?/.test(s);
return [
...(m ? [{ a: x(b * b, S), m: 'Tu as compté aussi le disque central. L\'anneau du milieu commence après lui : soustrais.' }, { a: x(b - a, c), m: LONGUEURS }, { a: x((b - a) * (b - a), S), m: b === 2 * a ? 'L\'anneau du milieu n\'a pas la même aire que le disque central. Soustrais les aires des deux disques qui le bordent.' : 'L\'aire d\'un anneau n\'est pas celle d\'un disque de rayon la différence. Soustrais les deux **aires**.' }]
: e ? [{ a: x(b * b, S), m: CONTRAIRE }, { a: x(c - b, c), m: LONGUEURS }, { a: x((c - b) * (c - b), S), m: 'L\'aire d\'un anneau n\'est pas celle d\'un disque de rayon la différence. Soustrais les deux **aires**.' }]
: [{ a: x(b * b - a * a, S), m: 'Tu as compté seulement l\'anneau du milieu. Le disque central convient aussi.' }, { a: x(b, c), m: LONGUEURS }, { a: x(S - b * b, S), m: CONTRAIRE }, { a: x(a * a + b * b, S), m: 'Le disque de rayon moyen contient déjà le disque central : tu l\'as compté deux fois.' }]),
...(m && b === 2 * a ? [] : [{ a: x(a * a, S), m: 'C\'est la probabilité d\'atteindre le disque central seul.' }]), { a: '1/3', m: 'Il y a trois zones, mais elles n\'ont pas la même aire : compare les aires.' }
];
}
case 'Défi : roue à quatre secteurs inégaux': {
const p = N[0], mot = { double: 2, triple: 3, quadruple: 4 }, [u, v] = [...s.matchAll(/le (double|triple|quadruple)/g)].map((m) => mot[m[1]] * p), J = 1 - p - u - v;
return /pas obtenir rouge/.test(s) ? [{ a: dec(u), m: 'C\'est la probabilité d\'obtenir rouge. On demande celle de l\'événement contraire.' }, { a: dec(1 - p), m: 'C\'est la probabilité de ne pas obtenir bleu. Relis la couleur demandée.' }]
: /rouge ou jaune/.test(s) ? [{ a: dec(J), m: 'C\'est la probabilité du jaune seul. Le rouge convient aussi.' }, { a: dec(u), m: 'C\'est la probabilité du rouge seul. Le jaune convient aussi.' }, { a: dec(p + v), m: CONTRAIRE }]
: [{ a: dec(p + u + v), m: CONTRAIRE }, { a: dec(1 - u - v), m: 'Tu as oublié le bleu : les quatre couleurs ensemble doivent faire $1$.' }, { a: dec(1 - p), m: 'Il faut aussi retirer les probabilités du rouge et du vert, que tu peux calculer.' }];
}
case 'Pour aller plus loin : deux tirages sans remise': {
const [r, b] = N, t = r + b, D = t * (t - 1), S = r * (r - 1) + b * (b - 1);
return [{ a: x(r * r + b * b, t * t), m: 'Tu as fait comme si la première boule était remise. Ici, il reste une boule de moins au second tirage.' }, { a: x(D - S, D), m: 'C\'est la probabilité d\'obtenir deux couleurs différentes : l\'événement contraire.' }, { a: [x(r * (r - 1), D), x(b * (b - 1), D)], m: UN_CHEMIN }, { a: x(S, t * t), m: 'Au second tirage, il reste une boule de moins : le deuxième dénominateur change aussi.' }];
}
case 'Pour aller plus loin : produit pair avec deux dés': {
const L = [...s.matchAll(/\$([\d ;]+)\$/g)].map((m) => m[1].split(';').map(Number)).filter((l) => l.length > 2), P = L.length === 2 ? L.map((l) => l.filter((v) => v % 2 === 0).length / l.length) : [0.5, 0.5], n = L.length === 2 ? 6 : N[0], m2 = L.length === 2 ? 6 : N[1], D = n * m2, a = Math.round(P[0] * n), b = Math.round(P[1] * m2);
const impair = /produit soit impair/.test(s), I = (n - a) * (m2 - b);
return [{ a: impair ? x(D - I, D) : x(I, D), m: !impair && a * b === I ? 'As-tu cherché quand les deux nombres sont pairs, ou quand le produit est impair ? Un seul nombre pair suffit pour que le produit soit pair.' : 'C\'est la probabilité que le produit soit de l\'autre sorte. Relis la question, puis pense à $1$.' }, ...(a * b === (impair ? D - I : I) ? [] : [{ a: x(a * b, D), m: 'C\'est la probabilité que les **deux** nombres soient pairs. Un seul nombre pair suffit pour que le produit soit pair.' }]), { a: x(a * m2 + b * n, D), m: 'As-tu additionné les probabilités d\'avoir un nombre pair avec chaque dé ? Le cas où les deux sont pairs est alors compté deux fois.' }, { a: '1/2', m: 'Pair et impair font deux cas, mais ils n\'ont pas la même chance. Dans quels cas un produit est-il impair ?' }];
}
case 'Pour aller plus loin : deux boules de couleurs distinctes avec remise': {
const [a, b] = N, t = a + b;
return [{ a: x(a * b, t * t), m: 'Un seul ordre est compté. « Blanche puis noire » et « noire puis blanche » sont deux chemins différents.' }, { a: x(a * a + b * b, t * t), m: 'C\'est la probabilité d\'obtenir deux boules de la même couleur : l\'événement contraire.' }, { a: x(2 * a * b, t * (t - 1)), m: 'La première boule est remise : au second tirage, il y a autant de boules qu\'au premier.' }, { a: '1', m: LONG_CHEMIN }];
}
case 'Pour aller plus loin : tirage successif avec remise': case 'Pour aller plus loin : tirage avec remise': {
let [a, b] = N; if (/2 boules blanches/.test(s) && !/\$/.test(s)) [a, b] = [b, a]; const t = a + b;
return [{ a: x(a, t), m: 'C\'est la probabilité pour un seul tirage. Il faut réussir deux fois de suite.' }, { a: x(2 * a, t), m: LONG_CHEMIN }, { a: x(a * (a - 1), t * (t - 1)), m: 'La première boule est remise : au second tirage, il y a autant de boules qu\'au premier.' }, { a: x(b * b, t * t), m: 'C\'est la probabilité d\'obtenir deux fois l\'autre couleur.' }];
}
default: return [];
}
},
familles_4D2() {
return {
1: [
() => {
const [ctx, A, bon, faux] = pick(PHRASES)();
return qcm({
title: 'Dire l\'événement contraire en français', skill: 'Reconnaître l\'événement contraire',
statement: `${ctx}\n\nQuel est l'événement contraire de « ${A} » ?`, bon: `«\u00a0${bon}\u00a0»`, faux: melange(faux.map(([t, m]) => [`«\u00a0${t}\u00a0»`, m])),
hint1: 'Dans quels cas l\'événement ne se produit-il pas ? Pense à tous ces cas.', hint2: 'Essaie chaque phrase sur un résultat précis : une seule des deux phrases doit être vraie, jamais les deux, jamais aucune.',
solution: `L'événement contraire se produit chaque fois que « ${A} » ne se produit pas.\n\nC'est « ${bon} » : quel que soit le résultat, une seule des deux phrases est vraie.`
});
},
() => {
const d = rnd(4, 9), D = pick([10, 20, 50]), p = rnd(2, 9), OK = [[`$${nb(p / 100)}$`, 'Ce nombre est compris entre $0$ et $1$.'], [`$${frac(rnd(1, d - 1), d)}$`, 'Le numérateur est plus petit que le dénominateur : ce nombre est compris entre $0$ et $1$.'], [`$${pick([35, 65, 85, 95])}\\,\\%$`, 'Ce pourcentage est compris entre $0\\,\\%$ et $100\\,\\%$.'], ['$0$', 'C\'est la probabilité d\'un événement impossible.'], ['$1$', 'C\'est la probabilité d\'un événement certain.']];
const NON = [[`$${nb(1 + rnd(1, 9) / 10)}$`, 'Ce nombre est plus grand que $1$.'], [`$-${nb(rnd(1, 9) / 10)}$`, 'Ce nombre est négatif.'], [`$${frac(D + rnd(1, 3), D)}$`, 'Le numérateur est plus grand que le dénominateur : ce nombre dépasse $1$.'], [`$${pick([105, 110, 120, 150])}\\,\\%$`, 'Ce pourcentage dépasse $100\\,\\%$ : le nombre est plus grand que $1$.']], k = rnd(2, 3);
return multi({
titre: 'Nombres qui peuvent être une probabilité', competence: 'Encadrer une probabilité par 0 et 1',
sujet: 'Voici cinq nombres.', question: 'Quels nombres peuvent être la probabilité d\'un événement ?', propositions: melange([...tire(OK, k).map(([t, m]) => ({ t, v: true, p: m })), ...tire(NON, 5 - k).map(([t, m]) => ({ t, v: false, p: m }))]),
indice: 'Entre quels nombres une probabilité est-elle toujours comprise ?', indice2: 'Place chaque nombre par rapport à $0$ et à $1$. Pour un pourcentage, $1$ correspond à $100\\,\\%$.'
});
},
() => {
const n = pick([10, 11, 12, 13, 14]), S = cherche(() => suite(n).map(() => pick(['B', 'O', 'V'])), (l) => ['B', 'O', 'V'].every((c) => { const w = l.filter((x) => x === c).length; return w > 1 && 3 * w !== 2 * n && [2, 3, 4].every((d) => d * w !== n); })), c = pick(['B', 'O', 'V']), k = rnd(3, n - 3);
const [t, f, dit, m] = cherche(() => pick([
[`que la boule soit ${TEINTE[c][0]}`, (x) => x === c, `Les boules ${TEINTE[c][0]}${c === 'O' ? '' : 's'}`, 1], [`que la boule ne soit pas ${TEINTE[c][0]}`, (x) => x !== c, 'Les boules des deux autres couleurs', 1],
[`que la boule soit ${TEINTE[c][0]} et porte un nombre pair`, (x, i) => x === c && i % 2 === 0, 'Ces boules', 0], [`que la boule porte un nombre plus grand que $${k}$`, (x, i) => i > k, 'Ces boules', 0]
]), ([, g]) => { const w = S.filter((x, i) => g(x, i + 1)).length; return w > 1 && 2 * w !== n && 3 * w !== n && 3 * w !== 2 * n && 4 * w !== n && 4 * w !== 3 * n && (w + 1) * (n - w) !== w * n; }), L = suite(n).filter((i) => f(S[i - 1], i)), w = L.length;
return exo({
title: 'Boules numérotées : lire et compter', skill: 'Calculer une probabilité en comptant des issues',
statement: `Un sac contient ces $${n}$ boules (B : bleue, O : orange, V : verte). On en tire une au hasard.${boules(S)}Quelle est la probabilité ${t} ?${IRR}`, answer: rep(w, n),
hint1: 'Combien de boules peut-on tirer en tout ? Combien conviennent ?', hint2: 'Pointe une à une les boules qui conviennent, puis divise par le nombre total de boules.',
solution: `${dit} portent les numéros ${G.atelier.liste(L.map((i) => `$${i}$`))} : il y en a $${w}$ sur $${n}$.\n\nToutes les boules ont la même chance d'être tirées. La probabilité est $${quo(w, n)}$.`,
fautes: [{ a: rep(n - w, n), m: CONTRAIRE }, { a: String(w), m: NOMBRE }, { a: rep(w, n - w), m: 'Tu as divisé par le nombre de boules qui ne conviennent pas. Au dénominateur, il faut toutes les boules.' }].concat(m ? [{ a: ['1/3', '2/3'], m: 'Il y a trois couleurs, mais pas le même nombre de boules de chaque couleur. Compte les boules.' }] : [{ a: [rep(w + 1, n), rep(w - 1, n)], m: 'Recompte les boules en les pointant une à une. « Plus grand que » ne contient pas le nombre cité, et une boule doit remplir toutes les conditions.' }])
});
}
],
2: [
() => {
const k = rnd(1, 14, [10]), p = k / 20, A = 18 * k, sens = rnd(0, 1), v = sens ? 360 - A : A, ecr = pick([`$${nb(p)}$`, `$${5 * k}\\,\\%$`]), pr = prenom();
return exo({
title: 'Fabriquer une roue : retrouver un angle', skill: 'Relier une probabilité et l\'angle d\'un secteur',
statement: `Pour une fête, ${pr.nom} fabrique une roue à deux secteurs, « gagné » et « perdu ». La probabilité de gagner doit être égale à ${ecr}. Quel angle, en degrés, faut-il donner au secteur « ${sens ? 'perdu' : 'gagné'} » ?`, answer: String(v),
hint1: `Quelle est la probabilité que la roue s'arrête sur « ${sens ? 'perdu' : 'gagné'} » ? Et combien mesure un tour complet ?`, hint2: `L'angle cherché est la partie du tour qui correspond à la probabilité $${nb(sens ? r2(1 - p) : p)}$.`,
solution: `${sens ? `Perdre est l'événement contraire de gagner : sa probabilité est $1 - ${nb(p)} = ${nb(r2(1 - p))}$.\n\n` : ''}Un tour complet mesure $360^\\circ$ : $360 \\times ${nb(sens ? r2(1 - p) : p)} = ${v}$.\n\nLe secteur « ${sens ? 'perdu' : 'gagné'} » mesure $${v}^\\circ$.`,
fautes: [{ a: String(360 - v), m: 'C\'est l\'angle de l\'autre secteur. Relis le nom du secteur demandé.' }, { a: [rep(5 * k), rep(100 - 5 * k)], m: 'C\'est un pourcentage. Un tour complet ne mesure pas $100^\\circ$ : combien mesure-t-il ?' }, { a: [rep(9 * k), rep(180 - 9 * k)], m: 'Tu as pris $180^\\circ$ pour un tour complet : c\'est seulement un demi-tour.' }]
});
},
() => {
const [V, n, k, t, f, e, L, w] = cherche(() => { const l = [rnd(2, 6), rnd(6, 12), rnd(4, 9), rnd(1, 5), rnd(1, 3)]; const k = rnd(1, 3), [t, f, e] = pick([[`au moins $${k}$ ${pl(k, 'animal', 'animaux')}`, (i) => i >= k, `$${k}$ ou plus`], [`au plus $${k}$ ${pl(k, 'animal', 'animaux')}`, (i) => i <= k, `$${k}$ ou moins`], [`plus de $${k}$ ${pl(k, 'animal', 'animaux')}`, (i) => i > k, k === 3 ? '$4$' : `$${k + 1}$ ou plus`]]), L = [0, 1, 2, 3, 4].filter(f);
return [l, l.reduce((a, b) => a + b, 0), k, t, f, e, L, L.reduce((s, i) => s + l[i], 0)];
}, ([v, n, k, , f, , L, w]) => [20, 24, 25, 28, 30].includes(n) && L.length > 1 && new Set([w, n - w, f(k) ? w - v[k] : w + v[k], v[k], L.length * n / 5]).size === 5);
const sans = L.filter((i) => i !== k).reduce((s, i) => s + V[i], 0), avec = f(k) ? sans : w + V[k];
return exo({
title: 'Tirer au sort un élève dans un diagramme', skill: 'Lire un diagramme pour calculer une probabilité',
statement: `Le diagramme donne le nombre d'animaux de compagnie des élèves d'une classe.${barres({ noms: ['0', '1', '2', '3', '4'], valeurs: V, pas: 2, axe: 'Nombre d\'élèves', dit: `Diagramme en barres. Nombre d'animaux, puis nombre d'élèves : ${V.map((v, i) => `${i} : ${v}`).join(' ; ')}.` })}On tire au sort un élève. Quelle est la probabilité qu'il ait ${t} ?${IRR}`, answer: rep(w, n),
hint1: 'Combien y a-t-il d\'élèves dans la classe ? Quelles barres conviennent ?', hint2: `« ${t[0].toUpperCase()}${t.slice(1)} » veut dire ${e}. Additionne les hauteurs de ces barres.`,
solution: `La classe compte $${V.join(' + ')} = ${n}$ élèves.\n\n« ${t[0].toUpperCase()}${t.slice(1)} », c'est ${e} : $${L.length > 1 ? `${L.map((i) => V[i]).join(' + ')} = ` : ''}${w}$ ${pl(w, 'élève', 'élèves')}.\n\nLa probabilité est $${quo(w, n)}$.`,
fautes: [{ a: rep(n - w, n), m: CONTRAIRE }, { a: rep(f(k) ? sans : avec, n), m: f(k) ? `Un élève qui a $${k}$ ${pl(k, 'animal', 'animaux')} convient aussi : « au moins » et « au plus » contiennent le nombre cité.` : `« Plus de $${k}$ » ne contient pas $${k}$ : une barre est comptée en trop.` }, { a: rep(w), m: 'C\'est un nombre d\'élèves. Pour une probabilité, divise-le par le nombre total d\'élèves.' }, { a: rep(L.length, 5), m: 'Tu as compté les barres. Ce sont les élèves qui ont la même chance d\'être tirés : lis leurs hauteurs.' }, { a: rep(V[k], n), m: `C'est la probabilité d'avoir exactement $${k}$ ${pl(k, 'animal', 'animaux')}. D'autres barres conviennent.` }]
});
},
() => {
const noms = ['bleu', 'rouge', 'vert'], pareil = rnd(1, 5) === 1, piege = rnd(0, 4), [L, m] = cherche(() => {
const l = pareil ? (() => { const a = rnd(1, 4), b = rnd(2, 7), K = tire([1, 2, 3, 4], 3); return K.map((k) => [a * k, b * k]); })() : suite(3).map(() => { const n = pick([5, 10, 20, 25]), g = rnd(1, n - 1); return [g, n - g]; });
return [l, l.map(([g, p]) => g / (g + p))];
}, ([l, p]) => new Set(l.map((x) => x[0])).size === 3 && new Set(l.map((x) => x[1])).size === 3 && (pareil ? l[0][0] < l[0][1] : (([a, b, c]) => a - b > 0.05 && b - c > 0.03 && a < 0.8)([...p].sort((a, b) => b - a)) && (piege > 1 || p.indexOf(Math.max(...p)) !== l.map((x) => x[0]).indexOf(Math.max(...l.map((x) => x[0])))) && (piege < 2 || p.indexOf(Math.max(...p)) !== l.map((x) => x[1]).indexOf(Math.min(...l.map((x) => x[1]))))));
const best = m.indexOf(Math.max(...m)), G1 = L.map((x) => x[0]), P1 = L.map((x) => x[1]), plus = G1.indexOf(Math.max(...G1)), moins = P1.indexOf(Math.min(...P1)), nom = (i) => `Le sac ${noms[i]}`, EGAL = 'Les trois sacs donnent la même chance';
const dit = (i) => (i === plus ? 'Ce sac a le plus de jetons gagnants, mais combien a-t-il de jetons en tout ? Compare les probabilités.' : i === moins ? 'Ce sac a le moins de jetons perdants, mais il a aussi peu de jetons gagnants. Compare les probabilités.' : 'Calcule la probabilité de gagner avec chaque sac : nombre de gagnants divisé par le total du sac.');
return qcm({
title: 'Quel sac choisir pour gagner ?', skill: 'Comparer des probabilités',
statement: `On choisit un sac, puis on y tire un jeton au hasard.${tableau([['Sac', ...noms], ['jetons gagnants', ...G1.map((x) => `$${x}$`)], ['jetons perdants', ...P1.map((x) => `$${x}$`)]])}Quel sac donne le plus de chances de gagner ?`,
bon: pareil ? EGAL : nom(best), faux: pareil ? [0, 1, 2].map((i) => [nom(i), dit(i)]) : [...[0, 1, 2].filter((i) => i !== best).map((i) => [nom(i), dit(i)]), [EGAL, 'Écris la probabilité de gagner avec chaque sac, sous forme de nombre décimal ou de pourcentage : les trois nombres sont-ils égaux ?']],
hint1: 'Le nombre de jetons gagnants ne suffit pas. Que faut-il encore regarder ?', hint2: `Commence par le nombre total de jetons de chaque sac. Pour le sac bleu : $${G1[0]} + ${P1[0]} = ${G1[0] + P1[0]}$.`,
solution: `On calcule la probabilité de gagner avec chaque sac.\n\n${L.map(([g, p], i) => `• Sac ${noms[i]} : $${quo(g, g + p)}${pareil || g + p === 1 ? '' : ` = ${nb(r2(g / (g + p)))}`}$`).join('\n')}\n\n${pareil ? 'Les trois probabilités sont égales : les trois sacs donnent la même chance.' : `La plus grande est celle du sac ${noms[best]}.`}`
});
}
],
3: [
() => {
const k = rnd(1, 3), [sujet, L, juste, pourquoi, val] = pick(TRAVAUX[k])();
return exo({
title: 'Pour aller plus loin : la première ligne fausse', skill: 'Juger un raisonnement sur deux épreuves',
statement: `${PLUS}${sujet}\n\nVoici le travail d'un élève.\n\n${L.map((l, i) => `**Ligne ${i + 1}** : ${l}`).join('\n\n')}\n\nQuelle est la première ligne fausse ?\n\n*Écrire seulement son numéro.*`, answer: String(k),
hint1: 'Pour chaque ligne, demande-toi : quelle règle utilise-t-elle ? Quelles sont les issues ?', hint2: 'Vérifie trois points : les issues ont-elles la même chance ? A-t-on oublié un ordre ? Fallait-il multiplier, additionner ou soustraire de $1$ ?',
solution: `La première ligne fausse est la ligne $${k}$. ${pourquoi}\n\nLa probabilité juste est ${val}.`,
fautes: [1, 2, 3].filter((i) => i !== k).map((i) => ({ a: String(i), m: i < k ? juste[i - 1] : 'Avant de juger cette ligne, reprends depuis la ligne $1$ : la règle utilisée est-elle la bonne à chaque fois ?' }))
});
},
() => {
const n = pick([20, 24, 30, 36, 40]), [r, v] = cherche(() => [rnd(3, n / 2), rnd(3, n / 2)], ([a, b]) => { const c = n - a - b; return c > 2 && new Set([a, b, c, a + b, b + c, Math.max(-1, c - a)]).size === 6 && [[a, n], [a + b, n]].every(([x, y]) => y / pgcd(x, y) <= 12); }), b = n - r - v;
return exo({
title: 'Retrouver les boules d\'une couleur', skill: 'Utiliser une probabilité pour retrouver un nombre',
statement: `Un sac contient $${n}$ boules : des rouges, des bleues et des vertes. On en tire une au hasard.\n\n• La probabilité de tirer une rouge est $${fr(r, n)}$.\n• La probabilité de **ne pas** tirer une bleue est $${fr(r + v, n)}$.\n\nCombien y a-t-il de boules **vertes** ?`, answer: String(v),
hint1: 'Calcule d\'abord le nombre de boules rouges.', hint2: `Il y a $${r}$ boules rouges. Quelles couleurs contient « ne pas tirer une bleue » ?`,
solution: `Boules rouges : $${n} \\times ${fr(r, n)} = ${r}$.\n\nBoules qui ne sont pas bleues : $${n} \\times ${fr(r + v, n)} = ${r + v}$. Ce sont les rouges et les vertes.\n\nIl y a donc $${r + v} - ${r} = ${v}$ boules vertes.`,
fautes: [{ a: String(r + v), m: 'C\'est le nombre de boules qui ne sont pas bleues : il contient aussi les rouges.' }, { a: String(b), m: 'C\'est le nombre de boules bleues. Relis la couleur demandée.' }, { a: String(r), m: 'C\'est le nombre de boules rouges. Relis la couleur demandée.' }, { a: String(n - r), m: 'Tu as retiré seulement les rouges. Il reste les vertes, mais aussi les bleues.' }, ...(n - 2 * r - v > 0 ? [{ a: String(n - 2 * r - v), m: 'La seconde probabilité est celle de **ne pas** tirer une bleue. Tu l\'as prise pour celle des bleues.' }] : []), { a: rep(v, n), m: 'C\'est la probabilité de tirer une verte. On demande un nombre de boules.' }]
});
},
() => {
const [a, b] = cherche(() => [rnd(2, 8), rnd(2, 8)], ([x, y]) => x !== y && x + y !== 10 && x !== 5 && y !== 5), c = [a, 10 - a], d = [b, 10 - b], D = (x) => txt(x / 10), cas = pick(['GP', 'PG', 'PP', '='])
const P = { GP: a * d[1], PG: c[1] * b, PP: c[1] * d[1], '=': a * b + c[1] * d[1] }, v = P[cas] / 100, pr = prenom();
const cache = cas === 'PG' ? 1 : 2, br = [{ nom: 'G', p: D(b) }, { nom: 'P', p: cache === 2 ? '?' : D(d[1]) }];
const dessin = (p1, p2) => G.atelierTableaux.arbre([{ nom: 'G', p: D(a), suites: [{ nom: 'G', p: D(b) }, { nom: 'P', p: p2 }] }, { nom: 'P', p: p1, suites: [{ nom: 'G', p: D(b) }, { nom: 'P', p: p2 }] }], { dit: `Arbre pondéré. Première roue : G, ${D(a)} ; P, ${p1}. Seconde roue, après G comme après P : G, ${D(b)} ; P, ${p2}.` });
const t = { GP: 'de gagner à la première roue, puis de perdre à la seconde', PG: 'de perdre à la première roue, puis de gagner à la seconde', PP: 'de perdre deux fois', '=': 'd\'obtenir deux fois le même résultat' }[cas], x = cas[0] === 'G' ? a : c[1], y = cas[1] === 'G' ? b : d[1], m = (u, w) => `$${nb(u / 10)} \\times ${nb(w / 10)} = ${nb(u * w / 100)}$`;
const fautes = cas === '=' ? [{ a: [rep(a * b / 100), rep(c[1] * d[1] / 100)], m: UN_CHEMIN }, { a: rep(r2(1 - v)), m: CONTRAIRE }, { a: rep(r2(a * b * c[1] * d[1] / 10000)), m: 'Le long d\'un chemin, on multiplie. Mais pour réunir deux chemins différents, on additionne.' }]
: [{ a: rep((x + y) / 10), m: LONG_CHEMIN }, { a: [rep(x / 10), rep(y / 10)], m: 'C\'est la probabilité d\'une seule branche. Suis le chemin jusqu\'au bout.' }, { a: Object.keys(P).filter((z) => z !== cas && z !== '=' && P[z] !== P[cas]).map((z) => rep(P[z] / 100)).concat(rep(a * b / 100)), m: 'C\'est la probabilité d\'un autre chemin de l\'arbre. Suis du doigt les branches demandées, dans l\'ordre.' }];
return exo({
title: 'Pour aller plus loin : compléter et lire un arbre', skill: 'Utiliser un arbre pondéré',
statement: `${PLUS}${pr.nom} fait tourner une roue, puis une autre. L'arbre donne la probabilité de gagner (G) ou de perdre (P) à chacune.${dessin(cache === 1 ? '?' : D(c[1]), br[1].p)}Quelle est la probabilité ${t} ?\n\n*Donner un nombre décimal.*`, answer: rep(v),
hint1: 'Quelle probabilité manque sur l\'arbre ? Les branches qui partent d\'un même point ont pour somme $1$.', hint2: `La probabilité cachée est $${nb((cache === 1 ? c : d)[1] / 10)}$. ${cas === '=' ? 'Deux chemins conviennent : lesquels ?' : 'Suis ensuite le chemin demandé, branche par branche.'}`,
solution: `La probabilité cachée est $1 - ${nb((cache === 1 ? a : b) / 10)} = ${nb((cache === 1 ? c : d)[1] / 10)}$.\n\n` + (cas === '=' ? `Deux chemins conviennent.\n\n• Gagner deux fois : ${m(a, b)}.\n• Perdre deux fois : ${m(c[1], d[1])}.\n\nOn additionne : $${nb(a * b / 100)} + ${nb(c[1] * d[1] / 100)} = ${nb(v)}$.` : `Un seul chemin convient. Le long de ce chemin, on multiplie : ${m(x, y)}.`),
fautes
});
}
],
4: [
() => {
const [u, w, k, r] = cherche(() => { const d = rnd(3, 6), n = rnd(1, d - 1), m = rnd(2, 6); return [n, d, m, rnd(1, n * m - 1)]; }, ([n, d, m, a]) => pgcd(n, d) === 1 && a > 1 && n * m - a > 1 && (d - n) * m > 1), b = (w - u) * k, tot = w * k, add = tot - r - b, [A, B, X, Y] = pick([['rouges', 'noires', 'rouge', 'boules'], ['jaunes', 'vertes', 'jaune', 'billes']]);
return exo({
title: 'Combien de boules faut-il ajouter ?', skill: 'Raisonner sur une probabilité à atteindre',
statement: `Un sac contient $${r}$ ${Y} ${A} et $${b}$ ${Y} ${B}. Combien de ${Y} **${A}** faut-il ajouter pour que la probabilité de tirer une ${X} soit égale à $${frac(u, w)}$ ?`, answer: String(add),
hint1: `Le nombre de ${Y} ${B} ne change pas. Quelle sera la probabilité de tirer une ${B.slice(0, -1)} à la fin ?`, hint2: `À la fin, les $${b}$ ${Y} ${B} représentent $${frac(w - u, w)}$ du sac.`,
solution: `À la fin, la probabilité de tirer une ${B.slice(0, -1)} est $1 - ${frac(u, w)} = ${frac(w - u, w)}$.\n\nLes $${b}$ ${Y} ${B} représentent donc $${frac(w - u, w)}$ du sac${w - u > 1 ? ` : $${frac(1, w)}$ du sac, c'est $${b} \\div ${w - u} = ${k}$ ${Y}` : ''}. Le sac contient alors $${w} \\times ${k} = ${tot}$ ${Y}.\n\nIl y en avait $${r} + ${b} = ${r + b}$ : il faut en ajouter $${tot} - ${r + b} = ${add}$.\n\nOn vérifie : $${quo(r + add, tot)}$.`,
fautes: [{ a: String(tot), m: `C'est le nombre total de ${Y} à la fin. On demande combien on en ajoute.` }, { a: String(r + add), m: `C'est le nombre de ${Y} ${A} à la fin. Il y en avait déjà dans le sac.` }, ...((r + b) * u % w === 0 && (r + b) * u / w > r ? [{ a: String((r + b) * u / w - r), m: `Quand on ajoute des ${Y}, le nombre total augmente aussi. Pars plutôt des ${Y} ${B}, dont le nombre ne change pas.` }] : [])]
});
},
() => {
const c = pick([10, 20, 30, 40, 50, 60]), m = rnd(2, 8, [5]), l = c * m / 10, p = m * m / 100, rond = rnd(0, 1), non = rnd(0, 2) === 0, q = r2(1 - p), quoi = rond ? 'rayon' : 'côté';
return exo({
title: 'Régler une cible pour une probabilité donnée', skill: 'Passer d\'une probabilité à une longueur',
statement: `Une cible ${rond ? 'ronde a un rayon' : 'carrée a un côté'} de $${c}$ cm. On veut dessiner au centre ${rond ? 'un disque bleu' : 'un carré bleu'}. Une fléchette atteint la cible en un point pris au hasard. La probabilité ${non ? '**de ne pas atteindre**' : 'd\'atteindre'} ${rond ? 'le disque bleu' : 'le carré bleu'} doit être égale à $${nb(non ? q : p)}$. Quel doit être ${rond ? 'le rayon du disque' : 'le côté du carré'}, en cm ?`, answer: rep(l),
hint1: `La probabilité compare des aires. Quelle partie de l'aire de la cible la zone bleue occupe-t-elle ?`, hint2: rond ? `Si $r$ est le rayon cherché, alors $r^2 = ${c}^2 \\times ${nb(p)}$, car $\\pi$ se simplifie.` : `L'aire du carré bleu est $${c}^2 \\times ${nb(p)}$ cm².`,
solution: `${non ? `La probabilité d'atteindre la zone bleue est $1 - ${nb(q)} = ${nb(p)}$.\n\n` : ''}${rond ? `Pour un disque de rayon $r$, la probabilité est $\\dfrac{\\pi \\times r^2}{\\pi \\times ${c}^2}$, et $\\pi$ se simplifie. Donc :\n\n$r^2 = ${nb(c * c)} \\times ${nb(p)} = ${nb(l * l)}$.` : `Aire de la cible : $${c} \\times ${c} = ${nb(c * c)}$ cm². Aire du carré bleu : $${nb(c * c)} \\times ${nb(p)} = ${nb(l * l)}$ cm².`}\n\nOr $${l} \\times ${l} = ${nb(l * l)}$ : ${rond ? 'le rayon' : 'le côté'} doit mesurer $${l}$ cm.`,
fautes: [{ a: [rep(r2(c * p)), rep(r2(c * q))], m: `Tu as multiplié le ${quoi} par une probabilité. La probabilité compare des **aires** : multiplie l'aire, puis reviens à la longueur.` }, { a: rep(l * l), m: rond ? 'C\'est le carré du rayon cherché. Quel nombre positif faut-il multiplier par lui-même pour l\'obtenir ?' : 'C\'est l\'aire du carré bleu, en cm². On demande la longueur de son côté.' }, { a: rep(c - l), m: `C'est la différence des deux longueurs. On demande le ${quoi} de la zone bleue.` }, { a: rep(l * l / 2), m: `Trouver le nombre dont le carré est connu, ce n'est pas diviser. Vérifie ta réponse en la multipliant par elle-même.` }]
});
},
() => {
const [a, b] = cherche(() => [rnd(1, 7, [5]), rnd(1, 7, [5])], ([x, y]) => x !== y && x + y < 10), pr = prenom(), [ctx, au] = pick([
[`À vélo, ${pr.nom} passe devant deux feux, réglés sans lien entre eux. ${pr.il === 'il' ? 'Il' : 'Elle'} doit s'arrêter au premier avec la probabilité $${nb(a / 10)}$, et au second avec la probabilité $${nb(b / 10)}$.`, 'A'],
[`${pr.nom} plante deux graines de fleurs différentes, qui poussent sans lien entre elles. La première germe avec la probabilité $${nb(a / 10)}$, la seconde avec la probabilité $${nb(b / 10)}$.`, 'G'],
[`${pr.nom} prend deux bus, l'un après l'autre. Le premier est en retard avec la probabilité $${nb(a / 10)}$. Le second l'est avec la probabilité $${nb(b / 10)}$, quoi qu'il arrive au premier.`, 'R']]);
const mode = pick(['moins', 'moins', 'une']), dit = au === 'G' ? { moins: 'qu\'au moins une graine germe', une: 'qu\'une seule des deux graines germe', non: 'aucune graine ne germe' } : au === 'R' ? { moins: 'qu\'au moins un bus soit en retard', une: 'qu\'un seul des deux bus soit en retard', non: 'aucun bus n\'est en retard' } : { moins: `${pr.que} s'arrête au moins une fois`, une: `${pr.que} s'arrête une seule fois`, non: `${pr.nom} ne s'arrête jamais` };
const x = a / 10, y = b / 10, X = 1 - x, Y = 1 - y, n = (v) => nb(r2(v)), V = r2(mode === 'moins' ? 1 - X * Y : x * Y + X * y);
return exo({
title: 'Pour aller plus loin : deux chances différentes', skill: 'Traiter « au moins un » et « un seul »',
statement: `${PLUS}${ctx}\n\nQuelle est la probabilité ${dit[mode]} ?\n\n*Donner un nombre décimal.*`, answer: rep(V),
hint1: mode === 'moins' ? 'Quel est le contraire de « au moins un » ? Il est plus simple à calculer.' : 'Dessine l\'arbre. Quels chemins contiennent une seule fois l\'événement ?', hint2: mode === 'moins' ? `Le contraire est « ${dit.non} » : un seul chemin de l'arbre, avec les probabilités $${n(X)}$ et $${n(Y)}$.` : 'Deux chemins conviennent : la première fois seulement, ou la seconde fois seulement.',
solution: mode === 'moins' ? `Le contraire est « ${dit.non} ». C'est un seul chemin de l'arbre :\n$$(1 - ${n(x)}) \\times (1 - ${n(y)}) = ${n(X)} \\times ${n(Y)} = ${n(X * Y)}$$\nLa probabilité cherchée est donc $1 - ${n(X * Y)} = ${n(V)}$.` : `Deux chemins de l'arbre conviennent.\n\n• La première fois seulement : $${n(x)} \\times ${n(Y)} = ${n(x * Y)}$.\n• La seconde fois seulement : $${n(X)} \\times ${n(y)} = ${n(X * y)}$.\n\nOn additionne : $${n(x * Y)} + ${n(X * y)} = ${n(V)}$.`,
fautes: [{ a: rep(r2(x + y)), m: 'Tu as additionné les deux probabilités : le cas où les deux arrivent est alors compté deux fois. Dessine l\'arbre.' }, { a: rep(r2(x * y)), m: 'C\'est la probabilité que les **deux** se produisent. Relis la question.' }, { a: rep(r2(X * Y)), m: 'C\'est la probabilité que rien de cela ne se produise, ni la première fois, ni la seconde.' }, { a: mode === 'moins' ? rep(r2(x * Y + X * y)) : rep(r2(1 - X * Y)), m: mode === 'moins' ? 'C\'est la probabilité que cela arrive exactement une fois. « Au moins un » contient aussi le cas où les deux arrivent.' : 'C\'est la probabilité que cela arrive au moins une fois : une fois, ou les deux. On demande une seule fois.' }, ...(mode === 'une' ? [{ a: [rep(r2(x * Y)), rep(r2(X * y))], m: UN_CHEMIN }] : [])]
});
},
() => {
const L = cherche(() => tire(PARIS, 4), (l) => { const c = l.map((x) => x[1]).sort((a, b) => b - a); return c[0] > c[1] && new Set(c).size > 2; }), best = [...L].sort((a, b) => b[1] - a[1])[0], qui = new Map(G.atelier.prenoms(4).map((p, i) => [L[i], p.nom]));
return qcm({
title: 'Pour aller plus loin : choisir le meilleur pari', skill: 'Comparer des événements avec un tableau à double entrée',
statement: `${PLUS}On va lancer deux dés équilibrés à six faces. Avant, chacun parie sur ce qui va se produire.\n\n${L.map((x) => `• ${qui.get(x)} : « ${x[0]} ».`).join('\n')}\n\nQui a le plus de chances de gagner ?`, bon: qui.get(best),
faux: melange(L.filter((x) => x !== best).map((x) => [x, x[1]]).map(([t, c]) => [qui.get(t), `Dans le tableau des $36$ issues, ce pari a $${c}$ ${pl(c, 'case favorable', 'cases favorables')}. Un autre pari en a davantage : compte-les.`])),
hint1: 'Dessine un tableau de six lignes et six colonnes : une case par issue. Combien de cases chaque pari a-t-il ?', hint2: 'Ne compte pas $(1 ; 2)$ et $(2 ; 1)$ pour une seule issue : ce sont deux cases différentes.',
solution: `Il y a $6 \\times 6 = 36$ issues équiprobables. On compte les cases favorables de chaque pari.\n\n${[...L].sort((a, b) => b[1] - a[1]).map(([t, c]) => `• « ${t} » : $${c}$ ${pl(c, 'case')} sur $36$.`).join('\n')}\n\nLe meilleur pari est celui de ${qui.get(best)}, avec la probabilité $${quo(best[1], 36)}$.`
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4D2"] = "1b84b3";
