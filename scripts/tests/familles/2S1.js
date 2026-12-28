'use strict';
/** Recalcul indépendant des types propres à 2S1 : tout est relu dans l'énoncé affiché ou dans la description de la figure. */
const lab = (q) => (q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1].replace(/&#39;|&apos;/g, '\'');
const rows = (q) => q.statement.split('\n').filter((l) => /^\|/.test(l) && !/:---/.test(l)).map((l) => l.split('|').slice(1, -1).map((x) => x.trim()));
const nb = (s) => Number(String(s).replace(/\\,|[$\s\u202f%\\]/g, '').replace(/\{,\}/g, '.').replace(',', '.'));
const somme = (l) => l.reduce((a, b) => a + b, 0);
const ecrit = (x) => String(Math.round(x * 1e6) / 1e6).replace('.', ',');
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const irr = (a, b) => `${a / pgcd(a, b)}/${b / pgcd(a, b)}`;
/** Série développée d'après des classes : e[i] valeurs réparties également dans [a, b[ */
const bornes = (s) => { const m = s.match(/\[([^;]+);([^[]+)\[/); return [nb(m[1]), nb(m[2])]; };
const moust = (q) => { const m = lab(q).match(/Minimum (\d+) ; premier quartile (\d+) ; médiane (\d+) ; troisième quartile (\d+) ; maximum (\d+)/); return m.slice(1).map(Number); };
const croise = (q) => { const r = rows(q); return { col: r[0].slice(1, 3), lig: [r[1][0], r[2][0]].map((x) => x.replace(/\*/g, '')), e: [r[1], r[2]].map((l) => l.slice(1, 3).map(nb)) }; };
const contient = (t, l) => l.findIndex((re) => re.test(t));
const LIG = [/Seconde|adultes|matin|moins de 25/, /Première|enfants|après-midi|25 ans ou plus/];
const COL = [/à la cantine|(?:ont pris|qui ont pris) l'audioguide|par carte|en numérique/, /ailleurs|n'ont pas pris|sans audioguide|en espèces|sur papier/];

module.exports = {
  'Choisir le calcul d\'une moyenne': (q) => {
    const [v, e] = rows(q).map((l) => l.slice(1).map(nb)), serie = v.flatMap((x, i) => Array(e[i]).fill(x)), M = somme(serie) / serie.length;
    return q.options.map((t) => { const [, a, b] = t.match(/\\dfrac\{(.*)\}\{(.*)\}/), num = somme(a.split('+').map((x) => x.split('\\times').map(nb).reduce((x2, y) => x2 * y, 1))); return Math.abs(num / nb(b) - M) < 1e-9 && /times/.test(a); });
  },
  'Lire une boîte à moustaches': (q) => {
    const [a, b, c, d, e] = moust(q), t = q.statement.replace(/<svg[\s\S]*<\/svg>/, '').split('Quel').pop();
    return String(/écart interquartile/.test(t) ? d - b : /étendue/.test(t) ? e - a : /médiane/.test(t) ? c : /premier/.test(t) ? b : d);
  },
  'Repérer la population de référence': (q) => {
    const { e } = croise(q), t = q.statement.match(/« ([\s\S]*?) »/)[1];
    if (/^Sur l'ensemble/.test(t)) return String(somme(e.flat()));
    if (/^Parmi/.test(t)) { const j = contient(t.split(', quelle')[0], [COL[1], COL[0]]); return String(e[0][1 - j] + e[1][1 - j]); }
    const i = /Première|enfants|après-midi|25 ans ou plus/.test(t) ? 1 : 0; return String(somme(e[i]));
  },
  'Comparer des écarts types sans calcul': (q) => {
    const S = [...lab(q).matchAll(/effectifs ([\d, ]+)\./g)].map((m) => { const s = m[1].split(',').map(Number).flatMap((n, i) => Array(n).fill(i + 1)), M = somme(s) / s.length; if (s.length !== 20 || M !== 3) throw new Error('série inattendue'); return somme(s.map((x) => x * x)) / 20 - M * M; });
    const but = (/plus grand/.test(q.statement) ? Math.max : Math.min)(...S);
    return q.options.map((t) => (/égaux/.test(t) ? new Set(S).size === 1 : S[Number(t.match(/\d/)[0]) - 1] === but));
  },
  'Ce que dit une boîte à moustaches': (q, o) => {
    const [a, b, c, d, e] = moust(q);
    return o.multi(q, (t) => {
      const x = nb((t.match(/\$([^$]*)\$/) || [])[1]);
      if (/étendue/.test(t)) return x === e - a;
      if (/interquartile/.test(t)) return x === d - b;
      if (/moyenne/.test(t)) return false;
      if (/plus petite/.test(t)) return x === a;
      if (/la moitié.*inférieures ou égales/.test(t)) return x >= c;
      if (/la moitié.*strictement inférieures/.test(t)) return x > c;
      if (/un quart.*supérieures ou égales/.test(t)) return x <= d;
      if (/la moitié.*strictement supérieures/.test(t)) return x < c;
      throw new Error(t);
    });
  },
  'Moyenne à partir des moyennes de classes': (q) => {
    const r = rows(q).slice(1);
    r.forEach((l) => { const [a, b] = bornes(l[0]), m = nb(l[2]); if (!(m > a && m < b)) throw new Error('moyenne hors de sa classe'); });
    const s = r.flatMap((l) => Array(nb(l[1])).fill(nb(l[2]))); return ecrit(somme(s) / s.length);
  },
  'De l\'histogramme au polygone': (q) => {
    const C = [...lab(q).matchAll(/\[(\d+) ; (\d+)\[ : effectif (\d+)/g)].map((m) => m.slice(1).map(Number)), b = +q.statement.match(/d'abscisse \$(\d+)\$/)[1];
    const total = somme(C.map((c) => c[2])), apres = somme(C.filter((c) => c[0] >= b).map((c) => c[2])); return ecrit(100 - 100 * apres / total);
  },
  'Proportion de valeurs proches de la moyenne': (q) => {
    const L = q.statement.split('\n\n')[1].match(/\d+/g).map(Number), [m, s] = q.statement.match(/proportion\(L, (\d+), (\d+)\)/).slice(1).map(Number), k = /m - 2\*s <= x <= m \+ 2\*s/.test(q.statement) ? 2 : 1;
    if (L.length !== 10 || somme(L) / 10 !== m || somme(L.map((x) => (x - m) ** 2)) / 10 !== s * s) throw new Error('moyenne ou écart type inexact');
    return ecrit(L.filter((x) => (x - m) ** 2 <= (k * s) ** 2).length / 10);
  },
  'Une valeur mal saisie': (q) => {
    const [n, M, faux, vrai] = [...q.statement.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]), serie = [faux, ...Array(n - 1).fill((n * M - faux) / (n - 1))];
    serie[0] = vrai; return ecrit(somme(serie) / n);
  },
  'Des phrases sur un tableau croisé': (q, o) => {
    const { e } = croise(q), c = [e[0][0] + e[1][0], e[0][1] + e[1][1]], n = c[0] + c[1];
    return o.multi(q, (t) => {
      if (/^En proportion/.test(t)) { const [x] = t.split(' plus souvent'), i = /Première|enfants|après-midi|25 ans ou plus/.test(x) ? 1 : 0; return e[i][0] * somme(e[1 - i]) > e[1 - i][0] * somme(e[i]); }
      const p = nb(t.match(/\$([^$]*)\$/)[1]), i = /Première|enfants|après-midi|25 ans ou plus/.test(t) ? 1 : 0, j = COL[1].test(t) ? 1 : 0;
      const base = /^Sur l'ensemble/.test(t) ? n : /^Parmi/.test(t) ? c[j] : somme(e[i]);
      return Math.round(100 * e[i][j] / base) === p;
    });
  },
  'Estimer la médiane d\'une série en classes': (q) => {
    // l'aire de l'histogramme à gauche de x vaut la moitié du total : recherche par dichotomie
    const C = rows(q).slice(1).map((l) => [...bornes(l[0]), nb(l[1])]), n = somme(C.map((c) => c[2]));
    const F = (x) => somme(C.map(([a, b, e]) => e * Math.min(1, Math.max(0, (x - a) / (b - a)))));
    let a = C[0][0], b = C[C.length - 1][1]; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (F(m) < n / 2) a = m; else b = m; }
    return ecrit(a);
  },
  'Changer de population de référence': (q) => {
    const [n, x, y, z] = [...q.statement.matchAll(/\$(\d+)(?:\\,\\%)?\$/g)].map((m) => +m[1]);
    const a = n * x * y, b = n * (100 - x) * z; if (a % 1e4 || b % 1e4) throw new Error('effectif non entier'); return irr(a, a + b);
  },
  'Un effectif effacé': (q) => {
    const r = rows(q).slice(1).map((l) => [nb(l[0]), /n/.test(l[1]) ? null : nb(l[1])]), M = nb(q.statement.match(/moyenne de cette série est \$([^$]*)\$/)[1]);
    const ok = Array.from({ length: 200 }, (_, n) => n).filter((n) => Math.abs(somme(r.map(([v, e]) => (v - M) * (e === null ? n : e)))) < 1e-9);
    if (ok.length !== 1) throw new Error('effectif non déterminé'); return String(ok[0]);
  },
  'La plus grande valeur possible': (q) => {
    const n = /^Cinq/.test(q.statement) ? 5 : 7, g = (re) => +q.statement.match(re)[1], a = g(/petit est \$(\d+)/), m = g(/médiane est \$(\d+)/), M = g(/moyenne est \$(\d+)/);
    // essai de tous les maximums : les autres valeurs, comprises entre leurs bornes, peuvent-elles compléter la somme ?
    const h = (n - 1) / 2; let best = -1;
    for (let x = m; x < n * M; x++) { const reste = n * M - x - m - a, min = (h - 1) * a + (h - 1) * m, max = (h - 1) * m + (h - 1) * x; if (reste >= min && reste <= max) best = x; }
    return String(best);
  }
};
