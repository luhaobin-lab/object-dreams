import {PI,TAU,cos,sin,sides,abs,min,floor,white,multiply} from './c-kit.js'

function varnish(K,base='#d7ac73'){
  return K.texture(256,256,(g,w,h)=>{
    g.fillStyle=base;g.fillRect(0,0,w,h)
    for(let j=0;j<12;j++){
      const x=floor(j*w/12)
      g.fillStyle='#65342177';g.fillRect(x,0,1,h)
      g.fillStyle='#fff4c346';g.fillRect(x+1,0,1,h)
      for(let i=0;i<55;i++){
        g.fillStyle=K.pick(['#5b291616','#ffdfab33'])
        g.fillRect(x+K.rnd()*20,K.rnd()*h,1,K.rnd()*48)
      }
      for(let i=0;i<3;i++){
        g.fillStyle='#5a312544';g.fillRect(x,floor(h*(i+.46*(j%2))/3),21,1)
      }
    }
  },25)
}

// In the kindergarten even the pitch of a roof has two answers.
export function c06(K){
  const {base:b,space,sky,layer,block,finish,floorMap,rnd,pick,label}=K
  space(0xffe9c1,8,40)
  const heavens=sky('#3068ce','#ffe2a4','#fffbd7')
  floorMap(varnish(K),24,6,5.57)
  const palette=[0xffbc37,0x368d95,0xdb5042,0x608e4a,0x575291]
  const abc='ABCD'.split('').map((v,i)=>label(v,['#c04426','#287085','#557236','#67487a'][i],'#f3d49f','bold 128px Georgia',154,155))
  function cube(p,c,i=0){
    p.box(0,.5,0,.985,.985,.985,c)
    p.wall(0,.5,.495,.826,.826,white,abc[i%4])
    p.at(.494,.5,0,PI/2).wall(0,0,0,.826,.826,white,abc[(i+1)%4])
    p.at(-.494,.5,0,-PI/2).wall(0,0,0,.826,.826,white,abc[(i+2)%4])
    p.rug(0,.996,0,.826,.826,white,abc[(i+3)%4])
  }
  function roof(p,c){
    for(const s of sides){
      p.quad([-.7,0,s*.585],[.7,0,s*.585],[0,.74,s*.585],[0,.74,s*.585],c,s===1?.92:.58)
      p.quad([s*.7,0,.585],[s*.7,0,-.585],[0,.74,-.585],[0,.74,.585],c,s===1?1.28:.76)
    }
    p.rug(0,0,0,1.4,1.17,c,undefined,1,1,.56)
  }
  function house(p){
    for(let i=-1;i<=1;i++)cube(p.at(i,0,0),palette[abs(i)],abs(i))
    for(const s of sides){
      p.can(s,.398+1,0,.464,.78,0xe14d35)
      p.can(s,1.79,0,.51,.105,0xf8cf52)
      p.lathe(s,1.84,0,[[0,0],[0,.54],[.81,0]],0x377c8f,16)
    }
    cube(p.at(0,1,0),0x47898c,3)
    roof(p.at(0,2,0),0xe34430)
  }
  const face=layer('smiling sun'),pupils=layer('eclipse')
  face.disc(0,0,0,2.89,.75,0xffc342,32)
  for(const s of sides){
    pupils.orb(.92*s,.65,.46,.195,.46,.159,0x301d29)
    face.disc(1.43*s,-.24,.42,.37,.065,0xff763b)
  }
  face.hoop(0,.08,.49,1.49,.098,0x462634,20,PI*1.16,PI*1.84)
  for(let i=0;i<12;i++)roof(face.at(0,0,0,0,i*TAU/12).at(0,3,0,0,0,0,.83),0xfb803b)
  const falling=layer('the first house')
  for(const s of sides){
    for(let i=0;i<9;i++){
      const x=s*4.21,z=8-3.41*i
      const q=b.at(x,0,z,-s*1.15)
      house(q)
      b.shade(x,z,4.6,5.3)
      house(falling.at(x,0,z,-s*1.15,PI,0,1.14))
      for(let j=0;j<7;j++)cube(b.at(s*7.67,j*1.52,z,-s*1.1+rnd()*.15,.03*rnd(),0,1.52),pick(palette),j+i)
    }
  }
  house(falling.at(0,0,-16.61,0,PI,0,1.89))
  const picked=layer('missing foundation')
  cube(picked.at(0,0,0,.263,0,0,.75),palette[2])
  for(let i=0;i<2;i++)cube(b.at(-1.274,.72*i,-4.96,-.23+i*.34,0,0,.72),palette[1-i],2-i)
  block(-1.274,-4.96,.82,.83);b.shade(-1.274,-4.96,1.83,1.46)
  cube(b.at(1.45,0,-10.96,-.34,0,0,.84),palette[3],3)
  roof(b.at(1.55,.84,-10.96,-.34,0,0,.9),palette[2])
  b.shade(1.45,-10.96,1.97,1.87);block(1.45,-10.96,1.13,1)
  const towers=[]
  for(let i=0;i<5;i++){
    const pair=layer('teetering blocks')
    towers.push(pair.root)
    for(const s of sides)for(let j=0;j<i+3;j++)cube(pair.at(s*(2.5+.25*sin(j)),j,0,.2*sin(j),0,0),pick(palette),i+j)
    for(const s of sides)b.shade(s*2.5,4.38-i*5,2.45,2.32)
  }
  return finish({pitch:.128,width:1.614,keys:['pulled','turnedOver'],actions:[
    ['抽走积木','放回积木','我掉了一块，天花板上的房子却低了一层。','你听见楼上的积木声了吗？'],
    ['倒过来搭','转回屋顶','太阳倒过来了。它笑得跟你小时候一模一样。','你确定地板在下面吗？']
  ],animate(t,a,d,x,z,yaw){
    face.root.position.set(.24*x,8.13-.6*d+.11*z,-15.23+.17*z)
    face.root.rotation.z=.083*sin(.68*t)+PI*d
    pupils.root.position.copy(face.root.position);pupils.root.rotation.copy(face.root.rotation)
    pupils.root.scale.y=(1-.92*Math.pow((1+sin(t*1.26))*.5,42))*(.54+.46*cos(yaw))
    falling.root.position.y=13.42-4.3*a+4.84*d
    picked.root.position.set(-1.274,1.44+.8*a,-4.96);picked.root.rotation.z=.38*a
    towers.forEach((m,i)=>{m.position.set(0,.02,4.38-i*5);m.rotation.z=.04*sin(i+.31*t)+(.19*a+.12*sin(z*.39))*sin(i)})
    multiply(heavens,1,1-.48*d,1-.31*d)
  }})
}

// A growth chart has no last mark. The ribbon arches back over the path.
export function c07(K){
  const {base:b,space,sky,layer,block,finish,floorMap,rnd,pick,label,texture}=K
  space(0xffeabd,8,50);sky('#3185d6','#d9f4eb','#f4f3d9',43)
  const meadow=texture(128,128,(g,w,h)=>{
    g.fillStyle='#78974c';g.fillRect(0,0,w,h)
    for(let i=0;i<2700;i++){
      g.fillStyle=pick(['#4e783994','#adc759a1','#e8d36a7a'])
      g.fillRect(rnd()*w,rnd()*h,1+rnd(),1+rnd()*5)
    }
  },33)
  floorMap(meadow,70,3.62,3.62)
  const yard=texture(256,128,(g,w,h)=>{
    g.fillStyle='#f8cd58';g.fillRect(0,0,w,h)
    g.fillStyle='#332638';g.font='bold 39px Georgia';g.textAlign='center'
    for(let i=0;i<40;i++){
      const r=i%10===0?32:i%5===0?21:11
      for(const y of [0,h-r])g.fillRect(i*w/40,y,i%5?2:3,r)
      if(i%10===0)g.fillText(10+i/10,32+i*w/40,79)
    }
  })
  const numbers=label('1998','#fff0ce','#b7382e','bold 80px Georgia')
  const oak=0xad6c44
  b.at(0,.013,-6,PI/2).rug(0,0,0,30,1.88,white,yard,10,1)
  function giraffe(p){
    p.box(0,1.33,0,.46,2.67,.25,0xffc241)
    p.at(0,1.33,.136,0,PI/2).wall(0,0,0,2.66,.43,white,yard,3,1)
    p.orb(0,2.78,0,.445,.423,.268,0xfaca49,16)
    for(const s of sides){
      p.can(s*.174,3.185,0,.038,.31,oak)
      p.orb(s*.174,3.35,0,.082,.097,.086,oak,9)
      p.orb(s*.373,3,0,.16,.103,.077,0xfdb737,9)
      p.orb(s*.165,2.857,.245,.04,.066,.047,0x262237,10)
    }
    p.orb(0,2.654,.201,.28,.166,.173,0xffe5a1)
    for(const s of sides)p.disc(s*.076,2.697,.364,.025,.019,0x784228,8)
    p.box(0,.035,0,.83,.13,.67,oak)
  }
  giraffe(b.at(-1.132,0,-4.62,.27,0,0,.756))
  block(-1.13,-4.62,.66,.61);b.shade(-1.13,-4.62,1.46,1.37,.019)
  const grow=layer('school heights')
  for(let i=0;i<14;i++){
    const s=i%2?-1:1,x=s*(2.99+rnd()*.95),z=5.4-i*2.01
    giraffe(grow.at(x,0,z,-s*.54,0,0,1.14+.14*i))
    b.shade(x,z,3.62,2.68)
  }
  for(let i=0;i<54;i++){
    const x=(i%2?1:-1)*(7+rnd()*19),z=8-rnd()*35
    const q=b.at(x,0,z,rnd(),0,0,.76+rnd()*2)
    q.can(0,1.03,0,.136,2.14,oak,7)
    q.orb(0,2.31,0,1.12,1.91,1.08,pick([0x396d46,0x6a9841,0x96ae57]),9)
  }
  const tape=layer('ribbon')
  const path=t=>[3.58*sin(t),4.72-4.32*cos(t),4-1.72*t]
  for(let i=0;i<240;i++){
    const a=i*PI/40,d=a+PI/40
    const p=(t,v)=>{const [x,y,z]=path(t);return [x,y,z+v]}
    tape.quad(p(a,-.85),p(d,-.85),p(d,.85),p(a,.85),white,.91+.29*cos(a+.3),yard,[i/13,0,(i+1)/13,0,(i+1)/13,1,i/13,1])
    tape.beam(p(a,.87),p(d,.87),.042,oak,4)
  }
  const spool=layer('height marks')
  spool.disc(0,0,0,3.22,.78,0xcc4331,34)
  spool.disc(0,0,.418,2.76,.183,0xffeaaa,34)
  spool.disc(0,0,.57,2.21,.137,0xbf432f,34)
  spool.wall(0,0,.65,3.44,1.29,white,numbers)
  spool.box(0,-1.34,.65,.45,.82,.33,oak)
  b.can(1.14,.624,-10.66,.093,1.27,oak)
  b.disc(1.14,1.19,-10.66,.32,.24,0xd93f2d)
  b.wall(1.14,1.19,-10.527,.47,.17,white,numbers)
  block(1.14,-10.66,.48,.46);b.shade(1.14,-10.66,1,.97,.019)
  return finish({width:2.34,pitch:.173,keys:['extended','birthHeight'],actions:[
    ['拉长尺带','卷回尺带','刻度没动，是院子里的长颈鹿又长高了。','我把你一年一年的身高都卷进了肚子里。'],
    ['对齐零刻度','松开尺头','最后一个数字一直是你出生的年份。','你站直了。云也踮起了脚。']
  ],animate(t,a,d,x,z,yaw){
    grow.root.scale.y=1+1.08*a-.54*d-.031*z+.39*(1-cos(yaw))
    tape.root.position.y=-1.04-.44*d
    tape.root.scale.y=1+.48*d
    tape.root.position.z=4.62*a-2.43*d-.36*z
    spool.root.position.set(0,13.23+.65*a-7.82*d,-18.94+4.81*d)
    spool.root.scale.setScalar(1-.24*d)
    spool.root.rotation.z=.1*sin(t*.65)+TAU*a-TAU*d-.165*z*(1-d)
  }})
}

// There is room for one more coat.
export function c08(K){
  const {base:b,space,layer,block,finish,floorMap,label,stripe,pick}=K
  space(0xffd2c9,6,33)
  floorMap(stripe(['#342242','#d7ac6d','#82354c','#77354f','#7b3448','#7e354f','#d9a45e','#3d263c'],8,'inlay'),5.3,5.3)
  const gold=0xdda55b,walnut=0x693440
  const dresses=layer('empty coats'),curtains=sides.map(()=>layer('velvet')),velvet=0x973c4b
  function hanger(p){
    p.hoop(0,.28,0,.11,.014,gold,12,-PI*.5,PI*.98)
    p.beam([0,.167,0],[0,.048,0],.016,gold)
    for(const s of sides)p.line([[0,.059,0],[s*.456,-.116,0],[s*.486,-.163,0],[s*.441,-.194,0],[0,-.194,0]],.034,0xd38448,6)
  }
  function dress(p,c){
    for(const s of sides){
      p.quad([0,-1.42,.085],[.37*s,-1.37,0],[.283*s,-.077,0],[0,.055,.085],c,s===1?.82:1.1)
      p.quad([.407*s,-1.061,.009],[.59*s,-1.017,.021],[.44*s,-.12,.024],[.26*s,-.052,.07],c,.72)
      p.quad([0,-.545,.127],[.212*s,-.164,.076],[.121*s,.03,.082],[0,-.043,.102],c,.59)
    }
    p.quad([0,-.468,.142],[.123,-.05,.116],[0,.039,.116],[-.123,-.05,.116],0x281d32)
    for(let j=0;j<3;j++)p.wall(.017,-.638-.178*j,.101,.038,.038,gold)
  }
  function rail(x,z){
    const p=b.at(x,0,z)
    p.can(0,.06,0,.36,.08,walnut)
    p.can(0,.993,0,.022,1.98,gold)
    p.orb(0,2,0,.064,.064,.064,gold)
    p.box(0,1.84,.131,.083,.084,.38,gold)
    hanger(p.at(0,1.438,.279,0,0,0,1.128))
    block(x,z,.72,.72);b.shade(x,z,1.54,1.31)
  }
  rail(-1.37,-5.18);rail(1.37,-11.06)
  for(const s of sides){
    b.box(s*2.63,3.3,-6,.28,7.4,31,0xf0cab0)
    b.box(s*2.41,6.46,-6,.34,.36,31,walnut)
    b.box(s*2.412,2.482,-6,.146,.157,31,gold)
    b.box(s*2.39,.16,-6,.145,.31,31,walnut)
    b.beam([s*1.99,2.13,8],[s*1.99,2.13,-19],.028,gold)
    for(let i=0;i<21;i++){
      const z=8-i*1.31,yaw=-s*.92
      hanger(b.at(s*1.99,1.75,z,yaw))
      dress(dresses.at(s*1.99,1.72,z,yaw),pick([0x255267,0x54415f,0x854357,0xe9b984,0x5a5669]))
      b.shade(s*1.97,z,1.56,1.48)
      if(i%2===0){
        const q=b.at(s*2.36,4.415,z,-s*PI/2)
        q.wall(0,0,0,2.27,3.33,0xffebbb)
        q.box(0,0,.052,.081,3.38,.1,walnut)
        for(const h of [-1.5,0,1.5])q.box(0,h,.047,2.31,.092,.11,walnut)
        q.halo(0,.012,.18,4.2,4.64,0xffdb9c)
        b.hoop(0,6.1,z,2.48,.123,walnut,17,0,PI)
      }
    }
    const drape=curtains[(s+1)/2]
    for(let i=0;i<19;i++){
      const x=s*(i*.188+.01),z=-16.24+sin(i*2.14)*.13
      drape.box(x,4.44,z,.21,9.27,.13,velvet,.72+.36*cos(i*2.14))
      drape.box(x,3.07,z+.09,.21,.184,.063,gold)
    }
  }
  b.rug(0,8.64,-7,6.3,34,0xa0595c)
  b.wall(0,4.4,8.54,6,9,0x8f4e52)
  dress(b.at(0,4.79,8.36,PI,0,0,2.87),0x272039)
  const sign=label('试 衣 间','#ffe6ab','#463245','bold 65px serif')
  b.wall(0,3.71,-14.97,3.11,.812,white,sign)
  b.box(0,3.71,-15.026,3.24,.91,.1,gold)
  const bride=layer('the only white one')
  dress(bride.at(0,0,0,0,0,0,2.94),0xfff3d9)
  hanger(bride.at(0,0,0,0,0,0,2.98))
  const bell=layer('a hanger too large')
  hanger(bell.at(0,0,0,0,0,0,4.36))
  bell.can(0,3.15,0,.021,3.14,gold)
  return finish({pitch:.114,width:1.51,keys:['hung','fitting'],actions:[
    ['挂回外套','取下外套','别数衣服。最后一排，多出来的是一个人。','我好像还挂着一双肩膀。'],
    ['拉开帘子','合上帘子','这件白外套，从来没人脱得下来。','她说只试一分钟。']
  ],animate(t,a,d,x,z,yaw){
    const behind=(1-cos(yaw))*.5
    curtains.forEach((p,i)=>p.root.position.x=sides[i]*d*3.66)
    dresses.root.position.y=2.265*a+.043*sin(t)+.25*behind
    dresses.root.position.z=.16*z+.72*behind
    dresses.root.rotation.z=.038*sin(t)
    bell.root.position.set(0,5.157+.17*sin(t),-9.71-5*a)
    bell.root.rotation.z=.07*sin(t)+.56*a
    bell.root.position.y+=4.94*d+1.16*a
    bride.root.position.set(.12*sin(t),8.44+.11*cos(t),-18.81+2.43*d)
    bride.root.rotation.z=.04*sin(t+.2)
    bride.root.rotation.y=.23*sin(t)+.24*x
    bell.root.position.x=.37*sin(z*.49)
  }})
}

function broadcast(K,mode){
  return K.texture(256,192,(g,w,h)=>{
    const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
    if(mode===0){
      const bars=['#fafafe','#f9e455','#50e2d4','#55d266','#d448a8','#ef4343','#2344cd','#202331']
      for(let i=0;i<8;i++){
        rect(i*32,0,32,h,bars[i]);rect(i*32,119,32,28,bars[7-i])
      }
      rect(32,64,192,44,'#171526')
      g.font='bold 25px monospace';g.fillStyle='#f6f8e9';g.fillText('NO SIGNAL',59,94)
    }else if(mode===1){
      rect(0,0,w,h,'#7b9eab');rect(0,118,w,74,'#493334')
      rect(85,23,86,111,'#46222b');rect(92,29,72,105,'#c24736')
      for(let j=0;j<4;j++)rect(98+j%2*31,35+floor(j/2)*49,28,42,'#9a332f')
      rect(113,78,31,7,'#fcb758');rect(149,78,8,8,'#f9c976')
      for(let j=0;j<10;j++){
        rect(j*8,34,6,83,'#4c566e');rect(177+j*8,34,6,83,'#4c566e')
      }
      g.font='bold 18px monospace';g.fillStyle='#c9f2e2';g.fillText('CAM 01',8,23);g.fillText('03:00:00',147,181)
      rect(226,12,12,12,'#ff5644')
    }else{
      const grad=g.createRadialGradient(128,96,12,128,96,151)
      grad.addColorStop(0,'#ded2aa');grad.addColorStop(1,'#554188')
      rect(0,0,w,h,grad)
      g.fillStyle='#fffad3';g.beginPath();g.ellipse(128,96,90,41,0,0,TAU);g.fill()
      for(const [r,c] of [[39,'#293d54'],[27,'#100f27']]){
        g.fillStyle=c;g.beginPath();g.arc(128,95,r,0,TAU);g.fill()
      }
      rect(111,76,14,14,'#f3fffa')
    }
    for(let i=0;i<h;i+=3)rect(0,i,w,1,'#1f184c8c')
    const grad=g.createRadialGradient(104,71,30,128,92,163)
    grad.addColorStop(0,'#fbfdf326');grad.addColorStop(.64,'#23374a08');grad.addColorStop(1,'#0c0c2e99')
    rect(0,0,w,h,grad)
  },39)
}

export function c09(K){
  const {base:b,space,layer,block,finish,floorMap,rnd,texture}=K
  space(0x9272ad,7,35)
  const rug=texture(128,128,(g,w,h)=>{
    g.fillStyle='#4c4064';g.fillRect(0,0,w,h)
    for(let j=0;j<4;j++)for(let i=0;i<4;i++){
      g.strokeStyle='#a08d89';g.beginPath();g.arc(i*32+16,j*32+16,13,0,TAU);g.stroke()
      g.fillStyle='#74618a';g.fillRect(i*32+11,j*32+11,10,10)
    }
  },33)
  floorMap(rug,16,1.42,1.42)
  const channels=[0,1,2].map(mode=>broadcast(K,mode))
  // Keep all three maps in the scene graph for disposal even when a channel is off.
  channels.forEach((m,i)=>b.wall(0,-4-i,0,.01,.01,white,m))
  const active=layer('scanning CRT glass'),main=layer('in every house')
  function tv(p,channel=0,hero=false){
    p.box(0,.48,0,1.43,.96,.72,0x312336)
    p.box(0,.48,.33,1.39,.927,.125,0x976340)
    p.box(-.124,.48,.377,1.105,.823,.147,0x211d2e)
    p.wall(-.124,.48,.452,.978,.719,white,channels[channel])
    for(let j=0;j<6;j++)p.wall(.556,.137+j*.047,.402,.148,.021,0x20172b)
    if(hero){
      for(const y of [.56,.788]){
        p.disc(.55,y,.419,.092,.073,0xbca58a)
        p.disc(.55,y,.464,.067,.019,0x17171e)
        p.box(.55,y,.489,.017,.117,.026,0xffeacf)
      }
      for(const s of sides){
        p.beam([0,.93,0],[s*.467,1.427,0],.009,0x332435)
        p.orb(s*.467,1.427,0,.031,.031,.031,0xd0beb4,8)
      }
      p.halo(-.124,.49,.492,1.64,1.25,0x304e8c)
    }else p.wall(.55,.688,.401,.117,.288,0x3d2d38)
  }
  for(const s of sides){
    b.box(s*3.3,4.7,-6,1,10,32,0x33213f)
    for(let i=0;i<14;i++)for(let j=0;j<6;j++){
      const scale=1.35+.06*rnd()
      tv(active.at(s*2.84,j*1.357,8-i*2.04,-s*1.32,.055*rnd()-.027,0,scale),0)
    }
    for(let i=0;i<5;i++)for(let j=0;j<6;j++)tv(active.at(s*(3.97+i*1.78),1.174*j,-18.11+.153*i,-s*.34,0,0,1.22))
  }
  for(let i=0;i<5;i++)for(let j=0;j<5;j++)tv(active.at((i-2)*1.57,j*1.064,8.79,PI,0,0,1.1))
  b.rug(0,8.24,-6,23,34,0x412943)
  for(let j=0;j<6;j++){
    b.box(0,8,6-j*4,.96,.15,2.8,0xe7ddfe,1.86,null)
    b.rug(0,.018,6-j*4,5.2,5.7,0x86a1ff,K.glow)
  }
  tv(main.at(.543,0,0,0,0,0,4.62),1,true)
  b.box(0,1.69,-18.6,7.9,3.68,.48,0x39293f)
  for(const [x,z] of [[-1.45,-5.364],[1.45,-11.11]]){
    tv(b.at(x,.61,z,x<0?.24:-.27,0,0,.838),1,true)
    b.box(x,.302,z,1,.615,.72,0x684235)
    b.shade(x,z,2.23,1.73);block(x,z,1.16,.82)
  }
  function channel(group,index){
    for(const mesh of group.children)if(channels.includes(mesh.material.map))mesh.material.map=channels[index]
  }
  return finish({pitch:.152,width:1.98,spots:[[-.92,1.18,-4.99],[.92,1.14,-10.63]],keys:['cctv','watching'],actions:[
    ['调到一台','切回雪花','画面里这扇门，在你身后也有一排。','别关机，我听见客厅还有脚步声。'],
    ['看看镜头','移开镜头','原来关掉我以后，一直是我在看你。','刚才是谁替你眨了眼？']
  ],animate(t,a,d,x,z,yaw){
    // Looking over a shoulder changes the broadcast before the controls do.
    const away=cos(yaw)<-.33
    channel(active.root,d>.6||away?2:a>.45?1:0);channel(main.root,d>.4?2:1)
    active.root.position.y=.8*a+.12*sin(t*.72)
    active.root.rotation.z=(.11*a-.23*d)*sin(t*.68)
    main.root.position.set(.12*sin(t),3.58+.09*sin(t),-18.65+4.08*d)
    main.root.rotation.y=.22*x*d-.39*sin(yaw)
    main.root.position.y+=.42*abs(sin(.49*z))
    main.root.scale.setScalar(1-.31*d)
    const flicker=.91+.039*sin(t*8)
    multiply(active.root,flicker,flicker,flicker)
  }})
}

// The postman sees an apartment block. The tenant sees the same number everywhere.
export function c10(K){
  const {base:b,layer,space,sky,stripe,label,finish,block,floorMap}=K
  space(0xffdcb4,10,57);const sun=sky('#3051a7','#ffd097','#fff5c7',23)
  const tiles=stripe(['#3e5b68','#88908d','#eee1cd','#d9c2ac','#d7bdab','#decebf','#758787','#414151'],8,'inlay')
  floorMap(tiles,4.2,4.2)
  const enamel=(n,c)=>K.texture(192,94,(g,w,h)=>{
    g.fillStyle='#ffefcd';g.fillRect(0,0,w,h)
    g.fillStyle=c;g.fillRect(4,4,w-8,h-8)
    g.textAlign='center';g.fillStyle='#ffefd1';g.font='bold 54px Georgia';g.fillText(n,96,75)
    g.font='bold 22px serif';g.fillText('幸 福 路',96,28)
    for(const x of [12,180])g.fillRect(x,43,4,5)
  })
  const old=enamel('404','#20568a'),own=enamel('001','#913637')
  const colors=[0x813733,0x45676b,0x70483c]
  function door(p,c,map=old){
    p.box(0,1.31,0,1.81,2.71,.213,0xfbe1b9)
    p.box(0,1.237,.114,1.62,2.445,.065,0x302938)
    p.box(0,1.206,.168,1.482,2.34,.065,c)
    for(const s of sides){
      p.box(.333*s,.583,.212,.547,.86,.048,c,.73)
      p.box(.333*s,.61,.248,.473,.779,.042,c,1.2)
    }
    p.box(.594,1.11,.27,.162,.045,.14,0xe1bc66)
    p.box(0,1.828,.222,1.04,.538,.071,0xf0eaca)
    p.wall(0,1.831,.26,1.021,.501,white,map)
    p.box(0,.043,.195,1.87,.093,.55,0xc8a68c)
  }
  const wheels=[layer('inner addresses'),layer('outer addresses')]
  for(let j=0;j<2;j++){
    const n=12+j*14,r=j?6.73:2.93,p=wheels[j]
    p.hoop(0,0,-.096,r,.127,0x694645,n)
    for(let i=0;i<n;i++){
      const q=p.at(0,0,0,0,i*TAU/n).at(0,r,0,0,0,0,j?.96:.94)
      door(q,colors[i%3])
      q.box(0,2.764,0,2.13,.14,.61,0xaf8771)
    }
  }
  const house=layer('one address')
  for(const s of sides){
    for(let j=0;j<8;j++){
      const y=3.15*j-7.2,p=house.at(s*6.29,y,-5,-s*1.57)
      p.box(0,1.48,-.44,31,3.19,.75,0xd6af96)
      p.box(0,-.11,.62,31,.21,1.86,0xf7debb)
      p.box(0,.976,1.44,31,.066,.054,0x374354)
      for(let i=0;i<10;i++){
        door(p.at(-13+i*2.91,0,0),colors[(i+j)%3])
        p.box(-13+i*2.91,.49,1.44,.051,.97,.051,0x34424a)
      }
    }
    b.box(2.08*s,.142,-6,.12,.28,32,0x658480)
    b.box(2.066*s,.96,-6,.085,.057,32,0xb8815f)
    for(let i=0;i<25;i++)b.box(2.066*s,.57,9.25-i*1.28,.049,.96,.05,0x604d4d)
  }
  for(const [x,z,map] of [[-1.331,-5.06,old],[1.331,-11.06,own]]){
    const p=b.at(x,0,z,-.24*x)
    p.can(0,.788,0,.046,1.576,0x364555)
    p.box(0,1.468,.019,1.05,.541,.089,0xd4c7aa)
    p.wall(0,1.47,.074,1.033,.504,white,map)
    p.can(0,.094,0,.214,.18,0x787673)
    b.shade(x,z,1.22,1);block(x,z,.612,.34)
  }
  const centre=layer('registered door')
  centre.box(0,0,0,5.84,2.89,.14,0x584236)
  centre.wall(0,0,.086,5.67,2.73,white,old)
  const key=layer('the reply')
  key.wall(0,0,0,5.67,2.73,white,own)
  return finish({pitch:.21,width:1.88,keys:['renumbered','home'],actions:[
    ['换成一号','换回原号','这次我只写了一户，整栋楼都答应了。','你往哪个门缝里塞过钥匙？'],
    ['认领门牌','放回门牌','你走到哪一扇门前，哪里就是一号。','今天又有一封寄给你的信退了回来。']
  ],animate(t,a,d,x,z,yaw){
    wheels.forEach(({root},i)=>{
      root.position.set(0,7.64-1.31*d,-22.73-1.24*i+4.81*d)
      root.rotation.z=sides[i]*(t*.046+1.84*a+.43*d+.24*z+.32*sin(yaw))
      root.scale.setScalar(1-.2*d+.056*sin(t*.83+i))
    })
    house.root.position.y=5.18*a-4.81*d-1.52*sin(z*.52)
    for(const w of [house,...wheels])for(const m of w.root.children)if(m.material.map===own||m.material.map===old)m.material.map=a>.5?own:old
    centre.root.position.set(0,7.64-1.31*d,-22.08+4.81*d)
    key.root.position.copy(centre.root.position);key.root.position.z+=.143;key.root.visible=a>.52
    centre.root.rotation.z=key.root.rotation.z=TAU*d
    multiply(sun,1,1-.48*a,1-.56*d)
  }})
}
