'use strict';
/** G4 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et description des figures), par une autre voie que le générateur. */
const label = (s) => s.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/&#39;/g, "'");
/** Nombre français d'un énoncé : « 12\,500{,}5 », « 4,5 » */
const lu = (s) => +String(s).replace(/\\,/g, '').replace(/\{,\}/g, '.').replace(/[\s\u00a0\u202f]/g, '').replace(',', '.');
const pres = (a, b, e = 1e-9) => Math.abs(a - b) < e;
/** « 40° N » donne 40, « 15° O » donne -15 */
const signe = (s) => { const m = s.match(/([\d,]+)°\s([NSEO])/); return (/[SO]/.test(m[2]) ? -1 : 1) * lu(m[1]); };
const lieux = (s) => [...s.matchAll(/\(([\d,]+°\s[NS])\s;\s([\d,]+°\s[EO])\)/g)].map((m) => [signe(m[1]), signe(m[2])]);
/** Rayon annoncé dans un énoncé, donné par le rayon ou le diamètre */
const rayon = (s) => { const m = s.match(/(rayon|diamètre)\**(?: de)? \$([^$]+)\$/); return lu(m[2]) / (m[1] === 'rayon' ? 1 : 2); };

module.exports = {
  // les points sont comptés d'après le carré de leur distance
  'Dans la boule, sur la sphère ou dehors ?': (q) => {
    const R = rayon(q.statement), d = q.statement.split('Distance (cm)')[1].split('\n')[0].match(/\$[^$]+\$/g).map((x) => lu(x.slice(1, -1)));
    const [dedans, sur, dehors] = [(x) => x * x < R * R - 1e-9, (x) => pres(x * x, R * R), (x) => x * x > R * R + 1e-9].map((f) => d.filter(f).length);
    if (dedans + sur + dehors !== 5) return NaN;
    return /\*\*dans la boule\*\*/.test(q.statement) ? dedans + sur : /\*\*sur la sphère\*\*/.test(q.statement) ? sur : dehors;
  },
  // la grandeur cherchée est reconnue à ses mots, et chaque choix à la valeur qu'il donne
  'Quel calcul pour quelle question ?': (q) => {
    const s = q.statement, R = rayon(s), P = Math.PI;
    const vise = /[Vv]olume/.test(s) ? 4 * P * R * R * R / 3 : /longueur/.test(s) ? 2 * P * R : /tranche|face plane/.test(s) ? P * R * R : /peindre|cuir|peau/.test(s) ? 4 * P * R * R : NaN;
    const valeur = (c) => {
      const t = c.replace(/\$/g, '').replace(/\{,\}/g, '.').replace('\\dfrac{4}{3}', '4/3').split('\\times').map((x) => x.trim());
      return t.reduce((p, x) => { const e = x.match(/^([\d.]+)\^(\d)$/); return p * (x === '\\pi' ? P : x === '4/3' ? 4 / 3 : e ? (+e[1]) ** +e[2] : +x); }, 1);
    };
    const bons = q.options.filter((c) => pres(valeur(c), vise, 1e-6));
    return bons.length === 1 ? bons[0] : NaN;
  },
  // le signe de R² - OH² dit combien de points sont communs
  'Le plan coupe-t-il la sphère ?': (q) => {
    const s = q.statement, R = rayon(s), m = s.match(/passe à \$([^$]+)\$ cm de/), h = m ? lu(m[1]) : 0, c = R * R - h * h;
    const quoi = !h ? /^Un grand cercle/ : pres(c, 0) ? /^Un seul point/ : c > 0 ? /^Un cercle plus petit/ : /^Rien/;
    return q.options.find((x) => quoi.test(x));
  },
  // les coordonnées de chaque point sont recalculées d'après les lignes comptées sur la figure
  'Retrouver un point sur le globe': (q) => {
    const dit = label(q.statement), pas = +dit.match(/tous les (\d+) degrés/)[1], [[p, l]] = lieux(q.statement);
    const bons = [...dit.matchAll(/Point (\w) : (\d) lignes? au-(dessus|dessous) de l'équateur et (\d) lignes? à (droite|gauche)/g)]
      .filter((m) => pas * m[2] * (m[3] === 'dessus' ? 1 : -1) === p && pas * m[4] * (m[5] === 'droite' ? 1 : -1) === l);
    return bons.length === 1 ? q.options.find((x) => x.includes(`$${bons[0][1]}$`)) : NaN;
  },
  // volume en trois tranches (la formule est exacte pour des disques d'aire π(R² - x²))
  'Un seul volume est possible': (q, o) => {
    const c = lu(o.grab(q.statement, /cubique de \$(\d+)\$ cm/)[1]), R = c / 2, disque = (x) => Math.PI * (R * R - x * x), V = c / 6 * (disque(-R) + 4 * disque(0) + disque(R));
    const bons = q.options.filter((x) => pres(lu(x.match(/\$([^$]+)\$/)[1]), V, 0.51));
    return bons.length === 1 && V < c ** 3 ? bons[0] : NaN;
  },
  // on passe par l'heure de Greenwich
  'L\'heure au Soleil': (q) => {
    const [a, b] = [...q.statement.matchAll(/longitude ([\d,]+°\s[EO])/g)].map((m) => signe(m[1])), t = +q.statement.match(/il est \$(\d+)\$ h/)[1];
    return t - a * 24 / 360 + b * 24 / 360;
  },
  // degré par degré
  'Se déplacer sur le globe': (q) => {
    const s = q.statement, [[p, l]] = lieux(s), pas = [...s.matchAll(/droit vers (le Nord|le Sud|l'Est|l'Ouest)[^$]*\$(\d+)\$ degrés/g)].map((m) => [m[1], +m[2]]);
    let [x, y] = [p, l];
    for (const [v, n] of pas) for (let i = 0; i < n; i++) { if (/Nord/.test(v)) x++; if (/Sud/.test(v)) x--; if (/Est/.test(v)) y++; if (/Ouest/.test(v)) y--; }
    const bons = q.options.filter((c) => { const [[u, w]] = lieux(c); return u === x && w === y; });
    return pas.length === 2 && bons.length === 1 ? bons[0] : NaN;
  },
  // le rayon est trouvé par dichotomie : même volume avant et après
  'Refondre en une seule boule': (q) => {
    const s = q.statement, d = [...s.matchAll(/\$([\d.,{}]+)\$/g)].map((m) => lu(m[1])), boule = (x) => 4 / 3 * Math.PI * x * x * x;
    const V = /cylindre/.test(s) ? Math.PI * d[0] * d[0] * d[1] : /identiques/.test(s) ? d[0] * boule(d[1]) : d.reduce((t, x) => t + boule(x), 0);
    let [a, b] = [0, 100];
    for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (boule(m) < V) a = m; else b = m; }
    return Math.round(a * 1e6) / 1e6;
  },
  // corde d'un cercle : (demi-corde)² = h × (2R - h), h étant la profondeur
  'La surface de l\'eau dans l\'aquarium': (q) => {
    const s = q.statement, R = rayon(s), prof = s.match(/est de \$([^$]+)\$ cm/);
    if (prof) return Math.round(Math.sqrt(lu(prof[1]) * (2 * R - lu(prof[1]))) * 1e6) / 1e6;
    const r = lu(s.match(/disque de rayon \$([^$]+)\$ cm/)[1]), D = Math.sqrt(4 * R * R - 4 * r * r), h = (2 * R + D) / 2; // racines de x² - 2Rx + r² = 0
    return Math.round((/\*\*plus\*\*/.test(s) ? h : 2 * R - h) * 1e6) / 1e6;
  },
  // chaque proposition est jugée par un calcul de distances sur la sphère
  'Méridiens et parallèles, vrai ou faux': (q, o) => {
    const rad = Math.PI / 180, V = ([p, l]) => [Math.cos(p * rad) * Math.cos(l * rad), Math.cos(p * rad) * Math.sin(l * rad), Math.sin(p * rad)];
    const arc = (A, B) => { const [a, b] = [V(A), V(B)]; return Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) / rad; };
    const angles = (t) => [...t.matchAll(/([\d,]+)°\s([NSEO])/g)].map((m) => (/[SO]/.test(m[2]) ? -1 : 1) * lu(m[1]));
    return o.multi(q, (t) => {
      const a = angles(t);
      if (/même distance du pôle Nord/.test(t)) return [0, 40, 110].every((l) => pres(arc([a[0], l], [90, 0]), 90 - a[0], 1e-6));
      if (/un degré de latitude représente/.test(t)) return pres(arc([20, 5], [21, 5]) * 40000 / 360, 111, 0.5);
      if (/midi au Soleil/.test(t)) return true; // l'heure au Soleil vient de la seule longitude
      if (/Deux villes de même longitude/.test(t)) return pres(arc([a[0], 10], [a[1], 10]), +t.match(/séparées de \$(\d+)\$/)[1], 1e-6);
      if (/diamétralement opposé/.test(t)) return pres(arc([a[0], a[1]], [a[2], a[3]]), 180, 1e-4);
      if (/Tous les parallèles/.test(t)) return pres(Math.cos(0), Math.cos(60 * rad));
      if (/même distance de l'équateur/.test(t)) return pres(arc([10, a[0]], [0, a[0]]), arc([50, a[0]], [0, a[0]]), 1e-6);
      if (/Dix degrés de longitude/.test(t)) return pres(Math.cos(0) * 10, Math.cos(a[0] * rad) * 10);
      if (/la longitude est de/.test(t)) return pres(Math.abs(a[1]), +t.match(/est de \$(\d+)\$/)[1]);
      if (/peut avoir une latitude/.test(t)) return +t.match(/de \$(\d+)\$ degrés/)[1] <= 90;
      if (/suit toujours leur parallèle/.test(t)) return pres(arc([a[0], 0], [a[0], 90]), 90 * Math.cos(a[0] * rad), 1e-6);
      return null;
    });
  },
  // la Terre tourne de 0,25 degré par minute ; midi passe d'abord à l'Est
  'Trouver sa longitude en mer': (q) => { const m = q.statement.match(/indique \$(\d+)\$ h(?: \$(\d+)\$)?/); return (12 - (+m[1] + (+m[2] || 0) / 60)) * 15; },
  // angle entre deux directions, par le produit scalaire ; les deux méridiens doivent être opposés
  'Passer par le pôle': (q) => {
    const rad = Math.PI / 180, L = lieux(q.statement), [a, b] = L.map(([p, l]) => [Math.cos(p * rad) * Math.cos(l * rad), Math.cos(p * rad) * Math.sin(l * rad), Math.sin(p * rad)]);
    if (L.length !== 2 || !pres(Math.abs(L[0][1] - L[1][1]), 180)) return NaN;
    return Math.round(Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / rad / 360 * 400) * 100;
  },
  // la peau est découpée en 100 000 couches minces
  'La part de la peau': (q) => {
    const m = q.statement.match(/diamètre de \$([^$]+)\$ cm[\s\S]*épaisseur de \$([^$]+)\$ cm/), R = lu(m[1]) / 2, e = lu(m[2]), n = 100000;
    let v = 0;
    for (let i = 0; i < n; i++) { const x = R - e * (i + 0.5) / n; v += 4 * Math.PI * x * x * e / n; }
    const p = 100 * v / (4 / 3 * Math.PI * R ** 3);
    return Math.abs(p - Math.round(p)) < 0.4 ? Math.round(p) : NaN;
  },
  // rayon de l'astre d'après l'arc et l'angle en radians
  'Mesurer le tour d\'un astre': (q) => {
    const s = q.statement, d = lu(s.match(/à \$([^$]+)\$ km l'un de l'autre/)[1]), a = lu(s.match(/angle de \$([^$]+)\$ degrés/)[1]), R = d / (a * Math.PI / 180);
    return Math.round(2 * Math.PI * R * 1e6) / 1e6;
  }
};
