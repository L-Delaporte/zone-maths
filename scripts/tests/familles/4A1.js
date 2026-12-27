'use strict';
/**
 * 4A1 : chaque réponse est retrouvée d'après le seul énoncé affiché, en exécutant les scripts qu'il contient.
 * L'interprète lit une instruction par ligne (décalage de quatre espaces) avec les règles de Scratch ; toute écriture inconnue l'arrête.
 */
const erreur = (t) => { throw new Error(t); };

// ---------------------------------------------------------------- expressions
/** « ((n modulo 3) = 0) ou (n > 12) » : valeur, d'après les variables v */
function calcule(texte, v) {
  const tk = texte.replace(/−/g, '-').replace(/×/g, '*').match(/\d+(?:\.\d+)?|[a-zà-ÿ]+|\S/gi) || []; let i = 0;
  const est = (x) => tk[i] === x && ++i > 0;
  const suite = (sous, table) => () => { let a = sous(); while (Object.prototype.hasOwnProperty.call(table, tk[i])) { const f = table[tk[i++]], b = sous(); a = f(a, b); } return a; };
  const atome = () => {
    if (est('non')) return !atome();
    if (est('-')) return -atome();
    if (est('(')) { const a = ou(); return est(')') ? a : erreur('parenthèse : ' + texte); }
    const t = tk[i++] || '';
    return /^\d/.test(t) ? +t : t in v ? v[t] : erreur(`« ${t} » inconnu dans ${texte}`);
  };
  const produit = suite(atome, { '*': (a, b) => a * b, '/': (a, b) => a / b, modulo: (a, b) => ((a % b) + b) % b });
  const somme = suite(produit, { '+': (a, b) => a + b, '-': (a, b) => a - b });
  const compare = suite(somme, { '<': (a, b) => a < b, '>': (a, b) => a > b, '=': (a, b) => a === b });
  const et = suite(compare, { et: (a, b) => a && b });
  const ou = suite(et, { ou: (a, b) => a || b });
  const r = ou(); return i === tk.length ? r : erreur('reste non lu : ' + texte);
}

// ---------------------------------------------------------------- scripts
/** Exécute des lignes ; e = { v: variables, dit: paroles, suivi: états après chaque passage, lutin: robot du labyrinthe ou tracé } */
function executer(lignes, e = {}) {
  Object.assign(e, { v: {}, dit: [], suivi: [], x: 0, y: 0, cap: 0, p: [[0, 0]], ...e });
  const L = lignes.filter((l) => l.trim()).map((l) => [(l.length - l.trimStart().length) / 4, l.trim()]);
  /** Rang de la première ligne qui n'est plus dans le bloc ouvert à la ligne i */
  const fin = (i) => { let j = i + 1; while (j < L.length && L[j][0] > L[i][0]) j++; return j; };
  const joue = (i, z) => {
    while (i < z) {
      const t = L[i][1], f = fin(i); let m;
      if ((m = t.match(/^répéter (\d+) fois$/))) { for (let k = 0; k < +m[1]; k++) { joue(i + 1, f); e.suivi.push({ ...e.v }); } i = f; continue; }
      if ((m = t.match(/^si (.+) alors$/))) {
        const c = m[1] === '(mur devant)' ? e.mur() : calcule(m[1], e.v), sinon = f < z && L[f][1] === 'sinon' && L[f][0] === L[i][0];
        if (c) joue(i + 1, f); else if (sinon) joue(f + 1, fin(f));
        i = sinon ? fin(f) : f; continue;
      }
      if (/^quand /.test(t)) ;
      else if ((m = t.match(/^mettre \[(.+?)\] à (.+)$/))) e.v[m[1]] = calcule(m[2], e.v);
      else if ((m = t.match(/^ajouter (.+) à \[(.+?)\]$/))) e.v[m[2]] += calcule(m[1], e.v);
      else if ((m = t.match(/^dire \[(.+)\]$/))) e.dit.push(m[1]);
      else if ((m = t.match(/^dire (.+)$/))) e.dit.push(calcule(m[1], e.v));
      else if (/^demander /.test(t)) e.v.réponse = e.saisie;
      else if (t === "avancer d'une case") { e.x += Math.round(Math.cos(e.cap)); e.y += Math.round(Math.sin(e.cap)); }
      else if ((m = t.match(/^avancer de (.+) pas$/))) { const d = calcule(m[1], e.v); e.x += d * Math.cos(e.cap); e.y += d * Math.sin(e.cap); e.p.push([e.x, e.y]); }
      else if ((m = t.match(/^tourner à (gauche|droite) de (\d+) degrés$/))) e.cap += (m[1] === 'gauche' ? 1 : -1) * m[2] * Math.PI / 180;
      else erreur('bloc inconnu : ' + t);
      i++;
    }
  };
  joue(0, L.length);
  return e;
}
const scripts = (s) => { const l = [...s.matchAll(/```scratch\n([\s\S]*?)\n```/g)].map((m) => m[1].split('\n')); return l.length ? l : erreur('script absent'); };
/** « si (…) alors dire (…) sinon dire (…) », écrit sur une ligne ; « puis » sépare deux instructions */
const surUneLigne = (s) => s.replace(/`/g, '').split(' puis ').flatMap((x) => { const m = x.match(/^si (.+?) alors dire (.+?)(?: sinon dire (.+))?$/) || erreur('non lu : ' + x); return [`si ${m[1]} alors`, `    dire ${m[2]}`, ...(m[3] ? ['sinon', `    dire ${m[3]}`] : [])]; });
const label = (s) => (s.match(/aria-label="([^"]*)"/) || erreur('figure absente'))[1].replace(/−/g, '-');
/** Organigramme décrit par la figure : fonction de n */
const organigramme = (s) => {
  const [, c, l, a, b] = label(s).match(/plus (grand|petit) que (\d+) \? Si oui : (.+?)\. Si non : (.+?)\. L'/) || erreur('organigramme non lu');
  return (n) => calcule((c === 'grand' ? n > +l : n < +l) ? a : b, { n });
};
const traits = (P) => { const q = P.map((a) => a.map((x) => Math.round(x) || 0).join()); return q.slice(1).map((x, i) => [q[i], x].sort().join(' ')).sort().join('|'); };

module.exports = {
  'Suivre un organigramme': (q) => organigramme(q.statement)(+q.statement.match(/On entre \$n = (\d+)\$/)[1]),
  'Compléter un tableau de suivi': (q) => {
    const B = scripts(q.statement)[0], T = q.statement.split('\n').filter((l) => /^\|/.test(l)).slice(2), i = T.findIndex((l) => l.includes('boxed{?}')), j = T[i].split('|').slice(2, 4).findIndex((c) => c.includes('?'));
    return executer(B.slice(0, i + 1)).v['ab'[j]];
  },
  'Quelles conditions sont vraies ?': (q, o) => { const n = +q.statement.match(/variable \$n\$ vaut \$(\d+)\$/)[1]; return o.multi(q, (t) => calcule(t.replace(/`/g, ''), { n })); },
  'Deux « si » à la suite': (q) => executer(scripts(q.statement)[0]).dit[0],
  'De l\'organigramme au script': (q) => {
    const f = organigramme(q.statement), N = [...Array(121).keys()].map((n) => n - 20);
    return q.options.map((c) => N.every((n) => executer(surUneLigne(c), { v: { n } }).dit[0] === f(n)));
  },
  'Un tracé dont la longueur change': (q) => {
    const but = traits(executer(scripts(q.statement)[0]).p), T = {};
    for (const m of label(q.statement).matchAll(/Tracé (\d) : ((?:\([^)]*\)(?:, )?)+)/g)) T[m[1]] = traits([...m[2].matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((c) => [+c[1], +c[2]]));
    if (new Set(Object.values(T)).size !== 4) erreur('tracés identiques');
    return q.options.map((c) => T[c.match(/\d/)[0]] === but);
  },
  // premier passage dont la condition ou la valeur n'est pas celle d'une exécution complète
  'Un tableau de suivi à vérifier': (q) => {
    const B = scripts(q.statement)[0], e = executer(B), l = +q.statement.match(/\| n > (\d+) \|/)[1], x = calcule(B[0].split(' à ')[1], {});
    const T = [...q.statement.matchAll(/^\| \$(\d)\$ \| (vrai|faux) \| \$(-?\d+)\$ \|$/gm)].map((m) => [m[2] === 'vrai', +m[3]]);
    if (T.length !== 5) erreur('tableau non lu');
    return 1 + T.findIndex(([c, n], i) => n !== e.suivi[i].n || c !== ((i ? e.suivi[i - 1].n : x) > l));
  },
  'Un robot dans un labyrinthe': (q) => {
    const d = label(q.statement), murs = d.match(/Murs : cases ([\d, ]+)\./)[1].split(', ').map(Number), [, c, sens] = d.match(/sur la case (\d+), tourné vers (.+?)\./), ou = (n) => [(n - 1) % 5, -Math.floor((n - 1) / 5)];
    const pris = new Set(murs.map((n) => ou(n).join())), e = { cap: { 'la droite': 0, 'le haut': 1, 'la gauche': 2, 'le bas': 3 }[sens] * Math.PI / 2 };
    [e.x, e.y] = ou(+c);
    e.mur = () => { const x = e.x + Math.round(Math.cos(e.cap)), y = e.y + Math.round(Math.sin(e.cap)); return x < 0 || x > 4 || y > 0 || y < -4 || pris.has([x, y].join()); };
    executer(scripts(q.statement)[0], e);
    return 1 + e.x - 5 * e.y;
  },
  // la règle est relue en français, puis comparée au script pour tous les entiers de 1 à 300
  'Tester un script autour de la limite': (q) => {
    const t = q.statement, B = scripts(t)[0], R = [], n = (re) => { const m = t.match(re); return m && +m[1]; };
    const regle = (v) => {
      if (n(/jusqu'à \$(\d+)\$ ans inclus/)) return v <= n(/jusqu'à \$(\d+)\$/) ? 'Gratuit' : '5 euros';
      if (n(/moins de \$(\d+)\$ ans/)) return v < n(/moins de \$(\d+)\$/) ? 'Gratuit' : '5 euros';
      if (n(/au moins \$(\d+)\$ cm/)) return v >= n(/au moins \$(\d+)\$/) ? 'Tu peux monter' : 'Trop petit';
      if (n(/plus de \$(\d+)\$ cm/)) return v > n(/plus de \$(\d+)\$/) ? 'Tu peux monter' : 'Trop petit';
      if (n(/à partir de \$(\d+)\$ €/)) return v >= n(/à partir de \$(\d+)\$/) ? 'Offerte' : '4 euros';
      if (n(/plus de \$(\d+)\$ €/)) return v > n(/plus de \$(\d+)\$/) ? 'Offerte' : '4 euros';
      return erreur('règle non lue');
    };
    for (let v = 1; v <= 300; v++) if (executer(B, { saisie: v }).dit[0] !== regle(v)) R.push(v);
    return /plus grande?\*\*/.test(t) ? Math.max(...R) : Math.min(...R);
  },
  // tous les entiers de -200 à 500 sont essayés
  'Défi : le plus grand nombre de départ': (q) => { const B = scripts(q.statement)[0], y = +q.statement.match(/Le lutin dit \$(\d+)\$/)[1], R = []; for (let v = -200; v <= 500; v++) if (executer(B, { saisie: v }).dit[0] === y) R.push(v); return Math.max(...R); },
  'Défi : une boucle qui tourne en rond': (q) => executer(scripts(q.statement)[0]).dit[0],
  'Défi : des scripts qui font la même chose': (q, o) => { const dit = (L, n) => executer(L, { v: { n } }).dit.join('|'), B = scripts(q.statement)[0]; return o.multi(q, (t) => { for (let n = -60; n <= 120; n++) if (dit(surUneLigne(t.trim()), n) !== dit(B, n)) return false; return true; }); }
};
