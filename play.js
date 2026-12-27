(function(){
'use strict';
const $=id=>document.getElementById(id),A=Art,B=Bellwake,names=['sun','moon','star'];
const short=window.matchMedia('(prefers-reduced-motion: reduce)');
const instructions=[
 'Ring a bell. Four spaces turn 90°.',
 'Pass a sail from one bell to the next in the middle space.',
 'Watch the arrows. Some bells turn the other way.',
 'A boat can leave its dock. Time the last turn.',
 'A third family waits for the star sail.',
 'Look for a turn that carries two boats.',
 'The <b>mint bell</b> changes direction after each ring.',
 'Use the mint bell twice to send a boat back.',
 'Hand a sail to the next bell before the tide turns.',
 'Find the shared space that leads into the inlet.',
 'Try sailing past a dock to clear a path.',
 'Three homes wait on the last stretch of coast.'
];
const greetings=['Two windows glow.','Both crews are home.','The pier is awake.','The tide runs quiet.','Three families reunited.','Lanterns fill the inlet.','Safe on the ebb tide.','The quay is warm again.','The night watch ends.','All sails are in.','A light in every window.','Every window glows.'];
const board=$('atlas'),buttons=$('bells'),modal=$('modal');
let active=0,ch,state,history=[],busy=false,won=false,peek=-1,voice=true,toastTimer,hint=-1,pressed=null;
let saves=Array(B.charts.length).fill(null);
const saveKey='bellwake-harbour-1';
try{
 const old=JSON.parse(localStorage.getItem(saveKey)||'null');
 if(Array.isArray(old?.scores))saves=saves.map((x,i)=>Number.isInteger(old.scores[i])&&old.scores[i]>=B.charts[i].par?old.scores[i]:null);
 voice=old?.sound!==false;
}catch(_){}
function save(){
 try{localStorage.setItem(saveKey,JSON.stringify({scores:saves,sound:voice}))}catch(_){}
}
function notice(msg='',ms=2400){
 clearTimeout(toastTimer);$('notice').textContent=msg;
 if(msg)toastTimer=setTimeout(()=>{$('notice').textContent=''},ms)
}
// Dry wood attack, inharmonic bronze decay, then a short filtered wash. No music.
let audio;
function foley(kind){
 if(!voice)return;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return;
  audio=audio||new AC();if(audio.state==='suspended')audio.resume().catch(()=>{});
  const rate=audio.sampleRate,secs=kind==='ring'?.64:kind==='home'?.78:.21;
  const data=audio.createBuffer(1,Math.ceil(rate*secs),rate),a=data.getChannelData(0);
  let memory=0;
  for(let i=0;i<a.length;i++){
   let t=i/rate,noise=2*Math.random()-1,m=0;
   memory+=.069*(noise-memory);
   if(kind==='ring'){
    m=.108*(Math.sin(t*4026)+.59*Math.sin(t*7701)+.33*Math.sin(t*11507))*Math.exp(-9*t)+
      noise*.12*Math.exp(-117*t)+.27*memory*Math.sin(t*5)**2*Math.exp(-3.2*t)
   }else if(kind==='home')m=.39*memory*Math.exp(-3*t)+.04*noise*Math.exp(-11*t)+.08*Math.sin(961*t)*Math.exp(-35*t);
   else m=(noise*.09+.13*Math.sin(t*1354)+.12*memory)*Math.exp(-43*t);
   a[i]=m*Math.min(1,t*690,(secs-t)*100)
  }
  let node=audio.createBufferSource();node.buffer=data;node.connect(audio.destination);node.start();
 }catch(_){}
}
function sunroom(k,lit){
 const color=A.colors[k],shade=lit?'#ffd273':'#37707c';
 return '<g class="cottage '+(lit?'lit':'')+'">'+
 '<circle cx="45" cy="43" r="54" fill="url(#warm)" opacity="'+(lit?1:0)+'"/>'+
 '<path d="M0 72L11 63L23 65L38 60L62 67L78 63L94 74L75 82H14Z" fill="#092433" stroke="#092433" stroke-width="3"/>'+
 '<path d="M14 65V35L39 11L68 33V67L16 68Z" stroke="#0b2934" stroke-width="3" fill="'+(lit?'#fac07b':'#38727b')+'"/>'+
 '<path d="M62 68V33L77 26V64Z" fill="#0c3946"/>'+
 '<path d="M54 20V5H64V22Z" fill="#cc6d4c" stroke="#102d38" stroke-width="2"/>'+
 '<path d="M5 35L37 4L67 11L87 37L64 37L38 14L9 40Z" stroke="#0c2835" stroke-width="3" fill="'+color+'"/>'+
 '<path d="M10 33L38 6L61 26" stroke="#ffe5af" stroke-width="2" fill="none"/>'+
 A.group(A.tr(38,29,.4),A.symbol(k,lit?'#90442d':color))+
 '<path d="M23 43H49V61H23Z" fill="'+(lit?'#fffcbe':'#092736')+'" stroke="#0b3341" stroke-width="2"/>'+
 '<path d="M36 43V61M23 51H49" stroke="#2f4750" stroke-width="1.5"/>'+
 (lit?'<circle cx="44" cy="54" r="3" fill="#b5583a"/><path d="M39 61Q43 52 49 61Z" fill="#994533"/><path d="M0 44L-8 42M5 51L-2 55M83 43L91 46" stroke="#ffe38c" stroke-width="2.2"/>':'')+
 '<path d="M15 78L61 76M29 82L47 81" stroke="'+shade+'" stroke-width="2.1"/></g>';
}
function shore(){
 const n=state.boats.length,ok=state.boats.map((b,k)=>b===ch.goals[k]);
 $('quay').innerHTML=A.svg('-8 -5 313 100','<defs><radialGradient id="warm"><stop stop-color="#ffe186"/><stop offset="1" stop-color="#ffb037" stop-opacity="0"/></radialGradient></defs>'+
 ok.map((v,k)=>A.group(A.tr((k+(3-n)/2)*102+2,1),sunroom(k,v))).join(''));
 $('quay').ariaLabel=ok.filter(Boolean).length+' of '+n+' windows lit';
 $('world').classList.toggle('home',won);
}
function setSound(){
 $('sound').setAttribute('aria-pressed',String(voice));$('sound').innerHTML=A.icon(voice?'sound':'mute');
}
function sail(k,position,t=0){
 let [x,y]=position;
 return A.group(A.tr(x,y,(560/ch.n)*.009,t),A.sail(k),'data-boat="'+k+'"');
}
function coords(p){return String.fromCharCode(65+p%ch.n)+(1+Math.floor(p/ch.n))}
function render(){
 const d=560/ch.n;
 $('fleet').innerHTML=state.boats.map((p,k)=>sail(k,A.point(ch,p))+(p===ch.goals[k]?A.group(A.tr(...A.point(ch,p),d*.01),'<circle cx="0" cy="38" r="9" fill="#93efc0" stroke="#123946" stroke-width="2"/><path d="M-4 38L-1 41L5 35" stroke="#082f36" stroke-width="3" fill="none"/>'):'')).join('');
 Array.from(buttons.children).forEach((el,i)=>{
  let b=ch.bells[i],dir=B.direction(ch,state,i),where=dir===1?'clockwise':'counterclockwise';
  el.innerHTML=A.chime(i,dir,b.flips);
  el.classList.toggle('prompt',active===0&&history.length===0&&i===0);
  el.classList.toggle('pick',i===hint);
  el.dataset.direction=String(dir);
  el.setAttribute('aria-label','Bell '+(i+1)+', '+where+(b.flips?', reverses after use':'')+'. Berths '+b.ring.map(coords).join(', '));
  el.disabled=won
 });
 $('rings').textContent=history.length;
 $('par').textContent=ch.par;
 $('undo').disabled=!history.length;
 $('reset').disabled=!history.length;
 $('best').textContent=saves[active]?('Best '+saves[active]):'';
 $('stars').innerHTML=B.charts.map((c,k)=>'<i class="'+(k===active?'here':saves[k]?'lit':'')+'"></i>').join('');
 $('stars').ariaLabel=saves.filter(Boolean).length+' of '+B.charts.length+' charts complete';
 board.dataset.state=state.boats.join(',')+'|'+state.mask;
 board.dataset.level=String(active);
 board.dataset.busy=String(busy);
 board.dataset.won=String(won);
 $('readout').textContent=state.boats.map((p,k)=>names[k]+' '+coords(p)+' to '+coords(ch.goals[k])).join('. ')+'. '+history.length+' rings.';
 shore()
}
function clearPeek(){
 if(peek>=0)buttons.children[peek]?.classList.remove('peek');
 peek=-1;$('current').innerHTML='';
}
function preview(i){
 if(busy||won||modal.open||i<0)return;
 if(peek!==i)clearPeek();
 buttons.children[i].classList.add('peek');peek=i;
 $('current').innerHTML=A.voyage(ch,state,i)
}
function wink(x,y,n){
 if(short.matches)return;
 for(let j=0;j<n;j++){
  let spark=document.createElement('span');spark.className='drop';spark.textContent=j%3?'✦':'•';
  spark.style.left=(x/6+(Math.random()-.5)*12)+'%';spark.style.top=(y/6+(Math.random()-.5)*9)+'%';
  spark.style.animationDelay=Math.random()*.24+'s';$('gust').append(spark);setTimeout(()=>spark.remove(),1500);
 }
}
function finished(){
 const n=history.length,all=saves.every(Boolean),last=active===B.charts.length-1;
 $('brief').hidden=true;$('tools').hidden=true;$('finish').hidden=false;
 $('award').textContent=(n===ch.par?'★ On par':'Safe harbour')+' · '+n+(n===1?' ring':' rings');
 $('result').textContent=last?'The last boat is home.':greetings[active];
 $('score').textContent=last?'Every window glows.':n===ch.par?'No shorter route.':('Try for '+ch.par+' rings.');
 $('next').innerHTML=(last?(all?'All charts':'Next open chart'):'Next chart')+A.icon('next');
 $('next').focus({preventScroll:true});
 foley('home')
}
function init(n){
 if(busy)return;
 $('gust').replaceChildren();
 resetHints();active=n;ch=B.charts[active];state=B.initial(ch);history=[];won=false;pressed=null;
 $('finish').hidden=true;$('brief').hidden=false;$('tools').hidden=false;
 $('number').textContent='Chart '+String(n+1).padStart(2,'0')+' / 12';
 $('name').textContent=ch.name;
 $('lesson').innerHTML=instructions[active];
 $('goal').textContent='Match every sail to its dock.';
 $('story').textContent=active===0?'A light waits on shore for every sailor.':'';
 $('paper').innerHTML=A.board(ch);
 buttons.replaceChildren();
 ch.bells.forEach((b,i)=>{
  const el=document.createElement('button'),[x,y]=A.centre(ch,i);
  el.className='bell';el.dataset.i=i;el.style.left=x/6+'%';el.style.top=y/6+'%';
  el.style.width='max('+Math.min(17.7,59/ch.n)+'%, min(44px, '+(88/ch.n)+'%))';
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!pressed&&!busy&&e.movementX+e.movementY!==0)preview(i)});
  el.addEventListener('pointerleave',e=>{if(!pressed&&peek===i)clearPeek()});
  el.addEventListener('pointerdown',e=>{
   if(busy||won||pressed||e.button!==0||!e.isPrimary)return;
   pressed={id:e.pointerId,i};el.setPointerCapture(e.pointerId);preview(i)
  });
  const hit=e=>{const r=el.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};
  el.addEventListener('pointermove',e=>{if(pressed?.id===e.pointerId){if(hit(e)){if(peek!==i)preview(i)}else clearPeek()}else if(!pressed&&e.pointerType==='mouse'&&peek!==i)preview(i)});
  el.addEventListener('pointerup',e=>{
   if(pressed?.id!==e.pointerId)return;
   pressed=null;if(hit(e))ring(i);else clearPeek()
  });
  for(let ev of ['pointercancel','lostpointercapture'])el.addEventListener(ev,e=>{if(pressed?.id===e.pointerId){pressed=null;clearPeek()}});
  el.addEventListener('focus',()=>{if(el.matches(':focus-visible'))preview(i)});
  el.addEventListener('blur',()=>{if(peek===i)clearPeek()});
  el.addEventListener('click',e=>{if(e.detail===0)ring(i)});
  buttons.append(el)
 });
 render()
}
function resetHints(){
 hint=-1;notice();clearPeek();for(let b of buttons.children)b.classList.remove('pick','prompt')
}
function rotate(from,to,i,dir,undo){
 busy=true;board.dataset.busy='true';const centre=A.centre(ch,i),[x,y]=centre;
 const start=performance.now(),dur=short.matches?0:undo?288:415;
 const affected=from.boats.map((p,k)=>p!==to.boats[k]);
 const glyphs=[...$('fleet').querySelectorAll('[data-boat]')];
 const nodes=from.boats.map(p=>A.point(ch,p));
 for(let node of $('fleet').querySelectorAll(':scope > g:not([data-boat])'))node.remove();
 buttons.children[i].classList.add('peek');
 function frame(now){
  const t=dur?Math.max(0,Math.min(1,(now-start)/dur)):1,q=t*t*(3-2*t),ang=dir*q*Math.PI/2;
  for(let k=0;k<affected.length;k++){
   if(!affected[k])continue;
   const dx=nodes[k][0]-x,dy=nodes[k][1]-y;
   glyphs[k].setAttribute('transform',A.tr(x+dx*Math.cos(ang)-dy*Math.sin(ang),y+dx*Math.sin(ang)+dy*Math.cos(ang),560/ch.n*.009,dir*Math.sin(q*Math.PI)*9));
  }
  if(t<1)return requestAnimationFrame(frame);
  if(!undo)to.boats.forEach((p,k)=>{if(affected[k]&&p===ch.goals[k])wink(...A.point(ch,p),10)});
  buttons.children[i].classList.remove('peek');state=to;busy=false;won=B.solved(ch,state);
  if(won){saves[active]=Math.min(saves[active]||Infinity,history.length);save()}
  render();if(won)finished()
 }
 requestAnimationFrame(frame)
}
function ring(i){
 if(busy||won||!ch.bells[i]||modal.open)return;
 resetHints();
 const next=B.turn(ch,state,i);
 if(next===state){notice('No sail beside this bell.');foley('tap');return}
 history.push({old:state,i});foley('ring');rotate(state,next,i,B.direction(ch,state,i),false)
}
function undo(){
 if(!history.length||busy||won)return;
 resetHints();const {old,i}=history.pop();foley('tap');rotate(state,old,i,-B.direction(ch,old,i),true)
}
function showHint(){
 if(won||busy)return;
 resetHints();const route=B.solve(ch,state);
 if(!route?.length)return;
 hint=route[0];preview(hint);buttons.children[hint].classList.add('pick');
 notice('Try bell '+(hint+1)+'. '+route.length+(route.length===1?' ring':' rings')+' to home.',4100)
}
function overlay(which){
 if(busy||modal.open)return;
 resetHints();pressed=null;
 $('dialogTitle').textContent=which==='charts'?'The sea charts':'How to play';
 if(which==='charts'){
  $('inside').innerHTML='<div class="levels">'+B.charts.map((c,k)=>'<button data-level="'+k+'" class="'+(k===active?'on':'')+'" aria-label="Chart '+(k+1)+' '+c.name+'">'+String(k+1).padStart(2,'0')+'<small>'+(saves[k]?(saves[k]===c.par?'★ ':'✓ ')+'Best '+saves[k]:'Par '+c.par)+'</small></button>').join('')+'</div><p>'+saves.filter(Boolean).length+' of 12 home. '+saves.filter((s,i)=>s===B.charts[i].par).length+' on par.</p>';
  for(const b of $('inside').querySelectorAll('button'))b.onclick=()=>{modal.close();init(+b.dataset.level)}
 }else{
  $('inside').innerHTML='<p><b>Ring a bell.</b> The four spaces beside it turn a quarter circle in the arrow’s direction. The docks stay put. Hold to preview and slide off to cancel.</p><p><b>Change bells.</b> A sail in a shared space can ride either current. Mint bells reverse after each ring.</p><p><b>Light the shore.</b> Match the sun, moon and star sails to their docks at the same time. Leaving a dock dims its light. Par is the fewest rings possible.</p><small>1–8 ring · Z undo · R reset · H hint · M charts · S sound · Enter next · Esc close</small>'
 }
 modal.showModal()
}
function advance(){
 if(!won||busy)return;
 if(active<B.charts.length-1)init(active+1);
 else if(saves.every(Boolean))overlay('charts');
 else init(saves.indexOf(null))
}
$('undo').onclick=undo;$('reset').onclick=()=>init(active);$('hint').onclick=showHint;
$('next').onclick=advance;$('again').onclick=()=>init(active);
$('sound').onclick=()=>{voice=!voice;setSound();save();if(voice)foley('tap')};
$('charts').onclick=()=>overlay('charts');$('help').onclick=()=>overlay('help');$('close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target!==modal)return;const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||e.repeat||modal.open||pressed)return;
 let k=e.key.toLowerCase();
 if(/^[1-8]$/.test(k))ring(+k-1);
 else if(k==='m')overlay('charts');
 else if(k==='?')overlay('help');
 else if(k==='s')$('sound').click();
 else if(k==='escape')resetHints();
 else if(k==='enter'&&won&&document.activeElement===$('next'))advance();
 else if(k==='z')undo();
 else if(k==='h')showHint();
 else if(k==='r'&&!busy)init(active);
 else return;
 e.preventDefault()
});
window.addEventListener('blur',()=>{pressed=null;clearPeek()});
$('world').innerHTML=A.seaScene();
for(const icon of document.querySelectorAll('[data-icon]'))icon.innerHTML=A.icon(icon.dataset.icon);
A.grain();setSound();init(0);
})();
