import { PI,half,tau,sin,cos,hypot,max,min,abs,signs,white,butter,red,blue,teal,cream,ink,carrot,gold,cocoa,pine,mint,rose,skyBlue,candy,smooth,sat } from './a-workshop.js'
import { mountains,cloud,fence,flowers,pennants,cottage } from './a-country.js'

const indigo=0x1958b9,ivory=0xfffdea
export function teapot(k,p){
  const {ball,at,hoop,rod,disc}=k
  hoop(p,-.56,.05,0,.31,.074,indigo)
  hoop(p,-.56,.05,.014,.308,.058,ivory)
  ball(p,0,0,0,.61,.474,.55,ivory,18)
  for(const [h,r,c] of [[-.44,.313,indigo],[-.397,.34,ivory],[.332,.44,indigo],[.391,.431,ivory],[.41,.422,indigo]])
    disc(p,0,h,0,r,r,.042,c,18)
  ball(p,0,.454,0,.413,.105,.413,ivory,14)
  disc(p,0,.562,0,.084,.089,.125,indigo,10)
  ball(p,0,.625,0,.123,.085,.119,indigo)
  rod(p,[.34,-.08,0],[.741,.124,0],.208,ivory,.091,10)
  rod(p,[.714,.092,0],[.94,.435,0],.102,ivory,.088,10)
  rod(p,[.903,.383,0],[.968,.446,0],.081,indigo,.115,10)
  for(let i=0;i<8;i++){
    const b=at(p,0,0,0,i*PI/4)
    for(let j=0;j<6;j++){
      const a=at(b,0,0,.545,0,0,j*PI/3)
      ball(a,0,.102,-.017,.041,.095,.027,indigo,6)
    }
    ball(b,0,0,.56,.049,.049,.019,gold,7)
  }
}
function koi(k,p,c){
  const {ball,poly,at}=k
  ball(p,0,0,0,.57,.225,.2,cream,9)
  ball(p,.18,.082,0,.22,.17,.19,c,7)
  ball(p,-.172,.042,0,.125,.164,.196,c,6)
  for(const s of signs){
    ball(p,.38,.038,s*.131,.04,.049,.046,ink,6)
    poly(p,[[-.47,0,0],[-.89,s*.33,0],[-.76,0,0]],c)
    poly(p,[[.03,-.049,.13*s],[.27,-.036,.13*s],[-.095,-.214,.398*s]],carrot)
  }
}
export function a01(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,poly,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world}=k
  dome(0x259dce,0xffeab4,0xa5e8d5,.023,false,[.147,.526,.102,0xfff8bf])
  mountains(k,[0x328e85,0x479f95,0x4fbfaf,0x58b8a4],16,-5)
  carpet(p,0,-.39,-6,124,124,pattern('wave',0xe3fff4,0x3dabb0),white,14,19)
  box(p,0,-.31,-5,5.24,.61,27,0x69816f)
  carpet(p,0,0,-5,5.24,27,pattern('garden',0xffe9c5,0x4ba087),white,2,10)
  for(const s of signs){
    const b=at(p,s*2.54,0,-5,half)
    fence(k,b,16,26,0xb64a29,0x9d3024)
    box(b,0,.984,0,26,.052,.18,gold)
    for(let i=0;i<10;i++){
      const a=at(p,s*dice(6,23),-.4,dice(-26,12),dice(-1,1),0,0,dice(1.4,3.4))
      rod(a,[0,0,0],[0,2.7,0],.19,cocoa,.088)
      for(let j=0;j<6;j++){
        const x=dice(-1,1),z=dice(-1,1),y=dice(2.14,3.41)
        rod(a,[0,.85,0],[x,y,z],.081,cocoa,.025)
        ball(a,x,y,z,.93,.58,.88,pick([0xffadba,0xf78697,0xffcfca]),7)
      }
    }
    for(let i=0;i<52;i++){
      const b=at(p,s*dice(2.78,16),-.352,dice(-23,8),rand()*tau,0,0,dice(.46,1.54))
      disc(b,0,0,0,.59,.58,.035,pick([0x459e72,0x72c97d,0x258978]),9)
      if(i%3===0)for(let j=0;j<7;j++)ball(at(b,0,0,0,j*tau/7,-.6),0,.016,.215,.084,.1,.24,0xff9bb9,5)
    }
    for(let i=0;i<7;i++){
      const z=4-3.6*i
      box(p,s*2.53,1.6,z,.131,1.75,.14,cocoa)
      const a=at(p,s*2.53,2.54,z)
      ball(a,0,0,0,.305,.405,.305,0xff643a)
      for(const dir of signs)disc(a,0,dir*.355,0,.18,.18,.066,gold)
      rod(a,[0,-.42,0],[0,-.67,0],.04,butter)
      glow(a,0,0,.295,.53,0xffbc6b)
    }
  }
  for(let i=0;i<3;i++){
    const a=at(p,0,0,-6.5-i*5.1)
    for(const s of signs){
      box(a,s*2.26,2.94,0,.241,5.88,.248,0xd04626)
      box(a,s*2.26,.45,0,.31,.89,.32,0x4a4944)
      box(a,s*2.26,5.36,0,.35,.44,.32,gold)
    }
    box(a,0,4.77,0,5.75,.246,.214,0xcf3922)
    box(a,0,5.64,0,6.62,.287,.418,0xb63922)
    box(a,0,5.84,0,6.78,.19,.52,0x2f5151)
    for(const s of signs)box(at(a,3.74*s,5.981,0,0,0,s*.28),0,0,0,.87,.192,.532,0x2f5151)
  }
  const pot=move(-.86,1.52,-5.22)
  teapot(k,at(pot,0,0,0,-.03,.09,.056,1.053))
  const jug=finish(pot)
  shade(p,-1,-5.04,2.33,1.66)
  const basin=at(p,1.44,0,-10.64)
  disc(basin,0,.49,0,.31,.52,.98,0x396564,12)
  disc(basin,0,1.19,0,.723,.36,.46,cream,16)
  disc(basin,0,1.42,0,.74,.706,.077,indigo,16)
  disc(basin,0,1.463,0,.672,.676,.016,0xaa5f1a,16)
  shade(p,1.44,-10.64,1.94,1.79);solid(1.44,-10.64,1.3,1.3)
  const stream=move(.05,2.1,-5)
  for(let i=0;i<58;i++){
    const t=i*.128
    ball(stream,.4*sin(2*t)+.1*cos(i),t,-.94*t+.24*sin(i),.079,.145,.095,i%4?gold:butter,6)
  }
  const drops=finish(stream),spout=drops.position.clone().set(.977,.525,.074)
  const school=[]
  for(let i=0;i<13;i++){
    const m=move();koi(k,at(m,0,0,0,0,0,0,dice(.72,1.61)),i%3?red:carrot)
    school.push(finish(m))
  }
  const petals=move()
  for(let i=0;i<176;i++)ball(petals,dice(-5.5,5.5),dice(0,5),dice(-21,4),.066,.02,.043,pick([ivory,rose]),5)
  const snow=finish(petals)
  action('倒一壶春茶',-.82,1.91,-5.15,'pouring','爷爷总说，第一杯要先敬给天。','他已经喝完了，还要续一杯吗？')
  action('请锦鲤喝茶',.89,1.68,-10.52,'teaParty','我认得这条鱼，它去年还是一片茶叶。','它又躲回我的壶底了。')
  tick((t,a,b,x,z,yaw,pitch)=>{
    const raise=smooth((3.11-hypot(z+5.22,x+.86))/1.61)
    jug.position.y=1.49+.1*sin(t*1.4)+a.value*.35+raise*1.78
    jug.position.x=-.86-.54*raise
    k.response.raised=raise>.5
    jug.rotation.z=.07*sin(t)-a.value*.34
    drops.position.copy(spout).applyEuler(jug.rotation).add(jug.position)
    drops.visible=a.value>0
    drops.scale.set(.5+a.value*.57,max(.001,a.value),max(.001,a.value))
    drops.rotation.y=sin(t)*.14
    snow.position.set(.7*sin(t*.42),-.62+.58*cos(t*.62),0)
    school.forEach((m,i)=>{
      const phase=i*2.4+t*.37-.67*yaw
      const jump=(t*.34+i*.13)%1,H=sin(PI*jump)
      m.position.set((1-b.value)*3.34*cos(phase)+b.value*(1.48-3.78*jump+.32*x*H),
        (1-b.value)*(3.71+.96*sin(phase*1.3))+b.value*(1.47+(3.39+1.28*pitch)*H),-7.94-i*.91+b.value*(-2.82+i*.91-3.91*jump))
      m.rotation.set(.12*sin(phase),PI+b.value*.38+.33*sin(phase),.25*sin(t+i)-b.value*cos(jump*PI))
    })
  })
  return world(16,2.04,.09)
}

export function parasol(k,p,c=butter,other=cream){
  const {ball,disc,at,rod,poly,hoop}=k
  const polar=(u,r,y)=>[cos(u)*r,y,sin(u)*r]
  for(let j=0;j<12;j++){
    const a=j*PI/6,b=a+PI/6,tint=j%2?c:other
    const x=polar(a,.545,.288),y=polar(b,.545,.288),v=polar(a,.888,0),w=polar(b,.888,0)
    poly(p,[[0,.424,0],x,y],tint)
    poly(p,[x,v,w,y],tint)
    poly(p,[v,w,polar(a+PI/12,.855,-.124)],tint)
    rod(p,[0,-.33,0],x,.009,cocoa,.009,4)
    rod(p,v,x,.01,cream,.01,4)
    ball(p,...v,.024,.024,.024,cream,4)
  }
  disc(p,0,-.299,0,.022,.024,1.78,ink,8)
  disc(p,0,.522,0,.037,.049,.165,cocoa,8)
  hoop(at(p,.143,-1.136,0,0,0,PI),0,0,0,.144,.037,cocoa,12,5,PI)
  disc(p,0,-1.016,0,.038,.038,.28,cocoa,8)
}
export function a02(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,face,label,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world}=k
  const sky=dome(0x5965b7,0xffc5cd,0xb6aadc,.028,false,[.125,.43,.147,0xffebbc])
  const asphalt=pattern('tile',0x766a96,0x55749c),kerb=pattern('tile',0xe1bbc3,0x5aaec1)
  carpet(p,0,0,-6,55,82,asphalt,white,17,24)
  for(const s of signs){
    carpet(p,s*5.9,.015,-6,5.3,82,kerb,white,2,24)
    for(let i=0;i<3;i++)box(p,s*(2.77+.104*i),.014,-6,.061,.018,52,i===2?cream:butter)
    for(let i=0;i<12;i++){
      const z=10-3.95*i,n=2+floorSafe(dice(0,5)),h=n*2.46,c=pick([0xe88c9a,0x67b1c7,0xdbae8e,0x797fc1,0x8cb9c2])
      const a=at(p,s*7.57,0,z,-s*half)
      box(a,0,h/2,0,3.86,h,4.44,c)
      for(let j=0;j<n;j++){
        box(a,0,2.405+j*2.46,2.19,3.97,.128,.445,cream)
        for(const d of signs){
          const b=at(a,d*.884,1.28+j*2.46,2.264)
          box(b,0,0,0,1.21,1.73,.08,cream)
          box(b,0,0,.043,1.035,1.57,.08,rand()>.62?0x385989:0xffde8e)
          box(b,0,0,.089,.07,1.64,.05,cream)
          box(b,0,.31,.089,1.065,.075,.05,cream)
        }
      }
      for(let j=0;j<10;j++)box(at(a,(j-4.5)*.38,2.445,2.94,0,.38),0,0,0,.385,.12,1.5,j%2?cream:c)
      if(i%2===0){
        box(a,-1.34,1.79,3.8,.085,3.58,.092,ink)
        ball(a,-1.34,3.7,3.8,.235,.3,.23,cream)
        glow(at(a,-1.34,3.7,3.8,s*half),0,0,.25,1.21,0xffdd84)
      }
    }
  }
  for(let j=0;j<26;j++)box(p,0,.011,8-1.55*j,.081,.012,.74,cream)
  for(const z of [-6.91,-13.35]){
    for(let i=0;i<11;i++)box(p,i*.5-2.5,.023,z,.298,.014,1.31,cream)
    for(const d of signs)line(p,[[-6.5,6.51,z+d],[-1,5.75,z+d],[6.5,6.51,z+d]],.016,ink)
  }
  for(let j=0;j<63;j++){
    const b=at(p,dice(-3.9,3.9),.028,dice(-23,6),rand()*PI)
    ball(b,0,0,0,dice(.13,.6),.005,dice(.17,.99),pick([0xa099c7,0xb9bfde,0x7785ae]),8)
    for(let i=0;i<3;i++)box(b,0,.006,i*.051,.12+.05*i,.006,.018,0xffd6bc)
  }
  const left=move(.86,2.15,-5.17)
  parasol(k,at(left,0,0,0,.19,.34,.13,1.04),0xf58615,0xffeb5a)
  const hero=finish(left)
  shade(p,.86,-5.17,2.02,1.89,.045)
  const pole=at(p,-1.29,0,-11.44,.21)
  disc(pole,0,1.59,0,.051,.068,3.18,ink)
  box(pole,0,2.62,0,1.58,1.79,.16,ink)
  for(let i=0;i<2;i++){
    const a=at(pole,0,2.21+i*.885,.12,0,half)
    disc(a,0,0,0,.328,.34,.095,i?red:0x334f55,14)
  }
  face(pole,0,1.4,.08,1.2,.4,label('晴雨街',0x226d94,cream))
  solid(-1.29,-11.44,.47,.48)
  const light=move(-1.29,2.21,-11.44)
  disc(at(light,0,0,0,.21,half),0,.21,0,.33,.33,.07,0x38ffc8,14)
  glow(light,0,0,.281,.96,0x36f89b)
  const greenLight=finish(light)
  const umbrellas=[]
  for(let i=0;i<22;i++){
    const a=move()
    parasol(k,at(a,0,0,0,0,.52,0,dice(.81,1.55)),candy[i%8])
    umbrellas.push(finish(a))
  }
  const drops=[]
  for(let j=0;j<3;j++){
    const m=move()
    for(let i=0;i<152;i++){
      const x=dice(-5,5),z=dice(-21,5),y=dice(0,13)
      box(at(m,x,y,z,0,0,.12),0,0,0,.013,.204,.014,0xc5f2ff)
    }
    drops.push(finish(m))
  }
  const arc=move(0,.01,-23)
  for(let i=0;i<7;i++)hoop(arc,0,0,0,8.99-i*.36,.194,[red,carrot,butter,mint,skyBlue,blue,0xa27adb][i],42,5,PI)
  const rainbow=finish(arc)
  action('撑开小黄伞',.75,1.85,-5.08,'rainingUp','要是把雨还给云，她就肯摘下雨帽了。','她说再淋一小会儿就好。')
  action('放行彩虹',-.81,1.96,-11.32,'rainbow','那天我和她跳进了同一个水洼。','嘘，彩虹又藏回脚下了。')
  tick((t,a,b,x,z,yaw,pitch)=>{
    const canopy=smooth((3.32-hypot(z+5.17,x-.86))/1.78)
    const carried=smooth((-z-1.55)/3.12)*a.value
    hero.rotation.z=-.27+sin(t)*.12+a.value*.58
    hero.position.set(.86+carried*(x-.86+.68*cos(yaw)),2.09+.072*sin(t*1.5)+a.value*.94+canopy*1.26+carried*.656,-5.17+carried*(5.17+z-.38))
    k.response.sheltered=carried>.9
    hero.scale.setScalar(1+.35*a.value)
    umbrellas.forEach((o,i)=>{
      const f=i*2.4+t*.215+.26*x
      o.position.set(3.38*cos(f),3.78+1.13*sin(f)+a.value*(1.44+sin(f*2)), -6.71-.78*i)
      o.rotation.set(.25*cos(f*1.58),f,.32*sin(f)+a.value*.42)
    })
    drops.forEach((d,i)=>{d.position.y=-((t*4.5+3*i)%6)*(1-a.value)+(((t*4.5+3*i)%6)-6)*a.value})
    greenLight.visible=b.on
    rainbow.position.x=-1.6*sin(yaw);rainbow.scale.y=max(.001,b.value);rainbow.visible=b.value>0
    sky.material.color.setRGB(1+b.value*.24,1+.4*b.value,1+.15*b.value)
  })
  return world(18,4.02,.093)
}
const floorSafe=Math.floor
export function kite(k,p,colors=[red,butter,teal,cream]){
  const {poly,rod,at}=k
  const pts=[[0,.77,0],[.612,.098,0],[0,-.943,0],[-.612,.098,0]]
  for(let i=0;i<4;i++){
    poly(p,[pts[i],pts[(i+1)%4],[0,.098,.15]],colors[i])
    rod(p,pts[i],[0,.098,.15],.012,cream)
    rod(p,pts[i],pts[(i+1)%4],.015,cocoa)
  }
  let prev=pts[2]
  for(let i=0;i<10;i++){
    const next=[.24*sin(i*.66),-1.097-.164*i,.113*sin(i*.96)]
    rod(p,prev,next,.011,cocoa)
    if(i%2===0)for(const s of signs)
      poly(at(p,...next,0,0,sin(i)*.37),[[0,0,0],[s*.153,.082,0],[s*.153,-.082,0]],colors[(i/2)%4])
    prev=next
  }
}
function sheep(k,p){
  const {ball,disc,at}=k
  for(let i=0;i<7;i++)ball(p,.275*cos(i*tau/7),.676+.164*sin(i*tau/7),0,.334,.32,.36,cream,7)
  ball(p,.482,.774,.058,.229,.239,.244,0x4e3b40,8)
  for(const s of signs){
    ball(p,.587,.843,.06+s*.164,.062,.061,.062,white,5)
    ball(p,.627,.844,.062+s*.192,.031,.033,.031,ink,5)
    ball(p,.419,.907,.072+s*.225,.087,.051,.118,cocoa,6)
    for(const d of signs)disc(p,s*.26,.227,d*.178,.083,.068,.454,0x4e3b40,6)
  }
}
export function a03(k){
  const {base:p,dome,move,finish,at,ball,disc,rod,line,hoop,box,poly,carpet,pattern,shade,pick,rand,dice,glow,tick,solid,action,world}=k
  dome(0x1168d8,0xbffcff,0xc0eef0,.016,false,[.18,.56,.083,0xfffbd1])
  mountains(k,[0x4fb685,0x5da77e,0x7ccf75],14,-7.55,31)
  const green=pattern('lawn',0xe6e55a,0x4ca743)
  box(p,0,-1,-5,13,2,26,0x74b157,green,4,6)
  carpet(p,0,.005,-5,13,26,green,white,4,8)
  const path=pattern('lawn',0xffeca5,0xb98759)
  let px=0
  for(let i=0;i<23;i++){
    const z=7-1.1*i,x=.52*sin(i*.62)
    poly(p,[[px-1.06,.012,z],[px+1.06,.012,z],[x+1.06,.012,z-1.1],[x-1.06,.012,z-1.1]],white,path)
    px=x
  }
  for(const s of signs){
    fence(k,at(p,6.17*s,0,-5,half),16,25,cream)
    for(let i=0;i<18;i++){
      const z=dice(-24,8),x=dice(8,22)*s
      ball(p,x,-.94,z,dice(3,7),dice(2,6),dice(4,9),pick([0x87be48,0xa2c546,0x8dc966]),9)
    }
    flowers(k,at(p,s*2.822,.015,-5),176,1.57,12)
    for(let i=0;i<7;i++)cloud(k,at(p,dice(5,33)*s,dice(6,17),dice(-34,5),0,0,0,dice(1.58,4.6)))
  }
  for(const [x,y,z,s] of [[-3.55,1.15,-21,1.42],[7,.7,-15,.98],[-9,2,-8,.9],[14,3,-27,1.42],[6,1,9,.77]]){
    const tower=at(p,x,y,z,0,0,0,s)
    disc(tower,0,2,0,.74,1.49,5.9,cream,12)
    disc(tower,0,5.32,0,0,1.14,1.25,red,12)
    box(tower,0,1.65,1.14,.61,.82,.18,teal)
    const blades=move(x,y+4.56*s,z+s)
    for(let i=0;i<4;i++){
      const b=at(blades,0,0,0,0,0,i*half,s)
      box(b,0,1.61,0,.136,3.22,.119,cocoa)
      for(let j=0;j<9;j++)box(b,.286,1.27+j*.23,0,.671,.195,.092,cream)
    }
    ball(blades,0,0,0,.261,.26,.26,red)
    const hub=finish(blades)
    tick((t,a,b)=>{hub.rotation.z=t*.44+b.value*2})
  }
  const kites=[]
  for(let i=0;i<13;i++){
    const a=move()
    kite(k,at(a,0,0,0,-.18,.12,.06,i?dice(.77,1.68):1.22),[candy[(i+1)%8],red,blue,cream])
    kites.push(finish(a))
  }
  const reel=at(p,1.49,.81,-10.93,-.45)
  box(reel,0,-.34,0,.24,.9,.22,cocoa)
  disc(reel,0,.21,0,.34,.34,.644,cream,10,pattern('textile'),3,3)
  for(const d of signs)disc(reel,0,.21+d*.351,0,.49,.49,.101,red,12)
  line(p,[[1.49,1.23,-10.93],[1.747,2.75,-13],[.32,6.76,-16]],.014,cream)
  shade(p,1.49,-10.93,1.76,1.6,.022);solid(1.49,-10.93,.91,.91)
  const flock=[]
  for(let i=0;i<14;i++){
    const a=move(),s=i%2?1:-1,x=dice(2.12,5.6)*s,z=dice(-17,4)
    sheep(k,at(a,0,0,0,s*2.36,0,0,dice(.84,1.56)))
    shade(p,x,z,1.87,1.27,.022)
    flock.push([finish(a),x,z])
    solid(x,z,1.1,1)
  }
  action('松一圈线',-.84,1.79,-4.93,'freeFlight','原来风也有手，一下子就接住了我。','再低一些，我想闻闻草的味道。')
  action('牵羊上天',.89,1.47,-10.76,'cloudGrazing','每一朵云里，都藏着一只走失的小羊。','吃饱了，该回家了。')
  tick((t,a,b,x,z,yaw,pitch)=>{
    const pull=smooth((3.45-hypot(z+5.05,x+.81))/1.96)
    const wind=.59*sin(yaw)+.086*x
    k.response.windDirection=Math.round(10*wind)/10
    kites.forEach((m,i)=>{
      const f=t*.38+i*3.77
      m.position.set(i?sin(f)*4.46:-.814+.084*cos(f)+a.value*1.45,i?3.21+i*.46+sin(f)+a.value*1.51:2.14+.107*sin(t*2)+a.value*3.1,i?-7-i*1.132:-5.05-a.value*4)
      if(i===0){
        m.position.x-=wind*(1+2*a.value)
        m.position.y+=pull*1.76+a.value*1.91*pitch
      }
      m.rotation.z=.36*sin(f)-.18+.48*wind
    })
    flock.forEach(([m,x,z],i)=>{
      const hit=k.blocks[i+1]
      if(hit){hit[1]=b.value>.15?-102:z-.5;hit[3]=b.value>.15?-101:z+.5}
      const f=t*.71+i*2.1
      m.position.set(x*(1-b.value)+b.value*(2.85*sin(f)-wind),b.value*(3.96+1.52*cos(f)),z*(1-b.value)+b.value*(-10-i*.68))
      m.rotation.z=b.value*.27*sin(f*2)
    })
  })
  return world(16,5.89,.071)
}
