'use strict';
/** 6D1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
const lignes = (q) => q.statement.split('\n').filter((l) => /^\|/.test(l) && !/^\|\s*:?-/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim().replace(/\$/g, '').replace(/\\,/g, '').replace('{,}', '.')));
const vise = (q) => texte(q).match(/« ([^»?…]+) »(?!.*« [^»?…]+ »)/s)[1];
/** Couples « nom : valeur » d'une description */
const couples = (s) => Object.fromEntries([...s.matchAll(/([^.;:]+) : ([^;.]+)/g)].map((m) => [m[1].trim(), m[2].trim()]));
/** Couples « nom valeur » d'une liste séparée par des virgules ou des points-virgules */
const hauteurs = (s) => Object.fromEntries(s.split(/[,;]/).map((x) => x.trim().match(/^(.*) (\d+)$/)).map((m) => [m[1], +m[2]]));
const som = (l) => l.reduce((s, x) => s + x, 0);

module.exports = {
  // on compte les bâtons tracés dans la bande de la ligne demandée
  'Lire un comptage en bâtons': (q) => {
    const nom = vise(q), svg = q.statement.match(/<svg[\s\S]*?<\/svg>/)[0], y = +svg.match(new RegExp(`<text x="[^"]*" y="([^"]*)"[^>]*>${nom}<`))[1];
    return [...svg.matchAll(/<line x1="([^"]*)" y1="([^"]*)" x2="([^"]*)" y2="([^"]*)"/g)].filter((m) => +m[1] > 80 && +m[2] > y - 18 && +m[2] < y + 10 && +m[4] < y + 10).length;
  },
  'Combien vaut une graduation': (q) => { const m = label(q).match(/sont 0(?:,| et) (\d+).*? il y a (\d+) traits? sans nombre/); let u = 1; while (u * (+m[2] + 1) < +m[1]) u++; return u; },
  'Des réponses au tableau': (q) => { const [t, e] = lignes(q), v = +t[e.indexOf('?')]; return [...q.statement.split('Voici les')[1].split('On range')[0].matchAll(/\$(\d+)\$/g)].filter((m) => +m[1] === v).length; },
  'Lire entre deux graduations': (q) => { const [a, b] = couples(label(q))[vise(q)].match(/\d+/g).map(Number); let x = a; while (x - a < b - x) x++; return x; },
  'La part manquante du disque': (q, o) => { const t = +o.grab(texte(q), /\$(\d+)\$ (?:heures|élèves|adhérents|jours)/)[1], v = Object.values(couples(label(q))).map(Number).filter((x) => !Number.isNaN(x)); let r = 0; while (som(v) + r < t) r++; return r; },
  "Retrouver le critère d'un filtre": (q, o) => {
    const T = lignes(q).slice(1), reste = o.grab(texte(q), /il reste (.*?)\. Quel/)[1].split(/, | et /).sort().join();
    return q.options.map((c) => { const s = +c.replace(/\\,/g, '').match(/\d+/)[0]; return T.filter(([, x]) => (/au moins/.test(c) ? +x >= s : /plus de/.test(c) ? +x > s : /au plus/.test(c) ? +x <= s : +x < s)).map((l) => l[0]).sort().join() === reste; });
  },
  'Faire un choix avec trois critères': (q, o) => {
    const [tete, ...T] = lignes(q), s = texte(q).replace(/\*\*/g, ''), n = (re) => +o.grab(s, re)[1];
    const juge = /Stage/.test(tete[0]) ? ((a, j, p) => ([, d, e, m]) => +d >= j && +e <= p && +m <= a)(n(/ a \$(\d+)\$ ans/), n(/\$(\d+)\$ jours/), n(/\$(\d+)\$ €/))
      : /Balade/.test(tete[0]) ? ((k, m, v) => ([, a, b, c]) => +a <= k && +b <= m && +c >= v)(n(/\$(\d+)\$ km/), n(/\$(\d+)\$ m de/), n(/\$(\d+)\$ points/))
        : ((p, m, e) => ([, a, b, c]) => +a >= p && +b <= m && +c <= e)(n(/\$(\d+)\$ places/), n(/\$(\d+)\$ kg/), n(/\$(\d+)\$ €/));
    const bons = T.filter(juge); if (bons.length !== 1) throw new Error(`${bons.length} choix possibles`);
    return q.options.map((c) => c === bons[0][0]);
  },
  // une information hors du sujet de l'enquête, ou un nombre demandé à un disque sans nombre, n'est pas dans le diagramme
  "Ce qu'un diagramme permet de savoir": (q, o) => { const nombres = !/sans aucun nombre/.test(label(q)); return o.multi(q, (t) => !/filles|durée|distance|prix|3e|jour de|heure|8\$ h|pluie|dimanche/.test(t.replace(/le jour où/, '')) && (nombres || !/^\W*(le nombre|combien)/.test(t.trim()))); },
  'La meilleure échelle pour un diagramme': (q, o) => {
    const [tete, eff] = lignes(q), v = eff.slice(1).map(Number), H = +o.grab(texte(q), /dépasser \$(\d+)\$/)[1], E = o.grab(texte(q), /peut prendre ([^.]*)\./)[1].match(/\d+/g).map(Number);
    const hautes = E.map((e) => v.map((x) => x / e)).filter((l) => l.every((x) => x <= H)).sort((a, b) => som(b) - som(a))[0];
    return hautes[tete.slice(1).indexOf(vise(q))];
  },
  'Le diagramme sans nombres': (q, o) => { const h = hauteurs(label(q).match(/graduations : (.*)\.$/)[1]), t = +o.grab(texte(q), /total est \$(\d+)\$/)[1]; let u = 0; while (som(Object.values(h)) * u < t) u++; return h[vise(q)] * u; },
  'Un seul effectif pour tout le disque': (q, o) => {
    const p = Object.fromEntries(Object.entries(couples(label(q))).map(([k, v]) => [k, parseInt(v, 10)])), [, nom, e] = o.grab(texte(q), /effectif de « ([^»]+) » est \$(\d+)\$/), n = som(Object.values(p));
    let u = 0; while (u * p[nom] < +e) u++; return /effectif total/.test(texte(q)) ? n * u : p[vise(q)] * u;
  },
  "L'axe qui ne part pas de zéro": (q, o) => {
    const [, bas, A, B] = label(q).match(/commence à (\d+) .*? est à (\d+), .*? est à (\d+)/).map(Number);
    return o.multi(q, (t) => { const n = (re) => +t.match(re)[1]; return /de plus qu/.test(t) ? A + n(/eu \$(\d+)\$/) === B : /plus haute/.test(t) ? (A - bas) * n(/est \$(\d+)\$ fois/) === B - bas : /moins que doublé/.test(t) ? B < 2 * A : /fois plus/.test(t) ? A * n(/eu \$(\d+)\$ fois/) === B : n(/eu \$(\d+)\$/) === A; });
  },
  'Croiser un diagramme et un tableau': (q) => { const n = couples(label(q)), [tete, val] = lignes(q); let c = 0; tete.slice(1).forEach((k, i) => { for (let j = 0; j < +n[k]; j++) c += Math.round(100 * val[i + 1]); }); return c / 100; }
};
