#!/usr/bin/env node
/**
 * Copies allégées js/min/ et css/min/ (scripts/light.js), celles que les pages chargent : mêmes mots que la source, dans le même
 * ordre, avec les mêmes passages à la ligne utiles ; feuilles de style sans commentaire, adresses des images toujours justes.
 * (Que les copies soient à jour : node scripts/build_versions.js --check, étape « Versions des ressources ».)
 *
 * Usage : node scripts/tests/test_light.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { tokenize } = require('../js_units.js');
const { hasLight, lightPath, sourcePath, lightJs, lightCss } = require('../light.js');

const ROOT = path.resolve(__dirname, '..', '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const errors = [];
let checks = 0;
const check = (ok, message) => { checks++; if (!ok) errors.push(message); };

/** Mots du programme, chacun précédé de « ¶ » s'il commence une ligne : tout ce dont dépend le sens (point-virgule automatique compris) */
function words(code) {
  const out = [];
  let line = false;
  for (const k of tokenize(code)) {
    if (k.t === 'ws' || k.t === 'comment') { if (k.s.includes('\n')) line = true; continue; }
    out.push((line && out.length ? '¶' : '') + k.s);
    line = false;
  }
  return out;
}
const sample = "const a = 1; // un\n/* deux\n   lignes */ const b = `x // pas un commentaire ${a /* là si */ + 1}`;\nreturn_(/\\/\\*/.test('/*'))\n";
check(lightJs(sample).includes('`x // pas un commentaire') && !/un\n|deux/.test(lightJs(sample).replace('pas un', '')), 'lightJs : commentaires et chaînes');
check(words('f()/* a\nb */g()').join() === words(lightJs('f()/* a\nb */g()')).join(), 'lightJs : un commentaire sur deux lignes sépare deux instructions');
check(lightCss(".a::before { content: '/* ici */'; } /* non */\n.b/* x */.c { background: url('../assets/i.png'); }") === ".a::before { content: '/* ici */'; }\n.b/**/.c { background: url('../../assets/i.png'); }\n", 'lightCss : exemple');

const pages = ['index.html', 'parents.html', 'cours/4e/index.html', 'sujets-de-concours/index.html'].filter((f) => fs.existsSync(path.join(ROOT, f)));
const called = new Set(), tools = JSON.parse(read('index.html').match(/<script id="tool-scripts"[^>]*>([\s\S]*?)<\/script>/)[1]);
for (const page of pages) {
  for (const m of read(page).matchAll(/(?:src|href)="(?:\.\.\/)*((?:js|css)\/[^"?]+\.(?:js|css))/g)) {
    check(!hasLight(sourcePath(m[1])) || m[1] === lightPath(sourcePath(m[1])), `${page} appelle ${m[1]} au lieu de sa copie allégée`);
    if (m[1] !== sourcePath(m[1])) called.add(m[1]);
  }
}
Object.values(tools).flat().map((u) => u.split('?')[0]).filter((f) => f !== sourcePath(f)).forEach((f) => called.add(f));
check(called.size > 35, `copies allégées appelées : ${called.size}`);

let before = 0, after = 0;
for (const file of called) {
  const source = read(sourcePath(file)), copy = read(file);
  before += source.length;
  after += copy.length;
  if (file.endsWith('.js')) {
    const a = words(source), b = words(copy);
    b[0] = b[0].replace('¶', '');
    const at = a.findIndex((w, i) => w !== b[i]);
    check(a.length === b.length && at < 0, `${file} : le programme change${at < 0 ? '' : ` au mot « ${a[at].slice(0, 60)} »`}`);
    try { new vm.Script(copy); checks++; } catch (e) { check(false, `${file} : ${e.message}`); }
    check(!/^\s*\/\/(?! Copie allégée)/m.test(copy) || /`/.test(copy), `${file} : commentaire oublié`);
  } else {
    const flat = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, '').replace(/url\((["']?)(?:\.\.\/)+/g, 'url($1');
    check(flat(source) === flat(copy), `${file} : la feuille de style change`);
    for (const m of copy.matchAll(/url\(["']?(\.\.\/[^"')?#]+)/g)) check(fs.existsSync(path.join(ROOT, path.dirname(file), m[1])), `${file} : image introuvable ${m[1]}`);
  }
}

if (errors.length) {
  errors.slice(0, 20).forEach((e) => console.error(`✖ ${e}`));
  process.exit(1);
}
console.log(`✔ Copies allégées : ${called.size} fichiers, ${checks} vérifications, ${Math.round(100 * (1 - after / before))} % de texte en moins`);
