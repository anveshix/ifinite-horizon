/* Lints exercises/ against the scaffold-exercises conventions (offline stand-in for `ai-hero-cli internal lint`). */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..','exercises'),DASH=/^[a-z0-9]+(-[a-z0-9]+)*$/;let n=0;
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
for(const f of walk(root)){assert.notEqual(path.basename(f),'.gitkeep',f+': no .gitkeep');assert.notEqual(path.basename(f),'speaker-notes.md',f+': no speaker-notes.md')}
for(const sec of fs.readdirSync(root,{withFileTypes:true}).filter(e=>e.isDirectory())){
  assert.match(sec.name,/^\d{2}-/,'section name XX-name: '+sec.name);assert.match(sec.name.slice(3),DASH,'dash-case: '+sec.name);
  const sn=sec.name.slice(0,2);
  for(const ex of fs.readdirSync(path.join(root,sec.name),{withFileTypes:true}).filter(e=>e.isDirectory())){
    assert.match(ex.name,/^\d{2}\.\d{2}-/,'exercise name XX.YY-name: '+ex.name);assert.match(ex.name.slice(6),DASH,'dash-case: '+ex.name);assert.equal(ex.name.slice(0,2),sn,'exercise number matches section: '+ex.name);
    const dir=path.join(root,sec.name,ex.name),subs=fs.readdirSync(dir,{withFileTypes:true}).filter(e=>e.isDirectory()).map(e=>e.name);
    assert.ok(subs.length,ex.name+': needs subfolders');assert.ok(subs.some(s=>s==='problem'||s==='explainer'||s==='explainer.1'),ex.name+': needs problem/ or explainer/');
    for(const s of subs){const r=path.join(dir,s,'readme.md');assert.ok(fs.existsSync(r),`${ex.name}/${s}: readme.md`);const t=fs.readFileSync(r,'utf8');assert.ok(t.trim().length>0,`${ex.name}/${s}: readme not empty`);
      for(const m of t.matchAll(/\]\(([^)#]+)\)/g))if(!/^https?:/.test(m[1]))assert.ok(fs.existsSync(path.resolve(path.dirname(r),m[1])),`${ex.name}/${s}: broken link ${m[1]}`);n++}
  }}
console.log(`Exercises OK · ${n} readmes linted`);
