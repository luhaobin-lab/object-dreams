import { PI,half,tau,sin,cos,hypot,max,min,abs,signs,white,butter,red,blue,teal,cream,ink,carrot,gold,cocoa,pine,mint,rose,skyBlue,candy,smooth,sat } from './a-workshop.js'
import { mountains,cloud,flowers,pennants,cottage,fence } from './a-country.js'

function book(k,p,c,open=false){
  const {at,box,rod}=k
  if(!open){
    box(p,0,0,0,1.54,.171,1.079,cream)
    box(p,0,0,.562,1.565,.187,.074,c)
    for(const d of signs){
      box(p,0,.102*d,0,1.61,.035,1.18,c)
      for(const x of [.579,.662])box(p,d*x,0,.603,.024,.177,.009,gold)
    }
    box(p,0,.013,.602,.563,.071,.014,gold)
  }else{
    for(const s of signs){
      const a=at(p,0,0,0,0,0,.235*s)
      box(a,s*.388,0,0,.8,.134,1.127,cream)
      box(a,s*.397,-.083,0,.842,.036,1.193,c)
      for(let i=0;i<11;i++)box(a,s*.397,.071,-.44+.091*i,i===10?.34:.567,.01,.021,ink)
    }
  }
}
export function lamp(k,p){
  const {at,disc,ball,hoop,rod,box}=k
  const shade=0xdf3f31,metal=0x4b4647
  disc(p,0,.059,0,.398,.459,.118,shade,16)
  disc(p,0,.126,0,.289,.392,.079,red,16)
  disc(p,.216,.207,.125,.045,.056,.087,cream)
  const points=[[0,.17,0],[-.329,.83,0],[.18,1.437,0]]
  for(const s of signs){
    const b=at(p,.038*s,0,0)
    for(let i=0;i<2;i++)rod(b,points[i],points[i+1],.026,metal)
  }
  for(const a of points){
    ball(p,...a,.082,.082,.082,shade,9)
    ball(p,a[0],a[1],a[2]+.074,.042,.042,.027,gold,7)
  }
  const cap=at(p,.29,1.324,0,-.02,-.133,.752)
  disc(cap,0,.132,0,.162,.166,.252,shade,14)
  disc(cap,0,-.101,0,.176,.434,.323,shade,16)
  disc(cap,0,-.276,0,.443,.435,.044,cream,16)
  ball(cap,0,-.301,0,.233,.136,.239,0xffffa9,12,undefined,1,1,false)
  disc(cap,0,.286,0,.081,.089,.069,metal)
}
export function a10(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,poly,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world,star,face,label}=k
  const domeMesh=dome(0x060d47,0x8476da,0x45377e,.026,true,[.136,.323,.091,0xfffdd3],.22)
  const floor=pattern('wood',0xb58565,0x584359),fabric=pattern('velvet',0x30457e,0x93a1cd)
  carpet(p,0,0,-6,17,27,floor,white,5,6)
  carpet(p,0,.009,-5.18,5.1,19.68,fabric,white,1.51,5.92)
  const covers=[0xa64448,0x216586,0xe5b457,0x6d5081,0x437564]
  for(const s of signs){
    const wall=at(p,7.89*s,4,-5,-s*half)
    box(wall,0,0,0,27,8,.27,0x4f5089,pattern('textile'),8,3)
    for(let j=0;j<4;j++)box(wall,0,j*2.32-3.85,1.031,26.72,.134,2.08,0x845348)
    for(let j=0;j<8;j++)box(wall,j*3.66-12.71,-.29,1,.167,7.2,2,cocoa)
    for(let j=0;j<3;j++)for(let i=0;i<78;i++){
      const c=pick(covers),x=-12.74+i*.321,h=dice(.99,2.146)
      box(wall,x,h/2+j*2.32-3.776,1.32,.319,h,1.17,c)
      for(const y of [.132,h-.136])box(wall,x,y+j*2.32-3.776,1.91,.319,.046,.039,gold)
    }
    for(let i=0;i<8;i++){
      const x=s*dice(2.97,4.48),z=4-i*2.86
      for(let j=0;j<4+i%5;j++)book(k,at(p,x,.202+j*.351,z,dice(-.438,.438),0,0,1.53),pick(covers))
      solid(x,z,2.47,1.84);shade(p,x,z,4.26,2.72,.013)
    }
    box(p,6.13*s,4,-17.98,4,8,.291,0x4b5384)
    for(const x of [2.29,4.26])box(p,s*x,4,-17.9,.206,8,.234,0xcb9363)
    for(let i=0;i<8;i++){
      const b=at(p,(4.1-i*.172)*s,4,-17.48,0,0,-.05*s)
      disc(b,0,0,0,.21,.221,8.31,i%2?0x805288:0xab6c99,8)
    }
  }
  for(const y of [1.23,5.21,7.94])box(p,0,y,-17.79,9.1,.152,.376,0xc59b79)
  box(p,0,8.036,-5,16.35,.23,26.66,0x302d5c)
  box(p,0,4,7.04,16.35,8.1,.25,0x4b5080)
  for(const z of [-6.72,-12.47]){
    for(let i=0;i<14;i++){
      const x=-5.2+i*.794,y=4.02+.117*x*x+.38*sin(i*2.78)
      rod(p,[x,8,z],[x,y,z],.018,gold)
      star(at(p,x,y,z,0,0,i*.43),0,0,0,dice(.17,.36),pick([0xffe086,0xf5b477,0xfff7bc]))
      if(i%2)glow(p,x,y,z+.139,.579,0xffc369)
    }
  }
  for(let j=0;j<5;j++)book(k,at(p,-1.419,.128+j*.243,-5.04,.28*sin(j),0,0,1.06),pick(covers))
  solid(-1.42,-5.04,1.21,1.22)
  lamp(k,at(p,-1.178,1.21,-5.04,-.11,0,0,1.16))
  const light=move(-.57,2.511,-4.68)
  glow(light,0,0,0,1.39,0xffec8a)
  const cone=pattern('enamel',0xffed9c,0xfffeda);cone.alpha=.13
  disc(at(light,.78,-1.22,0,0,0,.52),0,0,0,.18,1.25,2.92,white,16,cone)
  const beam=finish(light)
  const second=at(p,1.551,0,-10.73,-.364)
  for(let i=0;i<4;i++)book(k,at(second,0,.144+i*.29,0,.24*sin(i),0,0,1.27),pick(covers))
  book(k,at(second,0,1.283,0,0,.469,0,1.237),red,true)
  solid(1.551,-10.73,1.519,1.452)
  const library=[]
  for(let i=0;i<12;i++){
    const f=move()
    book(k,at(f,0,0,0,0,.587,0,dice(.5,.91)),pick(covers),true)
    library.push(finish(f))
  }
  const zodiac=move(0,3.82,-12.97)
  const points=[[-2,.71,0],[-1.49,.24,0],[-.431,.47,0],[.03,.07,0],[.243,-.59,0],[1.39,-.36,0],[1.36,.392,0],[.023,.083,0]]
  line(zodiac,points,.025,cream)
  for(const [x,y,z] of points.slice(0,-1)){
    star(zodiac,x,y,z,.223,butter,4)
    glow(zodiac,x,y,z+.079,.518,cream)
  }
  const seven=finish(zodiac)
  action('扳亮灯头',-.73,2.11,-4.96,'nightLight','夜里我最熟悉的声音，是你把书往枕头下塞。','别怕，我还睁着一只眼。')
  action('翻到星图',.88,1.64,-10.66,'constellation','北斗七星里的第七颗，是你画上去的。','合上书，那颗星星还会亮一整夜。')
  let mats
  tick((t,a,b,x,z,yaw,pitch)=>{
    const look=smooth((pitch+.09)*2.77)
    k.response.readingStars=look>.7&&b.on
    if(!mats){
      mats=new Set()
      k.scene.traverse(o=>{if(o.material?.vertexColors&&!o.material.transparent&&o.material.fog)mats.add(o.material)})
    }
    for(const m of mats)m.color.setRGB(.65+.79*a.value,.63+.47*a.value,.93-.23*a.value)
    beam.visible=a.value>0;beam.scale.setScalar(a.value)
    seven.visible=b.value>0
    seven.position.set(1.14*(1-b.value),1.64+b.value*(2.81+.19*sin(t)),-10.7-2.51*b.value)
    seven.scale.setScalar(.01+1.29*b.value)
    seven.rotation.z=.146*sin(t*.68)+.266*x
    seven.position.y+=1.36*look
    seven.position.x-=1.52*sin(yaw)
    library.forEach((m,i)=>{
      const f=i*2.52+t*.41
      m.position.set(2.36*cos(f),2.94+.66*sin(f)+a.value*1.05+b.value*2.1,-6.38-i*.821)
      const near=smooth((4.28-hypot(m.position.x-x,m.position.z-z))/2.13)
      m.position.y+=near*1.66
      m.rotation.set(.18*sin(t+i),f*(1-near),.321*cos(t*.8+i))
    })
  })
  return world(15,5.53,.103)
}

export function wateringCan(k,p){
  const {disc,at,hoop,rod,ball,star}=k
  disc(p,0,0,0,.417,.487,.781,0x1b9692,14)
  for(const y of [-.381,.381])disc(p,0,y,0,y>0?.442:.492,y>0?.442:.492,.052,mint,14)
  disc(p,0,.414,0,.376,.387,.027,0x184b56,14)
  hoop(p,-.053,.364,0,.389,.047,teal,16,5,PI)
  hoop(p,-.462,.046,0,.278,.047,teal,16)
  rod(p,[.337,-.21,0],[.914,.371,0],.146,teal,.059,10)
  rod(p,[.906,.369,0],[1.063,.488,0],.079,gold,.181,10)
  rod(p,[1.035,.466,0],[1.09,.508,0],.181,butter,.173,10)
  for(let i=0;i<9;i++){
    const a=at(p,0,0,.462,0,0,i*tau/9)
    ball(a,0,.148,0,.049,.102,.028,white,6)
  }
  ball(p,0,0,.457,.098,.092,.043,butter,7)
}
function sunflower(k,p){
  const {ball,at,disc,rod}=k
  rod(p,[0,0,0],[0,1.68,0],.052,pine,.037)
  for(const s of signs)ball(at(p,s*.202,.813+s*.199,0,0,0,.49*s),0,0,0,.252,.131,.091,0x449b47,6)
  const head=at(p,0,1.768,0,0,-.125)
  for(let j=0;j<12;j++){
    const petal=at(head,0,0,0,0,0,j*PI/6)
    ball(petal,0,.343,0,.089,.198,.044,j%2?butter:0xffac1d,6)
  }
  disc(at(head,0,0,0,0,half),0,0,0,.243,.259,.146,0x743d26,12)
  for(let j=0;j<8;j++)ball(head,.164*sin(j*PI/4),.164*cos(j*PI/4),.078,.028,.028,.029,gold,4)
}
function hangingPot(k,p){
  const {disc,rod,ball,at}=k
  for(const s of signs)rod(p,[s*.411,0,0],[0,1.45,0],.013,cocoa)
  disc(p,0,-.249,0,.457,.346,.497,0xc76432,10)
  disc(p,0,0,0,.495,.495,.124,0xec8d53,10)
  for(let i=0;i<8;i++){
    const a=at(p,0,0,0,i*tau/8,.25*sin(i))
    ball(a,0,.12,.357,.111,.114,.341,i%2?pine:0x73ad39,6)
    for(let j=0;j<i%4;j++)ball(a,0,-j*.182,.587,.091,.13,.114,i%2?pine:0x73ad39,5)
  }
}
export function a11(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,poly,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world,star,face,label}=k
  dome(0x23a8de,0xf9f59e,0xade9a9,.027,false,[-.174,.44,.091,cream])
  mountains(k,[0x45866a,0x79ad48,0x469961],16,-5.61,22)
  const frame=0x276a5d
  carpet(p,0,0,-6,19,30,pattern('garden',0xefd5ae,0x40855c),white,6,9)
  const canopy=pattern('enamel',0x99ecdb,0x90d7ec);canopy.alpha=.149
  const heads=[]
  for(const s of signs){
    box(p,s*6.98,3.5,-6,.09,7,30,white,canopy)
    for(let j=0;j<3;j++){
      const b=at(p,s*(3.31+j*1.364),0,-6)
      const h=.496+j*.793
      box(b,0,h/2,0,1.362,h,29,0xb5724a,pattern('wood'),2,2)
      box(b,0,h,0,1.437,.092,29,cream)
      box(b,0,h+.036,0,1.122,.087,29,cocoa)
      for(let i=0;i<11;i++){
        const x=dice(-.39,.39),z=12-i*2.52
        if(j!==0){
          for(let l=0;l<6;l++){
            const a=at(b,x,h+.07,z,l*tau/6,.71*sin(l*.72))
            ball(a,0,.46,.142,.181,.736,.227,pick([pine,0x61a43f,0x9ec92f]),6)
          }
        }else{
          const m=move(s*3.014+x,h+.062,-6+z)
          const size=dice(.82,1.77)
          sunflower(k,at(m,0,0,0,-s*.555,0,0,size))
          heads.push([finish(m),s])
        }
      }
    }
    for(let i=0;i<12;i++){
      const z=7.74-i*2.41
      box(p,s*6.97,3.38,z,.148,6.76,.143,frame)
      rod(p,[s*6.97,6.7,z],[0,9.39,z],.086,frame)
      rod(p,[s*6.97,6.7,z],[0,5.92,z],.053,frame)
      rod(p,[s*3.51,6.326,z],[0,9.39,z],.061,frame)
      const x=s*dice(.81,2.3)
      const h=dice(3.74,4.86)
      rod(p,[x,6.31,z],[x,h+1.31,z],.014,cocoa)
      hangingPot(k,at(p,x,h,z))
    }
    for(const y of [3.35,6.67])box(p,s*6.971,y,-6,.142,.136,30,frame)
    box(at(p,s*3.51,8,-6,0,0,-s*.366),0,0,0,7.42,.063,30,white,canopy)
    box(p,s*3.49,8,-6,.117,.129,30,frame)
  }
  box(p,0,9.33,-6,.173,.174,30,frame)
  for(let i=0;i<35;i++){
    const x=dice(-1.76,1.76),z=dice(-18,5)
    ball(at(p,x,.023,z,rand()*tau),0,0,0,.147,.014,.069,i%2?butter:gold,5)
  }
  const front=move(-.89,1.563,-5.27)
  wateringCan(k,at(front,0,0,0,0,.161,0,1.108))
  const jug=finish(front)
  shade(p,-.89,-5.27,1.94,1.38)
  const valve=at(p,1.33,0,-11.29,-.217)
  disc(valve,0,.66,0,.114,.143,1.32,frame,10)
  hoop(valve,0,1.426,0,.462,.066,red,18)
  for(let j=0;j<5;j++)rod(valve,[0,1.426,0],[.46*cos(j*tau/5),1.426+.46*sin(j*tau/5),0],.036,red)
  ball(valve,0,1.426,0,.13,.132,.118,gold)
  solid(1.33,-11.29,.984,.54)
  const puff=move(.3,4.28,-11.17)
  cloud(k,at(puff,0,0,0,0,0,0,1.298))
  const cloudlet=finish(puff)
  const spray=move(0,0,0)
  for(let i=0;i<95;i++){
    const t=i/94
    ball(spray,.537*sin(t*PI*3)+dice(-.089,.089),3.46*t+dice(-.155,.155),-5.7*t,.066,.09,.066,i%3?skyBlue:cream,5)
  }
  const jet=finish(spray)
  const rain=move()
  for(let i=0;i<166;i++)ball(rain,dice(-2.92,2.92),dice(0,8),dice(-18,-5),.036,.078,.042,i%2?skyBlue:white,5)
  const drops=finish(rain)
  const hedge=[]
  for(let i=0;i<5;i++){
    const a=move(-4.8+i*2.4,-.256,-19.9)
    sunflower(k,at(a,0,0,0,0,0,.08*sin(i),i%2?2.851:3.416))
    hedge.push(finish(a))
  }
  action('给云浇水',-.746,1.79,-5.08,'cloudWatered','它小时候那么小，只够给一颗豆子遮阴。','留一点水，明天还有新芽。')
  action('转开花期',.916,1.71,-11.17,'bloom','每一朵花都朝你转过来了。','低下头，是在听种子说话。')
  tick((t,a,b,x,z)=>{
    const close=smooth((3.68-hypot(x+.89,z+5.27))/2.1)
    jug.position.x=-.89-close*.94
    jug.rotation.z=.107*sin(t)-.711*a.value
    jug.position.y=1.563+.092*sin(t*1.78)+close*1.524
    jet.visible=a.value>0
    jet.position.set(1.194,.496,.086).applyEuler(jug.rotation).add(jug.position)
    jet.scale.set(1,a.value*(1-close*.412),a.value)
    cloudlet.scale.setScalar(1+.38*a.value)
    cloudlet.position.y=4.38+.138*cos(t)
    drops.visible=a.value>0
    drops.position.y=(1-a.value)*4.41-(t*2.29%4)
    k.response.facingYou=heads.filter(([m])=>hypot(z-m.position.z,x-m.position.x)<5.4).length
    heads.forEach(([m,s],i)=>{
      m.scale.y=.47+.72*b.value+.067*sin(t+i)
      m.rotation.z=s*.198*b.value+.06*sin(t+i)
      const turn=smooth((7-hypot(z-m.position.z,x-m.position.x))/3)
      m.rotation.y=max(turn,b.value)*(Math.atan2(x-m.position.x,z-m.position.z)+s*.555)
    })
    hedge.forEach((m,i)=>{m.scale.y=.23+.85*b.value+.026*sin(t+i)})
  })
  return world(17,2.35,.094)
}

export function paperPlane(k,p){
  const {poly,rod}=k
  const nose=[0,0,-1.24]
  for(const s of signs){
    poly(p,[nose,[s*.125,.017,.715],[s*.871,.223,.837]],s===1?cream:white)
    poly(p,[nose,[0,-.322,.712],[s*.125,.017,.715]],s===1?0x91bed4:0xc2daec)
    poly(p,[[s*.74,.204,.831],[s*.86,.238,.858],[s*.048,.02,-1.125]],s===1?red:blue)
    rod(p,[s*.125,.017,.715],nose,.012,0x79a4c5)
  }
}
function desk(k,p){
  const {box,pattern}=k
  for(const s of signs)for(const d of signs){
    box(p,s*.631,.47,d*.408,.061,.94,.068,0x566461)
    box(p,s*.631,.054,d*.408,.082,.108,.089,ink)
  }
  box(p,0,.684,0,1.26,.281,.789,0x915f46)
  box(p,0,.925,0,1.549,.144,1.077,white,pattern('wood',0xffd699,0x9d5a25))
  box(p,0,1.031,0,.62,.059,.761,cream)
  box(p,0,1.074,0,.63,.019,.762,blue)
}
export function a12(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,poly,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world,star,face,label}=k
  dome(0x154fc8,0x8dedff,0x93c9ff,.012,false,[.176,.47,.081,cream],.62)
  for(let j=0;j<90;j++){
    const a=j*2.4,d=dice(12,47),y=dice(-6.78,-2.64)+(j%6===0?dice(8,13):0)
    cloud(k,at(p,cos(a)*d,y,sin(a)*d-6,a,0,0,dice(1.647,4.91)))
  }
  box(p,0,-.43,-6,11,.861,31,0x9e683f)
  carpet(p,0,.012,-6,11,31,pattern('wood',0xf2c17f,0x8e4e29),white,3,7)
  carpet(p,0,.028,-6,2.721,30.72,pattern('paper',cream,0x80c5db),white,1,13)
  for(let i=0;i<22;i++){
    const z=6.48-i*1.24
    box(p,0,.036,z,.118,.009,.627,0x5493ca)
    for(const s of signs){
      box(p,s*1.23,.036,z,.041,.009,1.249,red)
      disc(p,s*1.09,.043,z,.069,.072,.019,blue,10)
    }
  }
  for(let i=-3;i<=3;i++)box(p,i*.307,.047,-14.98,.158,.009,1.769,blue)
  const seats=[]
  for(const s of signs){
    for(let i=0;i<11;i++){
      const x=3.34*s,z=6.31-i*2.27
      const a=move(x,.01,z)
      desk(k,at(a,0,0,0,.08*sin(i),0,0,1.17))
      seats.push([finish(a),x,z])
      solid(x,z,1.88,1.31)
    }
    for(let i=0;i<4;i++){
      const z=5.4-i*6.7,x=5.31*s
      disc(p,x,2.11,z,.048,.076,4.22,0x46526b,7)
      for(let j=0;j<6;j++)rod(p,[x+.32*j,4.18-.043*j,z],[x+.32*(j+1),4.18-.043*(j+1),z],.272-.027*j,j%2?cream:red,.272-.027*(j+1),9)
    }
  }
  const play=move(.74,1.72,-5.109)
  paperPlane(k,at(play,0,0,0,.79,.338,-.425,1.043))
  const hero=finish(play)
  shade(p,.74,-5.109,2.447,1.54,.061)
  const gate=at(p,-1.68,0,-12.19,.225)
  box(gate,0,.81,0,1.221,1.62,.88,0x8a5138)
  box(gate,0,1.63,0,1.484,.171,1.028,0xe3ad6b)
  box(gate,0,1.831,0,.447,.17,.374,ink)
  disc(gate,0,1.988,0,.178,.19,.175,red)
  face(gate,0,1.174,.449,1.08,.46,label('起飞',teal,cream))
  solid(-1.68,-12.19,1.54,1.043)
  const board=at(p,0,4.61,-16.52)
  box(board,0,0,0,7.34,1.71,.19,cocoa)
  face(board,0,0,.106,7.19,1.54,label('三年一班    ✈    蓝天',0x265854,cream,288,68,'FLIGHT 301      /      15:45'))
  for(const s of signs)box(board,3.52*s,-2.21,0,.135,4.66,.19,cocoa)
  const flight=[]
  for(let i=0;i<14;i++){
    const a=move()
    paperPlane(k,at(a,0,0,0,0,0,0,dice(.54,1.6)))
    flight.push(finish(a))
  }
  action('折好左翼',.69,1.83,-5.03,'takeOff','那句没敢说的话，压在我的左翅膀下面。','我想回去看一眼她的座位。')
  action('全班起飞',-.91,1.79,-12.01,'schoolFlight','放学铃一响，我们就飞过了操场。','还好没飞远，黑板上还有一道题。')
  tick((t,a,b,x,z,yaw,pitch)=>{
    // Once folded, the plane follows the visitor's gaze over the desks.
    const close=smooth((3.66-hypot(x-.74,z+5.1))/2.17)
    const heading=-sin(yaw)
    hero.position.set(.74*(1-a.value)+a.value*(x+heading*5.39),1.73+.139*sin(t)+(1-a.value)*2.11*close+a.value*(1.88+max(-.41,pitch)*3.82),-5.1*(1-a.value)+a.value*(z-5.39*cos(yaw)))
    hero.rotation.set(.09*sin(t)+a.value*pitch,(yaw-.68)*a.value,.178*sin(t*.91)+a.value*(tau-.54*heading))
    k.response.flightHeading=Math.round(yaw*180/PI)
    seats.forEach(([m,x,z],i)=>{
      const f=t*.641+i*1.529
      m.position.set(x*(1-b.value)+b.value*3.71*sin(f),.01+b.value*(4.96+1.74*sin(f)),z-b.value*5.23)
      m.rotation.set(.21*sin(t+i)*b.value,b.value*f,.53*cos(f)*b.value)
      const hit=k.blocks[i]
      hit[1]=b.value>.31?-102:z-.655
      hit[3]=b.value>.31?-101:z+.655
    })
    flight.forEach((m,i)=>{
      const f=t*.482+i*2.175
      m.position.set(4.28*cos(f),4.73+.89*sin(f*2)+a.value*1.37,-8.1-.81*i-2.85*sin(f))
      m.rotation.set(-.22+.32*sin(f),f,.41*cos(f)+a.value*PI)
    })
  })
  return world(18,4.99,.092)
}
