// Fichier généré par scripts/build_chapters.js d'après js/atelier.js, js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js, js/familles/N1.js, js/familles/N2.js, js/familles/N2bis.js, js/familles/N3.js, js/familles/N4.js, js/familles/N5.js, js/familles/G0.js, js/familles/G1.js, js/familles/G2.js, js/familles/G2bis.js, js/familles/G3.js, js/familles/G4.js, js/familles/G5.js, js/familles/G6.js, js/familles/G7.js, js/familles/Org1.js, js/familles/Org2.js, js/familles/Org3.js, js/familles/Org4.js, js/familles/Algo.js, js/familles/3T1.js : ne pas modifier.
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
buildSvgPill(x, y, text, isUnknown = false) {
if (text === null || text === undefined || text === '') return '';
const str = String(text);
const charWidth = 7.5;
const width = Math.max(30, str.length * charWidth + 14);
const height = 22;
const rx = Math.round(x - width / 2);
const ry = Math.round(y - height / 2);
const bg = isUnknown ? '#fee2e2' : 'var(--bg-surface, #ffffff)';
const border = isUnknown ? '#ef4444' : 'var(--border-color, #94a3b8)';
const textColor = isUnknown ? '#dc2626' : 'var(--text-main, #0f172a)';
const fontWeight = isUnknown ? '700' : '600';
const strokeW = isUnknown ? '1.8' : '1';
return `<g class="geo-pill">
      <rect x="${rx}" y="${ry}" width="${width}" height="${height}" rx="5" fill="${bg}" stroke="${border}" stroke-width="${strokeW}" />
      <text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="${fontWeight}" fill="${textColor}">${str}</text>
    </g>`;
},
_h3b_mk(o) {
const q = Object.assign({ type: 'exact' }, o);
if (q.type === 'mcq') {
const good = q.options[0];
q.options = this.shuffle(q.options);
q.correctIndex = q.options.indexOf(good);
q.answer = good;
} else {
q.answer = String(q.answer);
}
return q;
},
_h3b_pick(fams) {
const list = fams.map(f => (Array.isArray(f) ? f : [f, 1]));
const tot = list.reduce((s, f) => s + f[1], 0);
let r = Math.random() * tot;
for (const [fn, wt] of list) { r -= wt; if (r < 0) return fn(); }
return list[list.length - 1][0]();
},
_h3b_fautes(juste, liste) {
const val = (x) => { const [n, d] = String(x).replace(',', '.').split('/'); return d ? n / d : +n; }, vus = [val(juste)];
return liste.filter(([x]) => {
const v = val(x);
if (!(v >= 0) || !Number.isFinite(v) || Math.abs(v * 1e4 - Math.round(v * 1e4)) > 1e-6 && typeof x === 'number' || vus.some((y) => Math.abs(y - v) < 1e-6)) return false;
vus.push(v); return true;
}).map(([x, m]) => ({ a: typeof x === 'number' ? this.formatDecimal(x, { text: true }) : x, m }));
},
_h3b_num(x, d = 2) {
return String(+(+x).toFixed(d));
},
_h3b_edge(x, d) {
const y = Math.abs(x) * Math.pow(10, d); return Math.abs(y - Math.floor(y) - 0.5) < 0.03;
},
_h3b_f(x, d = 2) {
return this.formatDecimal(+(+x).toFixed(d));
},
_h3b_ft(x, d = 2) {
return this.formatDecimal(+(+x).toFixed(d), { text: true });
},
_h3b_fixLegacy(q, hint2, h1map) {
if (!q) return q;
if (h1map) { for (const [re, h] of h1map) if (re.test(q.title || '')) { q.hint1 = h; break; } }
if (!q.hint2 || !String(q.hint2).trim() || q.hint2 === q.hint1) q.hint2 = hint2;
if (typeof q.title === 'string') q.title = q.title.replace(/^Défi Seconde\s*:\s*/, 'Défi : ');
return q;
},
_h3b_svg(w, h, inner, maxw) {
return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
`<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:${maxw || w}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
`${inner}\n</svg>\n</div>\n\n`;
},
_h3b_ln(a, b, o = {}) {
const r = v => Math.round(v * 10) / 10;
return `<line x1="${r(a.x)}" y1="${r(a.y)}" x2="${r(b.x)}" y2="${r(b.y)}" stroke="${o.c || 'var(--text-main, #334155)'}" stroke-width="${o.w || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linecap="round" />`;
},
_h3b_tx(x, y, s, o = {}) {
const r = v => Math.round(v * 10) / 10;
return `<text x="${r(x)}" y="${r(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.fs || 14}" font-weight="${o.fw || 700}" fill="${o.c || 'var(--text-main, #0f172a)'}"${o.it ? ' font-style="italic"' : ''}>${s}</text>`;
},
_h3b_dot(p, o = {}) {
const r = v => Math.round(v * 10) / 10;
return `<circle cx="${r(p.x)}" cy="${r(p.y)}" r="${o.r || 3}" fill="${o.c || 'var(--primary, #2563eb)'}" />`;
},
_h3b_pg(pts, o = {}) {
const r = v => Math.round(v * 10) / 10;
return `<polygon points="${pts.map(p => `${r(p.x)},${r(p.y)}`).join(' ')}" fill="${o.fill || 'rgba(59, 130, 246, 0.06)'}" stroke="${o.c || 'var(--text-main, #334155)'}" stroke-width="${o.w || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linejoin="round" />`;
},
_h3b_lbl(p, from, s, o = {}) {
let dx = p.x - from.x, dy = p.y - from.y; const n = Math.hypot(dx, dy) || 1;
const d = o.d || 13; dx /= n; dy /= n;
return this._h3b_tx(p.x + d * dx, p.y + d * dy + 5, s, o);
},
_h3b_arc(V, A, B, o = {}) {
const a1 = Math.atan2(A.y - V.y, A.x - V.x); const a2 = Math.atan2(B.y - V.y, B.x - V.x);
let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
const r0 = o.r || 16; const n = o.n || 1; const c = o.c || '#e11d48'; const rd = v => Math.round(v * 10) / 10;
let s = '';
for (let i = 0; i < n; i++) {
const r = r0 + 4 * i;
const p1 = { x: V.x + r * Math.cos(a1), y: V.y + r * Math.sin(a1) };
const p2 = { x: V.x + r * Math.cos(a1 + d), y: V.y + r * Math.sin(a1 + d) };
s += `<path d="M ${rd(p1.x)} ${rd(p1.y)} A ${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${rd(p2.x)} ${rd(p2.y)}" fill="none" stroke="${c}" stroke-width="1.8" />`;
}
if (o.label) {
const m = a1 + d / 2; const rr = r0 + 4 * n + 12;
s += this._h3b_tx(V.x + rr * Math.cos(m), V.y + rr * Math.sin(m) + 4, o.label, { fs: 11, c });
}
return s;
},
_h3b_ra(V, A, B, s = 11) {
const u = (P) => { const dx = P.x - V.x, dy = P.y - V.y, n = Math.hypot(dx, dy) || 1; return { x: dx / n, y: dy / n }; };
const ua = u(A), ub = u(B); const rd = v => Math.round(v * 10) / 10;
const p1 = { x: V.x + s * ua.x, y: V.y + s * ua.y }, p3 = { x: V.x + s * ub.x, y: V.y + s * ub.y };
const p2 = { x: p1.x + s * ub.x, y: p1.y + s * ub.y };
return `<path d="M ${rd(p1.x)} ${rd(p1.y)} L ${rd(p2.x)} ${rd(p2.y)} L ${rd(p3.x)} ${rd(p3.y)}" fill="rgba(37, 99, 235, 0.15)" stroke="var(--primary, #2563eb)" stroke-width="1.6" />`;
},
_h3b_side(P, Q, G, text, unk) {
const m = { x: (P.x + Q.x) / 2, y: (P.y + Q.y) / 2 };
let dx = m.x - G.x, dy = m.y - G.y; const n = Math.hypot(dx, dy) || 1;
return this.buildSvgPill(Math.round(m.x + 15 * dx / n), Math.round(m.y + 13 * dy / n), text, !!unk);
},
_h3b_triFig(P, labels, o = {}) {
const G = { x: (P[0].x + P[1].x + P[2].x) / 3, y: (P[0].y + P[1].y + P[2].y) / 3 };
let s = this._h3b_pg(P, { fill: o.fill });
if (o.right !== undefined) { const i = o.right; s += this._h3b_ra(P[i], P[(i + 1) % 3], P[(i + 2) % 3]); }
for (const a of (o.arcs || [])) s += this._h3b_arc(P[a.i], P[(a.i + 1) % 3], P[(a.i + 2) % 3], a);
for (let i = 0; i < 3; i++) s += this._h3b_lbl(P[i], G, labels[i], { d: 12 });
for (const k of Object.keys(o.sides || {})) {
const i = +k[0], j = +k[1];
s += this._h3b_side(P[i], P[j], G, o.sides[k], o.unk === k);
}
return s;
},
_h3b_fit(pts, w, h, pad = 30) {
const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
const sc = Math.min((w - 2 * pad) / ((x1 - x0) || 1), (h - 2 * pad) / ((y1 - y0) || 1));
const ox = (w - sc * (x1 - x0)) / 2, oy = (h - sc * (y1 - y0)) / 2;
return (x, y) => ({ x: ox + sc * (x - x0), y: h - (oy + sc * (y - y0)) });
},
_h3b_names3() {
const groups = ['ABC', 'DEF', 'EFG', 'IJK', 'KLM', 'MNP', 'RST', 'UVW', 'PQR', 'HIJ'];
return this.shuffle(this.randChoice(groups).split(''));
},
_h3b_triples(maxC = 60, half = true) {
const prim = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
const out = [];
for (const p of prim) for (const k of (half ? [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10] : [1, 2, 3, 4, 5, 6, 8, 10])) {
if (p[2] * k <= maxC) out.push(p.map(v => +(v * k).toFixed(2)));
}
return out;
},
_h3a_run(chap, tier, mastery, table) {
const t = this.resolveTier(tier);
const list = table[t] || table[1];
let total = 0;
for (const f of list) total += Array.isArray(f) ? f[0] : 1;
let r = Math.random() * total;
let name = Array.isArray(list[0]) ? list[0][1] : list[0];
for (const f of list) {
const w = Array.isArray(f) ? f[0] : 1;
if (r < w) { name = Array.isArray(f) ? f[1] : f; break; }
r -= w;
}
const q = name === 'L' ? this._h3a_legacy(chap, t, mastery) : this['_h3a_' + chap + '_' + name](t);
q.chapterId = chap;
q.tier = t;
if (!q.type) q.type = 'exact';
return q;
},
_h3a_legacy(chap, t, mastery) {
const q = this['_h3a_orig' + chap](t, mastery);
if (chap === 'N2bis' && q.type === 'mcq' && Array.isArray(q.options) && q.correctIndex !== undefined) {
q.type = 'exact';
q.answer = String(q.options[q.correctIndex]).replace(/\$|\s+/g, '');
q.answerType = 'factorisation';
delete q.options; delete q.choices; delete q.correctIndex; delete q.explanations;
}
if (q.type === 'mcq' && t >= 3 && Array.isArray(q.options) && q.correctIndex !== undefined) {
const num = this._h3a_numFromTex(q.options[q.correctIndex]);
if (num !== null) {
q.type = 'exact';
q.answer = num;
delete q.options; delete q.choices; delete q.correctIndex; delete q.explanations;
q.placeholder = /\//.test(num) ? 'Ex : 7/6' : 'Ex : 12';
}
}
q.hint2 = q.h2 || this._h3a_course(chap, `${q.title || ''} ${q.statement || ''}`);
delete q.h2;
return this._h3a_legacyFix(chap, t, q);
},
_h3a_numFromTex(s) {
const t = String(s).replace(/\$/g, '').replace(/\\[dt]?frac/g, '\\frac').replace(/\s+/g, '').replace(/\{,\}/g, '.');
let m = /^(-?)\\frac\{(\d+)\}\{(\d+)\}$/.exec(t);
if (m) return `${m[1]}${m[2]}/${m[3]}`;
m = /^-?\d+(\.\d+)?$/.exec(t);
if (m) return t;
return null;
},
_h3a_course(chap, txt) {
const R = {
N1: [
[/divis|inverse|÷|\\div/i, "Rappel : diviser par une fraction non nulle, c'est multiplier par son inverse : $\\dfrac{a}{b} \\div \\dfrac{c}{d} = \\dfrac{a}{b} \\times \\dfrac{d}{c}$."],
[/étages/i, "Rappel : une fraction « à étages » se calcule en simplifiant séparément le numérateur et le dénominateur, puis en multipliant le numérateur par l'inverse du dénominateur."],
[/priorit|parenth/i, "Rappel des priorités : d'abord les calculs entre parenthèses, puis les multiplications et divisions, enfin les additions et soustractions (de gauche à droite)."],
[/Multiplication|Produit|×|\\times/i, "Rappel : $\\dfrac{a}{b} \\times \\dfrac{c}{d} = \\dfrac{a \\times c}{b \\times d}$ ; simplifie avant de multiplier quand c'est possible."],
[/./, "Rappel : pour additionner ou soustraire deux fractions, on les écrit avec le même dénominateur, puis on additionne (ou soustrait) les numérateurs : $\\dfrac{a}{d} + \\dfrac{b}{d} = \\dfrac{a + b}{d}$."]
],
N2: [
[/(Défi|carrés).*\^2|Différence de deux carrés/i, "Rappel : un carré s'écrit comme un produit, $(a + b)^2 = (a + b)(a + b)$, que l'on développe par double distributivité. Un signe « $-$ » devant une parenthèse change tous les signes à l'intérieur."],
[/somme par une différence/i, "Rappel : $(a - b)(a + b) = a^2 - b^2$, car les deux termes croisés s'annulent."],
[/carré/i, "Rappel : un carré s'écrit comme un produit, $(a + b)^2 = (a + b)(a + b)$, que l'on développe par double distributivité."],
[/identit/i, "Rappel : $(a - b)(a + b) = a^2 - b^2$ ; un carré s'écrit comme un produit, $(a + b)^2 = (a + b)(a + b)$, que l'on développe par double distributivité."],
[/Double/i, "Rappel (double distributivité) : $(a + b)(c + d) = ac + ad + bc + bd$."],
[/valeur/i, "Rappel : pour calculer une expression pour une valeur de $x$, on remplace chaque $x$ par cette valeur (entre parenthèses si elle est négative) et on respecte les priorités."],
[/./, "Rappel : $k(a + b) = ka + kb$ ; un signe « $-$ » devant une parenthèse change le signe de chaque terme quand on la supprime."]
],
N2bis: [
[/commun issu|commun parenth/i, "Rappel : $k \\times a + k \\times b = k(a + b)$, même quand le facteur commun $k$ est une parenthèse, et $k^2 = k \\times k$. Écris le facteur commun une fois, puis ce qui reste de chaque terme entre crochets."],
[/carr/i, "Rappel : $a^2 - b^2 = (a - b)(a + b)$. Repère ce qui est élevé au carré : $a$ et $b$ peuvent être des nombres, des monômes ou des parenthèses."],
[/./, "Rappel : factoriser, c'est transformer une somme en produit : $ka + kb = k(a + b)$. Le facteur commun peut être un nombre, une lettre ou les deux."]
],
N3: [
[/scientifique|Brevet/i, "Rappel : la notation scientifique d'un nombre positif est $a \\times 10^n$ avec $1 \\leq a < 10$ et $n$ entier relatif."],
[/préfixe/i, "Rappel des préfixes : giga $= 10^9$, méga $= 10^6$, kilo $= 10^3$, milli $= 10^{-3}$, micro $= 10^{-6}$, nano $= 10^{-9}$."],
[/./, "Rappel : $a^n$ est le produit de $n$ facteurs égaux à $a$, et $a^{-n} = \\dfrac{1}{a^n}$ (pour $a \\neq 0$). Écris les facteurs et compte-les : un produit les met bout à bout, un quotient en simplifie."]
],
N4: [
[/produit nul|factoris/i, "Rappel : un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul : $A \\times B = 0 \\iff A = 0$ ou $B = 0$."],
[/x\^2|carré/i, "Rappel : si $a > 0$, l'équation $x^2 = a$ a deux solutions $\\sqrt{a}$ et $-\\sqrt{a}$ ; si $a = 0$, une seule solution $0$ ; si $a < 0$, aucune solution."],
[/./, "Rappel : on ne change pas les solutions d'une équation en ajoutant (ou soustrayant) un même nombre aux deux membres, ni en les multipliant (ou divisant) par un même nombre non nul."]
],
N5: [
[/irréductible/i, "Un facteur premier présent en haut et en bas se simplifie : on divise les deux nombres par lui. Compte les répétitions : $2^3$, c'est trois facteurs $2$."],
[/dalle/i, "Divise chaque dimension par le côté d'une dalle. Multiplie ensuite le nombre de rangées par le nombre de dalles d'une rangée."],
[/premier|composé/i, "Rappel : un nombre premier est un entier qui a exactement deux diviseurs : 1 et lui-même (1 n'est donc pas premier)."],
[/divisible|critère/i, "Rappel des critères : divisible par 2 si le chiffre des unités est pair ; par 5 s'il finit par 0 ou 5 ; par 10 s'il finit par 0 ; par 3 (ou 9) si la somme des chiffres est divisible par 3 (ou 9) ; par 4 si ses deux derniers chiffres forment un multiple de 4."],
[/décomposition|irréductible/i, "Rappel : tout entier supérieur ou égal à 2 se décompose de façon unique en produit de facteurs premiers ; pour rendre une fraction irréductible, on supprime les facteurs premiers communs."],
[/./, "Rappel : pour répartir sans reste deux quantités en groupes identiques, le nombre de groupes doit être un diviseur commun des deux quantités ; le plus grand possible est leur plus grand diviseur commun."]
],
Org1: [
[/antécédent/i, "Rappel : un antécédent de $b$ par $f$ est un nombre $x$ tel que $f(x) = b$. Graphiquement, on part de $b$ sur l'axe des ordonnées."],
[/intersection/i, "Rappel : les abscisses des points d'intersection des courbes de $f$ et $g$ sont les solutions de l'équation $f(x) = g(x)$."],
[/nombre manquant/i, "Rappel : dire que $f(x_0) = y_0$, c'est dire qu'en remplaçant $x$ par $x_0$ dans la formule, on obtient $y_0$."],
[/./, "Rappel : l'image de $x$ par $f$ est le nombre $f(x)$ ; on l'obtient en remplaçant $x$ par sa valeur dans la formule (ou en lisant l'ordonnée du point d'abscisse $x$)."]
],
Org2: [
[/médiane/i, "Rappel : la médiane partage la série ordonnée en deux groupes de même effectif. Effectif $N$ impair : valeur de rang $\\dfrac{N + 1}{2}$ ; $N$ pair : moyenne des valeurs de rangs $\\dfrac{N}{2}$ et $\\dfrac{N}{2} + 1$."],
[/étendue/i, "Rappel : étendue = plus grande valeur $-$ plus petite valeur."],
[/./, "Rappel : moyenne pondérée $= \\dfrac{\\text{somme des produits valeur} \\times \\text{coefficient}}{\\text{somme des coefficients}}$."]
],
Org3: [
[/coefficient|variation/i, "Rappel : pour $f(x) = ax + b$, le coefficient directeur est $a = \\dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$ ; si $a > 0$ la droite « monte », si $a < 0$ elle « descend »."],
[/ordonnée/i, "Rappel : l'ordonnée à l'origine $b$ est l'ordonnée du point d'intersection de la droite avec l'axe des ordonnées : $b = f(0)$."],
[/./, "Rappel : une fonction linéaire s'écrit $f(x) = ax$ (situation de proportionnalité) ; une fonction affine s'écrit $f(x) = ax + b$."]
],
Org4: [
[/remise/i, "Rappel : on range les issues dans un tableau à double entrée (diagonale barrée si le tirage est sans remise) ; les cases étant équiprobables, $P = \\dfrac{\\text{nombre de cases favorables}}{\\text{nombre total de cases}}$."],
[/contraire/i, "Rappel : $P(\\overline{A}) = 1 - P(A)$."],
[/./, "Rappel : dans une situation d'équiprobabilité, $P(A) = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre total d'issues}}$."]
],
Algo: [
[/tant que|while/i, "Rappel : une boucle « tant que » répète son bloc tant que la condition est vraie ; la condition est testée avant chaque passage."],
[/si |condition/i, "Rappel : dans « si … alors … sinon … », on teste la condition avec la valeur actuelle de la variable, puis on n'exécute qu'une seule des deux branches."],
[/inverse|départ/i, "Rappel : pour remonter un programme de calcul, on part du résultat et on applique les opérations inverses dans l'ordre inverse (ou on résout une équation)."],
[/./, "Rappel : une variable ne contient qu'une valeur à la fois ; chaque instruction « mettre » remplace l'ancienne valeur. Exécute le script ligne par ligne en notant les valeurs dans un tableau."]
]
};
const list = R[chap] || [[/./, '']];
for (const [re, txt2] of list) if (re.test(txt)) return txt2;
return list[list.length - 1][1];
},
_h3a_mcq(q, correct, wrongs, max = 4) {
const seen = new Set([String(correct).replace(/\s+/g, '')]);
const opts = [correct];
for (const w of wrongs) {
const k = String(w).replace(/\s+/g, '');
if (!seen.has(k) && opts.length < max) { seen.add(k); opts.push(w); }
}
const sh = this.shuffle(opts);
q.type = 'mcq';
q.options = sh;
q.correctIndex = sh.indexOf(correct);
q.answer = correct;
return q;
},
_h3a_p(n) {
const s = this.formatDecimal(n);
return n < 0 ? `(${s})` : s;
},
_h3a_fr(n, d) {
const [a, b] = this.simplifyFraction(n, d);
if (b === 1) return `${a}`;
return `${a < 0 ? '-' : ''}\\dfrac{${Math.abs(a)}}{${b}}`;
},
_h3a_svgWrap(W, H, inner, maxW = 340) {
return `\n<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">` +
`<svg class="geo-svg-figure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="max-width:${Math.min(W, maxW)}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">` +
inner + `</svg></div>\n\n`;
},
_h3a_factors(n) {
const f = [];
let m = Math.abs(n);
for (let p = 2; p * p <= m; p++) while (m % p === 0) { f.push(p); m /= p; }
if (m > 1) f.push(m);
return f;
},
_h3a_legacyFix(chap, t, q) {
const title = q.title || '';
if (chap === 'N3' && /Préfixes/.test(title)) {
q.hint1 = "Demande-toi d'abord si ce préfixe désigne un multiple (plus grand que l'unité) ou une fraction de l'unité : l'exposant sera positif ou négatif.";
q.hint2 = "Rappel : les préfixes usuels vont de trois en trois puissances de 10 : kilo = mille, méga = million, giga = milliard ; milli = millième, micro = millionième, nano = milliardième.";
}
if (chap === 'N3' && /combinés|Puissance de puissance et quotient|Puissances imbriquées/.test(title)) {
q.hint1 = /imbriquées|Puissance de puissance/.test(title)
? "Procède par étapes : d'abord la puissance de puissance, ensuite le produit éventuel au numérateur, enfin le quotient. Attention aux exposants négatifs."
: "Compte les facteurs $10$ : un exposant négatif place les facteurs de l'autre côté de la fraction ($10^{-3} = \\dfrac{1}{10^{3}}$). Simplifie ensuite les facteurs communs au numérateur et au dénominateur.";
}
if (chap === 'N4') {
const H = [
[/\$x \+ a = b\$/, "Pour isoler $x$, soustrais aux deux membres le nombre qui est ajouté à $x$."],
[/\$x - a = b\$/, "Pour isoler $x$, ajoute aux deux membres le nombre qui est soustrait à $x$."],
[/\$a - x = b\$/, "Soustrais d'abord aux deux membres le nombre écrit devant $-x$ pour isoler $-x$, puis passe à l'opposé."],
[/\$ax \+ c = b\$/, "Isole d'abord le terme en $x$ en soustrayant le terme constant aux deux membres, puis divise par le coefficient de $x$."],
[/\$ax - c = b\$/, "Isole d'abord le terme en $x$ en ajoutant aux deux membres le nombre soustrait, puis divise par le coefficient de $x$."],
[/\$c - ax = b\$/, "Soustrais d'abord aux deux membres le nombre seul du membre de gauche, puis divise par le coefficient de $x$ (attention : il est négatif)."],
[/quotient/, "Isole d'abord le quotient en soustrayant le terme constant aux deux membres, puis multiplie les deux membres par le dénominateur."],
[/\(ax - b\)\(x \+ c\)/, "Écris les deux équations du premier degré obtenues en annulant chaque facteur, puis résous chacune d'elles."],
[/terme en \$x\$ négatif/, "Regroupe les termes en $x$ dans un membre et les nombres dans l'autre, en ajoutant ou soustrayant le même terme aux deux membres."]
];
for (const [re, h] of H) if (re.test(title)) { q.hint1 = h; break; }
}
if (chap === 'Org2') {
if (/Rétro-calcul/.test(title)) q.hint1 = "Calcule le total des coefficients (examen final compris), puis le total de points nécessaire pour atteindre la moyenne visée ; la note de l'examen doit combler la différence avec les points déjà obtenus.";
else if (/médiane \(effectif pair\)/.test(title)) q.hint1 = "L'effectif est pair : repère les deux valeurs situées au milieu de la série rangée, puis calcule leur moyenne.";
else if (/médiane \(effectif impair\)/.test(title)) q.hint1 = "L'effectif est impair : repère la valeur située exactement au milieu de la série rangée (autant de valeurs avant qu'après).";
}
if (chap === 'Org4') {
const H = [
[/SANS remise \(Même couleur\)/, "Imagine le tableau à double entrée des boules numérotées (1er tirage en ligne, 2e tirage en colonne) : une boule ne sort pas deux fois, donc la diagonale est barrée. Compte les cases « deux rouges » et les cases « deux vertes », puis divise par le nombre de cases non barrées."],
[/SANS remise \(Couleurs différentes\)/, "Imagine le tableau à double entrée des boules numérotées, diagonale barrée (une boule ne sort pas deux fois). Compte les cases « rouge puis verte » et les cases « verte puis rouge », puis divise par le nombre de cases non barrées."],
[/SANS remise/, "Imagine le tableau à double entrée des boules numérotées, diagonale barrée (une boule ne sort pas deux fois). Compte les cases « deux rouges », puis divise par le nombre de cases non barrées."],
[/deux couleurs différentes/, "Avec remise, toutes les cases du tableau à double entrée des billes numérotées sont possibles. Compte les cases « rouge puis verte » et les cases « verte puis rouge », puis divise par le nombre total de cases."],
[/avec remise/, "Avec remise, toutes les cases du tableau à double entrée des billes numérotées (une ligne et une colonne par bille) sont possibles. Compte les cases qui conviennent, puis divise par le nombre total de cases."],
[/contraire/, "Calcule d'abord la probabilité de l'événement « tirer une boule gagnante », puis déduis celle de son contraire."],
[/tirage dans une urne/, "Compte les boules de la couleur demandée, puis le nombre total de boules : chaque boule a la même chance d'être tirée."],
[/événement simple/, "Écris la liste des faces du dé qui réalisent l'événement (attention à « inférieur ou égal » / « strictement »), puis compare au nombre total de faces."],
[/Probabilit/, "Compte les issues favorables à l'événement, puis le nombre total d'issues possibles (toutes équiprobables), et forme le quotient avant de le simplifier."]
];
for (const [re, h] of H) if (re.test(title)) { q.hint1 = h; break; }
}
const MAP = {
N1: [
[/Addition de fractions \(même/, "Les deux fractions ont déjà le même dénominateur : garde-le et additionne seulement les numérateurs, puis simplifie si possible."],
[/Soustraction de fractions \(même/, "Les deux fractions ont déjà le même dénominateur : garde-le et soustrais seulement les numérateurs, puis simplifie si possible."],
[/Soustraction avec dénominateurs multiples/, "L'un des dénominateurs est un multiple de l'autre : transforme la fraction qui a le plus petit dénominateur pour obtenir le même dénominateur que l'autre."],
[/Addition avec dénominateurs multiples/, "L'un des dénominateurs est un multiple de l'autre : c'est lui le dénominateur commun. Transforme l'autre fraction, puis additionne les numérateurs."],
[/Division de fractions/, "Remplace la division par une multiplication par l'inverse de la seconde fraction, puis simplifie avant de multiplier."],
[/parenthèses prioritaires/, "Commence par le calcul entre parenthèses (mise au même dénominateur), puis effectue la multiplication et simplifie."],
[/Priorité de la multiplication/, "La multiplication est prioritaire : calcule d'abord le produit des deux dernières fractions, puis fais l'addition en mettant au même dénominateur."]
],
Org1: [
[/Calcul d'image par une fonction affine/, "Remplace $x$ par le nombre donné dans la formule, puis calcule en commençant par la multiplication."],
[/Image d'un nombre négatif/, "Le nombre de départ est négatif : écris-le entre parenthèses à la place de $x$ et applique la règle des signes pour le produit avant d'ajouter."],
[/Image par une fonction linéaire/, "Pour une fonction linéaire $g$, définie par $g(x) = ax$, l'image d'un nombre s'obtient en le multipliant par le coefficient $a$."],
[/nombre manquant/, "Remplace $x$ et $f(x)$ par les valeurs connues : tu obtiens une équation d'inconnue $b$, qu'il reste à résoudre."],
[/Point d'une représentation/, "L'abscisse du point est connue : remplace $x$ par cette valeur (entre parenthèses si elle est négative) et calcule le carré avant le produit."],
[/intersection/, "Au point d'intersection, les deux fonctions prennent la même valeur : écris l'équation $f(x) = g(x)$ et résous-la."]
],
Org3: [
[/Image par une fonction affine/, "Remplace $x$ par le nombre donné (entre parenthèses s'il est négatif) : effectue d'abord la multiplication, puis l'addition."],
[/Image par une fonction linéaire/, "Remplace $x$ par le nombre donné dans $f(x) = ax$ : il suffit de le multiplier par le coefficient."],
[/Antécédent par une fonction linéaire/, "Chercher un antécédent, c'est résoudre $f(x) = $ (valeur donnée) : ici, il suffit de diviser par le coefficient."],
[/Antécédent par une fonction affine/, "Résous l'équation $f(x) = $ (valeur donnée) : soustrais d'abord le terme constant aux deux membres, puis divise par le coefficient de $x$."],
[/Calcul du coefficient directeur/, "Utilise les coordonnées des deux points : différence des ordonnées divisée par la différence des abscisses, en gardant le même ordre."],
[/Déterminer l'ordonnée à l'origine/, "Le point donné appartient à la droite : remplace ses coordonnées dans $f(x) = ax + b$ (avec la valeur connue de $a$), puis isole $b$."]
],
Algo: [
[/Programme de calcul Scratch \(Cycle 4\)/, "Applique les instructions du script dans l'ordre au nombre choisi, en notant le résultat après chaque bloc."],
[/Boucle de répétition/, "Compte combien de fois le bloc « ajouter » est exécuté et ce qu'il ajoute à chaque passage, sans oublier la valeur de départ de la variable."],
[/Si \/ Alors \/ Sinon/, "Teste d'abord la condition avec la valeur de départ de la variable : une seule des deux branches est exécutée."],
[/avec relatifs/, "Applique les blocs dans l'ordre au nombre choisi : attention aux règles de signes lors de la soustraction et de la multiplication."],
[/Boucle et calcul de puissances/, "Note la valeur de $x$ après chaque passage dans la boucle : à chaque tour, elle est multipliée par le même nombre."],
[/Égalité de deux programmes/, "Écris l'expression obtenue par chaque programme à partir d'un nombre $x$, puis cherche $x$ pour que les deux expressions soient égales."]
],
N5: [
[/Fraction irréductible via décomposition/, "Décompose le numérateur et le dénominateur en produits de facteurs premiers, puis supprime les facteurs premiers communs."],
[/Pavage/, "Combien de dalles tiennent dans la longueur du rectangle ? Et dans la largeur ?"]
]
};
for (const [re, h] of (MAP[chap] || [])) if (re.test(title)) { q.hint1 = h; break; }
return q;
}
});
(window.MathsCommuns = window.MathsCommuns || {})["3eme"] = "4f615e";
