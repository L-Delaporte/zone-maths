'use strict';
/** 6G1 : chaque réponse est retrouvée d'après l'énoncé et la figure affichés, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/&#39;|&apos;/g, "'");
const nu = (s) => s.replace(/\$/g, '');
/** Texte de l'énoncé, sans la figure */
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const cercles = (q) => [...q.statement.matchAll(/<circle cx="(-?[\d.]+)" cy="(-?[\d.]+)" r="([\d.]+)"/g)].map((m) => m.slice(1).map(Number));
/** Un point est-il dans un polygone ? (rayon horizontal) */
const dedans = ([x, y], P) => P.reduce((s, [a, b], i) => { const [c, d] = P[(i + 1) % P.length]; return (b > y) !== (d > y) && x < a + (c - a) * (y - b) / (d - b) ? !s : s; }, false);

module.exports = {
  // on marche sur le trait : ce que l'on rencontre de chaque côté des deux points
  'Nommer ce qui est tracé': (q) => {
    const d = label(q), [, P, Q] = d.match(/points (\w) et (\w)/), deb = (d.match(/commence en (\w)/) || [])[1];
    const attendu = deb ? `[${deb}${deb === P ? Q : P})` : /continue des deux/.test(d) ? `(${P}${Q})` : `[${P}${Q}]`;
    // contrôle sur le dessin : longueur du trait et distance entre les points
    const [, a, b, c, e] = q.statement.match(/<line x1="(-?[\d.]+)" y1="(-?[\d.]+)" x2="(-?[\d.]+)" y2="(-?[\d.]+)"/).map(Number), l = Math.hypot(c - a, e - b);
    if (Math.abs(l - (deb ? 165 : /continue des deux/.test(d) ? 220 : 110)) > 1) throw new Error('trait et description différents');
    return q.options.map((o) => nu(o) === attendu);
  },
  'Lire le vocabulaire sur un cercle': (q) => {
    const d = label(q), sur = d.match(/Sur le cercle : (.*?)\. En/)[1].match(/[A-Z]/g), dia = nu(d.match(/(\[\w\w\]), qui passe par O/)[1]), mot = q.statement.match(/est \*\*(.*?)\*\*/)[1];
    return q.options.map(nu).map((s) => { const [a, b] = s.match(/[A-Z]/g), r = (a === 'O' && sur.includes(b)) || (b === 'O' && sur.includes(a)), c = sur.includes(a) && sur.includes(b); return mot === 'un rayon' ? r : mot === 'un diamètre' ? c && s === dia : c && s !== dia; });
  },
  'Avec le bon symbole': (q) => {
    const d = label(q), l = d.match(/à droite : (.*?)\./)[1].split(', ');
    return q.options.map((o) => {
      const [, X, g, P, Q, h] = nu(o).match(/^(\w) \\(?:not)?in ([[(])(\w)(\w)([\])])$/), [x, p, r] = [X, P, Q].map((y) => l.indexOf(y));
      // on énumère les places couvertes par la figure nommée
      const couvert = [0, 1, 2, 3].filter((i) => { if (i === p || i === r) return true; const entre = i > Math.min(p, r) && i < Math.max(p, r); if (entre) return true; const cotePremier = p < r ? i < p : i > p; return cotePremier ? g === '(' : h === ')'; });
      return couvert.includes(x) === !/notin/.test(o);
    });
  },
  'Est-ce vraiment le milieu ?': (q, o) => {
    const [, M, P, Q] = o.grab(q.statement, /affirmer que \$(\w)\$ est le milieu de \$\[(\w)(\w)\]\$/);
    // on cherche un contre-exemple : positions de M compatibles avec l'information, P en (0 ; 0) et Q en (L ; 0)
    return o.multi(q, (t) => {
      const L = +(t.match(new RegExp(`${P}${Q} = (\\d+)`)) || [0, 8])[1], pm = (t.match(new RegExp(`${P}${M} = (\\d+)`)) || [])[1], ok = [];
      const seg = t.includes(`${M} \\in [${P}${Q}]`) || /dans cet ordre/.test(t) || /diamètre/.test(t), dr = t.includes(`(${P}${Q})`), eg = t.includes(`${M}${P} = ${M}${Q}`) || /cercle de centre/.test(t);
      for (let x = -2 * L; x <= 3 * L; x += 0.5) for (const y of seg || dr ? [0] : [0, 1, 3]) {
        if (seg && (x < 0 || x > L)) continue;
        if (pm && Math.abs(Math.hypot(x, y) - pm) > 1e-9) continue;
        if (eg && Math.abs(Math.hypot(x, y) - Math.hypot(x - L, y)) > 1e-9) continue;
        ok.push([x, y]);
      }
      if (!ok.length) throw new Error('information impossible : ' + t);
      return ok.every(([x, y]) => y === 0 && x === L / 2);
    });
  },
  'Le milieu lu sur une règle': (q) => {
    const [a, b] = [...label(q).matchAll(/graduation ([\d.,]+?)\.(?: |$)/g)].map((m) => Number(m[1].replace(',', '.')));
    if (/effacé/.test(q.statement)) { for (let x = b; x < 30; x += 0.5) if (Math.abs((x - b) - (b - a)) < 1e-9) return x; }
    for (let x = a; x <= b; x += 0.25) if (Math.abs((x - a) - (b - x)) < 1e-9) return x;
    throw new Error('milieu introuvable');
  },
  "Compter les points d'un disque": (q, o) => {
    const m = o.grab(q.statement, /pour (diamètre|rayon) \$(\d+)\$/), d = m[1] === 'rayon' ? 2 * m[2] : +m[2], l = [...q.statement.matchAll(/\| \$[A-Z]\$ \| \$([\d{},]+)\$ \|/g)].map((x) => 2 * o.num(x[1]));
    if (l.length !== 6) throw new Error('six distances attendues');
    return l.filter((x) => (/le \*\*disque/.test(q.statement) ? x <= d + 1e-9 : /sur le \*\*cercle/.test(q.statement) ? Math.abs(x - d) < 1e-9 : x > d + 1e-9)).length;
  },
  // on remplit le rectangle cercle par cercle
  'Des cercles rangés dans un rectangle': (q, o) => {
    const [, n, m] = o.grab(label(q), /contient (\d+) rangées de (\d+)/).map(Number), W = o.num(o.grab(texte(q), /carton est \$([\d{},]+)\$/)[1]), c = cercles(q);
    if (c.length !== n * m) throw new Error('nombre de cercles');
    let r = 0; while (Math.abs(2 * r * m - W) > 1e-9) { r += 0.25; if (r > 50) throw new Error('rayon'); }
    return /\*\*largeur/.test(q.statement) ? 2 * r * n : r;
  },
  "Remettre une construction dans l'ordre": (q, o) => o.ordre(q, /diamètres, puis une corde/.test(q.statement) ? [/^Tracer un segment/, /^Placer le milieu/, /^Tracer le cercle/, /^Placer un point/, /corde/]
    : /trois côtés/.test(q.statement) ? [/^Tracer un segment/, /^Tracer le cercle/, /^Nommer/, /^Tracer les segments/, /^Placer le milieu/]
      : /deux droites parallèles/.test(q.statement) ? [/^Tracer une droite/, /^Tracer la perpendiculaire à \$\(d\)/, /^Tracer le cercle/, /^Nommer/, /^Tracer la perpendiculaire à \$\([A-Z]/]
        : [/^Tracer un cercle/, /diamètre/, /^Tracer le cercle/, /^Nommer/, /triangle/]),
  // on relève des points dans la zone dessinée, et on mesure leurs distances aux centres
  'Décrire une zone coloriée': (q) => {
    const d = label(q), [P, r, Q, s] = d.match(/centre (\w) et de rayon (\d+) cm, cercle de centre (\w) et de rayon (\d+)/).slice(1), [c1, c2] = cercles(q), u = c1[2] / r;
    const Z = q.statement.match(/<polygon points="([^"]*)"/)[1].split(' ').map((p) => p.split(',').map(Number)), l = [];
    if (Math.abs(c2[2] / s - u) > 0.05) throw new Error('échelle');
    for (let x = -200; x < 400; x += 7) for (let y = -200; y < 200; y += 7) if (dedans([x, y], Z)) l.push([Math.hypot(x - c1[0], y - c1[1]) / u, Math.hypot(x - c2[0], y - c2[1]) / u]);
    if (l.length < 5) throw new Error('zone trop petite');
    const tol = l.filter(([a, b]) => Math.abs(a - r) > 0.08 && Math.abs(b - s) > 0.08);
    return q.options.map((o) => { const c = [...o.matchAll(/(moins|plus) de \$(\d+)\$ cm de \$(\w)\$/g)]; return tol.every((x) => c.every((m) => { const v = x[m[3] === P ? 0 : 1]; return m[1] === 'moins' ? v < +m[2] : v > +m[2]; })) && Q !== P; });
  },
  // on parcourt l'allée par pas de 10 cm
  'Deux lampadaires': (q, o) => {
    const [, d, r, s] = o.grab(texte(q), /à \$(\d+)\$ m l'un[\s\S]*?jusqu'à \$(\d+)\$ m[\s\S]*?jusqu'à \$(\d+)\$ m/).map(Number), n = /les deux\*\*/.test(q.statement) ? 2 : 0;
    let k = 0; for (let x = 5; x < 100 * d; x += 10) if ((x < 100 * r) + (100 * d - x < 100 * s) === n) k++;
    return k / 10;
  },
  // les cercles et les numéros sont relus sur le dessin
  'Une balise et trois indices': (q) => {
    const M = label(q).match(/centres (\w), (\w) et (\w)/).slice(1), c = cercles(q), grands = c.filter((x) => x[2] > 40), num = [...q.statement.matchAll(/<circle cx="(-?[\d.]+)" cy="(-?[\d.]+)" r="9\.5"[^>]*\/><text[^>]*>(\d)</g)].map((m) => m.slice(1).map(Number));
    const ind = [...texte(q).matchAll(/- à (moins|plus) de \$(\d+)\$ m de \$(\w)\$/g)];
    if (ind.length !== 3 || num.length !== 8 || grands.length !== 3) throw new Error('figure ou indices');
    const ok = num.filter(([x, y]) => ind.every((m) => { const g = grands[M.indexOf(m[3])], e = Math.hypot(x - g[0], y - g[1]) - g[2]; if (g[2] !== +m[2] || Math.abs(e) < 9.5) throw new Error('point trop près d\'un cercle'); return m[1] === 'moins' ? e < 0 : e > 0; }));
    if (ok.length !== 1) throw new Error(`${ok.length} points possibles`);
    return ok[0][2];
  },
  // toutes les positions sur une droite graduée
  'Points alignés, ordre inconnu': (q) => {
    const l = [...q.statement.matchAll(/\$[A-Z]{2} = (\d+)\$ cm/g)].map((m) => +m[1]); let pos = [0];
    if (l.length !== 3) throw new Error('trois longueurs');
    for (const x of l) pos = pos.flatMap((p) => [p + x, p - x]);
    return Math.min(...pos.map(Math.abs));
  },
  // on relie vraiment toutes les paires
  'Compter les guirlandes': (q, o) => {
    const n = +o.grab(texte(q), /\$(\d+)\$ poteaux/)[1], sans = /sauf quand/.test(q.statement); let k = 0;
    if (cercles(q).length !== n + 2) throw new Error('poteaux dessinés');
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!sans || 2 * (j - i) !== n) k++;
    return k;
  },
  'Trois cercles qui se touchent': (q) => {
    const l = [...texte(q).matchAll(/\$[A-Z]{2} = (\d+)\$ cm/g)].map((m) => +m[1]), ok = [];
    for (let a = 1; a < 2 * Math.min(l[0], l[2]); a++) { const x = a / 2; if (Math.abs((l[0] - x) + (l[2] - x) - l[1]) < 1e-9) ok.push(x); }
    if (ok.length !== 1) throw new Error('rayon introuvable');
    return ok[0];
  }
};
