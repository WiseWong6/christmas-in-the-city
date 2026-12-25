// Each plate draws in its caller's current coordinate system. No image assets.
function postalBrush(ctx, w, h, W, H) {
  ctx.save()
  ctx.scale(w/W, h/H)
  ctx.lineCap='round'
  ctx.lineJoin='round'
  const path=(d, fill, stroke, width=1)=>{
    const p=typeof d==='string'?new Path2D(d):d
    if(fill){ctx.fillStyle=fill;ctx.fill(p)}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(p)}
  }
  const line=(d,stroke,width)=>path(d,null,stroke,width)
  const oval=(x,y,a,b,f,s,l)=>{
    const p=new Path2D(); p.ellipse(x,y,a,b,0,0,Math.PI*2); path(p,f,s,l)
  }
  const box=(x,y,a,b,f,s,l)=>{
    const p=new Path2D(); p.rect(x,y,a,b); path(p,f,s,l)
  }
  const grad=(x,y,X,Y,...colors)=>{
    const g=ctx.createLinearGradient(x,y,X,Y)
    colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g
  }
  const local=(x,y,angle,draw,sx=1,sy=1)=>{
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(sx,sy);draw();ctx.restore()
  }
  return {path,line,oval,box,grad,local}
}

// Varnished wood, ochre enamel and a sprinkling of snow on a Milanese tram.
function paintTram(ctx,w,h,face='side') {
  const side=face==='side', W=side?1200:250
  const {path,line,oval,box,grad,local}=postalBrush(ctx,w,h,W,325)
  const ink='#2d1d18', dark='#201b1c', ivory='#ead8ba', bright='#ffefd3'
  const paint=grad(0,163,0,295,'#ae632d','#d89748','#d49344','#b47534','#7f3f21')
  const frame=grad(0,65,0,173,'#c1a98a','#f5e5c9','#ecddc3','#bf9e7e')
  const glass=grad(0,76,0,166,'#392a2b','#74605b','#bdac95','#f1dcc1','#a48872')
  const timber=grad(0,65,0,256,'#392623','#855a42','#46291f','#6b4835')
  function windowPane(x,width,n){
    local(x,0,0,()=>{
      box(0,67,width,103,timber,ink,3)
      const g=width-9
      box(5,72,g,92,glass,dark,2)
      box(7,103,g-4,6,'#795845')
      box(7,118,g-4,3,'#82644f')
      box(6,135,g-2,29,'#473434')
      for(let j=0;j<3;j++)box(5,77+j*8,g,1.3,'#d8b59640')
      if(n%5!==2) {
        const ix=(n%3-1)*7+width*.5
        const iy=[124,114,123,131,100,101][n%6]
        oval(ix,iy,9,11,'#403331')
        oval(ix+5,iy+1,4.5,6,'#986c55')
        oval(ix-1,iy-5,n%2?11:8,5,n%4?'#382b29':'#805f46')
        path(`M${ix-15} 159 L${ix-13} ${iy+13} q13 -11 25 1 l4 ${145-iy}Z`,'#3b3033')
      }
      path(`M6 72 H${width-7} L${width-8} 105 L8 140Z`,'#fff3d71f')
      path(`M${width*.6} 72 l6 0 L17 160 H9Z`,'#ffead319')
      box(3,102,width-6,4,'#5d402e',ink,.7)
      box(4,133,width-8,3,'#473130')
      line(`M2 164 L${width-3} 164 M4 71 L4 160`,'#ddbc98',1.5)
      line(`M-3 69 L-3 170`,bright,1.8)
    })
  }
  function door(x){
    box(x-6,65,132,211,'#4f3026',ink,3)
    box(x-5,255,130,17,'#322628')
    for(let j=0;j<4;j++){
      const a=x+j*30
      box(a,68,29,184,timber,ink,2)
      box(a+4,73,21,163,grad(0,70,0,239,'#513931','#bfa387','#533b32','#362628','#614a3f'),ink,1)
      for(let y of [101,131,171]){
        box(a+3,y,23,5,'#412e27',ink,1)
        box(a+3,y,23,1,'#e6c692')
      }
      box(a+3,176,2,58,'#e1bc904c')
      line(`M${a+27} 69 v181`,j%2?'#ebd8c2':'#ac8b73',2)
      line(`M${a+5} 248 v-8 h18`,'#38231c',1)
    }
    box(x-4,253,128,3,'#e9cbab')
    box(x-6,266,132,3,'#ad947c')
  }
  if(side){
    path('M18 30 H1182 L1187 243 L1159 257 H1144 L1135 278 H1003 L974 258 H777 L747 281 H454 L416 258 H219 L195 278 H65 L55 257 L14 242Z',paint,ink,4)
    line('M18 239 L66 252 M184 274 L217 252 H420 L454 275 H745 L776 252 H978 L1007 274 M1133 252 L1180 239','#edbd7f',2.5)
    line('M196 216 H504 M196 248 H492 M694 216 H1004 M702 248 H1004','#7e492a',1.5)
    box(14,36,1172,137,frame,ink,3)
    box(14,161,1172,8,'#43281e')
    windowPane(18,31,2);windowPane(1151,31,2)
    for(let j=0;j<5;j++){
      windowPane(199+j*66,60,j+1)
      windowPane(676+j*66,60,j+8)
    }
    for(let x of [63,540,1017])door(x)
    for(const dx of [0,1200]){
      local(dx,0,0,()=>{
        for(let j=0;j<4;j++){
          box(223+j*71,174,1.8,j===3?74:42,'#74391960')
          oval(217+j*71,211,1.4,1.5,'#80502f')
        }
        box(214,184,29,16,'#e7d8b4','#704d38',1)
        box(217,186,24,9,'#cdb893')
        box(314,225,29,11,'#d7ba88','#784a32',1)
        for(let y=188;y<199;y+=3)box(218,y,20,1.2,'#81654e')
        oval(38,223,5,6,'#733327',ink,2)
        for(let j=0;j<19;j++) {
          const x=201+((j*37.7)%290),y=175+(j*19)%66
          oval(x,y,1.8+(j%3)*1.7,1.3+j%5,'#ffe1a51e')
        }
        line('M25 60 L25 236 M185 65 L185 252 M515 66 L515 250','#f6d29d',2)
      },dx?-1:1)
    }
  } else {
    box(31,257,188,50,'#302522',ink,3)
    for(const x of [31,189])box(x,279,30,43,dark,ink,2)
    path('M8 40 H242 L244 253 L222 282 H29 L6 253Z',paint,ink,4)
    box(8,35,234,137,frame,ink,3)
    windowPane(15,43,2);windowPane(66,118,4);windowPane(192,43,2)
    box(67,47,116,22,'#302a28',ink,2)
    ctx.fillStyle=ivory
    ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.font='bold 15px Georgia,serif';ctx.fillText('1   DUOMO',125,59)
    box(5,258,240,18,'#443531',ink,4)
    box(12,259,225,3,'#c4a78c')
    box(106,265,38,27,dark,ink,3)
    for(let i=0;i<10;i++)box(31,182+i*3,25,1.3,'#9d5b2e')
    line('M72 159 L153 125 M140 139 L166 113','#312a23',3)
  }
  // A curved, glinting metal roof shared by all four faces.
  path(`M3 38 Q5 5 75 3 L${W-70} 3 Q${W-5} 2 ${W-3} 38 L${W-16} 47 H16Z`,
    grad(0,3,0,47,'#efe4d9','#93857c','#71655f','#a99a90','#59443c'),ink,3)
  path(`M8 27 Q15 3 75 4 H${W-70} Q${W-5} 5 ${W-7} 29 L${W*.8} 16 L${W*.73} 21 L${W*.55} 13 L${W*.2} 26Z`,'#fff8ec86')
  for(let i=65;i<W-60;i+=92)line(`M${i} 6 l-4 29`,'#45372d6e',1.2)
  box(9,37,W-18,9,'#482d20',ink,2)
  box(9,38,W-18,1.8,'#e6cfad')
  box(10,44,W-20,4,'#5c3a28')
  ctx.restore()
}


// A carved carousel pony. Swept sections use the local tangent as the hoof-to-hock axis.
function pony(x,y,z,a,index){
 const ivory=index%3===2?'#ce864e':'#fff0ca',mane=index%2?'#784023':'#cf8e3e',saddle=['#8b2131','#304b47','#773040'][index%3];
 const gold='#e0aa53',hoof='#442d25',c=Math.cos(a),s=Math.sin(a);
 const pos=(u,v,w=0)=>[x+c*u+s*w,y+v,z-s*u+c*w];
 function sweep(points,color,n=7){
  let old;
  for(let k=0;k<points.length;k++){
   const [u,v,r,d=r,w=0]=points[k],L=points[Math.max(0,k-1)],R=points[Math.min(points.length-1,k+1)];
   const theta=Math.atan2(R[1]-L[1],R[0]-L[0]);
   const next=Array.from({length:n},(_,i)=>{
    const t=TAU*i/n;
    return pos(u-Math.cos(t)*r*Math.sin(theta),v+Math.cos(t)*r*Math.cos(theta),w+Math.sin(t)*d)
   });
   if(old)for(let i=0;i<n;i++){
    const j=(i+1)%n;
    quad(old[i],old[j],next[j],next[i],'solid',tint(color).map(v=>v*(.93+.16*Math.cos(TAU*i/n))))
   }
   old=next
  }
 }
 sweep([[-.64,.03,0],[-.51,.03,.19,.174],[-.25,0,.214,.203],[.145,-.018,.222,.196],[.39,.067,.211,.18],[.53,.094,0]],ivory,9);
 sweep([[.23,.023,.178],[.409,.19,.209,.15],[.486,.421,.146,.104],[.574,.58,.098,.085],[.664,.563,.088,.081],[.849,.423,.081,.077],[.913,.391,0]],ivory,8);
 sweep([[.199,.116,.029],[.239,.281,.077],[.34,.493,.096],[.484,.638,.084],[.643,.67,.016]],mane);
 sweep([[-.488,.075,.025],[-.74,.082,.108],[-.78,-.115,.105],[-.863,-.251,.084],[-1.074,-.302,0]],mane);
 sweep([[-.36,.114,.081,.16],[-.19,.114,.145,.242],[.08,.12,.128,.234],[.199,.196,.055,.17]],saddle,8);
 for(let side of [-1,1]){
  const w=.093*side,q=side*.16;
  sweep([[.547,.56,.041,.037,w*.65],[.503,.756,.002,.002,w]],ivory,4);
  gem3(...pos(.658,.599,w*.871),.023,hoof);
  beam(...pos(.729,.57,w),...pos(.846,.383,w),.021,saddle,4);
  beam(...pos(.765,.491,w),...pos(.163,.129,w*2.18),.012,gold,4);
  beam(...pos(-.09,.196,w*2.64),...pos(-.126,-.188,w*2.61),.021,gold,4);
  gem3(...pos(-.116,-.19,w*2.61),.048,gold);
  const paths=[[[.29,.002],[.538,-.166+q/2],[.678+q,-.284],[.648+q,-.52+q*.6]],
    [[-.407,.038],[-.379,-.226],[-.559+q,-.347],[-.68+q,-.59-q*.44]]];
  for(let [[u,v],[b,l],[k,g],[U,V]] of paths){
   sweep([[u,v,.134,.085,w],[b,l,.085,.065,w],[k,g,.061,.05,w],[U,V,.035,.041,w]],ivory,6);
   sweep([[U,V+.024,.042,.041,w],[U+.021,V-.044,.056,.053,w],[U+.056,V-.077,0,0,w]],hoof,5)
  }
 }
}
// Orbital front and back cabins. UVs cover only the enamel skin above the
// steel chassis. All rolling gear is in rail coordinates, including the flanges.
function tramGear(x,z){
 const rail=.725,wheel=.315,h=.368
 const dark='#281e1b',metal='#52413b',brass='#bd8c4a',edge='#916536'
 const L=5.396,D=1.173,snowCap='#e7ded0'
 const glassTop=2.863,lower=.528
 const end=(s,t,y,r=0)=>[x+s*(L+(.488+r)*Math.sin(t)),y,z+(D+r)*Math.cos(t)]
 const skin=(Y,H,t,u,s)=>quad(end(s,t,Y),end(s,u,Y),end(s,u,H),end(s,t,H),'tramfront',
     .914+.119*Math.sin((t+u)*.5),0,[(125-115*s*Math.cos(t))/250,(3.29-Y)/3.25,(125-115*s*Math.cos(u))/250,(3.29-H)/3.25])
 box(x,.538,z,L*2-.021,2.29,2*D-.071,'#a46e3d',metal)
 box(x,.456,z,11.366,.29,1.829,dark)
 box(x,.343,z,4.77,.35,2.176,'#473839',metal)
 for(let s of [-1,1]){
   const edgeZ=z+s*D
   const u=i=>x+(i-600)*L/582
   // Five-fold doors and the shallow reveal surrounding each glazed panel.
   face(x,lower,edgeZ,2*L,glassTop-lower,'tramside',.97,0,s>0?0:Math.PI,[18/1200,(3.29-glassTop)/3.25,1182/1200,(3.29-lower)/3.25])
   for(const [v,r] of [[.615,.034],[1.607,.033],[2.674,.028],[2.828,.045]]){
     for(const [a,b] of v>2.6?[[19,1181]]:[[21,64],[183,542],[658,1017],[1136,1179]])
       beam(u(a),v,edgeZ+.014*s,u(b),v,edgeZ+.014*s,r,v===1.607?'#603f2c':v>2.7?dark:edge,6)
   }
   for(const i of [63,540,1017]){
      for(let j=0;j<=4;j++){
        const X=u(i+j*30)
        box(X,.761,edgeZ+.018*s,.034,1.86,.04,j===0||j===4?'#40281e':'#754632',brass)
        if(j===1||j===3)beam(X,1.107,edgeZ+s*.049,X,1.642,edgeZ+s*.049,.0134,brass)
      }
      box(u(i+60),.473,edgeZ-s*.055,1.208,.093,.19,dark,'#78645c')
      box(u(i+60),.566,edgeZ+.035*s,1.152,.035,.042,'#997254','#d1b282')
   }
   for(const a of [199,676]){
    for(let j=0;j<5;j++){
      for(let d of [0,60])box(u(a+66*j+d),1.633,edgeZ+.013*s,.025,.994,.038,'#715343',brass)
    }
    box(u(a+153),1.673,edgeZ+.011*s,3.03,.018,.056,'#c9a862','#fcecc5')
   }
   for(let j=0;j<16;j++){
     const t=j*Math.PI/16,u=(j+1)*Math.PI/16
     skin(glassTop,lower,t,u,s)
     for(let k=0;k<6;k++){
       function pt(t,v){
         const a=v*Math.PI/12
         return [x+s*(L+.5*Math.sin(t)*Math.cos(a)),glassTop+.404*Math.sin(a),z+1.219*Math.cos(t)*Math.cos(a)]
       }
       quad(pt(t,k),pt(u,k),pt(u,k+1),pt(t,k+1),'solid',k<=1?'#85756b':k<=2?'#afa192':snowCap)
     }
     for(const [y,r,C] of [[.562,.093,metal],[.646,.026,'#b9a88d'],[1.6,.042,'#503328'],[2.78,.028,brass],[2.875,.064,'#563f33']])
        beam(...end(s,t,y,.012),...end(s,u,y,.012),r,C,6)
     if([0,5,11,15].includes(j))beam(...end(s,u,.689,.02),...end(s,u,2.73,.02),.029,'#815d38',6)
     quad(end(s,t,.526),end(s,u,.526),[x+s*L,.517,z],null,'solid','#37261e')
   }
   // A rounded brass housing with convex opal headlamp and twin markers.
   const head=(v,y,r,gap)=>{
     function ring(i,R,g){return [x+s*(L+gap+g),y+R*Math.sin(i*Math.PI/8),z+v+R*Math.cos(i*Math.PI/8)]}
     for(let i=0;i<16;i++)for(const [a,b,k,q,C] of [[0,.124,1.02,1,dark],[.124,.139,1,.93,'#d8ad70'],[.139,.152,.93,.793,'#6a472a'],[.152,.188,.793,0,v?'#af4129':s>0?'#fff3c8':'#ccac6f']])
       quad(ring(i,k*r,a),ring(i+1,k*r,a),ring(i+1,q*r,b),ring(i,q*r,b),'solid',C)
   }
   head(0,1.142,.219,.436)
   for(const m of [-1,1])head(m*.84,.963,.068,.251)
   const A=x+s*(L+.46)
   box(A,.465,z,.25,.161,.34,'#614c41',dark)
   beam(A,.439,z,A+s*.401,.439,z,.082,dark,8)
   box(A+s*.412,.345,z,.084,.18,.279,dark,metal)
   // Both axle sets are rigid, but every wheel has its own rolling frame.
   const bogie=x+s*3.129
   for(const m of [-1,1]){
     const X=bogie+m*.759
     beam(X,h,z-.816,X,h,z+.816,.097,'#57483e',8)
     const pt=(j,r,d)=>{
       const a=j*TAU/16-x/wheel
       return [X+r*Math.cos(a),h+r*Math.sin(a),z+d]
     }
     for(let f of [-1,1])for(let j=0;j<16;j++){
       const profile=[[.095,1],[.108,.8],[.104,.63],[.071,.57],[.077,.31],[.13,.25],[.133,0]]
       const at=(i,rr,d)=>pt(i,rr*wheel,(rail+d)*f)
       quad(at(j,1,-.097),at(j+1,1,-.097),at(j+1,1,.095),at(j,1,.095),'solid','#443535')
       for(let k=0;k<profile.length-1;k++){
         const [d,r]=profile[k],[D,R]=profile[k+1]
         quad(at(j,r,d),at(j+1,r,d),at(j+1,R,D),at(j,R,D),'solid',[j%3?'#675245':'#806856','#2f2421','#906f54',j%4?'#251e1b':'#49342c','#624c37','#372c26'][k])
       }
     }
   }
   for(const m of [-1,1]){
     const Z=z+m*.944
     box(bogie,.417,Z,2.136,.241,.195,dark)
     box(bogie,.318,Z,1.312,.091,.107,'#3f302b',metal)
     for(let j=0;j<4;j++)box(bogie,.374+j*.051,Z+m*.137,.581-j*.043,.043,.189,j%2?metal:dark)
     for(let j of [-1,1]){
       box(bogie+j*.752,.296,Z,.322,.229,.156,'#392c27','#625046')
       gem3(bogie+j*.752,.364,Z+m*.098,.059,'#80614a')
     }
   }
 }
 // A continuous cambered roof with two enamel gutters and a sprung collector.
 const roof=(u,j)=>[x+u,glassTop+.404*Math.cos(j*Math.PI/12),z+1.219*Math.sin(j*Math.PI/12)]
 for(let j=-6;j<6;j++){
   const tint=j< -4||j>=4?'#85756b':Math.abs(j+.5)>3?'#afa192':snowCap
   quad(roof(-L,j),roof(L,j),roof(L,j+1),roof(-L,j+1),'solid',tint)
 }
 for(let i of [-1,1]){
  box(x-1.05,3.26,z+.323*i,2.36,.079,.107,'#49332e','#9f816b')
  beam(x-.194,3.328,z+.287*i,x+1.237,4.056,z+.287*i,.042,'#483936')
  beam(x+1.237,4.056,z+.287*i,x-.267,4.934,z+.461*i,.039,'#352b25')
  beam(x-.193,3.33,z+.287*i,x+1.226,4.051,z-.287*i,.021,'#514639')
 }
 beam(x-.267,4.934,z-.793,x-.267,4.934,z+.793,.048,'#392f2a')
}
