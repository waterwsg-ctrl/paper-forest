import {setLine,placeLine} from './dialogue.js';
import {createNarration,letter,recording} from './narration.js';
import {stops,seconds,sign,hollow} from './story.js';
import {makeProps} from './props.js';
import * as P2 from './lib/paperkit-2d.js';
import {createHarness} from './harness.js';
import {createLife} from './lib/paper-life.js';
import * as Art from './art.js';
import {explorer} from './hero.js';
import {START,TRAIL,TOUR,FINDS,TREES,UNDERGROWTH,WALK_AREA} from './layout.js';

const $=id=>document.getElementById(id),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const {C}=Art;
// One forest fills the lens. The camera is low enough to read card silhouettes,
// and high enough to show where the path winds between the trees.
const H=createHarness({ground:C.ground,stock:'#f4f0dc',play:true,autoOpen:false,
  bounds:{x0:-65,x1:65,z0:-70,z1:40},heroHeight:3.6,subject:START,walkArea:WALK_AREA,
  view:{pitch:49,dist:65,fov:28,target:[0,1.6,-7],follow:[-2,-5]},
  camBox:{x0:-5,x1:7,z0:-13,z1:-3},focus:[3,1.5,-7],crossTurn:30,
  light:{mapSize:2048,key:'#fff0c9',ki:3.1,dir:[-.7,.85,.45],fill:'#b6c7b4',fi:.95,sky:'#e2e7c7',skyG:'#64775e',si:.6,leak:'#718153'},
  lens:{focusBand:.43,ramp:.36,maxBlur:11,haze:'#9da77b',hazeStart:43,hazeEnd:105,hazeAmount:.23,vignette:.11,vignetteColor:'#244837',shadowTint:'#2f5947',saturation:.96}
});
H.renderer.domElement.setAttribute('aria-label','可探索的立体纸艺森林');
H.renderer.domElement.setAttribute('role','img');

H.printGround(({g,ppu,X,Z,rnd,washes,torn,bandOf,line,drifts})=>{
  washes([C.moss,C.moss,C.mossLight,'#9ba77a']);
  torn(bandOf(TRAIL.pts,2.03),'#81915f');
  torn(bandOf(TRAIL.pts,t=>1.46+Math.sin(t*47)*.1),C.path,'rgba(239,232,195,.4)');
  line(TRAIL.pts,.5,'rgba(241,232,199,.35)');
  for(const f of FINDS){const pts=Array.from({length:40},(_,i)=>{const a=i/40*6.283;return[f.x+Math.cos(a)*2.1,f.z+Math.sin(a)*1.65];});torn(pts,'#a6ad7a','rgba(179,189,132,.25)');}
  for(let k=0;k<1700;k++){
    const p=TRAIL.pts[Math.floor(rnd()*TRAIL.pts.length)],x=p[0]+(rnd()-.5)*2.45,z=p[1]+(rnd()-.5)*2.45;
    if(TRAIL.dist(x,z)>1.36)continue;
    g.fillStyle=rnd()<.6?'#b8b49288':'#f4edce99';g.beginPath();g.ellipse(X(x),Z(z),(.025+rnd()*.04)*ppu,.03*ppu,rnd()*3,0,6.283);g.fill();
  }
  drifts((x,z)=>{g.save();g.translate(x,z);g.rotate(rnd()*6.283);g.fillStyle=rnd()<.6?'#b9bd86':'#637b59';g.beginPath();g.ellipse(0,0,3.2,1.3,0,0,6.283);g.fill();g.restore();},{n:900});
},{ppu:20,seed:739});

// A small library of original printed shapes is reused at varied scale and turn.
// All tree forms remain two genuinely thin slotted cards, not shaded solid cones.
const cache=new Map();
function put(kind,x,z,v=0,o={}){
  const k=kind+':'+v,cross=['pine','oak','birch'].includes(kind);
  if(!cache.has(k)){const [pts,paint]=Art[kind](v);cache.set(k,{pts,materials:H.printed(pts,paint,{cross,res:cross?.65:.95})});}
  const {pts,materials}=cache.get(k),h=H.popup(pts,null,{x,z,cross,materials,sway:reduced?0:cross?.2:.3,...o});
  h.group.name=kind+'-'+h.id;return h;
}
// Shorter foreground trees leave sight lines down the bends of the trail.
for(const t of TREES){
  let scale=t.scale;
  if(t.z>0&&t.z<4&&t.x>-11&&t.x<15)scale*=.42;
  if(t.z>-16&&t.z<-14&&Math.abs(t.x-2)<1)scale*=.36;
  if(t.z>-11&&t.z<-9&&Math.abs(t.x-8)<1)scale*=.66;
  put(t.kind,t.x,t.z,t.variant,{scale,solid:.35,res:.65});
}
for(const p of UNDERGROWTH)put(p.kind,p.x,p.z,p.variant,{scale:p.scale,yaw:p.yaw,solid:p.kind==='rock'?.65:0});

// Ferns and red caps gather in small families, with space around each discovery.
const random=P2.rng(319);
for(let k=0;k<23;k++){
  const cluster=[[-12,-6],[18,-12],[-18,-20],[3,3]][k%4],a=random()*6.283,d=random()*2.3;
  const x=cluster[0]+Math.cos(a)*d,z=cluster[1]+Math.sin(a)*d;
  if(TRAIL.dist(x,z)>2.15)put(k%3?'mushroom':'fern',x,z,k%4,{scale:.48+random()*.45});
}
put('mushroom',FINDS[0].x,FINDS[0].z,3,{scale:1.55,solid:.6});
put('mushroom',FINDS[0].x-1.45,FINDS[0].z+.8,0,{scale:.72});
put('mushroom',FINDS[0].x+.95,FINDS[0].z+.9,1,{scale:.55});
put('fern',FINDS[0].x-1.8,FINDS[0].z-.8,2,{scale:1.1});

const fox=put('fox',FINDS[1].x,FINDS[1].z,0,{scale:1.05,yaw:-.17,solid:.65,sway:0});
// A low back profile gives the animal a T construction without crossing its face.
const foxSide=Art.card(H,Art.ellipse(.28,.65,.67),Art.plain('#b96638'),'fox-profile');
foxSide.rotation.y=-Math.PI/2;foxSide.position.set(0,0,-.42);fox.pivot.children[0].add(foxSide);
const owlNode=new H.THREE.Group();
const [sp,st]=Art.stump(),stump=Art.card(H,sp,st,'owl-stump');owlNode.add(stump);
const stumpSide=Art.card(H,Art.rect(.9,1.9),Art.plain('#786448'),'stump-side');stumpSide.rotation.y=-Math.PI/2;stumpSide.position.z=-.55;owlNode.add(stumpSide);
const [op,ot]=Art.owl(),owl=Art.card(H,op,ot,'owl');owl.position.set(0,2.21,.06);owlNode.add(owl);
const owlSide=Art.card(H,Art.ellipse(.22,.65,.65),Art.plain('#7c6a4c'),'owl-profile');owlSide.position.set(0,2.35,-.3);owlSide.rotation.y=-Math.PI/2;owlNode.add(owlSide);
H.popup(null,null,{node:owlNode,height:4.5,x:FINDS[2].x,z:FINDS[2].z,yaw:-.14,solid:1,sight:false});
put('fern',17.8,-4.4,1,{scale:.9});put('rock',18,-7.4,1,{scale:.7});

const props=makeProps(H,reduced,fox);
put('fern',hollow.x-1.5,hollow.z+.5,1,{scale:.84});
put('flowers',hollow.x+1.1,hollow.z+.5,1,{scale:.74});
put('flowers',4,6,0,{scale:.83});
put('fern',3.35,5,1,{scale:1.2});
put('flowers',11.2,6.7,1,{scale:1});
put('flowers',6.98,-21.15,1,{scale:.75});

const model=explorer(H),hero=H.popup(null,null,{node:model,height:3.1,x:START[0],z:START[1],yaw:-.1,scale:1.16,level:true,sight:false});
H.setHero(hero,{stride:model.userData.stride,step:.81,surface:()=> 'grass'});
H.spots.mushrooms=[FINDS[0].x,FINDS[0].z];H.spots.fox=[FINDS[1].x,FINDS[1].z];H.spots.owl=[FINDS[2].x,FINDS[2].z];

const life=createLife({scene:H.scene,camera:H.camera,seed:932,heroHeight:3.6,box:{w:20,d:20,h:4},groundY:()=>0});
if(!reduced){
  life.flyers({count:7,colors:['#ece1a9','#d9b465','#d9dbb7'],size:.075,roam:.9,height:[.3,.8],anchors:[[-7,-7],[8,-16],[1,0]],day:1,night:0});
  life.flyers({count:23,colors:['#ffdc8c','#f0e7ad'],size:.022,roam:1.2,height:[.15,.65],anchors:[[-7,-7],[8,-16],[13,-5],[2,0]],cut:'leaf',glow:2.4,day:0,night:1});
  life.fallers({count:12,colors:['#bac890','#8ba375','#d7cf97'],size:[.09,.14],fall:[.12,.2],sway:.25,tumble:.5,land:7,wind:.15});
}
const dusk={key:'#d7c0b4',ki:1.12,dir:[-.8,.45,.5],fill:'#8aabe6',fi:.85,sky:'#849ee8',skyG:'#3c535a',si:.72,leak:'#3f5360',glow:1.2,lamp:4.5,post:{exposure:.84,tint:[.86,.98,1.16],saturation:1,haze:'#405c86',hazeStart:19,hazeEnd:58,hazeAmount:.55,vignette:.15,vignetteColor:'#173d38',shadowTint:'#214b49'}};
const pc=()=>window.__papercraft;
const bubble=$('bubble'),toggle=$('tour-toggle'),stick=$('stick'),knob=$('knob');
const voice=createNarration($('voice'),$('read-letter'));
const found=new Set(), nearby=new Set();
let unfolded=false,started=false,auto=false,paused=false,finished=false;
let next=0,waypoint=1,chat=null,elapsed=0,delay=0,night=0,nightGoal=0,manualLight=false;
let pointer=null,clock=0;
const distance=(x,z)=>Math.hypot(pc().heroPos.x-x,pc().heroPos.z-z);
const gap=i=>distance(...TOUR[i]);
const modal=()=> $('help-dialog').open||$('finish').open;
function lightMode(n){
  nightGoal=n;
  $('lighting').textContent=n?'暮色':'日光';
  $('lighting').setAttribute('aria-pressed',String(!!n));
}
function release(){
  pointer=null;knob.style.transform='';pc()?.steer(null);
}
function controls(){
  document.body.classList.toggle('playing',started);
  document.body.classList.toggle('speaking',!!chat);
  document.body.classList.toggle('touring',auto);
  $('welcome').inert=started;
  toggle.textContent=finished?'重看故事':paused?'继续故事':auto||chat?'暂停故事':started?'自动带路':'看故事';
  toggle.setAttribute('aria-pressed',String(auto&&!paused));
  $('guide-text').textContent=paused?'故事已暂停':finished?'沿小径自由散步':chat?
    '轻点气泡，读下一句':(auto?'下一站 · ':'去找')+stops[next].prop.name;
  $('guide').hidden=!started;
  voice.hold(paused||$('help-dialog').open||document.hidden);
  H.holdWalk=!!chat||paused||modal()||!unfolded;
  H.walkScale=auto?.49:.76;
}
function begin(){
  if(!unfolded)return;
  started=true;
  if(!next&&!chat&&distance(sign.x,sign.z)<3.65)openChat(stops[0]);
  controls();
}
function startTour(){
  if(finished){replay(true);return}
  if(!unfolded)return;
  if(!auto){
    release();
    const goal=stops[next].at;
    waypoint=TOUR.reduce((best,p,i)=>i>=1&&i<=goal&&gap(i)<gap(best)?i:best,goal);
    // At the fork the outgoing and returning paths meet. Rejoin the correct leg.
    if(next>0&&gap(stops[next-1].at)<1)waypoint=stops[next-1].at;
  }
  auto=true;paused=false;begin();
}
function pause(){
  paused=!paused;release();controls();
}
function manual(){
  auto=false;paused=false;if(!started)begin();else controls();
}
function showLine(){
  elapsed=0;
  const [name,words]=chat.lines[chat.i];
  voice.stop();
  chat.clip=recording(chat.lines[chat.i]);
  chat.spoken=false;
  voice.load(chat.clip);
  chat.duration=Math.max(seconds(words),(chat.clip?.[2]||0)+.62);
  setLine(name,words,chat.i,chat.lines.length);
}
function openChat(stop,aside=false){
  release();
  const {prop}=stop;
  chat={prop,i:0,aside,lines:aside?[[prop.name,stop.aside],['小禾',finished?'谢谢你陪我们走了这一程！':'我先去找'+stops[next].prop.name+'。']]:stop.lines};
  delay=reduced?0:.46;
  H.face=Math.sign(prop.x-pc().heroPos.x)*.48;
  if(!aside&&next===5&&!manualLight)lightMode(1);
  const stamp=FINDS.indexOf(prop);
  if(stamp>=0&&!aside){
    found.add(stamp);$('stamp-'+stamp).classList.add('found');$('count').textContent=found.size+' / 3';
  }
  controls();showLine();
}
function advance(){
  if(!chat||modal())return;
  if(paused){pause();return}
  if(++chat.i<chat.lines.length){showLine();return}
  const {aside,prop}=chat;
  voice.stop();chat=null;bubble.hidden=true;H.face=null;nearby.add(prop);
  if(!aside){
    waypoint=stops[next].at+1;
    next++;
    if(next===stops.length){
      auto=false;finished=true;$('finish').showModal();
      if(!voice.muted)voice.start(letter);
    }
  }
  controls();
}
function explore(){
  const stop=stops[next];
  if(auto){
    if(waypoint>stop.at||gap(stop.at)<.39){openChat(stop);return}
    if(gap(waypoint)<.4&&waypoint<stop.at)waypoint++;
    const [x,z]=TOUR[waypoint];pc().steer(x-pc().heroPos.x,z-pc().heroPos.z);
    return;
  }
  if(stop&&distance(stop.prop.x,stop.prop.z)<3.62){openChat(stop);return}
  for(const s of stops.slice(0,-1)){
    const d=distance(s.prop.x,s.prop.z);
    if(d>4.1)nearby.delete(s.prop);
    if(d<2.95&&!nearby.has(s.prop)){openChat(s,true);return}
  }
}
let autoplay=false;
function replay(play=false){
  autoplay=play;pc().restart();pc().resume();
}
H.onRestart(()=>{
  voice.stop();release();found.clear();nearby.clear();
  started=unfolded=auto=paused=finished=manualLight=false;
  clock=next=night=elapsed=delay=0;waypoint=1;chat=null;H.face=null;
  life.reset(H.target);life.setNight(0);lightMode(0);bubble.hidden=true;
  $('count').textContent='0 / 3';
  for(let i=0;i<3;i++)$('stamp-'+i).classList.remove('found');
  document.querySelectorAll('dialog').forEach(d=>d.close());
  $('tour').disabled=toggle.disabled=true;$('tour').textContent='森林正在展开…';
  props.update(0,-1,-1,0,0,false);controls();
});
H.cue(.15,()=>H.setOpen(true));
H.cue(4.8,()=>{
  unfolded=true;$('tour').disabled=toggle.disabled=false;$('tour').textContent='跟小禾出发';
  controls();if(autoplay){autoplay=false;startTour()}
});
H.onStep((time,dt)=>{
  if(!pc())return;
  if(!reduced)life.update(dt,H.target);
  if(Math.abs(night-nightGoal)>.001){
    night+=(nightGoal-night)*(1-Math.exp(-dt*1.5));H.mixMood('day',dusk,night);life.setNight(night);
  }
  if(!paused&&!modal()&&!document.hidden){
    clock+=dt;
    if(chat){
      delay-=dt;
      if(delay<=0){
        if(!chat.spoken){voice.start(chat.clip);chat.spoken=true;chat.wait=0}
        chat.wait+=dt;
        // Prefer the audio clock even if a heavy 3D frame runs late. If a file
        // cannot play, leave the on-screen text readable and continue silently.
        if(voice.busy&&chat.wait<chat.duration+10){
          elapsed=voice.time();
        }else{
          elapsed=Math.max(elapsed,voice.time())+dt;
          if(elapsed>=chat.duration)advance();
        }
      }
    }else if(unfolded&&started)explore();
  }
  const chapter=chat&&!chat.aside?next:next-1;
  const i=chat&&!chat.aside?chat.i:-1;
  props.update(clock,chapter,i,elapsed,night,unfolded);
  if(!reduced&&unfolded){
    owl.rotation.z=Math.sin(time*1.7)*(chat?.prop===FINDS[2]?.09:.025);
    fox.pivot.children[0].rotation.z=Math.sin(time*2)*(chat?.prop===FINDS[1]?.055:.012);
  }
});

// Frame the two speakers together, then project the actual speaker's position
// through that same camera. Drag and portrait resizing keep the tail attached.
const {Vector3,MathUtils}=H.THREE;
const aim=new Vector3(),goal=new Vector3(),anchor=new Vector3();
let zoom=0,dolly=0,reply=0;
H.allowDrag=true;
H.setCameraController((time,dt,{camera,view,frame,setFocus})=>{
  const p=hero.group.position,f=chat?.prop;
  const k=reduced||!dt?1:1-Math.exp(-dt*4.2);
  if(!dt){zoom=dolly=reply=0}
  reply+=((next===7&&chat&&!chat.aside&&chat.i>=2?1:0)-reply)*k;
  zoom+=((chat?1:0)-zoom)*k;
  dolly+=((started?1:0)-dolly)*k;
  const portrait=frame.aspect<.95;
  if(!started)goal.set(portrait?7.25:3.7,1.6,portrait?7.4:-.6);
  else if(f)goal.set((f.x+p.x)/2,2.84,(f.z+p.z)/2-1.35);
  else goal.set(p.x,1.7,p.z-2.8);
  goal.x-=reply*2.37;goal.z+=reply*2.18;
  aim.lerp(goal,dt?k:1);
  view.yaw+=(view.tyaw-view.yaw)*k;view.pitch+=(view.tpitch-view.pitch)*k;
  const yaw=MathUtils.degToRad(view.yaw+(reduced?0:Math.sin(time*.22)*1.4));
  const pitch=MathUtils.degToRad(view.pitch-7-zoom*9);
  const d=(portrait?41:45)-dolly*11-zoom*(portrait?6.8:12)+reply*(portrait?10:6);
  camera.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(d).add(aim);
  camera.lookAt(aim);camera.updateMatrixWorld();
  setFocus(aim.x,1.65,aim.z+1.65);
  if(!chat||delay>0)return;
  const name=chat.lines[chat.i][0];
  if(name==='小禾')anchor.set(p.x,3.94,p.z);
  else if(name==='点点'&&props.dot.visible){anchor.copy(props.dot.position);anchor.y+=next===3&&chat.i===0?1.95:1.08;}
  else if(name==='妈妈')anchor.copy(props.mother.position).y+=.95;
  else anchor.set(f.x,f.h+.24,f.z);
  anchor.project(camera);
  if(next===8&&!chat.aside){
    const topOfPair=goal.copy(props.mother.position);
    topOfPair.y+=1.05;
    anchor.y=Math.max(anchor.y,topOfPair.project(camera).y);
  }
  placeLine((1+anchor.x)*innerWidth/2,(1-anchor.y)*innerHeight/2,reduced);
});

// Unlock during a real gesture, before the first camera move.
for(const event of ['pointerdown','keydown','click']){
  addEventListener(event,voice.unlock,{capture:true});
}
document.addEventListener('visibilitychange',()=>{
  if($('finish').open){
    if(document.hidden&&$('read-letter').textContent==='暂停朗读'){
      voice.hold(true);$('read-letter').textContent='继续朗读';
    }
  }else controls();
});
$('finish').addEventListener('close',()=>voice.stop());
$('tour').onclick=startTour;
toggle.onclick=()=>auto||chat?pause():startTour();
bubble.onclick=advance;
$('lighting').onclick=()=>{manualLight=true;lightMode(1-nightGoal)};
$('replay').onclick=()=>replay();
$('help').onclick=()=>{release();$('help-dialog').showModal();controls()};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',controls));
$('keep-walking').onclick=()=>$('finish').close();
$('again').onclick=()=>replay(true);
addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||modal())return;
  if(e.code==='Space'&&chat&&document.activeElement!==toggle){
    e.preventDefault();if(!e.repeat)advance();return;
  }
  if(!['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))return;
  if(unfolded&&!chat)manual();
  if(!unfolded||chat){e.preventDefault();e.stopImmediatePropagation()}
},true);
const steer=e=>{
  const b=stick.getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dz=e.clientY-b.top-b.height/2,l=Math.hypot(dx,dz),k=Math.min(1,31/(l||1));
  knob.style.transform='translate('+dx*k+'px,'+dz*k+'px)';pc().steer(l<6?null:dx,dz);
};
stick.addEventListener('pointerdown',e=>{
  if(!unfolded||chat)return;manual();if(chat)return;
  pointer=e.pointerId;stick.setPointerCapture(pointer);steer(e);
});
stick.addEventListener('pointermove',e=>{if(pointer===e.pointerId)steer(e)});
stick.addEventListener('pointerup',release);stick.addEventListener('pointercancel',release);
addEventListener('blur',release);
H.start();
H.mixMood('day',dusk,0);
$('loading').hidden=true;controls();
window.__forest={finds:FINDS,stops,startTour,get collected(){return [...found]},get tour(){return auto},get waypoint(){return waypoint},get chapter(){return next},get line(){return chat?.i}};
