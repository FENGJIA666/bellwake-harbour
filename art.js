/* Bellwake. Every hull, shingle, gull and wave is cut from these paths. */
(function(){
'use strict';
const cream='#ffedc6',ink='#102e3a',gold='#ffbd57',red='#ff6c52',mint='#87e1d3',moon='#80d7fb';
function repeat(n,f){return Array.from({length:n},(_,i)=>f(i)).join('')}
function rng(seed){return ()=>((seed=seed*16807%2147483647)/2147483647)}
function svg(view,content,more=''){return '<svg viewBox="'+view+'" xmlns="http://www.w3.org/2000/svg" '+more+'>'+content+'</svg>'}
function group(t,s,m=''){return '<g transform="'+t+'" '+m+'>'+s+'</g>'}
function path(d,fill='none',stroke='none',w=1,m=''){return '<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" '+m+'/>'}
function circle(x,y,r,f,s='none',w=1,m=''){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" '+m+'/>'}
function rect(x,y,w,h,c,r=0,m=''){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" '+m+'/>'}
function tr(x,y,s=1,r=0){return 'translate('+x+' '+y+') rotate('+r+') scale('+s+')'}
function grad(id,colors,rad=false){
 const tag=rad?'radialGradient':'linearGradient',a=rad?'':' x2="0" y2="1"';
 return '<'+tag+' id="'+id+'"'+a+'>'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</'+tag+'>'
}
function beam(x,y,s){
 return group(tr(x,y,s),path('M0 -5L920 -107L920 113L0 5Z','url(#beam)', 'none',1,'class="beam"')+
 path('M-7 6L-595 61L-594 -81L-7 -6Z','#ffe1a51d'))
}
function house(x,y,s,r,c,style=0){
 const roof=['#bb4538','#28646a','#7c3541'][style%3],st=ink;
 return group(tr(x,y,s,r),path('M-22 -4L-21 -49L0 -74L22 -50L22 -5L-22 3Z',c,st,2.4)+
 path('M22 -50L55 -43L54 -9L22 -5Z','#264c51',st,2)+
 path('M-6 -70L-7 -87L3 -87L3 -68Z','#ae5b44',st,2)+
 path('M-30 -46L-2 -80L39 -77L64 -41L22 -46L0 -72L-25 -43Z',roof,st,3)+
 path('M-30 -46L-2 -80L38 -77M-2 -80L23 -47','none','#ffd091',2)+
 repeat(3,i=>path('M'+(7+i*6)+' '+(-70+i*8)+'l34 2','none','#efa774',.8))+
 rect(-6,-51,11,10,'#ffe59b',1)+rect(-14,-34,9,12,'#ffe18a',1)+rect(3,-32,12,26,ink,2)+
 repeat(2,i=>rect(28+11*i,-32+i,5,9,i?'#ffc064':'#ffe498',1)))
}
function pine(x,y,s,color){
 return group(tr(x,y,s),path('M0 0L-3 -19L-24 -12L-11 -40L-22 -34L-7 -67L-15 -64L0 -100L12 -64L7 -67L24 -31L14 -36L25 -15L3 -20L3 -1Z',color)+path('M-1 -90L-1 -7M-1 -56L-13 -39M-1 -44L7 -38M-1 -33L-12 -24','none','#f3b458',1.6))
}
function tower(x,y,s){
 return group(tr(x,y,s),
 path('M-44 0L-21 -218L21 -218L46 0Z','#ffe2af',ink,4)+
 path('M-23 -192L24 -212L28 -165L-29 -137ZM-31 -92L33 -124L38 -72L-38 -34Z','#d95142')+
 path('M-44 0L-21 -218L-4 -215L-11 -2Z','#512d3e50')+
 path('M14 -217L21 -217L45 -1L34 -1Z','#fffbce88')+
 repeat(3,i=>rect(-3,-180+i*65,9,21,ink,4))+
 path('M-41 -224L42 -224L27 -208L-28 -208Z',ink)+path('M-37 -228L37 -228','none',gold,5)+
 rect(-24,-275,48,47,ink,5)+rect(-19,-271,38,38,'#ffad49',2)+
 path('M-34 -274Q-22 -296 0 -300Q22 -296 34 -274Z','#ce4938',ink,4)+
 path('M0 -302L0 -329','none',ink,5)+circle(0,-307,5,gold,ink,2)+
 path('M0 -327Q22 -341 44 -326L29 -318L40 -311Q25 -319 0 -310Z','#ff6b4e',ink,2)+
 path('M-42 -226V-253H42V-226M-13 -274V-232M13 -274V-232','none',ink,3)+
 circle(0,-251,92,'url(#lamp)')+circle(0,-251,10,'#fffbc0')+
 path('M0 -285L3 -254L33 -251L3 -248L0 -223L-3 -248L-37 -251L-3 -254Z','#ffffdf'))
}
function seaScene(){
 const r=rng(9021);
 let c='<defs>'+grad('night',['#0b2539','#153c55','#226074','#ffb16d','#ce5545'])+grad('horizon',['#1c6c78','#123e4a','#092530'])+grad('lamp',['#ffde6bde','#ffae3f50','#fe884600'],true)+
 '<linearGradient id="beam"><stop stop-color="#fff6a6" stop-opacity=".46"/><stop offset="1" stop-color="#ffba4a" stop-opacity="0"/></linearGradient></defs>';
 c+=rect(-420,-210,2500,1200,'url(#night)');
 c+=repeat(139,i=>{let x=r()*2170-300,y=r()*545-15;return i%13?circle(x,y,.55+r()*1.35,'#fff2c4','none',0,'opacity="'+(.16+.69*r())+'"'):group(tr(x,y,.4+.4*r()),path('M0 -12L2 -2L8 0L2 2L0 12L-2 2L-8 0L-2 -2Z','#ffcd81'))});
 c+=circle(507,587,227,'url(#lamp)')+circle(507,587,97,'#ffdf99')+circle(507,587,105,'none','#ffc6637a',1.4)+
 repeat(14,i=>group('translate(507 587) rotate('+(-83+i*12)+')',path('M0 -113v-'+(i%2?15:60),'none','#f8c48480',1.5)));
 for(let j=0;j<18;j++){
  const x=-350+r()*2300,y=355+r()*297,z=.3+r()*1.7,w=.48+.37*r();
  c+=group(tr(x,y,z),path('M-87 2Q-38 -3 -33 -7Q-18 -15 -15 -12Q4 -32 18 -19Q22 -16 29 -15Q36 -14 40 -8L126 -4L90 -2L105 1L28 3Z',j%3?'#fff1b035':'#ffb28452')+
  path('M-47 6h102m5 -1h20','none','#f5cd8744',1.4),'opacity="'+w+'"')
 }
 for(let j=0;j<3;j++){
  let d='M-410 805';for(let i=0;i<=74;i++){const x=-400+i*35;d+='L'+x+' '+(590+57*j+81*Math.sin(i*.33+j*1.3)+r()*39)}
  c+=path(d+'V995H-410Z',['#446474','#245367','#143e50'][j],'#f8b88275',1.4)
 }
 c+=rect(-420,742,2500,580,'url(#horizon)');
 c+=repeat(149,i=>{const y=743+r()*280,x=r()*2100-250;return path('M'+x+' '+y+'l'+(8+r()*59)+' -2','none',Math.abs(x-492)<90+r()*68?'#ffde87aa':'#8cdcd547',1+r()*2)});
 c+=repeat(39,()=>path('M'+(446+r()*100)+' '+(743+r()*191)+'l'+(5+r()*50)+' -1','none','#ffde98a8',1+r()*4));
 c+=repeat(18,i=>pine(922+42*i,746,.5+r()*.75,'#143641'));
 c+=repeat(12,i=>house(1290+i*47,756,1+r()*.68,r()*.055,['#eea563','#ffcd91','#b75c42'][i%3],i));
 c+=group(tr(476,523,1.15),repeat(5,i=>group(tr((i-2)*41+(.5-r())*31,-r()*46,.72+r()*.62,-14+r()*30),path('M-13 -3Q-4 -5 0 2Q4 -6 14 -6Q4 -3 0 5Q-4 -2 -13 -3Z',ink))),'class="gulls"');
 c+=beam(234,580,1.22)+tower(234,877,1.18);
 c+=repeat(8,i=>pine(i*34-28,841+(i%3)*29,1+r()*1.2,'#102b36'));
 c+=repeat(5,i=>house(35+i*64,855+(i%2)*25,.84+r()*.5,-5+r()*10,['#fbc384','#ef885c','#d7694c'][i%3],i));
 c+=path('M-410 763L-1 781L51 810L114 803L167 836L265 831L322 869L361 861L435 924L471 949L510 953L564 988L645 1028H-410Z','#0c2a35');
 c+=repeat(66,i=>{const x=r()*670-120,y=832+Math.max(0,x-200)*.34+r()*140;
 return group(tr(x,y,.28+r()*.53,-35+r()*55),path('M0 40Q-43 7 -33 -26Q-2 -16 1 14Q-5 -31 13 -56Q32 -5 8 19Q31 -12 48 -17Q41 19 0 40Z',i%4?'#164654':'#23676a',ink,2)+path('M0 37L11 -27M4 21L27 1','none','#b7b8798c',2))});
 c+=path('M-400 -200H2200V1370H-400Z','#0822340e');
 return svg('-80 0 1760 1000',c,'preserveAspectRatio="xMidYMid slice" class="landscape"')
}
function icon(name){
 const d={
  map:'M2 5L9 2L15 5L22 2V19L15 22L9 19L2 22ZM9 2V19M15 5V22',
  help:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12ZM9 9A3 3 0 1 1 13 12Q12 12 12 14M12 17h.1',
  sound:'M3 9H7L12 4V20L7 15H3ZM15 8Q19 12 15 16M18 4Q25 12 18 20',
  mute:'M3 9H7L12 4V20L7 15H3ZM16 9L22 15M16 15L22 9',
  undo:'M9 4L3 10L9 16M4 10H14A6 6 0 1 1 14 22H12',
  reset:'M3 4V10H9M3 10A9 9 0 1 1 3 16',
  hint:'M9 18V16C9 13 5 13 5 9A7 7 0 1 1 19 9C19 13 15 13 15 16V18ZM10 22H14M12 18V12M9 9L12 12L15 9',
  star:'M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8Z',
  close:'M5 5L19 19M5 19L19 5',next:'M3 12H21M13 4L21 12L13 20'
 };
 return svg('0 0 24 24',path(d[name],name==='star'?'currentColor':'none','currentColor',2),'aria-hidden="true"')
}
const colors=[red,moon,'#ffce61'];
function symbol(k,c){
 if(k===0)return circle(0,0,8.8,c)+repeat(8,i=>group('rotate('+(i*45)+')',path('M0 -19L3 -11H-3Z',c)));
 if(k===1)return path('M5 -17A18 18 0 1 0 17 7Q6 11 0 2Q-5 -7 5 -17Z',c)+path('M12 -16L14 -11L19 -9L14 -7L12 -2L10 -7L5 -9L10 -11Z',c);
 return path('M0 -19L5 -6L19 -6L8 3L12 17L0 10L-13 17L-8 3L-19 -6L-5 -6Z',c)
}
function sail(k){
 const c=colors[k],dark=['#962f27','#25669a','#ad6528'][k],crest=k===0?'#fff0b1':ink;
 return '<g class="bob b'+k+'">'+
 path('M-42 28Q-29 25 -7 26Q29 25 44 30Q48 33 22 36Q-16 42 -43 33Z','#061c2fab')+
 path('M-48 32L-19 31M-29 36L25 36M-18 40H18M20 32H48','none','#bcfdf6',1.65)+
 path('M-6 -41V24','none',ink,4)+path('M-6 -41V24','none','#fff3c6',1.7)+
 path('M-7 -42L-31 -38L-23 -34L-28 -31L-7 -33Z',c,ink,1.8)+
 path('M-9 -30L-37 14L-10 12Z','#ffde9f',ink,2)+
 path('M-8 -30Q-23 -3 -29 13L-34 12Z','#fbf3d6')+
 path('M-4 -38Q29 -19 35 9Q15 5 -6 14Q0 -12 -4 -38Z',c,ink,2.4)+
 path('M-4 -38Q5 -7 -6 14Q18 5 35 9L34 6Q26 3 1 7Q6 -15 -4 -38Z',dark)+
 path('M-1 -35Q24 -18 31 5','none',cream,1.7)+
 group(tr(10,-7,.65),symbol(k,crest))+
 path('M-39 15L21 14L43 9Q39 20 27 29L-27 31L-35 25Z','#883f28',ink,2.8)+
 path('M-37 17L20 16L41 11L37 16L18 21L-34 22Z',cream)+
 path('M-33 23L15 21L35 17L29 24L-29 28Z',dark)+
 path('M-24 26L19 24','none','#ffdc88',1)+
 repeat(3,i=>circle(-19+14*i,22,2.9,ink,cream,1.1))+
 circle(34,9,4.2,'#ffcf60',ink,1.2)+circle(34,9,2.5,'#fffbd9')+
 '</g>'
}
function dock(k){
 const c=colors[k];
 return circle(0,0,41,c,'none',0,'opacity=".095"')+
 circle(0,0,36,'none',c,2.4,'stroke-dasharray="4 3"')+
 path('M-32 18A36 36 0 0 0 32 18','none','#071e2b',9)+path('M-32 18A36 36 0 0 0 32 18','none',c,5.5)+
 group('scale(1.25)',symbol(k,c))+
 [-1,1].map(dir=>group(tr(dir*32,18),rect(-3,-11,6,14,'#7d4532')+circle(0,-11,4.4,c,ink,1.3)+circle(0,-12,1.8,cream))).join('')
}
function island(seed){
 const r=rng(210+seed);
 let s=path('M-46 25L-32 -8L-15 -26L9 -36L28 -17L37 -1L46 24L15 36L-28 34Z','#142f39')+
 path('M-49 23L-27 32L-13 30L10 36L48 21L32 35L8 40L-33 37Z','#5eafa885')+
 path('M-41 19L-31 3L-8 -2L20 -7L38 10L43 21L18 31L-32 29Z','#976b4e',ink,1.8)+
 path('M-40 17L-33 6L-6 0L13 -6L35 5L41 18L23 23L-22 22Z','#e3a85b',ink,1.5);
 s+=repeat(4,i=>pine(-29+i*16,13,.3+r()*.26,i%2?'#155b59':'#14424a'));
 if(seed%3!==0)s+=house(-4,19,.57,-2,seed%2?'#ffe0a1':'#ec9051',seed);
 else s+=tower(1,17,.19);
 s+=repeat(8,i=>circle(r()*60-30,r()*7+21,.7+r()*2,i%2?'#956054':'#4d4944'));
 return s
}
function point(ch,p){const d=560/ch.n;return [20+(p%ch.n+.5)*d,20+((p/ch.n|0)+.5)*d]}
function centre(ch,i){const b=ch.bells[i],d=560/ch.n;return [20+(b.x+1)*d,20+(b.y+1)*d]}
function board(ch){
 let r=rng(47),d=560/ch.n;
 const base='#062736';
 let out='<defs>'+grad('chartSea',['#226778','#145063','#103c50'])+grad('edge',['#d48548','#f6c87d','#eaa65c'])+'</defs>';
 out+=rect(8,13,584,582,'#09202c',24)+rect(8,6,584,584,'url(#edge)',24)+rect(11,8,578,578,ink,21)+rect(16,14,568,566,'url(#chartSea)',16);
 out+=repeat(4,i=>group('rotate('+(90*i)+' 300 297)',repeat(57,j=>path('M'+(44+9.14*j)+' 8v'+(j%5?3:5),'none','#f8cf86',1.5))+path('M13 45V24L25 11H46L17 26Z','#fec871')+circle(24,22,4,ink,'#ffdf90',1.7)));
 out+=repeat(260,i=>{let x=24+r()*518,y=29+r()*534;return path('M'+x+' '+y+'q5 4 10 0q5 4 10 0q5 4 10 0','none',i%3?'#82e0d927':'#72cec125',.7+1.8*r())});
 for(let i=0;i<ch.n*ch.n;i++){
  let [x,y]=point(ch,i),k=ch.goals.indexOf(i);
  if(!ch.water.includes(i))out+=group(tr(x,y,d*.0099),island(i+31));
  else{
   let tile=rect(-47,-47,94,94,(i%ch.n+(i/ch.n|0))%2?'#a8e5ce0d':'#041d2910',14,'stroke="#a5dfd03c" stroke-width="1"');
   if(k!==-1)tile+=dock(k);
   else tile+=path('M-7 0Q-4 3 0 0Q4 3 7 0M-4 4Q-2 6 1 4','none','#cbffe278',1.4);
   out+=group(tr(x,y,d/100),tile);
  }
 }
 return svg('0 0 600 600',out)
}
function chime(index,dir,flip){
 const base=flip?'#79efcd':gold,low=flip?'#22797a':'#b35927';
 const body=path('M-15 10Q-11 4 -11 -4Q-11 -13 0 -15Q11 -13 11 -4Q11 4 15 10Z',base,ink,2)+
 path('M0 -15Q6 -14 6 -4Q6 5 12 10L14 10Q10 -1 10 -6Q10 -13 0 -15Z',low)+
 path('M-7 4Q-9 -6 -5 -9','none','#ffffd1',2.6)+rect(-16,8,32,5,base,2)+circle(0,-16,3.8,base,ink,1.7)+circle(0,15,3,base);
 const arc=path('M-18 12A22 22 0 1 1 22 4','none',cream,3.6)+path('M19 18L14 1L30 4Z',cream,ink,.7);
 let plate=circle(0,3,31,'#061926a6')+circle(0,0,30,'#103241',cream,1.8)+circle(0,0,27,'#071f31',low,1.8);
 if(flip)plate+=path('M-32 0L-26 -6L-26 6ZM32 0L26 -6L26 6Z',mint,ink,1);
 return svg('-34 -34 68 68',plate+group('scale('+dir+' 1)',arc,'class="turnmark"')+
 group('translate(-.4 -1) scale(.75)',body,'class="metal"')+
 group(tr(0,24),circle(0,0,8.25,base,ink,1.6)+'<text x="0" y="4.2" text-anchor="middle" fill="'+ink+'" font-size="12" font-weight="900">'+(index+1)+'</text>'))
}
function voyage(ch,state,i){
 const dir=Bellwake.direction(ch,state,i), b=ch.bells[i],d=560/ch.n;
 const [x,y]=centre(ch,i);
 let out=rect(x-d*.96,y-d*.96,d*1.92,d*1.92,'#ffdd9513',d*.16,'stroke="#ffe4a1" stroke-width="3" stroke-dasharray="7 6"');
 for(let k=0;k<state.boats.length;k++){
  let p=state.boats[k],a=b.ring.indexOf(p);
  if(a<0)continue;
  const [u,v]=point(ch,p),angle=Math.atan2(v-y,u-x),rad=d*.7071;
  const curve=(t)=>[x+rad*Math.cos(angle+t*dir*Math.PI*.5),y+rad*Math.sin(angle+t*dir*Math.PI*.5)];
  const from=curve(.2),to=curve(.86),color=colors[k];
  let trail='M'+from+'A'+rad+' '+rad+' 0 0 '+(dir===1?1:0)+' '+to;
  out+=path(trail,'none',ink,10)+path(trail,'none',cream,5,'stroke-dasharray="8 4"')+
   group(tr(...to,1.14,(angle+dir*1.86*Math.PI*.5)*180/Math.PI),path('M11 0L-9 -10L-5 0L-9 10Z',cream,ink,1.8));
 }
 return out
}
function grain(){
 let cv=document.createElement('canvas');cv.width=cv.height=104;
 const ctx=cv.getContext('2d'),pixels=ctx.createImageData(104,104),r=rng(1114);
 for(let k=0;k<pixels.data.length;k+=4){
  const v=r()<.47?14:248;pixels.data.set([v,v,v,r()*26],k)
 }
 ctx.putImageData(pixels,0,0);document.body.style.setProperty('--grain','url('+cv.toDataURL()+')')
}
window.Art={tr,group,svg,icon,sail,dock,chime,board,point,centre,voyage,seaScene,grain,colors,symbol};
})();
