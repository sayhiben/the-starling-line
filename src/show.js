function size(){
  seed=237;
  let ratio=innerWidth/innerHeight;
  W=view.width=sat(R(360*ratio),318,1100);
  H=view.height=sat(R(W/ratio),335,760);
  shore=R(.557*H);track=R(.679*H);
  moonX=R(W*.682);moonY=R(H*.234);mr=R(min(31,W*.062,27+max(0,H-360)*.02));
  fx=R(W*.211+max(8,(560-W)*.121));fy=R(H*.867);
  main.imageSmoothingEnabled=false;glitter=null;
  makeSky();makeValley();makeBridge();makeBank();makeTrain();makeAir();
}
function draw(t){
  heavens(t);ctx.drawImage(valley,0,0);water(t);
  viaduct(t);plume(t);railway(t);constellations(t);
  ctx.drawImage(bank,0,0);drawFox(ctx,fx,fy,t);snowflakes(t);wishes(t)
}

// A dot can be added from anywhere in the sky. The fox sends it up.
const sketch=[];
function wishes(t){
  if(!sketch.length)return;
  let end=sketch[sketch.length-1].time;
  if(t-end>8.5){sketch.length=0;return}
  let a=ease((end+8.5-t)/2.6),last;
  for(let i=0;i<sketch.length;i++){
    const item=sketch[i],age=t-item.time;
    let x=item.x*W,y=item.y*H;
    if(age>=1.18){
      if(last){
        ctx.globalAlpha=.55*a*ease((age-1.18)/.26);
        line(last[0],last[1],x,y,'#fff6b7')
      }
      last=[x,y];
      firefly(x,y,t,i,1,a)
    }else{
      for(let j=10;j>=0;j--){
        let p=(age-j*.023)/1.18;
        if(p<0)continue;
        let u=lerp(fx+14,x,ease(p))+S(PI*p)*22,v=lerp(fy-26,y,1-(1-p)**1.7);
        if(!j)firefly(u,v,t,i,1);
        else{ctx.globalAlpha=1-j/11;dot(u,v,'#ffe899')}
      }
    }
  }
  ctx.globalAlpha=1
}
const el=id=>document.getElementById(id),
  audio=el('sound'),music=el('music'),run=el('run'),wide=el('wide');
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,listen=false;
let now=0,previous=null,frameId,fadeId;
audio.volume=.61;
function showControls(){
  document.body.classList.remove('sleep');
  clearTimeout(fadeId);
  if(playing)fadeId=setTimeout(()=>document.body.classList.add('sleep'),3600)
}
function frame(ms){
  if(!playing||document.hidden)return;
  frameId=requestAnimationFrame(frame);
  if(previous==null)previous=ms;
  if(ms-previous<1000/36)return;
  now+=(ms-previous)/1000;previous=ms;
  draw(now)
}
function updateSound(){
  music.setAttribute('aria-pressed',String(listen));
  music.title=listen?'Mute music (M)':'Play music (M)';
  if(!listen||!playing||document.hidden){audio.pause();return}
  audio.play().catch(err=>{
    if(err.name==='AbortError')return;
    listen=false;music.setAttribute('aria-pressed','false');music.title='Play music (M)'
  })
}
function update(){
  cancelAnimationFrame(frameId);previous=null;
  let label=playing?'Pause':'Play';
  run.setAttribute('aria-label',label);
  run.title=label+' (Space)';
  el('playIcon').setAttribute('d',playing?'M5 4h3v12H5zm7 0h3v12h-3z':'M5 3l12 7-12 7z');
  if(playing&&!document.hidden)frameId=requestAnimationFrame(frame);
  updateSound();showControls()
}
function toggle(){
  playing=!playing;update()
}
function listenIn(){
  listen=!listen;
  if(listen&&!playing){playing=true;update()}else updateSound()
}
function full(){
  if(!document.fullscreenEnabled)return;
  (document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});
}
wide.hidden=!document.fullscreenEnabled;
document.addEventListener('fullscreenchange',()=>{
  let active=!!document.fullscreenElement;
  let label=active?'Exit full screen':'Full screen';
  wide.setAttribute('aria-label',label);wide.title=label+' (F)';
  el('expand').setAttribute('d',active?'M3 7H7V3m6 0v4h4m0 6h-4v4m-6 0v-4H3':'M3 8V3H8m4 0h5v5m0 4v5h-5m-4 0H3v-5')
});
for(let [button,action] of [[run,toggle],[music,listenIn],[wide,full]]){
  button.addEventListener('click',e=>{if(e.detail)button.blur();action();showControls()})
}
view.addEventListener('click',e=>{
  if(!playing||e.clientY>innerHeight*.54)return;
  if(sketch.length&&now-sketch[sketch.length-1].time>6.75)sketch.length=0;
  sketch.push({x:e.clientX/innerWidth,y:e.clientY/innerHeight,time:now});
  if(sketch.length>40)sketch.shift()
});
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
  if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();toggle()}
  else if(e.key.toLowerCase()==='m')listenIn();
  else if(e.key.toLowerCase()==='f')full();
  showControls()
});
addEventListener('pointermove',showControls);
addEventListener('pointerdown',showControls);
document.addEventListener('visibilitychange',update);
let resizing;
addEventListener('resize',()=>{
  clearTimeout(resizing);resizing=setTimeout(()=>{size();draw(now)},100)
});
size();draw(now);update();
