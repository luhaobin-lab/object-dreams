import * as T from 'three'

// The shopping centre is never open. Every telephone has the same last message.
export function build(scene, spec) {
  const {PI,sin,cos,sqrt,atan2,min,max,abs,floor,pow}=Math
  const TAU=PI*2, clamp=n=>min(1,max(0,n)), ease=n=>clamp(n)**2*(3-2*clamp(n))
  let s=spec.seed|0
  const rand=()=>((s=Math.imul(1664525,s)+1013904223|0)>>>0)/4294967296
  const rgb=new Map()
  function tone(hex,shade){
    let c=rgb.get(hex)
    if(!c)rgb.set(hex,c=new T.Color(hex))
    return [c.r*shade,c.g*shade,c.b*shade]
  }
  // Triangle lists with baked face lighting. One draw per moving prop or static material.
  function batch(){
    const verts=[],uvs=[],colors=[],idx=[]
    const quad=(a,b,c,d,color,light=1,u=1,v=1)=>{
      const i=verts.length/3,col=tone(color,light)
      verts.push(...a,...b,...c,...d)
      if(Array.isArray(u))uvs.push(...u);else uvs.push(0,0,u,0,u,v,0,v)
      for(let k=0;k<4;k++)colors.push(...col)
      idx.push(i,i+1,i+2,i,i+2,i+3)
    }
    function box(x,y,z,w,h,d,c,k=1){
      const a=x-w/2,b=x+w/2,f=z+d/2,g=z-d/2,l=y-h/2,r=y+h/2
      quad([a,l,f],[b,l,f],[b,r,f],[a,r,f],c,k)
      quad([b,l,g],[a,l,g],[a,r,g],[b,r,g],c,k*.69)
      quad([a,l,g],[a,l,f],[a,r,f],[a,r,g],c,k*.58)
      quad([b,l,f],[b,l,g],[b,r,g],[b,r,f],c,k*.77)
      quad([a,r,f],[b,r,f],[b,r,g],[a,r,g],c,k*1.22)
      quad([a,l,g],[b,l,g],[b,l,f],[a,l,f],c,k*.42)
    }
    function ring(x,y,z,levels,n,c,k=1){
      // horizontal rings are [height,rx,rz,optional centreX,optional centreZ]
      const pt=([h,r,v=r,X=0,Z=0],a)=>[x+X+sin(a)*r,y+h,z+Z+cos(a)*v]
      for(let j=0;j<levels.length-1;j++){
        const r=levels[j],q=levels[j+1],d=q[0]-r[0],b=r[1]-q[1]
        for(let i=0;i<n;i++){
          const a=TAU*i/n,t=TAU*(i+1)/n,h=(a+t)*.5
          const v=(.49*cos(h-.38)*d+.77*b)/(sqrt(d*d+b*b)||1)
          quad(pt(r,a),pt(r,t),pt(q,t),pt(q,a),c,k*max(.2,.63+v))
        }
      }
    }
    function tube(path,r,c,sides=6){
      const geo=new T.TubeGeometry(new T.CatmullRomCurve3(path.map(v=>new T.Vector3(...v))),max(9,path.length-1),r,sides,false)
      const p=geo.attributes.position,n=geo.attributes.normal,m=verts.length/3
      for(let i=0;i<p.count;i++){
        verts.push(p.getX(i),p.getY(i),p.getZ(i));uvs.push(0,0)
        colors.push(...tone(c,.68+n.getY(i)*.42+n.getZ(i)*.16+n.getX(i)*.2))
      }
      for(const v of geo.index.array)idx.push(m+v)
      geo.dispose()
    }
    const add=(map=null,parent=scene,opts={})=>{
      const g=new T.BufferGeometry()
      for (const [key,values,stride] of [['position',verts,3],['uv',uvs,2],['color',colors,3]])g.setAttribute(key,new T.Float32BufferAttribute(values,stride))
      g.setIndex(idx)
      const mat=new T.MeshBasicMaterial({vertexColors:true,map,side:T.DoubleSide,...opts})
      const mesh=new T.Mesh(g,mat)
      parent.add(mesh);return mesh
    }
    return {quad,box,ring,tube,add}
  }
  const texture=(w,h,draw)=>{
    const cv=document.createElement('canvas')
    cv.width=w;cv.height=h
    draw(cv.getContext('2d'),w,h)
    const tex=new T.CanvasTexture(cv)
    tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping
    tex.magFilter=T.NearestFilter;tex.minFilter=T.NearestMipmapLinearFilter
    return tex
  }
  function grains(g,w,h,n,base=1){
    const im=g.getImageData(0,0,w,h),a=im.data
    for(let i=0;i<a.length;i+=4){
      const v=(rand()+rand()-1)*n
      for(let j=0;j<3;j++)a[i+j]=a[i+j]*base+v
    }
    g.putImageData(im,0,0)
  }
  const tile=texture(256,256,(g,w,h)=>{
    for(let j=0;j<8;j++) for(let i=0;i<8;i++){
      const x=i*32,y=j*32
      g.fillStyle='#756d85';g.fillRect(x,y,32,32)
      g.fillStyle=i===0||i===7?'#326675':i===1||i===6?'#ba7380':(i+j)%2?'#efe5c8':'#d8d2ca'
      g.fillRect(x+1,y+1,31,31)
      g.fillStyle='#fff5cc';g.fillRect(x+1,y+1,31,1)
      if(i===1||i===6){
        g.save();g.translate(x+16,y+16);g.rotate(PI/4)
        g.fillStyle='#dfbd85';g.fillRect(-11,-11,22,22)
        g.fillStyle='#456672';g.fillRect(-8,-8,16,16);g.restore()
      }
    }
    for(let i=0;i<165;i++){
      g.fillStyle=rand()<.5?'#fbf2de19':'#24203010'
      g.fillRect(floor(rand()*w),floor(rand()*h),1+rand()*8,1+rand()*2)
    }
    grains(g,w,h,28)
  })
  const worn=texture(64,64,(g,w,h)=>{
    g.fillStyle='#eeeeef';g.fillRect(0,0,w,h);grains(g,w,h,29)
  })
  const sky=texture(256,256,(g,w,h)=>{
    g.fillStyle='#1d2a6f';g.fillRect(0,0,w,h)
    for(let i=0;i<125;i++){
      g.fillStyle='#b5caff';g.fillRect(floor(rand()*w),floor(rand()*h),1,1)
    }
    for(let i=0;i<20;i++){
      const x=rand()*w,y=rand()*h
      for(let j=0;j<130;j++){
        const ox=x+(rand()-.5)*71,oy=y+(rand()+rand()-1)*16
        g.fillStyle=j<62?'#63507f25':'#97afe225'
        g.beginPath();g.ellipse(ox,oy,rand()*13,rand()*7,0,0,TAU);g.fill()
      }
    }
    grains(g,w,h,13)
  })
  const clocks=texture(256,256,(g,w,h)=>{
    g.fillStyle='#ecdec2';g.fillRect(0,0,w,h)
    g.translate(128,128);g.textAlign='center';g.textBaseline='middle'
    for(let j=0;j<60;j++){
      const a=j*PI/30
      g.fillStyle='#27223f'
      g.save();g.rotate(a);g.fillRect(j%5?-1:-2,-121,j%5?2:4,j%5?6:15);g.restore()
      if(j%5===0){
        g.font='bold 27px Georgia,serif';g.fillText(j?j/5:12,88*sin(a),-88*cos(a))
      }
    }
    g.fillRect(-3,-84,6,89);g.fillRect(-6,-4,78,8)
    g.fillStyle='#913238';g.fillRect(-5,-5,10,10)
    g.fillRect(-1,-13,2,109)
    grains(g,w,h,17)
  })
  const face=texture(192,192,(g,w,h)=>{
    g.fillStyle='#efd6a2';g.fillRect(0,0,w,h);g.translate(96,96)
    g.textAlign='center';g.textBaseline='middle'
    function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
    circle(0,0,91,'#806550');circle(0,0,87,'#362f33');circle(0,0,50,'#c19d6d')
    circle(0,0,46,'#faf1d4');circle(0,0,40,'#b48d60');circle(0,0,38,'#f5e6ca')
    g.font='bold 19px Georgia, serif';g.fillStyle='#2c2942';g.fillText('03·00',0,0)
    for(let j=0;j<10;j++){
      const a=j*.531+.53,x=68*cos(a),y=-68*sin(a)
      circle(x,y,16,'#090e26');circle(x,y+2,14,'#fff8df')
      g.fillStyle='#201f28';g.font='bold 20px Helvetica';g.fillText((j+1)%10,x,y+3)
    }
    g.fillStyle='#ba8646';g.fillRect(57,10,36,11)
    grains(g,w,h,18)
  })
  const signs=texture(512,512,(g,w,h)=>{
    const titles=['ORCHID','CINEMA','TELEPHONE','S U N D A Y','MOON TOYS','CAFE  ·  24','3 : 0 0','G A L E R I E']
    const colors=['#fcb3bb','#87ecdf','#ebca70','#9cc7ff','#e9b0ce','#eaa984','#f7a27f','#91d5ca']
    titles.forEach((title,j)=>{
      const y=j*64
      g.fillStyle='#241d36';g.fillRect(0,y,w,64)
      g.fillStyle=colors[j];g.fillRect(0,y+4,w,2);g.fillRect(0,y+58,w,2)
      g.font=(j%2===0?'bold 44px Georgia,serif':'bold 43px Arial,sans-serif')
      g.textBaseline='middle';g.textAlign='center';g.fillText(title,256,y+34)
      g.fillRect(27,y+29,9,9);g.fillRect(476,y+29,9,9)
    })
    grains(g,w,h,14)
  })
  const core=batch(),stone=batch(),floorB=batch(),roof=batch(),shopSigns=batch(),shadows=batch()
  const boxes=core.box,slab=stone.box
  function sign(pts,j){
    const v0=1-(j+1)/8,v1=1-j/8
    shopSigns.quad(...pts,0xffffff,1,[0,v0,1,v0,1,v1,0,v1])
  }
  const uvCircle=(img,r,parent,x,y,z,angle=0)=>{
    const cir=new T.Mesh(new T.CircleGeometry(r,32),new T.MeshBasicMaterial({map:img,side:T.DoubleSide}))
    cir.position.set(x,y,z);cir.rotation.x=angle;parent.add(cir)
    return cir
  }
  scene.fog=new T.Fog(0x382943,9,39)
  scene.background=new T.Color(0x241b34)
  // Enclosed galleria. The sky above the atrium is printed on plastic panels.
  for(let i=-2;i<3;i++)
    floorB.quad([i*5-2.5,0,10],[i*5+2.5,0,10],[i*5+2.5,0,-30],[i*5-2.5,0,-30],0xffffff,i===0?.47:.26,1,8)
  for(let j=0;j<10;j++){
    const z=8-j*4
    for(const side of [-1,1]){
      const x0=side*3.65
      roof.quad([x0,8.45,z+2],[0,10,z+2],[0,10,z-2],[x0,8.45,z-2],0xffffff,.92,.5,1)
      boxes(side*3.6,8.37,z,.28,.3,4,0x324752)
      boxes(side*3.42,8.23,z,.11,.13,4,0x9ce4ed)
      for(let k=1;k<=4;k++)
        boxes(x0*k/4,9.94-1.55*k/4,z,.05,.08,4,0x203242)
      core.tube([[x0,8.4,z-2],[0,9.97,z-2]],.087,0x323748,5)
    }
  }
  boxes(0,9.94,-10,.18,.24,40,0x363749)
  for(const z of [-29.92,9.92]){
    boxes(0,4,z,21,8,.18,0x375859)
    roof.quad([-10,8,z],[10,8,z],[10,10.5,z],[-10,10.5,z],0xffffff,.7,3,1)
    for(let j=-5;j<6;j++){
      const zz=z<0?z+.15:z-.15
      slab(j*1.93,4.15,zz,1.8,7.9,.1,0x574966)
      boxes(j*1.93,2.1,zz,1.58,3.4,.19,0x231932)
      boxes(j*1.93,6.1,zz,1.58,2.83,.19,0x241a36)
    }
  }
  const featureLights=batch()
  function beam(x,y,z,w,d){
    boxes(x,y,z,w,.054,d,0xfffce8)
    boxes(x,y+.044,z,w+.115,.08,d+.115,0x655e69)
  }
  const mannequinTones=[0xded6d1,0x9f99ad,0xa5a1ae,0xbdc1d2]
  function doll(b,x,y,z,side=0,shirt=0xac6078,bare=false){
    const skin=mannequinTones[bare?0:2]
    const look=side*.04
    for(const hand of [-1,1]){
      const dx=x+hand*.119
      b.box(dx,y+.075,z+.03,.118,.12,.225,skin)
      b.ring(dx,y,z,[[.11,.046],[.36,.075],[.5,.069],[.92,.104,.108,-hand*.019]],6,skin)
      b.tube([[x+hand*.18,y+1.4,z],[x+hand*.255,y+1.34,z],[x+hand*.275,y+1.06,z+.024],[x+hand*.256,y+.79,z+.074]],.056,skin,6)
      b.ring(x+hand*.256,y,z+.067,[[.647,.014],[.73,.043,.052],[.806,.038]],6,skin)
    }
    b.ring(x,y,z,[[.77,.1,.097],[.92,.201,.146],[1.12,.14,.113],[1.29,.205,.166],[1.41,.234,.118],[1.46,.096,.08]],8,bare?skin:shirt)
    b.ring(x,y,z,[[1.44,.063,.067],[1.55,.062,.07],[1.58,.084,.11,look,.027],[1.69,.122,.138,look],[1.79,.11,.12,look],[1.85,.065,.073,look],[1.865,0,0,look]],8,skin)
  }
  const glazings=[]
  
  // Windows have independently switched backlights, while the rest of the street is batched.
  for(const side of [-1,1]){
    const S=side
    slab(S*7.2,4.14,-10,7.1,.32,40,0xd1bcbd)
    slab(S*7.25,8.43,-10,7.1,.38,40,0xa87c88)
    boxes(S*3.64,4.13,-10,.14,.32,40,0x21605c)
    boxes(S*3.56,4.19,-10,.05,.06,40,0xeec785)
    boxes(S*3.61,5.22,-10,.09,.106,40,0xbc8659)
    boxes(S*3.64,4.6,-10,.08,.08,40,0x476e69)
    for(let i=0;i<93;i++)boxes(S*3.64,4.77,9.97-i*.43,.055,.94,.055,0x44625c)
    for(let j=0;j<8;j++){
      const z=7.5-5*j
      const col=j%2?0xd49f98:0x60a399
      const display=batch()
      for(const deck of [0,1]){
        const y=deck*4.3
        slab(S*5.36,y+1.82,z+2.42,.74,4,.17,col)
        slab(S*7.42,y+1.82,z+2.44,4.28,3.96,.12,0xa3727c)
        slab(S*9.2,y+1.95,z,.24,4.14,5,0x45354a)
        slab(S*5.67,y+.27,z,.79,.53,4.82,0x662e4a)
        slab(S*5.66,y+3.55,z,.9,1.03,4.94,col)
        boxes(S*5.16,y+3.07,z,.09,.12,4.81,0xe6b880)
        boxes(S*5.19,y+.53,z,.058,.117,4.8,0x7c736b)
        boxes(S*5.82,y+.61,z,1.28,.08,4.91,0xd2b4a7)
        const xx=S*5.18,k=(j+deck*3+(S>0?2:0))%8
        sign([[xx,y+3.17,z-2*S],[xx,y+3.17,z+2*S],[xx,y+3.78,z+2*S],[xx,y+3.78,z-2*S]],k)
        for(let a=-2;a<=2;a++){
          const zp=z+a*.921
          if(deck===0){
            display.box(S*8.95,y+1.8,zp,.06,3.28,.876,(j+S+2)%2?0xfedb9a:0x83e9e3)
          }else boxes(S*8.95,y+1.8,zp,.06,3.28,.876,0x483243)
          boxes(S*5.3,y+1.83,zp-.44,.08,2.5,.048,0x392842)
        }
        if(deck)continue
        beam(S*6.3,3.72,z,.42,3.24)
        beam(S*4.13,3.86,z,.23,2.52)
        if((j+S+2)%2===0){
          for(let c=-1;c<=1;c++){
            const zz=z+1.39*c,xx=S*5.9
            boxes(xx,.735,zz,.72,.2,.91,0x65948e)
            boxes(xx,1.23,zz,.57,.8,.82,0xe1c975)
            boxes(xx-S*.291,1.14,zz+.1,.02,.62,.27,0xcac6ba)
            boxes(xx-S*.302,1.31,zz-.204,.04,.274,.23,0x423344)
            for(const r of [-1,1]){
              core.quad([xx+r*.41,1.63,zz+.486],[xx+r*.41,1.63,zz-.486],[xx,1.98,zz-.486],[xx,1.98,zz+.486],0x383749)
              core.quad([xx-.306,1.63,zz+r*.411],[xx+.306,1.63,zz+r*.411],[xx,1.98,zz+r*.411],[xx,1.98,zz+r*.411],0xccaf6a)
            }
          }
        }else for(let c=-1;c<=1;c+=2)doll(core,S*5.92,.67,z+.85*c,-S,c>0?0xc68396:0x66a7b1)
      }
      const lit=display.add()
      lit.material.color.setScalar(.17)
      glazings.push({m:lit.material,z})
      // Ribbed columns and shop awnings
      const column=S*4.77
      slab(column,4.12,z+2.45,.45,8.21,.525,0x9f8290)
      for(const y of [.25,3.73,4.61,7.97]){
        boxes(column,y,z+2.45,.557,.26,.66,0x366862)
        boxes(column,y+.13,z+2.45,.577,.044,.68,0xe1b972)
      }
      for(const y of [1.9,6.2])boxes(S*4.53,y,z+2.45,.074,2.88,.066,0xefd3ae)
      shadows.quad([S*4.6,.003,z+2.45],[S*3.05,.003,z+2.12],[S*3.05,.003,z+1.52],[S*4.94,.003,z+2.12],0x281c35)
    }
  }
  // Landing over the far aisle and a pair of stalled escalators.
  slab(0,4.14,-19,8.26,.36,9.78,0xb89490)
  boxes(0,4.19,-14.09,8,.29,.09,0x346865)
  boxes(0,4.09,-14.037,8,.048,.042,0xe9bf89)
  boxes(0,5.15,-14.09,3.55,.11,.084,0xc4906a)
  for(let i=-4;i<=4;i++)boxes(i*.38,4.73,-14.09,.05,.82,.05,0x307569)
  boxes(0,3.88,-15.89,6,.06,.25,0xffecd5)
  boxes(0,3.88,-20.19,6,.06,.25,0xffecd5)
  for(const side of [-1,1]){
    const m=side*2.85
    for(let j=0;j<23;j++){
      const y=(j+1)*.1878,z=-7.31-j*.303
      boxes(m,y-.113,z,1.48,.222,.321,0x3c3f51)
      boxes(m,y-.015,z+.166,1.41,.027,.021,0xd49960)
    }
    for(const k of [-1,1]){
      const x=m+k*.79
      const bx=x-k*.02
      featureLights.quad([bx,.58,-7.116],[bx,4.884,-14.24],[bx,4.988,-14.24],[bx,.672,-7.116],0xffc385)
      featureLights.box(x,.354,-6.728,.137,.418,.09,0xffb28a)
      for(let j=0;j<7;j++){
        const at=-7.124-j
        stone.quad([bx,.02,at],[bx,.02,at-.97],[bx,1.001+j*.602,at-.97],[bx,.408+j*.602,at],0x534764)
      }
      core.quad([x,.04,-7.12],[x,.04,-14.24],[x,4.3,-14.24],[x,.04,-7.12],0x5d495f)
      core.quad([x,.04,-7.12],[x,4.3,-14.24],[x,5.1,-14.24],[x,.87,-7.12],0x396774)
      core.quad([x,.06,-6.81],[x,.06,-7.12],[x,.86,-7.12],[x,.65,-6.81],0x396774)
      core.tube([[x,.08,-6.81],[x,.54,-6.74],[x,.82,-7.04],[x,1.13,-7.45],[x,4.91,-13.77],[x,5.1,-14.26],[x,5.1,-14.9]],.079,0x2b2533)
      core.tube([[x-k*.03,.68,-7.12],[x-k*.03,4.98,-14.24]],.021,0xf6cca4)
    }
    slab(m,1.65,-12.69,1.54,3.08,2.84,0x645762)
  }
  // The clock has been stuck on three for years.
  const clockZ=-10.28,clockY=5.78
  for(const x of [-.72,.72])boxes(x,8.35,clockZ,.064,3.49,.07,0xb3a38a)
  const clockBody=batch()
  clockBody.ring(0,0,0,[[-.29,0],[-.29,1.26],[-.13,1.34],[.245,1.34],[.288,1.24],[.29,0]],32,0x353748)
  clockBody.ring(0,0,0,[[.28,1.29],[.341,1.259],[.341,1.175],[.29,1.142]],32,0xb88355)
  const housing=clockBody.add();housing.rotation.x=PI/2;housing.position.set(0,clockY,clockZ)
  uvCircle(clocks,1.177,scene,0,clockY,clockZ+.329)
  uvCircle(clocks,1.177,scene,0,clockY,clockZ-.302).rotation.y=PI
  // Muted lamp pools are painted on the terrazzo; bloom is limited to the strips.
  const pool=texture(128,128,(g,w,h)=>{
    const grad=g.createRadialGradient(64,64,2,64,64,64)
    grad.addColorStop(0,'#ffffffff');grad.addColorStop(.12,'#fff9')
    grad.addColorStop(.36,'#fff3');grad.addColorStop(1,'#fff0')
    g.fillStyle=grad;g.fillRect(0,0,w,h)
  })
  const halos=batch(),dark=batch()
  function bloom(x,y,z,w,h,c,amt){
    halos.quad([x-w,y-h,z],[x+w,y-h,z],[x+w,y+h,z],[x-w,y+h,z],c,amt)
  }
  function ground(b,x,z,w,d,c,k=1){
    b.quad([x-w,.009,z+d],[x+w,.009,z+d],[x+w,.009,z-d],[x-w,.009,z-d],c,k)
  }
  for(let i=0;i<5;i++){
    const z=-1-i*6.4
    if(i!==1&&i!==2){
      boxes(0,7.71,z,7.3,.21,.24,0x396a73)
      for(const a of [-1,1])beam(a*1.84,7.55,z,2.81,.39)
    }
    for(const side of [-1,1]){
      const x=side*3.462
      for(let j=0;j<2;j++){
        const at=z-j*3
        boxes(x,4.08,at,.085,.092,2.79,0xffbdc3)
        bloom(x,4.08,at,.74,.77,0xffa49b,.3)
        ground(halos,x,at,1.8,3.81,side===-1?0xc3edff:0xfb95ac,.41)
      }
    }
  }
  bloom(0,clockY,clockZ+.382,2.39,2.39,0xffcb97,.137)
  boxes(0,6.52,-22,6.87,1.57,.44,0x302236)
  sign([[-3.3,5.88,-21.76],[3.3,5.88,-21.76],[3.3,7.12,-21.76],[-3.3,7.12,-21.76]],6)
  // A row of telephones patiently waiting their turn on the upper floor.
  const yellow=0xffbc26, plastic=0xf4a918, black=0x281e35
  function receiver(){
    const b=batch()
    b.tube([[-.65,-.082,0],[-.59,.011,0],[-.42,.104,0],[0,.139,0],[.42,.104,0],[.59,.011,0],[.65,-.082,0]],.097,yellow,8)
    for(const a of [-1,1]){
      b.ring(.635*a,0,0,[[-.159,.025],[-.144,.194],[-.097,.216],[.002,.189],[.09,.142],[.115,.074],[.12,0]],12,yellow)
      b.ring(.635*a,0,0,[[-.167,0],[-.167,.178],[-.143,.197]],12,0xbf7824)
      for(let j=0;j<6;j++)b.box(.635*a+.109*cos(j*TAU/6),-.168,.102*sin(j*TAU/6),.035,.009,.023,black)
      b.ring(.635*a,0,0,[[-.128,.21],[-.117,.215]],12,0xb66f28)
    }
    return b.add(worn)
  }
  const phoneX=-.937,phoneZ=-5.46
  slab(phoneX,.17,phoneZ,.851,.35,.937,0x255052)
  boxes(phoneX,.065,phoneZ,.99,.081,1.02,0xb68051)
  boxes(phoneX,.352,phoneZ,1.319,.088,1.27,0x332442)
  boxes(phoneX,.31,phoneZ,1.32,.034,1.265,0xcd9655)
  ground(dark,phoneX,phoneZ,1.15,1.09,0x11051f)
  const body=batch()
  body.ring(0,0,0,[[0,.799,.628],[.027,.864,.67],[.086,.868,.675]],10,black)
  body.ring(0,0,0,[[.062,.868,.675],[.195,.86,.654],[.256,.823,.61],[.45,.697,.435,0,-.138],[.63,.55,.28,0,-.259],[.643,0,0,0,-.26]],10,yellow)
  for(const side of [-1,1]){
    body.box(.44*side,.592,-.231,.146,.215,.445,plastic)
    body.box(.44*side,.653,-.442,.11,.223,.091,yellow)
    body.box(.44*side,.653,-.041,.11,.223,.083,yellow)
  }
  const base=body.add(worn);base.position.set(phoneX,.4,phoneZ);base.rotation.y=.123;base.scale.x=.91
  const dial=uvCircle(face,.371,scene,phoneX+.053,.91,phoneZ+.389,-.799)
  const rim=batch()
  rim.ring(0,0,0,[[-.263,.417],[-.08,.416],[-.046,.388],[-.009,.376],[-.004,0]],20,0xc48021)
  const bezel=rim.add(worn);bezel.position.copy(dial.position)
  bezel.rotation.set(PI/2-.799,.123,0,'YXZ')
  dial.rotation.order='YXZ';dial.rotation.y=.123
  const handset=receiver();handset.scale.setScalar(.867)
  const second=receiver()
  const wire=batch()
  // Construct each spring once and stretch it between a jack and the moving receiver.
  function spring(anchor,hand,end,bend,loops){
    const curl=batch(),axis=new T.Vector3(0,1,0),direction=new T.Vector3()
    const path=Array.from({length:loops*7+1},(_,i)=>{
      const r=i/(loops*7),a=r*TAU*loops
      return [bend*sin(PI*r)+.046*cos(a),r,.042*sin(a)]
    })
    curl.tube(path,.017,black,5)
    const link=curl.add()
    link.position.fromArray(anchor)
    return ()=>{
      direction.copy(end).multiply(hand.scale).applyQuaternion(hand.quaternion).add(hand.position).sub(link.position)
      link.scale.y=direction.length()
      link.quaternion.setFromUnitVectors(axis,direction.normalize())
    }
  }
  const rope=[]
  for(let i=0;i<=464;i++){
    const f=i/464,phi=TAU*71*f
    rope.push([-.8*(1-f)+.92*sin(3*TAU*f)*sin(f*PI)+.079*sin(phi),.128+.078*cos(phi),phoneZ+.23-12.86*f+.067*sin(phi)])
  }
  wire.tube(rope,.028,black,6)
  wire.tube([[phoneX+.261,.46,phoneZ+.207],[-.26,.34,phoneZ+.39],[-.461,.09,phoneZ+.389],rope[0]],.033,black)
  wire.tube([[1.386,.65,-10.18],[1.28,.274,-10.24],[1.05,.126,-10.31],[.75,.076,-10.42],rope[173]],.036,black)
  const stretch=spring([phoneX-.68,.574,phoneZ+.19],handset,new T.Vector3(-.755,-.116,0),-.241,15)
  const replay=spring([1.386,.65,-10.18],second,new T.Vector3(.719,-.016,0),.115,10)
  wire.add()
  // Off-camera mannequins advance by one floor tile, but never enter the walking lane.
  const walkers=[]
  for(const [i,[sx,sz]] of [[-1.72,-7.25],[1.55,-7.64],[-1.44,-13.1],[1.374,-15.36],[-3.71,-3.02],[3.28,-4.3],[-2.8,3.55],[3.9,4.3]].entries()){
    const b=batch()
    doll(b,0,0,0,0,i%2?0xd4aaa5:0x86aaa9,true)
    const m=b.add(worn)
    m.position.set(sx,0,sz);m.rotation.y=Math.atan2(-sx,-sz)
    walkers.push({m,sx,steps:0,armed:false,lastSeen:0})
  }
  // The recorded message has a mannequin to play it back.
  const b=batch()
  doll(b,0,0,0,0,0x524864,true)
  const listener=b.add(worn)
  listener.position.set(1.187,0,-10.55);listener.rotation.y=-.28
  ground(dark,1.22,-10.55,.86,.72,0x151123)
  for(let j=0;j<9;j++){
    const z=4-j*3.24
    for(const side of [-1,1]){
      doll(core,side*4.16,4.31,z,-side,0x80668a,true)
    }
  }
  // End-of-corridor elevator panels, on both floors and behind the player.
  for(const s of [-1,1]){
    const z=s>0?9.5:-29.51
    for(const x of [-3.89,0,3.89]){
      for(const y of [0,4.2]){
        slab(x,y+1.625,z,3.09,3.25,.18,0x453652)
        for(const u of [-1,1]){
          slab(x+u*.647,y+1.356,z-s*.14,1.255,2.712,.06,0x736378)
          boxes(x+u*1.347,y+1.38,z-s*.14,.072,2.76,.066,0xb38e61)
        }
        boxes(x,y+2.937,z-s*.172,.576,.21,.06,0x211629)
        featureLights.box(x,y+2.937,z-s*.206,.095,.087,.045,0xff9365)
        boxes(x+1.784,y+1.29,z-s*.115,.132,.396,.059,0x968071)
      }
    }
  }
  // Suspended floor directory. A strip of light travels down the arcade when the line opens.
  const storeGlow=batch()
  for(const side of [-1,1]){
    for(const z of [-7.26,-9.99,-12.42]){
      const x=side*2.008,sz=1.07+(-z-7.26)*.605
      featureLights.box(x,sz,z,.04,.173,.35,0xfac786)
      storeGlow.quad([x-.728,sz-.728,z],[x+.728,sz-.728,z],[x+.728,sz+.728,z],[x-.728,sz+.728,z],0xffb666,.3)
    }
    featureLights.box(side*1.975,2.86,-13.48,.04,1.64,.084,0xffc995)
    ground(dark,side*2.996,-9.55,2.01,6.75,0x1c1224)
    ground(storeGlow,side*.964,-9.56,1.96,7.31,side>0?0xffaf88:0xffc571,.52)
    ground(storeGlow,side*2.159,-6.817,1.005,2.061,0xfe846e,.77)
    ground(storeGlow,side*1.348,-14.19,2.58,5.71,0xffc677,.51)
    bloom(side*3.04,4.09,-15.75,1.61,.37,0x93ccff,.64)
  }
  ground(dark,0,-15.4,5.45,6.23,0x251c33)
  ground(dark,-.93,-5.47,1.84,1.24,0x110b1a)
  ground(halos,-.96,-4.54,1.46,2.68,0xffbb61,.34)
  ground(halos,.41,-3.09,1.79,4.16,0x9abbf2,.171)
  ground(halos,-.1,-11.59,2.79,4.46,0xff9fc2,.13)
  boxes(0,4.52,-13.827,3.548,.621,.199,0x793d50)
  sign([[-1.711,4.247,-13.677],[1.711,4.247,-13.677],[1.711,4.783,-13.677],[-1.711,4.783,-13.677]],7)
  for(let h=0;h<2;h++)featureLights.box(0,4.2+h*.607,-13.577,3.57,.043,.04,0xffc98a)
  const mobileShadow=batch()
  for(const a of walkers)ground(mobileShadow,a.sx,a.sz,.784,.831,0x0f0b1b)
  const shade=mobileShadow.add(pool,scene,{transparent:true,depthWrite:false,opacity:.89})
  shade.frustumCulled=false
  const shadowPos=shade.geometry.attributes.position
  const shimmer=storeGlow.add(pool,scene,{transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  const luminous=featureLights.add();luminous.material.color.setScalar(.2)
  const fittings=core.add()
  const finish=stone.add(worn)
  const floorMesh=floorB.add(tile)
  const ceiling=roof.add(sky)
  shopSigns.add(signs)
  shadows.add(null,scene,{transparent:true,opacity:.27,depthWrite:false})
  dark.add(pool,scene,{transparent:true,depthWrite:false,opacity:.93})
  halos.add(pool,scene,{transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  let now=0,picked=-100,played=-100,lit=false,heard=false,count=0,steps=0
  const hotspots=[
    {pos:[-.785,1.301,-4.901],radius:4.216,label:'拿起听筒'},
    {pos:[.82,1.42,-10.14],radius:3.81,label:'听留言'}]
  return {
    spawn:[0,0,0,.052],door:[0,-18,0],
    bounds:[-4.31,-19.4,4.31,8.43],
    blocks:[[-1.73,-6.06,-.721,-4.866],[.99,-10.87,1.49,-10.26],[-3.69,-14.36,-1.92,-6.62],[1.92,-14.36,3.69,-6.62]],
    hotspots,
    activate(i){
      count++
      if(i===0){
        lit=!lit;picked=now;hotspots[0].label=lit?'挂断电话':'拿起听筒'
        return lit?'灯一盏一盏亮了。有人跟在我后面。':'我挂断了。铃声却没停。'
      }
      heard=!heard;played=now;hotspots[1].label=heard?'再听一遍':'听留言'
      return heard?'妈妈说下班来接我。三点以后，模特们都学会了她的声音。':'「你站在原地别动，我马上就到。」'
    },
    update(t,x,z,yaw=0){
      now=t
      const pick=(lit?1:-1)*(ease((t-picked)*1.12)-(lit?0:1))
      const rise=(heard?1:-1)*(ease((t-played)*.84)-(heard?0:1))
      handset.position.set(phoneX+.071+pick*.54,1.414+.043*sin(t*2.3)+pick*.837,phoneZ-.128+pick*.185)
      const hue=.36+.64*pick
      luminous.material.color.setScalar(.11+pick*1.61)
      shimmer.material.opacity=pick*(.84+.07*sin(t*7))
      floorMesh.material.color.set(.296+.438*hue,.301+.307*hue,.53+.17*hue)
      fittings.material.color.set(.33+.64*hue,.38+.43*hue,.574+.225*hue)
      finish.material.color.set(.17+.79*hue,.193+.556*hue,.483+.263*hue)
      ceiling.material.color.set(1,.94-.412*rise,1-rise*.22)
      handset.rotation.set(.12+pick*.1,.043+.21*pick,.12+.039*sin(t*1.61)-pick*.88)
      dial.rotation.z=-1.58*sin(PI*ease((t-picked)*.811))
      second.position.set(.747,1.046+.042*sin(t*2.5)+rise*.918,-10.056)
      second.rotation.set(.14,.01,.24-rise*1.46)
      second.scale.setScalar(.623)
      stretch();replay()
      for(let j=0;j<glazings.length;j++){
        const win=glazings[j],delay=abs(win.z+4.84)*.12
        const power=ease((t-picked-delay)*3)
        win.m.color.setScalar(.17+(lit?power:1-power)*1.44)
      }
      listener.rotation.y=-.37-rise*.47
      listener.position.y=rise*(.63+.11*sin(t*2))
      for(let i=0;i<walkers.length;i++){
        const walker=walkers[i],{m,sx}=walker,p=m.position
        const d=Math.hypot(x-p.x,z-p.z)
        const facing=((x-p.x)*sin(yaw)+(z-p.z)*cos(yaw))/(d||.01)
        if(facing>.45){walker.armed=true;walker.lastSeen=yaw}
        if(facing<-.55 && walker.armed && cos(yaw-walker.lastSeen)<.51 && d>2&&d<16&&walker.steps<4){
          const r=Math.min(.49,1.48/d)
          const next=p.z+(z-p.z)*r
          const besideTable=sx<0&&next < -4.56&&next > -6.24
          const besideStairs=next < -6.35&&next > -14.6
          p.x=Math.sign(sx)*min(besideStairs?1.635:4.2,max(besideTable?2.01:1.06,abs(p.x)*(1-r)))
          p.z=next
          m.rotation.y=Math.atan2(x-p.x,z-p.z)
          walker.armed=false;walker.steps++;steps++
        }
        p.y=rise*(1.3+.52*sin(i*1.292+t*1.41))
        m.rotation.z=rise*.09*sin(i+t)
        for(let j=0;j<4;j++)shadowPos.setXYZ(i*4+j,p.x+(j===1||j===2 ? .75 : -.75),.011,p.z+(j<2 ? .821 : -.821))
      }
      shadowPos.needsUpdate=true;shade.material.opacity=.91-.48*rise
    },
    state(){return {telephone:lit?'off-hook':'ringing',message:heard,interactions:count,moved:steps}}
  }
}
