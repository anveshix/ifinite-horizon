// One-off: IX3 Reproduction — translate all visible whys to [EN,HI]:
// Q-blocks (ix3/dispersal, fragment, spore, health) + static-cf keys aliased by ix3 (ch7/fission, budding, vegetative, flower, human).
// Usage: node tools/apply-ix3-quiz-bilingual.mjs   (throws if already bilingual)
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

const Q_HI = {
  'ix3/dispersal': [
    'हल्के बीज हवा से दूर तक उड़ जाते हैं।',
    'जल अजैविक कारक है।',
  ],
  'ix3/fragment': [
    'धागा टुकड़ों में टूटता है।',
    'इसमें केवल एक माता-पिता होता है।',
    'माइटोसिस से।',
  ],
  'ix3/spore': [
    'हाइफे स्पोरेंजिया धारण करते हैं।',
    'इसमें युग्मकों का संलयन नहीं होता।',
    'स्पोर अत्यंत हल्के होते हैं।',
  ],
  'ix3/health': [
    'शारीरिक, मानसिक व सामाजिक कल्याण।',
    'ये जनसंख्या नियंत्रण में भी सहायक हैं।',
    'यह एक अंतर्गर्भाशयी उपकरण (IUD) है।',
  ],
};
const CF_HI = {
  'ch7/fission': [
    'एक कोशिका दो में विभाजित होती है।',
    'एक छोर पर कोड़े जैसी संरचना होती है।',
    'अनेक पुत्र कोशिकाएँ एक साथ बनती हैं।',
  ],
  'ch7/budding': [
    'इसमें केवल एक ही जीव संलग्न होता है।',
    'पुनर्योजी कोशिकाएँ बार-बार विभाजित होती हैं।',
    'खमीर कलियाँ बनाता है।',
  ],
  'ch7/vegetative': [
    'पत्ती की दरारों की कलियाँ नए पौधे बन जाती हैं।',
    'आलू की आँखें नए पौधे बनाती हैं।',
    'उपयोगी गुण बने रहते हैं।',
  ],
  'ch7/flower': [
    'परागकोश व परागमंजर।',
    'अंडाशय फल बन जाता है।',
    'यह निषेचन से पहले होता है।',
  ],
  'ch7/human': [
    'अंडकोष स्खलन व टेस्टोस्टेरोन बनाते हैं।',
    'प्लेसेंटा विलाइसहित ग्लूकोज़, ऑक्सीजन व अपशिष्टों का आदान-प्रदान करती है।',
    'गर्भाशय की आवरण ऊतक रक्त व म्यूकस के साथ योनि से बाहर निकलती है।',
  ],
};

/* Q-blocks */
for (const [k, his] of Object.entries(Q_HI)) {
  const at = html.indexOf(`Q("${k}",`) >= 0 ? html.indexOf(`Q("${k}",`) : html.indexOf(`Q_("${k}",`);
  if (at < 0) throw new Error(`${k} Q() not found`);
  translateList(at, his, k);
}

/* static-cf keys (inside cf={…} literal) */
const cfStart = html.indexOf('{', html.indexOf('cf={'));
for (const [k, his] of Object.entries(CF_HI)) {
  const keyAt = html.indexOf(`"${k}":`, cfStart);
  if (keyAt < 0) throw new Error(`${k} not in static cf`);
  translateList(keyAt, his, k);
}

fs.writeFileSync(P, html);
console.log('ix3 bilingual transform complete');
