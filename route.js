// Plan a tap in the walkable XZ plane. No hidden turn, camera rail or forced waypoint.
export function route(x,z,tx,tz,blocked) {
  function visible(a,b,c,d){
    const n=Math.max(1,Math.ceil(Math.hypot(c-a,d-b)/.048));
    for(let i=1;i<=n;i++)if(blocked(a+(c-a)*i/n,b+(d-b)*i/n))return false;
    return true;
  }
  if(visible(x,z,tx,tz))return [[tx,tz]];
  const step=.2, radius=Math.min(160,Math.max(48,Math.ceil(Math.hypot(tx-x,tz-z)/step)+24)), side=radius*2+1;
  const prev=new Int32Array(side*side).fill(-1),q=new Int32Array(prev.length);
  const mid=radius*(side+1);
  function point(i){return [x+(i%side-radius)*step,z+(Math.floor(i/side)-radius)*step]}
  let tail=1, best=mid, dist=Infinity;
  prev[mid]=mid;q[0]=mid;
  for(let head=0;head<tail;head++){
    const i=q[head],[a,b]=point(i),d=(a-tx)**2+(b-tz)**2;
    if(d<dist){best=i;dist=d}
    if(d<.021)break;
    if(i%side===0||i%side===side-1||i<side||i>=side*(side-1))continue;
    for(const delta of [side,-side,1,-1]){
      const next=i+delta;
      if(prev[next]!==-1)continue;
      const [c,e]=point(next);
      if(blocked(c,e)||blocked((c+a)*.5,(e+b)*.5))continue;
      prev[next]=i;q[tail++]=next;
    }
  }
  const reverse=[];
  for(let i=best;i!==mid;i=prev[i])reverse.push(point(i));
  const result=[];
  while(reverse.length){
    let idx=0;
    while(idx<reverse.length-1&&!visible(x,z,...reverse[idx]))idx++;
    [x,z]=reverse[idx];result.push([x,z]);reverse.length=idx;
  }
  return result;
}
