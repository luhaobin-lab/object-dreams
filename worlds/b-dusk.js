import {PI,H,tau,sin,cos,abs,max,min,sqrt,floor,pow,atan2,exp,clip,smooth,rem,V,I,at,tint,mix,rgb,sides,ink,ivory,brass,white} from './b-kit.js'

export function pig(k){
  const {scene,sky,sign,grid,box,disc,ring,can,ball,quad,card,floorAt,shadow,rod,moving,flock,touch,tick,drift,done}=k
  sky(0x499f91,0xf1bd7a,.029,false,.17)
  const mint=0x256459, green=0x347b70, pink=0xff9ba9, blush=0xf45874
  floorAt(I,0,0,-6,27,32,white,grid(0xd0aa78,0xffeec5,4),8,10)
  floorAt(I,0,.006,-6,3.27,31,0xb12d46,grid(0xffd0c9,0xffded9,4,.88),2,16)
  const notes=sign('SAVINGS','#ffecab','#216456','0 1    •    1 9 8 9')
  for(const s of sides){
    box(I,s*1.54,.012,-6,.048,.01,31,brass)
    box(I,s*7,4,-6,.35,10,32,mint)
    box(I,s*4.5,.67,-6,1.8,1.34,28,green)
    box(I,s*4.5,1.382,-6,2,.1,28,ivory)
    for(let i=0;i<7;i++){
      const z=5-i*4
      const m=at(I,s*2.942,0,z)
      shadow(m,0,0,2.27,1.69)
      can(m,0,4,0,.376,.534,8,ivory,12)
      for(const j of [0,1,2]){
        const d=.763-.093*j
        for(const y of [.12+j*.18,8-j*.18])can(m,0,y,0,d,d,.184,j===1?brass:mint)
      }
      for(let j=0;j<8;j++)can(at(m,0,0,0,0,j*tau/8),.43,4.05,0,.059,.058,7.1,0xf8d399,5)
      const p=at(I,s*4.22,0,z-1.99,0,-s*H)
      card(p,0,3.63,.48,2.27,.74,white,notes)
      for(let j=-5;j<=5;j++)can(p,j*.26,2.58,0,.036,.036,2.28,brass,6)
    }
    for(let j=0;j<12;j++){
      const p=at(I,s*1.708,0,5-j*2)
      can(p,0,.49,0,.047,.058,.98,brass)
      ball(p,0,1.03,0,.09,.095,.09,ivory,7)
      can(p,0,.06,0,.113,.237,.112,brass)
      shadow(p,0,0,.64,.56,.012)
      if(j!==11)k.cable(p,u=>[0,.941-.27*sin(u*PI),-u*2],.052,0xb12d46,8,0)
    }
  }
  for(let i=0;i<10;i++)box(I,0,8.81,6-3*i,15,.7,.27,0xa38c50)
  box(I,0,3.85,-20,13,10,.51,mint)
  // Sunken vault door with a combination wheel.
  for(const [j,d] of [4.9,4.59,4.13,3.85,2.9].entries())disc(I,0,3.83,-19.7+j*.03,d,[brass,ink,green,ivory,mint][j],42)
  function wheel(m){
    ring(m,0,0,0,.447,.058,brass)
    for(let i=0;i<6;i++)box(at(m,0,0,0,i*PI/3),.244,0,0,.46,.067,.08,brass)
    disc(m,0,0,.05,.108,ink)
    disc(m,0,0,.056,.066,brass)
  }
  function bank(m){
    ball(m,0,0,0,.67,.56,.716,pink,15)
    ball(m,0,-.063,.667,.251,.152,.093,blush,12)
    for(const s of sides){
      for(const a of sides)can(m,s*.341,-.466,a*.27,.114,.086,.284,blush,7)
      ball(m,s*.087,-.064,.758,.034,.065,.015,0x7c293d,8)
      ball(m,s*.256,.105,.646,.051,.067,.034,ink,8)
      ball(m,s*.252,.124,.678,.015,.019,.009,white,6)
      ball(m,s*.373,-.069,.593,.083,.041,.025,0xff7988,7)
      const ear=at(m,s*.38,.484,.156,-s*.545)
      can(ear,0,0,0,.016,.19,.354,pink,4)
      can(ear,0,-.03,.058,.017,.13,.256,blush,4)
    }
    box(m,0,.552,0,.375,.033,.078,ink)
    ring(m,.04,.042,-.796,.135,.038,blush,12)
  }
  const coin=m=>{
    can(at(m,0,0,0,0,0,H),0,0,0,.224,.224,.073,brass,12)
    disc(m,0,0,.04,.184,0xe69318,12)
    box(m,0,0,.046,.058,.252,.012,ivory)
  }
  const big=moving(bank),pocket=moving(bank),dial=moving(wheel),safe=moving(wheel)
  drift(pocket,1,-3.81);drift(dial,-1,-10.55);dial.position.set(-.764,1.44,-10.55)
  const till=moving(m=>{
    box(m,0,.372,0,.741,.75,.652,mint)
    box(m,0,.786,0,1.016,.104,.851,brass)
    box(m,0,.108,0,.878,.168,.802,green)
    card(m,0,.487,.331,.657,.273,white,notes)
    for(let i=0;i<8;i++)can(m,.362,.865+i*.028,.334,.102,.103,.029,brass,10)
  })
  till.position.set(.748,0,-3.81);drift(till,1,-3.81)
  shadow(I,.79,-3.81,1.36,.56,.022)
  flock(148,coin,(o,i,t,a,b)=>{
    const v=clip(1-a/7),u=clip(1-b/6),q=t*.42+i*7.12+min(b,6)*1.18
    o.position.set((1.3+sin(i*5)+2.7*(1-v))*sin(q),rem(i*4.17-t*.66-min(a,7)*3.1,9)-.45,-2.3-rem(i*11.54,17))
    o.rotation.set(i+t,q*3,i*.34);o.scale.setScalar(.36+v*(i%4)*.39+u*.46)
  })
  // Crossing successive columns feeds the bank, in either direction.
  const deposit=moving(coin)
  tick((t,a,b,x,z,yaw)=>{
    const savings=rem(-z*.298+.17,1)
    deposit.position.set(.26*cos(t),6.37+2.12*(1-savings),-10.81)
    deposit.scale.setScalar(2.04*sin(PI*savings));deposit.rotation.y=yaw
    k.readings.savings=floor(max(0,-z)*.298)
    const w=exp(-a*.85)*sin(a*19)
    big.position.set(.26*cos(t),5.02+.12*sin(t),-10.81)
    big.scale.setScalar(2.78);big.rotation.set(.13,.24*sin(t)+.34*w+atan2(x,10.81+z),.24*w)
    pocket.position.set(.705+.147*w,1.31+.06*cos(t),-3.81);pocket.rotation.set(-.147,-.24,.12+w*.39);pocket.scale.setScalar(.81)
    dial.rotation.z=tau*smooth(b*.68)
    safe.position.set(0,3.83,-19.05);safe.scale.setScalar(5.02);safe.rotation.z=tau*smooth(b*.32)
    safe.position.x=-7.4*smooth((b-.6)*.72)*(1-smooth((b-7)*.32))
  })
  touch([.61,1.85,-3.69],'摇动小猪','听，大海就是这样响的。','showers')
  touch([-.67,1.93,-10.39],'转开金库','里面空了，他真的出发了。','vaults')
  return done(1.54,17,.094)
}

export function comb(k){
  const {sky,r,sign,grid,box,disc,ring,can,ball,quad,card,floorAt,shadow,rod,moving,flock,touch,tick,drift,done}=k
  sky(0x184755,0x76abb2,.056,false,.1)
  const crimson=0xc32339, teal=0x327f7d, steel=0x8e9aa1, shine=0xfff7e0
  floorAt(I,0,0,-6,11,30,white,grid(0x76b3ac,0xb4d8c4,4),6,18)
  box(I,0,5.99,-6,11,.14,30,0x93bbb0,grid(white,white,4),3,9)
  const neon=sign('PERM','#ffd9cf','#b4283d','A P P T .     6 : 3 0')
  for(const s of sides){
    box(I,s*4.86,2.96,-6,.25,6,29,0xb8d8c6,grid(white,ivory,4),4,4)
    box(I,s*4.07,.53,-6,1.28,1.02,27,teal)
    box(I,s*4,1.12,-6,1.45,.134,27,ivory)
    for(let i=0;i<6;i++){
      const z=4-3.89*i,m=at(I,s*2.15,0,z,0,-s*(1.38+.34*sin(i)))
      shadow(m,0,0,2.18,1.46)
      can(m,0,.097,0,.26,.49,.16,steel)
      can(m,0,.494,0,.101,.14,.77,ink)
      box(m,0,.836,0,1.02,.24,.894,crimson)
      box(m,0,.705,0,1.046,.075,.923,steel)
      box(at(m,0,1.223,-.398,-.021,0,-.18),0,0,0,.992,.97,.204,crimson)
      for(const q of sides){
        box(m,q*.485,1.137,0,.101,.092,.827,ivory)
        box(m,q*.485,1.02,.31,.06,.22,.058,steel)
      }
      ball(m,0,1.852,-.512,.306,.189,.111,crimson)
      const mirror=at(I,s*4.66,0,z,0,-s*H)
      box(mirror,0,2.52,0,2.29,2.61,.089,teal)
      box(mirror,0,2.56,.054,2.064,2.36,.041,0x456476)
      quad(mirror,[-1,1.4,.088],[-.43,1.4,.088],[.856,3.71,.088],[.216,3.71,.088],0x82adb7)
      for(let j=0;j<9;j++){
        const v=j%3
        can(mirror,(j-4)*.298,1.35,-.012+.56,.074,.085,.303+v*.063,[crimson,0x3c6666,ivory][v],7)
        can(mirror,(j-4)*.298,1.53+v*.031,.548,.04,.04,.092,ink,7)
        ball(mirror,(j-4)*.245,3.998,.095,.08,.08,.08,shine,6)
      }
    }
  }
  for(let i=0;i<6;i++){
    const z=4-4*i
    box(I,0,5.65,z,2.67,.182,.58,teal)
    for(const s of sides)box(I,0,5.553,z+s*.13,2.4,.063,.14,shine)
  }
  for(const s of sides)box(I,0,2.42,-6+s*13.43,10,7.22,.22,teal)
  card(I,0,3.76,-17.6,3.61,1.31,white,neon)
  const teeth=m=>{
    box(m,0,.176,0,1.21,.118,.075,crimson)
    for(let i=0;i<19;i++){
      const x=(i-9)*.061
      box(m,x,0,0,.039,.3,.056,i%6?crimson:0xff745f)
      can(m,x,-.171,0,.022,.009,.102,crimson,4)
    }
    for(const s of sides)box(m,s*.575,-.033,0,.064,.446,.083,crimson)
  }
  const red=moving(teeth),crown=moving(teeth)
  drift(red,-1,-3.73)
  const scissors=moving(m=>{
    for(const s of sides){
      ring(m,s*.153,-.31,0,.124,.032,brass,12)
      rod(m,[s*.125,-.189,0],[-s*.179,.536,0],.06,ivory,.004)
    }
    disc(m,0,.062,.05,.045,ink)
  })
  scissors.position.set(.711,1.48,-10.71);drift(scissors,1,-10.71)
  // Strands are continuous strips laid across the floor, then drawn into a ceiling vortex.
  const locks=sides.map(s=>moving(m=>{
    for(let i=0;i<60;i++){
      const n=r(.77,1.42),z=r(-17,3),shade=pickHair(i)
      function point(u,v){
        const a=i*7+u*14.67,fr=smooth((u-.04)*1.2)
        return [s*(1.66+.62*cos(a)+n*.32*sin(u*12)+.4*fr)+v,.031+i*.00084+fr*(5.38+.23*sin(a)),z+cos(u*4+i)*2.33+v*.84]
      }
      for(let j=0;j<31;j++)quad(m,point(j/31,0),point((j+1)/31,0),point((j+1)/31,.058),point(j/31,.058),tint(shade,.78+.56*sin(j*.45+i)))
    }
  }))
  function pickHair(i){return [0x171322,0x392439,0x171626,0x713948,0x252031][i%5]}
  tick((t,a,b,x,z,yaw)=>{
    k.readings.combedSide=sin(yaw)>.22?-1:sin(yaw)<-.22?1:0
    locks.forEach((o,i)=>{
      const s=sides[i]
      o.position.x=s*(.09*sin(t)+1.45*clip(1-a/6)+1.56*max(0,-s*sin(yaw)))
      o.position.y=(1-smooth((b-5)*.47))*smooth(b*.83)*5.76
      o.rotation.y=.042*cos(t*.8)
    })
    crown.scale.setScalar(4.64);crown.position.set(0,4.278+.157*sin(t)-.71*sin(clip(a*.63)*PI),-8.32)
    crown.rotation.z=.092*cos(t*.72)-.24*sin(yaw)
    red.position.set(-.69,1.416+.11*cos(t)+.28*exp(-a)*sin(a*8),-3.73);red.rotation.z=-.68+.48*exp(-a)*sin(a*7)
    scissors.rotation.z=.3+tau*smooth(b)
  })
  touch([-.601,1.91,-3.6],'梳开头发','她说只剪一寸，怎么也梳不到发尾。','partings')
  touch([.67,1.98,-10.61],'剪断发丝','我认得那缕白发，三十年前它还是黑的。','cuts')
  return done(1.33,16,.074)
}


export function flute(k){
  const {sky,hills,noise,image,r,pick,box,disc,ring,can,ball,quad,card,floorAt,shadow,rod,moving,flock,touch,tick,drift,done,glow}=k
  sky(0x12328d,0xf99693,.025,true,.36)
  hills(0,0x6b5282,38,20);hills(-2,0x382b6f,31,13)
  const jade=0x44cda7,blue=0x1556ad,clay=0xd46833
  const lake=image(96,96,(x,y)=>rgb(0x775ea8,.65+.68*noise(x/16,y*.68)+.2*noise(x/5,y*.4)))
  floorAt(I,0,-.33,-6,100,96,white,lake,10,18)
  for(let j=0;j<37;j++){
    const z=7-j*.768
    box(I,0,-.311,z,r(3.23,4.19),.56,.746,0x6a4674,k.wood,2,.26)
    for(const s of sides)box(I,s*1.36,.006,z,.019,.028,.711,ivory)
  }
  for(const s of sides){
    for(let i=0;i<176;i++){
      const m=at(I,s*r(1.9,11),-.39,r(-23,6),r(-.27,.27))
      const h=r(.49,3.12)
      rod(m,[0,0,0],[0,h,0],.032,i%2?0x7d8046:jade,.014,4)
      ball(m,0,h,0,.062,.32,.051,i%4?0xffb26b:ivory,5)
      quad(m,[0,.13,0],[s*.29,h*.69,.04],[s*.36,h*.75,0],[.01,.47,.086],0x708351)
    }
  }
  const bird=(m,color)=>{
    ball(m,0,0,0,.478,.253,.231,color,9)
    ball(m,-.344,.17,0,.18,.17,.174,color,7)
    rod(m,[-.427,.141,0],[-.714,.162,0],.084,brass,.007,5)
    for(const s of sides){
      ball(m,-.374,.213,s*.142,.033,.034,.016,ink,6)
      const u=at(m,.34,.12,s*.087,.25,s*.31)
      ball(u,.205,0,0,.32,.072,.078,color,6)
      quad(m,[-.15,.065,.12*s],[.437,.267,.768*s],[.636,.217,.614*s],[.23,.014,.082*s],ivory)
    }
  }
  const instrument=m=>{
    ball(m,0,0,0,.634,.361,.331,blue,15)
    rod(m,[.217,.046,0],[.701,.256,0],.18,blue,.067)
    rod(m,[-.139,.172,0],[-.393,.551,0],.161,0x1a67bf,.103)
    rod(m,[-.397,.526,0],[-.422,.575,0],.117,brass,.117)
    for(let i=0;i<8;i++){
      const x=(i%4-1.5)*.195,y=i<4?.079:-.093,z=.34*sqrt(1-(x/.634)**2-(y/.36)**2)
      disc(m,x,y,z,.061,ink,10);ring(m,x,y,z,.061,.008,0x85e0ee,10,3)
    }
    for(let i=0;i<13;i++)disc(m,(i-6)*.046,-.207+.028*sin(i),.282,.014,brass,5)
  }
  const giant=moving(m=>{
    bird(m,0x7fdacf)
    for(let j=0;j<4;j++){
      const x=(j-1.5)*.122
      disc(m,x,.023,.241,.034,blue,10)
      ring(m,x,.023,.241,.036,.006,ivory,9,3)
    }
    for(const s of sides)for(let i=0;i<6;i++){
      const p=at(m,.127,.173,s*.224,.168-i*.117,s*(.74+i*.103),0)
      ball(p,.324,.064,0,.457,.051,.073,i%2?0xd7edcc:ivory,7)
    }
  }),blown=moving(instrument),flight=moving(m=>bird(m,ivory))
  drift(blown,-1,-3.73);drift(flight,1,-10.67)
  const sun=glow(0,6,-20,18,0xffdd8e,.45);disc(I,0,6,-22,4.73,0xffc469,43)
  const formation=V()
  flock(44,m=>bird(m,ivory),(o,i,t,a,b,x,z)=>{
    const ang=i*2.28+t*.31-min(6,a)*1.22,call=clip(1-b/6),rad=(3.27+i%8*.96)*(1-.58*call)
    o.position.set(cos(ang)*rad,3.4+sin(i*2.31)*1.42+.42*sin(t+i)+.87*call,-11+sin(ang)*rad)
    const home=smooth((-z-2.6)/7)*(1-call)
    const row=floor(i/2)
    o.position.lerp(formation.set(sides[i%2]*(.321+row*.496),2.96+cos(row+t)*.156,-17.7+row*.572),home)
    o.rotation.set(.34*cos(t+i),(1-home)*(ang-H+(a<6?PI:0))-home*H,.247*sin(t*2+i))
    o.scale.setScalar(.64+i%3*.19)
  })
  flock(9,m=>ring(m,0,0,0,1,.011,ivory,32,4),(o,i,t,a,b)=>{
    const f=rem(i*.119+t*.262,1)
    o.scale.setScalar((clip(1-a/7)+clip(1-b/7))*f*5.2)
    o.position.set(0,5.16,-12+8*f);o.rotation.y=.32*sin(t)
  })
  tick((t,a,b,x,z)=>{
    k.readings.formation=smooth((-z-2.6)/7)>.53
    giant.position.set(.19*sin(.61*t),5.416+.23*sin(t),-11.73)
    giant.scale.setScalar(3.83+.35*exp(-a*.64)*sin(a*8));giant.rotation.set(.12,.454+.311*sin(t*.62),.15*sin(t*.58))
    blown.position.set(-.71,1.47+.079*cos(t),-3.73);blown.rotation.z=-.29
    flight.position.set(.72,1.53+.131*sin(t*2),-10.67);flight.rotation.y=.54+tau*smooth(b)
    lake.offset.y=.06*sin(t*.56);sun.material.opacity=.33+.5*clip(1-b/5)
  })
  touch([-.61,1.92,-3.59],'吹响陶笛','它们掉头的那一刻，我也闻到了芦苇的味道。','whistles')
  touch([.703,1.86,-10.53],'唤回候鸟','去年走失的那只，正落在我的肩头。','returns')
  return done(1.42,17,.108)
}

export function key(k){
  const {sky,r,pick,grid,box,disc,ring,can,ball,quad,card,floorAt,shadow,rod,moving,flock,touch,tick,drift,done,glow}=k
  sky(0x22636c,0xb9dbbc,.032,false,.62)
  const gold=0xffc453,shade=0x775141,stone=0x81756d
  floorAt(I,0,0,-7,3.29,31,white,grid(0x869798,0xbaa985,4),1.43,13)
  box(I,0,-.231,-7,3.31,.45,31,shade)
  const skeleton=m=>{
    ring(m,0,.333,0,.264,.055,gold)
    for(const s of sides)ring(m,s*.173,.469,0,.136,.037,0xffe287,13)
    can(m,0,-.229,0,.054,.061,.711,gold)
    for(const y of [.074,-.019,-.432])can(m,0,y,0,.098,.097,.057,shade)
    box(m,.146,-.547,0,.241,.128,.08,brass)
    for(const x of [.109,.248])box(m,x,-.647,0,.055,.115,.087,gold)
  }
  const latch=m=>{
    ring(m,0,.25,0,.329,.086,gold)
    box(m,0,-.163,0,1.014,.746,.263,0xb06e2d)
    box(m,0,-.162,.132,.893,.623,.031,gold)
    for(const s of sides)for(const j of sides)disc(m,.389*s,-.163+j*.251,.158,.027,shade,6)
    disc(m,0,-.092,.161,.116,ink)
    quad(m,[-.097,-.354,.166],[.097,-.354,.166],[.052,-.137,.166],[-.052,-.137,.166],ink)
  }
  const giant=moving(latch),small=moving(skeleton),lock=moving(latch)
  drift(small,1,-3.88);drift(lock,-1,-10.66)
  function stairs(m){
    for(let i=0;i<15;i++){
      box(m,0,.26*i,-i*.418,1.632,.316,.438,stone)
      box(m,0,.26*i+.187,-i*.418,1.645,.064,.444,ivory)
      for(const s of sides)can(m,s*.744,.26*i+.68,-i*.418,.024,.036,.956,shade,5)
    }
    for(const s of sides)rod(m,[s*.744,1.15,0],[s*.744,4.79,-5.85],.06,gold)
  }
  flock(26,stairs,(o,i,t,a,b,x,z,yaw)=>{
    const s=sides[i%2],j=floor(i/2),f=smooth(a/2)*(1-smooth((a-6)/3))
    o.position.set(s*(2.26+j%3*2.73),.9+(j%4)*2.69+(j>12?-7:0),-20+rem(7*j,26))
    o.rotation.set(0,-s*(.47+(j%3)*.39+f*1.44+.28*sin(yaw+j+z*.733)),i%6===1?PI:0)
  })
  for(const side of sides){
    for(let i=0;i<36;i++){
      const m=at(I,side*r(7,23),r(-9,13),r(-37,9),0,r(-1,1))
      box(m,0,-11,0,3,22,3,i%2?0x66575a:0x9d897c)
      for(let j=0;j<7;j++)box(m,0,-.6-j*1.97,1.527,2.73,.776,.111,i%3?0x3b3b47:ivory)
    }
    for(let j=0;j<8;j++){
      const p=at(I,side*1.513,0,5-j*3)
      can(p,0,.44,0,.049,.067,.88,shade,8)
      ball(p,0,.935,0,.085,.093,.085,gold,7)
    }
    box(I,side*1.51,.824,-6,.092,.071,23,shade)
  }
  flock(24,skeleton,(o,i,t,a,b)=>{
    const u=smooth(b*.63)*(1-smooth((b-5)*.42)),j=i*2.33+t*.31
    o.position.set((sides[i%2]*3.4+sin(i*7)*2)*(1-u)+2.34*cos(j)*u,6.47+cos(j)*3.37-2.96*u,-3-(i%16))
    o.rotation.set(.3,u*PI*1.76,i*.23+j*u)
    o.scale.setScalar(.57+i%4*.28)
  })
  tick((t,a,b,x,z,yaw)=>{
    k.readings.floor=floor((-z+3)*.733/PI)
    giant.position.set(0,5.71+.18*cos(t*.73),-11.46)
    giant.rotation.set(-.071,.25*cos(.43*t)+tau*smooth(b*.43),.079*sin(t));giant.scale.setScalar(4.26)
    small.position.set(.654,1.44+.109*sin(t),-3.88)
    small.rotation.z=.428+tau*smooth(a)+.31*sin(z*.733)
    lock.position.set(-.765,1.54+.052*cos(t),-10.66);lock.scale.setScalar(.813);lock.rotation.y=.22+tau*smooth(b)
  })
  touch([.61,1.97,-3.7],'转动钥匙','我还能凭手感认出三楼左边第二间。','turns')
  touch([-.657,1.91,-10.5],'打开挂锁','搬空的房间里，钥匙比人多。','unlocks')
  return done(1.29,17,.147)
}


export function tin(k){
  const {scene,sky,noise,image,r,pick,sign,box,disc,ring,can,ball,quad,card,floorAt,shadow,rod,moving,flock,touch,tick,drift,done,glow}=k
  sky(0x37c8be,0x065173,.061,false,.18)
  const steel=0xb8d9da,navy=0x102d52,copper=0xf65a34,gill=0x20829c
  const water=image(128,128,(x,y)=>{
    const l=abs(noise(x/16,y/16,8)+noise(x/8,y/8,16)*.28-.62)
    return rgb(0x1fabc3,.54+noise(x/16,y/16,8)*.39+exp(-l*34)*.72)
  })
  floorAt(I,0,9.83,-6,66,71,white,water,12,12)
  floorAt(I,0,-.89,-6,80,80,0x68cfdc,water,18,17)
  floorAt(I,0,0,-6,4.12,29,white,k.grid(0x23456b,0x173455,4),2,12)
  for(const s of sides){
    box(I,s*1.986,.06,-6,.162,.15,29,0xffc841)
    for(let j=0;j<72;j++){
      const m=at(I,s*r(2.2,13),-.9,r(-23,6),r(-.24,.24))
      const h=r(.6,3.91),c=pick([0xff7873,0x178583,0x2f9884])
      can(m,0,h*.5,0,.061,.131,h,c,6)
      for(let i=0;i<3;i++){
        const x=sides[i%2]*r(.256,.552)
        rod(m,[0,h*.21*(i+1),0],[x,h*.21*(i+1)+.32,0],.087,c,.058)
        can(m,x,h*.21*(i+1)+.528,0,.057,.072,.43,c,5)
      }
    }
  }
  for(let i=0;i<9;i++){
    const z=5-i*3.01
    ring(I,0,1.41,z,2.87,.143,navy,32)
    ring(I,0,1.41,z+.114,2.87,.05,steel,32)
    for(const s of sides)box(I,2.76*s,1.41,z,.43,.688,.39,steel)
    if(i%2===1)glow(0,4.16,z,4.48,0x59f3f0,.24)
  }
  const label=sign('SARDINES','#ffedad','#dd4334','N O .   1 0     /    1 9 9 1')
  const tinBody=m=>{
    can(m,0,0,0,.477,.477,.69,copper,20)
    for(const s of sides){
      can(m,0,.343*s,0,.511,.511,.055,steel,20)
      can(m,0,.269*s,0,.493,.493,.04,ivory,20)
    }
    can(m,0,.378,0,.453,.453,.012,navy,20)
    card(m,0,0,.489,.936,.372,white,label)
  }
  const lid=m=>{
    can(m,0,0,.469,.486,.486,.034,steel,24)
    for(const d of [.407,.317])ring(at(m,0,.021,.469,0,0,-H),0,0,0,d,.016,0x81999b)
    ring(at(m,0,.06,.631,0,0,-H),0,0,0,.13,.038,ivory)
    box(m,0,.052,.462,.105,.055,.18,0x90b7c5)
  }
  const fish=(m,c)=>{
    ball(m,0,0,0,.755,.287,.192,c,9)
    ball(m,.074,-.102,0,.572,.162,.194,ivory,8)
    for(const s of sides){
      ball(m,.449,.067,.148*s,.071,.073,.028,ivory,7)
      ball(m,.463,.073,.166*s,.045,.047,.029,ink,7)
      quad(m,[-.58,.068*s,0],[-.943,.289*s,.012],[-.908,0,0],[-.58,-.051*s,0],copper)
      quad(m,[.056,.248*s,0],[-.294,.398*s,.014],[-.237,.224*s,0],[.016,.204*s,0],gill)
      for(let j=0;j<4;j++)box(at(m,-.337+j*.126,.067,s*.18,-.243),0,0,0,.036,.139,.017,navy)
    }
  }
  for(const s of sides)for(let j=0;j<5;j++){
    const m=at(I,s*4.45,r(.57,2.82),4-j*5.2,r(-.5,.5),-s*1.05,.27,r(1.8,3.38))
    tinBody(m)
  }
  const can1=moving(tinBody),top=moving(lid,0,can1),sardine=moving(m=>fish(m,copper))
  drift(can1,-1,-3.8);drift(sardine,1,-10.77)
  const shoal=flock(34,m=>fish(m,gill),(o,i,t,a,b)=>{
    const u=clip(1-a/7),v=clip(1-b/7),q=i*2.42+t*.61+min(a,6)*.79
    o.position.set((2.32-u*.81)*sin(q),3.02+.499*cos(q)+.35*sin(i)-v*.88,-4-rem(i*.866+t*.42+min(b,7)*2,15))
    o.rotation.set(.06,q,sin(q+i)*.275)
    o.scale.setScalar(.26+.293*u+.41*v)
  })
  flock(60,m=>ring(m,0,0,0,.082,.009,0x94f6ef,7,3),(o,i,t,a)=>{
    const f=clip(1-a/6)
    o.position.set(-.724+sin(11*i+t)*2,rem(i*4.234+t*.61+min(6,a)*1.83,6),-2-rem(i*17.78,16))
    o.scale.setScalar(.37+.72*f)
  })
  flock(10,m=>fish(m,0xffb941),(o,i,t,a)=>{
    const u=clip((a-i*.17)*.31)
    o.position.set(-.66+u*(1.8+sin(i*7)),1.72+smooth(u*3)*1.19+.48*sin(u*7),-3.85-u*7.8)
    o.rotation.set(0,u*H,.66*(1-u))
    o.scale.setScalar(.42*sin(PI*u))
  })
  const whale=moving(m=>fish(m,0x125574))
  const color1=scene.fog.color.clone(), color2=color1.clone().set(0x22c2cb)
  tick((t,a,b,x,z,yaw,pitch)=>{
    k.readings.depth=Math.round(max(0,-z)*6)
    scene.fog.color.copy(color1).lerp(color2,smooth(b*.73)*(1-smooth((b-5)*.5)))
    can1.position.set(-.713,1.34+.073*cos(t),-3.8);can1.rotation.set(.43,.19,-.22)
    top.position.set(0,.391,-.469);top.rotation.x=-1.94*smooth(a*1.6)*(1-smooth((a-7)/2))
    sardine.position.set(.747,1.48+.109*sin(t*2),-10.77);sardine.rotation.set(0,PI+tau*smooth(b),-.127)
    sardine.scale.setScalar(.637)
    whale.position.set(8*sin(.25*t)-4*sin(yaw),6.613+cos(.34*t),-9.15+z*.63);whale.rotation.y=cos(t*.25)<0?PI:0;whale.scale.setScalar(5.43)
    water.offset.set(.028*t,.017*cos(t))
    shoal.rotation.z=.14*sin(t)+.28*sin(z*.64)+.48*sin(yaw)
  })
  touch([-.647,1.83,-3.62],'扯开拉环','这一声响，够它们等上三十年。','openings')
  touch([.653,1.79,-10.59],'放走沙丁鱼','你游吧，回家不用再按个头排队了。','tides')
  return done(1.81,17,.081)
}

