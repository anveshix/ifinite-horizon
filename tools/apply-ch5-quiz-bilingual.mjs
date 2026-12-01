// One-off: Class X Ch5 Life Processes — translate ALL quiz whys to [EN,HI]:
// Q-blocks (dialysis3d, digest3d, heart3d, hetero, life, lungs3d, nephron3d, photo, plantexcr, respire, xylem3d)
// + static-cf (alveoli, digestion, heart, nephron, xylem).55 explanations total.
// Usage: node tools/apply-ch5-quiz-bilingual.mjs   (throws if already bilingual)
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
  'ch5/alveoli': [
    'अल्वियोलि रक्त केशिकाओं से घिरे होते हैं।',
    'ये वायुमार्ग को खुला रखते हैं।',
    'हीमोग्लोबिन लाल रक्त कोशिकाओं में होता है।',
  ],
  'ch5/dialysis3d': [
    'यूरिया रक्त (अधिक सांद्रता) से डायलाइज़िंग द्रव (शून्य) में छिद्रों से जाता है।',
    'ताज़ा द्रव पूरे रास्ते रक्त से मिलता है, इसलिए अपशिष्ट निरंतर बाहर निकलता रहता है।',
    'रक्त कोशिकाएँ व बड़े प्रोटीन छिद्रों से नहीं निकल सकते।',
    'हेपारिन एक रक्त-थक्का-रोधी है।',
    'इसमें उपयोगी पदार्थों का सामान्य स्तर होता है, पर यूरिया नहीं।',
    'डायलिसिस केवल वृक्क के कुछ कार्य करता है; स्वस्थ प्रत्यारोपित वृक्क सब करता है।',
  ],
  'ch5/digest3d': [
    'आंत्ररस छोटी आंत में पाचन पूरा करता है।',
    'विलाई रक्त केशिकाओं सहित उंगलीनुमा उभार हैं।',
    'पित्ताशय केवल पित्त संचित करता है।',
  ],
  'ch5/digestion': [
    'स्टार्च → शर्करा।',
    'यह पित्ताशय में संचित होता है।',
    'अधिक क्षेत्रफल = तेज़ अवशोषण।',
  ],
  'ch5/heart': [
    'दो अलिंद व दो निलय।',
    'शिराएँ रक्त को हृदय की ओर ले जाती हैं।',
    'एक बार फुफ्फुस के लिए, एक बार शरीर के लिए।',
  ],
  'ch5/heart3d': [
    'महाधमनी बाएँ निलय से निकलती है।',
    'एक बार फुफ्फुस के लिए, एक बार शरीर के लिए।',
    'ये कपास (valves) रक्त की वापसी रोकते हैं।',
  ],
  'ch5/hetero': [
    'यह भोजन शरीर के बाहर ही पचाता है।',
    'यह पराणवपोषी (holozoic) पोषण है।',
    'यह जीवित मेज़बान पर निर्भर रहता है।',
  ],
  'ch5/life': [
    'ये प्रक्रम जीव के विश्राम में भी चलते रहते हैं।',
    'जंग रासायनिक अपराश्चयन (corrosion) है।',
    'श्वसन में भोजन तोड़ा जाता है।',
  ],
  'ch5/lungs3d': [
    'अल्वियोलि की पतली भित्तियाँ व अनेक केशिकाएँ।',
    'बाएँ फुफ्फुस में दो खंड होते हैं।',
    'साँस लेने पर डायाफ्राम समतल हो जाता है।',
  ],
  'ch5/nephron': [
    'प्रत्येक वृक्क में अनेक वृक्काणु होते हैं।',
    'यहीं अनुस्रवण होता है।',
    'मूत्रवाहिकाएँ मूत्र को वृक्क से मूत्राशय तक ले जाती हैं।',
  ],
  'ch5/nephron3d': [
    'प्रत्येक वृक्क में लगभग दस लाख वृक्काणु।',
    'उच्च दाब रक्त से छोटे अणुओं को बाहर धकेलता है।',
    'सारा ग्लूकोज़ पुनःअवशोषित होता है।',
    'मूत्रमार्ग मूत्र को शरीर से बाहर ले जाता है।',
    'छोटे अपशिष्ट अणु निकलते हैं; रक्त कोशिकाएँ व प्रोटीन नहीं।',
  ],
  'ch5/photo': [
    'CO₂ + जल → ग्लूकोज़।',
    'जल भीतर जाकर इन्हें सूजाता है।',
    'जल के विभाजन से।',
  ],
  'ch5/plantexcr': [
    'मुख्यतः रंध्रों से।',
    'पुरानी पत्तियाँ व छाल संचित अपशिष्ट ले जाती हैं।',
    'विशेष कोशिकाओं या पुराने जाइलम में संचित।',
  ],
  'ch5/respire': [
    'किण्वन (fermentation)।',
    'लैक्टिक अम्ल का जमाव मांसपेशियों में ऐंठन करता है।',
    'आगे के चरण O₂ की उपस्थिति से भिन्न होते हैं।',
    'ATP टूटकर ADP + फॉस्फेट होने पर ऊर्जा देता है।',
  ],
  'ch5/xylem': [
    'जड़ों से पत्तियों तक।',
    'इसके लिए ATP से ऊर्जा लगती है।',
    'यह एक चूषण-खिंचाव भी उत्पन्न करता है।',
  ],
  'ch5/xylem3d': [
    'जाइलम वाहिकाएँ जल-खनिज को जड़ों से पत्तियों तक एक ही दिशा में ले जाती हैं।',
    'जीवित परिवहन नलिकाएँ संगत कोशिकाओं के ATP से द्विदिशीय परिवहन करती हैं।',
    'जल रक्षक कोशिकाओं में जाकर इन्हें सूजाकर अलग कर देता है।',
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
console.log('ch5 bilingual transform complete');
