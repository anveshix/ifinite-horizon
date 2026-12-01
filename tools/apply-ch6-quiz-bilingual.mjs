// One-off: Class X Ch6 Control and Coordination — translate ALL quiz whys to [EN,HI].
// Usage: node tools/apply-ch6-quiz-bilingual.mjs   (throws if already bilingual)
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
  'ch6/brain': [
    'पुटक (cerebellum) पश्च मस्तिष्क में होता है।',
    'मेडुला पश्च मस्तिष्क में होती है।',
    'पूर्व मस्तिष्क मुख्य चिंतन-भाग है।',
  ],
  'ch6/brain3d': [
    'प्रत्यर्थ (cerebrum) विचार, स्मृति, तर्क व इच्छानुगत क्रियाएँ संभालता है।',
    'मेडुला ऑब्लॉन्गेटा महत्वपूर्ण अनैच्छिक क्रियाएँ नियंत्रित करती है।',
    'तीनों मेनिन्ज़स व मस्तिष्क-द्रव तरल शॉक-अवशोषक का काम करते हैं।',
  ],
  'ch6/hormones': [
    'यह रक्त-शर्करा नियंत्रित करता है।',
    'इसकी कमी से गलगंड (goitre) होता है।',
    'अधिवृक्क ग्रंथियों से।',
  ],
  'ch6/hormones3d': [
    'पिट्यूटरी ऐसे हार्मोन स्रावित करता है जो अन्य अंतःस्रावी ग्रंथियों को नियंत्रित करते हैं।',
    'आयोडीन की कमी से साधारण गलगंड होता है।',
    'यह हृदय-गति, श्वसन-दर व मांसपेशियों में रक्त-प्रवाह बढ़ाता है।',
  ],
  'ch6/neuron': [
    'दंतिकाएँ ग्रहण करती हैं; अक्षीय द्रव्य ले जाता है।',
    'रासायनिक संदेश सिनैप्स पार करते हैं।',
    'यह संकेत अगली कोशिका तक पहुँचाता है।',
  ],
  'ch6/neuron3d': [
    'दंतिकाएँ ग्रहण करती हैं; अक्षीय द्रव्य भेजता है।',
    'संकेत नोड्स के बीच कूदते हैं।',
    'रासायनिक संदेश विसरण से पार होता है।',
    'मार्ग गति के लिए मस्तिष्क से बचता है।',
    'मोटर तंत्रिकाएँ आदेश प्रभावकों तक ले जाती हैं।',
  ],
  'ch6/plants': [
    'धनात्मक प्रकाश-अभिविमुखन।',
    'आच्छादित पक्ष तेज़ बढ़ता है, इसलिए प्ररोह प्रकाश की ओर मुड़ता है।',
    'ABA एक वृद्धि-निरोधक हार्मोन है।',
  ],
  'ch6/plants3d': [
    'ऑक्सिन आच्छादित पक्ष पर एकत्रित होकर कोशिकाओं को तेज़ लंबा करता है।',
    'प्ररोह गुरुत्व से दूर (ऊपर) और जड़ें गुरुत्व की ओर (नीचे) बढ़ती हैं।',
    'पुल्विनस कोशिकाओं में द्रवता-परिवर्तन तीव्र सहज-गति उत्पन्न करते हैं।',
  ],
  'ch6/reflex': [
    'प्रतिक्रिया मस्तिष्क की प्रतीक्षा किए बिना तीव्र होती है।',
    'ग्रहण, भीतर-वहन, जोड़, बाहर-वहन, क्रिया।',
    'यह तीव्र व अनैच्छिक है।',
  ],
  'ch6/synapse': [
    'संकेत इसे रासायनिक रूप से पार करते हैं।',
    'रसायन अक्षीय-सिरे से स्रावित होते हैं।',
    'एक न्यूरॉन के अक्षीय-सिरे से अगले की दंतिका तक।',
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
console.log('ch6 bilingual transform complete');
