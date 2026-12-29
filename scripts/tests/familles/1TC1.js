'use strict';
/** 1TC1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const val = (s) => Number(String(s).replace(/\\,|\s|\u202f|\u00a0/g, '').replace(/\{,\}|,/g, '.').replace('−', '-'));
const nombres = (s) => [...s.matchAll(/\d+(?:(?:\\,|[\u202f\u00a0])\d{3})*(?:(?:\{,\}|,)\d+)?/g)].map((m) => val(m[0]));
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const net = (x, k = 6) => +x.toFixed(k);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const NB = '([\\d{},]+)';
/** Évolutions citées, dans l'ordre : on fait vraiment évoluer une valeur de départ */
const evolutions = (s) => [...s.matchAll(new RegExp(`(augment[a-zé]*|hausse|baiss[a-zé]*|diminu[a-zé]*)(?: encore)?(?: de|, puis de) \\$${NB}\\\\,\\\\%`, 'g'))].map((m) => [/^(baiss|dimin)/.test(m[1]) ? -1 : 1, val(m[2])]);
const applique = (v, [s, t]) => v + s * v * t / 100;

module.exports = {
  "Passer d'une écriture à une autre": (q) => {
    const s = q.statement, f = s.match(/\\dfrac\{(\d+)\}\{(\d+)\}/), n = nombres(s)[0];
    if (/forme décimale/.test(s)) return net(n / 100);
    if (/fraction irréductible/.test(s)) { const g = pgcd(n, 100); return `${n / g}/${100 / g}`; }
    // on cherche le nombre de centièmes qui redonne la valeur de départ
    const x = f ? f[1] / f[2] : n; for (let k = 1; k <= 3000; k++) if (Math.abs(k / 1000 - x) < 1e-9) return net(k / 10);
    return null;
  },
  'Lire une évolution sur deux bandes': (q) => { const [a, b] = [...label(q).matchAll(/(\d+) cases/g)].map((m) => +m[1]); return net(b * (100 / a) - 100); },
  'Points ou pourcentage': (q) => {
    const [a, b] = [...q.statement.matchAll(/\$([\d]+)\\,\\%\$/g)].map((m) => +m[1]);
    if (/points\*\*/.test(q.statement)) return Math.max(a, b) - Math.min(a, b);
    let t = -100; while (Math.abs(a + a * t / 100 - b) > 1e-9 && t < 400) t += 0.5; return t;
  },
  'Résultat possible ou impossible ?': (q, o) => o.multi(q, (t) => {
    const n = nombres(t); let exact;
    if (/ font /.test(t)) exact = n[0] * n[1] / 100;
    else if (/repas/.test(t)) exact = n[0] * n[1];
    else { exact = applique(n[1], [/hausse/.test(t) ? 1 : -1, n[0]]); }
    return Math.abs(exact - n[2]) <= 0.02;
  }),
  'Calculer avec une formule': (q) => {
    const s = q.statement, v = (x) => val(s.match(new RegExp(`\\$${x} = (\\d+)\\$`))[1]);
    if (/freinage/.test(s)) return net(v('v') * v('v') / 200);
    if (/cardiaque/.test(s)) return net(208 - 7 * val(s.match(/à \$(\d+)\$ ans/)[1]) / 10);
    if (/Fahrenheit/.test(s)) return net(18 * v('C') / 10 + 32);
    return net(v('d') / v('v') * 60);
  },
  "Trouver l'erreur : un taux global": (q) => {
    const s = q.statement, l = [...s.matchAll(/\*\*Ligne \d\*\*.*?: (.*)/g)].map((m) => m[1]), [e1, e2] = evolutions(s.split('**Ligne 1')[0]), dernier = (t) => nombres(t).pop();
    if (Math.abs(applique(100, e1) - 100 * dernier(l[0])) > 1e-6) return 1;
    if (Math.abs(applique(100, e2) - 100 * dernier(l[1])) > 1e-6) return 2;
    const fin = applique(applique(100, e1), e2);
    if (Math.abs(fin - 100 * dernier(l[2])) > 1e-6) return 3;
    const t = l[3].match(/\$([+-])([\d{},]+)/); return Math.abs(fin - 100 - (t[1] === '-' ? -1 : 1) * val(t[2])) > 1e-6 ? 4 : null;
  },
  'Un graphique qui exagère': (q) => { const [a, b] = [...label(q).matchAll(/Barre 20\d\d : ([\d\s\u202f\u00a0]+)/g)].map((m) => val(m[1])); return net(100 * b / a - 100); },
  'Remonter deux évolutions': (q) => {
    const s = q.statement, e = evolutions(s.replace(/, puis de/, ', augmente de')), fin = val(s.match(/(?:alors|alors de) \$([\d\\,{}]+)\$/)[1]);
    for (let v = 10; v <= 3000; v += 10) if (Math.abs(e.reduce(applique, v) - fin) < 1e-6) return v;
    return null;
  },
  'Un total fait de deux parts': (q) => {
    const s = q.statement, x = val(s.match(/représente(?:nt)? \$(\d+)/)[1]), e = evolutions(s).concat(/ne changent pas/.test(s) ? [[1, 0]] : []);
    return net((applique(7 * x, e[0]) + applique(700 - 7 * x, e[1]) - 700) / 7);
  },
  "Combien d'années pour doubler ou perdre la moitié ?": (q) => { const [e] = evolutions(q.statement); let v = 1000, n = 0; while (e[0] > 0 ? v < 2000 : v > 500) { v = applique(v, e); n++; } return n; },
  'Changer de population de référence': (q) => {
    const [a, b, c] = [...q.statement.matchAll(/\$(\d+)\\,\\%\$/g)].map((m) => +m[1]);
    // population de 100 000 : on compte les personnes des deux groupes, puis celles du groupe de référence
    return net(100 * (1000 * a * c / 100) / (1000 * b));
  },
  'Juger des phrases sur les pourcentages': (q, o) => o.multi(q, (t) => {
    const n = [...t.matchAll(/\$\+?(\d+(?:\{,\}\d+)?)\\,\\%\$/g)].map((m) => val(m[1])), f = (...l) => l.reduce((v, x) => v * (1 + x / 100), 100);
    if (/multiplié par/.test(t)) return +t.match(/par \$(\d)\$/)[1] * 100 - 100 === n[0];
    if (/Un taux qui passe/.test(t)) return Math.abs(n[0] * (1 + n[2] / 100) - n[1]) < 1e-9;
    if (/plus petite que celle du départ/.test(t)) return f(n[0], -n[1]) < 100;
    if (/ramène à la valeur/.test(t)) return Math.abs(f(-n[0], n[1]) - 100) < 1e-9;
    if (/même prix que dans l'ordre inverse/.test(t)) return Math.abs(f(-n[0], -n[1]) - f(-n[1], -n[0])) < 1e-9;
    if (/on paie moins cher/.test(t)) return f(-Math.max(n[0], n[1]), -Math.min(n[0], n[1])) < f(-Math.min(n[0], n[1]), -Math.max(n[0], n[1])) - 1e-9;
    if (/Deux hausses/.test(t)) return f(n[0], n[0]) - 100 > n[1];
    if (/Deux baisses/.test(t)) return 100 - f(-n[0], -n[0]) > n[1];
    if (/annuler une hausse/.test(t)) return f(n[0], -n[1]) < 100; // la baisse de même taux va trop loin
    if (/annuler une baisse/.test(t)) return f(-n[0], n[1]) > 100;
    throw new Error(`phrase inconnue : ${t}`);
  }),
  'Une quantité par habitant': (q) => { const [e1, e2] = evolutions(q.statement); return net(applique(5000, e1) / applique(2500, e2) / 2 * 100 - 100); }
};
