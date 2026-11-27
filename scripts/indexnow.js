#!/usr/bin/env node
/**
 * Signale à IndexNow (Bing, Yandex, Seznam, Naver…) les pages publiées du site.
 * La clé est le fichier <clé>.txt à la racine : il doit être en ligne avant le premier envoi.
 *
 * Usage (après le git push, une fois GitHub Pages à jour) :
 *   node scripts/indexnow.js            toutes les URL de sitemap.xml
 *   node scripts/indexnow.js --changed  seulement les pages modifiées par le dernier commit (ou --since=<commit>)
 *   ajouter --dry-run pour afficher la liste sans rien envoyer
 */
'use strict';
const fs = require('fs');
const path = require('path');
const https = require('https');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const HOST = fs.readFileSync(path.join(ROOT, 'CNAME'), 'utf8').trim();
const KEY_FILE = fs.readdirSync(ROOT).find(f => /^[0-9a-f]{32}\.txt$/.test(f));
if (!KEY_FILE) { console.error('✖ Fichier de clé IndexNow introuvable à la racine'); process.exit(1); }
const KEY = KEY_FILE.slice(0, -4);
if (fs.readFileSync(path.join(ROOT, KEY_FILE), 'utf8').trim() !== KEY) { console.error(`✖ ${KEY_FILE} doit contenir exactement sa clé`); process.exit(1); }

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const sinceArg = args.find(a => a.startsWith('--since='));
const changedOnly = args.includes('--changed') || !!sinceArg;

const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const allUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());

/** Chemin de fichier → URL publique telle qu'écrite dans le sitemap */
function urlForFile(file) {
  const clean = file.replace(/\\/g, '/');
  if (!/\.html$/.test(clean) || clean.startsWith('.') || clean.startsWith('scripts/')) return null;
  const urlPath = clean === 'index.html' ? '' : clean.replace(/(^|\/)index\.html$/, '$1');
  return `https://${HOST}/${urlPath}`;
}

let urls = allUrls;
if (changedOnly) {
  const since = sinceArg ? sinceArg.slice(8) : 'HEAD~1';
  const git = process.platform === 'win32' && fs.existsSync('C:\\Program Files\\Git\\cmd\\git.exe') ? 'C:\\Program Files\\Git\\cmd\\git.exe' : 'git';
  const files = execFileSync(git, ['diff', '--name-only', since, 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean);
  const inSitemap = new Set(allUrls);
  urls = [...new Set(files.map(urlForFile).filter(u => u && inSitemap.has(u)))];
}

if (!urls.length) { console.log('Rien à signaler.'); process.exit(0); }
console.log(`${urls.length} URL à signaler à IndexNow (${HOST})`);
if (dryRun) { urls.slice(0, 20).forEach(u => console.log('  ' + u)); if (urls.length > 20) console.log(`  … et ${urls.length - 20} autres`); process.exit(0); }

const body = JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY_FILE}`, urlList: urls.slice(0, 10000) });
const req = https.request('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(body) }
}, res => {
  let text = '';
  res.on('data', c => { text += c; });
  res.on('end', () => {
    // 200 : reçu · 202 : reçu, clé en cours de vérification · 403 : clé introuvable en ligne · 422 : URL hors du domaine
    const meaning = { 200: 'reçu', 202: 'reçu, clé en cours de vérification', 400: 'requête invalide', 403: 'clé pas encore vérifiée ou introuvable en ligne (juste après la publication : réessayer dans quelques minutes)', 422: 'URL refusées (domaine ou clé)', 429: 'trop de requêtes, réessayer plus tard' }[res.statusCode] || '';
    const ok = res.statusCode === 200 || res.statusCode === 202;
    console[ok ? 'log' : 'error'](`${ok ? '✔' : '✖'} IndexNow : HTTP ${res.statusCode} ${meaning}${text ? ' — ' + text.slice(0, 200) : ''}`);
    process.exit(ok ? 0 : 1);
  });
});
req.on('error', e => { console.error('✖ IndexNow injoignable : ' + e.message); process.exit(1); });
req.end(body);
