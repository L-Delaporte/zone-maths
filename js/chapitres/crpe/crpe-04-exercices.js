// Fichier généré par scripts/build_chapters.js d'après js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-04': ['5N5', '4N5', 'N2', 'N2bis', 'N4']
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
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const net = (x) => +Number(x).toFixed(8);
const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
const rep = (x) => String(net(x)).replace('.', ',');
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
const aff = (a, b, x = 'x') => `${a === 1 ? '' : a === -1 ? '-' : nb(a)}${x}${b ? ' ' + pm(b) : ''}`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
const po = (pts, c = C.t, fill = 'none', op = 0.15, w = 1.8) => `<polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const casEleve = (sujets) => {
    const s = pick(sujets), regle = pick(s.regles), voir = s.affiche || ((v) => nb(v)), calcul = (d) => (s.texte ? s.montre(d) : `$${s.montre(d)}$`), p = [];
    for (let k = 0; k < 20000 && p.length < 3; k++) {
      const d = s.tirer(), v = [...s.regles.map((x) => x.f(d)), s.juste.f(d)];
      if (v.some((x) => typeof x === 'number' && (!Number.isFinite(x) || Math.abs(x - +x.toFixed(4)) > 1e-9 || (!s.decimal && Math.abs(x - Math.round(x)) > 1e-9)))) continue;
      if (new Set(v.map(voir)).size < v.length || (s.valide && !s.valide(d)) || p.some((q) => s.montre(q) === s.montre(d))) continue;
      p.push(d);
    }
    if (p.length < 3) throw new Error('règle fausse : données introuvables');
    const lignes = p.slice(0, 2).map((d) => `- ${calcul(d)} : il répond **$${voir(regle.f(d))}$**.`).join('\n');
    return { s, regle, voir, p, lignes, calcul };
  };
const analyser = (sujets) => {
    const { s, regle, voir, p, lignes, calcul } = casEleve(sujets);
    return qcm({
      title: 'Trouver la règle fausse d\'un élève', skill: 'Analyser l\'erreur d\'un élève à partir de ses réponses',
      statement: `${s.consigne} Voici deux réponses du même élève.\n\n${lignes}\n\n**Quelle règle fausse explique ses deux réponses ?**`,
      options: [regle.t].concat(s.regles.filter((x) => x !== regle).map((x) => x.t)),
      hint1: 'Cherchez d\'abord la réponse juste, puis essayez chaque règle sur le premier calcul.', hint2: s.piste,
      solution: `**La règle de l'élève.** ${regle.t} Sur les deux calculs, elle donne bien $${voir(regle.f(p[0]))}$ puis $${voir(regle.f(p[1]))}$. Les autres règles donnent d'autres nombres.\n\n**Réponses justes.** ${p.slice(0, 2).map((d) => `${calcul(d)} : $${voir(s.juste.f(d))}$`).join(' ; ')}. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
    });
  };
const prevoir = (sujets) => {
    const { s, regle, voir, p, lignes, calcul } = casEleve(sujets), v = regle.f(p[2]);
    return exo({
      title: 'Prévoir la réponse d\'un élève qui se trompe', skill: 'Reproduire une erreur d\'élève pour la comprendre',
      statement: `${s.consigne} Un élève applique toujours la même règle, qui est fausse.\n\n${lignes}\n\n**Que répondra-t-il pour ${s.texte ? 'le cas suivant' : calcul(p[2])} ?**${s.texte ? `\n\n- ${calcul(p[2])}` : ''}${s.note ? `\n\n*${s.note}*` : ''}`,
      answer: s.saisie ? s.saisie(v) : rep(v), placeholder: 'La réponse de l\'élève', ...(s.plus || {}),
      hint1: 'Ne donnez pas la réponse juste : cherchez comment l\'élève a obtenu ses deux réponses.', hint2: s.piste,
      solution: `**La règle de l'élève.** ${regle.t}\n\nPour ${s.texte ? 'le dernier cas' : calcul(p[2])}, elle donne $${voir(v)}$. La réponse juste est $${voir(s.juste.f(p[2]))}$. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
    });
  };
const juger = (b, tier) => {
    const n = tier === 4 ? 5 : 4, k = rnd(1, n - 1), prop = (v) => ([t, p]) => ({ t, v, p });
    return G._multiQuestion({
      titre: b.titre, competence: 'Juger une affirmation et le justifier', sujet: b.sujet,
      propositions: G.shuffle(b.vrais.slice()).slice(0, k).map(prop(true)).concat(G.shuffle(b.faux.slice()).slice(0, n - k).map(prop(false))),
      indice: b.indice || 'Pour chaque affirmation, cherchez un contre-exemple. Un seul suffit pour montrer qu\'elle est fausse.', indice2: b.indice2
    });
  };
const procedures = (o) => {
    const k = rnd(1, Math.min(3, o.justes.length));
    return G._multiQuestion({
      titre: o.titre, competence: 'Comparer des procédures de calcul', sujet: o.sujet,
      propositions: G.shuffle(o.justes.slice()).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(G.shuffle(o.fausses.slice()).slice(0, 4 - k).map(([t, p]) => ({ t, v: false, p }))),
      indice: o.indice, indice2: o.indice2
    });
  };
const ordonner = (o) => G._orderQuestion(Object.assign({ indice: 'Cherchez d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.' }, o));
const MOTIFS = [
    { f: [0, 4, 1], c: (n) => [[0, 0]].concat(...Array.from({ length: n }, (_, i) => [[i + 1, 0], [-i - 1, 0], [0, i + 1], [0, -i - 1]])), d: r`un carreau central et quatre branches de $n$ carreaux` },
    { f: [0, 2, 1], c: (n) => [[0, 0]].concat(...Array.from({ length: n }, (_, i) => [[i + 1, 0], [0, -i - 1]])), d: r`un carreau dans l'angle et deux branches de $n$ carreaux` },
    { f: [0, 3, 1], c: (n) => [[0, 0]].concat(...Array.from({ length: n }, (_, i) => [[i + 1, 0], [-i - 1, 0], [0, i + 1]])), d: r`un carreau central et trois branches de $n$ carreaux` },
    { f: [0, 2, 3], c: (n) => [[0, 0], [1, 0], [2, 0]].concat(...Array.from({ length: n }, (_, i) => [[0, -i - 1], [2, -i - 1]])), d: r`une base de trois carreaux et deux colonnes de $n$ carreaux` },
    { f: [0, 3, 2], c: (n) => [[-1, 0], [n, 0]].concat(...Array.from({ length: n }, (_, i) => [[i, 0], [i, 1], [i, -1]])), d: r`$n$ colonnes de trois carreaux et un carreau à chaque bout` }
  ];
const MOTIFS2 = [
    { f: [1, 1, 0], c: (n) => [].concat(...Array.from({ length: n + 1 }, (_, i) => Array.from({ length: n }, (__, j) => [i, j]))), d: r`$n$ lignes de $n + 1$ carreaux, soit $n(n + 1)$`, e: 'n(n + 1)' },
    { f: [1, 2, 0], c: (n) => [].concat(...Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, j) => [i, j])), ...Array.from({ length: n }, (_, i) => [[i, n + 0.4], [n + 0.4, i]])), d: r`un carré de $n$ sur $n$, une rangée de $n$ carreaux en dessous et une colonne de $n$ carreaux à droite`, e: 'n^2 + 2n' },
    { f: [1, 0, 4], c: (n) => [].concat(...Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, j) => [i, j]))).concat([[-1, -1], [n, -1], [-1, n], [n, n]]), d: r`un carré de $n$ sur $n$ et quatre carreaux de coin`, e: 'n^2 + 4' }
  ];
const motifSvg = (m) => {
    const T = 13, blocs = [1, 2, 3].map((n) => m.c(n)); let x = 8, H = 0, body = ''; const haut = blocs.map((c) => [Math.min(...c.map((p) => p[1])), Math.max(...c.map((p) => p[1]))]), hmax = Math.max(...haut.map(([a, b]) => b - a + 1)) * T;
    blocs.forEach((c, k) => {
      const x0 = Math.min(...c.map((p) => p[0])), L = (Math.max(...c.map((p) => p[0])) - x0 + 1) * T, dx = Math.max(0, (52 - L) / 2), b = haut[k][1];
      body += `<g>${c.map(([i, j]) => `<rect x="${f1(x + dx + (i - x0) * T)}" y="${f1(8 + hmax + (j - b - 1) * T)}" width="${T}" height="${T}" fill="${C.b}" fill-opacity="0.3" stroke="${C.b}" stroke-width="1.4"/>`).join('')}</g>` + tx(x + dx + L / 2, hmax + 28, `étape ${k + 1}`, C.t, 'middle', 13);
      x += Math.max(52, L) + 26; H = hmax + 38;
    });
    return svg(x - 16, H, `Trois premières étapes d’un motif de carreaux : ${m.d.replace(/\$/g, '').replace('n(n + 1)', 'n fois n + 1')}, à l’étape n.`, body);
  };
const lin = ([, b, c]) => `${b}n + ${c}`;
const motifCompte = () => {
    const m = pick(MOTIFS), n = rnd(5, 12), v = m.f[1] * n + m.f[2];
    return exo({
      title: 'Motif évolutif : compter à une étape', skill: 'Prolonger une suite de motifs',
      statement: `On construit une suite de motifs avec des carreaux, toujours de la même façon.${motifSvg(m)}**Combien de carreaux faut-il à l'étape $${n}$ ?**`, answer: String(v), placeholder: 'Un entier',
      hint1: 'Combien de carreaux ajoute-t-on d\'une étape à la suivante ?', hint2: r`Le motif se compose ainsi, à l'étape $n$ : ${m.d}.`,
      solution: r`On compte $${[1, 2, 3].map((k) => m.f[1] * k + m.f[2]).join('$, $')}$ carreaux aux trois premières étapes : on en ajoute $${m.f[1]}$ à chaque fois.

À l'étape $n$, on voit ${m.d}. À l'étape $${n}$, il y a donc $${m.f[1]} \times ${n} + ${m.f[2]} = ${v}$ carreaux.`
    });
  };
const motifExpr = () => {
    const m = pick(MOTIFS);
    return exo({
      title: 'Motif évolutif : écrire l\'expression en n', skill: 'Produire une expression littérale',
      statement: `On construit une suite de motifs avec des carreaux, toujours de la même façon.${motifSvg(m)}**Exprimer, en fonction de $n$, le nombre de carreaux à l'étape $n$.** *(expression réduite)*`, answer: lin(m.f), answerType: 'developpement', placeholder: 'Ex. : 5n + 2',
      hint1: 'Repérez ce qui ne change pas d\'une étape à l\'autre, et ce qui grandit.', hint2: r`On ajoute $${m.f[1]}$ carreaux à chaque étape : l'expression commence par $${m.f[1]}n$.`,
      solution: r`À l'étape $n$, on voit ${m.d}. Il y a donc $${lin(m.f)}$ carreaux.

**Contrôle.** Pour $n = 3$ : $${m.f[1]} \times 3 + ${m.f[2]} = ${3 * m.f[1] + m.f[2]}$, comme sur le dessin.`
    });
  };
const motifEtape = () => {
    const m = pick(MOTIFS), n = rnd(18, 90), T = m.f[1] * n + m.f[2];
    return exo({
      title: 'Motif évolutif : retrouver l\'étape', skill: 'Résoudre une équation issue d\'un motif',
      statement: `On construit une suite de motifs avec des carreaux, toujours de la même façon.${motifSvg(m)}Une étape utilise exactement $${T}$ carreaux. **Laquelle ?**`, answer: String(n), placeholder: 'Un numéro d\'étape',
      hint1: r`Écrivez d'abord le nombre de carreaux à l'étape $n$.`, hint2: r`Résolvez $${lin(m.f)} = ${T}$.`,
      solution: r`À l'étape $n$, on voit ${m.d} : il y a $${lin(m.f)}$ carreaux.

$${lin(m.f)} = ${T}$ donne $${m.f[1]}n = ${T - m.f[2]}$, donc $n = ${n}$. C'est l'étape $${n}$.`
    });
  };
const motifExprs = () => {
    const m = pick(MOTIFS), [, a, b] = m.f, w = r`Développée, elle donne $${lin(m.f)}$ : elle convient à toutes les étapes.`, no = (t, v1, v2) => r`${t} À l'étape $1$, elle donne $${v1}$ et à l'étape $2$, $${v2}$, au lieu de $${a + b}$ et $${2 * a + b}$.`;
    const J = [[`$${a}n + ${b}$`, r`C'est la lecture directe du motif : ${m.d}.`], [`$${a + b} + ${a}(n - 1)$`, r`$${a + b}$ carreaux à l'étape $1$, puis $${a}$ de plus à chacune des $n - 1$ étapes suivantes. ${w}`], [`$${a}(n + 1) ${pm(b - a)}$`.replace(' + 0$', '$'), w], [`$n + ${a - 1 > 1 ? a - 1 : ''}n + ${b}$`, w]];
    const F = [[`$n + ${a}$`, no('« On ajoute ' + a + ' à chaque étape » donne le passage d\'une étape à la suivante, pas le nombre à l\'étape $n$.', 1 + a, 2 + a)], [`$${a + b}n$`, no('Le nombre de carreaux n\'est pas proportionnel au numéro de l\'étape.', a + b, 2 * (a + b))], [`$${a}n + ${a + b}$`, no('Le motif de l\'étape 1 a été compté en plus.', 2 * a + b, 3 * a + b)], [`$${a}(n + ${b})$`, no('Le terme constant ne doit pas être multiplié.', a * (1 + b), a * (2 + b))]];
    return procedures({
      titre: 'Motif évolutif : comparer les expressions d\'élèves', sujet: `On construit une suite de motifs avec des carreaux, toujours de la même façon. Des élèves proposent une expression du nombre de carreaux à l'étape $n$.${motifSvg(m)}`,
      justes: J, fausses: F, indice: 'Testez chaque expression avec les étapes 1, 2 et 3 du dessin, puis développez-la.', indice2: r`Le nombre de carreaux augmente de $${a}$ à chaque étape ; il vaut $${a + b}$ à l'étape $1$.`
    });
  };
const motifCarre = () => {
    const m = pick(MOTIFS2), n = rnd(8, 20), v = m.f[0] * n * n + m.f[1] * n + m.f[2];
    return exo({
      title: 'Motif évolutif : un motif qui grandit de plus en plus vite', skill: 'Modéliser un motif par une expression du second degré',
      statement: `On construit une suite de motifs avec des carreaux, toujours de la même façon.${motifSvg(m)}**Combien de carreaux faut-il à l'étape $${n}$ ?**`, answer: String(v), placeholder: 'Un entier',
      hint1: 'L\'ajout change d\'une étape à l\'autre : cherchez plutôt comment le motif est composé.', hint2: r`À l'étape $n$, on voit ${m.d}.`,
      solution: r`On compte $${[1, 2, 3].map((k) => m.f[0] * k * k + m.f[1] * k + m.f[2]).join('$, $')}$ carreaux aux trois premières étapes. On n'ajoute pas toujours le même nombre : l'expression n'est pas de la forme $an + b$.

À l'étape $n$, on voit ${m.d}. Le nombre de carreaux est donc $${m.e}$.

Pour $n = ${n}$, on trouve $${v}$.`
    });
  };
const ELEVE_04 = [
    {
      consigne: 'On demande de développer une expression.', tirer: () => [rnd(3, 7), rnd(2, 9)], valide: ([k, a]) => k !== a, montre: ([k, a]) => `${k}(x + ${a})`, affiche: ([p, q]) => aff(p, q), saisie: ([p, q]) => aff(p, q), plus: { answerType: 'developpement', placeholder: 'Ex. : 3x + 5' },
      juste: { f: ([k, a]) => [k, k * a], t: 'Le facteur multiplie chacun des deux termes de la parenthèse.' },
      regles: [
        { t: 'Il multiplie seulement le premier terme de la parenthèse.', f: ([k, a]) => [k, a], o: 'Il s\'arrête au premier produit. Un rectangle coupé en deux morceaux montre les deux aires à calculer.' },
        { t: 'Il multiplie seulement le second terme de la parenthèse.', f: ([k, a]) => [1, k * a], o: 'Il ne voit pas de nombre à multiplier devant la lettre. On peut lui faire écrire $1 \\times x$, ou tester avec $x = 10$.' },
        { t: 'Il multiplie le premier terme, mais ajoute le facteur au second.', f: ([k, a]) => [k, k + a], o: 'Il mélange les deux opérations. On lui fait écrire tous les signes de multiplication.' },
        { t: 'Il multiplie tous les nombres entre eux et garde la lettre.', f: ([k, a]) => [k * a, 0], o: 'Il réunit des termes de nature différente. Tester avec $x = 10$ montre que les deux expressions ne sont pas égales.' }
      ], piste: r`Remplacez $x$ par $0$ : quel nombre reste-t-il ? Puis regardez le coefficient de $x$.`
    },
    {
      consigne: 'On demande de résoudre une équation.', tirer: () => [rnd(2, 6), rnd(2, 8)], montre: ([a, c]) => `${a}x = ${a * a * c}`,
      juste: { f: ([a, c]) => a * c, t: 'On divise les deux membres par le coefficient de $x$.' },
      regles: [
        { t: 'Il soustrait le coefficient de $x$.', f: ([a, c]) => a * a * c - a, o: r`Il lit $3x$ comme $3 + x$. On lui demande : « Trois fois quel nombre donne $12$ ? »` },
        { t: 'Il multiplie par le coefficient de $x$.', f: ([a, c]) => a * a * a * c, o: 'Il sait que la multiplication intervient, mais n\'utilise pas l\'opération contraire. On lui fait vérifier en remplaçant $x$.' },
        { t: 'Il ajoute le coefficient de $x$.', f: ([a, c]) => a * a * c + a, o: 'Il a retenu que « ça change de signe en passant de l\'autre côté ». On remplace cette formule par « la même opération des deux côtés ».' },
        { t: 'Il divise deux fois par le coefficient de $x$.', f: ([, c]) => c, o: 'Il refait l\'opération à la seconde ligne sans relire la première. La vérification dans l\'équation de départ montre l\'erreur.' }
      ], piste: 'Essayez les quatre opérations entre le coefficient et le second membre.'
    }
  ];
const AFFIRM_04 = {
    titre: 'Calcul littéral : juger des affirmations', sujet: 'Les lettres désignent des nombres quelconques.', indice2: r`Remplacez la lettre par $0$, par $10$, puis par $-1$. Pour une équation, vérifiez aussi qu'aucune solution n'a disparu.`,
    vrais: [
      [r`Pour tout nombre $x$, $(x + 3)^2 = x^2 + 6x + 9$.`, r`C'est l'identité $(a + b)^2 = a^2 + 2ab + b^2$ avec $a = x$ et $b = 3$.`],
      [r`Si $a \times b = 0$, alors $a = 0$ ou $b = 0$.`, r`C'est la propriété du produit nul.`],
      [r`Pour tout nombre $x$, $-(x - 4) = 4 - x$.`, r`Le signe moins change le signe des deux termes : $-x + 4$.`],
      [r`Pour tout entier $n$, $(n + 1)^2 - n^2$ est un nombre impair.`, r`$(n + 1)^2 - n^2 = 2n + 1$.`],
      [r`Ajouter un même nombre aux deux membres d'une équation ne change pas ses solutions.`, r`On revient à l'équation de départ en soustrayant ce nombre.`],
      [r`Pour tout nombre $x$, $(x - 5)(x + 5) = x^2 - 25$.`, r`C'est l'identité $(a - b)(a + b) = a^2 - b^2$.`]
    ],
    faux: [
      [r`Pour tous nombres $a$ et $b$, $(a + b)^2 = a^2 + b^2$.`, r`Contre-exemple : $(1 + 1)^2 = 4$, mais $1^2 + 1^2 = 2$. Il manque $2ab$.`],
      [r`Pour tout nombre $x$, $2x + 3 = 5x$.`, r`Contre-exemple : pour $x = 10$, on trouve $23$ et $50$.`],
      [r`L'équation $x^2 = 9$ a une seule solution, $3$.`, r`$(-3)^2 = 9$ aussi : il y a deux solutions.`],
      [r`Si $-2x > 6$, alors $x > -3$.`, r`Diviser par un nombre négatif change le sens : $x < -3$. Pour $x = 0$, on a $0 > 6$, ce qui est faux.`],
      [r`Pour résoudre $x^2 = 5x$, on peut diviser par $x$ : la seule solution est $5$.`, r`On perd la solution $0$. En factorisant, $x(x - 5) = 0$ donne $0$ et $5$.`],
      [r`Pour tout nombre $x$, $-x$ est un nombre négatif.`, r`Contre-exemple : si $x = -4$, alors $-x = 4$.`]
    ]
  };
const PREUVES_04 = [
    () => { const a = rnd(3, 9); return {
      titre: 'Ordonner une preuve : un programme de calcul', sujet: r`Programme : choisir un nombre ; lui ajouter $${a}$ ; multiplier le résultat par le nombre choisi ; soustraire $${a}$ fois le nombre choisi. On veut démontrer que l'on obtient toujours le carré du nombre choisi.`,
      etapes: [r`On note $x$ le nombre choisi.`, r`On lui ajoute $${a}$ : on obtient $x + ${a}$.`, r`On multiplie cette somme par le nombre choisi : $x(x + ${a})$.`, r`On soustrait $${a}x$ de ce produit : $x(x + ${a}) - ${a}x$.`, r`On développe et on réduit : $x^2 + ${a}x - ${a}x = x^2$, le carré du nombre choisi.`],
      retenir: r`Des essais donnent l'idée. Seul le calcul avec une lettre prouve le résultat pour tous les nombres.` }; },
    () => ({
      titre: 'Ordonner une preuve : le carré d\'une somme', sujet: r`On veut démontrer que, pour tous nombres $a$ et $b$, $(a + b)^2 = a^2 + 2ab + b^2$.`,
      etapes: [r`Par définition du carré, $(a + b)^2 = (a + b)(a + b)$.`, r`On distribue la première parenthèse de ce produit : $a(a + b) + b(a + b)$.`, r`On développe les deux produits obtenus : $a^2 + ab + ba + b^2$.`, r`Dans cette somme, $ab$ et $ba$ sont égaux : on les réunit en $2ab$.`, r`On obtient $(a + b)^2 = a^2 + 2ab + b^2$.`],
      retenir: r`Le terme $2ab$ correspond aux deux rectangles du carré de côté $a + b$ : c'est celui que les élèves oublient.`
    }),
    () => { const a = rnd(3, 9); return {
      titre: 'Ordonner une résolution : ne pas perdre de solution', sujet: r`On veut résoudre l'équation $x^2 = ${a}x$ sans perdre de solution.`,
      etapes: [r`On retranche $${a}x$ aux deux membres : $x^2 - ${a}x = 0$.`, r`On met $x$ en facteur dans le membre de gauche : $x(x - ${a}) = 0$.`, r`Ce produit est nul si et seulement si l'un de ses facteurs est nul.`, r`Le premier facteur donne $x = 0$, le second $x - ${a} = 0$, soit $x = ${a}$.`, r`L'équation a donc deux solutions : $0$ et $${a}$.`],
      retenir: r`Diviser les deux membres par $x$ ferait disparaître la solution $0$. On factorise.` }; }
  ];
const testerEgalite = () => {
    const a = rnd(2, 6), b = rnd(2, 9), x = pick([10, 5, 4]), [g, d, vg, vd] = pick([[`${a}x + ${b}`, `${a + b}x`, a * x + b, (a + b) * x], [`${a}(x + ${b})`, `${a}x + ${b}`, a * (x + b), a * x + b], [`(x + ${b})^2`, `x^2 + ${b * b}`, (x + b) ** 2, x * x + b * b]]);
    return exo({
      title: 'Tester l\'égalité écrite par un élève', skill: 'Réfuter une égalité en remplaçant la lettre par un nombre',
      statement: r`Un élève écrit : « Pour tout nombre $x$, $${g} = ${d}$. » Pour lui montrer que c'est faux, on remplace $x$ par $${x}$ dans les deux membres.

**Quel est l'écart entre les deux nombres obtenus ?** *(nombre positif)*`, answer: String(Math.abs(vg - vd)), placeholder: 'Un entier',
      hint1: r`Calculez séparément le membre de gauche et le membre de droite pour $x = ${x}$.`, hint2: 'Respectez les priorités : puissances et parenthèses d\'abord, puis multiplications.',
      solution: r`Pour $x = ${x}$, le membre de gauche vaut $${nb(vg)}$ et le membre de droite $${nb(vd)}$. L'écart est $${Math.abs(vg - vd)}$ : les deux nombres sont différents.

Un seul contre-exemple suffit : l'égalité n'est pas vraie pour tout nombre $x$.`
    });
  };
const balance = (tier) => {
    const x = 5 * rnd(6, 30), m = rnd(2, 5), k = tier === 1 ? 0 : rnd(1, m - 1), u = 10 * rnd(2, 12), g = tier === 1 && rnd(0, 1) ? 0 : u, T = (m - k) * x + g;
    const boites = (cx, y, n, p) => { let s = ''; const L = n * 27 + (p ? 46 : 0); let X = cx - L / 2; for (let i = 0; i < n; i++, X += 27) s += `<rect x="${f1(X)}" y="${y - 24}" width="24" height="24" fill="${C.b}" fill-opacity="0.25" stroke="${C.b}" stroke-width="1.6"/>` + tx(X + 12, y - 7, '<tspan font-style="italic">x</tspan>', C.b); if (p) s += `<rect x="${f1(X)}" y="${y - 20}" width="44" height="20" rx="3" fill="${C.o}" fill-opacity="0.2" stroke="${C.o}" stroke-width="1.6"/>` + tx(X + 22, y - 5.5, `${p} g`, C.o, 'middle', 12); return s; };
    const mot = (n, p) => [n ? `${n} boîte${n > 1 ? 's' : ''}` : '', p ? `une masse de ${p} g` : ''].filter(Boolean).join(' et ');
    const fig = svg(370, 116, `Balance en équilibre. Plateau de gauche : ${mot(m, g)}. Plateau de droite : ${mot(k, T)}.`,
      ln(16, 60, 174, 60, C.t, 3) + ln(196, 60, 354, 60, C.t, 3) + ln(95, 60, 95, 74) + ln(275, 60, 275, 74) + ln(95, 74, 275, 74, C.t, 2.6) + po([[185, 74], [170, 106], [200, 106]], C.t, C.m, 0.2) + boites(95, 58, m, g) + boites(275, 58, k, T));
    return exo({
      title: 'Équation sur une balance', skill: 'Résoudre une équation en gardant l\'équilibre',
      statement: `La balance est en équilibre. Toutes les boîtes ont la même masse, $x$ grammes.${fig}**Quelle est la masse d'une boîte, en grammes ?**`, answer: String(x), placeholder: 'Un entier',
      hint1: tier === 1 ? 'Que peut-on retirer des deux plateaux sans rompre l\'équilibre ?' : 'Retirez d\'abord le même nombre de boîtes de chaque côté.', hint2: r`La balance traduit l'équation $${aff(m, g)} = ${k ? aff(k, T) : T}$.`,
      solution: r`L'équation est $${aff(m, g)} = ${k ? aff(k, T) : T}$.

${k ? r`On retire $${k}$ boîte${k > 1 ? 's' : ''} de chaque côté : $${aff(m - k, g)} = ${T}$. ` : ''}${g ? r`On retire $${g}$ g de chaque côté : $${aff(m - k, 0)} = ${T - g}$. ` : ''}${m - k > 1 ? r`On partage en $${m - k}$ : $x = ${x}$.` : r`On lit $x = ${x}$.`}

**Contrôle.** À gauche : $${m} \times ${x}${g ? ` + ${g}` : ''} = ${m * x + g}$ g ; à droite : $${k ? `${k > 1 ? `${k} \\times ` : ''}${x} + ${T} = ${k * x + T}` : T}$ g.`
    });
  };
const perimetreL = () => {
    const a = rnd(3, 9), b = rnd(1, 8, [a]), p = pick([1, 2]), g = aff(p, a), h = aff(1, b);
    const fig = svg(280, 180, `Figure en forme de L dont tous les angles sont droits. Le côté du bas, le plus long, mesure ${g.replace('x', ' x').trim()}. Le côté de gauche, le plus haut, mesure ${h}. Les autres longueurs ne sont pas données.`,
      po([[60, 14], [140, 14], [140, 80], [236, 80], [236, 146], [60, 146]], C.t, C.b, 0.14, 2) + tx(148, 168, g.replace(/x/, '<tspan font-style="italic">x</tspan>')) + tx(52, 84, h.replace(/x/, '<tspan font-style="italic">x</tspan>'), C.t, 'end'));
    return exo({
      title: 'Périmètre littéral d\'une figure en L', skill: 'Produire et réduire une expression littérale',
      statement: `Tous les angles de la figure sont droits. Les longueurs sont en centimètres.${fig}**Exprimer le périmètre de la figure en fonction de $x$.** *(expression développée et réduite)*`, answer: aff(2 * p + 2, 2 * a + 2 * b), answerType: 'developpement', placeholder: 'Ex. : 6x + 10',
      hint1: 'Les longueurs manquantes ne sont pas nécessaires : déplacez les côtés de l\'angle rentrant vers l\'extérieur.', hint2: 'Les deux petits côtés horizontaux du haut mesurent, à eux deux, autant que le côté du bas.',
      solution: r`Les côtés horizontaux du haut ont pour somme la longueur du bas, $${g}$. De même, les côtés verticaux de droite ont pour somme $${h}$. Le périmètre est donc celui d'un rectangle de côtés $${g}$ et $${h}$.

$2(${g}) + 2(${h}) = ${aff(2 * p, 2 * a)} + ${aff(2, 2 * b)} = ${aff(2 * p + 2, 2 * a + 2 * b)}$.`
    });
  };
const parametre = () => {
    const x = rnd(-5, 8, [0]), a = rnd(3, 8), b = rnd(1, 7, [a]), c = rnd(-9, 9, [0]), m = b * x + c - a * x;
    return exo({
      title: 'Choisir un coefficient pour imposer la solution', skill: 'Utiliser la définition d\'une solution',
      statement: r`Pour préparer un exercice, un professeur veut que l'équation $${a}x + m = ${aff(b, c)}$ ait pour solution $x = ${x}$.

**Quelle valeur doit-il donner au nombre $m$ ?**`, answer: String(m), placeholder: 'Un entier relatif',
      hint1: r`Dire que $${x}$ est solution, c'est dire que l'égalité est vraie quand on remplace $x$ par $${x}$.`, hint2: r`Remplacez $x$ par $${x}$ : il reste une équation dont l'inconnue est $m$.`,
      solution: r`On remplace $x$ par $${x}$ : $${a} \times ${par(x)} + m = ${b === 1 ? '' : `${b} \\times `}${par(x)} ${pm(c)}$, soit $${a * x} + m = ${b * x + c}$.

Donc $m = ${b * x + c} - ${par(a * x)} = ${m}$.

**Contrôle.** L'équation $${aff(a, m)} = ${aff(b, c)}$ équivaut à $${aff(a - b, 0)} = ${c - m}$, donc à $x = ${x}$.`
    });
  };
const signeProduit = () => {
    const a = rnd(-7, 4), b = rnd(a + 2, 9, [0]), op = pick(['<', '>', '\\leq', '\\geq']), large = op.length > 1, neg = op === '<' || op === '\\leq', t = (c) => (c === 0 ? 'x' : `(x ${pm(-c)})`);
    const ans = neg ? `${large ? '[' : ']'}${a} ; ${b}${large ? ']' : '['}` : `]-∞ ; ${a}${large ? ']' : '['} ∪ ${large ? '[' : ']'}${b} ; +∞[`, tex = ans.replace(/-∞/, '-\\infty').replace(/\+∞/, '+\\infty').replace('∪', '\\cup');
    return exo({
      title: 'Signe d\'un produit (Voie bac+5)', skill: 'Résoudre une inéquation à l\'aide d\'un tableau de signes',
      statement: r`**Résoudre** l'inéquation $${t(a)}${t(b)} ${op} 0$.

*Écrire l'ensemble des solutions avec des intervalles, par exemple [2 ; 5] ou ]-∞ ; 1[ ∪ ]4 ; +∞[.*`, answer: ans, answerType: 'intervalle', placeholder: 'Un intervalle ou une réunion',
      hint1: r`Pour quelles valeurs de $x$ chaque facteur s'annule-t-il ?`, hint2: r`Dressez un tableau de signes avec les valeurs $${a}$ et $${b}$. Le produit est négatif quand les deux facteurs sont de signes contraires.`,
      solution: r`Les facteurs s'annulent pour $x = ${a}$ et $x = ${b}$.

| Valeurs de $x$ | $x < ${a}$ | $${a} < x < ${b}$ | $x > ${b}$ |
|:---|:---:|:---:|:---:|
| Signe du premier facteur | $-$ | $+$ | $+$ |
| Signe du second facteur | $-$ | $-$ | $+$ |
| Signe du produit | $+$ | $-$ | $+$ |

On cherche les valeurs pour lesquelles le produit est ${neg ? 'négatif' : 'positif'}${large ? ' ou nul' : ', sans être nul'}. L'ensemble des solutions est $${tex}$. ${large ? 'Les bornes finies sont comprises, car le produit s\'y annule.' : 'Les bornes finies sont exclues, car le produit s\'y annule.'}`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-04'(tier) {
      return tire(tier, {
        1: [motifCompte, testerEgalite, balance], 2: [motifExpr, balance, perimetreL, () => prevoir(ELEVE_04)],
        3: [motifEtape, motifExprs, () => analyser(ELEVE_04), () => juger(AFFIRM_04, 3), () => ordonner(pick(PREUVES_04)())], 4: [motifCarre, parametre, signeProduit, () => juger(AFFIRM_04, 4), () => ordonner(pick(PREUVES_04)())]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-04"] = "c2aaec";
