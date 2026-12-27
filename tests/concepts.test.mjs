import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {editions,render,validate} from '../tools/editions/pages.mjs';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const sample=JSON.parse(fs.readFileSync(path.join(root,'tools/editions/example.json')));
const brief={
  brand:'West & South', practice:'Printmaking', place:'Perth, WA',
  headline:'Ink on paper, pulled by hand.', intro:'We print posters and short runs of handmade books in a small workshop in Perth.',
  action:'Talk to the studio',contact:'hello@westandsouth.com.au',
  listTitle:'At the press',items:[['Posters','Bring your drawing to the studio and pick out a paper.'],['Booklets','We stitch small editions by hand.']],
  storyTitle:'Two colours at a time.',story:'Every print begins as a pair of stencils. Lay one ink over another to find a third colour.',
};
function fixture(t){
  const dir=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'kit concepts '));
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  for(const file of ['tools/concepts.mjs','tools/fresh-site.mjs','tools/editions','site/.gitkeep'])
    fs.cpSync(path.join(root,file),path.join(dir,file),{recursive:true});
  for(const [,template,font] of Object.values(editions)) {
    for (const ext of ['-OFL.txt','-subset.woff2']){
      const file=path.join('templates',template,font+ext);
      fs.cpSync(path.join(root,file),path.join(dir,file));
    }
  }
  fs.mkdirSync(path.join(dir,'content'));
  const run=(...args)=>spawnSync(process.execPath,['tools/concepts.mjs',...args],{cwd:dir,encoding:'utf8',timeout:20000});
  const write=data=>fs.writeFileSync(path.join(dir,'content/directions.local.json'),JSON.stringify(data));
  return {dir,run,write};
}
test('Only approved copy and contact types are accepted. No active markup or spare keys',()=>{
  const site=render({...brief,headline:'<$&><svg onload="bad">',contact:'+61 8 5555 5555'},'orbit');
  assert.match(site['index.html'],/&lt;\$&amp;&gt;&lt;svg onload=&quot;bad&quot;&gt;/);
  assert.match(site['index.html'],/tel:\+61855555555/);
  assert.throws(()=>validate({...brief,contact:'+61 (0)8 5555 5555'}));
  for(const length of [49,156]) assert.throws(()=>validate({...brief,intro:'x'.repeat(length)}));
  for(const length of [50,155]) assert.equal(validate({...brief,intro:'x'.repeat(length)}).intro.length,length);
  assert.doesNotMatch(site['index.html'],/<script|<svg/i);
  for(const extra of [{contact:'javascript:alert(1)'},{contact:'a@b.test?body=private'},{notes:'private'},{items:[]},{brand:' '},{action:'a\nb'},{place:'x'.repeat(100)}])
    assert.throws(()=>validate({...brief,...extra}));
  assert.throws(()=>render(brief,'../site'));
  for(const key of Object.keys(editions)){
    const a=render(brief,key);
    assert.equal(a['plate.svg'],render(brief,key)['plate.svg']);
    assert.notEqual(a['plate.svg'],render(sample,key)['plate.svg']);
    assert.ok(a['plate.svg'].length<64000);
  }
});
test('Demo stays private and the real sample detector rejects its text',t=>{
  const {run,dir}=fixture(t);
  const demo=run('demo');
  assert.equal(demo.status,0,demo.stderr);
  const folder=path.dirname(demo.stdout.trim());
  assert.equal(path.dirname(folder),path.join(dir,'content/concepts'));
  assert.equal(run('init','tide').status,1);
  assert.deepEqual(fs.readdirSync(path.join(dir,'site')),['.gitkeep']);
  const report=spawnSync(process.execPath,['tools/check.mjs','--no-browser','--json',path.join(folder,'tide')],{cwd:root,encoding:'utf8'});
  const guard=JSON.parse(report.stdout).checks.find(c=>c.id==='replace-these');
  assert.equal(guard.status,'block');
  assert.ok(guard.findings.some(f=>f.includes('Dune & Acre')));
});
for(const key of Object.keys(editions)){
  test(key+' previews and builds matching files, passes the browser checker and protects existing work',t=>{
    const {dir,run,write}=fixture(t);
    write(brief);
    const preview=run('preview');
    assert.equal(preview.status,0,preview.stderr);
    const pick=path.join(path.dirname(preview.stdout.trim()),key);
    const init=run('init',key);
    assert.equal(init.status,0,init.stderr);
    const site=path.join(dir,'site');
    for(const file of fs.readdirSync(site))
      assert.ok(fs.readFileSync(path.join(pick,file)).equals(fs.readFileSync(path.join(site,file))),file);
    assert.equal(fs.readdirSync(site).length,9);
    const report=spawnSync(process.execPath,['tools/check.mjs','--json',site],{cwd:root,encoding:'utf8',timeout:60000});
    const r=JSON.parse(report.stdout);
    assert.equal(r.browserChecked,true,report.stderr);
    assert.equal(r.ready,true,JSON.stringify(r.checks.filter(c=>c.status==='block')));
    fs.writeFileSync(path.join(site,'index.html'),'owner work');
    assert.equal(run('init',key).status,1);
    assert.equal(fs.readFileSync(path.join(site,'index.html'),'utf8'),'owner work');
  });
}
