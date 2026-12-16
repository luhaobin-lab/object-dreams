// All five worlds use a shared 5-bit print, in the existing material pass.
// A static 4x4 ordered threshold, without temporal noise or camera jitter.
export function applyPrint(scene){
  const materials=new Set()
  scene.traverse(obj=>{for(const m of [obj.material].flat())if(m&&!m.isShaderMaterial)materials.add(m)})
  for(const m of materials){
    m.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <colorspace_fragment>',`
        #include <colorspace_fragment>
        vec2 p4=mod(floor(gl_FragCoord.xy),4.);
        vec2 l2=mod(p4,2.),h2=floor(p4*.5);
        float low=2.*l2.x+3.*l2.y-4.*l2.x*l2.y;
        float high=2.*h2.x+3.*h2.y-4.*h2.x*h2.y;
        float d=(4.*low+high+.5)/16.;
        vec3 display=clamp(gl_FragColor.rgb,0.,1.);
        vec3 quantized=floor(display*31.+d)/31.;
        gl_FragColor.rgb=mix(display,quantized,.66);
      `)
    }
  }
}
