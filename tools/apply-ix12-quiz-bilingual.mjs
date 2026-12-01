// One-off: IX12 Sound — translate all quiz whys to [EN,HI] (source, wave, echo).
// Usage: node tools/apply-ix12-quiz-bilingual.mjs   (throws if already bilingual)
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
  'ix12/source': [
    'पिच आवृत्ति के समानुपाती है।',
    'आयाम ध्वनि की तीव्रता निर्धारित करता है।',
  ],
  'ix12/wave': [
    'संपीड़न व विरलताओं के रूप में।',
    'चाल = आवृत्ति × तरंगदैर्ध्य।',
  ],
  'ix12/echo': [
    'श्रवण में0.1सेकंड की देरी (persistence of hearing)।',
    'वे लौटती प्रतिध्वनि का समय मापकर दूरी निकालते हैं।',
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
console.log('ix12 bilingual transform complete');
