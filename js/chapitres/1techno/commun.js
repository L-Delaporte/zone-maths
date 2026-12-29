// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/generators1T8.js, js/complementsLycee.js, js/familles/1T1.js, js/familles/1T2.js, js/familles/1T3.js, js/familles/1T4.js, js/familles/1T5.js, js/familles/1T6.js, js/familles/1T7.js, js/familles/1T8.js : ne pas modifier.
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
const barre = (x, y, s, o = {}) => (s[0] === '!' ? T(x, y, s.slice(1), o) + L(x - 5, y - 13, x + 5, y - 13, { c: o.c, w: 1.6 }) : T(x, y, s, o));
const arbre = (branches, o = {}) => {
const e = 40, feuilles = branches.reduce((n, b) => n + Math.max(1, (b.suites || []).length), 0), mot = (s) => (s[0] === '!' ? `contraire de ${s.slice(1)}` : s); let k = 0, s = ''; const dit = [];
const trait = (A, B, p) => { const M = [A[0] + (B[0] - A[0]) * 0.55, A[1] + (B[1] - A[1]) * 0.55]; return L(A[0], A[1], B[0], B[1], { w: 1.6 }) + (p === undefined ? '' : T(M[0], M[1] + 5, p, { t: 13, h: 1, c: C.bleu })); };
const O = [0, (feuilles - 1) * e / 2];
for (const b of branches) {
const n = Math.max(1, (b.suites || []).length), y = (k + (n - 1) / 2) * e, N = [112, y];
s += trait(O, [N[0] - 12, y], b.p) + barre(N[0], y + 5, b.nom, { g: 700 }); dit.push(`${mot(b.nom)}${b.p === undefined ? '' : ` : ${b.p}`}`);
(b.suites || []).forEach((c, i) => { const z = (k + i) * e; s += trait([N[0] + 12, y], [218, z], c.p) + barre(230, z + 5, c.nom, { g: 700 }); dit.push(`${mot(b.nom)} puis ${mot(c.nom)}${c.p === undefined ? '' : ` : ${c.p}`}`); });
k += n;
}
return fig(o.dit || `Arbre pondéré. ${dit.join(' ; ')}.`, s);
};
const caseT = (v) => {
const t = String(v).trim();
if (!t || t.includes('$') || /[a-zà-ÿ]{3,}/i.test(t.replace(/infini/g, ''))) return t;
return `$${t.replace(/\u2212/g, '-').replace(/infini|∞/g, '\\infty').replace(/√(\d+)/g, '\\sqrt{$1}').replace(/(\d),(\d)/g, '$1{,}$2').replace(/(\\sqrt\{\d+\}|\d+)\/(\d+)/g, '\\frac{$1}{$2}')}$`;
};
const tableauMd = (lignes) => `\n\n${[lignes[0], lignes[0].map(() => '---'), ...lignes.slice(1)].map((l) => `| ${l.join(' | ')} |`).join('\n')}\n\n`;
const signes = (o) => tableauMd([[caseT(o.nom || 'x'), ...[].concat(...o.x.map((v, i) => (i ? ['', caseT(v)] : [caseT(v)])))],
...o.lignes.map((l) => [caseT(l[0]), '', ...l.slice(1).map((m) => (m === '||' ? '$\\Vert$' : caseT(m))), ''])]);
const variations = (o) => {
const lu = (t) => { const s = String(t).trim().replace(',', '.').replace('\u2212', '-'); if (/∞|infini/.test(s)) return /-/.test(s) ? -Infinity : Infinity; const m = s.match(/^(-?[\d.]+)(?:\/([\d.]+))?$/); return m ? m[1] / (m[2] || 1) : NaN; };
const interdit = (i) => String(o.v[i]).includes('||'), bord = (i, k) => lu(interdit(i) ? o.v[i].split('||')[k] : o.v[i]);
const nomF = o.nom || 'f(x)', dernier = o.x.length - 1, sens = o.sens || o.signe || o.v.slice(1).map((_, i) => (bord(i + 1, 0) > bord(i, 1) ? '+' : '-'));
const ligne = (nom, entre, sous) => [nom, ...[].concat(...o.x.map((_, i) => (i ? [entre(i - 1), sous(i)] : [sous(0)])))];
const val = (i) => (interdit(i) ? `$${o.v[i].split('||').map((t) => caseT(t).replace(/\$/g, '')).join(' \\Vert ').trim()}$` : caseT(o.v[i]));
return tableauMd([ligne(caseT(o.var || 'x'), () => '', (i) => caseT(o.x[i])),
...(o.signe ? [ligne(caseT(nomF.replace(/^(\w)/, "$1'")), (i) => caseT(o.signe[i]), (i) => (interdit(i) ? '$\\Vert$' : i && i < dernier ? '$0$' : ''))] : []),
ligne(caseT(nomF), (i) => ({ '+': '↗', '=': '→' }[sens[i]] || '↘'), val)]);
};
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
atelier: { rnd, pick, melange, tire, cherche, prenom, prenoms, nb, txt, fr, frac, par, plus, poly, liste, pl, rep, repPoly, IRR, exo, qcm, ordre, multi, tableau, programme },
atelierFigures: { C, T, L, rect, polygone, ligne, cercle, ellipse, point, fleche, milieu, vers, nom, cote, droit, angle, code, fig, plan, triangle, droite, repere, barres, bande, grille },
atelierTableaux: { arbre, signes, variations }
});
})();
(function () {
const U = {
randInt(min, max) {
return Math.floor(Math.random() * (max - min + 1)) + min;
},
randNonZero(min, max) {
let v = 0;
while (v === 0) v = U.randInt(min, max);
return v;
},
randChoice(arr) {
if (!arr || !arr.length) return null;
return arr[Math.floor(Math.random() * arr.length)];
},
shuffleArray(arr) {
const copy = [...arr];
for (let i = copy.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[copy[i], copy[j]] = [copy[j], copy[i]];
}
return copy;
},
pickDistinct(arr, k) {
return U.shuffleArray(arr).slice(0, k);
},
gcd(a, b) {
a = Math.abs(a);
b = Math.abs(b);
while (b) {
const t = b;
b = a % b;
a = t;
}
return a || 1;
},
lcm(a, b) {
return Math.abs(a * b) / U.gcd(a, b);
},
frac(num, den, opts) {
if (den === 0) throw new Error('frac: dénominateur nul');
if (den < 0) { num = -num; den = -den; }
if (num === 0) return '0';
const g = U.gcd(num, den);
num /= g;
den /= g;
if (den === 1) return String(num);
const cmd = opts && opts.d ? '\\dfrac' : '\\frac';
return (num < 0 ? '-' : '') + `${cmd}{${Math.abs(num)}}{${den}}`;
},
simplifyFrac(num, den) {
return U.frac(num, den);
},
round(x, digits = 0) {
const s = 10 ** digits, v = x * s;
if (!Number.isFinite(v) || Math.abs(v) >= 1e15) return x;
const f = Math.floor(v), tol = Math.max(1e-9, Math.abs(v) * 1e-14);
return (Math.abs(v - f - 0.5) <= tol ? f + 1 : Math.round(v)) / s;
},
dec(x, digits = 4) {
let s = U.round(x, digits).toFixed(digits);
if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
if (s === '-0') s = '0';
return s.replace('.', '{,}');
},
decText(x, digits = 4) {
return U.dec(x, digits).replace('{,}', ',');
},
isDecimal(x, digits = 4) {
return Math.abs(Math.round(x * 10 ** digits) - x * 10 ** digits) < 1e-7;
},
formatSign(val, withSpace = true) {
if (val >= 0) return withSpace ? `+ ${val}` : `+${val}`;
return withSpace ? `- ${Math.abs(val)}` : `-${Math.abs(val)}`;
},
paren(v) {
return (typeof v === 'number' ? v < 0 : /^-/.test(String(v))) ? `(${v})` : String(v);
},
poly(terms) {
let out = '';
for (const [c, m] of terms) {
if (c === 0 || c === '0') continue;
let neg, abs;
if (typeof c === 'number') { neg = c < 0; abs = Math.abs(c); }
else { neg = /^-/.test(c); abs = c.replace(/^-/, ''); }
let body;
if (m && (abs === 1 || abs === '1')) body = m;
else body = `${abs}${m || ''}`;
if (!out) out = (neg ? '-' : '') + body;
else out += (neg ? ' - ' : ' + ') + body;
}
return out || '0';
},
polyX(coeffs, v = 'x') {
const n = coeffs.length - 1;
return U.poly(coeffs.map((c, i) => {
const d = n - i;
return [c, d === 0 ? '' : d === 1 ? v : `${v}^{${d}}`];
}).map(([c, m]) => [c, m.replace(/\^\{(\d)\}$/, '^$1')]));
},
polyPlain(coeffs, v = 'x') {
const n = coeffs.length - 1;
let out = '';
coeffs.forEach((c, i) => {
let [a, b] = Array.isArray(c) ? c : [c, 1];
if (b < 0) { a = -a; b = -b; }
const g = U.gcd(Math.abs(a), b) || 1;
a /= g; b /= g;
if (a === 0) return;
const d = n - i;
const m = d === 0 ? '' : d === 1 ? v : `${v}^${d}`;
const abs = Math.abs(a);
const coef = b !== 1 ? `${abs}/${b}` : m && abs === 1 ? '' : String(abs);
out += (a < 0 ? '-' : out ? '+' : '') + coef + m;
});
return out || '0';
},
coefStr(c, m) {
return U.poly([[c, m]]);
},
pow(base, e) {
if (e === 0 || e === '0') return '1';
if (e === 1 || e === '1') return base;
return `${base}^{${e}}`;
},
numValue(s) {
s = String(s).trim().replace(/^\$+|\$+$/g, '').trim();
s = s.replace(/^[A-Za-z_\\{}'()0-9]*\s*(=|\\approx)\s*/, '').trim();
let m;
if ((m = s.match(/^(-?)\\[dt]?frac\{(-?\d+)\}\{(-?\d+)\}$/))) return (m[1] ? -1 : 1) * m[2] / m[3];
if (/^-?\d+(\{,\}|[.,])?\d*$/.test(s)) return parseFloat(s.replace('{,}', '.').replace(',', '.'));
return null;
},
normOption(s) {
return String(s).replace(/\s+/g, '').replace(/\\[,;!:]/g, '');
},
makeMcq(chapterId, tier, title, skill, statement, correctAnswer, distractors, hint1, hint2, solution) {
const mots = new Map();
distractors = (distractors || []).map((d) => { if (!Array.isArray(d)) return d; if (d[1] && !mots.has(d[0])) mots.set(d[0], d[1]); return d[0]; });
const seen = new Set([U.normOption(correctAnswer)]);
const cVal = U.numValue(correctAnswer);
const ok = (d) => {
if (d === null || d === undefined || d === '') return false;
const n = U.normOption(d);
if (seen.has(n)) return false;
const v = U.numValue(d);
if (cVal !== null && v !== null && Math.abs(v - cVal) < 1e-9) return false;
return true;
};
const unique = [];
for (const d of distractors || []) {
if (ok(d)) { unique.push(d); seen.add(U.normOption(d)); }
}
let offset = 1;
const ans = String(correctAnswer);
const allNums = [];
const numRe = /-?\\[dt]?frac\{(-?\d+)\}\{(\d+)\}|-?\d+(?:\{,\}\d+|[.,]\d+)?(?![\d]*\}\{)/g;
for (let m; (m = numRe.exec(ans));) {
if (m[1] === undefined && m.index > 0 && /[_\d]/.test(ans[m.index - 1])) { numRe.lastIndex = m.index + 1; continue; }
if (!/_\{?$/.test(ans.slice(0, m.index))) allNums.push(m);
}
const numMatch = allNums.length ? allNums[allNums.length - 1] : null;
while (unique.length < 3 && numMatch && offset <= 12) {
const raw = numMatch[0];
const delta = offset % 2 === 1 ? Math.ceil(offset / 2) : -Math.ceil(offset / 2);
let nvStr;
if (numMatch[1] !== undefined) {
const sgn = raw.startsWith('-') ? -1 : 1;
const n = sgn * +numMatch[1]; const d = +numMatch[2];
nvStr = U.frac(n + delta * d, d);
} else {
const val = parseFloat(raw.replace('{,}', '.').replace(',', '.'));
const nv = val + delta;
nvStr = raw.includes('{,}') ? U.dec(nv) : raw.includes(',') ? U.decText(nv) : String(Math.round(nv * 1e6) / 1e6);
}
let synthetic = ans.slice(0, numMatch.index) + nvStr + ans.slice(numMatch.index + raw.length);
synthetic = synthetic.replace(/\+\s*-/g, '- ').replace(/-\s*-/g, '+ ');
const ugly = /\\sqrt\{[01]\}|[+-]\s*0(?![\d{,.])|\^\{?[01](?![\d{,.])|(^|[^\d.,}])[01]\s?[a-zA-Z(]/.test(synthetic.replace(/\\[a-zA-Z]+/g, ' '));
if (!ugly && ok(synthetic)) { unique.push(synthetic); seen.add(U.normOption(synthetic)); }
offset++;
}
const picked = U.shuffleArray(unique).slice(0, 3);
const allOptions = U.shuffleArray([correctAnswer, ...picked]);
const fautes = picked.filter((o) => mots.has(o)).map((o) => ({ a: o, m: mots.get(o) }));
return {
...(fautes.length ? { fautes } : {}),
id: `${chapterId}-gen-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
chapterId,
tier,
type: 'mcq',
title,
skill,
statement,
options: allOptions,
choices: allOptions,
correctIndex: allOptions.indexOf(correctAnswer),
answer: correctAnswer,
hint1,
hint2,
solution
};
},
makeExact(chapterId, tier, title, skill, statement, answer, hint1, hint2, solution, opts) {
const o = opts || {};
const instr = o.instruction === false ? '' : (o.instruction || U.exactInstruction(String(answer), statement));
const q = {
id: `${chapterId}-gen-x-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
chapterId,
tier,
type: 'exact',
title,
skill,
statement: instr ? `${statement}\n\n*${instr}*` : statement,
answer: String(answer),
hint1,
hint2,
solution
};
if (o.answerTex) q.answerTex = o.answerTex;
return q;
},
EXACT_RATE: { 1: 0.8, 2: 0.8, 3: 0.75, 4: 0.55 },
EXACT_RATE_SUP: { 1: 0.8, 2: 0.8, 3: 0.9, 4: 0.95 },
SUP_CHAPTER_RE: /^(L[123]|sante|pass|veto|agreg)-/,
EXACT_RATE_LYCEE: { 1: 0.8, 2: 0.8, 3: 0.9, 4: 0.95 },
LYCEE_CHAPTER_RE: /^(?:[12][NAGS]|1TC?|T[AGSX])\d$/,
forceMode: null,
CONCEPTUAL_RE: /parmi|laquelle|lequel|lesquel|proposition|affirmation|ci-dessous|quelle (écriture|expression|égalité|relation|forme|méthode|formule|est la bonne)|\bvraie?s?\b|\bfau(x|sses?)\b|cocher|choisir|correcte?s?\b|exacte?s?\s*\?/i,
texToInput(tex) {
let s = String(tex).trim();
if (!/^\$[^$]+\$$/.test(s)) return null;
s = s.slice(1, -1).replace(/\\[dt]frac/g, '\\frac').replace(/\\left|\\right/g, '').replace(/\\[,;!: ]|~/g, ' ').replace(/\s+/g, ' ').trim();
const parts = s.split(/\s*(?:=|\\approx)\s*/);
const approx = /\\approx/.test(s);
let r = parts[parts.length - 1].trim();
const topLevelOp = (t) => {
let depth = 0;
for (let i = 0; i < t.length; i++) {
const c = t[i];
if ('({['.includes(c)) depth++;
else if (')}]'.includes(c)) depth--;
else if (depth === 0 && (c === '+' || c === '-') && i > 0 && /\S/.test(t.slice(0, i))) return true;
}
return false;
};
if (parts.slice(0, -1).some((p) => topLevelOp(p.trim()) || /[<>]|\\[lg]e/.test(p))) return null;
if (parts.length > 1 && /^[yz]$/.test(parts[0].trim())) return null;
const num = (t) => {
t = t.trim();
let m;
if ((m = t.match(/^([+-]?)\s*\\frac\{(\d+)\}\{(\d+)\}$/))) return `${m[1] === '-' ? '-' : ''}${m[2]}/${m[3]}`;
if ((m = t.match(/^\\frac\{(-\d+)\}\{(\d+)\}$/))) return `${m[1]}/${m[2]}`;
if ((m = t.match(/^([+-]?)\s*(\d+(?:\s\d{3})*)(?:\{,\}|,)?(\d*)$/))) {
const ip = m[2].replace(/\s/g, '');
return `${m[1] === '-' ? '-' : ''}${ip}${m[3] ? ',' + m[3] : ''}`;
}
return null;
};
let out = null;
let m;
if ((m = r.match(/^(?:[A-Za-z](?:_\{?\w+\}?)?'*|\\vec\{?\w+\}?|\\overrightarrow\{\w+\})?\s*\((.*)\)$/)) && m[1].includes(';')) {
const comps = m[1].split(';').map(num);
if (comps.length >= 2 && comps.length <= 4 && comps.every((c) => c !== null)) out = `(${comps.join(';')})`;
} else if ((m = r.match(/^(.*?)\s*\\times\s*10\^\{?(-?\d+)\}?$/))) {
const mant = num(m[1]);
if (mant !== null && !mant.includes('/')) out = `${mant}×10^${m[2]}`;
} else {
out = num(r);
}
if (out === null) return null;
return { input: out, approx };
},
exactInstruction(input, statement) {
const s = String(input);
if (/^\(.*;.*\)$/.test(s)) {
const n = s.split(';').length;
const letters = ['a', 'b', 'c', 'd'].slice(0, n).join(' ; ');
return `Saisir la réponse sous la forme (${letters}), par exemple (${['2', '-1/3', '0', '5'].slice(0, n).join(';')}).`;
}
if (/×10\^/.test(s)) return 'Saisir le résultat en écriture scientifique, par exemple 3,2×10^-4 ou 3,2*10^-4.';
if (/arrondi|\bprès|approch|décimale/i.test(statement || '')) return 'Saisir la valeur arrondie demandée (virgule décimale), par exemple 3,14.';
if (/^-?\d+$/.test(s) && /combien|nombre de|nombre \$[A-Za-z]\$ d[e']|nombre (?:minimal|maximal)|chiffre des unités|\bpgcd|\bppcm|dimension|rang|ordre|degré|cardinal|plus (?:petit|grand) (?:entier|\$n\$)/i.test(statement || '')) return 'Saisir un nombre entier.';
return 'Saisir la valeur exacte : entier, décimal ou fraction irréductible (par exemple -7/3).';
},
toExact(q, input, instruction, explicit) {
const ex = Object.assign({}, q);
['options', 'choices', 'correctIndex', 'exactAnswer', 'keepMcq', 'exactInstruction', 'exactAnswerType'].forEach((k) => delete ex[k]);
ex.type = 'exact';
if (q.exactAnswerType) ex.answerType = q.exactAnswerType;
ex.mcq = { statement: q.statement, answer: q.answer, options: q.options };
if (explicit) ex.mcq.explicit = true;
ex.answerTex = q.answer;
ex.answer = String(input);
ex.id = String(q.id || `${q.chapterId}-gen-${Date.now()}`).replace('-gen-', '-gen-x-');
const instr = instruction || U.exactInstruction(ex.answer, q.statement);
ex.statement = q.exactAnswerType ? `${q.statement}\n**${instr}**` : `${q.statement}\n\n*${instr}*`;
return ex;
},
applyExactPolicy(q, tier) {
if (!q || q.type !== 'mcq') return q;
const clean = (x) => { ['exactAnswer', 'keepMcq', 'exactInstruction', 'acceptedAnswers', 'exactAnswerType'].forEach((k) => delete x[k]); return x; };
if (q.keepMcq || U.forceMode === 'mcq') return clean(q);
let input = null;
const explicit = q.exactAnswer !== undefined && q.exactAnswer !== null;
if (q.exactAnswer !== undefined && q.exactAnswer !== null) {
input = String(q.exactAnswer);
} else {
if (U.CONCEPTUAL_RE.test(String(q.statement).replace(/\$[^$]*\$/g, ' '))) return clean(q);
const r = U.texToInput(q.answer);
if (!r) return clean(q);
if (r.approx && !/arrondi|\bprès|approch|décimale/i.test(q.statement)) return clean(q);
input = r.input;
const val = (t) => { const m = String(t).match(/^(-?\d+)\/(\d+)$/); return m ? +m[1] / +m[2] : parseFloat(String(t).replace(',', '.')); };
const v0 = val(input);
if (Number.isFinite(v0) && (Math.abs(v0) < 1e-3 && v0 !== 0)) return clean(q);
if (Number.isFinite(v0) && (q.options || []).some((o) => {
if (o === q.answer) return false;
const ro = U.texToInput(o);
const vo = ro ? val(ro.input) : NaN;
return Number.isFinite(vo) && Math.abs(vo - v0) < 1e-4;
})) return clean(q);
}
const cid = String(q.chapterId || '');
const rates = U.SUP_CHAPTER_RE.test(cid) ? U.EXACT_RATE_SUP : U.LYCEE_CHAPTER_RE.test(cid) ? U.EXACT_RATE_LYCEE : U.EXACT_RATE;
const rate = rates[tier] !== undefined ? rates[tier] : 0.6;
if (U.forceMode !== 'exact' && Math.random() >= rate) return clean(q);
return U.toExact(q, input, q.exactInstruction, explicit);
}
};
window.MathsGenUtils = U;
})();
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
...window.MathsGenUtils,
generate(chapterId, tier = 1) {
const t = (tier >= 1 && tier <= 4) ? parseInt(tier, 10) : 1;
return this.applyExactPolicy(this._generateRaw(chapterId, t), t);
},
_generateRaw(chapterId, t) {
if (/^capes-/.test(chapterId)) {
const fn = this['gen_' + chapterId.replace(/-/g, '_')];
return typeof fn === 'function' ? fn.call(this, t) : null;
}
switch (chapterId) {
case 'L1-LOG': return this.generateL1_LOG(t);
case 'L1-CMP': return this.generateL1_CMP(t);
case 'L1-MAT': return this.generateL1_MAT(t);
case 'L1-EV1': return this.generateL1_EV1(t);
case 'L1-APP': return this.generateL1_APP(t);
case 'L1-REL': return this.generateL1_REL(t);
case 'L1-SUI': return this.generateL1_SUI(t);
case 'L1-CNT': return this.generateL1_CNT(t);
case 'L1-TAY': return this.generateL1_TAY(t);
case 'L1-INT': return this.generateL1_INT(t);
case 'L1-GEO': return this.generateL1_GEO(t);
case 'L1-PRF': return this.generateL1_PRF(t);
case 'L2-RED1': return this.generateL2_RED1(t);
case 'L2-PRE': return this.generateL2_PRE(t);
case 'L2-SER': return this.generateL2_SER(t);
case 'L2-CAL': return this.generateL2_CAL(t);
case 'L2-DET': return this.generateL2_DET(t);
case 'L2-RED2': return this.generateL2_RED2(t);
case 'L2-DUA': return this.generateL2_DUA(t);
case 'L2-SYM': return this.generateL2_SYM(t);
case 'L2-RIE': return this.generateL2_RIE(t);
case 'L2-ING': return this.generateL2_ING(t);
case 'L2-EDO': return this.generateL2_EDO(t);
case 'L2-PAR': return this.generateL2_PAR(t);
case 'L2-MUL': return this.generateL2_MUL(t);
case 'L2-CRB': return this.generateL2_CRB(t);
case 'L2-PRB': return this.generateL2_PRB(t);
case 'L2-PRF': return this.generateL2_PRF(t);
case 'L3-GRP1': return this.generateL3_GRP1(t);
case 'L3-MET': return this.generateL3_MET(t);
case 'L3-CMP': return this.generateL3_CMP(t);
case 'L3-MES': return this.generateL3_MES(t);
case 'L3-GRP2': return this.generateL3_GRP2(t);
case 'L3-ANN': return this.generateL3_ANN(t);
case 'L3-BAN': return this.generateL3_BAN(t);
case 'L3-SDF': return this.generateL3_SDF(t);
case 'L3-SER': return this.generateL3_SER(t);
case 'L3-FOU': return this.generateL3_FOU(t);
case 'L3-GPR': return this.generateL3_GPR(t);
case 'L3-GDF': return this.generateL3_GDF(t);
case 'L3-NUM': return this.generateL3_NUM(t);
case 'L3-PROG': return this.generateL3_PROG(t);
case 'L3-PRC': return this.generateL3_PRC(t);
case 'L3-PRF': return this.generateL3_PRF(t);
default:
if (/^(2[NAGS]|1[AGS]|1TC?|T[AGSX])\d/.test(chapterId)) {
return this.generateLycee(chapterId, t);
}
return null;
}
},
generateLycee(chapterId, tier) {
if (typeof window !== 'undefined' && window.MathsLyceeGenerators) {
return window.MathsLyceeGenerators.generate(chapterId, tier);
}
return null;
},
mutateExercise(base, tier) {
if (!base) return null;
const exo = JSON.parse(JSON.stringify(base));
if (exo.variants && Array.isArray(exo.variants) && exo.variants.length > 0) {
const allChoices = [exo, ...exo.variants];
const selected = this.randChoice(allChoices);
Object.assign(exo, selected);
}
exo.id = `${exo.id || 'exo'}-dyn-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
exo.tier = tier || exo.tier || 1;
if (exo.type === 'mcq' && Array.isArray(exo.options) && exo.options.length > 1) {
const correctIdx = exo.correctIndex !== undefined ? exo.correctIndex : (exo.answer ? exo.options.indexOf(exo.answer) : 0);
if (correctIdx < 0 || correctIdx >= exo.options.length) {
console.error('QCM non mélangé (bonne réponse introuvable) :', exo.id);
return exo;
}
const order = this.shuffleArray(exo.options.map((_, i) => i));
const options = order.map((i) => exo.options[i]);
if (Array.isArray(exo.explanations)) exo.explanations = order.map((i) => exo.explanations[i]);
exo.options = options;
exo.choices = options;
exo.correctIndex = order.indexOf(correctIdx);
exo.answer = options[exo.correctIndex];
}
return exo;
}
});
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
generate(chapterId, tier = 1) {
const t = (tier >= 1 && tier <= 4) ? parseInt(tier, 10) : 1;
const fn = this['gen_' + chapterId];
if (typeof fn === 'function') return this._lyIv(fn.call(this, t), t);
const alt = window.MathsPremiereVoiesGenerators;
const altFn = alt && alt['gen_' + chapterId];
if (typeof altFn === 'function') return this._lyIv(altFn.call(alt, t), t);
return null;
},
_XIV: 'Écrire l\'ensemble sous forme d\'intervalle ou de réunion d\'intervalles, avec des bornes exactes (fractions irréductibles).',
_xIv(tex) {
let s = String(tex == null ? '' : tex).trim();
if (!/^\$[^$]*\$$/.test(s)) return null;
s = s.slice(1, -1).replace(/^\s*S\s*=\s*/, '').replace(/\\left|\\right/g, '').trim();
if (/^\\(?:emptyset|varnothing)$/.test(s)) return '∅';
if (/^\\mathbb\{R\}$/.test(s)) return ']-∞;+∞[';
s = s.replace(/\\sqrt\{(\d+)\}/g, '√$1');
let bad = false;
s = s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, (m, n, d) => {
if (!/^\d+$/.test(d.trim())) bad = true;
return `${/[+-]/.test(n.trim().replace(/^-/, '')) ? `(${n.trim()})` : n.trim()}/${d.trim()}`;
});
if (bad) return null;
s = s.replace(/\\pi/g, 'π').replace(/\\infty/g, '∞').replace(/\\cup/g, '∪').replace(/\{,\}/g, ',').replace(/\s+/g, '');
if (/[\\{}a-zA-Z]/.test(s)) return null;
const one = '[[\\]][^;[\\]∪]+;[^;[\\]∪]+[[\\]]';
return new RegExp(`^${one}(?:∪${one})*$`).test(s) ? s : null;
},
_lyIv(q, tier) {
if (!q || tier < 3 || q.type !== 'mcq' || q.keepMcq || (q.exactAnswer !== undefined && q.exactAnswer !== null)) return q;
if (/parmi|affirmation|proposition|ci-dessous|\bvraie?s?\b|\bfau(?:x|sses?)\b|cocher|choisir|correcte?s?\b|exacte?s?\s*\?/i.test(String(q.statement).replace(/\$[^$]*\$/g, ' '))) return q;
const ans = this._xIv(q.answer);
if (!ans || !(q.options || []).every((o) => this._xIv(o) !== null)) return q;
const st = String(q.statement).replace(/\$[^$]*\$/g, ' ');
const ins = /sur quel intervalle/i.test(st) && !/plus grand/i.test(st)
? 'Donner le plus grand intervalle qui convient (bornes incluses lorsqu\'elles conviennent), avec des bornes exactes (fractions irréductibles).'
: this._XIV;
return this._Tx(q, ans, ins, null, 'intervalle');
},
_xa(ex, ...args) {
const q = this.makeMcq(...args);
if (ex === 'keep') q.keepMcq = true;
else if (ex) {
const v = this.numValue(`$${String(ex[0]).replace(/^(-?\d+)\/(\d+)$/, '\\frac{$1}{$2}').replace(',', '{,}')}$`);
const clash = v !== null && (q.options || []).some((o) => {
if (o === q.answer) return false;
const r = window.MathsGenUtils.texToInput(o);
const ov = r ? this.numValue(`$${r.input.replace(/^(-?\d+)\/(\d+)$/, '\\frac{$1}{$2}').replace(',', '{,}')}$`) : null;
return ov !== null && Math.abs(ov - v) < 1e-4;
});
if (!clash || ex[3]) {
q.exactAnswer = ex[0];
if (ex[1]) q.exactInstruction = ex[1];
if (ex[2] && ex[2].length) q.acceptedAnswers = ex[2];
if (ex[3]) q.exactAnswerType = ex[3];
}
}
return q;
},
_XDEV: 'Écrire l\'expression développée et réduite.',
_XDROITE: 'Écrire l\'équation réduite sous la forme $y = mx + p$.',
_xeq(m, p) {
return `y=${this.polyPlain([m, p])}`;
},
_xdev(coeffs) {
return this.polyX(coeffs).replace(/\s+/g, '');
},
_xd(x, k = 4) {
return this.decText(x, k);
},
_xtab(head, rows) {
const line = (r) => `| ${r.join(' | ')} |`;
return `\n\n${line(head)}\n|${head.map(() => ':---:').join('|')}|\n${rows.map(line).join('\n')}\n\n`;
},
_FIG_INK: 'var(--text-main, #334155)',
_FIG_GRID: 'var(--border-color, #cbd5e1)',
_figNum(x) { return String(x).replace('-', '−'); },
_figWrap(w, h, inner, label, maxW = 340) {
return `<div class="geo-figure-wrapper" style="text-align:center; margin:0.6rem auto;"><svg class="geo-svg-figure" role="img" aria-label="${label}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:${maxW}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">${inner}</svg></div>\n`;
},
_figT(x, y, s, o = {}) {
return `<text x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}" font-size="${o.size || 12}"${o.weight ? ` font-weight="${o.weight}"` : ''} fill="${o.fill || this._FIG_INK}">${s}</text>`;
},
_figL(x1, y1, x2, y2, stroke = this._FIG_INK, w = 1) {
return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"/>`;
},
_figTip(x, y, angle) {
return `<polygon points="0,0 -8,-3.5 -8,3.5" transform="translate(${x} ${y}) rotate(${angle})" fill="${this._FIG_INK}"/>`;
},
_figPlane({ xmin, xmax, ymin, ymax, label }, draw) {
const u = 24;
const m = 18;
const X = (x) => m + (x - xmin) * u;
const Y = (y) => m + (ymax - y) * u;
const drawn = draw(X, Y);
const box = (x, y, text, size, anchor, em = 0.62) => { const w = text.length * size * em, l = x - (anchor === 'end' ? w : anchor === 'start' ? 0 : w / 2); return [l, y - size * 0.75, l + w, y]; };
const names = [...drawn.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"([^>]*)>([\s\S]*?)<\/text>/g)].map((t) => box(+t[1], +t[2], t[4].replace(/<[^>]*>/g, ''), parseFloat((/font-size="([\d.]+)/.exec(t[3]) || [0, 13])[1]), (/text-anchor="(\w+)/.exec(t[3]) || [0, 'start'])[1], 0.75));
const free = (b) => !names.some((n) => b[0] < n[2] + 1 && n[0] < b[2] + 1 && b[1] < n[3] + 1 && n[1] < b[3] + 1);
const mark = (text, here, there) => { const [x, y, anchor] = free(box(here[0], here[1], text, 12, here[2])) || !free(box(there[0], there[1], text, 12, there[2])) ? here : there; return this._figT(x, y, text, { size: 12, anchor }); };
let s = '';
for (let x = xmin; x <= xmax; x++) s += this._figL(X(x), Y(ymin), X(x), Y(ymax), this._FIG_GRID);
for (let y = ymin; y <= ymax; y++) s += this._figL(X(xmin), Y(y), X(xmax), Y(y), this._FIG_GRID);
s += this._figL(X(xmin), Y(0), X(xmax) + 10, Y(0), this._FIG_INK, 1.5) + this._figTip(X(xmax) + 12, Y(0), 0);
s += this._figL(X(0), Y(ymin), X(0), Y(ymax) - 10, this._FIG_INK, 1.5) + this._figTip(X(0), Y(ymax) - 12, -90);
for (let x = xmin; x <= xmax; x++) if (x) s += mark(this._figNum(x), [X(x), Y(0) + 14.5, 'middle'], [X(x), Y(0) - 6, 'middle']);
for (let y = ymin; y <= ymax; y++) if (y) s += mark(this._figNum(y), [X(0) - 5, Y(y) + 4, 'end'], [X(0) + 6, Y(y) + 4, 'start']);
s += mark('0', [X(0) - 4, Y(0) + 14.5, 'end'], [X(0) + 5, Y(0) + 14.5, 'start']);
s += drawn;
return this._figWrap((xmax - xmin) * u + 2 * m, (ymax - ymin) * u + 2 * m, s, label, 330);
},
_figParab(a, al, be, marks = [], line = null) {
const f = (x) => a * (x - al) * (x - al) + be;
const xmin = Math.min(-1, al - 4);
const xmax = Math.max(1, al + 4);
const ys = [0, be, ...marks.map((p) => p[1])];
let ymin = Math.min(-1, ...ys.map((y) => y - 1));
let ymax = Math.max(1, ...ys.map((y) => y + 1));
if (a > 0) ymax = Math.max(ymax, be + Math.min(6, 4 * a));
else ymin = Math.min(ymin, be - Math.min(6, -4 * a));
const r = (v) => Math.round(v * 100) / 100;
const label = `Parabole passant par les points (${al} ; ${be}), (${al - 1} ; ${f(al - 1)}) et (${al + 1} ; ${f(al + 1)})`
+ `${marks.length ? `. Points marqués : ${marks.map(([x, y, n]) => `${n ? n + ' ' : ''}(${x} ; ${y})`).join(', ')}` : ''}`
+ `${line ? `. Droite en pointillés passant par les points (0 ; ${line[1]}) et (1 ; ${line[0] + line[1]})` : ''}.`;
return this._figPlane({ xmin, xmax, ymin, ymax, label }, (X, Y) => {
const lim = a > 0 ? ymax : ymin;
const h = Math.sqrt((lim - be) / a);
const x1 = Math.max(xmin, al - h);
const x2 = Math.min(xmax, al + h);
const cx = (x1 + x2) / 2;
const cy = f(x1) + 2 * a * (x1 - al) * (cx - x1);
let s = `<path d="M ${r(X(x1))} ${r(Y(f(x1)))} Q ${r(X(cx))} ${r(Y(cy))} ${r(X(x2))} ${r(Y(f(x2)))}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`;
if (line) {
const [m, p] = line;
let u1 = xmin;
let u2 = xmax;
if (m !== 0) {
const ua = (ymin - p) / m;
const ub = (ymax - p) / m;
u1 = Math.max(xmin, Math.min(ua, ub));
u2 = Math.min(xmax, Math.max(ua, ub));
}
s += `<line x1="${r(X(u1))}" y1="${r(Y(m * u1 + p))}" x2="${r(X(u2))}" y2="${r(Y(m * u2 + p))}" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>`;
}
marks.forEach(([x, y, n]) => {
s += `<circle cx="${X(x)}" cy="${Y(y)}" r="3.4" fill="${this._FIG_INK}"/>`;
if (n) s += this._figT(X(x) + (x >= al ? 9 : -9), Y(y) + (a > 0 ? 16 : -8), n, { size: 13, weight: 700, anchor: x >= al ? 'start' : 'end' });
});
return s;
});
},
_Tx(q, ans, instruction, accepted, answerType) {
q.exactAnswer = Array.isArray(ans) ? `(${ans.join(';')})` : String(ans);
if (instruction) q.exactInstruction = instruction;
if (accepted && accepted.length) q.acceptedAnswers = accepted;
if (answerType) q.exactAnswerType = answerType;
return q;
}
});
['randInt', 'randNonZero', 'randChoice', 'shuffleArray', 'pickDistinct', 'gcd', 'lcm', 'frac', 'simplifyFrac',
'dec', 'decText', 'isDecimal', 'formatSign', 'paren', 'poly', 'polyX', 'polyPlain', 'coefStr', 'pow', 'numValue',
'normOption', 'makeMcq', 'makeExact'].forEach((name) => {
window.MathsLyceeGenerators[name] = function (...args) {
return window.MathsGenUtils[name](...args);
};
});
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_VAL: 'Saisir le nombre, sans unité (virgule décimale si besoin).',
_int(x) {
const [i, d] = this.dec(x, 2).split('{,}');
const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
return d ? `${g}{,}${d}` : g;
},
_r(x) { return Math.round(x * 1e6) / 1e6; },
_g4X(ch, tier, nOld) {
const names = ((this._G4X || {})[ch] || {})[tier];
if (!names || !names.length || !window.MathsLyceeGenerators || !window.MathsLyceeGenerators._figParab) return null;
if (nOld > 0 && Math.random() >= names.length / (names.length + nOld)) return null;
return this[this.randChoice(names)](ch, tier);
},
_g4L() { return window.MathsLyceeGenerators; },
_g4p(v) { return v < 0 ? `(${this.dec(v, 4)})` : this.dec(v, 4); },
_g4d(ans, list) { return list.filter((o, i) => o !== ans && list.indexOf(o) === i).slice(0, 3); }
});
window.MathsPremiereVoiesGenerators = window.MathsPremiereVoiesGenerators || {};
window.MathsPremiereVoiesGenerators._G4X = Object.assign({
}, window.MathsPremiereVoiesGenerators._G4X);
['randInt', 'randNonZero', 'randChoice', 'shuffleArray', 'pickDistinct', 'gcd', 'lcm', 'frac', 'simplifyFrac',
'dec', 'decText', 'isDecimal', 'formatSign', 'paren', 'poly', 'polyX', 'polyPlain', 'coefStr', 'pow', 'numValue',
'normOption', 'makeMcq', 'makeExact'].forEach((name) => {
window.MathsPremiereVoiesGenerators[name] = function (...args) {
return window.MathsGenUtils[name](...args);
};
});
['_xa', '_Tx', '_xIv', '_xeq', '_xdev', '_xd', '_xtab', '_XDEV', '_XDROITE'].forEach((name) => {
Object.defineProperty(window.MathsPremiereVoiesGenerators, name, {
configurable: true,
get() {
const L = window.MathsLyceeGenerators;
const v = L ? L[name] : undefined;
return typeof v === 'function' ? v.bind(L) : v;
}
});
});
(window.MathsCommuns = window.MathsCommuns || {})["1techno"] = "0bdfab";
