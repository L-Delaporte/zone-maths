// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js, js/familles/2N5.js : ne pas modifier.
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
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_2N5_pct(x, d = 2) {
return `${this.dec(x, d)}\\,\\%`;
},
_2N5_evo(x, d = 2) {
const r = Math.sign(x) * Math.round(Math.abs(x) * 10 ** d) / 10 ** d;
if (r === 0) return 'Aucune évolution';
return r > 0 ? `Une hausse de $${this._2N5_pct(r, d)}$` : `Une baisse de $${this._2N5_pct(-r, d)}$`;
},
_2N5_verb(t) {
return t > 0 ? `augmente de $${this._2N5_pct(t)}$` : `diminue de $${this._2N5_pct(-t)}$`;
},
_2N5_rate(v, lo, hi) {
let t = 0;
let guard = 0;
while ((t === 0 || (v * t) % 100 !== 0) && guard < 500) { t = this.randInt(lo, hi); guard++; }
return t === 0 || (v * t) % 100 !== 0 ? (lo < 0 ? -50 : 50) : t;
},
_2N5_int(x) {
const [i, d] = this.dec(x, 2).split('{,}');
const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
return d ? `${g}{,}${d}` : g;
},
_2N5_CTX: [
{ s: 'Le prix d\'un vélo', u: ' €', q: ' (en euros)', vd: [150, 200, 250, 300, 400, 500, 800, 1200], down: 30, up: 30 },
{ s: 'Le loyer mensuel d\'un appartement', u: ' €', q: ' (en euros)', vd: [400, 500, 600, 800, 1000, 1200], down: 10, up: 20 },
{ s: 'Le prix d\'un abonnement annuel de transport', u: ' €', q: ' (en euros)', vd: [200, 240, 250, 300, 400, 500], down: 15, up: 25 },
{ s: 'La consommation d\'eau annuelle d\'une famille', f: true, u: ' m³', q: ' (en m³)', vd: [80, 120, 150, 160, 200, 240], down: 30, up: 30 },
{ s: 'Le nombre annuel de visiteurs d\'un musée', u: '', q: '', vd: [2000, 4000, 5000, 8000, 12000, 20000, 25000, 40000, 50000], down: 40, up: 50 },
{ s: 'Le nombre d\'adhérents d\'un club sportif', u: '', q: '', vd: [40, 50, 60, 80, 120, 150, 200, 240, 250, 300, 400], down: 40, up: 60 },
{ s: 'La production annuelle d\'une usine', f: true, u: ' tonnes', q: ' (en tonnes)', vd: [200, 400, 500, 800, 1200, 2000, 2500, 4000], down: 40, up: 40 },
{ s: 'Le chiffre d\'affaires mensuel d\'une boutique', u: ' €', q: ' (en euros)', vd: [5000, 8000, 12000, 20000, 25000, 40000, 50000], down: 40, up: 60 },
{ s: 'Le cours d\'une action', u: ' €', q: ' (en euros)', vd: [20, 25, 40, 50, 60, 80, 120, 150, 250], down: 50, up: 60 },
{ s: 'Le nombre d\'abonnés d\'une chaîne vidéo', u: '', q: '', vd: [400, 500, 800, 1200, 2000, 4000, 5000, 8000], down: 60, up: 200 },
{ s: 'Le nombre de téléchargements mensuels d\'une application', u: '', q: '', vd: [800, 1200, 2000, 4000, 5000, 8000, 12000, 20000], down: 95, up: 200 },
{ s: 'Le nombre de visiteurs mensuels d\'un site internet', u: '', q: '', vd: [1200, 2000, 4000, 5000, 8000, 12000, 20000, 40000], down: 95, up: 200 }
],
_2N5_PROP: [
['élèves d\'un lycée', 'ont participé au cross'], ['adhérents d\'une association sportive', 'pratiquent la natation'],
['salariés d\'une entreprise', 'viennent travailler en voiture'], ['spectateurs d\'un festival', 'ont moins de 25 ans'],
['habitants d\'un village', 'ont répondu à une enquête']],
_2N5_PP: [
['des élèves d\'un lycée sont en filière générale', 'd\'entre eux suivent la spécialité physique-chimie', 'élèves du lycée suivent cette spécialité'],
['des salariés d\'une entreprise sont cadres', 'des cadres sont des femmes', 'salariés sont des femmes cadres'],
['des adhérents d\'un club pratiquent la compétition', 'des compétiteurs ont moins de 18 ans', 'adhérents sont des compétiteurs de moins de 18 ans'],
['des foyers d\'une ville possèdent une voiture', 'de ces foyers possèdent une voiture électrique', 'foyers de la ville possèdent une voiture électrique']],
_2N5_pick(...rates) {
const lo = Math.min(0, ...rates);
const hi = Math.max(0, ...rates);
return this.randChoice(this._2N5_CTX.filter((c) => c.down >= -lo && c.up >= hi));
},
gen_2N5(tier) {
const T = '2N5';
const xq = this._lyX('2N5', tier, [1, 1, 2, 1][tier - 1]);
if (xq) return xq;
const I = (n) => this._2N5_int(n);
const D = (x) => this.dec(x, 2);
const P = (x, d) => this._2N5_pct(x, d);
const EV = (x, d) => this._2N5_evo(x, d);
const TX = 'Saisir le taux en pourcentage, sans le symbole %, précédé du signe « - » pour une baisse (par exemple -12,5).';
const PC = 'Saisir le pourcentage sans le symbole % (par exemple 12,5).';
const R2 = (x) => this._xd(Math.sign(x) * Math.round(Math.abs(x) * 100) / 100, 2);
if (tier === 1) {
const kind = this.randInt(0, 2);
if (kind === 0) {
const up = Math.random() < 0.5;
const t = up ? this.randInt(1, 120) : this.randInt(1, 95);
const s = up ? t : -t;
const cm = 1 + s / 100;
const what = this._2N5_pick(s).s;
return this.makeMcq(T, 1, 'Coefficient multiplicateur',
'Associer un taux d\'évolution à son coefficient multiplicateur',
`${what} ${this._2N5_verb(s)} en un an. Par quel nombre cette grandeur est-elle multipliée ?`,
`$${this.dec(cm)}$`,
[`$${this.dec(t / 100)}$`, `$${this.dec(1 - s / 100)}$`, `$${this.dec(t < 10 ? 1 + s / 10 : 1 + s / 1000)}$`, `$${this.dec(t)}$`],
up ? 'Une hausse de $p\\,\\%$ revient à multiplier par $1 + \\frac{p}{100}$.' : 'Une baisse de $p\\,\\%$ revient à multiplier par $1 - \\frac{p}{100}$.',
`Écris $${P(t)}$ en écriture décimale, puis ${up ? 'ajoute ce nombre à' : 'retranche ce nombre de'} $1$.`,
`$${t} \\div 100 = ${this.dec(t / 100)}$ : le taux d'évolution vaut $t = ${this.dec(s / 100)}$, donc le coefficient multiplicateur est $CM = 1 + t = 1 ${up ? '+' : '-'} ${this.dec(t / 100)} = ${this.dec(cm)}$.`
);
}
if (kind === 1) {
let s = 0;
while (s === 0) s = this.randInt(-90, 160);
const cm = 1 + s / 100;
const c = this._2N5_pick(s);
return this._xa([String(s), TX], T, 1, 'Taux à partir du coefficient',
'Retrouver le taux d\'évolution à partir du coefficient multiplicateur',
`En un an, ${c.s.charAt(0).toLowerCase() + c.s.slice(1)} a été multiplié${c.f ? 'e' : ''} par $${this.dec(cm)}$. Quelle évolution cette grandeur a-t-elle subie ?`,
EV(s),
[s > 100 ? '' : EV(-s), EV(100 * cm), EV(Math.abs(s) < 10 ? 10 * s : s / 10), EV(s > 0 ? s - 100 : -100 * cm)],
'Le coefficient multiplicateur vaut $CM = 1 + t$.',
`Calcule $t = CM - 1 = ${this.dec(cm)} - 1$.`,
`$t = CM - 1 = ${this.dec(cm)} - 1 = ${this.dec(s / 100)}$, soit ${s > 0 ? 'une hausse' : 'une baisse'} de $${P(Math.abs(s))}$.`
);
}
const N = this.randChoice([200, 250, 400, 500, 600, 800, 1000, 1200, 1250, 1500, 2000, 2500]);
let k = this.randInt(2, 95);
while ((k * N) % 100 !== 0) k = this.randInt(2, 95);
const nA = (k * N) / 100;
const ctx = this.randChoice(this._2N5_PROP);
if (Math.random() < 0.5) {
return this._xa([String(k), PC], T, 1, 'Calcul d\'une proportion',
'Calculer la proportion d\'une sous-population',
`Parmi les $${I(N)}$ ${ctx[0]}, $${I(nA)}$ ${ctx[1]}. Quelle est la proportion, en pourcentage, de ceux qui ${ctx[1]} ?`,
`$${P(k)}$`,
[`$${P(100 - k)}$`, `$${P(N / nA, 2)}$`, `$${P(nA / 10)}$`, `$${P(k / 10)}$`],
'La proportion est $p = \\frac{n_A}{n_E}$.',
`Divise $${I(nA)}$ par $${I(N)}$, puis multiplie par $100$.`,
`$p = ${I(nA)} \\div ${I(N)} = ${this.dec(k / 100)}$ et $${this.dec(k / 100)} \\times 100 = ${k}$, soit $${P(k)}$.`
);
}
return this.makeMcq(T, 1, 'Effectif à partir d\'une proportion',
'Calculer un effectif connaissant une proportion',
`Parmi les $${I(N)}$ ${ctx[0]}, $${P(k)}$ ${ctx[1]}. Combien sont-ils ?`,
`$${I(nA)}$`,
[`$${I(N - nA)}$`, `$${I(N / k)}$`, `$${I(N + nA)}$`, `$${I(k * N / 1000)}$`],
'L\'effectif est $n_A = p \\times n_E$.',
`Calcule $${this.dec(k / 100)} \\times ${I(N)}$.`,
`$n_A = ${this.dec(k / 100)} \\times ${I(N)} = ${I(nA)}$.`
);
}
if (tier === 2) {
const kind = this.randInt(0, 2);
const c = this.randChoice(this._2N5_CTX);
const VD = this.randChoice(c.vd);
const t = this._2N5_rate(VD, -Math.min(c.down, 60), Math.min(c.up, 80));
const VA = (VD * (100 + t)) / 100;
const what = c.s;
const VAL = 'Saisir le nombre, sans unité.';
if (kind === 0) {
const sg = (x) => (x > 0 ? '+' : '-') + P(Math.abs(x));
return this._xa([String(t), TX], T, 2, 'Taux d\'évolution',
'Calculer un taux d\'évolution entre deux valeurs',
`${what} passe de $${I(VD)}$ à $${I(VA)}$${c.u} en un an. Quel est le taux d'évolution ?`,
`$${sg(t)}$`,
[`$${sg(-t)}$`, `$${sg(Math.round(((VA - VD) / VA) * 10000) / 100)}$`, `$${sg(VA - VD >= -100 && VA - VD <= 300 ? VA - VD : t / 10)}$`, `$${sg(100 + t)}$`],
'Le taux d\'évolution est $t = \\frac{V_A - V_D}{V_D}$.',
`Ici $V_D = ${I(VD)}$ et $V_A - V_D = ${I(VA - VD)}$.`,
`$t = \\frac{${I(VA)} - ${I(VD)}}{${I(VD)}} = \\frac{${I(VA - VD)}}{${I(VD)}} = ${this.dec(t / 100)}$, soit $${sg(t)}$ : ${t > 0 ? 'une hausse' : 'une baisse'} de $${P(Math.abs(t))}$.`
);
}
if (kind === 1) {
return this._xa([String(VA), VAL], T, 2, 'Valeur après évolution',
'Appliquer un taux d\'évolution à une valeur',
`${what} valait $${I(VD)}$${c.u}, puis ${this._2N5_verb(t).replace('augmente', 'a augmenté').replace('diminue', 'a diminué')} en un an. Quelle est sa nouvelle valeur${c.q} ?`,
`$${I(VA)}$`,
[`$${I(VD + t)}$`, `$${I((VD * Math.abs(t)) / 100)}$`, `$${I((VD * (100 - t)) / 100)}$`, `$${I(VD * (1 + t / 10))}$`],
'On multiplie la valeur de départ par le coefficient $CM = 1 + t$.',
`$CM = ${this.dec(1 + t / 100)}$.`,
`$V_A = ${I(VD)} \\times ${this.dec(1 + t / 100)} = ${I(VA)}$${c.u}.`
);
}
return this._xa([String(VD), VAL], T, 2, 'Valeur avant évolution',
'Retrouver une valeur initiale en divisant par le coefficient multiplicateur',
`Après avoir ${t > 0 ? 'augmenté' : 'diminué'} de $${P(Math.abs(t))}$ en un an, ${what.charAt(0).toLowerCase() + what.slice(1)} vaut $${I(VA)}$${c.u}. Quelle était sa valeur initiale${c.q} ?`,
`$${I(VD)}$`,
[`$${I((VA * (100 - t)) / 100)}$`, `$${I((VA * (100 + t)) / 100)}$`, `$${I(VA - t)}$`, `$${I(VA + t)}$`],
'On a $V_A = V_D \\times CM$, donc $V_D = \\frac{V_A}{CM}$.',
`$CM = ${this.dec(1 + t / 100)}$ : divise $${I(VA)}$ par ce coefficient.`,
`$V_D = \\frac{${I(VA)}}{${this.dec(1 + t / 100)}} = ${I(VD)}$${c.u}. Appliquer le taux opposé ($${I(VA)} \\times ${this.dec(1 - t / 100)}$) serait une erreur.`
);
}
if (tier === 3) {
if (Math.random() < 0.55) {
let t1 = 0; let t2 = 0;
while (t1 === 0 || t2 === 0 || (100 + t1) * (100 + t2) === 10000) {
t1 = this.randInt(-12, 16) * 5;
t2 = this.randInt(-12, 16) * 5;
if (Math.random() < 0.4) t2 = this.randInt(-40, 60);
}
const tg = ((100 + t1) * (100 + t2) - 10000) / 100;
const what = this._2N5_pick(t1, t2, Math.min(tg, 200)).s;
const cm1 = this.dec(1 + t1 / 100); const cm2 = this.dec(1 + t2 / 100);
return this._xa([R2(tg), TX], T, 3, 'Évolutions successives',
'Calculer le taux global de deux évolutions successives',
`${what} ${this._2N5_verb(t1)} une première année, puis ${this._2N5_verb(t2)} l'année suivante. Quelle est l'évolution globale sur les deux années ?`,
EV(tg),
[EV(t1 + t2), EV(tg > 100 ? 100 + tg : -tg), EV(t1 + t2 - (t1 * t2) / 100), EV(t1 + t2 ? t1 * t2 / 100 : t1)],
'On multiplie les coefficients multiplicateurs (les pourcentages ne s\'additionnent pas).',
`$CM_1 = ${cm1}$ et $CM_2 = ${cm2}$.`,
`$CM = ${cm1} \\times ${cm2} = ${this.dec(1 + tg / 100, 6)}$, donc $t = CM - 1 = ${this.dec(tg / 100, 6)}$ : ${tg > 0 ? 'une hausse' : 'une baisse'} globale de $${P(Math.abs(tg))}$.`
);
}
const p1 = this.randInt(6, 16) * 5;
const p2 = this.randInt(1, 10) * 5;
const ctx = this.randChoice(this._2N5_PP);
const p = (p1 * p2) / 100;
return this._xa([R2(p), PC], T, 3, 'Proportion de proportion',
'Calculer une proportion de proportion',
`$${P(p1)}$ ${ctx[0]} et $${P(p2)}$ ${ctx[1]}. Quelle proportion des ${ctx[2]} ?`,
`$${P(p)}$`,
[`$${P(p1 + p2)}$`, `$${P(Math.abs(p1 - p2))}$`, `$${P((p1 + p2) / 2)}$`, `$${P(100 - p)}$`],
'Une proportion d\'une proportion se calcule par un produit.',
`Calcule $${this.dec(p2 / 100)} \\times ${this.dec(p1 / 100)}$.`,
`$p = ${this.dec(p2 / 100)} \\times ${this.dec(p1 / 100)} = ${this.dec(p / 100)}$, soit $${P(p)}$.`
);
}
const kind = this.randInt(0, 2);
if (kind === 0) {
let t = 0;
while (t === 0) t = this.randInt(-80, 150);
const tr = (100 / (100 + t) - 1) * 100;
const what = this._2N5_pick(t).s;
const exact = this.isDecimal(tr, 2);
return this._xa([R2(tr), TX], T, 4, 'Évolution réciproque',
'Déterminer le taux d\'évolution réciproque',
`${what} ${this._2N5_verb(t)} en un an. Quelle évolution permettrait de revenir à la valeur initiale${exact ? '' : ' (taux arrondi à $0{,}01\\,\\%$ près)'} ?`,
EV(tr),
[t > 100 ? '' : EV(-t), EV(tr >= 100 ? 100 + t : -tr), EV(t >= 50 ? 100 - t : (-t / (100 - t)) * 100), EV(100 + tr)],
'Le coefficient réciproque est l\'inverse du coefficient multiplicateur.',
`$CM = ${this.dec(1 + t / 100)}$, donc $CM' = \\frac{1}{${this.dec(1 + t / 100)}}$.`,
`$CM' = \\frac{1}{${this.dec(1 + t / 100)}} ${exact ? '=' : '\\approx'} ${this.dec(1 + tr / 100, 6)}$, donc $t' = CM' - 1 ${exact ? '=' : '\\approx'} ${this.dec(tr / 100, 6)}$ : ${tr > 0 ? 'une hausse' : 'une baisse'} de $${P(Math.abs(tr))}$${exact ? '' : ' environ'}.`
);
}
if (kind === 1) {
const t = this.randChoice([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15]) * (Math.random() < 0.7 ? 1 : -1);
const n = this.randInt(2, 6);
const cm = 1 + t / 100;
const tg = (cm ** n - 1) * 100;
const ex = this.isDecimal(cm ** n, 6);
const what = this._2N5_pick(t, tg).s;
return this._xa([R2(tg), TX], T, 4, 'Évolutions identiques répétées',
'Calculer le taux global de plusieurs évolutions identiques',
`${what} ${this._2N5_verb(t)} chaque année pendant $${n}$ ans. Quelle est l'évolution globale sur ces $${n}$ années (taux arrondi à $0{,}01\\,\\%$ près) ?`,
EV(tg),
[EV(n * t), EV((cm ** (n - 1) - 1) * 100), EV((cm ** (n + 1) - 1) * 100), tg > 100 ? '' : EV(-tg)],
`$${n}$ évolutions de même coefficient $CM$ donnent le coefficient global $CM^{${n}}$.`,
`$CM = ${this.dec(cm)}$ ; calcule $${this.dec(cm)}^{${n}}$.`,
`$CM_{\\text{global}} = ${this.dec(cm)}^{${n}} ${ex ? '=' : '\\approx'} ${this.dec(cm ** n, 6)}$, donc $t ${ex ? '=' : '\\approx'} ${this.dec(tg / 100, 6)}$ : ${tg > 0 ? 'une hausse' : 'une baisse'} ${ex ? 'de' : 'd\'environ'} $${P(Math.abs(tg))}$ (et non $${P(Math.abs(n * t))}$).`
);
}
let t1 = 0; let t2 = 0;
while (t1 === 0 || t2 === 0 || (100 + t1) * (100 + t2) === 10000) {
t1 = this.randInt(-8, 12) * 5;
t2 = this.randInt(-8, 12) * 5;
}
const tg = ((100 + t1) * (100 + t2) - 10000) / 100;
const what = this._2N5_pick(t1, t2, tg).s;
return this._xa([String(t2), TX], T, 4, 'Second taux d\'évolution',
'Déterminer un taux connaissant le taux global',
`${what} ${this._2N5_verb(t1)} une première année. Sur les deux années, l'évolution globale est ${tg > 0 ? 'une hausse' : 'une baisse'} de $${P(Math.abs(tg))}$. Quelle a été l'évolution la deuxième année ?`,
EV(t2),
[EV(tg - t1), EV(-t2), EV(t1 - tg), EV(tg + t1)],
'Le coefficient global est le produit des coefficients : $CM = CM_1 \\times CM_2$.',
`$CM_2 = \\frac{CM}{CM_1} = \\frac{${this.dec(1 + tg / 100, 6)}}{${this.dec(1 + t1 / 100)}}$.`,
`$CM = ${this.dec(1 + tg / 100, 6)}$ et $CM_1 = ${this.dec(1 + t1 / 100)}$, donc $CM_2 = \\frac{${this.dec(1 + tg / 100, 6)}}{${this.dec(1 + t1 / 100)}} = ${this.dec(1 + t2 / 100)}$ : ${t2 > 0 ? 'une hausse' : 'une baisse'} de $${P(Math.abs(t2))}$.`
);
},
_x2N5init() {
let ctx; let t1; let t2; let V0; let Vf;
for (let g = 0; g < 500 && Vf === undefined; g++) {
t1 = 5 * this.randNonZero(-8, 8);
t2 = 5 * this.randNonZero(-8, 8);
const ok = this._2N5_CTX.filter((c) => c.down >= Math.max(0, -t1, -t2) && c.up >= Math.max(0, t1, t2));
if (!ok.length) continue;
ctx = this.randChoice(ok);
V0 = this.randChoice(ctx.vd);
const Nn = V0 * (100 + t1) * (100 + t2);
if (Nn % (ctx.u === '' ? 10000 : 100) !== 0) continue;
Vf = Nn / 10000;
}
if (Vf === undefined) { ctx = this._2N5_CTX[0]; t1 = 20; t2 = -10; V0 = 200; Vf = 216; }
const c1 = (100 + t1) / 100; const c2 = (100 + t2) / 100; const cm = ((100 + t1) * (100 + t2)) / 10000;
const D = (x) => this.dec(x, 4);
return this.makeExact('2N5', 3, 'Valeur initiale après deux évolutions',
'Retrouver une valeur de départ à partir du coefficient multiplicateur global',
`${ctx.s} ${this._2N5_verb(t1)} une première année, puis ${this._2N5_verb(t2)} l'année suivante. ${ctx.f ? 'Elle' : 'Il'} vaut alors $${this._2N5_int(Vf)}$${ctx.u}. Quelle était sa valeur au départ${ctx.q} ?`,
String(V0),
'Le coefficient multiplicateur global est le produit des deux coefficients ; on retrouve la valeur de départ en divisant la valeur finale par ce coefficient global.',
`$CM_1 = ${D(c1)}$ et $CM_2 = ${D(c2)}$.`,
`$CM = CM_1 \\times CM_2 = ${D(c1)} \\times ${D(c2)} = ${D(cm)}$. Si $V_0$ est la valeur de départ, $V_0 \\times ${D(cm)} = ${this._2N5_int(Vf)}$, donc $V_0 = ${this._2N5_int(Vf)} \\div ${D(cm)} = ${this._2N5_int(V0)}$.`,
{ instruction: 'Saisir un nombre entier.' });
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2N5': { 3: ['_x2N5init'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2N5() {
const a = pick([10, 20, 30, 40, 50]), b = pick([10, 20, 30, 40].filter((t) => t !== a)), k = r4((1 + a / 100) * (1 - b / 100));
const s = a - b;
return {
type: 'relations', sujet: 'évolutions successives', intro: `Un prix augmente de $${a}\\,\\%$, puis baisse de $${b}\\,\\%$. ${nom()} cherche le coefficient multiplicateur global $k$.`, fausse: 3, v: { k },
lignes: [{ t: `La hausse correspond au coefficient $1 + ${fr(a, 100)} = ${dec(1 + a / 100)}$.`, c: `1+${a}/100 = ${1 + a / 100}` }, { t: `La baisse correspond au coefficient $1 - ${fr(b, 100)} = ${dec(1 - b / 100)}$.`, c: `1-${b}/100 = ${1 - b / 100}` }, { t: `Au total, l'évolution est de $${a}\\,\\% - ${b}\\,\\% = ${s}\\,\\%$, donc $k = ${dec(1 + s / 100)}$.`, c: `k = ${1 + s / 100}` }],
pourquoi: 'La baisse s\'applique au prix **déjà augmenté** : les pourcentages ne se soustraient pas, les coefficients se multiplient.',
correction: `$k = ${dec(1 + a / 100)} \\times ${dec(1 - b / 100)} = ${dec(k)}$.`,
demande: 'Combien vaut $k$ ?', reponse: txt(k), cible: 'k',
indice: 'Essaie avec un prix de départ de $100$ €.', indice2: 'Sur quel prix la baisse est-elle calculée ?'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const comparer = (o) => ({
type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
answer: o.answer, hint1: o.indice1, hint2: o.indice2,
solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
});
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_2N5(tier) {
if (tier > 3) return null;
const h = pick([10, 20, 25, 30, 50]), b = pick([10, 20, 30, 40]), prix = pick([100, 200, 400, 500]), i = prix * (100 + h) / 100, c = (100 + h) * (100 - b) / 10000, f = prix * (100 + h) * (100 - b) / 10000;
return comparer({
sujet: `Un prix de $${prix}$ € augmente de $${h}\\,\\%$, puis baisse de $${b}\\,\\%$.`,
lea: `Elle calcule le prix après la hausse, $${dec(i)}$ €, puis après la baisse, $${dec(f)}$ €.`,
tom: `Il calcule le coefficient multiplicateur global, $${dec((100 + h) / 100)} \\times ${dec((100 - b) / 100)} = \\square$, puis il multiplie $${prix}$ par ce nombre.`,
answer: G.formatDecimal(c, { text: true }), format: 'Donner un nombre décimal.', indice1: 'Deux évolutions successives reviennent à multiplier par le produit des deux coefficients.', indice2: `Calcule $${dec((100 + h) / 100)} \\times ${dec((100 - b) / 100)}$.`,
solution: `$${dec((100 + h) / 100)} \\times ${dec((100 - b) / 100)} = ${dec(c)}$, puis $${prix} \\times ${dec(c)} = ${dec(f)}$.`,
choix: `Le coefficient global ne dépend pas du prix de départ : il donne l'évolution totale en une seule fois. Les pourcentages, eux, ne s'ajoutent pas : $+${h}\\,\\%$ puis $-${b}\\,\\%$ ne donne pas ${h === b ? 'une évolution nulle' : `$${h > b ? '+' : ''}${h - b}\\,\\%$`}.`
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
const nb = G.atelier.nb;
const txt = G.atelier.txt;
const frac = G.atelier.frac;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const fleche = G.atelierFigures.fleche;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const barres = G.atelierFigures.barres;
const R = (x, k = 6) => +x.toFixed(k);
const entier = (x) => Number.isInteger(R(x));
const P = (x) => `$${nb(x)}\\,\\%$`;
const mets = (t, ...v) => t.replace(/#/g, () => v.shift());
const schema = (e, tout) => {
const B = e.filter(Array.isArray), n = B.length, l = n > 2 ? 66 : 90, X = (i) => i * (290 - l) / (n - 1), V = { c: C.vert };
return fig(`Schéma, de gauche à droite : ${e.map((x) => (Array.isArray(x) ? `case ${x[0]} : ${x[1]}` : `flèche ${x}`)).join(', ')}${tout ? `. Une flèche directe, de la première case à la dernière : ${tout}` : ''}.`,
B.map(([nom, v], i) => T(X(i) + l / 2, -9, nom, { c: C.gris }) + rect(X(i), 0, l, 48, { fond: C.bleu, f: 0.1, c: C.gris, w: 1.5 }) + T(X(i) + l / 2, 30, v, { t: 16, g: 700 })).join('')
+ e.filter((x) => !Array.isArray(x)).map((f, i) => fleche([X(i) + l + 4, 34], [X(i + 1) - 3, 34], { c: C.bleu, w: 2.4 }) + T((X(i) + l + X(i + 1)) / 2, 22, f, { t: n > 2 ? 13 : 15, g: 700, c: C.bleu })).join('')
+ (tout ? L(l / 2, 52, l / 2, 70, V) + L(l / 2, 70, 290 - l / 2, 70, V) + fleche([290 - l / 2, 70], [290 - l / 2, 50], V) + T(145, 89, tout, { t: 15, g: 700, c: C.vert }) : ''));
};
const taux = (s) => [...s.matchAll(/(augment|hausse|dimin|baiss|remise)[^$.]*\$([\d{},]+)\\,\\%\$/g)].map((m) => (/^(aug|hau)/.test(m[1]) ? 1 : -1) * Number(m[2].replace('{,}', '.')));
const ecrits = (v, vus) => (!Number.isFinite(v) ? [] : R(v, 2) === R(v) ? [R(v)] : [4, 2, 1, Math.abs(v) < 9 ? 1 : 0].map((n) => R(v, n))).filter((x) => !vus.includes(x) && vus.push(x));
const dits = (bon, ...l) => { const vus = [R(bon)]; return l.map(([v, m]) => ({ a: [].concat(v).flatMap((x) => ecrits(x, vus)).map((x) => rep(x)), m })).filter((e) => e.a.length); };
const erreurs = (q, o, l) => {
const lu = (t) => (/^Aucune/.test(t) ? 0 : (/^Une baisse/.test(t) ? -1 : 1) * o.nombres(t)[0]), vus = [R(lu(q.options ? q.options[q.correctIndex] : q.answer))];
return l.map(([v, m]) => { const e = [].concat(v).flatMap((x) => ecrits(x, vus)); return { a: [...(q.options || []).filter((t) => e.includes(R(lu(t)))), ...e.map((x) => o.decimal(x))], m }; }).filter((x) => x.a.length);
};
const SENS = 'Le nombre est le bon, mais pas le sens. Compare le coefficient multiplicateur à $1$ : la grandeur a-t-elle augmenté ou diminué ?';
const CENT = "C'est ce que vaut l'arrivée, en pourcentage du départ. Le taux d'évolution est l'écart avec $100\\,\\%$.";
const SOMME = "Tu as additionné les taux. Le deuxième se calcule sur une valeur déjà modifiée : ce sont les coefficients multiplicateurs que l'on multiplie.";
const PRODUIT = "Tu as multiplié les taux. Ce sont les coefficients multiplicateurs, calculés à partir de $1$, que l'on multiplie.";
const COEFS = 'Tu as additionné les deux coefficients. Pour enchaîner deux évolutions, on les multiplie.';
const AUTRES = "C'est la proportion de tous les autres. Relis la question : de qui parle-t-on ?";
const ECART = "C'est le coefficient cherché, écrit en pourcentage. Le taux est son écart avec $100\\,\\%$.";
const ESSAI = "Essaie en partant de $100$ : applique l'évolution de l'énoncé, puis celle que tu proposes. Retombes-tu sur $100$ ?";
const VIRGULE = 'Le quotient est bien posé, mais la virgule est mal placée : pour passer à un pourcentage, on multiplie par $100$.';
const RANGS = 'Les chiffres sont les bons, mais pas leur rang. Dans un coefficient, un centième correspond à un pour cent.';
const CENTIEMES = '« Pour cent » veut dire « sur cent » : on divise le pourcentage par $100$, et non par ';
const PASSAGES = [
["Le prix d'une place de concert", ' €', [20, 30, 40, 50, 60], 1], ["Le nombre d'adhérents d'un club", '', [40, 60, 80, 120, 200], 1], ["Le nombre d'habitants d'un village", '', [400, 500, 800, 1200, 2000], 1],
["La durée d'un trajet", ' min', [20, 30, 40, 50, 60], 1], ["La hauteur d'un jeune arbre", ' cm', [80, 100, 120, 140, 200], 0], ["La consommation d'eau quotidienne d'une famille", ' L', [200, 240, 300, 360, 400], 1], ["La masse d'un chiot", ' kg', [2, 4, 5, 6, 8], 0]
];
const TOUTS = [
["Dans un club de judo, # adhérents participent à un tournoi, soit # des adhérents. **Combien d'adhérents le club compte-t-il ?**", 'Le club compte # adhérents.', '', [40, 60, 80, 120, 140, 160]],
["# places d'un théâtre sont déjà vendues, soit # des places. **Combien de places le théâtre compte-t-il ?**", 'Le théâtre compte # places.', '', [180, 200, 240, 300, 400, 500]],
["Un cycliste a déjà parcouru # km, soit # de son étape. **Quelle est la longueur de l'étape, en km ?**", "L'étape mesure # km.", ' km', [60, 80, 120, 140, 160, 180]],
['Emma a déjà lu # pages, soit # de son roman. **Combien de pages le roman compte-t-il ?**', 'Le roman compte # pages.', '', [180, 200, 220, 240, 280, 320]],
["Des amis ont déjà réuni # €, soit # du prix d'un voyage. **Quel est le prix du voyage, en euros ?**", 'Le voyage coûte # €.', ' €', [600, 800, 900, 1200, 1500]]
];
const SUR = [
['Dans un lycée, # élèves sur # viennent à vélo.', 'des élèves', 'viennent à vélo', 0.1, 0.4], ['Une équipe de handball a gagné # matchs sur #.', 'des matchs', 'ont été gagnés', 0.3, 0.8], ["Dans une gare, # trains sur # sont arrivés à l'heure.", 'des trains', "sont arrivés à l'heure", 0.7, 0.95],
["À l'entraînement, Nour réussit # tirs sur #.", 'des tirs', 'sont réussis', 0.3, 0.9], ['Dans un semis, # graines sur # ont germé.', 'des graines', 'ont germé', 0.6, 0.95], ['Dans un parking, # places sur # sont occupées.', 'des places', 'sont occupées', 0.2, 0.95]
];
const PARTS = [
['# des élèves du lycée sont demi-pensionnaires.', [55, 60, 65, 70], 'On prend une partie des élèves du lycée.'], ['Cette confiture contient # de fruits.', [45, 50, 55, 60], 'Les fruits sont une partie de la confiture.'],
['# des inscrits ont voté.', [48, 52, 63, 71], 'Les votants sont une partie des inscrits.'], ['Le loyer représente # du budget de la famille.', [25, 28, 32, 35], 'Le loyer est une partie du budget.'],
['# des locataires ont vu leur loyer augmenter.', [15, 20, 40, 45], 'On compte une partie des locataires. Leur loyer a augmenté, mais on ne dit pas de combien.'], ['# des voyageurs ont une carte de réduction.', [30, 35, 45], "On compte une partie des voyageurs. Le montant de la réduction n'est pas donné."]
];
const CHANGE = [
['Le prix des tomates a baissé de # en un mois.', [6, 8, 12, 15], 'On compare le prix à celui du mois précédent.'], ['Ce manteau est vendu avec une remise de #.', [15, 20, 30, 40], "On compare le prix après la remise au prix d'avant."],
['Le musée a reçu # de visiteurs en plus cet été.', [5, 8, 12], "On compare le nombre de visiteurs à celui de l'été précédent."], ['En dix ans, la population du village a diminué de #.', [6, 9, 14], "On compare la population à celle d'il y a dix ans."],
['Les ventes de vélos ont progressé de # en un an.', [7, 10, 18], "On compare les ventes à celles de l'année précédente."], ['Après les travaux, la facture de chauffage est réduite de #.', [20, 25, 30], "On compare la facture à celle d'avant les travaux."]
];
const CALCULS = [
[[60, 80, 120, 150, 240], [-10, -20, -25, -30, -40], ['Après une remise de #, un manteau coûte # €. On cherche son prix **avant** la remise.', "Un manteau bénéficie d'une remise de #. Il coûtait # €. On cherche son nouveau prix."], 'Le prix du manteau passe de # € à # €.'],
[[500, 600, 650, 800], [2, 4, 6, 8], ['Après une hausse de #, un loyer est de # €. On cherche le loyer **avant** la hausse.', 'Un loyer augmente de #. Il était de # €. On cherche le nouveau loyer.'], 'Le loyer passe de # € à # €.'],
[[400, 800, 1200, 2500], [-4, -5, -10, -15, -20], ["La population d'un village a baissé de # : il compte # habitants. On cherche combien il en comptait **avant**.", "La population d'un village baisse de #. Il comptait # habitants. On cherche combien il en compte maintenant."], 'Le village passe de # à # habitants.'],
[[200, 300, 400, 500, 800], [5, 10, 15, 20, 25, 30], ["Le nombre d'abonnés d'une médiathèque a augmenté de # : elle en compte #. On cherche combien elle en comptait **avant**.", "Le nombre d'abonnés d'une médiathèque augmente de #. Elle en comptait #. On cherche combien elle en compte maintenant."], 'La médiathèque passe de # à # abonnés.']
];
const POINTS = [
['la part des élèves qui viennent au lycée à vélo', 5, 25], ["le taux de chômage d'une région", 5, 13], ['le taux de réussite à un examen', 60, 95],
["le taux de remplissage d'un cinéma", 40, 85], ["l'abstention aux élections municipales", 25, 55], ['la part des déchets recyclés par une ville', 20, 50]
];
const SERIES = [["Nombre d'adhérents", "le nombre d'adhérents d'un club d'escalade"], ['Nombre de ruches', "le nombre de ruches d'une apicultrice"], ['Production, en kg', "la production de miel d'une ferme"], ["Nombre d'élèves", "le nombre d'élèves inscrits à l'atelier théâtre"]];
const SUITES = '30 60 80 120 100|30 50 60 90 110|20 50 60 100 120|20 30 60 70 110|20 30 60 100 80|20 30 70 50 100|20 30 50 60 90|40 30 60 100 110|20 30 40 70 110|40 20 30 60 100|50 30 40 70 110|60 20 30 70 120|50 90 30 60 80|60 100 90 30 60|70 110 80 40 70|80 120 100 40 70'.split('|').map((s) => s.split(' ').map(Number));
const BOUCLES = [
['hauteur', 'h', 'Une balle rebondit. Cette fonction donne la hauteur atteinte, en cm, après `n` rebonds.', [100, 125, 150, 200, 250], [[0.8], [0.6], [0.7]]],
['abonnes', 'a', "Cette fonction donne le nombre d'abonnés d'une chaîne de vidéos au bout de `n` mois.", [500, 800, 1000, 2000], [[1.1], [1.2], [1.3], [1.5]]],
['poissons', 'p', "Cette fonction donne le nombre de poissons d'un étang au bout de `n` années.", [200, 400, 500, 1000], [[1.5, 0.8], [1.6, 0.75], [1.5, 0.6], [1.4, 0.75], [1.3, 0.9]], ['naissances', 'pêche']],
['velos', 'v', "Cette fonction donne le nombre de vélos d'un loueur au bout de `n` années.", [200, 400, 500, 1000], [[0.8, 1.5], [0.9, 1.2], [0.75, 1.6]], ['usure', 'achats']]
];
const PARMI = [
[['arbres', 'feuillus', 'chênes'], 'Dans une forêt, les feuillus représentent # des arbres. Les chênes, qui sont des feuillus, représentent # de **tous** les arbres.\n\n**Quel pourcentage des feuillus les chênes représentent-ils ?**', 'Les chênes représentent # des feuillus.', [60, 70, 75, 80], [25, 30, 35, 40, 45, 60]],
[['documents', 'livres', 'romans'], 'Dans une médiathèque, # des documents sont des livres. Les romans représentent # de **tous** les documents.\n\n**Quel pourcentage des livres les romans représentent-ils ?**', 'Les romans représentent # des livres.', [60, 70, 75, 80], [25, 30, 35, 40, 45, 55]],
[['élèves', 'internes', 'en seconde'], 'Dans un lycée, # des élèves sont internes. Les internes de seconde représentent # de **tous** les élèves.\n\n**Quel pourcentage des internes sont en seconde ?**', '# des internes sont en seconde.', [20, 25, 30, 40], [30, 35, 40, 45]],
[['hectares', 'cultivés', 'en blé'], 'Dans une ferme, # de la surface est cultivée. Le blé occupe # de la surface **totale**.\n\n**Quel pourcentage de la surface cultivée le blé occupe-t-il ?**', 'Le blé occupe # de la surface cultivée.', [60, 70, 75, 80], [20, 25, 30, 35, 40, 45]],
[['voyageurs', 'abonnés', 'étudiants'], 'Dans un train, # des voyageurs sont abonnés. Les étudiants abonnés représentent # de **tous** les voyageurs.\n\n**Quel pourcentage des abonnés sont étudiants ?**', '# des abonnés sont étudiants.', [40, 50, 60, 70], [15, 20, 25, 30, 35, 45]]
];
const PAQUETS = [
['Un paquet de biscuits', 'g', 1000, 'kilogramme', [200, 250, 300]], ['Un paquet de céréales', 'g', 1000, 'kilogramme', [300, 400, 500]], ['Une tablette de chocolat', 'g', 1000, 'kilogramme', [80, 150, 200]],
['Un pot de glace', 'mL', 1000, 'litre', [400, 500, 750]], ['Une bouteille de sirop', 'cL', 100, 'litre', [50, 60, 75]], ['Un sachet de riz', 'g', 1000, 'kilogramme', [500, 800, 1000]]
];
const SECHAGE = [
['raisins frais', 'raisins secs', 79, 16], ['abricots frais', 'abricots secs', 85, 25], ['pommes fraîches', 'pommes séchées', 86, 30], ['tomates fraîches', 'tomates séchées', 94, 25],
['mangues fraîches', 'mangues séchées', 83, 15], ['bananes fraîches', 'bananes séchées', 76, 20], ['prunes fraîches', 'pruneaux', 82, 28], ['figues fraîches', 'figues sèches', 82, 25]
];
const DEUX = [
["le nombre d'adhérents d'un club d'aviron", [50, 100, 200], [10, 20, 30, 40]], ["le nombre d'abonnés d'une nouvelle médiathèque", [400, 800, 1200], [5, 10, 15, 20, 25, 30]], ["le nombre d'habitants d'un quartier neuf", [400, 800, 1600], [10, 15, 20, 25, 30, 40]],
["la consommation d'eau d'une usine, en m³,", [2000, 4000, 8000], [-5, -10, -15, -20, -25, -30]], ["le nombre de lecteurs d'un journal", [2000, 4000, 8000], [-5, -10, -15, -20]], ["le nombre d'oiseaux comptés dans une réserve", [400, 800, 1200], [-5, -10, -15, -20, -25, -30]]
];
const ACHATS = [['un pull', 'une chemise'], ['une veste', 'un pull'], ['un jean', 'un tee-shirt'], ['une lampe', 'un cadre'], ['un casque de vélo', 'un antivol'], ['des baskets', 'un short']];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_2N5(q, o) {
const s = q.statement, [a, b] = o.nombres(s), [t, u] = taux(s), k = 1 + t / 100, m = 1 + u / 100, E = (...l) => erreurs(q, o, l);
switch (q.title) {
case 'Coefficient multiplicateur': case "Coefficient multiplicateur d'une baisse": return E(
[Math.abs(t) / 100, "C'est le taux seul, en nombre décimal. On part de $1$, qui représente tout le départ, puis on ajoute le taux pour une hausse, ou on le retire pour une baisse."],
[1 - t / 100, t > 0 ? 'Tu as retiré le taux. Pour une hausse, on garde tout le départ et on ajoute le taux : le coefficient dépasse $1$.' : 'Avec un coefficient plus grand que $1$, la grandeur augmenterait. Pour une baisse, on retire le taux de $1$.'],
[Math.abs(t), "C'est le taux, en pourcentage. Écris-le d'abord en nombre décimal, puis ajoute-le à $1$ pour une hausse, ou retire-le de $1$ pour une baisse."],
[1 + t / 10, `${CENTIEMES}$10$.`], [1 + t / 1000, `${CENTIEMES}$1\\,000$.`]);
case 'Taux à partir du coefficient': return E(
[100 - 100 * a, 'Le nombre est le bon, mais pas le sens. Un coefficient plus grand que $1$ donne une hausse, un coefficient plus petit que $1$ donne une baisse.'], [100 * a, CENT],
[-100 * a, a < 1 ? "C'est ce qui **reste** de la grandeur, pas ce qu'elle a perdu. Le taux est l'écart entre le coefficient et $1$." : 'Un coefficient plus grand que $1$ correspond à une hausse, et le taux est ce qui dépasse $1$.'],
[a > 1 ? 100 * a - 200 : NaN, 'Un coefficient plus grand que $1$ correspond à une hausse, et le taux est ce qui dépasse $1$.'], [[1000 * a - 1000, 10 * a - 10], RANGS]);
case "Effectif à partir d'une proportion": return E(
[a - a * b / 100, "C'est l'effectif de tous les autres. Relis la question : de qui parle-t-on ?"],
[a / b, "Tu as divisé l'effectif total par le pourcentage. Pour prendre une partie d'un tout, on multiplie le tout par la proportion."],
[a + a * b / 100, 'Tu as ajouté la partie au total. On cherche seulement la partie, qui est plus petite que le tout.'], [a * b / 1000, `${CENTIEMES}$1\\,000$.`]);
case "Calcul d'une proportion": return E(
[100 - 100 * b / a, AUTRES], [a / b, "Tu as divisé le tout par la partie. Une proportion se calcule dans l'autre sens : partie ÷ tout."],
[b / 10, "Ton calcul ne tient pas compte de l'effectif total. Une proportion est le quotient partie ÷ tout."],
[10 * b / a, VIRGULE]);
case 'Comparer deux méthodes': return E([k + m - 1, SOMME], [k + m, COEFS], [Math.abs(t * u) / 10000, PRODUIT],
[a * k * m, "C'est le prix final, en euros. La case attend le coefficient par lequel le prix de départ a été multiplié."]);
case "Taux d'évolution": return E(
[100 - 100 * b / a, SENS], [100 - 100 * a / b, "Tu as divisé la variation par la valeur d'arrivée. Le taux d'évolution se calcule sur la valeur de **départ**."],
[b - a, "C'est la variation absolue, dans l'unité de la grandeur. Pour obtenir le taux, compare-la à la valeur de départ."], [100 * b / a, CENT], [10 * b / a - 10, VIRGULE]);
case 'Valeur après évolution': return E(
[a + t, `Tu as ${t > 0 ? 'ajouté' : 'retiré'} $${nb(Math.abs(t))}$ unités. Le pourcentage n'est pas une quantité : il se prend sur la valeur de départ.`],
[a * Math.abs(t) / 100, `C'est la variation seule. Il reste à ${t > 0 ? "l'ajouter à" : 'la retirer de'} la valeur de départ.`],
[a * (100 - t) / 100, `Tu as calculé une ${t > 0 ? 'baisse' : 'hausse'}. Relis le sens de l'évolution dans l'énoncé.`], [a * (1 + t / 10), `${CENTIEMES}$10$.`]);
case 'Valeur avant évolution': { const v = o.nombres(s.split('vaut')[1])[0]; return E(
[v * (100 - t) / 100, "Tu as appliqué l'évolution contraire. Mais le pourcentage se prenait sur la valeur de départ, pas sur celle d'arrivée : on divise par le coefficient."],
[v * k, "Tu as appliqué l'évolution une deuxième fois. La valeur donnée est celle d'arrivée : on cherche celle de départ."],
[[v - t, v + t], "Tu as traité le pourcentage comme une quantité. Écris le coefficient multiplicateur, puis divise la valeur d'arrivée par ce coefficient."]); }
case "Trouver l'erreur : évolutions successives": return [
{ a: '1', m: `Cette ligne est juste : augmenter de ${P(t)}, c'est bien multiplier par $1 + \\dfrac{${nb(t)}}{100}$.` },
{ a: '2', m: `Cette ligne est juste : baisser de ${P(-u)}, c'est bien multiplier par $1 - \\dfrac{${nb(-u)}}{100}$.` }];
case "Corriger l'erreur : évolutions successives": return E([k + m, COEFS], [Math.abs(t * u) / 10000, PRODUIT],
[k + m - 1, "C'est le résultat du travail à corriger. La baisse se calcule sur le prix déjà augmenté : multiplie les deux coefficients."]);
case 'Évolutions successives': return E(
[t + u, SOMME], [100 - 100 * k * m, SENS], [t * u / 100, PRODUIT], [Math.abs(t * u) / 100, PRODUIT],
[t + u - t * u / 100, "Une erreur de signe s'est glissée en développant. Calcule directement le produit des deux coefficients, puis retire $1$."], [100 * k * m, CENT], [[t, u], "C'est l'évolution d'une seule année. On demande l'évolution sur les deux années : multiplie les deux coefficients."]);
case 'Proportion de proportion': return E(
[a + b, 'Tu as additionné. La deuxième proportion se prend dans le premier groupe, pas dans la population entière : on multiplie.'],
[Math.abs(a - b), "C'est la différence des deux proportions. Prendre une proportion **d'une** proportion, c'est multiplier."],
[(a + b) / 2, 'Tu as pris la moyenne. Le groupe cherché est une partie du premier groupe : sa proportion est plus petite que les deux autres.'], [100 - a * b / 100, AUTRES]);
case 'Valeur initiale après deux évolutions': { const v = o.nombres(s.split('vaut alors')[1])[0]; return E(
[v * k * m, Math.abs(k + m - 2) < 1e-9 ? 'Tu as multiplié la valeur finale. Pour remonter à la valeur de départ, on la divise par chacun des deux coefficients.' : 'Tu as appliqué les évolutions à la valeur finale. On cherche la valeur de départ : on divise par les coefficients.'],
[v / (k + m - 1), 'Tu as additionné les deux taux avant de diviser. Le coefficient global est le **produit** des deux coefficients.'],
[[v / m, v / k], "Tu n'as remonté qu'une seule évolution. Il y en a eu deux : il reste à diviser par l'autre coefficient."],
[v * (2 - k) * (2 - m), 'Tu as appliqué les évolutions contraires. Pour remonter au départ, on divise par chaque coefficient.']); }
case 'Évolution réciproque': return E(
[-t, "Tu as gardé le même pourcentage en changeant de sens. Mais il s'appliquerait à une autre valeur : pour revenir au départ, on prend l'inverse du coefficient."],
[[100 + t, 100 - t], ESSAI], [100 - 100 / k, `Le nombre est le bon, mais pas le sens. La grandeur a ${t > 0 ? 'augmenté' : 'diminué'} : pour la ramener au départ, dans quel sens doit-elle varier ?`], [100 / k, ECART],
[100 * t / (t - 100), "Tu as utilisé le coefficient de l'évolution contraire. Calcule celui de l'évolution donnée, puis prends son inverse."], [200 / k - 200, ESSAI]);
case 'Évolutions identiques répétées': { const n = Number((s.match(/pendant \$(\d+)\$/) || [])[1]), F = "Compte combien de fois le coefficient multiplicateur s'applique : il y a une année "; return E(
[n * t, "Tu as multiplié le taux par le nombre d'années. Chaque évolution s'applique à une valeur déjà modifiée : c'est le coefficient que l'on répète, en puissance."],
[100 * k ** (n - 1) - 100, `${F}oubliée.`], [100 * k ** (n + 1) - 100, `${F}de trop.`], [100 - 100 * k ** n, SENS], [100 * k ** n, CENT]); }
case "Second taux d'évolution": { const S = "Tu as calculé avec les taux. Ce sont les coefficients qui se multiplient : le premier, multiplié par celui que l'on cherche, donne le coefficient global."; return E(
[u - t, S], [t - u, S], [t + u, S], [100 - 100 * m / k, "Le nombre est le bon, mais pas le sens. Compare à $1$ le coefficient de la deuxième année : est-ce une hausse ou une baisse ?"], [100 * m / k, ECART],
[100 * k * m - 100, 'Tu as multiplié les deux coefficients. Le coefficient global est déjà un produit : pour retrouver un facteur, on divise.']); }
default: return [];
}
},
familles_2N5() {
return {
1: [
() => {
const [g, v, D, bas] = pick(PASSAGES), [a, k] = cherche(() => [pick(D), pick([1.1, 1.2, 1.25, 1.3, 1.4, 1.5, ...(bas ? [0.9, 0.8, 0.75, 0.7, 0.6, 0.5] : [1.75, 2.5])])], ([x, y]) => entier(x * y)), b = R(a * k);
return exo({
title: 'Coefficient lu sur un schéma', skill: 'Calculer un coefficient multiplicateur',
statement: `${g} passe de $${nb(a)}$${v} à $${nb(b)}$${v}.${schema([['départ', txt(a) + v], '× ?', ['arrivée', txt(b) + v]])}**Quel nombre remplace le point d'interrogation ?**`,
answer: rep(k), hint1: "La flèche dit « multiplier ». Par combien multiplie-t-on le départ pour obtenir l'arrivée ?", hint2: `Le coefficient est le quotient arrivée ÷ départ : calcule $${nb(b)} \\div ${nb(a)}$.`,
solution: `Le coefficient multiplicateur est le quotient arrivée ÷ départ :\n\n$$\\dfrac{${nb(b)}}{${nb(a)}} = ${nb(k)}$$\n\nIl est plus ${k > 1 ? 'grand' : 'petit'} que $1$ : c'est une ${k > 1 ? 'hausse' : 'baisse'}, de ${P(R(Math.abs(k - 1) * 100))}. On vérifie : $${nb(a)} \\times ${nb(k)} = ${nb(b)}$.`,
fautes: dits(k,
[a / b, "Tu as divisé le départ par l'arrivée. Avec ce nombre, on irait de l'arrivée vers le départ : la flèche va dans l'autre sens."],
[[b - a, a - b], "C'est la variation : elle s'ajoute au départ, ou elle s'en retire. La flèche porte le signe « × » : cherche par combien on **multiplie**."],
[[k - 1, 1 - k, 100 * k - 100, 100 - 100 * k], "C'est le taux d'évolution. Multiplier le départ par ce nombre ne donnerait pas la valeur d'arrivée : essaie."])
});
},
() => {
const [s, c, v, D] = pick(TOUTS), [N, p] = cherche(() => [pick(D), pick([20, 25, 30, 40, 60, 70, 75, 80])], ([x, y]) => entier(x * y / 100) && x * y !== 1e4 && y * (x + 100) !== 100 * x), n = N * p / 100, w = 3 * p, trait = { c: C.gris, w: 1.4 };
return exo({
title: 'Retrouver le tout', skill: "Calculer un tout à partir d'une partie et de sa proportion",
statement: mets(s, `$${nb(n)}$`, P(p)) + fig(`Une bande entière, notée ?${v}. Une partie de la bande, ${p} %, est coloriée : ${txt(n)}${v}.`,
rect(0, 0, 300, 38, { fond: C.gris, f: 0.08, c: C.gris, w: 1.5 }) + rect(0, 0, w, 38, { fond: C.bleu, f: 0.25, c: C.bleu }) + T(w / 2, 24, txt(n) + v, { t: 15, g: 700 }) + T(w / 2, 56, `${p} %`, { c: C.bleu, g: 700 })
+ L(0, -10, 300, -10, trait) + L(0, -15, 0, -5, trait) + L(300, -15, 300, -5, trait) + T(150, -17, `?${v}`, { t: 15, g: 700 })),
answer: rep(N), hint1: `$${nb(n)}$, c'est la partie coloriée. On cherche la bande entière, qui est plus longue.`, hint2: `Proportion × tout = partie. Donc le tout est le quotient $${nb(n)} \\div ${nb(p / 100)}$.`,
solution: `$${nb(n)}$ est la partie, et sa proportion est $${nb(p / 100)}$. Le tout est le quotient partie ÷ proportion :\n\n$$\\dfrac{${nb(n)}}{${nb(p / 100)}} = ${nb(N)}$$\n\n${mets(c, `$${nb(N)}$`)} On vérifie : $${nb(p / 100)} \\times ${nb(N)} = ${nb(n)}$.`,
fautes: dits(N,
[n * p / 100, `Tu as pris ${P(p)} de la partie. Le tout est plus grand que la partie : ici, on **divise** par la proportion.`],
[n * (100 + p) / 100, `Tu as augmenté la partie de ${P(p)}. Or ces ${P(p)} se prennent sur le tout, que l'on ne connaît pas encore.`],
[N - n, "C'est la partie qui n'est pas coloriée. On cherche la bande entière."],
[n + p, "Tu as additionné la partie et le pourcentage. Un pourcentage n'est pas une quantité : il dit quelle fraction du tout on a prise."])
});
},
() => {
const [s, des, fin, min, max] = pick(SUR), [n, d] = cherche(() => { const x = pick([5, 8, 20, 25, 40, 50]); return [rnd(2, x - 1), x]; }, ([x, y]) => 2 * x !== y && x / y >= min && x / y <= max), p = R(100 * n / d);
return exo({
title: 'Une fraction en pourcentage', skill: "Passer d'une fraction à un pourcentage",
statement: `${mets(s, `$${n}$`, `$${d}$`)}\n\n**Quel pourcentage ${des} est-ce ?** Répondre en %.`,
answer: rep(p), hint1: `« Pour cent » veut dire « sur $100$ ». Ici, on compte sur $${d}$ : ramène à $100$.`, hint2: `Calcule la proportion en nombre décimal, $${n} \\div ${d}$, puis multiplie-la par $100$.`,
solution: `La proportion est le quotient partie ÷ tout :\n\n$$\\dfrac{${n}}{${d}} = ${nb(R(n / d))} = ${nb(p)}\\,\\%$$\n\n${P(p)} ${des} ${fin}.`,
fautes: dits(p,
[100 * d / n, 'Tu as divisé le tout par la partie. Une partie ne peut pas dépasser $100\\,\\%$ du tout : on divise la partie par le tout.'],
[n, `« $${n}$ sur $${d}$ » n'est pas « $${n}$ sur $100$ ». Combien cela ferait-il sur $100$ ?`],
[100 - p, "C'est le pourcentage du reste. Relis la question : quelle partie compte-t-on ?"])
});
}
],
2: [
() => {
const n = rnd(2, 3), ev = rnd(0, 1), noms = ['proportion', 'évolution'];
const q = multi({
titre: 'Proportion ou évolution ?', competence: 'Distinguer une proportion et une évolution', sujet: 'Chacune de ces cinq phrases contient un pourcentage.', question: `Dans quelles phrases le pourcentage exprime-t-il une ${noms[ev]} ?`,
propositions: [...tire(PARTS, 5 - n).map((x) => [x, 0]), ...tire(CHANGE, n).map((x) => [x, 1])].map(([[t, v, p], e]) => ({ t: `« ${mets(t, P(pick(v)))} »`, v: e === ev, p })),
indice: 'Pour chaque phrase, cherche ce que le pourcentage compare : une partie et son tout, ou une valeur avant et après un changement ?', indice2: 'Une évolution compare deux moments, avant et après. Une proportion compare une partie à son tout, même si la phrase parle d\'une hausse ou d\'une réduction.'
});
q.solution = q.solution.replace(/Juste\.\*\*/g, `Une ${noms[ev]}.**`).replace(/Faux\.\*\*/g, `Une ${noms[1 - ev]}.**`);
q.fautes = [...q.statement.matchAll(/\*\*([A-E])\.\*\* «[^»]*(?:augmenter|réduction)\. »/g)].map(([, x]) => ({ a: new RegExp(ev ? `^(?!auc).*${x}(?!t)` : `^[^${x}]*$`, 'i'), m: `Relis la phrase ${x} : elle parle d'une hausse ou d'une réduction, mais qui compte-t-on, et parmi qui ?` }));
return q;
},
() => {
const [V, X, s, c] = pick(CALCULS), [d, t] = cherche(() => [pick(V), pick(X)], ([x, y]) => entier(x * y / 100)), p = Math.abs(t), h = R(p / 100), k = R(1 + t / 100), z = R(1 - t / 100), a = R(d * k), avant = rnd(1, 3) > 1, v = avant ? a : d, un = `Le coefficient multiplicateur est $1 ${t < 0 ? '-' : '+'} ${nb(h)} = ${nb(k)}$.`;
const ch = (op, x) => `$${nb(v)} \\${op} ${nb(x)}$`, contraire = `$${nb(z)}$ est le coefficient d'une ${t < 0 ? 'hausse' : 'baisse'} de ${P(p)}. Relis le sens de l'évolution.`, bon = ch(avant ? 'div' : 'times', k);
return qcm({
title: 'Choisir le calcul', skill: 'Savoir quand multiplier et quand diviser par le coefficient',
statement: `${mets(s[avant ? 0 : 1], P(p), `$${nb(v)}$`)}\n\n**Quel calcul donne le résultat ?**`, bon,
faux: avant ? [
[ch('times', z), `Appliquer l'évolution contraire ne ramène pas au départ : ces ${P(p)} se prendraient sur $${nb(v)}$, et non sur la valeur de départ.`],
...melange([[ch('times', k), `Ce calcul applique l'évolution une deuxième fois. Or $${nb(v)}$ est déjà la valeur d'arrivée : on cherche celle de départ.`], [ch('div', z), `Il faut bien diviser, mais ${contraire}`],
[ch('times', h), `$${nb(h)}$ est le taux seul. Le coefficient multiplicateur se calcule à partir de $1$.`]])
] : [
[ch('times', z), `Il faut bien multiplier, mais ${contraire}`], [ch('div', k), "Diviser par le coefficient fait remonter au départ. Ici, on connaît le départ et l'on cherche l'arrivée."],
[ch('times', h), 'Ce calcul donne la variation seule, pas la nouvelle valeur. Le coefficient multiplicateur se calcule à partir de $1$.']
],
hint1: 'Fais le schéma : départ, coefficient, arrivée. Quelle case connaît-on ?', hint2: `${un} Vers l'arrivée, on multiplie. Vers le départ, on divise.`,
solution: `${un}${schema([['départ', avant ? '?' : txt(d)], `× ${txt(k)}`, ['arrivée', avant ? txt(a) : '?']])}On cherche ${avant ? 'le départ : on remonte la flèche, donc on **divise**' : "l'arrivée : on suit la flèche, donc on **multiplie**"}.\n\n${bon.slice(0, -1)} = ${nb(avant ? d : a)}$. ${mets(c, `$${nb(d)}$`, `$${nb(a)}$`)}`
});
},
() => {
const [g, min, max] = pick(POINTS), [a, b] = cherche(() => [rnd(min, max), rnd(min, max)], ([x, y]) => Math.abs(y - x) > 1 && Math.abs(y - x) < x / 2 && entier(1000 * y / x)), e = Math.abs(b - a), sens = b > a ? 'hausse' : 'baisse', r = R(100 * e / a);
return exo({
title: 'Points ou pourcentage ?', skill: "Distinguer une variation en points et un taux d'évolution",
statement: `En six ans, ${g} passe de ${P(a)} à ${P(b)}. Un journal titre : « Une ${sens} de ${P(e)} ».\n\n**Quelle est la vraie ${sens}, en % ?**`,
answer: rep(r), hint1: "Le journal a calculé une différence. À quelle valeur faut-il la comparer pour obtenir un taux d'évolution ?", hint2: `L'écart est $${e}$ et le départ est $${a}$ : calcule $${e} \\div ${a}$, puis écris le résultat en pourcentage.`,
solution: `L'écart est de $${Math.max(a, b)} - ${Math.min(a, b)} = ${e}$ **points** de pourcentage. Le taux d'évolution compare cet écart à la valeur de départ :\n\n$$\\dfrac{${e}}{${a}} = ${nb(R(r / 100))}$$\n\nC'est une ${sens} de ${P(r)}. Le journal devait écrire « $${e}$ points », ou « ${P(r)} ».`,
fautes: dits(r,
[e, "C'est l'écart annoncé par le journal : il se compte en **points** de pourcentage. Compare-le à la valeur de départ."],
[100 * e / b, "Tu as divisé l'écart par la valeur d'arrivée. Un taux d'évolution se calcule sur la valeur de **départ**."], [100 * b / a, CENT])
});
}
],
3: [
() => {
const [axe, quoi] = pick(SERIES), an = rnd(2018, 2021), V = pick(SUITES), h = V.slice(1).map((x, i) => x - V[i]), rang = (l) => l.indexOf(Math.max(...l)), m = rang(h), i = rang(h.map((x, k) => x / V[k])), de = (k) => `e ${an + k} à ${an + k + 1}`;
return qcm({
title: 'La plus forte hausse en pourcentage', skill: "Comparer des taux d'évolution lus sur un diagramme",
statement: `Le diagramme donne ${quoi}, de ${an} à ${an + 4}.${barres({ noms: V.map((x, k) => an + k), valeurs: V, pas: 20, axe })}**Quand la hausse, en pourcentage, a-t-elle été la plus forte ?**`,
bon: `D${de(i)}`, faux: [m, ...[0, 1, 2, 3].filter((k) => k !== i && k !== m)].map((k) => [`D${de(k)}`, k === m
? `C'est la plus forte hausse en nombre : $+${h[k]}$. Mais elle part de $${V[k]}$. En pourcentage, on compare chaque hausse à sa valeur de départ.`
: `Ici, on passe de $${V[k]}$ à $${V[k + 1]}$. ${h[k] < 0 ? "C'est une baisse, et l'on cherche une hausse." : 'Calcule le quotient arrivée ÷ départ, puis compare-le à ceux des autres années.'}`]),
hint1: 'Gagner $20$ ne compte pas autant quand on part de $20$ ou de $100$. À quoi faut-il comparer chaque hausse ?', hint2: 'Pour chaque année, calcule le quotient arrivée ÷ départ. Le plus grand coefficient donne la plus forte hausse en pourcentage.',
solution: `On calcule le coefficient multiplicateur de chaque année.${tableau([['Années', 'Coefficient'], ...h.map((x, k) => [`${an + k} à ${an + k + 1}`, `$\\dfrac{${V[k + 1]}}{${V[k]}} ${G.eqOrApprox(V[k + 1], V[k])}$`])])}Le plus grand coefficient est celui d${de(i)} : la hausse est ${entier(100 * h[i] / V[i]) ? 'de' : "d'environ"} ${P(R(100 * h[i] / V[i], 0))}. D${de(m)}, la variation absolue est plus forte, $+${h[m]}$, mais on part d'une valeur plus grande.`
});
},
() => {
const [f, v, quoi, D, choix, notes] = pick(BOUCLES), prod = (l) => R(l.reduce((c, e) => c * e, 1)), [d, K, n] = cherche(() => [pick(D), pick(choix), rnd(2, 3)], ([x, l, y]) => { let z = x; for (let i = 0; i < y; i++) for (const c of l) z *= c; return z === R(z, f === 'hauteur' ? 1 : 0); });
const k = prod(K), r = R(d * k ** n), etapes = [...Array(n + 1).keys()].map((i) => R(d * k ** i)), produit = K.map((x) => nb(x)).join(' \\times ');
return exo({
title: "Lire une boucle Python d'évolutions", skill: 'Suivre une boucle qui répète une évolution',
statement: `${quoi}${programme([`def ${f}(${v}, n):`, '    for k in range(n):', ...K.map((x, i) => `        ${v} = ${v} * ${x}${notes ? `  # ${notes[i]}` : ''}`), `    return ${v}`], 'python')}**Quel nombre l'appel \`${f}(${d}, ${n})\` renvoie-t-il ?** Ne pas arrondir.`,
answer: rep(r), hint1: `Suis la variable \`${v}\`. Combien de fois la boucle tourne-t-elle, et que se passe-t-il à chaque tour ?`, hint2: `Après le premier tour, \`${v}\` vaut $${nb(d)} \\times ${produit} = ${nb(etapes[1])}$. Continue à partir de cette valeur.`,
solution: `La boucle fait $${n}$ tours. À chaque tour, la variable \`${v}\` est multipliée par $${produit}${K.length > 1 ? ` = ${nb(k)}` : ''}$.${tableau([['Tour', `\`${v}\``], ...etapes.map((x, i) => [i ? `$${i}$` : 'départ', `$${nb(x)}$`])])}L'appel renvoie $${nb(r)}$, c'est-à-dire $${nb(d)} \\times ${nb(k)}^${n}$.`,
fautes: dits(r,
[etapes.slice(1, n), `C'est la valeur avant la fin de la boucle : \`range(${n})\` répète les instructions en retrait $${n}$ fois.`], [d * k ** (n + 1), `Il y a un tour de trop : avec \`range(${n})\`, la boucle fait $${n}$ tours.`],
[d * (1 + n * K.reduce((c, e) => c + e - 1, 0)), 'Tu as additionné les taux. À chaque tour, la variable est **multipliée**, et le tour suivant repart de cette nouvelle valeur.'],
[d * k * n, `Tu as multiplié par le nombre de tours. La multiplication par $${nb(k)}$ se répète : c'est une puissance, pas un produit par $${n}$.`],
[K[1] ? [d * K[0] ** n, d * K[0] ** n * K[1]] : [], 'Les deux multiplications sont en retrait dans la boucle : elles sont faites toutes les deux, à chaque tour.'])
});
},
() => {
const [[u, v, w], s, c, A, X] = pick(PARMI), [p, x] = cherche(() => [pick(A), pick(X)], ([a, b]) => entier(a * b / 10)), y = R(p * x / 100), cent = entier(y) ? 100 : 1000;
return exo({
title: 'Retrouver la proportion qui manque', skill: "Utiliser une proportion de proportion à l'envers",
statement: `${mets(s, P(p), P(y))} Répondre en %.`,
answer: rep(x), hint1: "Les deux pourcentages de l'énoncé se prennent sur le même tout. Sur quel groupe porte la question ?", hint2: `Imagine $${nb(cent)}$ ${u} : $${nb(p * cent / 100)}$ ${v}, dont $${nb(R(y * cent / 100))}$ ${w}.`,
solution: `Le dernier groupe est inclus dans le deuxième. Le schéma est le même que pour deux évolutions :${schema([[u, '100 %'], `× ${txt(p / 100)}`, [v, `${txt(p)} %`], '× ?', [w, `${txt(y)} %`]])}La proportion cherchée est donc le quotient :\n\n$$\\dfrac{${nb(R(y / 100))}}{${nb(p / 100)}} = ${nb(x / 100)}$$\n\n${mets(c, P(x))}`,
fautes: dits(x,
[p * y / 100, `Tu as multiplié les deux pourcentages. Mais ${P(y)} est déjà le produit des deux proportions : pour retrouver un facteur, on divise.`],
[y, 'Ce pourcentage se prend sur le tout. Relis la question : elle porte sur une partie seulement.'],
[p - y, 'Tu as soustrait les deux pourcentages. Pour savoir quelle part un groupe représente dans un autre, on divise.'],
[100 * p / y, "Tu as divisé dans l'autre sens. Une partie ne peut pas dépasser $100\\,\\%$ du groupe qui la contient."])
});
}
],
4: [
() => {
const [g, u, dm, un, l] = pick(PAQUETS), [a, b] = cherche(() => { const y = pick(l); return [R(y * pick([1.05, 1.1, 1.12, 1.15, 1.2, 1.25])), y]; }, ([x]) => x % (dm > 100 ? 5 : 1) === 0 && x !== 625), r = R(100 * a / b - 100), euros = (x) => (entier(x) ? nb(x) : x.toFixed(2).replace('.', '{,}'));
const x = cherche(() => R(pick([2, 4, 5, 10, 20]) * a / dm), (v) => v >= 1.5 && v <= 6 && entier(20 * v));
return exo({
title: 'Même prix, paquet plus petit', skill: "Calculer l'évolution d'un quotient",
statement: `${g} contenait $${nb(a)}$ ${u}. Le fabricant n'en met plus que $${nb(b)}$ ${u}, sans changer le prix.\n\n**De quel pourcentage le prix au ${un} a-t-il augmenté ?**`,
answer: rep(r), hint1: `Le résultat ne dépend pas du prix. Choisis-en un, par exemple $${euros(x)}$ €, et calcule les deux prix au ${un}.`, hint2: `Le prix au ${un} est un quotient. Le prix ne change pas, mais la quantité est multipliée par $${frac(b, a)}$ : que devient le quotient ?`,
solution: `Le prix au ${un} est le quotient prix ÷ quantité. Le prix ne change pas ; la quantité est multipliée par $${frac(b, a)}$. Le quotient est donc multiplié par l'inverse :\n\n$$${frac(a, b)} = ${nb(R(a / b))}$$\n\nLe prix au ${un} a augmenté de ${P(r)}. Cette hausse discrète s'appelle la « réduflation ».\n\nOn vérifie avec un prix de $${euros(x)}$ € : le prix au ${un} passe de $${euros(R(x * dm / a))}$ € à $${euros(R(x * dm / b))}$ €.`,
fautes: dits(r,
[100 - 100 * b / a, `C'est la baisse de la quantité. Le prix au ${un} est un quotient : quand la quantité est multipliée par un nombre, il est **divisé** par ce nombre.`],
[0, `Le prix du produit n'a pas changé, mais on en a moins pour ce prix : le ${un}, lui, coûte plus cher.`],
[100 * a / b, CENT], [a - b, `C'est la quantité perdue. On demande de combien, en pourcentage, le prix au ${un} a augmenté.`])
});
},
() => {
const [f, sec, x, y] = pick(SECHAGE), de = (/^a/.test(sec) ? "d'" : 'de ') + sec, z = 100 - x, r = (m) => R(m * z / (100 - y)), m = cherche(() => pick([5, 10, 12, 15, 20, 25, 30, 40, 50]), (v) => entier(10 * r(v)) && r(v) !== 1), s = R(m * z / 100), w = 3 * z, e = w * y / (100 - y);
return exo({
title: 'Sécher des fruits', skill: 'Trouver ce qui ne change pas dans une transformation',
statement: `Des ${f} contiennent ${P(x)} d'eau. On en fait sécher $${m}$ kg. Après le séchage, l'eau ne représente plus que ${P(y)} de la masse.\n\n**Quelle masse ${de} obtient-on, en kg ?**`,
answer: rep(r(m)), hint1: "Le séchage retire de l'eau, et seulement de l'eau. Quelle masse reste la même, avant et après ?", hint2: `La matière sèche pèse $${nb(z / 100)} \\times ${m} = ${nb(s)}$ kg. Quelle proportion de la masse finale représente-t-elle ?`,
solution: `Le séchage ne retire que de l'eau : la masse de **matière sèche** ne change pas.${fig(`Deux bandes. En haut, avant le séchage : une partie de matière sèche et une longue partie d'eau, ${m} kg en tout. En bas, après : la même partie de matière sèche et une petite partie d'eau, ? kg en tout.`,
                [[0, 300 - w, `avant : ${m} kg`], [66, e, 'après : ? kg']].map(([h, eau, t]) => T(0, h - 8, t, { a: 'start', g: 700 }) + rect(0, h, w, 28, { fond: C.orange, f: 0.35, c: C.orange }) + rect(w, h, eau, 28, { fond: C.bleu, f: 0.2, c: C.bleu })).join('')
                + T(w / 2 + 150, 19, 'eau', { c: C.bleu }) + T(w + e + 8, 85, 'eau', { a: 'start', c: C.bleu }) + T(0, 114, 'matière sèche : la même masse', { a: 'start', c: C.orange }))}Avant, l'eau représente ${P(x)} de la masse, donc la matière sèche ${P(z)} : $${nb(z / 100)} \\times ${m} = ${nb(s)}$ kg.\n\nAprès, l'eau représente ${P(y)} de la masse, donc ces $${nb(s)}$ kg en sont ${P(100 - y)}. On cherche le tout :\n\n$$\\dfrac{${nb(s)}}{${nb((100 - y) / 100)}} = ${nb(r(m))}$$\n\nOn obtient $${nb(r(m))}$ kg ${de}.`,
fautes: dits(r(m),
[m * (z + y) / 100, "Tu as soustrait les deux pourcentages d'eau. Mais ils ne se prennent pas sur la même masse : l'un avant le séchage, l'autre après."],
[s, `C'est la masse de matière sèche. Les ${sec} contiennent encore un peu d'eau : quelle proportion de leur masse la matière sèche représente-t-elle ?`],
[s * (100 + y) / 100, `Tu as ajouté ${P(y)} de la matière sèche. Or ces ${P(y)} se prennent sur la masse finale, celle que l'on cherche.`],
[m * y / 100, `Tu as pris ${P(y)} de la masse de départ. Ce pourcentage concerne la masse finale, et il s'agit de l'eau.`])
});
},
() => {
const [g, D, X] = pick(DEUX), [a, t] = cherche(() => [pick(D), pick(X)], ([d, x]) => entier(d * (100 + x) ** 2 / 10000)), p = Math.abs(t), k = R(1 + t / 100), z = R(k * k), b = R(a * z), mot = t < 0 ? 'baisse' : 'hausse', e = Math.abs(z - 1);
return exo({
title: 'Deux évolutions identiques à retrouver', skill: 'Retrouver un taux répété deux fois',
statement: `En deux ans, ${g} passe de $${nb(a)}$ à $${nb(b)}$. La ${mot}, en pourcentage, a été la même chacune des deux années.\n\n**De quel pourcentage est cette ${mot} annuelle ?**`,
answer: rep(p), hint1: "Appelle $CM$ le coefficient d'une année. Par quel nombre le départ est-il multiplié au bout de deux ans ?", hint2: `Le coefficient des deux années est $${nb(b)} \\div ${nb(a)} = ${nb(z)}$. Il est égal à $CM \\times CM$.`,
solution: `Soit $CM$ le coefficient d'une année. En deux ans, on multiplie deux fois par $CM$ :\n\n$$CM^2 = \\dfrac{${nb(b)}}{${nb(a)}} = ${nb(z)}$$\n\nUn coefficient multiplicateur est positif, donc $CM = \\sqrt{${nb(z)}} = ${nb(k)}$.${schema([['départ', txt(a)], `× ${txt(k)}`, ['1 an', txt(R(a * k))], `× ${txt(k)}`, ['2 ans', txt(b)]], `× ${txt(z)}`)}C'est une ${mot} de ${P(p)} par an.`,
fautes: dits(p,
[e * 50, `Tu as partagé l'évolution totale en deux. Mais la deuxième ${mot} s'applique à une valeur déjà modifiée : cherche un nombre qui, multiplié par lui-même, donne le coefficient global.`],
[e * 100, "C'est l'évolution sur les deux années. On cherche celle d'une seule année, faite deux fois de suite."],
[[z * 50, Math.abs(z * 50 - 100)], "Tu as divisé le coefficient global par $2$. Appliquer deux fois un coefficient, c'est l'élever au carré."], [100 * k, ECART])
});
},
() => {
const g = pick(['un potager', 'une affiche', 'une serre', 'un parking', 'une pelouse', 'une terrasse']), [x, y] = cherche(() => [pick([10, 20, 25, 30, 40, 50]), pick([-40, -30, -25, -20, -15, -10, 10, 20])], ([c, d]) => { const e = Math.abs(c + d + c * d / 100); return e >= 2 && e !== Math.abs(c + d) && Math.abs(Math.abs(c * d) - 100 * e) > 1e-6; });
const k = R(1 + x / 100), m = R(1 + y / 100), z = R(k * m), t = R(100 * z - 100), va = (v) => (v > 0 ? 'augmente' : 'diminue'), s = (v) => `${v > 0 ? '+' : '\u2212'} ${Math.abs(v)} %`;
return exo({
title: "L'aire d'un rectangle modifié", skill: 'Appliquer deux coefficients à un produit',
statement: `On redessine ${g} rectangulaire. Sa longueur augmente de ${P(x)} et sa largeur ${va(y)} de ${P(Math.abs(y))}. Le nouveau contour est en pointillés.${fig(`Un rectangle en trait plein et le rectangle redessiné, en pointillés, avec un coin commun. Longueur : ${s(x)}. Largeur : ${s(y)}.`,
                rect(0, 0, 150, 90, { fond: C.bleu, f: 0.12, c: C.bleu }) + rect(0, 0, 150 * k, 90 * m, { c: C.rouge, d: '6 4' }) + T(75 * (1 + k), -9, s(x), { c: C.rouge }) + T(-8, 45 * (1 + m) + 5, s(y), { a: 'end', c: C.rouge }))}**Son aire ${va(t)}. De quel pourcentage ?**`,
answer: rep(Math.abs(t)), hint1: "L'aire est un produit, longueur × largeur. Que devient-elle quand chaque facteur est multiplié par un nombre ?", hint2: `La longueur est multipliée par $${nb(k)}$ et la largeur par $${nb(m)}$. Essaie avec un rectangle de $10$ m sur $10$ m.`,
solution: `La longueur est multipliée par $${nb(k)}$ et la largeur par $${nb(m)}$. Leur produit, l'aire, est donc multiplié par :\n\n$$${nb(k)} \\times ${nb(m)} = ${nb(z)}$$\n\n$${nb(z)} - 1 = ${nb(R(z - 1))}$ : l'aire ${va(t)} de ${P(Math.abs(t))}. C'est la même règle que pour deux évolutions successives.`,
fautes: dits(Math.abs(t),
[Math.abs(x + y), "Tu as ajouté les deux pourcentages, avec leur signe. L'aire est un produit : ce sont les coefficients multiplicateurs que l'on multiplie."],
[Math.abs(x * y) / 100, PRODUIT], [100 * z, "C'est l'aire finale, en pourcentage de l'aire de départ. On demande l'écart avec $100\\,\\%$."])
});
},
() => {
const [g, h] = pick(ACHATS), [a, b, p] = cherche(() => [rnd(7, 22) * 5, rnd(2, 8) * 5, pick([20, 25, 30, 40, 50, 60])], ([x, y, z]) => x >= y + 10 && x + y !== 100 && entier(y * z / 100) && entier(10 * y * z / (x + y))), e = b * p / 100, S = a + b, r = R(100 * e / S);
return exo({
title: 'Une remise sur un seul article', skill: 'Calculer un taux global à partir des prix',
statement: `Un magasin affiche : « $-${p}\\,\\%$ sur l'article le moins cher ». On achète ${g} à $${a}$ € et ${h} à $${b}$ €.\n\n**De quel pourcentage est la remise sur l'ensemble de l'achat ?**`,
answer: rep(r), hint1: "La remise ne porte que sur un article. Combien d'euros économise-t-on ? Sur quel prix total ?", hint2: `On économise $${nb(p / 100)} \\times ${b} = ${e}$ €. Sans remise, on paierait $${a} + ${b} = ${S}$ €.`,
solution: `La remise porte sur l'article à $${b}$ € : $${nb(p / 100)} \\times ${b} = ${e}$ €.\n\nSans remise, on paierait $${a} + ${b} = ${S}$ €. On compare l'économie à ce prix total :\n\n$$\\dfrac{${e}}{${S}} = ${nb(R(e / S))}$$\n\nLa remise sur l'ensemble est de ${P(r)}, loin des ${P(p)} affichés.`,
fautes: dits(r,
[p / 2, "C'est la moitié de la remise affichée. Ce serait juste avec deux articles au même prix : compare plutôt les euros économisés au prix total."],
[p, "Cette remise ne porte que sur l'article le moins cher. Compare les euros économisés au prix des deux articles."],
[e, "C'est la remise en euros. Pour un pourcentage, compare-la au prix des deux articles, avant la remise."],
[100 * e / (S - e), 'Tu as divisé par le prix payé. Une remise se calcule sur le prix de départ, avant la remise.'],
[100 * e / a, "Tu as comparé l'économie au prix d'un seul article. La question porte sur l'ensemble de l'achat."])
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2N5"] = "5cef5f";
