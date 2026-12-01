// Quiz bilingual format gate — every atlas quiz question carries Hindi, why is a string or [EN, HI];
// chapters listed in DONE must be fully quizzed with bilingual explanations. Run: node tests/quiz-bilingual.js
const fs = require('fs');
const path = require('path');
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); };
const deva = s => /[\u0900-\u097F]/.test(s || '');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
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
  throw new Error('unterminated quiz block at ' + at);
}
/* static cf literal */
{
  const start = html.indexOf('{', html.indexOf('cf={'));
  let d = 0, st = false, esc = false, end = -1;
  for (let j = start; j < html.length; j++) {
    const c = html[j];
    if (st) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') st = false; continue; }
    if (c === '"') { st = true; continue; }
    if (c === '{') d++;
    else if (c === '}') { d--; if (!d) { end = j; break; } }
  }
  Object.assign(globalThis, { cfStatic: JSON.parse(html.slice(start, end + 1).replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\x([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))) });
}
const cf = { ...cfStatic };
/* apply quiz definitions and AL aliases in SOURCE order — a later Q() may override an alias (e.g. ix2/xylem) */
{
  const ops = [];
  for (const m of html.matchAll(/Q_?\("([^"]+)",/g)) {
    const { start, end } = blockRange(m.index);
    ops.push([m.index, () => {
      try { cf[m[1]] = new Function('return (' + html.slice(start, end + 1) + ')')(); }
      catch (e) { fails.push(`quiz block failed to parse: ${m[1]} (${e.message})`); }
    }]);
  }
  const alAt = html.indexOf('.forEach(([a,b])=>{if(cf[b])AL(a,b)})');
  if (alAt > 0) {
    const start = html.lastIndexOf('[[', alAt);
    const pairs = new Function('return (' + html.slice(start, alAt) + ')')();
    ops.push([alAt, () => { for (const [a, b] of pairs) if (cf[b]) cf[a] = cf[b]; }]);
  }
  ops.sort((a, b) => a[0] - b[0]).forEach(([, run]) => run());
}

let entries = 0, bilingualWhy = 0;
for (const [k, list] of Object.entries(cf)) {
  ok(Array.isArray(list) && list.length > 0, `${k}: empty quiz list`);
  if (!Array.isArray(list)) continue;
  list.forEach((q, i) => {
    entries++;
    ok(q[0] && String(q[0]).trim(), `${k} Q${i}: question text missing`);
    ok(q[1] && String(q[1]).trim() && (deva(q[1]) || q[1] === q[0]), `${k} Q${i}: Hindi question missing (${JSON.stringify(q[1])})`);
    const why = q[4];
    if (Array.isArray(why)) {
      ok(why.length >= 2 && why[0] && deva(why[1]), `${k} Q${i}: bilingual why must be [EN, HI-with-Devanagari]`);
      bilingualWhy++;
    } else ok(why && String(why).trim(), `${k} Q${i}: explanation missing`);
  });
}

/* chapters completed so far — every topic quizzed, every why bilingual */
const DONE = {
  ix1: ['cell', 'osmosis', 'division', 'microscope', 'scale', 'organelles', 'discovery', 'cancer', 'cell3d', 'plant3d', 'bacterium3d', 'division3d'],
  ix2: ['tissues', 'joint', 'xylem', 'organisation', 'meristem', 'plant-support', 'epithelial', 'connective', 'muscle-nerve', 'growth', 'msk', 'joint3d'],
  ix3: ['fission', 'budding', 'vegetative', 'flower', 'dispersal', 'human', 'fragment', 'spore', 'health'],
  ix4: ['kingdoms', 'acellular', 'specimens'],
  ix5: ['types', 'lab', 'conc'],
  ix6: ['atom', 'models', 'atom3d'],
  ix7: ['conserve', 'molecules', 'ionic', 'covalent'],
  ix8: ['spheres', 'spectrum', 'heating', 'breeze', 'cycles'],
  ix9: ['line', 'circular'],
  ix10: ['forces', 'trolley'],
  ix11: ['energy', 'machines'],
  ix12: ['source', 'wave', 'echo'],
  ch1: ['displacement', 'balancing', 'combination', 'redox', 'corrosion'],
  ch2: ['ph', 'indicators', 'neutralisation', 'salts', 'acidrx'],
  ch3: ['ionic', 'reactivity', 'extraction', 'prevent', 'physical'],
  ch4: ['allotropes', 'covalent', 'ethanol', 'homologous', 'micelle', 'molecules', 'reactions'],
  ch5: ['alveoli', 'dialysis3d', 'digest3d', 'digestion', 'heart', 'heart3d', 'hetero', 'life', 'lungs3d', 'nephron', 'nephron3d', 'photo', 'plantexcr', 'respire', 'xylem', 'xylem3d'],
  ch6: ['brain', 'brain3d', 'hormones', 'hormones3d', 'neuron', 'neuron3d', 'plants', 'plants3d', 'reflex', 'synapse'],
  ch7: ['fission', 'budding', 'vegetative', 'flower', 'human', 'copy', 'family', 'flower3d', 'human3d', 'regen', 'seed', 'spore'],
  ch8: ['acquired', 'dihybrid', 'evolution', 'evolution3d', 'fossils', 'genetics3d', 'humanevo', 'mendel', 'sex', 'speciation', 'variation'],
  ch9: ['optics', 'power', 'reflection', 'slab'],
  ch10: ['apps', 'eye', 'eye3d', 'eyeparts', 'prism', 'scatter'],
  ch11: ['heating', 'ohm', 'resistance', 'series'],
  ch12: ['ac', 'domestic', 'field', 'flhr', 'induction', 'magnet', 'motor', 'solenoid'],
  ch13: ['ecosystem3d', 'ozone', 'pyramid', 'waste', 'web'],
};
for (const [kp, ids] of Object.entries(DONE)) {
  for (const id of ids) {
    const k = `${kp}/${id}`;
    ok(cf[k] && cf[k].length >= 2, `${k}: completed chapter must have ≥2 questions`);
    if (cf[k]) cf[k].forEach((q, i) => ok(Array.isArray(q[4]), `${k} Q${i}: completed chapter must carry bilingual [EN,HI] why`));
  }
}

console.log(`quiz bilingual · keys ${Object.keys(cf).length} · entries ${entries} · bilingual-why ${bilingualWhy} · failures ${fails.length}`);
fails.forEach(f => console.log(' ✗', f));
process.exit(fails.length ? 1 : 0);
