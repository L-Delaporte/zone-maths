'use strict';
/** TS3 : chaque réponse est retrouvée d'après le seul énoncé affiché, en énumérant les objets au lieu d'appliquer une formule. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/&#39;/g, "'");
const sansFig = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\\,/g, '');
const dol = (s) => [...sansFig(s).matchAll(/\$(\d+)\$/g)].map((m) => +m[1]);
const range = (n) => Array.from({ length: n }, (_, i) => i);
const bits = (x) => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; };
/** Parties de {0 ; … ; n-1} qui conviennent */
const parties = (n, ok) => { let c = 0; for (let m = 0; m < 1 << n; m++) if (ok(m)) c++; return c; };
/** k parmi n, par le triangle de Pascal */
const binom = (n, k) => { let l = [1]; for (let i = 0; i < n; i++) l = [1, ...l.slice(1).map((v, j) => v + l[j]), 1]; return l[k] || 0; };
/** Valeur d'une expression LaTeX faite de nombres, de produits, de sommes, de puissances et de coefficients binomiaux */
const val = (t) => {
  const s = t.replace(/\$/g, '').replace(/\\,/g, '').replace(/\\binom\{(\d+)\}\{(\d+)\}/g, (_, n, k) => binom(+n, +k)).replace(/(\d+)\^\{(\d+)\}/g, (_, a, b) => (+a) ** +b);
  const prod = (x) => x.split('\\times').map(Number).reduce((a, b) => a * b, 1);
  return s.split(/(?=[+-])/).map((x) => { const m = x.trim(); return m[0] === '-' ? -prod(m.slice(1)) : prod(m.replace(/^\+/, '')); }).reduce((a, b) => a + b, 0);
};

module.exports = {
  'Choix lus sur un arbre': (q, o) => { const n = [...label(q).matchAll(/branches? : ([^.]*)\./g)].map((m) => m[1].split(', ').length), d = +o.grab(sansFig(q.statement), /parmi \$(\d+)\$/)[1]; let c = 0; for (const x of n) for (let i = 0; i < x; i++) for (let j = 0; j < d; j++) c++; return c; },
  // l'ordre et les répétitions se lisent dans la phrase ; chaque choix est évalué, et comparé au nombre obtenu par récurrence
  'Choisir le modèle, sans calculer': (q) => {
    const s = q.statement, x = dol(s), n = Math.max(...x), k = Math.min(...x);
    const rep = /plusieurs fois|même parfum|roue|peut revenir/.test(s), ord = rep || /classement|rôles|gauche à droite|code/.test(s);
    const f = (reste, places) => (places === 0 ? 1 : ord ? reste * f(rep ? reste : reste - 1, places - 1) : reste < places ? 0 : f(reste - 1, places - 1) + f(reste - 1, places));
    return q.options.map((t) => val(t) === f(n, k));
  },
  'Cas séparés ou choix successifs': (q) => {
    const s = sansFig(q.statement), [a, b, c] = dol(s); let t = 0;
    if (/une formule/.test(s)) { for (let i = 0; i < a; i++) t++; for (let i = 0; i < b; i++) for (let j = 0; j < c; j++) t++; } else if (/un seul|une seule/.test(s)) t = [...range(a), ...range(b), ...range(c)].length; else for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) t++;
    return t;
  },
  'Simplifier un quotient de factorielles': (q) => { const f = [...q.statement.matchAll(/(\d+)!/g)].map((m) => BigInt(m[1])), F = (n) => (n < 2n ? 1n : n * F(n - 1n)); return Number(f.slice(1).reduce((x, y) => x / F(y), F(f[0]))); },
  'Une grille, une expérience': (q) => {
    const d = label(q), n = +d.match(/Grille de (\d+)/)[1], tous = range(n).flatMap((i) => range(n).map((j) => [i + 1, j + 1])), r = +(d.match(/de la ligne (\d+)/) || [])[1];
    const vu = tous.filter(([i, j]) => (/Toutes les cases sont colorées\./.test(d) || (/sauf celles de la diagonale/.test(d) ? i !== j : /plus grand/.test(d) ? j > i : r ? i === r : i === j)));
    const exp = (t) => { const g = +(t.match(/donnant (\d+)/) || [])[1]; return /simultané/.test(t) ? tous.filter(([i, j]) => i < j) : /sans remise/.test(t) ? tous.filter(([i, j]) => i !== j) : /même numéro/.test(t) ? tous.filter(([i, j]) => i === j) : g ? tous.filter(([i]) => i === g) : tous; };
    return q.options.map((t) => JSON.stringify(exp(t)) === JSON.stringify(vu));
  },
  // on essaie tous les nombres jusqu'à retrouver ceux de l'extrait
  'Nombre caché dans le triangle de Pascal': (q) => {
    const l = [...label(q).matchAll(/Ligne \d : ([^.]*)\./g)].map((m) => m[1].split(', ')), num = (t) => (/^\d+$/.test(t) ? +t : null), T = [];
    for (let n = 4; n < 13; n++) for (let k = 1; k < n; k++) {
      const v = l.map((_, i) => l[0].map((__, j) => binom(n + i, k + j)));
      if (l.every((x, i) => x.every((t, j) => j < i || num(t) === null || num(t) === v[i][j]))) T.push(v[0][l[0].length - 1]);
    }
    return new Set(T).size === 1 ? T[0] : NaN;
  },
  'Suites à deux issues': (q) => { const [n, k] = dol(q.statement).filter((x) => x > 1); return parties(n, (m) => bits(m) === k); },
  'Coefficients binomiaux : vrai ou faux': (q, o) => o.multi(q, (t) => {
    const e = t.match(/ensemble à \$(\d+)\$ éléments a \$(\d+)\$ parties/); if (e) return parties(+e[1], () => true) === +e[2];
    const [g, d] = t.match(/\$([^$]*)\$/)[1].split('='); return val(g) === val(d);
  }),
  // chaque choix est évalué, et comparé au nombre de groupes énumérés
  'Traduire une condition par un calcul': (q) => {
    const [a, b, k] = dol(q.statement), g = (1 << a) - 1, c = q.statement.match(/\*\*(.*?)\*\*/)[1];
    const ok = (x) => (/exactement deux/.test(c) ? x === 2 : /au plus/.test(c) ? x < 2 : / et au moins/.test(c) ? x > 0 && x < k : x > 0);
    let v = 0; const pas = (i, pris, x) => { if (pris === k) { if (ok(x)) v++; return; } if (i === a + b) return; pas(i + 1, pris + 1, x + (i < a ? 1 : 0)); pas(i + 1, pris, x); }; pas(0, 0, 0);
    return q.options.map((t) => val(t) === v && g > 0);
  },
  // toutes les permutations, places de 0 et de 1
  'Voisins, séparés ou aux extrémités': (q) => {
    const [n] = dol(q.statement), s = q.statement; let v = 0;
    const pas = (l) => { if (l.length === n) { const d = Math.abs(l.indexOf(0) - l.indexOf(1)); if (/ne mettent pas/.test(s) ? d > 1 : /à côté|côte à côte/.test(s) ? d === 1 : d === n - 1) v++; return; } for (let i = 0; i < n; i++) if (!l.includes(i)) pas([...l, i]); };
    pas([]); return v;
  },
  // le programme est exécuté, ligne par ligne
  'Ce que compte un programme': (q) => {
    const L = q.statement.match(/```python\n([\s\S]*?)\n```/)[1].split('\n'), E = {};
    const val1 = (t) => t.split('+').map((x) => x.trim()).reduce((a, x) => a + (/^\d+$/.test(x) ? +x : E[x]), 0), marge = (l) => l.match(/^ */)[0].length;
    let sortie = null;
    const bloc = (i, m) => { // exécute les lignes de marge m à partir de i
      while (i < L.length && marge(L[i]) >= m) {
        const l = L[i].trim(); let f = i + 1; while (f < L.length && marge(L[f]) > m) f++;
        const r = l.match(/^for (\w) in range\((.*)\):$/), c = l.match(/^if (\w) != (\w):$/), a = l.match(/^(\w) = (.*)$/);
        if (r) { const b = r[2].split(',').map(val1), [d, e] = b.length > 1 ? b : [0, b[0]]; for (let x = d; x < e; x++) { E[r[1]] = x; bloc(i + 1, m + 4); } } else if (c) { if (E[c[1]] !== E[c[2]]) bloc(i + 1, m + 4); } else if (a) E[a[1]] = val1(a[2]); else sortie = E[l.match(/print\((\w)\)/)[1]];
        i = f;
      }
    };
    bloc(0, 0); return sortie;
  },
  'Démonstration par dénombrement à reconstituer': (q, o) => o.ordre(q, /relation de Pascal/.test(q.statement) ? [/On fixe/, /On sépare/, /premier cas/, /second cas/, /On additionne/]
    : /a \$2\^n\$ parties\. On veut en déduire/.test(q.statement) ? [/On classe/, /La classe numéro/, /une seule classe/, /ce total est connu/]
      : /k!/.test(q.statement.split('\n')[0]) ? [/On va compter/, /Première façon/, /Seconde façon/, /sont égaux/, /On divise/] : [/On numérote/, /on associe/, /d'une seule/, /principe multiplicatif/]),
  'Retrouver un effectif': (q) => {
    const s = q.statement.replace(/\\,/g, ''), V = +s.match(/\$(\d+)\$/)[1];
    for (let n = 1; n < 60; n++) {
      let c = 0;
      if (/parfum|lampes/.test(s)) c = n < 12 ? parties(n, (m) => m > 0) : Infinity;
      else for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (/gare|reçoit|carte/.test(s) ? i !== j : i < j && !(/polygone/.test(s) && (j === i + 1 || (i === 0 && j === n - 1)))) c++;
      if (c === V) return n;
    }
    return NaN;
  },
  // nombre de chemins, case par case
  'Chemins et point de passage': (q) => {
    const P = [...sansFig(q.statement).matchAll(/([BK])\((\d+) ; (\d+)\)/g)].reduce((r, m) => ({ ...r, [m[1]]: [+m[2], +m[3]] }), {}), [a, b] = P.B, [x, y] = P.K;
    const nb = (bloque) => { const T = {}; for (let i = 0; i <= a; i++) for (let j = 0; j <= b; j++) T[[i, j]] = bloque && i === x && j === y ? 0 : i + j === 0 ? 1 : (T[[i - 1, j]] || 0) + (T[[i, j - 1]] || 0); return T[[a, b]]; };
    return /empêchent/.test(q.statement) ? nb(true) : nb(false) - nb(true);
  },
  // chaque personne reçoit une équipe ; sans nom, une répartition est écrite avec ses équipes triées
  'Partager un groupe en équipes': (q) => {
    const s = q.statement, x = dol(s), n = x[0], t = /trois équipes/.test(s) ? [x[1], x[1], x[1]] : x.length > 2 ? [x[1], x[2]] : [x[1], x[1]], nomme = /rouge/.test(s), vus = new Set();
    const pas = (i, E) => { if (i === n) { const l = E.map((e) => e.join('-')); vus.add((nomme ? l : l.sort()).join('|')); return; } E.forEach((e, j) => { if (e.length < t[j]) pas(i + 1, E.map((f, k) => (k === j ? [...f, i] : f))); }); };
    pas(0, t.map(() => [])); return vus.size;
  }
};
