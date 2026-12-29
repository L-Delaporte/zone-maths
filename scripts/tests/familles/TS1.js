'use strict';
/** TS1 : chaque réponse est retrouvée d'après le seul énoncé affiché. Les lois sont construites épreuve après épreuve, sans coefficient binomial. */
const v = (s) => Number(String(s).replace(/\{,\}/g, '.').replace(/\\,/g, '').replace(',', '.'));
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const ar = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
const fr = (x, d = 6) => String(ar(x, d)).replace('.', ',');
/** Loi du nombre de succès, une épreuve à la fois */
const loi = (n, p) => { let l = [1]; for (let i = 0; i < n; i++) l = Array.from({ length: l.length + 1 }, (_, k) => (l[k] || 0) * (1 - p) + (l[k - 1] || 0) * p); return l; };
const somme = (l, ok) => l.reduce((s, x, k) => s + (ok(k) ? x : 0), 0);
const B = (s) => s.match(/mathcal\{B\}\((\d+) ; ([\d{},]+)\)/).slice(1).map(v);
/** Condition lue dans « X \ge 3 », « 3 \le X \le 5 » */
const cond = (s) => {
  const d = s.match(/(\d+) \\le X \\le (\d+)/); if (d) return (x) => x >= +d[1] && x <= +d[2];
  const [, o, k] = s.match(/X (\\ge|\\le|>|<|=) (\d+)/); return (x) => ({ '\\ge': x >= +k, '\\le': x <= +k, '>': x > +k, '<': x < +k, '=': x === +k }[o]);
};
/** Condition lue dans une phrase : « au moins 3 », « 3 colis ou plus », « compris entre 3 et 5 » */
const phrase = (s) => {
  let m = s.match(/compris entre \$(\d+)\$ et \$(\d+)\$/); if (m) return (x) => x >= +m[1] && x <= +m[2];
  m = s.match(/« \$(\d+)\$ .*? ou (plus|moins)/); if (m) return (x) => (m[2] === 'plus' ? x >= +m[1] : x <= +m[1]);
  m = s.match(/« (au moins|au plus|plus de|moins de) \$(\d+)\$/); return (x) => ({ 'au moins': x >= +m[2], 'au plus': x <= +m[2], 'plus de': x > +m[2], 'moins de': x < +m[2] }[m[1]]);
};
/** Situation « n objets, chacun avec la probabilité p » */
const cas = (s) => [+s.match(/\$(\d+)\$/)[1], v(s.match(/avec la probabilité \$([\d{},]+)\$/)[1])];
const calcul = (e, l) => { const F = (k) => somme(l, (x) => x <= k), t = [...e.matchAll(/P\(X \\le (\d+)\)/g)].map((m) => F(+m[1])); if (/P\(X = /.test(e)) return l[+e.match(/X = (\d+)/)[1]]; return /1 - /.test(e) ? 1 - t[0] : t.length > 1 ? t[0] - t[1] : t[0]; };
const irr = (a, b) => { const g = (x, y) => (y ? g(y, x % y) : x), d = g(a, b); return `${a / d}/${b / d}`; };

module.exports = {
  'Lire une probabilité sur un diagramme en bâtons': (q) => { const l = [...label(q).matchAll(/Valeur (\d+) : ([\d,]+)/g)].map((m) => v(m[2])); return fr(somme(l, cond(q.statement.match(/calculer \$P\((.*?)\)\$/)[1])), 2); },
  'Traduire une phrase par une inégalité': (q) => { const f = phrase(q.statement.split('événement')[1]); return q.options.map((t) => { const g = cond(t); return Array.from({ length: 31 }, (_, x) => x).every((x) => f(x) === g(x)); }); },
  'Schéma de Bernoulli ou non ?': (q) => q.options.map((t) => (!/sans remise|sans les remettre|d'une classe|jusqu|somme|plus grand|fatigue|truquée|lendemain|confiance/.test(t) && /\$X\$ compte/.test(t)) !== /ne suit-elle pas/.test(q.statement)),
  "Probabilité d'un chemin de l'arbre": (q) => { const [, a, b, ch] = label(q).match(/branche S porte ([\d,]+) et la branche S barre porte ([\d,]+)\. Chemin en trait épais : (.*)\./); return fr(ch.split(', puis ').reduce((s, x) => s * (x === 'S' ? v(a) : v(b)), 1)); },
  "Loi du nombre d'échecs": (q) => { const [n, p] = /mathcal\{B\}\(\d/.test(q.statement) ? B(q.statement) : cas(q.statement), l = loi(n, p).reverse(), E = somme(l.map((x, k) => k * x), () => true); return `(${l.length - 1};${fr(E / n)})`; },
  'Quelle valeur lire sur la calculatrice ?': (q) => { const l = loi(...cas(q.statement)), x = somme(l, phrase(q.statement.split("l'événement")[1])); return q.options.map((t) => Math.abs(calcul(t, l) - x) < 1e-9); },
  'Calculer avec une table de probabilités cumulées': (q) => fr(somme(loi(...B(q.statement)), cond(q.statement.match(/calculer \$P\((.*?)\)\$/)[1])), 4),
  'Associer un diagramme à une loi binomiale': (q) => { const h = [...label(q).matchAll(/(\d+) : (presque 0|[\d,]+)/g)].map((m) => (m[2] === 'presque 0' ? 0 : v(m[2]))); return q.options.map((t) => { const l = loi(...B(t)); return l.length === h.length && l.every((x, k) => Math.abs(x - h[k]) < 0.0052); }); },
  'Deux épreuves indépendantes différentes': (q) => {
    const [a, b] = [...q.statement.matchAll(/avec la probabilité \$([\d{},]+)\$/g)].map((m) => v(m[1])), f = q.statement.split('Quelle est')[1]; let s = 0;
    for (const x of [0, 1]) for (const y of [0, 1]) if (/exactement/.test(f) ? x + y === 1 : /au moins/.test(f) ? x + y > 0 : x + y === 0) s += (x ? a : 1 - a) * (y ? b : 1 - b);
    return fr(s);
  },
  "Retrouver p à partir d'une probabilité": (q) => {
    const s = q.statement, n = { deux: 2, trois: 3, quatre: 4 }[s.match(/(deux|trois|quatre)/)[1]], x = v(s.match(/est \$([\d{},]+)\$\. Quelle/)[1]), f = s.match(/La probabilité qu'il (.*?) est \$/)[1];
    const sol = Array.from({ length: 99 }, (_, i) => (i + 1) / 100).filter((p) => { const l = loi(n, p); return Math.abs((/^ne|n'arrive jamais/.test(f) ? l[0] : /au moins/.test(f) ? 1 - l[0] : l[n]) - x) < 1e-9; });
    if (sol.length !== 1) throw new Error('p introuvable'); return fr(sol[0]);
  },
  'Première ligne fausse : probabilité cumulée': (q) => {
    const s = q.statement, [n, p] = cas(s), L = s.split('**Ligne ').slice(1), [m, x] = B(L[0]), f = phrase(s.split("l'événement")[1]), g = cond(L[1]), tous = Array.from({ length: n + 1 }, (_, i) => i);
    if (m !== n || Math.abs(x - p) > 1e-9) return '1';
    if (!tous.every((i) => f(i) === g(i))) return '2';
    const k = +L[2].match(/P\(X \\le (\d+)\)/)[1], g3 = cond(L[2]); if (!tous.every((i) => g3(i) === i > k)) return '3';
    const [, a, b] = L[3].match(/approx 1 - ([\d{},]+) = ([\d{},]+)\$/).map(v);
    if (Math.abs(1 - a - b) > 1e-9) return '4'; throw new Error('aucune ligne fausse');
  },
  "Construire d'abord l'épreuve de Bernoulli": (q) => { const s = q.statement, [a, b] = [...s.matchAll(/avec la probabilité \$([\d{},]+)\$/g)].map((m) => v(m[1])).concat(v((s.match(/, (?:la seconde|à la sécheresse) avec la probabilité \$([\d{},]+)\$/) || [0, 0])[1])), n = +s.match(/(?:suit|joue|compte) \$(\d+)\$/)[1]; return fr(loi(n, a * b)[+s.match(/exactement \$(\d+)\$/)[1]], 3); },
  "Étapes d'un raisonnement à remettre dans l'ordre": (q, o) => (/démontrer/.test(q.statement) ? o.ordre(q, [/^On considère une issue/, /^Les épreuves sont indépendantes/, /^Ce produit ne dépend/, /^Il reste à compter/, /^Ces \$\d+\$ issues/]) : o.ordre(q, [/^Le nombre \$X\$/, /^On passe au contraire/, /^La condition/, /^On applique/, /^On divise/, /^Ce quotient/])),
  'Ce que calcule une simulation': (q) => {
    const s = q.statement.replace(/&lt;/g, '<').replace(/&gt;/g, '>'), n = +s.match(/for i in range\((\d+)\)/)[1], p = +s.match(/random\(\) < ([\d.]+)/)[1], l = loi(n, p), m = s.match(/if essai\(\) (>=|<=|==|>|<) (\d+)/);
    const E = somme(l.map((x, k) => k * x), () => true), x = m ? somme(l, (k) => ({ '>=': k >= +m[2], '<=': k <= +m[2], '==': k === +m[2], '>': k > +m[2], '<': k < +m[2] }[m[1]])) : E;
    return q.options.map((t) => Math.abs((/E\(X\)/.test(t) ? E : somme(l, cond(t))) - x) < 1e-9);
  },
  'Combien faut-il en prévoir ?': (q) => { const s = q.statement, l = loi(...cas(s)), a = v(s.match(/inférieure ou égale à \$([\d{},]+)\$/)[1]); let k = l.length - 1, t = 0; while (t + l[k] <= a) t += l[k--]; return String(k); },
  'Choisir la règle la plus favorable': (q) => { const s = q.statement, p = v(s.match(/avec la probabilité \$([\d{},]+)\$/)[1]), R = s.split('**').filter((x) => /^ : /.test(x)).map((t) => { const n = +t.match(/\$(\d+)\$/)[1], m = t.match(/au moins \$(\d+)\$/), k = m ? +m[1] : n; return somme(loi(n, p), (x) => x >= k); }); if (R.length !== 2) throw new Error('deux règles attendues'); return fr(Math.max(...R), 3); },
  "Nombre maximal d'épreuves sans incident": (q) => { const s = q.statement, p = v(s.match(/avec la probabilité \$([\d{},]+)\$/)[1]), a = v(s.match(/supérieure ou égale à \$([\d{},]+)\$/)[1]); let n = 0, x = 1; while (x * (1 - p) >= a) { x *= 1 - p; n++; } return String(n); },
  'Rendre un résultat le plus probable possible': (q) => { const s = q.statement, n = +s.match(/\$(\d+)\$/)[1], k = +s.match(/exactement \$(\d+)\$/)[1]; let best = 0, j = 0; for (let i = 1; i < 60 * n; i++) { const x = loi(n, i / (60 * n))[k]; if (x > best) { best = x; j = i; } } return irr(j, 60 * n); }
};
