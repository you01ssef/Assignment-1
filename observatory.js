// Counts are [true negative, false positive, false negative, true positive].
// They come from the first grouped holdout in verify.py, never live traffic.
const counts={
 rf:[[983,220,11,982],[1072,131,27,966],[1143,60,63,930],[1158,45,95,898],[1169,34,164,829]],
 lr:[[958,245,33,960],[1059,144,55,938],[1101,102,70,923],[1127,76,91,902],[1151,52,131,862]]
};
const byId=id=>document.getElementById(id);
const write=(id,value)=>byId(id).textContent=value;
const number=n=>n.toLocaleString('en-US');
const percent=x=>(100*x).toFixed(2)+'%';
let model='rf',wrong=123, redraw=()=>{};
function renderResults(){
 const k=+byId('cutoff').value;
 const threshold=(.2+.15*k).toFixed(2);
 const [tn,fp,fn,tp]=counts[model][k];
 const precision=tp/(tp+fp), recall=tp/(tp+fn);
 wrong=fp+fn;
 for(const [id,n] of Object.entries({tn,fp,fn,tp,correct:tn+tp,errors:wrong}))write(id,number(n));
 write('cut',threshold); byId('cutoff').setAttribute('aria-valuetext',threshold);
 write('acc',percent((tn+tp)/2196)+' ACCURACY');
 write('prec',percent(precision));write('rec',percent(recall));write('f1',(2*tp/(2*tp+fp+fn)).toFixed(3));
 write('view-model','/ '+model.toUpperCase()+' · '+threshold);
 const name=model==='rf'?'Random Forest':'Logistic Regression';
 const change=fn-63, alarms=fp-60;
 const compare=(n,item)=>n===0?'the same number of '+item:Math.abs(n)+(n<0?' fewer ':' more ')+item;
 write('interpret',name+' sends '+number(tp+fp)+' records for review. '+(wrong===123&&model==='rf'?'It catches 930 of 993 phishing records and flags 60 legitimate ones.':'Compared with the forest at 0.50, that means '+compare(change,'misses')+' and '+compare(alarms,'false alarms')+'.'));
 document.querySelectorAll('[data-model]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.model===model)));
 byId('orb').setAttribute('aria-label',name+' at '+threshold+'. '+number(tn+tp)+' correct classifications and '+wrong+' errors. Positions are illustrative.');
 redraw();
}
document.querySelectorAll('[data-model]').forEach(b=>b.onclick=()=>{model=b.dataset.model;renderResults()});
byId('cutoff').oninput=renderResults;
byId('reset').onclick=()=>{model='rf';byId('cutoff').value='2';renderResults()};
renderResults();
const items=[...document.querySelectorAll('#course-list details')];
let kind='all';
function filterWork(){
 const q=byId('search').value.trim().toLowerCase().split(/\s+/);
 let n=0;
 items.forEach(d=>{
  const text=(d.dataset.kind+' '+Number(d.dataset.number)+' '+d.textContent).toLowerCase();
  d.hidden=(kind!=='all'&&kind!==d.dataset.kind)||!q.every(s=>text.includes(s));
  if(!d.hidden)n++;
 });
 write('matches',n?(n===1?'1 entry':n+' entries')+' · Select a title to see the work.':'No matches. Try “network” or “phishing”, or choose All work.');
}
byId('search').oninput=filterWork;
document.querySelectorAll('[data-kind]:is(button)').forEach(b=>b.onclick=()=>{
 kind=b.dataset.kind;
 document.querySelectorAll('button[data-kind]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
 filterWork();
});
filterWork();
const navLinks=[...document.querySelectorAll('#navigation a[href^="#"]')];
function flagSection(){
 let current=navLinks.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<160).pop()||navLinks[0];
 if(document.documentElement.scrollHeight-window.innerHeight-window.scrollY<4)current=navLinks.at(-1);
 navLinks.forEach(a=>{if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
window.addEventListener('scroll',flagSection,{passive:true});flagSection();
byId('navigation').addEventListener('click',()=>{byId('navigation').classList.remove('open');document.querySelector('.mobile-toggle').setAttribute('aria-expanded','false')});
function showHash(){
 const el=document.getElementById(location.hash.slice(1));
 if(el?.tagName==='DETAILS'){document.querySelector('button[data-kind=all]').click();byId('search').value='';filterWork();el.open=true;el.scrollIntoView()}
}
window.addEventListener('hashchange',showHash);if(location.hash)showHash();
document.querySelectorAll('[data-ask]').forEach(b=>b.onclick=()=>{if(!byId('chat-launcher'))return;if(byId('chat-window').hidden)byId('chat-launcher').click();byId('chat-input').value=b.dataset.ask;byId('chat-form').requestSubmit()});
const sample=byId('literal');
if(sample){sample.oninput=()=>write('literal-output',sample.value||'…');sample.oninput()}

// Fibonacci sphere of outcome counts. Stable decorative spatial placement.
// Drag horizontally to inspect. Rendering suspends off screen or on pause.
function chart(){
 const canvas=byId('orb'), c=canvas.getContext('2d'); if(!c)return;
 let w,h,R,angle=.12,old=0,raf=0,visible=true,drag=null;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let play=!reduced.matches;
 const PI=Math.PI,tau=PI*2,sin=Math.sin,cos=Math.cos;
 let seed=3498;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const N=2196;
 const dots=Array.from({length:N},(_,i)=>{
  const y=(i+.5)*2/N-1,d=Math.sqrt(1-y*y),a=i*2.39996323;
  return {x:d*cos(a),y,z:d*sin(a),order:(i*887)%N,sz:.7+rand()*.85};
 });
 const stars=Array.from({length:350},()=>[rand()-.5,rand()-.5,rand()*1.3]);
 const routes=Array.from({length:13},(_,i)=>{
  const a=dots[(i*179+35)%N],b=dots[(i*373+571)%N];
  return Array.from({length:54},(_,k)=>{
   const t=k/53,x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t,z=a.z+(b.z-a.z)*t;
   const s=(1+(.09+.04*(i%4))*sin(t*PI))/Math.hypot(x,y,z);
   return [x*s,y*s,z*s];
  });
 });
 function halo(radius,color){
  const g=c.createRadialGradient(0,0,0,0,0,radius);
  g.addColorStop(0,color);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(-radius,-radius,radius*2,radius*2);
 }
 function paint(){
  if(!R)return;
  c.clearRect(0,0,w,h);c.save();c.translate(w*.5,h*.48);
  c.fillStyle='#8de4ec77';
  for(const [x,y,s] of stars)c.fillRect(x*w*.93,y*h*.94,s,s);
  halo(R*1.53,'#12d8d557');
  const g=c.createRadialGradient(-R*.28,-R*.27,0,0,0,R);
  g.addColorStop(0,'#123740');g.addColorStop(.48,'#071f2e');g.addColorStop(.83,'#07202d');g.addColorStop(.98,'#0a424a');g.addColorStop(1,'#248b87');
  c.fillStyle=g;c.beginPath();c.arc(0,0,R,0,tau);c.fill();
  const ca=cos(angle),sa=sin(angle),cb=cos(.32),sb=sin(.32);
  function project(x,y,z){
   const a=x*ca-z*sa,b=x*sa+z*ca,v=y*cb-b*sb;
   return [(a*.92+v*.392)*R,(v*.92-a*.392)*R,y*sb+b*cb];
  }
  function point(x,y,r,color){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()}
  function spark(x,y,r,color){c.save();c.translate(x,y);halo(r*5,color);point(0,0,r,color);point(0,0,r*.55,'#efffff');c.restore()}
  function circleLine(rx,ry,spin,col,dash=[]){
   c.beginPath();c.setLineDash(dash);c.ellipse(0,0,R*rx,R*ry,spin,0,tau);c.strokeStyle=col;c.stroke();c.setLineDash([]);
  }
  c.lineWidth=.7;circleLine(1.06,1.06,0,'#54e0db55',[1,5]);
  circleLine(1.16,1.16,0,'#4a9caa40');
  for(let i=0;i<120;i++){
   const a=i*tau/120; const r=i%10?1.155:1.13;
   c.beginPath();c.moveTo(R*r*cos(a),R*r*sin(a));c.lineTo(R*1.17*cos(a),R*1.17*sin(a));c.strokeStyle=i%10?'#65adb261':'#84ffebcd';c.stroke();
  }
  for(let j=0;j<25;j++){
   c.beginPath();
   for(let k=0;k<=100;k++){
    const t=k/100*tau,a=(j-18)*.215,v=j*PI/18;
    const [x,y,z]=j<18?project(cos(v)*cos(t),sin(t),sin(v)*cos(t)):project(Math.sqrt(1-a*a)*cos(t),a,Math.sqrt(1-a*a)*sin(t));
    if(z<0)c.moveTo(x,y);else c.lineTo(x,y);
   }
   c.strokeStyle='#59e1e825';c.stroke();
  }
  for(const d of dots){
   const [x,y,z]=project(d.x,d.y,d.z);
   const bad=d.order<wrong;
   c.globalAlpha=z<0?.14:.54+.43*z;
   const r=Math.max(.6,R/137)*d.sz*(z<0?.57:.83+z*.27);
   point(x,y,r,bad?'#ff866c':d.order%4?'#59f3d7':'#6fbde9');
   if(z>0&&bad){c.globalAlpha=.13;point(x,y,r*2.55,'#ff7951')}
  }
  c.globalAlpha=1;
  for(const [i,route] of routes.entries()){
   const p=route.map(a=>project(...a));const col=i%4?'#5deedb':'#ff896a';
   c.beginPath();for(const [x,y,z] of p){if(z<0&&Math.hypot(x,y)<R)c.moveTo(x,y);else c.lineTo(x,y)}
   c.strokeStyle=col+'88';c.lineWidth=.85;c.stroke();
   for(const k of [0,Math.floor((angle*56+i*13+53000)%53)]){
    const [x,y,z]=p[k];if(z>=0||Math.hypot(x,y)>R)spark(x,y,k?1.85:3.1,col);
   }
  }
  for(const [i,rot] of [-.39,.48].entries()){
   const rx=i?1.23:1.37,ry=i?.67:.51;
   circleLine(rx,ry,rot,i?'#75adf080':'#6affdcab',i?[3,5]:[]);
   let t=angle*1.7+i*3.6-.6; const x=R*rx*cos(t),y=R*ry*sin(t);
   spark(x*cos(rot)-y*sin(rot),x*sin(rot)+y*cos(rot),3.5,i?'#7cc8fb':'#75ffcd');
  }
  c.restore();
 }
 function frame(t){raf=0;if(!play||!visible||document.hidden)return;if(t-old>=33){if(drag===null)angle+=Math.min(80,t-old)*.000124;old=t;paint()}start()}
 function start(){if(play&&!raf&&visible&&!document.hidden)raf=requestAnimationFrame(frame)}
 function resize(){
  w=canvas.clientWidth;h=canvas.clientHeight;R=Math.min(w*.332,h*.35);
  const d=Math.min(2,devicePixelRatio||1);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);c.setTransform(d,0,0,d,0,0);paint();start();
 }
 function toggle(){
  write('spin',play?'Ⅱ':'▶');byId('spin').title=play?'Pause rotation':'Start rotation';byId('spin').setAttribute('aria-label',byId('spin').title);start();
 }
 byId('spin').onclick=()=>{play=!play;toggle()};
 reduced.addEventListener('change',()=>{play=!reduced.matches;toggle()});
 canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag!==null){angle=(angle+(e.clientX-drag)*.008+tau)%tau;drag=e.clientX;paint()}};
 canvas.onlostpointercapture=()=>drag=null;
 new ResizeObserver(resize).observe(canvas);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;start()}).observe(canvas);
 document.addEventListener('visibilitychange',start);
 redraw=paint;resize();toggle();
}
chart();
