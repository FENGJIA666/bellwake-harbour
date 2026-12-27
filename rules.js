(function(root){
"use strict";
const raw=[
  {"name":"Twin Lights","n":3,"codes":["00+","11+"],"starts":[0,8],"goals":[1,7],"par":2},
  {"name":"Trading Places","n":3,"codes":["00+","11+"],"starts":[1,8],"goals":[5,7],"par":2},
  {"name":"Backwater","n":3,"codes":["00+","10-","11+"],"starts":[0,7],"goals":[5,2],"par":4},
  {"name":"Salt Steps","n":4,"codes":["00+","11-","22+"],"starts":[1,15],"goals":[10,5],"par":5},
  {"name":"The Third Sail","n":4,"codes":["00+","20-","11+","02-","22+"],"starts":[0,3,14],"goals":[7,2,9],"par":5},
  {"name":"Heron Inlet","n":4,"codes":["10-","01+","21-","12+"],"starts":[1,8,11],"goals":[4,7,6],"par":7},
  {"name":"Ebb & Flow","n":3,"codes":["00+","10~","11-","01+"],"starts":[0,2],"goals":[5,3],"par":5},
  {"name":"The Bell Buoy","n":4,"codes":["00-","10+","11~","21+","22-"],"starts":[4,2,15],"goals":[9,11,7],"par":7},
  {"name":"Breakwater","n":4,"codes":["00+","20-","11~","02+","22~"],"starts":[0,3,15],"goals":[13,6,14],"par":8},
  {"name":"Saltglass","n":5,"codes":["00+","11-","20~","31+","22-","13~","33+"],"starts":[0,9,24],"goals":[1,3,8],"par":9},
  {"name":"Lantern Reach","n":5,"codes":["10-","01+","21~","32-","12~","03+","23+"],"starts":[1,10,19],"goals":[5,21,12],"par":10},
  {"name":"The Long Dawn","n":5,"codes":["00+","20-","31~","11~","02+","13-","22+","33~"],"starts":[0,14,23],"goals":[13,10,15],"par":12}
];
const charts=raw.map(({name,n,codes,starts,goals,par})=>{
 const bells=codes.map(code=>{
  const x=Number(code[0]), y=Number(code[1]), k=x+y*n;
  return {x,y,ring:[k,k+1,k+n+1,k+n],flips:code[2]==='~',dir:code[2]==='-'?-1:1};
 });
 return {name,n,bells,starts,goals,par,water:[...new Set(bells.flatMap(b=>b.ring))]};
});
function initial(chart){return {boats:[...chart.starts],mask:0};}
function direction(chart,state,i){return chart.bells[i].dir*((state.mask>>i)&1?-1:1);}
function solved(chart,state){return state.boats.every((p,k)=>chart.goals[k]===p);}
function turn(chart,state,i){
 const bell=chart.bells[i];
 if(!bell||!Number.isInteger(i)||solved(chart,state))return state;
 const dir=direction(chart,state,i);
 let count=0;
 const boats=state.boats.map(p=>{
  const k=bell.ring.indexOf(p);
  if(k===-1)return p;
  count++;
  return bell.ring[(k+dir+4)%4];
 });
 if(!count)return state;
 return {boats,mask:state.mask^(bell.flips?(1<<i):0)};
}
function key(chart,state){
 const slots=chart.n*chart.n;
 return state.boats.reduce((a,b)=>a*slots+b,state.mask);
}
// Breadth-first paths track every reversing bell, including after it leaves view.
function solve(chart,state=initial(chart)){
 if(solved(chart,state))return [];
 const visited=new Set([key(chart,state)]),front=[{state,path:[]}];
 for(let n=0;n<front.length;n++){
  const node=front[n];
  for(let i=0;i<chart.bells.length;i++){
   const next=turn(chart,node.state,i);
   if(next===node.state)continue;
   const id=key(chart,next);if(visited.has(id))continue;
   const path=node.path.concat(i);if(solved(chart,next))return path;
   visited.add(id);front.push({state:next,path});
  }
 }
 return null;
}
const api={charts,initial,turn,solved,direction,key,solve};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
else root.Bellwake=api;
})(globalThis);
