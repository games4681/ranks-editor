const hebrewGlyphs={"א": "10001/11001/01010/00100/01010/10011/10001", "ב": "11110/00010/00010/00010/00010/00010/11111", "ג": "00110/00010/00010/00010/00110/01010/10011", "ד": "11111/00010/00010/00010/00010/00010/00010", "ה": "11111/00001/00001/10001/10001/10001/10001", "ו": "011/001/001/001/001/001/001", "ז": "111/010/010/010/010/010/010", "ח": "11111/10001/10001/10001/10001/10001/10001", "ט": "10010/10001/10001/10001/10001/10001/01110", "י": "011/001/001/000/000/000/000", "כ": "11110/00001/00001/00001/00001/00001/11110", "ך": "11111/00001/00001/00001/00001/00001/00001", "ל": "10000/10000/11111/00001/00010/00100/01000", "מ": "10110/11001/10001/10001/10001/10001/10111", "ם": "11111/10001/10001/10001/10001/10001/11111", "נ": "00110/00010/00010/00010/00010/00010/11110", "ן": "011/001/001/001/001/001/001", "ס": "11111/10001/10001/10001/10001/10001/01110", "ע": "10001/10001/01001/01001/00110/00100/11000", "פ": "11111/10001/11001/00001/00001/00001/11110", "ף": "11111/10001/11001/00001/00001/00001/00001", "צ": "10001/10001/01010/00100/00010/00001/11111", "ץ": "10001/10001/01010/00100/00010/00010/00010", "ק": "11111/00001/10001/10010/10000/10000/10000", "ר": "11110/00001/00001/00001/00001/00001/00001", "ש": "10101/10101/10101/10101/10101/10001/01110", "ת": "01111/01001/01001/01001/01001/01001/11001"};
// Visual ordering for unpointed Hebrew and mixed Latin/numeric runs.
function rankVisualText(value){
 const str=value.normalize('NFC').replace(/[\u0591-\u05BD\u05BF-\u05C7]/g,'').toUpperCase();
 const rtl=/[א-ת]/.test(str); if(!rtl)return [...str];
 const runs=str.match(/[א-ת]+|[A-Z0-9]+(?:[.+-][A-Z0-9]+)*|[^א-תA-Z0-9]+/g)||[];
 return runs.reverse().flatMap(run=>/[א-ת]/.test(run)?[...run].reverse():[...run]);
}
// Eight independent pixel-art silhouettes. All coordinates are native texture pixels.
function render(c,r,t=0,omitIcon=false){
 if(r.ico!=='none'&&(r.ico==='custom'?!r.custom:!Object.hasOwn(sprites,r.ico)))r={...r,ico:'none'};
 const has=k=>Array.isArray(r.anim)?r.anim.includes(k):r.anim===k;
 const s=r.style==='slantdark'?'slantgloss':r.style, auto={ribbon:[2,1,1,0],bubble:[1,2,1,1],ornate:[2,1,1,1],metal:[1,2,1,1],medal:[2,2,1,1],arcade:[2,2,1,1],jewel:[2,2,1,1],scroll:[2,2,1,1],slantdark:[2,1,1,1],slantgloss:[2,1,1,1],energy:[2,2,1,1],royalglass:[2,3,1,1],crystalcrown:[2,1,1,0]};
 let [sx,sy,spacing,outline]=auto[s]; if(r.font!==packs[s][1]){[sx,sy]=({wide:[2,1],tech:[2,1],thin:[1,2],block:[2,2]})[r.font]||[sx,sy]}
 const letters=rankVisualText(r.name).map(ch=>(hebrewGlyphs[ch]||glyphs[ch]||digits[ch]||(ch===' '?'000/000/000/000/000/000/000':glyphs['-'])).split('/'));
 const tw=letters.reduce((n,g)=>n+g[0].length*sx+spacing*2,0)-spacing*2;
 const H=32, L=r.ico==='none'?2:32, W=Math.max(76,tw+(s==='crystalcrown'?36:24)+Math.round(r.pad/2)), E=L+W;
 c.width=E+3;c.height=H; const x=c.getContext('2d');x.imageSmoothingEnabled=false;
 let a=r.a,b=r.b;if(has('rainbow')){a=`hsl(${t*360},85%,42%)`;b=`hsl(${t*360+75},90%,66%)`}
 const black='#100d13', white='#fff9e9';
 function R(u,v,w,h,col){if(w<=0||h<=0)return;x.fillStyle=col;x.fillRect(Math.round(u),Math.round(v),Math.round(w),Math.round(h))}
 function P(points,col){ // scanline rasterization: no antialiased edges
  let min=Math.floor(Math.min(...points.map(p=>p[1]))),max=Math.ceil(Math.max(...points.map(p=>p[1])));for(let y=min;y<max;y++){let hits=[];for(let i=0;i<points.length;i++){let [u,v]=points[i],[q,z]=points[(i+1)%points.length];if((v<=y+.5&&z>y+.5)||(z<=y+.5&&v>y+.5))hits.push(u+(y+.5-v)*(q-u)/(z-v))}hits.sort((a,b)=>a-b);for(let i=0;i+1<hits.length;i+=2)R(Math.ceil(hits[i]-.5),y,Math.ceil(hits[i+1]-.5)-Math.ceil(hits[i]-.5),1,col)} }
 function G(u,v,w,h){let g=x.createLinearGradient(u,v,u+w,v+h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
 function cut(u,v,w,h,k,col){P([[u+k,v],[u+w-k,v],[u+w,v+k],[u+w,v+h-k],[u+w-k,v+h],[u+k,v+h],[u,v+h-k],[u,v+k]],col)}
 function capsule(u,v,w,h,col){P([[u+6,v],[u+w-6,v],[u+w-6,v+2],[u+w-3,v+2],[u+w-3,v+5],[u+w,v+5],[u+w,v+h-5],[u+w-3,v+h-5],[u+w-3,v+h-2],[u+w-6,v+h-2],[u+w-6,v+h],[u+6,v+h],[u+6,v+h-2],[u+3,v+h-2],[u+3,v+h-5],[u,v+h-5],[u,v+5],[u+3,v+5],[u+3,v+2],[u+6,v+2]],col)}
 function circle(u,v,d,col){for(let j=0;j<d;j++){let q=Math.sqrt(Math.max(0,(d/2)**2-(j+.5-d/2)**2));R(u+Math.ceil(d/2-q),v+j,Math.floor(2*q),1,col)}}
 function spark(u,v,col=white){R(u-2,v,5,1,col);R(u,v-2,1,5,col)}
 function shine(u,v,w,h){P([[u,v],[u+12,v],[u+12+h,v+h],[u+h,v+h]],'#ffffff30');P([[u+w-25,v],[u+w-18,v],[u+w-18+h/2,v+h],[u+w-25+h/2,v+h]],'#ffffff22')}
 function rail(u,v,w,col){R(u,v,w,3,black);R(u+1,v+1,w-2,1,col);R(u+2,v+1,Math.max(1,w/3),1,white)}
 function corner(u,v,flipX,flipY,col){for(let [dx,dy,ww,hh] of [[0,0,7,2],[0,0,2,7],[2,2,3,1],[2,2,1,3]])R(u+(flipX?-dx-ww:dx),v+(flipY?-dy-hh:dy),ww,hh,col)}
 let g=G(L,5,W,23), edge=r.border||a, trim=r.border||b;
 if(s==='royalglass'){
  let u=2,w=E-2, gold=r.border||'#e9bc55';cut(u,1,w,30,4,black);cut(u+1,2,w-2,28,3,gold);cut(u+3,4,w-6,24,2,'#67451e');cut(u+4,5,w-8,22,2,g);R(u+6,6,w-12,1,'#fff1b1');R(u+6,7,w-12,6,'#ffffff32');R(u+6,23,w-12,3,'#0006');R(u+6,27,w-12,1,'#fff1b1');if(L>2){R(L-3,6,2,20,gold);R(L-1,6,1,20,'#0007')}for(let q of [3,E-2]){R(q-2,14,4,4,gold);R(q-1,15,2,2,white)}
 }else if(s==='crystalcrown'){
  let u=L+2,w=W-4;function gem(cx,top,base,half){let pts=[[cx,top],[cx+half,top+half],[cx+half,base-3],[cx,base],[cx-half,base-3],[cx-half,top+half]];P(pts,white);P([[cx,top+2],[cx+half-1,top+half],[cx+half-1,base-4],[cx,base-1],[cx-half+1,base-4],[cx-half+1,top+half]],a);P([[cx,top+2],[cx,base-2],[cx-half+1,base-4],[cx-half+1,top+half]],b);R(cx-1,top+half,1,base-top-half-3,'#ffffff99')}
  for(let [q,y,h] of [[L+W/2-9,5,4],[L+W/2,0,7],[L+W/2+9,5,4]])gem(Math.round(q),y,22,h);cut(u,10,w,20,3,white);cut(u+1,11,w-2,18,2,black);R(u+3,12,w-6,16,b);R(u+5,14,w-10,12,a);R(u+6,15,w-12,10,b);for(let q of [L+9,E-9]){P([[q-9,10],[q+9,10],[q+5,20],[q+9,28],[q-9,28],[q-5,20]],white);gem(q,4,31,7)}
 }else if(s==='slantdark'||s==='slantgloss'){
  const sl=(u,v,w,h,col)=>cut(u,v,w,h,2,col);
  sl(L,4,W,24,black);sl(L+2,6,W-4,20,edge);sl(L+4,8,W-8,16,s==='slantdark'?'#34343a':g);sl(L+5,9,W-10,6,'#ffffff38');sl(L+5,19,W-10,4,'#0006');
  for(let u of [L+12,E-24]){P([[u,8],[u+7,8],[u-1,23],[u-8,23]],'#ffffff44');R(u,7,9,1,trim);R(u-6,24,9,1,trim)}
  if(s==='slantdark'){for(let u of [L+12,E-15]){spark(u,15,trim);R(u-5,21,9,1,edge)}}else{R(L+12,7,W-24,1,'#ffffff99');R(L+6,25,W-22,1,trim)}
 }else if(s==='energy'){
  R(L,5,W,22,black);R(L+1,6,W-2,20,edge);R(L+3,8,W-5,16,g);R(L+4,9,W-7,3,'#ffffff55');R(L+4,21,W-7,3,'#0006');R(L+4,6,W-7,1,trim);R(L+4,25,W-7,1,trim);R(L+5,15,W-10,2,'#ffffffaa');R(L+7,16,W-14,1,white);
 }else if(s==='ribbon'){
  function flag(u,v,w,h,col){P([[u,v],[u+w-7,v],[u+w-7,v+2],[u+w-3,v+2],[u+w-3,v+5],[u+w,v+5],[u+w,v+h-5],[u+w-3,v+h-5],[u+w-3,v+h-2],[u+w-7,v+h-2],[u+w-7,v+h],[u,v+h],[u+7,v+h-7],[u+7,v+7]],col)}
  flag(L,5,W,22,black);flag(L+1,6,W-2,20,edge);flag(L+2,7,W-4,18,g);R(L+10,8,W-19,2,'#ffffffbb');R(L+10,23,W-19,2,'#ffffff88');R(L+11,11,2,10,'#ffffffbb');R(L+13,18,W-23,4,'#0004');
 }else if(s==='bubble'){
  cut(L,3,W,26,3,black);cut(L+2,5,W-4,22,2,edge);cut(L+4,7,W-8,18,2,g);R(L+5,8,W-10,8,'#ffffff55');R(L+5,23,W-10,2,'#ffffffaa');
  for(let u of [L+8,L+16,E-16,E-8]){let v=10+u%9;R(u,v,3,1,white);R(u-1,v+1,1,3,white);R(u+3,v+1,1,3,white);R(u,v+4,3,1,white)}for(let u of [L+4,L+W*.24,E-4]){spark(u,5);spark(u+3,26)}
 }else if(s==='ornate'){
  cut(L+2,5,W-4,22,5,black);cut(L+4,7,W-8,18,4,edge);cut(L+6,9,W-12,14,3,'#29282b');for(let v of [3,26]){rail(L+W*.22,v,W*.24,trim);rail(L+W*.54,v,W*.24,trim);R(L+W/2-2,v-1,5,5,black);R(L+W/2-1,v,3,3,'#69e7a7')}for(let u of [L,E])for(let v of [3,29]){corner(u,v,u===E,v===29,black);corner(u+(u===E?-1:1),v+(v===29?-1:1),u===E,v===29,trim)}
 }else if(s==='metal'){
  cut(L,4,W,24,3,black);cut(L+1,5,W-2,22,2,r.border||black);cut(L+3,7,W-6,18,2,g);R(L+4,8,W-8,6,'#ffffff30');R(L+4,21,W-8,4,'#0005');for(let u=L+5;u<E-24;u+=27)P([[u,8],[u+9,8],[u+25,24],[u+16,24]],'#ffffff32');
  for(let v of [3,26]){for(let j=0;j<4;j++){let u=L+5+j*(W-10)/4;rail(u,v,(W-10)/4-4,r.border|| (j%2?b:'#9c969c'));R(u+1,v+2,2,1,'#d5cdd3')} }for(let u of [L,E])for(let v of [3,29]){corner(u,v,u===E,v===29,'#5b555c');corner(u+(u===E?-1:1),v+(v===29?-1:1),u===E,v===29,'#c4bfc4')}R(L+1,11,2,10,'#a29aa3');R(E-3,11,2,10,'#a29aa3');
 }else if(s==='medal'){
  capsule(L,4,W,24,black);capsule(L+2,6,W-4,20,edge);capsule(L+4,8,W-8,16,black);capsule(L+5,9,W-10,14,g);R(L+8,10,W-16,5,'#ffffff44');R(L+8,19,W-16,3,'#0005');for(let v of [2,27]){rail(L+W*.26,v,W*.22,trim);rail(L+W*.52,v,W*.22,trim)}for(let u of [L+10,E-11]){spark(u,16,'#171329');R(u,16,1,1,b)}
 }else if(s==='arcade'){
  R(L,4,W,24,black);R(L+1,5,W-2,22,edge);R(L+2,6,W-4,20,g);R(L+3,7,W-6,1,white);R(L+3,24,W-6,1,'#ffffff99');for(let j=0;j<14;j++){let u=L+5+(j*19)%(W-15),v=9+j*7%14;R(u,v,4+j%8,1,j%2?'#ffffff55':'#0002')}for(let u of [L+3,E-5])for(let v of [7,23])R(u,v,2,2,white);
 }else if(s==='jewel'){
  cut(L,3,W,26,4,black);cut(L+2,5,W-4,22,3,r.border||'#b47a35');cut(L+3,6,W-6,20,3,g);R(L+5,7,W-10,6,'#ffffff55');R(L+5,21,W-10,4,'#0008');shine(L+5,8,W-10,14);for(let u of [L+3,E-3])for(let v of [5,27])corner(u,v,u>L+4,v>10,'#ffe2a0');for(let v of [2,29]){rail(L+W*.29,v,W*.42,r.border||'#e3ae62');P([[L+W/2,v-3],[L+W/2+3,v],[L+W/2,v+3],[L+W/2-3,v]],black);spark(L+W/2,v,b)}
 }else if(s==='scroll'){
  P([[L,16],[L+9,6],[E-9,6],[E,16],[E-9,26],[L+9,26]],black);P([[L+3,16],[L+10,9],[E-10,9],[E-3,16],[E-10,23],[L+10,23]],a);R(L+8,5,W-16,22,black);R(L+10,8,W-20,16,g);R(L+10,8,W-20,3,'#0004');for(let u=L+13;u<E-18;u+=15){R(u,12,7,2,'#0002');R(u,14,2,5,'#0002');R(u+2,17,5,2,'#0002');R(u+5,15,2,2,'#0002')}for(let u of [L+5,E-14]){cut(u,1,10,30,2,black);R(u+2,4,6,24,r.border||'#76513c');R(u+3,5,2,22,'#aa7957');R(u,2,10,4,r.border||'#9a6b4d');R(u,26,10,4,r.border||'#9a6b4d')}for(let v of [3,27]){rail(L+W*.32,v,W*.36,trim);R(L+W/2-1,v-1,2,5,black)}
 }
 if(has('shine')||has('pulse')){x.save();x.globalCompositeOperation='source-atop';if(has('shine')){let q=L-20+t*(W+40);P([[q,0],[q+5,0],[q+25,32],[q+20,32]],'#ffffff66')}if(has('pulse')) R(L,0,W,32,`rgba(255,255,255,${.1*(1+Math.sin(t*6.283))})`);x.restore()}
 if(r.ico!=='none'){
  if(s==='energy'){drawEnergyRankIconPanel(x,edge,trim)}else if(s==='slantdark'||s==='slantgloss'){cut(1,3,30,26,2,black);cut(3,4,26,24,1,edge);cut(5,5,22,22,1,g)}else if(s==='bubble'||s==='medal'){circle(1,1,30,black);circle(2,2,28,edge);circle(3,3,26,g);if(s==='bubble')for(let u of [4,26])for(let v of [5,26])spark(u,v);else{rail(10,1,12,b);rail(10,28,12,b)}}
  else if(s==='crystalcrown'){R(2,8,28,24,black);R(4,9,24,22,g);R(6,9,20,1,white)}
  else if(s!=='ribbon'&&s!=='scroll'&&s!=='royalglass'){R(2,3,28,26,black);R(4,5,24,22,g);R(6,4,20,1,white);if(['metal','ornate','jewel'].includes(s)){const col=s==='metal'?'#a6a0a6':b;for(let u of [3,27])for(let v of [4,26])R(u,v,2,2,col)}}
  // Align the visible icon with the centre of its 32×32 compartment.
  if(!omitIcon){const cy=s==='crystalcrown'?20:H/2;if(r.ico==='custom'&&r.custom)drawCustomRankIcon(x,r.custom,L/2,cy);else drawIcon(x,r.ico,L/2,cy);}
 }
 let px=L+Math.floor((W-tw)/2),py=s==='crystalcrown'?17:Math.floor((H-7*sy)/2),pixels=[];
 letters.forEach((g,i)=>{let offset=has('move')?Math.round(2*Math.sin(2*Math.PI*(t-(/[א-ת]/.test(r.name)?letters.length-1-i:i)/6))):0;g.forEach((line,j)=>[...line].forEach((v,k)=>{if(v==='1')pixels.push([px+k*sx,py+j*sy+offset,j])}));px+=g[0].length*sx+spacing*2});
 const flash=has('flash')?Math.max(0,1-Math.abs(t-.5)*4):0; const cover=flash>.65?1:flash; const visible=pixels.filter(([u])=>!has('flash')||u>L+W*cover);
 for(let [u,v,j] of visible){if(s==='crystalcrown')R(u+1,v+1,sx,sy,'#ffffff55');else if(s==='ribbon')R(u+1,v+1,sx,sy,'#15311b');else{R(u-1,v-1,sx+2,sy+3,black);if(s==='ornate')R(u,v+2,sx,sy,b)}}
 for(let [u,v,j] of visible)R(u,v,sx,sy,s==='crystalcrown'?(r.fg==='#ffffff'?'#241c38':r.fg):s==='ribbon'?r.fg:j>=5?'#b9bac4':j===4?'#e2e1e7':r.fg);
 if(flash>0){x.save();x.globalCompositeOperation='source-atop';let w=Math.min(W,Math.ceil(W*cover));R(L,9,w,14,`rgba(255,255,255,${flash*.45})`);R(L,14,w,4,`rgba(255,255,255,${Math.min(1,flash*1.5)})`);R(L,16,w,1,white);x.restore()}
}
const digits={'0':'01110/11011/11011/11011/11011/11011/01110','1':'010/110/010/010/010/010/111','2':'11110/00011/00011/01110/11000/11000/11111','3':'11110/00011/00011/01110/00011/00011/11110','4':'11011/11011/11011/11111/00011/00011/00011','5':'11111/11000/11000/11110/00011/00011/11110','6':'01111/11000/11000/11110/11011/11011/01110','7':'11111/00011/00011/00110/01100/01100/01100','8':'01110/11011/11011/01110/11011/11011/01110','9':'01110/11011/11011/01111/00011/00011/11110','.':'0/0/0/0/0/1/1'};
const sprites={crown:['.........','Y...Y...Y','YY.YYY.YY','YGYGGGYGY','YYYYYYYYY','.YGYGYGY.','.YYYYYYY.','.OOOOOOO.','.........'],star:['....Y....','....Y....','...YYY...','YYYYYYYYY','.YYYYYYY.','..YYYYY..','..YY.YY..','.Y.....Y.','.........'],diamond:['...CCC...','..CWWCC..','.CWWCCCC.','CCCCCCCCC','.CCCCCCC.','..CCCCC..','...CCC...','....C....','.........'],heart:['.........','.RR...RR.','RRRR.RRRR','RRRRRRRRR','RRRRRRRRR','.RRRRRRR.','..RRRRR..','...RRR...','....R....'],sword:['......CCW','.....CCWC','....CCWC.','...CCWC..','..CCWC...','Y.CWC....','.YYC.....','OY.Y.....','O........'],axe:[".....CCCC","....CWWCC","...CWWCCC","...CCCCCC","...OOCCC.","..OO.....",".OO......","OO.......","O........"],book:['.GGGGGGG.','.GWWWWGG.','.GWCCWGG.','.GWWWWGG.','.GGGGGGG.','.GGGGGGG.','.OWWWWWO.','.OOOOOOO.','.........'],play:['RRRRRRRRR','RRRRRRRRR','RRRWRRRRR','RRRWWRRRR','RRRWWWRRR','RRRWWRRRR','RRRWRRRRR','RRRRRRRRR','RRRRRRRRR'],bolt:['....YYY..','...YYY...','..YYY....','.YYYYYYY.','....YYY..','...YYY...','..YYY....','.YY......','.........'],fire:['....R....','...RR.R..','..RORRR..','..ROORR..','.ROYOORR.','.ROYYYOR.','.ROYYORR.','..RRRRR..','.........'],shield:['GGGGGGGGG','GCCCCCCCG','GCCWWWCCG','GCCCCCCCG','GCCCCCCCG','.GCCCCCG.','..GCCCG..','...GCG...','....G....'],moon:['...YYY...','..YY.....','.YY......','.YY......','.YY......','.YY......','..YY.....','...YYYY..','.........'],flower:['...PPP...','...PPP...','.PPPYPPP.','.PPYYYPP.','...PPP...','....G....','..G.G....','...GG....','....G....'],coin:['..YYYYY..','.YOOOOOY.','YOOYYYOOY','YOYYOYYOY','YOYYOYYOY','YOOYYYOOY','.YOOOOOY.','..YYYYY..','.........'],skull:['..WWWWW..','.WWWWWWW.','WWWWWWWWW','WW.WWW.WW','WW.WWW.WW','.WWWWWWW.','..W.W.W..','..WWWWW..','.........']};
Object.assign(sprites,{"arrow": ["....C....", ".....C...", "......C..", "CCCCCCCC.", "CCCCCCCCC", "CCCCCCCC.", "......C..", ".....C...", "....C...."], "sun": ["....Y....", ".Y..Y..Y.", "..YYYYY..", "..YYYYY..", "YYYYYYYYY", "..YYYYY..", "..YYYYY..", ".Y..Y..Y.", "....Y...."], "check": [".........", ".......G.", "......GG.", ".....GG..", "G...GG...", "GG.GG....", ".GGG.....", "..G......", "........."], "music": ["...CCCCCC", "...C....C", "...C....C", "...C....C", "...C..CCC", ".CCC..CCC", ".CCC.....", ".........", "........."], "club": ["...GGG...","..GGGGG..","...GGG...",".GG.G.GG.","GGGGGGGGG","GGGGGGGGG",".GG.G.GG.","....G....","...GGG..."], "spade": ["....P....", "...PPP...", "..PPPPP..", ".PPPPPPP.", "PPPPPPPPP", ".PPP.PPP.", "....P....", "...PPP...", "........."], "gem": [".........","..P......",".PWP..P..",".PVP.PWP.",".PVP.PVP.",".PVPPVVP.",".PPPVVVP.","..PPVVPP.","...PPP..."], "pickaxe": ["..CCCCC..",".CCCCCCC.",".....WCCC",".....OCCC","....OO...","...OO....","..OO.....",".OO......","OO......."], "emerald": ["..GGGGG..",".GGWWGGG.",".GWWGGDG.",".GWGGDDG.",".GGGDDDG.",".GGDDDDG.",".GGDDDDG.",".GGGGGGG.","..GGGGG.."], "grass": ["GGGGGGGGG", "GGGGGGGGG", "GOGGOGGOG", "OOOOOOOOO", "OOYOOOOYO", "OOOOYOOOO", "OOOOOOOOO", "OOOOOOOOO", "........."], "gold": [".........","..YYYYYY.",".YWWYYYYY","YYYYYYYYY","YOOOOOOOY","YOOOOOOOY","OOOOOOOOO",".........","........."], "key": ["..YYY....", ".Y...Y...", ".Y...Y...", "..YYY....", "....Y....", "....YYYY.", "....Y....", "....YYY..", "........."], "camera": [".........", "..WWW....", "WWWWWWWWW", "WCCCCCCCW", "WCCWWWCCW", "WCCWCWCCW", "WCCWWWCCW", "WWWWWWWWW", "........."], "gift": ["..R...R..", "...R.R...", "YYYYYYYYY", "YYYRRRYYY", "OOOOROOOO", "OOORRROOO", "OOORRROOO", "OOOOOOOOO", "........."], "snowflake": ["....C....","....C....","C...C...C",".C.CCC.C.","..CCWCC..",".C.CCC.C.","C...C...C","....C....","....C...."], "potion": ["...YYY...", "...OOO...", "...WWW...", "...WWW...", "..PPPPP..", ".PPWPPPP.", ".PPPPPPP.", "..PPPPP..", "........."], "compass": ["..WWWWW..",".WCCCCCW.","WCCCCCRCW","WCCCCRRCW","WCCCRWCCW","WCCWWCCCW","WCWCCCCCW",".WCCCCCW.","..WWWWW.."], "cloud": [".........", "...WWW...", "..WWWWW..", ".WWWWWWW.", "WWWWWWWWW", "WWWWWWWWW", ".WWWWWWW.", ".........", "........."], "leaf": ["......GGG", "....GGGGG", "...GGGGGG", "..GGGGGG.", ".GGGGGG..", ".GGGGG...", "..GGG....", ".G.......", "G........"], "fish": [".........", "..CCCC..C", ".CCCCCC.C", "CCWCCCCCC", "CCCCCCCCC", ".CCCCCC.C", "..CCCC..C", ".........", "........."], "rocket": ["....W....", "...WWW...", "...WCW...", "...WWW...", "..RWWWR..", "..RWWWR..", "...OOO...", "...YYY...", "....Y...."], "lock": ["..YYYYY..", ".YY...YY.", ".YY...YY.", "YYYYYYYYY", "YYYOOOYYY", "YYYOOOYYY", "YYYYYYYYY", ".YYYYYYY.", "........."], "flag": ["OOCCCCCCC", "OOCCCCCCC", "OOWWWWWWW", "OOCCCCCCC", "OO.......", "OO.......", "OO.......", "OO.......", "........."], "cake": ["....R....", "....Y....", ".WWWWWWW.", "WWWWWWWWW", "WRWWRWWRW", "OOOOOOOOO", "OOOOOOOOO", "OOOOOOOOO", "........."], "pumpkin": ["...GG....", "..OOOOO..", ".OOOOOOO.", "OOYOOOYOO", "OOOOOOOOO", "OOYYYYYOO", ".OOOOOOO.", "..OOOOO..", "........."], "portal": ["..PPPPP..", ".PP...PP.", "PP.CCC.PP", "PP.CCC.PP", "PP.CCC.PP", "PP.CCC.PP", "PP.CCC.PP", ".PP...PP.", "..PPPPP.."], "anchor": ["...CCC...", "...C.C...", "...CCC...", "....C....", "..CCCCC..", "C...C...C", "CC..C..CC", ".CCCCCCC.", "..CCCCC.."], "apple": ["....G....", "...G.....", "..RR.RR..", ".RRRRRRR.", "RRWRRRRRR", "RRRRRRRRR", ".RRRRRRR.", "..RRRRR..", "........."]});
const rankIconPalette={Y:'#ffdc39',O:'#b66a23',G:'#4eaa43',D:'#167b3d',C:'#43d9ef',W:'#fff9e9',R:'#f03b43',P:'#f07bdf',V:'#8c43b3'};
const rankIconGeometry=new Map();
function drawIcon(x,key,cx,cy){
 if(key==='none')return;
 const g=Object.hasOwn(sprites,key)?sprites[key]:null;
 if(!g)return;
 let shape=rankIconGeometry.get(g);
 if(!shape){
  const cells=[];
  let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
  for(let j=0;j<g.length;j++)for(let k=0;k<g[j].length;k++){
   const color=rankIconPalette[g[j][k]];
   if(!color)continue;
   cells.push([k,j,color]);
   minX=Math.min(minX,k);maxX=Math.max(maxX,k);
   minY=Math.min(minY,j);maxY=Math.max(maxY,j);
  }
  if(!cells.length)return;
  // The black 1px outline is symmetric, so these centres include it.
  shape={cells,midX:minX+maxX+1,midY:minY+maxY+1};
  rankIconGeometry.set(g,shape);
 }
 const u=Math.round(cx-shape.midX),v=Math.round(cy-shape.midY);
 x.fillStyle='#17121a';
 for(const [k,j] of shape.cells)x.fillRect(u+k*2-1,v+j*2-1,4,4);
 for(const [k,j,color] of shape.cells){x.fillStyle=color;x.fillRect(u+k*2,v+j*2,2,2)}
}
// Match the previous 21×22 custom PNG raster exactly, then centre its
// nontransparent pixels without altering its effective size or stored image.
const customRankIconCache=new WeakMap();
function drawCustomRankIcon(x,image,cx,cy){
 let icon=customRankIconCache.get(image);
 if(!icon){
  const c=document.createElement('canvas');c.width=21;c.height=22;
  const ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false;
  ctx.drawImage(image,0,0,c.width,c.height);
  let data;try{data=ctx.getImageData(0,0,c.width,c.height).data}catch(e){
   // Preserve the legacy rendering if the browser cannot inspect the pixels.
   x.drawImage(c,Math.round(cx-c.width/2),Math.round(cy-c.height/2));return;
  }
  let l=c.width,r=-1,t=c.height,b=-1;
  for(let j=0;j<c.height;j++)for(let k=0;k<c.width;k++){
   if(!data[(j*c.width+k)*4+3])continue;
   l=Math.min(l,k);r=Math.max(r,k);t=Math.min(t,j);b=Math.max(b,j);
  }
  icon={c,l,t,w:r-l+1,h:b-t+1};customRankIconCache.set(image,icon);
 }
 const {c,l,t,w,h}=icon;
 if(w>0&&h>0)x.drawImage(c,l,t,w,h,Math.round(cx-w/2),Math.round(cy-h/2),w,h);
}


// Minecraft bitmap fonts scale a texture's height to scale_ratio. Build an
// integer game-pixel grid first for the icon; scale the surrounding artwork
// at higher resolution, so the text/frame keep their detail.
function rankCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').imageSmoothingEnabled=false;return c}
function rankInkBounds(c){
 const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
 let l=c.width,t=c.height,r=-1,b=-1;
 for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]){
  l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
 }
 return r<0?null:{l,t,w:r-l+1,h:b-t+1};
}
function rankIconGameSize(n,h,parity=h%2){
 // Prefer a size with the same parity as the compartment, for equal
 // left/right and top/bottom padding at the native game pixel scale.
 const ideal=n*h/32;
 let size=parity?2*Math.round((ideal-1)/2)+1:2*Math.round(ideal/2);
 return Math.max(1,Math.min(h,Math.max(parity?1:2,size)));
}
const rankGameIconCache=new Map(), customGameIconCache=new WeakMap();
function rankGameIcon(r,h,H=h){
 const crown=r.style==='crystalcrown';
 // The crown ornaments reach above the text plaque. Centre the left
 // panel on the plaque, not on the tall decorative crown.
 const gameY=crown?Math.round(h*1.25)/2:h/2;
 let cache=rankGameIconCache,key=r.ico+':'+h+':'+H+':'+crown;
 if(r.ico==='custom'){
  if(!r.custom)return null;
  cache=customGameIconCache.get(r.custom);
  if(!cache){cache=new Map();customGameIconCache.set(r.custom,cache)}
  key=h+':'+H+':'+crown;
 }
 if(cache.has(key))return cache.get(key);
 const icon=rankCanvas(32,32),ctx=icon.getContext('2d');
 if(r.ico==='custom')drawCustomRankIcon(ctx,r.custom,16,16);
 else drawIcon(ctx,r.ico,16,16);
 const box=rankInkBounds(icon);
 if(!box){cache.set(key,null);return null}
 const normalSpan=20;
 const ratio=normalSpan/Math.max(box.w,box.h);
 const sw=Math.max(1,Math.round(rankIconGameSize(box.w*ratio,h)*H/h)),
       sh=Math.max(1,Math.round(rankIconGameSize(box.h*ratio,h,Math.round(gameY*2)%2)*H/h));
 // Preserve the original pixel artwork at higher GUI scales. Snap its
 // target extents to the logical game grid, then rasterize at the actual
 // texture resolution rather than destroying details at height 12.
 const reduced=rankCanvas(sw,sh),rx=reduced.getContext('2d');
 rx.drawImage(icon,box.l,box.t,box.w,box.h,0,0,sw,sh);
 let visible=rankInkBounds(reduced);
 if(!visible){
  // Extremely small requested heights cannot show the full sprite.
  // Keep a visible colour rather than returning an empty texture.
  const data=ctx.getImageData(0,0,32,32).data;
  for(let i=0;i<data.length;i+=4)if(data[i+3]&&(data[i]!==23||data[i+1]!==18||data[i+2]!==26)){
   rx.fillStyle=`rgba(${data[i]},${data[i+1]},${data[i+2]},${data[i+3]/255})`;rx.fillRect(0,0,1,1);break;
  }
  visible=rankInkBounds(reduced);
 }
 if(!visible){cache.set(key,null);return null}
 const centered=rankCanvas(H,H),nx=centered.getContext('2d');
 // Also correct any edge lost during rasterization, using actual ink.
 nx.drawImage(reduced,visible.l,visible.t,visible.w,visible.h,
  Math.floor((H-visible.w)/2),Math.max(0,Math.min(H-visible.h,Math.floor(gameY*H/h-visible.h/2))),visible.w,visible.h);
 // Bound the cache during repeated edits of height/size.
 if(cache.size>=160)cache.delete(cache.keys().next().value);
 cache.set(key,centered);return centered;
}
let rankGameScratch=null;
function renderGameRank(c,r,t=0){
 const h=Math.max(1,Math.min(64,Math.round(Number(r.height)||12)));
 const hasIcon=r.ico==='custom'?!!r.custom:r.ico!=='none'&&Object.hasOwn(sprites,r.ico);
 if(!rankGameScratch)rankGameScratch=rankCanvas(1,1);
 const src=rankGameScratch;
 render(src,r,t,true);
 // Use integer multiples of the requested Minecraft glyph dimensions
 // wherever possible; never exceed the 256x256 font-texture limit.
 const logicalWidth=Math.max(1,Math.round(src.width*h/32));
 const factor=Math.min(8,Math.floor(256/Math.max(logicalWidth,h)));
 let w,H;
 if(factor>=1){w=logicalWidth*factor;H=h*factor}
 else{w=256;H=Math.max(1,Math.round(h*w/logicalWidth))}
 c.width=w;c.height=H;
 const x=c.getContext('2d');x.imageSmoothingEnabled=false;
 if(hasIcon&&w>H){
  // The panel is exactly square in the exported image, with a pixel-grid
  // boundary between it and the rest of the rank.
  x.drawImage(src,0,0,32,32,0,0,H,H);
  x.drawImage(src,32,0,src.width-32,32,H,0,w-H,H);
  const icon=rankGameIcon(r,h,H);
  if(icon)x.drawImage(icon,0,0);
 }else{x.drawImage(src,0,0,w,H)}
}


// Symmetric, unobstructed symbol well. The tinted centre retains the
// rank palette while keeping the outline visually separated from the frame.
function drawEnergyRankIconPanel(x,edge,trim){
 function fill(a,b,w,h,col){x.fillStyle=col;x.fillRect(a,b,w,h)}
 fill(4,3,24,26,'#100d13');fill(3,4,26,24,'#100d13');fill(2,5,28,22,'#100d13');
 fill(4,4,24,24,edge);fill(3,5,26,22,edge);
 fill(5,5,22,22,edge);fill(5,5,22,22,'#00000038');
 fill(5,5,22,2,'#ffffff30');fill(5,25,22,2,'#00000035');
 fill(5,4,22,1,trim);fill(5,27,22,1,trim);
}
