'use strict';
/** Org2 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et description de la figure), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const nombre = (s) => Number(String(s).replace(/\$|\\,|\s/g, '').replace(/\{,\}|,/g, '.').replace(/−/g, '-'));
/** Valeurs, une par point, d'un diagramme en points : « 2 à 11, 3 à 12 » */
const valeurs = (s) => [...s.matchAll(/(\d+) à (-?\d+)(?=[,.]|$)/g)].flatMap((m) => Array(+m[1]).fill(+m[2]));
/** Lignes d'un tableau Markdown, sans l'en-tête de chaque ligne */
const lignes = (q) => texte(q).split('\n').filter((l) => /^\|/.test(l) && !/:---/.test(l)).map((l) => l.split('|').slice(2, -1).map((c) => c.trim()));
/** Série écrite valeur par valeur, d'après un tableau d'effectifs */
const deplie = ([V, E]) => V.flatMap((v, i) => Array(nombre(E[i])).fill(nombre(v)));
/** Médiane sans calcul de rang : on retire la plus petite et la plus grande valeur, jusqu'à n'en garder qu'une ou deux */
const mediane = (l) => { const t = l.slice(); while (t.length > 2) { t.splice(t.indexOf(Math.min(...t)), 1); t.splice(t.indexOf(Math.max(...t)), 1); } return t.length === 1 ? t[0] : t[0] + (t[1] - t[0]) / 2; };
/** Moyenne comme point d'équilibre : les écarts à cette valeur se compensent */
const equilibre = (l) => l[0] + l.reduce((s, v) => s + (v - l[0]), 0) / l.length;

/** Ce que chaque situation fait chercher : mots de l'énoncé qui ne laissent qu'un indicateur possible */
const CHERCHE = [[/parts égales|la même somme tous les mois|étapes égales/, 'la moyenne'], [/deux moitiés|deux groupes de même effectif|sur deux coûte/, 'la médiane'], [/du moment le plus froid|économiser, au maximum|proches les uns des autres/, 'l\'étendue'], [/quelle part|plus grande part|quelle proportion/, 'une fréquence']];

/** Valeur d'un calcul écrit en LaTeX : \dfrac{0 \times 4 + 1 \times 7}{11} */
const valeur = (s) => { const [, h, b] = s.match(/^\$\\dfrac\{(.*)\}\{(.*)\}\$$/); return h.split('+').reduce((t, p) => t + p.split('\\times').reduce((x, y) => x * Number(y), 1), 0) / Number(b); };

/** Cases d'une feuille de tableur, d'après sa description ; plage « B2:F2 » ; valeur d'une formule faite de fonctions, de nombres, de + - * et / */
const cases = (q) => Object.fromEntries([...label(q).matchAll(/([A-G]\d) = ([^;]+?)(?= ;|\.$)/g)].map((m) => [m[1], nombre(m[2])]));
const plage = (F, a, b) => { const l = []; for (let c = a.charCodeAt(0); c <= b.charCodeAt(0); c++) for (let i = +a[1]; i <= +b[1]; i++) l.push(F[String.fromCharCode(c) + i]); if (l.some((v) => !Number.isFinite(v))) throw new Error('case vide'); return l; };
const FONCTIONS = { SOMME: (l) => l.reduce((s, v) => s + v, 0), MOYENNE: equilibre, MEDIANE: mediane, MAX: (l) => Math.max(...l), MIN: (l) => Math.min(...l) };
const formule = (F, s) => {
  const t = s.replace(/`|^=/g, '').replace(/^=/, '').replace(/([A-Z]+)\(([A-G]\d):([A-G]\d)\)/g, (m, f, a, b) => FONCTIONS[f](plage(F, a, b))).replace(/[A-G]\d/g, (c) => F[c]);
  const n = t.match(/^([\d.]+)(?:([-/*])([\d.]+))?$/); if (!n) throw new Error('formule illisible : ' + s);
  return n[2] === '/' ? n[1] / n[3] : n[2] === '*' ? n[1] * n[3] : n[2] === '-' ? n[1] - n[3] : +n[1];
};

module.exports = {
  'Choisir l\'indicateur qui répond à la question': (q) => { const vus = CHERCHE.filter(([re]) => re.test(q.statement)); if (vus.length !== 1) throw new Error(`${vus.length} indicateurs possibles`); return vus[0][1]; },
  'Étendue lue sur un diagramme en points': (q) => { const l = valeurs(label(q).split('Nombre de points : ')[1]).sort((a, b) => a - b); return l[l.length - 1] - l[0]; },
  // la série est écrite valeur par valeur, puis sa moyenne est comparée à la valeur de chaque calcul
  'Quel calcul donne la moyenne ?': (q) => {
    const [a, b] = lignes(q), m = equilibre(/^\$/.test(a[0]) ? deplie([a, b]) : b.map(nombre));
    return q.options.map((c) => Math.abs(valeur(c) - m) < 1e-9);
  },

  'Médiane lue sur un diagramme en barres': (q) => mediane([...label(q).matchAll(/(\d+) : (\d+)(?= ;|\.)/g)].flatMap((m) => Array(+m[2]).fill(+m[1]))),
  'Tableur : le nombre affiché par une formule': (q) => formule(cases(q), texte(q).match(/on saisit `(=[^`]+)`/)[1]),
  'Contrôler une moyenne sans la calculer': (q) => { const m = equilibre(deplie(lignes(q))); return q.options.map((c) => Math.abs(nombre(c) - m) < 1e-9); },

  'Comparer deux séries sur un diagramme en points': (q, o) => {
    const D = Object.fromEntries([...label(q).matchAll(/([^\s.]+) : ((?:\d+ à \d+(?:, )?)+)/g)].map((m) => [m[1], valeurs(m[2])])), noms = Object.keys(D), l = Object.values(D), etendue = (t) => Math.max(...t) - Math.min(...t);
    const annonce = nombre(texte(q).match(/la même moyenne : \$(\d+)\$/)[1]);
    if (noms.length !== 2 || l.some((t) => t.length !== 9 || Math.abs(equilibre(t) - annonce) > 1e-9)) throw new Error('deux séries de neuf valeurs, de même moyenne, étaient annoncées');
    return o.multi(q, (t) => {
      let m;
      if ((m = t.match(/^La médiane (?:de |d')(\S+) est plus grande que celle (?:de |d')(\S+)\.$/))) return mediane(D[m[1]]) > mediane(D[m[2]]);
      if ((m = t.match(/^L'étendue est plus petite pour (\S+) que pour (\S+)\.$/))) return etendue(D[m[1]]) < etendue(D[m[2]]);
      if ((m = t.match(/moitié des (?:volées|tournesols) (?:de |d')(\S+) .*\$(\d+)\$/) || t.match(/un soir sur deux, (\S+) .*\$(\d+)\$/))) { const oui = D[m[1]].filter((v) => v >= +m[2]).length; return oui >= D[m[1]].length - oui; }
      if ((m = t.match(/^C'est (\S+) qui/))) return Math.max(...D[m[1]]) === Math.max(...l.flat()) && Math.max(...D[noms.find((n) => n !== m[1])]) < Math.max(...l.flat());
      if (/aussi dispersées/.test(t)) return etendue(l[0]) === etendue(l[1]);
      if (/donc les médianes/.test(t)) return mediane(l[0]) === mediane(l[1]);
      if ((m = t.match(/^Si on réunit les deux séries, la moyenne est encore \$(\d+)\$/))) return Math.abs(equilibre(l.flat()) - m[1]) < 1e-9;
      if (/^La somme des neuf valeurs/.test(t)) return FONCTIONS.SOMME(l[0]) === FONCTIONS.SOMME(l[1]);
      throw new Error('proposition inconnue : ' + t);
    });
  },
  'Juger un titre de journal': (q) => { const l = deplie(lignes(q)), m = equilibre(l); let n = 0; for (const v of l) if (v > m) n++; return 100 * n / l.length; },
  // chaque formule est exécutée sur la feuille ; le résultat attendu vient de la série écrite valeur par valeur
  'Tableur : choisir la bonne formule': (q) => {
    const F = cases(q), tete = (i) => label(q).match(new RegExp(`A${i} = ([^;]+?) ;`))[1], eff = [1, 2].find((i) => /^(Familles|Lancers|Billets|Inscrits|Appels)$/.test(tete(i))), val = 3 - eff;
    const V = plage(F, `B${val}`, `F${val}`), E = plage(F, `B${eff}`, `F${eff}`), l = V.flatMap((v, i) => Array(E[i]).fill(v)), f = texte(q).match(/la fréquence de la valeur \$(\d+)\$/);
    if (!f && plage(F, 'B3', 'F3').some((p, i) => p !== V[i] * E[i])) throw new Error('la ligne 3 devait contenir les produits');
    const attendu = f ? l.filter((v) => v === +f[1]).length / l.length : equilibre(l);
    return q.options.map((c) => Math.abs(formule(F, c) - attendu) < 1e-9);
  },

  // le pourcentage est essayé de 1 en 1, à partir de la valeur de départ
  'Graphique trompeur : la vraie évolution': (q) => {
    const [min, A, B] = label(q).match(/Axe vertical de ([\d\s]+) à .*\. \S+ : ([\d\s]+) ; \S+ : ([\d\s]+)\.$/).slice(1).map(nombre), s = /augmenté/.test(q.statement) ? 1 : -1, fois = { Deux: 2, Trois: 3, Quatre: 4 }[texte(q).match(/« (\S+) fois/)[1]];
    if (Math.abs((s > 0 ? (B - min) / (A - min) : (A - min) / (B - min)) - fois) > 1e-9) throw new Error('le titre ne correspond pas aux barres');
    for (let t = 1; t <= 100; t++) if (Math.abs(A * (100 + s * t) - 100 * B) < 1e-6) return t;
    throw new Error('aucun pourcentage entier');
  },
  // deux groupes de dix valeurs égales à leur moyenne : on déplace la valeur, puis on refait les moyennes
  'Changer de groupe : que deviennent les moyennes ?': (q) => {
    const [a, b, x] = [...texte(q).matchAll(/\$([\d\\,]+)\$/g)].map((m) => nombre(m[1])), un = Array(10).fill(a), deux = Array(10).fill(b);
    un[0] = x; un[1] = 2 * a - x; const s1 = equilibre(un.slice(1)) > a ? 'augmente' : 'baisse', s2 = equilibre([...deux, x]) > b ? 'augmente' : 'baisse';
    return q.options.map((t) => { const m = t.match(/^Les deux moyennes (augmente|baisse)nt\.$/); if (m) return s1 === m[1] && s2 === m[1]; const n = t.match(/^La moyenne .* (augmente|baisse), celle .* (augmente|baisse)\.$/); return n[1] === s1 && n[2] === s2; });
  },
  // la nouvelle valeur prend toutes les valeurs possibles, bien au-delà des deux bouts de la liste
  'Jusqu\'où peut aller la médiane ?': (q) => {
    const l = texte(q).split('\n').find((t) => /^\$\d+\$ ; /.test(t)).split(' ; ').map(nombre), M = [];
    for (let v = Math.min(...l) - 40; v <= Math.max(...l) + 40; v += 0.5) M.push(mediane([...l, v]));
    return /plus grande valeur possible/.test(q.statement) ? Math.max(...M) : Math.min(...M);
  }
};
