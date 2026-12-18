// Original procedural logo artwork; no external assets or fonts.
const studioLogoSpecs={halloween:[8,11,-0.12,0.1,12,"#51204e","#ff9c36"],christmas:[8,10,0.08,-0.1,12,"#7b242b","#ef6258"],jungle:[7,10,0.12,0.08,12,'#173b10','#91e64b'],city:[8,12,0.22,0,8,'#142b46','#70dfff'],castle:[8,11,0,0.12,14,'#49434a','#d3c4a7'],map:[7,8,-0.12,0.16,5,'#704522','#f4d398'],characters:[9,10,0.05,-0.10,15,'#164b68','#40e9e5'],royal:[7,13,0,0.18,11,'#80500c','#ffda56'],nether:[9,10,-0.18,0,13,'#3c1020','#ff6932'],frozen:[7,13,0.13,-0.08,9,'#205d87','#b8f8ff'],galaxy:[9,8,0.25,0.12,10,'#30206a','#b39bff']};
function studioLogoPalette(theme) {
 if(theme==='blockcraft')return {face:'#55d924',depth:'#285c10'};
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

// Clean voxel-inspired lettering: original bitmap geometry, tinted face and
// separately customizable extrusion. No image, external font or background.
const blockLogoGlyphs={
 A:'011110/110011/110011/111111/110011/110011/110011',
 B:'111110/110011/110011/111110/110011/110011/111110',
 C:'011111/110000/110000/110000/110000/110000/011111',
 D:'111110/110011/110011/110011/110011/110011/111110',
 E:'111111/110000/110000/111110/110000/110000/111111',
 F:'111111/110000/110000/111110/110000/110000/110000',
 G:'011111/110000/110000/110111/110011/110011/011111',
 H:'110011/110011/110011/111111/110011/110011/110011',
 I:'11/11/11/11/11/11/11', J:'000111/000011/000011/000011/110011/110011/011110',
 K:'110011/110110/111100/111000/111100/110110/110011',
 L:'110000/110000/110000/110000/110000/110000/111111',
 M:'1100011/1110111/1111111/1101011/1100011/1100011/1100011',
 N:'110011/111011/111011/110111/110111/110011/110011',
 O:'011110/110011/110011/110011/110011/110011/011110',
 P:'111110/110011/110011/111110/110000/110000/110000',
 Q:'011110/110011/110011/110011/110011/110111/011111',
 R:'111110/110011/110011/111110/111100/110110/110011',
 S:'011111/110000/110000/011110/000011/000011/111110',
 T:'111111/001100/001100/001100/001100/001100/001100',
 U:'110011/110011/110011/110011/110011/110011/011110',
 V:'110011/110011/110011/110011/110011/011110/001100',
 W:'1100011/1100011/1100011/1101011/1111111/1110111/1100011',
 X:'110011/110011/011110/001100/011110/110011/110011',
 Y:'110011/110011/011110/001100/001100/001100/001100',
 Z:'111111/000011/000110/001100/011000/110000/111111',
 '0':'011110/110011/110011/110011/110011/110011/011110',
 '1':'0110/1110/0110/0110/0110/0110/1111',
 '2':'011110/110011/000011/000110/011000/110000/111111',
 '3':'111110/000011/000011/011110/000011/000011/111110',
 '4':'110011/110011/110011/111111/000011/000011/000011',
 '5':'111111/110000/110000/111110/000011/000011/111110',
 '6':'011111/110000/110000/111110/110011/110011/011110',
 '7':'111111/000011/000110/001100/001100/011000/011000',
 '8':'011110/110011/110011/011110/110011/110011/011110',
 '9':'011110/110011/110011/011111/000011/000011/111110',
 '.':'00/00/00/00/00/11/11', '_':'000000/000000/000000/000000/000000/111111/111111',
 '-':'00000/00000/00000/11111/11111/00000/00000',
 ' ':'000/000/000/000/000/000/000'
};
function studioBlockLogo(ctx,title,face,depthColor,opts={}){
 const W=640,H=240;
 const color=(v,fallback)=>/^#[\da-f]{6}$/i.test(v||'')?v:fallback;
 face=color(face,'#55d924');depthColor=color(depthColor,'#285c10');
 const face2=color(opts.face2,face),split=!!opts.split;
 const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
 const canvas=()=>{let a=document.createElement('canvas');a.width=W;a.height=H;return a;};
 const visual=String(title||'SERVER').trim().toUpperCase()||'SERVER';
 const chars=typeof rankVisualText==='function'?rankVisualText(visual):Array.from(visual);
 const glyphsFor=chars.map(ch=>{const raw=blockLogoGlyphs[ch]||(typeof hebrewGlyphs!=='undefined'&&hebrewGlyphs[ch])||(typeof glyphs!=='undefined'&&glyphs[ch]);return {ch,rows:raw?raw.split('/'):null};});
 const widths=glyphsFor.map(g=>g.rows?g.rows[0].length:5);
 const gap=.8,total=widths.reduce((a,b)=>a+b,0)+Math.max(0,chars.length-1)*gap;
 const depthSetting=Math.max(.4,Math.min(1.8,Number(opts.depth)||1));
 const hasSub=!!opts.hasSubtitle,maxH=hasSub?156:190;
 // A tight horizontal fit and steep vertical units produce bulky, tall letters.
 const u=Math.min(574/(total+1.4),maxH/(9.25+2.05*depthSetting),17);
 const vy=u*1.29,faceH=Math.round(7*vy),dep=Math.max(2,Math.round(u*2.05*depthSetting));
 const shear=faceH*.125,dx=Math.round(dep*.14);
 const centerY=hasSub?91:120,y0=Math.round(centerY-(faceH+dep)/2);
 const x0=(W-total*u)/2;
 const whole=canvas(),parts=split?[canvas(),canvas()]:[whole];
 const full=whole.getContext('2d');full.fillStyle='#fff';
 const partCtx=parts.map(a=>{const c=a.getContext('2d');c.fillStyle='#fff';return c;});
 // Rasterize slanted letters at native integer coordinates, retaining the
 // clean block cuts and holes even at small Minecraft GUI scales.
 let pos=0,visible=chars.filter(ch=>ch!==' ').length,letter=0;
 glyphsFor.forEach((g,i)=>{
  const start=x0+pos*u,group=split&&letter>=Math.ceil(visible/2)?1:0;
  function paint(c){
   if(!g.rows){c.save();c.translate(Math.round(start+shear/2),y0);c.transform(1,0,-.125,1,0,0);c.font='900 '+faceH+'px sans-serif';c.textBaseline='top';c.fillText(g.ch,0,0,widths[i]*u);c.restore();return;}
   for(let py=0;py<faceH;py++){
    const row=g.rows[Math.min(g.rows.length-1,Math.floor(py*g.rows.length/faceH))];
    const offset=shear/2-py*shear/Math.max(1,faceH-1);
    for(let x=0;x<row.length;){
     if(row[x]!=='1'){x++;continue;}
     let end=x+1;while(end<row.length&&row[end]==='1')end++;
     const left=Math.round(start+x*u+offset),right=Math.round(start+end*u+offset);
     c.fillRect(left,y0+py,Math.max(1,right-left),1);x=end;
    }
   }
  }
  paint(full);if(split)paint(partCtx[group]);if(g.ch!==' ')letter++;pos+=widths[i]+gap;
 });
 const tint=(mask,fill)=>{const a=canvas(),c=a.getContext('2d');c.drawImage(mask,0,0);c.globalCompositeOperation='source-in';c.fillStyle=fill;c.fillRect(0,0,W,H);return a;};
 const outline=Math.max(1,Math.min(3,Math.round(u*.16)));
 const black=tint(whole,'#101210');
 const cast=tint(whole,mix(depthColor,'#000000',.43));
 ctx.save();ctx.imageSmoothingEnabled=false;
 // Fill the whole extruded volume with a dark contour before its colored sides.
 for(let j=dep;j>=0;j--)ctx.drawImage(black,Math.round(dx*j/dep),j);
 for(let y=-outline;y<=outline;y++)for(let x=-outline;x<=outline;x++)if(x*x+y*y<=outline*outline+1){ctx.drawImage(black,x,y);ctx.drawImage(black,dx+x,dep+y);}
 ctx.drawImage(cast,dx,dep);
 const shaded=Array.from({length:7},(_,i)=>tint(whole,mix(depthColor,'#000000',.10+.32*i/6)));
 for(let j=dep-1;j>=0;j--)ctx.drawImage(shaded[Math.min(6,Math.round(j*6/dep))],Math.round(dx*j/dep),j);
 // A thin dark rim separates the flat letter faces from the 3D side.
 for(let y=-outline;y<=outline;y++)for(let x=-outline;x<=outline;x++)if(x*x+y*y<=outline*outline+1)ctx.drawImage(black,x,y);
 for(let i=0;i<parts.length;i++){
  const col=i===0?face:face2,mask=parts[i],art=canvas(),a=art.getContext('2d');
  const grad=a.createLinearGradient(0,y0,0,y0+faceH);
  grad.addColorStop(0,mix(col,'#ffffff',.45));grad.addColorStop(.09,mix(col,'#ffffff',.22));grad.addColorStop(.48,col);grad.addColorStop(.76,mix(col,'#000000',.14));grad.addColorStop(1,mix(col,'#000000',.37));
  a.fillStyle=grad;a.fillRect(0,0,W,H);a.globalCompositeOperation='destination-in';a.drawImage(mask,0,0);a.globalCompositeOperation='source-over';
  const bevel=Math.max(1,Math.min(3,Math.round(u*.16)));
  function edge(x,y,col){let e=canvas(),c=e.getContext('2d');c.drawImage(mask,0,0);c.globalCompositeOperation='destination-out';c.drawImage(mask,x,y);c.globalCompositeOperation='source-in';c.fillStyle=col;c.fillRect(0,0,W,H);a.drawImage(e,0,0);}
  edge(0,bevel,mix(col,'#ffffff',.54));edge(bevel,0,mix(col,'#ffffff',.18));edge(0,-bevel,mix(col,'#000000',.48));
  ctx.drawImage(art,0,0);
 }
 ctx.restore();
}
