// Original procedural logo artwork; no external assets or fonts.
const studioLogoSpecs={halloween:[8,11,-0.12,0.1,12,"#51204e","#ff9c36"],christmas:[8,10,0.08,-0.1,12,"#7b242b","#ef6258"],jungle:[7,10,0.12,0.08,12,'#173b10','#91e64b'],city:[8,12,0.22,0,8,'#142b46','#70dfff'],castle:[8,11,0,0.12,14,'#49434a','#d3c4a7'],map:[7,8,-0.12,0.16,5,'#704522','#f4d398'],characters:[9,10,0.05,-0.10,15,'#164b68','#40e9e5'],royal:[7,13,0,0.18,11,'#80500c','#ffda56'],nether:[9,10,-0.18,0,13,'#3c1020','#ff6932'],frozen:[7,13,0.13,-0.08,9,'#205d87','#b8f8ff'],galaxy:[9,8,0.25,0.12,10,'#30206a','#b39bff']};
function studioLogoPalette(theme) {
 const spec=studioLogoSpecs[theme]||studioLogoSpecs.jungle;
 return {face:spec[6],depth:spec[5]};
}
function studioLogo(ctx, title, sub, theme, face, accent, opts={}) {

 const [sx,sy,skew,arch,depth,themeDark,base]=studioLogoSpecs[theme]||studioLogoSpecs.jungle;
 const dark=opts.depthColor||themeDark;
 const cv=document.createElement('canvas');cv.width=640;cv.height=240;const c=cv.getContext('2d');
 function line(text,cy,maxW,maxH,secondary=false){if(!text)return;let chars=[...text.toUpperCase()];let masks=chars.map(ch=>{let g=glyphs[ch]||digits[ch];if(ch===' ')return {rows:['000','000','000','000','000','000','000']};if(g)return {rows:g.split('/')};return {ch}});let widths=masks.map(m=>m.rows?m.rows[0].length*sx:5*sx);let total=widths.reduce((a,b)=>a+b,0)+(chars.length-1)*3;let scale=Math.min(maxW/(total+25),maxH/(7*sy+depth+18),opts.large?3.4:1.8);let x0=320-total*scale/2;
 let mask=document.createElement('canvas');mask.width=640;mask.height=240;let m=mask.getContext('2d');m.fillStyle='white';let pos=0;
 // The complete mask is shared by the outline/extrusion; separate face masks
 // keep each glyph entirely in its assigned half, even on slanted themes.
 const dual=!secondary&&opts.split&&!!opts.face2&&chars.length>1;
 const letterMasks=dual?[0,1].map(()=>{let canvas=document.createElement('canvas');canvas.width=640;canvas.height=240;canvas.getContext('2d').fillStyle='white';return canvas}):null;
 masks.forEach((g,i)=>{let u=x0+pos*scale,rel=(i-(chars.length-1)/2)/Math.max(1,chars.length/2),v=cy-7*sy*scale/2+arch*rel*rel*70*scale;
  function paint(m){m.save();m.translate(u,v);m.scale(scale,scale);m.transform(1,0,-skew,1,0,0);if(g.rows){g.rows.forEach((row,y)=>[...row].forEach((p,x)=>{if(p==='1')m.fillRect(x*sx,y*sy,sx+.2,sy+.2)}));}else{m.font=`900 ${7*sy}px sans-serif`;m.textBaseline='top';m.fillText(g.ch,0,0,widths[i]);}m.restore();}
  paint(m);if(dual)paint(letterMasks[i<Math.ceil(chars.length/2)?0:1].getContext('2d'));pos+=widths[i]+3;});
 function layer(dx,dy,color,outline=0){let a=document.createElement('canvas');a.width=640;a.height=240;let z=a.getContext('2d');z.drawImage(mask,0,0);z.globalCompositeOperation='source-in';z.fillStyle=color;z.fillRect(0,0,640,240);if(outline){for(let x=-outline;x<=outline;x+=2)for(let y=-outline;y<=outline;y+=2)if(x*x+y*y<=outline*outline+2)c.drawImage(a,dx+x,dy+y);}else c.drawImage(a,dx,dy);}
 let d=Math.max(2,Math.round(depth*(opts.depth||1)*scale));let dx=theme==='city'||theme==='galaxy'?Math.round(d*.55):theme==='nether'?-Math.round(d*.35):Math.round(d*.15);layer(dx,d,'#080a10',4);for(let j=d;j>=0;j-=2)layer(dx*j/d,j,dark,2);layer(0,0,'#090b10',3);
 function faceArt(color,clip){
 let art=document.createElement('canvas');art.width=640;art.height=240;let a=art.getContext('2d');
 // Keep legacy theme textures for their original palette. For custom TAB
 // palettes replace fixed colored speckles with neutral highlights/shadows.
 const recolor=!secondary&&opts.tabColors&&(dual||color.toLowerCase()!==base.toLowerCase()||dark.toLowerCase()!==themeDark.toLowerCase());
 let grad=a.createLinearGradient(0,cy-maxH/2,0,cy+maxH/2);grad.addColorStop(0,'#ffffff');grad.addColorStop(.28,color);grad.addColorStop(.65,color);grad.addColorStop(1,dark);a.fillStyle=grad;a.fillRect(0,0,640,240);let seed=97;let rand=()=>((seed=seed*16807%2147483647)/2147483647);function r(x,y,w,h,col){if(recolor&&/^#[0-9a-f]{8}$/i.test(col)){let rgb=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16));let light=.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];col=(light>=128?'#ffffff':'#000000')+col.slice(7);}a.fillStyle=col;a.fillRect(x,y,w,h)}
 for(let i=0;i<420;i++){let x=Math.floor(rand()*320)*2,y=Math.floor(rand()*120)*2;if(theme==='jungle'){r(x,y,2,8,i%3?'#173b1033':'#d6ff7655')}else if(theme==='castle'){r(x,y,18,2,'#352d3944');r(x,y,2,8,'#fff3cf44')}else if(theme==='map'){r(x,y,7,2,'#70452233')}else if(theme==='nether'){r(x,y,2,6,'#ffe06caa');r(x+2,y+4,5,2,'#9b182d88')}else if(theme==='frozen'){r(x,y,2,8,'#ffffff88');r(x+2,y+6,4,2,'#237eaa55')}else if(theme==='galaxy'){r(x,y,i%8?2:5,2,i%3?'#ffffff88':'#ec8bff99')}else if(theme==='royal'){if(i%4===0)r(x,y,8,2,'#fff9a088')}else if(theme==='city'){r(x,y,12,1,'#ffffff44')}else if(i%5===0)r(x,y,6,4,'#ffffff44')}
 if(theme==='city'||theme==='frozen'||theme==='characters'){a.fillStyle='#ffffff38';a.beginPath();a.moveTo(0,cy-20);a.lineTo(640,cy-50);a.lineTo(640,cy-25);a.lineTo(0,cy+5);a.fill();}a.globalCompositeOperation='destination-in';a.drawImage(clip,0,0);c.drawImage(art,0,0);
 }
 const color=secondary?accent:(opts.custom?face:base);
 if(dual){faceArt(color,letterMasks[0]);faceArt(opts.face2,letterMasks[1]);}else faceArt(color,mask);
 }
 if(opts.large)line(title,94,opts.maxWidth||590,164);else line(title,sub?91:113,570,sub?118:155);line(sub,169,420,57,true);ctx.drawImage(cv,0,0);
}
