'use strict';
/** 5N4 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (comptage, essais). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\\,/g, '');
const nombres = (s) => (s.match(/\d+/g) || []).map(Number);
/** Valeur d'un choix écrit avec des entiers, ×, +, ( ) et ^ */
const val = (s) => {
  const J = s.replace(/\\times/g, '*').match(/\d+|[+*()^]/g); let i = 0;
  const base = () => { if (J[i] === '(') { i++; const v = som(); i++; return v; } return +J[i++]; };
  const puis = () => { const b = base(); if (J[i] !== '^') return b; i++; let n = +J[i++], v = 1; while (n--) v *= b; return v; };
  const prod = () => { let v = puis(); while (J[i] === '*') { i++; v *= puis(); } return v; };
  const som = () => { let v = prod(); while (J[i] === '+') { i++; v += prod(); } return v; };
  return som();
};
const compte = (n, d, f) => { let c = 0; const T = (p) => { if (p.length === d) { if (f(p)) c++; return; } for (let i = 0; i < n; i++) T([...p, i]); }; T([]); return c; };

module.exports = {
  'Quel calcul compte ces carreaux ?': (q) => { const t = label(q), N = nombres(t), v = /cube/.test(t) ? compte(N[0], 3, () => true) : /^Deux carrés/.test(t) ? compte(N[0], 2, () => true) + compte(N[1], 2, () => true) : Array(N[0]).fill(N[1]).reduce((a, b) => a + b, 0); return q.options.map((o) => val(o) === v); },
  'Double, carré, triple ou cube ?': (q) => { const c = val(texte(q).match(/\$([^$]*)\$/)[1]); return q.options.map((o) => { const [a] = nombres(o); return (/double/.test(o) ? a + a : /triple/.test(o) ? a + a + a : /carré/.test(o) ? compte(a, 2, () => true) : compte(a, 3, () => true)) === c; }); },
  'Un carré en partie caché': (q) => { const [l, c] = nombres(label(q)); return compte(l, 2, () => true) * (l === c ? 1 : NaN); },
  'Des trous dans un papier plié': (q) => { const t = texte(q), [h] = nombres(t); let e = 1; for (const m of t.match(/en (deux|trois)/g)) e = m === 'en deux' ? e + e : e + e + e; let s = 0; for (let i = 0; i < e; i++) s += h; return s; },
  'Des paquets dans des paquets': (q) => { const t = texte(q), [a, b, c] = [...t.matchAll(/\$(\d+)\$ (\S+?)\./g)].map((m) => ({ n: +m[1], x: m[2] })), but = t.match(/\*\*(\S+)\*\* en tout/)[1]; let s = 0; for (let i = 0; i < a.n; i++) for (let j = 0; j < b.n; j++) s += but === b.x ? 1 : but === c.x ? c.n : NaN; return s; },
  'Une figure faite de deux carrés': (q) => { const [a, b] = nombres(texte(q)), dedans = /contient/.test(q.statement); let s = 0; for (let i = 0; i < a; i++) for (let j = 0; j < a; j++) if (!(dedans && i < b && j < b)) s++; if (!dedans) s += compte(b, 2, () => true); return s; },
  'Quelle expression pour cette situation ?': (q) => {
    const t = texte(q), N = nombres(t); let v;
    if (/plateaux/.test(t)) { v = 0; for (let i = 0; i < N[0]; i++) v += compte(N[1], 2, () => true); } else if (/boîtes cubiques/.test(t)) { v = 0; for (let i = 0; i < N[0]; i++) v += compte(N[1], 3, () => true); }
    else if (/allonge/.test(t)) v = compte(N[0] + N[1], 2, () => true); else if (/chaises/.test(t)) v = compte(N[0], 2, () => true) + N[2]; else v = compte(N[0], 2, () => true) + compte(N[2], 2, () => true);
    return q.options.map((o) => val(o) === v);
  },
  'Agrandir un carré de carreaux': (q) => { const [n, m] = nombres(texte(q)); return compte(m, 2, ([i, j]) => i >= n || j >= n); },
  'Ranger en carré': (q) => { const t = texte(q), [X] = nombres(t); let k = 0, impair = 1; while (k + impair <= X) { k += impair; impair += 2; } return /ajouter/.test(t) ? k + impair - X : X - k; },
  'Remonter un programme avec un carré ou un cube': (q) => {
    const E = texte(q).match(/^- .*$/gm).slice(1), R = +texte(q).match(/On obtient \$(\d+)\$/)[1], ok = [];
    for (let x = 0; x <= 60; x++) { let v = x; for (const e of E) { const [k] = nombres(e); v = /cube/.test(e) ? v * v * v : /carré/.test(e) ? v * v : /jouter/.test(e) ? v + k : v * k; } if (v === R) ok.push(x); }
    return ok.length === 1 ? ok[0] : NaN;
  },
  'Le nombre mystère': (q) => {
    const t = texte(q), [, A, B] = t.match(/entre \$(\d+)\$ et \$(\d+)\$/).map(Number), ok = [];
    for (let i = 1; i < 40; i++) {
      const c = i * i, S = String(c), m = t.match(/multiple de \$(\d)\$/), s = t.match(/somme de mes chiffres est \$(\d+)\$/), u = t.match(/unités est \$(\d)\$/);
      if (c <= A || c >= B || (/suis impair/.test(t) && c % 2 === 0) || (/suis pair/.test(t) && c % 2) || (m && (c % m[1] === 0) !== !/ne suis pas/.test(t)) || (s && nombres(S.split('').join(' ')).reduce((a, b) => a + b, 0) !== +s[1]) || (u && S.slice(-1) !== u[1])) continue;
      ok.push(c);
    }
    return ok.length === 1 ? ok[0] : NaN;
  },
  'Le grand cube peint': (q) => { const t = texte(q), [n] = nombres(t), f = (p) => p.reduce((s, x) => s + (x === 0) + (x === n - 1), 0); return compte(n, 3, (p) => (/aucune/.test(t) ? f(p) === 0 : /au moins/.test(t) ? f(p) > 0 : f(p) === 1)); },
  'La surface qui double': (q) => { const t = texte(q), [D] = nombres(t), but = /moitié/.test(t) ? 1 / 2 : /quart/.test(t) ? 1 / 4 : 1 / 8; let x = 1 / 2 ** D, j = 0; while (x < but) { x += x; j++; } return j; }
};
