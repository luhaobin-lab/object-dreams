import { PI,half,tau,sin,cos,hypot,max,min,abs,signs,white,butter,red,blue,teal,cream,ink,carrot,gold,cocoa,pine,mint,rose,skyBlue,candy,smooth,sat } from './a-workshop.js'
import { mountains,cloud,flowers,pennants,cottage,fence } from './a-country.js'

const woolRed=0xd33448
export function yarn(k,p,c=woolRed,d=0xff9582){
  const {ball,at,hoop,pattern}=k
  ball(p,0,0,0,.685,.689,.692,c,15,pattern('wool'),2,1)
  for(let i=0;i<11;i++){
    const b=at(p,0,0,0,.938+2.06*Math.floor(i/4)+i*.046,.202+sin(i*.9)*.228,i*.358)
    hoop(b,0,0,0,.691+.006*(i%5),.032,i%3?d:c,16,4)
  }
}
function catHead(k,p){
  const {ball,rod,line,poly,disc,at,pattern}=k
  const tabby=0xf7a451,ginger=0xa4532e
  ball(p,0,0,0,1.06,.818,.72,tabby,16,pattern('wool'),2,1)
  for(const s of signs){
    const a=at(p,.733*s,.627,0,0,0,-s*.396)
    disc(a,0,.094,0,0,.406,.882,tabby,6)
    poly(a,[[-.217,-.17,.281],[.217,-.17,.281],[0,.342,.118]],0xfba093)
    ball(p,.218*s,-.205,.563,.303,.236,.158,cream)
    line(p,[[.244*s,.014,.704],[.356*s,-.019,.698],[.477*s,.033,.66],[.553*s,.092,.58]],.024,ink)
    line(p,[[0,-.179,.744],[.066*s,-.236,.728],[.137*s,-.232,.732]],.017,cocoa)
    for(let i=0;i<3;i++)
      rod(p,[.421*s,-.083-.063*i,.707],[1.12*s,-.015-.132*i,.651],.009,cocoa,.007,4)
    for(let i=0;i<2;i++)rod(p,[.86*s,.161-i*.255,.42],[.647*s,.129-i*.196,.57],.063,ginger,.024)
    ball(p,.725*s,-.684,.49,.399,.222,.386,cream,10)
    for(let j=0;j<2;j++)rod(p,[(.678+j*.145)*s,-.755,.85],[(.678+j*.145)*s,-.633,.863],.015,gold)
  }
  for(let i=-1;i<=1;i++)rod(p,[i*.178,.682,.412],[i*.159,.332+.067*abs(i),.67],.08,ginger,.018)
  ball(p,0,-.119,.723,.104,.064,.062,0xe56455,8)
}
function button(k,p,c){
  const {disc,hoop,at}=k
  disc(at(p,0,0,0,0,half),0,0,0,.526,.526,.159,c,16)
  hoop(p,0,0,.076,.476,.06,c,16)
  for(const s of signs)for(const d of signs)disc(at(p,.125*s,.125*d,.087,0,half),0,0,0,.068,.069,.019,ink,8)
}
export function a07(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,poly,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world,star}=k
  dome(0xdc8da8,0xffedcd,0xffe5c5,.019,false,[-.197,.653,.081,cream])
  const colors=[0xffdfa7,0xcc826f,0xd6787c,0x5e9f98,0xd7ad90,0xc7dcaa,0xefaf83,0xf9d79f]
  for(let x=-5;x<=5;x++)for(let j=0;j<9;j++){
    const z=5.98-j*3.08,a=at(p,x*3.08,0,z)
    carpet(a,0,0,0,3.097,3.097,pattern('textile'),pick(colors),1.34,1.34)
    for(let i=0;i<7;i++){
      box(a,1.518,.009,-1.27+.44*i,.06,.018,.214,cream)
      box(a,-1.27+.44*i,.009,1.518,.214,.018,.06,cream)
    }
    if(x&&j%4===0)button(k,at(a,0,.081,0,0,-half,0,.68),pick(candy))
  }
  for(const s of signs){
    for(let i=0;i<22;i++){
      const x=dice(7.79,25)*s,z=dice(-29,9),r=dice(2.68,8)
      ball(p,x,-.81,z,r,dice(3,9),r,pick(colors),12,pattern('textile'),4,2)
    }
    for(let i=0;i<6;i++){
      const a=at(p,s*dice(4.17,6.92),.047,dice(-17.92,5),dice(-.8,.74),0,dice(-.24,.24))
      const h=dice(1,3.46)
      disc(a,0,h*.5,0,.803,.797,h,pick(colors),12,pattern('wool'),3,2)
      for(const y of [0,h])disc(a,0,y,0,.982,.982,.163,cocoa,14)
      disc(a,0,h+.081,0,.337,.348,.032,ink)
    }
  }
  for(let j=0;j<2;j++){
    const a=at(p,(j?1:-1)*2.63,0,-13.73)
    rod(a,[0,0,0],[(j?1:-1)*2.8,8.3,0],.104,cocoa,.296,10)
    ball(a,(j?1:-1)*2.8,8.3,0,.416,.451,.416,gold)
  }
  const cat=move(0,5.7,-18.14)
  catHead(k,at(cat,0,0,0,0,0,0,3.66))
  const nap=finish(cat)
  const eyes=move()
  for(const s of signs){
    const eye=at(eyes,1.37*s,.18,2.52,-s*.371)
    ball(eye,0,0,0,.444,.567,.231,0x94ce5e,11)
    ball(eye,0,0,.152,.182,.441,.096,ink,10)
    ball(eye,-.126,.23,.239,.092,.093,.086,white,6)
  }
  const awake=finish(eyes)
  const ballFrame=move(-.805,1.36,-5.12)
  yarn(k,at(ballFrame,0,0,0,.2,0,.47,1.03))
  const toy=finish(ballFrame)
  shade(p,-.8,-5.1,2.2,1.51,.04)
  const thread=move()
  let last=[-.824,.789,-5.18]
  for(let i=0;i<51;i++){
    const q=i/50
    const next=[-.81+sin(q*18)*.98,.051+.651*(1-smooth(q*12)),-5.14+8.3*q]
    rod(thread,last,next,.042,woolRed)
    last=next
  }
  const string=finish(thread)
  const strand=move(-.824,.789,-5.18)
  rod(strand,[0,0,0],[0,1,0],.041,woolRed)
  const fiber=finish(strand),up=fiber.position.clone().set(0,1,0),direction=up.clone()
  const second=at(p,1.41,.852,-10.68,-.19)
  disc(second,0,-.348,0,.53,.575,1.02,teal,14,pattern('wool'),2,1)
  disc(second,0,.186,0,.635,.678,.159,cocoa,14)
  button(k,at(second,0,.712,0,0,-.184),butter)
  solid(1.41,-10.68,1.23,1.19);shade(p,1.41,-10.68,1.79,1.81,.03)
  const loose=[]
  for(let j=0;j<7;j++){
    const a=move()
    yarn(k,at(a,0,0,0,0,0,0,dice(.54,.97)),pick(candy),pick(colors))
    loose.push(finish(a))
  }
  const knit=move(0,3.51,-13.48)
  let tail
  for(let j=0;j<22;j++){
    const f=j/21,x=-3.77+7.54*f,y=1.25*(2*f-1)**2,z=.29*cos(f*8)
    if(j){
      const [X,Y,Z]=tail
      for(let i=0;i<6;i++)poly(knit,[[X,Y+i*.427,Z],[x,y+i*.427,z],[x,y+(i+1)*.427,z],[X,Y+(i+1)*.427,Z]],i%2?cream:woolRed,pattern('textile'),[[0,0],[.25,0],[.25,.29],[0,.29]])
    }
    rod(knit,[x,y,z],[x,y-.42,z],.04,cream)
    tail=[x,y,z]
  }
  const scarf=finish(knit)
  action('递出线头',-.72,1.62,-5.03,'unravel','我装作没看见它伸出来的爪子。','我俩每天都这样玩到困。')
  action('织一条围巾',.86,1.69,-10.56,'scarf','我量过了，刚好够围着它绕一圈。','拆下来，明天再给它织条小鱼。')
  tick((t,a,b,x,z,yaw,pitch)=>{
    const walk=smooth((-z-3)/4.61)
    const watching=smooth((cos(yaw)-.25)/.63)*walk
    k.response.catAwake=watching>.51
    nap.position.y=6.71+.15*sin(t*1.26)+a.value*.83
    nap.rotation.z=-.095+.105*sin(t*.79)+a.value*.18
    nap.rotation.y=.095*x
    awake.position.copy(nap.position)
    awake.rotation.copy(nap.rotation)
    awake.visible=watching>.02
    awake.scale.y=max(.01,watching*(1-.89*smooth((sin(t*1.884)-.861)/.139)))
    toy.rotation.x=-a.value*tau+sin(t)*.139
    toy.position.set(-.806+1.48*a.value,1.38+.128*cos(t*1.91)+1.6*a.pulse,-5.13-7.31*a.value)
    const close=smooth((3.71-hypot(x-toy.position.x,z-toy.position.z))/2.38)
    toy.position.y+=close*1.91
    toy.position.x-=.82*close
    direction.copy(toy.position).sub(fiber.position)
    fiber.scale.y=direction.length()
    fiber.quaternion.setFromUnitVectors(up,direction.normalize())
    loose.forEach((m,i)=>{
      m.position.set((i%2?1:-1)*(2.08+1.74*sin(t*.42+i*2.41)*.54+1.24*a.value),3.61+.49*sin(t*.8+i)+a.value*1.38,-6.82-i*.79)
      m.rotation.z=t*.262+i+tau*a.value
    })
    scarf.visible=b.value>0
    scarf.scale.y=max(.001,b.value*.54)
    scarf.rotation.z=.062*cos(t)
  })
  return world(15,3.12,.09)
}

function postDesign(k){
  return k.tex(128,144,g=>{
    const gradient=g.createLinearGradient(0,0,0,142)
    gradient.addColorStop(0,'#1744a0');gradient.addColorStop(.64,'#86eafa');gradient.addColorStop(1,'#ffc876')
    g.fillStyle=gradient;g.fillRect(0,0,128,144)
    g.fillStyle='#fff3a8';g.beginPath();g.arc(80,53,26,0,tau);g.fill()
    for(let i=0;i<6;i++){
      g.fillStyle=['#7ab89e','#548b88','#3c777f','#1b566a','#13436a','#1d2e67'][i]
      for(let x=0;x<128;x++)g.fillRect(x,81+9*i+13*sin(x*.049+i*3.712),1,81)
    }
    g.font='bold 18px serif';g.fillStyle='#ffedca';g.fillText('80 分',6,21)
    g.font='bold 14px serif';g.fillText('候 鸟 邮 政',6,135)
    g.strokeStyle='#ffffed';g.lineWidth=2
    for(const [x,y,r] of [[41,43,13],[44,60,7],[27,59,6]]){
      g.beginPath();g.moveTo(x-r,y-5);g.lineTo(x,y);g.lineTo(x+r,y-7);g.stroke()
    }
    g.strokeRect(2,2,124,140)
  })
}
export function stamp(k,p,map=postDesign(k)){
  const {box,face,ball}=k
  box(p,0,0,0,1.17,1.41,.063,cream)
  face(p,0,0,.038,1.037,1.28,map)
  for(const s of signs){
    for(let j=0;j<11;j++)ball(p,s*.584,-.646+.129*j,0,.054,.056,.032,cream,5)
    for(let j=0;j<9;j++)ball(p,-.52+.129*j,.706*s,0,.054,.054,.032,cream,5)
  }
}
export function envelope(k,p){
  const {box,rod,poly,at,disc}=k
  box(p,0,0,0,1.32,.83,.04,cream)
  for(const s of signs){
    rod(p,[s*.654,-.413,.022],[0,.031,.022],.013,0xcda978,.013,4)
    for(let j=0;j<11;j++)box(at(p,-.615+j*.123,.378*s,.026,0,0,-.46),0,0,0,.071,.053,.009,j%2?blue:red)
  }
  poly(p,[[-.617,.342,.037],[.617,.342,.037],[0,-.129,.037]],0xffd5ae)
  disc(at(p,0,-.046,.054,0,half),0,0,0,.086,.085,.018,red,9)
}
function lighthouse(k,p){
  const {disc,box,ball,glow}=k
  for(let j=0;j<6;j++)disc(p,0,.47+j*.94,0,1.037-j*.071,1.108-j*.071,.94,j%2?cream:red,14)
  disc(p,0,5.71,0,.95,.63,.339,ink,14)
  disc(p,0,6.359,0,.69,.69,.956,0xffeb97,12)
  for(let i=0;i<8;i++)box(p,.69*cos(i*tau/8),6.36,.69*sin(i*tau/8),.069,1.1,.069,ink)
  disc(p,0,7.22,0,0,.98,.877,red,12)
  glow(p,0,6.35,.69,1.72,butter)
}
export function a08(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,poly,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world,star,label,face}=k
  dome(0x1974d8,0xffe1ac,0x87d4ef,.017,false,[-.16,.49,.088,cream])
  carpet(p,0,-2.4,-6,149,149,pattern('wave',0xb9ffff,0x237fbc),white,17,22)
  mountains(k,[0x458087,0x528f9c,0x54c0ac],11,-6.77)
  const wood=pattern('wood',0xffdfad,0x994e25)
  box(p,0,-.293,-6,5.96,.574,29,cocoa)
  carpet(p,0,0,-6,5.96,29,wood,white,2,5)
  for(const s of signs){
    let prev
    for(let i=0;i<14;i++){
      const z=7.93-i*2.1,x=s*2.851
      disc(p,x,-.87,z,.117,.154,3.71,cocoa,7)
      disc(p,x,.896,z,.128,.133,.149,cream,7)
      const next=[x,.811,z]
      if(i)line(p,[prev,[x,.539,z+1.05],next],.037,0xb77b52)
      prev=next
    }
    for(let i=0;i<8;i++){
      const x=dice(6.8,24)*s,z=dice(-29,10)
      ball(p,x,-2.7,z,4.91,2.75,4.31,0x79be76,10)
      cottage(k,at(p,x,-.1,z,dice(-1,1)),cream,pick([red,blue,teal]))
    }
    for(let i=0;i<5;i++){
      const a=at(p,dice(1.33,2.45)*s,.083,dice(-16,5),dice(-1,1),-half)
      envelope(k,a)
    }
  }
  ball(p,4.88,-2.56,-23.69,5.6,3.31,4.7,0x6fb579,10)
  lighthouse(k,at(p,4.88,.36,-23.69,0,0,0,1.71))
  for(const z of [-8.476,-16.35]){
    for(const s of signs){
      box(p,s*2.79,2.45,z,.146,4.9,.15,cream)
      box(p,s*2.79,5.1,z,.21,.51,.219,red)
    }
    for(let j=0;j<16;j++)box(at(p,-2.87+j*.384,4.72,z,0,0,-.154),0,0,0,.402,.456,.26,j%2?cream:j%4?blue:red)
    box(p,0,4.4,z,2.32,.89,.23,teal)
    face(p,0,4.4,z+.138,2.29,.863,label('候鸟邮政',0x176771,cream,145,56,'AIR MAIL'))
  }
  const design=postDesign(k),a=move(-.77,1.639,-5.03)
  stamp(k,at(a,0,0,0,.173,.07,.145,1.14),design)
  const first=finish(a)
  shade(p,-.76,-5.03,1.86,1.041)
  const mark=move(-.77,1.639,-5.03)
  const b=at(mark,.134,-.132,.048,.173,.07,.145,1.14)
  hoop(b,0,0,.022,.313,.014,ink,22)
  hoop(b,0,0,.025,.384,.021,ink,22)
  for(let j=0;j<4;j++)box(b,.138,.071*j-.13,.027,1.142,.018,.022,ink)
  const inked=finish(mark)
  const boxFrame=at(p,1.55,0,-11.57,-.31)
  disc(boxFrame,0,1,0,.536,.586,1.96,0x187568,16)
  disc(boxFrame,0,2.023,0,.628,.624,.157,0x115167,16)
  ball(boxFrame,0,2.121,0,.54,.183,.54,teal)
  box(boxFrame,0,1.48,.547,.862,.191,.086,gold)
  box(boxFrame,0,1.48,.614,.762,.082,.071,ink)
  face(boxFrame,0,.963,.584,.702,.398,label('POST',0x147656,cream,80,38))
  solid(1.55,-11.57,1.24,1.19);shade(p,1.55,-11.57,1.96,1.88)
  const mail=[]
  for(let j=0;j<19;j++){
    const a=move()
    envelope(k,at(a,0,0,0,0,0,j*.58,dice(.53,1.41)))
    mail.push(finish(a))
  }
  const birds=[]
  for(let j=0;j<19;j++){
    const a=move()
    ball(a,0,0,0,.36,.118,.118,white,6)
    for(const s of signs){
      poly(a,[[.1,0,0],[-.28,-.011,0],[-.23,.13,s*.776],[.07,.224,s*.46]],cream)
      poly(a,[[-.229,.13,s*.776],[-.45,.019,s*.984],[.07,.224,s*.46]],ink)
    }
    rod(a,[.32,.011,0],[.495,.031,0],.067,carrot,.005)
    birds.push(finish(a))
  }
  action('盖上邮戳',-.71,1.735,-4.96,'postmarked','外婆的字我认得，最后一笔总是翘起来。','再盖一次吧，今天的日期很美。')
  action('寄给候鸟',.92,1.65,-11.35,'migration','我一辈子只走一趟，想把你送到她手里。','还好赶上回程的风。')
  tick((t,a,b,x,z,yaw,pitch)=>{
    const close=smooth((3.57-hypot(x+.77,z+5.03))/2.16)
    first.position.y=1.64+.105*cos(1.6*t)+close*1.78
    first.position.x=-.77-close*.94
    first.rotation.y=close*1.018
    inked.position.x=first.position.x
    inked.rotation.y=first.rotation.y
    k.response.flockHeading=Math.round(180/PI*yaw)
    first.rotation.z=.13*sin(t)+a.pulse*.37
    inked.visible=a.value>0;inked.position.y=first.position.y;inked.rotation.z=first.rotation.z
    inked.scale.setScalar(1+a.pulse*.68)
    mail.forEach((m,i)=>{
      const f=t*.31+i*1.78
      m.position.set(3.76*sin(f),3.19+i*.16+.721*cos(f)+a.value*1.58+b.value*2.76,-6.05-i*.797)
      m.rotation.set(.32*cos(f),.44*sin(f),.37*sin(f)+a.value*PI*.79)
    })
    birds.forEach((m,i)=>{
      const f=t*.528+i*1.87-yaw*.57
      m.position.set((8-b.value*4.72)*sin(f),6.37+sin(f*2)-2.47*b.value,-12-i*.583)
      m.position.x+=1.51*b.value*sin(yaw)
      m.position.y+=1.1*pitch
      m.rotation.set(.32*cos(t*6+i),-.361+f,.118*cos(t+i))
      m.scale.setScalar(.73+b.value*.79)
    })
  })
  return world(17,2.53,.074)
}

// Clear shells use their own shared, single-pass material. The curled ribbon,
// directional gleam and lower rim are opaque geometry and remain legible at 1×.
export function marble(k,p,c,glass){
  const {ball,poly,hoop,at}=k
  ball(p,0,0,0,1,1,1,0x95dcff,16,glass)
  hoop(p,0,0,0,.963,.033,0xc3f6ff,22,4)
  for(let i=0;i<13;i++){
    const f=i/13,g=(i+1)/13
    const edge=(x,s)=>[.54*sin((x-.5)*6.12)+s*.24*sin(x*PI),1.734*x-.867,.56*cos((x-.5)*6.12)*s]
    poly(p,[edge(f,-1),edge(f,1),edge(g,1),edge(g,-1)],i<4?cream:c)
    poly(at(p,0,0,0,0,0,.43),[edge(f,-.52),edge(f,.5),edge(g,.5),edge(g,-.52)],i%4?c:butter)
  }
  ball(p,-.416,.479,.722,.179,.102,.085,white,8,undefined,1,1,false)
  ball(p,-.249,.627,.716,.069,.066,.062,white,6,undefined,1,1,false)
  hoop(at(p,0,0,.46,0,0,4.21),0,0,0,.786,.042,0xe9ffff,12,4,1.4)
}
export function a09(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,poly,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world,star,face,label}=k
  dome(0x1b6fc9,0xe2fdff,0x83bed6,.022,false,[.08,.51,.104,cream])
  const tile=pattern('checker',0x8be3e7,0xbff5ec),border=pattern('tile',cream,0x73a5d9)
  const glass=pattern('tile',white,0xd4f7fc);glass.alpha=.25
  carpet(p,0,0,-5,26,33,tile,white,14,17)
  for(let i=-3;i<=3;i++){
    const x=i*3.13
    box(p,x,.006,-5,.194,.01,30,0x326baf)
    for(const z of [-18.64,7.89])box(p,x,.009,z,1.21,.011,.192,0x326baf)
  }
  for(const s of signs){
    box(p,s*9.76,1.12,-5,.51,2.24,33,white,border,2,12)
    box(p,s*10.88,2.07,-5,3.41,.246,33,0xffb1c1)
    for(let i=0;i<12;i++){
      const a=at(p,s*11.18,0,10-i*2.75)
      box(a,0,5.52,0,.339,8.11,.384,cream)
      for(const y of [3.26,6.97,9.14])box(a,0,y,0,.42,.24,2.89,cream)
      if(i%2===0)hoop(at(a,-s*1.981,1.27,0,half),0,0,0,.726,.134,red,18)
    }
    for(let i=0;i<4;i++){
      const z=-16+5.79*i
      disc(p,6.13*s,2.21,z,.128,.22,4.42,cream,8)
      box(p,5.24*s,4.47,z,3.69,.138,1.08,rose)
      box(p,5.24*s,4.58,z,3.71,.066,1.12,cream)
      solid(6.13*s,z,.35,.35)
    }
  }
  for(const z of [-20.34,10.43]){
    box(p,0,1.13,z,22.51,2.29,.53,white,border,9,1)
    box(p,0,2.31,z,22.9,.27,1.13,rose)
    for(let i=-3;i<=3;i++){
      const b=at(p,i*3.13,2.86,z,0)
      box(b,0,0,0,1.25,.92,1.19,white)
      face(b,0,.02,.611,.852,.722,label('0'+(i+4),blue,cream,56,48))
    }
  }
  for(let j=0;j<9;j++){
    const z=10-j*3.99
    hoop(at(p,0,9.05,z),0,0,0,11.21,.13,cream,24,5,PI)
    if(j%2===0)pennants(k,p,[-11.2,7.89,z],[11.2,7.89,z],28,2.64,[blue,cream,rose,butter])
  }
  const pools=move(0,0,0),waves=pattern('wave',0xebffff,0x2bade1);waves.alpha=.74
  carpet(pools,0,0,-6,20.44,32,waves,white,5,7)
  const water=finish(pools)
  const tracks=move(0,7.29,-12.95)
  for(let j=0;j<4;j++){
    const a=at(tracks,0,0,-j*1.22,.28*cos(j),.25*sin(j),j*.69)
    hoop(a,0,0,0,3.56+j*.45,.185,candy[j],40,6)
    hoop(a,0,0,0,3.83+j*.45,.052,cream,40,5)
  }
  const rack=finish(tracks)
  const hero=move(.781,1.47,-5.1)
  marble(k,at(hero,0,0,0,0,0,0,.807),red,glass)
  const bead=finish(hero)
  shade(p,.86,-5.16,2.17,1.63,.028)
  const lever=at(p,-1.46,0,-10.937,.26)
  row(k,lever)
  solid(-1.46,-10.94,1.18,.93)
  const beads=[]
  for(let i=0;i<19;i++){
    const a=move()
    marble(k,at(a,0,0,0,0,0,0,dice(.327,.864)),pick(candy),glass)
    beads.push(finish(a))
  }
  function row(k,a){
    box(a,0,.72,0,1.178,1.44,.917,red)
    box(a,0,1.49,0,1.32,.11,1.08,cream)
    face(a,0,.948,.469,.959,.41,label('1.50 M',blue,cream))
    disc(a,0,1.64,0,.266,.276,.189,blue,12)
    hoop(at(a,0,1.71,0,0,half),0,0,0,.294,.052,cream)
  }
  action('松开弹珠',.73,1.64,-5.02,'rolling','你赢走我的那天，口袋里正好有一小片海。','再来一局，输的人要请客。')
  action('按下涨潮键',-.901,1.71,-10.77,'highTide','别担心，我把你的那双凉鞋托起来了。','退潮的时候，记得带我回家。')
  const ripple=move()
  for(let j=0;j<4;j++)hoop(at(ripple,0,0,0,0,half),0,0,0,.67+j*.27,.016,0xbdfaff,24,4)
  const rings=finish(ripple)
  tick((t,a,b,x,z,yaw,pitch)=>{
    const reach=smooth((3.62-hypot(x-.78,z+5.1))/2.12)
    const tilt=sin(yaw)*.72+x*.122
    bead.position.set(.78+1.41*reach+a.value*(1.45+tilt),1.476+.113*sin(t)+a.pulse*1.25,-5.1-8.18*a.value)
    k.response.tilt=Math.round(tilt*10)/10
    bead.rotation.z=-a.value*tau*2+sin(t)*.41
    rack.rotation.y=.14*sin(t*.57)+a.value*PI
    rack.rotation.z=t*.19+tilt*.792
    water.position.y=-.089+b.value*1.21+.049*sin(t*1.6)
    rings.visible=b.value>.1
    rings.position.set(x,water.position.y+.033,z)
    rings.scale.setScalar(1.15+.25*sin(t*3.51))
    waves.offset.y=t*.047
    beads.forEach((m,i)=>{
      const f=t*.33+i*tau/19+a.value*2.81+tilt,r=3.54+(i%4)*.45
      m.position.set(cos(f)*r,7.29+r*sin(f)*(1-b.value)+b.value*(-5.54+.49*sin(f*4)),-12.93-1.21*(i%4)+a.value*4.41*cos(f))
      const buoyancy=smooth((3.32-hypot(m.position.x-x,m.position.z-z))/2.03)
      m.position.y+=buoyancy*1.85
      m.rotation.z=-t*.33+i*1.7-a.value*PI
    })
  })
  return world(16,8.86,.109)
}
