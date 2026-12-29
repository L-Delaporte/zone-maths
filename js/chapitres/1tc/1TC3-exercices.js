// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/1TC1.js, js/familles/1TC2.js, js/familles/1TC3.js, js/familles/1TC4.js, js/familles/1TC5.js, js/familles/1TC6.js : ne pas modifier.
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
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_1TC2_TAB: [
{ pop: 'salariés d\'une entreprise', u: 'salariés', one: 'un salarié', rows: ['Cadres', 'Non-cadres'], cols: ['Télétravail', 'Pas de télétravail'], r: ['cadres', 'non-cadres'], c: ['salariés en télétravail', 'salariés sans télétravail'] },
{ pop: 'clients d\'une agence de voyages', u: 'clients', one: 'un client', rows: ['Moins de 40 ans', '40 ans ou plus'], cols: ['Réservation en ligne', 'Réservation en agence'], r: ['clients de moins de 40 ans', 'clients de 40 ans ou plus'], c: ['clients ayant réservé en ligne', 'clients ayant réservé en agence'] },
{ pop: 'élèves de Première d\'un lycée', u: 'élèves', one: 'un élève', rows: ['Demi-pensionnaires', 'Externes'], cols: ['Transport scolaire', 'Autre moyen'], r: ['demi-pensionnaires', 'externes'], c: ['élèves venant en transport scolaire', 'élèves venant par un autre moyen'] },
{ pop: 'habitants d\'une commune interrogés lors d\'une enquête', u: 'habitants interrogés', one: 'un habitant', rows: ['Moins de 30 ans', '30 ans ou plus'], cols: ['Pratique un sport', 'Ne pratique pas de sport'], r: ['habitants de moins de 30 ans', 'habitants de 30 ans ou plus'], c: ['sportifs', 'non-sportifs'] },
{ pop: 'adhérents d\'une médiathèque', u: 'adhérents', one: 'un adhérent', rows: ['Moins de 18 ans', '18 ans ou plus'], cols: ['Emprunte des BD', 'N\'emprunte pas de BD'], r: ['adhérents de moins de 18 ans', 'adhérents de 18 ans ou plus'], c: ['emprunteurs de BD', 'adhérents qui n\'empruntent pas de BD'] }
],
_1TC2_mk() {
for (let k = 0; k < 500; k++) {
const N = this.randChoice([200, 250, 400, 500, 800, 1000]);
const n1 = N * this.randChoice([30, 40, 45, 55, 60, 70]) / 100;
const n2 = N - n1;
const f1 = this.randInt(2, 18) * 5; const f2 = this.randInt(2, 18) * 5;
const a = n1 * f1 / 100; const c = n2 * f2 / 100;
if (!Number.isInteger(n1) || !Number.isInteger(a) || !Number.isInteger(c) || f1 === f2) continue;
return { N, n1, n2, a, b: n1 - a, c, d: n2 - c, k1: a + c, k2: N - a - c, f1, f2 };
}
return { N: 200, n1: 80, n2: 120, a: 20, b: 60, c: 60, d: 60, k1: 80, k2: 120, f1: 25, f2: 50 };
},
_1TC2_tab(C, t) {
const I = (x) => `$${this._int(x)}$`;
return this._xtab(['', C.cols[0], C.cols[1], 'Total'], [
[C.rows[0], I(t.a), I(t.b), I(t.n1)],
[C.rows[1], I(t.c), I(t.d), I(t.n2)],
['Total', I(t.k1), I(t.k2), I(t.N)]
]);
},
_1TC3_ARB: [
{ pop: 'des clients d\'un magasin', A: 'possèdent une carte de fidélité', nA: 'n\'en possèdent pas', B: 'achètent un produit en promotion', one: 'un client', Ad: 'le client possède une carte de fidélité', Bd: 'le client achète un produit en promotion', qAB: 'qu\'un client possède une carte de fidélité et achète un produit en promotion', qBA: 'qu\'un client possédant une carte de fidélité achète un produit en promotion', qAsB: 'qu\'un client ayant acheté un produit en promotion possède une carte de fidélité' },
{ fem: true, pop: 'des pièces produites par une usine', A: 'proviennent de l\'atelier 1', nA: 'proviennent de l\'atelier 2', B: 'sont soumises à un contrôle renforcé', one: 'une pièce', Ad: 'la pièce provient de l\'atelier 1', Bd: 'la pièce est soumise à un contrôle renforcé', qAB: 'qu\'une pièce provienne de l\'atelier 1 et soit soumise à un contrôle renforcé', qBA: 'qu\'une pièce de l\'atelier 1 soit soumise à un contrôle renforcé', qAsB: 'qu\'une pièce soumise à un contrôle renforcé provienne de l\'atelier 1' },
{ pop: 'des abonnés d\'une plateforme de vidéo', A: 'ont un forfait premium', nA: 'ont un forfait standard', B: 'regardent au moins un documentaire par semaine', one: 'un abonné', Ad: 'l\'abonné a un forfait premium', Bd: 'l\'abonné regarde au moins un documentaire par semaine', qAB: 'qu\'un abonné ait un forfait premium et regarde au moins un documentaire par semaine', qBA: 'qu\'un abonné premium regarde au moins un documentaire par semaine', qAsB: 'qu\'un abonné qui regarde au moins un documentaire par semaine ait un forfait premium' },
{ pop: 'des visiteurs d\'un salon', A: 'viennent en train', nA: 'viennent par un autre moyen', B: 'assistent à une conférence', one: 'un visiteur', Ad: 'le visiteur vient en train', Bd: 'le visiteur assiste à une conférence', qAB: 'qu\'un visiteur vienne en train et assiste à une conférence', qBA: 'qu\'un visiteur venu en train assiste à une conférence', qAsB: 'qu\'un visiteur ayant assisté à une conférence soit venu en train' },
{ pop: 'des adhérents d\'une salle de sport', A: 'ont un abonnement à l\'année', nA: 'ont un abonnement au mois', B: 'suivent un cours collectif', one: 'un adhérent', Ad: 'l\'adhérent a un abonnement à l\'année', Bd: 'l\'adhérent suit un cours collectif', qAB: 'qu\'un adhérent ait un abonnement à l\'année et suive un cours collectif', qBA: 'qu\'un adhérent abonné à l\'année suive un cours collectif', qAsB: 'qu\'un adhérent qui suit un cours collectif ait un abonnement à l\'année' }
],
_1TC3_BER: [
{ s: 'À chaque tir, un archer atteint la cible avec une probabilité de $P$, indépendamment des autres tirs.', S: 'la flèche atteint la cible', tr: 'tirs', d: [0.6, 0.7, 0.8, 0.9] },
{ s: 'Une graine de tomate germe avec une probabilité de $P$ ; les graines germent indépendamment les unes des autres.', S: 'la graine germe', tr: 'graines semées', d: [0.7, 0.8, 0.9] },
{ s: 'Une machine produit une pièce défectueuse avec une probabilité de $P$ ; les pièces sont défectueuses ou non indépendamment les unes des autres.', S: 'la pièce est défectueuse', tr: 'pièces contrôlées', d: [0.1, 0.2, 0.3] },
{ s: 'On lance un dé équilibré à six faces ; les lancers sont indépendants.', S: 'on obtient $6$', tr: 'lancers', f: [1, 6] },
{ s: 'À chaque partie contre son ordinateur, une joueuse d\'échecs gagne avec une probabilité de $P$ ; les parties sont indépendantes.', S: 'la joueuse gagne', tr: 'parties', d: [0.3, 0.7] },
{ s: 'Une roue de loterie équilibrée comporte $K$ secteurs identiques dont un seul est gagnant ; les parties sont indépendantes.', S: 'le secteur gagnant sort', tr: 'parties', f: [1, 0] }
],
_XPROB: 'Saisir la valeur exacte : écriture décimale, ou fraction si le résultat ne tombe pas juste (par exemple 0,35 ou 7/30).',
_1TC3_v(n, d) {
const g = this.gcd(Math.abs(n), d); n /= g; d /= g;
const v = n / d;
if (Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-9) return { tex: this.dec(v, 4), txt: this.decText(v, 4), v, n, d };
return { tex: this.frac(n, d), txt: `${n}/${d}`, v, n, d };
},
_1TC3_ds(r, list) {
const out = []; const vals = [r.v];
const push = (tex) => {
const v = this.numValue(tex);
if (v === null || !(v > 0 && v < 1) || vals.some((w) => Math.abs(w - v) < 1e-9)) return;
vals.push(v); out.push(tex);
};
list.forEach(push);
[this._1TC3_v(r.d - r.n, r.d), this._1TC3_v(r.n, 2 * r.d), this._1TC3_v(r.n * r.n, r.d * r.d), this._1TC3_v(r.n, r.d + 1), this._1TC3_v(r.d - r.n, 2 * r.d), this._1TC3_v(r.n + 1, r.d + 2), this._1TC3_v(1, r.d + 1), this._1TC3_v(3 * r.n, 4 * r.d), this._1TC3_v(2 * r.n, 2 * r.d + 1)]
.forEach((x) => { if (out.length < 3) push(`$${x.tex}$`); });
return out.slice(0, 3);
},
_1TC3_p(C) {
if (C.d) {
const x = this.randChoice(C.d);
const n = Math.round(x * 10);
return { n, d: 10, tex: this.dec(x), s: C.s.replace('$P$', `$${this.dec(x)}$`) };
}
if (C.f[1] === 0) {
const K = this.randChoice([3, 4, 5]);
return { n: 1, d: K, tex: `\\frac{1}{${K}}`, s: C.s.replace('$K$', `$${K}$`) };
}
return { n: C.f[0], d: C.f[1], tex: `\\frac{${C.f[0]}}{${C.f[1]}}`, s: C.s };
},
gen_1TC3(tier) {
const T = '1TC3';
const D = (x) => this.dec(x, 4);
const P = (x) => this._pct(x, 2);
const arb = () => {
const C = this.randChoice(this._1TC3_ARB);
let a, b, c;
do { a = this.randInt(2, 8) * 10 + this.randChoice([0, 0, 5]); b = this.randInt(1, 18) * 5; c = this.randInt(1, 18) * 5; } while (new Set([a, 100 - a, b, 100 - b, c, 100 - c]).size < 6);
const st = `On s'intéresse aux ${C.pop.replace(/^des /, '')} : $${P(a)}$ d'entre ${C.fem ? 'elles' : 'eux'} ${C.A} et les autres ${C.nA}. Parmi ${C.fem ? 'celles' : 'ceux'} qui ${C.A}, $${P(b)}$ ${C.B} ; parmi ${C.fem ? 'celles' : 'ceux'} qui ${C.nA}, $${P(c)}$ ${C.B}. On choisit ${C.one} au hasard et l'on note $A$ l'événement « ${C.Ad} » et $B$ l'événement « ${C.Bd} ».`;
return { C, a, b, c, st };
};
const c2 = (x) => D(x / 100);
if (tier === 1) {
const fam = this.randInt(0, 3);
if (fam === 0) {
const { a, b, st } = arb();
const r = a * b;
return this._xa([this.decText(r / 10000, 4), this._XPROB], T, 1, 'Probabilité d\'une intersection',
'Calculer la probabilité d\'un chemin de l\'arbre',
`${st} Calculer $P(A \\cap B)$.`,
`$${D(r / 10000)}$`,
this._1TC3_ds(this._1TC3_v(r, 10000), [`$${c2(b)}$`, `$${D((a + b) / 100) === D(r / 10000) ? D(a * (100 - b) / 10000) : D((a + b) / 100)}$`, `$${D(a * (100 - b) / 10000)}$`, `$${D(this._r(b / a))}$`]),
'La probabilité d\'un chemin d\'un arbre pondéré est le produit des probabilités portées par ses branches : $P(A \\cap B) = P(A) \\times P_A(B)$.',
`Sur l'arbre, $P(A) = ${c2(a)}$ et $P_A(B) = ${c2(b)}$.`,
`$P(A \\cap B) = P(A) \\times P_A(B) = ${c2(a)} \\times ${c2(b)} = ${D(r / 10000)}$.`
);
}
if (fam === 1) {
const { a, b, c, st } = arb();
const k = this.randInt(0, 2);
const lab = ['P(\\overline{A})', 'P_A(\\overline{B})', 'P_{\\overline{A}}(\\overline{B})'][k];
const base = [a, b, c][k];
const r = 100 - base;
return this._xa([this.decText(r / 100), this._XPROB], T, 1, 'Branches complémentaires',
'Compléter un arbre pondéré',
`${st} Déterminer $${lab}$.`,
`$${c2(r)}$`,
this._1TC3_ds(this._1TC3_v(r, 100), [`$${c2(base)}$`, `$${c2(100 - [b, c, a][k])}$`, `$${D(this._r(base * r / 10000))}$`]),
'Les probabilités portées par les branches issues d\'un même nœud ont une somme égale à $1$.',
`La branche voisine, issue du même nœud, porte la probabilité $${c2(base)}$.`,
`$${lab} = 1 - ${c2(base)} = ${c2(r)}$.`
);
}
if (fam === 2) {
const C = this.randChoice(this._1TC3_BER);
const p = this._1TC3_p(C);
const fail = Math.random() < 0.4;
const n = fail ? p.d - p.n : p.n;
const r = this._1TC3_v(n * n, p.d * p.d);
const q = this._1TC3_v(p.d - p.n, p.d);
const pk = fail ? q.tex : p.tex;
return this._xa([r.txt, this._XPROB], T, 1, 'Deux épreuves indépendantes',
'Calculer la probabilité d\'une issue de deux épreuves indépendantes',
`${p.s} On répète $2$ fois l'expérience et l'on note $S$ l'événement « ${C.S} ». Quelle est la probabilité que $S$ ${fail ? 'ne soit réalisé à aucune des deux épreuves' : 'soit réalisé aux deux épreuves'} ?`,
`$${r.tex}$`,
this._1TC3_ds(r, [`$${this._1TC3_v(2 * n, p.d).tex}$`, `$${fail ? p.tex : q.tex}$`, `$${this._1TC3_v(n, p.d).tex}$`]),
'Pour des épreuves indépendantes, la probabilité d\'une suite de résultats est le produit des probabilités de chaque résultat.',
fail ? `À chaque épreuve, $S$ n'est pas réalisé avec la probabilité $1 - ${p.tex} = ${q.tex}$.` : `À chaque épreuve, $S$ est réalisé avec la probabilité $${p.tex}$ ; il faut multiplier deux facteurs.`,
`${fail ? `$P(\\overline{S}) = 1 - ${p.tex} = ${q.tex}$, d'où` : 'Par indépendance,'} la probabilité cherchée vaut $${pk} \\times ${pk} = ${r.tex}$.`
);
}
const C = this.randChoice(this._1TC3_ARB);
const k = this.randInt(0, 2);
const opts = ['$P(A \\cap B)$', '$P_A(B)$', '$P_B(A)$'];
const why = [
'on demande que les deux événements soient réalisés simultanément, sur l\'ensemble de la population : c\'est l\'intersection',
'on se restreint à la sous-population où $A$ est réalisé et l\'on cherche la probabilité de $B$ : c\'est la probabilité de $B$ sachant $A$',
'on se restreint à la sous-population où $B$ est réalisé et l\'on cherche la probabilité de $A$ : c\'est la probabilité de $A$ sachant $B$'
];
return this._xa('keep', T, 1, 'Choisir la bonne notation',
'Distinguer $P(A \\cap B)$, $P_A(B)$ et $P_B(A)$',
`On choisit ${C.one} au hasard parmi l'ensemble ${C.pop} et l'on note $A$ l'événement « ${C.Ad} » et $B$ l'événement « ${C.Bd} ». Quelle notation désigne la probabilité ${[C.qAB, C.qBA, C.qAsB][k]} ?`,
opts[k],
[...opts.filter((o, i) => i !== k), '$P(A) + P(B)$'],
'Repère si l\'énoncé impose une condition (« parmi », « sachant que », un sujet déjà restreint) ou demande que deux événements se produisent à la fois.',
`Demande-toi : la phrase restreint-elle la population de départ ?`,
`Ici, ${why[k]} : ${opts[k]}.`
);
}
if (tier === 2) {
const fam = this.randInt(0, 3);
if (fam === 0) {
let o; let r;
do { o = arb(); r = o.a * o.b + (100 - o.a) * o.c; } while ([o.a, 100 - o.a, o.b, o.c].some((x) => x * 100 === r));
const { a, b, c, st } = o;
return this._xa([this.decText(r / 10000, 4), this._XPROB], T, 2, 'Formule des probabilités totales',
'Calculer une probabilité totale à l\'aide d\'un arbre',
`${st} Calculer $P(B)$.`,
`$${D(r / 10000)}$`,
this._1TC3_ds(this._1TC3_v(r, 10000), [`$${D(a * b / 10000)}$`, `$${D((b + c) / 100)}$`, `$${D((b + c) / 200)}$`]),
'L\'événement $B$ est réalisé en passant par $A$ ou par $\\overline{A}$ : on additionne les probabilités des deux chemins qui mènent à $B$.',
`$P(A \\cap B) = ${c2(a)} \\times ${c2(b)}$ et $P(\\overline{A} \\cap B) = ${c2(100 - a)} \\times ${c2(c)}$.`,
`$P(B) = P(A \\cap B) + P(\\overline{A} \\cap B) = ${c2(a)} \\times ${c2(b)} + ${c2(100 - a)} \\times ${c2(c)} = ${D(a * b / 10000)} + ${D((100 - a) * c / 10000)} = ${D(r / 10000)}$.`
);
}
if (fam === 1) {
const C = this.randChoice(this._1TC2_TAB);
const t = this._1TC2_mk();
const k = this.randInt(0, 2);
const lab = ['P_A(B)', 'P_B(A)', 'P(A \\cap B)'][k];
const den = [t.n1, t.k1, t.N][k];
const r = this._1TC3_v(t.a, den);
const wrong = [t.k1, t.n1, t.n1][k];
return this._xa([r.txt, this._XPROB], T, 2, 'Probabilité conditionnelle et tableau',
'Calculer une probabilité conditionnelle à partir d\'un tableau croisé',
`Le tableau croisé ci-dessous répartit les ${C.pop}.${this._1TC2_tab(C, t)}On choisit ${C.one} au hasard. On note $A$ l'événement « faire partie des ${C.r[0]} » et $B$ l'événement « faire partie des ${C.c[0]} ». Calculer $${lab}$.`,
`$${r.tex}$`,
this._1TC3_ds(r, [`$${this._1TC3_v(t.a, wrong).tex}$`, `$${this._1TC3_v(t.a, k === 2 ? t.k1 : t.N).tex}$`, `$${this._1TC3_v([t.k1, t.n1, t.k1][k], t.N).tex}$`]),
'En situation d\'équiprobabilité, une probabilité conditionnelle se calcule comme une fréquence : effectif de l\'intersection divisé par l\'effectif de l\'événement qui sert de condition.',
k === 2 ? `L'intersection compte $${t.a}$ personnes sur un total de $${t.N}$.` : `L'événement qui sert de condition compte $${den}$ personnes.`,
`$${lab} = \\frac{${t.a}}{${den}}${r.tex === this.frac(t.a, den) && this.gcd(t.a, den) === 1 ? '' : ` = ${r.tex}`}$.`
);
}
if (fam === 2) {
const C = this.randChoice(this._1TC3_BER);
const p = this._1TC3_p(C);
const none = Math.random() < 0.5;
const n = none ? p.d - p.n : p.n;
const r = this._1TC3_v(n ** 3, p.d ** 3);
const q = this._1TC3_v(p.d - p.n, p.d);
const pk = none ? q.tex : p.tex;
return this._xa([r.txt, this._XPROB], T, 2, 'Trois épreuves indépendantes',
'Utiliser un arbre de trois épreuves de Bernoulli',
`${p.s} On répète $3$ fois l'expérience et l'on note $S$ l'événement « ${C.S} ». Quelle est la probabilité que $S$ ${none ? 'ne soit réalisé à aucune des trois épreuves' : 'soit réalisé aux trois épreuves'} ?`,
`$${r.tex}$`,
this._1TC3_ds(r, [`$${this._1TC3_v(3 * n, p.d).tex}$`, `$${this._1TC3_v(n * n, p.d * p.d).tex}$`, `$${this._1TC3_v(p.d ** 3 - n ** 3, p.d ** 3).tex}$`]),
'Un seul chemin de l\'arbre convient : sa probabilité est le produit des probabilités de ses trois branches.',
`Le chemin cherché est ${none ? '$\\overline{S}\\,\\overline{S}\\,\\overline{S}$' : '$SSS$'} ; chaque branche porte la probabilité $${pk}$.`,
`${none ? `$P(\\overline{S}) = 1 - ${p.tex} = ${q.tex}$. ` : ''}Par indépendance, la probabilité vaut $\\left(${pk}\\right)^3 = ${r.tex}$.`
);
}
const { C } = arb();
const a = this.randChoice([20, 25, 40, 60, 75, 80]);
let b; do { b = this.randInt(1, 19) * 5; } while (b === a || b === 100 - a || b === 50 || a * (100 - b) === 100 * b);
const inter = a * b;
return this._xa([this.decText(b / 100), this._XPROB], T, 2, 'Calcul de $P_A(B)$',
'Calculer une probabilité conditionnelle',
`On choisit ${C.one} au hasard parmi l'ensemble ${C.pop} et l'on note $A$ l'événement « ${C.Ad} » et $B$ l'événement « ${C.Bd} ». On sait que $P(A) = ${c2(a)}$ et $P(A \\cap B) = ${D(inter / 10000)}$. Calculer $P_A(B)$.`,
`$${c2(b)}$`,
this._1TC3_ds(this._1TC3_v(b, 100), [`$${D(inter / 10000)}$`, `$${D(this._r(a / 100 - inter / 10000))}$`, `$${c2(100 - b)}$`, `$${D(this._r(inter / 10000 + a / 100))}$`]),
'Par définition, $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$ lorsque $P(A) \\neq 0$.',
`Il faut diviser $${D(inter / 10000)}$ par $${c2(a)}$.`,
`$P_A(B) = \\frac{P(A \\cap B)}{P(A)} = \\frac{${D(inter / 10000)}}{${c2(a)}} = ${c2(b)}$.`
);
}
if (tier === 3) {
const fam = this.randInt(0, 3);
if (fam === 0) {
const { C } = arb();
const a = this.randChoice([20, 30, 40, 50, 60, 80]);
const b = this.randChoice([10, 20, 25, 30, 40, 50, 70]);
const ind = Math.random() < 0.5;
const prod = a * b;
const inter = ind ? prod : prod + this.randChoice([-1, 1]) * this.randChoice([100, 200, 300, 500]);
if (inter <= 0 || inter >= Math.min(a, b) * 100) return this.gen_1TC3(3);
const yes = `Oui, car $P(A) \\times P(B) = P(A \\cap B)$.`;
const no = `Non, car $P(A) \\times P(B) \\neq P(A \\cap B)$.`;
return this._xa('keep', T, 3, 'Événements indépendants ?',
'Justifier l\'indépendance de deux événements',
`On choisit ${C.one} au hasard parmi l'ensemble ${C.pop} et l'on note $A$ l'événement « ${C.Ad} » et $B$ l'événement « ${C.Bd} ». On sait que $P(A) = ${c2(a)}$, $P(B) = ${c2(b)}$ et $P(A \\cap B) = ${D(inter / 10000)}$. Les événements $A$ et $B$ sont-ils indépendants ?`,
ind ? yes : no,
[ind ? no : yes, 'Non, car $A$ et $B$ peuvent être réalisés en même temps.', `${ind ? 'Non' : 'Oui'}, car $P(A) + P(B) \\neq 1$.`],
'Deux événements $A$ et $B$ sont indépendants lorsque $P(A \\cap B) = P(A) \\times P(B)$.',
`Calcule le produit $${c2(a)} \\times ${c2(b)}$ et compare-le à $P(A \\cap B)$.`,
`$P(A) \\times P(B) = ${c2(a)} \\times ${c2(b)} = ${D(prod / 10000)}$ ${ind ? '$=$' : '$\\neq$'} $${D(inter / 10000)}$ : $A$ et $B$ ${ind ? 'sont' : 'ne sont pas'} indépendants.${ind ? ' Autrement dit, $P_A(B) = P(B)$ : savoir que $A$ est réalisé ne change pas la probabilité de $B$.' : ` On le voit aussi avec $P_A(B) = \\frac{${D(inter / 10000)}}{${c2(a)}} ${Math.abs(inter / a / 100 - this._r(inter / a / 100)) < 1e-9 ? '=' : '\\approx'} ${D(this._r(inter / a / 100))}$, différent de $P(B) = ${c2(b)}$.`}`
);
}
if (fam === 1) {
const C = this.randChoice(this._1TC3_BER);
const p = this._1TC3_p(C);
const k = this.randChoice([1, 2]);
const qn = p.d - p.n;
const num = 3 * p.n ** k * qn ** (3 - k);
const r = this._1TC3_v(num, p.d ** 3);
const one = this._1TC3_v(p.n ** k * qn ** (3 - k), p.d ** 3);
const q = this._1TC3_v(qn, p.d);
const chem = k === 1 ? '$S\\overline{S}\\,\\overline{S}$, $\\overline{S}S\\overline{S}$ et $\\overline{S}\\,\\overline{S}S$' : '$SS\\overline{S}$, $S\\overline{S}S$ et $\\overline{S}SS$';
const prodTex = k === 1 ? `${p.tex} \\times ${q.tex} \\times ${q.tex}` : `${p.tex} \\times ${p.tex} \\times ${q.tex}`;
return this._xa([r.txt, this._XPROB], T, 3, 'Exactement $k$ succès sur trois épreuves',
'Dénombrer les chemins d\'un arbre de trois épreuves',
`${p.s} On répète $3$ fois l'expérience et l'on note $S$ l'événement « ${C.S} ». Quelle est la probabilité que $S$ soit réalisé exactement ${k === 1 ? 'une fois' : 'deux fois'} ?`,
`$${r.tex}$`,
this._1TC3_ds(r, [`$${one.tex}$`, `$${this._1TC3_v(3 * p.n ** k, p.d ** k).tex === r.tex ? this._1TC3_v(num * 2, p.d ** 3).tex : this._1TC3_v(p.n ** k, p.d ** k).tex}$`, `$${this._1TC3_v(p.d ** 3 - num, p.d ** 3).tex}$`]),
'Repère dans l\'arbre tous les chemins qui comportent le nombre de succès voulu : ils ont tous la même probabilité, qu\'on multiplie par leur nombre.',
`Les chemins qui conviennent sont ${chem}.`,
`Il y a $3$ chemins favorables (${chem}), chacun de probabilité $${prodTex} = ${one.tex}$. La probabilité cherchée vaut $3 \\times ${one.tex} = ${r.tex}$.`
);
}
if (fam === 2) {
const { a, b, c, st } = arb();
const num = a * b; const den = a * b + (100 - a) * c;
const r = this._1TC3_v(num, den);
return this._xa([r.txt, this._XPROB], T, 3, 'Retourner un arbre',
'Calculer $P_B(A)$ à partir d\'un arbre pondéré',
`${st} Calculer $P_B(A)$.`,
`$${r.tex}$`,
this._1TC3_ds(r, [`$${c2(b)}$`, `$${D(num / 10000)}$`, `$${this._1TC3_v(den - num, den).tex}$`]),
'On calcule $P(B)$ par la formule des probabilités totales, puis on applique la définition $P_B(A) = \\frac{P(A \\cap B)}{P(B)}$.',
`$P(A \\cap B) = ${c2(a)} \\times ${c2(b)} = ${D(num / 10000)}$ ; calcule ensuite $P(B)$.`,
`$P(A \\cap B) = ${D(num / 10000)}$ et $P(B) = ${D(num / 10000)} + ${c2(100 - a)} \\times ${c2(c)} = ${D(den / 10000)}$. Donc $P_B(A) = \\frac{${D(num / 10000)}}{${D(den / 10000)}} = ${r.tex}$${r.tex.includes('frac') ? ` (environ $${this.dec(r.v, 3)}$)` : ''}.`
);
}
const C = this.randChoice(this._1TC3_BER);
const p = this._1TC3_p(C);
const n = this.randInt(2, 4);
const qn = p.d - p.n;
const r = this._1TC3_v(p.d ** n - qn ** n, p.d ** n);
const q = this._1TC3_v(qn, p.d);
return this._xa([r.txt, this._XPROB], T, 3, 'Au moins un succès',
'Utiliser l\'événement contraire',
`${p.s} On répète $${n}$ fois l'expérience et l'on note $S$ l'événement « ${C.S} ». Quelle est la probabilité que $S$ soit réalisé au moins une fois ?`,
`$${r.tex}$`,
this._1TC3_ds(r, [`$${this._1TC3_v(qn ** n, p.d ** n).tex}$`, `$${this._1TC3_v(p.n ** n, p.d ** n).tex}$`, `$${this._1TC3_v(n * p.n, p.d).tex === r.tex ? this._1TC3_v(1, 1).tex : this._1TC3_v(n * p.n, p.d).tex}$`]),
'L\'événement contraire de « au moins un succès » est « aucun succès », qui correspond à un seul chemin de l\'arbre.',
`La probabilité de n'obtenir aucun succès est $\\left(${q.tex}\\right)^${n}$.`,
`Aucun succès : $\\left(${q.tex}\\right)^${n} = ${this._1TC3_v(qn ** n, p.d ** n).tex}$. Donc la probabilité d'au moins un succès vaut $1 - ${this._1TC3_v(qn ** n, p.d ** n).tex} = ${r.tex}$.`
);
}
const fam = this.randInt(0, 3);
if (fam === 0) {
const pr = this.randChoice([1, 2, 4, 5, 10]);
const se = this.randChoice([90, 95, 98, 99]);
const sp = this.randChoice([90, 95, 96, 98, 99]);
const M = 100 * pr; const VP = pr * se; const FP = (100 - pr) * (100 - sp);
if (se === sp || pr === 100 - sp || VP === FP) return this.gen_1TC3(4);
const faux = Math.random() < 0.4;
const r = this._1TC3_v(faux ? FP : VP, VP + FP);
const I = (x) => this._int(x);
return this._xa([r.txt, this._XPROB], T, 4, 'Test de dépistage',
'Interpréter un test de dépistage (faux positifs)',
`Une maladie touche $${P(pr)}$ d'une population. Un test de dépistage est positif chez $${P(se)}$ des personnes malades et négatif chez $${P(sp)}$ des personnes non malades. On choisit au hasard une personne dont le test est positif. Quelle est la probabilité qu'elle ${faux ? 'ne soit pas malade (faux positif)' : 'soit malade'} ?`,
`$${r.tex}$`,
this._1TC3_ds(r, [`$${c2(faux ? 100 - sp : se)}$`, `$${this._1TC3_v(VP, 10000).tex}$`, `$${this._1TC3_v(faux ? VP : FP, VP + FP).tex}$`]),
'Raisonne sur une population fictive (par exemple $10\\,000$ personnes) : compte les malades positifs et les non-malades positifs, puis rapporte au nombre total de positifs.',
`Sur $10\\,000$ personnes, il y a $${I(M)}$ malades, dont $${I(VP)}$ ont un test positif.`,
`Sur $10\\,000$ personnes : $${I(M)}$ malades, dont $${D(se / 100)} \\times ${I(M)} = ${I(VP)}$ positifs ; $${I(10000 - M)}$ non-malades, dont $${D((100 - sp) / 100)} \\times ${I(10000 - M)} = ${I(FP)}$ positifs. Il y a donc $${I(VP + FP)}$ tests positifs, et la probabilité cherchée vaut $\\frac{${faux ? FP : VP}}{${VP + FP}}${this.gcd(faux ? FP : VP, VP + FP) > 1 || !r.tex.includes('frac') ? ` = ${r.tex}` : ''}$${r.tex.includes('frac') ? ` (environ $${this.dec(r.v, 3)}$)` : ''}. ${faux ? `Environ $${P(Math.round(100 * r.v))}$ des tests positifs sont donc de faux positifs${pr <= 5 ? ' : la maladie étant peu répandue, les non-malades sont très nombreux et leurs erreurs de test pèsent lourd' : ''}.` : 'Un test positif ne signifie pas qu\'on est certainement malade.'}`
);
}
if (fam === 1) {
const C = this.randChoice(this._1TC3_BER);
const p = this._1TC3_p(C);
const k = this.randChoice([2, 3]);
const nb = k === 2 ? 6 : 4;
const qn = p.d - p.n;
const one = this._1TC3_v(p.n ** k * qn ** (4 - k), p.d ** 4);
const r = this._1TC3_v(nb * p.n ** k * qn ** (4 - k), p.d ** 4);
const q = this._1TC3_v(qn, p.d);
return this._xa([r.txt, this._XPROB], T, 4, 'Exactement $k$ succès sur quatre épreuves',
'Dénombrer les chemins d\'un arbre de quatre épreuves',
`${p.s} On répète $4$ fois l'expérience et l'on note $S$ l'événement « ${C.S} ». Quelle est la probabilité que $S$ soit réalisé exactement ${k === 2 ? 'deux' : 'trois'} fois ?`,
`$${r.tex}$`,
this._1TC3_ds(r, [`$${one.tex}$`, `$${this._1TC3_v((k === 2 ? 4 : 6) * p.n ** k * qn ** (4 - k), p.d ** 4).tex}$`, `$${this._1TC3_v(p.n ** k, p.d ** k).tex}$`]),
'Compte les chemins de l\'arbre qui comportent exactement le nombre de succès voulu (en listant les positions possibles des succès), puis multiplie ce nombre par la probabilité commune de ces chemins.',
k === 2 ? 'Les deux succès peuvent occuper les positions 1-2, 1-3, 1-4, 2-3, 2-4 ou 3-4.' : 'L\'unique échec peut se produire à la 1re, 2e, 3e ou 4e épreuve.',
`Il y a $${nb}$ chemins favorables (${k === 2 ? 'positions des deux succès : 1-2, 1-3, 1-4, 2-3, 2-4, 3-4' : 'position de l\'échec : 1, 2, 3 ou 4'}), chacun de probabilité ${k === 2 ? `$\\left(${p.tex}\\right)^2 \\times \\left(${q.tex}\\right)^2$` : `$\\left(${p.tex}\\right)^3 \\times ${q.tex}$`} $= ${one.tex}$. Probabilité cherchée : $${nb} \\times ${one.tex} = ${r.tex}$.`
);
}
if (fam === 2) {
const { C } = arb();
const a = this.randChoice([20, 25, 40, 60, 75, 80]);
const b = this.randInt(1, 18) * 5;
let c; do { c = this.randInt(1, 18) * 5; } while (c === b || c === 50 || c === 100 - b || c === a || c === 100 - a || c * 100 === a * b);
const PB = a * b + (100 - a) * c;
return this._xa([this.decText(c / 100), this._XPROB], T, 4, 'Retrouver une probabilité conditionnelle',
'Utiliser la formule des probabilités totales pour retrouver une branche',
`On choisit ${C.one} au hasard parmi l'ensemble ${C.pop} et l'on note $A$ l'événement « ${C.Ad} » et $B$ l'événement « ${C.Bd} ». On sait que $P(A) = ${c2(a)}$, $P_A(B) = ${c2(b)}$ et $P(B) = ${D(PB / 10000)}$. Calculer $P_{\\overline{A}}(B)$.`,
`$${c2(c)}$`,
this._1TC3_ds(this._1TC3_v(c, 100), [`$${D(this._r((PB - a * b) / 10000))}$`, `$${D(this._r(PB / 10000 - b / 100)) === c2(c) ? c2(100 - c) : D(this._r(Math.abs(PB / 10000 - b / 100)))}$`, `$${c2(100 - c)}$`]),
'Écris la formule des probabilités totales, $P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)$, puis isole l\'inconnue.',
`$P(A \\cap B) = ${c2(a)} \\times ${c2(b)} = ${D(a * b / 10000)}$ et $P(\\overline{A}) = ${c2(100 - a)}$.`,
`$${D(PB / 10000)} = ${D(a * b / 10000)} + ${c2(100 - a)} \\times P_{\\overline{A}}(B)$, donc $P_{\\overline{A}}(B) = \\frac{${D(PB / 10000)} - ${D(a * b / 10000)}}{${c2(100 - a)}} = \\frac{${D((PB - a * b) / 10000)}}{${c2(100 - a)}} = ${c2(c)}$.`
);
}
let C; let p; let th; let n; let k = 0; const but = this.randInt(2, 4);
do {
C = this.randChoice(this._1TC3_BER.filter((x) => x.d && x.d[0] >= 0.3 || x.f));
p = this._1TC3_p(C);
th = this.randChoice([75, 80, 85, 90, 95]);
const qv = (p.d - p.n) / p.d;
n = 1; while (1 - qv ** n < th / 100 - 1e-12 && n < 10) n++;
k++;
} while (k < 400 && (n !== but || Math.abs(1 - ((p.d - p.n) / p.d) ** n - th / 100) < 1e-9));
const qn = p.d - p.n;
const lines = [];
for (let m = 1; m <= n; m++) lines.push(`pour $${m}$ répétition${m > 1 ? 's' : ''}, $1 - ${m === 1 ? this._1TC3_v(qn, p.d).tex : `\\left(${this._1TC3_v(qn, p.d).tex}\\right)^${m}`} = ${this._1TC3_v(p.d ** m - qn ** m, p.d ** m).tex}$`);
return this._xa([String(n), 'Saisir un nombre entier.'], T, 4, 'Nombre minimal de répétitions',
'Déterminer un seuil avec des épreuves répétées',
`${p.s} On note $S$ l'événement « ${C.S} ». Combien de fois au minimum faut-il répéter l'expérience pour que la probabilité que $S$ soit réalisé au moins une fois soit supérieure ou égale à $${c2(th)}$ ?`,
`$${n}$`,
[`$${n - 1}$`, `$${n + 1}$`, `$${n + 2}$`],
'Avec $n$ répétitions indépendantes, la probabilité d\'au moins un succès vaut $1$ moins la probabilité de n\'avoir que des échecs ; on la calcule pour $n = 1, 2, 3\\ldots$ jusqu\'à atteindre le seuil.',
`La probabilité d'un échec vaut $${this._1TC3_v(qn, p.d).tex}$.`,
`La probabilité d'au moins un succès vaut $1$ moins la probabilité de n'obtenir que des échecs : ${lines.join(' ; ')}. Avec $${n - 1}$ répétition${n - 1 > 1 ? 's' : ''}, on reste sous $${c2(th)}$ ; le seuil est atteint pour $${n}$ répétitions.`
);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const essais = (...s) => Array.from({ length: 121 }, (_, i) => i / 2 - 30).concat(s);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1TC3() {
const forme = rnd(1, 3), p = forme === 1 ? pick([0.1, 0.2]) : pick([0.1, 0.2, 0.3, 0.3, 0.4, 0.4]), q = r4(1 - p), t = r4(1 - q * q);
const x = forme === 1 ? r4(p + p) : r4(p * p), y = forme === 2 ? r4(p * p) : r4(p * q), z = forme === 3 ? r4(x + y) : r4(x + 2 * y);
return {
type: 'relations', sujet: 'au moins un succès', intro: `On répète deux fois, de façon indépendante, une expérience qui réussit avec la probabilité $${dec(p)}$. ${nom()} cherche la probabilité $p$ d'obtenir au moins un succès.`, fausse: forme, v: { p: t },
lignes: [
{ t: `Deux succès : $${dec(p)} ${forme === 1 ? '+' : '\\times'} ${dec(p)} = ${dec(x)}$.`, c: `${r4(p * p)} = ${x}` },
{ t: `Un succès, puis un échec : $${dec(p)} \\times ${dec(forme === 2 ? p : q)} = ${dec(y)}$.`, c: `${r4(p * q)} = ${y}` },
{ t: `Donc $p = ${dec(x)} + ${forme === 3 ? '' : '2 \\times '}${dec(y)} = ${dec(z)}$.`, c: `p = ${z}` }],
pourquoi: ['Le long d\'un chemin de l\'arbre, on **multiplie** les probabilités, on ne les ajoute pas.', `La seconde branche de ce chemin est un échec : elle porte $1 - ${dec(p)} = ${dec(q)}$.`, 'Il manque un chemin : « un échec, puis un succès » contient aussi un succès, et il a la même probabilité que « un succès, puis un échec ».'][forme - 1],
correction: `$p = ${dec(p)} \\times ${dec(p)} + 2 \\times ${dec(p)} \\times ${dec(q)} = ${dec(r4(p * p))} + ${dec(r4(2 * p * q))} = ${dec(t)}$. On vérifie avec l'événement contraire, « deux échecs » : $1 - ${dec(q)} \\times ${dec(q)} = ${dec(t)}$.`,
demande: 'Combien vaut $p$ ?', reponse: txt(t), cible: 'p',
indice: 'Dessine l\'arbre des deux essais : il a quatre chemins.', indice2: 'Repère tous les chemins qui contiennent au moins un succès, puis compare leurs branches avec chaque ligne.'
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
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--fig-rouge, #dc2626)';
const FRACTION = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${o.f || 0.18}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const CONTEXTES = [
{ gens: 'personnes', A: 'malades', nA: 'non malades', B: 'test positif', nB: 'test négatif', intro: 'On fait passer un test de dépistage à', q: 'dont le test est positif', cible: 'soit malade', a: [40, 50, 80, 100], pa: [80, 90], pb: [5, 10, 20] },
{ gens: 'messages', A: 'indésirables', nA: 'normaux', B: 'bloqués', nB: 'non bloqués', intro: 'Un filtre examine', q: 'bloqué par le filtre', cible: 'soit indésirable', a: [200, 300, 400], pa: [80, 90, 95], pb: [5, 10] },
{ gens: 'pièces', A: 'défectueuses', nA: 'conformes', B: 'rejetées', nB: 'acceptées', intro: 'Une machine contrôle', q: 'rejetée', cible: 'soit défectueuse', a: [50, 100, 150], pa: [80, 90], pb: [2, 4, 10] }
];
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
const arbreEffectifs = (chapitre, palier) => {
const c = pick(CONTEXTES), N = 1000, a = pick(c.a), b = N - a, x = a * pick(c.pa) / 100, y = b * pick(c.pb) / 100;
if (!Number.isInteger(x) || !Number.isInteger(y)) return arbreEffectifs(chapitre, palier);
const cache = palier === 1 ? pick(['a', 'x', 'y']) : '';
const val = { N, a, b, x, x2: a - x, y, y2: b - y };
const S = (k) => (k === cache ? '?' : String(val[k]));
const box = (cx, cy, n, s, c2) => rect(cx - 50, cy - 17, 100, 38, c2, { f: 0.12 }) + T(cx, cy, n, { s: 15 }) + T(cx, cy + 15, s, { s: 11.5, w: 500 });
const Lk = (x1, y1, x2, y2) => L(x1, y1 + 21, x2, y2 - 17, { c: SOFT, w: 1.6 });
const fig = svg(460, 210, `Arbre d'effectifs. Total : ${N} ${c.gens}. ${c.A} : ${S('a')} ; ${c.nA} : ${S('b')}. Parmi les ${c.A}, ${c.B} : ${S('x')} ; ${c.nB} : ${S('x2')}. Parmi les ${c.nA}, ${c.B} : ${S('y')} ; ${c.nB} : ${S('y2')}.`,
Lk(230, 28, 120, 100) + Lk(230, 28, 340, 100) + Lk(120, 100, 64, 178) + Lk(120, 100, 176, 178) + Lk(340, 100, 284, 178) + Lk(340, 100, 396, 178)
+ box(230, 28, String(N), c.gens, SOFT) + box(120, 100, S('a'), c.A, BLUE) + box(340, 100, S('b'), c.nA, SOFT)
+ box(64, 178, S('x'), c.B, RED) + box(176, 178, S('x2'), c.nB, SOFT) + box(284, 178, S('y'), c.B, RED) + box(396, 178, S('y2'), c.nB, SOFT));
const intro = `${c.intro} $1\\,000$ ${c.gens}. Voici la répartition :${fig}`;
if (palier === 1) {
const ou = { a: [`le total $1\\,000$ et l'effectif $${b}$`, `$1\\,000 - ${b} = ${a}$`], x: [`l'effectif $${a}$ et la case voisine $${a - x}$`, `$${a} - ${a - x} = ${x}$`], y: [`l'effectif $${b}$ et la case voisine $${b - y}$`, `$${b} - ${b - y} = ${y}$`] }[cache];
return exo({
title: 'Compléter un arbre d\'effectifs', skill: 'Organiser des effectifs dans un arbre', statement: `${intro}Quel effectif doit remplacer le point d'interrogation ?`, answer: String(val[cache]),
hint1: 'Chaque case se partage entre les deux cases placées en dessous.', hint2: 'La somme des deux cases du bas donne la case du haut.',
solution: `On utilise ${ou[0]} : ${ou[1]}.`
});
}
return exo({
title: 'Probabilité conditionnelle sur un arbre d\'effectifs', skill: 'Calculer une probabilité conditionnelle à partir d\'effectifs',
statement: `${intro}On choisit au hasard ${un[c.gens]} ${c.q}. Quelle est la probabilité qu'${c.gens === 'messages' ? 'il' : 'elle'} ${c.cible} ?${FRACTION}`, answer: qa(x, x + y),
hint1: `On choisit seulement parmi les ${c.gens} de la catégorie « ${c.B} ». Où sont-${c.gens === 'messages' ? 'ils' : 'elles'} dans l'arbre ?`, hint2: `Additionne les deux cases « ${c.B} » : ce total va au dénominateur.`,
solution: `Catégorie « ${c.B} » : $${x} + ${y} = ${x + y}$ ${c.gens}.\n\nParmi ${c.gens === 'messages' ? 'eux' : 'elles'}, $${x}$ sont ${c.A}.\n\nLa probabilité est $${fr(x, x + y)}$${G.gcd(x, x + y) > 1 ? ` $= ${ff(x, x + y)}$` : ''}, soit environ $${Math.round(100 * x / (x + y))}\\,\\%$. Elle dépend beaucoup du nombre de ${c.nA}, bien plus grand que celui des ${c.A}.`
});
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_1TC3(tier) { return tier > 3 ? null : arbreEffectifs('1TC3', tier); }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1TC3(tier) {
const EXP = [['lancers d\'un dé équilibré', 'le résultat est $6$', 1 / 6], ['lancers d\'une pièce équilibrée', 'on obtient « pile »', 0.5], ['tirages dans une urne', 'la boule tirée est rouge', 0.3], ['tirs au but', 'le but est marqué', 0.75], ['passages à un carrefour', 'le feu est vert', 0.4]];
const frequence = () => {
const [quoi, ev, p] = pick(EXP), n = pick([50, 200, 500, 1000, 2000]), k = Math.round(n * p + (Math.random() - 0.5) * 2.4 * Math.sqrt(n * p * (1 - p))), retour = Math.random() < 0.4;
const c = { title: 'Fréquence observée dans une simulation', skill: 'Calculer et utiliser une fréquence observée' };
if (retour) return exo(Object.assign(c, {
statement: `On simule $${nb(n)}$ ${quoi}. La fréquence observée de l'événement « ${ev} » est $${nb(k / n)}$.\n\nCombien de fois cet événement a-t-il été réalisé ?`, answer: String(k),
hint1: 'La fréquence observée est le quotient du nombre de réalisations par le nombre d\'essais.', hint2: 'Multiplie la fréquence par le nombre d\'essais.', solution: `$${nb(k / n)} \\times ${nb(n)} = ${nb(k)}$ : l'événement a été réalisé $${nb(k)}$ fois.`
}));
return exo(Object.assign(c, {
statement: `On simule $${nb(n)}$ ${quoi}. L'événement « ${ev} » est réalisé $${nb(k)}$ fois.\n\nQuelle est la fréquence observée de cet événement ?\n\n*Donner un nombre décimal.*`, answer: txt(k / n),
hint1: 'La fréquence observée est comprise entre $0$ et $1$.', hint2: 'Divise le nombre de réalisations par le nombre d\'essais.', solution: `$f = \\dfrac{${nb(k)}}{${nb(n)}} = ${nb(k / n)}$.\n\nUne autre simulation donnerait une fréquence un peu différente : c'est la fluctuation d'échantillonnage.`
}));
};
const urne = () => {
const M = pick([10, 20]), r = rnd(1, M - 1), n = pick([10000, 20000, 50000]), k = Math.round(n * r / M + (Math.random() - 0.5) * 2 * Math.sqrt(n * r / M * (1 - r / M))), c = pick(['rouge', 'bleue', 'verte']);
return exo({
title: 'Estimer une composition par la fréquence', skill: 'Utiliser la loi des grands nombres pour estimer une probabilité',
statement: `Une urne contient $${M}$ boules indiscernables au toucher, de plusieurs couleurs. On tire une boule au hasard, on note sa couleur et on la remet dans l'urne. On répète l'expérience $${nb(n)}$ fois : une boule ${c} est obtenue $${nb(k)}$ fois.\n\nCombien l'urne contient-elle de boules ${c}s, selon toute vraisemblance ?`, answer: String(r),
hint1: 'Le nombre de tirages est très grand : la fréquence observée est proche de la probabilité.', hint2: `Si l'urne contient $r$ boules ${c}s, la probabilité d'en tirer une est $\\dfrac{r}{${M}}$.`,
solution: `La fréquence observée est $\\dfrac{${nb(k)}}{${nb(n)}} = ${nb(k / n)}$.\n\nD'après la loi des grands nombres, elle est proche de la probabilité $\\dfrac{r}{${M}}$ de tirer une boule ${c}. On calcule $${M} \\times ${nb(k / n)} = ${nb(M * k / n)}$ : l'entier le plus proche est $${r}$.\n\nL'urne contient donc très vraisemblablement $${r}$ boule${r > 1 ? 's' : ''} ${c}${r > 1 ? 's' : ''}.`
});
};
const interpreter = () => {
const p = rnd(3, 17) / 20, F = [0.08, 0.021, 0.004, 0.0013].map((e, i) => G.roundNum(p + pick([-1, 1]) * e * (0.6 + 0.4 * Math.random()), i < 2 ? i + 2 : i + 2)), n = [100, 1000, 10000, 100000];
F.forEach((f, i) => { F[i] = G.roundNum(f, i + 2); });
return qcm({
title: 'Interpréter les fréquences d\'une simulation', skill: 'Interpréter la fluctuation et la loi des grands nombres',
statement: `On simule la même expérience aléatoire avec des nombres d'essais de plus en plus grands. Voici les fréquences observées d'un événement $A$ :\n\n| Nombre d'essais | ${n.map((x) => `$${nb(x)}$`).join(' | ')} |\n|:---:|:---:|:---:|:---:|:---:|\n| Fréquence de $A$ | ${F.map((f) => `$${nb(f)}$`).join(' | ')} |\n\nQuelle conclusion est correcte ?`,
options: [`La probabilité de $A$ est sans doute voisine de $${nb(p)}$ ; les écarts entre les fréquences viennent de la fluctuation.`, 'La probabilité de $A$ change lorsque le nombre d\'essais augmente.', `La probabilité de $A$ est exactement égale à $${nb(F[3])}$, car le nombre d'essais est très grand.`, `La probabilité de $A$ est sans doute voisine de $${nb(F[0])}$ : la première simulation donne la valeur à retenir.`],
hint1: 'Quand le nombre d\'essais est petit, la fréquence observée peut s\'éloigner nettement de la probabilité.', hint2: 'À quelle fréquence peut-on se fier le plus ? Donne-t-elle une valeur exacte ou une estimation ?',
solution: `La probabilité de $A$ ne dépend pas du nombre d'essais. Ce sont les fréquences observées qui varient : c'est la fluctuation d'échantillonnage.\n\nD'après la loi des grands nombres, la fréquence obtenue avec $${nb(100000)}$ essais est, sauf exception, proche de la probabilité. Elle vaut $${nb(F[3])}$ : la probabilité est voisine de $${nb(p)}$.\n\nCe n'est qu'une estimation : une nouvelle simulation donnerait une fréquence légèrement différente.`
});
};
const tailles = () => {
const p = rnd(4, 16) / 20, serie = (e, d) => { let t; do { t = suite(6, () => G.roundNum(p + (Math.random() - 0.5) * 2 * e, d)); } while (Math.max(...t) - Math.min(...t) < e); return t; };
const petite = serie(0.13, 2), grande = serie(0.02, 3), gA = Math.random() < 0.5, [A, B] = gA ? [grande, petite] : [petite, grande], [b, m] = gA ? ['A', 'B'] : ['B', 'A'], [n1, n2] = pick([[50, 2000], [40, 2500], [60, 3000]]);
const et = (t) => `$${nb(Math.min(...t))}$ et $${nb(Math.max(...t))}$`;
return qcm({
title: 'Fluctuation et taille des échantillons', skill: 'Relier la fluctuation à la taille des échantillons',
statement: `On simule six échantillons d'une même expérience et l'on relève la fréquence observée d'un événement dans chacun. On le fait une fois avec des échantillons de taille $${n1}$, une fois avec des échantillons de taille $${nb(n2)}$. Les deux séries ont été mélangées :\n\n- Série A : ${ligne(A)}\n- Série B : ${ligne(B)}\n\nQuelle série correspond aux échantillons de taille $${nb(n2)}$ ?`,
options: [`La série ${b}, car ses fréquences sont moins dispersées.`, `La série ${m}, car ses fréquences sont plus dispersées.`, `La série ${m}, car elle contient la plus grande fréquence.`, 'On ne peut pas savoir : la fluctuation ne dépend pas de la taille des échantillons.'],
hint1: 'Compare l\'étendue des deux séries de fréquences.', hint2: 'Comment évolue en général la fluctuation quand la taille des échantillons augmente ?',
solution: `Les fréquences de la série A sont comprises entre ${et(A)} ; celles de la série B entre ${et(B)}.\n\nPlus les échantillons sont grands, plus la fluctuation est faible en général. La série ${b}, la moins dispersée, correspond donc aux échantillons de taille $${nb(n2)}$.`
});
};
const utiliser = () => {
const p = rnd(1, 12) / 100, n = 100000, k = Math.round(n * p + pick([-1, 1]) * rnd(5, 45)), m = rnd(2, 30) * 100, [q, d] = pick([['pièces', 'défectueuses'], ['graines', 'qui ne germent pas'], ['colis', 'livrés en retard']]);
return exo({
title: 'Utiliser une probabilité estimée par simulation', skill: 'Exploiter une estimation obtenue par simulation',
statement: `Une simulation portant sur $${nb(n)}$ ${q} en donne $${nb(k)}$ ${d}. On arrondit la fréquence observée au centième pour estimer la probabilité.\n\nAvec cette estimation, combien de ${q} ${d} peut-on prévoir en moyenne sur $${nb(m)}$ ?`, answer: String(Math.round(m * p)),
hint1: 'Calcule d\'abord la fréquence observée, arrondie au centième.', hint2: `Applique ensuite cette proportion aux $${nb(m)}$ ${q}.`,
solution: `La fréquence observée est $\\dfrac{${nb(k)}}{${nb(n)}} = ${nb(k / n)}$, soit environ $${nb(p)}$.\n\n$${nb(p)} \\times ${nb(m)} = ${nb(m * p)}$ : on peut prévoir en moyenne $${nb(m * p)}$ ${q} ${d}.\n\nLe nombre réel sera sans doute un peu différent, à cause de la fluctuation.`
});
};
return tire(tier, { 1: [frequence], 2: [urne, interpreter], 3: [tailles, utiliser] });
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
const fr = G.atelier.fr;
const frac = G.atelier.frac;
const rep = G.atelier.rep;
const IRR = G.atelier.IRR;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const arbre = G.atelierTableaux.arbre;
const ar = (x) => Math.round(x * 1e6) / 1e6, dec = (x) => nb(ar(x)), dr = (x) => rep(ar(x)), vir = (x) => String(ar(x)).replace('.', ',');
const pct = (x) => `$${nb(ar(x))}\\,\\%$`;
const DECIMAL = '\n\n*Écrire un nombre décimal, sans arrondir.*';
const tous = (l) => new Set(l.map(ar)).size === l.length;
const val = (s) => { const t = String(s).replace(/\\,|[$\s]/g, '').replace(/\{,\}/g, '.').replace(',', '.'), f = t.match(/^(-?[\d.]+)\/([\d.]+)$/) || t.match(/^\\[dt]?frac\{(\d+)\}\{(\d+)\}$/); return f ? f[1] / f[2] : Number(t); };
const CAS = [
{ on: 'Un restaurant étudie ses commandes.', X: 'L', Y: 'D', x: 'la commande est livrée', y: 'la commande contient un dessert', gx: 'une commande livrée', gn: 'une commande prise sur place', qy: 'qu\'elle contienne un dessert', qn: 'qu\'elle ne contienne pas de dessert', px: 'des commandes sont livrées', p: [25, 45], u: [10, 30], v: [40, 65] },
{ on: 'Une compagnie de trains étudie ses trajets.', X: 'G', Y: 'R', x: 'le trajet est une grande ligne', y: 'le train arrive en retard', gx: 'un trajet de grande ligne', gn: 'un trajet régional', qy: 'que le train arrive en retard', qn: 'que le train n\'arrive pas en retard', px: 'des trajets sont des grandes lignes', p: [15, 40], u: [15, 30], v: [5, 12] },
{ on: 'Une application de musique étudie ses utilisateurs.', X: 'A', Y: 'J', x: 'la personne paie un abonnement', y: 'la personne écoute de la musique chaque jour', gx: 'une personne abonnée', gn: 'une personne sans abonnement', qy: 'qu\'elle écoute de la musique chaque jour', qn: 'qu\'elle n\'écoute pas de musique chaque jour', px: 'des utilisateurs paient un abonnement', p: [15, 45], u: [65, 90], v: [20, 45] },
{ on: 'Une jardinerie teste des graines.', X: 'V', Y: 'G', x: 'la graine vient d\'un sachet de l\'an dernier', y: 'la graine germe', gx: 'une graine de l\'an dernier', gn: 'une graine de cette année', qy: 'qu\'elle germe', qn: 'qu\'elle ne germe pas', px: 'des graines viennent de sachets de l\'an dernier', p: [20, 45], u: [55, 75], v: [80, 95] }];
const taux = ([a, b]) => 5 * rnd(Math.ceil(a / 5), Math.floor(b / 5));
const TAB = [
{ pop: 'les # animaux d\'un refuge', un: 'un animal', les: 'animaux', L: ['Chiens', 'Chats'], C: ['Adoptés', 'En attente'], gl: ['chiens', 'chats'], gc: ['animaux adoptés', 'animaux en attente'], el: ['soit un chien', 'soit un chat'], ec: ['soit adopté', 'soit en attente'] },
{ pop: 'les # licenciés d\'un club de judo', un: 'un licencié', les: 'licenciés', L: ['Mineurs', 'Adultes'], C: ['Compétition', 'Loisir'], gl: ['mineurs', 'adultes'], gc: ['compétiteurs', 'licenciés en loisir'], el: ['soit mineur', 'soit adulte'], ec: ['fasse de la compétition', 'soit en loisir'] },
{ pop: 'les # séjours réservés dans un camping', un: 'un séjour', les: 'séjours', L: ['En tente', 'En bungalow'], C: ['Une semaine', 'Un week-end'], gl: ['séjours en tente', 'séjours en bungalow'], gc: ['séjours d\'une semaine', 'séjours d\'un week-end'], el: ['soit en tente', 'soit en bungalow'], ec: ['dure une semaine', 'dure un week-end'] },
{ pop: 'les # livres prêtés par une bibliothèque', un: 'un livre', les: 'livres', L: ['Romans', 'Documentaires'], C: ['Papier', 'Numérique'], gl: ['romans', 'documentaires'], gc: ['livres papier', 'livres numériques'], el: ['soit un roman', 'soit un documentaire'], ec: ['soit au format papier', 'soit au format numérique'] }];
const croise = (c, [[a, b], [e, d]]) => `Voici ${c.pop.replace('#', `$${nb(a + b + e + d)}$`)}.${tableau([['', ...c.C, 'Total'], [c.L[0], ...[a, b, a + b].map((x) => `$${x}$`)], [c.L[1], ...[e, d, e + d].map((x) => `$${x}$`)], ['Total', ...[a + e, b + d, a + b + e + d].map((x) => `$${x}$`)]])}`;
const chemin = (l, s = 'R', e = 'M') => l.map((x) => (x ? s : e)).join('\\,');
const MOTS = (n) => Array.from({ length: 2 ** n }, (_, i) => Array.from({ length: n }, (__, k) => 1 - ((i >> (n - 1 - k)) & 1)));
const lab = (q) => (q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1];
const sansFig = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
const pcs = (s) => [...s.matchAll(/\$([\d{},]+)\\,\\%\$/g)].map((m) => val(m[1]) / 100);
const lu = (s, nom) => { const i = s.indexOf(`${nom} = `); return i < 0 ? NaN : val((s.slice(i + nom.length + 3).match(/^[\d{},]+/) || ['x'])[0]); };
const parValeur = (q, l, reste) => {
const E = l.filter((f) => f.a > 0 && Number.isFinite(f.a));
if (!q.options || !q.options.length) return E.map((f) => ({ a: ecrit(f.a), m: f.m })).concat(reste ? [{ a: /./, m: reste }] : []);
return q.options.map((t) => { const x = val(t), f = E.find((k) => Math.abs(k.a - x) < 1e-6); return { a: t, m: f ? f.m : reste }; }).filter((f) => f.m);
};
const ecrit = (x) => { if (Math.abs(x * 1e4 - Math.round(x * 1e4)) < 1e-7) return dr(x); for (let d = 2; d <= 20000; d++) if (Math.abs(x * d - Math.round(x * d)) < 1e-8 * d) return rep(Math.round(x * d), d); return dr(x); };
const NOEUD = 'Ajoute ta réponse à la probabilité de l\'autre branche du même nœud : la somme doit valoir exactement $1$.';
const pBer = (s) => { const k = s.match(/comporte \$(\d+)\$ secteurs/); return k ? 1 / k[1] : /dé équilibré/.test(s) ? 1 / 6 : /pièce de monnaie/.test(s) ? 0.5 : val((s.match(/probabilité de \$([\d{},]+)\$/) || [0, 'x'])[1]); };
const totales = (p, u, v) => [
{ a: p * u, m: 'C\'est la probabilité d\'un seul chemin, celui qui passe par $A$. $B$ peut aussi se réaliser sans $A$.' },
{ a: (1 - p) * v, m: 'C\'est la probabilité d\'un seul chemin, celui qui passe par $\\overline{A}$. $B$ peut aussi se réaliser avec $A$.' },
{ a: u + v, m: 'Tu as ajouté deux probabilités conditionnelles. Elles ne portent pas sur le même groupe : multiplie d\'abord chacune par la part de son groupe.' },
{ a: (u + v) / 2, m: 'Tu as fait la moyenne des deux probabilités. Les deux groupes n\'ont pas la même taille : il faut en tenir compte.' },
{ a: p * v + (1 - p) * u, m: 'Vérifie de quel nœud part chaque probabilité conditionnelle : les secondes branches ne sont pas à leur place.' },
{ a: 1 - p * u - (1 - p) * v, m: 'C\'est la probabilité de $\\overline{B}$. Vérifie la fin de chaque chemin.' },
{ a: u * v, m: 'Tu as multiplié deux branches qui ne sont pas sur le même chemin. On multiplie le long d\'un chemin, puis on additionne les chemins.' }];
const inverses = (p, u, v) => { const t = p * u + (1 - p) * v; return [
{ a: u, m: 'C\'est la probabilité dans l\'autre sens. L\'événement que l\'on connaît maintenant n\'est plus le même.' },
{ a: p * u, m: 'C\'est la probabilité que les deux événements se réalisent. Il reste à diviser par celle de l\'événement connu.' },
{ a: t, m: 'C\'est la probabilité de l\'événement connu. Il reste une étape : quelle part de ce total vient du chemin voulu ?' },
{ a: (1 - p) * v / t, m: 'Le total est bien au dénominateur, mais le chemin placé au numérateur ne correspond pas à la question.' },
{ a: p, m: 'C\'est la probabilité de départ. Une information a été donnée depuis : il faut l\'utiliser.' },
{ a: u / (u + v), m: 'Tu as utilisé seulement les secondes branches. Un chemin se calcule en multipliant ses deux branches.' },
{ a: p * u / ((1 - p) * v), m: 'Tu as divisé un chemin par l\'autre. Au dénominateur, il faut le total des chemins qui mènent à l\'événement connu.' }]; };
const UNPLUS = (p, n) => [
{ a: (1 - p) ** n, m: 'C\'est la probabilité de n\'obtenir aucun succès. Il reste à passer à l\'événement contraire.' },
{ a: n * p, m: 'Tu as additionné les probabilités de succès. Les cas où plusieurs essais réussissent sont alors comptés plusieurs fois.' },
{ a: p ** n, m: 'C\'est la probabilité de n\'obtenir que des succès. « Au moins un » comprend beaucoup d\'autres cas.' },
{ a: 1 - p ** n, m: 'Tu as pris le contraire de « que des succès ». Quel est le contraire de « au moins un succès » ?' },
{ a: n * p * (1 - p) ** (n - 1), m: 'C\'est la probabilité d\'exactement un succès. « Au moins un » en permet davantage.' },
{ a: p, m: 'C\'est la probabilité de réussir à un seul essai donné. Ici, il y a plusieurs essais.' }];
const relire = (q, o) => {
const s = q.statement, txt = sansFig(q), F = (a, b) => (b > 0 && a >= 0 ? [o.fraction(a, b)] : []);
switch (q.title) {
case 'Probabilité d\'une intersection': case 'Chemin d\'un arbre': {
const [p, u, v] = /Chemin/.test(q.title) ? [0.4, 0.25, NaN] : pcs(s);
return parValeur(q, [{ a: u, m: 'C\'est la probabilité de $B$ quand on sait déjà que $A$ est réalisé. Ici, on ne sait rien d\'avance.' }, { a: p, m: 'C\'est la probabilité de $A$. Il faut aussi que $B$ se réalise.' }, { a: p + u, m: 'Tu as additionné. Le long d\'un chemin de l\'arbre, on multiplie les probabilités.' },
{ a: Math.abs(p - u), m: 'Tu as soustrait. Le long d\'un chemin de l\'arbre, on multiplie les probabilités.' }, { a: p * (1 - u), m: 'C\'est la probabilité de $A \\cap \\overline{B}$. Vérifie la dernière branche du chemin.' }, { a: (1 - p) * u, m: 'Le chemin cherché commence par la branche $A$. Vérifie ta première branche.' }, { a: p * v, m: 'Cette seconde branche part de $\\overline{A}$. Le chemin cherché passe par $A$.' }, { a: u / p, m: 'Tu as divisé. La division sert à trouver $P_A(B)$ ; ici, cette probabilité est déjà connue.' }, { a: p * u * 10, m: 'La virgule est mal placée. En pourcentage, cherche la part d\'une part : le résultat est plus petit que chacune.' }],
'Une intersection est un chemin de l\'arbre : sa probabilité est plus petite que celle de chacune de ses branches. Est-ce le cas de ta réponse ?');
}
case 'Fréquence observée dans une simulation': {
const N = o.nombres(s), n = N[0];
if (/Combien de fois/.test(s)) { const f = val(s.match(/est \$([\d{},]+)\$\./)[1]); return [{ a: dr(n * (1 - f)), m: 'C\'est le nombre d\'essais où l\'événement n\'a pas été réalisé. Relis la question.' }, { a: String(Math.round(n / f)), m: 'Tu as divisé. La fréquence est une partie du total : on multiplie le nombre d\'essais par cette fréquence.' }, { a: [dr(f), dr(100 * f)], m: 'C\'est la fréquence. On demande un nombre de fois, donc un entier plus petit que le nombre d\'essais.' }]; }
const k = +val(s.match(/réalisé \$([\d\\,]+)\$ fois/)[1]);
return [{ a: dr(100 * k / n), m: 'C\'est la fréquence en pourcentage. L\'énoncé demande un nombre décimal, entre $0$ et $1$.' }, { a: dr(1 - k / n), m: 'C\'est la fréquence de l\'événement contraire. Relis quel événement est compté.' }, { a: String(ar(n / k)).replace('.', ','), m: 'Tu as divisé le nombre d\'essais par le nombre de réalisations. Une fréquence est toujours comprise entre $0$ et $1$.' }, { a: dr(k / 100), m: 'Tu as divisé par $100$. On divise par le nombre d\'essais de la simulation.' }, { a: String(k), m: 'C\'est le nombre de réalisations. Une fréquence le compare au nombre total d\'essais.' }];
}
case 'Compléter un arbre d\'effectifs': {
const n = [...lab(q).matchAll(/: (\d+|\?)/g)].slice(1).map((m) => (m[1] === '?' ? null : +m[1])), t = 1000, [x, y, a, b, c, d] = n, i = n.indexOf(null), [mere, soeur] = [[t, y], [t, x], [x, b], [x, a], [y, d], [y, c]][i];
return [...(i > 1 ? [{ a: String(t - soeur), m: 'Tu es parti de l\'effectif total. Regarde la case placée juste au-dessus de « ? » : c\'est elle qui se partage en deux.' }] : []),
{ a: String(mere + soeur), m: 'Tu as additionné la case du haut et sa voisine. La case du haut contient déjà les deux cases placées en dessous.' }, { a: n.filter((k) => k !== null).map(String), m: 'Cet effectif est déjà écrit ailleurs dans l\'arbre. Repère la case du dessus et la case voisine de « ? », puis complète.' }];
}
case 'Probabilité conditionnelle sur un arbre d\'effectifs': {
const [x, , a, b, c, d] = [...lab(q).matchAll(/: (\d+)/g)].map((m) => +m[1]).slice(1);
return [{ a: F(a, x), m: 'Tu es resté sur une seule branche de l\'arbre. Relis dans quelle catégorie on choisit : elle apparaît à deux endroits en bas de l\'arbre.' }, { a: F(a, 1000), m: 'Tu as divisé par l\'effectif total. Ici, on choisit seulement dans une catégorie : son effectif va au dénominateur.' }, { a: F(c, a + c), m: 'Relis la fin de la question : le numérateur que tu as pris compte l\'autre groupe.' },
{ a: [...F(a, c), ...F(c, a)], m: 'Tu as divisé une case par l\'autre. Au dénominateur, il faut le total de la catégorie dans laquelle on choisit.' }, { a: F(a + c, 1000), m: 'C\'est la probabilité de tomber dans cette catégorie. On y est déjà : quelle part de ses membres convient ?' }, { a: F(b, b + d), m: 'Tu as pris l\'autre catégorie du bas de l\'arbre. Relis dans laquelle on choisit.' }];
}
case 'Branches complémentaires': {
const [p, u, v] = pcs(s), w = s.match(/Déterminer \$(.*?)\$\./)[1], b = w === 'P(\\overline{A})' ? p : /P_A/.test(w) ? u : v;
return parValeur(q, [{ a: b, m: 'Tu as recopié la probabilité de l\'autre branche du même nœud. Relis l\'événement entre parenthèses : il porte une barre.' }, ...[p, u, v].filter((x) => x !== b).flatMap((x) => [{ a: 1 - x, m: 'Tu as complété à $1$ avec une branche d\'un autre nœud. Repère d\'où part la branche cherchée.' }, { a: x, m: 'Cette probabilité est écrite sur un autre nœud de l\'arbre. Repère d\'où part la branche cherchée.' }]),
{ a: b * (1 - b), m: 'Tu as multiplié les deux branches d\'un même nœud. Leur somme vaut $1$ : quelle opération faut-il ?' }, { a: p * (1 - u), m: 'Tu as calculé tout un chemin. On demande une seule branche.' }, { a: (1 - p) * (1 - v), m: 'Tu as calculé tout un chemin. On demande une seule branche.' }], NOEUD);
}
case 'Deux épreuves indépendantes': case 'Trois épreuves indépendantes': case 'Deux tirs indépendants': {
const n = /^Trois/.test(q.title) ? 3 : 2, p = pBer(s), non = /aucune/.test(s), w = non ? 1 - p : p, z = 1 - w, mot = non ? 'échec' : 'succès';
return parValeur(q, [{ a: w, m: `C'est la probabilité d'un ${mot} à une seule épreuve. Il en faut un à chaque épreuve : on multiplie.` }, { a: n * w, m: 'Tu as additionné. Le long d\'un chemin de l\'arbre, les probabilités se multiplient.' }, { a: z ** n, m: non ? 'C\'est la probabilité que toutes les épreuves réussissent. Relis l\'événement demandé.' : 'C\'est la probabilité que toutes les épreuves échouent. Relis l\'événement demandé.' },
{ a: 1 - w ** n, m: 'C\'est la probabilité de l\'événement contraire. Relis la question.' }, { a: z, m: 'Relis l\'événement demandé : cette probabilité est celle de l\'autre issue, pour une seule épreuve.' }, { a: 2 * w * z, m: 'C\'est la probabilité d\'obtenir un succès et un échec, dans n\'importe quel ordre, en deux épreuves.' }, ...(n === 3 ? [{ a: w * w, m: 'Tu t\'es arrêté après deux épreuves. Le chemin a autant de branches que d\'épreuves.' }] : [{ a: w * z, m: 'Tu as multiplié un succès et un échec. Écris le chemin demandé, puis relis ses branches une par une.' }]), { a: w / n, m: 'Tu as divisé par le nombre d\'épreuves. Le long d\'un chemin de l\'arbre, les probabilités se multiplient.' }],
'Écris le chemin demandé sur l\'arbre, puis multiplie les probabilités de toutes ses branches.');
}
case 'Choisir la bonne notation': {
const M = { 'P_A(B)': 'Cette notation suppose que $A$ est déjà réalisé : on choisirait parmi les issues de $A$ seulement. Est-ce le groupe de départ de la phrase ?', 'P_B(A)': 'Cette notation suppose que $B$ est déjà réalisé : on choisirait parmi les issues de $B$ seulement. Est-ce le groupe de départ de la phrase ?', 'P(A \\cap B)': 'Cette notation porte sur toute la population, sans rien savoir d\'avance. La phrase, elle, restreint déjà le groupe de départ.', 'P(A) + P(B)': 'Une somme ne traduit ni « et », ni « sachant que ». Relis la phrase : que sait-on déjà, et que demande-t-on ?' };
return q.options.map((t) => ({ a: t, m: M[t.replace(/\$/g, '')] })).filter((f) => f.m);
}
case 'Probabilité conditionnelle et tableau': {
const L = s.split('\n').filter((l) => /^\|/.test(l) && /\$/.test(l)).map((l) => o.nombres(l.split('|').slice(2).join(' '))), [[a, b, n1], [c, d]] = L, k1 = a + c, N = a + b + c + d, w = (s.match(/(?:Calculer|vaut) \$(.*?)\$/) || [])[1], D = { 'P_A(B)': n1, 'P_B(A)': k1 }[w] || N;
const l = [{ a: D === N ? 0 : a / N, m: 'Tu as divisé par l\'effectif total. L\'événement écrit en indice donne le groupe de départ : c\'est son total qu\'il faut.' }, { a: a / (D === n1 ? k1 : n1), m: D === N ? 'Aucun événement n\'est écrit en indice : on choisit dans toute la population. Quel effectif va au dénominateur ?' : 'Tu as divisé par le total de l\'autre événement. Celui qui est écrit en indice donne le dénominateur.' }, ...(D === N ? [{ a: a / k1, m: 'Aucun événement n\'est écrit en indice : on choisit dans toute la population. Quel effectif va au dénominateur ?' }] : []),
{ a: n1 / N, m: 'C\'est la probabilité de $A$ seul. La question fait aussi intervenir $B$.' }, { a: k1 / N, m: 'C\'est la probabilité de $B$ seul. La question fait aussi intervenir $A$.' }, { a: (D - a) / D, m: 'Le total choisi convient, mais la case du numérateur ne correspond pas à l\'événement demandé.' }, { a: a / (D - a), m: 'Tu as divisé une case par le reste du groupe. Au dénominateur, il faut le groupe entier.' }];
return parValeur(q, l, q.options && q.options.length ? 'Repère la case qui réunit $A$ et $B$, puis le total du groupe dans lequel on choisit.' : '');
}
case 'Formule des probabilités totales': return parValeur(q, totales(...pcs(s)), 'Le résultat est toujours compris entre les deux probabilités conditionnelles de l\'énoncé. Refais les deux produits, puis leur somme.');
case 'Probabilités totales': return parValeur(q, totales(0.2, 0.5, 0.25), 'Refais les deux produits le long des chemins, puis leur somme.');
case 'Calcul de $P_A(B)$': {
const p = lu(s, 'P(A)'), i = lu(s, 'P(A \\cap B)');
return parValeur(q, [{ a: i, m: 'Tu as recopié $P(A \\cap B)$. Il faut encore se placer parmi les issues de $A$ : on divise.' }, { a: p * i, m: 'Tu as multiplié. $P(A \\cap B)$ est déjà un produit : pour retrouver l\'un de ses facteurs, on divise.' }, { a: p - i, m: 'Tu as soustrait. C\'est la probabilité que $A$ se réalise sans $B$.' }, { a: p / i, m: 'Tu as divisé dans le mauvais sens. Une probabilité ne dépasse jamais $1$.' }, { a: 1 - i / p, m: 'C\'est la probabilité de $\\overline{B}$ sachant $A$. Relis l\'événement entre parenthèses.' }, { a: p + i, m: 'Tu as additionné les deux nombres. Quelle opération contient la définition de $P_A(B)$ ?' }],
'Vérifie : ta réponse, multipliée par $P(A)$, doit redonner $P(A \\cap B)$.');
}
case 'Trouver l\'erreur : au moins un succès':
return [{ a: /./, m: 'Refais chaque ligne avec l\'arbre des deux essais : quels chemins contiennent au moins un succès ?' }];
case 'Corriger l\'erreur : au moins un succès': {
const lu3 = val((s.match(/= ([\d{},]+)\$\.?(?=[^=]*$)/) || [0, 'x'])[1]);
return parValeur(q, [{ a: lu3, m: 'C\'est le résultat du travail qui contient l\'erreur. Trouve d\'abord la ligne fausse, puis refais la suite.' }, ...UNPLUS(val(s.match(/avec la probabilité \$([\d{},]+)\$/)[1]), 2).filter((x) => Math.abs(x.a - lu3) > 1e-9)]);
}
case 'Au moins un succès': return parValeur(q, UNPLUS(pBer(s), +s.match(/On répète \$(\d)\$/)[1]), 'Calcule d\'abord la probabilité de n\'avoir que des échecs, puis passe à l\'événement contraire.');
case 'Au moins une réussite': return parValeur(q, UNPLUS(0.4, 3), 'Calcule d\'abord la probabilité de n\'avoir que des échecs.');
case 'Estimer une composition par la fréquence': {
const [M, n, k] = o.nombres(s), r = Math.round(M * k / n);
return [{ a: String(M - r), m: 'C\'est le nombre de boules des autres couleurs. Relis la couleur demandée.' }, { a: [dr(k / n), o.decimal(k / n, 2), o.decimal(k / n, 1)], m: 'C\'est une fréquence. Quelle part des boules de l\'urne représente-t-elle ?' }, { a: String(Math.round(n / k)), m: Math.round(n / k) === Math.round(100 * k / n) ? 'Ce nombre ne dépend pas du contenu de l\'urne. Cherche la fréquence de cette couleur, puis prends cette part des boules.' : 'Tu as divisé le nombre de tirages par le nombre de réalisations. Il faut la part de cette couleur parmi les boules de l\'urne.' }, { a: String(Math.round(100 * k / n)), m: 'C\'est un pourcentage. L\'urne ne contient pas $100$ boules : prends ce pourcentage de son contenu.' }, { a: dr(M * k / n), m: 'Le calcul mène presque au résultat, mais un nombre de boules est entier.' }];
}
case 'Interpréter les fréquences d\'une simulation': return [
{ a: /change lorsque/, m: 'Ce sont les fréquences observées qui changent d\'une simulation à l\'autre. La probabilité dépend de l\'expérience, pas du nombre d\'essais.' }, { a: /exactement/, m: 'Même avec beaucoup d\'essais, une fréquence observée reste une estimation. Une autre simulation donnerait un nombre un peu différent.' }, { a: /première simulation/, m: 'La première simulation est la plus courte : c\'est là que la fréquence s\'éloigne le plus souvent de la probabilité.' }];
case 'Retourner un arbre': { const [p, u, v] = pcs(s); return parValeur(q, inverses(p, u, v), 'Reprends dans l\'ordre : le chemin voulu, puis le total des chemins qui mènent à l\'événement connu, puis le quotient.'); }
case 'Test de dépistage': {
const N = pcs(s), [p, u, w] = N.length > 3 ? [N[0], N[1], N[3]] : N, v = 1 - w, t = p * u + (1 - p) * v, faux = /ne soit pas malade/.test(s), x = faux ? (1 - p) * v : p * u;
return parValeur(q, [{ a: u, m: 'C\'est la part de tests positifs chez les malades. Ici, le groupe de départ est celui des tests positifs.' }, { a: v, m: 'C\'est la part de tests positifs chez les non-malades. Ici, le groupe de départ est celui des tests positifs.' }, { a: w, m: 'C\'est la part de tests négatifs chez les non-malades. Ici, le groupe de départ est celui des tests positifs.' }, { a: x, m: 'Tu as compté les bonnes personnes, mais sur toute la population. On choisit seulement parmi les tests positifs.' }, { a: t, m: 'C\'est la probabilité d\'avoir un test positif. On le sait déjà : quelle part de ces tests convient ?' },
{ a: 1 - x / t, m: 'Le total des tests positifs est juste, mais relis la fin de la question : malade, ou non malade ?' }, { a: p, m: 'C\'est la part de malades avant le test. Le résultat du test apporte une information.' }, { a: u / (u + v), m: 'Tu as oublié que les malades sont bien moins nombreux que les autres. Compte les personnes sur une population de $10\\,000$.' }], 'Compte sur $10\\,000$ personnes : les malades positifs, les non-malades positifs, puis le total des positifs.');
}
case 'Événements indépendants ?': case 'Tester l\'indépendance': return [
{ a: /^(Oui|Non), car P\(A\) \\times/, m: 'Refais le produit $P(A) \\times P(B)$ et compare-le, chiffre après chiffre, avec $P(A \\cap B)$.' }, { a: /même temps|\\cap B\) \\neq 0/, m: 'Pouvoir se réaliser ensemble ne renseigne pas sur l\'indépendance : cela dit seulement que $A$ et $B$ ne sont pas incompatibles.' }, { a: /P\(A\) \+ P\(B\)/, m: 'La somme $P(A) + P(B)$ ne dit rien sur l\'indépendance. C\'est un produit qu\'il faut comparer.' }, { a: />/, m: 'Comparer $P(A)$ et $P(B)$ ne dit rien sur l\'indépendance. C\'est un produit qu\'il faut calculer.' }];
case 'Exactement $k$ succès sur trois épreuves': case 'Exactement $k$ succès sur quatre épreuves': {
const n = +s.match(/On répète \$(\d)\$/)[1], k = { une: 1, deux: 2, trois: 3 }[s.match(/exactement (une|deux|trois) fois/)[1]], p = pBer(s), z = 1 - p, un = p ** k * z ** (n - k), nbc = n === 3 ? 3 : k === 2 ? 6 : 4;
return parValeur(q, [{ a: un, m: 'C\'est la probabilité d\'un seul chemin. Les succès peuvent arriver dans un autre ordre : combien de chemins conviennent ?' }, { a: p ** k, m: 'Tu as oublié les échecs. Un chemin complet a autant de branches que d\'épreuves.' }, { a: nbc * p ** k, m: 'Le nombre de chemins est compté, mais chaque chemin contient aussi un ou plusieurs échecs.' }, { a: 2 * k === n ? 0 : nbc * z ** k * p ** (n - k), m: 'Compte les branches de ton chemin : combien de succès, et combien d\'échecs ?' }, { a: 1 - nbc * un, m: 'C\'est la probabilité de l\'événement contraire. Relis la question.' }, ...[2, 3, 4, 6].filter((x) => x !== nbc).map((x) => ({ a: x * un, m: 'La probabilité d\'un chemin est juste, mais le nombre de chemins est à revoir. Écris-les tous, en déplaçant les succès.' }))],
'Écris un chemin qui convient, multiplie ses branches, puis compte tous les chemins du même genre.');
}
case 'Fluctuation et taille des échantillons': return [
{ a: /plus dispersées/, m: 'Plus les échantillons sont petits, plus les fréquences s\'éloignent les unes des autres. Quelle série voit ses fréquences rester groupées ?' }, { a: /plus grande fréquence/, m: 'Une seule valeur ne dit rien de la taille des échantillons. Compare l\'écart entre la plus petite et la plus grande fréquence.' }, { a: /ne dépend pas/, m: 'La fluctuation dépend de la taille : elle est en général plus faible quand les échantillons sont grands.' }];
case 'Utiliser une probabilité estimée par simulation': {
const N = o.nombres(s), [n, k] = N, m = N[N.length - 1], p = Math.round(100 * k / n) / 100;
return [{ a: dr(m - m * p), m: 'C\'est la prévision pour tous les autres. Relis ce que l\'on compte.' }, { a: dr(m * p / 10), m: 'La virgule est mal placée : la fréquence arrondie compte des centièmes.' }, { a: dr(m * p * 10), m: 'La virgule est mal placée : la fréquence arrondie compte des centièmes.' }, { a: [dr(p), dr(100 * p)], m: 'C\'est la probabilité estimée. Il reste à prendre cette part du nombre donné à la fin de l\'énoncé.' }, { a: String(k), m: 'C\'est le résultat de la simulation. La question porte sur un nombre d\'objets bien plus petit.' }, { a: [vir(m * k / n), o.decimal(m * k / n, 2), o.decimal(m * k / n, 1)], m: 'Tu as gardé la fréquence exacte. L\'énoncé demande de l\'arrondir d\'abord au centième.' }];
}
case 'Retrouver une probabilité conditionnelle': {
const p = lu(s, 'P(A)'), u = lu(s, 'P_A(B)'), t = lu(s, 'P(B)'), r = t - p * u;
return parValeur(q, [{ a: r, m: 'C\'est la probabilité du chemin entier qui passe par $\\overline{A}$. Il reste à trouver sa seconde branche.' }, { a: Math.abs(t - u), m: 'Tu as comparé directement $P(B)$ et $P_A(B)$. On retire à $P(B)$ la probabilité de tout le chemin qui passe par $A$.' }, { a: r / p, m: 'Tu as divisé par $P(A)$. Le chemin cherché commence par $\\overline{A}$.' }, { a: 1 - u, m: 'C\'est $P_A(\\overline{B})$. On cherche une branche qui part de $\\overline{A}$, et non de $A$.' }, { a: 1 - r / (1 - p), m: 'C\'est la probabilité de $\\overline{B}$ sachant $\\overline{A}$. Relis l\'événement entre parenthèses.' }, { a: p * u, m: 'C\'est $P(A \\cap B)$, le premier chemin. Compare-le avec $P(B)$ pour trouver l\'autre chemin.' }],
'Vérifie : ta réponse, multipliée par $P(\\overline{A})$, doit donner ce qui manque au premier chemin pour atteindre $P(B)$.');
}
case 'Nombre minimal de répétitions':
return [{ a: /^[1-9]$/, m: 'Teste ta réponse et l\'entier juste avant : calcule $1$ moins la probabilité de n\'avoir que des échecs, puis compare au seuil.' }, { a: /^\d\d+$/, m: 'C\'est beaucoup trop : dès les premières répétitions, la probabilité de n\'avoir que des échecs devient très petite.' }, { a: /[.,]/, m: 'Un nombre de répétitions est un entier. Teste les entiers un par un, à partir de $1$.' }];
default: return [];
}
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1TC3(q, o) { return relire(q, o).filter((f) => f.a instanceof RegExp || [].concat(f.a).length); },
familles_1TC3() {
return {
1: [
() => {
const c = pick(CAS), [p, u, v, ch] = cherche(() => [taux(c.p), taux(c.u), taux(c.v), [rnd(0, 1), rnd(0, 1), rnd(0, 1)]].map((x) => (Array.isArray(x) ? x : x / 100)), ([a, b, d]) => tous([a, 1 - a, b, 1 - b, d, 1 - d]));
const k = rnd(0, 1), n = rnd(0, 1), w = k ? v : u, z = k ? u : v, juste = n ? 1 - w : w, part = k ? 1 - p : p;
const br = (Y, x, cache) => [{ nom: Y, p: cache === 0 ? undefined : vir(x) }, { nom: `!${Y}`, p: cache === 1 ? undefined : vir(1 - x) }];
const [, m1, m2] = ch, visible = (k ? m2 : m1) !== n;
return exo({
title: 'Lire un arbre pondéré', skill: 'Trouver une probabilité conditionnelle sur un arbre',
statement: `${c.on} On choisit au hasard et on note $${c.X}$ : « ${c.x} » et $${c.Y}$ : « ${c.y} ». Certaines branches ne sont pas complétées.${arbre([{ nom: c.X, p: vir(p), suites: br(c.Y, u, m1) }, { nom: `!${c.X}`, p: vir(1 - p), suites: br(c.Y, v, m2) }])}On choisit ${k ? c.gn : c.gx}. Quelle est la probabilité ${n ? c.qn : c.qy} ?${DECIMAL}`,
answer: dr(juste), hint1: `Tu sais que c'est ${k ? c.gn : c.gx}. De quel nœud de l'arbre pars-tu ?`, hint2: `Pars du nœud $${k ? `\\overline{${c.X}}` : c.X}$. Les deux branches qui en partent ont pour somme $1$.`,
solution: `On choisit ${k ? c.gn : c.gx} : on part du nœud $${k ? `\\overline{${c.X}}` : c.X}$.\n\n${visible ? 'La branche cherchée est complétée : on lit directement' : `La branche voisine porte $${dec(1 - juste)}$, et leur somme vaut $1$. On calcule $1 - ${dec(1 - juste)} = ${dec(juste)}$, donc`} $P_{${k ? `\\overline{${c.X}}` : c.X}}(${n ? `\\overline{${c.Y}}` : c.Y}) = ${dec(juste)}$.`,
fautes: [{ a: dr(1 - juste), m: 'C\'est la probabilité de l\'autre branche du même nœud. Vérifie à quel événement elle arrive.' }, { a: [dr(z), dr(1 - z)], m: 'Cette branche part de l\'autre nœud. Relis ce que l\'on sait déjà, puis choisis le bon départ.' }, { a: dr(part * juste), m: 'Tu as multiplié tout le chemin. Ici, le début du chemin est déjà connu : une seule branche répond.' }, { a: [dr(p), dr(1 - p)], m: 'Cette probabilité est sur une première branche. Le premier événement est déjà connu : regarde la suite de l\'arbre.' }, { a: dr(100 * juste), m: 'Une probabilité est comprise entre $0$ et $1$ : ce nombre est un pourcentage.' }]
});
},
() => {
const c = pick(TAB), T = cherche(() => [[10 * rnd(2, 14) + rnd(0, 9), 10 * rnd(2, 14) + rnd(0, 9)], [10 * rnd(2, 14) + rnd(0, 9), 10 * rnd(2, 14) + rnd(0, 9)]], ([[a, b], [e, d]]) => (a + b + e + d) % 10 === 0 && tous([a, b, e, d, a + b, e + d, a + e, b + d]));
const i = rnd(0, 1), j = rnd(0, 1), k = pick(['l', 'c', 'et']), x = T[i][j], l = T[i][0] + T[i][1], h = T[0][j] + T[1][j], N = T[0][0] + T[0][1] + T[1][0] + T[1][1], Q = (d) => `$${frac(x, d)}$`;
const O = { l: [Q(l), `Ce calcul prend une part des ${c.gl[i]} seulement. Relis le début de la question : dans quel groupe choisit-on ?`], c: [Q(h), `Ce calcul prend une part des ${c.gc[j]} seulement. Relis le début de la question : dans quel groupe choisit-on ?`], et: [Q(N), `Ce calcul prend une part de tous les ${c.les}. Relis le début de la question : dans quel groupe choisit-on ?`] };
const bon = O[k][0], autre = k === 'c' ? T[1 - i][j] : T[i][1 - j];
const question = { l: `On choisit au hasard ${c.un} **parmi les ${c.gl[i]}**. Quelle est la probabilité qu'il ${c.ec[j]} ?`, c: `On choisit au hasard ${c.un} **parmi les ${c.gc[j]}**. Quelle est la probabilité qu'il ${c.el[i]} ?`, et: `On choisit au hasard ${c.un} **parmi tous**. Quelle est la probabilité qu'il ${c.el[i]} et ${c.ec[j].replace(/^soit /, 'qu\'il soit ').replace(/^(fasse|dure)/, 'qu\'il $1')} ?` }[k];
return qcm({
title: 'Choisir le bon quotient', skill: 'Repérer le groupe de référence dans un tableau croisé',
statement: `${croise(c, T)}${question}`, bon, faux: [...melange(['l', 'c', 'et'].filter((m) => m !== k).map((m) => O[m])), [Q(autre), 'Tu as divisé une case par une autre case. Au dénominateur, il faut l\'effectif de tout le groupe dans lequel on choisit.']],
hint1: 'Le groupe dans lequel on choisit donne le dénominateur.', hint2: 'Cherche dans le tableau l\'effectif de ce groupe : c\'est un total.',
solution: `On choisit parmi ${{ l: `les ${c.gl[i]} : il y en a $${l}$`, c: `les ${c.gc[j]} : il y en a $${h}$`, et: `tous les ${c.les} : il y en a $${N}$` }[k]}. C'est le dénominateur.\n\nLa case qui convient contient $${x}$ ${c.les}. La probabilité est donc ${bon}, soit ${Number.isInteger(ar(1000 * val(bon))) ? '' : 'environ '}$${nb(Math.round(1000 * val(bon)) / 1000)}$.`
});
},
() => {
const [qui, S, E, s, e] = pick([['Une joueuse de basket tente trois lancers francs.', 'R', 'M', 'réussi', 'manqué'], ['On lance trois fois une pièce.', 'P', 'F', 'pile', 'face'], ['On sème trois graines.', 'G', 'N', 'germée', 'non germée']]);
const nom = { R: ['lancer réussi', 'lancers réussis'], P: ['fois pile', 'fois pile'], G: ['graine qui germe', 'graines qui germent'] }[S], un = S === 'R' ? 'un' : 'une';
const [ev, f] = pick([[`exactement ${un} ${nom[0]}`, (n) => n === 1], [`exactement deux ${nom[1]}`, (n) => n === 2], [`au moins deux ${nom[1]}`, (n) => n >= 2], [`au plus ${un} ${nom[0]}`, (n) => n <= 1], [`au moins ${un} ${nom[0]}`, (n) => n >= 1], [`au plus deux ${nom[1]}`, (n) => n <= 2]]);
const L = cherche(() => melange(MOTS(3)).slice(0, 4), (l) => { const k = l.filter((m) => f(m.reduce((a, b) => a + b, 0))).length; return k >= 1 && k <= 3; });
return multi({
titre: 'Quels chemins conviennent ?', competence: 'Traduire un événement par des chemins de l\'arbre',
sujet: `${qui} On note $${S}$ pour « ${s} » et $${E}$ pour « ${e} ». Un chemin s'écrit dans l'ordre des essais. On s'intéresse à l'événement « obtenir **${ev}** ».`, question: 'Quels chemins réalisent cet événement ?',
propositions: L.map((m) => { const n = m.reduce((a, b) => a + b, 0); return { t: `$${chemin(m, S, E)}$`, v: f(n), p: `Il y a $${n}$ fois $${S}$ dans ce chemin.` }; }),
indice: `Compte les lettres $${S}$ de chaque chemin.`, indice2: '« Au moins deux » veut dire deux ou plus ; « au plus deux » veut dire deux ou moins.'
});
}
],
2: [
() => {
const c = pick(TAB), ind = Math.random() < 0.45;
const [n1, n2, r1, r2] = cherche(() => { const x = 5 * rnd(3, 17); return [20 * rnd(3, 12), 20 * rnd(3, 12), x, ind ? x : 5 * rnd(3, 17)]; }, ([a, b, x, y]) => a !== b && x !== 50 && y !== 50 && (ind || Math.abs(x - y) >= 15) && Math.abs(a * x - b * y) / (a * x + b * y) > 0.1);
const a = n1 * r1 / 100, e = n2 * r2 / 100, T = [[a, n1 - a], [e, n2 - e]], N = n1 + n2, i = rnd(0, 1), t = [r1, r2][i], [B] = c.gc, h = a + e, plus = Math.random() < 0.5;
const part = Math.round(100 * T[i][0] / N), vrai = Math.random() < 0.5, dit = vrai && Math.abs(100 * T[i][0] / N - part) < 1e-9 ? part : t, okPart = Math.abs(100 * T[i][0] / N - dit) < 1e-9;
const PH = [
{ t: `Plus de la moitié des ${c.gl[i]} sont des ${B}.`, v: t > 50, p: `La ligne « ${c.L[i]} » donne $${T[i][0]}$ sur $${[n1, n2][i]}$, soit $${t}\\,\\%$.` },
{ t: `Plus de la moitié des ${B} sont des ${c.gl[0]}.`, v: a > h / 2, p: `La colonne « ${c.C[0]} » donne $${a}$ sur $${h}$.` },
{ t: `$${dit}\\,\\%$ de l'ensemble des ${c.les} sont à la fois des ${c.gl[i]} et des ${B}.`, v: okPart, p: `Il y en a $${T[i][0]}$ sur $${N}$ ${c.les} en tout${okPart ? '' : ` ; $${t}\\,\\%$ est la part parmi les ${c.gl[i]}`}.` },
{ t: `La part des ${B} est plus ${plus ? 'grande' : 'petite'} parmi les ${c.gl[0]} que parmi les ${c.gl[1]}.`, v: plus ? r1 > r2 : r1 < r2, p: `C'est $${r1}\\,\\%$ parmi les ${c.gl[0]} et $${r2}\\,\\%$ parmi les ${c.gl[1]}.` },
{ t: `Les événements « faire partie des ${c.gl[0]} » et « faire partie des ${B} » sont indépendants.`, v: ind, p: `La part des ${B} est ${ind ? 'la même' : 'différente'} dans les deux lignes : $${r1}\\,\\%$ et $${r2}\\,\\%$.` }];
const L = PH.filter((x) => x.v).length ? PH : PH.map((x, k) => (k === 3 ? { ...x, t: x.t.replace(plus ? 'plus grande' : 'plus petite', plus ? 'plus petite' : 'plus grande'), v: r1 !== r2 && !x.v } : x));
return multi({
titre: 'Interpréter un tableau croisé', competence: 'Comparer des fréquences conditionnelles',
sujet: `${croise(c, T)}On choisit au hasard ${c.un}.`, question: 'Quelles phrases sont vraies ?', propositions: L,
indice: 'Pour chaque phrase, demande-toi d\'abord dans quel groupe on se place : une ligne, une colonne ou le tableau entier.', indice2: 'Pour l\'indépendance, compare la part de la première colonne dans chacune des deux lignes.'
});
},
() => {
const [A, B] = prenoms(2), [n, k] = pick([[2, 'tout'], [2, 'zero'], [2, 'un+'], [3, 'tout'], [3, 'zero'], [3, 'un'], [3, 'deux'], [3, 'un+'], [4, 'tout'], [4, 'zero'], [4, 'un'], [4, 'deux'], [4, 'un+']]);
const D = 3 ** n, ch = { un: n, deux: n === 3 ? 3 : 6 }[k], j = { un: 1, deux: 2 }[k], num = { tout: 1, zero: 2 ** n, un: n * 2 ** (n - 1), deux: ch * 2 ** (n - 2), 'un+': D - 2 ** n }[k], mot = { 2: 'deux', 3: 'trois', 4: 'quatre' }[n];
const ev = { tout: `gagne les ${mot} manches`, zero: 'ne perde aucune manche', un: 'gagne exactement une manche', deux: 'gagne exactement deux manches', 'un+': 'gagne au moins une manche' }[k];
const F = [];
const f = (x, d, m) => { if (x > 0 && Math.abs(x / d - num / D) > 1e-9 && !F.some((y) => y.a === rep(x, d))) F.push({ a: rep(x, d), m }); };
if (k !== 'tout') f(1, D, `C'est la probabilité ${A.que} gagne toutes les manches. Relis l'événement.`);
if (k === 'un' || k === 'deux') { f(2 ** (n - j), D, 'C\'est la probabilité d\'un seul chemin. Les manches gagnées peuvent arriver dans un autre ordre.'); f(1, 3 ** j, 'Un chemin contient aussi les manches non gagnées. Pour chacune, il y a match nul **ou** défaite : quelle est sa probabilité ?'); f(ch, D, 'Ne pas gagner une manche, c\'est faire match nul **ou** perdre. Quelle est sa probabilité ?'); f(D - 2 ** n, D, 'C\'est la probabilité de gagner au moins une manche. Ici, le nombre de manches gagnées est imposé.'); }
if (k === 'un+') { f(2 ** n, D, 'C\'est la probabilité de ne gagner aucune manche. Il reste à passer à l\'événement contraire.'); f(n, 3, 'Tu as additionné. Les cas où plusieurs manches sont gagnées sont alors comptés plusieurs fois.'); f(D - 1, D, 'Le contraire de « gagner au moins une manche » n\'est pas « gagner toutes les manches ».'); }
if (k === 'tout') { f(n, 3, 'Tu as additionné. Il faut gagner la première manche **et** les suivantes : on multiplie le long du chemin.'); f(1, 3, 'C\'est la probabilité de gagner une seule manche donnée. Ici, il faut toutes les gagner.'); f(1, 3 * n, 'Tu as multiplié le dénominateur par le nombre de manches. Écris le produit complet, une branche par manche.'); f(1, 2 ** n, 'Une manche a trois résultats possibles, et non deux : on peut aussi faire match nul.'); }
if (k === 'zero') { f(D - 1, D, 'Le contraire de « ne perdre aucune manche » est « en perdre au moins une », pas « les perdre toutes ».'); f(2, 3, 'C\'est la probabilité de ne pas perdre une seule manche donnée. Il y en a plusieurs.'); f(D - 2 ** n, D, 'C\'est la probabilité de perdre au moins une manche. Relis l\'événement.'); f(2 * n, 3, 'Tu as additionné. Il ne faut perdre ni la première manche, ni les suivantes : on multiplie le long du chemin.'); }
const s = { tout: `Un seul chemin convient : gagner à chaque manche. Sa probabilité est $\\left(${frac(1, 3)}\\right)^${n} = ${fr(1, D)}$.`,
zero: `À chaque manche, ne pas perdre a pour probabilité $1 - ${frac(1, 3)} = ${frac(2, 3)}$. Pour $${n}$ manches : $\\left(${frac(2, 3)}\\right)^${n} = ${fr(num, D)}$.`,
'un+': `L'événement contraire est « ne gagner aucune manche ». Sa probabilité est $\\left(${frac(2, 3)}\\right)^${n} = ${fr(2 ** n, D)}$.\n\nLa probabilité cherchée est $1 - ${fr(2 ** n, D)} = ${fr(num, D)}$.` }[k]
|| `Ne pas gagner une manche a pour probabilité $1 - ${frac(1, 3)} = ${frac(2, 3)}$. Un chemin qui convient contient $${j}$ manche${j > 1 ? 's' : ''} gagnée${j > 1 ? 's' : ''} et $${n - j}$ autre${n - j > 1 ? 's' : ''}. Sa probabilité est ${j > 1 ? `$\\left(${frac(1, 3)}\\right)^2` : `$${frac(1, 3)}`} \\times ${n - j > 1 ? `\\left(${frac(2, 3)}\\right)^${n - j}` : frac(2, 3)} = ${frac(2 ** (n - j), D)}$.\n\nIl y a $${ch}$ chemins de ce genre, selon la place des manches gagnées : $${ch} \\times ${frac(2 ** (n - j), D)} = ${fr(num, D)}$.`;
return exo({
title: 'Pierre-feuille-ciseaux', skill: 'Calculer une probabilité avec des épreuves répétées',
statement: `${A.nom} et ${B.nom} jouent $${n}$ manches de pierre-feuille-ciseaux, au hasard et indépendamment. À chaque manche, ${A.nom} gagne, perd ou fait match nul, chaque fois avec la probabilité $${frac(1, 3)}$.\n\nQuelle est la probabilité ${A.que} ${ev} ?${IRR}`, answer: rep(num, D),
hint1: { tout: 'Combien de chemins de l\'arbre conviennent ? Que fait-on le long d\'un chemin ?', zero: 'Ne pas perdre une manche : quels résultats conviennent ?', un: 'Écris un chemin qui convient, puis cherche combien il y en a du même genre.', deux: 'Écris un chemin qui convient, puis cherche combien il y en a du même genre.', 'un+': 'Quel est l\'événement contraire ?' }[k],
hint2: { tout: `Le chemin a $${n}$ branches, chacune de probabilité $${frac(1, 3)}$.`, zero: `À chaque manche, la probabilité de ne pas perdre est $${frac(2, 3)}$.` }[k] || `À chaque manche, la probabilité de ne pas gagner est $${frac(2, 3)}$.`, solution: s, fautes: F
});
},
() => {
const c = pick([
{ on: 'Un test de dépistage est proposé à $N$ personnes.', a: 'personnes sont malades', b: 'personnes ne sont pas malades', ga: 'des personnes malades', gb: 'des personnes non malades', fp: 'Combien de personnes **non malades** ont un test positif ?', fn: 'Combien de personnes **malades** ont un test négatif ?', t: 'Combien de tests sont **positifs** en tout ?', oui: 'Le test est positif', N: [2000, 5000, 10000], p: [4, 5, 6, 8, 10], u: [80, 85, 90, 95], v: [2, 3, 4, 5, 10] },
{ on: 'Un filtre analyse $N$ messages.', a: 'messages sont indésirables', b: 'messages sont normaux', ga: 'des messages indésirables', gb: 'des messages normaux', fp: 'Combien de messages **normaux** sont bloqués ?', fn: 'Combien de messages **indésirables** ne sont pas bloqués ?', t: 'Combien de messages sont **bloqués** en tout ?', oui: 'Il bloque', N: [2000, 4000, 5000], p: [20, 25, 30, 40], u: [90, 95, 98], v: [1, 2, 3, 4] },
{ on: 'Un détecteur contrôle $N$ billets de banque lors d\'un essai.', a: 'billets sont faux', b: 'billets sont vrais', ga: 'des faux billets', gb: 'des vrais billets', fp: 'Combien de **vrais** billets sont rejetés ?', fn: 'Combien de **faux** billets ne sont pas rejetés ?', t: 'Combien de billets sont **rejetés** en tout ?', oui: 'Il rejette', N: [1000, 2000, 4000], p: [5, 10, 15, 20], u: [90, 95, 98], v: [1, 2, 3, 5] }]);
const [N, p, u, v] = cherche(() => [pick(c.N), pick(c.p), pick(c.u), pick(c.v)], ([n, a, b, d]) => { const A = n * a / 100, Z = n - A, l = [A * b / 100, A * (100 - b) / 100, Z * d / 100, n * d / 100, n * (100 - b) / 100, A * d / 100, n * (b + d) / 100, n * b / 100]; return l.every((x) => Number.isInteger(ar(x))) && tous(l); });
const k = pick(['fp', 'fn', 't']), A = N * p / 100, Z = N - A, vp = ar(A * u / 100), fn = A - vp, fp = ar(Z * v / 100), R = { fp, fn, t: vp + fp }[k];
const dansA = /^Le/.test(c.oui) ? `chez ${pct(u)} ${c.ga}` : `${pct(u)} ${c.ga}`, dansB = /^Le/.test(c.oui) ? `chez ${pct(v)} ${c.gb}` : `${pct(v)} ${c.gb}`;
const l = { fp: [[N * v / 100, `Tu as pris $${v}\\,\\%$ de l'ensemble. Ce pourcentage porte seulement sur une partie : laquelle ?`], [vp, 'Tu as compté l\'autre groupe. Relis les mots en gras de la question.'], [vp + fp, 'C\'est le total des deux groupes. La question porte sur un seul des deux.'], [Z - fp, 'Tu as compté ceux pour qui il n\'y a pas d\'erreur. Relis la fin de la question.'], [fn, 'Tu as compté l\'autre sorte d\'erreur. Relis les mots en gras de la question.']],
fn: [[vp, 'Tu as compté ceux pour qui la réponse est juste. On cherche ceux qui échappent au contrôle.'], [N * (100 - u) / 100, `Tu as pris un pourcentage de l'ensemble. $${u}\\,\\%$ porte seulement sur une partie : laquelle ?`], [fp, 'Tu as compté l\'autre sorte d\'erreur. Relis les mots en gras de la question.'], [A - Z * v / 100, 'Tu as mélangé les deux groupes. Reste dans un seul groupe, du début à la fin.'], [Z - fp, 'Tu as compté l\'autre groupe. Relis les mots en gras de la question.']],
t: [[vp, 'Il manque une partie du total : l\'autre groupe en compte aussi, par erreur.'], [fp, 'Tu as compté seulement les erreurs. Il y a aussi ceux qui sont signalés à juste titre.'], [N * (u + v) / 100, 'Tu as additionné les deux pourcentages. Ils ne portent pas sur le même groupe : calcule un effectif pour chacun.'], [N * u / 100, `Tu as pris $${u}\\,\\%$ de l'ensemble. Ce pourcentage porte seulement sur une partie.`], [vp + N * v / 100, `Pour le second groupe, tu as pris $${v}\\,\\%$ de l'ensemble. Combien sont-ils vraiment dans ce groupe ?`]] }[k];
return exo({
title: 'Compter les erreurs d\'un test', skill: 'Calculer des effectifs de faux positifs et de faux négatifs',
statement: `${c.on.replace('$N$', `$${nb(N)}$`)} Parmi eux, ${pct(p)} ${c.a.replace(/^\S+ /, '')}. ${c.oui} ${dansA}, mais aussi, par erreur, ${dansB}.\n\n${c[k]}`.replace('personnes. Parmi eux', 'personnes. Parmi elles'), answer: rep(R),
hint1: 'Calcule d\'abord l\'effectif de chacun des deux groupes.', hint2: `Il y a $${nb(N)} \\times ${dec(p / 100)} = ${nb(A)}$ ${c.a.split(' ')[0]} dans le premier groupe et $${nb(Z)}$ dans l'autre.`,
solution: `$${nb(A)}$ ${c.a} et $${nb(Z)}$ ${c.b}.\n\n${{ fp: `Dans le second groupe, on calcule $${nb(Z)} \\times ${dec(v / 100)} = ${nb(fp)}$ : ce sont des **faux positifs**.`, fn: `La part qui échappe au contrôle est $1 - ${dec(u / 100)} = ${dec(1 - u / 100)}$. On calcule $${nb(A)} \\times ${dec(1 - u / 100)} = ${nb(fn)}$ : ce sont des **faux négatifs**.`, t: `Premier groupe : $${nb(A)} \\times ${dec(u / 100)} = ${nb(vp)}$. Second groupe : $${nb(Z)} \\times ${dec(v / 100)} = ${nb(fp)}$.\n\nEn tout : $${nb(vp)} + ${nb(fp)} = ${nb(vp + fp)}$.` }[k]}`,
fautes: l.filter(([x]) => x > 0 && Math.abs(x - R) > 1e-6).map(([x, m]) => ({ a: dr(x), m }))
});
}
],
3: [
() => {
const c = pick(CAS), A = prenom(), f = rnd(1, 4), { X, Y } = c, nX = `\\overline{${X}}`;
const D = cherche(() => {
const [p, u, v] = [taux(c.p) / 100, taux(c.u) / 100, taux(c.v) / 100], b = rnd(0, 1), q = 1 - p;
const x = f === 1 ? (b ? p + u : q * u) : p * u, y = f === 2 ? (b ? p * v : q * (1 - v)) : q * v, t = f === 3 ? (b ? u + v : y - x) : x + y, z = f === 4 ? (b ? p : y) : x, w = f === 4 && b ? x / p : z / t;
return { p, u, v, q, b, x, y, t, z, w, d: f === 4 && b ? p : t, n: f === 4 && b ? x : z };
}, (d) => d.q !== d.p && d.t > 0.02 && d.t < 0.97 && d.x < 1 && d.w < 0.98 && ((e) => e < 1e-6 || e > 0.02)(Math.abs(100 * d.w - Math.round(100 * d.w))) && Math.abs(d.p * d.u - d.q * d.v) > 0.01 && d.u !== 0.5 && d.v !== 0.5);
const { p, u, v, q, b, x, y, t, w } = D, x0 = p * u, y0 = q * v, t0 = x0 + y0, ap = (r) => (Math.abs(100 * r - Math.round(100 * r)) < 1e-6 ? '=' : '\\approx');
const L = [`$P(${X} \\cap ${Y}) = ${f === 1 ? (b ? `${dec(p)} + ${dec(u)}` : `${dec(q)} \\times ${dec(u)}`) : `${dec(p)} \\times ${dec(u)}`} = ${dec(x)}$`,
`$P(${nX} \\cap ${Y}) = ${f === 2 ? (b ? `${dec(p)} \\times ${dec(v)}` : `${dec(q)} \\times ${dec(1 - v)}`) : `${dec(q)} \\times ${dec(v)}`} = ${dec(y)}$`,
`$P(${Y}) = ${f === 3 ? (b ? `${dec(u)} + ${dec(v)}` : `${dec(y)} - ${dec(x)}`) : `${dec(x)} + ${dec(y)}`} = ${dec(t)}$`,
`$P_{${Y}}(${X}) = \\dfrac{${dec(D.n)}}{${dec(D.d)}} ${ap(w)} ${nb(Math.round(100 * w) / 100)}$`];
const pourquoi = [b ? 'Le long d\'un chemin de l\'arbre, on multiplie les probabilités, on ne les additionne pas.' : `Ce chemin commence par la branche $${X}$, qui porte $${dec(p)}$, et non $${dec(q)}$.`,
b ? `Ce chemin commence par la branche $${nX}$, qui porte $1 - ${dec(p)} = ${dec(q)}$.` : `La seconde branche mène à $${Y}$ : elle porte $${dec(v)}$, et non $${dec(1 - v)}$.`,
b ? 'On a additionné deux probabilités conditionnelles. Il faut additionner les probabilités des deux **chemins** qui mènent à l\'événement.' : `Les deux chemins mènent à $${Y}$ : on additionne leurs probabilités.`,
b ? `L'événement connu est $${Y}$ : le dénominateur est $P(${Y})$, et non $P(${X})$.` : `Au numérateur, il faut le chemin qui passe par $${X}$, et non celui qui passe par $${nX}$.`][f - 1];
return exo({
title: 'Trouver l\'erreur : l\'arbre à retourner', skill: 'Contrôler un calcul de probabilité conditionnelle',
statement: `${c.on} On note $${X}$ : « ${c.x} » et $${Y}$ : « ${c.y} ». On sait que $P(${X}) = ${dec(p)}$, $P_{${X}}(${Y}) = ${dec(u)}$ et $P_{${nX}}(${Y}) = ${dec(v)}$.\n\n${A.nom} cherche $P_{${Y}}(${X})$ :\n\n${L.map((l, i) => `**Ligne ${i + 1}** : ${l}`).join('\n\n')}\n\nQuelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`,
answer: String(f), hint1: 'Dessine l\'arbre avec les données de l\'énoncé, puis compare-le à chaque ligne.', hint2: 'Dans un produit, vérifie les deux branches du chemin. Dans une somme, vérifie ce qu\'on ajoute. Dans un quotient, vérifie les deux nombres.',
solution: `La première ligne fausse est la **ligne ${f}**. ${pourquoi}\n\n**Travail corrigé.** $P(${X} \\cap ${Y}) = ${dec(p)} \\times ${dec(u)} = ${dec(x0)}$ et $P(${nX} \\cap ${Y}) = ${dec(q)} \\times ${dec(v)} = ${dec(y0)}$.\n\n$P(${Y}) = ${dec(x0)} + ${dec(y0)} = ${dec(t0)}$, donc $P_{${Y}}(${X}) = \\dfrac{${dec(x0)}}{${dec(t0)}} ${ap(x0 / t0)} ${nb(Math.round(100 * x0 / t0) / 100)}$.`,
fautes: [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(f)), m: 'Refais toutes les lignes dans l\'ordre, avec ton arbre : de quel nœud part chaque branche, et quel est l\'événement connu à la fin ?' }]
});
},
() => {
const c = pick([
{ i: 'Une enquête porte sur des chutes à vélo.', g1: 'cyclistes qui portaient un casque', g2: 'cyclistes sans casque', k: 'ont été blessés à la tête', t: 'Plus de blessés à la tête avec casque que sans casque !', q: 'd\'être blessé à la tête', s: 'quand on ne porte pas de casque', r: [4, 5, 6, 8] },
{ i: 'Une étude suit les habitants d\'un village pendant l\'hiver.', g1: 'habitants vaccinés contre la grippe', g2: 'habitants non vaccinés', k: 'ont eu la grippe', t: 'La grippe a touché plus de vaccinés que de non-vaccinés !', q: 'd\'avoir la grippe', s: 'quand on n\'est pas vacciné', r: [3, 4, 6, 8] },
{ i: 'Un jour de neige, on observe les voitures sur une route de montagne.', g1: 'voitures équipées de pneus neige', g2: 'voitures sans pneus neige', k: 'sont restées bloquées', t: 'Pneus neige : le plus grand nombre de voitures bloquées !', q: 'de rester bloqué', s: 'quand on n\'a pas de pneus neige', r: [2, 3, 4, 5] },
{ i: 'Une enquête est menée sur une plage, un jour de grand soleil.', g1: 'personnes qui avaient mis de la crème solaire', g2: 'personnes sans crème solaire', k: 'ont eu un coup de soleil', t: 'Plus de coups de soleil avec crème que sans crème !', q: 'd\'avoir un coup de soleil', s: 'quand on ne met pas de crème', r: [5, 6, 8, 10] }]);
const [n1, n2, r1, m, a, b] = cherche(() => { const x = 50 * rnd(8, 18), y = 50 * rnd(1, 5), r = pick(c.r), k = pick([1.5, 2, 2.5, 3, 4, 5, 6]); return [x, y, r, k, ar(x * r / 100), ar(y * r * k / 100)]; }, ([x, y, r, k, e, f]) => Number.isInteger(e) && Number.isInteger(f) && e > f + 3 && f > 4 && r !== k && r * k <= 40 && tous([k, x / y, e / f, r, r * k, r * (k - 1), y / x, f / e, 1 / k, r / 100, r * k / 100, r * (k - 1) / 100].filter((z) => k !== 2 || (z !== r * (k - 1) && z !== r * (k - 1) / 100))));
const r2 = ar(r1 * m);
return exo({
title: 'Un titre trompeur : comparer deux risques', skill: 'Comparer deux probabilités conditionnelles',
statement: `${c.i} Parmi les $${n1}$ ${c.g1}, $${a}$ ${c.k}. Parmi les $${n2}$ ${c.g2}, $${b}$ ${c.k}.\n\nUn site titre : « ${c.t} » C'est exact, mais trompeur : les deux groupes n'ont pas la même taille.\n\nPar combien la probabilité ${c.q} est-elle **multipliée** ${c.s} ?`,
answer: rep(m), hint1: 'Calcule la probabilité dans chaque groupe avant de comparer.', hint2: `Premier groupe : $${frac(a, n1)}$. Fais de même pour l'autre groupe, puis compare avec une division.`,
solution: `Premier groupe : $${frac(a, n1)} = ${dec(r1 / 100)}$. Second groupe : $${frac(b, n2)} = ${dec(r2 / 100)}$.\n\nOn compare : $${dec(r2 / 100)} \\div ${dec(r1 / 100)} = ${nb(m)}$. La probabilité ${c.q} est multipliée par $${nb(m)}$ ${c.s}.\n\nLe titre compare des effectifs. Le premier groupe est bien plus nombreux : il faut comparer des **parts**.`,
fautes: [{ a: [rep(a, b), rep(b, a), dr(Math.round(100 * a / b) / 100), dr(Math.round(100 * b / a) / 100)], m: 'Tu as comparé deux effectifs, comme le titre. Les groupes n\'ont pas la même taille : calcule d\'abord une part dans chacun.' }, { a: [rep(n1, n2), rep(n2, n1)], m: 'Tu as comparé les tailles des deux groupes. On compare la part de cas dans chacun.' }, { a: [...new Set([r2 / 100, r1 / 100, r1, r2, r2 - r1, (r2 - r1) / 100].map(dr))], m: 'Tu as trouvé la probabilité d\'un groupe, ou l\'écart entre les deux. « Multipliée par » demande un quotient.' }, { a: rep(1, m), m: 'Ton quotient est à l\'envers : il dit par combien la probabilité est multipliée quand on est protégé.' }]
});
},
() => {
const N = pick([6, 8, 12]), E = melange([
['un nombre pair', (n) => n % 2 === 0], ['un nombre impair', (n) => n % 2 === 1], ['un multiple de 3', (n) => n % 3 === 0], ['un multiple de 4', (n) => n % 4 === 0],
...[2, 3, 4, 6, 8, 9].filter((m) => m < N - 1).map((m) => [`un nombre inférieur ou égal à ${m}`, (n) => n <= m]), ...[3, 4, 5, 7, 9].filter((m) => m < N).map((m) => [`un nombre supérieur ou égal à ${m}`, (n) => n >= m])]);
const faces = Array.from({ length: N }, (_, i) => i + 1), S = (l) => l.map((e) => faces.filter(e[1])), inter = (x, y) => x.filter((n) => y.includes(n)).length, indep = (x, y) => inter(x, y) * N === x.length * y.length;
const cd = (b, d, plus) => { const x = inter(d, b) * N - d.length * b.length; return plus ? x > 0 : x < 0; };
const [T, juste, plus] = cherche(() => [melange(E).slice(0, 3), Math.random() < 0.5, Math.random() < 0.5], ([l, j, p]) => { const [a, b, d] = S(l), vrais = [indep(a, b), !inter(a, d), j, cd(b, d, p), indep(a, d)].filter(Boolean).length; return vrais > 0 && vrais < 5 && [a, b, d].every((x) => x.length > 1 && x.length < N) && tous([a, b, d].map((x) => x.reduce((s, n) => s + 2 ** n, 0))) && (indep(a, b) || indep(b, d) || !inter(a, d)) && inter(a, b) > 0 && inter(a, b) * 2 !== a.length + b.length && a.length !== b.length; });
const [A, B, D] = S(T), k = inter(A, B), ens = (x) => `\\{${x.join(' ; ')}\\}`, pr = (x) => frac(x.length, N);
const dInd = (x, y, a, b) => `$P(${a}) \\times P(${b}) = ${frac(x.length * y.length, N * N)}$ et $P(${a} \\cap ${b}) = ${frac(inter(x, y), N)}$${indep(x, y) ? ' : ces nombres sont égaux' : ' : ces nombres sont différents'}.`;
return multi({
titre: 'Un dé, trois événements', competence: 'Distinguer événements indépendants et événements incompatibles',
sujet: `On lance un dé équilibré à $${N}$ faces, numérotées de $1$ à $${N}$. On considère trois événements :\n\n• $F$ : « obtenir ${T[0][0]} » ;\n• $G$ : « obtenir ${T[1][0]} » ;\n• $H$ : « obtenir ${T[2][0]} ».`, question: 'Quelles affirmations sont vraies ?',
propositions: [
{ t: '$F$ et $G$ sont indépendants.', v: indep(A, B), p: dInd(A, B, 'F', 'G') },
{ t: '$F$ et $H$ sont incompatibles.', v: !inter(A, D), p: inter(A, D) ? `$${ens(A.filter((n) => D.includes(n)))}$ est dans $F$ et dans $H$ : ils peuvent se réaliser ensemble.` : 'Aucune face n\'est à la fois dans $F$ et dans $H$.' },
{ t: `$P_F(G) = ${fr(k, juste ? A.length : B.length)}$`, v: juste, p: `$F$ contient $${A.length}$ faces, dont $${k}$ ${k > 1 ? 'sont' : 'est'} aussi dans $G$ : $P_F(G) = ${fr(k, A.length)}$.` },
{ t: `Savoir que $G$ est réalisé rend $H$ ${plus ? 'plus' : 'moins'} probable.`, v: cd(B, D, plus), p: `$P(H) = ${pr(D)}$ et $P_G(H) = ${frac(inter(D, B), B.length)}$.` },
{ t: '$F$ et $H$ sont indépendants.', v: indep(A, D), p: dInd(A, D, 'F', 'H') }],
indice: 'Écris la liste des faces qui réalisent chaque événement.', indice2: 'Incompatibles : aucune face en commun. Indépendants : la probabilité de l\'intersection est le produit des deux probabilités.'
});
},
() => {
const [f, g] = pick([[6, 1], [6, 2], [4, 1], [8, 1], [10, 1], [12, 3], [10, 3]]), n = rnd(2, 4), lievre = Math.random() < 0.5, w = f - g, D = f ** n, t = w ** n, num = lievre ? D - t : t;
const cond = g === 1 ? `$${f}$` : g === 2 ? `$${f - 1}$ ou $${f}$` : `$${f - 2}$, $${f - 1}$ ou $${f}$`, F = [], push = (a, b, m) => { if (Math.abs(a / b - num / D) > 1e-9 && a > 0 && !F.some((y) => y.a === rep(a, b))) F.push({ a: rep(a, b), m }); };
push(D - num, D, 'Vérifie qui gagne : cette probabilité est celle de l\'autre animal.');
push(lievre ? g : w, f, 'C\'est ce qui se passe avec un seul lancer. La course peut en compter plusieurs.');
push(lievre ? n * g : f - n * g, f, 'Tu as multiplié par le nombre de lancers, comme si les probabilités s\'additionnaient. Avec assez de cases, on dépasserait $1$.');
push(lievre ? g ** n : D - g ** n, D, `Le lièvre n'a pas besoin de $${n}$ bons lancers : un seul lui suffit.`);
if (!lievre) push(n * w, f, 'Tu as additionné. La tortue doit avancer au premier lancer **et** aux suivants : on multiplie.');
return exo({
title: 'Le lièvre et la tortue', skill: 'Modéliser un jeu par des épreuves répétées',
statement: `Le lièvre et la tortue font la course. On lance un dé équilibré à $${f}$ faces, numérotées de $1$ à $${f}$.\n\n• Si le dé donne ${cond}, le lièvre court d'un coup à l'arrivée : il gagne.\n• Sinon, la tortue avance d'une case, et on relance le dé.\n\nLa tortue gagne si elle atteint l'arrivée, à $${n}$ cases du départ. Quelle est la probabilité que ${lievre ? 'le lièvre' : 'la tortue'} gagne ?${IRR}`,
answer: rep(num, D), hint1: 'Que doit-il se passer, lancer après lancer, pour que la tortue gagne ?', hint2: `À chaque lancer, la tortue avance avec la probabilité $${fr(w, f)}$.`,
solution: `La tortue gagne si elle avance $${n}$ fois de suite. À chaque lancer, elle avance avec la probabilité $1 - ${frac(g, f)} = ${fr(w, f)}$, et les lancers sont indépendants.\n\nLa tortue gagne avec la probabilité $\\left(${fr(w, f)}\\right)^${n} = ${fr(t, D)}$.${lievre ? `\n\nLe lièvre gagne dans tous les autres cas : $1 - ${fr(t, D)} = ${fr(D - t, D)}$.` : ''}\n\nSoit environ $${nb(Math.round(100 * num / D))}\\,\\%$ : ${lievre === (2 * num > D) ? 'le lièvre est favori' : 'la tortue est favorite'}.`,
fautes: F
});
}
],
4: [
() => {
const [P, Q] = prenoms(2), [T, a, b, M] = cherche(() => [rnd(3, 5), ...pick([[1, 2], [1, 3], [1, 4], [2, 3], [2, 1], [3, 1], [4, 1], [3, 2]]), 16 * rnd(2, 6)], ([t, x, y]) => Math.max(x, y) <= t && 2 * t - x - y >= 1);
const n = a + b - 1, C = (k) => MOTS(n).filter((m) => m.reduce((s, x) => s + x, 0) >= k).length, D = 2 ** n, num = C(a), R = M * num / D, s1 = T - a, s2 = T - b, av = a < b ? P : Q, re = a < b ? Q : P, [g, d] = [Math.min(a, b), Math.max(a, b)], nr = Math.min(num, D - num), m = (k) => `$${k}$ manche${k > 1 ? 's' : ''}`;
const F = []; const push = (x, t) => { if (x > 0 && Math.abs(x - R) > 0.01 && !F.some((f) => f.x === x)) F.push({ x, a: [rep(Math.round(100 * x) / 100)], m: t }); };
push(M - R, 'C\'est la part de l\'autre joueur. Relis de qui on parle.');
push(M / 2, 'La moitié pour chacun serait juste si les deux joueurs avaient autant de manches gagnées.');
push(M * s1 / (s1 + s2), 'Tu as partagé selon les manches déjà gagnées. Seule compte la suite : qui a le plus de chances de gagner la partie ?');
push(M * b / (a + b), 'Tu as partagé selon les manches qui manquent. Imagine plutôt la suite de la partie avec un arbre.');
push(M, 'La partie n\'est pas finie : l\'autre joueur peut encore gagner, il doit donc recevoir une part.');
if (g === 2) { push(M / 8, 'Tu as compté seulement trois victoires de suite. Le joueur en retard peut aussi perdre une manche en chemin.'); push(M * 7 / 8, 'Tu as compté seulement trois victoires de suite pour le joueur en retard. Il peut aussi perdre une manche en chemin.'); }
return exo({
title: 'Partager la mise d\'une partie interrompue', skill: 'Résoudre le problème des partis avec un arbre',
statement: `${P.nom} et ${Q.nom}, de même force, ont misé $${M}$ € en tout. Le premier des deux qui gagne $${T}$ manches prend toute la mise. À chaque manche, chacun gagne avec la probabilité $${frac(1, 2)}$.\n\nIl faut s'arrêter : ${P.nom} a gagné ${m(s1)} et ${Q.nom} ${m(s2)}. On partage la mise selon la probabilité que chacun avait de gagner la partie.\n\nCombien d'euros reviennent à ${P.nom} ?`,
answer: rep(R), hint1: 'Combien de manches manque-t-il à chacun ? Imagine ensuite la suite de la partie.', hint2: `Il manque ${m(g)} au joueur en tête et ${m(d)} à l'autre. Cherche d'abord la probabilité que le joueur en retard gagne la partie.`,
solution: `Il manque ${m(g)} à ${av.nom} et ${m(d)} à ${re.nom}.\n\n${g === 1 ? `${re.nom} doit gagner $${d}$ manches de suite : sa probabilité est $\\left(${frac(1, 2)}\\right)^${d} = ${frac(1, D)}$.` : `La partie sera finie en $4$ manches au plus. On imagine qu'on joue ces $4$ manches dans tous les cas : cela donne $16$ chemins de même probabilité. ${re.nom} gagne la partie avec au moins $3$ manches sur $4$ : $4$ chemins avec exactement $3$ victoires et $1$ chemin avec $4$, soit la probabilité $${frac(5, 16)}$.`}\n\n${a < b ? `${P.nom} gagne donc la partie avec la probabilité $1 - ${frac(nr, D)} = ${frac(num, D)}$.\n\n` : ''}La part ${P.de} est $${frac(num, D)} \\times ${M} = ${nb(R)}$ €.`,
fautes: F.map((f) => ({ a: f.a, m: f.m }))
});
},
() => {
const J = prenom(), [n, k] = pick([[4, 'c'], [5, 'c'], [6, 'c'], [4, 'g'], [5, 'g'], [10, 'c'], [3, 'cc'], [4, 'cc'], [5, 'cc'], [3, 'c+'], [4, 'c+'], [5, 'c+'], [3, 'g+'], [4, 'g+'], [5, 'g+']]), deux = k.length > 1, garde = k[0] === 'g', w = garde ? 1 : n - 1;
const D = deux ? n * n : n, num = deux ? (k[1] === '+' ? D - (n - w) ** 2 : w * w) : w, F = [], push = (a, b, m) => { if (a > 0 && Math.abs(a / b - num / D) > 1e-9 && !F.some((f) => f.a === rep(a, b))) F.push({ a: rep(a, b), m }); };
const p1 = 'Il reste deux portes, mais elles n\'ont pas la même probabilité : le présentateur sait où est la voiture et l\'évite toujours.';
if (!deux) push(1, 2, p1); else push(k[1] === '+' ? 3 : 1, 4, `Tu as compté une chance sur deux à chaque partie. ${p1}`);
push(n - w, n, deux ? 'Pour une partie, demande-toi quand cette stratégie gagne : selon que le premier choix était bon ou mauvais.' : 'Cette stratégie gagne-t-elle quand le premier choix était bon, ou quand il était mauvais ?');
if (deux) { push(w, n, 'C\'est la probabilité de gagner une seule partie donnée. Il y en a deux.'); push(2 * w, n, 'Tu as additionné les probabilités des deux parties. Dessine l\'arbre des deux parties.'); push(D - num, D, 'C\'est la probabilité de l\'événement contraire. Relis la question.'); push(k[1] === '+' ? w * w : D - (n - w) ** 2, D, 'Relis l\'événement : gagner **les deux** parties et en gagner **au moins une** sont deux événements différents.'); } else push(1, n - 1, 'Les portes ouvertes ne changent rien au premier choix : il a été fait parmi toutes les portes.');
const strat = garde ? 'garde toujours sa première porte' : 'change toujours de porte';
return exo({
title: 'Garder sa porte ou en changer ?', skill: 'Analyser une stratégie dans un jeu de hasard',
statement: `Une voiture est cachée au hasard derrière l'une de $${n}$ portes. Le candidat choisit une porte, sans l'ouvrir. Le présentateur, qui sait où est la voiture, ouvre ${n === 3 ? 'une autre porte, sans voiture' : `$${n - 2}$ autres portes, toutes sans voiture`}. Il reste deux portes fermées : le candidat peut garder la sienne ou prendre l'autre.\n\nÀ ce jeu, ${J.nom} ${strat}. ${deux ? `On joue deux parties indépendantes. Quelle est la probabilité ${J.que} gagne ${k[1] === '+' ? '**au moins une** voiture' : '**les deux** voitures'} ?` : `Quelle est la probabilité ${J.que} gagne la voiture ?`}${IRR}`,
answer: rep(num, D), hint1: `Quand gagne-t-on si l'on ${strat} : quand le premier choix était bon, ou mauvais ?`, hint2: `Le premier choix est bon avec la probabilité $${frac(1, n)}$.${k[1] === '+' ? ' Pour deux parties, pense à l\'événement contraire.' : deux ? ' Les deux parties sont indépendantes.' : ''}`,
solution: `Le premier choix est bon avec la probabilité $${frac(1, n)}$, mauvais avec la probabilité $${frac(n - 1, n)}$.\n\n${garde ? `En gardant sa porte, on gagne quand le premier choix était **bon** : probabilité $${frac(1, n)}$ à chaque partie.` : `Si le premier choix était **mauvais**, la voiture est derrière l'autre porte encore fermée : en changeant, on gagne. La probabilité de gagner une partie est donc $${frac(n - 1, n)}$.`}${!deux ? '' : k[1] === '+' ? `\n\nLe contraire de « au moins une » est « aucune » : $${frac(n - w, n)} \\times ${frac(n - w, n)} = ${frac((n - w) ** 2, D)}$. La probabilité cherchée est $1 - ${frac((n - w) ** 2, D)} = ${fr(num, D)}$.` : `\n\nLes parties sont indépendantes : $${frac(w, n)} \\times ${frac(w, n)} = ${fr(num, D)}$.`}`,
fautes: F
});
},
() => {
const S = cherche(() => { const s = pick([5, 10]), g = rnd(1, s === 5 ? 2 : 4), et = Math.random() < 0.6; return { s, g, et, p: g / s, N: 100 * rnd(2, 6), c: rnd(1, 3), l: rnd(4, 20) }; }, (o) => { const w = o.et ? o.p ** 2 : 1 - (1 - o.p) ** 2, k = ar(o.N * w), b = o.N * o.c - k * o.l; o.w = w; o.k = k; o.b = b; return Number.isInteger(k) && b >= 60 && b <= 0.8 * o.N * o.c && o.l >= 3 * o.c && tous([b, o.N * o.c, k * o.l, o.N * o.c - o.N * o.p * o.l, k, o.N * o.c - k]); });
const { s, g, et, p, N, c, l, w, k, b } = S, z = 1 - p, sect = g > 1 ? `$${g}$ sont gagnants` : 'un seul est gagnant', F = [], push = (x, m) => { if (x > 0 && Math.abs(x - b) > 0.01 && !F.some((f) => Math.abs(f.x - x) < 0.01)) F.push({ x, a: dr(x), m }); };
push(N * c, 'C\'est seulement l\'argent des parties. Il faut encore retirer le prix des lots distribués.');
push(k * l, 'C\'est le prix total des lots. Compare-le à l\'argent des parties.');
push(k, 'C\'est le nombre de lots à prévoir. Il reste à compter l\'argent reçu et le prix des lots.');
push(N * c - k, 'Tu as retiré le nombre de lots. Chaque lot coûte plusieurs euros.');
push(N * c - N * p * l, 'Tu as compté comme si la roue tournait une seule fois. Calcule la probabilité avec deux tours.');
push(N * c - 2 * N * p * l, 'Pour deux tours, tu as additionné les probabilités. Dessine l\'arbre des deux tours.');
push(N * c - N * (et ? 1 - z * z : p * p) * l, 'Relis la règle du jeu : faut-il un secteur gagnant à chaque tour, ou un seul suffit-il ?');
push(b / N, 'C\'est le gain moyen par partie. On demande le bénéfice pour toutes les parties.');
return exo({
title: 'Le stand de la kermesse', skill: 'Prévoir un résultat moyen avec des épreuves répétées',
statement: `À la kermesse, une roue équilibrée a $${s}$ secteurs identiques, dont ${sect}. Pour $${c}$ €, un joueur fait tourner la roue deux fois. Il reçoit un lot si ${et ? 'elle s\'arrête **les deux fois** sur un secteur gagnant' : 'elle s\'arrête **au moins une fois** sur un secteur gagnant'}. Chaque lot coûte $${l}$ € aux organisateurs.\n\nOn prévoit $${N}$ parties. Quel bénéfice, en euros, les organisateurs peuvent-ils prévoir ?`,
answer: rep(b), hint1: 'Combien de lots faut-il prévoir ? Cherche d\'abord la probabilité de gagner un lot.', hint2: `À chaque tour, la probabilité d'un secteur gagnant est $${dec(p)}$. ${et ? 'Il en faut un aux deux tours.' : 'Pense à l\'événement contraire : aucun secteur gagnant.'}`,
solution: `La probabilité de recevoir un lot est ${et ? `$${dec(p)} \\times ${dec(p)} = ${dec(w)}$` : `$1 - ${dec(z)} \\times ${dec(z)} = ${dec(w)}$`}.\n\nSur $${N}$ parties, on prévoit environ $${N} \\times ${dec(w)} = ${k}$ lots, soit $${k} \\times ${l} = ${nb(k * l)}$ €.\n\nLes joueurs versent $${N} \\times ${c} = ${nb(N * c)}$ €. Le bénéfice prévisible est $${nb(N * c)} - ${nb(k * l)} = ${nb(b)}$ €. Le vrai résultat sera un peu différent, à cause de la fluctuation.`,
fautes: F.map((f) => ({ a: f.a, m: f.m }))
});
},
() => {
const c = pick([
{ i: 'Une maladie touche $P$ d\'une population. Un laboratoire prépare un test qui est positif chez $S$ des malades.', v: 'parmi les tests positifs, au moins $R$ viennent de personnes malades', f: 'personnes non malades', o: 'Combien de personnes **non malades**, au maximum, peuvent avoir un test positif', n: 'personnes', un: 'malades', p: [1, 2, 3, 4, 5, 6] },
{ i: 'Dans une banque, $P$ des paiements sont des fraudes. Un logiciel bloque $S$ des fraudes.', v: 'parmi les paiements bloqués, au moins $R$ soient des fraudes', f: 'paiements normaux', o: 'Combien de paiements **normaux**, au maximum, peuvent être bloqués', n: 'paiements', un: 'fraudes', p: [1, 2, 3, 4] },
{ i: 'Dans une usine, $P$ des pièces ont un défaut. Une caméra rejette $S$ des pièces qui ont un défaut.', v: 'parmi les pièces rejetées, au moins $R$ aient un défaut', f: 'bonnes pièces', o: 'Combien de **bonnes** pièces, au maximum, peuvent être rejetées', n: 'pièces', un: 'pièces avec un défaut', p: [2, 3, 4, 5, 6, 8] }]);
const [p, u, [r, s], N] = cherche(() => [pick(c.p), pick([80, 90, 95, 96]), pick([[2, 3], [3, 4], [3, 5], [4, 5], [9, 10], [5, 6]]), pick([5000, 10000, 20000])], ([a, b, [x, y], n]) => { const V = n * a * b / 1e4, R = V * (y - x) / x; return Number.isInteger(ar(V)) && Number.isInteger(ar(R)) && ar(R) > 12 && tous([R, V, V * x / y, V * (y - x) / y, V * y / x, n * a / 100 * (y - x) / x]); });
const A = N * p / 100, V = ar(A * u / 100), tot = ar(V * s / r), R = ar(tot - V);
return exo({
title: 'Limiter les fausses alertes', skill: 'Retrouver un effectif de faux positifs à partir d\'une probabilité',
statement: `${c.i.replace('$P$', pct(p)).replace('$S$', pct(u))}\n\nOn veut que, ${c.v.replace('$R$', `$${r}$ sur $${s}$`)}. ${c.o}, sur $${nb(N)}$ ${c.n} ?`, answer: rep(R),
hint1: `Compte d'abord, sur $${nb(N)}$ ${c.n}, les alertes justifiées : ce sont les vrais positifs.`, hint2: `Il y a $${nb(V)}$ alertes justifiées. Dans le cas limite, elles représentent $${frac(r, s)}$ de toutes les alertes.`,
solution: `Sur $${nb(N)}$ ${c.n}, il y a $${nb(A)}$ ${c.un}, dont $${dec(u / 100)} \\times ${nb(A)} = ${nb(V)}$ donnent une alerte.\n\nCes $${nb(V)}$ alertes doivent représenter au moins $${frac(r, s)}$ du total. Au maximum, le total est donc $${nb(V)} \\div ${r} \\times ${s} = ${nb(tot)}$.\n\nIl reste $${nb(tot)} - ${nb(V)} = ${nb(R)}$ : au plus $${nb(R)}$ ${c.f}, sur $${nb(N - A)}$. Quand ce que l'on cherche est rare, un bon test doit faire très peu de fausses alertes.`,
fautes: [{ a: dr(V), m: 'C\'est le nombre d\'alertes justifiées. On cherche combien de fausses alertes on peut encore accepter.' }, { a: dr(tot), m: 'C\'est le nombre total d\'alertes. Retire celles qui sont justifiées.' }, { a: [dr(V * (s - r) / s)], m: `Tu as pris une part des alertes justifiées. La part de $${r}$ sur $${s}$ porte sur **toutes** les alertes, justifiées ou non.` }, { a: dr(V * r / s), m: `Les alertes justifiées ne sont pas le total : ce sont elles qui comptent pour $${r}$ sur $${s}$.` }, { a: dr(A * (s - r) / r), m: 'Le test ne repère pas tous les cas. Compte d\'abord ceux qu\'il signale vraiment.' }, { a: dr((N - A) * (s - r) / s), m: 'Tu as pris une part de tous ceux qui ne sont pas concernés. La condition porte sur les alertes seulement.' }].filter((x) => [].concat(x.a).every((y) => !/,\d{3}/.test(y)))
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1TC3"] = "cfb12f";
