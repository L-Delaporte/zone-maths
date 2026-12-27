'use strict';
/** 5G1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/&#39;/g, "'");
const num = (s) => Number(String(s).replace(/[{}\s]|\\,/g, '').replace('−', '-').replace(',', '.'));
const sansFigure = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const couples = (s) => [...s.matchAll(/\(\s*(-?[\d{},\\]+)\s*;\s*(-?[\d{},\\]+)\s*\)/g)].map((m) => [num(m[1]), num(m[2])]);
const dec = (x) => String(Math.round(x * 1000) / 1000).replace('.', ',');
const cpl = (p) => `(${dec(p[0])};${dec(p[1])})`;
/** « 3 vers la gauche et 2 vers le haut » donne [-3, 2] */
const chemin = (t) => { const n = (mot) => { const m = t.match(new RegExp(`(\\d+)(?: carreaux?| unités?)? vers ${mot}`)); return m ? Number(m[1]) : 0; }; return [n('la droite') - n('la gauche'), n('le haut') - n('le bas')]; };
const memes = (a, b) => a[0] === b[0] && a[1] === b[1];

module.exports = {
  // on compte de pas en pas : le bon pas mène d'un nombre écrit au suivant
  "Trouver la valeur d'une graduation": (q) => {
    const [, liste, k] = label(q).match(/écrits sont (.*?)\. Entre .*? (\d+) intervalles/), [a, b] = liste.split(' ; ').map(num);
    for (let c = 1; c <= 20000; c++) if (Math.abs(a + Number(k) * c / 100 - b) < 1e-9) return c / 100;
    return NaN;
  },
  // on descend le thermomètre depuis le nombre écrit du dessus
  'Lire un thermomètre': (q) => { const [, e, n, j, base] = label(q).match(/tous les (\d+) degrés.*?il y a (\d+) intervalles.*?s'arrête (\d+) graduations? au-dessus de (-?\d+)/).map(Number); let t = base + e; for (let i = 0; i < n - j; i++) t -= e / n; return t; },
  'Trouver un lieu sur un plan': (q) => {
    const [but] = couples(sansFigure(q)), lieux = label(q).split("l'origine : ")[1].split(' ; ').map((t) => [t.split(',')[0], chemin(t)]);
    return q.options.map((o) => lieux.some(([nom, p]) => o.endsWith(nom) && memes(p, but)));
  },
  // énumération : tous les points qui complètent un bateau de quatre points voisins
  'Bataille navale : le point manquant': (q) => {
    const P = couples(q.statement), vus = P.slice(0, 3), eau = P[3], ok = [];
    for (let x = -12; x <= 12; x++) for (let y = -12; y <= 12; y++) {
      const L = vus.concat([[x, y]]);
      if (vus.some((p) => memes(p, [x, y])) || (eau && memes(eau, [x, y]))) continue;
      const suite = (i) => { const t = L.map((p) => p[i]).sort((a, b) => a - b); return new Set(L.map((p) => p[1 - i])).size === 1 && t.every((v, k) => !k || v === t[k - 1] + 1); };
      if (suite(0) || suite(1)) ok.push([x, y]);
    }
    return ok.length === 1 ? cpl(ok[0]) : `${ok.length} solutions`;
  },
  'Lire dans un repère quand un carreau ne vaut pas 1': (q) => { const t = label(q), [, a, b] = t.match(/on lit (\S+) au deuxième.*?on lit (\S+) au deuxième/), [i, j] = chemin(t.split("l'origine :")[1]); return cpl([num(a) * i / 2, num(b) * j / 2]); },
  'Vrai ou faux sur la position des points': (q, o) => o.multi(q, (t) => {
    const [A, B] = couples(t);
    if (/axe des abscisses/.test(t)) return A[1] === 0;
    if (/axe des ordonnées/.test(t)) return A[0] === 0;
    if (/horizontale/.test(t)) return A[1] === B[1];
    if (/verticale/.test(t)) return A[0] === B[0];
    if (/plus à gauche/.test(t)) return A[0] - B[0] < 0;
    if (/plus haut/.test(t)) return A[1] - B[1] > 0;
    return (/en haut/.test(t) ? A[1] > 0 : A[1] < 0) && (/à droite/.test(t) ? A[0] > 0 : A[0] < 0);
  }),
  // le programme affiché est exécuté ligne par ligne
  'Suivre un programme de déplacement': (q) => {
    const p = {}; let fois = 1;
    for (const l of q.statement.replace(/−/g, '-').split('\n').map((x) => x.trim())) {
      let m;
      if ((m = l.match(/^aller à x: (-?\d+) y: (-?\d+)/))) { p.x = +m[1]; p.y = +m[2]; }
      else if ((m = l.match(/^répéter (\d+) fois/))) fois = +m[1];
      else if ((m = l.match(/^ajouter (-?\d+) à ([xy])/))) { while (fois > 0) { p[m[2]] += +m[1]; fois--; } fois = 1; }
      else if ((m = l.match(/^mettre ([xy]) à (-?\d+)/))) p[m[1]] = +m[2];
    }
    return cpl([p.x, p.y]);
  },
  // on essaie tous les départs
  'Retrouver le point de départ': (q) => { const t = sansFigure(q).replace(/\$/g, ''), [a, b] = chemin(t), [but] = couples(t); for (let x = -40; x <= 40; x++) for (let y = -40; y <= 40; y++) if (x + a === but[0] && y + b === but[1]) return cpl([x, y]); return ''; },
  "Choisir la valeur d'une graduation": (q) => {
    const N = q.statement.match(/abscisses (.*?)\. Le nombre/)[1].match(/-?\d+/g).map(Number), V = q.options.map((o) => num(o.replace(/\$/g, '')));
    let max = 1; for (let d = 1; d <= 500; d++) if (N.every((n) => Number.isInteger(n / d))) max = d;
    return V.map((v) => v === max);
  },
  'Le trésor et les trois indices': (q) => {
    const s = q.statement, l = couples(s.split('- Indice 1')[0]), I = [...s.matchAll(/- Indice \d : (.*)/g)].map((m) => m[1]);
    const vrai = (t, [x, y]) => {
      const n = (t.match(/Il est à \$(\d+)\$ unités? de/) || [])[1], [r] = couples(t);
      if (n) return Math.abs(/axe des abscisses/.test(t) ? y : x) === Number(n);
      if (/aucun axe/.test(t)) return x !== 0 && y !== 0;
      if (/à gauche de l'axe/.test(t)) return x < 0;
      if (/à droite de l'axe/.test(t)) return x > 0;
      if (/au-dessus/.test(t)) return y > 0;
      if (/en dessous/.test(t)) return y < 0;
      if (/même signe/.test(t)) return (x > 0 && y > 0) || (x < 0 && y < 0);
      if (/signes contraires/.test(t)) return (x > 0 && y < 0) || (x < 0 && y > 0);
      if (/plus haut/.test(t)) return y > r[1];
      if (/plus à droite/.test(t)) return x > r[0];
      throw new Error(`indice inconnu : ${t}`);
    };
    const ok = l.filter((p) => I.length === 3 && I.every((t) => vrai(t, p)));
    return ok.length === 1 ? cpl(ok[0]) : `${ok.length} solutions`;
  },
  // on avance point par point
  'Une suite de points qui avance': (q) => { const t = label(q), P = chemin(t.split("l'origine :")[1].split('. Pour')[0]), d = chemin(t.split('au suivant :')[1]), n = Number(q.statement.match(/P_\{(\d+)\}/)[1]); for (let k = 2; k <= n; k++) { P[0] += d[0]; P[1] += d[1]; } return cpl(P); },
  // on compte les points un par un
  "Compter les points d'un rectangle": (q) => {
    const [A, B] = couples(q.statement), dehors = /non compris/.test(q.statement); let n = 0;
    for (let x = -30; x <= 30; x++) for (let y = -30; y <= 30; y++) { const u = (x - A[0]) * (B[0] - x), v = (y - A[1]) * (B[1] - y); if (dehors ? u > 0 && v > 0 : u >= 0 && v >= 0) n++; }
    return n;
  },
  // la valeur du carreau est lue en hauteur, puis on part de B
  'Le repère aux axes effacés': (q) => { const t = label(q), [A, B] = couples(sansFigure(q)), e = chemin(t.split('De A à B :')[1].split('. De')[0]), c = chemin(t.split('De A à C :')[1]), k = (B[1] - A[1]) / e[1]; return cpl([B[0] + (c[0] - e[0]) * k, B[1] + (c[1] - e[1]) * k]); }
};
