// One-off: IX6 Structure of an Atom — translate all quiz whys to [EN,HI] (atom, models, atom3d).
// Usage: node tools/apply-ix6-quiz-bilingual.mjs   (throws if already bilingual)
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
  'ix6/atom': [
    'क्लोरीन: संयोजकता1।',
    'समान Z, भिन्न A।',
  ],
  'ix6/models': [
    'परमाणु का अधिकांश भाग रिक्त स्थान है।',
    'इलेक्ट्रॉन निश्चित कक्षकों में रहते हैं।',
  ],
  'ix6/atom3d': [
    'थॉमसन ने1897 में।',
    'सुनहरी पत्ती (gold-foil) प्रयोग द्वारा।',
    'K:2, L:8, M:18।',
    '2 +8 +1 =11।',
    'न्यूट्रॉन1932 में मिले।',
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
console.log('ix6 bilingual transform complete');
