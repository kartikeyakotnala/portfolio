/* Anime-style hero, drawn as vectors so he stays sharp at any size.
   Units: about 200 tall, origin at the feet, facing right. */
(() => {
const C = { ink:'#14111f', skin:'#fadcc2', skinS:'#ecbf9d', hair:'#1b1626', hairM:'#3a3152', hairL:'#7d74b0',
  beard:'#2a1f2b', coat:'#c3c9d6', coatS:'#8790a8', coatL:'#e8ecf4', tee:'#ffffff', teeS:'#cfd6e6',
  pant:'#29304d', pantS:'#1a1f36', shoe:'#f3f1ec', shoeS:'#b9b5c4', sole:'#8790a8' };
let g;
const path = (pts, close=true) => { // [x,y] = line, [cx,cy,x,y] = curve
  g.beginPath(); pts.forEach((p,i)=> i===0 ? g.moveTo(p[0],p[1]) : p.length===4 ? g.quadraticCurveTo(...p) : g.lineTo(p[0],p[1]));
  if (close) g.closePath(); };
const shape = (pts, fill, lw=2.2) => { path(pts); g.fillStyle=fill; g.fill(); if(lw){ g.lineWidth=lw; g.strokeStyle=C.ink; g.stroke(); } };
const shaded = (pts, fill, shade, sPts, lw=2.2) => { path(pts); g.fillStyle=fill; g.fill(); g.save(); g.clip(); sPts.forEach(s=>{path(s); g.fillStyle=shade; g.fill();}); g.restore(); path(pts); if(lw){g.lineWidth=lw; g.strokeStyle=C.ink; g.stroke();} };
const line = (pts, w, c=C.ink) => { path(pts,false); g.lineWidth=w; g.strokeStyle=c; g.stroke(); };

function limb(x,y,a1,l1,a2,l2,w1,w2,w3,fill,shade){ // tapered two-bone limb; angles from straight down, + = forward
  const kx=x+Math.sin(a1)*l1, ky=y+Math.cos(a1)*l1, ex=kx+Math.sin(a2)*l2, ey=ky+Math.cos(a2)*l2;
  const n=(a,w)=>[Math.cos(a)*w,-Math.sin(a)*w], p=n(a1,w1), am=(a1+a2)/2, q=n(am,w2), r=n(a2,w3);
  const o=[[x-p[0],y-p[1]],[kx-q[0],ky-q[1]],[ex-r[0],ey-r[1]],[ex+r[0],ey+r[1]],[kx+q[0],ky+q[1]],[x+p[0],y+p[1]]];
  shaded(o,fill,shade,[[[x-p[0],y-p[1]],[kx-q[0],ky-q[1]],[ex-r[0],ey-r[1]],[ex,ey],[kx-q[0]*.1,ky-q[1]*.1],[x-p[0]*.2,y]]]);
  return [ex,ey,a2];
}
function shoe(x,y,a){ g.save(); g.translate(x,y); g.rotate(-a);
  shaded([[-7,-4],[6,-5],[9,0,17,3],[20,5,19,10],[-8,10]],C.shoe,C.shoeS,[[[-9,3],[2,4],[20,8],[20,12],[-9,12]]]);
  line([[-8,8],[19,8]],2.4,C.sole); line([[4,-1],[9,-3]],1.6); g.restore(); }

/* Head: centred on 0,0; chin near y=32 */
function head(o){
  const t=o.t||0, w=(o.wind??1), sway=Math.sin(t*5)*1.6*w, blink=(t%3.7)<.11, m=o.mood||'smile';
  // ear
  shaded([[-22,-3],[-31,-8,-30,3],[-28,12,-21,10]],C.skin,C.skinS,[[[-32,2],[-24,0],[-22,12],[-30,12]]],2);
  // face
  const face=[[-23,-44],[-24,6],[-22,16,-15,23],[-5,31,5,35],[9,36,13,32],[23,22,24,10],[25,2,24,-44]];
  shaded(face,C.skin,C.skinS,[[[-26,-22],[-16,-22],[-15,2],[-12,20],[4,36],[-26,36]],[[-24,-46],[26,-46],[26,-26],[8,-30],[-12,-29],[-19,-18],[-24,-14]]],2.4);
  // French beard: neat moustache joined to a short chin beard, with a faint shadow on the jaw
  g.save(); path(face); g.clip();
  path([[-26,-8],[-20.5,-8],[-20,5],[-18,15,-10,21],[-2,27,4,28],[4,40],[-26,40]]); g.fillStyle='rgba(60,40,48,.17)'; g.fill();
  path([[-1.5,16.5],[1,11.5,8.5,12.8],[10,13.4,11.5,12.6],[18,11,21,15.5],[22.5,20,20.5,25],[18,31,15,38],[2,38],[-1,32,-2,26],[-3.5,20,-1.5,16.5]]); g.fillStyle=C.beard; g.fill();
  path([[3.5,25.5],[10,28.5,17,24.5],[16,27.2,10,28],[5,28,3.5,25.5]]); g.fillStyle=C.skinS; g.fill();
  g.restore();
  // mouth
  if(m==='talk'){ const h=2+Math.abs(Math.sin(t*13))*5; path([[3,18],[10,17,17,17],[15,18+h*1.7,9,19+h],[4,19+h*.6,3,18]]); g.fillStyle='#6d2433'; g.fill(); path([[4,18],[10,17,16,17],[15,20,10,20],[5,20,4,18]]); g.fillStyle='#fff'; g.fill(); }
  else { path([[2,18],[10,20,18,16],[16,22,10,23],[4,22,2,18]]); g.fillStyle='#fff'; g.fill(); line([[1,17.5],[10,20,19,15]],1.6); }
  // nose
  line([[9.5,2],[13,8],[8.5,9.5]],1.6,C.skinS);
  // eyes
  const eye=(x,k)=>{ g.save(); g.translate(x,-1); g.scale(k,1);
    if(blink||m==='calm'){ line([[-7,1],[0,5,7,1]],2.4); }
    else { path([[-7,-2],[-3,-7,3,-6.5],[7,-5,7,0],[4,6,-1,6],[-6,5,-7,-2]]); g.fillStyle='#fff'; g.fill(); g.save(); g.clip();
      const gr=g.createLinearGradient(0,-6,0,6); gr.addColorStop(0,'#1d0f12'); gr.addColorStop(1,'#a4592e'); g.fillStyle=gr; g.beginPath(); g.ellipse(1.6,0,4.4,6.4,0,0,7); g.fill(); g.fillStyle='#120a10'; g.beginPath(); g.ellipse(1.8,-.4,2,3.2,0,0,7); g.fill();
      g.fillStyle='rgba(40,25,60,.35)'; g.fillRect(-9,-8,18,3.6); g.fillStyle='#fff'; g.beginPath(); g.arc(3.4,-2.6,1.7,0,7); g.arc(-.2,3,.9,0,7); g.fill(); g.restore();
      line([[-8,-1],[-4,-8,3,-7],[7,-6,8.5,-2]],2.7); } g.restore(); };
  eye(-6,1); eye(16,.86);
  // brows
  shape([[-15,-14],[-6,-19,2,-13.5],[1,-11.5],[-6,-15.5,-15,-14]],C.hair,.8); shape([[11,-13.5],[17,-18.5,24,-16],[17,-15,11.5,-11.5]],C.hair,.8);
  // round glasses with a glint
  const lens=(x,rx)=>{ g.beginPath(); g.ellipse(x,-.5,rx,10.8,0,0,7); g.fillStyle='rgba(190,225,255,.13)'; g.fill(); g.save(); g.clip(); g.fillStyle=`rgba(255,255,255,${.3+.14*Math.sin(t*1.6)})`; path([[x-9,8],[x-1,-12],[x+3,-12],[x-5,8]]); g.fill(); g.restore(); g.beginPath(); g.ellipse(x,-.5,rx,10.8,0,0,7); g.lineWidth=2.1; g.strokeStyle='#0d0b14'; g.stroke(); };
  lens(-6,10.8); lens(16,9.4); line([[4.6,-2],[6,-4,7,-2]],2); line([[-16.5,-3],[-25,-4]],2);
  // short, tidy sides
  shape([[-24,-40],[-27,-26],[-25,-6],[-20.5,-5],[-20,-18],[-17,-30]],C.hairM,1); shape([[22,-36],[25.5,-28],[25.5,-13],[23.5,-13],[22,-24]],C.hairM,1);
  // top: combed up and across from a side parting
  g.save(); g.translate(0,4.5);
  const hair=[[-19,-23],[-28,-29,-28,-41],[-28,-53,-15,-58],[-2,-64,13,-61],[27,-59,30,-46],[31,-36,25,-27],[23,-34,16,-35],[2,-34,-8,-36],[-16,-35,-19,-23]];
  shaded(hair,C.hair,C.hairM,[[[-24,-42],[-14,-55,4,-56],[16,-57,24,-49],[8,-51,-6,-46],[-17,-42,-22,-34]]],2.4);
  line([[-20,-43],[-9,-53,7,-54]],2.3,C.hairL); line([[-13,-41],[2,-48,20,-47]],1.5,'#0b0912'); line([[-5,-39],[10,-43,24,-39]],1.5,'#0b0912');
  g.restore();
}

function lantern(x,y,t,flame=1){
  g.save(); g.translate(x,y); g.rotate(Math.sin(t*4)*.1);
  line([[0,0],[-8,5,-8,11]],2); line([[0,0],[8,5,8,11]],2);
  shape([[-8,10],[8,10],[5,5],[-5,5]],'#7b4a22'); 
  const gr=g.createRadialGradient(0,21,1,0,21,13); gr.addColorStop(0,'#fffbe0'); gr.addColorStop(.5,'#ffd052'); gr.addColorStop(1,'#ff9a1f'); shape([[-8,11],[8,11],[10,31],[-10,31]],gr);
  g.fillStyle='#fff'; path([[0,14+Math.sin(t*17)],[5,22,0,28],[-5,22,0,14]]); g.fill();
  line([[-3,11],[-4,31]],1.6,'#7b4a22'); line([[3,11],[4,31]],1.6,'#7b4a22'); shape([[-11,31],[11,31],[9,36],[-9,36]],'#7b4a22'); g.restore();
}

/* pose: idle | run | jump | sit ; phase = stride phase in radians */
function hero(ctx, x, y, h, o={}){
  g=ctx; const k=h/200, t=o.t||0, ph=o.phase||0, pose=o.pose||'idle', L=o.lantern!==false;
  g.save(); g.translate(x,y); g.scale(k*(o.dir===-1?-1:1),k); g.lineJoin=g.lineCap='round';
  const run=pose==='run', jump=pose==='jump', sit=pose==='sit';
  let bob = run? -Math.abs(Math.sin(ph))*5 : sit? 0 : Math.sin(t*2)*1.1, lean = run?.13:jump?.07:0;
  const wind = run||jump?1:.35, fl=(i)=>Math.sin(t*(run?11:3)-i*.8)*(run?5:2.2);
  const hip = sit? -34 : -86+bob;
  // legs
  let A,B;
  if(sit){
    shaded([[-16,-30],[-46,-20,-50,-8],[-48,0,-30,0],[6,-2],[14,-22]],C.pant,C.pantS,[[[-50,-6],[-20,-10],[10,-10],[10,2],[-50,2]]]);
    shaded([[16,-30],[46,-20,50,-8],[48,0,30,0],[-8,0],[-10,-14],[14,-18]],C.pant,C.pantS,[[[-10,-4],[30,-7],[52,-6],[50,2],[-10,2]]]);
    shape([[-14,-10],[4,-13],[12,-6],[8,1],[-12,1]],C.shoe);
  } else {
    if(run){ const f=p=>{const s=Math.sin(p),c=Math.cos(p);return [s*.78+.08, s*.78-.25-Math.max(0,c)*1.15];}; A=f(ph+Math.PI); B=f(ph); }
    else if(jump){ A=[-.35,-1.25]; B=[1.05,-.15]; } else { A=[-.12,-.16]; B=[.17,.1]; }
    const e1=limb(-5,hip,A[0],38,A[1],36,10,8,6,C.pantS,'#12162a'); shoe(e1[0],e1[1],run||jump?A[1]*.7:0);
    const e2=limb(6,hip,B[0],38,B[1],36,11,8.5,6.5,C.pant,C.pantS); shoe(e2[0],e2[1],run||jump?B[1]*.6:0);
  }
  g.save(); g.translate(0,hip); g.rotate(lean);
  // coat back tail
  const tail=sit?0:1;
  if(tail) shaded([[-16,-20],[-22-wind*6,4+fl(1)*.5,-23-wind*9,14-wind*3+fl(2)*.5],[-14-wind*5,18-wind+fl(3)*.4],[-2,15],[6,-10]],C.coatS,'#6c7590',[[[-10,0],[-18-wind*5,14],[-4,20],[6,0]]]);
  // far arm
  const sw=run?Math.sin(ph)*.85:0;
  let a1= sit?-.55: run? -sw-.1 : jump? -.9 : -.18, a2= sit? .75: run? a1+.95 : jump? -.2 : .02;
  const hb=limb(-15,-52,a1,27,a2,23,7.5,6.5,5.5,C.coatS,'#6c7590'); g.beginPath(); g.arc(hb[0]+Math.sin(a2)*4,hb[1]+Math.cos(a2)*4,5.4,0,7); g.fillStyle=C.skinS; g.fill(); g.lineWidth=2; g.strokeStyle=C.ink; g.stroke();
  // neck, tee, blazer
  shaded([[-7,-72],[-6,-56],[9,-56],[9,-72]],C.skinS,'#cf9a77',[[[-8,-72],[10,-72],[10,-65],[-8,-62]]]);
  shaded([[-14,-58],[16,-58],[15,4],[-13,4]],C.tee,C.teeS,[[[-14,-58],[-2,-58],[-4,-20],[0,5],[-14,5]],[[4,-30],[15,-36],[15,-32],[5,-25]]]);
  shaded([[-9,-60],[-21,-58,-23,-46],[-21,-18],[-23,10+tail*fl(1)*.4],[-6,14],[-3,-14],[0,-30],[-8,-44]],C.coat,C.coatS,[[[-26,-50],[-16,-46],[-15,-10],[-17,14],[-28,14]]]);
  shaded([[9,-60],[20,-58,22,-46],[20,-16],[24,12+tail*fl(2)*.5],[11,15],[9,-14],[7,-28],[13,-42]],C.coat,C.coatL,[[[18,-56],[24,-46],[21,-16],[26,14],[20,14],[16,-16]]]);
  shape([[-9,-60],[-15,-48],[-9,-44],[-12,-41],[-1,-26],[-5,-42]],C.coatL,1.8); shape([[9,-60],[17,-49],[12,-45],[15,-41],[7,-25],[8,-42]],C.coatL,1.8);
  line([[-19,-8],[-9,-7]],1.6); line([[12,-7],[20,-9]],1.6);
  // shirt collar
  shape([[-8,-65],[-13,-59],[-7,-50],[1,-57]],C.tee,1.8); shape([[9,-65],[14,-59],[9,-50],[1,-57]],C.tee,1.8);
  // head
  g.save(); g.translate(1+lean*20,-94+(sit?Math.sin(t*1.6)*.8:0)); g.rotate(-lean*.6); head({t,wind,mood:o.mood||(sit?'calm':'smile')}); g.restore();
  // near arm, with lantern
  a1= sit? .55 : run? sw*.55+.25 : jump? 1.25 : L?.42:.1; a2= sit? -.7 : run? a1+1.05 : jump? 2.0 : L?1.45:.2;
  const ha=limb(16,-52,a1,27,a2,23,8.5,7,6,C.coat,C.coatS), hx=ha[0]+Math.sin(a2)*4, hy=ha[1]+Math.cos(a2)*4;
  if(L&&!sit){ g.save(); g.translate(hx,hy); g.rotate(-lean); lantern(0,2,t); g.restore(); }
  g.beginPath(); g.arc(hx,hy,6,0,7); g.fillStyle=C.skin; g.fill(); g.lineWidth=2.2; g.strokeStyle=C.ink; g.stroke();
  g.restore(); g.restore();
}
function portrait(ctx,w,h,o={}){ g=ctx; g.save(); g.lineJoin=g.lineCap='round'; const k=h/118; g.translate(w/2,h*.6); g.scale(k,k);
  shaded([[-44,60],[-40,38,-16,32],[18,32],[42,38,46,60]],C.coat,C.coatS,[[[-46,60],[-34,40],[-20,60]]]); shape([[-12,30],[14,30],[8,60],[-4,60]],C.tee);
  shaded([[-11,20],[-11,38],[13,38],[13,20]],C.skinS,'#cf9a77',[[[-12,20],[14,20],[14,31],[-12,34]]]); shape([[-13,29],[-20,37],[-9,50],[1,40]],C.tee,2); shape([[15,29],[21,37],[11,50],[1,40]],C.tee,2); head({t:o.t||0,wind:.4,mood:o.mood}); g.restore(); }
window.drawHero=hero; window.drawPortrait=portrait;
})();
