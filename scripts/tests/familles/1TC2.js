'use strict';
/** 1TC2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const nu = (t) => { const m = String(t).replace(/\\,\\%/g, '').replace(/[$*\s]|\\,/g, '').replace(/\{,\}/g, '.').replace(',', '.').replace('−', '-'); return m !== '' && !Number.isNaN(Number(m)) ? Number(m) : null; };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
/** Lignes d'un tableau Markdown, sans la ligne de tirets */
const table = (s) => s.split('\n').filter((l) => /^\s*\|/.test(l) && !/^[\s|:-]+$/.test(l)).map((l) => l.trim().slice(1, -1).split('|').map((c) => c.trim()));
/** Équations « y = ax + b » de l'énoncé, comme fonctions de x */
const droites = (s) => [...s.replace(/\{,\}/g, '.').matchAll(/y = (-?[\d.]*)x(?: ([+-]) ([\d.]+))?/g)].map((m) => { const a = m[1] === '' ? 1 : m[1] === '-' ? -1 : Number(m[1]), b = m[3] ? Number(m[2] + m[3]) : 0; return (x) => a * x + b; });
const ans = (s) => Number(s.match(/L'année (\d{4}) a le rang/)[1]);
const pres = (x, y, e = 1e-6) => Math.abs(x - y) < e;
const mots = { 'spectateurs abonnés': 'Abonnés', 'spectateurs non abonnés': 'Non abonnés', 'spectateurs de concert': 'Concert', 'spectateurs de théâtre': 'Théâtre', 'voitures électriques': 'Électriques', 'voitures thermiques': 'Thermiques', 'voitures récentes': 'Récentes', 'voitures anciennes': 'Anciennes', 'trajets de moins de 5 km': 'Moins de 5 km', 'trajets de 5 km ou plus': '5 km ou plus', 'trajets à vélo': 'Vélo', 'trajets en voiture': 'Voiture', 'séjours en famille': 'Famille', 'séjours en couple': 'Couple', 'séjours en tente': 'Tente', 'séjours en mobil-home': 'Mobil-home', 'pommes du verger nord': 'Verger nord', 'pommes du verger sud': 'Verger sud', 'pommes pour le jus': 'Jus', 'pommes pour la vente': 'Vente' };
const correl = (P) => { const n = P.length, S = (f) => P.reduce((s, p) => s + f(p), 0), c = n * S((p) => p[0] * p[1]) - S((p) => p[0]) * S((p) => p[1]); return c / Math.sqrt((n * S((p) => p[0] ** 2) - S((p) => p[0]) ** 2) * (n * S((p) => p[1] ** 2) - S((p) => p[1]) ** 2)); };
/** Causes communes : un mot du choix juste par constat */
const CAUSES = [[/grands pieds/, /âge/], [/lunettes de soleil/, /ensoleillement/], [/médecins/, /habitants/], [/parapluies/, /pluie$/], [/pâtes/, /personnes à nourrir/], [/cheveux gris/, /âge/], [/soupe/, /froid/], [/chocolats chauds/, /skieurs/], [/maillots/, /vacanciers/], [/livres les plus lourds/, /pages/], [/ventilateurs/, /température/], [/sandwichs/, /spectateurs/], [/prises électriques/, /surface/],
  [/piqûres de guêpes/, /chaleur/], [/parking de plage/, /baigneurs/], [/cigognes/, /superficie/], [/pompiers/, /ampleur/], [/journaux/, /voyageurs/], [/feux tricolores/, /population/], [/nids ont aussi/, /ancienneté/], [/grands-parents/, /âge/], [/courrier/, /occupants/], [/cartes postales, l'attente/, /visiteurs/], [/grillons/, /température/], [/gants/, /froid/], [/ses lampes/, /saison/], [/dents de lait/, /âge/], [/Nobel/, /richesse/],
  [/charbon de bois/, /beau temps/], [/tondeuses/, /maisons avec jardin/], [/assiettes/, /clients/], [/lu de pages/, /trajet/], [/vendanges/, /chaleur/], [/randonneurs/, /distance/], [/vols de vélos/, /passants/], [/dépannage/, /véhicules/]];
/** Liens directs : un mot par constat */
const DIRECTS = /freinage|gymnase|camion|téléphones|casserole|sucre|enseigne|ressort|enceinte|cycliste pédale/;

module.exports = {
  // la case et le total sont relus dans le tableau d'après les mots de la question
  'Choisir le bon quotient': (q) => {
    const [h, ...L] = table(q.statement), [, u, , v] = q.statement.match(/donne \*\*la part des (.*?) (parmi les|dans l'ensemble des) (.*?)\*\*/), T = {};
    L.forEach((l) => l.slice(1).forEach((c, i) => { T[`${l[0]}|${h[i + 1]}`] = nu(c); T[`${h[i + 1]}|${l[0]}`] = nu(c); }));
    const A = mots[u], B = mots[v] || 'Total', n = T[`${A}|${B}`], d = T[`${B}|Total`];
    return q.options.map((o) => { const m = o.match(/\{(\d+)\}\{(\d+)\}/); return +m[1] === n && +m[2] === d; });
  },
  // on essaie tous les entiers jusqu'à ce que le tableau puisse se compléter
  "Compléter une case d'un tableau croisé": (q) => {
    const M = table(q.statement).slice(1).map((l) => l.slice(1).map((c) => (/x/.test(c) ? '?' : nu(c)))), S = new Set();
    for (let a = 0; a < 200; a++) for (let b = 0; b < 200; b++) {
      const N = M.map((l) => l.map((c) => (c === '?' ? a : c === null ? b : c)));
      if (N.every((l) => l[0] + l[1] === l[2]) && [0, 1, 2].every((j) => N[0][j] + N[1][j] === N[2][j])) S.add(a);
    }
    if (S.size !== 1) throw new Error(`${S.size} valeurs possibles`);
    return [...S][0];
  },
  'Décrire un nuage de points': (q) => {
    const P = [...label(q).split('Points : ')[1].matchAll(/\(([^;]+) ; ([^)]+)\)/g)].map((m) => [nu(m[1]), nu(m[2])]), r = correl(P), m = (P[0][0] + P[P.length - 1][0]) / 2, c = correl(P.map((p) => [(p[0] - m) ** 2, p[1]]));
    const k = r > 0.9 ? /qui monte/ : r < -0.9 ? /qui descend/ : Math.abs(c) > 0.85 ? /courbe : une droite/ : /dispersés/;
    if (Math.abs(r) < 0.9 && Math.abs(r) > 0.4) throw new Error('nuage ambigu');
    return q.options.map((o) => k.test(o));
  },
  "D'une liste à un tableau croisé": (q) => {
    const L = table(q.statement).slice(1), [, ref, verbe] = q.statement.match(/Parmi \*\*(.*?)\*\*.*?qui \*\*(.*?)\*\*/), dit = ['bus', 'vélo', 'noir', 'roux', 'satisfait', 'déçu'].find((c) => verbe.includes(c)), cle = ['demi-pensionnaire', 'externe', 'petit', 'grand', 'courte', 'longue'].find((c) => ref.includes(c));
    const G = L.filter((l) => l[1] === cle); return 100 * G.filter((l) => l[2] === dit).length / G.length;
  },
  // chaque ligne est classée selon les deux conditions relues dans l'énoncé
  'Filtrer un fichier avec ET, OU, NON': (q) => {
    const L = table(q.statement).slice(1), [, signe, s, op, v] = q.statement.match(/\*\*\S+ \$(\\geq|<) (\d+)\$ (ET NON|ET|OU) \(?\S+ = ([^\s)*]+)\)?\*\*/);
    return L.reduce((n, l) => { const a = signe === '<' ? nu(l[1]) < +s : !(nu(l[1]) < +s), b = l[2] === v; return n + ({ ET: a && b, OU: a || b, 'ET NON': a && !b }[op] ? 1 : 0); }, 0);
  },
  'Comparer deux groupes de tailles différentes': (q) => { const [a, b] = table(q.statement).slice(1).map((l) => nu(l[1]) / nu(l[2])); return Math.round(1e6 * Math.abs(a - b)) / 1e4; },
  'Corrélation : chercher la cause cachée': (q) => {
    if (/Dans quel constat|Quel constat/.test(q.statement)) return q.options.map((o) => { const d = DIRECTS.test(o), c = CAUSES.filter((k) => k[0].test(o)).length; if (c !== (d ? 0 : 1)) throw new Error(`constat mal classé : ${o}`); return d === /Dans quel constat/.test(q.statement); });
    const K = CAUSES.filter((c) => c[0].test(q.statement)); if (K.length !== 1) throw new Error(`${K.length} causes pour ce constat`); return q.options.map((o) => K[0][1].test(o));
  },
  "Faire parler une droite d'ajustement": (q, o) => {
    const [f] = droites(q.statement), [, x0, x1] = q.statement.match(/vont de \$x = (\d+)\$ à \$x = (\d+)\$/).map(Number);
    return o.multi(q, (t) => {
      let m;
      if ((m = t.match(/augmente de \$(\d+)\$ .*? (augmente|diminue) d'environ \$([^$]+)\$/))) return !/%/.test(m[3]) && pres(f(+m[1]) - f(0), (m[2] === 'augmente' ? 1 : -1) * nu(m[3]));
      if ((m = t.match(/Pour \$x = (\d+)\$, le modèle donne \$y = ([^$]+)\$/))) return pres(f(+m[1]), nu(m[2]));
      if ((m = t.match(/pour \$x = (\d+)\$, c'est (inter|extra)poler/))) return (+m[1] >= x0 && +m[1] <= x1) === (m[2] === 'inter');
      if ((m = t.match(/prévoit que .*? (augmente|diminue)\./))) return (f(1) > f(0)) === (m[1] === 'augmente');
      return /peut se trouver au-dessous/.test(t);
    });
  },
  'Départager deux droites': (q) => { const T = table(q.statement).map((l) => l.slice(1).map(nu)), S = droites(q.statement).map((f) => T[0].reduce((s, x, i) => s + Math.abs(T[1][i] - f(x)), 0)); return Math.round(1e6 * Math.min(...S)) / 1e6; },
  // année après année
  "Jusqu'où le modèle a-t-il un sens ?": (q) => { const [f] = droites(q.statement), part = /la part, en %/.test(q.statement), Y = ans(q.statement); let x = 0; while (f(x) >= -1e-9 && (!part || f(x) <= 100 + 1e-9)) x++; return Y + x; },
  "Un classement qui s'inverse": (q, o) => {
    const [h, ...L] = table(q.statement), V = L.map((l) => l.slice(1).map((c) => c.match(/\$([^$]+)\$ sur \$([^$]+)\$/).slice(1).map(nu))), t = (c, i) => (c < 2 ? V[c][i][0] / V[c][i][1] : (V[0][i][0] + V[1][i][0]) / (V[0][i][1] + V[1][i][1]));
    const qui = (s) => h.slice(1).findIndex((n) => s.toLowerCase().includes(n.toLowerCase()));
    return o.multi(q, (s) => { const i = qui(s), m = s.match(/Au total, \$([^$]+)\$/); if (m) return pres(100 * t(2, i), nu(m[1]), 1e-3); const c = /au total/i.test(s) ? 2 : /courts|simples|première tentative/.test(s) ? 0 : 1; return t(c, i) > t(c, 1 - i); });
  },
  'Deux tendances qui se croisent': (q) => { const [f, g] = droites(q.statement); let x = 0; while (g(x) <= f(x)) x++; return ans(q.statement) + x; },
  // la suppression est vérifiée dans l'autre sens : on remet la mesure et on doit retrouver G
  'Écarter une mesure fausse': (q) => {
    const s = q.statement, n = +s.match(/Après \$(\d+)\$/)[1], [, a, b] = s.match(/G\((\d+) ; (\d+)\)/).map(Number), [, u, v] = s.match(/la mesure \$\((\d+) ; (\d+)\)\$/).map(Number);
    const c = (g, p) => { for (let t = 0; t < 400; t += 0.5) if (pres(((n - 1) * t + p) / n, g)) return t; throw new Error('introuvable'); };
    return `(${c(a, u)};${c(b, v)})`;
  },
  // population de 1 000 000, comptée en effectifs
  'Que vaut une alerte ?': (q) => { const [p, d, f] = [...q.statement.matchAll(/\$(\d+)\\,\\%\$/g)].map((m) => +m[1]), M = 1e6, vrais = M / 100 * p / 100 * d, faux = (M - M / 100 * p) / 100 * f; return Math.round(100 / (1 + faux / vrais)); }
};
