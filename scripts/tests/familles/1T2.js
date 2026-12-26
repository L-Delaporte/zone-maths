'use strict';
/**
 * 1T2 : chaque réponse est retrouvée d'après le seul énoncé affiché, en exécutant les programmes qu'il contient.
 * L'interprète ci-dessous lit le petit fragment de Python du chapitre avec les règles de Python (décalages, priorités, 6 / 2 affiche 3.0) ;
 * toute écriture inconnue l'arrête.
 */

// ---------------------------------------------------------------- interprète Python
class Reel { constructor(v) { this.v = v; } }
const brut = (x) => (x instanceof Reel ? x.v : x === true ? 1 : x === false ? 0 : x);
const erreur = (t) => { throw new Error(t); };
const nombre = (x) => { const v = brut(x); return typeof v === 'number' ? v : erreur('TypeError'); };
const vrai = (x) => (Array.isArray(x) || typeof x === 'string' ? x.length > 0 : brut(x) !== 0);
const ecrit = (x, dedans) => (x instanceof Reel ? (Number.isInteger(x.v) ? `${x.v}.0` : String(x.v)) : x === true ? 'True' : x === false ? 'False' : Array.isArray(x) ? `[${x.map((y) => ecrit(y, true)).join(', ')}]` : typeof x === 'string' && dedans ? `'${x}'` : x === null || x === undefined ? 'None' : String(x));
const calcul = (op, a, b) => {
  if (op === '+' && typeof a === 'string' && typeof b === 'string') return a + b;
  if (op === '+' && Array.isArray(a) && Array.isArray(b)) return a.concat(b);
  const x = nombre(a), y = nombre(b), reel = a instanceof Reel || b instanceof Reel || op === '/' || (op === '**' && y < 0);
  if (/[/%]/.test(op) && !y) erreur('ZeroDivisionError');
  const r = { '+': () => x + y, '-': () => x - y, '*': () => x * y, '/': () => x / y, '//': () => Math.floor(x / y), '%': () => x - y * Math.floor(x / y), '**': () => x ** y }[op]();
  return reel ? new Reel(r) : r;
};
const egal = (a, b) => (Array.isArray(a) && Array.isArray(b) ? a.length === b.length && a.every((x, i) => egal(x, b[i])) : brut(a) === brut(b));
const compare = (op, a, b) => {
  if (op === '==') return egal(a, b);
  if (op === '!=') return !egal(a, b);
  const x = brut(a), y = brut(b);
  if (typeof x !== typeof y || typeof x === 'object') erreur('TypeError');
  return { '<': x < y, '>': x > y, '<=': x <= y, '>=': x >= y }[op];
};
const place = (l, i) => { if (!Array.isArray(l) || !Number.isInteger(i)) erreur('TypeError'); const k = i < 0 ? i + l.length : i; if (k < 0 || k >= l.length) erreur('IndexError'); return k; };
const JETON = /\s*(\d+\.\d+|\d+|[A-Za-z_]\w*|'[^']*'|"[^"]*"|\*\*|\/\/|[<>=!]=|[-+*/%<>()[\],.=:])/y;
const jetons = (s) => { const out = []; let i = 0; const t = s.trimEnd(); while (i < t.length) { JETON.lastIndex = i; const m = JETON.exec(t); if (!m) erreur('Python non lu : ' + s); out.push(m[1]); i = JETON.lastIndex; } return out; };

/** Une expression devient une fonction de l'environnement */
function expression(tk) {
  let i = 0;
  const vu = (x) => (tk[i] === x ? (i++, true) : false), attend = (x) => { if (!vu(x)) erreur(`SyntaxError : ${x} attendu dans ${tk.join(' ')}`); };
  const suite = (fin) => { const l = []; if (vu(fin)) return l; do l.push(ou()); while (vu(',')); attend(fin); return l; };
  const atome = () => {
    const t = tk[i++];
    if (t === undefined) return erreur('SyntaxError : fin de ligne');
    if (/^\d+\.\d+$/.test(t)) return () => new Reel(+t);
    if (/^\d+$/.test(t)) return () => +t;
    if (/^['"]/.test(t)) return () => t.slice(1, -1);
    if (t === '(') { const e = ou(); attend(')'); return e; }
    if (t === '[') {
      if (vu(']')) return () => [];
      const e = ou();
      if (vu('for')) { const x = tk[i++]; attend('in'); const l = ou(), c = vu('if') ? ou() : () => true; attend(']'); return (v) => { const w = Object.create(v); return l(v).filter((y) => { w[x] = y; return vrai(c(w)); }).map((y) => { w[x] = y; return e(w); }); }; }
      const r = [e]; while (vu(',')) r.push(ou()); attend(']'); return (v) => r.map((f) => f(v));
    }
    if (/^(?:True|False)$/.test(t)) return () => t === 'True';
    if (!/^[A-Za-z_]\w*$/.test(t) || /^(?:for|in|if|else|while|and|or|not|def|return)$/.test(t)) return erreur('SyntaxError : ' + tk.join(' '));
    return (v) => (t in v ? v[t] : erreur('NameError : ' + t));
  };
  const appel = () => {
    let e = atome();
    for (;;) {
      const f = e;
      if (vu('(')) { const a = suite(')'); e = (v) => { const g = f(v); return typeof g === 'function' ? g(...a.map((x) => x(v))) : erreur('TypeError : appel'); }; } else if (vu('[')) { const k = ou(); attend(']'); e = (v) => { const l = f(v); return l[place(l, brut(k(v)))]; }; } else if (vu('.')) {
        const m = tk[i++]; attend('('); const a = suite(')');
        e = (v) => {
          const l = f(v), p = a.map((x) => x(v)); if (!Array.isArray(l)) erreur('AttributeError');
          if (m === 'append' && p.length === 1) { l.push(p[0]); return null; }
          if (m === 'insert' && p.length === 2) { const k = brut(p[0]); l.splice(k < 0 ? Math.max(0, k + l.length) : k, 0, p[1]); return null; }
          if (m === 'pop' && p.length < 2) return l.splice(place(l, p.length ? brut(p[0]) : -1), 1)[0];
          return erreur('AttributeError : ' + m);
        };
      } else return e;
    }
  };
  const puissance = () => { const a = appel(); if (!vu('**')) return a; const b = oppose(); return (v) => calcul('**', a(v), b(v)); };
  const oppose = () => { if (!vu('-')) return puissance(); const a = oppose(); return (v) => calcul('*', -1, a(v)); };
  const gauche = (plus, ops) => () => { let a = plus(); while (ops.includes(tk[i])) { const op = tk[i++], x = a, b = plus(); a = (v) => calcul(op, x(v), b(v)); } return a; };
  const produit = gauche(oppose, ['*', '/', '//', '%']), somme = gauche(produit, ['+', '-']);
  const relation = () => { const a = somme(), l = []; while (/^(?:[<>=!]=|<|>)$/.test(tk[i] || '')) l.push([tk[i++], somme()]); return l.length ? (v) => { let x = a(v); for (const [op, f] of l) { const y = f(v); if (!compare(op, x, y)) return false; x = y; } return true; } : a; };
  const non = () => { if (!vu('not')) return relation(); const a = non(); return (v) => !vrai(a(v)); };
  const et = () => { let a = non(); while (vu('and')) { const x = a, b = non(); a = (v) => { const y = x(v); return vrai(y) ? b(v) : y; }; } return a; };
  const ou = () => { let a = et(); while (vu('or')) { const x = a, b = et(); a = (v) => { const y = x(v); return vrai(y) ? y : b(v); }; } return a; };
  const l = [ou()]; while (vu(',')) l.push(ou());
  if (i !== tk.length) erreur('SyntaxError : ' + tk.join(' '));
  return l.length > 1 ? (v) => l.map((f) => f(v)) : l[0];
}

/** Exécute un programme : { sortie: lignes affichées, v: variables } ; hasard : fonction qui remplace random() */
function executer(texte, hasard) {
  const L = texte.split('\n').filter((l) => l.trim()).map((l) => ({ d: l.length - l.trimStart().length, t: l.trim(), tk: jetons(l) })), sortie = [], v = Object.create(null);
  let pas = 0;
  v.len = (l) => (Array.isArray(l) || typeof l === 'string' ? l.length : erreur('TypeError'));
  v.range = (a, b) => { const [x, y] = b === undefined ? [0, a] : [a, b]; if (!Number.isInteger(x) || !Number.isInteger(y)) erreur('TypeError : range'); return Array.from({ length: Math.max(0, y - x) }, (_, k) => x + k); };
  v.print = (...a) => { sortie.push(a.map((x) => ecrit(x)).join(' ')); return null; };
  const bloc = (i, d) => { // lignes i, i + 1… de décalage d : liste d'instructions, puis rang de la ligne suivante
    const out = [];
    while (i < L.length && L[i].d >= d) {
      const { d: e, t, tk } = L[i];
      if (e !== d) erreur('IndentationError : ' + t);
      if (tk[tk.length - 1] === ':') {
        if (!L[i + 1] || L[i + 1].d !== d + 4) erreur('IndentationError après : ' + t);
        const [corps, suivant] = bloc(i + 1, d + 4), mot = tk[0], dit = tk.slice(1, -1); i = suivant;
        if (mot === 'if') { const cas = [[expression(dit), corps]]; while (i < L.length && L[i].d === d && /^(?:elif|else)$/.test(L[i].tk[0])) { const c = L[i].tk[0] === 'else' ? () => true : expression(L[i].tk.slice(1, -1)), [b, s] = bloc(i + 1, d + 4); cas.push([c, b]); i = s; } out.push((w) => { const k = cas.find(([c]) => vrai(c(w))); return k ? suivre(k[1], w) : undefined; }); } else if (mot === 'while') { const c = expression(dit); out.push((w) => { while (vrai(c(w))) { const r = suivre(corps, w); if (r) return r; } return undefined; }); } else if (mot === 'for' && dit[1] === 'in') { const l = expression(dit.slice(2)); out.push((w) => { const x = l(w); if (!Array.isArray(x)) erreur('TypeError : boucle'); for (const y of x) { w[dit[0]] = y; const r = suivre(corps, w); if (r) return r; } return undefined; }); } else if (mot === 'def') { const p = dit.slice(2, -1).filter((x) => x !== ','); out.push((w) => { w[dit[0]] = (...a) => { if (a.length !== p.length) erreur('TypeError : nombre d\'entrées'); const z = Object.create(w); p.forEach((x, k) => { z[x] = a[k]; }); const r = suivre(corps, z); return r ? r[0] : null; }; }); } else erreur('SyntaxError : ' + t);
        continue;
      }
      i++;
      if (t === 'from random import random') { out.push((w) => { w.random = () => new Reel(hasard ? hasard() : Math.random()); }); continue; }
      if (tk[0] === 'return') { const e2 = expression(tk.slice(1)); out.push((w) => [e2(w)]); continue; }
      const k = tk.indexOf('=');
      if (k < 0) { const e2 = expression(tk); out.push((w) => { e2(w); }); continue; }
      const valeur = expression(tk.slice(k + 1)), g = tk.slice(0, k);
      if (g.length === 1 && /^[A-Za-z_]\w*$/.test(g[0])) out.push((w) => { w[g[0]] = valeur(w); });
      else if (g[1] === ',' && g.every((x, j) => (j % 2 ? x === ',' : /^[A-Za-z_]\w*$/.test(x)))) out.push((w) => { const x = valeur(w); g.filter((_, j) => j % 2 === 0).forEach((n, j) => { w[n] = x[j]; }); });
      else if (g[1] === '[' && g[g.length - 1] === ']') { const r = expression(g.slice(2, -1)); out.push((w) => { const l = w[g[0]] || erreur('NameError'); l[place(l, brut(r(w)))] = valeur(w); }); } else erreur('SyntaxError : ' + t);
    }
    return [out, i];
  };
  const suivre = (l, w) => { for (const f of l) { if (++pas > 60000) erreur('boucle sans fin'); const r = f(w); if (r) return r; } return undefined; };
  const [tout, fin] = bloc(0, 0);
  if (fin !== L.length) erreur('IndentationError');
  if (suivre(tout, v)) erreur('return hors d\'une fonction');
  return { sortie, v };
}

// ---------------------------------------------------------------- lecture de l'énoncé
/** Programmes affichés, dans l'ordre */
/** Programmes de l'énoncé ; une ligne de plus de 36 signes est refusée : sa fin serait cachée sur un téléphone */
const programmes = (s) => { const l = [...s.matchAll(/```python\n([\s\S]*?)\n```/g)].map((m) => m[1]), long = l.join('\n').split('\n').find((x) => x.length > 36); return long ? erreur('ligne trop longue : ' + long) : l.length ? l : erreur('programme absent'); };
const affiche = (texte) => { const s = executer(texte).sortie; if (s.length !== 1) erreur(`${s.length} affichages`); return Number(s[0]); };
/** Textes en ligne : `code` */
const codes = (s) => [...s.replace(/```[\s\S]*?```/g, '').matchAll(/`([^`]+)`/g)].map((m) => m[1]);
/** Choix d'un QCM : vrai si juge(code) l'est ; une écriture que Python refuse est fausse */
const choix = (q, juge) => q.options.map((t) => { try { return !!juge(codes(t)[0]); } catch (e) { return false; } });
const lignes = (s) => s.split('\n').filter((l) => l.startsWith('|')).map((l) => l.slice(1, -1).split('|').map((c) => c.trim()));
const RANGS = ['première', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième'];
/** Résultat demandé par une phrase (« la proportion de colis de plus de $15$ kg ») pour une liste L, sans passer par un programme */
const vise = (phrase, L) => {
  const p = phrase.replace(/\*\*/g, ''), m = p.match(/de plus de \$(\d+)\$/), t = (m ? L.filter((x) => x > +m[1]) : L.slice()).sort((a, b) => a - b), S = t.reduce((a, x) => a + x, 0);
  return /nombre/.test(p) ? t.length : /proportion/.test(p) ? t.length / L.length : / totale? /.test(p) ? S : / moyen(?:ne)? /.test(p) ? S / t.length : /plus grande? /.test(p) ? t[t.length - 1] : /plus petite? /.test(p) ? t[0] : erreur('but non lu : ' + phrase);
};
const proche = (a, b) => Math.abs(a - b) < 1e-9;
/** Lettres des propositions jugées vraies */
const lettres = (q, juge) => { const l = [...q.statement.matchAll(/^\*\*([A-E])\.\*\* (.*)$/gm)]; return l.length > 3 ? l.filter((m) => juge(m[2])).map((m) => m[1]).join('') : erreur('propositions non lues'); };
/** Liste donnée seule, avant le programme, F = [4, 7, 9] : [ce texte, les valeurs] */
const donnee = (s) => { const [d] = programmes(s); if (!/^\w = \[.*\]$/.test(d)) erreur('liste absente'); return [d, executer(d).v[d[0]]]; };
const permutations = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => permutations([...l.slice(0, i), ...l.slice(i + 1)]).map((p) => [x, ...p])));

module.exports = {
  // toutes les cases visibles du tableau sont recalculées, pas seulement celle qui manque
  'Compléter un tableau d\'exécution': (q) => {
    const [P] = programmes(q.statement), T = lignes(q.statement), [, x, s] = T[0].map((c) => c.replace(/`/g, '')), corps = P.split('\n');
    let manque = null;
    T.slice(2).forEach((l, k) => {
      const debut = corps[1].replace(/\[(.*)\]/, (m, t) => `[${t.split(', ').slice(0, k).join(', ')}]`), { v } = executer([corps[0], debut, ...corps.slice(2)].join('\n'));
      if (k ? l[0] !== String(k) || +l[1] !== v[x] : l[0] !== 'départ' || l[1] !== '') erreur('ligne ' + k);
      if (l[2] === '$\\mathbf{?}$') manque = v[s]; else if (+l[2] !== v[s]) erreur(`case fausse au tour ${k}`);
    });
    return manque;
  },
  'Prévoir les affichages d\'une boucle': (q) => {
    const { sortie } = executer(programmes(q.statement)[0]);
    return /Combien/.test(q.statement) ? sortie.length : +sortie[sortie.length - 1].match(/\d+/)[0];
  },
  // chaque instruction est exécutée sur la liste, puis comparée à la liste voulue, lue dans la phrase
  'Choisir l\'instruction qui modifie une liste': (q, o) => {
    const [depart] = programmes(q.statement), [nom] = depart.split(' '), L = executer(depart).v[nom];
    const s = q.statement.replace(/\*\*/g, ''), r = RANGS.findIndex((x) => s.includes(x)), v = /enlev|enlèv/.test(s) ? null : +o.grab(s, /\$(\d+)\$/)[1], but = L.slice();
    if (/enlev|enlèv/.test(s)) but.splice(r, 1); else if (/position/.test(s)) but.splice(r, 0, v); else if (r < 0) but.push(v); else but[r] = v;
    return choix(q, (c) => ecrit(executer(`${depart}\n${c}`).v[nom]) === ecrit(but));
  },
  // les valeurs sont rattachées aux entrées de la fonction par leur unité
  'Choisir le bon appel d\'une fonction': (q, o) => {
    const [P] = programmes(q.statement), [, f, e] = o.grab(P, /def (\w+)\((.*)\):/);
    const UNITE = { jours: /\$([^$]+)\$ jours/, km: /\$([^$]+)\$ km/, masse: /\$([^$]+)\$ k?g/, volume: /\$([^$]+)\$ L/, taille: /\$([^$]+)\$ m(?!\w)/, prix: /à \$([^$]+)\$ €/, remise: /remise de \$([^$]+?)\\,\\%\$/ };
    const val = (c) => ecrit(executer(`${P}\nr = ${c}`).v.r), but = val(`${f}(${e.split(', ').map((x) => o.num(o.grab(q.statement, UNITE[x])[1])).join(', ')})`);
    return choix(q, (c) => val(c) === but);
  },

  // chaque instruction est mise à la place des points, puis le programme est exécuté
  'Compteur ou accumulateur ?': (q, o) => {
    const [P] = programmes(q.statement), but = vise(o.grab(q.statement, /On veut afficher ([^.]*)\./)[1], executer(P.split('\n')[0]).v[P[0]]);
    return choix(q, (c) => affiche(P.replace('___', c)) === but);
  },
  // la règle, écrite en français, et chaque condition sont comparées sur une grille de valeurs, bornes comprises
  'Traduire une condition en Python': (q, o) => {
    const s = q.statement.replace(/\*\*/g, ''), n = (re) => o.grab(s, re).slice(1).map(Number); let regle, nom, cas = [''];
    if (/diamètre/.test(s)) { const [a, b] = n(/entre \$(\d+)\$ et \$(\d+)\$, bornes comprises/); nom = 'd'; regle = (x) => x >= a && x <= b; } else if (/musée/.test(s)) { const [a, b] = n(/moins de \$(\d+)\$ ans et aux plus de \$(\d+)\$ ans/); nom = 'a'; regle = (x) => x < a || x > b; } else { const [m] = n(/dépassent \$(\d+)\$ €/); nom = 'm'; cas = ['oui', 'non']; regle = (x, c) => c === 'oui' && x > m; }
    const valeurs = Array.from({ length: 400 }, (_, i) => i / 2);
    return choix(q, (c) => cas.every((k) => valeurs.every((x) => executer(`carte = '${k}'\n${nom} = ${x}\nr = 0\nif ${c}:\n    r = 1`).v.r === (regle(x, k) ? 1 : 0))));
  },
  // la liste est relue dans la description du diagramme
  'Un diagramme et un programme': (q, o) => {
    const v = [...o.grab(q.statement, /aria-label="Diagramme en barres : ([^"]*)\."/)[1].matchAll(/ (\d+)(?=,|$)/g)].map((m) => m[1]), nom = codes(q.statement)[0];
    return v.length === 5 ? affiche(`${nom} = [${v.join(', ')}]\n${programmes(q.statement)[0]}`) : erreur('diagramme non lu');
  },
  'Calculer un total avec deux listes': (q) => affiche(programmes(q.statement)[0]),

  // les trois programmes sont exécutés sur la liste : un seul doit donner le résultat demandé
  'Quel programme répond à la question ?': (q, o) => {
    const [d, L] = donnee(q.statement), but = vise(o.grab(q.statement, /On veut afficher ([^.]*)\./)[1], L), qui = [...q.statement.matchAll(/\*\*(\S+)\*\*\n\n```python\n([\s\S]*?)\n```/g)];
    if (qui.length !== 3) erreur('trois programmes attendus');
    return q.options.map((t) => proche(affiche(`${d}\n${qui.find((m) => m[1] === t)[2]}`), but));
  },
  'À quoi sert ce programme ?': (q) => { const [P] = programmes(q.statement), L = executer(P.split('\n')[0]).v[P[0]], r = affiche(P); return q.options.map((t) => proche(vise(t, L), r)); },
  // l'affichage annoncé est vérifié, puis chaque ligne est remplacée par celle du programme juste, écrit ici
  'Trouver la ligne à corriger': (q, o) => {
    const [d, L] = donnee(q.statement), [, phrase, but, vu] = o.grab(q.statement, /doit afficher (.*?), c'est-à-dire \$([^$]+)\$\. Il affiche pourtant \$([^$]+)\$/).map((x, i) => (i > 1 ? o.num(x) : x));
    const l = programmes(q.statement)[1].split('\n').map((x, i) => (x.startsWith(`${i + 1}  `) ? x.slice(3) : erreur('numéro de ligne'))), s = o.grab(phrase, /\$(\d+)\$/)[1];
    const sur = ['r = 0', `for x in ${d[0]}:`, `    if x > ${s}:`, `        r = r + ${/nombre/.test(phrase) ? 1 : 'x'}`, 'print(r)'], essai = (t) => affiche([d, ...t].join('\n'));
    if (vise(phrase, L) !== but || essai(l) !== vu) erreur('affichage annoncé faux');
    const bons = [1, 2, 3, 4, 5].filter((k) => essai(l.map((x, i) => (i === k - 1 ? sur[i] : x))) === but);
    return bons.length === 1 ? bons[0] : erreur('ligne à corriger : ' + bons);
  },
  // toutes les permutations sont essayées sur trois listes : une seule doit convenir
  'Remettre un programme dans l\'ordre': (q, o) => {
    const l = [...q.statement.matchAll(/^\*\*([A-F])\.\*\* `(.*)`$/gm)].map((m) => [m[1], m[2].replace(/····/g, '    ')]), [, phrase] = o.grab(q.statement, /(?:affiche|renvoie) (.*?), mais ses lignes/), F = codes(q.statement)[0];
    const s = +(phrase.match(/\$(\d+)\$/) || [0, 20])[1], listes = [[s + 7, s - 3, s + 1, s - 1], [s - 2, s + 5, s + 4, s + 9, s], [s, s + 2, s - 4]], f = l.some((x) => /^def/.test(x[1]));
    const convient = (p, L) => { const t = `${F} = [${L.join(', ')}]\n${p.map((x) => x[1]).join('\n')}`; return proche(affiche(f ? `${t}\nprint(calcule(${F}))` : t), vise(phrase, L)); };
    const bons = permutations(l).filter((p) => { try { return listes.every((L) => convient(p, L)); } catch (e) { return false; } });
    return bons.length === 1 ? bons[0].map((x) => x[0]).join('') : erreur(`${bons.length} ordres possibles`);
  },

  'Comparer chaque valeur à la suivante': (q) => affiche(programmes(q.statement)[0]),
  // chaque modification est faite dans le programme, puis le programme modifié est exécuté
  'Prévoir l\'effet d\'une modification': (q, o) => {
    const [P] = programmes(q.statement), l = P.split('\n'), avant = affiche(P), L = executer(l[0]).v[P[0]], change = (a, b) => (P.includes(a) ? P.replace(a, b) : erreur('modification : ' + a)), s = +o.grab(l[3], /(\d+)/)[1];
    if (avant !== +o.grab(q.statement, /Ce programme affiche \$(\d+)\$/)[1] || l.length !== 6) erreur('affichage annoncé faux');
    return lettres(q, (t) => {
      const v = +(t.match(/la valeur \$(\d+)\$/) || [])[1];
      if (/par `>=`/.test(t)) return (affiche(change(' > ', ' >= ')) === avant) === /ne change pas/.test(t);
      if (/on ajoute/.test(t)) return affiche(change(']', `, ${v}]`)) === avant + 1;
      if (/ordre croissant/.test(t)) return (affiche([`${P[0]} = [${L.slice().sort((a, b) => a - b).join(', ')}]`, ...l.slice(1)].join('\n')) === avant) === /ne change pas/.test(t);
      if (/`r = 0` au début/.test(t)) { const r = affiche([l[0], l[2], '    r = 0', ...l.slice(3)].join('\n')); return /ne change pas/.test(t) ? r === avant : r === 0 || r === 1; }
      if (/`print\(r\)`/.test(t)) return executer([...l.slice(0, 5), '    print(r)'].join('\n')).sortie.length === (/un seul/.test(t) ? 1 : +o.grab(t, /\$(\d+)\$ nombres/)[1]);
      const r = affiche(change('r + 1', 'r + x')), g = L.filter((x) => x > s), S = g.reduce((a, x) => a + x, 0); return proche(r, /somme/.test(o.grab(t, /on obtient (.*)/)[1]) ? S : S / g.length);
    });
  },
  // le programme est exécuté avec des nombres au hasard, puis avec une grille régulière pour comparer deux conditions
  'Juger un programme de simulation': (q, o) => {
    const [P] = programmes(q.statement), l = P.split('\n'), N = +o.grab(P, /range\((\d+)\)/)[1], p = o.num(o.grab(q.statement, /la probabilité \$([^$]+)\$\./)[1]);
    const melange = (g) => () => { g = (g * 48271) % 2147483647; return g / 2147483647; }, joue = (t, h) => +executer(t, h).sortie[0], essais = [11, 222, 3333, 44444].map((g) => joue(P, melange(g)));
    const part = (t) => { let k = 0; return joue(t.replace(/range\(\d+\)/, 'range(10000)').replace(/print.*/, 'print(r / 10000)'), () => (k++ + 0.5) / 10000); }, pres = (a, b) => Math.abs(a - b) < 0.35 * b;
    if (!proche(part(P), p) || !l[5].endsWith(`/ ${N})`)) erreur('le programme ne simule pas la situation');
    return lettres(q, (t) => {
      if (/^`r` compte/.test(t)) { const r = executer(P, melange(7)).v.r; return /tous/.test(t) ? r === N : pres(r, N * p); }
      if (/^Deux exécutions/.test(t)) return new Set(essais).size > 1;
      if (/toujours/.test(t)) return essais.every((x) => proche(x, p));
      if (/entre \$0\$ et \$1\$/.test(t)) return essais.every((x) => x >= 0 && x <= 1);
      if (/en général proche/.test(t)) return essais.every((x) => pres(x, o.num(o.grab(t, /proche de \$([^$]+)\$/)[1])));
      if (/^Avec la condition/.test(t)) return proche(part(P.replace(/if .*:/, `if ${o.grab(t, /`([^`]+)`/)[1]}:`)), p);
      const seule = pres(joue(P.replace(/range\(\d+\)/, 'range(5000)'), melange(5)), p); return /deux lignes/.test(t) ? !seule : seule;
    });
  }
};
