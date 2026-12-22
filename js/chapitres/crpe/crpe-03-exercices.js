// Fichier généré par scripts/build_chapters.js d'après js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-03': ['5N1', '5N2', '4N1', '4N3', '4N4', 'N3']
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
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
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
const ordonner = (o) => G._orderQuestion(Object.assign({ indice: 'Cherchez d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.' }, o));
const ELEVE_03 = [
    {
      consigne: 'On demande de calculer une puissance.', tirer: () => [rnd(2, 6), rnd(2, 5)], valide: ([a, n]) => a !== n && a ** (n + 1) < 20000, montre: ([a, n]) => `${a}^{${n}}`,
      juste: { f: ([a, n]) => a ** n, t: 'L\'exposant donne le nombre de facteurs égaux.' },
      regles: [
        { t: 'Il multiplie la base par l\'exposant.', f: ([a, n]) => a * n, o: 'Il prend l\'exposant pour un facteur. On lui fait écrire tous les facteurs avant de calculer.' },
        { t: 'Il échange la base et l\'exposant.', f: ([a, n]) => n ** a, o: 'Il sait que c\'est un produit répété, mais ne sait plus quel nombre se répète. On lui fait dire : « exposant 4 : quatre facteurs ».' },
        { t: 'Il additionne la base et l\'exposant.', f: ([a, n]) => a + n, o: 'L\'écriture n\'a pas encore de sens pour lui. On peut partir de pliages : la feuille double d\'épaisseur à chaque pli.' },
        { t: 'Il écrit un facteur de trop.', f: ([a, n]) => a ** (n + 1), o: 'Il compte les signes de multiplication au lieu des facteurs. On lui fait compter les facteurs écrits.' }
      ], piste: r`Pour chaque réponse, essayez $a \times n$, $a + n$ et des produits de facteurs égaux.`
    },
    {
      consigne: 'On demande de calculer une expression, à la main.', tirer: () => [rnd(2, 9), rnd(2, 9), rnd(2, 9)], montre: ([a, b, c]) => r`${a} + ${b} \times ${c}`,
      juste: { f: ([a, b, c]) => a + b * c, t: 'La multiplication est prioritaire sur l\'addition.' },
      regles: [
        { t: 'Il calcule de gauche à droite, sans tenir compte des priorités.', f: ([a, b, c]) => (a + b) * c, o: 'Il lit le calcul comme une phrase. Un problème concret aide : « 3 € de sac et 4 livres à 5 € ».' },
        { t: 'Il remplace la multiplication par une addition.', f: ([a, b, c]) => a + b + c, o: 'Il ne lit qu\'un signe, ou les confond. On lui fait nommer chaque opération avant de calculer.' },
        { t: 'Il remplace l\'addition par une multiplication.', f: ([a, b, c]) => a * b * c, o: 'Il applique partout la dernière opération lue. On lui fait entourer chaque signe.' },
        { t: 'Il multiplie les deux premiers nombres, puis ajoute le troisième.', f: ([a, b, c]) => a * b + c, o: 'Il a retenu qu\'il faut multiplier d\'abord, mais déplace le signe. On lui fait placer des parenthèses autour du produit.' }
      ], piste: 'Essayez de placer des parenthèses à différents endroits.'
    },
    {
      consigne: 'On demande d\'enchaîner deux opérations sur des nombres relatifs.', tirer: () => [rnd(2, 12), rnd(2, 12)], valide: ([a, b]) => a !== b, montre: ([a, b]) => `-${a} - ${b}`,
      juste: { f: ([a, b]) => -a - b, t: r`On part d'un nombre négatif et on recule encore : le résultat est plus loin de zéro.` },
      regles: [
        { t: 'Il pense que « moins et moins font plus » : il additionne et répond un nombre positif.', f: ([a, b]) => a + b, o: 'Il applique à une somme la règle des signes du produit. La droite graduée ou un thermomètre le détrompent.' },
        { t: 'Il ignore le premier signe moins.', f: ([a, b]) => a - b, o: 'Il lit le premier « moins » comme un tiret. On lui fait dire : « il fait moins 3 degrés, puis on perd 4 degrés ».' },
        { t: 'Il remplace la soustraction par une addition.', f: ([a, b]) => -a + b, o: 'Il se trompe de sens sur la droite. On lui fait dire dans quel sens on se déplace.' },
        { t: 'Il multiplie les deux nombres et répond un nombre négatif.', f: ([a, b]) => -a * b, o: 'Il lit le signe entre les deux nombres comme une multiplication de relatifs. On lui fait raconter la situation.' }
      ], piste: 'Regardez séparément le signe de la réponse et le nombre obtenu.'
    }
  ];
const AFFIRM_03 = {
    titre: 'Relatifs, puissances et racines : juger des affirmations', sujet: 'Les lettres désignent des nombres quelconques, sauf indication contraire.', indice2: r`Essayez avec $0{,}5$, avec un nombre négatif, puis avec $9$ et $16$ pour les racines.`,
    vrais: [
      [r`Un nombre et son opposé ont toujours le même carré.`, r`$(-a)^2 = (-a) \times (-a) = a^2$.`],
      [r`$10^{-3}$ est un nombre positif.`, r`$10^{-3} = \frac{1}{1\,000} = 0{,}001$.`],
      [r`$2^5 \times 2^3 = 2^8$.`, r`Cinq facteurs $2$, puis trois autres : huit facteurs en tout.`],
      [r`Si $a$ et $b$ sont positifs, alors $\sqrt{a \times b} = \sqrt{a} \times \sqrt{b}$.`, r`Le carré du membre de droite est $a \times b$, et ce membre est positif ou nul.`],
      [r`Soustraire un nombre revient à ajouter son opposé.`, r`$a - b = a + (-b)$ : c'est la règle de la soustraction des relatifs.`],
      [r`Le quotient de deux nombres négatifs est positif.`, r`La règle des signes du quotient est la même que celle du produit.`]
    ],
    faux: [
      [r`Si $a$ et $b$ sont positifs, alors $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$.`, r`Contre-exemple : $\sqrt{9 + 16} = 5$, mais $\sqrt{9} + \sqrt{16} = 7$.`],
      [r`Le carré d'un nombre est toujours plus grand que ce nombre.`, r`Contre-exemple : $0{,}5^2 = 0{,}25$.`],
      [r`La somme de deux nombres négatifs est positive.`, r`Contre-exemple : $-3 + (-4) = -7$. La règle des signes concerne le produit.`],
      [r`$-5^2 = 25$.`, r`La puissance est prioritaire : $-5^2 = -(5 \times 5) = -25$.`],
      [r`$2^3 + 2^4 = 2^7$.`, r`$8 + 16 = 24$, alors que $2^7 = 128$. La règle des exposants concerne le produit.`],
      [r`Si $a^2 = b^2$, alors $a = b$.`, r`Contre-exemple : $3^2 = (-3)^2$.`]
    ]
  };
const PREUVES_03 = [
    {
      titre: 'Ordonner une preuve : la racine carrée de 2 (Voie bac+5)', sujet: r`On veut démontrer que $\sqrt{2}$ n'est pas un nombre rationnel. On admet que si le carré d'un entier est pair, alors cet entier est pair.`,
      etapes: [
        r`On raisonne par l'absurde : on suppose que $\sqrt{2}$ s'écrit comme une fraction irréductible $\frac{p}{q}$.`,
        r`On élève cette égalité au carré, puis on multiplie par $q^2$ : $p^2 = 2q^2$.`,
        r`On lit que $p^2$ est pair, donc $p$ est pair : $p = 2k$, avec $k$ entier.`,
        r`On remplace $p$ par $2k$ : $4k^2 = 2q^2$, donc $q^2 = 2k^2$.`,
        r`À son tour, $q^2$ est pair, donc $q$ est pair.`,
        r`Les deux termes de la fraction sont pairs : elle n'était pas irréductible. C'est absurde.`
      ],
      retenir: r`La contradiction porte sur le mot « irréductible » : il ne faut pas l'oublier dans l'hypothèse de départ.`
    },
    {
      titre: 'Ordonner une preuve : « moins par moins »', sujet: r`On veut expliquer pourquoi $(-1) \times (-1) = 1$, à partir de la distributivité.`,
      etapes: [
        r`On part d'une somme nulle : $1 + (-1) = 0$.`,
        r`On multiplie par $-1$ les deux membres de cette égalité : $(-1) \times (1 + (-1)) = 0$.`,
        r`On développe le membre de gauche : $(-1) \times 1 + (-1) \times (-1) = 0$.`,
        r`Le premier de ces deux produits vaut $-1$, donc $-1 + (-1) \times (-1) = 0$.`,
        r`Le nombre à ajouter à $-1$ pour obtenir $0$ est $1$ : donc $(-1) \times (-1) = 1$.`
      ],
      retenir: r`La règle des signes n'est pas un caprice : c'est la seule qui respecte la distributivité.`
    },
    {
      titre: 'Ordonner une preuve : racine carrée d\'un produit', sujet: r`Soit $a$ et $b$ deux nombres positifs. On veut démontrer que $\sqrt{ab} = \sqrt{a} \times \sqrt{b}$.`,
      etapes: [
        r`On pose $p = \sqrt{a} \times \sqrt{b}$.`,
        r`On calcule le carré de ce nombre : $p^2 = (\sqrt{a})^2 \times (\sqrt{b})^2 = ab$.`,
        r`De plus, $p$ est positif ou nul, comme produit de deux nombres positifs ou nuls.`,
        r`Ainsi, $p$ est positif ou nul et son carré est $ab$ : c'est la définition de $\sqrt{ab}$.`
      ],
      indice: r`La première étape donne un nom au nombre étudié. Le carré se calcule avant de parler du signe : le mot « De plus » s'enchaîne sur ce calcul.`,
      retenir: r`Pour prouver qu'un nombre est $\sqrt{ab}$, il faut vérifier deux choses : son carré et son signe.`
    }
  ];
const valAbs = () => {
    const a = rnd(2, 15), b = rnd(2, 15, [a]), [e, v, t] = pick([
      [r`\lvert -${a} \rvert + \lvert ${b} \rvert`, a + b, r`$\lvert -${a} \rvert = ${a}$ et $\lvert ${b} \rvert = ${b}$ : la somme est $${a} + ${b}$.`],
      [r`\lvert -${a} \rvert - \lvert -${b} \rvert`, a - b, r`$\lvert -${a} \rvert = ${a}$ et $\lvert -${b} \rvert = ${b}$ : la différence est $${a} - ${b}$.`],
      [r`\lvert ${a} - ${a + b} \rvert`, b, r`On calcule d'abord à l'intérieur : $${a} - ${a + b} = -${b}$, et la distance de $-${b}$ à zéro est $${b}$.`],
      [r`\lvert -${a} + ${b} \rvert`, Math.abs(b - a), r`On calcule d'abord à l'intérieur : $-${a} + ${b} = ${b - a}$, dont la distance à zéro est $${Math.abs(b - a)}$.`]
    ]);
    return exo({
      title: 'Calculer avec des valeurs absolues', skill: 'Interpréter la valeur absolue comme une distance à zéro',
      statement: r`**Calculer** $A = ${e}$.`, answer: String(v), placeholder: 'Un entier',
      hint1: 'La valeur absolue d\'un nombre est sa distance à zéro.', hint2: r`Par exemple, $\lvert -5 \rvert = 5$ et $\lvert 5 \rvert = 5$. Ce qui est entre les barres se calcule en premier.`,
      solution: r`${t}

Donc $A = ${v}$.`
    });
  };
const ordreGrandeur = (tier) => {
    const un = (dec) => { let n; do { n = rnd(11, 899); } while (n % (n < 100 ? 10 : 100) === 0 || /^.[45]/.test(String(n)) || (/^9/.test(String(n)))); return dec ? net(n / pick([10, 100, 1000])) : n; };
    const arr = (x) => { const e = Math.floor(Math.log10(x) + 1e-9), p = 10 ** e; return net(Math.round(x / p) * p); };
    let a, b; do { a = un(false); b = un(tier > 1); } while (a === b || a < 20 && b < 20 || (tier > 1 && Number.isInteger(b)));
    const A = arr(a), B = arr(b);
    return exo({
      title: 'Ordre de grandeur d\'un produit', skill: 'Contrôler un calcul par un ordre de grandeur',
      statement: r`Pour contrôler $${nb(a)} \times ${nb(b)}$, on arrondit chaque facteur en ne gardant qu'un seul chiffre non nul. Par exemple, $387$ est remplacé par $400$${tier > 1 ? r` et $0{,}062$ par $0{,}06$` : ''}.

**Quel ordre de grandeur obtient-on pour le produit ?**`, answer: rep(A * B), placeholder: 'Un nombre',
      hint1: r`Par quel nombre remplace-t-on $${nb(a)}$ ? Et $${nb(b)}$ ?`, hint2: r`$${nb(a)}$ est proche de $${nb(A)}$.`,
      solution: r`$${nb(a)} \approx ${nb(A)}$ et $${nb(b)} \approx ${nb(B)}$. Donc le produit est proche de $${nb(A)} \times ${nb(B)} = ${nb(A * B)}$.

**Contrôle.** Le produit exact est $${nb(a * b)}$ : le même ordre de grandeur.`
    });
  };
const pyramide = (tier) => {
    let x, y, z; do { [x, y, z] = [rnd(-9, 9, [0]), rnd(-9, 9, [0]), rnd(-9, 9, [0])]; } while (x + y === 0 || y + z === 0);
    const g = x + y, d = y + z, h = g + d;
    const vu = tier === 1 ? ['?', '', '', x, y, z] : tier === 2 ? [h, g, '', '', '?', z] : [h, '', '', x, '?', z], res = tier === 1 ? h : y, W = 74, H = 34;
    const s = (v) => (v === '' ? 'vide' : String(v)), bloc = (cx, y0, v) => `<rect x="${cx - W / 2}" y="${y0}" width="${W}" height="${H}" fill="${v === '?' ? C.r : C.b}" fill-opacity="0.1" stroke="${C.t}" stroke-width="1.6"/>` + (v === '' ? '' : tx(cx, y0 + 22.5, String(v).replace('-', '−'), v === '?' ? C.r : C.t, 'middle', 16));
    const fig = svg(240, 116, `Pyramide de trois étages. En haut : ${s(vu[0])}. Au milieu : ${s(vu[1])} et ${s(vu[2])}. En bas : ${s(vu[3])}, ${s(vu[4])} et ${s(vu[5])}.`, bloc(120, 6, vu[0]) + bloc(83, 40, vu[1]) + bloc(157, 40, vu[2]) + bloc(46, 74, vu[3]) + bloc(120, 74, vu[4]) + bloc(194, 74, vu[5]));
    return exo({
      title: 'Pyramide de nombres relatifs', skill: tier === 3 ? 'Mettre en équation une situation' : 'Additionner et soustraire des relatifs',
      statement: `Chaque case contient la **somme** des deux cases sur lesquelles elle repose.${fig}**Quel nombre se cache derrière le point d'interrogation ?**`, answer: String(res), placeholder: 'Un entier relatif',
      hint1: tier === 1 ? 'Complétez d\'abord les deux cases du milieu.' : tier === 2 ? 'Quelle case du milieu peut-on trouver par une soustraction ?' : r`Notez $y$ le nombre cherché et écrivez les cases du milieu avec $y$.`,
      hint2: tier === 1 ? 'Case de gauche : somme des deux premières cases du bas.' : tier === 2 ? 'La case du haut moins la case de gauche donne la case de droite.' : r`Le nombre cherché est utilisé deux fois : le nombre du haut est $${par(x)} + 2y ${pm(z)}$.`,
      solution: tier === 1 ? r`Cases du milieu : $${x} + ${par(y)} = ${g}$ et $${y} + ${par(z)} = ${d}$. En haut : $${g} + ${par(d)} = ${h}$.`
        : tier === 2 ? r`Case du milieu, à droite : $${h} - ${par(g)} = ${d}$. Elle est la somme du nombre cherché et de $${z}$ : il vaut $${d} - ${par(z)} = ${y}$.`
          : r`Avec $y$ pour le nombre cherché, les cases du milieu contiennent $${x} + y$ et $y ${pm(z)}$. En haut, on lit $${h} = ${x} + 2y ${pm(z)}$.

Donc $2y = ${h} - ${par(x)} - ${par(z)} = ${2 * y}$ et $y = ${y}$.

**Contrôle.** Au milieu : $${g}$ et $${d}$, dont la somme est $${h}$.`
    });
  };
const virgule = () => {
    let a, b; do { a = rnd(12, 98); b = rnd(12, 98); } while (a % 10 === 0 || b % 10 === 0 || a * b % 10 === 0); const i = rnd(0, 2), j = rnd(1, 3), x = net(a / 10 ** i), y = net(b / 10 ** j), p = net(a * b / 10 ** (i + j));
    return exo({
      title: 'Placer la virgule sans poser l\'opération', skill: 'Relier un produit de décimaux à un produit d\'entiers',
      statement: r`On sait que $${a} \times ${b} = ${nb(a * b)}$.

**Sans poser d'opération, combien vaut $${nb(x)} \times ${nb(y)}$ ?**`, answer: rep(p), placeholder: 'Un nombre décimal',
      hint1: r`Par quelle puissance de $10$ a-t-on divisé chaque facteur ?`, hint2: 'Contrôlez avec un ordre de grandeur : le résultat est-il plus grand ou plus petit que 1 ?',
      solution: r`${i ? r`$${nb(x)} = ${a} \div ${nb(10 ** i)}$ et ` : ''}$${nb(y)} = ${b} \div ${nb(10 ** j)}$. Le produit est donc divisé par $${nb(10 ** (i + j))}$ : $${nb(a * b)} \div ${nb(10 ** (i + j))} = ${nb(p)}$.

**Contrôle.** $${nb(x)} \times ${nb(y)}$ est proche de $${nb(+x.toPrecision(1))} \times ${nb(+y.toPrecision(1))} = ${nb(+x.toPrecision(1) * +y.toPrecision(1))}$.`
    });
  };
const doublements = () => {
    const c = pick(['papier', 'bacterie', 'rumeur']), n = rnd(6, 11);
    const [st, v, so, ph] = c === 'papier' ? [r`Une feuille de papier a une épaisseur de $0{,}1$ mm. On la plie en deux, puis encore en deux, et ainsi de suite, $${n}$ fois en imaginant que c'est possible.

**Quelle est l'épaisseur obtenue, en millimètres ?**`, 0.1 * 2 ** n, r`À chaque pli, l'épaisseur est multipliée par $2$. Après $${n}$ plis, elle est de $0{,}1 \times 2^{${n}} = 0{,}1 \times ${nb(2 ** n)} = ${nb(0.1 * 2 ** n)}$ mm.`, 'Un nombre décimal']
      : c === 'bacterie' ? [r`Dans un yaourt, le nombre de bactéries d'une certaine espèce double toutes les $20$ minutes. Il y en a $50$ au départ.

**Combien y en a-t-il au bout de $${Math.floor(n / 3)}$ h ${n % 3 ? `$${20 * (n % 3)}$ min ` : ''}?**`, 50 * 2 ** n, r`Il y a $3$ doublements par heure, donc $${n}$ doublements en tout. Le nombre de bactéries est $50 \times 2^{${n}} = 50 \times ${nb(2 ** n)} = ${nb(50 * 2 ** n)}$.`, 'Un entier']
        : [r`Une chaîne de messages : le premier jour, une personne envoie un message à $3$ autres. Chaque jour suivant, chaque personne qui vient de recevoir le message l'envoie à $3$ nouvelles personnes.

**Combien de personnes reçoivent le message le $${n - 2}$e jour ?**`, 3 ** (n - 2), r`Le premier jour, $3$ personnes ; le deuxième, $3 \times 3$ ; le troisième, $3 \times 3 \times 3$. Le $${n - 2}$e jour, elles sont $3^{${n - 2}} = ${nb(3 ** (n - 2))}$.`, 'Un entier'];
    return exo({
      title: 'Multiplier encore et encore : modéliser par une puissance', skill: 'Reconnaître une situation multiplicative répétée', statement: st, answer: rep(v), placeholder: ph,
      hint1: 'Par combien multiplie-t-on à chaque étape ? Combien y a-t-il d\'étapes ?', hint2: 'Une multiplication répétée par le même nombre s\'écrit avec une puissance.',
      solution: so + '\n\n**Attention.** Il ne faut pas multiplier par le nombre d\'étapes : la quantité est multipliée à chaque fois, elle n\'augmente pas d\'une quantité fixe.'
    });
  };
const entreRacines = () => {
    let a, b; do { a = rnd(5, 60); b = rnd(61, 400); } while (Number.isInteger(Math.sqrt(a)) || Number.isInteger(Math.sqrt(b)));
    const i = Math.ceil(Math.sqrt(a)), j = Math.floor(Math.sqrt(b));
    return exo({
      title: 'Compter les entiers entre deux racines carrées', skill: 'Encadrer des racines carrées',
      statement: r`**Combien y a-t-il de nombres entiers compris entre $\sqrt{${a}}$ et $\sqrt{${b}}$ ?**`, answer: String(j - i + 1), placeholder: 'Un entier',
      hint1: r`Entre quels carrés parfaits se trouve $${a}$ ? Et $${b}$ ?`, hint2: r`Un entier positif $n$ convient quand $${a} < n^2 < ${b}$.`,
      solution: r`On cherche les entiers $n$ positifs tels que $${a} < n^2 < ${b}$.

$${(i - 1) ** 2} < ${a} < ${i * i}$ : le premier entier est $${i}$. $${j * j} < ${b} < ${(j + 1) ** 2}$ : le dernier est $${j}$.

De $${i}$ à $${j}$ compris, il y a $${j} - ${i} + 1 = ${j - i + 1}$ entiers.`
    });
  };
const nbChiffres = () => {
    const m = rnd(5, 14), k = rnd(1, 6), deux = pick([true, false]), a = deux ? m + k : m, b = deux ? m : m + k, f = (deux ? 2 : 5) ** k, n = m + String(f).length;
    return exo({
      title: 'Combien de chiffres a ce produit ?', skill: 'Regrouper des puissances de 2 et de 5',
      statement: r`On calcule $N = 2^{${a}} \times 5^{${b}}$. La calculatrice n'affiche pas tous les chiffres.

**Avec combien de chiffres le nombre entier $N$ s'écrit-il ?**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Regroupez autant de facteurs $2$ que de facteurs $5$.`, hint2: r`$2^{${m}} \times 5^{${m}} = 10^{${m}}$. Que reste-t-il ?`,
      solution: r`On regroupe $${m}$ facteurs $2$ et $${m}$ facteurs $5$ : $N = 10^{${m}} \times ${deux ? 2 : 5}${k > 1 ? `^{${k}}` : ''} = ${nb(f)} \times 10^{${m}}$.

$N$ s'écrit donc $${nb(f)}$ suivi de $${m}$ zéros : $${String(f).length} + ${m} = ${n}$ chiffres.`
    });
  };
const chiffreUnites = () => {
    const [a, cyc] = pick([[2, [2, 4, 8, 6]], [3, [3, 9, 7, 1]], [7, [7, 9, 3, 1]], [8, [8, 4, 2, 6]], [4, [4, 6]], [9, [9, 1]], [12, [2, 4, 8, 6]], [13, [3, 9, 7, 1]]]), n = pick([rnd(20, 99), rnd(100, 400), rnd(2020, 2040)]), l = cyc.length, re = n % l, u = cyc[(n - 1) % l];
    return exo({
      title: 'Chiffre des unités d\'une grande puissance', skill: 'Utiliser une régularité et une division euclidienne',
      statement: r`**Quel est le chiffre des unités de $${a}^{${n}}$ ?**`, answer: String(u), placeholder: 'Un chiffre',
      hint1: r`Calculez le chiffre des unités des premières puissances de $${a}$ : il se répète.`, hint2: r`La suite des chiffres des unités est $${cyc.join('$, $')}$, puis elle recommence. Divisez $${n}$ par $${l}$.`,
      solution: r`Le chiffre des unités d'un produit ne dépend que des chiffres des unités des facteurs. Pour les puissances de $${a}$, on trouve successivement $${cyc.join('$, $')}$, puis cela recommence : la période est $${l}$.

$${n} = ${l} \times ${Math.floor(n / l)}${re ? ` + ${re}` : ''}$. ${re ? `Le reste est $${re}$ : on prend le ${re === 1 ? 'premier' : re === 2 ? 'deuxième' : 'troisième'} chiffre de la liste` : 'La division tombe juste : on prend le dernier chiffre de la liste'}, soit $${u}$.`
    });
  };
const seuil = () => {
    const b = pick([2, 3, 5]), s = pick([1000, 5000, 10000, 50000, 100000, 1000000]); let n = 1; while (b ** n <= s) n++;
    return exo({
      title: 'Dépasser un seuil avec des puissances', skill: 'Chercher un exposant par essais organisés',
      statement: r`**Quel est le plus petit entier $n$ tel que $${b}^n > ${nb(s)}$ ?**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Calculez les puissances de $${b}$ l'une après l'autre, ou partez d'une puissance connue.`, hint2: r`$${b}^{${n - 3}} = ${nb(b ** (n - 3))}$. Multipliez encore par $${b}$.`,
      solution: r`$${b}^{${n - 1}} = ${nb(b ** (n - 1))} \leq ${nb(s)}$ et $${b}^{${n}} = ${nb(b ** n)} > ${nb(s)}$. Comme les puissances de $${b}$ augmentent, le plus petit entier est $${n}$.`
    });
  };
const quotient = () => {
    const [f, u, v] = pick([
      () => { const s = pick([4, 5, 8, 12, 15, 20, 25]), d = rnd(45, 480); return [r`Une commune de $${s}$ km² compte $${nb(s * d)}$ habitants. **Quelle est sa densité de population, en habitants par kilomètre carré ?**`, r`On divise le nombre d'habitants par l'aire : $${nb(s * d)} \div ${s} = ${d}$ habitants par km².`, d]; },
      () => { const s = pick([4, 5, 8, 12, 16]), d = pick([6.5, 7, 7.5, 8, 5.5, 9]); return [r`Un champ de $${s}$ hectares a produit $${nb(s * d)}$ tonnes de blé. **Quel est son rendement, en tonnes par hectare ?**`, r`On divise la masse récoltée par l'aire du champ : $${nb(s * d)} \div ${s} = ${nb(d)}$ t/ha.`, d]; },
      () => { const s = pick([3, 4, 5, 6]), d = rnd(85, 190); return [r`Un élève lit un texte de $${nb(s * d)}$ mots en $${s}$ minutes. **Quelle est sa vitesse de lecture, en mots par minute ?**`, r`On divise le nombre de mots par la durée : $${nb(s * d)} \div ${s} = ${d}$ mots par minute.`, d]; }
    ])();
    return exo({
      title: 'Calculer une grandeur quotient', skill: 'Lire une unité composée', statement: f, answer: rep(v), placeholder: 'Un nombre',
      hint1: 'Le mot « par » de l\'unité indique une division.', hint2: 'L\'unité écrite avant « par » se met au numérateur, celle écrite après au dénominateur.',
      solution: `${u}\n\nC'est une grandeur quotient : elle dit combien il y en a pour **une** unité de la grandeur écrite après « par ».`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-03'(tier) {
      return tire(tier, {
        1: [valAbs, ordreGrandeur, pyramide], 2: [pyramide, ordreGrandeur, virgule, () => prevoir(ELEVE_03)],
        3: [() => analyser(ELEVE_03), () => juger(AFFIRM_03, 3), () => ordonner(pick(PREUVES_03)), pyramide, doublements, entreRacines], 4: [nbChiffres, chiffreUnites, seuil, () => juger(AFFIRM_03, 4), () => ordonner(pick(PREUVES_03))]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-03"] = "c2aaec";
