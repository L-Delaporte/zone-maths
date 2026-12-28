'use strict';
/**
 * 1S3 : chaque réponse est retrouvée d'après le seul énoncé affiché, en exécutant les programmes qu'il contient.
 * L'interprète ci-dessous (celui de 2S4, avec remove, del, sum, max et random) suit les règles de Python ; toute écriture inconnue l'arrête.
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
          if (m === 'remove' && p.length === 1) { const k = l.findIndex((x) => egal(x, p[0])); if (k < 0) erreur('ValueError'); l.splice(k, 1); return null; }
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

/** Exécute un programme : { sortie: lignes affichées, v: variables } ; hasard(a, b) : remplace randint */
function executer(texte, hasard) {
  // une liste écrite sur plusieurs lignes
  const joint = texte.replace(/\[[^[\]]*\]/g, (m) => m.replace(/\s*\n\s*/g, ' '));
  const L = joint.split('\n').filter((l) => l.trim()).map((l) => ({ d: l.length - l.trimStart().length, t: l.trim(), tk: jetons(l) })), sortie = [], v = Object.create(null);
  let pas = 0;
  v.len = (l) => (Array.isArray(l) || typeof l === 'string' ? l.length : erreur('TypeError'));
  v.int = (x) => (typeof x === 'string' ? (/^-?\d+$/.test(x) ? +x : erreur('ValueError')) : Math.trunc(nombre(x)));
  v.str = (x) => ecrit(x);
  v.range = (a, b, p = 1) => { const [x, y] = b === undefined ? [0, a] : [a, b]; if (![x, y, p].every(Number.isInteger) || !p) erreur('TypeError : range'); const l = []; for (let k = x; p > 0 ? k < y : k > y; k += p) l.push(k); return l; };
  v.sum = (l) => l.reduce((a, b) => calcul('+', a, b), 0);
  v.max = (l) => l.reduce((a, b) => (compare('>', b, a) ? b : a));
  v.print = (...a) => { sortie.push(a.map((x) => ecrit(x)).join(' ')); return null; };
  const bloc = (i, d) => { // lignes i, i + 1… de décalage d : liste d'instructions, puis rang de la ligne suivante
    const out = [];
    while (i < L.length && L[i].d >= d) {
      const { d: e, t, tk } = L[i];
      if (e !== d) erreur('IndentationError : ' + t);
      if (tk[tk.length - 1] === ':') {
        if (!L[i + 1] || L[i + 1].d !== d + 4) erreur('IndentationError après : ' + t);
        const [corps, suivant] = bloc(i + 1, d + 4), mot = tk[0], dit = tk.slice(1, -1); i = suivant;
        if (mot === 'if') { const cas = [[expression(dit), corps]]; while (i < L.length && L[i].d === d && /^(?:elif|else)$/.test(L[i].tk[0])) { const c = L[i].tk[0] === 'else' ? () => true : expression(L[i].tk.slice(1, -1)), [b, s] = bloc(i + 1, d + 4); cas.push([c, b]); i = s; } out.push((w) => { const k = cas.find(([c]) => vrai(c(w))); return k ? suivre(k[1], w) : undefined; }); } else if (mot === 'while') { const c = expression(dit); out.push((w) => { while (vrai(c(w))) { const r = suivre(corps, w); if (r) return r; } return undefined; }); } else if (mot === 'for' && dit[1] === 'in') { const l = expression(dit.slice(2)); out.push((w) => { let x = l(w); if (typeof x === 'string') x = [...x]; if (!Array.isArray(x)) erreur('TypeError : boucle'); for (const y of x) { w[dit[0]] = y; const r = suivre(corps, w); if (r) return r; } return undefined; }); } else if (mot === 'def') { const p = dit.slice(2, -1).filter((x) => x !== ','); out.push((w) => { w[dit[0]] = (...a) => { if (a.length !== p.length) erreur('TypeError : nombre d\'entrées'); const z = Object.create(w); p.forEach((x, k) => { z[x] = a[k]; }); const r = suivre(corps, z); return r ? r[0] : null; }; }); } else erreur('SyntaxError : ' + t);
        continue;
      }
      i++;
      if (t === 'from random import random') { out.push((w) => { w.random = () => (hasard ? hasard() : new Reel(Math.random())); }); continue; }
      if (t === 'from random import randint') { out.push((w) => { w.randint = (a, b) => (hasard ? hasard(a, b) : a + Math.floor(Math.random() * (b - a + 1))); }); continue; }
      if (tk[0] === 'return') { const e2 = expression(tk.slice(1)); out.push((w) => [e2(w)]); continue; }
      if (tk[0] === 'del') { const e2 = expression(tk.slice(3, -1)); out.push((w) => { const l = w[tk[1]]; l.splice(place(l, brut(e2(w))), 1); }); continue; }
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
/** Programme de l'énoncé ; une ligne de plus de 36 signes est refusée : sa fin serait cachée sur un téléphone */
const programme = (q) => { const m = q.statement.match(/```python\n([\s\S]*?)\n```/); if (!m) erreur('programme absent'); const long = m[1].split('\n').find((x) => x.length > 36); return long ? erreur('ligne trop longue : ' + long) : m[1]; };
const affiche = (texte) => { const s = executer(texte).sortie; return s.length === 1 ? Number(s[0]) : erreur(`${s.length} affichages`); };
/** Affichage d'un programme, ou « refus » si Python s'arrête sur une erreur, « sans fin » s'il ne s'arrête pas */
const essai = (texte) => { try { return executer(texte).sortie.join('/'); } catch (e) { return /boucle sans fin/.test(e.message) ? 'sans fin' : 'refus'; } };
const code = (t) => [...t.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
const execute = (q) => affiche(programme(q));

module.exports = {
  // on essaie chaque indice, ou on compte les jours et les mois
  'Retrouver l\'indice d\'une valeur': (q, o) => {
    const p = programme(q), but = q.statement.match(/affiche \$(\d+)\$/), noms = /pluie/.test(q.statement) ? 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre' : 'lundi mardi mercredi jeudi vendredi samedi dimanche';
    if (but) { let i = 0; while (essai(p.replace('...', String(i))) !== but[1]) i++; return i; }
    const nom = o.grab(q.statement, /\*\*(?:d'|de )?([^*]+)\*\*/)[1]; let i = 0; for (const x of noms.split(' ')) { if (x === nom) break; i++; }
    return essai(p.replace('...', String(i))) === 'refus' ? erreur('jour absent') : i;
  },
  'Indices permis et indices hors de la liste': (q, o) => { const l = code(q.statement)[0]; return o.multi(q, (t) => essai(`${l}\nprint(${code(t)[0]})`) === 'refus'); },
  'Choisir l\'instruction qui transforme une liste': (q) => { const l = code(q.statement); return q.options.map((c) => essai(`L = ${l[1]}\n${code(c)[0]}\nprint(L)`) === l[3]); },
  'Compter ou additionner avec une condition': execute,
  // le tableau : on coupe la boucle après le tour demandé
  'Compléter un tableau d\'exécution': (q) => {
    const L = q.statement.split('\n').filter((l) => /^\|/.test(l)).map((l) => l.slice(1, -1).split('|').map((c) => c.trim())), r = L.find((l) => l.includes('?')), k = Number(r[0].match(/k = (\d)/)[1]), p = programme(q);
    const lu = (n) => executer(p.replace('range(4)', `range(${n})`)).v;
    L.filter((l) => /k = /.test(l[0]) && /\$/.test(l[1])).forEach((l) => { const v = lu(Number(l[0].match(/k = (\d)/)[1]) + 1); if (l[1] !== `$${v.u}$` || l[2] !== `$${v.s}$`) erreur('ligne donnée fausse'); });
    return lu(k + 1)[r.indexOf('?') === 1 ? 'u' : 's'];
  },
  'Comparer chaque élément au suivant': execute,
  'Du graphique à l\'instruction': (q) => {
    const pts = [...q.statement.match(/aria-label="([^"]*)"/)[1].matchAll(/\((\d) ; ([\d,]+)\)/g)].map((m) => Number(m[2].replace(',', '.')));
    return q.options.map((c) => { const l = executer(programme(q).replace('_____', code(c)[0])).v.L.map(brut); return pts.length === 5 && l.length === 5 && l.every((y, i) => Math.abs(y - pts[i]) < 0.006); });
  },
  'Contrôler le rang affiché par un programme': execute,
  // la fonction est croissante : on cherche par dichotomie les seuils qui donnent le résultat annoncé
  'Retrouver le seuil donné à une fonction': (q, o) => {
    const p = programme(q), r = Number(o.grab(q.statement, /a renvoyé \$(\d+)\$/)[1]), f = (A) => affiche(`${p}\nprint(seuil(${A}))`), premier = (k) => { let a = 0, b = 100000; while (b - a > 1) { const m = (a + b) >> 1; if (f(m) >= k) b = m; else a = m; } return b; };
    return /plus grand\*\*/.test(q.statement) ? premier(r + 1) - 1 : premier(r);
  },
  'Boucles qui ne s\'arrêtent jamais': (q, o) => { const u = o.grab(q.statement, /`u` vaut \$(\d+)\$/)[1]; return o.multi(q, (t) => { const [w, c] = code(t), r = essai(`u = ${u}\n${w}\n    ${c}\nprint(1)`); return r === 'refus' ? erreur('boucle refusée') : r === 'sans fin'; }); },
  'Suite de Syracuse dans une liste': execute,
  // chaque point compté représente la même petite aire ; la condition est essayée tout en bas du rectangle
  'Estimer une aire par Monte-Carlo': (q, o) => {
    const p = programme(q), [a, b] = [...p.matchAll(/ = (\d) \* random/g)].map((m) => +m[1]), N = +p.match(/range\((\d+)\)/)[1], c = +o.grab(q.statement, /affiche \$(\d+)\$/)[1], f = expression(jetons(p.match(/if (.*):/)[1]));
    let k = 0; for (let i = 0; i < 60; i++) for (let j = 0; j < 60; j++) if (vrai(f({ x: new Reel(a * (i + 0.5) / 60), y: new Reel(b * (j + 0.5) / 60) }))) k++;
    if (Math.abs(k / 3600 - c / N) > 0.05) erreur(`fréquence peu plausible : ${c / N} pour ${k / 3600}`);
    const bas = vrai(f({ x: new Reel(a / 2), y: new Reel(0.001) })); let aire = 0; for (let i = 0; i < (bas ? c : N - c); i++) aire += a * b;
    return aire / N;
  },
  // mille valeurs régulières de random()
  'De random() à l\'espérance': (q) => { let i = 0; const s = executer(`${programme(q)}\ns = 0\nfor i in range(1000):\n    s = s + gain()\nprint(s)`, () => new Reel((i++ + 0.5) / 1000)).sortie[0]; return Number(s) / 1000; },
  // toutes les montées possibles, une par une
  'Monter un escalier avec une liste': (q, o) => { const [, n] = o.grab(q.statement, /escalier de \$(\d+)\$ marches/).map(Number), pas = [...o.grab(q.statement, /monte (\$1\$.*?) marches/)[1].matchAll(/\d/g)].map((m) => +m[0]), monte = (r) => (r === 0 ? 1 : pas.reduce((s, x) => s + (x <= r ? monte(r - x) : 0), 0)); return monte(n); }
};
