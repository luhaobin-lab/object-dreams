import {mountStick} from './glyphs.js'
import {pickDoor} from './sequence.js'
import {applyPrint} from './print.js'
import * as T from 'three';
import {controls} from './controls.js';
import {ids,specs,register} from './volumes.js';
import {createFeed} from './feed.js';
import {audio} from './audio.js';
import {route} from './route.js';
import {createWindow,createDoor,doorAt,through} from './door.js';

const $=s=>document.querySelector(s), canvas=$('canvas');
mountStick($('#pad'))

const eye=new T.PerspectiveCamera(72,1,.025,180);
const sound=audio();
const sources=Object.fromEntries(ids.map(id=>[id,()=>/^[abc]\d{2}$/.test(id)?import('./worlds/'+id[0]+'.js'):import('./library/'+id+'.js')]));
// A live tab absorbs approved additions between doors. Only the current and
// next scene are resident, even if thousands of manifests exist in the archive.
async function refresh(){
 try{
  const r=await fetch('./generated/index.json',{cache:'no-cache'})
  if(!r.ok)return
  for(const s of await r.json()){
   if(!/^g[a-f0-9]{20}$/.test(s?.id)||specs.has(s.id)||typeof s.title!=='string'||!Number.isFinite(s.intensity))continue
   register(s)
   sources[s.id]=async()=> (await import('./blueprint.js')).generated(s)
  }
 }catch{}
}
let cadence=1,jump=false,decision=0;
let visited=new Set(),chosen=-1,clean=false;
const renderer=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'low-power'});
renderer.info.autoReset=false;
const portal=createWindow();
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const wrap=v=>Math.atan2(Math.sin(v),Math.cos(v));
const act=$('#act'),guide=$('#guide');
let active=null, pending=null, phase='start',x=0,z=0,yaw=0,pitch=0,track=[],message,journey=0,interactions=0;
let epoch=0,ready=false,openAt=null,started=0,walked=0,lastTime=0,retryDoor=false;
const historyLog=[],nextTiming=[];
function view(p){
  phase=p;document.body.dataset.state=p;
  $('#welcome').hidden=p!=='start';$('#play').hidden=p!=='walk';
}
function size(){
  const ratio=canvas.clientWidth/canvas.clientHeight;
  const h=Math.round(Math.min(624,Math.sqrt(168000/ratio)));
  renderer.setSize(Math.round(h*ratio),h,false);
  eye.aspect=ratio;eye.updateProjectionMatrix();
}
size();window.addEventListener('resize',size);
function toast(note,ms=2100){
  if(clean)return
  clearTimeout(message);
  $('#toast').hidden=false;$('#toast').textContent=note;
  message=setTimeout(()=>$('#toast').hidden=true,ms);
}
function walls(w,a,b){
  const [l,f,r,k]=w.bounds;
  if(a<l||a>r||b<f||b>k)return true;
  return w.blocks.some(([m,n,u,v])=>a>=m-.11&&a<=u+.11&&b>=n-.11&&b<=v+.11);
}
function stopPoint(w){
  const [a,b,r]=w.door;
  return [a+3.56*Math.sin(r),b+3.56*Math.cos(r)];
}
function validate(w){
  const [a,b]=w.spawn,[u,v]=stopPoint(w),[gx,gz]=w.door;
  if(walls(w,a,b)||walls(w,u,v))throw Error('invalid start');
  const path=route(a,b,u,v,(i,j)=>walls(w,i,j));
  if(!path.length||Math.hypot(path.at(-1)[0]-u,path.at(-1)[1]-v)>.22)throw Error('door unreachable');
  for(let s=0;s<=22;s++){
    for(const offset of [-.23,0,.23]){
      const tx=gx+(u-gx)*s/22+offset*Math.cos(w.door[2]),tz=gz+(v-gz)*s/22-offset*Math.sin(w.door[2]);
      if(walls(w,tx,tz))throw Error('narrow threshold');
    }
  }
}
function dispose(entry){
  if(!entry||entry.disposed)return;
  entry.disposed=true;
  const things=new Set();
  entry.scene.traverse(obj=>{
    if(obj.isInstancedMesh)things.add(obj);
    if(obj.geometry)things.add(obj.geometry);
    for(const material of [obj.material].flat()){
      if(!material)continue;
      things.add(material);
      for(const item of Object.values(material))if(item?.isTexture)things.add(item);
      for(const u of Object.values(material.uniforms||{}))if(u?.value?.isTexture&&!u.value.isRenderTargetTexture)things.add(u.value);
    }
  });
  if(entry.scene.background?.isTexture)things.add(entry.scene.background);
  for(const thing of things)thing.dispose();
  entry.world.dispose?.();entry.scene.clear();
}
async function build(id){
  if(!Object.hasOwn(sources,id))throw Error('unknown id');
  const spec=specs.get(id),mod=await sources[id]();
  const scene=new T.Scene();
  const world=mod.build(scene,spec);
  const entry={scene,spec,world,gate:createDoor(scene,world),time:0,activated:-100,events:[]};
  try{
    validate(world);world.update(0,...world.spawn);
    applyPrint(scene)
    scene.updateMatrixWorld(true);
    await renderer.compileAsync(scene,eye);
    return entry;
  }catch(err){dispose(entry);throw err}
}
async function prepare(previous,force=false){
  const token=epoch,start=performance.now(),id=active.spec.id,attempt=++decision,failed=new Set()
  if(!force)jump=--cadence<=0
  if(force||jump){jump=true;cadence=2+Math.floor(Math.random()*3)}
  if(visited.size===ids.length)visited.clear()
  for(let retry=0;retry<4&&epoch===token&&attempt===decision;retry++){
    let pool=ids.filter(n=>!visited.has(n)&&n!==id&&!failed.has(n))
    if(!visited.size)pool=pool.filter(n=>!historyLog.slice(-5).some(s=>s.from===n))
    if(!pool.length)pool=ids.filter(n=>n!==id&&n!==previous&&!failed.has(n))
    const pick=pickDoor(pool.map(n=>specs.get(n)),active.spec,{jump,setup:cadence===1})
    if(pick===pending?.spec.id&&pending)return
    try{
      const item=await build(pick)
      if(epoch!==token||attempt!==decision||force&&(openAt!==null||Math.abs(doorAt(active.world.door,x,z)[1])<5)){
        dispose(item);return
      }
      const prev=pending;pending=item;ready=true;dispose(prev)
      if(nextTiming.length>49)nextTiming.shift()
      nextTiming.push(Math.round(performance.now()-start))
      return
    }catch(err){
      console.warn('door',pick,err.message);failed.add(pick)
      if(retry===3&&!ready){retryDoor=true;toast('下一场梦暂未连上，点门重试')}
    }
  }
}
function preload(previous){
  const token=epoch;
  setTimeout(()=>{if(epoch===token&&active)prepare(previous)},130);
}
const input=controls(canvas,(dx,dy)=>{
  if(phase!=='walk')return;
  track=[];yaw=wrap(yaw+dx);pitch=clamp(pitch+dy,-1.24,1.24);
},()=>{track=[]});
function freeze(){input.reset();track=[]}
function releaseRooms(){
  epoch++;freeze();dispose(active);dispose(pending);
  cadence=1;visited.clear();active=null;pending=null;ready=false;retryDoor=false;act.hidden=true;openAt=null;journey=0;interactions=0;historyLog.length=nextTiming.length=0;
}
function link(){
  const p=new URLSearchParams({dream:active.spec.id,v:'2',p:[x,z,yaw,pitch,active.time].map(a=>a.toFixed(4)).join(',')})
  if(active.events.length)p.set('events',active.events.map(e=>e.join(':')).join(','))
  return location.origin+location.pathname+'?'+p
}
const feed=createFeed({toast,freeze,link,enter:id=>show(id,false)});
function identify(){
  visited.add(active.spec.id)
  $('#stamp').textContent=active.spec.title
  document.title=active.spec.title+' · 万物入梦'
  sound.select(active.spec.id)
  $('#toast').hidden=true;
  guide.textContent='';
  feed.display(active.spec.id);
  act.hidden=true;
  started=active.time;walked=0;
}
function walk(){
  if(!active)return;
  view('walk');identify();
  if(!new URLSearchParams(location.search).has('p')||new URLSearchParams(location.search).get('dream')!==active.spec.id)history.replaceState(null,'','?dream='+active.spec.id);
}
async function show(id,preview=false,p=null){
  releaseRooms();view('start');
  const token=epoch;
  try{
    const item=await build(id);
    if(epoch!==token){dispose(item);return}
    active=item;
    [x,z,yaw,pitch]=item.world.spawn;
    if(p?.get('v')==='2'){
      const q=p.get('p')?.split(',').map(Number);
      if(q?.length===5&&q.every(Number.isFinite)&&!walls(item.world,q[0],q[1])){
        [x,z,yaw,pitch]=q;pitch=clamp(pitch,-1.24,1.24);yaw=wrap(yaw);item.time=clamp(q[4],0,86400);
        for (const tuple of (p.get('events')||'').split(',').slice(-12)){
          const [i,at]=tuple.split(':').map(Number);
          if(!Number.isInteger(i)||!item.world.hotspots[i]||!(at>=0&&at<=item.time))continue;
          item.world.update(at,x,z,yaw,pitch);item.world.activate(i)
          item.events.push([i,at]);item.activated=at
        }
      }
    }
    walk();
    preload(null);
  }catch(err){
    if(epoch!==token)return;
    console.error(err);$('#welcome small').textContent='暂时没能入梦，轻触重试';$('#welcome').onclick=()=>location.reload();
  }
}
function cross(lateral,distance){
  const old=active,arrival=pending;
  let pose=through(arrival,lateral,distance,yaw-old.world.door[2]);
  if(walls(arrival.world,pose[0],pose[1]))pose=through(arrival,0,0,yaw-old.world.door[2]);
  [x,z,yaw]=pose;
  active=arrival;pending=null;ready=false;epoch++;track=[];
  history.replaceState(null,'','?dream='+active.spec.id);
  if(historyLog.length>49)historyLog.shift();
  historyLog.push({from:old.spec.id,to:active.spec.id,angle:old.gate.amount,ms:Math.round(performance.now()-(openAt??performance.now()))});
  openAt=null;journey++;identify();
  setTimeout(()=>dispose(old),50);
  preload(old.spec.id);
}
function blocked(a,b){
  if(walls(active.world,a,b))return true;
  const [u,d]=doorAt(active.world.door,a,b);
  if(Math.abs(u)>1.35||Math.abs(d)>.19)return false;
  const [lastU,lastD]=doorAt(active.world.door,x,z);
  if(lastD<-.1||Math.abs(lastU)>1.28)return true;
  return Math.abs(u)>.78||!ready||active.gate.amount<.94;
}
function walkStep(dt){
  const w=active.world,[lr,fb]=input.axes();
  let dx=0,dz=0;
  if(track.length){
    const [u,v]=track[0],dist=Math.hypot(u-x,v-z);
    // Aim toward the door on the final leg. A diagonal tap approach should not
    // leave the visitor facing the jamb when they next push straight forward.
    const aim=track.length===1?Math.atan2(x-w.door[0],z-w.door[1]):Math.atan2(x-u,z-v);
    yaw=wrap(yaw+clamp(wrap(aim-yaw),-dt*3.9,dt*3.9));
    pitch*=Math.exp(-4*dt);
    const r=Math.min(1,dt*2.7/(dist||.001));
    dx=(u-x)*r;dz=(v-z)*r;
    if(blocked(x+dx,z+dz))track=[];
    else if(r===1)track.shift();
  }else{
    yaw=wrap(yaw+lr*dt*1.74);
    const d=fb*dt*(fb>0?2.75:1.95);
    dx=-Math.sin(yaw)*d;dz=-Math.cos(yaw)*d;
  }
  const oldX=x,oldZ=z;
  if(!blocked(x+dx,z))x+=dx;
  if(!blocked(x,z+dz))z+=dz;
  walked+=Math.hypot(x-oldX,z-oldZ);
  if(Math.hypot(x-oldX,z-oldZ)>.006)sound.step();
  const [side,distance]=doorAt(w.door,x,z);
  const before=doorAt(w.door,oldX,oldZ)[1];
  const near=distance>0&&distance<4.06&&Math.abs(side)<1.42;
  if(near&&ready&&openAt===null){openAt=performance.now();sound.gate()}
  if(!near&&distance>4.2)openAt=null;
  active.gate.step(dt,near&&ready);
  if(ready&&active.gate.amount>.9&&Math.abs(side)<.8&&before>.125&&distance<=.125){
    cross(side,distance);return;
  }
  const prompt=near?(!ready?'门后正在醒来…':active.gate.amount>.92?'继续前推，穿过门':''):(track.length?'正在走向门':'');
  if(guide.textContent!==prompt){guide.textContent=prompt;guide.style.opacity=prompt?'1':'0'}
}
const mark=new T.Vector3();
function hotspot(){
  chosen=-1
  if(phase!=='walk'||active.time-active.activated<2.25||track.length||clean){act.hidden=true;return}
  let best=Infinity,sx,sy
  active.world.hotspots.forEach((h,i)=>{
    if(h.hidden)return
    const [a,b,c]=h.pos,d=Math.hypot(a-x,c-z)
    if(d>h.radius)return
    mark.set(a,b,c).project(eye)
    if(mark.z>=1||mark.z<0||Math.abs(mark.x)>1.5||Math.abs(mark.y)>1.2)return
    if(d<best){chosen=i;best=d;sx=mark.x;sy=mark.y}
  })
  act.hidden=chosen<0
  if(chosen<0)return
  const h=active.world.hotspots[chosen];
  if(act.firstElementChild.textContent!==h.label)act.firstElementChild.textContent=h.label
  const w=canvas.clientWidth,ht=canvas.clientHeight
  const target=(1+sx)*w/2
  const mid=clamp(target,act.offsetWidth/2+8,w-act.offsetWidth/2-52)
  act.style.left=mid+'px'
  act.style.setProperty('--pointer',clamp(target-mid,-act.offsetWidth*.5+19,act.offsetWidth*.5-20)+'px')
  act.style.top=clamp((1-sy)*ht/2-15,123,ht-156)+'px'
}
act.onclick=()=>{
  if(phase!=='walk'||act.hidden||chosen<0||$('#sheet').open)return
  freeze()
  const result=active.world.activate(chosen)
  if(result!==false){
    active.events.push([chosen,+active.time.toFixed(4)]);if(active.events.length>12)active.events.shift()
    active.activated=active.time;interactions++;act.hidden=true;sound.press(chosen);
    if(typeof result==='string')toast(result,3300)
  }
}
function toDoor(){
  if(!active||phase!=='walk')return;
  if(retryDoor){retryDoor=false;prepare(null)}
  const w=active.world,[u,v]=stopPoint(w);
  const [s,d]=doorAt(w.door,x,z);
  if(d<4.06&&d>0&&Math.abs(s)<1.4){
    if(!ready)toast('正在连接下一场梦');
    return;
  }
  const p=route(x,z,u,v,(a,b)=>{
    const [l,d]=doorAt(w.door,a,b);
    return walls(w,a,b)||(Math.abs(l)<1.32&&Math.abs(d)<.28);
  });
  if(p.length&&Math.hypot(p.at(-1)[0]-u,p.at(-1)[1]-v)<.25){track=p}
  else toast('换个位置再试试');
}
let focus;
canvas.addEventListener('pointerdown',e=>{focus=[e.clientX,e.clientY]});
canvas.addEventListener('pointerup',e=>{
  if(!focus||!active||phase!=='walk'||Math.hypot(e.clientX-focus[0],e.clientY-focus[1])>9)return;
  if(clean){clean=false;$('#play').hidden=false;return}
  const [a,b]=active.world.door, r=canvas.getBoundingClientRect();
  mark.set(a,1.5,b).project(eye);
  if(mark.z>1||mark.z<0)return;
  const h=Math.hypot(x-a,z-b);
  const scale=Math.max(26,.61*r.height/Math.max(h,.1));
  if(Math.abs((1+mark.x)*r.width*.5+r.left-e.clientX)<scale*1.22&&Math.abs((1-mark.y)*r.height*.5+r.top-e.clientY)<scale*1.8)toDoor();
});
function tick(dt,draw=true){
  if(!active||document.hidden)return;
  if(phase==='walk'&&!$('#sheet').open){
    active.time+=dt;
    if(ready&&!jump&&active.time-started>=42&&!track.length&&openAt===null&&Math.abs(doorAt(active.world.door,x,z)[1])>6)prepare(null,true)
    walkStep(dt);
  }
  active.world.update(active.time,x,z,yaw,pitch);
  eye.position.set(x,active.world.eye?.()??1.5,z);eye.rotation.set(pitch,yaw,0,'YXZ');
  if(draw)renderer.info.reset();
  if(active.gate.pane.visible&&pending){
    pending.time+=dt;
    const [s,d]=doorAt(active.world.door,x,z);
    const [a,b]=through(pending,s,d,0);
    pending.world.update(pending.time,a,b,yaw-active.world.door[2]+pending.world.spawn[2],pitch);
    if(draw)portal(renderer,active,pending,eye,x,z,yaw,pitch);
  }
  if(draw){renderer.render(active.scene,eye);hotspot()}
}
function frame(t){
  requestAnimationFrame(frame);
  if(t-lastTime<15.2)return;
  const dt=Math.min(.055,(t-lastTime)/1000);
  lastTime=t;tick(dt);
}
const info=renderer.info;
function stats(){
  const round=v=>+v.toFixed(4);
  return {phase,jump,id:active?.spec.id,next:pending?.spec.id,ready,pose:[x,z,yaw,pitch].map(round),
    time:round(active?.time??0),door:active?.world.door,local:active?doorAt(active.world.door,x,z).map(round):null,
    world:active?.world.state?.(),chosen,visited:[...visited],eyeHeight:round(eye.position.y),trigger:!act.hidden?act.firstElementChild.textContent:null,opening:active?.gate.amount,through:journey,preview:active?.gate.pane.visible,
    interactions,autowalk:track.length,axes:input.axes(),draws:info.render.calls,triangles:info.render.triangles,
    ...info.memory,programs:info.programs?.length,history:historyLog.slice(-5),preloads:nextTiming.slice(-5)};
}
window.render_game_to_text=()=>JSON.stringify({...stats(),coordinates:'XZ ground / yaw 0 faces -Z / left is positive yaw / eyeHeight from floor'});
window.advanceTime=ms=>{for(let i=0;i<ms;i+=16.66)tick(Math.min(16.66,ms-i)/1000,i+16.66>=ms)};
window.addEventListener('keydown',e=>{
 if($('#sheet').open)return
 if(e.code==='KeyF')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
 if(e.code==='Space'&&!act.hidden){e.preventDefault();act.click()}
 if(e.code==='KeyH'){clean=!clean;$('#play').hidden=clean;$('#toast').hidden=true}
})
requestAnimationFrame(frame);
const params=new URL(location.href).searchParams;
const expanding=refresh()
if(/^g[a-f0-9]{20}$/.test(params.get('dream')))await expanding
const initial=Object.hasOwn(sources,params.get('dream'))?params.get('dream'):'camera'
show(initial,false,params)
setInterval(()=>{if(!document.hidden)refresh()},90000)
// Only trusted builds paired with a generator send a content-free activity pulse.
const beacon=document.documentElement.dataset.beacon
if(beacon)setInterval(()=>{
 if(!document.hidden&&phase==='walk'&&walked>.5)fetch(beacon,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{})
},60000)
