import {atelier,half,tau,signs,sin,cos,cream,white,ink} from './worlds/a-workshop.js'
import {mountains,cloud,pineTree,cottage} from './worlds/a-country.js'
import {kite,parasol,teapot} from './worlds/a-spring.js'
import {toaster,musicBox,pencil} from './worlds/a-morning.js'

import {yarn,stamp,envelope,marble} from './worlds/a-noon.js'
import {lamp,wateringCan,paperPlane} from './worlds/a-afternoon.js'
import {orange,mitten,snowGlobe} from './worlds/a-evening.js'

// Registry assets stay in their own coordinate space so a toy can be a planet,
// a brass knob, or a repeating character without rebuilding the geometry recipe.
function render(k,p,model){
 for(const [kind,x,y,z,w,h,d,c,rot] of model.parts){
  const b=k.at(p,x,y,z,0,0,rot*tau/360),color=parseInt(c,16)
  if(kind==='box')k.box(b,0,0,0,w,h,d,color)
  if(kind==='ball')k.ball(b,0,0,0,w/2,h/2,d/2,color,8)
  if(kind==='drum')k.disc(b,0,0,0,w/2,d/2,h,color,12)
  if(kind==='ring')k.hoop(b,0,0,0,w/2,Math.min(h/2,w/5),color,14,5)
 }
}
export function compose(scene,spec,p,model,companion){
 const k=atelier(scene,spec)
 const {base:P,dome,box,disc,at,glow,shade,carpet,pattern,action,tick,move,finish,ball,solid,hoop,rand}=k
 const [sky,haze,paper,deep,accent]=p.colors.map(c=>parseInt(c,16))
 dome(sky,haze,haze,.018,false,[.22,.47,.106,0xfffec9])
 const floor=pattern(p.floor,paper,deep),tile=pattern('tile',cream,accent)
 let nearby=0
 const dense=['teapot','snowGlobe','musicBox','wateringCan','orange'].includes(p.companion)||companion?.parts.length>=17
 // Distant repetitions share a silhouette, preserving detail on the moving ring.
 const motif=(a,foreground=false)=>{
  if(!foreground&&dense&&nearby++>=3)return cloud(k,a)
  if(companion)return render(k,a,companion)
  if(p.companion==='cottage'){
    cottage(k,a,paper,accent)
    if(p.intensity>72){
      box(a,0,.92,1.21,1.68,.9,.08,ink)
      for(const s of signs)for(let n=0;n<5;n++){
        const x=(n-2)*.322
        k.poly(a,[[x-.15,.92+s*.45,1.27],[x+.15,.92+s*.45,1.27],[x,.92+s*(.09+.08*(n%2)),1.30]],cream)
      }
    }
    return
  }
  if(p.companion==='mitten')return mitten(k,a,1)
  if(p.companion==='marble'){
    const glass=pattern('tile',white,0xd4f7fc);glass.alpha=.25
    return marble(k,a,accent,glass)
  }
  return ({cloud,pineTree,kite,parasol,teapot,toaster,musicBox,pencil,yarn,stamp,envelope,lamp,wateringCan,paperPlane,orange,snowGlobe})[p.companion](k,a)
 }
 const sea=move(0,-.31,0)
 carpet(sea,0,0,-8,110,110,pattern('wave',paper,sky),white,24,14)
 const water=finish(sea)
 const stage=p.stage,wide=stage==='concourse'?4.9:stage==='arcade'?3.1:6.6
 box(P,0,-.222,-5,wide*2+.2,.44,29,white,floor,wide*.52,6)
 for(const s of signs){
  box(P,s*wide,.075,-5,.12,.15,29,accent)
  box(P,s*1.34,.001,-5,.038,.012,29,deep)
 }
 const canopy=move()
 if(stage==='concourse'||stage==='arcade'){
  box(canopy,0,8,1,wide*2+.5,.32,14,white,tile,4,9)
  box(canopy,0,8,-28,wide*2+.5,.32,6,white,tile,4,9)
  for(const s of signs){
   box(canopy,s*(wide-.52),7.96,-12.5,1.4,.58,13,deep)
   for(let i=0;i<11;i++){
    box(canopy,s*(wide-.52),7.64,-6.46-i*1.2,1.42,.13,.63,accent)
    box(P,s*(wide-.33),1.38,10-i*3.22,.48,.08,3.22,cream)
   }
  }
  for(let i=0;i<11;i++){
   const z=10-i*3.22
   if(z>-6){box(canopy,0,7.75,z,2,.09,.56,white);glow(canopy,0,7.59,z,2)}
   for(const s of signs){
    const x=s*wide
    box(P,x,3.9,z,.38,8,.35,accent)
    box(P,x+s*.16,.66,z,.26,1.36,3.28,deep)
    if(stage==='concourse')box(P,x+s*3.1,3.9,z,.6,8,3.4,paper,floor,2,3)
    else box(P,x+s*6,1,z,2,8+rand()*11,3,haze,tile,2,4)
    motif(at(P,x+s*1.6,2.92,z,-s*half,0,0,.86))
   }
  }
 }else if(stage==='rotunda'){
  for(let i=0;i<30;i++){
   const a=i*tau/30,g=at(P,13*sin(a),0,-7+13*cos(a),a)
   disc(g,0,5,0,.45,.59,13,paper,8,tile,2,5);box(g,0,11.5,0,3,.7,1.6,accent)
   box(g,0,.44,0,1.5,1.3,1.5,deep)
   if(i%3===0)motif(at(canopy,13*sin(a),12,-7+13*cos(a),a,0,0,1.4))
  }
  for(let j=0;j<6;j++)hoop(at(canopy,0,13+j,-7,0,half),0,0,0,13-j*2,.27,j%2?deep:accent,35)
 }else if(stage==='skyline'){
  for(let i=0;i<100;i++){
   const a=rand()*tau,d=13+rand()*40,h=5+rand()*32,b=at(P,d*sin(a),-6,-6+d*cos(a),a)
   box(b,0,h/2,0,4,h,4,i%3===0?accent:paper,tile,3,h/2)
   for(let j=0;j<h-1;j+=3)box(b,0,j+.7,-2.01,3.6,.83,.035,i%2===0?deep:sky)
   if(i<8)motif(at(canopy,d*sin(a),h-5,-6+d*cos(a),a,0,0,2))
  }
 }else{
  mountains(k,[haze,paper,sky,deep],15,-5)
  for(let i=0;i<13;i++)for(const s of signs){
   const x=s*(wide+1.6+rand()*9),z=11-i*3.14
   if(stage==='orchard')pineTree(k,at(P,x,0,z,0,0,0,.8+rand()*2.4))
   else {disc(P,x,.2,z,1,1,2.2,deep);hoop(P,x,1,z,2.2,.135,accent)}
   if(i%3===0)motif(at(canopy,x,3,z,0,0,0,1.5))
  }
 }
 const roof=finish(canopy),idol=move()
 const rigs=p.rigs||[]
 const moving=new Set(rigs.flatMap(r=>r[0]))
 render(k,idol,{parts:model.parts.filter((_,i)=>!moving.has(i))})
 const hero=finish(idol)
 const pivots=rigs.map(([indices,axis,x,y,z,degrees])=>{
  const group=move(x,y,z)
  render(k,at(group,-x,-y,-z),{parts:indices.map(i=>model.parts[i])})
  const pivot=finish(group)
  hero.add(pivot)
  return {pivot,axis,angle:degrees*tau/360}
 })
 const chorus=[]
 const stream=move()
 const spray=p.companion==='marble'
 if(p.companion==='envelope'||spray){
  for(let n=0;n<38;n++){
   const a=tau*n/19,r=3.2+rand()*3.8
   const d=at(stream,r*sin(a),n*.37-5.1,r*cos(a)*.8,a*.2,0,a*.46,.3+rand()*.52)
   if(spray){
     const c=[0xffe393,0xffddcb,0x82e6fc,0xffa1cd,0xefedff][n%5]
     ball(d,0,0,0,.21,.21,.21,c,8)
     ball(d,-.07,.11,.153,.048,.048,.048,white,5)
     k.star(d,.22,.22,.11,.125,c,4)
   }else envelope(k,d)
  }
 }
 const cascade=finish(stream)
 // Small luminous vanishing lines lead into the open air behind the exit.
 for(const s of signs){
  for(let n=0;n<18;n++){
   const z=-17-n*1.12
   box(P,s*(3+n*.22),.27,z,.19,.64,.16,deep)
   ball(P,s*(3+n*.22),.62,z,.12,.12,.12,accent,6)
  }
 }

 const satellites=dense?5:8
 for(let i=0;i<satellites;i++){
  const q=move()
  motif(at(q,0,0,0,0,0,0,p.companion==='cottage'?.47:1),true)
  chorus.push(finish(q))
 }
 // Two accessible touchstones are part of the architecture.
 const switches=[]
 p.actions.forEach(([key,name,line,undo],i)=>{
  const x=i?1.37:-1.37,z=i?-10.72:-5.16
  solid(x,z,.79,.86)
  shade(P,x,z,1.86,1.36)
  disc(P,x,.49,z,.39,.55,1,deep,8)
  disc(P,x,1.03,z,.55,.54,.13,accent,12)
  const q=move(x,1.59,z)
  render(k,at(q,0,0,0,0,0,0,.61),model)
  switches.push(finish(q))
  action(name,x,1.52,z,key,line,undo,4.35)
 })
 shade(P,0,-16,3.6,1.3)
 const mirrors=move()
 for(let j=0;j<5;j++)render(k,at(mirrors,(j-2)*3,0,-15-(j%2)*2,0,0,(j-2)*.19,1.28),model)
 const copies=finish(mirrors)
 const dark=move()
 ball(dark,0,0,0,11,11,3,ink,22);hoop(dark,0,0,0,11,.35,accent,42)
 const eclipse=finish(dark)
 let gaze=0,prev=0
 tick((t,a,b,x,z,yaw)=>{
  const v=Object.fromEntries(p.actions.map(([key],i)=>[key,i?b.value:a.value]))
  const f=key=>v[key]||0
  gaze=Math.min(1,Math.max(0,gaze+(Math.cos(yaw)<-.05?1:-.2)*Math.min(.06,t-prev)*1.1))
  prev=t
  const watch=f('lookAway')*gaze,breath=f('breathe')*(.6+.4*sin(3*t))
  water.position.y=-.31+f('drown')*1.34
  roof.position.y=3.4*f('ascend')-2.74*f('fold')
  roof.rotation.y=f('unwind')*t*.18
  copies.position.y=18-13*Math.max(f('copy'),watch)
  copies.rotation.z=.15*sin(t*.85)*f('copy')
  eclipse.position.set(0,38-29*f('eclipse'),-26)
  switches.forEach((q,i)=>{q.rotation.y=.27*sin(t*.8+i)+[a,b][i].value*tau;q.position.y=1.63+.11*sin(t*2)+[a,b][i].value*.4})
  const approach=Math.min(1,Math.max(0,(-z-2)/6)),smooth=approach*approach*(3-2*approach)
  pivots.forEach(({pivot,axis,angle},i)=>{pivot.rotation[axis]=angle*(i?b:a).value})
  hero.rotation.set(-.11,.27*sin(t*.59)+f('unwind')*Math.PI*2.5,(pivots.length?.08:Math.PI)*f('flip')+sin(t*.8)*.045)
  hero.position.set(sin(t*.46)*.44,6.38+.22*sin(t*.67)+.6*f('ascend')-watch*.86,-12.9-6.6*smooth+1.3*watch)
  hero.scale.setScalar(2.62+breath*.92+f('eclipse')*.42)
  const rise=f('ascend')
  cascade.position.set(0,7-2*f('flip')+3*rise, -13-2*smooth)
  cascade.rotation.y=t*(spray?.18:.14)+rise*1.3+f('scatter')*2
  cascade.scale.set(1+.9*f('scatter'),1+.24*rise,1)
  if(spray)hero.rotation.z+=.13*f('drown')
  const cycle=t*.26
  for(const [i,q] of chorus.entries()){
   const u=i*tau/satellites+cycle+f('unwind')*tau*.73
   const R=3.8+f('scatter')*2.7-1.43*f('fold')
   q.position.set(R*sin(u),4.71+R*.48*cos(u)+rise*(1.3+1.85*sin(1.9*t+i))+.71*f('drown'),-10-3.6*smooth+sin(u*2)*2.04+f('scatter')*1.1)
   q.rotation.set(f('flip')*Math.PI,.42*sin(t+i)+watch*2,-u*f('fold')+.22*sin(i+t))
   q.scale.setScalar((spray?.61:.94)+.34*breath+.5*f('copy'))
   if(p.companion==='cottage'){q.rotation.z=-.16*sin(u)-f('fold')*(u+half);q.scale.y*=1+breath*.44}
   if(spray)q.position.y+=.43+.44*sin(t+u)+.95*smooth
  }
 })
 return k.world(16,wide-.29,.109)
}
