// Fichier généré par scripts/build_chapters.js d'après js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-08': ['6M1', '6M2', '6M3', '6M4', '5G6', '4G4']
};
const STATIC_SHARE = { 1: 0.1, 2: 0.15, 3: 0.4, 4: 0.55 };
const TITLE_FIXES = [
    [/^Pour aller plus loin\s*:\s*/, ''],
    [/^Défi,\s*pour aller plus loin\s*:\s*/, 'Défi : '],
    [/\s*\(pour aller plus loin\)/gi, ''],
    [/^Complément \(utile en seconde\)\s*:\s*/, ''],
    [/^Défi\s+(?:[3-6](?:ème|e)|Seconde|seconde)\s*:\s*/, 'Défi : '],
    [/^Problème type [Bb]revet\s*:\s*/, 'Problème en plusieurs étapes : '],
    [/^Défi type [Bb]revet\s*:\s*/, 'Défi : '],
    [/\s*\((?:[3-6](?:ème|e)|[Bb]revet|[Ss]econde)\)/g, ''],
    [/\s+type [Bb]revet\b/g, ''],
    [/\s+(?:en|de) [3-6](?:ème|e)\b/g, '']
  ];
const upperFirst = s => s.replace(/^([a-zàâçéèêëîïôûù])/, c => c.toUpperCase());
const adaptTitle = s => upperFirst(TITLE_FIXES.reduce((acc, [re, by]) => acc.replace(re, by), String(s)).trim());
const adaptStatement = s => {
    const out = String(s)
      .replace(/^\*\*Pour aller plus loin — Complément \(utile en seconde\)\.\*\*\s*/, '')
      .replace(/^\*\*Pour aller plus loin\*\*\s*(?:\([^()]*\))?\s*(?:[.:]\s*)?/, '');
    return out === s ? s : upperFirst(out);
  };
const adaptText = s => String(s)
    .replace(/\*\*Pour aller plus loin\*\*\s*(?:\([^()]*\))?\s*:\s*([a-zàâçéèêëîïôûù])/g, (m, c) => c.toUpperCase())
    .replace(/\(relation démontrée dans le cours, rubrique « Pour aller plus loin »\)/g, '(conséquence du théorème de Pythagore dans le triangle rectangle)')
    .replace(/Formule directe de Seconde\s*:/g, 'Formule directe :');
const VOUS_ER = ('abaisse additionne affiche ajoute analyse applique arrête arrange associe barre calcule cherche colorie commence compare '
    + 'compte confronte considère continue contrôle coche cumule décale décide découpe décompose démontre dessine détermine '
    + 'développe distribue divise échange écarte effectue élimine encadre enlève essaie estime étudie évalue examine exécute exprime '
    + 'factorise ferme garde identifie imagine indique interprète inverse isole justifie laisse liste marque mesure mime multiplie nomme note '
    + 'observe oublie ouvre partage passe pense place plie pose précise procède raisonne ramène range rappelle rapporte rassemble recompte '
    + 'recopie recommence recule regarde regroupe relève remarque remonte remplace renverse repère répète reporte représente respecte '
    + 'retire retourne retrouve sépare simplifie situe souligne superpose supprime tape termine teste trace transforme travaille traite '
    + 'trie trouve utilise vérifie appelle avance cite complète déplace déroule donne double entoure explique forme cache monte montre '
    + 'parle prolonge prouve récite tourne visualise amène élève classe occupe demande dresse aide concentre').split(' ');
const VOUS = { rappelle: 'rappelez', appelle: 'appelez', essaie: 'essayez', élève: 'élevez' };
VOUS_ER.forEach(v => { if (!VOUS[v]) VOUS[v] = v.replace(/è([a-z]+)e$/, (m, c) => (/^(?:enl|rel|ram|am)/.test(v) ? 'e' : 'é') + c + 'e') + 'z'; });
('fais faites|refais refaites|défais défaites|dis dites|écris écrivez|réécris réécrivez|décris décrivez|inscris inscrivez|lis lisez|relis relisez|'
    + 'choisis choisissez|convertis convertissez|remplis remplissez|réfléchis réfléchissez|rétablis rétablissez|arrondis arrondissez|agrandis agrandissez|'
    + 'définis définissez|établis établissez|réunis réunissez|finis finissez|traduis traduisez|réduis réduisez|déduis déduisez|construis construisez|'
    + 'reconstruis reconstruisez|soustrais soustrayez|reconnais reconnaissez|résous résolvez|mets mettez|suis suivez|parcours parcourez|rends rendez|'
    + 'descends descendez|réponds répondez|confonds confondez|étends étendez|prends prenez|reprends reprenez|pars partez|repars repartez|souviens souvenez|retiens retenez|'
    + 'reviens revenez|obtiens obtenez|sers servez|vois voyez|rabats rabattez|joins joignez|conclus concluez').split('|').forEach(p => { const [a, b] = p.split(' '); VOUS[a] = b; });
const VOUS_NOM = /^(?:note|compte|trace|place|range|marque|liste|double|forme|mesure|remarque|partage|échange|passe|pose|monte|garde|barre|tape|coche|cache|estime|rabats|suis|recule|élève|classe|demande|aide|contrôle)$/;
const VOUS_DET = /^(?:[ -](?:l[ae]s?|une?|vos|votre|t(?:on|a|es|oi)|chaque|cet?|cett?e|ces|combien|que|tous|toutes?|sur|dans|deux|trois|à|au|aux|en|entre|bien|par|jusqu'au|jusqu'à|de combien|pos|ceux|celui|celles?|direction|d'abord|ensuite|[a-zéèê]+ment|ainsi|comme|plutôt|son|sa|ses|leurs?)(?![a-zà-ÿ])| (?:l'|«|\(|\u0001|\d|[A-Z]\b))/;
const vousVerb = (verb, after, strict) => {
    const low = verb.toLowerCase(), out = Object.prototype.hasOwnProperty.call(VOUS, low) ? VOUS[low] : null;
    if (!out || /^-tu/.test(after) || (/^\s*:/.test(after) && VOUS_NOM.test(low)) || ((strict || VOUS_NOM.test(low)) && !VOUS_DET.test(after))) return null;
    if (low === 'note' && /^ (?:\d|\u0001\d+\u0002(?! (?:l[ae]s? |l'|une? )))/.test(after)) return null;
    return verb[0] === low[0] ? out : out[0].toUpperCase() + out.slice(1);
  };
const vousTu = v => {
    const known = { as: 'avez', es: 'êtes', peux: 'pouvez', veux: 'voulez', dois: 'devez', sais: 'savez', vas: 'allez', connais: 'connaissez', arrives: 'arrivez', lis: 'lisez', saurais: 'sauriez' };
    if (Object.prototype.hasOwnProperty.call(known, v)) return known[v];
    if (Object.prototype.hasOwnProperty.call(VOUS, v)) return VOUS[v];
    const er = v.replace(/s$/, '');
    return Object.prototype.hasOwnProperty.call(VOUS, er) ? VOUS[er] : null;
  };
const LETTRE = 'A-Za-zÀ-ÖØ-öø-ÿ';
const vouvoie = s => {
    const kept = [];
    const masked = String(s).replace(/<svg[\s\S]*?<\/svg>|```[\s\S]*?```|\$\$[\s\S]*?\$\$|\$[^$]*\$|`[^`]*`|<[^>]+>/g, m => { kept.push(m); return '\u0001' + (kept.length - 1) + '\u0002'; });
    let lost = false;
    const out = masked.split(/((?:[.!?…]+(?=[\s*]|$)|\n)[\s*•)]*)/).map((part, i) => {
      if (i % 2) return part;
      let imp = false;
      let t = part.replace(new RegExp(`^([\\s*•(–—-]*(?:(?:Puis|Ensuite|Enfin|D'abord|ou|et|Étape \\d+|Astuce|Méthode|Conseil|Rappel)\\s*(?:\\*\\*)?\\s*[,:]?\\s+(?:\\*\\*)?)?)((?:N[e'] ?)?)([${LETTRE}]+)`), (m, pre, neg, verb, pos, all) => {
        const v = vousVerb(verb, all.slice(pos + m.length));
        if (!v) return m;
        imp = true;
        return pre + neg + v;
      });
      const next = new RegExp(`((?:\\b(?:puis|et|ou|sinon|donc|ensuite|enfin|alors|d'abord),? (?:ne |n')?|[,;:»)] ?(?:\\*\\*)?(?:(?:puis|et|ou|sinon|donc|ensuite|enfin|alors|d'abord) )?(?:ne |n')?))([${LETTRE}]+)`, 'g');
      const opened = imp || new RegExp('^[\\s*•(]*(?:Pour|Si|Quand|Avant|Après|Puis|Ensuite|Enfin|D\'abord|Dans|Avec|Au|À|Sur|Sous|Ici|Une fois|Lorsque)(?=[\\s,])').test(t);
      t = t.replace(next, (m, pre, verb, pos, all) => {
        if (verb[0] !== verb[0].toLowerCase()) { const w = /:/.test(pre) && vousVerb(verb, all.slice(pos + m.length)); return w ? pre + w : m; }
        if (!(imp || /[:;]|donc/.test(pre) || (opened && /^,/.test(pre)))) return m;
        const v = vousVerb(verb, all.slice(pos + m.length), !imp);
        if (!v) return m;
        imp = true;
        return pre + v;
      });
      return t
        .replace(new RegExp(`([${LETTRE}]+)-toi(?![${LETTRE}])`, 'g'), (m, verb) => { const v = VOUS[verb.toLowerCase()]; if (!v) { if (!/ez$/.test(verb)) lost = true; return m; } return (verb[0] === verb[0].toLowerCase() ? v : v[0].toUpperCase() + v.slice(1)) + '-vous'; })
        .replace(new RegExp(`(^|[^${LETTRE}'-])([Tt])u ((?:ne |n'|le |la |les |l'|en |y )*)((?:t'|te )?(?:en )?)(« )?([${LETTRE}]+)`, 'g'), (m, a, T, neg, refl, guil, verb) => {
          const v = vousTu(verb);
          if (!v) { lost = true; return m; }
          return `${a}${T === 'T' ? 'V' : 'v'}ous ${neg}${refl ? 'vous ' + refl.replace(/^(?:t'|te )/, '') : ''}${guil || ''}${v}`;
        })
        .replace(new RegExp(`([${LETTRE}]+)-tu(?![${LETTRE}])`, 'g'), (m, verb) => { const v = vousTu(verb.toLowerCase()); if (!v) { lost = true; return m; } return (verb[0] === verb[0].toLowerCase() ? v : v[0].toUpperCase() + v.slice(1)) + '-vous'; })
        .replace(new RegExp(`(^|[^${LETTRE}'])(ton|ta|tes|te|toi|Ton|Ta|Tes)(?![${LETTRE}'\u2019])`, 'g'), (m, a, w) => a + { ton: 'votre', ta: 'votre', tes: 'vos', te: 'vous', toi: 'vous', Ton: 'Votre', Ta: 'Votre', Tes: 'Vos' }[w])
        .replace(new RegExp(`(^|[^${LETTRE}'-])t'(?=[aeiouyhéèê])`, 'g'), '$1vous ');
    }).join('');
    return lost ? String(s) : out.replace(/\u0001(\d+)\u0002/g, (m, i) => kept[Number(i)]);
  };
const api = {
    CRPE_SOURCES: Object.assign({}, window.MathsGenerators.CRPE_SOURCES, SOURCES),
    _crpeFromCollege(chapterId, tier, mastery) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
      const sources = (SOURCES[chapterId] || []).filter(s => typeof this['generate' + s] === 'function');
      if (!sources.length) return null;
      const src = sources[Math.floor(Math.random() * sources.length)];
      const srcTier = t < 4 && Math.random() < 0.5 ? t + 1 : t;
      let q = null;
      try {
        q = this['generate' + src](srcTier, mastery);
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      if (q.title) q.title = adaptTitle(q.title);
      q.statement = vouvoie(adaptStatement(q.statement));
      ['hint1', 'hint2', 'solution'].forEach(k => { if (typeof q[k] === 'string') q[k] = vouvoie(adaptText(q[k])); });
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${src}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach(id => {
    api['generate' + id] = function (tier, mastery) {
      return api._crpeFromCollege.call(this, id, tier, mastery);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const procedures = (o) => {
    const k = rnd(1, Math.min(3, o.justes.length));
    return G._multiQuestion({
      titre: o.titre, competence: 'Comparer des procédures de calcul', sujet: o.sujet,
      propositions: G.shuffle(o.justes.slice()).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(G.shuffle(o.fausses.slice()).slice(0, 4 - k).map(([t, p]) => ({ t, v: false, p }))),
      indice: o.indice, indice2: o.indice2
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_crpeProcedures(o) { return procedures(o); }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const net = (x) => +Number(x).toFixed(8);
const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
const rep = (x) => String(net(x)).replace('.', ',');
const fig = (x) => rep(x).replace('-', '−');
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
const po = (pts, c = C.t, fill = 'none', op = 0.15, w = 1.8) => `<polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const arc = (S, A, B, R, c, lab, k = 1.75) => {
    const u = Math.atan2(A[1] - S[1], A[0] - S[0]); let d = Math.atan2(B[1] - S[1], B[0] - S[0]) - u; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    const p = (t, q) => [S[0] + q * Math.cos(t), S[1] + q * Math.sin(t)], a = p(u, R), b = p(u + d, R), m = p(u + d / 2, R * k);
    return `<path d="M ${f1(a[0])} ${f1(a[1])} A ${R} ${R} 0 0 ${d > 0 ? 1 : 0} ${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${c}" stroke-width="1.8"/>` + tx(m[0], m[1] + 5, lab, c, 'middle', 13);
  };
const droit = (S, A, B, k = 10) => { const u = (P) => { const n = Math.hypot(P[0] - S[0], P[1] - S[1]); return [(P[0] - S[0]) / n * k, (P[1] - S[1]) / n * k]; }, a = u(A), b = u(B); return `<polyline points="${[[S[0] + a[0], S[1] + a[1]], [S[0] + a[0] + b[0], S[1] + a[1] + b[1]], [S[0] + b[0], S[1] + b[1]]].map((p) => p.map(f1).join(',')).join(' ')}" fill="none" stroke="${C.r}" stroke-width="1.5"/>`; };
const analyser = (sujets) => G._crpeAnalyser(sujets);
const prevoir = (sujets) => G._crpePrevoir(sujets);
const juger = (banque, tier) => G._crpeJuger(banque, tier);
const procedures = (o) => G._crpeProcedures(o);
const ordonner = (o) => G._crpeOrdonner(o);
const ELEVE_08 = [
    {
      consigne: 'On demande de convertir une aire en décimètres carrés.', texte: true, decimal: true, tirer: () => rnd(11, 99, [20, 30, 40, 50, 60, 70, 80, 90]) / pick([1, 10]), montre: (n) => r`$${nb(n)}$ m²`,
      juste: { f: (n) => net(n * 100), t: 'Un carré de $1$ m de côté contient $10 \\times 10 = 100$ carrés de $1$ dm de côté.' },
      regles: [
        { t: 'Il multiplie par 10, comme pour des longueurs.', f: (n) => net(n * 10), o: 'Il applique aux aires le tableau des longueurs. On peut construire au sol un mètre carré et le recouvrir de carrés de 1 dm de côté.' },
        { t: 'Il multiplie par 1 000, comme pour des volumes.', f: (n) => net(n * 1000), o: 'Il confond l\'aire et le volume. On lui fait dessiner l\'unité : un carré, et non un cube.' },
        { t: 'Il divise par 100 au lieu de multiplier.', f: (n) => net(n / 100), o: 'Le nombre 100 est juste, mais pas le sens. Avec une unité plus petite, il en faut davantage.' },
        { t: 'Il multiplie par 10 000 et obtient en fait des centimètres carrés.', f: (n) => net(n * 10000), o: 'Il se trompe d\'unité d\'arrivée. On lui fait placer les unités dans l\'ordre : m², dm², cm².' }
      ], piste: 'Par quel nombre l\'élève a-t-il multiplié, ou divisé ?'
    },
    {
      consigne: 'On demande l\'aire d\'un triangle, en centimètres carrés.', texte: true, tirer: () => [rnd(3, 16), rnd(3, 16)], valide: ([b, h]) => b !== h, montre: ([b, h]) => r`base de $${b}$ cm, hauteur relative à cette base de $${h}$ cm`,
      juste: { f: ([b, h]) => b * h / 2, t: 'Le triangle est la moitié d\'un parallélogramme de même base et de même hauteur.' },
      regles: [
        { t: 'Il multiplie la base par la hauteur et oublie de diviser par 2.', f: ([b, h]) => b * h, o: 'Il calcule l\'aire du parallélogramme. On lui fait découper un rectangle le long d\'une diagonale.' },
        { t: 'Il additionne la base et la hauteur.', f: ([b, h]) => b + h, o: 'Il combine les longueurs comme pour un périmètre. On lui fait compter des carreaux.' },
        { t: 'Il additionne la base et la hauteur, puis divise par 2.', f: ([b, h]) => (b + h) / 2, o: 'Il a retenu la division par 2, mais pas le produit. Un triangle rectangle dessiné sur un quadrillage redonne du sens à la formule.' },
        { t: 'Il multiplie la base par la hauteur, puis multiplie par 2.', f: ([b, h]) => 2 * b * h, o: 'Il sait que le nombre 2 intervient, mais inverse son rôle. On compare le triangle au rectangle qui le contient : son aire est plus petite.' }
      ], piste: r`Comparez sa réponse au produit $b \times h$ et à la somme $b + h$.`
    }
  ];
const AFFIRM_08 = {
    titre: 'Grandeurs et mesures : juger des affirmations', sujet: 'Les longueurs sont données dans la même unité.', indice2: 'Comparez un carré de côté 4 et un rectangle de 1 sur 7. Pour les conversions, dessinez l\'unité.',
    vrais: [
      [r`Si l'on double toutes les longueurs d'un rectangle, son aire est multipliée par $4$.`, r`$2L \times 2l = 4 \times L \times l$.`],
      [r`Si l'on triple toutes les arêtes d'un cube, son volume est multiplié par $27$.`, r`$(3a)^3 = 27a^3$.`],
      [r`Un litre est le volume d'un cube de $10$ cm d'arête.`, r`$1$ L $= 1$ dm³, et $1$ dm $= 10$ cm.`],
      [r`Deux triangles de même base et de même hauteur ont la même aire.`, r`L'aire ne dépend que de la base et de la hauteur : $\frac{b \times h}{2}$.`],
      [r`Quand on enlève un petit carré dans un coin d'un rectangle, le périmètre ne change pas.`, r`Les deux côtés du carré enlevés sont remplacés par deux côtés de même longueur.`],
      [r`$1$ m³ contient $1\,000$ L.`, r`$1$ m³ $= 10 \times 10 \times 10$ dm³ $= 1\,000$ dm³.`]
    ],
    faux: [
      [r`Deux figures de même périmètre ont toujours la même aire.`, r`Contre-exemple : un carré de côté $4$ et un rectangle de $1$ sur $7$ ont pour périmètre $16$, mais pour aires $16$ et $7$.`],
      [r`Si l'on augmente le périmètre d'un rectangle, son aire augmente toujours.`, r`Contre-exemple : on passe d'un carré de côté $4$ (périmètre $16$, aire $16$) à un rectangle de $1$ sur $9$ (périmètre $20$, aire $9$).`],
      [r`$1$ m² est égal à $100$ cm².`, r`$1$ m² $= 100 \times 100$ cm² $= 10\,000$ cm².`],
      [r`Si l'on double le rayon d'un cylindre sans changer sa hauteur, son volume double.`, r`Le rayon est au carré dans la formule : le volume est multiplié par $4$.`],
      [r`Pour calculer l'aire d'un parallélogramme, on multiplie les longueurs de deux côtés consécutifs.`, r`On multiplie un côté par la hauteur relative à ce côté. Cela ne marche avec deux côtés que pour un rectangle.`],
      [r`$1{,}5$ h est égal à $1$ h $50$ min.`, r`$0{,}5$ h est une demi-heure : $1{,}5$ h $= 1$ h $30$ min.`]
    ]
  };
const PREUVES_08 = [
    {
      titre: 'Ordonner une preuve : l\'aire d\'un triangle', sujet: r`$ABC$ est un triangle dont les angles en $B$ et en $C$ sont aigus. On veut démontrer que son aire est $\frac{BC \times AH}{2}$, où $H$ est le pied de la hauteur issue de $A$.`,
      etapes: [
        r`La hauteur $[AH]$ coupe le triangle $ABC$ en deux triangles rectangles, $ABH$ et $ACH$.`,
        r`Chacun de ces triangles rectangles est la moitié d'un rectangle dont $[AH]$ est un côté : leurs aires sont $\frac{BH \times AH}{2}$ et $\frac{HC \times AH}{2}$.`,
        r`On additionne ces deux aires : $\frac{BH \times AH}{2} + \frac{HC \times AH}{2}$.`,
        r`On met $AH$ en facteur dans cette somme : $\frac{(BH + HC) \times AH}{2}$.`,
        r`Comme $H$ est entre $B$ et $C$, la parenthèse vaut $BC$ : l'aire est $\frac{BC \times AH}{2}$.`
      ],
      retenir: r`Si un des angles de la base est obtus, le pied de la hauteur est à l'extérieur : on soustrait les aires au lieu de les additionner.`
    },
    {
      titre: 'Ordonner une preuve : l\'aire d\'un trapèze', sujet: r`Un trapèze a pour bases $a$ et $b$, et pour hauteur $h$. On veut démontrer que son aire est $\frac{(a + b) \times h}{2}$.`,
      etapes: [
        r`On trace un second trapèze, superposable au premier, et on le retourne d'un demi-tour.`,
        r`On accole ces deux trapèzes le long d'un côté non parallèle : on obtient un parallélogramme.`,
        r`La base de ce parallélogramme mesure $a + b$, et sa hauteur est celle du trapèze, $h$.`,
        r`Son aire est donc $(a + b) \times h$.`,
        r`Le trapèze occupe la moitié de cette aire : $\frac{(a + b) \times h}{2}$.`
      ],
      retenir: r`Doubler une figure pour en obtenir une plus simple : la même idée explique l'aire du triangle.`
    },
    {
      titre: 'Ordonner une preuve : agrandir un cylindre', sujet: r`On multiplie par $k$ le rayon $r$ et la hauteur $h$ d'un cylindre. On veut démontrer que son volume est multiplié par $k^3$.`,
      etapes: [
        r`Le volume du cylindre de départ est $V = \pi \times r^2 \times h$.`,
        r`Après l'agrandissement, le rayon mesure $kr$ et la hauteur $kh$.`,
        r`On remplace par ces deux longueurs dans la formule : $V' = \pi \times (kr)^2 \times kh$.`,
        r`On développe le carré : $V' = \pi \times k^2 \times r^2 \times k \times h$.`,
        r`On regroupe les facteurs $k$ : $V' = k^3 \times \pi \times r^2 \times h = k^3 \times V$.`
      ],
      retenir: r`Un volume est un produit de trois longueurs, chacune multipliée par $k$ : d'où $k^3$. Une aire est multipliée par $k^2$.`
    }
  ];
const paralleloInutile = () => {
    let b, h, k, d; do { b = rnd(6, 14); h = rnd(3, 8); k = h + rnd(1, 3); d = Math.sqrt(k * k - h * h); } while (d > b - 1.5 || k === b);
    const z = Math.min(210 / (b + d), 15), y0 = 24, y1 = y0 + h * z, x0 = 60;
    const A = [x0, y1], B = [x0 + b * z, y1], D = [x0 + d * z, y0], E = [x0 + (b + d) * z, y0];
    return exo({
      title: 'Aire d\'un parallélogramme : trier les données', skill: 'Choisir les longueurs utiles', statement: `Les longueurs sont en centimètres.${svg(330, f1(y1 + 30), `Parallélogramme. Le côté horizontal mesure ${b}, le côté oblique mesure ${k}, et la hauteur relative au côté horizontal mesure ${h}.`, po([A, B, E, D], C.t, C.b, 0.13, 2) + ln(D[0], D[1], D[0], y1, C.r, 1.8, '5 4') + droit([D[0], y1], D, B) + tx((A[0] + B[0]) / 2, y1 + 19, b) + tx((B[0] + E[0]) / 2 + 9, (y0 + y1) / 2 + 5, k, C.t, 'start') + tx(D[0] + 7, (y0 + y1) / 2 + 5, h, C.r, 'start'))}**Quelle est l'aire du parallélogramme, en cm² ?**`,
      answer: String(b * h), placeholder: 'En cm²', hint1: 'Une des trois longueurs ne sert pas.', hint2: 'On multiplie un côté par la hauteur relative à ce côté : les deux segments sont perpendiculaires.',
      solution: r`La hauteur de $${h}$ cm est perpendiculaire au côté de $${b}$ cm : l'aire est $${b} \times ${h} = ${b * h}$ cm².

Le côté oblique, $${k}$ cm, sert pour le périmètre, pas pour l'aire. En déplaçant le triangle de gauche vers la droite, on obtient un rectangle de $${b}$ cm sur $${h}$ cm.`
    });
  };
const triangleInutile = () => {
    const [h, p, c] = pick([[8, 6, 10], [12, 5, 13], [12, 9, 15], [15, 8, 17], [6, 8, 10], [24, 7, 25], [4, 3, 5]]); let q; do { q = rnd(2, 20); } while (q === p || (p + q) * h % 2); const e = Math.sqrt(h * h + q * q), b = p + q, z = Math.min(230 / b, 150 / h), x0 = 40, y0 = 22, y1 = y0 + h * z, H = [x0 + p * z, y1], A = [x0 + p * z, y0], B = [x0, y1], D = [x0 + b * z, y1], ee = Math.round(e * 10) / 10;
    return exo({
      title: 'Aire d\'un triangle : trier les données', skill: 'Repérer une base et sa hauteur', statement: `Les longueurs sont en centimètres. Le segment en pointillés est une hauteur du triangle.${svg(330, f1(y1 + 30), `Triangle. Le côté horizontal mesure ${b}. Les deux autres côtés mesurent ${c} et ${Number.isInteger(e) ? '' : 'environ '}${fig(ee)}. La hauteur relative au côté horizontal mesure ${h}.`, po([B, D, A], C.t, C.b, 0.13, 2) + ln(A[0], A[1], H[0], H[1], C.r, 1.8, '5 4') + droit(H, A, D, 9) + tx((B[0] + D[0]) / 2, y1 + 19, b) + tx((A[0] + B[0]) / 2 - 8, (y0 + y1) / 2 - 2, c, C.t, 'end') + tx((A[0] + D[0]) / 2 + 8, (y0 + y1) / 2 - 2, (Number.isInteger(e) ? '' : '≈ ') + fig(ee), C.t, 'start') + tx(H[0] + 6, y1 - h * z * 0.3, h, C.r, 'start'))}**Quelle est l'aire du triangle, en cm² ?**`,
      answer: String(b * h / 2), placeholder: 'En cm²', hint1: 'Quel côté est perpendiculaire à la hauteur tracée ?', hint2: r`L'aire d'un triangle est $\dfrac{\text{base} \times \text{hauteur}}{2}$.`,
      solution: r`La hauteur de $${h}$ cm est relative au côté de $${b}$ cm. L'aire est $${frac(r`${b} \times ${h}`, 2)} = ${b * h / 2}$ cm².

Les longueurs $${c}$ cm et $${nb(ee)}$ cm ne servent pas ici : elles seraient utiles pour le périmètre.`
    });
  };
const petitesFigures = () => {
    const k = rnd(2, 6), a = rnd(2, 6), v = rnd(0, 1);
    return exo({
      title: 'Combien de petites figures dans la grande ?', skill: 'Relier rapport des longueurs, des aires et des volumes', statement: v ? r`On remplit une boîte cubique de $${a * k}$ cm d'arête avec des petits cubes de $${a}$ cm d'arête.

**Combien en faut-il, au maximum ?**` : r`On recouvre un carré de $${a * k}$ cm de côté avec des carreaux carrés de $${a}$ cm de côté.

**Combien en faut-il ?**`, answer: String(v ? k ** 3 : k ** 2), placeholder: 'Un entier', hint1: 'Combien en met-on le long d\'un côté ?', hint2: v ? 'Comptez les cubes d\'une rangée, puis d\'une couche, puis de toute la boîte.' : 'Comptez les carreaux d\'une rangée, puis le nombre de rangées.',
      solution: v ? r`Le long d'une arête, on place $${a * k} \div ${a} = ${k}$ cubes. Une couche en contient $${k} \times ${k} = ${k * k}$, et il y a $${k}$ couches : $${k}^3 = ${k ** 3}$ cubes.

**À retenir.** L'arête est $${k}$ fois plus grande, mais le volume est $${k}^3$ fois plus grand.` : r`Le long d'un côté, on place $${a * k} \div ${a} = ${k}$ carreaux. Il y a $${k}$ rangées : $${k}^2 = ${k * k}$ carreaux.

**À retenir.** Le côté est $${k}$ fois plus grand, mais l'aire est $${k}^2$ fois plus grande.`
    });
  };
const escalierPerimetre = () => {
    const n = rnd(3, 5); let L, H, xs, ys; do { xs = Array.from({ length: n }, () => rnd(1, 4)); ys = Array.from({ length: n }, () => rnd(1, 3)); L = xs.reduce((a, b) => a + b); H = ys.reduce((a, b) => a + b); } while (L === H || H > 10 || H < 4); const z = Math.min(200 / L, 120 / H), x0 = 50, y1 = 18 + H * z, P = [[x0, y1], [x0, y1 - H * z]]; let x = 0, y = H; xs.forEach((d, i) => { x += d; P.push([x0 + x * z, y1 - y * z]); y -= ys[i]; if (i < n - 1) P.push([x0 + x * z, y1 - y * z]); }); P.push([x0 + L * z, y1]);
    return exo({
      title: 'Périmètre d\'une figure en escalier', skill: 'Raisonner sur un périmètre sans toutes les mesures', statement: `Tous les angles de la figure sont droits. Les longueurs sont en centimètres.${svg(300, f1(y1 + 30), `Figure en forme d’escalier qui descend vers la droite, avec ${n} marches. Le côté du bas mesure ${L}, le côté de gauche mesure ${H}. Les autres longueurs ne sont pas données.`, po(P, C.t, C.v, 0.14, 2) + tx(x0 + L * z / 2, y1 + 20, L) + tx(x0 - 9, y1 - H * z / 2 + 5, H, C.t, 'end'))}**Quel est le périmètre de la figure, en centimètres ?**`,
      answer: String(2 * (L + H)), placeholder: 'En cm', hint1: 'Quelle est la longueur totale des morceaux horizontaux du haut ?', hint2: 'Déplacez les marches vers le haut et vers la droite : quelle figure simple obtient-on ?',
      solution: r`Les morceaux horizontaux du haut ont pour somme la longueur du bas, $${L}$ cm. Les morceaux verticaux de droite ont pour somme la hauteur de gauche, $${H}$ cm.

Le périmètre est donc celui d'un rectangle : $2 \times (${L} + ${H}) = ${2 * (L + H)}$ cm. En revanche, l'aire est plus petite que celle du rectangle.`
    });
  };
const proceduresL = () => {
    let a, b, c, d; do { a = rnd(7, 14); b = rnd(6, 11); c = rnd(2, a - 2); d = rnd(2, b - 2); } while (a === b || c === d || a - c === c || b - d === d || a - c === d || c === b || b - d === c);
    const z = Math.min(200 / a, 130 / b), x0 = 50, y0 = 26, P = [[0, 0], [a - c, 0], [a - c, d], [a, d], [a, b], [0, b]].map(([x, y]) => [x0 + x * z, y0 + y * z]);
    return procedures({
      titre: 'Aire d\'une figure en L : comparer des procédures', sujet: `Tous les angles sont droits, les longueurs sont en centimètres. Des élèves cherchent l'aire de la figure.${svg(310, f1(y0 + b * z + 30), `Figure en forme de L : un rectangle de largeur ${a} et de hauteur ${b}, auquel il manque, en haut à droite, un rectangle de largeur ${c} et de hauteur ${d}.`, po(P, C.t, C.b, 0.14, 2) + po([P[1], [P[3][0], y0], P[3], P[2]], C.m, 'none', 0, 1) + tx(x0 + a * z / 2, y0 + b * z + 19, a) + tx(x0 - 9, y0 + b * z / 2 + 5, b, C.t, 'end') + tx(x0 + (a - c / 2) * z, y0 - 8, c, C.m) + tx(x0 + a * z + 9, y0 + d * z / 2 + 5, d, C.m, 'start'))}`,
      justes: [[r`$${a} \times ${b} - ${c} \times ${d}$`, 'Le grand rectangle moins le rectangle manquant.'], [r`$${a - c} \times ${b} + ${c} \times ${b - d}$`, r`Un découpage vertical : une colonne de $${a - c}$ sur $${b}$, puis un rectangle de $${c}$ sur $${b - d}$.`], [r`$${a - c} \times ${d} + ${a} \times ${b - d}$`, r`Un découpage horizontal : un rectangle de $${a - c}$ sur $${d}$, posé sur un rectangle de $${a}$ sur $${b - d}$.`]],
      fausses: [[r`$${a} \times ${b} + ${c} \times ${d}$`, 'Le rectangle manquant est ajouté au lieu d\'être retiré.'], [r`$2 \times (${a} + ${b})$`, 'Ce calcul donne le périmètre de la figure, et non son aire.'], [r`$${a - c} \times ${b} + ${a} \times ${b - d}$`, r`Les deux rectangles se chevauchent : la partie de $${a - c}$ sur $${b - d}$ est comptée deux fois.`], [r`$${a - c} \times ${d} + ${c} \times ${b - d}$`, r`Il manque le rectangle de $${a - c}$ sur $${b - d}$, en bas à gauche.`]].filter(([t]) => !t.startsWith('$2 \\times (') || 2 * (a + b) !== a * b - c * d),
      indice: 'Dessinez le découpage qui correspond à chaque calcul.', indice2: r`Le rectangle complet mesure $${a}$ cm sur $${b}$ cm. Les morceaux ne doivent ni se chevaucher ni laisser de vide.`
    });
  };
const aireVersPerimetre = () => {
    const n = rnd(2, 6), c = rnd(3, 12), A = n * c * c, P = 2 * (n + 1) * c, inv = rnd(0, 1);
    return exo({
      title: inv ? 'Du périmètre à l\'aire d\'un assemblage de carrés' : 'De l\'aire au périmètre d\'un assemblage de carrés', skill: 'Passer par la longueur d\'un côté', statement: r`On aligne $${n}$ carrés identiques, côte à côte. Ils forment un rectangle ${inv ? r`de $${P}$ cm de périmètre` : r`d'aire $${A}$ cm²`}.

**${inv ? 'Quelle est l\'aire du rectangle, en cm² ?' : 'Quel est le périmètre du rectangle, en cm ?'}**`, answer: String(inv ? A : P), placeholder: inv ? 'En cm²' : 'En cm',
      hint1: 'Cherchez d\'abord le côté d\'un carré. Un croquis aide.', hint2: inv ? r`Sur le tour du rectangle, combien de côtés de carrés compte-t-on ?` : r`Quelle est l'aire d'un seul carré ? Et son côté ?`,
      solution: inv ? r`Le tour du rectangle est formé de $${n} + ${n} + 2 = ${2 * n + 2}$ côtés de carrés. Un côté mesure $${P} \div ${2 * n + 2} = ${c}$ cm.

L'aire est $${n} \times ${c}^2 = ${A}$ cm².` : r`Un carré a pour aire $${A} \div ${n} = ${c * c}$ cm², donc son côté mesure $${c}$ cm.

Le tour du rectangle est formé de $${2 * n + 2}$ côtés de carrés : $${2 * n + 2} \times ${c} = ${P}$ cm.

**Attention.** On ne multiplie pas par $${n}$ le périmètre d'un carré : les côtés intérieurs ne font pas partie du contour.`
    });
  };
const aireDifference = () => {
    const [m, c] = pick([[0, 2 * rnd(3, 12)], [1, 2 * rnd(3, 12)], [2, rnd(4, 15)]]), x = 50, y = 12, q = x + 140, s = y + 140;
    const F = [
      ['un disque qui touche les quatre côtés', `<circle cx="120" cy="82" r="70" fill="var(--bg-card, #ffffff)" stroke="${C.t}" stroke-width="1.6"/>`, r`Le disque a pour rayon $${c / 2}$ cm : son aire est $\pi \times ${c / 2}^2 = ${c * c / 4}\pi$ cm².`, c * c / 4],
      ['deux demi-disques dont les diamètres sont le côté de gauche et le côté de droite', `<path d="M ${x} ${y} A 70 70 0 0 1 ${x} ${s} Z" fill="var(--bg-card, #ffffff)" stroke="${C.t}" stroke-width="1.6"/><path d="M ${q} ${y} A 70 70 0 0 0 ${q} ${s} Z" fill="var(--bg-card, #ffffff)" stroke="${C.t}" stroke-width="1.6"/>`, r`Les deux demi-disques forment un disque de rayon $${c / 2}$ cm : leur aire totale est $${c * c / 4}\pi$ cm².`, c * c / 4],
      ['un quart de disque dont le centre est un sommet et dont le rayon est le côté du carré', `<path d="M ${x} ${s} L ${x} ${y} A 140 140 0 0 1 ${q} ${s} Z" fill="var(--bg-card, #ffffff)" stroke="${C.t}" stroke-width="1.6"/>`, r`Le quart de disque a pour rayon $${c}$ cm : son aire est $\pi \times ${c}^2 \div 4 = ${nb(c * c / 4)}\pi$ cm².`, c * c / 4]
    ][m];
    const w = c * c - F[3] * Math.PI;
    if (Math.abs(w * 10 % 1 - 0.5) < 0.03) return aireDifference();
    return exo({
      title: 'Aire par différence avec un disque', skill: 'Décomposer une figure pour calculer une aire', statement: `La figure est un carré de $${c}$ cm de côté, dont on a retiré ${F[0]}. La partie restante est coloriée.${svg(240, 176, `Carré de côté ${c} cm, colorié, dont on a retiré ${F[0]}.`, po([[x, y], [q, y], [q, s], [x, s]], C.t, C.b, 0.3, 2) + F[1] + tx(120, 170, `${c} cm`))}**Quelle est l'aire de la partie coloriée, en cm² ?** *(arrondir au dixième)*`,
      answer: rep(Math.round(w * 10) / 10), placeholder: 'Arrondie au dixième', hint1: 'Calculez l\'aire du carré, puis l\'aire de la partie retirée.', hint2: r`L'aire d'un disque de rayon $r$ est $\pi r^2$. Gardez $\pi$ dans les calculs et n'arrondissez qu'à la fin.`,
      solution: r`Le carré a pour aire $${c}^2 = ${c * c}$ cm². ${F[2]}

Partie coloriée : $${c * c} - ${nb(F[3])}\pi \approx ${nb(Math.round(w * 10) / 10)}$ cm².

**Contrôle.** La partie retirée occupe environ $79\,\%$ du carré : il doit en rester un peu plus d'un cinquième.`
    });
  };
const maquette = () => {
    const e = pick([20, 25, 50, 100, 200]), v = rnd(0, 1); let a, res;
    if (v) { do { a = rnd(1, 60) * 10 * pick([1, 5, 10]); res = a * 1e6 / e ** 3; } while (res < 1 || res > 9999 || Math.abs(res * 10 - Math.round(res * 10)) > 1e-9); } else { do { a = rnd(12, 480); res = a * 1e4 / e ** 2; } while (res < 1 || Math.abs(res * 10 - Math.round(res * 10)) > 1e-9); }
    return exo({
      title: 'Aires et volumes sur une maquette', skill: 'Utiliser une échelle pour une aire ou un volume', statement: r`La maquette d'une école est à l'échelle $${frac(1, e)}$. ${v ? r`Le gymnase réel a un volume de $${nb(a)}$ m³.

**Quel est le volume du gymnase sur la maquette, en cm³ ?**` : r`La cour réelle a une aire de $${nb(a)}$ m².

**Quelle est l'aire de la cour sur la maquette, en cm² ?**`}`, answer: rep(res), placeholder: v ? 'En cm³' : 'En cm²',
      hint1: r`Les longueurs sont divisées par $${e}$. Par combien ${v ? 'les volumes' : 'les aires'} sont-${v ? 'ils' : 'elles'} divisé${v ? 's' : 'es'} ?`, hint2: v ? r`Divisez par $${e}^3$ et utilisez $1$ m³ $= 1\,000\,000$ cm³.` : r`Divisez par $${e}^2$ et utilisez $1$ m² $= 10\,000$ cm².`,
      solution: v ? r`Le volume réel est $${nb(a)} \times 1\,000\,000 = ${nb(a * 1e6)}$ cm³. Les volumes sont divisés par $${e}^3 = ${nb(e ** 3)}$.

Sur la maquette : $${nb(a * 1e6)} \div ${nb(e ** 3)} = ${nb(res)}$ cm³.` : r`L'aire réelle est $${nb(a)} \times 10\,000 = ${nb(a * 1e4)}$ cm². Les aires sont divisées par $${e}^2 = ${nb(e ** 2)}$.

Sur la maquette : $${nb(a * 1e4)} \div ${nb(e ** 2)} = ${nb(res)}$ cm².

**Attention.** Diviser l'aire par $${e}$ serait une erreur : c'est la longueur **et** la largeur qui sont divisées par $${e}$.`
    });
  };
const boiteDecoupee = () => {
    let a, b, c, V; do { a = 5 * rnd(5, 12); b = 5 * rnd(4, 10); c = pick([4, 5, 6, 8, 10]); V = (a - 2 * c) * (b - 2 * c) * c; } while (a <= b || b - 2 * c < 5);
    return exo({
      title: 'Boîte fabriquée avec une plaque', skill: 'Modéliser un patron et convertir un volume', statement: r`Dans une plaque rectangulaire de $${a}$ cm sur $${b}$ cm, on découpe un carré de $${c}$ cm de côté à chaque coin. On relève ensuite les bords pour former une boîte sans couvercle.

**Quelle est la contenance de cette boîte, en litres ?** *(valeur exacte)*`, answer: rep(V / 1000), placeholder: 'En litres',
      hint1: 'Faites un croquis de la plaque. Quelles sont les dimensions du fond de la boîte ?', hint2: r`On enlève $${c}$ cm **de chaque côté**. La hauteur de la boîte est $${c}$ cm, et $1$ L $= 1\,000$ cm³.`,
      solution: r`Le fond mesure $${a} - 2 \times ${c} = ${a - 2 * c}$ cm sur $${b} - 2 \times ${c} = ${b - 2 * c}$ cm. La hauteur est $${c}$ cm.

Volume : $${a - 2 * c} \times ${b - 2 * c} \times ${c} = ${nb(V)}$ cm³, soit $${nb(V / 1000)}$ L.`
    });
  };
const transvaser = () => {
    let r1, r2, h, H; do { r1 = rnd(2, 12); r2 = rnd(3, 15); h = rnd(4, 30); H = h * r1 * r1 / r2 / r2; } while (r1 === r2 || Math.abs(H * 10 - Math.round(H * 10)) > 1e-9 || H < 1 || H > 60);
    return exo({
      title: 'Transvaser l\'eau d\'un cylindre dans un autre', skill: 'Écrire l\'égalité de deux volumes', statement: r`Un vase cylindrique de $${r1}$ cm de rayon contient de l'eau sur une hauteur de $${h}$ cm. On verse toute cette eau dans un autre vase cylindrique, vide, de $${r2}$ cm de rayon. Elle ne déborde pas.

**Quelle hauteur l'eau atteint-elle, en centimètres ?**`, answer: rep(H), placeholder: 'En cm',
      hint1: 'Qu\'est-ce qui ne change pas quand on transvase l\'eau ?', hint2: r`Écrivez $\pi \times ${r1}^2 \times ${h} = \pi \times ${r2}^2 \times h$ : le nombre $\pi$ se simplifie.`,
      solution: r`Le volume d'eau est le même : $\pi \times ${r1}^2 \times ${h} = \pi \times ${r2}^2 \times h$.

On simplifie par $\pi$ : $${nb(r1 * r1 * h)} = ${r2 * r2}h$, donc $h = ${nb(H)}$ cm.

**Contrôle.** Le second vase est plus ${r2 > r1 ? 'large' : 'étroit'} : le niveau est ${r2 > r1 ? 'plus bas' : 'plus haut'}. La hauteur est multipliée par le **carré** du rapport des rayons.`
    });
  };
const tour = () => {
    let al, d, h; do { al = rnd(20, 38); d = 5 * rnd(3, 16); h = d * Math.tan(al * Math.PI / 180) / (1 - Math.tan(al * Math.PI / 180)); } while (Math.abs(h % 1 - 0.5) < 0.06 || h > 120 || h < 8);
    const t = Math.tan(al * Math.PI / 180), H = 110, X = 296, B = [X - H, 130], A = [X - H / t < 18 ? 18 : X - H / t, 130], S = [X, 20], P = [X, 130], v = Math.round(h);
    return exo({
      title: 'Hauteur d\'une tour vue sous deux angles', skill: 'Mettre en équation un problème de trigonométrie', statement: `Depuis le point $A$, on voit le sommet $S$ d'une tour sous un angle de $${al}°$. On avance de $${d}$ m vers la tour, jusqu'au point $B$ : on le voit alors sous un angle de $45°$. La figure n'est pas à l'échelle.${svg(330, 158, `Tour verticale PS, avec P à son pied. Les points A, B et P sont alignés sur le sol. L’angle PAS mesure ${al} degrés, l’angle PBS mesure 45 degrés, et AB mesure ${d} m.`, ln(8, 130, 320, 130, C.m) + ln(...P, ...S, C.r, 3) + ln(...A, ...S, C.b) + ln(...B, ...S, C.b) + droit(P, S, A, 9) + arc(A, P, S, 26, C.b, `${al}°`, 1.7) + arc(B, P, S, 20, C.b, '45°', 1.8) + tx(A[0], 148, 'A') + tx(B[0], 148, 'B') + tx(P[0], 148, 'P') + tx(S[0] + 11, 22, 'S') + tx((A[0] + B[0]) / 2, 148, `${d} m`, C.t, 'middle', 13))}**Quelle est la hauteur de la tour, arrondie au mètre ?**`,
      answer: String(v), placeholder: 'En mètres, arrondie à l\'unité', hint1: r`Que peut-on dire du triangle $PBS$ ? Comparez $PB$ et $PS$.`, hint2: r`Notez $h$ la hauteur. Alors $PA = ${d} + h$, et $\tan(${al}°) = \dfrac{h}{${d} + h}$.`,
      solution: r`Le triangle $PBS$ est rectangle en $P$ avec un angle de $45°$ : il est isocèle, donc $PB = PS = h$.

Dans le triangle $PAS$, rectangle en $P$ : $\tan(${al}°) = \dfrac{h}{${d} + h}$, donc $h = (${d} + h)\tan(${al}°)$.

On isole $h$ : $h(1 - \tan(${al}°)) = ${d}\tan(${al}°)$, donc $h = \dfrac{${d}\tan(${al}°)}{1 - \tan(${al}°)} \approx ${v}$ m.`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-08'(tier) {
      return tire(tier, {
        1: [paralleloInutile, petitesFigures, escalierPerimetre], 2: [triangleInutile, proceduresL, () => prevoir(ELEVE_08)],
        3: [aireVersPerimetre, aireDifference, () => analyser(ELEVE_08), () => juger(AFFIRM_08, 3), () => ordonner(pick(PREUVES_08))], 4: [maquette, boiteDecoupee, transvaser, () => juger(AFFIRM_08, 4), () => ordonner(pick(PREUVES_08))]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-08"] = "c2aaec";
