// One-off: IX8 Earth as a System — translate all quiz whys to [EN,HI] (spheres, spectrum, heating, breeze, cycles).
// Usage: node tools/apply-ix8-quiz-bilingual.mjs   (throws if already bilingual)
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
  'ix8/spheres': [
    'बर्फ व हिमनद (स्थलमंडल के जल-भाग)।',
    'जैवमंडल (biosphere)।',
  ],
  'ix8/spectrum': [
    'सभी विद्युत-चुंबकीय तरंगें निर्वात में एक ही चाल से चलती हैं: c = fλ।',
    'गामा किरणें (सबसे छोटी तरंगदैर्ध्य)।',
  ],
  'ix8/heating': [
    'ताप-प्रवाह ∝ cosθ — ध्रुवों पर ऊर्त्सुकि कम पड़ती है।',
    'बर्फ का अल्बेडो ~0.8 (अधिकांश परावर्तक)।',
  ],
  'ix8/breeze': [
    'दिन में भूमि जल से तेज़ गर्म होती है।',
    'गर्म हवा कम घनी होती है, इसलिए ऊपर उठती है।',
  ],
  'ix8/cycles': [
    'जड़ गाँठों में राइज़ोबियम।',
    'पौधे CO₂ ग्रहण करते हैं।',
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
console.log('ix8 bilingual transform complete');
