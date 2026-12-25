// A covered cruciform arcade at the junction of the tram streets.
// Inlay, chamfered shop returns, an octagonal crossing and two terminating
// portals are built in the same metre grid as the other districts.
const salone={x:54.88,z:-96,outer:13.67,half:38.72,cross:8.72,aisle:6.28,eaves:18.24}
function galleryMaterials(){
 // Powdered marble, terracotta, green serpentine and brass tesserae.
 texture('intarsio',1536,1536,(c,w,h)=>{
   const {fill,line,dot,path}=brushes(c,w,h,1200,1200)
   const buff='#d6b792',brick='#b9765e',rose='#ba8768',stone='#ead9b7'
   const lead='#745549',milk='#f9f0d9',mal='#68705c'
   const rng=randomStream(73058)
   const ring=(x,y,r,n,ink,stroke,b=1,a=Math.PI/8)=>{
     const ps=[]
     for(let j=0;j<n;j++)ps.push(x+r*Math.cos(a+j*TAU/n),y+r*Math.sin(a+j*TAU/n))
     path(ps,ink,stroke,b)
   }
   function coin(x,y,r){
     c.save();c.translate(x,y);c.scale(r,r)
     for(let [R,k] of [[1.01,milk],[.918,rose],[.824,'#ce9b7a'],[.73,milk],[.671,'#a38e6b'],[.597,'#afac8f'],[.488,stone],[.271,mal]])
       ring(0,0,R,8,k,lead,.014)
     for(let i=0;i<16;i++){
       c.rotate(Math.PI/8)
       path([0,0,.286,-.076,.581,0,.291,.074],i%2?stone:milk,lead,.012)
       dot(.372,0,.023,brick)
     }
     ring(0,0,.172,8,rose,lead,.014)
     ring(0,0,.111,8,milk,lead,.014)
     c.restore()
   }
   fill(0,0,1200,1200,stone)
   for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){
     const x=i*197+600,y=j*193+600
     if((i+j)%2===0)ring(x,y,149,8,'#dec5a0','#f0ddbe',1.6)
     else ring(x,y,59,4,buff,rose,1.3)
   }
   for(let i=0;i<5;i++)for(let j=0;j<5;j++){
     if(i%2||j%2)continue
     coin(i*300,j*300,61)
   }
   for(let [r,k] of [[577,milk],[555,rose],[541,milk],[511,brick],[476,milk],[455,buff],[429,milk],[419,'#dfc7a7']])ring(600,600,r,8,k,lead,1.7)
   for(let i=0;i<8;i++){
     const a=i*TAU/8,t=a+Math.PI/8
     coin(600+452*Math.cos(a),600+452*Math.sin(a),107)
     c.save();c.translate(600+390*Math.cos(t),600+390*Math.sin(t));c.rotate(t)
     for(let s of [-1,1]){
       path([-14,53*s,51,61*s,124,37*s,68,7*s],milk,lead,2)
       ring(55,38*s,13,4,rose,brick,1.7,Math.PI/4)
     }
     c.restore()
   }
   c.save();c.translate(600,600)
   for(let j=0;j<32;j++){
     c.rotate(Math.PI/16)
     path([0,0,217,-20,j%2?355:289,0,218,20],j%2?'#dec39d':stone,'#ad8c6182',1.9)
     if(!(j%2))ring(271,0,8,4,lead,brick,1)
   }
   c.restore();coin(600,600,156)
   // Individual chips and the slightly uneven grout of the marble field.
   for(let j=0;j<160;j++){
     const y=j*7.5,dx=(j%2)*5
     line('#80685433',.96,0,y,1200,y)
     for(let i=0;i<120;i++){
       const x=i*10+dx
       line('#76563042',.797,x,y,x,y+7)
       fill(x+1,y+1,8,5.9,rng()>.51?'#fffdeb43':'#85614912')
     }
   }
   for(let j=0;j<14863;j++){
     const x=rng()*1200,y=rng()*1200
     dot(x,y,rng()**6*9+.69,j%3?'#fffcde36':'#573a262f')
   }
 },true)
 texture('frostglass',512,512,(c,w,h)=>{
   const {fill,line,dot}=brushes(c,w,h,512,512)
   const rng=randomStream(401)
   fill(0,0,512,512,'#f7f3e9')
   for(let i=0;i<5062;i++){
     const x=rng()*512,y=rng()*512,r=rng()**4*41+.44
     dot(x,y,r,i%3?'#ffffef24':'#9487740a')
   }
   for(let i=0;i<73;i++){
     const x=rng()*609-20,y=rng()*512
     line('#6274830a',rng()*12,x,y,x-79,y+40)
   }
   line('#75685970',2,0,512,0,0,512,0)
 },true)
 texture('musa',384,624,(c,w,h)=>{
   const {fill,path,line,dot}=brushes(c,w,h,320,520),rng=randomStream(4588)
   const o='#8d6a4d',l='#f7e5c9',b='#e3c7a8'
   fill(0,0,320,520,b)
   for(let s of [0,10,19,27])line(s%2?l:o,5,s,520,s,s,320-s,s,320-s,520)
   for(let j=0;j<4;j++){
     c.save();c.translate(160,188+j*81)
     for(let s of [-1,1]){
       path([0,0,s*33,-28,s*101,-15,s*87,60,s*36,88,s*26,65,s*58,29,s*14,31],l,o,2.13)
       line(o,3.5,0,33,s*46,9,s*75,7,s*73,33,s*44,64)
       dot(s*45,52,5,o)
     }
     dot(0,12,17,o);dot(0,8,13,l);c.restore()
   }
   for(let [r,k] of [[79,o],[76,l],[68,o],[62,b],[53,l]])dot(160,106,r,k)
   for(let j=0;j<12;j++){
     c.save();c.translate(160,106);c.rotate(j*TAU/12)
     path([2,0,21,-8,44,0,22,8],b,o,2.1)
     c.restore()
   }
   dot(160,106,9,o)
   for(let j=0;j<1919;j++)dot(rng()*320,rng()*520,rng()*1.86,j%2?'#55362433':'#ffeed049')
 })
}
function galleryVault(p,width,length,base,rise,n){
 const iron='#676461',grey='#8e8b82',edge='#a59584',rib='#736c61'
 const r=width*.5,k=24
 const at=(j,t,d=0)=>{
   const a=Math.PI*j/k
   return p((r+d)*Math.cos(a),base+(rise+d)*Math.sin(a),t)
 }
 const stride=length/n
 for(let m=0;m<n;m++){
   const z=m*stride
   for(let j=0;j<k;j++){
     const A=at(j,z),B=at(j+1,z),C=at(j+1,z+stride),D=at(j,z+stride)
     const tone=(.974-.101*Math.pow(Math.cos(Math.PI*(j+.5)/k),4))*(.989+.026*Math.sin(m*12+j*344))
     quad(A,B,C,D,'frostglass',[tone*.986,tone,tone*1.014],9,[0,0,1,3])
     beam(...A,...D,j%6===0?.061:.022,j%6===0?iron:grey,5)
     for(let q=1;q<=3;q++)beam(...at(j,z+stride*q*.25),...at(j+1,z+stride*q*.25),.014,grey,4)
   }
 }
 // Cast-iron open trusses. The braces form actual holes when viewed axially.
 for(let i=0;i<=n;i++){
   const z=i*stride
   for(let j=0;j<k;j++){
     for(let d of [-.34,-.011])beam(...at(j,z,d),...at(j+1,z,d),.059,iron,6)
     beam(...at(j,z,-.31),...at(j+.281,z,0),.033,rib)
     beam(...at(j,z,-.31),...at(j-.281,z,0),.033,rib)
     if(j%4===0)gem3(...at(j,z,-.402),.071,edge)
   }
 }
 for(let s of [-1,1]){
   const u=s*r
   beam(...p(u,base-.011,0),...p(u,base-.011,length),.118,rib,7)
 }
}
function lanternDome(){
 const radius=8.716,H=24.73,rise=6.296,iron='#6b6a65',edge='#97866c',milk='#ebd8b8'
 const N=48,steps=11
 const dome=(j,t,bias=0)=>{
   const a=TAU*j/N,v=t*Math.PI*.485/steps,r=(radius+bias)*Math.cos(v)
   return [r*Math.cos(a),H+(rise+bias)*Math.sin(v),r*Math.sin(a)]
 }
 for(let j=0;j<N;j++){
  for(let v=0;v<steps;v++){
    const c=.946+.061*Math.sin(v*.186)+.017*Math.cos(j*v*3)
    quad(dome(j,v),dome(j+1,v),dome(j+1,v+1),dome(j,v+1),'frostglass',[.98*c,c,c],9)
    beam(...dome(j,v),...dome(j,v+1),j%4===0?.076:.023,iron)
    beam(...dome(j,v),...dome(j+1,v),v===2||v===7?.063:.021,iron)
  }
  for(let h of [-.081,-.334])beam(...dome(j,0,h),...dome(j+1,0,h),.095,edge,5)
 }
 drum(0,H+rise-.119,0,.578,.273,.443,iron,12)
 drum(0,H+rise+.137,0,.44,.763,.166,edge,8)
 drum(0,H+rise+.891,0,.201,.121,.157,milk,8)
 gem3(0,H+rise+1.133,0,.162,'#b29463')
 // Pendentives from a square drum to the circular ring.
 const r=salone.cross
 for(let j=0;j<N;j++){
  const point=(i,t)=>{
    const a=i*TAU/N,b=r/Math.max(Math.abs(Math.sin(a)),Math.abs(Math.cos(a)))
    return [Math.cos(a)*b,H-t,Math.sin(a)*b]
  }
  quad(point(j,0),point(j+1,0),dome(j+1,0),dome(j,0),'musa',1)
  beam(...point(j,.119),...point(j+1,.119),.169,'#af906c')
 }
}


function portale(wall,b,r,h,total,relief,exterior){
 const {p,block,surface,rod,ledge}=wall,rose='#b39272',tan='#d7bd98',ivory='#f3e1c4',dark='#7d624b'
 const t=.686,w=r*2+.592
 const top=b+h+.35,span=Math.max(w+.38,total)
 arcadeArch(wall,0,w,b,h,t,1.036)
 const a=span*.5-r
 for(let s of [-1,1]){
   const u=s*(r+a*.5)
   block(u,b,-t*.5,a,top-b,t,ivory,ivory)
   const pillar=s*(r+.383)
   if(relief){
     const z=s*(r+.396)
     block(z,.124,-t*.5,.774,b-.12,t,'#cfb698',ivory)
     for(let k=0;k<3;k++){
       const g=(b-.45)/3
       surface(z,.984+k*g,.008,.691,g-1.08,'musa',1.021)
       block(z,.124+k*g,.089,.871,.39,.163,rose,ivory)
       block(z,.497+k*g,.127,.943,.146,.291,ivory)
       block(z,.659+k*g,.065,.792,.167,.124,tan,ivory)
     }
     for(let v of [-1,1])rod(z+v*.351,.378,.048,z+v*.351,b+.091,.048,.079,'#d7bd9d',7)
     block(z,b-.211,.068,1.138,.208,.58,rose,ivory)
     block(z,b-.461,.041,1.024,.251,.29,tan,ivory)
   }
   surface(pillar,b-.027,.124,.813,.912*h,'musa',1.05)
   for(let d of [0,.209,.332])block(pillar,top-.36+d,.183,1.34,.117,.461,d?ivory:rose,ivory)
   for(let j=0;j<4;j++)block(pillar+(j-1.5)*.292,top-.529,.203,.136,.181,.22,dark,ivory)
   const F=p(s*(r+.267),b+.064,.356)
   drum(...F,.286,.411,.224,tan,8)
   for(let v of [-1,1])for(let j=0;j<6;j++){
      const q=.101+j*.099
      rod(pillar,b+.777,.351,pillar+v*(.277+q),b+1.276+q*1.583,.571,.108,postWash(tan,.924+j*.036),6)
   }
   // Laurel medallion above the acanthus of each spandrel.
   const q=s*(r-.831)
   for(let j=0;j<16;j++){
     const o=j*TAU/16,k=o+TAU/16
     rod(q+.485*Math.sin(o),top-.986+.497*Math.cos(o),.081,q+.485*Math.sin(k),top-.986+.497*Math.cos(k),.081,.057,tan,5)
     gem3(...p(q+.32*Math.sin(o),top-.986+.34*Math.cos(o),.096),.092,ivory)
   }
 }
 const cap=exterior?1.142:.736
 block(0,top-.024,-t*.494,span,cap,t,ivory,cream)
 for(let j=0;j<Math.floor(span/.336);j++)
    block(-span*.5+.193+j*.336,top-.194,.106,.13,.149,.215,rose,tan)
 for(const [y,d,g,c] of [[-.269,.171,.092,tan],[-.052,.368,.154,ivory],[.102,.273,.089,rose],[cap-.074,.217,.132,tan]])
   ledge(0,top+y,span+.073,d,g,c)
 for(let j=-1;j<=1;j++){
    const W=span*.307,x=j*span*.331
    block(x,top+.216,.038,W,cap-.309,.082,'#ceac89',ivory)
    block(x,top+.263,.094,W-.151,cap-.41,.062,'#efdabe',ivory)
 }
 block(0,b+h-.434,.166,.658,.756,.349,rose,ivory)
 surface(0,b+h-.381,.36,.528,.635,'musa',1.09)
 // Recessed coffering follows the curvature through the opening.
 const pt=(j,d,t)=>p((r+d)*Math.cos(j*Math.PI/24),b+(h+d)*Math.sin(j*Math.PI/24),t)
 for(let j=0;j<24;j++){
   quad(pt(j+.077,-.048,-.078),pt(j+.923,-.048,-.078),pt(j+.923,-.048,-.564),pt(j+.077,-.048,-.564),'solid','#795c45')
   quad(pt(j+.14,-.064,-.133),pt(j+.86,-.064,-.133),pt(j+.86,-.064,-.498),pt(j+.14,-.064,-.498),'solid','#b8936e')
 }
}
function galleryShops(s,d){
 const {half,cross,aisle,outer,eaves}=salone
 const L=half-cross,Z=d*(half+cross)*.5,B=7,step=L/B
 const wall=cityWall(s*aisle,0,Z,s===1?3:1)
 const {p,block,surface,rod,ledge}=wall
 const four=s+1+(1+d)/2
 galleryRow(wall,L,eaves,B,four,true,false,true)
 const spring=4.091,top=spring+step*.362+.351,H=(eaves-top)/3
 const ivory='#f2dfc1',rose='#c6a581'
 for(let j=0;j<=B;j++){
   const u=step*(j-B*.5)
   block(u,top+.176,.152,.479,eaves-top-.457,.293,ivory)
   for(let k=0;k<3;k++){
     const y=top+.19+k*H
     surface(u,y+.259,.304,.446,H-.635,'musa',1.071)
     for(let v of [-1,1])rod(u+v*.226,y+.123,.308,u+v*.226,y+H-.169,.308,.046,'#bc9872',5)
     block(u,y,.239,.717,.203,.277,rose,ivory)
     block(u,y+.144,.251,.611,.139,.291,ivory)
   }
   if(j===B)continue
   const y=top+H+.168
   block(u+step/2,y-.192,.417,step,.186,.847,'#a28a73',ivory)
   surface(u+step/2,y,.827,step,.949,'ironBalcony',.87)
   rod(u,y+.948,.827,u+step,y+.948,.827,.055,'#4b382d')
   festoon(p(u,y+.942,.874),p(u+step,y+.942,.874),.471,.914,s*Math.PI/2)
   for(let k=0;k<4;k++){
      const a=u+step*(k+.5)*.25
      block(a,y-.367,.361,.159,.183,.576,rose,ivory)
      rod(a,y-.221,.689,a,y-.523,.118,.067,'#ae8e69')
   }
   // Pearl globes immediately above the eye line.
   const [x,Y,z]=p(u,spring-.756,.914)
   rod(u,spring-.863,.073,u,spring-.863,.928,.03,'#433325',6)
   rod(u,spring-.754,.136,u,spring-.673,.632,.021,'#976647',5)
   rod(u,spring-.673,.632,u,spring-.863,.937,.021,'#7e562c',5)
   drum(x,Y-.147,z,.123,.163,.066,'#815433',6)
   glassBall(x,Y+.133,z,.198,'#fff7df',true)
   const X=origin[0]+x,Z=origin[2]+z
   animate((t,cam)=>{
     if(isVisible(x,Y,z,1.6))face(x,Y-.702,z,1.677,1.677,'glow',1,5,Math.atan2(cam.x-X,cam.z-Z))
   })
 }
 for(let h of [top+.359,top+2*H,eaves-.712])ledge(0,h,L,.239,.096,ivory)
 // The rear of this wing faces a real, inhabited parallel street.
 const court=randomStream(four*328+962)
 for(let j=0;j<3;j++){
   const t=Z+(j-1)*L/3
   const rear=cityWall(s*outer,0,t,s>0?1:3)
   courtyard(rear,L/3,eaves,[.988,.909,.819],court,true,j===1,0,'roma')
   ironLantern(s*outer,3.7,t+1.81,1.011,Math.PI*s/2)
   if(j!==1)chimney(s*(outer-1.414),eaves+.219,t,1.938,.457,true)
 }
 const depth=2.26
 const center=s*(outer+aisle+depth)/2
 footprint(center,Z,outer-aisle-depth,L,eaves+.51)
 // Front and back returns enclose the space above the covered walkway.
 for(const end of [-1,1]){
   const z=Z+end*L*.5,sign=end*d
   const plate=cityWall(s*(outer+aisle)/2,0,z,end>0?0:2)
   const size=outer-aisle,f=3
   const A=cityWall(center,0,z,end>0?0:2)
   openShop(A,0,outer-aisle-depth,top,0,four,sign===1?2:0)
   blockReturn(plate,s*end*(-size*.5+depth/2),top)
   for(let k=0;k<3;k++){
     for(let j=0;j<2;j++)finery(plate,(j-.5)*size/2,top+H*k,size*.5,H,k===2?2:3+(j+k)%2,1,k===1)
     plate.ledge(0,top+H*k,size,.248,.151,rose)
   }
   plate.ledge(0,eaves-.121,size,.273,.132,ivory)
 }
 function blockReturn(f,u,b){
   arcadeArch(f,u,depth,b-1.298,.948,.41)
   for(let i of [-1,1])arcadePier(f,u+i*depth/2,b-1.295,.48)
 }
 const x=s*(outer+aisle)/2
 box(x,eaves-.013,Z,outer-aisle,.211,L,rose,snow)
 hipRoof(x,eaves+.172,Z,outer-aisle-.525,L-.313,1.062,true)
 for(let v of [-1,1]){
   const a=x+v*((outer-aisle)/2-.061)
   box(a,eaves+.066,Z,.221,.602,L,rose,ivory)
   box(a,eaves+.632,Z,.386,.119,L+.088,ivory,snow)
 }
}
function glassBall(x,y,z,r,c,emits=false){
 const n=10
 const at=(a,b)=>{
   const u=TAU*a/n,v=Math.PI*b/7
   return [x+r*Math.sin(u)*Math.sin(v),y+r*Math.cos(v),z+r*Math.cos(u)*Math.sin(v)]
 }
 for(let j=0;j<n;j++)for(let i=0;i<7;i++){
    const value=.694+.204*Math.cos(i*.464)+.16*Math.sin(j*.628+.822)+.146*Math.sin(i*.442+j*.628)
    quad(at(j,i),at(j+1,i),at(j+1,i+1),at(j,i+1),'solid',postWash(c,emits?.987+.053*value:value),emits?3:0)
 }
 if(!emits)gem3(x-r*.418,y+r*.432,z+r*.817,.19*r,'#fff2ae',3)
}


function transetto(d){
 const {outer,cross,aisle,eaves}=salone
 const W=outer-cross,L=cross*2
 const H=24.716
 const inner=cityWall(d*cross,0,0,d>0?3:1)
 const outerWall=cityWall(d*outer,0,0,d>0?1:3)
 const stone='#b08b6b'
 // The two short arms open onto the adjacent avenues.
 for(const wall of [inner,outerWall]){
   portale(wall,15.991,5.517,6.886,17.423,true,true)
   for(let s of [-1,1]){
     const u=s*7.374
     openShop(wall,u,2.659,5.457,0,s>0?0:3,2)
     for(let j=0;j<3;j++){
       finery(wall,u,5.449+3.54*j,2.661,3.54,j===2?2:j+3,.963,!j)
     }
     wall.block(u,16.077,-.209,2.686,6.8,.381,stone,cream)
     wall.surface(u,16.125,.011,2.583,6.198,'musa',1.068)
   }
   wall.block(0,24.25,-.209,L,.454,.381,stone,cream)
 }
 for(let s of [-1,1]){
    const x=d*(cross+W*.5)
    const a=cityWall(x,0,s*5.586,s>0?2:0)
    openShop(a,0,W,5.49,0,s===d?1:2)
    for(let j=0;j<3;j++){
      finery(a,0,5.461+3.538*j,W,3.538,j===2?2:4,1,j===1)
      a.ledge(0,5.441+3.538*j,W,.224,.143,stone)
    }
    footprint(x,s*7.269,W,2.899,eaves)
    const outside=cityWall(x,0,s*cross,s>0?0:2)
    for(let j=0;j<2;j++)finery(outside,0,eaves+3.221*j,W,3.249,3+j,1,false)
 }
 galleryVault((u,h,t)=>[d*(cross+t),h,u],11.137,W,15.991,6.886,2)
 box(d*(cross+W*.5),24.091,0,W,.614,L,stone,snow)
}
function galleryFloor(){
 const {half,cross,aisle,outer}=salone
 const z=half
 const W=2*aisle
 function inlay(x,z,w,d,u=1,v=1){
   box(x,.026,z,w,.101,d,'#ad957c','#cda478')
   floorAt(x,.154,z,w,d,'intarsio',1,9,[0,0,u,v])
 }
 inlay(0,0,cross*2,cross*2)
 for(let s of [-1,1]){
    inlay(0,s*(cross+z)*.5,W,z-cross,1,2.5)
    inlay(s*(cross+outer)*.5,0,outer-cross,11.228,.45,1)
    for(let k of [-1,1])for(let v of [.043,.188,.247]){
       const p=s*(cross+z)*.5,X=k*(aisle-v)
       floorAt(X,.157,p,v<.1?.086:.039,z-cross,'solid',v<.1?'#966246':'#9a7a50',9)
    }
    box(0,.008,s*(z+.279),W+.73,.083,.65,'#b49c7b',cream)
    box(s*(outer+.341),.007,0,.75,.084,11.604,'#b49c7b',cream)
 }
}
function galleria(){
 const {x,z,half,cross,aisle,outer,eaves}=salone
 district(x,z,62)
 footprint(0,0,outer*2,half*2,26,'gallery')
 galleryMaterials();galleryFloor()
 for(let d of [-1,1]){
   for(let s of [-1,1])galleryShops(s,d)
   transetto(d)
   const gate=14.252,L=half-gate-.65
   galleryVault((u,h,t)=>[u,h,d*(cross+t)],aisle*2,gate-cross-.648,eaves,6.045,2)
   if(d>0)salonRoof(gate,L)
   else galleryVault((u,h,t)=>[u,h,d*(gate+t)],aisle*2,L,eaves,6.045,6)
   // Intrados, aisle triumphal arch and the link to the lantern drum.
   const court=cityWall(0,0,cross*d,d>0?0:2)
   portale(court,eaves,6.08,5.51,cross*2,true,false)
   const outside=cityWall(0,0,half*d,d>0?0:2)
   portale(outside,17.664,5.631,6.307,2*aisle+.47,true,true)
   const inside=cityWall(0,0,(half-.626)*d,d>0?2:0)
   portale(inside,17.664,5.631,6.307,2*aisle+.47,false,false)
   const entrance=cityWall(0,0,d*gate,d>0?0:2)
   portale(entrance,18.182,5.517,5.329,2*aisle+.641,true,true)
   portale(cityWall(0,0,d*(gate-.657),d>0?2:0),18.176,5.519,5.331,2*aisle+.642,false,false)
   const cap=23.911
   entrance.block(0,cap+.789,-.198,13.143,.968,.695,'#e4ceb5',cream)
   for(const [v,u,width] of [[.905,.261,13.29],[1.633,.221,13.19],[1.763,.273,13.36]])entrance.ledge(0,cap+v,width,u,.128,'#b99d80')
   for(const s of [-1,1]){
     entrance.surface(6.037*s,cap-.063,.393,1.033,1.906,'musa',1.05)
     entrance.surface(6.061*s,18.677,.376,.834,4.358,'musa',1.042)
   }
   portale(cityWall(0,0,(cross-.664)*d,d>0?2:0),eaves,6.071,5.511,cross*2,false,false)
   for(let s of [-1,1]){
     const a=cityWall(s*(aisle+cross)*.5,0,cross*d,d>0?0:2)
     const w=cross-aisle
     for(let j=0;j<2;j++)finery(a,0,eaves+3.18*j,w,3.19,j?2:3,.978,false)
     box((aisle+.483)*s,18.376,d*(cross+.299),.236,6.61,.681,'#d1b593',cream)
   }
 }
 lanternDome()
 winterSalon()
 // The pendants hang at different heights around the tree.
 const rng=randomStream(72604)
 for(let j=0;j<21;j++){
   const a=2.4*j,r=1.155+rng()*3.924
   const X=Math.cos(a)*r,Z=Math.sin(a)*r,H=13.42+rng()*8.49
   const b=.124+rng()*.22
   beam(X,H,Z,X,30.969,Z,.011,'#b9a185')
   drum(X,H+b*.912,Z,b*.328,b*.416,b*.271,'#7c643b',7)
   glassBall(X,H,Z,b,'#efbd61')
 }
 tree(0,0,10.282,true,.159)
 galleryVisitors()
}
function galleryVisitors(){
 // Room for clear passage around the tree and between the display cases.
 const paths=[],rand=randomStream(3412)
 function person(id,x,z,direction,run,speed,height,delay=0,look=0){
   const seed=rand()*29.71
   const gait=Passi.path(x,.158,z,run,direction,speed,height,seed,delay)
   paths.push({gait,id,look})
 }
 for(const d of [-1,1]){
   for(const s of [-1,1]){
     for(let j=0;j<3;j++){
       const Z=d*(11.53+j*9.41)
       const X=s*(3.814+j*.121)
       person((j*6+(s>0?5:1)+(d>0?0:4))%14,X,Z,Math.PI/2,3.216,d*s*.913,j%2?1.844:1.689)
       if(j!==2)person((j*4+(s>0?11:0))%14,X+s*.733,Z+.224,Math.PI/2,3.216,d*s*.913,j%2?1.659:1.841,.18,-s)
       person((j*7+(s>0?9:2))%14,s*7.376,Z-1.61,Math.PI/2,3.791,-d*s*.79,1.662)
     }
     person(d===s?2:6,s*5.653,d*3.479,Math.PI/2,1.913,s*.861,1.703)
     person(d===s?0:7,s*6.42,d*3.58,Math.PI/2,1.913,s*.861,1.86,-.51)
     person(s===1?9:4,s*10.892,1.554*d,0,2.441,d*.983,1.768)
   }
   const pairs=[[-1.469,7.021,1.66,.718,[7,3]],[.766,9.832,1.99,-.83,[4,9]],[-1.839,15.195,1.213,.864,[2,0]],
     [1.352,17.737,1.606,-.89,[9,1]],[-1.563,20.715,1.065,.857,[11,0]],[1.426,28.751,1.668,-.832,[4,6]],
     [-.596,32.624,1.817,.963,[5,3]],[-2.217,35.915,2.365,-.78,[13,2]]]
   for(const [x,z,run,v,ids] of pairs){
     const X=d*x,Z=d*z
     person(ids[0],X-.282,Z-.43,.051*d,run,v*d,1.786,-.224,-1)
     person(ids[1],X+.312,Z+.308,.051*d,run,v*d,1.691,.14,1)
   }
 }
 animate((t,cam)=>{
    for(const {gait,id,look} of paths){
      const p=gait(t-3)
      if(!isVisible(p.x,p.y+.93,p.z,1.37))continue
      p.turn+=look*.242*Math.cos(t*1.21+id)
      paintWalker(p,id,cam)
    }
 })
}
function galleryLens(t=3){
 const d=37.681-.903*Math.sin((t-3)*.343)
 return {x:salone.x,y:5.922,z:salone.z+d,shot:7,horizon:.278,fov:69.564,night:0}
}

// An elevated musicians' gallery closes the view beyond the tree.
// The ground storey remains a walk-through passage to the north entrance.
function winterSalon(){
 const {aisle,cross,eaves}=salone,Z=-cross+.842,b=10.362
 const A=cityWall(0,0,Z,0),B=cityWall(0,0,Z-.719,2)
 const edge='#ac8969',mould='#dfc7aa',ivory='#f3e2cb',gold='#b18a4f'
 for(const f of [A,B]){
   const {p,block,ledge,surface,rod}=f
   const w=2*aisle+.282
   arcadeArch(f,0,w,7.358,2.591,.691)
   for(let h of [b-.297,b-.126,b+.196,eaves-.237])ledge(0,h,w,.362,.156,h>b?ivory:edge)
   for(const s of [-1,1]){
     arcadePier(f,s*(aisle-.17),7.39,.723,1)
     const x=s*(aisle/2+1.361)
     finery(f,x,b+.254,aisle-2.69,eaves-b-.456,3,1.028)
     for(let u of [s*2.828,s*(aisle-.21)]){
        block(u,b+.213,.168,.361,eaves-b-.211,.392,mould,ivory)
        surface(u,b+.71,.383,.338,6.31,'musa',1.026)
        block(u,eaves-.754,.36,.672,.261,.251,edge,ivory)
     }
   }
   const r=2.601,T=15.36
   surface(0,b+.022,.022,2*r+.131,eaves-b-.039,'glasshouse',1,undefined,4)
   arcadeArch(f,0,r*2+.6,T,2.503,.259,1.067)
   for(let s of [-1,1])block(s*(r+.11),b+.037,.19,.281,T-b+.211,.382,mould,ivory)
   block(0,b-.123,.653,w,.266,1.35,edge,ivory)
   surface(0,b+.127,1.231,w,1.038,'ironBalcony',.84,[0,0,4,1])
   rod(-aisle,b+1.171,1.262,aisle,b+1.171,1.262,.073,'#594835',7)
   for(let j=-1;j<=1;j++)festoon(p((j-.5)*4.12,b+1.185,1.336),p((j+.5)*4.12,b+1.185,1.336),.52,.91)
   for(let j=-8;j<=8;j++){
      const u=j*.727
      rod(u,b-.687,.084,u,b-.119,1.24,.083,'#a78260',6)
   }
 }
 texture('glasshouse',448,638,(c,w,h)=>{
   const {line,fill,dot,path,glow}=brushes(c,w,h,448,638),r=randomStream(735)
   fill(0,0,448,638,'#c5ac8e')
   c.save();c.beginPath();c.arc(224,243,208,Math.PI,TAU)
   c.lineTo(432,638);c.lineTo(16,638);c.clip()
   fill(0,0,448,638,'#55463c')
   for(let i=0;i<4;i++)for(let j=0;j<6;j++){
     const x=22+101*i,y=j*104+6
     fill(x,y,96,101,['#554c42','#675a4d','#856c54','#826853'][~~(r()*4)])
     line('#ad967c',4,x,y+101,x,y,x+96,y)
     for(let a=0;a<15;a++)line('#ffe2ae16',r()*5,x+87*r(),y,x+46*r(),y+97)
   }
   for(let j=0;j<21;j++)line('#372f27',4,224,244,224+213*Math.cos(j*Math.PI/20),244-214*Math.sin(j*Math.PI/20))
   for(let y of [243,432,558])line('#39291e',14,0,y,448,y)
   for(let x of [78,187,261,367])glow(x,327,119,'#f2b0493e')
   c.restore()
   for(let j=0;j<4;j++){
     c.beginPath();c.arc(224,243,201+j*4.29,Math.PI,TAU)
     c.strokeStyle=['#e1c296','#745636','#bc9366','#fbedcf'][j];c.lineWidth=5;c.stroke()
   }
 })
}

// The high southern vestibule clears the stone lintel of the first triumphal
// arch. The glazed gables join both roof profiles without an open seam.
function salonRoof(gate,L){
 const {eaves,aisle}=salone
 const half=8.314,b=21.112,rise=8.161
 galleryVault((u,h,t)=>[u,h,gate+t],2*half,L,b,rise,6)
 for(let s of [-1,1]){
    const z=gate+L*.5,x=s*half
    const f=cityWall(x,0,z,s===1?3:1)
    const w=half-aisle
    box(s*(half-w*.5),eaves+.724,z,w+.121,.271,L,'#876e56',cream)
    box(x,19.014,z,.255,b-19.014,L,'#c9aa85',cream)
    for(let j=0;j<6;j++){
       const u=L*((j+.5)/6-.5),a=L/6
       f.surface(u,19.174,.147,a-.072,1.702,'frostglass',.865,undefined,9)
       f.block(u-.491*a,19.139,.188,.141,1.912,.191,'#967453',cream)
       for(let k=-2;k<=2;k++)f.rod(u+k*a/6,19.151,.192,u+k*a/6,b,.192,.0242,'#423f39',5)
       f.rod(u-.5*a,19.852,.204,u+.5*a,19.852,.204,.0311,'#614d38')
    }
    for(let y of [19.014,b-.22,b-.071])f.ledge(0,y,L,.229,.131,'#ac8b6a')
    const m=cityWall(s*aisle,eaves,z,s===1?3:1)
    m.block(0,0,-.186,L,1.21,.381,'#ceb399',cream)
    m.ledge(0,.442,L,.277,.194,'#dac0a2')
    m.ledge(0,1.104,L,.236,.087,'#998065')
    for(let j=0;j<55;j++)m.block((j+.5)*L/55-L/2,.746,.074,.214,.351,.151,'#eccfac')
 }
 for(let end of [gate-.023,gate+L+.026]){
   const point=i=>[half*Math.cos(i*Math.PI/48),b+rise*Math.sin(i*Math.PI/48),end]
   const edge=i=>{
      const [x,y,z]=point(i)
      return [x,Math.min(y,Math.abs(x)<6.63?25.369:18.683),z]
   }
   for(let j=0;j<48;j++){
      const a=point(j),u=point(j+1),v=edge(j+1),q=edge(j)
      quad(a,u,v,q,'frostglass',1.021,9)
      beam(...a,...q,.021,'#9e9b8d')
   }
 }
}
