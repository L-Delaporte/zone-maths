// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/4N2.js, js/familles/4N1.js, js/familles/4N3.js, js/familles/4N4.js, js/familles/4N5.js, js/familles/4G1.js, js/familles/4G2.js, js/familles/4G3.js, js/familles/4G4.js, js/familles/4D1.js, js/familles/4D2.js, js/familles/4P1.js, js/familles/4P2.js, js/familles/4A1.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, sauf = []) => G.randInt(a, b, sauf);
const pick = (liste) => G.randChoice(liste);
const melange = (liste) => G.shuffle(liste.slice());
const tire = (liste, n) => melange(liste).slice(0, n);
const cherche = (tirage, convient) => {
for (let i = 0; i < 100000; i++) { const x = tirage(); if (convient(x)) return x; }
throw new Error('cherche : aucun tirage ne convient');
};
const PRENOMS = ['Lina:elle', 'Adam:il', 'Inès:elle', 'Sami:il', 'Jade:elle', 'Tom:il', 'Nour:elle', 'Malo:il', 'Alice:elle', 'Yanis:il', 'Zoé:elle', 'Rayan:il', 'Chloé:elle', 'Noé:il', 'Emma:elle', 'Paul:il'];
const prenoms = (n) => tire(PRENOMS, n).map((s) => {
const [nom, il] = s.split(':'), voyelle = /^[AEIOUYÉÈ]/.test(nom) && !/^Y[aeo]/.test(nom);
return { nom, il, e: il === 'elle' ? 'e' : '', de: voyelle ? `d'${nom}` : `de ${nom}`, que: voyelle ? `qu'${nom}` : `que ${nom}` };
});
const prenom = () => prenoms(1)[0];
const milliers = (s, sep) => s.replace(/^(-?)(\d{4,})/, (m, a, b) => a + b.replace(/\B(?=(\d{3})+$)/g, sep));
const nb = (x) => milliers(G.formatDecimal(x), '\\,');
const txt = (x) => milliers(G.formatDecimal(x, { text: true }), '\u202f').replace('-', '\u2212');
const fr = (n, d = 1) => {
const [a, b] = G.simplifyFraction(n, d);
return b === 1 ? nb(a) : `${a < 0 ? '-' : ''}\\dfrac{${nb(Math.abs(a))}}{${nb(b)}}`;
};
const frac = (n, d) => `${n * d < 0 ? '-' : ''}\\dfrac{${nb(Math.abs(n))}}{${nb(Math.abs(d))}}`;
const neg = (x) => (typeof x === 'string' ? /^\s*-/.test(x) : x < 0);
const abs = (x) => (typeof x === 'string' ? x.replace(/^\s*-\s*/, '') : nb(Math.abs(x)));
const par = (x) => (neg(x) ? (/frac/.test(x) ? `\\left(-${abs(x)}\\right)` : `(-${abs(x)})`) : abs(x));
const plus = (x) => `${neg(x) ? '-' : '+'} ${abs(x)}`;
const poly = (c, x = 'x') => {
let s = '';
c.forEach((a, i) => {
const k = c.length - 1 - i, v = abs(a);
if (v === '0') return;
const m = k ? `${v === '1' ? '' : v}${x}${k > 1 ? `^${k > 9 ? `{${k}}` : k}` : ''}` : v;
s += s ? ` ${neg(a) ? '-' : '+'} ${m}` : (neg(a) ? '-' : '') + m;
});
return s || '0';
};
const liste = (l, mot = 'et') => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} ${mot} ${l[l.length - 1]}`);
const pl = (n, un, des) => (Math.abs(n) >= 2 ? des || `${un}s` : un);
const rep = (n, d) => (d === undefined ? G.formatDecimal(n, { text: true }) : G.fracAnswer(n, d));
const repPoly = (c, x = 'x') => poly(c, x).replace(/\\,|\s/g, '').replace(/\{,\}/g, ',').replace(/\\dfrac\{(\d+)\}\{(\d+)\}/g, '$1/$2');
const IRR = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => {
const vus = new Set([o.bon]), faux = o.faux.filter(([t]) => !vus.has(t) && vus.add(t)).slice(0, 3);
if (faux.length < 2) throw new Error('qcm : moins de trois choix différents');
const q = Object.assign({ type: 'mcq' }, o, { options: [o.bon, ...faux.map((f) => f[0])], explanations: ['', ...faux.map((f) => f[1])], correctIndex: 0, answer: o.bon });
delete q.bon; delete q.faux;
return q;
};
const ordre = (o) => G._orderQuestion(o);
const multi = (o) => G._multiQuestion(o);
const tableau = (lignes) => `\n\n${[lignes[0], lignes[0].map(() => ':---:'), ...lignes.slice(1)].map((l) => `| ${l.join(' | ')} |`).join('\n')}\n\n`;
const programme = (lignes, langage = 'text') => `\n\n\`\`\`${langage}\n${lignes.join('\n')}\n\`\`\`\n\n`;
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
atelier: { rnd, pick, melange, tire, cherche, prenom, prenoms, nb, txt, fr, frac, par, plus, poly, liste, pl, rep, repPoly, IRR, exo, qcm, ordre, multi, tableau, programme },
atelierFigures: { C, T, L, rect, polygone, ligne, cercle, ellipse, point, fleche, milieu, vers, nom, cote, droit, angle, code, fig, plan, triangle, droite, repere, barres, bande, grille }
});
})();
window.MathsGenerators.registerCollege({
_h4_run(ch, tier, mastery) {
const t = this.resolveTier(tier);
const cfg = this._h4_cfg()[ch] || {};
const fams = this['_h4_fams' + ch](t) || [];
const wBase = cfg.bw && cfg.bw[t - 1] !== undefined ? cfg.bw[t - 1] : 2;
let q = null;
for (let k = 0; k < 20 && !q; k++) {
const r = Math.random() * (fams.length + wBase);
if (r < wBase) {
q = this['_h4_base' + ch](t, mastery);
if (q && cfg.skip && cfg.skip.test(q.title || '')) q = null;
} else {
q = fams[Math.min(fams.length - 1, Math.floor(r - wBase))].call(this);
}
}
return this._h4_finish(ch, t, q, cfg);
},
_h4_finish(ch, t, q, cfg) {
if (!q) return q;
q.chapterId = ch;
q.tier = t;
if (!q.type) q.type = 'exact';
q.title = String(q.title || '').replace(/\s*\(\d+ème\)\s*$/, '').replace(/^Défi \d+ème\s*:\s*/, 'Défi : ');
q.statement = String(q.statement).replace(/(Résoudre)\s+dans\s+\$\\mathbb\{R\}\$\s+/g, '$1 ');
if (!q._v) {
for (const [re, p] of (cfg.patch || [])) {
if (!re.test(q.title)) continue;
if (p.h1) q.hint1 = typeof p.h1 === 'function' ? p.h1.call(this, q) : p.h1;
if (p.h2) q.hint2 = typeof p.h2 === 'function' ? p.h2.call(this, q) : p.h2;
if (p.pre) q.solution = `${p.pre}\n\n${q.solution}`;
if (p.post) q.solution = `${q.solution}\n\n${typeof p.post === 'function' ? p.post.call(this, q) : p.post}`;
break;
}
}
if (/^(60|100|1000|90|180|360|3600)$/.test(String(q.answer))) q._hintLeakOk = true;
if (!q.hint2 || q.hint2 === q.hint1) q.hint2 = cfg.h2 || 'Relis la propriété du cours correspondant à cette question, puis applique-la étape par étape.';
if ((ch === '4N2' || ch === '4D2') && q.acceptUnreduced !== false) q.acceptUnreduced = true;
if (ch === '4G2' && !/Thalès/.test(q.title) && /milieu|cercle|médiane|centre|inscrit/i.test(q.title)) {
const defi = q.title.startsWith('Défi : ');
const titre = defi ? q.title.slice(7) : q.title;
q.title = (defi ? 'Défi, pour aller plus loin : ' : 'Pour aller plus loin : ') + titre.charAt(0).toLowerCase() + titre.slice(1);
q.statement = '**Pour aller plus loin** (non exigible en 4e).\n' + q.statement;
}
return q;
},
_h4_Q(ch, t, o) {
return Object.assign({ chapterId: ch, tier: t, type: 'exact' }, o);
},
_h4_mcq(ch, t, o, good, bad) {
const options = this.shuffle([good, ...bad]);
return Object.assign({ chapterId: ch, tier: t, type: 'mcq', options, correctIndex: options.indexOf(good), answer: good }, o);
},
_h4_r(v) {
const s = this.formatDecimal(v);
return v < 0 ? `(${s})` : s;
},
_h4_fr(n, d, simp = true) {
if (simp) return this.formatFraction(n, d);
const neg = (n < 0) !== (d < 0) && n !== 0;
return `${neg ? '-' : ''}\\frac{${Math.abs(n)}}{${Math.abs(d)}}`;
},
_h4_cfg() {
if (this._h4_cfgCache) return this._h4_cfgCache;
const C = {};
{
const VAR = 'Une variable contient une valeur ; « mettre [V] à … » remplace cette valeur, « ajouter … à [V] » l\'augmente. Les instructions s\'exécutent dans l\'ordre, de haut en bas.';
const SI = 'Instruction « si … alors … sinon … » : si la condition est vraie, seul le bloc « alors » est exécuté ; sinon, seul le bloc « sinon ».';
C['4A1'] = {
bw: [2, 2, 2, 2],
h2: VAR,
patch: [
[/Programme de calcul Scratch avec variables/, { h1: 'Suis les instructions dans l\'ordre en notant la valeur des variables après chaque ligne.', h2: `${VAR} Ici, la multiplication est faite avant l'ajout car elle est écrite avant dans le script.` }],
[/Affectation d'une variable/, { h1: 'La variable a une valeur de départ, puis l\'instruction « ajouter » modifie cette valeur.', h2: VAR }],
[/Test conditionnel Si/, { h1: 'Compare la valeur de la variable au nombre de la condition : la condition est-elle vraie ou fausse ?', h2: SI }],
[/nombre relatif/, { h1: 'Exécute les deux instructions dans l\'ordre, en commençant par la multiplication. Regarde bien le signe du nombre choisi.', h2: `${VAR} Règle des signes : le produit de deux nombres de signes contraires est négatif.` }],
[/Retrouver le nombre de départ/, { h1: 'Remonte le script en partant du résultat : chaque instruction est remplacée par l\'opération inverse, dans l\'ordre inverse.', h2: 'L\'opération inverse de « multiplier par $k$ » est « diviser par $k$ » ; celle de « ajouter $a$ » est « soustraire $a$ ».' }],
[/variable et condition/, { h1: 'Teste la condition avec la valeur donnée, puis effectue uniquement le calcul de la branche correspondante.', h2: SI }],
[/mise au carré/, { h1: 'Exécute les instructions dans l\'ordre : la mise au carré porte sur la nouvelle valeur de x.', h2: `${VAR} Mettre au carré : $x \\times x$.` }],
[/Boucle répéter jusqu'à/, { h1: 'Note la valeur du compteur après chaque tour et arrête-toi dès que la condition devient vraie.', h2: 'Boucle « répéter jusqu\'à ce que condition » : la condition est testée avant chaque tour ; dès qu\'elle est vraie, la boucle s\'arrête.' }]
]
};
}
{
const MOY = 'Moyenne d\'une série : $\\bar{x} = \\frac{\\text{somme des valeurs}}{\\text{effectif total}}$.';
const POND = 'Moyenne pondérée : $\\bar{x} = \\frac{\\text{somme des (valeur} \\times \\text{coefficient ou effectif)}}{\\text{somme des coefficients ou des effectifs}}$.';
C['4D1'] = {
bw: [1.5, 1.5, 0, 0],
h2: MOY,
patch: [
[/Calcul de la moyenne d'une série/, { h1: 'Additionne toutes les valeurs de la série, puis divise par le nombre de valeurs.', h2: MOY }],
[/Moyenne de \d+ notes/, { h1: 'Compte les notes, fais leur somme, puis partage cette somme équitablement entre les notes.', h2: MOY }],
[/Note manquante/, { h1: 'Calcule le total des points nécessaire pour atteindre la moyenne visée sur toutes les notes, puis retire les points déjà obtenus.', h2: `${MOY} Donc somme des valeurs = moyenne $\\times$ effectif.` }],
[/pondérée par les effectifs/, { h1: 'Chaque note compte autant de fois que d\'élèves l\'ont obtenue : multiplie chaque note par son effectif, additionne, puis divise par l\'effectif total.', h2: POND }],
[/coefficients d'évaluation/, { h1: 'Multiplie chaque note par son coefficient, additionne, puis divise par la somme des coefficients.', h2: POND }]
]
};
}
{
const CONTR = 'Événement contraire : $P(\\text{non } A) = 1 - P(A)$. La somme des probabilités de toutes les issues d\'une expérience vaut 1.';
const EQUI = 'Situation d\'équiprobabilité : $P = \\frac{\\text{nombre d\'issues favorables}}{\\text{nombre total d\'issues}}$.';
const ARBRE = 'Sur un arbre, on multiplie les probabilités le long d\'un chemin, et on additionne les probabilités des chemins qui réalisent l\'événement.';
C['4D2'] = {
bw: [2.5, 2.5, 0.5, 0.5],
h2: CONTR,
patch: [
[/Calcul de l'événement contraire/, { h1: 'L\'événement et son contraire se partagent toutes les issues : leurs probabilités se complètent jusqu\'à 1.', h2: CONTR }],
[/contraire sous forme de fraction/, { h1: 'Écris 1 sous la forme d\'une fraction de même dénominateur, puis soustrais.', h2: `${CONTR} Et $1 = \\frac{n}{n}$.` }],
[/Somme des probabilités/, { h1: 'Pense à un exemple simple (une pièce : pile ou face). Que vaut la somme des deux probabilités ?', h2: 'Une probabilité est comprise entre 0 et 1. L\'événement certain (« obtenir l\'une des issues possibles ») a pour probabilité 1.' }],
[/Tirage sans succès/, { h1: 'Compte les billets perdants, ou utilise l\'événement contraire de « gagner ».', h2: `${CONTR} ${EQUI}` }],
[/ne pas tirer une couleur/, { h1: 'Compte toutes les boules qui ne sont pas de la couleur citée, ou calcule la probabilité de cette couleur puis passe au contraire.', h2: `${CONTR} ${EQUI}` }],
[/Ne pas obtenir un résultat donné/, { h1: 'Commence par la probabilité d\'obtenir ce résultat, puis utilise l\'événement contraire.', h2: `${CONTR} ${EQUI}` }],
[/Deux lancers de pièces/, { h1: 'Dessine l\'arbre des deux lancers : combien y a-t-il de chemins, et lesquels conviennent ?', h2: `${ARBRE} Chaque chemin a ici la même probabilité.` }],
[/deux épreuves successives/, { h1: 'Fais un arbre : première épreuve la pièce, deuxième épreuve le dé. Cherche la probabilité de chaque branche du chemin demandé.', h2: ARBRE }],
[/tirage successif avec remise/i, { h1: 'Avec remise, la composition de l\'urne est la même aux deux tirages : la probabilité sur chaque branche du chemin est identique.', h2: ARBRE }],
[/couleurs distinctes avec remise/, { h1: 'Deux chemins de l\'arbre donnent deux couleurs différentes (l\'ordre compte) : calcule chacun puis additionne.', h2: ARBRE }]
]
};
}
{
const TH = '**Théorème de Pythagore** : si un triangle est rectangle, alors le carré de la longueur de l\'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.';
const REC = '**Réciproque** : si le carré du plus grand côté est égal à la somme des carrés des deux autres côtés, alors le triangle est rectangle (l\'angle droit est opposé au plus grand côté).';
const CONTRAP = `${REC} **Pour aller plus loin** (contraposée) : s'il n'y a pas égalité, le triangle n'est pas rectangle.`;
const HYP = 'Dans un triangle rectangle, l\'hypoténuse est le côté opposé à l\'angle droit ; c\'est le plus long des trois côtés.';
C['4G1'] = {
bw: [2, 1, 2, 2],
h2: TH,
patch: [
[/Égalité de Pythagore/, { h1: 'Commence par repérer l\'angle droit sur la figure : le côté qui lui fait face joue un rôle particulier dans l\'égalité.', h2: `${HYP} ${TH}` }],
[/Identifier l'hypoténuse/, { h1: 'Place ton doigt sur le sommet de l\'angle droit : l\'hypoténuse est le seul côté qui ne passe pas par ce sommet.', h2: HYP }],
[/Sommet de l'angle droit/, { h1: 'Dans l\'égalité, un côté est seul dans un membre : c\'est l\'hypoténuse. Cherche ensuite le sommet commun aux deux autres côtés.', h2: `${TH} L'angle droit est le sommet opposé à l'hypoténuse.` }],
[/Calcul de l'hypoténuse/, { h1: 'Écris l\'égalité de Pythagore en commençant par l\'hypoténuse, remplace les longueurs connues, puis termine par une racine carrée.', h2: TH }],
[/Calcul d'un côté de l'angle droit/, { h1: 'L\'inconnue est un côté de l\'angle droit : après avoir écrit l\'égalité de Pythagore, isole son carré par une soustraction.', h2: `${TH} Si $a^2 = c^2 - b^2$ avec $a > 0$, alors $a = \\sqrt{c^2 - b^2}$.` }],
[/Réciproque du théorème/, { h1: 'Repère le plus long côté, calcule séparément son carré et la somme des carrés des deux autres côtés, puis compare.', h2: REC }],
[/contraposée du théorème/i, { h1: 'Calcule d\'une part le carré du plus long côté, d\'autre part la somme des carrés des deux autres côtés : les deux résultats sont-ils égaux ?', h2: CONTRAP }],
[/Hauteur atteinte par une échelle/, { h1: 'Le mur et le sol sont perpendiculaires : l\'échelle est l\'hypoténuse du triangle rectangle et la hauteur cherchée est un côté de l\'angle droit.', h2: `${TH} Pour un côté de l'angle droit, on soustrait : $h^2 = L^2 - d^2$.` }],
[/Longueur de l'échelle/, { h1: 'Le mur et le sol sont perpendiculaires : l\'échelle est l\'hypoténuse du triangle rectangle formé avec le mur et le sol.', h2: `${TH} Ici $L^2 = d^2 + h^2$.` }]
]
};
}
{
const CERC = '**Propriété** : si un triangle est rectangle, alors le centre de son cercle circonscrit est le milieu de l\'hypoténuse ; l\'hypoténuse est un diamètre et le rayon en est la moitié.';
const MED = '**Propriété** : dans un triangle rectangle, la médiane issue du sommet de l\'angle droit mesure la moitié de l\'hypoténuse. **Réciproque** : si, dans un triangle, la médiane issue d\'un sommet mesure la moitié du côté opposé, alors le triangle est rectangle en ce sommet.';
const MIL = '**Théorème de la droite des milieux** : dans un triangle, le segment qui joint les milieux de deux côtés est parallèle au troisième côté et mesure la moitié de sa longueur.';
const INSC = '**Propriété** : si un triangle est inscrit dans un cercle et a pour côté un diamètre de ce cercle, alors il est rectangle et le diamètre est son hypoténuse.';
C['4G2'] = {
bw: [3, 3, 2, 2],
h2: CERC,
patch: [
[/Rayon du cercle circonscrit/, { h1: 'Quel segment du triangle rectangle est un diamètre du cercle circonscrit ? Le rayon s\'en déduit.', h2: CERC }],
[/hypoténuse via le cercle/, { h1: 'L\'hypoténuse est un diamètre du cercle circonscrit : compare un diamètre et un rayon.', h2: CERC }],
[/Position du centre/, { h1: 'Le centre d\'un cercle est le milieu de chacun de ses diamètres. Quel côté du triangle rectangle est un diamètre ?', h2: 'Propriété : l\'hypoténuse d\'un triangle rectangle est un diamètre de son cercle circonscrit.' }],
[/Médiane issue de l'angle droit/, { h1: 'La médiane cherchée relie le sommet de l\'angle droit au milieu de l\'hypoténuse : ce milieu est aussi le centre du cercle circonscrit.', h2: MED }],
[/Réciproque de la médiane/, { h1: 'Compare la longueur de la médiane avec celle du côté opposé au sommet d\'où elle part.', h2: MED }],
[/Distance du centre/, { h1: 'Le point $O$ est le centre du cercle circonscrit : il est à la même distance des trois sommets.', h2: CERC }],
[/Théorème de la droite des milieux/, { h1: '$[IJ]$ relie les milieux de deux côtés : il est associé au troisième côté du triangle.', h2: MIL }],
[/troisième côté via les milieux/, { h1: 'On connaît le segment qui joint deux milieux ; le troisième côté est dans le rapport inverse.', h2: MIL }],
[/Périmètre et droite des milieux/, { h1: 'Applique le théorème de la droite des milieux à chacun des trois côtés du petit triangle, puis additionne.', h2: MIL }],
[/demi-cercle/, { h1: 'Repère le côté qui est un diamètre du cercle : l\'angle droit est au sommet qui n\'appartient pas à ce côté.', h2: INSC }],
[/Angles d'un triangle inscrit/, { h1: 'Commence par démontrer que le triangle est rectangle, puis utilise la somme des angles d\'un triangle.', h2: `${INSC} Dans un triangle rectangle, les deux angles aigus sont complémentaires (leur somme vaut $90^\\circ$).` }]
]
};
}
{
const CONS = '**Propriété** : une translation conserve les longueurs, les angles, les aires, le parallélisme et les milieux : l\'image d\'une figure est une figure superposable.';
const DEF = 'Une translation fait glisser tous les points dans la même direction, dans le même sens et de la même longueur. Dans un repère, elle ajoute à chaque point le même décalage en abscisse et le même décalage en ordonnée.';
C['4G3'] = {
bw: [1, 2, 1, 0.6],
h2: CONS,
patch: [
[/Conservation de la distance/, { h1: 'Une lettre et la même lettre avec un prime désignent un point et son image : repère le côté de départ qui correspond au côté demandé.', h2: CONS }],
[/Conservation des angles/, { h1: 'Une lettre et la même lettre avec un prime désignent un point et son image : repère l\'angle de départ qui correspond à l\'angle demandé.', h2: CONS }],
[/Conservation de l'aire/, { h1: 'L\'image d\'une figure par translation est superposable à la figure de départ : calcule l\'aire du rectangle de départ.', h2: CONS }],
[/Image d'un point par une translation \(repère\)/, { h1: 'Calcule le décalage en abscisse et en ordonnée pour passer du premier point au deuxième, puis applique ce même décalage au troisième point.', h2: DEF }],
[/Nature du quadrilatère/, { h1: 'Les segments joignant chaque point à son image sont parallèles, de même longueur et de même sens.', h2: '**Propriété** : si une translation transforme un premier point en un deuxième, et un troisième point en un quatrième, alors ces quatre points (pris dans l\'ordre point, image, image, point) forment un parallélogramme.' }],
[/Image d'une droite/, { h1: 'Une translation fait glisser tous les points dans la même direction : la direction de la droite change-t-elle ?', h2: CONS }],
[/Glissement d'une translation/, { h1: 'Une translation fait glisser une figure sans la tourner ni la déformer : compare le déplacement de chaque point.', h2: 'Tous les points d\'une figure subissent exactement le même déplacement que celui qui mène un point à son image.' }],
[/Image d'un cercle et parallélogramme/, { h1: 'Les points $O$ et $M$ ont glissé de la même façon : quelle est la nature du quadrilatère $OO\'M\'M$ ?', h2: 'C\'est un parallélogramme : un de ses côtés a la longueur du glissement et un autre est un rayon du cercle.' }],
[/Image du milieu/, { h1: 'Les points $A$ et $I$ ont glissé de la même façon : quelle est la nature du quadrilatère $AII\'A\'$ ?', h2: 'C\'est un parallélogramme : un de ses côtés est la moitié du segment $[AB]$ et un autre a la longueur du glissement.' }],
[/Périmètre d'un parallélogramme formé/, { h1: 'Deux sommets du triangle ont glissé de la même façon : quelle est la nature du quadrilatère dont on cherche le périmètre ?', h2: 'C\'est un parallélogramme : un de ses côtés est un côté du triangle et un autre a la longueur du glissement.' }],
[/Coordonnées et translation/, { h1: 'Ajoute le décalage horizontal à l\'abscisse et le décalage vertical à l\'ordonnée.', h2: DEF }],
[/coordonnées négatives/, { h1: 'Un décalage vers la gauche diminue l\'abscisse ; un décalage vers le haut augmente l\'ordonnée.', h2: DEF }],
[/Translation de points relatifs/, { h1: 'Ajoute à chaque coordonnée le décalage correspondant, en respectant les règles d\'addition des nombres relatifs.', h2: DEF }],
[/Retrouver les coordonnées de départ/, { h1: 'Pour revenir au point de départ, on fait le déplacement inverse : on retranche chaque décalage.', h2: `${DEF} La translation inverse annule ce décalage.` }]
]
};
}
{
const PRISME = 'Volume d\'un prisme droit : $\\mathcal{V} = \\mathcal{B} \\times h$ (aire de la base $\\times$ hauteur).';
const CYL = 'Volume d\'un cylindre de rayon $R$ et de hauteur $h$ : $\\mathcal{V} = \\mathcal{B} \\times h$, avec $\\mathcal{B} = \\pi R^2$.';
const PYRA = 'Volume d\'une pyramide : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$ (aire de la base $\\times$ hauteur, le tout divisé par trois).';
const CONE = 'Volume d\'un cône de rayon $R$ et de hauteur $h$ : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$, avec $\\mathcal{B} = \\pi R^2$.';
const PYR = 'Volume d\'une pyramide ou d\'un cône : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$. Pour un cône de rayon $R$ : $\\mathcal{B} = \\pi R^2$.';
C['4G4'] = {
bw: [1, 1, 2, 0.5],
h2: PYR,
patch: [
[/Volume d'un pavé droit/, { h1: 'Le pavé droit est un prisme dont la base est un rectangle : multiplie les trois dimensions.', h2: PRISME }],
[/Volume d'un cube/, { h1: 'Les trois dimensions d\'un cube sont égales à son arête.', h2: `${PRISME} Pour un cube d'arête $c$ : $\\mathcal{V} = c^3$.` }],
[/prisme droit à base triangulaire/, { h1: 'Calcule d\'abord l\'aire du triangle de base (triangle rectangle), puis multiplie par la hauteur du prisme.', h2: `${PRISME} Aire d'un triangle rectangle : produit des côtés de l'angle droit divisé par 2.` }],
[/Volume d'un cylindre/, { h1: 'Calcule l\'aire du disque de base en gardant $\\pi$, puis multiplie par la hauteur.', h2: CYL }],
[/Hauteur d'un cylindre/, { h1: 'Écris le volume sous la forme « aire de la base $\\times$ hauteur » : la hauteur s\'obtient par une division.', h2: CYL }],
[/Aire de la base d'un cylindre/, { h1: 'La base d\'un cylindre est un disque : élève le rayon au carré.', h2: 'Aire d\'un disque de rayon $R$ : $\\mathcal{A} = \\pi R^2$.' }],
[/Volume d'un cône de révolution/, { h1: 'Calcule d\'abord l\'aire du disque de base (en gardant $\\pi$), puis multiplie par la hauteur et divise par 3.', h2: CONE }],
[/pyramide à base carrée/, { h1: 'L\'aire de la base est celle d\'un carré ; n\'oublie pas le facteur $\\frac{1}{3}$ propre aux pyramides.', h2: PYRA }],
[/Contenance d'un prisme/, { h1: 'Pour obtenir directement des litres, convertis toutes les longueurs en décimètres avant de calculer.', h2: `${PRISME} Conversion : $1\\text{ L} = 1\\text{ dm}^3$.` }]
]
};
}
{
const SIG = "**Règle des signes** : le produit (ou le quotient) de deux nombres de même signe est positif ; de deux nombres de signes contraires, il est négatif.";
const PRIO = "**Priorités opératoires** : parenthèses, puis puissances, puis multiplications et divisions (de gauche à droite), puis additions et soustractions.";
C['4N1'] = {
bw: [3, 3, 3, 1],
h2: SIG,
patch: [
[/Produit de deux nombres|Quotient de deux nombres relatifs/, { h2: SIG, pre: '**Méthode.** On détermine le signe avec la règle des signes, puis on calcule le produit (ou le quotient) des distances à zéro.' }],
[/Carré d'un nombre négatif entre parenthèses/, { h1: 'Le carré d\'un nombre est le produit de ce nombre par lui-même : écris ce produit en gardant les parenthèses.', h2: '$(-a)^2 = (-a) \\times (-a)$ : produit de deux nombres négatifs, donc positif.' }],
[/Opposé d'un carré/, { h1: 'Sans parenthèses, l\'exposant ne porte que sur le nombre, pas sur le signe « $-$ ».', h2: 'Les puissances sont prioritaires : $-a^2 = -(a \\times a)$, alors que $(-a)^2 = (-a) \\times (-a)$.' }],
[/Facteur manquant/, { h1: 'Pour trouver un facteur manquant, on divise le produit par le facteur connu.', h2: `Si $a \\times x = b$ (avec $a \\neq 0$), alors $x = \\frac{b}{a}$. ${SIG}`, pre: '**Méthode.** On cherche le nombre qui, multiplié par le facteur connu, donne le produit : c\'est un quotient.' }],
[/Produit de trois nombres/, { h1: 'Avec trois facteurs : compte combien sont négatifs pour fixer le signe, puis multiplie les trois distances à zéro.', h2: 'Un produit de nombres relatifs non nuls est positif si le nombre de facteurs négatifs est pair, négatif s\'il est impair.' }],
[/Produit de quatre nombres/, { h1: 'Regroupe les facteurs deux par deux : chaque paire de facteurs négatifs donne un produit positif. Il ne reste qu\'à regarder s\'il reste un signe « $-$ » isolé.', h2: 'Un produit de nombres relatifs non nuls est positif si le nombre de facteurs négatifs est pair, négatif s\'il est impair.' }],
[/facteur nul/, { h2: 'Propriété : si l\'un des facteurs d\'un produit est nul, alors le produit est nul.' }],
[/Signe d'un produit/, { h1: 'Les facteurs sans signe « $-$ » n\'influencent pas le signe du produit : concentre-toi uniquement sur les facteurs précédés d\'un signe « $-$ ».', h2: 'Regroupe ces facteurs deux par deux et applique la règle des signes à chaque paire ; regarde ensuite s\'il reste un facteur seul à la fin.' }],
[/différence de deux produits/, { h1: 'Calcule séparément chacun des deux produits (attention aux signes), puis soustrais le second du premier.', h2: `Soustraire un nombre relatif, c'est ajouter son opposé : $a - (-b) = a + b$. ${PRIO}` }],
[/addition et produit/, { h1: 'Le produit est prioritaire sur l\'addition : calcule-le d\'abord, puis ajoute le premier nombre.', h2: `${PRIO} ${SIG}` }],
[/avec parenthèses/, { h1: 'Commence par la différence entre parenthèses, puis multiplie le résultat obtenu.', h2: `Soustraire un nombre, c'est ajouter son opposé. ${SIG}` }],
[/Somme de deux produits/, { h1: 'Calcule séparément les deux produits en appliquant la règle des signes, puis additionne les deux résultats.', h2: `Pour additionner deux nombres de signes contraires, on soustrait les distances à zéro et on garde le signe de celui qui a la plus grande distance à zéro. ${PRIO}` }],
[/Chaîne complexe/, { h1: 'Sépare l\'expression en deux blocs : la fraction d\'un côté, le produit de puissances de l\'autre. Pour chaque bloc, commence par le signe.', h2: `Puissances : $(-1)^n$ vaut $1$ si $n$ est pair et $-1$ si $n$ est impair. ${SIG}` }]
]
};
}
{
const PROD = 'Produit de fractions : $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$ ; on simplifie les facteurs communs au numérateur et au dénominateur.';
const DIV = 'Diviser par un nombre non nul, c\'est multiplier par son inverse : $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.';
const SUM = 'Somme de fractions : on les réduit au même dénominateur, puis on additionne les numérateurs en gardant ce dénominateur.';
C['4N2'] = {
bw: [2.5, 2.5, 2.5, 1],
h2: PROD,
patch: [
[/^Produit de deux fractions/, { h1: 'Avant de multiplier, cherche si un numérateur et un dénominateur ont un diviseur commun : simplifier d\'abord évite les grands nombres.', h2: PROD }],
[/Produit d'un entier et d'une fraction/, { h1: 'Un entier peut s\'écrire comme une fraction de dénominateur 1 : seul le numérateur est multiplié par l\'entier.', h2: `${PROD} Ici $n = \\frac{n}{1}$.` }],
[/trois fractions en cascade/, { h1: 'Écris le produit sur une seule barre de fraction sans effectuer les multiplications, puis barre les facteurs présents à la fois en haut et en bas.', h2: PROD }],
[/simplification croisée/, { h1: 'Repère le nombre qui apparaît à la fois dans un numérateur et dans un dénominateur : il se simplifie avant tout calcul.', h2: `${PROD} Un même facteur au numérateur et au dénominateur se simplifie : $\\frac{a \\times k}{k \\times b} = \\frac{a}{b}$.` }],
[/Division de fractions/, { h1: 'Transforme la division en multiplication : garde la première fraction et renverse la seconde.', h2: DIV }],
[/Division d'une fraction par un entier/, { h1: 'Écris l\'entier comme une fraction, puis multiplie par son inverse.', h2: `${DIV} L'inverse de l'entier $n$ est $\\frac{1}{n}$.` }],
[/Division d'un entier par une fraction/, { h1: 'Remplace « diviser par la fraction » par « multiplier par la fraction renversée ».', h2: DIV }],
[/Inverse d'une fraction/, { h1: 'Deux nombres sont inverses l\'un de l\'autre lorsque leur produit est égal à 1.', h2: 'L\'inverse de $\\frac{a}{b}$ (avec $a \\neq 0$ et $b \\neq 0$) est $\\frac{b}{a}$ : on échange numérateur et dénominateur.' }],
[/soustraction et produit/, { h1: 'Le produit est prioritaire : commence par lui, puis soustrais en mettant au même dénominateur.', h2: `${PROD} ${SUM}` }],
[/division puis addition/, { h1: 'La division est prioritaire sur l\'addition : remplace-la par une multiplication par l\'inverse, puis additionne.', h2: `${DIV} ${SUM}` }],
[/addition et produit/, { h1: 'Ne commence pas par l\'addition : la multiplication est prioritaire.', h2: `${PROD} ${SUM}` }],
[/parenthèses prioritaires/, { h1: 'Calcule d\'abord la somme entre parenthèses (même dénominateur), puis multiplie le résultat par la dernière fraction.', h2: `${SUM} ${PROD}` }],
[/Fraction à étages/, { h1: 'Calcule séparément le numérateur et le dénominateur de la grande fraction, chacun sous la forme d\'une seule fraction, puis divise.', h2: `Une fraction de fractions est un quotient : $\\dfrac{\\frac{a}{b}}{\\frac{c}{d}} = \\frac{a}{b} \\times \\frac{d}{c}$. ${SUM}` }]
]
};
}
{
const P10 = 'Pour $n$ entier positif : $10^n = 1\\underbrace{0\\dots0}_{n \\text{ zéros}}$ et $10^{-n} = \\frac{1}{10^n}$, dont l\'écriture décimale a son chiffre 1 au $n$-ième rang après la virgule.';
const R10 = 'Règles de calcul : $10^n \\times 10^m = 10^{n+m}$, $\\frac{10^n}{10^m} = 10^{n-m}$ et $(10^n)^m = 10^{n \\times m}$.';
const SCI = 'Écriture scientifique : $a \\times 10^k$ avec $1 \\le a < 10$ et $k$ entier relatif.';
C['4N3'] = {
bw: [4, 2.5, 2, 1],
h2: R10,
patch: [
[/Écriture décimale d'une puissance/, { h1: 'Regarde le signe de l\'exposant : positif, on écrit des zéros après le 1 ; négatif, le 1 se place après la virgule.', h2: P10 , pre: '**Méthode.** Pour $n > 0$, $10^n$ s\'écrit avec un 1 suivi de $n$ zéros et $10^{-n} = \\frac{1}{10^n}$ a son chiffre 1 au $n$-ième rang après la virgule.' }],
[/Puissance d'un nombre entier/, { h1: 'L\'exposant indique combien de fois le nombre est écrit comme facteur : écris le produit puis calcule-le étape par étape.', h2: 'Pour $n$ entier positif, $a^n = a \\times a \\times \\dots \\times a$ ($n$ facteurs égaux à $a$).' , pre: '**Méthode.** On écrit la puissance comme un produit de facteurs égaux, puis on calcule de proche en proche.' }],
[/Nombre de zéros/, { h1: 'Écris quelques puissances de 10 simples ($10^1$, $10^2$…) et observe le lien entre l\'exposant et le nombre de zéros.', h2: P10 , pre: '**Méthode.** Pour $n$ entier positif, $10^n$ s\'écrit avec un 1 suivi de $n$ zéros.' }],
[/Exposant 0 ou 1/, { h1: 'Pense à la suite des puissances : chaque fois que l\'exposant diminue de 1, on divise par le nombre. Que se passe-t-il quand on descend jusqu\'aux petits exposants ?', h2: 'Une puissance d\'exposant $n$ est un produit de $n$ facteurs égaux. Avec un seul facteur, le nombre reste inchangé ; pour l\'exposant zéro, on prolonge la suite des puissances en divisant encore une fois par le nombre (la convention vaut pour tout nombre non nul).' }],
[/Puissance d'un nombre négatif/, { h1: 'Écris la puissance comme un produit de facteurs négatifs et compte-les pour trouver le signe.', h2: 'Un produit de facteurs négatifs est positif si leur nombre est pair, négatif s\'il est impair. Attention : $(-a)^n$ n\'est pas $-a^n$.' , pre: '**Méthode.** On écrit le produit des facteurs négatifs ; le signe dépend de la parité de l\'exposant.' }],
[/Regrouper des facteurs 2 et 5/, { h1: 'Écris chaque puissance sous forme développée, puis forme des paires $2 \\times 5$ : chaque paire vaut 10.', h2: 'Un produit de facteurs tous égaux à 10 s\'écrit comme une puissance de 10 : l\'exposant est le nombre de facteurs.' }],
[/Puissance d'une puissance de/, { h1: 'Écris la puissance extérieure comme un produit de puissances de 10 identiques.', h2: R10 }],
[/Calcul combiné de puissances/, { h1: 'Traite d\'abord le numérateur (produit de puissances de 10), puis la division.', h2: R10 }],
[/Produit de puissances de/, { h1: 'Même base 10 : seuls les exposants se combinent. Attention aux exposants négatifs.', h2: R10 }],
[/Quotient de puissances de/, { h1: 'Même base 10 : on soustrait l\'exposant du dénominateur à celui du numérateur, avec des parenthèses si l\'exposant est négatif.', h2: R10 }],
[/Écriture décimale à partir/, { h1: 'Multiplier par une puissance de 10 d\'exposant positif revient à décaler la virgule vers la droite (en ajoutant des zéros).', h2: P10 , pre: '**Méthode.** Multiplier par $10^n$ ($n > 0$) décale la virgule de $n$ rangs vers la droite.' }],
[/petit nombre décimal/, { h1: 'Repère le premier chiffre non nul : c\'est lui qui doit se retrouver seul avant la virgule. Compte de combien de rangs la virgule se déplace.', h2: `${SCI} Un nombre compris entre 0 et 1 a un exposant $k$ négatif.` , pre: '**Méthode.** On place la virgule après le premier chiffre non nul et on compte de combien de rangs elle s\'est déplacée vers la droite : l\'exposant est l\'opposé de ce nombre.' }],
[/grand nombre/, { h1: 'Place la virgule juste après le premier chiffre et compte de combien de rangs elle s\'est déplacée vers la gauche.', h2: `${SCI} Un nombre supérieur à 10 a un exposant $k$ positif.` , pre: '**Méthode.** On place la virgule après le premier chiffre et on compte de combien de rangs elle s\'est déplacée vers la gauche : c\'est l\'exposant.' }],
[/Grand quotient de puissances/, { h1: 'Regroupe les nombres décimaux d\'un côté et les puissances de 10 de l\'autre, puis normalise l\'écriture obtenue.', h2: `${R10} ${SCI}` }]
]
};
}
{
const DEF = 'Définition : pour $a \\ge 0$, $\\sqrt{a}$ est le nombre positif dont le carré vaut $a$. Ainsi $(\\sqrt{a})^2 = a$ et, pour $b \\ge 0$, $\\sqrt{b^2} = b$.';
const CAR = 'Le carré d\'un nombre $a$ est $a^2 = a \\times a$ ; il est toujours positif ou nul.';
C['4N4'] = {
bw: [3, 3, 2, 1],
h2: DEF,
patch: [
[/Carré d'un nombre entier/, { h1: 'Élever au carré, c\'est multiplier le nombre par lui-même.', h2: CAR , pre: '**Méthode.** Le carré d\'un nombre est le produit de ce nombre par lui-même.' }],
[/Carré d'une dizaine/, { h1: 'Écris le nombre comme un produit par 10, puis élève chaque facteur au carré.', h2: `${CAR} De plus $(a \\times b)^2 = a^2 \\times b^2$ et $10^2 = 100$.` , pre: '**Méthode.** $(a \\times 10)^2 = a^2 \\times 10^2 = a^2 \\times 100$.' }],
[/Carré d'un nombre négatif/, { h1: 'Écris le carré sous forme de produit de deux facteurs égaux, en gardant les parenthèses, puis applique la règle des signes.', h2: `${CAR} Le produit de deux nombres négatifs est positif.` , pre: '**Méthode.** $(-a)^2 = (-a) \\times (-a)$ : produit de deux nombres négatifs, donc positif.' }],
[/Carré d'un nombre décimal/, { h1: 'Multiplie comme des entiers, puis place la virgule : le résultat a deux fois plus de chiffres après la virgule que le nombre de départ.', h2: CAR , pre: '**Méthode.** On multiplie comme des entiers puis on place la virgule (deux fois plus de décimales).' }],
[/carré d'une racine carrée/, { h1: 'Relis la définition de la racine carrée : quel est le carré du nombre $\\sqrt{a}$ ?', h2: DEF , pre: '**Méthode.** Par définition, $\\sqrt{a}$ est le nombre positif dont le carré vaut $a$ : donc $(\\sqrt{a})^2 = a$.' }],
[/Racine carrée exacte/, { h1: 'Cherche parmi les carrés que tu connais celui qui est égal au nombre sous le radical.', h2: DEF , pre: '**Méthode.** On cherche le nombre positif dont le carré est égal au nombre sous le radical.' }],
[/centaine entière/, { h1: 'Le nombre sous la racine se termine par deux zéros : sa racine est un nombre terminé par un zéro. Utilise la table des carrés.', h2: `${DEF} Le carré d'un nombre terminé par un zéro se termine par deux zéros.` , pre: '**Méthode.** On cherche le nombre positif dont le carré est égal au nombre sous le radical (un multiple de 10).' }],
[/somme de carrés/, { h1: 'Calcule d\'abord l\'expression sous le radical (carrés puis somme), puis cherche sa racine carrée.', h2: `${DEF} Attention : $\\sqrt{a^2 + b^2} \\neq a + b$.` }],
[/Encadrement d'une racine/, { h1: 'Encadre le nombre sous le radical par deux carrés parfaits consécutifs.', h2: 'Pour des nombres positifs, $a^2 < N < b^2$ entraîne $a < \\sqrt{N} < b$.' }],
[/Somme et différence de racines/, { h1: 'Chaque radical contient un carré parfait : remplace chaque racine par sa valeur entière, puis calcule de gauche à droite.', h2: `${DEF} Attention : $\\sqrt{a} + \\sqrt{b} \\neq \\sqrt{a + b}$.` }],
[/différence de carrés/, { h1: 'Calcule les deux carrés, fais la différence sous le radical, puis cherche la racine carrée du résultat.', h2: `${DEF} Attention : $\\sqrt{a^2 - b^2} \\neq a - b$.` }],
[/Opérations combinées sous le radical/, { h2: `${DEF} Priorités : on calcule sous le radical avant d'extraire la racine, puis les produits avant les sommes.` }]
]
};
}
{
const DIST = 'Distributivité : $k(a + b) = k \\times a + k \\times b$ et $k(a - b) = k \\times a - k \\times b$ (attention au signe de $k$).';
const EQ = 'On ne change pas les solutions d\'une équation en ajoutant ou en soustrayant un même nombre aux deux membres, ni en les multipliant ou divisant par un même nombre non nul.';
const DD = 'Double distributivité : $(a + b)(c + d) = ac + ad + bc + bd$.';
C['4N5'] = {
bw: [3, 3, 4, 3],
skip: /degré 3|degré 4/,
h2: EQ,
patch: [
[/simple distributivité/, { h1: 'Multiplie le facteur placé devant la parenthèse par chacun des termes de la parenthèse, en gardant le signe qui précède chaque terme.', h2: DIST }],
[/Développer un produit par un nombre/, { h1: 'Écris les deux produits : le nombre placé devant la parenthèse fois le terme en $x$, puis ce nombre fois le second terme, avec son signe.', h2: DIST }],
[/facteur négatif/, { h1: 'Le facteur devant la parenthèse est négatif : multiplie-le par chacun des deux termes de la parenthèse, en appliquant la règle des signes.', h2: `${DIST} Le produit de deux nombres de signes contraires est négatif.` }],
[/Développer puis réduire avec constante/, { h1: 'Développe la parenthèse, puis regroupe les nombres sans $x$ entre eux.', h2: `${DIST} Réduire : on additionne les nombres entre eux et les termes en $x$ entre eux.` }],
[/Factorisation par un facteur commun/, { h1: 'Factoriser, c\'est faire le chemin inverse du développement : quel nombre faut-il multiplier par le facteur commun pour retrouver le second terme ?', h2: 'Factorisation : $k \\times a + k \\times b = k(a + b)$.' }],
[/ax \+ b = c/, { h1: 'Commence par éliminer le nombre ajouté au terme en $x$ (opération inverse dans les deux membres), puis divise par le coefficient de $x$.', h2: EQ }],
[/ax - b = c/, { h1: 'Commence par éliminer le nombre soustrait (ajoute-le aux deux membres), puis divise par le coefficient de $x$.', h2: EQ }],
[/b - ax = c/, { h1: 'Isole le terme en $x$ en soustrayant le nombre de gauche aux deux membres ; le coefficient de $x$ est alors négatif.', h2: `${EQ} Diviser par un nombre négatif change le signe du résultat.` }],
[/quotient \$\\frac\{x\}\{a\} \+ b = c\$|Équation avec quotient(?!s)/, { h1: 'Isole d\'abord le quotient $\\frac{x}{a}$, puis multiplie les deux membres par son dénominateur.', h2: EQ }],
[/Tester si un nombre est solution/, { h1: 'Remplace $x$ par la valeur proposée dans le membre de gauche, calcule, puis compare avec le membre de droite.', h2: 'Un nombre est solution d\'une équation si, en remplaçant l\'inconnue par ce nombre, les deux membres sont égaux.' }],
[/inconnue des deux côtés \(terme/, { h1: 'Rassemble les termes en $x$ dans un même membre et les nombres dans l\'autre ; le coefficient obtenu peut être négatif.', h2: EQ }],
[/l'inconnue des deux côtés/, { h1: 'Soustrais le plus petit terme en $x$ aux deux membres pour que $x$ n\'apparaisse plus que d\'un côté.', h2: EQ }],
[/parenthèses \$k\(x \+ a\) = b\$|Équation avec parenthèses/, { h1: 'Deux méthodes : développer le membre de gauche, ou diviser d\'abord les deux membres par le facteur placé devant la parenthèse.', h2: `${DIST} ${EQ}` }],
[/précédées d'un « - »/, { h1: 'Une parenthèse précédée d\'un signe « $-$ » : on la supprime en changeant le signe de chacun des termes qu\'elle contient.', h2: 'Règle de suppression des parenthèses : $a - (b + c) = a - b - c$ et $a - (b - c) = a - b + c$.' }],
[/parenthèse et inconnue des deux côtés/, { h1: 'Développe d\'abord le membre de gauche, puis regroupe les termes en $x$ d\'un côté et les nombres de l\'autre.', h2: `${DIST} ${EQ}` }],
[/forme fractionnaire/, { h1: 'Multiplie les deux membres par le dénominateur pour supprimer la fraction, puis résous l\'équation obtenue.', h2: EQ }],
[/somme de deux parenthèses/, { h1: 'Développe les deux produits, réduis le membre de gauche, puis résous.', h2: `${DIST} ${EQ}` }],
[/carré d'une parenthèse/, { h1: 'Écris le carré comme le produit de deux parenthèses identiques, puis multiplie chaque terme de la première par chaque terme de la seconde.', h2: `${DD} De plus $ax \\times ax = a^2x^2$.` }],
[/produit de deux parenthèses/, { h1: 'Multiplie chaque terme de la première parenthèse par chaque terme de la seconde : tu obtiens quatre produits. Réduis ensuite les deux termes en $x$.', h2: `${DD} De plus $ax \\times cx = (a \\times c)x^2$.` }],
[/distributivité des deux côtés/, { h1: 'Développe chacun des deux membres, puis regroupe les termes en $x$ d\'un côté et les nombres de l\'autre.', h2: `${DIST} ${EQ}` }],
[/termes en \$x\^2\$ se simplifient/, { h1: 'Développe le membre de gauche par double distributivité : que remarques-tu pour les termes en $x^2$ des deux côtés ?', h2: `${DD} Si un même terme apparaît dans les deux membres, on peut le soustraire des deux côtés.` }],
[/produits en croix/, { h1: 'Supprime les dénominateurs grâce à l\'égalité des produits en croix, puis développe et résous.', h2: `Pour $b \\neq 0$ et $d \\neq 0$ : $\\frac{a}{b} = \\frac{c}{d}$ équivaut à $a \\times d = b \\times c$. ${EQ}` }],
[/Équation complexe : suppression/, { h1: 'Développe le premier produit, puis supprime la parenthèse précédée d\'un « $-$ » en changeant les signes de ses termes.', h2: `${DIST} Et $a - (b + c) = a - b - c$.` }]
]
};
}
{
const PROP = 'Dans une situation de proportionnalité, on passe d\'une grandeur à l\'autre en multipliant toujours par le même nombre (coefficient de proportionnalité) ; on peut aussi utiliser le passage à l\'unité.';
const PCT = 'Prendre $t\\,\\%$ d\'une quantité $Q$, c\'est calculer $\\frac{t}{100} \\times Q$.';
const VIT = 'Vitesse moyenne : $v = \\frac{d}{t}$, donc $d = v \\times t$ et $t = \\frac{d}{v}$ ; la durée doit être exprimée dans l\'unité de la vitesse (en heures pour des km/h).';
C['4P1'] = {
bw: [3, 2, 2.5, 1],
h2: PROP,
patch: [
[/Quatrième proportionnelle/, { h1: 'Cherche par quel nombre on multiplie la première valeur pour obtenir celle qui lui correspond, puis applique ce même nombre.', h2: PROP }],
[/recette de cuisine/, { h1: 'Passe par la quantité nécessaire pour une seule personne, puis multiplie.', h2: PROP }],
[/Prix proportionnel/, { h1: 'Calcule le prix d\'un kilogramme (prix unitaire), puis multiplie par la masse voulue.', h2: PROP }],
[/montant d'une réduction/, { h1: 'La réduction est un pourcentage du prix de départ : traduis « $p$ % de » par une multiplication.', h2: PCT }],
[/Prix final après réduction/, { h1: 'Calcule le montant de la réduction, puis retire-le du prix de départ.', h2: PCT }],
[/Montant d'une augmentation/, { h1: 'L\'augmentation est un pourcentage du loyer de départ : traduis « $p$ % de » par une multiplication.', h2: PCT }],
[/Calculer un pourcentage/, { h1: 'Écris la proportion sous forme de fraction (partie sur total), puis exprime-la sur 100.', h2: 'Pourcentage $= \\frac{\\text{partie}}{\\text{total}} \\times 100$.' }],
[/Vitesse moyenne sur un trajet de \d+h/, { h1: 'Convertis la durée en heures décimales (une demi-heure, c\'est 0,5 h), puis divise la distance par la durée.', h2: VIT }],
[/Vitesse moyenne sur un trajet de \d+ min/, { h1: 'La vitesse est demandée en km/h : convertis d\'abord les minutes en fraction d\'heure (division par 60).', h2: VIT }],
[/Distance parcourue/, { h1: 'Convertis la durée en heures décimales, puis multiplie par la vitesse.', h2: VIT }],
[/Durée d'un trajet/, { h1: 'Calcule la durée en heures (distance divisée par vitesse), puis convertis-la en minutes.', h2: `${VIT} Et $1\\text{ h} = 60\\text{ min}$.` }],
[/Vitesse moyenne sur deux étapes/, { h1: 'La vitesse moyenne n\'est pas la moyenne des deux vitesses : calcule la durée de chaque tronçon, puis divise la distance totale par la durée totale.', h2: VIT }]
]
};
}
{
const IMG = 'Pour calculer la valeur obtenue à partir d\'une formule, on remplace $x$ par la valeur de départ (entre parenthèses si elle est négative) et on respecte les priorités opératoires.';
const ANT = 'Pour retrouver une valeur de départ, on remplace $y$ par la valeur obtenue dans la formule et on résout l\'équation ; dans un tableau de valeurs, on repère la colonne correspondante.';
const PROG = 'Un programme de calcul s\'effectue étape par étape, dans l\'ordre ; chaque étape porte sur le résultat de l\'étape précédente.';
C['4P2'] = {
bw: [2.5, 2, 2, 2],
h2: IMG,
patch: [
[/Calcul direct à partir d'une formule/, { h1: 'Remplace la lettre par le nombre donné, puis effectue d\'abord la multiplication.', h2: IMG }],
[/Formule avec soustraction/, { h1: 'Après avoir remplacé $x$, la multiplication passe avant la soustraction.', h2: IMG }],
[/Formule et valeur de départ négative/, { h1: 'Remplace $x$ par le nombre négatif entre parenthèses, applique la règle des signes au produit, puis ajoute.', h2: IMG }],
[/Formule avec un carré/, { h1: 'Le carré ne porte que sur $x$ : calcule-le d\'abord, puis multiplie par le coefficient.', h2: `${IMG} Les puissances passent avant les multiplications.` }],
[/Programme de calcul : résultat obtenu/, { h1: 'Suis le programme dans l\'ordre : la multiplication porte sur le résultat de l\'addition (pense aux parenthèses).', h2: PROG }],
[/Programme de calcul à deux opérations/, { h1: 'Effectue les deux étapes du programme dans l\'ordre où elles sont écrites.', h2: PROG }],
[/Lecture dans un tableau/, { h1: 'Dans un tableau de valeurs, la valeur obtenue se lit sous la valeur de départ, sur la ligne des $y$.', h2: 'Dans un tableau de valeurs, la première ligne contient les valeurs de départ $x$, la seconde les valeurs obtenues $y$.' }],
[/Carré d'un nombre négatif dans une formule/, { h1: 'Remplace $x$ par le nombre négatif entre parenthèses : le carré d\'un nombre négatif est positif.', h2: `${IMG} Attention : $(-a)^2 = a^2$ alors que $-a^2$ est négatif.` }],
[/parenthèse et carré/, { h1: 'Calcule d\'abord la parenthèse, puis le carré, et ajoute en dernier.', h2: `${IMG} Ordre : parenthèses, puissances, puis additions.` }],
[/Retrouver une valeur de départ$/, { h1: 'Remplace $y$ par la valeur donnée : tu obtiens une équation d\'inconnue $x$ à résoudre.', h2: ANT }],
[/Valeur de départ avec soustraction/, { h1: 'Écris l\'équation « formule = valeur donnée », puis isole $x$ en commençant par le nombre soustrait.', h2: ANT }],
[/Lire une valeur de départ dans un tableau/, { h1: 'Cette fois, cherche le nombre sur la ligne des $y$, puis remonte sur la ligne des $x$.', h2: ANT }],
[/Valeur de départ qui donne 0/, { h1: 'Écris l\'équation « formule = 0 », puis isole $x$.', h2: ANT }]
]
};
}
this._h4_cfgCache = C;
return C;
}
});
(window.MathsCommuns = window.MathsCommuns || {})["4eme"] = "49b511";
