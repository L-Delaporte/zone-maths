// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/generators1T8.js, js/complementsLycee.js, js/familles/1T1.js, js/familles/1T2.js, js/familles/1T3.js, js/familles/1T4.js, js/familles/1T5.js, js/familles/1T6.js, js/familles/1T7.js, js/familles/1T8.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1T8() {
const f = rnd(1, 3), n = pick(f === 2 ? [5, 8, 9, 10, 12] : [5, 6, 8, 9, 10, 12]), N = { 5: 'pentagone', 6: 'hexagone', 8: 'octogone', 9: 'ennéagone', 10: 'décagone', 12: 'dodécagone' }[n];
const vrai = 360 / n, demi = (180 - vrai) / 2, c = f === 1 ? 180 / n : vrai, b = f === 2 ? c : (180 - c) / 2;
return {
type: 'relations', sujet: 'angle d\'un polygone régulier', intro: `$A$ et $B$ sont deux sommets consécutifs d'un ${N} régulier ($${n}$ côtés) de centre $O$. ${nom()} cherche la mesure des angles de ce polygone.`, fausse: f,
lignes: [{ t: `L'angle au centre est $\\widehat{AOB} = ${f === 1 ? 180 : 360}^\\circ \\div ${n} = ${dec(c)}^\\circ$.`, c: `360/${n} = ${c}` },
{ t: `Le triangle $OAB$ est isocèle en $O$, donc ${f === 2 ? `$\\widehat{OAB} = \\widehat{AOB} = ${dec(b)}^\\circ$` : `$\\widehat{OAB} = (180^\\circ - ${dec(c)}^\\circ) \\div 2 = ${dec(b)}^\\circ$`}.`, c: `(180-${c})/2 = ${b}` },
{ t: `L'angle du polygone au sommet $A$ mesure donc $${f === 3 ? '' : `2 \\times ${dec(b)}^\\circ = `}${dec(f === 3 ? b : 2 * b)}^\\circ$.`, c: `${f === 3 ? b : 2 * b} = 2*${b}` }],
pourquoi: ['Autour du centre $O$, un tour complet mesure $360^\\circ$, et non $180^\\circ$. C\'est ce tour qui est partagé en angles égaux.', 'Dans un triangle isocèle en $O$, les deux angles égaux sont en $A$ et en $B$. L\'angle au centre $\\widehat{AOB}$ n\'en fait pas partie.', 'Au sommet $A$, deux triangles isocèles identiques se touchent : le rayon $[OA]$ partage l\'angle du polygone en deux angles égaux.'][f - 1],
correction: `${f === 1 ? `$\\widehat{AOB} = 360^\\circ \\div ${n} = ${dec(vrai)}^\\circ$, puis ` : ''}${f === 3 ? '' : `$\\widehat{OAB} = (180^\\circ - ${dec(vrai)}^\\circ) \\div 2 = ${dec(demi)}^\\circ$. `}L'angle du polygone mesure $2 \\times ${dec(demi)}^\\circ = ${dec(2 * demi)}^\\circ$.`,
demande: 'Combien mesure un angle de ce polygone, en degrés ?', reponse: 2 * demi, cible: `180-360/${n}`,
indice: 'Dessine le polygone et les triangles voisins qui se touchent au sommet $A$.', indice2: 'Applique la même méthode à un carré : à quelle ligne le résultat devient-il faux ?'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const D = (v) => G.formatDecimal(v);
const DT = (v) => G.formatDecimal(v, { text: true });
const R = (v) => Math.round(v * 100) / 100;
const dixieme = (v) => Math.round(v * 10) / 10;
const rad = (t) => t * Math.PI / 180;
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--fig-rouge, #dc2626)';
const EX_RAC = '\n\n*Donner la valeur exacte, par exemple 11√5 ou 11sqrt(5).*';
const EX_SOMME = '\n\n*Donner la valeur exacte, par exemple 11√5 + 7.*';
const EX_PI = '\n\n*Donner la valeur exacte, par exemple 11π ou 11pi.*';
const racine = (n) => {
let a = 1, b = n;
for (let k = 2; k * k <= b; k++) while (b % (k * k) === 0) { b /= k * k; a *= k; }
return [a, b];
};
const racTex = (n) => { const [a, b] = racine(n); return b === 1 ? String(a) : `${a === 1 ? '' : a}\\sqrt{${b}}`; };
const racTxt = (n) => { const [a, b] = racine(n); return b === 1 ? String(a) : `${a === 1 ? '' : a}√${b}`; };
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const pts = (list) => list.map(([x, y]) => `${R(x)},${R(y)}`).join(' ');
const poly = (list, o = {}) => `<polygon points="${pts(list)}" fill="${o.fill || 'none'}" fill-opacity="${o.f || 0.22}" stroke="${o.c || INK}" stroke-width="${o.w === undefined ? 2 : o.w}" stroke-linejoin="round"/>`;
const path = (d, o = {}) => `<path d="${d}" fill="${o.fill || 'none'}" fill-opacity="${o.f || 0.22}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const ligne = (list, o) => path(`M ${list.map(([x, y]) => `${R(x)} ${R(y)}`).join(' L ')}`, o);
const cercle = (x, y, r, o = {}) => `<circle cx="${R(x)}" cy="${R(y)}" r="${R(r)}" fill="${o.fill || 'none'}" fill-opacity="${o.f || 0.22}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"/>`;
const dot = (x, y, c = INK) => `<circle cx="${R(x)}" cy="${R(y)}" r="3.4" fill="${c}"/>`;
const polar = (cx, cy, r, t) => [cx + r * Math.sin(rad(t)), cy - r * Math.cos(rad(t))];
const NOMS = { 3: 'triangle équilatéral', 4: 'carré', 5: 'pentagone régulier', 6: 'hexagone régulier', 8: 'octogone régulier', 9: 'ennéagone régulier', 10: 'décagone régulier', 12: 'dodécagone régulier', 15: 'polygone régulier à 15 côtés', 18: 'polygone régulier à 18 côtés', 20: 'polygone régulier à 20 côtés' };
const unNom = (n) => `un ${NOMS[n]}`;
const figPoly = (n, o = {}) => {
const cx = 115, cy = 106, K = 82, d = 180 / n;
const P = Array.from({ length: n }, (_, k) => polar(cx, cy, K, 180 + d + k * 2 * d));
const A = polar(cx, cy, K, 180 + d), B = polar(cx, cy, K, 180 - d), H = [cx, (A[1] + B[1]) / 2];
const la = polar(cx, cy, K + 14, 180 + d), lb = polar(cx, cy, K + 14, 180 - d);
const infos = [o.r && `OA = ${DT(o.r)} cm`, o.c && `AB = ${DT(o.c)} cm`].filter(Boolean).join(' et ');
return svg(230, 226, `Polygone régulier à ${n} côtés, de centre O. A et B sont deux sommets consécutifs.${o.H ? ' H est le milieu de [AB].' : ''}${infos ? ` ${infos}.` : ''}`,
cercle(cx, cy, K, { c: SOFT, w: 1 }) + poly(P, { c: BLUE, w: 2.4 }) + poly([[cx, cy], A, B], { fill: BLUE, c: INK, w: 1.8 })
+ (o.H ? L(cx, cy, H[0], H[1], { c: RED }) + ligne([[H[0] - 8, H[1]], [H[0] - 8, H[1] - 8], [H[0], H[1] - 8]], { c: RED, w: 1.3 }) + T(H[0], H[1] + 15, 'H') : '')
+ dot(cx, cy) + dot(A[0], A[1]) + dot(B[0], B[1]) + T(cx, cy - 9, 'O') + T(la[0] - 2, la[1] + 6, 'A') + T(lb[0] + 2, lb[1] + 6, 'B')
+ (infos ? T(cx, 219, infos.replace(' et ', ' ; '), { s: 13, c: RED }) : ''));
};
const S3 = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
const DEC = { A: [-12, 14], B: [6, 17], C: [14, 6], D: [-10, -6], E: [-13, 0], F: [-10, -8], G: [12, -4], H: [-6, -9] };
const pos = ([x, y, z]) => [40 + 130 * x + 62 * y, 206 - 130 * z - 46 * y];
const mix = (p, q, t) => p.map((v, i) => v + t * (q[i] - v));
const visible = (p, q) => (p[1] === 0 && q[1] === 0) || (p[0] === 1 && q[0] === 1) || (p[2] === 1 && q[2] === 1);
const figCube = (label, o = {}) => {
const e = (p, q, d) => { const [a, b] = pos(S3[p]), [c, f] = pos(S3[q]); return L(a, b, c, f, d ? { d: '5 4', c: SOFT, w: 1.6 } : {}); };
const S = o.section || [];
return svg(262, 234, label,
(S.length ? `<polygon points="${pts(S.map(pos))}" fill="${BLUE}" fill-opacity="0.25" stroke="none"/>` : '')
+ ['AB', 'BC', 'AE', 'BF', 'CG', 'EF', 'FG', 'GH', 'HE'].map((s) => e(s[0], s[1])).join('') + ['AD', 'DC', 'DH'].map((s) => e(s[0], s[1], true)).join('')
+ S.map((p, i) => { const q = S[(i + 1) % S.length], a = pos(p), b = pos(q); return L(a[0], a[1], b[0], b[1], { c: BLUE, w: 2.8, d: visible(p, q) ? '' : '6 4' }); }).join('')
+ (o.seg ? L(...pos(o.seg[0]), ...pos(o.seg[1]), { c: RED, w: 2.4, d: visible(...o.seg) ? '' : '6 4' }) : '')
+ Object.keys(S3).map((k) => { const [x, y] = pos(S3[k]); return T(x + DEC[k][0], y + DEC[k][1], k); }).join('')
+ (o.points || []).map(([nom, p, dx, dy]) => { const [x, y] = pos(p); return dot(x, y, RED) + (nom ? T(x + dx, y + dy, nom, { c: RED }) : ''); }).join(''));
};
const CYL = { cx: 155, bas: 172, haut: 42, rx: 62, ry: 17 };
const cylPos = (t, z) => [CYL.cx + CYL.rx * Math.cos(rad(t)), CYL.bas - (CYL.bas - CYL.haut) * z - CYL.ry * Math.sin(rad(t))];
const arc = (t1, t2, z) => Array.from({ length: 37 }, (_, i) => { const t = t1 + (t2 - t1) * i / 36; return cylPos(t, z(t)); });
const figCyl = (label, corps, texte) => {
const { cx, bas, haut, rx, ry } = CYL;
return svg(310, 216, label,
corps + `<ellipse cx="${cx}" cy="${haut}" rx="${rx}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="2"/>`
+ ligne(arc(180, 360, () => 0)) + ligne(arc(0, 180, () => 0), { d: '5 4', c: SOFT, w: 1.6 })
+ L(cx - rx, haut, cx - rx, bas) + L(cx + rx, haut, cx + rx, bas) + T(cx, 210, texte, { s: 13, c: RED }));
};
const sectionCyl = (t1, t2) => {
const P = cylPos(t1, 1), Q = cylPos(t2, 1), P0 = cylPos(t1, 0), Q0 = cylPos(t2, 0), arriere = (t) => Math.sin(rad(t)) > 0;
const bord = (a, b, cache) => L(...a, ...b, { c: BLUE, w: 2.4, d: cache ? '6 4' : '' });
return `<polygon points="${pts([P, Q, Q0, P0])}" fill="${BLUE}" fill-opacity="0.22" stroke="none"/>` + bord(P, Q) + bord(P, P0, arriere(t1)) + bord(Q, Q0, arriere(t2)) + bord(P0, Q0, true);
};
const figOblique = (label, texte) => {
const z = (t) => 0.5 + 0.28 * Math.cos(rad(t)), g = cylPos(180, z(180)), d = cylPos(0, z(0));
return figCyl(label, `<polygon points="${pts(arc(0, 360, z))}" fill="${BLUE}" fill-opacity="0.25" stroke="none"/>`
+ ligne(arc(180, 360, z), { c: BLUE, w: 2.6 }) + ligne(arc(0, 180, z), { c: BLUE, w: 2.6, d: '6 4' })
+ L(g[0], g[1], d[0], d[1], { c: RED, w: 1.8, d: '4 3' }) + dot(g[0], g[1]) + dot(d[0], d[1]) + T(g[0] - 13, g[1] + 5, 'P') + T(d[0] + 14, d[1] + 5, 'Q'), texte);
};
const quadrillage = (nx, ny, u, x0 = 10, y0 = 10) => {
let s = '';
for (let x = 0; x <= nx; x++) s += L(x0 + x * u, y0, x0 + x * u, y0 + ny * u, { c: SOFT, w: 0.5 });
for (let y = 0; y <= ny; y++) s += L(x0, y0 + y * u, x0 + nx * u, y0 + y * u, { c: SOFT, w: 0.5 });
return s;
};
const exo = (titre, competence, o) => Object.assign({ type: 'exact', title: titre, skill: competence }, o);
const MOTIFS = [
['en forme de L', [[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]], 2, 3],
['triangulaire', [[0, 0], [3, 0], [0, 2]], 3, 2],
['en forme de drapeau', [[0, 0], [1, 0], [1, 1], [3, 1], [3, 3], [0, 3]], 3, 3],
['à quatre côtés', [[0, 0], [3, 0], [2, 2], [0, 1]], 3, 2]
];
const figFrise = (label, copies, largeur, haut) => {
const u = Math.min(18, 340 / largeur);
return svg(R(20 + largeur * u), R(20 + (haut + 2) * u), label, quadrillage(largeur, haut + 2, u)
+ copies.map(({ p, c }) => poly(p.map(([x, y]) => [10 + x * u, 10 + (haut + 1 - y) * u]), { fill: c, c, w: 1.8, f: 0.35 })).join(''));
};
const angleCentre = () => {
const n = pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]), a = 360 / n;
const enonce = n <= 12 && Math.random() < 0.6
? `${figPoly(n)}$A$ et $B$ sont deux sommets consécutifs d'${unNom(n)} de centre $O$. Quelle est la mesure de l'angle $\\widehat{AOB}$, en degrés ?`
: `${pick([`Une rosace est formée de $${n}$ motifs identiques, régulièrement répartis`, `Un vitrail circulaire est formé de $${n}$ secteurs identiques, régulièrement répartis`, `Une assiette est décorée de $${n}$ fleurs identiques, régulièrement réparties`])} autour de son centre $O$. De quel angle, en degrés, faut-il tourner autour de $O$ pour passer d'un élément au suivant ?`;
return exo('Angle au centre d\'un polygone régulier', 'Calculer un angle dans une figure régulière', {
statement: enonce, answer: String(a),
hint1: 'Un tour complet autour du centre mesure $360^\\circ$.', hint2: `Ce tour complet est partagé en $${n}$ angles égaux.`,
solution: `Le tour complet est partagé en $${n}$ angles égaux : $\\dfrac{360}{${n}} = ${a}$.\n\nL'angle mesure $${a}^\\circ$.`
});
};
const nombreCotes = () => {
const n = pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45]), a = 360 / n;
return exo('Nombre de côtés à partir de l\'angle au centre', 'Relier angle au centre et nombre de côtés', {
statement: pick([
`Dans un polygone régulier de centre $O$, deux sommets consécutifs $A$ et $B$ vérifient $\\widehat{AOB} = ${a}^\\circ$. Combien ce polygone a-t-il de côtés ?`,
`Une styliste construit une rosace en répétant un pétale par des rotations successives de $${a}^\\circ$ autour du même centre, jusqu'à revenir au point de départ. Combien de pétales la rosace compte-t-elle ?`
]), answer: String(n),
hint1: 'Tous ces angles réunis forment un tour complet.', hint2: `Cherche combien de fois $${a}^\\circ$ est contenu dans $360^\\circ$.`,
solution: `$\\dfrac{360}{${a}} = ${n}$ : il y en a $${n}$.`
});
};
const perimetre = () => {
const n = pick([3, 5, 6, 8, 9, 10, 12]), c = rnd(3, 48, [2 * n]) / 2, P = n * c, direct = Math.random() < 0.6;
const objet = pick(['Le cadre d\'un miroir', 'Le bord d\'un plateau', 'Le contour d\'une boîte à bijoux', 'La bordure d\'un carreau de faïence']);
return exo('Périmètre d\'un polygone régulier', 'Calculer un périmètre ou un côté', {
statement: direct
? `${objet} a la forme d'un ${NOMS[n]} de côté $${D(c)}$ cm. Quel est son périmètre, en centimètres ?`
: `${objet} a la forme d'un ${NOMS[n]} de périmètre $${D(P)}$ cm. Quelle est la longueur d'un côté, en centimètres ?`,
answer: DT(direct ? P : c),
hint1: 'Tous les côtés d\'un polygone régulier ont la même longueur.', hint2: `Compte les côtés : il y en a $${n}$.`,
solution: direct ? `Il y a $${n}$ côtés de même longueur : $${n} \\times ${D(c)} = ${D(P)}$.\n\nLe périmètre est $${D(P)}$ cm.` : `Il y a $${n}$ côtés de même longueur : $${D(P)} \\div ${n} = ${D(c)}$.\n\nUn côté mesure $${D(c)}$ cm.`
});
};
const friseSimple = () => {
const [nom, M, w, h] = pick(MOTIFS), p = w + rnd(1, 4), c = pick([BLUE, RED]);
const copies = [0, 1, 2, 3].map((k) => ({ p: M.map(([x, y]) => [x + 1 + k * p, y]), c }));
return exo('Translation d\'une frise', 'Analyser une frise et la translation qui la produit', {
statement: `Cette frise se prolonge indéfiniment à gauche et à droite.${figFrise(`Frise sur un quadrillage : un même motif ${nom}, toujours dans la même position, commence aux graduations ${[0, 1, 2, 3].map((k) => 1 + k * p).join(', ')}.`, copies, 3 * p + w + 2, h)}Quelle est la longueur, en carreaux, de la plus petite translation vers la droite qui superpose la frise à elle-même ?`,
answer: String(p),
hint1: 'Choisis un point du motif et cherche le même point sur le motif suivant.', hint2: 'Compte les carreaux entre ces deux points : la largeur du motif seul ne suffit pas, il faut aussi l\'espace vide.',
solution: `D'un motif au suivant, chaque point avance de $${p}$ carreaux ($${w}$ pour le motif et $${p - w}$ pour l'espace vide).\n\nLa plus petite translation a pour longueur $${p}$ carreaux.`
});
};
const figPave = (a, b, c) => {
const u = 130 / Math.max(a, c, 0.62 * b), W = a * u, F = b * u * 0.5, Hh = c * u;
const P = ([x, y, z]) => [34 + W * x + F * y, 24 + Hh + F * 0.72 - Hh * z - F * 0.72 * y];
const e = (s, d) => { const [x1, y1] = P(S3[s[0]]), [x2, y2] = P(S3[s[1]]); return L(x1, y1, x2, y2, d ? { d: '5 4', c: SOFT, w: 1.6 } : {}); };
return svg(R(W + F + 74), R(Hh + F * 0.72 + 72), `Pavé droit ABCDEFGH en perspective cavalière, de base ABCD, avec E au-dessus de A. AB = ${a}, AD = ${b} et AE = ${c}.`,
['AB', 'BC', 'AE', 'BF', 'CG', 'EF', 'FG', 'GH', 'HE'].map((s) => e(s)).join('') + ['AD', 'DC', 'DH'].map((s) => e(s, true)).join('')
+ Object.keys(S3).map((k) => { const [x, y] = P(S3[k]); return T(x + DEC[k][0], y + (k === 'F' ? 17 : DEC[k][1]), k); }).join('')
+ T((W + F + 74) / 2, Hh + F * 0.72 + 64, `AB = ${a} ; AD = ${b} ; AE = ${c}`, { s: 13, c: RED }));
};
const coordPave = () => {
const a = rnd(3, 8), b = rnd(2, 7, [a]), c = rnd(2, 8, [a, b]), k = pick(['B', 'C', 'D', 'E', 'F', 'G', 'H', 'C', 'F', 'G', 'H', 'G']);
const v = [a, b, c].map((l, i) => l * S3[k][i]);
return exo('Coordonnées d\'un sommet d\'un pavé droit', 'Repérer un point dans l\'espace', {
statement: `${figPave(a, b, c)}On choisit le repère orthonormal d'origine $A$ : l'axe des abscisses porte $[AB)$, l'axe des ordonnées porte $[AD)$ et l'axe des cotes porte $[AE)$.\n\nQuelles sont les coordonnées du point $${k}$ ?\n\n*Écrire les trois coordonnées entre parenthèses, séparées par des points-virgules.*`,
answer: `(${v.join(';')})`,
hint1: `Pars de $A$ et rejoins $${k}$ en suivant les arêtes : d'abord vers la droite, puis en profondeur, puis vers le haut.`, hint2: 'Un déplacement qui n\'a pas lieu donne une coordonnée nulle.',
solution: `Pour aller de $A$ à $${k}$, on avance de $${v[0]}$ selon $[AB)$, de $${v[1]}$ selon $[AD)$ et de $${v[2]}$ selon $[AE)$ : $${k}(${v.join(' ; ')})$.`
});
};
const fuyante = () => {
const k = pick([0.4, 0.5, 0.6, 0.7, 0.8]), l = rnd(2, 24) / 2, d = Math.round(l * k * 100) / 100, direct = Math.random() < 0.6;
const objet = pick(['Un cube en bois', 'Une boîte', 'Un socle de sculpture', 'Un meuble miniature']);
return exo('Longueur d\'une fuyante', 'Utiliser le coefficient de réduction d\'une perspective cavalière', {
statement: direct
? `${objet} est dessiné${objet.startsWith('Une') ? 'e' : ''} en perspective cavalière, à l'échelle $1$, avec un coefficient de réduction de $${D(k)}$ sur les fuyantes. Une arête perpendiculaire au plan du dessin mesure en réalité $${D(l)}$ cm. Quelle longueur, en centimètres, faut-il lui donner sur le dessin ?`
: `${objet} est dessiné${objet.startsWith('Une') ? 'e' : ''} en perspective cavalière, à l'échelle $1$, avec un coefficient de réduction de $${D(k)}$ sur les fuyantes. Sur le dessin, une arête perpendiculaire au plan du dessin mesure $${D(d)}$ cm. Quelle est sa longueur réelle, en centimètres ?`,
answer: DT(direct ? d : l),
hint1: 'Le coefficient de réduction permet de passer de la longueur réelle à la longueur dessinée, sur les fuyantes seulement.', hint2: direct ? 'La fuyante dessinée est plus courte que l\'arête réelle : multiplie par le coefficient.' : 'La longueur réelle est plus grande que la longueur dessinée : divise par le coefficient.',
solution: direct ? `Longueur dessinée : $${D(l)} \\times ${D(k)} = ${D(d)}$ cm.` : `Longueur réelle : $${D(d)} \\div ${D(k)} = ${D(l)}$ cm.\n\n*Vérification :* $${D(l)} \\times ${D(k)} = ${D(d)}$.`
});
};
const rapport = () => {
const q = pick([2, 3, 4, 5]), p = q === 2 ? 1 : pick([1, 2, 3, 4].filter((x) => x < q && G.gcd(x, q) === 1)), m = rnd(4, 18) / 10, s = pick(['AB', 'BC', 'AE', 'FG', 'CG', 'EH']);
const L1 = Math.round(q * m * 100) / 100, v = Math.round(p * m * 100) / 100;
const quoi = q === 2 ? `$M$ est le milieu de l'arête $[${s}]$` : `$M$ est le point de l'arête $[${s}]$ tel que $${s[0]}M = \\dfrac{${p}}{${q}}\\,${s}$`;
return exo('Rapport de longueurs sur un dessin en perspective', 'Utiliser les rapports conservés par la perspective cavalière', {
statement: `$ABCDEFGH$ est un cube. Dans l'espace, ${quoi}. Sur un dessin en perspective cavalière, le segment qui représente $[${s}]$ mesure $${D(L1)}$ cm. À quelle distance du point $${s[0]}$, en centimètres, faut-il placer $M$ sur ce segment ?`,
answer: DT(v),
hint1: 'Une projection parallèle conserve les milieux et les rapports de longueurs sur une même droite.', hint2: 'La longueur réelle de l\'arête n\'est pas utile : travaille avec la longueur du segment dessiné.',
solution: `Le rapport est conservé sur le dessin : la distance cherchée vaut $\\dfrac{${p}}{${q}} \\times ${D(L1)} = ${D(v)}$ cm.`
});
};
const AFFIRMATIONS = (a) => [
['Le milieu d\'une arête est dessiné au milieu du segment.', true, 'Une projection parallèle conserve les milieux.', 'milieu'],
['Deux arêtes parallèles sont dessinées par deux segments parallèles.', true, 'Une projection parallèle conserve le parallélisme.', 'parallèle'],
['La face avant est dessinée par un carré.', true, 'Une figure parallèle à la feuille garde sa forme.', 'avant'],
['Deux droites qui ont un point commun dans l\'espace en ont un aussi sur le dessin.', true, 'L\'image du point commun est sur les deux droites dessinées : les contacts sont conservés.', 'commun'],
['Trois points alignés dans l\'espace restent alignés sur le dessin.', true, 'Une projection parallèle conserve l\'alignement.', 'aligné'],
['Un point situé au tiers d\'une arête est dessiné au tiers du segment.', true, 'Les rapports de longueurs sur une même droite sont conservés.', 'tiers'],
['Un cercle tangent à une arête est dessiné par une courbe tangente au segment.', true, 'Les contacts sont conservés, donc les tangences aussi.', 'tangent'],
['Le centre d\'une face est dessiné là où se coupent les diagonales dessinées.', true, 'Le centre est le milieu des deux diagonales, et les milieux sont conservés.', 'centre'],
['La face du dessus est dessinée par un parallélogramme.', true, 'Les côtés opposés du carré sont parallèles, et le parallélisme est conservé.', 'dessus'],
['Un cercle de la face avant est dessiné par un cercle.', true, 'Une figure parallèle à la feuille garde sa forme.', 'cercle'],
['Les quatre fuyantes sont dessinées avec la même longueur.', true, 'Elles sont parallèles et de même longueur : la même réduction s\'applique aux quatre.', 'longueur'],
['La face arrière est dessinée aussi grande que la face avant.', true, 'La face arrière est aussi parallèle à la feuille : en perspective cavalière, l\'éloignement ne réduit pas les dimensions.', 'arrière'],
['Un angle droit de la face avant est dessiné par un angle droit.', true, 'Une figure parallèle à la feuille garde sa forme, donc ses angles.', 'angle'],
['Une fuyante est dessinée plus courte qu\'une arête de la face avant.', true, 'Les deux arêtes ont la même longueur réelle, mais le coefficient de réduction, plus petit que $1$, raccourcit les fuyantes.', 'longueur'],
['Tous les angles droits du cube sont dessinés par des angles droits.', false, 'Sur les faces du dessus et de droite, les angles droits sont déformés.', 'angle'],
['Une fuyante est dessinée perpendiculairement aux arêtes de la face avant.', false, `Dans l'espace, elles sont perpendiculaires. Sur le dessin, la fuyante fait un angle de $${a}^\\circ$ avec l'horizontale.`, 'angle'],
['Toutes les arêtes sont dessinées avec la même longueur.', false, 'Les fuyantes sont réduites, les arêtes de la face avant ne le sont pas.', 'longueur'],
['Deux segments de même longueur dans l\'espace sont toujours dessinés avec la même longueur.', false, 'Une arête de la face avant et une fuyante ont la même longueur réelle, mais la fuyante est réduite sur le dessin.', 'longueur'],
['Un cercle de la face du dessus est dessiné par un cercle.', false, 'Sur une face fuyante, le cercle est représenté par une ellipse.', 'cercle'],
['Deux droites qui se coupent sur le dessin se coupent forcément dans l\'espace.', false, 'L\'une peut passer devant l\'autre sans la toucher : le croisement n\'existe alors que sur le dessin.', 'commun'],
['La face du dessus est dessinée par un carré.', false, 'C\'est un parallélogramme : ses côtés n\'ont pas la même longueur, et ses angles ne sont pas droits.', 'dessus'],
['Les diagonales de la face du dessus sont dessinées avec la même longueur.', false, 'Cette face est dessinée par un parallélogramme non rectangle : l\'une des diagonales est plus longue que l\'autre.', 'dessus'],
['Les diagonales de la face du dessus sont dessinées perpendiculaires.', false, 'Elles sont perpendiculaires dans l\'espace, mais une face fuyante ne conserve pas les angles.', 'dessus'],
['La face de droite est dessinée par un rectangle.', false, `Ses angles ne sont pas droits sur le dessin : les fuyantes sont inclinées à $${a}^\\circ$.`, 'droite'],
['La face arrière est dessinée plus petite que la face avant.', false, 'Les deux faces sont parallèles à la feuille : elles sont dessinées de la même taille, même si l\'une est plus loin.', 'arrière'],
['Deux points différents du cube sont toujours dessinés à deux endroits différents.', false, 'Un point peut en cacher un autre : les deux sont alors dessinés au même endroit.', 'cache'],
['Prolongées, les fuyantes se rejoignent en un même point.', false, 'Les fuyantes sont parallèles dans l\'espace, donc sur le dessin aussi. Le point de fuite appartient à une autre perspective.', 'parallèle'],
['Un triangle équilatéral tracé sur la face du dessus est dessiné par un triangle équilatéral.', false, 'Une face fuyante est déformée : les trois côtés ne sont pas réduits de la même façon.', 'triangle']
];
const vraiFaux = () => {
const vraie = Math.random() < 0.5, angle = pick([30, 45, 60]), k = pick([0.4, 0.5, 0.6, 0.7]), L = AFFIRMATIONS(angle), bon = pick(L.filter((x) => x[1] === vraie)), autres = [];
for (const x of G.shuffle(L.filter((y) => y[1] !== vraie))) if (autres.length < 3 && [bon, ...autres].every((y) => y[3] !== x[3])) autres.push(x);
const choix = G.shuffle([bon, ...autres]);
return exo('Vrai ou faux : la perspective cavalière', 'Connaître ce que conserve une projection parallèle', {
type: 'mcq',
statement: `${pick(['Un pouf', 'Un luminaire', 'Une boîte', 'Une table basse', 'Un présentoir'])} a la forme d'un cube, que l'on dessine en perspective cavalière. La face avant est parallèle à la feuille, les fuyantes sont inclinées à $${angle}^\\circ$ et le coefficient de réduction est $${D(k)}$.\n\nUne seule de ces affirmations est **${vraie ? 'vraie' : 'fausse'}**. Laquelle ?`,
options: choix.map((x) => x[0]), correctIndex: choix.indexOf(bon), answer: bon[0], explanations: choix.map((x) => (x === bon ? '' : x[2])),
hint1: 'Dessine ce cube et compare le dessin avec le solide, une affirmation après l\'autre.', hint2: 'Les milieux, les contacts et le parallélisme sont conservés partout. Les longueurs et les angles ne le sont que sur les faces parallèles à la feuille.',
solution: `« ${bon[0]} » : c'est l'affirmation ${vraie ? 'vraie' : 'fausse'}. ${bon[2]}\n\nLes trois autres sont ${vraie ? 'fausses' : 'vraies'} :\n${autres.map((x) => `• « ${x[0]} » ${x[2]}`).join('\n')}`
});
};
const sectionAxe = () => {
const r = rnd(2, 12), h = rnd(5, 30), diam = Math.random() < 0.4;
const fig = figCyl(`Cylindre de révolution coupé par un plan qui contient son axe. ${diam ? `Diamètre : ${2 * r} cm` : `Rayon : ${r} cm`} ; hauteur : ${h} cm.`,
sectionCyl(205, 25) + L(CYL.cx, CYL.haut, CYL.cx, CYL.bas, { c: SOFT, w: 1.3, d: '7 3 2 3' }),
`${diam ? `diamètre ${2 * r} cm` : `rayon ${r} cm`} ; hauteur ${h} cm`);
return exo('Section d\'un cylindre par un plan contenant l\'axe', 'Représenter une section plane d\'un cylindre en vraie grandeur', {
statement: `Un cylindre de révolution a pour ${diam ? 'diamètre' : 'rayon'} $${diam ? 2 * r : r}$ cm et pour hauteur $${h}$ cm. On le coupe par un plan qui contient son axe.${fig}Quelle est l'aire de la section, en cm² ?`,
answer: String(2 * r * h),
hint1: 'La section est un rectangle : trouve ses deux dimensions.', hint2: 'Un côté est la hauteur du cylindre. L\'autre traverse toute la base en passant par son centre.',
solution: `La section est un rectangle de dimensions $${h}$ cm (la hauteur) et $${2 * r}$ cm (le diamètre${diam ? '' : `, soit $2 \\times ${r}$`}).\n\nSon aire est $${2 * r} \\times ${h} = ${2 * r * h}$ cm².`
});
};
const cotePoly = () => {
const n = pick([5, 8, 9, 10, 12]), r = rnd(3, 20), d = 180 / n, v = dixieme(2 * r * Math.sin(rad(d)));
return exo('Côté d\'un polygone régulier', 'Calculer une longueur dans un polygone régulier', {
statement: `${figPoly(n, { r, H: true })}On trace ${unNom(n)} inscrit dans un cercle de centre $O$ et de rayon $${r}$ cm. Calculer la longueur $AB$ d'un côté, en centimètres. *Arrondir au dixième.*`,
answer: DT(v),
hint1: `Le triangle $OHA$ est rectangle en $H$ et l'angle $\\widehat{AOH}$ est la moitié de l'angle au centre $\\widehat{AOB}$.`, hint2: `$\\widehat{AOH} = ${D(d)}^\\circ$ et $OA = ${r}$ : utilise le sinus pour trouver $AH$, puis double le résultat.`,
solution: `$\\widehat{AOB} = \\dfrac{360}{${n}} = ${D(2 * d)}^\\circ$, donc $\\widehat{AOH} = ${D(d)}^\\circ$.\n\nDans le triangle $OHA$ rectangle en $H$ : $AH = OA \\times \\sin(${D(d)}^\\circ) = ${r} \\times \\sin(${D(d)}^\\circ)$.\n\n$AB = 2 \\times ${r} \\times \\sin(${D(d)}^\\circ) \\approx ${D(v)}$ cm.`
});
};
const apotheme = () => {
const n = pick([5, 8, 9, 10, 12]), d = 180 / n, avecRayon = Math.random() < 0.5, x = avecRayon ? rnd(3, 20) : rnd(2, 15);
const v = dixieme(avecRayon ? x * Math.cos(rad(d)) : x / 2 / Math.tan(rad(d)));
return exo('Apothème d\'un polygone régulier', 'Calculer la distance du centre à un côté', {
statement: `${figPoly(n, avecRayon ? { r: x, H: true } : { c: x, H: true })}$O$ est le centre d'${unNom(n)} et $H$ est le milieu du côté $[AB]$. On sait que $${avecRayon ? 'OA' : 'AB'} = ${x}$ cm. Calculer $OH$, en centimètres. *Arrondir au dixième.*`,
answer: DT(v),
hint1: 'Travaille dans le triangle $OHA$, rectangle en $H$, avec la moitié de l\'angle au centre.', hint2: avecRayon ? `$\\widehat{AOH} = ${D(d)}^\\circ$ ; on connaît l'hypoténuse $OA$ et on cherche le côté adjacent : quel rapport choisir ?` : `$\\widehat{AOH} = ${D(d)}^\\circ$ ; on connaît le côté opposé $AH$, moitié de $AB$, et on cherche le côté adjacent : quel rapport choisir ?`,
solution: `$\\widehat{AOB} = \\dfrac{360}{${n}} = ${D(2 * d)}^\\circ$, donc $\\widehat{AOH} = ${D(d)}^\\circ$.\n\n${avecRayon
        ? `$OH = OA \\times \\cos(${D(d)}^\\circ) = ${x} \\times \\cos(${D(d)}^\\circ) \\approx ${D(v)}$ cm.`
        : `$AH = ${x} \\div 2 = ${D(x / 2)}$ cm et $\\tan(${D(d)}^\\circ) = \\dfrac{AH}{OH}$, donc $OH = \\dfrac{${D(x / 2)}}{\\tan(${D(d)}^\\circ)} \\approx ${D(v)}$ cm.`}`
});
};
const angleInterieur = () => {
const n = pick([3, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]), c = 360 / n, a = 180 - c, inverse = Math.random() < 0.4;
if (inverse) return exo('Angle entre deux côtés d\'un polygone régulier', 'Calculer un angle dans un polygone régulier', {
statement: `Dans un polygone régulier, deux côtés consécutifs forment un angle de $${a}^\\circ$ à l'intérieur du polygone. Combien ce polygone a-t-il de côtés ?`, answer: String(n),
hint1: 'L\'angle entre deux côtés consécutifs et l\'angle au centre ont pour somme $180^\\circ$.', hint2: `Calcule l'angle au centre $180 - ${a}$, puis cherche combien de fois il est contenu dans un tour complet.`,
solution: `Angle au centre : $180 - ${a} = ${c}$, soit $${c}^\\circ$.\n\nNombre de côtés : $\\dfrac{360}{${c}} = ${n}$.`
});
return exo('Angle entre deux côtés d\'un polygone régulier', 'Calculer un angle dans un polygone régulier', {
statement: `${n <= 12 ? figPoly(n) : ''}Quel angle, en degrés, forment deux côtés consécutifs d'${n <= 20 ? unNom(n) : `un polygone régulier à $${n}$ côtés`} (angle mesuré à l'intérieur du polygone) ?`, answer: String(a),
hint1: 'Partage le polygone en triangles isocèles de sommet le centre : l\'angle cherché est formé de deux angles à la base.', hint2: `L'angle au centre vaut $360 \\div ${n}$, et les deux angles à la base complètent cet angle à $180^\\circ$.`,
solution: `Angle au centre : $\\dfrac{360}{${n}} = ${c}$, soit $${c}^\\circ$.\n\nDans un triangle isocèle de sommet le centre, les deux angles à la base ont pour somme $180 - ${c} = ${a}$. L'angle entre deux côtés consécutifs réunit deux angles à la base égaux : il mesure $${a}^\\circ$.`
});
};
const TRANSFOS = ['Une translation', 'Une symétrie d\'axe vertical', 'Une symétrie d\'axe horizontal', 'Une symétrie centrale'];
const transformation = () => {
const [nom, M, w, h] = pick(MOTIFS), t = rnd(0, 3), e = rnd(1, 3);
const image = [([x, y]) => [x + w + e, y], ([x, y]) => [2 * w + e - x, y], ([x, y]) => [x, 2 * h + e - y], ([x, y]) => [2 * w + e - x, 2 * h + e - y]][t];
const M2 = M.map(image), nx = Math.max(...M2.map((p) => p[0]), w) + 2, ny = Math.max(...M2.map((p) => p[1]), h) + 2, u = 20;
const place = (P) => P.map(([x, y]) => [10 + (x + 1) * u, 10 + (ny - 1 - y) * u]), centre = (P) => place([[P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length]])[0];
const dit = (P) => P.map(([x, y]) => `(${x} ; ${y})`).join(', '), c1 = centre(M), c2 = centre(M2);
const POURQUOI = [
'Le motif garde exactement la même position : il a seulement glissé.',
'Le motif est retourné comme dans un miroir vertical : la gauche et la droite sont échangées, le haut reste en haut.',
'Le motif est retourné comme dans un miroir horizontal : le haut et le bas sont échangés, la gauche reste à gauche.',
'Le motif a fait un demi-tour : le haut et le bas sont échangés, la gauche et la droite aussi.'
];
return exo('Reconnaître la transformation d\'un motif', 'Analyser une figure construite par répétition d\'une transformation', {
type: 'mcq',
statement: `Un motif ${nom} est répété pour créer un décor.${svg(20 + nx * u, 20 + ny * u, `Deux motifs sur un quadrillage. Motif 1, de sommets ${dit(M)}. Motif 2, de sommets correspondants ${dit(M2)}.`,
        quadrillage(nx, ny, u) + poly(place(M), { fill: BLUE, c: BLUE, f: 0.35 }) + poly(place(M2), { fill: RED, c: RED, f: 0.35 }) + T(c1[0], c1[1] + 5, '1') + T(c2[0], c2[1] + 5, '2'))}Quelle transformation fait passer du motif 1 au motif 2 ?`,
options: TRANSFOS.slice(), correctIndex: t, answer: TRANSFOS[t],
hint1: 'Observe si la gauche et la droite sont échangées, puis si le haut et le bas sont échangés.', hint2: 'Un glissement n\'échange rien ; un miroir échange un seul des deux couples ; un demi-tour échange les deux.',
solution: `${POURQUOI[t]}\n\nC'est ${TRANSFOS[t].charAt(0).toLowerCase()}${TRANSFOS[t].slice(1)}.`
});
};
const friseAlternee = () => {
const [nom, M, w, h] = pick(MOTIFS), s = pick([3, 4, 5, 6].filter((v) => v > w)), miroir = Math.random() < 0.5, c = pick([BLUE, RED]);
const autre = (([x, y]) => (miroir ? [x, h - y] : [w - x, h - y])), trois = 2 * s + w < 14 && Math.random() < 0.4;
const e = pick([1, 2, 3, 4].filter((v) => !trois || 2 * s + w + v <= 14)), dernier = w + e, debuts = trois ? [0, s, 2 * s] : [0, s], p = debuts[debuts.length - 1] + dernier;
const places = [0, 1].flatMap((k) => debuts.map((x, i) => [1 + k * p + x, i === debuts.length - 1])).concat([[1 + 2 * p, false]]), ou = (t) => places.filter((m) => m[1] === t).map((m) => m[0]).join(', ');
const copies = places.map(([x0, t]) => ({ p: M.map((q) => (t ? autre(q) : q)).map(([x, y]) => [x + x0, y]), c })), sens = miroir ? 'retourné par une symétrie d\'axe horizontal' : 'tourné d\'un demi-tour';
return exo('Frise à motifs alternés', 'Rechercher un motif élémentaire et la translation d\'une frise', {
statement: `Cette frise se prolonge indéfiniment à gauche et à droite, avec la même régularité.${figFrise(`Frise sur un quadrillage : un motif ${nom} commence aux graduations ${ou(false)} ; le même motif, ${sens}, commence aux graduations ${ou(true)}.`, copies, 2 * p + w + 2, h)}Quelle est la longueur, en carreaux, de la plus petite translation vers la droite qui superpose la frise à elle-même ?`,
answer: String(p),
hint1: 'Une translation ne retourne jamais une figure. Repère d\'abord les motifs qui sont dans la même position.', hint2: 'Cherche le groupe de motifs qui se répète, puis compte les carreaux entre le début d\'un groupe et le début du suivant.',
solution: `${trois ? `Le groupe qui se répète compte trois motifs : deux dans la même position, puis un ${sens}.` : `Le groupe qui se répète compte deux motifs : un motif, puis le même ${sens}.`}\n\nDu début d'un groupe au début du suivant, on avance de $${debuts.slice(1).map(() => s).join(' + ')} + ${dernier} = ${p}$ carreaux.\n\nLa plus petite translation a pour longueur $${p}$ carreaux.`
});
};
const QUADS = [[1, 2, 2], [2, 3, 6], [1, 4, 8], [4, 4, 7], [2, 6, 9], [6, 6, 7], [2, 4, 4], [3, 6, 6], [2, 10, 11], [3, 4, 12], [2, 5, 14], [4, 6, 12]];
const distance = () => {
const d = G.shuffle(pick(QUADS)).map((v) => v * pick([1, -1])), A = [0, 1, 2].map((i) => rnd(Math.max(0, -d[i]), Math.max(0, -d[i]) + 4)), B = A.map((v, i) => v + d[i]);
const s2 = d.reduce((s, v) => s + v * v, 0), l = Math.round(Math.sqrt(s2)), [P, Q] = pick([['A', 'B'], ['M', 'N'], ['E', 'F']]);
const objet = pick(['Une barre rectiligne relie', 'Un fil tendu relie', 'Un tube droit relie']);
const t = (v) => (v < 0 ? `(${v})` : v);
return exo('Distance entre deux points de l\'espace', 'Calculer une distance dans un repère orthonormal de l\'espace', {
statement: `La structure d'une lampe est modélisée dans un repère orthonormal de l'espace, d'unité $1$ dm. ${objet} les points $${P}(${A.join(' ; ')})$ et $${Q}(${B.join(' ; ')})$. Calculer sa longueur, en décimètres.`,
answer: String(l),
hint1: 'Calcule d\'abord la différence des abscisses, celle des ordonnées et celle des cotes.', hint2: `Ajoute les carrés des trois différences : tu obtiens $${P}${Q}^2$.`,
solution: `Les différences de coordonnées sont $${d[0]}$, $${d[1]}$ et $${d[2]}$.\n\n$${P}${Q}^2 = ${d.map((v) => `${t(v)}^2`).join(' + ')} = ${d.map((v) => v * v).join(' + ')} = ${s2}$, donc $${P}${Q} = \\sqrt{${s2}} = ${l}$ dm.`
});
};
const pointDessin = () => {
const [s, p, q] = pick([[2, 1, 1], [3, 1, 1], [3, 2, 1], [4, 1, 1], [4, 2, 1], [3, 1, 2]]), M = [rnd(0, 4), rnd(1, 4), rnd(0, 4)], X = s * M[0] + p * M[1], Y = s * M[2] + q * M[1];
const u = 20, nx = 7, ny = 6, P = (x, y) => [10 + (x + 1) * u, 10 + (ny - 1 - y) * u];
const axe = (x, y, k, nom, dx, dy) => { const [a, b] = P(0, 0), [c, d] = P(x, y), [e, f] = P(x * k, y * k); return L(a, b, e, f, { w: 1.4 }) + dot(c, d, RED) + T(c + dx, d + dy, nom, { c: RED }); };
return exo('Placer un point sur un quadrillage en perspective', 'Utiliser la représentation en perspective cavalière d\'un quadrillage', {
statement: `Le repère orthonormal $(O ; I, J, K)$ de l'espace est dessiné en perspective cavalière sur un quadrillage.${svg(20 + nx * u, 20 + ny * u, `Repère dessiné sur un quadrillage, positions comptées en carreaux depuis O. I(${s} ; 0), J(${p} ; ${q}) et K(0 ; ${s}).`,
        quadrillage(nx, ny, u) + axe(s, 0, 5 / s, 'I', 0, 16) + axe(p, q, 1.8, 'J', 11, 12) + axe(0, s, 4.6 / s, 'K', -10, 5) + dot(...P(0, 0)) + T(P(0, 0)[0] - 9, P(0, 0)[1] + 15, 'O'))}Pour aller de $O$ à $I$, on avance de $${s}$ carreaux vers la droite. Pour aller de $O$ à $J$, on avance de $${p}$ vers la droite et de $${q}$ vers le haut. Pour aller de $O$ à $K$, on monte de $${s}$ carreaux.\n\nLe point $M$ a pour coordonnées $(${M.join(' ; ')})$ dans l'espace. En partant de $O$, de combien de carreaux faut-il avancer vers la droite, puis monter, pour le placer sur le dessin ?\n\n*Répondre par un couple : (vers la droite ; vers le haut).*`,
answer: `(${X};${Y})`,
hint1: 'Avance selon chaque axe, une coordonnée après l\'autre : $x$ fois le trajet de $O$ à $I$, puis $y$ fois celui de $O$ à $J$, puis $z$ fois celui de $O$ à $K$.', hint2: 'La profondeur compte deux fois : elle décale le point vers la droite et vers le haut.',
solution: `Vers la droite : $${M[0]} \\times ${s} + ${M[1]} \\times ${p} = ${X}$.\n\nVers le haut : $${M[1]} \\times ${q} + ${M[2]} \\times ${s} = ${Y}$.\n\nOn place $M$ à $${X}$ carreaux vers la droite et $${Y}$ vers le haut.`
});
};
const TRIPLETS = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [12, 16, 20], [16, 12, 20], [7, 24, 25], [15, 20, 25], [20, 15, 25]];
const sectionParallele = () => {
const [d, m, r] = pick(TRIPLETS), h = rnd(6, 40), aire = Math.random() < 0.5, a = Math.acos(Math.min(0.85, Math.max(0.35, d / r))) * 180 / Math.PI, t1 = 300 - a, t2 = 300 + a;
const c = [CYL.cx, CYL.haut], P = cylPos(t1, 1), Q = cylPos(t2, 1), I = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
const fig = figCyl(`Cylindre de révolution coupé par un plan parallèle à son axe. Rayon : ${r} cm ; hauteur : ${h} cm ; distance entre l'axe et le plan : ${d} cm.`,
sectionCyl(t1, t2) + L(c[0], CYL.haut, c[0], CYL.bas, { c: SOFT, w: 1.3, d: '7 3 2 3' }) + L(c[0], c[1], I[0], I[1], { c: RED }) + dot(c[0], c[1]) + T(c[0] - 10, c[1] + 3, 'O'),
`rayon ${r} cm ; hauteur ${h} cm ; distance ${d} cm`);
return exo('Section d\'un cylindre par un plan parallèle à l\'axe', 'Déterminer une section plane d\'un cylindre', {
statement: `Un cylindre de révolution a pour rayon $${r}$ cm et pour hauteur $${h}$ cm. On le coupe par un plan parallèle à son axe, situé à $${d}$ cm de l'axe. La section est un rectangle.${fig}${aire ? 'Quelle est l\'aire de ce rectangle, en cm² ?' : 'Un côté du rectangle est égal à la hauteur du cylindre. Quelle est la longueur de l\'autre côté, en centimètres ?'}`,
answer: String(aire ? 2 * m * h : 2 * m),
hint1: 'Regarde la base du cylindre vue de dessus : le plan y découpe une corde. Trace le rayon qui rejoint une extrémité de la corde.', hint2: `Tu obtiens un triangle rectangle d'hypoténuse $${r}$ dont un côté mesure $${d}$ : le théorème de Pythagore donne la moitié de la corde.`,
solution: `Dans la base, la moitié de la corde, la distance $${d}$ et le rayon $${r}$ forment un triangle rectangle.\n\nMoitié de la corde : $\\sqrt{${r}^2 - ${d}^2} = \\sqrt{${r * r - d * d}} = ${m}$ cm. La corde mesure $2 \\times ${m} = ${2 * m}$ cm.${aire ? `\n\nAire de la section : $${2 * m} \\times ${h} = ${2 * m * h}$ cm².` : ''}`
});
};
const DIAGONALES = ['ABGH', 'BCHE', 'ACGE', 'BDHF', 'CDEF'];
const sectionDiagonale = () => {
const a = rnd(2, 15), nom = pick(DIAGONALES), aire = Math.random() < 0.55, S = nom.split('').map((k) => S3[k]);
return exo('Section du cube par deux arêtes opposées', 'Déterminer une section plane d\'un cube en vraie grandeur', {
statement: `$ABCDEFGH$ est un cube d'arête $${a}$ cm. On le coupe par le plan qui contient les points $${nom.split('').join('$, $')}$.${figCube(`Cube ABCDEFGH d'arête ${a} cm. La section est le quadrilatère ${nom}.`, { section: S })}${aire ? 'Quelle est l\'aire de la section, en cm² ?' : 'Quel est le périmètre de la section, en centimètres ?'}${aire ? EX_RAC : EX_SOMME}`,
answer: aire ? `${a * a}√2` : `${2 * a}+${2 * a}√2`,
hint1: 'La section est un rectangle : deux de ses côtés sont des arêtes du cube, les deux autres sont des diagonales de faces.', hint2: `La diagonale d'une face est l'hypoténuse d'un triangle rectangle dont les deux autres côtés mesurent $${a}$ cm.`,
solution: `Diagonale d'une face : $\\sqrt{${a}^2 + ${a}^2} = \\sqrt{${2 * a * a}} = ${a}\\sqrt{2}$ cm.\n\nLa section est un rectangle de côtés $${a}$ cm et $${a}\\sqrt{2}$ cm.\n\n${aire ? `Aire : $${a} \\times ${a}\\sqrt{2} = ${a * a}\\sqrt{2}$ cm².` : `Périmètre : $2 \\times ${a} + 2 \\times ${a}\\sqrt{2} = ${2 * a} + ${2 * a}\\sqrt{2}$ cm.`}`
});
};
const compterMotifs = () => {
const forme = pick(['rectangle', 'hexagone', 'parallelogramme']);
let enonce, n, indice, sol;
if (forme === 'rectangle') {
const a = pick([5, 10, 15, 20]), b = pick([10, 20, 30]), p = rnd(3, 9), q = rnd(2, 8);
n = 2 * p * q;
enonce = `Un panneau rectangulaire de $${a * p}$ cm sur $${b * q}$ cm est entièrement pavé par des carreaux identiques. Chaque carreau est un triangle rectangle dont les côtés de l'angle droit mesurent $${a}$ cm et $${b}$ cm. Combien de carreaux faut-il ?`;
indice = 'Deux triangles rectangles identiques, assemblés par leur hypoténuse, forment un rectangle.';
sol = `Deux carreaux forment un rectangle de $${a}$ cm sur $${b}$ cm. On place $${a * p} \\div ${a} = ${p}$ rectangles dans un sens et $${b * q} \\div ${b} = ${q}$ dans l'autre.\n\nIl faut $2 \\times ${p} \\times ${q} = ${n}$ carreaux.`;
} else if (forme === 'hexagone') {
const c = pick([2, 3, 4, 5, 10]), k = rnd(2, 6);
n = 6 * k * k;
enonce = `Un plateau en forme d'hexagone régulier de côté $${c * k}$ cm est entièrement pavé par des triangles équilatéraux de côté $${c}$ cm. Combien de triangles faut-il ?`;
indice = 'L\'hexagone régulier se partage en $6$ grands triangles équilatéraux de même côté que lui.';
sol = `L'hexagone est formé de $6$ triangles équilatéraux de côté $${c * k}$ cm. Les longueurs sont $${k}$ fois plus grandes que celles d'un carreau, donc les aires sont $${k}^2 = ${k * k}$ fois plus grandes.\n\nIl faut $6 \\times ${k * k} = ${n}$ triangles.`;
} else {
const c = pick([2, 3, 4, 5]), p = rnd(3, 9), q = rnd(2, 7);
n = 2 * p * q;
enonce = `Un parallélogramme a des côtés de $${c * p}$ cm et $${c * q}$ cm qui forment un angle de $60^\\circ$. On le pave entièrement par des triangles équilatéraux de côté $${c}$ cm. Combien de triangles faut-il ?`;
indice = 'Deux triangles équilatéraux accolés forment un losange dont un angle mesure $60^\\circ$.';
sol = `Deux triangles forment un losange de côté $${c}$ cm. On place $${c * p} \\div ${c} = ${p}$ losanges dans un sens et $${c * q} \\div ${c} = ${q}$ dans l'autre.\n\nIl faut $2 \\times ${p} \\times ${q} = ${n}$ triangles.`;
}
return exo('Nombre de motifs d\'un pavage', 'Analyser un pavage à partir de son motif élémentaire', {
statement: enonce, answer: String(n), hint1: indice, hint2: 'Cherche combien de fois la longueur du carreau est contenue dans chaque longueur de la surface à paver.', solution: sol
});
};
const airePoly = () => {
const n = pick([3, 6, 8, 12]), x = n === 3 || n === 6 ? 2 * rnd(1, 9) : rnd(3, 12);
const commun = `Partage le polygone en $${n}$ triangles identiques de sommet $O$, puis calcule l'aire d'un seul triangle.`;
if (n === 3 || n === 6) {
const k = n === 6 ? 6 * (x / 2) ** 2 : (x / 2) ** 2, h = x / 2;
return exo('Aire exacte d\'un polygone régulier', 'Calculer l\'aire d\'un polygone régulier', {
statement: `Un carreau de mosaïque est ${unNom(n)} de côté $${x}$ cm.${n === 6 ? figPoly(6, { c: x, H: true }) : figPoly(3, { c: x })}Calculer son aire exacte, en cm².${EX_RAC}`,
answer: `${k === 1 ? '' : k}√3`,
hint1: n === 6 ? 'Un hexagone régulier est formé de $6$ triangles équilatéraux.' : 'Trace une hauteur du triangle : elle passe par le milieu du côté opposé.',
hint2: `Dans un triangle équilatéral de côté $${x}$, la hauteur se calcule avec le théorème de Pythagore : l'hypoténuse vaut $${x}$ et un côté vaut $${h}$.`,
solution: `Hauteur d'un triangle équilatéral de côté $${x}$ cm : $\\sqrt{${x}^2 - ${h}^2} = \\sqrt{${x * x - h * h}} = ${h === 1 ? '' : h}\\sqrt{3}$ cm.\n\nAire de ce triangle : $\\dfrac{${x} \\times ${h === 1 ? '' : h}\\sqrt{3}}{2} = ${h * h === 1 ? '' : h * h}\\sqrt{3}$ cm².${n === 6 ? `\n\nL'hexagone est formé de $6$ triangles équilatéraux : son aire est $${k}\\sqrt{3}$ cm².` : ''}`
});
}
const huit = n === 8;
return exo('Aire exacte d\'un polygone régulier', 'Calculer l\'aire d\'un polygone régulier', {
statement: `Un carreau de mosaïque est ${unNom(n)} inscrit dans un cercle de centre $O$ et de rayon $${x}$ cm.${figPoly(n, { r: x })}On rappelle que $\\sin(${huit ? 45 : 30}^\\circ) = ${huit ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{1}{2}'}$. Calculer l'aire exacte du carreau, en cm².${huit ? EX_RAC : ''}`,
answer: huit ? `${2 * x * x}√2` : String(3 * x * x),
hint1: commun, hint2: `Dans le triangle $OAB$, l'angle $\\widehat{AOB}$ mesure $${360 / n}^\\circ$ : la hauteur issue de $B$ vaut $OB \\times \\sin(\\widehat{AOB})$.`,
solution: `$\\widehat{AOB} = \\dfrac{360}{${n}} = ${360 / n}^\\circ$. Dans le triangle $OAB$, la hauteur issue de $B$ vaut $${x} \\times \\sin(${360 / n}^\\circ) = ${huit ? `${x} \\times \\dfrac{\\sqrt{2}}{2}` : D(x / 2)}$ cm.\n\nAire du triangle $OAB$ : ${huit ? `$\\dfrac{1}{2} \\times ${x} \\times ${x} \\times \\dfrac{\\sqrt{2}}{2} = \\dfrac{${x * x}\\sqrt{2}}{4}$` : `$\\dfrac{${x} \\times ${D(x / 2)}}{2} = ${D(x * x / 4)}$`} cm².\n\nLe polygone est formé de $${n}$ triangles identiques : son aire est ${huit ? `$8 \\times \\dfrac{${x * x}\\sqrt{2}}{4} = ${2 * x * x}\\sqrt{2}$` : `$12 \\times ${D(x * x / 4)} = ${3 * x * x}$`} cm².`
});
};
const SOMMETS = [[[3, 8], 24], [[3, 9], 18], [[3, 10], 15], [[3, 12], 12], [[4, 5], 20], [[4, 6], 12], [[4, 8], 8], [[5, 5], 10], [[6, 6], 6], [[3, 3, 4], 12], [[3, 3, 6], 6], [[3, 4, 4], 6], [[3, 3, 12], 4],
[[3, 3, 3, 3], 6], [[4, 12], 6], [[8, 8], 4], [[4, 4, 6], 3], [[3, 3, 3, 6], 3], [[5, 10], 5], [[12, 12], 3]];
const PLURIEL = { 3: 'triangles équilatéraux', 4: 'carrés', 5: 'pentagones réguliers', 6: 'hexagones réguliers', 8: 'octogones réguliers', 12: 'dodécagones réguliers' };
const EN_LETTRES = { 2: 'deux', 3: 'trois', 4: 'quatre' };
const autourDunPoint = () => {
const [poses, n] = pick(SOMMETS), c = 34, COUL = [BLUE, RED, SOFT];
const angle = (k) => 180 - 360 / k, somme = poses.reduce((s, k) => s + angle(k), 0);
let dir = -90 - somme / 2, tous = [[0, 0]];
const formes = poses.map((k) => {
const P = [[0, 0]];
let [x, y] = [0, 0], t = dir;
for (let i = 1; i < k; i++) { x += c * Math.cos(rad(t)); y += c * Math.sin(rad(t)); P.push([x, y]); t += 360 / k; }
dir += angle(k); tous = tous.concat(P);
return P;
});
const x0 = Math.min(...tous.map((p) => p[0])) - 12, y0 = Math.min(...tous.map((p) => p[1])) - 12, w = Math.max(...tous.map((p) => p[0])) - x0 + 12, h = Math.max(...tous.map((p) => p[1]), 34) - y0 + 12;
const compte = [...new Set(poses)].map((k) => [k, poses.filter((v) => v === k).length]);
const liste = compte.map(([k, m]) => (m === 1 ? unNom(k) : `${EN_LETTRES[m]} ${PLURIEL[k]}`)).join(', ');
const coul = (k) => COUL[compte.findIndex((e) => e[0] === k)];
return exo('Polygones réguliers autour d\'un point', 'Calculer un angle pour assembler les pièces d\'un pavage', {
statement: `Autour d'un point $P$, on assemble ${liste} et un dernier polygone régulier, sans trou ni superposition.${svg(R(w), R(h), `Polygones réguliers déjà placés autour du point P, nombres de côtés : ${poses.join(', ')}. Le dernier polygone manque.`,
        formes.map((P, i) => poly(P.map(([x, y]) => [x - x0, y - y0]), { fill: coul(poses[i]), c: INK, w: 1.8, f: 0.3 })).join('') + dot(-x0, -y0, RED) + T(-x0, -y0 + 18, 'P') + T(-x0, -y0 + 40, '?', { c: RED, s: 16 }))}Combien le dernier polygone a-t-il de côtés ?`,
answer: String(n),
hint1: 'Autour du point $P$, les angles des polygones ont pour somme $360^\\circ$.', hint2: 'Dans un polygone régulier à $n$ côtés, l\'angle entre deux côtés consécutifs vaut $180 - \\dfrac{360}{n}$ degrés.',
solution: `Angles déjà placés : ${poses.map((k) => `$${angle(k)}^\\circ$`).join(', ')}. Leur somme est $${somme}^\\circ$.\n\nAngle du dernier polygone : $360 - ${somme} = ${360 - somme}$, soit $${360 - somme}^\\circ$.\n\nSon angle au centre vaut $180 - ${360 - somme} = ${somme - 180}$, soit $${somme - 180}^\\circ$, et $\\dfrac{360}{${somme - 180}} = ${n}$ : il a $${n}$ côtés.`
});
};
const ARETES = { F: ['E', 'G', 'B'], E: ['F', 'H', 'A'], B: ['A', 'C', 'F'] };
const POINT_DEC = { F: [[-2, -9], [11, 11], [13, 6]], E: [[2, -9], [-12, -3], [-12, 4]], B: [[0, 17], [14, 8], [-12, 4]] };
const sectionTriangle = () => {
const V = pick(Object.keys(ARETES)), a = 2 * rnd(3, 9), t = 2 * rnd(Math.ceil(a / 8), Math.floor(a * 0.325)), aire = Math.random() < 0.4, W = ARETES[V];
const S = W.map((k) => mix(S3[V], S3[k], t / a)), N = ['M', 'N', 'P'], h = t / 2;
return exo('Section triangulaire du cube', 'Construire une section plane d\'un cube et la représenter en vraie grandeur', {
statement: `$ABCDEFGH$ est un cube d'arête $${a}$ cm. Les points $M$, $N$ et $P$ sont sur les arêtes $[${V}${W[0]}]$, $[${V}${W[1]}]$ et $[${V}${W[2]}]$, avec $${V}M = ${V}N = ${V}P = ${t}$ cm.${figCube(`Cube ABCDEFGH d'arête ${a} cm. M est sur [${V}${W[0]}], N est sur [${V}${W[1]}] et P est sur [${V}${W[2]}], avec ${V}M = ${V}N = ${V}P = ${t} cm. La section est le triangle MNP.`, { section: S, points: S.map((p, i) => [N[i], p, ...POINT_DEC[V][i]]) })}On coupe le cube par le plan $(MNP)$. ${aire ? 'Calculer l\'aire exacte de la section, en cm².' : 'Calculer le périmètre exact de la section, en centimètres.'}${EX_RAC}`,
answer: aire ? `${t * t / 2}√3` : `${3 * t}√2`,
hint1: `Le triangle $${V}MN$ est rectangle en $${V}$ : le théorème de Pythagore donne $MN$.`, hint2: aire ? 'Les trois côtés de la section sont égaux : c\'est un triangle équilatéral. Calcule ensuite sa hauteur.' : 'Compare les trois côtés de la section : ils se calculent de la même façon.',
solution: `Dans le triangle $${V}MN$ rectangle en $${V}$ : $MN = \\sqrt{${t}^2 + ${t}^2} = ${t}\\sqrt{2}$ cm. De même, $NP = MP = ${t}\\sqrt{2}$ cm : la section est un triangle équilatéral.\n\n${aire
        ? `Sa hauteur vérifie $h^2 = (${t}\\sqrt{2})^2 - \\left(${h === 1 ? '' : h}\\sqrt{2}\\right)^2 = ${2 * t * t} - ${2 * h * h} = ${6 * h * h}$, donc $h = ${racTex(6 * h * h)}$ cm.\n\nAire : $\\dfrac{${t}\\sqrt{2} \\times ${racTex(6 * h * h)}}{2} = ${t * t / 2}\\sqrt{3}$ cm².`
        : `Périmètre : $3 \\times ${t}\\sqrt{2} = ${3 * t}\\sqrt{2}$ cm.`}`
});
};
const AXES = [[6, 8, 10], [8, 6, 10], [8, 15, 17], [12, 5, 13], [12, 9, 15], [12, 16, 20], [16, 12, 20], [24, 7, 25], [24, 10, 26], [10, 24, 26], [20, 21, 29], [20, 15, 25], [30, 16, 34], [40, 9, 41]];
const grandAxe = () => {
const [d, e, g] = pick(AXES), z1 = rnd(3, 12), z2 = z1 + e;
return exo('Grand axe d\'une section de cylindre', 'Déterminer l\'ellipse obtenue en coupant un cylindre', {
statement: `Un cylindre de révolution de rayon $${d / 2}$ cm est coupé par un plan incliné, qui ne rencontre pas ses bases : la section est une ellipse. Son point le plus bas $P$ est à $${z1}$ cm de la base inférieure, son point le plus haut $Q$ est à $${z2}$ cm de cette base.${figOblique(`Cylindre de révolution de rayon ${d / 2} cm, coupé par un plan incliné. P, point le plus bas de la section, est à la hauteur ${z1} cm. Q, point le plus haut, est à la hauteur ${z2} cm.`, `P à ${z1} cm ; Q à ${z2} cm ; rayon ${d / 2} cm`)}Calculer la longueur $PQ$ du grand axe de l'ellipse, en centimètres.`,
answer: String(g),
hint1: 'Place-toi dans le plan vertical qui contient l\'axe du cylindre, $P$ et $Q$ : $[PQ]$ y est l\'hypoténuse d\'un triangle rectangle.', hint2: 'Les deux autres côtés du triangle sont le diamètre du cylindre et l\'écart de hauteur entre $P$ et $Q$.',
solution: `Côté horizontal : le diamètre, $2 \\times ${d / 2} = ${d}$ cm. Côté vertical : $${z2} - ${z1} = ${e}$ cm.\n\n$PQ = \\sqrt{${d}^2 + ${e}^2} = \\sqrt{${g * g}} = ${g}$ cm.\n\n*Remarque :* le petit axe de l'ellipse est égal au diamètre du cylindre, $${d}$ cm.`
});
};
const tangente = () => {
const [r, m, d] = pick(TRIPLETS), sens = Math.random() < 0.6, cx = 82, cy = 92, K = 56, xm = 236, t = Math.acos(K / (xm - cx)), Tt = [cx + K * Math.cos(t), cy - K * Math.sin(t)];
const ux = (xm - Tt[0]) / Math.hypot(xm - Tt[0], cy - Tt[1]), uy = (cy - Tt[1]) / Math.hypot(xm - Tt[0], cy - Tt[1]);
const q = (a, b) => [Tt[0] + 9 * (a * ux - b * Math.cos(t)), Tt[1] + 9 * (a * uy + b * Math.sin(t))];
const donnee = sens ? `OT = ${r} cm et OM = ${d} cm` : `OT = ${r} cm et MT = ${m} cm`;
return exo('Raccorder un segment à un cercle', 'Utiliser la tangente à un cercle dans un raccordement', {
statement: `Pour dessiner un logo, on raccorde sans angle un segment $[MT]$ à un cercle de centre $O$ : la droite $(MT)$ est tangente au cercle en $T$.${svg(270, 184, `Cercle de centre O et point M extérieur au cercle. La droite (MT) est tangente au cercle en T. ${donnee}.`,
        cercle(cx, cy, K, { c: BLUE, w: 2.4 }) + L(cx, cy, Tt[0], Tt[1]) + L(cx, cy, xm, cy) + L(xm, cy, Tt[0], Tt[1], { c: RED, w: 2.6 }) + ligne([q(1, 0), q(1, 1), q(0, 1)], { w: 1.3 })
        + dot(cx, cy) + dot(xm, cy) + dot(Tt[0], Tt[1]) + T(cx - 4, cy + 18, 'O') + T(xm + 6, cy + 18, 'M') + T(Tt[0] + 4, Tt[1] - 9, 'T') + T(135, 176, donnee.replace(' et ', ' ; '), { s: 13, c: RED }))}On sait que $OT = ${r}$ cm et $${sens ? `OM = ${d}` : `MT = ${m}`}$ cm. Calculer $${sens ? 'MT' : 'OM'}$, en centimètres.`,
answer: String(sens ? m : d),
hint1: 'La tangente à un cercle est perpendiculaire au rayon au point de contact.', hint2: `Le triangle $OTM$ est rectangle en $T$ : son hypoténuse est $[OM]$.`,
solution: `$(MT)$ est tangente au cercle en $T$, donc $(OT) \\perp (MT)$ et le triangle $OTM$ est rectangle en $T$.\n\n${sens ? `$MT^2 = OM^2 - OT^2 = ${d}^2 - ${r}^2 = ${d * d} - ${r * r} = ${m * m}$, donc $MT = ${m}$ cm.` : `$OM^2 = OT^2 + MT^2 = ${r}^2 + ${m}^2 = ${r * r} + ${m * m} = ${d * d}$, donc $OM = ${d}$ cm.`}`
});
};
const EDGES = ['AB', 'BC', 'CD', 'AD', 'EF', 'FG', 'GH', 'EH', 'AE', 'BF', 'CG', 'DH'];
const MDEC = { AB: [0, 17], BC: [13, 8], CD: [0, 16], AD: [-10, -4], EF: [-13, -7], FG: [11, 11], GH: [0, -9], EH: [-11, -4], AE: [-12, 4], BF: [-12, 4], CG: [13, 4], DH: [-12, 4] };
const distanceCube = () => {
const a = 2 * rnd(1, 6), [e, f] = G.shuffle(EDGES).slice(0, 2), sommet = Math.random() < 0.5 ? pick('ABCDEFGH'.split('').filter((k) => !e.includes(k))) : null;
const M = mix(S3[e[0]], S3[e[1]], 0.5), N = sommet ? S3[sommet] : mix(S3[f[0]], S3[f[1]], 0.5), v = N.map((x, i) => (x - M[i]) * a), s2 = v.reduce((s, x) => s + x * x, 0), nom = sommet || 'N';
const co = (p) => `(${p.map((x) => x * a).join(' ; ')})`, [k, b] = racine(s2), t = (x) => (x < 0 ? `(${x})` : x);
return exo('Distance entre deux points d\'un cube', 'Calculer une distance dans un cube à l\'aide de coordonnées', {
statement: `$ABCDEFGH$ est un cube d'arête $${a}$ cm. $M$ est le milieu de $[${e}]$${sommet ? '' : ` et $N$ est le milieu de $[${f}]$`}.${figCube(`Cube ABCDEFGH d'arête ${a} cm. M est le milieu de [${e}]${sommet ? '' : ` et N est le milieu de [${f}]`}. Le segment [M${nom}] est tracé.`, { seg: [M, N], points: [['M', M, ...MDEC[e]]].concat(sommet ? [] : [['N', N, ...MDEC[f]]]) })}En utilisant le repère orthonormal d'origine $A$ dont les axes portent $[AB)$, $[AD)$ et $[AE)$ (unité : $1$ cm), calculer la longueur exacte $M${nom}$, en centimètres.${EX_RAC}`,
answer: racTxt(s2),
hint1: `Écris les coordonnées de $M$ et de $${nom}$ : une coordonnée vaut $0$, $${a / 2}$ ou $${a}$.`, hint2: `Calcule $M${nom}^2$ en ajoutant les carrés des trois différences de coordonnées, puis simplifie la racine carrée.`,
solution: `$M${co(M)}$ et $${nom}${co(N)}$.\n\n$M${nom}^2 = ${v.map((x) => `${t(x)}^2`).join(' + ')} = ${s2}$, donc $M${nom} = \\sqrt{${s2}}${b !== 1 && k === 1 ? '' : ` = ${racTex(s2)}`}$ cm.`
});
};
const friseArcs = () => {
const n = pick([4, 6, 8, 10, 12]), d = rnd(2, 9), v = n * d / 2, u = 340 / Math.min(n, 8), m = Math.min(n, 8);
const vague = Math.random() < 0.6;
let chemin = `M 10 62`;
for (let i = 0; i < m; i++) chemin += ` A ${R(u / 2)} ${R(u / 2)} 0 0 ${vague && i % 2 ? 0 : 1} ${R(10 + (i + 1) * u)} 62`;
return exo('Longueur d\'une frise d\'arcs', 'Calculer la longueur d\'une ligne formée d\'arcs de cercle', {
statement: `Une frise en fer forgé est formée de $${n}$ demi-cercles identiques de diamètre $${d}$ cm, placés bout à bout${vague ? ', alternativement au-dessus et au-dessous d\'une même droite' : ', tous du même côté d\'une droite'}.${svg(360, 116, `Suite de demi-cercles identiques placés bout à bout${vague ? ', alternativement au-dessus et au-dessous d\'une droite' : ', tous au-dessus d\'une droite'}. La figure en montre ${m}. Diamètre : ${d} cm.`, L(4, 62, 356, 62, { c: SOFT, w: 1, d: '4 4' }) + path(chemin, { c: BLUE, w: 3 }) + T(180, 111, `diamètre ${d} cm`, { s: 13, c: RED }))}${n > m ? `La figure ne montre que les $${m}$ premiers demi-cercles.\n\n` : ''}Quelle longueur de fer faut-il pour ces $${n}$ demi-cercles, en centimètres ?${EX_PI}`,
answer: `${v}π`,
hint1: 'Deux demi-cercles réunis ont la longueur d\'un cercle complet.', hint2: `Le périmètre d'un cercle de diamètre $${d}$ cm est $${d}\\pi$ cm.`,
solution: `$${n}$ demi-cercles ont la même longueur que $${n / 2}$ cercles complets.\n\nLongueur : $${n / 2} \\times ${d}\\pi = ${v}\\pi$ cm, soit environ $${D(dixieme(v * Math.PI))}$ cm.`
});
};
const HEXA = ['AB', 'BC', 'CG', 'GH', 'EH', 'AE'];
const sectionHexagone = () => {
const a = 2 * rnd(1, 10), aire = Math.random() < 0.5, S = HEXA.map((e) => mix(S3[e[0]], S3[e[1]], 0.5)), N = ['I', 'J', 'K', 'L', 'M', 'N'];
return exo('Section hexagonale du cube', 'Déterminer une section plane d\'un cube en vraie grandeur', {
statement: `$ABCDEFGH$ est un cube d'arête $${a}$ cm. Les points $I$, $J$, $K$, $L$, $M$ et $N$ sont les milieux respectifs des arêtes $[AB]$, $[BC]$, $[CG]$, $[GH]$, $[EH]$ et $[AE]$.${figCube(`Cube ABCDEFGH d'arête ${a} cm. La section est l'hexagone IJKLMN, dont les sommets sont les milieux des arêtes [AB], [BC], [CG], [GH], [EH] et [AE].`, { section: S, points: S.map((p, i) => [N[i], p, ...MDEC[HEXA[i]]]) })}On admet que ces six points sont dans un même plan et que la section du cube par ce plan est un hexagone régulier. ${aire ? 'Calculer son aire exacte, en cm².' : 'Calculer son périmètre exact, en centimètres.'}${EX_RAC}`,
answer: aire ? `${3 * a * a / 4 === 1 ? '' : 3 * a * a / 4}√3` : `${3 * a}√2`,
hint1: `Calcule un côté dans la face du dessous : le triangle $BIJ$ est rectangle en $B$ et $BI = BJ = ${a / 2}$ cm.`, hint2: aire ? 'L\'hexagone régulier est formé de $6$ triangles équilatéraux. Si $c$ est le côté, l\'aire d\'un de ces triangles est $\\dfrac{\\sqrt{3}}{4}\\,c^2$.' : 'Les six côtés de l\'hexagone sont égaux : il suffit d\'en calculer un.',
solution: `Dans le triangle $BIJ$ rectangle en $B$ : $IJ^2 = ${a / 2}^2 + ${a / 2}^2 = ${a * a / 2}$, donc $IJ = ${racTex(a * a / 2)}$ cm.\n\n${aire
        ? `L'hexagone est formé de $6$ triangles équilatéraux de côté $IJ$ : $6 \\times \\dfrac{\\sqrt{3}}{4} \\times IJ^2 = 6 \\times \\dfrac{\\sqrt{3}}{4} \\times ${a * a / 2} = ${3 * a * a / 4}\\sqrt{3}$.\n\nL'aire de la section est $${3 * a * a / 4}\\sqrt{3}$ cm².`
        : `Périmètre : $6 \\times ${racTex(a * a / 2)} = ${3 * a}\\sqrt{2}$ cm.`}`
});
};
const TRAPEZES = [[4, 3, 5], [8, 6, 10], [12, 9, 15], [16, 12, 20], [20, 15, 25], [12, 5, 13], [24, 10, 26], [36, 15, 39], [15, 8, 17], [30, 16, 34], [24, 18, 30], [28, 21, 35], [32, 24, 40], [36, 27, 45], [24, 7, 25], [35, 12, 37], [40, 9, 41], [45, 28, 53], [45, 24, 51]];
const sectionTrapeze = () => {
const inverse = Math.random() < 0.45, [a, b, l] = pick(TRAPEZES.filter(([x, y, z]) => !inverse || z - x !== x - y)), t = a - b;
const M = mix(S3.F, S3.E, t / a), N = mix(S3.F, S3.G, t / a);
if (inverse) return exo('Section du cube en trapèze', 'Construire une section plane d\'un cube et la représenter en vraie grandeur', {
statement: `$ABCDEFGH$ est un cube d'arête $${a}$ cm. $M$ est un point de $[EF]$ et $N$ un point de $[FG]$ tels que $FM = FN$.${figCube(`Cube ABCDEFGH d'arête ${a} cm. M est sur [EF], N est sur [FG], avec FM = FN. La section est le quadrilatère ACNM, avec AM = CN = ${l} cm.`, { section: [S3.A, S3.C, N, M], points: [['M', M, 0, -8], ['N', N, 11, 11]] })}La section du cube par le plan $(ACM)$ est le trapèze $ACNM$. On veut que ses côtés $[AM]$ et $[CN]$ mesurent $${l}$ cm.\n\nÀ quelle distance de $F$ faut-il placer le point $M$, en centimètres ?`,
answer: String(t),
hint1: 'Dans quel triangle rectangle d\'une face du cube le segment $[AM]$ est-il l\'hypoténuse ?', hint2: `Le triangle $AEM$ est rectangle en $E$, avec $AE = ${a}$ cm et $AM = ${l}$ cm. Calcule $EM$, puis utilise $EF = ${a}$ cm.`,
solution: `Le triangle $AEM$ est rectangle en $E$ : $EM^2 = AM^2 - AE^2 = ${l}^2 - ${a}^2 = ${b * b}$, donc $EM = ${b}$ cm.\n\nLe point $M$ est sur $[EF]$ : $FM = EF - EM = ${a} - ${b} = ${t}$ cm.`
});
return exo('Section du cube en trapèze', 'Construire une section plane d\'un cube et la représenter en vraie grandeur', {
statement: `$ABCDEFGH$ est un cube d'arête $${a}$ cm. $M$ est le point de $[EF]$ et $N$ le point de $[FG]$ tels que $FM = FN = ${t}$ cm.${figCube(`Cube ABCDEFGH d'arête ${a} cm. M est sur [EF], N est sur [FG], avec FM = FN = ${t} cm. La section est le quadrilatère ACNM.`, { section: [S3.A, S3.C, N, M], points: [['M', M, 0, -8], ['N', N, 11, 11]] })}On admet que la section du cube par le plan $(ACM)$ est le trapèze $ACNM$. Calculer son périmètre exact, en centimètres.${EX_SOMME}`,
answer: `${2 * l}+${a + t}√2`,
hint1: 'Calcule les quatre côtés un par un : chacun est l\'hypoténuse d\'un triangle rectangle dessiné dans une face du cube.', hint2: `$AC$ se calcule dans la face $ABCD$, $MN$ dans la face $EFGH$. Pour $AM$, utilise le triangle $AEM$ rectangle en $E$, avec $EM = ${a} - ${t}$.`,
solution: `$AC = ${a}\\sqrt{2}$ cm (diagonale d'une face). Dans le triangle $FMN$ rectangle en $F$ : $MN = ${t === 1 ? '' : t}\\sqrt{2}$ cm.\n\n$EM = ${a} - ${t} = ${b}$ cm, donc $AM = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${l * l}} = ${l}$ cm. De même, $CN = ${l}$ cm.\n\nPérimètre : $${a}\\sqrt{2} + ${t === 1 ? '' : t}\\sqrt{2} + 2 \\times ${l} = ${2 * l} + ${a + t}\\sqrt{2}$ cm.`
});
};
const pointsEllipse = () => {
const dm = rnd(40, 98) / 10, grande = Math.random() < 0.5, v = dixieme(dm / 2 * Math.SQRT1_2), C = [140, 84], u = [74, 0], w = [42, -38];
const P = (a, b) => [C[0] + a * u[0] + b * w[0], C[1] + a * u[1] + b * w[1]], S = [P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)], k = Math.SQRT1_2, I = grande ? P(k, k) : P(-k, k), Z = grande ? S[2] : S[3];
const diag = grande ? 'AC' : 'BD', som = grande ? 'C' : 'D';
return exo('Points d\'une ellipse sur les diagonales', 'Construire l\'image en perspective d\'un cercle à partir d\'un carré circonscrit', {
statement: `Un cercle de centre $O$ est tracé dans une face carrée $ABCD$ d'un cube. Il est tangent aux quatre côtés de cette face. En perspective cavalière, la face est dessinée par le parallélogramme ci-dessous et le cercle par une ellipse. Elle coupe le segment $[O${som}]$ en $I$.${svg(280, 168, `Parallélogramme ABCD de centre O, ellipse tangente à ses quatre côtés en leurs milieux, diagonales tracées. I est le point de l'ellipse situé sur [O${som}]. Sur le dessin, ${diag} = ${DT(dm)} cm.`,
        poly(S, { w: 2 }) + L(...S[0], ...S[2], { c: SOFT, w: 1.3 }) + L(...S[1], ...S[3], { c: SOFT, w: 1.3 }) + `<polygon points="${pts(Array.from({ length: 72 }, (_, i) => P(Math.cos(rad(5 * i)), Math.sin(rad(5 * i)))))}" fill="${BLUE}" fill-opacity="0.18" stroke="${BLUE}" stroke-width="2.4"/>`
        + L(C[0], C[1], Z[0], Z[1], { c: RED, w: 2.2 }) + dot(C[0], C[1]) + dot(I[0], I[1], RED) + T(C[0], C[1] + 18, 'O') + T(I[0] - (grande ? 5 : 9), I[1] + 18, 'I', { c: RED }) + T(S[0][0] - 10, S[0][1] + 8, 'A') + T(S[1][0] + 9, S[1][1] + 10, 'B') + T(S[2][0] + 10, S[2][1] - 1, 'C') + T(S[3][0] - 10, S[3][1] - 1, 'D') + T(140, 160, `sur le dessin, ${diag} = ${DT(dm)} cm`, { s: 13, c: RED }))}Sur le dessin, la diagonale $${diag}$ mesure $${D(dm)}$ cm. Calculer la distance $OI$ sur le dessin, en centimètres. *Arrondir au dixième.*`,
answer: DT(v),
hint1: `Raisonne d'abord dans le vrai carré : compare le rayon $OI$ du cercle et la demi-diagonale $O${som}$. Ce rapport est conservé sur le dessin.`, hint2: `Dans le vrai carré, si le rayon vaut $r$, la demi-diagonale vaut $r\\sqrt{2}$. Le rapport $\\dfrac{OI}{O${som}}$ vaut donc $\\dfrac{1}{\\sqrt{2}}$.`,
solution: `Dans le vrai carré, de côté $2r$, la demi-diagonale vaut $O${som} = r\\sqrt{2}$ et $OI = r$ : $\\dfrac{OI}{O${som}} = \\dfrac{1}{\\sqrt{2}} \\approx 0{,}707$.\n\nLe point $I$ est sur la droite $(O${som})$ : ce rapport est conservé sur le dessin. Or, sur le dessin, la demi-diagonale mesure $${D(dm)} \\div 2 = ${D(dm / 2)}$ cm.\n\nLa distance cherchée est $${D(dm / 2)} \\times \\dfrac{1}{\\sqrt{2}} \\approx ${D(v)}$ cm.`
});
};
const inclinaison = () => {
let d, g, x;
do { d = 2 * rnd(2, 12); g = d + rnd(1, 14); x = Math.acos(d / g) * 180 / Math.PI; } while (Math.abs(x % 1 - 0.5) < 0.02 || x > 70 || Math.round(x) === 45);
const v = Math.round(x);
return exo('Inclinaison d\'un plan de coupe', 'Relier l\'ellipse de section et l\'inclinaison du plan', {
statement: `Un artisan coupe un tube cylindrique en biais. La section est une ellipse de petit axe $${d}$ cm et de grand axe $PQ = ${g}$ cm.${figOblique(`Cylindre de révolution coupé par un plan incliné. La section est une ellipse de petit axe ${d} cm et de grand axe PQ = ${g} cm.`, `petit axe ${d} cm ; PQ = ${g} cm`)}Quel angle le plan de coupe forme-t-il avec le plan de base du cylindre ? *Donner la mesure en degrés, arrondie à l'unité.*`,
answer: String(v),
hint1: 'Le petit axe de l\'ellipse est égal au diamètre du cylindre.', hint2: `Dans le plan vertical contenant $P$, $Q$ et l'axe, dessine le triangle rectangle d'hypoténuse $${g}$ cm et de côté horizontal $${d}$ cm.`,
solution: `Le petit axe est égal au diamètre du cylindre : $${d}$ cm.\n\nDans le plan vertical qui contient l'axe, $P$ et $Q$, le triangle rectangle d'hypoténuse $[PQ]$ a pour côté horizontal le diamètre. L'angle cherché $\\alpha$ vérifie $\\cos(\\alpha) = \\dfrac{${d}}{${g}}$.\n\nLa calculatrice donne $\\alpha \\approx ${v}^\\circ$.`
});
};
const figRosace = (r) => {
const cx = 110, cy = 98, K = 80, V = Array.from({ length: 6 }, (_, k) => polar(cx, cy, K, 60 * k));
return svg(220, 210, `Rosace à six pétales de centre O, inscrite dans un cercle de rayon ${r} cm. Chaque pétale est limité par deux arcs de cercle de rayon ${r} cm, d'angle 60 degrés.`,
cercle(cx, cy, K, { c: SOFT, w: 1.4 }) + V.map(([x, y]) => path(`M ${cx} ${cy} A ${K} ${K} 0 0 1 ${R(x)} ${R(y)} A ${K} ${K} 0 0 1 ${cx} ${cy} Z`, { fill: BLUE, c: BLUE, w: 2, f: 0.3 })).join('')
+ dot(cx, cy) + T(cx, 204, `rayon ${r} cm`, { s: 13, c: RED }));
};
const rosace = () => {
const r = 2 * rnd(1, 12), type = pick(['perimetre', 'petale', 'aire']);
const carre = r * r;
return exo('Rosace à six pétales', 'Calculer des longueurs et des aires dans une figure régulière', {
statement: `Pour tracer cette rosace, on place six points régulièrement espacés sur un cercle de rayon $${r}$ cm, puis on trace, autour de chacun d'eux, l'arc de rayon $${r}$ cm situé dans le cercle.${figRosace(r)}Chaque pétale est limité par deux arcs de cercle de rayon $${r}$ cm et d'angle $60^\\circ$. ${{
        perimetre: `Calculer la longueur totale du contour des six pétales, en centimètres.${EX_PI}`,
        petale: `Calculer l'aire exacte des six pétales réunis, en cm².\n\n*On rappelle que l'aire d'un triangle équilatéral de côté $c$ est $\\dfrac{\\sqrt{3}}{4}\\,c^2$. Donner la valeur exacte, par exemple 11π − 7√5.*`,
        aire: `Calculer l'aire exacte de la partie du disque située hors des pétales, en cm².\n\n*On rappelle que l'aire d'un triangle équilatéral de côté $c$ est $\\dfrac{\\sqrt{3}}{4}\\,c^2$. Donner la valeur exacte, par exemple 11√5 − 7π.*`
      }[type]}`,
answer: { perimetre: `${2 * 2 * r}π`, petale: `${2 * carre}π-${3 * carre}√3`, aire: `${3 * carre}√3-${carre}π` }[type],
hint1: { perimetre: 'Un arc d\'angle $60^\\circ$ est un sixième de cercle. Compte ensuite les arcs de la rosace.', petale: 'Un demi-pétale est ce qui reste d\'un secteur de disque de $60^\\circ$ quand on retire un triangle équilatéral.', aire: 'Calcule d\'abord l\'aire d\'un demi-pétale : un secteur de disque de $60^\\circ$ moins un triangle équilatéral.' }[type],
hint2: { perimetre: 'Six pétales de deux arcs chacun : regroupe les arcs par six pour former des cercles complets.', petale: `Il y a $12$ demi-pétales. L'aire d'un secteur de $60^\\circ$ est le sixième de celle du disque de rayon $${r}$ cm.`, aire: 'Il y a $12$ demi-pétales. Retire leur aire totale de l\'aire du disque.' }[type],
solution: type === 'perimetre'
? `Il y a $6 \\times 2 = 12$ arcs, et chacun est un sixième de cercle de rayon $${r}$ cm : ensemble, ils ont la longueur de $2$ cercles complets.\n\nLongueur : $2 \\times 2\\pi \\times ${r} = ${4 * r}\\pi$ cm.`
: `Secteur de $60^\\circ$ : $\\dfrac{\\pi \\times ${r}^2}{6} = \\dfrac{${carre}\\pi}{6}$ cm². Triangle équilatéral de côté $${r}$ cm : $\\dfrac{\\sqrt{3}}{4} \\times ${r}^2 = ${carre / 4 === 1 ? '' : carre / 4}\\sqrt{3}$ cm².\n\nLes $12$ demi-pétales ont pour aire $12 \\times \\left(\\dfrac{${carre}\\pi}{6} - ${carre / 4 === 1 ? '' : carre / 4}\\sqrt{3}\\right) = ${2 * carre}\\pi - ${3 * carre}\\sqrt{3}$ cm².${type === 'aire' ? `\n\nAire du disque : $${carre}\\pi$ cm². Partie située hors des pétales : $${carre}\\pi - \\left(${2 * carre}\\pi - ${3 * carre}\\sqrt{3}\\right) = ${3 * carre}\\sqrt{3} - ${carre}\\pi$ cm².` : ''}`
});
};
const coinsArrondis = () => {
const r = 2 * rnd(1, 5);
if (Math.random() < 0.5) {
const a = 2 * r + rnd(4, 30), b = 2 * r + rnd(2, 16, [a - 2 * r]), droit = 2 * (a + b) - 8 * r;
return exo('Contour à coins arrondis', 'Calculer la longueur d\'un contour avec raccordements', {
statement: `Un plateau est un rectangle de $${a}$ cm sur $${b}$ cm dont les quatre coins sont arrondis : chaque coin est remplacé par un quart de cercle de rayon $${r}$ cm, tangent aux deux côtés.${svg(280, 176, `Rectangle à coins arrondis de ${a} cm sur ${b} cm. Chaque coin est un quart de cercle de rayon ${r} cm.`,
          `<rect x="30" y="16" width="220" height="118" rx="30" ry="30" fill="${BLUE}" fill-opacity="0.18" stroke="${BLUE}" stroke-width="2.6"/>` + [[60, 46], [220, 46], [60, 104], [220, 104]].map(([x, y]) => dot(x, y)).join('') + L(60, 46, 60, 16, { c: SOFT, w: 1.4, d: '4 3' }) + L(60, 46, 30, 46, { c: SOFT, w: 1.4, d: '4 3' })
          + T(140, 166, `${a} cm sur ${b} cm ; rayon ${r} cm`, { s: 13, c: RED }))}Calculer la longueur exacte de son contour, en centimètres.\n\n*Donner la valeur exacte, par exemple 7 + 11π.*`,
answer: `${droit}+${2 * r}π`,
hint1: 'Sépare le contour en parties droites et en arcs : le quart de cercle touche chaque côté à une distance du coin égale au rayon.', hint2: `Chaque côté du rectangle perd $${r}$ cm à ses deux extrémités, et les quatre arcs réunis forment un cercle complet.`,
solution: `Parties droites : $2 \\times (${a} - ${2 * r}) + 2 \\times (${b} - ${2 * r}) = ${droit}$ cm.\n\nLes quatre quarts de cercle forment un cercle de rayon $${r}$ cm : $2\\pi \\times ${r} = ${2 * r}\\pi$ cm.\n\nLongueur du contour : $${droit} + ${2 * r}\\pi$ cm, soit environ $${D(dixieme(droit + 2 * r * Math.PI))}$ cm.`
});
}
const a = r + rnd(4, 30), b = r + rnd(3, 25), droit = a + b - 2 * r;
return exo('Contour à coins arrondis', 'Calculer la longueur d\'un contour avec raccordements', {
statement: `Un tube métallique suit deux segments perpendiculaires $[SA]$ et $[SB]$, avec $SA = ${a}$ cm et $SB = ${b}$ cm. Au lieu de former un angle en $S$, il est courbé selon un quart de cercle de rayon $${r}$ cm, tangent à $[SA]$ en $E$ et à $[SB]$ en $F$.${svg(280, 186, `Deux segments perpendiculaires [SA] et [SB], avec SA = ${a} cm et SB = ${b} cm. Un quart de cercle de rayon ${r} cm les raccorde : il est tangent à [SA] en E et à [SB] en F.`,
        L(40, 140, 110, 140, { c: SOFT, w: 1.4, d: '5 4' }) + L(40, 140, 40, 80, { c: SOFT, w: 1.4, d: '5 4' }) + path('M 40 20 L 40 80 A 60 60 0 0 0 100 140 L 240 140', { c: BLUE, w: 4 }) + dot(100, 80) + L(100, 80, 100, 140, { c: SOFT, w: 1.2 }) + L(100, 80, 40, 80, { c: SOFT, w: 1.2 }) + dot(40, 80) + dot(100, 140)
        + T(28, 154, 'S') + T(28, 85, 'E') + T(100, 158, 'F') + T(28, 25, 'A') + T(248, 156, 'B') + T(148, 179, `SA = ${a} cm ; SB = ${b} cm ; rayon ${r} cm`, { s: 13, c: RED }))}Calculer la longueur exacte du tube de $A$ à $B$, en centimètres.\n\n*Donner la valeur exacte, par exemple 7 + 11π.*`,
answer: `${droit}+${r / 2 === 1 ? '' : r / 2}π`,
hint1: 'Le tube comprend trois morceaux : le segment $[AE]$, le quart de cercle et le segment $[FB]$.', hint2: `Les rayons en $E$ et en $F$ sont perpendiculaires aux segments, donc $SE = SF = ${r}$ cm.`,
solution: `Le centre de l'arc, $E$, $S$ et $F$ forment un carré de côté $${r}$ cm : $SE = SF = ${r}$ cm.\n\n$AE = ${a} - ${r} = ${a - r}$ cm et $FB = ${b} - ${r} = ${b - r}$ cm.\n\nQuart de cercle : $\\dfrac{2\\pi \\times ${r}}{4} = ${r / 2 === 1 ? '' : r / 2}\\pi$ cm.\n\nLongueur du tube : $${droit} + ${r / 2 === 1 ? '' : r / 2}\\pi$ cm, soit environ $${D(dixieme(droit + r / 2 * Math.PI))}$ cm.`
});
};
const chutes = () => {
const n = pick([4, 6, 8, 12]), r = 2 * rnd(2, 10), q = r * r;
const P = { 4: [`${2 * q}`, `${2 * q}`], 6: [`${3 * q / 2}√3`, `${3 * q / 2}\\sqrt{3}`], 8: [`${2 * q}√2`, `${2 * q}\\sqrt{2}`], 12: [`${3 * q}`, `${3 * q}`] }[n];
const detail = {
4: `Le carré est formé de $4$ triangles rectangles isocèles dont les côtés de l'angle droit mesurent $${r}$ cm : $4 \\times \\dfrac{${r} \\times ${r}}{2} = ${2 * q}$ cm².`,
6: `L'hexagone est formé de $6$ triangles équilatéraux de côté $${r}$ cm et de hauteur $${r / 2 === 1 ? '' : r / 2}\\sqrt{3}$ cm : $6 \\times \\dfrac{${r} \\times ${r / 2 === 1 ? '' : r / 2}\\sqrt{3}}{2} = ${3 * q / 2}\\sqrt{3}$ cm².`,
8: `L'octogone est formé de $8$ triangles identiques à $OAB$, avec $\\widehat{AOB} = 45^\\circ$. En prenant $[OA]$ pour base, la hauteur issue de $B$ mesure $${r} \\times \\sin(45^\\circ) = ${r / 2 === 1 ? '' : r / 2}\\sqrt{2}$ cm.\n\nAire du polygone : $8 \\times \\dfrac{${r} \\times ${r / 2 === 1 ? '' : r / 2}\\sqrt{2}}{2} = ${2 * q}\\sqrt{2}$ cm².`,
12: `Le dodécagone est formé de $12$ triangles identiques à $OAB$, avec $\\widehat{AOB} = 30^\\circ$. En prenant $[OA]$ pour base, la hauteur issue de $B$ mesure $${r} \\times \\sin(30^\\circ) = ${r / 2}$ cm.\n\nAire du polygone : $12 \\times \\dfrac{${r} \\times ${r / 2}}{2} = ${3 * q}$ cm².`
}[n];
return exo('Chutes d\'une découpe dans un disque', 'Calculer une aire par différence', {
statement: `Dans un disque de métal de rayon $${r}$ cm, on découpe ${unNom(n)} dont les sommets sont sur le bord du disque.${figPoly(n, { r })}Calculer l'aire exacte du métal perdu, en cm².\n\n*Donner la valeur exacte, par exemple 11π − 7.*`,
answer: `${q}π-${P[0]}`,
hint1: 'L\'aire perdue est la différence entre l\'aire du disque et celle du polygone.', hint2: `Partage le polygone en $${n}$ triangles identiques de sommet $O$ : l'angle au centre $\\widehat{AOB}$ mesure $${360 / n}^\\circ$.`,
solution: `Aire du disque : $\\pi \\times ${r}^2 = ${q}\\pi$ cm².\n\n${detail}\n\nAire perdue : $${q}\\pi - ${P[1]}$ cm², soit environ $${D(dixieme(q * Math.PI - { 4: 2, 6: 1.5 * Math.sqrt(3), 8: 2 * Math.SQRT2, 12: 3 }[n] * q))}$ cm².`
});
};
const FAMILLES_1T8 = [
[angleCentre, nombreCotes, perimetre, friseSimple, coordPave, fuyante, rapport, vraiFaux, sectionAxe],
[cotePoly, apotheme, angleInterieur, transformation, friseAlternee, distance, pointDessin, sectionParallele, sectionDiagonale, compterMotifs],
[airePoly, autourDunPoint, sectionTriangle, grandAxe, tangente, distanceCube, friseArcs],
[sectionHexagone, sectionTrapeze, pointsEllipse, inclinaison, rosace, coinsArrondis, chutes]
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate1T8(tier) {
const t = this.resolveTier(tier);
return Object.assign({ chapterId: '1T8', tier: t }, pick(FAMILLES_1T8[t - 1])());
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
const nb = G.atelier.nb;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const cercle = G.atelierFigures.cercle;
const point = G.atelierFigures.point;
const fleche = G.atelierFigures.fleche;
const droit = G.atelierFigures.droit;
const rad = (t) => t * Math.PI / 180, suite = (n) => Array.from({ length: n }, (_, k) => k), gras = { g: 700, h: 1 };
const tirets = { d: '5 4', c: C.gris, w: 1.6 };
const sansFigure = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/\{,\}/g, '.');
const label = (s) => (s.match(/aria-label="([^"]*)"/) || [])[1] || '';
const lu = (s, re) => { const m = s.match(re); return m ? Number(m[1]) : NaN; };
const NOMS = { 'triangle équilatéral': 3, carré: 4, pentagone: 5, hexagone: 6, octogone: 8, ennéagone: 9, décagone: 10, dodécagone: 12 };
const cotes = (s) => { const m = s.match(/régulier à \$?(\d+)\$? côtés/); if (m) return Number(m[1]); const k = Object.keys(NOMS).filter((n) => s.includes(n)).pop(); return k === 'décagone' && s.includes('dodécagone') ? 12 : NOMS[k]; };
const rac = (k, b) => `${k === 1 ? '' : String(k).replace('.', ',')}√${b}`;
const pi = (k) => `${k === 1 ? '' : String(k).replace('.', ',')}π`;
const LARGEUR = { 'en forme de L': 2, triangulaire: 3, 'en forme de drapeau': 3, 'à quatre côtés': 3 };
const MIROIRS = {
'Une translation': 'Une translation fait glisser le motif sans le retourner. Compare la gauche et la droite des deux motifs, puis le haut et le bas.',
'Une symétrie d\'axe vertical': 'Un miroir vertical échange la gauche et la droite, mais laisse le haut en haut. Est-ce le cas ici ?',
'Une symétrie d\'axe horizontal': 'Un miroir horizontal échange le haut et le bas, mais laisse la gauche à gauche. Est-ce le cas ici ?',
'Une symétrie centrale': 'Un demi-tour échange à la fois la gauche et la droite, le haut et le bas. Vérifie les deux sur un coin du motif.'
};
const S = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
const ecart = ([x, y], [a, b, c, d]) => { const l = (c - a) ** 2 + (d - b) ** 2, t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / l)); return Math.hypot(x - a - t * (c - a), y - b - t * (d - b)); };
const pos = ([x, y, z]) => [124 * x + 60 * y, -124 * z - 44 * y];
const vu = (p, q) => (p[1] === 0 && q[1] === 0) || (p[0] === 1 && q[0] === 1) || (p[2] === 1 && q[2] === 1);
const cube = (dit, section = [], points = []) => {
const traits = [...'AB BC CD DA EF FG GH HE AE BF CG DH'.split(' ').map((s) => [...pos(S[s[0]]), ...pos(S[s[1]])]), ...section.map((p, i) => [...pos(p), ...pos(section[(i + 1) % section.length])])], mis = [];
const nomme = (p, n, o) => {
const [x, y] = pos(p), note = (q) => Math.min(...traits.map((l) => 1.5 * ecart(q, l)), ...mis.map((r) => Math.hypot(q[0] - r[0], q[1] - r[1]) - 4), 15);
const c = suite(24).map((k) => [x + 14 * Math.cos(rad(15 * k)), y + 14 * Math.sin(rad(15 * k))]).reduce((a, b) => (note(b) > note(a) + 0.01 ? b : a)); mis.push(c);
return T(c[0], c[1] + 5, n, o);
};
const ar = (s, o) => L(...pos(S[s[0]]), ...pos(S[s[1]]), o);
return fig(dit, (section.length ? polygone(section.map(pos), { fond: C.bleu, f: 0.25, w: 0 }) : '') + ['AD', 'DC', 'DH'].map((s) => ar(s, tirets)).join('') + ['AB', 'BC', 'AE', 'BF', 'CG', 'EF', 'FG', 'GH', 'HE'].map((s) => ar(s)).join('')
+ section.map((p, i) => { const q = section[(i + 1) % section.length]; return L(...pos(p), ...pos(q), { c: C.bleu, w: 3, d: vu(p, q) ? '' : '6 4' }); }).join('')
+ points.map(([n, p]) => point(pos(p), C.rouge) + nomme(p, n, { ...gras, c: C.rouge })).join('') + Object.keys(S).map((n) => nomme(S[n], n, gras)).join(''));
};
const at = (t, z) => [52 * Math.cos(rad(t)), -128 * z - 14 * Math.sin(rad(t))];
const tour = (a, b, z, o) => ligne(suite(37).map((i) => { const t = a + (b - a) * i / 36; return at(t, z(t)); }), o);
const TUBE = tour(0, 180, () => 0, tirets) + tour(180, 360, () => 0) + tour(0, 360, () => 1) + L(-52, 0, -52, -128) + L(52, 0, 52, -128);
const coupe = (z) => polygone(suite(60).map((i) => at(6 * i, z(6 * i))), { fond: C.bleu, f: 0.25, w: 0 }) + tour(0, 180, z, { c: C.bleu, w: 2.4, d: '6 4' }) + tour(180, 360, z, { c: C.bleu, w: 3 });
const pol = (cx, cy, R, t) => [cx + R * Math.sin(rad(t)), cy - R * Math.cos(rad(t))];
const arc = (cx, cy, R, t1, t2, o) => ligne(suite(31).map((i) => pol(cx, cy, R, t1 + (t2 - t1) * i / 30)), o);
const carreaux = (nx, ny, u) => suite(nx + 1).map((x) => L(x * u, 0, x * u, -ny * u, { c: C.gris, w: 0.5 })).join('') + suite(ny + 1).map((y) => L(0, -y * u, nx * u, -y * u, { c: C.gris, w: 0.5 })).join('');
const inscrite = (dit, u, v, plus) => {
const P = (a, b) => [a * u[0] + b * v[0], a * u[1] + b * v[1]];
return fig(dit, polygone([P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)]) + polygone(suite(72).map((i) => P(Math.cos(rad(5 * i)), Math.sin(rad(5 * i)))), { fond: C.bleu, f: 0.14, c: C.bleu, w: 2.4 }) + plus(P));
};
const nomme = (P, l) => l.map(([a, b, n, dx, dy]) => point(P(a, b)) + T(P(a, b)[0] + dx, P(a, b)[1] + dy, n, gras)).join('');
const LETTRES = 'ABCDEFGHIJKL';
const MOTIFS = [[[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]], [[0, 0], [3, 0], [0, 2]], [[0, 0], [1, 0], [1, 1], [3, 1], [3, 3], [0, 3]], [[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [0, 2]]];
const F = { car: 'Un carré', rec: 'Un rectangle qui n\'est pas un carré', par: 'Un parallélogramme sans angle droit', tra: 'Un trapèze à bases inégales', cer: 'Un cercle', ell: 'Une ellipse qui n\'est pas un cercle', equ: 'Un triangle équilatéral' };
const DESSIN = 'C\'est ce que montre le dessin. Mais la perspective déforme les angles et les longueurs : cherche la forme de la section dans l\'espace.';
const OPPOSES = 'Compare deux côtés opposés de la section, dans l\'espace : ont-ils la même longueur ?';
const SECTIONS = {
car: () => {
const t = rnd(3, 7) / 10, [face, P] = pick([['ABCD', [[0, 0, t], [1, 0, t], [1, 1, t], [0, 1, t]]], ['BCGF', [[t, 0, 0], [t, 1, 0], [t, 1, 1], [t, 0, 1]]]]);
return { plan: `Un cube est coupé par un plan parallèle à la face $${face}$.`, f: cube(`Cube ABCDEFGH en perspective cavalière, coupé par un plan parallèle à la face ${face}. La section est coloriée.`, P), faux: [[F.par, DESSIN], [F.rec, 'Compare chaque côté de la section à une arête du cube, dans l\'espace et non sur le dessin.'], [F.tra, OPPOSES]], p: `Un plan parallèle à une face donne une section superposable à cette face : c'est un carré. Sur le dessin, la perspective cavalière déforme ses angles.` };
},
rec: () => {
if (Math.random() < 0.3) {
const a = pick([[200, 340], [215, 325], [195, 345]]), R = [at(a[0], 1), at(a[1], 1), at(a[1], 0), at(a[0], 0)];
return { plan: 'Un cylindre, plus haut que large, est coupé par un plan parallèle à son axe.', f: fig('Cylindre de révolution, plus haut que large, coupé par un plan parallèle à son axe. La section est coloriée.', polygone(R, { fond: C.bleu, f: 0.25, w: 0 }) + TUBE + ligne([R[3], R[0], R[1], R[2]], { c: C.bleu, w: 3 }) + L(...R[2], ...R[3], { c: C.bleu, w: 2.4, d: '6 4' })),
faux: [[F.car, 'Un côté de la section est la hauteur du cylindre. L\'autre est une corde de la base : que peux-tu dire de leurs longueurs ?'], [F.ell, 'Il faudrait un plan incliné. Celui-ci coupe la surface courbe le long de deux segments parallèles à l\'axe.'], [F.par, 'Les côtés parallèles à l\'axe sont-ils perpendiculaires aux bases ? Réfléchis au cylindre réel.']], p: 'Le plan coupe les deux bases selon deux cordes parallèles, et la surface courbe selon deux segments perpendiculaires aux bases. La section est un rectangle. Une corde est au plus égale au diamètre, et la hauteur est plus grande : ce n\'est pas un carré.' };
}
const oblique = Math.random() < 0.5, d = pick([['AB', 'GH'], ['BC', 'EH'], ['AE', 'CG'], ['BF', 'DH']]), s = rnd(4, 7) / 10, t = 1 - rnd(4, 7) / 10;
const P = oblique ? [[t, 0, 0], [1, s, 0], [1, s, 1], [t, 0, 1]] : d.join('').split('').map((k) => S[k]).map((p, i, l) => (d[0] === 'AE' || d[0] === 'BF' ? [l[0], l[1], l[3], l[2]][i] : d[0] === 'BC' ? [l[0], l[1], l[3], l[2]][i] : p));
const quoi = oblique ? ['parallèle à l\'arête $[BF]$, qui coupe $[AB]$ et $[BC]$', 'parallèle à l\'arête [BF], qui coupe [AB] et [BC] en des points distincts de A et de C'] : [`qui contient les arêtes $[${d[0]}]$ et $[${d[1]}]$`, `qui contient les arêtes [${d[0]}] et [${d[1]}]`];
return { plan: `Un cube est coupé par un plan ${quoi[0]}${oblique ? ', comme sur la figure' : ''}.`, f: cube(`Cube ABCDEFGH en perspective cavalière, coupé par un plan ${quoi[1]}. La section est coloriée.`, P),
faux: [[F.par, 'Deux côtés de la section sont parallèles à une arête, donc perpendiculaires à deux faces du cube. Que peux-tu dire de ses angles ?'], [F.car, 'Deux côtés de la section mesurent autant qu\'une arête. Compare avec les deux autres, dans une face du cube.'], [F.tra, OPPOSES]],
p: oblique ? 'Deux côtés de la section sont parallèles à $[BF]$, donc perpendiculaires aux deux autres : c\'est un rectangle. Ses côtés horizontaux sont plus courts qu\'une arête : ce n\'est pas un carré.' : `$[${d[0]}]$ et $[${d[1]}]$ sont deux arêtes parallèles, perpendiculaires aux deux autres côtés : c'est un rectangle. Les deux autres côtés sont des diagonales de faces, plus longues qu'une arête : ce n'est pas un carré.` };
},
equ: () => {
const V = pick(['B', 'F', 'E']), W = { B: 'ACF', F: 'EGB', E: 'FHA' }[V].split(''), t = rnd(35, 70) / 100, P = W.map((k) => S[V].map((v, i) => v + t * (S[k][i] - v)));
return { plan: `Un cube est coupé par le plan $(MNP)$, avec $${V}M = ${V}N = ${V}P$.`, f: cube(`Cube ABCDEFGH en perspective cavalière. M est sur [${V}${W[0]}], N sur [${V}${W[1]}] et P sur [${V}${W[2]}], à la même distance de ${V}. La section MNP est coloriée.`, P, P.map((p, i) => ['MNP'[i], p])),
faux: [['Un triangle rectangle', `Les angles droits du cube sont au sommet $${V}$, qui n'est pas un sommet de la section. Compare les longueurs $MN$, $NP$ et $MP$.`], ['Un triangle isocèle, mais pas équilatéral', 'Calcule chaque côté dans une face du cube : que remarques-tu dans les trois calculs ?'], ['Un triangle dont les trois côtés sont de longueurs différentes', 'C\'est l\'impression que donne le dessin. Les longueurs réelles se calculent dans les faces du cube.']],
p: `$${V}MN$, $${V}NP$ et $${V}MP$ sont trois triangles rectangles isocèles identiques. Leurs hypoténuses $MN$, $NP$ et $MP$ sont égales : le triangle est équilatéral.` };
},
cer: () => { const z = rnd(3, 7) / 10; return { plan: 'Un cylindre est coupé par un plan perpendiculaire à son axe.', f: fig('Cylindre de révolution en perspective, coupé par un plan perpendiculaire à son axe. La section est coloriée.', TUBE + coupe(() => z)), faux: [[F.ell, DESSIN], [F.rec, 'Cette section s\'obtient avec un plan parallèle à l\'axe. Quelle est la direction du plan ici ?'], [F.car, 'La section est limitée par la surface courbe du cylindre : ses bords peuvent-ils être droits ici ?']], p: 'Un plan perpendiculaire à l\'axe donne un cercle de même rayon que la base. Il paraît aplati à cause de la perspective, comme les bases elles-mêmes.' }; },
ell: () => { const k = pick([-1, 1]) * rnd(18, 30) / 100; return { plan: 'Un cylindre est coupé par un plan incliné, qui ne touche pas les bases.', f: fig('Cylindre de révolution en perspective, coupé par un plan incliné qui ne touche pas les bases. La section est coloriée.', TUBE + coupe((t) => 0.5 + k * Math.cos(rad(t)))), faux: [[F.cer, 'Il faudrait un plan perpendiculaire à l\'axe. Ici, la section s\'allonge dans le sens de la pente.'], [F.rec, 'Cette section s\'obtient avec un plan parallèle à l\'axe. Quelle est la direction du plan ici ?'], [F.par, 'La section est limitée par la surface courbe du cylindre : ses bords peuvent-ils être droits ici ?']], p: 'Le plan est incliné et ne touche pas les bases : la section est une ellipse. Son petit axe est égal au diamètre, son grand axe est plus long.' }; }
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1T8(q, o) {
const t = sansFigure(q.statement), D = label(q.statement), dit = D.replace(/,(?=\d)/g, '.'), x1 = (x) => o.decimal(x, 1), sin = (a) => Math.sin(rad(a)), cos = (a) => Math.cos(rad(a)), tan = (a) => Math.tan(rad(a));
const tous = (a, m) => [{ a, m }];
switch (q.title) {
case 'Coordonnées d\'un sommet d\'un pavé droit': {
const [a, b, c] = ['AB', 'AD', 'AE'].map((s) => lu(dit, new RegExp(`${s} = (\\d+)`))), v = q.answer.replace(/[()]/g, '').split(';').map(Number), e = (l) => `(${l.join(';')})`;
return [
...(v.includes(0) ? [{ a: e([a, b, c]), m: 'Ce sont les trois dimensions du pavé. Pars de $A$ : suis-tu vraiment les trois directions pour rejoindre le point demandé ?' }] : []),
{ a: [e([v[0], v[2], v[1]]), e([v[1], v[0], v[2]]), e([v[2], v[1], v[0]])], m: 'Vérifie l\'ordre des coordonnées : la première se lit sur $[AB)$, la deuxième sur $[AD)$ et la troisième sur $[AE)$.' }
];
}
case 'Rapport de longueurs sur un dessin en perspective': {
const l = lu(t, /mesure \$([\d.]+)\$ cm/), f = t.match(/\\dfrac\{(\d)\}\{(\d)\}/), [p, d] = f ? [+f[1], +f[2]] : [1, 2];
return [
{ a: o.decimal(l), m: 'C\'est la longueur du segment dessiné tout entier. Où se trouve $M$ sur ce segment ?' },
...(p > 1 ? [{ a: o.decimal(l / d, 3), m: `C'est la longueur d'une seule des $${d}$ parts égales. De quel point part la mesure, et combien de parts faut-il compter jusqu'à $M$ ?` }] : []),
...(d > 2 && p !== d - 1 ? [{ a: o.decimal(l - l * p / d, 3), m: 'C\'est la distance de $M$ à l\'autre extrémité du segment. Relis de quel point part la mesure.' }] : [])
];
}
case 'Translation d\'une frise': {
const g = o.nombres(D.split('graduations')[1] || ''), p = g[1] - g[0], w = LARGEUR[Object.keys(LARGEUR).find((k) => D.includes(k))];
return [
...(p === 2 * w ? [{ a: String(w), m: 'Tu as compté seulement le motif, ou seulement l\'espace vide. Suis un même coin, d\'un motif jusqu\'au motif suivant.' }]
: [{ a: String(p - w), m: 'C\'est la largeur de l\'espace vide entre deux motifs. Suis un même coin, d\'un motif jusqu\'au motif suivant.' }, { a: String(w), m: 'C\'est la largeur du motif seul. Ajoute ce qu\'il faut pour arriver au même coin du motif suivant.' }]),
{ a: String(2 * p), m: 'Cette translation superpose bien la frise à elle-même, mais elle saute un motif : il en existe une plus petite.' }
];
}
case 'Périmètre d\'un polygone régulier': {
const n = cotes(t), c = lu(t, /de côté \$([\d.]+)\$/), P = lu(t, /périmètre \$([\d.]+)\$/);
return c ? [{ a: o.decimal(n + c), m: 'Tu as ajouté le nombre de côtés et la longueur d\'un côté. Le périmètre est la longueur de tous les côtés mis bout à bout.' }, { a: [o.decimal(c / n, 2), o.decimal(c / n, 1)], m: 'Tu as divisé. La longueur donnée est celle d\'un seul côté : le contour en compte plusieurs.' }]
: [{ a: o.decimal(P * n), m: 'Tu as multiplié le périmètre par le nombre de côtés. Le périmètre est déjà la longueur totale du contour.' }];
}
case 'Section d\'un cylindre par un plan contenant l\'axe': {
const r = lu(t, /rayon \$(\d+)\$/), d = lu(t, /diamètre \$(\d+)\$/), h = lu(t, /hauteur \$(\d+)\$/);
return r ? [{ a: String(r * h), m: 'Tu as pris le rayon pour largeur. Le plan contient l\'axe : il traverse la base d\'un bord à l\'autre.' }, { a: String(2 * (2 * r + h)), m: 'C\'est le périmètre de la section. On demande son aire.' }]
: [{ a: String(2 * d * h), m: 'Tu as doublé la largeur. La donnée est le diamètre : il traverse déjà toute la base.' }, { a: o.decimal(d * h / 2), m: 'Tu as pris le rayon pour largeur. Le plan contient l\'axe : il traverse la base d\'un bord à l\'autre.' }, { a: String(2 * (d + h)), m: 'C\'est le périmètre de la section. On demande son aire.' }];
}
case 'Nombre de côtés à partir de l\'angle au centre': {
const a = lu(t, /\$(?:\\widehat\{AOB\} = )?(\d+)\^/) || lu(t, /= (\d+)\^/);
return [{ a: o.decimal(180 / a, 1), m: 'C\'est ce qu\'on obtient en partant de $180^\\circ$. Autour du centre, un tour complet mesure $360^\\circ$.' }, { a: String(360 - a), m: 'Tu as soustrait l\'angle au tour complet. Cherche plutôt combien de fois il y est contenu.' }];
}
case 'Angle au centre d\'un polygone régulier': {
const n = D ? lu(D, /à (\d+) côtés/) : lu(t, /\$(\d+)\$/);
return [...(D ? [{ a: o.decimal(180 - 360 / n, 1), m: 'C\'est l\'angle entre deux côtés du polygone. L\'angle demandé a son sommet au centre $O$.' }] : []), { a: o.decimal(180 / n, 1), m: 'C\'est ce qu\'on obtient en partageant $180^\\circ$. Autour du centre, un tour complet mesure $360^\\circ$.' }];
}
case 'Longueur d\'une fuyante': {
const k = lu(t, /réduction de \$([\d.]+)\$/), l = lu(t, /en réalité \$([\d.]+)\$/), d = lu(t, /dessin mesure \$([\d.]+)\$ cm/);
return l ? [{ a: [o.decimal(l / k, 2), x1(l / k)], m: 'Tu as divisé par le coefficient : la fuyante dessinée serait plus longue que l\'arête réelle.' }, { a: o.decimal(l), m: 'Tu as gardé la longueur réelle. Sur le dessin, une fuyante est réduite.' }, { a: o.decimal(l - k), m: 'Tu as soustrait le coefficient. Un coefficient de réduction multiplie les longueurs.' }]
: [{ a: [o.decimal(d * k, 3), o.decimal(d * k, 2), x1(d * k)], m: 'Tu as multiplié la longueur dessinée par le coefficient. Elle est déjà réduite : on veut revenir en arrière.' }, { a: o.decimal(d), m: 'C\'est la longueur sur le dessin. L\'arête réelle n\'a pas été réduite.' }, { a: o.decimal(d + k), m: 'Tu as ajouté le coefficient. Un coefficient de réduction multiplie les longueurs.' }];
}
case 'Vrai ou faux : la perspective cavalière': return [];
case 'Angle entre deux côtés d\'un polygone régulier': {
const a = lu(t, /un angle de \$(\d+)\^/);
if (a) return [{ a: [o.decimal(360 / a, 1), o.decimal(360 / a, 2)], m: 'Tu as divisé $360^\\circ$ par l\'angle entre deux côtés. C\'est l\'angle au centre qui partage le tour complet.' }, { a: String(180 - a), m: 'C\'est la mesure de l\'angle au centre. Il reste à trouver combien de fois il est contenu dans un tour.' }];
const n = cotes(t);
return [{ a: o.decimal(360 / n), m: 'C\'est l\'angle au centre. L\'angle demandé est à l\'intérieur, entre deux côtés du polygone.' }, { a: o.decimal(90 - 180 / n), m: 'C\'est un angle à la base d\'un seul triangle. En un sommet du polygone, deux triangles se touchent.' }, { a: String((n - 2) * 180), m: 'C\'est la somme de tous les angles du polygone. On demande un seul angle.' }];
}
case 'Côté d\'un polygone régulier': case 'Un dessous-de-plat octogonal': {
const n = cotes(t), r = lu(t, /rayon \$(\d+)\$/), d = 180 / n;
return [{ a: x1(r * sin(d)), m: 'C\'est la longueur $AH$, la moitié du côté. Que faut-il faire pour obtenir $AB$ ?' }, { a: x1(2 * r * cos(d)), m: 'Tu as utilisé le cosinus. Dans $OHA$, le côté $[AH]$ est opposé à l\'angle $\\widehat{AOH}$.' },
{ a: [x1(r * sin(2 * d)), x1(2 * r * sin(2 * d))], m: 'C\'est ce qu\'on obtient avec l\'angle au centre entier. Dans le triangle rectangle $OHA$, l\'angle en $O$ n\'en est que la moitié.' }];
}
case 'Apothème d\'un polygone régulier': {
const n = cotes(t), r = lu(t, /OA = (\d+)/), c = lu(t, /AB = (\d+)/), d = 180 / n;
return r ? [{ a: x1(r * sin(d)), m: 'Tu as utilisé le sinus : cela donne $AH$. Le côté $[OH]$ est adjacent à l\'angle $\\widehat{AOH}$.' }, { a: x1(2 * r * sin(d)), m: 'C\'est la longueur $AB$ d\'un côté du polygone. On cherche $OH$.' }, { a: x1(r * cos(2 * d)), m: 'Tu as pris l\'angle au centre entier. Dans le triangle rectangle $OHA$, l\'angle en $O$ n\'en est que la moitié.' }]
: [{ a: x1(c / tan(d)), m: 'Tu as utilisé $AB$ entier. Dans le triangle rectangle $OHA$, le côté opposé est $[AH]$ : $H$ est le milieu de $[AB]$.' }, { a: x1(c / 2 * tan(d)), m: 'La tangente est le quotient du côté opposé par le côté adjacent. Ici, on cherche le côté adjacent : écris l\'égalité avant d\'isoler $OH$.' }, { a: x1(c / 2 / sin(d)), m: 'Tu as utilisé le sinus : cela donne le rayon $OA$. On cherche $OH$.' }, { a: x1(c / 2 / tan(2 * d)), m: 'Tu as pris l\'angle au centre entier. Dans le triangle rectangle $OHA$, l\'angle en $O$ n\'en est que la moitié.' }];
}
case 'Trouver l\'erreur : angle d\'un polygone régulier':
return tous(['1', '2', '3'].filter((x) => x !== q.answer), 'Refais toi-même le calcul de chaque ligne, puis demande-toi quel angle de la figure il donne. Une ligne fausse peut entraîner les suivantes.');
case 'Corriger l\'erreur : angle d\'un polygone régulier': {
const n = lu(t, /\(\$(\d+)\$ côtés\)/), fin = [...t.matchAll(/mesure donc \$[^$]*?([\d.]+)\^\\circ\$/g)].pop();
return [...(fin ? [{ a: o.decimal(Number(fin[1])), m: 'C\'est le résultat de la copie, qui contient une erreur. Refais chaque ligne en partant de l\'angle au centre.' }] : []), { a: o.decimal(360 / n), m: 'C\'est l\'angle au centre. On cherche l\'angle entre deux côtés, en un sommet du polygone.' }, { a: o.decimal(90 - 180 / n), m: 'C\'est un angle à la base d\'un seul triangle isocèle. Combien de triangles se touchent en un sommet ?' }].filter((x, i, l) => l.findIndex((y) => y.a === x.a) === i);
}
case 'Distance entre deux points de l\'espace': {
const P = [...t.matchAll(/\((\d+) ; (\d+) ; (\d+)\)/g)].map((m) => m.slice(1).map(Number)), d = P[0].map((v, i) => Math.abs(v - P[1][i]));
return [{ a: String(d.reduce((s, v) => s + v * v, 0)), m: 'C\'est le carré de la distance. Il reste une étape pour obtenir la longueur.' }, { a: String(d[0] + d[1] + d[2]), m: 'Tu as ajouté les trois écarts : ce serait un trajet le long des axes. En ligne droite, on ajoute les carrés, puis on prend la racine.' }];
}
case 'Frise à motifs alternés': {
const [N, R] = D.split('graduations').slice(1).map((l) => o.nombres(l.split(';')[0])), p = Number(q.answer), s = N[1] - N[0], trois = s !== p, RET = 'Tu es allé jusqu\'à un motif qui n\'est pas dans la même position que le premier. Une translation ne retourne jamais une figure.';
return [
...(trois ? [{ a: String(s), m: 'Cette translation superpose un motif à son voisin. Superpose-t-elle **toute** la frise ? Regarde aussi le motif suivant.' }] : []),
{ a: [...new Set([R[0] - N[0], N.find((x) => x > R[0]) - R[0], R[0] - N[trois ? 1 : 0]])].filter((x) => x !== s || !trois).map(String), m: RET },
{ a: String(2 * p), m: 'Cette translation convient, mais ce n\'est pas la plus petite. Cherche le premier groupe de motifs identique à celui de départ.' }
];
}
case 'Nombre de motifs d\'un pavage': {
if (/hexagone/.test(t)) {
const c = lu(t, /côté \$(\d+)\$ cm est/), u = lu(t, /triangles équilatéraux de côté \$(\d+)\$/), k = c / u;
return [{ a: String(6 * k), m: 'C\'est ce qu\'on obtient en multipliant $6$ par le rapport des longueurs. Pour un nombre de carreaux, c\'est le rapport des aires qui compte.' }, { a: String(k * k), m: 'C\'est le nombre de carreaux dans un seul des grands triangles de l\'hexagone.' }, { a: String(12 * k * k), m: 'Compte les triangles déjà présents dans un hexagone : on les obtient en traçant ses trois grandes diagonales.' }];
}
return [{ a: String(Number(q.answer) / 2), m: /parallélogramme/.test(t) ? 'C\'est le nombre de losanges. Chaque losange est formé de deux triangles.' : 'C\'est le nombre de rectangles. Chaque rectangle est formé de deux carreaux triangulaires.' }];
}
case 'Placer un point sur un quadrillage en perspective': {
const s = lu(dit, /I\((\d+)/), [p, d] = dit.match(/J\((\d+) ; (\d+)\)/).slice(1).map(Number), [x, y, z] = t.match(/coordonnées \$\((\d+) ; (\d+) ; (\d+)\)/).slice(1).map(Number);
return [{ a: `(${s * x};${s * z})`, m: 'Tu as oublié l\'ordonnée. Elle se reporte dans la direction de $[OJ)$, à la fois vers la droite et vers le haut.' }, ...(x && z ? [{ a: `(${x + p * y};${z + d * y})`, m: 'Tu as compté un seul carreau par unité vers $I$ et vers $K$. Regarde combien de carreaux séparent $O$ de $I$.' }, { a: `(${x};${z})`, m: 'Ce sont deux des coordonnées de $M$, pas un nombre de carreaux. Une unité ne vaut pas un carreau sur ce dessin.' }] : [])];
}
case 'Section d\'un cylindre par un plan parallèle à l\'axe': {
const r = lu(t, /rayon \$(\d+)\$/), h = lu(t, /hauteur \$(\d+)\$/), d = lu(t, /situé à \$(\d+)\$/), m = Math.round(Math.sqrt(r * r - d * d)), k = /aire/.test(t) ? h : 1;
return [{ a: String(m * k), m: 'C\'est ce qu\'on obtient avec la moitié de la corde. Dans la base vue de dessus, où s\'arrête le triangle rectangle ?' }, { a: String(2 * r * k), m: 'Tu as pris le diamètre. Ici, le plan ne passe pas par l\'axe : la corde est plus courte.' }, { a: String((r - d) * k), m: 'Tu as soustrait deux longueurs. Dans un triangle rectangle, on soustrait leurs carrés, puis on prend la racine.' }, ...(2 * (r - d) === m ? [] : [{ a: String(2 * (r - d) * k), m: 'Tu as soustrait deux longueurs. Dans un triangle rectangle, on soustrait leurs carrés, puis on prend la racine.' }])];
}
case 'Section du cube par deux arêtes opposées': case 'Une étagère dans un cube': {
const a = lu(t, /arête \$(\d+)\$/);
return /périmètre/.test(t) ? [{ a: String(4 * a), m: 'Tu as pris quatre arêtes. Deux des côtés de la section traversent une face du cube en diagonale.' }, { a: `${a}+${rac(a, 2)}`, m: 'C\'est la somme de deux côtés voisins, donc la moitié du tour. Un rectangle a quatre côtés.' }]
: [{ a: String(a * a), m: 'C\'est l\'aire d\'une face du cube. Un des côtés de la section est plus long qu\'une arête.' }, { a: rac(a, 2), m: 'C\'est la longueur d\'une diagonale de face. Il reste à calculer l\'aire du rectangle.' }, { a: String(2 * a * a), m: 'Tu as multiplié deux diagonales de faces. Un des côtés de la section est une arête du cube.' }];
}
case 'Reconnaître la transformation d\'un motif':
return Object.entries(MIROIRS).map(([a, m]) => ({ a, m }));
case 'Aire exacte d\'un polygone régulier': {
const n = cotes(t), c = lu(t, /(?:côté|rayon) \$(\d+)\$/);
const seul = 'C\'est l\'aire d\'un seul triangle de sommet $O$. Combien y en a-t-il dans le polygone ?';
return n === 6 ? [{ a: rac(c * c / 4, 3), m: 'C\'est l\'aire d\'un seul triangle équilatéral. Combien y en a-t-il dans l\'hexagone ?' }, { a: String(3 * c * c), m: 'Tu as pris le côté pour hauteur des triangles. La hauteur d\'un triangle équilatéral est plus courte que son côté.' }]
: n === 3 ? [{ a: rac(c * c / 2, 3), m: 'Tu as multiplié la base par la hauteur. Pour l\'aire d\'un triangle, il manque une division.' }, { a: String(c * c / 2), m: 'Tu as pris le côté pour hauteur. La hauteur d\'un triangle équilatéral est plus courte que son côté.' }]
: n === 8 ? [{ a: rac(c * c / 4, 2), m: seul }, { a: String(4 * c * c), m: 'Tu as pris le rayon pour hauteur. La hauteur issue de $B$ se calcule avec le sinus de l\'angle au centre.' }] : [{ a: o.decimal(c * c / 4), m: seul }, { a: String(6 * c * c), m: 'C\'est ce qu\'on obtient sans le sinus, ou sans la division par $2$. Reprends la formule de l\'aire d\'un triangle.' }];
}
case 'Polygones réguliers autour d\'un point': {
const l = o.nombres(D.split('côtés :')[1] || ''), reste = 360 - l.reduce((s, n) => s + 180 - 360 / n, 0);
return [{ a: o.decimal(reste), m: 'C\'est l\'angle qui reste au point $P$, en degrés. Il faut encore en déduire un nombre de côtés.' }, { a: [o.decimal(360 / reste, 1), o.decimal(360 / reste, 2)], m: 'Tu as divisé $360^\\circ$ par l\'angle entre deux côtés. C\'est l\'angle au centre qui partage le tour complet.' }, { a: o.decimal(180 - reste), m: 'C\'est l\'angle au centre du dernier polygone, en degrés. Il reste une division à faire.' }];
}
case 'Section triangulaire du cube': {
const c = lu(t, /P = (\d+)\$ cm/);
return /périmètre/.test(t) ? [{ a: String(3 * c), m: `Tu as pris $${c}$ cm pour côté de la section. Cette longueur est mesurée sur une arête du cube : le côté est une hypoténuse.` }, { a: rac(c, 2), m: 'C\'est la longueur d\'un seul côté de la section. On demande le périmètre.' }]
: [{ a: rac(c * c / 4, 3), m: `Tu as pris $${c}$ cm pour côté de la section. Cette longueur est mesurée sur une arête du cube : le côté est une hypoténuse.` }, { a: rac(c * c, 3), m: 'C\'est la base multipliée par la hauteur. Pour l\'aire d\'un triangle, il manque une division.' }, { a: String(c * c / 2), m: 'C\'est l\'aire d\'un des triangles rectangles situés dans les faces du cube. La section est inclinée.' }];
}
case 'Grand axe d\'une section de cylindre': case 'Un pot à crayons coupé en biais': {
const r = lu(t, /rayon \$(\d+)\$/) || lu(t, /diamètre \$(\d+)\$/) / 2, [z1, z2] = [...t.matchAll(/est à \$(\d+)\$ cm/g)].map((m) => +m[1]), e = z2 - z1, h = Math.hypot(r, e);
return [{ a: [x1(h), o.decimal(h, 2), o.decimal(h, 0)], m: 'Tu as pris le rayon pour côté horizontal. De $P$ à $Q$, on traverse le cylindre d\'un bord à l\'autre.' }, { a: String(4 * r * r + e * e), m: 'C\'est le carré de $PQ$. Il reste à prendre la racine carrée.' }, { a: String(2 * r + e), m: 'Tu as ajouté deux côtés du triangle rectangle. Pour l\'hypoténuse, on ajoute leurs carrés.' }, { a: String(e), m: 'C\'est l\'écart de hauteur entre $P$ et $Q$. Le grand axe est incliné.' }];
}
case 'Raccorder un segment à un cercle': {
const [a, b] = [lu(t, /OT = (\d+)/), lu(t, /(?:OM|MT) = (\d+)\$ cm/)], h = Math.hypot(a, b), OM = /OM = \d/.test(t);
return OM ? [{ a: [x1(h), o.decimal(h, 2), o.decimal(h, 0)], m: 'Tu as ajouté les carrés comme si $[MT]$ était l\'hypoténuse. L\'angle droit est en $T$ : quel côté lui fait face ?' }, { a: String(b - a), m: 'Tu as soustrait les longueurs. Dans un triangle rectangle, on travaille avec leurs carrés.' }, { a: String(b * b - a * a), m: 'C\'est le carré de la longueur cherchée. Il reste à prendre la racine carrée.' }]
: [{ a: String(a + b), m: 'Tu as ajouté les longueurs. Dans un triangle rectangle, on travaille avec leurs carrés.' }, { a: String(a * a + b * b), m: 'C\'est le carré de la longueur cherchée. Il reste à prendre la racine carrée.' }];
}
case 'Distance entre deux points d\'un cube': {
const m = q.answer.match(/^(\d*)(?:√(\d+))?$/), c = m && Number(m[1] || 1) ** 2 * Number(m[2] || 1), a = lu(t, /arête \$(\d+)\$/);
return [...(c ? [{ a: String(c), m: 'C\'est le carré de la distance. Il reste à prendre la racine carrée, puis à la simplifier.' }] : []), { a: String(a), m: 'C\'est la longueur d\'une arête. Écris les coordonnées des deux points, puis leurs trois différences.' }];
}
case 'Longueur d\'une frise d\'arcs': {
const n = lu(t, /formée de \$(\d+)\$/), d = lu(t, /diamètre \$(\d+)\$/);
return [{ a: pi(n * d), m: 'Tu as compté des cercles complets. Chaque arc n\'est qu\'un demi-cercle.' }, { a: pi(n * d / 4), m: 'Tu as pris le rayon à la place du diamètre, ou divisé par $2$ une fois de trop. Écris d\'abord la longueur d\'un seul demi-cercle.' }, { a: String(n * d), m: 'C\'est la longueur en ligne droite, sous les arcs. Le fer suit les demi-cercles.' }];
}
case 'Section hexagonale du cube': case 'Un hexagone caché dans un cube': {
const a = lu(t, /arête \$(\d+)\$/);
return /périmètre/.test(t) ? [{ a: rac(a / 2, 2), m: 'C\'est la longueur d\'un seul côté de l\'hexagone. On demande le tour complet.' }, { a: String(3 * a), m: 'Tu as pris une demi-arête pour côté. Le côté $[IJ]$ traverse une face : c\'est une hypoténuse.' }]
: [{ a: rac(a * a / 8, 3), m: 'C\'est l\'aire d\'un seul triangle équilatéral. Combien y en a-t-il dans l\'hexagone ?' }, { a: rac(3 * a * a / 8, 3), m: 'Tu as pris une demi-arête pour côté. Le côté $[IJ]$ traverse une face : c\'est une hypoténuse.' }];
}
case 'Section du cube en trapèze': {
if (/À quelle distance/.test(t)) { const a = lu(t, /arête \$(\d+)\$/), l = lu(t, /mesurent \$(\d+)\$/), e = Math.round(Math.sqrt(l * l - a * a)); return [{ a: String(e), m: 'C\'est la longueur $EM$. On demande la distance de $F$ à $M$.' }, { a: String(l - a), m: 'Tu as soustrait deux longueurs qui ne sont pas portées par la même droite. Cherche un triangle rectangle.' }, { a: String(a + e), m: 'Le point $M$ est entre $E$ et $F$ : $FM$ est plus court que l\'arête.' }]; }
const a = lu(t, /arête \$(\d+)\$/), c = lu(t, /FN = (\d+)/), l = Math.round(Math.hypot(a, a - c));
return [{ a: `${2 * a}+${rac(a + c, 2)}`, m: 'Tu as pris l\'arête du cube pour $AM$. Le segment $[AM]$ est incliné dans la face avant : il est plus long.' }, { a: `${l}+${rac(a + c, 2)}`, m: 'Un des deux côtés inclinés manque : relis les quatre côtés $[AC]$, $[CN]$, $[NM]$ et $[MA]$.' }, { a: `${2 * l}+${rac(a, 2)}`, m: 'Le petit côté $[MN]$ manque : relis les quatre côtés $[AC]$, $[CN]$, $[NM]$ et $[MA]$.' }];
}
case 'Points d\'une ellipse sur les diagonales': {
const d = lu(t, /mesure \$([\d.]+)\$ cm/);
return [{ a: [x1(d / 2), o.decimal(d / 2, 2)], m: 'C\'est la demi-diagonale entière, de $O$ au sommet. L\'ellipse la coupe avant le sommet.' }, { a: x1(d * Math.SQRT1_2), m: 'Tu as appliqué le rapport à la diagonale entière. Le point $I$ se place à partir du centre $O$.' }, { a: x1(d / 4), m: 'Tu as pris le milieu de la demi-diagonale. Dans le vrai carré, compare le rayon et la demi-diagonale.' }];
}
case 'Inclinaison d\'un plan de coupe': {
const p = lu(t, /petit axe \$(\d+)\$/), g = lu(t, /PQ = (\d+)/), deg = (x) => String(Math.round(x * 180 / Math.PI));
return [{ a: deg(Math.asin(p / g)), m: 'C\'est l\'angle entre le plan de coupe et l\'axe du cylindre. On demande l\'angle avec la base.' }, { a: [deg(Math.atan(p / g)), deg(Math.atan(g / p))], m: 'Tu as utilisé la tangente. Or le grand axe $[PQ]$ est l\'hypoténuse du triangle rectangle.' }];
}
case 'Rosace à six pétales': {
const r = lu(t, /rayon \$(\d+)\$/), c = r * r;
if (/contour/.test(t)) return [{ a: pi(2 * r), m: 'C\'est la longueur d\'un seul cercle, donc de six arcs. Combien d\'arcs les pétales comptent-ils ?' }, { a: pi(12 * r), m: 'Tu as compté six cercles complets. Chaque arc n\'est qu\'un sixième de cercle.' }];
const petales = `${2 * c}π-${rac(3 * c, 3)}`, hors = `${rac(3 * c, 3)}-${c}π`;
return /hors des pétales/.test(t) ? [{ a: petales, m: 'C\'est l\'aire des six pétales. On demande ce qui reste du disque.' }, { a: rac(3 * c / 2, 3), m: 'C\'est ce qui reste quand on ne retire que six demi-pétales. Chaque pétale en compte deux.' }]
: [{ a: hors, m: 'C\'est l\'aire de la partie du disque située hors des pétales. On demande celle des pétales.' }, { a: `${pi(c)}-${rac(3 * c / 2, 3)}`, m: 'Tu as compté six demi-pétales. Chaque pétale en compte deux.' }];
}
case 'Contour à coins arrondis': {
const r = lu(t, /rayon \$(\d+)\$/);
if (/plateau/.test(t)) {
const [a, b] = t.match(/rectangle de \$(\d+)\$ cm sur \$(\d+)\$/).slice(1).map(Number), p = 2 * (a + b);
return [{ a: `${p}+${pi(2 * r)}`, m: 'Tu as gardé les côtés entiers du rectangle. Près de chaque coin, l\'arc remplace un morceau des deux côtés.' }, { a: `${p - 4 * r}+${pi(2 * r)}`, m: 'Tu as raccourci chaque côté une seule fois. Un côté du rectangle touche deux coins arrondis.' }, { a: `${p - 8 * r}+${pi(r / 2)}`, m: 'Tu n\'as compté qu\'un quart de cercle. Combien de coins le plateau a-t-il ?' }];
}
const [a, b] = [lu(t, /SA = (\d+)/), lu(t, /SB = (\d+)/)];
return [{ a: `${a + b}+${pi(r / 2)}`, m: 'Tu as gardé les deux segments entiers. Le tube quitte $[SA]$ en $E$ et rejoint $[SB]$ en $F$.' }, { a: `${a + b - r}+${pi(r / 2)}`, m: 'Tu as retiré le rayon une seule fois. Les deux segments sont raccourcis.' }, { a: `${a + b - 2 * r}+${pi(2 * r)}`, m: 'Tu as compté un cercle complet. L\'arc de $E$ à $F$ correspond à un angle droit.' }];
}
case 'Chutes d\'une découpe dans un disque': {
const n = cotes(t), r = lu(t, /rayon \$(\d+)\$/), c = r * r, P = { 4: String(2 * c), 6: rac(3 * c / 2, 3), 8: rac(2 * c, 2), 12: String(3 * c) }[n];
return [{ a: P, m: 'C\'est l\'aire du polygone découpé. On demande le métal perdu, autour du polygone.' }, { a: pi(c), m: 'C\'est l\'aire du disque entier. Il faut encore retirer la pièce découpée.' }, { a: `${pi(2 * r)}-${P}`, m: 'Tu as utilisé la formule du périmètre du cercle. Pour le disque, il faut son aire.' }];
}
case 'Un vitrail rond':
return tous(['10'], 'C\'est ce qu\'on obtient en partageant $180^\\circ$. Autour du centre, un tour complet mesure $360^\\circ$.');
case 'Une bordure de tissu':
return [{ a: 'Une translation seulement', m: 'Une translation ne retourne jamais un motif. Compare le haut et le bas de deux motifs voisins.' }, { a: /quart de tour/, m: 'Après un quart de tour, les côtés horizontaux du motif deviendraient verticaux. Est-ce le cas du motif voisin ?' }, { a: /axe vertical/, m: 'Un miroir vertical échange la gauche et la droite. De quel côté est la partie étroite du motif voisin ?' }];
case 'Un point sur une boîte':
return tous(['(8;0;8)', '(8;4;8)'], 'C\'est une extrémité de l\'arête $[FG]$. L\'autocollant est entre $F$ et $G$.');
case 'La plus longue tige':
return [{ a: '20', m: 'Tu as ajouté les trois dimensions. Une tige droite traverse la boîte en diagonale.' }, { a: ['8,9', '11,3'], m: 'C\'est la diagonale d\'une face. Une tige peut aussi aller d\'un sommet au sommet opposé de la boîte.' }, { a: '144', m: 'C\'est le carré de la longueur. Il reste à prendre la racine carrée.' }];
case 'Une coupe impossible':
return [{ a: 'Un rectangle', m: 'On l\'obtient avec un plan parallèle à l\'axe du cylindre.' }, { a: 'Un cercle', m: 'On l\'obtient avec un plan perpendiculaire à l\'axe du cylindre.' }, { a: 'Une ellipse', m: 'On l\'obtient avec un plan incliné qui ne rencontre pas les bases.' }];
case 'Un logo en forme de goutte':
return [{ a: '35,8', m: 'Tu as pris le petit arc, du côté de $M$. Le contour de la goutte suit l\'arc le plus long.' }, { a: '55,4', m: 'Tu as compté le cercle entier. Le contour ne suit qu\'un arc de $T$ à $U$.' }, { a: '31,7', m: 'Un des deux segments manque : le contour contient $[MT]$ et $[MU]$.' }];
case 'D\'un carré à un octogone':
return tous(['26,7'], 'Tu as partagé le côté du carré en trois parts égales. Le côté coupé est une hypoténuse : il serait alors plus long que le côté resté sur le bord.');
case 'Une vitre en trapèze':
return [{ a: ['75,9', '24√10'], m: 'Tu as pris $AM$ pour hauteur. Ce côté est incliné : la hauteur est perpendiculaire aux deux bases.' }, { a: '144', m: 'Tu as multiplié la somme des bases par la hauteur. Il manque une division dans la formule de l\'aire du trapèze.' }];
default: return [];
}
},
familles_1T8() {
return {
1: [
() => {
const cle = pick(['car', 'rec', 'equ', 'cer', 'ell']), s = SECTIONS[cle]();
return qcm({
title: 'Forme réelle d\'une section', skill: 'Reconnaître une section plane sur une perspective',
statement: `${s.plan}${s.f}Quelle est la forme de la section, **en vraie grandeur** ?`, bon: F[cle], faux: s.faux,
hint1: 'Oublie l\'aspect du dessin. Quelle est la direction du plan de coupe par rapport au solide ?', hint2: /^Un cube/.test(s.plan) ? 'Compare les longueurs des côtés dans l\'espace, puis cherche s\'il y a des angles droits.' : 'Compare le plan de coupe à l\'axe : perpendiculaire, parallèle ou incliné ?',
solution: s.p
});
},
() => {
const n = pick([5, 6, 8, 9, 10, 12]), a = 360 / n, k = rnd(2, Math.ceil(n / 2) - 1), i = rnd(0, n - 1), s = pick([-1, 1]), nom = (j) => LETTRES[((j % n) + n) % n], P = suite(n).map((j) => pol(0, 0, 92, j * a));
const ou = s > 0 ? 'dans le sens des aiguilles d\'une montre' : 'dans le sens inverse des aiguilles d\'une montre';
return exo({
title: 'Image d\'un sommet par une rotation', skill: 'Utiliser une rotation qui conserve un polygone régulier',
statement: `Un vitrail a la forme d'un polygone régulier à $${n}$ côtés, de centre $O$.${fig(`Polygone régulier à ${n} côtés, de centre O. En partant du haut et en tournant dans le sens des aiguilles d'une montre, ses sommets sont ${suite(n).map(nom).join(', ')}.`, cercle(0, 0, 92, { c: C.gris, w: 0.8, d: '3 4' }) + polygone(P, { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.4 }) + P.map((p) => L(0, 0, ...p, { c: C.gris, w: 1 })).join('') + P.map((p, j) => point(p) + T(pol(0, 0, 109, j * a)[0], pol(0, 0, 109, j * a)[1] + 5, nom(j), gras)).join('') + point([0, 0]) + T(4, 20, 'O', gras))}On tourne de $${k * a}^\\circ$ autour de $O$, ${ou}. Quelle est l'image du point $${nom(i)}$ ?\n\n*Écrire une seule lettre.*`,
answer: nom(i + s * k),
hint1: 'De quel angle tourne-t-on pour passer d\'un sommet au sommet voisin ?', hint2: `L'angle au centre mesure $360^\\circ \\div ${n} = ${a}^\\circ$. Combien de fois est-il contenu dans $${k * a}^\\circ$ ?`,
solution: `L'angle entre deux sommets voisins, vu de $O$, mesure $360^\\circ \\div ${n} = ${a}^\\circ$.\n\n$${k * a} \\div ${a} = ${k}$ : on avance de $${k}$ sommets à partir de $${nom(i)}$, ${ou}.\n\nL'image de $${nom(i)}$ est $${nom(i + s * k)}$.`,
fautes: [{ a: nom(i - s * k), m: 'Vérifie le sens de rotation : les aiguilles d\'une montre passent de $12$ à $1$, puis à $2$.' }, { a: nom(i + s * (k - 1)), m: 'Compte les passages d\'un sommet au suivant, pas les sommets : le point de départ ne compte pas.' }, { a: nom(i + s), m: 'Tu as avancé d\'un seul sommet. De combien de degrés as-tu tourné ?' }].filter((f, j, l) => f.a !== nom(i + s * k) && l.findIndex((g) => g.a === f.a) === j)
});
},
() => {
const [x, y] = cherche(() => [rnd(1, 6), rnd(1, 5)], ([a, b]) => a !== b), u = 35, v = [17, -16], P = (a, b) => [a * u + b * v[0], b * v[1]], M = pick(['un vase', 'un projecteur', 'un fauteuil', 'un paravent', 'une lampe']);
return exo({
title: 'Repérer un point sur un sol en perspective', skill: 'Lire des coordonnées sur un quadrillage en perspective',
statement: `Le sol d'une scène de théâtre est couvert de dalles carrées. Il est dessiné en perspective cavalière. Le point $M$ marque la place d'${M}.${fig(`Quadrillage en perspective cavalière, de 6 dalles sur 5, d'origine O. L'axe des x suit le bord avant, l'axe des y suit une fuyante. En partant de O, on rejoint M en suivant ${x} ${x > 1 ? 'dalles' : 'dalle'} le long du bord avant, puis ${y} ${y > 1 ? 'dalles' : 'dalle'} le long d'une fuyante.`,
                suite(7).map((a) => L(...P(a, 0), ...P(a, 5), { c: C.gris, w: 1.2 })).join('') + suite(6).map((b) => L(...P(0, b), ...P(6, b), { c: C.gris, w: 1.2 })).join('') + fleche(P(0, 0), P(6.7, 0), { w: 2.4 }) + fleche(P(0, 0), P(0, 5.9), { w: 2.4 })
                + suite(6).map((a) => T(P(a + 1, 0)[0], 18, a + 1, { t: 14 })).join('') + suite(5).map((b) => T(P(0, b + 1)[0] - 13, P(0, b + 1)[1] + 4, b + 1, { t: 14 })).join('') + T(-9, 17, 'O', gras) + T(P(6.7, 0)[0] + 10, 5, 'x', gras) + T(P(0, 5.9)[0] + 12, P(0, 5.9)[1] + 2, 'y', gras) + point(P(x, y), C.rouge) + T(P(x, y)[0] + 11, P(x, y)[1] - 6, 'M', { ...gras, c: C.rouge }))}Quelles sont les coordonnées de $M$ dans le repère d'origine $O$ ?\n\n*Répondre par un couple, par exemple (7;8).*`,
answer: `(${x};${y})`,
hint1: 'Une ligne du quadrillage passe par $M$ et rejoint le bord avant. Est-elle verticale sur le dessin ?', hint2: 'Pour l\'abscisse, descends le long de la fuyante qui passe par $M$. Pour l\'ordonnée, suis la ligne parallèle au bord avant.',
solution: `Sur ce dessin, les droites parallèles à l'axe des $y$ sont les fuyantes. La fuyante qui passe par $M$ rejoint le bord avant à la graduation $${x}$ : c'est l'abscisse.\n\nLa ligne parallèle au bord avant qui passe par $M$ rejoint l'axe des $y$ à la graduation $${y}$ : c'est l'ordonnée.\n\nLe point est $M(${x} ; ${y})$.`,
fautes: [...(y % 2 === 0 ? [{ a: `(${x + y / 2};${y})`, m: 'Tu es descendu tout droit vers le bord avant. Sur ce dessin, il faut suivre une ligne du quadrillage.' }] : []), { a: `(${x + 1};${y + 1})`, m: 'Tu as compté les lignes, à partir de $1$. Le coin $O$ a pour coordonnées $(0 ; 0)$.' }]
});
}
],
2: [
() => {
const M0 = pick(MOTIFS), dx = rnd(0, 1), dy = rnd(0, 1), M = M0.map(([x, y]) => [x + dx, y + dy]), ordreD = melange([0, 1, 2, 3]);
const IM = [([x, y]) => [x, y], ([x, y]) => [y, x], ([x, y]) => [4 - x, y], ([x, y]) => [x, 4 - y]];
const MS = ['', 'Sur ce dessin, ce qui était parallèle à $[AB]$ est devenu parallèle à $[AD]$. Compare un même bord du motif sur les deux figures.', 'Repère le plus long bord du motif parallèle à $[AD]$. Sur la vue de dessus, est-il à gauche ou à droite du motif ? Regarde ensuite ce dessin.', 'Repère le plus long bord du motif parallèle à $[AB]$. Sur la vue de dessus, est-il en bas ou en haut du motif ? Regarde ensuite ce dessin.'];
const sol = (ox, oy, U, W, pts, s) => {
const P = ([a, b]) => [ox + a * U[0] + b * W[0], oy + a * U[1] + b * W[1]];
return suite(5).map((k) => L(...P([k, 0]), ...P([k, 4]), { c: C.gris, w: 0.9 }) + L(...P([0, k]), ...P([4, k]), { c: C.gris, w: 0.9 })).join('') + polygone(pts.map(P), { fond: C.bleu, f: 0.45, c: C.bleu, w: 2 }) + polygone([[0, 0], [4, 0], [4, 4], [0, 4]].map(P), { w: 1.8 })
+ [[[0, 0], 'A', -9, 12], [[4, 0], 'B', 8, 14], [[4, 4], 'C', 9, 0], [[0, 4], 'D', -9, 0]].map(([k, n, a, b]) => T(P(k)[0] + a, P(k)[1] + b, n, { t: 13, g: 700 })).join('') + (s ? T(P([2, 0])[0], oy + 21, s, { g: 700, c: C.rouge }) : '');
};
const dits = (l) => l.map(([x, y]) => `(${x} ; ${y})`).join(', ');
const vue = fig(`Vue de dessus. Carré ABCD de 4 dalles sur 4, avec A en bas à gauche, B en bas à droite, D au-dessus de A. Le motif a pour sommets, comptés en dalles à partir de A : ${dits(M)}.`, sol(0, 0, [24, 0], [0, -24], M, ''));
const dessins = fig(`Quatre dessins en perspective du carré ABCD. ${ordreD.map((k, i) => `Dessin ${i + 1}, sommets du motif : ${dits(M.map(IM[k]))}.`).join(' ')}`, ordreD.map((k, i) => sol((i % 2) * 164, Math.floor(i / 2) * 96, [20.5, 0], [14, -13], M.map(IM[k]), `dessin ${i + 1}`)).join(''));
const j = ordreD.indexOf(0) + 1;
return qcm({
title: 'Un motif vu en perspective', skill: 'Représenter une figure sur un quadrillage en perspective',
statement: `Voici un motif peint sur un sol carré, **vu de dessus**.${vue}On dessine ce sol en perspective cavalière, avec $[AB]$ devant.${dessins}Quel dessin représente ce motif ?`,
bon: `Le dessin ${j}`, faux: ordreD.map((k, i) => [k, i]).filter(([k]) => k).map(([k, i]) => [`Le dessin ${i + 1}`, MS[k]]),
hint1: 'Choisis un coin du motif et repère-le : combien de dalles depuis $[AD]$, combien depuis $[AB]$ ?', hint2: 'Fais la même chose pour un deuxième coin, puis élimine les dessins où l\'un des deux est mal placé.',
solution: `On compte les dalles à partir de $A$ : d'abord le long de $[AB]$, puis le long de $[AD]$. Sur la vue de dessus, les sommets du motif sont ${M.map(([x, y]) => `$(${x} ; ${y})$`).join(', ')}.\n\nLe dessin $${j}$ est le seul où tous les sommets ont ces coordonnées.`
});
},
() => {
const cas = pick(['v', 'v', 'h', 'p']), M0 = pick(MOTIFS), ech = Math.random() < 0.5, w = Math.max(...M0.map((q) => q[0])), h = Math.max(...M0.map((q) => q[1])), u = 20;
const e = rnd(1, 2), d = rnd(cas === 'h' ? 2 : 3, cas === 'h' ? 4 : 6);
const M = M0.map(([x, y]) => [x + 1, y + 1]), A = cas === 'h' ? ['h', h + 1 + e] : ['v', w + 1 + e], B = cas === 'v' ? ['v', A[1] + d] : ['h', cas === 'h' ? A[1] + d : h + 1 + rnd(1, 2)];
const nx = Math.max(cas === 'v' ? B[1] + 2 : A[0] === 'v' ? A[1] + 4 : w + 4, 8), ny = Math.max(cas === 'v' ? h + 2 : B[1] + 2, 5), [un, deux] = ech ? [B, A] : [A, B];
const trait = ([k, z], s) => (k === 'v' ? L(z * u, 8, z * u, -ny * u - 6, { c: C.rouge, d: '6 4', w: 2.4 }) + T(z * u, -ny * u - 12, s, { c: C.rouge, g: 700 }) : L(-6, -z * u, nx * u + 6, -z * u, { c: C.rouge, d: '6 4', w: 2.4 }) + T(nx * u + 18, -z * u + 5, s, { c: C.rouge, g: 700 }));
const place = ([k, z]) => `${k === 'v' ? 'vertical, à la graduation' : 'horizontal, à la hauteur'} ${z}`;
const sens = cas === 'v' ? (ech ? 'la gauche' : 'la droite') : ech ? 'le bas' : 'le haut', contre = { 'la gauche': 'la droite', 'la droite': 'la gauche', 'le bas': 'le haut', 'le haut': 'le bas' }[sens];
const tr = (l, s) => `Une translation de $${l}$ carreaux vers ${s}`, axe = (k) => `Une symétrie d'axe ${k === 'v' ? 'vertical' : 'horizontal'}`;
const seul = 'Un seul miroir retourne le motif. Après un deuxième miroir, que devient ce retournement ?';
const f = fig(`Quadrillage. Motif 1, de sommets ${M.map(([x, y]) => `(${x} ; ${y})`).join(', ')}. L'axe d₁ est ${place(un)}. L'axe d₂ est ${place(deux)}.`, carreaux(nx, ny, u) + polygone(M.map(([x, y]) => [x * u, -y * u]), { fond: C.bleu, f: 0.4, c: C.bleu }) + T((M[0][0] + 0.5) * u, -(M[0][1] + 0.5) * u + 5, '1', gras) + trait(un, 'd₁') + trait(deux, 'd₂'));
return qcm({
title: 'Deux symétries à la suite', skill: 'Reconnaître l\'effet de deux transformations successives',
statement: `Le motif $2$ est l'image du motif $1$ par la symétrie d'axe $d_1$. Le motif $3$ est l'image du motif $2$ par la symétrie d'axe $d_2$.${f}Quelle transformation fait passer **directement** du motif $1$ au motif $3$ ?`,
bon: cas === 'p' ? 'Une symétrie centrale' : tr(2 * d, sens),
faux: cas === 'p' ? [[axe('v'), seul], [axe('h'), seul], [`Une translation de $${rnd(3, 8)}$ carreaux vers ${pick(['la droite', 'le haut'])}`, 'Une translation ne retourne pas le motif. Ici, qu\'est-ce que chaque miroir échange ?']]
: [[tr(d, sens), 'C\'est la distance entre les deux axes. Suis un seul coin du motif : de combien avance-t-il en tout ?'], pick([[tr(2 * d, contre), 'Suis un coin du motif : place d\'abord son image par $d_1$, puis l\'image de celle-ci par $d_2$. De quel côté est-il arrivé ?'], ['Une symétrie centrale', 'Un demi-tour échange deux couples : gauche et droite, haut et bas. Ici, les deux miroirs ont la même direction.']]), [axe(cas), seul]],
hint1: 'Dessine le motif $2$, puis le motif $3$, en comptant les carreaux de part et d\'autre de chaque axe.', hint2: 'Le premier miroir retourne le motif. Le second le retourne-t-il dans le même sens, ou dans l\'autre direction ?',
solution: cas === 'p' ? 'Les deux axes sont perpendiculaires. Un miroir échange la gauche et la droite, l\'autre échange le haut et le bas : en tout, les deux couples sont échangés.\n\nLe motif a fait un demi-tour : c\'est une symétrie centrale, dont le centre est le point commun aux deux axes.'
: `Les deux axes sont parallèles. Le second miroir annule le retournement du premier : le motif $3$ est dans la même position que le motif $1$. C'est donc une translation.\n\nSa longueur est le double de la distance entre les axes : $2 \\times ${d} = ${2 * d}$ carreaux. Elle va de $d_1$ vers $d_2$, donc vers ${sens}.`
});
},
() => {
const [nom, a, b, l1, l2] = pick([['une bibliothèque', 24, 36, 80, 120], ['un buffet', 40, 56, 100, 180], ['un bureau', 56, 80, 100, 160], ['une commode', 40, 52, 80, 120], ['un canapé', 80, 100, 160, 220]]);
const [e, k, P, W] = cherche(() => [pick([10, 20]), pick([0.4, 0.5, 0.6, 0.7]), 2 * rnd(a / 2, b / 2), 10 * rnd(l1 / 10, l2 / 10)], ([x, y, p, w]) => p !== 48 && Math.abs(p * y / x * 100 % 1) < 1e-9 && w / x < 20 && Math.abs(p * y * y - w) > 1 && p / x !== w / x);
const f = Math.round(P * k / e * 100) / 100, w = W / e, dec = (x) => rep(Math.round(x * 1000) / 1000);
return exo({
title: 'Retrouver une profondeur réelle', skill: 'Combiner une échelle et un coefficient de réduction',
statement: `Une designer dessine ${nom} en perspective cavalière, à l'échelle $1/${e}$. La façade est parallèle à la feuille. Les fuyantes sont dessinées avec un coefficient de réduction de $${nb(k)}$.\n\nSur le dessin, la largeur de la façade mesure $${nb(w)}$ cm et la profondeur mesure $${nb(f)}$ cm.\n\nQuelle est la profondeur réelle du meuble, en centimètres ?`,
answer: rep(P),
hint1: 'La profondeur a été réduite deux fois : par l\'échelle, puis par le coefficient des fuyantes.', hint2: `Commence par retirer l'effet du coefficient : quelle longueur, multipliée par $${nb(k)}$, donne $${nb(f)}$ cm ?`,
solution: `Sans la réduction des fuyantes, la profondeur dessinée mesurerait $${nb(f)} \\div ${nb(k)} = ${nb(P / e)}$ cm.\n\nÀ l'échelle $1/${e}$, les longueurs réelles sont $${e}$ fois plus grandes : $${nb(P / e)} \\times ${e} = ${nb(P)}$.\n\nLa profondeur réelle est $${nb(P)}$ cm.`,
fautes: [{ a: dec(f * e), m: 'Tu as utilisé l\'échelle seule. La profondeur est portée par une fuyante : elle a subi une réduction de plus.' }, { a: dec(f / k), m: 'Tu as retiré l\'effet du coefficient. Il reste à passer du dessin au meuble réel avec l\'échelle.' }, { a: dec(f * k * e), m: 'Tu as multiplié par le coefficient une deuxième fois. Pour revenir en arrière, quelle est l\'opération inverse ?' }, { a: dec(W), m: 'C\'est la largeur réelle de la façade. On demande la profondeur.' }]
});
}
],
3: [
() => {
const o = pick([
() => ({
sujet: `On a tracé une ellipse de centre $O$. On veut construire un **parallélogramme** dont elle touche les quatre côtés. Voici la figure terminée.${inscrite('Ellipse de centre O dans un parallélogramme. Elle touche les côtés en R, V, S et U. Les diamètres [RS] et [UV] sont tracés en pointillés.', [84, -20], [28, 46], (P) => L(...P(0, -1), ...P(0, 1), { ...tirets }) + L(...P(-1, 0), ...P(1, 0), { ...tirets }) + nomme(P, [[0, 0, 'O', -7, 20], [0, -1, 'R', -5, -9], [0, 1, 'S', 5, 19], [-1, 0, 'U', -13, 8], [1, 0, 'V', 14, 4]]))}`,
etapes: ['On trace un premier diamètre $[RS]$ de l\'ellipse.', 'Aux extrémités $R$ et $S$ de ce diamètre, on trace les tangentes à l\'ellipse.', 'Ces deux tangentes sont parallèles. On trace le diamètre $[UV]$ qui a la même direction qu\'elles.', 'En $U$ et en $V$, on trace les deux dernières tangentes.', 'On repasse le contour formé par les quatre tangentes.'], retenir: 'Un diamètre donne deux tangentes parallèles, et leur direction donne le second diamètre.'
}),
() => ({
sujet: `On veut dessiner l'image d'un cercle en perspective cavalière. Voici la figure terminée.${inscrite('Parallélogramme ABCD de centre O avec ses diagonales. Une ellipse touche les quatre côtés en leurs milieux I, J, K et L.', [78, 0], [44, -44], (P) => L(...P(-1, -1), ...P(1, 1), { c: C.gris, w: 1.3 }) + L(...P(1, -1), ...P(-1, 1), { c: C.gris, w: 1.3 }) + [[-1, -1, 'A', -10, 12], [1, -1, 'B', 6, 17], [1, 1, 'C', 11, 0], [-1, 1, 'D', -8, -7]].map(([a, b, n, x, y]) => T(P(a, b)[0] + x, P(a, b)[1] + y, n, gras)).join('') + nomme(P, [[0, 0, 'O', -4, 20], [0, -1, 'I', 0, 18], [1, 0, 'J', 12, 6], [0, 1, 'K', 0, -9], [-1, 0, 'L', -12, 2]]))}`,
etapes: ['On dessine le parallélogramme $ABCD$, image du carré circonscrit au cercle.', 'On trace les diagonales de ce parallélogramme : leur point commun est $O$.', 'Par $O$, on trace les parallèles aux côtés : elles coupent les côtés en $I$, $J$, $K$ et $L$.', 'On trace l\'ellipse, tangente aux côtés en ces quatre points.'], retenir: 'On dessine d\'abord le cadre, puis ses points de contact, et la courbe en dernier.'
}),
() => ({
sujet: `$M$ est un point de l'arête $[EF]$ du cube $ABCDEFGH$. On veut construire la section du cube par le plan $(ACM)$. Voici la figure terminée.${cube('Cube ABCDEFGH. M est sur [EF], N est sur [FG]. La section est le quadrilatère ACNM.', [S.A, S.C, [1, 0.4, 1], [0.6, 0, 1]], [['M', [0.6, 0, 1]], ['N', [1, 0.4, 1]]])}`,
etapes: ['Les points $A$ et $C$ sont dans la face du dessous : on trace $[AC]$.', 'La face du dessus est parallèle à celle du dessous : on y trace, par $M$, la parallèle à ce segment.', 'Cette parallèle coupe l\'arête $[FG]$ : on appelle $N$ le point obtenu.', 'Les points $N$ et $C$ sont dans la face de droite : on les relie.', 'Il ne manque plus qu\'un côté pour fermer la section : dans la face avant, on trace $[AM]$.'], retenir: 'On trace dans une face, on reporte la direction dans la face parallèle, puis on ferme.'
}),
() => {
const N = [48, -64], I = [66.7, 0];
return {
sujet: `Un cercle a pour centre $O$. Le point $M$ est à l'extérieur. On veut tracer une droite passant par $M$ et tangente au cercle. Voici la figure terminée.${fig('Cercle de centre O. M est à l\'extérieur. I est le milieu de [OM]. Le cercle de centre I qui passe par O et M est tracé en pointillés. Il coupe le premier cercle en T. La droite (MT) est tracée.', cercle(0, 0, 80, { c: C.bleu, w: 2.4 }) + cercle(...I, 66.7, { ...tirets }) + L(0, 0, 133.3, 0) + L(0, 0, ...N) + L(133.3, 0, 20, -85, { c: C.rouge, w: 2.6 }) + droit(N, [0, 0], [133.3, 0], { c: C.encre }) + [[[0, 0], 'O', -10, 16], [I, 'I', 0, 19], [[133.3, 0], 'M', 13, 16], [N, 'T', 6, -11]].map(([p, n, x, y]) => point(p) + T(p[0] + x, p[1] + y, n, gras)).join(''))}`,
etapes: ['On trace le segment $[OM]$ et on place son milieu $I$.', 'On trace le cercle de centre $I$ qui passe par $O$.', 'Ce deuxième cercle coupe le premier en deux points : $T$ est l\'un d\'eux.', '$[OM]$ est un diamètre du deuxième cercle et $T$ est sur ce cercle : le triangle $OTM$ est donc rectangle en $T$.', 'La droite $(MT)$ est ainsi perpendiculaire au rayon $[OT]$ : c\'est une tangente.'], retenir: 'Une tangente est perpendiculaire au rayon : on fabrique l\'angle droit avec un cercle de diamètre $[OM]$.'
};
},
() => {
const P = suite(8).map((j) => pol(0, 0, 88, 45 * j));
return {
sujet: `On veut construire un octogone régulier dans un cercle de centre $O$, à la règle et au compas. Voici la figure terminée.${fig('Octogone régulier ABCDEFGH inscrit dans un cercle de centre O. Les diamètres [AE], [BF], [CG] et [DH] sont tracés.', cercle(0, 0, 88, { c: C.gris, w: 1.2 }) + suite(4).map((j) => L(...P[j], ...P[j + 4], { ...tirets })).join('') + polygone(P, { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.4 }) + P.map((p, j) => point(p) + T(pol(0, 0, 105, 45 * j)[0], pol(0, 0, 105, 45 * j)[1] + 5, LETTRES[j], gras)).join('') + point([0, 0]) + T(10, 28, 'O', gras))}`,
etapes: ['On trace un premier diamètre $[AE]$ du cercle.', 'On trace le diamètre $[CG]$ perpendiculaire à celui-ci.', 'On trace les bissectrices des angles droits formés par ces deux diamètres.', 'Ces bissectrices coupent le cercle en quatre nouveaux points : $B$, $D$, $F$ et $H$.', 'On relie dans l\'ordre les huit points obtenus.'], retenir: 'Un angle au centre de $45^\\circ$ est la moitié d\'un angle droit : on le construit avec une bissectrice.'
};
}
])();
return ordre({ titre: 'Une construction à remettre dans l\'ordre', competence: 'Organiser une construction géométrique', indice: 'Pour chaque étape, demande-toi quels points ou quels traits elle utilise. Ont-ils déjà été tracés ?', ...o });
},
() => {
const S0 = Math.random() < 0.5, [R1, R2] = cherche(() => [rnd(8, 30), rnd(3, 22)], ([a, b]) => b > 0.3 * a && b < 0.75 * a && a !== 2 * b && !(a === 9 && b === 4) && new Set([a, b, a + b, a - b, 2 * a - b, a + 2 * b, Math.abs(a - 2 * b)]).size === 7), D = S0 ? R1 + R2 : R1 - R2;
const quoi = pick(['d', 'd', 'g', 'p']), u = S0 ? 160 / (R1 + R2) : 78 / R1, O = [0, 0], N = [R1 * u, 0], P = [(S0 ? R1 + R2 : R1 - R2) * u, 0];
const dessin = cercle(...O, R1 * u, { c: C.gris, w: 0.8, d: '3 4' }) + cercle(...P, R2 * u, { c: C.gris, w: 0.8, d: '3 4' }) + L(...O, ...(S0 ? P : N), { d: '5 4', w: 1.6, c: C.rouge }) + arc(...O, R1 * u, -90, 90, { c: C.bleu, w: 3.6 }) + arc(...P, R2 * u, S0 ? 270 : 90, S0 ? 90 : 270, { c: C.orange, w: 3.6 })
+ point(O) + point(N) + point(P) + T(S0 ? -6 : -4, S0 ? 20 : -10, 'O', gras) + T(P[0] + 4, S0 ? 20 : -10, 'P', gras) + T(N[0] + (S0 ? 10 : 14), S0 ? -8 : 5, 'T', gras);
const forme = S0 ? 'Le tracé tourne dans un sens, puis dans l\'autre, comme la lettre S.' : 'Le tracé tourne toujours dans le même sens, comme une crosse.';
const donnee = { d: `Le grand arc a pour rayon $${R1}$ mm et le petit $${R2}$ mm. À quelle distance l'un de l'autre faut-il placer les centres $O$ et $P$, en millimètres ?`, g: `Le petit arc a pour rayon $${R2}$ mm et les centres sont distants de $${D}$ mm. Quel est le rayon du grand arc, en millimètres ?`, p: `Le grand arc a pour rayon $${R1}$ mm et les centres sont distants de $${D}$ mm. Quel est le rayon du petit arc, en millimètres ?` }[quoi];
const [x, y, r, op, non] = quoi === 'd' ? (S0 ? [R1, R2, D, '+', R1 - R2] : [R1, R2, D, '-', R1 + R2]) : quoi === 'g' ? (S0 ? [D, R2, R1, '-', D + R2] : [D, R2, R1, '+', Math.abs(D - R2)]) : S0 ? [D, R1, R2, '-', D + R1] : [R1, D, R2, '-', R1 + D];
return exo({
title: 'Raccorder deux arcs de cercle', skill: 'Utiliser l\'alignement des centres et du point de contact',
statement: `Une graphiste dessine une lettre avec deux arcs de cercle, raccordés sans angle au point $T$. ${forme}${fig(`Deux arcs raccordés en T. Le grand arc a pour centre O, le petit a pour centre P. ${S0 ? 'T est entre O et P.' : 'P est entre O et T.'} Les points O, P et T sont sur un même segment en pointillés.`, dessin)}${donnee}`,
answer: String(r),
hint1: 'Les deux arcs ont la même tangente en $T$ : les points $O$, $P$ et $T$ sont alignés. Dans quel ordre sont-ils sur la figure ?', hint2: '$OT$ et $PT$ sont les deux rayons. Écris une égalité entre $OP$, $OT$ et $PT$ en regardant la figure.',
solution: `Les deux arcs ont la même tangente en $T$. Les rayons $[OT]$ et $[PT]$ lui sont perpendiculaires, donc $O$, $P$ et $T$ sont alignés.\n\nSur la figure, ${S0 ? '$T$ est entre $O$ et $P$ : $OP = OT + PT$.' : '$P$ est entre $O$ et $T$ : $OP = OT - PT$.'}${quoi === 'd' ? '' : ` Donc $${quoi === 'g' ? 'OT' : 'PT'} = ${quoi === 'g' ? (S0 ? 'OP - PT' : 'OP + PT') : S0 ? 'OP - OT' : 'OT - OP'}$.`}\n\n$${x} ${op} ${y} = ${r}$ : ${quoi === 'd' ? 'les centres sont distants de' : `le ${quoi === 'g' ? 'grand' : 'petit'} arc a pour rayon`} $${r}$ mm.`,
fautes: [{ a: String(non), m: `Regarde l'ordre des trois points alignés : ${S0 ? '$T$ est entre les deux centres' : 'les deux centres sont du même côté de $T$'}. Quelle longueur est la plus grande des trois ?` }, { a: rep((x + y) / 2), m: 'Tu as calculé une moyenne. Écris plutôt une égalité entre $OP$, $OT$ et $PT$, en regardant la figure.' }].filter((f) => f.a !== String(r))
});
},
() => {
const V = 'ABCDEFGH', d2 = (s) => S[s[0]].reduce((t, v, i) => t + (v - S[s[1]][i]) ** 2, 0), NATURE = { 1: 'une arête', 2: 'une diagonale de face', 3: 'une grande diagonale du cube' };
const seg = pick(['AC', 'AF', 'BG', 'EG', 'CF', 'BE', 'AH', 'BD']), vraiL = Math.random() < 0.5, autre = pick((vraiL ? ['AC', 'AF', 'BG', 'EG', 'CF', 'BE', 'CH'] : ['AG', 'BH', 'CE', 'DF']).filter((s) => s !== seg));
const longueurs = { t: `Dans l'espace, $${seg} = ${autre}$.`, v: vraiL, p: `$[${seg}]$ est une diagonale de face. $[${autre}]$ est ${NATURE[d2(autre)]}. ${vraiL ? 'Toutes les faces sont des carrés identiques.' : 'Elle est plus longue.'}` };
const [tri, s, vraiA, pa] = pick([['ABG', 'B', true, '$[AB]$ est perpendiculaire à la face $BCGF$, donc à $[BG]$.'], ['EHC', 'H', true, '$[EH]$ est perpendiculaire à la face $CDHG$, donc à $[HC]$.'], ['DAF', 'A', true, '$[DA]$ est perpendiculaire à la face $ABFE$, donc à $[AF]$.'], ['EBG', 'B', false, 'Ses trois côtés sont des diagonales de faces : il est équilatéral.'], ['ACF', 'C', false, 'Ses trois côtés sont des diagonales de faces : il est équilatéral.'], ['BDE', 'D', false, 'Ses trois côtés sont des diagonales de faces : il est équilatéral.']]);
const angles = { t: `Le triangle $${tri}$ est rectangle en $${s}$.`, v: vraiA, p: pa };
const [r1, r2, vraiS, ps] = pick([['AG', 'BH', true, 'Ce sont les diagonales du rectangle $ABGH$ : elles se coupent au centre du cube.'], ['AC', 'BD', true, 'Ce sont les diagonales de la face $ABCD$.'], ['CE', 'DF', true, 'Ce sont les diagonales du rectangle $CDEF$ : elles se coupent au centre du cube.'], ['BF', 'CD', false, 'Elles se croisent seulement sur le dessin : $(BF)$ est dans la face avant, $(CD)$ dans la face arrière, et ces deux faces sont parallèles.'], ['EF', 'DH', false, 'Elles se croisent seulement sur le dessin : $(EF)$ est dans la face avant, $(DH)$ dans la face arrière, et ces deux faces sont parallèles.'], ['AF', 'DG', false, 'Elles sont parallèles : $ADGF$ est un rectangle.']]);
const secantes = { t: `Dans l'espace, les droites $(${r1})$ et $(${r2})$ se coupent.`, v: vraiS, p: ps };
const e = pick(['AD', 'BC', 'FG', 'EH']), a = pick(['AB', 'BF', 'EF', 'CG', 'DC']), k = 0.6, vraiD = Math.random() < 0.5;
const dessin = pick([{ t: `Sur le dessin, le segment $[${e}]$ est ${vraiD ? 'plus court que' : 'aussi long que'} le segment $[${a}]$.`, v: vraiD, p: `$[${e}]$ est une fuyante : sa longueur est multipliée par $${nb(k)}$. $[${a}]$ est parallèle à la feuille : sa longueur n'est pas réduite.` }, { t: `Sur le dessin, le centre de la face $EFGH$ est ${vraiD ? 'le milieu du segment $[EG]$' : 'plus près de $E$ que de $G$'}.`, v: vraiD, p: 'La perspective cavalière conserve les milieux.' }]);
const L4 = [longueurs, angles, secantes, dessin], justes = L4.filter((x) => x.v).length;
if (justes === 0 || justes === 4) { angles.v = justes === 0; [angles.t, angles.p] = justes === 0 ? ['Le triangle $ABG$ est rectangle en $B$.', '$[AB]$ est perpendiculaire à la face $BCGF$, donc à $[BG]$.'] : ['Le triangle $EBG$ est rectangle en $B$.', 'Ses trois côtés sont des diagonales de faces : il est équilatéral.']; }
return multi({
titre: 'Ce que montre le dessin d\'un cube', competence: 'Distinguer les propriétés conservées et non conservées',
sujet: `Ce cube est dessiné en perspective cavalière. La face $ABFE$ est parallèle à la feuille et le coefficient de réduction des fuyantes est $${nb(k)}$.${cube(`Cube ${V} en perspective cavalière. La face ABFE est un carré, parallèle à la feuille. Les arêtes cachées [AD], [DC] et [DH] sont en tirets.`)}`,
question: 'Quelles affirmations sont vraies ?', propositions: L4,
indice: 'Pour chaque affirmation, demande-toi si elle parle du dessin ou du vrai cube.', indice2: 'Dans le vrai cube, toutes les faces sont des carrés identiques, et chaque arête est perpendiculaire à deux faces.'
});
}
],
4: [
() => {
const [a, m, n] = cherche(() => { const x = rnd(8, 20); return [x, rnd(1, x - 3), rnd(1, x - 3)]; }, ([x, y, z]) => y !== z && y * z !== 6 && y + z < x && y !== 2 * z && z !== 2 * y && new Set([y, z, y + z, x - y - z, Math.abs(y - z), x]).size === 6 && y / x > 0.12 && z / x > 0.12 && y + z < 0.88 * x), c = m + n;
const quoi = pick(['CP', 'GP', 'DN', 'BM']), r = { CP: c, GP: a - c, DN: n, BM: m }[quoi], M = [1, 0, m / a], N = [0, 1, n / a], P = [1, 1, c / a];
const don = quoi === 'DN' ? `BM = ${m}$ cm et $CP = ${c}` : quoi === 'BM' ? `DN = ${n}$ cm et $CP = ${c}` : `BM = ${m}$ cm et $DN = ${n}`;
const F0 = { CP: [[Math.abs(m - n), 'Compare les montées : de $A$ à $M$, puis de $M$ à $P$. Se compensent-elles ou s\'ajoutent-elles ?'], [Math.max(m, n), 'La section monte encore après ce point : regarde la hauteur de $P$ sur la figure.'], [a - c, 'C\'est la distance de $P$ à $G$. On demande la hauteur à partir de $C$.'], [(m + n) / 2, 'C\'est la hauteur du centre de la section. Le point $P$ est à l\'opposé de $A$.']],
GP: [[c, 'C\'est la distance de $C$ à $P$. On demande celle de $G$ à $P$.'], [a - Math.max(m, n), 'Tu as placé $P$ à la hauteur d\'un des deux points donnés. La section monte encore ensuite.'], [a - Math.abs(m - n), 'Compare les montées : de $A$ à $M$, puis de $M$ à $P$. Cherche ensuite ce qui reste jusqu\'à $G$.']] }[quoi]
|| [[c, 'Tu as recopié $CP$. Le point cherché est sur une autre arête, à une autre hauteur.'], [c + (quoi === 'DN' ? m : n), 'Tu as ajouté les deux longueurs données. Or $P$ est le point le plus haut de la section.'], [a - c, 'C\'est la distance de $P$ à $G$. Relis quelle longueur est demandée.'], [(quoi === 'DN' ? m : n), 'Tu as recopié l\'autre longueur donnée. Les deux points ne sont pas à la même hauteur sur la figure.']];
return exo({
title: 'Quatrième sommet d\'une section', skill: 'Utiliser les faces parallèles pour construire une section',
statement: `$ABCDEFGH$ est un cube d'arête $${a}$ cm. Un plan passe par $A$ et coupe les arêtes $[BF]$, $[CG]$ et $[DH]$ en $M$, $P$ et $N$.${cube(`Cube ABCDEFGH d'arête ${a} cm. La section est le quadrilatère AMPN, avec M sur [BF], P sur [CG] et N sur [DH].`, [S.A, M, P, N], [['M', M], ['P', P], ['N', N]])}On donne $${don}$ cm. Calculer $${quoi}$, en centimètres.`,
answer: String(r),
hint1: 'Les faces $ABFE$ et $DCGH$ sont parallèles. Que peut-on dire des segments $[AM]$ et $[NP]$ ?', hint2: '$AMPN$ est un parallélogramme : quand on va de $A$ à $M$, on monte autant que de $N$ à $P$.',
solution: `Un plan coupe deux faces parallèles selon des segments parallèles. Donc $(AM) \\parallel (NP)$ et $(AN) \\parallel (MP)$ : $AMPN$ est un parallélogramme.\n\nDe $A$ à $M$, on monte de $BM$. De $N$ à $P$, on monte donc aussi de $BM$. Comme $N$ est à la hauteur $DN$, on obtient $CP = DN + BM$.\n\n${{ CP: `$CP = ${n} + ${m} = ${c}$ cm.`, GP: `$CP = ${n} + ${m} = ${c}$ cm, donc $GP = ${a} - ${c} = ${a - c}$ cm.`, DN: `$DN = CP - BM = ${c} - ${m} = ${n}$ cm.`, BM: `$BM = CP - DN = ${c} - ${n} = ${m}$ cm.` }[quoi]}`,
fautes: F0.filter(([v], i, l) => v !== r && l.findIndex((x) => x[0] === v) === i).map(([v, msg]) => ({ a: rep(v), m: msg }))
});
},
() => {
const { T0, H, k, l } = cherche(() => { const [x, y, z] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [20, 21, 29], [21, 20, 29]]), g = rnd(3, 60), t = pick([1, 2, 2, 3, 3]); return { T0: x * g / t, H: y * g, k: t, l: z * g }; }, (z) => Number.isInteger(z.T0) && z.T0 >= 40 && z.T0 <= 120 && z.H >= 100 && z.H <= 300 && z.H !== z.T0 && z.k * z.T0 !== z.H);
const inverse = Math.random() < 0.35, W = k * T0, maj = (x) => x[0].toUpperCase() + x.slice(1), rubans = pick([['une colonne', 'cette colonne', 'une guirlande', 'la guirlande'], ['un poteau cylindrique', 'ce poteau', 'un ruban', 'le ruban'], ['un pilier cylindrique', 'ce pilier', 'une bande lumineuse', 'la bande lumineuse']]), tours = k === 1 ? 'exactement un tour' : `exactement $${k}$ tours`;
const z = (t) => (t - 180) / 360 / k, morceaux = suite(2 * k).map((i) => tour(180 + 180 * i, 360 + 180 * i, z, i % 2 ? { c: C.orange, w: 2, d: '4 4' } : { c: C.orange, w: 4 })).join('');
const f = fig(`Cylindre de révolution. Une bande part du bas et fait ${k === 1 ? 'un tour' : `${k} tours`} en montant régulièrement jusqu'en haut.`, TUBE + morceaux);
const deplie = (() => { const g = Math.min(200 / W, 150 / H), w = W * g, h = H * g; return fig(`Surface déroulée : rectangle de ${W} cm de large et de ${H} cm de haut. La bande est sa diagonale.`, polygone([[0, 0], [w, 0], [w, -h], [0, -h]], { fond: C.bleu, f: 0.1 }) + suite(k - 1).map((i) => L((i + 1) * T0 * g, 0, (i + 1) * T0 * g, -h, { ...tirets })).join('') + L(0, 0, w, -h, { c: C.orange, w: 3.5 }) + T(w / 2, 20, `${W} cm`) + T(w + (inverse ? 12 : 32), -h / 2, inverse ? '?' : `${H} cm`)); })();
const fa = inverse ? [[l - W, 'Tu as soustrait les longueurs. Sur la surface déroulée, la bande est l\'hypoténuse d\'un triangle rectangle.'], [l, 'C\'est la longueur de la bande. Elle est inclinée : la hauteur est plus courte.'], ...(k > 1 ? [[Math.round(Math.sqrt(l * l - T0 * T0)), 'Tu n\'as compté qu\'un seul tour. Quelle distance horizontale la bande parcourt-elle en tout ?']] : [])]
: [[W + H, 'Tu as ajouté le chemin horizontal et la hauteur. La bande monte en tournant : déroule la surface pour voir un triangle rectangle.'], [W, 'C\'est le chemin parcouru horizontalement. La bande monte en même temps.'], ...(k > 1 ? [[Math.round(Math.hypot(T0, H)), 'Tu n\'as compté qu\'un seul tour. Quelle distance horizontale la bande parcourt-elle en tout ?'], [Math.round(k * Math.hypot(T0, H)), 'Tu as compté toute la hauteur à chaque tour. Sur l\'ensemble des tours, la bande ne monte qu\'une fois jusqu\'en haut.']] : [])];
return exo({
title: 'Une bande enroulée autour d\'un cylindre', skill: 'Dérouler un cylindre pour calculer une longueur',
statement: `On décore ${rubans[0]} de $${T0}$ cm de **tour**. On y enroule ${rubans[2]}, qui part du pied, monte régulièrement et fait ${tours} avant d'arriver tout en haut.${f}${inverse ? `${maj(rubans[3])} mesure $${l}$ cm de long. Quelle est la hauteur de ${rubans[1]}, en centimètres ?` : `La hauteur de ${rubans[1]} est $${H}$ cm. Quelle est la longueur ${`de ${rubans[3]}`.replace('de le ', 'du ')}, en centimètres ?`}`,
answer: String(inverse ? H : l),
hint1: 'Imagine que l\'on déroule la surface du cylindre pour la mettre à plat. Quelle forme obtient-on ? Que devient la bande ?', hint2: `Sur la surface à plat, la bande avance horizontalement de $${k === 1 ? T0 : `${k} \\times ${T0}`}$ cm. C'est un côté d'un triangle rectangle.`,
solution: `On déroule la surface${k === 1 ? '' : `, un tour après l'autre`} : la bande devient un segment, la diagonale d'un rectangle.${deplie}Largeur : $${k === 1 ? `${T0}` : `${k} \\times ${T0} = ${W}`}$ cm.\n\nAvec le théorème de Pythagore :\n\n$$${inverse ? `\\sqrt{${l}^2 - ${W}^2} = \\sqrt{${H * H}} = ${H}` : `\\sqrt{${W}^2 + ${H}^2} = \\sqrt{${l * l}} = ${l}`}$$\n\n${inverse ? `La hauteur est $${H}$ cm.` : `${maj(rubans[3])} mesure $${l}$ cm.`}`,
fautes: fa.filter(([v], i, L0) => v !== (inverse ? H : l) && L0.findIndex((x) => x[0] === v) === i).map(([v, m]) => ({ a: String(v), m }))
});
},
() => {
const n = rnd(4, 12), tot = (k) => 1 + 3 * k * (k + 1), quoi = pick(['total', 'inverse', 'bord']), R = 17, plus = cherche(() => rnd(2, 6 * n + 3), (x) => x !== 6 * n), N0 = tot(n) + plus;
let s = '';
for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
const g = Math.max(Math.abs(i), Math.abs(j), Math.abs(i + j)); if (g > 2) continue;
const cx = R * Math.sqrt(3) * (i + j / 2), cy = R * 1.5 * j;
s += polygone(suite(6).map((t) => pol(cx, cy, R - 0.8, 60 * t)), { fond: [C.rouge, C.bleu, C.orange][g], f: [0.6, 0.35, 0.2][g], w: 1.4 }) + T(cx, cy + 5, g, { t: 14 });
}
const q = { total: `La mosaïque terminée compte $${n}$ couronnes. Combien de carreaux contient-elle en tout ?`, inverse: `On dispose de $${N0}$ carreaux. Combien de couronnes **complètes** peut-on poser, au maximum, autour du carreau central ?`, bord: `Dans la mosaïque terminée, la dernière couronne compte $${6 * n}$ carreaux. Combien de carreaux la mosaïque contient-elle en tout ?` }[quoi], bon = quoi === 'inverse' ? n : tot(n);
const fa = quoi === 'inverse' ? [[Math.floor((N0 - 1) / 6), 'Tu as supposé que toutes les couronnes ont autant de carreaux que la première. Compare la première et la deuxième sur la figure.'], [Math.floor(N0 / 6), 'Tu as supposé que toutes les couronnes ont autant de carreaux que la première. Compare la première et la deuxième sur la figure.']]
: [[6 * n, 'C\'est le nombre de carreaux de la dernière couronne seulement. On demande toute la mosaïque.'], [6 * n + 1, 'Tu as compté le centre et une seule couronne. Il faut aussi toutes les couronnes intermédiaires.'], [tot(n) - 1, 'Vérifie ta méthode sur la figure, avec une seule couronne : combien de carreaux y a-t-il en tout ?'], [tot(n - 1), 'Combien de couronnes as-tu ajoutées ? Vérifie ta méthode sur la figure, qui en compte deux.'], [n * 6 * n, 'Tu as donné le même nombre de carreaux à toutes les couronnes. Elles sont de plus en plus grandes.']];
return exo({
title: 'Mosaïque en couronnes d\'hexagones', skill: 'Trouver une régularité dans un pavage',
statement: `Autour d'un carreau hexagonal central, on pose des couronnes de carreaux identiques. La couronne $1$ entoure le centre, la couronne $2$ entoure la couronne $1$, et ainsi de suite.${fig('Pavage d\'hexagones réguliers. Le carreau central porte le numéro 0. Il est entouré de 6 carreaux numérotés 1, eux-mêmes entourés de 12 carreaux numérotés 2.', s)}${q}`,
answer: String(bon),
hint1: 'Compte les carreaux de la couronne $1$, puis ceux de la couronne $2$. De combien augmente-t-on à chaque fois ?', hint2: quoi === 'inverse' ? 'Fais un tableau : numéro de la couronne, nombre de carreaux de cette couronne, total avec le centre.' : 'Chaque couronne a $6$ carreaux de plus que la précédente. Additionne toutes les couronnes, sans oublier le centre.',
solution: `La couronne $1$ compte $6$ carreaux et la couronne $2$ en compte $12$. Une couronne a six côtés, et chacun s'allonge d'un carreau à chaque fois : la couronne $k$ compte $6 \\times k$ carreaux.\n\n${quoi === 'inverse'
                ? `Avec $${n}$ couronnes et le centre, il faut $1 + 6 \\times (1 + 2 + \\dots + ${n}) = 1 + 6 \\times ${n * (n + 1) / 2} = ${tot(n)}$ carreaux. Il en reste $${N0} - ${tot(n)} = ${plus}$.\n\nLa couronne suivante en demande $6 \\times ${n + 1} = ${6 * n + 6}$ : c'est trop. On peut poser $${n}$ couronnes complètes.`
                : `${quoi === 'bord' ? `$${6 * n} \\div 6 = ${n}$ : il y a $${n}$ couronnes.\n\n` : ''}Total des couronnes : $6 \\times (1 + 2 + \\dots + ${n}) = 6 \\times ${n * (n + 1) / 2} = ${tot(n) - 1}$.\n\nAvec le carreau central, la mosaïque contient $${tot(n)}$ carreaux.`}`,
fautes: fa.filter(([v], i, l) => v !== bon && l.findIndex((x) => x[0] === v) === i).map(([v, m]) => ({ a: String(v), m }))
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1T8"] = "0bdfab";
