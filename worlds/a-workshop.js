// Batched, flat painted geometry. Each moving part owns a local frame and
// shares its textures with the rest of its world, never with the next one.
import * as T from 'three'
export const { PI, sin, cos, sqrt, abs, max, min, floor, atan2, hypot } = Math
export const tau = PI * 2, half = PI / 2, signs = [-1,1]
export const sat = v => max(0,min(1,v)), smooth = x => sat(x)**2*(3-2*sat(x))
export const red=0xe23f37, butter=0xffda50, teal=0x359f9d, cream=0xfff6d9, gold=0xe9a248,
  ink=0x292437, blue=0x3161bd, mint=0x99e8cc, rose=0xff8097, pine=0x298469, cocoa=0x74402f,
  white=0xffffff, plum=0x583756, carrot=0xf9782b, skyBlue=0x69d9fd
export const candy=[red,butter,teal,rose,blue,carrot,mint,0xb781e8]
const vec=(...xyz)=>new T.Vector3(...xyz)
export function atelier(scene,spec) {
  let seed=spec.seed*15758
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
  const dice=(l,h)=>l+(h-l)*rand(), pick=arr=>arr[floor(arr.length*rand())]
  const noiseTable=Float32Array.from({length:4096},rand)
  function noise(x,y,n=64){
    const i=floor(x),j=floor(y),u=smooth(x-i),v=smooth(y-j)
    const line=k=>noiseTable[(k&63)*64+(i&n-1)]*(1-u)+noiseTable[(k&63)*64+(i+1&n-1)]*u
    return line(j)*(1-v)+line(j+1)*v
  }
  const tex=(w,h,draw)=>{
    const canvas=document.createElement('canvas')
    canvas.width=w;canvas.height=h
    draw(canvas.getContext('2d'),w,h)
    const map=new T.CanvasTexture(canvas)
    map.magFilter=T.NearestFilter;map.minFilter=T.NearestMipmapLinearFilter
    map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace
    return map
  }
  const raster=(w,h,fn)=>tex(w,h,g=>{
    const data=g.createImageData(w,h)
    for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++){
      const p=fn(x,y)
      data.data[i++]=p[0];data.data[i++]=p[1];data.data[i++]=p[2];data.data[i++]=p[3]??255
    }
    g.putImageData(data,0,0)
  })
  const tint=(a,b,t,m=1)=>[16,8,0].map(n=>(((a>>n)&255)*(1-t)+((b>>n)&255)*t)*m)
  const paint=new Map()
  function pattern(kind='enamel',light=white,dark=0x7d7173){
    const id=kind+'/'+light+'/'+dark
    if(paint.has(id))return paint.get(id)
    const n=kind==='enamel'?32:128
    const map=raster(n,n,(x,y)=>{
      const s=x%32,t=y%32,u=s-15.5,v=t-15.5,n1=noise(x*.131,y*.153)-.5,n2=noise(x/32,y/32)-.5
      let shade=.945+rand()*.07+n1*.052+n2*.035,k=0
      switch(kind){
        case 'wood': {
          const m=(x+(y>>4)*45)%86,j=y%16
          shade+=.15*(noise(x*.05,y*.53+sin(x*.14)*.58)-.4)+(j===0||m===0?-.31:j===1?.13:0)
          k=.09+.22*noise(x/18,y/3)+.22*sin(21*(y>>4))
          if((m-4)**2+(j-8)**2<2)k=.8
          break
        }
        case 'gingham':k=(s<16?.41:0)+(t<16?.41:0);shade+=(x%2===0?-.038:0)+(y%2===0?.045:0);break
        case 'textile':k=(cos(x*PI/4+sin(y*.78)*(cos(x*.39)>0?1:-1))+.95)*.46;shade+=(y%3===0?.05:-.04)+n2*.12;break
        case 'checker':case 'tile':case 'garden':{
          const gap=max(abs(u),abs(v))
          if(kind==='checker')k=((x>>5)+(y>>5))%2
          if(kind==='garden'){
            const r=hypot(u,v),d=atan2(u,v)
            if(abs(r-6-3*cos(d*4))<.88||abs(r-13.3)<.58||abs(r-2)<.74||abs(abs(u)-11.2)+abs(abs(v)-11.2)<1.8)k=.75
          }
          shade+=(gap>15?-.24:gap===14.5?.065:0)+n1*.11
          if(kind==='tile')k=.34*noise(x>>5,y>>5)
          break
        }
        case 'paper':k=s===0||t===0?.88:.04;shade+=n1*.059;break
        case 'velvet':k=max(abs(u),abs(v))>14||abs(abs(u)+abs(v)-14)<.9||abs(u)+abs(v)<4?.64:.01;shade+=n1*.09;break
        case 'wave':{
          const r=noise(x/24,y/3+sin(x*.18)*.45)+n1*.12
          k=r>.83?.04:r>.79?.23:.56+.43*r;shade+=.085*n2;break
        }
        case 'lawn':k=.51+n2*.58+n1*.35+(rand()-.5)*.53;shade+=.11*n1;break
        case 'orange':k=rand()**8*.47+.28*n1;shade+=.1*n2;break
        case 'wool':k=(x%6===0?.27:.05)+.3*(.5+sin(x*.61+cos(y*.61))*.5);shade+=.19*n1;break
      }
      return tint(light,dark,sat(k),shade)
    })
    paint.set(id,map)
    return map
  }
  const label=(word,bg,fg,w=128,h=48,small='')=>tex(w,h,g=>{
    const css=c=>'#'+c.toString(16).padStart(6,'0')
    g.fillStyle=css(bg);g.fillRect(0,0,w,h)
    g.strokeStyle=css(fg);g.lineWidth=1;g.strokeRect(2.5,2.5,w-5,h-5)
    g.fillStyle=css(fg);g.textAlign='center';g.textBaseline='middle'
    g.font='bold '+floor(h*(small?.53:.68))+'px sans-serif'
    g.fillText(word,w/2,h*(small?.41:.54),w-16)
    if(small){g.font='bold '+floor(h*.2)+'px monospace';g.fillText(small,w/2,h*.77,w-12)}
    for(let i=0;i<w*h*.09;i++){g.fillStyle='#ffffff38';g.fillRect(rand()*w,rand()*h,1,1)}
  })
  const rough=pattern(), shadowMap=raster(48,48,(x,y)=>[255,255,255,170*sat((23.5-hypot(x-23.5,y-23.5))/13)])
  const materials=new Map(),cache=new Map()
  const geometry=(key,create)=>{if(!cache.has(key))cache.set(key,create());return cache.get(key)}
  const frame=parent=>({parent,matrix:new T.Matrix4(),buckets:new Map()})
  const base=frame(scene)
  const move=(x=0,y=0,z=0)=>{
    const g=new T.Group()
    scene.add(g);g.position.set(x,y,z)
    return frame(g)
  }
  const at=(p,x=0,y=0,z=0,yaw=0,pitch=0,roll=0,scale=1)=>{
    const matrix=new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch,yaw,roll,'YXZ')).setPosition(x,y,z)
    if(scale!==1)matrix.scale(vec(scale,scale,scale))
    return {...p,matrix:p.matrix.clone().multiply(matrix)}
  }
  function bucket(p,map){
    if(!p.buckets.has(map))p.buckets.set(map,{pos:[],rgb:[],uv:[],idx:[]})
    return p.buckets.get(map)
  }
  function finish(p=base){
    for(const [map,b] of p.buckets){
      if(!materials.has(map)){
        const blend=map===shadowMap||map.alpha!==undefined
        const mat=new T.MeshBasicMaterial({map,side:T.DoubleSide,vertexColors:true,transparent:blend,
          depthWrite:!blend,opacity:map.alpha??1})
        mat.forceSinglePass=true
        materials.set(map,mat)
      }
      const geo=new T.BufferGeometry()
      for(const [key,data,k] of [['position',b.pos,3],['color',b.rgb,3],['uv',b.uv,2]])
        geo.setAttribute(key,new T.Float32BufferAttribute(data,k))
      geo.setIndex(b.idx)
      const mesh=new T.Mesh(geo,materials.get(map))
      if(map===shadowMap)mesh.renderOrder=1
      p.parent.add(mesh)
    }
    p.buckets.clear()
    return p.parent
  }
  const color=new T.Color(),P=vec(),N=vec()
  function stamp(p,geo,x,y,z,w,h,d,c,map=rough,rx=1,ry=1,lit=true){
    const b=bucket(p,map),offset=b.pos.length/3,{position,normal,uv}=geo.attributes
    color.set(c)
    for(let i=0;i<position.count;i++){
      P.set(x+w*position.getX(i),y+h*position.getY(i),z+d*position.getZ(i)).applyMatrix4(p.matrix)
      N.fromBufferAttribute(normal,i).transformDirection(p.matrix)
      const l=lit?.72+N.y*.345+N.z*.13-N.x*.156:1
      b.pos.push(P.x,P.y,P.z)
      b.rgb.push(color.r*l,color.g*l,color.b*l+max(0,1-l)*.029)
      b.uv.push(uv.getX(i)*rx,uv.getY(i)*ry)
    }
    for(let i=0;i<(geo.index?.count??position.count);i++)b.idx.push(offset+(geo.index?geo.index.getX(i):i))
  }
  const cube=new T.BoxGeometry(),square=new T.PlaneGeometry()
  const box=(p,x,y,z,w,h,d,c,map,u,v)=>stamp(p,cube,x,y,z,w,h,d,c,map,u,v)
  const face=(p,x,y,z,w,h,map,c=white,u=1,v=1)=>stamp(p,square,x,y,z,w,h,1,c,map,u,v,false)
  const carpet=(p,x,y,z,w,d,map,c=white,u=1,v=1)=>face(at(p,x,y,z,0,-half),0,0,0,w,d,map,c,u,v)
  const shade=(p,x,z,w,d,y=.009,c=0x342037)=>carpet(p,x,y,z,w,d,shadowMap,c)
  const ball=(p,x,y,z,w,h,d,c,n=10,map,u=1,v=1,lit=true)=>stamp(p,geometry('o'+n,
    ()=>new T.SphereGeometry(1,n,Math.ceil(n*.56))),x,y,z,w,h,d,c,map,u,v,lit)
  const disc=(p,x,y,z,r,R,h,c,n=10,map,u=1,v=1)=>stamp(p,geometry('d'+n+'/'+r+'/'+R,
    ()=>new T.CylinderGeometry(r,R,1,n)),x,y,z,1,h,1,c,map,u,v)
  const hoop=(p,x,y,z,r,tube,c,n=16,v=5,arc=tau)=>stamp(p,geometry('h'+[n,r,tube,v,arc].join('/'),
    ()=>new T.TorusGeometry(r,tube,v,n,arc)),x,y,z,1,1,1,c)
  const rod=(p,A,B,r,c,end=r,n=6)=>{
    const a=vec(...A),b=vec(...B),diff=b.clone().sub(a),h=diff.length()
    if(h<1e-6)return
    const m=new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(vec(0,1,0),diff.normalize()))
    m.setPosition(a.lerp(b,.5))
    disc({...p,matrix:p.matrix.clone().multiply(m)},0,0,0,end,r,h,c,n)
  }
  const line=(p,pts,r,c,n=5)=>{for(let i=1;i<pts.length;i++)rod(p,pts[i-1],pts[i],r,c,r,n)}
  function poly(p,pts,c,map=rough,coords=[[0,0],[1,0],[1,1],[0,1]]){
    const b=bucket(p,map),off=b.pos.length/3
    color.set(c)
    pts.forEach((q,i)=>{
      P.set(...q).applyMatrix4(p.matrix)
      b.pos.push(P.x,P.y,P.z);b.rgb.push(color.r,color.g,color.b);b.uv.push(...(coords[i]||[0,0]))
      if(i>1)b.idx.push(off,off+i-1,off+i)
    })
  }
  const star=(p,x,y,z,r,c=butter,n=5)=>{
    const point=i=>[x+sin(i*PI/n)*r*(i%2?.43:1),y+cos(i*PI/n)*r*(i%2?.43:1),z]
    for(let i=0;i<2*n;i++)poly(p,[[x,y,z+r*.23],point(i),point(i+1)],i%2?c:color.set(c).multiplyScalar(.78).getHex())
  }
  const glowMap=tex(96,96,g=>{
    const grad=g.createRadialGradient(48,48,0,48,48,48)
    for(const [r,a] of [[0,1],[.09,.89],[.22,.45],[.45,.165],[.74,.061],[1,0]])grad.addColorStop(r,'rgba(255,255,255,'+a+')')
    g.fillStyle=grad;g.fillRect(0,0,96,96)
  })
  glowMap.alpha=1
  const glow=(p,x,y,z,r,c=butter)=>face(p,x,y,z,r*2,r*2,glowMap,c)
  // 360° sky, generated at world creation. The scattered clouds are painted
  // in angular coordinates so the horizon remains visible from any route.
  let sky
  function dome(top,horizon,fog=horizon,density=.017,night=false,sun=[-.2,.47,.079,0xfffcc5],clouds=1){
    scene.background=new T.Color(horizon);scene.fog=new T.FogExp2(fog,density)
    const rgb=c=>[16,8,0].map(n=>(c>>n)&255),a=rgb(top),b=rgb(horizon)
    const map=raster(768,320,(x,y)=>{
      const alt=(160-y)*PI/320,u=x/24,v=y/6,Y=max(0,alt)
      const s=1-Math.exp(-Y*3.85)
      const n=.52*noise(u,v,32)+.25*noise(2*u,2*v,64)+.15*noise(u*4,v*4)+.08*noise(u*8,v*8)
      const t=sat((n-.676+.1*max(0,1-abs(alt-.18)*3))*21)*sat((alt+.06)*9)*clouds
      const glint=(rand()-.5)*5,star=night&&rand()>.994&&alt>0
      const glow=sat(.82+(n-.68)*1.1+(alt-.22)*.32+noise(u,v*3)*.23)
      return [0,1,2].map(j=>{
        const c=b[j]+(a[j]-b[j])*s,high=night?c+47:[234*glow+21,196*glow+59,124*glow+131][j]
        return star?235+rand()*20:(c+(high-c)*t+glint)
      })
    })
    sky=new T.Mesh(new T.SphereGeometry(112,48,24),new T.MeshBasicMaterial({map,depthWrite:false,fog:false,side:T.BackSide}))
    sky.renderOrder=-10;scene.add(sky)
    if(sun){
      const [x,y,r,c]=sun
      const icon=tex(128,128,g=>{
        const grad=g.createRadialGradient(64,64,0,64,64,64)
        for(const [s,a] of [[0,1],[.264,1],[.272,.42],[.43,.15],[.74,.05],[1,0]])grad.addColorStop(s,'rgba(255,255,255,'+a+')')
        g.fillStyle=grad;g.fillRect(0,0,128,128);g.strokeStyle='#ffffdc32'
        for(const r of [32,49]){g.beginPath();g.arc(64,64,r,0,tau);g.stroke()}
      })
      const obj=new T.Sprite(new T.SpriteMaterial({map:icon,color:c,depthWrite:false,fog:false,transparent:true}))
      obj.renderOrder=-7;obj.position.set(64*x,64*y,-64);obj.scale.setScalar(r*480)
      sky.add(obj)
    }
    return sky
  }
  const blocks=[],hotspots=[],updates=[]
  function solid(x,z,w,d){blocks.push([x-w/2,z-d/2,x+w/2,z+d/2])}
  const actions=[],response={}
  function action(label,x,y,z,key,line,alt,radius=4.55){
    hotspots.push({label,pos:[x,y,z],radius})
    actions.push({key,line,alt,at:-1000,count:0})
  }
  const tick=fn=>updates.push(fn)
  function world(end,width,pitch=.052,back=5.3){
    finish()
    let clock=0
    const fx=actions.map(()=>({on:false,value:0,pulse:0,age:1e3}))
    return {
      spawn:[0,0,0,pitch],door:[0,-end,0],bounds:[-width,-end-.4,width,back],blocks,hotspots,
      activate(i){
        const item=actions[i]
        if(!item)return false
        item.at=clock;item.count++
        return item.count%2?item.line:item.alt
      },
      update(t,x,z,yaw,pitch){
        clock=t
        if(sky)sky.position.set(x,0,z)
        actions.forEach(({count,at},i)=>{
          const f=fx[i]
          f.on=!!(count%2);f.age=t-at
          f.value=f.on?smooth(f.age*.8):count?1-smooth(f.age*.8):0
          f.pulse=sin(PI*sat(f.age*.55))
        })
        for(const fn of updates)fn(t,fx[0],fx[1],x,z,yaw,pitch)
      },
      state(){return {...response,...Object.fromEntries(actions.flatMap(({key,count})=>[[key,!!(count%2)],[key+'Count',count]]))}}
    }
  }
  return {scene,spec,base,at,move,finish,box,face,carpet,shade,ball,disc,hoop,rod,line,poly,star,glow,
    rand,dice,pick,pattern,label,tex,raster,dome,solid,blocks,response,action,tick,world}
}
