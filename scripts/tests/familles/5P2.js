'use strict';
/** 5P2 : chaque réponse est retrouvée d'après le seul énoncé affiché (et la description des figures), par une autre voie que le générateur. */
const num = (s) => Number(String(s).replace('{,}', '.').replace(',', '.'));
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const sommets = (q) => [...label(q).matchAll(/\((\d+) ; (\d+)\)/g)].map((m) => [+m[1], +m[2]]);
/** Ordonnée de la ligne brisée à l'abscisse x */
const hauteur = (P, x) => { const i = P.findIndex((p, j) => j && p[0] >= x), [a, b] = [P[i - 1], P[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };

module.exports = {
  // la grandeur connue d'abord est nommée dans la situation : heure, instant, âge, masse ou date
  "Quelle grandeur dépend de l'autre ?": (q) => q.options.map((o) => /est donnée? en fonction (de l'heure|du temps|de l'âge|de la masse|de la date)\.$/.test(o)),
  "Un arrêt sur le graphique d'un trajet": (q) => {
    const P = sommets(q), fixes = []; for (let m = 0; m < P[P.length - 1][0]; m++) if (hauteur(P, m) === hauteur(P, m + 1)) fixes.push(m);
    return /dure-t-il/.test(q.statement) ? fixes.length : /kilomètres de la maison/.test(q.statement) ? hauteur(P, fixes[0]) : fixes[fixes.length - 1] + 1;
  },
  // unités : on simule le trajet heure par heure, puis on compare chaque calcul au résultat
  'Quel calcul pour ce trajet ?': (q, o) => {
    const s = texte(q), v = /à \$(\d+)\$ km\/h/.exec(s), t = /pendant \$(\d+)\$ h/.exec(s), D = /parcourt \$(\d+)\$ km/.exec(s); let r = 0;
    if (!D) for (let i = 0; i < +t[1]; i++) r += +v[1]; else if (!t) for (let x = 0; x < +D[1]; x += +v[1]) r++; else while (r * t[1] < +D[1]) r++;
    return q.options.map((c) => { const [, x, op, y] = /(\d+) (\S+) (\d+)/.exec(c); return Math.abs({ '\\times': x * y, '\\div': x / y, '+': +x + +y, '-': x - y }[op] - r) < 1e-9; });
  },
  // minutes comptées une par une, à raison de 1/60 d'heure
  'Convertir une durée avant de calculer': (q) => {
    const s = texte(q), a = /\$(\d+)\$ h \$(\d+)\$ min/.exec(s);
    if (a) { for (let k = 0; k < 6000; k++) if (Math.abs(k / 1000 * 60 - (a[1] * 60 + +a[2])) < 1e-9) return k / 1000; return NaN; }
    const h = num(/donne \$([\d{},]+)\$ h/.exec(s)[1]), e = +/fait \$(\d+)\$ h/.exec(s)[1];
    return [...Array(60).keys()].find((m) => Math.abs((e * 60 + m) / 60 - h) < 1e-9);
  },
  // sens de chaque morceau (s'éloigne, immobile, revient) et allure, lus sur les sommets
  'Raconter une sortie à vélo': (q) => {
    const P = sommets(q), pente = P.slice(1).map((p, i) => (p[1] - P[i][1]) / (p[0] - P[i][0])), suite = pente.map((x) => (x > 0 ? '+' : x < 0 ? '-' : '0')).join('');
    return q.options.map((o) => {
      if (/côte/.test(o)) return false;
      if (/s'arrête, puis s'éloigne encore/.test(o)) return suite === '+0+';
      if (/s'arrête, puis rentre/.test(o)) return suite === '+0-' && P[3][1] === 0;
      if (/rentre à la maison sans s'arrêter/.test(o)) return suite === '+-' && P[2][1] === 0;
      if (/vite, puis plus lentement/.test(o)) return suite === '++' && pente[0] > pente[1];
      if (/lentement, puis plus vite/.test(o)) return suite === '++' && pente[0] < pente[1];
      if (/part d'un autre lieu/.test(o)) return suite === '-0-' && P[3][1] === 0;
      return null;
    });
  },
  // on parcourt le graphique à petits pas et on mesure le temps passé au-dessus de la valeur
  "Combien de temps au-dessus d'une valeur ?": (q) => {
    const S = +/au moins \$(\d+)\$/.exec(texte(q))[1], P = sommets(q); let n = 0;
    for (let x = 0.005; x < P[P.length - 1][0]; x += 0.01) if (hauteur(P, x) >= S) n++;
    return Math.round(n / 10) / 10;
  },
  // on compte les pièces de la figure pour n = 3, puis pour une figure plus longue construite de la même façon
  "Écrire la formule d'un assemblage": (q) => {
    const s = label(q), t = s.match(/a (\d+) chaises? en haut et (\d+) en bas.*il y a (\d+) chaise/), k = s.match(/il y a (\d+) planches/), c0 = s.match(/a (\d+) côtés et partage un côté/);
    const compte = (n) => { if (c0) { let c = 0; for (let i = 0; i < n; i++) c += +c0[1] - (i ? 1 : 0); return c; } let c = t ? 2 * t[3] : 1; for (let i = 0; i < n; i++) c += t ? +t[1] + +t[2] : +k[1] + 1; return c; };
    const a = compte(4) - compte(3); return `${a}n+${compte(3) - 3 * a}`;
  },
  // distance gagnée minute par minute sur la partie demandée, prolongée jusqu'à 60 minutes
  'Vitesse sur une partie du trajet': (q) => {
    const P = sommets(q), i = /après/.test(q.statement.match(/\*\*(avant|après)\*\*/)[1]) ? 2 : 0, x = (P[i][0] + P[i + 1][0]) / 2;
    return Math.round((hauteur(P, x + 1) - hauteur(P, x - 1)) / 2 * 60 * 1e6) / 1e6;
  },
  'Reconnaître un récipient à son graphique': (q) => {
    const m = label(q).match(/dans l'ordre : ([^.]*)\./), f = m ? m[1].split(', ').map((z) => (z === 'raide' ? 'é' : 'l')).join('') : '=';
    const F = { él: /étroit en bas, large en haut/, lé: /large en bas, étroit en haut/, '=': /même largeur/, lél: /étroit au milieu/, élé: /large au milieu/ };
    return q.options.map((o) => F[f].test(o));
  },
  // simulation à petits pas : on avance jusqu'à ce que les distances soient égales
  "Rattraper quelqu'un parti plus tôt": (q) => {
    const s = texte(q), [v, w] = [...s.matchAll(/à \$(\d+)\$ km\/h/g)].map((m) => +m[1]), z = +/\$(\d+)\$ minutes plus tard/.exec(s)[1]; let t = 0;
    while (w * t < v * (t + z)) t++;
    return t;
  },
  'Vitesse moyenne sur un aller-retour': (q) => {
    const s = texte(q), [v, w] = [...s.matchAll(/à \$(\d+)\$ km\/h/g)].map((m) => +m[1]), D = +/à \$(\d+)\$ km\./.exec(s)[1];
    // vitesse constante r qui mettrait la même durée que l'aller-retour
    let lo = 0, hi = 200; for (let i = 0; i < 80; i++) { const r = (lo + hi) / 2; if (2 * D / r > D / v + D / w) lo = r; else hi = r; }
    return Math.round(lo * 1e6) / 1e6;
  },
  "Prévoir la fin d'une baisse régulière": (q) => {
    const [x1, y1, x2, y2] = [...texte(q).matchAll(/\$(\d+)\$/g)].map((m) => +m[1]); let x = x2, y = y2;
    while (y > 1e-9) { x++; y -= (y1 - y2) / (x2 - x1); }
    return x;
  }
};
