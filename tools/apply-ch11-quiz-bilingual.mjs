// One-off: Class X Ch11 Electricity — translate ALL quiz whys to [EN,HI].
// Usage: node tools/apply-ch11-quiz-bilingual.mjs   (throws if already bilingual)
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
  'ch11/heating': [
    'जूल का तापन-नियम।',
    'धारा अत्यधिक होने पर इसे पिघलना चाहिए।',
    '100 W ×10 h =1000 Wh =1 kWh।',
  ],
  'ch11/ohm': [
    'स्थिर तापमान पर।',
    '1 Ω =1 V/A।',
    'वोल्टमीटर समांतर में जुड़ता है।',
  ],
  'ch11/resistance': [
    'R ∝ l।',
    'R ∝1/A।',
    'ρ = RA/l, इसलिए इकाई ओम × मीटर।',
  ],
  'ch11/series': [
    'R = R₁ + R₂ + R₃।',
    '1/R =3/6, इसलिए R =2 Ω।',
    'श्रेणीक्रम में विभव विभाजित होता है।',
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
console.log('ch11 bilingual transform complete');
