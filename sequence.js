// The red door has a fixed destination once the visitor gets close.
// Select across the remaining intensity range, deliberately varying the cadence.
export function contrast(a,b) {
  return Math.abs(a.intensity-b.intensity)+(a.space!==b.space?13:0)+
    (['open','city'].includes(a.space)!==['open','city'].includes(b.space)?8:0)
}
export function pickDoor(pool,from,{jump=false,setup=false,rng=Math.random}={}){
  const choices=pool.map(s=>({id:s.id,score:contrast(from,s),gap:Math.abs(from.intensity-s.intensity)}))
  if(!choices.length)return
  const max=choices.reduce((n,c)=>Math.max(n,c.score),0)
  const possible=jump?choices.filter(c=>c.score>=max-7):choices.filter(c=>c.gap>=9&&c.gap<=43)
  let bucket=possible.length?possible:choices
  if(!jump&&bucket.length>1){
    // Keep enough of both extremes in the deck. Spend the middle of the
    // range on quieter doors and set up the next deliberate cut.
    const score=({id})=>{
      const s=pool.find(n=>n.id===id)
      return setup?-Math.abs(30-Math.abs(s.intensity-50)):50-Math.abs(s.intensity-50)
    }
    const values=bucket.map(score),target=Math.max(...values)
    bucket=bucket.filter((_,i)=>values[i]>=target-(setup?9:6))
  }
  return bucket[Math.floor(rng()*bucket.length)].id
}
