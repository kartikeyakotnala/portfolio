/* Keep the Lights On: a side-scrolling portfolio. World art is drawn at low resolution
   and scaled up; the hero (hero.js) is drawn sharp on top. */
(() => {
const $=id=>document.getElementById(id), cv=$('cv'), cx=cv.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=s=>()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0, ((s^s>>>14)>>>0)/4294967296));
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f&&f(c.getContext('2d'),w,h);return c};
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const disc=(g,x,y,r,c,ry=r)=>{g.fillStyle=c;for(let j=-ry;j<=ry;j++){const w=Math.round(r*Math.sqrt(Math.max(0,1-j*j/(ry*ry))));g.fillRect(Math.round(x-w),Math.round(y+j),w*2,1)}};

/* ---------- Stages ---------- */
const ST=[
 {x:0,   name:'Pantnagar and Delhi', ps:'Early years', role:'Where it started, 2016-21', sm:'2016-21', sky:['#3f8fd6','#8fcdf0','#e6f5f5'], far:['#8fb4d6','#7ba3ca'], near:['#5f9c7c','#528c70'], tree:['#2f6f53','#3f8763'], gr:['#86bd55','#8a6244','#775238'], cloud:['#fff','#d5e8f6']},
 {x:980, name:'Uttarkashi', role:'Mahatma Gandhi National Fellow, 2021-23', sm:'MGN Fellow, 2021-23', sky:['#060a1a','#142347','#2f4b73'], far:['#32486f','#293c60','#b9cbe6','#7e95bd'], near:['#1c2c4c','#17243f'], tree:['#0e1a30','#15274a'], gr:['#2c4a44','#1d2433','#29324a'], stars:1},
 {x:2420,name:'Char Dham road', role:'Associate Consultant, KPMG, 2024-25', sm:'KPMG, 2024-25', sky:['#2b2a5e','#c9635f','#ffd796'], far:['#6a5488','#574577','#ffe3d3','#d39aa8'], near:['#4b3a63','#3e3056'], tree:['#33284e','#46366a'], gr:['#7fa05a','#6b4a3c','#5a3c32'], cloud:['#ffb98a','#c9688a']},
 {x:3860,name:'New Delhi', role:'Research Analyst, CRISIL, 2025 to now', sm:'CRISIL, 2025 to now', sky:['#101f48','#3c6595','#ffc08a'], city:1, gr:['#93a06a','#5d566a','#4e4859']},
 {x:5200,name:'The Terminal', role:'Bonus stage: my book', sky:['#cfd7ef','#f2f1fb','#fffdf5'], hall:1, gr:['#ffffff','#dcdcee','#cfd0e6']},
 {x:6020,name:'Dawn', role:'Off the clock', sky:['#5aa0c8','#ffd9a0','#ff9f60'], far:['#8d85a8','#776f97','#fff8ec','#f3c9b0'], near:['#5f8f74','#4d7c66'], tree:['#33694f','#458262'], gr:['#8fc05c','#7b5742','#694835'], cloud:['#fff1d6','#ffc08f'], sun:1}];
const END=6560, stageAt=x=>{let i=0;ST.forEach((s,k)=>{if(x>=s.x)i=k});return i};

/* ---------- Art ---------- */
const TW=960;
function range(seed,cols,base,amp){ return mk(TW,240,(g)=>{ const r=rnd(seed),p=[];let x=0,hi=true; while(x<TW-40){p.push([x,base-amp*(hi?lerp(.78,1.1,r()):lerp(.28,.5,r()))]);x+=lerp(36,66,r());hi=!hi} p.push([TW,p[0][1]]);
  let k=0,j=0,ys=[]; for(x=0;x<TW;x++){while(p[k+1][0]<x)k++;const t=(x-p[k][0])/(p[k+1][0]-p[k][0]);j=clamp(j+[-1,0,0,1][r()*4|0],-3,3)*(x>TW-6?.5:1);ys.push(Math.round(lerp(p[k][1],p[k+1][1],t)+j))}
  for(x=0;x<TW;x++){const sh=ys[Math.min(x+9,TW-1)]>ys[Math.max(x-9,0)];rect(g,x,ys[x],1,240,cols[sh?1:0]);if(cols[2]){const d=Math.max(0,(base-ys[x])/amp-.42)*44+(x*7%5);if(d>5)rect(g,x,ys[x],1,d,cols[sh?3:2])}} })}
function pine(g,x,y,h,a,b){for(let i=0;i<h;i++){const w=Math.floor((i%6)*.55+i*.27);rect(g,x-w,y-h+i,w*2+1,1,a);if(w>1)rect(g,x-w,y-h+i,w*.6,1,b)}rect(g,x-1,y,2,4,'#2a1c1a')}
const trees=(seed,c)=>mk(TW,80,g=>{const r=rnd(seed);for(let x=16;x<TW-16;x+=lerp(9,26,r()))pine(g,x|0,76,lerp(24,56,r())|0,c[0],c[1])});
const clouds=(seed,c)=>mk(TW,110,g=>{const r=rnd(seed);for(let i=0;i<5;i++){const x=80+i*185+r()*50,y=45+r()*45,n=5+r()*4|0,b=[];for(let k=0;k<n;k++)b.push([x+(k-n/2)*13,y-Math.sin((k+.5)/n*3.14)*15*r()-3,9+Math.sin((k+.5)/n*3.14)*13]);b.forEach(q=>disc(g,q[0],q[1]+3,q[2]|0,c[1]));b.forEach(q=>disc(g,q[0]-2,q[1]-2,(q[2]-2)|0,c[0]));g.clearRect(0,y+9,TW,40)}});
const city=mk(TW,130,g=>{const r=rnd(8);let x=0;while(x<TW){const w=lerp(16,38,r())|0,h=lerp(34,98,r())|0;rect(g,x,130-h,w,h,r()<.5?'#2d4672':'#35507c');for(let a=x+3;a<x+w-3;a+=5)for(let b=133-h;b<126;b+=7)if(r()<.42)rect(g,a,b,2,3,'#ffd889');x+=w+(r()*7|0)}});
function house(lit){return mk(96,84,g=>{const x=11,y=84,w=74,h=54,[wl,ds,wd,rf,rl]=lit?['#b3a78f','#8f8470','#7a4a2c','#4a5262','#6d7893']:['#3b4358','#30374a','#2b2c3e','#222a3d','#34405e'];
  rect(g,x,y-h,w,h,wl);for(let r=0;r<h;r+=5)for(let c=(r/5%2)*5;c<w;c+=11)rect(g,x+c,y-r-1,Math.min(8,w-c),1,ds);
  for(let i=0;i<18;i++)rect(g,x-8+i,y-h-i,w+16-i*2,1,i%4?rf:rl);rect(g,x-9,y-h,w+18,2,rl);
  rect(g,x+5,y-h+8,w-10,15,wd);for(let i=0;i<4;i++){rect(g,x+9+i*15,y-h+10,11,10,lit?'#ffd873':'#141a2a');rect(g,x+14+i*15,y-h+10,1,10,wd)}rect(g,x+1,y-h+23,w-2,3,wd);
  rect(g,x+w/2-7,y-20,14,20,wd);rect(g,x+w/2-5,y-18,10,18,lit?'#ffb84a':'#10141f')})}
const HD=house(0),HL=house(1);
const campus=mk(230,104,g=>{rect(g,0,30,230,74,'#e8c79c');rect(g,0,26,230,6,'#fff0d2');rect(g,78,8,74,96,'#d9906a');rect(g,74,4,82,6,'#fff0d2');for(let r=0;r<2;r++)for(let c=0;c<11;c++){const x=8+c*20;if(x>66&&x<152)continue;rect(g,x,42+r*28,12,17,'#8d6247');rect(g,x+1,43+r*28,10,15,'#79b4d8');rect(g,x+1,43+r*28,4,15,'#a8d6ee')}for(let i=0;i<4;i++)rect(g,86+i*17,40,6,64,'#fff0d2');rect(g,106,62,18,42,'#6b4030');disc(g,115,23,9,'#fff0d2');rect(g,114,17,2,7,'#6b4030');rect(g,114,23,6,2,'#6b4030')});
const office=mk(120,96,g=>{rect(g,0,8,120,88,'#5f7fb4');rect(g,0,4,120,6,'#b9d0ee');for(let r=0;r<4;r++)for(let c=0;c<6;c++){rect(g,8+c*18,16+r*18,13,12,'#bfe3f5');rect(g,8+c*18,16+r*18,5,12,'#e6f7ff')}rect(g,48,74,24,22,'#22304f')});
const arch=mk(120,150,g=>{const c='#d9ab7c',d='#b5845b',l='#efcb9d';rect(g,8,26,104,124,c);rect(g,2,22,116,9,l);rect(g,18,9,84,14,c);rect(g,34,1,52,9,l);disc(g,60,84,21,'#37527f');rect(g,39,84,42,66,'#37527f');rect(g,96,31,16,119,d);rect(g,8,56,104,3,d);rect(g,15,88,12,28,d)});
const COL=['#c65f45','#3e8a86','#c9953a'];
const shop=k=>mk(100,84,g=>{const x=8,w=84,y=84;rect(g,x,24,w,60,'#e6d6b8');rect(g,x+5,42,w-10,42,'#5a3b34');rect(g,x+7,44,w-14,40,'#ffca67');for(let i=0;i<10;i++)rect(g,x-4+i*9.2,24,9.2,14,i%2?COL[k]:'#fff3da');rect(g,x-4,12,w+8,13,COL[k]);rect(g,x-4,12,w+8,3,'rgba(255,255,255,.35)');
  if(k===0){rect(g,30,50,40,30,'#6b3f2a');rect(g,33,53,34,24,'#f7e7c8');for(let i=0;i<5;i++)rect(g,33,54+i*5,34,2,['#c65f45','#3e8a86','#7b4b86','#c9953a','#c65f45'][i]);for(let i=0;i<6;i++)rect(g,35+i*6,53,2,24,'rgba(123,75,134,.5)')}
  if(k===1){for(let t=0;t<8;t++)rect(g,48+Math.cos(t*.785)*13,64+Math.sin(t*.785)*13,6,6,'#40475c');disc(g,51,67,12,'#40475c');disc(g,51,67,5,'#ffca67')}
  if(k===2){disc(g,50,68,13,'#a5532f');rect(g,43,50,14,10,'#a5532f');rect(g,40,48,20,4,'#c66d42');rect(g,38,66,25,3,'#f0c089')}});
const SHOP=[0,1,2].map(shop);
const shield=mk(26,30,g=>{const f=(c,o)=>{g.fillStyle=c;for(let y=o;y<30-o;y++){const w=y<16?12-o:12-o-(y-16)*(12-o)/(14-o);g.fillRect(Math.round(13-w),y,Math.round(w*2),1)}};f('#1b2136',0);f('#ffd15c',3);g.strokeStyle='#1b2136';g.lineWidth=3;g.beginPath();g.moveTo(7,14);g.lineTo(12,19);g.lineTo(20,9);g.stroke()});
const keeper=mk(90,170,g=>{const P=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.fill()};P([[54,22],[80,46],[88,170],[18,170],[30,46]],'#3b3566');P([[54,22],[30,46],[18,170],[44,170],[46,60]],'#2b264f');P([[80,46],[88,170],[78,170],[70,60]],'#4e4785');disc(g,53,56,14,'#0f0c22',18);rect(g,45,53,5,3,'#ffd468');rect(g,56,53,5,3,'#ffd468');rect(g,9,18,4,152,'#b7862f');g.strokeStyle='#e0ac45';g.lineWidth=4;g.beginPath();g.arc(11,11,8,0,7);g.stroke();rect(g,8,92,28,9,'#3b3566');rect(g,22,166,64,4,'#d9a441')});
const coin=mk(110,110,g=>{disc(g,58,55,50,'#8a5a1c');disc(g,52,55,50,'#f0b93c');disc(g,52,55,43,'#c9891f');disc(g,52,55,39,'#ffd468');g.strokeStyle='#c9891f';g.lineWidth=3;for(let i=0;i<16;i++){const a=i*Math.PI/8;g.beginPath();g.moveTo(52+Math.cos(a)*18,55+Math.sin(a)*18);g.lineTo(52+Math.cos(a)*33,55+Math.sin(a)*33);g.stroke()}disc(g,52,55,13,'#c9891f');disc(g,52,55,8,'#fff0b5')});
const LAMP=mk(16,24,g=>{rect(g,5,0,6,2,'#7b4a22');rect(g,3,2,2,5,'#7b4a22');rect(g,11,2,2,5,'#7b4a22');rect(g,2,6,12,3,'#7b4a22');rect(g,3,9,10,12,'#ffcf52');rect(g,6,11,4,8,'#fffbe0');rect(g,1,21,14,3,'#7b4a22')});
const person=(coat,pack,skin)=>mk(30,48,g=>{rect(g,11,36,4,12,'#2a2a3c');rect(g,18,36,4,12,'#2a2a3c');rect(g,10,17,13,20,coat);rect(g,3,15,7,18,pack);rect(g,3,12,7,3,'#e0d2b0');rect(g,11,5,11,12,skin);rect(g,10,2,12,6,'#1c1620');rect(g,19,10,2,2,'#111')});
const PPL=[person('#3f7fb0','#c8493c','#b97d55'),person('#d7a63a','#3d7a52','#d09a70'),person('#a2527a','#40475c','#8d5a3b')];
const big=c=>mk(c.width*1.5,c.height*1.5,g=>{g.imageSmoothingEnabled=false;g.drawImage(c,0,0,c.width*1.5,c.height*1.5)});PPL.forEach((p,i)=>PPL[i]=big(p));
const OFF=[['#e9e4d6','#40475c'],['#4a5c8c','#2a2a3c'],['#7b4b86','#40304a']].map(c=>big(mk(20,48,g=>{rect(g,4,34,5,14,c[1]);rect(g,11,34,5,14,c[1]);rect(g,2,16,16,20,c[0]);rect(g,9,16,2,14,'#c65f45');rect(g,12,24,8,10,'#c9953a');rect(g,13,25,6,1,'#fff3cf');rect(g,4,4,12,12,'#b97d55');rect(g,3,1,14,5,'#1c1620');rect(g,5,9,2,2,'#111');rect(g,10,9,2,2,'#111')})));
const HOST=big(mk(26,50,g=>{rect(g,7,36,5,14,'#4a3b33');rect(g,14,36,5,14,'#4a3b33');rect(g,5,18,16,20,'#8c4a3c');rect(g,11,18,4,20,'#f0e2c4');rect(g,3,19,4,15,'#743a2f');rect(g,20,12,3,12,'#8c4a3c');rect(g,20,8,4,5,'#c08a62');rect(g,8,6,11,12,'#c08a62');rect(g,8,13,11,2,'#4a3a36');rect(g,7,2,13,6,'#d9d2c4');rect(g,7,2,13,2,'#b0402f');rect(g,9,9,2,2,'#111');rect(g,14,9,2,2,'#111')}));
ST.forEach((s,i)=>{ if(s.far)s.F=range(i+4,s.far,235,s.far[2]?104:58); if(s.near)s.N=range(i+30,s.near,238,58); if(s.tree)s.T=trees(i+9,s.tree); if(s.cloud)s.C=clouds(i+3,s.cloud); });

/* ---------- World ---------- */
const homes=[], add=(x,lvl=0)=>homes.push({x,lvl,lit:0,want:0});
[1190,1310,1560,1690,1890,2010,2140,2270].forEach(x=>add(x));
const PLAT=[[2760,2990,30],[2990,3240,60],[3240,3420,30],[3500,3690,34]];
[2530,2660,2850,3060,3150,3320,3590].forEach(x=>add(x)); [6130,6240,6470].forEach(x=>{add(x);homes.at(-1).want=1});
const hAt=x=>{let h=0;PLAT.forEach(p=>{if(x>=p[0]&&x<p[1])h=Math.max(h,p[2])});return h};
homes.forEach(h=>h.lvl=hAt(h.x));
const shops=[{x:4380,k:0,ok:0},{x:4560,k:1,ok:0},{x:4740,k:2,ok:0}];

/* ---------- Story ---------- */
const mapSvg=()=>{const v=[[60,118],[105,126],[150,114],[196,124],[242,116],[288,126]],n=[[120,44],[190,34],[262,46]];return `<svg viewBox="0 0 360 145" role="img" aria-label="Simple drawing of a valley. Six lower villages near the road are dark. Three remote northern villages are lit."><rect width="360" height="145" fill="#142347"/><path d="M0 92 50 40 90 66 150 14 205 62 262 10 312 58 360 30V145H0z" fill="#2c4270"/><path d="M0 134Q90 104 180 132T360 124" stroke="#c9b48a" stroke-width="4" fill="none"/><path d="M180 131Q150 92 196 72T192 40" stroke="#c9b48a" stroke-width="2" stroke-dasharray="3 5" fill="none"/>${v.map(p=>`<rect x="${p[0]}" y="${p[1]-10}" width="11" height="10" fill="#0a0f20" stroke="#5d6f9a"/>`).join('')}${n.map(p=>`<circle cx="${p[0]+5}" cy="${p[1]}" r="17" fill="#ffb84a" opacity=".28"/><rect x="${p[0]}" y="${p[1]-5}" width="11" height="10" fill="#ffd873"/>`).join('')}<g fill="#fff3cf" font-family="Jersey" font-size="14"><text x="8" y="17">Remote north</text><text x="8" y="88">Near the road</text></g></svg>`};
const MAP='https://www.google.com/maps/d/viewer?mid=17Po8lye6nY7vne2k6Fpe7OO765TSTdQI';
let story;
const light=(a,b,step=.16)=>homes.filter(h=>h.x>=a&&h.x<b).forEach((h,i)=>setTimeout(()=>{if(!h.want){h.want=1;chime(i)}},i*step*1000));
/* tag = the strength this moment shows; the first time each appears, its lamp lights in the header */
const TAGS=['Problem solving','Creativity','Planning','Stakeholder consultation','Policy recommendations'],[SOLVE,MAKE,PLANS,PEOPLE,POLICY]=TAGS;
const makeStory=()=>[
 {at:150,t:'Pantnagar, 2016 to 2020. I studied Information Technology at India\'s first agricultural university, known as the harbinger of the Green Revolution.'},
 {at:640,tag:MAKE,t:'Delhi, 2020 to 2021. I built the website for AiSensy, an early-stage startup, and ran its social media and content.'},
 {at:760,t:'Then came the Mahatma Gandhi National Fellowship: two years in public policy with IIM Bangalore, under a World Bank-funded programme. My posting was high in the Himalayas.',links:[['About the fellowship','https://www.iimb.ac.in/mgnf']],done:()=>{H.lantern=true;burst(H.x+20,60,22);chime(4);hint('You picked up the lantern')}},
 {at:1240,t:'Uttarkashi. More than 80 villages were lost to migration here in ten years. When I looked at why, 78% came down to jobs and livelihood.'},
 {at:1600,tag:SOLVE,map:1,t:'I mapped 100+ sites and found a pattern. Many villages near the road had emptied, while some remote ones in the north stayed alive. The difference appeared to be tourism.',links:[['Open my map',MAP]],done:()=>light(1100,2420)},
 {at:1800,tag:PEOPLE,t:'No single office could fix this. Working inside the district administration, I brought 14+ departments and the sector skill councils onto one plan.'},
 {at:2050,tag:PLANS,t:'That became the District Skill Development Plan: build homestays around ghost villages and tourist spots, and train their owners. The state government has published it.',links:[['Find it on the state site','https://rojgar.uk.gov.in/district-skill-development-plan/']]},
 {at:2215,t:'My homestay pilot raised yearly revenue by 33%. And this is Manmohan Shah, whose homestay I helped list online.',links:[['Watch his video','https://www.instagram.com/mgnf_iimb_/reel/CpAOZBtDnU2/']]},
 {at:2350,tag:MAKE,t:'I also designed a strategy to get more city residents voting. The District Magistrate recognised it with a Certificate of Appreciation.'},
 {at:2480,tag:PEOPLE,t:'KPMG, 2024 to 2025. One district became a whole state. With SIDBI, the state tourism board and 20+ industry associations, I worked across tourism: homestays, adventure tourism, cab drivers and more. Walk past each homestay to light it up.'},
 {at:3730,tag:SOLVE,t:'We structured 5+ interventions that reached 500+ people in tourism. One brought 150 homestays onto a booking platform, and participants reported 5 to 10% more revenue in the off-season.'},
 {at:3800,tag:SOLVE,t:'Alongside work, I did an MS in Data Science Management at IIM Indore and IIT Indore. My capstone, "Socio-economic determinants of crime", correlated district data with crime records to show how evidence can guide policy.',links:[['See my capstone project','https://www.linkedin.com/feed/update/urn:li:activity:7431287217286787072/']]},
 {at:4110,tag:PLANS,t:'CRISIL, 2025 to now. From one state to the whole country: I co-designed a national survey of 20,000 small businesses for the Ministry of MSME.'},
 {at:4270,tag:POLICY,t:'I led a full report on creating rural jobs, using PLFS, ASI and ASUSE data, stakeholder consultations and international best practice. It makes 17 recommendations across seven sectors, from food processing to solar.'},
 {at:4500,tag:PEOPLE,t:'Next question: how can small businesses protect their ideas more easily? I contacted all 80 IP Facilitation Centres and designed a 20-question assessment. 25 centres answered.'},
 {at:4900,tag:POLICY,t:'That led to 10 more recommendations, this time to make intellectual property easier and cheaper for small businesses. They were presented to the Secretary, Ministry of MSME.'},
 {at:5480,who:'The Gatekeeper',t:'You have reached the end of the line. Titles and savings stay here. What you did for others goes with you.',done:()=>{burst(5640,120,40);chime(6)}},
 {at:5790,tag:MAKE,t:'That scene comes from the world of my book, The Coin: The Wealth of Afterlife. It began with an unusual dream.',links:[['See the book','https://www.amazon.in/dp/B0GM9G81GP']]},
 {at:6345,end:1}];

/* ---------- State ---------- */
let W=0,Hh=0,S=1,VW=480,VH=270,GY=222,dpr=1,lo,lg,skies=[],T=0,cam=0,mode='title',cur=null,parts=[],last=0,stage=-1,blocked=0;
const H={x:60,y:0,vy:0,v:0,dir:1,phase:0,lantern:false,ground:true,sit:false};
const key={l:0,r:0};
const BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
const hex=c=>{c=c.slice(1);if(c.length===3)c=c.replace(/./g,'$&$&');return[0,2,4].map(i=>parseInt(c.substr(i,2),16))};
function size(){
  W=$('game').clientWidth;Hh=$('game').clientHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=Hh*dpr;
  S=Math.min(Hh/270,W/225);VW=W/S;VH=Hh/S;GY=Math.round(VH-Math.max(46,(Hh<480?84:112)/S));lo=mk(Math.ceil(VW)+2,Math.ceil(VH));lg=lo.getContext('2d');lg.imageSmoothingEnabled=false;
  skies=ST.map(s=>mk(4,lo.height,g=>{const c=s.sky.map(hex),im=g.createImageData(4,lo.height);for(let y=0;y<lo.height;y++)for(let x=0;x<4;x++){const t=clamp((Math.floor(clamp(y/GY)*16+BAY[y%4][x]/16))/16)*2,i=Math.min(1,t|0),f=t-i;for(let k=0;k<3;k++)im.data[(y*4+x)*4+k]=lerp(c[i][k],c[i+1][k],f);im.data[(y*4+x)*4+3]=255}g.putImageData(im,0,0)}));
}
const tile=(im,off,y)=>{let x=-(((off%TW)+TW)%TW);for(;x<lo.width;x+=TW)lg.drawImage(im,Math.floor(x),Math.round(y))};
const starR=rnd(3),STARS=Array.from({length:170},()=>[starR(),starR(),starR()]);
function backdrop(i,a){ const s=ST[i]; lg.globalAlpha=a; lg.fillStyle=lg.createPattern(skies[i],'repeat-x'); lg.fillRect(0,0,lo.width,lo.height);
  if(s.stars)STARS.forEach(q=>{lg.globalAlpha=a*(.45+.55*Math.sin(T*1.5+q[2]*40)**2);rect(lg,q[0]*lo.width,q[1]*(GY-90),1,1,'#fff')}); lg.globalAlpha=a;
  if(s.stars){const mx=lo.width*.8|0,my=VH>VW?GY*.66|0:Math.max(48,GY*.24)|0;for(let y=-14;y<15;y++)for(let x=-14;x<15;x++)if(x*x+y*y<190&&(x+7)**2+(y+4)**2>=160)rect(lg,mx+x,my+y,1,1,'#e9ecd8')}
  if(s.sun){const X=lo.width*.62|0,Y=GY-92;[[62,.14],[44,.2],[30,.35]].forEach(r=>{lg.globalAlpha=a*r[1];disc(lg,X,Y,r[0],'#fff2b8')});lg.globalAlpha=a;disc(lg,X,Y,21,'#fff9df')}
  if(s.C)tile(s.C,cam*.08+T*3,Math.max(34,GY*.2));
  if(s.F)tile(s.F,cam*.18,GY-235); if(s.N)tile(s.N,cam*.38,GY-238+6); if(s.city){tile(city,cam*.3,GY-128)} if(s.T)tile(s.T,cam*.7,GY-76);
  if(s.hall){for(let k=0;k<TW;k+=92){const x=Math.floor(k-(cam*.6%92));rect(lg,x,0,15,GY,'#dfe2f2');rect(lg,x,0,4,GY,'#fbfbff');rect(lg,x-4,GY-10,23,10,'#d0d3e8')}}
  lg.globalAlpha=1; }
function groundArt(){ for(let i=0;i<ST.length;i++){const s=ST[i],x0=s.x-Math.floor(cam),x1=(ST[i+1]?ST[i+1].x:END+900)-Math.floor(cam);if(x1<0||x0>lo.width)continue;const a=i?Math.max(0,x0):0,b=Math.min(lo.width,x1);
    rect(lg,a,GY,b-a,lo.height,s.gr[1]); rect(lg,a,GY,b-a,s.hall?2:5,s.gr[0]);
    for(let wx=Math.floor((a+cam)/3)*3;wx<b+cam;wx+=3){const n=(wx*7919>>>3)%9,X=wx-Math.floor(cam);if(X<a||X>=b)continue;if(!s.hall){if(n<5)rect(lg,X,GY+5,2,1+n%4,s.gr[0]);if(n>5)rect(lg,X,GY-(n-5),1,n-5,s.gr[0])}if(wx%12===0){const m=(wx*1543>>>2)%97;const Y=GY+15+m%Math.max(20,lo.height-GY-15);if(Y<lo.height)rect(lg,X,Y,Math.min(8+m%10,b-X),3,s.gr[2])}}}
  PLAT.forEach(p=>{const X=p[0]-Math.floor(cam),w=p[1]-p[0],y=GY-p[2];if(X>lo.width||X+w<0)return;rect(lg,X,y,w,p[2]+3,'#75625a');for(let r=0,Y=y+7;Y<GY;Y+=7,r++)for(let q=(r%2)*7;q<w-3;q+=15)rect(lg,X+q,Y,Math.min(12,w-q),5,'#927d72');rect(lg,X-1,y-1,w+2,4,'#94b868')}); }
const at=(im,x,lvl=0,dy=0)=>{const X=Math.round(x-im.width/2-Math.floor(cam));if(X<lo.width&&X+im.width>0)lg.drawImage(im,X,GY-lvl-im.height+dy)};
function sign(x,t,lvl=0){const X=x-Math.floor(cam);if(X<-60||X>lo.width+60)return;lg.font='15px Jersey';const w=Math.ceil(lg.measureText(t).width)+12;rect(lg,X-1,GY-26-lvl,3,26,'#5b3b22');rect(lg,X-w/2,GY-44-lvl,w,19,'#4a2f1c');rect(lg,X-w/2+1,GY-43-lvl,w-2,17,'#86592f');lg.fillStyle='#fff0c8';lg.fillText(t,Math.round(X-w/2+6),GY-30-lvl)}
function portal(x,c){const X=x-Math.floor(cam);if(X<-60||X>lo.width+60)return;for(let k=5;k>0;k--){lg.globalAlpha=.16;rect(lg,X-10-k*5,0,20+k*10,GY,c)}lg.globalAlpha=1}
const glows=[]; const glow=(x,y,r,c,a)=>glows.push([x,y,r,c,a]);
function draw(){
  const sx=H.x,i=stageAt(sx); glows.length=0;
  backdrop(i,1); for(const j of[i,i+1]){if(j>0&&j<ST.length){const d=(sx-ST[j].x)/130;if(d>-1&&d<1){const f=(d+1)/2;if(j===i)backdrop(i-1,1-f);else backdrop(j,f)}}}
  groundArt();
  at(campus,300);at(office,590);sign(118,'Pantnagar');sign(690,'Delhi');sign(890,'To the mountains');
  sign(1075,'Uttarkashi');sign(1440,'Empty');
  homes.forEach(h=>{h.lit+=((h.want?1:0)-h.lit)*.06;at(HD,h.x,h.lvl);if(h.lit>.01){lg.globalAlpha=h.lit;at(HL,h.x,h.lvl);lg.globalAlpha=1;glow(h.x,h.lvl+36,64,'255,170,70',.42*h.lit*(.92+.08*Math.sin(T*3+h.x)))}});
  at(HOST,2262);[1846,1884,1922].forEach((x,k)=>at(OFF[k],x));PPL.forEach((p,k)=>{const lit=homes[8+k*2];if(lit)at(p,lit.x+58+(k===1?-6:0),hAt(lit.x+58),Math.sin(T*3+k)>.6?-1:0)}); sign(2445,'Char Dham road');
  if(!H.lantern&&mode!=='title'){at(LAMP,790);glow(790,22,40,'255,190,80',.6);}
  at(arch,4030);sign(3920,'New Delhi');shops.forEach(s=>{at(SHOP[s.k],s.x);glow(s.x,26,54,'255,175,80',.25);if(s.ok){s.up=Math.min(1,(s.up||0)+.04);lg.globalAlpha=s.up;at(shield,s.x,88+Math.sin(T*2+s.k)*3+6*s.up);lg.globalAlpha=1;glow(s.x,104,34,'255,210,90',.5*s.up)}});
  at(coin,5520,96+Math.round(Math.sin(T*1.3)*4));glow(5520,150,100,'255,205,110',.35);at(keeper,5660);
  portal(5200,'#fff');portal(6020,'#ffe6a8'); if(stageAt(H.x)===5||cam+VW>6020){rect(lg,6325-Math.floor(cam),GY-9,70,9,'#8d7a70');rect(lg,6322-Math.floor(cam),GY-11,76,4,'#b5a196')}
  // compose
  const k=S*dpr,fr=cam-Math.floor(cam); cx.setTransform(1,0,0,1,0,0);cx.imageSmoothingEnabled=false;cx.drawImage(lo,-fr*k,0,lo.width*k,lo.height*k);
  cx.setTransform(k,0,0,k,0,0); const hx=H.x-cam,hy=GY-H.y;
  if(H.lantern&&!H.sit){glow(H.x+18*H.dir,H.y+30,ST[i].hall?40:92,'255,176,80',ST[i].stars?.62:.3)}
  cx.globalCompositeOperation='lighter';glows.forEach(q=>{const X=q[0]-cam,Y=GY-q[1];if(X<-q[2]||X>VW+q[2])return;const g=cx.createRadialGradient(X,Y,0,X,Y,q[2]);g.addColorStop(0,`rgba(${q[3]},${q[4]})`);g.addColorStop(.45,`rgba(${q[3]},${q[4]*.32})`);g.addColorStop(1,`rgba(${q[3]},0)`);cx.fillStyle=g;cx.fillRect(X-q[2],Y-q[2],q[2]*2,q[2]*2)});cx.globalCompositeOperation='source-over';
  cx.fillStyle='rgba(8,10,24,.28)';cx.beginPath();cx.ellipse(hx,GY-hAt(H.x)+1.5,17,3,0,0,7);cx.fill();
  const run=Math.abs(H.v)>12; drawHero(cx,hx,hy-(H.sit?10:0),84,{t:T,phase:H.phase,dir:H.dir,lantern:H.lantern&&!H.sit,pose:H.sit?'sit':!H.ground?'jump':run?'run':'idle'});
  parts.forEach(p=>{cx.globalAlpha=clamp(p.l);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x-cam,GY-p.y,p.r,0,7);cx.fill()});cx.globalAlpha=1;
  if(H.sit&&Hh>=480)icons(hx,hy);
}
function icons(x,y){[['note',-62,-92],['bell',-27,-122],['lotus',11,-122],['chart',46,-92]].forEach((q,i)=>{const X=x+q[1],Y=y+q[2]+Math.sin(T*1.6+i)*3,c=cx;c.fillStyle='#1b2136';c.fillRect(X,Y,28,28);c.fillStyle='#fff8e6';c.fillRect(X+1.5,Y+1.5,25,25);c.save();c.translate(X+14,Y+14);c.lineWidth=2;
  if(i===0){c.fillStyle=c.strokeStyle='#c65f45';c.beginPath();c.ellipse(-3,6,4,3,-.4,0,7);c.fill();c.beginPath();c.moveTo(1,6);c.lineTo(1,-8);c.quadraticCurveTo(3,-4,7,-3);c.stroke()}
  if(i===1){c.fillStyle='#40475c';c.fillRect(-8,-1.5,16,3);c.fillRect(-9,-6,4,12);c.fillRect(5,-6,4,12)}
  if(i===2){c.fillStyle='#3e8a86';c.beginPath();c.arc(0,-6,3.4,0,7);c.fill();c.beginPath();c.moveTo(-4,-1);c.lineTo(4,-1);c.lineTo(5,5);c.lineTo(10,8);c.lineTo(-10,8);c.lineTo(-5,5);c.fill()}
  if(i===3){c.strokeStyle='#7b4b86';c.lineWidth=1.6;c.strokeRect(-9,-9,18,18);c.beginPath();c.moveTo(-9,-9);c.lineTo(9,9);c.moveTo(9,-9);c.lineTo(-9,9);c.moveTo(0,-9);c.lineTo(9,0);c.lineTo(0,9);c.lineTo(-9,0);c.closePath();c.stroke()}c.restore()})}
function burst(x,y,n){for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*90,vy:Math.random()*90-10,l:1.3,r:.8+Math.random()*1.6,c:Math.random()<.5?'#ffd873':'#ff9d32'})}

/* ---------- Update ---------- */
function step(dt){
  T+=dt; const play=mode==='play';
  let want=play?(key.r-key.l)*142:0; if(mode==='toEnd'){want=H.x<6358?110:0;if(!want){H.sit=true;H.dir=1;H.v=0;mode='end';$('end').hidden=false;$('hud').hidden=true}}
  H.v+=(want-H.v)*Math.min(1,dt*11); if(want)H.dir=want>0?1:-1;
  let nx=clamp(H.x+H.v*dt,40,END), h1=hAt(nx+9*H.dir);
  if(Math.abs(H.v)>4&&h1>H.y+3){nx=H.x;blocked+=want?dt:0;if(blocked>.25)hint(matchMedia('(pointer:coarse)').matches?'Tap the up arrow to jump':'Press the up arrow to jump')}else if(H.ground)blocked=0;
  H.phase+=(nx-H.x)*H.dir*.105; H.x=nx;
  const g=Math.max(hAt(H.x-7),hAt(H.x+7)); H.vy-=720*dt; H.y+=H.vy*dt; if(H.y<=g){if(!H.ground&&H.vy<-120)puff();H.y=g;H.vy=0;H.ground=true}else if(H.y>g+1)H.ground=false;
  cam+=(clamp(H.x-VW*.4,0,END+60-VW*.4)-cam)*(calm?1:Math.min(1,dt*5)); if(mode==='title'||T<.1)cam=clamp(H.x-VW*.5,-VW,END);
  if(H.lantern&&!H.sit&&Math.random()<dt*7)parts.push({x:H.x+20*H.dir,y:H.y+30,vx:(Math.random()-.5)*10-H.v*.1,vy:16+Math.random()*16,l:1,r:.5+Math.random(),c:'#ffc45a'});
  parts=parts.filter(p=>(p.x+=p.vx*dt,p.y+=p.vy*dt,p.vy-=22*dt*(p.r>1?1:0),(p.l-=dt)>0));
  if(play||mode==='toEnd'){ homes.forEach((h,i)=>{if(!h.want&&h.x>2420&&h.x<3860&&Math.abs(h.x-H.x)<34){h.want=1;chime(i);burst(h.x,h.lvl+40,14)}}); shops.forEach(s=>{if(!s.ok&&H.x>s.x-10){s.ok=1;chime(s.k+3)}}); }
  if(play){const s=story.find(q=>!q.seen&&H.x>=q.at);if(s&&H.ground){s.seen=1;if(s.end){mode='toEnd';$('pads').hidden=true}else open(s)}}
  const i=stageAt(H.x); if(i!==stage&&mode!=='title'){stage=i;$('num').textContent=i+1;$('place').textContent=W<=760&&ST[i].ps||ST[i].name;$('role').textContent=(W<=760||Hh<480)&&ST[i].sm||ST[i].role}
}
const puff=()=>{for(let i=0;i<6;i++)parts.push({x:H.x+(i-3)*4,y:H.y+2,vx:(i-3)*12,vy:12,l:.5,r:1.5,c:'rgba(255,255,255,.5)'})};
const jump=()=>{if(mode==='play'&&H.ground){H.vy=292;H.ground=false}};
let hintT;function hint(t){$('hint').textContent=t;$('hint').classList.add('on');clearTimeout(hintT);hintT=setTimeout(()=>$('hint').classList.remove('on'),2600)}

/* ---------- Dialogue ---------- */
let full='',shown=0,typing=false,after=null;
function say(t,then){full=t;shown=0;typing=true;after=then;$('next').hidden=true;$('links').replaceChildren();if(calm)finish()}
function finish(){shown=full.length;$('say').textContent=full;typing=false;after&&after()}
const lamps=TAGS.map(t=>{const l=document.createElement('li');l.textContent=t;$('dots').append(l);return l});
function open(s){const k=TAGS.indexOf(s.tag);$('tag').hidden=k<0;if(k>=0){$('tag').textContent=s.tag;if(!lamps[k].classList.contains('on')){lamps[k].classList.add('on');chime(k+1)}}cur=s;mode='talk';key.l=key.r=0;H.v*=.3;$('hint').classList.remove('on');$('pads').hidden=true;$('dlg').hidden=false;$('who').textContent=s.who||'Kartikeya';$('map').hidden=!s.map;if(s.map)$('map').innerHTML=mapSvg();say(s.t,showNext)}
function showNext(){$('links').replaceChildren(...((cur&&cur.links)||[]).map(l=>{const a=document.createElement('a');a.textContent=l[0];a.href=l[1];a.target='_blank';a.rel='noopener';a.onclick=e=>e.stopPropagation();return a}));$('next').hidden=false;$('next').focus({preventScroll:true})}
function close(){if(!cur)return;const s=cur;cur=null;$('dlg').hidden=true;$('pads').hidden=false;mode='play';if(s.done)s.done();document.activeElement&&document.activeElement.blur()}
$('next').onclick=e=>{e.stopPropagation();close()};$('dlg').onclick=()=>{if(typing)finish()};
const fc=$('face').getContext('2d');
function drawFace(){if($('dlg').hidden)return;fc.setTransform(1,0,0,1,0,0);fc.fillStyle=cur&&cur.who?'#d6d9ee':'#33477a';fc.fillRect(0,0,240,240);if(cur&&cur.who){fc.imageSmoothingEnabled=false;fc.drawImage(keeper,14,16,76,76,0,0,240,240)}else drawPortrait(fc,240,240,{t:T,mood:typing?'talk':'smile'})}

/* ---------- Sound: a recorded loop (audio/valley.mp3) plus small chimes ---------- */
let ac,gain,sound=false,src=null;const LOOP=80;
function loadMusic(){fetch('audio/valley.mp3').then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(buf=>{src=ac.createBufferSource();src.buffer=buf;src.loop=true;src.loopStart=.2;src.loopEnd=LOOP+.2;src.connect(gain);src.start(0,.2)}).catch(()=>{})}
function setSound(on){sound=on;document.querySelectorAll('.snd').forEach(b=>{b.textContent='Music: '+(on?'on':'off');b.setAttribute('aria-pressed',on)});
  if(on&&!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();gain=ac.createGain();gain.gain.value=0;gain.connect(ac.destination);loadMusic()}
  if(ac){ac.resume();gain.gain.cancelScheduledValues(ac.currentTime);gain.gain.setTargetAtTime(on?.75:0,ac.currentTime,on?1.2:.25)}}
function chime(i=0){if(!sound||!ac)return;const n=[587.3,659.3,740,880,987.8,1174.7,1318.5][i%7],t=ac.currentTime;[1,2.01].forEach((m,k)=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=n*m;g.gain.setValueAtTime(k?.03:.09,t);g.gain.exponentialRampToValueAtTime(.0001,t+1.3);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+1.4)})}
document.querySelectorAll('.snd').forEach(b=>b.onclick=()=>{setSound(!sound);b.blur()});
document.addEventListener('visibilitychange',()=>{key.l=key.r=0;if(ac)document.hidden?ac.suspend():sound&&ac.resume()});

/* ---------- Controls ---------- */
const hold=(id,k)=>{const b=$(id),on=e=>{e.preventDefault();b.setPointerCapture&&b.setPointerCapture(e.pointerId);key[k]=1;b.classList.add('dn')},off=()=>{key[k]=0;b.classList.remove('dn')};b.onpointerdown=on;b.onpointerup=b.onpointercancel=b.onlostpointercapture=off;b.oncontextmenu=e=>e.preventDefault()};
hold('bl','l');hold('br','r');$('bu').onpointerdown=e=>{e.preventDefault();jump();$('bu').classList.add('dn');setTimeout(()=>$('bu').classList.remove('dn'),140)};$('bu').oncontextmenu=e=>e.preventDefault();
addEventListener('keydown',e=>{const k=e.key;if(mode==='title'){if(k==='ArrowRight'&&near&&scrollY<innerHeight*.4&&!e.repeat){e.preventDefault();$('play').click();key.r=1}return}if(away)return;if(k==='Escape'){overview();return}
  if(mode==='talk'){if((k==='Enter'||k===' ')&&typing){e.preventDefault();finish()}else if(k==='ArrowDown'){e.preventDefault();overview()}return}
  if(mode!=='play')return;if(k==='ArrowDown'){e.preventDefault();overview();return}if(k==='ArrowLeft'||k==='a')key.l=1;else if(k==='ArrowRight'||k==='d')key.r=1;else if((k==='ArrowUp'||k==='w'||k===' ')&&!(k===' '&&document.activeElement.tagName==='BUTTON')){if(!e.repeat)jump()}else return;e.preventDefault()});
addEventListener('keyup',e=>{const k=e.key;if(k==='ArrowLeft'||k==='a')key.l=0;if(k==='ArrowRight'||k==='d')key.r=0});addEventListener('blur',()=>key.l=key.r=0);
/* The game is the first screen of a normal page. Scroll down at any time: it pauses, and carries on when you scroll back. */
const body=document.body,glide=calm?'instant':'smooth';let near=true,away=false;
new IntersectionObserver(e=>{near=e[0].isIntersecting}).observe($('top'));
const track=()=>{const a=scrollY>$('top').offsetHeight*.45;if(a!==away){away=a;key.l=key.r=0;document.querySelectorAll('#pads .dn').forEach(b=>b.classList.remove('dn'))}$('resume').hidden=!(away&&body.classList.contains('playing')&&mode!=='end')};
addEventListener('scroll',track,{passive:true});
function overview(){key.l=key.r=0;$('overview').scrollIntoView({behavior:glide})}
$('down').onclick=e=>{e.preventDefault();overview()};$('endFacts').onclick=overview;$('resume').onclick=()=>{$('resume').blur();scrollTo({top:0,behavior:glide})};$('replay').onclick=()=>{setSound(true);start()};
function start(){scrollTo({top:0,behavior:'instant'});lamps.forEach(l=>l.classList.remove('on'));body.classList.add('playing');$('resume').hidden=true;$('dlg').hidden=true;cur=null;typing=false;story=makeStory();homes.forEach(h=>{if(h.x<6000)h.want=h.lit=0});shops.forEach(s=>s.ok=s.up=0);Object.assign(H,{x:60,y:0,vy:0,v:0,dir:1,sit:false,lantern:false});cam=0;stage=-1;mode='play';$('end').hidden=true;$('hud').hidden=$('pads').hidden=false;hint(matchMedia('(pointer:coarse)').matches?'Hold the right arrow to walk':'Hold the right arrow key to walk')}
$('play').onclick=()=>{setSound(true);start();$('play').blur()};$('again').onclick=()=>{start();$('again').blur()};

/* ---------- Loop ---------- */
function frame(n){const dt=Math.min(.034,(n-last)/1000||0);last=n;if(near){if(!away)step(dt);if(typing){shown+=dt*62;$('say').textContent=full.slice(0,shown|0);if(shown>=full.length)finish()}draw();drawFace()}requestAnimationFrame(frame)}
addEventListener('resize',size);size();new ResizeObserver(size).observe($('game'));
story=makeStory();H.x=1625;H.lantern=true;H.dir=1;homes[3].want=1;
(document.fonts?document.fonts.load('15px Jersey'):Promise.resolve()).finally(()=>{document.body.classList.add('ready');requestAnimationFrame(frame)});
if(location.hash==='#test')window.__g={H,homes,shops,get story(){return story},get mode(){return mode},cv};
})();
