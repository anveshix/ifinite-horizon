// One-off: Class X Ch10 The Human Eye — translate ALL quiz whys to [EN,HI].
// Usage: node tools/apply-ch10-quiz-bilingual.mjs   (throws if already bilingual)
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

const HI = {
  'ch10/apps': [
    'व्यापक दृश्य क्षेत्र; सीधा, छोटा प्रतिबिंब।',
    'यह किरणों को अपसारित करता है।',
    'यह बड़ा प्रतिबिंब देता है।',
  ],
  'ch10/eye': [
    'इसे अनुकूलन (accommodation) कहते हैं।',
    'प्रतिबिंबदर्पण (retina) के सामने बनता है।',
    'प्रायः द्वि-फोकसी लेंस से ठीक किया जाता है।',
  ],
  'ch10/eye3d': [
    'प्रतिबिंब दर्पणद्रव्य पर पड़ता है।',
    'परितारिका दर्पणद्रव्य की रक्षा हेतु इसे छोटा करती है।',
    'परिबंधक पेशियाँ लेंस की वक्रता बदलती हैं।',
  ],
  'ch10/eyeparts': [
    'परितारिका पुतली का आकार बदलती है।',
    'दर्पणद्रव्य स्क्रीन का काम करता है; मस्तिष्क प्रतिबिंब को सीधा मानता है।',
    'नेत्र-लेंस केवल फोकस-दूरी की सूक्ष्म समायोजन देता है।',
  ],
  'ch10/prism': [
    'विभिन्न रंग भिन्न मात्रा में मुड़ते हैं।',
    'लाल का तरंगदैर्ध्य सबसे लंबा होता है।',
    'वर्षा-बूँदें छोटे प्रिज़म जैसा व्यवहार करती हैं।',
  ],
  'ch10/scatter': [
    'छोटे तरंगदैर्ध्य अधिक प्रकीर्णित होते हैं।',
    'परिवर्तनशील वायु तारों के प्रकाश को भिन्न मात्रा में मोड़ती है।',
    'धूल-कण प्रकाश को प्रकीर्णित करते हैं।',
  ],
};

const cfStart = html.indexOf('{', html.indexOf('cf={'));
for (const [k, his] of Object.entries(HI)) {
  const q1 = html.indexOf(`Q("${k}",`), q2 = html.indexOf(`Q_("${k}",`);
  const qt = q1 >= 0 ? q1 : q2;
  const keyAt = html.indexOf(`"${k}":`, cfStart);
  const at = qt >= 0 ? qt : keyAt;
  if (at < 0) throw new Error(`${k} not found`);
  translateList(at, his, k);
}

fs.writeFileSync(P, html);
console.log('ch10 bilingual transform complete');
