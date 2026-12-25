// Architecture is authored in metres. Each wall works in its own local
// coordinates (u, height, projection). Shop recesses and roof cuts are real
// meshes. A separate atlas supplies the much quieter courtyard elevations.
function architectureMaterials(){
  // Clip the dormer artwork. The slate between the jambs belongs to the
  // sloping roof, not to the vertical face of the window.
  texture('parisGables',1200,480,(c,w,h)=>{
    c.save();
    c.beginPath();
    function mask(points){
      c.moveTo(points[0]*100,points[1]*100);
      for(let k=2;k<points.length;k+=2)c.lineTo(points[k]*100,points[k+1]*100);
      c.closePath()
    }
    for(let x of [2.472,9.528]){
      mask([x,1.22,x+.986,1.844,x+.846,1.935,x+.846,3.721,x-.846,3.721,x-.846,1.935,x-.986,1.844])
    }
    mask([6,0,6.26,.258,6.764,.46,7.015,.911,7.065,1.423,6.977,1.469,
      7.154,2.774,7.296,3.082,7.313,3.688,4.687,3.688,4.704,3.082,
      4.846,2.774,5.023,1.469,4.935,1.423,4.985,.911,5.236,.46,5.74,.258]);
    mask([6,3.15,9.006,4.792,2.994,4.792]);
    c.clip();paintCrown(c,w,h);c.restore()
  });
  texture('cottageInn',1024,416,(c,w,h)=>{
    const {fill,line,dot,path,glow}=brushes(c,w,h,1024,416);
    const rng=randomStream(132775);
    fill(0,0,1024,416,'#efdebf');
    for(let i=0;i<2436;i++)dot(rng()*1024,rng()*416,1+rng()**5*14,rng()>.45?'#6e4e3018':'#ffffff38');
    for(let i=0;i<3;i++)for(let j=0;j<21;j++){
      const x=j*50-i%2*25,y=416-21*(i+1);
      fill(x,y,49,20,rng()>.46?'#9c836c':'#b19a82');
      fill(x,y,49,2,'#d8bc97');
    }
    for(let [u,a,door] of [[204,268,false],[512,148,true],[820,268,false]]){
      const base=door?414:345;
      const outline=(s,p)=>{
        const left=u-a/2-s,right=u+a/2+s;
        c.beginPath();c.moveTo(left,base+s);c.lineTo(left,153);
        c.quadraticCurveTo(u,56-2*s,right,153);c.lineTo(right,base+s);c.closePath();
        c.fillStyle=p;c.fill();c.strokeStyle='#4a2c1c';c.lineWidth=3;c.stroke()
      };
      outline(22,'#e8cfaa');outline(15,'#6b412d');outline(8,'#b2895d');
      const g=c.createLinearGradient(0,109,0,353);
      g.addColorStop(0,'#512d1c');g.addColorStop(.5,'#d98942');g.addColorStop(1,'#ffd688');
      outline(0,g);
      glow(u,218,a*.78,'#ffeec8fd');
      for(let s of [-1,1]){
        const x=u+s*a*.203;
        line('#321914',3,x,122,x,181);
        path([x-18,181,x-4,164,x+4,164,x+18,181],'#734b29','#57331c',2);
        dot(x,181,7,'#fffbce')
      }
      if(door){
        for(let j=0;j<3;j++)fill(u-73,233+j*56,146,53,'#6f402c');
        for(let s of [-1,1])for(let j=0;j<3;j++){
          const x=u+s*35,y=240+j*56;
          fill(x-28,y,56,44,'#361c10');fill(x-24,y+2,48,37,'#b37943');fill(x-22,y+5,44,33,'#643520')
        }
        line('#593222',6,u,129,u,235);
        dot(u+51,267,7,'#eab661');
      }else{
        for(let j=0;j<3;j++){
          const y=338-j*38;
          for(let k=0;k<6;k++){
            const x=u-113+k*45;
            fill(x-16,y-21,32,23,rng()>.4?'#5c3324':'#af7230');
            for(let p=0;p<3;p++)dot(x+p*9-10,y-21,6,p===1?'#a0361d':'#ffe0aa');
          }
          line('#5b3421',7,u-133,y,u+133,y);line('#fff2cd',2,u-133,y-5,u+133,y-5)
        }
        for(let s of [-1,1])line('#56311d',7,u+s*91,137,u+s*91,345)
      }
      line('#421b11',8,u-a/2,154,u+a/2,154);
      line('#fff1c3',2,u-a/2,158,u+a/2,158);
    }
    for(let i=0;i<104;i++){
      const x=i*10,y=11+Math.abs(Math.sin(x/1024*5*Math.PI))*32;
      dot(x,y,10+rng()*6,'#35452a');dot(x+3,y-5,6,'#67704d');
      if(i%3===0)dot(x,y+6,4,'#fff0b3');
      if(i%10===0)dot(x,y-1,6,'#a3312d');
    }
  });
  texture('courtyard',2048,1024,(c,w,h)=>{
    const rng=randomStream(805197);
    // 8 bays per row, either residential windows or a single service entrance.
    for(let row=0;row<3;row++)for(let j=0;j<8;j++){
      c.save();
      c.translate(w*j/8,h*row/3);
      c.scale(w/8/300,h/3/380);
      c.beginPath();c.rect(0,0,300,380);c.clip();
      const {fill,line,dot,path,glow}=brushes(c,300,380,300,380);
      const timber=row===2&&j<4,door=row===1;
      const wall=timber?'#91654e':'#e6d7c2';
      fill(-2,-2,304,384,wall);
      if(timber){
        for(let i=0;i<25;i++){
          fill(i*12,0,2,380,'#4b3029');fill(i*12+2,0,2,380,'#ba896b')
        }
      }else if(door||row===2){
        for(let i=0;i<12;i++){
          let y=i*32;
          fill(0,y,300,2,'#79645477');fill(0,y+2,300,2,'#fff8eb');
          for(let a=0;a<4;a++)fill(a*75+(i%2)*37,y,1.6,32,'#735b4c78')
        }
      }
      for(let i=0;i<480;i++){
        let u=rng()*300,v=rng()*380;
        dot(u,v,.35+rng()**4*7,rng()>.5?'#71482920':'#fff0d735')
      }
      const a=door?125:j===6?79:j===2?129:108, top=(door?82:67)+j%3*6;
      const b=door?375:291-j%2*19,l=150-a/2,r=150+a/2;
      const panel=(x,y,W,H,ink,p)=>{
        fill(x,y,W,H,ink);fill(x+3,y+3,W-6,H-6,p);fill(x+3,y+3,W-6,2,'#fff7e58e')
      };
      fill(l-5,top-5,a+28,b-top+43,'#321d1544');
      panel(l-11,top-12,a+22,b-top+24,'#594438',timber?'#ae8a67':'#efe1ce');
      panel(l-6,top-7,a+12,b-top+14,'#93816c','#352822');
      const light=(!door&&(j===1||j===3||j===6))||(door&&j===4);
      for(let i=0;i<2;i++)for(let k=0;k<3;k++){
        const du=a*.5,dv=(b-top)/3,u=l+i*du,v=top+k*dv;
        if(!door||k===0){
          const g=c.createLinearGradient(u,v,u+du,v+dv);
          g.addColorStop(0,light?'#af7456':'#353136');g.addColorStop(.44,light?'#efc68e':'#726763');g.addColorStop(1,light?'#d89d5b':'#4a4141');
          fill(u+3,v+3,du-6,dv-6,g);
          line('#eed6a791',1.7,u+4,v+4,u+4,v+dv-5,u+du-4,v+dv-5)
        }else{
          panel(u+3,v+3,du-6,dv-6,'#311f17','#805640');
          panel(u+7,v+7,du-14,dv-14,'#39261f','#654638');
          dot(150+(i?7:-7),b-95,3,'#d8b681')
        }
      }
      if(light){glow(138,top+114,72,'#ffeabdcb');dot(138,top+114,5,'#fffad6')}
      if(!door&&j!==2&&j!==5){
        for(let s of [-1,1]){
          const u=s===-1?l-58:r+9;
          fill(u+5,top+6,48,b-top,'#361c1247');
          panel(u,top,48,b-top,'#392b22',['#425348','#59443a','#7c6d53','#64503f','#726259'][j%5]);
          for(let k=top+11;k<b-7;k+=6){
            fill(u+6,k,35,3,'#140f0c6a');fill(u+6,k,35,1,'#e0c59387')
          }
          for(let v of [top+8,b-12])fill(u+4,v,42,3,'#302419');
        }
      }
      if(j===5&&!door)path([l-21,top-16,150,top-53,r+21,top-16],'#e5d1b8','#4f3b2d',2);
      if(!door&&j===4)for(let i=0;i<21;i++){
        const u=l+rng()*a;
        dot(u,b-rng()*20,rng()*7+4,i%3?'#304332':'#732435')
      }
      panel(l-20,top-21,a+40,11,'#453026','#c6af94');fill(l-20,top-22,a+40,3,'#fffaf0');
      if(!door)panel(l-17,b+2,a+34,11,'#654b3a','#e0c6ac');
      c.globalCompositeOperation='destination-out';
      c.fillStyle=light?'#00000088':j%3===1?'#0000002a':'#00000053';
      for(let i=0;i<2;i++)for(let k=0;k<(door?1:3);k++){
        c.fillRect(l+i*a*.5+3,top+k*(b-top)/3+3,a*.5-6,(b-top)/3-6)
      }
      c.restore();
    }
  });
  texture('ironBalcony',768,272,(c,w,h)=>{
    const {fill,line,dot}=brushes(c,w,h,768,272);
    for(let j=0;j<24;j++){
      const x=j*32+16;
      line('#31241f',6,x,12,x,264);
      if(j%3===0){
        line('#42332c',5,x,55,x+28,126,x,211,x-28,126,x,55);
        dot(x,128,11,'#ae8549');
      }
    }
    for(let y of [0,26,238,259])fill(0,y,768,10,'#30231c');
    for(let i=0;i<95;i++)dot(i*8,4,4+3*Math.sin(i*.31),'#f1eee1');
  });
  texture('shopEmblem',384,384,(c,w,h)=>{
    const {fill,line,dot}=brushes(c,w,h,384,384);
    fill(0,0,384,384,'#44251c');fill(9,9,366,366,'#dfc08a');fill(15,15,354,354,'#503a29');
    for(let x of [39,345])for(let y of [39,345])dot(x,y,9,'#b69452');
    for(let i=0;i<120;i++){
      let t=i/120*TAU;dot(192+132*Math.cos(t),192+132*Math.sin(t),3,'#e1c087')
    }
    for(let i=0;i<6;i++){
      let t=i*TAU/6;
      line('#f1cf8c',9,192,192,192+92*Math.cos(t),192+92*Math.sin(t));
      for(let s of [-1,1])line('#ecbb85',7,192+52*Math.cos(t),192+52*Math.sin(t),192+78*Math.cos(t+s*.31),192+78*Math.sin(t+s*.31))
    }
  });
}
function cityWall(x,y,z,side){
  const u=[1,0,-1,0][side],v=[0,-1,0,1][side];
  const p=(a,b,t=0)=>[x+a*u-t*v,y+b,z+a*v+t*u];
  const surface=(a,b,t,w,h,tex,col=1,uv,mode=0)=>{
    face(...p(a,b,t),w,h,tex,col,mode,side*Math.PI/2,uv)
  };
  function block(a,b,t,w,h,d,col,cap=col){
    box(...p(a,b,t),u?w:d,h,u?d:w,col,cap)
  }
  function rod(a,b,t,A,B,T,r,col,n=4){
    beam(...p(a,b,t),...p(A,B,T),r,col,n)
  }
  // A window ledge has an exposed soffit when seen from the pavement.
  function ledge(a,b,w,t,h=.115,col=sandLight,bottom=true){
    const L=a-w/2,R=a+w/2;
    surface(a,b,t,w,h,'solid',col);
    quad(p(L,b+h),p(R,b+h),p(R,b+h,t),p(L,b+h,t),'solid',snow);
    if(bottom)quad(p(L,b),p(R,b),p(R,b,t),p(L,b,t),'solid','#94755f');
    for(let q of [L,R])quad(p(q,b+h),p(q,b+h,t),p(q,b,t),p(q,b),'solid','#b79b83');
  }
  return {p,surface,block,rod,ledge}
}
function courtyard(wall,w,h,col,rng,high,back,style=0,kind=''){
  const {p,surface,block,ledge}=wall;
  const count=Math.max(1,Math.round(w/3.79)),floors=Math.max(1,Math.round(h/4.17));
  const bay=w/count, level=h/floors;
  const service=back?Math.floor(rng()*count):-1;
  // The back of a palazzo retains its order, cornices and window language.
  // Sample bays independently above grade, never duplicate the retail bays.
  const sideOrder=kind==='casa'?(rng()<.5?'casa':'canal'):kind;
  const rhythm=Math.floor(rng()*7);
  function residentialLevel(j){
    const Venetian=sideOrder==='venezia', rusticated=sideOrder==='forte';
    const [W,H]=sizes[sideOrder];
    const grand=sideOrder==='salon'||sideOrder==='arcade', classical=sideOrder==='roma';
    const terra=sideOrder==='terra',canal=sideOrder==='canal';
    const floorsAbove=terra||classical||rusticated?2:3;
    const course=(floors-1-j)%floorsAbove;
    const a=grand?5.5:terra?5:classical?5.61:canal?3.73:3.67;
    const hh=(H-a)/floorsAbove, b=j*level;
    const lo=(Venetian?.41+course*4.94:rusticated?(course?7.58:2.795):course*hh)/H;
    const hi=(Venetian?5.343+course*4.94:rusticated?(course?12.56:7.56):(course+1)*hh)/H;
    const bays=classical?5:canal?4:terra?2:3;
    const B=Venetian?Math.max(1,Math.round(w/5.69)):count, span=w/B;
    for(let i=0;i<B;i++){
      const k=(i+rhythm+j)%bays;
      const u=span*(i+.5)-w*.5;
      let left=k/bays,right=(k+1)/bays;
      if(Venetian){
        left=(i+j+rhythm)%2===0?.2:.5;right=left+.3
      }
      surface(u,b,0,span,level,sideOrder,col,[left,lo,right,hi],4);
      if(Venetian){
        if(high&&j%2)for(let n=-1;n<=1;n++){
          const px=u+n*span/3;
          block(px+span/6,b+.639,.073,.151,level*.51,.169,cream)
        }
      }else{
        const base=b+.126*level, wide=span*(terra?.404:rusticated?.53:.458);
        if(high||j===floors-1)ledge(u,base-.071,wide,.163,.075,sandLight,high);
        if(high&&grand){
          block(u+span*.45,b+.126,.041,.141,level-.131,.095,'#c6b4a0',cream)
        }
        if(high&&course===1&&(i+rhythm)%2===0&&!rusticated){
          const isStone=classical||canal||sideOrder==='salon'&&course!==1;
          const width=span*(isStone?.535:.674), dep=.37+rng()*.276, y=b+.063;
          ledge(u,y-.079,width+.093,dep+.047,.104);
          rail(wall,u,y,width,dep,Math.min(.821,.185*level),isStone?'railing':'ironBalcony',undefined,isStone?sandLight:umber)
        }
      }
    }
    if(Venetian&&high&&j%2){
      ledge(0,b,w,.41,.144);
      rail(wall,0,b+.153,w-.132,.349,.62,'railing',undefined,sandLight)
    }else ledge(0,b,w-.041,high?.185:.105,.121,cream,high)
  }
  for(let j=0;j<floors;j++){
    if(kind&&j>0){
      residentialLevel(j);
      continue
    }
    for(let i=0;i<count;i++){
      const u=(i+.5)*bay-w/2;
      const row=j===0&&i===service?1:style===2||(!j&&style===1)?2:0;
      const k=Math.floor(rng()*(row===2?4:8))+(row===2&&style!==2?4:0);
      const base=j*level;
      surface(u,base,0,bay,level,'courtyard',col,[(k+.003)/8,(row+.003)/3,(k+.997)/8,(row+.997)/3],4);
      if(high||i===service||j===floors-1){
        const sill=base+level*(.216+.049*(k%2));
        if(row!==1)ledge(u,sill-.04,bay*.47,.144,.09,sandLight,high);
        if(high&&k===5)ledge(u,base+level*.846,bay*.495,.178,.088);
        if(high&&row!==1&&k%3===1&&j===1){
          ledge(u,sill-.16,bay*.671,.566,.148);
          rail(wall,u,sill-.01,bay*.663,.556,.741,'ironBalcony')
        }
      }
    }
    if(high&&j>0)ledge(0,j*level-.05,w-.053,.079,.106,style===2?umber:sandLight,false)
  }
  if(high){
    const u=w*.5-.227;
    block(u,0,.069,.071,h,.077,style===2?'#39291e':'#795d4b');
    for(let t=.54;t<h-.23;t+=3.33)block(u,t,.08,.119,.084,.127,'#483728')
  }
}
function rail(wall,x,y,w,d,h,material,uv=[0,0,1,1],cap='#4b362b'){
  const {p,surface,block}=wall;
  surface(x,y,d,w,h,material,1,uv);
  block(x,y+h-.034,d,w+.056,.052,.087,cap,snow);
  for(let s of [-1,1]){
    const u=x+s*w*.5;
    const du=(uv[2]-uv[0])*d/w;
    quad(p(u,y+h,0),p(u,y+h,d),p(u,y,d),p(u,y,0),material,.87,0,[uv[0],uv[1],uv[0]+du,uv[3]]);
    wall.rod(u,y,d,u,y+h,d,.045,cap,3);
    wall.rod(u,y+h-.034,.016,u,y+h-.034,d,.043,cap,3)
  }
}
function shopSign(wall,u,y){
  const {p,block,rod}=wall;
  rod(u,y+.842,.02,u,y+.842,1.051,.035,'#2b2119');
  rod(u,y+.398,.014,u,y+.842,.731,.029,'#503125');
  block(u,y,.62,.094,.756,.782,umber,snow);
  for(let s of [-1,1]){
    const a=u+s*.052;
    quad(p(a,y+.74,.259),p(a,y+.74,.986),p(a,y,.986),p(a,y,.259),'shopEmblem');
    rod(u,y+.723,.621+s*.226,u,y+.858,.621+s*.226,.023,'#261a14')
  }
}

// Each stone of an archivolt owns an inner reveal and a cap. The storefront
// is behind this ring, leaving a sheltered threshold on the pavement.
function porch(wall,u,y,a,b,rise,depth,stone,segments=14,pointed=false){
  const {p,block}=wall;
  const shade='#a78a74';
  const arc=(i,r,t)=>{
    const f=i/segments, angle=f*Math.PI;
    const q=pointed?(1-Math.abs(2*f-1)):0;
    return p(u+(a+r)*Math.cos(angle),y+b+(rise+r)*Math.sin(angle)+q*.207,t)
  };
  const trim=Math.min(.154,a*.098);
  for(let i=0;i<segments;i++){
    const P=(r,t)=>arc(i,r,t),Q=(r,t)=>arc(i+1,r,t);
    quad(P(0,0),Q(0,0),Q(0,depth),P(0,depth),'solid',i<segments*.54?'#9b7c66':'#796050');
    quad(P(trim,depth),Q(trim,depth),Q(0,depth),P(0,depth),'solid',i%3===0?'#c6af96':stone);
    quad(P(trim,0),Q(trim,0),Q(trim,depth),P(trim,depth),'solid',i<2||i>segments-3?shade:cream);
    quad(P(trim*.61,depth+.009),Q(trim*.61,depth+.009),Q(trim*.474,depth+.009),P(trim*.474,depth+.009),'solid','#947560');
  }
  if(!pointed)block(u,y+b+rise-.045,depth*.55,.191,trim+.145,depth*1.1,sandLight,snow)
}
function streetElevation(wall,w,h,kind,col,high,rng){
  const {p,surface,block,rod,ledge}=wall;
  const [W,H]=sizes[kind],sx=w/W,sy=h/H;
  const ven=kind==='venezia',fort=kind==='forte',terra=kind==='terra',salon=kind==='salon',grand=salon||kind==='arcade';
  const roma=kind==='roma',canal=kind==='canal';
  const n=ven?6:terra?2:canal?4:roma?5:3, bay=w/n;
  const axis=i=>bay*(i+.5)-w/2;
  const ground=ven?5.72:grand?5.5:fort||terra?5:roma?5.61:canal?3.73:3.67;
  // Project a selected detail with its own painted trim intact.
  function relief(u,b,a,B,d){
    const v=Y=>levelArcade&&Y>=ground?(h-Y)/(h-ground)*(1-ground/H):1-Y/h;
    const uv=[.5+(u-a*.5)/w,v(b+B),.5+(u+a*.5)/w,v(b)];
    surface(u,b,d,a,B,kind,col,uv,4);
    for(let side of [-1,1]){
      let x=u+side*a*.5;
      quad(p(x,b+B),p(x,b+B,d),p(x,b,d),p(x,b),'solid',side>0?'#ab9680':'#c6af9a')
    }
    quad(p(u-a*.5,b+B),p(u+a*.5,b+B),p(u+a*.5,b+B,d),p(u-a*.5,b+B,d),'solid',cream);
    quad(p(u-a*.5,b),p(u+a*.5,b),p(u+a*.5,b,d),p(u-a*.5,b,d),'solid','#836a58')
  }
  const levelArcade=kind==='arcade'&&high&&h>=15&&h<=20;
  const cabinet=high&&origin[2]===142&&((origin[0]===0&&grand)||(origin[0]===64&&(terra||fort)&&w>8))
  if(cabinet){
    const edge=levelArcade?ground:ground*sy
    surface(0,edge,0,w,h-edge,kind,col,[0,0,1,1-ground/H],4)
    sottoportico(wall,w,h,n,edge,kind,col)
  }else if(levelArcade){
    surface(0,0,0,w,ground,kind,col,[0,1-ground/H,1,1],4);
    surface(0,ground,0,w,h-ground,kind,col,[0,0,1,1-ground/H],4)
  }else surface(0,0,0,w,h,kind,col,undefined,4);
  if(ven){
    for(let j=0;j<3;j++){
      const level=(H-5.02-j*4.94)*sy;
      ledge(0,level-.141,w-.033,.211,.149,cream);
      if(!high)continue;
      for(let i=-3;i<=3;i++){
        const x=i*1.6*sx;
        block(x,level+.641*sy,.082,.19*sx,2.261*sy,.189,'#e5d8c7');
        block(x,level+2.632*sy,.096,.325*sx,.148,.247,sandLight,snow)
      }
      const sheet=(x,width,d)=>{
        const u=x*sx,b=width*sx;
        ledge(u,level-.103,b+.031,d+.034,.119,cream);
        rail(wall,u,level,b,d,.798*sy,kind,[.5+(u-b*.5)/w,1-(level+.798*sy)/h,.5+(u+b*.5)/w,1-level/h],cream)
      };
      sheet(0,9.562,.361);
      for(let s of [-1,1])sheet(s*6.54,1.26,.474);
    }
    if(high){
      for(let i=0;i<3;i++)porch(wall,(i-1)*3.2*sx,0,1.405*sx,3.439*sy,1.493*sy,.408,'#eddfca',12,true);
      for(let j=0;j<=3;j++){
        const x=(j-1.5)*3.2*sx;
        drum(...p(x,0,.147),.171,3.53*sy,.147,'#decbb1',8);
        for(let y of [.017,.141,3.205,3.424])block(x,y*sy,.148,.42,.13,.436,sandLight,snow)
      }
    }
    return
  }
  const levels=fort?2:terra||roma?2:3, level=(H-ground)/levels;
  const sill=(i,j)=>{
    const base=fort?(j===0?11.69:6.756):H-((j+1)*level-.16);
    const bottom=base+(fort?0:terra?.394:roma?.7:salon&&j!==1?.784:.366);
    const u=axis(i),b=levelArcade?ground+(bottom-ground)*(h-ground)/(H-ground):bottom*sy;
    const a=(fort?2.405:terra?1.948:1.753)*sx;
    const paneH=fort?2.94:salon?(j===0?2.021:2.69):roma?(j===0?1.773:2.995):terra?2.947:level*.567;
    if(fort){
      if(i===0)ledge(0,b-.092,w-.04,.196,.115,sandLight);
      if(high)relief(u,b,1.969*sx,.923*sy,.059);
      return
    }
    ledge(u,b-.087,a,.214,.106,sandLight,high);
    const patio=salon||roma&&j===1||(!terra&&(j===1&&i%2===0||j===2&&i%2===1));
    if(!high)return;
    if(!salon&&!roma){
      const shift=(terra?.76:canal&&j===1?.638:0);
      const width=terra?1.576:1.253;
      for(let s of [-1,1]){
        const shutter=width*.441*sx;
        relief(u+s*((width*.5+.076)*sx+shutter/2),b,shutter,(paneH-shift*.44)*sy,.082+.04*rng())
      }
    }
    if(j>0&&(!canal||j!==1))ledge(u,b+(paneH+.42)*sy,a+.17,.142,.084);
    if(patio){
      const d=salon&&i===1?.584:.412;
      const wide=(salon?(j===1?2.27:i===1&&j===2?3.49:1.54):roma?1.563:2.04)*sx;
      const yp=levelArcade?ground+(base-ground)*(h-ground)/(H-ground):base*sy, height=.774*sy,stone=(salon&&j!==1)||canal||roma;
      ledge(u,yp-.108,wide+.124,d+.058,.124,sandLight);
      const mat=stone?'railing':'ironBalcony';
      const decorated=salon&&j===1||!salon&&!canal&&!roma;
      rail(wall,u,yp,wide,d,height,decorated?kind:mat,decorated?[.5+(u-wide*.5)/w,1-(yp+height)/h,.5+(u+wide*.5)/w,1-yp/h]:undefined,stone?sandLight:'#432f26');
      for(let s of [-1,1]){
        const x=u+s*(wide/2-.169);
        rod(x,yp-.441,.01,x,yp-.115,d*.881,.074,'#bba68e')
      }
    }
  };
  for(let j=0;j<levels;j++)for(let i=0;i<n;i++)sill(i,j);
  if(terra&&high){
    ledge(0,5.026*sy,w-.52,.592,.146);
    rail(wall,0,5.165*sy,w-.654,.531,.79*sy,'ironBalcony')
  }
  const streetScale=levelArcade?1:sy;
  if(grand||roma){
    ledge(0,ground*streetScale-.124,w-.038,.212,.136,sandLight);
    if(high)ledge(0,ground*streetScale+.041,w-.021,.274,.085,cream,false)
  }
  if(!high||cabinet)return;
  const stone=fort?'#c4ab8c':'#e5d5be';
  for(let i=0;i<n;i++){
    const a=(grand?3.226:terra?2.942:fort?2.526:roma?2.22:canal?2.245:2.454);
    const rise=a*.452,base=ground-(grand?.646:fort||terra?1.659:roma?1.041:.476)-rise;
    const d=grand?.58:fort?.221:.177;
    const x=axis(i);
    porch(wall,x,0,a*.5*sx,base*streetScale,rise*streetScale,d,stone,grand?14:10);
    if(!grand)for(let s of [-1,1])block(x+s*(a*sx*.5+.057),.012,d/2,.114,base*sy,d,stone);
    if(salon||roma){
      const a=bay*.966,b=ground*sy+.382;
      relief(x,b,a*.122,h-b-.33,.107)
    }
  }
  if(grand){
    for(let i=0;i<=3;i++){
      const x=(i-1.5)*bay+(i===0?.1:i===3?-.1:0);
      drum(...p(x,0,.297),.217*sx,3.411*streetScale,.175*sx,sandLight,9);
      for(let v of [0,.16,3.188,3.341]){
        const a=v===0||v>3.32?.623:.492;
        block(x,streetScale*v,.294,a*sx,.131*streetScale,.561,sandLight,cream)
      }
    }
    for(let i=0;i<3;i++)ledge(axis(i),.03,bay-.464,.771,.093,'#b7a791')
  }
  if(!salon&&!fort&&!terra&&(canal||rng()<.451))shopSign(wall,w*.5-.36,(ground-.812)*sy)
}

// Closed, capped hipped roof, with a shallow snow lip, concealed gutters
// and geometric dormers extending back into the slope.
function hipRoof(x,y,z,w,d,rise,detail=true,slate=false){
  const a=w/2,b=d/2,e=a*(slate?.694:.637),base=y+.123;
  box(x,y-.101,z,w,.224,d,'#7c5f4e','#ede4d3');
  floorAt(x,y-.1,z,w,d,'solid','#523d32');
  for(let s of [-1,1]){
    const Z=z+s*b,u=x+s*a;
    quad([x-e,y+rise,z],[x+e,y+rise,z],[x+a,base,Z],[x-a,base,Z],'tiles',slate?[.602,.588,.617]:s>0?.984:.881,0,[0,0,w/9,.831]);
    quad([u,base,z-b],[u,base,z+b],[x+s*e,y+rise,z],null,'tiles',slate?[.559,.553,.606]:s>0?.867:.939);
    if(detail){
      beam(x-a,base,Z,x+a,base,Z,.084,'#675344',5);
      beam(x-a,base+.06,Z,x+a,base+.06,Z,.062,snow,5);
      for(let q of [-1,1]){
        beam(x+a*q,base,Z,x+q*e,y+rise,z,.065,'#f2ebdf',5)
      }
    }
  }
  beam(x-e,y+rise,z,x+e,y+rise,z,.104,snow,5)
}
function roofWindow(wall,x,base,t,w,h,depth,detail){
  const {p,surface,block,rod}=wall;
  // The cheek walls, triangular tympanum and two snow-covered roof faces
  // meet the main slope. No floating card or unbacked dormer.
  const shoulder=base+h*.603, half=w*.37;
  const back=t-depth;
  block(x,base,t-depth*.5,half*2,h*.615,depth,'#a7896b');
  for(let a of [t,back])quad(p(x-half,shoulder,a),p(x,base+h*.947,a),p(x+half,shoulder,a),null,'solid','#a48f79');
  surface(x,base,t+.018,w,h,'dormer');
  for(let s of [-1,1]){
    const u=x+w*s*.468;
    quad(p(x,base+h,back),p(u,shoulder,back),p(u,shoulder,t+.117),p(x,base+h,t+.117),'tiles',s>0?.976:.903);
    if(detail){
      rod(x,base+h-.073,t+.061,u,shoulder-.041,t+.061,.079,'#533a2d');
      rod(x,base+h+.018,t+.073,u,shoulder+.042,t+.073,.063,snow);
      rod(u,shoulder,back,u,shoulder,t+.127,.04,'#80644f');
    }
  }
}
function chimney(x,y,z,h,w,rich){
  box(x,y,z,w,h,w*.924,'#b79f89',sandLight);
  if(rich){
    box(x,y+.324,z,w+.133,.168,w+.126,'#766459',cream);
    box(x,y+h-.252,z,w+.079,.122,w+.05,'#795f50',sandLight);
    for(let j=0;j<3;j++)box(x+w*(j-1)*.236,y+h,z,w*.054,.206,w*.825,umber);
  }
  box(x,y+h+(rich?.169:0),z,w+.166,.131,w+.126,'#635044',snow);
  if(rich)box(x,y+h+.31,z,w+.061,.04,w+.069,snow)
}
function mansard(x,y,z,w,d){
  // A steep lower roof slope and a shallow cap share one break line.
  const a=w/2,b=d/2,A=a*.706,B=b*.672;
  const h=3.751;
  for(let side=0;side<4;side++){
    const sideway=side%2,s=side>=2?-1:1;
    const step=sideway?a:b, bound=sideway?b:a,run=sideway?B:A;
    const wall=cityWall(x+(sideway?s*step:0),y,z+(sideway?0:s*step),side),{p,block,rod,surface,ledge}=wall;
    const over=(sideway?A:B)-step;
    quad(p(-run,h,over),p(run,h,over),p(bound,0),p(-bound,0),'tiles',[.531,.545,.567]);
    quad(p(-run,h,over),p(run,h,over),p(0,h+.531,-step),null,'tiles',.99);
    rod(-run,h,over,run,h,over,.071,'#9e8c79');
    rod(-run,h+.064,over,run,h+.064,over,.047,snow);
    rod(-bound,.072,0,-run,h,over,.055,sandLight);
    ledge(0,.018,bound*2,.084,.122,sandLight);
    if(side===0){
      // A shallow parapet with the original stonework, made volumetric.
      const depth=.155;
      surface(0,0,depth,w,1.21,'attic',1,[0,.748,1,1]);
      block(0,0,-.315,w,1.183,.894,'#b19d84',cream);
      for(let k=0;k<3;k++){
        const mid=k===1,center=(k-1)*w*.294,top=mid?4.8:3.489;
        const width=mid?2.544:1.922;
        const from=.5+(center-width*.5)/w, to=.5+(center+width*.5)/w;
        const cover=mid?3.562:2.674;
        const D=mid?2.217:1.765;
        block(center,1.137,-D*.5,width*.792,cover-1.137,D,'#aa937c');
        surface(center,1.152,.087,width,top-1.152,'parisGables',1,[from,1-top/4.8,to,.76]);
        for(let q of [-1,1]){
          const outer=center+width*.444*q;
          const peak=mid?4.352:3.393;
          quad(p(center,peak,-D),p(outer,cover,-D),p(outer,cover,.018),p(center,peak,.018),'tiles',.962);
          quad(p(outer,cover,.028),p(center,peak,.028),p(center,cover,.028),null,'solid','#b8a388');
          rod(outer,cover+.062,.1,center,peak+.055,.1,.052,cream)
        }
      }
      const top=1.574;
      quad(p(-w*.249,.02,.26),p(w*.249,.02,.26),p(0,top,.26),null,'solid','#947e69');
      surface(0,0,.287,w*.491,top,'parisGables',1,[.2545,1-top/4.8,.7455,1]);
      for(let s of [-1,1]){
        quad(p(0,top,.238),p(w*.245*s,.013,.238),p(w*.245*s,.013,-.557),p(0,top,-.557),'solid',sandLight);
        rod(0,top+.024,.316,w*.245*s,.052,.316,.042,cream)
      }
    }else{
      for(let x of [-.403,.403])roofWindow(wall,x*bound,.24,-.124,2.062,2.586,1.791,true)
    }
  }
}
function topLoggia(x,y,z,w,d,small){
  const a=w/2,b=d/2;
  const height=small?2.423:2.982;
  const inset=small?.196:.771;
  for(let side=0;side<4;side++){
    const across=side%2,s=side>=2?-1:1;
    const span=across?d:w;
    const wall=cityWall(x+(across?s*a:0),y,z+(across?0:s*b),side);
    const {p,block,surface,ledge}=wall;
    if(!small){
      const count=5;
      for(let k=0;k<=count;k++){
        const u=(span-.568)*(k/count-.5);
        block(u,.21,0,k===0||k===count?.469:.168,height-.412,.24,'#af9882',cream);
        block(u,.193,0,.367,.131,.347,sandLight);
        block(u,height-.412,0,.376,.141,.322,sand)
      }
    }
    if(small){
      lucerna(wall,span,height,inset,y>27,side)
    }else if(side===0){
      surface(0,0,-inset,w-2*inset,height,'loggia');
    }else{
      const width=span-2*inset,bays=small?2:3;
      for(let i=0;i<bays;i++){
        const k=small?i===0?0:1:(2*i+1+side)%7;
        surface((i+.5-bays*.5)*width/bays,0,-inset,width/bays,height,'courtyard',[.78,.607,.507],[k/8,.003,(k+1)/8,.331]);
      }
    }
    if(!small)ledge(0,.036,span,.192,.185,cream)
  }
  floorAt(x,y+.055,z,w,d,'solid','#96785f');
  floorAt(x,y+height-.243,z,w+.275,d+.275,'solid','#462e26');
  box(x,y+height-.29,z,w+.276,.228,d+.276,'#765542',cream);
  coppi(x,y+height-.047,z,w+(small?.289:.866),d+(small?.261:.927),small?1.73:3.586)
}
function tuscanTower(x,y,z,w,d){
  // Two open lancets on each side of the bell chamber.
  const a=w*.398, H=3.733;
  box(x,y,z,2*a+.26,.203,2*a+.26,sand,cream);
  for(let side=0;side<4;side++){
    const s=side>=2?-1:1;
    const wall=cityWall(x+(side%2?s*a:0),y,z+(side%2?0:s*a),side);
    const {block,p,ledge}=wall;
    for(let sign of [-1,1]){
      porch(wall,sign*a*.448,.181,a*.361,1.976,.829,.166,'#c9ae8d',10);
      block(sign*a*.941,.167,0,a*.296,3.266,.297,'#bda080');
      block(sign*a*.891,2.681,0,a*.261,.559,.312,'#bda080')
    }
    drum(...p(0,.14,.027),.117,2,.129,'#c8b394',7);
    block(0,2.232,0,.303,.667,.338,'#aa8b72');
    block(0,2.061,.01,.376,.139,.364,sandLight);
    block(0,3.021,0,a*2,.562,.333,'#d0b9a0');
    ledge(0,3.36,2*a+.407,.281,.149,sandLight)
  }
  for(let q of [-1,1]){
    const X=x+q*a*.448;
    beam(X,y+1.355,z,X,y+3.427,z,.072,'#483527');
    for(let [h,r,v,t,c] of [[2.064,.41,.139,.28,'#5a4432'],[1.308,.484,.776,.41,'#775d42'],[1.086,.61,.239,.469,'#644329'],[1.041,.637,.074,.621,'#ccb17b'],[.874,.096,.224,.114,'#49301e']])
      drum(X,y+h,z,r,v,t,c,10)
  }
  coppi(x,y+3.558,z,2*a+.912,2*a+.912,1.815);
  beam(x,y+4.761,z,x,y+6.138,z,.031,umber)
}
function house(x,z,kind,w,h,d=12,y=0,detail=1,tone=1,frontSide){
  w=w||sizes[kind][0]; h=h||sizes[kind][1];
  const c=z-d/2,b=y+h;
  const rng=randomStream((Math.imul(Math.round((x+origin[0])*73),12163)^Math.imul(Math.round((z+origin[2])*79),3943))>>>0);
  const palette=tint(tone), salon=kind==='salon',fort=kind==='forte'&&detail&&w>8;
  const campanile=kind==='forte'&&w<7;
  const street=!detail&&kind==='arcade'&&Math.abs(x)>15&&Math.abs(x)<26&&z>20&&z<110;
  const facing=frontSide??(street?(x>0?3:1):0);
  footprint(x,c,w,d,b,'building',y);
  // Small, seeded setbacks keep walls in adjoining parcels distinct,
  // including party walls between two houses on the same street.
  const setback=.014+.012*rng();
  const a=w*.5-setback, f=d*.5-setback;
  for(let side=0;side<4;side++){
    const across=side%2,s=side>=2?-1:1,L=2*(across?f:a);
    const wall=cityWall(x+(across?s*a:0),y,c+(across?0:s*f),side);
    const col=palette.map(k=>k*(side===facing?1:side===1?.861:side===3?.944:.913));
    if(side===facing&&!campanile)streetElevation(wall,L,h,kind,col,detail||street,rng);
    else{
      const style=kind==='forte'||kind==='venezia'||kind==='roma'?1:0;
      const wash=kind==='terra'?[.954,.817,.731]:kind==='arcade'?[.91,.956,.956]:kind==='canal'?[.966,.946,.913]:kind==='forte'?[.892,.838,.784]:[1,.987,.985];
      courtyard(wall,L,h,col.map((k,i)=>k*(i===0?.976:.997)*(.53+.47*wash[i])),rng,detail,side===(facing+2)%4,style,kind)
    }
    const {ledge,block}=wall;
    if(side!==facing)ledge(0,.158,L,.063,.084,'#a89382',false);
    if(detail||street&&side===facing){
      ledge(0,h-.411,L-.072,.112,.106,sandLight);
      ledge(0,h-.119,L,.177,.114,cream);
      for(let dx of [-1,1]){
        const pos=dx*(L*.5-.11);
        block(pos,.024,.035,.199,h-.113,.081,kind==='terra'?'#d2b89a':'#cebaa3',cream)
      }
    }else ledge(0,h-.234,L-.02,.122,.123,sandLight,false);
  }
  const rich=detail||street;
  if(rich)shadow(x,y,z,w*1.39,4.23);
  if(salon){
    mansard(x,b,c,w,d);
    for(let s of [-1,1])chimney(x+s*w*.433,b,c+d*.291,3.866,.433,true)
  }else if(campanile){
    hipRoof(x,b,c,w+.012,d+.016,.298,false);
    tuscanTower(x,b+.181,c,w,d)
  }else if(fort){
    topLoggia(x,b,c,w,d,false);
    topLoggia(x-w*.087,b+4.928,c+.329,w*.382,d*.439,true);
    // A second rise behind the street loggia and a lower, off-centre attic.
    const cx=x+.196;
    topLoggia(cx,b+7.661,c-1.17,w*.354,d*.416,true);
    beam(cx,b+10.5,c-1.17,cx,b+12.237,c-1.17,.032,umber);
    chimney(x-w*.389,b+3.081,c+4.01,2.513,.413,true);
    chimney(x+w*.369,b+4.002,c+1.455,2.86,.448,true)
  }else{
    const coveredTerrace=detail&&kind==='terra'&&h>18;
    if(coveredTerrace){
      const wall=cityWall(x,b,c+f,0),{block,ledge,surface}=wall;
      const ht=2.618;
      block(0,0,-d*.5,w-.109,ht,d-1.693,'#b07e61',sandLight);
      surface(0,0,-.802,w-.111,ht,'loggia',.939,[.351,0,.99,1]);
      ledge(0,-.093,w,.57,.174);
      rail(wall,0,.062,w-.127,.448,.949,'ironBalcony');
      for(let i=0;i<4;i++){
        const u=(w-.399)*(i/3-.5);
        block(u,.029,.304,.273,ht,.286,sandLight);
        block(u,ht-.231,.316,.418,.131,.416,sand);
        block(u,0,.337,.369,.872,.384,'#ccb295')
      }
      coppi(x,b+ht,c,w+.58,d+1.215,3.262);
      roofWindow(cityWall(x,b+ht,z,0),1.284,.458,-.857,2.499,2.444,2.834,true);
      chimney(x-w*.317,b+ht,c+.911,3.599,.519,true);
      return
    }
    const rise=Math.min(w*.176,2.412)*(.831+.255*rng());
    const e=rich?.296:.086;
    hipRoof(x,b,c,w+e,d+e,rise,rich);
    const count=rich?2:rng()<.451?2:1;
    for(let i=0;i<count;i++){
      const px=x+w*(i>0?.369:-.391),pz=c+d*(rng()-.45)*.474;
      chimney(px,b,pz,rise+.342+rng()*.610,.49+.175*rng(),rich)
    }
    if(!rich&&rng()>.313){
      const side=rng()<.5?-1:1;
      const wall=cityWall(x,b,c+side*f,side<0?2:0);
      for(let dx of [-1,1])roofWindow(wall,w*.227*dx,.198,-.445,1.717,rise*.781,f*.663,false)
    }
    if(rich&&kind!=='venezia'){
      for(let s of [-1,1])for(let dx of [-1,1]){
        const wall=cityWall(x,b,c+s*f,s<0?2:0);
        const width=clamp(w*.142,1.274,2.197);
        const rh=Math.min(1.819,rise*.727),base=.241;
        roofWindow(wall,w*.228*dx,base,-.512,width,rh,f*.679,detail)
      }
    }
    if(detail&&kind==='venezia'){
      for(let s of [-1,1]){
        const Z=c+f*s;
        for(let i=-8;i<=8;i+=s>0?1:2){
          const u=x+i*w/17;
          if(i%8===0){
            box(u,b,Z,.411,1.325,.385,sandLight,cream);
            drum(u,b+1.324,Z,.361,.972,.014,'#a9917e',6)
          }else{
            beam(u,b+.032,Z,u,b+.445,Z,.137,sandLight,4);
            drum(u,b+.448,Z,.24,.571,0,cream,4)
          }
        }
      }
    }
    if(rich&&kind==='roma'){
      for(let s of [-1,1]){
        const wall=cityWall(x,b,c+s*f,s<0?2:0);
        for(let j=-2;j<=2;j++){
          const u=j*w*.192;
          wall.surface(u,.155,.102,w*.192,.731,'railing');
          wall.block(u-w*.096,.148,.072,.291,.798,.284,sandLight,snow);
        }
        wall.block(0,.843,.082,w,.093,.344,cream,snow)
      }
    }
  }
}

// Mountain village. Turning a ridge exchanges only the roof axes. Floor
// plans, windows and the position of the front door stay tied to the street.
function chalet(x,y,z,w,h,k,turned=false){
  const d=w*1.2,c=z-d*.5,b=y+h;
  const rng=randomStream((Math.round(1733*x)^Math.round(76489*z)^6219)>>>0);
  const inn=z>-.25;
  footprint(x,c,w,d,b);
  const wall=cityWall(x,y,z,0),{surface,ledge,block,rod}=wall;
  const timber=k?'#563222':'#75503b';
  const cut=.337, shop=inn||rng()>.683;
  const boutique=inn&&turned, privateLodge=inn&&!turned&&k;
  const tone=inn?1:.919+.111*rng();
  if(shop){
    surface(0,h*cut,0,w,h*(1-cut),'wood'+k,tone,[0,0,1,1-cut],4);
    if(privateLodge&&!inn){
      surface(0,0,0,w,h*cut,'wood'+k,tone,[0,1-cut,1,1],4);
      surface(0,0,.026,w*.263,h*.326,'courtyard',[.975,.872,.754],[.127,.337,.248,.664],4)
    }else if(boutique){
      surface(0,0,0,w,h*cut,'salon',tone,[0,.749,1,1],4);
      oriel(x+w*.456,y+h*cut+.079,z+.053)
    }else surface(0,0,0,w,h*cut,'cottageInn',tone,undefined,4);
    ledge(0,h*cut-.079,w,.287,.132,timber);
    if(inn&&!boutique)for(let u of [-w*.303,0,w*.303]){
      const a=w*(u===0?.073:.131),base=h*cut*.632;
      porch(wall,u,0,a,base,h*cut*.112,.149,'#b69168',8);
      for(let s of [-1,1])block(u+s*(a+.056),0,.067,.119,base,.143,'#875638');
      if(!u)ledge(u,.05,a*2+.27,.332,.076,'#bda689');
      else ledge(u,h*.052,a*2+.31,.177,.079,timber);
    }
    if(boutique)for(let i=-1;i<=1;i++)porch(wall,w*i/3,0,w*.131,h*.231,h*.087,.182,'#d3b893',10);
    if(inn)shopSign(wall,w*.472,h*.261)
  }else{
    surface(0,0,0,w,h,'wood'+k,tone,undefined,4);
    surface(0,0,.016,w*.286,h*.326,'courtyard',[.966,.882,.756],[.127,.337,.248,.664],4)
  }
  for(let j=0;j<2;j++){
    const base=(1-(232+j*222)/840)*h;
    const wRail=k===1?w*.927:(k===2&&j?0:j===1||k===2?w*.916:w*.411),hRail=h*.088,dRail=k?.756:.594;
    if(!wRail)continue;
    ledge(0,base-.083,wRail+.127,dRail+.063,.132,timber);
    const railUV=[.5-wRail/(w*2),(154+j*222)/840,.5+wRail/(w*2),(220+j*222)/840];
    if(!inn){
      surface(0,base,dRail,wRail,hRail,'raffle',tone,[0,0,wRail/2.43,1]);
      if(z>-16)silkBow(...wall.p(0,base+hRail,dRail+.11),.61);
      for(let s of [-1,1])block(s*wRail*.5,base,dRail*.5,.094,hRail,dRail,timber,snow);
      continue
    }
    alpineRail(wall,base,wRail,dRail,hRail,true);
    for(let s of [-1,1]){
      const q=s*wRail*.416;
      rod(q,base-.391,.016,q,base-.075,dRail*.906,.066,umber);
      if(k===1||k===2&&j===0)block(q,base,.676,.094,h*.264,.094,'#694328')
    }
    for(let i=-1;i<2;i++){
      const u=i*w*.332, bottom=h*(1-(176+j*222)/840);
      ledge(u,bottom-.041,w*.177,.142,.075,'#6e4932');
      for(let s of [-1,1])block(u+w*.074*s,bottom,.037,.049,h*.158,.076,'#74503a');
      if(!k&&i&&j===0)ledge(u,bottom+h*.169,w*.267,.179,.084,timber)
    }
  }
  for(let i of [1,2,3]){
    const s=i===1?1:-1,side=i!==2;
    const wall=cityWall(x+(side?s*w*.5:0),y,side?c:z-d,i);
    const a=side?d:w;
    courtyard(wall,a,h,k?[.96,.898,.793]:[1.007,.998,.973],rng,inn,i===2,k?2:0);
    wall.ledge(0,h*.341,a,.117,.121,timber);
    wall.ledge(0,h*.666,a,.142,.134,timber);
    if(inn)for(let s of [-1,1])wall.block(s*(a/2-.077),.078,.035,.115,h-.084,.084,timber)
  }
  const A=turned?d:w,B=turned?w:d;
  const rise=w*(turned?.358:.379);
  const top=cityWall(x,b,c,turned?1:0);
  const P=top.p,L=A*.5,D=B*.5;
  const ext=turned?.486:inn?.241:.178,front=turned?.127:.448;
  const fall=rise*ext/L;
  for(let s of [-1,1]){
    const outer=s*(L+ext), end=s*(D+front);
    // Snow slab, timber soffit and exposed end caps.
    quad(P(0,rise+.146,-D-front),P(outer,-fall+.146,-D-front),P(outer,-fall+.146,D+front),P(0,rise+.146,D+front),'shingle',s<0?1:.979);
    quad(P(0,rise-.077,-D-front),P(outer,-fall-.077,-D-front),P(outer,-fall-.077,D+front),P(0,rise-.077,D+front),'solid','#573525');
    quad(P(outer,-fall+.146,-D-front),P(outer,-fall+.146,D+front),P(outer,-fall-.077,D+front),P(outer,-fall-.077,-D-front),'solid','#6e4932');
    top.rod(outer,.159-fall,-D-front,outer,.159-fall,D+front,.089,snow,5);
    top.rod(outer,-.033-fall,-D-front,outer,-.033-fall,D+front,.091,umber);
    for(let q of [-1,1]){
      const u=q*(L+ext);
      quad(P(0,rise+.146,end),P(u,-fall+.146,end),P(u,-fall-.077,end),P(0,rise-.077,end),'solid','#7b5541');
      top.rod(0,rise,end,u,-fall,end,.123,'#4c2f23',5);
      top.rod(0,rise+.177,end,u,.177-fall,end,.091,snow,5);
      if(inn){
        top.rod(.822*u,.172*rise,s*D,.822*u,.172*rise,end,.119,timber);
        top.rod(.517*u,.442*rise,s*D,.517*u,.442*rise,end,.116,timber)
      }
    }
    const T=D*s;
    quad(P(-L,0,T),P(0,rise,T),P(L,0,T),null,'solid','#643e2a');
    top.surface(0,-.018,T+s*.016,A,rise,'gable',s>0?1:.91);
    top.block(0,-.079,T,.999*A,.129,.146,timber);
    top.block(0,rise*.112,T+s*.079,A*.164,.096,.228,timber,snow);
    alpineTrim(top,s,D,A,rise,inn&&!turned||z>-17&&!turned);
    if(inn)for(let q of [-1,1])top.block(q*A*.073,rise*.139,T+s*.053,.077,rise*.353,.147,'#4e3324');
    if(turned){
      const slope=cityWall(x,b,c+s*L,s===1?0:2);
      for(let q of [-1,1])roofWindow(slope,q*w*.222,.236,-.486,w*.198,1.504,L*.626,inn);
    }
  }
  top.rod(0,rise+.137,-D-front,0,rise+.137,D+front,.118,snow,6);
  const chimneyH=rise*(turned?1.25:.967)
  chimney(x-w*.25,b,z-2,chimneyH,.548,inn);
  if(inn||z>-16)woodsmoke(x-w*.25,b+chimneyH+(inn?.3:.16),z-2,1+Math.abs(x*.2));
  shadow(x,y,z,w*1.5,3.2)
}
