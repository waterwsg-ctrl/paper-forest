import {portraits} from './portraits.js';

const el=id=>document.getElementById(id);
const bubble=el('bubble'),portrait=el('portrait'),paper=el('paper');
const words=el('words'),name=el('speaker'),leaves=el('leaves');
const clamp=(v,a,b)=>Math.min(Math.max(v,a),b);
let shape='',needsEntrance=false;
const shortScreen=matchMedia('(max-height: 490px)');

// Split at a natural pause when a caption runs to two lines. Keep the
// untouched recording key and accessible text independent of line breaks.
function arrange(){
  const text=words.dataset.line;
  if(!text)return;
  const width=Math.min(innerWidth-42,parseFloat(getComputedStyle(bubble).maxWidth));
  const em=parseFloat(getComputedStyle(words).fontSize);
  const space=width-2*parseFloat(getComputedStyle(bubble).paddingLeft);
  const limit=Math.floor(space/(em*1.028));
  let best=Infinity,cut=0;
  if(!text.includes('\n')&&text.length>limit){
    for(let n=1;n<text.length;n++){
      const l=text.slice(0,n),r=text.slice(n);
      if(l.length>limit||r.length>limit||/^[！？，。…、——”]/.test(r))continue;
      const cost=Math.abs(l.length-r.length)+(/[。，？！]/.test(l.at(-1))?0:12);
      if(cost<best){cut=n;best=cost}
    }
  }
  words.textContent=cut?text.slice(0,cut)+'\n'+text.slice(cut):text;
}
addEventListener('resize',arrange);
document.fonts.load('20px ForestInk').then(arrange).catch(()=>{});

export function setLine(speaker,text,index,count){
  const [color,art]=portraits[speaker];
  bubble.style.setProperty('--ribbon',color);
  portrait.innerHTML=art;
  name.textContent=speaker;
  words.dataset.line=text;
  arrange();
  leaves.replaceChildren(...Array.from({length:count},(_,n)=>{
    const leaf=document.createElement('i');
    leaf.className=n===index?'here':n<index?'read':'';
    return leaf;
  }));
  needsEntrance=true;
}

// Draw the border and the curved tail as one piece, even when the speaker
// stands near the screen edge. A second inset path follows the seam.
function outline(w,h,x,inset){
  const s=inset,r=w-s,b=h-s;
  const dir=x>w*.5?-1:1;
  const base=x+dir*11;
  const left=base-16+s*.4,right=base+16-s*.4;
  const tip=x+dir*s*.4,end=h+19-s*1.62;
  return 'M '+(s+27)+' '+(s+1)+
    ' Q '+w*.36+' '+(s-1)+' '+(r-32)+' '+(s+1)+
    ' C '+(r-9)+' '+s+' '+(r+1)+' '+(s+8)+' '+r+' '+(s+27)+
    ' L '+(r-.8)+' '+(b-27)+
    ' Q '+r+' '+b+' '+(r-27)+' '+(b-1)+
    ' Q '+((right+r-27)/2)+' '+b+' '+right+' '+(b-.7)+
    ' Q '+(right-6)+' '+b+' '+(tip+3)+' '+(end-2)+
    ' Q '+(tip-2)+' '+(end+3)+' '+(tip-2)+' '+(end-1)+
    ' Q '+(left+8)+' '+b+' '+left+' '+(b-.7)+
    ' Q '+((left+s+27)/2)+' '+(b+1)+' '+(s+27)+' '+(b-1)+
    ' Q '+s+' '+(b-1)+' '+(s+.5)+' '+(b-26)+
    ' L '+s+' '+(s+28)+' Q '+s+' '+(s+1)+' '+(s+27)+' '+(s+1)+' Z';
}
export function placeLine(x,y,reduced){
  bubble.hidden=false;
  const w=bubble.offsetWidth,h=bubble.offsetHeight;
  const left=clamp(x-w*.5,21,innerWidth-w-21);
  const top=Math.max(shortScreen.matches?76:innerWidth<701?89:115,y-h-32);
  const tip=clamp(Math.round(x-left),42,w-42);
  const key=[w,h,tip].join('/');
  if(key!==shape){
    shape=key;
    paper.setAttribute('viewBox','0 0 '+w+' '+h);
    const outer=outline(w,h,tip,0);
    el('edge').setAttribute('d',outer);
    el('grain').setAttribute('d',outer);
    el('seam').setAttribute('d',outline(w,h,tip,6));
    bubble.style.transformOrigin=tip+'px '+(h+19)+'px';
  }
  bubble.style.transform='translate3d('+Math.round(left)+'px,'+Math.round(top)+'px,0)';
  if(needsEntrance&&!reduced){
    bubble.getAnimations().forEach(anim=>anim.cancel());
    bubble.animate([{opacity:0,scale:'.91',rotate:'-1.6deg'},{opacity:1,scale:'1.014',rotate:'.3deg',offset:.68},{scale:'1',rotate:'0deg'}],
      {duration:310,easing:'ease-out'});
  }
  needsEntrance=false;
}
