// One finger controls walking and steering. Looking around never changes rooms.
export function controls(canvas,onLook,onInput){
  const pad=document.querySelector('#pad'),puck=document.querySelector('#knob');
  const keys=new Set();
  let pid=-1,peek=null,turn=0,forward=0;
  function track(e){
    const box=pad.getBoundingClientRect(),r=box.width*.32;
    let a=(e.clientX-box.left-box.width*.5)/r,b=(e.clientY-box.top-box.height*.5)/r;
    const d=Math.max(1,Math.hypot(a,b));a/=d;b/=d;
    const dead=n=>Math.abs(n)>.13?(n-Math.sign(n)*.13)/.87:0;
    turn=-dead(a);forward=-dead(b);
    puck.style.transform='translate('+a*r+'px,'+b*r+'px)';
  }
  function reset(){
    pid=-1;forward=turn=0;peek=null;keys.clear();
    puck.style.transform='none';
  }
  pad.onpointerdown=e=>{
    if(pid!==-1||e.button!==0)return;
    e.preventDefault();onInput();pid=e.pointerId;
    pad.setPointerCapture(pid);track(e);
  };
  pad.onpointermove=e=>{if(e.pointerId===pid)track(e)};
  pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{
    if(e.pointerId===pid){pid=-1;turn=forward=0;puck.style.transform='none'}
  };
  canvas.onpointerdown=e=>{
    if(peek||e.button!==0)return;
    peek=[e.pointerId,e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(peek?.[0]!==e.pointerId)return;
    const next=[e.pointerId,e.clientX,e.clientY];
    onLook(3.03*(peek[1]-next[1])/canvas.clientWidth,2.2*(peek[2]-next[2])/canvas.clientHeight);
    peek=next;
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
    if(peek?.[0]===e.pointerId)peek=null;
  };
  for(const el of [pad,canvas])el.oncontextmenu=e=>e.preventDefault();
  window.addEventListener('blur',reset);
  document.addEventListener('visibilitychange',reset);
  const accepted=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD'];
  window.onkeydown=e=>{
    if(!accepted.includes(e.code)||document.querySelector('dialog[open]')||document.body.dataset.state!=='walk')return;
    onInput();keys.add(e.code);e.preventDefault();
  };
  window.onkeyup=e=>keys.delete(e.code);
  const key=(a,b)=>keys.has(a)||keys.has(b)?1:0;
  const norm=v=>Math.max(-1,Math.min(1,v));
  return {reset,axes:()=>[norm(turn+key('KeyA','ArrowLeft')-key('KeyD','ArrowRight')),norm(forward+key('KeyW','ArrowUp')-key('KeyS','ArrowDown'))]};
}
