// One-off: Class X Ch13 Our Environment — translate ALL quiz whys to [EN,HI].
// Usage: node tools/apply-ch13-quiz-bilingual.mjs   (throws if already bilingual)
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
  'ch13/ecosystem3d': [
    'अधिकांश ऊर्जा श्वसन व गति में खर्च होती है और ताप के रूप में वातावरण में निकल जाती है।',
    'जैव-अपघट्य विषैले पदार्थ खाद्य-श्रृंखला में सांद्रित होते जाते हैं।',
    'CFC पराबैंगनी प्रकाश में क्लोरीन मुक्त कण छोड़ते हैं जो O₃ तोड़ते हैं।',
  ],
  'ch13/ozone': [
    'पराबैंगनी किरणें त्वचा के कैंसर का कारण बन सकती हैं।',
    'रेफ्रिजरेंट व अग्निशामकों में प्रयुक्त।',
    'NCERT:1986 के स्तर पर रोकना।',
  ],
  'ch13/pyramid': [
    '10,000 J का10%।',
    'हरे पौधे व कुछ जीवाणु।',
    'प्रत्येक स्तर पर लगभग90% ऊर्जा नष्ट होती है।',
  ],
  'ch13/waste': [
    'सूक्ष्मजीव इसे तोड़ देते हैं।',
    'ये पारिस्थितिकी तंत्र को हानि पहुँचा सकते हैं।',
    'हालाँकि पुनर्उपयोग इससे भी बेहतर है।',
  ],
  'ch13/web': [
    'अधिकांश जीव एक से अधिक प्रकार का भोजन खाते हैं।',
    'शीर्ष पर बैठे मनुष्य सबसे अधिक पाते हैं।',
    'जीवाणु व कवक।',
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
console.log('ch13 bilingual transform complete');
