const group=document.querySelector('.switch');
const buttons=[...group.querySelectorAll('button')];
const frames=[...document.querySelectorAll('iframe')];
function fit() {
  const width=document.body.classList.contains('phone')?390:1280;
  for (const frame of frames) {
    const box=frame.parentElement;
    const scale=box.clientWidth/width;
    if (!scale) continue;
    frame.style.width=width+'px';
    frame.style.height=Math.ceil(box.clientHeight/scale)+'px';
    frame.style.transform='scale('+scale+')';
  }
}
function setPhone(phone) {
  document.body.classList.toggle('phone',phone);
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(Boolean(i)===phone)));
  fit();
}
buttons.forEach((b,i)=>b.addEventListener('click',()=>setPhone(i===1)));
group.hidden=false;
setPhone(matchMedia('(max-width: 36rem)').matches);
const observer=new ResizeObserver(fit);
for(const frame of frames) observer.observe(frame.parentElement);
