/* THE STARLING LINE  •  a small nocturne for a steam engine
   Coordinates are physical dots on a low-resolution canvas. All scenery,
   including the clouds, masonry and needles, is drawn here from scratch. */
'use strict';
const view=document.querySelector('canvas'), main=view.getContext('2d',{alpha:false});
const {round:R, floor:F, sin:S, cos:C, PI, abs, min, max, sqrt, pow}=Math, tau=2*PI;
const sat=(x,a=0,b=1)=>min(b,max(x,a)), lerp=(a,b,t)=>a+(b-a)*t;
function ease(t){t=sat(t);return t*t*(3-2*t)}
function mod(a,n){return (a%n+n)%n}
let seed=31;
function rnd(){seed=Math.imul(1664525,seed)+1013904223|0;return (seed>>>0)/4294967296}
function between(a,b){return a+(b-a)*rnd()}
function int(a,b){return F(between(a,b+1))}
function pick(a){return a[F(rnd()*a.length)]}
const ns=Array.from({length:4096},()=>rnd()*2-1);
function noise(x){
  const k=F(x);
  return lerp(ns[k&4095],ns[(k+1)&4095],ease(x-k));
}
function mix(a,b,t){
  t=sat(t);
  return 'rgb('+a.map((v,i)=>R(v+(b[i]-v)*t)).join(',')+')'
}
let W,H,shore,track,moonX,moonY,mr,fx,fy,ctx=main;
function layer(w=W,h=H){
  const c=document.createElement('canvas');
  c.width=w;c.height=h;
  return c
}
function paint(c,fn){
  let save=ctx;ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false;fn();ctx=save;return c
}
function box(x,y,w,h,color){
  if(w<=0||h<=0)return;
  ctx.fillStyle=color;ctx.fillRect(R(x),R(y),R(w),R(h))
}
function dot(x,y,color){ctx.fillStyle=color;ctx.fillRect(R(x),R(y),1,1)}
function line(x,y,u,v,color,w=1){
  x=R(x);y=R(y);u=R(u);v=R(v);
  const dx=abs(u-x), sx=x<u?1:-1,dy=-abs(v-y),sy=y<v?1:-1;
  let err=dx+dy;
  ctx.fillStyle=color;
  while(true){
    ctx.fillRect(x,y,w,w);
    if(x===u&&y===v)break;
    let d=2*err;
    if(d>=dy){err+=dy;x+=sx}
    if(d<=dx){err+=dx;y+=sy}
  }
}
function poly(points,col){
  let lo=H+100,hi=-500;for(let i=1;i<points.length;i+=2){lo=min(points[i],lo);hi=max(points[i],hi)}
  ctx.fillStyle=col;
  for(let y=Math.ceil(lo);y<hi;y++){
    let cuts=[];
    for(let i=0,j=points.length-2;i<points.length;j=i,i+=2){
      let a=points[i+1],b=points[j+1];
      if((a<=y&&b>y)||(b<=y&&a>y))cuts.push(R(lerp(points[i],points[j],(y-a)/(b-a))))
    }
    cuts.sort((a,b)=>a-b);
    for(let i=1;i<cuts.length;i+=2)ctx.fillRect(cuts[i-1],y,cuts[i]-cuts[i-1]+1,1)
  }
}
function oval(x,y,a,b,col){
  x=R(x);y=R(y);a=R(a);b=R(b);ctx.fillStyle=col;
  for(let j=-b;j<=b;j++){
    let w=F((a+.3)*sqrt(1-(j/(b+.24))**2));
    ctx.fillRect(x-w,y+j,w*2+1,1)
  }
}
function grad(y,h,stops){
  const g=ctx.createLinearGradient(0,y,0,y+h);
  stops.forEach(([s,c])=>g.addColorStop(s,c));return g
}
const lamps=new Map();
function halo(x,y,r,col,alpha=1,stretch=1){
  if(alpha<.003)return;
  let c=lamps.get(col);
  if(!c){
    c=layer(128,128);
    let p=c.getContext('2d'),g=p.createRadialGradient(64,64,0,64,64,64);
    for(const [s,k] of [[0,1],[.1,.78],[.27,.45],[.55,.15],[1,0]])g.addColorStop(s,'rgba('+col+','+k+')');
    p.fillStyle=g;p.fillRect(0,0,128,128);
    lamps.set(col,c)
  }
  const a=ctx.globalAlpha,m=ctx.globalCompositeOperation;
  ctx.globalAlpha=a*sat(alpha);ctx.globalCompositeOperation='screen';
  ctx.drawImage(c,R(x-r),R(y-r*stretch),R(r*2),R(r*stretch*2));
  ctx.globalAlpha=a;ctx.globalCompositeOperation=m
}
function strokeStar(x,y,r,col){
  x=R(x);y=R(y);
  box(x-r,y,r*2+1,1,col);box(x,y-r,1,r*2+1,col)
}
let stars=[],sky,moon,clouds,curtain,curtainCtx,polar,glitter,wind;
function makeSky(){
  sky=paint(layer(W,shore),()=>{
    box(0,0,W,shore,grad(0,shore,[[0,'#080f32'],[.24,'#142356'],[.56,'#344786'],[.79,'#8f78a2'],[.94,'#ef9ba2'],[1,'#ffbe9a']]));
    for(let i=0;i<W*shore/4;i++){
      dot(int(0,W),int(0,shore),rnd()<.5?'#f0ddff09':'#1d0f400e')
    }
    stars=[];
    for(let i=0;i<W*shore/192;i++){
      let x=int(0,W),y=int(0,shore*.81),l=rnd()**3*(1-y/shore*.7);
      if((x-moonX)**2+(y-moonY)**2<(mr+6)**2)continue;
      let c=pick(['#aaf5ff','#e3efff','#fff3ce','#e6d2ff','#b8bffb']);
      if(l>.45){stars.push({x,y,c,k:between(0,6),b:between(.4,1.4),l});continue}
      ctx.globalAlpha=.14+l;dot(x,y,c)
    }
    ctx.globalAlpha=1
  });
  curtain=layer(W,shore);curtainCtx=curtain.getContext('2d');polar=curtainCtx.createImageData(W,shore);
  wind=Array.from({length:W},(_,i)=>noise(i*.56)*.08+noise(i*.127)*.16+noise(i*.032)*.23);
  moon=paint(layer(W,shore),()=>{
    halo(moonX,moonY,mr*4.6,'240,149,111',.32);
    halo(moonX,moonY,mr*2.3,'255,185,126',.49);
    halo(moonX,moonY,mr*1.45,'255,218,164',.53);
    oval(moonX,moonY,mr,mr,grad(moonY-mr,mr*2,[[0,'#fffde2'],[.55,'#fff1c6'],[1,'#ffd49b']]));
    for(let i=0;i<52;i++){
      const u=int(-mr,mr),v=int(-mr,mr),l=rnd();
      if(u*u+v*v>(mr-3)**2||v<0&&u>1)continue;
      oval(moonX+u,moonY+v,l*2.35,l*2.7,'#eda47d29')
    }
    for(let i=0;i<22;i++){
      const u=int(-mr,mr),v=int(-mr,mr);
      if(u*u+v*v<(mr-5)**2)box(moonX+u,moonY+v,2,1,'#fffdf142')
    }
  });
  clouds=paint(layer(W+110,shore),()=>{
    for(let i=0;i<36;i++){
      let x=int(-30,W+180),y=int(shore*.47,shore*.89),length=int(25,104);
      if(i===0){x=moonX+36;y=moonY+mr*.74;length=78}
      let d=1-abs(x-50-moonX)/W;
      let col=mix([111,99,169],[255,175,167],d**3);
      for(let j=0;j<15;j++){
        let u=int(-length*.56,length*.56),v=R(noise((x+u)*.07)*2+noise((x+u)*.02)*4+int(-2,2));
        ctx.globalAlpha=between(.07,.20);
        box(x+u,y+v,length*between(.07,.46),int(1,3),col)
      }
    }
    ctx.globalAlpha=1
  })
}
function aurora(t){
  const a=polar.data;
  const cycle=t*.105,drift=R(19*S(cycle*.59)+27*S(cycle*.24));
  for(let x=0;x<W;x++){
    let u=x/W;
    const wave=S(u*8.1+cycle*.65),small=S(u*13.2+cycle*.55+1.7),k=u*11.4+cycle;
    let m=.31+wave*.15+small*.063+.046*S(k*2.53+S(cycle))+noise(u*22+48+cycle*.34)*.018;
    const w=wind[mod(x+drift,W)],l=1.18-.42*wave;
    const ray=(.64+w+.19*S(k*2)+.13*S(k*4.3+S(cycle)))*(.81+.19*C(k*.67-1.4))*(1-.64*Math.exp(-((u-.68)**2)/.02));
    const v1=.5+.5*S(k*.48-1.6);
    const base=R(shore*m),unit=1/(shore*l);
    let p=x*4;
    for(let y=0;y<shore;y++,p+=W*4){
      const d=(base-y)*unit;
      let a1=1-abs(d+.007)*(d<-.007?11:3.36);
      let a2=max(0,1-abs(d-.14)*4.3);
      a1=max(0,a1);a1*=a1;
      let a3=max(0,1-abs(d+.126)*18);
      const br=(a1*.88+a2*.24+a3*a3*.12)*ray,fade=min(1,(y+9)/56);
      a[p]=R((32*(1-v1)+64*a2)*br*fade);
      a[p+1]=R((112+86*v1)*br*fade);
      a[p+2]=R((130+28*a2)*br*fade);
      a[p+3]=255
    }
  }
  curtainCtx.putImageData(polar,0,0)
}
function heavens(t){
  ctx.drawImage(sky,0,0);
  if(t!==glitter){
    if(glitter==null||abs(t-glitter)>.099){aurora(t);glitter=t}
  }
  ctx.globalCompositeOperation='screen';ctx.drawImage(curtain,0,0);ctx.globalCompositeOperation='source-over';
  for(let {x,y,l,b,c,k} of stars){
    let a=.65+.35*S(2.2*t*b+k);
    ctx.globalAlpha=a;
    if(l>.7){
      halo(x,y,6,'108,201,255',a*.5);
      if(a>.65){ctx.globalAlpha=(a-.65)*1.8;strokeStar(x,y,a>.96&&l>.84?2:1,c)}
    }
    ctx.globalAlpha=a;dot(x,y,c)
  }
  ctx.globalAlpha=1;
  ctx.drawImage(moon,0,0);
  ctx.drawImage(clouds,-51+R(45*S(t*.023)),0);
  let j=F((t+3)/11),q=mod(t+3,11)/1.26;
  if(q<1){
    let x=W*(.44+noise(j+56)*.36)-q*92,y=H*(.04+abs(noise(j-16))*.21)+q*31;
    for(let i=25;i>=0;i--){
      ctx.globalAlpha=(1-i/26)*S(PI*q);
      dot(x+i,y-i*.33,'#ffedc9')
    }
    halo(x,y,7,'255,182,114',.6);
    ctx.globalAlpha=1
  }
}
