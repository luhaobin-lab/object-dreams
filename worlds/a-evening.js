import { PI,half,tau,sin,cos,hypot,max,min,abs,signs,white,butter,red,blue,teal,cream,ink,carrot,gold,cocoa,pine,mint,rose,skyBlue,candy,smooth,sat } from './a-workshop.js'
import { mountains,cloud,flowers,pennants,cottage,fence,pineTree } from './a-country.js'

const tangerine=0xff8716
export function orange(k,p,rind=true){
  const {ball,disc,at,rod,pattern}=k
  if(rind)ball(p,0,0,0,.738,.661,.721,tangerine,18,pattern('orange',0xffebc2,0xb64a1a),2,1)
  else for(let i=0;i<8;i++){
    const a=at(p,0,0,0,i*PI/4)
    ball(a,0,0,.32,.227,.619,.348,0xffb31c,11)
    ball(a,0,.012,.289,.219,.64,.35,cream,9)
  }
  disc(p,0,.694,0,.041,.083,.203,cocoa,7)
  ball(at(p,.269,.783,0,0,.13,.36),0,0,0,.342,.089,.171,pine,9)
  rod(p,[0,.716,.066],[.477,.84,.09],.017,0x8cc650,.003)
  ball(at(p,-.16,.771,0,0,0,-.39),0,0,0,.176,.063,.148,0x70ac49,8)
}
function slice(k,p){
  const {disc,poly,at,ball}=k
  const d=at(p,0,0,0,0,half)
  disc(d,0,0,0,.571,.571,.126,0xff7616,16)
  disc(d,0,.076,0,.507,.503,.041,cream,16)
  for(let i=0;i<8;i++){
    const a=at(p,0,0,0,0,0,i*PI/4)
    poly(a,[[0,.042,.104],[-.139,.424,.104],[0,.48,.104],[.139,.424,.104]],0xffac2f)
    ball(a,0,.217,.109,.016,.044,.009,cream,5)
  }
}
export function a13(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,poly,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world,star,face,label}=k
  dome(0x2a8ac8,0xffd788,0xffd19d,.023,false,null)
  mountains(k,[0x467a81,0x65a39f,0x869989],9,-5,41)
  carpet(p,0,-1.16,-12,114,115,pattern('wave',0xbbfdf1,0x1595af),white,17,21)
  box(p,0,-.51,-4,23,1.02,28,cream)
  carpet(p,0,.009,-4,23,28,pattern('tile',0xffe2ba,0xce7759),white,9,10)
  for(const s of signs){
    for(let i=0;i<6;i++){
      const z=7-i*4.08+(s>0?1.95:0),h=dice(6.33,11.1)
      const a=at(p,s*(5.84+.82*sin(i)),-.06,z,-s*half)
      const c=pick([0xffc378,0xf7c8a7,cream,0xe77a51])
      box(a,0,h/2,0,4.03,h,4.01,c)
      box(a,0,h,0,4.092,.331,4.32,0xb95237)
      box(a,0,1.47,2.02,1.49,2.93,.082,0x226489)
      box(a,0,1.51,2.076,1.289,2.71,.079,0x36858f)
      ball(a,.47,1.32,2.147,.067,.071,.053,gold,7)
      for(let j=0;j<2;j++){
        const b=at(a,0,4.67+j*2.64,2.055)
        box(b,0,0,0,1.53,1.93,.125,cream)
        box(b,0,0,.076,1.35,1.72,.091,0x27566b)
        box(b,0,0,.136,.068,1.72,.055,cream)
        box(b,0,0,.136,1.35,.087,.055,cream)
        for(const d of signs)for(let l=0;l<9;l++)box(b,d*.982,.822-l*.209,.061,.491,.191,.144,teal)
        box(b,0,-1.026,.433,2.9,.166,.97,cream)
        fence(k,at(b,0,-.986,.844),10,2.87,0x1c5777)
        for(let l=0;l<7;l++)ball(b,-.9+l*.311,-.329,.638,.274,.186,.218,l%3?0x4b973b:0xff5684,6)
      }
      for(let j=0;j<10;j++){
        const c=j%2?cream:i%2?red:teal
        box(at(a,-1.74+j*.384,3.21,2.778,0,.288),0,0,0,.386,.091,1.53,c)
        box(a,-1.74+j*.384,2.91,3.479,.386,.216,.061,c)
      }
      if(i%2===0){
        const b=at(a,1.48,.084,3.4)
        disc(b,0,.37,0,.438,.325,.74,0xc35835,10)
        disc(b,0,1.411,0,.056,.089,1.47,cocoa,7)
        for(let j=0;j<5;j++)ball(b,.416*cos(j*2.4),2.016+.32*sin(j*4),.371*sin(j*2.4),.544,.586,.511,0x5c9839,8)
        for(let j=0;j<9;j++)ball(b,.825*cos(j*2.4),2.016+.449*sin(j*4),.768*sin(j*2.4),.171,.164,.162,tangerine,7)
      }
    }
  }
  for(let i=0;i<4;i++)pennants(k,p,[-4.01,6.11,2-i*4.12],[4.23,5.02,2.41-i*4.12],14,1.057,[cream,teal,carrot,butter])
  const front=move(.726,1.497,-5.12)
  orange(k,front)
  const whole=finish(front)
  const naked=move()
  orange(k,naked,false)
  const fruit=finish(naked)
  shade(p,.726,-5.12,2.11,1.72,.037)
  const station=at(p,-1.49,0,-10.79,.278)
  for(let i=0;i<3;i++){
    box(station,0,.229+.39*i,0,1.29,.373,1.052,0xb3683b,pattern('wood'))
    for(const s of signs)box(station,.573*s,.229+.39*i,.552,.106,.381,.092,0xcf8342)
  }
  face(station,0,.657,.546,.949,.423,label('SUN',0xf97728,cream))
  slice(k,at(station,0,1.572,0,0,-.24))
  solid(-1.49,-10.79,1.32,1.145);shade(p,-1.49,-10.79,2.36,1.7,.032)
  const sun=[]
  for(let i=0;i<8;i++){
    const a=move(0,7.42,-21.746)
    const pts=[[0,.16,.047]]
    for(let j=0;j<=6;j++){
      const angle=(j/6-.5)*.731
      pts.push([4.276*sin(angle),4.276*cos(angle),.034])
    }
    poly(a,pts,0xffb521)
    for(let j=0;j<6;j++)rod(a,pts[j+1],pts[j+2],.161,0xff7723)
    for(const b of [pts[1],pts.at(-1)])rod(a,pts[0],b,.081,cream)
    ball(a,0,1.237,.074,.128,.311,.107,cream,7)
    sun.push(finish(a))
  }
  glow(p,0,7.42,-22,12,0xffb542)
  const peel=move(.678,1.49,-5.19)
  const edge=(t,v)=>[.89*cos(t*11.47),t*4+v*.386,.889*sin(t*11.47)-2.11*t]
  for(let j=0;j<64;j++){
    const f=j/64,g=(j+1)/64
    poly(peel,[edge(f,0),edge(g,0),edge(g,1),edge(f,1)],j%7?carrot:0xffb134)
    rod(peel,edge(f,1),edge(g,1),.028,cream)
  }
  const curl=finish(peel)
  const slices=[]
  for(let i=0;i<11;i++){
    const a=move()
    slice(k,a)
    slices.push(finish(a))
  }
  action('掀开橘皮',.701,1.61,-5.01,'peeled','你看，连太阳的皮也能一口气剥到底。','把皮留给我，明天还能再过一次夏天。')
  action('分给黄昏',-.871,1.732,-10.69,'eightWedges','最甜的这一瓣，你和妈妈一人一半。','八瓣又拼成了圆圆的一天。')
  tick((t,a,b,x,z)=>{
    const close=smooth((3.72-hypot(z+5.12,x-.726))/2.02)
    whole.position.y=1.485+.11*cos(t*1.3)+1.76*close
    whole.position.x=.726+.78*close
    whole.rotation.y=.27*sin(t)
    whole.scale.setScalar(1-a.value)
    fruit.visible=a.value>0
    fruit.scale.setScalar(a.value);fruit.position.copy(whole.position)
    fruit.rotation.y=t*.42
    curl.visible=a.value>0
    curl.position.copy(whole.position)
    curl.scale.setScalar(a.value);curl.rotation.y=.33*sin(t)+.27*x+.49*z
    k.response.peelTurns=a.on?Math.round((-z*.49-.27*x)/tau*10)/10:0
    sun.forEach((m,i)=>{
      const angle=i*PI/4+t*.028+b.value*.317
      m.rotation.z=angle
      m.position.set(-sin(angle)*b.value*2.04,7.63+cos(angle)*b.value*2.04,-21.746+.48*b.value*sin(i+t))
    })
    slices.forEach((m,i)=>{
      const f=i*2.4+t*.529
      m.position.set((2.61+b.value)*cos(f),3.86+sin(f)*.77+b.value*sin(2*f),-7.58-i*.712)
      m.rotation.set(.39*sin(t+i),.413*cos(f),f+.26*x)
    })
  })
  return world(16,1.78,.091)
}

export function mitten(k,p,side,c=red){
  const {ball,box,rod,disc,at,pattern}=k
  const yarn=pattern('wool')
  ball(p,0,.177,0,.432,.632,.231,c,14,yarn,2,1)
  box(p,0,-.229,0,.71,.348,.273,c,yarn)
  ball(at(p,.387*side,.016,0,0,0,-.63*side),0,0,0,.178,.351,.173,c,9,yarn)
  box(p,0,-.491,0,.787,.319,.406,cream,pattern('textile'))
  for(let j=0;j<8;j++)disc(p,-.359+.102*j,-.489,.19,.042,.042,.295,cream,6)
  for(let j=0;j<6;j++){
    const b=at(p,0,.241,.238,0,0,j*PI/3)
    rod(b,[0,0,0],[0,.228,-.004],.021,cream)
    for(const d of signs)rod(b,[0,.096,0],[.075*d,.163,-.006],.017,cream)
  }
  for(const y of [-.433,-.577])box(p,0,y,.243,.778,.043,.036,c)
}
function chimney(k,p){
  const {box,ball,pattern}=k
  box(p,0,.898,0,1.093,1.796,.891,white,pattern('tile',0xb15549,0x653237))
  box(p,0,1.853,0,1.32,.269,1.14,cream)
  box(p,0,1.988,0,1.03,.033,.845,0x382839)
  for(let i=0;i<5;i++)ball(p,-.568+.277*i,1.991,.474,.155,.093,.174,white,6)
}
export function a14(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,poly,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world,star,face,label}=k
  const sky=dome(0x32215f,0xffaba2,0xdb9db7,.019,true,[-.105,.395,.156,0xfff4be],.69)
  const snow=pattern('lawn',0xffeee6,0xabbcdf)
  carpet(p,0,0,-5,8.69,27,snow,white,4,11)
  box(p,0,-3.37,-5,8.69,6.72,27,0xaa6658)
  const roofs=[0x973140,0xb8515b,0x395587,0x197066]
  for(let i=0;i<43;i++){
    const a=i*2.4,r=dice(22.7,43)
    cottage(k,at(p,cos(a)*r,-7,sin(a)*r-6,a,0,0,dice(2.31,4.51)),pick([0x493a69,0x475477,0xa36b75]),pick(roofs),0xffd983,true)
  }
  for(const s of signs){
    for(let i=0;i<7;i++){
      const z=6.3-i*3.66
      if(i%2===0){
        chimney(k,at(p,s*3.2,0,z))
        solid(s*3.2,z,1.26,1.07)
        for(let j=0;j<3;j++)cloud(k,at(p,s*(3.16+.317*j),2.517+j*.811,z,0,0,0,.286+j*.098),0xe3d9e9)
      }else{
        pineTree(k,at(p,s*3.45,0,z,0,0,0,1.19),true)
        solid(s*3.45,z,1.36,1.23)
      }
    }
    fence(k,at(p,s*4.09,.006,-5,half),18,26.65,0x624052,white)
    for(let i=0;i<11;i++){
      const z=5.66-i*2.017+(s>0?.87:0)
      ball(at(p,s*.29+.421*sin(z*.79),.01,z,s*.155),0,0,0,.137,.013,.291,0x9badca,8)
    }
  }
  for(const z of [-5.59,-11.09,-16.41,3.81]){
    let prev
    for(let i=0;i<=18;i++){
      const x=-4.1+i*.455,y=3.783+.079*x*x
      if(i)rod(p,prev,[x,y,z],.015,cocoa)
      prev=[x,y,z]
      const c=pick([0xffdc7d,0xff7787,0xc9ffff])
      ball(p,x,y-.109,z,.081,.128,.092,c,6,undefined,1,1,false)
      glow(p,x,y-.109,z+.086,.276,c)
      if(i===0||i===18)box(p,x,2.44,z,.086,5.34,.124,cocoa)
    }
  }
  const a=move(.771,1.616,-5.24)
  mitten(k,at(a,0,0,0,-.178,.133,.182,1.19),-1)
  const right=finish(a)
  shade(p,.855,-5.26,1.821,1.17)
  const b=move(-1.16,1.63,-10.246)
  mitten(k,at(b,0,0,0,.167,0,-.287),1)
  const left=finish(b)
  const snowdust=[]
  for(let i=0;i<3;i++){
    const a=move()
    for(let j=0;j<104;j++)ball(a,dice(-5,5),dice(0,12),dice(-19,5),.037,.048,.037,white,5)
    snowdust.push(finish(a))
  }
  const laundry=[]
  for(let i=0;i<10;i++){
    const a=move()
    mitten(k,at(a,0,0,0,0,0,0,.775),i%2?1:-1,pick([teal,red,carrot,blue]))
    laundry.push(finish(a))
  }
  action('拍落积雪',.719,1.778,-5.117,'snowFlurry','我把雪抖下来，一眼就认出了它。','小声点，楼下的人已经睡了。')
  action('握住左手',-.841,1.705,-10.116,'together','我以为自己长大了，原来只是牵住了它。','走慢点，我们还想多牵一会儿。')
  tick((t,a,b,x,z)=>{
    const h=1.616+.117*cos(t*1.91),Y=b.value*(1.26+.31*cos(t*1.76))
    right.position.set(.771+.127*sin(t*1.46)+.14*a.pulse,h+Y+a.value*.611*(1-b.value),-5.24-6.93*b.value)
    left.position.set(-1.16+.39*b.value,h+Y,-10.246-1.924*b.value)
    const passing=smooth((3.19-hypot(z+5.24,x-.77))/2.17)
    right.position.y+=(1-b.value)*1.66*passing
    left.position.y+=1.37*smooth((3.13-hypot(z+10.24,x+1.16))/2.07)
    const squeeze=b.value*smooth((-z-5.7)/2.6)
    right.position.x-=.217*squeeze
    left.position.x+=.217*squeeze
    k.response.holdingHands=squeeze>.67
    right.rotation.z=.139*sin(t*1.71)+a.pulse*.711*sin(t*13)+b.value*.31
    left.rotation.z=-.114*cos(t*1.4)-b.value*.214
    laundry.forEach((m,i)=>{
      const f=.47*t+i*2.418
      m.rotation.set(.22*sin(t+i),.382*cos(t+i),.428*sin(f)+b.value*.712)
      m.position.set(cos(f)*3.36,4.19+.889*sin(f)+b.value*2.55,-7.51-i*.947)
    })
    snowdust.forEach((m,i)=>{
      m.position.set(.421*sin(t+i)-.2*x,-((t*(1.13+.51*i)+2.48*i)%6),0)
      m.scale.y=1+a.value*.176
      m.visible=i===0||a.value>.11
    })
    sky.material.color.setRGB(1+b.value*.34,1+.17*b.value,1-.138*b.value)
  })
  return world(15,3.81,.098)
}

function globeHouse(k,p){
  const {disc,at,ball}=k
  disc(p,0,-.253,0,.72,.603,.172,white,16)
  cottage(k,at(p,.142,-.172,-.06,-.331,0,0,.236),0xffca90,red,0xffe092,true)
  pineTree(k,at(p,-.294,-.172,.163,0,0,0,.207),true)
}
export function snowGlobe(k,p){
  const {ball,disc,hoop,star,at,pattern}=k
  const glass=pattern('enamel',0xe2ffff,0xabeeff);glass.alpha=.222
  for(const [r,y,h,c] of [[.839,-.673,.134,0x773b3f],[.764,-.473,.316,0x975042],[.79,-.321,.089,gold],[.867,-.719,.061,gold]])
    disc(p,0,y,0,r,r,h,c,18)
  for(let i=0;i<14;i++)star(at(p,0,-.487,0,tau*i/14),0,0,.763,.094,butter)
  globeHouse(k,p)
  ball(p,0,.117,0,.827,.829,.827,0xade4ff,20,glass)
  hoop(p,0,.117,0,.818,.021,0xcefbff,24,5)
  hoop(at(p,0,.117,.528,0,0,1.763),0,0,0,.544,.047,white,10,5,.924)
  ball(p,-.155,.572,.679,.081,.046,.061,white,6)
}
export function a15(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,poly,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world,star,face,label}=k
  const sky=dome(0x122153,0x70c3d7,0x7c9fd6,.026,true,[.127,.483,.105,0xffeeb2],.19)
  mountains(k,[0x92aed0,0xbcd7ec,0x6f9bc9],20,-4.5,33)
  const ice=pattern('wave',0xceeffe,0x5d9ada),snow=pattern('lawn',0xe4fafa,0xaac1e3)
  carpet(p,0,-.543,-6,128,128,ice,white,18,23)
  disc(p,0,-.27,-5,15.32,15.74,.529,white,44,snow,8,8)
  carpet(p,0,0,-5,8.71,25,snow,white,3,8)
  for(let i=0;i<20;i++){
    const a=i*tau/20,r=dice(13.87,14.5)
    const b=at(p,sin(a)*r,-.019,cos(a)*r-5,PI+a,0,0,dice(.98,1.527))
    if(i!==10)cottage(k,b,pick([red,teal,0x455b8f,0xb98356]),0x252e5b,0xffd281,true)
    else{
      disc(b,0,2.222,0,.921,1.41,4.48,0x4f6486,8)
      disc(b,0,5.58,0,0,1.211,2.72,red,8)
      disc(at(b,0,3,1.088,0,half),0,0,0,.547,.589,.129,cream,16)
      box(b,0,3.187,1.166,.071,.368,.041,ink)
      box(b,.162,3,1.169,.339,.074,.04,ink)
      star(b,0,7.11,0,.361,butter)
    }
    for(let j=0;j<2;j++)pineTree(k,at(b,1.75+j*.734,0,dice(-1.6,1.6),0,0,0,dice(.68,1.41)),true)
  }
  // Latitude bands on the inside of the giant souvenir.
  for(let j=0;j<5;j++)hoop(at(p,0,1.4+j*3.31,-5,0,half),0,0,0,Math.sqrt(17**2-(j*3.31)**2),.049,0xb8f9fb,48,5)
  for(let j=0;j<8;j++)hoop(at(p,0,1.4,-5,j*PI/8),0,0,0,17,.045,0xd2f4ff,32,5,PI)
  const northernLights=move(0,0,-29)
  const gauze=pattern('enamel',0xd5fffe,0x7ce4c2);gauze.alpha=.413
  for(let j=0;j<3;j++){
    const edge=(i,y)=>[i,8+j+2.396*sin(i*.233+j*.561)+.917*sin(i*.476)+y,2.19*cos(i*.21)+2.87*j]
    for(let i=-27;i<27;i++){
      const a=edge(i,0),b=edge(i+1,0),h=6.29+dice(-2.1,2)
      poly(northernLights,[a,b,edge(i+1,h),edge(i,h+.46)],[0xffb7ef,0x76ffee,0x8effbe][j],gauze)
      rod(northernLights,a,b,.034,mint,.034,4)
    }
  }
  const lights=finish(northernLights)
  
  const frame=move(.841,1.619,-5.38)
  snowGlobe(k,frame)
  const glass=finish(frame)
  shade(p,.841,-5.38,2.27,1.76)
  const chime=at(p,-1.437,0,-11.41,.212)
  disc(chime,0,.74,0,.168,.246,1.48,0x39486b,10)
  disc(chime,0,1.724,0,.197,.476,.555,gold,14)
  disc(chime,0,1.414,0,.516,.526,.092,butter,14)
  ball(chime,0,1.326,0,.135,.137,.14,red)
  hoop(chime,0,2.061,0,.139,.037,gold,10)
  solid(-1.437,-11.41,1.071,1.029)
  const flakes=[]
  for(let i=0;i<4;i++){
    const a=move()
    for(let j=0;j<128;j++){
      const r=dice(.026,.071)
      star(a,dice(-8,8),dice(0,13.78),dice(-19,6),r,white,j%2?4:6)
    }
    flakes.push(finish(a))
  }
  const village=move()
  for(let i=0;i<9;i++){
    const b=at(village,3.73*cos(i*tau/9),0,3.73*sin(i*tau/9),-i*tau/9,0,0,.533)
    globeHouse(k,at(b,0,0,0,0,0,0,2.79))
    glow(b,0,.54,.785,1.327,butter)
  }
  const orbit=finish(village)
  action('摇一摇小镇',.733,1.68,-5.268,'firstSnow','我把搬家那天的雪藏在了底座里。','等雪停了，我们就能看清以前的家。')
  action('敲响晚钟',-.836,1.753,-11.28,'homeward','听见了吗，整座小镇都在叫你回家。','它们会在这里等你。')
  tick((t,a,b,x,z,yaw,pitch)=>{
    glass.rotation.z=.071*sin(t)+a.pulse*.536*sin(t*12)
    const near=smooth((3.64-hypot(z+5.38,x-.84))/2)
    glass.position.y=1.577+.102*cos(t*1.56)+a.pulse*.257+near*1.94
    glass.position.x=.841+.695*near
    glass.rotation.y=.256*x
    flakes.forEach((m,i)=>{
      m.visible=i===0||a.value>.08
      m.position.set(.537*sin(t*.74+i)-x*.32,-((t*(i*.264+.744)+i*1.74)%6.87),sin(t*.639+i))
      m.rotation.y=.035*sin(t+i)
    })
    orbit.position.set(0,4.796+.294*cos(t*.721),-12.71)
    orbit.rotation.y=t*.347+b.value*PI+.21*z
    k.response.orbitDegrees=Math.round((.21*z)*180/PI)
    orbit.scale.setScalar(.97+.38*b.value+.142*sin(yaw))
    lights.position.x=2.71*sin(t*.386)+x*.292
    lights.position.y=.731*cos(t*.43)+1.452*pitch
    sky.material.color.setRGB(1+.26*b.value,1+.18*a.value,1)
  })
  return world(16,3.117,.104,3.59)
}
