let steam=[],snow=[];
function makeAir(){
  seed=3862;
  steam=Array.from({length:12},()=>paint(layer(54,38),()=>{
    for(let i=0;i<9;i++){
      let x=27+int(-14,14),y=int(15,22),a=int(6,11);
      oval(x,y,a,a,'#6874a6');
      oval(x,y-2,a,a-1,'#ada7ce');
      oval(x+1,y-4,a-1,a-3,'#e5d1dc')
    }
    for(let i=0;i<6;i++){
      let x=27+int(-14,11),y=int(15,20),a=int(5,9);
      oval(x,y,a,a-1,'#aaaad1');
      oval(x+1,y-2,a-1,a-3,'#cec3de')
    }
  }));
  snow=Array.from({length:R(W*H/995)},()=>{
    let z=rnd()**1.65;return {x:rnd(),y:rnd(),k:between(0,6),z,v:(.8+rnd()*.5)*(6+z*17)}
  })
}
function snowflakes(t){
  for(let {x,y,k,z,v} of snow){
    let u=mod(x*W-t*v*.38+S(t*.93+k)*v*.4+S(t*.4+v)*5,W);
    let b=mod(y*H+t*v+C(t+k*1.7)*1.5,H);
    ctx.globalAlpha=(.24+.48*z)*(.78+.22*C(t*1.2+k));
    if(z>.94)strokeStar(u,b,1,'#b9d9ff66');
    dot(u,b,'#e3edff')
  }
  ctx.globalAlpha=1;
  for(let i=0;i<4;i++){
    let a=mod(t+.1-i*.084,3.6);
    if(a>1.69)continue;
    ctx.globalAlpha=.26*S(a/1.69*PI);
    oval(fx+14+9*sqrt(a)+i,fy-24-a*a*4-i*.24,a*1.7,a*1.29,'#e6ddff')
  }
  ctx.globalAlpha=1
}
function plume(t){
  const rate=7.5;
  for(let n=F(t*rate)-46;n<=F(t*rate);n++){
    let birth=n/rate,a=t-birth,z=a/6,dx=noise(n*1.74),v=noise(n+21),f=mod(trainFront(birth)+82,distancePerLap)-82;
    const x=f-21-a*8+dx*a*1.75+S(a*2.4+v)*a;
    if(x< -40||x>W+42)continue;
    const y=track-36-18*Math.log(1+a*2.2)-a*4+v*min(9,a*3)+S(a*3.1+n*.17)*2.5;
    let r=3+sqrt(a)*(6.6+v*1.27);
    ctx.globalAlpha=sat(.88*(1-z)**2);
    ctx.drawImage(steam[mod(n,12)],R(x-r*1.5),R(y-r),R(3*r),R(2*r));
    if(a<1.22)halo(x,y,r*1.67,'255,179,117',.58*(1-a/1.22))
  }
  ctx.globalAlpha=1;
  for(let i=0;i<28;i++){
    let a=mod(t+i*.314,3.65),v=noise(3*i+21),x=mod(trainFront(t-a)+81,distancePerLap)-102+v*6-a*(11+noise(i+73)*8);
    let y=track-39-(22+v*10)*sqrt(a)-a*6+S(a*4+i)*4;
    if(x<0||x>W)continue;
    ctx.globalAlpha=sat(1-a/3.65);
    halo(x,y,4,'255,135,38',.85);dot(x,y,i%4?'#fff294':'#ff8348')
  }
  ctx.globalAlpha=1
}

// Folded wings, a familiar face, a little boat, and a whale.
const charts=[
  [[0,35],[26,35],[53,28],[31,0],[66,12],[86,27],[100,22],[116,27],[101,31],[90,39],[70,41],[49,62],[57,42],[32,42],[9,52],[16,41],[0,35]],
  [[0,30],[15,45],[35,44],[55,32],[78,29],[86,17],[84,1],[96,12],[107,4],[106,18],[121,24],[102,32],[88,55],[68,55],[49,51],[29,58],[12,51],[0,30]],
  [[10,44],[94,44],[117,38],[94,59],[33,59],[10,44],null,[25,37],[68,1],[68,37],[25,37],null,[76,13],[93,35],[76,35],[76,13]],
  [[2,21],[19,26],[32,15],[27,35],[42,37],[65,19],[94,16],[114,24],[122,36],[104,48],[81,50],[69,60],[60,49],[39,46],[22,40],[2,21]]
];
function firefly(x,y,t,i,p,level=1){
  let l=.64+.36*S(i*8+t*3),size=i%4===0?1.09:.8;
  ctx.globalAlpha=level;
  halo(x,y,(10+3*l)*size,'255,144,34',p*.81+.34);
  halo(x,y,4,'255,189,79',.95);
  ctx.globalAlpha=level*(.52+.43*l);
  if(i%3===0||l>.71)strokeStar(x,y,(l>.77&&i%4===0)?2:1,'#ffdb82');
  ctx.globalAlpha=level;dot(x,y,'#fffdd9');ctx.globalAlpha=1
}
function constellations(t){
  let lap=F((t+7)/36),time=t-lap*36;
  if(time>28)return;
  let shape=charts[mod(lap,charts.length)];
  const scale=min(W*.00232,H*.00323),x0=W*.353-58*scale,y0=H*.158-30*scale;
  const unlace=ease((time-16.5)/1.8);
  let last=null;
  for(let i=0;i<shape.length;i++){
    if(!shape[i]){last=null;continue}
    let [u,v]=shape[i],k=mod(i*11,shape.length),p=k/shape.length;
    let birth=-5.18+p*8.3,age=time-birth;
    if(age<0){last=null;continue}
    let a=trainFront(birth)-21,b=track-37;
    let x=x0+u*scale,y=y0+v*scale;
    let speed=7.7+1.2*S(i*31);
    function drift(age){
      const f=sat(age/speed),s=ease(f);
      return [lerp(a,x,s)-(27+12*S(i*17))*S(f*PI)+S(16*f+i*1.7)*S(f*PI)*6,
        lerp(b,y,1-pow(1-f,1.43))+S(f*13+i)*S(f*PI)*12]
    }
    if(age<speed){
      for(let j=13;j>=1;j--){
        let z=age-j*.052;
        if(z<0)continue;
        let [h,g]=drift(z);
        ctx.globalAlpha=.64*(1-j/14);
        dot(h,g,j<6?'#ffdf8d':'#ff9064')
      }
      ctx.globalAlpha=1;
      let [h,g]=drift(age);
      firefly(h,g,t,i,.65);last=null;continue
    }
    let s=ease((age-speed)/.84),lift=time-17.8-p*1.86;
    if(last&&unlace<1){
      ctx.globalAlpha=.6*min(last[2],s)*(1-unlace);
      line(last[0],last[1],x,y,'#ffd886');ctx.globalAlpha=1
    }
    last=[x,y,s];
    if(i===shape.length-1&&lift<0)continue;
    if(lift<0)firefly(x,y,t,i,1);
    else {
      let r=sat(lift/7.8),m=ease(lift/3.45),a=S(lift*2+i)*2;
      let bx=lerp(x,W*(.42+.77*r+.085*C(i*7))+a,m);
      let by=lerp(y,H*(.174+.068*S(4.8*r-1.16)+.025*C(i*11))-.054*(bx-W*.6)+S(lift*3+i)*2,m);
      const phase=roundWing(lift,i);
      if(lift<2)firefly(bx,by,t,i,.52,1-ease(lift/2));
      ctx.globalAlpha=ease(lift/.86);
      let c='#162143';
      line(bx-2,by+phase,bx,by,c);line(bx,by,bx+2,by+phase,c);box(bx,by,2,1,c);
      ctx.globalAlpha=1
    }
  }
}
function roundWing(t,i){return R(1.48*S(t*19+i*6.9)-.42)}
