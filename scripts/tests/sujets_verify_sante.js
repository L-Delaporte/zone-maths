#!/usr/bin/env node
/**
 * Recalcul indépendant des épreuves blanches de santé (js/data/sujets/sante.js) : node scripts/tests/sujets_verify_sante.js
 *
 * Questions à propositions multiples : chaque nombre annoncé est relu dans le texte de la proposition, puis comparé à une valeur
 * recalculée ici à partir des données de l'énoncé. La vérité obtenue doit être celle du corrigé, pour chacune des cinq propositions.
 * Un nombre est accepté s'il est l'arrondi de la valeur exacte au dernier chiffre écrit ; une proposition fausse doit s'en écarter
 * d'au moins 3 % (sinon elle serait ambiguë). Les propositions de cours, sans calcul, sont déclarées par cours(true ou false).
 * Questions rédigées : résultats recalculés, puis recherchés dans le corrigé. Code de sortie 0 si vert.
 * --details : affiche chaque nombre annoncé à côté de la valeur exacte.
 */
'use strict';
const { loadSujets } = require('../sujets_pages.js');

let controles = 0, numeriques = 0, deCours = 0;
const defauts = [];
const vrai = (nom, ok) => { controles++; if (!ok) defauts.push(nom); };
const proche = (nom, a, b, tol = 1e-9) => vrai(`${nom} : ${a} au lieu de ${b}`, Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)));

// « $5\ \%$ » relu « $5$ % », comme dans la source
const sujets = Object.fromEntries(JSON.parse(JSON.stringify(loadSujets()), (k, v) => (typeof v === 'string' ? v.replace(/\\ \\%\$/g, '$ %') : v)).map((s) => [s.id, s]));
const IDS = ['sante-blanche-1', 'sante-blanche-2', 'pass-blanche-1', 'pass-blanche-2'];
for (const id of IDS) if (!sujets[id]) { console.error(`sujet absent : ${id}`); process.exit(1); }

// ------------------------------------------------------------------ outils
const der = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const simpson = (f, a, b, n = 4000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let k = 1; k < n; k++) s += f(a + k * h) * (k % 2 ? 4 : 2); return s * h / 3; };
const binom = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c; };
const loiB = (n, p, k) => binom(n, k) * p ** k * (1 - p) ** (n - k);
const cumul = (n, p, a, b) => { let s = 0; for (let k = a; k <= b; k++) s += loiB(n, p, k); return s; };
const Phi = (x) => 0.5 + simpson((t) => Math.exp(-t * t / 2) / Math.sqrt(2 * Math.PI), 0, x, 2000);
const dicho = (f, a, b) => { for (let k = 0; k < 200; k++) { const m = (a + b) / 2; if ((f(a) < 0) === (f(m) < 0)) a = m; else b = m; } return a; };
const moy = (t) => t.reduce((a, b) => a + b, 0) / t.length;
const varP = (t) => moy(t.map((x) => (x - moy(t)) ** 2));
const cov = (t, u) => moy(t.map((x, i) => (x - moy(t)) * (u[i] - moy(u))));
const L2 = Math.log(2);

/** Nombres écrits dans un texte, avec l'unité de leur dernier chiffre : 0{,}05 ; 3\,000 ; 2{,}5 \times 10^{13} ; \dfrac{1}{6}. */
function nombres(texte) {
  const t = texte.replace(/\\,(?=\d{3})/g, '').replace(/\{,\}/g, '.').replace(/(\d),(\d)/g, '$1.$2');
  const out = [];
  const re = /\\d?frac\{(-?[\d.]+)\}\{([\d.]+)\}|(-?\d+(?:\.\d+)?)(?: \\times 10\^\{(-?\d+)\})?(?:\^\{(-?\d+)\})?/g;
  for (const m of t.matchAll(re)) {
    if (m[1]) { out.push({ v: +m[1] / +m[2], u: 1e-9 }); continue; }
    const dec = (m[3].split('.')[1] || '').length, k = 10 ** +(m[4] || 0);
    let v = +m[3] * k, u = 10 ** -dec * k;
    if (m[5]) { v = v ** +m[5]; u = Math.abs(v) * 1e-9; }
    out.push({ v, u });
  }
  return out;
}

/** Questions à propositions d'un sujet : { numéro: { A: { texte, juste, motif } … } }. */
function lire(s) {
  const Q = {};
  for (const p of s.parties) {
    const decoupe = (t) => { const o = {}; let n = 0; for (const bloc of t.split(/\n(?=\*\*(?:\d{1,2}\.|[A-E]\.))/)) { const q = bloc.match(/^\*\*(\d{1,2})\./), l = bloc.match(/^\*\*([A-E])\.( Juste\.| Fausse\.)?\*\* /); if (q) { n = +q[1]; o[n] = { tete: bloc }; } else if (l && n) o[n][l[1]] = { texte: bloc.slice(l[0].length), verdict: l[2] }; } return o; };
    const e = decoupe(p.enonce), c = decoupe(p.corrige);
    for (const [n, q] of Object.entries(e)) {
      if (!q.A) continue;
      Q[n] = { enonce: q.tete, bareme: p.bareme.find((b) => b.startsWith(`Question ${n} : `)) };
      const annonce = ((c[n].tete.match(/justes? : \*\*([A-E, ]+)\*\*/) || [])[1] || '').split(', ').join('');
      for (const l of 'ABCDE') {
        vrai(`${s.id}, question ${n} : proposition ${l} absente`, q[l] && c[n][l] && c[n][l].verdict);
        const juste = c[n][l].verdict === ' Juste.';
        vrai(`${s.id}, question ${n}${l} : la liste annoncée (${annonce}) contredit la justification`, annonce.includes(l) === juste);
        Q[n][l] = { texte: q[l].texte.split('\n')[0], juste, motif: c[n][l].texte };
      }
      vrai(`${s.id}, question ${n} : aucune proposition juste`, annonce.length > 0);
      vrai(`${s.id}, question ${n} : barème`, (Q[n].bareme.split(' : ')[1].match(/cochées? (?:sont|est) (.*)$/) || [])[1].replace(/ et |, /g, '') === annonce);
    }
  }
  return Q;
}

/** Une proposition chiffrée : (nombres du texte, outils) => vrai ou faux. */
let ici = '';
const eq = (n, exact) => {
  if (!n) { defauts.push(`${ici} : nombre introuvable dans la proposition`); return false; }
  const ok = Math.abs(n.v - exact) <= (n.v ? n.u * 0.5001 : 0) + 1e-9 * Math.abs(exact); // « 0 » se lit comme une valeur exacte
  if (process.argv.includes('--details')) console.log(`${ici} : annoncé ${n.v}, exact ${+exact.toPrecision(6)}, ${ok ? 'juste' : 'FAUX'}`);
  if (!ok && Math.abs(n.v - exact) < 0.03 * Math.abs(exact)) defauts.push(`${ici} : proposition fausse mais trop proche de la valeur exacte (${n.v} et ${exact})`);
  return ok;
};
const cours = (v) => ({ cours: v });
const tout = (...x) => x.every(Boolean);

function verifier(id, table) {
  const Q = lire(sujets[id]);
  vrai(`${id} : questions vérifiées ${Object.keys(table)} / questions du sujet ${Object.keys(Q)}`, Object.keys(table).join() === Object.keys(Q).join());
  const combien = {};
  for (const [n, t] of Object.entries(table)) {
    let justes = 0;
    vrai(`${id}, question ${n} : cinq vérifications`, t.length === 5);
    t.forEach((f, i) => {
      const l = 'ABCDE'[i], p = Q[n][l]; ici = `${id}, question ${n}${l}`;
      let v;
      if (typeof f === 'function') { v = f(nombres(p.texte), p.texte); numeriques++; } else { v = f.cours; deCours++; }
      vrai(`${ici} : recalcul ${v ? 'juste' : 'faux'}, corrigé ${p.juste ? 'juste' : 'faux'} — ${p.texte.slice(0, 90)}`, !!v === p.juste);
      if (p.juste) justes++;
    });
    combien[justes] = (combien[justes] || 0) + 1;
  }
  return combien;
}
const enonce = (id, ...textes) => { const t = sujets[id].parties.map((p) => p.enonce).join('\n'); for (const x of textes) vrai(`${id} : donnée « ${x} » introuvable dans l'énoncé`, t.includes(x)); };
const corrige = (id, ...textes) => { const t = sujets[id].parties.map((p) => p.corrige).join('\n'); for (const x of textes) vrai(`${id} : « ${x} » introuvable dans le corrigé`, t.includes(x)); };

// ------------------------------------------------------------------ barèmes et numérotation
for (const id of IDS) {
  const s = sujets[id]; let q = 0;
  for (const p of s.parties) {
    const lignes = p.bareme.filter((b) => /^Question /.test(b));
    let total = 0;
    for (const b of lignes) {
      const m = b.match(/^Question (\d+) : (\d+(?:,\d+)?) points?/); q++;
      vrai(`${id} : barème de la question ${q}`, m && +m[1] === q);
      total += +m[2].replace(',', '.');
      // Détail d'une question rédigée : « dont 0,5 pour a), 1 pour b) »
      const detail = [...b.matchAll(/(\d+(?:,\d+)?) pour [a-d]\)/g)].map((x) => +x[1].replace(',', '.'));
      if (detail.length) proche(`${id}, question ${q} : détail du barème`, detail.reduce((a, c) => a + c, 0), +m[2].replace(',', '.'));
      if (/dont 0,5 par sous-question/.test(b)) { const e = p.enonce.split(`**${q}.`)[1].split(/\n\*\*\d+\./)[0]; proche(`${id}, question ${q} : 0,5 par sous-question`, 0.5 * (e.match(/(?:^|\n|\*\* ?)(?:\*\*)?[a-d]\)\*\*/g) || []).length, +m[2].replace(',', '.')); }
    }
    proche(`${id}, ${p.titre} : total`, total, p.points);
    const nums = (t) => [...t.matchAll(/^\*\*(\d+)\./gm)].map((m) => +m[1]).join();
    vrai(`${id}, ${p.titre} : mêmes questions dans l'énoncé et le corrigé`, nums(p.enonce) === nums(p.corrige) && +nums(p.enonce).split(',').pop() === q);
  }
  vrai(`${id} : nombre de questions`, id.startsWith('pass') ? q === 20 : q >= 12);
}

const repartition = {};

// =================================================================== prépa santé, sujet 1
{
  const id = 'sante-blanche-1';
  enonce(id, '$60$ kg : $15$ mg par kg et par prise, $4$ prises', '$10$ mg de X par mL', '$30$ min, avec un perfuseur qui délivre $20$ gouttes', '$50$ g/L', '$200$ mL d\'une solution fille à $2$ g/L', 'C(t) = 10\\,t\\,e^{-0{,}5t}', '$2$ % d\'une population', '$90$ % des malades et négatif chez $95$ %', 'chez $10$ % des patients. On traite $10$ patients');
  // 1 et 2
  proche('1a', 15 * 60, 900); proche('1a jour', 4 * 900 / 1000, 3.6); proche('1b', 900 / 10, 90); proche('1c mL/h', 90 / 0.5, 180); proche('1c gouttes', 90 * 20 / 30, 60);
  proche('2a', 200 / (50 / 2), 8); proche('2a, masse', 8 * 50, 200 * 2); proche('2b', 2 / 10 * 1000, 200); proche('2c', 50 / 10, 5);
  corrige(id, '= 900$ mg', '$3{,}6$ g', '= 90$ mL', '= 180$ mL/h', '= 60$ gouttes', '= 8$ mL', '$200$ µg/mL', 'à $5$ %');
  // 5 à 7
  const C = (t) => 10 * t * Math.exp(-t / 2);
  for (let t = 0; t <= 30; t += 0.21) {
    proche('5a', der(C, t), 5 * (2 - t) * Math.exp(-t / 2), 1e-6);
    vrai('5b : variations', t < 1.99 ? C(t + 0.005) > C(t) : t <= 2.01 || C(t + 0.005) < C(t));
    proche('5b : forme 20 x exp(-x)', C(t), 20 * (t / 2) * Math.exp(-t / 2));
    proche('7a', der((x) => -20 * (x + 2) * Math.exp(-x / 2), t), C(t), 1e-6);
  }
  vrai('5b : limite', C(200) < 1e-30); proche('5c', C(2), 20 / Math.E); vrai('5c : arrondi avec les valeurs données', Math.abs(C(2) - 7.4) < 0.05 && Math.abs(20 * 0.37 - 7.4) < 1e-9);
  const s1 = dicho((t) => C(t) - 5, 0, 2), s2 = dicho((t) => 5 - C(t), 2, 20);
  vrai(`6b : solutions ${s1} et ${s2}`, Math.abs(s1 - 0.7) < 0.05 && Math.abs(s2 - 4.3) < 0.05 && Math.abs(s2 - s1 - 3.5) < 0.25);
  const aire = simpson(C, 0, 8); proche('7b', aire, 40 - 200 * Math.exp(-4), 1e-8); vrai('7b : arrondi', Math.round(aire) === 36 && Math.round(40 - 200 * 0.018) === 36);
  // 10 et 12
  const T = 0.02 * 0.9 + 0.98 * 0.05; proche('10b', T, 0.067); proche('10c', 0.018 / T, 18 / 67); vrai('10c : arrondi', Math.abs(18 / 67 - 0.27) < 0.005);
  vrai('12b', Math.abs(1 - 0.9 ** 10 - 0.65) < 0.005 && Math.abs(cumul(10, 0.1, 0, 1) - 0.74) < 0.005 && Math.abs(0.9 ** 9 - 0.39) < 0.005 && Math.abs(0.9 ** 10 - 0.35) < 0.005);
  vrai('12c', 1 - 0.9 ** 44 >= 0.99 && 1 - 0.9 ** 43 < 0.99 && Math.abs(Math.log(0.01) + 4.61) < 0.005 && Math.abs(Math.log(0.9) + 0.105) < 0.0005);
  corrige(id, '= 0{,}067.', '\\dfrac{18}{67} \\approx 0{,}27', '= 0{,}65$', '= 0{,}74$', '$44$ patients', '= 36{,}4$', '$0{,}7$ et $4{,}3$');
  const gr = 4.5e6, k = L2 / 3, ph = (c) => -Math.log10(c);
  repartition[id] = verifier(id, {
    3: [cours(1e-3 ** 3 * 1e3 === 1e-6 || Math.abs(1e-9 * 1e3 - 1e-6) < 1e-18), (n) => eq(n[0], gr * 1e6), (n) => tout(n[0].v === 5) && eq(n[1], gr * 5e3), (n) => eq(n[n.length - 1], gr * 7e-6), (n) => eq(n[0], gr * 90 / 1e9 * 100)],
    4: [(n) => eq(n[2], (1 - 0.8 * 0.7) * 100), (n) => eq(n[2], (1 - 0.8 * 0.7) * 100), (n) => eq(n[2], (1 / 0.8 - 1) * 100), (n) => Math.abs((1 - n[0].v / 100) * (1 - n[1].v / 100) - 0.8 * 0.7) < 1e-12, (n) => eq(n[2], n[1].v / 0.56)],
    8: [(n) => eq(n[0], k), (n) => eq(n[3], 16 * Math.exp(-k * n[0].v)), (n) => 16 * Math.exp(-k * n[0].v) < 1e-6, () => [0, 0.7, 3, 11, 25].every((t) => Math.abs(16 * Math.exp(-k * t) - 16 * 2 ** (-t / 3)) < 1e-12), (n) => eq(n[1], -der((t) => 16 * Math.exp(-k * t), 0))],
    9: [(n) => eq(n[1], ph(1e-4 / n[0].v)), (n) => eq(n[n.length - 1], ph(2e-4)), (n) => eq(n[0], 10 ** -4), (n) => Math.abs(10 ** -n[0].v / 1e-4 - 2) < 1e-9, (n) => eq(n[n.length - 1], ph((1e-4 + 1e-2) / 2))],
    11: [(n) => Math.abs((n[0].v / 100 * 0.9) / (n[0].v / 100 * 0.9 + (1 - n[0].v / 100) * 0.05) - 18 / 67) < 1e-3, (n) => eq(n[1], n[0].v * 0.98 * 0.05), (n) => eq(n[0], 0.018 / T * 100), (n) => eq(n[0], 0.002 / (1 - T) * 100), (n) => 0.931 / (1 - T) * 100 > n[0].v],
    13: [(n) => eq(n[0], 20), (n) => eq(n[0], Math.sqrt(100 * 0.2 * 0.8)), () => Math.abs(loiB(100, 0.2, 0) / 0.8 ** 100 - 1) < 1e-9, () => 0.2 ** 100 / loiB(100, 0.2, 0) > 0.5, (n) => { let m = 0, a = 0; for (let p = 0; p <= 1000; p++) { const v = 100 * p / 1000 * (1 - p / 1000); if (v > m) { m = v; a = p / 1000; } } return a === n[1].v; }]
  });
  corrige(id, '2{,}25 \\times 10^{10}', '5{,}05 \\times 10^{-3}'); vrai('9E', Math.abs(ph(5.05e-3) - 2.3) < 0.05); vrai('8E', Math.abs(16 * k - 3.7) < 0.05); vrai('11A', Math.abs(0.18 / 0.22 - 0.82) < 0.005);
}

// =================================================================== prépa santé, sujet 2
{
  const id = 'sante-blanche-2';
  enonce(id, 'contient $2$ g', '$20$ mL de solution', '$18$ kg doit recevoir $50$ mg de Z par kg et par jour, en $3$ prises', 'complétée à $60$ mL, puis perfusé en $40$ min', '$u_0 = 40$', 'élimine $40$ %', 'ajoute $40$ mg', '12\\left(e^{-0{,}2t} - e^{-t}\\right)', '$30$ % des personnes', '$20$ % des personnes exposées et chez $5$ %', '$0{,}85$. On vaccine $8$ personnes');
  proche('1a', 2000 / 20, 100); proche('1b', 50 * 18 / 3, 300); proche('1c', 60 / (40 / 60), 90); proche('1d', 1000 * 3 / 50, 60);
  let u = 40; for (let n = 0; n < 40; n++) { proche(`4b, n = ${n}`, u, 100 - 60 * 0.6 ** n); vrai('4d', (u > 95) === (n >= 5)); if (n === 1) proche('4a', u, 64); if (n === 2) proche('4a', u, 78.4); if (n === 4) vrai('4d u4', Math.abs(u - 92.2) < 0.05); if (n === 5) vrai('4d u5', Math.abs(u - 95.3) < 0.05); u = 0.6 * u + 40; }
  vrai('4d : seuil', Math.abs(-Math.log(12) / Math.log(0.6) - 4.86) < 0.005);
  const C = (t) => 12 * (Math.exp(-0.2 * t) - Math.exp(-t)), H = (t) => -60 * Math.exp(-0.2 * t) + 12 * Math.exp(-t), tm = Math.log(5) / 0.8;
  for (let t = 0; t < 40; t += 0.37) { proche('7a', der(C, t), 12 * (Math.exp(-t) - 0.2 * Math.exp(-0.2 * t)), 1e-6); proche('8a', der(H, t), C(t), 1e-6); vrai('7b : maximum', C(t) <= C(tm) + 1e-12); vrai('7b : équivalence', (der(C, t) >= 0) === (Math.exp(-0.8 * t) >= 0.2)); }
  vrai('7c', Math.abs(tm - 2.01) < 0.005 && Math.round(tm * 60) === 121 && Math.abs(C(tm) - 6.4) < 0.05); proche('7d', der(C, 0), 9.6, 1e-6);
  const a24 = simpson(C, 0, 24); proche('8b', a24, H(24) - H(0), 1e-8); vrai('8b : arrondis', Math.abs(a24 - 47.5) < 0.05 && Math.abs(a24 / 24 - 1.98) < 0.005 && Math.abs(47.5 / 24 - 1.98) < 0.005); proche('8c', simpson(C, 0, 200, 40000), 48, 1e-6);
  const M = 0.3 * 0.2 + 0.7 * 0.05; proche('9a', M, 0.095); vrai('9a', Math.abs(0.06 / M - 0.63) < 0.005); vrai('9b', Math.abs(0.06 - 0.3 * M) > 0.01);
  vrai('10', Math.abs(Math.sqrt(8 * 0.85 * 0.15) - 1.01) < 0.005 && Math.abs(loiB(8, 0.85, 8) - 0.27) < 0.005 && Math.abs(loiB(8, 0.85, 7) - 0.385) < 0.0005 && Math.abs(cumul(8, 0.85, 7, 8) - 0.66) < 0.005);
  corrige(id, '= 100$ mg/mL', '= 3$ mL', '= 90$ mL/h', '= 60$ kg', '= 78{,}4$', 'jour $5$', '6{,}4$ mg/L', '= 9{,}6$', '47{,}5$ mg·h/L', '1{,}98$ mg/L', '$48$ mg·h/L', '= 0{,}095$', '\\approx 0{,}63$', '= 6{,}8$', '\\approx 1{,}01$', '\\approx 0{,}27$', '\\approx 0{,}66$');
  const N = (t) => 500 * 2 ** (t / 0.5), lnC = (t) => 3 - 0.2 * t;
  const pts = [[0, 3], [2, 2.6], [4, 2.2], [6, 1.8]]; for (const [t, y] of pts) proche('6 : points alignés', lnC(t), y);
  const A = [60, 70, 76, 84, 100], B = [62, 72, 80, 88, 96], S = [4, 6, 6, 8, 11];
  // La figure place bien les quartiles aux abscisses 30 + 6 (v - 55)
  const fig = sujets[id].parties[3].enonce.match(/<svg[\s\S]*?<\/svg>/)[0]; for (const v of [...A, ...B]) vrai(`11 : figure, valeur ${v}`, fig.includes(`x1="${30 + 6 * (v - 55)}"`));
  vrai('11 : description de la figure', fig.includes('minimum 60, premier quartile 70, médiane 76, troisième quartile 84, maximum 100') && fig.includes('minimum 62, premier quartile 72, médiane 80, troisième quartile 88, maximum 96'));
  repartition[id] = verifier(id, {
    2: [(n) => eq(n[2], 500 * n[1].v / (n[0].v * 60)), (n) => eq(n[0], 5 * 500 / 100), (n) => eq(n[0], 50 / 180), (n) => eq(n[2], n[0].v * n[1].v / 5), (n) => eq(n[2], 5 * n[0].v / n[1].v)],
    3: [(n) => eq(n[0], ((600 / 400) ** (1 / 5) - 1) * 100), (n) => eq(n[0], 50), (n) => eq(n[1], 600 * (1 - n[0].v / 100)), (n) => eq(n.filter((x) => x.v < 2000)[0], 600 * 600 / 400), (n) => eq(n[n.length - 1], 600 / 400 * 100)],
    5: [() => Math.abs(500 * Math.exp(2 * L2 * 0.5) - 1000) < 1e-9 && Math.abs(500 * Math.exp(2 * L2 * 3) - N(3)) < 1e-6, (n) => eq(n[1], N(n[0].v)), (n) => eq(n[1], N(n[0].v)), () => [0, 1, 2.3].every((t) => Math.abs(der(N, t) / N(t) - 2 * L2) < 1e-4), (n) => eq(n[0], dicho((t) => N(t) - 1e6, 0, 20))],
    6: [(n) => eq(n[0], Math.exp(lnC(0))), (n) => Math.abs(Math.exp(lnC(0)) - Math.exp(lnC(1)) - n[0].v) < 0.05, (n) => eq(n[0], dicho((t) => lnC(0) - lnC(t) - L2, 0, 50)), (n) => eq(n[1], Math.exp(lnC(n[0].v))), (n) => eq(n[1], Math.exp(lnC(n[0].v)))],
    11: [() => A[4] - A[0] > B[4] - B[0], () => A[3] - A[1] === B[3] - B[1], cours(false), (n) => n[0].v === B[2], (n) => n[0].v === A[3]],
    12: [(n) => eq(n[0], moy(S)), (n) => eq(n[0], S[2]), (n) => eq(n[0], varP(S)), (n) => eq(n[1], varP(S.map((x) => 10 * x)) / varP(S)), (n) => eq(n[1], Math.sqrt(varP(S.map((x) => x + 2))) - Math.sqrt(varP(S)))]
  });
  vrai('2A', Math.round(500 * 20 / 240) === 42); vrai('3A', Math.abs(1.5 ** 0.2 - 1.084) < 0.0005); vrai('6', Math.abs(Math.exp(3) - 20.1) < 0.05 && Math.abs(1 - Math.exp(-0.2) - 0.18) < 0.005 && Math.abs(Math.exp(1.8) - 6) < 0.06);
}

// =================================================================== PASS, sujet 1
{
  const id = 'pass-blanche-1';
  enonce(id, '| Effectif | $4$ | $8$ | $12$ | $8$ | $4$ | $4$ |', '| Durée (jours) | $2$ | $3$ | $4$ | $5$ | $6$ | $9$ |', '| Test positif | $160$ | $80$ | $240$ |', '| Test négatif | $40$ | $720$ | $760$ |', '$120$ patients du groupe traité et $100$ patients du groupe témoin', '| Exposés | $30$ | $970$ | $1\\,000$ |', '| Non exposés | $20$ | $1\\,980$ | $2\\,000$ |', '$2$ ; $4^{+}$ ; $6$ ; $6$ ; $9^{+}$ ; $12$ ; $15^{+}$ ; $18$ ; $24^{+}$ ; $24^{+}$', '$400$ mg', '$34{,}6$ mg·h/L', 'R_0 = 80$ mg/h', 'V = 20$ L', 'Cl = 4$ L/h');
  const S = [[2, 4], [3, 8], [4, 12], [5, 8], [6, 4], [9, 4]].flatMap(([v, n]) => Array(n).fill(v)), q = (p) => S[Math.ceil(p * S.length) - 1];
  vrai('document 1 : effectif', S.length === 40);
  // Nuage : les 40 points dessinés ont exactement les paramètres annoncés
  const svgs = sujets[id].parties.flatMap((p) => p.enonce.match(/<svg[\s\S]*?<\/svg>/g) || []);
  const P = [...svgs[0].matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => [25 + (m[1] - 48) / 5.6, 90 + (200 - m[2]) / 2]), X = P.map((p) => p[0]), Y = P.map((p) => p[1]);
  vrai('nuage : 40 points', P.length === 40); proche('nuage, moyenne x', moy(X), 50, 1e-3); proche('nuage, moyenne y', moy(Y), 130, 1e-3); proche('nuage, s_x', Math.sqrt(varP(X)), 10, 3e-3); proche('nuage, s_y', Math.sqrt(varP(Y)), 15, 3e-3); proche('nuage, covariance', cov(X, Y), 90, 5e-3);
  vrai(`nuage : âges de ${Math.min(...X).toFixed(1)} à ${Math.max(...X).toFixed(1)}, pressions de ${Math.min(...Y).toFixed(1)} à ${Math.max(...Y).toFixed(1)}`, Math.min(...X) > 27 && Math.max(...X) < 74 && Math.min(...Y) > 91 && Math.max(...Y) < 178);
  { const r = 0.6, t = r * Math.sqrt(38 / (1 - r * r)); vrai('document 2 : p < 0,001', t > 3.57); }
  const r = 90 / 150, a = 90 / 100, b = 130 - a * 50;
  const Se = 160 / 200, Sp = 720 / 800, vpp = (p) => p * Se / (p * Se + (1 - p) * (1 - Sp)), vpn = (p) => (1 - p) * Sp / ((1 - p) * Sp + p * (1 - Se));
  const pois = (k) => Math.exp(-3) * 3 ** k / [1, 1, 2, 6, 24, 120][k];
  const es = Math.sqrt(0.6 * 0.4 / 200), z = 0.1 / Math.sqrt(0.55 * 0.45 * 2 / 200), pv = 2 * (1 - Phi(z));
  vrai('document 4 : p = 0,04', Math.abs(pv - 0.04) < 0.005);
  const chi = (T) => { const L = T.map((l) => l.reduce((x, y) => x + y)), K = T[0].map((_, j) => T.reduce((x, l) => x + l[j], 0)), n = L.reduce((x, y) => x + y); let s = 0; T.forEach((l, i) => l.forEach((o, j) => { const e = L[i] * K[j] / n; s += (o - e) ** 2 / e; })); return s; };
  // Kaplan-Meier recalculé à partir des durées du document
  const D = [[2, 1], [4, 0], [6, 1], [6, 1], [9, 0], [12, 1], [15, 0], [18, 1], [24, 0], [24, 0]];
  const KM = (t) => { let s = 1; for (const d of [...new Set(D.filter((x) => x[1]).map((x) => x[0]))]) if (d <= t) s *= 1 - D.filter((x) => x[0] === d && x[1]).length / D.filter((x) => x[0] >= d).length; return s; };
  proche('KM 24', KM(24), 0.36);
  const fk = svgs[1], pl = fk.match(/<polyline points="([^"]+)"/)[1].split(' ').map((p) => p.split(',').map(Number)).map(([x, y]) => [(x - 44) / 11.6, (184 - y) / 160]);
  for (let i = 1; i < pl.length; i += 2) { proche(`figure de survie, palier ${i}`, pl[i][1], KM(pl[i][0] - 0.5), 2e-3); proche(`figure de survie, début du palier ${i}`, pl[i - 1][1], pl[i][1]); }
  for (const [t, n] of [[0, 10], [6, 8], [12, 5], [18, 3], [24, 2]]) vrai(`patients à risque à ${t} mois`, D.filter((x) => x[0] >= t).length === n);
  // Risque relatif et son intervalle
  const RR = (30 / 1000) / (20 / 2000), seL = Math.sqrt(1 / 30 - 1 / 1000 + 1 / 20 - 1 / 2000), OR = (30 * 1980) / (970 * 20);
  vrai('document 6 : intervalle', Math.abs(RR * Math.exp(-1.96 * seL) - 1.7) < 0.05 && Math.abs(RR * Math.exp(1.96 * seL) - 5.3) < 0.05);
  const Q = ({ dP = 1, r = 1, L = 1 }) => Math.PI * dP * r ** 4 / (8 * L);
  let pire = 0; for (const e of [-0.002, 0.002]) for (const f of [-0.001, 0.001]) pire = Math.max(pire, Math.abs(Q({ dP: 1 + e, r: 1 + f }) / Q({}) - 1)); // incertitudes dix fois plus petites : premier ordre
  const perf = (V = 20, R0 = 80, Cl = 4) => { const k = Cl / V, plat = R0 / Cl; return { C: (t) => plat * (1 - Math.exp(-k * t)), plat, demi: L2 / k }; }, pf = perf();
  { let c = 0; const h = 1e-3; for (let t = 0; t < 10; t += h) c += h * (80 / 20 - 4 / 20 * (c + h / 2 * (4 - 0.2 * c))); vrai('19 : solution par Euler amélioré', Math.abs(c - pf.C(10)) < 1e-2); }
  // Graphique semi-logarithmique : points relus sur la figure
  const pt = [...svgs[2].matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => [(m[1] - 46) / 17.6, 0.5 * 10 ** ((196 - m[2]) / 114)]);
  vrai('20 : points de la figure', pt.length === 9 && pt.every(([t, c]) => Math.abs(c / (10 * 2 ** (-t / 4)) - 1) < 5e-3));
  const kk = L2 / 4, V = 400 / 10, Cl = kk * V, auc = simpson((t) => 10 * Math.exp(-kk * t), 0, 200, 20000); vrai('20 : aire', Math.abs(auc - 57.7) < 0.05);
  repartition[id] = verifier(id, {
    1: [(n) => eq(n[0], (S[19] + S[20]) / 2), (n) => eq(n[0], moy(S)), (n) => { const f = (v) => S.filter((x) => x === v).length; return n[0].v === [...new Set(S)].sort((x, y) => f(y) - f(x))[0]; }, (n) => eq(n[0], q(0.75) - q(0.25)), (n) => eq(n[0], S.filter((x) => x >= n[1].v).length / 40 * 100)],
    2: [(n) => eq(n[0], varP(S.map((x) => 24 * x)) / varP(S)), (n) => eq(n[0], moy(S.map((x) => x * x))), (n) => eq(n[0], varP(S)), (n) => eq(n[0], Math.sqrt(varP(S))), (n) => eq(n[0], Math.sqrt(varP(S)) / moy(S) * 100)],
    3: [(n) => eq(n[0], r), (n) => eq(n[0], a), (n) => Math.abs(a * n[0].v + b - n[1].v) < 1e-9, (n) => eq(n[1], a * n[0].v + b), (n) => eq(n[0], r * r * 100)],
    4: [cours(false), () => { const x = [-2, -1, 0, 1, 2], y = x.map((t) => t * t); return Math.abs(cov(x, y)) > 1e-12; }, cours(false), () => Math.abs(cov(X.map((x) => 12 * x), Y) / Math.sqrt(varP(X.map((x) => 12 * x)) * varP(Y)) - cov(X, Y) / Math.sqrt(varP(X) * varP(Y))) < 1e-12, (n) => Math.abs(n[0].v) < r - 1e-9],
    5: [(n) => eq(n[0], Sp * 100), (n) => eq(n[0], Se * 100), (n) => eq(n[0], 720 / 760 * 100), (n) => eq(n[0], 160 / 240 * 100), (n) => eq(n[0], Se / (1 - Sp))],
    6: [(n) => eq(n[0], vpp(0.01) * 100), () => vpn(0.01) < vpn(0.2), (n) => eq(n[0], vpp(0.01) * 100), cours(false), (n) => vpn(0.01) * 100 > n[0].v],
    7: [cours(true), (n) => eq(n[0], 3000 * 0.001) && [0, 1, 2, 3, 4, 5].every((k) => Math.abs(loiB(3000, 0.001, k) - pois(k)) < 1e-3), (n) => eq(n[0], pois(0) * 100), (n) => eq(n[0], 3), (n) => eq(n[0], (1 - pois(0)) * 100)],
    8: [(n) => eq(n[0], (Phi((n[2].v - 100) / 10) - Phi((n[1].v - 100) / 10)) * 100), (n) => eq(n[0], (Phi((n[2].v - 100) / 10) - Phi((n[1].v - 100) / 10)) * 100), (n) => n[1].v === 0, (n) => eq(n[0], (1 - Phi((n[1].v - 100) / 10)) * 100), (n) => eq(n[1], 10 / Math.sqrt(n[0].v))],
    9: [(n) => eq(n[0], es), (n) => eq(n[1], (0.6 - 1.96 * es) * 100) && eq(n[2], (0.6 + 1.96 * es) * 100), () => 2.58 < 1.96, cours(false), (n) => Math.abs(Math.sqrt(0.24 / n[0].v) - es / 2) < 1e-12],
    10: [cours(true), (n) => pv * 100 < n[0].v, (n) => eq(n[0], z), (n) => pv * 100 < n[0].v, (n) => eq(n[1], chi([[120, 80], [100, 100]])) && n[0].v === 1 && chi([[120, 80], [100, 100]]) > 3.84],
    11: [cours(false), cours(false), (n) => Math.abs(pv * 100 - n[0].v) < 0.5, cours(false), cours(false)],
    12: [(n) => eq(n[0], (120 * 100) / (80 * 100)), (n) => eq(n[0], (0.6 - 0.5) * 100), (n) => eq(n[0], 1 / (0.6 - 0.5)), cours(false), (n) => eq(n[0], (80 / 200) / (100 / 200))],
    13: [(n) => eq(n[1], KM(n[0].v)), () => KM(9) < KM(8.9), (n) => eq(n[1], KM(n[0].v)), (n) => KM(n[0].v) <= 0.5 && KM(n[0].v - 0.01) > 0.5, (n) => eq(n[1], KM(n[0].v))],
    14: [cours(false), cours(false), (n) => eq(n[0], (1 - 0.70) * 100), () => 0.94 < 1, cours(true)],
    15: [(n) => eq(n[0], RR), (n) => eq(n[0], 50 / 3000 * 100), () => 1.7 <= 1, (n) => eq(n[0], OR) && Math.abs(OR / RR - 1) < 0.05, cours(false)],
    16: [cours(true), cours(false), cours(true), cours(false), cours(true)],
    17: [(n) => eq(n[1], Q({}) / Q({ r: 1 / n[0].v })), (n) => Math.abs((Q({ r: 1 + n[0].v / 100 }) / Q({}) - 1) * 100 - n[1].v) < 0.1, () => Math.abs(der((L) => Q({ L }), 1.7) + Q({ L: 1.7 }) / 1.7) < 1e-6, (n) => eq(n[n.length - 1], Math.round(pire * 1000)), () => Math.abs(Q({ L: 2 }) - 2 * Q({})) < 1e-9],
    18: [cours(true), cours(true), cours(true), (n) => Math.abs(10 ** (n[0].v - n[1].v) - 2) < 0.01, (n) => eq(n[1], Math.log(n[0].v))],
    19: [() => Math.abs(perf(40).plat - 2 * pf.plat) < 1e-9, (n) => eq(n[0], pf.plat), () => Math.abs(perf(20, 160).demi - pf.demi / 2) < 1e-9, (n) => eq(n[0], pf.demi), (n) => eq(n[0], der(pf.C, 0))],
    20: [(n) => eq(n[0], V), (n) => eq(n[0], Cl), (n) => eq(n[1], 10 * Math.exp(-kk * n[0].v)), (n) => eq(n[0], 34.6 / auc), cours(true)]
  });
  corrige(id, '\\dfrac{948}{40} = 23{,}7', '\\dfrac{180}{40} = 4{,}5', '2{,}01^{2} \\approx 4{,}04', '\\approx 0{,}998$', '1{,}01^{4} \\approx 1{,}0406$');
  vrai('16E : quatre fois plus de patients', Math.abs((1 / 0.05) ** 2 / (1 / 0.1) ** 2 - 4) < 1e-9);
  vrai('valeurs données', Math.abs(Phi(1) - 0.841) < 6e-4 && Math.abs(Phi(1.96) - 0.975) < 6e-4 && Math.abs(Phi(2.58) - 0.995) < 6e-4 && Math.abs(Math.exp(-2) - 0.135) < 6e-4 && Math.abs(Math.exp(-3) - 0.05) < 6e-4 && Math.abs(2 * (1 - Phi(Math.sqrt(3.84))) - 0.05) < 1e-3);
}

// =================================================================== PASS, sujet 2
{
  const id = 'pass-blanche-2';
  enonce(id, '| Sensibilité | $0{,}95$ | $0{,}85$ | $0{,}60$ | $0{,}30$ |', '| Spécificité | $0{,}50$ | $0{,}80$ | $0{,}95$ | $0{,}99$ |', '$6$ femmes et $4$ hommes', '| Traité | $100$ | $128$ | $15$ |', '| Témoin | $100$ | $134$ | $15$ |', '| Réponse | $20$ | $30$ | $40$ | $90$ |', '| Exposés | $120$ | $80$ |', '| Non exposés | $80$ | $120$ |', '$200$ des $10\\,000$', '$98$ autres', '$8$ % des patients du groupe témoin et $6$ %', 'période de $6$ h', '$800$ MBq', 'm = 70 \\pm 1$', 't = 1{,}75 \\pm 0{,}01$', '$100$ mg d\'une molécule toutes les $8$ h', '$25$ L et sa clairance $2{,}5$ L/h', '| $y$ | $2$ | $3$ | $5$ | $4$ | $6$ |');
  const svgs = sujets[id].parties.flatMap((p) => p.enonce.match(/<svg[\s\S]*?<\/svg>/g) || []);
  const R = { 10: [0.95, 0.5], 20: [0.85, 0.8], 30: [0.6, 0.95], 40: [0.3, 0.99] }, J = (s) => R[s][0] + R[s][1] - 1;
  const roc = [[0, 0], ...[40, 30, 20, 10].map((s) => [1 - R[s][1], R[s][0]]), [1, 1]]; let auc = 0; for (let i = 1; i < roc.length; i++) auc += (roc[i][0] - roc[i - 1][0]) * (roc[i][1] + roc[i - 1][1]) / 2;
  const figR = [...svgs[0].matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => [(m[1] - 48) / 240, (256 - m[2]) / 240]); figR.forEach(([x, y], i) => { proche('ROC, x', x, roc[i + 1][0], 1e-3); proche('ROC, y', y, roc[i + 1][1], 1e-3); });
  const apres = (p, rv) => { const c = p / (1 - p) * rv; return c / (1 + c); }, rvp = 0.6 / 0.05, rvn = 0.4 / 0.95;
  // Tirages de trois patients, énumérés un à un (0 à 5 : femmes ; 6 à 9 : hommes)
  let groupes = 0, sansHomme = 0, deuxF = 0, ordre = 0; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) for (let k = 0; k < 10; k++) { if (i !== j && j !== k && i !== k) ordre++; if (i < j && j < k) { groupes++; const f = [i, j, k].filter((x) => x < 6).length; if (f === 3) sansHomme++; if (f === 2) deuxF++; } }
  const surv = (t) => Math.exp(-0.1 * t);
  const sp = (s) => Phi((s - 50) / 5), se = (s) => 1 - Phi((s - 65) / 5);
  const es = Math.sqrt(225 / 100 + 225 / 100), z = 6 / es;
  const T = [[20, 30, 40], [80, 70, 60]], E = T.map((l) => l.map(() => l.reduce((x, y) => x + y) / 3)), chi = T.flatMap((l, i) => l.map((o, j) => (o - E[i][j]) ** 2 / E[i][j])).reduce((x, y) => x + y);
  const OR = 120 * 120 / (80 * 80), seO = Math.sqrt(1 / 120 + 1 / 80 + 1 / 80 + 1 / 120); vrai('document 5 : intervalle', Math.abs(OR * Math.exp(-1.96 * seO) - 1.5) < 0.05 && Math.abs(OR * Math.exp(1.96 * seO) - 3.4) < 0.05);
  const HR = [[0.8, 0.65, 0.98], [0.9, 0.7, 1.15], [1.1, 0.85, 1.42], [0.6, 0.35, 1.03]], larg = HR.map(([, a, b]) => Math.log(b / a));
  HR.forEach(([h, a, b], i) => { vrai(`essai ${i + 1} : centré en échelle logarithmique`, Math.abs(Math.sqrt(a * b) / h - 1) < 0.02); const X = (x) => Math.round((190 + 125 * Math.log(x) / L2) * 10) / 10; vrai(`essai ${i + 1} : figure`, svgs[2].includes(`x1="${X(a)}" y1="${34 + 42 * i}" x2="${X(b)}"`)); });
  vrai('15B : largeurs', Math.abs(1.03 / 0.35 - 2.9) < 0.05 && [0, 1, 2].every((i) => Math.exp(larg[i]) < 1.7));
  const act = (t) => 800 * 2 ** (-t / 6), I = (m, t) => m / t ** 2, relM = 1 / 70 + 2 * 0.01 / 1.75, relQ = Math.hypot(1 / 70, 2 * 0.01 / 1.75);
  // Injections répétées, simulées dose par dose
  const simule = (dose, tau, n) => { const max = []; let c = 0; for (let i = 0; i < n; i++) { c += dose / 25; max.push(c); c *= Math.exp(-0.1 * tau); } return { max, min: c, moy: simpson((t) => max[n - 1] * Math.exp(-0.1 * t), 0, tau) / tau }; }, d8 = simule(100, 8, 60), d16 = simule(200, 16, 60);
  vrai('19 : figure', Math.abs(d8.max[59] - 7.26) < 0.01 && Math.abs(d8.min - 3.26) < 0.01);
  const figD = svgs[3].match(/<polyline points="([^"]+)"/)[1].split(' ').map((p) => p.split(',').map(Number)); proche('19 : figure, cinquième maximum', (190 - figD[4 * 10 + 1][1]) / 21, d8.max[4], 5e-3);
  const x = [1, 2, 3, 4, 5], y = [2, 3, 5, 4, 6], a = cov(x, y) / varP(x), b = moy(y) - a * moy(x), r = cov(x, y) / Math.sqrt(varP(x) * varP(y));
  repartition[id] = verifier(id, {
    1: [() => R[20][0] > R[10][0], (n) => eq(n[1], J(n[0].v)) && [10, 30, 40].every((s) => J(s) < J(20)), cours(false), (n) => eq(n[1], R[n[0].v][0] / (1 - R[n[0].v][1])), (n) => Math.abs((1 - R[n[0].v][0]) - 0.5) < 1e-9],
    2: [cours(true), (n) => eq(n[0], auc), (n) => [20, 30, 40].every((s) => R[s][0] < R[n[0].v][0]), cours(true), (n) => Math.abs(n[1].v - (1 - R[n[0].v][1])) < 1e-9 && Math.abs(n[2].v - R[n[0].v][0]) < 1e-9],
    3: [(n) => eq(n[0], apres(0.2, rvp) * 100), (n) => eq(n[0], apres(0.2, rvn) * 100), (n) => eq(n[0], 0.2 / 0.8), cours(false), (n) => apres(0.2, rvp * rvp) * 100 > n[0].v],
    4: [(n) => eq(n[0], groupes), (n) => eq(n[0], sansHomme / groupes), (n) => eq(n[0], 1 - sansHomme / groupes), (n) => eq(n[0], ordre), (n) => eq(n[0], deuxF / groupes)],
    5: [cours(false), (n) => 100 * 0.2 >= n[0].v && 100 * 0.8 >= n[1].v, (n) => eq(n[1], loiB(100, 0.2, 20)), (n) => eq(n[1], (2 * Phi(2) - 1) * 100), (n) => eq(n[0], Math.sqrt(100 * 0.2 * 0.8))],
    6: [(n) => eq(n[0], simpson((t) => surv(t), 0, 400, 40000)), (n) => eq(n[1], surv(n[0].v)), (n) => eq(n[0], dicho((t) => 0.5 - surv(t), 0, 100)), (n) => eq(n[0], Math.sqrt(simpson((t) => 2 * t * surv(t), 0, 400, 40000) - 100)), (n) => Math.abs(surv(n[0].v + n[1].v) / surv(n[0].v) - surv(n[1].v)) < 1e-12],
    7: [(n) => eq(n[0], Math.sqrt(9 + 16)), (n) => eq(n[0], 9 + 16), (n) => eq(n[n.length - 1], 4 * 9), (n) => n[0].v === 0, (n) => eq(n[1], 3 / Math.sqrt(n[0].v))],
    8: [(n) => eq(n[0], sp(58) * 100), (n) => eq(n[0], se(58) * 100), (n) => Math.abs(sp(n[0].v) - se(n[0].v)) < 1e-9, (n) => se(n[0].v) > se(58), (n) => eq(n[0], (1 - se(58)) * 100)],
    9: [(n) => eq(n[0], es), (n) => eq(n[0], 15 / Math.sqrt(100)), () => z > 2.58, (n) => eq(n[1], -6 - 1.96 * es) && eq(n[2], -6 + 1.96 * es), (n) => 6 / Math.sqrt(450 / n[0].v) > 1.96],
    10: [cours(true), cours(false), cours(false), (n) => eq(n[2], (n[0].v - 1) * (n[1].v - 1)), (n) => Math.abs(1 - Phi(n[1].v) - n[0].v / 100) < 2e-4 && Math.abs(1 - Phi(n[2].v) - 0.025) < 2e-4],
    11: [(n) => eq(n[0], E[0][0]), (n) => eq(n[0], (2 - 1) * (3 - 1)), (n) => eq(n[0], chi), () => chi > 5.99, cours(false)],
    12: [(n) => eq(n[2], (1 - 0.95 ** n[0].v) * 100), cours(false), (n) => eq(n[1], 5 / n[0].v), cours(true), () => { const puiss = (s) => 1 - Phi(s - 2); return 1 - puiss(2.58) < 1 - puiss(1.96); }],
    13: [cours(false), cours(false), (n) => eq(n[0], OR), () => !(1.5 > 1), cours(true)],
    14: [cours(false), (n) => eq(n[1], 200 / 10000 * 100), (n) => eq(n[0], 98 / (10000 - 200) * 100), cours(true), cours(true)],
    15: [(n) => HR.every(([, , bb], i) => (bb < 1) === (i + 1 === n[1].v)), (n) => larg.every((l, i) => i + 1 === n[0].v || l < larg[n[0].v - 1]), () => HR[3][2] < 1, cours(false), (n) => eq(n[1], (1 - HR[2][1]) * 100) && eq(n[2], (HR[2][2] - 1) * 100)],
    16: [(n) => eq(n[0], (0.08 - 0.06) / 0.08 * 100), (n) => eq(n[0], 1 / (0.08 - 0.06)), (n) => eq(n[1], 1 / (n[0].v / 100 * (0.02 / 0.08))), (n) => eq(n[0], 1 / 0.02), (n) => eq(n[0], 0.06 / 0.08)],
    17: [(n) => eq(n[1], act(n[0].v)), (n) => act(n[0].v) < 1e-3, (n) => eq(n[0], L2 / 6), (n) => eq(n[0], dicho((t) => 8 - act(t), 0, 200)), (n) => eq(n[0], 8e8 / (L2 / 21600))],
    18: [(n) => eq(n[0], I(70, 1.75)), (n) => eq(n[0], relM * 100), cours(false), (n) => eq(n[0], relQ * 100) && relQ < relM, () => Math.abs(der((t) => I(70, t), 1.75) + 70 / 1.75 ** 2) < 1e-3],
    19: [() => { const rang = (s) => s.max.findIndex((v) => v > 0.97 * s.max[59]); return rang(simule(200, 8, 60)) < rang(d8); }, (n) => eq(n[0], L2 / 0.1), (n) => eq(n[0], d8.moy), () => Math.abs(d16.moy - d8.moy) < 1e-6 && d16.max[59] - d16.min > d8.max[59] - d8.min, () => d8.max[1] > 0.95 * d8.max[59]],
    20: [(n) => eq(n[0], r), (n) => eq(n[0], a) && eq(n[1], b), (n) => Math.abs(a * n[0].v + b - n[1].v) < 1e-9, (n) => eq(n[1], a * n[0].v + b), (n) => eq(n[0], Math.sqrt(varP(y)) / moy(y) * 100)]
  });
  corrige(id, '$9{,}52 > 5{,}99$', 'Total : $9{,}52$', '\\approx 0{,}886$', '\\approx 2{,}83 > 2{,}58$', '\\approx 39{,}9$ h', 'P(12 < X < 28) \\approx 0{,}94');
  vrai('5D : valeur exacte', Math.abs(cumul(100, 0.2, 13, 27) - 0.94) < 0.005); vrai('8D', Math.abs(se(62) - 0.73) < 0.005); vrai('12A', Math.abs(1 - 0.95 ** 20 - 0.64) < 0.005); vrai('1C', Math.abs(85 / 105 - 0.81) < 0.005);
  vrai('valeurs données', Math.abs(Phi(1.4) - 0.919) < 6e-4 && Math.abs(Phi(1.6) - 0.945) < 6e-4 && Math.abs(Math.exp(-5.99 / 2) - 0.05) < 1e-4 && Math.abs(Math.exp(-1) - 0.368) < 6e-4);
}

// ------------------------------------------------------------------ répartition des propositions justes
for (const id of IDS) { const n = repartition[id]; vrai(`${id} : nombre de propositions justes trop uniforme ${JSON.stringify(n)}`, Object.keys(n).length >= 3 && (n[5] || 0) <= 1); }

if (process.argv.includes('--details')) console.log(JSON.stringify(repartition, null, 1));
if (defauts.length) { console.error(`✖ sujets_verify_sante : ${defauts.length} défaut(s)`); defauts.slice(0, 60).forEach((d) => console.error('  - ' + d)); process.exit(1); }
console.log(`✔ sujets_verify_sante : ${controles} contrôles, ${numeriques} propositions recalculées, ${deCours} propositions de cours`);
