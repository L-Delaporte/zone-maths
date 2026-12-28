'use strict';
/** 5D2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (listes d'issues, simulation du pire cas, essais). */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const suite = (n) => Array.from({ length: n }, (_, i) => i + 1);
/** Numéros de 1 à n qui réalisent « obtenir… » : chaque condition de la phrase est lue séparément */
const issues = (t, n) => {
  const C = [];
  const lit = (re, f) => { const m = t.match(re); if (m) C.push((x) => f(x, +m[1])); };
  lit(/nombre pair/, (x) => /[02468]$/.test(x)); lit(/nombre impair/, (x) => /[13579]$/.test(x));
  lit(/multiple de \$(\d+)\$/, (x, m) => Number.isInteger(x / m)); lit(/diviseur de \$(\d+)\$/, (x, m) => Number.isInteger(m / x));
  lit(/strictement supérieur à \$(\d+)\$/, (x, m) => x - m > 0); lit(/supérieur ou égal à \$(\d+)\$/, (x, m) => x - m >= 0);
  lit(/strictement inférieur à \$(\d+)\$/, (x, m) => m - x > 0); lit(/inférieur ou égal à \$(\d+)\$/, (x, m) => m - x >= 0);
  if (C.length !== (/ (\*\*)?et(\*\*)? strictement/.test(t) ? 2 : 1)) throw new Error(`événement non lu : ${t}`);
  return suite(n).filter((x) => C.every((f) => f(x)));
};
/** Les issues citées ont-elles toutes la même chance ? On compte les cas qui donnent chacune. */
const egales = (t) => {
  if (/billes/.test(t)) { const [a, b] = t.match(/\d+/g); return a === b; }
  if (/lettres du mot/.test(t)) { const w = t.match(/mot ([A-Z]+)/)[1]; return new Set(w).size === w.length; }
  if (/roue/.test(t)) return /secteurs égaux, chacun d'une couleur différente/.test(t);
  if (/dé équilibré/.test(t)) return !/autre nombre/.test(t);
  if (/bouchon|chaussure/.test(t)) return false;
  if (/élèves/.test(t)) return true;
  throw new Error(`expérience non lue : ${t}`);
};
const cartes = (q) => +q.statement.match(/(?:parmi) \$(\d+)\$ (?:jetons|cartes) numérotée?s/)[1];

module.exports = {
  'Des issues qui ont la même chance': (q) => q.options.map((t) => egales(t) !== /n'ont pas/.test(q.statement)),
  'Écrire des chances en décimal ou en pourcentage': (q, o) => { const [, k, n] = o.grab(q.statement, /\$(\d+)\$ chances? sur \$(\d+)\$/).map(Number), p = Math.round(1e6 * k / n) / 1e6; return /en pourcentage/.test(q.statement) ? Math.round(p * 1e6) / 1e4 : p; },
  'Des nombres qui peuvent être des probabilités': (q, o) => o.multi(q, (t) => {
    const f = t.match(/dfrac\{(\d+)\}\{(\d+)\}/), v = f ? f[1] / f[2] : Number(t.replace(/[$\\%]/g, '').replace('{,}', '.').replace(/^,|,$/g, '')) / (/%/.test(t) ? 100 : 1);
    if (Number.isNaN(v)) throw new Error(`nombre non lu : ${t}`);
    return v >= 0 && v <= 1;
  }),
  'Un événement marqué sur l\'échelle': (q) => { const [n, k] = label(q).match(/partagée en (\d+) parts égales\. Un point est placé (\d+)/).slice(1).map(Number); if (cartes(q) !== n) throw new Error('échelle'); return q.options.map((t) => issues(t, n).length === k); },
  'Roue à secteurs inégaux : compter les parts': (q, o) => { const l = label(q), P = [...l.matchAll(/(rouge|bleu|vert|orange), (\d+) parts?/g)], c = o.grab(q.statement, /couleur « (\S+) » \?/)[1], n = +l.match(/en (\d+) parts/)[1]; if (P.reduce((s, m) => s + +m[2], 0) !== n) throw new Error('parts'); return irr(+P.find((m) => m[1] === c)[2], n); },
  'Quel événement est représenté ?': (q) => { const n = cartes(q), vu = label(q).split('point : ')[1].match(/\d+/g).join(); return q.options.map((t) => issues(t, n).join() === vu); },
  'Du moins probable au plus probable': (q, o) => {
    const p = (t) => { const N = (t.match(/\$(\d+)\$/g) || []).map((x) => +x.slice(1, -1));
      if (/Obtenir \$7\$|n'a que des boules/.test(t)) return 0;
      if (/dix fois/.test(t)) return Math.pow(1 / 6, 10);
      if (/seule boule/.test(t)) return 1 / N[0];
      if (/loto/.test(t)) return 1 - 1 / 19e6;
      if (/plus petit que/.test(t)) return 1;
      if (/pile/.test(t)) return 0.5;
      if (/Ne pas obtenir/.test(t)) return (N[1] - 1) / N[1];
      if (/roue/.test(t)) return N[1] / N[0];
      if (/Obtenir \$[1-6]\$ avec un dé équilibré à six faces/.test(t)) return 1 / 6;
      throw new Error(`événement non lu : ${t}`); };
    const L = o.propositions(q).map(([l, t]) => [l, p(t)]).sort((a, b) => a[1] - b[1]);
    if (L.some((x, i) => i && x[1] - L[i - 1][1] < 1e-9)) throw new Error('ex æquo');
    return L.map((x) => x[0]).join('');
  },
  'Après une longue série': (q, o) => {
    const s = q.statement;
    if (/dé équilibré/.test(s)) { const n = +o.grab(s, /à \$(\d+)\$ faces/)[1], c = +o.grab(s, /suite sur \$(\d+)\$/)[1]; return irr(suite(n).filter((x) => (x === c) !== /ne pas/.test(s)).length, n); }
    if (/roue/.test(s)) { const [, n, f] = o.grab(s, /a \$(\d+)\$ secteurs égaux : \$(\d+)\$/); return irr(+f, +n); }
    const [, r, b] = o.grab(s, /\$(\d+)\$ boules rouges et \$(\d+)\$ boules noires/).map(Number); return irr(r, r + b);
  },
  'Un élève tiré au sort dans un tableau': (q, o) => {
    const L = q.statement.split('\n').filter((l) => /^\| \*\*/.test(l)).map((l) => l.match(/\$(\d+)\$/g).map((x) => +x.slice(1, -1))), e = o.grab(q.statement, /que cet élève (.*?) \?/)[1];
    const i = /en 5e B|externe|en 4e/.test(e) ? 1 : /en 5e|demi-pensionnaire/.test(e) ? 0 : -1, j = /à pied|chorale|anglais/.test(e) ? 0 : /en bus|théâtre|espagnol/.test(e) ? 1 : /à vélo|échecs|allemand/.test(e) ? 2 : -1;
    let f = 0, n = 0; L.forEach((l, a) => l.forEach((v, b) => { n += v; if ((i < 0 || a === i) && (j < 0 || b === j)) f += v; })); return irr(f, n);
  },
  'La boule tirée n\'est pas remise': (q, o) => {
    const [, r, R, b, B] = o.grab(q.statement, /contient \$(\d+)\$ boules (\S+?)s et \$(\d+)\$ boules (\S+?)s,/), sac = [...Array(+r).fill(R), ...Array(+b).fill(B)];
    for (const m of o.grab(q.statement, /déjà tiré (.*?), \*\*sans/)[1].matchAll(/\$(\d+)\$ boules? (rouge|noire|verte|jaune|bleue|blanche)/g)) for (let i = 0; i < +m[1]; i++) sac.splice(sac.indexOf(m[2]), 1);
    const c = o.grab(q.statement, /qu'elle soit (\S+) \?/)[1]; return irr(sac.filter((x) => x === c).length, sac.length);
  },
  'Défi : être certain du résultat': (q, o) => { // le plus grand tirage qui échoue encore, puis un jeton de plus
    const L = [...q.statement.matchAll(/\$(\d+)\$ jetons (rouge|bleu|vert|noir|blanc)s/g)].map((m) => [m[2], +m[1]]), but = o.grab(q.statement, /d'avoir (.*?) \?/)[1], c = (but.match(/un jeton (rouge|bleu|vert|noir|blanc)/) || [])[1];
    const ok = (t) => (c ? t[L.findIndex((l) => l[0] === c)] > 0 : /deux jetons/.test(but) ? Math.max(...t) > 1 : /trois jetons/.test(but) ? Math.max(...t) > 2 : Math.min(...t) > 0);
    let pire = 0; const essai = (t) => { if (t.length < L.length) { for (let i = 0; i <= L[t.length][1]; i++) essai([...t, i]); } else if (!ok(t)) pire = Math.max(pire, t.reduce((a, b) => a + b, 0)); }; essai([]);
    return pire + 1;
  },
  'Défi : inventer une règle équitable': (q, o) => { const n = cartes(q), A = issues(o.grab(q.statement, /gagne si on tire (.*?)\.\n/)[1], n); return q.options.map((t) => { const B = issues(t, n); return B.length === A.length && new Set([...A, ...B]).size === 2 * A.length; }); },
  'Défi : un ajout qui change les chances': (q, o) => { // essais successifs sur le nombre de boules de la première couleur
    const m = +o.grab(q.statement, /chance sur \$(\d+)\$ de tirer/)[1], k = +o.grab(q.statement, /ajoute \$(\d+)\$/)[1];
    for (let r = 1; r < 500; r++) { const n = m * r; if (2 * (r + k) === n + k) return /en tout/.test(q.statement) ? n : n - r; }
    throw new Error('sans solution');
  }
};
