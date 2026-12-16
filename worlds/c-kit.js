import * as T from 'three'

export const {PI,cos,sin,min,max,abs,floor,hypot}=Math
export const TAU=PI*2, sides=[-1,1], white=0xffffff
const unit=n=>max(0,min(n,1)), smooth=n=>unit(n)**2*(3-2*unit(n))
const identity=(x,y,z)=>[x,y,z]
const flat=[0,0,1,0,1,1,0,1]
const uv=(u,v)=>[0,0,u,0,u,v,0,v]
const vec=v=>new T.Vector3(...v)
const tintCache=new Map()
function tint(c){
  if(!tintCache.has(c))tintCache.set(c,new T.Color(c))
  return tintCache.get(c)
}

// Each moving assembly is a group of indexed surfaces, one mesh per finish.
// The transforms below are baked so the rows of distant architecture cost no draws.
class Surface {
  constructor(brush,layer,point=identity,defaultMap=brush.paper){
    Object.assign(this,{brush,layer,point,defaultMap})
  }
  at(x,y,z,yaw=0,roll=0,pitch=0,scale=1){
    const a=cos(yaw),b=sin(yaw),c=cos(roll),d=sin(roll),e=cos(pitch),f=sin(pitch)
    return new Surface(this.brush,this.layer,(i,j,k)=>{
      const u=i*c-j*d,v=i*d+j*c,h=v*f+k*e
      return this.point(x+scale*(u*a+h*b),y+scale*(v*e-k*f),z+scale*(-u*b+h*a))
    },this.defaultMap)
  }
  use(map){return new Surface(this.brush,this.layer,this.point,map)}
  quad(A,B,C,D,color=white,shade=1,map=this.defaultMap,tex=flat){
    let list=this.layer.data.get(map)
    if(!list)this.layer.data.set(map,list={p:[],c:[],u:[],i:[]})
    const {p,c,u,i}=list,offset=p.length/3,{r,g,b}=tint(color)
    for(const v of [A,B,C,D]){
      p.push(...(this.point===identity?v:this.point(...v)))
      const a=shade*(v[3]??1)
      c.push(r*a,g*a,b*a)
    }
    u.push(...tex)
    i.push(offset,offset+1,offset+2,offset,offset+2,offset+3)
  }
  wall(x,y,z,w,h,c=white,map=this.defaultMap,u=1,v=1,shade=1){
    const a=x-w*.5,b=x+w*.5,l=y-h*.5,r=y+h*.5
    this.quad([a,l,z],[b,l,z],[b,r,z],[a,r,z],c,shade,map,uv(u,v))
  }
  rug(x,y,z,w,d,c=white,map=this.defaultMap,u=1,v=1,shade=1){
    const a=x-w*.5,b=x+w*.5,l=z+d*.5,r=z-d*.5
    this.quad([a,y,l],[b,y,l],[b,y,r],[a,y,r],c,shade,map,uv(u,v))
  }
  box(x,y,z,w,h,d,c,k=1,map=this.defaultMap){
    const a=x-w*.5,b=x+w*.5,f=z+d*.5,g=z-d*.5,l=y-h*.5,r=y+h*.5
    this.quad([a,l,f],[b,l,f],[b,r,f],[a,r,f],c,k,map)
    this.quad([b,l,g],[a,l,g],[a,r,g],[b,r,g],c,k*.64,map)
    this.quad([a,l,g],[a,l,f],[a,r,f],[a,r,g],c,k*.58,map)
    this.quad([b,l,f],[b,l,g],[b,r,g],[b,r,f],c,k*.79,map)
    this.quad([a,r,f],[b,r,f],[b,r,g],[a,r,g],c,k*1.27,map)
    this.quad([a,l,g],[b,l,g],[b,l,f],[a,l,f],c,k*.42,map)
  }
  // Profile levels [height, radius, depth radius, shift x, shift z].
  lathe(x,y,z,levels,c,n=16,k=1){
    const pt=([h,w,d=w,X=0,Z=0],a)=>[x+X+w*cos(a),y+h,z+Z+d*sin(a)]
    for(let j=1;j<levels.length;j++){
      const p=levels[j-1],q=levels[j],dy=q[0]-p[0],dw=p[1]-q[1],length=hypot(dy,dw)||1
      for(let i=0;i<n;i++){
        const a=TAU*i/n,b=TAU*(i+1)/n,t=(a+b)*.5
        const light=.72+(.46*sin(t+.35)*dy+.5*dw)/length
        this.quad(pt(p,a),pt(p,b),pt(q,b),pt(q,a),c,k*max(.23,light))
      }
    }
  }
  can(x,y,z,r,h,c,n=14){this.lathe(x,y,z,[[-h/2,0],[-h/2,r],[h/2,r],[h/2,0]],c,n)}
  disc(x,y,z,r,d,c,n=20){this.at(x,y,z,0,0,PI/2).can(0,0,0,r,d,c,n)}
  orb(x,y,z,w,h,d,c,n=12){
    const rows=max(4,floor(n*.5))
    this.lathe(x,y,z,Array.from({length:rows+1},(_,i)=>{
      const t=i/rows*PI-PI/2
      return [sin(t)*h,cos(t)*w,cos(t)*d]
    }),c,n)
  }
  beam(A,B,r,c,n=6){
    const v=vec(A),u=vec(B),a=u.clone().sub(v).normalize()
    const b=new T.Vector3(-a.y,a.x,0)
    if(b.lengthSq()<.001)b.set(1,0,0)
    b.normalize()
    const h=a.clone().cross(b)
    const pts=(x,t)=>[x.x+r*(b.x*cos(t)+h.x*sin(t)),x.y+r*(b.y*cos(t)+h.y*sin(t)),x.z+r*(b.z*cos(t)+h.z*sin(t))]
    for(let i=0;i<n;i++){
      const t=TAU*i/n,j=t+TAU/n
      this.quad(pts(v,t),pts(v,j),pts(u,j),pts(u,t),c,.82+.36*cos(t+.4))
    }
  }
  line(points,r,c,n=6){
    for(let i=1;i<points.length;i++)this.beam(points[i-1],points[i],r,c,n)
  }
  hoop(x,y,z,r,s,c,n=28,start=0,end=TAU,detail=5){
    const pts=Array.from({length:n+1},(_,i)=>{
      const t=start+i/n*(end-start)
      return [x+r*cos(t),y+r*sin(t),z]
    })
    this.line(pts,s,c,detail)
  }
  shade(x,z,w,d,y=.008,c=0x241737){this.rug(x,y,z,w,d,c,this.brush.shadow)}
  halo(x,y,z,w,h,c){this.wall(x,y,z,w,h,c,this.brush.glow)}
}

export function make(scene,spec){
  let s=spec.seed|0
  const rnd=()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296
  const pick=a=>a[floor(rnd()*a.length)]
  function texture(w,h,draw,grain=18){
    const cv=document.createElement('canvas')
    cv.width=w;cv.height=h
    const g=cv.getContext('2d')
    draw(g,w,h)
    if(grain){
      const im=g.getImageData(0,0,w,h),a=im.data
      for(let i=0;i<a.length;i+=4){
        const noise=(rnd()+rnd()-1)*grain
        a[i]+=noise;a[i+1]+=noise;a[i+2]+=noise
      }
      g.putImageData(im,0,0)
    }
    const tex=new T.CanvasTexture(cv)
    tex.colorSpace=T.SRGBColorSpace
    tex.magFilter=T.NearestFilter;tex.minFilter=T.NearestMipmapLinearFilter
    tex.wrapS=tex.wrapT=T.RepeatWrapping
    return tex
  }
  const paper=texture(128,128,(g,w,h)=>{
    g.fillStyle='#f4f4f4';g.fillRect(0,0,w,h)
    for(let i=0;i<300;i++){
      g.fillStyle=pick(['#3540650b','#cab19418','#ffffff70'])
      g.fillRect(rnd()*w,rnd()*h,rnd()*9,rnd()*4)
    }
    for(let i=0;i<12;i++){
      g.fillStyle='#5e48440b';g.fillRect(rnd()*w,rnd()*h,1,22*rnd())
    }
  },30)
  const spot=(power,peak)=>texture(64,64,g=>{
    const grad=g.createRadialGradient(32,32,0,32,32,32)
    for(let i=0;i<=10;i++)grad.addColorStop(i/10,'rgba(255,255,255,'+peak*(1-i/10)**power+')')
    g.fillStyle=grad;g.fillRect(0,0,64,64)
  },0)
  const shadow=spot(1.3,.88),glow=spot(2,.72)
  const brush={paper,shadow,glow},layers=[]
  function layer(name,material={}){
    const root=new T.Group()
    root.name=spec.id+' '+name
    scene.add(root)
    const l={root,material,data:new Map()}
    layers.push(l)
    const b=new Surface(brush,l)
    b.root=root
    return b
  }
  const base=layer(spec.subject)
  function bake(){
    for(const l of layers){
      for(const [map,{p,c,u,i}] of l.data){
        const geo=new T.BufferGeometry()
        geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
        geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
        geo.setAttribute('uv',new T.Float32BufferAttribute(u,2))
        geo.setIndex(i)
        const opt=map===shadow?{transparent:true,depthWrite:false}:map===glow?{transparent:true,depthWrite:false,blending:T.AdditiveBlending}:{}
        const mat=new T.MeshBasicMaterial({map,vertexColors:true,side:T.DoubleSide,...opt,...l.material})
        mat.forceSinglePass=true
        const m=new T.Mesh(geo,mat)
        m.name=l.root.name
        l.root.add(m)
      }
      l.data.clear()
    }
  }
  function stripe(colors,n=8,mode='square',edge='#554552'){
    return texture(256,256,(g,w,h)=>{
      const cell=w/n
      for(let j=0;j<n;j++)for(let i=0;i<n;i++){
        const x=i*cell,y=j*cell
        g.fillStyle=edge;g.fillRect(x,y,cell,cell)
        g.fillStyle=mode==='random'?pick(colors):colors[(i+(mode==='square'?j:0))%colors.length]
        g.fillRect(x+1,y+1,cell-1,cell-1)
        g.fillStyle='#fffff974';g.fillRect(x+1,y+1,cell-1,1);g.fillRect(x+1,y+1,1,cell-1)
        g.fillStyle='#2d205520';g.fillRect(x+cell-1,y+1,1,cell-1);g.fillRect(x+1,y+cell-1,cell-1,1)
        if(mode==='inlay'&&(i===1||i===n-2)){
          g.save();g.translate(x+cell/2,y+cell/2);g.rotate(PI/4)
          g.fillStyle=colors[0];g.fillRect(-cell*.34,-cell*.34,cell*.68,cell*.68)
          g.fillStyle=colors.at(-1);g.fillRect(-cell*.2,-cell*.2,cell*.4,cell*.4);g.restore()
        }
      }
      for(let i=0;i<340;i++){
        g.fillStyle=pick(['#38332110','#fffcef24']);g.fillRect(rnd()*w,rnd()*h,10*rnd(),2*rnd())
      }
    },32)
  }
  function label(words,ink,paper,font='bold 70px sans-serif',w=256,h=96){
    return texture(w,h,g=>{
      g.fillStyle=paper;g.fillRect(0,0,w,h)
      g.fillStyle=ink;g.font=font;g.textAlign='center';g.textBaseline='middle'
      g.fillText(words,w/2,h*.535,w*.925)
    })
  }
  function space(fog=0xc4defc,near=5,far=43){
    scene.background=new T.Color(fog);scene.fog=new T.Fog(fog,near,far)
  }
  function sky(top,horizon,cloud='#fffefb',density=32){
    const map=texture(512,256,(g,w,h)=>{
      const grad=g.createLinearGradient(0,0,0,h*.71)
      grad.addColorStop(0,top);grad.addColorStop(.35,top);grad.addColorStop(1,horizon)
      g.fillStyle=grad;g.fillRect(0,0,w,h)
      for(let i=0;i<density;i++){
        const x=w*rnd(),y=26+115*rnd(),r=3+7*rnd()
        for(let j=0;j<70;j++){
          const a=x+(rnd()-.5)*r*9,b=y+(rnd()+rnd()-1)*r*1.15
          g.fillStyle=cloud;g.globalAlpha=.13+rnd()*.35
          g.beginPath();g.ellipse(floor(a),floor(b),1+r*rnd(),1+r*.35*rnd(),0,0,TAU);g.fill()
        }
      }
    },11)
    const shell=layer('sky',{fog:false,depthWrite:false})
    for(let i=0;i<48;i++){
      const a=TAU*i/48,b=TAU*(i+1)/48
      const p=(t,h)=>[sin(t)*75,h,-cos(t)*75]
      shell.quad(p(a,-42),p(b,-42),p(b,98),p(a,98),white,1,map,[i/24,0,(i+1)/24,0,(i+1)/24,1,i/24,1])
    }
    shell.rug(0,97.8,0,155,155,top,null)
    shell.rug(0,-41.8,0,155,155,horizon,null)
    return shell.root
  }
  function floorMap(map,width,repeatY=3,repeatX=width,y=0,c=white){
    base.rug(0,y,-7,width,34,c,map,width/repeatX,34/repeatY)
    base.shade(0,-16,3.7,1.74,y+.006)
  }
  const blocks=[]
  function block(x,z,w,d){
    const l=x-w/2,r=x+w/2
    blocks.push([x<0?l:max(.875,l),z-d/2,x>0?r:min(-.875,r),z+d/2])
  }
  function finish({
    pitch=.1,width=3.2,door=-16,back=6.5,limits=null,
    spots=[[-.84,1.32,-4.64],[.82,1.35,-10.68]],actions,keys,animate
  }){
    bake()
    const switches=[false,false],started=[-100,-100],from=[0,0]
    let now=0,count=0
    const value=(i,t)=>from[i]+(Number(switches[i])-from[i])*smooth((t-started[i])*.675)
    const hotspots=actions.map((a,i)=>({pos:spots[i],label:a[0],radius:4.23}))
    return {
      spawn:[0,0,0,pitch],door:[0,door,0],bounds:limits||[-width,door-.28,width,back],blocks,hotspots,
      activate(i){
        if(!actions[i])return ''
        from[i]=value(i,now);started[i]=now
        switches[i]=!switches[i];count++
        hotspots[i].label=actions[i][switches[i]?1:0]
        return actions[i][switches[i]?2:3]
      },
      update(t,x,z,yaw=0,pitch=0){
        now=t
        animate(t,value(0,t),value(1,t),x,z,yaw,pitch)
      },
      state(){return {[keys[0]]:switches[0],[keys[1]]:switches[1],interactions:count}}
    }
  }
  return {scene,base,layer,space,sky,floorMap,block,blocks,finish,rnd,pick,texture,stripe,label,paper,shadow,glow}
}

export function multiply(root,r,g,b){
  for(const mesh of root.children)mesh.material.color.setRGB(r,g,b)
}
