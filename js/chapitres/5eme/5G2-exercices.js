// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5G2.js : ne pas modifier.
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
for (let x = Math.ceil(x0 / px - 1e-9) * px; x <= x1 + 1e-9; x += px) if (Math.abs(x - ox) > 1e-9) s += T(X(x), Y(oy) + 16, txt(R(x * 100) / 100), { t: 12, h: 1, c: C.gris });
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
window.MathsGenerators.registerCollege({
generate5G2(tier = 1, mastery = 0) {
return this._h5_run('5G2', tier, mastery);
},
_h5_old5G2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['milieu_def', 'demi_tour', 'segment_image']);
if (subType === 'milieu_def') {
const [o, c] = this.shuffle('ABCDEFGHIJKLMNPRSTUVZ'.split('')).slice(0, 2);
const tri = { orig: o, img: `${o}'`, ctr: c };
const seg = `[${tri.orig}${tri.img}]`;
const correct = `Le milieu du segment ${seg}`;
const opts = this.shuffle([
correct,
`Un point de la médiatrice du segment ${seg}`,
`Une extrémité du segment ${seg}`,
`Un point du segment ${seg} plus proche de ${tri.orig} que de ${tri.img}`
]);
if (this.randInt(0, 1)) {
const [r, s, m] = this.shuffle('EFGHIJKLMNPRSTUVZ'.split('')).slice(0, 3), dit = (x, y, z) => `Le point ${x} est le symétrique du point ${y} par rapport à ${z}`;
const juste = dit(s, r, m), choix = this.shuffle([juste, dit(m, r, s), dit(s, m, r), dit(r, m, s)]);
return {
chapterId: '5G2',
tier: 1,
title: "Définition de la symétrie centrale (5ème)",
statement: `Le point $${m}$ est le milieu du segment $[${r}${s}]$. **Quelle phrase est juste ?**`,
type: "mcq",
options: choix,
answer: juste,
correctIndex: choix.indexOf(juste),
hint1: "Un point et son image sont de part et d'autre du centre de la symétrie, à la même distance de lui.",
hint2: "Dans chaque phrase, le centre de la symétrie est le dernier point cité. Est-il au milieu des deux autres ?",
solution: `$${m}$ est le milieu de $[${r}${s}]$ : un demi-tour autour de $${m}$ amène $${r}$ sur $${s}$. Le point $${s}$ est donc le symétrique du point $${r}$ par rapport à $${m}$.\nDans les autres phrases, le centre serait $${r}$ ou $${s}$ : c'est une extrémité du segment, pas son milieu.`
};
}
const v = this.randInt(0, 2);
return {
chapterId: '5G2',
tier: 1,
title: "Définition de la symétrie centrale (5ème)",
statement: [
`Si le point $${tri.img}$ est le symétrique du point $${tri.orig}$ par rapport à $${tri.ctr}$, que représente le point $${tri.ctr}$ pour le segment $${seg}$ ?`,
`Les points $${tri.orig}$ et $${tri.img}$ sont symétriques par rapport au point $${tri.ctr}$. **Que peut-on dire du point $${tri.ctr}$ ?**`,
`Le point $${tri.img}$ est l'image du point $${tri.orig}$ par la symétrie de centre $${tri.ctr}$. **Quelle est la position de $${tri.ctr}$ ?**`
][v],
type: "mcq",
options: opts,
answer: correct,
correctIndex: opts.indexOf(correct),
hint1: `La symétrie centrale de centre ${tri.ctr} est un demi-tour autour de ${tri.ctr}.`,
solution: `Par définition, le centre de symétrie $${tri.ctr}$ est le milieu du segment $${seg}$ qui relie le point à son image : $${tri.ctr}$ est sur $${seg}$ et $${tri.ctr}${tri.orig} = ${tri.ctr}${tri.img}$.\nAttention : un point de la médiatrice de $${seg}$ est à égale distance de $${tri.orig}$ et de $${tri.img}$, mais n'est pas forcément sur le segment ; c'est la symétrie **axiale** qui fait intervenir la médiatrice.`
};
} else if (subType === 'demi_tour') {
const [c, f, g, h] = this.shuffle('ABCDEFGHIJKLMNPRSTUVZ'.split('')).slice(0, 4);
const [fig, obtenu] = this.randChoice([[`du triangle $${f}${g}${h}$`, 'le triangle obtenu'], [`du segment $[${f}${g}]$`, 'le segment obtenu'], ['du drapeau dessiné sur la feuille', 'le drapeau obtenu']]);
const cas = this.randChoice(['une', 'une', 'reste', 'reste', 'reste', 'deux']), x = this.randChoice([20, 30, 40, 45, 50, 60, 70, 80, 100, 110, 120, 130, 135, 140, 150, 160]);
const q = {
une: {
statement: `On construit l'image ${fig} par la symétrie de centre $${c}$.\n**De quel angle la figure tourne-t-elle autour de $${c}$ ?**`,
options: ["180°", "90°", "360°", this.randChoice(["45°", "270°"])],
hint1: "Une symétrie centrale est un demi-tour : quelle fraction d'un tour complet est-ce ?",
hint2: "Un tour complet mesure $360^\\circ$ : combien de degrés mesure la moitié d'un tour ?",
solution: `La symétrie de centre $${c}$ est un **demi-tour** autour de $${c}$. Un tour complet mesure $360^\\circ$ : la figure tourne donc de $360^\\circ \\div 2 = 180^\\circ$.\n\nUn quart de tour mesure $90^\\circ$, et un tour complet ramène la figure à sa place de départ.`
},
reste: {
statement: `Avec un calque, on construit l'image ${fig} par la symétrie de centre $${c}$. On a déjà tourné le calque de $${x}^\\circ$ autour de $${c}$.\n**De quel angle faut-il encore le tourner, dans le même sens ?**`,
options: [`${180 - x}°`, `${360 - x}°`, `${x}°`, "180°"],
hint1: "Une symétrie centrale est un demi-tour : de combien de degrés faut-il tourner le calque en tout ?",
hint2: `Un demi-tour mesure $180^\\circ$, et on a déjà tourné le calque de $${x}^\\circ$ : que reste-t-il ?`,
solution: `La symétrie de centre $${c}$ est un **demi-tour** : il faut tourner le calque de $180^\\circ$ en tout.\n\nOn l'a déjà tourné de $${x}^\\circ$. Il reste $180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$.`
},
deux: {
statement: `On construit l'image ${fig} par la symétrie de centre $${c}$. On recommence avec ${obtenu}, autour du même centre et dans le même sens.\n**De quel angle la figure a-t-elle tourné en tout ?**`,
options: ["360°", "180°", "90°", "270°"],
hint1: "Chaque symétrie centrale est un demi-tour. Combien de demi-tours a-t-on faits ?",
hint2: "Un demi-tour mesure $180^\\circ$. Ajoute les angles des deux demi-tours.",
solution: `Chaque symétrie est un **demi-tour**, de $180^\\circ$. En tout, la figure a tourné de $2 \\times 180^\\circ = 360^\\circ$.\n\nC'est un tour complet : elle est revenue exactement à sa place de départ.`
}
}[cas];
const answer = q.options[0], options = this.shuffle(q.options.slice());
return Object.assign(q, { chapterId: '5G2', tier: 1, title: "Angle du demi-tour en symétrie centrale", type: "mcq", options, answer, correctIndex: options.indexOf(answer) });
} else {
const L = this.randInt(5, 12);
return {
chapterId: '5G2',
tier: 1,
title: "Longueur du segment image",
statement: `Le segment $[A'B']$ est le symétrique du segment $[AB]$ par rapport à un point $O$. Sachant que $AB = ${L}\\text{ cm}$, quelle est la longueur de $[A'B']$ en cm ?`,
type: "exact",
answer: String(L),
hint1: "La symétrie centrale conserve les longueurs des segments.",
solution: `Comme la symétrie centrale conserve les longueurs, on a $A'B' = AB = ${L}\\text{ cm}$.`
};
}
} else if (t === 2) {
const subType = this.randChoice(['segment_len', 'triangle_perim', 'center_dist']);
if (subType === 'segment_len') {
const L = this.randInt(4, 12);
return {
chapterId: '5G2',
tier: 2,
title: "Conservation de la longueur d'un segment (5ème)",
statement: `Un segment $[AB]$ mesure $${L}\\text{ cm}$.\n**Quelle est la longueur de son image $[A'B']$ par une symétrie centrale ?**`,
type: "exact",
answer: String(L),
hint1: "La symétrie centrale est un demi-tour qui conserve les distances.",
solution: `La symétrie centrale conserve les longueurs, donc $A'B' = AB = ${L}\\text{ cm}$.`
};
} else if (subType === 'triangle_perim') {
let a, b, c;
do { a = this.randInt(3, 7); b = this.randInt(4, 8); c = this.randInt(5, 9); } while (a + b <= c || a + c <= b);
const perim = a + b + c;
return {
chapterId: '5G2',
tier: 2,
title: "Conservation du périmètre par symétrie centrale",
statement: `Un triangle $ABC$ a pour côtés $AB = ${a}\\text{ cm}$, $BC = ${b}\\text{ cm}$ et $AC = ${c}\\text{ cm}$.\n**Quel est le périmètre en cm de son triangle symétrique $A'B'C'$ ?**`,
type: "exact",
answer: String(perim),
hint1: `Calcule le périmètre du triangle $ABC$ : $${a} + ${b} + ${c}$. La symétrie centrale conserve les périmètres.`,
solution: `$$\\mathcal{P} = ${a} + ${b} + ${c} = ${perim}\\text{ cm}$$\nLa symétrie centrale conservant les distances, le périmètre reste de **${perim} cm**.`
};
} else {
const d = this.randInt(3, 9);
return {
chapterId: '5G2',
tier: 2,
title: "Distance entre le point et son image",
statement: `Le point $A'$ est le symétrique de $A$ par rapport à $O$. On sait que la distance $OA = ${d}\\text{ cm}$.\n**Quelle est la longueur totale du segment $[AA']$ en cm ?**`,
type: "exact",
answer: String(d * 2),
hint1: `$O$ est le milieu de $[AA']$, donc $AA' = 2 \\times OA$.`,
solution: `$$AA' = 2 \\times OA = 2 \\times ${d} = ${d * 2}\\text{ cm}$$`
};
}
} else if (t === 3) {
const subType = this.randChoice(['angle_conserv', 'parallel_property']);
if (subType === 'angle_conserv') {
const deg = this.randInt(25, 75);
return {
chapterId: '5G2',
tier: 3,
title: "Conservation des angles (5ème)",
statement: `Un angle $\\widehat{ABC}$ mesure $${deg}^\\circ$. Par une symétrie centrale, quelle est la mesure de son angle image en degrés ?`,
type: "exact",
answer: String(deg),
hint1: "La symétrie centrale conserve les mesures d'angles.",
solution: `La symétrie centrale conserve les angles, donc l'angle image mesure également $${deg}^\\circ$.`
};
} else {
const [p, q, c] = this.shuffle('ABCDEFGHIJKLMNPRSTUVZ'.split('')).slice(0, 3);
const through = Math.random() < 0.3;
const ans = through ? "Confondues" : "Parallèles et distinctes";
const opts = this.shuffle(["Parallèles et distinctes", "Confondues", "Perpendiculaires", "Sécantes en $" + c + "$"]);
return {
chapterId: '5G2',
tier: 3,
title: "Position relative d'une droite et de son image",
statement: `La droite $(${p}${q})$ ${through ? `passe par le point $${c}$` : `ne passe pas par le point $${c}$`}. On construit son image $(${p}'${q}')$ par la symétrie de centre $${c}$.\n**Comment sont les droites $(${p}${q})$ et $(${p}'${q}')$ ?**`,
type: "mcq",
options: opts,
answer: ans,
correctIndex: opts.indexOf(ans),
hint1: "Par symétrie centrale, l'image d'une droite est une droite qui lui est parallèle.",
solution: through
? `L'image d'une droite par une symétrie centrale est une droite parallèle. Ici, $(${p}${q})$ passe par le centre $${c}$, qui est sa propre image : $(${p}'${q}')$ est parallèle à $(${p}${q})$ et passe par $${c}$, donc les deux droites sont **confondues**.`
: `L'image d'une droite par une symétrie centrale est toujours une droite qui lui est **parallèle**. Comme $(${p}${q})$ ne passe pas par $${c}$, son image est une droite distincte : les droites sont **parallèles et distinctes**.`
};
}
} else {
const S = this.randInt(24, 60), inverse = this.randInt(0, 1), m = this.randChoice([1, -1]);
let c; do { c = this.randInt(Math.ceil(S / 4), Math.floor(2 * S / 5)); } while (3 * c === S);
const tout = 2 * S - c, k = Math.sqrt(c / S / 2), [B, C] = this.randChoice([[[-178, 52], [-118, -84]], [[-184, -34], [-132, 88]], [[-150, 92], [-180, -26]]]).map(([x, y]) => [m * x, y]);
const bleu = [[0, 0], B, C], D = [k * (B[0] + C[0]), k * (B[1] + C[1])], rouge = bleu.map(([x, y]) => [D[0] - x, D[1] - y]), violet = [[0, 0], [k * B[0], k * B[1]], D, [k * C[0], k * C[1]]];
const pts = bleu.concat(rouge), bord = (i, f) => f(...pts.map((P) => P[i])), x0 = bord(0, Math.min) - 6, y0 = bord(1, Math.min) - 6, w = Math.ceil(bord(0, Math.max) - x0 + 6), h = Math.ceil(bord(1, Math.max) - y0 + 6);
const forme = (L, nom, clair, f) => `<polygon points="${L.map(([x, y]) => `${(x - x0).toFixed(1)},${(y - y0).toFixed(1)}`).join(' ')}" fill="var(--fig-${nom}, ${clair})" fill-opacity="${f}" stroke="var(--fig-${nom}, ${clair})" stroke-width="2" stroke-linejoin="round"/>`;
const ox = D[0] / 2 - x0, oy = D[1] / 2 - y0;
const fig = this._h5_svg(w, h, forme(bleu, 'bleu', '#2563eb', 0.2) + forme(rouge, 'rouge', '#dc2626', 0.2) + forme(violet, 'violet', '#7c3aed', 0.45) + `<circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="3.6" fill="var(--text-main, #0f172a)"/>` + this._h5_tx(ox, oy - 8, 'O', { size: 14, weight: 700 }), w)
.replace('<svg ', '<svg role="img" aria-label="Un triangle bleu et un triangle rouge, symétriques par rapport au point O. Ils se recouvrent en partie : la partie commune, au milieu, est coloriée en violet." ');
const debut = `Le triangle rouge est le symétrique du triangle bleu par rapport au point $O$. Leur partie commune est en violet.\n${fig}`;
return {
chapterId: '5G2',
tier: 4,
title: "Défi : Conservation de l'aire (5ème)",
statement: inverse
? `${debut}Toute la surface coloriée a une aire de $${tout}$ cm². La partie violette a une aire de $${c}$ cm².\n\n**Quelle est l'aire du triangle bleu, partie violette comprise, en cm² ?**`
: `${debut}Le triangle bleu, partie violette comprise, a une aire de $${S}$ cm². La partie violette a une aire de $${c}$ cm².\n\n**Quelle est l'aire de toute la surface coloriée, en cm² ?**`,
type: "exact",
answer: String(inverse ? S : tout),
hint1: "La figure image est superposable à la figure de départ : que peut-on dire de leurs aires ?",
hint2: inverse
? `Imagine que tu additionnes les aires des deux triangles : la partie violette est comptée deux fois. Tu trouves donc $${tout} + ${c}$.`
: `Les deux triangles ont la même aire. Mais si tu calcules $${S} + ${S}$, combien de fois comptes-tu la partie violette ?`,
solution: inverse
? `Si on additionne les aires des deux triangles, on compte la partie violette deux fois : on trouve $${tout} + ${c} = ${2 * S}$ cm².\n\nUne symétrie centrale conserve les aires : les deux triangles ont la même aire. L'aire du triangle bleu est donc $${2 * S} \\div 2 = ${S}$ cm².`
: `Une symétrie centrale conserve les aires : le triangle rouge a aussi une aire de $${S}$ cm².\n\nOn additionne : $${S} + ${S} = ${2 * S}$ cm². La partie violette est dans les deux triangles : on l'a comptée deux fois, on la retire une fois.\n\nLa surface coloriée a une aire de $${2 * S} - ${c} = ${tout}$ cm².`
};
}
},
_h5_cfg5G2() {
const DEF = "**Symétrie centrale** : l'image d'un point par la symétrie de centre $O$ est le point tel que $O$ soit le **milieu** du segment qui les joint. C'est un demi-tour autour de $O$.";
const CONS = "**Propriétés** : la symétrie centrale conserve les longueurs, les angles, les aires, le parallélisme et l'alignement ; l'image d'une droite est une droite parallèle.";
return {
old: [2, 2, 1, 1],
force1: /Conservation|image|Longueur du segment/,
h1: [
[/Longueur du segment image/, "Demande-toi si un demi-tour peut modifier la longueur d'un segment."],
[/Angle du demi-tour/, "Une symétrie centrale est un demi-tour : quelle fraction d'un tour complet est-ce ?"],
[/Définition de la symétrie/, "Repense à la construction : on trace la demi-droite $[AO)$ et on reporte la longueur $AO$ de l'autre côté."],
[/Conservation de la longueur/, "Le segment image est superposable au segment de départ : compare leurs longueurs."],
[/Conservation du périmètre/, "Calcule le périmètre du triangle de départ ; le triangle image lui est superposable."],
[/Distance entre le point et son image/, "Le centre est le milieu du segment qui joint le point à son image."],
[/Position relative/, "Pense à ce que devient la direction d'une droite après un demi-tour."],
[/Conservation des angles/, "L'angle image est superposable à l'angle de départ."],
[/aire/, "La figure image est superposable à la figure de départ : que peut-on dire de leurs aires ?"]
],
h2: [
[/Définition|demi-tour|Distance entre/, DEF]
],
h2def: [CONS, CONS, CONS, CONS],
f: {
1: ['centre_lettre', 'milieu_def'],
2: ['image_origine', 'figures_centre', 'centre_lettre'],
3: ['image_centre', 'retrouver_centre', 'angle_image'],
4: ['antecedent', 'chaine_droite', 'para_diag']
}
};
},
_h5_gen5G2(t, fam) {
const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x), P = x => this._h5_p(x);
const DEF = "**Symétrie centrale** : deux points sont symétriques par rapport à un centre lorsque ce centre est le **milieu** du segment qui les joint.";
const CENTRE = "Une figure admet un **centre de symétrie** $O$ lorsqu'elle se superpose à elle-même par le demi-tour de centre $O$.";
if (fam === 'centre_lettre') {
const yes = ['H', 'I', 'N', 'O', 'S', 'X', 'Z'], no = ['A', 'B', 'C', 'D', 'E', 'K', 'M', 'T', 'U', 'V', 'W', 'Y'];
const inv = this.randInt(0, 19) < 7;
const g = this.randChoice(inv ? no : yes), bad = this.shuffle(inv ? yes : no).slice(0, 3), all = [g, ...bad].sort();
return this._h5_mcq({
title: 'Centre de symétrie : lettres',
statement: `On considère les lettres majuscules ${all.slice(0, 3).join(', ')} et ${all[3]}, écrites en caractères « bâton ».\n**${inv ? 'Laquelle ne possède pas de centre de symétrie ?' : 'Laquelle possède un centre de symétrie ?'}**`,
hint1: inv ? 'Imagine chaque lettre tournée d\'un demi-tour (tête en bas) : laquelle change d\'aspect ?' : 'Imagine chaque lettre tournée d\'un demi-tour (tête en bas) : laquelle reste identique ?',
hint2: CENTRE,
solution: inv
? `Après un demi-tour autour de leur centre, les lettres ${bad.join(', ')} se superposent à elles-mêmes : elles admettent un centre de symétrie.\nLa lettre **${g}** change d'aspect après un demi-tour : elle n'a pas de centre de symétrie (un axe de symétrie éventuel ne suffit pas).`
: `Après un demi-tour autour de son centre, la lettre **${g}** se superpose à elle-même : elle admet un centre de symétrie.\nLes lettres ${bad.join(', ')} changent d'aspect après un demi-tour (certaines ont seulement un axe de symétrie, ce qui est différent).`,
_v: { k: '5G2.lettre', g, inv }
}, g, bad);
}
if (fam === 'milieu_def') {
const d = R(2, 15) + this.randChoice([0, 0.5]), v = R(0, 1);
return this._h5_q({
title: v ? 'Symétrique et milieu (longueur totale)' : 'Symétrique et milieu (demi-longueur)',
statement: v ? `$A'$ est le symétrique de $A$ par rapport au point $O$, et $OA = ${N(d)}$ cm.\n**Quelle est la longueur $AA'$ (en cm) ?**` : `$A'$ est le symétrique de $A$ par rapport au point $O$, et $AA' = ${N(2 * d)}$ cm.\n**Quelle est la longueur $OA'$ (en cm) ?**`,
answer: this._h5_a(v ? 2 * d : d),
hint1: 'Fais un schéma : où se trouve le point $O$ sur le segment $[AA\']$ ?',
hint2: DEF,
solution: v ? `$O$ est le milieu de $[AA']$, donc $OA' = OA = ${N(d)}$ cm et $AA' = 2 \\times ${N(d)} = ${N(2 * d)}$ cm.` : `$O$ est le milieu de $[AA']$, donc $OA' = \\frac{AA'}{2} = ${N(2 * d)} \\div 2 = ${N(d)}$ cm.`,
_v: { k: '5G2.mil', d, v }
});
}
if (fam === 'figures_centre') {
const yes = ['un carré', 'un rectangle', 'un losange', 'un parallélogramme', 'un cercle', 'un segment', 'un hexagone régulier'];
const no = ['un triangle équilatéral', 'un triangle isocèle', 'un trapèze isocèle', 'un pentagone régulier', 'un cerf-volant', 'un demi-disque'];
const ny = R(1, 4), L = this.shuffle(this.shuffle(yes).slice(0, ny).concat(this.shuffle(no).slice(0, 5 - ny)));
return this._h5_q({
title: 'Figures ayant un centre de symétrie',
statement: `On considère : ${L.join(' ; ')}.\n**Combien de ces figures possèdent un centre de symétrie ?**`,
answer: String(ny),
hint1: 'Pour chaque figure, demande-toi si un demi-tour autour d\'un point bien choisi la superpose à elle-même.',
hint2: CENTRE + ' Le parallélogramme (donc aussi rectangle, losange, carré) a pour centre de symétrie le point d\'intersection de ses diagonales.',
solution: `Figures ayant un centre de symétrie : ${L.filter(x => yes.includes(x)).join(', ')}.\nLes autres (${L.filter(x => no.includes(x)).join(', ')}) n'en ont pas.\n**Conclusion** : $${ny}$ figure${ny > 1 ? 's' : ''}.`,
_v: { k: '5G2.fig', L }
});
}
const nz = (m) => { let v; do { v = R(-m, m); } while (v === 0); return v; };
if (fam === 'image_origine') {
const x = nz(5), y = nz(5);
return this._h5_q({
title: "Symétrique par rapport à l'origine",
statement: `Dans le repère ci-dessous, $A'$ est le symétrique du point $A$ par rapport à l'origine $O$.\n**Quelles sont les coordonnées de $A'$ ?** (sous la forme $(x;y)$)\n${this._h5_grid(5, [{ name: 'A', x, y }])}`,
answer: `(${-x};${-y})`,
hint1: "Lis d'abord les coordonnées de $A$, puis effectue le demi-tour autour de l'origine.",
hint2: DEF + " Dans un repère, le symétrique de $(x ; y)$ par rapport à l'origine est $(-x ; -y)$.",
solution: `**Étape 1** : lecture : $A(${x} ; ${y})$.\n**Étape 2** : $O$ est le milieu de $[AA']$ : on prend les opposés des coordonnées.\n**Conclusion** : $A'(${-x} ; ${-y})$.`,
_v: { k: '5G2.orig', x, y }
});
}
if (fam === 'image_centre' || fam === 'antecedent') {
let a, b, x, y, x2, y2;
do { a = R(-2, 2); b = R(-2, 2); x = R(-5, 5); y = R(-5, 5); x2 = 2 * a - x; y2 = 2 * b - y; } while ((x === a && y === b) || Math.abs(x2) > 5 || Math.abs(y2) > 5);
const ante = fam === 'antecedent';
const pts = ante ? [{ name: 'Ω', x: a, y: b }, { name: "B'", x: x2, y: y2 }] : [{ name: 'Ω', x: a, y: b }, { name: 'B', x, y }];
return this._h5_q({
title: ante ? 'Défi : retrouver un point à partir de son image' : 'Symétrique d\'un point par rapport à un centre',
statement: ante ? `Dans le repère ci-dessous, $B'$ est le symétrique d'un point $B$ par rapport au point $Ω$.\n**Quelles sont les coordonnées de $B$ ?** (sous la forme $(x;y)$)\n${this._h5_grid(5, pts)}` : `Dans le repère ci-dessous, on construit $B'$, symétrique de $B$ par rapport au point $Ω$.\n**Quelles sont les coordonnées de $B'$ ?** (sous la forme $(x;y)$)\n${this._h5_grid(5, pts)}`,
answer: ante ? `(${x};${y})` : `(${x2};${y2})`,
hint1: ante ? "Le symétrique est réciproque : $B$ est aussi le symétrique de $B'$ par rapport à $Ω$. Compte les carreaux de $B'$ à $Ω$, puis reporte-les au-delà de $Ω$." : "Compte le déplacement (horizontal puis vertical) pour aller de $B$ à $Ω$, puis refais le même déplacement à partir de $Ω$.",
hint2: "**Symétrie centrale** : $Ω$ est le milieu de $[BB']$ ; aller de $B$ à $Ω$ ou de $Ω$ à $B'$, c'est le même déplacement.",
solution: ante ? `**Étape 1** : $B'(${x2} ; ${y2})$ et $Ω(${a} ; ${b})$ : de $B'$ à $Ω$, on se déplace de $${a - x2}$ horizontalement et $${b - y2}$ verticalement.\n**Étape 2** : on refait ce déplacement à partir de $Ω$.\n**Conclusion** : $B(${x} ; ${y})$.` : `**Étape 1** : $B(${x} ; ${y})$ et $Ω(${a} ; ${b})$ : de $B$ à $Ω$, on se déplace de $${a - x}$ horizontalement et $${b - y}$ verticalement.\n**Étape 2** : on refait ce déplacement à partir de $Ω$.\n**Conclusion** : $B'(${x2} ; ${y2})$.`,
_v: { k: '5G2.ctr', a, b, x: ante ? x2 : x, y: ante ? y2 : y }
});
}
if (fam === 'retrouver_centre') {
let a, b, x, y; do { a = R(-4, 4); b = R(-4, 4); x = R(-6, 6); y = R(-6, 6); } while ((x === a && y === b) || Math.abs(2 * a - x) > 6 || Math.abs(2 * b - y) > 6);
const x2 = 2 * a - x, y2 = 2 * b - y;
const moitie = (mot, u, m) => (u === m ? `${mot} est la même pour $M$ et pour $M'$ : $${u}$. C'est aussi celle de $I$.` : `de $M$ à $M'$, ${mot} ${m > u ? 'augmente' : 'diminue'} de $${2 * Math.abs(m - u)}$. À mi-chemin, elle ${m > u ? 'augmente' : 'diminue'} de $${Math.abs(m - u)}$ : $${u} ${m > u ? '+' : '-'} ${Math.abs(m - u)} = ${m}$.`);
return this._h5_q({
title: 'Retrouver le centre de symétrie',
statement: `Dans un repère, $M'(${x2} ; ${y2})$ est le symétrique de $M(${x} ; ${y})$ par rapport à un point $I$.\n**Quelles sont les coordonnées de $I$ ?** (sous la forme $(x;y)$)`,
answer: `(${a};${b})`,
hint1: "Le centre de symétrie est le milieu du segment $[MM']$ : cherche le point situé « à mi-chemin » horizontalement et verticalement.",
hint2: x === a ? `De $M$ à $M'$, l'ordonnée passe de $${y}$ à $${y2}$. Quel nombre est à mi-chemin ?` : `De $M$ à $M'$, l'abscisse passe de $${x}$ à $${x2}$. Quel nombre est à mi-chemin ? Fais de même pour les ordonnées.`,
solution: `Le centre $I$ est le milieu de $[MM']$ : il est à mi-chemin entre $M$ et $M'$.\n**Étape 1** : ${moitie('l\'abscisse', x, a)}\n**Étape 2** : ${moitie('l\'ordonnée', y, b)}\n**Conclusion** : $I(${a} ; ${b})$.`,
_v: { k: '5G2.mid', x, y, x2, y2 }
});
}
if (fam === 'angle_image') {
const A = R(30, 90), B = R(25, 150 - A), C = 180 - A - B;
return this._h5_q({
title: 'Angle dans un triangle image',
statement: `Le triangle $A'B'C'$ est le symétrique du triangle $ABC$ par rapport à un point $O$. On sait que $\\widehat{BAC} = ${A}°$ et $\\widehat{ABC} = ${B}°$.\n**Quelle est la mesure de l'angle $\\widehat{A'C'B'}$ (en degrés) ?**`,
answer: String(C),
hint1: "Calcule d'abord le troisième angle du triangle $ABC$, puis utilise une propriété de la symétrie centrale.",
hint2: "**La symétrie centrale conserve les angles** ; dans un triangle, la somme des mesures des angles est égale à $180°$.",
solution: `**Étape 1** : dans $ABC$ : $\\widehat{ACB} = 180° - ${A}° - ${B}° = ${C}°$.\n**Étape 2** : la symétrie centrale conserve les angles, donc $\\widehat{A'C'B'} = \\widehat{ACB}$.\n**Conclusion** : $\\widehat{A'C'B'} = ${C}°$.`,
_v: { k: '5G2.ang', A, B }
});
}
if (fam === 'chaine_droite') {
const a = R(-8, 8), o = R(-6, 6, [a]), p = R(-6, 6, [o]), a1 = 2 * o - a, a2 = 2 * p - a1;
return this._h5_q({
title: 'Défi : deux symétries successives',
statement: `Sur une droite graduée, on place $A$ d'abscisse $${a}$, $O$ d'abscisse $${o}$ et $P$ d'abscisse $${p}$.\n$A_1$ est le symétrique de $A$ par rapport à $O$, puis $A_2$ est le symétrique de $A_1$ par rapport à $P$.\n**Quelle est l'abscisse de $A_2$ ?**`,
answer: String(a2),
hint1: "Traite les deux symétries l'une après l'autre : la distance de $A$ à $O$ se reporte de l'autre côté de $O$.",
hint2: DEF + ' Sur une droite graduée, si $O$ est le milieu de $[AA_1]$, alors $A_1$ est à la même distance de $O$ que $A$, de l\'autre côté.',
solution: `**Étape 1** : de $A$ à $O$ : $${o} - ${P(a)} = ${o - a}$, donc $A_1$ a pour abscisse $${o} + ${P(o - a)} = ${a1}$.\n**Étape 2** : de $A_1$ à $P$ : $${p} - ${P(a1)} = ${p - a1}$, donc $A_2$ a pour abscisse $${p} + ${P(p - a1)} = ${a2}$.\n**Conclusion** : l'abscisse de $A_2$ est $${a2}$.`,
_v: { k: '5G2.chain', a, o, p }
});
}
let AC, BD, AB;
do { AC = R(6, 20); BD = R(4, 18); AB = R(4, 12); } while (AB >= (AC + BD) / 2 || AB <= Math.abs(AC - BD) / 2);
const v = R(0, 1);
return this._h5_q({
title: 'Défi : parallélogramme et centre de symétrie',
statement: `$ABCD$ est un parallélogramme de centre $O$, avec $AC = ${AC}$ cm, $BD = ${BD}$ cm et $AB = ${AB}$ cm.\n${v ? '**Quel est le périmètre du triangle $COD$ (en cm) ?**' : '**Quel est le périmètre du triangle $AOB$ (en cm) ?**'}`,
answer: this._h5_a(AC / 2 + BD / 2 + AB),
hint1: v ? "Le triangle $COD$ est le symétrique d'un autre triangle par rapport à $O$ : lequel ? Utilise aussi le fait que $O$ est le milieu des diagonales." : "Utilise le fait que $O$ est le milieu de chacune des diagonales pour trouver $OA$ et $OB$.",
hint2: "**Parallélogramme** : son centre $O$ est le milieu des diagonales, et c'est un centre de symétrie (le symétrique de $A$ est $C$, celui de $B$ est $D$). La symétrie centrale conserve les longueurs.",
solution: `**Étape 1** : $O$ milieu des diagonales : $${v ? 'OC' : 'OA'} = ${AC} \\div 2 = ${N(AC / 2)}$ cm et $${v ? 'OD' : 'OB'} = ${BD} \\div 2 = ${N(BD / 2)}$ cm.\n**Étape 2** : ${v ? `$[CD]$ est le symétrique de $[AB]$ par rapport à $O$, donc $CD = AB = ${AB}$ cm` : `$AB = ${AB}$ cm`}.\n**Étape 3** : périmètre $= ${N(AC / 2)} + ${N(BD / 2)} + ${AB} = ${N(AC / 2 + BD / 2 + AB)}$ cm.`,
_v: { k: '5G2.para', AC, BD, AB }
});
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
erreur_5G2() {
const OA = rnd(2, 9), AB = rnd(3, 12, [OA, 2 * OA]), D = 2 * OA, entier = Math.random() < 0.5, debut = Math.random() < 0.5;
const lignes = entier
? [{ t: `$O$ est le milieu de $[AA']$ : $OA = ${D}$ cm.`, c: `OA = ${D}` }, { t: `$A$ et $A'$ sont à la même distance de $O$ : $OA' = ${D}$ cm.`, c: `OA' = ${D}` }]
: [{ t: `$O$ est le milieu de $[AA']$ : $OA' = ${OA}$ cm.`, c: `OA' = ${OA}` }, { t: `Donc $AA' = ${OA}$ cm.`, c: `AA' = ${OA}` }];
lignes.splice(debut ? 0 : entier ? 1 : 2, 0, { t: `La symétrie conserve les longueurs : $A'B' = ${AB}$ cm.`, c: `A'B' = ${AB}` });
return Object.assign({
type: 'relations', sujet: 'symétrie centrale', lignes, v: { "A'B'": AB, "OA'": OA, "AA'": D, OA, AB },
intro: `$A'$ et $B'$ sont les symétriques de $A$ et $B$ par rapport au point $O$. On sait que $${entier ? `AA' = ${D}` : `OA = ${OA}`}$ cm et $AB = ${AB}$ cm. Voici le travail ${de(nom())}.`,
indice: 'Fais une figure : où est $O$ par rapport à $A$ et $A\'$ ?', indice2: 'Le milieu partage un segment en deux longueurs égales.'
}, entier ? {
fausse: debut ? 2 : 1, demande: 'Combien mesure $OA\'$, en centimètres ?', reponse: OA, cible: "OA'",
pourquoi: '$AA\'$ est la longueur du segment entier. Le point $O$ est au milieu : $OA$ est la **moitié** de $AA\'$.',
correction: `$OA = ${D} \\div 2 = ${OA}$ cm, donc $OA' = ${OA}$ cm.`
} : {
fausse: debut ? 3 : 2, demande: 'Combien mesure $AA\'$, en centimètres ?', reponse: D, cible: "AA'",
pourquoi: '$AA\'$ est la longueur du segment entier, qui contient **deux** fois $OA$.',
correction: `$AA' = 2 \\times ${OA} = ${D}$ cm.`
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
const prenoms = G.atelier.prenoms;
const liste = G.atelier.liste;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const ordre = G.atelier.ordre;
const C = G.atelierFigures.C;
const T = G.atelierFigures.T;
const L = G.atelierFigures.L;
const rect = G.atelierFigures.rect;
const polygone = G.atelierFigures.polygone;
const ligne = G.atelierFigures.ligne;
const cercle = G.atelierFigures.cercle;
const point = G.atelierFigures.point;
const nom = G.atelierFigures.nom;
const cote = G.atelierFigures.cote;
const fig = G.atelierFigures.fig;
const grille = G.atelierFigures.grille;
const plan = G.atelierFigures.plan;
const DEPART = { fond: C.bleu, c: C.bleu }, IMAGE = { fond: C.rouge, c: C.rouge };
const couple = (x, y) => `(${rep(x)};${rep(y)})`;
const tri = (bonne, l) => {
const plat = (x) => String(x).replace(/\s/g, ''), vus = new Set([plat(bonne)]);
return l.map(({ a, m }) => ({ a: [].concat(a).map(String).filter((x) => !vus.has(plat(x)) && vus.add(plat(x))), m })).filter((f) => f.a.length);
};
const trajet = (x, y) => {
const X = Math.abs(x), Y = Math.abs(y), car = (n) => `$${n}$ ${pl(n, 'carreau', 'carreaux')}`;
return [x && `${car(X)} vers la ${x > 0 ? 'droite' : 'gauche'}`, y && `${x ? `$${Y}$` : car(Y)} vers le ${y > 0 ? 'haut' : 'bas'}`].filter(Boolean).join(' et ');
};
const papier = (c, l, u) => {
const s = [], o = { c: C.gris, w: 0.5 };
for (let x = 0; x <= c; x++) s.push(L(x * u, 0, x * u, l * u, o));
for (let y = 0; y <= l; y++) s.push(L(0, y * u, c * u, y * u, o));
return { fond: s.join(''), place: ([x, y]) => [x * u, (l - y) * u], dedans: ([x, y]) => x >= 0 && x <= c && y >= 0 && y <= l };
};
const COIN = 'Quadrillage. Positions comptées en carreaux depuis le coin en bas à gauche, vers la droite puis vers le haut.';
const dit = ([x, y]) => `(${x} ; ${y})`;
const numeros = (l, place, c) => l.map((P, i) => { const [x, y] = place(P); return cercle(x, y, 10, { fond: C.fond, f: 1, c }) + T(x, y + 4.7, i + 1, { c, t: 13, g: 700 }); }).join('');
const mesure = (a, b, y, t, h) => { const o = { c: C.gris, w: 1.3 }; return L(a, y, b, y, o) + L(a, y - 4, a, y + 4, o) + L(b, y - 4, b, y + 4, o) + T((a + b) / 2, y + h, t, { t: 13 }); };
const OBJETS = [
{ un: 'ce drapeau', tige: 'mât', bout: 'toile', P: [[0, -30], [27, -17], [0, -4]] },
{ un: 'cette hache', tige: 'manche', bout: 'lame', P: [[-5, -23], [16, -31], [23, -15], [16, 1], [-5, -7]] },
{ un: 'ce panneau', tige: 'poteau', bout: 'pancarte', P: [[0, -29], [17, -29], [28, -18], [17, -7], [0, -7]] }
];
const objet = (ob, f, [x, y], o) => {
const g = (P) => { const Q = f(P); return [x + Q[0], y + Q[1]]; };
return ligne([g([0, 31]), g([0, -31])], { c: o.c, w: 4 }) + polygone(ob.P.map(g), { fond: o.fond, f: 0.35, c: o.c });
};
const ou = (ob, f) => {
const [bx, by] = f([0, -1]), [sx, sy] = f([1, 0]);
return by ? `en ${by < 0 ? 'haut' : 'bas'}, à ${sx > 0 ? 'droite' : 'gauche'} du ${ob.tige}` : `à ${bx > 0 ? 'droite' : 'gauche'}, au-${sy < 0 ? 'dessus' : 'dessous'} du ${ob.tige}`;
};
const BARRES = { a: [3, 0, 19, 0], b: [22, 3, 22, 19], c: [22, 25, 22, 41], d: [3, 44, 19, 44], e: [0, 25, 0, 41], f: [0, 3, 0, 19], g: [3, 22, 19, 22] };
const CHIFFRES = { 0: 'abcdef', 2: 'abdeg', 5: 'acdfg', 6: 'acdefg', 8: 'abcdefg', 9: 'abcdfg' };
const RETOURNE = { 0: 0, 2: 2, 5: 5, 6: 9, 8: 8, 9: 6 };
const calculatrice = (ch, tournee) => {
const W = 180, H = 122, f = (x, y) => (tournee ? [W - x, H - y] : [x, y]), boite = (x, y, w, h, o) => rect(tournee ? W - x - w : x, tournee ? H - y - h : y, w, h, o), x0 = (W - 34 * ch.length + 12) / 2;
let s = boite(0, 0, W, H, { fond: C.gris, f: 0.14, w: 2 }) + boite(14, 12, W - 28, 64, { fond: C.vert, f: 0.12, c: C.gris, w: 1.4 });
for (let i = 0; i < 10; i++) s += boite(18 + 30 * (i % 5), 85 + 15 * Math.floor(i / 5), 24, 10, { fond: C.gris, f: 0.35, c: C.gris, w: 1 });
ch.forEach((c, i) => { for (const b of CHIFFRES[c]) { const [x, y, z, t] = BARRES[b]; s += L(...f(x0 + 34 * i + x, 22 + y), ...f(x0 + 34 * i + z, 22 + t), { w: 5 }); } });
return s;
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_5G2(q, o) {
const N = o.nombres(q.statement), v = Number(String(q.answer).replace(',', '.')), d = (x) => o.decimal(x), F = (l) => tri(q.answer, l);
const moitie = [
{ a: d(2 * v), m: 'C\'est la longueur du segment $[AA\']$ en entier. Où se trouve $O$ sur ce segment ?' },
{ a: d(4 * v), m: 'Tu as multiplié par $2$. Or $[OA\']$ n\'est qu\'une partie du segment $[AA\']$ : il est plus court.' },
{ a: d(v / 2), m: 'C\'est le quart de $[AA\']$. Le point $O$ partage ce segment en deux parties égales, pas en quatre.' }];
switch (q.title) {
case 'Symétrique et milieu (longueur totale)': case 'Distance entre le point et son image':
return F([
{ a: d(v / 2), m: 'C\'est la distance de $A$ au centre. Pour arriver en $A\'$, on continue de l\'autre côté de $O$, sur la même longueur.' },
{ a: d(v / 4), m: 'Tu as divisé par $2$. Or $O$ est entre $A$ et $A\'$ : le segment $[AA\']$ est plus long que $[OA]$.' }
]);
case 'Symétrique et milieu (demi-longueur)':
return F(moitie);
case 'Longueur du segment image': case 'Conservation de la longueur d\'un segment (5ème)': case 'Conservation des longueurs':
return F([
{ a: d(2 * v), m: 'Tu as doublé la longueur. Ne confonds pas avec $AA\'$, qui est le double de $OA$ : ici, on compare un segment et son image, qui sont superposables.' },
{ a: d(v / 2), m: 'Tu as divisé par $2$. « Demi-tour » ne veut pas dire « moitié » : la figure tourne, elle ne rétrécit pas.' }
]);
case 'Conservation du périmètre par symétrie centrale': {
const [x, y, z] = N;
return F([
{ a: d(2 * v), m: 'Tu as doublé le périmètre. Après un demi-tour, chaque côté garde sa longueur : le triangle image n\'est pas plus grand.' },
{ a: [x + y, y + z, x + z].map(d), m: 'Il manque un côté : le périmètre d\'un triangle est la somme de ses trois côtés.' }
]);
}
case 'Figures ayant un centre de symétrie':
return F([{ a: [0, 1, 2, 3, 4, 5], m: 'Reprends chaque figure : après un demi-tour, se retrouve-t-elle exactement à la même place ? Avoir un axe de symétrie ne suffit pas.' }]);
case 'Symétrique par rapport à l\'origine': {
const [x, y] = o.nombres(q.answer);
return F([
{ a: couple(-x, -y), m: 'Ce sont les coordonnées de $A$, bien lues. Il reste à faire le demi-tour autour de l\'origine.' },
{ a: [couple(-x, y), couple(x, -y)], m: 'Tu n\'as changé qu\'un seul signe : c\'est l\'image par une symétrie axiale. Un demi-tour échange la gauche et la droite, mais aussi le haut et le bas.' }
]);
}
case 'Symétrique d\'un point par rapport à un centre': case 'Défi : retrouver un point à partir de son image': {
const l = String(q.solution).match(/\((-?\d+) ; (-?\d+)\)\$ et \$Ω\((-?\d+) ; (-?\d+)\)/);
if (!l) return [];
const [x, y, a, b] = l.slice(1).map(Number);
return F([
{ a: couple(x, y), m: 'Ce sont les coordonnées du point déjà placé. Il reste à passer de l\'autre côté de $Ω$, à la même distance.' },
{ a: couple(a, b), m: 'Ce sont les coordonnées du centre : tu n\'as fait que la moitié du trajet. Refais le même déplacement à partir de $Ω$.' },
{ a: couple(-x, -y), m: 'Tu as pris les opposés des coordonnées. Cela marche seulement quand le centre est l\'origine du repère.' },
{ a: [couple(x, 2 * b - y), couple(2 * a - x, y)], m: 'Un seul des deux nombres a changé : c\'est l\'image par une symétrie axiale. Refais les deux déplacements, en largeur et en hauteur.' }
]);
}
case 'Retrouver le centre de symétrie': {
const [x2, y2, x, y] = N;
return F([
{ a: couple(x + x2, y + y2), m: 'Tu as additionné les coordonnées. Il reste à prendre la moitié de chaque somme : le centre est à mi-chemin entre les deux points.' },
{ a: [couple((x2 - x) / 2, (y2 - y) / 2), couple((x - x2) / 2, (y - y2) / 2)], m: 'C\'est la moitié de l\'écart entre les deux points. Pars maintenant de $M$ et avance de cette moitié, en abscisse puis en ordonnée.' },
{ a: couple(2 * x2 - x, 2 * y2 - y), m: 'Tu as construit un nouveau symétrique. Ici, on connaît déjà un point et son image : on cherche leur milieu.' }
]);
}
case 'Angle dans un triangle image': {
const [a, b] = N;
return F([
{ a: [a, b], m: 'C\'est un des deux angles donnés. Relis le nom de l\'angle demandé : quel est son sommet ?' },
{ a: d(a + b), m: 'C\'est la somme des deux angles connus. Il reste à trouver ce qui manque pour faire $180^\\circ$.' },
{ a: d(360 - a - b), m: 'Tu es parti de $360^\\circ$, la somme des angles d\'un quadrilatère. Dans un triangle, la somme des angles est $180^\\circ$.' }
]);
}
case 'Conservation des angles (5ème)':
return F([
{ a: [d(180 - v), d(180 + v)], m: 'Les $180^\\circ$ du demi-tour disent de combien la figure tourne. Ils ne changent pas l\'ouverture de l\'angle.' },
{ a: [d(2 * v), d(v / 2)], m: 'Un demi-tour ne double pas les angles et ne les partage pas. Pense au calque qui tourne : l\'ouverture change-t-elle ?' }
]);
case 'Corriger l\'erreur : symétrie centrale': {
const [OA, AB] = N;
return F(/sait que \$AA'/.test(q.statement) ? [...moitie, { a: [d(AB), d(AB / 2)], m: 'La longueur $AB$ ne sert pas ici : on cherche la distance entre le centre et l\'image de $A$.' }] : [
{ a: d(OA), m: 'C\'est le résultat de la ligne fausse. Le point $O$ est entre $A$ et $A\'$ : le segment entier est plus long que $[OA]$.' },
{ a: d(AB), m: 'C\'est la longueur $AB$, que la symétrie conserve. On demande la distance de $A$ à son image.' },
{ a: d(2 * AB), m: 'Tu as doublé $AB$. La longueur $AA\'$ se trouve avec $OA$, pas avec $AB$.' },
{ a: d(OA + AB), m: 'Tu as additionné $OA$ et $AB$. Le segment $[AA\']$ est formé de deux morceaux : $[AO]$ et $[OA\']$.' }
]);
}
case 'Trouver l\'erreur : symétrie centrale':
return ['1', '2', '3'].filter((i) => i !== String(q.answer)).map((i) => ({ a: i, m:
String(q.statement).split(`Ligne ${i}**`)[1].split('\n')[0].includes('conserve') ? 'Cette ligne est juste : un demi-tour ne change pas les longueurs, donc $A\'B\' = AB$.'
: i > String(q.answer) ? 'Cette longueur est fausse, mais elle reprend une erreur faite plus haut. On cherche la **première** ligne fausse.'
: 'Cette ligne est juste : $O$ est le milieu de $[AA\']$, il est donc à la même distance des deux points.' }));
case 'Défi : parallélogramme et centre de symétrie': {
const [AC, BD, AB] = N;
return F([
{ a: d(AC + BD + AB), m: 'Tu as pris les diagonales entières. Or le triangle s\'arrête en $O$, qui est le milieu de chaque diagonale.' },
{ a: d((AC + BD) / 2), m: 'Il manque un côté : le triangle a deux côtés sur les diagonales, et un troisième qui est un côté du parallélogramme.' },
{ a: d((AC + BD + AB) / 2), m: 'Tu as tout divisé par $2$. Seules les diagonales sont coupées en deux par le point $O$.' }
]);
}
case 'Défi : deux symétries successives': {
const [a, c, p] = N;
return F([
{ a: d(2 * c - a), m: 'C\'est l\'abscisse de $A_1$. Il reste une symétrie à faire, par rapport à $P$.' },
{ a: d(2 * p - a), m: 'Tu as fait seulement la symétrie par rapport à $P$. Il faut d\'abord placer $A_1$, le symétrique de $A$ par rapport à $O$.' },
{ a: d(2 * c - 2 * p + a), m: 'Tu as fait les deux symétries dans l\'autre ordre. On commence par le centre $O$, puis on passe au centre $P$.' }
]);
}
case 'Défi : Conservation de l\'aire (5ème)': {
const c = Number((String(q.statement).match(/violette a une aire de \$(\d+)/) || [])[1]), S = (v + c) / 2, t = 2 * v - c;
if (!c) return F([{ a: [d(2 * v), d(v / 2), d(4 * v)], m: 'Tu as changé l\'aire. Or la figure image est superposable à la figure de départ : elle recouvre autant de surface.' }]);
return F(/aire du triangle bleu/.test(q.statement) ? [
{ a: d(t / 2), m: 'Tu as partagé la surface en deux. Or la partie violette compte en entier dans chacun des deux triangles.' },
{ a: d(v - c), m: 'C\'est le triangle bleu sans la partie violette. Or elle en fait partie : on demande le triangle entier.' },
{ a: d(t - c), m: 'Tu as retiré la partie violette : il reste deux morceaux, un bleu et un rouge. On demande un seul triangle, en entier.' },
{ a: d(2 * v), m: 'C\'est la somme des aires des deux triangles. Compare maintenant leurs aires : quelle est celle d\'un seul ?' },
{ a: d(t), m: 'C\'est l\'aire de toute la surface coloriée. Le triangle bleu n\'en couvre qu\'une partie.' }
] : [
{ a: d(2 * S), m: 'Tu as additionné les aires des deux triangles. Or la partie violette est dans les deux : tu l\'as comptée deux fois.' },
{ a: d(v - c), m: 'Il manque la partie violette. Elle est coloriée, elle aussi : il faut la compter une fois, et une seule.' },
{ a: d(S), m: 'C\'est l\'aire d\'un seul triangle. L\'autre dépasse : il couvre aussi une partie de la surface.' },
{ a: d(S + c), m: 'Tu as ajouté la partie violette au triangle bleu. Or elle est déjà dedans : c\'est le reste du triangle rouge qui manque.' },
{ a: d(S - c), m: 'C\'est le triangle bleu sans la partie violette. On demande toute la surface coloriée : bleue, violette et rouge.' },
{ a: d(2 * S + c), m: 'Tu as tout additionné. Or la partie violette est déjà comptée dans chacun des deux triangles.' }
]);
}
case 'Aire d\'une frise de triangles': {
const [n, x] = N;
return F([
{ a: d(x), m: 'C\'est l\'aire d\'un seul triangle. La frise en contient plusieurs, tous superposables.' },
{ a: d(n + x), m: `Tu as additionné. Il y a $${n}$ aires égales à réunir : quelle opération remplace une longue addition ?` },
{ a: d(n * x / 2), m: 'Tu as divisé par $2$. L\'aire donnée est déjà celle d\'un triangle entier.' }
]);
}
case 'Centre de symétrie : lettres':
return /ne possède pas/.test(q.statement)
? [{ a: /^[HINOSXZ]$/, m: 'Tourne cette lettre d\'un demi-tour autour de son milieu : elle garde le même aspect. Elle a donc un centre de symétrie.' }]
: [{ a: /^[AMTUVWY]$/, m: 'Cette lettre a un axe de symétrie vertical : on peut la plier en deux. Mais après un demi-tour, elle a la tête en bas.' },
{ a: /^[BCDEK]$/, m: 'Cette lettre a un axe de symétrie horizontal : on peut la plier en deux. Mais après un demi-tour, elle est tournée de l\'autre côté.' },
{ a: /^[FGJLPQR]$/, m: 'Tourne cette lettre d\'un demi-tour autour de son milieu : elle n\'a plus du tout le même aspect.' }];
case 'Définition de la symétrie centrale (5ème)':
if (/symétrique/.test(q.answer)) return F(q.options.map((x) => ({ a: x, m: 'Dans cette phrase, le centre de la symétrie est le dernier point cité. Est-il au milieu des deux autres ?' })));
return [{ a: /médiatrice/, m: 'Un point de la médiatrice est bien à la même distance des deux points, mais il n\'est pas forcément aligné avec eux.' },
{ a: /extrémité/, m: 'Un point et son image sont à la même distance du centre. À une extrémité du segment, l\'une des deux distances serait nulle.' },
{ a: /plus proche/, m: 'Un point et son image sont à la même distance du centre : il ne peut pas être plus proche de l\'un que de l\'autre.' }];
case 'Angle du demi-tour en symétrie centrale': {
const x = Number((String(q.statement).match(/déjà[^$]*\$(\d+)/) || [])[1]);
return F(x ? [
{ a: `${360 - x}°`, m: 'Avec cet angle, le calque ferait un tour complet et reviendrait à sa place. Une symétrie centrale est un demi-tour.' },
{ a: `${x}°`, m: 'C\'est l\'angle déjà fait. Compare-le à l\'angle d\'un demi-tour : que manque-t-il ?' },
{ a: '180°', m: 'C\'est l\'angle d\'un demi-tour entier. Or le calque en a déjà fait une partie.' }
] : /en tout/.test(q.statement) ? [
{ a: '180°', m: 'C\'est l\'angle d\'une seule symétrie. Ici, on en fait deux, l\'une après l\'autre.' },
{ a: '90°', m: '$90^\\circ$, c\'est un quart de tour. Une seule symétrie fait déjà tourner la figure de plus que cela.' },
{ a: '270°', m: '$270^\\circ$, ce sont trois quarts de tour. Compte plutôt les demi-tours : il y en a un par symétrie.' }
] : [
{ a: '90°', m: '$90^\\circ$, c\'est un quart de tour. Il en faut encore un pour arriver juste en face.' },
{ a: '360°', m: '$360^\\circ$, c\'est un tour complet : la figure revient à sa place de départ.' },
{ a: '45°', m: '$45^\\circ$, c\'est la moitié d\'un quart de tour : on est encore loin d\'arriver en face.' },
{ a: '270°', m: '$270^\\circ$, ce sont trois quarts de tour : la figure a dépassé la position d\'en face.' }
]);
}
case 'Position relative d\'une droite et de son image':
return [{ a: /Perpendiculaires/, m: 'Pour obtenir une droite perpendiculaire, il faudrait un quart de tour. Après un demi-tour, la droite garde sa direction.' },
{ a: /Sécantes/, m: 'Une droite et son image ont la même direction : elles ne peuvent pas se croiser en un seul point.' },
{ a: /Confondues/, m: 'Ce serait vrai si la droite passait par le centre. Relis bien l\'énoncé.' },
{ a: /distinctes/, m: 'Le centre est sur la droite, et il ne bouge pas : l\'image passe donc aussi par ce point.' }];
default: return [];
}
},
familles_5G2() {
return {
1: [
() => {
const ob = pick(OBJETS), m = pick([1, -1]), k = pick([0, 0, 2, 1]), s = pick([1, -1]);
const f = (P) => { let Q = [m * P[0], P[1]]; for (let i = 0; i < k; i++) Q = [-Q[1], Q[0]]; return Q; }, apres = (g) => (P) => g(f(P));
const demi = apres(([x, y]) => [-x, -y]), D = melange([
{ f: demi },
{ f: apres(([x, y]) => [-x, y]), miroir: 1, m: 'C\'est une image dans un miroir : la gauche et la droite sont échangées, mais pas le haut et le bas. Un demi-tour échange les deux.' },
{ f: apres(([x, y]) => [x, -y]), miroir: 1, m: 'C\'est une image dans un miroir : le haut et le bas sont échangés, mais pas la gauche et la droite. Un demi-tour échange les deux.' },
{ f: apres(([x, y]) => [-s * y, s * x]), m: `Ce dessin n'a fait qu'un quart de tour : le ${ob.tige} a changé de direction. Continue de tourner, encore d'un quart de tour.` }
]);
const n = D.findIndex((x) => !x.m) + 1, quart = D.findIndex((x) => x.m && !x.miroir) + 1, [u, v] = D.map((x, i) => (x.miroir ? i + 1 : 0)).filter(Boolean), X = (i) => 39 + 83 * i, cadre = { c: C.gris, w: 1 };
const vu = fig(`Modèle : ${ob.bout} ${ou(ob, f)}. ${D.map((x, i) => `Dessin ${i + 1} : ${ob.bout} ${ou(ob, x.f)}.`).join(' ')}`,
T(116, 44, 'modèle', { a: 'end' }) + rect(124.5, 0, 78, 78, cadre) + objet(ob, f, [163.5, 39], DEPART)
+ D.map((x, i) => T(X(i), 101, i + 1, { g: 700 }) + rect(X(i) - 39, 108, 78, 78, cadre) + objet(ob, x.f, [X(i), 147], IMAGE)).join(''));
return exo({
title: 'Reconnaître un demi-tour', skill: 'Reconnaître l\'image d\'une figure par un demi-tour',
statement: `On fait tourner ${ob.un} d'un demi-tour. Quel dessin obtient-on ?${vu}*Écrire le numéro du dessin.*`, answer: String(n),
hint1: 'Imagine que tu tournes la feuille d\'un demi-tour. Où passe le haut ? Où passe la gauche ?', hint2: `Dans le modèle, la ${ob.bout} est ${ou(ob, f)}. Un demi-tour change **les deux** indications.`,
solution: `Un demi-tour échange le haut et le bas, et aussi la gauche et la droite.\n\nDans le modèle, la ${ob.bout} est ${ou(ob, f)}. Après le demi-tour, elle est ${ou(ob, demi)} : c'est le dessin $${n}$.\n\nLes dessins $${u}$ et $${v}$ sont des images dans un miroir. Le dessin $${quart}$ n'a fait qu'un quart de tour.`,
fautes: D.map((x, i) => ({ a: String(i + 1), m: x.m })).filter((x) => x.m)
});
},
() => {
const u = 27, { fond, place, dedans } = papier(11, 9, u), O = [rnd(5, 6), rnd(4, 5)], [a, b] = cherche(() => [rnd(-4, 4, [0]), rnd(-4, 4, [0])], ([x, y]) => Math.abs(x) !== Math.abs(y));
const de = (x, y) => [O[0] + x, O[1] + y], A = de(a, b), pli = 'Ce point et $A$ sont comme dans un miroir. Pour un demi-tour, le trajet continue dans le même sens, en largeur **et** en hauteur.';
const l = melange([[de(-a, -b)], [de(a, -b), pli], [de(-a, b), pli], [de(-b, -a), 'Tu as échangé les deux déplacements. Refais le trajet de $A$ à $O$ dans le même ordre : en largeur, puis en hauteur.'],
[de(-a - Math.sign(a), -b), 'Compte de nouveau les carreaux en largeur : il doit y en avoir autant de chaque côté de $O$.']]).filter(([P]) => dedans(P));
const n = l.findIndex((x) => !x[1]) + 1, [xA, yA] = place(A), [xO, yO] = place(O);
return exo({
title: 'Symétrique d\'un point sur un quadrillage', skill: 'Construire le symétrique d\'un point',
statement: `Quel point numéroté est le symétrique de $A$ par rapport à $O$ ?${fig(`${COIN} Point A ${dit(A)}, point O ${dit(O)}, ${l.map(([P], i) => `point ${i + 1} ${dit(P)}`).join(', ')}.`,
                fond + numeros(l.map((x) => x[0]), place, C.rouge) + point([xA, yA], C.bleu) + T(xA - 10, yA - 7, 'A', { c: C.bleu, g: 700, h: 1 }) + point([xO, yO]) + T(xO - 10, yO - 7, 'O', { g: 700, h: 1 }))}*Écrire son numéro.*`, answer: String(n),
hint1: 'Compte les carreaux pour aller de $A$ à $O$ : d\'abord en largeur, puis en hauteur.', hint2: `De $A$ à $O$, on avance de ${trajet(-a, -b)}. Refais le même trajet à partir de $O$.`,
solution: `De $A$ à $O$, on avance de ${trajet(-a, -b)}.\n\nOn refait le même trajet à partir de $O$ : on arrive au point $${n}$. Le point $O$ est bien le milieu du segment qui joint $A$ à ce point.`,
fautes: l.map((x, i) => ({ a: String(i + 1), m: x[1] })).filter((x) => x.m)
});
},
() => {
const n = pick([8, 10, 12, 14, 16, 18]), h = n / 2, k = rnd(2, n - 1, [h]), v = k > h ? k - h : k + h, [p] = prenoms(1), R = 88;
const [debut, un, la] = pick([
[`Autour d'une table ronde, $${n}$ places régulièrement espacées sont numérotées dans l'ordre. ${p.nom} est à la place $${k}$.`, 'de la place', 'la place'],
[`Un manège a $${n}$ chevaux régulièrement espacés, numérotés dans l'ordre. ${p.nom} est sur le cheval $${k}$.`, 'du cheval', 'le cheval'],
[`$${n}$ enfants font une ronde, régulièrement espacés. On les numérote dans l'ordre. ${p.nom} a le numéro $${k}$.`, 'de l\'enfant', 'l\'enfant']]);
let s = cercle(0, 0, 58, { fond: C.orange, f: 0.12, c: C.gris, w: 1.4 }) + point([0, 0]);
for (let i = 1; i <= n; i++) { const t = 2 * Math.PI * (i - 1) / n - Math.PI / 2, x = R * Math.cos(t), y = R * Math.sin(t); s += cercle(x, y, 12, { fond: C.bleu, f: 0.18, c: C.bleu, w: 1.5 }) + (i < 4 ? T(x, y + 5, i, { t: 13 }) : ''); }
return exo({
title: 'Juste en face', skill: 'Reconnaître un demi-tour dans une situation',
statement: `${debut} Quel est le numéro ${un} **juste en face** ?${fig(`${n} places régulièrement espacées autour d'un cercle. Les numéros 1, 2 et 3 sont écrits, dans le sens des aiguilles d'une montre.`, s)}`, answer: String(v),
hint1: 'Pour arriver juste en face, on fait un demi-tour. Combien de numéros faut-il avancer ?', hint2: `Un tour complet, c'est $${n}$ numéros. Un demi-tour, c'est $${n} \\div 2 = ${h}$ numéros.`,
solution: `Juste en face, c'est à un demi-tour. Un tour complet compte $${n}$ numéros, un demi-tour en compte $${n} \\div 2 = ${h}$.\n\n${k > h ? `On recule de $${h}$ numéros : $${k} - ${h} = ${v}$` : `On avance de $${h}$ numéros : $${k} + ${h} = ${v}$`}. Juste en face, c'est ${la} $${v}$.`,
fautes: tri(v, [
{ a: k, m: 'C\'est le numéro de départ. On cherche celui qui est de l\'autre côté du cercle, à un demi-tour.' },
{ a: [v + 1, v - 1].filter((x) => x > 0 && x <= n), m: 'Tu y es presque. Compte les pas d\'un numéro au suivant, et non les numéros : le numéro de départ ne compte pas.' },
{ a: h, m: `C'est le nombre de numéros d'un demi-tour. Il faut maintenant avancer d'autant à partir du numéro $${k}$.` },
{ a: k + h, m: `Il n'y a que $${n}$ numéros : après le dernier, on recommence à $1$. Tu peux aussi reculer d'un demi-tour.` },
{ a: [n + 2 - k, (3 * h - k + 1) % n + 1], m: 'Ces deux numéros sont placés comme dans un miroir. Juste en face, le trait qui les joint passe par le centre du cercle.' },
{ a: n - k, m: 'Tu as soustrait le numéro du nombre total. Pour aller juste en face, on avance ou on recule d\'un demi-tour à partir de ce numéro.' },
{ a: [...Array(n)].map((_, i) => i + 1), m: `Ce numéro n'est pas juste en face. Pars du numéro $${k}$ et compte un pas par numéro, jusqu'à la moitié du tour.` }])
});
}
],
2: [
() => {
const n = pick([6, 8]), h = n / 2, N = pick(n === 6 ? ['ABCDEF', 'MNPQRS', 'EFGHIJ'] : ['ABCDEFGH', 'KLMNPQRS']), i = rnd(0, n - 1), j = i + rnd(1, 2), S = (k) => N[k % n];
const [le, du, ecrit] = pick([['le triangle', 'du triangle', (x, y) => `$O${S(x)}${S(y)}$`], ['le segment', 'du segment', (x, y) => `$[${S(x)}${S(y)}]$`], ['la droite', 'de la droite', (x, y) => `$(${S(x)}${S(y)})$`]]);
const P = [...N].map((_, k) => { const t = 2 * Math.PI * (k - 0.5) / n - Math.PI / 2; return [96 * Math.cos(t), 96 * Math.sin(t)]; }), tri3 = /triangle/.test(le), trop = 'Cette figure a tourné autour de $O$, mais pas d\'un demi-tour. Chaque point doit arriver juste en face de lui.';
const A = P[i], B = P[j % n], bout = (X, Y) => [X[0] + (X[0] - Y[0]) * 0.18, X[1] + (X[1] - Y[1]) * 0.18];
const s = polygone(P, { c: C.encre, w: 1.6 }) + P.slice(0, h).map((X, k) => L(...X, ...P[k + h], { c: C.gris, w: 1.2, d: '4 4' })).join('')
+ (tri3 ? polygone([[0, 0], A, B], DEPART) : /droite/.test(le) ? L(...bout(A, B), ...bout(B, A), { c: C.bleu, w: 3 }) : L(...A, ...B, { c: C.bleu, w: 3.4 })) + point([0, 0]) + T(0, 23, 'O', { g: 700, h: 1 }) + P.map((X, k) => nom(X, N[k], [0, 0])).join('');
return qcm({
title: 'Images dans un polygone régulier', skill: 'Trouver l\'image d\'une figure dans une configuration',
statement: `$${N}$ est un ${n === 6 ? 'hexagone' : 'octogone'} régulier de centre $O$.${fig(`Polygone régulier ${N}, sommets dans cet ordre, avec son centre O et ses grandes diagonales en pointillés. En bleu : ${le} ${ecrit(i, j).replace(/\$/g, '')}.`, s)}Quelle est l'image ${du} ${ecrit(i, j)} par la symétrie de centre $O$ ?`,
bon: `${le} ${ecrit(i + h, j + h)}`,
faux: melange([[`${le} ${ecrit(i + 1, j + 1)}`, trop], [`${le} ${ecrit(i + h - 1, j + h - 1)}`, trop], [`${le} ${ecrit(i + h, j)}`, `Le point $${S(j)}$ n'a pas bougé. Un demi-tour déplace tous les points, sauf le centre $O$.`]]
.concat(tri3 ? [[`le triangle $${S(i + h)}${S(j + h)}${S(j + h + 1)}$`, 'Le centre $O$ ne bouge pas : il est encore un sommet du triangle image.']] : [])),
hint1: 'Cherche l\'image de chaque point, l\'un après l\'autre : elle est juste en face, de l\'autre côté de $O$.', hint2: `Le point $${S(i)}$ a pour image le point $${S(i + h)}$.`,
solution: `Le point $O$ est le milieu de $[${S(i)}${S(i + h)}]$ et de $[${S(j)}${S(j + h)}]$ : l'image de $${S(i)}$ est $${S(i + h)}$, et l'image de $${S(j)}$ est $${S(j + h)}$.${tri3 ? ' Le centre $O$ est sa propre image.' : ''}\n\nL'image est donc ${le} ${ecrit(i + h, j + h)}.${/droite/.test(le) ? ' Les deux droites sont bien parallèles.' : ''}`
});
},
() => {
const { fond, place, dedans } = papier(11, 9, 27), presque = 'Ce point n\'est pas à mi-chemin. Compte les carreaux entre les deux angles droits, en largeur puis en hauteur, et prends la moitié.';
const [S, I, O, l] = cherche(() => {
const [a, b] = pick([[2, 3], [3, 2], [1, 3], [3, 1], [2, 4], [4, 2], [3, 4], [4, 3]]).map((x) => x * pick([1, -1])), A = [rnd(0, 11), rnd(0, 9)], c = [rnd(3, 8), rnd(2, 7)], de = (x, y) => [c[0] + x, c[1] + y];
const X = [A, [A[0] + a, A[1]], [A[0], A[1] + b]], Y = X.map((Q) => [2 * c[0] - Q[0], 2 * c[1] - Q[1]]), melee = 'Ce point est au milieu de deux sommets qui ne se correspondent pas. Associe d\'abord les deux angles droits.';
const mal = [a % 2 ? 0 : [a / 2, 0], b % 2 ? 0 : [0, b / 2]].filter(Boolean).map((e) => { const t = pick([1, -1]); return [de(t * e[0], t * e[1]), melee]; });
const autres = tire([[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1]], 4).map(([x, y]) => [de(x, y), presque]).filter(([Q]) => !mal.some(([M]) => dit(M) === dit(Q)));
return [X, Y, c, melange([[c], ...mal.concat(autres).slice(0, 4)])];
}, ([X, Y, c, m]) => X.concat(Y).every(dedans) && m.length === 5 && [0, 1].some((k) => X.every((Q) => Q[k] < c[k]) || X.every((Q) => Q[k] > c[k])) && Math.abs(X[0][0] - c[0]) + Math.abs(X[0][1] - c[1]) > 3 && !m.some(([Q]) => X.concat(Y).some((Z) => dit(Z) === dit(Q))));
const n = l.findIndex((x) => !x[1]) + 1, [dx, dy] = [2 * (O[0] - S[0][0]), 2 * (O[1] - S[0][1])];
return exo({
title: 'Centre d\'un demi-tour sur un quadrillage', skill: 'Retrouver le centre d\'une symétrie centrale',
statement: `Un demi-tour amène le triangle bleu sur le triangle rouge. Autour de quel point numéroté a-t-on tourné ?${fig(`${COIN} Triangle bleu de sommets ${S.map(dit).join(', ')}. Triangle rouge de sommets ${I.map(dit).join(', ')}. ${l.map(([Q], i) => `Point ${i + 1} ${dit(Q)}`).join(', ')}.`,
                fond + polygone(S.map(place), DEPART) + polygone(I.map(place), IMAGE) + numeros(l.map((x) => x[0]), place, C.encre))}*Écrire son numéro.*`, answer: String(n),
hint1: 'Choisis un sommet du triangle bleu. Quel sommet du triangle rouge est son image ?', hint2: 'Les deux angles droits se correspondent. Le centre est au milieu du segment qui joint leurs sommets.',
solution: `Les sommets des deux angles droits se correspondent. Du bleu au rouge, on avance de ${trajet(dx, dy)}.\n\nLe centre est à mi-chemin. À partir du sommet bleu, on avance de ${trajet(dx / 2, dy / 2)} : on arrive au point $${n}$.`,
fautes: l.map((x, i) => ({ a: String(i + 1), m: x[1] })).filter((x) => x.m)
});
},
() => {
const envers = (l) => l.slice().reverse(), ch = cherche(() => Array.from({ length: rnd(3, 4) }, () => pick([0, 2, 5, 6, 8, 9])), (l) => l[0] && l[l.length - 1] && l.some((c) => c === 6 || c === 9) && new Set(l).size > 2 && envers(l).map((c) => RETOURNE[c]).join('') !== l.join(''));
const v = envers(ch).map((c) => RETOURNE[c]), S = (l) => l.join('');
return exo({
title: 'La calculatrice à l\'envers', skill: 'Prévoir l\'effet d\'un demi-tour',
statement: `On fait tourner cette calculatrice d'un demi-tour.${fig(`Calculatrice, les touches en bas. L'écran affiche les chiffres ${ch.join(' ')}, dessinés avec des barres.`, calculatrice(ch))}Quel nombre lit-on alors sur l'écran ?`, answer: S(v),
hint1: 'Après un demi-tour, où se trouve le chiffre qui était à droite ? Et que devient un $6$ ?', hint2: 'Les chiffres $0$, $2$, $5$ et $8$ ont un centre de symétrie : ils gardent le même aspect. Le $6$ et le $9$ s\'échangent.',
solution: `Un demi-tour échange la gauche et la droite : les chiffres se lisent dans l'ordre inverse. Il échange aussi le haut et le bas : un $6$ devient un $9$, et un $9$ devient un $6$.${fig(`La même calculatrice après le demi-tour, les touches en haut. L'écran affiche les chiffres ${v.join(' ')}.`, calculatrice(ch, 1))}On lit $${S(v)}$.`,
fautes: tri(S(v), [
{ a: S(envers(ch)), m: 'L\'ordre des chiffres est bon. Mais un demi-tour échange aussi le haut et le bas : que devient un $6$ ? Et un $9$ ?' },
{ a: S(ch.map((c) => RETOURNE[c])), m: 'Tu as bien retourné chaque chiffre, mais leur ordre change aussi : le chiffre de droite passe à gauche.' },
{ a: S(ch), m: 'C\'est le nombre de départ. Tourne vraiment la feuille d\'un demi-tour et lis de nouveau, de gauche à droite.' }])
});
}
],
3: [
() => {
const l = rnd(4, 5), c = rnd(5, 7), K = l * c, col = (k) => k % c, lig = (k) => (k - col(k)) / c, face = (k) => K - 1 - k, manque = (X, f) => X.filter((k) => !X.includes(f(k))), plis = [(x) => x - 2 * col(x) + c - 1, (x) => (l - 1 - lig(x)) * c + col(x)];
const S = cherche(() => tire([...Array(K).keys()], rnd(7, 9)), (X) => { const m = manque(X, face).length; return m > 2 && m < X.length - 1 && plis.every((f) => manque(X, f).length !== m); }).sort((x, y) => x - y), M = manque(S, face), m = M.length, k = M[0], case_ = (x) => `ligne $${lig(x) + 1}$, colonne $${col(x) + 1}$`;
const dessin = (couleur, description) => grille(l, c, (i, j) => couleur(i * c + j), { u: 36, dit: description, plus: (u) => point([c * u / 2, l * u / 2]) + T(c * u / 2 + 11, l * u / 2 - 6, 'O', { g: 700, h: 1 }) });
const bleus = [...Array(l).keys()].map((i) => [i, S.filter((x) => lig(x) === i).map((x) => col(x) + 1)]).filter(([, x]) => x.length).map(([i, x]) => `ligne ${i + 1}, ${pl(x.length, 'colonne')} ${liste(x)}`).join(' ; ');
return exo({
title: 'Mosaïque à compléter', skill: 'Compléter une figure pour qu\'elle ait un centre de symétrie',
statement: `Cette mosaïque doit avoir le point $O$ pour centre de symétrie.${dessin((x) => (S.includes(x) ? C.bleu : null), `Mosaïque de ${l} lignes et ${c} colonnes, de centre O. Carreaux bleus : ${bleus}. Les autres sont vides.`)}Combien de carreaux faut-il encore colorier en bleu, au minimum ?`, answer: String(m),
hint1: 'Prends les carreaux bleus un par un. Le carreau symétrique par rapport à $O$ est-il déjà bleu ?', hint2: `Le carreau de la ${case_(k)}, a pour symétrique celui de la ${case_(face(k))} : il faut le colorier.`,
solution: `On cherche le symétrique de chaque carreau bleu. S'il est vide, on le colorie (en rouge ici).${dessin((x) => (S.includes(x) ? C.bleu : S.includes(face(x)) ? C.rouge : null), `La même mosaïque, complétée. ${m} carreaux rouges sont les symétriques des carreaux bleus qui étaient seuls.`)}Il faut colorier $${m}$ carreaux. Les autres carreaux bleus sont déjà symétriques deux par deux${K % 2 && S.includes((K - 1) / 2) ? ', et celui du centre est son propre symétrique' : ''}.`,
fautes: tri(m, [
{ a: S.length, m: 'Tu as ajouté un carreau pour chaque carreau bleu. Regarde mieux : certains ont déjà leur symétrique, ils n\'ont besoin de rien.' },
{ a: S.length + m, m: 'C\'est le nombre de carreaux bleus à la fin. On demande seulement ceux qu\'il faut ajouter.' },
{ a: plis.map((f) => manque(S, f).length), m: 'C\'est ce qu\'il faudrait pour un pliage. Ici, on fait un demi-tour : la gauche passe à droite **et** le haut passe en bas.' }])
});
},
() => {
const titre = 'Justification à remettre dans l\'ordre', competence = 'Rédiger une justification avec une symétrie centrale', a = rnd(35, 80), b = rnd(35, 80, [a]), x = 180 - a - b, g = (s) => `\\widehat{${s}}`;
if (rnd(0, 2)) {
const [D, E, F] = pick(['ABC', 'DEF', 'KLM', 'RST']);
return ordre({
titre, competence, redaction: true, sujet: `Le triangle $${D}'${E}'${F}'$ est le symétrique du triangle $${D}${E}${F}$ par rapport à un point $O$. On sait que $${g(D)} = ${a}^\\circ$ et $${g(E)} = ${b}^\\circ$. On veut démontrer que $${g(`${F}'`)} = ${x}^\\circ$.`,
etapes: [`Dans le triangle $${D}${E}${F}$, la somme des trois angles est $180^\\circ$.`, `On en déduit le troisième angle : $${g(F)} = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${x}^\\circ$.`,
`Par la symétrie de centre $O$, cet angle a pour image $${g(`${F}'`)}$. Or, une symétrie centrale conserve les angles.`, `Les deux angles ont donc la même mesure : $${g(`${F}'`)} = ${x}^\\circ$.`],
retenir: 'On travaille d\'abord dans la figure connue. Ensuite, on cite la propriété de la symétrie, puis on conclut avec « donc ».', indice: 'Par quel triangle commencer : celui dont on connaît deux angles, ou son image ?'
});
}
const [A, B, D, E, M, N] = pick(['ABCDMN', 'EFGHMN', 'RSTUKL']);
return ordre({
titre, competence, redaction: true, sujet: `$${A}${B}${D}${E}$ est un parallélogramme de centre $O$. Le point $${M}$ est sur le côté $[${A}${B}]$. La droite $(${M}O)$ coupe le côté $[${D}${E}]$ en $${N}$. On veut démontrer que $O${M} = O${N}$.`,
etapes: [`Le point $O$ est le centre de symétrie du parallélogramme : le côté $[${A}${B}]$ a pour image le côté $[${D}${E}]$.`, `Le point $${M}$ est sur $[${A}${B}]$, donc son image, notée $P$, est sur $[${D}${E}]$.`,
`De plus, $P$ est sur la droite $(${M}O)$ : un point, son image et le centre sont alignés.`, `Le point $P$ est donc le point commun à $[${D}${E}]$ et à $(${M}O)$ : c'est $${N}$.`, `Ainsi, $O$ est le milieu de $[${M}${N}]$, donc $O${M} = O${N}$.`],
retenir: 'Une droite qui passe par le centre d\'un parallélogramme coupe deux côtés opposés en deux points symétriques.', indice: 'Que sait-on du centre d\'un parallélogramme ? C\'est le point de départ.'
});
},
() => {
const r = rnd(5, 9), d = rnd(2 * r + 1, Math.floor(2.7 * r)), barre = rnd(0, 1), u = 300 / (2 * (d + r)), R = r * u, X = d * u, e = barre ? d - r : d + r, bord = barre ? X - R : X + R, y = barre ? -20 : -R - 14;
const s = rect(-X + R, -6, 2 * (X - R), 12, { fond: C.gris, f: 0.35, w: 1.6 }) + cercle(-X, 0, R, DEPART) + cercle(X, 0, R, IMAGE) + L(-X, 0, -X, -R, { c: C.bleu, w: 1.8 }) + T(-X - 4, -R / 2 + 4, `${r} cm`, { a: 'end', t: 12 })
+ point([-X, 0], C.bleu) + T(-X - 11, 6, 'C', { c: C.bleu, g: 700 }) + point([0, 0]) + T(0, 24, 'O', { g: 700 }) + mesure(-X, 0, R + 16, `${d} cm`, 18) + mesure(-bord, bord, y, '?', -7);
const quoi = barre ? 'la longueur de la barre entre les deux boules' : 'la longueur totale de l\'haltère', moitie = barre ? `$${d} - ${r} = ${e}$` : `$${r} + ${d} = ${e}$`;
return exo({
title: 'Longueur d\'un haltère', skill: 'Calculer une longueur avec un centre de symétrie',
statement: `Le point $O$ est le centre de symétrie de cet haltère. Le point $C$ est le centre de la boule de gauche.${fig(`Haltère : deux boules identiques reliées par une barre. Rayon de la boule de gauche : ${r} cm. De C à O : ${d} cm. Un point d'interrogation marque ${quoi}.`, s)}Quelle est ${quoi}, en cm ?`, answer: String(2 * e),
hint1: `Calcule d'abord la moitié gauche ${barre ? 'de la barre' : 'de l\'haltère'}. Que sais-tu de l'autre moitié ?`, hint2: `Du bord de la boule${barre ? '' : ', tout à gauche,'} jusqu'à $O$, il y a ${moitie} cm.`,
solution: `Du bord de la boule${barre ? '' : ', tout à gauche,'} jusqu'à $O$, il y a ${moitie} cm.\n\nUn demi-tour autour de $O$ amène la moitié gauche sur la moitié droite. Il conserve les longueurs : la moitié droite mesure aussi $${e}$ cm.\n\n${quoi[0].toUpperCase()}${quoi.slice(1)} est $2 \\times ${e} = ${2 * e}$ cm.`,
fautes: tri(2 * e, barre ? [
{ a: e, m: 'C\'est la moitié gauche de la barre. De l\'autre côté de $O$, il y en a autant.' },
{ a: 2 * d, m: 'C\'est la distance entre les centres des deux boules. Une partie de cette longueur est à l\'intérieur des boules.' },
{ a: 2 * d - r, m: 'Tu as enlevé un seul rayon. Or la barre s\'arrête au bord de chacune des deux boules.' },
{ a: 2 * d - 4 * r, m: 'Tu as enlevé deux diamètres. Entre les deux centres, il n\'y a que la moitié de chaque boule.' },
{ a: 2 * (d + r), m: 'C\'est la longueur totale de l\'haltère. On demande seulement la barre, entre les deux boules.' }
] : [
{ a: e, m: 'C\'est la moitié gauche, du bord jusqu\'à $O$. De l\'autre côté de $O$, il y en a autant.' },
{ a: 2 * d, m: 'C\'est la distance entre les centres des deux boules. L\'haltère continue un peu de chaque côté.' },
{ a: 2 * d + r, m: 'Tu as ajouté un seul rayon. Or l\'haltère dépasse des deux côtés.' },
{ a: 2 * d + 4 * r, m: 'Tu as ajouté deux diamètres. Or la moitié de chaque boule est déjà comptée entre les deux centres.' }])
});
}
],
4: [
() => {
const l = rnd(5, 8), c = rnd(6, 9), K = l * c, k = rnd(c + 1, K - c, K % 2 ? [(K + 1) / 2] : []), v = K + 1 - k, i = Math.ceil(k / c) - 1, j = k - i * c - 1;
const vus = [...Array(c + 2).keys()].map((x) => x + 1).concat(K), num = (u) => vus.map((x) => T(((x - 1) % c + 0.5) * u, (Math.ceil(x / c) - 0.5) * u + 5, x, { t: 13 })).join('') + point([c * u / 2, l * u / 2], C.rouge) + T(c * u / 2 + 10, l * u / 2 - 6, 'O', { c: C.rouge, g: 700, h: 1 });
return exo({
title: 'Case symétrique sur un plateau numéroté', skill: 'Trouver une règle avec un centre de symétrie',
statement: `Les cases de ce plateau sont numérotées de $1$ à $${K}$, de gauche à droite, puis ligne après ligne. Le point $O$ est le centre du plateau.${grille(l, c, () => null, { u: 32, dit: `Plateau de ${l} lignes et ${c} colonnes, de centre O. Les cases sont numérotées de 1 à ${K}, de gauche à droite, puis ligne après ligne.`, plus: num })}Quel est le numéro de la case symétrique de la case $${k}$ par rapport à $O$ ?`, answer: String(v),
hint1: 'Commence par les coins. Quelle case est la symétrique de la case $1$ ? Et de la case $2$ ?', hint2: `La case $1$ a pour symétrique la case $${K}$, et la case $2$ a pour symétrique la case $${K - 1}$. Que remarques-tu si tu additionnes les deux numéros ?`,
solution: `Le demi-tour échange la première case et la dernière : $1$ et $${K}$. Il échange aussi $2$ et $${K - 1}$, puis $3$ et $${K - 2}$.\n\nQuand un numéro augmente de $1$, l'autre diminue de $1$ : la somme des deux numéros est toujours $${K + 1}$.\n\n$${K + 1} - ${k} = ${v}$ : la case symétrique porte le numéro $${v}$.`,
fautes: tri(v, [
{ a: k, m: 'C\'est la case de départ. Sa symétrique est de l\'autre côté de $O$, à la même distance.' },
{ a: [K - k, K + 2 - k], m: 'C\'est tout près. Contrôle ta règle avec la case $1$ : sa symétrique est dans le coin opposé. Quel est son numéro ?' },
{ a: i * c + c - j, m: 'Cette case est sur la même ligne que la case de départ : c\'est l\'image par un pliage. Un demi-tour échange aussi le haut et le bas.' },
{ a: (l - 1 - i) * c + j + 1, m: 'Cette case est dans la même colonne que la case de départ : c\'est l\'image par un pliage. Un demi-tour échange aussi la gauche et la droite.' }])
});
},
() => {
const h = rnd(9, 24), a = rnd(2, h - 1), b = a + h, [p, r] = prenoms(2), t = rnd(-60, 60, [0]) * Math.PI / 180, X = 84 * Math.cos(t), Y = 84 * Math.sin(t), nacelle = (x, y, k, c) => cercle(x, y, 17, { fond: C.fond, f: 1 }) + cercle(x, y, 17, { fond: c, f: 0.2, c }) + T(x, y + 5, k, { t: 13 });
const s = L(0, 0, -44, 122, { c: C.gris, w: 4 }) + L(0, 0, 44, 122, { c: C.gris, w: 4 }) + L(-64, 122, 64, 122, { c: C.gris, w: 4 }) + cercle(0, 0, 84, { c: C.encre, w: 2.4 }) + L(-X, -Y, X, Y, { c: C.gris, w: 1.4, d: '4 4' }) + point([0, 0]) + nacelle(-X, -Y, a, C.bleu) + nacelle(X, Y, b, C.rouge);
return exo({
title: 'Nacelles d\'une grande roue', skill: 'Raisonner avec un demi-tour et un tour complet',
statement: `Les nacelles d'une grande roue sont régulièrement espacées et numérotées dans l'ordre, à partir de $1$. ${p.nom} est dans la nacelle $${a}$. Juste en face, ${r.nom} est dans la nacelle $${b}$. Le dessin montre seulement ces deux nacelles.${fig(`Grande roue. Seules deux nacelles sont dessinées, face à face : la nacelle ${a} et la nacelle ${b}.`, s)}Combien de nacelles cette roue a-t-elle en tout ?`, answer: String(2 * h),
hint1: 'D\'une nacelle à celle d\'en face, on fait un demi-tour. De combien de numéros avance-t-on ?', hint2: `De la nacelle $${a}$ à la nacelle $${b}$, on avance de $${b} - ${a} = ${h}$ numéros. C'est un demi-tour.`,
solution: `Les deux nacelles sont symétriques par rapport au centre de la roue. De l'une à l'autre, on fait un demi-tour et on avance de $${b} - ${a} = ${h}$ numéros.\n\nUn tour complet, ce sont deux demi-tours : $2 \\times ${h} = ${2 * h}$. La roue a $${2 * h}$ nacelles.`,
fautes: tri(2 * h, [
{ a: h, m: 'C\'est le nombre de nacelles sur un demi-tour. Il reste l\'autre moitié de la roue.' },
{ a: 2 * h - 2, m: `Tu as compté les nacelles qui sont entre les deux, de chaque côté. Il manque celles ${p.de} et ${r.de}.` },
{ a: 2 * h + 2, m: `Tu as compté deux fois les nacelles ${p.de} et ${r.de} : une fois dans chaque moitié.` },
{ a: a + b, m: 'Tu as additionné les deux numéros. Cherche plutôt de combien de numéros on avance pour aller de l\'une à l\'autre.' },
{ a: [b, 2 * b], m: 'Tu as utilisé seulement le plus grand numéro. Un demi-tour, c\'est l\'écart entre les deux : de combien avance-t-on de l\'un à l\'autre ?' }])
});
},
() => {
const Q = [[7, 25], [10, 26], [18, 30], [32, 40]], [[x, AD], [w, MN], m, B] = cherche(() => { const e = pick(Q), f = pick(Q), a = rnd(10, 32); return [e, f, a, 2 * a + pick([1, -1]) * f[0] - e[0]]; }, ([, , a, y]) => y > 31 && y < 61 && y - a > 7 && Math.abs(y - 2 * a) > 3);
const N = B - m, v = B + MN + AD, P = plan({ A: [0, 0], B: [B, 0], C: [B + x, 24], D: [x, 24], M: [m, 0], N: [x + N, 24], O: [(B + x) / 2, 12] }, 280, 190), dedans = P.O;
const s = polygone([P.A, P.M, P.N, P.D], { fond: C.vert, f: 0.28, c: C.vert, w: 0 }) + polygone([P.A, P.B, P.C, P.D]) + L(...P.M, ...P.N, { c: C.orange, w: 4 }) + point(P.O) + T(P.O[0] + 14, P.O[1] + 5, 'O', { g: 700, h: 1 }) + 'ABCDMN'.split('').map((k) => (k === 'M' ? T(P.M[0] + 9, P.M[1] + 17, k, { g: 700 }) : nom(P[k], k, dedans))).join('')
+ T((P.A[0] + P.M[0]) / 2 + 2, P.A[1] + 18, `${m} m`, { t: 13 }) + cote(P.A, P.D, `${AD} m`, dedans, { t: 13 }) + mesure(P.A[0], P.B[0], P.A[1] + 36, `${B} m`, 17);
return exo({
title: 'Clôture d\'une parcelle', skill: 'Résoudre un problème avec le centre d\'un parallélogramme',
statement: `Un champ a la forme d'un parallélogramme $ABCD$ de centre $O$. Un chemin droit, en orange, passe par $O$ et va de $M$ à $N$. On sait que $AB = ${B}$ m, $AD = ${AD}$ m, $AM = ${m}$ m et $MN = ${MN}$ m.${fig('Parallélogramme ABCD de centre O. Le point M est sur le côté AB, le point N est sur le côté CD. Le segment MN passe par O. La parcelle AMND est coloriée en vert.', s)}On clôture tout le tour de la parcelle verte $AMND$. Quelle longueur de clôture faut-il, en mètres ?`, answer: String(v),
hint1: 'Il manque la longueur $ND$. Quelle est l\'image du segment $[ND]$ par la symétrie de centre $O$ ?', hint2: `Le demi-tour autour de $O$ amène $N$ sur $M$, et $D$ sur $B$. Donc $ND = MB = ${B} - ${m} = ${N}$ m.`,
solution: `Le point $O$ est le centre de symétrie du parallélogramme. Le demi-tour autour de $O$ échange $M$ et $N$, et il échange $B$ et $D$ : l'image de $[ND]$ est $[MB]$.\n\nUne symétrie centrale conserve les longueurs : $ND = MB = ${B} - ${m} = ${N}$ m.\n\nLa clôture mesure $${m} + ${MN} + ${N} + ${AD} = ${v}$ m.`,
fautes: tri(v, [
{ a: 2 * m + MN + AD, m: 'Tu as pris $ND = AM$. Cherche l\'image de $D$ par la symétrie de centre $O$ : ce n\'est pas $A$.' },
{ a: m + MN + AD, m: 'Il manque un côté de la parcelle : $[ND]$. Quelle est son image par la symétrie de centre $O$ ?' },
{ a: m + B + MN + AD, m: 'Tu as additionné toutes les longueurs de l\'énoncé. Suis le bord de la parcelle verte avec le doigt : le côté $[AB]$ n\'y est pas en entier.' },
{ a: 2 * (B + AD), m: 'C\'est le périmètre du champ entier. La clôture entoure seulement la parcelle verte.' }])
});
},
() => {
const [b, g, d] = pick([[5, 4, 6], [6, 5, 7], [4, 5, 6], [7, 5, 6], [6, 4, 5], [5, 6, 7], [8, 5, 7], [7, 6, 8]]), n = rnd(9, 24), pair = n % 2 === 0, fin = pair ? g : d, v = n * b + g + fin;
const x = (b * b + g * g - d * d) / (2 * b), y = Math.sqrt(g * g - x * x), u = 250 / (3 * b), W = (k, haut) => [(k * b + (haut ? x : 0)) * u, haut ? 0 : y * u], X = 90, H = y * u + 34, modele = [[X, y * u], [X + b * u, y * u], [X + x * u, 0]], centre = [X + (b + x) * u / 3, y * u * 2 / 3];
let s = polygone(modele, DEPART) + cote(modele[0], modele[1], `${b} cm`, centre) + cote(modele[0], modele[2], `${g} cm`, centre) + cote(modele[1], modele[2], `${d} cm`, centre), f = '';
for (let k = 0; k < 5; k++) { const q = Math.floor(k / 2), t = k % 2 ? [W(q + 1), W(q, 1), W(q + 1, 1)] : [W(q), W(q + 1), W(q, 1)]; f += polygone(t.map(([z, e]) => [z, e + H]), k % 2 ? IMAGE : DEPART); }
s += f + T(W(3)[0] + 14, H + y * u / 2 + 5, '…', { t: 22, a: 'start' });
return exo({
title: 'Périmètre d\'une frise de triangles', skill: 'Raisonner sur une frise construite par demi-tours',
statement: `Voici un triangle et le début d'une frise. Chaque triangle est l'image du précédent par un demi-tour autour du milieu de leur côté commun.${fig(`Triangle bleu : base ${b} cm, côté gauche ${g} cm, côté droit ${d} cm. En dessous, les cinq premiers triangles de la frise, serrés les uns contre les autres : un bleu pointe en haut, un rouge pointe en bas, et ainsi de suite. La frise continue vers la droite.`, s)}La frise complète compte $${n}$ triangles. Quel est son périmètre, en cm ?`, answer: String(v),
hint1: 'Quels côtés sont sur le bord de la frise ? Essaie avec deux, puis trois, puis quatre triangles.', hint2: `En haut ou en bas, chaque triangle apporte un seul côté : celui de $${b}$ cm. Il faut encore ajouter les deux bouts de la frise.`,
solution: `Un côté commun à deux triangles est à l'intérieur de la frise : il ne compte pas.\n\nEn haut ou en bas, chaque triangle apporte un seul côté de $${b}$ cm : $${n} \\times ${b} = ${n * b}$ cm.\n\nÀ gauche, la frise se termine par un côté de $${g}$ cm. À droite, le triangle numéro $${n}$ est tourné comme le ${pair ? 'deuxième' : 'premier'} : la frise se termine par un côté de $${fin}$ cm.\n\nLe périmètre est $${n * b} + ${g} + ${fin} = ${v}$ cm.`,
fautes: tri(v, [
{ a: n * (b + g + d), m: 'Tu as compté tous les côtés de tous les triangles. Un côté commun à deux triangles est à l\'intérieur de la frise, pas sur son bord.' },
{ a: n * b, m: 'C\'est la longueur du haut et du bas réunis. Il manque les deux bouts de la frise.' },
{ a: n * b + g + (pair ? d : g), m: 'Le haut et le bas sont justes. Vérifie le bout de droite : dans quel sens est tourné le dernier triangle ?' },
{ a: 2 * n * b + g + fin, m: `Tu as compté $${n}$ côtés en haut et $${n}$ en bas. Or chaque triangle n'en a qu'un : soit en bas, soit en haut.` }])
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5G2"] = "5ebdd4";
