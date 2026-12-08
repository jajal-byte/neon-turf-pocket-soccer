import {FIELD, MATCH_SECONDS, TEAMS} from './config.js';
export const EVENT_GOAL=1,EVENT_WHISTLE=2,EVENT_KICK=4;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function player(team,role,x,y,n){return {team,role,x,y,vx:0,vy:0,dir:team===0?0:Math.PI,number:n,stamina:1,cool:0,anim:0}}
export function createWorld(random){
 const f=FIELD,players=[];for(let t=0;t<2;t++){players.push(player(t,'gk',t?f.x+f.w-30:f.x+30,320,1));for(let i=0;i<4;i++)players.push(player(t,'field',t?680-i*85:280+i*85,210+(i%2)*220,i+2))}
 const ball={x:480,y:320,vx:0,vy:0,spin:0};const state={players,ball,score:[0,0],time:MATCH_SECONDS,phase:'kickoff',phaseTime:0,scorer:-1,controlled:2,possessor:-1,seed:1,particles:[],crowd:[]};
 for(let i=0;i<150;i++)state.crowd.push({x:random()*960,y:random()*640,c:['#fdc54e','#55d9d2','#ff6585','#d9eeff'][i%4],r:1+random()*2});
 function kickoff(){for(let p of players){p.vx=p.vy=0;if(p.role==='gk'){p.x=p.team?f.x+f.w-30:f.x+30;p.y=320}else{let ix=(p.number-2)%2,iy=Math.floor((p.number-2)/2);p.x=p.team?690-iy*110:270+iy*110;p.y=210+ix*220}p.cool=.35}ball.x=480;ball.y=320;ball.vx=ball.vy=0;state.possessor=-1;state.phase='play';state.phaseTime=0;state.controlled=2}
 function reset(){state.score=[0,0];state.time=MATCH_SECONDS;state.particles.length=0;kickoff()}
 function moveToward(p,x,y,dt,speed=150){let dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy)||1;p.vx=dx/d*speed;p.vy=dy/d*speed;p.x=clamp(p.x+p.vx*dt,f.x+8,f.x+f.w-8);p.y=clamp(p.y+p.vy*dt,f.y+8,f.y+f.h-8);if(d>2)p.dir=Math.atan2(dy,dx);p.anim+=dt*d/16}
 function nearest(team,x,y,role='field'){let best=null,dist=1e9;for(let p of players)if(p.team===team&&p.role===role){let d=Math.hypot(p.x-x,p.y-y);if(d<dist){dist=d;best=p}}return best}
 function pass(p){let mates=players.filter(q=>q.team===p.team&&q!==p&&q.role==='field').sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y));let q=mates.find(q=>(q.team===0?q.x>p.x-20:q.x<p.x+20))||mates[0];if(q){ball.x=p.x;ball.y=p.y;ball.vx=(q.x-p.x)*3.2;ball.vy=(q.y-p.y)*3.2;state.possessor=-1;return true}return false}
 function shoot(p){let goalX=p.team===0?f.x+f.w+10:f.x-10,goalY=320;ball.x=p.x;ball.y=p.y;let dx=goalX-p.x,dy=goalY-p.y,d=Math.hypot(dx,dy);ball.vx=dx/d*430;ball.vy=dy/d*430+(random()-.5)*70;state.possessor=-1}
 function step(dt,input={}){let ev=0;if(state.phase==='play'){state.time=Math.max(0,state.time-dt);if(state.time===0){state.phase='end';ev|=EVENT_WHISTLE;return ev}
  const human=players[state.controlled];if(input.switch){let candidates=players.map((p,i)=>p.team===0&&p.role==='field'?i:-1).filter(i=>i>=0);state.controlled=candidates[(candidates.indexOf(state.controlled)+1)%candidates.length];}
  for(let p of players){p.cool=Math.max(0,p.cool-dt);const enemy=nearest(1-p.team,ball.x,ball.y,'field');if(p.team===0&&p===players[state.controlled]){let m=input.move||{x:0,y:0},speed=input.sprint&&p.stamina>0?245:170;if(input.sprint&&Math.hypot(m.x,m.y))p.stamina=Math.max(0,p.stamina-dt*.24);else p.stamina=Math.min(1,p.stamina+dt*.12);p.vx=m.x*speed;p.vy=m.y*speed;p.x=clamp(p.x+p.vx*dt,f.x+8,f.x+f.w-8);p.y=clamp(p.y+p.vy*dt,f.y+8,f.y+f.h-8);if(m.x||m.y)p.dir=Math.atan2(m.y,m.x);p.anim+=dt*10;
   if(input.pass&&Math.hypot(ball.x-p.x,ball.y-p.y)<38){if(pass(p))ev|=EVENT_KICK}
   if(input.shoot&&Math.hypot(ball.x-p.x,ball.y-p.y)<40){shoot(p);ev|=EVENT_KICK}
  } else if(p.role==='gk'){let gx=p.team?f.x+f.w-24:f.x+24,targetY=clamp(ball.y,f.y+f.h*.25,f.y+f.h*.75);moveToward(p,gx,targetY,dt,115)}else if(p.team===1){if(state.possessor===p.number){let goal=p.team?f.x-10:f.x+f.w+10;if(Math.abs(p.x-goal)<220)shoot(p);else if(random()<.008)pass(p);else moveToward(p,goal,320,dt,115)}else if(state.possessor>=0){let own=players[state.possessor];moveToward(p,own.x+(p.number%2?60:-60),own.y+(p.number%2?70:-70),dt,100)}else moveToward(p,ball.x,ball.y,dt,130)}else {if(state.possessor===p.number)moveToward(p,p.x+100*(p.team? -1:1),p.y,dt,90);else if(Math.hypot(p.x-ball.x,p.y-ball.y)<145)moveToward(p,ball.x,ball.y,dt,120);else moveToward(p,(p.team?f.x+f.w: f.x)+((p.x-(p.team?f.x+f.w:f.x))*.1),p.y,dt,76)} }
  if(state.possessor>=0){let p=players[state.possessor];ball.x=p.x+Math.cos(p.dir)*15;ball.y=p.y+Math.sin(p.dir)*15;ball.vx=p.vx*.65;ball.vy=p.vy*.65}else{ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.vx*=Math.pow(.986,dt*60);ball.vy*=Math.pow(.986,dt*60);ball.spin+=dt*12; if(ball.y<f.y+4||ball.y>f.y+f.h-4)ball.vy*=-.8;
   for(let p of players){let d=Math.hypot(ball.x-p.x,ball.y-p.y);if(d<20&&p.cool<=0){if(p.role==='gk'&&Math.abs(ball.vx)>90){ball.vx=-ball.vx*.7;ball.vy+=(random()-.5)*150;p.cool=.9}else if(state.possessor<0){state.possessor=p.number;p.cool=.3;if(p.team===1&&random()<.25)pass(p)}else if(players[state.possessor].team!==p.team&&p.cool<=0){state.possessor=p.number;p.cool=.9;players[state.possessor].cool=.8} }}
   if(ball.x<f.x-8||ball.x>f.x+f.w+8){let side=ball.x<f.x?1:0;if(ball.y>280&&ball.y<360){state.score[side]++;state.scorer=side;state.phase='goal';state.phaseTime=0;ev|=EVENT_GOAL;for(let i=0;i<90;i++)state.particles.push({x:ball.x,y:ball.y,vx:(random()-.5)*330,vy:(random()-.8)*300,life:1.5,color:['#ffe17a','#24e3c2','#ff5c78','#ffffff'][i%4]});}else{ball.x=clamp(ball.x,f.x+8,f.x+f.w-8);ball.vx=0;state.possessor=-1}}
   if(ball.y<f.y-10||ball.y>f.y+f.h+10){ball.y=clamp(ball.y,f.y+8,f.y+f.h-8);ball.vy=0;state.possessor=-1}
  }
 }else if(state.phase==='goal'){state.phaseTime+=dt;for(let q of state.particles){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=180*dt;q.life-=dt}if(state.phaseTime>2.4)kickoff()}else if(state.phase==='kickoff'){state.phaseTime+=dt;if(state.phaseTime>1)state.phase='play'}
 return ev}
 reset();return {state,reset,step,kickoff};
}
