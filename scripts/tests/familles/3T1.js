'use strict';
/**
 * 3T1 : chaque réponse est retrouvée d'après le seul énoncé affiché. Un petit tableur relit la feuille dans la description de la figure,
 * recopie les formules (références relatives ou fixées par des dollars) et les exécute.
 */
const LET = 'ABCDEFGH';
const label = (s) => (s.match(/aria-label="([^"]*)"/) || ['', ''])[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/−/g, '-');
const nombre = (s) => (/^-?[\d\s\u00a0\u202f]+(,\d+)?$/.test(s) ? Number(s.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.')) : s);
/** Cases de la feuille : { A1: 'Prix', B2: 12 } ; une case vide est absente */
const lire = (dit) => {
  const F = {};
  for (const [, n, l] of dit.matchAll(/Ligne (\d+) : (.*?)\.(?= Ligne \d| La cellule| Les cellules|$)/g)) l.split(', ').forEach((v, j) => { if (v !== 'vide') F[LET[j] + n] = nombre(v); });
  return F;
};
const barre = (dit) => { const m = dit.match(/La cellule ([A-H]\d+) est choisie\. Barre de formule : (.*)$/); return m && { ou: m[1], quoi: m[2] }; };
/** Formule recopiée de dl lignes vers le bas et de dc colonnes vers la droite */
const recopie = (f, dl, dc) => f.replace(/(\$?)([A-H])(\$?)(\d+)/g, (m, a, c, b, n) => a + (a ? c : LET[LET.indexOf(c) + dc]) + b + (b ? n : Number(n) + dl));
/** Valeur d'une formule, avec ou sans « = » en tête. Une case vide compte pour 0 dans un calcul, pas dans MOYENNE. */
const calcule = (F, formule) => {
  const s = formule.replace(/^=/, '').replace(/[$\s]/g, ''); let i = 0;
  const cell = (r) => { const v = F[r]; return typeof v === 'string' && v[0] === '=' ? calcule(F, v) : v; };
  const plage = (a, b) => { const out = []; for (let c = LET.indexOf(a[0]); c <= LET.indexOf(b[0]); c++) for (let n = +a.slice(1); n <= +b.slice(1); n++) out.push(cell(LET[c] + n)); return out; };
  const FN = {
    SOMME: (l) => l.reduce((x, y) => x + y, 0), MOYENNE: (l) => l.reduce((x, y) => x + y, 0) / l.length, MAX: (l) => Math.max(...l), MIN: (l) => Math.min(...l), NB: (l) => l.length,
    MEDIANE: (l) => { const t = l.slice().sort((x, y) => x - y), n = t.length; return n % 2 ? t[(n - 1) / 2] : (t[n / 2 - 1] + t[n / 2]) / 2; }
  };
  const compare = () => { const a = somme(), m = s.slice(i).match(/^(>=|<=|<>|>|<|=)/); if (!m) return a; i += m[0].length; const b = somme(); return { '>=': a >= b, '<=': a <= b, '<>': a !== b, '>': a > b, '<': a < b, '=': a === b }[m[0]]; };
  const somme = () => { let v = produit(); while (s[i] === '+' || s[i] === '-') v = s[i++] === '+' ? v + produit() : v - produit(); return v; };
  const produit = () => { let v = puissance(); while (s[i] === '*' || s[i] === '/') v = s[i++] === '*' ? v * puissance() : v / puissance(); return v; };
  const puissance = () => { let v = atome(); while (s[i] === '^') { i++; v = v ** atome(); } return v; };
  const atome = () => {
    if (s[i] === '-') { i++; return -atome(); }
    if (s[i] === '(') { i++; const v = compare(); i++; return v; }
    if (s[i] === '"') { const j = s.indexOf('"', i + 1), v = s.slice(i + 1, j); i = j + 1; return v; }
    let m = s.slice(i).match(/^([A-Z]{2,})\(/);
    if (m) {
      i += m[0].length;
      if (m[1] === 'SI') { const t = compare(); i++; const a = compare(); i++; const b = compare(); i++; return t ? a : b; }
      const l = [];
      do { if (s[i] === ';') i++; const p = s.slice(i).match(/^([A-H]\d+):([A-H]\d+)/); if (p) { i += p[0].length; l.push(...plage(p[1], p[2])); } else l.push(compare()); } while (s[i] === ';');
      i++; return FN[m[1]](l.filter((x) => typeof x === 'number'));
    }
    m = s.slice(i).match(/^[A-H]\d+/);
    if (m) { i += m[0].length; const v = cell(m[0]); return v === undefined ? 0 : v; }
    m = s.slice(i).match(/^\d+(,\d+)?%?/);
    if (!m) throw new Error(`formule non lue : ${formule}`);
    i += m[0].length; return Number(m[0].replace(',', '.').replace('%', '')) / (/%/.test(m[0]) ? 100 : 1);
  };
  const v = compare();
  if (i !== s.length) throw new Error(`formule non lue jusqu'au bout : ${formule}`);
  return v;
};
const code = (t) => (t.match(/^`(.*)`$/) || [])[1];
const memes = (a, b) => (typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) < 1e-9 : a === b);

module.exports = {
  'Tableur : se repérer dans une feuille': (q, o) => {
    const F = lire(label(q.statement)), fin = q.statement.split('</svg>')[1], m = fin.match(/contient la cellule ([A-H]\d)/);
    if (m) return F[m[1]];
    const dans = (t) => fin.toLowerCase().includes(String(t).toLowerCase()), l = Object.keys(F).filter((c) => /^A/.test(c) && dans(F[c])), c = Object.keys(F).filter((x) => /1$/.test(x) && dans(F[x]));
    if (l.length !== 1 || c.length !== 1) throw new Error(`ligne ou colonne ambiguë : ${l} ${c}`);
    return c[0][0] + l[0].slice(1);
  },
  'Tableur : une plage de cellules': (q, o) => {
    const d = label(q.statement).match(/colonne ([A-H]) à la colonne ([A-H]), et de la ligne (\d) à la ligne (\d)/);
    if (d) return `${d[1]}${d[3]}:${d[2]}${d[4]}`;
    const [, a, l, b, m] = o.grab(q.statement, /plage `([A-H])(\d+):([A-H])(\d+)`/); let n = 0;
    for (const c of LET) for (let i = 1; i < 99; i++) if (c >= a && c <= b && i >= +l && i <= +m) n++;
    return n;
  },
  'Tableur : avec ou sans le signe égal': (q) => {
    const d = label(q.statement), { quoi } = barre(d), v = quoi[0] === '=' ? calcule(lire(d), quoi) : quoi;
    return q.options.map((t) => (typeof v === 'number' ? t === `$${v}$` : code(t) === v));
  },
  'Tableur : une donnée change': (q, o) => {
    const d = label(q.statement), F = lire(d), b = barre(d), [, c, n] = o.grab(q.statement, /cellule ([A-C]\d), on remplace \$\d+\$ par \$(\d+)\$/);
    F.C2 = b.quoi[0] === '=' ? b.quoi : Number(b.quoi); F[c] = Number(n);
    return b.quoi[0] === '=' ? calcule(F, F.C2) : F.C2;
  },
  'Tableur : choisir la bonne fonction': (q, o) => {
    const F = lire(label(q.statement)), l = ['B2', 'B3', 'B4', 'B5', 'B6', 'B7'].map((c) => F[c]).filter((x) => x !== undefined).sort((x, y) => x - y), [, d] = o.grab(q.statement, /affiche \*\*(.*?)\*\*/);
    const v = /toute la semaine|en tout/.test(d) ? l.reduce((x, y) => x + y) : /moyen/.test(d) ? l.reduce((x, y) => x + y) / 6 : /coureurs arrivés/.test(d) ? l.length : /dernier|chargé|arrosé/.test(d) ? l[l.length - 1] : /vainqueur|premier|calme|sec/.test(d) ? l[0] : NaN;
    return q.options.map((t) => memes(calcule(F, code(t)), v));
  },
  'Tableur : que calcule cette formule ?': (q) => {
    const d = label(q.statement), F = lire(d), v = calcule(F, barre(d).quoi), a = F.A2, b = F.B2;
    const DIT = [[/^L'aire/, a * b], [/^Le périmètre/, a + b + a + b], [/^L'écart/, a - b], [/deux longueurs et d'une seule largeur/, a + b + a], [/^La vitesse/, a / b], [/durée du trajet, en minutes/, 60 * b], [/distance, en mètres/, a * 1000], [/minutes pour parcourir 1/, 60 / (a / b)],
      [/^Le nombre d'élèves/, a + b], [/fréquence des filles/, 1 - b / (a + b)], [/fréquence des garçons/, 1 - a / (a + b)], [/filles en plus/, a - b], [/^Le prix total à payer/, a * b], [/un seul bon/, a * b - 5], [/chaque objet coûte 5/, a * b - 5 * b], [/baisse de 10/, a - a / 10],
      [/^La moyenne des deux/, a + (b - a) / 2], [/coefficient 2/, (a + b + b) / 3], [/points gagnés/, b - a], [/total des deux notes/, a + b]];
    return q.options.map((t) => { const x = DIT.filter(([r]) => r.test(t)); if (x.length !== 1) throw new Error(`choix non reconnu : ${t}`); return memes(x[0][1], v); });
  },

  // ---------------------------------------------------------------- palier 2
  'Tableur : la formule après une recopie': (q) => {
    const d = label(q.statement), F = lire(d), b = barre(d), vers = Object.keys(F).find((c) => F[c] === '?');
    if (!memes(calcule(F, b.quoi), F[b.ou])) throw new Error('la valeur affichée ne vient pas de la formule de la barre');
    return recopie(b.quoi, vers.slice(1) - b.ou.slice(1), LET.indexOf(vers[0]) - LET.indexOf(b.ou[0])).slice(1);
  },
  'Tableur : retrouver la formule d\'après les résultats': (q) => {
    const F = lire(label(q.statement));
    return q.options.map((t) => { if (!memes(calcule(F, code(t)), F.B2)) throw new Error(`${t} ne convient pas sur la ligne 2`); return [0, 1, 2, 3].every((i) => memes(calcule(F, recopie(code(t), i, 0)), F[`B${2 + i}`])); });
  },
  'Tableur : de la plage au diagramme': (q, o) => {
    const F = lire(label(q.statement)), [, a, b] = o.grab(q.statement, /la plage `A(\d):B(\d)`/);
    const vu = []; for (let n = +a; n <= +b; n++) vu.push(`${F[`A${n}`]} : ${F[`B${n}`]}`);
    return q.options.map((t) => label(t) === `Diagramme en barres. ${vu.join(' ; ')}.`);
  },

  // ---------------------------------------------------------------- palier 3
  'Tableur : placer les dollars': (q, o) => {
    const d = label(q.statement), F = lire(d), [, c, n, , fin] = o.grab(q.statement, /dans ([A-H])(\d), puis on la recopie vers le bas jusqu'à ([A-H])(\d)/), lignes = [];
    for (let i = +n; i <= +fin; i++) lignes.push(i);
    const total = lignes.reduce((s, i) => s + F[`B${i}`], 0), T = F[`${c}${n - 1}`];
    // ce que doit afficher chaque ligne, d'après les titres de la feuille
    const vrai = (i) => (T === 'Fréquence' ? F[`B${i}`] / total : T === 'Total (€)' ? F[`B${i}`] * F[`C${i}`] : T === 'Restants' ? F[`B${i}`] - F[`C${i}`] : F.A2 ? F.B1 + F.B2 * F[`B${i}`] : F.B1 * F[`B${i}`]);
    delete F[c + n];
    return q.options.map((t) => lignes.every((i) => { const v = calcule(F, recopie(code(t), i - n, 0)); return Math.abs(v - vrai(i)) < 1e-9; }));
  },
  'Tableur : chercher tous les diviseurs': (q, o) => {
    const [, n] = o.grab(q.statement, /diviseurs de \$(\d+)\$/), d = label(q.statement), F = lire(d); let c = 0;
    for (let i = 1; i <= +n; i++) {
      if (F[`A${i + 1}`] !== undefined && Math.abs(calcule(F, recopie(barre(d).quoi, i - 1, 0)) - F[`B${i + 1}`]) > 0.0051) throw new Error('quotient affiché faux');
      if (n % i === 0) { c++; if (!Object.keys(F).some((k) => F[k] === i)) throw new Error(`le diviseur ${i} manque dans la feuille`); }
    }
    return c;
  },
  'Tableur : les cellules qui changent': (q, o) => {
    const F = lire(label(q.statement)), [, d2, d5, e2] = o.grab(q.statement, /D2 contient `(.*?)`, D5 contient `(.*?)` et E2 contient `(.*?)`/), [, c, a, b] = o.grab(q.statement, /Dans la cellule ([BC]\d), on remplace \$(\d+)\$ par \$(\d+)\$/);
    const vues = Object.assign({}, F), G = Object.assign({}, F, { D5: d5 });
    [0, 1, 2].forEach((i) => { G[`D${2 + i}`] = recopie(d2, i, 0); G[`E${2 + i}`] = recopie(e2, i, 0); });
    const montre = (S, x) => Math.round(100 * (typeof S[x] === 'string' ? calcule(S, S[x]) : S[x])) / 100;
    if (F[c] !== Number(a)) throw new Error('ancienne valeur');
    Object.keys(F).filter((x) => typeof F[x] === 'number').forEach((x) => { if (!memes(montre(G, x), vues[x])) throw new Error(`valeur affichée fausse en ${x}`); });
    const N = Object.assign({}, G, { [c]: Number(b) });
    return o.multi(q, (t) => { const x = t.match(/en ([B-E]\d)$/)[1]; return montre(G, x) !== montre(N, x); });
  },

  // ---------------------------------------------------------------- palier 4
  'Défi : une pyramide de nombres': (q, o) => {
    const d = label(q.statement), F = lire(d), c = Object.keys(F).find((x) => F[x] === '?'), [, der, but] = o.grab(q.statement, /La cellule (A\d) affiche \$(\d+)\$/), S = Object.assign({}, F), ok = [];
    Object.keys(F).forEach((x) => { if (x[1] !== '1') S[x] = recopie('=A1+B1', x[1] - 2, LET.indexOf(x[0])); });
    for (let v = -60; v < 200; v++) { S[c] = v; if (calcule(S, der) === Number(but)) ok.push(v); }
    if (ok.length !== 1) throw new Error('solution unique attendue');
    return ok[0];
  },
  'Défi : le prix qui rapporte le plus': (q, o) => {
    const [, b, c] = o.grab(q.statement, /Il saisit `(.*?)` dans B2 et `(.*?)` dans C2/), F = lire(label(q.statement)), R = [];
    for (let p = 0; p < 60; p++) { const v = calcule({ A2: p, B2: b }, c); R.push(calcule({ A2: p }, b) < 0 ? -1 : v); }
    Object.keys(F).filter((x) => /^A[2-9]/.test(x)).forEach((x) => { if (F[`C${x[1]}`] !== R[F[x]]) throw new Error('recette affichée fausse'); });
    const M = Math.max(...R);
    if (R.filter((x) => x === M).length !== 1) throw new Error('plusieurs meilleurs prix');
    return R.indexOf(M);
  },
  'Défi : compter des chemins avec un tableur': (q, o) => {
    const F = lire(label(q.statement)), [, fin] = o.grab(q.statement, /affiche la cellule ([A-H]\d)/), [, f] = o.grab(q.statement, /sauf dans ([^:]*) :/), fermes = f.match(/[A-H]\d/g);
    fermes.forEach((c) => { if (F[c] !== 0) throw new Error('carrefour fermé sans zéro'); });
    // on suit un par un tous les chemins, vers la droite ou vers le bas
    const suit = (x, y) => { const c = LET[x] + y; return x > LET.indexOf(fin[0]) || y > +fin[1] || fermes.includes(c) ? 0 : c === fin ? 1 : suit(x + 1, y) + suit(x, y + 1); };
    return suit(0, 1);
  },
  'Défi : de la conjecture à la preuve': (q, o) => {
    const d = label(q.statement), F = lire(d), f = barre(d).quoi, E = [...q.statement.matchAll(/\*\*([A-F])\.\*\* (.*)/g)].map(([, l, t]) => ({ l, t }));
    const RANG = [/^On appelle/, /^La feuille calcule/, /^On (développe|enlève)/, /^On réduit/, /^On factorise/, /^(Or|Il n'y a plus)/], rang = (t) => RANG.findIndex((r) => r.test(t));
    [2, 3, 4, 5].forEach((i) => { if (calcule(F, recopie(f, i - 2, 0)) !== F[`B${i}`]) throw new Error('résultat affiché faux'); });
    // chaque étape de calcul donne le même nombre que la formule, pour plusieurs valeurs de n
    const vaut = (tex, n) => calcule({}, tex.replace(/\\times/g, '*').replace(/\s/g, '').replace(/(\d)n/g, '$1*n').replace(/n\(/g, 'n*(').replace(/\)\(/g, ')*(').replace(/n/g, String(n)));
    E.filter((e) => /^(La feuille|On développe|On enlève|On réduit|On factorise)/.test(e.t)).forEach((e) => { const x = e.t.match(/\$(.*?)\$/)[1]; [1, 4, 7, 12].forEach((n) => { if (vaut(x, n) !== calcule({ A2: n }, f)) throw new Error(`étape fausse : ${e.t}`); }); });
    const m = q.statement.match(/multiples de \$(\d+)\$/); if (m) for (let n = 0; n < 50; n++) if (calcule({ A2: n }, f) % m[1]) throw new Error('conjecture fausse');
    return E.sort((a, b) => rang(a.t) - rang(b.t)).map((e) => e.l).join('');
  }
};
