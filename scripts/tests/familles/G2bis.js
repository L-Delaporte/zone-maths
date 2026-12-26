'use strict';
/** G2bis : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et description de la figure), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const nombre = (s) => Number(String(s).replace(/\\,|\u202f/g, '').replace(/\{,\}|,/g, '.'));
const OUTIL = { P: 'Le théorème de Pythagore', RP: 'La réciproque du théorème de Pythagore', T: 'Le théorème de Thalès', RT: 'La réciproque du théorème de Thalès', TR: 'La trigonométrie (cosinus, sinus ou tangente)' };
/** Seul entier de 1 à 400 qui convient */
const seul = (ok) => { const l = []; for (let x = 1; x <= 400; x++) if (ok(x)) l.push(x); if (l.length !== 1) throw new Error(`${l.length} solutions entières`); return l[0]; };
/** « A : texte ; B : texte. » donne { A: 'texte', B: 'texte' } */
const legende = (s) => Object.fromEntries([...s.matchAll(/([A-E]) : ([^;.]+)/g)].map((m) => [m[1], m[2].trim()]));

module.exports = {
  // l'outil demandé, puis la seule figure qui a les données dont il a besoin
  'Quelle figure pour cet outil ?': (q, o) => {
    const outil = o.grab(texte(q), /utilise-t-on \*\*(.+?)\*\*/)[1], donne = { rect: /^triangle rectangle/, para: /^deux droites parallèles données/ };
    const ok = (t) => {
      if (/réciproque/.test(outil)) return /on se demande/.test(t) && (/Pythagore/.test(outil) ? /trois côtés/.test(t) : /quatre longueurs/.test(t));
      if (/Thalès/.test(outil)) return donne.para.test(t);
      return donne.rect.test(t) && /angle aigu/.test(t) === /trigonométrie/.test(outil);
    };
    const l = Object.entries(legende(label(q))).filter(([, t]) => ok(t));
    if (l.length !== 1) throw new Error(`${l.length} figures possibles`);
    return l[0][0];
  },
  // ce que mesure la donnée, d'après les mots qui l'entourent
  'Placer une donnée sur le schéma': (q) => {
    const t = texte(q), v = t.match(/faut-il écrire (\$[^$]+\$(?: m)?) \?/)[1], [avant, apres] = t.split(v);
    const lieu = /avec \*\*le mât/.test(apres.slice(0, 20)) ? 'angle entre la verticale et la pente' : /angle de $/.test(avant) ? 'angle entre l\'horizontale et la pente'
      : /^ (?:du pied|du point)/.test(apres) ? 'côté horizontal' : /long(?:ue)? de $/.test(avant) ? 'côté incliné, en face de l\'angle droit' : /(?:s'élève|monter) de $/.test(avant) || /^ au-dessus/.test(apres) ? 'côté vertical' : '';
    return Object.entries(legende(label(q))).find(([, x]) => x === lieu)[0];
  },
  'De quel outil vient ce calcul ?': (q) => {
    const c = texte(q).split('\n\n')[1], separes = /D'une part/.test(c), inconnue = /\b[A-Z]{2}\b/.test(c.replace(/widehat\{\w+\}/g, ''));
    if (/\\(?:cos|sin|tan)/.test(c)) return OUTIL.TR;
    if (separes === inconnue) throw new Error('calcul ambigu');
    return OUTIL[(separes ? 'R' : '') + (/\^2/.test(c) ? 'P' : 'T')];
  },
  // une chose qu'on demande, qu'on vérifie ou qui « a l'air » vraie n'est pas donnée
  'Donné ou à prouver ?': (q, o) => o.multi(q, (t) => !/\?|vérifier|Démontrer|a l'air|ont l'air/.test(t)),
  'Calculer de tête avec le bon outil': (q) => {
    const d = label(q), L = Object.fromEntries([...d.matchAll(/\b([A-Z]{2}) : (\d+) cm/g)].map((m) => [m[1], +m[2]])), u = d.match(/\b([A-Z]{2}) : \?/)[1], t = texte(q);
    const trig = t.match(/\\(cos|sin|tan)\(\\widehat\{(.)(.)(.)\}\) = \\dfrac\{(\d+)\}\{(\d+)\}/);
    if (trig) { // la longueur qui donne, à la mesure près, le bon angle
      const [, g, R, A, X, n, m] = trig, [, connu] = d.match(/\b([A-Z]{2}) : \d+ cm/), nature = (s) => (!s.includes(R) ? 'h' : s.includes(A) ? 'a' : 'o');
      if (!d.includes(`rectangle en ${R}`)) throw new Error('angle droit mal placé');
      return seul((x) => { const c = { [nature(u)]: x, [nature(connu)]: L[connu] }, a = c.h ? (c.a ? Math.acos(c.a / c.h) : Math.asin(c.o / c.h)) : Math.atan(c.o / c.a); return Math.abs(Math[g](a) - n / m) < 1e-9; });
    }
    if (/rectangle/.test(d)) { const R = d.match(/rectangle en (.)/)[1]; return seul((x) => { const c = Object.assign({ [u]: x }, L), h = Object.keys(c).find((k) => !k.includes(R)); return Object.entries(c).reduce((s, [k, v]) => s + (k === h ? -1 : 1) * v * v, 0) === 0; }); }
    return seul((x) => (u === 'OD' ? L.OA * x === L.OB * L.OC : L.OA * x === L.OB * L.AC));
  },
  // chaque choix est essayé : inégalités du triangle, hypoténuse, quotient entre 0 et 1
  'Un seul résultat possible': (q) => {
    const t = texte(q), val = (s) => { const m = s.match(/^\$(-?)\\dfrac\{(\d+)\}\{(\d+)\}\$$/); return m ? (m[1] ? -1 : 1) * m[2] / m[3] : nombre(s.match(/\$([\d{},]+)\$/)[1]); };
    if (/angle aigu/.test(t)) return q.options.map((s) => val(s) > 0 && val(s) < 1);
    const L = Object.fromEntries([...t.matchAll(/\$([A-Z]{2}) = (\d+)\$/g)].map((m) => [m[1], +m[2]])), u = t.match(/pour \$(\w\w)\$/)[1];
    if (u === 'MN') return q.options.map((s) => val(s) < L.BC);
    const [x, y] = Object.values(L), R = t.match(/rectangle en \$(\w)\$/)[1];
    return q.options.map((s) => { const v = val(s); return v < x + y && x < v + y && y < v + x && (u.includes(R) ? v < Math.max(x, y) : v > Math.max(x, y)); });
  },
  // ce que l'outil exige, moins ce qui est déjà donné
  'La donnée qui manque': (q, o) => {
    const t = texte(q), outil = o.grab(t, /avec \*\*(.+?)\*\*/)[1], L = [...t.matchAll(/(?:connaît|,|et) \$(\w\w)\$/g)].map((m) => m[1]), même = (a, b) => [...a].sort().join('') === [...b].sort().join('');
    const connue = (s) => L.some((x) => même(x, s)), long = (s) => (s.match(/^La longueur \$(\w\w)\$/) || [])[1], ang = (s) => (s.match(/widehat\{(\w)(\w)(\w)\}/) || [])[2];
    if (/Thalès/.test(outil)) return q.options.map((s) => (/réciproque/.test(outil) ? ['AM', 'AB', 'AN', 'AC'].every((x) => connue(x) || (long(s) && même(long(s), x))) : /sont parallèles/.test(s)));
    const n = o.grab(t, /\$(\w{3})\$ est rectangle en \$(\w)\$/), cotes = [n[1][0] + n[1][1], n[1][1] + n[1][2], n[1][0] + n[1][2]], voulu = (t.match(/calculer \$(\w\w)\$/) || [])[1];
    if (/trigonométrie/.test(outil)) return q.options.map((s) => !!ang(s) && ang(s) !== n[2]);
    return q.options.map((s) => cotes.filter((c) => !voulu || !même(c, voulu)).every((c) => connue(c) || (long(s) && même(long(s), c))));
  },

  // ---------------------------------------------------------------- palier 2
  // deux marques : distance entre deux points d'un repère ; une marque et l'hypoténuse : essais successifs
  'Un coin bien d\'équerre': (q, o) => {
    const t = texte(q), pres = [...t.matchAll(/à \$([\d{},]+)\$ c?m du coin/g)].map((m) => nombre(m[1]));
    if (/entre les deux marques, en/.test(t)) { if (pres.length !== 2) throw new Error('deux marques attendues'); return Math.hypot(pres[0], pres[1]); }
    const c = nombre(o.grab(t, /(?:baguette|corde) de \$([\d{},]+)\$/)[1]); let bas = 0, haut = c;
    for (let i = 0; i < 60; i++) { const m = (bas + haut) / 2; if (Math.hypot(pres[0], m) < c) bas = m; else haut = m; }
    return Math.round(haut * 1e6) / 1e6;
  },
  // seul degré entier dont l'arrondi donne cette pente
  'Quel angle pour cette pente ?': (q, o) => {
    const t = texte(q), h = +o.grab(t, /de \$(\d+)\$ m quand/)[1], d = +o.grab(t, /avance de \$(\d+)\$ m/)[1], tan = (x) => Math.tan(x * Math.PI / 180);
    for (let x = 1; x < 89; x++) if (tan(x - 0.5) <= h / d && h / d < tan(x + 0.5)) return x;
    throw new Error('aucun degré');
  },
  // produits en croix sur les longueurs lues dans la figure
  'Des pieds croisés': (q) => {
    const L = Object.fromEntries([...label(q).matchAll(/\b([A-Z]{2}) : (\d+|\?)/g)].map((m) => [m[1], m[2] === '?' ? null : +m[2]]));
    return seul((x) => { const v = (k) => (L[k] === null ? x : L[k]); return v('OA') * v('CD') === v('OD') * v('AB'); });
  },
  // la seule raison que permettent les données
  'Pourquoi ces droites sont-elles parallèles ?': (q) => {
    const t = texte(q), L = [...t.matchAll(/A[MBNC] = (\d+)/g)].map((m) => +m[1]);
    const droits = (t.match(/rectangle en|à la verticale|hauteur|est droit/g) || []).length, angles = /<svg/.test(q.statement) ? label(q).match(/angle de \d+°/g) : [];
    const cas = [
      [droits >= 1 && /rectangle en[^]*rectangle en|sont plantés à la verticale|hauteur[^]*est droit/.test(t), 'Elles sont perpendiculaires à une même droite'],
      [/losange|quatre côtés/.test(t), 'Ce sont les côtés opposés d\'un parallélogramme'],
      [L.length === 4 ? L[0] * L[3] === L[1] * L[2] : (t.match(/milieu/g) || []).length === 2, 'D\'après la réciproque du théorème de Thalès'],
      [angles.length === 2 && angles[0] === angles[1], 'Des angles alternes-internes ou correspondants sont égaux']
    ].filter((x) => x[0]);
    if (cas.length !== 1) throw new Error(`${cas.length} raisons possibles`);
    return cas[0][1];
  },

  // ---------------------------------------------------------------- palier 3
  // une égalité est utilisable si elle ne contient plus qu'une inconnue, et si sa condition est donnée
  'Ce que permettent les données': (q, o) => {
    const t = texte(q), connus = o.grab(t, /On connaît seulement \$(\w\w)\$, \$(\w\w)\$ et \$(\w\w)\$/).slice(1), rect = /rectangle en/.test(t), para = /\\parallel/.test(t);
    const seule = (l, u) => l.split(' ').filter((x) => !connus.includes(x)).join() === u;
    return o.multi(q, (s) => {
      const u = (s.match(/donne \$(\w\w)\$/) || [])[1];
      if (/Pythagore/.test(s)) return rect && ['AB AC BC', 'AM AN MN'].some((l) => seule(l, u));
      if (/Thalès/.test(s)) return para && ['AM AB AN AC', 'AM AB MN BC', 'AN AC MN BC'].some((l) => seule(l, u));
      return rect && (/ABC/.test(s) ? ['AB', 'AC', 'BC'] : ['AM', 'AN', 'MN']).filter((x) => connus.includes(x)).length === 2;
    });
  },
  // la condition d'abord, puis la valeur trouvée par l'élève comparée à la vraie
  'Que reprocher à ce raisonnement ?': (q, o) => {
    const [, en, co] = o.grab(texte(q), /\*\*Énoncé\.\*\* ([^]*?)\n\n\*\*Réponse d'un élève\.\*\* ([^]*?)\n\nQue peut-on/), L = Object.fromEntries([...en.matchAll(/\b([A-Z]{2}) = (\d+)/g)].map((m) => [m[1], +m[2]]));
    const rect = /rectangle/.test(en), trouve = () => nombre(co.match(/([\d{},]+)\$ cm\.$/)[1]), juste = 'Rien : ce raisonnement est juste';
    if (/\\parallel/.test(co)) return 'Il fallait citer la réciproque';
    if (/\^2/.test(co)) return !rect ? 'L\'énoncé ne dit pas que le triangle est rectangle' : Math.abs(trouve() - (L.AC ? Math.hypot(L.AB, L.AC) : Math.sqrt(L.BC ** 2 - L.AB ** 2))) < 0.06 ? juste : 'Il fallait soustraire les carrés';
    if (/\\cos/.test(co)) { const g = +en.match(/widehat\{ABC\} = (\d+)/)[1] * Math.PI / 180, A = [L.BC * Math.cos(g) * Math.cos(g), L.BC * Math.cos(g) * Math.sin(g)], AC = Math.hypot(A[0] - L.BC, A[1]); return Math.abs(AC - L.BC * Math.cos(g)) < 0.01 ? juste : Math.abs(AC - L.BC * Math.sin(g)) < 0.01 ? 'Il fallait utiliser le sinus' : null; }
    if (!/\\parallel/.test(en)) return 'L\'énoncé ne dit pas que les droites sont parallèles';
    return Math.abs(trouve() - L.BC * L.AM / (L.AB || L.AM + L.MB)) < 0.006 ? juste : 'Il fallait utiliser $AB$ au lieu de $MB$';
  },
  // longueur dans le verre : distance entre deux points opposés du rectangle
  'La paille dans le verre': (q, o) => {
    const t = texte(q), d = nombre(o.grab(t, /diamètre intérieur de \$([\d{},]+)\$/)[1]), h = nombre(o.grab(t, /hauteur intérieure de \$([\d{},]+)\$/)[1]), dedans = Math.hypot(d, h), L = t.match(/paille droite de \$([\d{},]+)\$/);
    return +(L ? nombre(L[1]) - dedans : dedans + nombre(o.grab(t, /dépasse de \$([\d{},]+)\$/)[1])).toFixed(6);
  },
  // aire du triangle isocèle (formule de Héron), puis hauteur = 2 × aire / base
  'La hauteur d\'un escabeau': (q, o) => {
    const t = texte(q), l = +o.grab(t, /mesurent chacun \$(\d+)\$ cm/)[1], g = t.match(/angle de \$(\d+)\^/), b = g ? Math.sqrt(2 * l * l * (1 - Math.cos(g[1] * Math.PI / 180))) : +o.grab(t, /écartés de \$(\d+)\$ cm/)[1], p = l + b / 2;
    return Math.round(2 * Math.sqrt(p * (p - l) * (p - l) * (p - b)) / b);
  },

  // ---------------------------------------------------------------- palier 4
  // l'ordre logique : ce qui manque ou ce qui est à prouver d'abord, puis l'outil final
  'Une rédaction à deux outils': (q, o) => {
    const t = texte(q), but = o.grab(t, /le calcul de (.+?)\.\n/)[1];
    if (/widehat/.test(but)) return o.ordre(q, [/D'une part/, /D'autre part/, /est rectangle en/, /Dans ce triangle rectangle/, /calculatrice/]);
    return o.ordre(q, /rectangle en/.test(t.split('Voici')[0]) ? [/BC\^2 = \d+\^2/, /donc \$BC =/, /On connaît maintenant/, /On remplace/, /^Donc \$MN/] : [/AN\}\{AC/, /réciproque/, /On sait maintenant/, /On remplace/, /^Donc \$MN/]);
  },
  // droite qui passe par le haut du lampadaire et le haut de la tête : où coupe-t-elle le sol ?
  'L\'ombre sous un lampadaire': (q, o) => {
    const t = texte(q), H = nombre(o.grab(t, /lampadaire de \$([\d{},]+)\$/)[1]), [, h, d] = o.grab(t, /mesure \$([\d{},]+)\$ m et se tient debout à \$([\d{},]+)\$/), pente = (nombre(h) - H) / nombre(d);
    return +(-H / pente - nombre(d)).toFixed(6);
  },
  // on agrandit peu à peu le petit rectangle jusqu'à la bonne diagonale
  'Les dimensions d\'un écran': (q, o) => {
    const t = texte(q), D = +o.grab(t, /diagonale de \$(\d+)\$/)[1], [, L, l] = o.grab(t, /format (\d+):(\d+)/); let bas = 0, haut = D;
    for (let i = 0; i < 60; i++) { const k = (bas + haut) / 2; if (Math.hypot(k * L, k * l) < D) bas = k; else haut = k; }
    return Math.round(haut * (/Quelle est sa largeur/.test(t) ? L : l));
  },
  // coordonnées de A quand (BC) est l'axe des abscisses
  'Le tuyau le plus court': (q) => {
    const L = Object.fromEntries([...label(q).matchAll(/\b([A-Z]{2}) : (\d+) m/g)].map((m) => [m[1], +m[2]])), x = (L.AB ** 2 + L.BC ** 2 - L.AC ** 2) / (2 * L.BC);
    return +Math.sqrt(L.AB ** 2 - x ** 2).toFixed(6);
  }
};
