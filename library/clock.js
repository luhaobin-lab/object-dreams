import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Sleeper 06-20. From the platform to the next red door the train crosses three hours of light.
export function build(scene,spec){
  let seed=spec.seed
  const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const {sin,cos,PI,min,max,floor}=Math,clamp=x=>max(0,min(1,x)),tau=2*PI
  const ease=x=>clamp(x)**2*(3-2*clamp(x))
  const buckets=new Map(),blocks=[],root=scene
  function tex(w,h,fn,roughness=0){
    const c=document.createElement('canvas');c.width=w;c.height=h
    const g=c.getContext('2d');fn(g,w,h)
    if(roughness){
      const im=g.getImageData(0,0,w,h),a=im.data
      for(let i=0;i<a.length;i+=4){
        const d=(rnd()-.5)*roughness
        a[i]+=d;a[i+1]+=d;a[i+2]+=d
      }
      g.putImageData(im,0,0)
    }
    const map=new T.CanvasTexture(c)
    map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping
    map.magFilter=T.NearestFilter;map.minFilter=T.NearestMipmapLinearFilter
    return map
  }
  const material=(map=null,color=0xffffff)=>new T.MeshBasicMaterial({map,color,side:T.DoubleSide})
  const paint=(color,grain)=>tex(64,64,(g,w,h)=>{
    g.fillStyle=color;g.fillRect(0,0,w,h)
    for(let i=0;i<380;i++){
      g.fillStyle=rnd()>.5?'#3221280f':'#efe0b013';g.fillRect(rnd()*w,rnd()*h,rnd()*7,1)
    }
  },grain)
  const enamel=paint('#faf2da',19), trim=paint('#dadad9',15)
  const wood=tex(48,128,g=>{
    for(let x=0;x<48;x++){
      const a=124+16*sin(x*.7)+rnd()*22
      g.fillStyle='rgb('+a+','+a*.58+','+a*.32+')';g.fillRect(x,0,1,128)
    }
    for(let i=0;i<160;i++){g.fillStyle='#50200022';g.fillRect(48*rnd(),128*rnd(),2,rnd()*29)}
  },23)
  const blanket=tex(96,64,g=>{
    g.fillStyle='#759abe';g.fillRect(0,0,96,64)
    for(let i=0;i<96;i+=4){
      g.fillStyle=i%16===0?'#dee9e8':'#597eab';g.fillRect(i,0,2,64)
      g.fillStyle='#3a4c6d44';g.fillRect(0,i,96,2)
    }
  },27)
  const pillowMap=tex(80,48,(g,w,h)=>{
    const gr=g.createLinearGradient(0,0,w,h)
    for(const [at,c] of [[0,'#9c9cac'],[.22,'#fff8e9'],[.55,'#f6efd9'],[1,'#c2b9b9']])gr.addColorStop(at,c)
    g.fillStyle=gr;g.fillRect(0,0,w,h)
    g.strokeStyle='#7878a0';g.strokeRect(2,1,76,46)
    for(let x=3;x<10;x+=3){g.fillStyle='#966965';g.fillRect(x,0,1,48)}
  },19)
  const rug=tex(96,96,g=>{
    g.fillStyle='#283459';g.fillRect(0,0,96,96)
    for(let i=-96;i<193;i+=24){
      g.strokeStyle='#bc914e';g.beginPath();g.moveTo(i,0);g.lineTo(i-96,96);g.moveTo(i,0);g.lineTo(i+96,96);g.stroke()
      for(let j=0;j<96;j+=24){g.fillStyle='#a8865c';g.fillRect(i-1,j-1,3,3)}
    }
  },54)
  const cloth=tex(96,96,(g,w,h)=>{
    for(let i=0;i<w;i++){
      const v=.73+.25*cos(i*PI/8)+.1*sin(i*PI/4)
      g.fillStyle='rgb('+v*77+','+v*127+','+v*151+')';g.fillRect(i,0,1,h)
    }
    g.fillStyle='#d6a85b';g.fillRect(0,90,96,2)
  },16)
  // Static pieces share a draw per texture. Dynamic objects are grouped by hinge or trajectory.
  function put(group,geo,x,y,z,color=0xffffff,map=enamel,rot=[0,0,0],shade=1){
    geo.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot)).setPosition(x,y,z))
    const n=geo.attributes.normal,vert=geo.attributes.position
    const rgb=new T.Color(color),v=[]
    for(let i=0;i<n.count;i++){
      const k=shade*(.74+.24*n.getY(i)-.095*n.getX(i)+.105*n.getZ(i))*(group===root?.73+.27*clamp(vert.getY(i)*1.85):1)
      v.push(rgb.r*k,rgb.g*k,rgb.b*k)
    }
    geo.setAttribute('color',new T.Float32BufferAttribute(v,3))
    if(!buckets.has(group))buckets.set(group,new Map())
    const layers=buckets.get(group)
    if(!layers.has(map))layers.set(map,[])
    layers.get(map).push(geo.index?geo.toNonIndexed():geo)
  }
  const box=(x,y,z,w,h,d,col,map,rot,shade,group=root)=>put(group,new T.BoxGeometry(w,h,d),x,y,z,col,map,rot,shade)
  const rod=(x,y,z,rad,len,col,rot,group=root)=>put(group,new T.CylinderGeometry(rad,rad,len,8),x,y,z,col,trim,rot)
  function slab(x,y,z,w,d,s,t,col,map){
    const geo=new T.PlaneGeometry(w,d).rotateX(-PI/2),uv=geo.attributes.uv
    for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*s,uv.getY(j)*t)
    put(root,geo,x,y,z,col,map)
  }
  const dark=0x37354a,white=0xfffbeb,metal=0xd0ccbc,glint=0xfffbf4
  slab(0,0,-6,5,23.2,2.75,12.8,white,rug)
  for(const a of [-1,1]){
    for(const [x,w] of [[.786,.035],[.723,.009],[.829,.01]])box(a*x,.005,-6,w,.01,23.16,0xf6c467,trim)
    box(a*2.44,1.6,-6,.12,3.28,23.2,0xfdf1cb)
    box(a*2.35,.19,-6,.11,.31,23.2,dark)
    box(a*2.31,3.46,-6,.56,.18,23.2,0xc9bcae,enamel,[0,0,-a*.58])
    box(a*2.1,3.57,-6,.04,.05,23.2,0x736961)
  }
  box(0,1.87,5.51,4.9,3.8,.1,0xe1ccac)
  box(0,1.6,5.42,1.94,3.19,.11,0x6c6963)
  box(0,2.01,5.34,1.6,1.57,.14,0x141838)
  box(0,1.82,-17.5,4.95,3.72,.1,0xeadcb7)
  const roof=new T.Group();scene.add(roof)
  for(let i=0;i<10;i++){
    const z=4.35-2.3*i
    box(0,3.729,z,4.49,.15,2.3,0xece5d3,enamel,undefined,1.44,roof)
    box(0,3.645,z-1.12,4.52,.028,.045,0xa99b91,trim,undefined,1,roof)
    for(const a of [-1,1]){
      box(a*1.61,3.629,z,.02,.028,2.3,0x898682,trim,undefined,1,roof)
      for(let n=0;n<7;n++)box(a*1.47,3.633,z+n*.036,.18,.03,.012,dark,trim,undefined,1,roof)
    }
    box(0,3.605,z,.42,.126,1.7,0x8b8280,trim,undefined,1,roof)
    box(0,3.53,z,.32,.06,1.58,0xfff9b2,null,undefined,2.7,roof)
    for(const a of [-1,1])box(a*.07,3.49,z,.098,.03,1.49,0xfffde0,null,undefined,3.3,roof)
  }
  // Night, morning and sunset unfold in bands outside the windows.
  const vistas=[['#120f44','#5c4f94','#f3aeb7','#292947'],['#5345ae','#6a8be3','#fbdfd2','#655577'],['#6a6bc7','#f17e8e','#ffe484','#772d52']]
  const windows=[]
  const skies=vistas.map(([top,mid,low,city])=>tex(512,128,g=>{
    const gr=g.createLinearGradient(0,0,0,104)
    gr.addColorStop(0,top);gr.addColorStop(.62,mid);gr.addColorStop(1,low)
    g.fillStyle=gr;g.fillRect(0,0,512,128)
    for(let i=0;i<136;i++){
      g.fillStyle='#fffed7bb';g.fillRect(512*rnd(),78*rnd(),1,1)
    }
    g.fillStyle='#fff3c9';g.beginPath();g.arc(303,37,17,0,tau);g.fill()
    for(let j=0;j<70;j++){
      const x=rnd()*512,y=74+rnd()*33,w=6+rnd()*19
      g.fillStyle=city;g.fillRect(x,y,w,128-y)
      for(let k=0;k<14;k++){
        g.fillStyle=rnd()<.7?'#ffcc72':'#cbeaf9';g.fillRect(x+floor(rnd()*w/3)*3,y+floor(rnd()*8)*4+2,1.6,2)
      }
    }
  },9))
  const skyMat=material(skies[0])
  skyMat.side=T.BackSide
  scene.add(new T.Mesh(new T.SphereGeometry(55,28,20),skyMat))
  const pillowGeo=new T.BoxGeometry(.62,.19,.43,4,2,4)
  const vp=pillowGeo.attributes.position
  for(let i=0;i<vp.count;i++){
    const v=new T.Vector3().fromBufferAttribute(vp,i)
    v.y*=1.65-.77*(v.x/.31)**2-.64*(v.z/.215)**2
    v.x*=1-.068*(v.z/.215)**2;v.z*=1-.062*(v.x/.31)**2
    vp.setXYZ(i,v.x,v.y,v.z)
  }
  pillowGeo.computeVertexNormals()
  const cushions=new T.InstancedMesh(pillowGeo,material(pillowMap),28)
  const floaters=[];cushions.frustumCulled=false;scene.add(cushions)
  const timeplates=[]
  function displayTime(label){
    return tex(96,30,(g,w,h)=>{
      g.fillStyle='#141717';g.fillRect(0,0,w,h)
      g.font='bold 27px monospace';g.fillStyle='#ffc266';g.textAlign='center';g.fillText(label,w/2,24)
      for(let i=0;i<h;i+=3){g.fillStyle='#0005';g.fillRect(0,i,w,1)}
    })
  }
  for(let i=0;i<7;i++){
    const z=3.7-i*3.26,zone=i<3?0:i<5?1:2
    if(i===2||i===4||i===6){
      const depth=z-1.74
      box(0,3.4,depth,4.82,.47,.2,0xdbccb4)
      box(0,3.28,depth+.12,1.05,.4,.11,0x6f645b)
      box(0,3.28,depth+.18,.97,.34,.05,dark)
      const plaque=new T.Mesh(new T.PlaneGeometry(.91,.287),material(displayTime(['06:20','05:42','17:43'][zone])))
      plaque.position.set(0,3.29,depth+.21);scene.add(plaque)
      timeplates.push(plaque)
    }
    for(const a of [-1,1]){
      const tint=[0xb6cade,0xf4e1be,0xffc893][zone]
      const x=a*1.674
      box(x,.38,z-1.42,1.42,.76,.08,tint,enamel)
      box(x,2.91,z-1.42,1.42,.31,.08,tint,enamel)
      if(i!==2||a!==-1)box(a*.956,1.51,z-1.42,.06,3.03,.11,0x6b6461,trim)
      box(x,.25,z,1.33,.5,2.63,white,wood)
      box(a*1.035,.31,z,.1,.17,1.73,0x4e3932,wood)
      // Framed moving view, repeated independently in adjacent compartments.
      box(a*2.32,1.31,z,.12,1.27,2.45,dark,trim)
      const win=new T.Mesh(new T.PlaneGeometry(2.31,1.16),material(skies[zone]))
      win.position.set(a*2.254,1.31,z);win.rotation.y=-a*PI*.5;scene.add(win)
      windows.push({win,zone})
      box(a*2.16,.734,z,.24,.068,2.31,0xd1b795)
      for(const s of [-1,1])box(a*2.17,1.45,z+s*1.03,.13,1.15,.29,0xb5daf7,cloth)
      for(const high of [0,1]){
        const y=.57+high*1.36
        box(x,y,z,1.34,.14,2.74,white,wood)
        box(x,y+.128,z,1.26,.17,2.58,tint,blanket)
        box(x,y+.209,z+.96,1.202,.02,.33,0xfff3d9,trim)
        box(x,y+.24,z-.53,1.22,.095,1.19,0x8ca7c1,blanket)
        box(x,y+.31,z+.058,1.24,.062,.215,0xdfd8cd,blanket)
        if(!(a===-1&&i===2&&!high))floaters.push([a*(.70+rnd()*.145),y+.72+high*.095,z+.56,high])
        if(high){
          for(const d of [-1.2,.42])rod(.99*a,y+.31,z+d,.023,.64,metal)
          for(const h of [.38,.61])rod(.99*a,y+h,z-.39,.024,1.67,metal,[PI/2,0,0])
        }
      }
      if(i!==2||a!==-1)for(const d of [-1.31,-.92])rod(.884*a,1.33,z+d,.026,2.67,metal)
      if(i!==2||a!==-1)for(let h=0;h<6;h++)rod(.884*a,.35+h*.335,z-1.115,.024,.415,0xdfe1da,[PI/2,0,0])
      box(a*1.68,3.07,z,1.4,.07,2.89,0xbead97)
      box(a*2.08,2.6,z,.48,.71,1.43,0x897661,wood)
      box(a*1.83,2.68,z,.061,.082,.58,0xfbe2ab,trim)
      box(a*1.795,2.91,z,.114,.07,.971,0xfff2d4,null,undefined,2)
      box(a*1.18,3.07,z-1.395,.58,.24,.132,0x4b5c63)
      box(a*1.1,3.07,z-1.313,.28,.067,.02,0xf2d5a3,trim)
    }
  }
  blocks.push([-2.46,-17.4,-.887,5.3],[.887,-17.4,2.46,5.3])
  cushions.count=floaters.length
  const oldTime=timeplates[0].material.map,late=displayTime('06:11')
  const clock=new T.Group();clock.position.set(-.825,1.412,-4.735);clock.rotation.y=.34;scene.add(clock)
  const red=0xfa3927,scarlet=0xab151b,gold=0xffd683
  const disk=(x,y,z,r,h,colour,map=trim,segments=24)=>put(clock,new T.CylinderGeometry(r,r,h,segments),x,y,z,colour,map,[PI*.5,0,0],1.23)
  disk(0,0,0,.562,.313,scarlet)
  disk(0,0,.056,.55,.297,red)
  disk(0,0,.214,.506,.033,0xeb3927)
  disk(0,0,.233,.474,.033,0x783821)
  const clockMap=tex(192,192,(g,w,h)=>{
    g.fillStyle='#fffae6';g.fillRect(0,0,w,h)
    g.translate(96,96)
    for(let i=0;i<60;i++){
      g.rotate(PI/30);g.fillStyle='#262127'
      const len=i%5?4:9
      g.fillRect(i%5?-.7:-1.5,-94,i%5?1.4:3,len)
    }
    g.fillStyle='#28232e';g.font='bold 22px Georgia,serif';g.textAlign='center'
    for(let i=1;i<=12;i++){
      g.fillText(i,sin(i*PI/6)*70,-cos(i*PI/6)*70+7)
    }
    g.font='bold 9px Georgia';g.fillStyle='#756149';g.fillText('S O M N O',0,-32)
    g.strokeStyle='#aa9677';g.beginPath();g.arc(0,0,92,0,tau);g.stroke()
  },11)
  put(clock,new T.CircleGeometry(.461,32),0,0,.251,white,clockMap,undefined,1.18)
  const pipe=(x,y,z,r,h,c,theta=0)=>rod(x,y,z,r,h,c,[0,0,theta],clock)
  pipe(0,.645,0,.017,.3,metal)
  put(clock,new T.SphereGeometry(.05,8,6),0,.792,0,gold,trim)
  for(const a of [-1,1]){
    pipe(a*.326,-.531,0,.035,.31,gold,a*.36)
    pipe(a*.244,.507,0,.022,.27,gold,-a*.42)
    pipe(a*.238,.744,-.05,.018,.314,metal,-a*.24)
    put(clock,new T.SphereGeometry(.034,8,6),a*.264,.9,-.05,metal,trim)
    put(clock,new T.SphereGeometry(.254,12,6,0,tau,0,PI/2).scale(1,.7,.93),a*.341,.614,0,red,trim,[0,0,-a*.54],1.35)
    put(clock,new T.CylinderGeometry(.257,.257,.038,12),a*.341,.614,0,scarlet,trim,[0,0,-a*.54])
    put(clock,new T.SphereGeometry(.033,8,6),a*.443,.778,0,gold,trim)
  }
  pipe(0,.91,-.05,.016,.522,metal,PI/2)
  disk(0,0,.293,.041,.058,dark)
  disk(0,0,.331,.022,.012,red)
  function hand(width,h,z,col){
    const m=new T.Mesh(new T.BoxGeometry(width,h,.01).translate(0,h*.36,0),material(null,col))
    m.position.z=z;clock.add(m);return m
  }
  const hour=hand(.036,.313,.27,0x312738),minute=hand(.023,.439,.282,0x312738),seconds=hand(.009,.46,.297,0xb22923)
  // Stopping while the clock is snoozing releases the roof.
  const pull=new T.Group();pull.position.set(.77,2.99,-10.44);scene.add(pull)
  rod(0,-.757,0,.023,1.51,0xc33934,undefined,pull)
  put(pull,new T.TorusGeometry(.149,.036,6,12),0,-1.61,0,gold,trim)
  const poster=tex(112,44,(g,w,h)=>{
    g.fillStyle='#5c2229';g.fillRect(0,0,w,h);g.strokeStyle='#f7d193';g.strokeRect(2,2,w-4,h-4)
    g.fillStyle='#ffeed2';g.font='bold 19px monospace';g.textAlign='center';g.fillText('YESTERDAY',56,29)
  },12)
  put(root,new T.PlaneGeometry(1.34,.47),0,3.324,-17.42,white,poster)
  for(const [group,layers] of buckets)for(const [map,geos] of layers){
    const m=new T.MeshBasicMaterial({map,vertexColors:true,side:T.DoubleSide})
    const mesh=new T.Mesh(mergeGeometries(geos),m)
    group.add(mesh)
    for(const g of geos)g.dispose()
  }
  buckets.clear()
  const topClock=new T.Mesh(new T.CircleGeometry(6.4,36),material(clockMap,0xffe9bd))
  topClock.position.set(0,13,-22);topClock.rotation.x=PI*.24;scene.add(topClock)
  const tmp=new T.Object3D()
  let time=0,rests=0,stops=0,changed=-99,brake=-99,zone=0
  const marks=[{pos:[-.82,1.42,-4.58],radius:3.94,label:'再睡九分钟'},{pos:[.77,1.39,-10.44],radius:3.89,label:'拉下停车环'}]
  return {
    dispose(){oldTime.dispose();late.dispose();skies.forEach(m=>m.dispose())},
    spawn:[0,0,0,0],bounds:[-2.38,-17.11,2.38,4.92],door:[0,-17,0],blocks,hotspots:marks,
    state:()=>({rests,stops,zone,levitating:!!((stops%2)&&(rests%2)),time:rests%2?'06:11':'06:20'}),
    activate(i){
      if(i===0){
        rests++;changed=time;marks[0].label=rests%2?'把九分钟还给它':'再睡九分钟'
        return rests%2?'每天叫醒他的人是我。今天，我想让他多睡一会儿。':'这九分钟，够我把昨天再梦一次。'
      }
      stops++;brake=time
      marks[1].label=stops%2?'让列车继续开':'拉下停车环'
      if(stops%2===0)return '下一站，昨天。'
      return rests%2?'车停了。可他的梦还在往前开。':'没有一张车票，写着今天。'
    },
    update(t,x,z){
      time=t
      zone=z>-5?0:z>-11?1:2
      const age=t-changed,over=t-brake,asleep=rests%2
      const back=ease(age/1.8),slow=ease(over/1.6)
      const night=rests?(asleep?back:1-back):0
      const halt=stops?(stops%2?slow:1-slow):0
      const free=halt*night
      const angle=(380-night*9)
      hour.rotation.z=-angle*PI/360
      minute.rotation.z=-angle*PI/30+sin(back*PI)*PI*1.4
      seconds.rotation.z=-floor(t)*PI/30+night*4*PI
      clock.rotation.z=.13*sin(31*age)*max(0,1-age)
      clock.position.y=1.412+night*.09*sin(t*1.8)
      timeplates[0].material.map=asleep?late:oldTime
      pull.position.y=2.99-.28*max(0,sin(clamp(over*1.8)*PI))
      pull.rotation.z=.05*sin(t*1.8)+.38*sin(over*5)*Math.exp(-over*1.5)
      const slide=stops%2?brake+(1-Math.exp(-over*1.8))*.56:t
      for(const [i,s] of skies.entries())s.offset.x=slide*(.047+.013*i)-night*.52
      for(const {win,zone:j} of windows)win.material.map=skies[asleep?0:j]
      roof.position.y=free*33
      roof.visible=free<.95
      topClock.visible=free>.35
      topClock.rotation.z=free*PI*2
      for(const [j,[a,b,c,h]] of floaters.entries()){
        const r=t*1.12+j
        const swell=clamp(halt+night*.75)
        tmp.position.set(a*(1-.62*swell)+.26*free*sin(j+t),b+.083*sin(r)+.24*night+.25*halt+h*free*(2.4+1.8*sin(j*.39)),c+.16*cos(j+t)*swell)
        tmp.rotation.set(.08*cos(r)+.38*halt,j*.63+.12*sin(r)+halt*1.4,cos(j)*.055+.4*night*sin(r))
        tmp.updateMatrix();cushions.setMatrixAt(j,tmp.matrix)
      }
      cushions.instanceMatrix.needsUpdate=true
    }
  }
}
