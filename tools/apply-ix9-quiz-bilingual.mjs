// One-off: IX9 Motion — translate all quiz whys to [EN,HI] (line, circular).
// Usage: node tools/apply-ix9-quiz-bilingual.mjs   (throws if already bilingual)
import fs from 'fs';
const P = 'index.html';
let html = fs.readFileSync(P, 'utf8');

const unesc = s => s.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
                    .replace(/\\x([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
function blockRange(at) {
  const i = html.indexOf('[', at);
  let d = 0, st = false, esc = false;
  for (let j = i; j < html.length; j++) {
    const c = html[j];
    if (st) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') st = false; continue; }
    if (c === '"') { st = true; continue; }
    if (c === '[') d++;
    else if (c === ']') { d--; if (!d) return { start: i, end: j }; }
  }
  throw new Error('unterminated block at ' + at);
}

const HI = {
  'ix9/line': [
    'त्वरण a = Δv/Δt।',
    'विस्थापन = ग्राफ़ के नीचे का क्षेत्रफल।',
  ],
  'ix9/circular': [
    'अभिकेंद्र त्वरण a = v²/r।',
    'a ∝1/r — त्रिज्या दुगुनी हो तो a आधा।',
  ],
};

for (const [k, his] of Object.entries(HI)) {
  const a1 = html.indexOf(`Q("${k}",`), a2 = html.indexOf(`Q_("${k}",`);
  const at = a1 >= 0 ? a1 : a2;
  if (at < 0) throw new Error(`${k} Q() not found`);
  const { start, end } = blockRange(at);
  const list = JSON.parse(unesc(html.slice(start, end + 1)));
  if (list.length !== his.length) throw new Error(`${k}: ${list.length} questions vs ${his.length} his`);
  if (Array.isArray(list[0][4])) throw new Error(`${k} already bilingual`);
  list.forEach((q, i) => { q[4] = [q[4], his[i]]; });
  html = html.slice(0, start) + JSON.stringify(list) + html.slice(end + 1);
  console.log(`translated ${k} (${list.length})`);
}

fs.writeFileSync(P, html);
console.log('ix9 bilingual transform complete');
