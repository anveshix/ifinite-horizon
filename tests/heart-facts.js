// Heart fact tables — every one of the 64 heart parts must resolve a bilingual fact table
// plus an HINFO description. Run: node tests/heart-facts.js
const fs = require('fs');
const path = require('path');
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); };

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const cut = (from, to) => {
  const i = html.indexOf(from);
  if (i < 0) throw new Error('extract failed (start): ' + from);
  const j = html.indexOf(to, i);
  if (j < 0) throw new Error('extract failed (end): ' + to);
  return html.slice(i, j);
};
const expr = src => eval('(' + src.replace(/^const\s+\w+\s*=/, '').replace(/;\s*$/, '') + ')');
const HINFO = expr(cut('const HINFO=', 'const hKind='));
const hKind = expr(cut('const hKind=', '/* fact table'));
const HFACTS = expr(cut('const HFACTS=', 'const factKey='));
const factKey = expr(cut('const factKey=', 'const factsHTML='));

const parts = Object.keys(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'assets', 'heart', 'parts.json'), 'utf8')));
ok(parts.length === 64, `expected 64 heart parts, got ${parts.length}`);

for (const id of parts) {
  const key = factKey(id);
  const f = HFACTS[key];
  ok(!!f && f.length >= 3, `${id}: fact table missing (key ${key})`);
  if (f) {
    f.forEach((row, r) => ok(row.length === 4 && row.every(c => typeof c === 'string' && c.trim()), `${id}: row ${r} must be [EN,HI,EN,HI] non-empty`));
    ok(f.some(row => /[\u0900-\u097F]/.test(row[1]) && /[\u0900-\u097F]/.test(row[3])), `${id}: Hindi cells must carry Devanagari`);
  }
  ok(!!(HINFO[id] || HINFO[hKind(id)]), `${id}: HINFO description missing (kind ${hKind(id)})`);
}
// routing spot-checks
ok(factKey('diaphragm') === 'diaphragm', 'diaphragm must route to its own table');
ok(factKey('brachiocephalic-trunk') === 'brachiocephalic', 'brachiocephalic-trunk must route to its own table');
ok(factKey('lung-l-upper') === 'lung' && factKey('trachea') === 'airway' && factKey('rib-5-l') === 'rib' && factKey('sternum-body') === 'bone', 'kind routing (lung/airway/rib/bone)');
ok(factKey('valve-mitral') === 'valve' && factKey('coronary-lad') === 'coronary' && factKey('aortic-arch') === 'aorta' && factKey('superior-vena-cava') === 'vena-cava', 'kind routing (valve/coronary/aorta/vena)');
// every HFACTS key must be reachable from at least one part
for (const k of Object.keys(HFACTS)) ok(parts.some(p => factKey(p) === k), `HFACTS key "${k}" is unreachable`);

console.log(`heart facts · parts ${parts.length} · tables ${Object.keys(HFACTS).length} · failures ${fails.length}`);
fails.forEach(f => console.log(' ✗', f));
process.exit(fails.length ? 1 : 0);
