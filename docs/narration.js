import {clips} from './clips.js';

export const letter=clips.at(-1);
const lookup=new Map(clips.map(c=>[c[0]+'\n'+c[1],c]));
export function recording([name,text]){
  return lookup.get(name+'\n'+text);
}

// Only one line can own the output. Decoding a skipped line never starts it.
export function createNarration(button,letterButton){
  const bank=new Map();
  let ctx,gain,active,muted=false,paused=false;
  function unlock(){
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)return;
    if(!ctx){
      ctx=new AC();
      gain=ctx.createGain();
      gain.gain.value=muted?0:1;
      gain.connect(ctx.destination);
    }
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
    if(!active)load(clips[0]);
  }
  function load(clip){
    if(!clip||!ctx)return;
    const file=clip[3];
    if(!bank.has(file)){
      const url=window.forestAudio?.[file]||'./voice/'+file;
      const work=fetch(url,{signal:AbortSignal.timeout(10000)})
        .then(response=>{
          if(!response.ok)throw Error(file);
          return response.arrayBuffer();
        }).then(bytes=>ctx.decodeAudioData(bytes))
        .catch(()=>{bank.delete(file);return null});
      bank.set(file,work);
      // Keep nearby lines in memory, not the entire decoded soundtrack.
      if(bank.size>6)bank.delete(bank.keys().next().value);
    }
    return bank.get(file);
  }
  function time(){
    if(!active)return 0;
    return active.offset+(active.node?Math.max(0,ctx.currentTime-active.started):0);
  }
  function detach(){
    if(!active?.node)return;
    active.offset=time();
    active.node.onended=null;
    active.node.stop();
    active.node.disconnect();
    active.node=null;
  }
  function stop(){
    detach();active=null;
    letterButton.textContent='重听回信';
  }
  function play(){
    if(paused||!active?.buffer||active.node||active.done)return;
    const line=active;
    if(line.offset>=line.buffer.duration){line.done=true;return}
    const node=ctx.createBufferSource();
    node.buffer=line.buffer;node.connect(gain);
    line.started=ctx.currentTime;line.node=node;
    node.onended=()=>{
      node.disconnect();
      if(active!==line||line.node!==node)return;
      line.offset=line.buffer.duration;
      line.node=null;line.done=true;
      if(line.clip===letter)letterButton.textContent='重听回信';
    };
    node.start(0,line.offset);
  }
  function start(clip){
    stop();
    if(!clip||!ctx)return;
    const line=active={clip,offset:0,done:false};
    if(clip===letter)letterButton.textContent='暂停朗读';
    load(clip).then(buffer=>{
      if(active!==line)return;
      if(!buffer){
        line.done=true;
        if(clip===letter)letterButton.textContent='重听回信';
        return;
      }
      line.buffer=buffer;
      play();
    });
    load(clips[clips.indexOf(clip)+1]);
  }
  function hold(value){
    paused=value;
    if(paused)detach();else play();
  }
  function mute(value){
    muted=value;
    if(gain)gain.gain.setTargetAtTime(muted?0:1,ctx.currentTime,.01);
    button.setAttribute('aria-pressed',String(!muted));
    button.title=muted?'开启配音':'关闭配音';
    button.setAttribute('aria-label',button.title);
  }
  button.onclick=()=>{unlock();mute(!muted)};
  letterButton.onclick=()=>{
    unlock();
    if(muted)mute(false);
    if(!active||active.done){hold(false);start(letter);return}
    hold(!paused);
    letterButton.textContent=paused?'继续朗读':'暂停朗读';
  };
  mute(false);
  return {unlock,load,start,stop,hold,time,
    get busy(){return active&&!active.done&&ctx.state==='running'},
    get muted(){return muted}
  };
}
