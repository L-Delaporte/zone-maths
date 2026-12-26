// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/4N2.js : ne pas modifier.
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
generate4N2(tier = 1, mastery = 0) {
return this._h4_run('4N2', tier, mastery);
},
_h4_prodSol(lhs, nums, dens, opts = {}) {
const { lead = '', sign = '' } = opts;
const N = nums.slice(), D = dens.slice(), fac = [];
for (let i = 0; i < N.length; i++) {
for (let j = 0; j < D.length; j++) {
if (N[i] > 1 && N[i] === D[j]) { fac.push(N[i]); N[i] = 1; D[j] = 1; break; }
}
}
for (let i = 0; i < N.length; i++) {
for (let j = 0; j < D.length; j++) {
const g = this.gcd(N[i], D[j]);
if (g > 1) { fac.push(g); N[i] /= g; D[j] /= g; }
}
}
const prod = a => a.reduce((x, y) => x * y, 1);
const R = `${sign}${this.formatFraction(prod(N), prod(D))}`;
const head = `${lhs} = ${lead ? `${lead} = ` : ''}${sign}\\frac{${nums.join(' \\times ')}}{${dens.join(' \\times ')}}`;
if (!fac.length) return `$$${head} = ${R}$$`;
const n1 = N.filter(x => x > 1), d1 = D.filter(x => x > 1);
const pre = lhs ? `${lhs} = ` : '';
let end;
if (n1.length <= 1 && d1.length <= 1) end = `${pre}${R}`;
else if (!d1.length) end = `${pre}${sign}${n1.join(' \\times ')} = ${R}`;
else end = `${pre}${sign}\\frac{${n1.length ? n1.join(' \\times ') : '1'}}{${d1.join(' \\times ')}} = ${R}`;
const names = fac.map(g => `$${g}$`);
const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} et ${names[names.length - 1]}` : names[0];
return `$$${head}$$\nOn simplifie avant de multiplier (facteur${fac.length > 1 ? 's' : ''} commun${fac.length > 1 ? 's' : ''} : ${list}) :\n$$${end}$$`;
},
_h4_sumSol(lhs, a, b, op, p, q) {
const L = b * q / this.gcd(b, q);
const A = a * L / b, P = p * L / q, T = op === '+' ? A + P : A - P;
const chain = [`${this._h4_fr(a, b)} ${op} ${this._h4_fr(p, q)}`];
if (b !== L || q !== L) chain.push(`\\frac{${A}}{${L}} ${op} \\frac{${P}}{${L}}`);
chain.push(this._h4_fr(T, L, false));
if (this.gcd(Math.abs(T), L) > 1) chain.push(this._h4_fr(T, L));
return `$$${lhs} = ${chain.join(' = ')}$$`;
},
_h4_base4N2(tier = 1, mastery = 0) {
const t = this.resolveTier(tier);
if (t === 1) {
const subType = this.randChoice(['prod_two', 'prod_int_frac', 'cross_simplify', 'prod_three']);
if (subType === 'prod_two') {
const a = this.randInt(2, 9);
const b = this.randInt(3, 12, [a]);
const c = this.randInt(2, 9);
const d = this.randInt(3, 12, [c]);
const num = a * c;
const den = b * d;
const [sN, sD] = this.simplifyFraction(num, den);
return {
chapterId: '4N2',
tier: 1,
title: "Produit de deux fractions",
statement: `Calculer et simplifier si possible :\n$$P = \\frac{${a}}{${b}} \\times \\frac{${c}}{${d}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 2/5",
hint1: "Pour multiplier deux fractions, multiplie les numérateurs entre eux et les dénominateurs entre eux.",
solution: this._h4_prodSol('P', [a, c], [b, d])
};
} else if (subType === 'prod_int_frac') {
const k = this.randInt(2, 10);
const a = this.randInt(1, 8);
const b = this.randInt(3, 12, [a]);
const num = k * a;
const [sN, sD] = this.simplifyFraction(num, b);
return {
chapterId: '4N2',
tier: 1,
title: "Produit d'un entier et d'une fraction",
statement: `Calculer et simplifier si possible :\n$$P = ${k} \\times \\frac{${a}}{${b}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 4/3",
hint1: `Écris $${k} = \\frac{${k}}{1}$ : multiplie l'entier directement par le numérateur.`,
solution: this._h4_prodSol('P', [k, a], [b])
};
} else if (subType === 'cross_simplify') {
const a = this.randInt(2, 9);
const b = this.randInt(3, 15);
const c = this.randInt(4, 15, [a, b]);
const num = a * b;
const den = b * c;
const [sN, sD] = this.simplifyFraction(a, c);
return {
chapterId: '4N2',
tier: 1,
title: "Multiplication de fractions avec simplification croisée",
statement: `Calculer et simplifier si possible :\n$$P = \\frac{${a}}{${b}} \\times \\frac{${b}}{${c}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 1/2",
hint1: `Remarque que le nombre $${b}$ apparaît à la fois au dénominateur et au numérateur : tu peux simplifier directement par $${b}$ !`,
solution: this._h4_prodSol('P', [a, b], [b, c])
};
} else {
const b = this.randInt(2, 5);
const c = this.randInt(b + 1, 9);
const f = this.randInt(c + 1, 15);
const [sN, sD] = this.simplifyFraction(1, f);
return {
chapterId: '4N2',
tier: 1,
title: "Produit de trois fractions en cascade",
statement: `Calculer et simplifier si possible :\n$$P = \\frac{1}{${b}} \\times \\frac{${b}}{${c}} \\times \\frac{${c}}{${f}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
hint1: `Simplifie les $${b}$ et les $${c}$ qui apparaissent à la fois en haut et en bas avant de calculer.`,
solution: `En simplifiant les facteurs communs $${b}$ et $${c}$ :\n$$P = \\frac{1 \\times \\cancel{${b}} \\times \\cancel{${c}}}{\\cancel{${b}} \\times \\cancel{${c}} \\times ${f}} = \\frac{1}{${f}}$$`
};
}
} else if (t === 2) {
const subType = this.randChoice(['div_two', 'inverse_def', 'div_int_frac', 'div_frac_int']);
if (subType === 'div_two') {
let a, b, c, d;
do {
a = this.randInt(2, 9);
b = this.randInt(2, 9, [a]);
c = this.randInt(2, 9);
d = this.randInt(2, 9, [c]);
} while (this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1);
const num = a * d;
const den = b * c;
const [sN, sD] = this.simplifyFraction(num, den);
return {
chapterId: '4N2',
tier: 2,
title: "Division de fractions (Multiplier par l'inverse)",
statement: `Calculer et simplifier si possible :\n$$Q = \\frac{${a}}{${b}} \\div \\frac{${c}}{${d}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 3/4",
hint1: `Diviser par une fraction revient à multiplier par son inverse : $\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}}$.`,
solution: this._h4_prodSol('Q', [a, d], [b, c], { lead: `\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}}` })
};
} else if (subType === 'inverse_def') {
const a = this.randInt(2, 12);
let b = this.randInt(2, 12, [a]);
while (this.gcd(a, b) !== 1) b = this.randInt(2, 12, [a]);
return {
chapterId: '4N2',
tier: 2,
title: "Inverse d'une fraction",
statement: `Quel est l'inverse de la fraction $\\frac{${a}}{${b}}$ ? (Donner sous la forme a/b)`,
type: 'exact',
answer: `${b}/${a}`,
hint1: "L'inverse d'une fraction non nulle $\\frac{a}{b}$ est $\\frac{b}{a}$.",
solution: `L'inverse de $\\frac{${a}}{${b}}$ est :\n$$\\frac{1}{\\frac{${a}}{${b}}} = \\frac{${b}}{${a}}$$`
};
} else if (subType === 'div_int_frac') {
const k = this.randInt(2, 9);
const a = this.randInt(1, 6);
let b = this.randInt(2, 9, [a]);
while (this.gcd(a, b) !== 1) b = this.randInt(2, 9, [a]);
const num = k * b;
const den = a;
const [sN, sD] = this.simplifyFraction(num, den);
return {
chapterId: '4N2',
tier: 2,
title: "Division d'un entier par une fraction",
statement: `Calculer et simplifier si possible :\n$$D = ${k} \\div \\frac{${a}}{${b}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 6/5",
hint1: `Diviser par $\\frac{${a}}{${b}}$ revient à multiplier par son inverse $\\frac{${b}}{${a}}$ : $${k} \\times \\frac{${b}}{${a}}$.`,
solution: this._h4_prodSol('D', [k, b], [a], { lead: `${k} \\times \\frac{${b}}{${a}}` })
};
} else {
const a = this.randInt(2, 9);
let b = this.randInt(2, 9, [a]);
while (this.gcd(a, b) !== 1) b = this.randInt(2, 9, [a]);
const k = this.randInt(2, 6);
const num = a;
const den = b * k;
const [sN, sD] = this.simplifyFraction(num, den);
return {
chapterId: '4N2',
tier: 2,
title: "Division d'une fraction par un entier",
statement: `Calculer et simplifier si possible :\n$$D = \\frac{${a}}{${b}} \\div ${k}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 2/15",
hint1: `Diviser par $${k}$ revient à multiplier par son inverse $\\frac{1}{${k}}$ : $\\frac{${a}}{${b}} \\times \\frac{1}{${k}}$.`,
solution: this._h4_prodSol('D', [a, 1], [b, k], { lead: `\\frac{${a}}{${b}} \\times \\frac{1}{${k}}` })
};
}
} else if (t === 3) {
const subType = this.randChoice(['add_mult', 'sub_mult', 'par_mult', 'div_add']);
if (subType === 'add_mult') {
const b = this.randChoice([2, 3, 5]);
let a; do { a = this.randInt(1, 4); } while (this.gcd(a, b) !== 1);
const d = this.randChoice([2, 4]);
let c; do { c = this.randInt(1, 3); } while (this.gcd(c, d) !== 1);
const f = this.randChoice([3, 5]);
let e; do { e = this.randInt(1, 3); } while (this.gcd(e, f) !== 1);
const prodNum = c * e;
const prodDen = d * f;
const numTotal = a * prodDen + prodNum * b;
const denTotal = b * prodDen;
const [sN, sD] = this.simplifyFraction(numTotal, denTotal);
const [pN, pD] = this.simplifyFraction(prodNum, prodDen);
return {
chapterId: '4N2',
tier: 3,
title: "Opérations combinées : addition et produit",
statement: `Calculer et simplifier si possible :\n$$A = \\frac{${a}}{${b}} + \\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 7/10",
hint1: `La multiplication est prioritaire : calcule d'abord $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${prodNum}}{${prodDen}}$, puis additionne avec $\\frac{${a}}{${b}}$.`,
solution: `1. Multiplication prioritaire :\n${this._h4_prodSol(`\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}`, [c, e], [d, f])}\n2. Addition, au même dénominateur :\n${this._h4_sumSol('A', a, b, '+', pN, pD)}`
};
} else if (subType === 'sub_mult') {
const b = this.randChoice([2, 3]);
let a; do { a = this.randInt(2, 5); } while (this.gcd(a, b) !== 1);
const c = 1;
const d = this.randChoice([2, 3]);
const e = 1;
const f = this.randChoice([4, 5]);
const prodNum = c * e;
const prodDen = d * f;
const numTotal = a * prodDen - prodNum * b;
const denTotal = b * prodDen;
const [sN, sD] = this.simplifyFraction(numTotal, denTotal);
return {
chapterId: '4N2',
tier: 3,
title: "Opérations combinées : soustraction et produit",
statement: `Calculer et simplifier si possible :\n$$B = \\frac{${a}}{${b}} - \\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 11/12",
hint1: `Calcule d'abord le produit prioritaire $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}}$, puis soustrais.`,
solution: `1. Produit : $\\frac{${c}}{${d}} \\times \\frac{${e}}{${f}} = \\frac{${prodNum}}{${prodDen}}$.\n2. Différence, au même dénominateur :\n${this._h4_sumSol('B', a, b, '-', prodNum, prodDen)}`
};
} else if (subType === 'par_mult') {
const b = this.randChoice([4, 5, 6, 7, 9]);
const a = this.randInt(1, 3);
const c = this.randInt(1, 3);
const sumNum = a + c;
const f = this.randChoice([3, 5, 7]);
let e; do { e = this.randInt(1, 4); } while (this.gcd(e, f) !== 1);
const numTotal = sumNum * e;
const denTotal = b * f;
const [sN, sD] = this.simplifyFraction(numTotal, denTotal);
const [rN, rD] = this.simplifyFraction(sumNum, b);
const sumF = this.formatFraction(sumNum, b);
return {
chapterId: '4N2',
tier: 3,
title: "Opérations combinées avec parenthèses prioritaires",
statement: `Calculer et simplifier si possible :\n$$C = \\left(\\frac{${a}}{${b}} + \\frac{${c}}{${b}}\\right) \\times \\frac{${e}}{${f}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 4/5",
hint1: `Les parenthèses sont prioritaires : calcule d'abord $\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${b}}$, puis multiplie par $\\frac{${e}}{${f}}$.`,
solution: `1. Parenthèse prioritaire :\n$$\\frac{${a}}{${b}} + \\frac{${c}}{${b}} = \\frac{${sumNum}}{${b}}${rD !== b ? ` = ${sumF}` : ''}$$\n2. Produit :\n${this._h4_prodSol('C', [rN, e], rD === 1 ? [f] : [rD, f], { lead: `${sumF} \\times \\frac{${e}}{${f}}` })}`
};
} else {
const a = this.randChoice([1, 3, 5]);
const b = 2;
const c = this.randChoice([3, 5]);
const d = 4;
const divNum = a * d;
const divDen = b * c;
const e = this.randChoice([1, 2]);
const f = 3;
const [sDivN, sDivD] = this.simplifyFraction(divNum, divDen);
const numTotal = sDivN * f + e * sDivD;
const denTotal = sDivD * f;
const [sN, sD] = this.simplifyFraction(numTotal, denTotal);
return {
chapterId: '4N2',
tier: 3,
title: "Opérations combinées : division puis addition",
statement: `Calculer et simplifier si possible :\n$$D = \\frac{${a}}{${b}} \\div \\frac{${c}}{${d}} + \\frac{${e}}{${f}}$$`,
type: 'exact',
answer: sD === 1 ? String(sN) : `${sN}/${sD}`,
placeholder: "Ex: 1",
hint1: `Effectue la division en gardant toute l'expression : $D = \\frac{${a}}{${b}} \\times \\frac{${d}}{${c}} + \\frac{${e}}{${f}}$.`,
solution: `1. La division est prioritaire : on multiplie par l'inverse du diviseur.\n${this._h4_prodSol(`\\frac{${a}}{${b}} \\div \\frac{${c}}{${d}}`, [a, d], [b, c], { lead: `\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}}` })}\n2. Addition, au même dénominateur :\n${this._h4_sumSol('D', sDivN, sDivD, '+', e, f)}`
};
}
} else {
let a, b, c, d, e, f, g, h;
const frac = () => {
let n, den;
do { den = this.randInt(2, 7); n = this.randInt(1, 6); } while (this.gcd(n, den) !== 1);
return [n, den];
};
do {
[a, b] = frac(); [c, d] = frac(); [e, f] = frac(); [g, h] = frac();
} while (a * d - c * b <= 0 || b === d || f === h);
const topN = a * d - c * b;
const topD = b * d;
const bottomN = e * h + g * f;
const bottomD = f * h;
const finalN = topN * bottomD;
const finalD = topD * bottomN;
const fr = (x, y) => `\\frac{${x}}{${y}}`;
const expr = `\\frac{${fr(a, b)} - ${fr(c, d)}}{${fr(e, f)} + ${fr(g, h)}}`;
return {
chapterId: '4N2',
tier: 4,
title: "Défi : Fraction à étages complexe (Quotient composé)",
statement: `Calculer et simplifier si possible la valeur exacte de :\n$$F = ${expr}$$`,
type: 'exact',
answer: this.fracAnswer(finalN, finalD),
hint1: "Calcule séparément le numérateur et le dénominateur (même dénominateur), puis divise en multipliant par l'inverse.",
solution: `**Étape 1 (numérateur).** $$${fr(a, b)} - ${fr(c, d)} = \\frac{${a * d} - ${c * b}}{${topD}} = ${fr(topN, topD)}$$\n**Étape 2 (dénominateur).** $$${fr(e, f)} + ${fr(g, h)} = \\frac{${e * h} + ${g * f}}{${bottomD}} = ${fr(bottomN, bottomD)}$$\n**Étape 3 (quotient).** Diviser, c'est multiplier par l'inverse :\n${this._h4_prodSol('F', [topN, bottomD], [topD, bottomN], { lead: `${fr(topN, topD)} \\times ${fr(bottomD, bottomN)}` })}`
}; }
},
_h4_fams4N2(t) {
const Q = o => this._h4_Q('4N2', t, o);
const F = (n, d) => this._h4_fr(n, d);
const Fr = (n, d) => this._h4_fr(n, d, false);
const A = (n, d) => this.fracAnswer(n, d);
const H2_PROD = 'Pour multiplier deux fractions : $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$. Le signe se trouve avec la règle des signes, et on simplifie avant de multiplier si possible.';
const H2_DIV = 'Diviser par une fraction non nulle, c\'est multiplier par son inverse : $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.';
const H2_SUM = 'Pour additionner ou soustraire deux fractions, on les écrit d\'abord avec un même dénominateur, puis on additionne (ou soustrait) les numérateurs.';
const pf = () => {
const b = this.randInt(2, 9); let a; do { a = this.randInt(1, 11); } while (a === b);
return [a, b];
};
const pfi = () => {
const b = this.randInt(2, 9); let a; do { a = this.randInt(1, 11); } while (this.gcd(a, b) !== 1);
return [a, b];
};
const lcm = (x, y) => x * y / this.gcd(x, y);
const Qm = (o, good, bad) => this._h4_mcq('4N2', t, o, good, bad);
const conv = (n, d, L) => (d === L ? null : `${Fr(n, d)} = \\frac{${n * L / d}}{${L}}`);
const comparer = (n1, d1, n2, d2) => {
const X = Fr(n1, d1), Y = Fr(n2, d2), L = lcm(d1, d2);
const N1 = n1 * L / d1, N2 = n2 * L / d2;
const op = N1 < N2 ? '<' : N1 > N2 ? '>' : '=';
const rel = o => `$${X} ${o} ${Y}$`;
const ch = [conv(n1, d1, L), conv(n2, d2, L)].filter(Boolean);
let hint1, hint2, solution;
if ((n1 < 0) !== (n2 < 0)) {
hint1 = 'Regarde d\'abord le signe de chacun des deux nombres.';
hint2 = 'Un nombre négatif est toujours plus petit qu\'un nombre positif.';
solution = `**Méthode.** $${n1 < 0 ? X : Y}$ est négatif et $${n1 < 0 ? Y : X}$ est positif. Or un nombre négatif est toujours plus petit qu'un nombre positif.\n**Conclusion :** $${X} ${op} ${Y}$.`;
} else if (d1 === d2) {
hint1 = 'Les deux fractions ont le même dénominateur, qui est positif : compare leurs numérateurs.';
hint2 = `Il reste à comparer $${n1}$ et $${n2}$${n1 < 0 ? ' : aide-toi de la droite graduée' : ''}.`;
solution = `**Méthode.** Les deux fractions ont le même dénominateur positif : elles sont rangées comme leurs numérateurs.\n$$${n1} ${op} ${n2}$$\n**Conclusion :** $${X} ${op} ${Y}$.`;
} else {
hint1 = 'Écris les deux fractions avec un même dénominateur positif, puis compare leurs numérateurs.';
hint2 = `Le dénominateur $${L}$ convient. ${ch.length > 1 ? `Par exemple, $${ch[0]}$. Écris aussi l'autre fraction avec ce dénominateur.` : `Multiplie le numérateur et le dénominateur de $${d1 === L ? Y : X}$ par $${L / (d1 === L ? d2 : d1)}$.`} Il reste à comparer les numérateurs.`;
solution = `**Étape 1 (même dénominateur).** Le dénominateur positif $${L}$ convient :\n$$${ch.join(' \\quad \\text{et} \\quad ')}$$\n**Étape 2 (comparaison).** On compare les numérateurs :\n$$${N1} ${op} ${N2}$$\n**Conclusion :** $${X} ${op} ${Y}$.`;
}
return Qm({
title: 'Comparer deux fractions',
statement: `Comparer les nombres $${X}$ et $${Y}$. Quelle relation est vraie ?`,
hint1, hint2, solution,
_v: { k: '4N2.comparer', n1, d1, n2, d2 }
}, rel(op), ['<', '>', '='].filter(o => o !== op).map(rel));
};
const T = {
1: [
() => {
const [a, b] = pf(), [c, d] = pf();
const s1 = this.randChoice([1, -1]), s2 = s1 > 0 ? -1 : this.randChoice([1, -1]);
const n1 = s1 * a, n2 = s2 * c;
const N = n1 * n2, D = b * d;
return Q({
title: 'Produit de fractions de signes quelconques',
statement: `Calculer et simplifier si possible :\n$$P = ${Fr(n1, b)} \\times ${n2 < 0 ? `\\left(${Fr(n2, d)}\\right)` : Fr(n2, d)}$$`,
answer: A(N, D),
hint1: 'Commence par le signe du produit (règle des signes), puis multiplie les numérateurs entre eux et les dénominateurs entre eux.',
hint2: H2_PROD,
solution: `**Étape 1 (signe).** ${(n1 < 0) === (n2 < 0) ? 'Deux facteurs de même signe : le produit est positif.' : 'Deux facteurs de signes contraires : le produit est négatif.'}\n**Étape 2 (produit).** ${this._h4_prodSol('P', [a, c], [b, d], { sign: (n1 < 0) !== (n2 < 0) ? '-' : '' })}`,
_v: { k: '4N2.prodRel', n1, d1: b, n2, d2: d }
});
},
() => {
const d = this.randInt(2, 9), k = this.randInt(2, 12);
let n; do { n = this.randInt(1, d - 1); } while (this.gcd(n, d) !== 1);
const Qt = d * k, v = n * k;
const ctx = this.randChoice([['élèves d\'une classe de', 'élèves', 'sont externes'], ['pages d\'un livre de', 'pages', 'ont déjà été lues'], ['km d\'une randonnée de', 'km', 'ont déjà été parcourus']]);
return Q({
title: 'Fraction d\'une quantité',
statement: `Les $${F(n, d)}$ des ${ctx[0]} $${Qt}$ ${ctx[1]} ${ctx[2]}.\n**Combien cela représente-t-il ${ctx[1] === 'élèves' ? 'd\'élèves' : `de ${ctx[1]}`} ?**`,
answer: String(v),
hint1: '« Prendre les $\\frac{a}{b}$ de » une quantité revient à multiplier cette quantité par $\\frac{a}{b}$.',
hint2: `$\\frac{a}{b} \\times Q = \\frac{a \\times Q}{b} = a \\times (Q \\div b)$ : on peut d'abord diviser par $b$, puis multiplier par $a$.`,
solution: `**Méthode.** Prendre une fraction d'une quantité, c'est multiplier.\n$$${F(n, d)} \\times ${Qt} = ${n} \\times (${Qt} \\div ${d}) = ${n} \\times ${k} = ${v}$$\n**Conclusion :** cela représente ${v} ${ctx[1]}.`,
_v: { k: '4N2.fracDe', n, d, Qt }
});
},
() => {
const [p1, p2] = this.randChoice([[0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [2, 2]]);
const p = Math.max(p1, p2);
const tire = pi => (pi === p ? this.randInt(2, 49) : this.randInt(2, 9));
let i1, i2, N, D;
do {
i1 = tire(p1); i2 = tire(p2);
N = i1 * 10 ** (p - p1); D = i2 * 10 ** (p - p2);
} while ((p1 > 0 && i1 % 10 === 0) || (p2 > 0 && i2 % 10 === 0) || N === D);
const s = this.randChoice([1, -1]), k = 10 ** p;
const x = this.formatDecimal(s * i1 / 10 ** p1), y = this.formatDecimal(i2 / 10 ** p2);
const pool = [p1 > p2 ? [i1, i2] : [N * 10, D], p1 < p2 ? [i1, i2] : [N, D * 10], [D, N]];
const bad = pool.map(([u, w]) => `$${Fr(s * u, w)}$`);
return Qm({
title: 'Écrire un quotient de décimaux comme quotient d\'entiers',
statement: `Écrire le quotient $\\dfrac{${x}}{${y}}$ sous la forme d'un quotient de deux entiers relatifs.`,
hint1: 'Multiplie le numérateur et le dénominateur par une même puissance de $10$, choisie pour que les deux deviennent entiers.',
hint2: `Il y a au plus ${p === 1 ? 'un chiffre' : 'deux chiffres'} après la virgule : multiplie le numérateur et le dénominateur par $${k}$.`,
solution: `**Méthode.** Un quotient ne change pas quand on multiplie son numérateur et son dénominateur par un même nombre non nul. On choisit ici $${k}$, pour que les deux deviennent entiers.\n$$\\frac{${x}}{${y}} = \\frac{${x} \\times ${k}}{${y} \\times ${k}} = ${Fr(s * N, D)}$$\n**Conclusion :** ce quotient s'écrit comme un quotient de deux entiers relatifs : c'est un nombre rationnel.`,
_v: { k: '4N2.quotEntiers', i1: s * i1, p1, i2, p2 }
}, `$${Fr(s * N, D)}$`, bad);
},
() => {
const s = this.randInt(1, 3) === 1 ? -1 : 1;
if (this.randChoice([true, false])) {
const d = this.randInt(3, 13);
let a, c; do { a = this.randInt(1, 2 * d); c = this.randInt(1, 2 * d); } while (a === c || a % d === 0 || c % d === 0);
return comparer(s * a, d, s * c, d);
}
const b = this.randInt(2, 8), k = this.randInt(2, 5);
let a; do { a = this.randInt(1, 2 * b - 1); } while (this.gcd(a, b) !== 1);
const c = this.randInt(1, 6) === 1 ? a * k : Math.max(1, a * k + this.randChoice([-3, -2, -1, 1, 2, 3]));
return this.randChoice([true, false]) ? comparer(s * a, b, s * c, b * k) : comparer(s * c, b * k, s * a, b);
}
],
2: [
() => {
const [a, b] = pf(); let c, d; do { [c, d] = pf(); } while (c < 2);
const s1 = this.randChoice([1, -1]), s2 = this.randChoice([1, -1]);
const n1 = s1 * a, n2 = s2 * c;
const N = n1 * d, D = b * n2;
return Q({
title: 'Quotient de fractions relatives',
statement: `Calculer et simplifier si possible :\n$$Q = ${Fr(n1, b)} \\div ${s2 < 0 ? `\\left(${Fr(n2, d)}\\right)` : Fr(n2, d)}$$`,
answer: A(N, D),
hint1: 'Remplace la division par une multiplication par l\'inverse du diviseur ; le signe de l\'inverse est le même que celui du nombre.',
hint2: H2_DIV,
solution: `**Étape 1 (inverse).** L'inverse de $${Fr(n2, d)}$ est $${Fr(d * s2, c)}$.\n**Étape 2 (produit).** ${this._h4_prodSol('Q', [a, d], [b, c], { sign: (n1 < 0) !== (n2 < 0) ? '-' : '', lead: `${Fr(n1, b)} \\times ${s2 < 0 ? `\\left(${Fr(d * s2, c)}\\right)` : Fr(d, c)}` })}`,
_v: { k: '4N2.divRel', n1, d1: b, n2, d2: d }
});
},
() => {
const kind = this.randChoice(['ent', 'dec', 'fr']);
let latex, n, d, expl;
if (kind === 'ent') { const x = this.randInt(2, 12) * this.randChoice([1, -1]); latex = `${x}`; n = 1; d = x; expl = `$${x} = ${Fr(x, 1)}$, donc son inverse est $${F(1, x)}$`; }
else if (kind === 'dec') { const [x, nn, dd] = this.randChoice([[0.5, 1, 2], [0.25, 1, 4], [0.2, 1, 5], [0.75, 3, 4], [1.5, 3, 2], [2.5, 5, 2], [0.4, 2, 5]]); const s = this.randChoice([1, -1]); latex = this.formatDecimal(s * x); n = dd; d = s * nn; expl = `$${latex} = ${Fr(s * nn, dd)}$, donc son inverse est $${F(dd, s * nn)}$`; }
else { const [a, b] = pfi(); const s = this.randChoice([1, -1]); latex = Fr(s * a, b); n = s * b; d = a; expl = `L'inverse de $${latex}$ est $${F(n, d)}$`; }
return Q({
title: 'Inverse d\'un nombre relatif',
statement: `Donner l'inverse du nombre $${latex}$, sous forme d'un entier ou d'une fraction.`,
answer: A(n, d),
hint1: 'Écris d\'abord le nombre sous forme de fraction, puis échange numérateur et dénominateur (le signe ne change pas).',
hint2: 'L\'inverse d\'un nombre $x$ non nul est le nombre $\\frac{1}{x}$ ; c\'est le nombre qui, multiplié par $x$, donne $1$. L\'inverse de $\\frac{a}{b}$ est $\\frac{b}{a}$.',
solution: `**Méthode.** ${expl}.\n**Vérification :** $${latex} \\times ${F(n, d).startsWith('-') ? `\\left(${F(n, d)}\\right)` : F(n, d)} = 1$.`,
_v: { k: '4N2.inverse', n, d }
});
},
() => {
const dec = this.randChoice([true, false]);
const [q, m] = dec ? this.randChoice([[2, 5], [4, 25], [5, 2], [8, 125], [20, 5], [25, 4]]) : [this.randChoice([3, 6, 7, 9, 11, 12, 13, 15]), 0];
const pMax = q === 8 ? 7 : Math.min(30, 3 * q);
let p; do { p = this.randInt(1, pMax); } while (this.gcd(p, q) !== 1);
const k = dec ? this.randChoice([1, 3, 3, 7]) : this.randChoice([1, 2, 5]);
const n = p * k, d = q * k;
const asDec = n < 100 && d < 100 && (n % 10 !== 0 || d % 10 !== 0) && this.randInt(1, 3) === 1;
const x = asDec ? `\\dfrac{${this.formatDecimal(n / 10)}}{${this.formatDecimal(d / 10)}}` : `\\dfrac{${n}}{${d}}`;
const steps = [];
if (asDec) steps.push(`On multiplie le numérateur et le dénominateur par $10$ pour obtenir un quotient d'entiers :\n$$${x} = \\frac{${n}}{${d}}$$`);
if (k > 1) steps.push(`On simplifie par $${k}$ :\n$$\\frac{${n}}{${d}} = \\frac{${p} \\times ${k}}{${q} \\times ${k}} = \\frac{${p}}{${q}}$$`);
let concl;
if (dec) {
const Pm = p * m, Dm = q * m, val = this.formatDecimal(Pm / Dm), Dt = Dm === 1000 ? '1\\,000' : `${Dm}`;
steps.push(`On écrit cette fraction avec le dénominateur $${Dt}$ :\n$$\\frac{${p}}{${q}} = \\frac{${p} \\times ${m}}{${q} \\times ${m}} = \\frac{${Pm}}{${Dt}} = ${val}$$`);
concl = `oui, ce quotient est le nombre décimal $${val}$.`;
} else {
const rests = [], seen = new Set();
let r = p % q;
while (!seen.has(r)) { seen.add(r); rests.push(r); r = r * 10 % q; }
let rd = p % q, digits = '';
for (let i = 0; i < 6; i++) { rd *= 10; digits += Math.floor(rd / q); rd %= q; }
steps.push(`On pose la division de $${p}$ par $${q}$. Les restes successifs sont ${rests.map(u => `$${u}$`).join(' ; ')}, puis de nouveau $${r}$. Un reste non nul revient : les mêmes calculs recommencent sans fin, donc la division ne s'arrête jamais.\n$$${p} \\div ${q} = ${Math.floor(p / q)}{,}${digits}\\ldots$$`);
concl = 'non, ce quotient n\'est pas un nombre décimal : c\'est un nombre rationnel non décimal.';
}
const good = dec ? 'Oui' : 'Non';
return Qm({
title: 'Quotient décimal ou non',
statement: `Le nombre $${x}$ est-il un nombre décimal ?`,
hint1: 'Écris le nombre comme un quotient d\'entiers, simplifie-le si possible, puis essaie de l\'écrire avec un dénominateur $10$, $100$ ou $1\\,000$. Si tu n\'y arrives pas, pose la division.',
hint2: `${asDec ? `En multipliant en haut et en bas par $10$, on obtient $\\frac{${n}}{${d}}$. ` : ''}${k > 1 ? `Cette fraction se simplifie par $${k}$. ` : 'Cette fraction ne se simplifie pas. '}Regarde ensuite si son dénominateur peut devenir $10$, $100$ ou $1\\,000$ ; sinon, pose la division et observe les restes.`,
solution: `${steps.length === 1 ? `**Méthode.** ${steps[0]}` : steps.map((u, i) => `**Étape ${i + 1}.** ${u}`).join('\n')}\n**Conclusion :** ${concl}`,
_v: { k: '4N2.decimal', n, d }
}, good, [dec ? 'Non' : 'Oui']);
},
() => {
if (this.randInt(1, 6) === 1) {
const [p, q] = this.randChoice([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 2], [5, 4], [7, 3]]);
let k1, k2; do { k1 = this.randInt(2, 5); k2 = this.randInt(2, 5); } while (k1 === k2);
const s = this.randChoice([1, -1]);
return comparer(s * p * k1, q * k1, s * p * k2, q * k2);
}
let b, d; do { b = this.randInt(2, 12); d = this.randInt(2, 12); } while (b % d === 0 || d % b === 0 || lcm(b, d) > 60);
let a, c; do { a = this.randInt(1, 2 * b - 1); c = this.randInt(1, 2 * d - 1); } while (this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1);
const r = this.randInt(1, 10);
const s1 = r <= 5 ? 1 : r <= 8 ? -1 : this.randChoice([1, -1]);
const s2 = r <= 5 ? 1 : r <= 8 ? -1 : -s1;
return comparer(s1 * a, b, s2 * c, d);
}
],
3: [
() => {
const [n1, d1] = this.randChoice([[3, 4], [2, 3], [3, 5], [4, 5], [5, 6], [2, 5], [5, 8]]);
const [n2, d2] = this.randChoice([[1, 3], [2, 5], [1, 4], [3, 7], [3, 4], [1, 2]]);
const f1 = F(n1, d1), f2 = F(n2, d2);
const enonce = this.randChoice([
`Les $${f1}$ des élèves d'un collège sont demi-pensionnaires. Parmi eux, les $${f2}$ font du latin.\n**Quelle fraction des élèves du collège sont demi-pensionnaires et font du latin ?**`,
`Les $${f1}$ des habitants d'un village ont voté. Parmi les votants, les $${f2}$ ont choisi le projet A.\n**Quelle fraction des habitants du village ont voté pour le projet A ?**`,
`Dans un jardin, on cultive les $${f1}$ de la surface. On plante des tomates sur les $${f2}$ de cette surface cultivée.\n**Quelle fraction de la surface du jardin est plantée de tomates ?**`
]);
return Q({
title: 'Problème : fraction d\'une fraction',
statement: `${enonce}\nSimplifier le résultat si possible.`,
answer: A(n1 * n2, d1 * d2),
hint1: '« Les $\\frac{a}{b}$ des $\\frac{c}{d}$ » : le mot « de » (ou « des ») se traduit par une multiplication.',
hint2: H2_PROD,
solution: `**Étape 1 (traduction).** On cherche les $${F(n2, d2)}$ des $${F(n1, d1)}$, soit $F = ${F(n2, d2)} \\times ${F(n1, d1)}$.\n**Étape 2 (calcul).** ${this._h4_prodSol('F', [n2, n1], [d2, d1])}\n**Conclusion :** cela représente $${F(n1 * n2, d1 * d2)}$ du total.`,
_v: { k: '4N2.fracFrac', n1, d1, n2, d2 }
});
},
() => {
const [a, b] = pfi(), [c, d] = pfi();
let e, f; do { [e, f] = pf(); } while (e < 2);
const s = this.randChoice([1, -1]);
const Nn = a * d - c * b, Dd = b * d;
if (Nn === 0) return null;
const N = Nn * f, D = Dd * (s * e);
const g0 = this.gcd(Math.abs(Nn), Dd), n0 = Math.abs(Nn) / g0, d0 = Dd / g0;
const inv = s < 0 ? `\\left(${Fr(-f, e)}\\right)` : Fr(f, e);
return Q({
title: 'Enchaînement : différence puis division',
statement: `Calculer et simplifier si possible :\n$$E = \\left(${F(a, b)} - ${F(c, d)}\\right) \\div ${s < 0 ? `\\left(${Fr(-e, f)}\\right)` : Fr(e, f)}$$`,
answer: A(N, D),
hint1: 'Calcule d\'abord la parenthèse (même dénominateur), puis multiplie par l\'inverse du diviseur.',
hint2: `${H2_SUM} ${H2_DIV}`,
solution: `**Étape 1 (parenthèse).** On note $A$ la valeur de la parenthèse :\n${this._h4_sumSol('A', a, b, '-', c, d)}\n**Étape 2 (division).** Diviser par une fraction, c'est multiplier par son inverse.\n${this._h4_prodSol('E', [n0, f], d0 === 1 ? [e] : [d0, e], { sign: (Nn < 0) !== (s < 0) ? '-' : '', lead: `${F(Nn, Dd)} \\times ${inv}` })}\n**Conclusion :** $E = ${F(N, D)}$.`,
_v: { k: '4N2.chaineDiv', a, b, c, d, e: s * e, f }
});
},
() => {
const L0 = this.randChoice([12, 18, 20, 24, 30, 36]);
const divs = []; for (let b = 2; b <= 12; b++) if (L0 % b === 0) divs.push(b);
let fs, tries = 0;
do {
fs = this.shuffle(divs.slice()).slice(0, 3).map(b => {
let a; do { a = this.randInt(1, 2 * b - 1); } while (this.gcd(a, b) !== 1);
return [(this.randInt(1, 4) === 1 ? -1 : 1) * a, b];
});
} while (new Set(fs.map(([n, d]) => n * L0 / d)).size < 3 && ++tries < 30);
if (tries >= 30) return null;
const L = fs.reduce((x, [, d]) => lcm(x, d), 1);
const sorted = fs.slice().sort((x, y) => x[0] * y[1] - y[0] * x[1]);
let shown; do { shown = this.shuffle(fs.slice()); } while (shown[0] === sorted[0] && shown[1] === sorted[1]);
const chaine = ix => `$${ix.map(i => Fr(sorted[i][0], sorted[i][1])).join(' < ')}$`;
const ch = shown.map(([n, d]) => conv(n, d, L)).filter(Boolean);
const bad = [[2, 1, 0], ...this.shuffle([[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1]]).slice(0, 2)].map(chaine);
return Qm({
title: 'Ranger des fractions',
statement: `Ranger dans l'ordre croissant les nombres : ${shown.map(([n, d]) => `$${Fr(n, d)}$`).join(' ; ')}.`,
hint1: 'Écris les trois nombres avec un même dénominateur positif, puis range-les selon leurs numérateurs.',
hint2: `Le dénominateur $${L}$ convient. Par exemple, $${ch[0]}$. Écris de même les autres nombres.`,
solution: `**Étape 1 (même dénominateur).** Le dénominateur positif $${L}$ convient :\n$$${ch.join(' \\quad ; \\quad ')}$$\n**Étape 2 (rangement).** On range les numérateurs :\n$$${sorted.map(([n, d]) => n * L / d).join(' < ')}$$\n**Conclusion :** ${chaine([0, 1, 2])}.`,
_v: { k: '4N2.ranger', f: fs }
}, chaine([0, 1, 2]), bad);
},
() => {
const b = this.randInt(2, 12);
let a; do { a = this.randInt(b + 1, 12 * b); } while (a % b === 0);
const neg = this.randInt(1, 5) <= 2;
const q = Math.floor(a / b), r = a % b, x = Fr(neg ? -a : a, b), pos = Fr(a, b);
const base = `$$${a} = ${b} \\times ${q} + ${r}$$\ndonc $${pos} = ${q} + ${Fr(r, b)}$, avec $0 < ${Fr(r, b)} < 1$. Ainsi :\n$$${q} < ${pos} < ${q + 1}$$`;
return Q({
title: 'Encadrer une fraction entre deux entiers consécutifs',
statement: `Trouver l'entier relatif $n$ tel que :\n$$n < ${x} < n + 1$$`,
answer: String(neg ? -(q + 1) : q),
hint1: 'Effectue la division euclidienne du numérateur par le dénominateur : le quotient situe la fraction entre deux entiers consécutifs.',
hint2: neg ? `Encadre d'abord $${pos}$ entre deux entiers consécutifs ; ensuite, prends les opposés : l'ordre s'inverse.` : `Cherche les deux multiples consécutifs de $${b}$ qui entourent $${a}$.`,
solution: neg
? `**Étape 1 (division euclidienne).** ${base}\n**Étape 2 (opposés).** Prendre les opposés inverse l'ordre :\n$$${-(q + 1)} < ${x} < ${-q}$$\n**Conclusion :** $n = ${-(q + 1)}$.`
: `**Étape 1 (division euclidienne).** ${base}\n**Conclusion :** $n = ${q}$.`,
_v: { k: '4N2.encadrer', n: neg ? -a : a, d: b }
});
}
],
4: [
() => {
const [a, b] = this.randChoice([[1, 4], [1, 3], [2, 5], [1, 5], [3, 8], [1, 6]]);
const [c, d] = this.randChoice([[1, 3], [1, 2], [2, 3], [1, 4], [3, 5]]);
const unit = (b * d) / this.gcd(b * d, (b - a) * (d - c));
const S = unit * this.randInt(2, 6) * (unit < 40 ? 10 : 1);
const R = S * (b - a) * (d - c) / (b * d);
if (!Number.isInteger(R)) return null;
return Q({
title: 'Défi : retrouver la somme de départ',
statement: `Inès dépense les $${F(a, b)}$ de son argent de poche pour un livre, puis les $${F(c, d)}$ **de ce qui lui reste** pour une place de cinéma. Il lui reste alors $${R}$ €.\n**Quelle somme (en €) avait-elle au départ ?**`,
answer: String(S),
hint1: 'Exprime ce qui reste après chaque achat comme une fraction de la somme de départ, puis remonte au total.',
hint2: `Après avoir dépensé les $\\frac{a}{b}$ d'une somme, il en reste $1 - \\frac{a}{b}$. Prendre « les $\\frac{c}{d}$ du reste » revient à multiplier ce reste par $\\frac{c}{d}$. Si $\\frac{p}{q}$ de la somme valent $R$, la somme vaut $R \\div \\frac{p}{q}$.`,
solution: `**Étape 1.** Après le livre, il reste $1 - ${F(a, b)} = ${F(b - a, b)}$ de la somme.\n**Étape 2.** Après le cinéma, il reste $1 - ${F(c, d)} = ${F(d - c, d)}$ de ce reste, soit $${F(d - c, d)} \\times ${F(b - a, b)} = ${F((b - a) * (d - c), b * d)}$ de la somme de départ.\n**Étape 3.** Ces $${F((b - a) * (d - c), b * d)}$ valent $${R}$ €, donc la somme de départ vaut $${R} \\div ${F((b - a) * (d - c), b * d)} = ${S}$.\n**Conclusion :** Inès avait $${S}$ € au départ.`,
_v: { k: '4N2.reste', a, b, c, d, R }
});
},
() => {
const [a, b] = pfi(), [c, d] = pf();
const s = this.randChoice([1, -1]);
const N = s * c * b, D = d * a;
return Q({
title: 'Défi : facteur manquant fractionnaire',
statement: `Trouver le nombre $x$ tel que :\n$$${F(a, b)} \\times x = ${Fr(s * c, d)}$$\nDonner $x$ sous forme de fraction, simplifiée si possible.`,
answer: A(N, D),
hint1: 'Le facteur manquant s\'obtient en divisant le produit par le facteur connu.',
hint2: `Si $\\frac{a}{b} \\times x = k$, alors $x = k \\div \\frac{a}{b} = k \\times \\frac{b}{a}$. ${H2_DIV}`,
solution: `**Étape 1.** $x = ${Fr(s * c, d)} \\div ${F(a, b)}$.\n**Étape 2.** Diviser par une fraction, c'est multiplier par son inverse.\n${this._h4_prodSol('x', [c, b], a === 1 ? [d] : [d, a], { sign: s < 0 ? '-' : '', lead: `${Fr(s * c, d)} \\times ${F(b, a)}` })}\n**Vérification :** $${F(a, b)} \\times ${F(N, D).startsWith('-') ? `\\left(${F(N, D)}\\right)` : F(N, D)} = ${F(s * c, d)}$.`,
_v: { k: '4N2.facteur', a, b, c: s * c, d }
});
},
() => {
const [a, b] = pfi(), [c, d] = pfi(), [e, f] = pfi(), [g, h] = pfi();
const sN = e * h + g * f, sD = f * h;
const pN = c * sN, pD = d * sD;
const N = a * pD - pN * b, D = b * pD;
if (N === 0 || D > 5000) return null;
const gS = this.gcd(sN, sD), sn = sN / gS, sd = sD / gS, gP = this.gcd(c * sn, d * sd), pn = c * sn / gP, pd = d * sd / gP;
return Q({
title: 'Défi : quatre opérations sur les fractions',
statement: `Calculer et simplifier si possible :\n$$K = ${F(a, b)} - ${F(c, d)} \\times \\left(${F(e, f)} + ${F(g, h)}\\right)$$`,
answer: A(N, D),
hint1: 'Ordre des calculs : la parenthèse, puis le produit, puis la soustraction. Simplifie à chaque étape pour garder des nombres raisonnables.',
hint2: `${H2_SUM} ${H2_PROD}`,
solution: `**Étape 1 (parenthèse).** ${this._h4_sumSol('S', e, f, '+', g, h)}\n**Étape 2 (produit).** ${this._h4_prodSol('P', [c, sn], sd === 1 ? [d] : [d, sd], { lead: `${F(c, d)} \\times ${F(sn, sd)}` })}\n**Étape 3 (différence).** ${this._h4_sumSol('K', a, b, '-', pn, pd)}\n**Conclusion :** $K = ${F(N, D)}$.`,
_v: { k: '4N2.quatreOps', a, b, c, d, e, f, g, h }
});
},
() => {
const denoms = [2, 3, 4, 5, 6, 8];
let n1, d1, n2, d2, L0;
do {
d1 = this.randChoice(denoms); d2 = this.randChoice(denoms);
n1 = this.randInt(1, d1 - 1); n2 = this.randInt(1, d2 - 1);
L0 = lcm(d1, d2);
} while (d1 === d2 || this.gcd(n1, d1) !== 1 || this.gcd(n2, d2) !== 1 || L0 > 30);
if (n1 * d2 > n2 * d1) [n1, d1, n2, d2] = [n2, d2, n1, d1];
const s = this.randChoice([1, 1, -1]);
const lo = s > 0 ? [n1, d1] : [-n2, d2], hi = s > 0 ? [n2, d2] : [-n1, d1];
const L = L0 * this.randChoice([2, 3]);
const A = lo[0] * L / lo[1], C = hi[0] * L / hi[1], M = this.randInt(A + 1, C - 1);
const pool = [A, C, C + this.randInt(1, 4), A - this.randInt(1, 4)].filter(v => v !== 0 && (v > 0) === (s > 0));
const fo = v => `$${Fr(v, L)}$`;
const X = Fr(lo[0], lo[1]), Y = Fr(hi[0], hi[1]), cl = conv(lo[0], lo[1], L), ch = conv(hi[0], hi[1], L);
return Qm({
title: 'Trouver une fraction entre deux nombres',
statement: `Parmi ces fractions, laquelle est comprise **strictement** entre $${X}$ et $${Y}$ ?`,
hint1: 'Écris les deux nombres avec le dénominateur des propositions, puis compare les numérateurs.',
hint2: `Par exemple, $${cl}$. Écris de même l'autre nombre avec ce dénominateur.`,
solution: `**Étape 1 (même dénominateur).** On écrit les deux nombres avec le dénominateur $${L}$ des propositions :\n$$${cl} \\quad \\text{et} \\quad ${ch}$$\n**Étape 2 (comparaison).** Une fraction de dénominateur $${L}$ convient si son numérateur est compris strictement entre $${A}$ et $${C}$.\n**Conclusion :** $${A} < ${M} < ${C}$, donc seule $${Fr(M, L)}$ convient.`,
_v: { k: '4N2.intercaler', lo, hi }
}, fo(M), this.shuffle(pool).slice(0, 3).map(fo));
},
() => {
let a, b, m10;
do {
b = this.randChoice([3, 6, 7, 9, 11, 12, 13]);
a = this.randInt(2, 30);
m10 = Math.floor(10 * a / b);
} while (this.gcd(a, b) !== 1 || m10 % 10 === 0);
const m = this.formatDecimal(m10 / 10), m2 = this.formatDecimal((m10 + 1) / 10);
let rd = a % b, digits = '';
for (let i = 0; i < 3; i++) { rd *= 10; digits += Math.floor(rd / b); rd %= b; }
return Q({
title: 'Encadrer une fraction au dixième',
statement: `Trouver le nombre décimal $m$, ayant un seul chiffre après la virgule, tel que :\n$$m < \\frac{${a}}{${b}} < m + 0{,}1$$`,
answer: this.formatDecimal(m10 / 10, { text: true }),
hint1: 'Effectue la division du numérateur par le dénominateur et arrête-toi au chiffre des dixièmes.',
hint2: `Vérifie ta valeur : $m \\times ${b}$ doit être inférieur à $${a}$, et $(m + 0{,}1) \\times ${b}$ supérieur à $${a}$.`,
solution: `**Étape 1 (division).** $$${a} \\div ${b} = ${Math.floor(a / b)}{,}${digits}\\ldots$$\n**Étape 2 (vérification).** $${m} \\times ${b} = ${this.formatDecimal(m10 * b / 10)} < ${a}$ et $${m2} \\times ${b} = ${this.formatDecimal((m10 + 1) * b / 10)} > ${a}$.\n**Conclusion :** $${m} < \\frac{${a}}{${b}} < ${m2}$, donc $m = ${m}$.`,
_v: { k: '4N2.dixieme', n: a, d: b }
});
}
]
};
return T[t].concat(this._h4_fams4N2b(t));
},
_h4_fams4N2b(t) {
const Q = o => this._h4_Q('4N2', t, o);
const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const fac = n => { const o = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push([p, e]); } return o; };
const tex = f => f.map(([p, e]) => (e === 1 ? String(p) : `${p}^${e}`)).join(' \\times ');
const omega = f => f.reduce((s, [, e]) => s + e, 0);
const spf = n => { for (let p = 2; ; p++) if (n % p === 0) return p; };
const chain = n => {
const left = [], parts = []; let r = n;
for (let p = 2; r > 1;) {
if (r % p === 0) { left.push(p); r /= p; if (r > 1) parts.push(`${left.join(' \\times ')} \\times ${r}`); } else p++;
}
return `$$${n} = ${parts.join(' = ')}$$`;
};
const decompOk = n => { const f = fac(n); return f.length >= 2 && omega(f) >= 3 && f[f.length - 1][0] <= 19; };
const decompQ = N => {
const f = fac(N), ex = [];
f.forEach(([p, e]) => { for (let i = 0; i < e; i++) ex.push(p); });
const mm = ex[0] * ex[1];
const merged = `$${mm} \\times ${tex(fac(N / mm))}$`;
const f2 = f.map(x => x.slice()); f2[this.randInt(0, f2.length - 1)][1]++;
const f3 = f.map(x => x.slice()); f3[f3.length - 1][0] = PR[PR.indexOf(f3[f3.length - 1][0]) + 1];
return this._h4_mcq('4N2', t, {
title: 'Décomposition en produit de facteurs premiers',
statement: `Quelle est la **décomposition en produit de facteurs premiers** de $${N}$ ?`,
hint1: 'Divise par le plus petit nombre premier possible, puis recommence avec le quotient obtenu.',
hint2: 'Pour chaque proposition, vérifie deux choses : tous les facteurs sont-ils premiers ? le produit redonne-t-il bien le nombre de départ ?',
solution: `On divise successivement par le plus petit nombre premier possible :\n${chain(N)}\n**Conclusion :** $${N} = ${tex(f)}$.\nDans ${merged}, le facteur $${mm}$ n'est pas premier.`,
_v: { k: '4N2.decomp', N }
}, `$${tex(f)}$`, [merged, `$${tex(f2)}$`, `$${tex(f3)}$`]);
};
const paire = () => {
let a, b;
do { a = this.randInt(2, 9); b = this.randInt(3, 13); } while (a >= b || this.gcd(a, b) !== 1);
return [a, b];
};
const simpSol = (N, D, c, a, b) => `On décompose :\n$$${N} = ${tex(fac(N))} \\qquad ${D} = ${tex(fac(D))}$$\nLes facteurs premiers communs, chacun avec son plus petit exposant, donnent $${tex(fac(c))} = ${c}$.\n$$\\frac{${N}}{${D}} = \\frac{${c} \\times ${a}}{${c} \\times ${b}} = \\frac{${a}}{${b}}$$\n**Conclusion :** la fraction simplifiée est $\\frac{${a}}{${b}}$.`;
const H_LOT = 'Le nombre de lots doit diviser chacune des quantités : décompose-les en produits de facteurs premiers.';
const H_LOT2 = 'Le plus grand diviseur commun est le produit des facteurs premiers présents dans toutes les décompositions, chacun avec son plus petit exposant.';
const lotBase = n => `$${n} = ${tex(fac(n))}$`;
const T = {
1: [
() => {
const p = this.randChoice(PR.filter(x => x >= 11));
const cs = this.shuffle([21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93]).slice(0, 3);
return this._h4_mcq('4N2', t, {
title: 'Reconnaître un nombre premier',
statement: `Parmi les nombres ${this.shuffle([p, ...cs]).map(x => `$${x}$`).join(', ')}, **lequel est un nombre premier ?**`,
hint1: 'Un nombre premier a exactement deux diviseurs. Pour chaque proposition, cherche un diviseur autre que $1$ et lui-même.',
hint2: 'Teste la divisibilité par les petits nombres premiers, dans l\'ordre. Pour le critère de divisibilité par $3$, regarde la somme des chiffres.',
solution: `${cs.map(c => `$${c} = ${spf(c)} \\times ${c / spf(c)}$`).join(' ; ')} : ces trois nombres ne sont pas premiers.\n$${p}$ n'est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$ ; comme il est inférieur à $100$, il est premier.\n**Conclusion :** le nombre premier est $${p}$.`,
_v: { k: '4N2.premier', opts: [p, ...cs] }
}, `$${p}$`, cs.map(c => `$${c}$`));
},
() => decompQ(this.randChoice([12, 18, 20, 24, 28, 30, 36, 40, 42, 44, 45, 48, 50, 52, 54, 56, 60, 63, 66, 68, 70, 72, 75, 76, 78, 80, 84, 88, 90, 92, 96, 98, 99, 100].filter(decompOk)))
],
2: [
() => {
let N;
do { N = this.randInt(100, 500); } while (!decompOk(N));
return decompQ(N);
},
() => {
const p = this.randChoice([7, 11, 13]);
const q = this.randChoice(PR.filter(x => x > p && x <= 37));
const N = p * q;
const avant = PR.filter(x => x < p);
return Q({
title: 'Plus petit facteur premier',
statement: `Quel est le **plus petit nombre premier** qui divise $${N}$ ?`,
answer: String(p),
hint1: 'Teste les nombres premiers dans l\'ordre croissant, en utilisant d\'abord les critères de divisibilité que tu connais.',
hint2: 'Quand un essai échoue, passe au nombre premier suivant et pose la division. Tu t\'arrêtes dès que le reste est nul.',
solution: `$${N}$ n'est divisible par aucun des nombres ${avant.map(x => `$${x}$`).join(', ')}.\nEn revanche, $${N} = ${p} \\times ${q}$.\n**Conclusion :** le plus petit nombre premier qui divise $${N}$ est $${p}$.`,
_v: { k: '4N2.ppfacteur', N }
});
},
() => {
const c = this.randChoice([6, 10, 12, 14, 15, 18, 20, 21, 28, 30, 36, 42]);
const [a, b] = paire();
const N = c * a, D = c * b;
return Q({
title: 'Simplifier avec des décompositions données',
statement: `On donne $${N} = ${tex(fac(N))}$ et $${D} = ${tex(fac(D))}$.\n**Simplifier le plus possible la fraction** $\\dfrac{${N}}{${D}}$.`,
answer: this.fracAnswer(a, b),
acceptUnreduced: false,
hint1: 'Écris la fraction en remplaçant le numérateur et le dénominateur par leurs décompositions.',
hint2: 'Divise le numérateur et le dénominateur par chaque facteur premier commun, en tenant compte des exposants.',
solution: simpSol(N, D, c, a, b),
_v: { k: '4N2.simplDecomp', N, D }
});
}
],
3: [
() => {
const c = this.randChoice([12, 18, 24, 30, 36, 42, 45, 60, 66, 70, 84]);
const [a, b] = paire();
const N = c * a, D = c * b;
return Q({
title: 'Simplifier une fraction par décomposition',
statement: `En décomposant le numérateur et le dénominateur en produits de facteurs premiers, **simplifier le plus possible** la fraction $\\dfrac{${N}}{${D}}$.`,
answer: this.fracAnswer(a, b),
acceptUnreduced: false,
hint1: 'Décompose le numérateur et le dénominateur en divisant par le plus petit nombre premier possible.',
hint2: 'Une fois les deux décompositions écrites, repère les facteurs communs, avec leur plus petit exposant, et divise par ces facteurs.',
solution: simpSol(N, D, c, a, b),
_v: { k: '4N2.simplDecomp', N, D }
});
},
() => {
const [X, Y, C] = this.randChoice([['pommes', 'poires', 'paniers'], ['livres', 'magazines', 'cartons'], ['crayons', 'gommes', 'trousses'], ['billes', 'cartes', 'sachets'], ['feutres', 'règles', 'pochettes']]);
let u, v;
do { u = this.randInt(2, 9); v = this.randInt(2, 9); } while (u === v || this.gcd(u, v) !== 1);
const g = this.randChoice([12, 14, 15, 18, 20, 21, 24, 28, 30, 36]);
const a = g * u, b = g * v;
return Q({
title: 'Partage en lots identiques',
statement: `On répartit $${a}$ ${X} et $${b}$ ${Y} dans des ${C} identiques, sans qu'il reste de ${X} ni de ${Y}.\n**Quel est le plus grand nombre de ${C} que l'on peut préparer ?**`,
answer: String(g),
hint1: H_LOT,
hint2: H_LOT2,
solution: `Le nombre de ${C} doit diviser à la fois $${a}$ et $${b}$.\n${lotBase(a)} et ${lotBase(b)}.\nLe produit des facteurs premiers communs, chacun avec son plus petit exposant, vaut $${tex(fac(g))} = ${g}$.\n**Conclusion :** on peut préparer au maximum $${g}$ ${C}, avec $${u}$ ${X} et $${v}$ ${Y} dans chaque lot.`,
_v: { k: '4N2.partage', a, b }
});
},
() => {
const base = this.shuffle([2, 3, 5, 7]).slice(0, 3).sort((a, b) => a - b);
const ex = base.map(p => this.randInt(1, p <= 3 ? 3 : 2));
const f = base.map((p, i) => [p, ex[i]]);
const absents = this.shuffle([2, 3, 5, 7, 11, 13].filter(p => !base.includes(p)));
const goodF = [];
base.forEach((p, i) => { const e = this.randInt(0, ex[i]); if (e) goodF.push([p, e]); });
if (goodF.length < 2) return null;
const good = goodF.reduce((m, [p, e]) => m * p ** e, 1);
const N = f.reduce((m, [p, e]) => m * p ** e, 1);
const b1 = base[0] ** (ex[0] + 1) * base[1], b2 = absents[0] * base[1], b3 = absents[1] * base[2];
if (good === N || new Set([good, b1, b2, b3]).size < 4) return null;
return this._h4_mcq('4N2', t, {
title: 'Trouver un diviseur grâce à la décomposition',
statement: `On donne $N = ${tex(f)}$.\n**Parmi les nombres suivants, lequel est un diviseur de $N$ ?**`,
hint1: 'Décompose chaque proposition en produit de facteurs premiers, puis compare avec la décomposition de $N$.',
hint2: 'Un diviseur de $N$ ne contient que des facteurs premiers de $N$, avec des exposants au plus égaux à ceux de $N$.',
solution: `$${good} = ${tex(goodF)}$ : ses facteurs premiers figurent dans $N$, avec des exposants au plus égaux à ceux de $N$.\n$${b1} = ${tex(fac(b1))}$ : l'exposant de $${base[0]}$ est trop grand.\n$${b2} = ${tex(fac(b2))}$ : $${absents[0]}$ n'est pas un facteur premier de $N$.\n$${b3} = ${tex(fac(b3))}$ : $${absents[1]}$ n'est pas un facteur premier de $N$.\n**Conclusion :** le diviseur de $N$ est $${good}$.`,
_v: { k: '4N2.diviseur', N, opts: [good, b1, b2, b3] }
}, `$${good}$`, [b1, b2, b3].map(x => `$${x}$`));
}
],
4: [
() => {
let N, f, k, tries = 0;
do {
N = this.randInt(24, 600); f = fac(N);
k = f.filter(([, e]) => e % 2 === 1).reduce((m, [p]) => m * p, 1);
} while (++tries < 200 && !(k > 1 && k < N && f[f.length - 1][0] <= 13 && k <= 70));
if (!(k > 1 && k < N)) return null;
const R = Math.round(Math.sqrt(N * k));
const impairs = f.filter(([, e]) => e % 2 === 1).map(([p]) => `$${p}$`);
return Q({
title: 'Défi : compléter pour obtenir un carré',
statement: `**Quel est le plus petit entier $k$, supérieur ou égal à $1$, tel que $${N} \\times k$ soit le carré d'un nombre entier ?**`,
answer: String(k),
hint1: 'Dans la décomposition d\'un carré, tous les exposants sont pairs. Commence par décomposer le nombre donné.',
hint2: 'Repère les facteurs premiers dont l\'exposant est impair : ce sont eux, et eux seuls, qu\'il faut compléter.',
solution: `On décompose :\n${chain(N)}\nSoit $${N} = ${tex(f)}$. Dans le produit, chaque exposant doit devenir pair : il faut multiplier une fois de plus par ${impairs.length > 1 ? impairs.slice(0, -1).join(', ') + ' et ' + impairs[impairs.length - 1] : impairs[0]}.\nDonc $k = ${k}$ et $${N} \\times ${k} = ${N * k} = ${R}^2$.\n**Conclusion :** $k = ${k}$.`,
_v: { k: '4N2.carre', N }
});
},
() => {
const [X, Y, Z, C] = this.randChoice([['stylos', 'cahiers', 'règles', 'kits'], ['oranges', 'pommes', 'bananes', 'paniers'], ['billes', 'cartes', 'images', 'sachets'], ['biscuits', 'bonbons', 'chocolats', 'ballotins']]);
let u, v, w;
do { u = this.randInt(2, 9); v = this.randInt(2, 9); w = this.randInt(2, 9); } while (u === v || v === w || u === w || this.gcd(this.gcd(u, v), w) !== 1);
const g = this.randChoice([6, 8, 10, 12, 14, 15, 18, 20, 24]);
const a = g * u, b = g * v, c = g * w;
return Q({
title: 'Défi : partage de trois quantités',
statement: `On répartit $${a}$ ${X}, $${b}$ ${Y} et $${c}$ ${Z} dans le plus grand nombre possible de ${C} identiques, sans rien laisser de côté.\n**Combien d'articles, au total, contient alors chacun de ces ${C} ?**`,
answer: String(u + v + w),
hint1: H_LOT,
hint2: `${H_LOT2} Il reste à diviser chaque quantité par ce nombre, puis à additionner.`,
solution: `${lotBase(a)}, ${lotBase(b)} et ${lotBase(c)}.\nLe plus grand diviseur commun aux trois nombres est $${tex(fac(g))} = ${g}$ : on prépare $${g}$ ${C}.\nChacun contient $${a} \\div ${g} = ${u}$ ${X}, $${b} \\div ${g} = ${v}$ ${Y} et $${c} \\div ${g} = ${w}$ ${Z}, soit $${u} + ${v} + ${w} = ${u + v + w}$ articles.\n**Conclusion :** chacun contient $${u + v + w}$ articles.`,
_v: { k: '4N2.partage3', a, b, c }
});
}
]
};
return T[t];
}
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const FRACTION = 'Quel est le résultat juste ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4N2() {
const [a, b] = pick([[2, 3], [3, 4], [3, 5], [4, 5], [5, 6], [2, 7]]), [c, d] = pick([[2, 5], [3, 7], [5, 8], [4, 9], [7, 3], [5, 2]]);
return {
type: 'calcul', sujet: 'diviser par une fraction', intro: calculDe(), fausse: 2,
lignes: [`$${fr(a, b)} \\div ${fr(c, d)}$`, `$= ${fr(b, a)} \\times ${fr(c, d)}$`, `$= ${fr(b * c, a * d)}$`],
pourquoi: 'On multiplie par l\'inverse de la **seconde** fraction, celle par laquelle on divise. La première ne change pas.',
correction: `$${fr(a, b)} \\times ${fr(d, c)} = ${fr(a * d, b * c)}$${G.gcd(a * d, b * c) > 1 ? ` $= ${G.formatFraction(a * d, b * c)}$` : ''}.`,
demande: FRACTION, reponse: qa(a * d, b * c),
indice: 'Quelle fraction doit-on remplacer par son inverse ?', indice2: 'Diviser par un nombre, c\'est multiplier par son inverse.'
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
const prenom = G.atelier.prenom;
const nb = G.atelier.nb;
const fr = G.atelier.fr;
const frac = G.atelier.frac;
const pl = G.atelier.pl;
const rep = G.atelier.rep;
const IRR = G.atelier.IRR;
const exo = G.atelier.exo;
const qcm = G.atelier.qcm;
const multi = G.atelier.multi;
const C = G.atelierFigures.C;
const droite = G.atelierFigures.droite;
const bande = G.atelierFigures.bande;
const fig = G.atelierFigures.fig;
const rect = G.atelierFigures.rect;
const T = G.atelierFigures.T;
const pgcd = (a, b) => G.gcd(a, b);
const irr = (n, d) => pgcd(n, d) === 1;
const PREMIERS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
const dec = (f) => f.map(([p, k]) => (k > 1 ? `${p}^${k}` : `${p}`)).join(' \\times ');
const val = (f) => f.reduce((s, [p, k]) => s * Math.pow(p, k), 1);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
fautes_4N2(q, o) {
const F = o.fractions(q.statement), [a, b] = F[0] || [], [c, d] = F[1] || [], x = (n, m) => o.fraction(n, m);
switch (q.title) {
case 'Produit de deux fractions': case 'Multiplication de fractions avec simplification croisée': case 'Produit de fractions de signes quelconques':
return [
{ a: x(a * d, b * c), m: 'Tu as multiplié « en croix » : c\'est la règle de la division. Dans un produit, on multiplie les numérateurs entre eux et les dénominateurs entre eux.' },
{ a: x(a * d + b * c, b * d), m: 'Tu as additionné les deux fractions. Ici, le signe est $\\times$ : pas besoin de dénominateur commun.' },
{ a: [x(a + c, b + d), x(a * c, b + d), x(a + c, b * d)], m: 'Tu as additionné au lieu de multiplier, en haut ou en bas. Dans un produit, tout se multiplie.' }
];
case 'Produit de trois fractions en cascade':
return [{ a: x(F.reduce((s, f) => s + f[0], 0), F.reduce((s, f) => s + f[1], 0)), m: 'Tu as additionné les numérateurs et les dénominateurs. Dans un produit, tout se multiplie.' }];
case 'Produit d\'un entier et d\'une fraction': {
const [k] = o.nombres(q.statement);
return [
{ a: x(a, b * k), m: `Tu as multiplié le dénominateur par $${k}$. L'entier $${k}$ s'écrit $\\frac{${k}}{1}$ : il multiplie le numérateur.` },
{ a: `${k * a}/${k * b}`, m: `Tu as multiplié en haut et en bas par $${k}$ : la fraction n'a pas changé de valeur. Seul le numérateur est multiplié.` },
{ a: x(k * b + a, b), m: `Tu as additionné $${k}$ et la fraction. Ici, le signe est $\\times$.` }
];
}
case 'Fraction d\'une quantité': {
const [, , n] = o.nombres(q.statement);
return [
...(a === 1 ? [] : [{ a: o.decimal(n / b), m: `C'est la valeur d'une seule part, $\\frac{1}{${b}}$ de $${n}$. Il faut en prendre $${a}$.` }]),
...(b === 2 * a || b === a + 1 ? [] : [{ a: o.decimal(n - n * a / b), m: 'C\'est ce qui reste. Relis la question : que demande-t-on exactement ?' }]),
{ a: [o.decimal(n * a), o.decimal(n * b / a, 2)], m: `Partage d'abord en $${b}$ parts égales, puis prends-en $${a}$.` }
];
}
case 'Inverse d\'une fraction': case 'Inverse d\'un nombre relatif': {
const n = F.length ? [a, b] : [o.nombres(q.statement)[0], 1];
return [
{ a: [x(-n[0], n[1]), `-${n[0]}/${n[1]}`], m: 'C\'est l\'opposé : opposé et nombre ont pour somme $0$. Pour l\'inverse, c\'est le produit qui vaut $1$.' },
{ a: x(-n[1], n[0]), m: 'Tu as bien échangé le numérateur et le dénominateur, mais un nombre et son inverse ont le même signe.' }
];
}
case 'Quotient de fractions relatives': case 'Division de fractions (Multiplier par l\'inverse)':
return [
{ a: x(a * c, b * d), m: 'Tu as multiplié les deux fractions sans inverser la deuxième. Diviser par une fraction, c\'est multiplier par son inverse.' },
{ a: x(b * c, a * d), m: 'Tu as inversé la première fraction. C\'est la deuxième, celle par laquelle on divise, que l\'on inverse.' },
{ a: x(b * d, a * c), m: 'Tu as inversé les deux fractions. On garde la première et on inverse seulement la deuxième.' }
];
case 'Division d\'une fraction par un entier': {
const k = o.nombres(q.statement).pop();
return [
{ a: x(a * k, b), m: `Tu as multiplié par $${k}$. Diviser par $${k}$, c'est multiplier par $\\frac{1}{${k}}$ : le résultat doit être plus petit.` },
{ a: x(b * k, a), m: 'Tu as inversé la fraction au lieu de l\'entier. On garde le premier nombre et on inverse le deuxième.' }
];
}
case 'Division d\'un entier par une fraction': {
const [k] = o.nombres(q.statement);
return [
{ a: x(k * a, b), m: 'Tu as multiplié par la fraction sans l\'inverser. Diviser par une fraction, c\'est multiplier par son inverse.' },
{ a: x(a, b * k), m: 'Tu as inversé l\'entier au lieu de la fraction. On garde le premier nombre et on inverse le deuxième.' }
];
}
case 'Plus petit facteur premier': {
const [n] = o.nombres(q.statement).slice(-1), p = Number(q.answer);
return [
{ a: String(n / p), m: 'Ce nombre divise bien le nombre donné, mais il existe un diviseur premier plus petit.' },
{ a: ['1', '0'], m: 'Un nombre premier a exactement deux diviseurs : $1$ n\'en a qu\'un, il n\'est donc pas premier.' },
{ a: String(n), m: 'Ce nombre a d\'autres diviseurs que $1$ et lui-même : il n\'est pas premier.' }
];
}
case 'Partage en lots identiques': {
const [n, m] = o.nombres(q.statement), g = Number(q.answer);
return [
{ a: String((n + m) / g), m: 'C\'est le nombre d\'objets dans chaque lot. La question porte sur le nombre de lots.' },
{ a: [2, 3, 5, 7].filter((k) => k < g && g % k === 0).map(String), m: 'Avec ce nombre de lots, il ne reste rien : c\'est un partage possible, mais on peut en préparer davantage.' },
{ a: String(n * m / g), m: 'C\'est un multiple commun aux deux quantités. Pour partager, il faut un diviseur commun.' }
];
}
case 'Opérations combinées avec parenthèses prioritaires': {
const [e, f] = F[2];
return [{ a: x(a * d * f + b * c * e, b * d * f), m: 'Tu as calculé le produit avant la parenthèse. Ce qui est entre parenthèses se calcule en premier.' },
{ a: x((a + c) * e, (b + d) * f), m: 'Dans la parenthèse, on n\'additionne pas les dénominateurs : on garde le dénominateur commun.' }];
}
case 'Opérations combinées : soustraction et produit': case 'Opérations combinées : addition et produit': {
const [e, f] = F[2], s = /soustraction/.test(q.title) ? -1 : 1;
return [
{ a: x((a * d + s * b * c) * e, b * d * f), m: a * d + s * b * c === b * c ? 'La multiplication est prioritaire : calcule d\'abord le produit, puis soustrais-le de la première fraction.' : 'Tu as calculé de gauche à droite. La multiplication est prioritaire : commence par le produit.' },
{ a: x(c * e, d * f), m: 'C\'est le résultat du produit. Il reste une opération à faire avec la première fraction.' }
];
}
case 'Opérations combinées : division puis addition': {
const [e, f] = F[2];
return [
{ a: x(a * c * f + b * d * e, b * d * f), m: 'Tu as multiplié au lieu de diviser : la deuxième fraction n\'a pas été inversée.' },
{ a: x(a * d, b * c), m: 'C\'est le résultat de la division. Il reste à ajouter la dernière fraction.' }
];
}
case 'Enchaînement : différence puis division': {
const [e, f] = F[2];
return [
{ a: x((a * d - b * c) * e, b * d * f), m: 'La différence est juste, mais tu as multiplié par la dernière fraction sans l\'inverser.' },
{ a: x(a * d - b * c, b * d), m: 'C\'est la valeur de la parenthèse. Il reste à diviser par la dernière fraction.' }
];
}
case 'Encadrer une fraction entre deux entiers consécutifs': {
const n = Number(q.answer);
return [{ a: String(n + 1), m: 'C\'est l\'entier juste au-dessus de la fraction. On cherche $n$, l\'entier juste en dessous.' },
{ a: String(-n), m: 'La taille est bonne, mais pas le signe : place la fraction sur une droite graduée.' }];
}
case 'Problème : fraction d\'une fraction':
return [
{ a: x(a * d + b * c, b * d), m: 'Tu as additionné les deux fractions. « Les … de cette partie » se traduit par une multiplication.' },
{ a: x(a * d, b * c), m: 'Tu as divisé. Prendre une fraction d\'une quantité, c\'est multiplier.' },
...(d === 2 * c ? [] : [{ a: x(a * (d - c), b * d), m: 'C\'est la part de ceux qui ne sont pas concernés. Relis la question.' }])
];
case 'Défi : facteur manquant fractionnaire':
return [{ a: x(a * c, b * d), m: 'Tu as multiplié les deux fractions. Pour trouver un facteur, on divise le produit par l\'autre facteur.' },
{ a: x(a * d, b * c), m: 'Le quotient est à l\'envers : on divise le produit, à droite du signe égal, par le facteur connu.' }];
case 'Défi : quatre opérations sur les fractions': {
const [e, f] = F[2], [g, h] = F[3];
return [{ a: x((a * d - b * c) * (e * h + f * g), b * d * f * h), m: 'Après la parenthèse, le produit est prioritaire sur la soustraction.' }];
}
case 'Reconnaître un nombre premier':
return q.options.map((t) => Number(t.replace(/\D/g, ''))).map((n) => { const p = PREMIERS.find((k) => k < n && n % k === 0); return p && { a: `$${n}$`, m: `Ce nombre a un autre diviseur que $1$ et lui-même : $${n} = ${p} \\times ${n / p}$. Il n'est pas premier.` }; }).filter(Boolean);
case 'Comparer deux fractions':
return [{ a: /=/, m: 'Écris les deux fractions avec le même dénominateur : leurs numérateurs sont-ils égaux ?' },
{ a: /[<>]/, m: 'Le signe est dans le mauvais sens. Avec le même dénominateur positif, la plus grande fraction est celle qui a le plus grand numérateur.' }];
case 'Décomposition en produit de facteurs premiers': {
const [n] = o.nombres(q.statement).slice(-1), lu = (t) => t.replace(/[${}\s]/g, '').split('\\times').map((s) => s.split('^').map(Number));
return q.options.map((t) => {
const f = lu(t), p = val(f.map(([u, v]) => [u, v || 1])), faux = f.find(([u]) => !PREMIERS.includes(u));
if (p !== n) return { a: t, m: `Effectue ce produit : il vaut $${nb(p)}$, et non $${n}$.` };
return faux ? { a: t, m: `Le produit est bon, mais $${faux[0]}$ n'est pas un nombre premier : on peut encore le décomposer.` } : null;
}).filter(Boolean);
}
case 'Écrire un quotient de décimaux comme quotient d\'entiers': {
const good = q.options[q.correctIndex], [[u, v]] = o.fractions(good);
return q.options.filter((t) => t !== good).map((t) => { const [[r, s]] = o.fractions(t); return { a: t, m: Math.abs(r * u - s * v) < 1e-9 ? 'Tu as échangé le numérateur et le dénominateur.' : 'On multiplie en haut et en bas par le même nombre, $10$ ou $100$. Ici, un seul des deux a été multiplié comme il faut.' }; });
}
case 'Quotient décimal ou non':
return [{ a: 'Oui', m: 'Pose la division, ou simplifie le quotient : le dénominateur garde un facteur premier autre que $2$ et $5$, elle ne s\'arrête donc jamais.' },
{ a: 'Non', m: 'Simplifie le quotient : son dénominateur n\'a plus que les facteurs premiers $2$ et $5$, la division s\'arrête donc.' }];
case 'Ranger des fractions': case 'Trouver un diviseur grâce à la décomposition': case 'Trouver une fraction entre deux nombres':
return q.title === 'Ranger des fractions'
? [{ a: /./, m: 'Croissant veut dire du plus petit au plus grand. Entre deux nombres négatifs, le plus petit est le plus éloigné de zéro.' }]
: /diviseur/.test(q.title)
? [{ a: /./, m: 'Décompose ce nombre : l\'un de ses facteurs premiers manque dans $N$, ou y apparaît moins de fois.' }]
: [{ a: /./, m: 'Écris les trois fractions avec le même dénominateur : le numérateur de celle-ci n\'est pas strictement entre les deux autres.' }];
default: return [];
}
},
familles_4N2() {
return {
1: [
() => {
const [b, d] = [rnd(3, 6), rnd(3, 5)], [a, c] = cherche(() => [rnd(1, b - 1), rnd(1, d - 1)], ([x, y]) => x * y > 1 && x !== y), u = Math.min(38, 240 / b);
let s = '';
for (let i = 0; i < d; i++) for (let j = 0; j < b; j++) { const x = j < a, y = i < c; s += rect(j * u, i * u, u, u, { fond: x && y ? C.bleu : x || y ? C.gris : undefined, f: x && y ? 0.55 : 0.12, w: 1.3 }); }
return qcm({
title: 'Produit lu sur un rectangle partagé', skill: 'Donner du sens au produit de deux fractions',
statement: `Ce rectangle a une aire égale à $1$. ${fig(`Rectangle partagé en ${b} colonnes et ${d} lignes de même taille. La partie bleue occupe ${a} ${pl(a, 'colonne')} sur ${b} et ${c} ${pl(c, 'ligne')} sur ${d}.`, s)}Quel produit donne l'aire de la partie **bleue** ?`,
bon: `$${frac(a, b)} \\times ${frac(c, d)}$`,
faux: [[`$${frac(a, b)} + ${frac(c, d)}$`, 'La somme des deux fractions compte des cases qui ne sont pas bleues. La partie bleue est « une fraction d\'une fraction » du rectangle.'],
[`$${frac(b - a, b)} \\times ${frac(c, d)}$`, `Compte les colonnes bleues : tu as pris celles qui ne le sont pas. Il y a $${b}$ colonnes en tout.`],
[`$${frac(a, b)} \\times ${frac(d - c, d)}$`, `Compte les lignes bleues : tu as pris celles qui ne le sont pas. Il y a $${d}$ lignes en tout.`],
[`$${frac(a, d)} \\times ${frac(c, b)}$`, `Regarde bien les partages : le rectangle a $${b}$ colonnes et $${d}$ lignes. Chaque fraction compare des colonnes entre elles, ou des lignes entre elles.`]],
hint1: 'Quelle fraction de la largeur la partie bleue occupe-t-elle ? Et quelle fraction de la hauteur ?', hint2: `En largeur, elle occupe $${a}$ ${pl(a, 'colonne')} sur $${b}$.`,
solution: `La partie bleue occupe $${frac(a, b)}$ de la largeur et $${frac(c, d)}$ de la hauteur : son aire est $${frac(a, b)} \\times ${frac(c, d)}$.\n\nOn vérifie en comptant : $${a * c}$ ${pl(a * c, 'case bleue', 'cases bleues')} sur $${b * d}$, donc $${frac(a * c, b * d)}$.`
});
},
() => {
const b = pick([2, 3, 4, 5]), a = b === 2 ? 1 : pick([1, 2, 3].filter((k) => k < b && irr(k, b))), n = rnd(2, 5) * a * (a === 1 && b < 4 ? 1 : 1), k = n * b / a;
const u = Math.min(56, 280 / n), long = a / b * u; let s = '';
for (let i = 0; i < k; i++) s += rect(i * long, 0, long, 34, { fond: i % 2 ? C.orange : C.bleu, f: 0.25, w: 1.2 });
for (let i = 0; i <= n; i++) s += rect(i * u - 0.6, 40, 1.2, 9, { fond: C.encre, f: 1, w: 0 }) + T(i * u, 66, i, { t: 13 });
return exo({
title: 'Quotient lu sur une bande', skill: 'Donner du sens au quotient par une fraction',
statement: `Une bande de longueur $${n}$ est découpée en morceaux de longueur $${frac(a, b)}$.${fig(`Bande de longueur ${n} découpée en ${k} morceaux égaux, au-dessus d'une droite graduée de 0 à ${n}.`, s)}À l'aide de la figure, donner la valeur de $${n} \\div ${frac(a, b)}$.`, answer: String(k),
hint1: `$${n} \\div ${frac(a, b)}$ répond à la question : combien de fois $${frac(a, b)}$ dans $${n}$ ?`, hint2: 'Compte les morceaux de la bande.',
solution: `On compte les morceaux : il y en a $${k}$, donc $${n} \\div ${frac(a, b)} = ${k}$.\n\nPar le calcul, on multiplie par l'inverse : $${n} \\times ${a === 1 ? b : frac(b, a)} = ${k}$.`,
fautes: [{ a: rep(n * a, b), m: `Tu as multiplié $${n}$ par $${frac(a, b)}$. Ici, on compte combien de morceaux tiennent dans la bande.` }, { a: String(n), m: 'C\'est la longueur de la bande. On demande le nombre de morceaux.' }]
});
},
() => {
const [a, b] = pick([[2, 3], [3, 4], [2, 5], [4, 5], [5, 6]]), [c, d] = cherche(() => pick([[1, 2], [1, 3], [3, 5], [2, 7], [3, 8]]), ([, y]) => y !== b);
const p = prenom(), t = pick([
[`${p.nom} parcourt les $${frac(a, b)}$ d'un trajet à vélo. Ce matin, ${p.il} a déjà fait $${frac(c, d)}$ **de cette partie**. Quelle fraction du trajet cela représente-t-il ?`, 'x'],
[`${p.nom} mange $${frac(c, d)}$ d'une tarte, et une autre personne mange $${frac(a, b)}$ d'une autre tarte de même taille. Quelle quantité de tarte ont-elles mangée ensemble ?`, '+'],
[`Une bouteille contient $${frac(a, b)}$ de litre. On la vide dans des verres de $${frac(c, d)}$ de litre. Combien de verres pleins cela fait-il, en comptant la fraction de verre qui reste ?`, '/']
]);
const X = [`$${frac(a, b)} \\times ${frac(c, d)}$`, `$${frac(a, b)} + ${frac(c, d)}$`, `$${frac(a, b)} \\div ${frac(c, d)}$`], k = 'x+/'.indexOf(t[1]);
const M = ['Une multiplication sert à prendre une fraction **de** quelque chose. Cherche ce mot dans l\'énoncé.', 'Une addition sert à réunir deux quantités. Dans l\'énoncé, réunit-on vraiment deux quantités ?', 'Une division sert à compter combien de fois une quantité est contenue dans une autre.'];
return qcm({
title: 'Choisir la bonne opération', skill: 'Reconnaître l\'opération qui traduit une situation',
statement: `${t[0]}\n\nQuel calcul répond à la question ?`, bon: X[k], faux: [0, 1, 2].filter((i) => i !== k).map((i) => [X[i], M[i]]),
hint1: 'Reformule la question : est-ce « une fraction de », « en tout » ou « combien de fois » ?', hint2: ['Le mot « de » entre deux fractions annonce une multiplication.', 'On réunit deux quantités de tarte.', 'On cherche combien de verres sont contenus dans la bouteille.'][k],
solution: ['Prendre une fraction **de** cette partie, c\'est multiplier les deux fractions.', 'On réunit deux quantités mesurées avec la même unité (une tarte) : on les additionne.', 'On cherche combien de fois la contenance d\'un verre est contenue dans celle de la bouteille : c\'est une division.'][k] + `\n\nLe calcul est ${X[k]}.`
});
}
],
2: [
() => {
const n = rnd(6, 60), P = [
[`$${n} \\times ${frac(rnd(2, 4), 5)}$`, false, 'on multiplie par un nombre plus petit que $1$, le résultat est plus petit'],
[`$${n} \\div ${frac(rnd(2, 6), 7)}$`, true, 'on divise par un nombre plus petit que $1$, le résultat est plus grand'],
[`$${n} \\times ${frac(pick([5, 7, 9]), 4)}$`, true, 'on multiplie par un nombre plus grand que $1$, le résultat est plus grand'],
[`$${n} \\div ${frac(pick([4, 5, 7, 8]), 3)}$`, false, 'on divise par un nombre plus grand que $1$, le résultat est plus petit'],
[`$${n} \\times ${frac(9, 8)}$`, true, 'on multiplie par $\\dfrac{9}{8}$, plus grand que $1$, le résultat est plus grand'],
[`$${n} \\div ${frac(1, rnd(2, 9))}$`, true, 'on divise par un nombre plus petit que $1$, le résultat est plus grand']];
const choix = cherche(() => melange(P).slice(0, 4), (l) => l.some((x) => x[1]) && l.some((x) => !x[1]));
return multi({
titre: 'Plus grand que le nombre de départ, sans calculer', competence: 'Prévoir l\'ordre de grandeur d\'un produit ou d\'un quotient',
sujet: `Sans effectuer les calculs, trouver les résultats **plus grands que $${n}$**.`, propositions: choix.map(([t, v, p]) => ({ t, v, p: `${p[0].toUpperCase()}${p.slice(1)}.` })),
indice: 'Compare d\'abord chaque fraction à $1$.', indice2: 'Multiplier par un nombre plus petit que $1$ diminue ; diviser par un nombre plus petit que $1$ augmente.'
});
},
() => {
const b = pick([3, 4, 5, 6]), m = rnd(-2, 0), k = cherche(() => rnd(1, 3 * b - 1), (x) => irr(x + m * b, b)), n = m * b + k;
return exo({
title: 'Lire une fraction sur une droite graduée', skill: 'Repérer un nombre rationnel sur une droite',
statement: `Quelle est l'abscisse du point $A$ ?${droite({ min: m, max: m + 3, sous: b, points: [[n / b, 'A']] })}Donner une fraction irréductible.`, answer: rep(n, b),
hint1: 'En combien de parts égales chaque unité est-elle partagée ?', hint2: `Une petite graduation vaut $${frac(1, b)}$. Pars de $0$ et compte.`,
solution: `Chaque unité est partagée en $${b}$ parts égales : une petite graduation vaut $${frac(1, b)}$.\n\nÀ partir de $0$, on compte $${Math.abs(n)}$ ${pl(n, 'graduation', 'graduations')} vers la ${n > 0 ? 'droite' : 'gauche'} : l'abscisse de $A$ est $${fr(n, b)}$.`,
fautes: [{ a: rep(-n, b), m: 'La distance à zéro est bonne, mais pas le côté : à gauche de $0$, les nombres sont négatifs.' }, { a: [rep(n, b + 1), rep(n, b - 1 || 1)], m: 'Compte les intervalles entre $0$ et $1$, et non les traits : tu trouveras le bon dénominateur.' }].concat(m < 0 ? [{ a: rep(k, b), m: `Tu as compté à partir de $${m}$. L'abscisse se compte à partir de $0$.` }] : [])
});
},
() => {
const [n, d] = pick([[3, 4], [2, 3], [1, 3], [1, 4], [5, 6]]), v = cherche(() => rnd(3, 24), (x) => x * n % d === 0 && x > 3), D = v * n / d, p = prenom();
return exo({
title: 'Retrouver une vitesse avec une durée en fraction', skill: 'Diviser par une fraction dans un problème',
statement: `${p.nom} parcourt $${D}$ km en $${frac(n, d)}$ d'heure, toujours à la même vitesse. Quelle est cette vitesse, en km/h ?`, answer: String(v),
hint1: 'La vitesse est la distance divisée par la durée en heures.', hint2: `Il faut calculer $${D} \\div ${frac(n, d)}$.`,
solution: `$$${D} \\div ${frac(n, d)} = ${D} \\times ${n === 1 ? d : frac(d, n)} = ${v}$$\n\nLa vitesse est $${v}$ km/h. On vérifie : ${n === 1 ? '' : 'les '}$${frac(n, d)}$ de $${v}$ ${n === 1 ? 'fait' : 'font'} bien $${D}$.`,
fautes: [{ a: rep(D * n, d), m: 'Tu as multiplié par la durée. En une heure entière, la distance est plus grande qu\'en une partie d\'heure.' }].concat(n > 1 ? [{ a: rep(D, d), m: `Tu as divisé par $${d}$ seulement. On divise par la fraction, donc on multiplie par son inverse.` }] : [])
});
}
],
3: [
() => {
const [p, e] = pick([[2, 2], [2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [3, 4]]);
const reste = cherche(() => tire([2, 3, 5, 7, 11].filter((x) => x !== p), rnd(1, 2)).sort((a, b) => a - b).map((x) => [x, 1]), (l) => val(l) * p ** e <= 900);
const f = [...reste, [p, e]].sort((a, b) => a[0] - b[0]), n = val(f);
return exo({
title: 'Exposant manquant dans une décomposition', skill: 'Décomposer un entier en facteurs premiers',
statement: `La décomposition de $${n}$ en produit de facteurs premiers est de la forme $${p}^n \\times ${dec(reste)}$. Combien vaut l'exposant $n$ ?`.replace(/\^n/, '^{\\,n}'), answer: String(e),
hint1: `Calcule $${dec(reste)}$, puis divise $${n}$ par le résultat.`, hint2: `$${n} \\div ${val(reste)} = ${n / val(reste)}$ : c'est une puissance de $${p}$.`,
solution: `$${dec(reste)} = ${val(reste)}$ et $${n} \\div ${val(reste)} = ${n / val(reste)}$.\n\nOr $${n / val(reste)} = ${Array(e).fill(p).join(' \\times ')}$, donc l'exposant est $${e}$ : $${n} = ${dec(f)}$.`,
fautes: [{ a: String(n / val(reste)), m: `C'est la valeur de la puissance de $${p}$. On demande l'exposant : combien de fois le facteur $${p}$ apparaît-il ?` }, { a: String(e + 1), m: `Avec cet exposant, le produit est trop grand. Compte de nouveau les facteurs $${p}$.` }]
});
},
() => {
const a = rnd(2, 5), b = cherche(() => rnd(2, 7), (x) => irr(a, x)), [c, d] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4]]), x = rnd(-4, 4, [0]), n = (x * a * d + b * c), m = b * d;
return exo({
title: 'Programme de calcul avec des fractions', skill: 'Enchaîner des opérations sur des fractions',
statement: `Voici un programme de calcul.\n\n- Choisir un nombre.\n- Le multiplier par $${frac(a, b)}$.\n- Ajouter $${frac(c, d)}$ au résultat.\n\nQuel résultat obtient-on si on choisit $${x}$ ?${IRR}`, answer: rep(n, m),
hint1: 'Écris les étapes l\'une après l\'autre, sans tout calculer d\'un coup.', hint2: `La première étape donne $${fr(x * a, b)}$.`,
solution: `On multiplie : $${x} \\times ${frac(a, b)} = ${fr(x * a, b)}$.\n\nOn ajoute, avec un dénominateur commun :\n$$${fr(x * a, b)} + ${frac(c, d)} = ${fr(n, m)}$$`,
fautes: [{ a: rep(x * a, b), m: 'C\'est le résultat de la première étape. Il reste à ajouter la dernière fraction.' }, { a: rep((x * b + a) * d + b * c, m), m: 'Tu as ajouté la première fraction. La première étape est une multiplication.' }].concat(x < 0 ? [{ a: rep(-x * a * d + b * c, m), m: 'Vérifie le signe du produit de la première étape : on multiplie un nombre négatif par un nombre positif.' }] : [])
});
},
() => {
const g = pick([6, 8, 9, 10, 12, 14, 15, 18]), [u, v] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => irr(x, y)), [A, B, L] = pick([['roses', 'tulipes', 'bouquets'], ['pommes', 'poires', 'corbeilles'], ['stylos', 'cahiers', 'pochettes']]);
return exo({
title: 'Contenu d\'un lot dans un partage', skill: 'Utiliser un diviseur commun dans un problème',
statement: `Avec $${g * u}$ ${A} et $${g * v}$ ${B}, on prépare le plus grand nombre possible de ${L} identiques, en utilisant tout. Combien de **${A}** y a-t-il dans chaque lot ?`, answer: String(u),
hint1: `Trouve d'abord le plus grand nombre de lots : il divise $${g * u}$ et $${g * v}$.`, hint2: `On peut préparer $${g}$ lots.`,
solution: `Le plus grand nombre qui divise à la fois $${g * u}$ et $${g * v}$ est $${g}$ : on prépare $${g}$ ${L}.\n\n$${g * u} \\div ${g} = ${u}$ : chaque lot contient $${u}$ ${A}, et $${v}$ ${B}.`,
fautes: [{ a: String(g), m: `C'est le nombre de lots. On demande combien de ${A} il y a dans chacun.` }, { a: String(v), m: `C'est le nombre de ${B} dans chaque lot. Relis la question.` }, { a: String(u + v), m: `C'est le nombre total d'objets dans un lot. On demande seulement les ${A}.` }]
});
}
],
4: [
() => {
const [a, b] = pick([[1, 3], [2, 5], [1, 4], [3, 8]]), [c, d] = pick([[1, 2], [2, 3], [3, 4]]), k = rnd(2, 9), n = b * d * k * 5, r = n * (b - a) / b * (d - c) / d, w = rep(r, 1);
return exo({
title: 'Fraction d\'un reste', skill: 'Résoudre un problème avec une fraction d\'un reste',
statement: `Une cuve contient $${nb(n)}$ litres d'eau. Le matin, on en utilise ${a === 1 ? 'le' : 'les'} $${frac(a, b)}$. L'après-midi, on utilise ${c === 1 ? 'la moitié' : `les $${frac(c, d)}$`} **de ce qui reste**. Combien de litres reste-t-il le soir ?`.replace(/le \$\\dfrac\{1\}\{(\d)\}\$/, (m, x) => (x === '3' ? 'le tiers' : 'le quart')), answer: w,
hint1: 'Quelle fraction de la cuve reste-t-il à midi ?', hint2: `À midi, il reste $${frac(b - a, b)}$ de la cuve, soit $${nb(n * (b - a) / b)}$ litres.`,
solution: `À midi, il reste $1 - ${frac(a, b)} = ${frac(b - a, b)}$ de la cuve : $${frac(b - a, b)} \\times ${nb(n)} = ${nb(n * (b - a) / b)}$ litres.\n\nLe soir, il reste $${frac(d - c, d)}$ de cette quantité : $${frac(d - c, d)} \\times ${nb(n * (b - a) / b)} = ${nb(r)}$ litres.`,
fautes: [{ a: rep(n * (b - a) / b), m: 'C\'est ce qui reste à midi. L\'après-midi, on utilise encore de l\'eau.' }, { a: rep(Math.round(n * (1 - a / b - c / d) * 100) / 100), m: 'La deuxième fraction porte sur ce qui reste à midi, et non sur toute la cuve.' }].concat(d > 2 ? [{ a: rep(n * (b - a) / b * c / d), m: 'C\'est la quantité utilisée l\'après-midi. On demande ce qui reste le soir.' }] : [])
});
},
() => {
const n = rnd(8, 40), m = rnd(2, 5), f = (k) => frac(k, k + 1);
return exo({
title: 'Un long produit qui se simplifie', skill: 'Simplifier avant de calculer',
statement: `Calculer ce produit, où chaque numérateur est égal au dénominateur précédent :\n\n$$${f(m)} \\times ${f(m + 1)} \\times ${f(m + 2)} \\times \\cdots \\times ${f(n)}$$${IRR}`, answer: rep(m, n + 1),
hint1: 'Essaie d\'abord avec deux fractions, puis trois. Que remarques-tu ?', hint2: `Le facteur $${m + 1}$ est en bas de la première fraction et en haut de la deuxième.`,
solution: `Chaque dénominateur se simplifie avec le numérateur suivant. Il reste seulement le premier numérateur, $${m}$, et le dernier dénominateur, $${n + 1}$.\n\n$$${frac(m, n + 1)}${irr(m, n + 1) ? '' : ` = ${fr(m, n + 1)}`}$$`,
fautes: [{ a: rep(m, n), m: 'Presque : le dernier dénominateur ne se simplifie avec rien. Lis-le bien.' }, { a: rep(1, n + 1), m: 'Le premier numérateur reste aussi : aucun dénominateur ne se simplifie avec lui.' }, { a: '1', m: 'Il reste un numérateur au début et un dénominateur à la fin : tout ne se simplifie pas.' }]
});
},
() => {
const [a, b] = cherche(() => [rnd(12, 40), rnd(12, 40)], ([x, y]) => x < y && pgcd(x, y) >= 4 && pgcd(x, y) < x && x * y / pgcd(x, y) < 400), g = pgcd(a, b), m = a * b / g;
return exo({
title: 'Deux roues dentées', skill: 'Chercher un multiple commun avec des facteurs premiers',
statement: `Deux roues dentées sont en contact : la petite a $${a}$ dents, la grande en a $${b}$. On marque les deux dents qui se touchent au départ. Combien de tours la **petite** roue doit-elle faire pour que ces deux dents se touchent de nouveau, pour la première fois ?`, answer: String(m / a),
hint1: 'Le nombre de dents passées au point de contact doit être un multiple des deux nombres.', hint2: `Le plus petit multiple commun à $${a}$ et $${b}$ est $${m}$.`,
solution: `Les deux dents marquées se retrouvent quand le nombre de dents passées est un multiple de $${a}$ et de $${b}$. Le plus petit est $${m}$, car $${m} = ${a} \\times ${m / a} = ${b} \\times ${m / b}$.\n\nLa petite roue fait donc $${m / a}$ tours, et la grande $${m / b}$.`,
fautes: [{ a: String(m / b), m: 'C\'est le nombre de tours de la grande roue. On demande la petite.' }, { a: String(m), m: 'C\'est le nombre de dents passées au point de contact. Il reste à le convertir en tours de la petite roue.' }, { a: String(b), m: 'Après ce nombre de tours, les dents se touchent bien, mais ce n\'est pas la première fois.' }]
});
}
]
};
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4N2"] = "87a0be";
