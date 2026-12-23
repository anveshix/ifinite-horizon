// Chapter map test: curated concept maps (no activity / figure / table / trivia nodes),
// render + inspector wiring intact, index.html wiring unchanged.
"use strict";
const fs = require("fs"), path = require("path");
const assert = (c, m) => { if (!c) { console.error("ASSERT FAIL:", m); process.exit(1); } };
const src = fs.readFileSync(path.join(__dirname, "..", "assets", "va-chapter-map.js"), "utf8");
assert(/\(function\(root,factory\)\{const api=factory\(\)/.test(src), "compact UMD wrapper preserved");
assert(!src.includes("�"), "no U+FFFD in chapter map source");
const M = require(path.join(__dirname, "..", "assets", "va-chapter-map.js"));

// ---------- registry + curriculum fixtures ----------
const coverage = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "docs", "class9-coverage.json"), "utf8"));
const curriculum = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "api", "ai", "curriculum.json"), "utf8"));
const ix2c = coverage.modules.find(m => m.id === "ix2");
const ix2k = curriculum.chapters.find(c => c.id === "ix2");
assert(ix2c && ix2k, "ix2 present in coverage and curriculum");
assert(ix2c.keyConcepts === ix2k.keyConcepts.length, "coverage keyConcepts count matches curriculum array");
const ch = Object.assign({}, ix2k, { kp: "ix2" });

// runtime stubs (harvest sources)
global.VA_SIM_CORE = { SIMS: [
  { id: "apical", key: "ix2/meristem", title: "Root tip growth" }
] };
global.__va2d = { map: {
  "ix2/meristem": ["class9/biology/plant_tissues_schematic"],
  "ix2/tissues": ["class9/biology/plant_tissues_schematic"],
  "ix2/joint": ["class9/biology/skeleton_joint"]
}, set: () => 0, show: () => 0 };
global.__atlas = { keys: () => ["ix2/meristem", "ix2/joint", "ix2/joint3d"], go: () => 0, key: () => "", topic: () => ({ ch: "ix2" }) };
global.VA_TISSUE_CONTENT = { sections: [
  { title: "Introduction", pages: "pp. 28–29" }, { title: "Apical meristem", pages: "pp. 29–31" },
  { title: "Permanent tissues", pages: "pp. 32–33" }, { title: "Epithelial", pages: "p. 34" },
  { title: "Connective", pages: "pp. 35–36" }, { title: "Muscular & nervous", pages: "pp. 36–38" },
  { title: "Musculoskeletal & joints", pages: "pp. 38–41" }, { title: "Totipotency", pages: "p. 42" }
] };

// ---------- API surface ----------
assert(typeof M.build === "function" && typeof M.render === "function" &&
  typeof M.wire === "function" && typeof M.has === "function" && typeof M.preview === "function",
  "all five exports present");
assert(M.has("ix2") === true && M.has("nope") === false, "has() on ix2");
assert(Object.keys(M.DATA.ix).join() === "ix1,ix2,ix3,ix4,ix5,ix6,ix7,ix9,ix10,ix11,ix12", "chapters built so far");

// ---------- every chapter: useful concepts only ----------
for (const [kp, data] of Object.entries(M.DATA.ix)) {
  const all = []; (function wf(ns) { ns.forEach(n => { all.push(n); if (n.kids) wf(n.kids); }); })(data.book);
  const ids = new Set(all.map(n => n.id));
  assert(ids.size === all.length, kp + " node ids unique");
  assert(all.every(n => n.n && n.h && (n.d || n.kids)), kp + " every node is bilingual and says something: " + all.filter(n => !(n.n && n.h && (n.d || n.kids))).map(n => n.id));
  const filler = all.filter(n => /activity|table \d|fig\.? ?\d|pause and ponder|beyond the book|at a glance|journey beyond|quest continues|think it over|exam trap|solved:|solve:|worked (example|problem)|numerical|practice|practise|practical/i.test(n.n));
  assert(!filler.length, kp + " has no textbook filler nodes: " + filler.map(n => n.n));
  assert(all.length <= 140, kp + " stays revisable (" + all.length + " topics)");
  assert(data.xlinks.every(l => ids.has(l[0]) && ids.has(l[1])), kp + " xlink endpoints exist");
  [data.lesson, data.kc].forEach(map => Object.values(map).forEach(a => a.forEach(id => assert(ids.has(id), kp + " attachment node " + id))));
  assert(Object.keys(data.images).concat(data.prac.nodes).every(id => ids.has(id)), kp + " image / practical nodes exist");
  assert(!data.prac.items.length && !data.prac.nodes.length, kp + " mind map carries no practicals");
  const c = curriculum.chapters.find(x => x.id === kp);
  assert(Object.keys(data.kc).length === c.keyConcepts.length, kp + " places every CBSE key concept");
}
const d = M.DATA.ix.ix2;

// ---------- build → stats + attachments ----------
const m = M.build("ix2", ch, null);
assert(m, "build succeeds");
const s = m.stats;
assert(s.lessons === 8, "lesson sections = 8 (" + s.lessons + ")");
assert(s.sims >= 1, "simulator attached (" + s.sims + ")");
assert(s.prac === 0, "no practical items (" + s.prac + ")");

const byId = id => m.flat.find(n => n.id === id);
assert(byId("b21").att && byId("b21").att.sim === "apical", "b21 → apical simulator");
assert(byId("b21").att.lesson && byId("b21").att.lesson.length >= 1, "b21 → lesson section");
assert(byId("b4").att && byId("b4").att.has3d, "b4 (musculoskeletal) → 3D view");
assert(byId("b4").att.images.length >= 1, "b4 → image");
assert(byId("b33").att.images.length >= 2, "muscular node → 2 images");
assert(byId("b5").att.has3d, "joints node → 3D view");

// ---------- render ----------
const html = M.render(ch);
assert(html.length > 5000, "render output substantial (" + html.length + ")");
assert((html.match(/data-cm-node=/g) || []).length === d.book.length, "opens collapsed: only main sections shown");
assert(!/data-cm-view|cm-radial/.test(html), "horizontal tree only, no wheel view");
assert(/branches/.test(html) && /topics/.test(html), "header counts branches and topics");
assert(/data-cm-toggle="all"/.test(html) && /data-cm-toggle="none"/.test(html), "Expand all / Fold all controls");
assert(/data-cm-zoom="fit"/.test(html), "fit control");
assert(/📖 Read source-grounded lesson/.test(html), "lesson action on overview");
assert(!/data-cm-act="(lab|inquiry)"/.test(html), "no practical actions in the mind map");
assert(/⚗/.test(html), "simulator action present");
assert(!/�/.test(html), "no U+FFFD in render output");

// ---------- preview / inspector ----------
assert(/CHAPTER MIND MAP/.test(M.preview("ix2", ch)), "overview preview");
const pAct = M.preview("ix2", ch, "b21");
assert(/Root-tip growth simulator|Open simulator/.test(pAct), "b21 inspector offers simulator");
assert(!/Practical 5/.test(pAct), "b21 inspector has no practical");
const pX = M.preview("ix2", ch, "b22");
assert(/Connected/.test(pX) && /older stems/.test(pX), "b22 inspector shows its cross-link");
const pLeaf = M.preview("ix2", ch, "b31c");
assert(/Connected/.test(pLeaf) && !/Exam trap/.test(pLeaf), "leaf node inspector works");
const pSec = M.preview("ix2", ch, "b24");
assert(/Subtopics/.test(pSec), "section node lists subtopics");
assert(/cm-back/.test(pSec), "back to overview control");

// ---------- index.html wiring unchanged ----------
const htmlPage = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
assert(htmlPage.includes("va-chapter-map.js"), "script tag present");
assert(/const chapterMap\s*=/.test(htmlPage), "chapterMap const present");
assert(htmlPage.includes("${chapterMap}"), "template slot present");
assert(/VA_CHAPTER_MAPS\?\.wire\(box\)/.test(htmlPage), "wire(box) call present");

// ---------- style + pwa registration ----------
const css = fs.readFileSync(path.join(__dirname, "..", "assets", "va-chapter-map.css"), "utf8");
assert(css.includes(".cmap-int") && css.includes(".cm-stats") && css.includes(".cm-legend"), "chapter map CSS present");
assert(css.includes(".cm-d0") && css.includes(".cm-d3"), "tree depth styles present");

// ---------- Ch1 Cell and Ch3 Reproduction render ----------
const d1 = M.DATA.ix.ix1;
global.VA_CELL_CONTENT = require(path.join(__dirname, "..", "assets", "va-cell-content.js")) && global.VA_CELL_CONTENT;
const ch1 = Object.assign({}, curriculum.chapters.find(c => c.id === "ix1"), { kp: "ix1" });
ch1.kc = ch1.keyConcepts;
const html1 = M.render(ch1);
assert((html1.match(/data-cm-node=/g) || []).length === d1.book.length, "ix1 opens collapsed");
assert(/Chapter 2 “Cell/.test(html1) && !/Tissues in Action/.test(html1), "ix1 header names its own chapter");
assert(/data-cm-recall/.test(html1) && /data-cm-full/.test(html1), "self-test and full screen controls");
assert(/cm-detail/.test(M.preview("ix1", ch1, "c21f")), "ix1 inspector shows the node explanation");
const d3 = M.DATA.ix.ix3;
const ch3 = Object.assign({}, curriculum.chapters.find(c => c.id === "ix3"), { kp: "ix3" });
ch3.kc = ch3.keyConcepts;
const html3 = M.render(ch3);
assert((html3.match(/data-cm-node=/g) || []).length === d3.book.length, "ix3 opens collapsed");
assert(!/Read source-grounded lesson/.test(html3 + M.preview("ix3", ch3)), "ix3 offers no lesson it does not have");

// centre label must fit for every chapter
for (const kp of Object.keys(M.DATA.ix)) {
  const c = curriculum.chapters.find(x => x.id === kp);
  const g = M.render(Object.assign({ kp, hi: M.DATA.ix[kp].shortHi || "" }, c)).split('class="cm-chapter"')[1].split("</g>")[0];
  assert(!g.includes("…"), kp + " centre label is not cut off");
}

// ---------- Class X maps and IX Earth system (va-chapter-map-more.js) ----------
const more = fs.readFileSync(path.join(__dirname, "..", "assets", "va-chapter-map-more.js"), "utf8");
assert(!more.includes("\uFFFD"), "no U+FFFD in the added maps");
const before = Object.keys(M.DATA.ix);
require(path.join(__dirname, "..", "assets", "va-chapter-map-more.js"));
const added = Object.keys(M.DATA.ix).filter(k => !before.includes(k));
assert(added.join() === "ch1,ch2,ch3,ch4,ch5,ch6,ch7,ch8,ch9,ch10,ch11,ch12,ch13,ix8", "added chapters: " + added);
for (const kp of added) {
  const data = M.DATA.ix[kp], all = [];
  (function wf(ns) { ns.forEach(n => { all.push(n); if (n.kids) wf(n.kids); }); })(data.book);
  assert(new Set(all.map(n => n.id)).size === all.length, kp + " node ids unique");
  assert(all.every(n => n.n && n.h && (n.d || n.kids)), kp + " every node is bilingual and says something");
  assert(!all.some(n => /\bactivity\b(?! series)|exam trap|solved|worked (example|problem)|numerical|practice|practise|practical/i.test(n.n)), kp + " textbook content only");
  assert(all.length <= 140, kp + " stays revisable");
  const g = M.render({ kp, title: data.title, hi: data.shortHi, topics: [] });
  assert((g.match(/data-cm-node=/g) || []).length === data.book.length, kp + " opens collapsed");
  assert(!g.split('class="cm-chapter"')[1].split("</g>")[0].includes("\u2026"), kp + " centre label is not cut off");
  console.log("Chapter map " + kp + " OK \u00b7 " + data.book.length + " branches, " + all.length + " topics");
}
assert(htmlPage.includes("va-chapter-map-more.js"), "added maps script tag present");

// wire() runs on every chapter open; a missing helper here breaks the whole syllabus panel
const stub = { dataset: {}, addEventListener: () => 0 };
M.wire({ querySelector: () => stub });
assert(stub.dataset.cmWired === "1", "wire() completes without throwing");

for (const [kp, data] of Object.entries(M.DATA.ix)) {
  let n = 0; (function wf(ns) { ns.forEach(x => { n++; if (x.kids) wf(x.kids); }); })(data.book);
  console.log("Chapter map " + kp + " OK · " + data.book.length + " branches, " + n + " topics");
}
