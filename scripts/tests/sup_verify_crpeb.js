'use strict';
/**
 * Recalcul indépendant des familles de js/complementsCrpeB.js, crpe-07 à crpe-11 (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Feuilles de calcul et tableaux relus puis recalculés, figures mesurées sur leurs coordonnées, scripts réellement exécutés
 * par un petit interprète du langage Scratch du site.
 */
const { near, nombres, aria, fr, ordre, juger, eleve, lire, calculs, seul, premier, grab, num, multi } = require('./sup_verify_crpe').outils;

const somme = (l) => l.reduce((a, b) => a + b, 0);
const div = (a, b) => { let x = a, y = b; while (y) [x, y] = [y, x % y]; return b / x === 1 ? String(a / x) : `${a / x}/${b / x}`; };

// ----------------------------------------------------------------- tableur
/** Cellules d'un tableau dont la première ligne porte les lettres et la première colonne les numéros */
const feuille = (q) => {
  const L = q.statement.split('\n').filter((l) => /^\|/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim())), cols = L[0].slice(1), F = {};
  for (const l of L.slice(2)) { const n = +l[0].replace(/\*/g, ''); l.slice(1).forEach((c, i) => { if (c !== '') F[cols[i] + n] = /^\$/.test(c) ? num(c) : c; }); }
  return F;
};
const COL = 'ABCDEFGHIJ';
/** Formule recopiée de dc colonnes et dl lignes : ce qui suit un dollar ne change pas */
const recopie = (f, dc, dl) => f.replace(/(\$?)([A-J])(\$?)(\d+)/g, (m, a, c, b, l) => (a ? c : COL[COL.indexOf(c) + dc]) + (b ? l : +l + dl));
const calcule = (f, F) => {
  const plage = (a) => a.split(';').flatMap((p) => { const [d, e] = p.split(':'); if (!e) return [F[d]]; const l = []; for (let c = COL.indexOf(d[0]); c <= COL.indexOf(e[0]); c++) for (let n = +d.slice(1); n <= +e.slice(1); n++) l.push(F[COL[c] + n]); return l; }).filter((x) => typeof x === 'number');
  const s = f.replace(/^=/, '').replace(/(SOMME|MOYENNE|MAX|MIN)\(([^()]*)\)/g, (m, n, a) => { const v = plage(a); return `(${{ SOMME: somme(v), MOYENNE: somme(v) / v.length, MAX: Math.max(...v), MIN: Math.min(...v) }[n]})`; }).replace(/[A-J]\d+/g, (c) => `(${typeof F[c] === 'number' ? F[c] : 0})`);
  if (!/^[-+*/()\d.\s]+$/.test(s)) throw new Error('formule non lue : ' + f);
  return Function(`return (${s});`)();
};
/** Tableau croisé à deux lignes : effectifs, l'inconnue étant retrouvée par essais */
const croise = (q) => { const L = q.statement.split('\n').filter((l) => /^\|/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim())); return { c: L[0].slice(1, -1), l: [L[2][0], L[3][0]], M: L.slice(2).map((l) => l.slice(1).map((x) => (/^\$/.test(x) ? num(x) : x))) }; };
const boites = (q) => [...aria(q).matchAll(/minimum (\d+), premier quartile (\d+), médiane (\d+), troisième quartile (\d+), maximum (\d+)/g)].map((m) => m.slice(1).map(Number));

// ----------------------------------------------------------------- figures
const polygones = (q) => [...q.statement.matchAll(/<polygon points="([^"]+)"/g)].map((m) => m[1].split(' ').map((p) => p.split(',').map(Number)));
const aire = (P) => Math.abs(P.reduce((s, p, i) => { const r = P[(i + 1) % P.length]; return s + p[0] * r[1] - r[0] * p[1]; }, 0)) / 2;
const tour = (P) => P.reduce((s, p, i) => { const r = P[(i + 1) % P.length]; return s + Math.hypot(p[0] - r[0], p[1] - r[1]); }, 0);
const rad = (d) => d * Math.PI / 180;

// ----------------------------------------------------------------- interprète Scratch
const nettoie = (e) => e.replace(/≥/g, '>=').replace(/≤/g, '<=');
/** Valeur d'une expression ou d'une condition */
const valeur = (e, V) => {
  let s = nettoie(e).trim(), avant;
  do { avant = s; s = s.replace(/reste de \(([^()]*)\) divisé par \(([^()]*)\)/g, '($1) % ($2)'); } while (s !== avant);
  s = s.replace(/\bet\b/g, '&&').replace(/\bou\b/g, '||').replace(/([^<>=!])=(?!=)/g, '$1===').replace(/réponse/g, 'R').replace(/\b[a-z]\b/g, (v) => { if (!(v in V)) throw new Error('variable ' + v); return `(${V[v]})`; }).replace(/\bR\b/g, () => `(${V.R})`);
  if (!/^[-+*/%()\d.\s<>=&|]+$/.test(s)) throw new Error('expression : ' + e + ' → ' + s);
  return Function(`return (${s});`)();
};
/** Exécute un script ; renvoie ce qui est dit, le nombre de passages et les variables après chaque passage de la boucle */
const execute = (code, reponse) => {
  const L = code.split('\n').filter((l) => l.trim()).map((l) => [(l.match(/^ */)[0].length) / 4, l.trim()]), V = {}, dit = [], suivi = []; let pas = 0, garde = 0;
  const bloc = (i, n) => { let j = i; while (j < L.length && L[j][0] >= n) j++; return j; };
  const joue = (i, fin, n) => {
    while (i < fin) {
      if (++garde > 200000) throw new Error('boucle sans fin');
      const t = L[i][1]; let m, j = i + 1;
      if ((m = t.match(/^mettre (\w) à \((.*)\)$/))) V[m[1]] = valeur(m[2], V);
      else if ((m = t.match(/^ajouter \((.*)\) à (\w)$/))) V[m[2]] += valeur(m[1], V);
      else if (/^demander \[/.test(t)) V.R = typeof reponse === 'function' ? reponse() : reponse;
      else if ((m = t.match(/^dire \((.*)\)$/))) dit.push(valeur(m[1], V));
      else if ((m = t.match(/^dire \[(.*)\]$/))) dit.push(m[1]);
      else if ((m = t.match(/^répéter (\d+) fois$/))) { j = bloc(i + 1, n + 1); for (let k = 0; k < +m[1]; k++) { joue(i + 1, j, n + 1); if (n === 0) { pas++; suivi.push({ ...V }); } } } else if ((m = t.match(/^répéter jusqu'à ce que \((.*)\)$/))) { j = bloc(i + 1, n + 1); while (!valeur(m[1], V)) { joue(i + 1, j, n + 1); if (n === 0) { pas++; suivi.push({ ...V }); } } } else if ((m = t.match(/^si \((.*)\) alors$/))) {
        j = bloc(i + 1, n + 1); const sinon = L[j] && L[j][0] === n && L[j][1] === 'sinon', k = sinon ? bloc(j + 1, n + 1) : j;
        if (valeur(m[1], V)) joue(i + 1, j, n + 1); else if (sinon) joue(j + 1, k, n + 1); j = k;
      } else throw new Error('bloc non lu : ' + t);
      i = j;
    }
  };
  joue(0, L.length, 0);
  return { dit, pas, suivi, V };
};
const script = (q) => grab(q.statement, /```scratch\n([\s\S]*?)\n```/)[1];
const affiche = (q) => { const d = execute(script(q)).dit; if (d.length !== 1) throw new Error('affichages : ' + d); return d[0]; };
/** Programme à remettre dans l'ordre : le seul ordre bien formé qui donne le résultat voulu, cherché parmi toutes les permutations */
const programme = (essais) => (q) => {
  const l = [...q.statement.matchAll(/^\*\*([A-F])\.\*\* (.*)$/gm)].map((m) => [m[1], m[2].replace(/`/g, '').replace(/·/g, ' ')]), T = essais(q), bons = [];
  const teste = (o) => { const c = o.map((x) => x[1]).join('\n'); if (/^ |\n {5,}/.test(c)) return false; for (let i = 0; i < o.length; i++) { const d = /^ /.test(o[i][1]), ouvre = i && /^(répéter|si|sinon)/.test(o[i - 1][1]); if (d && !(i && (ouvre || /^ /.test(o[i - 1][1])))) return false; if (ouvre && !d) return false; if (o[i][1] === 'sinon' && !(i > 1 && /^ /.test(o[i - 1][1]) && /^si/.test(o[i - 2][1]))) return false; } try { return T.every(([rep, attendu]) => { const f = rep.slice(); const r = execute(c, () => { if (!f.length) throw new Error('trop de questions'); return f.shift(); }); return !f.length && JSON.stringify(r.dit) === JSON.stringify(attendu); }); } catch (e) { return false; } };
  const perm = (reste, fait) => { if (!reste.length) { if (teste(fait)) bons.push(fait.map((x) => x[0]).join('')); return; } reste.forEach((x, i) => perm(reste.filter((_, j) => j !== i), fait.concat([x]))); };
  perm(l, []); if (bons.length !== 1) throw new Error(`${bons.length} ordres possibles : ${bons}`); return bons[0];
};

const angleFig = (q) => {
  // Angles calculés à partir du texte alternatif, par essai de toutes les valeurs entières
  const t = aria(q), iso = /égaux/.test(t), A = t.match(/angle en A mesure (\d+)/), B = t.match(/en B (\d+) degrés/), X = t.match(/ACD mesure (\d+)/), S = new Set();
  for (let a = 1; a < 180; a++) for (let b = 1; a + b < 180; b++) { const c = 180 - a - b; if ((iso && b !== c) || (A && a !== +A[1]) || (B && b !== +B[1]) || (X && 180 - c !== +X[1])) continue; S.add(/cherche l’angle ACD/.test(t) ? 180 - c : a); }
  if (S.size !== 1) throw new Error('angle : ' + S.size); return [...S][0];
};
const aiguilles = (q) => { const m = grab(q.statement, /à \$(\d+)\$ h(?: \$(\d+)\$)? \?/), t = 60 * m[1] + +(m[2] || 0), d = Math.abs(((t * 360 / 720) % 360) - ((t * 360 / 60) % 360)); return Math.min(d, 360 - d); };
/** Vecteurs : chaque lettre reçoit un point au hasard, puis on cherche les deux lettres qui conviennent */
const chasles = (q) => {
  const e = grab(q.statement, /:\*\* \$(.*?)\$/)[1], P = {}, l = [...new Set([...e.matchAll(/arrow\{(\w)(\w)\}/g)].flatMap((m) => [m[1], m[2]]))]; l.forEach((c, i) => { P[c] = [Math.sin(7 * i + 1) * 50, Math.cos(11 * i + 2) * 50]; });
  const s = [0, 0]; for (const m of e.matchAll(/([+-]?)\s*\\overrightarrow\{(\w)(\w)\}/g)) for (const k of [0, 1]) s[k] += (m[1] === '-' ? -1 : 1) * (P[m[3]][k] - P[m[2]][k]);
  const r = l.flatMap((a) => l.filter((b) => b !== a && [0, 1].every((k) => near(P[b][k] - P[a][k], s[k], 1e-9))).map((b) => a + b)); if (r.length !== 1) throw new Error('vecteurs : ' + r); return r[0];
};
const translation = (inv) => (q) => { const p = (n) => grab(aria(q), new RegExp(`${n}\\((\\d+) ; (\\d+)\\)`)).slice(1).map(Number), [a, b, c, d, m] = ['A', 'B', 'C', 'D', inv ? 'N' : 'M'].map(p); return `(${[0, 1].map((k) => (inv ? m[k] - (b[k] - a[k] + d[k] - c[k]) : m[k] + b[k] - a[k] + d[k] - c[k])).join(' ; ')})`; };
const POLY = { pentagone: 5, hexagone: 6, octogone: 8, décagone: 10, dodécagone: 12 };

const M = {
  // ----------------------------------------------------------------- crpe-07
  'crpe-07 | Tableur : SOMME, MOYENNE, MAX et MIN': (q) => calcule(grab(q.statement, /`(=[^`]+)`/)[1], feuille(q)),
  'crpe-07 | Tableur : étirer une formule vers la droite': (q) => calcule(recopie(grab(q.statement, /`(=[^`]+)`/)[1], COL.indexOf(grab(q.statement, /cellule ([CD])6 \?/)[1]) - 1, 0), feuille(q)),
  'crpe-07 | Tableur : fixer une cellule avec le symbole dollar': (q) => {
    const F = feuille(q), h = /étirée vers la droite/.test(q.statement), v = [0, 1, 2, 3].map((i) => F[h ? COL[1 + i] + '2' : 'B' + (2 + i)]), T = somme(v);
    return q.options.map((o) => v.every((x, i) => near(calcule(recopie(o.replace(/`/g, ''), h ? i : 0, h ? 0 : i), F), x / T)));
  },
  'crpe-07 | Compléter un tableau croisé': (q) => {
    const { M: T } = croise(q), i = T.findIndex((l) => l.includes('**?**')), j = T[i].indexOf('**?**'), S = new Set(), v = (a, b) => (typeof T[a][b] === 'number' ? T[a][b] : null), N = 40;
    for (let a = 0; a <= N; a++) for (let b = 0; b <= N; b++) { const g = [a, b, v(0, 3) - a - b], d = [v(2, 0) - a, v(2, 1) - b, v(2, 2) - g[2]]; if (g.concat(d).some((x) => x < 0)) continue; const X = [g, d]; if ([0, 1].every((r) => [0, 1, 2].every((c) => v(r, c) === null || v(r, c) === X[r][c])) && somme(d) === v(1, 3)) S.add(X[i][j]); }
    if (S.size !== 1) throw new Error('tableau : ' + S.size + ' valeurs'); return [...S][0];
  },
  'crpe-07 | Probabilité dans un tableau croisé': (q) => {
    // On écrit toutes les fiches une par une
    const { c, l, M: T } = croise(q), F = []; l.forEach((a, i) => c.forEach((b, j) => { for (let k = 0; k < T[i][j]; k++) F.push([a, b]); }));
    const t = q.statement.split('\n\n').pop(), n = [...t.matchAll(/« (.*?) »/g)].map((m) => m[1]), a = (f, x) => f.includes(x); let U = F, ok;
    if (/parmi celles/.test(t)) { U = F.filter((f) => a(f, n[0])); ok = (f) => a(f, n[1]); } else ok = /à la fois/.test(t) ? (f) => a(f, n[0]) && a(f, n[1]) : (f) => a(f, n[0]) || a(f, n[1]);
    return div(U.filter(ok).length, U.length);
  },
  'crpe-07 | Lire une boîte à moustaches': (q) => { const [a, b, c, d, e] = boites(q)[0]; return /médiane de/.test(q.statement) ? c : /étendue/.test(q.statement) ? e - a : d - b; },
  'crpe-07 | Boîte à moustaches : combien de valeurs ?': (q) => { const b = boites(q)[0], n = +grab(q.statement, /compte \$(\d+)\$/)[1], s = +grab(q.statement, /égales à \$(\d+)\$/)[1], k = b.indexOf(s); return Math.ceil(n * k / 4); },
  'crpe-07 | Comparer deux classes avec des boîtes à moustaches': (q) => {
    const [a, b] = boites(q); return multi(q, [[/A a la médiane/, a[2] > b[2]], [/étendue est plus grande dans la classe A/, a[4] - a[0] > b[4] - b[0]], [/interquartile est plus grand dans la classe B/, b[3] - b[1] > a[3] - a[1]], [/A, au moins la moitié/, a[2] >= b[2]], [/B, au moins trois quarts/, true], [/meilleure note de B/, b[4] > a[4]], [/strictement supérieures/, false]]);
  },
  'crpe-07 | Corriger une note mal saisie': (q) => { const [n, m, a, b] = nombres(q.statement), l = Array(n).fill(m); l[0] = a; l[1] = 2 * m - a; l[0] = b; return +(somme(l) / n).toFixed(9); },
  'crpe-07 | Des pourcentages au tableau croisé': (q) => { const N = nombres(q.statement)[0], [p, r, t] = [...q.statement.matchAll(/\$(\d+)\\,\\%\$/g)].map((m) => +m[1]); let c = 0, v = 0; for (let i = 0; i < N; i++) { const k = i < N * p / 100, j = k ? i : i - N * p / 100; if (j < (k ? N * p / 100 * r / 100 : (N - N * p / 100) * t / 100) - 1e-9) { v++; if (k) c++; } } return div(c, v); },
  'crpe-07 | Retrouver un effectif à partir des moyennes': (q) => { const [n, m1, m2, m] = nombres(q.statement); return seul(1, 200, (x) => near((n * m1 + x * m2) / (n + x), m, 1e-10)); },
  'crpe-07 | Deux tirages sans remise : même couleur': (q) => { const [a, b] = nombres(q.statement), S = Array(a).fill(0).concat(Array(b).fill(1)); let f = 0, t = 0; S.forEach((x, i) => S.forEach((y, j) => { if (i !== j) { t++; if (x === y) f++; } })); return div(f, t); },
  'crpe-07 | Statistiques et probabilités : juger des affirmations': juger(['Si l\'on ajoute $2$', 'toujours comprise entre', 'La somme des probabilités', 'encore plus grande ne change pas', 'Après cinq', 'peut ne pas être un nombre entier'], ['la moitié des valeurs est supérieure', 'est toujours $13$', 'en six lancers', 'la même étendue', 'toutes les sommes', 'est toujours une valeur de la série']),
  'crpe-07 | Ordonner une preuve : ajouter un même nombre à toutes les notes': ordre('On note $S$', 'Chacune des', 'On divise cette nouvelle', 'On sépare', 'On reconnaît'),
  'crpe-07 | Ordonner une preuve : la moyenne de deux classes': ordre('On cherche d\'abord', 'On additionne', 'Ces $640$', 'On divise ces deux', 'Cette moyenne'),
  'crpe-07 | Ordonner une preuve : au moins un « pile »': ordre('On nomme $E$', 'Le contraire de', 'Cette issue', 'Les probabilités de deux', 'On conclut'),

  // ----------------------------------------------------------------- crpe-08
  'crpe-08 | Aire d\'un parallélogramme : trier les données': (q) => { const P = polygones(q)[0], [, b, k, h] = grab(aria(q), /horizontal mesure (\d+), le côté oblique mesure (\d+), et la hauteur relative au côté horizontal mesure (\d+)/).map(Number), z = (P[1][0] - P[0][0]) / b; if (!near(Math.hypot(P[3][0] - P[0][0], P[3][1] - P[0][1]) / z, k, 0.01) || !near((P[0][1] - P[3][1]) / z, h, 0.01)) throw new Error('figure fausse'); return Math.round(aire(P) / z / z); },
  'crpe-08 | Aire d\'un triangle : trier les données': (q) => { const P = polygones(q)[0], b = +grab(aria(q), /horizontal mesure (\d+)/)[1], [, c, d] = grab(aria(q), /côtés mesurent (\d+) et (?:environ )?([\d,]+)\./), z = (P[1][0] - P[0][0]) / b, p = (b + +c + fr(d)) / 2, A = Math.round(aire(P) / z / z * 2) / 2; if (!near(A, Math.sqrt(p * (p - b) * (p - c) * (p - fr(d))), 0.03)) throw new Error('Héron : figure ou longueurs fausses'); return A; },
  'crpe-08 | Combien de petites figures dans la grande ?': (q) => { const [A, a] = nombres(q.statement), cube = /cubique/.test(q.statement); let n = 0; for (let x = 0; x < A; x += a) for (let y = 0; y < A; y += a) for (let z = 0; z < (cube ? A : 1); z += a) n++; return n; },
  'crpe-08 | Périmètre d\'une figure en escalier': (q) => { const P = polygones(q)[0], L = +grab(aria(q), /bas mesure (\d+)/)[1], z = (Math.max(...P.map((p) => p[0])) - Math.min(...P.map((p) => p[0]))) / L; return Math.round(tour(P) / z); },
  'crpe-08 | Aire d\'une figure en L : comparer des procédures': (q) => { const P = polygones(q)[0], a = +grab(aria(q), /rectangle de largeur (\d+)/)[1], z = (P[3][0] - P[0][0]) / a, A = Math.round(aire(P) / z / z); return calculs(() => A)(q); },
  'crpe-08 | De l\'aire au périmètre d\'un assemblage de carrés': (q) => { const [n, A] = nombres(q.statement), c = Math.sqrt(A / n); return Math.round(2 * (n * c + c)); },
  'crpe-08 | Du périmètre à l\'aire d\'un assemblage de carrés': (q) => { const [n, P] = nombres(q.statement); let c = 0.5; while (!near(2 * (n * c + c), P)) { c += 0.5; if (c > 500) throw new Error('côté'); } return n * c * c; },
  'crpe-08 | Aire par différence avec un disque': (q) => {
    // Intégration numérique : on balaie le carré par bandes verticales
    const c = nombres(q.statement)[0], t = q.statement, N = 200000; let s = 0;
    for (let i = 0; i < N; i++) { const x = (i + 0.5) * c / N, r = c / 2; const ote = /quart de disque/.test(t) ? Math.sqrt(c * c - x * x) : /deux demi-disques/.test(t) ? 2 * Math.sqrt(Math.max(0, r * r - x * x)) * (x < r) + 2 * Math.sqrt(Math.max(0, r * r - (c - x) ** 2)) * (x > r) : 2 * Math.sqrt(r * r - (x - r) ** 2); s += (c - ote) * c / N; }
    return Math.round(s * 10) / 10;
  },
  'crpe-08 | Aires et volumes sur une maquette': (q) => { const e = +grab(q.statement, /frac\{1\}\{(\d+)\}/)[1], a = nombres(q.statement)[0], v = /volume/.test(q.statement), c = v ? Math.cbrt(a) : Math.sqrt(a), k = c * 100 / e; return +(v ? k ** 3 : k ** 2).toFixed(4); },
  'crpe-08 | Boîte fabriquée avec une plaque': (q) => { const [a, b, c] = nombres(q.statement); let v = 0; for (let x = c; x < a - c; x++) for (let y = c; y < b - c; y++) v += c; return v / 1000; },
  'crpe-08 | Transvaser l\'eau d\'un cylindre dans un autre': (q) => { const [r, h, R] = nombres(q.statement), V = Math.PI * r * r * h; let lo = 0, hi = 1000; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (Math.PI * R * R * m < V) lo = m; else hi = m; } return +hi.toFixed(6); },
  'crpe-08 | Grandeurs et mesures : juger des affirmations': juger(['toutes les longueurs d\'un rectangle', 'toutes les arêtes d\'un cube', 'Un litre est', 'Deux triangles de même base', 'un petit carré dans un coin', '$1$ m³ contient'], ['Deux figures de même périmètre', 'Si l\'on augmente le périmètre', '$1$ m² est égal', 'le rayon d\'un cylindre', 'l\'aire d\'un parallélogramme', '$1{,}5$ h']),
  'crpe-08 | Ordonner une preuve : l\'aire d\'un triangle': ordre('La hauteur $[AH]$', 'Chacun de ces triangles', 'On additionne', 'On met $AH$', 'Comme $H$'),
  'crpe-08 | Ordonner une preuve : l\'aire d\'un trapèze': ordre('On trace un second', 'On accole', 'La base de ce', 'Son aire', 'Le trapèze occupe'),
  'crpe-08 | Ordonner une preuve : agrandir un cylindre': ordre('Le volume du cylindre', 'Après l\'agrandissement', 'On remplace', 'On développe', 'On regroupe'),

  // ----------------------------------------------------------------- crpe-09
  'crpe-09 | Angle extérieur d\'un triangle': angleFig,
  'crpe-09 | Angle extérieur d\'un triangle isocèle': angleFig,
  'crpe-09 | Les carrés construits sur les côtés': (q) => { const [, a, b, c] = grab(aria(q), /aires (\d+) et (\d+|\?)\. Carré de l’hypoténuse : aire (\d+|\?)/); return c === '?' ? Math.round(Math.hypot(Math.sqrt(a), Math.sqrt(b)) ** 2) : seul(1, 200, (x) => near(Math.hypot(Math.sqrt(a), Math.sqrt(x)) ** 2, +c, 1e-9)); },
  'crpe-09 | Angle des aiguilles à l\'heure pile': aiguilles,
  'crpe-09 | Angle des aiguilles à une heure quelconque': aiguilles,
  'crpe-09 | Combien de triangles possibles ?': (q) => { const [a, b] = nombres(q.statement); let k = 0; for (let x = 1; x < 200; x++) if (a + b > x && a + x > b && b + x > a) k++; return k; },
  'crpe-09 | Parallèles ou non : choisir la justification': (q) => {
    const v = (n) => num(grab(q.statement, new RegExp(`\\$${n} = ([^$]+)\\$`))[1]), am = v('AM'), ab = v('AB'), an = v('AN'), ac = v('AC');
    if (am >= ab || an >= ac) throw new Error('points hors des segments');
    // Coordonnées : A(0 ; 0), B(AB ; 0), C sur une demi-droite à 50 degrés
    const M1 = [am, 0], N = [an * Math.cos(rad(50)), an * Math.sin(rad(50))], K = [ac * Math.cos(rad(50)), ac * Math.sin(rad(50))], det = (N[0] - M1[0]) * K[1] - (N[1] - M1[1]) * (K[0] - ab), par = Math.abs(det) < 1e-9;
    return q.options.map((o) => (/On ne peut pas conclure/.test(o) ? false : /sont égaux/.test(o) === par && /ne sont pas parallèles/.test(o) === !par && /réciproque/.test(o) === par));
  },
  'crpe-09 | Mesurer la largeur d\'une rivière': (q) => { const [, a, b, c] = grab(aria(q), /AC mesure (\d+) m et CD (\d+) m.*DE mesure (\d+) m/).map(Number); return Math.round(a * Math.tan(Math.atan2(c, b)) * 1e6) / 1e6; },
  'crpe-09 | Aire d\'un quadrilatère partagé en deux triangles': (q) => { const P = quadri(q); return Math.round(aire(P) * 1e6) / 1e6; },
  'crpe-09 | Périmètre d\'un quadrilatère partagé en deux triangles': (q) => { const P = quadri(q); return Math.round(tour(P) * 1e6) / 1e6; },
  'crpe-09 | Hauteur d\'une tour vue sous deux angles': (q) => { const [, al, , d] = grab(aria(q), /PAS mesure (\d+) degrés, l’angle PBS mesure (\d+) degrés, et AB mesure (\d+) m/).map(Number); let lo = 0, hi = 5000; for (let i = 0; i < 100; i++) { const h = (lo + hi) / 2; if (Math.atan2(h, d + h) < rad(al)) lo = h; else hi = h; } return Math.round(hi); },
  'crpe-09 | Triangles : juger des affirmations': juger(['deux angles obtus', 'un angle de $60°$', 'les deux angles aigus', 'l\'hypoténuse est le côté', 'le milieu de l\'hypoténuse', 'par les milieux de deux côtés'], ['$3$ cm, $4$ cm et $8$ cm', 'les mêmes angles', 'à la fois rectangle et isocèle', 'avec une équerre', '$6$, $7$ et $9$', 'ses angles doublent']),
  'crpe-09 | Ordonner une preuve : somme des angles d\'un triangle': ordre('On trace', 'Cette parallèle', 'Les droites étant', 'Ces deux angles', 'Un angle plat mesure'),
  'crpe-09 | Ordonner une rédaction : droites non parallèles': ordre('On calcule séparément', 'Pour les comparer', 'Ces deux produits', 'Or, si', 'On conclut'),
  'crpe-09 | Ordonner une preuve : le théorème de Pythagore par les aires': ordre('Le grand carré', 'On développe', 'On calcule maintenant', 'Les deux calculs', 'On soustrait'),

  // ----------------------------------------------------------------- crpe-10
  'crpe-10 | Relation de Chasles : écrire un seul vecteur': chasles,
  'crpe-10 | Relation de Chasles avec une soustraction': chasles,
  'crpe-10 | Deux translations à la suite': translation(false),
  'crpe-10 | Deux translations à la suite : retrouver le point de départ': translation(true),
  'crpe-10 | Quatrième angle d\'un quadrilatère': (q) => { const a = [...q.statement.matchAll(/= (\d+)°/g)].map((m) => +m[1]); return seul(1, 179, (d) => somme(a) + d === 360); },
  'crpe-10 | Angles d\'un polygone': (q) => {
    // Polygone régulier placé sur un cercle, angles mesurés avec les coordonnées
    const angle = (n) => { const P = (k) => [Math.cos(2 * Math.PI * k / n), Math.sin(2 * Math.PI * k / n)], [a, b, c] = [P(0), P(1), P(2)], u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI; }, t = q.statement;
    if (/Combien ce polygone/.test(t)) return seul(3, 60, (n) => near(angle(n), nombres(t.replace(/°/g, ''))[0], 1e-6));
    const n = +(t.match(/à (\d+) côtés/) || [])[1] || POLY[t.match(/d'un (\S+)/)[1]]; return Math.round((/somme/.test(t) ? n : 1) * angle(n) * 1e6) / 1e6;
  },
  'crpe-10 | Section d\'un cylindre parallèle à son axe': (q) => { const [R, h, d] = nombres(q.statement); let x = 0; while (x * x + d * d < R * R - 1e-9) x += 0.5; return /aire/.test(q.statement.split('**').slice(-2)[0]) ? 2 * x * h : 2 * x; },
  'crpe-10 | Compter les diagonales d\'un polygone': (q) => { const D = (n) => { let k = 0; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) k++; return k; }, v = nombres(q.statement)[0]; return /exactement/.test(q.statement) ? seul(3, 60, (n) => D(n) === v) : D(v); },
  'crpe-10 | Couper les coins d\'un solide': (q) => {
    // Solide représenté par ses faces (listes de sommets) ; on coupe réellement les sommets un par un
    const pr = (n) => [Array.from({ length: n }, (_, i) => 'b' + i), Array.from({ length: n }, (_, i) => 'h' + i)].concat(Array.from({ length: n }, (_, i) => ['b' + i, 'b' + (i + 1) % n, 'h' + (i + 1) % n, 'h' + i])), t = q.statement;
    let F = /cube/.test(t) ? pr(4) : /tétraèdre/.test(t) ? [['a', 'b', 'c'], ['a', 'b', 'd'], ['a', 'c', 'd'], ['b', 'c', 'd']] : pr(/triangulaire/.test(t) ? 3 : /pentagonale/.test(t) ? 5 : 6);
    const S0 = [...new Set(F.flat())], k = nombres(t)[0];
    for (const s of S0.slice(0, k)) { const nv = new Set(); F = F.map((f) => { const i = f.indexOf(s); if (i < 0) return f; const n = f.length, a = f[(i + n - 1) % n], b = f[(i + 1) % n], pa = `(${s}>${a})`, pb = `(${s}>${b})`; nv.add(pa); nv.add(pb); return f.slice(0, i).concat([pa, pb], f.slice(i + 1)); }); F.push([...nv]); }
    const S = new Set(F.flat()).size, A = somme(F.map((f) => f.length)) / 2; if (S - A + F.length !== 2) throw new Error('Euler'); return /de sommets/.test(t.split('Combien')[1]) ? S : /arêtes/.test(t.split('Combien')[1]) ? A : F.length;
  },
  'crpe-10 | À quelle hauteur a-t-on coupé la pyramide ?': (q) => { const [c, H, A] = nombres(q.statement); return seul(1, H - 1, (x) => near((c * x / H) ** 2, A)); },
  'crpe-10 | Volume enlevé à une pyramide': (q) => { const [c, H, s] = nombres(q.statement); let x = 0; const N = 6000; const h = premier(1, H, (y) => near(c * y / H, s)); for (let i = 0; i < N; i++) x += (s * (i + 0.5) / N) ** 2 * h / N; return div(Math.round(x * 3), 3); },
  'crpe-10 | Figures et solides : juger des affirmations': juger(['Tout carré est un losange', 'qui a un angle droit', 'se coupent en leur milieu', 'Une symétrie axiale', 'La section d\'une pyramide', 'Un cube a'], ['diagonales sont perpendiculaires', 'ont la même longueur est toujours', 'Tout rectangle', 'Une homothétie', 'deux côtés parallèles', 'un axe de symétrie']),
  'crpe-10 | Ordonner une preuve : diagonales et parallélogramme': ordre('Comme $O$ est le milieu', 'Cette symétrie transforme donc', 'Or une symétrie', 'On fait le même', 'Les côtés opposés'),
  'crpe-10 | Ordonner une preuve : diagonales d\'un rectangle': ordre('Le triangle $ABC$', 'De la même façon', 'Dans cette dernière', 'On compare', 'Des longueurs'),
  'crpe-10 | Ordonner une preuve : somme des angles d\'un pentagone': ordre('On trace', 'Elles partagent', 'Les angles de ces', 'Or la somme', 'On conclut'),

  // ----------------------------------------------------------------- crpe-11
  'crpe-11 | Condition composée avec « et » ou « ou »': affiche,
  'crpe-11 | Suivre l\'échange de deux variables': affiche,
  'crpe-11 | Combien de passages dans la boucle ?': (q) => execute(script(q)).pas,
  'crpe-11 | Boucle « jusqu\'à ce que » : passages et valeur finale': (q) => { const e = execute(script(q)); return /affiche-t-il/.test(q.statement) ? e.dit[0] : e.pas; },
  'crpe-11 | Compléter un tableau de suivi': (q) => { const e = execute(script(q)), l = q.statement.split('\n').find((x) => x.includes('**?**')), k = +grab(l, /passage (\d+)/)[1]; return e.suivi[k - 1][l.split('|')[2].includes('?') ? 'n' : 's']; },
  'crpe-11 | Compter les nombres qui vérifient une condition': (q) => { const N = +grab(q.statement, /de \$1\$ à \$(\d+)\$/)[1], c = grab(q.statement, /`([^`]+)`/)[1]; let k = 0; for (let n = 1; n <= N; n++) if (valeur(c, { n })) k++; return k; },
  'crpe-11 | Écrire le contraire d\'une condition': (q) => { const c = grab(q.statement, /`([^`]+)`/)[1]; return q.options.map((o) => { for (let n = -5; n <= 60; n += 0.5) if (!!valeur(o.replace(/`/g, ''), { n }) === !!valeur(c, { n })) return false; return true; }); },
  'crpe-11 | Juger des affirmations sur un script': (q) => {
    const c = script(q), e = execute(c), L = c.split('\n'), ech = L.slice(); [ech[3], ech[4]] = [L[4], L[3]];
    return multi(q, (t) => {
      let m;
      if ((m = t.match(/boucle fait \$(\d+)\$/))) return e.pas === +m[1];
      if ((m = t.match(/\$n\$ vaut \$(\d+)\$/))) return e.V.n === +m[1];
      if ((m = t.match(/lutin affiche \$(\d+)\$/))) return e.dit[0] === +m[1];
      if ((m = t.match(/remplace \$(\d+)\$ par \$(\d+)\$/))) { if (!c.includes(`(n > ${m[1]})`)) throw new Error('borne'); return execute(c.replace(`(n > ${m[1]})`, `(n > ${m[2]})`)).dit[0] === e.dit[0]; }
      if (/échange les deux instructions/.test(t)) return execute(ech.join('\n')).dit[0] === e.dit[0];
      throw new Error('affirmation : ' + t);
    });
  },
  'crpe-11 | Retrouver le nombre de départ d\'un script': (q) => { const v = num(grab(q.statement, /a affiché \$(.*?)\$/)[1]), c = script(q); return seul(-50, 200, (x) => execute(c, x).dit[0] === v); },
  'crpe-11 | Soustractions successives': affiche,
  'crpe-11 | Pair ou impair : suivre un script jusqu\'à 1': affiche,
  'crpe-11 | Compter avec une boucle et une condition composée': affiche,
  'crpe-11 | Ordonner un programme : partager une dépense': programme((q) => { const n = nombres(q.statement)[0], p = Array.from({ length: n }, (_, i) => 3 * i + 2); return [[p, [somme(p) / 2]]]; }),
  'crpe-11 | Ordonner un programme : une somme de doubles': programme((q) => { const [k, a] = nombres(q.statement); return [[[], [a * (2 ** k - 1)]]]; }),
  'crpe-11 | Ordonner un programme : multiple ou non': programme((q) => { const k = nombres(q.statement)[0], m = grab(q.statement, /par « (.*?) »/)[1]; return [[[3 * k], ['multiple', m]], [[3 * k + 1], ['non multiple', m]]]; })
};

/** Quadrilatère ABCD placé avec les longueurs du texte alternatif : angle droit en B, puis en C */
function quadri(q) {
  const [, a, b, c] = grab(aria(q), /AB = (\d+), BC = (\d+), CD = (\d+)/).map(Number), A = [0, a], B = [0, 0], K = [b, 0], n = Math.hypot(b, a), u = [a / n, b / n], D = [K[0] + u[0] * c, K[1] + u[1] * c];
  if (!near((A[0] - K[0]) * (D[0] - K[0]) + (A[1] - K[1]) * (D[1] - K[1]), 0, 1e-9)) throw new Error('angle droit en C');
  return [A, B, K, D];
}

const trie = (l) => l.slice().sort((a, b) => a - b);
const ELEVES = {
  'crpe-07': [
    { lit: (t) => (/^(\$\d+\$ ; ){4}\$\d+\$$/.test(t) ? nombres(t) : null), juste: (l) => trie(l)[2], regles: { 'sans ranger': (l) => l[2], 'la moyenne des cinq': (l) => somme(l) / 5, 'plus petite et de la plus grande': (l) => (trie(l)[0] + trie(l)[4]) / 2, 'l\'écart entre': (l) => trie(l)[4] - trie(l)[0] } },
    { lit: lire(/^\$(\d+)\$ \(coefficient \$(\d)\$\) et \$(\d+)\$ \(coefficient \$(\d)\$\)/), juste: ([a, p, b, q]) => somme(Array(p).fill(a).concat(Array(q).fill(b))) / (p + q), regles: { 'sans regarder': ([a, , b]) => (a + b) / 2, 'par le nombre de notes': ([a, p, b, q]) => (p * a + q * b) / 2, 'oublie de diviser': ([a, p, b, q]) => p * a + q * b, 'Il additionne les notes': ([a, p, b, q]) => (a + b) / (p + q) } }
  ],
  'crpe-08': [
    { lit: lire(/^\$([\d{},]+)\$ m²/), juste: ([n]) => n * 100, regles: { 'multiplie par 10,': ([n]) => n * 10, 'par 1 000': ([n]) => n * 1000, 'divise par 100': ([n]) => n / 100, 'par 10 000': ([n]) => n * 10000 } },
    { lit: lire(/^base de \$(\d+)\$ cm, .* de \$(\d+)\$ cm/), juste: ([b, h]) => b * h / 2, regles: { 'oublie de diviser': ([b, h]) => b * h, 'la base et la hauteur.': ([b, h]) => b + h, 'puis divise par 2': ([b, h]) => (b + h) / 2, 'puis multiplie par 2': ([b, h]) => b * h * 2 } }
  ],
  'crpe-09': [
    { lit: lire(/^côtés de \$(\d+)\$ cm et \$(\d+)\$ cm/), juste: ([a, b]) => Math.hypot(a, b), regles: { 'additionne les deux côtés': ([a, b]) => a + b, 'oublie la racine': ([a, b]) => a ** 2 + b ** 2, 'double chaque côté': ([a, b]) => 2 * (a + b), 'multiplie les deux côtés': ([a, b]) => a * b } },
    { lit: lire(/^\$AM = (\d+)\$, \$MB = (\d+)\$, \$MN = (\d+)\$/), juste: ([a, b, m]) => m / (a / (a + b)), regles: { 'à la place de': ([a, b, m]) => m / (a / b), 'Il ajoute $MB$': ([, b, m]) => m + b, 'oublie de diviser': ([a, b, m]) => m * (a + b), 'la moitié': ([, , m]) => m + m } }
  ],
  'crpe-10': [
    { lit: lire(/^aire de \$(\d+)\$ cm², longueurs multipliées par \$(\d)\$/), juste: ([a, k]) => a * k * k, regles: { 'l\'aire par le rapport': ([a, k]) => a * k, 'par le double': ([a, k]) => a * (k + k), 'par le cube': ([a, k]) => a * k * k * k, 'Il ajoute': ([a, k]) => a + k } },
    { lit: lire(/^base à \$(\d+)\$ côtés/), juste: ([n]) => n + n + n, regles: { 'des deux bases': ([n]) => n + n, 'compte les faces': ([n]) => n + 2, 'de toutes les faces': ([n]) => 2 * n + 4 * n, 'd\'une base': ([n]) => n } }
  ],
  'crpe-11': [
    { lit: lire(/^mettre \$s\$ à \$(\d)\$ ; répéter \$(\d)\$ fois « ajouter \$(\d)\$/), juste: ([a, k, b]) => { let s = a; for (let i = 0; i < k; i++) s += b; return s; }, regles: { 'une seule fois': ([a, , b]) => a + b, 'oublie la valeur': ([, k, b]) => k * b, 'puis multiplie par': ([a, k, b]) => k * (a + b), 'un passage de moins': ([a, k, b]) => a + k * b - b } },
    { lit: lire(/^polygone régulier à \$(\d+)\$ côtés/), juste: ([n]) => 360 / n, regles: { 'entre deux côtés': ([n]) => 180 * (n - 2) / n, 'divise 180': ([n]) => 180 / n, 'la somme des angles': ([n]) => 180 * n - 360, 'un tour complet': () => 360 } }
  ]
};
for (const [id, s] of Object.entries(ELEVES)) { M[`${id} | Trouver la règle fausse d'un élève`] = eleve(s); M[`${id} | Prévoir la réponse d'un élève qui se trompe`] = eleve(s); }

module.exports = M;
