// The business name supplies geometry, never text or an ID in the artwork.
// Each plate is a self-contained static vector print with a matching mark.
import { createHash } from 'node:crypto';

const series = (length, draw) => Array.from({length}, (_, i) => draw(i)).join('\n');
const round = Math.round;
const { sin, cos, PI } = Math;
const svg = (body, box = '0 0 800 800') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">\n${body}\n</svg>\n`;

function tide(r) {
  const sun = 380 + round(r[1]*165);
  const height = 216 + round(r[2]*105);
  const coast = 0.76 + r[3]*0.48;
  // Woodcut. Three headlands, strips of foam and individually curved
  // furrows share a horizon. The breaks in the water follow the sun.
  const foam = series(88, i => {
    const y = 430 + 3.4*i;
    const x = sun + sin(i*13.4)*(35+i*.9);
    const w = 16 + (1+sin(i*i))*38;
    return `<path d="M${round(x-w)} ${round(y)}h${round(w*2)}" stroke="#ffe9ae" opacity=".82" stroke-width="2"/>`;
  });
  const hills = ['#789b8d','#236864','#103f40','#092d31'].map((fill,i) => {
    const left = i%2 === 0;
    const y = [426,480,645,737][i];
    const peak = [120,78,175,238][i]*coast;
    const width = [514,490,704,780][i];
    const curve = `M-8 ${round(y-peak)}C130 ${round(y-peak*1.24)} 215 ${round(y-peak*.16)} ${round(width*.64)} ${round(y-peak*.26)}S${width-60} ${y-12} ${width} ${y}`;
    const face = `<path d="${curve}L-8 ${y+1}Z" fill="${fill}"/>`;
    const lines = series(i>1?17:7,n=>`<path d="${curve}" transform="translate(0 ${y}) scale(1 ${(1+(n+1)*.028).toFixed(3)}) translate(0 ${-y})" fill="none" stroke="${fill}" stroke-width="${n<4?2.5:1.3}"/>`);
    return `<g transform="${left?'translate(800) scale(-1 1)':'translate(0)'}">${face}${lines}</g>`;
  });
  return `<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#ffa977"/><stop offset="1" stop-color="#ffe7b4"/></linearGradient>
<linearGradient id="sea" x2="0" y2="1"><stop stop-color="#c8dbc5"/><stop offset="1" stop-color="#286a68"/></linearGradient>
<pattern id="paper" width="89" height="93" patternUnits="userSpaceOnUse">${series(75,i=>`<circle cx="${(i*37)%89}" cy="${i*i%93}" r="1" fill="#553716" opacity=".08"/>`)}</pattern>
</defs>
<path fill="url(#sky)" d="M0 0h800v440H0z"/>
<circle cx="${sun}" cy="${height}" r="128" fill="#fffae2"/>
<path fill="url(#sea)" d="M0 427h800v373H0z"/>
${series(41,i=>`<path d="M0 ${428+round(i**1.5*1.41)}h800" stroke="#155853" stroke-opacity=".68" stroke-width="${1+i*.05}"/>`)}
${foam}
${hills.join('\n')}
<path d="M0 705Q200 666 430 740T800 689V800H0Z" fill="#0a3030"/>
${series(14,i=>`<path d="M0 ${692+i*9}Q210 ${662+i*7} 430 ${733+i*7}T800 ${682+i*8}" stroke="#a1ba94" fill="none" stroke-width="2"/>`)}
${series(5,i=>`<path d="M-20 3Q-8 1 0 8Q6 -2 19 -4Q6 1 0 12Q-9 4 -20 3" transform="translate(${110+i*38} ${round(175+sin(i*3.7)*24-i*10)}) scale(${.6+(i%3)*.25})" fill="#163c3d"/>`)}
<path fill="url(#paper)" d="M0 0h800v800H0z"/>`;
}

function orbit(r) {
  // A bent stack of cut paper. Draw the back leaves first to keep the
  // silhouette legible where the two turns cross.
  const phase = r[1]*1.6;
  const petals = 3+Math.floor(r[2]*3);
  const leaves = Array.from({length:156},(_,i)=>{
    const a = i*2*PI/156;
    const z = sin(a+phase);
    const radius = 212+36*sin(petals*a+phase);
    const x = round(400+radius*cos(a)), y = round(400+radius*sin(a));
    const w = round(106+39*cos(a*3+phase));
    const tint = round(72 + z*20 + 9*sin(a*4));
    const hue = round(261+z*25+16*sin(a*3));
    return {z, path:`<ellipse cx="0" cy="0" rx="${w}" ry="${round(25+16*z)}" transform="translate(${x} ${y}) rotate(${round(a*180/PI+sin(a*petals)*22)})" fill="hsl(${hue},94%,${tint}%)" stroke="#211832" stroke-width="2.3"/>`};
  });
  return leaves.sort((a,b)=>a.z-b.z).map(leaf=>leaf.path).join('\n');
}

function axis(r) {
  // Isometric slices through a height field. Sample the same ridgeline at
  // every depth so a single continuous surface emerges from the plates.
  const peak = .34+r[2]*.25;
  const frequency = 4+r[3]*3;
  const slices = series(51,i=>{
    const y=i/50;
    const edge=series(57,j=>{
      const x=j/56;
      const rise=Math.exp(-((x-peak)**2*10+(y-.4)**2*7));
      const h=rise*(186+64*cos(frequency*(x+y))+37*sin(x*14-y*7+r[4]*3));
      return `${j?'L':'M'}${round(400+350*(x-y))} ${round(297+185*(x+y)-h)}`;
    }).replaceAll('\n','');
    return `<path d="${edge}v81l-350 -185Z" fill="${i%10===0?'#bbec61':'#ecf2ff'}" stroke="#153abb" stroke-width="2" stroke-linejoin="round"/>`;
  });
  return `<defs><pattern width="40" height="40" patternUnits="userSpaceOnUse" id="dots"><path d="M0 20h40M20 0v40" fill="none" stroke="#153abb" stroke-opacity=".12"/></pattern></defs>
<path d="M0 0h800v800H0Z" fill="url(#dots)"/>
<path d="M50 119V630M750 119V630M400 60V780M60 215H740" stroke="#153abb" stroke-dasharray="3 6" fill="none"/>
${slices}
<path d="M42 119h16m-8-8v16m692-8h16m-8-8v16M392 65h16m-8-8v16" fill="none" stroke="#153abb" stroke-width="3"/>`;
}

const marks = {
  tide: ['#133f3a','#fff2d6','M8 36a24 24 0 0 1 48 0H8ZM8 41h48v4H8ZM15 50h34v4H15Z'],
  orbit: ['#d2fb69','#201a29','M29 4h6v21L51 10l4 5-16 14h21v6H39l16 15-4 4-16-15v21h-6V39L13 54l-4-4 16-15H4v-6h21L9 15l4-5 16 15Z'],
  axis: ['#1435ba','#f6fbff','M7 44l25-14 25 14-25 14ZM7 30l25-14 25 14-6 3-19-10-19 10ZM7 17L32 3l25 14-6 3L32 10 13 20Z'],
};
export function draw(kind, brand) {
  const bytes = createHash('sha256').update(brand.normalize('NFC')).digest();
  const [bg,ink,mark]=marks[kind];
  return {
    'plate.svg':svg(({tide,orbit,axis})[kind](Array.from(bytes,b=>b/256))),
    'favicon.svg':svg(`<rect width="64" height="64" rx="${kind==='axis'?0:14}" fill="${bg}"/><path d="${mark}" fill="${ink}"/>`,'0 0 64 64'),
  };
}
