// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/6N6.js : ne pas modifier.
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
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6numberLine({ start = 0, step = 1, nTicks = 10, points = [], shown = null, sub = 1 }) {
const W = 340, H = 80, x0 = 20, x1 = 320, y = 46;
const total = nTicks * sub;
const px = (v) => x0 + ((v - start) / (step * nTicks)) * (x1 - x0);
let inner = `<line x1="${x0}" y1="${y}" x2="${x1 + 12}" y2="${y}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
inner += `<polygon points="${x1 + 12},${y - 4} ${x1 + 18},${y} ${x1 + 12},${y + 4}" fill="var(--text-main, #334155)"/>`;
for (let i = 0; i <= total; i++) {
const v = start + (i * step) / sub;
const x = px(v);
const major = i % sub === 0;
inner += `<line x1="${x}" y1="${y - (major ? 7 : 4)}" x2="${x}" y2="${y + (major ? 7 : 4)}" stroke="var(--text-main, #334155)" stroke-width="${major ? 1.6 : 1}"/>`;
}
const shownVals = shown || [start, start + step];
for (const v of shownVals) {
inner += this._6svgText(px(v), y + 24, this._6txt(v), { size: 11 });
}
for (const p of points) {
const x = px(p.value);
inner += `<circle cx="${x}" cy="${y}" r="3.5" fill="#dc2626"/>`;
inner += this._6svgText(x, y - 14, p.label, { size: 13, fill: '#dc2626', weight: '800' });
}
return this._6svg(W, H, inner, 340);
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate6N6(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const F = (n, d) => `\\frac{${n}}{${d}}`;
const mk = (o) => this._6qB('6N6', t, o);
if (t === 1) {
const sub = this.randChoice(['quotient', 'decimal', 'part', 'vocab', 'compare_one']);
if (sub === 'quotient') {
let a, b;
do { b = this.randInt(2, 12); a = this.randInt(1, 30); } while (a % b === 0 || this.gcd(a, b) !== 1);
return mk({
title: 'La fraction comme quotient',
statement: `Quel nombre faut-il multiplier par $${b}$ pour obtenir $${a}$ ?\n$$${b} \\times \\square = ${a}$$\nDonner la réponse sous la forme d'**une seule** fraction.`,
type: 'exact', answer: this._6fracAns(a, b), placeholder: 'Ex : 3/4',
hint1: `Par définition, le quotient de $${a}$ par $${b}$ est le nombre qui, multiplié par $${b}$, donne $${a}$.`,
hint2: 'Un quotient peut s\'écrire avec une barre de fraction : en haut le nombre que l\'on divise, en bas celui par lequel on divise.',
solution: `Le nombre cherché est le quotient de $${a}$ par $${b}$ :\n$$${b} \\times ${F(a, b)} = ${a}$$\nLa réponse est $${F(a, b)}$.`,
_v: { k: '6N6.quotient', a, b }
});
}
if (sub === 'decimal') {
const b = this.randChoice([2, 4, 5, 10, 20, 25, 100]);
let a;
do { a = this.randInt(1, 3 * b); } while (a % b === 0);
const val = this._6r(a / b);
return mk({
title: 'Écriture décimale d\'une fraction',
statement: `Donner l'écriture décimale de la fraction :\n$$${F(a, b)}$$`,
type: 'exact', answer: this._6ans(val), placeholder: 'Ex : 0,75',
hint1: `$${F(a, b)}$ est le quotient de $${a}$ par $${b}$ : effectue la division $${a} \\div ${b}$.`,
hint2: b === 10 || b === 100 ? 'Une fraction décimale se lit directement : dixièmes ou centièmes.' : `Tu peux aussi chercher une fraction égale de dénominateur $10$ ou $100$.`,
solution: `$$${F(a, b)} = ${a} \\div ${b} = ${this._6tex(val)}$$`,
_v: { k: '6N6.decimal', a, b }
});
}
if (sub === 'part') {
const objs = [['une pizza', 'parts égales', 'de la pizza'], ['une tablette de chocolat', 'carrés égaux', 'de la tablette'], ['une tarte', 'parts égales', 'de la tarte'], ['un ruban', 'morceaux égaux', 'du ruban'], ['un jardin', 'parcelles égales', 'du jardin']];
const [obj, unit, de] = this.randChoice(objs);
const name = this.randChoice(['Léa', 'Malo', 'Inès', 'Noé', 'Jade', 'Yanis', 'Lina', 'Hugo']);
let a, b;
do { b = this.randInt(3, 12); a = this.randInt(1, b - 1); } while (2 * a === b);
const q = mk({
title: 'Fraction d\'un partage',
statement: `On partage ${obj} en $${b}$ ${unit}. ${name} en prend $${a}$.\n**Quelle fraction ${de} cela représente-t-il ?**`,
hint1: 'Le dénominateur indique en combien de parts égales on partage ; le numérateur, combien on en prend.',
hint2: `Il y a $${b}$ parts au total et on en prend $${a}$.`,
solution: `On partage l'unité en $${b}$ parts égales et on en prend $${a}$ : c'est $${F(a, b)}$.`,
skill: 'Représenter',
_v: { k: '6N6.part', a, b }
});
return this._6mcq(q, `$${F(a, b)}$`, [`$${F(b, a)}$`, `$${F(a, b - a)}$`, `$${F(b - a, b)}$`]);
}
if (sub === 'vocab') {
let a, b;
do { a = this.randInt(1, 40); b = this.randInt(2, 40); } while (a === b);
const askNum = Math.random() < 0.5;
return mk({
title: 'Vocabulaire : numérateur et dénominateur',
statement: `On considère la fraction $${F(a, b)}$.\n**Quel est son ${askNum ? 'numérateur' : 'dénominateur'} ?**`,
type: 'exact', answer: String(askNum ? a : b),
hint1: 'Le numérateur est écrit au-dessus du trait de fraction, le dénominateur en dessous.',
hint2: 'Le dénominateur « dénomme » le nombre de parts égales.',
solution: `Dans $${F(a, b)}$, le numérateur est $${a}$ et le dénominateur est $${b}$.`,
skill: 'Connaître',
_v: { k: '6N6.vocab', a, b, askNum }
});
}
let a, b;
do { b = this.randInt(2, 15); a = this.randInt(1, 2 * b + 3); } while (false);
const q = mk({
title: 'Comparer une fraction à 1',
statement: `Compléter avec le bon symbole :\n$$${F(a, b)} \\; \\dots \\; 1$$`,
hint1: 'Une fraction est inférieure à 1 quand son numérateur est plus petit que son dénominateur.',
hint2: `Compare $${a}$ et $${b}$.`,
solution: a < b ? `$${a} < ${b}$ donc $${F(a, b)} < 1$.` : (a > b ? `$${a} > ${b}$ donc $${F(a, b)} > 1$.` : `Numérateur et dénominateur sont égaux : $${F(a, b)} = 1$.`),
skill: 'Comparer',
_v: { k: '6N6.cmp1', a, b }
});
const c = a < b ? '$<$' : (a > b ? '$>$' : '$=$');
return this._6mcq(q, c, ['$<$', '$>$', '$=$']);
}
if (t === 2) {
const sub = this.randChoice(['numberline', 'equal', 'simplify', 'nature']);
if (sub === 'numberline') {
const d = this.randChoice([2, 3, 4, 5, 6, 8]);
let n;
do { n = this.randInt(1, 3 * d - 1); } while (this.gcd(n, d) !== 1);
const L = this.randChoice(['A', 'B', 'C', 'M', 'K', 'P']);
const fig = this._6numberLine({ start: 0, step: 1, nTicks: 3, sub: d, points: [{ label: L, value: n / d }], shown: [0, 1, 2, 3] });
return mk({
title: 'Repérer une fraction sur une demi-droite graduée',
statement: `Sur la demi-droite graduée ci-dessous, chaque unité est partagée en $${d}$ parts égales.\n${fig.replace('<svg ', `<svg role="img" aria-label="Demi-droite graduée avec les nombres 0, 1, 2 et 3. Chaque unité est partagée en ${d} parts égales. Le point ${L} est sur la ${n > 1 ? `${n}e` : '1re'} graduation après 0." `)}**Quelle est l'abscisse du point ${L} ?** Donner la réponse sous la forme d'**une seule** fraction.`,
type: 'exact', answer: this._6fracAns(n, d), placeholder: 'Ex : 5/3',
hint1: `Chaque unité est partagée en $${d}$ parts égales : repère ce que vaut une petite graduation.`,
hint2: `Compte le nombre de graduations entre $0$ et le point ${L}.`,
solution: `Le point ${L} est à $${n}$ graduation${n > 1 ? 's' : ''} de l'origine, chacune valant $${F(1, d)}$ : son abscisse est $${F(n, d)}$.`,
skill: 'Représenter',
_v: { k: '6N6.line', n, d }
});
}
if (sub === 'equal') {
let a, b;
do { b = this.randInt(2, 9); a = this.randInt(1, 12); } while (this.gcd(a, b) !== 1);
const k = this.randInt(2, 9);
const askNum = Math.random() < 0.6;
return mk({
title: 'Fractions égales',
statement: askNum
? `Compléter l'égalité :\n$$${F(a, b)} = ${F('\\square', b * k)}$$`
: `Compléter l'égalité :\n$$${F(a, b)} = ${F(a * k, '\\square')}$$`,
type: 'exact', answer: String(askNum ? a * k : b * k),
hint1: 'On ne change pas une fraction en multipliant son numérateur et son dénominateur par un même nombre non nul.',
hint2: askNum ? `Par combien a-t-on multiplié $${b}$ pour obtenir $${b * k}$ ?` : `Par combien a-t-on multiplié $${a}$ pour obtenir $${a * k}$ ?`,
solution: `$$${F(a, b)} = ${F(`${a} \\times ${k}`, `${b} \\times ${k}`)} = ${F(a * k, b * k)}$$`,
_v: { k: '6N6.equal', a, b, kk: k, askNum }
});
}
if (sub === 'simplify') {
let a, b;
do { b = this.randInt(2, 10); a = this.randInt(1, 15); } while (this.gcd(a, b) !== 1);
const k = this.randInt(2, 9);
return mk({
title: 'Simplifier une fraction',
statement: `Simplifier au maximum la fraction suivante :\n$$${F(a * k, b * k)}$$`,
type: 'exact', answer: this._6fracAns(a, b), placeholder: 'Ex : 2/3',
hint1: `Cherche un diviseur commun à $${a * k}$ et $${b * k}$ (pense aux tables de multiplication).`,
hint2: `$${a * k}$ et $${b * k}$ sont tous les deux dans la table de $${k}$.`,
solution: `$$${F(a * k, b * k)} = ${F(`${a} \\times ${k}`, `${b} \\times ${k}`)} = ${b === 1 ? a : F(a, b)}$$`,
_v: { k: '6N6.simplify', a: a * k, b: b * k }
});
}
const kind = this.randChoice(['ent', 'dec', 'non']);
let a, b;
if (kind === 'ent') { b = this.randInt(2, 12); a = b * this.randInt(1, 9); }
else if (kind === 'dec') { b = this.randChoice([2, 4, 5, 8, 10, 20, 25]); do { a = this.randInt(1, 50); } while (a % b === 0); }
else {
const notDec = (n, d) => { let m = this.simplifyFraction(n, d)[1]; while (m % 2 === 0) m /= 2; while (m % 5 === 0) m /= 5; return m !== 1; };
b = this.randChoice([3, 6, 7, 9, 11, 12, 15]);
do { a = this.randInt(1, 50); } while (!notDec(a, b));
}
const [, rd] = this.simplifyFraction(a, b);
let m = rd; while (m % 2 === 0) m /= 2; while (m % 5 === 0) m /= 5;
const correct = rd === 1 ? 'Un nombre entier' : (m === 1 ? 'Un nombre décimal non entier' : 'Un nombre non décimal');
const q = mk({
title: 'Nature du nombre représenté par une fraction',
statement: `Le nombre $${F(a, b)}$ est :`,
hint1: `Effectue la division $${a} \\div ${b}$ : tombe-t-elle juste ? S'arrête-t-elle après la virgule ?`,
hint2: 'Si la division ne s\'arrête jamais (des chiffres se répètent sans fin), le nombre n\'est pas décimal.',
solution: rd === 1 ? `$${a} \\div ${b} = ${a / b}$ : c'est un nombre entier.`
: (m === 1 ? `$${a} \\div ${b} = ${this._6tex(a / b)}$ : la division s'arrête, c'est un nombre décimal non entier.`
: `La division $${a} \\div ${b}$ ne s'arrête jamais (des chiffres se répètent) : $${F(a, b)}$ n'est pas un nombre décimal.`),
skill: 'Raisonner',
_v: { k: '6N6.nature', a, b }
});
return this._6mcq(q, correct, ['Un nombre entier', 'Un nombre décimal non entier', 'Un nombre non décimal']);
}
if (t === 3) {
const sub = this.randChoice(['compare', 'mixed', 'frame']);
if (sub === 'compare') {
const b = this.randInt(2, 9), k = this.randInt(2, 5);
const a = this.randInt(1, 2 * b);
let c;
do { c = this.randInt(1, 2 * b * k); } while (Math.random() < 0.7 && c === a * k);
const left = Math.random() < 0.5;
const [n1, d1, n2, d2] = left ? [a, b, c, b * k] : [c, b * k, a, b];
const cmp = n1 * d2 - n2 * d1;
const q = mk({
title: 'Comparer deux fractions',
statement: `Compléter avec le bon symbole :\n$$${F(n1, d1)} \\; \\dots \\; ${F(n2, d2)}$$`,
hint1: `Écris les deux fractions avec le même dénominateur $${b * k}$.`,
hint2: 'Rappel : deux fractions de même dénominateur sont rangées dans le même ordre que leurs numérateurs.',
solution: `$${F(a, b)} = ${F(a * k, b * k)}$. On compare $${a * k}$ et $${c}$ : donc $${F(n1, d1)} ${cmp < 0 ? '<' : (cmp > 0 ? '>' : '=')} ${F(n2, d2)}$.`,
skill: 'Comparer',
_v: { k: '6N6.cmp', n1, d1, n2, d2 }
});
return this._6mcq(q, cmp < 0 ? '$<$' : (cmp > 0 ? '$>$' : '$=$'), ['$<$', '$>$', '$=$']);
}
if (sub === 'mixed') {
let n, d;
do { d = this.randInt(2, 9); n = this.randInt(d + 1, 9 * d); } while (n % d === 0);
const e = Math.floor(n / d), r = n % d;
const q = mk({
title: 'Écrire une fraction sous forme de nombre mixte',
statement: `Parmi les écritures suivantes, laquelle est égale à $${F(n, d)}$ ?`,
hint1: `Combien de fois $${d}$ est-il contenu dans $${n}$ ? C'est la partie entière.`,
hint2: `Rappel : si $${n} = ${d} \\times e + r$ avec $r < ${d}$, alors $${F(n, d)} = e + ${F('r', d)}$.`,
solution: `Étape 1 : division euclidienne de $${n}$ par $${d}$ : $${n} = ${d} \\times ${e} + ${r}$ avec $${r} < ${d}$.\nÉtape 2 : donc $${F(n, d)} = ${F(d * e, d)} + ${F(r, d)} = ${e} + ${F(r, d)}$.\nLa bonne écriture est $${e} + ${F(r, d)}$.`,
skill: 'Représenter',
_v: { k: '6N6.mixed', n, d }
});
return this._6mcq(q, `$${e} + ${F(r, d)}$`, [`$${e + 1} + ${F(r, d)}$`, `$${e} + ${F(d - r, d)}$`, `$${r} + ${F(e, d)}$`, `$${e - 1} + ${F(r, d)}$`]);
}
let n, d;
do { d = this.randInt(2, 12); n = this.randInt(d + 1, 12 * d); } while (n % d === 0);
return mk({
title: 'Encadrer une fraction entre deux entiers',
statement: `On encadre $${F(n, d)}$ entre deux nombres entiers consécutifs.\n**Quel est le plus petit de ces deux entiers ?**`,
type: 'exact', answer: String(Math.floor(n / d)),
hint1: `Cherche le plus grand multiple de $${d}$ inférieur à $${n}$.`,
hint2: 'Rappel : un entier s\'écrit comme une fraction de même dénominateur ; deux fractions de même dénominateur se rangent comme leurs numérateurs.',
solution: `Étape 1 : $${d} \\times ${Math.floor(n / d)} = ${d * Math.floor(n / d)}$ et $${d} \\times ${Math.floor(n / d) + 1} = ${d * (Math.floor(n / d) + 1)}$, donc $${d * Math.floor(n / d)} < ${n} < ${d * (Math.floor(n / d) + 1)}$.\nÉtape 2 : $${F(d * Math.floor(n / d), d)} < ${F(n, d)} < ${F(d * (Math.floor(n / d) + 1), d)}$, c'est-à-dire $${Math.floor(n / d)} < ${F(n, d)} < ${Math.floor(n / d) + 1}$.\nLe plus petit des deux entiers est $${Math.floor(n / d)}$.`,
skill: 'Comparer',
_v: { k: '6N6.frame', n, d }
});
}
const sub = this.randChoice(['order', 'between', 'from_mixed', 'percent']);
if (sub === 'order') {
const b = this.randInt(2, 5);
const dens = [b, 2 * b, 4 * b, this.randChoice([b, 2 * b, 4 * b])];
const list = [];
const vals = new Set();
for (const d of dens) {
let n, tries = 0;
do { n = this.randInt(1, 2 * d); tries++; } while ((vals.has(n * 4 * b / d) || this.gcd(n, d) !== 1) && tries < 50);
if (vals.has(n * 4 * b / d)) continue;
vals.add(n * 4 * b / d);
list.push([n, d]);
}
const askMax = Math.random() < 0.5;
const best = list.reduce((acc, f) => ((askMax ? f[0] / f[1] > acc[0] / acc[1] : f[0] / f[1] < acc[0] / acc[1]) ? f : acc));
const q = mk({
title: `Défi : la plus ${askMax ? 'grande' : 'petite'} fraction`,
statement: `Quelle est la plus ${askMax ? 'grande' : 'petite'} des fractions suivantes ?\n$$${list.map(f => F(f[0], f[1])).join(' \\; ; \\; ')}$$`,
hint1: `Écris toutes les fractions avec le dénominateur commun $${4 * b}$.`,
hint2: 'Avec le même dénominateur, la plus grande fraction est celle qui a le plus grand numérateur.',
solution: `Avec le dénominateur $${4 * b}$ : $${list.map(f => (f[1] === 4 * b ? F(f[0], f[1]) : `${F(f[0], f[1])} = ${F(f[0] * 4 * b / f[1], 4 * b)}`)).join(' \\; ; \\; ')}$.\nLa plus ${askMax ? 'grande' : 'petite'} est $${F(best[0], best[1])}$.`,
skill: 'Comparer',
_v: { k: '6N6.order', list, askMax }
});
return this._6mcq(q, `$${F(best[0], best[1])}$`, list.filter(f => f !== best).map(f => `$${F(f[0], f[1])}$`));
}
if (sub === 'between') {
const b = this.randInt(2, 12), a = this.randInt(1, 3 * b);
return mk({
title: 'Défi : intercaler une fraction',
statement: `Quel nombre entier faut-il écrire à la place de $\\square$ pour que :\n$$${F(a, b)} < ${F('\\square', 2 * b)} < ${F(a + 1, b)}$$`,
type: 'exact', answer: String(2 * a + 1),
hint1: `Écris les deux fractions encadrantes avec le dénominateur $${2 * b}$.`,
hint2: 'Rappel : on obtient une fraction égale en multipliant le numérateur et le dénominateur par un même nombre ; à dénominateur égal, on compare les numérateurs.',
solution: `Étape 1 : $${F(a, b)} = ${F(2 * a, 2 * b)}$ et $${F(a + 1, b)} = ${F(2 * a + 2, 2 * b)}$ (on multiplie par $2$).\nÉtape 2 : on veut $${F(2 * a, 2 * b)} < ${F('\\square', 2 * b)} < ${F(2 * a + 2, 2 * b)}$ : le nombre écrit à la place de $\\square$ doit être compris entre $${2 * a}$ et $${2 * a + 2}$.\nLe seul entier qui convient est $${2 * a + 1}$.`,
skill: 'Raisonner',
_v: { k: '6N6.between', a, b }
});
}
if (sub === 'from_mixed') {
let d, r;
do { d = this.randInt(2, 12); r = this.randInt(1, d - 1); } while (this.gcd(r, d) !== 1);
const e = this.randInt(1, 9);
return mk({
title: 'Défi : du nombre mixte à la fraction',
statement: `Écrire le nombre suivant sous la forme d'une seule fraction simplifiée au maximum :\n$$${e} + ${F(r, d)}$$`,
type: 'exact', answer: this._6fracAns(e * d + r, d), placeholder: 'Ex : 17/5',
hint1: `Écris l'entier $${e}$ sous la forme d'une fraction de dénominateur $${d}$.`,
hint2: 'Rappel : un entier s\'écrit comme une fraction de dénominateur choisi : le numérateur est l\'entier multiplié par ce dénominateur.',
solution: `Étape 1 : $${e} = ${F(`${e} \\times ${d}`, d)} = ${F(e * d, d)}$.\nÉtape 2 : $${F(e * d, d)} + ${F(r, d)} = ${F(`${e * d} + ${r}`, d)} = ${F(e * d + r, d)}$.\nDonc $${e} + ${F(r, d)} = ${F(e * d + r, d)}$ (on ne peut plus la simplifier).`,
_v: { k: '6N6.frommixed', e, r, d }
});
}
const b = this.randChoice([2, 4, 5, 10, 20, 25, 50]);
const a = this.randInt(1, b - 1);
return mk({
title: 'Défi : fraction et pourcentage',
statement: `Écrire la fraction $${F(a, b)}$ sous la forme d'un pourcentage.\n**Compléter : $${F(a, b)} = \\square \\, \\%$** (donner le nombre seul).`,
type: 'exact', answer: this._6ans(a * 100 / b),
hint1: 'Un pourcentage est une fraction de dénominateur $100$.',
hint2: 'Rappel : on obtient une fraction égale en multipliant le numérateur et le dénominateur par un même nombre : choisis celui qui transforme le dénominateur en 100.',
solution: `$$${F(a, b)} = ${F(`${a} \\times ${100 / b}`, `${b} \\times ${100 / b}`)} = ${F(a * 100 / b, 100)} = ${a * 100 / b} \\, \\%$$`,
_v: { k: '6N6.percent', a, b }
});
}
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N6'];
const REG = G._6X_reg = G._6X_reg || {};
for (const id of IDS6) {
delete REG[id];
const orig = G['generate' + id];
if (typeof orig !== 'function') continue;
G['generate' + id] = function (tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
const s = REG[id] && REG[id][t];
if (!s || !s.fams.length) return orig.call(this, t, mastery);
const r = Math.random() * (s.w + s.fams.length);
if (r >= s.w) {
const q = s.fams[Math.floor(r - s.w)].call(this, mastery);
if (q) return q;
}
for (let i = 0; i < 40; i++) {
const q = orig.call(this, t, mastery);
if (!q || !q._v || !s.drop.has(q._v.k)) return q;
}
return s.fams[Math.floor(Math.random() * s.fams.length)].call(this, mastery);
};
}
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenerators._6X_add) return;
const G = window.MathsGenerators;
const F = (n, d) => `\\frac{${n}}{${d}}`;
const mk = (id, t, o) => {
const q = Object.assign({ chapterId: id, tier: t, skill: 'Calculer' }, o);
if (t === 4 && q.title && !/^Défi/.test(q.title)) q.title = `Défi : ${q.title}`;
if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12';
return q;
};
const simpTxt = (g, n, d) => {
const [a, b] = g.simplifyFraction(n, d);
return a === n ? '' : ` $= ${b === 1 ? a : F(a, b)}$ (fraction simplifiée)`;
};
const gridSvg = (g, r, c, set) => {
const s = 32; let inner = '';
for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) {
const k = i * c + j;
inner += `<rect x="${10 + j * s}" y="${10 + i * s}" width="${s}" height="${s}" fill="${set.has(k) ? 'rgba(59, 130, 246, 0.55)' : 'var(--bg-surface, #ffffff)'}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
}
return g._6svg(20 + c * s, 20 + r * s, inner, 300).replace('<svg ', `<svg role="img" aria-label="Rectangle partagé en ${r > 1 ? `${r} lignes de ${c}` : c} cases identiques, dont ${set.size} ${set.size > 1 ? 'coloriées' : 'coloriée'}." `);
};
G._6X_origWeight('6N6', 1, 5);
G._6X_add('6N6', 1, function () {
const [r, c] = this.randChoice([[2, 3], [2, 4], [3, 3], [2, 5], [3, 4], [1, 6], [1, 8], [2, 6], [1, 5], [3, 5]]);
const n = r * c, a = this.randInt(1, n - 1);
const set = new Set(this.shuffle([...Array(n).keys()]).slice(0, a));
return mk('6N6', 1, {
title: 'Fraction d\'une figure coloriée',
statement: `La figure ci-dessous est partagée en parts égales.\n${gridSvg(this, r, c, set)}**Quelle fraction de la figure est coloriée ?** Donner la réponse sous forme de fraction.`,
type: 'exact', answer: this._6fracAns(a, n), placeholder: 'Ex : 3/8',
hint1: 'Compte d\'abord le nombre total de parts égales, puis le nombre de parts coloriées.',
hint2: 'Dans une fraction, le dénominateur indique en combien de parts égales on partage l\'unité ; le numérateur indique combien de parts on prend.',
solution: `Étape 1 : la figure est partagée en $${r} \\times ${c} = ${n}$ parts égales (c'est le dénominateur).\nÉtape 2 : $${a}$ ${a > 1 ? 'parts sont coloriées' : 'part est coloriée'} (c'est le numérateur).\nLa partie coloriée représente $${F(a, n)}$ de la figure${simpTxt(this, a, n)}.`,
skill: 'Représenter',
_v: { k: '6N6.shaded', r, c, a }
});
});
G._6X_origWeight('6N6', 2, 4);
G._6X_add('6N6', 2, function () {
const d = this.randChoice([2, 4, 5, 20, 25, 50]);
let n; do { n = this.randInt(1, 3 * d); } while (n % d === 0);
const N = n * 100 / d, m = 100 / d;
return mk('6N6', 2, {
title: 'Du nombre décimal à la fraction',
statement: `Compléter l'égalité :\n$$${this._6tex(N / 100)} = ${F('\\square', d)}$$`,
type: 'exact', answer: String(n), placeholder: 'Ex : 3',
hint1: 'Écris d\'abord le nombre décimal sous la forme d\'une fraction de dénominateur 100.',
hint2: 'On obtient une fraction égale en divisant (ou multipliant) le numérateur et le dénominateur par un même nombre non nul.',
solution: `Étape 1 : ${N % 10 === 0 ? `on écrit le nombre avec deux chiffres après la virgule : $${this._6tex(N / 100)} = ${this._6tex(N / 100)}0 = ${F(N, 100)}$ (le $0$ ajouté est au rang des centièmes).` : `$${this._6tex(N / 100)} = ${F(N, 100)}$ (le dernier chiffre est au rang des centièmes).`}\nÉtape 2 : $100 \\div ${d} = ${m}$, donc on divise aussi le numérateur par $${m}$ : $${N} \\div ${m} = ${n}$.\nAinsi $${this._6tex(N / 100)} = ${F(n, d)}$ : le nombre manquant est $${n}$.`,
skill: 'Représenter',
_v: { k: '6N6.dec2frac', N, d }
});
});
G._6X_add('6N6', 2, function () {
if (Math.random() < 0.2) {
const [rang, ans, suivant, chiffre, p] = this.randChoice([['dixième', '3,1', 'des centièmes', 4, 10], ['centième', '3,14', 'des millièmes', 1, 100], ['millième', '3,142', 'des dix-millièmes', 5, 1000]]);
return mk('6N6', 2, {
title: 'Arrondir le nombre π',
statement: `Le nombre $\\pi$ n'est pas un nombre décimal : il a une infinité de décimales, et il commence par $3{,}14159\\ldots$\n**Donner l'arrondi de $\\pi$ au ${rang}.**`,
type: 'exact', answer: ans, placeholder: 'Ex : 3,1',
hint1: 'Pour arrondir, regarde le chiffre juste après le rang demandé.',
hint2: `Ici, il faut lire le chiffre ${suivant} de $3{,}14159\\ldots$`,
solution: `Le chiffre ${suivant} est $${chiffre}$ : ${chiffre >= 5 ? 'on prend la valeur supérieure' : 'on garde la valeur inférieure'}.\nDonc $\\pi \\approx ${ans.replace(',', '{,}')}$ (arrondi au ${rang}).`,
skill: 'Calculer',
_v: { k: '6N6.arrpi', p }
});
}
let a, b;
do { b = this.randChoice([3, 6, 7, 9, 11]); a = this.randInt(1, 12 * b); } while (a % b === 0 || (b === 6 && a % 3 === 0));
const [rang, p] = this.randChoice([['dixième', 10], ['centième', 100]]);
const debut = (Math.floor(a / b * 10000) / 10000).toFixed(4).replace('.', '{,}');
const chiffre = Math.floor(a / b * p * 10) % 10;
const r = this._6r(Math.round(a / b * p) / p);
return mk('6N6', 2, {
title: 'Arrondir un quotient non décimal',
statement: `Le nombre $${F(a, b)}$ n'est pas un nombre décimal : la division de $${a}$ par $${b}$ ne s'arrête jamais.\n**Donner l'arrondi de $${F(a, b)}$ au ${rang}.**`,
type: 'exact', answer: this._6ans(r), placeholder: 'Ex : 0,33',
hint1: 'Pose la division sur quelques décimales, puis regarde le chiffre juste après le rang demandé.',
hint2: `Repère dans ta division le chiffre juste après le rang des ${rang}s : il indique si tu gardes la valeur inférieure ou si tu prends la valeur supérieure.`,
solution: `Étape 1 : $${a} \\div ${b} = ${debut}\\ldots$\nÉtape 2 : le chiffre juste après le rang des ${rang}s est $${chiffre}$, donc on ${chiffre >= 5 ? 'prend la valeur supérieure' : 'garde la valeur inférieure'}.\nConclusion : $${F(a, b)} \\approx ${this._6tex(r)}$ (arrondi au ${rang}).`,
skill: 'Calculer',
_v: { k: '6N6.arrq', a, b, p }
});
});
G._6X_origWeight('6N6', 3, 3);
G._6X_add('6N6', 3, function () {
const d = this.randInt(3, 12), k = this.randInt(1, 6), below = Math.random() < 0.5;
const ans = below ? k * d - 1 : k * d + 1;
return mk('6N6', 3, {
title: 'Comparer une fraction à un entier',
statement: `Quel est le **${below ? 'plus grand' : 'plus petit'}** nombre entier que l'on peut écrire à la place de $\\square$ pour que :\n$$${F('\\square', d)} ${below ? '<' : '>'} ${k}$$`,
type: 'exact', answer: String(ans),
hint1: `Écris l'entier $${k}$ sous la forme d'une fraction de dénominateur $${d}$.`,
hint2: 'Deux fractions de même dénominateur sont rangées dans le même ordre que leurs numérateurs.',
solution: `Étape 1 : $${k} = ${F(k * d, d)}$.\nÉtape 2 : on veut $${F('\\square', d)} ${below ? '<' : '>'} ${F(k * d, d)}$ : le nombre écrit à la place de $\\square$ doit être ${below ? 'plus petit' : 'plus grand'} que $${k * d}$.\nLe ${below ? 'plus grand' : 'plus petit'} entier qui convient est $${ans}$.`,
skill: 'Comparer',
_v: { k: '6N6.maxnum', d, kk: k, below }
});
});
G._6X_add('6N6', 3, function () {
let a, b; do { b = this.randInt(2, 8); a = this.randInt(1, 2 * b); } while (this.gcd(a, b) !== 1 || a === b);
const m = this.randInt(1, 4), x = a * m;
return mk('6N6', 3, {
title: 'Retrouver la longueur de l\'unité',
statement: `Sur une demi-droite graduée d'origine O, le point A a pour abscisse $${F(a, b)}$.\nSur le dessin, la longueur OA mesure $${x}$ cm.\n**Quelle est la longueur de l'unité (de O au point d'abscisse 1), en cm ?**`,
type: 'exact', answer: String(b * m), placeholder: 'Ex : 6',
hint1: `$${F(a, b)}$, c'est $${a}$ fois $${F(1, b)}$ : cherche d'abord la longueur qui correspond à $${F(1, b)}$.`,
hint2: `L'unité est partagée en $${b}$ parts égales de longueur $${F(1, b)}$ d'unité.`,
solution: `Étape 1 : $${F(a, b)}$ de l'unité mesure $${x}$ cm, donc $${F(1, b)}$ de l'unité mesure $${x} \\div ${a} = ${m}$ cm.\nÉtape 2 : l'unité contient $${b}$ fois $${F(1, b)}$ : $${b} \\times ${m} = ${b * m}$ cm.\nL'unité mesure $${b * m}$ cm.`,
skill: 'Représenter',
_v: { k: '6N6.unitlen', a, b, x }
});
});
G._6X_origWeight('6N6', 4, 4);
G._6X_add('6N6', 4, function () {
const notDec = (n, d) => { let m = this.simplifyFraction(n, d)[1]; while (m % 2 === 0) m /= 2; while (m % 5 === 0) m /= 5; return m !== 1; };
let a, b; do { b = this.randChoice([3, 6, 7, 9, 11, 12]); a = this.randInt(1, 5 * b); } while (!notDec(a, b));
const r = Math.round(a / b * 10) / 10;
const h = Math.floor(a * 1000 / b) / 1000;
const cent = Math.floor(a * 100 / b) % 10;
return mk('6N6', 4, {
title: 'Arrondir le quotient d\'une fraction',
statement: `Le nombre $${F(a, b)}$ n'est pas un nombre décimal.\n**Donner son arrondi au dixième.**`,
type: 'exact', answer: this._6ans(r), placeholder: 'Ex : 2,3',
hint1: `$${F(a, b)}$ est le quotient de $${a}$ par $${b}$ : pose la division décimale jusqu'au chiffre des centièmes.`,
hint2: 'Pour arrondir au dixième, on regarde le chiffre des centièmes : de 0 à 4, on garde le chiffre des dixièmes ; de 5 à 9, on l\'augmente de 1.',
solution: `Étape 1 : la division de $${a}$ par $${b}$ donne $${F(a, b)} = ${this._6tex(h)}\\ldots$\nÉtape 2 : le chiffre des centièmes est $${cent}$, ${cent >= 5 ? 'on augmente donc le chiffre des dixièmes de 1' : 'on garde donc le chiffre des dixièmes'}.\nL'arrondi au dixième de $${F(a, b)}$ est $${this._6tex(r)}$.`,
skill: 'Calculer',
_v: { k: '6N6.round10', a, b }
});
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6N6() {
const [d, r, v] = pick([[2, 1, 5], [4, 1, 25], [4, 3, 75], [5, 1, 2], [5, 2, 4], [5, 3, 6]]);
const e = rnd(2, 9), n = e * d + r;
const faux = v === d ? `${r}` : `${d}`;
return {
type: 'relations', sujet: 'de la fraction au décimal', intro: `${nom()} cherche l'écriture décimale de $${fr(n, d)}$.`, fausse: 3,
lignes: [`$${fr(n, d)} = ${fr(e * d, d)} + ${fr(r, d)}$`, `$${fr(n, d)} = ${e} + ${fr(r, d)}$`, `$${fr(n, d)} = ${e}{,}${faux}$`],
pourquoi: `$${fr(r, d)}$, c'est $${r} \\div ${d} = 0{,}${v}$. Le dénominateur ne se place pas après la virgule.`,
correction: `$${fr(n, d)} = ${e} + 0{,}${v} = ${e}{,}${v}$.`,
demande: `Quelle est l'écriture décimale de $${fr(n, d)}$ ?`, reponse: `${e},${v}`, cible: `${n}/${d}`,
indice: 'Pense à la fraction comme à une division.', indice2: 'Multiplie chaque résultat décimal proposé par le dénominateur : retrouves-tu le numérateur ?'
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
const prenoms = G.atelier.prenoms;
const nb = G.atelier.nb;
const frac = G.atelier.frac;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const tableau = G.atelier.tableau;
const C = G.atelierFigures.C;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const ligne = G.atelierFigures.ligne;
const fleche = G.atelierFigures.fleche;
const point = G.atelierFigures.point;
const range = (n) => [...Array(n).keys()];
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const somme = (l) => l.reduce((s, x) => s + x, 0);
const teinte = (on) => ({ fond: on ? C.bleu : undefined, f: 0.45, w: 1.5 });
const DEMI = '$\\dfrac{1}{2}$';
const JUSTE = 'La valeur est juste. Écris-la maintenant avec **une seule** fraction.';
const colle = (n, d) => new RegExp(`^\\s*${Math.floor(n / d)}\\s+(?:et\\s+)?${n % d}\\s*/\\s*${d}\\s*$`, 'i');
const enMixte = (n, d, m = JUSTE) => n > d && n % d > 0 && { a: [`${Math.floor(n / d)} + ${n % d}/${d}`, colle(n, d)], m };
const decoupe = (x, y, { p, on, deux }) => {
const m = deux ? p.length / 2 : p.length, S = deux ? m : somme(p); let u = 0;
return p.map((v, i) => { if (i === m) u = 0; const l = 140 * v / S, s = rect(x + u, y + (i >= m ? 28 : 0), l, deux ? 28 : 56, teinte(on.includes(i))); u += l; return s; }).join('');
};
const cahier = range(10).map((i) => L(0, 17 * i, 270, 17 * i, { c: C.gris, w: 1 }) + T(-14, 17 * i + 5, i + 1, { t: 14, c: C.gris })).join('');
const saut = (x, y, s) => ligne(range(13).map((i) => [x + (y - x) * i / 12, -6 - 20 * Math.sin(Math.PI * i / 12)]), { c: C.bleu, w: 1.8 }) + T((x + y) / 2, -32, s, { t: 13, c: C.bleu });
const PARTAGES = [['Au goûter', 'enfants', 'une galette'], ['Au refuge', 'randonneurs', 'une crêpe'], ['Après le match', 'joueurs', 'une pizza'], ['Au pique-nique', 'cousins', 'un sandwich'],
['À la récréation', 'amis', 'une barre de céréales'], ['En arts plastiques', 'élèves', 'une plaque d\'argile']];
const RESTES = [
[0, 3, 9, 'On verse # L de jus de pomme dans @ bidons, à parts égales. **Combien de litres y a-t-il dans chaque bidon ?**', 'Il y a # L de jus dans chaque bidon.', 'Le jus', 'L'],
[0, 3, 9, 'On coupe un ruban de # m en @ morceaux de même longueur. **Combien de mètres mesure chaque morceau ?**', 'Chaque morceau mesure # m.', 'Le ruban', 'm'],
[1, 5, 9, 'Une fleuriste a # roses. Elle prépare des bouquets de @ roses. **Combien de bouquets complets peut-elle faire ?**', 'Elle peut faire # bouquets complets.', 'bouquet', 'rose', 'un'],
[1, 4, 9, 'Un jardinier a # salades à planter. Il fait des rangées de @ salades. **Combien de rangées complètes obtient-il ?**', 'Il obtient # rangées complètes.', 'rangée', 'salade', 'une'],
[2, 4, 8, '# élèves traversent un lac en barque, tous en même temps. Une barque a @ places. **Combien de barques faut-il au minimum ?**', 'Il faut au minimum # barques.', 'barque', 'élève', 'une', 'sur la rive'],
[2, 5, 9, 'On range # livres dans des cartons. Un carton contient au plus @ livres. **Combien de cartons faut-il au minimum ?**', 'Il faut au minimum # cartons.', 'carton', 'livre', 'un', 'sans carton']
];
const MOTS = [['CARTE', 'TRACE', 'ECART'], ['SIGNE', 'SINGE'], ['CHIEN', 'NICHE', 'CHINE'], ['LOUPE', 'POULE'], ['MAIRE', 'AIMER'], ['MONDE', 'DEMON'], ['ECRAN', 'CRANE', 'NACRE', 'ANCRE'], ['CANOE', 'OCEAN']];
const PAIRES = [[1, 5, 3, 5], [2, 7, 5, 7], [3, 8, 7, 8], [1, 4, 1, 2], [1, 3, 5, 6], [3, 8, 1, 2], [2, 3, 5, 6], [2, 5, 7, 10], [1, 3, 4, 9], [1, 5, 1, 3], [2, 7, 2, 5], [3, 8, 3, 5]];
const pourquoi = ([a, b, c, d]) => (b === d ? `même dénominateur, et $${a} < ${c}$` : a === c ? 'même numérateur : le plus grand dénominateur donne les plus petites parts'
: d % b ? `$${frac(c, d)} = ${frac(c * b / d, b)}$` : `$${frac(a, b)} = ${frac(a * d / b, d)}$`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_6N6(q, o) {
const s = q.statement, F = o.fractions(s), [a, b] = F[0] || [], N = o.nombres(s), x = (n, d) => o.fraction(n, d), v = (y) => o.decimal(y);
const symbole = '$<$ $>$ $=$'.split(' ');
switch (q.title) {
case 'La fraction comme quotient': case 'La fraction, un quotient': {
const [k, r] = N;
return [{ a: x(k, r), m: `Vérifie en multipliant par $${k}$ : on ne retrouve pas $${r}$. Le nombre que l'on veut obtenir s'écrit en haut.` },
{ a: String(k * r), m: `Tu as multiplié $${k}$ par $${r}$. Ici, on connaît déjà le résultat de la multiplication : on cherche le nombre qui manque.` },
r > k && { a: String(r - k), m: `C'est le nombre à **ajouter** à $${k}$ pour obtenir $${r}$. Ici, il faut **multiplier** $${k}$.` }, enMixte(r, k)].filter(Boolean);
}
case 'Vocabulaire : numérateur et dénominateur': return /son numérateur/.test(s)
? [{ a: String(b), m: 'Tu as donné le nombre du bas : il dit en combien de parts on coupe. Le numérateur compte les parts que l\'on prend.' }]
: [{ a: String(a), m: 'Tu as donné le nombre du haut : il compte les parts que l\'on prend. Le dénominateur dit en combien de parts on coupe.' }];
case 'Écriture décimale d\'une fraction': { const rang = ['dixième', 'centième', 'millième'][String(a).length - 1]; return [{ a: `${a},${b}`, m: `La virgule ne remplace pas la barre de fraction. La barre indique une division : celle de $${a}$ par $${b}$.` },
{ a: v(b / a), m: `Tu as divisé $${b}$ par $${a}$. On divise le nombre du haut par celui du bas.` }, Number(`0.${a}`) !== a / b && { a: `0,${a}`, m: `$0{,}${a}$, c'est $${a}$ ${pl(a, rang)}. Ici, l'unité est coupée en $${b}$ : ce ne sont pas des ${rang}s.` }].filter(Boolean); }
case 'Comparer une fraction à 1': return [{ a: a === b ? symbole.slice(0, 2) : symbole[a < b ? 1 : 0], m: `Pour faire $1$, il faut $${b}$ parts. Combien le numérateur en donne-t-il ?` },
{ a: symbole[2], m: 'Une fraction est égale à $1$ quand son numérateur et son dénominateur sont le même nombre.' }];
case 'Fraction d\'une figure coloriée': {
const c = (s.match(/59, 130, 246/g) || []).length, n = (s.match(/<rect/g) || []).length;
return [n - c > 1 && { a: x(c, n - c), m: 'Tu as comparé les parts coloriées aux autres. Le dénominateur compte **toutes** les parts de la figure.' }, { a: x(n - c, n), m: 'C\'est la fraction qui n\'est **pas** coloriée. Relis la question.' },
{ a: String(c), m: 'C\'est le nombre de parts coloriées. Il manque le nombre total de parts, en bas de la fraction.' }].filter(Boolean);
}
case 'Fraction d\'un partage': { const [n, c] = N; return [{ a: `${n}/${c}`, m: 'Tu as échangé le haut et le bas. En bas, on écrit en combien de parts on a tout partagé.' },
{ a: `${c}/${n - c}`, m: 'En bas, tu as mis les parts qui restent. Le dénominateur compte **toutes** les parts, prises ou non.' }, { a: `${n - c}/${n}`, m: 'C\'est la fraction qui **reste**. On demande celle qui a été prise.' }]; }
case 'Fractions égales': case 'Compléter une égalité de fractions': {
const haut = /\\frac\{(?:\\square|\\ldots)\}/.test(s), t = N[2], u = haut ? b : a, w = haut ? a : b, k = t / u;
return [{ a: String(w + t - u), m: `Tu as **ajouté** $${t - u}$ en haut et en bas. Pour garder une fraction égale, on **multiplie** les deux nombres par le même nombre.` },
{ a: String(k), m: `C'est le nombre par lequel on multiplie. Il reste à l'appliquer ${haut ? 'au numérateur' : 'au dénominateur'}, $${w}$.` },
{ a: String(w), m: `Tu as recopié $${w}$. Les parts ne sont plus de la même taille : il faut donc changer aussi ce nombre.` }];
}
case 'Repérer une fraction sur une demi-droite graduée': {
const [n, d] = q.answer.split('/').map(Number), e = Math.floor(n / d), tout = x(n, 3 * d);
return [{ a: tout, m: e && tout === x(n - e * d, d) ? 'Regarde en combien de parts est coupée **une** unité, de $0$ à $1$. Puis compte toutes les parts depuis l\'origine, $0$.'
: 'Tu as compté les parts de $0$ à $3$. Le dénominateur est le nombre de parts dans **une** unité, de $0$ à $1$.' }, { a: String(n), m: 'Tu as compté les graduations depuis $0$. Combien vaut une seule graduation ?' },
{ a: x(n + 1, d), m: 'Tu as sans doute compté le trait du $0$. Compte plutôt les pas, d\'un trait au suivant.' }, e && { a: x(n - e * d, d), m: `Tu as compté à partir de $${e}$. L'abscisse se compte à partir de l'origine, $0$.` }, enMixte(n, d)].filter(Boolean);
}
case 'Lire une abscisse fractionnaire': return [{ a: '5/7', m: 'Tu as échangé le haut et le bas. En bas, on écrit en combien de parts l\'unité est partagée.' }, { a: '7,5', m: 'La virgule ne remplace pas la barre de fraction. $A$ est à $7$ pas de $0$ : que vaut un pas ?' },
{ a: '1/7', m: 'L\'unité est partagée en $5$, pas en $7$. Le nombre $7$ compte les pas depuis l\'origine.' }];
case 'Nature du nombre représenté par une fraction': return [
{ a: 'Un nombre entier', m: `Le quotient n'est entier que si $${a}$ est dans la table de $${b}$. Cherche le reste de la division.` },
{ a: 'Un nombre décimal non entier', m: a % b ? `Pose la division de $${a}$ par $${b}$ et continue après la virgule. S'arrête-t-elle, ou les mêmes restes reviennent-ils ?` : `Pose la division de $${a}$ par $${b}$ : y a-t-il un reste ?` },
{ a: 'Un nombre non décimal', m: `Pose la division de $${a}$ par $${b}$ en entier. Elle finit par tomber juste, avec ou sans virgule.` }];
case 'Simplifier une fraction': { const g = o.pgcd(a, b); return [{ a: `${a / g}/${b}`, m: 'Tu as divisé seulement le numérateur. On divise le haut **et** le bas par le même nombre.' }, { a: `${a}/${b / g}`, m: 'Tu as divisé seulement le dénominateur. On divise le haut **et** le bas par le même nombre.' }, enMixte(a / g, b / g)].filter(Boolean); }
case 'Du nombre décimal à la fraction': { const [y, d] = N, c = Math.round(y * 100); return [{ a: String(c), m: `Avec $${c}$ en haut, il faudrait $100$ en bas. Ici, le dénominateur est $${d}$ : cherche une fraction égale.` },
c % 10 === 0 && { a: String(c / 10), m: `Avec $${c / 10}$ en haut, il faudrait $10$ en bas. Ici, le dénominateur est $${d}$ : cherche une fraction égale.` }].filter(Boolean); }
case 'Arrondir un quotient non décimal': case 'Défi : Arrondir le quotient d\'une fraction': case 'Arrondir le nombre π': {
const y = b ? a / b : Math.PI, p = /au millième/.test(s) ? 3 : /au centième/.test(s) ? 2 : 1, coupe = Math.floor(y * 10 ** p) / 10 ** p;
return [coupe !== +y.toFixed(p) && { a: v(coupe), m: 'Tu as coupé le nombre à cet endroit. Regarde le chiffre suivant : à partir de $5$, on prend la valeur supérieure.' },
...[p - 1, p + 1].map((k) => ({ a: v(+y.toFixed(k)), m: `Tu as arrondi ${['à l\'unité', 'au dixième', 'au centième', 'au millième', 'au dix-millième'][k]}. Relis l'énoncé : quel rang demande-t-on ?` }))].filter(Boolean);
}
case 'Trouver l\'erreur : de la fraction au décimal': return [{ a: ['1', '2'], m: 'Cette ligne est juste : la fraction a été coupée en une partie entière et une fraction plus petite que $1$. Continue la lecture.' }];
case 'Corriger l\'erreur : de la fraction au décimal': { const e = Math.floor(a / b), r = a - e * b; return [{ a: [`${e},${b}`, `${e},${r}`], m: `Ce qui suit la virgule ne se recopie pas : on le trouve en divisant $${r}$ par $${b}$.` }, { a: `${a},${b}`, m: 'La virgule ne remplace pas la barre de fraction, qui indique une division.' }]; }
case 'Écrire une fraction sous forme de nombre mixte': {
const e = Math.floor(a / b), r = a % b, m = (y, n, d) => `$${y} + \\frac{${n}}{${d}}$`;
return [{ a: m(e + 1, r, b), m: `La partie entière est trop grande : $${e + 1}$ unités, c'est déjà $${(e + 1) * b}$ parts, et on n'en a que $${a}$.` },
{ a: m(e, b - r, b), m: 'La partie entière est juste. Mais tu as pris les parts qui **manquent** pour finir l\'unité suivante, et non celles qui restent.' },
{ a: m(r, e, b), m: 'Tu as échangé le quotient et le reste. Le quotient compte les unités entières ; le reste compte les parts en plus.' },
{ a: m(e - 1, r, b), m: 'La partie entière est trop petite : avec les parts qui restent, on peut encore former une unité.' }];
}
case 'Comparer deux fractions': {
const [c, d] = F[1], rang = (z) => (z < 0 ? 0 : z > 0 ? 1 : 2);
return symbole.map((t, i) => i !== rang(a * d - c * b) && { a: t, m: a === c ? 'Les numérateurs sont égaux : compare la taille des parts. Une unité coupée en plus de parts donne des parts plus petites.'
: i === rang(a - c) ? 'C\'est l\'ordre des numérateurs, mais les parts n\'ont pas la même taille. Écris les deux fractions avec le même dénominateur.'
: `Écris les deux fractions avec le dénominateur $${Math.max(b, d)}$, puis compare les numérateurs.` }).filter(Boolean);
}
case 'Encadrer une fraction entre deux entiers': return [{ a: String(Math.floor(a / b) + 1), m: 'C\'est l\'entier placé juste **après** la fraction. On demande le plus petit des deux.' },
{ a: String(a % b), m: `C'est le reste de la division de $${a}$ par $${b}$. Combien d'unités entières peut-on former avec $${a}$ parts ?` }, { a: v(a / b), m: 'C\'est la valeur de la fraction elle-même. On demande un nombre entier.' }];
case 'Retrouver la longueur de l\'unité': { const y = N[N.length - 2]; return [{ a: v(y / a), m: 'Tu as trouvé la longueur d\'**une** part. L\'unité en contient plusieurs : regarde le dénominateur de l\'abscisse.' },
{ a: v(y * a / b), m: `Tu as pris $${frac(a, b)}$ de $${y}$ cm. Mais $${y}$ cm, c'est déjà $${frac(a, b)}$ de l'unité.` }, { a: v(y), m: `$${y}$ cm est la longueur OA. L'unité va de O au point d'abscisse $1$.` }]; }
case 'Comparer une fraction à un entier': { const k = N[N.length - 1], d = N[N.length - 2], bas = /plus grand\*\*/.test(s); return [{ a: String(k * d), m: `Avec $${k * d}$ en haut, la fraction est **égale** à $${k}$. On la veut strictement plus ${bas ? 'petite' : 'grande'}.` },
{ a: String(k * d + (bas ? 1 : -1)), m: `Avec ce nombre, la fraction est plus ${bas ? 'grande' : 'petite'} que $${k}$. Regarde le sens du symbole.` }, { a: String(k + (bas ? -1 : 1)), m: `Tu as comparé le numérateur à $${k}$. C'est la **fraction** qu'il faut comparer à $${k}$ : écris $${k}$ avec le dénominateur $${d}$.` }]; }
case 'Défi : intercaler une fraction': return [{ a: [String(a), String(a + 1)], m: `Le dénominateur a doublé : il est passé de $${b}$ à $${2 * b}$. Les numérateurs doivent donc changer aussi.` },
{ a: [String(2 * a), String(2 * a + 2)], m: 'Avec ce numérateur, la fraction est **égale** à l\'une des deux autres. On la veut strictement entre les deux.' }];
case 'Défi : fraction et pourcentage': return [{ a: String(a), m: 'Tu as recopié le numérateur. Un pourcentage compte des parts sur $100$ : cherche une fraction égale.' },
{ a: String(a + 100 - b), m: 'Tu as **ajouté** le même nombre en haut et en bas. Pour garder une fraction égale, il faut multiplier.' }, { a: v(100 / b), m: 'C\'est le nombre qui fait passer le dénominateur à $100$. Il faut aussi multiplier le numérateur.' }];
case 'Défi : du nombre mixte à la fraction': { const e = N[0]; return [{ a: x(e + a, b), m: `Tu as ajouté $${e}$ au numérateur. Mais une seule unité contient déjà $${b}$ parts de $${frac(1, b)}$.` },
e > 1 && { a: x(e * a, b), m: `Tu as multiplié $${e}$ par la fraction. Le signe est un $+$ : écris d'abord $${e}$ sous la forme d'une fraction.` }, { a: String(e), m: `C'est la partie entière seule. Il reste à lui ajouter $${frac(a, b)}$.` },
{ a: x(a, b), m: `C'est la fraction seule. Il faut aussi compter la partie entière, $${e}$.` }, enMixte(e * b + a, b, `C'est le nombre de l'énoncé. On le veut avec **une seule** fraction : écris d'abord $${e}$ sous la forme d'une fraction.`)].filter(Boolean); }
case 'Défi : la plus petite fraction': case 'Défi : la plus grande fraction': {
const D = Math.max(...F.map((f) => f[1])), grand = /grande/.test(q.title), bout = (l) => (grand ? Math.max : Math.min)(...l), h = bout(F.map((f) => f[0]));
return F.map(([n, d]) => n / d !== bout(F.map((f) => f[0] / f[1])) && { a: `${n}/${d}`, m: n === h
? `C'est le plus ${grand ? 'grand' : 'petit'} numérateur, mais les parts n'ont pas la même taille. Écris toutes les fractions avec le dénominateur $${D}$.`
: `Écris toutes les fractions avec le même dénominateur, $${D}$ : on peut alors comparer les numérateurs.` }).filter(Boolean);
}
case 'Défi : Le plus grand nombre': return [{ a: ['7/3', '11/6'], m: 'Un grand numérateur ne suffit pas : les parts n\'ont pas la même taille. Écris tous les nombres en sixièmes.' },
{ a: '$2 + \\frac{1}{6}$', m: 'Ce nombre dépasse $2$ de très peu. Écris les autres sous la même forme, un entier plus une fraction.' }];
default: return [];
}
},
familles_6N6() {
return {
1: [
() => {
const [k, n] = pick([[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 6]]), un = (m) => Array(m).fill(1), f = `$${frac(k, n)}$`;
const pris = tire(range(n), k), p = cherche(() => range(n).map(() => rnd(1, 4)), (l) => Math.abs(somme(pris.map((i) => l[i])) / somme(l) - k / n) > 0.1);
const R = melange([
{ p: un(n), on: tire(range(n), k), deux: n % 2 === 0 && rnd(0, 1) === 1, dit: `${n} parts égales` },
{ p, on: pris, dit: `${n} parts de tailles différentes`, m: `Il y a bien $${n}$ parts, mais elles n'ont pas la même taille. On ne peut pas les compter.`, c: 'les parts ne sont pas égales' },
{ p: un(n + k), on: tire(range(n + k), k), dit: `${n + k} parts égales`, m: `Il y a $${k}$ ${pl(k, 'part coloriée', 'parts coloriées')} et $${n}$ non coloriées. Le dénominateur doit compter **toutes** les parts.`, c: `$${k}$ sur $${n + k}$, soit $${frac(k, n + k)}$` },
{ p: un(n), on: tire(range(n), n - k), dit: `${n} parts égales`, m: `Ici, ${f}, c'est la partie **non** coloriée. On cherche le rectangle où c'est la partie coloriée.`, c: `$${n - k}$ sur $${n}$, soit $${frac(n - k, n)}$` }
]).map((r, i) => Object.assign(r, { nom: `rectangle ${i + 1}` })), bon = `Le ${R.find((r) => !r.m).nom}`, autres = R.filter((r) => r.m);
const F = fig(`Quatre rectangles de même taille. ${R.map((r) => `Le ${r.nom} a ${r.dit}, dont ${r.on.length} ${pl(r.on.length, 'coloriée', 'coloriées')}`).join('. ')}.`,
R.map((r, i) => { const X = 164 * (i % 2), Y = 92 * (i >> 1); return T(X + 70, Y - 8, i + 1, { g: 700 }) + decoupe(X, Y, r); }).join(''));
return qcm({
title: 'Une figure bien partagée', skill: 'Représenter', statement: `Ces quatre rectangles ont la même taille.${F}**Dans lequel a-t-on colorié exactement ${f} ?**`,
bon, faux: autres.map((r) => [`Le ${r.nom}`, r.m]),
hint1: 'Une fraction compte des parts **égales**. Regarde d\'abord la taille des parts.', hint2: `Il faut $${n}$ parts égales **en tout**, coloriées ou non.`,
solution: `${bon} est partagé en $${n}$ parts égales, et $${k}$ ${pl(k, 'est coloriée', 'sont coloriées')} : c'est bien ${f}.\n\nDans les autres :\n${autres.map((r) => `• le ${r.nom} : ${r.c}.`).join('\n')}`
});
},
() => {
const [b, m] = cherche(() => [rnd(3, 8, [7]), rnd(2, 3)], (t) => t[0] * t[1] <= 18), a = cherche(() => rnd((m - 1) * b + 1, m * b - 1), (y) => pgcd(y, b) === 1), r = a - (m - 1) * b;
const F = fig(`${m} bandes de même longueur, chacune partagée en ${b} parts égales. Toutes sont entièrement coloriées, sauf la dernière : ${r} ${pl(r, 'part coloriée', 'parts coloriées')}.`,
range(m).map((i) => range(b).map((j) => rect(240 * j / b, 40 * i, 240 / b, 30, teinte(i * b + j < a))).join('') + T(252, 40 * i + 20, '1 unité', { a: 'start', t: 13, c: C.gris })).join(''));
return exo({
title: 'Plus d\'une unité coloriée', skill: 'Représenter', statement: `Une bande entière représente **une unité**.${F}**Quelle fraction représente toute la partie coloriée ?** *Écrire une seule fraction.*`,
answer: rep(a, b), hint1: 'En combien de parts égales **une seule** bande est-elle coupée ?', hint2: `Une part vaut $${frac(1, b)}$. Compte les parts coloriées de toutes les bandes.`,
solution: `Une bande est coupée en $${b}$ parts égales : une part vaut $${frac(1, b)}$.\n\nOn compte les parts coloriées : $${[...Array(m - 1).fill(b), r].join(' + ')} = ${a}$.\n\nLa partie coloriée représente $${frac(a, b)}$. C'est plus grand que $1$, car on a colorié plus d'une bande.`,
fautes: [{ a: rep(a, m * b), m: `Tu as compté les $${m * b}$ parts dessinées. Mais l'unité est **une seule** bande : en combien de parts est-elle coupée ?` },
{ a: rep(r, b), m: 'Tu as compté seulement la dernière bande. Les bandes entièrement coloriées comptent aussi.' }, { a: String(a), m: 'C\'est le nombre de parts coloriées. Une part ne vaut pas une unité : quelle fraction vaut-elle ?' }, enMixte(a, b)]
});
},
() => {
const [ou, gens, seul] = pick(PARTAGES), un = seul.replace(/^\S+ /, ''), des = un.replace(/^\S+/, '$&s'), [a, b] = cherche(() => [rnd(2, 9), rnd(3, 8)], ([i, j]) => pgcd(i, j) === 1 && i < 2 * j);
return exo({
title: 'La part de chacun', skill: 'Représenter', statement: `${ou}, $${b}$ ${gens} se partagent équitablement $${a}$ ${des} identiques.\n\n**Quelle fraction de ${un} chacun reçoit-il ?** *Écrire une seule fraction.*`,
answer: rep(a, b), hint1: 'Un partage équitable, c\'est une division. Qu\'est-ce qu\'on partage ? En combien de parts ?', hint2: `Imagine que l'on coupe chaque ${un} en $${b}$ parts égales. Chacun en prend une dans chaque ${un}.`,
solution: `On partage $${a}$ ${des} en $${b}$ parts égales : la part de chacun est le quotient de $${a}$ par $${b}$, soit $${frac(a, b)}$.\n\nOn peut le voir en coupant chaque ${un} en $${b}$ parts égales : chacun reçoit $${a}$ de ces parts.\n\nChacun reçoit $${frac(a, b)}$ de ${un}.\n\nContrôle : $${b} \\times ${frac(a, b)} = ${a}$.`,
fautes: [{ a: rep(b, a), m: `Tu as échangé les deux nombres. On écrit en haut ce qu'on partage, les ${des}, et en bas le nombre de parts.` }, { a: rep(1, b), m: `C'est la part de chacun quand on partage ${seul}. Ici, il y en a $${a}$ à partager.` }, enMixte(a, b)].filter(Boolean)
});
}
],
2: [
() => {
const n = rnd(3, 8), i = rnd(1, Math.min(3, 10 - n)), j = i + n, y = 17 * (i - 1), P = (k) => [40 + 24 * k, y + 17 * k], o = { c: C.bleu, g: 700, h: 1 };
const dessin = (dit, s) => fig(`Dix lignes parallèles régulièrement espacées, numérotées de 1 à 10. L'extrémité A d'un segment est sur la ligne ${i}. ${dit}`, cahier + s + point(P(0), C.bleu) + T(28, y + 5, 'A', o));
const F = dessin('La place de l\'extrémité B est à trouver.', L(40, y, 74, y + 24, { c: C.bleu, w: 3 }) + L(80, y + 28, 114, y + 52, { c: C.bleu, w: 3, d: '5 6' }));
const fini = dessin(`L'extrémité B est sur la ligne ${j}. Les lignes coupent ce segment en ${n} parts égales.`, L(...P(0), ...P(n), { c: C.bleu, w: 3 }) + range(n - 1).map((k) => point(P(k + 1), C.rouge)).join('') + point(P(n), C.bleu) + T(P(n)[0] + 12, P(n)[1] + 5, 'B', o));
return exo({
title: 'Partager avec un guide-âne', skill: 'Représenter', statement: `Les lignes de ce cahier sont régulièrement espacées. On veut s'en servir pour partager un segment $[AB]$ en $${n}$ parts égales. On a posé $A$ sur la ligne $${i}$.${F}**Sur quelle ligne faut-il poser $B$ ?** *Écrire son numéro.*`,
answer: String(j), hint1: 'Une part est le morceau du segment compris entre deux lignes voisines. Combien en faut-il ?', hint2: `De la ligne $${i}$ à la ligne $${i + 1}$, il y a une part. Continue jusqu'à $${n}$ parts.`,
solution: `Pour avoir $${n}$ parts égales, il faut $${n}$ intervalles entre les lignes.\n\nOn part de la ligne $${i}$ et on avance de $${n}$ lignes : $${i} + ${n} = ${j}$. On pose donc $B$ sur la ligne $${j}$.${fini}Les lignes coupent alors $[AB]$ en $${n}$ parts égales.`,
fautes: [{ a: String(j - 1), m: `Tu as sans doute compté $${n}$ **lignes**, celle de $A$ comprise. Ce sont les intervalles entre les lignes qui donnent les parts.` }, i > 1 && { a: String(n), m: 'Ce numéro conviendrait si $A$ était sur une ligne numérotée $0$. Regarde d\'où part le segment.' }].filter(Boolean)
});
},
() => {
const [a, b] = pick([[1, 2], [3, 2], [5, 2], [1, 4], [3, 4], [5, 4], [7, 4], [1, 5], [2, 5], [3, 5], [4, 5], [6, 5], [8, 5]]), f = frac(a, b), k = rnd(2, 6), j = rnd(2, 5), h = rnd(2, 4), e = Math.floor(a / b), n = rnd(2, 3);
const cas = (v, l) => tire(l.filter(Boolean), v ? n : 5 - n).map(([t, p]) => ({ t: `$${f} = ${t}$`, v, p })), quotient = `$${a} \\div ${b} = ${nb(a / b)}$`;
return cherche(() => multi({ titre: 'Des écritures du même nombre', competence: 'Raisonner', sujet: `Voici cinq égalités avec $${f}$ : certaines sont fausses.`, question: 'Quelles égalités sont vraies ?',
propositions: [...cas(true, [[`${a} \\div ${b}`, 'La barre de fraction indique une division.'], [nb(a / b), `On divise : ${quotient}.`], [frac(k * a, k * b), `On a multiplié le numérateur et le dénominateur par $${k}$.`],
e && [`${e} + ${frac(a - e * b, b)}`, `$${e}$, c'est $${frac(e * b, b)}$, et il reste $${frac(a - e * b, b)}$.`]]),
...cas(false, [[`${b} \\div ${a}`, 'On divise le nombre du haut par celui du bas, et non le contraire.'], [nb(a + b / 10), `La virgule ne remplace pas la barre : ${quotient}.`],
[frac(a + j, b + j), `On a **ajouté** $${j}$ en haut et en bas : cela change le nombre.`], [frac(h * a, b), `Seul le numérateur a été multiplié : ce nombre est $${h}$ fois plus grand.`]])],
indice: `$${f}$ est le résultat d'une division. Laquelle ?`, indice2: 'Une fraction ne change pas quand on **multiplie** le haut et le bas par le même nombre. Et quand on ajoute ?' }), (q) => q.answer !== 'ACD');
},
() => {
const [P, Q] = prenoms(2), objet = pick(['pizza', 'tarte', 'galette', 'pastèque']), plus = rnd(0, 1) === 1, meme = rnd(0, 2) > 0, mot = plus ? 'le plus' : 'le moins', [bon, autre] = plus ? [Q, P] : [P, Q];
const [p, r, m, n] = meme ? cherche(() => { const y = rnd(2, 5); return [y, pick([5, 6, 8, 10, 12]), y, pick([3, 4, 5, 6, 8])]; }, (t) => t[0] < t[3] && t[3] < t[1])
: pick([[1, 4, 4, 7], [2, 5, 4, 7], [2, 6, 5, 9], [3, 7, 5, 9], [3, 8, 7, 12], [4, 9, 7, 12]]);
const deux = melange([[P, p, r], [Q, m, n]]).map(([qui, x, y], i) => `${qui.nom} mange $${frac(x, y)}$ de la ${['première', 'deuxième'][i]}`), taille = `ses parts sont plus ${plus ? 'grandes' : 'petites'}.`, demi = 'Compare chaque fraction à la moitié';
return qcm({
title: 'Deux gourmands à départager', skill: 'Raisonner', statement: `Deux ${objet}s ont la même taille. ${deux.join(', ')}.\n\n**Qui en mange ${mot} ?**`,
bon: `${bon.nom} : ${meme ? taille : `c'est ${plus ? 'plus' : 'moins'} de la moitié.`}`,
faux: [meme ? [`${autre.nom} : $${plus ? r : n}$ est plus ${plus ? 'grand' : 'petit'} que $${plus ? n : r}$.`, 'Le dénominateur dit en combien de parts on coupe. Que devient la taille d\'une part quand on en coupe davantage ?']
: [`${autre.nom} : ${taille}`, `La taille des parts ne suffit pas : les nombres de parts sont différents aussi. ${demi}.`],
[`Personne : ${meme ? `$${p}$ parts d'un côté, $${p}$ parts de l'autre` : `il reste $${r - p}$ parts des deux côtés`}.`, 'Les parts n\'ont pas la même taille des deux côtés : les compter ne suffit pas.'],
['On ne peut pas savoir : les dénominateurs sont différents.', `On peut comparer sans dénominateur commun : regarde ${meme ? 'le nombre de parts, puis leur taille' : 'où se trouve la moitié'}.`]],
hint1: meme ? 'Combien de parts chacun mange-t-il ? Compare ensuite la taille des parts.' : `${demi} : est-ce plus, ou moins ?`,
hint2: meme ? `Imagine une ${objet} coupée en $${r}$, puis en $${n}$ : dans quel cas les parts sont-elles les plus grandes ?` : `Double chaque numérateur, puis compare avec le dénominateur : $2 \\times ${p}$ et $${r}$, puis $2 \\times ${m}$ et $${n}$.`,
solution: `${meme ? `Les deux mangent $${p}$ parts. Mais plus on coupe de parts, plus elles sont petites : $${frac(1, r)} < ${frac(1, n)}$.\n\nDonc $${frac(p, r)} < ${frac(m, n)}$`
                : `$2 \\times ${p} = ${2 * p}$, plus petit que $${r}$ : $${frac(p, r)}$, c'est moins de la moitié.\n\n$2 \\times ${m} = ${2 * m}$, plus grand que $${n}$ : $${frac(m, n)}$, c'est plus de la moitié.\n\nDonc $${frac(p, r)} < \\dfrac{1}{2} < ${frac(m, n)}$`} : c'est ${bon.nom} qui en mange ${mot}.`
});
}
],
3: [
() => {
const [b, N] = cherche(() => [rnd(3, 6), rnd(2, 3)], (t) => t[0] * t[1] <= 15), n = b * N, a = cherche(() => rnd(2, n - 1), (y) => pgcd(y, b) === 1), u = 290 / (n + 2);
const F = fig(`Demi-droite graduée d'origine 0, aux graduations régulières. Le nombre ${N} est écrit sous la ${n}e graduation après 0. Le point A est sur la ${a}e graduation après 0. Aucun autre nombre n'est écrit.`,
fleche([0, 0], [312, 0]) + range(n + 3).map((i) => L(u * i, -5, u * i, 5, { w: 1.4 })).join('') + T(0, 24, '0') + T(u * n, 24, N) + point([u * a, 0], C.rouge) + T(u * a, -13, 'A', { c: C.rouge, g: 700 }));
return exo({
title: 'Une demi-droite où le 1 est caché', skill: 'Représenter', statement: `Les graduations sont régulières, mais le nombre $1$ n'est pas écrit.${F}**Quelle est l'abscisse du point $A$ ?** *Donner la réponse sous la forme d'une seule fraction.*`,
answer: rep(a, b), hint1: 'Cherche d\'abord où se trouve le nombre $1$.', hint2: `De $0$ à $${N}$, on avance de $${n}$ graduations. Combien y en a-t-il de $0$ à $1$ ?`,
solution: `De $0$ à $${N}$, il y a $${n}$ intervalles. De $0$ à $1$, il y en a donc $${n} \\div ${N} = ${b}$ : un intervalle vaut $${frac(1, b)}$.\n\nLe point $A$ est à $${a}$ intervalles de $0$.\n\nL'abscisse de $A$ est $${frac(a, b)}$.`,
fautes: [{ a: rep(a, n), m: `Tu as pris pour unité la longueur de $0$ à $${N}$. L'unité va de $0$ à $1$ : combien d'intervalles contient-elle ?` }, { a: String(a), m: 'Tu as compté les intervalles depuis $0$. Combien vaut un seul intervalle ?' }, enMixte(a, b)].filter(Boolean)
});
},
() => {
const [cas, d1, d2, dit, conclut, lot, un, art, ou] = pick(RESTES), [n, d] = cherche(() => [rnd(13, 48), rnd(d1, d2)], ([i, j]) => i > 2 * j && pgcd(i, j) === 1), e = Math.floor(n / d), r = n % d;
const met = (t, x) => t.replace('#', () => `$${x}$`).replace('@', () => `$${d}$`), reste = `$${r}$ ${pl(r, un)}`, entier = { a: rep(n, d), m: `C'est le quotient exact. Mais on compte des ${lot}s : la réponse est un nombre entier.` };
const [reponse, corrige, fautes] = [
() => [frac(n, d), `${lot} se partage jusqu'au bout, reste compris. La part exacte est le quotient $${n} \\div ${d} = ${frac(n, d)}$, c'est-à-dire $${e} + ${frac(r, d)}$.`,
[{ a: String(e), m: `${lot} se partage jusqu'au bout. Avec ta réponse, il en resterait : la part exacte n'est pas un nombre entier.` }, { a: String(e + 1), m: `Avec ta réponse, il faudrait plus de $${n}$ ${un} en tout. Le quotient exact n'est pas entier.` },
{ a: `${e},${r}`, m: 'Le reste ne s\'écrit pas derrière la virgule. Il faut encore le partager.' }, { a: colle(n, d), m: JUSTE }]],
() => [e, `Il reste ${reste} : ce n'est pas assez pour ${art} ${lot} de plus.`, [{ a: String(e + 1), m: `Avec $${e + 1}$ ${lot}s, il faudrait $${(e + 1) * d}$ ${un}s. Il n'y en a que $${n}$.` }, entier]],
() => [e + 1, `Avec $${e}$ ${lot}s, il resterait ${reste} ${ou}. Il faut donc ${art} ${lot} de plus : $${e} + 1 = ${e + 1}$.`, [{ a: String(e), m: `Vérifie : avec $${e}$ ${lot}s, il resterait encore ${reste} ${ou}.` }, entier]]
][cas]();
return exo({
title: 'Que faire du reste ?', skill: 'Raisonner', statement: `${met(dit, n)}\n\n*Donner la réponse exacte : un nombre entier ou une fraction.*`, answer: cas ? String(reponse) : rep(n, d), acceptedAnswers: cas ? [] : [`${e} + ${r}/${d}`], fautes,
hint1: 'Pose la division avec reste. Puis imagine la situation : peut-on partager ce reste, doit-on le laisser, ou faut-il lui trouver une place ?', hint2: `$${n} = ${d} \\times ${e} + ${r}$. Que devient ici le reste, $${r}$ ?`,
solution: `On divise : $${n} = ${d} \\times ${e} + ${r}$.\n\n${corrige}\n\n${met(conclut, reponse)}`
});
},
() => {
const groupe = pick(MOTS), mot = pick(groupe), envers = [...mot].reverse().join(''), P = pick(PAIRES), [a, b, c, d] = P, n = rnd(2, 4), x = pick([[1, 3], [1, 4], [2, 5], [3, 8], [2, 7], [4, 9]]), y = pick([[2, 3], [3, 4], [3, 5], [5, 8], [4, 7], [5, 9]]), z = pick([[5, 4], [6, 5], [4, 3], [3, 2], [9, 8], [7, 4]]);
const mixte = (i, j) => `${n} + ${frac(i, j)}`, seule = (i, j) => frac(n * j + i, j), W = [[a, b], [c, d]], S = pick(W), V = [frac(...x), frac(...y), frac(...z), ...W.map((p) => (p === S ? seule : mixte)(...p))];
const ordre = cherche(() => melange(range(5)), (l) => ![...groupe, envers].includes(l.map((i) => mot[i]).join(''))), echange = (i) => mot.slice(0, i) + mot[i + 1] + mot[i] + mot.slice(i + 2);
return exo({
title: 'Le mot caché', skill: 'Comparer', statement: `On range ces cinq nombres **du plus petit au plus grand**. Leurs lettres forment alors un mot.${tableau([ordre.map((i) => mot[i]), ordre.map((i) => `$${V[i]}$`)])}**Quel est ce mot ?**`,
answer: mot, placeholder: 'Un mot de cinq lettres', hint1: 'Fais trois groupes : les nombres plus petits que $1$, ceux qui sont entre $1$ et $2$, et les plus grands.',
hint2: `Dans le premier groupe, compare chaque fraction à ${DEMI}. Dans le dernier, écris $${seule(...S)}$ sous la forme d'un nombre mixte.`,
solution: `**Plus petits que $1$ :** $${V[0]} < \\dfrac{1}{2} < ${V[1]}$.\n\n**Entre $1$ et $2$ :** $${V[2]}$.\n\n**Les plus grands :** $${seule(...S)} = ${mixte(...S)}$. Les deux nombres ont la même partie entière, $${n}$. On compare donc $${frac(a, b)}$ et $${frac(c, d)}$ (${pourquoi(P)}) : $${frac(a, b)} < ${frac(c, d)}$.\n\nDans l'ordre croissant : $${V.join('$ ; $')}$.\n\nLe mot est **${mot}**.`,
fautes: [{ a: envers, m: 'Tu as rangé du plus grand au plus petit. Relis l\'énoncé.' }, { a: echange(3), m: 'Les trois premiers nombres sont bien rangés. Pour les deux derniers, écris-les tous les deux sous la forme d\'un nombre mixte.' },
{ a: echange(0), m: `Les trois plus grands sont bien rangés. Pour les deux plus petits, compare chacun à ${DEMI}.` },
{ a: groupe.filter((w) => ![mot, envers, echange(0), echange(3)].includes(w)), m: 'Ce mot existe, mais les nombres ne sont pas dans l\'ordre. Range-les un par un, du plus petit au plus grand.' }]
});
}
],
4: [
() => {
const D = pick([8, 16, 16]), { P, on, tailles, prises } = cherche(() => {
let P = [[0, 0, 4, 4]];
for (let i = 0; i < 4; i++) {
const [x, y, w, h] = pick(P), debout = w === h ? rnd(0, 1) : w > h;
P = P.filter((p) => p[0] !== x || p[1] !== y).concat(debout ? [[x, y, w / 2, h], [x + w / 2, y, w / 2, h]] : [[x, y, w, h / 2], [x, y + h / 2, w, h / 2]]);
}
const tailles = P.map((p) => p[2] * p[3] * D / 16), on = tire(range(5), rnd(2, 3));
return { P, on, tailles, prises: on.map((i) => tailles[i]) };
}, (z) => Math.min(...z.tailles) === 1 && new Set(z.prises).size > 1 && somme(z.prises) % 2), n = somme(prises), plus = (l) => l.slice().sort((i, j) => j - i).join(' + ');
const F = fig(`Carré de côté 4 découpé en 5 rectangles. ${P.map(([, , w, h], i) => `${w} sur ${h}${on.includes(i) ? ', colorié' : ''}`).join(' ; ')}.`, P.map((p, i) => rect(...p.map((v) => 40 * v), teinte(on.includes(i)))).join(''));
return exo({
title: 'Défi : un carré aux pièces inégales', skill: 'Raisonner', statement: `On a découpé un carré en cinq pièces. Chaque coupe a partagé une pièce en **deux moitiés**.${F}**Quelle fraction du carré est coloriée ?**`,
answer: rep(n, D), hint1: 'Les pièces n\'ont pas la même taille : on ne peut pas les compter telles quelles. Quelle est la plus petite ?', hint2: `La plus petite pièce tient $${D}$ fois dans le carré. Combien de fois tient-elle dans chaque pièce coloriée ?`,
solution: `On prend la plus petite pièce comme mesure, et on compte combien de fois elle tient dans chaque pièce.\n\nDans tout le carré : $${plus(tailles)} = ${D}$. La plus petite pièce vaut donc $${frac(1, D)}$ du carré.\n\nDans les pièces coloriées : $${plus(prises)} = ${n}$.\n\nLa partie coloriée représente $${frac(n, D)}$ du carré.`,
fautes: [{ a: rep(on.length, 5), m: `Tu as compté les pièces : $${on.length}$ sur $5$. Mais elles n'ont pas la même taille, et une fraction compte des parts **égales**.` }, { a: rep(D - n, D), m: 'C\'est la fraction qui n\'est **pas** coloriée. Relis la question.' }]
});
},
() => {
const [a, b, k] = cherche(() => [rnd(2, 7), rnd(3, 8), rnd(2, 4)], ([i, j, t]) => pgcd(i, j) === 1 && i !== t * j && t * j <= 20), n = k * a, d = k * b, M = Math.ceil(2 * a / b), X = (v) => 280 * v / M;
const F = fig(`Demi-droite graduée de 0 à ${M}. Deux sauts de ${n}/${d} sont dessinés, l'un après l'autre, à partir de 0.`, fleche([0, 0], [300, 0]) + range(M + 1).map((i) => L(X(i), -6, X(i), 6) + T(X(i), 24, i)).join('') + [0, 1].map((i) => saut(X(i * a / b), X((i + 1) * a / b), `${n}/${d}`)).join(''));
return exo({
title: 'Défi : la puce et les nombres entiers', skill: 'Chercher', statement: `Une puce part de $0$ sur une demi-droite graduée. Chacun de ses sauts mesure $${frac(n, d)}$ d'unité.${F}**Au bout de combien de sauts tombe-t-elle pour la première fois sur un nombre entier ?**`,
answer: String(b), hint1: 'Après chaque saut, écris où elle se trouve avec une fraction. Quand une fraction est-elle un nombre entier ?', hint2: `Simplifie d'abord la longueur d'un saut : $${frac(n, d)} = ${frac(a, b)}$.`,
solution: `On simplifie : $${frac(n, d)} = ${frac(a, b)}$.\n\nLa puce passe par $${range(b - 1).map((i) => frac((i + 1) * a, b)).join('$, $')}$ : aucun de ces nombres n'est entier.\n\nAu saut suivant, elle est à $${b} \\times ${frac(a, b)} = ${a}$.\n\nElle tombe sur un nombre entier au bout de $${b}$ sauts, sur le nombre $${a}$.`,
fautes: [{ a: String(d), m: 'À ce moment-là, elle est bien sur un nombre entier, mais ce n\'est pas la première fois. La longueur d\'un saut se simplifie.' }, { a: String(a), m: 'C\'est le nombre entier sur lequel elle tombe. On demande combien de sauts elle a faits.' }]
});
},
() => {
const manque = ([i, j]) => (j - i) / j, facile = rnd(0, 4) === 0, { l, E, tri } = cherche(() => {
const l = tire(range(8), 4).map((i) => i + 2).sort((i, j) => i - j), E = [0, 1, 2].map((i) => [l[i], l[i + 1]]);
return { l, E, tri: E.slice().sort((i, j) => manque(i) - manque(j)) };
}, (z) => { const [x, y] = z.tri; return x[1] - x[0] === 1 && manque(y) - manque(x) > 0.001 && (x === z.E[2]) === facile; }), [[a, b], ...autres] = tri, cartes = melange(l), [bas, , , haut] = l;
const paires = range(4).flatMap((j) => range(j).map((i) => [l[i], l[j]])), mal = paires.filter(([i, j]) => i * b !== j * a), gros = mal.filter(([i, j]) => i * haut === j * l[2]), sur = gros.length === 1;
const F = fig(`Quatre cartes, avec les nombres ${cartes.join(', ')}.`, cartes.map((c, i) => rect(58 * i, 0, 44, 60, { fond: C.bleu, f: 0.12, c: C.bleu }) + T(58 * i + 22, 38, c, { t: 24, g: 700 })).join(''));
return exo({
title: 'Défi : des cartes pour approcher 1', skill: 'Chercher', statement: `On choisit deux de ces quatre cartes : une pour le numérateur, l'autre pour le dénominateur.${F}On veut une fraction **plus petite que $1$**.\n\n**Quelle est la plus grande que l'on peut former ?**`,
answer: rep(a, b), hint1: 'Pour chaque fraction plus petite que $1$, cherche ce qu\'il lui manque pour faire $1$.', hint2: `À $${frac(bas, haut)}$, il manque $${frac(haut - bas, haut)}$. Il manque le moins quand il ne manque qu'une seule part, et que cette part est petite.`,
solution: `Pour chaque dénominateur, on prend le plus grand numérateur possible. On regarde ce qu'il manque pour faire $1$ :\n${E.map(([i, j]) => `• à $${frac(i, j)}$, il manque $${frac(j - i, j)}$`).join(' ;\n')}.\n\nC'est à $${frac(a, b)}$ qu'il manque le moins : ${autres.map(([i, j]) => (j - i === 1 ? `$${frac(1, b)} < ${frac(1, j)}$` : `$${frac(1, b)} = ${frac(j - i, b * (j - i))} < ${frac(j - i, j)}$`)).join(' et ')}.\n\nLa plus grande fraction plus petite que $1$ est $${frac(a, b)}$.`,
fautes: [sur && { a: rep(...gros[0]), m: 'Tu as pris les deux plus grandes cartes. Regarde ce qu\'il manque à cette fraction pour faire $1$, et compare avec les autres.' },
{ a: mal.filter((p) => !sur || p !== gros[0]).map((p) => rep(...p)), m: 'Une autre fraction est encore plus proche de $1$. Compare ce qu\'il manque à chacune pour faire $1$.' }, { a: paires.map(([i, j]) => rep(j, i)), m: 'Cette fraction est plus grande que $1$ : son numérateur dépasse son dénominateur.' }].filter(Boolean)
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N6"] = "59dce4";
