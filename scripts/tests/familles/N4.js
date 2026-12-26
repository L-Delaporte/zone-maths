'use strict';
/** N4 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et description de la figure), par une autre voie que le générateur : essais, comptage, simulation. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const nombres = (s) => [...s.replace(/\{,\}/g, '.').matchAll(/\$([\d.]+)\$/g)].map((m) => +m[1]);
/** Seul entier de 0 à 2000 qui convient */
const seul = (ok) => { const l = []; for (let x = 0; x <= 2000; x++) if (ok(x)) l.push(x); if (l.length !== 1) throw new Error(`${l.length} solutions entières`); return l[0]; };
/** « x, x et 7 » pour une valeur de x : longueur de la barre */
const barre = (s, x) => s.split(/, | et /).reduce((t, m) => t + (m.trim() === 'x' ? x : +m), 0);
/** Expression du premier degré, d'après sa valeur pour deux nombres */
const affine = (f) => { const b = f(0), a = f(1) - b; return `${a === 1 ? '' : a === -1 ? '-' : a}x${b < 0 ? b : `+${b}`}`; };
const fois = (n, f) => { let s = 0; for (let k = 0; k < n; k++) s += f(k); return s; };
/** Valeur d'une expression en x écrite en LaTeX : sommes, produits (même sous-entendus), parenthèses, carrés */
const valeur = (tex, x) => {
  const s = tex.replace(/\\times/g, '*').replace(/\{,\}/g, '.').replace(/\\,|\s/g, ''); let i = 0;
  const facteur = () => {
    let v;
    if (s[i] === '(') { i++; v = somme(); i++; } else if (s[i] === 'x') { i++; v = x; } else { const m = s.slice(i).match(/^[\d.]+/); if (!m) throw new Error('expression non lue : ' + tex); i += m[0].length; v = +m[0]; }
    if (s[i] === '^') { v **= +s[i + 1]; i += 2; }
    return v;
  };
  const produit = () => { let v = facteur(); while (/[*x(\d]/.test(s[i] || '')) { if (s[i] === '*') i++; v *= facteur(); } return v; };
  const somme = () => { let v = s[i] === '-' ? (i++, -produit()) : produit(); while (s[i] === '+' || s[i] === '-') v = s[i++] === '+' ? v + produit() : v - produit(); return v; };
  const v = somme();
  if (i !== s.length) throw new Error('expression non lue : ' + tex);
  return v;
};
const vraie = (equation, x) => { const [g, d] = equation.replace(/\$/g, '').split('='); return Math.abs(valeur(g, x) - valeur(d, x)) < 1e-9; };

module.exports = {
  // une quantité (pas un objet), que l'énoncé ne donne pas
  'Choisir l\'inconnue d\'un problème': (q) => {
    const t = texte(q), donne = [[/stylos achetés/, /\$\d+\$ stylos/], [/prix total/, /pour \$\d+\$ €/], [/d'adhérents/, /\$\d+\$ adhérents/], [/filles en plus/, /\$\d+\$ filles de plus/], [/longueur de la corde/, /corde de \$\d+\$ m/], [/écart|différence/, /\$\d+\$ (?:m|cm|ans) de plus/], [/total de pièces/, /contient \$\d+\$ pièces/],
      [/somme totale/, /valent \$\d+\$ €/], [/somme des deux âges/, /somme de leurs âges est \$\d+\$/], [/périmètre/, /périmètre d'un rectangle est \$\d+\$/], [/distance totale/, /randonnée de \$\d+\$ km/], [/nombre de jours/, /trois jours/], [/de véhicules/, /\$\d+\$ véhicules/], [/de roues/, /\$\d+\$ roues/]];
    return q.options.map((c) => /^On note \$x\$ (?:le (?:prix|nombre|périmètre)|la (?:longueur|largeur|somme|distance)|l'(?:âge|écart))/.test(c) && !donne.some(([a, b]) => a.test(c) && b.test(t)));
  },
  // la quantité est calculée pour x = 0 et x = 1, puis l'expression est reconstruite
  'Écrire une quantité avec la lettre $x$': (q) => {
    const t = texte(q), [a, b] = nombres(t);
    if (/cet entier et de/.test(t)) return affine((x) => fois(/deux entiers/.test(t) ? 3 : /trois entiers/.test(t) ? 4 : 2, (k) => x + k));
    if (/Exprimer le prix de \$/.test(t)) return affine((x) => fois(b, () => x + a));
    if (/de plus qu/.test(t)) return affine((x) => x - a);
    if (/ par (?:heure|kilomètre|semaine|minute)/.test(t)) return affine((x) => a + fois(x, () => b));
    return affine((x) => a - x);
  },
  'Lire une équation sur deux barres': (q) => { const [, h, b] = label(q).match(/En haut : ([^.]*)\. En bas : ([^.]*)\./); return seul((x) => barre(h, x) === barre(b, x)); },
  // la valeur que décrit l'énoncé est cherchée par essais, sans équation, puis testée dans chaque choix
  'Quelle équation traduit ce problème ?': (q) => {
    const t = texte(q), n = nombres(t), x = seul((y) => {
      if (!y) return false;
      if (/musée/.test(t)) return fois(n[1], () => y) + fois(n[2], () => y - n[0]) === n[3];
      if (/On choisit un nombre/.test(t)) return fois(n[1], () => (/ajoute/.test(t) ? y + n[0] : y - n[0])) === n[2];
      if (/âge actuel/.test(t)) return (y + n[0]) / y === (/double/.test(t) ? 2 : 3);
      if (/rectangle/.test(t)) return y + (y + n[0]) + y + (y + n[0]) === n[1];
      if (/trottinette/.test(t)) return Math.abs(n[0] + n[1] * y - n[2] * y) < 1e-9;
      return y + (y - n[1]) === n[0];
    });
    return q.options.map((c) => vraie(c, x));
  },
  'Un partage à lire sur un schéma': (q) => {
    const d = label(q), parts = Object.fromEntries([...d.matchAll(/([^\s:;.]+) : (x[^;.]*)/g)].map((m) => [m[1], m[2].trim()])), T = +d.match(/réunies : (\d+)/)[1];
    if (Object.keys(parts).length !== 3) throw new Error('schéma non lu : ' + d);
    const x = seul((y) => Object.values(parts).reduce((s, p) => s + barre(p, y), 0) === T), question = texte(q).split(/\.\s/).pop(), qui = Object.keys(parts).filter((p) => question.includes(p));
    if (qui.length !== 1) throw new Error('personne non trouvée : ' + question);
    return barre(parts[qui[0]], x);
  },
  // un membre est exactement 0, et l'autre n'est fait que de facteurs accolés
  'Produit nul : tout de suite, ou pas encore ?': (q, o) => o.multi(q, (t) => { const c = t.replace(/[$\s]/g, '').split('='), z = c.indexOf('0'); return z >= 0 && /^(?:\d*x)?(?:\([^()]*\)(?:\^2)?)+$/.test(c[1 - z]); }),
  // tous les nombres de -60 à 60 sont essayés à la place de la tache
  'Un nombre effacé dans une équation': (q) => {
    const x = +q.statement.match(/Le nombre \$(-?\d+)\$/)[1], e = q.statement.match(/\$\$(.+?)\$\$/)[1], l = [];
    for (let k = -60; k <= 60; k++) if (vraie(e.replace('\\square', `(${k})`), x)) l.push(k);
    if (l.length !== 1) throw new Error(`${l.length} nombres possibles`);
    return l[0];
  },
  // la propriété de la figure est testée pour chaque valeur entière de x, sur les expressions lues dans la description
  'Une équation cachée dans une figure': (q) => {
    const d = label(q), E = Object.fromEntries([...d.matchAll(/(?:Angle )?([A-Z]{1,2}) : ([^.]+)\./g)].map((m) => [m[1], (x) => valeur(m[2], x)])), v = (k, x) => E[k](x), total = +(d.match(/longueur (\d+)/) || [])[1];
    const ok = /^Rectangle/.test(d) ? (x) => v('AB', x) === v('DC', x) : /Codage : AB = AC/.test(d) ? (x) => v('AB', x) === v('AC', x) : /^Triangle/.test(d) ? (x) => v('A', x) + v('B', x) + v('C', x) === 180 : (x) => v('AM', x) + v('MB', x) === total;
    const x = seul((y) => y > 0 && ok(y)), quoi = texte(q).match(/longueur \$([A-Z]{2})\$|widehat\{([A-Z])\}/);
    if (Object.values(E).some((f) => f(x) <= 0)) throw new Error('longueur ou angle négatif');
    return v(quoi[1] || quoi[2], x);
  },
  // simulation, une unité de temps après l'autre
  'Deux quantités qui deviennent égales': (q) => {
    const t = texte(q).replace(/\\,/g, ''), [a, u, b, w] = nombres(t), [sa, sb] = /bougies/.test(t) ? [-1, -1] : /met de côté/.test(t) ? [1, 1] : [-1, 1];
    for (let n = 0, y = a, z = b; n < 400; n++, y += sa * u, z += sb * w) if (y === z) { if (y <= 0) throw new Error('quantité négative'); return /Au bout de combien/.test(t) ? n : y; }
    throw new Error('jamais égales');
  },
  // l'aire restante est comptée pour chaque côté possible
  'Le côté d\'un carré découpé': (q) => {
    const t = texte(q).replace(/\\,/g, ''), [, W, H] = t.match(/de \$(\d+)\$ cm sur \$(\d+)\$ cm/).map(Number), S = +t.match(/reste est \$(\d+)\$/)[1], n = /découpe un carré/.test(t) ? 1 : +t.match(/découpe \$(\d)\$ carrés/)[1];
    const x = seul((c) => c > 0 && c < H && W * H - fois(n, () => c * c) === S);
    if (n === 4 && 2 * x >= H) throw new Error('carrés trop grands');
    return x;
  },
  // les nombres de la copie sont testés, puis toutes les solutions possibles sont cherchées (de douzième en douzième)
  'Que penser de cette résolution ?': (q) => {
    const t = texte(q), e = t.match(/l'équation \$([^$]+)\$/)[1], fin = t.match(/[Ll](?:a solution est|es solutions sont) (.*?)\./), dits = fin ? [...fin[1].matchAll(/\$(-?\d+)\$/g)].map((m) => +m[1]) : [], vrais = [];
    if (!fin && !/pas de solution/.test(t)) throw new Error('conclusion non lue');
    for (let k = -480; k <= 480; k++) if (vraie(e, k / 12)) vrais.push(k / 12);
    const v = dits.some((x) => !vrais.includes(x)) ? /fausse/ : dits.length < vrais.length ? /incomplète/ : /juste/;
    return q.options.map((c) => v.test(c));
  },
  // le programme est exécuté pour chaque entier de -60 à 60
  'Défi : les nombres de départ d\'un programme': (q) => {
    const t = texte(q), a = +t.match(/(?:ajouter|soustraire) \$(\d+)\$/)[1] * (/ajouter/.test(t) ? 1 : -1), k = /triple/.test(t) ? 3 : /double/.test(t) ? 2 : 1, l = [];
    for (let x = -60; x <= 60; x++) if ((x + a) * x === k * x) l.push(x);
    if (l.length !== 2) throw new Error(`${l.length} nombres de départ`);
    return l.join(';');
  },
  // les aires sont comparées pour chaque côté possible
  'Défi : un carré agrandi': (q) => {
    const t = texte(q), a = +t.match(/de \$(\d+)\$ cm le côté/)[1], S = t.match(/augmente alors de \$(\d+)\$ cm²/), k = t.match(/multipliée par \$(\d+)\$/);
    return seul((x) => x > 0 && (S ? (x + a) ** 2 - x * x === +S[1] : (x + a) ** 2 / (x * x) === +k[1]));
  },
  // le piquet avance de cinq en cinq centimètres, on mesure les deux câbles
  'Défi : deux câbles de même longueur': (q) => {
    const [, a, b, d] = label(q).match(/AC de (\d+) m .*BD de (\d+) m.*AB = (\d+) m/).map(Number), l = [];
    for (let i = 1; i < 20 * d; i++) if (Math.abs(Math.hypot(i / 20, a) - Math.hypot(d - i / 20, b)) < 1e-9) l.push(i / 20);
    if (l.length !== 1) throw new Error(`${l.length} positions`);
    return l[0];
  },
  // on essaie tous les nombres de jetons, en remplissant les carrés
  'Défi : des jetons rangés en carré': (q) => {
    const [r, m] = nombres(texte(q)), l = [];
    for (let N = 1; N < 2000; N++) for (let c = 1; c * c <= N; c++) if (N - c * c === r && (c + 1) * (c + 1) - N === m) l.push(N);
    if (l.length !== 1) throw new Error(`${l.length} nombres de jetons`);
    return l[0];
  },
  // la boîte est pliée pour chaque côté de feuille possible
  'Défi : une boîte sans couvercle': (q) => {
    const t = texte(q).replace(/\\,/g, ''), h = +t.match(/un carré de \$(\d+)\$ cm de côté/)[1], V = +t.match(/volume \$(\d+)\$ cm³/)[1];
    return seul((x) => x > 2 * h && (x - h - h) * (x - h - h) * h === V);
  }
};
