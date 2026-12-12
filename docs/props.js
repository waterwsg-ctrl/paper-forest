import * as A from './art.js';
import {lamps,sign,hollow} from './story.js';

const {C,rect,ellipse,ell,poly,plain,card} = A;

// The same rhythm appears in the lamps, the distant reply and the last embrace.
function pulse(t) {
  if(t<0)return 0;
  t%=3.65;
  return Math.max(...[[0,.39],[.69,1.08],[1.4,2.96]].map(([a,b])=>
    Math.max(0,Math.min(1,(t-a)*9,(b-t)*9))));
}
export function makeProps(H,reduced,fox) {
  const T=H.THREE;
  const board=H.popup([[-.16,0],[.16,0],[.16,1.35],[1.55,1.35],[1.92,1.99],[1.55,2.65],[.16,2.65],[.16,3.1],[-.16,3.1],[-.16,2.65],[-1.55,2.65],[-1.55,1.35],[-.16,1.35]],P=>{
    P.fill('#866648'); P.felt(.5);
    P.layer([[-1.53,1.39],[1.51,1.39],[1.88,2],[1.51,2.61],[-1.53,2.61]],'#c9955a',{depth:.7});
    P.draw(g=>{
      g.strokeStyle='#885934';g.lineWidth=.045;
      for(let i=0;i<6;i++){g.beginPath();g.moveTo(-1.5,1.46+i*.21);g.quadraticCurveTo(.3,1.38+i*.21,1.51,1.51+i*.21);g.stroke()}
      g.strokeStyle=C.cream;g.lineWidth=.12;g.beginPath();g.moveTo(.62,2);g.lineTo(1.5,2);g.moveTo(1.2,2.33);g.lineTo(1.5,2);g.lineTo(1.2,1.67);g.stroke();
    });
  },{...sign,yaw:.13,solid:.45});
  const letter=card(H,rect(1.83,1.2),P=>{
    P.fill('#fff4ce'); P.felt(.45);
    P.draw(g=>{
      g.strokeStyle='#b78459';g.lineWidth=.045;g.beginPath();g.moveTo(-.92,0);g.lineTo(0,.79);g.lineTo(.92,0);g.stroke();
      g.fillStyle='#f0d6a3';poly(g,[[-.93,1.19],[0,.41],[.93,1.19]]);
      g.fillStyle=C.red;ell(g,0,.55,.22,.22);g.fillStyle='#fff0b1';A.leaf(g,0,.55,.12,.32,-.7);
    });
  },'letter');
  letter.position.set(-.56,1.58,.13);letter.rotation.z=-.13;board.pivot.add(letter);

  const [wood,paint]=A.stump();
  const log=H.popup(wood,paint,{...hollow,scale:1.45,solid:.75,yaw:.09});
  const hole=card(H,ellipse(.87,1.03),P=>{
    P.fill('#573e30');P.layer(ellipse(.72,.9,1),'#342f25',{depth:.6});
  },'hollow');
  hole.position.set(0,.22,.18);log.pivot.add(hole);
  const texture=document.createElement('canvas');texture.width=texture.height=128;
  const g=texture.getContext('2d'),grad=g.createRadialGradient(64,64,0,64,64,64);
  for(const [r,c] of [[0,1],[.14,.79],[.34,.37],[.72,.08],[1,0]])grad.addColorStop(r,'rgba(255,221,98,'+c+')');
  g.fillStyle=grad;g.fillRect(0,0,128,128);
  const halo=new T.CanvasTexture(texture);
  function light(parent,x,y,z,size) {
    const s=new T.Sprite(new T.SpriteMaterial({map:halo,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));
    s.scale.set(size,size,1);s.position.set(x,y,z);parent.add(s);return s;
  }
  const lanterns=lamps.map(({x,z},i)=>{
    const roof=['#426951','#b65a39','#37645d'][i];
    const lamp=H.popup([[-.12,0],[.12,0],[.12,1.9],[.67,1.9],[.82,3.07],[1.04,3.07],[.22,3.7],[0,4],[-.22,3.7],[-1.04,3.07],[-.82,3.07],[-.67,1.9],[-.12,1.9]],P=>{
      P.fill('#594833');P.felt(.6);
      P.layer([[-.55,2.04],[.55,2.04],[.65,3],[-.65,3]],'#e5ac50',{depth:.5});
      P.layer([[-1.04,3.09],[0,3.92],[1.04,3.09]],roof,{depth:.7});
      P.draw(g=>{g.fillStyle='#ffebac';poly(g,[[0,2.13],[-.29,2.52],[0,2.94],[.29,2.52]]);g.fillStyle=C.gold;ell(g,0,3.66,.12,.12);});
      P.glow(g=>{g.fillStyle='#ffe786';g.fillRect(-.53,2.06,1.06,.9)},{strength:1});
    },{x,z,yaw:0,solid:.3});
    H.lamp(x,2.55,z+.35,.68,8);
    const glow=light(lamp.pivot,0,2.55,.28,6.3);
    return power=>{
      glow.material.opacity=power*.84;
      if(H.lampLights[i])H.lampLights[i].intensity=power*7;
      lamp.pivot.traverse(o=>o.userData.setGlow?.(power*1.7));
    };
  });
  function firefly(scale) {
    const body=new T.Group();body.scale.setScalar(scale);H.scene.add(body);
    const bulb=card(H,ellipse(.37,.45,0),plain('#ffe363'),'spark');
    const head=card(H,ellipse(.34,.31,0),P=>{
      P.fill('#4b4833');P.draw(g=>{g.fillStyle='#fff7d1';for(const x of [-.13,.13])ell(g,x,.03,.048,.07)});
    },'eyes');head.position.set(0,.46,.08);body.add(bulb,head);
    const wings=[-1,1].map(side=>{
      const pivot=new T.Group(),wing=card(H,ellipse(.25,.53,.5),P=>{
        P.fill('#fff8d6');P.layer(ellipse(.16,.41,.51),'#cedeb7',{depth:.4});
      },'wing');wing.rotation.z=-side*1.02;pivot.position.set(side*.12,.1,-.1);pivot.add(wing);body.add(pivot);return pivot;
    });
    const glow=light(body,0,-.05,.19,3.45);
    return {body,pose(t,power){
      body.rotation.x=-.34; body.rotation.z=reduced?0:Math.sin(t*3)*.1;
      wings.forEach((w,i)=>w.rotation.y=reduced?0:Math.sin(t*19)*.65*(i?1:-1));
      glow.material.opacity=.24+.74*power;
    }};
  }
  const dot=firefly(.81),mother=firefly(1.06);
  const pollen=light(fox.pivot,1.93,1.58,.15,1.45);
  const spark=light(board.pivot,-.55,2.2,.36,4);
  const dust=Array.from({length:21},(_,i)=>light(H.scene,0,0,0,.56+(i%4)*.15));
  const point=new T.Vector3();
  return {dot:dot.body,mother:mother.body,update(t,chapter,line,elapsed,night,ready){
    const active=ready && chapter>=3;
    const home=chapter>=8;
    const answering=chapter===7&&(line>=2||line===-1);
    dot.body.visible=active; mother.body.visible=home||answering;
    const {x,z}=H.hero.group.position;
    const flying=chapter>3 || (chapter===3&&line!==0);
    if(!flying)point.set(hollow.x,1.6,hollow.z+.55);
    else if(home){
      const rise=line===0?0:reduced?1:line===1?Math.min(1,elapsed/1.2):1;
      point.set(6.9,3.21+.94*rise,5.55);
      if(line===1&&!reduced)point.y+=.4*Math.sin(rise*Math.PI);
    }
    else point.set(x+(chapter===3?-1.35:1.32),3.59,z+.35);
    const bob=reduced?0:Math.sin(t*3.6)*.14;
    point.y+=bob;
    if(!flying||reduced)dot.body.position.copy(point);
    else dot.body.position.lerp(point,.155);
    mother.body.position.set(5.04,4.64-bob,5.34);
    if(home&&line!==0){
      const approach=line===1&&!reduced?Math.min(1,elapsed):1;
      mother.body.position.x+=.19*approach;mother.body.position.y-=.59*approach;
    }
    const calling=chapter===5&&line>=1&&line<=2||chapter===7&&line===1||chapter===8&&line===5;
    // Onsets of the three spoken syllables in each recorded signal.
    const beats=chapter===5?(line===1?[0,.90,1.70]:[1.50,2.55,3.45]):
      chapter===7?[2.20,3.05,3.90]:[1.15,2.15,3.05];
    const flash=(start,length)=>Math.max(0,Math.min(1,(elapsed-start)*12,(start+length-elapsed)*9));
    const rhythm=reduced?.85:Math.max(flash(beats[0],.45),flash(beats[1],.45),flash(beats[2],1.16));
    dot.pose(t,calling?rhythm:.58+.24*bob);
    const reply=line===2?pulse(Math.min(1.15,elapsed)):line===3?.02:1;
    mother.pose(t+2,answering&&!reduced?reply:.88);
    pollen.material.opacity=chapter===4&&line<2?.74+bob:0;
    spark.material.opacity=chapter===0&&ready?.35+bob:0;
    lanterns.forEach((set,i)=>{
      const relay=chapter===7&&line>=0&&line<=1;
      const single=chapter===5&&i===1&&calling;
      const signal=relay&&line===0&&!reduced?pulse(Math.min(3.4,elapsed-i*.45)):rhythm;
      set((relay||single)?.08+signal*.92:night*.58+.05);
    });
    dust.forEach((s,i)=>{
      s.visible=home&&ready;
      if(!s.visible)return;
      const a=i*2.4+(reduced?0:t*.21),r=2.2+i*.21;
      s.position.set(6.5+r*Math.cos(a),1.3+(i%7)*.6+bob,5.2+r*.7*Math.sin(a));
      s.material.opacity=.68+(reduced?0:Math.sin(t*2+i)*.26);
    });
  }};
}
