/**
 * Découpe un fichier JavaScript du site en unités de premier niveau, sans dépendance — L'Établi des Maths
 *
 * Utilisé par scripts/build_chapters.js pour ne garder, par chapitre, que le code dont il a besoin.
 * Unités reconnues (au premier niveau d'un fichier ou d'un module « (function () { … })(); ») :
 *   members  window.X = { … } et Object.assign(window.X, { … }) : une entrée par méthode ou propriété
 *   decl     const, let, function
 *   table    const X = { … } dont toutes les clés sont des identifiants de chapitre (ou Object.assign(X, { … }))
 *   ids      const X = [ … ] ne contenant que des identifiants de chapitre
 *   effect   appel dont le premier argument est un identifiant de chapitre : reg('2G1', 1, …);
 *   glue     tout le reste (garde, branchement), conservé tel quel
 * Les fichiers suivent le style du dépôt (points-virgules) ; chaque unité est vérifiée par new vm.Script.
 */
'use strict';

const vm = require('vm');

const REGEX_AFTER = new Set(['return', 'typeof', 'case', 'in', 'of', 'delete', 'void', 'throw', 'new', 'else', 'do']);

/** Jetons { t: ws|comment|str|tpl|regex|word|punct, s } ; until : s'arrête à l'accolade fermante non appariée. */
function tokenize(src, start = 0, until = false) {
  const out = [];
  let i = start, depth = 0, prev = null;
  const push = (t, end) => {
    const tok = { t, s: src.slice(i, end) };
    out.push(tok);
    if (t !== 'ws' && t !== 'comment') prev = tok;
    i = end;
  };
  while (i < src.length) {
    const c = src[i], d = src[i + 1];
    if (/\s/.test(c)) {
      let j = i + 1;
      while (j < src.length && /\s/.test(src[j])) j++;
      push('ws', j);
    } else if (c === '/' && d === '/') {
      let j = src.indexOf('\n', i);
      if (j < 0) j = src.length;
      push('comment', j);
    } else if (c === '/' && d === '*') {
      push('comment', src.indexOf('*/', i) + 2);
    } else if (c === "'" || c === '"') {
      let j = i + 1;
      while (src[j] !== c) j += src[j] === '\\' ? 2 : 1;
      push('str', j + 1);
    } else if (c === '`') {
      let j = i + 1;
      while (src[j] !== '`') {
        if (src[j] === '\\') j += 2;
        else if (src[j] === '$' && src[j + 1] === '{') j = tokenize(src, j + 2, true).end + 1;
        else j++;
        if (j >= src.length) throw new Error('gabarit non terminé');
      }
      push('tpl', j + 1);
    } else if (/[\w$\u00C0-\uFFFF]/.test(c)) {
      let j = i + 1;
      while (j < src.length && /[\w$\u00C0-\uFFFF]/.test(src[j])) j++;
      push('word', j);
    } else if (c === '/' && (!prev || (prev.t === 'punct' ? !/[)\]}]/.test(prev.s) : prev.t === 'word' && REGEX_AFTER.has(prev.s)))) {
      let j = i + 1, inClass = false;
      while (src[j] !== '/' || inClass) {
        if (src[j] === '\\') j++;
        else if (src[j] === '[') inClass = true;
        else if (src[j] === ']') inClass = false;
        else if (src[j] === '\n') throw new Error(`expression régulière mal reconnue : ${src.slice(i, i + 60)}`);
        j++;
      }
      j++;
      while (/[a-z]/.test(src[j])) j++;
      push('regex', j);
    } else {
      if ('([{'.includes(c)) depth++;
      if (')]}'.includes(c)) {
        if (depth === 0 && until) { out.end = i; return out; }
        depth--;
      }
      push('punct', i + 1);
    }
  }
  out.end = i;
  return out;
}

const solid = toks => toks.filter(k => k.t !== 'ws' && k.t !== 'comment');

/** Texte sans commentaires ni lignes vides ; les chaînes et gabarits restent intacts. */
function textOf(toks) {
  const kept = [];
  for (const k of toks) {
    const last = kept[kept.length - 1];
    if (k.t === 'comment') {
      if (k.s.startsWith('/*') && last && last.t !== 'ws') kept.push({ t: 'ws', s: ' ' });
    } else if (k.t === 'ws' && last && last.t === 'ws') {
      last.s = /\n/.test(last.s + k.s) ? (k.s.includes('\n') ? '\n' + k.s.slice(k.s.lastIndexOf('\n') + 1) : last.s) : ' ';
    } else {
      kept.push({ t: k.t, s: k.t === 'ws' && k.s.includes('\n') ? '\n' + k.s.slice(k.s.lastIndexOf('\n') + 1) : k.s });
    }
  }
  return kept.map(k => k.s).join('').trim();
}

/** Découpe des jetons au premier niveau, sur une ponctuation (, ) ou en instructions (;). */
function splitAt(toks, mode) {
  const parts = [];
  let cur = [], depth = 0;
  const close = () => { if (solid(cur).length) parts.push(cur); cur = []; };
  for (let n = 0; n < toks.length; n++) {
    const k = toks[n];
    if (k.t === 'punct' && '([{'.includes(k.s)) depth++;
    if (k.t === 'punct' && ')]}'.includes(k.s)) depth--;
    if (mode === ',' && depth === 0 && k.t === 'punct' && k.s === ',') { close(); continue; }
    cur.push(k);
    if (mode !== ';' || depth !== 0 || k.t !== 'punct') continue;
    if (k.s === ';') close();
    else if (k.s === '}') {
      const first = solid(cur)[0].s;
      const next = toks.slice(n + 1).find(x => x.t !== 'ws' && x.t !== 'comment');
      if (['function', 'if', 'for', 'while', 'try', 'class'].includes(first) && !(next && ['else', 'catch', 'finally'].includes(next.s))) close();
    }
  }
  close();
  return parts;
}

/** Contenu de l'accolade (ou du crochet) ouverte au jeton n : { inner, end }. */
function group(toks, n) {
  let depth = 0;
  for (let j = n; j < toks.length; j++) {
    if (toks[j].t !== 'punct') continue;
    if ('([{'.includes(toks[j].s)) depth++;
    if (')]}'.includes(toks[j].s) && --depth === 0) return { inner: toks.slice(n + 1, j), end: j };
  }
  throw new Error('parenthèse non fermée');
}

const unquote = s => (/^['"]/.test(s) ? s.slice(1, -1) : s);

/** Propriétés d'un littéral objet : [{ name, text, value }] ; name null pour « ...x ». */
function propsOf(inner) {
  return splitAt(inner, ',').map(p => {
    const s = solid(p);
    if (s[0].s === '.') return { name: null, text: textOf(p), value: [] };
    if (['get', 'set', 'async'].includes(s[0].s) && !'(:'.includes(s[1].s)) throw new Error(`accesseur non pris en charge : ${textOf(p).slice(0, 60)}`);
    const colon = s[1] && s[1].s === ':';
    return { name: unquote(s[0].s), text: textOf(p), value: colon ? s.slice(2) : [], tokens: p };
  });
}

/** Unités d'une suite d'instructions ; scope : 0 au premier niveau du fichier, sinon numéro du module. */
function analyse(src, file, isChapter) {
  const units = [];
  let modules = 0;
  const add = u => {
    units.push(u);
    return u;
  };

  const walk = (toks, scope) => {
    const alias = {};
    const tables = {};
    const nsOf = list => {
      const s = list.map(k => k.s).join('');
      return s.startsWith('window.') ? s.slice(7) : alias[s] || null;
    };
    const keyed = inner => {
      const props = propsOf(inner);
      return props.length && props.every(p => p.name && isChapter(p.name)) ? props.map(p => ({ id: p.name, text: p.text })) : null;
    };
    const members = (ns, inner) => add({
      type: 'members', scope, ns,
      items: propsOf(inner).map(p => {
        const item = { name: p.name, text: p.text };
        if (p.value.length && p.value[0].s === '{') {
          const full = solid(p.tokens);
          const open = p.tokens.indexOf(full[2]);
          const g = group(p.tokens, open);
          const entries = keyed(g.inner);
          if (entries) item.entries = entries;
        }
        return item;
      })
    });

    for (const st of splitAt(toks, ';')) {
      const s = solid(st);
      const text = textOf(st);
      try { new vm.Script(`(function () {${text}\n})`); } catch (e) { throw new Error(`${file} : découpe incorrecte (${e.message}) : ${text.slice(0, 120)}`); }
      const word = s.map(k => k.s);

      // Module : (function () { … })();
      if (scope === 0 && word.slice(0, 5).join(' ') === '( function ( ) {') {
        const g = group(st, st.indexOf(s[4]));
        walk(g.inner, ++modules);
        continue;
      }
      // window.X = { … };
      if (word[0] === 'window' && word[1] === '.' && word[3] === '=' && word[4] === '{') {
        const g = group(st, st.indexOf(s[4]));
        if (solid(st.slice(g.end + 1)).every(k => k.s === ';')) { members(word[2], g.inner); continue; }
      }
      // Object.assign(cible, { … }); et enregistrement du collège : ( … ).call(window.MathsGenerators, { … });
      const at = word[0] === 'Object' && word[2] === 'assign' ? 3 : word.lastIndexOf('call') > 0 && word[0] === '(' ? word.lastIndexOf('call') + 1 : -1;
      const callAt = word[0] === '(' ? s.findIndex((k, n) => k.s === '(' && word[n - 1] === 'call' && word[n - 2] === '.' && word[n - 3] === ')') : at;
      if (callAt > 0 && word[callAt] === '(') {
        const g = group(st, st.indexOf(s[callAt]));
        const args = splitAt(g.inner, ',').map(a => ({ raw: a, s: solid(a) }));
        if (args.length === 2 && args[1].s[0].s === '{') {
          const inner = group(args[1].raw, args[1].raw.indexOf(args[1].s[0])).inner;
          const name = args[0].s.map(k => k.s).join('');
          if (tables[name]) {
            const entries = keyed(inner);
            if (!entries) throw new Error(`${file} : complément de ${name} sans identifiant de chapitre`);
            add({ type: 'table', scope, name, entries, extend: true });
            continue;
          }
          if (nsOf(args[0].s)) { members(nsOf(args[0].s), inner); continue; }
        }
      }
      // X['sante-04'] = …; complète la table X
      if (tables[word[0]] && word[1] === '[' && word[3] === ']' && word[4] === '=' && isChapter(unquote(word[2]))) {
        add({ type: 'table', scope, name: word[0], entries: [{ id: unquote(word[2]), text }], assign: true });
        continue;
      }
      // Déclarations
      if (['const', 'let', 'var', 'function'].includes(word[0])) {
        if (word[0] === 'function') { add({ type: 'decl', scope, names: [word[1]], text }); continue; }
        if (word[2] === '=') {
          const name = word[1];
          if (word[3] === 'window' && word[4] === '.' && word[6] === ';') alias[name] = word[5];
          if ((word[3] === '{' || word[3] === '[')) {
            const g = group(st, st.indexOf(s[3]));
            if (solid(st.slice(g.end + 1)).every(k => k.s === ';')) {
              if (word[3] === '{') {
                const entries = g.inner.some(k => k.t !== 'ws' && k.t !== 'comment') && keyed(g.inner);
                if (entries) { tables[name] = true; add({ type: 'table', scope, name, entries }); continue; }
              } else {
                const list = solid(g.inner).filter(k => k.s !== ',');
                if (list.length && list.every(k => k.t === 'str' && isChapter(unquote(k.s)))) {
                  add({ type: 'ids', scope, name, ids: list.map(k => unquote(k.s)) });
                  continue;
                }
              }
            }
          }
        }
        // const { a, b: c } = G.outils; : une déclaration par nom
        if (word[1] === '{') {
          const g = group(st, st.indexOf(s[1])), rest = solid(st.slice(g.end + 1)).map(k => k.s).filter(k => k !== ';');
          const from = rest.slice(1).join(''), parts = splitAt(g.inner, ',').map(d => solid(d).map(k => k.s).filter(k => k !== ',')).filter(d => d.length);
          if (rest[0] === '=' && /^[\w$]+(?:\.[\w$]+)*$/.test(from) && parts.every(d => (d.length === 1 || (d.length === 3 && d[1] === ':')) && d.every(k => /^[\w$:]+$/.test(k)))) {
            parts.forEach(d => add({ type: 'decl', scope, names: [d[2] || d[0]], text: `\n  const ${d[2] || d[0]} = ${from}.${d[0]};` }));
            continue;
          }
        }
        const names = splitAt(st.slice(st.indexOf(s[1])), ',').map(d => solid(d)[0].s);
        if (names.some(n => !/^[\w$]+$/.test(n))) throw new Error(`${file} : déclaration non prise en charge : ${text.slice(0, 80)}`);
        add({ type: 'decl', scope, names, text });
        continue;
      }
      // reg('2G1', …);
      const open = word.indexOf('(');
      if (open > 0 && word.slice(0, open).every(w => /^[\w$.]+$/.test(w)) && s[open + 1].t === 'str' && isChapter(unquote(word[open + 1]))) {
        add({ type: 'effect', scope, id: unquote(word[open + 1]), text });
        continue;
      }
      add({ type: 'glue', scope, text });
    }
  };
  walk(tokenize(src), 0);
  units.forEach(u => { u.file = file; u.module = u.scope ? `${file}#${u.scope}` : null; });
  return units;
}

module.exports = { tokenize, textOf, analyse };
