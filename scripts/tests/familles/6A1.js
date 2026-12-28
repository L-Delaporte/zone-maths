'use strict';
/**
 * 6A1 : chaque réponse est retrouvée d'après le seul énoncé affiché.
 * Les programmes affichés sont exécutés instruction par instruction par un petit interprète ; toute écriture inconnue l'arrête.
 */
const erreur = (t) => { throw new Error(t); };
const label = (s, i = 0) => ([...s.matchAll(/aria-label="([^"]*)"/g)][i] || erreur('figure absente'))[1].replace(/&#39;/g, '\'');
const net = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/\*\*|\$/g, '');

/** Déroule un programme « scratch » : liste de toutes les instructions exécutées, dans l'ordre */
function derouler(statement, max = 1e4) {
  const m = statement.match(/```scratch\n([\s\S]*?)\n```/) || erreur('programme absent');
  const l = m[1].split('\n').filter((s) => s.trim()).map((s) => ({ d: (s.length - s.trimStart().length) / 4, t: s.trim() })), fait = [];
  const joue = (i, d) => {
    while (i < l.length && l[i].d >= d && fait.length < max) {
      if (l[i].d !== d) erreur('décalage : ' + l[i].t);
      const b = l[i].t.match(/^répéter (\d+) fois$/);
      if (b) { let fin = i + 1; while (fin < l.length && l[fin].d > d) fin++; for (let k = 0; k < +b[1]; k++) joue(i + 1, d + 1); i = fin; } else { fait.push(l[i].t); i++; }
    }
  };
  joue(0, 0); return fait;
}

const lieu = (s) => ({ x: s.charCodeAt(0) - 64, y: Number(s.slice(1)) }), nom = (p) => String.fromCharCode(64 + p.x) + p.y;
const CAP = { 'le haut': [0, 1], 'la droite': [1, 0], 'le bas': [0, -1], 'la gauche': [-1, 0] };
const FLECHES = { '↑': [0, 1], '→': [1, 0], '↓': [0, -1], '←': [-1, 0] };
/** Robot qui tourne : la direction est un vecteur, un quart de tour à droite envoie (a ; b) sur (b ; -a) */
function robot(depart, cap, instructions) {
  const p = lieu(depart); let [a, b] = CAP[cap] || erreur('direction : ' + cap); const vues = [nom(p)];
  for (const t of instructions) {
    let m;
    if ((m = t.match(/^avancer de (\d+) cases?$/))) for (let i = 0; i < +m[1]; i++) { p.x += a; p.y += b; vues.push(nom(p)); } else if (t === 'tourner à droite') [a, b] = [b, -a]; else if (t === 'tourner à gauche') [a, b] = [-b, a]; else erreur('instruction inconnue : ' + t);
  }
  return { fin: nom(p), vues, cap: Object.keys(CAP).find((k) => CAP[k][0] === a && CAP[k][1] === b) };
}
const pose = (s) => label(s).match(/Le robot est en ([A-H]\d), il regarde vers (l[ea] \w+)/) || erreur('robot absent');
/** Cases traversées par une suite de flèches */
const suivre = (depart, texte) => { const p = lieu(depart), v = [depart]; for (const f of texte.replace(/\s/g, '')) { const [a, b] = FLECHES[f] || erreur('flèche : ' + f); p.x += a; p.y += b; v.push(nom(p)); } return v; };
/** Cases d'une ligne brisée dont on connaît les sommets */
const joindre = (S) => { const v = [S[0]]; for (let i = 1; i < S.length; i++) { const p = lieu(S[i - 1]), q = lieu(S[i]); if (p.x !== q.x && p.y !== q.y) erreur('trait oblique'); while (nom(p) !== S[i]) { p.x += Math.sign(q.x - p.x); p.y += Math.sign(q.y - p.y); v.push(nom(p)); } } return v; };
const cellules = (s) => s.match(/\b[A-H]\d\b/g) || [];
const memes = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const taille = (s) => { const m = label(s).match(/colonnes A à ([A-H]), lignes 1 à (\d)/); return (c) => { const p = lieu(c); return p.x > 0 && p.y > 0 && p.x <= m[1].charCodeAt(0) - 64 && p.y <= +m[2]; }; };

module.exports = {
  'Que fait une seule instruction ?': (q) => {
    const CASES = { 'du milieu': 'B2', 'du haut': 'B3', 'de droite': 'C2', 'du bas': 'B1', 'de gauche': 'A2' };
    const cap = label(q.statement).match(/il regarde vers (l[ea] \w+)/)[1], e = robot('B2', cap, [net(q.statement).match(/« (.*?) »/)[1]]);
    const images = [...label(q.statement, 1).matchAll(/Image (\d) : dans la case (d[ue] ?\w+), il regarde vers (l[ea] \w+)/g)].map((m) => [m[1], CASES[m[2]] || erreur(m[2]), m[3]]);
    if (images.length !== 4) erreur('quatre images attendues');
    return q.options.map((t) => { const im = images.find((x) => `Image ${x[0]}` === t); return im[1] === e.fin && im[2] === e.cap; });
  },
  'Lire un trajet dessiné': (q) => { const v = joindre(cellules(label(q.statement).split('Le trajet part de')[1])); return q.options.map((t) => memes(suivre(v[0], t), v)); },
  'Suivre un rythme': (q) => { const g = net(q.statement).match(/fois (tape|claque)-t-on (.*?) \?/); return derouler(q.statement).filter((t) => t === `${g[1]}r ${g[2]}`).length; },
  'Raccourcir avec une boucle': (q) => { const p = net(q.statement).match(/boucle\.\s+([↑→↓← ]+)/)[1].replace(/ /g, ''); return q.options.map((t) => { const m = t.match(/^répéter (\d+) fois \[ (.*) \]$/); return m[2].replace(/ /g, '').repeat(+m[1]) === p; }); },
  'Suivre un robot qui tourne': (q) => { const [, c, cap] = pose(q.statement), e = robot(c, cap, derouler(q.statement)); if (!e.vues.every(taille(q.statement))) erreur('sort du quadrillage'); return e.fin; },
  'Un collier programmé': (q) => {
    const p = derouler(q.statement).map((t) => t.match(/^enfiler un (\S+)$/)[1]), C = Object.fromEntries([...label(q.statement).matchAll(/Collier (\d) : ([^.]*)\./g)].map((m) => [`Collier ${m[1]}`, m[2].split(', ')]));
    return q.options.map((t) => memes(C[t], p));
  },
  'Prévoir la fin après un seul passage': (q) => {
    const v = joindre(cellules(label(q.statement).split('Le trajet part de')[1])), t = net(q.statement), k = +t.match(/fait (\d+) passages/)[1], a = lieu(v[0]), b = lieu(v[v.length - 1]); let x = 0, y = 0, d = 0;
    for (let i = 0; i < k; i++) { x += b.x - a.x; y += b.y - a.y; d += v.length - 1; }
    return /parcourues/.test(t) ? d : /de colonnes/.test(t) ? Math.abs(x) : /de lignes/.test(t) ? Math.abs(y) : erreur('question');
  },
  'Éviter les obstacles': (q) => { const [a, b, ...murs] = cellules(label(q.statement).split('bas en haut.')[1]), ok = taille(q.statement); return q.options.map((t) => { const v = suivre(a, t); return v[v.length - 1] === b && v.every((c) => ok(c) && !murs.includes(c)); }); },
  "Trouver l'instruction à corriger": (q) => {
    const [, c, cap] = pose(q.statement), voulu = joindre([c, ...cellules(label(q.statement).split('Le trajet voulu')[1])]), prog = [...net(q.statement).matchAll(/^(\d)\. (.*)$/gm)].map((m) => m[2]);
    // on remplace chaque instruction, tour à tour, par toutes les autres : une seule place doit convenir
    const essais = (t) => (/avancer/.test(t) ? Array.from({ length: 9 }, (_, i) => `avancer de ${i + 1} case${i ? 's' : ''}`) : ['tourner à droite', 'tourner à gauche']);
    const bons = prog.map((t, i) => essais(t).some((u) => memes(robot(c, cap, prog.map((x, j) => (j === i ? u : x))).vues, voulu)) && i + 1).filter(Boolean);
    return bons.length === 1 ? bons[0] : erreur('instructions possibles : ' + bons);
  },
  'La durée d\'une guirlande': (q) => {
    let allumee = false; const T = { true: 0, false: 0 }, t = net(q.statement);
    for (const i of derouler(q.statement)) { if (i === 'allumer') allumee = true; else if (i === 'éteindre') allumee = false; else T[allumee] += +i.match(/^attendre (\d+) secondes?$/)[1]; }
    return /en tout \?/.test(t) && /dure/.test(t) ? T.true + T.false : /est-elle allumée/.test(t) ? T.true : /est-elle éteinte/.test(t) ? T.false : erreur('question');
  },
  "Défi : s'arrêter au milieu d'une boucle": (q) => { const t = net(q.statement), N = +t.match(/ (\d+) \w+\. Combien/)[1], c = t.match(/Combien de \w+ (\w+)s a-t-elle/)[1]; return derouler(q.statement).slice(0, N).filter((x) => x.endsWith(' ' + c)).length; },
  'Défi : la ronde du robot': (q) => { const [, c, cap] = pose(q.statement), e = robot(c, cap, derouler(q.statement)); if (!e.vues.every(taille(q.statement))) erreur('sort du quadrillage'); return e.fin; },
  'Défi : la clé, puis la sortie': (q) => {
    // distances par relâchements successifs sur toutes les cases, de proche en proche
    const [a, k, s, ...murs] = cellules(label(q.statement).split('bas en haut.')[1]), ok = taille(q.statement), libres = [];
    for (let x = 1; x < 9; x++) for (let y = 1; y < 9; y++) { const c = nom({ x, y }); if (ok(c) && !murs.includes(c)) libres.push(c); }
    const d = (u, w) => { const D = Object.fromEntries(libres.map((c) => [c, c === u ? 0 : 999])); for (let i = 0; i < libres.length; i++) for (const c of libres) for (const [p, r] of Object.values(FLECHES)) { const z = nom({ x: lieu(c).x + p, y: lieu(c).y + r }); if (z in D) D[c] = Math.min(D[c], D[z] + 1); } return D[w]; };
    return d(a, k) + d(k, s);
  },
  'Défi : le robot grimpeur': (q) => {
    const h = +net(q.statement).match(/pour la première fois \D*(\d+)/)[1]; let y = 0, passage = 0;
    for (const t of derouler(q.statement)) { const m = t.match(/^(monter|descendre) de (\d+) /); if (m[1] === 'monter') { passage++; for (let i = 0; i < +m[2]; i++) if (++y === h) return passage; } else y -= +m[2]; }
    return erreur('jamais atteint');
  }
};
