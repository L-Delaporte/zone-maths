'use strict';
/**
 * 5A1 : chaque réponse est retrouvée d'après le seul énoncé affiché, en exécutant les scripts qu'il contient.
 * L'interprète lit les blocs du chapitre (une instruction par ligne, décalage de quatre espaces) ; toute écriture inconnue l'arrête.
 * Un nombre effacé « (?) » est cherché en essayant toutes les valeurs : une seule doit convenir.
 */
const erreur = (t) => { throw new Error(t); };

/** Calcul écrit avec des blocs : « (réponse × 3) + 5 » */
function calcul(texte, reponse) {
  const tk = texte.replace(/[×*]/g, '*').replace(/[÷/]/g, '/').match(/\d+|réponse|[-+*/()]|\S/g) || []; let i = 0;
  const facteur = () => {
    const t = tk[i++];
    if (t === '(') { const v = somme(); if (tk[i++] !== ')') erreur('parenthèse : ' + texte); return v; }
    if (t === 'réponse') return reponse === undefined ? erreur('« réponse » est vide') : reponse;
    return /^\d+$/.test(t || '') ? Number(t) : erreur('calcul non lu : ' + texte);
  };
  const produit = () => { let v = facteur(); while (tk[i] === '*' || tk[i] === '/') v = tk[i++] === '*' ? v * facteur() : v / facteur(); return v; };
  const somme = () => { let v = produit(); while (tk[i] === '+' || tk[i] === '-') v = tk[i++] === '+' ? v + produit() : v - produit(); return v; };
  const v = somme(); return i === tk.length ? v : erreur('calcul non lu : ' + texte);
}

/** Exécute un script. dir : 0 vers le haut, 90 vers la droite. Renvoie position, direction, sommets, distances, paroles, passages */
function executer(lignes, depart = {}) {
  const e = { x: 0, y: 0, dir: 90, p: [], encre: 0, distance: 0, tourne: 0, dit: [], passages: 0, stylo: true, reponse: undefined, ...depart }; e.p.push([e.x, e.y]);
  const l = lignes.filter((s) => s.trim()).map((s) => ({ d: (s.length - s.trimStart().length) / 4, t: s.trim() }));
  const joue = (i, d) => {
    while (i < l.length && l[i].d >= d) {
      if (l[i].d !== d) erreur('décalage : ' + l[i].t);
      const { t } = l[i]; let m;
      if ((m = t.match(/^répéter (\d+) fois$/))) { let fin = i + 1; while (fin < l.length && l[fin].d > d) fin++; for (let k = 0; k < +m[1]; k++) { e.passages++; joue(i + 1, d + 1); } i = fin; continue; }
      if (t === 'stylo en position d\'écriture') e.stylo = true; else if (t === 'relever le stylo') e.stylo = false;
      else if (/^(quand drapeau cliqué|demander .* et attendre)$/.test(t)) { /* rien à faire */ } else if ((m = t.match(/^avancer de (\d+) pas$/))) { const v = +m[1], a = e.dir * Math.PI / 180; e.x += v * Math.sin(a); e.y += v * Math.cos(a); e.p.push([e.x, e.y]); e.distance += v; if (e.stylo) e.encre += v; } else if ((m = t.match(/^tourner à (gauche|droite) de (\d+) degrés$/))) { e.dir += (m[1] === 'droite' ? 1 : -1) * m[2]; e.tourne += +m[2]; } else if ((m = t.match(/^dire \[(.*)\] pendant 1 seconde$/))) e.dit.push(m[1]); else if ((m = t.match(/^dire \((.+)\)$/))) e.dit.push(calcul(m[1], e.reponse)); else erreur('bloc inconnu : ' + t);
      i++;
    }
    return i;
  };
  joue(0, 0); return e;
}
const scripts = (s) => { const l = [...s.matchAll(/```scratch\n([\s\S]*?)\n```/g)].map((m) => m[1].split('\n')); return l.length ? l : erreur('script absent'); };
const label = (s) => (s.match(/aria-label="([^"]*)"/) || erreur('figure absente'))[1].replace(/−/g, '-');
const couples = (s) => [...s.matchAll(/\((-?[\d.]+) ; (-?[\d.]+)\)/g)].map((m) => [+m[1], +m[2]]);
const net = (s) => s.replace(/\*\*/g, '').replace(/\$/g, '');
const proche = (a, b) => Math.abs(a - b) < 1e-6;
/** Seule valeur entière de 1 à max qui convient à la place de « ? » */
const cherche = (max, convient) => { const l = Array.from({ length: max }, (_, i) => i + 1).filter(convient); return l.length === 1 ? l[0] : erreur('valeurs possibles : ' + l.join()); };
const remplace = (s, v) => s.map((t) => t.replace('(?)', String(v)));
const DIR = { 'le haut': 0, 'la droite': 90, 'le bas': 180, 'la gauche': 270 }, tour = (d) => ((d % 360) + 360) % 360;
/** Traits d'un tracé, dans n'importe quel ordre, arrondis comme dans la description des figures */
const traits = (p) => { const q = p.map((a) => a.map((x) => Math.round(x) || 0).join()), s = new Set(); for (let i = 1; i < q.length; i++) s.add([q[i - 1], q[i]].sort().join(' ')); return [...s].sort().join(); };
/** Angle entre les deux traits qui se rejoignent au deuxième sommet */
const angleTraits = ([A, B, D]) => { const u = [A[0] - B[0], A[1] - B[1]], w = [D[0] - B[0], D[1] - B[1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180 / Math.PI; };
const ferme = (e) => e.p.length > 2 && Math.hypot(e.x - e.p[0][0], e.y - e.p[0][1]) < 1e-6 && proche(Math.cos((e.dir - 90) * Math.PI / 180), 1);

module.exports = {
  'Vers où regarde le lutin ?': (q, o) => { const d = o.grab(net(q.statement), /regarde vers (l[ea] \w+) de l'écran/)[1], e = executer(scripts(q.statement)[0], { dir: DIR[d] }); return q.options.map((t) => DIR[t.replace(/^Vers /, '')] === tour(e.dir)); },
  'Où s\'arrête le lutin ?': (q, o) => {
    const s = label(q.statement), [, x, y, d] = o.grab(s, /Départ : \((\d+) ; (\d+)\), le lutin regarde vers (l[ea] \w+)\./), e = executer(scripts(q.statement)[0], { x: 20 * x, y: 20 * y, dir: DIR[d] });
    const L = Object.fromEntries([...s.matchAll(/([a-zé]+) : \((\d+) ; (\d+)\)/g)].map((m) => [m[1], [+m[2], +m[3]]]));
    if (e.p.some((p) => p.some((v) => v < -1e-6 || v > 120 + 1e-6))) erreur('hors du quadrillage');
    return q.options.map((t) => { const P = L[t.match(/[a-zé]+$/)[0]]; return proche(20 * P[0], e.x) && proche(20 * P[1], e.y); });
  },
  'Ce que dit le lutin, dans l\'ordre': (q) => { const e = executer(scripts(q.statement)[0]); return q.options.map((t) => t === e.dit.join(', ')); },
  // chaque bloc proposé est essayé avec trois nombres ; la situation est rejouée personne par personne, tour par tour
  'Écrire un calcul avec des blocs': (q, o) => {
    const s = net(q.statement), n = (re) => o.grab(s, re).slice(1).map(Number); let f;
    if (/manège/.test(s)) { const [a, b] = n(/parc coûte (\d+) €.*ensuite (\d+) €/); f = (x) => { let p = a; for (let i = 0; i < x; i++) p += b; return p; }; } else if (/patinoire/.test(s)) { const [a, b] = n(/paie (\d+) € d'entrée et (\d+) €/); f = (x) => { let p = 0; for (let i = 0; i < x; i++) p += a + b; return p; }; } else if (/rectangle/.test(s)) { const [a] = n(/largeur de (\d+) cm/); f = (x) => x + a + x + a; } else if (/cinéma/.test(s)) { const [a, b] = n(/coûte (\d+) €.*enlève (\d+) €/); f = (x) => { let p = -b; for (let i = 0; i < x; i++) p += a; return p; }; } else { const [a, b] = n(/^(\d+) amis.*ensuite (\d+) €/); f = (x) => x / a + b; }
    return q.options.map((t) => [6, 12, 25].every((x) => proche(calcul(t.replace(/`/g, ''), x), f(x))));
  },
  'Quel dessin obtient-on ?': (q) => {
    const but = traits(executer(scripts(q.statement)[0]).p), T = {};
    for (const m of label(q.statement).matchAll(/Tracé (\d) : ((?:\([^)]*\)(?:, )?)+)/g)) T[m[1]] = traits(couples(m[2]));
    if (Object.keys(T).length !== 4 || new Set(Object.values(T)).size !== 4) erreur('quatre tracés différents attendus');
    return q.options.map((t) => T[t.match(/\d/)[0]] === but);
  },
  'Une ligne en pointillés': (q) => { const e = executer(scripts(q.statement)[0], { stylo: false }); return /tracée par le stylo/.test(net(q.statement)) ? e.encre : e.distance; },
  'Angle de la figure ou angle de rotation': (q) => {
    const s = scripts(q.statement)[0], m = label(q.statement).match(/mesure (\d+) degrés/);
    return m ? cherche(179, (r) => proche(angleTraits(executer(remplace(s, r)).p), +m[1])) : Math.round(angleTraits(executer(s).p));
  },
  'Une frise en créneaux': (q, o) => {
    const s = scripts(q.statement)[0], t = net(q.statement), large = (e) => { const X = e.p.map((p) => p[0]); return Math.max(...X) - Math.min(...X); };
    if (/est-elle large/.test(t)) return Math.round(large(executer(s)));
    if (/longueur totale du trait tracé/.test(t)) return executer(s).encre;
    const W = /frise de (\d+) pas de large/.exec(t), but = W ? +W[1] : +o.grab(t, /tracé mesure (\d+) pas/)[1];
    return cherche(60, (k) => { const e = executer(remplace(s, k)); return proche(W ? large(e) : e.encre, but); });
  },
  'Que peut-on dire de ce tracé ?': (q, o) => {
    const s = scripts(q.statement)[0], e = executer(s), a = +s.join().match(/de (\d+) degrés/)[1];
    return o.multi(q, (p) => {
      const t = net(p), n = +(t.match(/\d+/) || [])[0];
      if (/lutin trace/.test(t)) return e.p.length - 1 === n;
      if (/tracé mesure/.test(t)) return e.encre === n;
      if (/forment un angle/.test(t)) return proche(Math.round(angleTraits(e.p) * 1e6) / 1e6, n);
      if (/se referme\./.test(t)) return ferme(e);
      if (/En tout, le lutin tourne/.test(t)) return e.tourne === n;
      if (/faudrait/.test(t)) return ferme(executer(s.map((l) => l.replace(/répéter \d+ fois/, `répéter ${n} fois`)))) && a * n === 360;
      return erreur('affirmation non lue : ' + t);
    });
  },
  'Défi : l\'étoile qui se referme': (q, o) => {
    const s = scripts(q.statement)[0];
    if (/combien de passages/i.test(q.statement)) { let k = 1; while (!ferme(executer(remplace(s, k)))) if (++k > 200) erreur('jamais refermé'); return k; }
    const [, n, k] = o.grab(net(q.statement), /avec (\d+) traits égaux[\s\S]*il a fait (\d+) tours complets/);
    if (!label(q.statement).includes(`${n} traits`)) erreur('la figure ne correspond pas');
    return cherche(359, (a) => { const e = executer(remplace(s, a)); return e.passages === +n && e.tourne === 360 * k && ferme(e); });
  },
  'Défi : atteindre la cible': (q) => {
    const [D, F] = couples(label(q.statement)), s = scripts(q.statement)[0];
    return cherche(300, (v) => { const e = executer(remplace(s, v), { x: 20 * D[0], y: 20 * D[1] }); return proche(e.x, 20 * F[0]) && proche(e.y, 20 * F[1]) && e.p.every(([x, y]) => x > -1e-6 && x < 240.001 && y > -1e-6 && y < 120.001); });
  },
  'Défi : deux programmes, même résultat': (q) => { const [A, B] = scripts(q.statement), f = (s, x) => executer(s, { reponse: x }).dit[0]; return cherche(300, (x) => f(A, x) === f(B, x)); },
  'Défi : les deux nombres effacés': (q, o) => {
    const l = [...q.statement.matchAll(/\| \$(\d+)\$ \| \$(\d+)\$ \|/g)].map((m) => [+m[1], +m[2]]), x = +o.grab(q.statement, /pour l'entrée \$(\d+)\$/)[1], S = new Set();
    if (l.length !== 2) erreur('tableau non lu');
    const s = scripts(q.statement)[0].join('\n');
    for (let m = 0; m <= 60; m++) for (let p = 0; p <= 100; p++) { const f = (r) => executer(s.replace('?) + ?', `${m}) + ${p}`).split('\n'), { reponse: r }).dit[0]; if (f(l[0][0]) === l[0][1] && f(l[1][0]) === l[1][1]) S.add(f(x)); }
    return S.size === 1 ? [...S][0] : erreur('plusieurs programmes possibles');
  }
};
