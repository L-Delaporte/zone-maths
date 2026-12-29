'use strict';
/** 1T6 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const nu = (t) => { const m = String(t).replace(/[$*\s]|\\,|\\%/g, '').replace(/\{,\}/g, '.').replace(',', '.').replace('−', '-'); return m !== '' && !Number.isNaN(Number(m)) ? Number(m) : null; };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
/** Lignes d'un tableau Markdown, sans la ligne de tirets */
const table = (s) => s.split('\n').filter((l) => /^\s*\|/.test(l) && !/^[\s|:-]+$/.test(l) || /^\|( \|)+/.test(l)).map((l) => l.trim().slice(1, -1).split('|').map((c) => c.trim()));
const droite = (s) => { const m = s.replace(/\{,\}/g, '.').match(/y = (-?[\d.]*)x(?: ([+-]) ([\d.]+))?/), a = m[1] === '' ? 1 : m[1] === '-' ? -1 : Number(m[1]), b = m[3] ? Number(m[2] + m[3]) : 0; return (x) => a * x + b; };
const points = (s) => [...s.matchAll(/\((-?[\d,.]+) ; (-?[\d,.]+)\)/g)].map((m) => [nu(m[1]), nu(m[2])]);
const pres = (x, y, e = 1e-6) => Math.abs(x - y) < e;
const net = (x) => Math.round(1e6 * x) / 1e6;
const correl = (P) => { const n = P.length, S = (f) => P.reduce((s, p) => s + f(p), 0), c = n * S((p) => p[0] * p[1]) - S((p) => p[0]) * S((p) => p[1]); return c / Math.sqrt((n * S((p) => p[0] ** 2) - S((p) => p[0]) ** 2) * (n * S((p) => p[1] ** 2) - S((p) => p[1]) ** 2)); };
/** Groupes cités par les phrases -> en-tête du tableau */
const mots = [[/moins de 60 ans/, 'Moins de 60 ans'], [/60 ans ou plus/, '60 ans ou plus'], [/hospitalisés/, 'Hospitalisés'], [/rentrés chez eux/, 'Rentrés chez eux'], [/en CDI/, 'En CDI'], [/en CDD/, 'En CDD'], [/non formés|pas été formés/, 'Non formés'], [/formés/, 'Formés'], [/maisons/, 'Maisons'], [/appartements/, 'Appartements'], [/sans pompe|autre chauffage/, 'Autre'], [/pompe à chaleur/, 'Pompe à chaleur'], [/en ligne/, 'En ligne'], [/en magasin/, 'En magasin'], [/retournées/, 'Retournées'], [/gardées/, 'Gardées'], [/de jour/, 'De jour'], [/de nuit/, 'De nuit'], [/non vaccinés|pas vaccinés/, 'Non vaccinés'], [/vaccinés/, 'Vaccinés']];
const groupe = (t) => (mots.find((m) => m[0].test(t)) || [0, 'Total'])[1];
/** Un mot du constat, un mot de la grandeur qui agit des deux côtés */
const CAUSES = [[/plus de lits/, /patients accueillis/], [/caisses/, /clients/], [/climatisation/, /chaleur/], [/moustiques/, /saison/], [/grues/, /taille/], [/électricité/, /horaires/], [/pneus et|usent le plus de pneus/, /visites/], [/tracteurs/, /surface/], [/bouchons/, /spectateurs/], [/vidanges/, /kilomètres/], [/draps/, /clients/], [/impriment/, /salariés/], [/gilets/, /longueur/], [/médicaments/, /âge/], [/pare-brise/, /froid/], [/farine/, /commandes/], [/signalements/, /vues/], [/palettes/, /production/], [/kimonos/, /années/], [/sel\./, /gel/], [/guirlandes/, /fin de l'année/], [/radiateurs/, /surface/], [/films/, /durée/], [/facteur/, /habitants/], [/fichiers/, /ancienneté/], [/mouchoirs/, /grippe/], [/trouble/, /pluies/], [/éolien/, /vent/], [/panneaux/, /ensoleillement/], [/couches/, /enfants présents/], [/stylos/, /exercices faits/], [/fumier/, /vaches/], [/téléviseurs/, /richesse/], [/réunions/, /taille/], [/popcorn/, /places occupées/], [/distributeurs/, /passants/], [/tomates/, /printemps/], [/cartons/, /temps/], [/étoiles/, /achats/], [/siestes/, /âge/], [/calculatrices/, /élèves/], [/ascenseur/, /personnes/]];

module.exports = {
  'Un ajustement affine convient-il ?': (q) => {
    const P = points(label(q).split('Points : ')[1]), r = correl(P), m = (P[0][0] + P[P.length - 1][0]) / 2, c = correl(P.map((p) => [(p[0] - m) ** 2, p[1]]));
    if (Math.abs(r) > 0.4 && Math.abs(r) < 0.93) throw new Error('nuage ambigu');
    const k = r > 0.9 ? /qui monte/ : r < -0.9 ? /qui descend/ : Math.abs(c) > 0.85 ? /une courbe/ : /pas de tendance/;
    return q.options.map((o) => k.test(o));
  },
  // une interpolation a des relevés des deux côtés
  'Repérer les interpolations': (q, o) => { const X = table(q.statement)[0].slice(1).map(nu); return o.multi(q, (t) => { const v = nu(t.match(/\$([^$]+)\$/)[1]); return X.some((x) => x < v) && X.some((x) => x > v); }); },
  'Compléter une phrase avec un pourcentage': (q) => {
    const [h, ...L] = table(q.statement), T = {}, [, a, b] = q.statement.match(/« … % des (.*?) ((?:ont|ont été|n'ont|sont|ne sont|travaillent) .*?)\. »/);
    L.forEach((l) => l.slice(1).forEach((c, i) => { T[`${l[0]}|${h[i + 1]}`] = T[`${h[i + 1]}|${l[0]}`] = nu(c); }));
    const A = groupe(a), B = groupe(b); return net(100 * T[`${A}|${B}`] / T[`${A}|Total`]);
  },
  // on essaie tous les effectifs jusqu'à respecter les trois phrases
  'Compléter un tableau croisé avec des fréquences': (q) => {
    const s = q.statement, N = nu(s.match(/porte sur \$([^$]+)\$/)[1]), [p, c] = [...s.matchAll(/\$(\d+)\\,\\%\$/g)].map((m) => +m[1]), t = nu(s.match(/En tout, \$([^$]+)\$/)[1]), col = table(s)[2].slice(1).findIndex((v) => /x/.test(v)), S = [];
    for (let A = 0; A <= N; A++) if (100 * A === p * N) for (let a = 0; a <= A; a++) if (100 * a === c * A) S.push(col ? N - A - t + a : t - a);
    if (S.length !== 1 || table(s)[2][col + 1] !== '$x$') throw new Error('tableau');
    return S[0];
  },
  'Corrélation : la grandeur cachée': (q) => { const k = CAUSES.filter((c) => c[0].test(q.statement)); if (k.length !== 1) throw new Error(`constat reconnu ${k.length} fois`); return q.options.map((o) => k[0][1].test(o.toLowerCase())); },
  // on parcourt les mesures possibles de demi en demi
  "Lire une mesure avec une droite d'étalonnage": (q) => { const f = droite(q.statement), y = nu(q.statement.match(/on lit \$y = ([^$]+)\$/)[1]), [, u, v] = q.statement.match(/de \$x = (\d+)\$ à \$x = (\d+)\$/).map(Number); for (let x = u; x <= v; x += 0.5) if (pres(f(x), y)) return x; throw new Error('hors du domaine'); },
  "Contrôler la prévision d'un élève": (q) => {
    const s = q.statement, f = droite(s), [, d, e] = s.match(/de (\d{4}) à (\d{4})\./).map(Number), an = +s.match(/cherche \$y\$ en (\d{4})/)[1], r = +s.match(/rang est \$x = (\d+)\$/)[1], v = nu(s.match(/= ([^=$]+)\$\. »/)[1]);
    let rang = 1; for (let k = d; k < an; k++) rang++;
    if (an <= e && an !== +s.match(/relevé de (\d{4}) manque/)[1]) throw new Error('année déjà relevée');
    const k = r !== rang ? /^Le rang de l'année est faux/ : !pres(f(r), v) ? /mal calculée/ : an > e ? /hors de la période/ : /^Tout est juste/;
    return q.options.map((o) => k.test(o));
  },
  // formule des moindres carrés, avec toutes les sommes
  'Reconnaître la droite de la calculatrice': (q) => {
    const [X, Y] = table(q.statement).map((l) => l.slice(1).map(nu)), n = X.length, S = (f) => X.reduce((s, x, i) => s + f(x, Y[i]), 0), a = (n * S((x, y) => x * y) - S((x) => x) * S((x, y) => y)) / (n * S((x) => x * x) - S((x) => x) ** 2), b = (S((x, y) => y) - a * S((x) => x)) / n;
    return q.options.map((o) => { const f = droite(o); return pres(f(0), b) && pres(f(1) - f(0), a); });
  },
  // le programme est exécuté ligne par ligne
  'Programme Python : des écarts à une droite': (q) => {
    const s = q.statement, l = (n) => s.match(new RegExp(`${n} = \\[([^\\]]+)\\]`))[1].split(',').map(Number), [X, Y] = [l('X'), l('Y')], [, a, b] = s.match(/\((\d+)\*X\[i\] \+ (\d+)\)/).map(Number);
    let r = 0; for (let i = 0; i < 4; i++) { const e = Y[i] - (a * X[i] + b); if (/s = s \+ e\*\*2/.test(s)) r += e * e; else if (/s = s \+ 1/.test(s)) { if (/if e (>|&gt;) 0:/.test(s) && e > 0) r++; } else if (/s = abs\(e\)/.test(s)) { if (Math.abs(e) > r) r = Math.abs(e); } else throw new Error('programme inconnu'); }
    return r;
  },
  'Économies après des travaux': (q) => { const f = droite(q.statement), P = points(label(q).split('En abscisse')[0]), T = table(q.statement).map((l) => l.slice(1).map(nu)); if (P.length !== 3 || P.some((p, i) => p[0] !== T[0][i] || p[1] !== T[1][i] || p[1] >= f(p[0]))) throw new Error('figure'); return net(P.reduce((s, p) => s + f(p[0]) - p[1], 0)); },
  // on essaie tous les prix de dix centimes en dix centimes
  'Le prix qui donne la meilleure recette': (q) => { const s = q.statement, [gx, gy] = points(s)[0], a = nu(s.match(/directeur \$([^$]+)\$/)[1]), [, u, v] = s.match(/de \$(\d+)\$ € à \$(\d+)\$ €/).map(Number); let p = 0, m = -1; for (let k = 10 * u; k <= 10 * v; k++) { const R = k / 10 * (gy + a * (k / 10 - gx)); if (R > m + 1e-9) { m = R; p = k / 10; } } return p; },
  // on déplace la droite et on garde la plus petite somme
  'La plus petite somme de carrés': (q) => { const [X, Y] = table(q.statement).map((l) => l.slice(1).map(nu)), a = +q.statement.match(/directeur \$(\d+)\$/)[1]; let m = Infinity; for (let b = -20; b <= 40; b += 0.25) m = Math.min(m, X.reduce((s, x, i) => s + (Y[i] - a * x - b) ** 2, 0)); return m; },
  // calcul avec des probabilités, sans les effectifs
  'Que valent les alertes ?': (q) => { const [p, d, f] = [...q.statement.matchAll(/\$(\d+)\\,\\%\$/g)].map((m) => +m[1] / 100); return Math.round(100 * p * d / (p * d + (1 - p) * f)); }
};
