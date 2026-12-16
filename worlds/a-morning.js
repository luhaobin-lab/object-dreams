import { PI,half,tau,sin,cos,hypot,max,min,abs,signs,white,butter,red,blue,teal,cream,ink,carrot,gold,cocoa,pine,mint,rose,skyBlue,candy,smooth,sat } from './a-workshop.js'
import { mountains,cloud,flowers,pennants,cottage } from './a-country.js'

function toast(k,p,pat=false){
  const {box,at,disc,ball,pattern}=k
  for(const [z,w,c] of [[0,1,0xb55e25],[.044,.86,0xffdfa0]]){
    box(p,0,-.106,z,w,w*.97,.179,c,pattern('orange',white,0xbb804c))
    disc(at(p,0,.275,z,0,half),0,0,0,w*.556,w*.556,.177,c,14)
  }
  if(pat)box(at(p,.044,.129,.172,0,0,.26),0,0,0,.334,.23,.079,butter)
}
export function toaster(k,p){
  const {box,disc,at,face,label,ball}=k
  const chrome=0xb9c6d2,cherry=0xe73829
  box(p,0,-.428,0,1.57,.11,.954,0x392e36)
  box(p,0,-.07,0,1.51,.692,.916,cherry)
  for(const s of signs){
    disc(at(p,s*.547,.257,0,0,half),0,0,0,.212,.212,.906,cherry,12)
    box(p,0,.459,.21*s,1.128,.029,.291,chrome)
    box(p,0,.479,.21*s,1.004,.024,.199,ink)
    box(p,0,.491,.21*s,1.002,.011,.042,carrot)
  }
  box(p,0,.358,0,1.09,.194,.914,cherry)
  box(p,0,-.318,.461,1.5,.029,.024,chrome)
  box(p,.762,-.03,0,.028,.48,.114,ink)
  box(p,.833,.109,0,.185,.047,.064,chrome)
  ball(p,.938,.108,0,.115,.081,.124,ink,7)
  disc(at(p,.46,-.126,.485,0,half),0,0,0,.116,.128,.068,chrome,12)
  box(at(p,.466,-.13,.53,0,0,.29),0,0,0,.037,.149,.021,ink)
  face(p,-.167,.063,.47,.742,.252,label('Rise & Shine',cherry,cream,146,42))
  for(let i=0;i<4;i++)box(p,-.526,.22+i*.03,.463,.267,.014,.02,cream)
}
function milk(k,p){
  const {box,poly,face,label,at}=k
  box(p,0,1.49,0,1.92,3,1.92,cream)
  box(p,0,.43,0,1.941,.88,1.941,0x2b99cf)
  for(const s of signs){
    const a=at(p,0,0,0,s>0?0:PI)
    poly(a,[[-.96,2.99,.96],[.96,2.99,.96],[.96,3.92,0],[-.96,3.92,0]],0x4fa3dd)
    poly(a,[[.96,2.99,.96],[.96,2.99,-.96],[.96,3.92,0]],cream)
    face(a,0,1.981,.969,1.74,1.76,label('MILK',0x2c91cf,cream,102,98,'F R E S H'))
  }
  box(p,0,4,0,1.91,.19,.08,cream)
}
function egg(k,p){
  const {ball}=k
  for(let i=0;i<6;i++)ball(p,cos(i*tau/6)*.449,sin(i*tau/6)*.316,0,.53,.517,.089,cream,8)
  ball(p,0,0,.09,.438,.42,.316,0xffad1c,12)
  ball(p,-.155,.217,.332,.117,.061,.035,cream,7)
}
export function a04(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,poly,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world}=k
  const sky=dome(0xf1825b,0xffdead,0xffd8b7,.021,false,null)
  carpet(p,0,0,-7,31,40,pattern('gingham',cream,0xfa4946),white,5,7)
  for(const s of signs){
    for(let i=0;i<14;i++){
      const x=s*dice(7,14),z=dice(-29,10),r=dice(.89,2.21)
      const a=at(p,x,0,z,dice(-.83,.83),0,0,r)
      if(i%2===0)milk(k,a)
      else{
        disc(a,0,1.04,0,1.08,1.06,2.08,0xcb3231,14)
        disc(a,0,1.04,0,1.1,1.08,1.1,cream,14)
        disc(a,0,2.22,0,1.14,1.14,.28,red,14,pattern('gingham',red,cream))
        k.face(a,0,1.01,1.107,1.25,.68,k.label('JAM',cream,red,96,56))
      }
      shade(p,x,z,r*4.5,r*3)
    }
    for(let i=0;i<5;i++){
      const z=3.12-i*4.36,x=s*dice(3.76,4.98),a=at(p,x,.03,z,dice(-1,1))
      shade(p,x,z,5,4)
      disc(a,0,.131,0,1.92,1.38,.247,white,20)
      hoop(at(a,0,.27,0,0,half),0,0,0,1.78,.044,blue,24)
      for(let j=0;j<3;j++)toast(k,at(a,.08*j,.387+j*.21,.05*j,j*.39,-half,0,1.63),j===2)
      solid(x,z,3.68,3.62)
    }
    for(let i=0;i<20;i++){
      const x=s*dice(.79,2.12),z=dice(-16,6)
      ball(p,x,.064,z,.083,.074,.093,dice(0,1)>.5?0xc7252d:0x603573,6)
      shade(p,x,z,.26,.27)
    }
  }
  const stand=at(p,-1.62,.023,-5.55,.32)
  disc(stand,0,.49,0,.646,.86,.98,cream,16)
  disc(stand,0,.921,0,.848,.82,.119,teal,16)
  shade(p,-1.62,-5.55,2.9,2.45)
  solid(-1.62,-5.55,1.616,1.47)
  const oven=move(-1.044,1.48,-5.55)
  toaster(k,at(oven,0,0,0,.56,0,0,1.07))
  const appliance=finish(oven)
  const bread=move(-1.04,2.03,-5.55)
  toast(k,at(bread,0,-.17,0,.49,0,0,.77))
  const slice=finish(bread)
  const dish=at(p,1.56,0,-10.18,-.22)
  disc(dish,0,.58,0,.33,.42,1.16,white,12)
  disc(dish,0,1.17,0,.743,.311,.267,cream,12)
  box(dish,0,1.52,0,1.02,.437,.67,butter)
  for(let i=0;i<4;i++)box(dish,.107+i*.114,1.735,0,.027,.017,.66,gold)
  box(at(dish,.235,2,0,0,0,-.36),0,0,0,.167,.877,.076,white)
  box(at(dish,.449,2.539,0,0,0,-.36),0,0,0,.168,.533,.116,teal)
  shade(p,1.56,-10.18,1.65,1.46);solid(1.56,-10.18,1.31,1.32)
  const halo=move(0,5,-17.4)
  egg(k,at(halo,0,0,0,0,0,0,4.19))
  for(let j=0;j<20;j++)box(at(halo,0,0,0,0,0,tau*j/20),0,4.76,0,.19,1.07,.16,butter)
  glow(halo,0,0,1.71,3.18,0xffd54b)
  const sunrise=finish(halo)
  const skyToast=[]
  for(let i=0;i<14;i++){
    const a=move()
    toast(k,at(a,0,0,0,0,0,0,dice(.47,1.21)),i%2===0)
    skyToast.push(finish(a))
  }
  const pats=move()
  for(let i=0;i<77;i++)box(at(pats,dice(-4,4),dice(0,11),dice(-22,-6),rand(),rand(),rand()),0,0,0,.463,.163,.371,butter)
  const flakes=finish(pats)
  action('弹出太阳',-.88,1.84,-5.34,'sunnySideUp','我给你留的那一片，烤出了一个荷包蛋。','再烤一次就会有焦糖味。')
  action('抹上黄油',.79,1.77,-10.14,'buttered','悄悄告诉你，朝霞是融化的黄油。','我把甜味留给明天早上。')
  tick((t,a,b,x,z,yaw,pitch)=>{
    const near=smooth((4.12-hypot(z+5.55,x+1.044))/2.93)
    const dawn=smooth((-z-1.27)/9.74)
    k.response.sunrise=Math.round(dawn*100)
    appliance.position.x=-1.044-.775*near
    slice.position.set(appliance.position.x+a.value*1.81,2.08+a.value*2.99+.23*a.pulse+sin(t*1.7)*.079,-5.55-a.value*3)
    slice.rotation.z=.43*a.value+sin(t)*.084
    sunrise.position.y=6.27+.27*cos(t*.6)+a.value*1.23+3.84*dawn
    sunrise.rotation.z=.083*sin(t)+a.value*1.32
    sky.material.color.setRGB(1+b.value*.32,1+.59*b.value,1-.31*b.value)
    skyToast.forEach((m,i)=>{
      m.position.set(3.3*sin(t*.4+i*1.78),3.49+sin(t*.71+i*2.3)+i*.14+a.value*(1.15+sin(t+i))+near*max(0,1-i*.12)*1.44, -7-i*.83)
      m.rotation.set(.439*cos(t+i),sin(t+i*.67),.6*sin(t+i*3.8)+a.value*2.91)
    })
    flakes.visible=b.value>0
    flakes.position.y=(1-b.value)*7-((t*1.97)%5)
    flakes.rotation.y=sin(.42*t)*.07
  })
  return world(15,5.73,.085)
}

const garnet=0x892449,velvet=0x3e234b,brass=0xffc968
function pony(k,p,c){
  const {ball,disc,rod,box,at,poly}=k
  ball(p,0,.79,0,.477,.227,.197,c)
  rod(p,[.267,.82,0],[.457,1.254,0],.21,c,.108)
  ball(p,.536,1.271,0,.262,.127,.143,c)
  ball(p,.344,1.139,0,.103,.246,.149,brass,7)
  ball(p,0,.917,0,.24,.115,.219,red,7)
  for(const s of signs){
    ball(p,.555,1.308,.117*s,.038,.042,.029,ink,6)
    disc(p,.447,1.423,.086*s,0,.046,.153,c,5)
    for(const d of signs){
      const end=[.48*s,.144+.168*s*d,.111*d]
      rod(p,[.211*s,.779,.094*d],[.42*s,.472,.11*d],.077,c,.045)
      rod(p,[.42*s,.472,.11*d],end,.047,c,.029)
      ball(p,...end,.065,.049,.049,gold,5)
    }
  }
  rod(p,[-.351,.839,0],[-.671,.361,0],.084,gold,.12)
}
export function musicBox(k,p){
  const {disc,ball,rod,hoop,star,at,box}=k
  for(const [y,r,h,c] of [[.06,.68,.12,brass],[.221,.62,.26,garnet],[.359,.676,.08,brass],[.416,.606,.069,cream]])disc(p,0,y,0,r,r,h,c,16)
  for(let j=0;j<12;j++)star(at(p,0,.226,0,tau*j/12),0,0,.62,.095,brass)
  for(const s of signs)hoop(p,.893,.212+s*.076,0,.086,.023,brass,10)
  rod(p,[.586,.211,0],[.866,.211,0],.023,brass)
  const mirror=at(p,0,.43,-.558,0,-.21)
  disc(at(mirror,0,.624,0,0,half),0,0,0,.642,.64,.074,garnet,20)
  disc(at(mirror,0,.624,.049,0,half),0,0,0,.586,.575,.034,0x7eb0cc,20)
  hoop(mirror,0,.624,.076,.601,.037,brass,20)
  star(mirror,-.27,1.01,.083,.089,cream,4)
  star(mirror,.32,.955,.083,.058,cream,4)
}
export function a05(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,poly,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world,star}=k
  dome(0x130e4d,0x9d5f9c,0x63376e,.021,true,null,.4)
  const floor=pattern('velvet',velvet,0xd57462),satin=pattern('textile',garnet,0xbe5741)
  disc(p,0,-.14,-6,16,16,.26,velvet,48)
  carpet(p,0,0,-6,28,28,floor,white,6,6)
  carpet(p,0,.015,-6,3.19,26,satin,white,1,8)
  for(const s of signs)for(const x of [1.42,1.54])box(p,x*s,.023,-6,.044,.01,25,brass)
  const stage=at(p,0,0,-5)
  for(const y of [.2,.47,6.21,6.53,7.66,7.97])hoop(at(stage,0,y,0,0,half),0,0,0,11.82,.126,y===.47||y===6.53||y===7.97?brass:garnet,44)
  for(let i=0;i<24;i++){
    const a=at(stage,0,0,0,i*tau/24)
    disc(a,0,4,-11.85,.21,.33,8,0xab667d,9)
    for(const y of [.37,6.1,7.84])disc(a,0,y,-11.85,.39,.41,.286,brass,9)
    for(let j=0;j<8;j++)box(a,-1.52+j*.392,7.12,-11.73,.065,1.52,.076,brass)
    hoop(a,1.534,4.72,-11.6,1.41,.076,brass,16,5,PI)
    for(let j=0;j<5;j++)ball(a,1.562+cos(j*PI/4)*1.39,4.72+sin(j*PI/4)*1.39,-11.453,.117,.117,.117,cream,6)
    star(a,1.566,5.21,-11.49,.36,butter)
  }
  // The occupied ring stays outside the visitor's circle.
  const wheel=move(0,0,-5.39)
  for(let j=0;j<12;j++){
    const a=at(wheel,0,0,0,j*tau/12)
    const z=-10.67
    disc(a,0,3.53,z,.061,.061,6.48,brass,8)
    pony(k,at(a,0,1.58+.67*sin(j*4),z,0,0,.095,1.72),j%2?cream:0xfcbabf)
    const b=at(wheel,0,0,0,j*tau/12+PI/12)
    const y=6.62,r=10.63,u=sin(PI/12)*r,v=-cos(PI/12)*r
    poly(b,[[-u,y,v],[u,y,v],[.19,11.41,-.78],[-.19,11.41,-.78]],j%2?0xe2b287:0xb23157)
    for(let i=0;i<8;i++)ball(b,-u+i*2*u/8,y-.116,v,.128,.128,.128,0xffedac,6)
    line(b,[[u,y,v],[.19,11.41,-.78]],.06,brass)
    for(let i=0;i<4;i++){
      const c=at(b,-u+.69+i*1.361,y,v)
      poly(c,[[-.674,0,0],[.674,0,0],[0,-.817,0]],j%2?garnet:brass)
    }
  }
  for(let j=0;j<2;j++){
    const ring=at(wheel,0,6.34+j*1.28,0,0,half)
    hoop(ring,0,0,0,8.7-j*2.1,.058,brass,48,4)
    for(let i=0;i<42;i++){
      const a=at(wheel,0,6.34+j*1.28,0,i*tau/42),z=-8.7+j*2.1
      const h=.2+.34*(i%3)
      rod(a,[0,0,z],[0,-h,z],.008,brass)
      ball(a,0,-h,z,.133,.173,.133,cream,7)
    }
  }
  const carousel=finish(wheel)
  const pendant=move(0,5.19,-8.74)
  rod(pendant,[0,1.47,0],[0,4.1,0],.031,brass)
  hoop(pendant,0,0,0,1.46,.068,brass,32)
  hoop(pendant,0,0,0,1.25,.032,cream,32)
  for(let j=0;j<32;j++)ball(pendant,1.37*cos(tau*j/32),1.37*sin(tau*j/32),.01,.078,.078,.076,j%2?cream:gold,7)
  star(pendant,0,0,.12,1.064,brass)
  glow(pendant,0,0,.31,1.23,butter)
  const charm=finish(pendant)
  for(const [x,z] of [[-1.32,-5.16],[1.31,-10.74]]){
    disc(p,x,.51,z,.39,.56,1,velvet,14)
    disc(p,x,1.027,z,.68,.39,.163,brass,16)
    disc(p,x,.063,z,.593,.626,.126,brass,16)
    solid(x,z,1.12,1.18);shade(p,x,z,1.79,1.72,.033)
  }
  musicBox(k,at(p,-1.314,1.102,-5.16,.32,0,0,.993))
  const toy=move(-1.12,1.564,-5.094)
  pony(k,at(toy,0,0,0,0,0,0,.598),cream)
  const horse=finish(toy)
  const orb=move(1.31,1.876,-10.74)
  star(orb,0,0,0,.667,butter);glow(orb,0,0,.21,1.43,butter)
  const wish=finish(orb)
  for(let i=0;i<3;i++){
    const b=at(p,0,4.04+i*.59,-12.7-i*.97)
    for(const s of signs)line(b,[[s*3,3,0],[s*2.61,1,0],[s*1.28,.37,0],[0,0,0]],.018,brass)
    for(let j=0;j<7;j++){
      const x=j*.81-2.43,y=.38*abs(x)+.325*sin(j)
      star(b,x,y,0,.153+rand()*.126,i===1?rose:brass,4)
    }
  }
  const falling=[]
  for(let n=0;n<3;n++){
    const a=move()
    for(let i=0;i<80;i++)star(at(a,dice(-4,4),dice(0,12),dice(-16,3),rand()*.59,0,rand()),0,0,0,dice(.052,.18),pick([butter,cream,rose]),i%2?4:5)
    falling.push(finish(a))
  }
  action('拧动发条',-.77,1.51,-5,'wound','最后一圈我总舍不得拧完。','慢一点，别惊醒了看台上的玩偶。')
  action('点一场星雨',.85,1.9,-10.59,'encore','你看，星星也跟着我数拍子。','盖上盖子以后，我还会为你再转一圈。')
  tick((t,a,b,x,z,yaw,pitch)=>{
    const winding=-z*.28+x*.11
    k.response.windTurns=Math.round(winding/tau*100)/100
    horse.rotation.y=.31*sin(t)+winding+a.value*(a.age*2.75);horse.position.y=1.54+.085*sin(t*3)+a.value*.55
    carousel.rotation.y=t*.043+winding*.34+a.value*(1.5+.321*a.age)+.21*sin(t*1.58)*a.value
    charm.rotation.z=.18*sin(t)+a.value*tau
    charm.rotation.y=.38*cos(t*.71)+b.value*.28
    wish.rotation.z=t*.48+b.value*2+winding
    falling.forEach((m,i)=>{
      m.visible=b.value>0;m.position.y=(1-b.value)*6-((t*2+i*2)%6)
      m.rotation.y=.089*sin(t+i)
    })
  })
  return world(14,5.2,.118,1.83)
}

export function pencil(k,p,c=butter){
  const {disc,box,at}=k
  disc(p,0,.11,0,.171,.171,2.14,c,6)
  disc(p,0,1.233,0,.178,.178,.155,0xcbb493,10)
  for(const y of [1.18,1.259])disc(p,0,y,0,.181,.181,.023,0x90848c,10)
  disc(p,0,1.382,0,.156,.168,.148,rose,10)
  disc(p,0,-1.101,0,.171,.052,.314,0xffdeaf,6)
  disc(p,0,-1.324,0,.052,0,.146,c===butter?ink:c,6)
  box(p,-.072,.356,.13,.017,1.47,.025,cream)
  for(let i=0;i<4;i++)box(p,.026,.54+i*.09,.161,.058,.038,.018,cream)
}
function doodle(k,p,c){
  const {box,poly,rod,line,at}=k
  box(p,0,.75,0,1.96,1.5,1.6,cream)
  for(const s of signs){
    const a=at(p,0,0,0,s>0?0:PI)
    poly(a,[[-.98,1.49,.8],[.98,1.49,.8],[0,2.5,.8]],cream)
    box(at(a,-.602,1.95,0,0,0,.8),0,0,0,1.71,.11,1.89,c)
    line(a,[[-1,0,.827],[-.98,1.46,.827],[0,2.557,.971],[1.15,1.36,.97]],.031,ink)
    for(const d of signs){
      const b=at(a,d*.473,.743,.815)
      box(b,0,0,0,.503,.62,.036,skyBlue)
      line(b,[[-.236,-.31,.027],[-.273,.34,.027],[.267,.316,.027],[.235,-.31,.027],[-.276,-.324,.027]],.023,ink)
      box(b,0,0,.036,.035,.644,.038,ink)
      box(b,0,0,.036,.512,.031,.038,ink)
    }
  }
}
export function a06(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,poly,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world,star}=k
  dome(0x489fe1,0xffffe6,0xe4effc,.024,false,[.13,.522,.091,0xffed8a],.37)
  const paper=pattern('paper',0xfffbe7,0x87c9e9)
  box(p,0,-.39,-6,18,.78,30,cream)
  carpet(p,0,.01,-6,18,30,paper,white,11,18)
  box(p,-2.04,.022,-6,.039,.014,30,red)
  box(p,-2.21,.021,-6,.019,.014,30,red)
  for(let j=0;j<29;j++){
    const z=8-j
    hoop(at(p,-8.55,.12,z,.142),0,0,0,.966,.073,ink)
    disc(p,-7.59,.018,z,.16,.16,.014,ink,10)
  }
  for(const s of signs){
    for(let j=0;j<25;j++){
      const a=at(p,s*dice(11,34),-1,dice(-32,18),0,0,dice(-.5,.5),dice(2.75,7.6))
      pencil(k,a,pick(candy))
    }
    for(let j=0;j<11;j++){
      const color=pick(candy)
      const a=at(p,s*dice(1.96,6.7),.029,dice(-21,6),dice(-1.3,1.3),0,0,dice(.53,1.22))
      for(let i=0;i<8;i++)box(at(a,0,.001*i,.143*i,.075*sin(i)),0,0,0,dice(1.03,1.68),.002,.081,color)
    }
  }
  for(let i=0;i<6;i++){
    const z=3-i*3.8
    const b=at(p,0,0,z)
    line(b,[[-2,5.41,0],[-1,4.62,0],[0,4.32,0],[1,4.62,0],[2,5.41,0]],.022,ink)
    for(let j=0;j<5;j++)star(b,-1.74+j*.84,4.15+.38*abs(j-2),0,.24,candy[(i+j)%8])
  }
  for(let i=0;i<12;i++)cloud(k,at(p,dice(-23,23),dice(6.2,14),dice(-31,-9),0,0,0,dice(1.71,3)))
  for(let i=0;i<9;i++){
    const x=-8+i*2.13,y=2.3+1.73*cos(i*.592)
    const a=at(p,x,y,-25,0,0,(i-4)*.088,3.14)
    pencil(k,a,candy[i%8])
  }
  const actor=move(.78,1.63,-5.22)
  pencil(k,at(actor,0,0,0,.03,.188,-.23,1.1))
  const hero=finish(actor)
  shade(p,.77,-5.18,1.45,.56,.04)
  const sharp=at(p,-1.44,.88,-11.86,.31)
  box(sharp,0,0,0,1.073,1.69,1.26,teal)
  box(sharp,0,-.396,.016,1.09,.64,1.28,0x38679b)
  disc(at(sharp,0,.37,.66,0,half),0,0,0,.289,.291,.14,cream,16)
  disc(at(sharp,0,.37,.748,0,half),0,0,0,.147,.156,.059,ink,12)
  k.face(sharp,0,-.31,.662,.89,.337,k.label('2B',0x236188,cream,72,36))
  shade(p,-1.44,-11.86,1.89,1.81,.044);solid(-1.44,-11.86,1.17,1.22)
  const pens=[],town=[]
  for(const s of signs){
    for(let i=0;i<11;i++){
      const m=move(s*(4.96+1.29*sin(i*2)),0,4-2.09*i)
      const size=dice(1.47,3.24)
      pencil(k,at(m,0,1.39*size,0,0,0,0,size),candy[i%8])
      pens.push([finish(m),s,i])
    }
    for(let i=0;i<8;i++){
      const x=s*(3.75+1.36*sin(i*3.7)),z=3-i*2.79
      const a=move(x,.08,z)
      doodle(k,at(a,0,0,0,dice(-.37,.37),0,0,dice(.75,1.48)),pick([red,blue,carrot,pine]))
      town.push(finish(a))
    }
  }
  for(let i=0;i<3;i++){
    const a=move(-3.76+i*3.93,.05,-19.84)
    doodle(k,at(a,0,0,0,0,0,0,1.94),candy[i])
    town.push(finish(a))
  }
  action('扶起彩铅',.74,1.63,-5.06,'pencilsUpright','我最喜欢的颜色，是你画云时留的白。','躺着也能画一条回家的路。')
  action('画出小镇',-.83,1.42,-11.71,'townDrawn','你家窗户上的那一笔，是我最后一点蓝。','擦掉以后，纸上还有浅浅的印子。',4.96)
  // Each new step draws a short pencil mark on the page; walking backwards
  // erases the strip again. No play history is needed to replay a shared pose.
  const marks=[]
  for(let i=0;i<12;i++){
    const m=move(.217*sin(i*.85),.049,-.26-i*1.237)
    for(let j=0;j<4;j++)box(at(m,(j-1.5)*.045,0,0,.039*sin(j)),0,0,0,.051,.005,1.19,candy[i%8])
    marks.push(finish(m))
  }
  tick((t,a,b,x,z,yaw,pitch)=>{
    const near=smooth((3.34-hypot(x-.78,z+5.22))/1.95)
    hero.position.x=.78+near*1.09
    hero.rotation.z=a.value*.23+.073*sin(t*1.9)
    k.response.drawn=Math.round(sat(-z/15)*100)
    marks.forEach((m,i)=>{m.visible=-z+3>1.237*i;m.scale.z=max(.001,smooth((-z+3-i*1.237)/1.21))})
    hero.position.y=1.63+.073*sin(t*2)+a.pulse*.45
    pens.forEach(([m,s,i])=>{
      m.rotation.z=-s*((1-a.value)*(1.16-.72*smooth((4-abs(z-m.position.z))/2.5))+.13*cos(t+i))
      m.rotation.x=.21*sin(t*.58+i)
    })
    town.forEach((m,i)=>{m.scale.y=.028+.972*smooth(b.value*1.38-.33*(i%4)/3)})
  })
  return world(17,2.02,.088)
}
