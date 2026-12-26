// Copie allégée de js/lacunesEngine.js (scripts/build_versions.js) : modifier la source.
window.MathsLacunes = {
LEVELS: ['6eme', '5eme', '4eme', '3eme', '2nde', '1ere', 'tale', 'L1', 'L2', 'L3'],
CLASSES: {
college: ['6eme', '5eme', '4eme', '3eme'],
lycee: ['2nde', '1ere', '1tc', '1techno', 'tale'],
superieur: ['L1', 'L2', 'L3', 'capes', 'agreg', 'crpe', 'sante', 'pass', 'veto']
},
AS: { '1tc': '1ere', '1techno': '1ere', crpe: '2nde', sante: 'L1', pass: 'L1', veto: 'L1', capes: 'L3', agreg: 'L3' },
MAX_DOMAIN: 15,
MAX_ALL: 25,
MAX_MORE: 20,
DELAYS: [3, 7, 20],
NEEDED: 4,
WINDOW: 5,
MIN_DOMAIN: 3,
ALL_PER_DOMAIN: 4,
ALL_TARGETS: 32,
PRIOR: 0.55,
PRIOR_STEP: 0.08,
_index() {
const map = window.MATHS_LACUNES;
if (this._cache && this._cache.map === map) return this._cache;
const cycle = (s) => Object.keys(this.CLASSES).indexOf(map.domains[s.domain].cycle);
const skills = map.skills.slice().sort((a, b) => cycle(a) - cycle(b));
const byId = {};
const children = {};
map.skills.forEach((s) => { byId[s.id] = s; children[s.id] = []; });
map.skills.forEach((s) => s.requires.forEach((r) => children[r].push(s.id)));
const reach = (id, next) => {
const seen = new Set();
const walk = (i) => next(i).forEach((n) => { if (!seen.has(n)) { seen.add(n); walk(n); } });
walk(id);
return [...seen];
};
const before = {};
const after = {};
map.skills.forEach((s) => {
before[s.id] = reach(s.id, (i) => byId[i].requires);
after[s.id] = reach(s.id, (i) => children[i]);
});
this._cache = { map, skills, byId, before, after };
return this._cache;
},
skill(id) { return this._index().byId[id] || null; },
classes() { return Object.values(this.CLASSES).flat(); },
rank(level) { return this.LEVELS.indexOf(this.AS[level] || level); },
pastSkills(level) {
const rank = this.rank(level);
const { map, skills } = this._index();
return skills.filter((s) => this.rank(s.level) < rank && (!map.domains[s.domain].only || map.domains[s.domain].only.includes(level)));
},
cyclesFor(level) {
const { domains } = this._index().map;
const own = new Set(this.domainsFor(level).map((d) => domains[d].cycle));
return Object.keys(this.CLASSES).filter((c) => own.has(c)).reverse();
},
isCycle(scope) { return Object.keys(this.CLASSES).includes(scope); },
isWide(scope) { return scope === 'tout' || this.isCycle(scope); },
inScope(domain, scope) {
return scope === 'tout' || scope === domain || this._index().map.domains[domain].cycle === scope;
},
domainsFor(level) {
const past = this.pastSkills(level);
return Object.keys(this._index().map.domains)
.filter((d) => past.filter((s) => s.domain === d).length >= this.MIN_DOMAIN);
},
targets(test) {
const { map, before, after } = this._index();
const past = this.pastSkills(test.level);
if (!this.isWide(test.scope)) return past.filter((s) => s.domain === test.scope).map((s) => s.id);
const ids = new Set(past.map((s) => s.id));
const weight = (s) => before[s.id].length + after[s.id].filter((a) => ids.has(a)).length;
const domains = Object.keys(map.domains).filter((d) => !map.domains[d].only && this.inScope(d, test.scope) && past.some((s) => s.domain === d));
const each = Math.min(this.ALL_PER_DOMAIN, Math.max(2, Math.floor(this.ALL_TARGETS / domains.length)));
return domains.flatMap((d) => past.filter((s) => s.domain === d)
.sort((a, b) => weight(b) - weight(a)).slice(0, each).map((s) => s.id));
},
_verdict(id, answers) {
const own = answers.filter((a) => a.s === id).map((a) => a.r);
if (!own.length) return 'inconnu';
if (own.includes('idk')) return 'lacune';
const ok = own.filter((r) => r === 'ok').length;
const ko = own.length - ok;
if (ko >= 2) return 'lacune';
if (ko === 1) return ok >= 2 ? 'fragile' : 'encore';
return ok >= (this.skill(id).guess ? 2 : 1) ? 'acquis' : 'encore';
},
limit(test) {
if (this.isWide(test.scope)) return this.MAX_ALL;
return test.more ? this.MAX_MORE : this.MAX_DOMAIN;
},
canContinue(test) {
return !this.isWide(test.scope) && !test.more && test.answers.length >= this.MAX_DOMAIN
&& !!this.nextSkill(Object.assign({}, test, { more: true }));
},
states(test) {
const { before, after } = this._index();
const over = test.answers.length >= this.limit(test);
const out = {};
const skip = new Set(test.skip || []);
this.pastSkills(test.level).forEach((s) => {
let v = this._verdict(s.id, test.answers);
if (v === 'inconnu' && skip.has(s.id)) v = 'connu';
out[s.id] = { state: over && v === 'encore' ? 'fragile' : v, deduced: false };
});
const direct = (state) => Object.keys(out).filter((id) => out[id].state === state && !out[id].deduced);
const spread = (ids, next, state) => ids.forEach((id) => next[id].forEach((n) => {
if (out[n] && out[n].state === 'inconnu') out[n] = { state, deduced: true };
}));
const gaps = direct('lacune');
spread(direct('acquis'), before, 'acquis');
spread(gaps, after, 'bloque');
return out;
},
nextSkill(test) {
if (test.answers.length >= this.limit(test)) return null;
const { before, after } = this._index();
const st = this.states(test);
const pending = test.answers.map((a) => a.s).find((id) => st[id] && st[id].state === 'encore');
if (pending) return pending;
const pool = new Set(this.targets(test));
Object.keys(st).filter((id) => st[id].state === 'lacune')
.forEach((id) => before[id].forEach((b) => { if (st[b]) pool.add(b); }));
const open = [...pool].filter((id) => st[id].state === 'inconnu');
if (!open.length) return null;
const rank = this.rank(test.level);
const unknown = (list) => list.filter((id) => pool.has(id) && st[id].state === 'inconnu').length;
const gain = (id) => {
const age = rank - this.rank(this.skill(id).level);
const p = Math.min(0.9, this.PRIOR + this.PRIOR_STEP * (age - 1));
return 1 + p * unknown(before[id]) + (1 - p) * unknown(after[id]);
};
return open.map((id) => [gain(id), id]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1))[0][1];
},
repairOrder(test) { return this.orderOf(this.states(test)); },
orderOf(st) {
const { before, after } = this._index();
const todo = Object.keys(st).filter((id) => ['lacune', 'fragile'].includes(st[id].state));
const depth = (id) => before[id].filter((b) => todo.includes(b)).length;
const unsure = (id) => before[id].filter((b) => st[b] && st[b].state === 'inconnu').length;
const isFragile = (id) => Number(st[id].state === 'fragile');
const unlocks = (id) => after[id].filter((a) => st[a]).length;
return todo.sort((a, b) => depth(a) - depth(b) || unsure(a) - unsure(b) || isFragile(a) - isFragile(b)
|| unlocks(b) - unlocks(a) || this.rank(this.skill(a).level) - this.rank(this.skill(b).level) || (a < b ? -1 : 1));
},
newTest(book, level, scope, complete = false) {
const test = { level, scope, answers: [], skip: [] };
if (complete) {
const st = this.profile(book, level);
test.skip = Object.keys(st).filter((id) => st[id].state !== 'inconnu');
}
return test;
},
merge(book, test, today) {
const st = this.states(test);
Object.keys(st).forEach((id) => {
const { state, deduced } = st[id];
if (!['acquis', 'fragile', 'lacune'].includes(state)) return;
const old = book.skills[id];
const repaired = old && ['reparee', 'detruite'].includes(old.st);
if (state === 'acquis' && (repaired || (deduced && old && (old.rep || old.st === 'acquis')))) return;
if (old && old.st === state && old.rep) return; 
book.skills[id] = Object.assign({ st: state, at: today }, deduced ? { ded: true } : {});
});
this._restored(book, test.level);
return book;
},
profile(book, level) {
const { before } = this._index();
const out = {};
this.pastSkills(level).forEach((s) => {
const rec = book.skills[s.id];
const blocked = !rec && before[s.id].some((b) => book.skills[b] && book.skills[b].st === 'lacune');
out[s.id] = { state: rec ? rec.st : blocked ? 'bloque' : 'inconnu', deduced: !!(rec && rec.ded), rec: rec || null };
});
return out;
},
isDomainDone(book, level, domain) {
const st = this.profile(book, level);
const own = this.pastSkills(level).filter((s) => s.domain === domain);
return own.length > 0 && own.every((s) => ['acquis', 'detruite'].includes(st[s.id].state));
},
_restored(book, level) {
const won = new Set(book.won);
Object.keys(this._index().map.domains).forEach((d) => {
if (book.domains.includes(d) || !this.isDomainDone(book, level, d)) return;
if (this.pastSkills(level).some((s) => s.domain === d && won.has(s.id))) book.domains.push(d);
});
},
shakyPrerequisite(book, id) {
const { before } = this._index();
const solid = (r) => book.skills[r] && !book.skills[r].ded && ['acquis', 'reparee', 'detruite'].includes(book.skills[r].st);
const first = this.skill(id).requires.filter((r) => !solid(r)).sort((a, b) => before[a].length - before[b].length)[0];
const weak = (r) => book.skills[r] && ['lacune', 'fragile'].includes(book.skills[r].st);
return first || (this.skill(id).uses || []).find(weak) || null;
},
openRepair(book, id, today) {
const rec = book.skills[id];
if (!rec || !['lacune', 'fragile'].includes(rec.st)) book.skills[id] = { st: 'fragile', at: today };
if (!book.skills[id].rep) book.skills[id].rep = { step: 'rappel', last: [] };
return book.skills[id].rep;
},
soloAnswer(book, id, ok, today) {
const { rep } = book.skills[id];
rep.last = rep.last.concat(ok ? 1 : 0).slice(-this.WINDOW);
if (rep.last.filter(Boolean).length >= this.NEEDED) {
book.skills[id] = { st: 'reparee', at: today, stage: 0, due: this.addDays(today, this.DELAYS[0]) };
return 'reparee';
}
if (rep.last.slice(-2).join() === '0,0') {
book.skills[id].rep = { step: 'rappel', last: [] };
return 'bloquee';
}
return 'encore';
},
addDays(day, n) {
const [y, m, d] = day.split('-').map(Number);
return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
},
dueSkills(book, today) {
return Object.keys(book.skills).filter((id) => this.skill(id) && book.skills[id].st === 'reparee' && book.skills[id].due <= today);
},
nextCheck(book, today, last = null) {
const due = this.dueSkills(book, today);
const pool = due.length > 1 ? due.filter((id) => id !== last) : due;
return pool[Math.floor(Math.random() * pool.length)] || null;
},
checkAnswer(book, id, r, today, level = book.level) {
const rec = book.skills[id];
const ck = (rec.ck || []).concat(r);
if (ck.includes('idk') || ck.filter((x) => x === 'ko').length >= 2) {
book.skills[id] = { st: 'fragile', at: today };
return 'fragile';
}
if (ck.filter((x) => x === 'ok').length < 2) {
rec.ck = ck;
return 'encore';
}
const stage = rec.stage + 1;
if (stage < this.DELAYS.length) {
book.skills[id] = { st: 'reparee', at: rec.at, stage, due: this.addDays(today, this.DELAYS[stage]) };
return 'valide';
}
book.skills[id] = { st: 'detruite', at: today };
if (!book.won.includes(id)) book.won.push(id);
this._restored(book, level);
return 'detruite';
},
chaptersOf(id) { return [...new Set(this.skill(id).sources.map(([chapter]) => chapter))]; },
nextSkills(test, id) {
const after = (r) => this.nextSkill(Object.assign({}, test, { answers: test.answers.concat({ s: id, r }) }));
return [...new Set([after('ok'), after('ko'), after('idk')])].filter((x) => x && x !== id);
},
shapeAdvice(value, q) {
const expected = String(q.answer);
const engine = window.MathsAdaptiveEngine;
if (q.answerType || !/^[\d\s.,;()/−-]+$/.test(expected) || engine.validateAnswer(value, q)) return null;
const right = (text) => engine.validateAnswer(text, q);
const plain = value.replace(/[⁰¹²³⁴-⁹⁻]+/g, (m) => `^${[...m].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'.indexOf(c)).map((i) => (i === 10 ? '-' : i)).join('')}`)
.replace(/\s/g, '').replace(/[−–]/g, '-');
const power = plain.match(/^\d+\^\(?([+-]?\d+)\)?$/);
if (power && right(power[1])) {
return { feedback: 'Regarde ce qui est demandé', adviceText: 'La consigne demande seulement l\'exposant.' };
}
const pi = plain.match(/^(.+?)[*×]?(?:π|pi)$/i);
if (pi && right(pi[1])) {
return { feedback: 'Regarde ce qui est demandé', adviceText: 'La consigne demande seulement le nombre écrit devant π.' };
}
const percent = plain.match(/^(\d+(?:[.,]\d+)?)%$/);
if (percent && right(String(Number((Number(percent[1].replace(',', '.')) / 100).toPrecision(12))))) {
return { feedback: 'Regarde la forme demandée', adviceText: 'La consigne ne demande pas un pourcentage : écris le nombre qui lui est égal.' };
}
const letters = value.toLowerCase().replace(/sqrt|pi/g, '');
if (/[a-z]/.test(letters) && !/aucun|pas/.test(letters)) {
return { feedback: 'Regarde la forme demandée', adviceText: 'La consigne demande d\'écrire seulement les nombres, sans lettre.' };
}
const parts = value.replace(/[()]/g, '').split(';');
if (/ordre croissant|x_1 < x_2/.test(q.statement) && parts.length === 2 && engine.validateAnswer(`(${parts[1]};${parts[0]})`, q)) {
return { feedback: 'Regarde l\'ordre demandé', adviceText: 'Écris les solutions dans l\'ordre croissant.' };
}
return null;
},
question(skillId, test = null) {
const skill = this.skill(skillId);
if (!skill) return null;
const asked = new Set(((test && test.answers) || []).filter((a) => a.s === skillId).map((a) => a.t));
const all = skill.sources.flatMap(([chapter, tier, ...titles]) => titles.map((title) => ({ chapter, tier, title })));
const order = all.map((x) => [asked.has(x.title) ? 1 : 0, Math.random(), x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
for (const [, , x] of order) {
const seed = Math.floor(Math.random() * 1e12).toString(36);
const q = this._draw(skill, x, seed);
if (q) return Object.assign(q, { replay: { n: x.tier, k: seed, e: String(q.answer) } });
}
return null;
},
_draw(skill, { chapter, tier, title }, seed) {
const G = window.MathsGenerators;
const shared = G._sharedHistory;
G._sharedHistory = [];
try {
return G.withSeed(seed, () => G.pickByTitle(chapter, tier, title, { typed: skill.typed }));
} finally { G._sharedHistory = shared; }
},
record(skillId, r, q, value) {
const a = { s: skillId, r, t: q.title };
if (r === 'ok' || q.replay.e.length > 120) return a;
return Object.assign(a, q.replay, r === 'ko' ? { v: String(value).trim().slice(0, 80) } : {});
},
reviewOf(test) {
const items = test.answers.filter((a) => a.k);
return items.length ? { level: test.level, scope: test.scope, items } : null;
},
replay(item) {
const skill = this.skill(item.s);
const source = skill && skill.sources.find(([, tier, ...titles]) => tier === item.n && titles.includes(item.t));
const q = source && this._draw(skill, { chapter: source[0], tier: item.n, title: item.t }, item.k);
return q && String(q.answer) === item.e ? q : null;
}
};
