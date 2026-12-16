import * as T from 'three'

// The sea borrows one extra floor of the building every time the windows open.
export function build(scene,spec){
  const {PI,sin,cos,floor,abs,max,min,pow}=Math, tau=2*PI
  let seed=spec.seed|0
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296
  const clamp=n=>min(1,max(0,n)), smooth=n=>clamp(n)**2*(3-2*clamp(n))
  const table=Float32Array.from({length:16384},rand)
  function noise(u,v,N=128){
    const i=floor(u),j=floor(v),x=u-i,y=v-j
    const row=l=>table[(l&(N-1))*128+(i&(N-1))]*(1-x)+table[(l&(N-1))*128+((i+1)&(N-1))]*x
    return row(j)*(1-y)+row(j+1)*y
  }
  function canvas(w,h,draw){
    const c=document.createElement('canvas')
    c.width=w;c.height=h
    draw(c.getContext('2d'),w,h)
    const tex=new T.CanvasTexture(c)
    tex.wrapS=tex.wrapT=T.RepeatWrapping
    tex.colorSpace=T.SRGBColorSpace
    tex.magFilter=T.NearestFilter
    tex.minFilter=T.NearestMipmapLinearFilter
    return tex
  }
  const paint=(w,h,fn)=>canvas(w,h,g=>{
    const pixels=g.createImageData(w,h)
    for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++){
      const p=fn(x,y)
      pixels.data[i++]=p[0];pixels.data[i++]=p[1];pixels.data[i++]=p[2];pixels.data[i++]=p[3]??255
    }
    g.putImageData(pixels,0,0)
  })
  const rgb=(h,f=1)=>[(h>>16)*f,(h>>8&255)*f,(h&255)*f]
  const shade=(h,f)=>new T.Color(h).multiplyScalar(f)
  const V=(x,y,z)=>new T.Vector3(x,y,z)
  const mesh=(parent,geo,params)=>{
    const m=new T.Mesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide,...params}))
    parent.add(m)
    return m
  }
  const group=(parent,x=0,y=0,z=0)=>{
    const obj=new T.Group()
    parent.add(obj);obj.position.set(x,y,z)
    return obj
  }
  // Batch fixed geometry by material; no meshes per floor / item.
  function batch(){
    const pos=[],colors=[],uv=[],idx=[]
    function vert(p,c,u,v){
      const col=c?.isColor?c:new T.Color(c)
      pos.push(...p);colors.push(col.r,col.g,col.b);uv.push(u,v)
    }
    function quad(a,b,c,d,col=0xffffff,u=1,v=1){
      const i=pos.length/3
      vert(a,col,0,0);vert(b,col,u,0);vert(c,col,u,v);vert(d,col,0,v)
      idx.push(i,i+1,i+2,i,i+2,i+3)
    }
    function grid(nx,ny,fn){
      let id=pos.length/3
      for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
        const [p,c,u,v]=fn(i/nx,j/ny,i,j)
        vert(p,c,u??i/nx,v??j/ny)
        if(i&&j)idx.push(id-nx-2,id-nx-1,id,id-nx-2,id,id-1)
        id++
      }
    }
    function box(x,y,z,w,h,d,c){
      const A=x-w/2,B=x+w/2,C=y-h/2,D=y+h/2,E=z-d/2,F=z+d/2
      quad([A,C,F],[B,C,F],[B,D,F],[A,D,F],shade(c,.87))
      quad([B,C,E],[A,C,E],[A,D,E],[B,D,E],shade(c,.76))
      quad([A,C,E],[A,C,F],[A,D,F],[A,D,E],shade(c,.66))
      quad([B,C,F],[B,C,E],[B,D,E],[B,D,F],shade(c,.78))
      quad([A,D,F],[B,D,F],[B,D,E],[A,D,E],shade(c,1.09))
      quad([A,C,E],[B,C,E],[B,C,F],[A,C,F],shade(c,.42))
    }
    function rod(a,b,r,s,c,n=7){
      const center=V(...a),delta=V(...b).sub(center),along=delta.clone().normalize()
      const right=V(0,0,1).cross(along)
      if(right.length()<.02)right.set(1,0,0)
      right.normalize()
      const up=along.clone().cross(right)
      grid(n,1,(u,t)=>{
        const rot=right.clone().multiplyScalar(cos(u*tau)).addScaledVector(up,sin(u*tau))
        const light=.72+.36*rot.y+.2*rot.x+.15*rot.z
        return [center.clone().addScaledVector(delta,t).addScaledVector(rot,t?s:r).toArray(),shade(c,light)]
      })
    }
    function finish(parent=scene,mat={}){
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      g.setIndex(idx)
      return mesh(parent,g,{vertexColors:true,...mat})
    }
    return {quad,grid,box,rod,finish}
  }
  const still=batch(), wood=batch(), walls=batch(), rail=batch(), road=batch()
  // Deep ultraviolet zenith, washed-out horizon, star points, lateral cloud streaks.
  const domeTex=paint(512,128,(x,y)=>{
    x*=2;y*=2
    const pitch=(256-y)*PI/512
    const t=clamp(pitch/.46),a=x*tau/1024-PI/2
    let col=t<.23?[230-105*t/.23,255-101*t/.23,255]:[125-96*(t-.23)/.77,154*(1-t)/.77,255-100*(t-.23)/.77]
    const cloudX=cos(a)*.95/max(pitch,.02)+3.8, cloudY=sin(a)*1.39/max(pitch,.02)+.52
    let fog=.62*noise(cloudX,cloudY)+.22*noise(cloudX*3,cloudY*3)+.11*noise(cloudX*7,cloudY*7)+.05*noise(cloudX*13,cloudY*13)
    fog=clamp((fog-.56)*3.4)*smooth((pitch-.1)/.25)

    return col.map((v,i)=>v*(1-fog)+fog*[255,246,243][i])
  })
  domeTex.wrapT=T.ClampToEdgeWrapping;domeTex.magFilter=T.LinearFilter
  const sky=mesh(scene,new T.SphereGeometry(113,48,18,0,tau,0,PI*.5),{map:domeTex,depthWrite:false,fog:false})
  sky.renderOrder=-5
  const stars=[]
  for(let i=0;i<420;i++){
    const a=table[i]*tau,lat=.33+table[i+540]*.55
    stars.push(90*cos(a)*cos(lat),90*sin(lat),90*sin(a)*cos(lat))
  }
  const constellations=new T.BufferGeometry()
  constellations.setAttribute('position',new T.Float32BufferAttribute(stars,3))
  const night=new T.Points(constellations,new T.PointsMaterial({size:1.26,sizeAttenuation:false,color:0xfffbeb,fog:false}))
  sky.add(night)
  scene.background=new T.Color(0xe6fbff)
  scene.fog=new T.FogExp2(0xd9f2ff,.018)
  // Twin wave layers use different drifting scales. Light fades to the sky offshore.
  const wave=paint(128,128,(x,y)=>{
    const f=(noise(x*.125,y*.125,16)*.65+noise(x*.25,y*.25,32)*.25+noise(x/2,y/2,64)*.1)
    return [68+160*f*f,78+160*f*f,167+140*f*f]
  })
  wave.repeat.set(14,52)
  wave.magFilter=T.LinearFilter
  const ocean=group(scene)
  const sea=mesh(ocean,new T.PlaneGeometry(210,210),{map:wave})
  sea.rotation.x=-PI/2
  const ripples=wave.clone();ripples.repeat.set(18,85)
  const sea2=mesh(ocean,sea.geometry,{map:ripples,transparent:true,opacity:.45,depthWrite:false})
  sea2.rotation.x=-PI/2;sea2.position.y=.02
  // Apartment parquet was varnished in uneven strips, each a different age.
  const parquet=paint(128,128,(x,y)=>{
    x*=2;y*=2
    const a=x>>6,b=y>>6,t=(a+b)%2===0
    const u=t?x:y,v=t?y:x,s=(u>>6)*29+(v>>4)*67,offset=table[s]*8
    const f=.63+table[s]*.34+.16*noise(u*.068+offset,v*1.04,128)+.1*rand()
    const f1=(u%64===0 || v%16===0)?.55:(v%16===2?1.11:1)
    return rgb(0xe4a26a,f*f1)
  })
  function floorPart(x1,x2,z1,z2){
    wood.grid(6,9,(u,v)=>{
      const x=x1+(x2-x1)*u,z=z1+(z2-z1)*v
      const light=.63+.39*smooth((-z+4)/9)+.08*noise(x,z)
      return [[x,0,z],shade(0xffffff,light),x*.42,-z*.42]
    })
    still.box((x1+x2)/2,-.145,(z1+z2)/2,x2-x1,.28,z2-z1,0xe3dfd3)
  }
  floorPart(-4.6,4.6,-3.96,6.5)
  floorPart(-1.46,1.46,-16.65,-3.95)
  wood.finish(scene,{map:parquet})
  // Two sides of the old family flat remain. The room faces an open sea.
  const plaster=paint(96,96,(x,y)=>{
    const n=noise(x/3,y/3,32)*.14+noise(x*2/3,y*2/3,64)*.09+rand()*.09
    return rgb(0xfffaf8,.81+n)
  })
  const wall=(x1,z1,x2,z2,h,c)=>{
    walls.quad([x1,0,z1],[x2,0,z2],[x2,h,z2],[x1,h,z1],c,2,1)
    still.box((x1+x2)/2,.135,(z1+z2)/2,abs(x1-x2)+.055,.27,abs(z1-z2)+.055,0x458e93)
  }
  wall(-4.58,6.5,-4.58,-3.86,4.15,0xb7e9e3)
  wall(4.58,-3.86,4.58,6.5,4.15,0xa2ced6)
  wall(-4.58,6.5,4.58,6.5,4.15,0xb6c5db)
  still.box(0,4.20,1.3,9.25,.12,10.45,0xd8edff)
  for(const s of [-1,1]){
    wall(1.31*s,-3.78,4.58*s,-3.78,4.15,0xe2f9ea)
    still.box(s*1.32,2,-3.76,.13,4,.27,0xf9f5ec)
    still.box(s*1.41,2,-3.60,.1,4,.09,0x478794)
    still.box(s*1.28,2,-3.67,.1,4,.09,0xaaddca)
  }
  still.box(0,3.97,-3.78,2.73,.26,.27,0xe7edeb)
  still.box(0,3.83,-3.67,2.77,.07,.17,0x478794)
  walls.finish(scene,{map:plaster})
  // Frames slide apart like a sash. The middle is already open far enough to walk through.
  const panes=[],curtains=[],lines=[]
  for(const s of [-1,1]){
    const pane=group(scene,s*.68,0,-3.7),p=batch()
    for(const x of [0,.59*s]){
      p.box(x,1.92,0,.069,3.84,.072,0x4d897d)
      p.box(x+.02,1.92,.045,.046,3.84,.04,0xe4f5e5)
    }
    for(const y of [.09,1.05,3.1,3.79])p.box(.29*s,y,0,.59,.072,.065,0xd2e8da)
    p.box(.083*s,1.43,.12,.055,.36,.055,0xb47743)
    for(const y of [1.28,1.58])p.box(.044*s,y,.076,.105,.03,.091,0xf5d687)
    p.finish(pane)
    const glass=mesh(pane,new T.PlaneGeometry(.585,3.71),{transparent:true,opacity:.17,color:0x8ddbf2,depthWrite:false})
    glass.position.set(.295*s,1.94,0)
    panes.push(pane)
    const drape=batch()
    drape.grid(36,6,(u,v)=>{
      const f=sin(u*7*tau+.18*cos(v*tau)), t=sin(v*4)
      return [[s*(.79*u+.97+.18*t),.16+3.89*v+.067*cos(u*3*tau)*max(0,1-v*5),-3.44+.062*f+.12*t],
        shade(0xfffefa,.95+.18*f-.04*t)]
    })
    const curtain=drape.finish(scene,{opacity:.85,transparent:true,depthWrite:false})
    curtains.push(curtain)
  }
  // Tiled balcony fronts.
  const glassTex=canvas(160,128,(g,w,h)=>{
    g.fillStyle='#faf2e0';g.fillRect(0,0,w,h)
    for(const a of [9,95]){
      g.fillStyle='#9b9a89';g.fillRect(a,19,56,100)
      g.fillStyle='#f9f7df';g.fillRect(a+2,18,55,98)
      for(let j=0;j<2;j++){
        const x=a+5+24*j
        const grad=g.createLinearGradient(0,22,0,97);grad.addColorStop(0,'#313953');grad.addColorStop(1,'#8095a8')
        g.fillStyle=grad;g.fillRect(x,22,22,90)
        for(let i=0;i<8;i++){
          g.fillStyle='rgba(255,255,240,'+(.2+rand()*.5)+')'
          g.fillRect(x+floor(i/4)*10+i*1.36,23,1.45,81)
        }
        g.fillStyle='#f2e7cc';g.fillRect(x,43,22,2)
      }
    }
    const raw=g.getImageData(0,0,w,h)
    for(let i=0;i<raw.data.length;i+=4){
      const n=(rand()-.58)*27
      for(let j=0;j<3;j++)raw.data[i+j]+=n
    }
    g.putImageData(raw,0,0)
  })
  const metal=canvas(64,48,(g,w,h)=>{
    for(let i=0;i<8;i++){
      g.fillStyle='#64727f';g.fillRect(i*8,0,3,48)
      g.fillStyle='#e3e6eb';g.fillRect(i*8,0,1.5,48)
    }
    g.fillStyle='#649490';g.fillRect(0,0,w,4)
    g.fillStyle='#e6f5e6';g.fillRect(0,0,w,1)
    g.fillStyle='#d3e2d3';g.fillRect(0,8,w,1)
  })
  function guard(x1,z1,x2,z2,y,h=1){
    const w=Math.hypot(x2-x1,z2-z1)
    rail.quad([x1,y,z1],[x2,y,z2],[x2,y+h,z2],[x1,y+h,z1],0xffffff,Math.round(w*.5),1)
    still.box((x1+x2)/2,y+h,(z1+z2)/2,abs(x1-x2)+.052,.071,abs(z1-z2)+.052,0xf3f1da)
  }
  for(const s of [-1,1])guard(1.41*s,-3.99,1.41*s,-16.53,0,.81)
  const floorTints=[0xf3e6c9,0xf6d7bd,0xf8ebd1,0xd4dfcf,0xe8d3b4]
  function tower(x,z,base,n,span,s){
    const width=span*5.6,Y=base+n*3.3
    const a=z-width*.5,b=z+width*.5,front=x-1.34*s
    const c=floorTints[floor(rand()*floorTints.length)]
    still.box(x+3*s,(Y+base)/2,z,5.97,Y-base,width,c)
    road.quad([x,base,b],[x,base,a],[x,Y,a],[x,Y,b],c,span,n)
    for(let j=0;j<n;j++){
      const y=base+j*3.3
      still.box(x-.72*s,y,z,1.49,.22,width,0xddddce)
      guard(front,a,front,b,y+.12)
      guard(front,b,x,b,y+.12)
      guard(front,a,x,a,y+.12)
      for(let k=0;k<span;k++){
        const h=a+5.6*k
        still.box(x-.68*s,y+1.6,h+.08,1.42,3.25,.12,c)
        // air conditioner with vents
        still.box(x-.32*s,y+.55,h+2.86,.58,.88,1.01,0xfff4ce)
        still.box(x-.63*s,y+.55,h+2.86,.052,.62,.73,0x849392)
        if(rand()<.42&&j>=1){
          const color=rand()>.5?0xe78056:0x4ac4b0
          for(let r=0;r<10;r++)still.box(x-.89*s,y+2.95,h+.3+r*.55,1.9,.14,.55,r%2?0xffffee:color)
        }
      }
    }
    still.box(x+2*s,Y+.11,z,8.1,.22,width+.22,0xd2dedc)
    still.box(x+1.7*s,Y+.84,z+1.4,2.4,1.4,2.9,c)
    for(let j=0;j<5;j++)still.box(x+(j+1)*s,Y-1.33,b+.014,.65,1.6,.05,0x718a99)
  }
  tower(-5.47,-17.1,-4.2,5,3,-1)
  tower(5.7,-17.9,-5.3,4,3,1)
  tower(-8.7,-36,-5.3,4,3,-1)
  tower(11,-40,-4.3,5,3,1)
  tower(-25,-18,-4.3,7,2,-1)
  tower(31,-12,-5.7,6,4,1)
  tower(12,.5,-6,3,2,1)
  tower(-16,2,-7,6,3,-1)
  road.finish(scene,{map:glassTex})


  // Clothes float in the breeze above the courtyard, never falling into the sea.
  function clothes(x1,y,z1,x2,z2,count){
    const rack=batch()
    const dx=x2-x1,dz=z2-z1
    const path=(t,v,u)=>[x1+t*dx+dz*.025*sin(v*PI)*u,y-.45*sin(t*PI)-v,z1+t*dz-dx*.025*sin(v*PI)*u]
    let last=[x1,y,z1]
    for(let i=1;i<=12;i++){
      const p=path(i/12,0,0)
      still.rod(last,p,.012,.012,0x514e55,4);last=p
    }
    for(let i=0;i<count;i++){
      const col=[0xfdf9fe,0xf9ecea,0xfff8ed,0x84b8eb,0xfffafa,0xffd8af][i%6]
      const span=.92/count,offset=(i+.04)/count,height=.95+.38*rand()
      const tshirt=i%3===1
      rack.grid(8,7,(u,v)=>{
        const width=tshirt?(v<.35?1:.66):.89
        const w=(u-.5)*width+.5,t=offset+w*span
        const step=sin(PI*u*5+.7*v)
        const pos=path(t,v*height+.037*cos(u*PI*5)*v,step*.46+1.4)
        return [pos,shade(col,.92+step*.1-.2*(1-v))]
      })
      for(const u of [.16,.79]){
        const p=path(offset+u*span,0,0)
        still.box(p[0],p[1],p[2],.066,.16,.059,0x99694d)
      }
    }
    lines.push(rack.finish())
  }
  clothes(-4,8.95,-9.7,4.3,-12.4,9)
  clothes(-4.3,5.5,-16.4,4.6,-21,10)
  clothes(-4.3,2.35,-10,-2.7,-14,4)
  clothes(4.2,4.48,-10,2.3,-14,4)
  // Loose balconies and potted palms beyond the rail.
  function palm(x,y,z,h,scale=1){
    const bend=.58*scale, r=.14*scale
    still.rod([x,y,z],[x,y+.45,z],.21,.32,0xb15640,9)
    still.rod([x,y+.42,z],[x,y+.54,z],.36,.36,0xe78456,9)
    still.rod([x,y+.546,z],[x,y+.539,z],.35,.01,0x644131,9)
    let a=[x,y+.44,z]
    for(let i=1;i<=9;i++){
      const t=i/9,b=[x+bend*t*t,y+.44+h*t,z-.16*t]
      still.rod(a,b,r*(1-.42*t),r*(.92-.42*t),i%2?0xb78e61:0x996a43,7)
      a=b
    }
    for(let i=0;i<11;i++){
      const gamma=i*2.4,dx=cos(gamma),dz=sin(gamma)
      const span=(1.44+.77*rand())*scale,high=i/15
      still.grid(2,6,(u,v)=>{
        const d=v*span*(1-high*.5),w=(u-.5)*.39*span*pow(sin(v*PI),.6)
        return [[a[0]+dx*d+dz*w,a[1]+span*(.93*v-(1.28-high)*v*v)-abs(w)*.59,a[2]+dz*d-dx*w],
          shade(u<.1?0x2a6945:u>.9?0x48784e:0x95c96e,.67+.32*rand()+high*.3)]
      })
    }
  }
  function balcony(x,y,z){
    still.box(x,y,z,3.2,.24,3.4,0xece5d5)
    for(const s of [-1,1]){
      guard(x+s*1.5,z-1.5,x+s*1.5,z+1.5,y)
      guard(x-1.5,z+s*1.5,x+1.5,z+s*1.5,y)
    }
    palm(x,y+.12,z,1.9+rand()*.8,.84)
  }
  balcony(-3.43,.5,-14)
  balcony(3.75,2.68,-18.45)
  balcony(3.6,-1.35,-10.5)
  balcony(-4.82,5.7,-26.65)
  balcony(-9.5,.24,-23.65)
  balcony(15.2,1.33,-21.65)
  // Family furniture. The neighbours moved, but this family didn't.
  palm(-2.07,0,-2.53,1.66,.69)
  palm(3.1,0,-.6,2.1,.71)
  still.box(-3.65,.48,1.01,1.3,.58,3.1,0xb48f76)
  for(let i=0;i<3;i++){
    still.box(-3.55,.73,i,1.16,.25,.95,0xf9d889)
    still.box(-4.08,1.1,i,.28,.76,.98,0xf3ca88)
  }
  for(const zz of [-.56,2.58])still.box(-3.62,.57,zz,1.42,.71,.2,0x744328)
  for(const s of [-1,1]){
    still.box(s*1.35,.76,4.5,.075,1.56,.08,0x78584e)
    still.box(s*1.35,.76,5.9,.075,1.56,.08,0x78584e)
  }
  still.box(0,.77,5.2,2.9,.16,1.54,0xab6f54)
  still.box(0,.975,5.2,2.88,.28,1.48,0xdedacb)
  still.box(.41,1.123,5.2,1.96,.14,1.46,0x9bc7ce)
  still.box(-1.01,1.2,5.15,.59,.25,1.02,0xfff8f4)

  // A small bedside table floats in the corridor. Its drawer is open.
  still.box(.997,.46,-9.85,.76,.61,.72,0x985938)
  still.box(.997,.80,-9.85,.85,.09,.78,0xd4a06c)
  still.box(.997,.606,-9.45,.685,.189,.28,0xc88758)
  still.box(.997,.606,-9.29,.09,.052,.064,0xebd595)
  for(const s of [-1,1])for(const f of [-1,1])still.box(1+s*.31,.13,-9.85+f*.28,.066,.26,.07,0x694731)
  // Small beach shells and one enormous nautilus, modelled as expanding helices.
  const enamel=paint(160,96,(x,y)=>{
    const u=x/160,v=y/96
    const band=cos(u*12*PI+.27*cos(v*tau*2)+.44*sin(v*tau*2)+.45*cos(v*tau*4))
    const fine=.011*rand()+.03*sin(50*PI*u)
    const dark=clamp((band-.22)*2)
    const f=pow(max(.03,sin(v*PI)),.34)*(.92+.08*sin(24*PI*u))
    return [255-dark*48,245-dark*137,218-dark*126].map(c=>c*(.63+.37*f+fine))
  })
  function shell(size){
    const out=batch(),end=-1.12
    function point(u,v,open=1){
      const a=end+(u-1)*tau*2.51
      const t=v*tau,r=Math.exp((a-end)*.205)
      const flare=1+.066*smooth((u-.964)/.036)
      const R=r*(1+.604*cos(t)*flare*open)
      return [size*(R*cos(a)-.18),size*(R*sin(a)+.39),size*.82*r*sin(t)*flare*open]
    }
    out.grid(size>.5?83:51,size>.5?18:12,(u,v)=>{
      const t=v*tau,theta=end+(u-1)*tau*2.51
      const yLight=cos(t)*sin(theta),xLight=cos(t)*cos(theta)
      const f=.63+.26*yLight-.12*xLight+.21*sin(t)+.13*cos(t)
      return [point(u,v),shade(0xfffaff,f),u*8.51,v]
    })
    out.grid(size>.5?18:12,3,(u,v)=>{
      const p=point(1,u,1-v)
      return [p,shade(v===0?0xffefe0:v<.4?0xd25f54:0x582242,1-.56*v),.15,.7]
    })
    const object=out.finish(scene,{map:enamel})
    object.rotation.set(-.15,-.44,.16)
    return object
  }
  const hero=shell(.99),hand=shell(.258)
  hand.position.set(1.025,1.21,-9.85)
  // To a child the hallway was the beach. The incoming water covers the parquet.
  const flooded=batch()
  flooded.quad([-1.455,0,-16.59],[1.455,0,-16.59],[1.455,0,-3.96],[-1.455,0,-3.96],0xffffff,.35,3.4)
  const wash=wave.clone()
  wash.repeat.set(1.9,3.8)
  const swell=flooded.finish(scene,{map:wash,transparent:true,opacity:0,depthWrite:false})
  swell.renderOrder=2
  const foam=batch()
  for(let i=0;i<44;i++){
    const x=(i%2?1:-1)*(1.43-rand()**2*.66)
    const z=-4.5-rand()*11.5,r=.03+.19*rand()
    foam.quad([x-r,0,z],[x,0,z-.08],[x+r,0,z-.05],[x-r,0,z+.04],0xc6f4ff)
  }
  const spray=foam.finish(scene,{transparent:true,opacity:0,depthWrite:false})
  spray.renderOrder=3
  // Sunlight through a sliding frame, lamp shadows, cool contact shade.
  const shadows=batch()
  function shadow(x,y,z,w,d,skew=0){
    shadows.quad([x-w,y,z-d],[x+w,y,z-d],[x+w+skew,y,z+d],[x-w+skew,y,z+d],0x302644)
  }
  for(const s of [-1,1]){
    shadow(s*1.37,.009,-10.28,.08,6.28)
    shadow(s*1.08,.007,-1.57,.052,2.04,.42)
    shadow(s*2.82,.005,-1.46,1.46,2.4,.61)
    shadow(s*3.96,.006,.54,.54,5.94)
    shadow(s*4.28,.009,.54,.21,5.94)
  }
  for(let i=0;i<44;i++){
    const z=-4.06-.285*i
    shadow(-1.27,.005,z,.104,.025,.51)
  }
  shadow(-1.01,.004,-10.16,.04,6.18)
  shadow(.30,.008,-2.77,1.17,.061,.06)
  shadow(.46,.008,-.94,1.12,.084,.04)
  shadow(.01,.011,-15.45,1.09,.55,.3)
  shadow(.998,.008,-9.53,.38,.55,.13)
  shadow(.998,.012,-9.75,.35,.35)
  shadow(1.01,.85,-9.82,.20,.14,.09)
  shadow(-3.6,.01,1.06,.85,1.88)
  shadow(0,.008,5.5,1.69,.98,.2)
  shadow(.06,.007,5.03,1.49,.71,.2)
  for(const [x,z] of [[3.1,-.6],[-2.07,-2.53]]){
    shadow(x,.013,z,.34,.28,.11)
    shadow(x,.017,z,.2,.18)
  }
  shadows.finish(scene,{transparent:true,opacity:.30,depthWrite:false})
  // Little rug woven with waves. Two pairs of left-behind slippers.
  const rugTex=canvas(96,64,(g,w,h)=>{
    g.fillStyle='#c68961';g.fillRect(0,0,w,h)
    g.fillStyle='#5e8995';g.fillRect(1,1,w-2,h-2)
    g.fillStyle='#faf0c8';g.fillRect(3,4,w-6,h-8)
    g.fillStyle='#719e9b';g.fillRect(5,6,w-10,h-12)
    for(let j=0;j<8;j++){
      g.fillStyle=['#cbd8bf','#fff2e4','#acc7be'][j%3]
      for(let i=7;i<90;i++)g.fillRect(i,floor(10+6*j+1.7*sin(i*.31+j*1.4)),1,2)
    }
  })
  const rug=batch()
  rug.quad([-.76,.019,-3.31],[.76,.019,-3.31],[.76,.019,-2.52],[-.76,.019,-2.52])
  rug.finish(scene,{map:rugTex})
  for(const pair of [-1,1])for(const s of [-1,1]){
    const u=pair===1?1:.69,x=pair*.966+s*.116*u,z=-2.63+s*.06
    still.box(x,.041,z,.178*u,.053*u,.35*u,0xfff1d6)
    still.box(x,.073,z-.039*u,.169*u,.081*u,.16*u,pair===1?0xcc6365:0x367d9a)
  }
  // The pictures on the back wall are a child's memory of this place.
  const pics=batch()
  const crayons=canvas(288,116,(g,w,h)=>{
    g.fillStyle='#f9e5bf';g.fillRect(0,0,w,h)
    const stroke=(pts,col,width=3)=>{
      g.strokeStyle=col;g.lineWidth=width;g.beginPath()
      for(const [x,y] of pts)g.lineTo(x+rand()-.5,y+rand()-.5)
      g.stroke()
    }
    const ink='#3a72a1',ochre='#cd623e',leaf='#3c8b7b'
    for(let i=0;i<9;i++)stroke([[5,96+i],[33,92+i],[53,98+i],[76,93+i],[91,94+i]],ink,1.6)
    stroke([[10,39],[52,9],[83,39],[12,39]],ochre,5)
    stroke([[20,37],[20,92],[73,93],[73,37]],ochre)
    stroke([[42,92],[42,66],[57,66],[57,92]],ink)
    for(let a=0;a<3;a++)stroke([[26+a*16,48],[38+a*16,48],[38+a*16,58],[26+a*16,59],[26+a*16,48]],leaf)
    const whorl=[]
    for(let i=0;i<50;i++)whorl.push([144+.7*i*cos(i*.35),54+.87*i*sin(i*.35)])
    stroke(whorl,ochre,5)
    stroke([[203,53],[212,32],[237,29],[253,51],[265,55],[280,41],[270,72],[237,76],[214,66],[202,53]],ink,5)
    stroke([[220,53],[224,52]],ink,5)
    stroke([[228,30],[225,14],[214,10]],leaf)
    stroke([[228,30],[232,14],[237,11]],leaf)
    stroke([[8,103],[76,104]],ink,1)
    for(let i=0;i<1100;i++){g.fillStyle='#fff8de55';g.fillRect(rand()*w,rand()*h,2,1)}
  })
  for(let i=0;i<3;i++){
    const x=(1-i)*1.01
    still.box(x,2.46,6.34,.9,1.08,.07,0x885435)
    pics.grid(1,1,(u,v)=>[[x+.78*(.5-u),1.99+v*.944,6.298],0xffffff,(i+u)/3,v])
  }
  pics.finish(scene,{map:crayons})
  for(const x of [-1,1]){
    still.box(x*1.39,.66,5.21,.092,.11,1.53,0x855b42)
    for(let i=0;i<6;i++)still.box(x*1.39,1.1,4.6+i*.233,.062,.78,.043,0xa87252)
    still.box(x*1.39,1.49,5.18,.094,.095,1.49,0xa87252)
  }
  for(let i=0;i<4;i++)still.box(.2+i*.25,1.193,5.20,.049,.009,1.45,0xe0eae7)
  // An anachronistic fish tank on the dresser, like a little replica of the ocean.
  still.box(4.1,.46,2.46,.81,.87,1.86,0x9b6c4a)
  for(let i=0;i<3;i++){
    still.box(3.65,.21+i*.26,2.46,.09,.207,1.75,0xc28956)
    still.box(3.58,.21+i*.26,2.46,.051,.057,.31,0xdaa56e)
  }
  for(const h of [.9,1.83])still.box(4.1,h,2.46,.81,.107,1.86,0x2a3b48)
  for(const s of [-1,1])still.box(3.72,1.37,2.46+.877*s,.045,.88,.053,0x273e43)
  still.box(4.38,1.37,2.46,.11,.88,1.758,0x32788d)
  const bowl=mesh(scene,new T.BoxGeometry(.66,.87,1.69),{color:0x47dedd,opacity:.27,transparent:true,depthWrite:false})
  bowl.position.set(4.07,1.37,2.46)
  const tiny=batch()
  for(let j=0;j<6;j++){
    const x=3.85+j%2*.11,y=1.07+rand()*.57,z=2.46+(rand()-.5)*1.04,r=.043+rand()*.04
    tiny.quad([x,y,z-1.7*r],[x,y+r,z],[x,y,z+1.7*r],[x,y-r,z],j%2?0xffd177:0xff8143)
    tiny.quad([x,y,z+1.5*r],[x,y+r,z+2.41*r],[x,y,z+2.2*r],[x,y-r,z+2.41*r],0xffd177)
  }
  const life=tiny.finish()
  // Soft gingham panels on the little couch.

  for(let i=0;i<3;i++)still.box(-2.89,.79,i,.029,.054,.92,0xf7e5af)
  for(const s of [-1,1])still.box(-3.66,.98,1+1.22*s,.84,.31,.32,0xfce9be)
  const cover=paint(32,32,(x,y)=>rgb((x%16<2||y%16<2)?0xc98254:0xffefd4,.84+rand()*.20))
  const couch=batch()
  couch.quad([-4.05,1.253,-.42],[-4.05,1.253,2.44],[-4.05,1.31,2.44],[-4.05,1.31,-.42],0xffebcd,7,.2)
  couch.quad([-3.925,.8,-.42],[-3.925,.8,2.44],[-3.925,1.475,2.44],[-3.925,1.475,-.42],0xffffff,7,1.8)
  couch.finish(scene,{map:cover})

  // Bedroom lamp and the brass rails of the curtains.
  still.rod([.1,4.13,3.18],[.1,3.16,3.18],.013,.013,0x8b6857)
  still.rod([.1,3.22,3.18],[.1,3.05,3.18],.08,.27,0xcbae6f)
  still.rod([.1,3.05,3.18],[.1,2.7,3.18],.27,.42,0xe99151,12)
  still.rod([.1,2.7,3.18],[.1,2.68,3.18],.418,.001,0xfff4af,12)
  still.rod([-2.2,4.07,-3.42],[2.2,4.07,-3.42],.043,.043,0x9e7346)
  // A shell is also a spiral, painted on the wall above the couch.
  const mural=batch()
  mural.quad([-4.56,1.96,2.2],[-4.56,1.96,-.72],[-4.56,2.94,-.72],[-4.56,2.94,2.2])
  mural.finish(scene,{map:crayons})
  rail.finish(scene,{map:metal,alphaTest:.36})
  still.finish()
  // A migrating blue whale crosses the old open court when the shell is heard.
  const animal=batch()
  const contour=[[-.50,.014,0],[-.47,.085,0],[-.38,.135,0],[-.22,.147,0],[-.1,.13,0],[.06,.107,-.01],[.23,.06,-.026],[.39,.027,-.025],[.48,.022,-.004]]
  animal.grid(14,contour.length-1,(u,v,i,j)=>{
    const [x,r,y]=contour[j],a=u*tau
    const col=cos(a)<-.27?0xabc7df:0x324e75
    return [[x,y+cos(a)*r*.85,sin(a)*r],shade(col,.86+.28*cos(a)+.22*rand())]
  })
  for(const s of [-1,1]){
    animal.quad([.43,0,0],[.37,.03,s*.194],[.535,.03,s*.095],[.507,-.012,0],0x476383)
    animal.quad([-.225,-.036,s*.13],[.055,-.156,s*.25],[.005,-.052,s*.175],[-.12,.009,s*.13],0x2f4970)
    animal.rod([-.36,-.014,.124*s],[-.36,-.014,.139*s],.011,.013,0x14273e,5)
  }
  const whale=animal.finish()
  const shoal=batch()
  for(let i=0;i<57;i++){
    const x=(rand()-.5)*8,y=(rand()-.5)*1.8+.44*cos(x),z=rand()*3,r=.055+rand()*.084
    const col=rand()>.28?0xffd689:0xe3fdff
    shoal.quad([x-1.9*r,y,z],[x,y+r,z],[x+2.1*r,y,z],[x,y-r,z],col)
    shoal.quad([x+1.6*r,y,z],[x+2.6*r,y+.92*r,z],[x+2.52*r,y,z],[x+2.6*r,y-.92*r,z],col)
  }
  const fish=shoal.finish()
  let t=0,tide=0,listen=0,when=-90,heard=-90,previous=0,waves=0,opens=0
  const spots=[{pos:[-.66,1.46,-3.69],radius:2.98,label:'推开海窗'},{pos:[.92,1.23,-9.85],radius:3.88,label:'听听海螺'}]
  return {
    spawn:[0,0,0,.002],door:[0,-16,0],bounds:[-4.12,-16.36,4.12,4.13],
    blocks:[[.54,-10.25,1.45,-9.29],[-4.7,-17,-1.32,-3.58],[1.32,-17,4.7,-3.58],[-4.61,-.76,-2.79,2.86],[2.68,-.93,3.49,-.21],[-2.41,-2.9,-1.75,-2.18],[3.52,1.39,4.62,3.48]],hotspots:spots,
    activate(i){
      if(i===0){
        previous=tide;when=t;opens++
        spots[0].label=opens%2?'合上海窗':'推开海窗'
        return opens%2?'楼下那片海，每天都往我家搬近一层。':'我关了窗，海水却记得门牌号。'
      }
      waves++;heard=t
      return waves===1?'你说的那句「再玩五分钟」，我藏了整整一个夏天。':'往上看，鲸鱼也回家了。'
    },
    update(now,x,z){
      t=now
      sky.position.set(x,1.5,z)
      const target=opens%2,stretch=smooth((t-when)*.88)
      tide=previous+(target-previous)*smooth((t-when)*.39)
      for(let i=0;i<2;i++){
        const s=i?1:-1,f=target?stretch:1-stretch
        panes[i].position.x=s*(.68+f*.78)
        curtains[i].position.x=s*(.03*sin(2*t+i)+.35*f)
      }
      ocean.position.y=-4.53+4.47*tide+.024*sin(t*1.4)
      swell.position.y=.04+tide*.06+.017*sin(t*1.47)
      swell.material.opacity=.56*smooth((tide-.81)*5.3)
      spray.material.opacity=.57*smooth((tide-.75)*4.2)
      spray.position.set(.05*cos(t),swell.position.y+.016,.13*sin(t))
      life.position.set(0,.019*sin(t),.072*cos(t))
      wash.offset.set(.031*t,.063*t)
      wave.offset.set(.018*t,.059*t);ripples.offset.set(-.009*t,.019*t)
      hero.position.set(-.29+.25*sin(t*.58),4.97+.1*cos(t)+.61*tide+3*smooth((t-heard)*.93)*(waves>0?1:0),-11.8)
      hero.rotation.y=.23*sin(t*.46)-.22
      hand.position.y=1.16+.018*sin(2*t)+.25*smooth((t-heard)*1.25)*(1-smooth(t-heard-4))
      for(let i=0;i<lines.length;i++)lines[i].position.z=.029*sin(2.14*t+i)
      listen=t-heard
      fish.visible=whale.visible=waves>0
      if(waves){
        const w=smooth(listen*.6)
        // Linger over the balcony until the spoken memory has faded.
        const u=listen<4.2?(listen-4.2)*.36:listen-4.2
        whale.position.set(5*(1-w)-3.75*sin(u*.34),4.59+.39*cos(u*.6),-14.12+.38*sin(u))
        whale.rotation.set(.16*cos(t),.54*cos(u*.5),.09*sin(u))
        whale.scale.setScalar(5*w)
        fish.position.set(2.9*sin(u*.81),3.88+.31*sin(t),-14-.47*cos(u))
        fish.scale.setScalar(.7*w)
      }
    },
    state(){return {tide:+tide.toFixed(2),opens,waves,whale:whale.visible}}
  }
}
