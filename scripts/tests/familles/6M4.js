'use strict';
/** 6M4 : chaque réponse est retrouvée d'après le seul énoncé affiché, en avançant minute par minute ou en énumérant. */
const net = (s) => String(s).replace(/[\u00a0\u202f]/g, ' ').replace(/\$/g, '').replace(/\{,\}/g, '.');
const label = (s) => net(String(s).match(/aria-label="([^"]*)"/)[1]);
const sans = (q) => net(q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' '));
/** Horaires « 7 h 05 » et « 14 h » (pas les durées en min), en minutes */
const horaires = (s) => [...s.matchAll(/(\d+) h(?: (\d\d)(?! min))?(?! \d+ min)/g)].map((m) => 60 * m[1] + Number(m[2] || 0));
const duree = (s) => { const m = s.match(/(?:([\d.]+) h)? ?(?:(\d+) min)? ?(?:(\d+) s)?/); return Math.round(3600 * (m[1] || 0) + 60 * (m[2] || 0) + Number(m[3] || 0)); }; // en secondes
const durees = (s) => [...s.matchAll(/(?:\d+ h )?\d+ min|\d+ h(?! \d\d)/g)].map((m) => duree(m[0]) / 60);
/** Combien de minutes pour aller d'un horaire à l'autre, une par une */
const marche = (a, b) => { let n = 0; while ((a + n) % 1440 !== b % 1440) n++; return n; };
const avance = (a, n) => { for (; n > 0; n--) a = (a + 1) % 1440; for (; n < 0; n++) a = (a + 1439) % 1440; return a; };
/** Cadran décrit : l'heure (de 1 à 12) et les minutes montrées */
const montre = (t) => { const p = t.match(/petite aiguille est (?:entre|sur) (\d+)/)[1] % 12, g = t.match(/grande aiguille est sur le (\d+)/)[1] % 12; return 60 * p + 5 * g; };
const MOTS = { un: 1, une: 1, deux: 2, trois: 3 };
const enMots = (t) => { let v = 0; const m = t.match(/(une|deux) heures?/); if (m) v += 60 * MOTS[m[1]]; if (/trois quarts/.test(t)) v += 45; else if (/quart/.test(t)) v += 15; else if (/demi/.test(t)) v += 30; return v; };

module.exports = {
  'Lire l\'heure sur un cadran': (q) => { const v = montre(label(q.statement)) + (/après-midi|c'est le soir/i.test(sans(q)) ? 720 : 0); return q.options.map((o) => horaires(net(o))[0] === v); },
  'Choisir le bon cadran': (q) => { const [v] = horaires(sans(q)); return q.options.map((o) => montre(label(o)) === v % 720); },
  'Une partie d\'heure en minutes': (q) => enMots(sans(q).match(/\*\*(.*?)\*\*/)[1]),
  'Un horaire ou une durée': (q, o) => o.multi(q, (t) => !/ouvre à|gare à|couche à|commence à|lève à|passe à/.test(net(t))),
  'Les sauts sur la ligne du temps': (q) => { const [a, b] = horaires(sans(q)); return marche(a, b); },
  'Le temps qui reste avant l\'horaire': (q) => { const s = sans(q), a = montre(label(q.statement)) + (/après-midi|c'est le soir/i.test(s) ? 720 : 0); return marche(a, horaires(s)[0]); },
  'Choisir le bon calcul d\'horaire': (q) => {
    const s = sans(q), [x] = horaires(s), l = durees(s.replace(/à \d+ h(?: \d\d)?/, '')), [a, b] = [Math.max(...l), Math.min(...l)];
    const v = /publicité/.test(s) ? avance(avance(x, b), a) : /avant la fin/.test(s) ? avance(avance(x, a), -b) : /servi/.test(s) ? avance(avance(x, -b), -a) : avance(avance(x, -a), b);
    return q.options.map((o) => { const t = net(o), h = t.match(/^\d+ h(?: \d\d)?/)[0]; let y = horaires(h)[0]; for (const m of t.slice(h.length).matchAll(/([+−]) ([^+−]+)/g)) y = avance(y, (m[1] === '+' ? 1 : -1) * duree(m[2]) / 60); return y === v; });
  },
  'Comparer des durées écrites autrement': (q) => {
    const s = sans(q), T = Object.fromEntries([...s.matchAll(/^- (\S+) : (.*)$/gm)].map((m) => [m[1], /heure/.test(m[2]) ? enMots(m[2]) : duree(m[2]) / 60])), v = q.options.map((o) => T[o]), c = (/\*\*plus\*\*/.test(s) ? Math.max : Math.min)(...v);
    return v.map((x) => x === c);
  },
  'Attendre le prochain passage': (q) => { const s = sans(q), p = Number(s.match(/toutes les (\d+) min/)[1]), [a, b] = horaires(s); let t = a, n = 0; while (t < b) t += p; while (b + n < t) n++; return n; },
  'En cuisine, à quelle heure commencer': (q) => { const s = sans(q), F = horaires(s.match(/servir à \*\*(.*?)\*\*/)[1])[0], t = durees(s.split('On veut')[0]).reduce((x, y) => x + y, 0); return q.options.map((o) => avance(horaires(net(o))[0], t) === F); },
  'La ligne fausse d\'un calcul de durée': (q) => {
    const L = [...sans(q).matchAll(/\*\*Ligne (\d)\*\* : (.*)/g)].map((m) => m[2]), v = [];
    const ok = L.map((t, i) => { if (i < 3) { const [a, b] = horaires(t.split(', il')[0]); v.push(durees(t.split('écoule')[1])[0]); return marche(a, b) === v[i]; } return durees(t.split('trouve')[1])[0] === v[0] + v[1] + v[2]; });
    if (ok.filter((x) => !x).length !== 1) throw new Error('une seule ligne fausse attendue');
    return ok.indexOf(false) + 1;
  },
  'Trouver le jour de la semaine': (q) => {
    const J = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'], M = { mars: 31, avril: 30, mai: 31, juin: 30, septembre: 30, octobre: 31, novembre: 30 }, K = Object.keys(M);
    const [[, a, m, j], [, b, w]] = [sans(q).match(/Le (\d+) (\S+) est un \*\*(\w+)\*\*/), sans(q).match(/est le \*\*(\d+) (\S+)\*\*/)];
    let d = Number(a), mo = m, i = J.indexOf(j); while (d !== Number(b) || mo !== w) { i = (i + 1) % 7; if (++d > M[mo]) { d = 1; mo = K[K.indexOf(mo) + 1]; } }
    return q.options.map((o) => net(o) === J[i]);
  },
  'Des égalités de durées à juger': (q, o) => o.multi(q, (t) => { const [a, b] = net(t).split(' = '); return duree(a) === duree(b); }),
  'Atterrir dans une autre ville': (q) => { const s = sans(q), [p, v] = horaires(s.split('.')[0]), [, a, d] = s.match(/Paris à \*\*(.*?)\*\*.*?dure \*\*(.*?)\*\*/); const w = avance(avance(horaires(a)[0], duree(d) / 60), v - p); return q.options.map((o) => horaires(net(o))[0] === w); },
  'Payer le parking': (q) => { const s = sans(q), c = Math.round(100 * s.match(/coûte ([\d.]+) €/)[1]), p = /par demi/.test(s) ? 30 : /par quart/.test(s) ? 15 : 60, [a, b] = horaires(s); let t = a, n = 0; while (t < b) { t += p; n += c; } return n / 100; },
  'Repartir en même temps': (q) => { const [a, b] = [...sans(q).matchAll(/toutes les (\d+) min/g)].map((m) => Number(m[1])); let t = 1; while (t % a || t % b) t++; return t; }
};
