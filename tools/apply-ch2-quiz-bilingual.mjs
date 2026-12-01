// One-off: Class X Ch2 Acids, Bases and Salts — translate static-cf quiz whys to [EN,HI].
// Usage: node tools/apply-ch2-quiz-bilingual.mjs   (throws if already bilingual)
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

const CF_HI = {
  'ch2/ph': [
    'pH7 से ऊपर क्षारीय होता है।',
    'शुद्ध जल उदासीन होता है।',
    'कम pH का अर्थ है अधिक H⁺ आयन।',
  ],
  'ch2/indicators': [
    'क्षार लाल लिटमस को नीला कर देते हैं।',
    'क्षारों में गुलाबी, अम्लों में रंगहीन।',
    'प्याज़, वैनिला व लौंग अम्ल/क्षार में गंध बदलते हैं।',
  ],
  'ch2/neutralisation': [
    'अम्ल + क्षार → लवण + जल।',
    'क्षार अतिरिक्त अम्ल को उदासीन कर देता है।',
    'यह एक हल्का क्षार है — एंटासिड।',
  ],
  'ch2/salts': [
    'सोडियम हाइड्रोजनकार्बोनेट।',
    'सोडियम कार्बोनेट डेकाहाइड्रेट।',
    'CuSO₄·5H₂O अपने5 जल-अणु खो देता है।',
  ],
  'ch2/acidrx': [
    'धातु + अम्ल → लवण + हाइड्रोजन।',
    'CO₂ + Ca(OH)₂ → CaCO₃ (अविलेय, दूधिया) + H₂O।',
    'ताँबा(II) क्लोराइड बनता है; धातु-ऑक्साइड क्षारीय होते हैं।',
  ],
};

const cfStart = html.indexOf('{', html.indexOf('cf={'));
for (const [k, his] of Object.entries(CF_HI)) {
  const keyAt = html.indexOf(`"${k}":`, cfStart);
  if (keyAt < 0) throw new Error(`${k} not in static cf`);
  translateList(keyAt, his, k);
}

fs.writeFileSync(P, html);
console.log('ch2 bilingual transform complete');
