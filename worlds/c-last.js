import {PI,TAU,cos,sin,sides,abs,min,max,floor,white,multiply} from './c-kit.js'

// One seat stands. The rest of the stadium follows.
export function c11(K){
  const {base:b,layer,space,sky,floorMap,texture,rnd,block,finish,label}=K
  space(0xabcad2,8,41);const daylight=sky('#4283cf','#fff4b0','#fff6dd',35)
  const court=texture(256,512,(g,w,h)=>{
    g.fillStyle='#477e76';g.fillRect(0,0,w,h)
    g.fillStyle='#ba6c4b';g.strokeStyle='#f7e9bc';g.lineWidth=2
    g.strokeRect(8,8,240,496)
    for(let i=0;i<3;i++){
      if(i!==1){g.fillRect(80,i===0?9:h-112,96,104);g.strokeRect(80,i===0?9:h-112,96,104)}
      g.beginPath();g.arc(128,112+i*144,35,0,TAU);g.stroke()
    }
    g.fillStyle='#fff5d3';g.fillRect(8,255,240,2)
    for(let i=0;i<850;i++){
      g.fillStyle=i%3?'#2024381a':'#fffed217';g.fillRect(rnd()*w,rnd()*h,rnd()*12,rnd()*3)
    }
  },39)
  floorMap(court,16,34)
  const mint=0x94d8d6,orange=0xea5531,cream=0xffedcd
  function chair(p,c,full=false){
    p.box(0,.462,0,.603,.094,.59,c)
    p.box(0,.901,-.293,.598,.156,.078,c)
    p.box(0,.627,-.269,.565,.058,.076,c)
    for(const s of sides){
      const q=p.at(s*.254,.218,0,0,s*.083)
      for(const d of sides)q.box(0,0,d*.218,.076,.474,.072,c)
      p.box(.264*s,.673,-.267,.071,.531,.082,c)
      p.box(.097*s,.745,-.289,.066,.19,.071,c)
      if(full){
        p.box(.27*s,.664,-.01,.083,.047,.49,c)
        p.box(.27*s,.581,.207,.061,.149,.057,c)
        for(const d of sides)q.box(0,-.216,d*.218,.082,.03,.089,0x523948)
      }
    }
  }
  const stands=layer('stands'),seats=layer('everyone stands')
  for(const s of sides){
    for(let j=0;j<7;j++){
      const x=s*(3.8+j*1.22),y=.38+.79*j
      stands.box(x,y-.22,-7,1.27,.44,32,0xe7dcc5)
      stands.box(x-s*.62,y-.066,-7,.063,.124,32,0x4d5f64)
      for(let i=0;i<22;i++){
        const z=8-i*1.41
        chair(seats.at(x,y,z,-s*1.45,0,0,1.27),j%3===0?cream:mint)
      }
    }
    b.box(12*s,3.5,-7,.36,9,34,0x526878)
    b.box(10*s,7.2,-7,.33,.23,34,0x9b744d)
    for(let i=0;i<8;i++){
      const z=8-i*4
      b.box(10*s,4,z,.13,8.62,.13,0x374558)
      b.hoop(0,7.4,z,10,.136,0x495265,21,0,PI,4)
    }
  }
  for(const [x,z] of [[-1.325,-5.073],[1.325,-11.02]]){
    chair(b.at(x,0,z,x<0?.32:-.27,0,0,1.38),orange,true)
    b.shade(x,z,1.88,1.94);block(x,z,.9,.88)
  }
  const rows=[]
  for(let i=0;i<4;i++){
    const row=layer('overhead seats')
    rows.push(row.root)
    for(let j=0;j<12;j++){
      const yaw=j*TAU/12
      const q=row.at(0,0,0,yaw).at(0,.51*sin(yaw),-3.13,0,0,-.35,1.42)
      chair(q,j===0?orange:cream,true)
    }
  }
  const sign=label('主 席 台','#fef3d2','#a03a34','bold 72px serif')
  const end=layer('presiding chair')
  chair(end.at(0,0,0,0,0,0,8.84),orange,true)
  end.wall(0,7.94,-2.11,4.07,1.113,white,sign)
  for(const s of sides)for(let i=0;i<4;i++)chair(b.at(2.39*i*s,0,8.49,PI,0,0,2.48),cream,true)
  return finish({pitch:.138,width:3.06,spots:[[-.85,1,-4.52],[.81,1.08,-10.67]],keys:['standing','addressed'],actions:[
    ['挪开空座','还给观众','座位全站起来了。它们坚持要等你坐下。','散场的时候，别忘了把我也带回家。'],
    ['坐到前排','退回后排','一张空椅子，也能盯着你看这么久。','只剩头顶那一排还没走。']
  ],animate(t,a,d,x,z,yaw){
    seats.root.position.y=1.81*a+.05*sin(t)+.93*(1-cos(yaw))
    seats.root.rotation.z=.19*a*sin(t*.57)
    end.root.position.set(0,.32+.22*sin(t)+2.94*d,-20+3.24*d)
    end.root.rotation.y=.13*x+.04*sin(t)+.31*sin(yaw)
    end.root.scale.setScalar(1-.43*d)
    for(const [i,r] of rows.entries()){
      r.position.set(0,7.36+i*.21-2.98*a+3.27*d,3.4-i*5.27)
      r.rotation.z=.18*sin(i+t)+.55*a
      r.rotation.y=.31*i+.09*t+.55*d-.41*z
    }
    multiply(daylight,1,1-.39*d,1-.19*a)
  }})
}

// It is always Tuesday the 31st. The paper falls back up into the binding.
export function c12(K){
  const {base:b,layer,space,sky,texture,floorMap,stripe,block,finish,rnd}=K
  space(0xe6acea,6,38);sky('#522d9e','#eea387','#c3a9e8',23)
  const lines=stripe(['#d6aa82','#eed8b1','#ebdda5','#e2c391'],8,'random','#b59772')
  floorMap(lines,8,4,4)
  function date(n,paper,ink){
    return texture(192,240,(g,w,h)=>{
      g.fillStyle=paper;g.fillRect(0,0,w,h)
      g.fillStyle=ink;g.fillRect(0,0,w,39)
      g.textAlign='center';g.font='bold 22px serif';g.fillStyle='#ffefc9'
      g.fillText('十 二 月   1996',96,28)
      g.fillStyle=ink;g.font='bold 144px Georgia';g.fillText(n,94,154,168)
      g.font='bold 23px serif';g.fillText('星 期 二',96,188);g.fillRect(10,198,172,2)
      g.font='bold 16px serif';g.fillText('宜 回 家     忌 远 行',96,223)
    },23)
  }
  const day=date('31','#fff5cf','#a12427'),next=date('31','#c9e1cf','#25514e')
  const crimson=0x943a3d
  function page(p,map,detail=false){
    p.box(0,0,-.103,1.094,1.36,.179,crimson)
    p.box(0,0,.01,1.014,1.273,.121,0xefe6c9)
    p.wall(0,0,.072,1,1.25,white,map)
    if(detail){
      for(let i=0;i<8;i++)p.at((i-3.5)*.124,.667,-.031,PI/2).hoop(0,0,0,.123,.014,0x483344,10)
      for(let j=0;j<5;j++)p.box(0,-.639,.031-.021*j,1.01,.008,.015,0xba856d)
    }
  }
  for(const [x,z] of [[-1.364,-5.116],[1.364,-11.01]]){
    const p=b.at(x,0,z,-.27*x)
    p.box(0,.34,0,.836,.681,.702,0x864839)
    page(p.at(0,1.31,0),day,true);block(x,z,.88,.773);b.shade(x,z,2,1.92)
  }
  const tunnel=[]
  for(let i=0;i<10;i++){
    const loop=layer('calendar arch')
    tunnel.push(loop.root)
    for(let j=0;j<13;j++){
      const r=loop.at(0,0,0,0,j*TAU/13)
      page(r.at(0,3.85,0,0,PI,0,1.72),day)
      r.box(0,4.91,-.084,2.4,.236,.46,crimson)
      r.box(0,2.59,.236,1.211,.053,.131,0xe8aa59)
    }
  }
  const last=layer('midnight')
  page(last.at(0,0,0,0,0,0,5.81),next,true)
  const tear=layer('today')
  tear.wall(0,-3.63,0,5.81,7.26,white,day)
  const scraps=layer('the whole year')
  for(let i=0;i<144;i++){
    const q=scraps.at((i%2?1:-1)*(1.52+rnd()*2.44),rnd()*8,6-rnd()*25,rnd()-.5,rnd()*PI,rnd()*PI, .26+.41*rnd())
    q.wall(0,0,0,1,1.25,white,i%2?day:next)
  }
  return finish({width:2.18,pitch:.146,keys:['torn','nextYear'],actions:[
    ['撕掉今天','粘回今天','你揭开我，下面那张还是十二月三十一日。','我又替你过了一遍星期二。'],
    ['翻到明年','翻回今年','这一年，三百六十五张纸都印着同一天。','翻慢一点。隔壁还没过完昨天。']
  ],animate(t,a,d,x,z,yaw){
    tunnel.forEach((p,i)=>{
      p.position.set(0,1.94,7.48-i*2.83)
      p.rotation.z=.153*i+.021*t+.97*a+.52*d*i+.19*z+.18*sin(yaw)
      p.scale.setScalar(1+.39*a-.12*d+.079*sin(.71*z+i))
      for(const m of p.children)if(m.material.map===day||m.material.map===next)m.material.map=d>.48?next:day
    })
    last.root.position.set(0,5.75,-19.71)
    last.root.rotation.z=.033*sin(t)+PI*d
    tear.root.position.set(0,9.38,-19.2);tear.root.rotation.x=-PI*a
    scraps.root.position.y=-10.3+9.83*d+.73*sin(t)
    scraps.root.rotation.y=.013*sin(t*.52)
  }})
}

// Mirror passages are real geometry built behind silvered glass. The reflected
// doors are individually offset, so parallax reveals which side diverges.
export function c13(K){
  const {base:b,layer,space,sky,stripe,block,finish,texture}=K
  space(0xa7d3e9,6,57);const outside=sky('#3458bb','#bceafa','#fffddb',48)
  const floor=stripe(['#ece9d6','#236375'],8,'square','#415669')
  const brass=0xf1b65e,bronze=0x784635,pine=0x215564
  const shimmer=texture(128,256,(g,w,h)=>{
    const grad=g.createLinearGradient(0,0,w,h)
    grad.addColorStop(0,'#5265a9');grad.addColorStop(.32,'#f6fddd')
    grad.addColorStop(.47,'#4e87a4');grad.addColorStop(1,'#cfedfa')
    g.fillStyle=grad;g.fillRect(0,0,w,h)
    for(let i=0;i<15;i++){
      g.strokeStyle=i%2?'#f5fee672':'#f0fffc33';g.lineWidth=1+K.rnd()*5
      const x=K.rnd()*300
      g.beginPath();g.moveTo(x,0);g.lineTo(x-190,h);g.stroke()
    }
  })
  function frame(p,full=true){
    for(const s of sides){
      p.box(.54*s,.966,0,.074,1.932,.127,bronze)
      p.box(.504*s,.966,.069,.042,1.932,.036,brass)
    }
    p.hoop(0,1.91,0,.535,.064,bronze,16,0,PI)
    p.hoop(0,1.91,.067,.511,.021,brass,16,0,PI)
    p.box(0,.047,0,1.16,.093,.17,bronze)
    p.box(0,.078,.082,1.16,.024,.042,brass)
    if(full){
      p.disc(0,2.464,.033,.095,.11,brass,12)
      for(const s of sides){
        p.box(s*.577,.069,0,.12,.113,.53,pine)
        p.can(s*.589,1.001,0,.088,.102,brass)
      }
    }
  }
  function glass(p){
    p.wall(0,1,0,1.03,1.89,white,shimmer)
    for(let i=0;i<12;i++){
      const a=PI*i/12,h=PI*(i+1)/12
      p.quad([0,1.935,0],[.518*cos(a),1.935+.518*sin(a),0],[.518*cos(h),1.935+.518*sin(h),0],[0,1.935,0],0xa8d7ec)
    }
  }
  function reflected(p){
    p.box(0,1.45,0,1.96,2.91,.116,0x603346)
    p.box(0,1.45,.077,1.79,2.77,.072,0xa04a44)
    for(const s of sides)for(const y of [.66,2.14])p.box(.405*s,y,.13,.699,1.032,.041,0x823243)
    p.box(0,1.29,.144,.693,.146,.06,brass)
    p.box(-.683,1.32,.155,.24,.065,.122,brass)
  }
  const path=layer('reflected corridors')
  const mirrors=layer('freestanding mirrors')
  const glasswork=layer('silver',{transparent:true,opacity:.34,depthWrite:false})
  const divergence=layer('fork')
  for(let j=-3;j<=3;j++){
    const x=j*5.64
    const lane=j?path:b
    lane.rug(x,0,-7,5.64,35,white,floor,1,6.21)
    for(const s of sides)lane.box(x+s*2.726,.046,-7,.142,.084,35,brass)
    if(j){
      reflected(path.at(x,0,-16,0))
      reflected(path.at(x,0,7.641,PI))
      for(let i=0;i<6;i++)frame(path.at(x,0,6.2-4.5*i,0,0,0,2.876),false)
    }
    if(j!==3)for(let i=0;i<8;i++){
      const X=x+2.82,z=8-i*3.762
      frame(b.at(X,0,z,-PI/2,0,0,3.344),false)
      if(j===-1||j===0)glass(glasswork.at(X,0,z,-PI/2,0,0,3.344))
    }
  }
  b.shade(0,-16,3,1.9)
  for(const [x,z] of [[-1.394,-5.111],[1.394,-11.03]]){
    const p=mirrors.at(x,0,z,-x*.36,0,0,.934)
    frame(p);glass(glasswork.at(x,0,z,-x*.36,0,0,.934))
    block(x,z,.96,.596);b.shade(x,z,1.67,1.167)
  }
  const high=layer('the upper gallery')
  frame(high.at(0,0,0,0,0,0,4.47))
  for(let i=0;i<7;i++){
    const q=high.at(0,0,-4.22*i,0,0,0,1.12)
    q.rug(0,0,0,4,4.22,white,floor,1,1)
    frame(q.at(0,0,-3.48,0,0,0,3.63),false)
  }
  // A second exit hangs upside down inside the gallery. Its gold frame and
  // warm latch make the contradiction legible even at the handheld resolution.
  const reflection=layer('inverted threshold')
  reflected(reflection.at(0,0,0,0,PI,0,1.69))
  for(const s of sides){
    reflection.box(1.72*s,-2.48,0,.121,5.22,.23,brass)
    reflection.box(1.74*s,-2.48,.146,.041,5.21,.044,0xffffbf)
  }
  for(const y of [.045,-4.971])reflection.box(0,y,0,3.62,.15,.199,bronze)
  reflection.halo(.33,-1.81,.45,2.12,3.05,0xd1eef8)
  const silver=layer('hall of silver',{transparent:true,opacity:.35,depthWrite:false})
  glass(silver.at(0,0,.39,0,0,0,4.32))
  reflected(high.at(0,0,-17.34,0,0,0,1.4))
  for(const s of sides)for(let i=0;i<6;i++){
    const p=divergence.at(s*(.82*i+1.21),4.27+.22*i,-16.7-i*2.62,-s*.37,0,0,1.3)
    p.rug(0,0,0,2.5,2.37,white,floor)
    reflected(p)
  }
  return finish({width:2.43,pitch:.193,keys:['turned','split'],actions:[
    ['转动镜框','摆正镜框','这次里面的我没有跟着转，他沿着岔路走了。','你看，门把手又换了一边。'],
    ['敲敲镜面','擦掉指印','左边那条路通往昨天，右边那条也一样。','里面留下的指印比你多一个。']
  ],animate(t,a,d,x,z,yaw){
    path.root.position.z=6.4*a-4.6*d+1.1*z
    path.root.position.x=-.51*x
    path.root.rotation.z=.15*a
    glasswork.root.children.forEach(m=>m.material.opacity=.45-.39*a+.17*d)
    high.root.position.set(0,3.27+.12*sin(t)+5.21*d,-17.9+3.94*a)
    high.root.rotation.y=.83*a-1.21*d+.13*sin(z*.61)+.29*sin(yaw)
    high.root.rotation.z=.093*sin(t*.7)+.8*d
    silver.root.position.copy(high.root.position);silver.root.rotation.copy(high.root.rotation)
    reflection.root.position.set(-.51*x,9.62+.19*sin(t)+4.05*d,-18.34-2.8*a)
    reflection.root.rotation.z=PI*a+.139*sin(t*.61)
    reflection.root.rotation.y=-.51*sin(yaw)
    divergence.root.position.y=-10.6+10.27*d
    multiply(outside,1,1-.52*d,1-.2*d)
  }})
}

// The ceiling of a supermarket goes all the way to the horizon.
export function c14(K){
  const {base:b,layer,space,sky,texture,rnd,block,finish,pick,stripe}=K
  space(0xdbedcd,7,50)
  const heavens=sky('#20359b','#ffb182','#f5cbbe',20)
  const grass=texture(128,128,(g,w,h)=>{
    g.fillStyle='#96ad4e';g.fillRect(0,0,w,h)
    for(let i=0;i<4600;i++){
      g.fillStyle=pick(['#c2d267','#71913b','#557947','#9fbf52'])
      g.fillRect(floor(rnd()*w),floor(rnd()*h),1+rnd(),1+rnd()*4)
    }
  },49)
  const turf=layer('indoor grass')
  turf.rug(0,0,-8,88,92,white,grass,29,31)
  const ceiling=layer('suspended ceiling')
  const panel=stripe(['#cbc8ae','#d7cdaf','#bec3ac'],8,'random','#655e64')
  ceiling.rug(0,0,-8,73,80,0xfeffdb,panel,7,8)
  const amber=0xffeea4
  for(let i=0;i<1180;i++){
    const x=(i%2?-1:1)*(1.13+rnd()*13),z=8-30*rnd(),h=.13+rnd()*.43
    const p=turf.at(x,0,z,rnd()*PI,0,0)
    for(const s of sides)p.quad([0,0,0],[s*.113,0,0],[s*.132,h,0],[s*.132,h,0],pick([0x527540,0xb3c731,0xd2df62,0x97b13c]))
    if(i%11===0)turf.orb(x,h,z,.066,.044,.064,0xffffda,6)
  }
  function fixture(p,r=1){
    p.box(0,0,0,.49,.113,2.62,0x697579)
    for(const s of sides){
      p.beam([s*.122,-.105,-1.19],[s*.122,-.105,1.19],.055,0xfffee0,6)
      p.box(0,-.105,s*1.209,.426,.144,.126,0xa09d83)
    }
    if(r)p.rug(0,-.216,0,2.38,4.11,0xffff91,K.glow)
  }
  const canopy=layer('endless lights')
  for(let i=-6;i<=6;i++)for(let j=0;j<12;j++){
    const x=i*3.13,z=14-4.18*j
    fixture(canopy.at(x,0,z),abs(i)<3)
    if(abs(i)<3)b.rug(x,.018,z,4.22,5.89,0xe3c445,K.glow)
  }
  const rings=[]
  for(let i=0;i<4;i++){
    const p=layer('spiral of tubes')
    rings.push(p.root)
    const n=14+7*i,r=2.664+1.33*i
    for(let j=0;j<n;j++){
      const q=p.at(0,0,0,0,j*TAU/n).at(0,r,0,0,0,-PI/2,.481)
      fixture(q,0)
      q.wall(0,0,.186,.282,2.32,0xfffbd4,null,1,1,1.8)
    }
    p.hoop(0,0,-.18,r+.126,.052,0x656368,n)
  }
  const sun=layer('false daylight')
  sun.disc(0,0,0,2.04,.144,0xffffc6,34)
  sun.halo(0,0,.134,8.3,8.3,0xfff78b)
  for(const [x,z] of [[-1.049,-4.62],[1.1,-10.62]]){
    const q=b.at(x,0,z,-x*.33)
    fixture(q.at(0,1.266,0,0,0,-PI/2,.941),0)
    q.box(0,.13,0,.63,.23,.57,0x798480)
    q.box(0,.622,.095,.34,.38,.27,0xf4efcd)
    q.box(0,.614,.241,.124,.219,.043,0x574c4b)
    q.box(0,.658,.264,.096,.083,.062,0xffb538)
    q.halo(0,1.78,.18,1.34,3.57,0xefe672)
    b.shade(x,z,1.26,1.176);block(x,z,.557,.52)
  }
  const forest=layer('light garden')
  for(const s of sides)for(let i=0;i<32;i++){
    const x=s*(2.6+rnd()*12),z=-26+rnd()*37,h=.84+rnd()*1.52
    fixture(forest.at(x,1.22*h,z,-s*.67,.17,-PI/2,h),0)
  }
  return finish({pitch:.14,width:2.14,keys:['darkRow','outside'],actions:[
    ['关掉一排灯','打开灯管','最远那排也暗了。原来天空跟我接在一起。','我才亮了一会儿，草又长高了。'],
    ['拉下总闸','合上总闸','天花板后面，还有一轮没下过班的太阳。','我已经分不清哪一边在发亮了。']
  ],animate(t,a,d,x,z,yaw){
    const breath=.91*sin(.72*z)+.28*sin(t*.8)
    ceiling.root.position.y=8.87+1.45*a+22*d+breath
    canopy.root.position.y=8.68+1.43*a+22*d+breath
    multiply(canopy.root,1-.87*a,1-.87*a,1-.82*a)
    multiply(ceiling.root,.91-.74*a,1-.77*a,.89-.56*a)
    multiply(turf.root,1-.64*a+.46*d,1-.54*a+.21*d,1-.14*a)
    for(const [i,r] of rings.entries()){
      r.position.set(0,5.69+1.74*a-.84*d,-18.92-1.77*i+3.42*d)
      r.rotation.z=sides[i%2]*(.13*t+(.51+i*.38)*a+1.42*d-.27*z)
      r.rotation.y=.58*a*sin(i)-.19*d
      multiply(r,1-.58*a+.61*d,1-.64*a+.4*d,1-.42*a+.43*d)
    }
    forest.root.scale.y=1+1.25*a-.88*d+.29*(1-cos(yaw))
    sun.root.position.set(0,5.84+1.42*a-1.1*d,-22.42+4.13*d)
    sun.root.scale.setScalar(.19+.82*d)
    multiply(heavens,1,.92-.09*a,1-.33*d)
  }})
}


// A peephole inside a larger peephole. The pupil contains the hall we just left.
export function c15(K){
  const {base:b,layer,space,sky,block,finish,texture,rnd,pick,floorMap}=K
  space(0xf7c199,8,51);sky('#073459','#91cfde','#ffe9b9',23)
  const carpet=texture(256,256,(g,w,h)=>{
    g.fillStyle='#74323f';g.fillRect(0,0,w,h)
    for(let i=0;i<40;i++){
      g.fillStyle=pick(['#34345217','#ffcbab1b'])
      g.fillRect(floor(rnd()*w),0,2+rnd()*3,h)
    }
    for(const i of [5,12,36,40]){
      g.fillStyle=i>10&&i<40?'#edb369':'#39283d'
      for(const x of [i,w-i])g.fillRect(x,0,2,h)
    }
    for(let j=0;j<8;j++)for(const x of [24,232]){
      g.save();g.translate(x,16+j*32);g.rotate(PI/4)
      g.fillStyle='#d49561';g.fillRect(-7,-7,14,14)
      g.fillStyle='#272541';g.fillRect(-4,-4,8,8);g.restore()
    }
    for(let i=0;i<2;i++)for(let j=0;j<3;j++){
      g.save();g.translate(73+55*j,63+i*128+61*(j%2))
      g.strokeStyle='#b57458';g.lineWidth=2
      g.beginPath();g.ellipse(0,0,29,12,0,0,TAU);g.stroke()
      g.beginPath();g.arc(0,0,9,0,TAU);g.stroke()
      g.restore()
    }
  },38)
  floorMap(carpet,4.57,4.57)
  const iris=texture(384,384,(g,w,h)=>{
    const grad=g.createRadialGradient(192,192,8,192,192,192)
    grad.addColorStop(0,'#100c20');grad.addColorStop(.44,'#0e0b1e')
    grad.addColorStop(.45,'#92694e');grad.addColorStop(.53,'#d4ac58')
    grad.addColorStop(.61,'#55b5a8');grad.addColorStop(.87,'#23668b');grad.addColorStop(.98,'#132248')
    g.fillStyle=grad;g.fillRect(0,0,w,h)
    g.translate(192,192)
    for(let i=0;i<430;i++){
      g.rotate(TAU/430)
      g.fillStyle=pick(['#f4e3aa68','#fffeda55','#342a55aa','#2a4a6477'])
      g.fillRect(-rnd(),-93-rnd()*94,2,2+rnd()*35)
    }
    g.fillStyle='#0c0c22';g.beginPath();g.arc(0,0,88,0,TAU);g.fill()
    g.fillStyle='#fff0ce';g.fillRect(-95,-104,42,39)
    g.fillRect(-45,-104,22,39)
    g.fillRect(-95,-57,42,22);g.fillRect(-45,-57,22,22)
    g.fillStyle='#f8ffef7d';g.beginPath();g.arc(72,96,13,0,TAU);g.fill()
  },28)
  function disk(p,r,z,map,n=28){
    const pt=t=>[cos(t)*r,sin(t)*r,z]
    for(let i=0;i<n;i++){
      const a=i*TAU/n,h=(i+1)*TAU/n
      p.quad([0,0,z+.032],pt(a),pt(h),[0,0,z+.032],white,1,map,[.5,.5,.5+.5*cos(a),.5+.5*sin(a),.5+.5*cos(h),.5+.5*sin(h),.5,.5])
    }
  }
  const brass=0xd49b4b,gold=0xffdc8a,iron=0x402b3c,paint=0x863d31,brassDark=0x885233
  function rim(p,detail=false){
    p.disc(0,0,0,1.02,.262,brassDark,24)
    p.disc(0,0,.105,.944,.252,brass,24)
    p.disc(0,0,.223,.807,.147,iron,24)
    p.disc(0,0,.28,.719,.068,0xffedc0,28)
    if(detail){
      p.hoop(0,0,.225,.914,.034,gold,32)
      p.hoop(0,0,.317,.744,.026,brass,32)
      for(let j=0;j<24;j++){
        const q=p.at(0,0,.253,0,TAU*j/24)
        if(j%6===0){
          q.disc(0,.86,.031,.042,.025,brassDark,10)
          q.box(0,.86,.05,.061,.008,.011,iron)
        }else q.box(0,.86,.033,.016,.058,.032,0x986840)
      }
    }
  }
  const lid=layer('hinged brass cover')
  const glass=layer('lens'),sideLenses=[]
  rim(b.at(0,7.56,-20.54,0,0,0,4.87),true)
  disk(glass,2.54,0,iris,54)
  lid.disc(0,-3.79,0,3.71,.286,0x986036,36)
  lid.disc(0,-3.79,.134,3.56,.242,0xf6c572,36)
  lid.hoop(0,-3.79,.311,3.14,.069,brassDark,36)
  lid.disc(0,0,.41,.342,.232,iron)
  lid.disc(0,-3.79,.34,1.17,.12,brass,32)
  lid.hoop(0,-3.79,.42,1.184,.064,0xffe8aa,32)
  const apertures=[]
  for(const s of sides){
    for(let i=0;i<7;i++){
      const x=s*2.88,z=8.21-4.1*i,yaw=-s*1.253
      const watch=layer('other side')
      sideLenses.push({root:watch.root,x,z,yaw})
      const p=b.at(x,0,z,yaw)
      p.box(0,3.661,0,3.864,7.378,.326,paint)
      for(const h of [1.64,5.81])for(const r of sides){
        p.box(.864*r,h,.189,1.51,2.66,.103,0x67303a)
        p.box(.864*r,h,.261,1.363,2.493,.083,0x9f4836)
      }
      p.box(0,2.61,.34,1.3,.315,.128,brass)
      p.box(0,2.617,.411,1.16,.124,.053,iron)
      p.box(1.517,2.5,.356,.139,.93,.19,brassDark)
      p.box(1.36,2.5,.519,.39,.095,.138,gold)
      p.box(0,7.34,0,4.12,.28,.72,brass)
      p.box(-1.956,3.56,0,.145,7.42,.619,iron)
      for(const y of [1.44,4.48,6.34]){
        rim(p.at(0,y,.414,0,0,0,.8))
        const q=watch.at(x,0,z,yaw).at(0,y,.68)
        disk(q,.438,0,iris,14)
      }
      if(s===1){
        b.hoop(0,7.28,z,2.76,.12,brassDark,20,0,PI)
        b.hoop(0,7.28,z+.145,2.754,.043,gold,20,0,PI)
        b.box(0,9.49,z,1.08,.113,.98,0xfff2ce,1.64,null)
      }
    }
    b.box(s*2.32,.088,-6,.094,.146,31,brass)
  }
  for(const [x,z] of [[-1.236,-5.046],[1.236,-10.95]]){
    const p=b.at(x,0,z,-.34*x)
    p.can(0,.457,0,.079,.92,brassDark)
    p.can(0,.061,0,.317,.116,brass)
    rim(p.at(0,1.316,0,0,0,0,.442),true)
    disk(p.at(0,1.315,.153),.203,0,iris)
    b.shade(x,z,1.51,1.28);block(x,z,.61,.582)
  }
  const returnDoor=layer('the front of this same door')
  returnDoor.box(0,0,0,1.16,1.744,.089,0x6a3333)
  for(const s of sides)for(const y of [-.418,.418])returnDoor.box(s*.255,y,.056,.44,.706,.054,paint,1.49)
  returnDoor.box(0,-.124,.14,.46,.085,.064,gold)
  returnDoor.disc(0,.15,.134,.063,.061,brass,10)
  for(let j=0;j<5;j++){
    const ring=layer('the other hallway')
    apertures.push(ring.root)
    const r=2.78+.312*j
    ring.hoop(0,0,0,r,.076,brass,32)
    ring.hoop(0,0,-.123,r-.072,.053,brassDark,32)
    for(let i=0;i<12;i++){
      const q=ring.at(0,0,0,0,TAU*i/12)
      q.box(0,r+.073,0,.204,.26,.142,brassDark)
      q.box(0,r+.074,.098,.133,.213,.05,gold)
    }
  }
  return finish({width:1.82,pitch:.155,keys:['uncovered','insideOut'],actions:[
    ['旋开铜盖','合上铜盖','你以为门外有人，其实那一边也是我。','我把眼睛闭上。你还在看吗？'],
    ['从门外看','回到门里','那扇小红门的背面，刚好装得下你做过的每一个梦。','这次，谁站在外面？']
  ],animate(t,a,d,x,z,yaw,pitch){
    const approach=min(1,max(0,-z/14))
    glass.root.position.set(.15*sin(t*.53)+.347*x-.184*sin(yaw),7.26+.123*cos(.7*t)-.614*approach+.11*sin(pitch),-18.924)
    glass.root.scale.setScalar(1-.124*approach-.14*d)
    lid.root.position.set(0,11.35,-18.237)
    lid.root.rotation.z=-1.23+.14*sin(.54*t)-1.59*a
    returnDoor.root.position.copy(glass.root.position)
    returnDoor.root.position.z+=.126+.51*d
    returnDoor.root.scale.setScalar(.041+.717*d)
    for(const q of sideLenses){
      const glance=.134*Math.tanh(.72*(z-q.z))
      q.root.position.set(glance*cos(q.yaw),.078*sin(pitch)+.027*cos(t),glance)
      multiply(q.root,1,1-.48*a,1-.56*a)
    }
    apertures.forEach((r,i)=>{
      r.position.set(0,1.84,-27-i*1.73+17.6*d)
      r.rotation.z=sides[i%2]*(t*.083+i*.17)-.39*z
      r.scale.setScalar(1.71+.07*sin(t*.83+i))
    })

  }})
}
