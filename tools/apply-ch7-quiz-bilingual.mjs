// One-off: Class X Ch7 — translate remaining Q-block quiz whys to [EN,HI]
// (fission/budding/vegetative/flower/human static keys were done in the ix3 pass).
// Usage: node tools/apply-ch7-quiz-bilingual.mjs   (throws if already bilingual)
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
  'ch7/copy': [
    'छोटी त्रुटियाँ विविधता लाती हैं।',
    'जीवित बचे जीव प्रजनन करते हैं।',
    'नई कोशिकाओं को DNA की प्रति चाहिए।',
  ],
  'ch7/family': [
    'अवरोध (barrier) विधियाँ संक्रमित द्रवों को रोकती हैं।',
    'सामान्य संपर्क व कीड़े HIV नहीं फैलाते।',
    'इसे डॉक्टर द्वारा लगाया जाता है।',
  ],
  'ch7/flower3d': [
    'परागकोश + परागमंजर = पुंकेसर।',
    'परागण निषेचन से पहले होता है।',
    'केंद्रबिंदु (micropyle) एक छोटा छिद्र है।',
    'अंडाशय फल बन जाता है।',
    'यह विविधता बढ़ाता है।',
  ],
  'ch7/human3d': [
    'अंडकोष की वृषण-नलिकाओं में।',
    'लगभग2–3°C ठंडा रहता है।',
    'चक्र के लगभग दिन14 के निकट।',
    'पदार्थ विलाई से विसरण से गुजरते हैं।',
    'मासिक धर्म लगभग2–8 दिन रहता है।',
  ],
  'ch7/regen': [
    'विशेषीकृत कोशिकाएँ खोए भाग दोबारा बनाती हैं।',
    'कोशिकाएँ वृद्धि व विभेदन करती हैं।',
    'मनुष्य केवल घाव भर सकते हैं।',
  ],
  'ch7/seed': [
    'मूलांश (radicle) → जड़।',
    'द्वबीजपत्री = दो बीज-पत्तियाँ।',
    'दाग (hilum) के निकट स्थित।',
  ],
  'ch7/spore': [
    'स्पोरेंजियम फटकर स्पोर छोड़ता है।',
    'इसमें युग्मक शामिल नहीं होते।',
    'इन्हें नमी चाहिए।',
  ],
};

for (const [k, his] of Object.entries(HI)) {
  const q1 = html.indexOf(`Q("${k}",`), q2 = html.indexOf(`Q_("${k}",`);
  const at = q1 >= 0 ? q1 : q2;
  if (at < 0) throw new Error(`${k} Q() not found`);
  translateList(at, his, k);
}

fs.writeFileSync(P, html);
console.log('ch7 bilingual transform complete');
