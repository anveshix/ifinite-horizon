// One-off: Class X Ch12 Magnetic Effects — translate ALL quiz whys to [EN,HI].
// Usage: node tools/apply-ch12-quiz-bilingual.mjs   (throws if already bilingual)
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
  'ch12/ac': [
    'दिशा हर1/100 सेकंड में उलटती है।',
    'यह पाठ्यक्रम की सुविधा है।',
    'ये आवेश को एक ही दिशा में धकेलते हैं।',
  ],
  'ch12/domestic': [
    'आपूर्ति विभव220 V है।',
    'लाइव = लाल, न्यूट्रल = काला।',
    'प्रतिरोध अत्यल्प हो जाता है, धारा अत्यधिक।',
  ],
  'ch12/field': [
    'तार के चारों ओर केंद्रित।',
    'अंगूठा धारा की ओर, उंगलियाँ क्षेत्र के साथ मुड़ती हैं।',
    'अन्यथा सुई एक ही स्थान पर दोनों ओर इशारा करती।',
  ],
  'ch12/flhr': [
    'मध्य उंगली = धारा, अंगूठा = बल।',
    '90° पर F अधिकतम, समांतर होने पर शून्य।',
    'ध्वनिवर्धक व गैल्वेनोमीटर में भी।',
  ],
  'ch12/induction': [
    'चुंबकीय फ्लक्स बदलते समय ही प्रेरित धारा बनती है।',
    'तेज़ फ्लक्स-परिवर्तन (व अधिक लपेटें) से बड़ी प्रेरित धारा।',
    'माइकल फैराडे ने दिखाया कि बदलता चुंबकीय क्षेत्र धारा प्रेरित करता है।',
  ],
  'ch12/magnet': [
    'क्षेत्र-रेखाएँ बंद लूप हैं: बाहर N→S, भीतर S→N।',
    'क्षेत्र-रेखाएँ ध्रुवों के निकट सबसे घनी होती हैं।',
    'सुई दिए गए बिंदु पर एक ही दिशा ही दिखा सकती है।',
  ],
  'ch12/motor': [
    'जनित्र इसका विपरीत करता है।',
    'फैराडे द्वारा खोजा गया।',
    'बाएँ हाथ का नियम बल (मोटर) के लिए है।',
  ],
  'ch12/solenoid': [
    'समांतर सीधी रेखाएँ।',
    'धारा बहते समय ही यह चुंबक होता है।',
    'सभी लपेटों के क्षेत्र जुड़ जाते हैं।',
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
console.log('ch12 bilingual transform complete');
