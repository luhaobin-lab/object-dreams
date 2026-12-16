import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// The desk rows have their own vanishing point. World -Z is the clear route to the door.
export function build(scene,spec,kit) {
  let state=spec.seed|0
  const rand=()=>((state=Math.imul(state,1664525)+1013904223|0)>>>0)/4294967296
  const {PI,sin,cos,min,max,floor,abs}=Math
  const clamp=x=>max(0,min(1,x))
  const grid=Float32Array.from({length:4096},rand)
  function noise(u,v) {
    const x=floor(u),y=floor(v)
    const row=j=>grid[(j&63)*64+(x&63)]*(1+x-u)+grid[(j&63)*64+((x+1)&63)]*(u-x)
    return row(y)*(1+y-v)+row(y+1)*(v-y)
  }
  function texture(w,h,draw) {
    const c=document.createElement('canvas')
    c.width=w;c.height=h
    const g=c.getContext('2d')
    draw(g,w,h)
    const map=new T.CanvasTexture(c)
    map.wrapS=map.wrapT=T.RepeatWrapping
    map.magFilter=T.NearestFilter
    map.minFilter=T.NearestMipmapLinearFilter
    map.colorSpace=T.SRGBColorSpace
    return map
  }
  function paint(w,h,fn) {
    return texture(w,h,g=>{
      const im=g.createImageData(w,h)
      for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++){
        const c=fn(x,y)
        im.data[k++]=c[0];im.data[k++]=c[1];im.data[k++]=c[2];im.data[k++]=255
      }
      g.putImageData(im,0,0)
    })
  }
  function clouds(x,y){
    const u=x/34,v=y/5+sin(x*.037)*.82+sin(x*.009)*1.2
    return .62*noise(u,v)+.24*noise(u*2.7,v*2.1)+.14*noise(u*9,v*5)
  }
  const sky=paint(1024,384,(x,y)=>{
    const seam=clamp((x-960)/64)
    const n=seam===0 ? clouds(x,y) : (1-seam)*clouds(x,y)+seam*clouds(x-1024,y)
    const f=clamp((n-.52)*4.6)*clamp((y-129)/28)*clamp((253-y)/32)
    const d=clamp((y-94)/110),s=(rand()-.5)*3
    return [85+76*d+106*f+s,160+46*d+65*f+s,239+11*d+13*f+s]
  })
  sky.magFilter=T.LinearFilter
  const dome=new T.Mesh(new T.SphereGeometry(82,48,24),new T.MeshBasicMaterial({map:sky,side:T.BackSide,depthWrite:false,fog:false}))
  scene.add(dome)
  scene.background=new T.Color(0xbbe2f4)
  const floorTex=paint(384,384,(x,y)=>{
    const board=floor(x/16),offset=(y+board*67)%192
    const joint=x%16===0||offset===0
    const stain=noise(x/11,y/26)
    const grain=noise(x*.7+sin(y/34)*.65,y*.046)
    const fleck=noise(x*.21,y*.31)
    const s=(grid[board+floor((y+board*67)/192)%2*24]-.5)*33+(stain-.5)*39+
      23*(grain-.5)+18*(fleck-.5)+(rand()-.5)*19-(joint?30:0)+(x%16===1?14:0)
    const chalk=(abs(x-192)>11&&abs(x-192)<18)&&.58*fleck+.42*rand()>.27
    return chalk?[238+.48*s,215+.53*s,185+.58*s]:[193+s,137+s,81+s*.84]
  })
  const oak=paint(128,64,(x,y)=>{
    const s=(noise(x/29,y*.91+sin(x/23))-.5)*32+(noise(x/13,y*.17)-.5)*48+
      (noise(x/3,y/3)-.5)*19+(rand()-.5)*18
    return [191+s,139+s,92+s]
  })
  const scuff=paint(64,64,(x,y)=>{
    const a=215+noise(x/9,y/7)*30+(rand()-.5)*29-(rand()<.025?50:0)
    return [a,a,a]
  })
  const glass=paint(192,128,(x,y)=>{
    const s=9+21*(x/191)**1.5+14*(1-y/127)**2+(noise(x/32,y/19)-.5)*3+(rand()-.5)*3
    return [s,s+2,s+3+x/43]
  })
  const keyboard=texture(256,96,g=>{
    g.fillStyle='#1e1d20';g.fillRect(0,0,256,96)
    const letters=['Esc1234567890-=←','  QWERTYUIOP[]','  ASDFGHJKL;⏎','  ZXCVBNM,./↑','          ←↓→']
    g.font='bold 9px monospace'
    for(let i=0;i<6;i++)for(let j=0;j<16;j++){
      if(i===5&&j>3&&j<10)continue
      const x=3+15.7*j,y=3+15*i,w=i===5&&j===3?108:13
      g.fillStyle='#0f0f10';g.fillRect(x,y,w,14)
      g.fillStyle='#a39f9a';g.fillRect(x,y,w,11)
      g.fillStyle=rand()<.5?'#58565c':'#45454b';g.fillRect(x+1,y+1,w-2,11)
      g.fillStyle='#f2f0e9';g.fillText(i===0?'F'+j:letters[i-1][j]||'·',x+3,y+9)
    }
  })
  keyboard.minFilter=T.NearestMipmapNearestFilter
  const blocks=[],layers=new Map()
  // Bake object lighting and batch by surface, including the contact darkness on the legs.
  const root=new T.Matrix4()
  function local(parent,x,y,z,yaw=0,pitch=0) {
    return parent.clone().multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch,yaw,0,'YXZ')).setPosition(x,y,z))
  }
  function add(geo,m,color,map=null) {
    geo.applyMatrix4(m)
    const p=geo.attributes.position,n=geo.attributes.normal,c=new T.Color(color),a=[]
    for(let i=0;i<p.count;i++){
      const l=map===null?1:(.63+.37*n.getY(i)+.08*n.getZ(i)-.27*n.getX(i))*(.84+.16*clamp(p.getY(i)*3))
      a.push(c.r*l,c.g*l,c.b*l)
    }
    geo.setAttribute('color',new T.Float32BufferAttribute(a,3))
    if(!layers.has(map))layers.set(map,[])
    layers.get(map).push(geo)
  }
  function box(m,x,y,z,w,h,d,color,map=scuff) {
    add(new T.BoxGeometry(w,h,d).translate(x,y,z),m,color,map)
  }
  function top(m,x,y,z,w,d,map,color=0xffffff){
    add(new T.PlaneGeometry(w,d).rotateX(-PI/2).translate(x,y,z),m,color,map)
  }
  const angle=-.183
  const corridor=local(root,-1.01,0,0,-.148)
  const floorGeo=new T.PlaneGeometry(11.2,36).rotateX(-PI/2).translate(0,0,-13)
  const uv=floorGeo.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(uv.getX(i)-.5)*1.56+.5,uv.getY(i)*5)
  add(floorGeo,corridor,0xffffff,floorTex)
  box(corridor,0,-.14,-13,11.2,.27,36,0x806044)
  // Silver edge, rubber lip, recessed dark panel, two hinges and a recessed key bed.
  const pc=local(root,-3.55,0,-16.72,1.188)
  const W=21.71,H=12.53
  box(pc,W/2,H/2+.4,-.23,W,H,.43,0xaaa9aa)
  box(pc,W/2,H/2+.4,.02,W-.11,H-.1,.2,0x48484b)
  box(pc,W/2,H/2+.4,.134,W-.23,H-.21,.1,0x323235)
  box(pc,W/2,H/2+.57,.18,W-.85,H-1.46,.1,0x121212)
  add(new T.PlaneGeometry(W-1,H-1.61).translate(W/2,H/2+.57,.237),pc,0xffffff,glass)
  box(pc,W/2,H+.128,.202,.16,.16,.035,0x121215)
  box(pc,W/2,-.07,3.23,W,.72,6.3,0x313135)
  box(pc,W/2,.32,3.23,W,.1,6.3,0xafaeb1)
  box(pc,W/2,.375,3.23,W-.11,.04,6.15,0x58585e)
  top(pc,W/2,.408,2.6,W-1,3.5,keyboard)
  for(let row=0;row<6;row++)for(let col=0;col<16;col++){
    if(row===5&&col>3&&col<10)continue
    const span=row===5&&col===3?7:1
    const x=.5+(col+.5*span)*(W-1)/16
    const z=.88+(row+.5)*.58
    box(pc,x,.44,z,(W-1)*span/16-.08,.125,.5,0x2e2d31)
    box(pc,x,.51,z,(W-1)*span/16-.20,.036,.41,0x45454c)
  }
  for(const a of [1.9,W-1.9])box(pc,a,.5,.48,2.18,.28,.53,0x76777b)
  for(let j=0;j<4;j++)box(pc,-.01,-.05,1.4+j*1.01,.05,.27,.74,0x101014)
  box(pc,W/2,.4,5.34,5.5,.02,1.69,0x808086)
  box(pc,W/2,.414,5.34,5.43,.02,1.57,0x58585b)
  // Each crane uses folded facets, with the pointed neck bent down at the beak.
  function bird(size,tips) {
    const pts=[]
    const tri=(a,b,c)=>pts.push(...a,...b,...c)
    for(const s of [-1,1]){
      const belly=[0,0,0],shoulder=[0,.21,.12*s],tip=[-.21,.7,s*.94]
      tri(belly,shoulder,[.36,.16,0]);tri(belly,shoulder,[-.32,.22,0])
      // The two triangles at each wing share a moving point along a folded edge.
      if(tips)tips.push([s,pts.length/3+2,pts.length/3+5])
      tri([.22,.13,0],shoulder,tip);tri([-.28,.33,0],shoulder,tip)
      tri([-.32,.22,0],shoulder,[-.78,.78,0]);tri([.23,.12,0],shoulder,[.53,.72,0])
      tri([.42,.62,.04*s],[.53,.72,0],[.75,.54,0])
      tri([-.25,.15,0],[0,.54,0],shoulder)
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
    g.computeVertexNormals()
    const a=[]
    for(let i=0;i<pts.length;i+=9){
      const f=[.65,.89,.96,.76,.93,.84,.71,.99][i/9%8]
      for(let j=0;j<3;j++)a.push(f,f*.985,f*.94)
    }
    g.setAttribute('color',new T.Float32BufferAttribute(a,3))
    return g.scale(size,size,size)
  }
  const paper=[],paperMat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
  const shadow=texture(64,64,g=>{
    const a=g.createRadialGradient(32,32,6,32,32,32)
    a.addColorStop(0,'#291b108f');a.addColorStop(1,'#25180e00')
    g.fillStyle=a;g.fillRect(0,0,64,64)
  })
  function desk(x,z,chair) {
    const m=local(root,x,0,z,angle+(rand()-.5)*.07)
    const metal=0xb6b5b4
    top(m,0,.005,.15,2.15,1.65,shadow)
    box(m,0,.747,0,1.37,.059,.68,0xb39a84,oak)
    box(m,0,.78,0,1.37,.018,.68,0xf8e4b9,oak)
    top(m,0,.791,0,1.37,.68,oak)
    box(m,0,.659,0,1.28,.117,.544,0x535456)
    box(m,0,.664,.276,1.18,.069,.021,0x363439)
    for(const a of [-.61,.61])for(const b of [-.257,.257]){
      add(new T.CylinderGeometry(.024,.024,.72,7).translate(a,.36,b),m,metal,scuff)
      top(m,a,.009,b,.198,.172,shadow)
      box(m,a,.022,b,.045,.044,.049,0x3c3839)
    }
    top(m,0,.793,.024,1.25,.6,shadow)
    box(m,0,.805,.02,.864,.024,.348,0x18171a)
    const keys=local(m,0,.823,.02,0,.09)
    box(keys,0,0,0,.851,.034,.332,0x37363a)
    top(keys,0,.018,0,.842,.329,keyboard)
    for(const s of [-1,1])if(s*x<0||rand()<.35){
      top(m,s*.54,.795,-.165,.32,.25,shadow)
      paper.push(bird(.155+rand()*.04).applyMatrix4(local(m,s*.54,.798,-.16,rand()*.96-.58)))
    }
    if(chair) {
      const c=local(m,(x<0 ? .302 : -.258)+(rand()-.5)*.065,0,.584,(rand()-.5)*.42)
      top(c,0,.008,0,.86,.89,shadow)
      box(c,0,.451,0,.445,.041,.442,0xd1ae90,oak)
      box(c,0,.822,.226,.431,.192,.045,0xd4bfac,oak)
      for(const a of [-.224,.224]){
        box(c,a,.238,-.184,.034,.476,.038,metal)
        add(new T.CylinderGeometry(.02,.02,.943,7).translate(a,.472,.223),c,metal,scuff)
        box(c,a,.295,.021,.032,.03,.423,metal)
      }
      box(c,0,.937,.217,.455,.031,.039,metal)
    }
    blocks.push([x-.729,z-.475,x+.729,z+(chair ? .88 : .48)])
  }
  // Closest aisle edges at ±.585, leaving .95 m between the player's collision margins.
  for(let i=0;i<7;i++){
    const d=2.61+1.84*i
    desk(1.314+max(0,d-3.2)*.218,-d,i!==3)
    if(i<4)desk(-1.314-max(0,d-6)*.336,-d-1.724,i!==1)
  }
  for(let i=0;i<5;i++){
    const d=15.45+i*1.65
    desk(d*.415-2.23,-d,i%4!==0)
  }
  // Each successive homeroom is the previous year. The player shrinks, never the input.
  const hoop=[-4.96,-8.56]
  for(const [i,z] of hoop.entries()){
    const width=i?3.48:2.78,m=local(root,0,0,z)
    for(const sign of [-1,1]){
      const a=sign*width/2
      box(m,a,1.65,0,.14,3.3,.17,0x905238,oak)
      box(m,a,1.59,.065,.082,3.18,.055,0xf9f0c3)
      box(m,a,.15,0,.165,.3,.2,0x4b4239)
      blocks.push([a-.09,z-.1,a+.09,z+.1])
    }
    box(m,0,3.24,0,width+.16,.16,.19,0x935c42,oak)
    box(m,0,3.34,.04,width+.26,.075,.23,0xc89166,oak)
    box(m,0,3.055,.05,1.23,.39,.079,0x583d2e)
    const plate=texture(128,40,g=>{
      g.fillStyle='#194435';g.fillRect(0,0,128,40)
      for(let n=0;n<2400;n++){
        g.fillStyle='#efefe017';g.fillRect(rand()*128,rand()*40,rand()*4,1)
      }
      g.strokeStyle='#ede7bb';g.strokeRect(2,2,124,36)
      g.fillStyle='#fffde3';g.textAlign='center';g.font='bold 22px sans-serif'
      g.fillText(i?'五年二班':'六年二班',64,28)
    })
    add(new T.PlaneGeometry(1.15,.35).translate(0,3.055,.095),m,0xfffee9,plate)
    box(m,0,.014,0,width,.024,.064,0xeee3ad)
  }
  // A suspended school bell with a pull cord next to the second entrance.
  const bell=new T.Group()
  bell.position.set(.78,1.38,-8.28);scene.add(bell)
  const brass=new T.MeshBasicMaterial({color:0xffc650,map:scuff})
  const outline=new T.MeshBasicMaterial({color:0xa65623,map:scuff})
  const outer=new T.Mesh(new T.LatheGeometry([[0,.25],[.13,.24],[.23,.18],[.26,-.05],[.34,-.17],[.34,-.22],[0,-.22]].map(v=>new T.Vector2(...v)),12),brass)
  bell.add(outer)
  const band=new T.Mesh(new T.CylinderGeometry(.332,.338,.048,12),outline)
  band.position.y=-.178;bell.add(band)
  const ball=new T.Mesh(new T.SphereGeometry(.081,8,6),outline)
  ball.position.y=-.245;bell.add(ball)
  box(root,.78,2.37,-8.28,.019,1.6,.019,0x5d4535)
  box(root,.78,3.16,-8.42,.105,.14,.4,0xcf905e)
  const wires=[]
  for(const s of [-1,1])for(let i=0;i<8;i++){
    const d=4.96+i*3.8,x=.269*d+s*1.31-.21
    const m=local(root,x,3.96,-d,-.43)
    box(m,0,0,0,1.14,.072,.31,0xb3b2b2)
    box(m,0,-.054,0,1.11,.012,.308,0x525153)
    for(const z of [-.089,.089])box(m,0,-.079,z,1.075,.034,.069,0xfffce5,null)
    for(const a of [-.45,.45]){
      for(const y of [.036,1.36])wires.push(new T.Vector3(a,y,0).applyMatrix4(m))
      box(m,a*1.237,-.057,0,.038,.073,.308,0x959599)
    }
  }
  scene.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(wires),new T.LineBasicMaterial({color:0x777574})))
  for(const [map,parts] of layers){
    const material=new T.MeshBasicMaterial({map,vertexColors:true,transparent:map===shadow,depthWrite:map!==shadow})
    scene.add(new T.Mesh(mergeGeometries(parts),material))
  }
  scene.add(new T.Mesh(mergeGeometries(paper),paperMat))

  const key=new T.Group()
  const arrow=texture(64,48,(g,w,h)=>{
    g.fillStyle='#48484c';g.fillRect(0,0,w,h)
    for(let j=0;j<1400;j++){
      g.fillStyle=rand()<.5?'#24242a21':'#f9f3e714'
      g.fillRect(floor(rand()*w),floor(rand()*h),1,1)
    }
    g.strokeStyle='#5f5e65';g.lineWidth=2;g.strokeRect(1,1,62,46)
    g.fillStyle='#f3f0e9';g.fillRect(17,23,33,3)
    g.beginPath();g.moveTo(10,24);g.lineTo(24,14);g.lineTo(24,34);g.fill()
  })
  const body=new T.Mesh(new T.CylinderGeometry(.236,.292,.134,4,1,false,PI/4),new T.MeshBasicMaterial({map:scuff,color:0x27262b}))
  body.scale.z=.73
  key.add(body)
  const cap=new T.Mesh(new T.PlaneGeometry(.334,.245),new T.MeshBasicMaterial({map:arrow}))
  cap.rotation.x=-PI/2;cap.position.y=.068;key.add(cap)
  key.position.set(.437,.769,-3.13);key.rotation.set(.73,-.31,.14)
  scene.add(key)
  const flock=[],letters='FAREWELL',scale=.23
  for(let i=0;i<letters.length;i++){
    const sprite=new T.Sprite(new T.SpriteMaterial({map:texture(48,48,g=>{
      g.fillStyle='#fffdf3';g.font='bold 41px monospace';g.fillText(letters[i],11,39)
    })}))
    const tips=[], crane=new T.Mesh(bird(scale,tips),paperMat)
    scene.add(sprite,crane);flock.push({sprite,crane,tips})
  }
  let now=0,release=-20,rang=-30,age=12,height=1.5,last=0,prev=0
  const gates=[true,true]
  const sheetGeo=new T.PlaneGeometry(.24,.32)
  const scraps=new T.InstancedMesh(sheetGeo,new T.MeshBasicMaterial({color:0xfffee6,side:T.DoubleSide}),108)
  scraps.frustumCulled=false;scene.add(scraps)
  const scrap=new T.Object3D()
  return {spawn:[0,0,0,.036],blocks,bounds:[-2.77,-13.42,3.83,3.35],door:[0,-13,0],
    hotspots:[{pos:[.437,.789,-3.13],radius:3.06,label:'按下退格键'},{pos:[.78,1.28,-8.28],radius:3.45,label:'摇响下课铃'}],
    eye(){return height},
    state(){return {age,year:age-6,letters:release>=0,bell:rang>=0}},
    activate(i){
      if(i===0){release=now;age=max(7,age-1);return '我删掉了「再见」。这样就不用毕业了。'}
      rang=now;return '下课铃响了。没有人舍得先走。'
    },
    update(t,x,z) {
      const dt=clamp(t-last);last=now=t
      hoop.forEach((door,i)=>{
        if(prev>door&&z<=door&&gates[i]){age=max(7,age-1);gates[i]=false}
        if(z>door+.6)gates[i]=true
      })
      prev=z
      const goal=1.5-(12-age)*.135*clamp((z+12.85)/2)
      height+=(goal-height)*(1-Math.exp(-dt*3.6))
      const ring=t-rang
      bell.rotation.z=.065*sin(t)+.73*sin(ring*10)*Math.exp(-ring*.88)
      scraps.visible=ring<12
      if(scraps.visible){
        for(let j=0;j<108;j++){
          const u=(j*37%113)/113, v=(j*73%109)/109, k=max(0,ring-u*2)
          scrap.position.set((j%2?1:-1)*(1.4+.42*u)+sin(j+k*1.3)*min(2,k),.81+k*(.5+1.2*v),-2-12*v+cos(k+j)*min(k,1.3))
          scrap.rotation.set(j+k,j+k*.82,v+k*.73)
          scrap.scale.setScalar(clamp(k*3)*clamp(12-ring))
          scrap.updateMatrix();scraps.setMatrixAt(j,scrap.matrix)
        }
        scraps.instanceMatrix.needsUpdate=true
      }
      const elapsed=t-release
      key.position.y=.769+.047*sin(t*1.83)-.136*max(0,1-abs(elapsed-.185)*5)
      key.rotation.z=.14+.052*sin(t)
      dome.position.set(x,0,z)
      flock.forEach(({crane,sprite,tips},i)=>{
        const a=elapsed-i*.137,b=clamp((a-.44)*5)
        sprite.visible=a>=0&&b<1;crane.visible=b>0&&a<7
        if(!sprite.visible&&!crane.visible)return
        const v=i%2===0?1:-1
        crane.position.set(.437-.7*min(a,1)+v*a*(.18+i*.062)+.18*sin(3*a+i)*a,
          .86+a*(1.15+i*.067)+.09*sin(5*a),-3.13-a*(.72+i*.13))
        sprite.position.copy(crane.position)
        sprite.scale.setScalar(.29*(1-b))
        crane.scale.setScalar(b*clamp(7-a))
        crane.rotation.set(.13*sin(7*a+i),1.32-v*.46,.17*sin(6*a+i))
        if(crane.visible){
          const fold=.52+.49*sin(9*a+i),p=crane.geometry.attributes.position
          for(const [side,j,k] of tips){
            const y=scale*(.21+.95*sin(fold)),z=scale*side*(.12+.95*cos(fold))
            p.setXYZ(j,-.21*scale,y,z)
            p.setXYZ(k,-.21*scale,y,z)
          }
          p.needsUpdate=true
        }
      })
    }}
}
