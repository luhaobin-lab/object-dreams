// A common timbre with room-specific tape speed and harmonics. Starts only after a gesture.
export function audio(){
  const button=document.getElementById('sound')
  const Context=window.AudioContext||window.webkitAudioContext
  let ctx,bus,noise,ambient,ambFilter,rumble,fade,world,until=0,next=0
  let on=true,offset=0
  try{on=localStorage.getItem('five:audio')!=='off'}catch{}
  const paint=()=>{button.setAttribute('aria-pressed',String(on));button.setAttribute('aria-label',on?'关闭声音':'开启声音')}
  paint()
  if(!Context){button.hidden=true;return {select(){},gate(){},press(){},step(){}}}
  function init(){
    if(!on)return
    if(ctx){if(ctx.state==='suspended')ctx.resume().catch(()=>{});return}
    ctx=new Context()
    bus=ctx.createGain();bus.gain.value=.27;bus.connect(ctx.destination)
    noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate)
    const a=noise.getChannelData(0)
    for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
    ambient=ctx.createBufferSource();ambient.buffer=noise;ambient.loop=true
    ambFilter=ctx.createBiquadFilter();ambFilter.type='lowpass'
    rumble=ctx.createGain();rumble.gain.value=.023
    ambient.connect(ambFilter).connect(rumble).connect(bus);ambient.start()
    fade=ctx.createDelay();fade.delayTime.value=.347
    const feedback=ctx.createGain();feedback.gain.value=.238
    fade.connect(feedback);feedback.connect(fade);feedback.connect(bus)
    select(world)
    setInterval(sonic,90)
  }
  const begin=e=>{if(!e.target.closest?.('#sound'))init()}
  addEventListener('pointerdown',begin);addEventListener('keydown',begin)
  document.addEventListener('visibilitychange',()=>{
    if(!ctx)return
    if(document.hidden)ctx.suspend().catch(()=>{})
    else if(on)ctx.resume().catch(()=>{})
  })
  button.onclick=()=>{
    on=!on
    try{localStorage.setItem('five:audio',on?'on':'off')}catch{}
    paint()
    if(on)init()
    if(ctx)bus.gain.setTargetAtTime(on?.27:0,ctx.currentTime,.026)
    if(on)tone(659,0,.48,.11)
  }
  // Each source cleans itself up immediately after its envelope.
  function tone(freq,dt,length,level,type='sine',end=freq){
    if(!ctx||!on)return
    const t=ctx.currentTime+dt,env=ctx.createGain(),osc=ctx.createOscillator()
    osc.type=type;osc.frequency.setValueAtTime(freq,t)
    osc.frequency.exponentialRampToValueAtTime(end,t+length)
    env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(level,t+min(.014,length/5));env.gain.exponentialRampToValueAtTime(.0001,t+length)
    osc.connect(env);env.connect(bus);env.connect(fade)
    osc.start(t);osc.stop(t+length+.01)
  }
  const {min}=Math
  function hiss(dt,time,freq,vol){
    if(!ctx||!on)return
    const t=ctx.currentTime+dt,b=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter()
    b.buffer=noise;f.type='lowpass';f.frequency.value=freq
    g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+time)
    b.connect(f).connect(g).connect(bus);b.start(t);b.stop(t+time)
  }
  const modes={camera:[850,.045,329],school:[430,.054,294],phone:[275,.09,138.6],shell:[520,.27,220],clock:[270,.175,185]}
  function select(id){
    world=id
    offset=(parseInt(id?.slice(1,4),16)||0)%13
    pattern=offset
    if(id&&!modes[id]){const n=parseInt(id.slice(1),16)||1;const eerie=id.startsWith("c");modes[id]=[eerie?320:670,eerie?.126:.059,(eerie?123.47:246.94)*2**((n%7)/12)]}
    if(!ctx||!modes[id])return
    const [cut,level,root]=modes[id]
    ambFilter.frequency.setTargetAtTime(cut,ctx.currentTime,.44)
    rumble.gain.setTargetAtTime(level,ctx.currentTime,.5)
    next=ctx.currentTime+.4;until=0
    tone(root,0,2.2,.05)
  }
  let pattern=0
  function sonic(){
    if(!on||!ctx||!world||ctx.state!=='running'||document.hidden)return
    const t=ctx.currentTime
    if(world==='shell')rumble.gain.setTargetAtTime(.22+.14*Math.sin(t*.76),t,.25)
    if(t<next)return
    const [,,root]=modes[world]
    const steps=world[0]==='c'&&world.length===3?[1,1.059,.749,1.414,.5,1.498,.943,1]:world[0]==='b'?[1,1.188,1.498,.75,1.782,1.414,1.189,1]:[1,1.5,.75,1.25,2,1.875,1,.75]
    const note=root*steps[pattern++%steps.length]
    if(world.length===3&&world[0]==='c'){
      // Fluorescent hum, with a second almost-tuned note creating slow beats.
      tone(note,0,4,.058);tone(note+1.1+offset*.16,.18,3.6,.046)
      if(pattern%3===0)hiss(.08,.23,730+79*offset,.062)
      next=t+2.55+offset*.116
    }else if(world==='clock'){
      hiss(0,.084,2200,.06);tone(80,0,.16,.048,'triangle',48)
      if(pattern%8===0)tone(note,0,2.6,.052)
      next=t+.96
    }else{
      tone(note,0,3.9,.068);tone(note*.5,.23,3.8,.05);tone(note*2.006,.04,2.1,.021)
      if(world==='phone'&&pattern%3===0)for(let i=0;i<2;i++){tone(440,i*.43,.22,.036);tone(483,i*.43,.22,.034)}
      next=t+(world==='phone'?3.6:2.48)
    }
  }
  function press(i){
    if(!ctx||!on)return
    if(world==='camera'){hiss(0,.084,3200,.54);hiss(.14,.128,1700,.32);tone(512,.18,.55,.043,'triangle',1320)}
    if(world==='shell'){hiss(.02,2.9,1260,.48);tone(i?110:225,.12,3.1,.28,'sine',i?311:98)}
    if(world==='school'){if(i)for(const f of [802,789,1175,1594])tone(f,0,2.71,.125);else hiss(0,.184,3200,.37)}
    if(world==='phone'){tone(426,.1,.46,.115);tone(480,.1,.46,.092);hiss(0,.31,4400,.22)}
    if(world==='clock'){hiss(.06,.4,780,.39);for(let j=0;j<4;j++)tone(880/(1+j*.28),j*.12,.51,.112)}
    const root=modes[world][2]
    if(world.length===3||world.startsWith('g')){
      const up=world[0]==='a',pitch=root*(i?2:1.25)
      hiss(.01,.12,870+102*offset,.092)
      tone(pitch,0,.52,.105,'triangle',pitch*(up?1.5:.52))
      if(up)tone(pitch*2,.16,1.3,.057)
      if(!up)tone(pitch*.51,.3,1.7,.084)
    }
    if(i)for(const [j,a] of [1.5,2,1.25].entries())tone(root*a,.38+j*.27,1.9,.092)
  }
  return {select,press,gate(){hiss(0,.38,680,.17);tone(167,0,.87,.096,'triangle',285);tone(503,.23,1.8,.04)},
    step(){if(ctx&&on&&ctx.currentTime>=until){hiss(0,.146,world==='shell'?1220:740,.134);tone(81,0,.14,.089,'sine',44);until=ctx.currentTime+.37}}}
}
