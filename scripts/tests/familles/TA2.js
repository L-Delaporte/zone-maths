'use strict';
/** TA2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (termes lointains, simulation, essais). */

const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const net = (s) => s.replace(/\{,\}/g, ',').replace(/\\,/g, '');
const N = (s) => +net(String(s)).replace(',', '.').replace(/\s/g, '');
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const hauteurs = (q) => label(q).split(/dans l'ordre[^:]*: /)[1].replace(/\.$/, '').split(' ; ').map(N);
/** Fraction de petit dénominateur la plus proche d'une valeur approchée */
const fraction = (v, max = 12) => { for (let d = 1; d <= max; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-6) return d === 1 ? String(Math.round(v)) : `${Math.round(v * d)}/${d}`; throw new Error('fraction ' + v); };
/** Trinôme affiché « 3n^2 - n + 4 » -> fonction de n */
const trinome = (t) => { const c = [0, 0, 0]; for (const [, s, k, x, e] of t.replace(/\s/g, '').matchAll(/([+-]?)(\d*)(n)?(?:\^(\d))?/g)) if (k || x) c[x ? +(e || 1) : 0] += (s === '-' ? -1 : 1) * (k || 1); return (n) => c[0] + c[1] * n + c[2] * n * n; };

/** Suites d'essai du contre-exemple, d'après leur écriture */
const suite = (t) => {
  const f = (re) => t.match(re); let m;
  if ((m = f(/^u_n = (\d+) - \\dfrac\{1\}\{n\}$/))) return (n) => m[1] - 1 / n;
  if (/^u_n = \(-1\)\^n$/.test(t)) return (n) => (n % 2 ? -1 : 1);
  if ((m = f(/^u_n = \(-(\d)\)\^n$/))) return (n) => (n % 2 ? -1 : 1) * m[1] ** Math.min(n, 400);
  if (/2 \+ \(-1\)\^n\}\{n\}$/.test(t)) return (n) => (2 + (n % 2 ? -1 : 1)) / n;
  if ((m = f(/^u_n = \\dfrac\{(\d+)\}\{n\}$/))) return (n) => m[1] / n;
  if ((m = f(/^u_n = -(\d)n$/))) return (n) => -m[1] * n;
  if (/^u_n = n \+ 2\(-1\)\^n$/.test(t)) return (n) => n + (n % 2 ? -2 : 2);
  if ((m = f(/^u_n = (\d)n\^2$/))) return (n) => m[1] * n * n;
  if ((m = f(/^u_n = -\\dfrac\{(\d+)\}\{n\}$/))) return (n) => -m[1] / n;
  if ((m = f(/^u_n = (\d+) \+ \\dfrac\{\(-1\)\^n\}\{n\}$/))) return (n) => +m[1] + (n % 2 ? -1 : 1) / n;
  if ((m = f(/^u_n = (\d+) \+ \(-1\)\^n$/))) return (n) => +m[1] + (n % 2 ? -1 : 1);
  if ((m = f(/^u_n = (\d+) \+ \\dfrac\{1\}\{n\}$/))) return (n) => +m[1] + 1 / n;
  throw new Error('suite non lue : ' + t);
};
const profil = (u) => {
  const rangs = [...Array(200).keys()].map((i) => i + 1), loin = [1e6, 1e6 + 1, 1e6 + 2, 1e6 + 3].map(u), v = rangs.map(u), max = Math.max(...v, ...loin), min = Math.min(...v, ...loin);
  const conv = (l) => Math.max(...l) - Math.min(...l) < 1e-4;
  return { croissante: rangs.slice(1).every((n) => u(n) >= u(n - 1)), decroissante: rangs.slice(1).every((n) => u(n) <= u(n - 1)), majoree: max < 1000, minoree: min > -1000, converge: conv(loin), carre: conv(loin.map((x) => x * x)), infini: loin.every((x) => x > 1e5), moins: loin.every((x) => x < -1e5), limite: loin[0], positive: min > 0, max };
};
/** Affirmation -> [hypothèse, conclusion] sur le profil d'une suite */
const AFFIRMATIONS = [
  [/^Toute suite croissante tend/, (p) => p.croissante, (p) => p.infini], [/^Toute suite bornée/, (p) => p.majoree && p.minoree, (p) => p.converge], [/^Toute suite non majorée/, (p) => !p.majoree, (p) => p.infini],
  [/^Toute suite à termes positifs/, (p) => p.positive && p.converge && Math.abs(p.limite) < 1e-4, (p) => p.decroissante], [/strictement positifs, alors sa limite/, (p) => p.positive && p.converge, (p) => p.limite > 1e-4],
  [/^Toute suite décroissante tend/, (p) => p.decroissante, (p) => p.moins], [/^Toute suite convergente est/, (p) => p.converge, (p) => p.croissante || p.decroissante],
  [/^Toute suite décroissante à termes/, (p) => p.decroissante && p.positive, (p) => p.converge && Math.abs(p.limite) < 1e-4], [/^Toute suite croissante majorée par/, (p, M) => p.croissante && p.max <= M, (p, M) => p.converge && Math.abs(p.limite - M) < 1e-4],
  [/^Toute suite qui n'a aucune limite/, (p) => !p.converge && !p.infini && !p.moins, (p) => !(p.majoree && p.minoree)], [/^Toute suite non bornée/, (p) => !(p.majoree && p.minoree), (p) => p.infini || p.moins],
  [/strictement inférieurs à/, (p, M) => p.converge && p.max < M, (p, M) => p.limite < M - 1e-4], [/^Toute suite qui n'est pas croissante/, (p) => !p.croissante, (p) => p.decroissante], [/^Toute suite minorée/, (p) => p.minoree, (p) => p.converge],
  [/^Toute suite qui tend vers \$0/, (p) => p.converge && Math.abs(p.limite) < 1e-4, (p) => p.positive], [/^Toute suite décroissante est minorée/, (p) => p.decroissante, (p) => p.minoree], [/^Toute suite croissante est majorée/, (p) => p.croissante, (p) => p.majoree],
  [/^Toute suite à termes strictement/, (p) => p.positive, (p) => p.converge],
  [/^Si la suite \$\(u_n\^2\)/, (p) => p.carre, (p) => p.converge], [/^Toute suite majorée a/, (p) => p.majoree, (p) => p.converge], [/^Toute suite qui tend vers \$\+/, (p) => p.infini, (p) => p.croissante]];

module.exports = {
  // on avance le rang jusqu'à ce que tous les points restants soient dans la bande
  'Rang à partir duquel tous les points sont dans la bande': (q) => { const [, a, b] = label(q).match(/hauteurs (\d+) et (\d+)/).map(Number), h = hauteurs(q); let r = 1; while (!h.slice(r - 1).every((v) => v > a && v < b)) r++; return r; },
  // deux choix de suites ayant les limites annoncées : forme indéterminée si les résultats se contredisent
  'Reconnaître les formes indéterminées': (q, o) => {
    const t = +o.grab(q.statement, /t_n = (-?\d+)\$/)[1], n = 1e6, E = [{ u: n, v: -n * n, w: 1 / n }, { u: n * n, v: -n, w: 1 / n ** 3 }, { u: n, v: -2 * n, w: 1 / Math.sqrt(n) }, { u: 3 * n, v: -n, w: -1 / n }].map((e) => ({ ...e, t }));
    const classe = (x) => (x > 1e2 ? 'inf' : x < -1e2 ? '-inf' : Math.abs(x) < 1e-2 ? '0' : x.toFixed(2));
    return o.multi(q, (p) => { const l = [...p.matchAll(/([uvwt])_n/g)].map((m) => m[1]), op = /frac/.test(p) ? (a, b) => a / b : / \+ /.test(p) ? (a, b) => a + b : / - /.test(p) ? (a, b) => a - b : (a, b) => a * b; return new Set(E.map((e) => classe(op(e[l[0]], e[l[1]])))).size > 1; });
  },
  'Reconnaître la raison d\'une suite géométrique sur un nuage de points': (q) => { const h = hauteurs(q); return q.options.map((t) => { const r = N(t.match(/= (.*?)\$/)[1]); return h.every((v, n) => Math.abs(v - r ** n) < 0.0051); }); },
  // l'écart est divisé par 10 d'une colonne à la suivante : on prolonge le tableau
  'Conjecturer une limite avec un tableau de valeurs': (q, o) => { const v = o.grab(q.statement, /\| \$u_n\$ \| (.*?) \|\n?$|\| \$u_n\$ \| ([^\n]*)/m)[0].match(/\$[^$]*\$/g).slice(1).map((t) => N(t.replace(/\$/g, ''))); return Math.round((v[3] + (v[3] - v[2]) / 9) * 100) / 100; },

  // une affirmation est fausse si une suite d'essai la contredit
  'Bornée, monotone, convergente : juger des affirmations': (q, o) => {
    const P = ['u_n = 1 - \\dfrac{1}{n}', 'u_n = 2 - \\dfrac{1}{n}', 'u_n = (-1)^n', 'u_n = -2n', 'u_n = 3n^2', 'u_n = \\dfrac{2}{n}', 'u_n = \\dfrac{2 + (-1)^n}{n}', 'u_n = (-2)^n', 'u_n = n + 2(-1)^n'].map((t) => ({ u: suite(t), ...profil(suite(t)) })), non = (h, c) => !P.some((p) => h(p) && !c(p));
    return o.multi(q, (t) => {
      const M = +(t.match(/par \$(\d+)\$/) || [])[1];
      if (/^Toute suite croissante tend/.test(t)) return non((p) => p.croissante, (p) => p.infini);
      if (/croissante non majorée/.test(t)) return non((p) => p.croissante && !p.majoree, (p) => p.infini);
      if (/^Toute suite bornée/.test(t)) return non((p) => p.majoree && p.minoree, (p) => p.converge);
      if (/croissante et bornée/.test(t)) return non((p) => p.croissante && p.majoree && p.minoree, (p) => p.converge);
      if (/^Une suite croissante et majorée/.test(t)) return non((p) => p.croissante && p.limite <= M && p.converge, (p) => (/converge vers/.test(t) ? Math.abs(p.limite - M) < 1e-3 : p.limite <= M));
      if (/décroissante et majorée/.test(t)) return non((p) => p.decroissante, (p) => p.converge);
      if (/décroissante à termes positifs/.test(t)) return non((p) => p.decroissante && p.positive, (p) => p.converge);
      if (/^Si \$u_n < 1/.test(t)) return !/ell < 1/.test(t) && P[0].converge; // 1 - 1/n reste sous 1 et a pour limite 1
      if (/divergente/.test(t)) { const sans = P.some((p) => !p.converge && !p.infini && !(p.decroissante && !p.minoree)); return /aucune limite/.test(t) ? sans : !sans; }
      if (/^Si \$u_n \\(leqslant|geqslant) n/.test(t)) return non((p) => [1, 2, 3, 10, 101].every((n) => (/leqslant/.test(t) ? p.u(n) <= n : p.u(n) >= n)), (p) => p.infini);
      if (/cent premiers/.test(t)) return /ne change pas/.test(t);
      throw new Error('affirmation non lue : ' + t);
    });
  },
  // hypothèses lues dans l'énoncé, bornes évaluées à un rang lointain
  'Quel théorème permet de conclure ?': (q, o) => {
    const d = o.grab(q.statement, /suite \$\(u_n\)\$ : ([\s\S]*?)\.\n/)[1], n = 1e8;
    const val = (t) => { let s = 0; for (const m of t.replace(/\s/g, '').matchAll(/([+-]?)(?:\\dfrac\{(\d+)\}\{(n|\\sqrt\{n\})\}|(\\sqrt\{n\})|(\d*)(n(?:\^2)?)|(\d+))/g)) { const g = m[1] === '-' ? -1 : 1, x = (e) => (e === 'n' ? n : e === 'n^2' ? n * n : Math.sqrt(n)); s += g * (m[2] ? m[2] / x(m[3]) : m[4] ? x(m[4]) : m[6] ? (m[5] || 1) * x(m[6]) : +m[7]); } return s; };
    const enc = d.match(/\$([^$]*) \\leqslant u_n \\leqslant ([^$]*)\$/), inf = d.match(/u_n (?:\\geqslant|>) (?!u)([^$]*)\$/), sup = !enc && d.match(/u_n \\leqslant ([^$]*)\$/), croit = / croissante/.test(d) || /u_\{n\+1\} \\geqslant u_n/.test(d), decroit = /décroissante/.test(d);
    const nom = enc ? (Math.abs(val(enc[1]) - val(enc[2])) < 1e-2 ? /gendarmes/ : /Aucun/) : (croit && sup && Math.abs(val(sup[1])) < 1e3) || (decroit && inf && Math.abs(val(inf[1])) < 1e3) ? /monotone/ : (inf && val(inf[1]) > 1e3) || (sup && val(sup[1]) < -1e3) ? /comparaison/ : /Aucun/;
    return q.options.map((t) => nom.test(t));
  },
  // on essaie tous les entiers k, avec un terme très lointain
  'Retrouver un coefficient à partir de la limite': (q, o) => {
    const [, a, b, c, d] = o.grab(q.statement, /\\dfrac\{(k|-?\d+)n\^2 \+ (\d+)n\}\{(k|\d+)n\^2 \+ (\d+)\}/), [, s, x, y] = o.grab(q.statement, /\\lim u_n = (-?)\\dfrac\{(\d+)\}\{(\d+)\}/), l = (s ? -1 : 1) * x / y, n = 1e7;
    const K = [...Array(401).keys()].map((i) => i - 200).filter((k) => k && Math.abs(((a === 'k' ? k : +a) * n * n + b * n) / ((c === 'k' ? k : +c) * n * n + +d) - l) < 1e-4);
    if (K.length !== 1) throw new Error('valeurs de k : ' + K); return K[0];
  },

  // on lance la boucle pour chaque entier A, jusqu'à ce que les valeurs ne bougent plus guère
  'La boucle qui ne s\'arrête jamais': (q, o) => {
    const u0 = +o.grab(q.statement, /u = (\d+)\n/)[1], [, t, d] = o.grab(q.statement, /u = ([\d.]+) \* u \+ (\d+)/).map(Number), up = /while u < A/.test(q.statement);
    const finit = (A) => { let u = u0; for (let i = 0; i < 60; i++) { if (up ? u >= A : u <= A) return true; const w = t * u + d; if (Math.abs(w - u) < 0.02) return false; u = w; } return false; };
    let A = u0; while (finit(A)) A += up ? 1 : -1; return A;
  },
  'À partir de quel rang est-on proche de la limite ?': (q, o) => {
    const s = net(q.statement), f = s.match(/c_n = \\dfrac\{(\d+) \+ (\d+)n\}\{n\}/); let n = 1;
    if (f) { const c = Math.round(N(o.grab(s, /inférieur\*\* à \$([\d,]+)\$/)[1]) * 100); while (100 * (+f[1] + f[2] * n) >= c * n) n++; return n; }
    const [, h, d] = o.grab(s, /\\dfrac\{([^}]*)\}\{n \+ (\d+)\}/), l = +o.grab(s, /converge vers \$(-?\d+)\$/)[1], p = Math.round(1 / N(o.grab(s, /inférieur\*\* à \$([\d,]+)\$/)[1])), u = trinome(h);
    n = 0; while (p * Math.abs(u(n) - l * (n + +d)) >= n + +d) n++; return n;
  },
  'Démonstration du cours sur les limites à reconstituer': (q, o) => {
    const s = q.statement.split('**A.**')[0];
    return o.ordre(q, /Q\^n/.test(s) ? [/On pose \$Q/, /D'après le résultat/, /est l'inverse de cette suite/, /L'inverse d'une suite/] : /S_n/.test(s) ? [/q \\neq 1/, /La puissance/, /Le numérateur/, /On divise/] : /v_n/.test(s) ? [/Soit \$A\$/, /termes \$v_n\$/, /Dès que/, /donc aussi/, /était quelconque/] : [/On pose \$a/, /Bernoulli/, /membre de droite/, /Par comparaison/]);
  },
  // chaque suite est calculée : hypothèse vérifiée et conclusion fausse
  'Choisir un contre-exemple': (q, o) => { const a = o.grab(q.statement, /« (.*?)\. »/)[1], [, h, c] = AFFIRMATIONS.find(([re]) => re.test(a)), M = +(a.match(/\$(\d+)\$/) || [])[1]; return q.options.map((t) => { const p = profil(suite(t.replace(/\$/g, ''))); return h(p, M) && !c(p, M); }); },

  // on simule quatre cents prises pour chaque dose
  'Dose maximale d\'un médicament à long terme': (q, o) => { const e = +o.grab(q.statement, /élimine \$(\d+)\\/)[1] / 100, M = +o.grab(q.statement, /dépasser\*\* \$(\d+)\$/)[1]; const ok = (d) => { let u = d; for (let i = 0; i < 400; i++) { if (u > M + 1e-6) return false; u = (1 - e) * u + d; } return true; }; let d = 1; while (ok(d + 1)) d++; return d; },
  'Une seule valeur de $a$ rend la suite convergente': (q, o) => {
    const [, h, d] = o.grab(q.statement, /\\frac\{([^}]*(?:\^2)?[^}]*)\}\{n ([+-] \d+)\} - an/), f = trinome(h), D = +d.replace(' ', ''), u = (a, n) => f(n) / (n + D) - a * n, L = [];
    for (let a = -20; a <= 20; a++) if (Math.abs(u(a, 1e6) - u(a, 2e6)) < 0.01) L.push(Math.round(u(a, 1e6)));
    if (L.length !== 1) throw new Error('valeurs de a : ' + L.length); return L[0];
  },
  // aire ajoutée étape après étape
  'Colorier sans fin : vers quelle part du carré ?': (q) => { const [, n, k] = label(q).match(/partagé en (\d+) parties.*?colonnes\)\. (\d+) partie/).map(Number); let reste = 1, s = 0; for (let i = 0; i < 60; i++) { s += (reste * k) / n; reste /= n; } return fraction(s); },
  'Deux points fixes : quelle est la limite ?': (q, o) => { let u = +o.grab(q.statement, /u_0 = (\d+)\$/)[1]; const [, p, s] = o.grab(q.statement, /\\dfrac\{u_n\^2 \+ (\d+)\}\{(\d+)\}/).map(Number); for (let i = 0; i < 5000 && u < 1e6; i++) u = (u * u + p) / s; const r = u >= 1e6 ? '+\\infty' : String(Math.round(u)); return q.options.map((t) => t.replace(/\$/g, '').endsWith('= ' + r)); },
  // plus petit terme cherché parmi les n termes
  'Minorer une somme pour dépasser un seuil': (q, o) => {
    const s = q.statement, A = +o.grab(s, /m_n \\geqslant (\d+)\$/)[1], r = s.match(/\\frac\{(\d+)\}\{\\sqrt\{1\}\}/), c = r ? +r[1] : +o.grab(s, /S_n = \\frac\{(\d+)\}\{2\}/)[1], t = (k) => (r ? c / Math.sqrt(k) : (c * k) / (k + 1));
    for (let n = 1, min = Infinity; ; n++) { min = Math.min(min, t(n)); if (n * min >= A - 1e-9) return n; }
  }
};
