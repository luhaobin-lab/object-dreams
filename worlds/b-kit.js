import * as T from 'three'

// Small print shop. Each dream owns its paper, pigment, light and geometry.
export const {PI,sin,cos,abs,max,min,sqrt,floor,pow,atan2,exp}=Math
export const tau=PI*2, H=PI/2, sides=[-1,1], ink=0x211b32, ivory=0xfff1ce, brass=0xffb947, white=0xffffff
export const clip=v=>min(1,max(0,v)), smooth=v=>clip(v)**2*(3-2*clip(v)), rem=(x,y)=>x-y*floor(x/y)
export const V=(...p)=>new T.Vector3(...p)
export const at=(m,x,y,z,rz=0,ry=0,rx=0,s=1)=>m.clone().multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z).scale(V(s,s,s)))
export const I=new T.Matrix4()
export const tint=(col,value)=>new T.Color(col).multiplyScalar(value)
export const mix=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t)
export const rgb=(c,n=1)=>[(c>>16)*n,((c>>8)&255)*n,(c&255)*n]

export function press(scene,spec){
  let seed=spec.seed
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296
  const r=(a,b)=>a+(b-a)*rand(), pick=arr=>arr[floor(arr.length*rand())]
  const values=Float32Array.from({length:4096},rand)
  function noise(x,y,n=64){
    const a=floor(x),b=floor(y),u=x-a,v=y-b
    const sample=j=>values[(j&n-1)*64+(a&n-1)]*(1-u)+values[(j&n-1)*64+(a+1&n-1)]*u
    return sample(b)*(1-v)+sample(b+1)*v
  }
  function canvas(w,h,paint,alpha=false){
    const c=document.createElement('canvas');c.width=w;c.height=h
    paint(c.getContext('2d'),w,h)
    const t=new T.CanvasTexture(c)
    t.magFilter=T.NearestFilter;t.minFilter=T.NearestMipmapLinearFilter
    t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace
    t.translucent=alpha
    return t
  }
  function image(w,h,fn,alpha=false){
    return canvas(w,h,g=>{
      const d=g.createImageData(w,h)
      for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++){
        const c=fn(x,y)
        d.data[i++]=c[0];d.data[i++]=c[1];d.data[i++]=c[2];d.data[i++]=c[3]??255
      }
      g.putImageData(d,0,0)
    },alpha)
  }
  function sign(main,color,bg,sub='',w=128,h=48){
    return canvas(w,h,g=>{
      g.fillStyle=bg;g.fillRect(0,0,w,h)
      g.strokeStyle=color;g.strokeRect(2.5,2.5,w-5,h-5)
      g.textAlign='center';g.fillStyle=color
      g.font='italic 900 '+floor(h*(sub?.53:.72))+'px Arial'
      g.fillText(main,w/2,h*(sub?.59:.75),w-14)
      if(sub){g.font='bold '+floor(h*.215)+'px monospace';g.fillText(sub,w/2,h*.85,w-10)}
      for(let i=0;i<w*h*.08;i++){g.fillStyle=rand()<.6?'#fbeec63d':'#412b3927';g.fillRect(rand()*w,rand()*h,1,1)}
    })
  }
  const grit=image(48,48,(x,y)=>rgb(white,.83+.16*rand()+noise(x/5,y/5)*.13))
  const stain=image(64,64,(x,y)=>[255,255,255,185*clip((1-Math.hypot(x-32,y-32)/32)*1.7)],true)
  const wood=image(128,128,(x,y)=>rgb(white,.68+noise(x/16,y*.5+sin(x/18))*.28+noise(x/8,y/2)*.16+.14*rand()-(y%16<1?.37:0)))
  const grid=(c,d=c,n=2,b=.44)=>image(128,128,(x,y)=>{
    const s=128/n,i=x%s,j=y%s
    const k=i<1||j<1?b:i<2||j<2?1.13:1
    return rgb((floor(x/s)+floor(y/s))%2?c:d,k*(.73+noise(x/8,y/8)*.24+rand()*.19+.06*sin(floor(x/s)+4*floor(y/s))))
  })
  const motes=[], parts=new Map(), materials=new Map()
  const base=new T.BoxGeometry(),paper=new T.PlaneGeometry()
  let pack=new Map()
  function layer(map){
    if(!pack.has(map))pack.set(map,{p:[],c:[],u:[],i:[]})
    return pack.get(map)
  }
  const pt=V(), normal=V(), col=new T.Color()
  function put(m,g,x,y,z,w,h,d,c,map=grit,u=1,v=1,lit=true){
    const a=layer(map),k=a.p.length/3,A=g.attributes,J=g.index
    col.set(c)
    for(let j=0;j<A.position.count;j++){
      pt.fromBufferAttribute(A.position,j)
      pt.set(x+w*pt.x,y+h*pt.y,z+d*pt.z).applyMatrix4(m)
      normal.fromBufferAttribute(A.normal,j).transformDirection(m)
      const l=lit?max(.18,.76+.33*normal.y-.26*normal.x+.17*normal.z):1.1
      a.p.push(pt.x,pt.y,pt.z);a.c.push(l*col.r,l*col.g,l*col.b);a.u.push(u*A.uv.getX(j),v*A.uv.getY(j))
    }
    for(let j=0;j<(J?.count??A.position.count);j++)a.i.push(k+(J?J.getX(j):j))
  }
  function quad(m,a,b,c,d,color,map=grit,u=1,v=1){
    const f=layer(map),k=f.p.length/3
    col.set(color)
    for(const p of [a,b,c,d]){
      pt.fromArray(p).applyMatrix4(m)
      f.p.push(pt.x,pt.y,pt.z);f.c.push(col.r,col.g,col.b)
    }
    f.u.push(0,0,u,0,u,v,0,v);f.i.push(k,k+1,k+2,k+2,k+3,k)
  }
  function flush(parent,count=0){
    for(const [map,a] of pack){
      const g=new T.BufferGeometry()
      for(const [name,k,n] of [['position','p',3],['color','c',3],['uv','u',2]])g.setAttribute(name,new T.Float32BufferAttribute(a[k],n))
      g.setIndex(a.i)
      if(!materials.has(map)){
        const mat=new T.MeshBasicMaterial({map,side:T.DoubleSide,vertexColors:true})
        if(map.translucent){mat.transparent=true;mat.depthWrite=false;mat.forceSinglePass=true}
        materials.set(map,mat)
      }
      const mesh=count?new T.InstancedMesh(g,materials.get(map),count):new T.Mesh(g,materials.get(map))
      if(count)mesh.frustumCulled=false
      parent.add(mesh)
    }
  }
  function moving(build,count=0,parent=scene){
    const save=pack;pack=new Map()
    const g=new T.Group()
    build(I);flush(g,count);parent.add(g);pack=save
    return g
  }
  // A flock shares geometry even when the original combines a decal with a carved body.
  function flock(count,build,animate){
    const g=moving(build,count)
    const objs=Array.from({length:count},()=>new T.Object3D())
    motes.push((t,a,b,x,z,yaw,pitch)=>{
      if(!g.visible)return
      for(let i=0;i<count;i++){
        const o=objs[i]
        animate(o,i,t,a,b,x,z,yaw,pitch);o.updateMatrix()
        for(const m of g.children)m.setMatrixAt(i,o.matrix)
      }
      for(const m of g.children)m.instanceMatrix.needsUpdate=true
    })
    return g
  }
  function shape(id,gen){if(!parts.has(id))parts.set(id,gen());return parts.get(id)}
  const box=(m,x,y,z,w,h,d,c,map,u,v)=>put(m,base,x,y,z,w,h,d,c,map,u,v)
  const card=(m,x,y,z,w,h,c=white,map,u,v)=>put(m,paper,x,y,z,w,h,1,c,map,u,v,false)
  const floorAt=(m,x,y,z,w,d,c,map,u,v)=>card(at(m,x,y,z,0,0,-H),0,0,0,w,d,c,map,u,v)
  const shadow=(m,x,z,w,d,y=.014,c=0x35203b)=>floorAt(m,x,y,z,w,d,c,stain)
  const ball=(m,x,y,z,w,h,d,c,n=10,map,lit=true)=>put(m,shape('s'+n,()=>new T.SphereGeometry(1,n,Math.ceil(n*.58))),x,y,z,w,h,d,c,map,1,1,lit)
  const can=(m,x,y,z,top,btm,h,c,n=12,map,u,v)=>put(m,shape('c'+(top/btm).toFixed(4)+'-'+n,()=>new T.CylinderGeometry(top/btm,1,1,n)),x,y,z,btm,h,btm,c,map,u,v)
  const disc=(m,x,y,z,rad,c,n=22,map)=>put(m,shape('d'+n,()=>new T.CircleGeometry(1,n)),x,y,z,rad,rad,1,c,map,1,1,false)
  const ring=(m,x,y,z,rad,tube,c,n=20,k=5)=>put(m,shape('r'+(tube/rad).toFixed(4)+'-'+n+'-'+k,()=>new T.TorusGeometry(1,tube/rad,k,n)),x,y,z,rad,rad,rad,c)
  function rod(m,a,b,r,c,s=r,n=6){
    const start=V(...a),dir=V(...b).sub(start),len=dir.length()
    const local=new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize())).setPosition(start)
    can(m.clone().multiply(local),0,len/2,0,s,r,len,c,n)
  }
  function cable(m,fn,r,c,n=24,width=.04){
    let a=fn(0)
    for(let j=1;j<=n;j++){
      const b=fn(j/n)
      if(width)quad(m,a,b,[b[0],b[1]+width,b[2]],[a[0],a[1]+width,a[2]],c)
      else rod(m,a,b,r,c,r,5)
      a=b
    }
  }
  function sky(top,horizon,density=.028,stars=false,cloud=1){
    scene.background=new T.Color(horizon);scene.fog=new T.FogExp2(horizon,density)
    const start=rgb(top),end=rgb(horizon)
    const map=image(640,256,(x,y)=>{
      const h=clip(1-y/128),s=clip(1-exp(-6*h)),v=max(.09,h)*2.4,th=tau*x/640
      const u=cos(th)*6/v+9,j=sin(th)*6/v+21
      const p=noise(u,j)*.47+noise(u*2,j*2)*.31+noise(u*4,j*4)*.145+noise(u*8,j*8)*.075
      const f=clip((p-.575)*7)*clip(h*9)*cloud
      const grain=r(-3,3),l=stars&&rand()>.997&&h>.03?1:0
      return end.map((a,i)=>grain+((a+(start[i]-a)*s)*(1-f)+(232+55*(p-.56))*f)*(1-l)+255*l)
    })
    map.wrapT=T.ClampToEdgeWrapping
    const dome=new T.Mesh(new T.SphereGeometry(93,40,20),new T.MeshBasicMaterial({map,side:T.BackSide,fog:false,depthWrite:false}))
    dome.renderOrder=-9;scene.add(dome)
    return dome
  }
  function glow(x,y,z,size,c,opacity=.7){
    const light=canvas(64,64,g=>{
      const f=g.createRadialGradient(32,32,0,32,32,32)
      f.addColorStop(0,'#ffffff');f.addColorStop(.31,'#ffffff59');f.addColorStop(1,'#ffffff00')
      g.fillStyle=f;g.fillRect(0,0,64,64)
    })
    const s=new T.Sprite(new T.SpriteMaterial({map:light,color:c,opacity,depthWrite:false,blending:T.AdditiveBlending}))
    s.position.set(x,y,z);s.scale.set(size,size,1);scene.add(s);return s
  }
  function hills(y,c,radius=38,height=8,count=48){
    const point=i=>{
      const th=tau*i/count
      return [cos(th)*radius,y+height*(.28+.20*cos(7*th)+.32*noise(32*cos(th),32*sin(th))+.2*sin(4*th)),sin(th)*radius]
    }
    for(let i=0;i<count;i++){
      const p=point(i),q=point(i+1)
      quad(I,[p[0],-15,p[2]],[q[0],-15,q[2]],q,p,tint(c,1+.2*sin(i)))
    }
  }
  const readings={},blocks=[],hotspots=[],counts=[0,0],when=[-1e7,-1e7],answers=[],names=[]
  const block=(x,z,w,d)=>blocks.push([x-w/2,z-d/2,x+w/2,z+d/2])
  const touch=(pos,label,line,name,radius=3.86)=>{
    hotspots.push({pos,label,radius});answers.push(line);names.push(name)
  }
  const tick=fn=>motes.push(fn)
  // Souvenirs float aside as the walker reaches them, leaving the full central lane clear.
  function drift(g,side,z,extra=.75){
    const body=new T.Group();body.add(g);scene.add(body)
    tick((t,a,b,x,p)=>{body.position.x=extra*side*(1-smooth((abs(p-z)-1.25)/2.05))})
    return body
  }
  let time=0
  function done(width,depth=16,pitch=.067,back=5){
    flush(scene)
    // Buffers have been copied to typed attributes. Drop temporary JS arrays and shape caches.
    pack.clear();parts.clear();materials.clear()
    return {spawn:[0,0,0,pitch],door:[0,-depth,0],bounds:[-width,-depth-.49,width,back],blocks,hotspots,
      update(t,x=0,z=0,yaw=0,p=0){time=t;for(const fn of motes)fn(t,t-when[0],t-when[1],x,z,yaw,p)},
      activate(i){if(i!==0&&i!==1)return false;when[i]=time;counts[i]++;return answers[i]},
      state(){return {[names[0]]:counts[0],[names[1]]:counts[1],recent:when.map(w=>time-w<6),...readings}}
    }
  }
  return {scene,spec,readings,rand,r,pick,noise,canvas,image,sign,grit,wood,grid,put,quad,moving,flock,box,card,floorAt,shadow,ball,can,disc,ring,rod,cable,sky,glow,hills,block,touch,counts,tick,done,drift}
}
