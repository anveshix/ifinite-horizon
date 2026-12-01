// One-off: Class X Ch1 (chemical reactions) — translate static-cf quiz whys to [EN,HI].
// Usage: node tools/apply-ch1-quiz-bilingual.mjs   (throws if already bilingual)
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
  'ch1/displacement': [
    'आयरन अधिक क्रियाशील होने से ताँबे को उसके लवण से विस्थापित करता है।',
    'आयरन(II) सल्फेट विलयन हल्का हरा रंग का होता है।',
    'चाँदी ताँबे से कम क्रियाशील है।',
  ],
  'ch1/balancing': [
    'प्रत्येक ओर4 H व2 O परमाणु।',
    'परमाणु न बनते हैं, न नष्ट होते हैं।',
    '4 × H₂O में8 H;4 × H₂ में8 H।',
  ],
  'ch1/combination': [
    'दो पदार्थ मिलकर एक उत्पाद बनाते हैं और ऊर्जा निकलती है।',
    'ताप FeSO₄ को Fe₂O₃, SO₂ व SO₃ में तोड़ता है।',
    'प्रकाश AgCl को चाँदी व क्लोरीन में तोड़ता है; श्वेत-श्याम फोटोग्राफी में प्रयुक्त।',
  ],
  'ch1/redox': [
    'हाइड्रोजन ऑक्सीजन ग्रहण करके जल बनाता है।',
    'ऑक्सीजन की प्राप्ति या हाइड्रोजन की हानि = ऑक्सीकरण।',
    'कार्बन जिंक ऑक्साइड से ऑक्सीजन हटाता है।',
  ],
  'ch1/corrosion': [
    'जंग Fe₂O₃·xH₂O है।',
    'नाइट्रोजन तेल से ऑक्सीजन को दूर रखता है।',
    'ताँबा नम CO₂ वायु से अभिक्रिया करता है।',
  ],
};

const cfStart = html.indexOf('{', html.indexOf('cf={'));
for (const [k, his] of Object.entries(CF_HI)) {
  const keyAt = html.indexOf(`"${k}":`, cfStart);
  if (keyAt < 0) throw new Error(`${k} not in static cf`);
  translateList(keyAt, his, k);
}

fs.writeFileSync(P, html);
console.log('ch1 bilingual transform complete');
