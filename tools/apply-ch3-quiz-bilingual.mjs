// One-off: Class X Ch3 Metals and Non-metals — translate remaining static-cf quiz whys to [EN,HI]
// (ionic already bilingual from the ix7 pass).
// Usage: node tools/apply-ch3-quiz-bilingual.mjs   (throws if already bilingual)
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
  'ch3/reactivity': [
    'पोटैशियम क्रियाशीलता श्रृंखला में सबसे ऊपर है।',
    'ताँबा हाइड्रोजन के नीचे है, इसलिए H₂ नहीं देता।',
    'यह वायु में जलता है और जल से तीव्र अभिक्रिया करता है।',
  ],
  'ch3/extraction': [
    'ये इतने क्रियाशील हैं कि कार्बन से अपचयन नहीं होता।',
    'रोस्टिंग अधिक वायु में सल्फाइड अयस्कों के लिए होती है।',
    'अशुद्ध धातु ऐनोड होती है; शुद्ध धातु कैथोड पर जमती है।',
  ],
  'ch3/prevent': [
    'जस्ता आवरण खरोंचने पर भी लोहे की रक्षा करता है।',
    'टिन जंग नहीं लगाता।',
    'काँसा = ताँबा + टिन; सोल्डर = सीसा + टिन।',
  ],
  'ch3/physical': [
    'चपटा करने की क्षमता (malleability); तार खींचने की क्षमता डक्टिलिटी है।',
    'गंधक जैसे अधातु सामान्यतः कमचालक होते हैं (ग्रेफाइट अपवाद है)।',
    'पारा तरल धातु है।',
  ],
};

const cfStart = html.indexOf('{', html.indexOf('cf={'));
for (const [k, his] of Object.entries(CF_HI)) {
  const keyAt = html.indexOf(`"${k}":`, cfStart);
  if (keyAt < 0) throw new Error(`${k} not in static cf`);
  translateList(keyAt, his, k);
}

fs.writeFileSync(P, html);
console.log('ch3 bilingual transform complete');
