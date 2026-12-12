import * as P2 from './lib/paperkit-2d.js';
import { makeCard } from './lib/paperkit-3d.js';

export const C={ground:'#929e72',moss:'#73875b',mossLight:'#b3bd84',path:'#dfd6b4',pine:'#385f50',pineLight:'#70916a',leaf:'#839c63',leafLight:'#c4ce90',bark:'#dcd8bb',wood:'#846a49',ink:'#314c3d',red:'#c7583f',cream:'#f3e9ce',gold:'#d5ad55'};
const D=P2.draw2, poly=D.poly, ell=D.ell;
export const ellipse=(rx,ry,y=ry,n=40)=>Array.from({length:n},(_,i)=>[Math.cos(i/n*6.283)*rx,y+Math.sin(i/n*6.283)*ry]);
export const rect=(w,h,y=0)=>[[-w/2,y],[w/2,y],[w/2,y+h],[-w/2,y+h]];
const brush=(P,col)=>{P.fill(col);P.felt(.35);P.innerShade(P2.shade(col,-.45),{alpha:.22,blurPx:6});};
const veins=(g,x,y,s,angle=0,col=C.ink)=>{g.save();g.translate(x,y);g.rotate(angle);g.strokeStyle=col;g.lineWidth=.035*s;g.beginPath();g.moveTo(0,-s*.33);g.lineTo(0,s*.32);for(let k=-2;k<=2;k++){const yy=k*s*.1;g.moveTo(0,yy);g.lineTo(s*.18,yy+s*.13);g.moveTo(0,yy);g.lineTo(-s*.18,yy+s*.13);}g.stroke();g.restore();};
const leaf=(g,x,y,w,h,a=0)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,-h/2);g.bezierCurveTo(-w,-h*.12,-w*.4,h*.35,0,h/2);g.bezierCurveTo(w*.4,h*.35,w,-h*.12,0,-h/2);g.fill();g.restore();};

export function pine(v=0){
  const h=8.1+v*.24,w=4.4+(v%3)*.25,top=h*.97,pts=[[-.21,0],[.21,0],[.24,.95]];
  for(let k=0;k<5;k++){const y=1.05+k*(h-1.2)/5,half=w/2*(1-k*.175);pts.push([half,y],[half*.62,y+.44],[half*.76,y+.68]);}
  pts.push([.12,top],[0,h],[-.12,top]);
  for(let k=4;k>=0;k--){const y=1.05+k*(h-1.2)/5,half=w/2*(1-k*.175);pts.push([-half*.76,y+.68],[-half*.62,y+.44],[-half,y]);}pts.push([-.24,.95]);
  const base=P2.mix(C.pine,C.pineLight,(v%3)*.12);
  return [pts,P=>{
    brush(P,base);P.layer(rect(.43,h*.5),C.wood,{depth:.55});
    for(let k=0;k<5;k++){
      const y=1.05+k*(h-1.2)/5,half=w/2*(1-k*.175),yy=y+1.72;
      P.layer([[0,Math.min(h,yy)],[half*.83,y+.38],[half,y],[-half,y],[-half*.83,y+.38]],P2.mix(base,C.pineLight,.12+k*.08),{depth:1.1,rim:.6});
    }
    P.draw(g=>{g.strokeStyle=P2.rgba(C.cream,.28);g.lineWidth=.045;for(let k=0;k<19;k++){const y=1.5+(k%5)*1.23,x=((k*17)%13/13-.5)*(w*(1-y/h))*.85;g.beginPath();g.moveTo(x-.13,y);g.lineTo(x,y+.17);g.lineTo(x+.14,y);g.stroke();}});
  }];
}

export function oak(v=0){
  const w=5.5+(v%3)*.35,h=6.6+v*.22;
  const pts=[[-.24,0],[.24,0],[.3,1.8]];
  const gap=Math.asin(.32/(w*.5));
  for(let i=0;i<=48;i++){const a=-Math.PI/2+gap+i/48*(Math.PI*2-gap*2), rr=1+.075*Math.sin(a*7+v)*Math.cos(a)**2;pts.push([Math.cos(a)*w*.5*rr,(h+1.8)/2+Math.sin(a)*(h-1.8)/2*rr]);}pts.push([-.3,1.8]);
  const col=P2.mix(C.leaf,C.pineLight,(v%3)*.17);
  return [pts,P=>{
    brush(P,col);P.layer(g=>{g.fillStyle=C.wood;poly(g,[[-.22,0],[.22,0],[.14,h*.64],[-.1,h*.7]]);poly(g,[[0,2.4],[1.9,4.6],[1.5,4.5],[-.1,3]]);poly(g,[[0,3.3],[-1.7,4.9],[-1.75,4.65],[0,2.8]]);},C.wood,{depth:.6});
    const r=P2.rng(84+v);
    P.layer(g=>{for(let k=0;k<22;k++){g.fillStyle=[C.leafLight,P2.shade(col,.12),P2.shade(col,-.11)][k%3];const a=r()*6.283,rr=Math.sqrt(r())*.83;leaf(g,Math.cos(a)*w*.45*rr,(h+2)/2+Math.sin(a)*(h-2)*.39*rr,.35+r()*.2,.75+r()*.45,(r()-.5)*2);}},col,{depth:.75,lip:.7});
    P.draw(g=>{for(let k=0;k<7;k++)veins(g,(k%3-1)*.8,3.1+Math.floor(k/3)*1.3,.65,(k%2?.4:-.4),P2.rgba(C.ink,.45));});
  }];
}

export function birch(v=0){
  const h=8.4+v*.2;
  const pts=P2.fromDrawing(g=>{g.fillStyle='#000';poly(g,[[-.22,0],[.27,0],[.14,h],[-.06,h]]);poly(g,[[0,3.3],[-1.6,5.7],[-1.5,6],[-.05,4.6]]);poly(g,[[0,5],[1.6,7],[1.5,7.25],[0,6.3]]);ell(g,-1.35,6.3,1.45,1.8);ell(g,1.2,7.4,1.3,1.4);ell(g,.1,h-.4,1.2,1.1);},{w:6,h:h+1,name:'birch'});
  return [pts,P=>{
    brush(P,P2.mix(C.pineLight,C.leafLight,.45));
    P.layer(g=>{g.fillStyle=C.bark;poly(g,[[-.22,0],[.27,0],[.14,h],[-.06,h]]);poly(g,[[0,3.3],[-1.6,5.7],[-1.5,6],[-.05,4.6]]);poly(g,[[0,5],[1.6,7],[1.5,7.25],[0,6.3]]);},C.bark,{depth:.7});
    P.draw(g=>{g.fillStyle=C.ink;for(let k=0;k<13;k++)g.fillRect(k%2?-.18:-.03,.5+k*.56,.13+(k%3)*.035,.055);});
    P.layer(g=>{for(let k=0;k<15;k++){g.fillStyle=k%2?C.leafLight:'#91ab78';let a=k*2.4;leaf(g,Math.cos(a)*(1.5+(k%3)*.2),6.5+Math.sin(a)*1.2,.25,.75,a*.2);}},C.leafLight,{depth:.55});
  }];
}

export function bush(v=0){
  const r=P2.rng(77+v),w=3.4+v*.16,h=1.7;
  return [P2.shape.mound(r,{w,h,lobes:7,depth:.15}),P=>{
    brush(P,P2.mix(C.pine,C.moss,v*.1));
    P.layer(g=>{for(let i=0;i<14;i++){g.fillStyle=i%3===0?C.leafLight:C.leaf;leaf(g,(r()-.5)*w*.86,.35+r()*1.12,.23,.65,(r()-.5)*2);}},C.leaf,{depth:.65});
    if(v%2===0)P.layer(g=>{g.fillStyle=C.red;for(let k=0;k<8;k++)ell(g,(r()-.5)*w*.7,.6+r()*.8,.065,.065);},C.red,{depth:.5});
  }];
}

export function fern(v=0){
  const draw=(g,ink=c=>c)=>{g.fillStyle=ink(C.moss);ell(g,0,.1,.55,.1);for(let k=-2;k<=2;k++){
    g.save();g.translate(k*.13,0);g.rotate(k*-.35);let h=2.4-Math.abs(k)*.26+v*.06;
    g.fillStyle=ink(C.moss);poly(g,[[-.04,0],[.04,0],[.01,h],[-.01,h]]);
    for(let i=1;i<7;i++){let y=i*h/7,w=.43*(1-i/8);g.fillStyle=ink(i%2?C.leafLight:C.leaf);leaf(g,-w*.56,y,w*.42,w*1.8,.85);leaf(g,w*.56,y,w*.42,w*1.8,-.85);}g.restore();}};
  return P2.drawnPiece(draw,{w:4.5,h:3,res:50,name:'fern',layered:true,layer:{depth:.5}});
}

export function mushroom(v=0){
  const h=1.65+v*.17,w=1.9+v*.14;
  const pts=P2.fromDrawing(g=>{g.fillStyle='#000';poly(g,[[-.2,0],[.23,0],[.13,h*.65],[-.1,h*.65]]);g.beginPath();g.moveTo(-w/2,h*.54);g.bezierCurveTo(-w*.43,h*1.1,w*.39,h*1.1,w/2,h*.54);g.closePath();g.fill();},{w:w+.1,h:h+.1,name:'mushroom'});
  return [pts,P=>{
    brush(P,C.cream);P.layer(g=>{g.fillStyle=P2.mix(C.red,'#a63c31',v*.08);g.fillRect(-w,h*.55,w*2,h);},C.red,{depth:.75,rim:.5});
    P.draw(g=>{g.strokeStyle='#bd9b72';g.lineWidth=.025;for(let k=-4;k<=4;k++){g.beginPath();g.moveTo(0,h*.45);g.lineTo(k*w*.1,h*.56);g.stroke();}});
    P.layer(g=>{g.fillStyle=C.cream;for(const[x,y,rr]of[[-.24,.73,.07],[.17,.83,.085],[.35,.65,.06],[-.37,.62,.045],[0,.6,.05]])ell(g,x*w,y*h,rr*w,rr*w*.65);},C.cream,{depth:.45});
  }];
}

export function rock(v=0){
  const w=2.5+v*.2,h=1.6+v*.1;
  return [[[-w/2,0],[w/2,0],[w*.44,h*.64],[w*.12,h],[-w*.31,h*.86],[-w*.52,h*.3]],P=>{
    brush(P,'#8f9a8c');P.layer([[-w/2,0],[w*.05,h*.8],[-w*.31,h*.86],[-w*.52,h*.3]],'#bcc4a8',{depth:.5});
    P.layer([[w*.05,h*.8],[w*.12,h],[w*.44,h*.64],[w/2,0],[w*.18,0]],'#708477',{depth:.5});
    P.layer(g=>{g.fillStyle=C.moss;ell(g,-.3,.16,w*.38,.25);},C.moss,{depth:.5});
  }];
}

export function flowers(v=0){
  const dr=(g,ink=c=>c)=>{g.fillStyle=ink(C.moss);ell(g,0,.1,1.06,.1);for(let k=0;k<5;k++){let x=(k-2)*.37,y=.8+(k%3)*.24;g.fillStyle=ink(C.moss);poly(g,[[x-.035,0],[x+.035,0],[x+.02,y],[x-.02,y]]);leaf(g,x+.1,y*.4,.15,.38,-.7);g.fillStyle=ink(v%2?'#e2c977':C.cream);for(let q=0;q<5;q++)ell(g,x+Math.cos(q*1.256)*.12,y+Math.sin(q*1.256)*.12,.11,.1);g.fillStyle=ink(C.gold);ell(g,x,y,.07,.07);}};
  return P2.drawnPiece(dr,{w:2.6,h:1.7,name:'forest-flowers',layered:true,layer:{depth:.3}});
}

export function stump(){
  return [[[-1.1,0],[1.1,0],[.9,.35],[.83,2.1],[.45,2.3],[-.7,2.18],[-.85,.35]],P=>{
    brush(P,C.wood);P.layer(g=>{g.fillStyle='#d3b883';ell(g,0,2.1,.84,.19);},C.cream,{depth:.65});
    P.draw(g=>{g.strokeStyle='#594f38';g.lineWidth=.04;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*.22,.1);g.bezierCurveTo(i*.2+.13,.6,i*.2-.1,1.2,i*.22,1.95);g.stroke();}for(let rr=.16;rr<.8;rr+=.17){g.beginPath();g.ellipse(0,2.12,rr,rr*.19,0,0,6.283);g.stroke();}});
    P.layer(g=>{g.fillStyle=C.moss;ell(g,-.55,.1,.55,.22);},C.moss,{depth:.6});
  }];
}

export function fox(){
  const dr=(g,ink=c=>c)=>{
    g.fillStyle=ink('#b45632');g.beginPath();g.moveTo(.5,.3);g.bezierCurveTo(2.5,.2,2.4,1.4,1.8,1.7);g.bezierCurveTo(1.8,.9,.9,1,.5,.3);g.fill();
    g.fillStyle=ink(C.cream);poly(g,[[1.67,1.11],[1.8,1.7],[2.09,1.35],[1.96,.99]]);
    g.fillStyle=ink('#cd7842');ell(g,0,.83,.66,.8);poly(g,[[-.35,.7],[-.3,0],[-.58,0],[-.56,.5]]);poly(g,[[.15,.6],[.24,0],[.48,0],[.43,.7]]);
    poly(g,[[-.72,1.68],[-.68,2.65],[-.2,2.3],[.23,2.3],[.68,2.65],[.7,1.68],[0,1.2]]);
    g.fillStyle=ink('#543e2e');poly(g,[[-.58,2.45],[-.55,1.97],[-.3,2.25]]);poly(g,[[.58,2.45],[.55,1.97],[.3,2.25]]);
    g.fillStyle=ink(C.cream);poly(g,[[-.69,1.9],[0,1.55],[.69,1.9],[.38,1.43],[0,1.2],[-.38,1.43]]);ell(g,0,.75,.26,.5);
    g.fillStyle=ink(C.ink,'print');ell(g,-.34,1.91,.055,.075);ell(g,.34,1.91,.055,.075);poly(g,[[-.1,1.56],[.1,1.56],[0,1.43]]);
  };
  return P2.drawnPiece(dr,{w:5,h:2.8,res:72,name:'fox',layered:true,layer:{depth:.55}});
}

export function owl(){
  const dr=(g,ink=c=>c)=>{
    g.fillStyle=ink('#806b4c');ell(g,0,1,.78,.93);poly(g,[[-.7,1.25],[-.76,2.16],[-.3,1.84],[.3,1.84],[.76,2.16],[.7,1.25]]);
    g.fillStyle=ink('#b39d6f');ell(g,-.55,.75,.23,.65,-.2);ell(g,.55,.75,.23,.65,.2);
    g.fillStyle=ink(C.cream);ell(g,-.31,1.45,.35,.39);ell(g,.31,1.45,.35,.39);
    g.fillStyle=ink(C.ink,'print');ell(g,-.3,1.46,.13,.17);ell(g,.3,1.46,.13,.17);
    g.fillStyle=ink(C.gold);poly(g,[[-.11,1.24],[.11,1.24],[0,1.06]]);
    g.fillStyle=ink('#e7d6a6');for(let k=0;k<7;k++)poly(g,[[(k%3-1)*.2-.06,.65-Math.floor(k/3)*.17],[(k%3-1)*.2+.06,.65-Math.floor(k/3)*.17],[(k%3-1)*.2,.57-Math.floor(k/3)*.17]]);
  };
  return P2.drawnPiece(dr,{w:1.7,h:2.3,res:72,name:'owl',layered:true,layer:{depth:.5}});
}

export function card(H,pts,paint,name,opts={}){
  const c=makeCard(pts,{...H.cardOpts(0,0,1,null,1.1),thickness:.055,edgeWidth:.025,back:'mirror',paint,...opts});c.name=name;return c;
}
export const plain=col=>P=>brush(P,col);
export {leaf,veins,poly,ell};
