// one-off: Chapter IX1 — bilingual why for all ix1/* quiz whys + new quizzes for microscope/scale/organelles
import fs from 'fs';
const path = 'index.html';
let html = fs.readFileSync(path, 'utf8');

const HI = {
  'ix1/cell': [
    'श्वसन में माइटोकॉन्ड्रिया भोजन से ऊर्जा निकालते हैं।',
    'प्रोकैरियोट में झिल्ली से घिरा नाभिक या कोशिकांग नहीं होते।',
  ],
  'ix1/osmosis': [
    'जल घोलक की कम सांद्रता से अधिक सांद्रता की ओर बढ़ता है।',
    'विसरण के लिए झिल्ली आवश्यक नहीं; यह किसी भी कण पर लागू होता है।',
  ],
  'ix1/division': [
    'समसूत्री: वृद्धि व मरम्मत।',
    'अर्धसूत्री से जीन युग्मकों में नए संयोजन बनते हैं।',
  ],
  'ix1/discovery': [
    'उन्होंने 1665 में कर्क (सूखी छाल) देखा।',
    'विर्चोव, 1855।',
    'अधिक विभेदन क्षमता।',
  ],
  'ix1/cancer': [
    'कोशिका विभाजन का सामान्य नियंत्रण विफल हो जाता है।',
    'यह बढ़कर फैल सकता है।',
    'तंबाकू प्रमुख जोखिम कारक है।',
  ],
  'ix1/cell3d': [
    'यह ऊर्जा को ATP के रूप में छोड़ता है।',
    'राइबोसोम प्रोटीन बनाने की कारखाने हैं।',
    'गॉल्जी संशोधन, छँटाई व पैकिंग करता है।',
    'लाइसोसोम क्षतिग्रस्त भागों को पचाते हैं।',
  ],
  'ix1/plant3d': [
    'हरितलेक में क्लोरोफिल होता है।',
    'बृहदरिक्तिका कोशिका का अधिकांश भाग भर लेती है।',
    'ये पास की पादप कोशिकाओं को जोड़ती हैं।',
    'द्रवता दाब घट जाता है।',
  ],
  'ix1/bacterium3d': [
    'प्रोकैरियोट में नाभिक-झिल्ली नहीं होती।',
    'साइटोप्लाज्म का न्यूक्लिओइड क्षेत्र।',
    'यह घूमने वाला कोड़े जैसा पूंछ है।',
    'आनुवंशिक अभियांत्रिकी में उपयोग होते हैं।',
  ],
  'ix1/division3d': [
    'मेटाफेज (अंतःसूत्री चरण)।',
    '2n → 2 × 2n — क्रोमोसोम संख्या अपरिवर्तित।',
    'समजोड़ी क्रोमोसोम खंड बदल लेते हैं।',
    'दो विभाजन → 4 युग्मक।',
    'समसूत्री क्रोमोसोम संख्या बनाए रखता है।',
  ],
};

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

let replaced = 0;
for (const [key, his] of Object.entries(HI)) {
  const at = html.search(new RegExp('Q_?\\("' + key.replace('/', '\\/') + '",'));
  if (at < 0) throw new Error('quiz not found: ' + key);
  const { start, end } = blockRange(at);
  const list = JSON.parse(html.slice(start, end + 1));
  if (list.length !== his.length) throw new Error(`${key}: ${list.length} questions vs ${his.length} translations`);
  list.forEach((q, i) => {
    if (Array.isArray(q[4])) throw new Error(`${key} Q${i}: why already bilingual`);
    q[4] = [q[4], his[i]];
  });
  html = html.slice(0, start) + JSON.stringify(list) + html.slice(end + 1);
  replaced++;
}

/* new quizzes — inserted after the ix1/division call */
const NEW = `
Q("ix1/microscope",[["The total magnification of a microscope is…","सूक्ष्मदर्शी का कुल आवर्धन होता है…",["Objective × eyepiece","Objective + eyepiece","Eyepiece − objective","Stage × mirror"],0,["Total magnification multiplies the two lenses.","कुल आवर्धन दोनों लेंसों का गुणनफल होता है।"]],["Which part focuses light onto the specimen?","प्रकाश को नमूने पर केंद्रित कौन करता है?",["Mirror and condenser","Eyepiece","Objective lens","Stage clip"],0,["The mirror and condenser send light up through the slide.","आईना व कंडेंसर प्रकाश को नमूने तक पहुँचाते हैं।"]],["A microscope makes an object look…","सूक्ष्मदर्शी वस्तु को… दिखाता है",["Larger and nearer","Smaller","Only clearer","Transparent"],0,["Magnification enlarges the apparent size.","आवर्धन दृश्य आकार बढ़ाता है।"]]]);
Q("ix1/scale",[["Individual cells are usually seen with…","कोशिकाओं को सामान्यतः किससे देखा जाता है…",["A microscope","The naked eye","A telescope","A balance"],0,["Most cells are below the eye's resolution limit.","अधिकांश कोशिकाएँ आँख की विभेदन सीमा से छोटी होती हैं।"]],["Resolving power means…","विभेदन क्षमता का अर्थ है…",["Distinguishing two close points","Making objects brighter","Zooming in","Changing focus"],0,["Resolution separates two very close objects.","विभेदन निकटवर्ती दो वस्तुओं को अलग दिखाता है।"]],["When magnification rises, the field of view becomes…","आवर्धन बढ़ने पर दृष्टिक्षेत्र… हो जाता है",["Smaller","Larger","Unchanged","Darker"],0,["Higher magnification shows a smaller area.","अधिक आवर्धन में कम क्षेत्र दिखता है।"]]]);
Q("ix1/organelles",[["The control centre of the cell is…","कोशिका का नियंत्रण केंद्र है…",["Nucleus","Ribosome","Golgi body","Lysosome"],0,["The nucleus holds the genetic material.","नाभिक में आनुवंशिक पदार्थ रहता है।"]],["Proteins are assembled by…","प्रोटीन का निर्माण होता है…",["Ribosomes","Vacuole","Cell wall","Chloroplast"],0,["Ribosomes build proteins from amino acids.","राइबोसोम अमीनोअम्ल से प्रोटीन बनाते हैं।"]],["The ER and Golgi together…","ER व गॉल्जी मिलकर…",["transport and pack materials","make light for photosynthesis","digest food only","store genetic code"],0,["ER moves materials; Golgi modifies and packs them.","ER सामग्री ले जाता है; गॉल्जी संशोधन व पैकिंग करता है।"]]]);`;
{
  const at = html.search(/Q_?\("ix1\/division",/);
  const { end } = blockRange(at);
  // end points at ']'; the call closes with ');' after it
  const close = html.indexOf(');', end);
  if (close < 0) throw new Error('cannot find close of ix1/division');
  html = html.slice(0, close + 2) + NEW + html.slice(close + 2);
}

fs.writeFileSync(path, html);
console.log('translated blocks:', replaced, '· new quizzes:3 (microscope, scale, organelles)');
