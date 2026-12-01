// Per-chapter content audit — bilingual gaps, quiz coverage, label gaps. Advisory (not in the npm test chain).
// Run: node tools/audit-chapters.mjs [ix1 ix2 …]   (default: all chapters)
import fs from 'fs';
import path from 'path';

const root = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

/* string-aware bracket extractor */
function extractArray(src, startNeedle) {
  const i = src.indexOf(startNeedle);
  if (i < 0) throw new Error('not found: ' + startNeedle);
  const open = src.indexOf('[', i);
  let depth = 0, str = false, esc = false;
  for (let j = open; j < src.length; j++) {
    const c = src[j];
    if (str) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') str = false; continue; }
    if (c === '"') { str = true; continue; }
    if (c === '[') depth++;
    else if (c === ']') { depth--; if (!depth) return src.slice(open, j + 1); }
  }
  throw new Error('unterminated: ' + startNeedle);
}
/* extract balanced {...} starting at index of '{' */
function extractObject(src, from) {
  let depth = 0, str = false, esc = false;
  for (let j = from; j < src.length; j++) {
    const c = src[j];
    if (str) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') str = false; continue; }
    if (c === '"') { str = true; continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (!depth) return src.slice(from, j + 1); }
  }
  throw new Error('unterminated object');
}
const deva = s => /[\u0900-\u097F]/.test(s || '');

/* eval chapter data with stub scope */
function evalChapters(srcExpr) {
  const scope = {
    TP: (id, title, hi, build, ref, tag) => ({ id, title, hi, build, ref, tag: tag || 'C' }),
    AD: (kp, no, title, hi, pages, brief, briefHi, topics, kc, act, flags) =>
      ({ kp, no, title, hi, topics, kc, act, flags: flags || [], set: 'adv' }),
    LV: 'lv', MT: 'mt', ES: 'es', PH: 'ph', REF: 'ref',
    COL: { lv: '#3d9a5a', mt: '#7e57c2', es: '#1f9aa8', ph: '#2a79b8', ad: '#c98a2b' },
  };
  const proxy = new Proxy(scope, { has: () => true, get: (t, p) => (p in t) ? t[p] : (() => undefined) });
  const fn = new Function('scope', `with(scope){ return (${srcExpr}); }`);
  return fn(proxy);
}

const chapters = [];
/* Class X — Hi=[…] inline topics */
{
  const expr = extractArray(html, 'Hi=[');
  const data = evalChapters(expr);
  for (const ch of data) chapters.push({ label: `Ch${ch.no}`, set: 'x', keyOf: t => `ch${ch.no}/${t.id}`, ch, topics: ch.topics || [] });
}
/* Class IX + historical + advanced */
for (const [needle, label, set] of [['IXC=[', 'IX', 'ix'], ['IX25=[', '25-26', 'ix25'], ['ADC=[', 'Adv', 'adv']]) {
  const expr = extractArray(html, needle);
  const data = evalChapters(expr);
  for (const ch of data) chapters.push({ label: `${label} ${ch.no}`, set: ch.set || set, keyOf: t => `${ch.kp}/${t.id}`, ch, topics: ch.topics || [] });
}

/* quiz bank: static cf + Q()/Q_() registrations + AL aliases */
const ev = s => new Function('return (' + s + ')')();
const cf = ev(extractObject(html, html.indexOf('cf={') + 3));
/* apply Q()/Q_() registrations and AL aliases in SOURCE order (a later Q may override an alias) */
{
  const ops = [];
  for (const m of html.matchAll(/\bQ_?\("([^"]+)",/g)) {
    const at = html.indexOf(',', html.indexOf(m[0]) + m[0].length - 1);
    const arrStart = html.indexOf('[', at);
    ops.push([m.index, () => { try { cf[m[1]] = ev(extractArray(html.slice(arrStart - 2), '[')); } catch { /* keep static if any */ } }]);
  }
  const alAt = html.indexOf('.forEach(([a,b])=>{if(cf[b])AL(a,b)})');
  if (alAt > 0) {
    const start = html.lastIndexOf('[[', alAt);
    const pairs = ev(html.slice(start, alAt));
    ops.push([alAt, () => { for (const [a, b] of pairs) if (cf[b]) cf[a] = cf[b]; }]);
  }
  ops.sort((a, b) => a[0] - b[0]).forEach(([, run]) => run());
}

/* labels: lb("id","EN","HI",…) */
const labels = [...html.matchAll(/\blb\("([^"]+)","((?:[^"\\]|\\.)*)","((?:[^"\\]|\\.)*)"/g)]
  .map(m => ({ id: m[1], en: m[2], hi: m[3] }));

const only = process.argv.slice(2);
const rows = [];
for (const c of chapters) {
  if (only.length && !only.some(o => c.label.toLowerCase().replace(/\s+/g, '').includes(o.toLowerCase().replace(/\s+/g, '')))) continue;
  const missingHi = c.topics.filter(t => !deva(t.hi)).map(t => t.id);
  const emptyTitle = c.topics.filter(t => !t.title || !t.title.trim()).map(t => t.id);
  const noQuiz = [], badQ = [];
  let whyEn = 0, whyHi = 0, qCount = 0;
  for (const t of c.topics) {
    const k = c.keyOf(t);
    const list = cf[k];
    if (!list || !list.length) { noQuiz.push(t.id); continue; }
    for (const q of list) {
      qCount++;
      if (!q[1] || (!deva(q[1]) && q[1] !== q[0])) badQ.push(k + ' (qHI)');
      if (q.length >= 5) { Array.isArray(q[4]) && deva(String(q[4][1] || '')) ? whyHi++ : whyEn++; }
    }
  }
  const deadQuiz = 0; // cf keys not in registry checked separately below
  rows.push({ ch: c.label, topics: c.topics.length, missingHi, emptyTitle, noQuiz, badQ, qCount, whyEn, whyHi });
}

/* dead cf keys (not owned by any chapter) */
const owned = new Set();
for (const c of chapters) for (const t of c.topics) owned.add(c.keyOf(t));
const dead = Object.keys(cf).filter(k => !owned.has(k));

console.log('chapter | topics | hi-gap | no-quiz | q-count | why-EN | why-HI');
for (const r of rows) {
  console.log(`${r.ch.padEnd(9)} | ${String(r.topics).padStart(6)} | ${String(r.missingHi.length).padStart(6)} | ${String(r.noQuiz.length).padStart(7)} | ${String(r.qCount).padStart(7)} | ${String(r.whyEn).padStart(6)} | ${String(r.whyHi).padStart(6)}`);
  if (r.missingHi.length) console.log(`   ✗ hi-gap: ${r.missingHi.join(', ')}`);
  if (r.emptyTitle.length) console.log(`   ✗ empty title: ${r.emptyTitle.join(', ')}`);
  if (r.noQuiz.length) console.log(`   ✗ no quiz: ${r.noQuiz.join(', ')}`);
  if (r.badQ.length) console.log(`   ✗ bad qHI: ${r.badQ.join(', ')}`);
}
if (dead.length) console.log('\ndead cf keys (no matching topic):', dead.join(', '));
const labelGap = labels.filter(l => !deva(l.hi) && l.hi !== l.en);
if (labelGap.length) console.log(`\nlabels without Hindi (${labelGap.length}):`, labelGap.slice(0, 20).map(l => l.id).join(', ') + (labelGap.length > 20 ? '…' : ''));
console.log(`\n${rows.length} chapters · ${labels.length} labels · ${labelGap.length} label hi-gaps`);
