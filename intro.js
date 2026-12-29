/* The invitation: a sealed envelope, the song, the title, and then the curtain goes up on the book. */
const Intro=(()=>{
const au=new Audio();au.preload='auto';au.src='music/theme.mp3';au.loop=true;let on=store.get('music',true),fadeT,done=true,timers=[],raf=0;
const paint=()=>{const b=$('#snd');b.classList.toggle('off',!on||au.paused);b.setAttribute('aria-pressed',String(on&&!au.paused));b.title=on&&!au.paused?'Turn the music off':'Turn the music on'};
let ac,gain,vol=0;const setVol=v=>{vol=v;if(gain)gain.gain.value=v;else try{au.volume=v}catch(e){}};
/* iPhones ignore a player's own volume, so the sound goes through a volume knob of ours */
function knob(){if(ac){ac.resume();return}try{ac=new(window.AudioContext||webkitAudioContext)();gain=ac.createGain();ac.createMediaElementSource(au).connect(gain);gain.connect(ac.destination);au.volume=1;gain.gain.value=vol;ac.resume()}catch(e){gain=null}}
function fade(v,s=1){clearInterval(fadeT);const a=vol,t=performance.now();fadeT=setInterval(()=>{const k=Math.min(1,(performance.now()-t)/(s*1000));setVol(Math.max(0,Math.min(1,a+(v-a)*k)));if(k==1){clearInterval(fadeT);if(!v)au.pause();paint()}},40)}
function play(v){if(!on)return;knob();au.play().then(()=>{fade(v,.6);paint()}).catch(paint)}
function toggle(){if(on&&!au.paused){on=false;fade(0,.4)}else{on=true;play(.35)}store.set('music',on);setTimeout(paint,60)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)au.pause();else if(on&&vol>.02)au.play().catch(()=>0)});
/* a slow field of crackle behind the title */
function sky(cv){const c=cv.getContext('2d'),R=(a,b)=>a+Math.random()*(b-a);let w,h,d,K=[],S=[];const size=()=>{d=Math.min(1.5,devicePixelRatio||1);w=innerWidth;h=innerHeight;cv.width=w*d;cv.height=h*d;S=Array.from({length:110},()=>({x:R(0,w),y:R(0,h),r:R(.4,1.6),s:R(0,6)}));K=[];for(let i=0;i<9;i++){const sm=w<700,X=sm?R(0,w):i%2?R(0,w*.25):R(w*.75,w),Y=sm?(i%2?R(0,h*.13):R(h*.84,h)):R(0,h),col=['#ff3d8f','#4de6cf','#ffb347','#7a5cff'][i%4];for(let j=0;j<22;j++){const a=R(0,6.28),q=Math.pow(Math.random(),.6)*R(60,170)*(sm?.6:1);K.push({x:X+Math.cos(a)*q*1.3,y:Y+Math.sin(a)*q*.7,r:Math.max(2,(sm?17:26)-q*.13)*R(.5,1.1),c:col,s:R(0,6),v:R(4,12)})}}};size();addEventListener('resize',size);
 const f=t=>{if(done)return removeEventListener('resize',size);raf=requestAnimationFrame(f);t/=1000;c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);c.fillStyle='#fffcf3';for(const s of S){c.globalAlpha=.35+.5*Math.abs(Math.sin(t*.8+s.s));c.fillRect(s.x,s.y,s.r,s.r)}c.globalAlpha=1;
  for(const k of K){k.X=k.x+Math.sin(t*.25+k.s)*k.v;k.Y=k.y+Math.cos(t*.2+k.s)*k.v;k.R=k.r*(1+.12*Math.sin(t*1.1+k.s))}
  for(const k of K){c.globalAlpha=.16;c.fillStyle=k.c;c.beginPath();c.arc(k.X,k.Y,k.R*2.1,0,6.283);c.fill()}c.globalAlpha=.9;for(const k of K){c.fillStyle=k.c;c.beginPath();c.arc(k.X,k.Y,k.R+2.4,0,6.283);c.fill()}c.globalAlpha=1;c.fillStyle='#07071f';c.beginPath();for(const k of K){c.moveTo(k.X+k.R,k.Y);c.arc(k.X,k.Y,k.R,0,6.283)}c.fill()};raf=requestAnimationFrame(f)}
const at=(s,f)=>timers.push(setTimeout(f,s*1000));
function start(route){const I=$('#intro');if(route&&route.startsWith('sheet=')||new URLSearchParams(location.search).has('read')){I.remove();document.body.classList.remove('intro');paint();return}
 done=false;if(!Crackle.calm)sky($('#sky'));const seen=store.get('seen',false);if(seen){$('#straight').hidden=false;$('#straight').onclick=()=>{play(.3);end()}}
 $('#seal').onclick=e=>{const b=$('#seal').getBoundingClientRect();store.set('seen',true);play(.85);Crackle.burst(b.left+b.width/2,b.top+b.height/2,2.2);I.classList.add('opening');at(Crackle.calm?.4:2.15,title)};$('#skip').onclick=end;$('#seal').focus({preventScroll:true});paint()}
function title(){const I=$('#intro');I.classList.add('title');if(Crackle.calm){at(1.5,()=>I.classList.add('invite'));at(8,end);return}
 at(4.9,()=>{const b=$('#logo').getBoundingClientRect();I.classList.add('pop');Crackle.burst(b.left+b.width/2,b.top+b.height/2,3);Crackle.burst(b.left+b.width*.2,b.top+b.height*.5,1.4);Crackle.burst(b.left+b.width*.8,b.top+b.height*.5,1.4)});
 at(6.6,()=>I.classList.add('invite'));at(13,end)}
function end(){if(done)return;timers.forEach(clearTimeout);const I=$('#intro');store.set('seen',true);I.classList.add('rise');document.body.classList.remove('intro');fade(on&&!au.paused?.22:0,3);scrollTo(0,scrollY);setTimeout(()=>{done=true;cancelAnimationFrame(raf);I.remove();$('#main').focus({preventScroll:true});paint()},Crackle.calm?200:1700)}
return{start,toggle,duck(v){if(on&&!au.paused)fade(v,1)}}})();
