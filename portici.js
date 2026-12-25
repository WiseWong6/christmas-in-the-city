// Arcaded streets of Milan. The painted inserts depict only a small part of
// a wall. The floor, side returns, barrel vault, columns and attic are meshes.
function arcadePaint(){
 const cream='#f4e4cb',terra='#a08061',brown='#644532',shadow='#39231c',lead='#362926'
 function shop(c,w,h,kind){
   const {line,fill,dot,path,glow}=brushes(c,w,h,600,660)
   const r=randomStream(4321+kind*421)
   const trim=['#453129','#674333','#2f322a','#64382a'][kind]
   const gold='#c59752'
   fill(0,0,600,660,'#ecd6b8')
   const frame=(x,y,a,b,p)=>{
     fill(x,y,a,b,shadow)
     fill(x+4,y+4,a-8,b-8,p)
     line('#e9c78c',2.5,x+6,y+b-5,x+6,y+6,x+a-6,y+6)
   }
   frame(3,9,594,640,trim)
   // A gilded, fan-shaped transom over the shop name.
   const arch=(u,v,a,b,p)=>{
     c.beginPath();c.ellipse(u,v,a,b,0,Math.PI,TAU)
     c.fillStyle=p;c.fill()
   }
   const sky=c.createLinearGradient(0,20,0,173)
   sky.addColorStop(0,'#453226');sky.addColorStop(.7,'#81512f');sky.addColorStop(1,'#cd964f')
   arch(300,174,261,151,gold);arch(300,174,254,144,sky)
   for(let j=0;j<19;j++){
    const a=j*Math.PI/18,u=300+Math.cos(a)*257,v=174-Math.sin(a)*146
    line(lead,6,300,174,u,v)
    line('#dab06b',1.7,300,173,u+.9,v-.4)
   }
   for(let j=1;j<=3;j++){
    c.beginPath();c.ellipse(300,174,54*j,29*j,0,Math.PI,TAU)
    c.lineWidth=7;c.strokeStyle=trim;c.stroke()
    c.lineWidth=2;c.strokeStyle='#ddbf7f';c.stroke()
   }
   frame(16,175,568,57,trim)
   for(let j=0;j<13;j++){
    const x=120+j*30,t=Math.sin(Math.PI*j/12)
    line(gold,3,x-13,205,x-2,205-9*t,x+10,205,x,205+6*t,x-13,205)
    dot(x,204,4.1*t+1,'#ddb467')
   }
   for(let side of [-1,1])for(let j=0;j<3;j++)dot(300+(235-j*15)*side,203,3+j*.6,gold)
   const glass=c.createLinearGradient(0,233,0,562)
   glass.addColorStop(0,'#69422e');glass.addColorStop(.46,'#d28e52');glass.addColorStop(1,'#f6dcaa')
   for(let j=0;j<3;j++){
    const x=31+184*j
    frame(x,233,174,355,'#b98954')
    fill(x+11,246,152,309,glass)
    c.save()
    c.beginPath();c.rect(x+10,244,154,310);c.clip()
    glow(x+82,342,145,'#ffdfa475')
    for(let k=0;k<4;k++){
      const B=548-k*56
      if(j===1&&kind!==1)continue
      for(let m=0;m<5;m++){
        const X=x+27+m*30+r()*4,q=.78+r()*.41
        if(kind===1){
          const v=14+19*r()
          frame(X-10,B-v,24,v,['#823225','#79603c','#514235','#b97133'][m%4])
          line('#ffeabc',1.8,X-6,B-v+4,X-6,B-3)
          line('#e8cb8e',1.2,X-5,B-v*.43,X+9,B-v*.43)
        }else if(kind===0){
          const v=16+13*r()
          path([X-9,B,X-11,B-v*.75,X-7,B-v,X+7,B-v,X+12,B-v*.74,X+10,B],r()>.4?'#6f3428':'#b8743e',lead,2.1)
          dot(X,B-v,7,terra);dot(X,B-v+3,7,cream)
          dot(X+2,B-v-5,3.1,'#9a2e21')
        }else if(kind===2){
          const p=['#684732','#433a26','#5c3a15','#6c3024','#985434'][m]
          path([X-8,B,X-9,B-25*q,X-4,B-29*q,X-4,B-38*q,X+4,B-38*q,X+4,B-29*q,X+9,B-25*q,X+8,B],p,lead,1.4)
          fill(X-8,B-22*q,15,11,'#dcba71');fill(X-4,B-39*q,9,8,'#aa5433')
        }else{
          const y=B-21
          dot(X,y,13,m%2?'#bf7b44':'#a85b30');dot(X,y+1,8,'#e8aa5d')
          line('#ffebbc',3.6,X-7,y+5,X,y-6,X+9,y)
        }
      }
      line(shadow,8,x+7,B,x+166,B);line('#fde2ab',3.3,x+7,B-4,x+166,B-4)
    }
    if(j===1&&kind!==1){
      frame(x+11,379,152,192,trim)
      frame(x+19,386,137,151,brown)
      frame(x+30,394,111,137,trim)
      dot(x+131,426,6,'#f8dc8c')
    }
    for(let m=0;m<24;m++){
      const u=x+20+r()*151
      line(m%3?'#ffeed917':'#6d462023',r()*9+.56,u,239,u-72,559)
    }
    line(shadow,3,x+87,231,x+87,289)
    path([x+49,309,x+73,281,x+102,281,x+125,309],trim,lead,2.34)
    glow(x+87,308,96,'#ffe9bff4');dot(x+87,310,12,'#fff8c9')
    c.restore()
    for(let dx of [8,164])line(gold,2.3,x+dx,243,x+dx,565)
    frame(x,569,174,73,trim);frame(x+11,578,149,53,brown)
   }
   for(let j=0;j<82;j++){
    const x=34+j*6.43,y=232+19*Math.abs(Math.sin((x-32)*Math.PI/180))
    dot(x,y,9+r()*7,'#29311f');dot(x-3,y-4,5+r()*4,'#696740')
    if(j%3===0)dot(x-6,y+4,r()*3+4,j%2?'#b43a2d':'#ffe3a0')
   }
   for(let j=0;j<4579;j++)dot(r()*600,r()*660,r()*2.379,j%2?'#ffe8cc26':'#4a261a2c')
 }
 function bay(c,w,h,variant){
   const {line,fill,dot,path,glow}=brushes(c,w,h,540,540)
   const r=randomStream(3111+variant)
   const lit=variant===1||variant===4,top=variant===2,hotel=variant>=3
   const panel=(x,y,a,b,p,o='#815f46')=>{
     fill(x,y,a,b,o);fill(x+3,y+3,a-6,b-6,p)
     line('#fff6dfb6',2.1,x+4,y+b-5,x+4,y+5,x+a-3,y+5)
     line('#402c2091',1.71,x+3,y+b-2,x+a-2,y+b-2,x+a-2,y+3)
   }
   const stone=hotel?'#ecdbbf':top?'#e4d0b7':'#dfc7ab'
   fill(0,0,540,540,stone)
   for(let i=0;i<15;i++){
     const y=i*36
     line('#7954385e',1.58,0,y,539,y);line('#fff5e3ac',1.77,0,y+2,539,y+2)
     for(let j=-1;j<4;j++)line('#70452947',1.32,(j+(i%2)*.56)*175,y,(j+(i%2)*.56)*175,y+36)
   }
   for(let i=0;i<4303;i++)dot(r()*540,r()*540,r()**4*16+.49,r()>.43?'#fff3d620':'#84452516')
   const x=top?166:161,y=top?140:107,a=540-2*x,b=top?281:343
   fill(x-9,y-19,a+77,b+82,'#60311332')
   panel(x-27,y-26,a+54,b+61,cream)
   panel(x-17,y-18,a+34,b+41,'#b89976')
   panel(x-14,y-14,a+28,b+28,'#e7d2b0')
   panel(x-4,y-7,a+9,b+15,lead)
   const arch=!hotel&&(variant===0||top)
   const crown=arch?y+69:y+3
   if(arch){
     for(let i=0;i<7;i++){
       c.beginPath();c.ellipse(270,y+72,a*.5+30-i*4,108-i*4,0,Math.PI,2*Math.PI)
       c.lineWidth=8-i*.47;c.strokeStyle=[brown,cream,terra,'#d8bd9c','#eee1c7',terra,cream][i];c.stroke()
     }
   }
   for(let i=0;i<3;i++)for(let j=0;j<2;j++){
      const u=x+8+j*(a*.5),v=y+8+i*(b/3)
      const g=c.createLinearGradient(u,v,u+a*.441,v+b*.31)
      g.addColorStop(0,lit?'#95633e':'#211f20');g.addColorStop(.47,lit?'#e1a460':'#63534c');g.addColorStop(1,lit?'#ffe3a0':'#453b38')
      panel(u,v,a*.5-16,b/3-15,g,'#523930')
      for(let k=0;k<3;k++)line('#ffddae41',3,u+26+k*12,v+6,u+5+k*12,v+b/3-19)
   }
   if(lit){
      line(brown,3,273,y+4,273,y+183)
      path([240,y+201,256,y+176,289,y+176,307,y+201],terra,brown,3)
      glow(273,y+208,92,'#fff1ba');dot(275,y+207,9,'#fffce2')
   }
   for(let i=0;i<2;i++)for(const s of [-1,1]){
     const u=270+s*(a*.5+36+i*13)
     line('#715136',5,u,y+4,u,y+b+21)
     line('#fbe7c9',4,u-4,y+4,u-4,y+b+21)
   }
   // Stone shoulders, carved cartouche and acanthus scrolls.
   if(!top&&!arch){
     const p=variant===4?-.017:1
     for(let j=0;j<5;j++){
       const shift=j*5.921
       line([terra,'#ffefd2',brown,'#dec097',cream][j],6,88,73+shift,270,17+shift*p,452,73+shift)
     }
     for(const s of [-1,1])for(let i=0;i<7;i++){
      const t=i/7,x=270+s*(27+t*76)
      dot(x,60+17*t,13-9*t,terra);dot(x-2,57+17*t,9-7*t,cream)
     }
     dot(270,56,22,brown);dot(270,53,18,'#f2d6a8');dot(270,52,10,terra);dot(269,51,5,cream)
   }
   for(const s of [-1,1]){
     const u=270+s*222
     panel(u-23,-8,46,552,cream,'#a18061')
     for(let j=-1;j<=1;j++)line('#a88464',2.41,u+j*8,50,u+j*8,504)
     for(let j=0;j<5;j++){
       const a=u+19*Math.cos(j*2.11),b=38+Math.sin(j*1.49)*13
       dot(a,b,13,'#8f6d51');dot(a-2,b-3,11,'#ebd4b2');dot(a,b,6,'#b69a7b')
     }
   }
   if(top){
     for(let side of [-1,1]){
       const x=270+side*167
       for(const [r,c] of [[23,'#856452'],[19,cream],[16,'#916f53'],[12,'#d7b891'],[7,'#f1d2a7']])dot(x,107,r,c)
     }
   }
   panel(111,y+b+14,318,25,cream)
   line('#ffebc9',7,0,520,540,520)
   line('#896f5b',5,0,528,540,528)
 }
 for(let i=0;i<4;i++)texture('boutique'+i,596,656,(c,w,h)=>shop(c,w,h,i))
 for(let i=0;i<5;i++)texture('finestre'+i,528,528,(c,w,h)=>bay(c,w,h,i))
 texture('pietra',448,448,(c,w,h)=>{
   const {fill,line,path,dot}=brushes(c,w,h,448,448),r=randomStream(8091)
   fill(0,0,448,448,'#cab89a')
   for(let i=0;i<6;i++)for(let j=0;j<6;j++){
     const a=448/6,x=i*a,y=j*a
     fill(x,y,a,a,(i+j)%2===0?'#af9683':'#dfccb0')
     line('#674c3eb0',1.7,x+a,y,x,y,x,y+a)
     const u=x+a/2,v=y+a/2
     if(j===0||j===5)path([u-21,v,u,v-21,u+21,v,u,v+21],'#6e5143','#eed8af',2.8)
     else dot(x,y,5,'#604b38')
   }
   for(let i=0;i<7183;i++)dot(r()*448,r()*448,r()**2*5+.31,i%2?'#67482918':'#fff5cd32')
   for(let y of [7,64,384,441])line('#664735',5.68,0,y,448,y)
 },true)
 texture('malachite',256,256,(c,w,h)=>{
   const {line,dot,fill}=brushes(c,w,h,256,256),r=randomStream(637)
   fill(0,0,256,256,'#735447')
   for(let j=0;j<356;j++){
     const x=256*r(),y=256*r(),m=56*r()
     line(j%2?'#261b2035':'#efd29237',.5+r()*3,x,y,x+m,y+m*.5,x+m+12,y+m)
   }
 },true)
}

// A structural opening with a solid spandrel, an archivolt and a deep soffit.
// Local +t is toward the street. It also works on the gallery's diagonal bays.
function arcadeArch(wall,u,width,base,rise,thick=.596,shade=1){
  const {p,block,rod}=wall,r=width*.5-.296,n=16
  const stone=['#ccb090','#e0cbb0','#b59477','#f1e2ca','#e8d3b4']
  const h=base+rise+.35
  const pt=(i,t,d=0)=>p(u+(r+d)*Math.cos(Math.PI*i/n),base+(rise+d)*Math.sin(Math.PI*i/n),t)
  const strip=(i,d,D,t,T,color)=>quad(pt(i,t,d),pt(i+1,t,d),pt(i+1,T,D),pt(i,T,D),'solid',postWash(color,shade))
  for(let j=0;j<n;j++){
    const head=i=>p(u+r*Math.cos(Math.PI*i/n),h,0)
    const back=i=>p(u+r*Math.cos(Math.PI*i/n),h,-thick)
    quad(head(j),head(j+1),pt(j+1,0),pt(j,0),'solid',postWash(stone[j%3],.982*shade))
    quad(back(j),back(j+1),pt(j+1,-thick),pt(j,-thick),'solid','#b69a7e')
    strip(j,0,0,0,-thick,'#8a6a52')
    for(const [d,D,t,T,c] of [[.011,.067,.161,.161,stone[0]],[.067,.122,.161,.079,stone[3]],
      [.122,.177,.079,.093,stone[2]],[.177,.21,.111,.156,stone[4]],[.21,.25,.156,.147,stone[1]],[.25,.25,.147,-.011,stone[2]]])
      strip(j,d,D,t,T,c)
    if(j%2===0)rod(u+r*Math.cos(j*Math.PI/n),base+rise*Math.sin(j*Math.PI/n),.193,
      u+(r+.235)*Math.cos(j*Math.PI/n),base+(rise+.235)*Math.sin(j*Math.PI/n),.176,.017,'#634b38')
  }
  block(u,h-.433,.081,.323,.372,.252,'#b39672',cream)
  block(u,h-.39,.186,.201,.29,.092,'#dfc3a1',cream)
  gem3(...p(u,h-.276,.271),.081,'#9c7e61')
}
function arcadePier(wall,u,height,thick=.596,style=0){
  const {p,block,rod}=wall
  const base='#cab094',light='#f0debf',ochre='#ac8968',center=-.5*thick
  block(u,0,center,.586,height,thick,base,light)
  for(const side of [-1,1]){
    const c=center+side*(thick/2+.019)
    block(u,.523,c,.51,height-.726,.072,light)
    block(u,.743,c+side*.047,.386,height-1.112,.06,'#ccb99e')
    for(let j=-1;j<=1;j++)
      rod(u+j*.104,.895,c+side*.11,u+j*.104,height-.467,c+side*.11,.023,'#ab8a66',5)
    for(let k=-2;k<=2;k++){
     const a=u+k*.097
     gem3(...p(a,height-.211+.062*Math.cos(k*1.39),c+side*.144),.084,k%2?base:light)
    }
  }
  for(const [y,w,h,r,c] of [[.03,.814,.19,.137,style===1?'#5b493f':ochre],[.204,.741,.41,.118,base],[.614,.823,.094,.139,light],[.718,.719,.086,.103,ochre],[height-.411,.697,.095,.089,base],[height-.318,.783,.158,.165,ochre],[height-.147,.897,.171,.206,light]])
    block(u,y,center,w,h,thick+r,c,light)
  for(let side of [-1,1])rod(u+side*.268,.717,.043,u+side*.268,height-.319,.043,.054,'#c6ab88',6)
}
function openShop(wall,u,width,high,depth,kind,awning=0){
  const {p,surface,block,rod}=wall
  surface(u,.091,-depth,width+.014,high-.091,'boutique'+kind,.996,undefined,4)
  block(u,.022,-depth+.153,width-.022,.153,.348,'#b5967c',cream)
  block(u,.817,-depth+.085,width*.993,.074,.195,'#734f32','#d2a45c')
  for(const s of [-1,1]){
    block(u+s*width*.479,.045,-depth+.057,.142,high-.051,.188,'#6c513b')
    for(let yy of [1.316,2.168]){
      const L=u+width*s*.306
      block(L,yy,-depth+.069,width*.261,.029,.158,'#473225')
      block(L,yy+.023,-depth+.112,width*.257,.016,.072,'#f0d690')
    }
  }
  if(awning){
    const B=high*.731,T=B-.769,L=width*.443
    const n=13,c=awning===1?'#71212b':'#efddbe'
    const end=i=>u-L+2*L*i/n
    for(let j=0;j<n;j++){
      const x=end(j),X=end(j+1)
      const col=postWash(c,j%2?.943:1.047)
      quad(p(x,B,-depth+.06),p(X,B,-depth+.06),p(X,T,-depth+1.358),p(x,T,-depth+1.358),'solid',col)
      quad(p(x,T,-depth+1.358),p(X,T,-depth+1.358),p(X,T-.191,-depth+1.358),p(x,T-.191,-depth+1.358),'solid',postWash(c,.86))
      rod(x,T-.126,-depth+1.36,X,T-.126,-depth+1.36,.019,'#cca360')
    }
    for(let s of [-1,1])rod(u+s*L,B-1.13,-depth+.029,u+s*L,T,-depth+1.358,.023,'#534435')
  }
}
// From the pavement up through the three storeys of the Galleria.
function finery(wall,u,b,w,h,kind,k=1,balustrade=false){
 const {p,surface,rod,block}=wall
 surface(u,b,0,w+.014,h,'finestre'+kind,k,undefined,4)
 const short=kind===2,shoulder=b+h*(short?.221:.135),ww=w*.457
 block(u,shoulder-.048,.107,ww+.376,.11,.227,'#ac9075',cream)
 block(u,shoulder+.068,.079,ww+.231,.073,.179,sandLight)
 for(const s of [-1,1]){
   block(u+s*ww*.501,shoulder+.126,.042,.095,h*.635,.098,'#ceb99a')
   block(u+s*w*.429,b,.057,.137,h,.132,'#dec9ad',cream)
 }
 if(!short){
    if(kind===1||kind>=3){
      for(const s of [-1,1]){
        rod(u,b+.974*h,.123,u+s*.31*w,b+.876*h,.123,.065,'#93765b')
        rod(u,b+.991*h,.132,u+s*.31*w,b+.892*h,.132,.052,cream)
      }
    }
    block(u,b+.82*h,.097,ww+.482,.086,.247,'#cbb190',cream)
 }
 if(balustrade){
   const L=w*.659
   block(u,shoulder-.091,.251,L,.133,.519,'#a08267',cream)
   for(let side of [-1,1]){
     rod(u+side*L/2,shoulder,.498,u+side*L/2,shoulder+.88,.498,.032,'#493829')
     rod(u+side*L/2,shoulder+.88,.434,u+side*L/2,shoulder+.88,0,.031,'#30251d')
   }
   surface(u,shoulder,.499,L,.831,'ironBalcony')
   rod(u-L/2,shoulder+.85,.507,u+L/2,shoulder+.85,.507,.046,'#412b21')
 }
}
function galleryRow(wall,length,height,bays,variation,arcade=true,night=false,indoors=false){
 const {p,surface,block,rod,ledge}=wall
 const step=length/bays,r=step*.5-.294
 const depth=indoors?2.26:night?2.766:2.898,thick=.584
 const spring=indoors?4.091:night?4.02:3.674,rise=step*.362
 const top=spring+rise+.351,H=(height-top)*.333333
 const tone=indoors?1.017:night?1.003:.919
 const rand=randomStream(3457343+variation)
 if(arcade){
   quad(p(-length/2,.144,-depth),p(length/2,.144,-depth),p(length/2,.144,.057),p(-length/2,.144,.057),'pietra',indoors?1:.942,0,[0,0,bays*1.5,1])
   quad(p(-length/2,top,-depth),p(length/2,top,-depth),p(length/2,top,.023),p(-length/2,top,.023),'fresco',.797,0,[0,0,length/5,1])
 }
 for(let j=0;j<bays;j++){
   const u=step*(j+.5)-length*.5
   const a=u-step*.5,b=u+step*.5
   if(arcade){
    if(!j)arcadePier(wall,a,spring,thick,indoors?1:0)
    arcadePier(wall,b,spring,thick,indoors?1:0)
    arcadeArch(wall,u,step,spring,rise,thick,indoors?1.06:1)
    block(b,spring,-thick*.5,.61,top-spring,thick,'#d6bfa3',cream)
    if(!j)block(a,spring,-thick*.5,.611,top-spring,thick,'#d6bfa3',cream)
    openShop(wall,u,step,top,depth,(j+variation)%4,indoors?0:(j%4===0?2:0))
    // The concave soffit can be seen from right under the colonnade.
    for(let q=0;q<10;q++){
      const point=(i,t)=>p(u+r*Math.cos(Math.PI*i/10),spring+rise*Math.sin(Math.PI*i/10),t)
      quad(point(q,-thick),point(q+1,-thick),point(q+1,-depth+.025),point(q,-depth+.025),'fresco',.744+.114*Math.sin(q*.28),0,[0,q/10,1,(q+1)/10])
      if(j%3===0)beam(...point(q,-depth+.584),...point(q+1,-depth+.584),.039,'#ad9376',5)
    }
    // Finish the underside between neighbouring vaults and hang a milk-glass pendant.
    block(b,spring,-depth*.5,.61,.154,depth-.021,'#ac8e6f',cream)
    block(b,spring+.15,-depth*.5,.593,rise+.2,depth-.017,'#94745c')
    if(j%2===variation%2||indoors){
      const [x,y,z]=p(u,top-.332,-(depth+thick)/2)
      pendant(x,y,z,indoors?1.11:.943)
    }
    if(!indoors||j%2){
      const t=spring+.362
      if(j<bays)festoon(p(a,t,.32),p(b,t,.32),.764,1.152,variation%2?Math.PI/2:-Math.PI/2)
      if(j%2===0)silkBow(...p(a,t,.408),.403,variation%2?Math.PI/2:-Math.PI/2)
    }
    if(!indoors&&(night||j%2===1)){
      const pt=p(a,spring-.756,.154)
      const v=p(a,spring-.756,.301)
      ironLantern(...pt,indoors?1.192:1.091,Math.atan2(v[0]-pt[0],v[2]-pt[2]))
    }
    if(night&&j>6&&j<15){
      for(let n=0;n<7;n++){
        const A=step*(n/7-.5)*.892,B=step*((n+1)/7-.5)*.892,Y=top-.084
        quad(p(u+A,Y,.062),p(u+B,Y,.062),p(u+B,Y-1.26,2.063),p(u+A,Y-1.26,2.063),'solid',n%2?'#802433':'#942f3b')
        rod(u+A,Y-1.26,2.067,u+B,Y-1.26,2.067,.034,'#eabd79')
      }
    }
   }else openShop(wall,u,step,top,0,(j+variation)%4,j%2?2:1)
   for(let floor=0;floor<3;floor++){
     const y=top+H*floor
     const light=rand()<(indoors?.54:night?.46:.286)
     const kind=indoors?floor===2?2:light?4:3:floor===2?2:light?1:0
     finery(wall,u,y,step,H,kind,tone*(.984+.046*rand()),floor===0&&j%3===1||floor===1&&indoors)
   }
 }
 for(const [b,h,d,c] of [[top-.109,.16,.24,'#967b67'],[top+.046,.087,.372,'#efd8b9'],[top+.133,.108,.202,'#b39b7d'],
  [top+H-.084,.121,.151,sandLight],[top+H*2-.114,.184,.24,'#c2a98d'],[height-.343,.163,.181,'#907053'],[height-.19,.189,.386,'#d5bca3']])
   ledge(0,b,length+.016,d,h,c)
 for(let j=0;j<length/.596;j++)block(j*.596-length/2+.117,height-.424,.146,.139,.216,.198,'#a38062',cream)
}
function porticoBlock(s,night=false){
 const length=night?78:55.25,front=night?100:75.75,high=night?27.139:16.614
 const inner=night?17.824:14.479,width=night?12.96:11.74
 const x=(inner+width*.5)*s,z=front-length/2
 const dir=s===1?3:1
 const wall=cityWall(inner*s,0,z,dir)
 const depth=night?2.766:2.898
 footprint(x+s*depth*.5,z,width-depth,length,high+1.023)
 footprint(s*(inner+depth*.5),z,depth,length,high,'portico')
 const nwalk=night?6:4
 for(let j=0;j<nwalk;j++){
   const xx=s*(inner+(j%2?1.447:1.863)),Z=z+length*((j+.5)/nwalk-.5)
   const h=j%2?1.824:1.658,id=(j*7+(s<0?3:0)+(night?5:1))%14
   const walk=Passi.path(xx,.145,Z,length/nwalk*.365,Math.PI*.5,s*(j%2?-.864:.913),h,Z+xx)
   animate((t,cam)=>{
     const a=walk(t-(night?27.96:2.18))
     if(isVisible(a.x,a.y+.88,a.z,1.54))paintWalker(a,id,cam)
   })
 }
 galleryRow(wall,length,high,night?14:12,s<0?0:1,true,night)
 const lane=cityWall(s*(inner+width),0,z,s===1?1:3)
 const rand=randomStream(night?754:705)
 const back=night?6:5
 for(let j=0;j<back;j++){
   const d=length/back,Z=front-(j+.5)*d
   const rear=cityWall((inner+width)*s,0,Z,s===1?1:3)
   courtyard(rear,d-.008,high,[1.013,.937,.862],rand,true,j%2===0,0,'roma')
   if(j%2)ironLantern((inner+width)*s,3.54,Z,1,Math.PI*.5*s)
   chimney(x+s*2.89,high,Z,1.911,.463,true)
 }
 for(const v of [-1,1]){
   const Z=z+length*v*.5
   const f=cityWall(x,0,Z,v===1?0:2)
   const u0=v*s*(-width*.5+depth*.5)
   const w=width-depth
   const end=cityWall(x+s*depth*.5,0,Z,v===1?0:2)
   for(let j=-1;j<=1;j++){
     const st=w/3
     openShop(end,j*st,st,night?6.138:5.705,0,Math.abs(j+1+(s+1)*2)%4,j?0:2)
     end.block((j-.5)*st,0,.127,.23,5.751,.362,'#c3a98f',cream)
   }
   const b=night?6.053:5.682
   arcadeArch(f,u0,depth+.036,b-1.48,1.12,.596)
   for(const side of [-1,1])arcadePier(f,u0+side*depth*.5,b-1.476,.596)
   f.surface(0,b-.058,-.019,width,high-b+.06,'fresco')
   const bays=3,H=(high-b)/3
   for(let j=-1;j<=1;j++)for(let k=0;k<3;k++)
     finery(f,j*width/bays,b+k*H,width/bays,H,k===2?2:k===0?1:3,.979,j===-1&&!k)
   for(let h of [b,b+H,b+H*2,high-.214])f.ledge(0,h,width+.028,.289,.179,'#bfa68b')
   f.ledge(0,high-.111,width+.146,.413,.144,cream)
   for(let j=0;j<15;j++)f.block((j-7)*width/15,high-.417,.149,.203,.293,.248,'#ba9a73',cream)
   f.block(0,high+.009,0,width,.761,.338,'#ccaf8d',snow)
   f.ledge(0,high+.782,width+.092,.341,.151,sandLight)
 }
 box(x,high-.004,z,width,.159,length,'#8d765f',snow)
 for(const edge of [-1,1]){
   const base=cityWall(x+edge*width*.5,high,z,edge>0?1:3)
   base.block(0,.016,0,length,.718,.269,'#d5b998',cream)
   base.ledge(0,.736,length,.21,.148,sandLight)
   for(let i=0;i<length;i+=2.63)base.block(i-length/2,.073,.127,.381,.756,.127,'#d7c3aa',cream)
 }
 hipRoof(x,high+.141,z,width-1.18,length-.831,1.068,true)
 // The flagstones between the base and the outer kerb are snow-dusted.
 box(x-s*.623,.009,z,width+1.411,.126,length+.214,'#9a8271','#dfd1bd')
}

function pendant(x,y,z,k=1){
  const brass='#694222',bronze='#36251c'
  beam(x,y+.062,z,x,y-1.314*k,z,.018*k,bronze,6)
  const cuts=[[0,.18,.19,.079,brass],[.166,.094,.067,.041,bronze],[.916,.134,.091,.226,brass],
    [1.014,.047,.224,.255,bronze],[1.057,.224,.207,.163,'#ffe3a3'],[1.267,.084,.162,.069,'#ffd884'],
    [1.352,.034,.108,.086,brass],[1.386,.091,.048,.024,bronze]]
  for(let [b,h,r,q,c] of cuts)drum(x,y-(b+h)*k,z,q*k,h*k,r*k,c,8)
  for(let j=0;j<4;j++){
    const u=k*Math.sin(j*Math.PI/2),v=k*Math.cos(j*Math.PI/2)
    beam(x+u*.206,y-1.038*k,z+v*.206,x+u*.143,y-1.306*k,z+v*.143,.0112*k,brass)
  }
}

// The last bay opens to the cross street. An angled shop window catches the
// light below the cornice without filling the adjacent pedestrian arcade.
function cornerCaffe(s){
  const x=13.051*s,z=73.794,w=2.674,d=4.477,h=4.854
  footprint(x,z,w,d,h,'kiosk')
  const cream='#f5e3c4',wood='#4f3527',sepia='#412f23'
  box(x,.064,z,w-.085,h-.19,d-.061,'#523b2b','#a99068')
  for(const side of [0,2,s>0?3:1]){
    const front=side===0||side===2
    const width=front?w:d
    const f=cityWall(front?x:x-s*w/2,.05,front?z+(side===0?d:-d)*.5:z,side)
    openShop(f,0,width,h-.156,0,side===0?(s>0?0:2):3,2)
    const {p,block,rod}=f,b=3.807
    for(let m of [-1,1]){
      const a=m*(width/2-.061)
      block(a,.079,.067,.16,h-.15,.164,wood,sepia)
      block(a,.571,.151,.093,h-.84,.064,'#b49a61')
      for(let y of [.15,.448,h-.283])block(a,y,.096,.269,.143,.25,'#a5834c',cream)
    }
    for(let v of [0,.146,.227])block(0,h-.221+v,.094,width+.234,.091,.329,v?'#65472d':wood,cream)
    festoon(p(-width*.5,b+.487,.254),p(width*.5,b+.487,.254),.697,.926,-side*Math.PI/2)
    for(let k=0;k<3;k++){
      const u=width*.29*(k-1)
      rod(u,2.717,1.121,u,2.289,1.342,.019,'#66472e')
    }
    const pt=p(0,1.51,.048),q=p(0,1.51,.323),yaw=Math.atan2(q[0]-pt[0],q[2]-pt[2])
    animate((t,cam)=>{
      if(isVisible(...pt,3.07))face(pt[0],.036,pt[2],width,3.04,'glow',1,5,yaw)
    })
  }
  box(x,h+.089,z,w+.214,.134,d+.252,sepia,snow)
  // A copper finial, two seasonal planters and an iron litter bin.
  for(const a of [-1,1]){
    const X=x+a*w*.466
    drum(X,h+.218,z+d*.482,.106,.233,.047,'#977347',8)
    gem3(X,h+.522,z+d*.482,.088,'#cbab5c')
  }
  const xx=x-s*1.191,zz=z+2.758
  drum(xx,.02,zz,.216,.426,.337,'#70402b',8)
  drum(xx,.394,zz,.372,.092,.362,'#965d37',10)
  winterCrown(xx,.423,zz,1.486,.33,10,10,0,randomStream(2615))
  for(let j=0;j<8;j++){
    const t=j/8,a=j*2.05
    gem3(xx+.276*(1-t)*Math.cos(a),.553+t*1.19,zz+.276*(1-t)*Math.sin(a),.052,j%2?'#e8b04e':'#982e23')
  }
  const tx=x+s*.686
  drum(tx,.048,zz+.386,.211,.846,.282,'#594536',10)
  drum(tx,.862,zz+.386,.347,.086,.336,'#302821',10)
  for(let j=0;j<12;j++){
    const a=j*TAU/12
    beam(tx+.211*Math.cos(a),.091,zz+.386+.211*Math.sin(a),tx+.286*Math.cos(a),.862,zz+.386+.286*Math.sin(a),.018,'#332920')
  }
  shadow(xx,.034,zz,1.34,.76);shadow(x,.032,z,w*2.2,d*1.45)
}
