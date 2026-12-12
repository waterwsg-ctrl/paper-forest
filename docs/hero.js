import {card,plain,rect,ellipse,C,poly,ell} from './art.js';

export function explorer(H){
  const {Group}=H.THREE,root=new Group(),body=new Group();root.add(body);
  const add=(parent,pts,paint,name,x=0,y=0,z=0,ry=0)=>{const m=card(H,pts,paint,name);m.position.set(x,y,z);m.rotation.y=ry;parent.add(m);return m;};
  const jacket=P=>{
    P.fill('#d5ae56');P.felt(.4);P.layer([[-.31,.12],[.3,.12],[.32,.88],[-.25,.9]],'#e9c66c',{depth:.5});
    P.draw(g=>{g.strokeStyle='#a98643';g.lineWidth=.025;g.beginPath();g.moveTo(0,.05);g.lineTo(0,.95);g.stroke();g.fillStyle='#aa8540';for(let i=0;i<3;i++)ell(g,.06,.3+i*.2,.018,.018);g.strokeRect(-.25,.23,.16,.18);});
  };
  // Front plane, profile behind it: the face has no crossing card.
  add(body,[[-.38,0],[.38,0],[.34,.83],[.22,1.06],[-.24,1.06],[-.35,.83]],jacket,'coat-front',0,.91,0);
  add(body,rect(.35,.9),plain('#c19b49'),'coat-profile',0,.99,-.29,-Math.PI/2);
  add(body,rect(.6,.72),P=>{P.fill('#68856c');P.layer(rect(.48,.24,.36),'#8d9f78',{depth:.45});P.draw(g=>{g.fillStyle=C.gold;g.fillRect(-.05,.4,.1,.1);});},'backpack',0,1.08,-.65);
  add(body,rect(.22,.65),plain('#56765f'),'backpack-profile',0,1.1,-.82,-Math.PI/2);
  add(body,ellipse(.45,.43,.43),plain('#dcb75d'),'hood',0,2.17,-.015);
  add(body,ellipse(.32,.35,.35),P=>{P.fill('#ecd5ae');P.layer(g=>{g.fillStyle='#d8a989';ell(g,-.21,.26,.07,.04);ell(g,.21,.26,.07,.04);},'#d8a989',{depth:.2});P.draw(g=>{g.fillStyle='#34483c';ell(g,-.105,.39,.028,.04);ell(g,.105,.39,.028,.04);g.strokeStyle='#ac7955';g.lineWidth=.016;g.beginPath();g.moveTo(-.05,.2);g.quadraticCurveTo(0,.16,.05,.2);g.stroke();});},'face',0,2.11,.12);
  add(body,rect(.24,.46),plain('#d9bb8b'),'head-profile',0,2.2,-.18,-Math.PI/2);
  add(body,[[-.44,0],[.44,0],[.4,.19],[.14,.31],[-.16,.32],[-.4,.18]],P=>{P.fill('#d8b35c');P.layer([[-.43,.01],[.43,.01],[.39,.11],[-.4,.12]],'#efd080',{depth:.5});},'hood-crown',0,2.82,.08);
  add(body,rect(.29,.22),plain('#c4a050'),'hood-crown-profile',0,2.9,-.21,-Math.PI/2);
  add(body,[[-.36,.04],[.33,0],[.3,.16],[-.3,.2]],plain(C.red),'scarf-wrap',0,1.99,.22);
  add(body,[[0,0],[.18,.04],[.16,.65],[-.04,.59]],P=>{P.fill('#b84c36');P.layer(rect(.18,.065,.08),'#df9a64',{depth:.3});},'scarf-tail',.19,1.35,.15);
  const legs=[],arms=[];
  for(const side of [-1,1]){
    const leg=new Group();leg.position.set(side*.21,.96,-.14);body.add(leg);legs.push(leg);
    add(leg,rect(.22,.87,-.87),P=>{P.fill('#475d55');P.layer(rect(.22,.2,-.87),'#70563f',{depth:.4});},'leg-'+side,0,0,0);
    add(leg,[[-.12,-.87],[.16,-.87],[.12,-.68],[.06,-.05],[-.1,-.05]],plain('#3d5148'),'leg-profile-'+side,0,0,-.22,-Math.PI/2);
    const arm=new Group();arm.position.set(side*.405,1.87,-.092);body.add(arm);arms.push(arm);
    add(arm,rect(.19,.73,-.73),P=>{P.fill('#d7b05b');P.layer(rect(.19,.14,-.73),'#e6cba1',{depth:.3});},'arm-'+side);
    add(arm,rect(.19,.63,-.66),plain('#c3a050'),'arm-profile-'+side,0,0,-.17,-Math.PI/2);
  }
  root.userData.stride=(walked,gait)=>{
    const s=Math.sin(walked*3.9)*gait;
    legs[0].rotation.x=s*.42;legs[1].rotation.x=-s*.42;
    arms[0].rotation.x=-s*.32;arms[1].rotation.x=s*.32;
    body.position.y=Math.abs(Math.sin(walked*3.9))*gait*.035;
  };
  return root;
}
