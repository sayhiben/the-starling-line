let bridge,bank,span,pillars=[],bottom;
function makeBridge(){
  span=R(sat(H*.288,90,123));bottom=R(H*.926);
  pillars=[];
  bridge=paint(layer(),()=>{
    let y=track+4,lap=span-15,arc=F(lap/2),cy=y+arc+10;
    const ink='#0b122f',base='#131a3b',edge='#44406a';
    const masonry=grad(y,bottom-y,[[0,'#171737'],[.32,'#242448'],[1,'#101833']]);
    const mid=moonX+6;
    for(let j=-Math.ceil(mid/span)-1;j<=Math.ceil((W-mid)/span);j++){
      let x=mid+j*span,l=x-arc,r=x+arc;
      pillars.push(r+8);
      for(let i=-arc;i<span-arc;i++){
        let a=i+x,u=abs(i),z=sqrt(max(0,arc**2-u*u));
        let end=u<arc?cy-F(z):bottom;
        let depth=u<arc?min(11,F(z*.28)):0;
        if(i>0&&i<arc&&u>arc-9)depth=bottom-end;
        box(a,y,1,end-y,masonry);
        box(a,end,1,depth,ink);
        if(i>0&&i<arc&&u>arc-9)box(a,end+2,1,depth-2,'#161332');
        if(u<arc+5){
          let outer=u>=arc+5?bottom:cy-F(sqrt(max(0,(arc+5)**2-u*u)));
          if(u>=arc)end=cy+1;
          box(a,outer,1,end-outer,'#303059');
          dot(a,outer,edge);dot(a,end,'#070e25');
          if(u<arc-2)dot(a,end-1,'#25244b')
        }
        if(u>=arc&&u<arc+6)box(a,cy,1,bottom-cy,i<0?'#26244a':'#2e2b50');
        if(u>arc+5&&u<arc+10)box(a,cy,1,bottom-cy,'#212042')
      }
      for(let n=1;n<22;n++){
        let d=n*PI/22;
        line(x+C(d)*arc,cy-S(d)*arc,x+C(d)*(arc+5),cy-S(d)*(arc+5),'#171735');
      }
      for(let a of [l-5,r]){
        box(a,cy,6,1,edge);
        for(let n=cy+6;n<bottom;n+=6)box(a,n,6,1,'#151735')
      }
      box(r-2,bottom-7,20,7,base);box(r-2,bottom-7,20,1,'#312c4a');
      box(r-10,bottom-3,30,3,ink);
      box(r-10,bottom-4,30,1,'#565584');
      box(r-8,bottom-5,26,1,'#9692bc');
      box(x-2,y+4,5,9,'#39345c');box(x-2,y+4,5,1,'#65628a');
      for(let n=0;n<140;n++){
        let u=int(-arc+5,span-arc-3),z=y+int(2,18)*4;
        if(z<bottom-6&&(abs(u)>arc+4||z+4<cy-sqrt(max(0,(arc+7)**2-u*u))))
          box(x+u,z,int(2,6),int(1,3),pick(['#0f14366b','#70629329','#8085b521']))
      }
    }
    box(0,track+1,W,6,'#11122e');box(0,track+5,W,1,'#37335a');
    box(0,track,W,2,'#a1a1cc');box(0,track-1,W,1,'#0b112a');
    for(let i=0;i<W;i+=4){
      let w=int(2,7);
      box(i,track+1,w,1,'#666b9f');box(i,track+2,3,1,'#323561');
      if(rnd()<.66){
        let h=int(0,4);
        box(i,track+2,1,h,'#7474a8');dot(i,track+2+h,'#b0b3db')
      }
    }
    for(let x of pillars){
      box(x-7,y,14,5,'#222245');box(x-3,y,6,7,'#333159');
      box(x-8,y-1,16,1,'#8687b5')
    }
  })
}
function viaduct(t){
  ctx.drawImage(bridge,0,0);
  for(let x of pillars){
    for(let y=0;y<H-bottom;y++){
      box(x-14+S(t*2+y*.55)*2,bottom+y,21+S(t+y)*3,1,'#0a122c91')
    }
  }
}
function fir(x,y,h,near=false){
  const dark=near?'#080e23':'#0c1833', ink=near?'#0c1630':'#152445',
        leaf=near?'#162440':'#1d3055',mid=near?'#283765':'#324677',
        snow=near?'#475f98':'#5a72aa',lit=near?'#7285bd':'#8498d1';
  const w=h*.22,z=y-h;
  poly([x,z,x+h*.025,y,x-h*.024,y],dark);
  for(let j=0;j<h*.45;j+=int(1,5)){
    const level=j/(h*.45),a=z+j*2,c=pow(level,.7);
    const count=j<1?1:3;
    for(let i=0;i<count;i++){
      let dir=(i===2?(rnd()>.5?-1:1):(i?1:-1)),len=max(2,w*c*between(.65,1.28)*(i===2?.5:1)),drop=len*between(.48,.88);
      const z0=a+between(-3,3),cold=rnd(),frost=cold>.26;
      let end=x+len*dir;
      line(x,z0,end,z0+drop,ink,2);
      for(let n=0;n<=len;n++){
        let p=n/len,u=x+dir*n,b=z0+drop*p*(1.17-.27*p)+S(p*11)*.76;
        let k=(1-p*.53)*min(1.3,h/96),t=between(1,6)*k;
        let m=R((3+rnd()*5)*k);
        if(n%2===1)line(u,b,u+dir*t,b+t*1.27,dark,2);
        box(u,b,1,m,rnd()>.24?ink:dark);
        box(u,b-1,1,R(t*.58),leaf);
        if(frost){
          let g=R(k*(1.3+1.2*S(n*.6)+1.7*noise(n*.235+23*j)+rnd()*1.6));
          box(u,b-g,1,g+2,mid);
          if(g>0)box(u,b-g-1,1,1+g*.64,snow);
          if(g>=2&&cold>.55)box(u,b-g-1,1,1,(dir>0)===(x<moonX)?lit:snow);
        }
      }
    }
  }
  line(x,z-3,x,z+6,leaf);box(x,z-4,1,4,lit)
}
function bush(x,y,size,col){
  for(let i=0;i<size;i++){
    let dx=between(-1,1),h=size*between(.2,1)*(1-.3*abs(dx)),u=x+dx*size;
    line(x,y,u,y-h,col);
    if(i%3===0){
      line(x+dx*size*.62,y-h*.62,u+dx*3,y-h*.84,col);
      dot(u,y-h,pick(['#7884ae','#fc9269','#bd515d']))
    }
  }
}
function makeBank(){
  bank=paint(layer(),()=>{
    let c=R(min(W*.235,153));
    for(let i=0;i<35;i++){
      let x=i%2?int(-12,c*.81):int(W-c*.79,W+3),d=min(x,W-x)/c;
      let y=R(H*(.77+.24*d));
      fir(x,y,int(32,68)*(1-.4*d))
    }
    fir(W-R(c*.32),H*.89,min(164,H*.456));
    fir(W-R(c*.62),H*.932,94);
    fir(R(c*.45),H*.873,117);
    fir(R(c*.14),H*.91,min(355,H*.815,fx*1.96),true);
    fir(W-4,H*.9,min(257,H*.63),true);
    const ridge=[];
    let frost=grad(fy-33,H-fy+35,[[0,'#717fb1'],[.36,'#7583bb'],[.65,'#485e9d'],[1,'#273e79']]);
    for(let x=0;x<W;x++){
      let d=(x-fx)/W,b=abs(x-fx);
      let left=fy-4+min(H,.71*W)*(d*.13+max(0,d-.024)*.95+min(0,d+.04)*.41)+noise(x*.04)*2;
      let right=H*(.766+.7*(1-x/W)+.057*S((W-x)*.029+.21))+noise(x*.047)*3;
      let y=R(min(left,right)+rnd()*.64);
      ridge[x]=y;
      box(x,y,1,H-y,frost);
      let top=R(3+noise(x*.033)*3+rnd()*2);
      box(x,y,1,top,'#a1b0e1');box(x,y,1,2,'#cad0eb');
      if(left<right&&d<.04)box(x,y+top,1,3,'#8c9bd0')
    }
    for(let i=0;i<W*1.6;i++){
      let x=int(0,W-1),y=R(ridge[x]+rnd()**1.65*abs(H-ridge[x]));
      if(y>H-1)continue;
      let w=int(1,11),down=x<W*.5;
      if(rnd()<.83)box(x,y,w,1,pick(['#c6cefa3f','#232e6839','#c1c9fd4f']));
      else line(x,y,x+w,y+(down?1:-1),pick(['#d9e4ff39','#32326738']))
    }
    for(let i=0;i<12;i++){
      let x=fx-28-i*7,y=fy+6+i*2+3*S(i*.48)+(i%2?2:-1);
      oval(x,y,2,1,'#394a81');box(x-2,y+1,4,1,'#96a5d6');
      dot(x+1,y-1,'#303861')
    }
    oval(fx-8,fy,23,3,'#4f5692');oval(fx-5,fy,17,2,'#363b78');
    for(let i=0;i<40;i++){
      let x=i%2?int(-3,R(fx*.68)):int(R(W*.747),W-1);
      let y=R(ridge[sat(x,0,W-1)]+between(-2,H*.18));
      bush(x,y,int(4,13)+max(0,y-fy)*.18,pick(['#0b1430','#1c2850','#253362']))
    }
    fir(-11,H+12,min(177,H*.41),true);
    fir(W+2,H+6,H*.385,true);
    for(let i=0;i<32;i++){
      let x=int(0,W);
      if(x>fx-25&&x<W*.76)continue;
      bush(x,H+4,int(6,25),'#0a1229')
    }
  });
}
