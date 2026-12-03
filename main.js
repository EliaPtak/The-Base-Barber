{
const R=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s);
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const BOOK='https://basebarber.setmore.com';

/* Schere als SVG – zwei gespiegelte Hälften um den Drehpunkt */
const half='<circle cx="30" cy="38" r="15" fill="none" stroke="#efe7dc" stroke-width="6"/><path d="M39 50 L50 92" stroke="#efe7dc" stroke-width="7" stroke-linecap="round"/><path d="M45 84 C59 112 57 152 50 197 C47 150 44 120 43 96 Z" fill="#cfc9c0" stroke="#8c857c" stroke-width="1.2"/>';
const sc=()=>`<svg viewBox="0 0 100 200" width="100%"><g class="ba">${half}</g><g transform="translate(100 0) scale(-1 1)"><g class="bb">${half}</g></g><circle cx="50" cy="92" r="4.5" fill="#3e3a38"/></svg>`;
const blades=el=>el?[el.querySelector('.ba'),el.querySelector('.bb')]:null;
const open=(b,a)=>{if(!b)return;b[0].setAttribute('transform',`rotate(${a} 50 92)`);b[1].setAttribute('transform',`rotate(${a} 50 92)`)};

/* Menü: aktuelle Seite markieren */
const here=(location.pathname.split('/').pop()||'index.html');
document.querySelectorAll('nav ul a').forEach(a=>{if(a.getAttribute('href')===here)a.setAttribute('aria-current','page')});

/* Schaufenster – wird auf jeder Seite unten eingefügt */
const vit=$('#vitrine');
if(vit){
  const strands=Array.from({length:9},(_,i)=>`<i class="strand" style="--dx:${(i%2?1:-1)*(10+i*7)}px;--r:${120+i*40}deg;animation-delay:${i*.27}s;right:${10+(i%4)*2}%"></i>`).join('');
  vit.innerHTML=`<h2 class="rv">Schau mal rein.</h2><p class="sub rv">Die Treppe hoch, an der Glastür klingeln – und Platz nehmen.</p>
  <div class="front">
    <div class="pole" aria-hidden="true"></div>
    <div class="frame">
      <div class="glass">
        <img class="inside" id="inside" src="${window.BB_IMG?.bg||'img/hintergrund.jpg'}" alt="Barberstuhl im Shop von The Base Barber">
        <div class="neon" aria-hidden="true">The Base<span>Barber</span></div>
        <div class="wsc" aria-hidden="true">${sc()}</div>${strands}
        <div class="refl" aria-hidden="true"></div>
      </div>
      <a class="sign" href="${BOOK}" target="_blank" rel="noopener"><i></i><b>Open<small>Termin buchen</small></b></a>
    </div>
    <div class="pole" aria-hidden="true"></div>
  </div>
  <div class="sill"></div><div class="street" aria-hidden="true"></div>`;
}

/* Shop + FAQ Daten */
const IM=window.BB_IMG||{};
const brands=[
 {n:'Mootes',t:'Styling-Produkte für deine Haare.',u:'https://mootes.ch/collections/haarstyling',i:'mootes',c:'BaseBarber10'},
 {n:'STMNT',t:'Grooming-Produkte von STMNT.',u:'https://www.stmntgrooming.de/',i:'stmnt'},
 {n:'American Crew',t:'Klassiker für Haar- und Bartpflege.',u:'https://www.americancrew.com/',i:'americancrew'}];
const bl=$('#brands');
if(bl)bl.innerHTML=brands.map((b,i)=>`<article class="brand rv" style="transition-delay:${i*.12}s"><div class="ph"><img src="${IM[b.i]||'img/'+b.i+'.jpg'}" alt="${b.n} Logo" loading="lazy"></div><h3>${b.n}</h3><p>${b.t}</p>${b.c?`<div class="code"><span>10&nbsp;% Rabatt mit</span><strong>${b.c}</strong><button type="button" data-c="${b.c}">Kopieren</button></div>`:''}<a class="go" href="${b.u}" target="_blank" rel="noopener">Zum Shop →</a></article>`).join('');
const faqs=[
 ['Wo kann ich parkieren?','Es gibt Parkplätze in der blauen Zone.'],
 ['Wie finde ich den Eingang?','Die Treppe hoch und an der Glastür klingeln.'],
 ['Wie kann ich bezahlen?','Bar, mit Twint oder mit Karte.'],
 ['Muss ich mit gewaschenen Haaren kommen?','Nicht zwingend, aber empfohlen – im Shop werden die Haare nicht gewaschen.'],
 ['Wie verschiebe ich meinen Termin?','In deiner Bestätigungs-Mail findest du einen Button, um den Termin zu verschieben.']];
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M8 4l8 8-8 8"/></svg>';
const fq=$('#faqs');
if(fq)fq.innerHTML=faqs.map(f=>`<details class="rv"><summary>${f[0]}${arrow}</summary><p>${f[1]}</p></details>`).join('');
document.addEventListener('click',e=>{const b=e.target.closest('button[data-c]');if(!b)return;
  const done=()=>{b.textContent='Kopiert!';setTimeout(()=>b.textContent='Kopieren',1600)};
  try{navigator.clipboard.writeText(b.dataset.c).then(done,()=>{b.textContent=b.dataset.c})}catch(_){b.textContent=b.dataset.c}});

/* Scheren einsetzen */
const hsc=$('#hsc'),rsc=$('#rsc');
if(hsc)hsc.innerHTML=sc();if(rsc)rsc.innerHTML=sc();
const HB=blades(hsc),RB=blades(rsc);

/* Laufband */
const mq=$('#mq');
if(mq){const mini='<svg viewBox="0 0 100 200"><g transform="rotate(90 50 100)">'+half.replaceAll('#efe7dc','#000').replaceAll('#cfc9c0','#000').replaceAll('#8c857c','#000')+'</g></svg>';
  const row=['Fades','Afro-Cuts','Bartpflege','Haarwirbel','Geheimratsecken','St. Gallen'].map(w=>`<span>${w}${mini}</span>`).join('');
  mq.innerHTML=row+row+row}

/* Statement Wort für Wort */
const st=$('#state');let ws=[];
if(st){st.innerHTML=st.textContent.trim().split(/\s+/).map(w=>`<span class="w${/heute|morgen/.test(w)?' r':''}">${w}</span>`).join(' ');ws=[...st.querySelectorAll('.w')]}

/* Reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

/* Haar-Partikel */
const cv=$('#hair'),cx=cv.getContext('2d');let P=[],dpr=1;
const size=()=>{dpr=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*dpr;cv.height=innerHeight*dpr};size();addEventListener('resize',size);
const spawn=(x,y,n)=>{if(R)return;for(let i=0;i<n&&P.length<160;i++)P.push({x,y,vx:(Math.random()-.5)*2.4,vy:Math.random()*-1.2,r:Math.random()*6.28,vr:(Math.random()-.5)*.2,l:8+Math.random()*14,c:Math.random()<.5?'#d9d5d0':'#7a7470',a:1})};

/* Scroll-Logik */
const nav=$('#nav'),hero=$('.hero'),cut=$('#cut'),hl=$('#hline'),hint=$('#hint'),rcut=$('#rcut'),inside=$('#inside');
const A=cut?.querySelector('.a'),B=cut?.querySelector('.b');
let last=scrollY,phase=0,ang=12,prevSin=0;
function frame(){
  const y=scrollY,dy=y-last;last=y;
  nav.classList.toggle('solid',y>40);
  let cp=0;
  if(cut&&hero){
    const hp=clamp(y/(hero.offsetHeight*.55));
    cp=clamp(hp/.7);const sp=clamp((hp-.55)/.45),w=cut.offsetWidth;
    hl.style.width=(cp*100)+'%';
    hsc.style.left=(cp*(w+60)-30)+'px';
    hsc.style.opacity=cp>=1?0:1;
    A.style.transform=`translate(${-sp*8}vw,${-sp*14}px) rotate(${-sp*3}deg)`;
    B.style.transform=`translate(${sp*8}vw,${sp*14}px) rotate(${sp*3}deg)`;
    hl.style.opacity=1-sp;
    if(hint)hint.style.opacity=1-clamp(y/120);
  }
  phase+=Math.abs(dy);
  const moving=Math.abs(dy)>.5&&!R,s=Math.abs(Math.sin(phase/28));
  ang=moving?3+17*s:ang+(12-ang)*.1;
  open(RB,ang);open(HB,cp>0&&cp<1?ang:14);
  if(moving&&prevSin>.15&&s<=.15){
    spawn(innerWidth-17,rsc.getBoundingClientRect().bottom,3);
    if(cp>0&&cp<1){const r=hsc.getBoundingClientRect();spawn(r.right,r.top+r.height/2,4)}
  }
  prevSin=s;
  const max=document.documentElement.scrollHeight-innerHeight;
  const ty=(max>0?y/max:0)*(innerHeight-rsc.offsetHeight-10);
  rsc.style.top=ty+'px';rcut.style.height=(ty+20)+'px';
  if(mq&&!R)mq.style.transform=`translateX(${-(y*.5)%(mq.scrollWidth/3)}px)`;
  if(st){const r=st.getBoundingClientRect(),q=clamp((innerHeight*.85-r.top)/(innerHeight*.6));
    ws.forEach((el,i)=>el.classList.toggle('on',R||i<q*ws.length+.5))}
  /* Schaufenster-Parallax: der Raum hinter dem Glas bewegt sich */
  if(inside&&!R){const r=inside.parentElement.getBoundingClientRect(),q=(r.top+r.height/2-innerHeight/2)/innerHeight;
    inside.style.transform=`translate3d(0,${q*-50}px,0) scale(1.02)`}
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,innerWidth,innerHeight);
  P=P.filter(h=>h.a>0&&h.y<innerHeight+30);
  for(const h of P){h.vy+=.06;h.vx*=.985;h.x+=h.vx+Math.sin(h.y/30)*.4;h.y+=h.vy;h.r+=h.vr;h.a-=.006;
    cx.save();cx.translate(h.x,h.y);cx.rotate(h.r);cx.globalAlpha=Math.max(h.a,0);cx.strokeStyle=h.c;cx.lineWidth=1.4;cx.lineCap='round';
    cx.beginPath();cx.moveTo(-h.l/2,0);cx.quadraticCurveTo(0,-h.l/4,h.l/2,0);cx.stroke();cx.restore()}
  requestAnimationFrame(frame);
}
open(HB,14);open(RB,12);
requestAnimationFrame(frame);
}
