// The termini of the shopping streets. Shop interiors are shallow rooms,
// with their own back walls, goods, lights and a common arcaded pavement.
function mercatoPaint(){
 for(let k=0;k<7;k++)texture('bottega'+k,768,896,(c,w,h)=>{
   const {fill,line,path,dot,glow}=brushes(c,w,h,600,700)
   const rand=randomStream(5117+381*k)
   const ink='#3b241c',wood=['#643722','#43372d','#3e2d28','#412721','#493a2a','#553324','#58372b'][k],sand='#c49b62'
   const paper='#ffe2a3',cream='#e8ce9e',door=k===1||k===4
   function frame(x,y,a,b,col){
      fill(x,y,a,b,ink);fill(x+4,y+4,a-8,b-8,col)
      line('#b68956',2.7,x+6,y+b-5,x+6,y+6,x+a-6,y+6)
      line('#1d130e',2.5,x+6,y+b-4,x+a-5,y+b-4,x+a-5,y+6)
   }
   const g=(y,h,stops)=>{
      const q=c.createLinearGradient(0,y,0,y+h)
      stops.forEach((a,i)=>q.addColorStop(i/(stops.length-1),a))
      return q
   }
   fill(0,0,600,700,'#4a3027')
   const ceiling=g(0,165,['#392620','#7a482f','#ae6339','#f0b256'])
   fill(0,0,600,216,ceiling)
   for(let j=0;j<27;j++){
      const a=j*Math.PI/26,x=300+366*Math.cos(a),y=223-301*Math.sin(a)
      line(wood,7,300,207,x,y)
      line('#d8b68171',2,300,207,x+3,y)
   }
   for(let m=1;m<=3;m++){
      c.beginPath();c.ellipse(300,210,84*m,67*m,0,Math.PI,TAU)
      c.strokeStyle=ink;c.lineWidth=7;c.stroke()
   }
   frame(0,166,600,59,wood)
   // Repeated leaf and dot inlays, with no invented lettering.
   for(let i=0;i<23;i++){
      const x=39+i*23.74,y=197+Math.sin(i*.14)*2
      dot(x,y,4.2,sand)
      path([x,y-2,x+10,y-12,x+13,y-9,x+5,y],i%3?cream:sand)
      path([x,y,x-11,y+10,x-6,y+12,x,y+5],sand)
   }
   frame(6,219,588,471,wood)
   fill(34,245,532,369,g(245,369,['#573428','#94603f','#e3a961','#8b5535','#eeb977']))
   for(let j=0;j<3;j++){
     const X=148+j*152
     glow(X,335,213,'#ffdb8e7c')
     line(ink,4,X,241,X,277)
     path([X-39,297,X-16,276,X+14,276,X+44,297],wood,ink,2.4)
     line(paper,4,X-39,297,X+41,297)
     glow(X,303,94,'#ffdc88');dot(X,307,13,'#fff3c7')
   }
   if(k===5||k===6){
     // A toy maker's painted wardrobe and a small print seller.
     const picture=(x,y,a,b,j)=>{
       frame(x,y,a,b,'#925d30')
       frame(x+9,y+9,a-18,b-18,'#efce92')
       fill(x+17,y+17,a-34,b-34,'#b8b8a0')
       const ground=y+b*.618
       path([x+17,ground,x+a*.4,y+b*.413,x+a*.623,ground-14,x+a-17,y+b*.33,x+a-17,y+b-17,x+17,y+b-17],'#786958')
       path([x+17,ground+6,x+a*.773,ground-4,x+a-17,ground+3,x+a-17,y+b-17,x+17,y+b-17],'#eee0c1')
       fill(x+a*.39,ground-14,26,19,'#aa6e53')
       path([x+a*.39-5,ground-14,x+a*.39+11,ground-26,x+a*.39+31,ground-14],ink)
       for(let z=0;z<3;z++){
         const u=x+a*.208+z*8
         path([u-4,ground,u,ground-23-24*rand(),u+5,ground],'#544b31')
       }
     }
     const brown=k===5?'#955431':'#763b26'
     fill(39,340,522,296,g(340,294,['#bd8958','#714635','#7c4025','#c29557']))
     for(let j=0;j<4;j++)line('#54342583',3,122*j+102,340,122*j+102,620)
     if(k===5){
       picture(78,345,167,133,0);picture(316,369,151,107,1)
       picture(234,449,144,136,2);picture(393,497,106,94,3)
       picture(92,492,123,88,4)
     }else{
       for(let i=0;i<2;i++)for(let j=0;j<5;j++){
         const x=j*99+103,y=i*105+379
         fill(x-35,y-34,65,89,'#efc582');frame(x-32,y+3,64,49,i%2?'#774435':'#a8714d')
         dot(x,y,24,'#c18b4d');dot(x,y,19,'#f2d09a')
         line(ink,3,x-7,y+2,x,y,x+5,y-13)
         path([x-22,y-22,x,y-41,x+22,y-22],brown,ink,3)
         line(sand,6,x,y+8,x,y+38)
         dot(x,y+37,7,sand)
       }
     }
     frame(38,608,524,64,brown)
     for(let j=0;j<4;j++)frame(49+129*j,618,115,43,'#734332')
   }else if(!door){
     const chocolate=['#654135','#91502f','#d39257','#965c3d','#bb7b34']
     for(let j=0;j<4;j++){
       const B=602-68*j
       for(let i=0;i<15;i++){
         const x=51+i*35,v=18+39*rand()
         if(k===2){
           frame(x-13,B-v,28,v,['#89322e','#806032','#a1784c','#615134','#653025'][~~(rand()*5)])
           line('#e8bf78',2.2,x-8,B-8,x+8,B-8);line('#e8bf78',2,x-6,B-v+12,x+6,B-v+12)
         }else if(k===3){
           const u=x+4*Math.sin(j*2.4)
           path([u-13,B,u-16,B-v*.77,u-5,B-v,u+6,B-v,u+13,B-v*.66,u+12,B],chocolate[i%5],ink,2)
           line(sand,2,u-15,B-v*.61,u+13,B-v*.61)
           frame(u-6,B-v-11,14,12,'#c68846')
           dot(u,B-13,7,cream);dot(u,B-12,3,wood)
         }else{
           const u=x+rand()*8,v=11+14*rand()
           dot(u,B-v,17,chocolate[~~(rand()*5)])
           dot(u,B-v-5,14,'#efbc6a')
           dot(u+1,B-v-11,11,rand()>.59?'#ffdeac':'#c4883c')
           dot(u+3,B-v-19,4.2,'#941d15')
           line('#ffecc8',3,u-8,B-v-8,u+9,B-v-8)
         }
       }
       frame(34,B-3,532,18,wood);line(cream,3,36,B,564,B)
     }
   }else{
     for(let j=0;j<2;j++){
       const x=31+269*j
       frame(x,233,264,445,wood)
       if(k===4){
         frame(x+11,249,242,174,'#784230')
         frame(x+34,271,194,128,'#945130')
         frame(x+46,286,172,101,'#6a3422')
       }else{
         const glass=g(244,284,['#765039','#e1ac72','#ffdfa3','#ce8d56','#f0ba74'])
         frame(x+14,243,236,246,glass)
         for(let i=0;i<2;i++)line(ink,5,x+14,308+i*72,x+250,308+i*72)
         line(wood,6,x+133,242,x+133,499)
       }
       frame(x+13,497,238,164,wood)
       frame(x+38,516,188,127,'#71402b')
       frame(x+54,529,156,99,'#503023')
       dot(j?334:266,461,9.6,sand);dot(j?331:263,459,4.3,cream)
     }
   }
   for(let i=0;i<137;i++){
     const x=38+rand()*533
     line('#ffe3b109',rand()*8,x,242,x-61,door?472:605)
   }
   for(let i=0;i<9862;i++)dot(20+rand()*560,rand()*700,rand()**2*3.9+.24,i%2?'#3f171121':'#fff4c423')
 })
}
function winterDisplay(f,u,w,h,depth,k){
 const {p,block,surface,rod}=f
 const wood='#5f3c2a',brass='#b88442',border='#3c2217',dark='#432925',glint='#f8d59e'
 const door=k===1||k===4
 const T=-depth
 surface(u,.092,T,w,h-.092,'bottega'+k,k===4?[1.172,1.107,1.08]:k===1?[1.179,1.167,1.13]:[1.04,.99,.948],undefined,4)
 block(u,.09,T+.117,w,.141,.306,'#906848',cream)
 for(let s of [-1,1]){
   const q=u+w*.457*s
   block(q,.177,T+.172,.118,h-.256,.403,wood,brass)
   block(q,.218,T+.386,.036,h-.382,.05,brass)
   for(let j of [0,.151,h*.587]){
      block(q,.216+j,T+.217,.172,.118,.386,'#804829',brass)
   }
 }
 block(u,h*.673,T+.176,w*.94,.092,.313,border,glint)
 block(u,h*.761,T+.17,w*.946,.069,.332,dark,brass)
 if(door){
    block(u,.202,T+.053,.053,h*.621,.113,wood,brass)
    for(const s of [-1,1]){
      block(u+s*w*.249,.124,T+.179,.123,h*.655,.248,wood,brass)
      if(k===1)block(u+s*w*.333,.128,T+.184,w*.156,h*.645,.193,'#76452f',brass)
    }
    if(k===1){
      for(let i=0;i<16;i++){
        const at=j=>p(u+w*.261*Math.cos(Math.PI*j/16),h*.59+.419*Math.sin(Math.PI*j/16),T+.309)
        beam(...at(i),...at(i+1),.037,'#65472a',5)
      }
      rod(u-w*.248,h*.59,T+.282,u+w*.248,h*.59,T+.282,.047,border)
      for(let j=0;j<8;j++)gem3(...p(u+w*(.288*j/4-.251),h*.693,T+.374),.032,'#f4d69b',3)
    }
    for(let s of [-1,1])rod(u+w*.058*s,h*.33,T+.109,u+w*.058*s,h*.447,T+.109,.016,brass,6)
    for(let i=0;i<2;i++)block(u,.096-i*.036,T+.48+.234*i,w-.191,.119,.198,'#876d58',cream)
 }else{
    // Actual boxes, books and glazed jars lie between window mullions.
    const rng=randomStream(Math.round((u+13)*2268))
    block(u,.156,T+.29,w*.91,.383,.523,wood,brass)
    for(let n=0;n<(k>4?1:2);n++){
      const y=.535+n*Math.min(.59,h*.134)
      block(u,y,T+.332,w*.91,.073,.428,border,brass)
      for(let i=0;i<6;i++){
         const a=u+w*.132*(i-2.5),base=y+.079
         const h=.168+.212*rng()
         const c=['#924734','#626341','#986a42','#9b7541','#644938'][~~(rng()*5)]
         const C=p(a,base,T+.289),[x,b,z]=C
         if(k===5||k===6){
           const b=.338+rng()*.123
           block(a,base,T+.357,.327,b,.062,border,brass)
           block(a,base+.032,T+.391,.282,b-.061,.026,glint)
           block(a,base+.069,T+.41,.217,b-.134,.019,c)
           if(k===5)block(a,base+.069,T+.431,.215,.126,.021,'#c1a581')
           else gem3(...p(a,base+b*.589,T+.435),.116,cream)
         }else if(k===2){
           block(a,base,T+.359,w*.107,h,.219,c,glint)
           block(a,base+h*.716,T+.478,w*.109,.026,.031,'#d4a358')
           block(a,base+.041,T+.478,w*.109,.022,.031,'#e3bf71')
         }else if(k===0){
           drum(x,b,z,.119,.062,.138,c,8)
           drum(x,b+.063,z,.121,.04,.109,'#edc581',8)
           drum(x,b+.105,z,.099,.084,.064,i%2?'#ad6733':'#eeae46',8)
           drum(x,b+.189,z,.071,.057,.014,cream,7)
           gem3(x-.012,b+.249,z,.031,'#ac2832')
         }else{
           drum(x,b,z,.067,h*.613,.086,c,7)
           drum(x,b+h*.608,z,.085,.042,.036,wood,7)
           drum(x,b+h*.608+.04,z,.036,.117,.037,c,7)
           drum(x,b+h*.608+.152,z,.047,.047,.04,brass,7)
           drum(x,b+h*.272,z,.093,.067,.089,'#edcb8e',7)
         }
      }
    }
    for(const s of [-1,1])block(u+w*.292*s,.591,T+.484,.037,h*.534,.088,'#593421',glint)
    const a=p(u,.671,T+.5)
    animate((t,cam)=>{
      if(isVisible(...a,w))face(...a,w*.817,h*.593,'glow',.824,5)
    })
 }
 const fwd=T+.236
 if(k===1||k===3||k===5)festoon(p(u-w*.451,h*.718,fwd+.24),p(u+w*.451,h*.718,fwd+.24),.226,.943)
}


// Recess the shops beneath the occupied storeys. The street on the far side
// of each block still has its own entrances and coordinated roof details.
function sottoportico(wall,w,h,n,ground,kind,facade){
 const {p,block,rod,ledge,surface}=wall
 const turin=kind==='salon'||kind==='arcade',center=kind==='salon',stone=kind==='forte'
 const zone=Math.round(p(0,0,0)[0]),inner=turin?2.083:1.577
 const step=w/n,H=ground,r=turin?step*.405:step*.36
 const columns=turin?3.308:stone?2.694:2.734
 const rise=turin?1.507:stone?1.197:1.26
 const bright=stone?'#d1b697':turin?'#e5d4bd':'#d29f7a'
 const wallTone=stone?'#b9a389':turin?'#d6c6b2':'#cd987a'
 const shopList=center?[0,1,3]:turin?(zone<0?[2,1,5]:[4,6,2]):stone?[2,5,4]:[6,3]
 surface(0,.053,-inner-.028,w,H,'fresco',.731)
 quad(p(-w/2,.062,-inner),p(w/2,.062,-inner),p(w/2,.062,.734),p(-w/2,.062,.734),'pietra',.997,0,[0,0,n*2,1.2])
 quad(p(-w/2,H,-inner),p(w/2,H,-inner),p(w/2,H,.013),p(-w/2,H,.013),'fresco',.594,0,[0,0,n,1])
 for(let i=0;i<=n;i++){
   const q=i*step-w/2,c=i===0?1:i===n?-1:0
   block(q+c*.096,.052,-inner+.081,.29,H-.049,.236,'#805c42',cream)
   if(c)block(q+c*.073,0,-inner/2,.169,H,inner-.019,wallTone,cream)
   block(q+c*.174,columns,-.221,c?.451:step-2*r+.066,H-columns,.809,wallTone,bright)
   if(!turin){
     block(q+c*.246,0,-.22,(step-2*r)*(c?.528:1.029),columns,.824,wallTone,bright)
     for(let j=0;j<7;j++){
       const x=step-2*r
       block(q+c*x*.25,j*.382+.021,.183,x*(c?.51:1.013),.361,.123,stone?postWash(wallTone,.924+(j+i)%3*.046):wallTone,bright)
     }
   }else{
     const X=q+c*.191
     if(c){
       block(X,0,-.103,.462,columns,.897,bright,cream)
       for(let j=0;j<9;j++)block(X,j*.361,.379,.441,.338,.107,'#ccbca8',cream)
     }else{
       drum(...p(X,.296,.198),.239,columns-.439,.171,'#e2d2bc',14)
       for(let j=0;j<10;j++){
         const a=j*TAU/10,x=Math.sin(a),z=Math.cos(a)
         rod(X+x*.233,.467,.194+z*.233,X+x*.172,columns-.278,.194+z*.172,.017,'#bfa484')
       }
       for(let [y,r,h,c] of [[.031,.337,.168,'#a08773'],[.197,.307,.192,bright],[.388,.339,.073,cream],
         [columns-.317,.226,.087,'#9e846c'],[columns-.229,.269,.119,bright],[columns-.118,.333,.092,'#b2967d']])drum(...p(X,y,.204),r,h,r,c,10)
     }
   }
   block(q+c*.197,columns-.113,.177,c?.547:.776,.171,.736,bright,cream)
   if(i===n)continue
   const u=q+step*.5
   // Rounded fanlight and a solid plaster spandrel, cut all the way through.
   const pt=(j,t,d=0)=>p(u+(r+d)*Math.cos(Math.PI*j/18),columns+(rise+d)*Math.sin(Math.PI*j/18),t)
   for(let j=0;j<18;j++){
      const head=(i,t)=>p(u+r*Math.cos(Math.PI*i/18),H,t)
      const front=.19
      quad(head(j,front),head(j+1,front),pt(j+1,front),pt(j,front),'solid',postWash(wallTone,j%2?1:.971))
      quad(head(j,-.59),head(j+1,-.59),pt(j+1,-.59),pt(j,-.59),'solid','#9a8064')
      quad(pt(j,-.59),pt(j+1,-.59),pt(j+1,front),pt(j,front),'solid',j%2?'#a07a57':'#917256')
      quad(pt(j,front+.053,.053),pt(j+1,front+.053,.053),pt(j+1,front+.053,.226),pt(j,front+.053,.226),'solid',j%3?bright:wallTone)
      quad(pt(j,front+.053),pt(j+1,front+.053),pt(j+1,front+.053,.059),pt(j,front+.053,.059),'solid',stone?'#90745a':'#b4977d')
      beam(...pt(j,.278,.194),...pt(j+1,.278,.194),.034,stone?'#dfc59f':cream,4)
      const slab=(a,t)=>p(u+r*Math.cos(Math.PI*a/18),columns+rise*Math.sin(Math.PI*a/18),t)
      quad(slab(j,-.59),slab(j+1,-.59),slab(j+1,-inner+.036),slab(j,-inner+.036),'fresco',.669+.114*Math.sin(j*.218),0,[0,j/18,1,(j+1)/18])
      if(j%3===0)beam(...pt(j,.258,.041),...pt(j,.258,.269),.014,'#856545')
   }
   block(u,columns+rise-.051,.192,.219,.37,.268,'#c0a283',cream)
   const k=shopList[i]
   winterDisplay(wall,u,step*.924,columns+rise-.066,inner,k)
   if(turin&&i===1||!turin&&i!==2){
     const P=p(u,columns+rise-.022,-.492)
     const K=turin?1.143:.742
     pendant(...P,K)
     animate((t,camera)=>{
       if(isVisible(...P,2))face(P[0],P[1]-K*1.893,P[2]+.083,K*1.636,K*1.636,'glow',1,5)
     })
   }
   if(!turin&&k!==4){
     // Recessed splayed reveals. The lower jamb is cut into individual stones.
     for(let s of [-1,1]){
       const a=u+s*(r+.141)
       for(let j=0;j<7;j++){
         const y=.044+.371*j
         block(a,y,.178,.317,.35,.187,postWash(bright,.896+.071*((j+i)%3)),cream)
         block(a-s*.142,y,-.158,.071,.346,.561,'#b5906e',bright)
       }
       block(a,2.595,.152,.38,.094,.299,bright,cream)
     }
     block(u,.032,-.064,2*r-.13,.067,.942,'#9f805b',bright)
     if(!stone&&i===1){
       const N=15,L=2*r-.212
       for(let j=0;j<N;j++){
         const a=u-L/2+L*j/N,b=a+L/N
         const tint=j%2?'#fff0d0':'#c59e77'
         quad(p(a,2.763,-.987),p(b,2.763,-.987),p(b,2.496,.098),p(a,2.496,.098),'solid',tint)
         quad(p(a,2.496,.098),p(b,2.496,.098),p(b,2.359,.108),p(a,2.359,.108),'solid',tint)
         quad(p(a,2.359,.108),p(b,2.359,.108),p((a+b)*.5,2.288,.11),null,'solid',tint)
       }
     }
   }
 }
 if(H-columns-rise>.571){
   const left=columns+rise+.337
   surface(0,left,.201,w,H-left,kind,facade,[0,1-H/(kind==='arcade'?17:h),1,1-left/(kind==='arcade'?17:h)],4)
 }
 ledge(0,H-.116,w+.05,.419,.091,bright)
}

// Guirlandes are wound around the actual balcony rails. The branches
// keep their volume at a grazing angle or from the windows above.
function verdeArco(x,y,z,rx,ry,complete=false,trail=.28,seed=41){
 const rnd=randomStream(seed+Math.round(171*x+413*y))
 const count=complete?46:Math.ceil(15+14*rx)
 const peri=(i,d=0,t=0)=>{
   const a=Math.PI*i/count*(complete?2:1)
   return [x+(rx+d)*Math.cos(a),y+(ry+d)*Math.sin(a),z+t]
 }
 for(let i=0;i<count;i++){
   beam(...peri(i),...peri(i+1),.076,'#21331e',4)
   for(let j=0;j<3;j++){
     gem3(...peri(i+rnd(),(rnd()-.5)*.174,.024+.084*rnd()),.067+.062*rnd(),j===0?'#354129':j===1?'#202f1d':(i%7?'#465833':'#e3dcca'))
   }
   if(i%3===0)gem3(...peri(i+.19,.051*rnd(),.167),.058,i%9?'#ab2527':'#ffe485',i%9?0:3)
 }
 if(!complete)for(const s of [-1,1]){
   const a=x+s*rx
   festoon([a,y+.026,z],[a+s*.05,y-trail,z+.037],.021,1.22)
 }
 silkBow(x,y+ry,z+.199,complete?.478:.843,0,1.08)
}
function railingFir(x,y,z,span,n){
 const d=span/n
 for(let i=0;i<=n;i++){
   const a=x-span*.5+i*d
   if(i<n)festoon([a,y,z],[a+d,y,z],.104+.061*d,1.239)
   silkBow(a,y+.057,z+.118,n===1?.461:.572,0,1.081)
 }
}
// Carved limestone escutcheon. The folded edges stand proud of the
// masonry so a passing camera sees both the rim and its short shadow.
function cartiglio(w,u,v,depth,size,baroque=false){
 const p=(x,y,z)=>w.p(u+x*size,v+y*size,depth+z*size)
 const line=(a,b,r,c)=>beam(...a,...b,r*size,c,5)
 const cream='#f2dec0',ivory='#f6ead4',dark='#856549',rust='#aa8262'
 const rim=[[0,.514],[.267,.476],[.427,.35],[.387,.122],[.341,-.14],[.212,-.338],[0,-.562]]
 for(let s of [-1,1]){
   for(let i=0;i<rim.length-1;i++){
     const face=(j,q=1,t=.064)=>p(rim[j][0]*s*q,rim[j][1]*q,t)
     quad(face(i,1,0),face(i+1,1,0),face(i+1,1,.143),face(i,1,.143),'solid',s<0?rust:dark)
     quad(face(i,1,.143),face(i+1,1,.143),face(i+1,.807,.1),face(i,.807,.1),'solid',s<0?cream:rust)
     quad(face(i,.807,.103),face(i+1,.807,.103),p(0,0,.13),null,'solid',i%2?'#ceb594':'#d5b593')
     line(face(i,1,.144),face(i+1,1,.144),.026,ivory)
     line(face(i,.81,.111),face(i+1,.81,.111),.019,dark)
   }
   for(let i=0;i<12;i++){
     const cur=j=>p(s*(.146+.107*Math.sin(j*.336)),.081+.101*Math.cos(j*.336),.159)
     line(cur(i),cur(i+1),.023,i<9?dark:ivory)
   }
   line(p(s*.146,.176,.16),p(0,-.084,.175),.032,ivory)
   if(baroque)for(let j=0;j<20;j++){
     const a=k=>p(s*(.487+(.238-k*.009)*Math.cos(.421*k+.369)),.241+(.255-k*.009)*Math.sin(.421*k+.369),.101+.003*k)
     line(a(j),a(j+1),.061,j%6===1?rust:cream)
   }
   if(baroque){
     line(p(.514*s,.289,.064),p(.32*s,-.33,.119),.076,cream)
     line(p(.344*s,-.336,.111),p(.033*s,-.599,.107),.057,ivory)
   }
 }
 line(p(0,-.255,.182),p(0,.242,.181),.036,rust)
 for(let s of [-1,1])line(p(0,.32,.149),p(.069*s,.125,.179),.042,ivory)
 line(p(-.162,-.045,.18),p(.162,-.045,.18),.044,cream)
 gem3(...p(0,-.111,.171),size*.058,'#b68b54')
}
function torinese(){
 const {p,block,rod,ledge}=cityWall(0,0,0,0)
 const stone='#dfcbae',shade='#ac9377',pearl='#f3e5cf'
 const scroll=(x,b,z,r,s)=>{
   let pre
   for(let j=0;j<=17;j++){
     const a=j*.416,t=r*(.247+.751*j/17)
     const v=p(x+s*Math.sin(a)*t,b+Math.cos(a)*t,z)
     if(pre)beam(...pre,...v,r*.201,j%5?stone:shade,5)
     pre=v
   }
   gem3(x,b,z+.062,.065,pearl)
 }
 const pier=(x,b,h,upper)=>{
   // Dressed stone, reeds, collars and the small volutes of the capitals.
   const k=upper?.89:1
   block(x,b,.057,.472*k,h,.161,'#e0cdb7',pearl)
   if(upper){
     for(let i=-2;i<=2;i++)rod(x+i*.079,b+.33,.156,x+i*.079,b+h-.61,.156,.025,'#bfa485',5)
   }else for(let i=1;i<14;i++){
     block(x,b+i*.628,.172,.509,.017,.023,'#b59b7e')
     block(x,b+i*.628+.015,.172,.509,.022,.027,pearl)
   }
   for(const s of [-1,1]){
     block(x+s*k*.252,b,.127,.051,h,.14,pearl)
     scroll(x+s*.186,b+h-.374,.285,.149,s)
     for(let j=0;j<3;j++){
       const X=x+s*(.061+.031*j)
       rod(X,b+h-.997+j*.13,.131,X+s*.116,b+h-.418,.282,.036,j===0?shade:stone,5)
     }
   }
   for(let [a,w,t,H,c] of [[0,.712,.306,.124,shade],[.134,.644,.246,.267,stone],[.406,.669,.251,.087,pearl],[h-.623,.583,.316,.076,shade],[h-.224,.753,.364,.113,stone],[h-.109,.861,.461,.105,pearl]]){
     block(x,b+a,t*.5,w*k,H,t,c,pearl)
   }
   gem3(x,b+h-.452,.31,.131,'#e8d4b9')
 }
 for(const x of [-5.64,-1.88,1.88,5.64]){
   pier(x,5.63,9.433,false);pier(x,15.231,4.352,true)
 }
 for(const y of [5.386,14.976,19.722]){
   ledge(0,y,12.136,.336,.153,stone)
   ledge(0,y+.161,12.244,.427,.084,pearl)
   for(let i=-15;i<=15;i++)block(i*.387,y-.124,.212,.162,.123,.169,stone)
 }
 for(let i=-1;i<=1;i++){
   const x=3.992*i
   // Balustrades and their supporting brackets continue into both wings.
   const u=i===0?.623:.461
   railingFir(x,11.363,u,2.165,2)
   if(!i){
     railingFir(0,6.422,.643,3.452,2)
     for(let s of [-1,1]){
       block(s*1.315,4.901,.188,.267,.633,.447,shade,stone)
       scroll(s*1.298,5.187,.465,.197,s)
     }
   }else{
     rosebed(x,15.837,.235,1.137,.291,.463,351+17*i)
   }
   for(const s of [-1,1]){
     rod(x,9.724,.158,x+s*1.107,9.211,.158,.078,shade)
     rod(x,9.802,.207,x+s*1.148,9.269,.207,.062,pearl)
     for(let j=0;j<8;j++){
       const t=(j+.5)/8
       const X=x+s*(.079+.993*t),Y=18.988-.381*Math.sin(t*Math.PI)
       gem3(X,Y,.108,.096,j%2?stone:shade)
     }
   }
   ledge(x,9.147,2.144,.248,.081,stone)
   const width=i===0?1.669:1.393,depth=i===0?.673:.519
   for(let j=-3;j<=3;j++) {
      const X=x+width*j/7
      rod(X,15.34,depth,X,16.142,depth,.039,stone,6)
      drum(X,15.623,depth,.067,.171,.038,'#ceb79b',7)
   }
   ledge(x,16.121,width+.104,depth+.072,.122,pearl)
 }
 const front=cityWall(0,0,0,0)
 for(const s of [-1,1]){
   cartiglio(front,s*1.908,18.634,.275,.854,true)
   cartiglio(front,s*1.888,14.616,.36,.618,true)
   for(let j=-1;j<=1;j++){
     const x=j*3.992
     rod(x,14.016,.083,x+s*.974,13.644,.21,.063,pearl)
     rod(x,14.098,.083,x+s*.995,13.705,.196,.032,shade)
   }
   for(let j=0;j<7;j++){
     gem3(s*(2.105+.427*j),20.67+.203*Math.cos(j*.88),.581,.148,stone)
   }
   for(const x of [1.91,5.684]){
      block(s*x,5.04,.461,.488,.337,.319,shade)
      block(s*x,5.364,.393,.648,.121,.527,pearl)
      for(let k=-1;k<2;k++)rod(s*x+.117*k,4.976,.432,s*x+.117*k,5.364,.619,.052,stone)
   }
 }
 cartiglio(front,0,20.494,.484,.932,true)
 cartiglio(front,0,24.204,.169,.684,true)
 // Dormers, acroterion and finials; the narrow gaps admit snow.
 for(const side of [-1,1]){
   for(const a of [1.479,4.774]){
     const X=side*a
     block(X,20.891,.047,.276,.613,.306,sand,pearl)
     drum(X,21.439,.053,.172,.237,.093,stone,8)
     gem3(X,21.751,.037,.192,pearl)
   }
   scroll(side*1.368,21.743,.174,.278,side)
   for(let j=0;j<3;j++){
     const u=(j===1?0:(j-1)*3.527)
     rod(u+side*(j===1?.919:.701),21.197,.156,u+side*(j===1?.919:.701),j===1?23.682:22.668,.156,.058,stone,6)
   }
   const X=side*12.006
   for(const a of [-1,1]){
     const x=X+a*3.988
     railingFir(x,10.868,.446,1.944,1)
     rosebed(x,14.931,.149,1.274,.224,.362,Math.round(713+x))
   }
   railingFir(X,6.436,.442,2.072,2)
   ledge(X,18.271,12,.24,.149,stone)
   for(let j=-14;j<=14;j++)block(X+j*.397,18.106,.125,.214,.176,.219,stone)
 }
 gem3(0,24.742,.137,.187,'#d4b388')
 for(let j=-4;j<=4;j++){
   const a=j*.27
   gem3(Math.sin(a)*.673,23.626+Math.cos(a)*.691,.113,.112,stone)
 }
}

// Half-round pantiles show dark hollow mouths under their snow caps.
// The projections continue around all four eaves, including the rear lane.
function coppi(x,y,z,w,d,rise){
 hipRoof(x,y,z,w,d,rise,true)
 const rng=randomStream(Math.round(x*477+y*1160))
 for(let side=0;side<4;side++){
   const s=side>1?-1:1
   const p=cityWall(x+(side%2?w*.5*s:0),y,z+(side%2?0:d*.5*s),side)
   const span=side%2?d:w,run=side%2?w*.1815:d*.5
   const count=Math.round(span/.271),R=span/(2*count)
   const slope=(rise-.123)/run
   for(let i=0;i<count;i++){
     const U=(i+.5)*2*R-span/2
     const dz=.033+rng()*.056,start=.142+rng()*.027
     const end=Math.min(.417,(span*.5-Math.abs(U))*(side%2?w*.363/d:d/(w*.363)))
     const col=postWash('#b37852',.69+.34*rng())
     const arc=(j,t,off=0)=>p.p(U+(R+off)*Math.cos(j*Math.PI/6),
       start-t*slope+(R+off)*Math.sin(j*Math.PI/6),t)
     for(let j=0;j<6;j++){
       quad(arc(j,dz),arc(j+1,dz),arc(j+1,-end),arc(j,-end),'solid',j>0&&j<5&&rng()>.183?snow:col)
       quad(arc(j,dz),arc(j+1,dz),arc(j+1,dz,-.029),arc(j,dz,-.029),'solid',col)
       quad(arc(j,dz,-.029),arc(j+1,dz,-.029),p.p(U,start-slope*dz,dz-.031),null,'solid','#533629')
     }
     if(i%3===0){
       p.block(U,-.248,-.242,.121,.173,.569,'#7b5942',sand)
       p.rod(U,-.633,-.703,U,-.194,-.124,.053,'#69422e')
     }
   }
 }
}
function fiorentino(){
 const W=cityWall(0,0,0,0)
 const {p,block,rod,ledge}=W
 const stone='#c2a88b',ivory='#f8e6cf'
 const a=[-9.672,-5.686,-1.711,2.299,6.86,11.389]
 for(let x of [-5.69,-1.71])cartiglio(W,x,6.731,.188,.818)
 cartiglio(W,-3.7,15.634,.185,.861)
 cartiglio(W,6.865,11.006,.236,1.078,true)
 for(let x of [-5.692,-1.709]){
   W.ledge(x,5.028,.816,.422,.093,stone)
   W.block(x,4.741,.32,.312,.348,.188,'#b0977e',ivory)
 }
 for(let s of [-1,1]){
    const x=6.863+s*2.242,y=5.939
    for(let j=0;j<=11;j++){
       const a=x-1.216+.221*j
       rod(a,y,.448,a,y+.977,.448,.0196,'#342820',5)
       if(j%2===0)gem3(...p(a,y+.48,.455),.064,'#4e3928')
    }
    ledge(x,y+.966,2.459,.498,.082,ivory)
    rosebed(x,y+.081,.461,1.073,.332,.513,342+s)
 }
 for(let i=0;i<a.length;i++){
   const x=a[i],z=.473,y=i<=3?5.473:5.436
   if(i!==a.length-1){
     const m=(x+a[i+1])/2
     festoon([x,y,z],[a[i+1],y,z],.823,.861)
     if(i!==2)verdeArco(m,i<3?2.692:2.75,z-.119,i<3?1.482:1.689,i<3?1.282:1.371,false,.352,i*83+33)
   }
   if(!i||i===a.length-1)festoon([x,y,z],[x,y-1.384,z+.026],.104,.939)
   silkBow(x,y+.019,z+.185,.963,0,1.07)
   if(i%2===0||i===5||i===3){
     ironLantern(x,3.581,.276,1.158)
     block(x,3.094,.272,.139,.721,.142,'#48352a',sand)
   }
 }
 verdeArco(6.86,4.039,.533,.524,.551,true)
 for(let s of [-1,1]){
   const u=6.86+s*2.254
   rosebed(u,6.518,.355,1.432,.364,.511,s*161)
   rosebed(u,19.145,.287,1.436,.418,.539,s*285)
   rosebed(-3.697+s*3.37,20.879,-.123,1.424,.47,.481,s*344)
   // Stone brackets under both terraces.
   for(let j=0;j<3;j++){
     const x=6.86+s*(j+.54)*1.324
     for(const height of [5.784,18.217]){
       block(x,height-.366,.14,.184,.402,.33,stone,ivory)
       block(x,height-.143,.269,.239,.164,.544,'#a78061',ivory)
       rod(x,height-.532,.009,x,height-.114,.479,.089,'#c8a483',7)
     }
   }
 }
 for(let j=0;j<4;j++){
    const x=-8.415+3.112*j
    W.rod(x,20.899,.008,x,23.185,.008,.054,'#aa8366',6)
 }
 // A blind arcade under the projecting loggia.
 for(let j=0;j<16;j++){
   const X=-9.7+(j+.5)*.75
   for(let i=0;i<10;i++){
     const arch=(j,z,r)=>p(X+r*Math.cos(j*Math.PI/10),19.391+r*1.238*Math.sin(j*Math.PI/10),z)
     quad(arch(i,.262,.305),arch(i+1,.262,.305),arch(i+1,.262,.381),arch(i,.262,.381),'solid',i%3?'#d2b893':'#b09074')
     quad(arch(i,.262,.305),arch(i+1,.262,.305),arch(i+1,0,.305),arch(i,0,.305),'solid','#825f45')
   }
   block(X-.343,19.203,.126,.109,.336,.269,stone,ivory)
   rod(X-.343,18.858,.014,X-.343,19.249,.216,.074,stone)
 }
 ledge(-3.7,19.961,12.136,.359,.109,stone)
 // The attics are inhabited, extending through the pitched roof.
 box(-4.744,23.24,-5.671,4.131,2.429,4.862,'#b38968',stone)
 box(-3.504,23.476,-7.17,3.827,4.853,4.576,'#ba8a66',stone)
 rosebed(-1.624,26.766,-6.714,1.184,.396,.688,261)
 const b=cityWall(8.96,0,-13.98,0)
 b.surface(0,21.2,.07,4.912,6.41,'fresco',[.949,.878,.778])
 b.ledge(0,22.069,4.997,.204,.154,stone)
 b.ledge(0,27.264,4.997,.204,.197,stone)
 for(const s of [-1,1]){
   b.block(s*2.213,21.232,.131,.312,6.237,.127,'#cfb28d',ivory)
   b.block(s*.527,24.159,.16,.341,1.753,.138,'#413023',ivory)
   b.block(s*.527,24.24,.231,.276,1.621,.066,'#574738')
   for(let i=0;i<11;i++)b.rod(s*.527-.126,24.25+i*.149,.277,s*.527+.126,24.25+i*.149,.277,.028,'#241a16')
   b.ledge(s*.527,24.08,.448,.311,.088,ivory)
 }
}

function lucerna(wall,span,h,inset,arched,side){
 const {p,block,surface,ledge,rod}=wall
 const top=arched||side>0
 const mat=side%2?[.886,.678,.526]:[.978,.79,.604]
 const t=-inset
 surface(0,0,t,span-2*inset,h,'fresco',mat)
 const n=top?2:1
 for(let i=0;i<n;i++){
   const x=n===2?(i-.5)*span*.373:span*.166
   const a=arched?.471:.416,v=top?.834:1.032,r=.396
   block(x,.652,t+.044,a*2,v,.096,'#524037')
   for(let s of [-1,1]){
     block(x+s*(a+.081),.48,t+.084,.155,v+.209,.146,'#ae8064',cream)
     block(x+s*(a-.039),.642,t+.098,.056,v,.066,'#654131')
     block(x+s*.263,.673,t+.106,.239,v-.063,.021,(i+side)%2?'#664c3c':'#735340')
   }
   rod(x,.676,t+.132,x,v+.651,t+.132,.043,'#412d1f')
   rod(x-a,.999,t+.138,x+a,.999,t+.138,.031,'#32231e')
   if(arched){
     const point=(i,d,z)=>p(x+Math.cos(i*Math.PI/13)*(a+d),.652+v+Math.sin(i*Math.PI/13)*(r+d),t+z)
     for(let j=0;j<13;j++){
       quad(point(j,0,.084),point(j+1,0,.084),p(x,.641+v,t+.084),null,'solid','#453127')
       quad(point(j,0,.151),point(j+1,0,.151),point(j+1,.141,.151),point(j,.141,.151),'solid',j%2?'#ba856a':'#cb946e')
       quad(point(j,0,.151),point(j+1,0,.151),point(j+1,0,.076),point(j,0,.076),'solid','#8a6247')
     }
   }else ledge(x,v+.734,a*2+.58,.138,.118,'#ddbc94')
   ledge(x,.531,a*2+.347,.151,.094,'#c8a381')
 }
}
