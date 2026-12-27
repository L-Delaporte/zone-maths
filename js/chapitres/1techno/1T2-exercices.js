// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/generators1T8.js, js/complementsLycee.js, js/familles/1T2.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const milliers = (s, sep) => s.replace(/^(-?)(\d{4,})/, (m, a, b) => a + b.replace(/\B(?=(\d{3})+$)/g, sep));
const nb = (x) => milliers(G.formatDecimal(x), '\\,');
const txt = (x) => milliers(G.formatDecimal(x, { text: true }), '\u202f').replace('-', '\u2212');
const frac = (n, d) => `${n * d < 0 ? '-' : ''}\\dfrac{${nb(Math.abs(n))}}{${nb(Math.abs(d))}}`;
const neg = (x) => (typeof x === 'string' ? /^\s*-/.test(x) : x < 0);
const abs = (x) => (typeof x === 'string' ? x.replace(/^\s*-\s*/, '') : nb(Math.abs(x)));
const par = (x) => (neg(x) ? (/frac/.test(x) ? `\\left(-${abs(x)}\\right)` : `(-${abs(x)})`) : abs(x));
const plus = (x) => `${neg(x) ? '-' : '+'} ${abs(x)}`;
const liste = (l, mot = 'et') => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} ${mot} ${l[l.length - 1]}`);
const pl = (n, un, des) => (Math.abs(n) >= 2 ? des || `${un}s` : un);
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
const fleche = (A, B, o = {}) => {
const a = Math.atan2(B[1] - A[1], B[0] - A[0]), c = o.c || C.encre, p = (t) => [B[0] - 10 * Math.cos(a + t), B[1] - 10 * Math.sin(a + t)];
return L(A[0], A[1], B[0] - 5 * Math.cos(a), B[1] - 5 * Math.sin(a), o) + polygone([B, p(0.42), p(-0.42)], { fond: c, f: 1, c, w: 1 });
};
const milieu = (...P) => [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
const vers = (A, B, d) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return [A[0] + (B[0] - A[0]) * d / l, A[1] + (B[1] - A[1]) * d / l]; };
const long = (s, t = 14) => String(s).replace(/<[^>]*>/g, '').length * t * 0.56;
const nom = (P, s, centre, o = {}) => { const Q = vers(P, centre, -14); return T(Q[0], Q[1] + 5, s, Object.assign({ g: 700, h: 1 }, o)); };
const cote = (A, B, s, dedans, o = {}) => {
const M = milieu(A, B), l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
let x = -(B[1] - A[1]) / l, y = (B[0] - A[0]) / l;
if ((dedans[0] - M[0]) * x + (dedans[1] - M[1]) * y > 0) { x = -x; y = -y; }
const d = 12 + Math.abs(x) * long(s) / 2;
return T(M[0] + x * d, M[1] + y * d + 5, s, Object.assign({ h: 1 }, o));
};
const droit = (S, A, B, o = {}) => { const p = vers(S, A, 12), q = vers(S, B, 12); return ligne([p, [p[0] + q[0] - S[0], p[1] + q[1] - S[1]], q], Object.assign({ c: C.rouge, w: 1.8 }, o)); };
const angle = (S, A, B, s = '', o = {}) => {
const a = Math.atan2(A[1] - S[1], A[0] - S[0]); let e = Math.atan2(B[1] - S[1], B[0] - S[0]) - a;
while (e > Math.PI) e -= 2 * Math.PI; while (e < -Math.PI) e += 2 * Math.PI;
const r = o.r || (Math.abs(e) < 0.5 ? 34 : 24), P = [];
for (let k = 0; k <= 12; k++) P.push([S[0] + r * Math.cos(a + e * k / 12), S[1] + r * Math.sin(a + e * k / 12)]);
const m = a + e / 2, d = r + 9 + Math.abs(Math.cos(m)) * long(s, 13) / 2;
return ligne(P, { c: o.c || C.rouge, w: 1.8 }) + (s ? T(S[0] + d * Math.cos(m), S[1] + d * Math.sin(m) + 5, s, { c: o.c || C.rouge, t: 13, h: 1 }) : '');
};
const code = (A, B, n = 1, o = {}) => {
const l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, u = [(B[0] - A[0]) / l, (B[1] - A[1]) / l], M = milieu(A, B); let s = '';
for (let k = 0; k < n; k++) { const e = (k - (n - 1) / 2) * 5, x = M[0] + u[0] * e, y = M[1] + u[1] * e; s += L(x - u[1] * 6 + u[0] * 2, y + u[0] * 6 + u[1] * 2, x + u[1] * 6 - u[0] * 2, y - u[0] * 6 - u[1] * 2, Object.assign({ c: C.rouge, w: 1.8 }, o)); }
return s;
};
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
const plan = (pts, l = 240, h = 160) => {
const v = Object.values(pts), x0 = Math.min(...v.map((p) => p[0])), x1 = Math.max(...v.map((p) => p[0])), y0 = Math.min(...v.map((p) => p[1])), y1 = Math.max(...v.map((p) => p[1]));
const u = Math.min(l / (x1 - x0 || 1), h / (y1 - y0 || 1)), out = { u };
for (const [k, p] of Object.entries(pts)) out[k] = [(p[0] - x0) * u, (y1 - p[1]) * u];
return out;
};
const triangle = (pts, o = {}) => {
const K = Object.keys(pts), P = plan(pts, o.l, o.h), centre = milieu(...K.map((k) => P[k])), autres = (k) => K.filter((x) => x !== k).map((x) => P[x]);
let s = polygone(K.map((k) => P[k]), { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.2 });
const dit = [`Triangle ${K.join('')}${o.droit ? ` rectangle en ${o.droit}` : ''}`];
if (o.droit) s += droit(P[o.droit], ...autres(o.droit));
for (const [k, t] of Object.entries(o.angles || {})) { s += angle(P[k], ...autres(k), t); if (t) dit.push(`angle ${k} : ${t}`); }
const memes = {};
for (const [k, n] of Object.entries(o.codes || {})) { s += code(P[k[0]], P[k[1]], n); (memes[n] = memes[n] || []).push(k); }
for (const l of Object.values(memes)) if (l.length > 1) dit.push(`codage : ${l.join(' = ')}`);
for (const [k, t] of Object.entries(o.cotes || {})) { s += cote(P[k[0]], P[k[1]], t, centre); dit.push(`${k} : ${t}`); }
if (o.plus) s += o.plus(P);
for (const k of K) s += nom(P[k], k, centre);
return fig(o.dit || `${dit.join(', ')}.`, s);
};
const droite = (o) => {
const pas = o.pas || 1, sous = o.sous || 1, W = o.l || 290, u = W / (o.max - o.min), X = (x) => (x - o.min) * u, n = Math.round((o.max - o.min) / pas);
let s = fleche([-12, 0], [W + 18, 0]);
for (let i = 0; i <= n * sous; i++) { const x = o.min + i * pas / sous, grand = i % sous === 0; s += L(X(x), grand ? -7 : -4, X(x), grand ? 7 : 4, { w: grand ? 2 : 1.3 }); if (grand && (!o.muets || !o.muets.includes(R(x)))) s += T(X(x), 24, o.ecrit ? o.ecrit(x) : txt(x), { t: 13 }); }
const dit = (o.points || []).map(([x, k, c = C.rouge]) => {
s += point([X(x), 0], c) + T(X(x), -13, k, { c, g: 700 });
const base = o.min + Math.floor((x - o.min) / pas + 1e-9) * pas, r = Math.round((x - base) / pas * sous * 100) / 100;
return `${k} : ${r ? `${txt(r)} ${pl(r, 'petite graduation', 'petites graduations')} après ${txt(base)}` : `sur ${txt(base)}`}`;
});
return fig(o.dit || `Droite graduée de ${txt(o.min)} à ${txt(o.max)}, une grande graduation tous les ${txt(pas)}${sous > 1 ? `, partagée en ${sous} parts égales` : ''}.${dit.length ? ` ${dit.join(' ; ')}.` : ''}`, s);
};
const va = Math.abs;
const joli = (e) => { const p = Math.pow(10, Math.floor(Math.log10(e))), r = e / p; return (r <= 1.001 ? 1 : r <= 2.001 ? 2 : r <= 5.001 ? 5 : 10) * p; };
const repere = (o) => {
const [x0, x1] = o.x, [y0, y1] = o.y, W = o.l || 290; let ux = W / (x1 - x0), uy = ux;
if (o.norme) { if ((y1 - y0) * uy > 330) ux = uy = 330 / (y1 - y0); } else if ((y1 - y0) * uy > 270 || (y1 - y0) * uy < 110) uy = 220 / (y1 - y0);
const X = (x) => (x - x0) * ux, Y = (y) => (y1 - y) * uy, px = o.pasX || joli(34 / ux), py = o.pasY || joli(26 / uy); let s = '';
for (let x = Math.ceil(x0 / px - 1e-9) * px; x <= x1 + 1e-9; x += px) s += L(X(x), Y(y0), X(x), Y(y1), { c: C.gris, w: 0.4 });
for (let y = Math.ceil(y0 / py - 1e-9) * py; y <= y1 + 1e-9; y += py) s += L(X(x0), Y(y), X(x1), Y(y), { c: C.gris, w: 0.4 });
const ox = Math.min(Math.max(0, x0), x1), oy = Math.min(Math.max(0, y0), y1);
s += fleche([X(x0) - 4, Y(oy)], [X(x1) + 12, Y(oy)], { w: 1.6 }) + fleche([X(ox), Y(y0) + 4], [X(ox), Y(y1) - 12], { w: 1.6 });
for (const { f, c = C.bleu, de = x0, a = x1, d } of o.courbes || []) {
const n = o.n || 72, ok = (y) => Number.isFinite(y) && y >= y0 - 1e-9 && y <= y1 + 1e-9; let P = [];
const bord = (u, v) => { for (let k = 0; k < 30; k++) { const m = (u + v) / 2; if (ok(f(m))) u = m; else v = m; } return [X(u), Y(f(u))]; };
const fin = () => { if (P.length > 1) s += ligne(P, { c, w: 2.4, d }); P = []; };
for (let i = 0; i <= n; i++) {
const t = de + (a - de) * i / n, avant = de + (a - de) * (i - 1) / n;
if (ok(f(t))) { if (!P.length && i) P.push(bord(t, avant)); P.push([X(t), Y(f(t))]); } else if (P.length) { P.push(bord(avant, t)); fin(); }
}
fin();
}
for (let x = Math.ceil(x0 / px - 1e-9) * px; x <= x1 + 1e-9; x += px) if (Math.abs(x - ox) > 1e-9 && (ox || oy || x > 0 || 3.6 * txt(R(x * 100) / 100).length - 17 < -x * ux)) s += T(X(x), Y(oy) + 16, txt(R(x * 100) / 100), { t: 12, h: 1, c: C.gris });
for (let y = Math.ceil(y0 / py - 1e-9) * py; y <= y1 + 1e-9; y += py) if (Math.abs(y - oy) > 1e-9) s += T(X(ox) - 7, Y(y) + 4, txt(R(y * 100) / 100), { t: 12, h: 1, a: 'end', c: C.gris });
s += T(X(ox) - 7, Y(oy) + 16, ox || oy ? '' : '0', { t: 12, a: 'end', h: 1, c: C.gris });
const dit = [`Repère, x de ${txt(x0)} à ${txt(x1)}, y de ${txt(y0)} à ${txt(y1)}`], lu = (v) => txt(Math.round(v * 1000) / 1000);
const courbes = o.courbes || [], noms = [], ajout = o.plus ? o.plus({ X, Y }) : '';
const traits = [...ajout.matchAll(/<line x1="([^"]*)" y1="([^"]*)" x2="([^"]*)" y2="([^"]*)"/g)].map((m) => m.slice(1).map(Number));
const pris = [...(s + ajout).matchAll(/<text x="([^"]*)" y="([^"]*)" text-anchor="(\w+)"[^>]*>([^<]+)/g)].map(([, x, y, a, t]) => [Number(x) + (a === 'middle' ? 0 : a === 'end' ? -3.6 : 3.6) * t.length, y - 4.5, 3.6 * t.length]);
const pente = (f, x) => (Y(f(x + 0.01)) - Y(f(x))) / ux * 100, sur = (k, x) => x >= (k.de === undefined ? x0 : k.de) && x <= (k.a === undefined ? x1 : k.a);
const ecart = (g, h, [a, b, c, d]) => { const t = Math.min(1, Math.max(0, ((g - a) * (c - a) + (h - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2 || 1))); return Math.hypot(g - a - t * (c - a), h - b - t * (d - b)); };
const gene = ([g, h, n = 0], w) => {
if (va(g - X(ox)) < w + 4 || va(h - Y(oy)) < 9 || pris.some(([x, y, v]) => va(x - g) < v + w + 2 && va(y - h) < 12)) n += 4;
if (g - w < -2 || g + w > X(x1) + 8 || h < 4 || h > Y(y0) - 2) n += 2;
for (const k of courbes) for (let t = -w - 3; t <= w + 3; t += 2) { const z = x0 + (g + t) / ux; if (sur(k, z) && va(Y(k.f(z)) - h) < 8) n++; }
return traits.reduce((r, t) => r + (ecart(g, h, t) < w + 5 ? 3 : 0), n);
};
const pose = (l, nom, c) => { const w = long(nom) / 2, q = l(w).reduce((r, v) => (r && gene(r, w) <= gene(v, w) ? r : v), null); if (q) { pris.push([q[0], q[1], w]); noms.push(T(q[0], q[1] + 5, nom, { c, g: 700, h: 1 })); } };
const contre = (x, y, m, w) => [-1, 1].map((r) => { const i = -m / Math.hypot(1, m), j = 1 / Math.hypot(1, m), e = r * (va(i) * w + j * 7 + 6); return [x + i * e, y + j * e]; });
for (const [x, y] of o.points || []) pris.push([X(x), Y(y), 3]);
for (const [x, y, k, c = C.rouge] of o.points || []) if (k) pose((w) => [[w + 5, -13], [w + 5, 13], [-w - 5, -13], [-w - 5, 13], [0, -16], [0, 16], [w + 11, 0], [-w - 11, 0], [0, -25], [0, 25]].map(([i, j]) => [X(x) + i, Y(y) + j]), k, c);
for (const [A, B, k, c = C.rouge] of o.vecteurs || []) {
const a = [X(A[0]), Y(A[1])], b = [X(B[0]), Y(B[1])], m = (b[1] - a[1]) / (b[0] - a[0] || 1e-6); traits.push([...a, ...b]);
s += fleche(a, b, { c, w: 2.4 }); if (k) pose((w) => [0.5, 0.35, 0.65].flatMap((t) => contre(a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), m, w)), k, c);
}
for (const k of courbes) if (k.nom) {
const { f, de = x0, a = x1 } = k, voisines = courbes.filter((j) => j !== k && j.nom !== k.nom);
pose((w) => Array.from({ length: 41 }, (_, i) => a + (de - a) * i / 40).filter((x) => f(x) >= y0 && f(x) <= y1).flatMap((x) => contre(X(x), Y(f(x)), pente(f, x), w))
.map(([g, h]) => { const z = x0 + g / ux; return [g, h, voisines.some((j) => sur(j, z) && va(Y(j.f(z)) - h) < 20 * Math.hypot(1, pente(j.f, z))) ? 2 : 0]; }), k.nom, k.c || C.bleu);
}
for (const k of courbes) dit.push(`courbe${k.nom ? ` de ${k.nom}` : ''}${k.passe ? ` passant par ${liste(k.passe.map((x) => `(${lu(x)} ; ${lu(k.f(x))})`))}` : ''}`);
for (const [A, B, k] of o.vecteurs || []) dit.push(`vecteur${k ? ` ${k}` : ''} de (${lu(A[0])} ; ${lu(A[1])}) à (${lu(B[0])} ; ${lu(B[1])})`);
s += ajout;
for (const [x, y, k, c = C.rouge] of o.points || []) { s += point([X(x), Y(y)], c); dit.push(`point${k ? ` ${k}` : ''} (${lu(x)} ; ${lu(y)})`); }
s += noms.join('');
const out = fig(o.dit || `${dit.join(' ; ')}.`, s), large = +out.match(/ width="(\d+)"/)[1] - 343;
return large > 0 && !o.l ? repere(Object.assign({}, o, { l: 290 - large })) : out;
};
const barres = (o) => {
const n = o.valeurs.length, max = Math.max(...o.valeurs), pas = o.pas || joli(max / 5), haut = Math.ceil(max / pas) * pas, H = o.h || 150, u = H / haut, l = Math.min(56, 280 / n); let s = '';
for (let y = 0; y <= haut + 1e-9; y += pas) s += L(0, -y * u, l * n, -y * u, { c: C.gris, w: y ? 0.5 : 2 }) + T(-7, -y * u + 4, txt(R(y * 100) / 100), { t: 12, a: 'end' });
o.valeurs.forEach((v, i) => { s += rect(l * i + l * 0.18, -v * u, l * 0.64, v * u, { fond: C.bleu, f: 0.55, c: C.bleu, w: 1.4 }) + T(l * (i + 0.5), 17, o.noms[i], { t: 12 }); });
if (o.axe) s += T(-14, -H - 14, o.axe, { t: 12, a: 'start', c: C.gris });
return fig(o.dit || `Diagramme en barres${o.axe ? `, ${o.axe}` : ''} : ${o.noms.map((k, i) => `${k} ${txt(o.valeurs[i])}`).join(', ')}.`, s);
};
const bande = (parts, o = {}) => {
const S = parts.reduce((s, p) => s + p.v, 0), W = o.l || 300, H = 38; let x = 0, s = '';
for (const p of parts) { const w = W * p.v / S; s += rect(x, 0, w, H, { fond: p.c, f: 0.25 }) + (p.t ? T(x + w / 2, H / 2 + 5, p.t) : ''); x += w; }
if (o.total) s += L(0, -10, W, -10, { c: C.gris, w: 1.4 }) + L(0, -14, 0, -6, { c: C.gris, w: 1.4 }) + L(W, -14, W, -6, { c: C.gris, w: 1.4 }) + T(W / 2, -17, o.total);
return fig(o.dit || `Bande partagée en ${parts.length} parts${o.total ? `, longueur totale ${o.total}` : ''} : ${parts.map((p) => p.t || `part vide de longueur ${txt(p.v)}`).join(', ')}.`, s);
};
const grille = (lignes, colonnes, couleur, o = {}) => {
const u = Math.min(o.u || 32, 300 / colonnes); let s = '', n = 0;
for (let i = 0; i < lignes; i++) for (let j = 0; j < colonnes; j++) { const c = couleur(i, j); if (c) n++; s += rect(j * u, i * u, u, u, { fond: c || undefined, f: 0.3, w: 1.3 }); }
return fig(o.dit || `Quadrillage de ${lignes} ${pl(lignes, 'ligne')} et ${colonnes} ${pl(colonnes, 'colonne')}, ${n} ${pl(n, 'case coloriée', 'cases coloriées')}.`, s + (o.plus ? o.plus(u) : ''));
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
atelierFigures: { C, T, L, rect, polygone, ligne, cercle, ellipse, point, fleche, milieu, vers, nom, cote, droit, angle, code, fig, plan, triangle, droite, repere, barres, bande, grille }
});
})();
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_1T2_py(lines) { return '\n```python\n' + lines.join('\n') + '\n```\n'; },
_1T2_c(s) { return '`' + s + '`'; },
_1T2_r(a, b) { return 'Remplacer `' + a + '` par `' + b + '`'; },
_1T2_l(L) { return '[' + L.join(', ') + ']'; },
gen_1T2(tier) {
const T = '1T2';
const py = (l) => this._1T2_py(l);
const C = (s) => this._1T2_c(s);
const R = (a, b) => this._1T2_r(a, b);
const LS = (L) => this._1T2_l(L);
const N = (x) => this.dec(x, 4);
const VAL = 'Saisir la valeur (virgule décimale si besoin).';
const fam = this.randInt(0, 2);
if (tier === 1) {
if (fam === 0) {
const n = this.randInt(5, 7);
const L = this.pickDistinct([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], n);
const v = this.randInt(0, 2);
if (v === 2) {
return this._xa([String(n), VAL], T, 1, 'Longueur d\'une liste',
'Déterminer la longueur d\'une liste',
`On considère le programme Python suivant. Quelle valeur affiche-t-il ?${py([`L = ${LS(L)}`, 'print(len(L))'])}`,
`$${n}$`,
[`$${n - 1}$`, `$${n + 1}$`, `$${L[n - 1]}$`],
'`len(L)` renvoie le nombre d\'éléments de la liste `L`.',
'Compte les éléments séparés par des virgules entre les crochets.',
`La liste contient $${n}$ éléments, donc \`len(L)\` vaut $${n}$. Ses indices vont de $0$ à $${n - 1}$.`
);
}
const k = v === 0 ? this.randInt(1, n - 2) : -1;
const idx = v === 0 ? k : n - 1;
const wr = v === 0 ? [L[k - 1], L[k + 1], k] : [L[0], L[n - 2], n];
return this._xa([String(L[idx]), VAL], T, 1, v === 0 ? 'Élément d\'une liste' : 'Dernier élément d\'une liste',
'Accéder à un élément d\'une liste par son indice',
`On considère le programme Python suivant. Quelle valeur affiche-t-il ?${py([`L = ${LS(L)}`, `print(L[${k}])`])}`,
`$${L[idx]}$`,
wr.map((x) => `$${x}$`),
v === 0 ? 'En Python, les éléments d\'une liste sont numérotés à partir de l\'indice $0$ : `L[0]` est le premier élément.' : 'Un indice négatif compte à partir de la fin : `L[-1]` est le dernier élément de la liste.',
v === 0 ? `\`L[0]\` vaut $${L[0]}$, \`L[1]\` vaut $${L[1]}$ : continue jusqu'à l'indice demandé.` : 'Repère l\'élément placé juste avant le crochet fermant.',
v === 0 ? `Les indices commencent à $0$ : \`L[${k}]\` est le ${k + 1}${k === 0 ? 'er' : 'e'} élément de la liste, c'est-à-dire $${L[k]}$.` : `\`L[-1]\` désigne le dernier élément de la liste : $${L[n - 1]}$.`
);
}
if (fam === 1) {
const a0 = this.randInt(2, 9);
const b0 = this.randInt(2, 9);
const v = this.randInt(0, 2);
let lines; let a; let b; let ask; let steps;
if (v === 0) {
a = a0 + b0; b = a - b0; a = a - b;
lines = [`a = ${a0}`, `b = ${b0}`, 'a = a + b', 'b = a - b', 'a = a - b'];
ask = this.randChoice(['a', 'b']);
steps = `Après \`a = a + b\`, $a = ${a0 + b0}$ ; après \`b = a - b\`, $b = ${a0 + b0} - ${b0} = ${a0}$ ; après \`a = a - b\`, $a = ${a0 + b0} - ${a0} = ${b0}$.`;
} else if (v === 1) {
a = 2 * a0; b = a + b0; a = b * 3;
lines = [`a = ${a0}`, `b = ${b0}`, 'a = 2 * a', 'b = a + b', 'a = b * 3'];
ask = this.randChoice(['a', 'b']);
steps = `Après \`a = 2 * a\`, $a = ${2 * a0}$ ; après \`b = a + b\`, $b = ${2 * a0} + ${b0} = ${2 * a0 + b0}$ ; après \`a = b * 3\`, $a = ${3 * (2 * a0 + b0)}$.`;
} else {
b = a0 * a0 - b0; a = b - a0;
lines = [`a = ${a0}`, `b = ${b0}`, 'b = a ** 2 - b', 'a = b - a'];
ask = this.randChoice(['a', 'b']);
steps = `Après \`b = a ** 2 - b\`, $b = ${a0}^2 - ${b0} = ${a0 * a0 - b0}$ ; après \`a = b - a\`, $a = ${a0 * a0 - b0} - ${a0} = ${a0 * a0 - b0 - a0}$.`;
}
const r = ask === 'a' ? a : b;
const other = ask === 'a' ? b : a;
return this._xa([String(r), VAL], T, 1, 'Affectations successives',
'Suivre des affectations successives',
`On exécute le programme Python suivant. Quelle est la valeur de la variable \`${ask}\` à la fin ?${py(lines)}`,
`$${r}$`,
[`$${other === r ? r + 2 : other}$`, `$${ask === 'a' ? a0 : b0}$`, `$${r + a0}$`],
'Les instructions s\'exécutent dans l\'ordre ; une affectation calcule d\'abord le membre de droite avec les valeurs actuelles, puis remplace l\'ancienne valeur de la variable.',
`Au départ $a = ${a0}$ et $b = ${b0}$ : exécute la troisième ligne avec ces valeurs, puis continue ligne par ligne.`,
`${steps} À la fin, \`${ask}\` vaut $${r}$.`
);
}
const v = this.randInt(0, 2);
const n = this.randInt(4, 9);
if (v === 0) {
const s0 = this.randInt(1, 20);
const k = this.randInt(2, 9);
const r = s0 + n * k;
return this._xa([String(r), VAL], T, 1, 'Boucle bornée',
'Exécuter une boucle bornée',
`Quelle valeur affiche le programme Python suivant ?${py([`s = ${s0}`, `for i in range(${n}):`, `    s = s + ${k}`, 'print(s)'])}`,
`$${r}$`,
[`$${s0 + (n - 1) * k}$`, `$${s0 + (n + 1) * k}$`, `$${n * k}$`],
'`range(n)` fait prendre à `i` les valeurs $0$, $1$, …, $n - 1$ : la boucle est donc répétée $n$ fois.',
`La boucle est répétée $${n}$ fois et ajoute $${k}$ à chaque passage.`,
`La boucle ajoute $${n}$ fois $${k}$ à la valeur de départ : $${s0} + ${n} \\times ${k} = ${r}$.`
);
}
if (v === 1) {
const r = n * (n + 1) / 2;
return this._xa([String(r), VAL], T, 1, 'Somme des premiers entiers',
'Exécuter une boucle bornée avec un accumulateur',
`Quelle valeur affiche le programme Python suivant ?${py(['s = 0', `for i in range(1, ${n + 1}):`, '    s = s + i', 'print(s)'])}`,
`$${r}$`,
[`$${r - n}$`, `$${r + n + 1}$`, `$${n + 1}$`],
'`range(1, m)` fait prendre à `i` les valeurs entières de $1$ à $m - 1$ (la borne de droite est exclue).',
`\`i\` prend les valeurs $1$, $2$, …, $${n}$ : la variable \`s\` accumule ces valeurs.`,
`\`s\` reçoit successivement la somme $1 + 2 + \\dots + ${n} = ${r}$.`
);
}
const r = 2 ** n;
return this._xa([String(r), VAL], T, 1, 'Doublements successifs',
'Exécuter une boucle bornée avec un produit',
`Quelle valeur affiche le programme Python suivant ?${py(['p = 1', `for i in range(${n}):`, '    p = 2 * p', 'print(p)'])}`,
`$${r}$`,
[`$${2 * n}$`, `$${r / 2}$`, `$${2 * r}$`],
'La boucle multiplie la variable par le même nombre à chaque passage : on obtient une puissance.',
`La boucle est répétée $${n}$ fois : \`p\` vaut $1$, puis $2$, puis $4$, et ainsi de suite.`,
`\`p\` est multiplié $${n}$ fois par $2$ : $p = 2^{${n}} = ${r}$.`
);
}
if (tier === 2) {
if (fam === 0) {
const v = this.randInt(0, 2);
if (v === 2) {
let L; let s;
do { L = Array.from({ length: 4 }, () => this.randInt(6, 19)); s = L.reduce((x, y) => x + y, 0); } while (s % 4 === 0 && Math.random() < 0.5);
const m = s / 4;
return this._xa([this.decText(m), VAL], T, 2, 'Moyenne des éléments d\'une liste',
'Calculer une moyenne avec un accumulateur',
`Quelle valeur contient la variable \`m\` à la fin du programme Python suivant ?${py([`notes = ${LS(L)}`, 's = 0', 'for x in notes:', '    s = s + x', 'm = s / len(notes)'])}`,
`$${N(m)}$`,
[`$${s}$`, `$${N(s / 3)}$`, `$${N(m + 1)}$`],
'La boucle `for x in notes` parcourt les éléments de la liste : `s` accumule leur somme, puis on divise par le nombre d\'éléments.',
'Additionne les quatre notes pour obtenir `s`, puis divise par `len(notes)`.',
`$s = ${L.join(' + ')} = ${s}$, et \`len(notes)\` vaut $4$, donc $m = \\frac{${s}}{4} = ${N(m)}$.`
);
}
const prod = v === 1;
const L = prod ? Array.from({ length: 4 }, () => this.randInt(2, 5)) : Array.from({ length: this.randInt(5, 6) }, () => this.randInt(3, 25));
const r = prod ? L.reduce((x, y) => x * y, 1) : L.reduce((x, y) => x + y, 0);
return this._xa([String(r), VAL], T, 2, prod ? 'Accumulateur produit' : 'Accumulateur somme',
prod ? 'Calculer un produit avec un accumulateur' : 'Calculer une somme avec un accumulateur',
`Quelle valeur affiche le programme Python suivant ?${py([`L = ${LS(L)}`, prod ? 'p = 1' : 's = 0', 'for x in L:', prod ? '    p = p * x' : '    s = s + x', prod ? 'print(p)' : 'print(s)'])}`,
`$${r}$`,
prod ? [`$${L.reduce((x, y) => x + y, 0)}$`, `$${r / L[0]}$`, `$${r * L[0]}$`] : [`$${r - L[L.length - 1]}$`, `$${L.length}$`, `$${r + L[0]}$`],
prod ? 'Un accumulateur produit est initialisé à $1$ et multiplié par chaque élément parcouru.' : 'Un accumulateur somme est initialisé à $0$ et augmenté de chaque élément parcouru.',
prod ? 'La variable `p` est multipliée successivement par chacun des éléments de la liste.' : 'La variable `s` reçoit successivement chacun des éléments de la liste.',
prod ? `$p = ${L.join(' \\times ')} = ${r}$.` : `$s = ${L.join(' + ')} = ${r}$.`
);
}
if (fam === 1) {
const L = Array.from({ length: this.randInt(7, 8) }, () => this.randInt(3, 30));
const v = this.randInt(0, 2);
const [cond, txt, f] = v === 0 ? (() => { const s = this.randInt(10, 20); return [`x >= ${s}`, `supérieurs ou égaux à $${s}$`, (x) => x >= s]; })()
: v === 1 ? ['x % 2 == 0', 'pairs', (x) => x % 2 === 0]
: (() => { const s = this.randInt(10, 20); return [`x < ${s}`, `strictement inférieurs à $${s}$`, (x) => x < s]; })();
const c = L.filter(f).length;
if (c === 0 || c === L.length) return this.gen_1T2(2);
const near = v === 0 ? L.filter((x) => x === +cond.split(' ')[2]).length : 0;
return this._xa([String(c), VAL], T, 2, 'Compteur dans une boucle',
'Compter les éléments qui vérifient une condition',
`Quelle valeur affiche le programme Python suivant ?${py([`L = ${LS(L)}`, 'c = 0', 'for x in L:', `    if ${cond}:`, '        c = c + 1', 'print(c)'])}`,
`$${c}$`,
[`$${L.length - c}$`, `$${L.length}$`, `$${near ? c - near : c + 1}$`],
'Un compteur est initialisé à $0$ et augmenté de $1$ chaque fois que la condition est vraie.',
`Parcours la liste et repère les éléments ${txt}${v === 1 ? ' (`x % 2 == 0` teste si le reste de la division par $2$ est nul)' : ''}.`,
c === 1 ? `Un seul élément vérifie la condition : $${L.filter(f)[0]}$. Le programme affiche donc $1$.` : `Les éléments ${txt} sont ${L.filter(f).map((x) => `$${x}$`).join(', ')} : il y en a $${c}$, donc le programme affiche $${c}$.`
);
}
const n = this.randInt(5, 8);
const v = this.randInt(0, 1);
const a = this.randInt(2, 6); const b = this.randInt(1, 9);
const L = v === 0 ? Array.from({ length: n }, (_, i) => a * i + b) : Array.from({ length: n }, (_, i) => i * i + b);
const k = this.randInt(2, n - 1);
const code = v === 0 ? ['L = []', `for i in range(${n}):`, `    L.append(${a} * i + ${b})`, `print(L[${k}])`] : [`L = [i ** 2 + ${b} for i in range(${n})]`, `print(L[${k}])`];
const ex = v === 0 ? `${a} \\times ${k} + ${b}` : `${k}^2 + ${b}`;
return this._xa([String(L[k]), VAL], T, 2, v === 0 ? 'Liste construite par ajouts' : 'Liste en compréhension',
v === 0 ? 'Construire une liste avec append' : 'Construire une liste en compréhension',
`Quelle valeur affiche le programme Python suivant ?${py(code)}`,
`$${L[k]}$`,
[`$${L[k - 1]}$`, `$${k < n - 1 ? L[k + 1] : L[k] + a}$`, `$${L[n - 1] === L[k] ? L[k] + 3 : L[n - 1]}$`],
v === 0 ? '`L.append(valeur)` ajoute une valeur à la fin de la liste ; l\'élément d\'indice $i$ est celui ajouté au passage où la variable de boucle vaut $i$.' : 'La liste `[expression for i in range(n)]` contient les valeurs de l\'expression pour $i$ allant de $0$ à $n - 1$, dans cet ordre.',
`L'élément d'indice $${k}$ est obtenu pour $i = ${k}$.`,
`La liste est ${LS(L).replace(/[[\]]/g, '').split(', ').map((x) => `$${x}$`).join(', ')}. L'élément d'indice $${k}$ vaut $${ex} = ${L[k]}$.`
);
}
if (tier === 3) {
if (fam === 0) {
const geo = Math.random() < 0.45;
if (geo) {
const q = this.randChoice([2, 3]);
const u0 = this.randInt(2, 9);
const S = this.randChoice([100, 200, 500, 1000, 2000]);
let u = u0; let n = 0;
while (u < S) { u *= q; n++; }
return this._xa([String(n), VAL], T, 3, 'Seuil d\'une suite géométrique',
'Exécuter une boucle non bornée',
`Une colonie de bactéries compte $${u0}$ milliers d'individus et ${q === 2 ? 'double' : 'triple'} chaque heure. Quelle valeur affiche le programme Python suivant ?${py([`u = ${u0}`, 'n = 0', `while u < ${S}:`, `    u = ${q} * u`, '    n = n + 1', 'print(n)'])}`,
`$${n}$`,
[`$${n - 1}$`, `$${n + 1}$`, `$${u}$`],
'La boucle `while` se répète tant que sa condition est vraie : ici, chaque passage multiplie `u` par le même nombre et augmente le compteur `n` de $1$.',
`Écris les valeurs successives de \`u\` : $${u0}$, $${u0 * q}$, $${u0 * q * q}$, … et arrête-toi dès que \`u\` atteint ou dépasse $${S}$.`,
`Les valeurs successives de \`u\` sont ${Array.from({ length: n + 1 }, (_, i) => `$${this._int(u0 * q ** i)}$`).join(', ')}. La condition \`u < ${S}\` devient fausse après $${n}$ passages : le programme affiche $${n}$ (au bout de $${n}$ heures, la colonie dépasse $${this._int(S)}$ milliers).`
);
}
const u0 = this.randChoice([50, 80, 100, 120, 150]);
const r = this.randChoice([7, 8, 12, 15, 18, 25]);
const S = u0 + r * this.randInt(5, 12) + this.randInt(1, r - 1);
const n = Math.ceil((S - u0) / r);
return this._xa([String(n), VAL], T, 3, 'Seuil d\'une suite arithmétique',
'Exécuter une boucle non bornée',
`Un parc d'activités compte $${u0}$ adhérents et en gagne $${r}$ chaque mois. Quelle valeur affiche le programme Python suivant ?${py([`u = ${u0}`, 'n = 0', `while u < ${S}:`, `    u = u + ${r}`, '    n = n + 1', 'print(n)'])}`,
`$${n}$`,
[`$${n - 1}$`, `$${n + 1}$`, `$${u0 + n * r}$`],
'La boucle `while` se répète tant que la condition est vraie ; `n` compte le nombre de passages.',
`Écris les valeurs successives de \`u\` : $${u0}$, $${u0 + r}$, $${u0 + 2 * r}$, … et arrête-toi dès que \`u\` atteint ou dépasse $${S}$.`,
`Après $${n - 1}$ passages, $u = ${u0 + (n - 1) * r} < ${S}$ ; après $${n}$ passages, $u = ${u0 + n * r} \\geqslant ${S}$. La boucle s'arrête : le programme affiche $${n}$.`
);
}
if (fam === 1) {
const v = this.randInt(0, 2);
if (v === 0) {
const a = this.randNonZero(-3, 3); const b = this.randChoice([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]); const c = this.randNonZero(-9, 9); const x = this.randNonZero(-4, 4);
const r = a * x * x + b * x + c;
const px = x < 0 ? `(${x})` : `${x}`;
const pyE = `${a === 1 ? '' : a === -1 ? '-' : a + ' * '}x ** 2${b ? (b > 0 ? ' + ' : ' - ') + Math.abs(b) + ' * x' : ''}${c ? (c > 0 ? ' + ' : ' - ') + Math.abs(c) : ''}`;
return this._xa([String(r), VAL], T, 3, 'Appeler une fonction',
'Calculer la valeur renvoyée par une fonction',
`On définit la fonction Python suivante. Quelle valeur renvoie l'appel \`f(${x})\` ?${py(['def f(x):', `    return ${pyE}`])}`,
`$${r}$`,
[`$${a * (2 * x) + b * x + c}$`, `$${-a * x * x + b * x + c}$`, `$${r + 2 * c || r + 5}$`],
'`return` renvoie la valeur de l\'expression calculée avec la valeur du paramètre donnée lors de l\'appel ; `**` désigne la puissance.',
`Remplace \`x\` par $${x}$ dans l'expression : la puissance se calcule avant la multiplication.`,
`$f(${x}) = ${a === 1 ? '' : a === -1 ? '-' : `${a} \\times `}${px}^2 ${b < 0 ? '-' : '+'} ${Math.abs(b)} \\times ${px} ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${a * x * x} ${b * x < 0 ? '-' : '+'} ${Math.abs(b * x)} ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${r}$.`
);
}
if (v === 1) {
const s = this.randChoice([10, 20, 50]);
const p1 = this.randChoice([2, 3, 4, 5]);
const p2 = p1 - this.randChoice([1, 1, 2].filter((d) => d < p1));
const m = s + this.randInt(3, 30);
const r = s * p1 + (m - s) * p2;
return this._xa([String(r), VAL], T, 3, 'Fonction avec un test',
'Exécuter une fonction contenant une instruction conditionnelle',
`Une imprimerie facture $${p1}$ € l'affiche jusqu'à $${s}$ affiches, puis $${p2}$ € chaque affiche au-delà. La fonction \`prix\` renvoie le montant en euros pour \`n\` affiches. Quelle valeur renvoie \`prix(${m})\` ?${py(['def prix(n):', `    if n <= ${s}:`, `        return ${p1} * n`, '    else:', `        return ${s * p1} + ${p2} * (n - ${s})`])}`,
`$${r}$`,
[`$${m * p1}$`, `$${m * p2}$`, `$${s * p1 + m * p2}$`],
'On teste d\'abord la condition avec la valeur du paramètre : seule l\'instruction `return` de la branche choisie est exécutée.',
`Avec \`n\` égal à $${m}$, la condition \`n <= ${s}\` est fausse : on utilise la branche \`else\`.`,
`$${m} > ${s}$, donc on exécute \`return ${s * p1} + ${p2} * (n - ${s})\` : $${s * p1} + ${p2} \\times ${m - s} = ${r}$ €.`
);
}
const k = this.randInt(3, 6);
const r = k * (k + 1) * (2 * k + 1) / 6;
return this._xa([String(r), VAL], T, 3, 'Fonction et boucle',
'Exécuter une fonction contenant une boucle',
`On définit la fonction Python suivante. Quelle valeur renvoie l'appel \`g(${k})\` ?${py(['def g(n):', '    s = 0', '    for i in range(1, n + 1):', '        s = s + i ** 2', '    return s'])}`,
`$${r}$`,
[`$${r - k * k}$`, `$${k * (k + 1) / 2}$`, `$${r + (k + 1) ** 2}$`],
'Dans la fonction, la boucle accumule les carrés des entiers de $1$ jusqu\'à la valeur du paramètre (la borne de droite de `range` est exclue).',
`Pour \`g(${k})\`, \`i\` prend les valeurs $1$, $2$, …, $${k}$ : additionne leurs carrés.`,
`$g(${k}) = ${Array.from({ length: k }, (_, i) => `${i + 1}^2`).join(' + ')} = ${Array.from({ length: k }, (_, i) => (i + 1) ** 2).join(' + ')} = ${r}$.`
);
}
const v = this.randInt(0, 2);
const L = Array.from({ length: 5 }, () => this.randInt(2, 20));
const sum = L.reduce((x, y) => x + y, 0);
if (v === 0) {
const cas = this.randInt(0, 2);
const [a, x] = this.randChoice(cas === 1 ? [['p', 'x'], ['r', 'n']] : [['s', 'x'], ['t', 'n']]);
const M = cas === 0 ? L : this.pickDistinct(cas === 1 ? [2, 3, 4, 5, 6] : [2, 3, 4, 5, 6, 7, 8, 9], 4);
const but = cas === 0 ? sum : M.reduce((y, z) => (cas === 1 ? y * z : y + z * z), cas === 1 ? 1 : 0);
const [quoi, ajout, autre, dit, sinon] = [
['la somme des éléments', `+ ${x}`, '+ 1', `on ajoute l'élément \`${x}\` à la somme déjà calculée`, 'on compterait les éléments'],
['le produit des éléments', `* ${x}`, `+ ${x}`, `on multiplie par l'élément \`${x}\` le produit déjà calculé`, 'on additionnerait les éléments'],
['la somme des carrés des éléments', `+ ${x} ** 2`, `+ 2 * ${x}`, `on ajoute le carré de \`${x}\` à la somme déjà calculée`, 'on additionnerait les doubles des éléments']
][cas];
return this._xa('keep', T, 3, 'Compléter un accumulateur',
'Compléter un programme utilisant un accumulateur',
`On veut afficher ${quoi} de la liste \`L\`, c'est-à-dire $${but}$. Par quelle instruction faut-il remplacer \`___\` ?${py([`L = ${LS(M)}`, `${a} = ${cas === 1 ? 1 : 0}`, `for ${x} in L:`, '    ___', `print(${a})`])}`,
C(`${a} = ${a} ${ajout}`),
[C(`${a} = ${ajout.slice(2)}`), C(`${a} = ${a} ${autre}`), C(`${x} = ${a} ${ajout}`)],
'À chaque passage, un accumulateur garde la valeur qu\'il a déjà et la complète avec l\'élément parcouru.',
`La variable qui reçoit le résultat doit être \`${a}\`, à gauche du signe \`=\`.`,
`À chaque passage, ${dit} : \`${a} = ${a} ${ajout}\`. Avec \`${a} = ${ajout.slice(2)}\`, il ne resterait que la valeur du dernier passage ; avec \`${a} = ${a} ${autre}\`, ${sinon}.`
);
}
if (v === 1) {
const [op, bord, dit] = this.randChoice([['>', '>=', 'strictement supérieurs'], ['>=', '>', 'supérieurs ou égaux'], ['<', '<=', 'strictement inférieurs'], ['<=', '<', 'inférieurs ou égaux']]);
const s = this.randInt(8, 15);
do { L.forEach((_, i) => { L[i] = this.randInt(2, 20); }); L[this.randInt(0, 4)] = s; } while (!L.some((x) => x > s) || !L.some((x) => x < s));
const c = L.filter((x) => (op[0] === '>' ? x > s : x < s) || (op.length > 1 && x === s)).length;
return this._xa('keep', T, 3, 'Compléter un compteur',
'Compléter un programme utilisant un compteur',
`On veut compter les éléments de \`L\` ${dit} à $${s}$ (le programme doit afficher $${c}$). Par quelle instruction faut-il remplacer \`___\` ?${py([`L = ${LS(L)}`, 'c = 0', 'for x in L:', '    ___', '        c = c + 1', 'print(c)'])}`,
C(`if x ${op} ${s}:`),
[C(`if x ${bord} ${s}:`), C(`if c ${op} ${s}:`), C(`while x ${op} ${s}:`)],
'Le compteur ne doit augmenter que pour les éléments qui vérifient la condition : on utilise une instruction conditionnelle sur l\'élément parcouru.',
`La condition porte sur l'élément \`x\`, pas sur le compteur. Un élément égal à $${s}$ doit-il être compté ?`,
`Il faut tester l'élément parcouru : \`if x ${op} ${s}:\`. Avec \`${bord}\`, un élément égal à $${s}$ ${op.length > 1 ? 'ne serait pas compté' : 'serait compté à tort'} ; \`while\` créerait une boucle infinie.`
);
}
const n = this.randInt(4, 7), i = this.randChoice(['i', 'k']), m = this.randInt(3, 9);
const [quoi, f, val, faux, autre, debut] = this.randChoice([
[`des carrés des entiers de $0$ à $${n - 1}$`, `${i} ** 2`, (y) => y * y, `${i} * 2`, `L[${i}] ** 2`, [0, 2, 4]],
[`des $${n}$ premiers multiples de $${m}$, en partant de $0$`, `${m} * ${i}`, (y) => m * y, `${i} + ${m}`, `L[${i}] + ${m}`, [m, m + 1, m + 2]],
[`des $${n}$ premiers nombres impairs`, `2 * ${i} + 1`, (y) => 2 * y + 1, `2 * ${i}`, `${i} + 2`, [0, 2, 4]],
[`des puissances de $2$, de $2^0$ à $2^{${n - 1}}$`, `2 ** ${i}`, (y) => 2 ** y, `${i} ** 2`, `2 * ${i}`, [0, 1, 4]]
]);
const V = Array.from({ length: n }, (_, y) => val(y));
return this._xa('keep', T, 3, 'Compléter une construction de liste',
'Compléter un programme qui construit une liste',
`On veut construire la liste ${quoi}, c'est-à-dire \`${LS(V)}\`. Par quelle instruction faut-il remplacer \`___\` ?${py(['L = []', `for ${i} in range(${n}):`, '    ___', 'print(L)'])}`,
C(`L.append(${f})`),
[C(`L.append(${faux})`), C(`L.append(${autre})`), C(`L = ${f}`)],
'Pour ajouter une valeur à la fin d\'une liste, on utilise la méthode `append`.',
`Quand \`${i}\` vaut $2$, il faut ajouter $${val(2)}$ à la liste ; quand \`${i}\` vaut $3$, il faut ajouter $${val(3)}$.`,
`\`L.append(${f})\` ajoute une valeur à chaque passage : on obtient ${V.map((y) => `$${y}$`).join(', ')}. Avec \`${faux}\`, la liste commencerait par ${debut.map((y) => `$${y}$`).join(', ')}, et \`L = ${f}\` remplacerait la liste par un nombre.`
);
}
if (fam === 0) {
const n = this.randChoice([10, 20, 25]);
const p = this.randChoice([0.3, 0.4, 0.5, 0.6]);
let L; let c;
do { L = Array.from({ length: n }, () => (Math.random() < p ? 1 : 0)); c = L.reduce((x, y) => x + y, 0); } while (c === 0 || c === n || 2 * c === n);
const f = c / n;
return this._xa([this.decText(f), VAL], T, 4, 'Fréquence d\'un succès simulé',
'Calculer une fréquence à partir d\'une liste de résultats',
`La liste \`R\`${n > 10 ? `, écrite sur ${n > 20 ? 'trois' : 'deux'} lignes,` : ''} contient les résultats de $${n}$ répétitions d'une épreuve de Bernoulli simulée ($1$ pour un succès, $0$ pour un échec). Quelle valeur affiche le programme Python suivant ?${py([`R = ${LS(L).replace(/((?:\d, ){9}\d,) /g, '$1\n     ')}`, 'c = 0', 'for x in R:', '    if x == 1:', '        c = c + 1', 'print(c / len(R))'])}`,
`$${N(f)}$`,
[`$${c}$`, `$${N((n - c) / n)}$`, `$${N(c / (n - c))}$`],
'La fréquence de succès est le nombre de succès divisé par le nombre total de répétitions.',
'Compte les $1$ de la liste, puis divise par sa longueur `len(R)`.',
`La liste contient $${c}$ fois la valeur $1$ et $${n}$ éléments : le programme affiche $\\frac{${c}}{${n}} = ${N(f)}$.`
);
}
if (fam === 1) {
const u0 = this.randChoice([100, 200, 300, 500]);
const r = this.randChoice([20, 30, 50, 60, 100]);
const v0 = this.randChoice([1, 2, 3, 5, 10]);
const q = this.randChoice([2, 3]);
let u = u0; let v = v0; let n = 0;
while (v < u) { u += r; v *= q; n++; }
if (n < 3) return this.gen_1T2(4);
return this._xa([String(n), VAL], T, 4, 'Comparer deux croissances',
'Comparer une croissance linéaire et une croissance exponentielle',
`Deux applications comptent leurs utilisateurs (en milliers). La première en a $${u0}$ et en gagne $${r}$ chaque mois ; la seconde en a $${v0}$ et ce nombre est multiplié par $${q}$ chaque mois. Quelle valeur affiche le programme Python suivant ?${py([`u = ${u0}`, `v = ${v0}`, 'n = 0', 'while v < u:', `    u = u + ${r}`, `    v = ${q} * v`, '    n = n + 1', 'print(n)'])}`,
`$${n}$`,
[`$${n - 1}$`, `$${n + 1}$`, `$${v}$`],
'On fait évoluer les deux variables à chaque passage et l\'on s\'arrête dès que la condition de la boucle devient fausse.',
'Construis un tableau avec trois colonnes `n`, `u` et `v`, en mettant à jour les deux variables à chaque passage.',
`${Array.from({ length: n + 1 }, (_, i) => `$n = ${i}$ : $u = ${u0 + i * r}$, $v = ${v0 * q ** i}$`).join(' ; ')}. C'est au passage numéro $${n}$ que $v \\geqslant u$ pour la première fois : le programme affiche $${n}$.`
);
}
const v = this.randInt(0, 2);
if (v === 0) {
const n = this.randInt(5, 12);
const r = n * (n + 1) / 2;
const de = (a, b) => `range(${a}, ${b})`;
const [mis, vu, faux, piste, dit] = this.randChoice([
[de(1, n), r - n, [R(de(1, n), de(0, n)), R('s = 0', 's = 1')], `Il manque $${n}$ au résultat affiché : quelle valeur de \`i\` n'a pas été ajoutée ?`, `s'arrête à $${n - 1}$ : il manque le terme $${n}$`],
[de(1, n + 2), r + n + 1, [R(de(1, n + 2), de(2, n + 2)), R('s = 0', 's = 1')], `Le résultat affiché dépasse de $${n + 1}$ le résultat attendu : quelle valeur de \`i\` est en trop ?`, `va jusqu'à $${n + 1}$ : ce terme est en trop`],
[de(2, n + 1), r - 1, [R(de(2, n + 1), de(2, n + 2)), R(de(2, n + 1), de(0, n))], 'Il manque $1$ au résultat affiché : quelle valeur de `i` n\'a pas été ajoutée ?', 'commence à $2$ : il manque le terme $1$']
]);
return this._xa('keep', T, 4, 'Corriger une boucle bornée',
'Corriger un programme',
`Ce programme doit afficher la somme des entiers de $1$ à $${n}$, c'est-à-dire $${r}$, mais il affiche $${vu}$. Quelle correction faut-il faire ?${py(['s = 0', `for i in ${mis}:`, '    s = s + i', 'print(s)'])}`,
R(mis, de(1, n + 1)),
[...faux, R('s = s + i', 's = s + 1')],
'Dans `range(a, b)`, la première valeur est `a`, et la borne de droite `b` est exclue.',
piste,
`\`${mis}\` ${dit}. Il faut écrire \`${de(1, n + 1)}\`, qui donne les entiers de $1$ à $${n}$.`
);
}
if (v === 1) {
const cas = this.randInt(0, 3), prod = cas === 1 || (cas === 0 && this.randInt(0, 1) === 1), a = cas === 3 ? 'm' : prod ? 'p' : 's';
const L = cas === 3 ? this.pickDistinct([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 4).map((y) => -y) : prod ? this.pickDistinct([2, 3, 4, 5, 6], 4) : Array.from({ length: 4 }, () => this.randInt(3, 15));
const but = cas === 3 ? Math.max(...L) : L.reduce((x, y) => (prod ? x * y : x + y));
const debut = `${a} = ${cas === 2 || (cas === 0 && prod) ? 1 : 0}`, calcul = `${a} = ${a} ${prod ? '*' : '+'} x`, dedans = `Placer \`${debut}\` dans la boucle`, dernier = R(calcul, `${a} = x`);
const [vu, bon, faux, piste, dit] = [
[L[3], `Placer \`${debut}\` avant la boucle`, [dernier, R(debut, `${a} = ${prod ? 0 : 1}`), `Placer \`print(${a})\` dans la boucle`], `Combien de fois la ligne \`${debut}\` est-elle exécutée ?`,
`\`${debut}\` étant dans la boucle, \`${a}\` repart de cette valeur à chaque passage : il ne reste que le dernier élément, $${L[3]}$. Il faut initialiser \`${a}\` une seule fois, avant la boucle.`],
[0, R(debut, 'p = 1'), [dedans, dernier, R(calcul, 'p = p + x')], 'Que vaut un produit quand un des facteurs est $0$ ?',
`Un produit qui part de $0$ reste égal à $0$. Il faut partir de $1$ : $1 \\times ${L.join(' \\times ')} = ${but}$.`],
[but + 1, R(debut, 's = 0'), [dedans, dernier, R(calcul, 's = s + 1')], 'Quel est l\'écart entre le nombre affiché et le nombre attendu ? D\'où vient-il ?',
`Avant la boucle, rien n'a encore été additionné : la somme doit partir de $0$. En partant de $1$, on obtient $1$ de trop : $1 + ${L.join(' + ')} = ${but + 1}$.`],
[0, R(debut, 'm = L[0]'), [dedans, R('if x > m:', 'if x < m:'), R(debut, 'm = 100')], 'Pour quelles valeurs de la liste la condition `x > m` est-elle vraie ?',
`Tous les éléments sont négatifs : aucun n'est plus grand que $0$, donc \`m\` ne change jamais. En partant du premier élément, \`L[0]\`, on obtient bien $${but}$.`]
][cas];
return this._xa('keep', T, 4, 'Corriger une initialisation',
'Corriger un programme',
`Ce programme doit afficher ${cas === 3 ? 'le plus grand' : prod ? 'le produit' : 'la somme'} des éléments de \`L\`, c'est-à-dire $${but}$, mais il affiche $${vu}$. Quelle correction faut-il faire ?${py([`L = ${LS(L)}`, ...(cas ? [debut, 'for x in L:'] : ['for x in L:', `    ${debut}`]), ...(cas === 3 ? ['    if x > m:', '        m = x'] : [`    ${calcul}`]), `print(${a})`])}`,
bon,
faux,
`Suis le programme sur les deux premiers éléments de \`L\` : que vaut \`${a}\` après chaque passage ?`,
piste,
dit
);
}
const u0 = this.randChoice([20, 40, 60]);
const r = this.randChoice([5, 6, 8]);
const S = u0 + r * this.randInt(4, 8);
const n = (S - u0) / r, strict = this.randInt(0, 1) === 1;
const [mis, bon, inverse, but, vu, sens] = strict ? ['<', '<=', '>', n + 1, n, '>'] : ['<=', '<', '>=', n, n + 1, '\\geqslant'];
const tant = (op) => `while u ${op} ${S}:`, k = strict ? 1 : -1;
return this._xa('keep', T, 4, 'Corriger une condition d\'arrêt',
'Corriger un programme',
`Une suite est définie par $u(0) = ${u0}$ et $u(n + 1) = u(n) + ${r}$. Ce programme doit afficher le premier rang $n$ tel que $u(n) ${sens} ${S}$, c'est-à-dire $${but}$, mais il affiche $${vu}$. Quelle correction faut-il faire ?${py([`u = ${u0}`, 'n = 0', tant(mis), `    u = u + ${r}`, '    n = n + 1', 'print(n)'])}`,
R(tant(mis), tant(bon)),
[R(tant(mis), tant(inverse)), R(`u = ${u0}`, `u = ${u0 + k * r}`), R(`u = u + ${r}`, `u = u + ${r + k}`)],
`La boucle doit continuer tant que « $u(n) ${sens} ${S}$ » est faux.`,
`Calcule les termes jusqu'à $u(${n})$ : la boucle s'arrête-t-elle trop tôt ou trop tard ?`,
`En ajoutant $${n}$ fois $${r}$ à $${u0}$, on obtient $u(${n}) = ${S}$. ${strict ? `Ce terme n'est pas strictement supérieur à $${S}$, mais avec \`u < ${S}\` la boucle s'arrête déjà : c'est trop tôt` : `Le but est donc atteint au rang $${n}$, mais avec \`u <= ${S}\` la boucle fait encore un tour`}. Elle doit continuer tant que « $u(n) ${sens} ${S}$ » est faux, c'est-à-dire tant que $u(n) ${strict ? '\\leqslant' : '<'} ${S}$ : on écrit \`${tant(bon)}\`.`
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
const python = (lines) => '\n\n```python\n' + lines.join('\n') + '\n```\n\n';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1T2() {
const oubli = Math.random() < 0.5, L = [rnd(2, 9), rnd(2, 9), rnd(2, 9)], d = rnd(oubli ? 1 : 0, 5), S = [d + L[0], d + L[0] + L[1], d + L[0] + L[1] + L[2]], s = S[2], avant = oubli ? [0, L[0], L[0] + L[1]] : [d, d, d];
return {
type: 'relations', sujet: 'accumulateur', intro: `Voici un programme.${python([`s = ${d}`, `for x in [${L.join(', ')}]:`, '    s = s + x', 'print(s)'])}${nom()} suit la valeur de s.`, fausse: oubli ? 1 : 2,
lignes: ['premier', 'deuxième', 'troisième'].map((t, i) => ({ t: `Après le ${t} tour, s vaut $${avant[i]} + ${L[i]} = ${avant[i] + L[i]}$.`, c: `${avant[i] + L[i]} = ${S[i]}` })),
pourquoi: oubli ? `s part de $${d}$, la valeur écrite avant la boucle, et non de $0$.` : `s garde sa valeur d'un tour à l'autre : au deuxième tour, on ajoute $${L[1]}$ à $${S[0]}$, et non à $${d}$.`,
correction: `${oubli ? `Premier tour : $${d} + ${L[0]} = ${S[0]}$. ` : ''}Deuxième tour : $${S[0]} + ${L[1]} = ${S[1]}$. Troisième tour : $${S[1]} + ${L[2]} = ${s}$.`,
demande: 'Quel nombre le programme affiche-t-il ?', reponse: s, cible: `${d}+${L.join('+')}`,
indice: 'Fais un tableau avec une ligne par tour et une colonne pour s.', indice2: 'La ligne « s = » placée avant la boucle donne la valeur de départ de s. Elle n\'est exécutée qu\'une fois.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const total = (t) => G.roundNum(t.reduce((s, v) => s + v, 0), 8);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const code = (lignes) => `\n\n\`\`\`python\n${lignes.join('\n')}\n\`\`\`\n\n`;
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1T2(tier) {
const POP = '`L.pop(i)` supprime l\'élément d\'indice `i` de la liste `L`', INS = '`L.insert(i, x)` insère la valeur `x` à l\'indice `i` et décale les éléments suivants', liste = (t) => `[${t.join(', ')}]`;
const nombres = (n) => melange(suite(28, (i) => i + 2)).slice(0, n);
const modifier = () => {
const L0 = nombres(tier === 1 ? 5 : 6), L1 = [...L0], lignes = [`L = ${liste(L0)}`], etapes = [];
const pop = () => { const i = rnd(0, L1.length - 3), v = L1[i]; L1.splice(i, 1); lignes.push(`L.pop(${i})`); etapes.push(`\`L.pop(${i})\` supprime $${v}$, l'élément d'indice $${i}$ : \`L\` devient \`${liste(L1)}\`.`); return i; };
const inserer = (sauf) => { const i = rnd(0, L1.length - 2, [sauf]), v = rnd(31, 60); L1.splice(i, 0, v); lignes.push(`L.insert(${i}, ${v})`); etapes.push(`\`L.insert(${i}, ${v})\` place $${v}$ à l'indice $${i}$ : \`L\` devient \`${liste(L1)}\`.`); return i; };
const deux = tier === 2, quoi = deux ? 'deux' : pick(['pop', 'insert']);
const p = quoi === 'insert' ? -1 : pop(), i = quoi === 'pop' ? p : inserer(p);
const j = !deux ? rnd(i, L1.length - 1, quoi === 'pop' ? [] : [i]) : p < i ? rnd(p, i - 1) : rnd(i + 1, p);
return exo({
title: 'Supprimer ou insérer un élément dans une liste', skill: 'Modifier une liste en Python',
statement: `En Python, ${quoi === 'pop' ? POP : quoi === 'insert' ? INS : `${POP} ; ${INS}`}.${code([...lignes, `print(L[${j}])`])}Quel nombre ce programme affiche-t-il ?`, answer: String(L1[j]),
hint1: 'Écris la liste après chaque instruction. Les indices commencent à $0$.', hint2: 'Une suppression ou une insertion change l\'indice des éléments placés après.',
solution: `${etapes.join('\n\n')}\n\nL'élément d'indice $${j}$ est alors $${L1[j]}$ : c'est le nombre affiché.`
});
};
const filtrer = () => {
const n = rnd(7, 8), s = rnd(8, 14); let L0; do { L0 = suite(n, () => rnd(2, 20)); } while (new Set(L0).size < 6 || L0.filter((x) => x >= s).length < 3 || L0.filter((x) => x >= s).length > n - 2);
const M = L0.filter((x) => x >= s), i = rnd(0, 1), v = rnd(2, 20), M2 = [...M]; M2.splice(i, 0, v);
const R = M2.map((x, k) => k).filter((k) => k > i && ![L0[k], L0[k - 1], M[k]].includes(M2[k]));
if (!R.length) return filtrer();
const j = pick(R);
return exo({
title: 'Supprimer ou insérer un élément dans une liste', skill: 'Modifier une liste en Python',
statement: `En Python, ${INS}.${code([`L = ${liste(L0)}`, `L = [x for x in L if x >= ${s}]`, `L.insert(${i}, ${v})`, `print(L[${j}])`])}Quel nombre ce programme affiche-t-il ?`, answer: String(M2[j]),
hint1: `La deuxième ligne ne garde que les éléments supérieurs ou égaux à $${s}$ : les autres sont supprimés.`, hint2: 'Écris la liste après chaque ligne, puis compte les indices à partir de $0$.',
solution: `La deuxième ligne donne \`${liste(M)}\`.\n\nL'insertion de $${v}$ à l'indice $${i}$ donne \`${liste(M2)}\`.\n\nL'élément d'indice $${j}$ est $${M2[j]}$ : c'est le nombre affiché.`
});
};
const TAB = [['les élèves d\'un club selon leur classe (une ligne par classe : Seconde, puis Première)', 'leur activité (une colonne par activité : judo, danse, tennis)', ['de Seconde', 'de Première'], ['qui font du judo', 'qui font de la danse', 'qui font du tennis'], 'd\'élèves'], ['les ventes d\'un magasin selon le jour (une ligne par jour : samedi, puis dimanche)', 'le rayon (une colonne par rayon : livres, disques, jeux)', ['du samedi', 'du dimanche'], ['du rayon livres', 'du rayon disques', 'du rayon jeux'], 'de ventes']];
const tableau = () => {
const [a, b, l, c, n] = pick(TAB), M = suite(2, () => suite(3, () => rnd(4, 30))), parLigne = Math.random() < 0.5, i = rnd(0, 1), j = rnd(0, 2), t = parLigne ? M[i] : M.map((r) => r[j]);
return exo({
title: 'Compter dans un tableau croisé en Python', skill: 'Lire un tableau croisé représenté par une liste de listes',
statement: `Le tableau croisé \`T\` répartit ${a} et ${b}. L'écriture \`T[i][j]\` désigne la case de la ligne d'indice \`i\` et de la colonne d'indice \`j\`.${code([`T = [${M.map(liste).join(', ')}]`, 's = 0', ...(parLigne ? ['for j in range(3):', `    s = s + T[${i}][j]`] : ['for i in range(2):', `    s = s + T[i][${j}]`]), 'print(s)'])}Quel nombre ce programme affiche-t-il ?`, answer: String(total(t)),
hint1: 'Quel indice change dans la boucle : celui de la ligne ou celui de la colonne ?', hint2: 'Écris le tableau sur ton brouillon, une ligne sous l\'autre, et repère les cases parcourues.',
solution: `L'indice de ${parLigne ? `ligne reste égal à $${i}$` : `colonne reste égal à $${j}$`} : le programme additionne les cases de cette ${parLigne ? 'ligne' : 'colonne'}.\n\n$${t.join(' + ')} = ${total(t)}$ : c'est le nombre total ${n} ${parLigne ? l[i] : c[j]}.`
});
};
const deuxListes = () => {
const n = rnd(8, 10), [qui, meme, mA, mB] = pick([['élèves', 'le même élève', ['Première', 'Seconde'], ['espagnol', 'anglais']], ['personnes', 'la même personne', ['adulte', 'jeune'], ['vélo', 'bus']], ['sacs', 'le même sac', ['grand', 'petit'], ['blanc', 'noir']]]);
let a, b, u, v, c, d;
do { a = suite(n, () => rnd(0, 1)); b = suite(n, () => rnd(0, 1)); u = rnd(0, 1); v = rnd(0, 1); c = a.filter((x, i) => x === u && b[i] === v).length; d = a.filter((x) => x === u).length; } while (c < 1 || c === d || d < 4 || d === n || (tier === 4 && ![4, 5, 8].includes(d)));
const rangsD = suite(n).filter((i) => a[i] === u), rangs = rangsD.filter((i) => b[i] === v), dit = (m) => `$1$ signifie « ${m[1]} » et $0$ « ${m[0]} »`;
const intro = `Les listes \`A\` et \`B\` décrivent $${n}$ ${qui} : les éléments de même indice concernent ${meme}. Dans \`A\`, ${dit(mA)}. Dans \`B\`, ${dit(mB)}.`, tete = [`A = ${liste(a)}`, `B = ${liste(b)}`];
if (tier === 4) return exo({
title: 'Compter dans un tableau croisé en Python', skill: 'Calculer une fréquence conditionnelle en Python', statement: `${intro}${code([...tete, 'c = 0', 'd = 0', `for i in range(${n}):`, `    if A[i] == ${u}:`, '        d = d + 1', `        if B[i] == ${v}:`, '            c = c + 1', 'print(c / d)'])}Quel nombre ce programme affiche-t-il ?\n\n*Donner un nombre décimal.*`, answer: txt(c / d),
hint1: 'Le programme a deux compteurs. Quelle condition fait augmenter chacun d\'eux ?', hint2: 'Le compteur `c` n\'augmente que si les deux conditions sont vraies, car le second test est à l\'intérieur du premier.',
solution: `Le compteur \`d\` augmente quand \`A[i]\` vaut $${u}$ (« ${mA[u]} »), aux indices ${ligne(rangsD)} : $d = ${d}$.\n\nParmi ces indices, \`B[i]\` vaut $${v}$ (« ${mB[v]} ») pour ${ligne(rangs)} : $c = ${c}$.\n\nLe programme affiche $\\dfrac{${c}}{${d}} = ${nb(c / d)}$ : c'est la fréquence conditionnelle de « ${mB[v]} » parmi les ${qui} « ${mA[u]} ».`
});
return exo({
title: 'Compter dans un tableau croisé en Python', skill: 'Compter les individus qui vérifient deux critères', statement: `${intro}${code([...tete, 'c = 0', `for i in range(${n}):`, `    if A[i] == ${u} and B[i] == ${v}:`, '        c = c + 1', 'print(c)'])}Quel nombre ce programme affiche-t-il ?`, answer: String(c),
hint1: 'Le mot `and` signifie que les deux conditions doivent être vraies pour le même indice.', hint2: `Repère d'abord les indices où \`A\` contient $${u}$, puis regarde la liste \`B\` à ces indices.`,
solution: `Le compteur augmente quand les deux conditions sont vraies pour le même indice.\n\nC'est le cas pour ${rangs.length > 1 ? 'les indices' : 'l\'indice'} ${ligne(rangs)} : le programme affiche $${c}$. C'est la case « ${mA[u]} » et « ${mB[v]} » du tableau croisé.`
});
};
return tire(tier, { 1: [modifier], 2: [modifier, tableau], 3: [filtrer, deuxListes], 4: [deuxListes] });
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
const liste = G.atelier.liste;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const ordre = G.atelier.ordre;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const barres = G.atelierFigures.barres;
const somme = (l) => l.reduce((s, x) => s + x, 0);
const suite = (a, b, n, pas = 1) => tire([...Array(b - a + 1).keys()], n).map((k) => pas * (a + k));
const py = (...l) => programme(l, 'python');
const crochets = (l) => `[${l.join(', ')}]`, co = (s) => `\`${s}\``, de = (s) => (/^[aeéh]/.test(s) ? 'd\'' : 'de ') + s, et = (l) => liste(l.map((x) => `$${x}$`));
const test = (x, op, s) => ({ '>': x > s, '>=': x >= s, '<': x < s, '<=': x <= s, '%': x % 2 === 0 }[op]);
const BORD = { '>': '>=', '>=': '>', '<': '<=', '<=': '<' };
const auBord = (op, s, fin = 'Vérifie chaque valeur.') => `Avec \`${op}\`, une valeur égale à $${s}$ ${/=/.test(op) ? 'compte aussi' : 'ne compte pas'}. ${fin}`;
const VRAIS = 'Écris « vrai » ou « faux » sous chaque valeur de la liste, puis compte les « vrai ».';
const suivi = (l, a, f) => l.reduce((S, x) => [...S, f(S[S.length - 1], x)], [a]);
const tours = (x, s, l, S) => tableau([['Tour', co(x), co(s)], ...S.map((v, i) => [i || 'départ', i ? l[i - 1] : '', v > 999 ? `$${nb(v)}$` : v])]);
const prevues = (bon, l, doute) => {
const vu = { [String(bon).replace(/[$\s]/g, '').replace('{,}', ',')]: {} };
return l.filter((x) => x && x[0] !== undefined && !Number.isNaN(x[0])).map(([a, m]) => ({ a: typeof a === 'number' ? rep(Math.round(a * 1e4) / 1e4) : a, m })).filter((x) => {
const y = typeof x.a === 'string' && vu[x.a];
if (y && doute && y.m !== x.m) y.m = doute;
return !y && (vu[x.a] = x);
});
};
const entiers = (s) => (s.match(/\d+/g) || []).map(Number);
const code = (s) => ((s.match(/```python\n([\s\S]*?)```/) || [])[1] || '').trim().split('\n');
const valeur = (e, v) => e.replace(/^-/, '0 - ').split(/ (?=[+-] )/).reduce((s, x) => {
const [, moins, t] = x.match(/^([+-] )?(.*)$/), p = t.split(' * ').reduce((y, f) => { const [b, k = 1] = f.split(' ** '); return y * Math.pow(b in v ? v[b] : Number(b), k); }, 1);
return moins === '- ' ? s - p : s + p;
}, 0);
const etats = (P) => P.reduce((r, l) => {
const x = (r[r.length - 1] || []).slice(), m = entiers(l);
if (/^L = \[\d/.test(l)) return [m];
if (/\.pop/.test(l)) x.splice(m[0], 1); else if (/\.insert/.test(l)) x.splice(m[0], 0, m[1]); else if (/ if x >= /.test(l)) return [...r, x.filter((y) => y >= m[0])]; else return r;
return [...r, x];
}, []);
const LOTS = [
['F', 'le montant de chaque facture du mois, en euros', 'factures', 'montant', '', '€', 4, 30, 10, [100, 150, 200]], ['C', 'la masse de chaque colis d\'une livraison, en kg', 'colis', 'masse', 'e', 'kg', 2, 40, 1, [15, 20, 25]],
['A', 'la durée de chaque appel reçu par un standard, en minutes', 'appels', 'durée', 'e', 'minutes', 1, 20, 1, [5, 8, 10]], ['T', 'la distance de chaque trajet d\'une ambulance, en km', 'trajets', 'distance', 'e', 'km', 2, 60, 1, [20, 30]],
['M', 'la masse de chaque comprimé d\'un échantillon, en mg', 'comprimés', 'masse', 'e', 'mg', 490, 510, 1, [495, 500, 505]]
];
const lot = (n) => {
const [F, quoi, noms, nom, e, u, v0, v1, pas, S] = pick(LOTS), s = pick(S), le = e ? 'la' : 'le', plus = `de plus de $${s}$ ${u}`, garde = (y) => y.filter((x) => x > s);
const l = cherche(() => suite(v0, v1, n, pas), (y) => garde(y).length > 1 && garde(y).length < n - 1), b = garde(l), tour = `for x in ${F}:`, si = `    if x > ${s}:`, un = '        r = r + 1';
const fin = (i) => { const S = suivi(l, i > 3 ? l[0] : 0, (r, x) => [r + (x > s), r + (x > s), x > s ? r + x : r, r + x, Math.max(r, x), Math.min(r, x)][i]); return `${tours('x', 'r', l, S)}Le programme affiche $${nb(S[n])}${i % 2 && i < 4 ? ` \\div ${n} = ${nb(S[n] / n)}` : ''}$.`; };
return { noms, u, s, l, b, fin, donnee: `${F} = ${crochets(l)}`, dit: `La liste \`${F}\` contient ${quoi}`, buts: [
[`le **nombre** ${de(noms)} ${plus}`, b.length, '`r` augmente de $1$ à chaque valeur retenue', 'r = 0', tour, si, un, 'print(r)'],
[`la **proportion** ${de(noms)} ${plus}`, b.length / n, '`r` compte les valeurs retenues, puis le programme divise `r` par le nombre total de valeurs', 'r = 0', tour, si, un, `print(r / len(${F}))`],
[`${le} **${nom} total${e}** des ${noms} ${plus}`, somme(b), '`r` augmente de `x` à chaque valeur retenue', 'r = 0', tour, si, '        r = r + x', 'print(r)'],
[`${le} **${nom} moyen${e && 'ne'}** des ${noms}`, somme(l) / n, '`r` additionne toutes les valeurs, puis le programme divise `r` par leur nombre', 'r = 0', tour, '    r = r + x', `print(r / len(${F}))`],
[`${le} **plus grand${e} ${nom}**`, Math.max(...l), '`r` part de la première valeur, puis change chaque fois que `x` est plus grand', `r = ${F}[0]`, tour, '    if x > r:', '        r = x', 'print(r)'],
[`${le} **plus petit${e} ${nom}**`, Math.min(...l), '`r` part de la première valeur, puis change chaque fois que `x` est plus petit', `r = ${F}[0]`, tour, '    if x < r:', '        r = x', 'print(r)']
] };
};
const CONDITIONS = [
() => { const c = 10 * rnd(2, 6), e = rnd(1, 3), a = c - e, b = c + e; return [`Une pièce est acceptée si son diamètre \`d\`, en mm, est compris entre $${a}$ et $${b}$, **bornes comprises**.`, `d = ${a}`, `d >= ${a} and d <= ${b}`,
[[`d >= ${a} or d <= ${b}`, `Toutes les pièces seraient acceptées : une pièce de $${b + 40}$ mm vérifie déjà la première condition.`], [`d > ${a} and d < ${b}`, `Une pièce de $${a}$ mm serait refusée. Relis la règle : que dit-elle des bornes ?`], [`d <= ${a} and d >= ${b}`, `Un même diamètre ne peut pas être plus petit que $${a}$ et plus grand que $${b}$. Vérifie le sens des signes.`]],
'Les deux conditions doivent être vraies en même temps : on écrit `and`. Les bornes sont comprises : on écrit `>=` et `<=`.']; },
() => { const a = pick([12, 16, 18, 26]), b = pick([60, 62, 65]); return [`Un musée accorde un tarif réduit aux moins de $${a}$ ans et aux plus de $${b}$ ans. La variable \`a\` contient l'âge d'un visiteur.`, `a = ${a}`, `a < ${a} or a > ${b}`,
[[`a < ${a} and a > ${b}`, `Personne n'a à la fois moins de $${a}$ ans et plus de $${b}$ ans. Le « et » de la phrase réunit ici deux groupes.`], [`a > ${a} and a < ${b}`, 'Ce sont les visiteurs qui paient le plein tarif : la condition est inversée.'], [`a <= ${a} or a >= ${b}`, `À $${a}$ ans, on n'a plus « moins de $${a}$ ans » : ce visiteur paie le plein tarif.`]],
'Un visiteur a droit au tarif réduit dans un cas **ou** dans l\'autre : on écrit `or`. « Moins de » et « plus de » sont des inégalités strictes.']; },
() => { const m = 10 * rnd(4, 15); return [`Un magasin accorde une remise aux clients qui ont la carte de fidélité et dont les achats **dépassent** $${m}$ €. La variable \`carte\` vaut \`'oui'\` ou \`'non'\`, et \`m\` est le montant des achats.`, `m = ${m}`, `carte == 'oui' and m > ${m}`,
[[`carte == 'oui' or m > ${m}`, 'Un client sans carte aurait la remise pour un gros achat. Il faut remplir les deux conditions.'], [`carte == 'oui' and m >= ${m}`, `Des achats de $${m}$ € exactement donneraient droit à la remise. Ils ne dépassent pas encore ce montant.`], [`carte = 'oui' and m > ${m}`, 'Un seul signe `=` range une valeur dans la variable. Pour comparer, on en écrit deux.']],
'Les deux conditions doivent être vraies en même temps : on écrit `and`. Pour tester une égalité, on écrit deux signes : `==`.']; }
];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1T2(q) {
const P = code(q.statement), t = P.join('\n'), N = entiers(t), L = entiers((t.match(/\[([\d,\s]*)\]/) || [])[1] || ''), n = L.length, r = Number(String(q.answer).replace(/[$\s]/g, '').replace(/\{,\}|,/, '.')), k = Number((t.match(/print\(L\[(\d+)\]\)/) || [])[1]);
const E = (...l) => prevues(q.answer, l), D = (doute, ...l) => prevues(q.answer, [...l, q.options && [/./, doute]], doute);
switch (q.title) {
case 'Longueur d\'une liste':
return D('Compte les valeurs une par une, de gauche à droite.', [n - 1, 'C\'est le nombre de virgules, et aussi le dernier indice. `len(L)` donne le nombre de valeurs.'], [n + 1, 'Il y en a une de trop : compte les valeurs une par une, de gauche à droite.'],
[L[n - 1], 'C\'est la dernière valeur de la liste. `len(L)` ne lit pas les valeurs : il les compte.']);
case 'Élément d\'une liste': case 'Indice dans une liste':
return D('Écris les indices sous la liste, en partant de $0$.', [L[k - 1], 'Tu as compté les indices à partir de $1$. La première valeur a l\'indice $0$.'], [L[k + 1], 'C\'est la valeur suivante. Écris les indices sous la liste, en partant de $0$.'],
[k, `$${k}$ est l'indice écrit entre crochets. On demande la valeur rangée à cette place.`], [L[n - 1], 'C\'est la dernière valeur de la liste. Repère l\'indice demandé en partant de $0$.']);
case 'Dernier élément d\'une liste':
return D('À partir de la fin, les indices sont $-1$, $-2$, $-3$…', [L[0], 'C\'est la première valeur, `L[0]`. Un indice négatif compte à partir de la fin.'], [L[n - 2], 'C\'est l\'avant-dernière valeur, `L[-2]`. À partir de la fin, les indices sont $-1$, $-2$, $-3$…'],
[n, 'C\'est le nombre de valeurs. On demande la valeur placée à la fin de la liste.']);
case 'Affectations successives': {
const x = q.statement.match(/variable `(\w)`/)[1], y = x === 'a' ? 'b' : 'a', v = {}, d = {};
P.forEach((l) => { const [w, e] = l.split(' = '); v[w] = valeur(e, v); if (!(w in d)) d[w] = v[w]; });
return D('Fais un tableau : une colonne pour `a`, une pour `b`, une ligne par instruction. Une seule valeur change à chaque ligne.', [v[y], `C'est la valeur finale de \`${y}\`. On demande celle de \`${x}\`.`], [d[x], `C'est la valeur de départ de \`${x}\`. Elle change ensuite : suis les lignes une par une.`],
...(P.length === 3 ? [[15, 'Tu as multiplié `a`. La dernière ligne multiplie `b`, calculé juste avant.'], [17, 'Tu as multiplié avant d\'ajouter. Python exécute les lignes dans l\'ordre : `b` d\'abord.']] : []));
}
case 'Boucle bornée': {
const [s, m, p] = N, tours = `\`range(${m})\` donne $${m}$ valeurs, de $0$ à $${m - 1}$.`;
return D(`\`s\` part de $${s}$, puis augmente de $${p}$ à chaque tour. ${tours}`, [s + (m - 1) * p, `Il manque un tour. ${tours}`], [s + (m + 1) * p, `Il y a un tour de trop. ${tours}`], [m * p, 'Tu as oublié la valeur de départ de `s`, écrite avant la boucle.'],
[s + p, 'C\'est la valeur de `s` après un seul tour. La ligne décalée est répétée à chaque tour.']);
}
case 'Somme des premiers entiers': {
const m = N[2];
return E([r - m + 1, `Il manque le dernier nombre : \`range(1, ${m})\` va jusqu'à $${m - 1}$.`], [r + m, `Tu as ajouté aussi $${m}$. La borne de droite de \`range\` est exclue.`],
[m, 'C\'est la borne écrite dans `range`. `s` contient une somme.'], [m - 1, 'C\'est le nombre de tours, et le dernier nombre ajouté. `s` contient la somme de tous ces nombres.']);
}
case 'Doublements successifs': {
const m = N[1], double = '`p` double à chaque tour : il vaut $1$, puis $2$, puis $4$, puis $8$…';
return D(double, [2 * m, `C'est $2 \\times ${m}$. Ici, ${double}`], [1 + 2 * m, `Tu as ajouté $2$ à chaque tour. Ici, ${double}`], [r / 2, `Il manque un doublement : \`range(${m})\` fait $${m}$ tours.`],
[2 * r, 'Il y a un doublement de trop : `p` vaut $1$ au départ, et non $2$.']);
}
case 'Supprimer ou insérer un élément dans une liste': {
const S = etats(P), F = S[S.length - 1];
return D('Écris la nouvelle liste après chaque ligne, puis compte les indices, en partant de $0$.', [S[0][k], 'Tu as lu la liste de départ. Écris la nouvelle liste après chaque ligne, puis compte les indices.'], S.length > 2 && [S[1][k], 'Tu as oublié la dernière modification de la liste, juste avant `print`.'],
[F[k - 1], 'Tu as compté les indices à partir de $1$. La première valeur a l\'indice $0$.'], [F[k + 1], 'C\'est la valeur suivante. Écris les indices sous la liste, en partant de $0$.']);
}
case 'Moyenne des éléments d\'une liste':
return D('Refais la somme des notes, puis divise-la par le nombre de notes.', [somme(L), 'C\'est la somme des notes. La dernière ligne la divise par `len(notes)`.'], [somme(L) / 3, 'Tu as divisé par $3$, le dernier indice. `len(notes)` donne le nombre de notes.']);
case 'Accumulateur produit':
return D('`p` part de $1$, puis chaque valeur sert une seule fois.', [somme(L), 'Tu as additionné. Dans la boucle, `p = p * x` multiplie par chaque valeur.'], [r / L[0], 'Il manque un facteur : `x` prend aussi la première valeur de la liste.'],
[r * L[0], 'Un facteur est compté deux fois. `p` part de $1$, puis chaque valeur sert une seule fois.']);
case 'Accumulateur somme':
return D('`s` part de $0$, puis on ajoute chaque valeur `x`, une seule fois.', [r - L[n - 1], 'Il manque la dernière valeur : `for x in L` parcourt la liste jusqu\'au bout.'], [n, 'C\'est le nombre de valeurs. Ici, on ajoute chaque valeur `x`, et non $1$.'],
[r + L[0], 'La première valeur est comptée deux fois : `s` part de $0$.'], [L[n - 1], 'C\'est la dernière valeur lue. `s` garde aussi tout ce qui a été ajouté avant.']);
case 'Compteur dans une boucle': case 'Compteur conditionnel': {
const [, op, s] = t.match(/if x (\S+) (\d+)/), oui = L.filter((x) => test(x, op, s));
return D(VRAIS, [n - oui.length, 'Tu as compté les valeurs qui ne vérifient pas la condition. Relis le test écrit après `if`.'], [n, 'C\'est le nombre total de valeurs. Le compteur n\'augmente que si la condition est vraie.'],
BORD[op] && [L.filter((x) => test(x, BORD[op], s)).length, auBord(op, s)], [somme(oui), 'Tu as additionné les valeurs. Un compteur ajoute seulement $1$ à chaque fois.']);
}
case 'Liste construite par ajouts': case 'Liste en compréhension': {
if (!t) return E(['`[3, 5, 7, 9]`', 'Tu es parti de $k = 1$. `range(4)` commence à $0$.'], ['`[1, 3, 5, 7, 9]`', 'Il y a une valeur de trop : `range(4)` s\'arrête à $3$.'], ['`[0, 2, 4, 6]`', 'Tu as calculé $2k$. Il reste à ajouter $1$ à chaque valeur.']);
const e = t.match(/(?:append\(|= \[)(.+?)(?:\)| for)/)[1], f = (i) => valeur(e, { i }), carre = /\*\*/.test(e), m = entiers(t.match(/range\(\d+/)[0])[0];
return D(`Remplace \`i\` par $${k}$ dans \`${e}\` : tu obtiens la valeur d'indice $${k}$.`, [f(k - 1), 'Tu as compté les indices à partir de $1$. La première valeur de la liste est obtenue pour $i = 0$.'], [f(k + 1), `Ce nombre est obtenu pour $i = ${k + 1}$. On demande \`L[${k}]\`, obtenu pour $i = ${k}$.`],
[f(m - 1), `C'est la dernière valeur de la liste. On demande celle d'indice $${k}$.`], [f(k) - (carre ? k * k - 2 * k : f(0)), carre ? '`i ** 2` est le carré de `i`, et non son double.' : `Tu as oublié d'ajouter $${f(0)}$ après la multiplication.`]);
}
case 'Accumulateur de somme':
return E([14, 'Tu t\'es arrêté à $k = 3$. `range(1, 5)` donne $1$, $2$, $3$ et $4$.'], [55, 'Tu es allé jusqu\'à $k = 5$. La borne de droite de `range` est exclue.'], [10, 'Tu as additionné les valeurs de `k`. Ici, on ajoute leurs carrés, `k * k`.']);
case 'Trouver l\'erreur : accumulateur':
return E(...[1, 2, 3].map((i) => [i, i < r ? 'La ligne 1 est juste : au premier tour, `s` part de sa valeur de départ.' : `La ligne ${i} est fausse aussi, mais ce n'est pas la première. Que vaut \`s\` avant chaque tour ?`]));
case 'Corriger l\'erreur : accumulateur':
return D('Refais un tableau, avec une ligne par tour. Que vaut `s` avant chaque tour ?', [entiers(q.statement.split('Ligne 3')[1])[2], 'C\'est le nombre écrit à la fin du travail, où l\'erreur est restée. Refais un tableau, avec une ligne par tour.'], [somme(L), 'Tu as oublié la valeur de départ de `s`, écrite avant la boucle.'],
[r - L[2], 'C\'est la valeur de `s` après le deuxième tour. Il reste un tour à faire.']);
case 'Compter dans un tableau croisé en Python': {
if (/\[\[/.test(t)) {
const M = P[0].split('], [').map(entiers), enLigne = /\[j\]/.test(P[3]), sens = enLigne ? 'ligne' : 'colonne', i = entiers(P[3])[0], ligne = (a) => (M[a] ? somme(M[a]) : undefined), col = (a) => somme(M.map((l) => l[a]));
return E([enLigne ? col(i) : ligne(i), `Tu as additionné une ${enLigne ? 'colonne' : 'ligne'}. Ici, l'indice de ${sens} est fixe : on additionne les cases d'une même ${sens}.`],
[ligne(0) + ligne(1), 'Tu as additionné toutes les cases. Un seul indice change dans la boucle, l\'autre reste fixe.'], i && [enLigne ? ligne(i - 1) : col(i - 1), 'Les lignes et les colonnes se numérotent à partir de $0$.']);
}
const [A, B] = P.map((l) => l.match(/"[^"]*"|\d/g)), [u, v] = t.match(/== ("[^"]*"|\d)/g).map((x) => x.slice(3)), a = A.filter((x) => x === u).length, b = B.filter((x) => x === v).length, m = A.length, deux = A.filter((x, i) => x === u && B[i] === v).length;
const et2 = 'Avec `and`, les deux conditions doivent être vraies pour le même indice.', une = `Tu as regardé une seule condition. ${et2}`;
return /c \/ d/.test(t)
? E([deux, 'C\'est la valeur de `c`. Le programme affiche le quotient `c / d`.'], [deux / m, 'Tu as divisé par le nombre total. Ici, on divise par `d` : seuls ceux qui vérifient la première condition comptent.'], [a / m, 'C\'est `d` divisé par le nombre total. Le programme affiche le quotient `c / d`.'])
: D(et2, [a, une], [b, une], [a + b - deux, 'Tu as compté dès qu\'une condition est vraie : c\'est le sens de `or`, et non de `and`.']);
}
case 'Seuil d\'une suite arithmétique': case 'Seuil d\'une suite géométrique': case 'Boucle de seuil': {
const S = N[2]; let u = N[0]; for (let i = 0; i < r; i++) u = /\+ \d+\n/.test(t.replace('n + 1', '')) ? u + N[3] : /1\.1/.test(t) ? u * 1.1 : u * N[3];
return E([r - 1, `Après ce nombre de tours, \`u\` est encore plus petit que $${nb(S)}$ : la boucle continue.`], [r + 1, 'Il y a un tour de trop : la condition était déjà fausse, la boucle s\'est arrêtée avant.'],
[u, 'C\'est la valeur finale de `u`. Le programme affiche `n`, le nombre de tours.'], [10, 'Tu as ajouté $10$ € chaque année. Ici, on multiplie chaque fois la nouvelle somme par $1{,}1$.'].slice(0, /1\.1/.test(t) ? 2 : 0));
}
case 'Appeler une fonction': {
const x = Number(q.statement.match(/f\((-?\d+)\)/)[1]), e = P[1].replace('return', '').trim();
return D('Calcule chaque terme séparément, avec son signe, puis additionne les trois résultats.', [valeur(e.replace('x ** 2', '2 * x'), { x }), '`x ** 2` est le carré de `x`, et non son double.'],
[r - 2 * valeur(e.match(/^.*?x \*\* 2/)[0], { x }), 'Vérifie le signe du premier terme : un carré est positif, puis on le multiplie par le coefficient, avec son signe.']);
}
case 'Fonction avec un test': {
const [s, p1, , p2] = N, m = Number(q.statement.match(/prix\((\d+)\)/)[1]);
return E([m * p1, `Tu as payé toutes les affiches au premier tarif. Il ne vaut que pour les $${s}$ premières.`], [m * p2, `Tu as payé toutes les affiches au second tarif. Il ne vaut qu'au-delà de $${s}$ affiches.`],
[s * p1 + m * p2, `Les $${s}$ premières affiches sont payées deux fois : le second tarif ne vaut que pour les suivantes.`]);
}
case 'Fonction et boucle': {
const m = Number(q.statement.match(/g\((\d+)\)/)[1]);
return E([r - m * m, 'Il manque le dernier carré : `range(1, n + 1)` va jusqu\'à `n`.'], [m * (m + 1) / 2, 'Tu as additionné les entiers. La fonction additionne leurs carrés, `i ** 2`.'],
[r + (m + 1) ** 2, 'Il y a un carré de trop : la borne de droite de `range` est exclue.'], [m * m, 'C\'est le dernier carré ajouté. `s` garde aussi les précédents.']);
}
case 'Compléter un accumulateur': {
const [a, , d] = P[1].split(' '), x = P[2].split(' ')[1];
return E([/\+ 1/, 'Cette ligne ajoute $1$ à chaque tour : elle compte les valeurs au lieu de les additionner.'], [/\+ 2/, `\`2 * ${x}\` est le double de \`${x}\`, et non son carré.`], d === '1' && [co(`${a} = ${a} + ${x}`), 'Cette ligne additionne les valeurs. On veut leur produit.'],
[new RegExp(`^.${x} =`), `Cette ligne modifie \`${x}\`, et non \`${a}\` : le programme afficherait $${d}$.`], [/./, `Cette ligne efface l'ancienne valeur de \`${a}\` : à la fin, il ne reste que le dernier tour.`]);
}
case 'Compléter un compteur': {
const s = entiers(q.statement.match(/à \$\d+/)[0])[0];
return E([/if c/, 'Cette condition porte sur le compteur. On teste la valeur `x` lue dans la liste.'], [/while/, 'Avec `while`, la boucle ne s\'arrêterait jamais, car `x` ne change pas. On teste chaque valeur une seule fois.'],
...Object.keys(BORD).map((op) => [co(`if x ${op} ${s}:`), auBord(op, s, 'Relis la consigne : faut-il la compter ?')]));
}
case 'Compléter une construction de liste': {
const i = P[1].split(' ')[1];
return E([/^`L =/, '`L` serait remplacée par un nombre à chaque tour. On veut ajouter une valeur à la liste.'], [/L\[/, '`L` est vide au départ : `L[0]` n\'existe pas encore, et Python s\'arrête avec une erreur.'],
...q.options.filter((o, j) => j !== q.correctIndex && !/L\[|=/.test(o)).map((o) => { const e = o.match(/\((.*)\)/)[1]; return [o, `Avec \`${e}\`, la liste commencerait par ${et([0, 1, 2].map((v) => valeur(e, { [i]: v })))}. Compare avec la liste voulue.`]; }));
}
case 'Fonction et accumulateur de produit':
return E([10, 'C\'est $2 \\times 5$. Ici, `p` est multiplié par $2$ à chaque tour.'], [16, 'Il manque un tour : `range(5)` fait cinq tours, pour `k` de $0$ à $4$.'], [64, 'Il y a un tour de trop : `range(5)` s\'arrête à $4$.']);
case 'Fréquence d\'un succès simulé': {
const c = somme(L);
return E([c, 'C\'est le nombre de succès. Le programme le divise par `len(R)`.'], [(n - c) / n, 'C\'est la fréquence des échecs. Le compteur augmente quand `x` vaut $1$.'], [c / (n - c), 'Tu as divisé par le nombre d\'échecs. Une fréquence se calcule sur toutes les répétitions.']);
}
case 'Comparer deux croissances':
return E([r - 1, 'Après ce nombre de tours, `v` est encore plus petit que `u` : la boucle continue.'], [r + 1, 'Il y a un tour de trop : la condition était déjà fausse, la boucle s\'est arrêtée avant.'], [N[1] * N[4] ** r, 'C\'est la valeur finale de `v`. Le programme affiche `n`, le nombre de tours.']);
case 'Corriger une boucle bornée':
return E([/s = 1/, 'La somme augmenterait de $1$. Compare avec l\'écart entre les deux résultats.'], [/s \+ 1/, 'On compterait les tours, au lieu d\'additionner les entiers.'],
...q.options.filter((o) => /par `r/.test(o)).map((o) => { const [a, b] = entiers(o.split('par')[1]); return [o, `\`range(${a}, ${b})\` additionne les entiers de $${a}$ à $${b - 1}$. Relis la consigne.`]; }));
case 'Corriger une initialisation': {
const a = co(P[P.length - 1].slice(6, -1));
return E([/^Placer `print/, `Le programme afficherait un nombre à chaque tour, mais ${a} repartirait toujours de la même valeur.`], [/^Placer/, `${a} reprendrait cette valeur à chaque tour : ce qui a été calculé avant serait perdu.`], [/= x`$/, 'Il ne resterait que la dernière valeur lue : rien ne serait gardé des tours précédents.'],
[/\+ x`$/, 'Cette ligne additionnerait les valeurs. On veut leur produit.'], [/\+ 1`$/, 'Cette ligne compterait les valeurs au lieu de les additionner.'], [/x </, 'Le programme garderait la plus petite valeur. Relis la consigne.'],
[/100/, `Aucune valeur de la liste n'est plus grande que $100$ : ${a} ne changerait jamais.`], [/./, `${a} serait encore remis à la même valeur à chaque tour : ce qui a été calculé avant serait perdu.`]);
}
case 'Corriger une condition d\'arrêt':
return E([/while u >/, 'La condition serait fausse dès le départ : la boucle ne ferait aucun tour.'], [/u = \d/, 'La suite ne commencerait plus par le bon terme. Que se passe-t-il quand `u` est égal au seuil ?'], [/u = u/, 'Le pas de la suite ne serait plus le bon. Que se passe-t-il quand `u` est égal au seuil ?']);
case 'Simulation de Bernoulli':
return E([0.7, 'C\'est à peu près la fréquence des échecs. Le compteur augmente quand le test est vrai.'], [300, 'C\'est à peu près la valeur de `c`, le nombre de succès. Le programme affiche `c / 1000`.'], [3, 'Une fréquence est toujours comprise entre $0$ et $1$.']);
default: return [];
}
},
familles_1T2() {
return {
1: [
() => {
const [intro, s, x, d0, d1, v0, v1, signe] = pick([
['Un magasin a DEP sacs de terreau. Quatre clients en achètent.', 'stock', 'v', 60, 95, 3, 15, -1], ['Le matin, une caisse contient DEP €. Quatre clients paient en espèces.', 'caisse', 'm', 40, 90, 5, 40, 1],
['Le compteur d\'une camionnette indique DEP km. Elle fait quatre trajets.', 'km', 'd', 210, 480, 6, 45, 1], ['Un bécher contient DEP mL d\'eau. On y verse quatre fois une solution.', 'volume', 'v', 20, 60, 2, 12, 1],
['Un laboratoire a DEP paires de gants. Quatre équipes se servent.', 'gants', 'g', 80, 120, 4, 18, -1]]);
const dep = rnd(d0, d1), l = suite(v0, v1, 4), S = suivi(l, dep, (r, y) => r + signe * y), k = rnd(2, 4), op = signe > 0 ? '+' : '-';
return exo({
title: 'Compléter un tableau d\'exécution', skill: 'Suivre une boucle tour par tour',
statement: `${intro.replace('DEP', `$${dep}$`)}${py(`${s} = ${dep}`, `for ${x} in ${crochets(l)}:`, `    ${s} = ${s} ${op} ${x}`)}${tours(x, s, l, S.map((v, i) => (i === k ? '$\\mathbf{?}$' : v)))}Quel nombre remplace le point d'interrogation ?`, answer: String(S[k]),
hint1: `À chaque tour, Python part de la valeur de \`${s}\` écrite sur la ligne du dessus.`, hint2: `Au tour ${k}, \`${s}\` vaut d'abord $${S[k - 1]}$, et \`${x}\` vaut $${l[k - 1]}$.`,
solution: `Au tour ${k}, on part de la ligne du dessus : \`${s}\` vaut $${S[k - 1]}$. La boucle ${signe > 0 ? 'ajoute' : 'retire'} la valeur de \`${x}\`, ici $${l[k - 1]}$.\n\n$$${S[k - 1]} ${op} ${l[k - 1]} = ${S[k]}$$${k < 4 ? `\n\nOn contrôle avec la ligne suivante : $${S[k]} ${op} ${l[k]} = ${S[k + 1]}$.` : ''}`,
fautes: prevues(S[k], [[dep + signe * l[k - 1], 'Tu es reparti de la valeur de départ. À chaque tour, on part de la ligne du dessus.'], [S[k - 1] - signe * l[k - 1], `Tu as ${signe > 0 ? 'soustrait' : 'ajouté'}. Relis le signe écrit dans la boucle.`],
[l[k - 1], `C'est la valeur de \`${x}\` à ce tour. La dernière colonne donne \`${s}\`.`], [S[k - 1], `C'est la valeur d'avant ce tour. Il reste à calculer \`${s} ${op} ${x}\`.`]], 'Pars de la ligne du dessus, puis applique le signe écrit dans la boucle.')
});
},
() => {
const [intro, mot, a0, a1, e0, e1] = pick([['Un laboratoire imprime une étiquette par flacon.', 'Flacon', 101, 140, 12, 40], ['Un restaurant imprime un carton par table.', 'Table', 1, 1, 14, 35], ['Un hôtel imprime une carte par chambre.', 'Chambre', 201, 210, 11, 28], ['Une entreprise imprime un badge par visiteur.', 'Badge', 20, 60, 15, 45]]);
const a = rnd(a0, a1), m = rnd(e0, e1), b = a + m, nombre = rnd(0, 2) > 0, bon = nombre ? m : b - 1;
return exo({
title: 'Prévoir les affichages d\'une boucle', skill: 'Connaître les valeurs données par range', answer: String(bon),
statement: `${intro} Un programme affiche les textes à imprimer, un par ligne.${py(`for n in range(${a}, ${b}):`, `    print('${mot}', n)`)}${nombre ? '**Combien** de lignes ce programme affiche-t-il ?' : 'Quel numéro est écrit sur la **dernière** ligne affichée ?'}`,
hint1: 'La boucle commence à la borne de gauche. Va-t-elle jusqu\'à la borne de droite ?', hint2: 'Sur un exemple plus petit, `range(2, 5)` donne trois valeurs : $2$, $3$ et $4$.',
solution: `\`n\` prend les valeurs $${a}$, $${a + 1}$… jusqu'à $${b - 1}$, car la borne de droite, $${b}$, est exclue.\n\n${nombre ? `Le nombre de tours est la différence des deux bornes : $${b} - ${a} = ${m}$. Le programme affiche $${m}$ lignes.` : `La dernière ligne affichée est donc « ${mot} ${b - 1} ».`}`,
fautes: prevues(bon, nombre ? [[m + 1, `Il y en a une de trop : la boucle commence à $${a}$ et s'arrête juste avant $${b}$.`], [m - 1, `Il en manque : la boucle affiche aussi la première valeur, $${a}$.`], [b - 1, 'C\'est le dernier numéro affiché. On demande combien il y a de lignes.'], [b, `La boucle ne commence pas à $0$, mais à $${a}$.`]]
: [[b, 'La borne de droite de `range` est exclue : la boucle s\'arrête juste avant.'], [m, 'C\'est le nombre de lignes. On demande le dernier numéro.'], [b - 2, 'La boucle fait encore un tour : seule la borne de droite est exclue.']])
});
},
() => {
const [S, quoi, nom, v0, v1] = pick([['T', 'les températures relevées dans une étuve, en °C', 'température', 32, 41], ['N', 'les notes obtenues par un élève', 'note', 6, 19], ['M', 'les masses des échantillons d\'un laboratoire, en g', 'masse', 12, 60], ['D', 'les durées des livraisons du jour, en minutes', 'durée', 8, 45]]);
const n = rnd(4, 5), l = suite(v0, v1, n + 1), v = l.pop(), i = rnd(1, n - 2), r = ['deuxième', 'troisième', 'quatrième'][i - 1], f = l.slice();
const [dit, bon, faux, pourquoi] = pick([
() => { f[i] = v; return [`La **${r}** ${nom} est fausse : il fallait écrire $${v}$.`, `${S}[${i}] = ${v}`, [[`${S}[${i + 1}] = ${v}`, 'Les indices commencent à $0$ : cette instruction change la valeur suivante.'], [`${S}.insert(${i}, ${v})`, '`insert` ajoute une valeur et décale les autres. L\'ancienne valeur resterait dans la liste.'], [`${S}.append(${v})`, '`append` ajoute une valeur à la fin. Ici, on remplace une valeur déjà présente.']], 'une affectation change seulement cette valeur']; },
() => { f.push(v); return [`On veut ajouter une nouvelle ${nom} **à la fin** : $${v}$.`, `${S}.append(${v})`, [[`${S}[${n}] = ${v}`, `Python affiche une erreur : l'indice $${n}$ n'existe pas encore dans la liste.`], [`${S} = ${v}`, `La liste serait perdue : \`${S}\` ne contiendrait plus qu'un nombre.`], [`${S}.insert(0, ${v})`, 'La valeur serait placée au début : l\'indice $0$ est celui de la première case.']]]; },
() => { f.splice(i, 1); return [`La **${r}** ${nom} est fausse : on veut l'enlever.`, `${S}.pop(${i})`, [[`${S}.pop(${i + 1})`, 'Les indices commencent à $0$ : cette instruction retire la valeur suivante.'], [`${S}[${i}] = 0`, 'La case resterait dans la liste, avec la valeur $0$. On veut l\'enlever.'], [`${S}.pop(${l[i]})`, 'Entre les parenthèses de `pop`, on écrit un indice, et non la valeur à retirer.']], '`pop` retire cette valeur et resserre la liste']; },
() => { f.splice(i, 0, v); return [`On a oublié une ${nom}, $${v}$ : elle doit être en **${r}** position.`, `${S}.insert(${i}, ${v})`, [[`${S}.insert(${i + 1}, ${v})`, 'Les indices commencent à $0$ : la valeur serait placée un rang trop loin.'], [`${S}[${i}] = ${v}`, 'La valeur déjà présente à cette place serait remplacée, donc perdue.'], [`${S}.append(${v})`, '`append` place toujours la valeur à la fin de la liste.']], '`insert` y place la valeur et décale les suivantes']; }
])();
return qcm({
title: 'Choisir l\'instruction qui modifie une liste', skill: 'Modifier une liste', statement: `La liste \`${S}\` contient ${quoi}.${py(`${S} = ${crochets(l)}`)}${dit}\n\nQuelle instruction faut-il écrire ?`, bon: co(bon), faux: faux.map(([x, m]) => [co(x), m]),
hint1: 'Veux-tu remplacer une valeur, en ajouter une ou en enlever une ? À quelle place ?', hint2: pourquoi ? `La première valeur a l'indice $0$ et la ${r} a l'indice $${i}$.` : 'La nouvelle valeur va à la fin : aucun indice n\'est utile.',
solution: `${pourquoi ? `La ${r} place a l'indice $${i}$ : ${pourquoi}.` : '`append` ajoute une valeur à la fin, sans toucher aux autres.'}\n\nAprès ${co(bon)}, la liste devient ${co(crochets(f))}.`
});
},
() => {
const [def, calcul, phrase, x, y, quoi] = pick([
() => { const j = rnd(2, 6), d = 50 * rnd(3, 12); return ['prix(jours, km)', `${pick([35, 40, 45])} * jours + 0.2 * km`, `On loue une camionnette. On roule $${d}$ km en $${j}$ jours.`, j, d, 'le prix de la location']; },
() => { const m = rnd(3, 18), V = pick([0.5, 0.2, 0.4, 0.8, 1.5]); return ['concentration(masse, volume)', 'masse / volume', `On prépare $${nb(V)}$ L de solution avec $${m}$ g de sel.`, m, V, 'la concentration, en g/L,']; },
() => { const m = rnd(52, 88), h = rnd(155, 188, [160, 170, 180]) / 100; return ['imc(masse, taille)', 'masse / taille ** 2', `Une personne mesure $${nb(h)}$ m et pèse $${m}$ kg.`, m, h, 'son indice de masse corporelle']; },
() => { const p = 5 * rnd(9, 30), t = pick([15, 20, 25, 30, 40]); return ['solde(prix, remise)', 'prix * (1 - remise / 100)', `On accorde une remise de $${t}\\,\\%$ sur un article à $${p}$ €.`, p, t, 'le prix à payer']; }
])(), [f, e1, e2] = def.split(/[(), ]+/);
return qcm({
title: 'Choisir le bon appel d\'une fonction', skill: 'Reconnaître les entrées d\'une fonction',
statement: `${phrase} Voici une fonction qui calcule ${quoi}${/,$/.test(quoi) ? ' de la solution' : ''}.${py(`def ${def}:`, `    return ${calcul}`)}Quel appel faut-il écrire ?`,
bon: co(`${f}(${x}, ${y})`), faux: [[co(`${f}(${y}, ${x})`), `Les deux valeurs sont échangées. La première entrée de la fonction est \`${e1}\`.`], [co(`${f}(${e1}, ${e2})`), `\`${e1}\` et \`${e2}\` sont les noms des entrées. Dans l'appel, on met des valeurs à leur place.`],
[co(`${f}(${x})`), `La fonction attend deux entrées. Il manque la valeur de \`${e2}\`.`]],
hint1: 'Lis la première ligne de la fonction : quelle entrée vient en premier ?', hint2: `La première entrée est \`${e1}\`, la deuxième est \`${e2}\`.`,
solution: `Les valeurs s'écrivent dans le même ordre que les entrées : d'abord \`${e1}\`, qui vaut $${nb(x)}$, puis \`${e2}\`, qui vaut $${nb(y)}$.\n\nL'appel est donc ${co(`${f}(${x}, ${y})`)}.`
});
}
],
2: [
() => {
const { noms, u, b, donnee, dit, buts } = lot(6), compte = rnd(0, 1) > 0, but = buts[compte ? 0 : 2], T = somme(b);
return qcm({
title: 'Compteur ou accumulateur ?', skill: 'Choisir entre compter et additionner',
statement: `${dit}. On veut afficher ${but[0]}.${py(donnee, ...but.slice(3, 6), '        ___', 'print(r)')}Quelle instruction faut-il écrire à la place de \`___\` ?`,
bon: compte ? '`r = r + 1`' : '`r = r + x`',
faux: [compte ? ['`r = r + x`', `Cette ligne additionne les valeurs : c'est un accumulateur. On cherche combien il y a ${de(noms)}.`] : ['`r = r + 1`', `Cette ligne ajoute $1$ à chaque fois : c'est un compteur. On cherche un total, en ${u}.`],
['`r = x`', '`r` serait remplacé à chaque fois : il ne resterait que la dernière valeur retenue.'], compte ? ['`r = 1`', '`r` vaudrait $1$ dès la première valeur retenue, puis ne changerait plus.'] : ['`x = x + r`', 'Cette ligne change `x`, et non `r` : le programme afficherait $0$.']],
hint1: 'Cherche-t-on combien il y a de valeurs, ou combien elles font en tout ?', hint2: `Un compteur vaut $1$, puis $2$, puis $3$… Un accumulateur vaut $${b[0]}$, puis $${b[0]} + ${b[1]} = ${nb(b[0] + b[1])}$…`,
solution: compte ? `On cherche un nombre ${de(noms)} : il faut un **compteur**, qui augmente de $1$ à chaque valeur retenue.\n\nLes valeurs retenues sont ${et(b)}. Le programme affiche $${b.length}$.` : `On cherche un total : il faut un **accumulateur**, qui augmente chaque fois de la valeur retenue, \`x\`.\n\n$$${b.join(' + ')} = ${nb(T)}$$\n\nLe programme affiche $${nb(T)}$.`
});
},
() => {
const [regle, limite, bon, faux, pourquoi] = pick(CONDITIONS)();
return qcm({
title: 'Traduire une condition en Python', skill: 'Écrire une condition avec and ou or', statement: `${regle}\n\nQuelle condition faut-il écrire après \`if\` ?`, bon: co(bon), faux: faux.map(([c, m]) => [co(c), m]),
hint1: 'Faut-il que les deux conditions soient vraies en même temps, ou une seule suffit-elle ?', hint2: `Essaie ensuite une valeur limite : que dit la règle pour \`${limite}\` ?`, solution: `${pourquoi}\n\nLa condition à écrire est :${py(bon)}`
});
},
() => {
const [R, quoi, noms, pas] = pick([['R', 'les recettes d\'une boulangerie, du lundi au vendredi, en euros', ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.'], 50], ['P', 'le nombre de pièces fabriquées chaque mois par un atelier', ['janv.', 'févr.', 'mars', 'avr.', 'mai'], 20], ['A', 'le nombre d\'analyses faites chaque jour par un laboratoire', ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.'], 5]]);
const v = suite(2, 9, 5, pas), compte = rnd(0, 1) > 0, op = pick(['>', '>=', '<']), s = v.slice().sort((x, y) => x - y)[rnd(1, 3)], combien = (o) => v.filter((x) => test(x, o, s)).length, a = rnd(1, 2), b = rnd(a + 2, 4), S = (i, j) => somme(v.slice(i, j)), bon = compte ? combien(op) : S(a, b);
return exo({
title: 'Un diagramme et un programme', skill: 'Suivre un programme sur des valeurs lues', answer: String(bon),
statement: `La liste \`${R}\` contient, dans l'ordre, les cinq valeurs de ce diagramme : ${quoi}.\n\n${barres({ noms, valeurs: v, pas })}${compte ? py('c = 0', `for x in ${R}:`, `    if x ${op} ${s}:`, '        c = c + 1', 'print(c)') : py('s = 0', `for i in range(${a}, ${b}):`, `    s = s + ${R}[i]`, 'print(s)')}Quel nombre ce programme affiche-t-il ?`,
hint1: 'Écris d\'abord la liste, en lisant la hauteur de chaque barre.', hint2: compte ? `Compare chaque valeur à $${s}$. Une valeur égale à $${s}$ compte-t-elle ?` : `\`${R}[0]\` est la première barre. Quelles valeurs prend \`i\` ?`,
solution: `On lit \`${R} = ${crochets(v)}\`.\n\n${compte ? `${bon > 1 ? `Les valeurs ${et(v.filter((x) => test(x, op, s)))} vérifient` : `Seule la valeur $${v.find((x) => test(x, op, s))}$ vérifie`} la condition \`x ${op} ${s}\`. Le compteur augmente de $1$ à chaque fois : le programme affiche $${bon}$.` : `\`i\` prend les valeurs ${et([...Array(b - a).keys()].map((i) => i + a))}. La première barre a l'indice $0$ : on additionne donc les barres ${liste(noms.slice(a, b).map((x) => `« ${x} »`))}.\n\n$$${v.slice(a, b).join(' + ')} = ${nb(bon)}$$`}`,
fautes: prevues(bon, compte ? [[combien(BORD[op]), auBord(op, s)], [5 - bon, 'Tu as compté les autres valeurs. Relis le sens de l\'inégalité.'], [somme(v.filter((x) => test(x, op, s))), 'Tu as additionné les valeurs. `c` augmente seulement de $1$ à chaque fois.']]
: [[S(a - 1, b - 1), `Tu as compté les barres à partir de $1$. \`${R}[0]\` est la première barre, et \`${R}[1]\` la deuxième.`], [S(a, b + 1), `Il y a une barre de trop : \`range(${a}, ${b})\` s'arrête juste avant $${b}$.`], [S(0, 5), 'Tu as additionné toutes les barres. Quelles valeurs prend `i` ?']], compte ? VRAIS : 'Écris la liste, puis les valeurs prises par `i` : quelles barres faut-il additionner ?')
});
},
() => {
const [intro, A, B, a, b] = pick([['Un bureau commande des fournitures. `Q` contient les quantités et `P` les prix, en euros.', 'Q', 'P', [2, 6], [3, 12, 1]], ['Un traiteur prépare un buffet. `N` contient le nombre de plateaux de chaque sorte et `P` leur prix, en euros.', 'N', 'P', [2, 6], [3, 7, 5]],
['Une entreprise paie trois intérimaires. `H` contient leurs heures de travail et `T` leur salaire horaire, en euros.', 'H', 'T', [3, 8], [13, 18, 1]], ['Un laboratoire remplit des flacons. `N` contient le nombre de flacons de chaque taille et `V` leur volume, en mL.', 'N', 'V', [2, 6], [2, 12, 10]]]);
const x = suite(...a, 3), y = suite(b[0], b[1], 3, b[2]), p = x.map((k, i) => k * y[i]), T = somme(p);
return exo({
title: 'Calculer un total avec deux listes', skill: 'Accumuler des produits', answer: String(T),
statement: `${intro}${py(`${A} = ${crochets(x)}`, `${B} = ${crochets(y)}`, 'total = 0', 'for i in range(3):', `    total = total + ${A}[i] * ${B}[i]`, 'print(total)')}Quel nombre ce programme affiche-t-il ?`,
hint1: 'À chaque tour, `i` désigne la même case dans les deux listes.', hint2: `Au premier tour, \`i\` vaut $0$ : \`total\` augmente de $${x[0]} \\times ${y[0]} = ${p[0]}$.`,
solution: `À chaque tour, on multiplie les deux valeurs de même indice, puis on ajoute le produit à \`total\`.${tableau([['`i`', 'produit', '`total`'], ...p.map((k, i) => [i, `$${x[i]} \\times ${y[i]} = ${k}$`, `$${nb(somme(p.slice(0, i + 1)))}$`])])}Le programme affiche $${nb(T)}$.`,
fautes: prevues(T, [[somme(x) * somme(y), 'Tu as multiplié les deux sommes. La boucle multiplie case par case, puis additionne les produits.'], [p[2], 'C\'est le dernier produit. `total` garde aussi les produits des tours précédents.'], [p[0] + p[1], 'Il manque un produit : `range(3)` donne $0$, $1$ et $2$.'], [somme(y), `Tu as additionné les valeurs de \`${B}\`. Chacune doit d'abord être multipliée par celle de \`${A}\`.`]], 'Fais une ligne par tour : calcule un produit, puis ajoute-le à `total`.')
});
}
],
3: [
() => {
const { l, fin, donnee, dit, buts } = lot(5), i = rnd(0, 5), bon = buts[i], trois = melange([bon, buts[i ^ 1], pick(buts.filter((b, j) => j >> 1 !== i >> 1 && b[1] !== bon[1]))]), P = prenoms(3), de3 = (b) => P[trois.indexOf(b)];
return qcm({
title: 'Quel programme répond à la question ?', skill: 'Choisir le programme adapté à une situation',
statement: `${dit}.${py(donnee)}On veut afficher ${bon[0]}. Trois élèves proposent un programme.\n\n${trois.map((b, k) => `**${P[k].nom}**${py(...b.slice(3))}`).join('')}Quel programme convient ?`,
bon: de3(bon).nom, faux: trois.filter((b) => b !== bon).map((b) => [de3(b).nom, `Avec cette liste, le programme ${de3(b).de} donne $${nb(b[1])}$ : c'est ${b[0]}.`]),
hint1: 'Cherche dans chaque programme la ligne qui modifie `r`. Regarde ensuite ce qui est affiché.', hint2: `Avec cette liste, il faut obtenir $${nb(bon[1])}$. Suis chaque programme sur les premières valeurs, $${l[0]}$ et $${l[1]}$.`,
solution: `Le programme ${de3(bon).de} convient. En effet, ${bon[2]}.${fin(i)}`
});
},
() => {
const { l, fin, donnee, dit, buts } = lot(5), i = rnd(0, 5), bon = buts[i], choix =(b) => b[0].replace(/\*\*/g, '').replace(/^l/, 'L');
return qcm({
title: 'À quoi sert ce programme ?', skill: 'Reconnaître ce que calcule un programme',
statement: `${dit}.${py(donnee, ...bon.slice(3))}Que représente le nombre affiché ?`, bon: choix(bon),
faux: [buts[i ^ 1], ...melange(buts.filter((b, j) => j >> 1 !== i >> 1))].filter((b) => b[1] !== bon[1]).map((b) => [choix(b), `Avec cette liste, on trouverait $${nb(b[1])}$. Suis le programme ligne par ligne : obtiens-tu ce nombre ?`]),
hint1: 'Regarde la ligne qui modifie `r`, puis ce qui est affiché à la fin.', hint2: `Fais un tableau, avec une ligne par tour : \`x\` vaut $${l[0]}$, puis $${l[1]}$, puis $${l[2]}$…`,
solution: `Dans ce programme, ${bon[2]}.${fin(i)} C'est ${bon[0]}.`
});
},
() => {
const c = rnd(0, 1) > 0, k = rnd(0, 4), but = (L) => L.buts[c ? 0 : 2], [{ l, s, donnee, dit, ...L }, lus, S, vu] = cherche(() => {
const L = lot(5), lus = k === 1 ? [0, 1, 2, 3, 4] : L.l, S = suivi(lus, k ? 0 : 1, (r, x) => ((k === 2 ? x < L.s : x > L.s) ? r + (c === (k === 3) ? x : 1) : r));
return [L, lus, S, k < 4 ? S[5] : L.l[4]];
}, ([L, , , v]) => v !== but(L)[1]), [phrase, bon, , ...P] = but(L);
const [faux, pourquoi] = [['r = 1', 'Avant la boucle, rien n\'a encore été ajouté : `r` doit valoir $0$.'], [`for x in range(len(${donnee[0]})):`, `\`x\` prend ici les indices $0$, $1$, $2$… et non les valeurs. Aucun indice ne dépasse $${s}$, donc \`r\` ne change jamais.`],
[`    if x < ${s}:`, 'Le signe est dans le mauvais sens : le programme garde les plus petites valeurs.'], [`        r = r + ${c ? 'x' : 1}`, c ? 'Cette ligne additionne les valeurs. Pour les compter, on ajoute $1$.' : 'Cette ligne compte les valeurs. Pour les additionner, on ajoute `x`.'],
['print(x)', '`x` contient la dernière valeur lue. Le résultat est dans `r`.']][k];
return exo({
title: 'Trouver la ligne à corriger', skill: 'Corriger un programme', answer: String(k + 1),
statement: `${dit}.${py(donnee)}Ce programme doit afficher ${phrase}, c'est-à-dire $${nb(bon)}$. Il affiche pourtant $${nb(vu)}$.${py(...P.map((x, i) => `${i + 1}  ${i === k ? faux : x}`))}Une seule ligne est fausse. Quel est son numéro ?`,
hint1: 'Fais un tableau, avec une ligne par tour. Quelle valeur de `x` ou de `r` n\'est pas celle qu\'on attend ?', hint2: `Au premier tour, \`x\` doit valoir $${l[0]}$, et cette valeur doit être ${l[0] > s ? 'retenue' : 'ignorée'}. Est-ce le cas ? Continue ainsi, tour par tour.`,
solution: `Voici ce que fait le programme tel qu'il est écrit.${tours('x', 'r', lus, S)}La ligne ${k + 1} est fausse. ${pourquoi}\n\nOn la remplace par :${py(P[k].trim())}Le programme affiche alors $${nb(bon)}$.`,
fautes: ['avant la boucle, `r` vaut bien $0$', '`x` prend bien chaque valeur de la liste', 'c\'est bien la condition demandée', 'elle ajoute bien ce qu\'il faut à chaque valeur retenue', 'elle affiche bien le résultat, une fois la boucle finie'].map((m, i) => ({ a: String(i + 1), m: `La ligne ${i + 1} est juste : ${m}. Vérifie les autres.` })).filter((x, i) => i !== k)
});
},
() => {
const { donnee, dit, buts } = lot(5), b = pick(buts), f = rnd(0, 1) > 0, P = b.slice(3);
return ordre({
titre: 'Remettre un programme dans l\'ordre', competence: 'Écrire un programme', code: true, sujet: `${dit}. ${f ? 'La fonction `calcule` renvoie' : 'Un programme affiche'} ${b[0]}, mais ses lignes ont été mélangées.`,
etapes: f ? [`def calcule(${donnee[0]}):`, ...P.map((x) => `    ${x.replace(/^print\((.*)\)$/, 'return $1')}`)] : P,
indice: 'Une ligne qui se termine par deux-points est toujours suivie d\'une ligne plus décalée.', retenir: `Dans ce programme, ${b[2]}.`
});
}
],
4: [
() => {
const [V, quoi, a, z, pas] = pick([['P', 'le prix d\'un baril de pétrole, relevé chaque mois, en dollars', 68, 84, 1], ['T', 'la température d\'une étuve, relevée chaque heure, en °C', 34, 43, 1], ['V', 'le nombre de ventes d\'un magasin, jour après jour', 12, 60, 1]]), n = rnd(7, 8), op = pick(['>', '<']);
const combien = (l, o) => l.slice(1).filter((x, i) => test(x, o, l[i])).length, l = cherche(() => suite(a, z, n, pas), (y) => combien(y, op) > 1 && combien(y, op) < n - 2), bon = combien(l, op), [mot, autre] = op === '>' ? ['hausses', 'baisses'] : ['baisses', 'hausses'];
return exo({
title: 'Comparer chaque valeur à la suivante', skill: 'Parcourir une liste par ses indices', answer: String(bon),
statement: `La liste \`${V}\` contient ${quoi}.${py(`${V} = ${crochets(l)}`, 'c = 0', `for i in range(len(${V}) - 1):`, `    if ${V}[i + 1] ${op} ${V}[i]:`, '        c = c + 1', 'print(c)')}Quel nombre ce programme affiche-t-il ?`,
hint1: 'Que compare la condition : une valeur et un nombre fixe, ou deux valeurs voisines ?', hint2: `Au premier tour, \`i\` vaut $0$ : on compare \`${V}[1]\`, qui vaut $${l[1]}$, à \`${V}[0]\`, qui vaut $${l[0]}$.`,
solution: `La condition compare deux valeurs voisines. Le programme compte donc les **${mot}**.${tableau([['`i`', 'condition', '`c`'], ...l.slice(1).map((x, i) => [i, `$${x} ${op} ${l[i]}$ : ${test(x, op, l[i]) ? '**vrai**' : 'faux'}`, combien(l.slice(0, i + 2), op)])])}Il affiche $${bon}$.\n\nLa boucle fait \`len(${V}) - 1\` tours, car la dernière valeur n'a pas de suivante.`,
fautes: prevues(bon, [[n - 1 - bon, `Tu as compté les ${autre}. Relis le sens du signe dans la condition.`], [n - 1, 'C\'est le nombre de tours. Le compteur n\'augmente que si la condition est vraie.'], [l.filter((x) => test(x, op, l[0])).length, 'Tu as comparé chaque valeur à la première. La condition compare deux valeurs voisines.'], [n, 'C\'est le nombre de valeurs de la liste. Le compteur n\'augmente que si la condition est vraie.']], 'Écris « vrai » ou « faux » à chaque tour : la condition compare deux valeurs voisines.')
});
},
() => {
const { l, b, s, donnee, dit, buts } = lot(5), v = s + pick([-4, 4]), egal = l.includes(s);
const P = cherche(() => {
const [x, y, z, w] = [0, 0, 0, 0].map(() => rnd(0, 1) > 0);
return [
{ t: 'Si on remplace `>` par `>=`, l\'affichage ne change pas.', v: !egal, p: egal ? `La valeur $${s}$ est dans la liste : elle serait comptée en plus.` : `Aucune valeur de la liste n'est égale à $${s}$ : les deux conditions gardent les mêmes valeurs.` },
{ t: `Si on ajoute la valeur $${v}$ à la liste, l'affichage augmente de $1$.`, v: v > s, p: `$${v}$ ${v > s ? 'est' : 'n\'est pas'} plus grand que $${s}$ : cette valeur ${v > s ? 'est comptée' : 'n\'est pas comptée'}.` },
...tire([
{ t: `Si on range la liste dans l'ordre croissant, l'affichage ${x ? 'ne change pas' : 'change'}.`, v: x, p: 'Chaque valeur est encore lue une fois : le compteur ne dépend pas de l\'ordre des valeurs.' },
{ t: `Si on déplace \`r = 0\` au début de la boucle, ${y ? 'le programme affiche $0$ ou $1$' : 'l\'affichage ne change pas'}.`, v: y, p: '`r` reviendrait à $0$ à chaque tour. À la fin, il ne tiendrait compte que de la dernière valeur.' },
{ t: `Si on décale \`print(r)\` pour le placer dans la boucle, ${z ? '$5$ nombres s\'affichent' : 'un seul nombre s\'affiche'}.`, v: z, p: 'La boucle fait $5$ tours : il y aurait un affichage à chaque tour.' },
{ t: `Si on remplace \`r + 1\` par \`r + x\`, on obtient la ${w ? 'somme' : 'moyenne'} des valeurs de plus de $${s}$.`, v: w, p: 'Chaque valeur retenue serait ajoutée à `r` : on obtiendrait leur somme. Pour une moyenne, il faudrait encore diviser.' }
], 3)
];
}, (p) => p.some((k) => k.v) && p.some((k) => !k.v));
return multi({
titre: 'Prévoir l\'effet d\'une modification', competence: 'Raisonner sur un programme', propositions: P, sujet: `${dit}.${py(donnee, ...buts[0].slice(3))}Ce programme affiche $${b.length}$. On imagine **une seule** modification à la fois.`,
indice: 'Pour chaque modification, demande-toi ce que vaut `r` à la fin de chaque tour.', indice2: `Une valeur de la liste est-elle égale à $${s}$ ? Combien de tours la boucle fait-elle ?`
});
},
() => {
const [intro, quoi, noms, p] = pick([['Une machine remplit des flacons. Chacun est mal rempli', 'flacons mal remplis', 'flacons', 0.04], ['Chaque client d\'une boutique paie en espèces', 'clients qui paient en espèces', 'clients', 0.3], ['Chaque appel reçu par un standard reste sans réponse', 'appels sans réponse', 'appels', 0.12], ['Chaque donneur de sang est du groupe O', 'donneurs du groupe O', 'donneurs', 0.43]]);
const N = pick([500, 1000, 2000]), q = Math.round(100 * (1 - p)) / 100, P = [
[`\`r\` compte les ${quoi}.`, `\`r\` compte tous les ${noms}.`, '`r` augmente seulement quand la condition est vraie.'], ['Deux exécutions peuvent afficher deux nombres différents.', `Le programme affiche toujours $${nb(p)}$.`, 'Les nombres tirés au hasard changent à chaque exécution, donc la fréquence aussi.'],
['Le nombre affiché est compris entre $0$ et $1$.', `Le nombre affiché est en général proche de $${nb(Math.round(N * p))}$.`, 'On affiche une fréquence : `r` divisé par le nombre d\'essais, que `r` ne dépasse jamais.', `On affiche une fréquence, en général proche de $${nb(p)}$. C'est \`r\` qui est proche de $${nb(Math.round(N * p))}$.`],
[`Avec la condition \`random() > ${q}\`, on simule la même situation.`, `Avec la condition \`random() > ${p}\`, on simule la même situation.`, `La condition \`random() > ${q}\` est vraie avec la probabilité $1 - ${nb(q)} = ${nb(p)}$.`, `La condition \`random() > ${p}\` est vraie avec la probabilité $1 - ${nb(p)} = ${nb(q)}$.`],
[`Pour simuler $${nb(5000)}$ ${noms}, il faut changer deux lignes.`, `Pour simuler $${nb(5000)}$ ${noms}, il faut changer seulement la ligne \`for\`.`, `Le nombre ${de(noms)} est écrit dans \`range\`, puis dans le calcul de la fréquence.`]
];
const vrais = cherche(() => P.map(() => rnd(0, 1) > 0), (y) => y.includes(true) && y.includes(false));
return multi({
titre: 'Juger un programme de simulation', competence: 'Interpréter une simulation', sujet: `${intro} avec la probabilité $${nb(p)}$.${py('from random import random', 'r = 0', `for k in range(${N}):`, `    if random() < ${p}:`, '        r = r + 1', `print(r / ${N})`)}`,
propositions: P.map(([a, f, m, g], i) => ({ t: vrais[i] ? a : f, v: vrais[i], p: vrais[i] ? m : g || m })), indice: 'Que contient `r` à la fin de la boucle ? Et que fait-on de `r` à la dernière ligne ?', indice2: '`random()` donne un nombre au hasard entre $0$ et $1$. Quelle part de ces nombres vérifie la condition ?'
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1T2"] = "dd48ce";
