// One-off: IX7 Atoms and Molecules — translate whys to [EN,HI]:
// Q-blocks (ix7/conserve, ix7/molecules) + static-cf keys aliased by ix7 (ch3/ionic, ch4/covalent).
// Usage: node tools/apply-ix7-quiz-bilingual.mjs   (throws if already bilingual)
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
function translateList(at, his, label) {
  const { start, end } = blockRange(at);
  const list = JSON.parse(unesc(html.slice(start, end + 1)));
  if (list.length !== his.length) throw new Error(`${label}: ${list.length} questions vs ${his.length} his`);
  if (Array.isArray(list[0][4])) throw new Error(`${label} already bilingual`);
  list.forEach((q, i) => { q[4] = [q[4], his[i]]; });
  html = html.slice(0, start) + JSON.stringify(list) + html.slice(end + 1);
  console.log(`translated ${label} (${list.length})`);
}

const Q_HI = {
  'ix7/conserve': [
    'द्रव्यमान संरक्षण का नियम (लैवॉज़िए)।',
    'स्थिर अनुपात का नियम (प्रूस्ट)।',
  ],
  'ix7/molecules': [
    '23 +35.5 =58.5।',
    'CO₂ में परमाणु इलेक्ट्रॉन साझा करते हैं।',
  ],
};
const CF_HI = {
  'ch3/ionic': [
    'सोडियम एक इलेक्ट्रॉन त्यागता है: Na → Na⁺ + e⁻।',
    'केवल पिघली अवस्था या घोल में ही आयन विचरण के लिए स्वतंत्र होते हैं।',
    'क्लोरीन (2,8,7) एक इलेक्ट्रॉन ग्रहण करता है।',
  ],
  'ch4/covalent': [
    'कार्बन के4 संयोजी इलेक्ट्रॉन हैं; प्रत्येक एक H परमाणु से साझा होकर चार बंध बनाता है।',
    'प्रत्येक नाइट्रोजन को3 इलेक्ट्रॉन चाहिए, इसलिए N≡N त्रि-बंध।',
    'इलेक्ट्रॉन साझे होते हैं, स्थानांतरित नहीं — इसलिए धारा बहाने वाले आवेशित कण नहीं होते।',
  ],
};

for (const [k, his] of Object.entries(Q_HI)) {
  const a1 = html.indexOf(`Q("${k}",`), a2 = html.indexOf(`Q_("${k}",`);
  const at = a1 >= 0 ? a1 : a2;
  if (at < 0) throw new Error(`${k} Q() not found`);
  translateList(at, his, k);
}
const cfStart = html.indexOf('{', html.indexOf('cf={'));
for (const [k, his] of Object.entries(CF_HI)) {
  const keyAt = html.indexOf(`"${k}":`, cfStart);
  if (keyAt < 0) throw new Error(`${k} not in static cf`);
  translateList(keyAt, his, k);
}

fs.writeFileSync(P, html);
console.log('ix7 bilingual transform complete');
