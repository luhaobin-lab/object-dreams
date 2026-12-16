import { PI,half,tau,sin,cos,signs,white,butter,red,teal,cream,ink,carrot,gold,cocoa,pine,mint,rose } from './a-workshop.js'

// Distant landscape elements are still meshes. All can be seen from the back.
export function mountains(k,palette,height=12,y=-4,near=36){
  const {base,rand,dice,pick,ball}=k
  for(let i=0;i<38;i++){
    const a=i*2.4,d=dice(near,near+24),r=dice(7,17)
    ball(base,cos(a)*d,y,sin(a)*d,r,height*dice(.48,1.13),.88*r,pick(palette),10)
  }
}
export function pineTree(k,p,snow=false){
  const {disc}=k
  disc(p,0,.8,0,.08,.16,1.6,cocoa,6)
  for(let i=0;i<3;i++){
    disc(p,0,1.19+i*.55,0,0,.88-.14*i,1.28,[0x1c5355,0x207067,0x338274][i],8)
    if(snow)disc(p,0,1.31+i*.55,0,0,.84-.14*i,1.16,white,8)
  }
}
export function cottage(k,p,c,roof,window=0x376493,snow=false){
  const {box,rod,at,poly}=k
  box(p,0,1,0,2,2,2.3,c)
  for(const s of signs){
    const a=at(p,0,0,0,s===1?0:PI)
    poly(a,[[-1,2,1.15],[1,2,1.15],[0,3,1.15]],c)
    box(at(a,-.61,2.49,0,0,0,.734),0,0,0,1.72,.15,2.68,roof)
    if(snow)box(at(a,-.61,2.59,0,0,0,.734),0,0,0,1.72,.14,2.72,white)
    for(const b of [a,at(a,0,0,0,-half)]){
      const d=b===a?1.17:1.02
      for(const q of signs){
        box(b,.5*q,1.15,d,.56,.77,.056,cream)
        box(b,.5*q,1.15,d+.029,.46,.67,.03,window)
        box(b,.5*q,1.15,d+.052,.037,.71,.03,cream)
        box(b,.5*q,1.15,d+.052,.49,.041,.03,cream)
      }
    }
  }
  box(p,.54,2.74,-.72,.27,1,.29,roof)
}
export function cloud(k,p,c=white){
  const {ball}=k
  for(const [x,y,z,w,h] of [[0,0,0,1.45,.43],[-.61,.26,0,.63,.58],[.16,.5,0,.79,.86],[.82,.23,0,.67,.49],[-1.23,.14,-.3,.45,.42]])
    ball(p,x,y,z,w,h,h*.97,c,9)
}
export function flowers(k,p,n,w=1,h=1){
  const {ball,rand,pick,disc,dice,poly}=k
  for(let i=0;i<n;i++){
    const x=dice(-w,w),z=dice(-h,h),y=dice(.15,.45)
    poly(p,[[x-.023,0,z],[x+.023,0,z],[x+.012,y,z],[x-.012,y,z]],pine)
    const c=pick([cream,rose,butter,white,carrot])
    ball(p,x,y,z,.09,.069,.08,c,5)
    ball(p,x,y+.05,z+.042,.044,.04,.034,gold,4)
  }
}
export function pennants(k,p,A,B,n=14,sag=.54,palette=[red,cream,teal,butter]){
  const {rod,poly}=k
  const get=f=>[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f-sin(f*PI)*sag,A[2]+(B[2]-A[2])*f]
  for(let i=0;i<n;i++){
    const a=get(i/n),b=get((i+1)/n),c=get((i+.5)/n)
    c[1]-=.53
    rod(p,a,b,.012,ink,.012,4)
    poly(p,[a,b,c],palette[i%palette.length])
  }
}
export function fence(k,p,n,w,c,rail=c){
  const {box}=k
  for(let i=0;i<=n;i++)box(p,-w/2+w*i/n,.52,0,.13,1.04,.13,c)
  for(const y of [.41,.89])box(p,0,y,0,w+.08,.12,.12,rail)
}
