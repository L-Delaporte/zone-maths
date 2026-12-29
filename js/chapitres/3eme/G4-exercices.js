// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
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
const polygone = (P, o = {}) => `<polygon points="${P.map((p) => `${R(p[0])},${R(p[1])}`).join(' ')}" ${plein(o)}/>`;
const ligne = (P, o = {}) => `<polyline points="${P.map((p) => `${R(p[0])},${R(p[1])}`).join(' ')}" fill="none" stroke="${o.c || C.encre}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
const cercle = (x, y, r, o = {}) => `<circle cx="${R(x)}" cy="${R(y)}" r="${R(r)}" ${plein(o)}/>`;
const ellipse = (x, y, rx, ry, o = {}) => `<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(rx)}" ry="${R(ry)}" ${plein(o)}/>`;
const point = (P, c = C.encre) => `<circle cx="${R(P[0])}" cy="${R(P[1])}" r="3.6" fill="${c}"/>`;
const milieu = (...P) => [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
const vers = (A, B, d) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return [A[0] + (B[0] - A[0]) * d / l, A[1] + (B[1] - A[1]) * d / l]; };
const long = (s, t = 14) => String(s).replace(/<[^>]*>/g, '').length * t * 0.56;
const droit = (S, A, B, o = {}) => { const p = vers(S, A, 12), q = vers(S, B, 12); return ligne([p, [p[0] + q[0] - S[0], p[1] + q[1] - S[1]], q], Object.assign({ c: C.rouge, w: 1.8 }, o)); };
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
const cache = { d: '5 4', w: 1.5, c: C.gris };
const pave = (n, a = 6, b = 4, c = 3) => {
const k = 150 / Math.max(a, c * 1.2, b), W = a * k, H = c * k, d = Math.max(22, b * k * 0.42), P = (x, y, z) => [x * W + z * d * 0.87, H - y * H - z * d * 0.5];
const t = (p, q, o) => L(p[0], p[1], q[0], q[1], o), dit = [];
let s = polygone([P(0, 0, 0), P(1, 0, 0), P(1, 1, 0), P(0, 1, 0)], { fond: C.bleu, f: 0.12 }) + polygone([P(1, 0, 0), P(1, 0, 1), P(1, 1, 1), P(1, 1, 0)], { fond: C.bleu, f: 0.22 }) + polygone([P(0, 1, 0), P(1, 1, 0), P(1, 1, 1), P(0, 1, 1)], { fond: C.bleu, f: 0.06 });
s += t(P(0, 0, 0), P(0, 0, 1), cache) + t(P(0, 0, 1), P(1, 0, 1), cache) + t(P(0, 0, 1), P(0, 1, 1), cache);
if (n.L) { s += T(W / 2, H + 18, n.L); dit.push(`longueur ${n.L}`); }
if (n.l) { const M = milieu(P(1, 0, 0), P(1, 0, 1)); s += T(M[0] + 8, M[1] + 14, n.l, { a: 'start' }); dit.push(`profondeur ${n.l}`); }
if (n.h) { s += T(-8, H / 2 + 5, n.h, { a: 'end' }); dit.push(`hauteur ${n.h}`); }
return fig(n.dit || `Pavé droit : ${dit.join(', ')}.`, s);
};
const cylindre = (n, r = 3, h = 6) => {
const k = 120 / Math.max(h, 2 * r), a = r * k, H = h * k, e = a * 0.3;
const s = rect(-a, 0, 2 * a, H, { fond: C.bleu, f: 0.1, w: 0 }) + `<path d="M ${R(-a)} ${R(H)} A ${R(a)} ${R(e)} 0 0 0 ${R(a)} ${R(H)}" fill="none" stroke="${C.encre}" stroke-width="2"/><path d="M ${R(-a)} ${R(H)} A ${R(a)} ${R(e)} 0 0 1 ${R(a)} ${R(H)}" fill="none" stroke="${C.gris}" stroke-width="1.5" stroke-dasharray="5 4"/>` + L(0, H + e, 0, H + e, { w: 0.1 }) + ellipse(0, 0, a, e, { fond: C.bleu, f: 0.2 }) + L(-a, 0, -a, H) + L(a, 0, a, H)
+ (n.r ? L(0, 0, a, 0, { c: C.rouge }) + point([0, 0]) + T(a / 2, -6, n.r, { c: C.rouge, h: 1 }) : '') + (n.h ? T(a + 10, H / 2 + 5, n.h, { a: 'start' }) : '');
return fig(n.dit || `Cylindre${n.r ? `, rayon ${n.r}` : ''}${n.h ? `, hauteur ${n.h}` : ''}.`, s);
};
const cone = (n, r = 3, h = 6) => {
const k = 130 / Math.max(h, 2 * r), a = r * k, H = h * k, e = a * 0.28;
const s = polygone([[-a, H], [0, 0], [a, H]], { fond: C.bleu, f: 0.1, w: 0 }) + `<path d="M ${R(-a)} ${R(H)} A ${R(a)} ${R(e)} 0 0 0 ${R(a)} ${R(H)}" fill="${C.bleu}" fill-opacity="0.1" stroke="${C.encre}" stroke-width="2"/><path d="M ${R(-a)} ${R(H)} A ${R(a)} ${R(e)} 0 0 1 ${R(a)} ${R(H)}" fill="none" stroke="${C.gris}" stroke-width="1.5" stroke-dasharray="5 4"/>` + L(0, H + e, 0, H + e, { w: 0.1 }) + L(0, 0, -a, H) + L(0, 0, a, H)
+ (n.h ? L(0, 0, 0, H, Object.assign({}, cache, { c: C.vert })) + T(-6, H * 0.62, n.h, { a: 'end', c: C.vert, h: 1 }) : '') + (n.r ? L(0, H, a, H, { c: C.rouge }) + T(a / 2, H - 6, n.r, { c: C.rouge, h: 1 }) : '') + (n.g ? T(a / 2 + 12, H / 2, n.g, { a: 'start' }) : '');
return fig(n.dit || `Cône${n.r ? `, rayon de la base ${n.r}` : ''}${n.h ? `, hauteur ${n.h}` : ''}${n.g ? `, génératrice ${n.g}` : ''}.`, s);
};
const pyramide = (n) => {
const A = [0, 130], B = [130, 130], D = [48, 92], E = [178, 92], O = milieu(A, E), S = [O[0], 0], t = (p, q, o) => L(p[0], p[1], q[0], q[1], o);
const s = polygone([S, A, B], { fond: C.bleu, f: 0.12 }) + polygone([S, B, E], { fond: C.bleu, f: 0.22 }) + t(A, D, cache) + t(D, E, cache) + t(S, D, cache) + (n.h ? t(S, O, { d: '5 4', w: 1.6, c: C.vert }) + T(O[0] - 6, 66, n.h, { a: 'end', c: C.vert, h: 1 }) : '') + (n.a ? T(65, 148, n.a) : '') + (n.b ? T(160, 124, n.b, { a: 'start' }) : '') + T(S[0], -7, 'S', { g: 700 });
return fig(n.dit || `Pyramide de sommet S à base rectangulaire${n.a ? `, côté de la base ${n.a}` : ''}${n.b ? `, autre côté ${n.b}` : ''}${n.h ? `, hauteur ${n.h}` : ''}.`, s);
};
const boule = (n) => fig(n.dit || `Boule${n.r ? ` de rayon ${n.r}` : ''}.`, cercle(0, 0, 62, { fond: C.bleu, f: 0.12 }) + ellipse(0, 0, 62, 17, { d: '5 4', w: 1.4, c: C.gris }) + point([0, 0]) + T(-13, 5, 'O', { g: 700 }) + (n.r ? L(0, 0, 62, 0, { c: C.rouge }) + T(32, -7, n.r, { c: C.rouge, h: 1 }) : ''));
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
atelierSolides: { pave, cylindre, cone, pyramide, boule }
});
})();
window.MathsGenerators.registerCollege({
generateG4(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const f = (x, d = 6) => this._h3b_f(x, d);
const H2F = "Rappel : aire d'une sphère de rayon $R$ : $\\mathcal{A} = 4\\pi R^2$ ; volume d'une boule de rayon $R$ : $\\mathcal{V} = \\frac{4}{3}\\pi R^3$.";
const H2S = "Rappel : quand un plan coupe une sphère de centre $O$ et de rayon $R$, à la distance $OH$ du centre, la section est un cercle de centre $H$ ; pour tout point $M$ de ce cercle, le triangle $OHM$ est rectangle en $H$.";
const H2G = "Rappel : la latitude se mesure de 0° à 90° vers le Nord ou le Sud à partir de l'équateur ; la longitude de 0° à 180° vers l'Est ou l'Ouest à partir du méridien de Greenwich. On écrit (latitude ; longitude).";
const geo = (la, lo) => `(${Math.abs(la)}° ${la >= 0 ? 'N' : 'S'} ; ${Math.abs(lo)}° ${lo >= 0 ? 'E' : 'O'})`;
const aireSph = () => {
const D = Math.random() < 0.4; const R = this.randInt(3, 15); const n = 4 * R * R;
return this._h3b_mk({
title: "Aire d'une sphère (valeur exacte)",
statement: `Une sphère a ${D ? `un diamètre de $${2 * R}\\text{ cm}$` : `un rayon de $${R}\\text{ cm}$`}. On rappelle que l'aire d'une sphère de rayon $R$ est $4\\pi R^2$.\n**Son aire s'écrit $n\\pi\\text{ cm}^2$. Donner le nombre $n$.**`,
answer: String(n),
hint1: D ? "La formule utilise le rayon : commence par le déduire du diamètre." : "Remplace $R$ par sa valeur dans la formule ; ne remplace pas $\\pi$ par une valeur approchée.",
hint2: `Ici $R = ${R}$ : calcule $R^2$, puis multiplie par $4$ ; garde $\\pi$ sans le remplacer.`,
solution: `${D ? `Le rayon est la moitié du diamètre : $R = ${R}\\text{ cm}$.\n` : ''}$$\\mathcal{A} = 4\\pi R^2 = 4 \\times \\pi \\times ${R}^2 = ${n}\\pi$$\nL'aire vaut $${n}\\pi\\text{ cm}^2$, donc $n = ${n}$.`,
_v: { k: 'G4.aireSph', R }
});
};
const volBoule = (hard) => () => {
const R = hard ? this.randChoice([2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20, 22]) : this.randChoice([6, 9, 12, 15, 18, 21, 24, 30]);
const D = Math.random() < (hard ? 0.6 : 0.4);
const num = 4 * R ** 3; const ans = this.fracAnswer(num, 3);
return this._h3b_mk({
title: hard ? "Volume d'une boule (valeur exacte fractionnaire)" : "Volume d'une boule (valeur exacte)",
statement: `Une boule a ${D ? `un diamètre de $${2 * R}\\text{ cm}$` : `un rayon de $${R}\\text{ cm}$`}.\n**Son volume s'écrit $n\\pi\\text{ cm}^3$. Donner le nombre $n$${hard ? ' (sous forme de fraction irréductible si nécessaire)' : ''}.**`,
answer: ans,
hint1: `${D ? 'Calcule d\'abord le rayon. ' : ''}Calcule le cube du rayon, puis multiplie par $\\frac{4}{3}$ ; garde $\\pi$ tel quel.`,
hint2: H2F.split(' ; ')[1].replace(/^v/, 'Rappel : v'),
solution: `${D ? `Le rayon vaut $R = ${R}\\text{ cm}$.\n` : ''}$$\\mathcal{V} = \\frac{4}{3}\\pi R^3 = \\frac{4}{3} \\times \\pi \\times ${R}^3 = \\frac{4 \\times ${R ** 3}}{3}\\pi = ${num % 3 === 0 ? num / 3 : `\\frac{${num}}{3}`}\\pi$$\nDonc $n = ${num % 3 === 0 ? num / 3 : `\\frac{${num}}{3}`}$.`,
_v: { k: 'G4.volBoule', R }
});
};
const vocab = () => {
const d = f(this.randChoice([2, 3, 4, 5, 6, 7, 8, 10, 12, 1.5, 2.5])); const O = this.randChoice(['O', 'A', 'I', 'K']);
const items = {
sphObj: [`${this.randChoice(["L'enveloppe d'une balle de ping-pong", "La surface d'un ballon de baudruche gonflé", "La paroi d'une bulle de savon", 'La surface de la Terre (modélisée)'])} (on ne s'intéresse qu'à la surface) correspond à`, 'une sphère'],
bouleObj: [`${this.randChoice(['Une bille en acier, pleine,', 'Un boulet de canon, plein,', 'Un grêlon bien rond', 'Une orange (avec sa pulpe)'])} correspond à`, 'une boule'],
secS: ["La section d'une sphère par un plan qui la coupe (sans lui être tangent) est", 'un cercle'],
secB: ["La section d'une boule par un plan qui la coupe (sans lui être tangent) est", 'un disque'],
espEx: [`L'ensemble des points de l'espace situés à exactement $${d}\\text{ cm}$ d'un point $${O}$ est`, 'une sphère'],
espLe: [`L'ensemble des points de l'espace situés à $${d}\\text{ cm}$ ou moins d'un point $${O}$ est`, 'une boule'],
planEx: [`Dans un plan, l'ensemble des points situés à exactement $${d}\\text{ cm}$ d'un point $${O}$ est`, 'un cercle'],
planLe: [`Dans un plan, l'ensemble des points situés à $${d}\\text{ cm}$ ou moins d'un point $${O}$ est`, 'un disque']
};
const i = this.randChoice(Object.keys(items)); const [st, good] = items[i];
return this._h3b_mk({
title: 'Sphère ou boule ? Cercle ou disque ?', type: 'mcq',
statement: `**Compléter :** ${st} …`,
options: [good, ...['une sphère', 'une boule', 'un cercle', 'un disque'].filter(o => o !== good)],
hint1: "Demande-toi s'il s'agit d'un objet de l'espace ou d'une figure plane, puis s'il est « creux » (une surface ou une ligne) ou « plein ».",
hint2: "Rappel : la sphère (surface) et la boule (solide plein) sont dans l'espace ; le cercle (ligne) et le disque (surface pleine) sont dans un plan. Un plan coupe une sphère selon un cercle et une boule selon un disque.",
solution: `${st} **${good}**.\nSphère = surface « creuse » de l'espace ; boule = solide plein ; cercle = ligne d'un plan ; disque = surface plane pleine délimitée par un cercle.`,
_v: { k: 'G4.vocab', i }
});
};
const lireGeo = () => {
let la, lo; do { la = this.randChoice([-60, -30, 30, 60]); lo = this.randChoice([-150, -120, -90, -60, -30, 30, 60, 90, 120, 150]); } while (Math.abs(la) === Math.abs(lo));
const good = geo(la, lo);
const opts = [good, geo(-la, lo), geo(la, -lo), `(${Math.abs(lo)}° ${la >= 0 ? 'N' : 'S'} ; ${Math.abs(la)}° ${lo >= 0 ? 'E' : 'O'})`];
return this._h3b_mk({
title: 'Lire la latitude et la longitude', type: 'mcq',
statement: `${this._h3b_figPlani(la, lo)}Sur ce planisphère, les parallèles et les méridiens sont tracés tous les 30°.\n**Quelles sont les coordonnées géographiques du point $M$ ?**`,
options: opts,
hint1: "Repère d'abord la position de $M$ par rapport à l'équateur (Nord ou Sud ?), puis par rapport au méridien de Greenwich (Est ou Ouest ?).",
hint2: H2G,
solution: `$M$ est ${la > 0 ? 'au-dessus' : 'au-dessous'} de l'équateur, sur le parallèle ${Math.abs(la)}° ${la > 0 ? 'Nord' : 'Sud'} : sa latitude est ${Math.abs(la)}° ${la > 0 ? 'N' : 'S'}.\n$M$ est ${lo > 0 ? 'à droite (Est)' : 'à gauche (Ouest)'} du méridien de Greenwich, sur le méridien ${Math.abs(lo)}° : sa longitude est ${Math.abs(lo)}° ${lo > 0 ? 'E' : 'O'}.\nCoordonnées : ${good}.`,
_v: { k: 'G4.lireGeo', la, lo }
});
};
const arrondi = () => {
const mode = this.randChoice(['aire', 'vol']), A = mode === 'aire';
const [nom, lo, hi] = Math.random() < 0.5 ? [A ? 'Une sphère' : 'Une boule', 3, 24] : this.randChoice(A ? [['Un ballon', 18, 25], ['Un globe terrestre', 20, 40], ['Une bulle de savon', 3, 10]] : [['Une orange bien ronde', 6, 10], ['Une boule de pétanque', 7, 8], ['Une balle de tennis', 6.5, 6.8], ['Une pastèque bien ronde', 18, 26]]);
const D = lo % 1 || hi - lo < 2 ? this.randInt(lo * 10, hi * 10) / 10 : this.randInt(lo, hi), R = D / 2, donneD = !/^Une (?:sphère|boule)$/.test(nom) || Math.random() < 0.4;
const v = A ? 4 * Math.PI * R * R : 4 / 3 * Math.PI * R ** 3;
if (this._h3b_edge(v, 0) || R === 2 || R === 3) return arrondi();
return this._h3b_mk({
title: A ? "Aire d'une sphère (valeur arrondie)" : "Volume d'une boule (valeur arrondie)",
statement: `${nom} a un ${donneD ? `diamètre de $${f(D)}` : `rayon de $${f(R)}`}\\text{ cm}$.${A ? " On rappelle que l'aire d'une sphère de rayon $R$ est $4\\pi R^2$." : ''}\n**Calculer ${A ? 'son aire, en $\\text{cm}^2$' : 'son volume, en $\\text{cm}^3$'}, arrondi${A ? 'e' : ''} à l'unité.**`,
answer: String(Math.round(v)),
hint1: `${donneD ? 'La formule utilise le rayon : commence par le trouver. ' : ''}${A ? "Applique la formule de l'aire avec le carré du rayon" : 'Applique la formule du volume avec le cube du rayon'}, puis utilise la touche $\\pi$ de la calculatrice.`,
hint2: A ? `Ici $\\mathcal{A} = 4 \\times \\pi \\times ${f(R)}^2$ : tape ce calcul à la calculatrice, puis arrondis.` : H2F.split(' ; ')[1].replace(/^v/, 'Rappel : v'),
solution: `${donneD ? `Le rayon est la moitié du diamètre : $R = ${f(R)}\\text{ cm}$.\n` : ''}${A ? `$$\\mathcal{A} = 4\\pi R^2 = 4 \\times \\pi \\times ${f(R)}^2 = ${f(4 * R * R)}\\pi \\approx ${Math.round(v)}$$\nL'aire est d'environ $${Math.round(v)}\\text{ cm}^2$.` : `$$\\mathcal{V} = \\frac{4}{3}\\pi R^3 = \\frac{4}{3} \\times \\pi \\times ${f(R)}^3 \\approx ${Math.round(v)}$$\nLe volume est d'environ $${Math.round(v)}\\text{ cm}^3$.`}`,
_v: { k: 'G4.arrondi', mode, R }
});
};
const sectionR = () => {
const [x, y, R] = this.randChoice(this._h3b_triples(41, false)), [d, r] = Math.random() < 0.5 ? [x, y] : [y, x], eau = R >= 10 && R <= 26 && Math.random() < 0.5;
return this._h3b_mk({
title: "Section d'une sphère : rayon du cercle",
statement: `${this._h3b_figSphere({ OM: `R = ${R} cm`, OH: `${d} cm`, HM: '? cm' })}${eau ? `Un aquarium a la forme d'une sphère de centre $O$ et de rayon $${R}\\text{ cm}$. La surface de l'eau est à $${d}\\text{ cm}$ au-dessus du centre : $OH = ${d}\\text{ cm}$. Le bord de l'eau est un cercle de centre $H$ ; $M$ est un point de ce cercle.\n**Calculer le rayon $HM$ de ce cercle, en cm.**` : `Une sphère de centre $O$ et de rayon $${R}\\text{ cm}$ est coupée par un plan situé à $${d}\\text{ cm}$ du centre : $OH = ${d}\\text{ cm}$. La section est un cercle de centre $H$ ; $M$ est un point de ce cercle.\n**Calculer le rayon $HM$ du cercle de section, en cm.**`}`,
answer: String(r),
hint1: "Le triangle $OHM$ est rectangle en $H$ ; son hypoténuse est un rayon de la sphère.",
hint2: H2S,
solution: `Le triangle $OHM$ est rectangle en $H$ et $OM = ${R}\\text{ cm}$ (rayon de la sphère). D'après le théorème de Pythagore :\n$$HM^2 = OM^2 - OH^2 = ${R}^2 - ${d}^2 = ${R * R} - ${d * d} = ${r * r}$$\n$$HM = \\sqrt{${r * r}} = ${r}$$\n${eau ? 'Le bord de l\'eau est un cercle de rayon' : 'Le cercle de section a un rayon de'} $${r}\\text{ cm}$.`,
_v: { k: 'G4.sectionR', R, d }
});
};
const latDiff = () => {
const l1 = this.randInt(5, 70); const south = Math.random() < 0.6; const l2 = south ? -this.randInt(5, 54) : this.randInt(5, 70, [l1]);
const lo = this.randInt(1, 170) * (Math.random() < 0.5 ? 1 : -1);
const dlt = Math.abs(l1 - l2);
if ([90, 100, 180].includes(dlt)) return latDiff();
const lof = `${Math.abs(lo)}° ${lo > 0 ? 'E' : 'O'}`;
return this._h3b_mk({
title: 'Repérage terrestre : écart de latitude',
statement: `Deux villes sont situées sur le même méridien : $A$ a pour coordonnées (${l1}° N ; ${lof}) et $B$ a pour coordonnées (${Math.abs(l2)}° ${l2 > 0 ? 'N' : 'S'} ; ${lof}).\n**Quel est l'écart de latitude entre ces deux villes, en degrés ?**`,
answer: String(dlt),
hint1: south ? "Les deux villes sont de part et d'autre de l'équateur : les deux angles s'ajoutent." : "Les deux villes sont dans le même hémisphère : on calcule la différence des latitudes.",
hint2: H2G,
solution: south ? `$A$ est à ${l1}° au nord de l'équateur et $B$ à ${-l2}° au sud : l'écart est $${l1} + ${-l2} = ${dlt}$ degrés.` : `$A$ et $B$ sont toutes deux dans l'hémisphère Nord : l'écart est $${Math.max(l1, l2)} - ${Math.min(l1, l2)} = ${dlt}$ degrés.`,
_v: { k: 'G4.latDiff', l1, l2 }
});
};
const sectionAire = () => {
const tr = this.randChoice(this._h3b_triples(41, false)), sw = Math.random() < 0.5;
const d = sw ? tr[0] : tr[1], r = sw ? tr[1] : tr[0], R = tr[2];
return this._h3b_mk({
title: "Section d'une boule : aire du disque",
statement: `${this._h3b_figSphere({ OM: `${R} cm`, OH: `${d} cm` })}Une boule de centre $O$ et de rayon $${R}\\text{ cm}$ est coupée par un plan situé à $${d}\\text{ cm}$ du centre. La section est un disque de centre $H$ ($OH = ${d}\\text{ cm}$).\n**L'aire de cette section s'écrit $n\\pi\\text{ cm}^2$ : donner $n$.**`,
answer: String(r * r),
hint1: "Il faut le rayon $HM$ du disque (triangle $OHM$ rectangle en $H$) ; l'aire d'un disque s'exprime avec le carré de son rayon.",
hint2: H2S + " Aire d'un disque de rayon $r$ : $\\pi r^2$.",
solution: `Étape 1 : $OHM$ est rectangle en $H$ ; d'après le théorème de Pythagore, $HM^2 = OM^2 - OH^2 = ${R}^2 - ${d}^2 = ${R * R} - ${d * d} = ${r * r}$.\nÉtape 2 : aire du disque $= \\pi \\times HM^2 = ${r * r}\\pi$.\nDonc $n = ${r * r}$.`,
_v: { k: 'G4.sectionAire', R, d }
});
};
const sectionDist = () => {
const tr = this.randChoice(this._h3b_triples(41, false)), sw = Math.random() < 0.5;
const d = sw ? tr[0] : tr[1], r = sw ? tr[1] : tr[0], R = tr[2];
return this._h3b_mk({
title: "Section d'une sphère : distance du plan au centre",
statement: `${this._h3b_figSphere({ OM: `${R} cm`, HM: `${r} cm`, OH: '? cm' })}Une sphère de centre $O$ et de rayon $${R}\\text{ cm}$ est coupée par un plan selon un cercle de centre $H$ et de rayon $${r}\\text{ cm}$ ($M$ est un point de ce cercle).\n**À quelle distance $OH$ du centre se trouve le plan, en cm ?**`,
answer: String(d),
hint1: "Dans le triangle $OHM$ rectangle en $H$, tu connais l'hypoténuse et un côté de l'angle droit.",
hint2: H2S,
solution: `Le triangle $OHM$ est rectangle en $H$ avec $OM = ${R}$ et $HM = ${r}$. D'après le théorème de Pythagore :\n$$OH^2 = OM^2 - HM^2 = ${R}^2 - ${r}^2 = ${R * R} - ${r * r} = ${d * d}$$\nDonc $OH = ${d}\\text{ cm}$.`,
_v: { k: 'G4.sectionDist', R, r }
});
};
const litres = () => {
const D = this.randChoice([20, 24, 30, 36, 40, 50, 60]); const R = D / 2;
const Vc = 4 / 3 * Math.PI * R ** 3; const L = Vc / 1000;
if (this._h3b_edge(L, 1)) return litres();
const obj = this.randChoice(['un aquarium sphérique', 'une boule à neige géante', 'un ballon de baudruche gonflé']);
return this._h3b_mk({
title: 'Volume d\'une boule en litres',
statement: `On modélise ${obj} par une boule de diamètre $${D}\\text{ cm}$.\n**Quel est son volume, en litres, arrondi au dixième ?** (rappel : $1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$)`,
answer: this._h3b_num(L, 1),
hint1: "Commence par le rayon, calcule le volume en $\\text{cm}^3$, puis convertis en litres.",
hint2: H2F.split(' ; ')[1].replace(/^v/, 'Rappel : v'),
solution: `Étape 1 : rayon $R = ${R}\\text{ cm}$.\nÉtape 2 : $\\mathcal{V} = \\frac{4}{3} \\times \\pi \\times ${R}^3 \\approx ${f(+Vc.toFixed(1))}\\text{ cm}^3$.\nÉtape 3 : on divise par $1\\,000$ : $\\mathcal{V} \\approx ${f(+L.toFixed(1))}\\text{ L}$.`,
_v: { k: 'G4.litres', D }
});
};
const ratioR = () => {
const [R1, R2] = this.randChoice([[2, 6], [3, 9], [4, 6], [6, 9], [5, 10], [10, 5], [8, 4], [6, 3], [4, 10], [10, 4], [8, 12], [4, 2], [2, 8], [5, 15], [10, 25]]);
const k = R2 / R1; const what = this.randChoice(['aire', 'vol']);
const m = what === 'aire' ? k * k : k ** 3;
const entier = Number.isInteger(+m.toFixed(6));
return this._h3b_mk({
title: 'Effet du rayon sur l\'aire ou le volume',
statement: `Le rayon d'une ${what === 'aire' ? 'sphère' : 'boule'} passe de $${R1}\\text{ cm}$ à $${R2}\\text{ cm}$.${what === 'aire' ? " On rappelle que l'aire d'une sphère de rayon $R$ est $4\\pi R^2$." : ''}\n**Par quel nombre ${what === 'aire' ? 'son aire est-elle multipliée' : 'son volume est-il multiplié'} ?**${entier ? '' : ' (réponse sous forme décimale)'}`,
answer: this._h3b_num(m, 6),
hint1: `Cherche d'abord le nombre $k$ par lequel le rayon est multiplié (nouveau rayon divisé par ancien rayon). Dans la formule ${what === 'aire' ? "de l'aire, le rayon apparaît au carré" : 'du volume, le rayon apparaît au cube'}.`,
hint2: "Rappel : quand les longueurs sont multipliées par $k$, les aires sont multipliées par $k^2$ et les volumes par $k^3$.",
solution: `Le rayon est multiplié par $k = \\frac{${R2}}{${R1}} = ${f(k)}$ ; ${what === 'aire' ? `l'aire $4\\pi R^2$ est multipliée par $${f(k)}^2 = ${f(m)}$` : `le volume $\\frac{4}{3}\\pi R^3$ est multiplié par $${f(k)}^3 = ${f(m)}$`}.`,
_v: { k: 'G4.ratioR', kk: k, what }
});
};
const antipode = () => {
const la = this.randChoice([10, 20, 30, 40, 45, 50, 60]) * (Math.random() < 0.5 ? 1 : -1);
const lo = this.randChoice([10, 20, 30, 40, 50, 60, 70, 100, 120, 135, 150]) * (Math.random() < 0.5 ? 1 : -1);
const alo = (180 - Math.abs(lo)) * (lo > 0 ? -1 : 1);
const good = geo(-la, alo);
const opts = [good, geo(-la, lo), geo(la, alo), geo(-la, -lo)];
return this._h3b_mk({
title: 'Défi : le point diamétralement opposé', type: 'mcq',
statement: `Le point $P$ de la surface terrestre a pour coordonnées ${geo(la, lo)}. On perce la Terre en ligne droite en passant par son centre $O$ : on ressort au point $Q$ diamétralement opposé à $P$.\n**Quelles sont les coordonnées de $Q$ ?**`,
options: opts,
hint1: "Le centre $O$ est le milieu de $[PQ]$ : $Q$ est dans l'autre hémisphère (latitude) et sur le demi-méridien « en face » (les deux longitudes totalisent un demi-tour).",
hint2: H2G,
solution: `Par la symétrie de centre $O$ : la latitude garde la même mesure mais change d'hémisphère : ${Math.abs(la)}° ${la > 0 ? 'S' : 'N'}.\nLe méridien de $Q$ est le prolongement de celui de $P$ de l'autre côté de l'axe des pôles : $180 - ${Math.abs(lo)} = ${180 - Math.abs(lo)}$, côté ${lo > 0 ? 'Ouest' : 'Est'}.\nDonc $Q$ ${good}.`,
_v: { k: 'G4.antipode', la, lo }
});
};
const composite = () => {
const R = this.randChoice([6, 9, 12]); const h = this.randChoice([5, 8, 10, 12, 15, 20]);
const n = R * R * h + 2 * R ** 3 / 3;
return this._h3b_mk({
title: 'Problème type brevet : volume d\'un solide composé',
statement: `Un silo à grain est formé d'un cylindre de rayon $${R}\\text{ m}$ et de hauteur $${h}\\text{ m}$, surmonté d'une demi-boule de même rayon.\n**Son volume total s'écrit $n\\pi\\text{ m}^3$ : donner $n$.**`,
answer: String(n),
hint1: "Additionne le volume du cylindre et le volume de la demi-boule (la moitié du volume de la boule entière), en gardant $\\pi$ en facteur.",
hint2: "Rappels : volume d'un cylindre $\\pi R^2 h$ ; " + H2F.split(' ; ')[1],
solution: `Étape 1 : cylindre : $\\pi \\times ${R}^2 \\times ${h} = ${R * R * h}\\pi$.\nÉtape 2 : demi-boule : $\\frac{1}{2} \\times \\frac{4}{3} \\times \\pi \\times ${R}^3 = ${2 * R ** 3 / 3}\\pi$.\nÉtape 3 : total : $${R * R * h}\\pi + ${2 * R ** 3 / 3}\\pi = ${n}\\pi$.\nDonc $n = ${n}$.`,
_v: { k: 'G4.composite', R, h }
});
};
const meridien = () => {
const back = Math.random() < 0.4, lat = Math.random() < 0.5, mil = (x) => this.formatThousands(x);
const d9 = lat ? 9 * this.randInt(1, back ? 7 : 12, [5]) : 4.5 * this.randInt(2, 28, [10]), dist = 1000 * d9 / 9, TERRE = "On modélise la Terre par une boule ; un méridien complet (grand cercle passant par les pôles) mesure $40\\,000\\text{ km}$.";
if (back) {
const F = this._h3b_fautes(d9, [[d9 / 2, 'As-tu compté $180$ degrés pour un tour complet ? Relis à quel angle correspondent les $40\\,000$ km.'], [40000 / dist, 'C\'est le nombre de fois que la distance tient dans un tour. Il reste à trouver l\'angle.'], [dist / 40000, 'C\'est la fraction du tour. Il reste à trouver l\'angle qui lui correspond.'], [d9 < 90 ? 90 - d9 : -1, 'As-tu compté l\'angle à partir du pôle ? Il se mesure ici entre les deux villes, au centre de la Terre.'], [+(dist / 111).toFixed(2), 'As-tu pris une valeur arrondie pour un degré ? Calcule avec la fraction de tour, sans arrondir.']]);
return this._h3b_mk({
title: "Problème type brevet : écart de latitude d'après une distance",
statement: lat ? `${TERRE} Une ville $A$ est sur l'équateur. Une ville $B$ est sur le même méridien, $${mil(dist)}\\text{ km}$ plus au ${this.randChoice(['nord', 'sud'])}.\n**Quelle est la latitude de $B$, en degrés ?** *(Donner seulement le nombre.)*`
: `${TERRE} Deux villes du même méridien sont distantes de $${mil(dist)}\\text{ km}$ le long de ce méridien.\n**Quel est leur écart de latitude, en degrés ?**`,
answer: String(d9), fautes: F,
hint1: `${lat ? 'La latitude se compte à partir de l\'équateur. ' : ''}La longueur d'un arc de cercle est proportionnelle à l'angle au centre : un tour complet correspond à $360^\\circ$.`,
hint2: `Quelle fraction des $40\\,000\\text{ km}$ la distance de $${mil(dist)}\\text{ km}$ représente-t-elle ? Prends la même fraction de $360^\\circ$.`,
solution: `Proportionnalité : $40\\,000\\text{ km} \\leftrightarrow 360^\\circ$. L'arc de $${mil(dist)}$ km correspond à $\\frac{${mil(dist)} \\times 360}{40\\,000} = ${f(d9)}$ degrés.${lat ? `\nL'équateur a pour latitude $0^\\circ$ : la latitude de $B$ est donc de $${f(d9)}$ degrés.` : ''}`,
_v: { k: 'G4.meridien', d9, back }
});
}
let l1 = 0, l2 = 0;
if (lat) do { l1 = this.randInt(5, 68); l2 = Math.random() < 0.5 ? l1 - d9 : d9 - l1; } while (l2 < 5 || l2 > 68 || l2 === l1);
const meme = l1 - l2 === d9, [n1, n2] = Math.random() < 0.5 ? [l1, l2] : [l2, l1], h1 = this.randChoice(['N', 'S']), h2 = meme ? h1 : h1 === 'N' ? 'S' : 'N';
return this._h3b_mk({
title: 'Problème type brevet : distance le long d\'un méridien',
statement: `${TERRE} Deux villes sont situées sur le même méridien, ${lat ? `aux latitudes ${n1}° ${h1} et ${n2}° ${h2}` : `avec un écart de latitude de $${f(d9)}^\\circ$`}.\n**Quelle distance, en km, les sépare le long de ce méridien ?**`,
answer: String(dist),
fautes: this._h3b_fautes(dist, [...(lat ? [[Math.round(1000 * (meme ? l1 + l2 : Math.abs(l1 - l2)) / 9), 'Vérifie l\'écart de latitude : les deux villes sont-elles du même côté de l\'équateur ?'], [+(1000 * (meme ? l1 + l2 : Math.abs(l1 - l2)) / 9).toFixed(1), 'Vérifie l\'écart de latitude : les deux villes sont-elles du même côté de l\'équateur ?'], [d9, 'C\'est un angle, en degrés. Quelle distance représente-t-il sur le méridien ?']] : []), [2 * dist, 'As-tu compté $180$ degrés pour un tour complet ? Relis à quel angle correspondent les $40\\,000$ km.'], [111 * d9, 'As-tu pris une valeur arrondie pour un degré ? Calcule avec la fraction de tour, sans arrondir.'], [40000 * d9, 'Le résultat dépasse le tour de la Terre. Quelle fraction du tour l\'angle représente-t-il ?'], [Math.round(40000 / d9), 'As-tu divisé par l\'angle ? Plus l\'angle est grand, plus la distance est grande.']]),
hint1: `${lat ? 'Cherche d\'abord l\'écart de latitude, en degrés. ' : ''}La longueur d'un arc de cercle est proportionnelle à l'angle au centre : un tour complet correspond à $360^\\circ$.`,
hint2: lat ? `La latitude se compte à partir de l'équateur. Fais un schéma : faut-il ajouter ou soustraire les deux angles ? Prends ensuite la même fraction de $40\\,000\\text{ km}$ que de $360^\\circ$.` : `Quelle fraction d'un tour complet un angle de $${f(d9)}^\\circ$ représente-t-il ? Prends la même fraction de $40\\,000\\text{ km}$.`,
solution: `${lat ? `Les deux villes sont ${meme ? `du même côté de l'équateur : l'écart est $${l1} - ${l2} = ${d9}$` : `de part et d'autre de l'équateur : l'écart est $${n1} + ${n2} = ${d9}$`} degrés.\n` : ''}Proportionnalité : $360^\\circ \\leftrightarrow 40\\,000\\text{ km}$. Distance $= \\frac{${f(d9)}}{360} \\times 40\\,000 = ${mil(dist)}$ km.`,
_v: { k: 'G4.meridien', d9, back }
});
};
const tube = () => {
const [sorte, DD, NN] = this.randChoice([['balles de tennis', [6.5, 6.6, 6.7], [3, 4]], ['balles de ping-pong', [4], [3, 5, 6]], ['balles de golf', [4.3], [2, 3, 4]], ['balles de squash', [4], [2, 4]], ['balles de jonglage', [6, 6.5, 7, 7.5], [3, 4, 5]], ['balles en mousse', [5, 7, 8, 9], [2, 3, 4]], ['balles rebondissantes', [2.5, 3, 3.5, 4.5], [4, 5, 6]]]);
const n = this.randChoice(NN), D = this.randChoice(DD), R = D / 2;
const Vcyl = Math.PI * R * R * n * D, Vb = n * 4 / 3 * Math.PI * R ** 3; const air = Vcyl - Vb;
if (this._h3b_edge(air, 0)) return tube();
return this._h3b_mk({
title: 'Problème type brevet : balles dans un tube',
statement: `Un tube cylindrique contient exactement ${n} ${sorte} de diamètre $${f(D)}\\text{ cm}$ empilées : le diamètre intérieur du tube est égal à celui des balles et sa hauteur vaut ${n} diamètres.\n**Quel est le volume d'air restant dans le tube, en $\\text{cm}^3$, arrondi à l'unité ?**`,
answer: String(Math.round(air)),
hint1: "Calcule le volume intérieur du tube (rayon et hauteur à déduire du diamètre des balles), puis soustrais le volume total des balles.",
hint2: "Rappels : volume d'un cylindre $\\pi R^2 h$ ; " + H2F.split(' ; ')[1],
solution: `Étape 1 : rayon $R = ${f(R)}\\text{ cm}$, hauteur du tube $h = ${n} \\times ${f(D)} = ${f(n * D)}\\text{ cm}$ ; $\\mathcal{V}_{\\text{tube}} = \\pi \\times ${f(R)}^2 \\times ${f(n * D)} \\approx ${f(+Vcyl.toFixed(2))}\\text{ cm}^3$.\nÉtape 2 : $\\mathcal{V}_{\\text{balles}} = ${n} \\times \\frac{4}{3} \\times \\pi \\times ${f(R)}^3 \\approx ${f(+Vb.toFixed(2))}\\text{ cm}^3$.\nÉtape 3 : air $\\approx ${f(+Vcyl.toFixed(2))} - ${f(+Vb.toFixed(2))} \\approx ${Math.round(air)}\\text{ cm}^3$.`,
_v: { k: 'G4.tube', n, D }
});
};
const dome = () => {
const R = this.randChoice([3, 4, 5, 6, 8]); const c = this.randChoice([10, 12, 15, 20, 25]);
const S = 2 * Math.PI * R * R; const pots = Math.ceil(S / c);
if (Math.abs(S / c - Math.round(S / c)) < 0.02) return dome();
return this._h3b_mk({
title: "Problème type brevet : peindre un dôme",
statement: `Le toit d'un observatoire est une demi-sphère de rayon $${R}\\text{ m}$. On veut peindre sa surface extérieure. Un pot de peinture permet de couvrir $${c}\\text{ m}^2$. On rappelle que l'aire d'une sphère de rayon $R$ est $4\\pi R^2$.\n**Combien de pots faut-il acheter au minimum ?**`,
answer: String(pots),
hint1: "La surface à peindre est la moitié de l'aire d'une sphère ; divise-la par la surface couverte par un pot, puis réfléchis à l'arrondi (on ne peut acheter que des pots entiers).",
hint2: `La surface à peindre vaut $\\frac{1}{2} \\times 4\\pi \\times ${R}^2$, soit $2\\pi \\times ${R}^2$.`,
solution: `Étape 1 : surface $= \\frac{1}{2} \\times 4\\pi R^2 = 2 \\times \\pi \\times ${R}^2 \\approx ${f(+S.toFixed(2))}\\text{ m}^2$.\nÉtape 2 : $\\frac{${f(+S.toFixed(2))}}{${c}} \\approx ${f(+(S / c).toFixed(2))}$.\nÉtape 3 : il faut un nombre entier de pots, arrondi à l'unité **supérieure** : ${pots} pots.`,
_v: { k: 'G4.dome', R, c }
});
};
const parallele = () => {
const la = this.randChoice([15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75]), ns = this.randChoice(['N', 'S']); const R = 6400;
const L = 2 * Math.PI * R * Math.cos(la * Math.PI / 180);
if (this._h3b_edge(L / 100, 0)) return parallele();
const Lr = Math.round(L / 100) * 100;
return this._h3b_mk({
title: 'Défi : longueur d\'un parallèle terrestre',
statement: `On modélise la Terre par une sphère de centre $O$ et de rayon $6\\,400\\text{ km}$. Le parallèle de latitude ${la}° ${ns} est un cercle dont le centre est sur l'axe des pôles ; son rayon $r$ vérifie $r = 6\\,400 \\times \\cos(${la}^\\circ)$ (triangle rectangle formé par le centre de la Terre, le centre du parallèle et un point du parallèle).\n**Calculer la longueur de ce parallèle, en km, arrondie à la centaine.**`,
answer: String(Lr),
hint1: "Calcule d'abord le rayon $r$ du parallèle à la calculatrice (mode degrés), puis le périmètre de ce cercle.",
hint2: "Rappel : la longueur d'un cercle de rayon $r$ est $2\\pi r$. Garde toutes les décimales de $r$ à la calculatrice : on arrondit seulement à la fin.",
solution: `Étape 1 : $r = 6\\,400 \\times \\cos(${la}^\\circ) \\approx ${f(+(R * Math.cos(la * Math.PI / 180)).toFixed(1))}\\text{ km}$.\nÉtape 2 : longueur $= 2\\pi r \\approx ${this.formatThousands(Math.round(L))}\\text{ km}$.\nArrondi à la centaine : $${this.formatThousands(Lr)}\\text{ km}$.`,
_v: { k: 'G4.parallele', la }
});
};
const fam = {
1: [aireSph, volBoule(false), vocab, lireGeo],
2: [volBoule(true), arrondi, sectionR, latDiff, lireGeo],
3: [sectionAire, sectionDist, litres, ratioR, antipode],
4: [composite, meridien, tube, dome, parallele]
};
const q = this._h3b_pick(fam[t]);
q.chapterId = 'G4'; q.tier = t;
return q;
},
_h3b_figPlani(lat, lon, label = 'M') {
const W = 320, H = 196, x0 = 44, y0 = 14, w = 260, h = 150;
const X = lo => x0 + (lo + 180) / 360 * w, Y = la => y0 + (90 - la) / 180 * h;
let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="rgba(59, 130, 246, 0.06)" stroke="#94a3b8" stroke-width="1" />`;
for (let lo = -150; lo <= 150; lo += 30) s += this._h3b_ln({ x: X(lo), y: Y(90) }, { x: X(lo), y: Y(-90) }, { c: lo === 0 ? '#e11d48' : '#cbd5e1', w: lo === 0 ? 1.8 : 0.8 });
for (let la = -60; la <= 60; la += 30) s += this._h3b_ln({ x: X(-180), y: Y(la) }, { x: X(180), y: Y(la) }, { c: la === 0 ? 'var(--primary, #2563eb)' : '#cbd5e1', w: la === 0 ? 1.8 : 0.8 });
for (const la of [60, 30, 0, -30, -60]) s += this._h3b_tx(x0 - 4, Y(la) + 4, la === 0 ? '0°' : `${Math.abs(la)}° ${la > 0 ? 'N' : 'S'}`, { a: 'end', fs: 12, fw: 600, c: 'var(--text-muted, #5b6b7f)' });
for (const lo of [-120, -60, 0, 60, 120]) s += this._h3b_tx(X(lo), y0 + h + 14, lo === 0 ? '0°' : `${Math.abs(lo)}° ${lo > 0 ? 'E' : 'O'}`, { fs: 12, fw: 600, c: 'var(--text-muted, #5b6b7f)' });
s += this._h3b_tx(X(0), y0 - 4, 'Greenwich', { fs: 12, c: 'var(--fig-rouge, #dc2626)' }) + this._h3b_tx(X(-180) + 4, Y(0) - 4, 'Équateur', { a: 'start', fs: 12, c: 'var(--primary, #2563eb)' });
if (lat !== null) { const p = { x: X(lon), y: Y(lat) }; s += this._h3b_dot(p, { c: '#0f172a', r: 4 }) + this._h3b_tx(p.x + 7, p.y - 6, label, { a: 'start', fs: 13 }); }
const nb = x => `${Math.abs(x) / 30} carreau${Math.abs(x) > 30 ? 'x' : ''}`;
return this._h3b_svg(W, H, s, 320).replace('<svg ', `<svg role="img" aria-label="Planisphère quadrillé tous les 30 degrés, avec l'équateur et le méridien de Greenwich.${lat === null ? '' : ` Le point ${label} est ${nb(lat)} ${lat > 0 ? 'au-dessus' : 'au-dessous'} de l'équateur et ${nb(lon)} à ${lon > 0 ? 'droite' : 'gauche'} du méridien de Greenwich.`}" `);
},
_h3b_figSphere(lab) {
const c = { x: 150, y: 112 }, R = 82, d = 48, r = Math.sqrt(R * R - d * d);
const Hp = { x: c.x, y: c.y - d }, M = { x: c.x + r, y: c.y - d };
let s = `<circle cx="${c.x}" cy="${c.y}" r="${R}" fill="rgba(59, 130, 246, 0.06)" stroke="var(--text-main, #334155)" stroke-width="2" />`;
s += `<ellipse cx="${c.x}" cy="${c.y}" rx="${R}" ry="16" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3" />`;
s += `<ellipse cx="${Hp.x}" cy="${Hp.y}" rx="${Math.round(r)}" ry="12" fill="rgba(225, 29, 72, 0.08)" stroke="#e11d48" stroke-width="1.8" />`;
s += this._h3b_ln(c, Hp, { dash: '4,3', c: 'var(--primary, #2563eb)', w: 1.6 }) + this._h3b_ln(Hp, M, { c: '#e11d48', w: 1.8 }) + this._h3b_ln(c, M, { c: 'var(--primary, #2563eb)', w: 1.6 });
s += this._h3b_ra(Hp, M, c, 9);
s += this._h3b_dot(c, { c: '#0f172a' }) + this._h3b_dot(Hp, { c: '#0f172a' }) + this._h3b_dot(M, { c: '#0f172a' });
s += this._h3b_tx(c.x - 12, c.y + 6, 'O') + this._h3b_tx(Hp.x - 12, Hp.y - 15, 'H') + this._h3b_tx(M.x + 10, M.y - 4, 'M');
if (lab.OH) s += this.buildSvgPill(c.x - 30, (c.y + Hp.y) / 2, lab.OH, lab.OH.startsWith('?'));
if (lab.HM) s += this.buildSvgPill((Hp.x + M.x) / 2, Hp.y - 22, lab.HM, lab.HM.startsWith('?'));
if (lab.OM) s += this.buildSvgPill((c.x + M.x) / 2 + 34, (c.y + M.y) / 2 + 24, lab.OM, lab.OM.startsWith('?'));
const dit = ['OM', 'OH', 'HM'].filter(k => lab[k]).map(k => (lab[k].startsWith('?') ? `${k} est à trouver` : `${k} = ${lab[k].replace('R = ', '')}`)).join(', ');
return this._h3b_svg(300, 210, s, 280).replace('<svg ', `<svg role="img" aria-label="Sphère de centre O coupée par un plan. La section a pour centre H et passe par le point M. Le triangle OHM est rectangle en H : ${dit}." `);
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_G4() {
const r = 3 * rnd(2, 5), k = 4 * r ** 3 / 3, i = rnd(0, 2), rayon = `$r = ${2 * r} \\div 2 = ${r}$`, V = '$V = \\dfrac{4}{3} \\times \\pi \\times ';
return {
type: 'relations', sujet: 'volume d\'une boule', intro: `Une boule a un diamètre de $${2 * r}$ cm. ${nom()} calcule son volume.`, fausse: i + 1, v: { r, V: k * Math.PI },
lignes: [
[`$r = ${2 * r}$`, `${V}${2 * r}^3$`, `${V}${G.formatThousands(8 * r ** 3)}$`, `$V = ${G.formatThousands(8 * k)}\\pi$`],
[rayon, `$V = 4 \\times \\pi \\times ${r}^2$`, `$V = 4 \\times \\pi \\times ${r * r}$`, `$V = ${4 * r * r}\\pi$`],
[rayon, `${V}${r}^3$`, `${V}${3 * r}$`, `$V = ${4 * r}\\pi$`]
][i],
pourquoi: [`$${2 * r}$ cm est le **diamètre** de la boule. Le rayon en est la moitié.`, '$4 \\times \\pi \\times r^2$ est l\'aire de la sphère. Le volume de la boule est $\\dfrac{4}{3} \\times \\pi \\times r^3$.', `$${r}^3 = ${r} \\times ${r} \\times ${r} = ${G.formatThousands(r ** 3)}$, et non $3 \\times ${r}$.`][i],
correction: `Le rayon est $${2 * r} \\div 2 = ${r}$ cm. Le volume est $\\dfrac{4}{3} \\times \\pi \\times ${r}^3 = \\dfrac{4}{3} \\times \\pi \\times ${G.formatThousands(r ** 3)} = ${G.formatThousands(k)}\\pi$ cm³.`,
demande: 'Le volume exact s\'écrit $k\\pi$ cm³. Combien vaut $k$ ?', reponse: k, cible: `4*${r}^3/3`,
indice: 'Vérifie chaque ligne à part : le rayon, la formule, puis le calcul du cube.', indice2: `Refais le calcul toi-même. Quel est le rayon ? Quelle formule donne un volume ? Que vaut le cube du rayon ? Compare ensuite avec chaque ligne.`
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const exo = (o) => Object.assign({ type: 'exact' }, o);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_G4(tier) {
const mat = pick([['en acier', 7.8], ['en aluminium', 2.7], ['en cuivre', 8.9], ['en or', 19.3], ['en verre', 2.5], ['en chêne', 0.7]]), V = 10 * rnd(1, 20), m = Math.round(mat[1] * V * 10) / 10;
if (tier === 1) {
return exo({
title: 'Masse volumique : calculer une masse', skill: 'Utiliser une masse volumique', statement: `Un objet plein ${mat[0]} a un volume de $${V}$ cm³. La masse volumique du matériau est $${dec(mat[1])}$ g/cm³. Quelle est la masse de l'objet, en grammes ?`, answer: txt(m),
hint1: `Que signifie « $${dec(mat[1])}$ g/cm³ » pour $1$ cm³ de matière ?`, hint2: 'La masse est proportionnelle au volume.', solution: `$1$ cm³ pèse $${dec(mat[1])}$ g, donc $${V}$ cm³ pèsent $${V} \\times ${dec(mat[1])} = ${dec(m)}$ g.`
});
}
if (tier === 2) {
return exo({
title: 'Masse volumique : retrouver un volume', skill: 'Utiliser une masse volumique', statement: `Un objet plein ${mat[0]} pèse $${dec(m)}$ g. La masse volumique du matériau est $${dec(mat[1])}$ g/cm³. Quel est son volume, en cm³ ?`, answer: String(V),
hint1: 'Le volume et la masse sont proportionnels.', hint2: `Combien de fois $${dec(mat[1])}$ g y a-t-il dans $${dec(m)}$ g ?`, solution: `$${dec(m)} \\div ${dec(mat[1])} = ${V}$ : le volume est $${V}$ cm³.`
});
}
const r = rnd(2, mat[1] > 10 ? 3 : 9), vol = 4 / 3 * Math.PI * r ** 3, masse = Math.round(vol * mat[1]);
if (tier === 3) {
return exo({
title: 'Masse d\'une boule', skill: 'Utiliser une masse volumique', statement: `Une boule pleine ${mat[0]} a pour rayon $${r}$ cm. La masse volumique du matériau est $${dec(mat[1])}$ g/cm³. Quelle est sa masse, arrondie au gramme ?`, answer: String(masse),
hint1: 'Calcule d\'abord le volume de la boule, sans l\'arrondir.', hint2: 'Le volume d\'une boule de rayon $r$ est $\\dfrac{4}{3}\\pi r^3$.', solution: `Volume : $\\dfrac{4}{3} \\times \\pi \\times ${r}^3$ cm³, soit environ $${dec(Math.round(vol * 100) / 100)}$ cm³.\n\nMasse : on multiplie la valeur exacte du volume par $${dec(mat[1])}$ et on obtient environ $${G.formatThousands(masse)}$ g.`
});
}
const k = pick([2, 3]);
return exo({
title: 'Défi : masses de deux boules du même matériau', skill: 'Raisonner sur une masse volumique', statement: `Une boule pleine pèse $${10 * r}$ g. Une seconde boule pleine, du même matériau, a un rayon $${k}$ fois plus grand. Combien pèse-t-elle, en grammes ?`, answer: String(10 * r * k ** 3),
hint1: 'Par combien le volume est-il multiplié quand le rayon est multiplié par ce nombre ?', hint2: 'À matériau égal, la masse est proportionnelle au volume.',
solution: `Le volume d'une boule est $\\dfrac{4}{3}\\pi r^3$. Si le rayon est multiplié par $${k}$, le volume est multiplié par $${k}^3 = ${k ** 3}$, et la masse aussi.\n\n$${10 * r} \\times ${k ** 3} = ${10 * r * k ** 3}$ g.`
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
const pl = G.atelier.pl;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const cercle = G.atelierFigures.cercle;
const rect = G.atelierFigures.rect;
const fleche = G.atelierFigures.fleche;
const angle = G.atelierFigures.angle;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const point = G.atelierFigures.point;
const droit = G.atelierFigures.droit;
const ecrits = (v) => {
const f = (x, n) => String(+x.toFixed(n)).replace('.', ','), exact = [3, 6].find((n) => Math.abs(v * 10 ** n - Math.round(v * 10 ** n)) < 1e-6);
return exact ? [f(v, exact)] : [...(Math.abs(3 * v - Math.round(3 * v)) < 1e-7 ? [`${Math.round(3 * v)}/3`] : []), ...[3, 2, 1, 0].map((n) => f(v, n))];
};
const prevues = (juste, l) => {
const vues = [juste, 0], valeur = (x) => x.replace(',', '.').split('/').reduce((n, d) => n / d);
return l.flatMap(([v, m]) => {
const a = Number.isFinite(v) ? ecrits(v).filter((x) => !vues.some((z) => Math.abs(z - valeur(x)) < 1e-6)) : [];
vues.push(...a.map(valeur));
return a.length ? [{ a: [...new Set(a)], m }] : [];
});
};
const la = (p) => `${txt(Math.abs(p))}°\u00a0${p < 0 ? 'S' : 'N'}`, lo = (l) => `${txt(Math.abs(l))}°\u00a0${l < 0 ? 'O' : 'E'}`, lieu = ([p, l]) => `(${la(p)} ;\u00a0${lo(l)})`;
const cos = (a) => Math.cos(a * Math.PI / 180), sin = (a) => Math.sin(a * Math.PI / 180);
const suite = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const trait = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o), GRAS = { g: 700, h: 1 };
const globe = (R, p0, l0) => {
const P = (p, l) => [R * cos(p) * sin(l - l0), -R * (cos(p0) * sin(p) - sin(p0) * cos(p) * cos(l - l0)), sin(p0) * sin(p) + cos(p0) * cos(p) * cos(l - l0) > -1e-9];
const trace = (f, o) => ligne(suite(90, f).map((x) => P(...x)).filter((x) => x[2]), o);
return { P, parallele: (p, o) => trace((t) => [p, l0 - 180 + 360 * t], o), meridien: (l, o) => trace((t) => [-90 + 180 * t, l], o) };
};
const CALCULS = [
[(R) => `$\\dfrac{4}{3} \\times \\pi \\times ${nb(R)}^3$`, 'Ce calcul donne un **volume**, en cm³ : ce qu\'il faut pour remplir la boule. Est-ce la question ?', 'le volume d\'une boule', 'cm³', (R) => 4 / 3 * Math.PI * R ** 3],
[(R) => `$4 \\times \\pi \\times ${nb(R)}^2$`, 'Ce calcul donne l\'aire de **toute la sphère**, en cm² : ce qu\'il faut pour la recouvrir. Est-ce la question ?', 'l\'aire d\'une sphère', 'cm²', (R) => 4 * Math.PI * R * R],
[(R) => `$2 \\times \\pi \\times ${nb(R)}$`, 'Ce calcul donne une **longueur**, en cm : celle d\'un grand cercle. Est-ce la question ?', 'la longueur d\'un grand cercle', 'cm', (R) => 2 * Math.PI * R],
[(R) => `$\\pi \\times ${nb(R)}^2$`, 'Ce calcul donne l\'aire d\'un seul **disque**, en cm². Est-ce la question ?', 'l\'aire d\'un disque', 'cm²', (R) => Math.PI * R * R]
];
const SUJETS = [
[0, 9, 14, (b) => `Quel volume d'air contient un ballon ${b} ?`], [0, 3, 6, (b) => `Quel volume de cire faut-il pour mouler une bougie en forme de boule ${b} ?`], [0, 2, 5, (b) => `Quel volume de glace y a-t-il dans une boule de glace ${b} ?`],
[1, 5, 15, (b) => `Quelle surface faut-il peindre pour recouvrir entièrement une boule en bois ${b} ?`], [1, 9, 14, (b) => `Quelle surface de cuir recouvre exactement un ballon ${b} ?`], [1, 3, 5, (b) => `Quelle est l'aire de la peau d'une orange bien ronde ${b} ?`],
[2, 9, 14, (b) => `Quelle est la longueur d'un ruban qui fait le tour d'un ballon ${b}, le long d'un grand cercle ?`], [2, 12, 18, (b) => `Quelle est la longueur de l'équateur sur un globe terrestre ${b} ?`],
[3, 9, 15, (b) => `On coupe une pastèque ronde ${b} en deux moitiés égales. Quelle est l'aire de la tranche ?`], [3, 4, 12, (b) => `On scie une boule en bois ${b} en deux demi-boules. Quelle est l'aire de la face plane d'une demi-boule ?`]
];
const VILLES = [['Kinshasa', 15], ['Saint-Pétersbourg', 30], ['Mogadiscio', 45], ['Mechhed', 60], ['Bichkek', 75], ['Dacca', 90], ['Phnom Penh', 105], ['Hangzhou', 120], ['Kobé', 135], ['Las Palmas', -15], ['Narsarsuaq', -45], ['Manaus', -60], ['Philadelphie', -75], ['La Nouvelle-Orléans', -90], ['Denver', -105], ['Reno', -120], ['Papeete', -150]];
const de = (v) => (/^([AEIOUÉ]|Hel)/.test(v) ? 'd\'' : 'de ') + v, De = (v) => de(v).replace(/^d/, 'D');
const OPPOSEES = [['Hanoï', 21, 106, 'New York', 41], ['Dacca', 24, 90, 'La Nouvelle-Orléans', 30], ['Phnom Penh', 12, 105, 'Philadelphie', 40], ['Bichkek', 43, 75, 'Denver', 40], ['Singapour', 1, 104, 'Ottawa', 45], ['Irkoutsk', 52, 104, 'Ottawa', 45], ['Kunming', 25, 103, 'Washington', 39], ['Vientiane', 18, 103, 'Washington', 39],
['Tachkent', 41, 69, 'Tucson', 32], ['Islamabad', 34, 73, 'Albuquerque', 35], ['Krasnoïarsk', 56, 93, 'Nashville', 36], ['Lhassa', 30, 91, 'Madison', 43], ['Helsinki', 60, 25, 'Hilo', 20], ['Varsovie', 52, 21, 'Lihue', 22], ['Lucknow', 27, 81, 'Mexico', 19], ['Novossibirsk', 55, 83, 'Dallas', 33]];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_G4(q, o) {
if (q.fautes && /méridien|écart de latitude d'après/.test(q.title)) return [];
const s = String(q.statement).replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g, ' '), J = Number(String(q.answer).replace(',', '.')), [a, b, c] = o.nombres(s), P = Math.PI, dia = /diamètre de/.test(s), R = dia ? a / 2 : a, cent = (x) => Math.round(x / 100) * 100;
const choix = (f) => q.options.filter((x) => x !== q.answer).map((x) => ({ a: x, m: f(x) }));
const CARRE = '$R^2$ veut dire $R \\times R$, et non $2 \\times R$. Reprends le calcul du carré.', CUBE = '$R^3$ veut dire $R \\times R \\times R$, et non $3 \\times R$. Reprends le calcul du cube.', DIA = 'Vérifie le rayon : l\'énoncé donne le **diamètre**.', PI = 'As-tu oublié de multiplier par $\\pi$ ? On demande une valeur arrondie, pas le nombre placé devant $\\pi$.';
const aire = (k = 1) => [[16 * R * R * k, dia ? `${DIA} Et dans $4\\pi R^2$, seul le rayon est au carré.` : 'Dans $4\\pi R^2$, seul le rayon est au carré. Calcule d\'abord $R^2$, puis multiplie par $4$.'], [R * R * k, 'C\'est l\'aire d\'un seul disque de rayon $R$. Combien en faut-il pour recouvrir la sphère ?'], [8 * R * k, CARRE], [4 * R ** 3 / 3 * k, 'As-tu utilisé la formule du volume ? On demande une aire.']];
const volume = (k = 1) => [...(dia ? [[32 * R ** 3 / 3 * k, DIA]] : [[R ** 3 / 6 * k, 'L\'énoncé donne le rayon : il ne faut pas le diviser par $2$.']]), [R ** 3 * k, 'As-tu oublié de multiplier par $\\dfrac{4}{3}$ ?'], [4 * R * k, CUBE], [4 * R * R * k, 'As-tu utilisé la formule de l\'aire ? On demande un volume, et il contient $R^3$.'], [4 * R ** 3 * k, 'As-tu oublié de diviser par $3$ ? La formule contient la fraction $\\dfrac{4}{3}$.'], [4 * R * R / 3 * k, 'Dans la formule du volume, le rayon est au **cube**.'], [0.75 * R ** 3 * k, 'La fraction est à l\'envers : relis la formule du volume.']];
const section = [[J * J, 'C\'est le **carré** de la longueur cherchée. Il reste une étape.'], [Math.hypot(a, b), 'L\'hypoténuse est $[OM]$, un rayon de la sphère : c\'est le plus grand côté. Faut-il ajouter ou soustraire les carrés ?'], [a * a + b * b, 'L\'hypoténuse est $[OM]$, un rayon de la sphère. Faut-il ajouter ou soustraire les carrés ?'], [a - b, 'As-tu soustrait deux longueurs qui ne sont pas sur la même droite ? Le triangle $OHM$ est rectangle.'], [a + b, 'As-tu ajouté deux longueurs qui ne sont pas sur la même droite ? Le triangle $OHM$ est rectangle.']];
switch (q.title) {
case 'Sphère ou boule ? Cercle ou disque ?': {
const plat = (x) => /cercle|disque/.test(x), plein = (x) => /boule|disque/.test(x);
return choix((x) => (plat(x) === plat(q.answer) ? 'Regarde l\'intérieur : la forme cherchée est-elle pleine, ou seulement un bord ?' : plein(x) === plein(q.answer) ? 'La forme cherchée est-elle plate ? Tous ses points sont-ils dans un même plan ?' : 'Pose-toi deux questions : la forme cherchée est-elle plate ? Son intérieur est-il compris ?'));
}
case 'Lire la latitude et la longitude': {
const [p, l] = q.answer.match(/\d+/g);
return choix((x) => { const n = x.match(/\d+/g); return n[0] === l && n[1] === p ? 'As-tu échangé les deux nombres ? La latitude s\'écrit en premier : elle se lit de bas en haut, à partir de l\'équateur.' : x.match(/[NS]/)[0] !== q.answer.match(/[NS]/)[0] ? 'Vérifie la latitude : le point $M$ est-il au-dessus ou au-dessous de l\'équateur ?' : 'Vérifie la longitude : le point $M$ est-il à droite ou à gauche du méridien de Greenwich ?'; });
}
case 'Défi : le point diamétralement opposé': {
const n = q.answer.match(/[NS]/)[0], e = q.answer.match(/[EO]/)[0], l = s.match(/; (\d+)° [EO]/)[1];
return choix((x) => (x.match(/[NS]/)[0] !== n ? 'Vérifie la latitude : quand on traverse la Terre par son centre, de quel côté de l\'équateur ressort-on ?' : x.match(/[EO]/)[0] === e ? 'Changer Est en Ouest ne suffit pas : les deux méridiens doivent être opposés. Quel angle y a-t-il d\'un méridien au méridien opposé ?' : `Ce point est sur le même méridien que $P$, à ${l}° de Greenwich. Quand on traverse la Terre par son centre, arrive-t-on sur le méridien opposé ?`));
}
case 'Aire d\'une sphère (valeur exacte)': return prevues(J, [...aire(), [4 * P * R * R, 'On demande seulement le nombre $n$ placé devant $\\pi$. Ne multiplie pas par $\\pi$.']]);
case 'Aire d\'une sphère (valeur arrondie)': return prevues(J, [...aire(P), [4 * R * R, PI]]);
case 'Volume d\'une boule (valeur exacte)': case 'Volume d\'une boule (valeur exacte fractionnaire)': case 'Volume d\'une boule': return prevues(4 * R ** 3 / 3, [...volume(), [4 / 3 * P * R ** 3, 'On demande seulement le nombre placé devant $\\pi$. Ne multiplie pas par $\\pi$.']]);
case 'Volume d\'une boule (valeur arrondie)': return prevues(J, [...volume(P), [4 * R ** 3 / 3, PI]]);
case 'Volume d\'une boule en litres': return prevues(J, [[4 / 3 * P * R ** 3, 'C\'est le volume en cm³. Il reste à le convertir en litres.'], ...volume(P / 1000), [4 / 3 * P * R ** 3 / 100, 'Vérifie la conversion : un litre contient $1\\,000$ cm³.'], [4 / 3 * P * R ** 3 / 10, 'Vérifie la conversion : un litre contient $1\\,000$ cm³.'], [4 * R ** 3 / 3000, 'As-tu oublié $\\pi$ dans le volume de la boule ?']]);
case 'Effet du rayon sur l\'aire ou le volume': {
const k = b / a, A = /son aire/.test(s);
return prevues(J, [[k, 'C\'est le nombre par lequel le **rayon** est multiplié. Et pour une aire, ou pour un volume ?'], [A ? k ** 3 : k * k, A ? 'C\'est l\'effet sur le volume. Une aire n\'a que deux dimensions.' : 'C\'est l\'effet sur l\'aire. Un volume a trois dimensions.'], [1 / J, 'Le quotient est à l\'envers : on divise le **nouveau** rayon par l\'ancien.'], [1 / k, 'Le quotient est à l\'envers : on divise le **nouveau** rayon par l\'ancien.'], [(A ? 2 : 3) * k, A ? '$k^2$ veut dire $k \\times k$, et non $2 \\times k$.' : '$k^3$ veut dire $k \\times k \\times k$, et non $3 \\times k$.'], [b - a, 'C\'est l\'écart entre les deux rayons. On cherche par combien le rayon est **multiplié**.']]);
}
case 'Section d\'une sphère : rayon du cercle': case 'Section d\'une sphère : distance du plan au centre': case 'Section d\'une sphère par un plan (Brevet)': return prevues(J, section);
case 'Section d\'une boule : aire du disque': return prevues(J, [[Math.sqrt(J), 'C\'est le **rayon** du disque. Il reste à calculer son aire.'], [a * a + b * b, section[2][1]], [a * a, 'C\'est l\'aire d\'un grand disque, qui passe par $O$. Le plan passe-t-il par $O$ ?'], [(a - b) ** 2, 'As-tu soustrait les longueurs avant de les mettre au carré ? Écris l\'égalité de Pythagore.'], [2 * Math.sqrt(J), 'As-tu calculé la longueur du cercle ? On demande l\'aire du disque.'], [4 * J, 'C\'est la formule de l\'aire d\'une sphère. La section est un disque.']]);
case 'Masse volumique : calculer une masse': return prevues(J, [[a / b, 'As-tu divisé ? La masse volumique est la masse de **chaque** cm³. Combien y a-t-il de cm³ ?'], [b / a, 'As-tu divisé ? La masse volumique est la masse de **chaque** cm³. Combien y a-t-il de cm³ ?'], [a + b, 'On ne peut pas ajouter des cm³ et des g/cm³. La masse volumique est la masse de **chaque** cm³.']]);
case 'Masse volumique : retrouver un volume': return prevues(J, [[a * b, 'As-tu multiplié ? Le résultat paraît trop grand : chaque cm³ a déjà une masse connue. Combien en faut-il ?'], [b / a, 'Le quotient est à l\'envers : combien de fois la masse d\'un cm³ est-elle contenue dans la masse totale ?'], [a - b, 'On ne peut pas soustraire des g/cm³ à des grammes. Combien de cm³ faut-il pour atteindre cette masse ?']]);
case 'Masse d\'une boule': return prevues(J, [[4 / 3 * P * a ** 3, 'C\'est le volume de la boule, en cm³. Il reste à calculer sa masse.'], [Math.round(4 / 3 * P * a ** 3) * b, 'As-tu arrondi le volume avant de le multiplier ? Garde toutes ses décimales jusqu\'à la fin.'], ...volume(P * b), [4 / 3 * P * a ** 3 / b, 'As-tu divisé par la masse volumique ? C\'est la masse de **chaque** cm³.'], [4 / 3 * a ** 3 * b, 'As-tu oublié $\\pi$ dans le volume de la boule ?']]);
case 'Défi : masses de deux boules du même matériau': return prevues(J, [[a * b, 'C\'est le **rayon** qui est multiplié par ce nombre. La masse suit le volume : que devient-il ?'], [a * b * b, 'C\'est l\'effet sur une aire. La masse suit le volume, qui a trois dimensions.'], [3 * a * b, 'Un cube n\'est pas une multiplication par $3$. Reprends le calcul du cube.']]);
case 'Repérage terrestre : écart de latitude': return prevues(J, [[/° S/.test(s) ? Math.abs(a - c) : a + c, 'Les deux villes sont-elles du même côté de l\'équateur ? Fais un croquis pour savoir s\'il faut ajouter ou soustraire.'], [b, 'C\'est la longitude des deux villes. La latitude est le premier nombre du couple.'], [a, 'C\'est la latitude d\'une seule des deux villes. On demande l\'écart entre les deux.'], [c, 'C\'est la latitude d\'une seule des deux villes. On demande l\'écart entre les deux.']]);
case 'Problème type brevet : distance le long d\'un méridien': return prevues(J, [[a * b / 180, 'As-tu compté $180$ degrés pour un tour complet ? Relis à quel angle correspondent les $40\\,000$ km.'], [a / 360, 'C\'est la distance pour un seul degré. Et pour l\'écart de latitude donné ?'], [a / b, 'As-tu divisé par l\'angle ? Plus l\'angle est grand, plus la distance est grande.'], [111 * b, 'As-tu pris une valeur arrondie pour un degré ? Calcule avec la fraction de tour, sans arrondir.'], [a * b, 'Le résultat dépasse le tour de la Terre. Quelle fraction du tour l\'angle représente-t-il ?']]);
case 'Problème type brevet : écart de latitude d\'après une distance': return prevues(J, [[b * 180 / a, 'As-tu compté $180$ degrés pour un tour complet ? Relis à quel angle correspondent les $40\\,000$ km.'], [b / 111, 'As-tu pris une valeur arrondie pour un degré ? Calcule avec la fraction de tour, sans arrondir.'], [a / b, 'C\'est le nombre de fois que la distance tient dans un tour. Il reste à trouver l\'angle.'], [b / a, 'C\'est la fraction du tour. Il reste à trouver l\'angle qui lui correspond.'], [J < 90 ? 90 - J : NaN, 'L\'écart de latitude est l\'angle entre les deux villes, vu du centre de la Terre.']]);
case 'Défi : longueur d\'un parallèle terrestre': {
const r = a * Math.cos(b * P / 180), deux = (x, m) => [[cent(x), m], [x, m]];
return prevues(J, [[2 * P * r, 'Le calcul est bon. Il reste à arrondir à la centaine.'], ...deux(2 * P * a, 'C\'est la longueur de l\'équateur. Le parallèle a un rayon plus petit que celui de la Terre.'), ...deux(r, 'C\'est le **rayon** du parallèle. Il reste à calculer la longueur du cercle.'), ...deux(P * r, 'La longueur d\'un cercle de rayon $r$ est $2\\pi r$ : as-tu oublié le $2$ ?'), ...deux(2 * P * a * Math.sin(b * P / 180), 'As-tu pris le sinus au lieu du cosinus ? L\'énoncé donne la formule du rayon.')]);
}
case 'Défi Seconde : Coordonnées géographiques': return prevues(J, [[2 * P * a * 70 / 360, 'Les deux villes sont du même côté de l\'équateur. Faut-il ajouter ou soustraire les latitudes ?'], [P * a * 30 / 360, 'La longueur d\'un cercle de rayon $R$ est $2\\pi R$ : as-tu oublié le $2$ ?'], [2 * P * a, 'C\'est la longueur du méridien complet. Quelle fraction du tour sépare les deux villes ?'], [30, 'C\'est l\'angle entre les deux villes. Quelle longueur d\'arc lui correspond ?'], [2 * P * a * 50 / 360, 'C\'est la distance d\'une seule ville à l\'équateur. On demande la distance entre les deux villes.'], [2 * P * a * 20 / 360, 'C\'est la distance d\'une seule ville à l\'équateur. On demande la distance entre les deux villes.']]);
case 'Problème type brevet : volume d\'un solide composé': return prevues(J, [[a * a * b + 4 * a ** 3 / 3, 'As-tu compté une boule entière ? Le silo est surmonté d\'une **demi**-boule.'], [a * a * b, 'C\'est le volume du cylindre seul. Il reste à ajouter celui de la demi-boule.'], [2 * a ** 3 / 3, 'C\'est le volume de la demi-boule seule. Il reste à ajouter celui du cylindre.'], [a * a * b + 2 * a * a, 'As-tu pris une aire pour la demi-boule ? On demande un volume, et il contient $R^3$.'], [a * a * b + 2 * a, `Pour la demi-boule : ${CUBE}`], [J * P, 'On demande seulement le nombre $n$ placé devant $\\pi$. Ne multiplie pas par $\\pi$.']]);
case 'Problème type brevet : balles dans un tube': {
const r = b / 2, T = P * r * r * a * b, B = 4 / 3 * P * r ** 3;
return prevues(J, [[T, 'C\'est le volume du tube entier. Il reste à enlever celui des balles.'], [a * B, 'C\'est le volume des balles. On demande celui de l\'air qui reste dans le tube.'], [T - B, 'As-tu enlevé une seule balle ? Le tube en contient plusieurs.'], [J / P, 'As-tu oublié $\\pi$ dans les deux volumes ?'], [P * r * r * b - B, 'As-tu compté la hauteur d\'une seule balle ? Le tube est plus haut que cela.'], [8 * J, 'Vérifie le rayon : l\'énoncé donne le diamètre des balles.']]);
}
case 'Problème type brevet : peindre un dôme': {
const S = 2 * P * a * a;
return prevues(J, [[Math.floor(S / b), 'Avec ce nombre de pots, il manquerait un peu de peinture. Dans quel sens faut-il arrondir ici ?'], [Math.ceil(2 * S / b), 'As-tu peint une sphère entière ? Le toit est une **demi**-sphère.'], [2 * S / b, 'As-tu peint une sphère entière ? Le toit est une **demi**-sphère.'], [S / b, 'On achète un nombre entier de pots. Dans quel sens faut-il arrondir ici ?'], [S, 'C\'est l\'aire à peindre, en m². Il reste à trouver le nombre de pots.'], [Math.ceil(S / 2 / b), 'As-tu pris l\'aire d\'un disque ? Celle d\'une demi-sphère de même rayon est plus grande.']]);
}
case 'Coordonnées d\'un sommet d\'un pavé droit': return [{ a: '(5;4;0)', m: 'L\'ordre des coordonnées est : abscisse, ordonnée, altitude. Où se lit l\'altitude ?' }, { a: '(4;0;5)', m: 'La première coordonnée se lit le long de $(AB)$, la dernière le long de $(AE)$. As-tu inversé ?' }, { a: '(0;5;4)', m: 'La première coordonnée se lit le long de $(AB)$. Avance-t-on le long de $(AD)$ pour aller en $F$ ?' }, { a: '(5;8;4)', m: 'Ce sont les coordonnées du sommet $G$. Pour aller en $F$, avance-t-on le long de $(AD)$ ?' }, { a: '(5;0;0)', m: 'Ce sont les coordonnées de $B$. Le point $F$ est au-dessus : quelle est son altitude ?' }];
case 'Milieu d\'une arête d\'un pavé droit': return [{ a: '(8;6;10)', m: 'Ce sont les coordonnées de $G$. À quelle hauteur est le milieu de $[CG]$ ?' }, { a: '(8;6;0)', m: 'Ce sont les coordonnées de $C$. À quelle hauteur est le milieu de $[CG]$ ?' }, { a: '(4;3;5)', m: 'C\'est le centre du pavé, milieu de $[AG]$. Ici, on demande le milieu de l\'arête $[CG]$.' }, { a: '(6;8;5)', m: 'L\'abscisse se lit le long de $(AB)$, l\'ordonnée le long de $(AD)$. As-tu échangé les deux ?' }];
case 'Corriger l\'erreur : volume d\'une boule': {
const r = Math.cbrt(3 * J / 4);
return prevues(J, [[o.nombres(s.split('Ce travail')[0].replace(/cm\S*/g, '')).pop(), 'C\'est le résultat de l\'énoncé, et il est faux. Cherche d\'abord quelle ligne contient l\'erreur, puis refais les calculs.'], [32 * r ** 3 / 3, 'Vérifie le rayon utilisé : l\'énoncé donne le diamètre de la boule.'], [4 * r, CUBE], [r ** 3, 'C\'est le cube du rayon. Il reste à multiplier par $\\dfrac{4}{3}$.'], [4 * r * r, 'As-tu utilisé la formule de l\'aire ? On demande un volume, et il contient $R^3$.'], [J * P, 'On demande seulement le nombre $k$ placé devant $\\pi$. Ne multiplie pas par $\\pi$.']]);
}
case 'Trouver l\'erreur : volume d\'une boule': return [{ a: /\d/, m: 'Vérifie cette ligne à part : son calcul est-il faux, ou reprend-elle seulement un résultat faux trouvé plus haut ?' }];
default: return [];
}
},
familles_G4() {
return {
1: [
() => {
const quoi = rnd(0, 2), dia = rnd(0, 2) > 0, but = pick([[2, 3, 4, 4], [1, 2, 3], [1, 2, 3, 4]][quoi]), R = rnd(5, 17) / 2, D = 2 * R, noms = pick(['EFGKM', 'KMNPT', 'FKMPT', 'EGNPT']).split('');
const compte = (d, f) => d.filter(f).length, bon = (d, r) => compte(d, quoi ? (quoi === 1 ? (x) => x === r : (x) => x > r) : (x) => x <= r);
const d = cherche(() => {
const s = rnd(quoi < 2 ? 1 : 0, quoi === 1 ? 3 : 2), i = rnd(0, 4 - s), tirage = (a, b, n) => tire(Array.from({ length: Math.max(0, b - a + 1) }, (_, k) => (a + k) / 2), n);
return melange([...Array(s).fill(R), ...tirage(1, D - 1, i), ...tirage(D + 1, 2 * D + 2, 5 - s - i)]);
}, (d) => d.length === 5 && bon(d, R) === but && d.some((x) => x > R && x <= D) && (quoi !== 2 || d.includes(R) || rnd(0, 3) === 0) && (!dia || bon(d, R) !== bon(d, D)));
const mot = ['dans la boule', 'sur la sphère', 'à l\'extérieur de la boule'][quoi], place = (x) => (x === R ? 'sur la sphère' : x < R ? 'à l\'intérieur' : 'à l\'extérieur'), n = bon(d, R);
return exo({
title: 'Dans la boule, sur la sphère ou dehors ?', skill: 'Comparer une distance au centre avec le rayon',
statement: `Une boule de centre $O$ a un ${dia ? '**diamètre**' : '**rayon**'} de $${nb(dia ? D : R)}$ cm. On a mesuré la distance de cinq points au centre $O$.${tableau([['Point', ...noms.map((x) => `$${x}$`)], ['Distance (cm)', ...d.map((x) => `$${nb(x)}$`)]])}Combien de ces points sont **${mot}** ?`, answer: String(n),
hint1: `Quel est le rayon de la boule ? Compare ensuite chaque distance à ce rayon.${quoi ? '' : ' La boule contient-elle sa surface ?'}`,
hint2: `Le rayon mesure $${nb(R)}$ cm. ${quoi === 1 ? 'Un point est sur la sphère si sa distance à $O$ est égale au rayon.' : quoi ? 'Un point est à l\'extérieur si sa distance à $O$ est plus grande que le rayon.' : 'Un point est dans la boule si sa distance à $O$ est inférieure ou égale au rayon.'}`,
solution: `${dia ? `Le rayon de la boule est $${nb(D)} \\div 2 = ${nb(R)}$ cm.` : `Le rayon de la boule est $${nb(R)}$ cm.`} On compare chaque distance à ce rayon.${tableau([['Point', 'Distance à $O$', 'Position'], ...noms.map((x, i) => [`$${x}$`, `$${nb(d[i])}$ cm`, place(d[i])])])}${['La boule contient la sphère et tout l\'intérieur.', 'La sphère est la surface : la distance doit être égale au rayon.', 'Un point de la sphère appartient encore à la boule : il n\'est pas à l\'extérieur.'][quoi]}\n\nIl y a donc **${n}** ${pl(n, 'point')} ${mot}.`,
fautes: prevues(n, [
...(dia ? [[bon(d, D), 'Vérifie le nombre auquel tu compares les distances. L\'énoncé donne-t-il le rayon ou le diamètre ?']] : []),
...(quoi === 0 ? [[compte(d, (x) => x < R), 'As-tu pensé aux points dont la distance est exactement égale au rayon ? La boule contient-elle sa surface ?'], [compte(d, (x) => x === R), 'As-tu compté seulement les points de la sphère ? La boule contient aussi l\'intérieur.']]
: quoi === 1 ? [[compte(d, (x) => x <= R), 'As-tu compté les points de la boule ? La sphère n\'est que la surface : quelle doit être la distance à $O$ ?'], [compte(d, (x) => x < R), 'As-tu compté les points intérieurs ? La sphère n\'est que la surface : quelle doit être la distance à $O$ ?']]
: [[compte(d, (x) => x >= R), 'As-tu compté un point dont la distance est égale au rayon ? Il est sur la sphère, donc encore dans la boule.'], [compte(d, (x) => x <= R), 'As-tu compté les points de la boule ? On demande ceux qui n\'y sont pas.']])
])
});
},
() => {
const [k, a, b, f] = pick(SUJETS), R = rnd(2 * a, 2 * b, [6]) / 2, dia = rnd(0, 2) > 0, autres = melange([0, 1, 2, 3].filter((j) => j !== k)), [calcul, , quoi, u, v] = CALCULS[k];
const x = v(R), D = `Regarde bien : l'énoncé donne-t-il le rayon ou le diamètre ? Et quel nombre faut-il dans la formule ?`;
return qcm({
title: 'Quel calcul pour quelle question ?', skill: 'Distinguer l\'aire d\'une sphère et le volume d\'une boule',
statement: `${f(`de ${dia ? 'diamètre' : 'rayon'} $${nb(dia ? 2 * R : R)}$ cm`)}\n\nQuel calcul répond à cette question ?\n\n*Rappel : l'aire d'une sphère de rayon $R$ est $4 \\times \\pi \\times R^2$.*`,
bon: calcul(R), faux: [...(dia ? [[calcul(2 * R), D]] : []), ...autres.map((j) => [CALCULS[j][0](R), CALCULS[j][1]])],
hint1: 'Cherche-t-on une longueur, une aire ou un volume ? Demande-toi dans quelle unité serait la réponse.', hint2: `On cherche ${quoi}, en ${u}. ${dia ? `Le rayon est la moitié de $${nb(2 * R)}$ cm.` : `Le rayon est $${nb(R)}$ cm.`}`,
solution: `On cherche ${quoi}. La réponse est donc en ${u}.\n\n${dia ? `Le rayon est $${nb(2 * R)} \\div 2 = ${nb(R)}$ cm.` : `Le rayon est $${nb(R)}$ cm.`}${G.atelierSolides.boule({ r: `${txt(R)} cm` })}Le calcul est ${calcul(R)}. On trouve environ $${nb(Math.round(x))}$ ${u}.`
});
},
() => {
const cas = pick([0, 1, 1, 2, 3, 3]), dia = rnd(0, 3) > 0, R = rnd(6, 20) / 2, d = [0, () => rnd(2, 2 * R - 1) / 2, R, () => (dia ? rnd(2 * R + 1, 4 * R - 1) / 2 : R + rnd(1, 8) / 2)][cas], h = typeof d === 'function' ? d() : d;
const CHOIX = ['Un grand cercle, de même rayon que la sphère', 'Un cercle plus petit qu\'un grand cercle', 'Un seul point', 'Rien : le plan ne touche pas la sphère'];
const M = [
'Un grand cercle a pour centre $O$. Le plan passe-t-il par $O$ ?',
cas ? 'Compare la distance du plan au centre avec le **rayon** de la sphère, pas avec son diamètre.' : 'Le plan passe par $O$ : à quelle distance de $O$ sont les points du cercle obtenu ?',
'Le plan ne touche la sphère qu\'en un seul point si sa distance au centre est exactement égale au rayon. Est-ce le cas ?',
'Le plan ne rencontre pas la sphère si sa distance au centre est plus grande que le rayon. Est-ce le cas ?'
];
const u = 56 / Math.max(R, h), r = R * u, y = -h * u, w = Math.sqrt(Math.max(0, r * r - y * y));
const figure = fig(`Sphère de centre O vue de profil : un cercle de rayon ${txt(R)} cm. Le plan est une ligne horizontale${h ? `, à ${txt(h)} cm au-dessus de O` : ' qui passe par O'}.`,
cercle(0, 0, r, { fond: C.bleu, f: 0.1 }) + L(-92, y, 92, y, { c: C.gris }) + (w ? L(-w, y, w, y, { c: C.rouge, w: 3.4 }) : '') + (h ? L(0, 0, 0, y, { c: C.bleu }) + T(cas === 1 && h * u < 26 ? 36 : 8, y / 2 + 5, `${txt(h)} cm`, Object.assign({ a: 'start', c: C.bleu }, GRAS)) : '') + point([0, 0]) + T(-10, 15, 'O', GRAS) + (cas === 2 ? point([0, y], C.rouge) : '') + T(96, y + 5, 'plan', { a: 'start', t: 13 }));
return qcm({
title: 'Le plan coupe-t-il la sphère ?', skill: 'Reconnaître la section d\'une sphère par un plan',
statement: `Une sphère de centre $O$ a un ${dia ? 'diamètre' : 'rayon'} de $${nb(dia ? 2 * R : R)}$ cm. Un plan passe ${h ? `à $${nb(h)}$ cm de $O$` : 'par $O$'}.\n\nQuelle est la section de la sphère par ce plan ?`,
bon: CHOIX[cas], faux: [0, 1, 2, 3].filter((j) => j !== cas).map((j) => [CHOIX[j], M[j]]),
hint1: 'Compare la distance entre le plan et le centre $O$ avec le rayon de la sphère.', hint2: `Le rayon mesure $${nb(R)}$ cm. ${h ? `Le plan est à $${nb(h)}$ cm de $O$ : est-ce plus, moins ou autant ?` : 'Le plan passe par $O$ : la distance est nulle.'}`,
solution: `${dia ? `Le rayon de la sphère est $${nb(2 * R)} \\div 2 = ${nb(R)}$ cm.` : `Le rayon de la sphère est $${nb(R)}$ cm.`} ${cas === 2 ? 'Le plan est exactement à cette distance du centre.' : h ? `Le plan est à $${nb(h)}$ cm du centre, et $${nb(h)} ${cas === 1 ? '<' : '>'} ${nb(R)}$.` : 'Le plan passe par le centre.'}${figure}${['La section est un **grand cercle**, de même rayon que la sphère.', 'Le plan coupe la sphère : la section est un **cercle plus petit** qu\'un grand cercle.', 'Le plan est tangent à la sphère : il la touche en **un seul point**.', 'Tous les points du plan sont trop loin du centre : la section est **vide**.'][cas]}`
});
},
() => {
const pas = pick([20, 20, 30]), [i, j] = cherche(() => [rnd(1, 60 / pas), rnd(1, 60 / pas)], ([i, j]) => i !== j), [s, e] = [pick([1, -1]), pick([1, -1])], l0 = pick([-8, 0, 8]);
const bon = [s * i, e * j], faux = [[s * j, e * i], ...melange([[-s * i, e * j], [s * i, -e * j], [s * j, -e * i], [-s * i, -e * j]]).slice(0, 2)], lettres = tire(['F', 'G', 'K', 'M', 'P', 'R', 'T', 'V'], 4), points = [bon, ...faux];
const { P, parallele, meridien } = globe(112, 10, l0), F = { c: C.gris, w: 0.9 }, X = { w: 2.6 }, bouts = [P(-75, 0), P(0, l0 - 90)], lignes = Array.from({ length: Math.ceil(90 / pas) - 1 }, (_, k) => (k + 1) * pas);
const rang = (n, u, v) => `${Math.abs(n)} ${pl(n, 'ligne')} ${n > 0 ? u : v}`, ou = ([p, l]) => `${rang(p, 'au-dessus de l\'équateur', 'au-dessous de l\'équateur')} et ${rang(l, 'à droite du méridien de Greenwich', 'à gauche du méridien de Greenwich')}`;
const ordre = points.map((_, k) => k).sort((a, b) => (lettres[a] < lettres[b] ? -1 : 1));
const figure = fig(`Globe vu de face, lignes tracées tous les ${pas} degrés. ${ordre.map((k) => `Point ${lettres[k]} : ${ou(points[k])}`).join('. ')}.`,
cercle(0, 0, 112, { fond: C.bleu, f: 0.05 }) + lignes.map((p) => parallele(p, F) + parallele(-p, F)).join('') + lignes.map((l) => meridien(l, F) + meridien(-l, F)).join('') + parallele(0, X) + meridien(0, X)
+ points.map(([p, l], k) => { const Q = P(p * pas, l * pas); return point(Q, C.rouge) + T(Q[0] + 11, Q[1] - 6, lettres[k], Object.assign({ c: C.rouge }, GRAS)); }).join('') + T(bouts[1][0] - 5, bouts[1][1] + 5, 'équateur', { a: 'end', t: 13 }) + T(bouts[0][0], 130, 'Greenwich', { t: 13 }));
const N = ([p, l]) => `${p > 0 ? 'au Nord' : 'au Sud'} et ${l > 0 ? 'à l\'Est' : 'à l\'Ouest'}`, cible = lieu([bon[0] * pas, bon[1] * pas]);
const dit = ([p, l]) => (Math.abs(p) === j ? 'As-tu échangé la latitude et la longitude ? La première coordonnée se compte à partir de l\'équateur.' : p !== bon[0] && l !== bon[1] ? 'Les deux nombres conviennent, pas les directions. Que veulent dire les lettres N, S, E et O ?'
: p !== bon[0] ? 'Vérifie la latitude : de quel côté de l\'équateur faut-il aller ?' : 'Vérifie la longitude : de quel côté du méridien de Greenwich faut-il aller ?');
return qcm({
title: 'Retrouver un point sur le globe', skill: 'Repérer un point avec sa latitude et sa longitude',
statement: `Sur ce globe, les parallèles et les méridiens sont tracés tous les $${pas}$ degrés. L'équateur et le méridien de Greenwich sont en trait épais.${figure}Quel point a pour coordonnées ${cible} ?`,
bon: `Le point $${lettres[0]}$`, faux: faux.map((f, k) => [`Le point $${lettres[k + 1]}$`, dit(f)]),
hint1: 'La première coordonnée est la latitude : elle se compte à partir de l\'équateur. La seconde est la longitude.', hint2: `Pour la latitude, $${i * pas} \\div ${pas} = ${i}$ : on compte $${i}$ ${pl(i, 'ligne')} à partir de l'équateur. Fais de même pour la longitude.`,
solution: `Le point cherché est ${N(bon)}.\n\n• Latitude ${la(bon[0] * pas)} : on part de l'équateur et on compte $${i * pas} \\div ${pas} = ${i}$ ${pl(i, 'ligne')} vers le ${s > 0 ? 'haut' : 'bas'}.\n• Longitude ${lo(bon[1] * pas)} : on part du méridien de Greenwich et on compte $${j * pas} \\div ${pas} = ${j}$ ${pl(j, 'ligne')} vers la ${e > 0 ? 'droite' : 'gauche'}.\n\nOn arrive au point **$${lettres[0]}$**.`
});
}
],
2: [
() => {
const [quoi, a, b] = pick([['une boule de Noël', 7, 12], ['un globe terrestre', 20, 40], ['un ballon de handball', 16, 19], ['une boule de bowling', 21, 22], ['une grosse orange', 8, 10], ['un melon bien rond', 12, 18]]), c = rnd(a, b), R = c / 2, cube = c ** 3, V = Math.PI * cube / 6;
const choix = (x) => `Environ $${nb(Math.round(x))}$ cm³`, boite = `$${nb(cube)}$ cm³`;
return qcm({
title: 'Un seul volume est possible', skill: 'Contrôler l\'ordre de grandeur d\'un volume',
statement: `Une boîte cubique de $${c}$ cm de côté contient ${quoi}, qui touche ses six faces.\n\nUn seul de ces volumes peut être celui de la boule. Lequel ?`,
bon: choix(V), faux: melange([
[choix(8 * V), `C'est plus que le volume de la boîte entière, ${boite}. As-tu calculé avec le rayon ?`],
[choix(cube), 'C\'est le volume de la boîte entière. Or la boule laisse du vide dans les huit coins.'],
[choix(Math.PI * c * c), `La boîte a un volume de ${boite} : ta réponse n'en atteint pas la moitié. As-tu utilisé la formule d'une aire ?`],
[choix(0.75 * V), `La boîte a un volume de ${boite} : ta réponse n'en atteint pas la moitié. As-tu oublié un nombre dans la formule ?`]
]),
hint1: 'Calcule d\'abord le volume de la boîte. La boule peut-elle être plus grande que sa boîte ?', hint2: `Le volume de la boîte est $${c}^3 = ${nb(cube)}$ cm³. Le rayon de la boule est $${c} \\div 2 = ${nb(R)}$ cm : utilise la formule du volume d'une boule.`,
solution: `Le volume de la boîte est $${c}^3 = ${nb(cube)}$ cm³. La boule est plus petite que sa boîte.\n\nLe rayon de la boule est $${c} \\div 2 = ${nb(R)}$ cm.${fig(`Boîte vue de face : un carré de ${c} cm de côté. Un cercle de rayon ${txt(R)} cm touche ses quatre côtés.`, rect(-60, -60, 120, 120) + cercle(0, 0, 60, { fond: C.bleu, f: 0.12 }) + L(0, 0, 60, 0, { c: C.rouge }) + T(31, -7, `${txt(R)} cm`, { c: C.rouge, h: 1 }) + point([0, 0]) + T(0, 78, `${c} cm`))}Son volume est donc :\n\n$$\\frac{4}{3} \\times \\pi \\times ${nb(R)}^3 \\approx ${nb(Math.round(V))}$$\n\nLa boule a un volume d'environ **$${nb(Math.round(V))}$ cm³**. Elle occupe un peu plus de la moitié de la boîte, et c'est toujours le cas.`
});
},
() => {
const [[A, a], [B, b], t] = cherche(() => [pick(VILLES), pick(VILLES), rnd(1, 22)], ([[, a], [, b], t]) => { const d = (b - a) / 15; return Math.abs(d) > 1 && Math.abs(d) < 12 && t + d > 0 && t + d < 24 && t !== -2 * d; });
const d = (b - a) / 15, n = t + d, s = Math.sign(d), m = a * b > 0, [g, h] = [Math.max(Math.abs(a), Math.abs(b)), Math.min(Math.abs(a), Math.abs(b))], e = Math.abs(b - a), autre = (m ? g + h : g - h) / 15, heures = (x) => (x > 0 && x < 24 ? x : NaN);
const ECART = 'As-tu bien calculé l\'écart ? Regarde de quel côté du méridien de Greenwich se trouve chacune des deux villes.';
return exo({
title: 'L\'heure au Soleil', skill: 'Relier un écart de longitude et un écart d\'heure',
statement: `À ${A} (longitude ${lo(a)}), il est $${t}$ h à l'heure du Soleil. Quelle heure est-il au même instant, à l'heure du Soleil, à ${B} (longitude ${lo(b)}) ?\n\n*La Terre fait un tour en $24$ heures. Écrire seulement le nombre d'heures.*`, answer: String(n),
hint1: 'De combien de degrés la Terre tourne-t-elle en une heure ? Cherche ensuite l\'écart entre les deux longitudes.', hint2: `La Terre tourne de $360 \\div 24 = 15$ degrés en une heure. L'écart de longitude est $${g} ${m ? '-' : '+'} ${h} = ${e}$ degrés. ${B} est-elle plus à l'Est ou plus à l'Ouest ?`,
solution: `**Écart de longitude.** Les deux villes sont ${m ? 'du même côté' : 'de part et d\'autre'} du méridien de Greenwich : on ${m ? 'soustrait' : 'ajoute'}, $${g} ${m ? '-' : '+'} ${h} = ${e}$ degrés.\n\n**Écart d'heure.** En une heure, la Terre tourne de $360 \\div 24 = 15$ degrés. Et $${e} \\div 15 = ${Math.abs(d)}$ : l'écart est de $${Math.abs(d)}$ heures.\n\n**Sens.** ${B} est plus à l'${s > 0 ? 'Est' : 'Ouest'} : il y est plus ${s > 0 ? 'tard' : 'tôt'}. $${t} ${s > 0 ? '+' : '-'} ${Math.abs(d)} = ${n}$ : il y est **${n} h**.`,
fautes: prevues(n, [
[heures(t - d), 'Vérifie le sens : le Soleil se lève d\'abord à l\'Est. Laquelle des deux villes est le plus à l\'Est ?'],
[heures(t + s * autre), ECART], [heures(t - s * autre), 'Vérifie l\'écart : de quel côté de Greenwich est chaque ville ? Vérifie aussi le sens : où est-il le plus tard ?'],
[Math.abs(d), 'C\'est un écart, en heures. On demande l\'heure qu\'il est.'], [t, 'Les deux villes n\'ont pas la même longitude : l\'heure au Soleil ne peut pas y être la même.']
])
});
},
() => {
const [p, l, dp, dl] = cherche(() => [rnd(-9, 9, [0]), rnd(-12, 12, [0]), rnd(-11, 11, [0]), rnd(-13, 13, [0])].map((x) => 5 * x), ([p, l, u, v]) => Math.min(...[u, v, p, p + u, 2 * l, 2 * (l + v)].map(Math.abs)) > 10 && (p * (p + u) < 0 || l * (l + v) < 0) && Math.abs(p + u) < 65 && Math.abs(l + v) < 85 && Math.abs(p - u) < 90);
const P = p + dp, Q = l + dl, NS = dp > 0 ? 'le Nord' : 'le Sud', EO = dl > 0 ? 'l\'Est' : 'l\'Ouest';
const etape = (x, dx, ligne, de, ecrit, v) => { const y = x + dx, [u, w] = [Math.abs(x), Math.abs(dx)]; return x * y < 0 ? `on part de ${ecrit(x)} vers ${v}. Après $${u}$ degrés, on atteint ${ligne}. Il reste $${w} - ${u} = ${w - u}$ degrés : **${ecrit(y)}**.` : x * dx > 0 ? `on part de ${ecrit(x)} vers ${v}, en s'éloignant ${de} : $${u} + ${w} = ${u + w}$, donc **${ecrit(y)}**.` : `on part de ${ecrit(x)} vers ${v}, en se rapprochant ${de} : $${u} - ${w} = ${u - w}$, donc **${ecrit(y)}**.`; };
const LAT = 'Vérifie la latitude : l\'avion traverse-t-il l\'équateur ? De quel côté est-il à la fin ?', LON = 'Vérifie la longitude : l\'avion traverse-t-il le méridien de Greenwich ? De quel côté est-il à la fin ?';
const k = 1.35, X = (x) => k * x, Y = (y) => -k * y, [x0, x1] = [Math.min(l, Q, 0) - 14, Math.max(l, Q, 0) + 14], [y0, y1] = [Math.min(p, P, 0) - 12, Math.max(p, P, 0) + 16], D = [X(l), Y(p)], E = [X(l), Y(P)], A = [X(Q), Y(P)], bout = Q * dl > 0;
const figure = fig(`Trajet de l'avion : du départ ${lieu([p, l])} à l'arrivée ${lieu([P, Q])}, d'abord vers ${NS}, puis vers ${EO}.`,
L(X(x0), 0, X(x1), 0, { w: 1.6 }) + L(0, Y(y0), 0, Y(y1), { w: 1.6 }) + fleche(D, E, { c: C.bleu, w: 2.6 }) + fleche(E, A, { c: C.rouge, w: 2.6 }) + point(D) + point(A)
+ T(X(x1) + 5, 5, 'équateur', { a: 'start', t: 13 }) + T(0, Y(y1) - 7, 'Greenwich', { t: 13 }) + T(D[0] + 9 * Math.sign(l), D[1] + 5, 'départ', Object.assign({ t: 13, a: l > 0 ? 'start' : 'end' }, GRAS)) + T(A[0] + (bout ? 9 * Math.sign(Q) : 0), A[1] + (bout ? 5 : dp > 0 ? -10 : 19), 'arrivée', Object.assign({ t: 13, a: Q > 0 ? 'start' : 'end' }, GRAS)));
return qcm({
title: 'Se déplacer sur le globe', skill: 'Calculer de nouvelles coordonnées après un déplacement',
statement: `Un avion part du point ${lieu([p, l])}. Il vole d'abord droit vers ${NS} : sa latitude change de $${Math.abs(dp)}$ degrés. Il vole ensuite droit vers ${EO} : sa longitude change de $${Math.abs(dl)}$ degrés.\n\nQuelles sont les coordonnées du point d'arrivée ?`,
bon: lieu([P, Q]), faux: melange([[lieu([-P, Q]), LAT], [lieu([P, -Q]), LON], [lieu([p - dp, Q]), `Vérifie la latitude : en allant vers ${NS}, l'avion se rapproche-t-il d'abord de l'équateur ?`], [lieu([P, l - dl]), `Vérifie la longitude : en allant vers ${EO}, l'avion se rapproche-t-il d'abord du méridien de Greenwich ?`], [lieu([-P, -Q]), 'Vérifie les deux lettres : suis le trajet degré par degré à partir du départ. Quelles lignes traverse-t-il ?']]),
hint1: 'Traite séparément la latitude et la longitude. L\'avion traverse-t-il l\'équateur ? Et le méridien de Greenwich ?', hint2: `Au départ, la latitude est ${la(p)}. En allant vers ${NS}, l'avion ${p * dp > 0 ? 's\'éloigne' : 'se rapproche'} de l'équateur : ${p * P < 0 ? `il l'atteint après $${Math.abs(p)}$ degrés, puis il continue` : `il ${p * dp > 0 ? 'faut ajouter' : 'faut soustraire'} $${Math.abs(dp)}$ degrés`}.`,
solution: `On suit le trajet coordonnée par coordonnée.\n\n• Latitude : ${etape(p, dp, 'l\'équateur', 'de l\'équateur', la, NS)}\n• Longitude : ${etape(l, dl, 'le méridien de Greenwich', 'du méridien de Greenwich', lo, EO)}${figure}L'avion arrive au point **${lieu([P, Q])}**.`
});
}
],
3: [
() => {
const mode = pick([0, 0, 1, 2]), cube = (x) => Math.round(x ** 3 * 1000) / 1000, somme = (l) => l.reduce((s, x) => s + x, 0);
const [enonce, R, lignes, erreurs, dit] = mode === 0 ? (() => {
const l = melange(pick([[3, 4, 5], [1, 6, 8], [6, 8, 10], [2, 12, 16], [9, 12, 15], [7, 14, 17]])), R = Math.round(Math.cbrt(somme(l.map(cube)))), u = R > 9 ? 'mm' : 'cm';
return [`On fait fondre trois ${u === 'mm' ? 'billes d\'étain' : pick(['boules de cire', 'boules de chocolat', 'boules de savon'])}, de rayons $${l[0]}$ ${u}, $${l[1]}$ ${u} et $${l[2]}$ ${u}, pour couler une seule boule. Rien n'est perdu.\n\nQuel est le rayon, en ${u}, de la nouvelle boule ?`, R,
`Chaque volume contient le même nombre $\\dfrac{4}{3} \\times \\pi$. On ajoute donc les cubes des rayons :\n\n$$\\begin{aligned} R^3 &= ${l.map((x) => `${x}^3`).join(' + ')} \\\\ &= ${l.map((x) => nb(cube(x))).join(' + ')} = ${nb(cube(R))} \\end{aligned}$$`,
[[somme(l), 'As-tu ajouté les rayons ? Ce sont les **volumes** qui s\'ajoutent. Trois boules côte à côte seraient bien plus longues qu\'une seule boule fondue.'], [Math.round(Math.sqrt(somme(l.map((x) => x * x))) * 100) / 100, 'As-tu ajouté les carrés des rayons ? Un volume contient $R^3$, pas $R^2$.'], [somme(l) / 3, 'La nouvelle boule contient toute la matière des trois autres : son rayon dépasse celui de la plus grosse.']],
`Écris l'égalité des volumes, puis divise tout par $\\dfrac{4}{3} \\times \\pi$ : $R^3 = ${l.map((x) => `${x}^3`).join(' + ')}$. Cherche ensuite $R$ par essais.`, u];
})() : mode === 1 ? (() => {
const k = pick([2, 3, 4]), n = k ** 3, r = pick(k > 2 ? [1, 1.5, 2, 3] : [1.5, 2, 2.5, 3, 4]), R = k * r;
return [`On fait fondre $${n}$ ${pick(['boules de cire identiques', 'boules de chocolat identiques', 'boules de savon identiques'])}, de rayon $${nb(r)}$ cm, pour couler une seule boule. Rien n'est perdu.\n\nQuel est le rayon, en cm, de cette boule ?`, R,
`Chaque volume contient le même nombre $\\dfrac{4}{3} \\times \\pi$. Donc :\n\n$$R^3 = ${n} \\times ${nb(r)}^3 = ${nb(cube(R))}$$`,
[[n * r, `As-tu multiplié le rayon par $${n}$ ? C'est le **volume** qui est $${n}$ fois plus grand. Que devient un volume quand on double le rayon ?`], [Math.round(Math.sqrt(n) * r * 100) / 100, 'Un volume contient $R^3$, pas $R^2$. Par quel nombre faut-il multiplier le rayon ?'], [k, 'C\'est le nombre par lequel le rayon est multiplié. Il reste à calculer le rayon.']],
`Le volume de la grosse boule est $${n}$ fois celui d'une boule de départ, donc $R^3 = ${n} \\times ${nb(r)}^3$. Cherche $R$ par essais.`, 'cm'];
})() : (() => {
const [a, h, R] = pick([[2, 9, 3], [1.5, 16, 3], [1, 36, 3], [4, 18, 6], [8, 4.5, 6], [3, 32, 6], [1, 4.5, 1.5], [3, 13.5, 4.5], [6, 27, 9]]);
return [`On fait fondre une bougie en forme de cylindre, de rayon $${nb(a)}$ cm et de hauteur $${nb(h)}$ cm, pour couler une boule. Rien n'est perdu.\n\nQuel est le rayon, en cm, de cette boule ?`, R,
`Le volume du cylindre est $\\pi \\times ${nb(a)}^2 \\times ${nb(h)} = ${nb(a * a * h)}\\pi$ cm³. C'est aussi celui de la boule :\n\n$$\\begin{aligned} \\frac{4}{3} \\times \\pi \\times R^3 &= ${nb(a * a * h)}\\pi \\\\ R^3 &= ${nb(a * a * h)} \\times \\frac{3}{4} = ${nb(cube(R))} \\end{aligned}$$`,
[[a, 'C\'est le rayon du cylindre. Compare plutôt les deux volumes.'], [h, 'C\'est la hauteur du cylindre. Compare plutôt les deux volumes.'], [h / 2, 'Une boule aussi haute que le cylindre n\'a pas forcément le même volume. Écris l\'égalité des deux volumes.'], [Math.round(Math.cbrt(a * a * h) * 100) / 100, 'As-tu tenu compte du nombre $\\dfrac{4}{3}$ dans le volume de la boule ?']],
`Le volume du cylindre est $\\pi \\times ${nb(a)}^2 \\times ${nb(h)} = ${nb(a * a * h)}\\pi$ cm³. Écris qu'il est égal à $\\dfrac{4}{3} \\times \\pi \\times R^3$, puis cherche $R$ par essais.`, 'cm'];
})();
const bas = Number.isInteger(R) ? R - 1 : Math.floor(R);
return exo({
title: 'Refondre en une seule boule', skill: 'Retrouver un rayon d\'après un volume', statement: enonce, answer: String(R).replace('.', ','),
hint1: 'Quand on fait fondre un solide, sa forme change. Quelle grandeur ne change pas ?', hint2: dit,
solution: `Le volume total ne change pas. On note $R$ le rayon de la nouvelle boule.\n\n${lignes}\n\nOn cherche $R$ par essais : ${bas > 0 ? `$${nb(bas)}^3 = ${nb(cube(bas))}$, c'est trop petit, et ` : ''}$${nb(R)}^3 = ${nb(cube(R))}$.\n\nLe rayon de la nouvelle boule est **$${nb(R)}$ ${mode ? 'cm' : R > 9 ? 'mm' : 'cm'}**.`,
fautes: prevues(R, [...erreurs, [cube(R), 'C\'est $R^3$, pas $R$. Cherche par essais le nombre dont le cube vaut ce résultat.'], [Math.round(cube(R) / 3 * 100) / 100, '$R^3$ veut dire $R \\times R \\times R$, et non $3 \\times R$. Cherche $R$ par essais.']])
});
},
() => {
const [d, r, R] = cherche(() => { const [a, b, c] = pick([[8, 15, 17], [12, 16, 20], [15, 20, 25], [7, 24, 25], [10, 10.5, 14.5], [6, 17.5, 18.5], [7.5, 10, 12.5], [4.5, 20, 20.5]]); return pick([[a, b, c], [b, a, c]]); }, ([d, , R]) => R - d > 1.9), haut = rnd(0, 1), h = haut ? R + d : R - d, fond = rnd(0, 1), QUOI = haut ? 'plus' : 'moins';
const u = 70 / R, y = haut ? -d * u : d * u, w = r * u, arc = suite(36, (t) => { const m = Math.asin(y / 70), s = m + (Math.PI - 2 * m) * t; return [70 * Math.cos(s), 70 * Math.sin(s)]; });
const eau = polygone(arc, { fond: C.bleu, f: 0.25, w: 0 }) + ligne(suite(60, (t) => { const s = 0.17 - Math.PI / 2 + (2 * Math.PI - 0.34) * t; return [70 * Math.cos(s), 70 * Math.sin(s)]; })) + L(-w, y, w, y, { c: C.bleu, w: 2.4 }) + point([0, 0]) + T(-11, haut ? 16 : -6, 'O', GRAS);
const coupe = (dit, plus) => fig(`Aquarium en forme de sphère de centre O, vu en coupe. L'eau le remplit à ${QUOI} de la moitié.${dit}`, eau + plus);
const aide = coupe(` H est le centre de la surface de l'eau, M un point de son bord : OH = ${txt(d)} cm, HM = ${txt(r)} cm et OM = ${txt(R)} cm.`,
L(0, 0, 0, y, { c: C.rouge }) + L(0, 0, w, y, { c: C.rouge }) + droit([0, y], [0, 0], [w, y]) + point([0, y]) + point([w, y]) + T(-11, y + (haut ? 16 : -6), 'H', GRAS) + T(w + 13, y + 5, 'M', GRAS));
const tri = `$OHM$ est rectangle en $H$, donc d'après le théorème de Pythagore :\n\n`;
return exo({
title: 'La surface de l\'eau dans l\'aquarium', skill: 'Utiliser la section d\'une sphère dans un problème',
statement: `Un aquarium a la forme d'une sphère de rayon $${nb(R)}$ cm, ouverte en haut. ${fond ? `La surface de l'eau est un disque de rayon $${nb(r)}$ cm. L'aquarium est rempli à **${QUOI}** de la moitié.` : `On y verse de l'eau. À l'endroit le plus profond, la hauteur d'eau est de $${nb(h)}$ cm.`}${coupe('', '')}${fond ? 'Quelle est la hauteur d\'eau, en cm, à l\'endroit le plus profond ?' : 'La surface de l\'eau est un disque. Quel est son rayon, en cm ?'}`,
answer: String(fond ? h : r).replace('.', ','),
hint1: 'Note $H$ le centre de la surface de l\'eau et $M$ un point de son bord. Que sait-on du triangle $OHM$ ?',
hint2: fond ? `$OM = ${nb(R)}$ cm et $HM = ${nb(r)}$ cm : calcule $OH$ avec le théorème de Pythagore. Le fond est à $${nb(R)}$ cm sous $O$ : faut-il ajouter $OH$ ou le soustraire ?` : `Le fond est à $${nb(R)}$ cm sous $O$. L'écart entre $${nb(h)}$ et $${nb(R)}$ donne $OH$. Utilise ensuite le théorème de Pythagore.`,
solution: `Soit $H$ le centre de la surface de l'eau et $M$ un point de son bord.${aide}${fond
                ? `${tri}$$\\begin{aligned} OH^2 &= ${nb(R)}^2 - ${nb(r)}^2 = ${nb(d * d)} \\\\ OH &= ${nb(d)} \\end{aligned}$$\n\nL'aquarium est rempli à ${QUOI} de la moitié : $H$ est ${haut ? 'au-dessus' : 'au-dessous'} de $O$. La hauteur d'eau est $${nb(R)} ${haut ? '+' : '-'} ${nb(d)} = ${nb(h)}$, donc **$${nb(h)}$ cm**.`
                : `Le fond est à $${nb(R)}$ cm sous $O$, donc $OH = ${haut ? `${nb(h)} - ${nb(R)}` : `${nb(R)} - ${nb(h)}`} = ${nb(d)}$ cm.\n\n${tri}$$\\begin{aligned} HM^2 &= ${nb(R)}^2 - ${nb(d)}^2 = ${nb(r * r)} \\\\ HM &= ${nb(r)} \\end{aligned}$$\n\nLe rayon de la surface de l'eau est **$${nb(r)}$ cm**.`}`,
fautes: fond ? prevues(h, [
[d, 'C\'est la distance entre le centre $O$ et la surface de l\'eau. La hauteur d\'eau se mesure depuis le fond.'], [haut ? R - d : R + d, 'Relis l\'énoncé : la surface de l\'eau est-elle au-dessus ou au-dessous du centre $O$ ?'],
[d * d, 'C\'est $OH^2$. Il reste à trouver $OH$, puis la hauteur d\'eau.'], [R + r, 'As-tu ajouté deux longueurs qui ne sont pas sur la même droite ? Trace le triangle $OHM$.'], [Math.abs(R - r), 'As-tu soustrait deux longueurs qui ne sont pas sur la même droite ? Trace le triangle $OHM$.'], [Math.round(Math.hypot(R, r) * 100) / 100, 'L\'hypoténuse est $[OM]$, un rayon de la sphère : c\'est le plus grand côté du triangle.']
]) : prevues(r, [
[r * r, 'C\'est $HM^2$, le carré du rayon cherché. Il reste une étape.'], [d, 'C\'est la distance entre le centre $O$ et la surface de l\'eau. Il reste à calculer le rayon du disque.'], [h, 'C\'est la hauteur d\'eau, donnée par l\'énoncé. On demande le rayon de la surface de l\'eau.'], ...(h < R ? [[Math.round(Math.sqrt(R * R - h * h) * 100) / 100, 'La hauteur d\'eau se mesure depuis le fond. Dans le triangle $OHM$, il faut la distance $OH$, depuis le centre.']] : []),
[2 * r, 'C\'est le diamètre du disque. On demande son rayon.'], [Math.round(Math.hypot(R, d) * 100) / 100, 'L\'hypoténuse est $[OM]$, un rayon de la sphère : c\'est le plus grand côté du triangle.'], [Math.abs(R - d), 'As-tu soustrait deux longueurs qui ne sont pas sur la même droite ? Trace le triangle $OHM$.']
])
});
},
() => {
const n = rnd(1, 4), p0 = rnd(3, 15), p = 5 * p0, l = 5 * rnd(3, 33, [p0]), a = 5 * rnd(2, 8), b = 5 * rnd(2, 8, [a / 5]), oppose = rnd(0, 1), somme = rnd(0, 1), DEUX = (x) => `Deux villes de même longitude, l'une à ${la(a)} et l'autre à ${la(-b)}, sont séparées de $${x}$ degrés le long de leur méridien.`, POURQUOI = `Elles sont de part et d'autre de l'équateur : on ajoute, $${a} + ${b} = ${a + b}$.`, M = lieu([p, l]);
const V = [
[`Tous les points de latitude ${la(p)} sont à la même distance du pôle Nord.`, `Ils sont sur un même parallèle. Sur chaque méridien, il reste $90 - ${p} = ${90 - p}$ degrés jusqu'au pôle.`],
['Le long d\'un méridien, un degré de latitude représente environ $111$ km.', 'Un grand cercle mesure environ $40\\,000$ km pour $360$ degrés, et $40\\,000 \\div 360 \\approx 111$.'],
[`Il est midi au Soleil au même instant pour tous les points de longitude ${lo(l)}.`, 'L\'heure au Soleil ne dépend que de la longitude. Ces points sont sur un même méridien.'],
...(somme ? [[DEUX(a + b), POURQUOI]] : []),
...(oppose ? [[`Le point diamétralement opposé à ${M} est ${lieu([-p, l - 180])}.`, `La latitude change d'hémisphère. Pour la longitude, les deux méridiens sont opposés : $180 - ${l} = ${180 - l}$.`]] : [])
];
const F = [
pick([['Tous les parallèles ont la même longueur.', 'Les parallèles raccourcissent de l\'équateur vers les pôles. Ce sont les méridiens qui ont tous la même longueur.'], [`Dix degrés de longitude représentent la même distance à l'équateur et à la latitude ${la(p)}.`, 'Les méridiens se rapprochent quand on va vers les pôles : la distance est plus petite loin de l\'équateur.']]),
[`Tous les points de longitude ${lo(l)} sont à la même distance de l'équateur.`, 'Ils sont sur un même méridien, qui va d\'un pôle à l\'autre : leurs latitudes sont différentes.'],
[`Au point ${M}, la longitude est de $${p}$ degrés.`, `Le premier nombre est la latitude. La longitude est de $${l}$ degrés.`], [`Un lieu de la Terre peut avoir une latitude de $${90 + a}$ degrés.`, 'La latitude vaut $0$ à l\'équateur et ne dépasse jamais $90$ degrés, sa valeur aux pôles.'],
[`Le plus court chemin entre deux villes de latitude ${la(p)} suit toujours leur parallèle.`, 'Le plus court chemin suit un grand cercle. Or ce parallèle n\'est pas un grand cercle.'],
...(somme ? [] : [[DEUX(Math.abs(a - b)), POURQUOI]]), ...(oppose ? [] : [[`Le point diamétralement opposé à ${M} est ${lieu([-p, -l])}.`, `La latitude est juste, pas la longitude : les deux méridiens doivent être opposés, et $180 - ${l} = ${180 - l}$.`]])
];
return multi({
titre: 'Méridiens et parallèles, vrai ou faux', competence: 'Raisonner sur la latitude et la longitude',
sujet: 'On assimile la Terre à une sphère, dont un grand cercle mesure environ $40\\,000$ km.',
propositions: tire(V, n).map(([t, q]) => ({ t, v: true, p: q })).concat(tire(F, 5 - n).map(([t, q]) => ({ t, v: false, p: q }))),
indice: 'Fais un croquis d\'un globe. Qu\'ont en commun les points d\'un même parallèle ? Et ceux d\'un même méridien ?', indice2: 'Sur un parallèle, la latitude est fixe. Sur un méridien, c\'est la longitude. Vérifie chaque proposition sur un exemple simple, près d\'un pôle.'
});
}
],
4: [
() => {
const { nom } = prenom(), l = cherche(() => pick([() => -rnd(16, 74), () => -rnd(16, 74), () => rnd(52, 94), () => rnd(150, 174), () => -rnd(125, 165)])(), (x) => x % 15), m = 720 - 4 * l, E = Math.abs(m - 720), [h, mn] = [Math.floor(E / 60), E % 60], O = l < 0, heure = (t) => `$${Math.floor(t / 60)}$ h${t % 60 ? ` $${String(t % 60).padStart(2, '0')}$` : ''}`;
const deux = (x, s) => [[x, s], [-x, s]];
return exo({
title: 'Trouver sa longitude en mer', skill: 'Calculer une longitude d\'après l\'heure au Soleil',
statement: `En plein océan, ${nom} note l'instant où le Soleil est au plus haut : à l'heure du Soleil, il est midi sur son bateau. Au même instant, sa montre, restée à l'heure du Soleil de Greenwich, indique ${heure(m)}.\n\nQuelle est la longitude du bateau, en degrés ?\n\n*Comme sur un GPS, on écrit une longitude Ouest avec le signe moins : $-20$ pour 20° O, $20$ pour 20° E.*`,
answer: String(l),
hint1: 'La Terre fait un tour en $24$ heures. En combien de minutes tourne-t-elle d\'un degré ? Et où le Soleil passe-t-il en premier : à l\'Est ou à l\'Ouest ?', hint2: `Une heure correspond à $15$ degrés, donc un degré à $60 \\div 15 = 4$ minutes. L'écart avec midi est de ${heure(E)}, soit $${E}$ minutes.`,
solution: `**Écart d'heure.** Entre midi et ${heure(m)}, il y a ${heure(E)}, soit ${h ? `$${h} \\times 60${mn ? ` + ${mn}` : ''} = ${E}$` : `$${E}$`} minutes.\n\n**Écart de longitude.** La Terre tourne de $360 \\div 24 = 15$ degrés en une heure, donc d'un degré en $60 \\div 15 = 4$ minutes. Et $${E} \\div 4 = ${E / 4}$ : l'écart est de $${E / 4}$ degrés.\n\n**Côté.** Il est ${O ? 'déjà plus tard' : 'encore plus tôt'} à Greenwich que sur le bateau. Le bateau est donc à l'**${O ? 'Ouest' : 'Est'}** de Greenwich.\n\nSa longitude est ${lo(l)}, ce qui s'écrit **$${l}$**.`,
fautes: prevues(l, [
[-l, 'Vérifie le signe : le Soleil passe d\'abord à l\'Est. Midi arrive-t-il sur le bateau avant ou après Greenwich ?'],
...deux(Math.round((h + mn / 100) * 1500) / 100, `Une heure a $60$ minutes : ${heure(E)} ne s'écrit pas $${nb(h + mn / 100)}$ h. Convertis plutôt l'écart en minutes.`),
...deux(15 * h, `As-tu tenu compte des $${mn}$ minutes ? À combien de minutes correspond un degré ?`), ...deux(15 * h + mn, `Les $${mn}$ minutes ne sont pas des degrés. À combien de minutes correspond un degré ?`),
...deux(E, 'C\'est l\'écart en minutes. Il reste à le convertir en degrés.'), ...deux(m / 4, 'C\'est l\'écart avec **midi** qui compte, et non l\'heure indiquée par la montre.')
])
});
},
() => {
const km = (x) => Math.round(x * 40000 / 360 / 100) * 100, [A, B, x] = cherche(() => { const [n, a, l, m, b] = pick(OPPOSEES), P = [[n, a, l], [m, b, l - 180]], [U, V] = pick([P, [P[1], P[0]]]); return [U, V, 180 - a - b]; }, ([, , x]) => { const r = x * 40000 / 360 % 100; return Math.abs(r - 50) > 12; }), [u, v] = [90 - A[1], 90 - B[1]], S = A[1] + B[1];
const R = 74, bord = (t) => [R * cos(t), -R * sin(t)], secteur = (a, b, c) => polygone([[0, 0], ...suite(12, (t) => bord(a + (b - a) * t).map((z) => 0.55 * z))], { fond: c, f: 0.25, c, w: 1.2 }), Q = [bord(180 - A[1]), bord(B[1])], angleAu = (t, s, c) => T(0.78 * R * cos(t), -0.78 * R * sin(t) + 5, s, Object.assign({ c, t: 13 }, GRAS));
const figure = fig(`Terre vue en coupe, le long des deux méridiens opposés, avec l'équateur horizontal et le pôle Nord en haut. À gauche ${A[0]}, à ${u}° du pôle ; à droite ${B[0]}, à ${v}° du pôle.`,
cercle(0, 0, R, { fond: C.bleu, f: 0.05 }) + L(-R, 0, R, 0, { w: 1.4 }) + L(0, 0, 0, -R, { c: C.gris, w: 1.4, d: '4 4' }) + secteur(180 - A[1], 90, C.bleu) + secteur(90, B[1], C.rouge) + trait([0, 0], Q[0], { w: 1.4 }) + trait([0, 0], Q[1], { w: 1.4 }) + ligne(suite(24, (t) => bord(180 - A[1] + (B[1] - 180 + A[1]) * t)), { c: C.vert, w: 4 }) + point(Q[0]) + point(Q[1]) + point(bord(90)) + point([0, 0])
+ angleAu(90 + u / 2, `${u}°`, C.bleu) + angleAu(90 - v / 2, `${v}°`, C.rouge) + T(0, -R - 10, 'pôle Nord', { t: 13 }) + T(0, 17, 'O', GRAS) + T(Q[0][0] - 8, Q[0][1] + 1, 'départ', { a: 'end', t: 13, g: 700 }) + T(Q[1][0] + 8, Q[1][1] + 1, 'arrivée', { a: 'start', t: 13, g: 700 }));
const loin = (y, s) => [[km(y), s], [Math.round(y * 40000 / 360), s]];
return exo({
title: 'Passer par le pôle', skill: 'Calculer une distance sur un grand cercle',
statement: `Un avion relie ${A[0]} ${lieu([A[1], A[2]])} à ${B[0]} ${lieu([B[1], B[2]])} par le plus court chemin.\n\nQuelle distance parcourt-il, en km ?\n\n*Un grand cercle de la Terre mesure environ $40\\,000$ km. Arrondir à la centaine.*`, answer: String(km(x)),
hint1: 'Compare les deux longitudes : que peut-on dire des deux méridiens ? Fais un croquis de la Terre en coupe.', hint2: `$${Math.abs(A[2])} + ${Math.abs(B[2])} = 180$ : les deux méridiens forment un grand cercle, qui passe par le pôle Nord. ${De(A[0])} au pôle, il y a $90 - ${A[1]} = ${u}$ degrés.`,
solution: `**Le chemin.** $${Math.abs(A[2])} + ${Math.abs(B[2])} = 180$ : les deux villes sont sur des méridiens opposés, qui forment un grand cercle. Le plus court chemin passe par le pôle Nord.${figure}**L'angle.** ${De(A[0])} au pôle : $90 - ${A[1]} = ${u}$ degrés. Du pôle à ${B[0]} : $90 - ${B[1]} = ${v}$ degrés. En tout : $${u} + ${v} = ${x}$ degrés.\n\n**La distance.**\n\n$$\\frac{${x}}{360} \\times 40\\,000 \\approx ${nb(Math.round(x * 40000 / 360))}$$\n\nL'avion parcourt environ **$${nb(km(x))}$ km**.`,
fautes: prevues(km(x), [
[Math.round(x * 40000 / 360), 'Le calcul est bon. Il reste à arrondir à la centaine.'],
...loin(S, 'Les latitudes se comptent à partir de l\'équateur. Ici, l\'avion passe par le pôle : quel angle y a-t-il entre une ville et le pôle ?'), ...loin(Math.abs(A[1] - B[1]), 'As-tu soustrait les latitudes ? Ces deux villes ne sont pas sur le même méridien : regarde leurs longitudes.'),
...loin(360 - x, 'C\'est le plus long chemin, celui qui passe par le pôle Sud.'), ...loin(180, 'C\'est la moitié d\'un grand cercle, d\'un pôle à l\'autre. Les deux villes sont plus proches que cela.'),
...loin(u, 'As-tu compté seulement le trajet entre une ville et le pôle ? Il y a deux trajets à ajouter.'), ...loin(v, 'As-tu compté seulement le trajet entre une ville et le pôle ? Il y a deux trajets à ajouter.'), [x, 'C\'est un angle, en degrés. Quelle distance représente-t-il sur un grand cercle ?']
])
});
},
() => {
const [[quoi, peau, D, e], k] = cherche(() => {
const [q, s, a, b, l] = pick([['Une orange bien ronde', 'son écorce', 7, 9, [0.4, 0.5, 0.6]], ['Un pamplemousse bien rond', 'son écorce', 10, 13, [0.8, 1]], ['Un melon bien rond', 'son écorce', 13, 17, [1, 1.5]], ['Une pastèque bien ronde', 'son écorce', 24, 34, [1.5, 2]], ['Une boule de mimolette', 'sa croûte', 18, 20, [0.5, 1]]]), d = rnd(a, b), e = pick(l);
return [[q, s, d, e], 1 - 2 * e / d];
}, ([, k]) => Math.abs((100 * (1 - k ** 3)) % 1 - 0.5) > 0.12);
const R = D / 2, r = R - e, n = Math.round(100 * (1 - k ** 3)), la1 = peau.replace(/^(son|sa) /, (s) => (s === 'son ' ? 'l\'' : 'la ')), pc = (x) => Math.round(100 * x), [V, W] = [4 / 3 * Math.PI * R ** 3, 4 / 3 * Math.PI * r ** 3].map((x) => (x < 1000 ? Math.round(x * 10) / 10 : Math.round(x)));
return exo({
title: 'La part de la peau', skill: 'Comparer les volumes de deux boules de même centre',
statement: `${quoi} a un diamètre de $${D}$ cm. ${peau[0].toUpperCase()}${peau.slice(1)} a une épaisseur de $${nb(e)}$ cm.\n\nQuel pourcentage du volume total ${la1} représente-t-elle ?\n\n*Arrondir à l'unité.*`, answer: String(n), placeholder: 'Ex. : 25',
hint1: `Quel est le rayon total ? Quand on enlève ${la1}, il reste une boule plus petite : quel est son rayon ?`, hint2: `Le rayon total est $${nb(R)}$ cm. Sans ${la1}, il reste une boule de rayon $${nb(R)} - ${nb(e)} = ${nb(r)}$ cm. Compare les deux volumes.`,
solution: `**Les deux boules.** Le rayon total est $${D} \\div 2 = ${nb(R)}$ cm. Sans ${la1}, il reste une boule de rayon $${nb(R)} - ${nb(e)} = ${nb(r)}$ cm.${fig(`Coupe par le centre : un cercle de rayon ${txt(R)} cm et, à l'intérieur, un cercle de même centre et de rayon ${txt(r)} cm.`, cercle(0, 0, 66, { fond: C.orange, f: 0.35 }) + cercle(0, 0, 66 * k, { fond: C.fond, f: 1, w: 1.5 }) + L(0, 0, 66, 0, { c: C.rouge }) + T(74, 5, `${txt(R)} cm`, { a: 'start', c: C.rouge }) + L(0, 0, 0, 66 * k, { c: C.bleu }) + T(7, 36, `${txt(r)} cm`, { a: 'start', c: C.bleu, h: 1 }) + point([0, 0]))}**Les volumes.** Volume total : $\\dfrac{4}{3} \\times \\pi \\times ${nb(R)}^3 \\approx ${nb(V)}$ cm³. Volume intérieur : $\\dfrac{4}{3} \\times \\pi \\times ${nb(r)}^3 \\approx ${nb(W)}$ cm³.\n\n**La part de ${la1}.**\n\n$$\\frac{${nb(V)} - ${nb(W)}}{${nb(V)}} \\approx ${nb(Math.round(1000 * (1 - k ** 3)) / 1000)}$$\n\n${la1[0].toUpperCase()}${la1.slice(1)} représente environ **$${n}$ %** du volume, alors que son épaisseur n'est que $${pc(e / R)}$ % du rayon.`,
fautes: prevues(n, [
[pc(k ** 3), 'C\'est la part de l\'intérieur. On demande celle de la partie enlevée.'], [pc(1 - k), 'C\'est la part de l\'épaisseur dans le **rayon**. Compare plutôt les deux volumes.'], [pc(1 - k * k), 'As-tu comparé des aires ? Un volume contient $R^3$, pas $R^2$.'],
[pc(1 - ((D - e) / D) ** 3), 'As-tu enlevé l\'épaisseur au diamètre une seule fois ? Il y en a des deux côtés.'], [pc(1 - (Math.max(0, R - 2 * e) / R) ** 3), 'As-tu enlevé deux fois l\'épaisseur au rayon ? Sur un rayon, on ne la rencontre qu\'une fois.'], [100 * (e / R) ** 3, 'Une peau n\'est pas une petite boule : c\'est ce qui reste entre deux boules de même centre.']
])
});
},
() => {
const [astre, tour, angles] = pick([['Mars', 21300, [6, 12, 18, 24, 30, 36]], ['la Lune', 10920, [6, 9, 15, 18, 24]], ['Mercure', 15330, [12, 24, 36]], ['la Terre', 40000, [4.5, 7.2, 9, 18]]]), a = pick(angles), d = tour * a / 360, f = 360 / a;
const t = 42, R = 100, M = 27, rayon = (r, z) => [r * sin(z), -r * cos(z)], B = rayon(R, t), K = rayon(R + M, t), sol = [K[0], -Math.sqrt(R * R - K[0] * K[0])], OR = { c: C.orange, w: 1.8 }, GR = { c: C.gris, w: 1.4, d: '4 4' };
const mot = (r, s, o) => { const Q = rayon(r, t / 2); return T(Q[0], Q[1] + 5, s, Object.assign({}, GRAS, o)); };
const dessin = (centre) => ligne(suite(30, (z) => rayon(R, 116 * z - 58))) + ligne(suite(12, (z) => rayon(R, t * z)), { c: C.vert, w: 4 }) + fleche([0, -R - 58], [0, -R - M], OR) + fleche([K[0], -R - 58], sol, OR) + L(0, -R, 0, -R - M, { w: 4 }) + trait(B, K, { w: 4 })
+ angle(K, B, sol, '', { r: 20 }) + T(K[0] + 23, K[1] + 16, `${txt(a)}°`, Object.assign({ c: C.rouge }, GRAS)) + T(K[0] + 8, -R - 52, 'rayons du Soleil', { a: 'start', t: 13, c: C.orange })
+ (centre ? L(0, 0, 0, -R, GR) + trait([0, 0], B, GR) + angle([0, 0], [0, -R], B, '', { r: 28 }) + mot(50, `${txt(a)}°`, { c: C.rouge }) + point([0, 0]) + T(0, 18, 'O', GRAS) : '') + mot(R - 17, `${txt(d)} km`, { c: C.vert, t: 13 });
const dit = `Astre vu en coupe. Deux mâts verticaux sont distants de ${txt(d)} km. Le premier est dans la direction des rayons du Soleil. Le second fait un angle de ${txt(a)}° avec les rayons, qui sont tous parallèles.`;
return exo({
title: 'Mesurer le tour d\'un astre', skill: 'Relier un angle au centre et la longueur d\'un arc',
statement: `On dresse deux mâts bien verticaux sur un même méridien de ${astre}, à $${nb(d)}$ km l'un de l'autre. Au même instant, le premier mât n'a pas d'ombre, et le second fait un angle de $${nb(a)}$ degrés avec les rayons du Soleil. Tous ces rayons sont parallèles.${fig(dit, dessin(false))}*La figure n'est pas à l'échelle : l'angle y est agrandi.*\n\nQuelle est la longueur d'un grand cercle de ${astre}, en km ?`, answer: String(tour),
hint1: 'Prolonge les deux mâts jusqu\'au centre $O$. Que vaut l\'angle au centre ? Pense aux droites parallèles.', hint2: `L'angle au centre et l'angle marqué sont alternes-internes, donc égaux. L'arc de $${nb(d)}$ km correspond à $${nb(a)}$ degrés. Et le tour complet ?`,
solution: `**L'angle au centre.** Les mâts prolongés se coupent au centre $O$. Les rayons du Soleil sont parallèles : l'angle en $O$ et l'angle marqué sont alternes-internes, donc égaux. Il mesure $${nb(a)}$ degrés.${fig(`${dit} Les mâts prolongés se coupent au centre O, sous un angle de ${txt(a)}°.`, dessin(true))}**La proportionnalité.** L'arc de $${nb(d)}$ km correspond à $${nb(a)}$ degrés. Dans un tour complet, il y a $360 \\div ${nb(a)} = ${nb(f)}$ arcs comme celui-ci.\n\n$$${nb(f)} \\times ${nb(d)} = ${nb(tour)}$$\n\nUn grand cercle de ${astre} mesure **$${nb(tour)}$ km**.${astre === 'la Terre' ? ' Ératosthène a trouvé une valeur proche, il y a plus de $2\\,200$ ans.' : ''}`,
fautes: prevues(tour, [
[tour / 2, 'As-tu compté $180$ degrés pour un tour complet ? C\'est un demi-tour.'], [d * a, 'Multiplier la distance par l\'angle ne donne pas une longueur de tour. Combien d\'arcs comme celui-ci faut-il pour faire un tour ?'], [d * 360, 'Ce serait vrai si l\'arc représentait un seul degré. Quel angle représente-t-il ?'],
[f, 'C\'est le nombre d\'arcs qu\'il faut pour faire un tour. Il reste à calculer la longueur du tour.'], [d / a, 'C\'est la longueur d\'un arc de $1$ degré. Il reste à calculer celle du tour complet.'], [tour / 4, 'As-tu compté $90$ degrés pour un tour complet ? C\'est un quart de tour.']
])
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G4"] = "4f615e";
