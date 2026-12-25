// The fairground is assembled in metres like the rest of the city. The
// merry-go-round has a stationary shell above a rotating parquet and nine
// sliding saddles. Riders share the travel of their respective brass uprights.
function fairgroundMaterials(){
 texture('giostraCloth',896,512,(c,w,h)=>{
  const {line,fill}=brushes(c,w,h,w,h),rnd=randomStream(1803)
  fill(0,0,w,h,'#efd298')
  for(let i=0;i<w;i++){
   const t=i/w,d=Math.abs(t-.5),k=.742+.13*Math.cos(4*Math.PI*t)+.069*Math.sin(6*Math.PI*t)+.013*rnd()
   const [r,g,b]=d<.248?[178,54,53]:[255,224,161]
   fill(i,0,1,h,'rgb('+k*r+','+k*g+','+k*b+')')
  }
  for(let x of [7,202,224,239,657,672,694,889]){
   line('#753a23ad',9,x,0,x,h)
   line('#f3c578',3.7,x+3,0,x+5,h)
  }
  for(let i=0;i<8700;i++){
   const x=w*rnd(),y=h*rnd()
   line(i%3?'#ffecd425':'#66493821',.73+3.2*rnd(),x,y,x+1.3*rnd(),y+11+rnd()**3*34)
  }
 },true)
 for(let j=0;j<3;j++)texture('carnival'+j,768,336,(c,w,h)=>{
  const {line,fill,path,dot,glow}=brushes(c,w,h,w,h),rnd=randomStream(9132+j)
  const ellipse=(x,y,r,s,pigment)=>{
   c.beginPath();c.ellipse(x,y,r,s,0,0,TAU);c.fillStyle=pigment;c.fill()
  }
  fill(0,0,w,h,'#6a2c28')
  for(let [x,col] of [[11,'#ffcf82'],[15,'#bb7731'],[24,'#f4cf85'],[33,'#854434'],[39,'#bd8c57']])
    fill(0,x,w,h-2*x,col)
  for(let s of [-1,1]){
   c.save();c.translate(s<0?768:0,0);c.scale(s,1)
   path([4,84,82,69,203,51,274,43,259,109,238,195,276,264,152,262,91,237,1,245,4,84],'#863e36','#603b21',7)
   for(const [r,tone,b] of [[0,'#6e3c25',15],[0,'#efb35f',9],[-3,'#ffe59a',3]]){
     c.beginPath();c.moveTo(45,104+r);c.bezierCurveTo(192,126+r,83,207+r,170,208+r)
     c.bezierCurveTo(228,210+r,209,133+r,169,149+r);c.bezierCurveTo(147,151+r,146,174+r,169,175+r)
     c.lineWidth=b;c.strokeStyle=tone;c.stroke()
   }
   for(let k=0;k<7;k++){
     const x=53+k*30,y=222+Math.sin(k*.59)*17
     path([x,y,x+7,y-36,x+28,y-48,x+21,y-16,x,y],'#ebac60','#734329',2)
     line('#f8d488',3,x,y,x+22,y-38)
   }
   for(let k=0;k<9;k++){
     const x=k*27+24,y=66+18*Math.cos(2.88*k/10)
     dot(x,y,7,'#754121');dot(x,y,4.8,'#ffe096')
     dot(x,h-y,6,'#905623');dot(x,h-y,4,'#ffe096')
   }
   c.restore()
  }
  for(let [r,color] of [[168,'#4f3021'],[163,'#ffe19c'],[154,'#985331'],[141,'#f1b949'],[132,'#fff6bb'],[128,'#633c2a'],[122,['#7993a4','#ca9981','#d7be8d'][j]]])
    ellipse(384,168,r,r*.814,color)
  c.save();c.clip()
  glow(360,120,120,'#ffde8e91')
  dot(326,117,19,'#fffad2')
  path([252,185,340,129,365,156,411,118,480,156,500,163,489,277,241,285],'#5e7071')
  path([252,213,340,159,372,182,452,133,493,191,517,211,479,281,235,251],'#879796')
  path([241,224,361,196,519,209,493,304,261,298],'#edead1')
  for(let k=0;k<5;k++){
    const x=303+k*32,y=149-31*rnd()
    fill(x,y,36,220-y,k%2?'#dc9454':'#eaba84')
    path([x-2,y,x+16,y-13,x+38,y,x-2,y],'#fff3ce','#6b4c38',2.7)
    for(let u=0;u<3;u++)for(let v=y+5;v<=201;v+=15)
      fill(x+5+u*10,v,4,8,rnd()<.6?'#6e4934':'#fff1a0')
  }
  for(const x of [295,324,433,456,473]){
    const y=88+rnd()*123
    path([x,218,x-16,213,x+1,y,x+18,225],'#3b5241')
  }
  for(let i=0;i<100;i++)dot(265+rnd()*252,92+rnd()*159,rnd()*2.79,'#fffbe0a1')
  c.restore()
  for(let i=0;i<2400;i++){
    const x=w*rnd(),y=h*rnd()
    line(i%3?'#ffe6af19':'#521b1424',.79+rnd()*3.1,x,y,x+rnd()*38,y+.4)
  }
 })
 texture('lampHaze',128,128,(c,w,h)=>{
  const {glow,dot}=brushes(c,w,h,w,h)
  glow(64,64,64,'#ffcb673a');glow(64,64,34,'#ffe8a148')
  glow(64,64,14,'#fff4be94');dot(64,64,5,'#fffcdf')
 })
 texture('circusMirror',320,638,(c,w,h)=>{
  const {fill,line,path,dot,glow}=brushes(c,w,h,w,h)
  fill(0,0,w,h,'#934c2a')
  for(let [r,tint] of [[7,'#d59a49'],[13,'#6f341d'],[17,'#ffdc91'],[28,'#7b4727'],[33,'#dbac75']])
   path([r,h*.19,87,r,233,r,w-r,h*.19,w-r,h*.81,233,h-r,87,h-r,r,h*.81,r,h*.19],tint)
  c.save();c.clip()
  fill(0,0,320,373,'#886e5c')
  for(let i=-10;i<=20;i++){
   const x=i*27
   line(i%3?'#fffbc329':'#784b3d50',16,x,-32,x-217,699)
  }
  glow(211,258,215,'#ffbf77dd')
  glow(148,391,162,'#ffd690b3')
  c.restore()
  for(let s of [-1,1])for(let i=0;i<5;i++){
   const x=160+143*s,y=151+i*84
   dot(x,y,11,'#713c20');dot(x,y,8,'#fffbd1');glow(x,y,28,'#ffce6ddd')
  }
 })
}


function carousel(x,z){
 const {cos,sin}=Math
 const red='#89322c',gold='#e0a354',lemon='#ffdf88',oxide='#8f552c',burgundy='#722325'
 const ivory='#fff0be',lit='#fff0b9'
 const n=12,radius=4.713,R=4.578
 const polar=(a,r,y)=>[x+r*sin(a),y,z+r*cos(a)]
 const pos=(i,r,y)=>polar(i*TAU/n,r,y)
 const glints=[]
 const bulb=(p,r,k=1)=>{
  gem3(...p,r,lit,3)
  if(k>0)glints.push([p,r*9.21*k])
 }
 shadow(x,.013,z,13.8,11.36,.94)
 // Low flight of three continuous circular steps. Leave a dark joint at
 // every change in material, so it can be read from across the square.
 for(const [b,h,r,q,col] of [
  [.016,.106,4.786,4.741,'#562a24'],[.122,.037,4.787,4.783,'#bb7434'],
  [.16,.047,4.779,4.756,'#e7b279'],[.207,.077,4.602,4.608,burgundy],
  [.284,.098,4.571,4.574,'#b84139'],[.38,.039,4.62,4.616,gold],
  [.419,.041,4.625,4.591,lemon],[.46,.119,4.421,4.449,'#843d28'],
  [.579,.063,4.49,4.501,'#b6783c'],[.642,.051,4.503,4.482,lemon]
 ])drum(x,b,z,r,h,q,col,72)
 for(let i=0;i<72;i++){
   const a=TAU*i/72
   bulb(polar(a,4.583,.321),.039,.87)
   if(i%3===0)beam(...polar(a,4.635,.422),...polar(a,4.497,.627),.037,oxide,4)
 }
 // The stitches follow the dip of the cloth towards each central rib.
 // A scalloped bottom edge, fluted crest and cast keystone span each panel.
 const edge=t=>4.465-.24*sin(Math.PI*t)**2
 const wave=t=>Math.cos(t*TAU)
 const rimY=t=>5.338+.109*wave(t)+.128*wave(t*2)
 function cone(t,u){
   const r=.291+(R-.291)*u+.113*(1-wave(t))*u*(1-u)
   const y=5.353+(7.83-5.353)*(1-u)**1.422+.112*wave(t*2)*u+.106*Math.sin(t*TAU*4)*u*(1-u)
   return pos(t,r,y)
 }
 for(let i=0;i<n;i++){
   for(let k=0;k<12;k++){
     const L=i+k/12,H=L+1/12
     const top=t=>pos(t,radius+.073*wave(t),rimY(t))
     const toe=t=>pos(t,radius+.047*wave(t),edge(t))
     for(let j=0;j<6;j++){
       const lo=j/6,hi=(j+1)/6
       quad(cone(L,lo),cone(H,lo),cone(H,hi),cone(L,hi),'giostraCloth',
        1.017+.093*cos(i*.522)+.034*sin(2.03*k)-.052*lo,0,[k/12,lo,(k+1)/12,hi])
     }
     if(k===0||k===6)for(let j=0;j<6;j++){
       beam(...cone(L,j/6),...cone(L,(j+1)/6),k?.017:.036,k?'#e3a861':lemon,5)
     }
     // The same panels have a visible inner and outer face.
     quad(top(L),top(H),toe(H),toe(L),'carnival'+(i%3),.952,0,[k/12,0,(k+1)/12,1])
     quad(top(L),top(H),cone(H,1),cone(L,1),'solid','#e8b863')
     quad(cone(L,1),cone(H,1),pos(H,4.496,4.414),pos(L,4.496,4.414),'solid','#b57537')
     quad(toe(L),toe(H),pos(H,4.496,4.414),pos(L,4.496,4.414),'solid','#e4a563')
     const val=t=>pos(t,4.636,edge(t)-.238-.108*Math.sin(t*TAU*2)**2)
     const a=t=>pos(t,4.632,edge(t)+.062)
     quad(a(L),a(H),val(H),val(L),'solid',k%3?red:'#a63c2b')
     beam(...val(L),...val(H),.026,lemon,5)
     for(let fn of [top,toe])beam(...fn(L),...fn(H),.052,gold,6)
     beam(...pos(L,radius+.054,edge(L)+.071),...pos(H,radius+.054,edge(H)+.071),.02,ivory,4)
     if(k%2===0){
       beam(...toe(L),...pos(L,radius+.136,edge(L)+.053),.036,oxide,5)
       bulb(pos(L,radius+.14,edge(L)+.067),.057,1.273)
       beam(...top(L),...pos(L,radius+.088,rimY(L)+.038),.028,oxide,5)
       bulb(pos(L,radius+.096,rimY(L)+.047),.051,1.07)
     }
   }
   const cap=pos(i,radius+.119,rimY(i))
   for(const [y,w,h,r,C] of [[-.22,.08,.271,.074,oxide],[.036,.119,.086,.094,gold],[.122,.031,.098,.092,lemon],[.218,.099,.164,.009,gold]])
     drum(cap[0],cap[1]+y,cap[2],w,h,r,C,7)
   bulb([cap[0],cap[1]+.408,cap[2]],.067,1.214)
   // Visible radial rafters, lit soffit, and chains of round bulbs.
   for(let k=0;k<4;k++){
     const a=i+k*.25
     quad(pos(a,4.498,4.424),pos(a+.25,4.498,4.424),pos(a+.25,1.081,4.884),pos(a,1.081,4.884),'solid',k<2?'#dd9b58':'#dfb77d')
     if(k%2)continue
     beam(...pos(a,4.543,4.31),...pos(a,.962,4.727),.052,'#a76b37',6)
     for(let j=0;j<6;j++){
       const r=1.271+j*.543
       bulb(pos(a,r,4.754-r*.128),.058,1.121)
     }
   }
 }
 // Orb and golden pennant pole with a six-point star.
 for(const [y,r,h,q,C] of [[7.74,.433,.133,.413,oxide],[7.859,.372,.121,.356,lemon],[7.98,.3,.27,.097,red],[8.25,.147,.116,.15,gold],[8.366,.096,.491,.08,oxide]])
   drum(x,y,z,r,h,q,C,16)
 for(let i=0;i<6;i++){
   const point=t=>[x+.25*Math.sin(TAU*t/6),8.663+.25*Math.cos(TAU*t/6),z]
   const p=point(i)
   beam(x,8.663,z,...p,.049,gold)
 }
 bulb([x,8.663,z],.112,1.939)
 // The gilded organ case forms the fixed axle of the ride.
 drum(x,.706,z,.966,3.968,.949,1.16,12,'circusMirror')
 for(let i=0;i<n;i++){
   const [a,b,c]=pos(i,.945,.593)
   drum(a,b,c,.056,4.094,.063,gold,7)
   for(let v of [.805,1.094,3.478,3.892])drum(a,v,c,.117,.093,.108,lemon,8)
 }
 for(const [b,r,h,q,C] of [[.699,1.203,.143,1.214,red],[.842,1.131,.124,1.11,gold],
     [.952,1.095,.046,1.141,lemon],[3.572,.982,.112,1.064,gold],
     [3.684,1.061,.41,1.363,red],[4.094,1.362,.169,1.441,gold],[4.26,1.398,.433,1.517,oxide]])
    drum(x,b,z,r,h,q,C,36)
 for(let i=0;i<36;i++)bulb(polar(i*TAU/36,1.414,4.161),.066,1.244)
 animate((t,cam)=>{
   if(!isVisible(x,4,z,8.461))return
   const spin=t*.439+.131
   for(let i=0;i<72;i++){
     const a=spin+TAU*i/72,b=a+TAU/72
     for(const [u,v,col] of [[.993,2.44,i%2?'#c78d4f':'#d6a15f'],[2.44,2.521,oxide],[2.521,4.167,i%2?'#cf9b62':'#bd844a'],[4.167,4.491,i%2?'#b37744':gold]]){
       const p=(A,r)=>polar(A,r,.704)
       quad(p(a,u),p(b,u),p(b,v),p(a,v),'solid',col)
     }
   }
   for(let i=0;i<9;i++){
     const a=spin+TAU*i/9,theta=i*TAU/3+2.126*t
     const [px,py,pz]=polar(a,3.393,1.911+.213*sin(theta))
     const pos=(u,v,w=0)=>[px+cos(a)*u+sin(a)*w,py+v,pz-sin(a)*u+cos(a)*w]
     const [u,,w]=pos(.234,0)
     drum(u,.703,w,.044,3.758,.042,gold,7)
     for(let v of [.784,.897,4.122,4.214])drum(u,v,w,.077,.074,.088,lemon,7)
     for(let r of [-.627,.585])drum(u,py+r,w,.063,.098,.052,lemon,7)
     if(!isVisible(px,2.08,pz,1.714))continue
     pony(px,py,pz,a,i)
     shadow(px,.695,pz,1.852,.974,.72)
     if(i%3!==1){
       const child=i%2?14:15,h=child===14?1.247:1.331
       const sock=v=>[.128,-.407+.435*h,.277*v,.033,v*.215]
       const grip=v=>[.314,.435*h+.237+.051*v,v*.034]
       figure(...pos(-.077,.216),child,h,null,1,{yaw:-a,ride:true,time:t,
         soles:{1:sock(1),'-1':sock(-1)},grip:{1:grip(1),'-1':grip(-1)},
         tilt:.021*sin(1.276*t+i),turn:.309*cos(t*.908+i*.971)+.18})
     }
     // Brass spindles around the smaller inner ring.
     const p=polar(a+.216,1.627,.704)
     drum(...p,.053,3.777,.046,gold,6)
     for(let v of [1.103,1.619,3.878,4.173])drum(p[0],v,p[2],.095,.116,.109,red,7)
   }
   for(let [p,q] of glints){
     const [a,b,c]=p
     face(a,b-.5*q,c,q,q,'lampHaze',[1,1,-.77],5,Math.atan2(cam.x-origin[0]-a,cam.z-origin[2]-c))
   }
 })
}

// Five independent spans. The rest length, sag and endpoint heights
// determine each catenary. Real sockets hang beneath a dark suspended wire.
function luminarie(){
 const bulbs=[]
 for(const [Z,a,H,sag,tilt,N] of [[30.45,.177,12.77,1.963,.032,34],[39.83,-.166,11.616,2.424,-.036,36],
       [48.944,.116,10.279,1.989,.017,37],[58.132,-.158,9.421,1.472,-.017,38],[73.56,.043,10.076,1.572,.025,36]]){
   const length=17.738,K=.675,fac=sag/(Math.cosh(K)-1)
   const P=u=>[length*u,H+tilt*length*u+fac*(Math.cosh(K*u)-Math.cosh(K)),Z+a*length*u]
   for(let side of [-1,1]){
      const [x,y,z]=P(side)
      box(x,y-.119,z,.369,.337,.261,'#473528',cream)
      gem3(x-side*.214,y,z,.119,'#b78242')
   }
   for(let i=0;i<N;i++){
     const u=2*i/N-1
     const [x,y,z]=P(u+1/N)
     beam(...P(u),...P(u+2/N),.024,'#241e18',4)
     const drop=.172+.044*Math.sin(i*.643+N)
     beam(x,y,z,x,y-drop,z,.023,'#302118',5)
     drum(x,y-drop,z,.046,.091,.069,'#693c2a',6)
     const Y=y-drop-.085
     drum(x,Y-.103,z,.036,.096,.092,'#fff1b3',7)
     drum(x,Y-.007,z,.092,.111,.05,'#fff8cd',7)
     gem3(x,Y,z,.151,'#fffbe6',3)
     bulbs.push([x,Y,z])
   }
 }
 animate((t,cam)=>{
   for(const [x,y,z] of bulbs){
     if(!isVisible(x,y,z,.884))continue
     const width=1.178+.058*Math.sin(1.687*t+x)
     const yaw=Math.atan2(cam.x-origin[0]-x,cam.z-origin[2]-z)
     face(x+.116*Math.sin(yaw),y-width*.48,z+.116*Math.cos(yaw),width,width,'lampHaze',[1.19,1.29,-.869],5,yaw)
   }
 })
}
