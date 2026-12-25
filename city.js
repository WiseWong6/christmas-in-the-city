// One street plan. Each district's local origin is the foot of its landmark.
const sites=[[0,-75],[-110,45],[-118,-85],[0,142],[64,142],[132,142],[106,-90],[salone.x,salone.z]];
function cathedral(){
 district(...sites[0],144);footprint(0,-27,63,54,41);
 for(let k=0;k<9;k++)box(0,k*.18,3,71-k*.7,.18,12-k*.85,'#ad9c8c',snow);
 cathedralShell();
 for(const s of [-1,1]){
  porticoBlock(s);
  cornerCaffe(s);
  for(let j=0;j<4;j++)romanLamp(s*10.02,0,22+j*16.62,1.157);
  people(6,s*6.25,22,4.2,54);
  people(2,s*7.6,80,3,4)
 }
 floorAt(0,.01,52,68,105,'square');
 for(let j=-2;j<=2;j++)floorAt(j*3.8,.021,32,.22,47,'solid','#c2bcad');
 for(let j=0;j<10;j++)floorAt(0,.022,11+j*4,20,.18,'solid','#c8beaf');
 tree(0,76.5,12.32,true);
 // Raised foundations and snow-softened wheel ruts.
 for(let j=-1;j<=1;j+=2){
  box(j*11.09,.014,45.1,.211,.084,45.8,sandLight,snow);
  for(let n=0;n<44;n++)box(j*12.97,.031,20.78+n*1.24,.19,.103,1.217,umber,cream)
 }
 piazzaDuomo();
 for(let z of [83.322,84.772,86.65,88.10]){
  floorAt(0,.038,z,80,.299,'solid','#ad9781');floorAt(0,.042,z,80,.093,'solid','#604b3e')
 }
 for(let i=-40;i<40;i+=.43)rand(); // preserve the surrounding lots' original seed
 people(13,0,10,23,17);people(4,0,46,14,15);
 people(3,0,91,17,1.8,0,.71);
 animate(t=>{
  const trip=t%37,clock=Math.min(trip,37-trip);
  const x=-.18+28.84*(1-Math.exp(-Math.pow(clock/5.296,2.875))),z=87.375;
  if(isVisible(x,2,z,8)){
   shadow(x,.033,z,16,5.25);
   shadow(x,.037,z,14.44,3.733);
   shadow(x,.041,z,12.69,3.012);
   tramGear(x,z)
  }
  for(let j=0;j<13;j++){
   const x=-15+j*3+Math.sin(t*.29+j)*8.4,y=42+j*2.2+Math.sin(t+j)*2.4,z=20+j*3.5;
   for(const s of [-1,1])quad([x,y,z],[x+s*.37,y+.09,z],[x+s*.68,y+.32*Math.sin(t*4.7+j),z],[x+s*.25,y+.18,z],'solid','#4a4540')
  }
 })
}
// Keep relief, bays, roof and reservation heights in one coordinate system.
// The window storeys can compress independently of the walkable arcade.
function storeys(fn,profile){
 const start=footprints.length,outer=plotTransform
 plotTransform=([x,y,z])=>{
   const p=[x,profile(y),z]
   return outer?outer(p):p
 }
 try{fn()}finally{
   plotTransform=outer
   for(let i=start;i<footprints.length;i++){
     const item=footprints[i]
     item[4]=profile(item[4])
     if(item[6]!=null)item[6]=profile(item[6])
   }
 }
}
const casaHeight=y=>y-Math.max(0,Math.min(13.67,y-3.73))*.209
function canal(){
 district(...sites[1],104);
 // Canals cut into the quay. The water level is 90 cm below street level.
 for(const s of [-1,1]){
  const x=s*43;
  box(x,-2,-10,79,2,30,'#685748',snow);
  box(x,-1.02,4.93,79,1,.42,'#635345',cream);
  for(let j=0;j<22;j++)box(s*(5+j*3.57),-.36,5.22,3.54,.39,.36,sandLight,cream);
  fondamentaLamp(s*5.616,4.689);fondamentaLamp(s*15.862,4.719)
  people(4,s*12,1.1,11,3.4);
  for(let i=0;i<2;i++)house(s*9.6,-12.09-i*12,'casa',12,16+i*1.2,11.99);
  for(let j=0;j<5;j++)if(j!==2)house(s*(25.5+j*12),0,j%2?'terra':'casa',12,between(13.2,18));
 }
 storeys(()=>house(-10.5,0,'canal',14,17.4,12,0,1,[1.105,1.032,1.069]),casaHeight);
 house(11.5,0,'venezia',16,21,12,0,1,[1.066,1.027,1.036]);
 for(let s of [-1,1]){
   for(let i=0;i<7;i++){
    const z=-1.93-i*3.48;
    box(s*3.472,.01,z,.508,.201,3.46,sand,cream);
    if(i%3===0)drum(s*3.164,-1.1,z,.11,2.15,.071,'#75543a',8)
   }
   box(s*3.491,-1.16,-10.08,.47,1.196,26.09,'#715d4a',cream)
 }
 storeys(()=>{
 for(let i=0;i<6;i++){
   const x=-16.1+i*1.27;
   box(x,17.43,-3.53,.144,1.266,.164,umber,cream);
   box(x,17.43,-7.9,.144,1.266,.164,umber,cream);
   beam(x,18.608,-3.53,x,18.608,-7.9,.091,umber)
 }
 box(-12.91,18.676,-5.68,6.974,.164,4.721,umber,snow);
 for(let i=0;i<14;i++){
  const x=-15.92+i*.463;
  beam(x,18.8,-3.49,x,19.768,-3.49,.038,'#654931',5);
  beam(x,19.62,-3.49,x+.46,18.823,-3.49,.029,umber)
 }
 beam(-16.27,19.77,-3.49,-9.495,19.77,-3.49,.085,umber);
 },casaHeight)
 house(-3,-37.15,'terra',7.4,10.74,5);house(3.61,-43,'casa',5.6,9.1,5);tree(-8.1,2.41,4.6,true);
 box(0,-1.9,35,165,1.9,4,'#766453',cream);
 floorAt(0,-.9,4,165,58,'solid',1,2);
 floorAt(0,-.9,-30.54,7.05,11.1,'solid',1,2);
 for(let s of [-1,1]){
  box(s*43,-1.45,-25,79,1.45,.24,sand,cream);
  box(s*3.68,-1.2,-30.55,.37,1.24,11.1,'#7d6658',cream);
  face(s*43,-1.12,5.47,79,1.09,'stone',.617,0,0,[0,0,12,.19]);
 }
 box(0,-1.33,-36.05,7,1.4,.4,umber,sand);
 for(let j=-5;j<=5;j++){
  box(j*.65,-1.04,-35.77,.62,1.18,.32,'#7f6b55',cream)
 }
 venezianQuay();ponte();lagoonWalls()
 animate(boatTraffic)
}
function village(){
 district(...sites[2],235);
 alps();
 for(let s of [-1,1])for(let i=0;i<38;i++){
   const X=s*between(24,55),Z=between(-44,45),h=between(5,15);
   if(Math.abs(X)<37&&Z<0)continue;
   tree(X,Z,h,false,0,false)
 }
 const grove=randomStream(8843);
 for(let i=0;i<143;i++){
  const a=-54-grove()*26,x=(i%2===0?-1:1)*(6+grove()*52);
  tree(x,a,5.63+grove()*5.15,false,ridge(x,a)-.4,false)
 }
 villageCourt();
 for(let [x,z] of [[-20,-8],[-18.75,-10],[17,-10],[21,-8],[20,-10],[-32,-8]])tree(x,z,between(12,19));
 chalet(-7.51,0,0,6.94,8.52,0);chalet(-.5,0,-.06,7,8.55,2,true);chalet(10.93,0,0,8.46,8.23,1);
 chalet(-14.65,0,-.089,7.249,8.099,0,true);
 floorAt(0,.01,22,56,46,'plain');snowyValley();
 for(let s of [-1,1]){
  tree(s<0?-7.73:8.15,s<0?16.08:15.44,s<0?3.07:2.35,false);tree(s*9.26,32.97,7.412);tree(s*13.68,44,8.82);tree(s*9.438,33.468,7.87);tree(s*16.09,22.2,8.95);
  tree(s<0?-4.4:6.858,1,2.02,true)
 }
 people(10,0,1,24,7);people(4,0,8,13,6);people(2,5,0,2,-7);
 valleyDress();villageLife()
 sledRide(false);sledRide(true)
}
function sledRide(cargo){
 // A closed tow track. The runners follow the path the walker has just taken.
 const marks=[],n=50,bend=12,L=11.86,r=1.79
 const make=(x,z,a)=>[x,.026,cargo?21.71-z:10.78+z,cargo?-a:a]
 for(let k=0;k<2;k++){
  const side=k?-1:1
  for(let j=0;j<n;j++)marks.push(make(side*L*(2*j/n-1),(1-side)*r,k*Math.PI))
  for(let j=0;j<bend;j++){
   const a=Math.PI*(j/bend+k)
   marks.push(make(side*L+r*Math.sin(a),r*(1-Math.cos(a)),a))
  }
 }
 const walk=Passi.route(marks,0,n/2+(cargo?n+bend:0),cargo?1.79:1.91,cargo?1.784:1.666,28,false,true)
 const companion=cargo?Passi.route(marks.map(([x,y,z,a])=>[x+.461,y,z-.771,a]),0,n/2+n+bend,1.79,1.701,14,false,true):null
 animate((t,cam)=>{
  const now=t-(cargo?12.524:14.476),p=walk(now),prev=walk(now-(cargo?2.465:2.28))
  if(!isVisible(p.x,1,p.z,4.7))return
  const yaw=Math.atan2(p.z-prev.z,p.x-prev.x)
  const tx=Math.cos(yaw),tz=Math.sin(yaw),x=p.x-2.07*tx,z=p.z-2.07*tz
  const at=(a,b,c)=>[x+a*tx-c*tz,b,z+tz*a+tx*c]
  const stick=(a,b,r,color,n=6)=>beam(...at(...a),...at(...b),r,color,n)
  shadow(x,.016,z,2.18,1.05,.85)
  const glove=[-.225,.823+.01*(p.hip-49),-.216]
  paintWalker(p,cargo?12:8,cam,{grip:{'-1':glove},bend:.124+p.bend*.43})
  if(companion){
    const b=companion(now-.199)
    b.turn-=.272*Math.cos(b.yaw)
    paintWalker(b,2,cam)
  }
  const handle=[p.x+Math.cos(p.yaw)*glove[0]-Math.sin(p.yaw)*glove[2],p.y+glove[1],p.z+Math.sin(p.yaw)*glove[0]+Math.cos(p.yaw)*glove[2]]
  for(const k of [-1,1]){
   const sy=.243*k
   stick([-.74,.074,sy],[.49,.074,sy],.053,'#6d4228')
   stick([-.74,.033,sy],[.49,.033,sy],.015,'#4d4241')
   for(let l=0;l<13;l++){
    const curl=j=>[.49+.257*Math.sin(j*.234),.328-.257*Math.cos(j*.234),sy]
    stick(curl(l),curl(l+1),.041,'#995931')
   }
   for(const a of [-.48,.18]){
    stick([a,.071,sy],[a+.049,.322,sy],.049,'#854625')
    stick([a,.255,-.294],[a,.255,.294],.042,'#876047')
   }
   let q=at(.61,.483,sy)
   for(let j=1;j<=6;j++){
     const b=j/6,a=at(.61,.483,sy)
     const po=a.map((v,i)=>mix(v,handle[i],b)-(i===1?.041*Math.sin(Math.PI*b):0))
     beam(...q,...po,.012,'#653d28',4);q=po
   }
   stick([-.55,.324,sy],[-.64,.676,sy],.029,'#7d4928')
  }
  for(let j=-2;j<=2;j++)stick([-.654,.33,.115*j],[.463,.33,.115*j],.062,j%2?'#c68146':'#a05733',5)
  for(let j=0;j<2;j++)stick([-.6-.044*j,.52+.145*j,-.252],[-.6-.044*j,.52+.145*j,.252],.051,'#b37a43')
  if(cargo){
    for(let k=0;k<3;k++)for(let j=0;j<4-k;j++){
      const b=.417+k*.127,c=(j-(3-k)/2)*.138
      const a=-.613+.083*Math.cos(7*j+k),u=.382+.086*Math.sin(j*3.72+k),h=.018*j
      stick([a,b+h,c],[u,b+h,c],.078,k%2?'#875330':'#71442a',7)
      for(let X of [a,u]){
       stick([X-.011,b+h,c],[X+.011,b+h,c],.074,'#d6a66a',7)
       gem3(...at(X,b+h,c),.061,'#a77445')
      }
    }
    for(let X of [-.391,.167]){
      for(const s of [-1,1]){
       stick([X,.296,s*.313],[X,.585,s*.278],.021,'#4e2c1e')
       stick([X,.585,s*.278],[X,.814,s*.109],.021,'#4e2c1e')
      }
      stick([X,.814,-.11],[X,.814,.11],.021,'#4e2c1e')
    }
    return
  }
  for(let j=-2;j<=2;j++)stick([-.426,.389,.106*j],[.32,.389,.106*j],.072,j%2?'#9d2f27':'#862d21',7)
  const seat=at(.172,.457,0)
  figure(...seat,14,1.18,null,1,{yaw,turn:.29*Math.sin(.96*t),tilt:.046*Math.sin(2.3*t)})
 })
}
function shopping(){
 mercatoPaint()
 district(...sites[3]);
 // In Turin the piano nobile and attic have a higher ceiling than
 // the neighbouring houses. Preserve the clear height of the vaulted walks.
 const palazzo=fn=>storeys(fn,y=>y+1.329*clamp(y/5.5)+.0339*Math.max(0,y-5.5))
 palazzo(()=>house(0,0,'salon'));
 for(let s of [-1,1]){
  palazzo(()=>house(s*12.01,-.02,'arcade',12,18.75,12,0,1,s===-1?[1.034,1.027,1.009]:[1.126,1.063,1.028]));
  house(s*24,0,'canal',12,16);
  romanLamp(s*8.343,.027,4.16,1.113);pot(s*5.232,.946,0,2.35);
  people(2,s*6,1,6,1.36)
 }
 palazzo(torinese);promenade();people(3,0,3.84,16,1.3,0,.65);
 people(3,0,9.9,13,1.16,0,.8);
 district(...sites[4]);
 const vecchio=fn=>storeys(fn,y=>y+1.013*clamp(y/5)+.336*clamp((y-7.3)/10))
 vecchio(()=>{
 house(-3.7,0,'forte',12,20.62,12,0,1,[1.024,.97,.921]);house(6.86,0,'terra',9.1,18.26,12,0,1,[1.004,.958,.932]);
 house(17.5,-.75,'casa',12.16,19.87,12,0,1,[1.044,.993,.92]);house(-15.6,-.65,'canal',11.8,19.244,12,0,1,[1.098,1.028,.94]);
 })
 house(-.8,-13,'roma',13.7,30.19,12,0,1,[1.051,.991,.888]);
 house(8.96,-14,'forte',4.91,27.6,7,0,0);
 for(let x of [-9.62,-1.75,2.326,6.858,11.341])pot(x,.86,0,1.194);
 vecchio(fiorentino);
 promenade();people(5,0,1.3,21,2.8);people(3,0,7,12,2.1);people(2,0,10,18,1.5)
}
function promenade(){
 floorAt(0,.01,10,55,32,'square',1,0,[.13,.19,.8,.83])
 mercatoPaving(origin[0]===0)
}

function fair(){
 district(...sites[6],158);footprint(0,-15,38,30,37);
 fairgroundMaterials();chaletPaint();marketChurch();
 for(let i=0;i<8;i++)box(0,i*.18,1.9,42-i*.24,.18,9-i*.87,'#a68f78',cream);
 for(let s of [-1,1]){
  porticoBlock(s,true);
  for(let i=0;i<6;i++)romanLamp(s*16.35,.147,23+i*13,1.09);
  ChristmasMarket(s);
  people(6,s*11,22,8,16)
 }
 vicoloDellaFiera();
 luminarie();
 tree(5.066,54,18.353,true);
 carousel(0,76.91);
 floorAt(0,.01,66,36,127,'plain',1,0,[0,0,1,2.09]);
 carouselSnow();
 people(10,0,7,36,32);marketWalkers()
}
function fabric(){
 district(0,0,1100);
 // Snow and pavement are split around the navigable canal.
 function land(x1,z1,x2,z2){floorAt((x1+x2)/2,0,(z1+z2)/2,x2-x1,z2-z1,'plain',1,1,[0,0,(x2-x1)/56,(z2-z1)/58])}
 land(-1000,-950,1000,9);land(-1000,9,-113.5,20);land(-106.5,9,1000,20);land(-1000,78,1000,950);land(-1000,20,-192.5,78);land(-27.5,20,1000,78);
 for(let x of [-192.5,-27.5])box(x,-1.4,49,.6,1.41,58,sand,cream);
 box(-110,-1.4,78,165,1.42,.28,sand,cream);
 for(let x of [-161,-61]){
  box(x,-.08,64,7,.43,31,umber,snow);
  for(let s of [-1,1]){
   face(x+s*3.33,.35,64,31,1.21,'railing',1,0,Math.PI/2,[0,0,8,1]);
   lamp(x+s*2.85,60,4.39,.35);lamp(x+s*2.85,71,4.39,.35)
  }
 }
 for(let z of [-161,-14,85,116,183,217]){
  district(0,z,235);
  for(let j=-15;j<16;j++){
   const x=13*j;
   if(Math.abs(x+38)<10.1||Math.abs(x-37)<10.1||Math.abs(x-172)<10.1||(z>70&&(Math.abs(x+161)<10.1||Math.abs(x+61)<10.1))||(z===-161&&x<-40)||(z===116&&x>-128&&x<-91)||(z===85&&x<-90&&x>-130)||j%5===3||j%5===-2||(z===-14&&(Math.abs(x)<38||Math.abs(x-106)<41||x<-44))||(z===85&&(x>55||Math.abs(x+110)<27))||(z===116&&x>88)||(z===183&&x>-35))continue;
   house(x,0,['terra','arcade','canal','casa','roma'][Math.floor(rand()*5)],12.95,between(10.7,18.6),z===85?6.33:12,0,0,[between(.91,1.04),between(.91,1),between(.9,1)])
  }
 }
 for(let x of [-204,-57,51,157,191]){
  district(x,0,209);
  for(let j=-9;j<10;j++){
   let z=j*16;
   if((x===-57&&z>0)||(x===51&&z>66)||(x===157&&z>64)||[-160,-16,0,16,80,96,112,128,144].includes(z))continue;
   if(x===51&&z>=-128&&z<=-48){between(9,17);continue}
   house(0,z,'casa',12,between(9,17),15.95,0,0)
  }
 }
 district(0,0,490);
 for(let i=0;i<710;i++){
  let a=i*2.4,d=between(281,365);tree(Math.sin(a)*d,Math.cos(a)*d,between(7,25),false,0,false)
 }
 hills();
}
function build(){
 fabric();cathedral();canal();village();shopping();spanishSteps();fair();galleria();avenues();neighborhood();
 for(const m of meshes)upload(m);
 bakePlan();bakeSun()
}

function avenues(){
 district(0,0,440);
 texture('street',1024,512,(c,w,h)=>{
   const {fill,line}=brushes(c,w,h,1024,512);
   const r=randomStream(1977);
   fill(0,0,1024,512,'#b2a699');
   for(let j=0;j<32;j++)for(let i=-1;i<43;i++){
    let x=i*24+12*(j%2),y=j*16;
    fill(x,y,23,15,r()<.5?'#c8bdb1':'#d2c7b9')
   }
   for(let i=0;i<3700;i++){
    const y=r()*512,x=r()*1024;
    line('#fcfaf28b',r()*7+x*.001,x,y,x+r()*64,y+2)
   }
   for(let j of [19,495,104,148,394,350])line('#86796d79',3,0,j,1024,j);
   for(let y of [0,482])fill(0,y,1024,30,'#f5f2e5')
 },true);
 const east=(x1,x2,z,w=9)=>floorAt((x1+x2)/2,.004,z,x2-x1,w,'street',1,0,[0,0,(x2-x1)/20,1]);
 const north=(x,z1,z2,w=8)=>{
   const p=w/2;quad([x-p,.005,z1],[x-p,.005,z2],[x+p,.005,z2],[x+p,.005,z1],'street',1,0,[0,0,(z2-z1)/20,1])
 };
 for(let z of [-142,-36,11.75,94,152,195,226])if(z===11.75){east(-195,-113.5,z,10);east(-106.5,201,z,10)}else east(-195,201,z,8);
 east(-26,143,62);east(-198,-45,-65);
 for(let x of [-161,-61]){north(x,-31,20,6);north(x,78,225,6)}
 for(let x of [-38,37,172])north(x,-145,228);
 north(73,-142,98);north(-187,-143,13);
 for(let j=-11;j<=11;j++){
  for(let z of [93,151,193]){
   const X=j*16;
   if((z===193&&X>-28)||(z===93&&(X>68||Math.abs(X+110)<24))||(z===151&&Math.abs(X)<165))continue;
   lamp(X,z+6,4.2);tree(X+(X===-64?8:6),z+6,between(4.1,7.2))
  }
 }
 // Residential courts and workshops. Leave the tram and the seven squares unobstructed.
 for(let [x,z,count,delta] of [[-179,139,9,13],[-180,169,9,13],[-179,-6,8,13],[-179,9,8,13],[-17,43,7,13],[-18,73,7,13],
   [51,-112,3,11],[57,-78,2,10],[56,53,2,11],[142,-116,5,11],[148,-57,4,12],[149,-4,4,12],[144,53,5,11],[160,84,3,13],
   [-181,206,10,13],[43,176,1,8]]){
  for(let j=0;j<count;j++){
   const X=x+delta*j;
   if((z===9&&Math.abs(X+110)<12)||Math.abs(X+161)<10||(z===-6&&Math.abs(X+118)<19)||(z===43&&Math.abs(X)<15)||Math.abs(X-37)<9||Math.abs(X+38)<8||Math.abs(X+61)<8||Math.abs(X-172)<9||(z===53&&X<80))continue;
   const w=delta-.25,h=between(10.2,19.6);
   const kind=['canal','arcade','casa','roma','terra'][Math.floor(rand()*5)],tone=[between(.89,1.035),between(.88,.98),between(.86,.99)];
   const front=z===206?204.6:z===9?8.5:z===-4?-2.62:z;
   if(!footprints.some(([a,b,sw,sd])=>Math.abs(X-a)*2<w+sw&&Math.abs(front-5.4-b)*2<10.8+sd))
     house(X,front,kind,w,h,10.8,0,0,tone)
  }
 }
 for(let [x,z] of [[-112,114],[53,-48],[42,14],[-64,148],[-47,-83],[147,18],[-27,176],[120,173]]){
  floorAt(x,.007,z,22,15,'square');
  for(let s of [-1,1]){
   tree(x+s*8,z-5,6);tree(x+s*8,z+5,5.3);
   lamp(x+s*6,z,3.5);
   for(let j=-2;j<=2;j++)box(x+s*5,.42,z+j*.17,2.5,.12,.15,umber,sand);
   box(x+s*5,.55,z-.44,2.5,.61,.1,umber,snow)
  }
  drum(x,.004,z,3,.43,3.15,sand,24);drum(x,.44,z,2.86,.12,2.97,cream,24);
  drum(x,.55,z,.44,1.5,.27,sandLight);drum(x,2.04,z,.34,.44,1.32,sandLight,16)
 }
}
