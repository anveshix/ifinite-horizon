// One-off: IX2 Tissues — translate existing whys to [EN,HI] + insert 8 new bilingual quizzes.
// Usage: node tools/apply-ix2-quiz-bilingual.mjs   (throws if whys already bilingual)
import fs from 'fs';
const P = 'index.html';
let html = fs.readFileSync(P, 'utf8');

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
const unesc = s => s.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
                    .replace(/\\x([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));

const HI = {
  'ix2/tissues': [
    'स्क्लेरेन्काइमा आमतौर पर बल देता है; हर कोशिका को केवल एक ही कार्य से वर्णित नहीं किया जा सकता।',
    'जाइलम जल व खनिज ले जाता है और सहायक भी बनता है।',
    'कोलेन्काइमा कोशिकाएँ जीवित होती हैं और विशेषकर कोनों पर असमान मोटी भित्तियाँ रखती हैं।',
    'फ्लोएम शर्करा व अन्य विलेय पदार्थ स्रोत व सिंक के बीच ले जाता है।',
    'शीर्षस्थ विभज्योतक जड़ व प्ररोह की सिरों पर लंबाई जोड़ता है। पुस्तक के अन्य विवरण सीमा-सूचित समृद्धि हैं।',
  ],
  'ix2/joint': [
    'कीवी मॉडेल मुख्यतः एक ही तल में झुकने-सीधेपन का वर्णन करता है; वास्तविक जोड़ अधिक जटिल होते हैं।',
    'कंडरा मांसपेशी को हड्डी से और लिगामेंट हड्डी को हड्डी से जोड़ते हैं।',
    'कंधे को विद्यालय-स्तर के मॉडल में गेंद-व-कप माना जाता है।',
    'उपास्थि लचीली, गद्दीदार सतह देता है; प्रदर्शन में जोड़ों को ज़बरदस्ती न मोड़ें।',
    'कंडरा मांसपेशी का खिंचाव हड्डी तक पहुँचाते हैं; लिगामेंट हड्डियों को जोड़कर स्थिरता देते हैं।',
  ],
  'ix2/msk': [
    'कंडरा मांसपेशी को हड्डी से जोड़ता है।',
    'सूर्य का प्रकाश विटामिन-डी बनने में मदद करता है।',
    'फिर डॉक्टर को दिखाएँ।',
  ],
  'ix2/joint3d': [
    'यह दरवाज़े की तरह एक ही तल में घूमता है।',
    'ट्राइसेप्स संकुचन में सहायक होता है।',
    'कंडरा मांसपेशी को हड्डी से जोड़ते हैं।',
  ],
};

for (const [k, his] of Object.entries(HI)) {
  for (const pat of [`Q_("${k}",`, `Q("${k}",`]) {
    const at = html.indexOf(pat);
    if (at < 0) continue;
    const { start, end } = blockRange(at);
    const list = JSON.parse(unesc(html.slice(start, end + 1)));
    if (list.length !== his.length) throw new Error(`${k}: ${list.length} questions vs ${his.length} his`);
    if (Array.isArray(list[0][4])) throw new Error(`${k} already bilingual`);
    list.forEach((q, i) => { q[4] = [q[4], his[i]]; });
    html = html.slice(0, start) + JSON.stringify(list) + html.slice(end + 1);
    console.log(`translated ${k} (${list.length})`);
    break;
  }
}

/* ---- 8 new quizzes (bilingual from the start) — placed AFTER the AL alias line so
   ix2/xylem overrides the ch5/xylem alias (ch5 keeps its own quiz untouched). ---- */
const NEW = [
  ['ix2/organisation', [
    ['The level just below tissues in the organisation of the body is…', 'शरीर के संगठन में ऊतक से नीचे का स्तर क्या है?', ['Cells', 'Organs', 'Organ systems', 'Organelles'], 0, ['Cells group together to form tissues.', 'कोशिकाएँ इकट्ठा होकर ऊतक बनाती हैं।']],
    ['Division of labour in a multicellular body means…', 'बहुकोशिकीय शरीर में विभाजित श्रम का अर्थ है…', ['Every cell does every job', 'Specialised tissues perform specific jobs', 'Jobs are random', 'Only nerves work'], 1, ['Specialised tissues share jobs so the body runs efficiently.', 'विशेषीकृत ऊतक काम बाँटते हैं जिससे शरीर कुशलता से चलता है।']],
  ]],
  ['ix2/meristem', [
    ['Apical meristem is found at…', 'शीर्षस्थ विभज्योतक कहाँ पाया जाता है?', ['Root and shoot tips', 'The sides of an old stem', 'Between xylem and phloem', 'In dead bark'], 0, ['The tips add length — that is primary growth.', 'सिरे लंबाई जोड़ते हैं — यही प्राथमिक वृद्धि है।']],
    ['A plant tissue that keeps dividing actively is…', 'जो पादप ऊतक सक्रिय रूप से विभाजन करता रहता है वह है…', ['Permanent parenchyma', 'Meristematic tissue', 'Sclerenchyma', 'Xylem'], 1, ['Meristematic cells divide to add new cells.', 'विभज्योतक कोशिकाएँ नई कोशिकाएँ बनाने के लिए विभाजित होती हैं।']],
    ['Lateral meristem increases…', 'पार्श्व विभज्योतक क्या बढ़ाता है?', ['Length', 'Thickness (girth)', 'Leaf colour', 'Flower number'], 1, ['Lateral meristem adds width; apical meristem adds length.', 'पार्श्व मोटाई और शीर्षस्थ लंबाई बढ़ाता है।']],
  ]],
  ['ix2/plant-support', [
    ['The hard walls of sclerenchyma are rich in…', 'स्क्लेरेन्काइमा की कठोर भित्तियाँ किससे भरपूर होती हैं?', ['Lignin', 'Cutin only', 'Suberin only', 'Chitin'], 0, ['Lignin makes the walls stiff; such cells are often dead at maturity.', 'लिग्निन भित्ति को कड़ा करता है; ऐसी कोशिकाएँ परिपक्वता पर प्रायः मृत होती हैं।']],
    ['The waxy coating that checks water loss from leaves is the…', 'पत्तियों से जल-हानि रोकने वाली मोमी परत है…', ['Cuticle', 'Stomatal pore', 'Xylem vessel', 'Pith'], 0, ['The cuticle covers the epidermis and reduces evaporation.', 'क्यूटिकल उपकला को ढककर वाष्पोत्सर्जन घटाता है।']],
    ['Parenchyma cells with many chloroplasts are called…', 'अनेक हरितलेक वाली पैरेन्काइमा कोशिकाओं को कहते हैं…', ['Chlorenchyma', 'Collenchyma', 'Sclerenchyma', 'Xylem'], 0, ['Chloroplasts let these cells make food — e.g. in leaves.', 'हरितलेक इन कोशिकाओं को भोजन बनाने देते हैं — जैसे पत्तियों में।']],
  ]],
  ['ix2/epithelial', [
    ['Epithelial cells are…', 'उपकला कोशिकाएँ होती हैं…', ['Loosely scattered in matrix', 'Closely packed with little matrix', 'Free cells in fluid', 'Branched nerve cells'], 1, ['Tight packing suits covering, lining and exchange jobs.', 'कसी व्यवस्था आवरण, आलेखन व विनिमय के काम के लिए है।']],
    ['Glands are usually formed from…', 'ग्रंथियाँ प्रायः किससे बनती हैं?', ['Epithelial tissue', 'Nervous tissue', 'Cartilage', 'Bone'], 0, ['Secretion is one of the epithelial functions.', 'स्राव उपकला के कार्यों में से एक है।']],
    ['Ciliated epithelium helps by…', 'झिल्लीदार उपकला किससे सहायता करती है?', ['Sweeping mucus and trapped dust outward', 'Making blood cells', 'Storing fat', 'Hardening bone'], 0, ['Cilia move mucus (with dust and germs) out of the airway.', 'झिल्लियाँ म्यूकस (धूल-रोगाणु सहित) को वायुमार्ग से बाहर धकेलती हैं।']],
  ]],
  ['ix2/connective', [
    ['What makes a tissue “connective”?', 'किसी ऊतक को “संयोजी” क्यों कहते हैं?', ['Cells touch edge to edge', 'Abundant matrix separates and joins the cells', 'It has no cells', 'It only lines organs'], 1, ['The matrix binds distant parts together — the signature of connective tissue.', 'मैट्रिक्स दूर के भागों को जोड़ता है — यही संयोजी ऊतक की पहचान है।']],
    ['Blood counts as a connective tissue because…', 'रक्त को संयोजी ऊतक क्यों माना जाता है?', ['Its liquid matrix (plasma) carries the blood cells', 'It is solid', 'It has no matrix', 'It covers the skin'], 0, ['Plasma is the fluid matrix in which cells float.', 'प्लाज्मा वह द्रव मैट्रिक्स है जिसमें कोशिकाएँ तैरती हैं।']],
    ['Bone matrix is rich in…', 'अस्थि मैट्रिक्स किससे भरपूर होता है?', ['Calcium salts', 'Only starch', 'Mucus', 'Vitamin C'], 0, ['Mineral salts give bone its hardness and strength.', 'खनिज लवण अस्थि को कठोरता व बल देते हैं।']],
  ]],
  ['ix2/muscle-nerve', [
    ['Cardiac muscle is found in…', 'हृदय पेशी कहाँ पाई जाती है?', ['The heart', 'Skeletal limbs only', 'The stomach wall only', 'The brain'], 0, ['Cardiac muscle contracts rhythmically and never tires out.', 'हृदय पेशी लयबद्ध संकुचन करती है और थकती नहीं।']],
    ['Movement you decide to make is powered by…', 'जो गति आप चाहकर करते हैं उसे चलाती है…', ['Skeletal (voluntary) muscle', 'Cardiac muscle', 'Smooth muscle only', 'Cartilage'], 0, ['Skeletal striated muscle works under our will.', 'कंकालधारी पेशी हमारी इच्छा से चलती है।']],
    ['The nerve fibre that carries impulses away from the cell body is the…', 'जो तंत्रिका-रज्जु कोशिका-काया से संकेत ले जाता है वह है…', ['Axon', 'Dendrite', 'Synapse', 'Myelin only'], 0, ['The axon conducts the impulse onward to the next cell.', 'अक्षीय द्रव्य संकेत को अगली कोशिका तक पहुँचाता है।']],
  ]],
  ['ix2/growth', [
    ['The onion-root investigation compares…', 'प्याज़-जड़ प्रयोग किसकी तुलना करता है?', ['Jar A with intact tip vs Jar B with cut tip', 'Two different onion species', 'Soil types only', 'Light colours'], 0, ['Removing the tip tests the apical meristem’s role in length growth.', 'सिरा हटाकर लंबाई वृद्धि में शीर्षस्थ विभज्योतक की भूमिका जाँची जाती है।']],
    ['Root length is measured every day in order to…', 'जड़ की लंबाई प्रतिदिन किसलिए नापी जाती है?', ['Plot the growth trend objectively', 'Count the onion species', 'Change the light', 'Stop the experiment'], 0, ['Day-by-day readings show how growth changes over time.', 'दिन-प्रतिदिन के माप समय के साथ वृद्धि में बदलाव दिखाते हैं।']],
    ['The day-3 tip cut should be performed…', 'दिन-3 की सिरा-कटाई करनी चाहिए…', ['Only under teacher supervision', 'Alone at home anytime', 'By any student without care', 'It is never needed'], 0, ['Supervised, careful cutting keeps the investigation safe and valid.', 'शिक्षक की देखरेख में सावधानी से कटाई प्रयोग को सुरक्षित व मान्य रखती है।']],
  ]],
  ['ix2/xylem', [
    ['Water and minerals in the xylem mainly travel…', 'जाइलम में जल व खनिज मुख्यतः चलते हैं…', ['Upward from the roots', 'Downward from the leaves', 'In both directions', 'Sideways only'], 0, ['Xylem carries water and minerals up from the roots to the shoots.', 'जाइलम जल-खनिज को जड़ों से प्ररोहों तक ऊपर ले जाता है।']],
    ['Phloem transports food…', 'फ्लोएम भोजन ले जाता है…', ['Both upward and downward (source → sink)', 'Only upward like xylem', 'Only minerals upward', 'Gases only'], 0, ['Translocation moves sugars from sources to sinks in any direction.', 'परिवहन शर्करा को स्रोत से सिंक तक किसी भी दिशा में ले जाता है।']],
    ['Xylem vessel elements are…', 'जाइलम वाहिका-अंग होते हैं…', ['Living with cytoplasm', 'Dead, hollow tubes', 'Gland cells', 'Found only in leaves'], 1, ['Dead, open-ended tubes let water flow with little resistance.', 'मृत, खुले सिरों वाली नलियाँ जल को अल्प प्रतिरोध से बहने देती हैं।']],
  ]],
];

const anchor = html.indexOf('].forEach(([a,b])=>{if(cf[b])AL(a,b)});');
if (anchor < 0) throw new Error('AL anchor not found');
const ins = anchor + '].forEach(([a,b])=>{if(cf[b])AL(a,b)});'.length;
const src = '\n' + NEW.map(([k, list]) => `Q("${k}",${JSON.stringify(list)});`).join('\n');
html = html.slice(0, ins) + src + html.slice(ins);

fs.writeFileSync(P, html);
console.log(`inserted ${NEW.length} quizzes (${NEW.reduce((n, [, l]) => n + l.length, 0)} questions) after AL line @${ins}`);
