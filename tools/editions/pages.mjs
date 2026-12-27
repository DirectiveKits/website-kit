// This module accepts public copy only. There is no custom HTML, CSS or URL
// field. The contact destination is constructed from a phone number or email.
import {draw} from './art.mjs';
export const editions = {
  tide: ['Tide', 'late-table', 'instrumentserif', 'A coastal print with a quiet reading pace.'],
  orbit: ['Orbit', 'marquee', 'archivoblack', 'A type poster with a folded paper sculpture.'],
  axis: ['Axis', 'groundwork', 'saira', 'A drawn terrain with an indexed list.'],
};
const limits = {brand:42, practice:50, place:48, headline:70, intro:155, action:32,
  contact:90, listTitle:52, storyTitle:64, story:450};
function line(value, key, max) {
  if (typeof value !== 'string' || !value.trim() || value.length>max ||
      /[\p{Cc}\p{Cs}\u202a-\u202e\u2066-\u2069]/u.test(value)) throw Error(`Check ${key}. Use one line of up to ${max} characters.`);
  return value.trim();
}
export function validate(data) {
  if (!data || Object.keys(data).some(k=>k!=='items' && !Object.hasOwn(limits,k))) throw Error('Use only the public fields in the example.');
  const d = {};
  for (const [key,max] of Object.entries(limits)) d[key]=line(data[key],key,max);
  if (d.intro.length<50) throw Error('Write 50 to 155 characters for the introduction. It also appears in search results.');
  if (/^\+61[ ()-]*0/.test(d.contact)) throw Error('Drop the leading domestic zero after +61.');
  if (!/^[A-Za-z0-9._+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(d.contact) &&
      !/^\+?[0-9]{6,16}$/.test(d.contact.replace(/[ ()-]/g,''))) throw Error('Use a phone number or email for contact.');
  if (!Array.isArray(data.items) || data.items.length<2 || data.items.length>6) throw Error('Include two to six items.');
  d.items=data.items.map((pair,i)=>{
    if (!Array.isArray(pair) || pair.length!==2) throw Error('Each item needs a title and description.');
    return [line(pair[0],`item ${i+1} title`,50),line(pair[1],`item ${i+1} description`,240)];
  });
  return d;
}
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
function page(input, kind, demo, error) {
  const d = Object.fromEntries(Object.keys(limits).map(k=>[k,escape(input[k])]));
  const root = error ? '/' : '';
  const contact = demo ? root+'#example' : (d.contact.includes('@')?'mailto:'+d.contact:'tel:'+d.contact.replace(/[ ()-]/g,''));
  const title = error ? 'Page not found · '+d.brand :
    input.practice.length + input.brand.length + 3 <= 60 ? d.practice+' · '+d.brand : d.brand;
  const description = error ? 'This page could not be found. Return to '+d.brand+' or get in touch.' : d.intro;
  const plate = `<img class="plate" src="plate.svg" width="800" height="800" alt="" fetchpriority="high">`;
  const details = `<div class="copy"><p>${d.intro}</p><a class="action" href="${contact}">${d.action}<span aria-hidden="true">↗</span></a></div>`;
  const matter = `<p class="label">${d.practice} <span aria-hidden="true">/</span> ${d.place}</p>`;
  const h = `<h1 class="${input.headline.length>35?'long':'short'}">${d.headline}</h1>`;
  const hero = {
    tide: `<div class="lead">${matter}${h}${details}</div>${plate}`,
    orbit: `<div class="poster">${h}${plate}</div><div class="rail">${matter}${details}</div>`,
    axis: `<div class="scale">${matter}<span aria-hidden="true"></span></div><div class="drawing">${plate}<div>${h}${details}</div></div>`,
  }[kind];
  const services = `<section id="services" class="wrap">
  <h2>${d.listTitle}</h2>
  <ol>${input.items.map(([label,text], i) => `
    <li><span aria-hidden="true">0${i+1}</span><h3>${escape(label)}</h3><p>${escape(text)}</p></li>`).join('')}
  </ol>
</section>`;
  const story = `<section id="about"><div class="wrap">
  <h2>${d.storyTitle}</h2><p>${d.story}</p>
</div></section>`;
  return `<!DOCTYPE html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">${demo || error ? '\n<meta name="robots" content="noindex">' : ''}
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}styles.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="wrap">
  <a class="brand" href="${root || '#main'}"><img src="${root}favicon.svg" alt="" width="40" height="40">${d.brand}</a>
  <nav aria-label="Main"><a href="${root}#services">${d.listTitle}</a><a href="${root}#contact">Contact</a></nav>
</header>
<main id="main">
${error ? `<section class="wrap missing"><p class="label">404</p><h1>Page not found</h1><p>This page is missing. You can find us on the home page.</p><a class="action" href="/">Back to ${d.brand}</a></section>` :
`<section id="hero" class="wrap">${hero}</section>
${kind==='orbit' ? story+'\n'+services : services+'\n'+story}`}
</main>
<footer id="contact"><div class="wrap">
  <div><h2>${d.action}</h2><a class="address" href="${contact}">${d.contact}</a></div>
  <div><strong>${d.brand}</strong><p>${d.place}</p></div>
  ${demo ? '<p id="example">Fictional example. Contact links are disabled. <a href="../index.html">Compare all three designs</a></p>' : ''}
</div></footer>
</body>
</html>
`;
}
export function render(input,kind,demo=false) {
  if (!Object.hasOwn(editions,kind)) throw Error('Choose tide, orbit or axis.');
  const d=validate(input);
  return {
    'index.html':page(d,kind,demo,false), '404.html':page(d,kind,demo,true),
    'site.json':JSON.stringify({tier:'brochure',template:'editions',direction:kind})+'\n',
    'robots.txt':demo?'User-agent: *\nDisallow: /\n':'User-agent: *\nAllow: /\n',
    ...draw(kind,d.brand),
  };
}
