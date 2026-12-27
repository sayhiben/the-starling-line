// The 7:16, all stops to daybreak. The wheel radius also sets the rod stroke.
let loco,tender,coaches=[],coachCount,lengthOfTrain,velocity,distancePerLap;
const black='#0a0c20',coal='#131831',violet='#303352',steel='#627191',
  brass='#ec9951',gold='#ffcf76',wine='#641e36',crimson='#a83137',red='#e4523e';
function wheel(x,y,r,angle,spokes=true){
  oval(x,y,r,r,black);oval(x,y,r-1,r-1,spokes?'#a35440':violet);
  if(spokes){
    oval(x,y,r-2,r-2,'#3c2035');
    for(let j=0;j<7;j++){
      let a=angle+j*tau/7;
      line(x,y,x+C(a)*(r-2),y+S(a)*(r-2),'#c76c43')
    }
  }
  box(x-r+2,y-r+1,r*2-3,1,steel);box(x-1,y-1,3,3,black);
  dot(x,y,brass)
}
function under(w){
  box(0,31,w,3,black);box(0,30,w,1,wine);
  box(1,32,3,3,coal);
  for(let x of [12,w-14]){
    for(let a of [-5,4])wheel(x+a,35,3,0,false);
    box(x-7,34,14,1,'#46405c');box(x-3,35,6,1,black);
    box(x-2,33,5,1,'#765564')
  }
}
function floorLamp(x,y,w,h){
  box(x-1,y-1,w+2,h+2,black);
  box(x,y,w,h,grad(y,h,[[0,'#ffaa42'],[.26,'#fff597'],[.8,'#ffc259'],[1,'#ff8540']]));
  box(x,y,1,h,'#f47130');
  box(x,y,w,1,'#ff9840');box(x+1,y+1,w-2,1,'#ffec92');
}
function passenger(x,y){
  const c=pick(['#5b2a36','#8c3631','#572334','#331c35']);
  box(x,y-2,3,3,c);box(x-1,y,5,1,c);
  box(x,y-5,3,3,c);box(x+2,y-4,2,1,c);
  if(rnd()<.5){
    box(x-1,y-5,5,1,c);box(x,y-6,3,1,c)
  }
  dot(x+2,y-2,'#e45132')
}
function coach(j){
  let w=87;
  return paint(layer(w,39),()=>{
    under(w);
    box(26,32,28,4,coal);box(27,32,24,1,'#463247');box(53,32,6,3,black);
    box(0,13,86,16,coal);box(3,12,81,19,black);
    box(4,12,79,18,wine);box(5,13,77,14,crimson);
    box(5,24,77,2,red);box(5,26,77,1,brass);
    box(5,27,77,2,'#822136');box(4,29,79,1,'#d74a37');
    for(let x of [6,76]){
      box(x,14,5,16,'#441830');floorLamp(x+1,16,3,6);
      box(x+1,27,3,2,wine);box(x,30,5,1,steel);
      dot(x+4,25,gold)
    }
    for(let i=0;i<7;i++){
      let x=14+i*9;
      box(x-2,14,1,11,'#7c2336');
      box(x-1,14,8,11,'#732534');
      floorLamp(x,16,6,8);
      box(x,16,1,6,'#e0632d');dot(x+1,16,red);dot(x+5,16,red);
      if(rnd()<.43)passenger(x+1,23);
      else if(rnd()<.44){
        box(x+2,20,1,4,'#b04a2b');box(x+1,20,3,2,'#fff7b0')
      } else box(x+4,21,2,3,'#bb4b2e');
      box(x,17,6,1,'#f59f40');
      box(x-1,25,8,1,'#ff803d');
      if(i%2===0)box(x+1,28,4,1,'#ae3533');
    }
    box(1,11,85,3,black);box(3,9,81,3,violet);box(5,8,77,2,'#515374');
    for(let x=16;x<78;x+=23){box(x,6,5,3,coal);box(x,6,5,1,steel)}
    for(let x=3;x<83;x+=4)box(x,8,int(1,6),1,pick(['#938eb3','#bfc4e0','#b3b8d7']));
    box(3,13,81,1,brass);box(5,14,77,1,'#cf5042');
    if(j===0){box(1,23,2,3,'#ff5334');dot(1,23,'#fff384')}
  })
}
function makeTrain(){
  seed=4648;
  coaches=Array.from({length:5},(_,i)=>coach(i));
  coachCount=sat(R((W*.66-132)/87),1,7);
  lengthOfTrain=132+coachCount*87;
  distancePerLap=W+lengthOfTrain+max(85,.15*W);
  velocity=distancePerLap/36;
  tender=paint(layer(49,39),()=>{
    under(49);
    box(1,16,44,15,black);box(4,13,38,7,coal);
    for(let i=0;i<42;i++){
      let x=int(5,40);let y=16-R(5*S(x*.067))-int(0,3);
      oval(x,y,2,2,pick([black,coal,violet]));dot(x,y-2,steel)
    }
    box(2,16,42,2,violet);box(3,17,40,12,wine);box(4,18,38,9,crimson);
    box(6,19,34,8,brass);box(7,20,32,6,'#832036');
    box(10,23,26,1,'#df653a');box(18,21,10,4,'#832036');
    strokeStar(23,23,3,gold);box(22,22,3,3,brass);dot(23,23,'#fff8a6');
    box(3,28,40,1,red);box(1,31,44,1,'#ab4c45');
    for(let j=0;j<4;j++)box(2,19+j*3,3,1,steel)
  });
  loco=paint(layer(83,39),()=>{
    box(0,24,76,7,black);box(5,4,21,23,'#441a2d');box(6,6,19,20,crimson);
    box(6,8,19,1,brass);box(4,23,21,3,wine);
    floorLamp(8,10,7,10);floorLamp(18,10,5,10);
    passenger(10,19);box(9,13,5,1,'#e57d39');
    box(2,4,26,3,black);box(4,3,22,2,violet);box(6,2,18,1,'#94a2c2');
    box(3,6,24,1,brass);box(7,21,16,1,gold);
    for(let a of [5,24])box(a,7,1,17,'#ff7241');
    oval(34,11,5,5,black);box(29,11,11,6,coal);box(30,9,9,5,violet);
    box(31,8,6,1,steel);box(31,9,1,4,'#9092ac');box(28,13,12,1,brass);
    box(32,5,4,2,brass);
    oval(46,12,4,4,black);box(42,11,9,4,coal);box(43,10,6,2,brass);dot(44,9,gold);
    box(51,10,6,1,brass);box(53,6,2,4,'#ad4e32');box(52,7,4,3,gold);
    // Chimney, with a copper rim.
    box(59,4,7,11,black);box(60,5,4,8,violet);box(64,6,1,6,steel);
    box(58,4,9,2,brass);box(57,2,11,3,black);box(58,2,9,1,'#9e7a72');
    box(58,12,9,3,black);
    box(26,13,42,13,black);
    box(27,14,39,10,'#222440');box(27,15,39,4,'#373752');box(27,15,38,1,steel);
    box(29,17,36,1,'#4a455e');
    for(let u of [28,40,51,63]){
      box(u,14,3,11,black);box(u,14,1,10,brass);dot(u,15,'#ffec9c')
    }
    box(24,22,42,1,'#a55937');box(26,21,40,1,'#e99240');
    box(67,14,3,12,coal);box(69,15,1,9,'#77515a');
    box(70,18,6,6,black);box(71,18,4,5,brass);box(73,19,3,3,'#fffbb6');
    box(1,26,75,3,'#46182d');box(2,26,72,1,red);box(3,27,69,1,brass);
    poly([71,28,76,28,82,37,73,37],crimson);
    for(let i=0;i<3;i++)line(72+i,29,74+i*3,36,'#541c32');
    box(74,36,9,1,red);box(69,28,8,2,wine);
    wheel(10,34,4,0,false);wheel(66,34,4,0,false);wheel(74,34,4,0,false);
    box(0,31,5,1,steel);box(0,34,5,1,steel)
  })
}
function beacon(x,y){
  if(x>W+4||x< -135)return;
  let g=ctx.createLinearGradient(x,y,x+104,y);
  g.addColorStop(0,'rgba(255,211,107,.49)');g.addColorStop(.4,'rgba(255,182,84,.15)');g.addColorStop(1,'rgba(255,189,123,0)');
  ctx.globalCompositeOperation='screen';
  poly([x,y-2,x+108,y-15,x+108,y+20,x+94,y+20,x,y+2],g);
  ctx.globalCompositeOperation='source-over';
  halo(x+56,y+21,70,'255,149,70',.3,.16)
}
function trainFront(t){return t*velocity+W*.635}
function railway(t){
  const front=trainFront(t);
  for(let k=F((front-W-lengthOfTrain-140)/distancePerLap);k<=F((front+160)/distancePerLap);k++){
    const head=R(front-k*distancePerLap),left=head-lengthOfTrain;
    if(head< -124||left>W+72)continue;
    let x=head-83,y=track-39;
    const angle=(front-k*distancePerLap)/7;
    beacon(x+74,y+20);
    for(let b=0;b<coachCount;b++){
      const a=left+87*b;
      if(a<-98||a>W+20)continue;
      ctx.drawImage(coaches[b%5],a,y);
      for(let i=0;i<7;i++)halo(a+17+i*9,y+20,10,'255,117,40',.35+.07*S(2*t+b*11+i*19));
      halo(a+43,y+20,54,'255,84,26',.13,.46);
      halo(a+43,track,54,'255,91,27',.19,.11);
      if(!b)halo(a+1,y+24,10,'255,31,14',.77)
    }
    ctx.drawImage(tender,x-49,y);
    ctx.drawImage(loco,x,y);
    for(let u of [20,35,50])wheel(x+u,y+31,7,angle);
    let px=x+20+R(C(angle)*4),py=y+31+R(S(angle)*4);
    line(px,py,px+30,py,'#632637',2);line(px,py,px+30,py,'#d89c76');
    line(px+15,py,x+60,y+31,'#9894a5');
    for(let j=0;j<3;j++)dot(px+j*15,py,gold);
    box(x+56,y+28,7,6,black);box(x+57,y+29,6,3,violet);
    box(x+58,y+29,5,1,steel);box(x+56,y+29,1,4,brass);
    halo(x+16,y+16,17,'255,99,21',.59);
    halo(x+74,y+20,20,'255,109,39',.85);
    halo(x+75,y+20,9,'255,220,75',.84);
    dot(x+76,y+20,'#fffde2')
  }
}
