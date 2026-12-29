'use strict';
/** TC1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (intégrales numériques, séries, comptage). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const D = (s) => Number(String(s).replace(/\{,\}|,/g, '.').replace(/[\\ \u202f]/g, ''));
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const irr = (n, d) => { const g = pgcd(n, d); return d === g ? String(n / g) : `${n / g}/${d / g}`; };
const r = (x, n) => Math.round(x * 10 ** n) / 10 ** n;
const NB = '([\\d{},]+)';
const lis = (s, motif) => { const m = s.match(new RegExp(motif.replace(/NB/g, NB))); if (!m) throw new Error(`non lu : ${motif}`); return m.slice(1).map(D); };

module.exports = {
  // mots de la situation, sans regarder les choix numérotés
  'Quelle loi pour cette situation ?': (q) => {
    const s = q.statement, c = /premier \$6\$|première réponse/.test(s) ? /géométrique/ : /nombre de (\$6\$|pièces)/.test(s) ? /binomiale/ : /(rang de l'as|numéro de cet élève)/.test(s) ? /entiers/ : /corde|exactement toutes/.test(s) ? /intervalle/ : /Des appels|ne s'use pas/.test(s) ? /exponentielle/ : null;
    return q.options.map((t) => c.test(t));
  },
  // aire numérique sous la même forme de hauteur 1
  "Hauteur d'une densité": (q, o) => {
    const l = label(q), m = l.match(/sur \[([\d,]+) ; ([\d,]+)\]/), a = D(m[1]), b = D(m[2]), u = (x) => (x - a) / (b - a);
    const f = /horizontal/.test(l) ? () => 1 : /brisée/.test(l) ? (x) => 1 - Math.abs(2 * u(x) - 1) : /segment qui monte/.test(l) ? u : (x) => 1 - u(x);
    return r(1 / o.simpson(f, a, b), 6);
  },
  // sommes de probabilités, sans la formule de l'espérance
  "Lire le diagramme d'une loi géométrique": (q) => {
    const p = D(label(q).match(/hauteur ([\d,]+)\./)[1]), P = []; let reste = 1;
    for (let k = 1; k < 2000; k++) { P[k] = reste * p; reste -= P[k]; }
    return r(/P\(X = 2\)\$\./.test(q.statement) ? P[2] : /P\(X > 2\)/.test(q.statement) ? 1 - P[1] - P[2] : P.reduce((s, x, k) => s + k * x, 0), 6);
  },
  'Avec ou sans le signe égal': (q, o) => {
    const [a, u] = lis(q.statement, 'P\\(X \\\\le (\\d+)\\) = NB'), [b, w] = lis(q.statement.split(' et ')[1], 'P\\(X \\\\le (\\d+)\\) = NB'), [p] = lis(q.statement, 'paramètre \\$NB\\$');
    const G = (k) => (1 - p) ** (k - 1), F = { [a]: u, [b]: w }; // P(Y >= k)
    return o.multi(q, (t) => {
      let m;
      if (/aire/.test(t)) return Math.abs(lis(t, 'vaut \\$NB\\$')[0] - (w - u)) < 1e-9;
      if (/P\(Y/.test(t)) return Math.abs(G(3) - (/P\(Y > 3\)/.test(t) ? G(4) : G(3))) < 1e-9;
      if (/f\(/.test(t)) return false;
      if ((m = t.match(/P\(X = \d+\) = 0/))) return true;
      if ((m = t.match(/P\(X < (\d+)\) < ([\d{},]+)/))) return F[m[1]] < D(m[2]) - 1e-9;
      m = t.match(/P\(X (<|>|\\ge) (\d+)\) = ([\d{},]+)/);
      return Math.abs((m[1] === '<' ? F[m[2]] : 1 - F[m[2]]) - D(m[3])) < 1e-9;
    });
  },
  "Lire la courbe d'une fonction de répartition": (q) => {
    const P = [...label(q).matchAll(/\((\d+) ; ([\d,]+)\)/g)].map((m) => [+m[1], D(m[2])]), F = (x) => P.find((z) => z[0] === x)[1], s = texte(q);
    if (/est dépassée/.test(s)) { const [t] = lis(s, 'probabilité \\$NB\\$ \\?'); return P.find((z) => Math.abs(z[1] + t - 1) < 1e-9)[0]; }
    if (/P\(X > /.test(s)) return r(1 - F(lis(s, 'X > (\\d+)')[0]), 6);
    const [c, d] = lis(s, 'P\\((\\d+) \\\\le X \\\\le (\\d+)\\)'); return r(F(d) - F(c), 6);
  },
  // e^(-λt), avec λ = ln 2 / h
  'Compter en demi-vies': (q) => {
    const s = q.statement, [h] = lis(s, 'demi-vie est de \\$NB\\$'), L = Math.LN2 / h;
    if (/égale à/.test(s)) { const [, n] = lis(s, 'dfrac\\{(\\d+)\\}\\{(\\d+)\\}'); return r(Math.log(n) / L, 6); }
    const t = /pendant/.test(s) ? lis(s, 'pendant les \\$NB\\$')[0] : /avant/.test(s) ? lis(s, 'avant \\$NB\\$')[0] : lis(s, 'au bout de \\$NB\\$')[0];
    const N = Math.round(Math.exp(L * t)); return /encore présent au bout de \$[\d{},]+\$ [a-z]+ \?/.test(s) ? irr(1, N) : irr(N - 1, N);
  },
  'Deux attentes à la suite': (q, o) => {
    const s = texte(q), [m] = lis(s, 'toutes les \\$(\\d+)\\$'), [c] = lis(s, 'de \\$(\\d+)\\$ minutes en tout'), f = (x) => (x < m ? x : 2 * m - x) / (m * m);
    const P = c < m ? o.simpson(f, 0, c) : o.simpson(f, 0, m) + o.simpson(f, m, c);
    return irr(Math.round((/moins de/.test(s) ? P : 1 - P) * 2 * m * m), 2 * m * m);
  },
  // dichotomie sur p
  'Retrouver une loi géométrique': (q) => {
    const s = q.statement, m = s.match(/P\(X (>|\\le) (\d+)\) = ([\d{},]+)/), S = m[1] === '>' ? D(m[3]) : 1 - D(m[3]); let a = 0, b = 1;
    for (let i = 0; i < 60; i++) { const p = (a + b) / 2; let x = 1; for (let k = 0; k < +m[2]; k++) x *= 1 - p; if (x > S) a = p; else b = p; }
    return r(/espérance/.test(s) ? 1 / a : a, 5);
  },
  // la fonction est évaluée sur des nombres régulièrement répartis entre 0 et 1, ou étape par étape
  'Moyenne affichée par une simulation': (q) => {
    const s = q.statement; let m;
    if ((m = s.match(/while random\(\) (<|>=) ([\d.]+)/))) { const go = m[1] === '<' ? +m[2] : 1 - m[2]; let E = 0, x = 1; for (let n = 1; n < 3000; n++) { E += n * x * (1 - go); x *= go; } return r(E, 4); }
    const M = 400000; let f;
    if ((m = s.match(/int\((\d+) \* random\(\)\)( \+ 1)?/))) f = (u) => Math.floor(+m[1] * u) + (m[2] ? 1 : 0);
    else if ((m = s.match(/return (\d+) \+ (\d+) \* random/))) f = (u) => +m[1] + m[2] * u;
    else { m = s.match(/-log\(1 - random\(\)\) \/ ([\d.]+)/); f = (u) => -Math.log(1 - u) / m[1]; }
    let S = 0; for (let i = 0; i < M; i++) S += f((i + 0.5) / M); return r(S / M, 3);
  },
  "Bénéfice moyen avec une garantie": (q, o) => {
    const s = q.statement, [E] = lis(s, 'espérance \\$(\\d+)\\$'), [B] = lis(s, 'rapporte \\$(\\d+)\\$'), [g] = lis(s, 'les \\$(\\d+)\\$ ans'), [R] = lis(s, 'réparation à \\$(\\d+)\\$'), P = o.simpson((t) => Math.exp(-t / E) / E, 0, g);
    return r((B - R) * P + B * (1 - P), 2);
  },
  // espérance = aire sous la courbe de P(Z > t)
  "Première panne d'une installation": (q, o) => {
    const s = q.statement, d = s.match(/espérances \$(\d+)\$ et \$(\d+)\$/), E = d ? [+d[1], +d[2]] : Array(lis(s, 'utilise \\$(\\d+)\\$')[0]).fill(lis(s, "espérance \\$(\\d+)\\$")[0]);
    return r(o.simpson((t) => E.reduce((x, e) => x * Math.exp(-t / e), 1), 0, 25 * Math.min(...E), 20000), 4);
  },
  // points de cassure régulièrement répartis, au milieu des mailles
  'Casser une baguette au hasard': (q) => {
    const s = q.statement, [L] = lis(s, 'de \\$(\\d+)\\$ cm se casse'), k = s.match(/au moins \$(\d+)\$ fois/), m = s.match(/chacun au moins \$(\d+)\$/), d = s.match(/dépasse \$(\d+)\$/);
    const M = 2 * L * (k ? +k[1] + 1 : 1) * 4; let n = 0;
    for (let i = 0; i < M; i++) { const x = (i + 0.5) * L / M, a = Math.min(x, L - x), b = L - a; if (k ? b >= k[1] * a : m ? a >= +m[1] : b - a > +d[1]) n++; }
    return irr(n, M);
  },
  "Démonstration à remettre dans l'ordre": (q, o) => o.ordre(q, /sans mémoire\. On note/.test(q.statement) ? [/^L'absence/, /premier terme/, /terme général/, /^On remplace/, /^On factorise/]
    : /P_\{T > s\}/.test(q.statement) ? [/^La formule/, /entraîne/, /^On écrit/, /^On simplifie/, /^On reconnaît/]
      : /\\ln\(1 - U\)/.test(q.statement) ? [/s'écrit/, /^On multiplie/, /^On applique/, /^On isole/, /^Comme \$U\$/]
        : /est une densité sur/.test(q.statement) ? [/primitive de/, /grâce à elle/, /^Quand/, /aire totale/] : [/Par définition/, /avec la primitive/, /^On factorise/, /^On simplifie/])
};
