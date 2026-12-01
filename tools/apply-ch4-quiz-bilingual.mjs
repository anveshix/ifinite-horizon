// One-off: Class X Ch4 Carbon compounds — translate remaining static-cf quiz whys to [EN,HI]
// (covalent already bilingual from the ix7 pass).
// Usage: node tools/apply-ch4-quiz-bilingual.mjs   (throws if already bilingual)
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
  'ch4/allotropes': [
    'प्रत्येक C तीन अन्य से जुड़ता है; चौथा इलेक्ट्रॉन स्वतंत्र रूप से विचरण करता है।',
    'इसके60 कार्बन परमाणु फुटबॉल-जैसा बना बनाते हैं (बकमिनस्टरफुलरीन)।',
    'प्रत्येक कार्बन पर चार बंधों का कठोर त्रि-आयामी जाल हीरे को अत्यंत कठोर बनाता है।',
  ],
  'ch4/ethanol': [
    '2Na +2C₂H₅OH →2C₂H₅ONa + H₂↑।',
    'एस्टरीकरण से मधुर गंध वाला एस्टर व जल बनता है।',
    'इसका गलनांक290 K है, इसलिए ठंड में जम जाता है।',
  ],
  'ch4/homologous': [
    'CₙH₂ₙ₊₂ में n =4 → C₄H₁₀ (ब्यूटेन)।',
    'एल्कीन में एक C=C द्वि-बंध: CₙH₂ₙ (जैसे ईथीन C₂H₄)।',
    'Prop- (3 कार्बन) + -yne (त्रि-बंध) = प्रोपाइन, C₃H₄।',
  ],
  'ch4/micelle': [
    'आयनिक सिरे जल-स्नेही (hydrophilic) होते हैं।',
    'काई (scum) एक अविलेय अवक्षेप है।',
    'यह चिकनी गंदगी में चिपक जाता है।',
  ],
  'ch4/molecules': [
    'जैसे CH₄, C₂H₆, C₃H₈।',
    'ईथेनॉल एक अल्कोहल है।',
    'कार्बन चार हाइड्रोजन परमाणुओं से4 इलेक्ट्रॉन साझा करता है।',
  ],
  'ch4/reactions': [
    'निकल अभिकारक की उपस्थिति में हाइड्रोजन जोड़ा जाता है।',
    'एक हाइड्रोजन परमाणु को क्लोरीन से प्रतिस्थापित किया जाता है।',
    'KMnO₄ एक ऑक्सीकारक है।',
  ],
};

const cfStart = html.indexOf('{', html.indexOf('cf={'));
for (const [k, his] of Object.entries(CF_HI)) {
  const keyAt = html.indexOf(`"${k}":`, cfStart);
  if (keyAt < 0) throw new Error(`${k} not in static cf`);
  translateList(keyAt, his, k);
}

fs.writeFileSync(P, html);
console.log('ch4 bilingual transform complete');
