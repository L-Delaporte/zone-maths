// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js, js/familles/1A2.js : ne pas modifier.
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
_XDROITE: 'Écrire l\'équation réduite sous la forme $y = mx + p$.',
_xeq(m, p) {
return `y=${this.polyPlain([m, p])}`;
},
_1re_poly(terms) {
return this.poly(terms.map(([c, m]) => [typeof c === 'string' && /^-?\d+$/.test(c) ? Number(c) : c, m]));
},
_x1A2app() {
const fa = this.randInt(-9, 9);
const dfa = this.randNonZero(-8, 8);
const a = this.randInt(-3, 5);
const h = this.randChoice([0.1, -0.1, 0.01, 0.02, -0.05, 0.2]);
const v = fa + dfa * h;
return this.makeExact('1A2', 2, 'Approximation affine',
'Calculer une valeur approchée de $f(a + h)$ par $f(a) + f\'(a)h$',
`Une fonction $f$ dérivable vérifie $f(${a}) = ${fa}$ et $f'(${a}) = ${dfa}$. Donner la valeur approchée de $f(${this.dec(a + h)})$ obtenue avec l'approximation affine $f(a + h) \\approx f(a) + f'(a)h$.`,
this._xd(v),
'Repère $a$ et $h$ : $a + h$ doit valoir le nombre demandé.',
`Ici $h$ est l'écart entre $${this.dec(a + h)}$ et $${a}$.`,
`$h = ${this.dec(h)}$, donc $f(${this.dec(a + h)}) \\approx ${fa} + ${this.paren(dfa)} \\times ${this.paren(this.dec(h))} = ${this.dec(v)}$. La tangente en $${a}$ approche la courbe au voisinage de $${a}$.`,
{ instruction: 'Saisir la valeur approchée (nombre décimal).' });
},
_x1A2vit() {
const a = this.randChoice([0.5, 1, 2, 3, 4.9, 5]);
const b = this.randInt(0, 12);
const t0 = this.randInt(1, 6);
const v = 2 * a * t0 + b;
return this.makeExact('1A2', 2, 'Vitesse instantanée',
'Interpréter le nombre dérivé comme une vitesse instantanée',
`Un mobile parcourt la distance $d(t) = ${this.poly([[this.dec(a), 't^2'], [b, 't']])}$ (en mètres) au bout de $t$ secondes. Sa vitesse instantanée à l'instant $t$ est $d'(t)$. Calculer sa vitesse à l'instant $t = ${t0}$ s (en m/s).`,
this._xd(v),
'La vitesse instantanée est le nombre dérivé de la distance par rapport au temps : écris le taux de variation entre $t$ et $t + h$, simplifie par $h$, puis fais tendre $h$ vers $0$.',
`$d(${t0}) = ${this.dec(a * t0 * t0 + b * t0)}$ ; développe $d(${t0} + h)$, soustrais $d(${t0})$, puis divise par $h$.`,
`Pour $h \\neq 0$ : $\\dfrac{d(${t0} + h) - d(${t0})}{h} = ${this.poly([[this.dec(a), 'h'], [this.dec(v), '']])}$. Quand $h$ tend vers $0$, ce taux tend vers $${this.dec(v)}$, donc $d'(${t0}) = ${this.dec(v)}$ m/s.`,
{ instruction: 'Saisir un nombre (entier ou décimal).' });
},
_x1A2lim() {
const c = this.randNonZero(-4, 4);
const d = this.randInt(-6, 6);
const a = this.randNonZero(-3, 4);
return this.makeExact('1A2', 3, 'Nombre dérivé comme limite',
'Calculer un taux de variation et déterminer le nombre dérivé comme limite',
`Soit $f(x) = ${this.polyX([c, d, 0])}$ et $h \\neq 0$. Le taux de variation $\\dfrac{f(${a} + h) - f(${a})}{h}$ s'écrit $\\alpha h + \\beta$, avec $\\alpha$ et $\\beta$ réels. Déterminer $\\alpha$ et $\\beta$ (on en déduit $f'(${a})$ en faisant tendre $h$ vers $0$).`,
`(${c};${2 * c * a + d})`,
`Développe $f(${a} + h)$ en utilisant $(${a} + h)^2 = ${a * a} + ${2 * a}h + h^2$.`.replace('+ 0h + ', '+ ').replace('+ -', '- '),
'Simplifie par $h$ : le terme constant restant est la limite, c\'est-à-dire le nombre dérivé.',
`$f(${a} + h) - f(${a}) = ${this.poly([[c, 'h^2'], [2 * c * a + d, 'h']])}$, donc le taux vaut $${this.poly([[c, 'h'], [2 * c * a + d, '']])}$ : $\\alpha = ${c}$, $\\beta = ${2 * c * a + d}$. Quand $h$ tend vers $0$, il tend vers $${2 * c * a + d} = f'(${a})$.`,
{ instruction: 'Saisir (α ; β), par exemple (3;-2).' });
},
_x1A2cm() {
const a = this.randChoice([0.01, 0.02, 0.05, 0.1, 0.5]);
const b = this.randInt(2, 30);
const c = this.randInt(100, 2000);
const q0 = this.randChoice([10, 20, 40, 50, 100, 200]);
const v = 2 * a * q0 + b;
return this.makeExact('1A2', 3, 'Coût marginal',
'Interpréter le nombre dérivé en contexte : coût marginal',
`Le coût de production de $q$ objets est $C(q) = ${this.dec(a)}q^2 + ${b}q + ${c}$ (en euros). On assimile le coût marginal au nombre dérivé $C'(q)$. Calculer le coût marginal pour $q = ${q0}$.`,
this._xd(v),
'Le coût marginal est le nombre dérivé de la fonction coût.',
'Nombres dérivés usuels : celui de $q \\mapsto q^2$ vaut $2q$, celui de $q \\mapsto q$ vaut $1$, celui d\'une constante est nul.',
`$C'(q) = ${this.poly([[this.dec(2 * a), 'q'], [b, '']])}$, donc $C'(${q0}) = ${2 * a === 1 ? q0 : `${this.dec(2 * a)} \\times ${q0}`} + ${b} = ${this.dec(v)}$ € : produire un objet de plus coûte environ $${this.dec(v)}$ €.`,
{ instruction: 'Saisir un nombre (entier ou décimal).' });
},
_1A2_func(kinds) {
const kind = this.randChoice(kinds || ['quad', 'quad', 'inv', 'cube']);
if (kind === 'quad') {
const a = this.randNonZero(-3, 4);
const b = this.randInt(-6, 6);
const c = this.randInt(-6, 6);
return { kind, a, s: this.polyX([a, b, c]), f: (x) => a * x * x + b * x + c, df: (x) => 2 * a * x + b, dfs: this.polyX([2 * a, b]) };
}
if (kind === 'cube') {
const a = this.randChoice([1, -1, 2]);
const b = this.randInt(-4, 4);
const c = this.randInt(-5, 5);
return { kind, a, s: this.polyX([a, 0, b, c]), f: (x) => a * x ** 3 + b * x + c, df: (x) => 3 * a * x * x + b, dfs: this.polyX([3 * a, 0, b]) };
}
const k = this.randChoice([1, 2, 3, 4, 6, -2, -3]);
return { kind, s: `${k < 0 ? '-' : ''}\\frac{${Math.abs(k)}}{x}`, k, f: (x) => k / x, df: (x) => -k / (x * x), dfs: `${k > 0 ? '-' : ''}\\frac{${Math.abs(k)}}{x^2}` };
},
gen_1A2(tier) {
const xq = this._lyX('1A2', tier, [3, 2, 1, 3][tier - 1]);
if (xq) return xq;
if (tier === 1) {
const fam = this.randInt(0, 2);
if (fam === 0) {
const a = this.randNonZero(-3, 3);
const b = this.randInt(-5, 5);
const c = this.randInt(-5, 5);
const x0 = this.randInt(-3, 3);
const h = this.randInt(1, 3);
const f = (x) => a * x * x + b * x + c;
const tau = (f(x0 + h) - f(x0)) / h;
return this.makeMcq('1A2', 1, 'Taux de variation entre deux valeurs',
"Calculer $\\frac{f(b) - f(a)}{b - a}$",
`Soit $f(x) = ${this.polyX([a, b, c])}$. Calculer le taux de variation de $f$ entre $${x0}$ et $${x0 + h}$.`,
`$${tau}$`,
[`$${f(x0 + h) - f(x0)}$`, `$${-tau}$`, `$${2 * a * x0 + b}$`, `$${tau + h}$`, `$${f(x0 + h) + f(x0)}$`],
"Le taux de variation de $f$ entre $a$ et $b$ est $\\frac{f(b) - f(a)}{b - a}$.",
`Calcule d'abord les images $f(${x0})$ et $f(${x0 + h})$.`,
`$\\frac{f(${x0 + h}) - f(${x0})}{${x0 + h} - ${this.paren(x0)}} = \\frac{${f(x0 + h)} - ${this.paren(f(x0))}}{${h}} = ${tau}$.`
);
}
if (fam === 1) {
const x0 = this.randInt(-3, 3);
const y0 = this.randInt(-4, 4);
let dx = this.randNonZero(-4, 4);
const dy = this.randNonZero(-6, 6);
const x1 = x0 + dx;
const y1 = y0 + dy;
const m = this.frac(dy, dx);
return this.makeMcq('1A2', 1, 'Nombre dérivé et pente de la tangente',
"Lire $f'(a)$ comme coefficient directeur de la tangente",
`La tangente à la courbe $\\mathcal{C}_f$ au point $A(${x0} ; ${y0})$ passe par le point $B(${x1} ; ${y1})$. Que vaut $f'(${x0})$ ?`,
`$f'(${x0}) = ${m}$`,
[`$f'(${x0}) = ${this.frac(dx, dy)}$`, `$f'(${x0}) = ${this.frac(-dy, dx)}$`, `$f'(${x0}) = ${y0}$`, `$f'(${x0}) = ${this.frac(y1, x1 === 0 ? 1 : x1)}$`],
"$f'(a)$ est le coefficient directeur de la tangente au point d'abscisse $a$.",
"Coefficient directeur de $(AB)$ : $\\frac{y_B - y_A}{x_B - x_A}$.",
`$f'(${x0}) = \\frac{y_B - y_A}{x_B - x_A} = \\frac{${y1} - ${this.paren(y0)}}{${x1} - ${this.paren(x0)}} = ${m}$.`
);
}
const x0 = this.randInt(-4, 4);
const m = this.randNonZero(-5, 5);
const p = this.randInt(-6, 6);
const fx0 = m * x0 + p;
return this._xa([`(${fx0};${m})`, `Saisir (f(${x0}) ; f'(${x0})).`], '1A2', 1, 'Lecture de la tangente',
"Lire $f(a)$ et $f'(a)$ sur l'équation de la tangente",
`La tangente à $\\mathcal{C}_f$ au point d'abscisse $${x0}$ a pour équation $y = ${this.poly([[m, 'x'], [p, '']])}$. Que valent $f(${x0})$ et $f'(${x0})$ ?`,
`$f(${x0}) = ${fx0}$ et $f'(${x0}) = ${m}$`,
[`$f(${x0}) = ${m}$ et $f'(${x0}) = ${fx0}$`, `$f(${x0}) = ${p}$ et $f'(${x0}) = ${m}$`, `$f(${x0}) = ${fx0}$ et $f'(${x0}) = ${p}$`, `$f(${x0}) = ${p}$ et $f'(${x0}) = ${x0}$`],
"La tangente passe par le point $(a ; f(a))$ et a pour coefficient directeur $f'(a)$.",
`Calcule l'ordonnée du point de la tangente d'abscisse $${x0}$.`,
`Le coefficient directeur de la tangente est $f'(${x0}) = ${m}$ et le point de contact a pour ordonnée $f(${x0}) = ${m} \\times ${this.paren(x0)}${this._1re_sg(p)} = ${fx0}$.`
);
}
if (tier === 2) {
const F = this._1A2_func(['quad', 'quad', 'inv', 'cube', 'sqrt']);
if (F.kind === 'sqrt' || F.s === undefined) {
const k = this.randInt(1, 6);
const x0 = k * k;
return this.makeMcq('1A2', 2, 'Nombre dérivé de la fonction racine carrée',
"Utiliser le nombre dérivé de la fonction racine carrée (résultat admis)",
`Soit $f(x) = \\sqrt{x}$. On admet que, pour tout réel $a > 0$, $f'(a) = \\frac{1}{2\\sqrt{a}}$. Calculer $f'(${x0})$.`,
`$f'(${x0}) = ${this.frac(1, 2 * k)}$`,
[`$f'(${x0}) = ${this.frac(1, k)}$`, `$f'(${x0}) = ${2 * k}$`, `$f'(${x0}) = ${this.frac(1, 2 * x0)}$`, `$f'(${x0}) = ${k}$`],
"Remplace $a$ par la valeur demandée dans $f'(a) = \\frac{1}{2\\sqrt{a}}$.",
`$\\sqrt{${x0}} = ${k}$.`,
`$f'(${x0}) = \\frac{1}{2\\sqrt{${x0}}} = \\frac{1}{2 \\times ${k}} = ${this.frac(1, 2 * k)}$.`
);
}
let x0 = this.randInt(-3, 3);
if (F.kind === 'inv' && x0 === 0) x0 = this.randChoice([1, 2, -1, -2, 3]);
const v = F.df(x0);
const vs = F.kind === 'inv' ? this.frac(-F.k, x0 * x0) : String(v);
const wrong = F.kind === 'inv'
? [this.frac(F.k, x0 * x0), this.frac(F.k, x0), this.frac(-F.k, x0), this.frac(-F.k, 2 * x0)]
: [String(F.f(x0)), String(-v), String(v + 2), String(F.df(x0 + 1))];
const arg = x0 === 0 ? 'h' : `${x0} + h`;
let hint2; let sol;
if (F.kind === 'inv') {
const den = x0 === 1 ? arg : `${this.paren(x0)}(${arg})`;
hint2 = `Réduis $\\frac{${F.k}}{${arg}} - f(${x0})$ au même dénominateur $${den}$.`;
sol = `Pour $h \\neq 0$ assez petit : $f(${arg}) - f(${x0}) = \\frac{${this.coefStr(-F.k, 'h')}}{${den}}$, donc $\\frac{f(${arg}) - f(${x0})}{h} = \\frac{${-F.k}}{${den}}$. Quand $h$ tend vers $0$, ce taux tend vers $${vs}$, donc $f'(${x0}) = ${vs}$.`;
} else {
const diff = F.kind === 'cube' ? [[F.a, 'h^3'], [3 * F.a * x0, 'h^2'], [v, 'h']] : [[F.a, 'h^2'], [v, 'h']];
const tau = F.kind === 'cube' ? [[F.a, 'h^2'], [3 * F.a * x0, 'h'], [v, '']] : [[F.a, 'h'], [v, '']];
hint2 = `${F.f(x0) === v ? `Calcule $f(${x0})$` : `$f(${x0}) = ${F.f(x0)}$`} ; développe $f(${arg})$, soustrais $f(${x0})$, puis divise par $h$.`;
sol = `Pour $h \\neq 0$ : $f(${arg}) - f(${x0}) = ${this.poly(diff)}$, donc $\\frac{f(${arg}) - f(${x0})}{h} = ${this.poly(tau)}$. Quand $h$ tend vers $0$, ce taux tend vers $${v}$, donc $f'(${x0}) = ${vs}$.`;
}
return this.makeMcq('1A2', 2, 'Calcul d\'un nombre dérivé',
"Calculer $f'(a)$ à partir du taux de variation",
`Soit $f(x) = ${F.s}$. À l'aide du taux de variation, calculer le nombre dérivé $f'(${x0})$.`,
`$f'(${x0}) = ${vs}$`,
wrong.map((w) => `$f'(${x0}) = ${w}$`),
"Écris le taux de variation $\\frac{f(a + h) - f(a)}{h}$, simplifie par $h$, puis fais tendre $h$ vers $0$.",
hint2,
sol
);
}
if (tier === 3) {
const F = this._1A2_func();
let x0 = this.randInt(-3, 3);
if (F.kind === 'inv' && x0 === 0) x0 = this.randChoice([1, 2, -1, -2]);
let m; let p; let ms; let ps; let fx0s;
if (F.kind === 'inv') {
m = [-F.k, x0 * x0];
p = [2 * F.k, x0];
ms = this.frac(m[0], m[1]);
ps = this.frac(p[0], p[1]);
fx0s = this.frac(F.k, x0);
} else {
m = F.df(x0); p = F.f(x0) - m * x0;
ms = String(m); ps = String(p); fx0s = String(F.f(x0));
}
const eq = (a, b) => `$y = ${this._1re_poly([[a, 'x'], [b, '']])}$`;
const fac = x0 === 0 ? 'x' : `(x ${this.formatSign(-x0)})`;
const coef = ms === '0' ? '' : ms === '1' ? fac : ms === '-1' ? `-${fac}` : `${ms}${fac}`;
const cst = fx0s === '0' ? '' : String(fx0s).startsWith('-') ? `${coef ? ' - ' : '-'}${String(fx0s).slice(1)}` : `${coef ? ' + ' : ''}${fx0s}`;
const tgt = (coef + cst) || '0';
const wrongP = F.kind === 'inv' ? this.frac(F.k, x0) : String(F.f(x0));
const wrongP2 = F.kind === 'inv' ? this.frac(-2 * F.k, x0) : String(F.f(x0) + m * x0);
return this._xa([this._xeq(m, p), this._XDROITE, null, 'equationDroite'], '1A2', 3, 'Équation de la tangente',
"Appliquer $y = f'(a)(x - a) + f(a)$",
`Soit $f(x) = ${F.s}$. Déterminer l'équation réduite de la tangente à $\\mathcal{C}_f$ au point d'abscisse $${x0}$.`,
eq(ms, ps),
[eq(ms, wrongP), eq(wrongP, ms), eq(ms, wrongP2), eq(F.kind === 'inv' ? this.frac(F.k, x0 * x0) : String(-m), ps), F.kind === 'inv' ? eq(ms, this.frac(-2 * F.k, x0)) : eq(String(m), String(p + 1)), F.kind === 'inv' ? eq(this.frac(-F.k, x0), ps) : eq(String(m + 1), String(p))],
"Formule : $y = f'(a)(x - a) + f(a)$.",
`Avec les nombres dérivés usuels, $f'(x) = ${F.dfs}$ ; calcule $f(${x0})$ et $f'(${x0})$.`,
`$f(${x0}) = ${fx0s}$ et $f'(${x0}) = ${ms}$. Donc ${x0 === 0 || ms === '0' ? '' : `$y = ${tgt}$, soit `}${eq(ms, ps)}.`
);
}
const fam = this.randInt(0, 2);
if (fam === 0) {
const a = this.randNonZero(-3, 3);
const b = this.randInt(-6, 6);
const c = this.randInt(-5, 5);
let m;
do { m = this.randInt(-6, 6); } while (m === b);
const xs = this.frac(m - b, 2 * a);
return this.makeMcq('1A2', 4, 'Tangente parallèle à une droite donnée',
"Traduire le parallélisme par l'égalité des coefficients directeurs",
`Soit $f(x) = ${this.polyX([a, b, c])}$. En quel point de $\\mathcal{C}_f$ la tangente est-elle parallèle à la droite d'équation $y = ${this.poly([[m, 'x'], [this.randInt(-5, 5), '']])}$ ? Donner l'abscisse de ce point.`,
`$x = ${xs}$`,
[`$x = ${this.frac(m + b, 2 * a)}$`, `$x = ${this.frac(m - b, a)}$`, `$x = ${this.frac(b - m, 2 * a)}$`, `$x = ${this.frac(m, 2 * a)}$`, `$x = ${this.frac(m - b + 1, 2 * a)}$`, `$x = ${this.frac(2 * (m - b), a)}$`],
"Deux droites sont parallèles si et seulement si elles ont le même coefficient directeur.",
`Avec les nombres dérivés usuels, $f'(x) = ${this.polyX([2 * a, b])}$ ; résous $f'(x) = ${m}$.`,
`$f'(x) = ${this.polyX([2 * a, b])}$. $f'(x) = ${m} \\iff ${2 * a}x = ${m - b} \\iff x = ${xs}$.`
);
}
if (fam === 1) {
const r1 = this.randInt(-4, 2);
const r2 = r1 + this.randInt(1, 4);
const p = -3 * (r1 + r2);
const q = 6 * r1 * r2;
const r = this.randInt(-5, 5);
return this._xa([`(${r1};${r2})`, 'Saisir les deux abscisses dans l\'ordre croissant : (x1 ; x2).'], '1A2', 4, 'Tangentes horizontales',
"Résoudre $f'(x) = 0$",
`Soit $f(x) = ${this.polyX([2, p, q, r])}$. En quels points de la courbe $\\mathcal{C}_f$ la tangente est-elle horizontale ? Donner leurs abscisses.`,
`$x = ${r1}$ et $x = ${r2}$`,
[`$x = ${-r2}$ et $x = ${-r1}$`, `$x = ${r1}$ uniquement`, (r1 * r2 === 0 || 2 * r1 + r2 === 0 || r1 + 2 * r2 === 0) ? `$x = ${r1 + 1}$ et $x = ${r2 + 1}$` : `$x = ${r1 + r2}$ et $x = ${r1 * r2}$`, `$x = ${r1 - 1}$ et $x = ${r2 + 1}$`],
"Une tangente est horizontale lorsque son coefficient directeur $f'(a)$ est nul.",
`Avec les nombres dérivés usuels, $f'(x) = ${this.polyX([6, 2 * p, q])}$ ; factorise par 6.`,
`$f'(x) = ${this.polyX([6, 2 * p, q])} = 6(${this.polyX([1, -(r1 + r2), r1 * r2])})$. Ce trinôme a pour racines $${r1}$ et $${r2}$ (somme $${r1 + r2}$, produit $${r1 * r2}$). Les tangentes horizontales sont aux points d'abscisses $${r1}$ et $${r2}$.`
);
}
const a = this.randNonZero(-2, 2);
const b = this.randInt(-4, 4);
const c = this.randInt(-4, 4);
let x0; let m;
do { x0 = this.randInt(-3, 3); m = 2 * a * x0 + b; } while (m === 0);
const fx0 = a * x0 * x0 + b * x0 + c;
const xi = this.frac(m * x0 - fx0, m);
return this.makeMcq('1A2', 4, 'Intersection d\'une tangente avec l\'axe des abscisses',
"Écrire la tangente puis résoudre $y = 0$",
`Soit $f(x) = ${this.polyX([a, b, c])}$ et $T$ la tangente à $\\mathcal{C}_f$ au point d'abscisse $${x0}$. En quelle abscisse $T$ coupe-t-elle l'axe des abscisses ?`,
`$x = ${xi}$`,
[`$x = ${this.frac(m * x0 + fx0, m)}$`, `$x = ${this.frac(fx0, m)}$`, `$x = ${this.frac(-fx0, m)}$`, `$x = ${this.frac(m * x0 - fx0, -m)}$`, `$x = ${this.frac(m * x0 - fx0 + m, m)}$`, `$x = ${this.frac(m * x0 - fx0 - m, m)}$`, `$x = ${this.frac(m, m * x0 - fx0 === 0 ? 1 : m * x0 - fx0)}$`],
"Commence par l'équation $y = f'(a)(x - a) + f(a)$.",
`Avec les nombres dérivés usuels, $f'(x) = ${this.polyX([2 * a, b])}$ ; calcule $f(${x0})$ et $f'(${x0})$.`,
`$f(${x0}) = ${fx0}$ et $f'(${x0}) = ${m}$, donc $T : y = ${this.poly([[m, 'x'], [fx0 - m * x0, '']])}$. $y = 0 \\iff ${m === 1 ? '' : `${this.coefStr(m, 'x')} = ${m * x0 - fx0} \\iff `}x = ${xi}$.`
);
}
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1A2': { 2: ['_x1A2app', '_x1A2vit'], 3: ['_x1A2lim', '_x1A2cm'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
const t = (L._LYX[ch] = L._LYX[ch] || {});
(t[tier] = t[tier] || []).push(name);
};
const COL = 'var(--primary, #2563eb)';
const COL2 = 'var(--fig-rouge, #dc2626)';
const R = (v) => Math.round(v * 100) / 100;
const pt = (x, y) => `(${x} ; ${y})`;
const slopeTex = (x1, y1, x2, y2) => (x2 > x1 ? `\\frac{${y2 - y1}}{${x2 - x1}}` : `\\frac{${y1 - y2}}{${x1 - x2}}`);
const par = (v) => (v < 0 ? `(${v})` : String(v));
const tanTex = (m, a, y0) => {
const fac = a === 0 ? 'x' : `(x ${a < 0 ? '+' : '-'} ${Math.abs(a)})`;
const v = Number.isInteger(m) ? String(m) : `${m < 0 ? '-' : ''}\\frac{${Math.abs(Math.round(m * 2))}}{2}`;
const lead = m === 1 ? fac : m === -1 ? `-${fac}` : `${v}${fac}`;
return `${lead}${y0 === 0 ? '' : ` ${y0 < 0 ? '-' : '+'} ${Math.abs(y0)}`}`;
};
const segs = (f, xa, xb, ymin, ymax) => {
const inside = (x) => { const y = f(x); return y >= ymin - 1e-9 && y <= ymax + 1e-9; };
const edge = (u, v) => {
const iu = inside(u);
for (let k = 0; k < 40; k++) { const m = (u + v) / 2; if (inside(m) === iu) u = m; else v = m; }
return iu ? u : v;
};
const n = 600;
const out = [];
let start = inside(xa) ? xa : null;
let prev = xa;
for (let i = 1; i <= n; i++) {
const x = xa + ((xb - xa) * i) / n;
const ins = inside(x);
if (start === null && ins) start = edge(prev, x);
else if (start !== null && !ins) { out.push([start, edge(prev, x)]); start = null; }
prev = x;
}
if (start !== null) out.push([start, xb]);
return out.filter(([u, v]) => v - u > 1e-6);
};
const bez = (f, df, u, v, X, Y) => {
const h = (v - u) / 3;
return `M ${R(X(u))} ${R(Y(f(u)))} C ${R(X(u + h))} ${R(Y(f(u) + df(u) * h))} ${R(X(v - h))} ${R(Y(f(v) - df(v) * h))} ${R(X(v))} ${R(Y(f(v)))}`;
};
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const ftex = (n, d = 1) => {
if (d < 0) { n = -n; d = -d; }
const g = gcd(n, d); n /= g; d /= g;
return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
};
const htex = (v) => (Number.isInteger(v) ? String(v) : ftex(Math.round(v * 2), 2));
const hraw = (v) => (Number.isInteger(v) ? v : [Math.round(v * 2), 2]);
const lineTex = (m, p) => {
let s = m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '-x' : `${htex(m)}x`;
if (p !== 0 || m === 0) s += s ? ` ${p < 0 ? '-' : '+'} ${htex(Math.abs(p))}` : htex(p);
return `y = ${s}`;
};
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g1Curve(f, df, xa, xb, win, label, extra) {
return this._figPlane(Object.assign({}, win, { label }), (X, Y) => {
const d = segs(f, xa, xb, win.ymin, win.ymax).map(([u, v]) => bez(f, df, u, v, X, Y)).join(' ');
return `<path d="${d}" fill="none" stroke="${COL}" stroke-width="2.2"/>${extra ? extra(X, Y) : ''}`;
});
},
_g1Line(m, x0, y0, win, X, Y) {
let u1 = win.xmin;
let u2 = win.xmax;
if (m !== 0) {
const ua = x0 + (win.ymin - y0) / m;
const ub = x0 + (win.ymax - y0) / m;
u1 = Math.max(win.xmin, Math.min(ua, ub));
u2 = Math.min(win.xmax, Math.max(ua, ub));
}
const y = (x) => y0 + m * (x - x0);
return `<line x1="${R(X(u1))}" y1="${R(Y(y(u1)))}" x2="${R(X(u2))}" y2="${R(Y(y(u2)))}" stroke="${COL2}" stroke-width="2" stroke-dasharray="6 4"/>`;
},
_g1Dot(x, y, name, m, X, Y) {
const right = m < 0;
return `<circle cx="${R(X(x))}" cy="${R(Y(y))}" r="3.4" fill="${this._FIG_INK}"/>`
+ this._figT(R(X(x) + (right ? 8 : -8)), R(Y(y) - 8), name, { size: 13, weight: 700, anchor: right ? 'start' : 'end' });
},
_g1A2pick(ms) {
for (;;) {
const m = this.randChoice(ms);
const c = this.randChoice([-1.5, -1, -0.5, 0, 0.5, 1, 1.5]);
const d = this.randChoice([-0.5, 0, 0, 0.5]);
if (c === 0 && d === 0) continue;
if (d !== 0 && c !== 0 && Math.abs(c / d) < 2) continue;
const p = (t) => m * t + c * t * t + d * t * t * t;
let ok = true;
for (let t = -6; t <= 6; t++) if (Math.abs(p(t) - Math.round(p(t))) > 1e-9) ok = false;
if (!ok) continue;
const a = this.randInt(-2, 2);
const y0 = this.randInt(-2, 2);
if (a === 0 && y0 === 0) continue;
const f = (x) => y0 + p(x - a);
const df = (x) => m + 2 * c * (x - a) + 3 * d * (x - a) * (x - a);
return { m, c, d, a, y0, f, df };
}
},
_g1A2nodes(f, win) {
const out = [];
for (let x = win.xmin; x <= win.xmax; x++) { const y = Math.round(f(x)); if (y >= win.ymin && y <= win.ymax) out.push([x, y]); }
return out;
},
_g1A2node2(a, y0, m, win, f) {
const h = Number.isInteger(m) ? 1 : 2;
for (const s of [h, -h]) {
const y = y0 + m * s;
if (Math.abs(f(a + s) - y) < 1e-9) continue;
if (a + s >= win.xmin && a + s <= win.xmax && y >= win.ymin && y <= win.ymax) return [a + s, y];
}
return null;
},
_g1A2fig(ms) {
for (;;) {
const C = this._g1A2pick(ms);
const { a, y0, m, f, df } = C;
const win = { xmin: Math.min(-1, a - 3), xmax: Math.max(1, a + 3), ymin: Math.min(-1, y0 - 4), ymax: Math.max(1, y0 + 4) };
const nodes = this._g1A2nodes(f, win);
const B = this._g1A2node2(a, y0, m, win, f);
if (nodes.length < 4 || !B) continue;
const label = `Courbe de la fonction f passant par les points ${nodes.map(([x, y]) => pt(x, y)).join(', ')}. Point A ${pt(a, y0)}. `
+ `Tangente en A, en pointillés, passant par les points ${pt(a, y0)} et ${pt(B[0], B[1])}.`;
const fig = this._g1Curve(f, df, win.xmin, win.xmax, win, label,
(X, Y) => this._g1Line(m, a, y0, win, X, Y) + this._g1Dot(a, y0, 'A', m, X, Y));
return Object.assign(C, { win, B, fig });
}
},
_g1A2lec() {
const { a, y0, m, B, fig } = this._g1A2fig([-2, -1, 0, 1, 2]);
return this.makeExact('1A2', 1, 'Nombre dérivé lu sur une tangente tracée',
'Lire graphiquement une image et un nombre dérivé',
`On a tracé ci-dessous la courbe $\\mathcal{C}_f$ d'une fonction $f$ dérivable sur $\\mathbb{R}$ et, en pointillés, la tangente à $\\mathcal{C}_f$ au point $A$ d'abscisse $${a}$.\n${fig}Lire graphiquement $f(${a})$ et $f'(${a})$.`,
`(${y0};${m})`,
`$f(${a})$ est l'ordonnée du point $A$ ; $f'(${a})$ est le coefficient directeur de la tangente en $A$.`,
`Pour le coefficient directeur, repère sur la tangente deux points du quadrillage et calcule $\\frac{\\Delta y}{\\Delta x}$.`,
`Le point $A$ a pour coordonnées $${pt(a, y0)}$, donc $f(${a}) = ${y0}$. La tangente passe par $${pt(a, y0)}$ et $${pt(B[0], B[1])}$ : son coefficient directeur est $${slopeTex(a, y0, B[0], B[1])} = ${m}$. Donc $f'(${a}) = ${m}$${m === 0 ? ' (tangente horizontale)' : ''}.`,
{ instruction: `Saisir les deux nombres sous la forme (f(${a}) ; f'(${a})), par exemple (3;-1).` });
},
_g1A2eqt() {
const { a, y0, m, B, fig } = this._g1A2fig([-3, -2, -1, -0.5, 0.5, 1, 2, 3]);
const p = y0 - m * a;
const q = this.makeExact('1A2', 2, 'Équation d\'une tangente lue sur un graphique',
'Déterminer graphiquement l\'équation réduite d\'une tangente',
`On a tracé ci-dessous la courbe $\\mathcal{C}_f$ d'une fonction $f$ dérivable sur $\\mathbb{R}$ et, en pointillés, sa tangente $T$ au point $A$ d'abscisse $${a}$.\n${fig}Déterminer l'équation réduite de la tangente $T$.\n**${this._XDROITE}**`,
this._xeq(hraw(m), hraw(p)),
`La tangente au point d'abscisse $a$ a pour équation $y = f'(a)(x - a) + f(a)$ ; ici $a = ${a}$ : lis $f(${a})$ et $f'(${a})$ sur le graphique.`,
`Le coefficient directeur de $T$ se lit avec deux points du quadrillage situés sur $T$ : $\\frac{\\Delta y}{\\Delta x}$.`,
`On lit $f(${a}) = ${y0}$. La tangente passe par $${pt(a, y0)}$ et $${pt(B[0], B[1])}$, donc $f'(${a}) = ${slopeTex(a, y0, B[0], B[1]) === htex(m) ? '' : `${slopeTex(a, y0, B[0], B[1])} = `}${htex(m)}$. `
+ `Ainsi $T : y = ${tanTex(m, a, y0)}$, soit $${lineTex(m, p)}$.`,
{ instruction: false });
q.answerType = 'equationDroite';
return q;
},
_g1A2ass() {
for (;;) {
const C = this._g1A2pick([-2, -1, 0, 1, 2]);
const { a, y0, m, f, df } = C;
const k = this.randChoice(C.d === 0 ? [-3, -2, 2, 3] : [-2, 2]);
const xB = a + k;
const yB = f(xB);
const mB = df(xB);
if (!Number.isInteger(mB) || Math.abs(mB) > 3 || mB === m || Math.abs(yB) > 5) continue;
const x1 = Math.min(a, xB);
const x2 = Math.max(a, xB);
const win = { xmin: Math.min(-1, x1 - 2), xmax: Math.max(1, x2 + 2), ymin: Math.min(-1, y0 - 2, yB - 2), ymax: Math.max(1, y0 + 2, yB + 2) };
if (win.xmax - win.xmin > 10 || win.ymax - win.ymin > 10) continue;
const nodes = this._g1A2nodes(f, win);
const nA = this._g1A2node2(a, y0, m, win, f);
const nB = this._g1A2node2(xB, yB, mB, win, f);
if (nodes.length < 4 || !nA || !nB) continue;
const label = `Courbe de la fonction f passant par les points ${nodes.map(([x, y]) => pt(x, y)).join(', ')}. `
+ `Point A ${pt(a, y0)}. Tangente en A, en pointillés, passant par les points ${pt(a, y0)} et ${pt(nA[0], nA[1])}. `
+ `Point B ${pt(xB, yB)}. Tangente en B, en pointillés, passant par les points ${pt(xB, yB)} et ${pt(nB[0], nB[1])}.`;
const fig = this._g1Curve(f, df, win.xmin, win.xmax, win, label, (X, Y) => this._g1Line(m, a, y0, win, X, Y) + this._g1Line(mB, xB, yB, win, X, Y)
+ this._g1Dot(a, y0, 'A', m, X, Y) + this._g1Dot(xB, yB, 'B', mB, X, Y));
const S = (u, v) => `$f'(${a}) = ${u}$ et $f'(${xB}) = ${v}$`;
const good = S(m, mB);
const pool = [S(mB, m), S(-m, -mB), S(y0, yB), y0 === m && yB === mB ? null : `$f(${a}) = ${m}$ et $f(${xB}) = ${mB}$`, S(m + 1, mB - 1)]
.filter((o, i, t) => o && o !== good && t.indexOf(o) === i);
return this._xa('keep', '1A2', 3, 'Associer deux tangentes à leurs nombres dérivés',
'Relier nombre dérivé et coefficient directeur de la tangente',
`On a tracé ci-dessous la courbe $\\mathcal{C}_f$ d'une fonction $f$ dérivable sur $\\mathbb{R}$, ainsi que ses tangentes (en pointillés) aux points $A$ et $B$.\n${fig}Quelle affirmation est exacte ?`,
good, pool.slice(0, 3),
'Le nombre dérivé $f\'(a)$ est le coefficient directeur de la tangente au point d\'abscisse $a$ ; ce n\'est pas l\'ordonnée du point.',
'Sur chaque tangente, choisis deux points du quadrillage et calcule $\\frac{\\Delta y}{\\Delta x}$ ; attention au signe : une tangente qui descend a un coefficient directeur négatif.',
`$A$ a pour abscisse $${a}$ et la tangente en $A$ passe par $${pt(a, y0)}$ et $${pt(nA[0], nA[1])}$ : $f'(${a}) = ${slopeTex(a, y0, nA[0], nA[1])} = ${m}$. `
+ `$B$ a pour abscisse $${xB}$ et la tangente en $B$ passe par $${pt(xB, yB)}$ et $${pt(nB[0], nB[1])}$ : $f'(${xB}) = ${slopeTex(xB, yB, nB[0], nB[1])} = ${mB}$. L'affirmation exacte est donc : ${good}.`);
}
}
});
function fig(self, vals, step) { return self._g1Nuage(vals, step); }
reg('1A2', 1, '_g1A2lec');
reg('1A2', 2, '_g1A2eqt');
reg('1A2', 3, '_g1A2ass');
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const poly = (...c) => G.formatPoly(c);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const XS = [-3, -1.5, 0.5, 1, 2, 4];
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1A2() {
const a = rnd(1, 5), b = rnd(-6, 6, [0, 2 * a - a * a, -a * a]), fa = a * a + b, d = 2 * a;
return {
type: 'relations', sujet: 'équation d\'une tangente', intro: `Soit $f(x) = x^2 ${pm(b)}$. ${nom()} cherche l'équation de la tangente à la courbe de $f$ au point d'abscisse $${a}$.`, fausse: 3,
v: { xs: XS, f: (x) => x * x + b, "f'": (x) => 2 * x, T: (x) => d * (x - a) + fa },
lignes: [`$f(${a}) = ${fa}$`, `$f'(x) = 2x$, donc $f'(${a}) = ${d}$`, { t: `$y = ${fa === 1 ? '' : fa === -1 ? '-' : fa}(x - ${a}) + ${d}$`, c: `T(x) = ${fa}*(x-${a})+${d}` }],
pourquoi: `Le coefficient directeur de la tangente est le nombre **dérivé** : c'est $f'(${a})$ qui multiplie $(x - ${a})$.`,
correction: `$y = ${d}(x - ${a}) ${pm(fa)}$, soit $y = ${poly(d, fa - d * a)}$.`,
demande: 'L\'équation réduite de la tangente est $y = mx + p$. Quelle est l\'expression de $mx + p$ ?', reponse: poly(d, fa - d * a), cible: 'T(x)', plus: { answerType: 'developpement', placeholder: 'Par exemple 3x - 2' },
indice: 'Quel nombre donne la pente de la tangente ?', indice2: 'Vérifie que ta droite passe par le point de la courbe d\'abscisse $' + a + '$.'
};
}
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const ordre = (o) => {
const n = o.etapes.length, place = [...Array(n).keys()];
do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i) || place.every((x, i) => x === n - 1 - i));
const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
return {
type: 'exact', title: o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`,
skill: o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement',
statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} ${o.code ? 'lignes' : 'étapes'} ?**\n\n*Écrire les ${n} lettres à la suite, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
hint1: o.indice || 'Cherche d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
};
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_1A2(tier) {
if (tier < 2 || tier > 3) return null;
return ordre({
sujet: 'Soit $f(x) = x^2$ et $a$ un réel. On veut démontrer que $f$ est dérivable en $a$ et que $f\'(a) = 2a$. Les étapes sont mélangées.',
etapes: ['Pour $h \\neq 0$, on écrit le taux de variation de $f$ entre $a$ et $a + h$ : $\\dfrac{(a + h)^2 - a^2}{h}$.', 'On développe le numérateur de ce taux : $\\dfrac{2ah + h^2}{h}$.', 'Comme $h \\neq 0$, on simplifie cette fraction par $h$ : on obtient $2a + h$.', 'Quand $h$ tend vers $0$, l\'expression simplifiée $2a + h$ tend vers $2a$.', 'Cette limite est un nombre réel, donc $f$ est dérivable en $a$ et $f\'(a) = 2a$.'],
retenir: 'On simplifie par $h$ avant de passer à la limite : remplacer $h$ par $0$ trop tôt donnerait $\\frac{0}{0}$.'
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
const par = G.atelier.par;
const plus = G.atelier.plus;
const poly = G.atelier.poly;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const programme = G.atelier.programme;
const C = G.atelierFigures.C;
const L = G.atelierFigures.L;
const T = G.atelierFigures.T;
const polygone = G.atelierFigures.polygone;
const repere = G.atelierFigures.repere;
const ENT = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 5/7.*';
const dit = (x) => txt(Math.round(x * 1000) / 1000);
const lire = (s) => {
const c = [0, 0, 0, 0];
for (const m of s.replace(/\s|\\,/g, '').replace(/\{,\}/g, '.').matchAll(/([+-]?)([\d.]*)([a-z]?)(?:\^(\d))?/g)) if (m[2] || m[3]) c[3 - (m[3] ? +(m[4] || 1) : 0)] += (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]);
return c;
};
const val = (c, x) => c.reduce((s, k) => s * x + k, 0);
const dr = (m, p) => `y=${m === '0' ? '' : m === '1' ? 'x' : m === '-1' ? '-x' : `${m}x`}${p === '0' ? (m === '0' ? '0' : '') : p[0] === '-' || m === '0' ? p : `+${p}`}`;
const uniques = (l, juste = '') => {
const plat = (t) => (typeof t === 'string' ? t.replace(/\\frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/[$\s{}()]/g, '') : t), vus = new Set([plat(String(juste))]);
return l.map(({ a, m }) => ({ a: [].concat(a).filter((t) => !vus.has(plat(t)) && vus.add(plat(t))), m })).filter((x) => x.a.length);
};
const fautes = (q, o) => {
const s = q.statement, D = (x) => o.decimal(x), X = (n, d = 1) => o.fraction(n, d);
const C = lire((s.match(/\$[fCd]\([xqt]\) = ([^$]*)\$/) || ['', ''])[1]), f = (x) => val(C, x), df = (x) => 3 * C[0] * x * x + 2 * C[1] * x + C[2];
const inv = s.match(/f\(x\) = (-?)\\frac\{(\d+)\}\{x\}/), k = inv ? Number(inv[1] + inv[2]) : 0;
const lu = (re) => (s.match(re) || []).slice(1).map((t) => Number(t.replace('{,}', '.')));
const [a] = /abscisse \$/.test(s) ? lu(/abscisse \$(-?\d+)\$/) : lu(/f'\((-?\d+)\)/);
const V = (t) => [t, `f'(${a}) = ${t}`], W = (t) => [t, `x = ${t}`];
const choix = (dire) => (q.options || []).filter((t, i) => i !== q.correctIndex).map((t) => ({ a: t, m: dire(t.replace(/\$/g, '')) }));
const figure = () => { const [x, y, u, v, x2, y2] = [...s.slice(s.indexOf('Point A (')).matchAll(/[-−]?\d+/g)].map((m) => Number(m[0].replace('−', '-'))); return [x, y, y2 - v, x2 - u]; };
switch (q.title) {
case 'Taux de variation entre deux valeurs': {
const [u, v] = lu(/entre \$(-?\d+)\$ et \$(-?\d+)\$/), d = f(v) - f(u), e = v - u;
return [
...(e > 1 && d ? [{ a: X(d), m: 'Tu as calculé la différence des deux images. Il reste à la diviser par l\'écart entre les deux nombres.' }] : []),
...(d ? [{ a: X(-d, e), m: 'Garde le même ordre en haut et en bas : $f(b) - f(a)$ au numérateur, donc $b - a$ au dénominateur.' }] : []),
...(d && Math.abs(d) !== e ? [{ a: X(e, d), m: 'C\'est l\'inverse : l\'écart entre les images va au numérateur, l\'écart entre les nombres va au dénominateur.' }] : []),
...(f(u) ? [{ a: [X(f(v) + f(u), e), X(f(v) + f(u))], m: `Tu as additionné les deux images. On calcule leur différence${f(u) < 0 ? ' : soustraire un nombre négatif, c\'est ajouter son opposé' : ', puis on divise'}.` }] : []),
...(C[1] ? [{ a: X(df(u)), m: 'C\'est la pente de la tangente au premier des deux points. Ici, on demande la pente entre **deux** points.' }] : []),
...choix(() => 'Calcule d\'abord les deux images, sur deux lignes séparées, en surveillant les carrés des nombres négatifs. Forme ensuite le quotient.')
];
}
case 'Nombre dérivé et pente de la tangente': {
const [x, y, u, v] = lu(/A\((-?\d+) ; (-?\d+)\)\$ passe par le point \$B\((-?\d+) ; (-?\d+)\)/), d = v - y, e = u - x;
return [
...(Math.abs(d) !== Math.abs(e) ? [{ a: V(X(e, d)), m: 'Le quotient est à l\'envers. La pente dit de combien on monte quand on avance de $1$ : les ordonnées vont au numérateur.' }] : []),
{ a: V(X(-d, e)), m: 'Garde le même ordre en haut et en bas : $y_B - y_A$ au numérateur, donc $x_B - x_A$ au dénominateur.' },
{ a: V(X(y)), m: 'C\'est l\'ordonnée du point $A$, donc une valeur de $f$. Le nombre dérivé est la pente de la tangente.' },
...(Math.abs(e) > 1 ? [{ a: V(X(d)), m: 'C\'est l\'écart entre les deux ordonnées. Il reste à le diviser par l\'écart entre les abscisses.' }] : []),
{ a: [...V(X(v, u || 1)), X(v)], m: 'Tu as utilisé seulement le point $B$. La pente se calcule avec les **deux** points de la tangente.' },
...choix(() => 'Calcule à part $y_B - y_A$, puis $x_B - x_A$, en surveillant les signes. Divise ensuite le premier par le second.')
];
}
case 'Nombre dérivé lu sur une tangente tracée': {
const [x, y, d, e] = figure(), m = X(d, e);
return [
{ a: `(${m};${y})`, m: `Tu as échangé les deux nombres : $f(${x})$ est l'ordonnée du point $A$, et $f'(${x})$ la pente de la tangente.` },
{ a: `(${x};${m})`, m: `Le premier nombre est l'abscisse de $A$. On demande $f(${x})$ : c'est l'ordonnée de ce point.` },
...(d ? [{ a: `(${y};${X(-d, e)})`, m: 'L\'ordonnée du point est juste. Pour la pente, regarde la droite de gauche à droite : monte-t-elle ou descend-elle ?' }] : []),
...(d && Math.abs(d) !== Math.abs(e) ? [{ a: `(${y};${X(e, d)})`, m: 'L\'ordonnée du point est juste, mais la pente est à l\'envers : divise ce dont on monte par ce dont on avance.' }] : [])
];
}
case 'Lecture de la tangente': {
const [, , m, p] = lire((s.match(/y = ([^$]*)\$/) || ['', ''])[1]), y = m * a + p;
return [
{ a: `(${m};${y})`, m: `Tu as échangé les deux nombres : $f'(${a})$ est la pente de la tangente, $f(${a})$ l'ordonnée du point de contact.` },
{ a: `(${p};${m})`, m: `$${p}$ est l'ordonnée du point de la tangente d'abscisse $0$. Pour $f(${a})$, remplace $x$ par $${a}$ dans l'équation.` },
{ a: `(${y};${p})`, m: `$f(${a})$ est juste. La pente, $f'(${a})$, est le nombre qui multiplie $x$ dans l'équation.` },
...choix((t) => (t.endsWith(` ${m}`) ? `La pente est juste. Pour $f(${a})$, remplace $x$ par $${a}$ dans l'équation de la tangente.` : `$f'(${a})$ est la pente de la tangente : c'est le nombre qui multiplie $x$ dans son équation.`))
];
}
case 'Nombre dérivé et tangente':
return [
{ a: 'y = -3x + 5', m: 'La pente est bonne, mais cette droite ne passe pas par le point $(2 ; 5)$ : remplace $x$ par $2$ pour le voir.' },
{ a: 'y = 5x - 3', m: 'Tu as échangé les deux nombres : la pente est $f\'(2)$, et non $f(2)$.' },
{ a: 'y = -3x - 1', m: 'Vérifie les signes en développant $-3(x - 2)$ : le produit de deux nombres négatifs est positif.' }
];
case 'Calcul d\'un nombre dérivé':
if (inv) {
return [
{ a: V(X(k, a * a)), m: 'Vérifie le signe : après la réduction au même dénominateur, on soustrait toute la parenthèse $(a + h)$.' },
{ a: V(X(k, a)), m: 'C\'est l\'ordonnée du point de la courbe, donc une valeur de $f$. Le nombre dérivé est la limite du taux de variation.' },
{ a: V(X(-k, a)), m: `Regarde le dénominateur du taux : quand $h$ tend vers $0$, vers quoi tend le produit de $${a}$ et de $${a} + h$ ?` },
...choix(() => 'Reprends la réduction au même dénominateur, simplifie par $h$, puis fais tendre $h$ vers $0$.')
];
}
return [
{ a: V(X(f(a))), m: 'C\'est l\'ordonnée du point de la courbe, donc une valeur de $f$. Le nombre dérivé est la limite du taux de variation.' },
...(C[2] && a ? [{ a: V(X(df(a) - C[2])), m: 'Le terme en $x$ compte aussi : quand on développe $f(a + h)$, il donne un terme en $h$.' }] : []),
...(C[3] ? [{ a: V(X(df(a) + C[3])), m: 'Le terme constant disparaît dans la différence $f(a + h) - f(a)$ : il ne compte pas dans le nombre dérivé.' }] : []),
...(C[1] && a ? [{ a: V(X(C[1] * a + C[2])), m: 'Reprends le développement de $(a + h)^2$ : le double produit donne deux fois $a \\times h$.' }] : []),
...(df(a) ? [{ a: V(X(-df(a))), m: 'La valeur est bonne, au signe près : reprends les signes quand tu soustrais $f(a)$.' }] : []),
...choix(() => 'Reprends dans l\'ordre : développe $f(a + h)$, soustrais $f(a)$, divise par $h$, puis fais tendre $h$ vers $0$.')
];
case 'Nombre dérivé de la fonction racine carrée': {
const r = Math.sqrt(a);
return [
{ a: V(X(1, r)), m: 'Il manque le facteur $2$ : le dénominateur est $2\\sqrt{a}$.' },
{ a: V(X(2 * r)), m: 'Tu as calculé $2\\sqrt{a}$. Dans la formule, ce nombre est au dénominateur.' },
...(r > 1 ? [{ a: V(X(1, 2 * a)), m: 'Tu as oublié la racine carrée : le dénominateur est $2\\sqrt{a}$, et non $2a$.' }] : []),
{ a: V(X(r)), m: `C'est $\\sqrt{a}$, donc $f(a)$. On demande le nombre dérivé, donné par la formule de l'énoncé.` },
...choix(() => 'Remplace $a$ par sa valeur dans la formule, calcule d\'abord la racine carrée, puis le dénominateur.')
];
}
case 'Approximation affine': {
const [x, y, d, b] = lu(/\$f\((-?\d+)\) = (-?\d+)\$ et \$f'\(-?\d+\) = (-?\d+)\$[^$]*\$f\((-?[\d{,}]+)\)\$/), h = b - x;
return [
{ a: D(y + d), m: `Tu as ajouté $f'(${x})$ en entier : ce serait pour une avancée de $1$. Ici, on avance seulement de $h$.` },
{ a: D(d * h), m: `C'est la variation de $f$. Il reste à l'ajouter à la valeur de départ, $f(${x})$.` },
{ a: D(y - d * h), m: 'Le sens de la variation est à revoir : quel est le signe de $h$, et celui de la pente ?' },
...(d === 1 ? [] : [{ a: D(y + h), m: `Tu as ajouté $h$. La variation de $f$ est $f'(${x}) \\times h$ : elle dépend de la pente.` }])
];
}
case 'Vitesse instantanée': {
const [t] = lu(/instant \$t = (\d+)\$/);
return [
...(t > 1 ? [{ a: D(f(t)), m: 'C\'est la distance parcourue, en mètres. On demande une vitesse, à cet instant.' }] : []),
{ a: D(f(t) / t), m: 'C\'est la vitesse moyenne depuis le départ : la distance divisée par la durée. On demande la vitesse à un instant précis.' },
...(C[2] ? [{ a: D(2 * C[1] * t), m: 'Le terme en $t$ compte aussi : il ajoute à la vitesse un nombre qui ne change pas.' }] : [])
];
}
case 'Équation d\'une tangente lue sur un graphique': {
const [x, y, d, e] = figure(), P = (n, m) => X(y * m - n * x, m);
return [
...(x && d ? [{ a: dr(X(d, e), X(y)), m: 'La pente est bonne. Le nombre seul est l\'ordonnée du point de $T$ d\'abscisse $0$, et non celle de $A$.' }] : []),
{ a: dr(X(y), X(d, e)), m: 'Tu as échangé les deux nombres : la pente multiplie $x$, et l\'ordonnée d\'un point ne la donne pas.' },
...(d ? [{ a: dr(X(-d, e), P(-d, e)), m: 'Ta droite passe bien par $A$, mais regarde la figure de gauche à droite : la tangente monte-t-elle ou descend-elle ?' }] : []),
...(d && Math.abs(d) !== Math.abs(e) ? [{ a: dr(X(e, d), P(e, d)), m: 'Ta droite passe bien par $A$, mais la pente est à l\'envers : divise ce dont on monte par ce dont on avance.' }] : [])
];
}
case 'Trouver l\'erreur : équation d\'une tangente':
return ['1', '2'].filter((t) => t !== q.answer).map((t) => ({ a: t, m: t === '1' ? 'Refais ce calcul : remplace $x$ par l\'abscisse dans $f(x)$. Cette ligne est juste.' : 'Cette ligne est juste : le nombre dérivé de $x^2$ est $2x$, et celui d\'une constante est nul.' }));
case 'Corriger l\'erreur : équation d\'une tangente':
return [
{ a: o.polynome([f(a), df(a) - f(a) * a]), m: `Tu as développé la ligne fausse. Sa pente est $f(${a})$ : est-ce bien ce nombre qui donne la pente d'une tangente ?` },
{ a: o.polynome([df(a), f(a)]), m: `La pente est bonne, mais ta droite ne passe pas par le point de la courbe : remplace $x$ par $${a}$ pour le voir.` },
{ a: o.polynome([df(a), f(a) + df(a) * a]), m: `La pente est bonne. Reprends les signes en développant : le produit de $${df(a)}$ et de $-${a}$ est négatif.` }
];
case 'Taux de variation et limite':
return [
{ a: '9', m: 'C\'est $f(3)$, l\'ordonnée du point de la courbe. On demande la limite du taux de variation.' },
{ a: '3', m: 'C\'est l\'abscisse du point. Développe $(3 + h)^2$ : le double produit donne un terme en $h$.' },
{ a: '0', m: 'Le numérateur tend vers $0$, mais le dénominateur aussi. Simplifie le quotient par $h$ avant de conclure.' }
];
case 'Coût marginal': {
const [n] = lu(/pour \$q = (\d+)\$/);
return [
{ a: D(f(n)), m: 'C\'est le coût **total** de tous ces objets. Le coût marginal est celui d\'un objet de plus.' },
{ a: [o.decimal(f(n) / n, 2), D(f(n) / n)], m: 'C\'est le coût **moyen** d\'un objet : le total divisé par le nombre d\'objets. Le coût marginal est le nombre dérivé de $C$.' },
{ a: D(2 * C[1] * n), m: 'Le terme en $q$ compte aussi : il ajoute au coût marginal un nombre qui ne dépend pas de $q$.' },
{ a: D(C[1] * n + C[2]), m: 'Le nombre dérivé de $q^2$ est $2q$, et non $q$.' }
];
}
case 'Nombre dérivé comme limite': {
const [x] = lu(/f\((-?\d+) \+ h\) - f/), [, c, d] = C, b = 2 * c * x + d;
return [
{ a: `(${b};${c})`, m: 'Tu as échangé les deux nombres : $\\alpha$ est celui qui multiplie $h$, et $\\beta$ le nombre seul.' },
...(x ? [{ a: `(${c};${d})`, m: 'C\'est ce qu\'on obtient en oubliant le double produit : $(a + h)^2$ n\'est pas égal à $a^2 + h^2$.' },
{ a: `(${c};${c * x + d})`, m: 'Le double produit compte deux fois : $(a + h)^2 = a^2 + 2ah + h^2$.' }] : []),
...(x && d ? [{ a: `(${c};${2 * c * x})`, m: `Le terme en $x$ compte aussi : $${d === 1 ? '' : d === -1 ? '-' : d}(${x} + h)$ donne un terme en $h$.` }] : []),
...(c === 1 ? [] : [{ a: `(1;${b})`, m: '$h^2$ est multiplié par le coefficient de $x^2$ : il reste ce coefficient devant $h$ après la simplification.' }])
];
}
case 'Associer deux tangentes à leurs nombres dérivés': {
const V2 = (t) => [...t.matchAll(/= (-?\d+)/g)].map((x) => +x[1]), [m, n] = V2(q.options[q.correctIndex]), [y, z] = [...s.matchAll(/Point [AB] \(\S+ ; ([-−]?\d+)\)/g)].map((x) => +x[1].replace('−', '-'));
return choix((t) => {
const [u, v] = V2(t);
if (!/f'/.test(t)) return 'Ces égalités parlent de $f$, donc des ordonnées des points. Sur les tangentes, on lit des valeurs de $f\'$.';
if (u === n && v === m) return 'Tu as échangé les deux droites. Repère d\'abord l\'abscisse de chaque point, puis sa tangente.';
if (u === -m && v === -n) return 'Regarde chaque droite de gauche à droite : si elle descend, sa pente est négative.';
if (u === y && v === z && u !== m && v !== n) return 'Tu as lu les ordonnées de $A$ et de $B$ : ce sont des valeurs de $f$. Le nombre dérivé est la **pente** de la tangente.';
return 'Reprends chaque pente avec deux points du quadrillage : ce dont on monte, divisé par ce dont on avance.';
});
}
case 'Équation de la tangente': {
const m = inv ? [-k, a * a] : [df(a), 1], y = inv ? [k, a] : [f(a), 1], g = q.options && q.options[q.correctIndex].split('x')[0];
return [
...(a && m[0] ? [{ a: dr(X(...m), X(...y)), m: `La pente est bonne, mais ta droite ne passe pas par le point de la courbe : le facteur est $(x - a)$, et non $x$.` },
{ a: dr(X(...m), X(y[0] * m[1] + m[0] * a * y[1], y[1] * m[1])), m: `La pente est bonne. Vérifie le signe en développant $(x - a)$, avec $a = ${a}$.` }] : []),
{ a: dr(X(...y), X(...m)), m: `Tu as échangé les deux nombres : la pente est $f'(${a})$, et non $f(${a})$.` },
...choix((t) => (`$${t}`.split('x')[0] === g ? `La pente est bonne. Contrôle avec le point : pour $x = ${a}$, cette équation donne-t-elle $f(${a})$ ?` : `Le nombre qui multiplie $x$ doit être $f'(${a})$. Calcule $f'(x)$, puis remplace $x$ par $${a}$.`))
];
}
case 'Tangente horizontale':
return [
{ a: 'En x = 0', m: 'En $0$, on trouve $f\'(0) = -4$ : la tangente descend. On cherche où $f\'(x)$ est nul.' },
{ a: ['En x = 4', 'En x = -4 et x = 4'], m: 'L\'équation à résoudre est $x^2 = 4$ : on cherche les nombres dont le **carré** est $4$.' }
];
case 'Justifier qu\'une droite est tangente':
return [
{ a: /appartient à la fois/, m: 'Un point commun ne suffit pas : beaucoup de droites passent par ce point sans être tangentes. Que manque-t-il ?' },
{ a: /un seul point commun/, m: 'Une droite peut n\'avoir qu\'un point commun avec une courbe sans lui être tangente : ici, la droite d\'équation $x = 1$, par exemple.' },
{ a: /^Le coefficient directeur/, m: 'La bonne pente ne suffit pas : toutes les parallèles à $D$ l\'ont aussi. Il faut encore contrôler un point.' }
];
case 'Tangentes horizontales': {
const [u, v] = (q.options ? q.options[q.correctIndex] : q.answer).match(/-?\d+/g).map(Number);
return [
...(u + v ? [{ a: [`(${-v};${-u})`, `(${-u};${-v})`, `x = ${-v} et x = ${-u}`], m: 'Les signes sont à revoir : remplace $x$ par une de ces valeurs dans $f\'(x)$. Trouves-tu $0$ ?' }] : []),
{ a: `(${v};${u})`, m: 'Ces deux abscisses sont justes. On les demande dans l\'ordre croissant : la plus petite d\'abord.' },
{ a: `x = ${u} uniquement`, m: 'Cette abscisse convient, mais le trinôme $f\'(x)$ a une autre racine : sers-toi de la somme ou du produit.' },
...choix(() => 'Contrôle chaque valeur : remplace $x$ par ce nombre dans $f\'(x)$. Trouves-tu $0$ ?')
];
}
case 'Intersection d\'une tangente avec l\'axe des abscisses': {
const m = df(a), p = f(a) - m * a;
return [
...(p && m !== -1 ? [{ a: W(X(p)), m: 'C\'est l\'ordonnée à l\'origine : $T$ y coupe l\'axe des **ordonnées**. Sur l\'axe des abscisses, c\'est $y$ qui vaut $0$.' }] : []),
...(p ? [{ a: W(X(p, m)), m: 'Vérifie le signe quand tu résous l\'équation : le nombre seul change de membre.' }] : []),
...(p && Math.abs(p) !== Math.abs(m) ? [{ a: W(X(-m, p)), m: 'Le quotient est à l\'envers : on divise par le nombre qui multiplie $x$.' }] : []),
...(a && f(a) ? [{ a: W(X(-f(a), m)), m: `C'est ce qu'on obtient avec la droite $y = f'(a)\\,x + f(a)$, qui ne passe pas par le point de la courbe : le facteur est $(x - a)$.` }] : []),
...choix(() => 'Contrôle ta réponse : remplace $x$ par cette valeur dans l\'équation de $T$. Trouves-tu $0$ ?')
];
}
case 'Tangente parallèle à une droite donnée': {
if (!C[1]) {
return [
{ a: '(2 ; 3)', m: 'En $2$, la pente de la tangente est $2 \\times 2 - 2 = 2$. Compare avec la pente de la droite donnée.' },
{ a: '(1 ; 2)', m: 'En ce point, la tangente est horizontale : sa pente est nulle.' },
{ a: '(4 ; 11)', m: '$4$ est la pente de la droite, pas l\'abscisse cherchée : on résout $f\'(x) = 4$.' }
];
}
const [, , m, p] = lire((s.match(/y = ([^$]*)\$/) || ['', ''])[1]), [, A, b] = C;
return [
...(b && m ? [{ a: W(X(m + b, 2 * A)), m: 'Vérifie le signe quand tu résous l\'équation : le nombre ajouté au terme en $x$ change de membre.' }] : []),
{ a: W(X(m - b, A)), m: 'Le nombre dérivé de $x^2$ est $2x$ : le coefficient de $x$ dans $f\'(x)$ est deux fois celui de $x^2$.' },
{ a: W(X(b - m, 2 * A)), m: 'La valeur est bonne, au signe près : reprends la résolution de l\'équation.' },
...(b && m ? [{ a: W(X(m, 2 * A)), m: 'Le terme en $x$ de $f(x)$ compte aussi : il donne un nombre seul dans $f\'(x)$.' }] : []),
...(p !== m ? [{ a: W(X(p - b, 2 * A)), m: 'Tu as utilisé l\'ordonnée à l\'origine de la droite. Deux droites parallèles ont la même **pente**.' }] : []),
...choix(() => `Contrôle ta réponse : calcule $f'(x)$ pour cette valeur. Trouves-tu la pente de la droite, $${m}$ ?`)
];
}
default: return [];
}
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_1A2(q, o) { return uniques(fautes(q, o), q.answer); },
familles_1A2() {
return {
1: [
() => {
const [a, y, e, d] = cherche(() => [rnd(-3, 1), rnd(-2, 4), rnd(2, 4), rnd(-5, 5, [0])], ([, u, , v]) => u + v > -3 && u + v < 5), b = a + e, z = y + d, k = pick([-0.4, 0.4]), droite = (x) => y + d / e * (x - a);
return exo({
title: 'Pente d\'une sécante lue sur un graphique', skill: 'Lire un taux de variation sur un graphique',
statement: `Voici la courbe d'une fonction $f$ et la droite $(AB)$.${repere({ x: [-4, 5], y: [-3, 5], pasX: 1, pasY: 1, courbes: [{ f: (x) => droite(x) + k * (x - a) * (x - b) }, { f: droite, c: C.rouge }], points: [[a, y, 'A'], [b, z, 'B']], dit: `Courbe d'une fonction f, en bleu, et droite (AB), en rouge. Les points A (${txt(a)} ; ${txt(y)}) et B (${txt(b)} ; ${txt(z)}) sont sur la courbe.` })}Quel est le taux de variation de $f$ entre $${a}$ et $${b}$ ?${ENT}`, answer: rep(d, e),
hint1: 'Entre ces deux nombres, le taux de variation est la pente d\'une droite. Laquelle ?', hint2: `On lit $A(${a} ; ${y})$ et $B(${b} ; ${z})$. De combien avance-t-on de $A$ à $B$ ? De combien monte-t-on, ou descend-on ?`,
solution: `On lit $A(${a} ; ${y})$ et $B(${b} ; ${z})$, donc $f(${a}) = ${y}$ et $f(${b}) = ${z}$.\n\n$$\\frac{f(${b}) - f(${a})}{${b} - ${par(a)}} = \\frac{${z} - ${par(y)}}{${e}} = ${fr(d, e)}$$\n\nLe taux de variation est $${fr(d, e)}$ : c'est la pente de la sécante $(AB)$.`,
fautes: [{ a: rep(d, 1), m: 'C\'est l\'écart entre les ordonnées de $A$ et de $B$. Il reste à le diviser par l\'écart entre les abscisses.' }, { a: rep(-d, e), m: 'Regarde la droite de gauche à droite : monte-t-elle ou descend-elle ? Cela donne le signe de la pente.' }].concat(Math.abs(d) === e ? [] : [{ a: rep(e, d), m: 'Le quotient est à l\'envers : on divise l\'écart entre les ordonnées par l\'écart entre les abscisses.' }])
});
},
() => {
const [c, n, b] = pick([[9, 6, 1], [9, 6, 1.5], [12, 8, 1], [12, 8, 1.5], [6, 4, 1]]), s = pick([-1, 1]), a = b * pick([-1, 1]), f = (x) => s * (x * x * x - c * x) / n, y = f(a);
const D = melange([[s * (3 * a * a - c) / n, 0], [-2.6 * s, 1], [0.3 * s, 2]]), nom = (t) => `$d_${D.findIndex((l) => l[1] === t) + 1}$`;
return qcm({
title: 'Reconnaître la tangente parmi trois droites', skill: 'Reconnaître une tangente sur un graphique',
statement: `Voici la courbe d'une fonction et trois droites qui passent par le point $A$.${repere({ x: [-4, 4], y: [-4, 4], norme: true, courbes: [{ f }].concat(D.map(([m], i) => ({ f: (x) => y + m * (x - a), nom: `d${'₁₂₃'[i]}`, c: [C.rouge, C.vert, C.violet][i] }))), points: [[a, y, 'A', C.encre]], dit: `Courbe passant par ${[-3, -2, 0, 2, 3].map((x) => `(${x} ; ${dit(f(x))})`).join(', ')}. Point A (${txt(a)} ; ${dit(y)}) de la courbe. Trois droites passent par A : ${D.map(([m], i) => `d${i + 1} passe aussi par (${txt(a + 2)} ; ${dit(y + 2 * m)})`).join(', ')}.` })}Laquelle est la tangente à la courbe au point $A$ ?`,
bon: `La droite ${nom(0)}`,
faux: [[`La droite ${nom(1)}`, 'Cette droite ne rencontre la courbe qu\'en $A$, mais ce n\'est pas ce qui fait une tangente : tout près de $A$, elle n\'a pas la même direction que la courbe.'],
[`La droite ${nom(2)}`, 'Tout près de $A$, cette droite s\'écarte de la courbe. La tangente a la même direction que la courbe en ce point.'],
['Aucune des trois', 'Une tangente peut recouper la courbe plus loin. Regarde seulement ce qui se passe tout près de $A$.']],
hint1: 'Regarde tout près de $A$ : quelle droite se confond presque avec la courbe ?', hint2: 'Ne compte pas les points communs : une tangente peut recouper la courbe loin de $A$.',
solution: `Tout près de $A$, la droite ${nom(0)} se confond presque avec la courbe : c'est la tangente. Elle recoupe la courbe plus loin, et c'est permis.\n\nLa droite ${nom(1)} ne rencontre la courbe qu'en $A$, mais elle la traverse avec une autre pente : elle n'est pas tangente.`
});
},
() => {
const s = pick([-1, 1]), S = pick([-1, 0, 1]), f = (x) => s * (x * x * x - 12 * x) / 8, df = (x) => s * (3 * x * x - 12) / 8, X = [-3.8, -3, -2, -1, 0, 1, 2, 3, 3.8];
const P = S ? [(x) => df(x) * S > 0 && f(x) * S < 0, (x) => df(x) * S < 0 && f(x) * S > 0, (x) => !df(x), (x) => df(x) * S < 0 && f(x) * S < 0] : [(x) => !df(x), (x) => !x, (x) => x && df(x) > 0, (x) => x && df(x) < 0];
const t = cherche(() => P.map((p) => pick(X.filter(p))), (l) => l.every((x, i) => l.every((z, j) => i === j || Math.abs(x - z) > 0.9))), rang = t.slice().sort((x, z) => x - z), nom = (i) => `$${'MNPQ'[rang.indexOf(t[i])]}$`;
const mot = S ? (S > 0 ? 'positif' : 'négatif') : 'nul', va = (x) => (df(x) > 0 ? 'monte' : 'descend'), cote = S > 0 ? 'au-dessus' : 'en dessous';
return qcm({
title: 'Signe du nombre dérivé lu sur une courbe', skill: 'Lire le signe d\'un nombre dérivé sur un graphique',
statement: `Voici la courbe d'une fonction $f$ et quatre de ses points.${repere({ x: [-4.2, 4.2], y: [-2.6, 2.6], pasX: 1, pasY: 1, courbes: [{ f }], points: rang.map((x, i) => [x, f(x), 'MNPQ'[i]]), dit: `Courbe d'une fonction f. De gauche à droite, elle ${s > 0 ? 'monte' : 'descend'} jusqu'au point (−2 ; ${2 * s}), ${s > 0 ? 'descend' : 'monte'} jusqu'au point (2 ; ${-2 * s}), puis ${s > 0 ? 'remonte' : 'redescend'}. Points de la courbe : ${rang.map((x, i) => `${'MNPQ'[i]} (${txt(x)} ; ${dit(f(x))})`).join(', ')}.` })}En quel point le nombre dérivé de $f$ est-il **${mot}** ?`,
bon: nom(0),
faux: [[nom(1), S ? `Ce point est ${cote} de l'axe des abscisses : c'est $f(x)$ qui y est ${mot}. Regarde plutôt si la courbe monte ou descend.` : 'La courbe coupe l\'axe des abscisses en ce point : c\'est $f(x)$ qui y est nul. Cherche plutôt une tangente horizontale.'],
[nom(2), S ? 'En ce point, la tangente est horizontale : sa pente est nulle.' : 'En ce point, la courbe monte : la tangente a une pente positive.'],
[nom(3), S ? `En ce point, la courbe ${va(t[3])} : regarde le signe de la pente de sa tangente.` : 'En ce point, la courbe descend : la tangente a une pente négative.']],
hint1: `Le nombre dérivé est la pente de la tangente. Comment est cette droite quand sa pente est ${S ? mot.replace('if', 'ive') : 'nulle'} ?`, hint2: `La position du point par rapport à l'axe des abscisses ne compte pas : ${S ? `cherche où la courbe ${S > 0 ? 'monte' : 'descend'}` : 'cherche où la tangente est horizontale'}.`,
solution: `${S ? `En ${nom(0)}, la courbe ${va(t[0])} : la tangente a une pente ${mot.replace('if', 'ive')}, donc le nombre dérivé est ${mot}` : `En ${nom(0)}, la tangente est horizontale : sa pente est nulle, donc le nombre dérivé est nul`}.\n\nEn ${nom(1)}, c'est $f(x)$ qui est ${mot}, et non le nombre dérivé.`
});
},
() => {
const [quoi, T, t, u, un, temps, V, A] = pick([
['la température d\'un café, en degrés Celsius,', 'T', 'minutes après l\'avoir servi', '°C', 'minute', 'la température', [-4, -3, -2], [5, 6, 8]],
['la température d\'un four, en degrés Celsius,', 'T', 'minutes après l\'avoir allumé', '°C', 'minute', 'la température', [12, 15, 18], [4, 5, 6]],
['le volume d\'eau d\'une baignoire, en litres,', 'V', 'minutes après le début du remplissage', 'litres', 'minute', 'le volume d\'eau', [12, 14, 16], [3, 5, 6]],
['le volume d\'eau d\'une piscine, en mètres cubes,', 'V', 'heures après le début de la vidange', 'm³', 'heure', 'le volume d\'eau', [-9, -8, -6], [2, 3, 4]],
['la hauteur d\'un plant de haricot, en centimètres,', 'h', 'jours après la germination', 'cm', 'jour', 'la hauteur', [2, 3, 4], [7, 9, 12]]
]), v = pick(V), a = pick(A), m = Math.abs(v), va = v > 0 ? 'augmente' : 'baisse', non = v > 0 ? 'baisse' : 'augmente', N = `$${T}'(${a})$`, dans = (x) => `Au bout de $${x}$ ${un}s, ${temps}`;
return qcm({
title: 'Traduire un nombre dérivé par une phrase', skill: 'Interpréter un nombre dérivé dans une situation',
statement: `$${T}(t)$ est ${quoi} $t$ ${t}. On sait que $${T}'(${a}) = ${v}$. Quelle phrase traduit cette égalité ?`,
bon: `${dans(a)} ${va} de $${m}$ ${u} par ${un}.`,
faux: melange([[`${dans(a)} est de $${m}$ ${u}.`, `Cette phrase parle de $${T}(${a})$. Le nombre ${N} dit à quelle vitesse cette quantité change.`],
[`En $${a}$ ${un}s, ${temps} a ${v > 0 ? 'augmenté' : 'baissé'} de $${m}$ ${u} en tout.`, `C'est la variation totale depuis le début. Un nombre dérivé décrit ce qui se passe à un instant précis.`],
[`${dans(a)} ${non} de $${m}$ ${u} par ${un}.`, `Relis le signe de ${N} : que fait une quantité quand son nombre dérivé est ${v > 0 ? 'positif' : 'négatif'} ?`],
[`${dans(m)} ${va} de $${a}$ ${u} par ${un}.`, 'Tu as échangé les deux nombres : l\'instant est entre parenthèses, la vitesse de variation est le résultat.']]),
hint1: `Un nombre dérivé est une vitesse de variation, à un instant précis. Quelle est l'unité de ${N} ?`, hint2: `${N} s'exprime en ${u} par ${un}. Son signe dit si cette quantité augmente ou baisse.`,
solution: `${N} est la vitesse à laquelle ${temps} change, à l'instant $t = ${a}$. Son unité est : ${u} par ${un}.\n\nCe nombre est ${v > 0 ? 'positif' : 'négatif'}. Au bout de $${a}$ ${un}s, ${temps} ${va} donc de $${m}$ ${u} par ${un}.`
});
}
],
2: [
() => {
const [a, b, c] = cherche(() => [rnd(-3, 5, [0]), rnd(-6, 6, [0]), rnd(-5, 5, [0])], ([u, v, w]) => (2 * u + v) * (u + v) * (u * u + v * u + w)), y = a * a + b * a + c, H = `{(${a} + h)}`, P = (m) => `$${poly([1, m, y], 'h')}$`;
return qcm({
title: 'Développer l\'image de a + h', skill: 'Développer f(a + h)',
statement: `Soit $f(x) = ${poly([1, b, c])}$. Quelle est la forme développée et réduite de $f${H}$ ?`, bon: P(2 * a + b),
faux: [[P(b), `Dans $${H}^2$, il manque le double produit : le carré d'une somme n'est pas la somme des carrés.`]].concat(melange([
[P(a + b), `Quand on développe $${H}^2$, le produit de $${a}$ et de $h$ compte **deux** fois.`],
[`$${poly([1, y], 'h')}$`, `Tu as ajouté $h$ à $f(${a})$. Il faut remplacer chaque $x$ par toute la parenthèse $${H}$, puis développer.`],
[P(2 * a + 1), `Développe bien $${poly([b, 0], H)}$ : ${b === -1 ? 'le signe $-$ change aussi celui de $h$' : 'le nombre placé devant multiplie aussi $h$'}.`]])),
hint1: `Remplace chaque $x$ de l'expression par $${H}$, avec ses parenthèses.`, hint2: `$${H}^2 = ${poly([1, 2 * a, a * a], 'h')}$. Développe l'autre produit, puis regroupe les termes.`,
solution: `On remplace $x$ par $${H}$ :\n\n$$${poly([1, b, c], H)}$$\n\nOn développe chaque morceau : $${H}^2 = ${poly([1, 2 * a, a * a], 'h')}$ et $${poly([b, 0], H)} = ${poly([b, b * a], 'h')}$.\n\nOn regroupe : $f${H} = ${poly([1, 2 * a + b, y], 'h')}$. Contrôle : pour $h = 0$, on retrouve $f(${a}) = ${y}$.`
});
},
() => {
const [p, q, a, y, n, P] = cherche(() => { const u = rnd(-3, 3, [0]), v = rnd(1, 3), x = pick([-2, 1, 2]), z = rnd(-2, 3, [-1, 0]), w = Math.abs(u); return [u, v, x, z, w, [[x + v, z + u], [x + w, z + v * u / w], [x + v, z - u], [v, u]]]; },
([u, v, x, z, w, l]) => w !== v && x * u !== z * v && new Set([[x, z], ...l].map(String)).size === 5 && l.every(([i, j]) => i !== -1 && j !== -1 && Math.abs(j) < 5)), rang = melange([0, 1, 2, 3]), nom = (i) => `$${'PQRS'[rang.indexOf(i)]}$`, bouge = p > 0 ? 'monte' : 'descend';
const dessin = (courbes) => repere({ x: [-3, 5], y: [-4, 5], l: courbes.length ? 240 : 290, pasX: 1, pasY: 1, courbes, points: [[a, y, 'A', C.encre]].concat(rang.map((i, k) => [...P[i], 'PQRS'[k], C.bleu])), dit: courbes.length ? `Les cinq points, et la tangente tracée de A vers ${nom(0).replace(/\$/g, '')}.` : `Points A (${txt(a)} ; ${txt(y)}), ${rang.map((i, k) => `${'PQRS'[k]} (${txt(P[i][0])} ; ${txt(P[i][1])})`).join(', ')}.` });
return qcm({
title: 'Trouver un second point de la tangente', skill: 'Construire une tangente avec le nombre dérivé',
statement: `La courbe d'une fonction $f$ passe par le point $A$, et $f'(${a}) = ${fr(p, q)}$.${dessin([])}On veut tracer la tangente à la courbe en $A$. Lequel des quatre autres points est aussi sur cette droite ?`, bon: nom(0),
faux: [[nom(1), `Tu as avancé de $${n}$. Écris la pente sous forme de fraction : c'est le **dénominateur** qui dit de combien on avance.`],
[nom(2), `Regarde le signe de $f'(${a})$ : la tangente monte-t-elle ou descend-elle, de gauche à droite ?`],
[nom(3), 'Tu as compté les carreaux à partir de l\'origine du repère. On part du point $A$.']],
hint1: 'Le nombre dérivé est la pente de la tangente. Comment trouve-t-on un point d\'une droite, quand on connaît un de ses points et sa pente ?', hint2: `La pente est $${fr(p, q)}$. Pars de $A$ et avance de $${q}$ : de combien faut-il alors monter, ou descendre ?`,
solution: `La pente de la tangente est $f'(${a}) = ${fr(p, q)}$ : quand on avance de $${q}$, on ${bouge} de $${n}$.\n\nDepuis $A(${a} ; ${y})$, on arrive au point $(${P[0].join(' ; ')})$ : c'est ${nom(0)}.${dessin([{ f: (x) => y + p / q * (x - a), c: C.rouge }])}La tangente en $A$ passe par ${nom(0)}.`
});
},
() => {
const t = rnd(0, 2), e = pick([-1, 1]), r = pick([1, 2, 3, 4, 5, 10]), [a, h] = t === 0 ? [rnd(3, 10), 0.01 * rnd(1, 3) * e] : t === 1 ? pick([[1, 0.02 * e], [2, 0.04 * e], [4, 0.08 * e], [5, 0.1 * e], [10, 0.1 * e]]) : [r * r, 0.02 * r * e];
const f = [(x) => x * x, (x) => 1 / x, Math.sqrt][t], d = [2 * a, -1 / (a * a), 1 / (2 * r)][t], D = [String(2 * a), fr(-1, a * a), fr(1, 2 * r)][t], y = f(a), Y = t === 1 ? fr(1, a) : String(y), arr = (x, n = 1e6) => Math.round(x * n) / n, z = arr(a + h, 100), dh = arr(d * h), v = arr(y + dh), k = prenom();
const nom = ['carré', 'inverse', 'racine carrée'][t], R = (x) => rep(arr(x));
return exo({
title: 'Valeur approchée grâce à la tangente', skill: 'Calculer une valeur approchée avec la tangente',
statement: `${k.nom} n'a pas de calculatrice. Pour estimer $${[`${nb(z)}^2`, `\\dfrac{1}{${nb(z)}}`, `\\sqrt{${nb(z)}}`][t]}$, ${k.il} remplace la courbe de la fonction ${nom} par sa tangente au point d'abscisse $${a}$. Quelle valeur trouve-t-${k.il} ?\n\n*Écrire un nombre décimal.*`, answer: R(v),
hint1: `Près de $${a}$, la courbe et sa tangente sont presque confondues. Quels sont l'image et le nombre dérivé de la fonction en $${a}$ ?`, hint2: `En $${a}$, l'image est $${Y}$ et le nombre dérivé est $${D}$. De $${a}$ à $${nb(z)}$, de combien se déplace-t-on ?`,
solution: `On note $f$ la fonction ${nom} : $f(${a}) = ${Y}$. De plus, $f'(x) = ${['2x', '-\\dfrac{1}{x^2}', '\\dfrac{1}{2\\sqrt{x}}'][t]}$, donc $f'(${a}) = ${D}$.\n\nDe $${a}$ à $${nb(z)}$, on se déplace de $h = ${nb(arr(h, 100))}$. Le long de la tangente, l'ordonnée devient :\n\n$$${Y} + ${par(D)} \\times ${par(arr(h, 100))} = ${nb(v)}$$\n\n${k.nom} trouve $${nb(v)}$. La calculatrice donne $${nb(arr(f(z)))}$${t ? ' environ' : ''} : l'écart est très petit.`,
fautes: uniques([{ a: R(dh), m: `C'est la variation le long de la tangente. Il reste à l'ajouter à l'image de $${a}$.` },
{ a: R(y + [a * h, -dh, h / r][t]), m: ['Vérifie le nombre dérivé : celui de $x^2$ est $2x$, et non $x$.', 'Vérifie le signe : la fonction inverse est décroissante, donc son nombre dérivé est négatif.', 'Vérifie le nombre dérivé de la racine carrée : son dénominateur est $2\\sqrt{x}$, et non $\\sqrt{x}$.'][t] },
{ a: R(y + h), m: 'Tu as ajouté le déplacement lui-même. Le long de la tangente, l\'ordonnée varie de ce déplacement multiplié par la **pente**.' }].concat(t ? [] : [{ a: R(z * z), m: 'C\'est la valeur exacte du carré. On demande celle que donne la tangente : elle est un peu différente.' }, { a: R(y + d), m: 'Tu as ajouté le nombre dérivé en entier : ce serait pour un déplacement de $1$. Ici, il est bien plus petit.' }]))
});
}
],
3: [
() => {
const a = pick([-2, -1, 1, 2]), s = pick([-1, 1]), m = rnd(-3, 3, [0]), p = rnd(-4, 4, [0]), b = m - 3 * s * a * a, c = p + 2 * s * a ** 3, r = -2 * a, f = (x) => s * x ** 3 + b * x + c, t = (x) => m * x + p;
const haut = (a > 0) === (s < 0), cote = haut ? 'au-dessus' : 'en dessous', [cmp, I, autre] = a > 0 ? ['<', `]-∞;${r}[`, `]${r};+∞[`] : ['>', `]${r};+∞[`, `]-∞;${r}[`], g = Math.min(a, r) - 0.7, d = Math.max(a, r) + 0.7, Y = [g, -a, a, r, d].flatMap((x) => [f(x), t(x)]);
return exo({
title: 'Position de la courbe et de sa tangente', skill: 'Comparer une courbe et sa tangente',
statement: `Soit $f(x) = ${poly([s, 0, b, c])}$, de courbe $\\mathcal{C}$. La tangente $T$ à $\\mathcal{C}$ au point d'abscisse $${a}$ a pour équation $y = ${poly([m, p])}$. On admet que, pour tout réel $x$ :\n\n$$f(x) - (${poly([m, p])}) = ${s < 0 ? '-' : ''}(${poly([1, -a])})^2(${poly([1, -r])})$$\n\nSur quel intervalle la courbe $\\mathcal{C}$ est-elle strictement **${cote}** de $T$ ?`, answer: I, answerType: 'intervalle',
hint1: 'Compare $f(x)$ et l\'ordonnée du point de $T$ : quel est le signe de leur différence ? Rappelle-toi qu\'un carré n\'est jamais négatif.', hint2: `La courbe est ${cote} de $T$ quand la différence est ${haut ? 'positive' : 'négative'}. Le carré ne change pas son signe : étudie $${poly([1, -r])}$${s < 0 ? ', sans oublier le signe $-$ placé devant' : ''}.`,
solution: `La courbe est strictement ${cote} de $T$ quand la différence est strictement ${haut ? 'positive' : 'négative'}.\n\nLe carré $(${poly([1, -a])})^2$ est positif, et nul seulement en $${a}$. La différence a donc le ${s > 0 ? 'signe' : 'signe contraire'} de $${poly([1, -r])}$.\n\nOn résout $${poly([1, -r])} ${cmp} 0$ : on trouve $x ${cmp} ${r}$.${repere({ x: [g, d], l: 200, y: [Math.floor(Math.min(...Y)) - 1, Math.ceil(Math.max(...Y)) + 1], pasX: 99, pasY: 99, courbes: [{ f }, { f: t, c: C.rouge }], points: [[a, f(a)], [r, f(r)]], plus: ({ X, Y: h }) => L(X(r), h(0), X(a > 0 ? g : d), h(0), { c: C.vert, w: 5 }) + [[f, 'C', C.bleu, -1], [t, 'T', C.rouge, 1]].map(([k, n, c, e]) => { const y = h(k(-a)), bas = e * s * a > 0; return T(X(-a), y + (Math.abs(y + (bas ? 14 : -14) - h(0)) > 13 === bas ? 18 : -9), n, { c, g: 700, h: 1 }); }).join('') + [a, r].map((x) => L(X(x), h(0), X(x), h(f(x)), { d: '4 4' }) + T(X(x) + (x === a ? 0 : f(x) < 0 ? -9 * s : 9 * s), h(0) + (f(x) < 0 ? -9 : 18), txt(x), { h: 1 })).join(''), dit: `Courbe C et sa tangente T au point d'abscisse ${txt(a)}. Elles se recoupent au point d'abscisse ${txt(r)}. À ${a > 0 ? 'gauche' : 'droite'} de ce point, la courbe est ${cote} de T.` })}La courbe est strictement ${cote} de $T$ sur $\\left]${a > 0 ? `-\\infty ; ${r}` : `${r} ; +\\infty`}\\right[$ (en vert sur l'axe).`,
fautes: [{ a: autre, m: `Essaie avec une valeur de cet intervalle, autre que $${a}$ : la différence est-elle bien ${haut ? 'positive' : 'négative'} ?` },
{ a: a > 0 ? `]-∞;${r}]` : `[${r};+∞[`, m: `En $${r}$, la différence est nulle : la courbe et la droite se coupent. Le mot « strictement » compte.` },
{ a: a > 0 ? `]-∞;${a}[` : `]${a};+∞[`, m: `En $${a}$, c'est le carré qui s'annule, et il ne change pas de signe. La borne vient de l'autre facteur.` },
{ a: a > 0 ? `]-∞;${-r}[` : `]${-r};+∞[`, m: `Vérifie la borne : pour quelle valeur de $x$ le facteur $${poly([1, -r])}$ est-il nul ?` }]
});
},
() => {
const [m, a, p] = cherche(() => [rnd(-4, 5, [0]), rnd(-3, 4, [0]), rnd(-6, 6, [0])], ([u, v, w]) => u * v + w && u * v + w !== u && w !== u), y = m * a + p, n = rnd(1, 3);
const V = [[`$f'(${a}) = ${m}$`, 'Le nombre dérivé est la pente de la tangente : c\'est le nombre qui multiplie $x$ dans son équation.'],
[`$f(${a}) = ${y}$`, `Le point de contact est à la fois sur la courbe et sur la tangente. Pour $x = ${a}$, l'équation donne bien $${y}$.`],
[`Quand $h$ se rapproche de $0$, le taux de variation de $f$ entre $${a}$ et $${a} + h$ se rapproche de $${m}$.`, `C'est la définition du nombre dérivé $f'(${a})$, qui est égal à la pente de la tangente.`]];
const F = [[`$f(0) = ${p}$`, `$${p}$ est l'ordonnée du point de la **tangente** d'abscisse $0$. La courbe peut passer ailleurs.`],
['La courbe et la tangente n\'ont qu\'un point commun.', 'Une tangente peut recouper la courbe plus loin.'],
[`$f(${a}) = ${m}$`, `$${m}$ est la pente de la tangente, donc $f'(${a})$. L'image se calcule en remplaçant $x$ par $${a}$ dans l'équation.`],
[`Pour tout réel $x$, $f'(x) = ${m}$.`, `On connaît la pente de la tangente en un seul point. Ailleurs, elle peut être différente.`]];
return multi({
titre: 'Ce qu\'une tangente dit de la fonction', competence: 'Exploiter l\'équation d\'une tangente',
sujet: `La droite d'équation $y = ${poly([m, p])}$ est la tangente à la courbe d'une fonction $f$ au point d'abscisse $${a}$. On ne sait rien d'autre de $f$ : une proposition est juste si elle est **certaine**.`,
propositions: tire(V, n).map(([t, q]) => ({ t, v: true, p: q })).concat(tire(F, 5 - n).map(([t, q]) => ({ t, v: false, p: q }))),
indice: 'Une tangente renseigne sur la fonction en un point, et tout près de ce point. Et plus loin ?', indice2: `Le point de la tangente d'abscisse $${a}$ est aussi sur la courbe : calcule son ordonnée. Ensuite, cherche la pente dans l'équation.`
});
},
() => {
const [a, b, n, d] = cherche(() => [rnd(-3, 5, [0]), rnd(-6, 6, [0]), rnd(3, 4), pick([10, 10, 2])], ([u, v]) => Math.abs(2 * u + v) > 1), D = 2 * a + b, H = [0, 1, 2, 3].slice(0, n).map((k) => 1 / d ** k), h = H[n - 1], R = (x) => rep(Math.round(x * 1e6) / 1e6);
return exo({
title: 'Programme des pentes de sécantes', skill: 'Lire un programme qui approche un nombre dérivé',
statement: `Voici un programme.${programme(['def f(x):', `    return x ** 2 ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : `${Math.abs(b)} * `}x`, '', 'h = 1', `for k in range(${n}):`, `    print((f(${a} + h) - f(${a})) / h)`, `    h = h / ${d}`], 'python')}Quel est le **dernier** nombre affiché, aux erreurs d'arrondi près ?`, answer: R(D + h),
hint1: 'Que représente le quotient affiché ? Simplifie-le pour un nombre $h$ quelconque, avant de suivre la boucle.', hint2: `Le quotient est égal à $${poly([1, D], 'h')}$. Au premier passage dans la boucle, $h$ vaut $1$. Et au dernier ?`,
solution: `Le programme affiche le taux de variation de $f$ entre $${a}$ et $${a} + h$. En développant, on trouve $f(${a} + h) - f(${a}) = ${poly([1, D, 0], 'h')}$. Le quotient est donc égal à $${poly([1, D], 'h')}$.\n\nÀ chaque passage, $h$ prend une nouvelle valeur : ${H.map((x) => `$${nb(x)}$`).join(', puis ')}.\n\nLe dernier nombre affiché est $${nb(h)} ${plus(D)} = ${nb(Math.round((D + h) * 1e6) / 1e6)}$. Ces pentes de sécantes se rapprochent de $f'(${a}) = ${D}$, la pente de la tangente.`,
fautes: [{ a: R(D), m: 'C\'est le nombre dont ces pentes se rapprochent. Le programme s\'arrête avant : que vaut $h$ au dernier passage ?' },
{ a: R(D + h / d), m: `Compte les passages : au premier, $h$ vaut $1$. La division par $${d}$ vient **après** l'affichage.` },
{ a: R(D + 1), m: 'C\'est le premier nombre affiché, pour $h = 1$. On demande le dernier.' },
{ a: R(h), m: 'C\'est la dernière valeur de $h$. Le programme affiche le quotient, et non $h$.' }]
});
},
() => {
const [k, m] = cherche(() => [rnd(-5, 5, [0]), rnd(-6, 6, [0])], ([u, v]) => Math.abs(u) !== Math.abs(v) && v - u !== -2);
return exo({
title: 'Taux de variation à gauche de zéro', skill: 'Étudier un point anguleux',
statement: `Soit $f(x) = ${poly([k, 0], '|x|')} ${plus(poly([m, 0]))}$, et $h$ un nombre **strictement négatif**. Quel est le taux de variation de $f$ entre $0$ et $h$ ?\n\n*Écrire un nombre.*`, answer: rep(m - k),
hint1: 'Que vaut $|h|$ quand $h$ est négatif ? Essaie avec $h = -2$, puis exprime $|h|$ en fonction de $h$.', hint2: `Comme $h$ est négatif, $|h| = -h$. Donc $f(h) = ${poly([k, 0], '(-h)')} ${plus(poly([m, 0], 'h'))}$. Réduis cette expression, puis divise par $h$.`,
solution: `Comme $h$ est négatif, $|h| = -h$. Donc $f(h) = ${poly([k, 0], '(-h)')} ${plus(poly([m, 0], 'h'))} = ${poly([m - k, 0], 'h')}$. De plus, $f(0) = 0$.\n\n$$\\frac{f(h) - f(0)}{h} = \\frac{${poly([m - k, 0], 'h')}}{h} = ${m - k}$$\n\nLe taux de variation est $${m - k}$ pour tout $h$ négatif. Pour $h$ positif, on trouve $${m + k}$. Les deux pentes sont différentes : $f$ n'est pas dérivable en $0$, et sa courbe y forme un angle.`,
fautes: [{ a: rep(m + k), m: 'C\'est le taux quand $h$ est positif. Ici, $h$ est négatif : $|h|$ n\'est donc pas égal à $h$.' },
{ a: rep(k - m), m: 'Vérifie les signes à la fin : on divise par $h$, et non par $-h$.' },
{ a: rep(-m - k), m: 'Seule la valeur absolue demande un changement de signe. L\'autre terme s\'obtient en remplaçant simplement $x$ par $h$.' }]
});
}
],
4: [
() => {
const [n, u, v] = cherche(() => [pick([1, 2, 3, 3, 4, 4]), rnd(-4, 2, [0]), rnd(-2, 9, [0])], ([k, i, j]) => i < j && i + j && (i + j) % 2 === 0 && i * j % k === 0 && Math.abs(i * j) <= 4 * k && i * i <= 4 * k), X = (u + v) / 2, Y = u * v / n, f = (x) => x * x / n, g = Math.min(u - 1, -3);
const E = `y = ${poly([fr(1, n), 0, 0])}`, F = `y = ${poly([fr(2, n), 0], 'ax')} - ${poly([fr(1, n), 0, 0], 'a')}`;
const dessin = (l, M, dit) => repere({ x: [g, Math.max(X + 1, g + 7)], y: [Math.min(Y, 0) - 1, Math.max(f(u), Y, 2) + 1], norme: true, pasX: 1, pasY: 1, l, courbes: [{ f }].concat(M ? { f: (x) => (2 * x - u) * u / n, de: u, a: X, c: C.orange } : []), points: [[X, Y, 'S', C.encre]].concat(M ? [[u, f(u), 'M']] : []), dit });
return exo({
title: 'Panneau éclairé par des phares', skill: 'Chercher une tangente qui passe par un point donné',
statement: `Vue du dessus, une route suit la courbe d'équation $${E}$. La nuit, une voiture la parcourt de gauche à droite. Ses phares éclairent droit devant elle. Un panneau est placé au point $S(${X} ; ${Y})$.${dessin(290, 0, `Route en forme de parabole et panneau S (${txt(X)} ; ${txt(Y)}), en dessous de la courbe.`)}Quelle est l'abscisse de la voiture au moment où ses phares éclairent le panneau ?`, answer: rep(u),
hint1: 'À chaque instant, la lumière suit la tangente à la route. Écris l\'équation de la tangente au point d\'abscisse $a$, sans choisir $a$.', hint2: `La tangente au point d'abscisse $a$ a pour équation $${F}$. Quelle équation obtient-on si elle passe par $S$ ?`,
solution: `La route a pour équation $${E}$. On note $a$ l'abscisse de la voiture : ses phares éclairent le long de la tangente en ce point, d'équation $${F}$.\n\nCette droite passe par $S(${X} ; ${Y})$ quand $${Y} = ${poly([fr(2 * X, n), 0], 'a')} - ${poly([fr(1, n), 0, 0], 'a')}$, c'est-à-dire quand $${poly([1, -u - v, u * v], 'a')} = 0$. Les solutions sont $${u}$ et $${v}$.\n\nEn $${v}$, la voiture a déjà dépassé le panneau : il est derrière elle. En $${u}$, il est devant.${dessin(240, 1, 'La route, la voiture au point M et la lumière des phares, de M jusqu\'au panneau S.')}Les phares éclairent le panneau quand l'abscisse de la voiture est $${u}$.`,
fautes: [{ a: rep(v), m: 'En ce point, la tangente passe bien par $S$. Mais la voiture va de gauche à droite : le panneau est-il devant elle ?' },
{ a: [`${u};${v}`, `${v};${u}`], m: 'Deux tangentes passent bien par $S$. Mais la voiture va de gauche à droite : dans un des deux cas, le panneau est derrière elle.' },
{ a: rep(X), m: 'C\'est l\'abscisse du panneau. Cherche plutôt le point de la route où la tangente passe par $S$.' }]
});
},
() => {
const [qui, A, B, s, e, u] = pick([['Une cycliste s\'élance dans une descente', 0.5, 3, 4, 6, 1], ['Une luge descend une piste', 1, 2, 3, 4, 1], ['Un train quitte une gare', 0.2, 0, 3, 4, 5], ['Un avion accélère sur une piste', 1.5, 6, 5, 8, 2]]), t = rnd(1, s) * u, z = t + rnd(2, e) * u, f = (x) => Math.round((A * x * x + B * x) * 100) / 100, V = Math.round((f(z) - f(t)) / (z - t) * 100) / 100, r = (t + z) / 2;
return exo({
title: 'Vitesse instantanée égale à la vitesse moyenne', skill: 'Relier taux de variation et nombre dérivé',
statement: `${qui}. Au bout de $t$ secondes, la distance parcourue, en mètres, est $d(t) = ${poly([A, B, 0], 't')}$. On calcule la vitesse moyenne entre les instants $${t}$ s et $${z}$ s. À quel instant, en secondes, la vitesse instantanée a-t-elle cette valeur ?`, answer: rep(r),
hint1: 'La vitesse moyenne est un taux de variation. La vitesse instantanée est un nombre dérivé. Calcule la première, puis écris la seconde en fonction de $t$.', hint2: `La vitesse moyenne est $\\dfrac{d(${z}) - d(${t})}{${z} - ${t}} = ${nb(V)}$ m/s. Pour quelle valeur de $t$ a-t-on $d'(t) = ${nb(V)}$ ?`,
solution: `**Vitesse moyenne.** On calcule $d(${z}) = ${nb(f(z))}$ et $d(${t}) = ${nb(f(t))}$, puis le taux de variation :\n\n$$\\frac{${nb(f(z))} - ${nb(f(t))}}{${z} - ${t}} = ${nb(V)}$$\n\n**Vitesse instantanée.** À l'instant $t$, elle est égale à $d'(t) = ${poly([2 * A, B], 't')}$. On résout $${poly([2 * A, B], 't')} = ${nb(V)}$ : on trouve $t = ${nb(r)}$.\n\nLes deux vitesses sont égales à l'instant $${nb(r)}$ s. C'est le milieu entre $${t}$ et $${z}$ : pour un polynôme du second degré, c'est toujours le cas.`,
fautes: uniques([{ a: rep(V), m: 'C\'est la vitesse moyenne, en mètres par seconde. On cherche l\'**instant** où la vitesse instantanée prend cette valeur.' },
{ a: rep(z / 2), m: 'C\'est ce qu\'on obtient avec la vitesse moyenne depuis le départ. Ici, compte seulement la distance parcourue entre les deux instants.' },
{ a: rep(t + z), m: 'Vérifie $d\'(t)$ : le nombre dérivé de $t^2$ est $2t$, et non $t$.' }].filter((x) => x.a !== rep(r)))
});
},
() => {
const [k, a] = pick([[0.1, 2], [0.1, 3], [0.1, 4], [0.1, 5], [0.2, 1], [0.2, 2], [0.05, 4], [0.05, 6]]), n = rnd(1, 3), arr = (x) => Math.round(x * 1e4) / 1e4, y = arr(k * a * a), m = arr(2 * k * a), H = arr(y + m * n), w = a + H / m;
return exo({
title: 'Tremplin raccordé sans angle', skill: 'Prolonger une courbe par sa tangente',
statement: `Vu de profil, un tremplin de BMX suit d'abord la courbe d'équation $y = ${poly([k, 0, 0])}$, de $x = 0$ à $x = ${a}$. Il continue en ligne droite, **sans angle**, jusqu'à la hauteur de $${nb(H)}$ m. Les longueurs sont en mètres.${repere({ x: [0, a + n + 0.6], y: [0, H + 0.3 * m], norme: true, pasX: 99, pasY: 99, courbes: [{ f: (x) => k * x * x, a }, { f: (x) => y + m * (x - a), c: C.rouge, de: a, a: a + n }], points: [[a, y, '', C.encre]], plus: ({ X, Y }) => L(X(a + n), Y(H), X(a + n), Y(0), { d: '5 4' }) + T(X(a + n) + 6, Y(H / 2) + 4, `${txt(H)} m`, { a: 'start', h: 1 }) + T(X((a + n) / 2), Y(0) + 18, 'longueur au sol : ?', { h: 1 }), dit: `Profil du tremplin : une partie courbe, en bleu, jusqu'à l'abscisse ${a}, puis une partie droite, en rouge, jusqu'à la hauteur ${txt(H)} m.` })}Quelle est la longueur au sol du tremplin, en mètres ?`, answer: rep(a + n),
hint1: 'Sans angle : la partie droite suit la tangente à la courbe au point de raccord. Quelle est la pente de cette tangente ?', hint2: `Au raccord, la hauteur est $${nb(y)}$ m et la pente $${nb(m)}$. Quelle hauteur reste-t-il à gagner ? De combien faut-il avancer pour cela ?`,
solution: `**Au raccord.** Pour $f(x) = ${poly([k, 0, 0])}$, on a $f(${a}) = ${nb(y)}$ : le tremplin est à $${nb(y)}$ m de haut. De plus, $f'(x) = ${poly([arr(2 * k), 0])}$, donc la pente de la tangente est $f'(${a}) = ${nb(m)}$.\n\n**Sur la partie droite.** Il reste $${nb(H)} - ${nb(y)} = ${nb(arr(m * n))}$ m à gagner. On gagne $${nb(m)}$ m par mètre au sol, donc il faut avancer de $\\dfrac{${nb(arr(m * n))}}{${nb(m)}} = ${n} \\text{ m}$.\n\nLa longueur au sol est $${a} + ${n} = ${a + n} \\text{ m}$.`,
fautes: uniques([{ a: rep(n), m: 'C\'est la longueur au sol de la partie droite seulement. Ajoute celle de la partie courbe.' },
{ a: rep(a + 2 * n), m: 2 * n === a ? 'Vérifie deux choses au raccord : le nombre dérivé de $x^2$ est $2x$, et le tremplin n\'est plus au niveau du sol.' : 'Vérifie la pente au raccord : le nombre dérivé de $x^2$ est $2x$, et non $x$.' }].concat(Math.abs(w * 10 - Math.round(w * 10)) < 1e-9 ? [{ a: rep(Math.round(w * 10) / 10), m: 'La partie droite ne part pas du sol : au raccord, le tremplin a déjà une certaine hauteur.' }] : []))
});
},
() => {
const [k, a] = cherche(() => [rnd(2, 12), rnd(1, 4)], ([i, j]) => i % j === 0 && i / j <= 6), y = k / a, m = fr(-k, a * a);
return exo({
title: 'Triangle découpé par une tangente', skill: 'Utiliser l\'équation d\'une tangente en géométrie',
statement: `Soit $f(x) = \\dfrac{${k}}{x}$ pour $x > 0$. La tangente à sa courbe au point $A$ d'abscisse $${a}$ coupe l'axe des abscisses en $B$ et l'axe des ordonnées en $C$. On note $O$ l'origine du repère.${repere({ x: [0, 2.6 * a], y: [0, 2.5 * y], pasX: 99, pasY: 99, courbes: [{ f: (x) => k / x, de: 0.3 * a }, { f: (x) => 2 * y - y / a * x, c: C.rouge }], points: [[a, y, 'A', C.encre], [2 * a, 0, 'B'], [0, 2 * y, 'C']], plus: ({ X, Y }) => polygone([[X(0), Y(0)], [X(2 * a), Y(0)], [X(0), Y(2 * y)]], { fond: C.rouge, f: 0.15, w: 0 }), dit: 'Schéma sans graduation : la courbe de f, sa tangente au point A, qui coupe l\'axe des abscisses en B et l\'axe des ordonnées en C. Le triangle OBC est coloré.' }).replace('>0</text>', '>O</text>')}Quelle est l'aire du triangle $OBC$, en unités d'aire ?`, answer: rep(2 * k), acceptedAnswers: ['unités d\'aire', 'unités d’aire', 'u.a.', 'ua'].map((w) => `${2 * k} ${w}`),
hint1: 'Pour calculer cette aire, il faut connaître $B$ et $C$. Quelle est l\'équation de la tangente ?', hint2: `La tangente a pour équation $y = ${poly([m, 2 * y])}$. En quels points coupe-t-elle les deux axes ?`,
solution: `On a $f(${a}) = ${y}$ et $f'(x) = -\\dfrac{${k}}{x^2}$, donc $f'(${a}) = ${m}$. La tangente a pour équation $y = ${poly([m, 0], `(${poly([1, -a])})`)} + ${y}$, soit $y = ${poly([m, 2 * y])}$.\n\nPour $x = 0$, on obtient $y = ${2 * y}$ : c'est $C(0 ; ${2 * y})$. Pour $y = 0$, on obtient $x = ${2 * a}$ : c'est $B(${2 * a} ; 0)$.\n\nLe triangle $OBC$ est rectangle en $O$. Son aire est $\\dfrac{${2 * a} \\times ${2 * y}}{2} = ${2 * k}$ unités d'aire.\n\nChoisis un autre point $A$ sur la courbe : tu trouveras encore la même aire.`,
fautes: uniques([{ a: rep(4 * k), m: 'Tu as calculé $OB \\times OC$ : c\'est l\'aire d\'un rectangle. Que faut-il faire pour un triangle rectangle ?' },
{ a: rep(k), m: 'C\'est le produit des coordonnées de $A$. Pour l\'aire, utilise les points $B$ et $C$, sur les axes.' },
{ a: rep(k, 2), m: 'Tu as sans doute pris la droite $y = f\'(a)\\,x + f(a)$. Elle ne passe pas par $A$ : le facteur est $(x - a)$.' }])
});
},
() => {
const [a, b, c] = cherche(() => [rnd(-3, 4, [0]), rnd(-6, 6, [0]), rnd(-6, 6, [0])], ([i, j, l]) => 2 * i + j && j !== l && l !== i * i && 2 * i + j !== l && (j !== 3 || l !== -1)), m = 2 * a + b, p = c - a * a, y = m * a + p;
return exo({
title: 'Retrouver une fonction d\'après sa tangente', skill: 'Remonter de la tangente à la fonction',
statement: `On cherche deux nombres $b$ et $c$. La courbe de la fonction $f(x) = x^2 + bx + c$ a pour tangente, au point d'abscisse $${a}$, la droite d'équation $y = ${poly([m, p])}$. Déterminer $b$ et $c$.\n\n*Écrire le couple (b ; c), par exemple (3 ; -1).*`, answer: `(${b};${c})`,
hint1: `La tangente donne deux renseignements : sa pente, et un point de la courbe. Traduis chacun par une égalité.`, hint2: `La pente donne $f'(${a}) = ${m}$, avec $f'(x) = 2x + b$. Le point de contact donne $f(${a}) = ${y}$.`,
solution: `**La pente.** La tangente a pour pente $${m}$, donc $f'(${a}) = ${m}$. Or $f'(x) = 2x + b$, donc $${2 * a} + b = ${m}$ et $b = ${b}$.\n\n**Le point de contact.** Pour $x = ${a}$, l'équation de la tangente donne $y = ${y}$, donc $f(${a}) = ${y}$. Or $f(${a}) = ${par(a)}^2 ${plus(b)} \\times ${par(a)} + c = ${a * a + a * b} + c$, donc $c = ${c}$.\n\nOn trouve $b = ${b}$ et $c = ${c}$ : $f(x) = ${poly([1, b, c])}$.`,
fautes: uniques([{ a: `(${c};${b})`, m: 'Tu as échangé les deux nombres. Dans le couple, $b$ s\'écrit en premier : c\'est lui qui multiplie $x$.' },
{ a: `(${m};${p})`, m: 'Ce sont la pente et l\'ordonnée à l\'origine de la tangente. La courbe n\'a pas la même équation que sa tangente.' },
{ a: `(${m};${p - a * a})`, m: `La pente de la tangente est $f'(${a})$. Or $f'(x) = 2x + b$ : elle n'est donc pas égale à $b$.` },
{ a: `(${b};${p})`, m: `$b$ est juste. Mais $${p}$ est l'ordonnée à l'origine de la **tangente** : pour $c$, sers-toi du point de contact.` }])
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1A2"] = "c5c064";
