import {PI,TAU,cos,sin,sides,abs,white,multiply} from './c-kit.js'

// Tin balcony rails, an enormous breeze, one shirt the wind cannot explain.
export function c01(K){
  const {base:b,layer,rnd,sky,space,stripe,floorMap,block,finish}=K
  space(0xffdda9,8,50)
  const air=sky('#3771cc','#ffd3be','#fff2d1',48)
  const tiles=stripe(['#a16c64','#e1a380','#ffd3aa','#efac86','#ffca99','#dda084','#fed6a5','#b97460'],8,'inlay')
  floorMap(tiles,5.6,4.5,5.6)
  const metal=0x387379
  for(const s of sides){
    b.box(s*2.7,.1,-7,.19,.2,34,0xeee7c8)
    for(const y of [.26,1.02,1.13])b.box(s*2.7,y,-7,.055,.063,34,metal)
    for(let i=0;i<82;i++)b.box(s*2.7,.6,9-i*.41,.041,.97,.045,metal)
    for(let i=0;i<10;i++){
      const x=s*(8+4*rnd()),z=12-5.5*i,h=rnd()*9
      const p=b.at(x,h,z,-s*PI/2)
      p.box(0,-9,0,5,18,5,i%3===2?0xdb9181:0xfde9c8)
      p.box(0,0,0,5.22,.25,5.22,0xa29082)
      p.can(.3,.78,.2,.83,1.6,0x7d8287)
      p.box(-1,1.54,-.86,.043,3,.043,metal)
      for(let j=0;j<4;j++)p.box(-1,3-.22*j,-.86,1.46,.045,.045,metal)
      for(let j=0;j<6;j++)for(const d of sides){
        p.box(d*1.12,-1.53-2.42*j,2.5,1.36,1.55,.07,rnd()>.86?0xffdc83:0x516775)
        p.box(d*1.12,-1.55-2.42*j,2.6,.05,1.54,.08,0xf9cfac)
        p.box(d*1.12,-2.26-2.42*j,2.58,1.54,.09,.23,0xf9cfac)
      }
    }
  }
  const bladeRoots=[]
  function fan(x,y,z,scale,yaw){
    const group=b.at(x,y,z,yaw,0,0,scale)
    group.lathe(0,-1.16,0,[[0,0],[0,.47,.33],[.09,.45,.3],[.145,.3,.23],[.15,0]],0x4da999)
    group.can(0,-.59,-.16,.074,.88,0xf4f3ce)
    group.can(0,-.81,-.16,.113,.4,0x297772)
    for(let i=0;i<4;i++)group.box(.072*i-.103,-1.002,.137,.058,.056,.09,i?0xe8e6b4:0xcb4b35)
    group.disc(0,0,-.176,.194,.29,0x579a95)
    group.hoop(0,0,0,.552,.034,0x225356,36)
    group.hoop(0,0,.096,.544,.017,0xfff7d0,36)
    for(const r of [.21,.352,.464])group.hoop(0,0,.129,r,.0068,0xe8ebcd,28)
    for(let i=0;i<26;i++){
      const p=group.at(0,0,0,0,i*TAU/26)
      p.line([[.06,0,.167],[.485,0,.12],[.558,0,.06],[.543,0,-.057]],.0063,0xebe4cc,4)
    }
    group.disc(0,0,.177,.135,.054,0x265857)
    group.disc(0,0,.21,.105,.02,0xe2ca88)
    group.hoop(0,0,.226,.08,.011,0x367978,20)
    for(let i=0;i<3;i++)group.box(0,.032*(i-1),.229,.11,.01,.012,0x653d42)
    const moving=layer('enamel blades')
    moving.root.position.set(x,y,z)
    moving.root.scale.setScalar(scale)
    moving.root.rotation.order='YXZ';moving.root.rotation.y=yaw
    bladeRoots.push(moving.root)
    for(let i=0;i<4;i++){
      const p=moving.at(0,0,0,0,i*PI/2)
      p.quad([0,0,.025],[.31,-.16,.026],[.294,.14,-.041],[.06,.076,-.03],0x2c9292)
      p.quad([.31,-.16,.026],[.45,-.2,.035],[.46,.12,-.032],[.294,.14,-.041],0x56d2bd)
      p.quad([.46,.12,-.032],[.45,-.2,.035],[.49,-.11,.02],[.5,.08,-.016],0x238887)
    }
  }
  fan(-1.43,1.3,-5.35,1.12,.31)
  b.shade(-1.43,-5.35,1.85,1.34)
  block(-1.43,-5.35,1.14,.84)
  fan(0,8.46,-19,9.25,-.13)
  for(const s of sides)fan(s*6,6.6,-18.8,5.8,-.22*s)
  const sheets=[],red=layer('shirt without wind')
  for(let row=0;row<4;row++){
    const z=4.6-row*5.6,y=4.4+.49*row
    for(const s of sides){
      b.can(s*2.62,y/2,z,.044,y,metal)
      b.can(s*2.62,y,z,.065,.18,0xffdf92)
    }
    b.beam([-2.62,y,z],[2.62,y,z],.018,0x583f42)
    const fabric=layer('wet shirts')
    fabric.root.position.set(0,y,z)
    sheets.push(fabric.root)
    for(let i=-2;i<=2;i++){
      if(i===0&&row===1)continue
      const p=(i===0&&row===2?red:fabric).at(i*1.015,0,0,0,rnd()*.11-.055)
      const c=i===0&&row===2?0x983324:[0xecefe5,0xf8db98,0x99cdd8,0xf8f6ec,0xffefeb][(i+row+2)%5]
      for(const s of sides){
        p.box(s*.195,-.003,0,.036,.153,.053,0xbb7757)
        p.quad([s*.28,-.49,.02],[s*.47,-.4,.012],[s*.27,-.048,.01],[s*.17,-.05,.03],c,.88)
        p.quad([s*.303,-1.11,.15],[0,-1.03,.037],[0,-.14,.035],[s*.262,-.04,0],c,s===1?.87:1.02)
      }
    }
  }
  b.box(1.17,.79,-10.69,.116,1.61,.12,metal)
  b.can(1.17,1.4,-10.69,.183,.093,0xffd16f)
  b.beam([1.17,1.46,-10.69],[1.17,5.38,-6.6],.014,0x3a464a)
  b.shade(1.17,-10.69,.68,.84);block(1.17,-10.69,.24,.24)
  const guest=layer('the other shirt')
  guest.root.position.set(0,5,-20)
  for(const s of sides){
    guest.quad([0,0,0],[s*1.8,0,.5],[s*1.47,3,.2],[0,2.6,0],0xfff5dc,s===1?.82:1)
    guest.quad([s*1.55,2,.3],[s*2.67,1.76,.36],[s*2.94,2.34,.13],[s*1.47,3,.2],0xfff5dc)
  }
  return finish({pitch:.128,width:2.43,spots:[[-.915,1.32,-5.04],[.82,1.35,-10.68]],keys:['stopped','unpegged'],actions:[
    ['按下停风','重新送风','我停了。中间那件小红衫还在自己扇风。','我只好替它吹一会儿。'],
    ['拉晾衣绳','放下绳子','那件衬衫长大了，里面的人一直没有。','你小时候的衣服，怎么又湿了？']
  ],animate(t,a,d,x,z){
    for(const [j,blade] of bladeRoots.entries())blade.rotation.z=(1-a)*(1.53*sin(t*1.27+j)-z*.64)+j*.31+d*PI
    sheets.forEach((p,i)=>{p.rotation.x=(.72+.21*cos(z-p.position.z))*sin(t*2+i)*(1-a)+a*.05;p.position.y=4.4+.49*i+4*d+.38*a})
    red.root.position.copy(sheets[2].position)
    red.root.rotation.x=.73*sin(t*2+2)
    red.root.position.z+=.14*z*(1-d)
    guest.root.position.set(0,3.47+.14*sin(t),-21+4*d)
    guest.root.scale.setScalar(.001+1.1*d)
    guest.root.rotation.z=.12*sin(t)
    multiply(air,1,1-.5*a,1-.36*a)
  }})
}

// A galley kitchen inside a second refrigerator.
export function c02(K){
  const {base:b,space,layer,block,finish,floorMap,stripe,texture,label,rnd}=K
  space(0xb2ddfc,8,45)
  floorMap(stripe(['#f6f1d0','#43798a'],8),12,3.8,3.8)
  const dairy=texture(128,160,(g,w,h)=>{
    g.fillStyle='#faf7e6';g.fillRect(0,0,w,h)
    g.fillStyle='#146ba4';g.fillRect(0,0,w,47);g.fillRect(0,138,w,22)
    g.fillStyle='#fcf8df';g.font='bold 38px serif';g.fillText('MILK',9,37)
    g.fillStyle='#d95634';g.beginPath();g.arc(65,93,37,0,TAU);g.fill()
    g.fillStyle='#fff8da';g.font='bold 35px sans-serif';g.fillText('鲜',47,104)
    g.font='13px monospace';g.fillText('19 98 07 12',20,155)
  })
  function carton(p){
    p.box(0,.59,0,.76,1.18,.72,0xeeeedd)
    p.wall(0,.59,.365,.76,1.18,white,dairy)
    for(const s of sides)p.quad([-.38,1.18,s*.36],[.38,1.18,s*.36],[.38,1.48,0],[-.38,1.48,0],0x4489be,s>0?1:.52)
    p.box(0,1.531,0,.76,.113,.053,0xfff9df)
  }
  const opened=layer('freezer doors'),smallDoor=layer('cold compartment')
  const brand=label('❄   雪  花','#255274','#dbebef','bold 63px serif')
  function fridge(p,q){
    p.box(0,1.07,-.23,1.32,2.14,.52,0xcbdbe6)
    p.wall(0,1.057,.05,1.24,2.09,0x7691ab)
    for(const s of sides)p.box(s*.622,1.07,.273,.093,2.14,.51,0xe6f5f6)
    for(let j=0;j<4;j++){
      const h=.09+.48*j
      p.box(0,h,.282,1.23,.066,.49,0xa6d8e8)
      if(j%2===0)for(let i=0;i<3;i++)carton(p.at(.32*(i-1),h+.034,.32,.05,0,0,.268))
      else for(let i=0;i<6;i++)p.orb((i-2.5)*.187,h+.136,.37,.083,.122,.083,0xffedd7,8)
    }
    p.box(0,2.093,.25,1.26,.094,.53,0xf0fffa)
    p.box(0,1.98,.37,.62,.071,.25,0xffffdb,1.7,null)
    for(const [y,h] of [[.732,1.4],[1.8,.654]]){
      q.box(.66,y,0,1.342,h,.146,0xeefaf5)
      q.box(.66,y,.072,1.295,h-.052,.043,0xc2e3e2)
      q.box(1.14,y,.142,.066,h*.41,.119,0x3e6882)
    }
    q.wall(.43,1.93,.099,.56,.202,white,brand)
    q.box(.421,1.128,.1,.35,.31,.025,0xffeb95)
    q.disc(.421,1.23,.133,.045,.022,0xe25445)
  }
  fridge(b.at(-1.55,0,-5.74,.14),smallDoor)
  smallDoor.root.position.set(-2.12,0,-5.051)
  block(-1.55,-5.59,1.39,1.61);b.shade(-1.52,-5.46,2.7,2.62)
  fridge(b.at(0,-.42,-24,0,0,0,7),opened.at(0,0,0,0,0,0,7))
  opened.root.position.set(-4.62,-.42,-19.8)
  const tiles=stripe(['#d3efea','#b6dce3','#c5e0dd'],8,'random','#87a8bc')
  const lift=layer('breakfast')
  for(const s of sides){
    b.at(s*5.86,6,-7,-s*PI/2).wall(0,0,0,34,19,white,tiles,8,4)
    b.box(s*5.02,3.73,-7,1.54,12,34,0x6e90aa)
    for(let j=0;j<4;j++){
      b.box(s*4,2.74*j,-7,2.92,.21,34,0xe7ffef)
      b.box(s*2.51,2.74*j,-7,.065,.15,34,0x90c5d8)
      for(let i=0;i<17;i++){
        const z=8-i*1.62
        if(j%2===1)carton(b.at(s*3.52,2.74*j+.118,z,-s*1.11,0,0,1.51))
        else lift.orb(s*3.45,.893+j*2.74,z,.6,.785,.59,i%3?0xffe6c7:0xfff1df,12)
      }
    }
    b.box(s*5,5,9,10,12,.24,0xcbe1eb)
  }
  b.rug(0,15,-6,15,35,0xc6e4f5,tiles,4,10)
  b.box(1.27,.42,-10.7,.94,.85,.95,0x88b5cf);block(1.27,-10.69,.94,1)
  carton(b.at(1.27,.85,-10.69,-.5,0,0,.81));b.shade(1.25,-10.69,2.2,2.15)
  const snow=layer('ice crystals')
  for(let i=0;i<570;i++)snow.box((rnd()-.5)*6,13*rnd(),8-rnd()*30,.034,.053,.036,0xffffff,1.8)
  const egg=layer('returned egg')
  egg.orb(0,0,0,2.27,3.09,2.31,0xffedca,28)
  return finish({width:2.28,pitch:.125,spots:[[-.92,1.31,-4.96],[.82,1.35,-10.68]],keys:['open','fresh'],actions:[
    ['拉开冰箱','关上冰箱','我替你把早晨存到了今天。','灯熄了，鸡蛋还在里面慢慢转。'],
    ['检查保质期','放回牛奶','盒子上印的，是你搬走的那天。','明早你还会来拿这半盒牛奶吗？']
  ],animate(t,a,d,x,z,yaw){
    // With the visitor's back turned, the fridge opens all by itself.
    const away=.5-.5*cos(yaw)
    opened.root.rotation.y=-1.44*a-.39*away*(1-a)
    smallDoor.root.rotation.y=.14-1.12*a
    lift.root.position.y=d*.96+.05*sin(t)+.63*abs(sin(z*.44))+.26*away
    snow.root.position.y=-4-t%4;snow.root.visible=a>.07
    egg.root.scale.setScalar(.002+d)
    egg.root.position.set(.29*x,6.44+.25*sin(t),-16.6+.1*z)
    egg.root.rotation.z=.28*sin(t*.81)
  }})
}

// The scanner copies an entire storey, including the exit.
export function c03(K){
  const {base:b,space,layer,block,finish,floorMap,stripe,label,texture}=K
  space(0xc2b1c6,7,35)
  const carpet=texture(128,128,(g,w,h)=>{
    g.fillStyle='#71637a';g.fillRect(0,0,w,h)
    for(let j=0;j<16;j++)for(let i=0;i<16;i++){
      g.fillStyle=(i+j)%2?'#5e5c78':'#806986';g.fillRect(i*8,j*8,7,6)
    }
  },51)
  floorMap(carpet,16,1.17,1.17)
  const screen=label('0 0 1','#94eeac','#14352b')
  function copier(p){
    p.box(0,.52,0,1.05,.94,.77,0xc1b9ae)
    for(let i=0;i<3;i++){
      p.box(0,.213+i*.227,.39,1.023,.205,.035,0xeee7d9)
      p.box(0,.24+i*.227,.405,.316,.045,.045,0x4e4854)
    }
    p.box(0,.857,.38,.89,.14,.074,0x312c35)
    p.box(.092,.846,.54,.5,.026,.39,0xfff9df)
    p.box(0,1.05,0,1.19,.157,.92,0x555360)
    p.box(0,1.14,0,1.14,.042,.82,0xbadeca)
    p.box(-.15,1.22,-.025,.87,.113,.62,0xeee4c7)
    p.box(-.23,1.31,-.025,.67,.071,.58,0xc4bfae)
    p.wall(-.15,1.055,.467,.31,.101,white,screen)
    p.disc(.46,1.054,.486,.064,.056,0x52cb78)
    for(let i=0;i<3;i++)p.disc(.094+.086*i,1.054,.474,.026,.023,i===2?0xbd483e:0xe7e8d3,10)
    for(let i=0;i<5;i++)p.box(-.429+i*.023,1.049,.468,.009,.091,.01,0xc8bfb1)
  }
  copier(b.at(-1.56,0,-5.46,.24,0,0,1.14))
  b.shade(-1.56,-5.4,2.2,2);block(-1.56,-5.46,1.36,1.27)
  const light=layer('scanner lamp')
  light.box(0,.02,0,4.8,.022,.23,0xbbfff4,1.6,null);light.rug(0,.046,0,8,4,0x88fff9,K.glow)
  b.box(0,6.84,8.87,14,14.4,.36,0x756880)
  for(let j=-3;j<=3;j++)copier(b.at(1.8*j,0,7.92,PI,0,0,1.4))
  const office=layer('duplicated office')
  const louver=stripe(['#b2a9b0','#d8d0c9'],8,'random')
  const badge=label('文 印 室   01','#f6efec','#3e4d62','bold 43px serif')
  function storey(p){
    for(const s of sides){
      p.box(s*4.6,0,-6,4.88,.225,31,0xb2a79e)
      p.rug(s*4.6,-.12,-6,4.88,31,0xf9f3df,louver,.74,5)
    }
    for(const s of sides){
      p.box(s*6.68,2,-6,.18,4,31,0xa68e96)
      for(let i=0;i<8;i++){
        const z=8.4-i*3.7,q=p.at(3.95*s,0,z,-s*.45)
        q.box(0,.59,0,2.43,1.18,.98,0x65556a)
        q.box(0,1.207,0,2.58,.106,1.11,0xd3af93)
        q.box(0,1.635,0,1.066,.78,.8,0xdcd5c3)
        q.box(0,1.63,.393,.891,.655,.063,0x323442)
        q.box(0,1.636,.427,.825,.573,.015,0x719493)
        q.box(0,1.736,.44,.54,.032,.012,0xbcf7d1)
        p.box(s*2.6,3.864,z,.64,.22,2.47,0x716973)
        p.box(s*2.6,3.724,z,.57,.045,2.31,0xfffdd3,1.74,null)
        p.box(s*2.6,1.947,z-1.46,.19,3.89,.18,0xffeadc)
      }
    }
    copier(p.at(0,.11,-17.73,0,0,0,2.33))
    p.box(0,1.73,-20.06,4.83,4,.35,0x575272)
    p.wall(0,3.25,-14.45,3.84,.77,white,badge)
  }
  storey(b.at(0,-.13,0))
  // Upper floors are printed sideways, one impression farther out of register each time.
  for(let i=0;i<5;i++)storey(office.at(0,3.78+4.03*i,0,0,.05*i))
  const spiral=[]
  for(let j=0;j<6;j++){
    const ring=layer('registration '+j)
    ring.root.position.set(0,1.83,5.2-j*4.23);spiral.push(ring.root)
    for(let i=0;i<4;i++){
      const q=ring.at(0,0,0,0,i*PI/2)
      q.box(0,2.55,0,5.3,.19,.28,0x68586d)
      q.box(0,2.554,.14,5.21,.075,.03,0xf7c786)
    }
  }
  copier(b.at(1.53,0,-11.08,-.38))
  b.shade(1.53,-11.08,2.2,1.88);block(1.53,-11.08,1.35,1.23)
  const duplicates=layer('reprints')
  for(let i=0;i<5;i++){
    const p=duplicates.at((i%2?1:-1)*.45,4.34+i*3.21,-15-i*1.1,0,.08*i)
    p.box(0,1.4,0,1.96,2.85,.16,0xae4b40)
    for(const s of sides)for(let j=0;j<2;j++)p.box(s*.448,.73+j*1.35,.092,.76,1.13,.071,0x874042)
    p.box(0,1.27,.168,.72,.156,.072,0xf1bc71)
  }
  return finish({pitch:.168,width:2.24,spots:[[-.91,1.26,-4.98],[.91,1.03,-10.63]],keys:['copied','uncollated'],actions:[
    ['开始复印','取消复印','刚才那道绿光，把楼上也扫了进去。','复印取消了，原件在几楼？'],
    ['取出副本','整理副本','每一层都有一扇出口，只有一扇通向明天。','你刚才按下去的手指，也有一份副本。']
  ],animate(t,a,d,x,z,yaw){
    // The scanner goes the opposite way when a visitor looks behind.
    light.root.position.z=-4.46-11.2*a+.46*z*cos(yaw)
    office.root.position.y=a*3.06+.92*abs(sin(z*.51))
    office.root.rotation.z=-.12*a
    for(const [i,p] of spiral.entries())p.rotation.z=(.093+.14*a)*i-d*PI*.48+sin(t*.57+i)*.012+.16*z
    duplicates.root.scale.setScalar(1)
    duplicates.root.position.y=17-17.79*d
    duplicates.root.rotation.z=.14*sin(t*.78)
    multiply(office.root,1-.41*a,1+.23*a,1+.16*d)
  }})
}

export function c04(K){
  const {base:b,space,sky,layer,block,finish,floorMap,stripe,rnd,texture}=K
  space(0x9de7ee,7,43);sky('#2376cb','#e3f9fa')
  const tiles=stripe(['#007d98','#afd3bf','#fbf1d1','#f6f3d8','#fcf2db','#fff1cf','#7accc3','#006779'],8,'inlay','#54839b')
  const mosaic=stripe(['#d7f2e3','#f7f7dc','#ecfffa','#fffbe6'],12,'random','#649cb0')
  floorMap(tiles,3.84,3.84)
  const ripple=texture(192,192,(g,w,h)=>{
    g.fillStyle='#30afc7';g.fillRect(0,0,w,h)
    for(let i=0;i<270;i++){
      g.strokeStyle=i%2?'#9efbe4':'#5bd5da';g.lineWidth=rnd()*2+.35
      g.beginPath();g.ellipse(rnd()*w,rnd()*h,3+rnd()*17,1+rnd()*4,-.22,0,PI);g.stroke()
    }
  })
  const pool=layer('running bath',{transparent:true,opacity:.84,depthWrite:false})
  pool.rug(0,0,-6,40,44,white,ripple,10,11)
  const gold=0xf7bf66,teal=0x197889
  function faucet(p){
    p.can(0,.24,0,.09,.47,gold)
    p.line([[0,.41,0],[0,.53,.02],[0,.611,.113],[0,.62,.33],[0,.56,.416],[0,.482,.416]],.07,gold,12)
    p.can(0,.453,.416,.092,.089,0xb17b3e)
    p.can(0,.41,.416,.082,.016,0x433c36)
    for(const s of sides){
      p.beam([0,.27,0],[s*.262,.27,0],.044,gold)
      p.can(s*.26,.35,0,.045,.192,gold)
      p.can(s*.26,.445,0,.081,.073,s===1?0x32759b:0xd4554a)
      p.box(s*.26,.45,0,.243,.057,.048,0xffe9a1)
    }
  }
  function tub(p){
    p.lathe(0,0,0,[[0,.28,.63],[.04,.334,.76],[.4,.41,.865],[.46,.44,.88],[.53,.397,.844],[.53,.345,.786],[.146,.262,.652],[.12,0]],0xfff9e7,22)
    faucet(p.at(0,.48,-.76,0,0,0,.75))
    p.lathe(0,.41,0,[[0,.334,.763],[0,0]],0x65dde3,20)
    p.at(0,.431,0,0,0,PI/2).hoop(0,0,0,.17,.039,0xffc442,16)
  }
  tub(b.at(-1.345,.317,-4.976,-.13,0,0,1.185))
  b.box(-1.345,.159,-4.976,.83,.318,1.76,teal)
  block(-1.345,-4.976,1.02,2.04);b.shade(-1.345,-4.976,2,3)
  for(const s of sides){
    b.box(s*1.92,-1.02,-6,.09,2,32,teal)
    b.at(s*8.5,3,-6,-s*PI/2).wall(0,0,0,34,10,white,mosaic,6,2)
    for(let i=0;i<8;i++){
      const z=7-i*3.99
      const p=b.at(s*3.86,0,z)
      p.can(0,2.51,0,.37,8,0xfff7cf)
      for(const y of [0,.35,5.98,6.27])p.can(0,y,0,.56,.17,teal)
      p.hoop(-s*3.86,6.31,0,3.83,.29,0xffefd3,20,0,PI)
      p.hoop(-s*3.86,6.33,.28,3.87,.072,teal,20,0,PI)
      tub(b.at(s*5.87,.027,z,-s*.53,0,0,2.18))
    }
  }
  b.at(0,2.44,-21.6).wall(0,0,0,19,11,white,mosaic,4,2)
  faucet(b.at(0,4.66,-19.3,0,0,0,7.54))
  b.can(0,1.36,-19.3,.68,6.82,gold)
  const stream=layer('fountain',{transparent:true,opacity:.77})
  stream.can(0,0,0,.534,7.9,0x91feff)
  for(let i=0;i<26;i++)stream.can(rnd()*1.22-.61,rnd()*7.5-3.75,rnd()*.43+.32,.025,rnd()*.72,0xe7ffff,5)
  const drain=layer('overflow')
  drain.disc(0,0,0,2.92,.42,0x9a846e,36)
  drain.disc(0,0,.24,2.59,.18,0xffdf98,36)
  drain.disc(0,0,.37,2.23,.118,0x242b47,36)
  for(let i=0;i<8;i++)drain.at(0,0,.49,0,i*PI/8).box(0,0,0,4.55,.132,.13,gold)
  drain.disc(0,0,.53,.76,.21,0xe6aa56)
  const bubbles=layer('soap bubbles')
  for(let i=0;i<108;i++){
    const x=rnd()*9-4.5,y=rnd()*10,z=rnd()*22-19,r=.07+.18*rnd()
    bubbles.hoop(x,y,z,r,.009,0xe0ffff,12,0,TAU,3)
    bubbles.disc(x+.48*r,y+.54*r,z,.19*r,.008,0xffffdf,7)
  }
  b.can(1.24,.53,-10.6,.145,1.06,teal)
  faucet(b.at(1.24,1,-10.6,-.5))
  block(1.24,-10.6,.35,.35);b.shade(1.24,-10.6,1,1)
  return finish({width:1.69,pitch:.135,keys:['flow','unplugged'],actions:[
    ['拧开龙头','关上龙头','水漫过边沿了，楼下什么时候多了片海？','水停了，我却听见水底还有人在洗澡。'],
    ['拔掉塞子','堵上溢水口','原来我才是这栋楼最小的浴缸。','楼下的雨终于小了一点。']
  ],animate(t,a,d,x,z){
    pool.root.position.y=-.34+.74*a-1.4*d+.023*sin(t*2)+.41*abs(sin(z*.41));ripple.offset.y=.014*t-.08*z
    stream.root.position.set(0,3.78,-16.41);stream.root.scale.x=stream.root.scale.z=.01+.89*a*(1-d)
    bubbles.root.position.y=-13+13*a+.47*sin(t)
    drain.root.position.set(0,-3.94+10.1*d,-16.78)
    drain.root.rotation.z=t*.15+.48*z
  }})
}

// Pressing the button moves all the floors, leaving the landing still.
export function c05(K){
  const {base:b,space,sky,layer,block,finish,floorMap,stripe,label}=K
  space(0xffbea5,9,46);sky('#302270','#ffb187','#f3b8b6',19)
  floorMap(stripe(['#473451','#bb845a','#9d7562','#935e54','#865449','#a07461','#d7b383','#3f374b'],8,'inlay'),4.7,4.7)
  const steel=0x423c56,brass=0xd99c57
  const numbers=['▲ 13','▼ B1','▼ 00','▲ 12'].map(n=>label(n,'#ff6936','#1c1424','bold 73px monospace'))
  const call=label('13','#f6cd72','#2c2332','bold 87px monospace',117)
  function panel(p){
    p.box(0,.87,0,.55,1.74,.243,steel)
    p.box(0,.95,.125,.483,1.51,.045,brass)
    p.wall(0,1.466,.151,.404,.171,white,numbers[0])
    for(const y of [.74,1.16]){
      p.disc(0,y,.17,.178,.05,0x503451)
      p.disc(0,y,.225,.147,.06,0xff9e42)
      p.disc(0,y,.269,.124,.043,0x262334)
      p.wall(0,y,.3,.174,.153,white,call)
    }
  }
  panel(b.at(-1.18,0,-4.83,.22,0,0,1.19));panel(b.at(1.12,0,-10.79,-.34))
  for(const [x,z] of [[-1.18,-4.83],[1.12,-10.79]]){
    b.shade(x,z,1.25,1.35);block(x,z,.57,.46)
  }
  const floors=layer('landings')
  function landing(p,i){
    p.box(0,2,0,4.44,4,.43,0x675166)
    p.box(0,1.56,.237,3.2,3.18,.27,0x2f263f)
    for(const s of sides){
      p.box(1.56*s,1.54,.46,.11,3.18,.15,brass)
      p.box(.718*s,1.52,.346,1.405,2.97,.139,0xa59587)
      p.box(1.393*s,1.53,.429,.046,2.92,.03,0xfbe6b9)
    }
    p.box(0,.04,.57,4.55,.14,1.32,0x8a8997)
    p.wall(0,3.59,.36,1.78,.56,white,numbers[(i+20)%4])
    p.box(0,3.59,.278,1.94,.68,.11,0xce8d53)
    p.box(1.84,1.42,.33,.252,.79,.16,steel)
    p.box(1.84,1.47,.435,.14,.13,.044,0xffb846)
  }
  for(const s of sides){
    b.box(s*2.33,.24,-6,.12,.42,32,steel)
    b.box(s*2.33,1.03,-6,.071,.067,32,brass)
    for(let j=0;j<7;j++){
      const z=7-j*4.45
      b.box(s*2.38,0,z,.193,53,.12,steel)
      b.box(s*2.361,0,z+.09,.091,53,.077,brass)
      for(let i=-5;i<8;i++)landing(floors.at(s*4.03,i*4,z-2.1,-s*PI/2),i+j)
    }
  }
  for(let i=-5;i<8;i++)landing(floors.at(0,4*i,-21.34,0,0,0,1.02),i)
  const car=layer('counterweight')
  landing(car.at(0,0,0,0,0,0,1.43),1)
  for(const s of sides)car.can(s*1.4,16,0,.072,27,steel,6)
  const indicators=layer('the missing floor')
  for(let i=0;i<5;i++){
    const p=indicators.at(0,4.81+i*.128,-.6-i*4.6)
    p.box(0,0,0,2.61,.87,.23,steel)
    p.wall(0,0,.13,2.41,.73,white,numbers[i%2?1:2])
    p.halo(0,0,.18,3.72,1.94,0xea4a19)
    for(const s of sides)p.box(s*.79,8,0,.035,16,.035,steel)
  }
  return finish({width:2.08,pitch:.166,keys:['floor13','reversed'],actions:[
    ['按下十三楼','取消呼梯','我一直亮着。是整栋楼在往下走。','刚才经过的每一层，你都在等电梯。'],
    ['按住下行','松开按钮','地下那一层，门外也有人按住了我。','两边都松手了，可它还在上升。']
  ],animate(t,a,d,x,z){
    floors.root.position.y=-12*a+5*d+.3*sin(t*.58)+.81*z
    car.root.position.set(0,9.22-5.74*a+4.34*d,-16.97)
    indicators.root.position.y=3.38*d-.66*a+.43*sin(.74*z)
    indicators.root.rotation.z=PI*d
    indicators.root.scale.y=1-.21*d
    indicators.root.position.y+=9.1*d
    indicators.root.position.z=-.16*z
    multiply(floors.root,1,1-.45*a,1-.28*a+.32*d)
  }})
}
