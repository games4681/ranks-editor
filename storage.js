(()=>{
const KEY='gamesil-studio-v18';let restoring=true;
const note=document.createElement('small');note.style.display='block';document.querySelector('header').append(note);
const fields=()=>[...document.querySelectorAll('#rankPanel input,#rankPanel select,main:not(#rankPanel) input,main:not(#rankPanel) select,main:not(#rankPanel) textarea')].filter(e=>e.type!=='file'&&(e.id||e.dataset.key||e.closest('#anim')));
const id=e=>e.id||e.dataset.key||'anim:'+e.value;
function imageData(im){if(!im)return null;const c=document.createElement('canvas');c.width=Math.min(im.naturalWidth||im.width,128);c.height=Math.min(im.naturalHeight||im.height,128);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/png')}
function loadImage(src){return new Promise(ok=>{if(!src)return ok(null);const im=new Image();im.onload=()=>ok(im);im.onerror=()=>ok(null);im.src=src})}
let timer;function save(){if(restoring)return;try{const state={fields:Object.fromEntries(fields().map(e=>[id(e),e.type==='checkbox'?e.checked:e.value])),saved:saved.map(r=>({...r,custom:imageData(r.custom)})),custom:imageData(custom),editing,autoGroup,skins:window.studioStorage?.getSkins().map(imageData)};localStorage.setItem(KEY,JSON.stringify(state));note.textContent='✓ נשמר אוטומטית בדפדפן'}catch(e){note.textContent='⚠ השמירה נכשלה: '+e.message}}
function queue(){clearTimeout(timer);timer=setTimeout(save,100)}
const oldRefresh=refresh;refresh=function(){oldRefresh();save()};
document.addEventListener('input',queue);document.addEventListener('change',queue);document.addEventListener('click',queue);window.addEventListener('pagehide',save);window.addEventListener('gamesil-image',save);
(async()=>{try{const raw=localStorage.getItem(KEY);if(raw){const state=JSON.parse(raw);for(const e of fields())if(Object.hasOwn(state.fields,id(e))){if(e.type==='checkbox')e.checked=state.fields[id(e)];else e.value=state.fields[id(e)]}saved=await Promise.all(state.saved.map(async r=>({...r,custom:await loadImage(r.custom)})));custom=await loadImage(state.custom);editing=Number.isInteger(state.editing)&&state.editing<saved.length?state.editing:-1;autoGroup=state.autoGroup!==false;if(editing>=0)$('add').textContent='שמור שינויים';if(state.skins&&window.studioStorage)window.studioStorage.setSkins(await Promise.all(state.skins.map(loadImage)));refresh();window.studioStorage?.redraw();}}catch(e){note.textContent='⚠ לא ניתן לשחזר: '+e.message;return}finally{restoring=false}save()})();
})();
