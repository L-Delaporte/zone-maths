// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/5N1.js, js/familles/5N2.js, js/familles/5N3.js, js/familles/5N4.js, js/familles/5N5.js, js/familles/5G1.js, js/familles/5G2.js, js/familles/5G3.js, js/familles/5G4.js, js/familles/5G5.js, js/familles/5G7.js, js/familles/5G6.js, js/familles/5D1.js, js/familles/5D2.js, js/familles/5P1.js, js/familles/5P2.js, js/familles/5A1.js : ne pas modifier.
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
_h5_run(ch, tier, mastery) {
const t = this.resolveTier(tier);
const cfg = this['_h5_cfg' + ch]();
const fams = cfg.f[t] || [];
const wOld = (cfg.old && cfg.old[t - 1]) || 0;
let q = null;
const r = Math.random() * (fams.length + wOld);
if (r >= fams.length) {
for (let i = 0; i < 40 && !q; i++) {
const c = this['_h5_old' + ch](t, mastery);
if (!(cfg.ban && cfg.ban.test(String(c.title || '')))) q = this._h5_fixOld(c, cfg, t, ch);
}
}
if (!q) {
const fam = fams[Math.min(fams.length - 1, Math.floor(r))] || fams[0];
for (let i = 0; i < 25; i++) {
q = this['_h5_gen' + ch](t, fam);
if (!this._h5_hintBad(q.hint1, q) && !this._h5_hintBad(q.hint2, q) && q.hint1 !== q.hint2) break;
}
const h2Txt = String(q.hint2 || '');
const ownH2 = /^\*\*[^*]+\*\*\s*:/.test(h2Txt) && !/\bici\b/i.test(h2Txt) ? this._h5_h2spec(q, ch) : null;
const ownOk = ownH2 && !this._h5_hintBad(ownH2, q) ? ownH2 : null;
if (ownOk || this._h5_h2Bare(q)) {
const spec = ownOk || this._h5_stepHint(q) || this._h5_firstStep(q);
if (spec && spec !== q.hint1) {
if (!/Rappel de cours/.test(String(q.solution || ''))) q.solution = `${q.solution}\n\n**Rappel de cours :** ${q.hint2}`;
q.hint2 = spec;
}
}
}
q.chapterId = ch;
q.tier = t;
if (q.type !== 'mcq' && [10, 12, 24, 60, 90, 100, 180, 360, 1000].includes(+String(q.answer).replace(',', '.'))) q._hintLeakOk = true;
if (!/irréductible/i.test(String(q.statement || ''))) q.acceptUnreduced = true;
return q;
},
_h5_fixOld(q, cfg, t, ch) {
const title = String(q.title || '');
const look = (arr) => { for (const [re, txt] of (arr || [])) if (re.test(title)) return typeof txt === 'function' ? txt(q) : txt; return null; };
const h1 = look(cfg.h1), h2 = look(cfg.h2) || (cfg.h2def ? cfg.h2def[t - 1] : null);
if (h1 && ((cfg.force1 && cfg.force1.test(title)) || this._h5_hintBad(q.hint1, q))) q.hint1 = h1;
if (h2 && (cfg.forceH2 || !q.hint2 || q.hint2 === q.hint1 || this._h5_hintBad(q.hint2, q))) {
const spec = this._h5_h2spec(q, ch) || this._h5_stepHint(q);
q.hint2 = spec && spec !== q.hint1 && !this._h5_hintBad(spec, q) ? spec : h2;
}
if (h2 && !/Propriété|Règle|Rappel/.test(String(q.solution || ''))) q.solution = `${q.solution}\n\n**Rappel de cours :** ${h2}`;
return q;
},
_h5_h2Bare(q) {
const h2 = String(q.hint2 || '');
if (!/^\*\*[^*]+\*\*\s*:/.test(h2) || /\bici\b/i.test(h2)) return false;
const st = new Set(this._h5_nums(q.statement));
return !this._h5_nums(h2).some(n => st.has(n) && !['1', '2', '3', '4', '10', '100', '180', '360'].includes(n));
},
_h5_firstStep(q) {
const sol = String(q.solution || '').replace(/\n\n\*\*Rappel de cours[\s\S]*$/, '');
const lines = sol.split('\n').map(l => l.trim()).filter(l => l && !/Conclusion|^\(|^On suppose\b/.test(l));
if (lines.length < 2) return null;
const s = lines[0].replace(/^\*\*Étape 1\*\*\s*:\s*/, '').replace(/^1\.\s*/, '');
if (/:$/.test(s) || /^[-•|]/.test(s)) return null;
const h = `Commence ainsi : ${s}`;
if (this._h5_hintBad(h, q)) return null;
if (q.type === 'mcq' && q.options) {
const words = x => String(x).toLowerCase().replace(/[$*]/g, ' ').split(/[^a-zà-ÿ0-9]+/).filter(w => w.length >= 4);
const good = words(q.options[q.correctIndex]), inH = new Set(words(h));
if (good.length && good.filter(w => inH.has(w)).length >= 0.6 * good.length) return null;
}
return h;
},
_h5_stepHint(q) {
const sol = String(q.solution || '').replace(/\n\n\*\*Rappel de cours[\s\S]*$/, '');
const maths = [...sol.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$\n]+)\$/g)].map(m => m[1] || m[2]);
const flat = s => String(s).replace(/\s/g, '');
const stFlat = flat(q.statement);
for (let i = 0; i < maths.length; i++) {
const m = maths[i].trim();
if (/\\implies|\\Rightarrow|\\quad|\\text\{ et/.test(m)) continue;
let parts = m.replace(/(^|[^<>\\])=(?!=)/g, '$1\u0001').split('\u0001').map(s => s.trim()).filter(Boolean);
parts = parts.filter((p, j) => j === 0 || p !== parts[j - 1]);
if (parts.length < 4) continue;
parts.splice(-2);
while (parts.length >= 2) {
const h = `Pose le calcul : $${parts.join(' = ')}$. Il te reste à le terminer.`;
if (!stFlat.includes(flat(parts[parts.length - 1])) && !this._h5_hintBad(h, q)) return h;
parts.pop();
}
}
return null;
},
_h5_h2spec(q, ch) {
const title = String(q.title || '');
const st = String(q.statement || '').replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const sol = String(q.solution || '').replace(/\n\n\*\*Rappel de cours[\s\S]*$/, '');
const M = [...st.matchAll(/\$\$?([^$]+)\$\$?/g)].map(x => x[1].trim());
const m = re => st.match(re) || [];
const lens = [...st.matchAll(/= (\d+(?:\{,\}\d+)?)\\text\{ cm\}/g)].map(x => x[1]).sort((a, b) => parseFloat(a.replace('{,}', '.')) - parseFloat(b.replace('{,}', '.')));
const degs = [...st.matchAll(/= (\d+)\^\\circ/g)].map(x => x[1]);
const rows = [...st.matchAll(/^\|(?![:-])[^|]*\|\s*\$([^$]*)\$\s*\|\s*\$([^$]*)\$\s*\|/gm)].map(r => [r[1], r[2]]);
const pows = [...st.matchAll(/(\d+(?:\{,\}\d+)?)\^\{?(\d+)\}?/g)].filter(x => +x[2] >= 2 && +x[2] <= 5).map(x => `$${x[0]} = ${Array(+x[2]).fill(x[1]).join(' \\times ')}$`);
const OP = { somme: 'additionne', différence: 'soustrait', produit: 'multiplie', quotient: 'divise', division: 'divise' };
const T = this['_h5_spec' + ch] ? this['_h5_spec' + ch]({ title, st, sol, M, m, lens, degs, rows, pows, OP }) : [];
for (const [re, fn] of T) if (re.test(title)) return fn();
return null;
},
_h5_nums(s) {
const txt = String(s == null ? '' : s).replace(/<svg[\s\S]*?<\/svg>/g, m => ' ' + (m.match(/>([^<>]+)</g) || []).map(x => x.slice(1, -1)).join(' ') + ' ')
.replace(/<[^>]*>/g, ' ').replace(/\\(?:dfrac|tfrac|frac)\{([^{}]*)\}\{([^{}]*)\}/g, ' $1 / $2 ')
.replace(/\{,\}/g, ',').replace(/(\d)\s(?=\d{3}\b)/g, '$1').replace(/(\d)\\,(?=\d{3}\b)/g, '$1');
return [...txt.matchAll(/(?:^|[^\w,.])(\d+(?:,\d+)?)(?!\w)/g)].map(m => m[1].replace(/^0+(?=\d)/, ''));
},
_h5_hintLeaks(h, q) {
const E = typeof MathsAdaptiveEngine !== 'undefined' ? MathsAdaptiveEngine : null;
if (!E || typeof E.validateAnswer !== 'function' || q.type === 'mcq') return false;
const ans = String(q.answer == null ? '' : q.answer).replace(/\s/g, '');
const fr = ans.match(/^-?(\d+)\/(\d+)$/);
if (fr && String(q.statement || '').replace(/\s/g, '').includes(`\\frac{${fr[1]}}{${fr[2]}}`)) return false;
const tq = Object.assign({}, q, { acceptUnreduced: q.acceptUnreduced || !/irréductible/i.test(String(q.statement || '')) });
const conv = s => String(s).replace(/\\left|\\right/g, '').replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/\{,\}/g, ',').replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/\\,/g, '').replace(/\\text\{[^}]*\}/g, '').trim();
for (const m of String(h).matchAll(/\$\$?([^$]+)\$\$?/g)) {
for (const p of m[1].replace(/([<>\\])=/g, '$1\u0000').split('=').map(s => s.replace(/\u0000/g, '=')).slice(1)) {
const u = conv(p);
if (!u || /[a-zA-Z]/.test(u)) continue;
try { if (E.validateAnswer(u, tq)) return true; } catch (e) { }
}
}
return false;
},
_h5_hintBad(h, q) {
if (!h || !String(h).trim()) return true;
if (this._h5_hintLeaks(h, q)) return true;
const K = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '12', '24', '60', '90', '100', '180', '360', '1000', '3,14', '3600', '0,5', '1,5', '2,5'];
const st = new Set([...this._h5_nums(q.statement), ...this._h5_nums(q.title), ...(q.options || []).flatMap(o => this._h5_nums(o))]);
const num = x => parseFloat(String(x).replace(',', '.'));
const pool = [...st, ...K].map(num).filter(Number.isFinite).filter(x => x !== 0);
for (const x of [...pool]) for (const f of [10, 100, 1000, 0.1, 0.01, 0.001]) pool.push(Math.round(x * f * 1e6) / 1e6);
const eq = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
const deriv = v => pool.some(a => eq(a * a, v) || eq(a * a * a, v) || pool.some(b => eq(a + b, v) || eq(Math.abs(a - b), v) || eq(a * b, v) || eq(a / b, v)));
for (const n of this._h5_nums(h)) {
const v = num(n);
if (v === 0 || st.has(n) || pool.some(x => eq(x, v))) continue;
if (deriv(v)) { pool.push(v); continue; }
return true;
}
const a = String(q.type === 'mcq' && q.options ? q.options[q.correctIndex] : q.answer).replace(/\$/g, '').replace(/\s/g, '').replace('.', ',').replace(/^-/, '');
if (/^\d+(,\d+)?(\/\d+)?$/.test(a) && a.length >= 2 && !st.has(a.split('/')[0])) {
const plain = String(h).replace(/<[^>]*>/g, ' ').replace(/\\(?:dfrac|tfrac|frac)\{([^{}]*)\}\{([^{}]*)\}/g, ' $1 / $2 ').replace(/\{,\}/g, ',').replace(/(\d)\\,(?=\d{3}\b)/g, '$1');
if (new RegExp('(?:^|[^\\d,])' + a.replace('/', '\\s*/\\s*') + '(?![\\d]|,\\d)').test(plain)) return true;
}
return false;
},
_h5_q(o) {
return Object.assign({ type: 'exact' }, o, { answer: String(o.answer) });
},
_h5_mcq(o, correct, distractors, max = 4) {
const opts = [correct];
for (const d of distractors) {
if (opts.length >= max) break;
if (d !== undefined && d !== null && !opts.includes(d)) opts.push(d);
}
const sh = this.shuffle(opts);
return Object.assign({}, o, { type: 'mcq', options: sh, correctIndex: sh.indexOf(correct), answer: correct });
},
_h5_n(x) {
const v = +(+x).toFixed(6);
const neg = v < 0;
const [ip, dp] = String(Math.abs(v)).split('.');
return (neg ? '-' : '') + ip.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (dp ? `{,}${dp}` : '');
},
_h5_a(x) {
const v = +(+x).toFixed(6);
return String(Object.is(v, -0) ? 0 : v).replace('.', ',');
},
_h5_p(x) {
return x < 0 ? `(${this._h5_n(x)})` : this._h5_n(x);
},
_h5_svg(w, h, inner, maxW = 340) {
return `<div class="geo-figure-wrapper" style="text-align:center; margin:0.85rem auto;"><svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:${maxW}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">${inner}</svg></div>\n`;
},
_h5_tx(x, y, s, o = {}) {
return `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${o.anchor || 'middle'}" font-family="system-ui, -apple-system, sans-serif" font-size="${o.size || 12}" font-weight="${o.weight || 600}" fill="${o.fill || 'var(--text-main, #0f172a)'}">${s}</text>`;
},
_h5_ln(x1, y1, x2, y2, o = {}) {
return `<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${o.stroke || 'var(--text-main, #334155)'}" stroke-width="${o.w || 1.6}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
},
_h5_axis(start, step, n, lab, pts) {
const x0 = 20, x1 = 320, y = 50, px = i => x0 + (i / n) * (x1 - x0);
let s = this._h5_ln(x0 - 10, y, x1 + 12, y, { w: 2 }) + `<polygon points="${x1 + 12},${y - 4} ${x1 + 18},${y} ${x1 + 12},${y + 4}" fill="var(--text-main, #334155)"/>`;
for (let i = 0; i <= n; i++) {
s += this._h5_ln(px(i), y - 6, px(i), y + 6, { w: 1.4 });
if (lab.includes(i)) s += this._h5_tx(px(i), y + 22, this._h5_a(start + i * step), { weight: 500 });
}
for (const p of pts) {
s += `<circle cx="${px(p.i).toFixed(1)}" cy="${y}" r="3.5" fill="#dc2626"/>` + this._h5_tx(px(p.i), y - 12, p.name, { fill: '#dc2626', size: 13 });
}
return this._h5_svg(340, 82, s).replace('<svg ', `<svg role="img" aria-label="Droite graduée, ${n} intervalles égaux. Nombres écrits : ${lab.filter((i) => i <= n).map((i) => `${this._h5_a(start + i * step)} à la graduation ${i}`).join(' ; ')}. ${pts.map((p) => `Point ${p.name} : graduation ${p.i}`).join(' ; ')}. Les graduations sont numérotées à partir de 0, de gauche à droite." `);
},
_h5_grid(m, pts) {
const u = Math.floor(260 / (2 * m)), c = 32 + m * u, W = 64 + 2 * m * u;
let s = '';
for (let k = -m; k <= m; k++) {
s += this._h5_ln(c + k * u, c - m * u, c + k * u, c + m * u, { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 });
s += this._h5_ln(c - m * u, c + k * u, c + m * u, c + k * u, { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 });
}
s += this._h5_ln(c - m * u - 8, c, c + m * u + 10, c, { w: 1.8 }) + this._h5_ln(c, c + m * u + 8, c, c - m * u - 10, { w: 1.8 });
s += this._h5_tx(c - 8, c + 15, '0', { size: 13 }) + this._h5_tx(c + u, c + 15, '1', { size: 13 }) + this._h5_tx(c - 9, c - u + 5, '1', { size: 13 });
s += this._h5_tx(c + m * u + 17, c + 4, 'x', { size: 13 }) + this._h5_tx(c + 11, c - m * u - 12, 'y', { size: 13 });
for (const p of pts) {
const X = c + p.x * u, Y = c - p.y * u;
s += `<circle cx="${X}" cy="${Y}" r="3.5" fill="#dc2626"/>` + this._h5_tx(X + 9, Y - 7, p.name, { fill: '#dc2626', size: 13 });
}
const pas = (n, plus, moins) => (n ? `${String(Math.abs(n)).replace('.', ',')} vers ${n > 0 ? plus : moins}` : ''), lieu = (p) => [pas(p.x, 'la droite', 'la gauche'), pas(p.y, 'le haut', 'le bas')].filter(Boolean).join(' et ') || 'à l\'origine';
return this._h5_svg(W, W, s, 300).replace('<svg ', `<svg role="img" aria-label="Repère gradué de 1 en 1. Graduations comptées à partir de l'origine : ${pts.map((p) => `point ${p.name}, ${lieu(p)}`).join(' ; ')}." `);
}
});
(window.MathsCommuns = window.MathsCommuns || {})["5eme"] = "0fbc98";
