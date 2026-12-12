import { rng, pathLine } from './lib/paperkit-2d.js';

export const START = [8, 6];
export const WALK_AREA = {x0:-22,x1:23,z0:-29,z1:10};
export const TRAIL = pathLine([[8,12],[8,6],[7,1],[3,-3],[-4,-5],[-9,-10],[-7,-17],[2,-20],[9,-16],[14,-10],[12,-5],[9,1],[8,6]]);
export const FINDS = [
  {x:-8.8,z:-6.9,h:3.25,name:'红伞蘑菇'},
  {x:5.85,z:-21.6,h:3.05,name:'小狐狸'},
  {x:16.2,z:-6.25,h:4.5,name:'猫头鹰婆婆'}
];
// The route uses the same sampled centreline as the printed path.
export const TOUR = TRAIL.pts.filter((p,i)=>i>8 && i%3===0);
export const DIST = (a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const TREES=[];
const r=rng(147), clear=(x,z)=>TRAIL.dist(x,z)>3.65 && FINDS.every(f=>Math.hypot(f.x-x,f.z-z)>4.1);
for(let row=-39;row<=17;row+=5.8) for(let col=-39;col<=39;col+=5.8){
  const x=col+(r()-.5)*3.1,z=row+(r()-.5)*3.1;
  if(!clear(x,z))continue;
  // Small edge trees in front leave the traveller and trail visible.
  const foreground=z>4 && Math.abs(x)<17;
  if(foreground && Math.abs(x)<11)continue;
  TREES.push({x,z,kind:r()<.53?'pine':r()<.6?'oak':'birch',variant:Math.floor(r()*6),scale:foreground?.68+r()*.17:.84+r()*.35});
}
export const UNDERGROWTH=[];
const f=rng(418);
for(let i=0;i<98;i++){
  const anchor=TREES[Math.floor(f()*TREES.length)],a=f()*6.283,d=1.5+f()*1.9;
  const x=anchor.x+Math.cos(a)*d,z=anchor.z+Math.sin(a)*d;
  if(TRAIL.dist(x,z)<1.85||FINDS.some(v=>Math.hypot(x-v.x,z-v.z)<1.5))continue;
  UNDERGROWTH.push({x,z,kind:['fern','bush','mushroom','rock','flowers'][Math.floor(f()*5)],variant:Math.floor(f()*4),scale:.55+f()*.65,yaw:(f()-.5)*.7});
}
