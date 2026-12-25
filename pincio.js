// The hill continues behind the steps. A high street crosses a stone
// barrel vault. The lower lane passes under it from east to west, and
// the west switchback descends to that lane on the far side of the hill.
function colleDiRoma(hill,{gallery,pier,dais,ribbon}){
 const rng=randomStream(241190)
 const a=13.36,front=-43.864,tail=-54.864,end=-77.96
 const m=(front+tail)*.5,rose='#c69478',limestone='#d1bba0',shadowTone='#897460'
 const pierStone='#b49e87',iron='#3e342c'
 const archY=4.22,R=5.19
 const soffit=(x,j,r=R)=>[x,archY+Math.sin(j*Math.PI/36)*r,m+Math.cos(j*Math.PI/36)*r]
 const course=archY+R+.796
 // Open tunnel, painted arch stones on each lip, staggered brick ribs.
 for(let i=0;i<36;i++){
   const at=(x,j)=>soffit(x,j)
   const l=i/36,r=(i+1)/36
   quad(at(-a,i),at(-a,i+1),at(a,i+1),at(a,i),'stone',.571,0,[0,l*3,5,r*3])
   for(let v=-2;v<=2;v++)beam(...soffit(v*5.73,i,R-.055),...soffit(v*5.73,i+1,R-.055),.093,'#826856',5)
   for(let s of [-1,1]){
     const x=s*a,edge=q=>soffit(s*(a+.126),q)
     const top=q=>[x,course,at(x,q)[2]]
     quad(at(x,i),at(x,i+1),top(i+1),top(i),'solid',postWash(pierStone,.911+.073*rng()))
     quad(edge(i),edge(i+1),soffit(s*(a+.126),i+1,R+.568),soffit(s*(a+.126),i,R+.568),'solid',i%3?limestone:pierStone)
     beam(...soffit(s*(a+.147),i,R+.603),...soffit(s*(a+.147),i+1,R+.603),.076,'#eee5d5',5)
     beam(...soffit(s*(a+.128),i,R+.086),...soffit(s*(a+.128),i+1,R+.086),.047,shadowTone,5)
     quad(edge(i),edge(i+1),at(x,i+1),at(x,i),'solid',shadowTone)
   }
 }
 for(let s of [-1,1]){
   const Z=m+s*(R+.155)
   box(0,0,Z,2*a,course,.327,pierStone)
   face(0,0,m+s*(R-.019),2*a,archY,'stone',.696,0,0,[0,0,5,1])
   for(let v=-2;v<=2;v++){
     box(v*5.73,.046,m+s*(R-.067),.364,archY,.187,'#9b876d')
     box(v*5.73,archY-.236,m+s*(R-.082),.565,.226,.279,limestone,cream)
   }
 }
 floorAt(0,.048,m,2*a+4,10.471,'pietra',.856,0,[0,0,6,2.4])
 shadow(0,.033,m,48,22,.682)
 for(let x of [-11.46,-5.73,0,5.73,11.46]){
   pendant(x,archY+R-.062,m,1.742)
   const z=m+(x>0?1.006:-1.006)
   animate((t,c)=>{
     if(isVisible(x,7.324,m,2.76))face(x,5.616,m,3.472,3.472,'glow',1,5,Math.atan2(c.x-origin[0]-x,c.z-origin[2]-m))
   })
 }
 box(0,course,m,a*2,hill-course,11.017,pierStone,snow)
 dais(0,0,tail,2*a,hill,tail-end,false)
 for(let s of [-1,1]){
   const flank=s<0?3:1
   for(const [z,L,H,base,k] of [[m,10.92,hill-course,course,'casa'],[-60.61,11.43,hill,0,'canal'],[-72.132,11.53,hill,0,'terra']]){
     const W=cityWall(s*(a+.038),base,z,flank)
     courtyard(W,L,H,[.988,.965,.926],rng,true,true,0,k)
     for(let b of [0,H-.468])W.ledge(0,b,L+.143,.421,.172,limestone)
     for(let t of [-1,1]){
        W.block(t*(L*.5-.146),.035,.079,.216,H-.147,.166,limestone,cream)
     }
   }
   const W=cityWall(s*(a+.144),0,m,flank)
   W.block(0,9.028,.073,.754,1.068,.379,limestone,cream)
   W.ledge(0,9.991,11.262,.434,.181,limestone)
   romanLamp(s*14.278,.034,-44.718,1.224)
   gallery(s*13.2,hill,front,s*13.2,hill,s<0?-73.58:end,6)
   romanLamp(s*11.971,hill,-75.719,1.164)
 }
 for(let j=-1;j<=1;j++){
   const W=cityWall(j*8.884,0,end-.04,2)
   courtyard(W,8.84,hill,[.96,.937,.899],rng,true,true,0,j===0?'terra':'casa')
   W.ledge(0,hill-.45,8.946,.392,.161,limestone)
   if(j)ironLantern(j*8.883,4.237,end-.203,1.293,Math.PI)
 }
 gallery(-a,hill,end+.07,a,hill,end+.07,6)
 // Three reverse flights, descending on alternate headings.
 const X=-a-.99,W=1.984,L=16.663,N=46,B=-74.37,U=B+L
 for(let run=0;run<3;run++){
   const x=X-run*W,z=run===1?U:B,d=run===1?-1:1,H=hill*(1-run/3)
   const h=hill/(3*N),step=L/N
   for(let i=0;i<N;i++){
     const Y=H-h*(1+i),Z=z+d*(i+.5)*step
     if(Y>.001)box(x,0,Z,W-.008,Y,step+.005,'#b9a993',snow)
     face(x,Y-.006,z+d*i*step-d*.012,W,h+.008,'traverso',.913)
     floorAt(x,Y+.013,Z,W,step+.001,'scalinata',.974,0,[0,0,.294,1])
   }
   const bal=(u,y,b)=>[x+u,y,z+d*b]
   const edge=-W*.5+.05
   ribbon([bal(edge,H,0),bal(edge,H-h*N,L)],[[0,.161,.095,limestone],[.939,.088,.087,iron],[1.021,.022,.089,snow]])
   for(let i=0;i<N;i+=2)beam(...bal(edge,H-i*h-h,i*step),...bal(edge,H-i*h+.968,i*step),.032,iron,5)
   // The flights switch direction with one solid retaining wall between
   // each pair. Give each wall its own courses, battered coping and arched
   // iron vents. Keep the projection clear of the adjoining stair.
   const wall=cityWall(x-W*.5-.019,0,z,3)
   const {surface,block,p,rod,ledge}=wall
   const along=dist=>H-h*dist/step
   const outside=run===2
   const top=j=>p(j*d,along(j))
   for(let i=0;i<N;i++){
     const u=(i+.5)*step*d,high=Math.max(.001,along((i+1)*step))
     surface(u,0,.009,step+.0001,high,'stone',.91+.014*Math.sin(.9*i),
       [i*step/6.2,(H-high)/6.2,(i+1)*step/6.2,H/6.2])
   }
   ribbon([top(0),top(L)],[
     [-.321,.213,.119,'#c9b49b'],[-.105,.116,.126,'#ecdac6'],
     [-.447,.112,.104,shadowTone],[-.596,.139,.108,limestone]
   ])
   for(let i=0;i<5;i++){
     const C=L*(i+.5)/5,u=d*C,high=along(C)-1.55
     const spring=high-1.097,base=outside?Math.max(.559,spring-1.779):spring-1.941
     if(spring<.97||base<0)continue
     const a=.799,depth=.126
     const fill=outside?'#624b3a':'#977864'
     for(const sign of [-1,1]){
       const v=u+sign*(a+.043)
       block(v,base,.101,.138,spring-base,.133,limestone,cream)
       block(v,spring-.087,.096,.326,.116,.229,limestone,snow)
       for(let j=base+.031;j<spring-.171;j+=.345)block(v,j,.159,.172,.043,.033,pierStone)
     }
     porch(wall,u,base,a,spring-base,.898,.163,limestone,12)
     ledge(u,base-.183,2.13,.246,.163,limestone)
     ledge(u,base-.289,1.959,.17,.106,shadowTone)
     surface(u,base,.049,a*2.022,spring-base,'solid',fill)
     surface(u,base,.067,a*1.818,spring-base,'solid',outside||i%2?'#4f3e31':'#e4ac62')
     for(let k=0;k<12;k++){
       const arch=b=>p(u+a*Math.cos(b*Math.PI/12),spring+.91*Math.sin(b*Math.PI/12),.05)
       quad(p(u,spring,.05),arch(k),arch(k+1),null,'solid',i%2?'#c08d54':'#47352c')
       if(k%2)beam(...p(u,spring,.119),...arch(k),.025,iron,4)
     }
     for(let j=-3;j<=3;j++)rod(u+.211*j,base,.124,u+.211*j,spring,.124,.022,iron)
     for(const v of [spring,(spring+base)/2])rod(u-a,v,.117,u+a,v,.117,.026,iron)
     if(i===1||i===3)ironLantern(...p(u+d*1.283,spring+.112,.122),.889,-Math.PI/2)
     if(i===0&&outside)pot(x-W*.5-.869,z+.511,.021,2.066)
   }
   const z0=z-d*1.022
   box(x+W/2,0,z0,W*2,H,2.054,pierStone,snow)
   const turn=cityWall(x+W/2,0,z0-d*1.053,d>0?2:0)
   courtyard(turn,2*W,H,[.941,.909,.879],rng,true,true,0,'canal')
   turn.ledge(0,H-.39,2*W+.137,.247,.236,limestone)
   const cheek=cityWall(x-W*.5-.013,0,z0,3)
   cheek.surface(0,0,.018,2.058,H,'stone',.941,[0,0,.361,H/5.91])
   for(let f of [-1,1]){
     cheek.block(f*.878,.037,.058,.286,H-.048,.129,limestone,snow)
     for(let course=.31;course<H-.204;course+=.454)
       cheek.block(f*.878,course,.121,.323,.046,.047,shadowTone,cream)
   }
   for(let i=0;i<Math.floor(H/3.76);i++){
     const y=H-3.891-i*3.76
     cheek.surface(0,y+.63,.044,1.339,2.365,'festoons',.921)
     cheek.ledge(0,y+.374,1.687,.239,.131,limestone)
   }
   for(let v of [-1,1])pier(x+W/2+v*(W-.16),H,z0-d*.924,.8)
   romanLamp(x-.61,H,z0,1.016)
 }
 // Townhouses have entrances to the lane and decorated rear elevations.
 const vico=[[-43.89,9.688,11.075,'terra'],[-53.724,9.237,10.231,'casa'],[-63.13,9.004,8.722,'terra']]
 for(let s of [-1,1]){
   for(let [j,[z,d,h,k]] of vico.entries()){
     const inside=3.887-.267*j+(s>0?.37:-.34)
     const width=12.959-inside,X=s*(12.959+inside)*.5
     const wash=s<0?[1.084,1.067,1.049]:[1.144,1.105,1.062]
     house(X,z,k,width,h-.721*j+(s>0?.674:0),d,hill,1,wash,s>0?3:1)
     const p=cityWall(s*(inside-.061),hill,z-d*.5,s>0?3:1)
     p.ledge(0,h-1.025,d,.323,.196,sandLight)
     if(j!==1)ironLantern(s*(inside-.238),hill+3.028,z-3.611,.973,-s*Math.PI*.5)
     if(j!==2)romanLamp(s*(inside-1.066),hill,-46.338-j*10.471,1.028)
   }
   romanLamp(s*3.462,hill,-36.765,.896)
   pot(s*4.648,-40.102,hill,1.662)
   pot(s*3.244,-62.321,hill,1.391)
   pot(s*2.673,-68.843,hill,1.848)
 }
 floorAt(0,hill+.018,-57.632,25.89,39.673,'square',1.067,0,[.181,.112,.789,.972])
 floorAt(0,hill+.024,-55.716,4.153,35.467,'scalinata',.893,0,[0,0,.617,33])
 for(let j=0;j<7;j++){
   const x=.55*((j%4)-1.5)*1.302,z=-48.913-j*3.344
   const walk=Passi.path(x,hill+.027,z,3.846,Math.PI*.5,j%2?.815:-.746,1.681+rng()*.196,j+51)
   animate((t,c)=>{
     if(isVisible(x,hill+.953,z,5.391))paintWalker(walk(t),[5,0,1,11,7,2,9][j],c)
   })
 }
 for(let sign of [-1,1]){
   const z=m+sign*2.419,walk=Passi.path(.762,.057,z,14.12,0,sign*.982,1.765,sign*6+542)
   animate((t,c)=>{if(isVisible(0,1,z,15.993))paintWalker(walk(t),sign>0?2:4,c)})
 }
}
