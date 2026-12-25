// Ground washes are stored in town coordinates. A footprint remains on its
// own paving stone in the reverse view. "z" increases towards the film camera.
function pavedSquare(name,cx,cz,width,depth,height,pixels,seed,painter){
 const ph=Math.round(pixels*depth/width)
 texture(name,pixels,ph,(c,w,h)=>{
  const rnd=randomStream(seed),pick=(...args)=>args[Math.floor(rnd()*args.length)]
  const left=cx-width/2,front=cz-depth/2
  c.scale(w/width,h/depth);c.translate(-left,-front)
  c.lineJoin='round';c.lineCap='round'
  const mix2=(p,q,t)=>p.map((v,i)=>mix(v,q[i],t))
  function ink(points,pigment,width,closed=false){
   c.beginPath();c.moveTo(...points[0])
   for(let i=1;i<points.length;i++)c.lineTo(...points[i])
   if(closed)c.closePath()
   if(width){c.strokeStyle=pigment;c.lineWidth=width;c.stroke()}
   else {c.fillStyle=pigment;c.fill()}
  }
  function wash(x,z,rx,rz,pigment){
   c.save();c.translate(x,z);c.scale(rx,rz)
   const g=c.createRadialGradient(0,0,0,0,0,1)
   g.addColorStop(0,pigment);g.addColorStop(1,pigment.slice(0,7)+'00')
   c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
  }
  function blot(count=920){
   for(let i=0;i<count;i++){
    const x=left+rnd()*width,z=front+rnd()*depth
    const a=.1+rnd()*1.46,r=rnd()
    wash(x,z,a,a*(.22+rnd()),r<.34?'#66504022':r<.48?'#97866c26':'#fffdf4ac')
   }
  }
  function chips(count,scale=1){
   for(let i=0;i<count;i++){
    const x=left+rnd()*width,z=front+rnd()*depth
    const a=scale*(.033+rnd()**3*.64),b=(rnd()-.52)*a*.59
    ink([[x,z],[x+a*.56,z+b*.42],[x+a,z+b]],pick('#fffdf5b5','#fffdf577','#473b301b','#78634814'),scale*(.014+.045*rnd()))
   }
  }
  function sett(x,z,u,v,light,edge=.42,joint=0){
    if(joint>0){x+=joint;z+=joint;u-=joint*2;v-=joint*2}
    const d=u*.06,a=rnd()*d,b=rnd()*d
    const shape=[[x+a,z+.016],[x+u-d,z+b*.38],[x+u-.006,z+d*.94],[x+u-.018,z+v-d],[x+u-d,z+v-.012],[x+.028,z+v-b],[x+.009,z+v-d],[x+.006,z+d]]
    const k=Math.round(light)
    ink(shape,'rgb('+k+','+(k-13)+','+(k-25)+')')
    ink(shape,'rgba(79,58,48,'+edge+')',.017,true)
    ink([shape[6],shape[7],shape[0],shape[1]],'#fffbeeab',.019)
    if(rnd()<.39)ink([[x+u*.23,z+v*.37],[x+u*.63,z+v*.5]],'#715e492f',.013)
  }
  function paving(x1,z1,x2,z2,w,d,curve,fade,lum=149,joint=0){
    for(let row=0;z1+d*row<z2;row++){
     const Z=z1+d*row
     for(let x=x1-(row%2)*w*.5;x<x2;x+=w){
      const z=Z+curve(x,Z)
      const a=fade(x+.5*w,z)
      if(a<.028)continue
      c.globalAlpha=clamp(a*(.59+rnd()*.56))
      sett(x,z,w,d,lum+51*(rnd()-.5),joint?.12:.42,joint);c.globalAlpha=1
     }
    }
  }
  function walkway(edge,turn){
   const steps=100,path=[]
   for(let i=0;i<=steps;i++){
     const x=left+width*i/steps
     path.push([x,edge+turn(x)])
   }
   ink([[left,front],[left+width,front],...path.slice().reverse()],'#b9ab99')
   c.save();c.clip()
   paving(left,front-.1,left+width,edge+1.31,.793,.641,()=>0,()=>1.22,192)
   for(let i=0;i<900;i++)wash(left+width*rnd(),front+rnd()*(edge-front+2),rnd()*1.3,rnd()*.63,rnd()<.5?'#fff9e262':'#56443633')
   c.restore()
   ink(path,'#604936dc',.16);ink(path.map(([x,z])=>[x,z-.078]),'#fff6e8',.122)
   for(let i=0;i<153;i++){
    const x=left+width*rnd(),z=edge+turn(x)
    wash(x,z-.17,1.4*rnd(),.05+rnd()*.61,'#fffdf7f6')
   }
   // Reflected shop light pools. Leave a scatter of dark wet joints.
   for(let x=-24;x<=24;x+=4){
     wash(x,.22,2.49,3.67,'#80522f75');wash(x,.85,1.61,2.14,'#ffcd7773')
     wash(x,1.55,1.16,3.23,'#ffe8a87c')
   }
  }
  function trail(points,span=1,alpha=.7,n=2){
    const [a,b,c0,d]=points
    const at=t=>mix2(mix2(mix2(a,b,t),mix2(b,c0,t),t),mix2(mix2(b,c0,t),mix2(c0,d,t),t),t)
    for(let j=0;j<n;j++){
     const offset=span*(j-(n-1)*.5),P=[]
     for(let k=0;k<=116;k++){
      const t=k/116,[x,z]=at(t),[u,v]=at(t+.005)
      const r=(offset+(rnd()-.5)*.042)/Math.hypot(u-x,v-z)
      P.push([x+(z-v)*r,z+(u-x)*r])
     }
     c.globalAlpha=alpha
     ink(P,name==='vallata'?'#6468748a':'#8977626e',.126);ink(P,name==='vallata'?'#65677357':'#806f6153',.041)
     ink(P.map(([x,z])=>[x-.063,z-.064]),'#fffff9ad',.037)
     for(let k=1;k<115;k++){
       const [x,z]=P[k]
       if(rnd()<.22)wash(x,z,.21,.184,'#fffdf4ca')
       if(rnd()<.12)ink([P[k],P[k+1]],'#6b574377',.06*rnd()+.018)
     }
     c.globalAlpha=1
    }
  }
  function walk(x,z,theta,steps,s=1,alpha=.6){
   c.globalAlpha=alpha
   for(let j=0;j<steps;j++){
    const side=j%2?-1:1,d=(.38+rnd()*.17)*s
    theta+=.097*(rnd()-.5);x+=d*Math.cos(theta);z+=d*Math.sin(theta)
    if(rnd()<.097)continue
    c.save();c.translate(x,z);c.rotate(theta+side*.126+(rnd()-.5)*.143)
    c.translate(0,side*(.096+rnd()*.03)*s)
    const color=pick('#736459aa','#8f826baf','#79685872','#4d47456b')
    ink([[-.085*s,.057*s],[.092*s,.057*s]],'#fffdfa',.035*s)
    ink([[-.084*s,0],[-.055*s,0]],color,.081*s)
    ink([[.021*s,0],[.087*s,0]],color,.097*s)
    c.restore()
   }
   c.globalAlpha=1
  }
  c.fillStyle='#ede9e1';c.fillRect(left,front,width,depth)
  blot(1261);chips(7603)
  painter({c,left,front,ink,blot,chips,wash,paving,trail,walk,walkway,rnd,pick})
  chips(11248,.69)
 },false)
 floorAt(cx,height,cz,width,depth,name,1,8)
}

function mercatoPaving(turin){
 pavedSquare(turin?'portici':'borgo',0,11.5,48,25,.016,2048,turin?528:529,
 ({ink,trail,walk,paving,walkway,wash,blot,rnd})=>{
  const road=turin?12.03:9.73
  paving(-24,2,24,24,.379,.263,(x,z)=>.096*Math.sin(x*.39+z*.014),
   (x,z)=>Math.max(clamp(1.58-Math.abs(z-road)*(turin?.498:.404)+Math.sin(x)*.191),clamp(1.37-Math.abs(x)*.623-.052*Math.abs(z-13)))+.144*(rnd()-.58),turin?144:146)
  for(const s of [-1,1]){
   for(let j=0;j<3;j++){
    const x=s*(.57+j*.44)
    trail([[x,25],[x,road+.4],[1.5*s,road+j*.47],[24*s,road+j*.47]],1.136,.77-.133*j)
   }
   trail([[s*.47,3],[s*.74,road],[2.6*s,road-.28],[23*s,road-1.83]],1.23,.73)
   for(let j=0;j<4;j++)walk(-19,rnd()*8+6,(rnd()-.5)*.265,83,rnd()*.3+.9,.51)
   walk(s*.5,4,.5*Math.PI+s*.24,41,1.09,.61)
  }
  blot(281)
  for(let s of [-1,1]){
    for(let j=0;j<3;j++){
      const x=s*(.85+j*.69)
      trail([[x,21.5],[x*.81,road-.89],[4.63*s,road+j*.384],[24*s,road-2.18+j*.239]],.833,.976,3)
    }
  }
  walkway(turin?6.171:4.79,x=>.334*Math.cos(x*.46)+.41*Math.exp(-.1*x*x))
  for(let j=0;j<234;j++){
    const x=rnd()*48-24
    wash(x,(turin?6.171:4.79)+.334*Math.cos(.46*x),.716*rnd(),rnd()*.36,'#fffdf3cd')
  }
 })
}

function snowyValley(){
 pavedSquare('vallata',0,19.7,48,41,.012,1944,921,({ink,blot,chips,wash,paving,trail,walk,walkway,rnd})=>{
  for(let j=0;j<16;j++){
   const x=-21+j*2.9
   wash(x,1,4.9,3.84,'#604a3e73');wash(x,1.36,1.77,2.4,'#ffca694f')
  }
  for(let i=0;i<5;i++){
   const k=-2.07+1.066*i
   trail([[4.39+k*.35,-1],[7.16+k*.46,12+i*.37],[-3.79+k*.91,15-i*.63],[.82+k*3.71,40]],.507,i===2?.89:.47)
   walk(k*.87-1.11,34.42,-1.27+.04*i,54,1.44,.786)
  }
  for(let s of [-1,1]){
   walk(4.376+s*1.312,1.487,1.58+s*.261,70,1.32,.85)
   trail([[5,0],[2,15],[-4,18],[5+s*2.11,34]],.487,.536)
   wash(s*4,25,12,5,'#a6b5c454')
  }
  trail([[-16,10.8],[-5,10.8],[5,10.8],[16,10.8]],.494,.59)
  trail([[-16,19],[-5,17.9],[5,17.9],[16,18.53]],.488,.74)
  trail([[-20,1.7],[-.5,6],[2,21],[16,25]],.735,.78)
  for(let i=0;i<8;i++)walk(-19,1.97+2.04*i,.014,83,1.1,.54)
  for(let i=0;i<79;i++){
   wash((rnd()-.5)*40,8+rnd()*27,1+rnd()*6,.23+rnd()*2.61,'#78839522')
  }
  for(let s of [-1,1]){
    wash(s*8.77,15.8,3.22,1.79,'#5c534a70')
    wash(s*8.77,16.1,1.36,.65,s<0?'#fbb55059':'#4957663f')
  }
  chips(5811,1.41)
 })
}

function piazzaDuomo(){
 pavedSquare('cattedrale',0,77.5,54,57,.016,2034,275,({trail,walk,paving,ink,wash,blot,rnd})=>{
  const track=87.375
  paving(-26,50,26,105,.412,.277,(x,z)=>.025*Math.sin(x), (x,z)=>{
    const apron=clamp(1.38-Math.abs(z-89.54)*.855)
    const arc=clamp(1.1-Math.abs(Math.abs(x)-7.3)*.44-.014*Math.abs(z-72))
    return Math.max(apron,arc*.71,clamp(1.08-Math.abs(x)*.35)*clamp((z-92)*.3))
  },124)
  for(let s of [-1,1]){
    for(let i=0;i<3;i++){
     const f=s*(5.73+i*1.27)
     trail([[f+.42,49],[f-.85,78],[f,82],[s*27,83+i*.5]],1.091,.78)
     trail([[s*.671+i*.57,107],[s*.67+i*.6,90.5],[s*4,90.5],[s*26,90.64]],1.043,.65)
     walk(f,52,Math.PI*.5,95,1.3,.43)
    }
    for(let j=0;j<2;j++){
      const u=s*(3.57+j*1.53)
      trail([[u,72],[u+s*.6,80],[s*12,81.51+j*1.1],[s*18,82.16+j*1.31]],.603,.876)
      const lane=s*(.74+1.4*j)
      trail([[lane,99],[lane,90.73],[lane*3.5,90.27],[s*14,90.67]],.601,.921)
    }
    trail([[s*3.74,48],[s*3.32,74],[s*3.67,79],[s*6.36,81]],1.27,.57)
    for(let z of [83.322,84.772,86.65,88.10]){
      ink([[-27,z],[27,z]],'#7f6956ab',.317)
      ink([[-27,z+.127],[27,z+.127]],'#fffff4',.059)
    }
  }
  for(let j=0;j<5;j++)walk(-24,88+rnd()*5,rnd()*.071,86,1.3,.49)
  wash(0,76.5,6.6,5.4,'#645143c9')
  blot(203)
 })
}
function carouselSnow(){
 pavedSquare('natale',0,96,38,68,.015,1992,915,({c,trail,walk,paving,ink,wash,blot,rnd,chips})=>{
   for(let i=0;i<3;i++){
     const x=rnd()*12-6,z=rnd()*3-1
     trail([[x,131],[x-4,111],[x+8,95+z*3],[x+3*z,65]],.84+rnd()*.33,.322)
     walk(x,131,-1.47+rnd()*.31,104,1.33,.7)
   }
   for(let i=0;i<12;i++)walk(-20,82+i*3.41,-.164+rnd()*.33,91,1.37,.678)
   for(let s of [-1,1]){
    for(let i=0;i<8;i++)walk(s*(3+i),69,1.294+rnd()*.54,102,1.31,.798)
    for(let j=0;j<=4;j++)wash(s*9.4,63+j*11,8.19,6.76,'#d692405f')
   }
   // Melted patch in the forecourt and the tamped path to the stalls.
   paving(-17,68,17,127,.398,.28,(x,z)=>.218*Math.sin(x*.571+z*.01),(x,z)=>{
     const salt=.133*Math.cos(x*3.19-z)+.164*Math.sin(1.71*z)
     const block=clamp(1.169-.372*Math.abs(x+.633)-.141*Math.abs(z-109.52)+salt)
     const stalls=clamp(1.038-.571*Math.abs(Math.abs(x)-8.43)+salt)
     return Math.max(.87*block,.789*stalls)
   },123,.018)
   for(let s of [-1,1]){
     for(let j=0;j<3;j++){
       const x=s*6.01+(j-1)*.207
       trail([[x,78],[x*1.37,92],[s*-7.13,98],[s*-16.19,111]],.997,.917-j*.137)
       trail([[x*.85,83],[x*.651,88],[x*.987,90],[x*1.28,111]],.901,.647-j*.124)
     }
     for(let i=0;i<6;i++){
       const x=1.127*rnd()+s*4.737
       walk(x,85+4*rnd(),1.467+s*.642,52,1.403,.846)
       walk(x,104+rnd()*4,-1.236-s*.632,48,1.397,.811)
     }
     for(const {x,z,angle} of boothLine(s)){
      const A=x-s*2.74*Math.cos(angle),Z=z+2.74*s*Math.sin(angle)
      wash(x,z,4.595,3.277,'#36281ed3')
      wash(A,Z,2.416,3.129,'#e6a25795')
      wash(A,Z,1.877,2.644,'#ffe09991')
     }
     for(let j=0;j<2;j++){
       const d=.69*s+.23*j
       const path=[[4.38+d,83.41],[13.29+d*.79,91.52],[-4.324+d,100.21],[-14.281+d,103.136]]
       trail(path,1.266,.922,2)
     }
   }
   for(let j=0;j<3;j++){
     const q=j*.184-.179
     trail([[-2.159+q,122],[-2.58+q,108],[-.519+q,103],[-4.51+q,91]],.943,.62)
   }
   for(let i=0;i<600;i++){
     const x=34*rnd()-17,z=83+rnd()*38
     const k=.06+.45*rnd(),d=.5-rnd()
     ink([[x,z],[x+d*k,z+k*.38],[x+d*k*.7,z+k]],rnd()<.479?'#5d493742':'#fffdf5aa',k*.471)
   }
   wash(0,77.35,7.84,6.13,'#8d673ca9')
   wash(.29,80.734,7.544,4.237,'#ffd0779d')
   blot(586)
   chips(2803,1.4)
 })
}

// Sampietrini radiate from the crossing. The two paved lanes are swept
// locally, leaving the lime-white wash in the joints and at their margins.
function piazzaSpagna(){
 pavedSquare('pietrini',5,15.84,65,34,.026,3440,1211,
 ({c,left,front,ink,trail,walk,walkway,wash,paving,blot,rnd,chips})=>{
  const x0=12.845,z0=14.711
  c.fillStyle='#fffdf68c';c.fillRect(left,front,65,34)
  paving(-7,4,28,34,.485,.327,(x,z)=>.39*Math.cos((x-10)*.47+.063*z),
   (x,z)=>clamp(.93-.183*Math.abs(x-10.51+1.19*Math.sin(.53*z))+.23*Math.sin(x*1.33+z*2.106)+.144*rnd())*clamp((z-18.84)*.27),126,.027)
  for(const s of [-1,1]){
    c.save();c.translate(x0,z0);c.rotate(Math.PI/2-s*.754)
    const bend=(x,z)=>.01143*x-.00264*Math.min(x,1)**2+.047*Math.cos(x)
    const points=(d)=>Array.from({length:39},(_,i)=>[i-19,d+bend(i-19,0)])
    ink(points(0),'#b59e8019',2.78)
    for(let i of [-1,1]){
     ink(points(i*1.311),'#7f684e72',.092)
     ink(points(i*1.369),'#fffdf3de',.102)
     ink(points(i*.799),'#654f461e',.206)
    }
    paving(-19,-1.43,20,1.35,.45,.292,bend,(x,z)=>{
     const v=Math.abs(z-bend(x))
     const covered=Math.abs(x)<1.673 && s===1
     const drift=.156*Math.cos(x*1.8-z*.266)+.127*Math.sin(x*3.961+z*1.634)
     return covered?.116:clamp(.983-.302*v+drift+.243*(rnd()-.51))*clamp(1.22-.047*Math.abs(x))
    },129,.025)
    for(let j=0;j<157;j++){
     const x=36*rnd()-18,z=(rnd()-.5)*5+bend(x)
     wash(x,z,.15+rnd()*1.44,.14+rnd()*.58,'#fffdf3b6')
    }
    c.restore()
    walk(x0+s*1.28,1.36,Math.PI/2-s*.023,65,1.13,.81)
    walk(x0+s*9.7,3.63,Math.PI/2+s*.674,64,1.19,.6)
    trail([[x0+s*14,32],[x0+s*9,24],[x0-s*9.2,7.2],[x0-s*22,6.416]],1.41,.44)
  }
  for(let j=0;j<13;j++){
   const x=rnd()*38-6,z=4.211+rnd()*18
   walk(x,z,rnd()*Math.PI*2,16+31*rnd(),1+rnd()*.41,.733)
  }
  for(let i=0;i<7;i++)walk(-8,4.627+rnd()*5.343,(rnd()-.5)*.14,81,1.35,.8)
  blot(390)
  for(let j=0;j<11;j++)walk(.74+j*2.868,31,-2.96+j*.382,37,1.615,.799)
  // Continuously curving kerb, warm patches under the two shop windows.
  walkway(5.034,x=>1.706*Math.cos(.203*(x-5.4))+.241*Math.sin(1.133*x))
  for(let i of [16.846,19.897,23.187]){
   wash(i,.231,1.606,3.154,'#80492b76')
   wash(i,.822,1.247,2.374,'#ffd382c3')
   wash(i,1.69,.732,1.227,'#fff7d1b7')
  }
  for(let x=-27;x<37;x+=.512){
   const z=5.034+1.706*Math.cos(.203*(x-5.4))+.241*Math.sin(1.133*x)
   const d=.346+.439*rnd()
   wash(x,z+.26+rnd()*.426,d,d*.587,'#fffdf6cb')
   if(rnd()<.47)wash(x,z-.184,d*.77,d*.315,'#58423159')
  }
  chips(3455)
 })
}
