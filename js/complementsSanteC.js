/**
 * Exercices générés du chapitre pass-12, analyse de survie et essais cliniques : README, « Aides à l'apprentissage dans l'entraînement ».
 * ['complement_pass-12'](palier) renvoie un exercice ; ce chapitre n'a pas d'autre générateur.
 * Données fictives ; aucun médicament réel. Dans les listes de durées, le signe + marque une donnée censurée.
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_passb.js, lancé par test_complements_sup.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const r = String.raw;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const melange = (list) => G.shuffle(list);
  const range = (l) => l.slice().sort((a, b) => a - b);
  /** Arrondi usuel (moitié vers le haut), à d décimales */
  const arr = (x, d = 0) => G.roundNum(Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7) / 10 ** d, 8);
  /** Nombre en LaTeX : milliers séparés, virgule décimale */
  const nb = (v) => { const x = G.roundNum(v, 8), [e, f] = String(Math.abs(x)).split('.'); return (x < 0 ? '-' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (f ? `{,}${f}` : ''); };
  /** Nombre en texte brut, pour la réponse attendue */
  const txt = (x) => String(G.roundNum(x, 8)).replace('.', ',');
  /** « = 2,5 » si la valeur est exacte à d décimales, sinon « ≈ 2,33 » */
  const eg = (x, d = 2) => (Math.abs(arr(x, d) - x) < 1e-9 ? '= ' : r`\approx `) + nb(arr(x, d));
  /** x est-il loin d'une moitié (arrondi à d décimales sans ambiguïté) ? */
  const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
  const exact = (x, d) => Math.abs(arr(x, d) - x) < 1e-9;
  const ARR = ['à l\'unité', 'au dixième', 'au centième', 'au millième'];
  const arrondi = (d) => `\n\n*Arrondir ${ARR[d]}.*`;
  const s = (n) => (n >= 2 ? 's' : '');
  const somme = (l) => l.reduce((a, b) => a + b, 0);

  /** Réponse suivie de l'unité demandée (« 5 points », « 34 patients ») : acceptée aussi */
  const avecUnite = (statement, a) => { const u = /en points de pourcentage/.test(statement) ? 'point' : /Combien de patients/.test(statement) ? 'patient' : /Combien d'événements/.test(statement) ? 'événement' : ''; return u ? { acceptedAnswers: [`${a} ${u}s`, `${a} ${u}`] } : {}; };
  /** Exercice à réponse saisie ; une réponse numérique est convertie en texte */
  const ex = (title, skill, statement, answer, hint1, hint2, solution, plus) => { const a = typeof answer === 'number' ? txt(answer) : answer; return Object.assign({ type: 'exact', title, skill, statement, answer: a, placeholder: 'Un nombre', hint1, hint2, solution }, avecUnite(statement, a), plus); };
  /** Proposition : texte, valeur de vérité, justification */
  const P = (t, v, p) => ({ t, v, p });
  /** Proposition contenant une valeur : la bonne une fois sur deux, sinon le résultat d'une erreur classique */
  const C = (dire, juste, faux, p) => { const f = faux.filter((x) => Number.isFinite(x) && nb(x) !== nb(juste)), v = !f.length || Math.random() < 0.5; return { t: dire(nb(v ? juste : pick(f))), v, p }; };
  /** Plusieurs bonnes réponses : n propositions tirées dans la réserve, au moins une juste et une fausse */
  const juger = (titre, competence, sujet, faire, indice, indice2, n = 5) => {
    let l, i = 0;
    do l = melange(faire()).slice(0, n); while (++i < 60 && (!l.some((x) => x.v) || l.every((x) => x.v)));
    return G._multiQuestion({ titre, competence, sujet, propositions: l, indice, indice2 });
  };

  // ------------------------------------------------------------------ Outils de survie
  const EVENTS = [['rechute', 'rechutes', 'sans rechute'], ['décès', 'décès', 'en vie'], ['récidive', 'récidives', 'sans récidive'], ['complication', 'complications', 'sans complication']];
  /** Liste de durées [temps, 1 événement ou 0 censure] : deux ou trois dates d'événement, censures entre elles, dernier patient censuré */
  const suivi = (n) => {
    let l;
    const ok = () => { const e = [...new Set(l.filter((x) => x[1]).map((x) => x[0]))]; return e.length >= 2 && e.length <= 4 && l.some((x) => !x[1] && x[0] > Math.min(...e) && x[0] < Math.max(...e)) && !l[l.length - 1][1]; };
    do {
      const T = range(Array.from({ length: n }, () => rnd(2, 24)));
      l = T.map((t) => [t, Math.random() < 0.55 ? 1 : 0]).sort((a, b) => a[0] - b[0] || b[1] - a[1]);
    } while (!ok());
    return l;
  };
  const liste = (l) => l.map(([t, e]) => (e ? `$${t}$` : `$${t}^{+}$`)).join(' ; ');
  /** Table de Kaplan-Meier : [{ t, n, d, S }] */
  const km = (l) => { let S = 1; return range([...new Set(l.filter((x) => x[1]).map((x) => x[0]))]).map((t) => { const n = l.filter((x) => x[0] >= t).length, d = l.filter((x) => x[0] === t && x[1]).length; S *= 1 - d / n; return { t, n, d, S }; }); };
  const tableKM = (T) => `| $t$ | À risque | $d$ | $1 - d/n$ | $S(t)$ |\n|:---:|:---:|:---:|:---:|:---:|\n${T.map((x) => `| $${x.t}$ | $${x.n}$ | $${x.d}$ | $${x.n - x.d}/${x.n}$ | $${nb(arr(x.S, 3))}$ |`).join('\n')}`;

  // ------------------------------------------------------------------ Figure : deux courbes de survie (aria-label complet)
  const R1 = (v) => Math.round(v * 10) / 10;
  const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)';
  const dec = (v) => String(G.roundNum(v, 6)).replace('.', ',');
  const T = (x, y, t, o = {}) => `<text x="${R1(x)}" y="${R1(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="13"${o.b ? ' font-weight="700"' : ''} fill="${o.c || INK}">${t}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"/>`;
  const XM = 24;
  const courbes = (A, B) => {
    const X = (x) => 50 + x / XM * 370, Y = (y) => 225 - y * 195;
    let b = '';
    for (let i = 0; i <= 8; i++) b += L(X(3 * i), Y(0), X(3 * i), Y(1), { c: SOFT, w: 0.5 }) + T(X(3 * i), Y(0) + 17, 3 * i, { c: SOFT });
    for (let i = 0; i <= 10; i++) b += L(X(0), Y(i / 10), X(XM), Y(i / 10), { c: SOFT, w: 0.5 }) + T(X(0) - 6, Y(i / 10) + 4.5, dec(i / 10), { a: 'end', c: SOFT });
    b += L(X(0), Y(0), X(XM), Y(0)) + L(X(0), Y(0), X(0), Y(1)) + T(X(XM), Y(0) + 36, 'mois depuis le tirage au sort', { a: 'end' }) + T(10, 16, 'survie estimée', { a: 'start' });
    const trace = (m, c) => { let p = `M${R1(X(0))},${R1(Y(1))}`, v = 1; m.forEach(([t, z]) => { p += ` L${R1(X(t))},${R1(Y(v))} L${R1(X(t))},${R1(Y(z))}`; v = z; }); return `<path d="${p} L${R1(X(XM))},${R1(Y(v))}" fill="none" stroke="${c}" stroke-width="2.6"/>`; };
    const fin = (m) => m[m.length - 1][1];
    b += trace(A, ROUGE) + trace(B, BLEU) + T(X(XM) - 4, Y(fin(A)) + 17, 'témoin', { a: 'end', c: ROUGE, b: 1 }) + T(X(XM) - 4, Y(fin(B)) - 8, 'traité', { a: 'end', c: BLEU, b: 1 });
    const dit = (m) => `1 au départ, ${m.map(([t, z]) => `${dec(z)} à partir de ${t} mois`).join(', ')}`;
    return `\n\n<svg class="geo-svg-figure" viewBox="0 0 440 270" width="440" height="270" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux courbes de survie en escalier, temps en mois de 0 à ${XM}. Groupe témoin : ${dit(A)}. Groupe traité : ${dit(B)}." xmlns="http://www.w3.org/2000/svg">${b}</svg>\n\n`;
  };
  const Sur = (m, t) => m.reduce((v, [u, z]) => (u <= t ? z : v), 1);
  const mediane = (m) => (m.find((x) => x[1] <= 0.5 + 1e-9) || [null])[0];
  /** Deux courbes : témoin A (sa médiane est atteinte) et traité B, toujours au-dessus ou égale ; survies multiples de 0,05 */
  const deux = () => {
    const serie = (n, a, b) => { let v = 1; return range(melange([3, 6, 9, 12, 15, 18, 21]).slice(0, n)).map((t) => [t, v = G.roundNum(v - 0.05 * rnd(a, b), 6)]); };
    let A, B;
    do { A = serie(rnd(4, 5), 2, 4); B = serie(rnd(3, 4), 1, 4); } while (Sur(A, 24) < 0.15 || Sur(A, 24) > 0.45 || Sur(B, 24) - Sur(A, 24) < 0.2 || [3, 6, 9, 12, 15, 18, 21].some((t) => Sur(B, t) < Sur(A, t)));
    return [A, B];
  };
  const INTRO2 = 'Un essai randomisé fictif compare un groupe témoin (courbe rouge) et un groupe traité (courbe bleue). La figure donne les courbes de survie estimées par la méthode de Kaplan-Meier.';

  // =================================================================== Palier 1
  const aRisque = () => {
    let l, k, av, e, c; do { l = suivi(rnd(8, 11)); k = pick(km(l).slice(1)); av = l.filter((x) => x[0] < k.t); e = av.filter((x) => x[1]).length; c = av.length - e; } while (!c);
    return ex('Compter les sujets à risque', 'Compter les sujets à risque', `Voici les durées de suivi de $${l.length}$ patients, en mois. Le signe $+$ marque une donnée censurée.\n\n${liste(l)}\n\n**Combien de patients sont à risque juste avant le mois $${k.t}$ ?**`, k.n,
      'Quels patients étaient encore suivis, et sans événement, à ce moment-là ?', 'On compte les durées supérieures ou égales à la date demandée, censurées ou non.',
      `Sont à risque les patients dont la durée est au moins égale à $${k.t}$ mois.\n\nAvant cette date, il y a eu $${e}$ événement${s(e)} et $${c}$ censure${s(c)}. Il reste $${l.length} - ${e} - ${c} = ${k.n}$ patients à risque.\n\nUn patient censuré au mois $${k.t}$ même compterait encore : il était suivi juste avant.`);
  };
  const marche = () => {
    let S, n, d, v; do { S = pick([0.9, 0.85, 0.8, 0.75, 0.7, 0.6, 0.5]); n = pick([8, 10, 16, 20, 25, 40, 50]); d = rnd(1, 4); v = S * (1 - d / n); } while (!exact(v, 3) || d / n > 0.4);
    const m = rnd(5, 24);
    return ex('Franchir une marche', 'Mettre à jour une survie estimée', `La dernière valeur calculée par la méthode de Kaplan-Meier est $S = ${nb(S)}$. Au mois $${m}$, $${n}$ patients sont à risque et $${d}$ ${d > 1 ? 'ont' : 'a'} l'événement.\n\n**Que vaut $S(${m})$ ?**\n\n*Écrire la valeur décimale exacte.*`, v,
      'Quelle est la probabilité de passer cette date pour un patient à risque ?', r`On multiplie la valeur précédente par $1 - \dfrac{d}{n}$.`,
      `Probabilité conditionnelle de passer le mois $${m}$ : $1 - \\dfrac{${d}}{${n}} = ${nb(arr(1 - d / n, 6))}$.\n\n$$S(${m}) = ${nb(S)} \\times ${nb(arr(1 - d / n, 6))} = ${nb(v)}.$$\n\n**Contrôle.** La survie a diminué, comme à chaque événement.`);
  };
  const reductions = () => {
    let N, p0, k, p1; do { N = pick([200, 250, 400, 500, 1000]); p0 = pick([5, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40]); k = pick([20, 25, 40, 50, 60, 75]); p1 = p0 * (1 - k / 100); } while (!exact(p1, 1) || !exact(N * p0 / 100, 0) || !exact(N * p1 / 100, 0));
    const a = N * p0 / 100, b = N * p1 / 100, abs = arr(p0 - p1, 1), [nom, val, def, calc] = pick([
      ['la réduction absolue du risque, en points de pourcentage', abs, r`$RAR = R_0 - R_1$.`, `$RAR = ${nb(p0)} - ${nb(p1)} = ${nb(abs)}$ points.`],
      ['la réduction relative du risque, en pourcentage', k, r`$RRR = \dfrac{R_0 - R_1}{R_0}$.`, `$RRR = \\dfrac{${nb(p0)} - ${nb(p1)}}{${nb(p0)}} = \\dfrac{${nb(abs)}}{${nb(p0)}} = ${k}$ %.`],
      ['le risque relatif (traité sur témoin), en écriture décimale', 1 - k / 100, r`$RR = \dfrac{R_1}{R_0}$.`, `$RR = \\dfrac{${nb(p1)}}{${nb(p0)}} = ${nb(1 - k / 100)}$.`]
    ]);
    return ex('Mesurer une réduction de risque', 'Calculer une mesure d\'effet', `Un essai fictif compare deux groupes de $${N}$ patients pendant un an. On compte $${nb(a)}$ événements dans le groupe témoin et $${nb(b)}$ dans le groupe traité.\n\n**Calculer ${nom}.**`, val,
      'Calculer d\'abord le risque dans chaque groupe.', def,
      `Risques : $R_0 = \\dfrac{${nb(a)}}{${N}} = ${nb(p0)}$ % (témoins) et $R_1 = \\dfrac{${nb(b)}}{${N}} = ${nb(p1)}$ % (traités).\n\n${calc}\n\nLes trois mesures se complètent : réduction absolue $${nb(abs)}$ points, réduction relative $${k}$ %, risque relatif $${nb(1 - k / 100)}$.`);
  };
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const duree = () => {
    const date = (m) => `1er ${MOIS[m % 12]} ${2020 + Math.floor(m / 12)}`, d0 = rnd(1, 22), pt = 48, cas = pick(['e', 'v', 'p']), ev = pick(EVENTS.filter((x) => x[0] !== 'décès'))[0];
    const fin = cas === 'v' ? pt : d0 + rnd(5, 22), n = fin - d0;
    const dit = { e: `Une ${ev} est constatée le ${date(fin)}.`, v: `Il est toujours suivi à la date de point et n'a eu aucune ${ev}.`, p: `Il va bien à la consultation du ${date(fin)}. Ensuite, on n'a plus de ses nouvelles.` }[cas];
    return ex('Du calendrier à la durée de suivi', 'Passer du calendrier à une durée', `Dans une étude fictive, on mesure le délai entre une opération et une ${ev}. La date de point est le ${date(pt)}.\n\nUn patient est opéré le ${date(d0)}. ${dit}\n\n**Quelle est sa durée de suivi, en mois ?**`, n,
      'À quelle date commence le suivi, et jusqu\'à quelle date sait-on ce qui s\'est passé ?', 'La durée va de la date d\'origine à l\'événement ou, à défaut, aux dernières nouvelles, sans dépasser la date de point.',
      `La date d'origine est l'opération : ${date(d0)}. Le suivi s'arrête le ${date(fin)}.\n\nEntre ces deux dates, il y a $${n}$ mois.\n\n${{ e: `La ${ev} est l'événement étudié : la durée $${n}$ n'est pas censurée.`, v: `Aucun événement à la date de point : ce patient est un exclu-vivant, sa durée est censurée et se note $${n}^{+}$.`, p: `Ce patient est perdu de vue : sa durée est censurée et se note $${n}^{+}$. On ne compte pas les mois suivants, car on ignore ce qui s'y est passé.` }[cas]}`);
  };
  const lireHR = () => {
    const mieux = Math.random() < 0.7, h = mieux ? rnd(9, 19) * 5 / 100 : 1 + rnd(2, 16) * 5 / 100, k = arr(Math.abs(1 - h) * 100), [e] = pick(EVENTS);
    return ex('Traduire un hazard ratio en pourcentage', 'Interpréter un hazard ratio', `Dans un essai fictif, le hazard ratio de ${e} (traité sur témoin) est $HR = ${nb(h)}$. On suppose les risques proportionnels.\n\n**De quel pourcentage le risque instantané est-il ${mieux ? 'réduit' : 'augmenté'} dans le groupe traité ?**`, k,
      r`Quelle valeur du $HR$ correspond à « aucun effet » ?`, `L'écart entre $HR$ et $1$, écrit en pourcentage, donne la ${mieux ? 'réduction' : 'hausse'}.`,
      `$${mieux ? `1 - ${nb(h)}` : `${nb(h)} - 1`} = ${nb(k / 100)}$ : le risque instantané est ${mieux ? 'réduit' : 'augmenté'} de $${k}$ %.\n\nCette lecture vaut à chaque instant du suivi, parmi les patients encore sans événement. Ce n'est ni un rapport de durées de vie, ni un rapport du nombre total d'événements.`);
  };
  const jugerVocab = () => juger('Vocabulaire de la survie : juger des affirmations', 'Connaître le vocabulaire', 'On étudie le délai entre un diagnostic et une rechute.', () => [
    P('Un patient sans rechute à la date de point a une durée censurée.', true, 'On sait seulement que son délai de rechute dépasse sa durée de suivi.'),
    P('Un patient perdu de vue apporte de l\'information jusqu\'à ses dernières nouvelles.', true, 'On sait qu\'il n\'a pas rechuté jusque-là : il compte parmi les sujets à risque pendant cette période.'),
    P(r`Au début du suivi, $S(0) = 1$.`, true, 'Au diagnostic, aucun patient n\'a encore rechuté.'),
    P('La fonction de survie ne peut jamais augmenter.', true, 'La probabilité de ne pas avoir encore rechuté diminue ou reste stable avec le temps.'),
    P('La censure est non informative si les patients censurés ont, pour la suite, le même risque que les patients encore suivis.', true, 'C\'est exactement la définition. Sans cette hypothèse, la courbe est faussée.'),
    P('La date d\'origine peut être propre à chaque patient, par exemple la date de son diagnostic.', true, 'Chacun a son propre départ. Seule la définition doit être la même pour tous.'),
    P('Un patient censuré est un patient guéri.', false, 'On ignore ce qui lui arrive après la fin de son suivi.'),
    P('Il faut retirer les patients censurés avant tout calcul.', false, 'On perdrait des patients qui allaient bien : la survie serait sous-estimée.'),
    P('La courbe de survie descend à chaque donnée censurée.', false, 'Seul un événement fait descendre la courbe.'),
    P('La moyenne des délais des patients qui ont rechuté est une bonne estimation du délai moyen de rechute.', false, 'Elle oublie tous ceux qui n\'ont pas rechuté pendant leur suivi : elle est trop courte.'),
    P(r`$S(6)$ est la probabilité de rechuter exactement au sixième mois.`, false, r`$S(6)$ est la probabilité de ne pas avoir encore rechuté au bout de six mois.`),
    P('L\'événement étudié en analyse de survie est toujours un décès.', false, 'Ce peut être une rechute, une guérison, le remplacement d\'une prothèse.')
  ], 'Que sait-on exactement d\'un patient censuré ?', 'Seuls les événements modifient la survie ; les censures modifient le nombre de sujets à risque.');
  const jugerPhases = () => juger('Phases et niveaux de preuve : juger des affirmations', 'Situer un essai clinique', 'Un nouveau médicament est étudié depuis les premiers essais chez l\'être humain jusqu\'à sa vente.', () => [
    P('La phase I étudie surtout la tolérance et les doses, sur un petit nombre de personnes.', true, 'C\'est la première administration à l\'être humain, souvent chez des volontaires sains.'),
    P('La phase II cherche la dose efficace et de premiers signes d\'efficacité chez des malades.', true, 'Elle prépare la grande comparaison de la phase III.'),
    P('La phase III compare le médicament à un placebo ou au traitement de référence, sur un grand nombre de malades.', true, 'Elle apporte la preuve principale avant une autorisation.'),
    P('La phase IV a lieu après la mise sur le marché.', true, 'Elle surveille les effets rares ou tardifs, en conditions réelles.'),
    P('Un grand essai randomisé bien mené a un niveau de preuve plus élevé qu\'une étude cas-témoins.', true, 'Le tirage au sort protège des facteurs de confusion, même inconnus.'),
    P('Une méta-analyse rassemble et combine les résultats de plusieurs études.', true, 'C\'est une synthèse chiffrée. Sa qualité dépend de celle des études réunies.'),
    P('Une fois la phase III réussie, aucun effet indésirable nouveau ne peut apparaître.', false, 'Un effet très rare peut passer inaperçu chez quelques milliers de patients. C\'est le rôle de la phase IV.'),
    P('La phase I sert à prouver que le médicament est plus efficace que la référence.', false, 'Elle étudie la tolérance, sur trop peu de personnes pour juger l\'efficacité.'),
    P('Une série de cas sans groupe témoin suffit à prouver l\'efficacité.', false, 'Sans comparaison, on ne sait pas ce qui serait arrivé sans traitement.'),
    P('Un essai randomisé donne toujours une preuve solide, quelle que soit sa conduite.', false, 'Beaucoup de perdus de vue, ou un critère changé après coup, peuvent le rendre peu fiable.'),
    P('En phase IV, on teste le produit pour la première fois chez l\'être humain.', false, 'La première administration a lieu en phase I.')
  ], 'Associer à chaque phase la question qu\'elle pose.', 'I : tolérance. II : dose. III : comparaison. IV : surveillance après la mise sur le marché.');
  const ordreEtude = () => G._orderQuestion(Object.assign({ titre: 'Les étapes d\'une étude dans l\'ordre', competence: 'Connaître le déroulement d\'une étude' }, pick([
    { sujet: 'Voici les étapes de la vie d\'un médicament, dans le désordre.',
      etapes: ['Des tests en laboratoire montrent que l\'on peut raisonnablement donner le produit à l\'être humain.', 'Ce premier essai chez l\'être humain mesure la tolérance de plusieurs doses, sur quelques dizaines de personnes.', 'Parmi les doses bien tolérées, on cherche celle qui semble agir, chez un petit nombre de malades.', 'La dose retenue chez ces malades est comparée au placebo ou à la référence, sur un grand effectif.', 'Le résultat de cette grande comparaison permet de demander l\'autorisation de mise sur le marché.', 'Le médicament est en vente : on surveille ses effets rares ou tardifs.'],
      retenir: 'Après le laboratoire viennent la phase I (tolérance), la phase II (dose), la phase III (comparaison), l\'autorisation, puis la phase IV (surveillance).' },
    { sujet: 'Voici les étapes de la participation d\'un patient à une étude de survie, dans le désordre.',
      etapes: ['Le médecin vérifie que le patient remplit les conditions de l\'étude et recueille son accord.', 'Le tirage au sort attribue un groupe à ce patient volontaire : c\'est la date d\'origine.', 'Le chronomètre étant lancé, on revoit le patient à dates régulières.', 'La date de point met fin à ces consultations : le patient n\'a pas eu l\'événement.', 'On calcule sa durée de suivi jusqu\'à cette dernière date et on la note avec un signe plus.'],
      retenir: 'L\'accord précède toujours le tirage au sort. La durée se compte de la date d\'origine à l\'événement ou aux dernières nouvelles.' },
    { sujet: 'Voici les étapes de la préparation d\'un essai, dans le désordre.',
      etapes: ['On choisit la question posée et un seul critère principal.', 'On fixe la différence que l\'on veut détecter sur ce critère, le risque alpha et la puissance.', 'On calcule le nombre de sujets à partir de ces trois choix.', 'On ouvre le recrutement, jusqu\'à atteindre l\'effectif calculé.', 'On analyse les données des patients recrutés, dans leur groupe de tirage au sort.'],
      retenir: 'Le critère principal et l\'effectif sont fixés avant de recruter. Les choisir après avoir vu les données fausserait le risque d\'erreur.' }
  ])));

  // =================================================================== Palier 2
  const survieListe = () => {
    let l, K, t0, S; do { l = suivi(rnd(7, 10)); K = km(l); const k = rnd(1, K.length - 1), suiv = K[k + 1] ? K[k + 1].t - 1 : l[l.length - 1][0]; /* jamais au-delà du dernier suivi */ t0 = rnd(K[k].t, Math.max(K[k].t, suiv)); S = K[k].S; K = K.slice(0, k + 1); } while (!clair(S, 2));
    return ex('Survie estimée à une date', 'Appliquer la méthode de Kaplan-Meier', `Voici les durées de suivi de $${l.length}$ patients, en mois. Le signe $+$ marque une donnée censurée.\n\n${liste(l)}\n\n**Estimer $S(${t0})$ par la méthode de Kaplan-Meier.**${arrondi(2)}`, arr(S, 2),
      `Relever les dates d'événement jusqu'au mois $${t0}$ compris.`, r`À chaque date d'événement, compter les durées supérieures ou égales à cette date, puis multiplier les $1 - \dfrac{d}{n}$.`,
      `À chaque date, $n$ patients sont à risque et $d$ ont l'événement.\n\n${tableKM(K)}\n\nPar exemple, au mois $${K[1].t}$, il y a $${K[1].n}$ sujets à risque : on a retiré les événements **et** les censures antérieurs.\n\n$S(${t0}) = ${K.map((x) => `\\dfrac{${x.n - x.d}}{${x.n}}`).join(' \\times ')} ${eg(S, 2)}$.`);
  };
  const medianeDeux = () => {
    let A, B; do [A, B] = deux(); while (Math.random() < 0.6 && mediane(B) === null);
    const tr = mediane(B) !== null && Math.random() < 0.6, m = tr ? B : A, q = mediane(m), i = m.findIndex((x) => x[0] === q), av = i ? m[i - 1][1] : 1;
    return ex('Lire une médiane parmi deux courbes', 'Lire une médiane de survie', `${INTRO2}${courbes(A, B)}**Quelle est la médiane de survie du groupe ${tr ? 'traité' : 'témoin'}, en mois ?**`, q,
      'Partir de la hauteur 0,5 et chercher la bonne courbe.', r`La médiane est le premier temps où $S(t) \leq 0{,}5$.`,
      `Dans le groupe ${tr ? 'traité' : 'témoin'}, la survie passe de $${nb(av)}$ à $${nb(m[i][1])}$ au mois $${q}$. C'est la première fois que $S(t) \\leq 0{,}5$.\n\nLa médiane est $${q}$ mois.${mediane(B) === null ? '\n\nDans l\'autre groupe, la courbe reste au-dessus de $0{,}5$ : la médiane n\'est pas atteinte.' : ''}`);
  };
  const ecartDeux = () => {
    let A, B, t; do { [A, B] = deux(); t = rnd(4, 23); } while (Sur(B, t) - Sur(A, t) < 0.09);
    const a = Sur(A, t), b = Sur(B, t), d = arr(100 * (b - a));
    return ex('Écart de survie entre deux courbes', 'Lire une courbe de Kaplan-Meier', `${INTRO2}${courbes(A, B)}**Au mois $${t}$, quel est l'écart entre les deux survies estimées, en points de pourcentage ?**`, d,
      `Monter à la verticale du mois $${t}$ et lire les deux courbes.`, 'Entre deux marches, la courbe est horizontale : on garde la valeur de la dernière marche franchie. Si une marche tombe juste à cette date, on lit la valeur après la descente.',
      `Au mois $${t}$ : $${nb(b)}$ dans le groupe traité et $${nb(a)}$ dans le groupe témoin.\n\n$${nb(b)} - ${nb(a)} = ${nb(d / 100)}$, soit $${d}$ points.\n\nCet écart décrit l'échantillon. Pour savoir si le hasard peut l'expliquer, on compare les courbes entières par le test du log-rank.`);
  };
  const attendu = () => {
    let a, b, d, e; do { a = 5 * rnd(3, 12); b = 5 * rnd(3, 12); d = rnd(2, 12); e = d * a / (a + b); } while (!exact(e, 1) || a === b);
    const tem = Math.random() < 0.5, x = tem ? e : d - e, m = rnd(3, 20);
    return ex('Effectif attendu à une date', 'Calculer un effectif attendu du log-rank', `On compare un groupe témoin et un groupe traité par le test du log-rank. Au mois $${m}$, $${a}$ témoins et $${b}$ patients traités sont à risque. Il se produit $${d}$ événements en tout ce mois-là.\n\n**Combien d'événements attend-on dans le groupe ${tem ? 'témoin' : 'traité'} si les deux survies sont identiques ?**`, x,
      'Comment ces événements se répartiraient-ils si le traitement ne changeait rien ?', `On les répartit en proportion des sujets à risque : $${tem ? a : b}$ patients sur $${a + b}$.`,
      `$$e = ${d} \\times \\dfrac{${tem ? a : b}}{${a} + ${b}} = ${d} \\times \\dfrac{${tem ? a : b}}{${a + b}} = ${nb(x)}.$$\n\n**Contrôle.** L'autre groupe en attend $${nb(d)} - ${nb(x)} = ${nb(d - x)}$. Un effectif attendu n'est pas forcément un entier : c'est une moyenne théorique.`);
  };
  const itt = () => {
    let N, ar, e1, e2, itR, ppR; do { N = pick([200, 300, 400, 500, 800]); ar = N * pick([10, 15, 20, 25]) / 100; e1 = rnd(8, 60); e2 = rnd(4, 40); itR = 100 * (e1 + e2) / N; ppR = 100 * e1 / (N - ar); } while (!exact(itR, 1) || !exact(ppR, 1) || e2 / ar < 1.4 * ppR / 100 || e2 / ar > 0.7 || itR > 40);
    const it = Math.random() < 0.65;
    return ex('Risque selon la population analysée', 'Distinguer intention de traiter et per protocole', `Dans un essai fictif, $${N}$ patients sont tirés au sort dans le groupe traité.\n\n| Groupe traité | Patients | Événements |\n|:---|:---:|:---:|\n| Protocole suivi | $${N - ar}$ | $${e1}$ |\n| Traitement arrêté | $${ar}$ | $${e2}$ |\n\n**Calculer le risque d'événement dans ce groupe, en pourcentage, dans une analyse ${it ? 'en intention de traiter' : 'per protocole'}.**`, it ? itR : ppR,
      'Quels patients cette analyse garde-t-elle ?', it ? 'On garde tous les patients tirés au sort dans ce groupe.' : 'On garde seulement les patients qui ont suivi le protocole.',
      `**Intention de traiter** (tous les patients tirés au sort) : $\\dfrac{${e1} + ${e2}}{${N}} = ${nb(itR)}$ %.\n\n**Per protocole** (protocole suivi) : $\\dfrac{${e1}}{${N - ar}} = ${nb(ppR)}$ %.\n\nOn demandait le risque ${it ? 'en intention de traiter' : 'per protocole'} : $${nb(it ? itR : ppR)}$ %.\n\nLes patients qui arrêtent vont ici moins bien que les autres. Les retirer embellit le résultat.`);
  };
  const inclure = () => {
    let n, p, N; do { p = pick([5, 10, 15, 20, 25]); N = 20 * rnd(8, 60); n = N * (1 - p / 100); } while (!exact(n, 0));
    return ex('Prévoir les perdus de vue', 'Calculer un effectif à inclure', `Un calcul montre qu'il faut $${nb(n)}$ patients **analysables** par groupe. L'équipe prévoit $${p}$ % de perdus de vue.\n\n**Combien de patients faut-il inclure par groupe ?**`, N,
      'Quelle part des patients inclus restera analysable ?', `On cherche $N$ tel que $${nb(1 - p / 100)} \\times N = ${nb(n)}$.`,
      `Il reste $100 - ${p} = ${100 - p}$ % des patients inclus. Donc\n\n$$N = \\dfrac{${nb(n)}}{${nb(1 - p / 100)}} = ${nb(N)}.$$\n\n**Contrôle.** $${p}$ % de $${nb(N)}$ font $${nb(N - n)}$, et $${nb(N)} - ${nb(N - n)} = ${nb(n)}$. Ajouter $${p}$ % à $${nb(n)}$ ne suffirait pas : le pourcentage porte sur les patients **inclus**.`);
  };
  const nntSurvie = () => {
    let a, b; do { a = rnd(40, 92); b = a + rnd(2, 18); } while (b > 97);
    const t = pick(['un an', 'deux ans', 'trois ans', 'cinq ans']), R = b - a, q = 100 / R, n = Math.ceil(q - 1e-9);
    return ex('Nombre de sujets à traiter d\'après deux survies', 'Calculer un NNT', `À ${t}, la survie estimée est de $${a}$ % dans le groupe témoin et de $${b}$ % dans le groupe traité (essai fictif).\n\n**Combien de patients faut-il traiter pendant ${t} pour éviter un décès ?**\n\n*Arrondir à l'entier supérieur.*`, n,
      'Passer des survies aux risques, puis à la réduction absolue.', r`$NNT = \dfrac{1}{R_0 - R_1}$, et $R_0 - R_1 = S_1 - S_0$.`,
      `Risques de décès : $R_0 = 100 - ${a} = ${100 - a}$ % et $R_1 = 100 - ${b} = ${100 - b}$ %.\n\nRéduction absolue : $${100 - a} - ${100 - b} = ${R}$ points, soit $${nb(R / 100)}$.\n\n$NNT = \\dfrac{1}{${nb(R / 100)}} ${eg(q, 1)}$${exact(q, 0) ? '' : `, arrondi à l'entier supérieur : $${n}$`}.\n\nCe nombre ne vaut que pour cette durée. À une autre date, l'écart entre les courbes change.`);
  };
  const jugerCourbes = () => {
    let A, B, t; do { [A, B] = deux(); t = pick([6, 9, 12, 15, 18]); } while (Sur(B, t) - Sur(A, t) < 0.05);
    const a = Sur(A, t), b = Sur(B, t), D = arr(100 * (b - a)), mA = mediane(A), mB = mediane(B), fA = Sur(A, 24), M = [3, 6, 9, 12, 15, 18, 21], n = Math.ceil(100 / D - 1e-9);
    return juger('Lire deux courbes de survie : juger des affirmations', 'Lire une courbe de Kaplan-Meier', `${INTRO2} L'événement est le décès.${courbes(A, B)}`.trim(), () => [
      C((v) => `Au mois $${t}$, la survie estimée du groupe témoin est $${v}$.`, a, [b, 1 - a, arr(a + 0.1, 2)], `On lit la courbe rouge à la verticale du mois $${t}$ : $${nb(a)}$.`),
      C((v) => `Au mois $${t}$, la réduction absolue du risque de décès est de $${v}$ points.`, D, [D + 5, arr(100 * (1 - b)) || NaN, arr(100 * (b - a) / (1 - a))], `Survies : $${nb(b)}$ et $${nb(a)}$. L'écart est de $${D}$ points.`),
      C((v) => `La médiane de survie du groupe témoin est $${v}$ mois.`, mA, M.filter((x) => Math.abs(x - mA) <= 3), `La courbe rouge atteint ou passe sous $0{,}5$ pour la première fois au mois $${mA}$.`),
      Math.random() < 0.5 ? P('La médiane de survie du groupe traité n\'est pas atteinte.', mB === null, mB === null ? r`La courbe bleue reste au-dessus de $0{,}5$ pendant tout le suivi.` : `La courbe bleue atteint ou passe sous $0{,}5$ au mois $${mB}$ : c'est la médiane.`)
        : P('Plus de la moitié des patients traités sont encore en vie au mois $24$, selon l\'estimation.', Sur(B, 24) > 0.5, `La survie estimée du groupe traité vaut $${nb(Sur(B, 24))}$ au mois $24$.`),
      C((v) => `Selon l'estimation, $${v}$ % des témoins sont décédés au mois $24$.`, arr(100 * (1 - fA)), [arr(100 * fA), arr(100 * (1 - Sur(B, 24)))], `La survie des témoins au mois $24$ est $${nb(fA)}$. Le risque de décès est donc $1 - ${nb(fA)} = ${nb(1 - fA)}$.`),
      C((v) => `Il faut traiter $${v}$ patients pendant $${t}$ mois pour éviter un décès (arrondi à l'entier supérieur).`, n, [D, n + 3, 2 * n], `$NNT = \\dfrac{1}{${nb(D / 100)}} ${eg(100 / D, 1)}$${exact(100 / D, 0) ? '' : `, arrondi à $${n}$`}.`),
      P('L\'écart entre les courbes suffit à prouver que le traitement est efficace, quel que soit le nombre de patients.', false, 'Avec peu de patients, le hasard peut créer un tel écart. Il faut un test, par exemple celui du log-rank.')
    ], 'Repérer d\'abord la bonne courbe, puis la bonne date. À la date d\'une marche, on lit la valeur après la descente.', r`Risque $= 1 - S$. Médiane : premier temps où $S(t) \leq 0{,}5$.`);
  };
  const jugerEssai = () => juger('Construire un essai : juger des affirmations', 'Justifier les choix d\'un protocole', 'Une équipe prépare un essai contrôlé randomisé pour montrer l\'efficacité d\'un traitement.', () => [
    P('Le tirage au sort rend les groupes comparables en moyenne, même pour des facteurs inconnus.', true, 'C\'est son rôle : seul le traitement doit distinguer les groupes au départ.'),
    P('Le double aveugle évite que le jugement des patients ou des soignants dépende du traitement reçu.', true, 'Ni le patient ni l\'équipe ne savent quel traitement est donné.'),
    P('Si un traitement efficace existe déjà, on le donne en général au groupe témoin.', true, 'Donner un placebo priverait ces patients d\'un soin utile. On compare donc à la référence.'),
    P('Le critère principal est choisi avant le début de l\'essai.', true, 'Le choisir après avoir vu les données augmenterait le risque de conclure à tort.'),
    P('Pour détecter une différence plus petite, il faut plus de patients.', true, 'Une petite différence se distingue mal des variations dues au hasard.'),
    P('En analyse de survie, la puissance dépend surtout du nombre d\'événements observés.', true, 'Beaucoup de patients suivis très peu de temps apportent peu d\'événements, donc peu d\'information.'),
    P('Pour augmenter la puissance à risque alpha égal, on peut recruter plus de patients.', true, 'Avec plus de sujets, une même différence se détecte plus souvent.'),
    P('Le tirage au sort rend le double aveugle inutile.', false, 'Le tirage au sort rend les groupes comparables au départ ; l\'aveugle les garde comparables pendant le suivi.'),
    P('On calcule le nombre de sujets à la fin de l\'essai, quand on connaît l\'effet.', false, 'Il se calcule avant, à partir de la différence que l\'on veut détecter.'),
    P('Le tirage au sort garantit que les deux groupes sont exactement identiques.', false, 'Il les équilibre en moyenne. De petites différences dues au hasard restent possibles.'),
    P('On peut attribuer les premiers patients arrivés au groupe traité et les suivants au groupe témoin.', false, 'Les patients recrutés au début peuvent différer des suivants. Seul un vrai tirage au sort évite ce biais.'),
    P('Un placebo contient une petite dose du médicament étudié.', false, 'Il a la même apparence, mais aucune substance active.')
  ], 'Pour chaque précaution, se demander quel biais elle évite.', 'Le tirage au sort agit au départ, l\'aveugle pendant le suivi, le critère unique au moment de conclure.');
  const ordreKM = () => {
    if (Math.random() < 0.5) return G._orderQuestion({ titre: 'Dérouler un calcul de Kaplan-Meier', competence: 'Organiser un calcul de survie', sujet: 'Voici la méthode pour passer d\'une liste de durées à une médiane de survie, dans le désordre.',
      etapes: ['On range les durées dans l\'ordre croissant, en marquant les données censurées.', 'Dans cette liste rangée, on relève les dates où survient au moins un événement.', 'Pour chacune des dates relevées, on compte les sujets à risque juste avant.', r`On divise le nombre d'événements par ce nombre de sujets à risque, et on calcule $1 - \dfrac{d}{n}$.`, r`On multiplie ces probabilités conditionnelles de proche en proche, pour obtenir $S(t)$.`, r`On cherche le premier temps où la fonction obtenue vérifie $S(t) \leq 0{,}5$.`],
      retenir: 'Dates d\'événement, sujets à risque, probabilités conditionnelles, produit, puis lecture de la médiane.' });
    const n = pick([10, 20, 25]), d1 = pick([1, 2, 5].filter((x) => x < n / 3)), c = rnd(1, 3), t1 = rnd(2, 6), tc = t1 + rnd(1, 4), t2 = tc + rnd(1, 5), n1 = n - d1, n2 = n1 - c, d2 = rnd(1, 2);
    return G._orderQuestion({ titre: 'Dérouler un calcul de Kaplan-Meier', competence: 'Organiser un calcul de survie', sujet: `On suit $${n}$ patients. Voici le calcul de la survie estimée au mois $${t2}$, dans le désordre.`,
      etapes: [`Au départ, les $${n}$ patients sont à risque.`, `Au mois $${t1}$, on observe $${d1}$ événement${s(d1)} parmi eux : $S(${t1}) = \\dfrac{${n - d1}}{${n}}$.`, `Il reste alors $${n1}$ patients. Entre les deux dates d'événement, $${c}$ patient${s(c)} ${c > 1 ? 'sont censurés' : 'est censuré'} : il en reste $${n2}$.`, `Au mois $${t2}$, on observe $${d2}$ événement${s(d2)} parmi ces $${n2}$ patients : la probabilité conditionnelle est $\\dfrac{${n2 - d2}}{${n2}}$.`, `On multiplie la survie précédente par cette probabilité : $S(${t2}) = \\dfrac{${n1}}{${n}} \\times \\dfrac{${n2 - d2}}{${n2}} ${eg(n1 / n * (n2 - d2) / n2, 3)}$.`],
      retenir: 'Une censure ne change pas la survie au moment où elle survient. Elle diminue le nombre de sujets à risque à la date suivante.' });
  };

  // =================================================================== Palier 3
  /** Table de log-rank à trois dates : [{ m, a, b, da, db }] (a témoins, b traités à risque ; da, db événements) */
  const tableLR = () => {
    let l, ok;
    do {
      let a = 10 * rnd(3, 6), b = pick([a, 10 * rnd(3, 6)]), m = 0; l = []; ok = true;
      for (let i = 0; i < 3; i++) {
        m += rnd(2, 6); const da = rnd(2, 9), db = rnd(1, 6); l.push({ m, a, b, da, db }); if (da >= a || db >= b) ok = false;
        if (!exact((da + db) * a / (a + b), 1) || a === b) ok = false;
        a -= da + rnd(0, 6); b -= db + rnd(0, 6); if (a < 8 || b < 8) ok = ok && i === 2;
      }
    } while (!ok);
    return l;
  };
  const bilanLR = (l) => { const e = l.map((x) => (x.da + x.db) * x.a / (x.a + x.b)), E0 = arr(somme(e), 1), D = somme(l.map((x) => x.da + x.db)), O0 = somme(l.map((x) => x.da)), E1 = arr(D - E0, 1), O1 = D - O0; return { e, E0, E1, O0, O1, D, chi: (O0 - E0) ** 2 / E0 + (O1 - E1) ** 2 / E1 }; };
  const totalAttendu = () => {
    const l = tableLR(), z = bilanLR(l);
    return ex('Effectif attendu total du log-rank', 'Calculer un effectif attendu du log-rank', `Un essai fictif compare deux groupes. Le tableau donne, à chaque date, les sujets à risque et le nombre total d'événements.\n\n| Mois | Témoins à risque | Traités à risque | Événements |\n|:---:|:---:|:---:|:---:|\n${l.map((x) => `| $${x.m}$ | $${x.a}$ | $${x.b}$ | $${x.da + x.db}$ |`).join('\n')}\n\n**Calculer le nombre total d'événements attendus dans le groupe témoin, sous l'hypothèse nulle du test du log-rank.**`, z.E0,
      'Traiter chaque date séparément, avec ses propres sujets à risque.', r`À chaque date : $e_0 = d \times \dfrac{n_0}{n}$. Puis on additionne.`,
      `Sous $H_0$, les événements se répartissent en proportion des sujets à risque.\n\n${l.map((x, i) => `• Mois $${x.m}$ : $${x.da + x.db} \\times \\dfrac{${x.a}}{${x.a + x.b}} = ${nb(z.e[i])}$.`).join('\n')}\n\nTotal : $E_0 = ${z.e.map(nb).join(' + ')} = ${nb(z.E0)}$.\n\nDans le groupe traité, on attend le reste : $${z.D} - ${nb(z.E0)} = ${nb(z.E1)}$.`);
  };
  const khi = () => {
    let D, E0, O0, c; do { D = rnd(20, 90); E0 = arr(D * rnd(35, 60) / 100, 1); O0 = Math.round(E0) + rnd(3, 14); c = (O0 - E0) ** 2 * (1 / E0 + 1 / (D - E0)); } while (O0 > D - 4 || !clair(c, 2) || Math.abs(c - 3.84) < 0.05 || c > 20);
    const E1 = arr(D - E0, 1), O1 = D - O0, sig = c > 3.84;
    return ex('Statistique du log-rank', 'Réaliser un test du log-rank', `À la fin d'un essai fictif, on a additionné les effectifs sur toutes les dates d'événement.\n\n| Groupe | Observés $O$ | Attendus $E$ |\n|:---|:---:|:---:|\n| Témoin | $${O0}$ | $${nb(E0)}$ |\n| Traité | $${O1}$ | $${nb(E1)}$ |\n\n**Calculer la statistique $\\chi^{2} = \\sum \\dfrac{(O - E)^{2}}{E}$ du test du log-rank.**${arrondi(2)}`, arr(c, 2),
      'La somme porte sur les deux groupes.', `L'écart entre observés et attendus vaut $${nb(arr(O0 - E0, 1))}$ dans un groupe et $${nb(arr(O1 - E1, 1))}$ dans l'autre : les carrés sont égaux.`,
      `$$\\chi^{2} = \\dfrac{(${O0} - ${nb(E0)})^{2}}{${nb(E0)}} + \\dfrac{(${O1} - ${nb(E1)})^{2}}{${nb(E1)}} ${eg(c, 2)}.$$\n\nLe seuil au risque $5$ % est $3{,}84$ ($1$ degré de liberté). ${sig ? `$${nb(arr(c, 2))} > 3{,}84$ : on rejette $H_0$. Les survies diffèrent, en faveur du groupe traité, qui a eu moins d'événements qu'attendu.` : `$${nb(arr(c, 2))} < 3{,}84$ : on ne rejette pas $H_0$. L'essai n'a pas mis en évidence de différence, ce qui ne prouve pas que les traitements se valent.`}`);
  };
  /** Calcul de Kaplan-Meier à deux dates contenant une erreur */
  const erreurKM = () => {
    let n, d1, c, d2, n2, S; do { n = pick([10, 20, 25, 40, 50]); d1 = rnd(1, 5); c = rnd(1, 6); d2 = rnd(1, 4); n2 = n - d1 - c; S = (1 - d1 / n) * (1 - d2 / n2); } while (n2 < 5 || d1 / n > 0.3 || d2 / n2 > 0.3 || !exact(d2 / n2, 3) || !clair(S, 3) || !exact(d1 / n, 3) || d1 / n === d2 / n2);
    const t1 = rnd(2, 6), t2 = t1 + rnd(4, 9), k = rnd(1, 3), corriger = Math.random() < 0.5;
    const calc = (err) => { const p1 = 1 - d1 / n, m = err === 1 ? n - d1 : n2, p2 = err === 2 ? d2 / m : 1 - d2 / m; return [p1, m, p2].map((x) => arr(x, 3)); };
    const dire = (v, err) => [
      `Au mois $${t1}$, il y a $${n}$ sujets à risque et $${d1}$ événement${s(d1)} : $S(${t1}) = 1 - \\dfrac{${d1}}{${n}} = ${nb(v[0])}$.`,
      err === 1 ? `Au mois $${t2}$, le nombre de sujets à risque est $${n} - ${d1} = ${v[1]}$.` : `Au mois $${t2}$, le nombre de sujets à risque est $${n} - ${d1} - ${c} = ${v[1]}$.`,
      `La probabilité de passer le mois $${t2}$, pour ces sujets, est $${err === 2 ? '' : '1 - '}\\dfrac{${d2}}{${v[1]}} ${eg(err === 2 ? d2 / v[1] : 1 - d2 / v[1], 3)}$.`,
      err === 3 ? `La survie au mois $${t2}$ est la moyenne des deux valeurs : $\\dfrac{${nb(v[0])} + ${nb(v[2])}}{2} ${eg((v[0] + v[2]) / 2, 3)}$.` : `La survie au mois $${t2}$ est le produit des deux valeurs : $${nb(v[0])} \\times ${nb(v[2])} ${eg(v[0] * v[2], 3)}$.`
    ].map((x, i) => `**Ligne ${i + 1}** : ${x}`);
    const faux = calc(k), bon = calc(0), pq = [null, `${c > 1 ? `Les $${c}$ patients censurés` : 'Le patient censuré'} entre les deux dates ${c > 1 ? 'ne sont' : 'n\'est'} plus à risque : il faut aussi ${c > 1 ? 'les' : 'le'} retirer.`, 'Le quotient calculé est la probabilité d\'avoir l\'événement. Pour passer la date, il faut la probabilité contraire.', 'Pour être sans événement à la deuxième date, il faut avoir passé la première **puis** la deuxième : on multiplie, on ne fait pas la moyenne.'][k];
    const q = { type: 'exact', title: corriger ? 'Corriger l\'erreur : calcul de Kaplan-Meier' : 'Trouver l\'erreur : calcul de Kaplan-Meier', skill: 'Repérer et corriger une erreur',
      statement: `On suit $${n}$ patients. Au mois $${t1}$, $${d1}$ ${d1 > 1 ? 'ont' : 'a'} l'événement. Entre les mois $${t1}$ et $${t2}$, $${c}$ patient${s(c)} ${c > 1 ? 'sont censurés' : 'est censuré'}. Au mois $${t2}$, $${d2}$ patient${s(d2)} ${d2 > 1 ? 'ont' : 'a'} l'événement. Un étudiant estime la survie au mois $${t2}$. Les résultats sont arrondis au millième.\n\n${dire(faux, k).join('\n\n')}\n\n${corriger ? `Une des lignes est fausse. **Donner la valeur juste de $S(${t2})$.**${arrondi(3)}` : 'Une des lignes est fausse ; les suivantes, s\'il y en a, utilisent son résultat. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*'}`,
      hint1: 'Refaire le compte des sujets à risque à chaque date, sans regarder le travail de l\'étudiant.', hint2: r`Sujets à risque : on retire les événements et les censures. Survie : produit des $1 - \dfrac{d}{n}$.`,
      solution: `La première ligne fausse est la **ligne ${k + 1}**. ${pq}\n\n**Calcul corrigé.**\n\n${dire(bon, 0).map((x) => '• ' + x.replace(/^\*\*Ligne \d\*\* : /, '')).join('\n\n')}` };
    return Object.assign(q, corriger ? { answer: txt(arr(S, 3)), placeholder: 'Le résultat juste' } : { answer: String(k + 1), acceptedAnswers: [`ligne ${k + 1}`, `la ligne ${k + 1}`], placeholder: 'Numéro de la ligne' });
  };
  const jugerHR = () => {
    let h, w; do { h = rnd(10, 18) * 5 / 100; w = rnd(12, 34) / 100; } while (Math.abs(h * Math.exp(w) - 1) < 0.02);
    const a = arr(h * Math.exp(-w), 2), b = arr(h * Math.exp(w), 2), k = arr(100 * (1 - h)), m0 = rnd(8, 20);
    return juger('Interpréter un hazard ratio : juger des affirmations', 'Interpréter un hazard ratio', `Essai randomisé fictif, critère principal : décès. Résultat (traité sur témoin) : $HR = ${nb(h)}$, intervalle de confiance à $95$ % $[${nb(a)} ; ${nb(b)}]$. La médiane de survie du groupe témoin est $${m0}$ mois. On suppose les risques proportionnels.`, () => [
      P(r`L'effet du traitement est significatif au risque $5$ %.`, b < 1, b < 1 ? `L'intervalle ne contient pas $1$, car $${nb(b)} < 1$.` : 'L\'intervalle contient $1$, la valeur « aucun effet ».'),
      C((v) => `À chaque instant, parmi les patients encore en vie, le risque instantané de décès est estimé $${v}$ % plus bas dans le groupe traité.`, k, [100 - k, k + 10], `$1 - ${nb(h)} = ${nb(1 - h)}$, soit $${k}$ %.`),
      P(`À la fin du suivi, il y a forcément $${k}$ % de décès en moins dans le groupe traité.`, false, 'Un $HR$ compare des risques instantanés, pas des nombres de décès accumulés. Ce dernier rapport change avec la durée du suivi.'),
      P(`On obtient la médiane du groupe traité en calculant $${m0} \\div ${nb(h)}$.`, false, 'Un $HR$ n\'est pas un rapport de médianes. Il faut lire la médiane sur la courbe du groupe traité.'),
      C((v) => `La borne de l'intervalle la plus favorable au traitement correspond à une réduction de $${v}$ % du risque instantané.`, arr(100 * (1 - a)), [arr(100 * a), Math.abs(arr(100 * (1 - b)))], `La borne la plus favorable est $${nb(a)}$, et $1 - ${nb(a)} = ${nb(1 - a)}$.`),
      P(r`Si les deux courbes de survie se croisaient nettement, ce $HR$ unique résumerait mal l'effet.`, true, 'Des courbes qui se croisent contredisent l\'hypothèse des risques proportionnels.'),
      P(r`Un $HR$ égal à $1$ signifierait que le traitement ne change pas le risque instantané.`, true, 'C\'est la valeur « aucun effet », comme pour un risque relatif.'),
      P(r`Le $HR$ indique le risque de décès de départ des patients.`, false, 'C\'est un rapport. Il ne dit rien du risque absolu, qu\'il faut lire sur les courbes.')
    ], r`Chercher d'abord si l'intervalle contient $1$.`, r`La réduction du risque instantané est $1 - HR$. Elle vaut à chaque instant, parmi les patients encore sans événement.`);
  };
  const jugerConclure = () => {
    let N, p0, p1, R, ES, a, b; do { N = 100 * rnd(2, 20); p0 = rnd(10, 40); p1 = p0 - rnd(2, 10); R = p0 - p1; ES = 100 * Math.sqrt((p0 * (100 - p0) + p1 * (100 - p1)) / 1e4 / N); a = R - 1.96 * ES; b = R + 1.96 * ES; } while (p1 < 4 || Math.abs(a) < 0.3 || !clair(a, 1) || !clair(b, 1) || !clair(100 * R / p0, 0));
    a = arr(a, 1); b = arr(b, 1); const n = Math.ceil(100 / R - 1e-9), rr = arr(100 * R / p0), sig = a > 0;
    return juger('Conclure un essai : juger des affirmations', 'Juger la conclusion d\'un essai', `Essai fictif de supériorité, avec $${nb(N)}$ patients par groupe suivis un an. Critère principal : une complication. Risque : $${p0}$ % (témoins) et $${p1}$ % (traités). Intervalle de confiance à $95$ % de la réduction absolue du risque : de $${nb(a)}$ à $${nb(b)}$ points.`, () => [
      P(r`La différence est statistiquement significative au risque $5$ %.`, sig, sig ? r`L'intervalle de confiance de la différence ne contient pas $0$.` : r`L'intervalle de confiance de la différence contient $0$.`),
      C((v) => `La réduction relative du risque est d'environ $${v}$ %.`, rr, [R, arr(100 * p1 / p0)], `$\\dfrac{${p0} - ${p1}}{${p0}} ${eg(R / p0, 3)}$, soit environ $${rr}$ %.`),
      C((v) => `D'après les risques observés, il faut traiter $${v}$ patients pendant un an pour éviter une complication (arrondi à l'entier supérieur).`, n, [R, rr].filter((x) => Math.abs(x - n) > 1), `$NNT = \\dfrac{1}{${nb(R / 100)}} ${eg(100 / R, 1)}$${exact(100 / R, 0) ? '' : `, donc $${n}$`}.`),
      P('Un résultat significatif suffit pour dire que le traitement est utile au patient.', false, 'Il faut aussi juger la taille de l\'effet, l\'importance du critère et les effets indésirables.'),
      P('Si un essai n\'est pas significatif, il a prouvé que les deux traitements se valent.', false, 'Il peut manquer de puissance. Pour montrer qu\'un traitement n\'est pas nettement moins bon, on fait un essai de non-infériorité.'),
      sig ? P(`Les données restent compatibles avec une réduction de $${nb(a)}$ ${a >= 2 ? 'points' : 'point'} seulement.`, true, 'C\'est la borne la moins favorable de l\'intervalle de confiance.') : P('Les données restent compatibles avec un risque plus élevé dans le groupe traité.', true, `L'intervalle contient des réductions négatives, jusqu'à $${nb(a)}$, c'est-à-dire des augmentations du risque.`),
      P('Un effet trouvé seulement dans un sous-groupe non prévu doit être confirmé par un autre essai.', true, 'En multipliant les comparaisons, on finit par trouver un résultat significatif par hasard.')
    ], r`Pour une différence de risques, la valeur « aucun effet » est $0$.`, 'Séparer deux questions : le hasard peut-il expliquer l\'écart ? L\'écart compte-t-il pour le patient ?');
  };
  const multiples = () => {
    let k, a, p; do { k = rnd(3, 25); a = pick([5, 5, 5, 1, 2]); p = 100 * (1 - (1 - a / 100) ** k); } while (!clair(p, 0));
    const quoi = pick(['critères secondaires', 'sous-groupes distincts', 'comparaisons']);
    return ex('Risque de faux positif avec plusieurs tests', 'Évaluer le risque des comparaisons multiples', `Un traitement n'a en réalité aucun effet. On fait $${k}$ tests, un pour chacun${quoi === 'comparaisons' ? 'e' : ''} des $${k}$ ${quoi}, chacun au risque $${a}$ %. On suppose les tests indépendants.\n\n**Quelle est la probabilité, en pourcentage, d'obtenir au moins un résultat significatif ?**${arrondi(0)}`, arr(p),
      'Chercher d\'abord la probabilité qu\'aucun test ne soit significatif.', `Un test a une probabilité $${nb(1 - a / 100)}$ de ne pas être significatif. Les tests sont indépendants : on multiplie.`,
      `Aucun test significatif : $${nb(1 - a / 100)}^{${k}} ${eg((1 - a / 100) ** k, 3)}$.\n\nAu moins un : $1 - ${nb(1 - a / 100)}^{${k}} ${eg(p / 100, 4)}$, soit environ $${arr(p)}$ %.\n\nC'est pourquoi un essai se juge sur **un** critère principal. Une correction simple (Bonferroni) consiste à exiger $p \\leq \\dfrac{${nb(a / 100)}}{${k}}$ pour chaque test.`);
  };
  const nonInf = () => {
    const D = rnd(3, 6), cas = rnd(0, 3), z = () => rnd(3, 9) / 10;
    const [a, b] = [() => [-rnd(3, 6) - z(), -rnd(0, 1) - z()], () => [-rnd(0, 3) - z(), rnd(0, D - 2) + z()], () => [-rnd(0, 3) - z(), D + rnd(0, 3) + z()], () => [D + z(), D + rnd(2, 5) + z()]][cas]().map((x) => arr(x, 1));
    const O = ['Le nouveau traitement est supérieur à la référence.', 'La non-infériorité est démontrée, mais pas la supériorité.', 'On ne peut conclure ni à la supériorité, ni à la non-infériorité, ni à un dépassement de la marge.', 'Le nouveau traitement est moins bon que la référence, au-delà de la marge.'];
    const S = [`Tout l'intervalle est sous $0$ : il y a moins d'échecs avec le nouveau traitement, et le hasard ne l'explique pas bien.`, `L'intervalle contient $0$ : la supériorité n'est pas montrée. Mais sa borne supérieure, $${nb(b)}$, est plus petite que la marge $${D}$ : la perte éventuelle reste acceptable.`, `L'intervalle contient $0$ : pas de supériorité. Sa borne supérieure, $${nb(b)}$, dépasse la marge $${D}$ : une perte inacceptable reste possible. L'essai ne permet pas de trancher.`, `Tout l'intervalle est au-dessus de la marge $${D}$ : la perte est plus grande que ce qu'on avait jugé acceptable.`][cas];
    const dit = ['La supériorité demande que tout l\'intervalle soit au-dessous de $0$. Où se trouve ici sa borne supérieure ?',
      cas === 0 ? 'La borne supérieure est bien sous la marge. Regarder aussi où elle se trouve par rapport à $0$.' : `La non-infériorité demande une borne supérieure plus petite que la marge, $${D}$ points. Est-ce le cas ?`,
      cas === 0 ? 'Placer $0$ sur l\'axe : l\'intervalle est-il des deux côtés, ou d\'un seul ?' : cas === 1 ? `Comparer la borne supérieure, $${nb(b)}$, à la marge, $${D}$ points : une perte plus grande que la marge reste-t-elle vraisemblable ?` : `Comparer cette fois la borne inférieure, $${nb(a)}$, à la marge, $${D}$ points.`,
      `Pour l'affirmer, il faudrait que tout l'intervalle soit au-dessus de la marge, $${D}$ points. Où se trouve sa borne inférieure ?`].map((m, i) => (i === cas ? '' : m));
    return { type: 'mcq', title: 'Situer un intervalle par rapport à la marge', skill: 'Conclure un essai de non-infériorité', statement: `Un essai fictif de non-infériorité compare un nouveau traitement à la référence. Le critère est le taux d'**échec**. La marge, fixée avant l'essai, est de $${D}$ points.\n\nIntervalle de confiance à $95$ % de la différence d'échec (nouveau moins référence) : de $${nb(a)}$ à $${nb(b)}$ points.\n\n**Quelle est la conclusion correcte ?**`,
      options: O, explanations: dit, correctIndex: cas, answer: O[cas], hint1: 'Placer l\'intervalle sur un axe, avec les repères $0$ et la marge.', hint2: 'Une différence positive est défavorable au nouveau traitement. La borne supérieure est donc la plus défavorable.', solution: `${S}\n\n**À retenir.** On compare la borne supérieure à $0$ pour la supériorité, et à la marge pour la non-infériorité.` };
  };
  const bilanBR = () => {
    let N, a, b, c, d; do { N = pick([200, 400, 500, 1000, 2000]); a = rnd(8, 30); b = a - rnd(2, 8); c = rnd(1, 6); d = c + rnd(1, 5); } while (b < 2 || a - b === d - c);
    const e = N * (a - b) / 100, f = N * (d - c) / 100, x = e - f;
    return ex('Bilan entre bénéfice et effet indésirable', 'Mettre en balance bénéfice et risque', `Essai fictif, sur un an.\n\n| | Témoins | Traités |\n|:---|:---:|:---:|\n| Infarctus | $${a}$ % | $${b}$ % |\n| Saignement grave | $${c}$ % | $${d}$ % |\n\nOn traite $${nb(N)}$ patients semblables pendant un an.\n\n**Calculer le nombre d'infarctus évités moins le nombre de saignements graves ajoutés.**\n\n*La réponse peut être négative.*`, x,
      'Calculer séparément les infarctus évités et les saignements ajoutés.', `Chaque différence de risque se multiplie par $${nb(N)}$.`,
      `Infarctus évités : $${nb(N)} \\times (${nb(a / 100)} - ${nb(b / 100)}) = ${nb(e)}$.\n\nSaignements ajoutés : $${nb(N)} \\times (${nb(d / 100)} - ${nb(c / 100)}) = ${nb(f)}$.\n\nBilan : $${nb(e)} - ${nb(f)} = ${nb(x)}$.\n\nCe nombre ne suffit pas pour décider : il met sur le même plan deux événements qui n'ont pas la même gravité.`);
  };
  const ordreAnalyse = () => G._orderQuestion(Object.assign({ titre: 'Dérouler une analyse d\'essai', competence: 'Organiser une analyse' }, pick([
    { sujet: 'Voici les étapes d\'un test du log-rank entre un groupe témoin et un groupe traité, dans le désordre.',
      etapes: ['On suppose que les deux fonctions de survie sont identiques.', 'Sous cette hypothèse, on répartit les événements de chaque date en proportion des sujets à risque.', r`On additionne ces effectifs attendus sur toutes les dates, pour obtenir $E_0$ et $E_1$.`, r`On compare ces deux totaux aux effectifs observés, en calculant $\chi^{2}$.`, r`Cette statistique dépasse $3{,}84$, le seuil au risque $5$ %.`, 'On rejette donc l\'hypothèse de départ : les survies diffèrent.'],
      retenir: 'Hypothèse nulle, effectifs attendus date par date, totaux, statistique, seuil, conclusion.' },
    { sujet: 'Voici le calcul d\'un nombre de sujets à traiter en intention de traiter, dans le désordre.',
      etapes: ['On reprend tous les patients tirés au sort, même ceux qui ont arrêté leur traitement.', 'Dans chaque groupe ainsi reconstitué, on divise le nombre d\'événements par l\'effectif.', 'On soustrait les deux risques obtenus : c\'est la réduction absolue du risque.', 'On prend l\'inverse de cette réduction.', 'On arrondit ce quotient à l\'entier supérieur et on précise la durée du suivi.'],
      retenir: 'La population d\'analyse se choisit en premier. Un nombre de sujets à traiter se donne toujours avec une durée.' },
    { sujet: 'Voici les étapes d\'un essai de non-infériorité, dans le désordre.',
      etapes: ['On fixe la marge, c\'est-à-dire la perte maximale acceptable.', 'La marge étant fixée, on mène l\'essai et on recueille les échecs dans les deux groupes.', 'On calcule la différence entre les taux d\'échec observés.', 'On construit l\'intervalle de confiance autour de cette différence.', 'On compare la borne la plus défavorable de cet intervalle à la marge.', 'Cette borne étant plus petite que la marge, on conclut à la non-infériorité.'],
      retenir: 'La marge se fixe avant l\'essai. C\'est la borne la plus défavorable de l\'intervalle qui décide, pas la différence observée.' }
  ])));

  // =================================================================== Palier 4
  const retrouver = () => {
    let n1, d1, d2, n2, S1, S2, c; do { n1 = rnd(12, 60); d1 = rnd(1, 4); c = rnd(1, 9); n2 = n1 - d1 - c; d2 = rnd(1, 4); S1 = pick([0.9, 0.8, 0.75, 0.7, 0.6, 0.5]); S2 = S1 * (1 - d2 / n2); } while (n2 < 6 || S1 > 1 - d1 / n1 + 1e-9 /* survie d'avant la première ligne : au plus 1 */ || !exact(S2, 3) || d2 / n2 > 0.4);
    const t1 = rnd(4, 12), t2 = t1 + rnd(2, 8);
    return ex('Retrouver le nombre de censures', 'Remonter un tableau de Kaplan-Meier', `Extrait d'un tableau de Kaplan-Meier, dont une case est effacée :\n\n| Mois | À risque | Événements | $S(t)$ |\n|:---:|:---:|:---:|:---:|\n| $${t1}$ | $${n1}$ | $${d1}$ | $${nb(S1)}$ |\n| $${t2}$ | ? | $${d2}$ | $${nb(S2)}$ |\n\n**Combien de patients ont été censurés à partir du mois $${t1}$ et avant le mois $${t2}$ ?**`, c,
      `Retrouver d'abord le nombre de sujets à risque au mois $${t2}$, à partir des deux valeurs de $S$.`, `Le quotient des survies vaut $1 - \\dfrac{${d2}}{n}$.`,
      `**Sujets à risque au mois $${t2}$.** On a $1 - \\dfrac{${d2}}{n} = \\dfrac{${nb(S2)}}{${nb(S1)}}$, donc $\\dfrac{${d2}}{n} = \\dfrac{${nb(S1)} - ${nb(S2)}}{${nb(S1)}} = \\dfrac{${nb(S1 - S2)}}{${nb(S1)}}$.\n\nOn en tire $n = \\dfrac{${d2} \\times ${nb(S1)}}{${nb(S1 - S2)}} = ${n2}$.\n\n**Bilan.** Après les événements du mois $${t1}$, il restait $${n1} - ${d1} = ${n1 - d1}$ patients. Il n'y en a plus que $${n2}$ à risque au mois $${t2}$.\n\n$${n1 - d1} - ${n2} = ${c}$ : ce sont les patients censurés entre-temps.`);
  };
  const survieHR = () => {
    let S0, h, S1, rr; do { S0 = rnd(4, 18) * 5 / 100; h = pick([0.4, 0.5, 0.6, 0.7, 0.75, 0.8]); S1 = S0 ** h; rr = (1 - S1) / (1 - S0); } while (!clair(100 * S1, 0) || !clair(rr, 2) || !clair((1 - arr(S1, 3)) / (1 - S0), 2) || arr((1 - arr(S1, 3)) / (1 - S0), 2) !== arr(rr, 2));
    const q = Math.random() < 0.5, t = pick(['un an', 'deux ans', 'trois ans']);
    return ex(q ? 'Du hazard ratio au risque relatif' : 'Survie du groupe traité', 'Relier hazard ratio et survie', `On suppose les risques proportionnels, avec $HR = ${nb(h)}$ (traité sur témoin) pour le décès. À ${t}, la survie du groupe témoin est $S_0 = ${nb(S0)}$. On rappelle que $S_1 = S_0^{\\,HR}$.\n\n${q ? `**Calculer le risque relatif de décès à ${t} (traité sur témoin).**${arrondi(2)}` : `**Calculer la survie du groupe traité à ${t}, en pourcentage.**${arrondi(0)}`}`, q ? arr(rr, 2) : arr(100 * S1),
      q ? 'Calculer d\'abord la survie du groupe traité, puis les deux risques.' : 'Élever la survie du groupe témoin à la puissance indiquée.', q ? r`$RR = \dfrac{1 - S_1}{1 - S_0}$.` : `$S_1 = ${nb(S0)}^{${nb(h)}}$, à la calculatrice.`,
      `$S_1 = ${nb(S0)}^{${nb(h)}} ${eg(S1, 3)}$${q ? '' : `, soit environ $${arr(100 * S1)}$ %`}.\n\n${q ? `Risques : $R_1 = 1 - ${nb(arr(S1, 3))} = ${nb(arr(1 - arr(S1, 3), 3))}$ et $R_0 = 1 - ${nb(S0)} = ${nb(1 - S0)}$.\n\n$RR = \\dfrac{${nb(arr(1 - arr(S1, 3), 3))}}{${nb(1 - S0)}} \\approx ${nb(arr(rr, 2))}$.\n\nLe risque relatif est plus proche de $1$ que le $HR$ : l'écart grandit quand l'événement devient fréquent.` : `**Contrôle.** $HR < 1$ : la survie du groupe traité doit être plus grande que $${nb(S0)}$, et c'est le cas.`}`);
  };
  const pire = () => {
    let N, a, b, p, q; do { N = pick([100, 200, 250, 400, 500]); b = rnd(15, 90); a = b - rnd(5, 30); p = rnd(4, 30); q = rnd(3, 20); } while (a < 5 || b / N > 0.4 || p / N > 0.12 || q / N > 0.12 || !exact(100 * (b - a - p) / N, 1) || a + p === b || !exact(100 * a / N, 1) || !exact(100 * b / N, 1));
    const x = 100 * (b - a - p) / N, y = 100 * (b - a) / N;
    return ex('Scénario le plus défavorable', 'Tester l\'effet des perdus de vue', `Un essai fictif compare deux groupes de $${N}$ patients. Les perdus de vue ont été comptés sans événement.\n\n| | Événements | Perdus de vue |\n|:---|:---:|:---:|\n| Traités | $${a}$ | $${p}$ |\n| Témoins | $${b}$ | $${q}$ |\n\nOn imagine le pire pour le traitement : tous les perdus de vue du groupe traité ont eu l'événement, et aucun chez les témoins.\n\n**Calculer alors la réduction absolue du risque $R_0 - R_1$, en points de pourcentage.**\n\n*La réponse peut être négative.*`, x,
      'Combien d\'événements y aurait-il dans chaque groupe avec cette hypothèse ?', `Dans le groupe traité, on ajoute les $${p}$ perdus de vue aux événements. L'effectif reste $${N}$.`,
      `$R_1 = \\dfrac{${a} + ${p}}{${N}} = ${nb(arr(100 * (a + p) / N, 2))}$ % et $R_0 = \\dfrac{${b}}{${N}} = ${nb(arr(100 * b / N, 2))}$ %.\n\n$R_0 - R_1 = ${nb(x)}$ point${s(Math.abs(x))}, au lieu de $${nb(y)}$ point${s(y)} annoncé${s(y)}.\n\n${x < 0 ? 'Le sens de l\'effet s\'inverse : la conclusion dépend trop des perdus de vue.' : x > y / 2 ? 'L\'effet diminue, mais il garde le même sens et plus de la moitié de sa taille : le résultat résiste assez bien. Il faudrait encore refaire le test avec ces nouveaux nombres.' : 'L\'effet garde le même sens, mais il est au moins deux fois plus petit : le résultat est fragile.'}`);
  };
  const logrankComplet = () => {
    let l, z; do { l = tableLR(); z = bilanLR(l); } while (!clair(z.chi, 2) || Math.abs(z.chi - 3.84) < 0.05 || z.O0 < z.E0 + 1);
    return ex('Log-rank complet sur trois dates', 'Réaliser un test du log-rank', `Un essai fictif compare deux groupes par le test du log-rank. Le tableau donne, à chaque date, le nombre de sujets à risque ($n_0$ témoins, $n_1$ traités) et le nombre d'événements ($d_0$ chez les témoins, $d_1$ chez les traités).\n\n| Mois | $n_0$ | $d_0$ | $n_1$ | $d_1$ |\n|:---:|:---:|:---:|:---:|:---:|\n${l.map((x) => `| $${x.m}$ | $${x.a}$ | $${x.da}$ | $${x.b}$ | $${x.db}$ |`).join('\n')}\n\n**Calculer la statistique $\\chi^{2} = \\dfrac{(O_0 - E_0)^{2}}{E_0} + \\dfrac{(O_1 - E_1)^{2}}{E_1}$.**${arrondi(2)}`, arr(z.chi, 2),
      'Calculer d\'abord les événements attendus chez les témoins, date par date.', r`À chaque date : $e_0 = d \times \dfrac{n_0}{n}$, où $d$ compte les événements des **deux** groupes.`,
      `**Attendus chez les témoins.**\n\n${l.map((x, i) => `• Mois $${x.m}$ : $${x.da + x.db} \\times \\dfrac{${x.a}}{${x.a + x.b}} = ${nb(z.e[i])}$.`).join('\n')}\n\nTotal : $E_0 = ${nb(z.E0)}$. Il y a $${z.D}$ événements en tout, donc $E_1 = ${z.D} - ${nb(z.E0)} = ${nb(z.E1)}$.\n\n**Observés.** $O_0 = ${l.map((x) => x.da).join(' + ')} = ${z.O0}$ et $O_1 = ${l.map((x) => x.db).join(' + ')} = ${z.O1}$.\n\n$$\\chi^{2} = \\dfrac{(${z.O0} - ${nb(z.E0)})^{2}}{${nb(z.E0)}} + \\dfrac{(${z.O1} - ${nb(z.E1)})^{2}}{${nb(z.E1)}} ${eg(z.chi, 2)}.$$\n\n${z.chi > 3.84 ? 'La statistique dépasse $3{,}84$ : les survies diffèrent au risque $5$ %.' : 'La statistique ne dépasse pas $3{,}84$ : la différence n\'est pas significative au risque $5$ %.'}`);
  };
  const nbEvenements = () => {
    let h, p, x, d, y, n; do { h = pick([0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8]); p = pick([20, 25, 30, 40, 50, 60]); x = 31.4 / Math.log(h) ** 2; d = Math.ceil(x); y = 100 * d / p; n = Math.ceil(y - 1e-9); } while (Math.abs(x - Math.round(x)) < 0.02);
    return ex('Combien d\'événements, combien de patients ?', 'Calculer un nombre de sujets', `Pour un test du log-rank entre deux groupes de même taille, au risque $5$ % et avec une puissance de $80$ %, il faut observer environ $D = \\dfrac{31{,}4}{(\\ln HR)^{2}}$ événements **en tout**. On veut détecter $HR = ${nb(h)}$. On prévoit que $${p}$ % des patients auront l'événement pendant le suivi.\n\n**Combien de patients faut-il inclure en tout ?**\n\n*Arrondir d'abord $D$ à l'entier supérieur, puis le nombre de patients à l'entier supérieur.*`, n,
      'Calculer d\'abord le nombre d\'événements nécessaires.', `Si $N$ patients sont inclus, on attend $${nb(p / 100)} \\times N$ événements.`,
      `**Événements.** $\\ln ${nb(h)} ${eg(Math.log(h), 4)}$, donc $D = \\dfrac{31{,}4}{(\\ln ${nb(h)})^{2}} \\approx ${nb(arr(x, 1))}$, soit $${d}$ événements.\n\n**Patients.** On veut $${nb(p / 100)} \\times N \\geq ${d}$ : $N \\geq \\dfrac{${d}}{${nb(p / 100)}} ${eg(y, 1)}$. Il faut inclure $${nb(n)}$ patients.\n\nPlus le $HR$ à détecter est proche de $1$, plus il faut d'événements. Un suivi plus long augmente la part de patients qui ont l'événement : il en faut alors moins.`);
  };
  const rare = () => {
    let k, x, n; do { k = pick([200, 250, 400, 500, 800, 1000, 1500, 2000, 2500, 4000, 5000]); x = Math.log(0.05) / Math.log(1 - 1 / k); n = Math.ceil(x); } while (Math.abs(x - Math.round(x)) < 0.02);
    return ex('Voir au moins un effet indésirable rare', 'Relier effectif et effet rare', `Un effet indésirable touche en réalité un patient sur $${nb(k)}$, indépendamment d'un patient à l'autre.\n\n**Combien de patients faut-il traiter, au minimum, pour avoir au moins $95$ % de chances d'observer cet effet au moins une fois ?**`, n,
      'Passer par l\'événement contraire : ne jamais observer l\'effet.', `On cherche le plus petit entier $n$ tel que $\\left(1 - \\dfrac{1}{${nb(k)}}\\right)^{n} \\leq 0{,}05$.`,
      `Probabilité de ne jamais voir l'effet chez $n$ patients : $\\left(1 - \\dfrac{1}{${nb(k)}}\\right)^{n}$. On veut qu'elle soit au plus égale à $0{,}05$.\n\nOn prend le logarithme, puis on divise par un nombre **négatif**, ce qui change le sens de l'inégalité :\n\n$$n \\geq \\dfrac{\\ln 0{,}05}{\\ln\\left(1 - \\dfrac{1}{${nb(k)}}\\right)} \\approx ${nb(arr(x, 1))}.$$\n\nIl faut au moins $${nb(n)}$ patients, soit environ trois fois $${nb(k)}$. Un essai de phase III est souvent trop petit pour cela : c'est le rôle de la phase IV.`);
  };
  const jugerRendu = () => {
    let N, ar, e1, e2, p, q, b, i1, pp, r0; do { N = pick([200, 400, 500, 1000]); ar = N * pick([10, 15, 20]) / 100; e1 = rnd(6, 90); e2 = rnd(4, 60); b = rnd(20, 200); p = rnd(4, 40); q = rnd(2, 20); i1 = 100 * (e1 + e2) / N; pp = 100 * e1 / (N - ar); r0 = 100 * b / N; } while (!exact(i1, 1) || !exact(pp, 1) || !exact(r0, 1) || r0 > 40 || i1 > r0 - 1.5 || pp > i1 - 1 || e2 / ar > 0.5 || r0 - i1 > 15 || !exact(100 * p / N, 1) || p / N > 0.12 || q / N > 0.12);
    const k = rnd(6, 20), m = arr(100 * (1 - 0.95 ** k)), R = arr(r0 - i1, 1), n = Math.ceil(100 / R - 1e-9), w = arr(i1 + 100 * p / N, 1), rrr = arr(100 * R / r0);
    return juger('Examiner un compte rendu : juger des affirmations', 'Critiquer un essai clinique', `Essai fictif, randomisé, avec $${nb(N)}$ patients par groupe suivis deux ans.\n\n| Groupe | Patients | Événements |\n|:---|:---:|:---:|\n| Traités, protocole suivi | $${N - ar}$ | $${e1}$ |\n| Traités, traitement arrêté | $${ar}$ | $${e2}$ |\n| Témoins | $${N}$ | $${b}$ |\n\nLes perdus de vue ($${p}$ traités et $${q}$ témoins) sont inclus dans ces effectifs et comptés sans événement. Les auteurs ont aussi testé $${k}$ critères secondaires.`, () => [
      C((v) => `En intention de traiter, le risque du groupe traité est $${v}$ %.`, i1, [pp, arr(100 * e2 / ar, 1)], `$\\dfrac{${e1} + ${e2}}{${N}} = ${nb(i1)}$ % : on garde tous les patients tirés au sort.`),
      C((v) => `Le risque du groupe témoin est $${v}$ %.`, r0, [arr(r0 / 2, 1), arr(r0 + 5, 1)], `$\\dfrac{${b}}{${N}} = ${nb(r0)}$ %.`),
      C((v) => `En intention de traiter, le nombre de sujets à traiter pendant deux ans est $${v}$ (arrondi à l'entier supérieur).`, n, [Math.ceil(100 / (r0 - pp) - 1e-9), rrr], `$RAR = ${nb(r0)} - ${nb(i1)} = ${nb(R)}$ points et $\\dfrac{100}{${nb(R)}} ${eg(100 / R, 1)}$${exact(100 / R, 0) ? '' : `, donc $${n}$`}.`),
      P('L\'analyse per protocole est ici plus flatteuse pour le traitement que l\'analyse en intention de traiter.', true, `Elle donne $\\dfrac{${e1}}{${N - ar}} = ${nb(pp)}$ % chez les traités, au lieu de $${nb(i1)}$ %.`),
      C((v) => `Si tous les perdus de vue du groupe traité avaient eu l'événement, le risque de ce groupe serait $${v}$ %.`, w, [arr(i1 + 100 * q / N, 1), arr(pp + 100 * p / N, 1)], `$\\dfrac{${e1} + ${e2} + ${p}}{${N}} = ${nb(w)}$ %, ${w >= r0 ? 'au moins autant que chez les témoins : l\'effet disparaît' : 'toujours moins que chez les témoins'}.`),
      C((v) => `Si le traitement n'avait aucun effet, et avec des tests indépendants au risque $5$ %, la probabilité d'au moins un résultat significatif parmi les critères secondaires serait d'environ $${v}$ %.`, m, [5, Math.abs(5 * k - m) > 4 ? 5 * k : NaN], `$1 - 0{,}95^{${k}} ${eg(m / 100, 2).replace('= ', '\\approx ')}$.`),
      P('Le tirage au sort suffit à garantir que les perdus de vue ne faussent pas le résultat.', false, 'Le tirage au sort équilibre les groupes au départ. Les départs en cours d\'essai peuvent rompre cet équilibre.')
    ], 'Pour chaque proposition, chercher d\'abord quels patients il faut compter.', 'Intention de traiter : tous les patients tirés au sort. Per protocole : seulement le protocole suivi.');
  };
  const ordreDemo = () => G._orderQuestion(pick([
    { competence: 'Démontrer', sujet: r`On suppose les risques proportionnels : $h_1(t) = HR \times h_0(t)$ à tout instant. On veut démontrer que $S_1(t) = \big(S_0(t)\big)^{HR}$.`,
      etapes: [r`Pour tout groupe, le risque instantané est la vitesse de baisse de $S$ rapportée à $S$ : $h = -\dfrac{S'}{S}$.`, r`Dans cette égalité, on reconnaît la dérivée de $\ln S$ : $(\ln S)' = -h$.`, r`On intègre cette dérivée entre $0$ et $t$, avec $\ln S(0) = 0$ : $\ln S(t) = -\displaystyle\int_0^t h(u)\,du$.`, r`On applique cette formule aux deux groupes. Comme $h_1 = HR \times h_0$, on a $\ln S_1(t) = HR \times \ln S_0(t)$.`, r`On prend l'exponentielle des deux membres de cette dernière égalité : $S_1(t) = \big(S_0(t)\big)^{HR}$.`],
      retenir: 'Le logarithme de la survie est l\'opposé du risque instantané accumulé. Multiplier le risque par une constante multiplie ce logarithme.' },
    { competence: 'Démontrer', sujet: r`On suit $n_1$ patients, **sans aucune censure**. On veut démontrer que la méthode de Kaplan-Meier donne la proportion de patients sans événement après la $k$-ième date.`,
      etapes: [r`Comme il n'y a pas de censure, les sujets à risque suivants sont ceux qui restent : $n_{i+1} = n_i - d_i$.`, r`Le facteur de la date $i$ s'écrit donc $1 - \dfrac{d_i}{n_i} = \dfrac{n_i - d_i}{n_i} = \dfrac{n_{i+1}}{n_i}$.`, r`La survie estimée est le produit de ces quotients : $S = \dfrac{n_2}{n_1} \times \dfrac{n_3}{n_2} \times \cdots \times \dfrac{n_{k+1}}{n_k}$.`, r`Dans ce produit, chaque effectif intermédiaire se simplifie : $S = \dfrac{n_{k+1}}{n_1}$.`, r`Ce quotient simplifié est le nombre de patients restants divisé par l'effectif de départ : c'est la proportion cherchée.`],
      retenir: 'Sans censure, la méthode de Kaplan-Meier redonne la proportion habituelle. Elle n\'apporte quelque chose que lorsque des suivis sont incomplets.' },
    { competence: 'Démontrer', sujet: r`Un traitement n'a aucun effet. On fait $k$ tests indépendants au risque $5$ %. On veut démontrer que la probabilité d'au moins un résultat significatif est $1 - 0{,}95^{k}$.`,
      etapes: [r`Sans effet réel, un test pris seul est significatif avec la probabilité $0{,}05$.`, r`Ce même test n'est donc pas significatif avec la probabilité $1 - 0{,}05 = 0{,}95$.`, r`Les $k$ tests sont indépendants : on multiplie ces probabilités, et aucun n'est significatif avec la probabilité $0{,}95^{k}$.`, r`« Au moins un test significatif » est le contraire de l'événement dont on vient de calculer la probabilité.`, r`On passe à ce contraire : la probabilité cherchée est $1 - 0{,}95^{k}$.`],
      retenir: 'Pour « au moins un », on calcule d\'abord la probabilité de « aucun ». Dix tests donnent déjà environ $40$ % de risque de conclure à tort.' }
  ]));

  const FAMILLES = {
    1: [aRisque, marche, reductions, duree, lireHR, jugerVocab, jugerVocab, jugerPhases, jugerPhases, ordreEtude],
    2: [survieListe, survieListe, medianeDeux, ecartDeux, attendu, itt, inclure, nntSurvie, jugerCourbes, jugerCourbes, jugerEssai, jugerEssai, ordreKM],
    3: [totalAttendu, khi, erreurKM, erreurKM, jugerHR, jugerHR, jugerConclure, jugerConclure, multiples, nonInf, bilanBR, ordreAnalyse],
    4: [retrouver, survieHR, survieHR, pire, logrankComplet, nbEvenements, rare, jugerRendu, jugerRendu, ordreDemo]
  };

  Object.assign(G, {
    'complement_pass-12'(tier) { return FAMILLES[tier] ? pick(FAMILLES[tier])() : null; }
  });
})();
