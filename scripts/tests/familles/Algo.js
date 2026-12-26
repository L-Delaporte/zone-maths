'use strict';
/**
 * Algo : chaque réponse est retrouvée d'après le seul énoncé affiché, en exécutant les scripts qu'il contient.
 * L'interprète ci-dessous lit les blocs Scratch du chapitre (une instruction par ligne, décalage de quatre espaces) avec les règles de Scratch :
 * condition d'arrêt testée avant chaque passage, variable absente égale à 0, direction 90 vers la droite, stylo relevé au départ. Toute écriture inconnue l'arrête.
 */

const erreur = (t) => { throw new Error(t); };

// ---------------------------------------------------------------- expressions
/** « (x + 3) * 2 », « (n modulo 2) = 0 », « non (a < 12) » : fonction des variables */
function expression(texte) {
  const tk = texte.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').match(/\d+(?:\.\d+)?|[a-zà-ÿA-Z]+|[-+*/()<>=]|\S/g) || []; let i = 0;
  const est = (x) => tk[i] === x && (i++, true);
  const ou = () => { let a = et(); while (est('ou')) { const f = a, g = et(); a = (v) => f(v) || g(v); } return a; };
  const et = () => { let a = non(); while (est('et')) { const f = a, g = non(); a = (v) => f(v) && g(v); } return a; };
  const non = () => { if (est('non')) { const f = non(); return (v) => !f(v); } return compare(); };
  const compare = () => { const f = somme(), s = tk[i]; if (!/^[<>=]$/.test(s || '')) return f; i++; const g = somme(); return { '<': (v) => f(v) < g(v), '>': (v) => f(v) > g(v), '=': (v) => f(v) === g(v) }[s]; };
  const suite = (plus, ops) => () => { let a = plus(); while (ops[tk[i]]) { const op = ops[tk[i++]], f = a, g = plus(); a = (v) => op(f(v), g(v)); } return a; };
  const facteur = () => {
    if (est('-')) { const f = facteur(); return (v) => -f(v); }
    if (est('(')) { const f = ou(); if (!est(')')) erreur('parenthèse : ' + texte); return f; }
    const t = tk[i++];
    if (/^\d/.test(t || '')) return () => Number(t);
    if (/^[a-zà-ÿA-Z]+$/.test(t || '')) return (v) => (t in v ? v[t] : 0);
    return erreur('expression non lue : ' + texte);
  };
  const produit = suite(facteur, { '*': (x, y) => x * y, '/': (x, y) => x / y, modulo: (x, y) => x - y * Math.floor(x / y) });
  const somme = suite(produit, { '+': (x, y) => x + y, '-': (x, y) => x - y });
  const f = ou(); if (i !== tk.length) erreur('expression non lue : ' + texte); return f;
}

// ---------------------------------------------------------------- scripts
/** Lignes en arbre : [{ t: texte, corps: […], sinon: […] }] */
function arbre(lignes) {
  const l = lignes.filter((x) => x.trim()).map((x) => ({ d: (x.length - x.trimStart().length) / 4, t: x.trim() }));
  const bloc = (i, d) => {
    const out = [];
    while (i < l.length && l[i].d >= d) {
      if (l[i].d !== d) erreur('décalage : ' + l[i].t);
      const { t } = l[i++]; let corps, sinon;
      if (/^(?:répéter|si )/.test(t)) { [corps, i] = bloc(i, d + 1); if (i < l.length && l[i].d === d && l[i].t === 'sinon') [sinon, i] = bloc(i + 1, d + 1); if (!corps.length) erreur('corps vide : ' + t); }
      out.push({ t, corps, sinon });
    }
    return [out, i];
  };
  return bloc(0, 0)[0];
}
/** Exécute un script : { v: variables, dit: ce que dit le lutin, p: sommets du trajet, encre: traits faits stylo posé, x, y, dir, n: passages dans les boucles } ;
 * depart.saisies : réponses données aux questions ; mes : blocs personnalisés { nom: [paramètre, corps] } */
function executer(lignes, depart = {}, mes = {}) {
  const e = Object.assign({ v: {}, dit: [], x: 0, y: 0, dir: 90, n: 0, stylo: false, encre: [] }, depart); e.p = [[e.x, e.y]]; let pas = 0;
  const val = (s) => expression(s)(e.v);
  const joue = (l) => {
    for (const { t, corps, sinon } of l) {
      if (++pas > 20000) erreur('boucle sans fin');
      let m;
      if (/^(?:quand|effacer tout|attendre \(1\) seconde$)/.test(t)) continue;
      if (/^stylo en position d'écriture$/.test(t)) { e.stylo = true; continue; }
      if (t === 'relever le stylo') { e.stylo = false; continue; }
      if (/^demander /.test(t)) { if (e.saisies) e.v['réponse'] = e.saisies.length ? e.saisies.shift() : erreur('trop de questions'); continue; }
      if ((m = t.match(/^avancer de (.+) pas$/))) { const d = val(m[1]), a = (90 - e.dir) * Math.PI / 180; const x = e.x, y = e.y; e.x += d * Math.cos(a); e.y += d * Math.sin(a); e.p.push([e.x, e.y]); if (e.stylo) e.encre.push([x, y, e.x, e.y].map(Math.round)); } else if ((m = t.match(/^tourner à (gauche|droite) de (.+) degrés$/))) e.dir += (m[1] === 'droite' ? 1 : -1) * val(m[2]);
      else if ((m = t.match(/^s'orienter à (.+)$/))) e.dir = val(m[1]);
      else if ((m = t.match(/^aller à x ?: (.+) y ?: (.+)$/))) { e.x = val(m[1]); e.y = val(m[2]); e.p = [[e.x, e.y]]; } else if ((m = t.match(/^ajouter (.+) à x$/))) e.x += val(m[1]);
      else if ((m = t.match(/^mettre \[(.+?)\] à (.+)$/))) e.v[m[1]] = val(m[2]);
      else if ((m = t.match(/^ajouter (.+) à \[(.+?)\]$/))) e.v[m[2]] = (e.v[m[2]] || 0) + val(m[1]);
      else if ((m = t.match(/^dire (.+)$/))) e.dit.push(/^\[.*\]$/.test(m[1]) ? m[1].slice(1, -1) : val(m[1]));
      else if ((m = t.match(/^répéter (.+) fois$/))) { for (let k = val(m[1]); k > 0; k--) { e.n++; joue(corps); } } else if ((m = t.match(/^répéter jusqu'à ce que (.+)$/))) { while (!val(m[1])) { e.n++; joue(corps); } } else if ((m = t.match(/^si (.+) alors$/))) joue(val(m[1]) ? corps : sinon || []);
      else if ((m = t.match(/^([a-zà-ÿ]+)(?: (.+))?$/)) && mes[m[1]]) { const [c, suite] = mes[m[1]], avant = e.v[c]; if (c) e.v[c] = val(m[2]); joue(suite); if (c) e.v[c] = avant; } else erreur('bloc inconnu : ' + t);
    }
  };
  joue(arbre(lignes));
  return e;
}
/** Scripts affichés dans un énoncé, en listes de lignes */
const scripts = (s) => { const l = [...s.matchAll(/```scratch\n([\s\S]*?)\n```/g)].map((m) => m[1].split('\n')); return l.length ? l : erreur('script absent'); };

// ---------------------------------------------------------------- lecture de l'énoncé
const label = (s) => (s.match(/aria-label="([^"]*)"/) || erreur('figure absente'))[1].replace(/−/g, '-');
const couples = (s) => [...s.replace(/−/g, '-').replace(/\\,/g, '').matchAll(/\((-?\d+) ?; ?(-?\d+)\)/g)].map((m) => [+m[1], +m[2]]);
/** Traits d'un tracé, dans n'importe quel ordre ; les sommets sont arrondis comme dans la description des figures */
const traits = (p) => { const q = p.map((a) => a.map((x) => Math.round(x) || 0).join()), s = new Set(); for (let i = 1; i < q.length; i++) s.add([q[i - 1], q[i]].sort().join(' ')); return [...s].sort().join(); };
const net = (s) => s.replace(/\*\*/g, '');

module.exports = {
  // le script est exécuté ; son tracé est comparé aux quatre tracés décrits
  'Quel tracé pour ce script ?': (q) => {
    const but = traits(executer(scripts(q.statement)[0]).p), T = {};
    for (const m of label(q.statement).matchAll(/Tracé (\d) : ((?:\([^)]*\)(?:, )?)+)/g)) T[m[1]] = traits(couples(m[2]));
    if (Object.keys(T).length !== 4 || new Set(Object.values(T)).size !== 4) erreur('quatre tracés différents attendus');
    return q.options.map((t) => T[t.match(/\d/)[0]] === but);
  },
  'Où arrive le lutin ?': (q, o) => {
    const [P] = couples(q.statement), dir = +o.grab(q.statement, /orienté à \$(-?\d+)\$/)[1], [D] = couples(label(q.statement));
    if (String(P) !== String(D)) erreur('la figure ne montre pas le point de départ');
    if ({ 90: 'droite', 0: 'haut', 180: 'bas', '-90': 'gauche' }[dir] !== o.grab(q.statement, /c'est-à-dire vers (?:la |le )?(\w+)\./)[1]) erreur('direction');
    const e = executer(scripts(q.statement)[0], { x: P[0], y: P[1], dir }); return `(${Math.round(e.x)};${Math.round(e.y)})`;
  },
  // le bloc de chaque choix est exécuté sur trois valeurs de départ ; la phrase dit ce qu'on doit trouver
  'Quel bloc pour cette phrase ?': (q, o) => {
    const s = net(q.statement), v = o.grab(s, /La variable « (.+?) »|la variable « (.+?) »/), nom = v[1] || v[2], n = +(s.match(/\$(\d+)\$/) || [])[1];
    const regle = [[/gagne|l'augmente|quittent/, (x) => x + n], [/perd|baisse|se garent/, (x) => x - n], [/commence|règle/, () => n], [/doublé/, (x) => 2 * x], [/triplé/, (x) => 3 * x], [/divisé/, (x) => x / n]].filter(([re]) => re.test(s));
    if (regle.length !== 1) erreur('phrase non lue');
    const bloc = (t) => t.replace(new RegExp(`^mettre ${nom} à `), `mettre [${nom}] à `).replace(new RegExp(` à ${nom}$`), ` à [${nom}]`);
    return q.options.map((t) => [20, 37, 60].every((x) => executer([bloc(t)], { v: { [nom]: x } }).v[nom] === regle[0][1](x)));
  },
  // le script est exécuté avec 0, 1 et 2, puis 7 pour vérifier que le résultat est bien m x + p
  'Traduire un script par une expression': (q) => {
    const f = (x) => executer(scripts(q.statement)[0], { saisies: [x] }).dit[0], p = f(0), m = f(1) - p; if (f(2) !== 2 * m + p || f(7) !== 7 * m + p) erreur('pas affine');
    return `${m}x${p < 0 ? '-' : '+'}${Math.abs(p)}`;
  },
  // chaque condition proposée est comparée à la règle de l'énoncé pour toutes les valeurs entières de 0 à 400
  'Quelle condition écrire ?': (q, o) => {
    const s = net(q.statement).replace(/\$/g, ''), v = o.grab(s, /La variable « (.) »/)[1]; let m, regle;
    if ((m = s.match(/jeunes de (\d+) à (\d+) ans, \1 ans et \2 ans compris/))) regle = (x) => x >= +m[1] && x <= +m[2];
    else if ((m = s.match(/moins de (\d+) ans et pour les plus de (\d+) ans/))) regle = (x) => x < +m[1] || x > +m[2];
    else if ((m = s.match(/rester entre (\d+) et (\d+) degrés/))) regle = (x) => x < +m[1] || x > +m[2];
    else if ((m = s.match(/(?:au moins|à partir de) (\d+) /))) regle = (x) => x >= +m[1];
    else if ((m = s.match(/(?:boîtes de|pages de|équipes de) (\d+)\./))) regle = (x) => Number.isInteger(x / +m[1]); else erreur('règle non lue');
    return q.options.map((t) => { const f = expression(t.replace(/`/g, '')); return Array.from({ length: 401 }, (_, x) => x).every((x) => f({ [v]: x }) === regle(x)); });
  },
  // toutes les valeurs entières de 1 à 359 sont essayées à la place de « ? » : une seule donne la figure décrite
  'Compléter le script d\'un tracé': (q) => {
    const d = label(q.statement), s = scripts(q.statement)[0], n = +(d.match(/(?:Escalier|Frise|Étoile) de (\d+)/) || [])[1], tot = +(d.match(/totale : (\d+) pas/) || [])[1];
    const bon = (e) => {
      const X = e.p.map((a) => a[0]), Y = e.p.map((a) => a[1]), etendue = (l) => Math.max(...l) - Math.min(...l), proche = (a, b) => Math.abs(a - b) < 1e-6;
      if (/Escalier|Frise/.test(d)) return e.n === n && proche(/Largeur/.test(d) ? etendue(X) : etendue(Y), tot);
      if (/Parallélogramme/.test(d)) { const [A, B, C2] = e.p, u = [A[0] - B[0], A[1] - B[1]], w = [C2[0] - B[0], C2[1] - B[1]], c = (u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w); return proche(e.x, 0) && proche(e.y, 0) && proche(Math.acos(c) * 180 / Math.PI, +d.match(/mesure (\d+) degrés/)[1]); }
      return e.n === n && proche(Math.abs(e.dir - 90), 360) && new Set(e.p.map((a) => a.map(Math.round).join())).size === n + 1; // un seul tour, n branches et le centre
    };
    const l = Array.from({ length: 359 }, (_, i) => i + 1).filter((x) => bon(executer(s.map((t) => t.replace('(?)', String(x)))))); if (l.length !== 1) erreur('valeurs possibles : ' + l.join()); return l[0];
  },
  // tous les ordres sont exécutés, avec des variables qui contiennent déjà 37 : un seul fait ce que demande l'énoncé
  'Remettre un script dans l\'ordre': (q) => {
    const s = q.statement, blocs = [...s.matchAll(/\*\*([A-F])\.\*\* `([^`]+)`/g)].map((m) => [m[1], m[2].replace(/····/g, '    ').replace(/demander (une? \w+) et attendre/, 'demander [$1] et attendre').replace(/mettre (\w) à (.+)$/, 'mettre [$1] à ($2)').replace(/ajouter (\S+) à (\w)$/, 'ajouter ($1) à [$2]').replace(/dire (.+)$/, 'dire ($1)')]);
    const t = s.replace(/\$/g, ''), joue = (l, saisies) => executer(l, { saisies, v: { n: 37, s: 37, r: 37 } }); let m, bon;
    if ((m = t.match(/dit (le double|le triple|le quadruple) de la somme du nombre choisi et de (\d+)/)) || (m = t.match(/dit (le double|le triple|le quadruple) du nombre choisi, augmenté de (\d+)/))) {
      const k = { 'le double': 2, 'le triple': 3, 'le quadruple': 4 }[m[1]], a = +m[2], f = /la somme/.test(m[0]) ? (x) => k * (x + a) : (x) => k * x + a; bon = (l) => [1, 4, 10].every((x) => String(joue(l, [x]).dit) === String([f(x)]));
    } else if ((m = t.match(/les dix premiers multiples de (\d+)/))) bon = (l) => String(joue(l).dit) === String(Array.from({ length: 10 }, (_, i) => (i + 1) * m[1]));
    else if ((m = t.match(/(\d+) tirets de (\d+) pas, séparés par des espaces de (\d+) pas/))) bon = (l) => String(joue(l).encre) === String(Array.from({ length: +m[1] }, (_, i) => [i * (+m[2] + +m[3]), 0, i * (+m[2] + +m[3]) + +m[2], 0]));
    else if ((m = t.match(/demande (\d+) notes/))) { const N = [12, 7, 15, 9, 18, 4, 11, 16].slice(0, +m[1]); bon = (l) => { const e = joue(l, N.slice()); return e.dit.length === 1 && Math.abs(e.dit[0] - N.reduce((a, b) => a + b) / N.length) < 1e-9; }; } else erreur('but non lu');
    const ordres = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => ordres([...l.slice(0, i), ...l.slice(i + 1)]).map((r) => [x, ...r]))), justes = ordres(blocs).filter((l) => { try { return bon(l.map((x) => x[1])); } catch (e) { return false; } });
    if (justes.length !== 1) erreur(justes.length + ' ordres possibles'); return justes[0].map((x) => x[0]).join('');
  },
  // le bloc est inséré à chaque place proposée, les variables contenant 37 au départ : le lutin doit dire une fois le total recalculé d'après le texte
  'Où placer ce bloc ?': (q, o) => {
    const s = net(q.statement).replace(/\$/g, ''), [script, [bloc]] = scripts(q.statement), b = script.findIndex((l) => /^répéter/.test(l)), fin = script.findIndex((l, i) => i > b && !/^ {4}/.test(l)), F = fin < 0 ? script.length : fin;
    const [, a, r] = o.grab(s, /(?:court|met|lit) (\d+) .*?, puis chaque \w+ (\d+) .*? de plus/), k = +o.grab(s, /total après (\d+)/)[1]; let but = 0; for (let i = 0; i < k; i++) but += +a + i * r;
    const place = { 'juste avant la boucle': [b, ''], 'dans la boucle, au début': [b + 1, '    '], 'dans la boucle, à la fin': [F, '    '], 'juste après la boucle': [F, ''] };
    return q.options.map((t) => { const [i, d] = place[t], l = script.slice(); l.splice(i, 0, d + bloc); return String(executer(l, { v: { d: 37, t: 37 } }).dit) === String([but]); });
  },
  // chaque modification proposée est faite sur le script, et son tracé comparé au tracé voulu ; le tracé montré est bien celui du script
  'Corriger un script d\'après son tracé': (q, o) => {
    const [l] = scripts(q.statement), d = label(q.statement), voulu = traits(couples(o.grab(d, /Tracé voulu : (.*?)\. Tracé/)[1])), obtenu = traits(couples(o.grab(d, /Tracé obtenu : (.*)/)[1]));
    if (traits(executer(l).p) !== obtenu || obtenu === voulu) erreur('tracé montré');
    return q.options.map((x) => x.replace(/\u00a0/g, ' ')).map((t) => {
      let m, n = l.slice(); const tourne = n.findIndex((x) => /tourner/.test(x)), boucle = n.findIndex((x) => /^répéter/.test(x));
      if ((m = t.match(/^remplacer (\d+) (degrés|fois|pas) par (\d+) \2$/))) { const a = `${m[1]} ${m[2]}`; if (n.filter((x) => x.includes(a)).length !== 1) erreur('remplacement ambigu : ' + t); n = n.map((x) => x.replace(a, `${m[3]} ${m[2]}`)); } else if (/^placer le bloc « tourner » dans la boucle$/.test(t)) n = [...n.slice(0, tourne), '    ' + n[tourne]];
      else if (/^placer le bloc « tourner » avant la boucle$/.test(t)) { const [x] = n.splice(tourne, 1); n.splice(boucle, 0, x); } else if ((m = t.match(/^échanger (\d+) pas et (\d+) pas$/))) n = n.map((x) => x.replace(/(\d+) pas/, (z, v) => `${v === m[1] ? m[2] : m[1]} pas`));
      else if ((m = t.match(/^remplacer (les deux|le premier|le deuxième) « à gauche » par « à droite »$/))) { let i = 0; n = n.map((x) => (/à gauche/.test(x) && (i++, m[1] === 'les deux' || (m[1] === 'le premier') === (i === 1)) ? x.replace('à gauche', 'à droite') : x)); } else erreur('modification non lue : ' + t);
      return traits(executer(n).p) === voulu;
    });
  },
  'Une frise avec un bloc personnalisé': (q, o) => {
    const [def, l] = scripts(q.statement), [, nom, c] = o.grab(def[0], /^définir (\S+) \((.)\)$/), e = executer(l, {}, { [nom]: [c, arbre(def.slice(1))] });
    if (/vers la droite entre/.test(net(q.statement))) return Math.round(e.x);
    return Math.round(e.p.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - e.p[i][0], p[1] - e.p[i][1]), 0));
  },
  'Que peut-on dire de ce script ?': (q, o) => {
    const [l] = scripts(q.statement), f = (x) => executer(l, { saisies: [x] }).dit[0], si = l.findIndex((x) => /^si /.test(x)), e = si < 0 && executer(l), fois = (n) => executer([l[0].replace(/\d+/, n), ...l.slice(1)]);
    return o.multi(q, (texte) => {
      const t = texte.replace(/[$]|\^\\circ/g, ''); let m;
      if ((m = t.match(/^Si on saisit (\d+), le lutin dit (-?\d+)\.$/))) return f(+m[1]) === +m[2];
      if ((m = t.match(/^Si on saisit (\d+), le bloc placé dans le « si » (n'est pas|est) exécuté\.$/))) return (f(+m[1]) !== executer(l.slice(0, si).concat(l.slice(si + 2)), { saisies: [+m[1]] }).dit[0]) === (m[2] === 'est');
      if (/^Deux nombres différents peuvent donner le même résultat\.$/.test(t)) { const v = Array.from({ length: 120 }, (_, x) => f(x + 1)); return new Set(v).size < v.length; }
      if (/^À la fin, le lutin est revenu à son point de départ\.$/.test(t)) return Math.hypot(e.x, e.y) < 1e-6;
      if ((m = t.match(/^Le lutin parcourt (\d+) pas en tout\.$/))) return Math.abs(e.p.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - e.p[i][0], p[1] - e.p[i][1]), 0) - m[1]) < 1e-6;
      if ((m = t.match(/^Deux côtés qui se suivent forment un angle de (\d+)\.$/))) { const [A, B, D] = e.p, u = [A[0] - B[0], A[1] - B[1]], w = [D[0] - B[0], D[1] - B[1]]; return Math.abs(Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180 / Math.PI - m[1]) < 1e-6; }
      if ((m = t.match(/^Il faut (\d+) passages pour que le tracé se referme\.$/))) { let k = 1; while (k < 99 && Math.hypot(fois(k).x, fois(k).y) > 1e-6) k++; return k === +m[1]; } // premier retour au départ
      return erreur('proposition non lue : ' + t);
    });
  },
  // tous les nombres de -400 à 400 sont essayés à la place de « ? », chacun avec dix nombres saisis : un seul tient la promesse
  'Défi : le tour de magie': (q, o) => {
    const [l] = scripts(q.statement), p = o.grab(q.statement, /Je dirai toujours (.*?)(?:, quel que soit le nombre (?:non nul )?saisi)?\. »/)[1], n = p.match(/^\$(\d+)\$$/), k = { 'le nombre saisi': 1, 'le double du nombre saisi': 2, 'le triple du nombre saisi': 3, 'le quadruple du nombre saisi': 4, 'le nombre saisi multiplié par cinq': 5, 'le nombre saisi multiplié par six': 6 }[p];
    if (!n && !k) erreur('promesse non lue');
    const bon = (x) => [-3, 1, 2, 3, 4, 7, 10, 13, 25, 40, 100].every((s) => Math.abs(executer(l.map((t) => t.replace('?', String(x))), { saisies: [s] }).dit[0] - (n ? +n[1] : k * s)) < 1e-9);
    const r = Array.from({ length: 801 }, (_, i) => i - 400).filter(bon); if (r.length !== 1) erreur('valeurs possibles : ' + r.join()); return r[0];
  },
  'Défi : la longueur d\'une spirale': (q) => { const e = executer(scripts(q.statement)[0]); if (e.n !== +label(q.statement).match(/(\d+) segments/)[1]) erreur('segments'); return Math.round(e.p.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - e.p[i][0], p[1] - e.p[i][1]), 0)); },
  // les deux scripts sont exécutés seconde par seconde jusqu'à ce que les abscisses soient égales
  'Défi : deux lutins à la rencontre': (q) => {
    const [a, b] = scripts(q.statement).map((l) => (n) => executer(l.map((t) => t.replace('indéfiniment', `${n} fois`))).x), d = label(q.statement).match(/part de (-?\d+) .*part de (-?\d+) /); if (a(0) !== +d[1] || b(0) !== +d[2]) erreur('figure');
    for (let t = 1; t < 200; t++) { if (a(t) === b(t)) return /secondes le chat/.test(q.statement) ? t : a(t); if ((a(t) - b(t)) * (a(0) - b(0)) < 0) erreur('ils se croisent entre deux secondes'); } return erreur('pas de rencontre');
  },
  // tous les numéros sont codés
  'Défi : décoder un message': (q, o) => { const [l] = scripts(q.statement), c = +o.grab(q.statement, /Le lutin dit \$(\d+)\$/)[1], r = Array.from({ length: 26 }, (_, i) => i).filter((x) => executer(l, { saisies: [x] }).dit[0] === c); if (r.length !== 1) erreur('numéros possibles : ' + r.join()); return r[0]; },
  'Quand la boucle s\'arrête-t-elle ?': (q) => { const e = executer(scripts(q.statement)[0]); return /Combien de fois/.test(q.statement) ? e.n : e.dit[0]; }
};
