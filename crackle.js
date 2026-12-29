/* Kirby crackle: clusters of ink dots with bright energy at their edges. One canvas over the whole page. */
const Crackle=(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=document.createElement('canvas'),c=cv.getContext('2d');
cv.id='crackle';cv.setAttribute('aria-hidden','true');let dpr=1,W=0,H=0,P=[],raf=0,D=null,last=0;
const HOT=['#ff3d8f','#4de6cf','#ffb347','#7a5cff'],R=(a,b)=>a+Math.random()*(b-a);
function size(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr}
addEventListener('resize',size);document.addEventListener('DOMContentLoaded',()=>{document.body.append(cv);size()});
const dot=(x,y,r)=>{c.moveTo(x+r,y);c.arc(x,y,r,0,6.283)};
const ease=t=>1-Math.pow(1-t,3);
function frame(t){raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
 /* small dots: energy first, then ink on top, so that a cluster reads as one shape */
 P=P.filter(p=>(p.t+=dt)<p.l);const live=P.filter(p=>p.t>0);
 for(const p of live){const k=p.t/p.l;p.r=p.m*(k<.3?ease(k/.3):1-Math.pow((k-.3)/.7,2));p.x+=p.vx*dt;p.y+=p.vy*dt}
 for(const h of HOT){c.fillStyle=h;c.beginPath();for(const p of live)if(p.c==h)dot(p.x,p.y,p.r+1.8);c.fill()}
 c.fillStyle='#141634';c.beginPath();for(const p of live)if(p.r>.6)dot(p.x,p.y,p.r);c.fill();
 if(D){D.t+=dt;const T=D.t;
  const rad=q=>{const a=D.half?1:Math.max(0,Math.min(1,(T-q.a)/.26)),b=D.half?Math.max(0,Math.min(1,(T-D.at-q.b)/.34)):0;return q.r*ease(a)*(1-b*b)};
  for(const q of D.q)q.n=rad(q);
  for(const h of HOT){c.fillStyle=h;c.beginPath();for(const q of D.q)if(q.c==h&&q.n>.5)dot(q.x,q.y,q.n+(q.e?q.e*q.n/q.r:4));c.fill()}
  c.fillStyle='#141634';c.beginPath();for(const q of D.q)if(q.n>.5)dot(q.x,q.y,q.n);c.fill();
  if(!D.half&&T>D.full){D.half=1;D.at=T+.05;const s=D.swap;try{s&&s()}catch(e){console.error(e)}}
  else if(D.half&&T>D.at+D.span+.36){const d=D.done;D=null;d()}}
 if(P.length||D)run()}
function run(){if(!raf)raf=requestAnimationFrame(frame)}
function put(x,y,m,l,o={}){P.push({x,y,m,l,t:-(o.d||0),vx:o.vx||0,vy:o.vy||0,r:0,c:HOT[Math.random()*HOT.length|0]})}
/* a soft fringe around a word */
function around(b,n=9){if(calm)return;last=performance.now();for(let i=0;i<n;i++){const a=Math.random()*6.283,x=b.left+b.width/2+Math.cos(a)*(b.width/2+R(3,10)),y=b.top+b.height/2+Math.sin(a)*(b.height/2+R(2,9));put(x,y,R(1.8,5),R(.55,1.1),{d:R(0,.22),vy:R(-9,-2),vx:R(-4,4)});if(Math.random()<.5)put(x+R(-5,5),y+R(-4,4),R(.8,1.8),R(.4,.8),{d:R(.05,.3),vy:-6})}run()}
function burst(x,y,s=1){if(calm)return;last=performance.now();for(let i=0;i<26*s;i++){const a=Math.random()*6.283,v=R(20,150)*s;put(x+Math.cos(a)*6,y+Math.sin(a)*6,R(2,8)*Math.sqrt(s),R(.35,.8),{vx:Math.cos(a)*v,vy:Math.sin(a)*v,d:R(0,.08)})}run()}
/* the page dissolves into dots from where you clicked, and comes back */
function dissolve(x,y,swap){return new Promise(done=>{if(D){swap&&swap();return done()}if(calm||document.hidden){swap&&swap();return done()}
 const g=Math.max(46,Math.sqrt(W*H/420)),q=[],far=Math.hypot(Math.max(x,W-x),Math.max(y,H-y));
 for(let j=-1;j*g*.86<H+g;j++)for(let i=-1;i*g<W+g;i++){const X=i*g+(j%2?g/2:0)+R(-8,8),Y=j*g*.86+R(-8,8),k=Math.hypot(X-x,Y-y)/far;q.push({x:X,y:Y,r:g*.55*R(.86,1.1),e:g*.4,a:k*.34+R(0,.05),b:k*.3+R(0,.1),c:HOT[Math.random()*4|0]});if(Math.random()<.5)q.push({x:X+R(-g,g),y:Y+R(-g,g),r:R(4,13),a:Math.max(0,k*.34-.05),b:k*.3+R(.08,.2),c:HOT[Math.random()*4|0]})}
 D={q,t:0,half:0,full:.68,span:.5,swap,done};last=performance.now();run();
 /* if the tab stops drawing, finish anyway */
 const me=D;setTimeout(()=>{if(D===me){if(!D.half&&swap)swap();D=null;done()}},2600)})}
return{around,burst,dissolve,calm}})();
