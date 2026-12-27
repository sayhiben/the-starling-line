let valley,lake,reflect,farLamps=[],chimneys=[],quay=[],gleams=[];
function fillRidge(keys,col,rough,sd){
  const ridge=[];
  let j=0;
  for(let x=0;x<W;x++){
    while(j+2<keys.length && keys[j+1][0]*W<x)j++;
    let a=keys[j],b=keys[j+1];
    let t=(x/W-a[0])/(b[0]-a[0]);
    let y=shore-R(min(shore,176+W*.204)*lerp(a[1],b[1],t)+rough*(noise(x*.062+sd)*4+noise(x*.14+sd)*3+noise(x*.44+sd)*1.6+rnd()));
    ridge.push(y);
    box(x,y,1,shore-y,col)
  }
  return ridge
}
function peaks(){
  fillRidge([[0,.44],[.23,.26],[.32,.325],[.39,.237],[.465,.32],[.525,.235],[.55,.24],[.64,.175],[.71,.31],[.81,.21],[.88,.4],[1,.36]],
    grad(shore*.62,shore*.33,[[0,'#9e87b3'],[1,'#c98da9']]),1.05,71);
  let a=[[0,.26],[.085,.32],[.13,.255],[.208,.376],[.232,.34],[.275,.425],[.29,.4],[.314,.49],[.383,.317],[.404,.344],[.474,.195],[.52,.237],[.57,.178],[.64,.139],[.72,.275],[.742,.246],[.797,.355],[.814,.33],[.874,.466],[.925,.323],[.97,.359],[1,.298]];
  const rid=fillRidge(a,grad(shore*.46,shore*.53,[[0,'#283771'],[.53,'#595794'],[1,'#ae80ae']]),.8,28);
  // The snow on the east and west faces catches different light.
  const caps=[[.085,.33,.1],[.208,.376,.058],[.278,.43,.066],[.311,.49,.106],
    [.403,.344,.083],[.518,.238,.048],[.719,.275,.057],[.798,.355,.081],
    [.875,.466,.112],[.971,.359,.057]];
  for(let [u,h,w] of caps){
    const side=u<.62?1:-1,x0=R(W*u),y0=rid[x0],r=w*W;
    let peak=y0;
    for(let x=max(0,x0-6);x<min(W,x0+7);x++)peak=min(peak,rid[x]);
    const height=shore-peak;
    let cols=['#3e4884','#51588f','#7273a9','#9591c6','#b5a2d4','#eebeda','#ffd1de'];
    for(let x=max(0,F(x0-r));x<min(W,x0+r);x++){
      for(let y=rid[x];y<shore-height*.23;y++){
        const depth=(y-peak)/height,dx=(x-x0)*side;
        let n=noise(.16*x+.11*y)*1.43+noise(.29*x-.21*y)*1.11+noise(y+.08*x)*.86;
        let v=(dx+n)/(r+.1);
        if(abs(v)>depth*2+.09)continue;
        const crease=-.21*depth+.09*S(depth*11)+noise(y*.09)*.055;
        let face=v>crease;
        let slope=(face?.63:-.84)+.34*S(depth*9+1.52);
        let g=dx-slope*(y-peak)+n;
        let sharp=.56*noise(g*.18+x0)+.32*noise(g*.43+y*.01)+.22*noise(g*.84+y*.05);
        let rim=sat(1-abs(v-crease)*1.65);
        let high=(face?.42:.22)+.29*sharp-depth-.095*abs(v)+rim*.06;
        if(!face&&depth>.5)continue;
        let l;
        if(face)l=high>.27?5:high>.12?4:high>0?3:high>-.11?2:high>-.24?1:-1;
        else l=high>.19?3:high>.09?2:high>.02?1:high>-.18?0:-1;
        if(y-rid[x]<2&&face&&depth<.36)l=5;
        if(depth<.065&&face)l=6;
        if(l>=0)dot(x,y,cols[l])
      }
    }
  }
  let a2=[[0,.39],[.07,.455],[.12,.352],[.156,.408],[.197,.313],[.266,.216],[.304,.259],[.375,.18],[.42,.204],[.468,.134],[.55,.079],[.63,.116],[.67,.103],[.789,.21],[.861,.285],[.904,.266],[.947,.382],[1,.335]];
  let r=fillRidge(a2,grad(shore*.55,shore*.45,[[0,'#1b3166'],[.64,'#4e538a'],[1,'#766399']]),.57,18);
  for(let x=0;x<W;x++){
    let len=(shore-r[x])*.67;
    if(noise(x*.096)>.18)line(x,r[x],x+(x<W*.5?-1:1)*len*.42,r[x]+len,'#3d487e66')
  }
  for(let i=0;i<5;i++){
    let x=int(-45,W-40);halo(x,shore-int(15,31),int(64,183),'255,140,163',.24,.042)
  }
}
function spruce(x,y,h,co){
  box(x,y-h,1,h,co);
  for(let i=2;i<=h-1;i++){
    let a=R(i*.19*(.5+rnd()*.6));
    box(x-a,y-h+i,2*a+1,1,co)
  }
}
function house(x,y,w,h,lit=1,spire=false){
  const r=R(w*.38),b=y-h;
  let wall=pick(['#513859','#553e64','#363962','#543950','#754657']);
  box(x,y-h,w,h,wall);box(x+1,y-h,w-2,2,'#242446');
  let g=spire?w:R(w*.55);
  let snow=pick(['#b8b4d6','#9c9eca','#bac2eb','#d8c5e6']);
  box(x+g,b,w-g,h,'#222749');box(x+w-2,b-r,1,r,'#242344');
  poly([x-1,b,x+F(g/2),b-r,x+g,b],wall);
  if(!spire)poly([x+F(g/2),b-r,x+w-F(g/2),b-r,x+w+1,b,x+g,b],snow);
  line(x-1,b,x+F(g/2),b-r,'#eacbe0');
  line(x+F(g/2),b-r,x+g,b,'#aaaada');
  if(!spire&&rnd()>.72){
    box(x+w-3,b-r-2,2,4,'#3e3255');
    chimneys.push([x+w-3,b-r-3,rnd()*11])
  }
  for(let i=1;i<w-1;i+=3){
    for(let j=2;j<h-1;j+=4){
      if(rnd()<lit){
        let u=x+i,v=b+j;
        box(u,v,w>=14?2:1,2,pick(['#ff9866','#ffca71','#ffd584']));
        dot(u,v,'#fffdb9');
        farLamps.push([u,v,between(.32,.76),between(0,tau)])
      } else dot(x+i,b+j,'#30284a')
    }
  }
  if(spire){
    let z=x+F(w/2);
    box(x-1,b-2,w+2,2,'#2b2955');
    poly([x-1,b-2,z,b-21,x+w,b-2],'#231f42');
    line(x-1,b-3,z,b-21,'#9fa2ce');
    box(z,b-24,1,5,'#432a50');dot(z,b-24,'#ffde8a');
    oval(z,b+4,2,2,'#ffc875');line(z,b+4,z,b+3,'#955052');dot(z+1,b+4,'#955052')
  }
}
function village(){
  farLamps=[];chimneys=[];quay=[];
  for(let i=0;i<3;i++){
    let col=['#31396b','#222e5b','#152549'][i];
    for(let x=0;x<W;x++){
      let d=abs(x/W-.54)*2;
      let y=shore-R(shore*(.06+.167*pow(d,2)+.037*noise(x*.024+i*14)+.016*C(x*.07)-i*.044));
      box(x,y-1,1,shore-y+2,col);
      if(rnd()>.46)spruce(x,y+2,int(4,9)+i*2,col)
    }
  }
  for(let i=0;i<73;i++){
    let x=int(0,W),y=shore-int(2,18)-R(26*(x/W-.48)**2);
    if(abs(x/W-.58)<.12)continue;
    if(rnd()>.62)dot(x,y,'#ffa774');
  }
  const cx=R(W*.278);
  [cx,W*.791,W*.08].forEach((c,i)=>{
    let size=R(W*[.15,.088,.047][i]);
    halo(c,shore-4,size*1.2,'255,124,69',.32,.42);
    for(let j=0;j<3;j++){
      let l=R(size*(.63+j*.19)),x=R(c-l),end=c+l;
      while(x<end){
        let w=int(8,16),h=int(5,10),y=shore-12+j*6-int(1,4)+R(abs(x-c)/l*4);
        let chance=1-abs(x-c)/l;
        if(rnd()<chance+.31){
          house(x,y,w,h,.4+.4*chance);
          x+=w+int(0,4)
        } else{
          spruce(x,y,int(8,19),'#182445');x+=int(3,7)
        }
      }
      if(i===0&&j===0){
        house(cx-3,shore-10,7,19,.12,true);
        house(cx+4,shore-10,15,10,.8)
      }
    }
  });
  for(let x=0;x<W;x++){
    let h=1+R(noise(x*.02)*1.5+abs(x/W-.5)*4);
    box(x,shore-h,1,h+2,'#252245');
    if(noise(x*.07)>.12)dot(x,shore-h,'#8f8eba');
    if(rnd()<.027||rnd()<.115&&abs(x/W-.29)<.14){
      dot(x,shore-h-1,'#ffde8f');quay.push([x,int(4,19),rnd()*5])
    }
  }
}
function makeValley(){
  valley=paint(layer(),()=>{peaks();village()});
  let h=H-shore;
  lake=paint(layer(W,h),()=>{
    box(0,0,W,h,grad(0,h,[[0,'#9184b3'],[.18,'#4a5690'],[.44,'#324a7a'],[1,'#0c1e45']]));
    halo(moonX,9,114,'255,148,136',.5,1.8);
    ctx.save();
    for(let y=0;y<h;y++){
      ctx.globalAlpha=.36*max(0,1-y/(h*.81));
      const u=R((noise(y*.43)+noise(y*1.8))*(1+y*.15));
      ctx.drawImage(valley,0,shore-1-y,W,1,u,y,W,1)
    }
    ctx.restore();
    for(let i=0;i<h*W/40;i++){
      let y=int(0,h),x=int(0,W),z=y/h;
      ctx.globalAlpha=between(.08,.27);
      box(x,y,int(1,5+z*16),1,pick(['#ceadfc','#aad8f8','#152852','#081536']))
    }
    ctx.globalAlpha=1
  });
  gleams=Array.from({length:F(h*2.1)},()=>{
    let y=int(0,h);
    return [R(moonX+between(-1,1)*rnd()**1.32*(26+.49*y)),y,int(1,6+y*.048),between(0,6),between(.6,2.4)]
  });
}
function water(t){
  ctx.drawImage(lake,0,shore);
  for(let [x,y,w,p,v] of gleams){
    ctx.globalAlpha=(.32+.27*S(v*t+p))*(1-.77*y/(H-shore));
    box(x+S(y*.33+t*.65)*3,shore+y,w,1,y<28?'#ffdfb2':'#f8bfd1')
  }
  for(let [x,h,k] of quay){
    for(let y=0;y<h;y+=2){
      ctx.globalAlpha=(1-y/h)*(.56+.27*C(t*2+k+y));
      box(x+S(y*3+t+k)*1.5,shore+y,2,1,'#ffb75b')
    }
  }
  ctx.globalAlpha=1;
  for(let [x,y,v,p] of farLamps)halo(x,y,5,'255,102,36',v*(.81+.18*C(t*1.7+p)));
  for(let [x,y,p] of chimneys){
    for(let i=0;i<6;i++){
      let j=mod(t*2.2+p+i*2,12);
      ctx.globalAlpha=.23*(1-j/12);box(x-j*.55+S(j*.47+p),y-j,1+j*.24,2,'#bfc5e3')
    }
  }
  ctx.globalAlpha=1
}
