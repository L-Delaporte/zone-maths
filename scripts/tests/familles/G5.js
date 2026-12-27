'use strict';
/** G5 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et description des figures), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/&#39;/g, "'");
const nombre = (s) => +String(s).replace(',', '.');
/** Nombres d'un texte, dans l'ordre */
const nombres = (s) => (String(s).match(/\d+(?:,\d+)?/g) || []).map(nombre);
const pres = (a, b, e = 1e-6) => Math.abs(a - b) < e;

module.exports = {
  // on calcule les dimensions de la section, puis on cherche la seule figure qui les a
  'Reconnaître la section, sans déformation': (q) => {
    const [haut, ...F] = label(q).split(/Figure \d : /), n = nombres(haut.split('En bas')[0]), figures = F.map((t) => [t.replace(/[\d,. ]+/g, ' ').trim(), nombres(t)]);
    let forme, dims;
    if (/cylindre/.test(haut)) {
      const [r, h, d] = n;
      if (/perpendiculaire/.test(haut)) [forme, dims] = ['disque', [r]];
      else [forme, dims] = ['rectangle', [2 * Math.sqrt(r * r - (/contient/.test(haut) ? 0 : d * d)), h]];
    } else if (/cône/.test(haut)) {
      const [r, h, t] = n;
      [forme, dims] = /contient/.test(haut) ? ['triangle isocèle', [2 * r, h]] : ['disque', [r * t / h]];
    } else if (/pyramide/.test(haut)) { const [h, c, t] = n; [forme, dims] = ['carré', [c * t / h]]; } else { const [a, b, c] = n; [forme, dims] = ['rectangle', /droite/.test(haut) ? [b, c] : [a, b]]; }
    const bons = figures.map(([t, v], i) => [i + 1, t.startsWith(forme) && v.length === dims.length && [v, v.slice().reverse()].some((w) => w.every((x, j) => pres(x, dims[j], 0.051)))]).filter((x) => x[1]);
    return bons.length === 1 ? bons[0][0] : NaN;
  },
  // on compte les morceaux décrits
  'Quel solide avec ce patron ?': (q) => {
    const t = label(q).toLowerCase(), M = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, six: 6 }, compte = (mot) => { const m = t.match(new RegExp(`(un|une|deux|trois|quatre|six) ${mot}`)); return m ? M[m[1]] : 0; };
    const [dis, rec, tri, car, part] = ['disque', 'rectangle', 'triangle', 'carré', 'part de disque'].map(compte), faces = rec + tri + car;
    return part && dis ? 'Un cône' : dis === 2 && rec === 1 ? 'Un cylindre' : faces === 6 && rec === 6 ? 'Un pavé droit' : tri === 2 && rec === 3 ? 'Un prisme droit à base triangulaire' : tri === 4 && car === 1 ? 'Une pyramide à base carrée' : tri === 4 && !car ? 'Une pyramide à base triangulaire' : '';
  },
  // on calcule le volume en découpant le solide en tranches fines, puis on cherche l'expression qui a cette valeur
  'Choisir le calcul d\'un volume': (q, o) => {
    const s = q.statement, n = nombres(s.replace(/\^3/g, '')), N = 4000, somme = (aire, h) => { let v = 0; for (let i = 0; i < N; i++) v += aire((i + 0.5) / N) * h / N; return v; };
    const V = /cône/.test(s) ? somme((t) => Math.PI * (n[0] * t) ** 2, n[1]) : /cylindre/.test(s) ? somme(() => Math.PI * (n[0] / 2) ** 2, n[1]) : /pyramide/.test(s) ? somme((t) => (n[1] * t) ** 2, n[0]) : somme(() => n[1] * n[2] / 2, n[0]);
    const vaut = (e) => { const t = e.replace(/\$/g, '').replace(/\\dfrac\{([^}]*)\}\{(\d+)\}/g, '(($1)/$2)').replace(/\\times/g, '*').replace(/\\pi/g, String(Math.PI)).replace(/\^2/g, '**2'); if (/[^\d.*/+() ]/.test(t)) throw new Error(t); return new Function(`return ${t}`)(); };
    const bons = (q.options || q.choices).filter((x) => pres(vaut(x), V, 1e-4 * V));
    return bons.length === 1 ? bons[0] : '';
  },
  // on calcule la largeur de chaque solide à une hauteur donnée, et on juge chaque phrase d'après ces largeurs
  'Des coupes, vrai ou faux': (q, o) => {
    const s = q.statement, cyl = /un cylindre de rayon/.test(s), con = /un cône de rayon/.test(s), D = nombres(s.split('\n')[0].split('On coupe')[1]), [h, base] = cyl || con ? [D[1], D[0]] : [D[0], D[1]], taille = (t) => (cyl ? base : base * t / h), forme = cyl || con ? 'disque' : 'carré';
    return o.multi(q, (t) => {
      const n = nombres(t.replace(/\{,\}/g, ',')), dernier = n[n.length - 1];
      if (/^En coupant/.test(t)) return cyl ? (/bases/.test(t) ? taille(1) === taille(h) : false) : /haut est/.test(t);
      if (/^Plus le plan/.test(t)) return taille(1) < taille(2);
      if (/^Tous les plans/.test(t)) return pres(Math.sqrt(base ** 2 - (base / 2) ** 2) * 2, dernier);
      if (/l'aire de la section/.test(t)) return pres((taille(n[0]) / base) ** 2, 0.5);
      if (/diagonale/.test(t)) return /triangle/.test(t);
      if (/contient l'axe/.test(t)) return cyl ? /rectangle/.test(t) && pres(n[0], 2 * base) && pres(n[1], h) : /triangle/.test(t) && pres(dernier, 2 * base);
      if (/parallèle à l'axe/.test(t)) return /rectangle/.test(t);
      if (/du sommet/.test(t)) return t.includes(forme) && pres(taille(n[0]), dernier);
      if (/parallèle/.test(t)) return t.includes(forme) && (!n.length || (cyl ? pres(dernier, base) : false));
      throw new Error(t);
    });
  },
  // le rapport est aussi le nombre qui réduit le grand solide au petit : on le cherche par les distances à la base
  'Le rapport d\'une réduction, sur une figure': (q) => { const t = label(q), [x, e] = nombres(t), H = /Hauteur totale/.test(t) ? x : x + e; return 1 - e / H; },
  // chaque distance est convertie en distance à la face qui contient A
  'Un drone dans un hangar': (q) => {
    const [L, l, h] = nombres(label(q)), t = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').split('Le drone')[1], [a, b, c] = nombres(t);
    return `(${/ADHE/.test(t) ? a : L - a};${/ABFE/.test(t) ? b : l - b};${/sol/.test(t) ? c : h - c})`;
  },
  // le trait de scie est une corde : le produit des deux morceaux du diamètre est le carré de la demi-corde
  'Une planche dans un rondin': (q) => {
    const n = nombres(q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '')), r = n[0];
    if (/largeur de ce/.test(q.statement)) return 2 * Math.sqrt((r - n[2]) * (r + n[2]));
    for (let d = 0; d < r; d += 0.5) if (pres((r - d) * (r + d), (n[2] / 2) ** 2)) return d;
    return NaN;
  },
  // on empile des tranches dont la largeur se lit sur la vue de face, et la forme sur la vue de dessus
  'Deux vues, un volume': (q) => {
    const [f, d] = label(q).split('Vue de dessus'), [w, h] = nombres(f), N = 20000, aire = /disque/.test(d) ? (x) => Math.PI * x * x / 4 : /carré/.test(d) ? (x) => x * x : () => w * nombres(d)[1] / 2;
    let V = 0; for (let i = 0; i < N; i++) V += aire(/triangle/.test(f) ? w * (i + 0.5) / N : w) * h / N;
    return Math.round(V);
  },
  // la part de volume occupée est la même dans les deux positions
  'La brique couchée': (q) => { const [b, a, H, n] = nombres(label(q).split('À droite')[0]), part = n / H; return Math.min(a, b) * part; },
  // on compte les couches fines déjà posées
  'Le chantier de la pyramide': (q) => { const [H, h] = nombres(label(q)), N = 1000; let fait = 0, tout = 0; for (let i = 0; i < N; i++) { const z = (i + 0.5) / N * H, c = (H - z) ** 2 + (H / N) ** 2 / 12; tout += c; if (z < h) fait += c; } return Math.round(1000 * fait / tout) / 10; },
  // on cherche la hauteur par dichotomie, d'après le volume de liquide
  'Placer une graduation': (q) => { const H = nombres(label(q))[0], v = nombres(q.statement.split('le trait «')[1])[0]; let a = 0, b = H; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (1000 * m * m * m / (H * H * H) < v) a = m; else b = m; } return Math.round(100 * a) / 100; },
  // aire latérale × rayon / 2 : le volume d'un cylindre sans passer par l'aire de sa base
  'Deux tubes avec la même feuille': (q) => { const [B, A] = nombres(label(q)); return Math.round(Math.max(A, B) / (2 * Math.PI) * A * B / 2); },
  // on construit le nouveau solide : un sommet par extrémité d'arête, puis la relation d'Euler
  'Couper tous les coins': (q) => {
    const t = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ''), n = /triangulaire/.test(t) ? 3 : /cube/.test(t) ? 4 : /pentagonale/.test(t) ? 5 : /hexagonale/.test(t) ? 6 : 8, E = [];
    if (/pyramide/.test(t)) for (let i = 0; i < n; i++) E.push([i, (i + 1) % n], [i, 'S']); else for (let i = 0; i < n; i++) E.push([i, (i + 1) % n], [`h${i}`, `h${(i + 1) % n}`], [i, `h${i}`]);
    const sommets = 2 * E.length, aretes = 3 * sommets / 2;
    return /arêtes le nouveau/.test(t) ? aretes : /sommets le nouveau/.test(t) ? sommets : 2 + aretes - sommets;
  }
};
