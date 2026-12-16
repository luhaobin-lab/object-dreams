// Declarative input only. Never interpret model output as Javascript, HTML or a URL.
export const sources={
 country:['cloud','cottage','pineTree'],spring:['kite','parasol','teapot'],
 morning:['toaster','musicBox','pencil'],noon:['yarn','stamp','envelope','marble'],
 afternoon:['lamp','wateringCan','paperPlane'],evening:['orange','mitten','snowGlobe']
}
export const presets=Object.values(sources).flat()
export const stages=['sunken','rotunda','arcade','skyline','concourse','orchard']
export const verbs=['unwind','scatter','flip','ascend','fold','drown','eclipse','breathe','copy','lookAway']
export const objectKinds=['home','nature','machine','food','toy','stationery','clothing','instrument']
export const inks=['tile','garden','checker','paper','velvet','wood','gingham','lawn']
export const reference=s=>typeof s==='string'&&/^[a-f0-9]{20}$/.test(s)
const exact=(a,n)=>Array.isArray(a)&&a.length===n
function need(ok,msg){if(!ok)throw Error('blueprint '+msg)}
const phrase=(s,max=55)=>typeof s==='string'&&s.length>0&&s.length<=max&&!/[<>\\/\x00-\x1f]|https?:|sk-|mivo_/i.test(s)
const text=(s,max)=>phrase(s,max)&&/[\u3400-\u9fff]/.test(s)
export function checkModel(m){
 need(objectKinds.includes(m?.category)&&text(m.name,10),'model')
 need(Array.isArray(m.parts)&&m.parts.length>=10&&m.parts.length<=32,'parts')
 const dyes=new Set()
 for(const part of m.parts){
  need(exact(part,9),'part size')
  const [kind,x,y,z,w,h,d,c,rot]=part
  need(['box','ball','ring','drum'].includes(kind)&&[x,y,z,w,h,d,rot].every(Number.isFinite),'primitive')
  need(Math.max(Math.abs(x)+w/2,Math.abs(y)+h/2,Math.abs(z)+d/2)<=1.52&&Math.min(w,h,d)>=.006&&Math.abs(rot)<=360,'model bounds')
  need(typeof c==='string'&&/^[a-fA-F0-9]{6}$/.test(c),'pigment')
  dyes.add(c)
 }
 need(dyes.size>=3,'flat model')
 return {category:m.category,name:m.name,parts:m.parts}
}
export function checkPlan(p){
 need(text(p?.subject,10)&&text(p.title,18)&&p.title.startsWith(p.subject+'的')&&p.title.endsWith('梦'),'title')
 need(text(p.story)&&text(p.rule),'story')
 need(stages.includes(p.stage)&&inks.includes(p.floor)&&Number.isInteger(p.intensity)&&p.intensity>=0&&p.intensity<=100,'setting')
 need(presets.includes(p.companion)||reference(p.companion),'unknown companion')
 need(exact(p.colors,5)&&p.colors.every(c=>typeof c==='string'&&/^[a-fA-F0-9]{6}$/.test(c)),'palette')
 need(exact(p.actions,2)&&p.actions.every(a=>exact(a,4)&&verbs.includes(a[0])&&text(a[1],10)&&text(a[2],38)&&text(a[3],38)),'events')
 need(p.actions[0][0]!==p.actions[1][0],'identical events')
 if(p.rigs!==undefined){
   const seen=new Set()
   need(exact(p.rigs,2),'rigs')
   for(const rig of p.rigs){
     need(exact(rig,6),'hinge format')
     const [parts,axis,x,y,z,rotation]=rig
     need(Array.isArray(parts)&&parts.length>0&&parts.length<=24&&['x','y','z'].includes(axis),'axis')
     for(const i of parts){
       need(Number.isInteger(i)&&i>=0&&i<32&&!seen.has(i),'hinge part')
       seen.add(i)
     }
     need([x,y,z,rotation].every(Number.isFinite)&&Math.max(Math.abs(x),Math.abs(y),Math.abs(z))<=1.5&&Math.abs(rotation)<=150,'hinge range')
   }
 }
 return Object.fromEntries(['rigs','subject','title','story','rule','intensity','stage','floor','colors','companion','actions'].map(k=>[k,p[k]]))
}
export function metadata(p,hash){
 need(reference(hash),'digest')
 return {id:'g'+hash,subject:p.subject,title:p.title,story:p.story,rule:p.rule,intensity:p.intensity,
  space:({sunken:'open',rotunda:'hall',arcade:'tunnel',skyline:'city',concourse:'room',orchard:'open'})[p.stage],seed:parseInt(hash.slice(0,8),16)}
}
export async function readModel(id){
 need(reference(id),'asset id')
 const response=await fetch('./assets/models/'+id+'.json')
 if(!response.ok)throw Error('missing model')
 return checkModel(await response.json())
}
export async function generated(spec){
 const id=spec.id.slice(1)
 need(reference(id),'world id')
 const r=await fetch('./generated/'+id+'.json')
 if(!r.ok)throw Error('missing blueprint')
 const raw=await r.json(),plan=checkPlan(raw)
 const [hero,companion,lib]=await Promise.all([readModel(raw.model),reference(plan.companion)?readModel(plan.companion):null,import('./loom.js')])
 return {build:(scene,spec)=>lib.compose(scene,spec,plan,hero,companion)}
}
