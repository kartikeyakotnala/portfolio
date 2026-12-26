/* The scrolling portfolio: skill filter, walking figure and the valley drawing */
(() => {
const $=id=>document.getElementById(id), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SK=[['solve','Problem solving'],['make','Creativity'],['plan','Planning'],['people','Stakeholder consultation'],['policy','Policy recommendations']];
let on='';
const pick=k=>{on=k;[...$('chips').children].forEach((c,i)=>c.setAttribute('aria-pressed',SK[i][0]===on));document.querySelectorAll('#roles>li').forEach(l=>{const hit=!on||l.dataset.k.split(' ').includes(on);l.classList.toggle('dim',!hit);const d=l.querySelector('details');if(d&&on)d.open=hit})};
SK.forEach(([k,t])=>{const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',false);b.onclick=()=>pick(on===k?'':k);$('chips').append(b)});
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{pick(b.dataset.s);$('journey').scrollIntoView({behavior:calm?'instant':'smooth'})});
document.querySelectorAll('.nums a').forEach(a=>a.addEventListener('click',()=>{pick('');const d=document.querySelector(a.getAttribute('href')+' details');if(d)d.open=true}));

/* a small Kartikeya walks down the timeline as you scroll */
const cv=$('walker'),g=cv.getContext('2d'),road=document.querySelector('.road');let lastY=scrollY,ph=0,run=0,dir=1,prev=0,seen=false;
new IntersectionObserver(e=>{const was=seen;seen=e[0].isIntersecting;if(seen&&!was)requestAnimationFrame(tick)}).observe(road);
function tick(n){if(!seen)return;const dt=Math.min(.05,(n-prev)/1000||0);prev=n;const dy=scrollY-lastY;lastY=scrollY;if(dy){run=.18;dir=dy>0?1:-1;ph+=Math.min(.5,Math.abs(dy)*.02+.12)}else run-=dt;
  const r=road.getBoundingClientRect(),c=cv.getBoundingClientRect();$('done').style.height=Math.max(0,c.top-r.top+c.height*.5)+'px';
  g.clearRect(0,0,192,216);drawHero(g,96,208,170,{t:calm?1:n/1000,phase:ph,dir,pose:run>0&&!calm?'run':'idle',lantern:true});if(!calm||dy)requestAnimationFrame(tick);else setTimeout(()=>requestAnimationFrame(tick),120)}

/* valley drawing: press to light the villages near tourist spots */
const low=[[50,262],[112,274],[168,258],[232,276],[296,262],[362,278],[430,264],[492,274]],top=[[150,96],[262,72],[392,104]];let lit=false;
const home=(x,y,l)=>`<g><path d="M${x-3} ${y}h26l-6-9h-14z" fill="${l?'#6d7893':'#34405e'}"/><path d="M${x} ${y}h20v15h-20z" fill="${l?'#b3a78f':'#2b3450'}"/><path d="M${x+4} ${y+4}h5v5h-5zM${x+11} ${y+4}h5v5h-5z" fill="${l?'#ffd873':'#111a33'}"/></g>`;
function valley(){$('valley').innerHTML=`<svg viewBox="0 0 560 320" role="img" aria-label="Drawing of a valley. ${lit?'All the villages are lit.':'Villages near the road are dark. Three remote villages near tourist spots are lit.'}"><path d="M0 190 70 90 122 146 210 34 292 138 372 26 452 130 560 50V320H0z" fill="#2c4270"/><path d="M210 34l30 38-18 8-14-10-20 12-6-14zM372 26l30 40-16 6-14-10-16 12-8-14z" fill="#c9d8f0"/><path d="M0 238 90 196 190 228 300 190 420 226 560 192V320H0z" fill="#1f3158"/><path d="M0 306Q140 284 280 304T560 300" stroke="#c9b48a" stroke-width="8" fill="none"/><path d="M280 300Q240 210 290 166T270 92" stroke="#c9b48a" stroke-width="3" stroke-dasharray="4 7" fill="none"/>${top.map(p=>`<circle cx="${p[0]+10}" cy="${p[1]+4}" r="34" fill="#ffb84a" opacity=".28"/>${home(...p,1)}<path d="M${p[0]+30} ${p[1]+15}v-26l14 5-14 6" fill="#ff7b39" stroke="#ff7b39" stroke-width="2"/>`).join('')}${low.map(p=>(lit?`<circle cx="${p[0]+10}" cy="${p[1]+4}" r="28" fill="#ffb84a" opacity=".25"/>`:'')+home(...p,lit)).join('')}<g fill="#fff3cf" font-family="Mukta,sans-serif" font-size="17" font-weight="700"><text x="14" y="28">Remote north, with tourist spots</text><text x="14" y="${232}">Lower villages, near the road</text></g></svg><button class="btn">${lit?'Show it as it was':'Light them up'}</button>`;$('valley').querySelector('button').onclick=()=>{lit=!lit;valley();$('valley').querySelector('button').focus({preventScroll:true})}}
valley();
})();
