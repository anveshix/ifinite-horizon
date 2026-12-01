// One-off: Class X Ch9 Light — Reflection and Refraction — translate ALL quiz whys to [EN,HI].
// Usage: node tools/apply-ch9-quiz-bilingual.mjs   (throws if already bilingual)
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
  'ch9/optics': [
    'C पर वस्तु → C पर प्रतिबिंब।',
    'लेंस के लिए1/v −1/u =1/f।',
    'ये सीधा प्रतिबिंब व व्यापक दृश्य देते हैं।',
  ],
  'ch9/power': [
    '1 D =1 m⁻¹।',
    'P =1/0.25 m = +4 D।',
    'P = P₁ + P₂।',
  ],
  'ch9/reflection': [
    '∠i = ∠r (परावर्तन का पहला नियम)।',
    'प्रतिबिंब-दूरी वस्तु-दूरी के बराबर; प्रतिबिंब आभासी व सीधा होता है।',
    'दोनों कोण आपतन बिंदु पर लंब के सापेक्ष मापे जाते हैं।',
  ],
  'ch9/slab': [
    'काँच प्रकाशिक रूप से अधिक गाढ़ा है।',
    'v = c/n =3 ×10⁸ /1.5।',
    'यह नियतांक अपवर्तनांक है।',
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
console.log('ch9 bilingual transform complete');
