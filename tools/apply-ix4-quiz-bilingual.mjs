// One-off: IX4 Diversity — translate all quiz whys to [EN,HI] (Q-blocks: kingdoms, acellular, specimens).
// Usage: node tools/apply-ix4-quiz-bilingual.mjs   (throws if already bilingual)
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

const HI = {
  'ix4/kingdoms': [
    'अमीबा, पैरामीसियम।',
    'वंश बड़े अक्षर से, प्रजाति छोटे अक्षर से — इटैलिक या रेखांकित।',
  ],
  'ix4/acellular': [
    'यह अकोशिकीय है और मेज़बान कोशिका पर निर्भर करता है।',
    'कवक आश्रय व जल देता है; शैवाल भोजन बनाता है।',
  ],
  'ix4/specimens': [
    'सपाट, फीते जैसा शरीर।',
    'छोटे आकार, सच्ची जड़ें नहीं।',
    'पाँच भुजाएँ व नली-पैर (tube feet)।',
  ],
};

for (const [k, his] of Object.entries(HI)) {
  const a1 = html.indexOf(`Q("${k}",`), a2 = html.indexOf(`Q_("${k}",`);
  const at = a1 >= 0 ? a1 : a2;
  if (at < 0) throw new Error(`${k} Q() not found`);
  const { start, end } = blockRange(at);
  const list = JSON.parse(unesc(html.slice(start, end + 1)));
  if (list.length !== his.length) throw new Error(`${k}: ${list.length} questions vs ${his.length} his`);
  if (Array.isArray(list[0][4])) throw new Error(`${k} already bilingual`);
  list.forEach((q, i) => { q[4] = [q[4], his[i]]; });
  html = html.slice(0, start) + JSON.stringify(list) + html.slice(end + 1);
  console.log(`translated ${k} (${list.length})`);
}

fs.writeFileSync(P, html);
console.log('ix4 bilingual transform complete');
