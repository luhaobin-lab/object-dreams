import {PI,H,tau,sin,cos,abs,max,min,sqrt,floor,pow,atan2,exp,clip,smooth,rem,V,I,at,tint,mix,rgb,sides,ink,ivory,brass,white} from './b-kit.js'

export function hourglass(k){
  const {sky,hills,noise,r,rand,image,box,disc,ring,can,ball,quad,card,floorAt,shadow,rod,moving,flock,touch,tick,drift,done,glow}=k
  sky(0x7e1937,0xffac5e,.027,false,.18)
  hills(-2,0xbc5530,42,19)
  const rock=0xc57139,umber=0x653234,blue=0x194659,sun=0xffcc63
  const dune=image(128,128,(x,y)=>rgb(0xffb759,.76+.31*noise(x/8,y/8)+.06*sin(y*.88+1.6*sin(.12*x))+.11*rand()))
  floorAt(I,0,-.047,-6,120,110,white,dune,53,48)
  const brick=k.grid(0xf8c071,0xf1bf73,2,.65)
  floorAt(I,0,0,-6,4.36,31,white,brick,2.3,16)
  const city=(m,j)=>{
    const w=1.38+j%4*.14
    box(m,0,1.9,0,w,3.8,w,rock,brick,1,3)
    for(let i=0;i<2;i++)box(m,0,3.88+i*.16,0,w+.23-i*.18,.166,w+.23-i*.18,i?umber:blue)
    for(let i=0;i<4;i++){
      const p=at(m,0,0,0,0,i*H)
      for(const y of [.953,2.66])box(p,0,y,w*.504,.452,.924,.024,umber)
    }
    if(j%3===0)can(m,0,4.53,0,.081,w*.65,.994,rock,4)
  }
  const inverted=moving(m=>{
    for(const s of sides)for(let i=0;i<32;i++)city(at(m,s*r(3.7,16),0,r(-28,8),0,.113*i,0,r(.7,1.66)),i)
    for(let i=0;i<9;i++)city(at(m,(i-4)*2.59,0,-22.4,0,0,0,1.61-.64*cos(i*2.1)),i)
  })
  inverted.rotation.z=PI
  for(const s of sides){
    for(let j=0;j<19;j++)city(at(I,s*r(6,18),-.22,r(-28,9),0,.213*j,0,r(.551,1.76)),j)
    for(let j=0;j<7;j++){
      const m=at(I,s*2.61,0,5-j*3.78)
      shadow(m,0,0,2.81,1.64)
      can(m,0,1.726,0,.225,.433,3.48,rock,4)
      can(m,0,3.77,0,.012,.246,.641,brass,4)
      for(const y of [.31,2.932,3.36])can(m,0,y,0,y<1?.522:.311,y<1?.573:.327,.111,blue,4)
      for(let i=0;i<5;i++)box(m,0,.883+i*.323,.348-.019*i,.081,.139,.121,umber)
    }
    box(I,2.092*s,.011,-6,.081,.016,31,blue)
  }
  const sandglass=m=>{
    for(const s of sides){
      for(const [j,d] of [.451,.392,.421].entries())can(m,0,(.691-j*.061)*s,0,d,d,.067,j===1?brass:blue)
      const p=at(m,0,0,0,s<0?PI:0)
      can(p,0,.329,0,.331,.033,.529,0x70adba,13)
      can(p,0,.246,0,.263,.038,.47,s<0?0xe4962c:sun,13)
      rod(p,[.055,.082,.012],[.212,.578,.269],.014,ivory)
    }
    for(let j=0;j<4;j++)can(at(m,0,0,0,0,j*H+.78),.407,0,0,.031,.031,1.31,brass,7)
  }
  const watch=moving(sandglass);drift(watch,-1,-3.78)
  const relic=moving(m=>{
    can(at(m,0,0,0,0,PI/4),0,0,0,.007,.68,.727,sun,4)
    for(let i=0;i<4;i++)box(m,0,-.32+i*.147,0,.88-i*.182,.03,.88-i*.182,blue)
    disc(m,0,-.084,.369,.098,blue)
    disc(m,0,-.084,.371,.054,white)
  });drift(relic,1,-10.58)
  // The two skylines share a single throat of sand.
  const flow=flock(780,m=>box(m,0,0,0,.053,.099,.064,sun),(o,i,t,a)=>{
    const v=rem(i*.2361-t*.179+min(a,7)*.5,1),d=(abs(v-.49)*5.71+.18)*(.37+(i%9)*.071),q=i*5.471+t*.53
    o.position.set(d*cos(q),v*10.83,-13.88+d*sin(q));o.rotation.z=q
    o.scale.setScalar(.57+i%5*.17)
  })
  for(const y of [-.105,10.62])ring(at(I,0,y,-13.88,0,0,H),0,0,0,3.09,.193,blue,32)
  disc(I,0,7,-25,5.91,ivory,48);glow(0,7,-21,25,0xffbf49,.63)
  flock(126,m=>box(m,0,0,0,.142,.118,.114,rock,brick),(o,i,t,a,b)=>{
    const u=smooth((b-.23*i%1)*.44)*(1-smooth((b-6)*.28))
    o.position.set(sin(i*5.175+t*.4)*(1.3+i%5*.43),-.49+u*(.77+i%9*.778),-8-rem(i*9.417,12))
    o.rotation.set(t+i,i*.153,t*.47);o.scale.setScalar(.533+u*(i%3))
  })
  tick((t,a,b,x,z,yaw)=>{
    const tide=smooth((-z-1)/10)
    k.readings.lowering=Math.round(100*tide)
    watch.position.set(-.706,1.426+.09*cos(t),-3.78);watch.rotation.z=-.167+PI*smooth(a*.77)
    inverted.position.y=11.9-2.02*tide+.24*sin(.41*t)+3.82*clip(1-b/7)
    relic.position.set(.729,1.52+.084*cos(t),-10.58);relic.rotation.y=.145*sin(t)+tau*smooth(b*.57)
    flow.rotation.z=.048*sin(t*.4)-.153*sin(yaw)
  })
  touch([-.645,1.93,-3.66],'翻转沙漏','沙子回去了，城里的钟又慢了三分钟。','reversals')
  touch([.61,1.88,-10.45],'托起古城','有一粒沙卡住了，那是我从前的家。','cities')
  return done(2.06,18,.133)
}

export function record(k){
  const {sky,canvas,r,rand,sign,box,disc,ring,can,ball,quad,card,floorAt,shadow,rod,moving,flock,touch,tick,drift,done,glow}=k
  sky(0x110e2a,0x612745,.037,true,.071)
  const burgundy=0x821635,oak=0x612536,gold=0xdf9937,steel=0xac8d85
  const shellac=canvas(256,256,g=>{
    const f=g.createConicGradient(.3,128,128)
    for(const h of [0,.5]){
      f.addColorStop(h,'#100f19');f.addColorStop(h+.146,'#282437');f.addColorStop(h+.195,'#625875')
      f.addColorStop(h+.266,'#211a32');f.addColorStop(h+.5,'#100f19')
    }
    g.fillStyle=f;g.fillRect(0,0,256,256)
    for(let j=38;j<126;j+=2){g.strokeStyle='#0a05248f';g.beginPath();g.arc(128,128,j,0,tau);g.stroke()}
    g.fillStyle='#b32b3e';g.beginPath();g.arc(128,128,38,0,tau);g.fill()
    g.strokeStyle='#ffe28d';g.lineWidth=2;g.stroke()
    g.fillStyle='#ffe18c';g.textAlign='center';g.font='italic 900 14px serif';g.fillText('WALTZ',128,113)
    g.font='bold 7px monospace';g.fillText('SLOW  /  33',128,147)
    g.beginPath();g.arc(128,128,4,0,tau);g.fill()
  })
  const carpet=k.grid(0x591937,0x422135,4)
  floorAt(I,0,0,-6,23,32,white,carpet,6,9)
  const dance=moving(m=>disc(at(m,0,0,0,0,0,-H),0,0,0,7.74,white,62,shellac))
  dance.position.set(0,.012,-7.45)
  for(const s of sides){
    box(I,s*9,4,-6,.27,10,31,oak)
    for(let i=0;i<27;i++){
      const z=7-i*1.04
      can(I,s*8.64,4.43,z,.672,.617,9,burgundy,9)
      if(i%4===1)can(I,s*8,4.41,z,.129,.179,9,gold,8)
    }
  }
  for(let i=0;i<30;i++)can(I,(i-15)*.59,4,-20,.43,.398,12,burgundy,9)
  const seat=m=>{
    for(const s of sides){
      for(const z of [-.283,.28])can(m,.32*s,.286,z,.039,.026,.57,gold,6)
      can(m,.319*s,.994,-.29,.041,.037,.967,gold,6)
    }
    box(m,0,.55,0,.735,.12,.709,burgundy)
    ball(m,0,1.174,-.289,.337,.416,.061,ivory,9)
    ring(m,0,1.208,-.281,.351,.037,gold,13)
    box(m,0,1.023,-.217,.68,.106,.061,burgundy)
    for(const s of sides)ball(m,s*.11,1.024,-.365,.133,.11,.062,burgundy,6)
  }
  flock(24,seat,(o,i,t,a,b,viewer,walker)=>{
    const p=i*tau/24, v=smooth(a*.7)*(1-smooth((a-8)/3)),q=p+min(8,a)*.59,d=3.92+i%2
    const x=sides[i%2]*(2.47+floor(i/12)*1.33),z=2.18-(floor(i/2)%6)*2.43
    o.position.set(x*(1-v)+d*sin(q)*v,.02+v*(.6+.52*sin(i+t*2.28)),z*(1-v)+v*(-8.33+d*cos(q)))
    o.rotation.set(.2*v*sin(q),atan2(viewer-x,walker-z)*(1-v)+q*v,.122*v*sin(t*3+i))
  })
  const horn=m=>{
    can(m,0,.79,0,1.032,.143,.87,gold,13)
    can(m,0,.227,0,.156,.112,.33,0x8d512b,10)
    can(m,0,1.231,0,.93,.95,.022,0x774326,13)
    can(m,0,1.253,0,.14,.14,.028,ink,10)
    ring(at(m,0,1.239,0,0,0,H),0,0,0,1.018,.064,0xffdd78,13)
    for(let i=0;i<13;i++)rod(at(m,0,0,0,0,(i+.25)*tau/13),[.167,1.259,0],[.913,1.254,0],.014,brass,.044,5)
  }
  for(const s of sides)for(let i=0;i<4;i++){
    const z=3-i*6,m=at(I,5.047*s,0,z)
    box(m,0,.766,0,1.7,1.54,1.71,oak,k.wood)
    box(m,0,1.535,0,1.84,.103,1.84,gold)
    rod(m,[0,1.53,0],[0,2.58,0],.133,brass)
    horn(at(m,0,2.5,0,s*.59,-s*1.08,1.077,1.56))
    shadow(m,0,0,3.01,2.39)
  }
  const arm=moving(m=>{
    rod(m,[-.251,.437,0],[-.193,-.173,0],.051,steel)
    rod(m,[-.193,-.173,0],[.173,-.314,0],.051,steel)
    box(m,.242,-.339,0,.24,.161,.287,0xe22c49)
    rod(m,[.219,-.388,0],[.259,-.527,0],.022,ivory,.004)
    disc(m,-.238,.437,.083,.15,gold)
  }),vinyl=moving(m=>disc(m,0,0,0,.56,white,36,shellac))
  drift(arm,1,-3.79);drift(vinyl,-1,-10.64)
  const centerpiece=moving(m=>{
    for(const [h,d] of [[0,1.53],[.529,1.116],[1.057,.694]]){
      can(m,0,h,0,d,d,.581,ivory,24)
      for(const s of sides)can(m,0,h+.225*s,0,d+.031,d+.031,.068,gold,24)
      for(let j=0;j<16;j++)ball(at(m,0,h,0,0,j*tau/16),d,0,0,.081,.081,.081,burgundy,6)
    }
    for(const s of sides)ring(at(m,s*.162,1.648,0,s*.51,s*.427),0,0,0,.358,.063,brass)
  })
  for(const z of [-3.89,-12.9,3.98]){
    for(let i=0;i<34;i++){
      const x=(i-16.5)*.48,y=6.523+.768*cos(i*.374)
      rod(I,[x-.24,8.21,z],[x,y,z],.018,gold)
      ball(I,x,y,z,.111,.124,.111,i%3?ivory:0xffb43a,7)
    }
    glow(0,6.62,z,5.51,0xffb261,.19)
  }
  for(let j=0;j<14;j++){
    const angle=tau*j/14
    const m=at(I,0,.021,-7.45,0,angle,-H)
    disc(m,7.21,0,0,.103,ivory,9)
    ring(m,7.21,0,0,.22,.033,gold,10,3)
  }
  const string=glow(0,6,-12,9,0xffaa56,.44)
  flock(116,m=>ball(m,0,0,0,.036,.08,.026,ivory,5),(o,i,t,a,b)=>{
    o.position.set(2.7*sin(i*11+t*.6),rem(i*.361-t*.84,8),-4-rem(i*3.23,15))
    o.scale.setScalar(.28+1.51*clip(1-b/7));o.rotation.set(t,i,2*t+i)
  })
  tick((t,a,b,x,z,yaw)=>{
    k.readings.groove=Math.round(-z*33)
    arm.position.set(.699,1.42+.073*cos(t),-3.79);arm.rotation.z=.49-.94*clip(1-a/4)
    vinyl.position.set(-.764,1.48,-10.64);vinyl.rotation.z=t*.37+min(b,6)*4
    centerpiece.position.set(0,4.25+.182*sin(t)+1.69*smooth(b*.74)*(1-smooth((b-6.5)*.35)),-11.48)
    centerpiece.rotation.z=PI*.94*smooth(b*.51)*(1-smooth((b-6)*.4))
    centerpiece.rotation.y=t*.32
    centerpiece.scale.setScalar(1.6);dance.rotation.y=t*.04+min(a,7)*.87-.29*z
    string.material.opacity=.44+.37*clip(1-b/6)
  })
  touch([.696,1.946,-3.61],'拨动唱针','听见椅脚拍地板了吗？它们都学会了。','waltzes')
  touch([-.624,1.964,-10.53],'翻到背面','背面还录着一句没说完的誓言。','sides')
  return done(1.58,17,.083)
}


export function typewriter(k){
  const {scene,sky,canvas,r,rand,sign,grid,box,disc,ring,can,ball,quad,card,floorAt,shadow,rod,moving,flock,touch,tick,drift,done,glow}=k
  sky(0x00142c,0x446773,.047,false,.15)
  const metal=0x405b61,ash=0x838f89,mint=0x6eab9c,off=0xe5e2c8
  floorAt(I,0,0,-6,16,33,white,grid(0x615f58,0x726e5e,4),6,12)
  box(I,0,5.824,-6,14,.163,33,off,grid(white,white,4),4,9)
  const paper=canvas(96,128,(g,w,h)=>{
    g.fillStyle='#f5edd9';g.fillRect(0,0,w,h)
    for(let y=0;y<7;y++)for(let x=0;x<12;x++){
      g.fillStyle='#b0aaa0';g.fillRect(x*8,5+y*17,1,1)
    }
    g.font='bold 9px monospace';g.fillStyle='#373a48';g.fillText('RESIGNATION',9,17)
    for(let j=0;j<13;j++){
      g.fillStyle=j%4?'#827872':'#47414c';g.fillRect(9,j*6+26,r(28,78),1)
    }
    g.strokeStyle='#b91e26';g.lineWidth=2;g.beginPath();g.arc(73,107,12,0,tau);g.stroke()
    g.fillStyle='#ac1c24';g.fillText('OUT',64,110)
  })
  const rolls=paper.clone()
  const end=sign('RETURN','#e6f0de','#285953')
  const writer=(m,full)=>{
    box(m,0,.071,0,1.262,.178,.88,metal)
    box(m,0,.219,-.23,1.236,.18,.444,full?0x46a88f:ash)
    can(at(m,0,.401,-.251,H),0,0,0,.102,.102,1.17,ink,12)
    for(const s of sides){
      can(at(m,s*.641,.397,-.251,H),0,0,0,.081,.081,.133,ivory,8)
      box(m,s*.574,.176,.228,.082,.119,.428,mint)
    }
    card(at(m,0,.661,-.27,0,0,-.189),0,0,0,.751,.681,white,paper)
    if(full){
      for(let j=0;j<3;j++)for(let i=0;i<10;i++){
        const x=(i-4.5)*.105,y=.26-j*.032,z=.058+j*.139
        can(m,x,y,z,.043,.043,.058,ink,7)
        can(m,x,y+.032,z,.034,.034,.019,off,7)
      }
    }else for(let j=0;j<3;j++)box(m,0,.252-.018*j,.066+.13*j,.888,.061,.091,ink)
    box(m,0,.143,.442,.59,.071,.111,ink)
  }
  for(const s of sides){
    const wall=at(I,s*6.93,0,-6,0,-s*H)
    box(wall,0,2.92,0,32,5.79,.23,metal)
    for(let i=0;i<14;i++){
      const p=at(wall,13-i*2,0,0)
      box(p,0,2.82,.126,1.823,4.46,.073,0x183049)
      for(let j=0;j<4;j++)box(p,0,4.33-j*.254,.173,1.862,.177,.03,ash)
      box(p,0,2.63,.218,.132,4.88,.092,mint)
    }
    for(let j=0;j<4;j++){
      const p=at(I,3.624*s,0,4-j*5.74,0,-s*.37)
      box(p,0,.822,0,2.67,.113,1.53,0x93664d,k.wood)
      for(const a of sides){
        box(p,a*1.131,.393,0,.32,.782,1.324,metal)
        for(let i=0;i<3;i++)box(p,a*1.13,.145+i*.223,.689,.24,.072,.09,ash)
      }
      shadow(p,0,0,3.32,2.14)
      writer(at(p,0,.919,0),false)
      for(let i=0;i<7;i++){
        const v=at(p,.897,.895+i*.022,.267,.0,r(-.1,.1))
        box(v,0,0,0,.424,.019,.641,off)
      }
      box(p,0,1.13,-1.4,2.51,2.258,.078,0x49777a)
      can(p,-1.012,1.211,.39,.016,.021,.651,ink)
      can(p,-1.012,1.584,.39,.135,.249,.221,0x205643)
    }
  }
  for(let j=0;j<6;j++){
    const z=4-4.25*j
    box(I,0,5.33,z,2.82,.139,.681,metal)
    for(const s of sides)box(I,0,5.237,z+s*.164,2.58,.061,.118,off)
  }
  box(I,0,2.64,-18.74,14,6.43,.22,metal)
  const letter=moving(m=>writer(m,true))
  drift(letter,1,-3.81)
  const desk=moving(m=>{
    box(m,0,.785,0,1.37,.106,1.161,0x966452,k.wood,2,3)
    for(const s of sides)box(m,.482*s,.371,0,.178,.742,.857,metal)
    for(let j=0;j<3;j++){
      box(m,0,.566-j*.191,0,.826,.181,.849,ash)
      box(m,0,.573-j*.191,.453,.261,.047,.085,metal)
    }
    floorAt(m,.27,.849,.373,.471,.521,white,paper)
  })
  desk.position.set(.866,0,-3.81);drift(desk,1,-3.81)
  const stamp=moving(m=>{
    box(m,0,-.173,0,.808,.269,.51,0xc44230)
    card(m,0,-.177,.265,.754,.229,white,end)
    box(m,0,.021,0,.754,.102,.456,ink)
    can(m,0,.152,0,.074,.178,.241,0x762a34)
    ball(m,0,.355,0,.174,.177,.174,0xad432f,9)
  })
  drift(stamp,-1,-10.63)
  // An endless continuous form runs across the ceiling before folding down the back wall.
  const sheets=moving(m=>{
    for(let i=0;i<4;i++){
      const p=at(m,(i%2?1:-1)*(1.68+floor(i/2)*.899),0,0)
      const point=(u,w)=>[w+sin(i+u*.53)*.53,4.861+cos(u*.96+i)*.293-.9*max(0,u-16),1-u+.74*cos(u*1.6)]
      for(let j=0;j<41;j++){
        const u=j*.5
        quad(p,point(u,-.481),point(u,.481),point(u+.5,.481),point(u+.5,-.481),white,rolls)
      }
    }
  })
  const letterhead=sign('17 : 59','#ee382f','#180c18','W E D     /     0 3')
  box(I,0,3.83,-11.75,3.358,1.64,.305,ink)
  card(I,0,3.83,-11.578,3.11,1.4,white,letterhead)
  for(const s of sides)can(I,s*1.45,5.025,-11.75,.027,.027,1.48,ink)
  flock(128,m=>card(m,0,0,0,.485,.66,white,paper),(o,i,t,a,b)=>{
    const q=i*1.417+t*.6,d=clip(1-a/8)+clip(1-b/6)
    o.position.set((2.31-d*.57)*sin(q),rem(i*3.42+t*.16+min(a,8)*1.533-min(b,6)*2.2,5),-3-rem(i*8.646+t*.211,15))
    o.rotation.set(i+t*.93,.44*cos(q),q*.72);o.scale.setScalar(.21+d*.71)
  })
  const seals=flock(42,m=>{
    ring(m,0,0,0,.32,.026,0xcf353b,16,4)
    card(m,0,0,.012,.52,.224,white,sign('OUT','#fff3d5','#bb1733','',64,24))
  },(o,i,t,a,b)=>{
    o.position.set(sin(i*7.1)*2.56,rem(i*3.27+t*.382,5.8),-8.91-rem(i*4.252,9))
    o.rotation.z=.4*cos(i);o.scale.setScalar(clip(1-b/8))
  })
  tick((t,a,b,x,z,yaw)=>{
    k.readings.letters=floor(max(0,-z*3.3))
    letter.position.set(.729,.971+.053*cos(t),-3.81);letter.rotation.set(.36,-.28,.016+.21*sin(a*15)*exp(-a))
    stamp.position.set(-.737,1.487+.078*cos(t)-.691*exp(-b)*abs(sin(b*6)),-10.63)
    sheets.position.y=-1.12*clip(1-a/6);rolls.offset.y=-min(a,7)*2.18+z*.33;seals.visible=b<8
  })
  touch([.61,1.971,-3.59],'敲下回车','今天的信写完了，明天写给谁呢？','returns')
  touch([-.697,1.88,-10.45],'盖上离职章','最后一个名字，是我自己的。','stamps')
  return done(1.66,16,.079)
}

export function zipper(k){
  const {sky,hills,image,noise,r,rand,box,disc,ring,can,ball,quad,card,floorAt,shadow,rod,moving,flock,touch,tick,drift,done,glow}=k
  sky(0x288dda,0xfffbdd,.027,false,.93);hills(1,0x90a5ba,36,21)
  const wool=image(96,96,(x,y)=>{
    const p=sin((x+y)*PI/3.2)*cos((x-y)*PI/3.2)
    return rgb(0x8c85c6,.65+.19*p+.4*noise(x*.113,y*.145)+.091*rand())
  })
  const navy=0x16153d,cloth=0x544995,gold=0xf4ae58,chrome=0x9ac2d6
  floorAt(I,0,0,-6,10.76,31,0x746780,wool,6,17)
  for(const s of sides)for(let i=0;i<52;i++){
    const z=6-i*.46
    box(I,s*.541,.013,z,.864,.048,.241,chrome)
    box(I,s*.163,.041,z,.338,.074,.164,ivory)
    box(I,s*1.245,.015,z,.053,.029,.258,gold)
  }
  const curtains=sides.map(s=>moving(m=>{
    // Every fold carries a matching half tooth. Exposure is controlled by the gap between both banks.
    for(let j=0;j<52;j++){
      const u=j*.35
      const pos=(i,y)=>[s*(.176+i*.369),y,-18.452+.274*sin(i*1.47)+.053*sin(y)]
      quad(m,pos(j,-.4),pos(j+1,-.4),pos(j+1,13),pos(j,13),tint(navy,1.8+cos(u*4)),wool,.32,9)
    }
    for(let j=0;j<36;j++){
      const p=at(m,s*.26,j*.364,-18.031)
      box(p,0,0,0,.478,.27,.276,chrome)
      box(p,-s*.162,0,.161,.248,.194,.141,ivory)
      box(p,s*.364,0,.118,.067,.224,.131,gold)
      box(p,s*.72,0,.118,.036,.124,.087,0xcda45d)
    }
  }))
  for(const s of sides){
    for(let j=0;j<44;j++){
      const z=6.8-j*.61,m=at(I,s*3.342,0,z)
      can(m,0,3.56,0,.53,.502,7.42,tint(cloth,.74+.284*sin(j*.32)),8,wool,2,5)
      for(let i=0;i<4;i++)box(m,-s*.527,i*1.65+.442,0,.043,.082,.361,0xf5bc77)
      box(m,0,7.18,0,6.3,.452,.71,navy,wool,2,1)
      if(j%2===0){
        box(m,-2.86*s,6.822,0,1.09,.353,.592,chrome)
        box(m,-2.54*s,6.774,0,.537,.38,.745,gold)
      }
    }
  }
  // Big stitched buttons alternate with loose cream threads across the canopy.
  for(const s of sides)for(let i=0;i<8;i++){
    const p=at(I,s*2.58,i%2===0?2.17:4.69,5-i*3.21,.12*i,-s*H,0,.82+i%3*.13)
    disc(p,0,0,0,.516,i%2===0?0x68569b:0x972a53)
    ring(p,0,0,.046,.513,.061,ivory,16)
    for(const a of sides)for(const b of sides)disc(p,.149*a,.149*b,.066,.078,navy,7)
    for(const a of sides)rod(p,[a*.148,.148,.084],[-a*.148,-.148,.084],.024,gold)
    k.cable(p,u=>[sin(u*7+i)*.71,u*2.11,.105],.018,i%2===0?ivory:gold,9,0)
  }
  const slider=m=>{
    box(m,0,.31,0,.58,.43,.238,chrome)
    box(m,0,.544,0,.681,.122,.28,ivory)
    box(m,0,.31,.161,.291,.424,.169,gold)
    for(const s of sides)box(m,.166*s,-.19,.333,.082,.794,.065,gold)
    box(m,0,-.536,.333,.384,.163,.089,ivory)
    box(m,0,.159,.333,.386,.139,.103,gold)
    ring(m,0,.239,.318,.12,.046,chrome,13)
  }
  const pull=moving(slider),giant=moving(slider)
  drift(pull,-1,-3.82);giant.scale.setScalar(2.52)
  const spool=moving(m=>{
    can(m,0,0,0,.281,.281,.597,0xdd3756,14,wool)
    for(const s of sides)can(m,0,s*.321,0,.348,.348,.087,ivory)
    for(let j=0;j<7;j++)can(m,0,j*.071-.214,0,.291,.292,.027,0xff4663)
    rod(m,[.151,.19,0],[.322,.679,0],.017,ivory,.008)
  })
  drift(spool,1,-10.61)
  const flare=glow(0,5.429,-16.5,12,0xfff4bb,.26)
  const stitches=flock(24,m=>{
    rod(m,[-1,0,0],[1,0,0],.041,0xe42137)
    for(const s of sides)ball(m,s,0,0,.062,.064,.059,brass,6)
  },(o,i,t,a,b)=>{
    const p=clip((b-i*.062)*1.79)*(1-smooth((b-6)*.4))
    o.position.set(0,3.12+i*.258,-17.61)
    o.rotation.z=i%2?-.46:.46;o.scale.set(p*2.8,p,p)
  })
  flock(184,m=>disc(m,0,0,0,.061,white,5),(o,i,t,a,b)=>{
    o.position.set(2.61*sin(i*7.51+t*.34),rem(i*17.358-t*.61,7),-17+rem(i*5.353+t*.51+min(a,6)*1.92,19))
    o.scale.setScalar(.28+1.19*clip(1-a/7))
  })
  tick((t,a,b,x,z,yaw,pitch)=>{
    const open=smooth(a*.46)*(1-smooth((a-8)*.38)),sew=smooth(b*.48)*(1-smooth((b-7)*.39))
    const gap=.63+1.58*smooth((pitch+.1)*.88)+.41*smooth(-z/8)
    k.readings.daylight=Math.round(gap*100)
    curtains.forEach((g,i)=>{g.position.x=sides[i]*((gap+1.826*open)*(1-.57*sew))})
    giant.position.set(0,5.451+.088*cos(t)+.894*open+sin(pitch-.16)*1.421,-16.739)
    giant.rotation.z=.101*sin(t)
    pull.position.set(-.683,1.439+.077*sin(t)-.52*sin(clip(a*.66)*PI),-3.82);pull.rotation.z=.349
    spool.position.set(.724,1.452+.065*sin(t),-10.61);spool.rotation.z=-.38+tau*smooth(b*.712)
    flare.material.opacity=(.19+.65*open)*(1-sew)
    stitches.visible=b<9
  })
  touch([-.612,1.958,-3.68],'拉开夜幕','我明明把白天留在了口袋里。','splits')
  touch([.66,1.915,-10.46],'缝上红线','别把光缝死，给做梦的人留条缝。','repairs')
  return done(2.48,15,.115)
}


export function signal(k){
  const {scene,sky,canvas,r,rand,noise,image,sign,box,disc,ring,can,ball,quad,card,floorAt,shadow,rod,moving,flock,touch,tick,drift,done,glow}=k
  sky(0x0e091b,0xb22e2a,.034,false,.114)
  const nightSky=scene.fog.color.clone(),signalSky=nightSky.clone().set(0x1b9588)
  const black=0x141524,post=0x353142,amber=0xffa71c,red=0xff2521,green=0x23ffc1
  const road=image(128,128,(x,y)=>rgb(0x383044,.55+.42*noise(x/8,y/8)+rand()*.49))
  floorAt(I,0,0,-6,108,100,white,road,32,32)
  for(let i=0;i<20;i++)floorAt(I,0,.007,5-1.38*i,3.39,.691,0xd3ae9b,k.grit,3,1)
  for(const s of sides){
    for(const d of [0,.187])floorAt(I,s*(4.925+d),.008,-7,.095,68,amber)
    for(let i=0;i<61;i++){
      const m=at(I,s*r(7,34),-.12,r(-41,16),0,.116*sin(i))
      const h=r(6.15,32),w=r(2.18,5.58)
      box(m,0,h*.5,0,w,h,3.46,i%2?0x251727:0x401f2d)
      for(let j=0;j<h*.32;j++){
        const p=at(m,0,2.31+j*2.79,0)
        for(let q=-1;q<=1;q++)if(rand()<.64){
          box(p,q*w*.312,0,1.76,.47,.717,.044,rand()<.85?0x644248:0xff9648)
          box(p,-s*(w*.5+.021),0,q,.054,.841,.426,rand()<.69?0x231c30:0xf56042)
        }
      }
    }
    for(let i=0;i<9;i++){
      const z=5-i*3.25
      can(I,3.75*s,3.75,z,.071,.124,7.54,post,8)
      box(I,2.93*s,6.88,z,1.773,.12,.143,post)
      box(I,2.29*s,6.767,z,.67,.111,.34,amber)
      shadow(I,s*3.74,z,1.82,1.23)
      for(let j=0;j<2;j++)k.cable(I,t=>[3.71*s,6.51+j*.45-.87*sin(t*PI),z-t*3.25],.034,ink,12,.031)
    }
  }
  const lamp=m=>{
    box(m,0,0,0,.961,2.523,.616,black)
    box(m,0,0,.318,.921,2.449,.044,0x332832)
    for(let j=0;j<3;j++){
      const y=.782-j*.781
      ring(m,0,y,.373,.338,.05,black,13)
      disc(m,0,y,.372,.326,[0x701421,0x503027,0x11443d][j],14)
      box(m,0,y+.341,.529,.746,.093,.513,black)
    }
    for(const s of sides)box(m,s*.469,0,.14,.054,2.494,.421,0xa77828)
  }
  const lens=c=>m=>{
    disc(m,0,0,.399,.318,c,16)
    disc(m,-.093,.083,.402,.109,tint(c,1.8),10)
    for(let j=0;j<5;j++)box(m,0,(j-2)*.108,.409,j%4?.51:.348,.022,.011,tint(c,.36))
  }
  const motion=(o,i,t,a,b,x,z,yaw)=>{
    const s=sides[i%2],j=floor(i/2),u=smooth((b-j*.074)*.52)*(1-smooth((b-7)*.36))
    const px=s*(1.85+j%3*.866),pz=3-j*2.73,py=2.05+j%4*.923
    o.position.set(px,py+.082*cos(t+i)+u*2.81,pz)
    o.rotation.set(.013*sin(t+i),atan2(x-px,z-pz),.05*sin(i+t)+s*u*.42,'YXZ')
  }
  flock(22,lamp,motion)
  const reds=flock(22,lens(red),(o,...a)=>{motion(o,...a);o.translateY(.782)})
  const greens=flock(22,lens(green),(o,...a)=>{motion(o,...a);o.translateY(-.782)})
  const head=moving(lamp),stop=moving(lens(red),0,head),go=moving(lens(green),0,head)
  head.scale.setScalar(1.633);stop.position.y=.782;go.position.y=-.782
  const beacon=glow(0,6.86,-8.7,7.5,red,.86)
  const walk=sign('WALK','#131928','#ffc045')
  const call=moving(m=>{
    box(m,0,0,0,.596,.922,.397,amber)
    card(m,0,.292,.211,.528,.214,white,walk)
    disc(m,0,-.089,.203,.234,black,15)
    ring(m,0,-.089,.215,.177,.023,ivory,13)
    ball(m,0,-.089,.228,.142,.142,.109,red,10)
    can(m,0,-.894,0,.059,.081,1,post)
    can(m,0,-1.341,0,.082,.191,.114,black)
  })
  call.position.set(-.743,1.394,-3.76)
  drift(call,-1,-3.76)
  const meter=moving(m=>{
    box(m,0,0,0,.916,.748,.298,black)
    card(m,0,0,.162,.83,.578,white,sign('00','#ff3722','#220f22','',48,32))
  })
  meter.position.set(.811,1.519,-10.82);drift(meter,1,-10.82)
  const gleam=canvas(64,64,g=>{
    const f=g.createRadialGradient(32,32,0,32,32,32)
    f.addColorStop(0,'#ffffffbc');f.addColorStop(.48,'#ffffff49');f.addColorStop(1,'#ffffff00')
    g.fillStyle=f;g.fillRect(0,0,64,64)
  },true)
  const lanes=c=>m=>{
    floorAt(m,0,0,0,.93,7.8,c,gleam)
    floorAt(m,0,.006,0,.45,4.91,c,gleam)
  }
  const trails=(o,i)=>o.position.set(sides[i%2]*(1.94+.56*sin(i)),.017,4-floor(i/2)*2.31)
  const redRoad=flock(22,lanes(red),trails),greenRoad=flock(22,lanes(green),trails)
  flock(99,m=>rod(m,[0,0,0],[-.031,.351,0],.006,ivory,.002,3),(o,i,t,a,b)=>{
    o.position.set(3.57*sin(i*6.75),rem(i*3.51-t*3.433+min(6,b)*7,7),-1-rem(i*8.4,19))
    o.scale.setScalar(.6)
  })
  tick((t,a,b,x,z,yaw)=>{
    const active=a<8
    k.readings.crossings=Math.max(0,floor(-z/2.73))
    stop.visible=reds.visible=redRoad.visible=!active
    go.visible=greens.visible=greenRoad.visible=active
    beacon.material.color.set(active?green:red)
    head.position.set(.137*sin(t),5.603+.091*sin(t),-9.79)
    head.rotation.set(.21,.31*sin(yaw),.027*sin(t))
    beacon.position.set(0,head.position.y+(active?-1.28:1.28),-8.71)
    meter.rotation.z=-tau*smooth(b)+.17*sin(z*2.29)
    scene.fog.color.copy(nightSky).lerp(signalSky,smooth(a*2)*(1-smooth((a-6)*.5)))
  })
  touch([-.618,1.951,-3.61],'按下过街键','只有你走过去，我才知道绿灯还有用。','walks')
  touch([.693,1.856,-10.63],'停住倒计时','你可以慢点走，我让这一秒再长一些。','midnights')
  return done(1.28,18,.17)
}

