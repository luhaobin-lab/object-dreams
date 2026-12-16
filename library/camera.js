import * as T from 'three'

// The family camera only remembers the minute before lunch.
// All the graphics, including the porcelain, postcards, enamel and clouds, are local to this room.
export function build(scene,spec){
  const {PI,sin,cos,abs,min,max,floor,pow,sqrt}=Math,TAU=PI*2,clamp=t=>min(1,max(0,t))
  let seed=0x199408
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
  const ns=Float32Array.from({length:4096},random)
  function noise(u,v){
    const x=floor(u),y=floor(v)
    const row=j=>ns[(j&63)*64+(x&63)]*(1+x-u)+ns[(j&63)*64+((x+1)&63)]*(u-x)
    return row(y)*(1+y-v)+row(y+1)*(v-y)
  }
  function tex(w,h,draw){
    const canvas=document.createElement('canvas')
    canvas.width=w;canvas.height=h
    draw(canvas.getContext('2d'),w,h)
    const t=new T.CanvasTexture(canvas)
    t.colorSpace=T.SRGBColorSpace
    t.magFilter=T.NearestFilter;t.minFilter=T.NearestMipmapLinearFilter
    t.wrapS=t.wrapT=T.RepeatWrapping
    return t
  }
  function image(w,h,fn){
    return tex(w,h,(ctx)=>{
      const data=ctx.createImageData(w,h)
      for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++){
        const c=fn(x,y)
        data.data[i++]=c[0];data.data[i++]=c[1];data.data[i++]=c[2];data.data[i++]=c[3]??255
      }
      ctx.putImageData(data,0,0)
    })
  }
  function label(w,h,text,bg,fg,sub='',shadow='#8e2f36'){
    return tex(w,h,g=>{
      g.fillStyle=bg;g.fillRect(0,0,w,h);g.textAlign='center'
      g.strokeStyle=fg;g.lineWidth=1;g.strokeRect(2.5,2.5,w-5,h-5)
      g.font='italic 900 '+floor(h*(sub?.50:.73))+'px Arial'
      for(let i=1;i>=0;i--){
        g.fillStyle=i?shadow:fg; g.fillText(text,w/2+i,h*(sub?.56:.76)+i,w-14)
      }
      if(sub){g.font='bold '+floor(h*.205)+'px monospace';g.fillStyle=fg;g.fillText(sub,w/2,h*.83,w-10)}
      g.fillStyle='#ffffff44'
      for(let i=0;i<w*h*.08;i++)g.fillRect(random()*w,random()*h,1,1)
    })
  }
  const rough=image(48,48,(x,y)=>{
    const r=226+(noise(x/9,y/8)-.5)*26+random()*27
    return [r,r,r]
  })
  const grain=image(128,48,(x,y)=>{
    const v=(noise(x/18,y*.7+sin(x*.072)*.78)-.5)*46+45*(noise(x/43,y*.19+cos(.04*x))-.5)+random()*32
    return [206+v,174+v*.95,126+v*.84]
  })
  const wallWood=image(128,128,(x,y)=>{
    const s=x%16,t=x>>4
    const v=(noise(x/3,y*.06)-.5)*95+45*(noise(x,.045*y)-.5)+random()*36+18*cos(t*5)
            -(s<2?92:s===2?-23:0)-(.2+abs(.38-y/128))*12
    return [148+v,110+v*.91,73+v*.77]
  })
  const vinyl=image(96,96,(x,y)=>{
    const q=205+30*(noise(x*.12,y*.12)-.5)+random()*57-((y%24<1)?46:0)+((y%24===2)?24:0)
    return [q-7,q,q+2]
  })
  // Four slightly different worn tiles in a single square. The floral motif is picked out in two inks.
  const tile=image(128,128,(x,y)=>{
    const u=x%64-31.5,v=y%64-31.5,r=sqrt(u*u+v*v),a=Math.atan2(u,v)
    const d=max(abs(u),abs(v)), b=min(abs(u),abs(v))
    const tint=[0,6,3,-1][(x>>6)+(y>>6)*2]
    const wear=18*(noise(x/6,y/6)-.5)+13*(noise(x/2,y/2)-.5)+(random()-.5)*26
    let k=0
    if(abs(d+b-26)<.73 || abs(r-20)<.85||abs(r-18)<.5||abs(d-27)<.6)k=.54
    if(abs(r-(9.5+4.7*cos(4*a)))<1.65 || abs(r-3)<1.4)k=.75
    if((abs(u)-20)**2+(abs(v)-20)**2<12||((d-23)**2+.7*b*b)<10)k=.66
    if(d>29.9)k=d>31?.96:-.12
    const chip=noise(.23*x,.21*y)<.29?.42:1
    k*=chip
    return [193+wear-k*122+tint,204+wear-k*81,157+wear-k*71-tint]
  })
  const shadow=image(64,64,(x,y)=>{
    const r=max(abs(x-31),abs(y-31))
    return [242,229,249,193*clamp((31-r)/11)]
  })
  const mats=new Map(),toTint=[]
  function material(map){
    if(!mats.has(map)){
      const mat=new T.MeshBasicMaterial({map,vertexColors:true,side:T.DoubleSide})
      if(map===shadow){mat.transparent=true;mat.depthWrite=false}
      else toTint.push(mat)
      mats.set(map,mat)
    }
    return mats.get(map)
  }
  // Transform once and emit indexed batches per texture. Animated crockery uses a second instanced pass.
  let layers=new Map()
  const root=new T.Matrix4(),point=new T.Vector3(),normal=new T.Vector3()
  const place=(m,x,y,z,ry=0,rx=0,rz=0)=>m.clone().multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z))
  const cube=new T.BoxGeometry(),face=new T.PlaneGeometry(),cans=new Map(),spans=new Map()
  const Tint=new T.Color()
  function put(m,g,x,y,z,w,h,d,c,map=rough,u=1,v=1,lit=true){
    let a=layers.get(map)
    if(!a){a={p:[],uv:[],c:[],i:[]};layers.set(map,a)}
    const base=a.p.length/3,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,I=g.index
    Tint.set(c)
    for(let i=0;i<P.count;i++){
      point.set(x+w*P.getX(i),y+h*P.getY(i),z+d*P.getZ(i)).applyMatrix4(m)
      normal.fromBufferAttribute(N,i).transformDirection(m)
      const light=lit?(.704+.30*normal.y+.07*normal.x+.125*normal.z)*(.80+.20*clamp(point.y*2.6)):1
      a.p.push(point.x,point.y,point.z)
      a.c.push(Tint.r*light,Tint.g*light,Tint.b*light)
      a.uv.push(U.getX(i)*u,U.getY(i)*v)
    }
    for(let i=0;i<(I?.count??P.count);i++)a.i.push(base+(I?I.getX(i):i))
  }
  function flush(parent=scene,instances=0){
    let mesh
    for(const [map,a] of layers){
      const g=new T.BufferGeometry()
      for(const [att,key,n] of [['position','p',3],['color','c',3],['uv','uv',2]])g.setAttribute(att,new T.Float32BufferAttribute(a[key],n))
      g.setIndex(a.i)
      mesh=instances?new T.InstancedMesh(g,material(map),instances):new T.Mesh(g,material(map))
      if(instances)mesh.frustumCulled=false
      parent.add(mesh)
    }
    layers=new Map()
    return mesh
  }
  const box=(m,x,y,z,w,h,d,c,map,u,v)=>put(m,cube,x,y,z,w,h,d,c,map,u,v)
  const card=(m,x,y,z,w,h,map,c=0xffffff,u=1,v=1)=>put(m,face,x,y,z,w,h,1,c,map,u,v,false)
  const disc=(m,x,y,z,top,base,h,c,n=10,map=rough,lit=true)=>{
    const k=top/base+':'+n
    if(!cans.has(k))cans.set(k,new T.CylinderGeometry(top/base,1,1,n))
    put(m,cans.get(k),x,y,z,base,h,base,c,map,1,1,lit)
  }
  const ball=(m,x,y,z,w,h,d,c,n=10,map=rough,lit=true)=>{
    if(!spans.has(n))spans.set(n,new T.SphereGeometry(1,n,Math.ceil(n*.6)))
    put(m,spans.get(n),x,y,z,w,h,d,c,map,1,1,lit)
  }
  const sh=(m,x,z,w,d,y=.008,c=0x5c4d6b)=>card(place(m,x,y,z,0,-PI/2),0,0,0,w,d,shadow,c)


  // Panoramic sky generated in spherical coordinates; the eye sits above a second sea of clouds.
  const domeMap=image(1024,512,(x,y)=>{
    const alt=(256-y)*PI/512
    const s=clamp(.92-.7*Math.exp(-max(0,alt)*4)+.2*alt)
    const u=x/32,v=y/9,grain=(random()-.5)*4
    const n=.40*noise(u,v)+.30*noise(2*u,2*v)+.16*noise(4*u,4*v)+.09*noise(8*u,8*v)+.05*noise(16*u,16*v)
    const streak=noise(x/64+3,y/4+5*sin(x/103))*.18
    const mask=clamp(.65+(.08-abs(alt-.22))*5)
    const rim=clamp((n+streak-.746+mask*.122 + (alt<.04?.215*clamp(3.9*(.038-alt))+.072*sin(u*2):0))*18)
    const lum=clamp(.59+(n-.53)*3+max(-.07,alt)*.72-.62*mask)
    const haze=clamp(1-abs(alt)/.12)
    const c=[172-s*142+30*haze,223-s*111+19*haze,249-18*s]
    for(let i=0;i<3;i++)c[i]+=grain+rim*([144+133*lum,190+81*lum,239+16*lum][i]-c[i])
    return c
  })
  const skyMaterial=new T.MeshBasicMaterial({map:domeMap,side:T.BackSide,depthWrite:false,fog:false})
  const sky=new T.Mesh(new T.SphereGeometry(103,44,24),skyMaterial)
  sky.renderOrder=-5;scene.add(sky)
  scene.background=new T.Color(0xb3ddfa)
  scene.fog=new T.FogExp2(0xabe1ff,.016)
  const sunshine=tex(128,128,g=>{
    const grad=g.createRadialGradient(64,64,0,64,64,64)
    for(const [stop,col] of [[0,'#fffee9'],[.255,'#fffce2'],[.265,'#fffbd148'],[.42,'#fffddd1a'],[.8,'#ffded30a'],[1,'#ffffee00']])grad.addColorStop(stop,col)
    g.fillStyle=grad;g.fillRect(0,0,128,128)
    g.strokeStyle='#ffefcf3b'
    for(const r of [37,54]){g.beginPath();g.arc(64,64,r,0,TAU);g.stroke()}
  })
  const sun=new T.Sprite(new T.SpriteMaterial({map:sunshine,transparent:true,depthWrite:false,fog:false}))
  sun.position.set(6.3,40,-69);sun.scale.set(25,25,1);sky.add(sun)
  const blimp=new T.Group();scene.add(blimp)
  const type=label(96,28,'ALOHA','#ee442e','#fffed5')
  ball(root,0,0,0,3.5,1.07,1.03,0xffce41,14)
  card(root,0,.06,1.06,3.4,.86,type)
  box(root,.03,-1.06,0,1.19,.41,.61,0xf3eedd)
  box(root,.09,-1.03,.32,.79,.19,.045,0x417996)
  box(place(root,-2.8,0,0,0,0,.15),0,0,0,.99,2.08,.19,0xfa4e47)
  box(root,-2.88,0,0,.83,.15,2.25,0xfa4e47)
  flush(blimp)

  const blocks=[],dishes=[]
  const timber=0xa93d32,chrome=0xb7b9bb,cream=0xfff4df
  const menu=label(64,80,'MENU','#efdfb7','#825844',' • LUNCH • ','#f8f1eb')
  const diner=label(128,52,'Family','#f65348','#fff5bf','D I N E R')
  const darkroom=label(72,48,'FILM','#1d687a','#ffeac2',' ONE MINUTE ')
  const tv=tex(128,96,(g,w,h)=>{
    for(let k=0;k<8;k++){
      g.fillStyle=['#efefe0','#e4c53c','#7becf1','#4bda8f','#e177af','#ec5b48','#4643a8','#201739'][k]
      g.fillRect(k*16,0,16,h*.74)
      g.fillStyle='#191824';g.fillRect(0,h*.74,w,h*.26)
    }
    for(let y=0;y<h;y+=2){g.fillStyle='#251d3531';g.fillRect(0,y,w,1)}
    g.fillStyle='#e2edd8';g.font='bold 16px monospace';g.fillText('12:00',40,89)
  })
  const familyFrame=complete=>tex(96,112,(g,w,h)=>{
    g.fillStyle='#ffefcf';g.fillRect(0,0,w,h)
    const sunset=g.createLinearGradient(0,6,0,90)
    sunset.addColorStop(0,'#344dbc');sunset.addColorStop(.48,'#f7967e');sunset.addColorStop(.65,'#ffdb8a');sunset.addColorStop(.66,'#536abe');sunset.addColorStop(1,'#22245e')
    g.fillStyle=sunset;g.fillRect(6,6,84,84)
    g.fillStyle='#fff4c8';g.beginPath();g.arc(59,53,11,0,TAU);g.fill()
    g.fillStyle='#302238'
    for(const [x,y,s] of [[29,40,1],[47,57,.66],[63,45,.9]]){
      if(!complete&&x===63)continue
      g.beginPath();g.arc(x,y,7*s,0,TAU);g.fill()
      g.fillRect(x-8*s,y+8*s,16*s,28*s)
      g.fillRect(x-7*s,y+35*s,5*s,13*s);g.fillRect(x+2*s,y+35*s,5*s,13*s)
    }
    g.font='bold 9px monospace';g.fillText("AUG. 31   '96",13,104)
  })
  const portrait=familyFrame(true),firstShot=familyFrame(false)
  const blank=tex(64,72,g=>{
    g.fillStyle='#fff6da';g.fillRect(0,0,64,72)
    g.fillStyle='#202336';g.fillRect(4,4,56,56)
  })
  const floral=(m,x,y,z)=>{
    const p=place(m,x,y,z)
    disc(p,0,.11,0,.115,.074,.22,cream)
    disc(p,0,.24,0,.054,.115,.10,0xe9d7ca)
    disc(p,0,.30,0,.066,.054,.06,0xffedcf)
    for(let i=-1;i<=1;i++){
      const stem=place(p,0,.32,0,.2*i,0,i*.39),h=.36-.104*abs(i)
      disc(stem,0,h/2,0,.009,.008,h,0x38773f,5)
      ball(stem,0,h+.05,0,.062,.09,.055,[0xff6143,0xff9baa,0xffda42][i+1],6)
      ball(place(stem,0,h*.28,0,.12,0,.6),0,.04,0,.033,.078,.018,0x61ab4c,5)
    }
  }
  function bottle(m,x,y,z,c,sz=1){
    const p=place(m,x,y,z)
    disc(p,0,.134*sz,0,.061*sz,.064*sz,.27*sz,c,7)
    disc(p,0,.152*sz,0,.066*sz,.067*sz,.096*sz,0xf2deaa,7)
    disc(p,0,.289*sz,0,.032*sz,.061*sz,.04*sz,c,7)
    disc(p,0,.367*sz,0,.027*sz,.032*sz,.12*sz,c,7)
    disc(p,0,.43*sz,0,.035*sz,.032*sz,.038*sz,0xf7c85d,7)
  }
  const crockery=(x,y,z,type=0,floating=false)=>{
    dishes.push({x,y,z,type,floating,phase:random()*TAU})
    if(!floating)sh(root,x,z,type===0?.39:.57,type===0?.39:.57,y+.004,0x846951)
  }
  card(place(root,0,0,-5.5,0,-PI/2),0,0,0,12,24,tile,0xffffff,7,14)
  box(root,0,-.147,-5.5,12,.28,24,0x6c645e)
  for(const side of [-1,1]){
    box(root,side*5.91,.015,-5.5,.18,.056,24,cream)
    box(root,0,.015,-5.5+11.92*side,12,.056,.16,cream)
  }
  // Dusty red booths and chrome-legged family tables on the left.
  const tables=[3.82,-.32,-6.92,-9.79,-12.84,-15.75]
  for(const [i,z] of tables.entries()){
    const near=i===2, x=near?-1.713:-2.57, w=near?2.07:2.65
    const m=place(root,x,0,z)
    blocks.push([x-w*.5-.35,z-1.25,x+w*.5,z+1.25])
    sh(m,-.12,-.26,w+1.1,2.53,.008)
    box(m,0,.831,0,w,.099,1.31,0xffffff,grain)
    box(m,0,.767,0,w+.01,.03,1.314,0x4b2e2d)
    box(m,0,.744,0,w,.026,1.31,0xefc388)
    for(const leg of [-1,1]){
      disc(m,leg*.58,.396,0,.055,.064,.73,chrome)
      disc(m,leg*.58,.066,0,.121,.298,.105,chrome)
      const p=place(m,near?-.47:0,0,leg*.956,leg===1?PI:0)
      const size=near?1.25:2.05
      box(p,0,.208,0,size-.11,.4,.61,0x442733)
      box(p,0,.455,0,size,.16,.69,0xcb4d45,vinyl)
      box(p,0,.526,.003,size,.028,.694,0xfaced2)
      box(p,0,.799,-.27,size,.78,.17,0xaf3c3a,vinyl)
      box(p,0,1.18,-.27,size+.05,.063,.207,0xffdcc3)
      box(p,0,.912,-.17,size-.066,.338,.095,0xdb5e54,vinyl)
      box(p,0,.695,-.158,size,.04,.073,cream)
    }
    if(near)continue
    floral(m,-.95,.88,-.04)
    for(const side of [-1,1]){
      crockery(x+.035,.887,z+side*.36,1)
      crockery(x+.51,.887,z+side*.27,0)
    }
    bottle(m,-.6,.886,0,0xed4627,.72)
    const sign=place(m,.93,.895,-.17,.82,-.11)
    box(sign,0,.2,0,.29,.4,.03,0x783739)
    card(sign,0,.21,.018,.27,.37,menu)
  }
  // Ball lights still hang exactly where the ceiling once was.
  for(const z of [4.3,.03,-5.27,-9.16,-12.37,-15.8]){
    const p=place(root,-1.66,0,z)
    disc(p,0,21.68,0,.019,.019,36.39,0x44312a,6)
    disc(p,0,3.58,0,.083,.137,.18,0x7b563e)
    ball(p,0,3.30,0,.318,.31,.318,0xffc13b,12)
    ball(p,.092,3.358,.154,.213,.202,.186,0xffe690,10)
    ball(p,.13,3.388,.295,.082,.072,.043,0xffffdc,8,rough,false)
  }
  // The bar runs parallel to the aisle. It deliberately has no closing back wall.
  box(root,3.41,.543,-5.72,1.42,1.086,17.68,0xffffff,wallWood,2,1)
  card(place(root,2.69,.548,-5.72,-PI/2),0,0,0,17.68,1.04,wallWood,0xb4ac9d,17,1)
  box(root,3.37,1.097,-5.72,1.64,.112,17.92,0xffffff,grain,1,12)
  box(root,2.55,1.07,-5.72,.045,.057,17.92,0x926451)
  box(root,2.565,1.083,-5.72,.046,.029,17.9,0xf7dbae)
  box(root,2.68,.092,-5.72,.11,.176,17.68,0x352b2c)
  box(root,2.472,.236,-5.72,.064,.063,17.36,0xe4b77e)
  sh(root,2.381,-5.7,1.1,18.1)
  blocks.push([2.54,-14.686,4.2,3.25])
  for(let i=0;i<9;i++){
    const z=2.25-i*1.896,x=1.877,p=place(root,x,0,z)
    if(i===6)continue
    blocks.push([x-.392,z-.396,x+.392,z+.396])
    sh(p,-.175,-.18,1.208,1.23)
    disc(p,0,.052,0,.172,.361,.098,chrome)
    disc(p,0,.382,0,.045,.062,.67,chrome)
    disc(p,0,.722,0,.364,.34,.048,chrome,12)
    disc(p,0,.795,0,.344,.371,.121,0x5a8b4c,12,vinyl)
    disc(p,0,.85,0,.341,.341,.016,0xc4cd83,12)
    box(p,.289,.917,0,.036,.396,.027,chrome)
    box(p,.3,1.136,0,.113,.34,.588,0x4e7b41,vinyl)
    box(p,.302,1.299,0,.122,.026,.594,0xe2d58a)
    box(p,.71,.246,0,.28,.042,.04,chrome)
    crockery(2.923,1.16,z,1);crockery(2.90,1.16,z+.362)
    if(i%3===1)floral(root,3.094,1.16,z-.786)
    for(let j=0;j<2;j++)bottle(root,3.41+j*.17,1.162,z+.88,[0x3a6a44,0x602b22,0x977044][i%3],.93+j*.25)
    const light=place(root,2.68,0,z)
    if(i===6||i===7)continue
    disc(light,0,21.127,0,.018,.018,35.87,0x29232a,5)
    disc(light,0,3.265,0,.064,.182,.396,0xb4bdbe,8)
    disc(light,0,2.966,0,.182,.254,.227,0x39312d,8)
    disc(light,0,2.85,0,.231,.23,.028,0xffeb99,8,rough,false)
  }


  for(const z of [-12,-8,-4,.15]){
    const b=place(root,5.52,0,z,-PI/2)
    box(b,0,.625,0,3.9,1.225,.852,0xe5d9ba)
    box(b,0,1.24,0,3.97,.086,1.05,chrome)
    box(b,0,2.89,0,3.94,.972,.59,0xd4ded6)
    box(b,0,2.38,0,3.96,.096,.77,chrome)
    for(let i=0;i<4;i++){
      const a=-1.473+i*.98
      box(b,a,2.938,.314,.918,.744,.025,0x608185)
      box(b,a,2.626,.34,.915,.094,.025,0x395055)
      box(b,a,.644,.445,.907,1.04,.05,0xb5d2c6)
      box(b,a,.995,.482,.441,.05,.063,0x735a44)
      bottle(b,a-.114,1.286,.168,0x4f372e,1.32)
      bottle(b,a+.125,1.286,.163,0x326453,.81)
    }
    blocks.push([5,z-1.967,5.9,z+1.967])
  }
  const sign=place(root,1.87,3.79,-12.63,-.235)
  box(sign,0,0,0,2.67,1.21,.166,0xffdea6)
  card(sign,0,0,.086,2.56,1.094,diner)
  for(let i=0;i<12;i++)for(const dir of [-1,1])ball(sign,(i-5.5)*.218,dir*.562,.102,.039,.039,.039,0xffe2a3,5,rough,false)
  for(const [x,y,z,angle] of [[-3.52,2.5,-14.8,.58],[3.99,2,-2,-1.14],[-3.82,2.4,1.34,1.12]]){
    const crt=place(root,x,y,z,angle)
    box(crt,0,0,0,1.32,1.03,.818,0x332d38)
    card(crt,0,0,.415,1.18,.89,tv)
    for(let n=0;n<2;n++)disc(place(crt,0,.447,0,0,0,n?.59:-.59),0,.38,0,.009,.016,.806,chrome,5)
  }
  // A trail of emulsion left by a previous visitor. Some of the seats can only be seen from above.
  for(const [x,z,a] of [[-.455,-2.443,.32],[-.826,-2.94,-.25],[.603,-4.4,-.34],[.88,-5.2,.18],[-.52,-11.45,.57],[.185,-12.324,-.63]]){
    const shot=place(root,x,0,z,a)
    sh(shot,.008,.012,.446,.49,.003)
    card(place(shot,0,.011,0,0,-PI/2),0,0,0,.327,.39,a<0?firstShot:blank)
  }
  for(const [i,dx] of [-1,1,-1,1,-1,1].entries()){
    const x=dx*(10+4*sin(i*.23)),z=16-i*7.12
    const table=place(root,x,1.8*cos(i*1.21)-.58,z,i*1.79,.24*cos(i),.34*sin(i*.777))
    box(table,0,0,0,2.4,.12,1.48,0xffffff,grain)
    disc(table,0,-.41,0,.086,.062,.73,chrome,9)
    disc(table,0,-.76,0,.267,.397,.084,chrome,9)
    floral(table,-.46,.059,0)
    for(const a of [-1,1]){
      const stool=place(table,.14,-.342,a*1.06,i*.47,.22*a)
      disc(stool,0,-.128,0,.048,.047,.59,chrome,8)
      disc(stool,0,-.428,0,.16,.265,.055,chrome,9)
      disc(stool,0,.215,0,.311,.361,.176,0x75aa6b,12,vinyl)
    }
  }
  // A giant rangefinder with an oiled lens, chrome collars, leatherette and knurled dials.
  const cam=place(root,-1.528,1.386,-6.878,.365,0,.022).scale(new T.Vector3(.91,.938,.91))
  const glass=image(80,80,(x,y)=>{
    const u=x-40,v=y-40,r=sqrt(u*u+v*v)/40
    const shine=pow(clamp(1-((u+13)**2+(v+13)**2)/870),3)
    const rim=Math.exp(-((r-.78)**2)*87)
    const glow=clamp((u+v)/69)
    const v2=10+random()*12+shine*95+rim*38
    return [v2+glow*94,v2+shine*92+glow*17,v2+shine*65+glow*119+10]
  })
  const brand=label(72,24,'SUMMER','#25202a','#ffe8af')
  sh(root,-1.508,-6.875,2.06,1.211,.888)
  box(cam,0,0,0,1.79,.98,.534,0x28232d)
  box(cam,0,.375,0,1.815,.296,.552,0xe4d9bb)
  box(cam,0,-.472,0,1.816,.097,.551,0xcac5b7)
  box(cam,-.579,.371,.29,.421,.194,.051,0x322839)
  box(cam,-.592,.384,.323,.296,.141,.018,0x5385a7)
  box(cam,.522,.31,.295,.22,.154,.057,0x433c45)
  box(cam,.74,.338,.301,.09,.124,.061,0xf95935)
  for(let j=0;j<8;j++)box(cam,.763,.034-j*.046,.286,.215,.024,.067,0x443b38)
  card(cam,-.633,-.264,.27,.45,.161,brand)
  for(const side of [-1,1]){
    box(cam,.908*side,.166,0,.129,.146,.218,0x977855)
    disc(cam,.684*side,.566,0,.146,.145,.106,chrome,18)
    for(let i=0;i<12;i++)box(place(cam,.684*side,.561,0,i*TAU/12),.126,0,0,.065,.101,.022,0x7f7781)
  }
  disc(cam,.334,.555,0,.116,.103,.069,0xab4d35)
  disc(cam,.334,.624,0,.093,.103,.088,0xff5638)
  const lens=place(cam,-.034,-.025,.274,0,PI*.5)
  for(const [i,c] of [0x96806c,0xe8dfcd,0x25222b,0x443a38,0xb29b74,0x26212d,0x514956,0x161929].entries()){
    disc(lens,0,i*.053,0,.454-.017*i,.454-.017*i,.057,c,24)
  }
  for(let j=0;j<30;j++)box(place(lens,0,.14,0,TAU*j/30),.409,0,0,.029,.104,.032,0x38303a)
  put(lens,new T.CircleGeometry(.288,24).rotateX(-PI/2),0,.401,0,1,1,1,0xffffff,glass,1,1,false)
  ball(lens,-.092,.409,-.128,.046,.008,.041,0xffffff,8,rough,false)
  ball(lens,-.161,.409,-.078,.018,.008,.018,0xffffef,6,rough,false)
  // Developing counter.
  const kiosk=place(root,1.488,0,-9.529,-.459)
  blocks.push([.856,-10.15,2.201,-8.91])
  sh(kiosk,0,0,1.49,1.33)
  box(kiosk,0,.673,0,.9,1.336,.69,0xcd5142)
  box(kiosk,0,.107,0,.97,.211,.728,0x69252a)
  box(kiosk,0,1.415,0,1.026,.411,.754,cream)
  card(kiosk,0,1.421,.388,.983,.359,darkroom)
  box(kiosk,0,1.107,.354,.721,.174,.051,0x2b2635)
  box(kiosk,0,.939,.458,.778,.043,.262,chrome)
  card(place(kiosk,0,.99,.582,0,.27),0,0,0,.371,.418,blank)
  for(let i=0;i<3;i++)disc(place(kiosk,-.247+i*.227,.49,.36,0,PI/2),0,0,0,.061,.078,.036,[0xffce45,0x65ffee,0x6ad456][i])
  for(const side of [-1,1])for(let i=0;i<9;i++){
    const flat=place(root,side*(5.2+sin(i*1.66)*.55),1.94+(side===1?2.45:.3)+.41*sin(i*1.738),4-i*2.3,-side*(1.22-.73*cos(i)),.084,-.16*cos(i))
    card(flat,0,0,0,.41,.48,i%3===2?portrait:firstShot)
  }
  for(const dir of [1,-1])for(let i=0;i<4;i++){
    const x=dir*(1.02+random()*.53),y=dir===1?4.18+random()*.86:2.72+random()*1.38
    crockery(x,y,-6.6-i*2.6,i%2,true)
  }
  flush()

  // Only two instanced draws for all the cups and plates, even when they start to rain upwards.
  const cups=dishes.filter(d=>!d.type),plates=dishes.filter(d=>d.type)
  disc(root,0,.131,0,.131,.092,.247,0xffefdb,12)
  disc(root,0,.234,0,.134,.13,.027,0xa65131,12)
  disc(root,0,.259,0,.115,.114,.012,0x44222b,12)
  put(root,new T.TorusGeometry(.07,.017,4,9),.136,.139,0,1,1,1,cream)
  const cupMesh=flush(scene,cups.length)
  disc(root,0,.043,0,.253,.173,.076,cream,14)
  disc(root,0,.084,0,.253,.253,.016,0x306879,14)
  disc(root,0,.095,0,.232,.232,.012,cream,14)
  disc(root,0,.117,0,.093,.118,.046,0xf4c06c,10)
  box(root,.021,.147,.028,.065,.026,.051,0xffeda2)
  const plateMesh=flush(scene,plates.length)
  const prints=new T.InstancedMesh(new T.PlaneGeometry(.724,.852),new T.MeshBasicMaterial({map:firstShot,side:T.DoubleSide}),14)
  prints.frustumCulled=false;scene.add(prints)
  const mtx=new T.Object3D(),white=new T.Color(1,1,1),gold=new T.Color(1.18,.83,.67),skyTint=new T.Color(1.48,.74,.54)
  let now=0,minute=0,clock0=0,count=0,lastFall=-99,washed=-99,photos=0
  const hotspots=[
    {pos:[-1.03,1.958,-6.34],radius:5.67,label:'按快门 · 快进一分钟'},
    {pos:[1.067,1.566,-9.26],radius:4.29,label:'冲洗全家福'}
  ]
  function update(t,x,z){
    now=t
    sky.position.set(x,0,z)
    if(t-clock0>=60){
      const minutes=floor((t-clock0)/60)
      minute+=minutes;clock0+=minutes*60;lastFall=clock0
    }
    const age=t-lastFall,elapsed=t-washed
    if(photos>0 && elapsed>=1.65 && prints.material.map===firstShot){
      prints.material.map=portrait
      hotspots[1].label='再印一张'
    }
    const exposure=clamp(1-age*3),tone=clamp(elapsed*1.1)*clamp((13-elapsed)*.3)
    skyMaterial.color.copy(white).lerp(skyTint,tone).multiplyScalar(1+exposure*.38)
    for(const mat of toTint)mat.color.copy(white).lerp(gold,tone).multiplyScalar(1+exposure*.55)
    blimp.position.set(2.87*sin(t*.053),14.41+.36*sin(.43*t),-36)
    blimp.rotation.z=.06*sin(.49*t)
    for(const [list,mesh] of [[cups,cupMesh],[plates,plateMesh]]){
      list.forEach((p,i)=>{
        const a=age-p.phase*.19
        const b=a<4.3?clamp(a/4.3):0,h=b*b*15
        const float=p.floating?.15*sin(t*1.34+p.phase):0
        mtx.position.set(p.x+min(1,h)*(p.x>0?-1:1)*(.79+.59*cos(p.phase)),p.y+float+h,p.z+.36*sin(p.phase)*min(2,h))
        mtx.rotation.set(b*2.9+(p.floating?.9:.0),p.phase+b*3,b*4.4+(p.floating?.64*sin(t*.37+p.phase):0))
        mtx.scale.setScalar((p.floating?1.42:1)*(a<4.3?1:clamp((a-4.3)*2.1)))
        mtx.updateMatrix();mesh.setMatrixAt(i,mtx.matrix)
      })
      mesh.instanceMatrix.needsUpdate=true
    }
    prints.visible=elapsed>=0&&elapsed<15
    if(prints.visible){
      for(let i=0;i<prints.count;i++){
        const frac=clamp((elapsed-i*.085)*.68),u=1-(1-frac)**2
        const ax=(i%2?1:-1)*(.94+.31*sin(1.31*i)),ay=2+.63*(i%4)+.127*sin(2*t+i)
        mtx.position.set(1.257+(ax-1.257)*u,1.08+(ay-1.08)*u,-8.65-(.57*i+.45)*u)
        mtx.rotation.set(.187*sin(t+i),-.46+.46*u+.26*cos(t+i),.276*sin(t*.56+i))
        mtx.scale.setScalar((.485+.45*u)*clamp((15-elapsed)*.34))
        mtx.updateMatrix();prints.setMatrixAt(i,mtx.matrix)
      }
      prints.instanceMatrix.needsUpdate=true
    }
  }
  return {
    spawn:[0,0,0,.056],door:[0,-16,0],bounds:[-5.74,-16.56,5.72,5.84],blocks,
    hotspots,
    activate(i){
      if(i===0){
        count++;minute++;clock0=lastFall=now
        if(photos&&count%3===0){
          washed=now
          return '糟了，连全家福也掉上去了。'
        }
        return count%2?'又过了一分钟。盘子先回天上去了。':'再等一分钟，等他也坐下来。'
      }
      if(i===1){
        washed=now;photos++
        prints.material.map=firstShot
        return photos===1?'全家福里总是少了爸爸。今天，换我来按。':'别走，再给你们拍一张。'
      }
      return false
    },
    update,
    state(){return {minute,shots:count,prints:photos,rising:now-lastFall<5.8,developing:now-washed<15}}
  }
}
