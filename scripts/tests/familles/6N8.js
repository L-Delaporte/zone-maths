'use strict';
/** 6N8 : chaque réponse est retrouvée d'après le seul énoncé affiché, par essais ou par comptage, sans la formule du générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/&#39;/g, "'");
const som = (l) => l.reduce((s, x) => s + x, 0);
const calc = (t, x) => {
  const J = t.replace(/\\square/g, ` ${x} `).replace(/\\times/g, '*').replace(/\\div/g, '/').match(/\d+|[-+*/()]/g); let i = 0;
  const atome = () => { if (J[i] === '(') { i++; const v = somme(); i++; return v; } return +J[i++]; };
  const produit = () => { let v = atome(); while (J[i] === '*' || J[i] === '/') v = J[i++] === '*' ? v * atome() : v / atome(); return v; };
  const somme = () => { let v = produit(); while (J[i] === '+' || J[i] === '-') v = J[i++] === '+' ? v + produit() : v - produit(); return v; };
  return somme();
};
const juste = (eq, x) => { const [g, d] = eq.replace(/\$/g, '').split('='); return Math.abs(calc(g, x) - calc(d, x)) < 1e-9; };
/** Le seul entier de 0 à 400 qui convient */
const seul = (f) => { const l = []; for (let x = 0; x <= 400; x++) if (f(x)) l.push(x); if (l.length !== 1) throw new Error(`${l.length} valeurs possibles`); return l[0]; };
const plateaux = (q) => label(q).match(/gauche : ([^.]*)\. Plateau de droite : ([^.]*)\./).slice(1).map((t) => (x) => som((t.match(/\d+ (?:boîtes?|kg)/g) || []).map((m) => parseInt(m, 10) * (/kg/.test(m) ? 1 : x))));
const execute = (t, x) => { let v = x; for (const [, op, k] of t.matchAll(/(multiplier par|ajouter) \$(\d+)\$/gi)) v = /^m/i.test(op) ? v * k : v + +k; return v; };
const cases = (l, c) => { let n = 0; for (let i = 0; i < l; i++) for (let j = 0; j < c; j++) n++; return n; };

module.exports = {
  'Le même résultat des deux côtés': (q) => { const eq = q.statement.match(/\$\$(.*?)\$\$/)[1]; return seul((x) => juste(eq, x)); },
  'Une boîte sur une balance': (q) => { const [g, d] = plateaux(q); return seul((x) => g(x) === d(x)); },
  // une égalité convient si, avec les parts dessinées, elle est vraie pour la seule valeur qui remplit la bande
  'Quelle égalité pour ce dessin ?': (q) => {
    const [, tot, l] = label(q).match(/totale (\d+), partagée en \d+ parts : (.*)\./), parts = l.split(', '), x = seul((v) => som(parts.map((p) => (p === '?' ? v : +p))) === +tot);
    return q.options.map((t) => juste(t, x));
  },
  'Des égalités à juger': (q, o) => o.multi(q, (t) => juste(t.match(/\$(.*?)\$/)[1], 0)),
  'Une frise qui se répète': (q) => {
    const f = label(q).match(/dessins : (.*), et ainsi/)[1].split(', '), n = +q.statement.match(/est le \$(\d+)\^e\$/)[1];
    let K = 1; while (!f.every((x, i) => i < K || x === f[i - K])) K++;
    let i = 0; for (let k = 1; k < n; k++) i = (i + 1) % K;
    return q.options.map((t) => t.split(' ')[1] === f[i]);
  },
  // on compare les écarts (ou les rapports) de deux en deux
  'Une suite à deux règles': (q) => {
    const t = q.statement.match(/\$\$([\s\S]*?)\$\$/)[1].match(/\d+/g).map(Number), n = t.length, regles = [];
    for (let k = -30; k <= 30; k++) regles.push((x) => x + k);
    regles.push((x) => 2 * x);
    const r = regles.filter((f) => t.every((x, i) => i === 0 || (i - n) % 2 || f(t[i - 1]) === x)), v = new Set(r.map((f) => f(t[n - 1])));
    if (v.size !== 1) throw new Error('règle ambiguë'); return [...v][0];
  },
  'Quel programme a été suivi ?': (q) => { const N = q.statement.match(/\$(\d+)\$/g).map((s) => +s.replace(/\$/g, '')), [x, y, a, b] = N; return q.options.map((t) => execute(t, x) === a && execute(t, y) === b); },
  // on compte : toutes les cases du grand rectangle, moins celles du centre
  'Une bordure de carreaux': (q) => {
    const E = [...label(q).matchAll(/(\d+) lignes? de (\d+) à l'étape (\d)/g)].map((m) => m.slice(1).map(Number)), n = +q.statement.match(/à l'étape \$(\d+)\$/)[1];
    const suit = (i) => { let v = E[0][i]; for (let k = 1; k < n; k++) v += E[2][i] - E[1][i]; return v; }, l = suit(0), c = suit(1);
    return cases(l + 2, c + 2) - cases(l, c);
  },
  'Des symboles à la place des nombres': (q) => {
    const E = q.statement.match(/gathered\} (.*?) \\end/)[1].split('\\\\').map((s) => [(s.match(/triangle/g) || []).length, (s.match(/bigcirc/g) || []).length, +s.match(/= (\d+)/)[1]]), l = [];
    for (let t = 0; t < 60; t++) for (let c = 0; c < 60; c++) if (E.every(([a, b, s]) => a * t + b * c === s)) l.push([t, c]);
    if (l.length !== 1) throw new Error('plusieurs couples'); return l[0][/derrière \$\\triangle\$/.test(q.statement) ? 0 : 1];
  },
  'Vraie pour tous les nombres ?': (q, o) => o.multi(q, (t) => { const eq = t.match(/\$(.*?)\$/)[1]; return [0, 1, 2, 5, 10, 37].every((x) => juste(eq, x)); }),
  'Des boîtes des deux côtés': (q) => { const [g, d] = plateaux(q); return seul((x) => g(x) === d(x)); },
  'La pyramide de nombres': (q) => { const [, h, b] = label(q).match(/En haut : (\d+)\..* à droite : (.*)\./); return seul((x) => { let l = b.split(', ').map((t) => (t === '?' ? x : +t)); while (l.length > 1) l = l.slice(1).map((v, i) => v + l[i]); return l[0] === +h; }); },
  'Trois parts inégales': (q) => {
    const s = q.statement, tot = +s.match(/\$(\d+)\$/)[1], e = +s.match(/en a \$(\d+)\$ de plus/)[1], k = /deux fois/.test(s) ? 2 : 3, noms = s.match(/^(\S+), (\S+) et (\S+) ont/).slice(1), x = seul((v) => v + (v + e) + k * v === tot);
    return [x, x + e, k * x][noms.indexOf(s.match(/Combien (\S+) en a-t/)[1])];
  },
  'Un motif qui grandit de plus en plus vite': (q) => {
    const E = [...label(q).matchAll(/(\d+) lignes? de (\d+) à l'étape (\d)/g)].map((m) => m.slice(1).map(Number)), p = +(label(q).match(/orange : (\d+)/) || [0, 0])[1], n = +q.statement.match(/étape \$(\d+)\$ \?/)[1];
    let [l, c] = E[2]; for (let k = 3; k < n; k++) { l += E[2][0] - E[1][0]; c += E[2][1] - E[1][1]; }
    return cases(l, c) + p;
  }
};
