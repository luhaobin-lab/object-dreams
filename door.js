import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// All door positions use local +Z as the approach side. One active render target is
// shared by all thresholds. The next world never recursively renders another portal.
function batch(parent,boxes,wood=false) {
  const parts=boxes.map(([x,y,z,w,h,d,tint,angle=0])=>{
    const g=new T.BoxGeometry(w,h,d);
    g.rotateZ(angle);g.translate(x,y,z);
    const c=new T.Color(tint), colors=[], n=g.attributes.normal;
    for(let i=0;i<n.count;i++){
      const f=.78+.20*n.getZ(i)+.21*n.getY(i)-.11*n.getX(i);
      colors.push(c.r*f,c.g*f,c.b*f);
    }
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    return g;
  });
  const geo=mergeGeometries(parts);
  parts.forEach(g=>g.dispose());
  const m=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,fog:false}));
  if(wood){
    const paper=document.createElement('canvas'); paper.width=96;paper.height=144
    const ctx=paper.getContext('2d'),pix=ctx.createImageData(96,144)
    let seed=204
    const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296)
    for(let i=0;i<96;i++)for(let j=0;j<144;j++){
      const grain=Math.sin(i*.82+Math.sin(j*.07))+Math.cos(i*1.87-j*.09)
      const stain=6*Math.sin(i*.15+j*.054)+7*Math.cos(j*.24-i*.25)
      const t=245+grain*5+stain+(rnd()-.5)*27-rnd()**6*22-(j>123?rnd()*26:0)
      pix.data.set([t,t,t,255],4*(j*96+i))
    }
    ctx.putImageData(pix,0,0)
    const tex=new T.CanvasTexture(paper);tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.NearestFilter
    m.material.map=tex
    const p=geo.attributes.position,uv=geo.attributes.uv
    for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/1.96,p.getY(i)/2.95)
  }
  parent.add(m);
  return m;
}
export function doorAt([x,z,yaw],a,b){
  const cs=Math.cos(yaw),sn=Math.sin(yaw);
  return [(a-x)*cs-(b-z)*sn,(a-x)*sn+(b-z)*cs];
}
export function through(dest,lateral,distance,relativeYaw){
  const [x,z,yaw]=dest.world.spawn,cs=Math.cos(yaw),sn=Math.sin(yaw);
  return [x+cs*lateral+sn*distance,z-sn*lateral+cs*distance,yaw+relativeYaw];
}
export function createDoor(scene,world){
  const [x,z,yaw]=world.door;
  const arch=new T.Group();
  arch.position.set(x,0,z);arch.rotation.y=yaw;scene.add(arch);
  const frame=[];
  {
    frame.splice(0,frame.length,[0,3.05,0,2.22,.15,.25,0x552e26],[0,3.095,.12,2.2,.04,.04,0xab8277],
      [0,.028,0,2.27,.056,.24,0x67483c],[0,1.47,-.125,2,2.95,.03,0x230f14]);
    for(const s of [-1,1])frame.push([s*1.048,1.5,0,.135,3,.24,0x65352e],[s*1.047,1.5,.125,.036,3,.04,0x956254]);
  }
  batch(arch,frame);
  const hinge=new T.Group();arch.add(hinge);hinge.position.set(-.98,.04,0);
  const panel=[];
  {
    panel.splice(0,panel.length,[.98,1.47,0,1.96,2.94,.104,0xa3382d]);
    for(const [y,h] of [[.684,1.02],[2.067,1.21]])for(const x of [.545,1.414]){
      panel.push([x,y,.062,.746,h,.018,0x7e241f],[x,y+.024,.078,.676,h-.066,.023,0xc55040],
        [x,y,.09,.635,h-.131,.03,0xac3b30]);
    }
    // Paint flaked off the lower part of the panel, generated once per build.
    for(let i=0;i<83;i++){
      const h=((i*193)%100)/100;
      panel.push([.043+1.86*((i*271)%89)/89,.07+h*h*2.74,.11,.012+(i%7)*.008,.01+(i%5)*.009,.006,
        [0x895142,0xbe5643,0xd37954,0x992e2a,0xad4734][i%5]]);
    }
    panel.push([1.814,1.325,.14,.102,.25,.064,0x744935],[1.812,1.346,.19,.116,.11,.15,0xc39149],[1.683,1.346,.24,.27,.058,.065,0xe6bd6a]);
  }
  panel.push([.983,1.305,.135,.72,.157,.059,0x653a27],[.983,1.314,.164,.667,.118,.023,0xeec272],
    [.983,1.306,.182,.573,.051,.022,0x502623],[.983,1.328,.194,.561,.022,.01,0xa8713f]);
  for(const y of [.38,1.65,2.59])panel.push([.014,y,.049,.052,.21,.095,0x83512b]);
  batch(hinge,panel,true);
  const pane=new T.Mesh(new T.PlaneGeometry(2.01,2.98),new T.ShaderMaterial({
    uniforms:{picture:{value:null},resolution:{value:new T.Vector2(1,1)}},
    vertexShader:'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader:`uniform sampler2D picture; uniform vec2 resolution;
      void main(){
        gl_FragColor=texture2D(picture,gl_FragCoord.xy/resolution);
        #include <colorspace_fragment>
      }`
  }));
  pane.position.set(0,1.5,-.038);pane.visible=false;arch.add(pane);
  // Swing the leaf away from the visitor; the simulated room is just behind the frame.
  return {arch,pane,hinge,amount:0,step(dt,approaching){
    this.amount=T.MathUtils.clamp(this.amount+dt*(approaching?1.48:-1.18),0,1);
    const t=this.amount;hinge.rotation.y=1.63*t*t*(3-2*t);
    pane.visible=t>.002;
  }};
}
export function createWindow(){
  const target=new T.WebGLRenderTarget(8,8,{magFilter:T.NearestFilter,minFilter:T.NearestFilter});
  const cam=new T.PerspectiveCamera();
  return (renderer,src,dest,eye,x,z,yaw,pitch)=>{
    const [l,d]=doorAt(src.world.door,x,z);
    const [u,v,turn]=through(dest,l,d,yaw-src.world.door[2]);
    cam.copy(eye);cam.position.set(u,eye.position.y,v);cam.rotation.set(pitch,turn,0,'YXZ');
    const sz=renderer.getDrawingBufferSize(new T.Vector2());
    target.setSize(sz.x,sz.y);
    const values=src.gate.pane.material.uniforms;
    values.picture.value=target.texture;values.resolution.value.copy(sz);
    renderer.setRenderTarget(target);
    renderer.render(dest.scene,cam);
    renderer.setRenderTarget(null);
  };
}
