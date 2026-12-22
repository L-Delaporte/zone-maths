'use strict';
/**
 * Recalcul indépendant des familles de js/complementsSanteC.js (pass-12 ; appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie : survie recalculée patient par patient
 * (redistribution du poids des censurés), effectifs attendus cumulés événement par événement, seuils cherchés par essais successifs.
 */
const { grab, multi, ordre } = require('./sup_tools');

/** Nombres d'un texte, dans l'ordre (LaTeX compris ; figure retirée) */
const nums = (s) => (String(s).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/(\d)\\,(?=\d{3})/g, '$1').replace(/\{,\}/g, '.').replace(/(\d),(\d)/g, '$1.$2').match(/(?<![\d\w}])-?\d+(?:\.\d+)?/g) || []).map(Number);
const arr = (x, d = 0) => Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7) / 10 ** d;
const pareil = (a, b) => Math.abs(a - b) < 1e-6;
/** Lignes de données d'un tableau (sans l'en-tête ni la ligne de tirets) : nombres de chaque ligne */
const tableau = (q) => q.statement.split('\n').filter((l) => /^\|/.test(l) && !/^\|:?-/.test(l)).slice(1);
const gras = (q) => { const m = [...q.statement.matchAll(/\*\*([^*]+(?:\*\*(?:absolue|relative|risque relatif)\*\*[^*]+)?)\*\*/g)]; return m[m.length - 1][1]; };
/** Patients « 4 ; 6^{+} » : [[durée, censuré ?]] */
const patients = (q) => q.statement.split('\n').find((l) => (l.match(/ ; /g) || []).length > 3).split(' ; ').map((x) => [nums(x.replace('^{+}', ''))[0], /\+/.test(x)]);
/** Survie après t par redistribution à droite : le poids d'un censuré est partagé entre les patients encore suivis (équivaut à Kaplan-Meier) */
const survie = (l, t) => {
  const p = l.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([d, c]) => ({ d, c, w: 1 / l.length }));
  p.forEach((x, i) => { if (!x.c) return; const reste = p.slice(i + 1); if (!reste.length) return; reste.forEach((y) => { y.w += x.w / reste.length; }); x.w = 0; });
  return 1 - p.filter((x) => !x.c && x.d <= t).reduce((s, x) => s + x.w, 0);
};
/** Fonctions de survie des deux courbes, relues dans la description de la figure : [témoin, traité] */
const deuxCourbes = (q) => {
  const lab = grab(q.statement, /aria-label="([^"]*)"/)[1];
  return ['témoin', 'traité'].map((g) => { const m = nums(grab(lab, new RegExp(`Groupe ${g} : 1 au départ, ([^.]*)\\.`))[1]); return (t) => { let v = 1; for (let i = 0; i < m.length; i += 2) if (m[i + 1] <= t) v = m[i]; return v; }; });
};
const med = (S) => { for (let t = 0; t <= 24; t++) if (S(t) <= 0.5 + 1e-9) return t; return null; };
/** Khi-deux de deux groupes à partir des observés et attendus, forme factorisée */
const khi2 = (o, e, D) => (o - e) ** 2 * D / (e * (D - e));
const attendus = (rows) => rows.reduce((s, [a, b, d]) => { let x = 0; for (let k = 0; k < d; k++) x += a / (a + b); return s + x; }, 0);
const plusPetit = (ok) => { let n = 1; while (!ok(n)) n++; return n; };
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const dates = (s) => [...s.matchAll(/1er ([a-zéû]+) (\d{4})/g)].map((m) => { const k = MOIS.indexOf(m[1]); if (k < 0) throw new Error('mois ' + m[1]); return 12 * +m[2] + k; });
const erreurKM = (q) => {
  const [n, , d1, , , c, , d2] = nums(q.statement.split('Un étudiant')[0]), l = [];
  for (let i = 0; i < n; i++) l.push(i < d1 ? [1, false] : i < d1 + c ? [2, true] : i < d1 + c + d2 ? [3, false] : [9, true]);
  const S = survie(l, 3), S1 = survie(l, 1), juste = [S1, n - d1 - c, S / S1, S].map((x) => arr(x, 3));
  const lignes = [...q.statement.matchAll(/\*\*Ligne \d\*\* : ([^\n]+)/g)].map((m) => nums(m[1]).pop());
  if (lignes.length !== 4) throw new Error('lignes non lues');
  return { S: arr(S, 3), rang: lignes.findIndex((v, i) => !pareil(v, juste[i])) + 1 };
};
const oui = (l) => l.map((re) => [re, true]), non = (l) => l.map((re) => [re, false]);

module.exports = {
  // ------------------------------------------------------------------ palier 1
  'pass-12 | Compter les sujets à risque': (q) => { const t = nums(gras(q))[0]; let n = 0; for (const [d] of patients(q)) if (!(d < t)) n++; return n; },
  'pass-12 | Franchir une marche': (q) => { const [S, , n, d] = nums(q.statement); return S - S * d / n; },
  'pass-12 | Mesurer une réduction de risque': (q) => { const [N, a, b] = nums(q.statement); return /absolue/.test(q.statement) ? 100 * (a - b) / N : /relative/.test(q.statement) ? 100 * (a - b) / a : b / a; },
  'pass-12 | Du calendrier à la durée de suivi': (q) => { const d = dates(q.statement); return /date de point et/.test(q.statement) ? d[0] - d[1] : d[2] - d[1]; },
  'pass-12 | Traduire un hazard ratio en pourcentage': (q) => { const h = +grab(q.statement, /HR = ([\d{},]+)\$/)[1].replace('{,}', '.'); if ((h < 1) !== /réduit/.test(q.statement)) throw new Error('sens'); return Math.abs(100 - 100 * h); },
  'pass-12 | Vocabulaire de la survie : juger des affirmations': (q) => multi(q, [
    ...oui([/^Un patient sans rechute à la date/, /^Un patient perdu de vue apporte/, /S\(0\) = 1/, /ne peut jamais augmenter/, /^La censure est non informative/, /propre à chaque patient/]),
    ...non([/est un patient guéri/, /retirer les patients censurés/, /descend à chaque donnée censurée/, /^La moyenne des délais/, /exactement au sixième mois/, /toujours un décès/])]),
  'pass-12 | Phases et niveaux de preuve : juger des affirmations': (q) => multi(q, [
    ...oui([/^La phase I étudie/, /^La phase II cherche/, /^La phase III compare/, /^La phase IV a lieu/, /^Un grand essai randomisé bien mené/, /^Une méta-analyse/]),
    ...non([/^Une fois la phase III/, /^La phase I sert/, /^Une série de cas/, /^Un essai randomisé donne toujours/, /^En phase IV, on teste/])]),
  'pass-12 | Les étapes d\'une étude dans l\'ordre': (q) => (/médicament, dans/.test(q.statement) ? ordre(q, [/laboratoire/, /premier essai chez/, /bien tolérées/, /^La dose retenue/, /autorisation/, /en vente/])
    : /participation/.test(q.statement) ? ordre(q, [/^Le médecin vérifie/, /^Le tirage au sort attribue/, /^Le chronomètre/, /^La date de point/, /^On calcule sa durée/])
      : ordre(q, [/^On choisit la question/, /^On fixe la différence/, /^On calcule le nombre/, /^On ouvre le recrutement/, /^On analyse/])),

  // ------------------------------------------------------------------ palier 2
  'pass-12 | Survie estimée à une date': (q) => arr(survie(patients(q), nums(gras(q))[0]), 2),
  'pass-12 | Lire une médiane parmi deux courbes': (q) => med(deuxCourbes(q)[/groupe traité, en mois/.test(gras(q)) ? 1 : 0]),
  'pass-12 | Écart de survie entre deux courbes': (q) => { const t = nums(gras(q))[0], [A, B] = deuxCourbes(q); return arr(100 * B(t) - 100 * A(t), 6); },
  'pass-12 | Effectif attendu à une date': (q) => { const [, a, b, d] = nums(q.statement); return arr(attendus([/groupe témoin si/.test(q.statement) ? [a, b, d] : [b, a, d]]), 6); },
  'pass-12 | Risque selon la population analysée': (q) => { const [x, y] = tableau(q).map(nums); return /intention/.test(gras(q)) ? 100 * (x[1] + y[1]) / (x[0] + y[0]) : 100 * x[1] / x[0]; },
  'pass-12 | Prévoir les perdus de vue': (q) => { const [n, p] = nums(q.statement); return plusPetit((N) => N * (100 - p) / 100 >= n - 1e-9); },
  'pass-12 | Nombre de sujets à traiter d\'après deux survies': (q) => { const [a, b] = nums(q.statement); return plusPetit((n) => n * (b - a) / 100 >= 1 - 1e-9); },
  'pass-12 | Lire deux courbes de survie : juger des affirmations': (q) => {
    const [A, B] = deuxCourbes(q);
    return multi(q, (t) => {
      const v = nums(t);
      if (/survie estimée du groupe témoin est/.test(t)) return pareil(v[1], A(v[0]));
      if (/réduction absolue/.test(t)) return pareil(v[1], 100 * (B(v[0]) - A(v[0])));
      if (/médiane de survie du groupe témoin/.test(t)) return v[0] === med(A);
      if (/médiane de survie du groupe traité n'est pas atteinte/.test(t)) return med(B) === null;
      if (/^Plus de la moitié/.test(t)) return B(24) > 0.5 + 1e-9;
      if (/témoins sont décédés/.test(t)) return pareil(v[0], 100 - 100 * A(24));
      if (/^Il faut traiter/.test(t)) return v[0] === plusPetit((n) => n * (B(v[1]) - A(v[1])) >= 1 - 1e-9);
      if (/suffit à prouver/.test(t)) return false;
      throw new Error('proposition : ' + t);
    });
  },
  'pass-12 | Construire un essai : juger des affirmations': (q) => multi(q, [
    ...oui([/en moyenne, même pour des facteurs/, /^Le double aveugle évite/, /^Si un traitement efficace/, /^Le critère principal est choisi avant/, /^Pour détecter une différence plus petite/, /^En analyse de survie/, /^Pour augmenter la puissance/]),
    ...non([/double aveugle inutile/, /à la fin de l'essai, quand/, /exactement identiques/, /premiers patients arrivés/, /petite dose du médicament/])]),
  'pass-12 | Dérouler un calcul de Kaplan-Meier': (q) => (/médiane de survie, dans/.test(q.statement) ? ordre(q, [/^On range/, /^Dans cette liste/, /^Pour chacune/, /^On divise/, /^On multiplie ces/, /^On cherche/])
    : ordre(q, [/^Au départ/, /parmi eux/, /^Il reste alors/, /probabilité conditionnelle est/, /^On multiplie/])),

  // ------------------------------------------------------------------ palier 3
  'pass-12 | Effectif attendu total du log-rank': (q) => arr(attendus(tableau(q).map((l) => nums(l).slice(1))), 6),
  'pass-12 | Statistique du log-rank': (q) => { const [a, b] = tableau(q).map(nums); if (!pareil(a[0] + b[0], a[1] + b[1])) throw new Error('totaux'); return arr(khi2(a[0], a[1], a[0] + b[0]), 2); },
  'pass-12 | Trouver l\'erreur : calcul de Kaplan-Meier': (q) => erreurKM(q).rang,
  'pass-12 | Corriger l\'erreur : calcul de Kaplan-Meier': (q) => { const z = erreurKM(q); if (!z.rang) throw new Error('aucune erreur'); return z.S; },
  'pass-12 | Interpréter un hazard ratio : juger des affirmations': (q) => {
    const [, h, , a, b] = nums(q.statement.split('La médiane')[0].replace('HR = ', 'HR = 0 ; '));
    if (!(a < h && h < b)) throw new Error('intervalle');
    return multi(q, (t) => {
      const v = nums(t);
      if (/est significatif/.test(t)) return b < 1 || a > 1;
      if (/est estimé/.test(t)) return pareil(v[0] / 100 + h, 1);
      if (/plus favorable/.test(t)) return pareil(v[0] / 100 + a, 1);
      if (/se croisaient/.test(t) || /égal à \$1\$/.test(t)) return true;
      if (/forcément|obtient la médiane|risque de décès de départ/.test(t)) return false;
      throw new Error('proposition : ' + t);
    });
  },
  'pass-12 | Conclure un essai : juger des affirmations': (q) => {
    const [N, p0, p1, , a, b] = nums(q.statement);
    const se = Math.sqrt((p0 * (100 - p0) + p1 * (100 - p1)) / N); // en points
    if (!pareil(a, arr(p0 - p1 - 1.96 * se, 1)) || !pareil(b, arr(p0 - p1 + 1.96 * se, 1))) throw new Error('intervalle');
    return multi(q, (t) => {
      const v = nums(t);
      if (/statistiquement significative/.test(t)) return a > 0;
      if (/réduction relative/.test(t)) return v[0] === arr(100 - 100 * p1 / p0);
      if (/^D'après les risques/.test(t)) return v[0] === plusPetit((n) => n * (p0 - p1) >= 100);
      if (/seulement\.$/.test(t)) return pareil(v[0], a) && a > 0;
      if (/risque plus élevé dans le groupe traité/.test(t)) return a < 0;
      if (/sous-groupe non prévu/.test(t)) return true;
      if (/suffit pour dire|a prouvé/.test(t)) return false;
      throw new Error('proposition : ' + t);
    });
  },
  'pass-12 | Risque de faux positif avec plusieurs tests': (q) => { const [k, , a] = nums(q.statement); let au = 0; for (let i = 0; i < k; i++) au += (1 - au) * a / 100; return arr(100 * au); },
  'pass-12 | Situer un intervalle par rapport à la marge': (q) => {
    const v = nums(q.statement.replace('$95$ %', '')), [D, a, b] = v;
    return q.options.map((o) => (/supérieur à/.test(o) ? b < 0 : /démontrée, mais/.test(o) ? a <= 0 && b >= 0 && b < D : /ni à la/.test(o) ? a <= 0 && b >= D : a >= D));
  },
  'pass-12 | Bilan entre bénéfice et effet indésirable': (q) => { const [x, y] = tableau(q).map(nums), N = nums(q.statement.split('On traite')[1])[0]; return arr(N / 100 * (x[0] + y[0] - x[1] - y[1]), 6); },
  'pass-12 | Dérouler une analyse d\'essai': (q) => (/log-rank/.test(q.statement) ? ordre(q, [/^On suppose/, /^Sous cette hypothèse/, /^On additionne/, /^On compare ces deux totaux/, /^Cette statistique/, /^On rejette/])
    : /intention de traiter/.test(q.statement) ? ordre(q, [/^On reprend/, /^Dans chaque groupe/, /^On soustrait/, /^On prend l'inverse/, /^On arrondit/])
      : ordre(q, [/^On fixe la marge/, /^La marge étant/, /^On calcule la différence/, /^On construit/, /^On compare la borne/, /^Cette borne/])),

  // ------------------------------------------------------------------ palier 4
  'pass-12 | Retrouver le nombre de censures': (q) => {
    const [x, y] = tableau(q), [, n1, d1, S1] = nums(x), [, d2, S2] = nums(y);
    const hit = []; for (let c = 0; n1 - d1 - c > 0; c++) if (Math.abs(S1 * (1 - d2 / (n1 - d1 - c)) - S2) < 1e-6) hit.push(c);
    if (hit.length !== 1) throw new Error(hit.length + ' solutions'); return hit[0];
  },
  'pass-12 | Du hazard ratio au risque relatif': (q) => { const [h, S0] = nums(q.statement.replace(/^[\s\S]*?HR = /, '')); return arr((1 - Math.exp(h * Math.log(S0))) / (1 - S0), 2); },
  'pass-12 | Survie du groupe traité': (q) => { const [h, S0] = nums(q.statement.replace(/^[\s\S]*?HR = /, '')); let S = 1; const n = 200000, f = -Math.log(S0) / n; for (let i = 0; i < n; i++) S -= S * h * f; return arr(100 * S); }, // suivi pas à pas du risque instantané
  'pass-12 | Scénario le plus défavorable': (q) => { const N = nums(q.statement)[0], [a, b] = tableau(q).map(nums); return arr(100 * b[0] / N - 100 * (a[0] + a[1]) / N, 6); },
  'pass-12 | Log-rank complet sur trois dates': (q) => { const R = tableau(q).map(nums), E = attendus(R.map(([, a, da, b, db]) => [a, b, da + db])), O = R.reduce((s, x) => s + x[2], 0), D = R.reduce((s, x) => s + x[2] + x[4], 0); R.forEach((x, i) => { if (i && (x[1] > R[i - 1][1] - R[i - 1][2] || x[3] > R[i - 1][3] - R[i - 1][4])) throw new Error('sujets à risque impossibles'); }); return arr(khi2(O, E, D), 2); },
  'pass-12 | Combien d\'événements, combien de patients ?': (q) => { const h = +grab(q.statement, /détecter \$HR = ([\d{},]+)\$/)[1].replace('{,}', '.'), p = nums(q.statement.split('On prévoit')[1])[0]; const D = plusPetit((d) => d * Math.log(h) ** 2 >= 31.4); return plusPetit((n) => n * p / 100 >= D - 1e-9); },
  'pass-12 | Voir au moins un effet indésirable rare': (q) => { const k = nums(grab(q.statement, /un patient sur (\$[^$]+\$)/)[1])[0]; let n = 0, w = 1; while (w > 0.05) { w *= 1 - 1 / k; n++; } return n; },
  'pass-12 | Examiner un compte rendu : juger des affirmations': (q) => {
    const [x, y, z] = tableau(q).map(nums), N = z[0], [p, , k] = nums(q.statement.split('Les perdus de vue')[1]);
    if (x[0] + y[0] !== N) throw new Error('effectifs');
    const R1 = 100 * (x[1] + y[1]) / N, R0 = 100 * z[1] / N;
    return multi(q, (t) => {
      const v = nums(t);
      if (/risque du groupe traité est/.test(t)) return pareil(v[0], R1);
      if (/^Le risque du groupe témoin/.test(t)) return pareil(v[0], R0);
      if (/nombre de sujets à traiter/.test(t)) return v[0] === plusPetit((n) => n * (R0 - R1) >= 100 - 1e-6);
      if (/plus flatteuse/.test(t)) return 100 * x[1] / x[0] < R1;
      if (/^Si tous les perdus/.test(t)) return pareil(v[0], arr(100 * (x[1] + y[1] + p) / N, 1));
      if (/critères secondaires/.test(t)) { let au = 0; for (let i = 0; i < k; i++) au += (1 - au) / 20; return v[1] === arr(100 * au); }
      if (/^Le tirage au sort suffit/.test(t)) return false;
      throw new Error('proposition : ' + t);
    });
  },
  'pass-12 | Remettre une démonstration dans l\'ordre': (q) => (/risques proportionnels/.test(q.statement) ? ordre(q, [/^Pour tout groupe/, /^Dans cette égalité/, /^On intègre/, /^On applique/, /^On prend l'exponentielle/])
    : /Kaplan-Meier donne/.test(q.statement) ? ordre(q, [/^Comme il n'y a pas/, /^Le facteur/, /^La survie estimée/, /^Dans ce produit/, /^Ce quotient simplifié/])
      : ordre(q, [/^Sans effet réel/, /^Ce même test/, /^Les \$k\$ tests/, /^« Au moins un/, /^On passe à ce contraire/]))
};
