'use strict';
/** 6N3 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const num = (s) => Math.round(Number(String(s).replace(/\\,|\s|[$\u202f\u00a0]/g, '').replace('{,}', '.').replace(',', '.')) * 100);
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const sansFigure = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const nombres = (s) => (s.match(/\d+(?:(?:\{,\}|,)\d+)?/g) || []).map(num);
const RANGS = ['dizaines', 'unités', 'dixièmes', 'centièmes'];
/** Opération posée, relue dans la description : signe et trois lignes de quatre cases */
const posee = (q) => { const m = label(q).match(/^(\S+) posée.*Première ligne : (.*?) ; deuxième ligne : (.*?) ; résultat : (.*?)\.$/); return { s: m[1] === 'Addition' ? 1 : -1, l: m.slice(2, 5).map((t) => t.split(' ').map((c) => (c === 'vide' ? '0' : c))) }; };
const entier = (l) => Number(l.join(''));
const permutations = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => permutations([...l.slice(0, i), ...l.slice(i + 1)]).map((r) => [x, ...r])));

module.exports = {
  // on ajoute centième par centième jusqu'à retrouver le tout
  'Lire une bande : le tout ou une partie': (q) => {
    const m = label(q).match(/longueur totale (.*?) : (.*?), (\S+(?: \S+)?)\.$/), v = (t) => (t.trim() === '?' ? null : num(t.replace(/[^\d,]/g, ''))), [t, a, b] = [v(m[1]), v(m[2]), v(m[3])];
    let x = 0; while (t === null ? x - a - b !== 0 : a + x !== t) x++; return x / 100;
  },
  'Un saut sur une droite graduée': (q, o) => {
    const m = label(q).match(/A : (\d+) petites? graduations? après (\d+)/), k = Number(o.grab(q.statement, /saute de \$0\{,\}(\d)\$/)[1]);
    let x = Number(m[2]) * 10 + Number(m[1]); for (let i = 0; i < k; i++) x += /vers la \*\*droite/.test(q.statement) ? 1 : -1; return x / 10;
  },
  'Dans quelle colonne ?': (q, o) => {
    const b = num(o.grab(q.statement, /l'addition \$.*? \+ (.*?)\$/)[1]), k = Number(o.grab(q.statement, /le chiffre \*\*(\d)\*\*/)[1]);
    const i = [1000, 100, 10, 1].findIndex((p) => Math.floor(b / p) % 10 === k); return q.options.map((t) => t.includes(RANGS[i]));
  },
  // toutes les places de la virgule, on garde la plus proche du calcul arrondi à l'unité
  'La virgule oubliée': (q, o) => {
    const [, a, s, b] = o.grab(q.statement, /calculé \$(\S+) ([+-]) (\S+)\$/), ch = o.grab(q.statement, /\n\*\*(\d+)\*\*/)[1], vise = Math.round(num(a) / 100) + (s === '+' ? 1 : -1) * Math.round(num(b) / 100);
    return [1, 10, 100, 1000, 10000].map((p) => Number(ch) / p).sort((x, y) => Math.abs(x - vise) - Math.abs(y - vise))[0];
  },
  // on remet chaque choix dans l'histoire et on regarde si elle est vraie
  'Choisir le calcul qui convient': (q) => {
    const s = q.statement, n = nombres(s.split('**Quel calcul')[0].replace('100 m', '')), g = Math.max(...n), p = Math.min(...n);
    const vrai = /de plus\*\* qu/.test(s) ? (x) => x + p === g : /de moins\*\*/.test(s) ? (x) => g + p === x : /ajoute|augmenté|grandi/.test(s) ? (x) => x + p === g : /retire/.test(s) ? (x) => x - p === g : /reste-t-il/.test(s) ? (x) => p + x === g : (x) => x - p === g;
    return q.options.map((t) => { const m = t.match(/^\$(\S+) (\S+) (\S+)\$$/), a = num(m[1]), b = num(m[3]); return vrai(m[2] === '+' ? a + b : m[2] === '-' ? a - b : a * b / 100); });
  },
  'Deux étiquettes pour un compte rond': (q, o) => {
    const t = num(o.grab(q.statement, /pour somme \$(\d+)\$/)[1]), l = nombres(label(q).split(' : ')[1]), r = [];
    l.forEach((x, i) => l.forEach((y, j) => { if (i < j && x + y === t) r.push(Math.min(x, y)); })); return r.length === 1 ? r[0] / 100 : NaN;
  },
  'Le détour': (q) => { const v = (k) => num(label(q).match(new RegExp(`${k} : ([\\d,]+) km`))[1]); if (v('AC') + v('BC') <= v('AB')) return NaN; let x = 0; while (v('AB') + x < v('AC') + v('BC')) x++; return x / 100; },
  'La première colonne fausse': (q) => { const { s, l } = posee(q), juste = String(entier(l[0]) + s * entier(l[1])).padStart(4, '0'); let i = 3; while (juste[i] === l[2][i]) i--; return q.options.map((t) => t.includes(RANGS[i])); },
  // les dix chiffres sont essayés
  'Un chiffre sous la tache': (q) => { const { s, l } = posee(q), r = []; for (let c = 0; c < 10; c++) { const [a, b, t] = l.map((x) => entier(x.map((y) => (y === '?' ? c : y)))); if (a + s * b === t) r.push(c); } return r.length === 1 ? r[0] : NaN; },
  // on essaie toutes les valeurs de départ
  'Défi : remonter au départ': (q) => { const [x, y, z, h] = nombres(q.statement); let d = 0; while (d + x - y + z !== h) d++; return d / 100; },
  'Défi : six cartes, deux nombres': (q) => {
    const n = label(q).match(/chiffres ([\d, ]+)\./)[1].split(', ').map(Number), moins = /\*\*différence\*\*/.test(q.statement) ? -1 : 1;
    const r = permutations(n).map((c) => c[0] * 1000 + c[1] * 100 + c[2] * 10 + moins * (c[3] * 100 + c[4] * 10 + c[5])); return (/\*\*grande\*\*/.test(q.statement) ? Math.max(...r) : Math.min(...r)) / 100;
  },
  'Défi : un total et un écart': (q) => {
    const [t, e] = nombres(sansFigure(q)), grand = /carnet, en|plus long, en|pastèque, en|deuxième jour, en/.test(q.statement); let p = 0; while (p + p + e < t) p++;
    return p + p + e === t ? (grand ? p + e : p) / 100 : NaN;
  }
};
