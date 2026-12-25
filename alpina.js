// Dolomite village. The recessed valley street is a continuous ramp between
// the three terraces. Its surface is shared by the pedestrians and buildings.
function alpineMaterials(){
  texture('cedar',768,512,(c,w,h)=>{
    const {line,fill,dot}=brushes(c,w,h,768,512)
    const r=randomStream(658)
    fill(0,0,768,512,'#704831')
    for(let i=0;i<32;i++){
      const x=i*24
      fill(x,0,22,512,i%4?'#875c41':'#744933')
      line('#391d16',2,x,0,x,512);line('#e4a977',1.27,x+2,0,x+2,512)
      for(let j=0;j<23;j++){
        const u=x+2+r()*18,v=r()*565-53
        line(j%2?'#eca46c76':'#432b228e',r()*2,u,v,u+2*r(),v+26,u+r()*3,v+40+110*r())
      }
      for(let j=0;j<4;j++){
        const v=r()*512
        dot(x+11,v,4.7,'#553323');dot(x+11,v,2.7,'#a76e46')
      }
    }
  },true)
  texture('fresco',512,512,(c,w,h)=>{
    const {line,fill,dot}=brushes(c,w,h,512,512),r=randomStream(86)
    fill(0,0,512,512,'#f0dfc5')
    for(let i=0;i<5921;i++){
      const x=r()*512,y=r()*512
      dot(x,y,r()**6*37+1,r()<.35?'#8156340b':'#fff4e20d')
      if(r()<.086)line('#74452f25',.5+r(),x,y,x+7,y-2,x+9,y-1)
    }
  },true)
  texture('raffle',420,176,(c,w,h)=>{
    const {line,fill,dot,path}=brushes(c,w,h,420,176)
    for(let i=0;i<10;i++){
      const x=i*42+21
      const wood=i%3?'#996343':'#774329'
      path([x-17,6,x-17,49,x-6,64,x-5,77,x-19,113,x-16,156,x+16,156,x+19,113,x+5,77,x+6,64,x+17,49,x+17,6],wood,'#40251a',4)
      line('#dda873',2,x-13,8,x-13,49,x-3,65,x-3,77,x-12,118,x-13,158)
      dot(x,117,8,'#673723');dot(x,115,4,'#e3aa75')
      dot(x,37,6,'#39251f')
    }
    for(const y of [0,151]){
      fill(0,y,420,25,'#44271c');fill(0,y+2,420,15,'#7d4630')
      line('#f0b87c',3,0,y+4,420,y+4)
    }
    line('#e2dacc',11,0,7,420,5);line('#fffbee',6,0,3,420,1)
  },true)
  texture('valPane',336,328,(c,w,h)=>{
    const {line,fill,dot,path,glow}=brushes(c,w,h,336,328)
    fill(0,0,336,328,'#523926')
    for(let x of [17,176])for(let y of [20,164]){
      const g=c.createLinearGradient(x,y,x+93,y+139)
      g.addColorStop(0,'#6f4328');g.addColorStop(.34,'#d88947');g.addColorStop(.97,'#ffe0a8')
      fill(x,y,140,130,g);line('#ffe1a1',4,x+140,y,x+140,y+130,x,y+130)
      for(let j=0;j<6;j++)line('#f4ce8e99',2,x+43+j*13,y,x+j*10,y+130)
    }
    glow(166,220,155,'#ffe49dd5')
    for(let x of [0,164,327])line('#cb9269',5,x+4,0,x+4,329)
    for(let y of [0,150,306])line('#a36f46',5,0,y+5,335,y+5)
    line('#381b12',4,172,3,172,116);path([150,116,194,116,210,161,134,161],'#f2b85c','#65361a',3)
    glow(172,164,92,'#ffffe3');dot(172,162,10,'#fffce1')
  })
  texture('shingle',768,768,(c,w,h)=>{
    const {line,fill,dot}=brushes(c,w,h,768,768),r=randomStream(5931)
    fill(0,0,768,768,'#dedbd2')
    for(let j=0;j<15;j++)for(let i=-1;i<15;i++){
      const x=(i+.5*(j%2))*51.2,y=j*51.2
      fill(x,y,50.3,49.4,r()>.37?'#f4f1e7':'#ede8de')
      line('#6656446a',1.51,x,y,x,y+49,x+51,y+49)
      line('#fffff2',4,x+2,y+6,x+2,y+49)
    }
    for(let n=0;n<1780;n++){
      const x=r()*768,y=r()*768
      dot(x,y,7+43*r()**2,r()>.23?'#f5f1e94d':'#c5c2b612')
    }
    for(let n=0;n<6400;n++)dot(r()*768,r()*768,r()*5,r()>.32?'#fffefe42':'#7c6e5210')
  },true)
}
function alpineRail(wall,base,width,depth,height,full){
  const {p,block,surface,rod}=wall
  const bays=width>4?4:2
  surface(0,base,depth,width,height,'raffle',.99,[0,0,width/1.77,1])
  block(0,base+height-.052,depth,width+.09,.073,.11,'#713f29',snow)
  for(const side of [-1,1]){
    const x=side*width*.496
    rod(x,base+height*.93,.016,x,base+height*.93,depth,.058,'#583123')
    rod(x,base+height,.016,x,base+height,depth,.04,snow)
    quad(p(x,base+height,.025),p(x,base+height,depth),p(x,base,depth),p(x,base,0),'raffle',.94,0,[0,0,.412,1])
  }
  for(let i=0;i<=bays;i++){
    const u=width*(i/bays-.5),v=base+height+.033
    const pos=p(u,v,depth+.072)
    block(u,base,depth,.114,height+.02,.129,'#78492e',snow)
    const c=i===bays/2
    if(full){
      if(i<bays)festoon(pos,p(u+width/bays,v,depth+.072),height*.352,1)
      if(c||i===0||i===bays)silkBow(...p(u,v,depth+.216),c?.527:.363)
      else gem3(...p(u,v-.03,depth+.22),.085,'#ba2634')
    }else if(c)silkBow(...pos,.43)
    if(i<bays)rod(u,base-.29,.05,u,base+.04,depth,.06,'#553023')
  }
}
// An oriel with three glazed faces projects above the corner door.
function oriel(x,y,z,r=.676){
 const timber='#69432f'
 const verts=[[-1,.02],[-1,.63],[-.52,1.09],[.52,1.09],[1,.63],[1,.02]]
 const pt=(k,b,d=1)=>[x+verts[k][0]*r*d,y+b,z+verts[k][1]*r*d]
 const edge=(b,h,a,d,col)=>{
  for(let i=0;i<5;i++)quad(pt(i,b+h,d),pt(i+1,b+h,d),pt(i+1,b,a),pt(i,b,a),'solid',postWash(col,1.11-i*.081))
 }
 edge(-.63,.58,.119,.98,'#ad8257')
 for(const a of [-.123,.101,.649,1.787])edge(a,.104,1.066,1.151,timber)
 edge(1.815,.453,1.19,.47,'#575148')
 for(let i=0;i<5;i++){
  quad(pt(i,1.842),pt(i+1,1.842),pt(i+1,.038),pt(i,.038),'valPane',i===2?1:.86)
  quad(pt(i,.604,1.027),pt(i+1,.604,1.027),pt(i+1,.208,1.027),pt(i,.208,1.027),'solid','#af8056')
  const a=pt(i,.264,1.049),b=pt(i+1,.264,1.049)
  const mid=a.map((x,k)=>(x+b[k])*.5);mid[1]+=.156
  gem3(...mid,.107,'#e9c799')
  beam(...pt(i,1.883,1.227),...pt(i+1,1.883,1.227),.034,snow)
  beam(...pt(i,2.351,.26),...pt(i,1.879,1.213),.036,sand)
 }
 for(let i=0;i<6;i++)beam(...pt(i,-.114),...pt(i,1.868),.044,timber,5)
 drum(x,y+2.216,z+.17,r*.568,.133,0,'#655344',8)
 drum(x,y-.805,z+.097,.03,.292,.133,'#876449',7)
}
// Fretwork, soffits and carved timber braces wrap both gables.
function alpineTrim(top,side,depth,w,rise,ornate){
 const {rod,p,block}=top
 const D=side*(depth+.188)
 for(const s of [-1,1]){
   rod(0,rise*.89,D,s*w*.447,0,D,.077,'#4e2d1d')
   rod(0,rise*.873,D,s*w*.447,-.053,D,.032,'#d5935b')
   rod(s*w*.168,rise*.577,D,s*w*.168,-.016,D,.051,'#4f3123')
   for(let i=1;i<14;i++){
     const f=i/14,x=f*w*.432*s
     rod(x,rise*(.871-.88*f),D,x,rise*(.835-.88*f),D,.054,'#aa754b')
   }
   if(!ornate)continue
   const centerX=.069*w*s
   let old
   for(let k=0;k<=25;k++){
     const a=TAU*k/20,r=.06*rise*(1-k/34)
     const now=[centerX+s*r*Math.cos(a),rise*.588+r*Math.sin(a),D]
     if(old)rod(...old,...now,.022,'#d4a063')
     old=now
   }
 }
 rod(0,rise,D,0,.484*rise,D,.058,'#54311e')
 rod(-.209*w,rise*.45,D,.209*w,rise*.45,D,.061,'#714429')
 if(ornate){
   for(let s of [-1,1]){
     rod(s*w*.146,rise*.441,D,s*w*.146,0,D,.058,'#55341f')
     rod(s*w*.146,.036,D,s*w*.146,-.189,D-.21*side,.063,'#653925')
   }
   const railW=.352*w
   top.surface(0,-.047,D+side*.161,railW,.526,'raffle',.96,[0,0,1.51,1])
   top.block(0,-.096,D,.369*w,.115,.607,'#653824')
   for(const i of [-1,0,1]){
     silkBow(...p(i*.5*railW,.421,D+side*.218),i?.264:.438,side<0?Math.PI:0)
     if(i)festoon(p(i*.5*railW,.429,D+side*.185),p(0,.429,D+side*.185),.176,1.26)
   }
 }
}

function woodsmoke(x,y,z,seed){
  const X=origin[0]+x,Z=origin[2]+z
  animate((t,cam)=>{
    if(!isVisible(x,y+1.73,z,3.5))return
    for(let i=0;i<22;i++){
      const u=(t*.269+i/22+seed)%1
      const drift=1.61*u*u+.407*Math.sin(t*1.47+seed+u*4.98)*u+.209*Math.sin(t*.86+seed+i*1.842)*u
      const a=.41+2.06*u+.329*Math.sin(u*6)
      const density=.919*(1-u*u)*clamp(u*7)
      face(x+drift,y+u*3.92-a*.487,z-.461*u,a,a,'steam',[.989,.984,-Math.max(.0004,density)],5,Math.atan2(cam.x-X,cam.z-Z))
    }
  })
}

function villageBell(){
  // The nave has a snow-capped hip, four bell louvers and a scored copper spire.
  const X=2.986,Z=-29.48,stone='#b79b7d'
  const base=2.64
  footprint(3.56,-33.37,7.581,11.7,24.56)
  box(3.56,base,-33.37,7.577,7.51,11.69,'#e7d5bb')
  hipRoof(3.56,10.129,-33.37,8.08,12.1,3.35)
  const nave=(side)=>{
    const w=cityWall(3.56+(side===1?3.794:side===3?-3.794:0),base,-33.37+(side===0?5.856:side===2?-5.856:0),side)
    const d=side%2?11.682:7.562
    w.surface(0,0,0,d,7.505,'fresco',1,[0,0,1.5,1])
    for(let j of [-1,0,1]){
      const a=j*d*.319
      const door=!j&&side===0
      if(door){
        w.surface(0,0,.041,2.17,3.31,'courtyard',1,[.157,.398,.22,.666])
        porch(w,0,0,1.09,2.586,.905,.174,stone,12)
        for(let s of [-1,1])w.block(s*1.162,0,.072,.156,2.582,.17,stone)
      }else{
        w.surface(a,2.74,.017,1.21,2.98,'forte',1,[.054,.183,.277,.413])
        porch(w,a,2.74,.587,2.278,.549,.115,stone,12,true)
        w.ledge(a,2.65,1.506,.227,.122,stone)
      }
    }
    w.ledge(0,7.19,d+.101,.188,.155,'#a08265')
  }
  for(let side=0;side<4;side++)nave(side)
  const top=19.387,r=1.288
  box(X,base,Z,2*r,top-base,2*r,'#ecdcc0')
  for(const b of [12.414,16.328,19.116,19.317])
    box(X,b,Z,2.744,.134,2.744,b<16?stone:'#735039',sandLight)
  for(let i=0;i<4;i++){
    const f=cityWall(X+(i===1?r:i===3?-r:0),0,Z+(i===0?r:i===2?-r:0),i)
    f.surface(0,10.071,.026,2*r,9.24,'fresco',1)
    for(let j=0;j<19;j++)for(let s of [-1,1]){
      f.block(s*(r-.102-(j%2)*.085),10.34+j*.459,.027,.204+.154*(j%2),.43,.064,j%3?stone:'#9d7658')
    }
    for(let j=0;j<3;j++){
      f.surface(0,12.937+j*1.169,.044,.177,.389,'solid','#3e291c')
      f.ledge(0,12.861+j*1.169,.263,.12,.068,stone)
    }
    const base=16.662
    f.surface(0,base,.046,1.126,1.394,'solid','#3f322b')
    for(let j=0;j<16;j++){
      const edge=k=>f.p(.564*Math.cos(k*Math.PI/16),base+1.365+.563*Math.sin(k*Math.PI/16),.046)
      quad(edge(j),edge(j+1),f.p(0,base+1.363,.047),null,'solid','#3b2d25')
    }
    porch(f,0,base,.612,1.367,.647,.169,stone)
    for(let s of [-1,1])f.block(s*.66,base,.11,.159,1.389,.176,stone)
    for(let j=0;j<15;j++){
      const y=.049+j*.124,w=j>10?1.071*Math.sqrt(1-((y-1.354)/.584)**2):1.08
      f.rod(-w*.5,base+y,.096,w*.5,base+y,.096,.038,'#674a32')
    }
    f.ledge(0,base-.109,1.73,.247,.12,stone)
    f.ledge(0,19.155,2.923,.193,.086,umber)
  }
  const roof=(i,a,b)=>[X+a*[-1,1,1,-1][i%4],top+b,Z+a*[1,1,-1,-1][i%4]]
  const ring=[[1.62,0],[1.156,.447],[.95,.923],[.514,2.61],[.08,5.353]]
  for(let k=0;k<4;k++)for(let i=0;i<4;i++){
    const [a,u]=ring[k],[b,v]=ring[k+1]
    quad(roof(i,b,v),roof(i+1,b,v),roof(i+1,a,u),roof(i,a,u),'shingle',k===0?(i%2?.92:1.012):i%2?[.339,.313,.297]:[.452,.376,.314])
    beam(...roof(i,a,u),...roof(i,b,v),k<2?.073:.038,k===0?snow:'#392923')
    if(!k)beam(...roof(i,a,u),...roof(i+1,a,u),.083,umber)
  }
  drum(X,top+5.081,Z,.084,.975,.037,'#5b402d',8)
  gem3(X,top+5.458,Z,.151,'#b98741')
  beam(X-.23,top+5.871,Z,X+.23,top+5.871,Z,.04,umber)
}
// The sloped street meets the church forecourt and backs of the lodges.
// Avoid a cliff edge or a single floating step in the alley.
const alpinePath=z=>clamp((-z-4.25)/22.98)*2.64
function innSteps(x,z,y,w=1.94,rise=1.32){
 const depth=.262,stone='#ae977e',iron='#4a382a',n=8,r=randomStream(7520+Math.round(x*110))
 const at=i=>z+(n-i)*depth
 for(let i=0;i<n;i++){
   const Y=y+(i+1)*rise/n,Z=at(i+.5)
   box(x,y,Z,w,Y-y-.049,depth+.002,stone)
   box(x,Y-.059,Z+.009,w+.074,.064,depth+.037,'#decbb2',snow)
   for(let s of [-1,1])box(x+s*(w*.5-.142),Y,Z+.034,.238+.083*r(),.017+r()*.023,.12+.09*r(),snow)
 }
 for(let s of [-1,1]){
   const a=x+s*(w*.5-.039)
   for(let i=0;i<=n;i++){
     const h=y+i*rise/n,z=at(i)-.053
     if(i%4===0){
       box(a,h,z,.112,.994,.127,iron)
       box(a,h+.878,z,.145,.083,.147,'#a27d48',snow)
       gem3(a,h+1.009,z,.099,'#bc9657')
     }else{
       drum(a,h+.13,z,.018,.708,.019,iron,5)
       gem3(a,h+.443,z,.042,iron)
     }
   }
   for(const [b,r,col] of [[.26,.023,iron],[.831,.051,umber],[.879,.024,snow]])
     beam(a,y+b,at(0),a,y+b+rise,at(n),r,col,6)
 }
}
function highStreet(){
 const landings=[-29.6,-12.304,-7.302,-1.57,18.007,27.964]
 for(const x of landings)innSteps(x,-10.895,0)
 for(let [L,R] of [[-36,2.873],[7.237,36]]){
   const z=-10.895
   const a=cityWall((L+R)*.5,0,z,0)
   a.surface(0,.005,.003,R-L,1.31,'stone',[.893,.822,.75],[0,0,(R-L)/3.94,.47])
   const end=[L,...landings.filter(x=>x>L&&x<R).flatMap(x=>[x-1.09,x+1.09]),R]
   for(let i=0;i<end.length;i+=2){
     const l=end[i],r=end[i+1],d=r-l,n=Math.ceil(d/1.63)
     box(.5*(l+r),1.184,z-.094,d,.139,.396,'#bca187',snow)
     for(let j=0;j<=n;j++){
       const u=mix(l+.063,r-.063,j/n)
       box(u,1.311,z-.092,.111,.817,.113,'#61422c')
       box(u,2.072,z-.092,.157,.082,.161,'#7b513a',snow)
     }
     for(const h of [.29,.681]){
       box(.5*(l+r),1.316+h,z-.099,d,.092,.067,'#7c5032',h>.5?snow:'#c3986d')
       for(let j=0;j<n;j++){
         const a=l+.063+j*(d-.126)/n,b=a+(d-.126)/n
         beam(a,1.376+h,z-.096,b,2.303-h,z-.096,.035,'#7a4b2d',4)
       }
     }
   }
 }
 for(const s of [-1,1]){
   const x=s<0?2.762:7.333
   lamp(x,-11.291,3.42,1.327)
   for(let j=0;j<6;j++){
     const z=-10.969-j*1.366
     box(x,1.299,z,.126,.811,.14,'#69452e',snow)
     if(j)for(const b of [1.587,1.985])
       beam(x,b,z,x,b,z+1.365,.047,'#745035',5)
   }
 }
 for(const [z,h,low] of [[-14.637,5.68,.886],[-21.42,6.824,1.033]]){
   festoon([2.819,h,z],[7.313,h,z],low,1.263)
   silkBow(5.06,h-low+.061,z+.12,.69)
   gem3(5.06,h-low-.308,z,.098,'#f5cd85',3)
 }
}
function villageCourt(){
 for(let i=0;i<50;i++){
   const z=-2.62-i*.512,Z=z-.512,y=alpinePath(z),Y=alpinePath(Z)
   quad([2.869,Y+.018,Z],[7.239,Y+.018,Z],[7.239,y+.018,z],[2.869,y+.018,z],'plain',1,1,[0,i*.026,.273,(i+1)*.026])
   for(const s of [-1,1]){
     const x=s<0?2.869:7.239
     if(y>0)quad([x,y,z],[x,Y,Z],[x,0,Z],[x,0,z],'stone',1)
     for(let j=0;j<2;j++){
      const U=4.21+.476*j+s*.36+.209*Math.sin(z*.281),V=4.21+.476*j+s*.36+.209*Math.sin(Z*.281)
      quad([U,y+.025,z],[V,Y+.025,Z],[V+.068,Y+.025,Z],[U+.068,y+.025,z],'solid',i%5?'#ccc4b4':'#dfddcf',0)
     }
   }
 }
 for(let j=1;j<=3;j++){
   const z=-j*13.8,y=j*1.32
   if(j<3){
     const l=j===2?-.26:2.873
     box((l-36)/2,0,z-4,36+l,y,13.8,sand,snow)
     box(21.618,0,z-4,28.763,y,13.8,sand,snow)
     if(j===2)box(3.49,0,-34.964,7.5,y,15.237,sand,snow)
   }else box(0,0,z-4,72,y,13.8,sand,snow)
   for(let i=-3;i<4;i++){
     if(j===2&&i===0)continue
     let X=10.2*i+1.1*j,W=9.9
     if(j===1&&i<=1){
      X=i===1?12.112:i===0?-1.794:i*10.2-1.794
      W=i===1?9.634:9.216
     }
     if(j===1&&i===2)X=22.49
     if(j===1&&i===3)X=32.669
     const h=between(6.43,10.19)+(j===1?1.49:j===2?2.782:3.693)-(i===0&&j===1?1.66:0)
     chalet(X,y,z,W,h,j===1&&i===-1?0:Math.abs((i+j-1)%2),(i+j)%3!==0&&!(j===1&&(i===0||i===-1||i===1)))
   }
 }
 villageBell()
 highStreet()
 for(let s of [-1,1]){
   const x=s<0?3.068:6.925
   for(let j=0;j<6;j++){
     const z=-18.71-j*1.451,y=alpinePath(z)
     box(x,y-.118,z,.162,.948,.174,'#7a5b49',snow)
     if(!j)continue
     for(const b of [.312,.662])
       beam(x,y+b,z,x,alpinePath(z+1.451)+b,z+1.451,.056,umber)
   }
 }
}

function valleyDress(){
 const r=randomStream(97631)
 for(const [x,z,h] of [[-19.71,-54.412,26.31],[-21.09,-57.818,29.41],[-16.339,-55.9,23.179],[21.42,-54.567,24.466]])tree(x,z,h,false,Math.max(1.27,ridge(x,z)-.35),false)
 for(let i=0;i<47;i++){
   const x=-32+r()*64
   if(x>1.86&&x<10.9)continue
   const z=-53.74-r()*5.42
   const y=Math.max(0,ridge(x,z)-.146)
   tree(x,z,(8.32+r()*8.72)*(x<0?1.21:.933),false,y,false)
 }
 for(const p of [[-3.63,2.65,-26.58,9.97],[7.17,2.64,-27.25,11.11],[-14.52,2.64,-27.24,9.96],[14.186,0,-11.12,8.459]])
   winterLime(...p)
 // Individually lit small shop and balcony props, all in the same space.
 for(const [x,z,y] of [[-10.616,.009,2.58],[-6.39,.019,2.46],[-3.86,-.03,2.691],[2.811,-.013,3.095],[7.17,.017,2.681],[11.846,.003,2.772],[14.884,.011,2.467]])
   ironLantern(x,y,z,.976)
 ironLantern(3.023,3.916,-2.123,1.05,Math.PI*.5)
 ironLantern(6.7,4.04,-1.34,1.046,-Math.PI*.5)
 for(const [x,y,z,w] of [[-.46,3.981,-.04,6.89],[-7.51,5.14,.019,6.77],[-7.51,7.438,.019,6.93]]){
   const wall=cityWall(x,y,z,0)
   for(let j=-1;j<=1;j++){
     const X=j*w*.33
     for(const s of [-1,1]){
       wall.rod(X,.217,.129,X+s*.477,0,.119,.052,'#9e7d5c',5)
       wall.rod(X,.274,.119,X+s*.51,.052,.132,.022,sandLight)
       wall.rod(X+s*.493,0,.128,X+s*.801,0,.128,.044,'#bc9e79')
     }
     gem3(...wall.p(X,.135,.122),.089,'#b9955f')
     wall.ledge(X,-1.35,.934,.163,.071,'#68432d')
     if(y<4.03){
      wall.block(X,-1.328,.157,.962,.178,.219,'#7c4d30',sand)
      for(let j=0;j<41;j++){
        const a=X+(r()-.5)*.942
        gem3(...wall.p(a,-1.093+r()*.064,.158+r()*.136),.06+r()*.042,j%9===0?'#a33138':j%3?'#3b4628':'#5a643b')
      }
     }
   }
 }
 // Carved counter and clock at the centre of the bakery.
 const w=cityWall(-.48,0,-.06,0)
 w.block(0,2.74,.193,4.691,.312,.342,'#643b26')
 w.block(0,3.02,.162,4.877,.079,.393,'#704934',snow)
 for(const s of [-1,1]){
   w.block(s*2.314,0,.161,.206,2.824,.257,'#673c27')
   w.block(s*2.31,2.51,.197,.351,.289,.33,'#b09371')
   w.block(s*2.33,.054,.157,.293,.541,.372,'#78452e')
   w.rod(s*2.29,2.132,.199,s*1.759,2.73,.316,.061,'#754328')
 }
 const pt=(k,t,r)=>w.p(Math.cos(k*TAU/24)*r,3.149+Math.sin(k*TAU/24)*r,t)
 for(let i=0;i<24;i++){
   quad(pt(i,.45,.33),pt(i+1,.45,.33),w.p(0,3.149,.453),null,'solid','#d5b583')
   beam(...pt(i,.45,.334),...pt(i+1,.45,.334),.042,umber)
   if(i%2===0)beam(...pt(i,.47,.257),...pt(i,.47,.311),.013,umber,4)
 }
 for(const i of [9,4])beam(...pt(i,.47,i===4?.226:.196),...w.p(0,3.149,.468),.021,umber)
 for(const [x,z] of [[-10.528,.612],[-6.29,.551],[8.754,.561],[14.891,.586],[-3.68,.514],[-1.723,.56]]){
   drum(x,.013,z,.176,.391,.249,'#7a452a',9)
   drum(x,.32,z,.246,.094,.284,'#a0623c',9)
   for(let j=0;j<44;j++){
     const a=j*2.381,b=(1-j/51)*.181
     gem3(x+b*Math.sin(a),.391+.28*r()+j*.0071,z+b*Math.cos(a),.063+r()*.053,j%4===0?'#9a2937':j%2?'#243122':'#415231')
   }
 }
}
