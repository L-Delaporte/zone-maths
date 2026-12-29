// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
gen_capes_09(t) {
if (this._cp_static()) return null;
const C = 'capes-09';
if (t === 1 && this.randInt(0, 1)) {
const len = this.randInt(2, 3);
const P10 = 10 ** len;
let bn; let block;
do { bn = this.randInt(1, P10 - 2); block = String(bn).padStart(len, '0'); } while (new Set(block).size === 1);
return this.makeExact(C, 1, 'Écriture décimale périodique et série géométrique',
'Sommer une série géométrique pour obtenir une fraction',
`Écrire $x = 0{,}\\overline{${block}}$ (bloc de chiffres répété indéfiniment) sous la forme d'une fraction irréductible.`,
this._cp_q(bn, P10 - 1),
`$x = \\sum_{k \\ge 1} \\frac{${bn}}{10^{${len}k}}$ : c'est une série géométrique.`,
`Sa raison est $\\frac{1}{${P10}}$ et son premier terme $${this.frac(bn, P10)}$.`,
`$x = ${this.frac(bn, P10)} \\times \\frac{1}{1 - \\frac{1}{${P10}}} = ${this.frac(bn, P10 - 1)}$.`,
{ instruction: 'Saisir une fraction irréductible, par exemple 7/33.' });
}
if (t === 1) {
const q = this.randInt(2, 9); let p = this.randNonZero(-q + 1, q - 1);
while (this.gcd(p, q) !== 1) p = this.randNonZero(-q + 1, q - 1);
const c = this.randNonZero(-5, 5); const n0 = this.randInt(0, 2);
const num = c * p ** n0 * q; const den = q ** n0 * (q - p);
return this.makeExact(C, 1, 'Somme d\'une série géométrique',
'Calculer la somme d\'une série géométrique convergente',
`Calculer $\\displaystyle \\sum_{n=${n0}}^{+\\infty} ${c === 1 ? '' : c === -1 ? '-' : c}\\left(${this.frac(p, q)}\\right)^n$.`,
this._cp_q(num, den),
`La raison $${this.frac(p, q)}$ est de valeur absolue $< 1$ : la série converge.`,
'$\\sum_{n \\ge n_0} x^n = \\frac{x^{n_0}}{1 - x}$.',
`$\\sum_{n \\ge ${n0}} x^n = \\frac{${this.pow('x', n0)}}{1 - x}$ avec $x = ${this.frac(p, q)}$ : la somme vaut $${this.paren(c)} \\times \\frac{${this.frac(p ** n0, q ** n0)}}{${this.frac(q - p, q)}} = ${this.frac(num, den)}$.`);
}
if (t === 2 && this.randInt(0, 1)) {
const k2 = this.randInt(1, 7);
const p2 = this.randInt(1, 5);
const q2 = this.randInt(1, 5);
return this.makeExact(C, 2, 'Seuil de convergence d\'une série à termes positifs',
'Déterminer la nature d\'une série par équivalent et comparaison aux séries de Riemann',
`Déterminer le plus petit entier naturel $\\alpha$ pour lequel la série de terme général $u_n = \\frac{${this.pow('n', k2)} + ${p2}}{n^{\\alpha} + ${q2}}$, $n \\ge 1$, converge.`,
String(k2 + 2),
'Les termes sont positifs : cherche un équivalent de $u_n$ quand $n \\to +\\infty$, en traitant à part le cas $\\alpha = 0$.',
`Pour $\\alpha > 0$, $u_n$ est équivalent à $n^{${k2} - \\alpha}$ ; compare aux séries de Riemann.`,
`Pour $\\alpha = 0$, $u_n = \\frac{${this.pow('n', k2)} + ${p2}}{${1 + q2}} \\to +\\infty$ et la série diverge. Pour $\\alpha > 0$, $u_n > 0$ est équivalent à $\\frac{1}{n^{\\alpha - ${k2}}}$ : la série converge si et seulement si $\\alpha - ${k2} > 1$, soit $\\alpha > ${k2 + 1}$. Le plus petit entier convenable est $${k2 + 2}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (t === 2) {
const k = this.randInt(1, 8); const c = this.randInt(1, 15); const n0 = 1;
let hn = 0; let hd = 1;
for (let j = n0; j < n0 + k; j++) { hn = hn * j + hd; hd *= j; const g = this.gcd(hn, hd); hn /= g; hd /= g; }
const hs = n0 === 1 ? `\\sum_{n=1}^{${k}} \\frac{1}{n}` : `\\sum_{n=${n0}}^{${n0 + k - 1}} \\frac{1}{n}`;
return this.makeExact(C, 2, 'Série télescopique',
'Calculer la somme d\'une série par télescopage',
`Calculer $\\displaystyle \\sum_{n=${n0}}^{+\\infty} \\frac{${c}}{n(n + ${k})}$.`,
this._cp_q(c * hn, k * hd),
`Décompose en éléments simples : $\\frac{1}{n(n + ${k})} = ${k === 1 ? '' : this.frac(1, k)}\\left(\\frac{1}{n} - \\frac{1}{n + ${k}}\\right)$.`,
k === 1 ? `Dans la somme partielle, seul le premier terme $\\frac{1}{n}$ (pour $n = ${n0}$) subsiste.` : `Dans la somme partielle, seuls les $${k}$ premiers termes $\\frac{1}{n}$ (de $n = ${n0}$ à $n = ${n0 + k - 1}$) subsistent.`,
`$\\sum_{n=${n0}}^{N} \\left(\\frac{1}{n} - \\frac{1}{n + ${k}}\\right) = ${hs} - \\sum_{n=N+1}^{N+${k}} \\frac{1}{n} \\to ${this.frac(hn, hd)}$. D'où la somme $${this.frac(c, k)} \\times ${this.frac(hn, hd)} = ${this.frac(c * hn, k * hd)}$.`);
}
if (t === 3 && this.randInt(0, 1)) {
let m1; let m2;
do { m1 = this.randInt(2, 9); m2 = this.randInt(2, 9); } while (m1 === m2);
const s1 = this.randChoice([1, -1]);
const s2 = this.randChoice([1, -1]);
const u = this.frac(s1, m1);
const v = this.frac(s2, m2);
const num = m1 * m2;
const den = (m1 - s1) * (m2 - s2);
return this.makeExact(C, 3, 'Produit de Cauchy de deux séries géométriques',
'Reconnaître et sommer un produit de Cauchy de séries absolument convergentes',
`Pour $n \\in \\mathbb{N}$, on pose $c_n = \\sum_{k=0}^{n} a^k b^{n-k}$ avec $a = ${u}$ et $b = ${v}$. Calculer $\\sum_{n=0}^{+\\infty} c_n$.`,
this._cp_q(num, den),
'$(c_n)$ est le produit de Cauchy des séries $\\sum a^n$ et $\\sum b^n$, qui convergent absolument car $|a| < 1$ et $|b| < 1$.',
`On a $\\sum_{n \\ge 0} a^n = ${this.frac(m1, m1 - s1)}$.`,
`Les deux séries géométriques convergent absolument, donc leur produit de Cauchy converge et sa somme est le produit des sommes : $\\sum_{n \\ge 0} c_n = \\frac{1}{1 - a} \\times \\frac{1}{1 - b} = ${this.frac(m1, m1 - s1)} \\times ${this.frac(m2, m2 - s2)} = ${this.frac(num, den)}$.`);
}
if (t === 3) {
const p = this.randChoice([1, 2, 3]);
const k = this.randChoice(p === 1 ? [2, 3] : p === 2 ? [2, 3, 4] : [3, 4, 6]);
const c = this.randInt(1, 5);
const a = this.randChoice([1, 2, 5]);
const target = (c * 10 ** k) / a;
let N = 0;
while ((N + 1) ** p < target) N++;
const np = p === 1 ? 'n' : `n^{${p}}`;
const Np = p === 1 ? '(N+1)' : `(N+1)^{${p}}`;
const eps = a === 1 ? `10^{-${k}}` : `${a} \\times 10^{-${k}}`;
const term = `\\frac{${c === 1 ? '' : c}(-1)^{n+1}}{${np}}`;
return this.makeExact(C, 3, 'Reste d\'une série alternée',
'Majorer le reste d\'une série alternée (critère spécial)',
`On approche $S = \\sum_{n=1}^{+\\infty} ${term}$ par $S_N = \\sum_{n=1}^{N} ${term}$. Quel est le plus petit entier $N$ pour lequel la majoration du critère spécial des séries alternées garantit $|S - S_N| \\le ${eps}$ ?`,
String(N),
'Le critère spécial majore le reste par la valeur absolue du premier terme négligé.',
`Il faut $\\frac{${c}}{${Np}} \\le ${eps}$.`,
`La suite $\\left(\\frac{${c}}{${np}}\\right)$ décroît vers $0$, donc $|S - S_N| \\le \\frac{${c}}{${Np}}$. La condition équivaut à $${Np} \\ge ${target}$, d'où $N + 1 \\ge ${N + 1}$ (car $${p === 1 ? N : `${N}^{${p}}`} < ${target} \\le ${p === 1 ? N + 1 : `${N + 1}^{${p}}`}$), soit $N = ${N}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
if (this.randInt(0, 1)) {
const m4 = this.randInt(2, 9);
const co4 = this.randInt(1, 5);
const weighted = this.randInt(0, 1) === 1;
const nu = weighted ? co4 * m4 * m4 : co4 * m4;
const de = weighted ? (m4 - 1) ** 3 : (m4 - 1) ** 2;
const top = weighted ? (co4 === 1 ? 'p' : `${co4}p`) : `${co4}`;
return this.makeExact(C, 4, 'Somme double et famille sommable',
'Sommer une famille positive par paquets',
`Calculer la somme de la famille positive $\\left(\\frac{${top}}{${m4}^q}\\right)$ indexée par les couples d'entiers $(p, q)$ vérifiant $1 \\le p \\le q$.`,
this._cp_q(nu, de),
'La famille étant à termes positifs, on peut sommer par paquets dans l\'ordre de son choix : somme d\'abord en $p$, à $q$ fixé.',
weighted ? 'À $q$ fixé, $\\sum_{p=1}^{q} p = \\frac{q(q+1)}{2}$.' : 'À $q$ fixé, le terme ne dépend pas de $p$ et il y a $q$ valeurs de $p$.',
weighted
? `En sommant à $q$ fixé, la somme vaut $${co4 === 1 ? '' : `${co4}`}\\sum_{q \\ge 1} \\frac{q(q+1)}{2}x^q$ avec $x = ${this.frac(1, m4)}$. En dérivant deux fois la série géométrique, $\\sum_{q \\ge 1} \\frac{q(q+1)}{2}x^q = \\frac{x}{(1-x)^3}$, d'où la somme $${this.frac(nu, de)}$.`
: `En sommant à $q$ fixé, la somme vaut $${co4 === 1 ? '' : `${co4}`}\\sum_{q \\ge 1} q\\,x^q$ avec $x = ${this.frac(1, m4)}$. Or $\\sum_{q \\ge 1} q\\,x^q = \\frac{x}{(1-x)^2}$, d'où la somme $${this.frac(nu, de)}$.`);
}
const m = this.randInt(2, 6); const sq = this.randInt(0, 1) === 1; const c4 = this.randInt(1, 5);
const num = c4 * (sq ? m * (m + 1) : m); const den = sq ? (m - 1) ** 3 : (m - 1) ** 2;
return this.makeExact(C, 4, 'Séries dérivées de la série géométrique',
'Dériver terme à terme une série entière dans son disque de convergence',
`Calculer $\\displaystyle \\sum_{n=1}^{+\\infty} \\frac{${c4 === 1 ? '' : c4}n${sq ? '^2' : ''}}{${m}^n}$.`,
this._cp_q(num, den),
'$\\sum_{n \\ge 0} x^n = \\frac{1}{1 - x}$ pour $|x| < 1$ ; dérive puis multiplie par $x$.',
sq ? '$\\sum n^2x^n = \\frac{x(1 + x)}{(1 - x)^3}$.' : '$\\sum nx^n = \\frac{x}{(1 - x)^2}$.',
`Dans le disque de convergence, $\\sum_{n\\ge1} nx^n = \\frac{x}{(1-x)^2}$${sq ? ' et, en dérivant de nouveau, $\\sum_{n\\ge1} n^2x^n = \\frac{x(1+x)}{(1-x)^3}$' : ''}. Avec $x = ${this.frac(1, m)}$ et le facteur $${c4}$ : $${this.frac(num, den)}$.`);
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
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g + 0, b / g]; };
const fr = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
const ft = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
const lin = (T) => {
let s = '';
for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
return s || '0';
};
const cpl = (l) => `(${l.join(' ; ')})`;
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
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="4" fill="${c}"/>`;
const poly = (pts, c, w = 2.4) => `<polyline points="${pts.map(([x, y]) => `${R2(x)},${R2(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const plan = (xmin, xmax, ymin, ymax, u, gx = 16, gy = 14) => {
const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
};
const RAISONS = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [-1, 2], [-1, 3], [3, 5]];
const suPointFixe = () => {
const [p, q] = pick(RAISONS), l = rnd(-6, 8, [0]), b = [l * (q - p), q], u0 = rnd(-9, 9, [l]);
return exo({
title: 'Point fixe d\'une suite arithmético-géométrique', skill: 'Trouver la constante à soustraire',
statement: r`Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = ${fr(p, q)}u_n ${b[0] < 0 ? '-' : '+'} ${fr(Math.abs(b[0]), q)}$.

**Pour quel réel $\ell$ la suite $(u_n - \ell)$ est-elle géométrique ?**`,
answer: String(l), placeholder: 'Un entier', hint1: r`$\ell$ est la valeur que la relation de récurrence laisse inchangée.`, hint2: r`Résoudre $\ell = ${fr(p, q)}\ell ${b[0] < 0 ? '-' : '+'} ${fr(Math.abs(b[0]), q)}$.`,
solution: r`On cherche $\ell$ tel que $\ell = ${fr(p, q)}\ell ${b[0] < 0 ? '-' : '+'} ${fr(Math.abs(b[0]), q)}$ : $${fr(q - p, q)}\ell = ${fr(...b)}$, donc $\ell = ${l}$.

Par soustraction des deux relations, $u_{n+1} - ${par(l)} = ${fr(p, q)}(u_n - ${par(l)})$ : la suite $(u_n - ${par(l)})$ est géométrique de raison $${fr(p, q)}$.

Comme $\left|${fr(p, q)}\right| < 1$, on en déduit aussi que $u_n \to ${l}$.`
});
};
const suEscalier = () => {
let y, u, t; do { y = Array.from({ length: 7 }, () => rnd(0, 6)); u = rnd(0, 6); t = [u, y[u], y[y[u]], y[y[y[u]]]]; } while (new Set(t).size < 4 || y.some((v, i) => i && Math.abs(v - y[i - 1]) > 3));
const P = plan(0, 6, 0, 6, 34);
return exo({
title: 'Termes construits sur un graphique', skill: 'Itérer une fonction graphiquement',
statement: r`Voici la courbe d'une fonction $f$ (en bleu) et la droite d'équation $y = x$ (en pointillés).${svg(P.w, P.h, `Quadrillage d'unité 1. La courbe de f, en bleu, est la ligne brisée qui joint les points ${y.map((v, i) => `(${i} ; ${v})`).join(', ')}. La droite d'équation y = x est en pointillés.`, P.body + L(P.X(0), P.Y(0), P.X(6), P.Y(6), { c: GREEN, d: '6 4', w: 1.8 }) + poly(y.map((v, i) => [P.X(i), P.Y(v)]), BLUE) + y.map((v, i) => dot(P.X(i), P.Y(v), BLUE)).join(''))}La suite $(u_n)$ est définie par $u_0 = ${u}$ et $u_{n+1} = f(u_n)$.

**Que vaut $u_3$ ?**`,
answer: String(t[3]), placeholder: 'Un entier', hint1: r`Lire d'abord $u_1 = f(${u})$ : c'est une ordonnée.`, hint2: r`La droite $y = x$ sert à reporter $u_1$ sur l'axe des abscisses. On recommence alors avec $f(u_1)$.`,
solution: r`$u_1 = f(${u}) = ${t[1]}$, puis $u_2 = f(${t[1]}) = ${t[2]}$, et $u_3 = f(${t[2]}) = ${t[3]}$.

À chaque étape, on lit une ordonnée, puis on la reporte en abscisse avec la droite d'équation $y = x$.`
});
};
const suLimitePossible = () => {
const l = rnd(2, 9), a = rnd(1, 2 * l - 1), b = l * l - a * l;
if (!b || b < 0) return suLimitePossible();
const u0 = rnd(0, 12, [l]);
return exo({
title: 'Seule limite possible d\'une suite récurrente', skill: 'Passer à la limite dans une relation de récurrence',
statement: r`Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = \sqrt{${lin([[a, 'u_n'], [b, '']])}}$. On admet que $(u_n)$ **converge**.

**Quelle est sa limite ?**`,
answer: String(l), placeholder: 'Un entier', hint1: r`La fonction $x \mapsto \sqrt{${lin([[a, 'x'], [b, '']])}}$ est continue : on peut passer à la limite.`, hint2: r`La limite $\ell$ est positive et vérifie $\ell^2 = ${lin([[a, r`\ell`], [b, '']])}$.`,
solution: r`Tous les termes sont positifs, donc $\ell \ge 0$. La fonction est continue : en passant à la limite, $\ell = \sqrt{${lin([[a, r`\ell`], [b, '']])}}$.

Donc $\ell^2 - ${lin([[a, r`\ell`]])} - ${b} = 0$, soit $(\ell - ${l})(\ell + ${l - a}) = 0$. La seule solution positive est $\ell = ${l}$.

Ce calcul ne démontre pas la convergence : il donne la limite **si** elle existe.`
});
};
const suTerme = () => {
const [p, q] = pick(RAISONS), l = rnd(-5, 8, [0]), C = rnd(-9, 9, [0]), n = rnd(2, 3), u0 = l + C, v = [l * q ** n + C * p ** n, q ** n], b = l * (q - p);
return exo({
title: 'Terme général d\'une suite arithmético-géométrique', skill: 'Écrire le terme général',
statement: r`Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = ${fr(p, q)}u_n${b ? ` ${b < 0 ? '-' : '+'} ${fr(Math.abs(b), q)}` : ''}$.

On peut écrire $u_n = A \times \left(${fr(p, q)}\right)^n + B$. **Donner le couple $(A ; B)$.**`,
answer: rep([C, l]), placeholder: '(A ; B)', hint1: r`Chercher d'abord le réel $\ell$ tel que $\ell = ${fr(p, q)}\ell${b ? ` ${b < 0 ? '-' : '+'} ${fr(Math.abs(b), q)}` : ''}$.`, hint2: r`La suite $(u_n - \ell)$ est géométrique : $u_n - \ell = (u_0 - \ell)\left(${fr(p, q)}\right)^n$.`,
solution: r`L'équation $\ell = ${fr(p, q)}\ell${b ? ` ${b < 0 ? '-' : '+'} ${fr(Math.abs(b), q)}` : ''}$ donne $\ell = ${l}$.

La suite $(u_n - \ell)$ est géométrique de raison $${fr(p, q)}$ et de premier terme $u_0 - \ell = ${u0} - ${par(l)} = ${C}$.

Donc $u_n = ${C} \times \left(${fr(p, q)}\right)^n${l ? ` ${pm(l)}` : ''}$ : $(A ; B) = ${cpl([C, l])}$. Contrôle : la formule donne $u_{${n}} = ${fr(...v)}$, comme la récurrence.`
});
};
const suModele = () => {
const d = pick([10, 20, 25, 40, 50]), l = 100 * rnd(3, 30), k = l * d / 100, u0 = 100 * rnd(1, 40), [ctx, add] = pick([[`Une médiathèque compte $${nb(u0)}$ abonnés en 2026. Chaque année, $${d}\\,\\%$ des abonnés ne se réinscrivent pas, et`, 'nouveaux abonnés s\'inscrivent'], [`Un étang contient $${nb(u0)}$ poissons. Chaque année, leur nombre diminue de $${d}\\,\\%$, puis`, 'poissons sont ajoutés'], [`Une association a $${nb(u0)}$ adhérents. Chaque année, elle en perd $${d}\\,\\%$ et`, 'personnes la rejoignent']]);
if (u0 === l) return suModele();
return exo({
title: 'Évolution à long terme d\'une population', skill: 'Modéliser par une suite arithmético-géométrique',
statement: r`${ctx} $${nb(k)}$ ${add}.

**Vers quelle valeur cet effectif tend-il à long terme ?**`,
answer: String(l), placeholder: 'Un entier', hint1: r`Noter $u_n$ l'effectif après $n$ années et écrire $u_{n+1}$ en fonction de $u_n$.`, hint2: r`Perdre $${d}\,\%$, c'est multiplier par $${nb(1 - d / 100)}$. Chercher ensuite la valeur stable.`,
solution: r`$u_{n+1} = ${nb(1 - d / 100)}u_n + ${nb(k)}$.

La valeur stable vérifie $\ell = ${nb(1 - d / 100)}\ell + ${nb(k)}$, donc $${nb(d / 100)}\ell = ${nb(k)}$ et $\ell = ${nb(l)}$.

$(u_n - ${nb(l)})$ est géométrique de raison $${nb(1 - d / 100)}$, comprise entre $-1$ et $1$ : elle tend vers $0$, donc $u_n \to ${nb(l)}$. L'effectif de départ ne change pas cette limite.`
});
};
const suPeriode = () => {
const [p, q] = pick([[3, 1], [2, 1], [4, 1], [5, 1], [3, 2], [5, 2], [-1, 1], [-2, 1], [2, 3], [1, 3], [5, 3]]), f = ([a, b]) => { const n = [a - b, a]; return red(...n); }, u = [[p, q]]; for (let i = 0; i < 3; i++) u.push(f(u[i]));
const N = rnd(60, 900) * 3 + rnd(1, 2), k = N % 3;
return exo({
title: 'Terme de rang élevé d\'une suite périodique', skill: 'Conjecturer puis exploiter une période',
statement: r`Soit $(u_n)$ définie par $u_0 = ${fr(p, q)}$ et $u_{n+1} = 1 - \frac{1}{u_n}$.

**Que vaut $u_{${N}}$ ?**

*Entier ou fraction irréductible.*`,
answer: ft(...u[k]), placeholder: 'Un nombre', hint1: 'Calculer les quatre premiers termes.', hint2: r`Si $u_3 = u_0$, la suite se répète de trois en trois : seul compte le reste de $${N}$ dans la division par $3$.`,
solution: r`$u_1 = ${fr(...u[1])}$, $u_2 = ${fr(...u[2])}$ et $u_3 = ${fr(...u[3])} = u_0$.

Chaque terme ne dépend que du précédent, donc $u_{n+3} = u_n$ pour tout $n$ (récurrence immédiate).

$${N} = 3 \times ${(N - k) / 3} + ${k}$, donc $u_{${N}} = u_{${k}} = ${fr(...u[k])}$. Cette suite est bornée et diverge.`
});
};
const suSeuil = () => {
const [p, q] = pick([[1, 2], [1, 3], [1, 4], [2, 3], [1, 5]]), l = rnd(-5, 8), C = rnd(-9, 9, [0]), k = rnd(1, 3), eps = 10 ** -k; let n = 0; while (Math.abs(C) * (p / q) ** n >= eps) n++;
if (n < 2) return suSeuil();
const b = l * (q - p);
return exo({
title: 'Rang à partir duquel l\'écart est petit', skill: 'Contrôler la vitesse de convergence',
statement: r`Soit $(u_n)$ définie par $u_0 = ${l + C}$ et $u_{n+1} = ${fr(p, q)}u_n${b ? ` ${b < 0 ? '-' : '+'} ${fr(Math.abs(b), q)}` : ''}$. Elle converge vers un réel $\ell$.

**Quel est le plus petit entier $n$ tel que $|u_n - \ell| < ${k > 1 ? `10^{-${k}}` : nb(0.1)}$ ?**`,
answer: String(n), placeholder: 'Un entier', hint1: r`Exprimer $u_n - \ell$ en fonction de $n$.`, hint2: r`$|u_n - \ell| = |u_0 - \ell| \times \left(${fr(p, q)}\right)^n$. Calculer les puissances successives, ou utiliser le logarithme.`,
solution: r`$\ell = ${fr(p, q)}\ell${b ? ` ${b < 0 ? '-' : '+'} ${fr(Math.abs(b), q)}` : ''}$ donne $\ell = ${l}$, et $u_0 - \ell = ${C}$.

Donc $|u_n - \ell| = ${Math.abs(C) === 1 ? '' : r`${Math.abs(C)} \times `}\left(${fr(p, q)}\right)^n$. Cette suite est décroissante.

Pour $n = ${n - 1}$, l'écart vaut environ $${nb(+(Math.abs(C) * (p / q) ** (n - 1)).toPrecision(3))}$ ; pour $n = ${n}$, environ $${nb(+(Math.abs(C) * (p / q) ** n).toPrecision(3))}$. Le premier rang qui convient est $${n}$.`
});
};
const suCritique = () => {
const l = rnd(3, 9), a = rnd(1, l - 1), b = l * l - a * l, up = Math.random() < 0.5, u0 = up ? rnd(l + 1, l + 9) : rnd(0, l - 1), bad = up ? rnd(1, 3) : pick([1, 3]), f = r`\sqrt{${lin([[a, 'x'], [b, '']])}}`, J = up ? r`[${l} ; +\infty[` : `[0 ; ${l}]`, mono = up ? 'décroissante' : 'croissante';
return critique({
titre: 'suite définie par récurrence', enonce: r`Étudier la suite définie par $u_0 = ${u0}$ et $u_{n+1} = f(u_n)$, où $f(x) = ${f}$.`,
etapes: [bad === 1 ? r`Sur $[0 ; +\infty[$, l'équation $f(x) = x$ a une seule solution, $${l}$. Donc $(u_n)$ converge vers $${l}$.` : r`Sur $[0 ; +\infty[$, l'équation $f(x) = x$ a une seule solution, $${l}$ : c'est la seule limite possible.`,
r`$f$ est croissante et $f(${l}) = ${l}$, donc l'intervalle $${J}$ est stable par $f$. Il contient $u_0$, donc tous les $u_n$.`,
bad === 2 ? r`$f$ est croissante, donc la suite $(u_n)$ est croissante.` : r`$u_1 ${up ? '<' : '>'} u_0$ et $f$ est croissante, donc par récurrence $(u_n)$ est ${mono}.`,
bad === 3 ? r`$(u_n)$ est ${mono}, donc elle converge.` : bad === 2 ? r`$(u_n)$ est croissante et on connaît sa seule limite possible : on conclut.` : r`$(u_n)$ est ${mono} et ${up ? 'minorée' : 'majorée'} par $${l}$, donc elle converge, et sa limite est $${l}$.`],
fausse: [1, 3, 4][bad - 1],
pourquoi: [r`Résoudre $f(x) = x$ donne les limites **possibles**. Cela ne démontre pas la convergence : la suite définie par $v_{n+1} = -v_n$ et $v_0 = 1$ diverge, et pourtant $0$ est la seule solution de $-x = x$.`,
r`Le sens de variation de $f$ donne seulement que $(u_n)$ est monotone. Le sens dépend du signe de $u_1 - u_0$ : ici $u_1 < u_0$, donc la suite est décroissante.`,
r`Une suite ${mono} converge si elle est ${up ? 'minorée' : 'majorée'}. Cette hypothèse, obtenue à l'étape 2, doit être citée : sans elle, la suite pourrait tendre vers $${up ? '-' : '+'}\infty$.`][bad - 1],
correction: r`L'intervalle $${J}$ est stable par $f$ et contient $u_0$. $f$ est croissante et $u_1 ${up ? '<' : '>'} u_0$, donc $(u_n)$ est ${mono}. Elle est ${up ? 'minorée' : 'majorée'} par $${l}$, donc elle converge. $f$ est continue : la limite vérifie $f(\ell) = \ell$, donc $\ell = ${l}$.`,
indice: 'Pour chaque conclusion, chercher le théorème utilisé et vérifier que toutes ses hypothèses sont là.', indice2: r`Une suite monotone converge si elle est bornée du bon côté. Le sens de variation se lit sur le signe de $u_1 - u_0$.`
});
};
const serieAlea = () => pick([
() => { const p = rnd(1, 5), q = rnd(2, 4); return p % q === 0 && p / q === 1 ? serieAlea() : [r`\frac{1}{n^{${fr(p, q)}}}`, p > q, r`Série de Riemann d'exposant $${fr(p, q)}$, ${p > q ? 'strictement supérieur' : 'inférieur ou égal'} à $1$.`]; },
() => { const p = rnd(1, 7), q = rnd(2, 6, [p]); return pgcd(p, q) > 1 ? serieAlea() : [r`\left(${fr(p, q)}\right)^n`, p < q, r`Série géométrique de raison $${fr(p, q)}$, ${p < q ? 'comprise entre $-1$ et $1$' : 'supérieure à $1$ : le terme général ne tend pas vers $0$'}.`]; },
() => { const p = rnd(1, 3); return [r`\frac{(-1)^n}{${p === 1 ? 'n' : p === 2 ? r`\sqrt{n}` : 'n^2'}}`, true, r`Critère des séries alternées : la valeur absolue du terme général décroît vers $0$.`]; },
() => { const k = rnd(2, 6); return [r`\frac{(-1)^nn}{n + ${k}}`, false, r`La valeur absolue du terme général tend vers $1$, et non vers $0$.`]; },
() => { const k = rnd(2, 9); return [r`\frac{${k}^n}{n!}`, true, r`Règle de d'Alembert : le quotient de deux termes successifs vaut $\frac{${k}}{n + 1}$, qui tend vers $0$.`]; },
() => { const k = rnd(2, 5), a = rnd(1, 5); return [r`\frac{n^${k}}{${a + 1}^n}`, true, r`Règle de d'Alembert : le quotient de deux termes successifs tend vers $\frac{1}{${a + 1}} < 1$.`]; },
() => { const a = rnd(1, 2); return [r`\ln\left(1 + \frac{1}{${a === 1 ? 'n' : 'n^2'}}\right)`, a === 2, r`Terme positif équivalent à $\frac{1}{${a === 1 ? 'n' : 'n^2'}}$ : même nature que cette série de Riemann.`]; },
() => { const a = rnd(1, 4), b = rnd(1, 9), k = rnd(2, 3); return [r`\frac{n + ${a}}{n^${k} + ${b}}`, k === 3, r`Terme positif équivalent à $\frac{1}{${k === 2 ? 'n' : 'n^2'}}$.`]; }
])();
const suNature = () => {
for (;;) {
const L = Array.from({ length: 4 }, serieAlea), c = L.filter((s) => s[1]).length;
if (new Set(L.map((s) => s[0])).size < 4 || !c || c === 4) continue;
return G._multiQuestion({
titre: 'Reconnaître les séries convergentes', competence: 'Choisir un critère de convergence', sujet: r`Chaque proposition affirme la convergence d'une série (les sommes commencent à $n = 1$).`,
propositions: L.map(([t, v, p]) => ({ t: r`La série $\sum ${t}$ converge.`, v, p })), indice: r`Regarder d'abord si le terme général tend vers $0$.`, indice2: r`Ensuite : comparaison à une série de Riemann ou géométrique pour les termes positifs, règle de d'Alembert avec des puissances ou des factorielles, critère des séries alternées.`
});
}
};
const suHomographie = () => {
const s = rnd(1, 4), t = -rnd(1, 4), a = rnd(1, 6, [s]), d = a - s - t, b = -s * t, k = red(a - s, a - t), u0 = rnd(5, 9);
if (d <= 0 || a * d - b === 0 || Math.abs(k[0]) === k[1]) return suHomographie();
return exo({
title: 'Récurrence homographique', skill: 'Se ramener à une suite géométrique',
statement: r`Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = \frac{${lin([[a, 'u_n'], [b, '']])}}{u_n + ${d}}$. On admet qu'elle est bien définie et que ses termes sont strictement positifs. On pose $v_n = \frac{u_n - ${s}}{u_n + ${-t}}$.

La suite $(v_n)$ est géométrique. **Quelle est sa raison ?**

*Entier ou fraction irréductible.*`,
answer: ft(...k), placeholder: 'Un nombre', hint1: r`Calculer $u_{n+1} - ${s}$ et $u_{n+1} + ${-t}$, en réduisant au même dénominateur.`, hint2: r`On peut factoriser le premier numérateur par $u_n - ${s}$ et le second par $u_n + ${-t}$. Le dénominateur commun se simplifie dans le quotient.`,
solution: r`$u_{n+1} - ${s} = \frac{${lin([[a, 'u_n'], [b, '']])} - ${s === 1 ? '' : s}(u_n + ${d})}{u_n + ${d}} = \frac{${a - s === 1 ? '' : a - s === -1 ? '-' : a - s}(u_n - ${s})}{u_n + ${d}}$.

$u_{n+1} + ${-t} = \frac{${lin([[a, 'u_n'], [b, '']])} + ${-t === 1 ? '' : -t}(u_n + ${d})}{u_n + ${d}} = \frac{${a - t === 1 ? '' : a - t}(u_n + ${-t})}{u_n + ${d}}$.

Par quotient, $v_{n+1} = ${fr(...k)}v_n$ : la raison est $${fr(...k)}$. Comme elle est comprise entre $-1$ et $1$, $v_n \to 0$ et $u_n \to ${s}$.`
});
};
const suRetrouver = () => {
const a = pick([-3, -2, 2, 3, 4, 5]), b = rnd(-9, 9, [0]), u0 = rnd(-4, 5), u1 = a * u0 + b, u2 = a * u1 + b;
if (u1 === u0) return suRetrouver();
return exo({
title: 'Récurrence retrouvée avec trois termes', skill: 'Résoudre un problème inverse',
statement: r`Une suite vérifie $u_{n+1} = au_n + b$ pour tout $n$, avec $a$ et $b$ réels. On connaît $u_0 = ${u0}$, $u_1 = ${u1}$ et $u_2 = ${u2}$.

**Donner le couple $(a ; b)$.**`,
answer: rep([a, b]), placeholder: '(a ; b)', hint1: r`Écrire la relation pour $n = 0$ et pour $n = 1$, puis soustraire.`, hint2: r`$u_2 - u_1 = a(u_1 - u_0)$ : les différences successives forment une suite géométrique.`,
solution: r`$u_1 = au_0 + b$ et $u_2 = au_1 + b$. Par différence, $u_2 - u_1 = a(u_1 - u_0)$ : $${u2 - u1} = ${lin([[u1 - u0, 'a']])}$, donc $a = ${a}$.

Puis $b = u_1 - au_0 = ${u1} - ${par(a)} \times ${par(u0)} = ${b}$.

Contrôle : $${a} \times ${par(u1)} ${pm(b)} = ${u2}$.`
});
};
const suManque = () => manque([
{ s: r`$(u_n)$ est une suite croissante de réels.`, c: r`$(u_n)$ converge.`, h: [r`$(u_n)$ est majorée.`, r`$(u_n)$ est minorée.`, r`$u_{n+1} - u_n \to 0$.`, r`$(u_n)$ est positive.`],
f: [
r`Une suite croissante est toujours minorée, par son premier terme : cela n'apporte rien.`,
r`$u_n = \sqrt{n}$ est croissante, avec $u_{n+1} - u_n \to 0$, et elle tend vers $+\infty$.`,
r`$u_n = n$ est croissante et positive, et elle tend vers $+\infty$. Qu'est-ce qui l'en empêcherait ?`
],
p: r`C'est le théorème de la limite monotone. $u_n = \sqrt{n}$ est croissante, positive, minorée, avec $u_{n+1} - u_n \to 0$, et elle tend vers $+\infty$.` },
{ s: r`$u_{n+1} = f(u_n)$ pour tout $n$, et $(u_n)$ converge vers $\ell$, où $f$ est définie sur $\mathbb{R}$.`, c: r`$f(\ell) = \ell$.`, h: [r`$f$ est continue en $\ell$.`, r`$f$ est croissante.`, r`$f$ est bornée.`, r`$(u_n)$ est monotone.`],
f: [
r`Une fonction croissante peut avoir un saut en $\ell$ : dans ce cas, $f(u_n)$ ne tend pas forcément vers $f(\ell)$.`,
r`Une fonction bornée peut avoir un saut en $\ell$ : dans ce cas, $f(u_n)$ ne tend pas forcément vers $f(\ell)$.`,
r`La monotonie de $(u_n)$ aide à prouver sa convergence, qui est déjà donnée. Quelle étape du passage à la limite dans $u_{n+1} = f(u_n)$ reste à justifier ?`
],
p: r`On passe à la limite dans $u_{n+1} = f(u_n)$ : cela demande $f(u_n) \to f(\ell)$. Prendre $u_0 = 1$ et $f$ égale à $-1$ pour $x \le 0$, à $\frac{x}{2}$ sur $]0 ; 1]$ et à $\frac{1}{2}$ pour $x > 1$ : $f$ est croissante et bornée, la suite est monotone et tend vers $0$, mais $f(0) = -1$.` },
{ s: r`$u_n \sim v_n$ et la série $\sum v_n$ converge.`, c: r`La série $\sum u_n$ converge.`, h: [r`$v_n$ est positif à partir d'un certain rang.`, r`$v_n$ tend vers $0$.`, r`$(u_n)$ est bornée.`, r`$u_n - v_n$ tend vers $0$.`],
f: [
r`C'est déjà vrai, puisque $\sum v_n$ converge : cela n'apporte rien.`,
r`Une suite équivalente à une suite qui tend vers $0$ est déjà bornée : cela n'apporte rien.`,
r`Avec $v_n = \frac{(-1)^n}{\sqrt{n}}$ et $u_n = v_n + \frac{1}{n}$, la différence tend vers $0$, mais $\sum u_n$ diverge.`
],
p: r`Sans signe constant, c'est faux : $v_n = \frac{(-1)^n}{\sqrt{n}}$ et $u_n = v_n + \frac{1}{n}$ sont équivalents, $\sum v_n$ converge et $\sum u_n$ diverge.` },
{ s: r`$(u_n)$ est géométrique de raison $q$, avec $u_0 \neq 0$.`, c: r`$\sum u_n$ converge.`, h: [r`$|q| < 1$`, r`$q < 1$`, r`$|q| \le 1$`, r`$q > 0$`],
f: [
r`Cette condition laisse passer $q = -2$, pour lequel la suite n'est même pas bornée.`,
r`Cette condition laisse passer $q = 1$ et $q = -1$, pour lesquels le terme général ne tend pas vers $0$.`,
r`Cette condition laisse passer $q = 2$, pour lequel le terme général ne tend pas vers $0$.`
],
p: r`$q < 1$ laisse passer $q = -2$, pour lequel $(u_n)$ n'est même pas bornée. $|q| \le 1$ laisse passer $q = 1$ et $q = -1$, pour lesquels le terme général ne tend pas vers $0$.` },
{ s: r`$(u_n)$ est positive et tend vers $0$.`, c: r`La série $\sum (-1)^nu_n$ converge.`, h: [r`$(u_n)$ est décroissante.`, r`$(u_n)$ est majorée.`, r`$u_n \le 1$ pour tout $n$.`, r`$u_n \neq 0$ pour tout $n$.`],
f: [
r`Une suite positive qui tend vers $0$ est déjà majorée : cela n'apporte rien.`,
r`Avec $u_n = \frac{1}{n}$ pour $n$ pair et $\frac{1}{n^2}$ pour $n$ impair, tous les termes sont inférieurs ou égaux à $1$, et la série alternée diverge.`,
r`Avec $u_n = \frac{1}{n}$ pour $n$ pair et $\frac{1}{n^2}$ pour $n$ impair, aucun terme n'est nul, et la série alternée diverge.`
],
p: r`C'est le critère des séries alternées. Avec $u_n = \frac{1}{n}$ pour $n$ pair et $u_n = \frac{1}{n^2}$ pour $n$ impair, la suite est positive, majorée, tend vers $0$, et la série diverge.` }
], 'Chercher une suite qui vérifie tout ce qui est donné, mais pas la conclusion.', r`Penser à $\sqrt{n}$, à $\frac{(-1)^n}{\sqrt{n}}$, et aux raisons négatives.`);
const suRefuter = () => refuter([
{ a: 'Si le terme général d\'une série tend vers 0, la série converge.', o: [r`$u_n = \frac{1}{n}$`, r`$u_n = \frac{1}{n^2}$`, r`$u_n = \frac{n}{n + 1}$`, r`$u_n = \frac{(-1)^n}{n}$`],
f: [
r`$\sum \frac{1}{n^2}$ converge (série de Riemann) : cet exemple vérifie l'affirmation.`,
r`La série diverge, mais $\frac{n}{n + 1}$ tend vers $1$, pas vers $0$ : l'hypothèse n'est pas vérifiée.`,
r`Cette série converge, par le critère des séries alternées : cet exemple vérifie l'affirmation.`
],
p: r`$\frac{1}{n} \to 0$ et la série harmonique diverge. Pour $\frac{n}{n + 1}$, la série diverge aussi, mais le terme général tend vers $1$ : l'hypothèse n'est pas vérifiée.` },
{ a: 'Si f est croissante, la suite définie par u_{n+1} = f(u_n) est croissante.'.replace('u_{n+1} = f(u_n)', '$u_{n+1} = f(u_n)$'), o: [r`$f(x) = \frac{x}{2}$ et $u_0 = 1$`, r`$f(x) = x + 1$ et $u_0 = 1$`, r`$f(x) = 2x$ et $u_0 = 1$`, r`$f(x) = -x$ et $u_0 = 1$`],
f: [
r`$f$ est croissante, et la suite $1, 2, 3, \ldots$ aussi : cet exemple vérifie l'affirmation.`,
r`$f$ est croissante, et la suite $1, 2, 4, \ldots$ aussi : cet exemple vérifie l'affirmation.`,
r`La suite n'est pas croissante, mais $f(x) = -x$ ne l'est pas non plus : l'hypothèse n'est pas vérifiée.`
],
p: r`$f$ est croissante et $u_n = \frac{1}{2^n}$ est décroissante. La fonction $-x$ donne une suite non monotone, mais elle n'est pas croissante : elle ne contredit pas l'affirmation.` },
{ a: 'Une suite bornée converge.', o: [r`$u_n = (-1)^n$`, r`$u_n = n$`, r`$u_n = \frac{(-1)^n}{n}$`, r`$u_n = (-1)^nn$`],
f: [
r`Cette suite diverge, mais elle n'est pas bornée : l'hypothèse n'est pas vérifiée.`,
r`Cette suite change de signe, mais elle est bornée et tend vers $0$ : elle vérifie l'affirmation.`,
r`Cette suite n'a pas de limite, mais elle n'est pas bornée non plus : l'hypothèse n'est pas vérifiée.`
],
p: r`$(-1)^n$ reste entre $-1$ et $1$ et n'a pas de limite. $n$ et $(-1)^nn$ divergent, mais ne sont pas bornées.` },
{ a: 'Si la série de terme général u_n converge, la série de terme général u_n² converge.'.replace('u_n converge', '$u_n$ converge').replace('u_n²', '$u_n^2$'), o: [r`$u_n = \frac{(-1)^n}{\sqrt{n}}$`, r`$u_n = \frac{(-1)^n}{n}$`, r`$u_n = \frac{1}{n^2}$`, r`$u_n = \frac{1}{\sqrt{n}}$`],
f: [
r`Ici $u_n^2 = \frac{1}{n^2}$, et les deux séries convergent : cet exemple vérifie l'affirmation.`,
r`Ici $u_n^2 = \frac{1}{n^4}$, et les deux séries convergent : cet exemple vérifie l'affirmation.`,
r`$\sum \frac{1}{\sqrt{n}}$ diverge : l'hypothèse n'est pas vérifiée.`
],
p: r`La série converge par le critère des séries alternées, et $u_n^2 = \frac{1}{n}$ donne la série harmonique, qui diverge. L'affirmation est vraie pour des termes positifs.` },
{ a: 'Une suite qui tend vers +∞ est croissante.', o: [r`$u_n = n + 2(-1)^n$`, r`$u_n = n^2$`, r`$u_n = (-1)^nn$`, r`$u_n = -n$`],
f: [
r`$n^2$ tend vers $+\infty$ et la suite est croissante : cet exemple vérifie l'affirmation.`,
r`Cette suite n'est pas croissante, mais elle ne tend pas vers $+\infty$ : ses termes de rang impair tendent vers $-\infty$.`,
r`Cette suite tend vers $-\infty$ : l'hypothèse n'est pas vérifiée.`
],
p: r`$u_n \ge n - 2$, donc $u_n \to +\infty$. Mais $u_{n+1} - u_n = 1 - 4(-1)^n$ est négatif pour $n$ pair. $(-1)^nn$ n'est pas croissante, mais elle ne tend pas vers $+\infty$.` }
], 'L\'exemple doit vérifier l\'hypothèse, et contredire la conclusion.', 'Calculer les premiers termes de chaque suite.');
const suJuger = (n) => juger({
titre: 'Suites et séries : juger des affirmations', sujet: r`$(u_n)$ est une suite de réels.`, indice: r`Distinguer la suite $(u_n)$, sa limite et la série $\sum u_n$.`, indice2: r`Attention à l'ordre des quantificateurs, et aux signes : $(-1)^n$ réfute beaucoup d'affirmations.`
}, [
[r`Si $\sum u_n$ converge, alors $u_n \to 0$.`, r`$u_n = S_n - S_{n-1}$ est la différence de deux suites de même limite.`],
[r`Toute suite convergente est bornée.`, r`À partir d'un certain rang, elle reste dans $]\ell - 1 ; \ell + 1[$ ; il reste un nombre fini de termes.`],
[r`Si $\sum |u_n|$ converge, alors $\sum u_n$ converge.`, r`La convergence absolue entraîne la convergence.`],
[r`Si $u_n \to 1$, alors $u_n > 0$ à partir d'un certain rang.`, r`On applique la définition de la limite avec $\varepsilon = \frac{1}{2}$ : $u_n > \frac{1}{2}$ à partir d'un certain rang.`],
[r`Si $(u_{2n})$ et $(u_{2n+1})$ convergent vers la même limite, alors $(u_n)$ converge.`, r`Un rang convient pour les termes pairs, un autre pour les impairs : on prend le plus grand.`],
[r`Si $u_{n+1} = \frac{1}{2}u_n + 1$, alors $u_n \to 2$, quel que soit $u_0$.`, r`$u_n - 2 = \frac{1}{2^n}(u_0 - 2) \to 0$.`]
], [
[r`Si $u_n \to 0$, alors $\sum u_n$ converge.`, r`Faux avec $u_n = \frac{1}{n}$.`],
[r`Si $u_{n+1} - u_n \to 0$, alors $(u_n)$ converge.`, r`Faux avec $u_n = \sqrt{n}$ ou $u_n = \ln n$.`],
[r`Si $(|u_n|)$ converge, alors $(u_n)$ converge.`, r`Faux avec $u_n = (-1)^n$. C'est vrai si la limite de $|u_n|$ est $0$.`],
[r`Si $u_n < 1$ pour tout $n$ et si $u_n \to \ell$, alors $\ell < 1$.`, r`On a seulement $\ell \le 1$ : une inégalité stricte devient large à la limite. Exemple : $1 - \frac{1}{n}$.`],
[r`« Pour tout $n$, il existe $M$ tel que $|u_n| \le M$ » signifie que $(u_n)$ est bornée.`, r`Les quantificateurs sont échangés : cette phrase est toujours vraie. Il faut un même $M$ pour tous les $n$.`],
[r`Si $\frac{u_{n+1}}{u_n} \to 1$, avec $u_n > 0$, alors $\sum u_n$ diverge.`, r`La règle de d'Alembert ne conclut pas dans ce cas : $\sum \frac{1}{n^2}$ converge.`]
], n);
const suOrdre = () => pick([
() => preuve('théorème de la limite monotone', r`Soit $(u_n)$ une suite croissante et majorée. On veut démontrer qu'elle converge.`, [
r`L'ensemble des termes de la suite est non vide et majoré : il a une borne supérieure, notée $\ell$.`, r`Soit $\varepsilon > 0$. Comme $\ell$ est le **plus petit** majorant, $\ell - \varepsilon$ n'est pas un majorant : il existe $N$ tel que $u_N > \ell - \varepsilon$.`, r`Pour tout $n \ge N$, la croissance de la suite donne $u_n \ge u_N > \ell - \varepsilon$.`, r`De plus $u_n \le \ell$, car $\ell$ est un majorant. Donc, pour $n \ge N$ : $\ell - \varepsilon < u_n \le \ell$.`, r`On a trouvé, pour tout $\varepsilon > 0$, un rang à partir duquel $|u_n - \ell| < \varepsilon$ : la suite converge vers $\ell$.`
], 'Tout repose sur la propriété de la borne supérieure, vraie dans ℝ et fausse dans ℚ.'),
() => preuve('divergence de la série harmonique', r`On pose $H_n = 1 + \frac{1}{2} + \ldots + \frac{1}{n}$. On veut démontrer que $(H_n)$ diverge.`, [
r`On considère la différence $H_{2n} - H_n = \frac{1}{n + 1} + \frac{1}{n + 2} + \ldots + \frac{1}{2n}$.`, r`Cette somme a $n$ termes, et chacun est supérieur ou égal à $\frac{1}{2n}$.`, r`Donc $H_{2n} - H_n \ge n \times \frac{1}{2n} = \frac{1}{2}$ pour tout $n \ge 1$.`, r`Supposons maintenant que $(H_n)$ converge vers $\ell$. Alors $H_{2n} - H_n \to \ell - \ell = 0$.`, r`C'est incompatible avec la minoration par $\frac{1}{2}$ : la suite $(H_n)$ diverge.`
], 'On minore un paquet de termes par un nombre fixe. Une suite convergente ne le permet pas.'),
() => preuve('suite arithmético-géométrique', r`Soit $a \neq 1$, $b \in \mathbb{R}$ et $(u_n)$ telle que $u_{n+1} = au_n + b$. On veut démontrer que $u_n = \ell + a^n(u_0 - \ell)$, avec $\ell = \frac{b}{1 - a}$.`, [
r`Le réel $\ell = \frac{b}{1 - a}$ existe car $a \neq 1$, et il vérifie $\ell = a\ell + b$.`, r`On soustrait cette égalité de $u_{n+1} = au_n + b$ : on obtient $u_{n+1} - \ell = a(u_n - \ell)$.`, r`On pose $v_n = u_n - \ell$. La relation précédente s'écrit $v_{n+1} = av_n$.`, r`$(v_n)$ est donc géométrique de raison $a$ : $v_n = a^nv_0$ pour tout $n$.`, r`On revient à $u_n = \ell + v_n$, avec $v_0 = u_0 - \ell$ : $u_n = \ell + a^n(u_0 - \ell)$.`
], r`Le nombre $\ell$ est la valeur que la récurrence ne change pas. On mesure l'écart à cette valeur.`),
() => preuve('suite récurrente croissante et majorée', r`Soit $u_0 = 0$ et $u_{n+1} = \sqrt{u_n + 2}$. On veut démontrer que $(u_n)$ converge vers $2$.`, [
r`Soit $f(x) = \sqrt{x + 2}$. $f$ est croissante, $f(0) = \sqrt{2} \ge 0$ et $f(2) = 2$ : l'intervalle $[0 ; 2]$ est stable par $f$.`, r`Comme $u_0$ est dans cet intervalle stable, $0 \le u_n \le 2$ pour tout $n$, par récurrence.`, r`On étudie la monotonie : $u_0 \le u_1$, et $f$ est croissante, donc $u_n \le u_{n+1}$ pour tout $n$, par récurrence.`, r`La suite est croissante et majorée par $2$ : elle converge vers un réel $\ell \in [0 ; 2]$.`, r`$f$ est continue, donc $\ell = \sqrt{\ell + 2}$, soit $\ell^2 - \ell - 2 = 0$. La seule solution dans $[0 ; 2]$ est $\ell = 2$.`
], 'L\'équation $f(\\ell) = \\ell$ vient en dernier : elle identifie la limite, dont l\'existence est déjà démontrée.'),
() => preuve('critère des séries alternées', r`Soit $(a_n)$ une suite décroissante de limite $0$ et $S_n = \sum_{k=0}^{n} (-1)^ka_k$. On veut démontrer que $(S_n)$ converge.`, [
r`On compare deux termes de rang pair : $S_{2n+2} - S_{2n} = a_{2n+2} - a_{2n+1} \le 0$, donc $(S_{2n})$ décroît.`, r`De la même façon, on compare deux termes de rang impair : $S_{2n+3} - S_{2n+1} = a_{2n+2} - a_{2n+3} \ge 0$, donc $(S_{2n+1})$ croît.`, r`L'écart entre ces deux suites extraites est $S_{2n+1} - S_{2n} = -a_{2n+1}$, qui tend vers $0$.`, r`Une suite décroît, l'autre croît et leur différence tend vers $0$ : elles sont adjacentes, donc convergent vers une même limite $S$.`, r`Les termes pairs et les termes impairs tendent vers le même réel $S$ : la suite $(S_n)$ converge vers $S$.`
], 'La décroissance de $(a_n)$ sert à la monotonie des deux suites extraites, et la limite nulle à leur écart.')
])();
const cx = (a, b) => (b === 0 ? String(a) : `${a === 0 ? '' : a}${b < 0 ? (a === 0 ? '-' : ' - ') : a === 0 ? '' : ' + '}${Math.abs(b) === 1 ? '' : Math.abs(b)}i`);
const plus = (l) => l.map((x, i) => (i ? (x < 0 ? ` + (${nb(x)})` : ` + ${nb(x)}`) : nb(x))).join('');
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-09'(tier) {
return tire(tier, {
1: [suPointFixe, suEscalier, suLimitePossible, suModele],
2: [suTerme, suPeriode, suCritique, suNature, suRefuter],
3: [suSeuil, suCritique, suManque, suRefuter, () => suJuger(4), suOrdre],
4: [suHomographie, suRetrouver, () => suJuger(5), suOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-09"] = "4a2ea8";
