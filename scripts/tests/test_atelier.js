#!/usr/bin/env node
/**
 * Boîte à outils des chapitres (js/atelier.js) : écriture des nombres, formes de question, figures.
 * Chaque figure doit tenir dans son cadre et dans la largeur d'un téléphone, porter une description et ne contenir que des attributs permis.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT, createSandbox } = require('./load_site.js');
const win = createSandbox();
for (const f of ['js/adaptiveEngine.js', 'js/generatorsCore.js', 'js/atelier.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), win, { filename: f });
const G = win.MathsGenerators, A = G.atelier, F = G.atelierFigures, B = G.atelierTableaux, S = G.atelierSolides, C = F.C;
let failures = 0, checks = 0;
const same = (got, want, what) => { checks++; if (got !== want) { failures++; console.log(`✗ ${what} : ${JSON.stringify(got)}, attendu ${JSON.stringify(want)}`); } };
const ok = (cond, what) => { checks++; if (!cond) { failures++; console.log('✗ ' + what); } };

// Écriture
same(A.nb(12500.5), '12\\,500{,}5', 'nb'); same(A.nb(-1000), '-1\\,000', 'nb négatif'); same(A.nb(0.1 + 0.2), '0{,}3', 'nb arrondi'); same(A.nb(999), '999', 'nb court');
same(A.txt(-2.5), '\u22122,5', 'txt'); same(A.fr(-6, 8), '-\\dfrac{3}{4}', 'fr'); same(A.fr(6, -3), '-2', 'fr entier'); same(A.fr(0, 5), '0', 'fr nul'); same(A.frac(6, -8), '-\\dfrac{6}{8}', 'frac');
same(A.par(-3), '(-3)', 'par'); same(A.par(4), '4', 'par positif'); same(A.par('-\\dfrac{3}{4}'), '\\left(-\\dfrac{3}{4}\\right)', 'par fraction'); same(A.plus(-3), '- 3', 'plus négatif'); same(A.plus('\\dfrac{1}{2}'), '+ \\dfrac{1}{2}', 'plus fraction');
same(A.poly([3, 0, -4]), '3x^2 - 4', 'poly'); same(A.poly([-1, 1, 1]), '-x^2 + x + 1', 'poly unités'); same(A.poly([0, 0]), '0', 'poly nul'); same(A.poly([2.5, -1], 't'), '2{,}5t - 1', 'poly décimal'); same(A.poly(['-\\dfrac{1}{2}', 0, 3]), '-\\dfrac{1}{2}x^2 + 3', 'poly fraction');
same(A.repPoly([-1, 2.5, -1]), '-x^2+2,5x-1', 'repPoly'); same(A.rep(6, 8), '3/4', 'rep'); same(A.rep(2.5), '2,5', 'rep décimal'); same(A.rep(8, -4), '-2', 'rep entier');
same(A.liste(['a', 'b', 'c']), 'a, b et c', 'liste'); same(A.pl(1, 'bille'), 'bille', 'singulier'); same(A.pl(2, 'œil', 'yeux'), 'yeux', 'pluriel');
for (let i = 0; i < 300; i++) {
  const [p, q] = A.prenoms(2);
  ok(p.nom !== q.nom && /^(elle|il)$/.test(p.il) && (p.il === 'elle') === (p.e === 'e') && p.de.endsWith(p.nom), 'prénoms');
  ok(!/^(de|que) [AEIOUÉÈ]/.test(p.de) && !/^(d'|qu')[^AEIOUYÉÈ]/.test(p.de), 'élision : ' + p.de);
}
const l = [1, 2, 3, 4, 5]; ok(new Set(A.tire(l, 3)).size === 3 && l.join('') === '12345', 'tire ne modifie pas la liste');
ok(A.cherche(() => A.rnd(1, 9), (x) => x === 7) === 7, 'cherche');
const q = A.qcm({ title: 't', skill: 's', statement: 'e', bon: '$1$', faux: [['$2$', 'deux'], ['$1$', 'doublon'], ['$2$', 'encore'], ['$3$', 'trois'], ['$4$', 'quatre'], ['$5$', 'cinq']], hint1: 'a', hint2: 'b', solution: 'c' });
same(JSON.stringify(q.options), '["$1$","$2$","$3$","$4$"]', 'qcm : doublons retirés'); same(q.explanations[2], 'trois', 'qcm : explications en face'); ok(q.type === 'mcq' && q.correctIndex === 0 && q.bon === undefined && q.faux === undefined, 'qcm : champs');
let refuse = false; try { A.qcm({ bon: '1', faux: [['1', ''], ['2', '']] }); } catch (e) { refuse = true; } ok(refuse, 'qcm : refuse moins de trois choix');
ok(/^\n\n\| a \| b \|\n\| :---: \| :---: \|\n\| 1 \| 2 \|\n\n$/.test(A.tableau([['a', 'b'], ['1', '2']])), 'tableau');

// Figures : cadre recalculé d'après les seuls attributs, avec une largeur de lettre plus grande que celle de l'outil
function figure(svg, what) {
  checks++;
  const m = svg.match(/^\n\n<svg class="geo-svg-figure" viewBox="(-?\d+) (-?\d+) (\d+) (\d+)" width="(\d+)" height="(\d+)"[^>]*role="img" aria-label="([^"]{8,})"[^>]*>([\s\S]*)<\/svg>\n\n$/);
  if (!m) { failures++; return console.log(`✗ ${what} : figure mal formée ${svg.slice(0, 160)}`); }
  const [x, y, w, h] = m.slice(1, 5).map(Number);
  if (w > 345) { failures++; console.log(`✗ ${what} : ${w} de large, plus qu'un téléphone`); }
  if (/NaN|undefined|Infinity|\son[a-z]+=|<style|\bid=/.test(svg)) { failures++; console.log(`✗ ${what} : contenu interdit`); }
  const dehors = (a, b) => a < x - 0.5 || a > x + w + 0.5 || b < y - 0.5 || b > y + h + 0.5;
  for (const t of m[8].matchAll(/<text x="([-\d.]+)" y="([-\d.]+)" text-anchor="(\w+)"[^>]*font-size="(\d+)"[^>]*>([^<]*)</g)) {
    const long = t[5].length * t[4] * 0.5, a = +t[1] - (t[3] === 'end' ? long : t[3] === 'start' ? 0 : long / 2);
    if (dehors(a, +t[2]) || dehors(a + long, +t[2] - t[4] * 0.7)) { failures++; console.log(`✗ ${what} : texte « ${t[5]} » hors du cadre`); }
    if (+t[4] < 12) { failures++; console.log(`✗ ${what} : texte trop petit`); }
  }
  for (const p of m[8].matchAll(/<line x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g)) if (dehors(+p[1], +p[2]) || dehors(+p[3], +p[4])) { failures++; console.log(`✗ ${what} : trait hors du cadre`); break; }
  return { label: m[7], dessin: m[8] };
}
const has = (f, re, what) => ok(f && re.test(f.label), `${what} : description « ${f && f.label} »`);
for (let i = 0; i < 120; i++) {
  const a = A.rnd(2, 12), b = A.rnd(2, 12), t = F.triangle({ A: [0, 0], B: [a, 0], C: [0, b] }, { cotes: { AB: `${a} cm`, AC: `${b},25 cm`, BC: '?' }, droit: 'A', angles: { B: '35°' } });
  has(figure(t, 'triangle rectangle'), new RegExp(`^Triangle ABC rectangle en A, angle B : 35°, AB : ${a} cm, AC : ${b},25 cm, BC : \\?\\.$`), 'triangle rectangle');
  const m = A.rnd(-5, 0), M = m + A.rnd(2, 6), s = A.rnd(2, 10), k = A.rnd(1, (M - m) * s - 1), d = figure(F.droite({ min: m, max: M, sous: s, points: [[m + k / s, 'A']] }), 'droite graduée');
  if (d) { // relecture de la position d'après la description
    const u = d.label.match(/partagée en (\d+) parts égales\. A : (?:(\d+) petites? graduations? après|sur) (−?\d+)\.$/);
    ok(u && Math.abs((u[2] ? u[2] / u[1] : 0) + Number(u[3].replace('−', '-')) - (m + k / s)) < 1e-9, 'droite graduée : ' + d.label);
  }
  const p = A.rnd(-3, 3) || 1, r = A.rnd(-3, 3);
  has(figure(F.repere({ x: [-5, 5], y: [-6, 6], courbes: [{ f: (x) => p * x * x + r, nom: 'f', passe: [0, 1] }, { f: (x) => 1 / (x - r - 0.013), c: C.rouge }], points: [[1, p, 'A']], vecteurs: [[[0, 0], [2, 1], 'u']] }), 'repère'), new RegExp(`courbe de f passant par \\(0 ; ${String(r).replace('-', '−')}\\) et \\(1 ; ${String(p + r).replace('-', '−')}\\)`), 'repère');
  const v = Array.from({ length: A.rnd(3, 6) }, () => A.rnd(1, 40));
  has(figure(F.barres({ noms: v.map((x, j) => 'jour ' + j), valeurs: v, axe: 'Nombre de livres' }), 'barres'), new RegExp(`jour 1 ${v[1]}`), 'barres');
}
figure(F.triangle({ E: [0, 0], F: [5, 0], G: [2.5, 6] }, { codes: { EG: 1, FG: 1 }, angles: { E: '67°', G: '?' }, plus: (P) => F.L(...P.G, ...F.milieu(P.E, P.F), { d: '5 4' }) }), 'triangle isocèle');
figure(F.repere({ x: [0, 60], y: [0, 24000], courbes: [{ f: (x) => 400 * x, nom: 'coût' }] }), 'grand repère'); figure(F.repere({ x: [-5, 5], y: [-5, 5], norme: true, points: [[1, 2, 'A']] }), 'repère normé'); figure(F.repere({ x: [0, 1], y: [0, 0.5], courbes: [{ f: (x) => x * (1 - x) }] }), 'petit repère');
has(figure(F.bande([{ v: 3, t: '3/8', c: C.bleu }, { v: 5, t: '?' }], { total: '40 €' }), 'bande'), /2 parts, longueur totale 40 € : 3\/8, \?/, 'bande'); has(figure(F.grille(3, 5, (i, j) => (j < 4 && i < 2 ? C.bleu : null)), 'grille'), /3 lignes et 5 colonnes, 8 cases coloriées/, 'grille');
has(figure(B.arbre([{ nom: 'A', p: '0,3', suites: [{ nom: 'B', p: '0,6' }, { nom: '!B', p: '0,4' }] }, { nom: '!A', p: '0,7' }]), 'arbre'), /A puis contraire de B : 0,4 ; contraire de A : 0,7/, 'arbre');
const md = (t, re, what) => ok(re.test(t), `${what} : ${t}`);
md(B.signes({ x: ['-∞', '-2', '3', '+∞'], lignes: [['x + 2', '-', '0', '+', '', '+'], ['f(x)', '-', '0', '+', '||', '-']] }), /\| \$x\$ \| \$-\\infty\$ \|  \| \$-2\$ \|[^]*\| \$f\(x\)\$ \|  \| \$-\$ \| \$0\$ \| \$\+\$ \| \$\\Vert\$ \| \$-\$ \|  \|/, 'signes');
md(B.variations({ x: ['-∞', '1', '+∞'], v: ['+∞', '-4', '+∞'], signe: ['-', '+'] }), /\| \$f'\(x\)\$ \|  \| \$-\$ \| \$0\$ \| \$\+\$ \|  \|\n\| \$f\(x\)\$ \| \$\+\\infty\$ \| ↘ \| \$-4\$ \| ↗ \| \$\+\\infty\$ \|/, 'variations');
md(B.variations({ x: ['-∞', '3', '+∞'], v: ['2', '-∞ || +∞', '2'], signe: ['-', '-'] }), /\| \$f'\(x\)\$ \|  \| \$-\$ \| \$\\Vert\$ \| \$-\$ \|  \|\n\| \$f\(x\)\$ \| \$2\$ \| ↘ \| \$-\\infty \\Vert \+\\infty\$ \| ↘ \| \$2\$ \|/, 'variations avec une valeur interdite');
md(B.variations({ x: ['-3', '0', '2', '5'], v: ['-1', '4', '1/2', '6'], nom: 'g(x)' }), /\| \$g\(x\)\$ \| \$-1\$ \| ↗ \| \$4\$ \| ↘ \| \$\\frac\{1\}\{2\}\$ \| ↗ \| \$6\$ \|/, 'variations de g');
for (const [n, s] of Object.entries({ pave: S.pave({ L: '12,5 cm', l: '4 cm', h: '3 cm' }), haut: S.pave({ h: '12 cm' }, 5, 5, 12), cylindre: S.cylindre({ r: '3 cm', h: '8 cm' }, 3, 8), cone: S.cone({ r: '3 cm', h: '4 cm', g: '5 cm' }, 3, 4), pyramide: S.pyramide({ a: '6 cm', b: '5 cm', h: '7 cm' }), boule: S.boule({ r: '4 cm' }) })) figure(s, n);

console.log(failures ? `\n${failures} défaut(s) sur ${checks} contrôles` : `✔ Boîte à outils des chapitres : ${checks} contrôles, figures cadrées et décrites`);
process.exit(failures ? 1 : 0);
