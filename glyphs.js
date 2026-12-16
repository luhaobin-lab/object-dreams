// Native-size indexed bitmaps. Each letter is a colour, dots are transparent.
// No vector effects are scaled up with the browser's pixel ratio.
const ink={k:'#101023',n:'#383856',v:'#76769b',s:'#a7afc5',a:'#d6dbde',w:'#ffffff',c:'#00ffff',b:'#0095ff',u:'#233abd',i:'#051480',g:'#008881',l:'#92f7e8',y:'#ffff60',o:'#ffaa20',r:'#e92a45',p:'#ff9492',t:'#a01248',m:'#66084a',d:'#994d00'}
const red={a:'#fa3455',s:'#dc003d',w:'#ffd0c2',v:'#af0031',n:'#690035',k:'#340016'}
const gold={a:'#ffdd19',s:'#ffb812',w:'#ffffb0',v:'#cc6e01',n:'#993901',k:'#481700'}
const glyphs={
like:`
...kkkk....kkkk
..kwwwwk..kwwawk
.kwwaaawkkwaaassk
.kwawaaawaaaaassk
kwawwaaaaaaaasassk
kwaaaaaaaaaasassvk
kwaaaawaaaasasssvk
.kwaaaaaaasasssvk
.kwaaaaaasassssvk
..kwaaaasassssvk
...kaaasassssvk
....ksasssssvk
.....ksssssvk
......ksssvk
.......ksvk
........kk`,
discuss:`
...kkkkkkkkkk
..kwwwwwwwwwwk
.kwwwwwwwwwwwwk
kwwwwwwwwwwwwwak
kwwwwwwwwwwwwwak
kwwkkwwkkwwkkwak
kwwkkwwkkwwkkwakkk
kwwwwwwwwwwwwwakck
.kaawwwwwwwwaaskcbk
..ksaaaaaaaasskccbk
...kkawskkkkkkccbbk
....kwskwcccccbbbk
....kak.kcccbbubbk
...ksk...kkkkkubbk
...kk.........kbbk
...............kbk
................kk`,
mark:`
.........k
........kwk
........kwk
.......kwwak
.......kwaak
......kwaaaak
.kkkkkkwaaaakkkkkk
.kwwwwwaaaaaaaaaak
..kwaaaaaaaaaassk
...kwaaaaaaaassk
....kaaaaaaassk
.....kwaaaassk
.....kwaasassk
....kwaasssassk
....kaaskkksssk
...kassk...kssvk
...kskk.....kkvk
...kk.........kk`,
link:`
..........kk
..........kwk
..........klwk
.......kkkkllwk
.....kwwwlllllwk
....kwlllllclllwk
...kwllcccccccccck
..kwlccggggbcccck
..klcgkkkkkbccck
.klcgk....kbcck
.klgk.....kbck
.klgk.....kgk
.klk......kk
.kk
.k`,
sound:`
........k
.......kwk...n
......kwak.n..n
.....kwaak..n..n
.kkkkwaask...n.n
kwaakaaask.n.n.n
kwsskasssk.n.n.n
kassksssvk...n.n
.kkkkssvvk..n..n
.....ksvvk.n..n
......kvvk...n
.......kvk
........k`,
mute:`
........k
.......kwk
......kwak
.....kwaak.r...r
.kkkkwaask..r.r
kwaakaaask...r
kwsskasssk..r.r
kassksssvk.r...r
.kkkkssvvk
.....ksvvk
......kvvk
.......kvk
........k`,
cursor:`
k
kk
kwk
kwwk
kwwwk
kwwwwk
kwwwwwk
kwwwwwwk
kwwwwwwwk
kwwwwwwwwk
kwwwwwkkkkk
kwwkwwk
kwk.kwwk
kk..kwwk
k....kwwk
.....kwwk
......kk`,
file:`
...kkkkkkkkkk
...kwwwwwwwwkk
...kwwwwwwwwkak
...kwwwwwwwwkawk
...kwwwwwwwwkkkkk
...kwuuuuuuuuuiak
...kwucccccccbiak
...kwucwwwwwwbiak
...kwucwuuuwcbiak
...kwucwucuwcbiak
...kwucwwwwwcbiak
...kwubbbbbbubiak
...kwiiiiiiiiiiak
...kwwwwwwwwwwwak
...kasssssssssssk
...kkkkkkkkkkkkkk`,
mouse:`
...........nn
...........vn
...........nv
..........nv
.........nv
.........vn
......knnnnnkk
....kkwwwwwwaakk
...kwwwwwknwaassk
..kwwwwaaknwasssvk
.kwawaaaaknaasssvvk
.kwwaaaaaknaassvvnk
kwawaaaaaknaassvvnk
kwawaaaasknasssvvnk
kwaaaaassknassvvvnk
knnnnnnnnnnnnnnnnnk
kwwwwwwwwwwwaaasvnk
kwawaaaaaaaaaassvnk
kwaaaaaaaaaaasssvnk
kwaaaaaaaaaasassvnk
kwaaaaaaaaasassvvnk
.kwaaaaaaasassvvnk
.kwaaaaaasasssvvnk
..kwaaaaassssvvnk
...kaaaassssvvnk
....kkssssvvnkk
......kkkkkkk`,
arrow:`
....k
...kwk
..kwwwk
.kwwwwwk
kwwwwwwwk
kkknnnkkk`
}
export function bitmap(key,pal={},scale=1.75){
 const table={...ink,...pal},rows=glyphs[key].trimEnd().split('\n').slice(1)
 const c=document.createElement('canvas')
 c.width=Math.max(...rows.map(r=>r.length));c.height=rows.length
 const ctx=c.getContext('2d')
 rows.forEach((r,y)=>Array.from(r).forEach((v,x)=>{if(table[v]){ctx.fillStyle=table[v];ctx.fillRect(x,y,1,1)}}))
 c.style.width=Math.round(c.width*scale)+'px';c.style.height=Math.round(c.height*scale)+'px'
 c.setAttribute('aria-hidden','true')
 return c
}
export function mountStick(pad){
 for(const key of ['like','discuss','mark','link','sound']){
  const el=document.getElementById(key)
  el.prepend(bitmap(key,{},key==='sound'?1.5:1.75))
  if(key==='like'||key==='mark'||key==='sound'){
    const on=key==='sound'?bitmap('mute',{},1.5):bitmap(key,key==='like'?red:gold)
    on.className='alt';el.append(on)
  }
 }
 const knob=document.createElement('span');knob.id='knob'
 knob.append(bitmap('mouse',{},1.8))
 for(let i=0;i<4;i++){
   const a=bitmap('arrow',i?{}:{w:'#52fbff'},1.5)
   a.style.transform='rotate('+i*90+'deg) translateY(calc(var(--size)*-.398))'
   pad.append(a)
 }
 pad.append(knob)
 document.querySelector('.pointer').append(bitmap('cursor',{},1.5))
}
export function relief(el,id,index){
 if(el.dataset.icon)return
 el.dataset.icon='1';el.append(bitmap('file',{},1.45))
}
