'use strict';
/** TC2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/[\u202f\u00a0]/g, ' ');
const lu = (t) => Number(String(t).replace(/\{,\}/g, '.').replace(/\\,/g, '').replace(/ /g, '').replace(',', '.'));
const couples = (s) => [...s.matchAll(/\((-?[\d,]+)(?: %)? ; (-?[\d,]+)(?: %)?\)/g)].map((m) => [lu(m[1]), lu(m[2])]);
/** Coefficient de corrélation par les sommes (et non par les écarts aux moyennes) */
const correl = (P) => { const n = P.length, S = (f) => P.reduce((s, p) => s + f(p), 0), x = S((p) => p[0]), y = S((p) => p[1]); return (n * S((p) => p[0] * p[1]) - x * y) / Math.sqrt((n * S((p) => p[0] ** 2) - x * x) * (n * S((p) => p[1] ** 2) - y * y)); };
/** Valeur d'une expression LaTeX simple en x (ou t) : lecture directe, sans eval */
const valeur = (tex, vars) => {
  const s = tex.replace(/\{,\}/g, '.').replace(/\\dfrac/g, 'F').replace(/\\sqrt/g, 'R').replace(/\\ln/g, 'N').replace(/\s/g, ''); let i = 0;
  const somme = () => { let v = 0, g = 1; if (s[i] === '-') { g = -1; i++; } v = g * produit(); while (s[i] === '+' || s[i] === '-') { const h = s[i++] === '+' ? 1 : -1; v += h * produit(); } return v; };
  const produit = () => { let v = puissance(); while (i < s.length && /[\d.xteFRN(]/.test(s[i])) v *= puissance(); return v; };
  const groupe = () => { i++; const v = somme(); i++; return v; };
  const puissance = () => { const e = s[i] === 'e'; let v = atome(); if (s[i] === '^') { i++; const p = s[i] === '{' ? groupe() : atome(1); v = e ? Math.exp(p) : v ** p; } return v; };
  const atome = (un) => { const c = s[i]; if (c === 'F') { i++; const n = groupe(); return n / groupe(); } if (c === 'R') { i++; return Math.sqrt(groupe()); } if (c === 'N') { i++; return Math.log(atome()); } if (c === '(' || c === '{') return groupe(); if (c === 'e') { i++; return Math.E; } if (/[a-z]/.test(c)) { i++; return vars[c]; } const m = un ? s[i] : s.slice(i).match(/^[\d.]+/)[0]; i += m.length; return Number(m); };
  return somme();
};
const droite = (s, l) => { const m = s.match(new RegExp(`${l} = ([^$]*)\\$`)); return (x) => valeur(m[1], { x, t: x }); };

module.exports = {
  'Associer un nuage à son coefficient de corrélation': (q) => { const r = correl(couples(label(q))); return q.options.map((o) => Math.abs(lu(o.replace(/\$/g, '')) - r) < 0.0051); },
  'La variable cachée derrière une corrélation': (q) => {
    const R = [[/boulangeries/, /habitants/], [/pompiers sur/, /étendue/], [/vocabulaire/, /^L'âge de/], [/gants/, /température/], [/parapluies/, /pluie/], [/téléviseurs/, /richesse/], [/cheminées/, /taille/], [/crème/, /ensoleillement/], [/enseignants/, /d'élèves/], [/cheveux gris/, /^L'âge/], [/phares/, /superficie/],
      [/glaces/, /température/], [/chausse/, /âge/], [/stade/, /spectateurs/], [/soupe/, /froid/], [/ampoules/, /distance/], [/romans/, /pages/], [/imprimante/, /présentes/], [/cerisier/, /temps/], [/avis sur/, /clients/], [/avenue/, /véhicules/], [/champignons/, /humidité/], [/mouettes/, /poisson/], [/étoiles/, /nuages/], [/zoo/, /^La taille de l/], [/billet/, /longueur/], [/tennis/, /temps passé/]].find(([a]) => a.test(q.statement));
    return q.options.map((o) => R[1].test(o) && !/^Le prix/.test(o));
  },
  'Estimer avec une droite d\'ajustement tracée': (q) => {
    const [[x1, y1], [x2, y2]] = couples(label(q).split('La droite')[1]), s = q.statement.split('</svg>')[1], y = (x) => y1 + (y2 - y1) * (x - x1) / (x2 - x1), inv = s.match(/donne-t-elle \$y = (\d+)\$/);
    if (inv) { for (let x = 0; x <= 9; x++) if (Math.abs(y(x) - inv[1]) < 1e-9) return x; return null; }
    return y(+s.match(/pour \$x = (\d+)\$/)[1]);
  },
  'Que veut dire la pente ?': (q) => {
    const f = droite(q.statement, 'y'), d = f(11) - f(10), debut = q.statement.match(/ajusté (la|le) (\S+)/)[2], x = q.statement.match(/selon (?:la |son |sa )?(\S+)/)[1].replace(/^l'/, '');
    return q.options.map((o) => { const m = o.match(/^Quand (.*?) augmente de \$1\$ .*?, (.*?) (augmente|diminue) de \$(.*?)(\\,\\%)?\$/); return m[1].includes(x) && m[2].includes(debut) && !m[5] && Math.abs((m[3] === 'augmente' ? 1 : -1) * lu(m[4]) - d) < 1e-9; });
  },
  'Construire un point de la courbe de Lorenz': (q) => {
    const l = q.statement.split('\n\n')[1].match(/\$[\d\\,]+\$/g).map((v) => lu(v.replace(/\$/g, ''))), n = +q.statement.match(/aux \$(\d+)\\,/)[1] / 20, mieux = /mieux payés/.test(q.statement), pris = new Set(); let s = 0;
    for (let k = 0; k < n; k++) { let b = -1; l.forEach((v, i) => { if (!pris.has(i) && (b < 0 || (mieux ? v > l[b] : v < l[b]))) b = i; }); pris.add(b); s += l[b]; }
    return Math.round(1e6 * s / l.reduce((a, b) => a + b, 0)) / 1e4;
  },
  // on part de x, on calcule y avec chaque choix, puis on vérifie la relation affine entre les variables transformées
  'Revenir à la variable de départ': (q) => {
    const s = q.statement, sy = /z = \\ln y/.test(s) ? Math.log : /z = \\dfrac\{1\}\{y\}/.test(s) ? (y) => 1 / y : /z = \\sqrt\{y\}/.test(s) ? Math.sqrt : (y) => y, sx = /t = x\^2/.test(s) ? (x) => x * x : /t = \\ln x/.test(s) ? Math.log : (x) => x, f = droite(s.split('la droite $')[1].replace(/^/, '$'), /la droite \$z/.test(s) ? 'z' : 'y');
    return q.options.map((o) => [0.5, 1.7, 3].every((x) => { const y = valeur(o.replace(/^\$y = |\$$/g, ''), { x }); return Math.abs(sy(y) - f(sx(x))) < 1e-9; }));
  },
  'Comparer deux courbes de Lorenz': (q, o) => {
    const [, n1, a, n2, b] = label(q).match(/pourcentages\. (\w+), points ronds : (.*?)\. (\w+), points carrés : (.*?)\. La/), c = { [n1]: couples(a), [n2]: couples(b) }, L = (n, x) => c[n].find((p) => p[0] === x)[1], gini = (n) => { let s = 0; for (let i = 1; i < 6; i++) s += (c[n][i][0] - c[n][i - 1][0]) * (c[n][i][1] + c[n][i - 1][1]); return 1 - s / 1e4; };
    return o.multi(q, (t) => {
      const N = (t.match(/Norval|Sudria/g) || []);
      if (/doublaient/.test(t)) return /ne changerait pas/.test(t);
      if (/revenu moyen/.test(t)) return /ne permet pas/.test(t);
      if (/Gini/.test(t)) return /plus petit/.test(t) === gini(N[0]) < gini(N[1]);
      if (/plus riches/.test(t)) return /plus grande/.test(t) === (100 - L(N[0], 80) > 100 - L(N[1], 80));
      const p = +t.match(/\$(\d+)\\,\\%\$ les moins/)[1], m = t.match(/ont \$(\d+)\\,/);
      return m ? L(N[0], p) === +m[1] : L(N[0], p) > L(N[1], p);
    });
  },
  'Ce qu\'une corrélation permet de dire': (q, o) => {
    const s = q.statement, f = droite(s, 'y'), r = lu(s.match(/r \\approx (-?[\d{},]+)\$/)[1]), m = +s.match(/moyenne des \$x_i\$ est \$(\d+)\$/)[1];
    return o.multi(q, (t) => {
      if (/tendance/.test(t)) return /augmenter\./.test(t) === (f(5) > f(4) && r > 0);
      if (/presque alignés/.test(t)) return r * r > 0.8;
      if (/dispersés/.test(t)) return r * r < 0.2;
      if (/étude/.test(t)) return /ne prouve pas/.test(t);
      if (/minutes/.test(t)) return /ne changerait pas/.test(t);
      if (/point moyen/.test(t)) return Math.abs(lu(t.match(/ ; (-?[\d{},\\]+)\)/)[1]) - f(m)) < 1e-9;
      return false;
    });
  },
  // les quatre conditions sont contrôlées sur 101 points
  'Quelle fonction peut modéliser une courbe de Lorenz ?': (q) => q.options.map((o) => {
    const L = [...Array(101).keys()].map((i) => valeur(o.replace(/^\$L\(x\) = |\$$/g, ''), { x: i / 100 })), d = L.slice(1).map((v, i) => v - L[i]);
    return Math.abs(L[0]) < 1e-9 && Math.abs(L[100] - 1) < 1e-9 && d.every((v) => v > -1e-9) && d.slice(1).every((v, i) => v - d[i] > -1e-9);
  }),
  'Choisir le meilleur modèle, puis estimer': (q) => {
    const L = q.statement.split('\n').filter((l) => /^\| \$z/.test(l)).map((l) => l.split('|')), t = +q.statement.match(/bout de \$(\d+)\$ secondes/)[1], k = 1 - lu(L[0][2].replace(/\$/g, '')) ** 2 < 1 - lu(L[1][2].replace(/\$/g, '')) ** 2 ? 0 : 1, z = droite(L[k][3], 'z')(t);
    let a = 0.001, b = 50; for (let i = 0; i < 80; i++) { const y = (a + b) / 2; if (k ? 1 / y > z : Math.log(y) < z) a = y; else b = y; }
    return Math.round(a * 100) / 100;
  },
  'Trouver l\'erreur : modèle exponentiel': (q) => {
    const s = q.statement, f = droite(s.split('ajustement')[1], 'z'), l = s.split('\n\n').filter((x) => /^\*\*Ligne/.test(x)), t = +l[0].match(/t = (\d+)/)[1], z = lu(l[0].match(/= ([\d{},]+)\$\.$/)[1]), y = lu(l[1].match(/approx ([\d{},\\]+)\$/)[1]), k = lu(l[2].match(/(?:approx|=) ([\d{},]+)\$\.$/)[1]), p = lu(l[3].match(/environ \$([\d{},]+)\\,/)[1]);
    if (Math.abs(z - f(t)) > 1e-6) return 1; if (Math.abs(Math.log(y) - z) > 0.01) return 2; if (Math.abs(Math.log(k) - (f(1) - f(0))) > 0.001) return 3;
    return Math.abs(p - 100 * (Math.exp(f(1) - f(0)) - 1)) > 0.06 ? 4 : null;
  },
  // on essaie toutes les valeurs entières, et on garde celle dont la droite est la bonne (avec sa pente)
  'Retrouver une donnée effacée': (q) => {
    const L = q.statement.split('\n').filter((l) => /^\| /.test(l)).map((l) => l.split('|').slice(2, -1).map((c) => c.trim().replace(/\$/g, ''))), f = droite(q.statement.split('équation exacte')[1], 'y'), a = f(1) - f(0), x = L[0].map(Number);
    for (let v = 0; v < 400; v++) { const e = L[1].map((c, i) => (c === '?' ? v : Number(c)) - f(x[i])), s0 = e.reduce((s, u) => s + u, 0), s1 = e.reduce((s, u, i) => s + u * x[i], 0); if (Math.abs(s0) < 1e-6 && Math.abs(s1) < 1e-6 && a) return v; }
    return null;
  },
  // moyenne des écarts entre deux habitants tirés au hasard, divisée par deux fois le revenu moyen
  'Une société en deux groupes': (q) => {
    const p = +q.statement.match(/\$(\d+)\\,\\%\$ des habitants/)[1], donne = q.statement.match(/revenu \$([\d{},]+)\$ fois/), ind = q.statement.match(/exactement \$([\d{},]+)\$/);
    const gini = (k) => { const l = [...Array(100).keys()].map((i) => (i < p ? 1 : k)); let e = 0; for (const u of l) for (const w of l) e += Math.abs(u - w); return Math.round(1e6 * e / 1e4 / (2 * l.reduce((a, b) => a + b, 0) / 100)) / 1e6; };
    if (donne) return gini(lu(donne[1]));
    for (let k = 1.5; k <= 60; k += 0.5) if (Math.abs(gini(k) - lu(ind[1])) < 1e-7) return k; return null;
  },
  'La même prime pour tous': (q) => {
    const s = q.statement, m = lu(s.match(/est de \$([\d\\,]+)\$ €/)[1]), g = lu(s.match(/salaires est \$([\d{},]+)\$/)[1]);
    // deux moitiés d'employés, à m(1 - 2g) et m(1 + 2g) : la moyenne est m et l'indice g
    const gini = (P) => { const l = [m * (1 - 2 * g) + P, m * (1 + 2 * g) + P]; return Math.abs(l[1] - l[0]) / 2 / (l[0] + l[1]); };
    const h = s.match(/passe alors à \$([\d{},]+)\$/); if (!h) return Math.round(1e6 * gini(lu(s.match(/prime de \$(\d+)\$/)[1]))) / 1e6;
    for (let P = 0; P <= 3000; P += 10) if (Math.abs(gini(P) - lu(h[1])) < 1e-7) return P; return null;
  }
};
