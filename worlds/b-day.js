import {PI,H,tau,sin,cos,abs,max,min,sqrt,floor,pow,atan2,exp,clip,smooth,rem,V,I,at,tint,mix,rgb,sides,ink,ivory,brass,white} from './b-kit.js'

export function cassette(k){
  const {sky,hills,glow,r,grid,box,card,floorAt,disc,ring,can,shadow,sign,moving,flock,quad,tick,touch,counts,done,block}=k
  sky(0x472585,0xffad89,.024,false,.26)
  hills(1,0x69417a,43,22);hills(-2,0x422961,31,11)
  const pink=0xff4574,blue=0x73eceb,caseC=0x383344
  floorAt(I,0,-.01,-6,72,70,0x725a92,grid(0xe3a2a1,0xe3a2a1,4),15,15)
  floorAt(I,0,0,-7,3.8,35,0x604454,grid(0xcbbcad,0xe5c1c2,2),2,18)
  const label=sign('SIDE A','#462551','#ffce73','S T E R E O   /   90')
  function tape(m){
    box(m,0,0,0,5,3,.58,caseC)
    box(m,0,.19,.294,4.71,2.13,.036,ivory)
    for(let i=0;i<4;i++)box(m,0,-.73+.109*i,.321,4.71,.11,.015,[0xb22461,pink,0xff7441,brass][i])
    card(m,0,.94,.33,1.62,.55,white,label)
    box(m,0,.16,.326,3.55,.84,.024,ink)
    box(m,0,.16,.34,1.59,.55,.025,0x715763)
    for(let i=-3;i<=3;i++)box(m,i*.15,.36,.36,.022,.09,.02,ivory)
    for(const s of sides){
      disc(m,s*1.13,.16,.354,.55,ink)
      ring(m,s*1.13,.16,.36,.365,.08,ivory)
      for(const y of [-1.32,1.34])disc(m,s*2.34,y,.339,.062,ivory,7)
      disc(m,s*1.66,-1.14,.31,.12,ink)
    }
    box(m,0,-1.224,.32,2.78,.48,.24,0x585666)
    box(m,0,-1.39,.45,1.06,.14,.04,ink)
  }
  const giant=moving(tape),reels=sides.map(s=>moving(m=>{
    for(let j=0;j<6;j++)box(at(m,0,0,0,tau*j/6),.256,0,0,.13,.107,.08,ivory)
    ring(m,0,0,0,.16,.025,pink,10)
  },0,giant))
  glow(0,7,-12,16,pink,.38)
  const small=moving(tape)
  small.position.set(-.74,1.37,-3.8);small.scale.setScalar(.217);k.drift(small,-1,-3.8)
  const deck=moving(m=>{
    box(m,0,.479,0,.974,.941,.619,0x27354e)
    box(m,0,.942,0,1.138,.081,.711,caseC)
    for(let i=0;i<5;i++)box(m,(i-2)*.189,.949,.296,.16,.123,.253,i===1?pink:ivory)
    box(m,0,.63,.324,.817,.154,.083,ink)
    for(let i=0;i<12;i++)box(m,(i-5.5)*.062,.631,.37,.044,.06,.014,i<7?blue:pink)
    for(let i=0;i<5;i++)box(m,0,.18+i*.061,.326,.86,.031,.045,caseC)
  })
  deck.position.set(-.864,0,-3.812);k.drift(deck,-1,-3.8)
  shadow(I,-.98,-3.7,1.7,.6)
  for(const s of sides){
    for(let i=0;i<5;i++){
      const m=at(I,s*(3+i*.41),0,1-i*4.8,0,-s*.46)
      shadow(m,0,0,3,2)
      box(m,0,1.74,0,2.23,3.49,1.22,caseC)
      for(const [y,h] of [[1,.82],[2.66,.51]]){
        disc(m,0,y,.62,h,ink);ring(m,0,y,.677,h,.057,ivory)
        disc(m,0,y,.64,h*.84,0x4a3453);disc(m,0,y,.65,h*.53,ink);disc(m,0,y,.66,h*.29,brass)
      }
    }
    for(const dx of [1.7,1.78])box(I,s*dx,.012,-7,.035,.018,31,dx===1.7?brass:pink)
    // Two untwisted strips of magnetic tape spill from the cassette.
    for(let j=0;j<3;j++) {
      const point=(u,w)=>{
        const f=tau*u
        return [s*(4.85+2*j+2.5*sin(f*2+j)+1.4*cos(f*4)),5.8+j+sin(f*2.3+j)*2+cos(f*6+j)*.82+w*cos(f*5),-16+25*u+w*sin(f*5)]
      }
      for(let i=0;i<128;i++)quad(I,point(i/128,0),point((i+1)/128,0),point((i+1)/128,.47),point(i/128,.47),tint(0x381f3e,.45+1.6*cos(i*.12)**4))
    }
  }
  const bars=flock(108,m=>{
    for(let j=0;j<11;j++)box(m,0,j*.24+.13,0,.18,.208,.14,j<6?blue:j<9?brass:pink)
  },(o,i,t,a,b,x,listener)=>{
    const s=i%2?1:-1,z=5-(i>>1)*.45,p=z*.64+t*1.6-12*min(6,a)-listener*1.7
    const echo=exp(-((z-listener+3.52)**2)*.83)
    o.position.set(s*1.93,0,z)
    o.scale.y=(.16+.27*(1+sin(p)*cos(z*.92)))*(1+echo*.67+.95*clip(1-a/6)+2*clip(1-b/6))
  })
  const play=moving(m=>{
    box(m,0,0,0,.73,.57,.42,0xf5a445)
    quad(m,[-.13,-.18,.221],[.18,0,.221],[-.13,.18,.221],[-.13,.18,.221],ink)
  })
  play.position.set(.77,1.36,-10.9);k.drift(play,1,-10.9)
  tick((t,a,b,x,z)=>{
    const phase=t*1.6-12*min(6,a)-z*1.7
    k.readings.tapeFrame=floor(rem(phase*13,2160))
    giant.position.set(0,5.57+.23*sin(t)+sin(min(a,1)*PI),-11)
    giant.rotation.z=.115*sin(t*.79)+smooth(b)*tau
    giant.scale.setScalar(1.26+.2*exp(-b*.4)*sin(b*8))
    small.rotation.set(.09,-.24,.13*sin(t)+smooth(a)*tau)
    play.rotation.y=.28+tau*smooth(b)
    reels.forEach((o,i)=>{o.position.set(1.13*sides[i],.16,.4);o.rotation.z=phase})
    bars.position.y=.04
  })
  touch([-.66,1.68,-3.54],'倒带','再倒一点，就能听见妈妈按下录音键。','rewinds')
  touch([.75,1.58,-10.72],'播放','原来她的笑声有这么高。','plays')
  return done(1.68,17,.114)
}

export function skate(k){
  const {scene,r,grid,sky,box,rod,disc,ring,floorAt,shadow,sign,card,ball,flock,moving,quad,glow,tick,touch,done}=k
  sky(0x251a76,0x8055a5,.029,true,.13)
  const hot=0xff3b84,cyan=0x51ebff,lav=0x603ea1,cols=[hot,0xff8754,0xffde55,0x55e4c2,cyan,0x8674ff]
  floorAt(I,0,0,-6,27,36,white,grid(0xffbfda,0x7968bb,4),6,8)
  for(const s of sides){
    box(I,13.4*s,4,-6,.3,12,36,0x3e2858)
    for(let i=0;i<5;i++)box(I,13.19*s,i*.37+1,-6,.2,.16,36,cols[i])
    for(let i=0;i<8;i++){
      const z=7-i*4.1
      box(I,8*s,4.3,z,.27,8.6,.32,0x4e3674)
      box(I,0,8.65,z,16,.47,.38,0x463058)
      for(const dx of [0,2.7])box(I,s*(5.2+dx),8.39,z,.18,.09,2.77,ivory)
    }
    for(let j=0;j<3;j++)box(I,s*(1.48+j*.15),.011,-6,.11,.012,36,cols[j+2])
  }
  // Each lane follows a rising corkscrew built from individual lacquered planks.
  const course=(a,w)=>[sin(a)*(4.86+w),3.72-cos(a)*(4.86+w),-13+a*1.34+w*.65]
  for(let i=-4;i<110;i++)for(let j=0;j<6;j++){
    const a=i*.055,b=(i+1)*.055,w=j*.155-.86
    quad(I,course(a,w),course(b,w),course(b,w+.15),course(a,w+.15),cols[j])
  }
  const logo=sign('ROLL','#ffefee','#e92d70','✦   R I N K   9   ✦')
  const shoe=(m,full=true)=>{
    box(m,0,.34,0,1.69,.12,.61,hot)
    box(m,.25,.62,0,1.23,.45,.677,ivory)
    ball(m,.76,.59,0,.378,.234,.351,ivory,8)
    box(at(m,-.422,.895,0,.13),0,0,0,.84,1.12,.731,ivory)
    box(m,-.51,1.4,0,.88,.21,.779,cyan)
    box(m,-.51,1.55,0,.89,.13,.778,hot)
    box(m,-.51,1.62,0,.72,.028,.62,ink)
    box(at(m,.055,1.008,0,.69),0,0,0,.36,.851,.64,ivory)
    for(let j=0;j<4;j++)box(m,.319-.106*j,.83+.13*j,0,.109,.064,.7,lav)
    for(const s of sides){
      box(at(m,-.42,.78,s*.369,.22),0,0,0,.737,.089,.039,hot)
      box(at(m,-.42,.96,s*.372,.22),0,0,0,.737,.089,.039,cyan)
      for(const x of [-.56,.59]){
        const p=at(m,x,.109,.31*s,0,0,H)
        k.can(p,0,0,0,.23,.23,.2,hot,full?12:7)
        disc(m,x,.109,s*.413,.149,brass,9)
        disc(m,x,.109,s*.415,.061,ink,8)
      }
    }
    if(full)card(m,-.458,1.227,.38,.628,.206,white,logo)
  }
  const boot=moving(m=>shoe(m));boot.scale.setScalar(.59);k.drift(boot,-1,-3.82)
  shadow(I,-.89,-3.72,1.96,.98)
  flock(9,m=>shoe(m,false),(o,i,t,a,b,px,walker)=>{
    const p=rem(i*tau/9+t*.213+min(a,6)*.96-walker*.243,tau)
    const [x,y,z]=course(p,-.17)
    o.position.set(x,y+.73+clip(1-a/6)*1.42,-13+sin(p)*1.7)
    o.rotation.z=p+tau*smooth(a)
    o.scale.setScalar(.72)
  })
  const globe=moving(m=>{
    for(let j=1;j<13;j++)for(let i=0;i<26;i++){
      const p=at(m,0,0,0,0,i*tau/26,(j-7)*.208)
      box(p,0,0,1,.239*cos((j-7)*.208),.199,.07,r(0,1)<.07?white:cols[(j*29+i*13+floor(r(0,4)))%6])
    }
  })
  globe.position.set(0,5.1,-9.8);globe.scale.setScalar(1.34)
  rod(I,[0,5,-9.8],[0,8.6,-9.8],.034,ink)
  const badge=moving(m=>{disc(m,0,0,0,.41,hot);ring(m,0,0,0,.41,.042,ivory);card(m,0,0,.017,.68,.275,white,logo)})
  badge.position.set(.72,1.35,-10.69);k.drift(badge,1,-10.69)
  for(let i=0;i<8;i++){
    const z=4-3.19*i
    for(const side of sides){
      const p=at(I,side*5.15,0,z,0,-side*1.04)
      box(p,0,.48,0,1.64,.962,1.01,lav)
      box(p,0,.994,0,1.72,.081,1.143,cyan)
      shoe(at(p,0,1.167,0,0,side*.474,0,.603),false)
      card(p,0,.48,.511,1.41,.559,white,logo)
      shadow(p,0,0,3.15,1.93)
    }
  }
  const light=glow(0,5,-8.34,7,0xffc2ff,.18)
  flock(124,m=>disc(m,0,0,0,.109,white,5),(o,i,t,a,b)=>{
    const th=i*13.1+t*.42+min(b,6),d=2+i%8
    o.position.set(sin(th)*d,.025+.08*(i%6)+clip(1-b/6)*(i%8),-9+cos(th)*d)
    o.rotation.set(-1.35+clip(1-b/6),i+t,.3)
  })
  tick((t,a,b,x,z,yaw)=>{
    k.readings.lap=floor((-z*.243+t*.213+min(a,6)*.96)*100)
    boot.position.set(-.79,.866+.11*cos(t)+.93*sin(PI*clip(a/2)),-3.82)
    boot.rotation.set(-.09,-.265,-.12+smooth(a*.7)*tau)
    globe.rotation.y=t*.66+min(6,b)*2.1-yaw
    light.material.opacity=.19+.48*clip(1-b/6)
    badge.rotation.z=tau*smooth(b)
  })
  touch([-.65,1.76,-3.6],'拨动鞋轮','左脚先飞起来，右脚就不怕摔了。','flights')
  touch([.74,1.59,-10.54],'点亮舞池','闭馆以后，星星都跑到我的鞋底下。','dances')
  return done(2.47,17,.132)
}

export function lemon(k){
  const {sky,hills,noise,rand,r,pick,image,canvas,grid,box,card,disc,ring,rod,ball,can,quad,floorAt,shadow,flock,moving,tick,touch,done,glow}=k
  sky(0x0063d3,0xc4f6ff,.02);hills(-3,0x4b98a6,42,12)
  const yellow=0xffda22,red=0xff5142,lime=0x68bf2b
  const wave=image(128,128,(x,y)=>{
    const g=noise(x/8,y/8,16)*.68+noise(x/4,y/4,32)*.32
    return rgb(0x35d6de,.58+g*.77).map(a=>a+max(0,.09-abs(g-.53))*1380)
  })
  floorAt(I,0,-.37,-7,110,110,white,wave,34,60)
  const tile=grid(0xfffbdd,0xfffcf8,4)
  floorAt(I,0,0,-6,3.69,30,white,tile,2.7,22)
  box(I,0,-.3,-6,3.69,.58,30,0x549de4)
  for(const s of sides){
    box(I,s*1.78,.008,-6,.116,.03,30,0x32afcb)
    for(let i=0;i<5;i++){
      const x=s*(5+i%2*3),z=1-4.6*i,m=at(I,x,0,z,0,r(-1,1),.07,r(.76,1.34))
      can(m,0,1,0,.048,.048,3.44,ivory)
      for(let j=0;j<12;j++){
        const edge=a=>[1.91*sin(a*PI/6),2.394,1.91*cos(a*PI/6)]
        quad(m,[0,3.24,0],edge(j),edge(j+1),[0,3.24,0],j%2?ivory:i%2?red:yellow)
        const a=edge(j),b=edge(j+1)
        quad(m,[a[0],2.20,a[2]],[b[0],2.20,b[2]],b,a,j%2?ivory:i%2?red:yellow)
      }
      const p=at(I,s*2.7,-.21,z+1,0,.5,-H+.034)
      ring(p,0,0,0,.61,.144,i%2?red:yellow)
      for(let j=0;j<4;j++)ball(at(p,0,0,0,j*H),.61,0,0,.153,.181,.15,white,7)
    }
  }
  const pulp=canvas(128,128,g=>{
    g.fillStyle='#fff8c7';g.fillRect(0,0,128,128)
    for(let i=0;i<10;i++){
      g.fillStyle=i%2?'#ffbf19':'#ffdf15';g.beginPath();g.moveTo(64,64)
      g.arc(64,64,53,i*.628+.03,(i+1)*.628-.03);g.fill()
    }
    g.strokeStyle='#ffda0b';g.lineWidth=9;g.beginPath();g.arc(64,64,63,0,tau);g.stroke()
    for(let i=0;i<1100;i++){g.fillStyle='#ffffdf66';g.fillRect(rand()*128,rand()*128,2,3)}
    g.fillStyle='#fffbed';g.beginPath();g.arc(64,64,6,0,tau);g.fill()
  })
  const skin=image(64,64,(x,y)=>rgb(white,.83+noise(x/3,y/3)*.22+.16*rand()-(rand()<.07?.32:0)))
  function fruit(m){
    ball(m,0,0,0,.78,.572,.55,yellow,14,skin)
    for(const a of sides)ball(m,a*.72,.009,0,.166,.133,.12,yellow,7)
    ball(at(m,-.41,.58,0,.53),0,0,0,.438,.152,.14,lime,7)
    rod(m,[-.72,.13,0],[-.63,.64,0],.028,0x457324)
    ball(m,-.207,.29,.441,.129,.041,.059,ivory,7)
  }
  const lemon=moving(fruit),slice=moving(m=>{
    can(at(m,0,0,0,0,0,H),0,0,0,1,1,.254,yellow,32)
    disc(m,0,0,.132,1,white,36,pulp)
  })
  slice.position.set(0,6.3,-11);slice.scale.setScalar(2.85)
  const sun=glow(0,6.44,-10.2,11,0xffe457,.36)
  const straw=moving(m=>{
    for(let j=0;j<9;j++)can(m,0,j*.112,0,.083,.083,.114,j%2?ivory:red)
    for(let j=0;j<6;j++)can(at(m,0,.952,0,-1.23),0,j*.116,0,.085,.085,.118,j%2?ivory:red)
    can(m,0,-.321,0,.243,.183,.686,0x55dac5)
    can(m,0,.029,0,.259,.259,.056,ivory)
    disc(m,-.26,0,.119,.201,white,16,pulp)
  })
  k.drift(lemon,1,-3.75);k.drift(straw,-1,-10.64);shadow(I,.91,-3.72,1.64,.64);shadow(I,-.889,-10.64,1.14,.64)
  const cup=moving(m=>{
    can(m,0,.473,0,.376,.246,.943,0x1eacd0)
    can(m,0,.976,0,.411,.427,.076,white)
    can(m,0,.932,0,.393,.382,.047,red)
    for(let i=0;i<3;i++)can(m,0,.229+i*.226,0,.284+.029*i,.274+.029*i,.04,ivory)
    disc(m,0,.578,.347,.186,white,18,pulp)
  })
  k.drift(cup,1,-3.75);cup.position.set(.778,0,-3.75)
  const halo=canvas(64,64,g=>{
    const f=g.createRadialGradient(32,32,2,32,32,32)
    f.addColorStop(0,'#e5fffc22');f.addColorStop(.76,'#92cef237');f.addColorStop(.91,'#ffdff19c');f.addColorStop(.96,'#ffffffcb');f.addColorStop(1,'#ffffff00')
    g.fillStyle=f;g.fillRect(0,0,64,64)
    g.fillStyle='#ffffff';g.beginPath();g.ellipse(18,14,6,3,-.67,0,tau);g.fill()
  },true)
  flock(116,m=>card(m,0,0,0,1,1,white,halo),(o,i,t,a,b)=>{
    const f=clip(1-a/7),s=i%2?1:-1
    o.position.set((1.9+sin(i*7)*1.35+cos(i*8))*s,rem(t*.73+i*61.71+min(7,a)*2,9)-.4,-2-rem(i*14.27,17))
    o.rotation.y=0;o.scale.setScalar((i%7*.13+.19)*(.26+1.57*f))
  })
  flock(29,m=>disc(m,0,0,0,.42,white,16,pulp),(o,i,t,a,b)=>{
    const q=i*2.14+t*.27+min(b,5)*1.6,f=clip(1-b/7)
    o.position.set((3.5+sin(i*5))*sin(q),4.8+cos(q*.72)*(1.7+3*f),-10+cos(q)*5.8)
    o.scale.setScalar(.48+f*1.3);o.rotation.set(.36*sin(q),cos(i),q*2)
  })
  flock(32,m=>card(m,0,0,0,.22,.22,white,halo),(o,i,t,a,b,x,z,yaw)=>{
    const h=rem(t*.53+i*.331,1),foam=smooth(-z/4)
    o.position.set((i%2?1:-1)*(.24+h*1.12)+x,-.1+1.94*h,z-1.61-.52*sin(i))
    o.rotation.y=yaw;o.scale.setScalar(sin(h*PI)*foam)
  })
  tick((t,a,b,x,z,yaw)=>{
    const fizz=smooth(-z/12)
    k.readings.fizz=Math.round(100*fizz)
    wave.offset.y=t*.023-z*.057
    lemon.position.set(.74,1.44+.11*sin(t),-3.75);lemon.rotation.z=.23
    lemon.scale.set(.72-.34*exp(-a)*abs(sin(a*6)),.72+.31*exp(-a)*abs(sin(a*6)),.72)
    slice.rotation.set(.09,.25*sin(.54*t),t*.13+smooth(b/3)*tau-yaw-z*.093)
    straw.position.set(-.847,1.404+.08*sin(t),-10.64);straw.rotation.set(0,0,-.22+smooth(b)*tau)
    sun.material.opacity=.23+.54*clip(1-a/6)
  })
  touch([.68,1.83,-3.58],'挤一挤','我一笑，气泡就从鼻子里冒出来了。','squeezes')
  touch([-.71,1.61,-10.56],'搅拌汽水','多放两片，够我们游到八月底。','swirls')
  return done(1.63,16,.105)
}


export function fan(k){
  const {sky,hills,noise,image,r,pick,wood,box,card,disc,ring,rod,ball,can,quad,floorAt,shadow,flock,moving,tick,touch,done,glow}=k
  sky(0x692858,0xffc187,.024,false,.41)
  hills(-1,0x684864,34,18);hills(-2,0x523050,29,10)
  const red=0xd7222e,gold=0xffd56a,water=image(128,128,(x,y)=>rgb(0x73406b,.65+noise(x/8,y/4,16)*.85+(noise(x/8,y/2,16)>.72?.5:0)))
  floorAt(I,0,-.54,-6,96,96,white,water,12,19)
  disc(I,0,12,-29,8.7,0xff6242,48);glow(0,12,-27,27,0xffab43,.51)
  for(let i=0;i<70;i++)box(I,0,-.06,6-i*.41,3.77,.12,.40,i%2?0xb34127:0xa9402b,wood,2,.23)
  function lantern(m){
    ball(m,0,0,0,.38,.49,.377,0xff4b29,10)
    for(const s of sides){
      can(m,0,.48*s,0,.221,.221,.1,ink)
      can(m,0,.394*s,0,.24,.24,.051,gold)
    }
    for(let j=-2;j<=2;j++)can(m,0,j*.114,0,.382-j*j*.009,.382-j*j*.009,.023,0xd61f20)
    can(m,0,-.706,0,.042,.093,.392,red)
    ball(m,-.08,.041,.359,.121,.214,.032,0xffba42,7)
  }
  for(const s of sides){
    for(const h of [.28,.98])box(I,s*1.78,h,-8,.137,.146,28,red)
    for(let j=0;j<14;j++){
      const m=at(I,s*1.79,0,5-j*2)
      box(m,0,.28,0,.207,2.28,.207,red)
      box(m,0,1.428,0,.25,.14,.25,ink)
      ball(m,0,1.577,0,.111,.16,.111,brass,6)
      shadow(m,0,0,.78,.4)
      if(j%3!==2)continue
      const p=at(m,s*.44,0,0)
      can(p,0,1.37,0,.083,.094,5.2,ink)
      box(p,-s*.45,3.808,0,1.1,.092,.128,ink)
      lantern(at(p,-s*.879,3.261,0))
      glow(1.35*s,3.22,5-j*2,2.32,0xff732f,.31)
    }
  }
  const fold=(m,fg,bg)=>{
    for(let j=0;j<26;j++){
      const th=(j-13)*.097,pos=(n,d)=>[sin(th+n*.097)*d,cos(th+n*.097)*d,(j+n)%2?.033:-.033]
      for(const [a,b,color] of [[.33,.61,bg],[.61,.65,gold],[.65,.958,fg],[.958,1,gold]])
        quad(m,pos(0,a),pos(1,a),pos(1,b),pos(0,b),j%2?tint(color,.68):color)
      rod(m,[0,0,0],pos(0,.83),.008,0x703923,.004,4)
      if(j%3===0){
        const [x,y]=pos(0,.804)
        for(let n=0;n<5;n++)disc(m,x+.046*sin(tau*n/5),y+.046*cos(tau*n/5),.049,.033,ivory,6)
        disc(m,x,y,.053,.026,red,6)
      }
    }
    disc(m,0,.03,.049,.041,brass,9)
  }
  const big=moving(m=>fold(m,red,0x364d5d)),small=moving(m=>fold(m,0xffcec0,red))
  k.drift(small,1,-3.79);small.position.set(.709,1.12,-3.79)
  const lamp=moving(lantern);k.drift(lamp,-1,-10.5)
  for(let j=0;j<8;j++)fold(at(I,sides[j%2]*r(5,12),r(-1,2),j*4-20,r(-1,1),r(-.6,.6),0,r(2.7,5.8)),j%3?0xe64738:0x237875,j%3?0xff9e70:0xffe8ae)
  flock(267,m=>ball(m,0,0,0,.068,.124,.029,0xffd8e4,5),(o,i,t,a)=>{
    const b=clip(1-a/7),th=t+i*2.15+min(a,7)*1.33
    o.position.set((3.48-b*1.1)*sin(th*.62),rem(3.2*i-t*.59-min(7,a)*1.35,8),-19+rem(i*1.66+t*.25+min(a,7)*2.4,21))
    o.rotation.set(.63*th,th*1.33,th);o.scale.setScalar(.36+b*1.4)
  })
  flock(39,lantern,(o,i,t,a,b)=>{
    o.position.set((i%2?-1:1)*(1.7+i%4+.54*cos(i*17+t*.5)),rem(i*.87+t*.28,9)-10+smooth((b-i*.024)*.6)*(1-smooth((b-8)*.28))*10,-11-i*.42)
    o.rotation.z=.12*sin(t+i);o.scale.setScalar(1.13)
  })
  tick((t,a,b,x,z,yaw)=>{
    k.readings.spread=Math.round(100*cos(yaw))
    big.position.set(0,3.22+.22*sin(.87*t),-15.3)
    big.scale.set(1.99+1.79*cos(yaw)+2.32*clip(1-a/8),5.37,4)
    big.rotation.z=.177*sin(t)-.54*sin(yaw)-.036*z+.52*exp(-a*.53)*sin(a*4)
    small.scale.set(.596+.36*clip(1-a/6),.842,.91);small.rotation.z=.11+.46*exp(-a*.44)*sin(a*7)
    lamp.position.set(-.714,1.57+.2*cos(t),-10.5)
    lamp.rotation.y=tau*smooth(b)
    water.offset.x=.038*sin(t*.77)
  })
  touch([.58,1.93,-3.67],'展开折扇','我在纸上画了春天，风把它吹活了。','gusts')
  touch([-.64,1.95,-10.43],'松开灯线','这一盏，是留给桥那头的你。','releases')
  return done(1.55,18,.092)
}

export function telescope(k){
  const {sky,hills,noise,image,r,grid,box,card,disc,ring,rod,ball,can,quad,floorAt,shadow,flock,moving,tick,touch,done,glow}=k
  sky(0x0b0842,0x6954bf,.018,true,.076);hills(-3,0x241c52,34,15);hills(-4,0x101544,27,11)
  const blue=0x546ad0,stone=0x5c5686,steel=0x939dc2
  floorAt(I,0,0,-6,12,28,white,grid(0x7b78a3,0x626788,4),4,9)
  const map=image(128,128,(x,y)=>{
    const f=noise(x/18,y/13)*.4+noise(x/7,y/7)*.38+noise(x/3,y/3)*.22
    return rgb(0xfff9dc,.89+f*.22-(f<.43?.21:0)+r(-.075,.06))
  })
  const moon=moving(m=>{
    ball(m,0,0,0,1,1,1,white,36,map)
    for(let i=0;i<13;i++){
      const s=r(.025,.117)
      ring(at(m,0,0,0,0,r(-1.34,1.34),r(-1.22,1.22)),0,0,.999-s*s*.48,s,.012,0xac9fb3,9,3)
    }
  })
  const eye=moving(m=>{
    disc(m,0,0,1,.48,ivory)
    disc(m,0,.012,1.01,.365,0x2a72b3)
    ring(m,0,.012,1.016,.365,.023,0x1e204b)
    disc(m,.03,.01,1.044,.212,ink)
    disc(m,-.056,.125,1.047,.089,white)
    disc(m,.129,.07,1.047,.027,white)
  },0,moon)
  const halo=glow(0,10,-20,24,0xb8d1ff,.35)
  const tube=m=>{
    can(m,0,0,0,.28,.2,1.42,brass)
    for(const [y,d,c] of [[.72,.325,ink],[.61,.306,ivory],[.125,.281,ink],[-.48,.254,0xad5d32],[-.809,.152,ink],[-.976,.121,brass]]){
      can(m,0,y,0,d,d,.163,c)
    }
    can(m,0,.82,0,.251,.262,.04,0x1968bd)
    ball(m,-.07,.847,.065,.069,.026,.054,white,7)
    can(m,-.286,.095,0,.065,.063,.704,steel)
  }
  const scope=moving(tube);k.drift(scope,-1,-3.78)
  const stand=(m)=>{
    ball(m,0,1.141,0,.143,.163,.159,0x484a6b)
    for(let j=0;j<3;j++)rod(at(m,0,0,0,0,j*tau/3),[0,1.112,0],[.467,0,0],.063,steel,.03)
    shadow(m,0,0,1.26,.714)
  }
  const tripod=moving(stand);k.drift(tripod,-1,-3.78)
  tripod.position.set(-.866,0,-3.78)
  for(const s of sides){
    for(let j=0;j<7;j++){
      const m=at(I,s*4.51,0,5-4*j,0,s*1.13)
      stand(m);tube(at(m,0,1.42,0,-.64))
    }
    for(let j=0;j<12;j++)can(I,s*5.86,.7,5-2.25*j,.06,.06,1.4,steel)
    box(I,s*5.86,1.37,-7,.13,.085,26,ivory)
    for(let j=0;j<3;j++)floorAt(I,s*(1.75+j*.175),.013,-6,.073,28,j===1?blue:brass)
  }
  for(let i=0;i<3;i++)ring(at(I,0,0,-4-i*5,0,i*.24),0,0,0,5.7+i*3.88,.126,steel,62)
  const dial=moving(m=>{
    disc(m,0,0,0,.385,blue);ring(m,0,0,0,.39,.037,brass)
    for(let j=0;j<24;j++)box(at(m,0,0,0,tau*j/24),0,.317,.021,.02,j%6?.05:.128,.02,ivory)
    rod(m,[-.15,-.2,.04],[.211,.23,.04],.04,0xec5637,.01)
    disc(m,0,0,.065,.043,brass)
  })
  dial.position.set(.724,1.47,-10.64);k.drift(dial,1,-10.64)
  flock(16,m=>{
    ball(m,0,0,0,.58,.58,.58,0xe79e61,10)
    ring(at(m,0,0,0,.38,0,1.35),0,0,0,.91,.068,ivory)
  },(o,i,t,a,b)=>{
    const q=i*2.34+t*.13+min(b,6)*1.32,f=smooth(b*.93)*(1-smooth((b-6)*.46))
    const px=(15-12.63*f)*cos(q),pz=-15+sin(q)*(9-5.6*f)
    const lift=2.55*(1-smooth((abs(px)-1)/2.75))
    o.position.set(px,4.4+sin(q*2+i)*(3.44-1.67*f)+lift,pz)
    o.rotation.z=sin(q*.8)
    o.scale.setScalar(i%3*.32+.58+.42*f)
  })
  tick((t,a,b,x,z,yaw,pitch)=>{
    const m=smooth(a*.7)*(1-smooth((a-7)/4))*(1-smooth(b*.74)*(1-smooth((b-6)*.5)))
    moon.position.set(0,9.53-2.6*m,-22+10*m);moon.scale.setScalar(5.61-m*2.25)
    moon.rotation.x=.352+.3*sin(pitch);moon.rotation.y=.082*sin(t*.8)-.68*sin(yaw)
    halo.position.copy(moon.position)
    eye.visible=m>.09||z<-3.7||abs(yaw)>.37
    eye.scale.y=.56+.44*abs(cos(2*t))
    k.readings.watching=eye.visible
    scope.position.set(-.837,1.422,-3.78)
    scope.rotation.set(.103+.24*sin(a*2)*exp(-a),-.465,-.793+.31*m,'YXZ');scope.scale.setScalar(.821)
    dial.rotation.z=-smooth(b/2)*tau-yaw
  })
  touch([-.58,1.95,-3.7],'调近焦距','我眨了一下眼，它也眨了一下。','focus')
  touch([.66,1.84,-10.45],'旋转星盘','我捏住北极星，轻轻转动整个夜晚。','orbits')
  return done(3.24,18,.145)
}

