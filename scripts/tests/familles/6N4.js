'use strict';
/** 6N4 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (comptage, essais, énumération). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
/** Nombres d'un texte, en LaTeX ou en français */
const nums = (s) => (String(s).replace(/(\d)\\,(?=\d{3})/g, '$1').replace(/(\d)[\u202f\u00a0](?=\d{3})/g, '$1').replace(/\{,\}/g, '.').replace(/(\d),(\d)/g, '$1.$2').match(/\d+(?:\.\d+)?/g) || []).map(Number);
const sansFigure = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
/** Produit exact en entiers : millièmes fois millièmes */
const fois = (...l) => Number(l.reduce((p, x) => p * BigInt(Math.round(x * 1000)), 1n)) / 1000 ** l.length;
const pareil = (x, y) => Math.abs(x - y) < 1e-9;

module.exports = {
  // on compte les cases une à une
  'Un produit dans un carré de cent cases': (q) => {
    const m = label(q).match(/occupe (\d+) colonnes et (\d+) lignes/); let n = 0;
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if (i < +m[2] && j < +m[1]) n++;
    return n / 100;
  },
  // on essaie toutes les places de la virgule
  'Replacer la virgule effacée': (q) => {
    const [x, y] = nums(sansFigure(q)), c = q.statement.match(/\*\*(\d+)\*\*/)[1];
    return c.split('').map((_, i) => Number(`${c.slice(0, i + 1)}.${c.slice(i + 1)}0`)).find((v) => pareil(v, fois(x, y)));
  },
  'Quelle opération pour ce problème ?': (q) => {
    const s = q.statement, op = /réunis|en tout/.test(s) ? '+' : /reste-t-il/.test(s) ? '-' : /même longueur|même quantité/.test(s) ? '\\div' : '\\times';
    return q.options.map((t) => t.includes(` ${op} `));
  },
  'Plus petit ou plus grand, sans calculer': (q, o) => {
    const m = q.statement.match(/sont plus (petits|grands) que \$([^$]*)\$/), n = nums(m[2])[0];
    return o.multi(q, (t) => { const [x, y] = nums(t); return m[1] === 'petits' ? fois(x, y) < n : fois(x, y) > n; });
  },
  // proportion : quantité pour une personne, puis pour toutes
  'Adapter une recette': (q) => {
    const s = q.statement, nom = s.match(/Quelle quantité (?:de |d')(.*?) faut-il/)[1], n = nums(s.match(/recette de .*? pour (\$\d+\$) personnes/)[1])[0], p = nums(s.match(/Pour (\$\d+\$) personnes, on/)[1])[0];
    const t = sansFigure(q).replace(/\|/g, ' '), quantite = nums(t.slice(t.indexOf('Quantité')).match(new RegExp(`${nom}\\s+([\\d,]+)`))[1])[0];
    return Math.round(quantite / n * p * 1e6) / 1e6;
  },
  'Trouver le résultat impossible': (q) => q.options.map((t) => { const [x, y, z] = nums(t); return !pareil(fois(x, y), z); }),
  'Un rectangle découpé en quatre': (q) => { const [x, y] = nums(sansFigure(q).match(/Combien vaut (\$[^$]*\$)/)[1]); return fois(x, y); },
  // prix de 50 g, puis autant de fois qu'il le faut
  'Des grammes au prix à payer': (q) => {
    const s = sansFigure(q), centimes = Math.round(nums(s.match(/([\d,]+) €/)[1])[0] * 100), g = +s.match(/(\d+) g/)[1]; let c = 0;
    for (let i = 0; i < g; i += 50) c += centimes / 20;
    return Math.round(c) / 100;
  },
  // dix kilomètres à la fois
  "La consommation d'un trajet": (q) => { const [c, , d] = nums(q.statement); let z = 0; for (let k = 0; k < d; k += 10) z += Math.round(c * 10); return z / 100; },
  'Défi : quatre cartes, deux facteurs': (q) => {
    const D = nums(label(q)).slice(-4), P = [];
    D.forEach((a, i) => D.forEach((b, j) => D.forEach((c, k) => D.forEach((d, l) => { if (new Set([i, j, k, l]).size === 4) P.push((10 * a + b) * (10 * c + d)); }))));
    return (/plus grand produit/.test(q.statement) ? Math.max(...P) : Math.min(...P)) / 100;
  },
  "Défi : les rebonds d'une balle": (q) => { const [h, k, s] = nums(q.statement); let n = 1; while (fois(h, ...Array(n).fill(k)) >= s) n++; return fois(h, ...Array(n).fill(k)); },
  // on compte les carrés de 10 cm de côté à peindre
  'Défi : la peinture du mur': (q) => {
    const [l, h, a, b, e] = nums(q.statement).map((x, i) => Math.round(x * (i < 4 ? 10 : 100))); let n = 0;
    for (let i = 0; i < l; i++) for (let j = 0; j < h; j++) if (!(i < a && j < b)) n++;
    return n * e * 2 / 10000;
  }
};
