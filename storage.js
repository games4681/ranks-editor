(()=>{
const KEY='gamesil-studio-v18';let restoring=true;
const note=document.createElement('small');note.hidden=true;note.setAttribute('role','alert');document.getElementById('status').after(note);
const fields=()=>[...document.querySelectorAll('#rankPanel input,#rankPanel select')].filter(e=>e.type!=='file'&&(e.id||e.dataset.key||e.closest('#anim')));
const id=e=>e.id||e.dataset.key||'anim:'+e.value;
function imageData(im){if(!im)return null;const c=document.createElement('canvas');c.width=Math.min(im.naturalWidth||im.width,128);c.height=Math.min(im.naturalHeight||im.height,128);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/png')}
function loadImage(src){return new Promise(ok=>{if(!src)return ok(null);const im=new Image();im.onload=()=>ok(im);im.onerror=()=>ok(null);im.src=src})}
let timer;window.rankStorage={flush:()=>save(),ready:()=>!restoring};function save(){if(restoring||window.rankStorage.suspend)return;try{const state={fields:Object.fromEntries(fields().map(e=>[id(e),e.type==='checkbox'?e.checked:e.value])),saved:saved.map(r=>({...r,custom:imageData(r.custom)})),custom:imageData(custom),editing,autoGroup};localStorage.setItem(KEY,JSON.stringify(state));note.textContent='';note.hidden=true}catch(e){note.hidden=false;note.textContent='⚠ השמירה נכשלה: '+e.message}}
function queue(){clearTimeout(timer);timer=setTimeout(save,100)}
const oldRefresh=refresh;refresh=function(){oldRefresh();save()};
document.addEventListener('input',queue);document.addEventListener('change',queue);document.addEventListener('click',queue);window.addEventListener('pagehide',save);window.addEventListener('gamesil-image',save);
(async()=>{try{const raw=localStorage.getItem(KEY);if(raw){const state=JSON.parse(raw);for(const e of fields())if(Object.hasOwn(state.fields,id(e))){if(e.type==='checkbox')e.checked=state.fields[id(e)];else e.value=e.id==='style'?rankStyle(state.fields[id(e)]):e.id==='ico'?rankIcon(state.fields[id(e)]):state.fields[id(e)]}saved=await Promise.all(state.saved.map(async r=>({...r,style:rankStyle(r.style),ico:rankIcon(r.ico),custom:await loadImage(r.custom)})));custom=await loadImage(state.custom);editing=Number.isInteger(state.editing)&&state.editing<saved.length?state.editing:-1;autoGroup=state.autoGroup!==false;if(editing>=0)$('add').textContent='שמור שינויים';refresh();window.studioStorage?.redraw();}}catch(e){note.hidden=false;note.textContent='⚠ לא ניתן לשחזר: '+e.message;return}finally{restoring=false}save()})();
})();
