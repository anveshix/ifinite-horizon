// One-off: Class X Ch8 — translate ALL quiz whys to [EN,HI].
// Usage: node tools/apply-ch8-quiz-bilingual.mjs   (throws if already bilingual)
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
  'ch8/acquired': [
    'आँखों का रंग जीनु-कोशिकाओं के DNA पर निर्भर है।',
    'प्राकृतिक वरण (natural selection)।',
    'जैसे कोई यादृच्छिक घटना अनेक भृंगों को मार देती है।',
  ],
  'ch8/dihybrid': [
    'RY, Ry, rY, ry।',
    '9 :3 :3 :1 — rryy16 में1।',
    'बीज-आकार व रंग स्वतंत्र रूप से अलग होते हैं।',
  ],
  'ch8/evolution': [
    'यह जीनु-कोशिकाओं के जीन नहीं बदलता।',
    'समान कार्य, भिन्न संरचना व उत्पत्ति।',
    'समान मूल संरचना, भिन्न कार्य।',
  ],
  'ch8/evolution3d': [
    'समविकसित अंग साझ पूर्वज से अपसारी विकास की ओर इशारा करते हैं।',
    'नई परतें पुरानी परतों के ऊपर जमती हैं।',
    'दोनों उड़ान के लिए; चमगादड़ के पंखों में हड्डियाँ और तितली के पंख किटिन के।',
  ],
  'ch8/fossils': [
    'गहरी परतें पहले बनती हैं।',
    'यह लगभग5730 वर्ष में आधा हो जाता है।',
    'दाँत व पूंछ, पंखों के साथ।',
  ],
  'ch8/genetics3d': [
    'A–T और G–C।',
    'जीन DNA के खंड होते हैं।',
    '3 प्रभावी :1 अप्रभावी।',
    'स्वतंत्र अभिविन्यास (independent assortment)।',
    'सभी अंडक X धारण करते हैं।',
  ],
  'ch8/humanevo': [
    'जीवाश्म, उपकरण व DNA इसका समर्थन करते हैं।',
    'उड़ान बाद में विकसित हुई।',
    'प्रत्येक चरण जीवित रहने में सहायक है।',
  ],
  'ch8/mendel': [
    'सभी Tt — लंबाई प्रभावी गुण है।',
    'जीनोटाइप अनुपात1 :2 :1।',
    'यह तब दिखता है जब दोनों प्रतियाँ अप्रभावी हों।',
  ],
  'ch8/sex': [
    'मादाएँ XX होती हैं।',
    'केवल पिता ही Y दे सकता है।',
    'आधे शुक्राणु X धारण करते हैं।',
  ],
  'ch8/speciation': [
    'भौगोलिक अलगाव + विविधता।',
    'प्रजनन अलगाव (reproductive isolation)।',
    'यह एक पोषण प्रक्रिया है।',
  ],
  'ch8/variation': [
    'प्रत्येक पीढ़ी में नए संयोजन बनते हैं।',
    'विविधता तनाव से पहले से मौजूद थी।',
    'छोटे परिवर्तन जमा होकर बड़ा असर करते हैं।',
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
console.log('ch8 bilingual transform complete');
