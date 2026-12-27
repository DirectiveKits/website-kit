// node tools/concepts.mjs demo | preview | init <tide|orbit|axis>
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createSite, inspect} from './fresh-site.mjs';
import {editions,render,validate} from './editions/pages.mjs';

const root = fileURLToPath(new URL('../',import.meta.url));
const asset = name => path.join(root,'tools','editions',name);
const content = path.join(root,'content');
const read = file => {
  if (!inspect(file)?.isFile() || fs.statSync(file).size>128*1024) throw Error('Missing or oversized file. Check content/directions.local.json and the kit assets.');
  return fs.readFileSync(file);
};
function copy(file) {
  const bytes=read(file);
  let data;
  try { data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)); }
  catch { throw Error('Expected a UTF-8 JSON object. Compare the structure with tools/editions/example.json.'); }
  return validate(data);
}
function write(folder,name,bytes) {
  fs.writeFileSync(path.join(folder,name),bytes,{flag:'wx'});
}
function build(folder,kind,input,demo) {
  const files=render(input,kind,demo);
  const [,source,font]=editions[kind];
  const dir=path.join(root,'templates',source);
  inspect(path.dirname(dir));
  inspect(dir);
  const face=font+'-subset.woff2';
  for (const name of [face,font+'-OFL.txt']) files[name]=read(path.join(dir,name));
  files['styles.css']=`@font-face { font-family:Display; src:url("${face}") format("woff2"); font-weight:${kind==='axis'?'500 800':'400'}; font-display:swap }\n`
    +read(asset('common.css'))+'\n'+read(asset(kind+'.css'))+'\n';
  for (const [name,bytes] of Object.entries(files)) write(folder,name,bytes);
}
function gallery(folder,demo) {
  const cards=Object.entries(editions).map(([key,[name,,,idea]],i)=>`
  <article>
    <h2><a href="${key}/index.html"><small>0${i+1}</small>${name} <span aria-hidden="true">↗</span></a></h2>
    <p>${idea}</p>
    <div class="frame"><iframe src="${key}/index.html" title="${name} preview"></iframe></div>
    <a class="open" href="${key}/index.html">Open ${name} full size ↗</a>
  </article>`).join('');
  const html=read(asset('board.html')).toString().replace('<!-- plates -->',cards)
    .replace('<!-- context -->',demo ?
      'Fictional landscape practice · <a href="https://github.com/DirectiveKits/website-kit">Get Website Kit</a>' :
      'Private preview · Keep this folder on your device');
  write(folder,'index.html',html);
  write(folder,'board.js',read(asset('board.js')));
}

const [mode,kind,...extra]=process.argv.slice(2);
function run() {
  if (!['preview','init','demo'].includes(mode) || extra.length || (mode==='init' ? !Object.hasOwn(editions,kind) : kind!==undefined)) {
    throw Error('Use node tools/concepts.mjs demo, preview or init <tide|orbit|axis>. See docs/concepts.md.');
  }
  if (!inspect(content)?.isDirectory()) throw Error('Expected the kit content folder.');
  const demo=mode==='demo';
  const data=copy(demo?asset('example.json'):path.join(content,'directions.local.json'));
  if(mode==='init') {
    createSite(stage=>build(stage,kind,data,false));
    console.log('Created site/ from the selected copy. Review it and run node tools/check.mjs before publishing. Nothing was uploaded.');
    return;
  }
  const base=path.join(content,'concepts');
  if(!inspect(base)) fs.mkdirSync(base);
  const folder=fs.mkdtempSync(path.join(base,demo?'example-':'review-'));
  for (const name of Object.keys(editions)) {
    const dest=path.join(folder,name);
    fs.mkdirSync(dest);
    build(dest,name,data,demo);
  }
  gallery(folder,demo);
  console.log(path.join(folder,'index.html'));
}
try { run(); }
catch (error) { console.error(error.message); process.exitCode=1; }
