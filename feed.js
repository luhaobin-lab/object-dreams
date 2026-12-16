import {relief} from './glyphs.js'
const $=s=>document.querySelector(s);
const dlg=$('#sheet'), form=$('#commentForm');
const views=['comments','send','bookmarks'];
import {titles as title} from './volumes.js'
const local=new Map();
function read(k){
  try{return localStorage.getItem('dream-five:'+k)??local.get(k)}catch{return local.get(k)}
}
function save(k,v){
  local.set(k,v);
  try{localStorage.setItem('dream-five:'+k,v);return true}catch{return false}
}
const visitor=read('guest')||Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
save('guest',visitor);
const has=id=>read(id)==='1';
export function createFeed({toast,freeze,link,enter}){
  let current='',which='',social=new Map(),sequence=0;
  const offline=document.documentElement.dataset.host!=='lan'
  const notice=offline?'仅保存在这台设备':'同一局域网可见 · 重启服务后清空'
  const empty={likes:0,comments:[],liked:false};
  const get=()=>social.get(current)??empty;
  function paint(){
    $('#like').setAttribute('aria-pressed',String(get().liked));
    $('#likes').textContent=get().likes||'';
    $('#replies').textContent=get().comments.length||'';
    $('#mark').setAttribute('aria-pressed',String(has(current)));
    $('#mark').setAttribute('aria-label',has(current)?'取消收藏':'收藏');
    if(which==='comments'&&dlg.open){
      $('#replyTitle').textContent='评论 · '+get().comments.length;
      const list=$('#commentList');
      list.replaceChildren();
      for(const comment of get().comments){
        const row=document.createElement('li');
        const by=document.createElement('small');
        by.textContent='匿名访客   ·   '+new Date(comment.at).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'});
        const text=document.createElement('p');
        text.textContent=comment.text;
        row.append(by,text);list.append(row);
      }
    }
  }
  async function sync(body=null){
    if(!current)return false;
    const id=current,ticket=++sequence;
    if(offline){
      let data
      try{data=JSON.parse(read('local:'+id))}catch{}
      if(!data)data={...empty}
      if(body?.comment)data.comments=[{text:body.comment,at:Date.now()},...data.comments].slice(0,80)
      if(body?.liked!=null){data.liked=body.liked;data.likes=Number(body.liked)}
      if(body&&!save('local:'+id,JSON.stringify(data)))toast('仅本次浏览可用')
      social.set(id,data);paint();return true
    }
    const options={headers:{'X-Visitor':visitor}};
    if(body){
      options.method='POST';options.headers['Content-Type']='application/json';
      options.body=JSON.stringify(body);
    }
    try{
      const response=await fetch('/api/social/'+id,options);
      if(!response.ok)throw Error(response.status===429?'操作太快，请稍后再试':'这次没能同步，请重试');
      const data=await response.json();
      if(ticket===sequence&&current===id){social.set(id,data);paint()}
      return true;
    }catch(error){
      if(ticket===sequence&&current===id){
        const msg=error instanceof TypeError?'暂时无法连接本地服务':error.message;
        if(which==='comments'&&dlg.open)$('#notice').textContent=msg;
        else if(body)toast(msg);
      }
      return false;
    }
  }
  function show(view){
    freeze();
    which=view;
    for(const id of views)$('#'+id).hidden=id!==view;
    if(!dlg.open)dlg.showModal();
    paint();
  }
  $('#like').onclick=async()=>{
    $('#like').disabled=true;
    try{await sync({liked:!get().liked})}finally{$('#like').disabled=false}
  };
  const mark=$('#mark')
  let hold,held=false
  mark.oncontextmenu=e=>e.preventDefault()
  mark.onpointerdown=()=>{held=false;hold=setTimeout(()=>{held=true;saves()},590)}
  mark.onpointercancel=mark.onpointerup=mark.onpointerleave=()=>clearTimeout(hold)
  mark.onclick=()=>{
    if(held){held=false;return}
    if(!current)return;
    const ok=save(current,has(current)?'0':'1');
    paint();toast(has(current)?(ok?'已收藏 · 长按星星查看':'仅本次浏览可用'):'已取消收藏',1050);
  };
  $('#discuss').onclick=()=>{
    $('#notice').textContent=notice;
    show('comments');sync();
  };
  form.onsubmit=async e=>{
    e.preventDefault();
    const text=$('#words').value.trim();
    if(!text||[...text].length>120){$('#notice').textContent='请写下 1 至 120 个字';return}
    const id=current;
    $('#post').disabled=true;
    if(await sync({comment:text})&&current===id){
      $('#words').value='';$('#words').blur();
      $('#commentList').scrollTop=0;$('#notice').textContent=notice;
    }
    $('#post').disabled=false;
  };
  function saves(){
    const list=$('#saves');list.replaceChildren();
    for(const id of Object.keys(title).filter(has)){
      const row=document.createElement('button');
      const file=document.createElement('i')
      file.id='saved-'+id;file.setAttribute('aria-hidden','true')
      relief(file,id,0)
      row.append(file,document.createTextNode(title[id]))
      row.onclick=()=>{dlg.close();if(current!==id)enter(id)};
      list.append(row);
    }
    show('bookmarks');
  };
  $('#link').onclick=()=>{
    if(!current)return;
    $('#url').value=link();$('#native').hidden=!navigator.share;
    show('send');
  };
  $('#copy').onclick=async()=>{
    const field=$('#url');
    field.focus();field.select();field.setSelectionRange(0,field.value.length);
    try{
      if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(field.value);
      else if(!document.execCommand('copy'))throw Error('manual');
      dlg.close();toast('视角链接已复制');
    }catch{$('#shareTip').textContent='请长按上方链接，选择拷贝'}
  };
  $('#native').onclick=async()=>{
    try{await navigator.share({title:title[current],url:$('#url').value});dlg.close()}
    catch(e){if(e.name!=='AbortError')$('#shareTip').textContent='请点复制链接，再发给朋友'}
  };
  $('#close').onclick=()=>dlg.close();
  dlg.addEventListener('close',()=>{which='';$('#words').blur()});
  let outside=false
  dlg.addEventListener('pointerdown',e=>{outside=e.target===dlg&&e.clientY<dlg.getBoundingClientRect().top})
  dlg.addEventListener('click',e=>{if(outside&&e.target===dlg&&e.clientY<dlg.getBoundingClientRect().top)dlg.close();outside=false});
  let down;
  $('#handle').onpointerdown=e=>{down=e.clientY;$('#handle').setPointerCapture(e.pointerId)};
  $('#handle').onpointerup=e=>{if(e.clientY-down>40)dlg.close()};
  return {
    display(id){
      if(id!==current)$('#words').value='';
      current=id;paint();
      sync();
    },
    refresh:()=>sync()
  };
}
