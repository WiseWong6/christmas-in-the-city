// Portable Christmas huts. The counter is open to the inside, with a
// vendor's door in the back and a separate hinged canopy over the goods.
function chaletPaint(){
 texture('hutTimber',512,512,(c,w,h)=>{
   const {fill,line,dot}=brushes(c,w,h,w,h),r=randomStream(9821)
   fill(0,0,w,h,'#593525')
   for(let j=0;j<10;j++){
     const b=j*h/10
     fill(0,b+1,w,47,['#875238','#884d35','#7e452c','#89533b','#935c3c'][j%5])
     fill(0,b+4,w,3,'#efbf804e')
     for(let i=0;i<209;i++){
       const x=r()*w,y=b+46*r()+3
       line(i%3?'#40271740':'#edbc853d',r()*2,x,y,x+r()*123,y+.7-r()*2)
     }
     for(let x of [19,w-19]){dot(x,b+24,2.6,'#3f2818');dot(x+1,b+23,1.1,'#ecbb81')}
   }
 },true)
 texture('hutsnow',640,448,(c,w,h)=>{
   const {fill,line,dot}=brushes(c,w,h,w,h),r=randomStream(433)
   fill(0,0,w,h,'#eae9e2')
   for(let i=0;i<850;i++){
     const x=r()*w,y=r()*h
     dot(x,y,3+r()**2*47,i%4?'#fffef61e':'#6764610b')
   }
   for(let i=0;i<3900;i++){
     const x=r()*w,y=r()*h
     line(i%4?'#fffef860':'#79746b1c',.3+r()*3,x,y,x+r()*17,y+2.2-r()*7)
   }
   fill(0,h-7,w,7,'#dfded9')
 })
}
function marketCabin(s,x,z,turn,k,W=4.35,H=3.05){
 const random=randomStream(k*11+2081+130*s)
 const a=W*.5,d=1.976,over=.362,top=H+.743
 const side=s===1?3:1
 const C=cityWall(x,0,z,side)
 const {p,block,rod,surface}=C
 const roof='#653b26',timber='#865038',nut='#4f2b1c',amber='#ae724a',pine='#32402b'
 const blue='#ebedf1',ribbon=k%3?'#943333':'#47614d'
 const {sin,cos}=Math
 const saved=plotTransform
 const rotated=([u,b,v])=>[x+cos(turn)*(u-x)+sin(turn)*(v-z),b,z+cos(turn)*(v-z)-sin(turn)*(u-x)]
 const P=(u,y,t)=>rotated(p(u,y,t))
 plotTransform=rotated
 shadow(x,.011,z,6.946,7.47,.96)
 block(0,0,0,W+.214,.195,2*d+.127,'#42281e',amber)
 block(0,.193,0,W+.074,.078,2*d+.067,timber,'#a9734a')
 // Three enclosed sides. A sales hatch on the fourth gives the counter
 // actual depth from either a high angle or the pavement.
 for(let sign of [-1,1]){
   const u=sign*a
   const sidewall=cityWall(x,0,z+u*s,sign*s>0?0:2)
   const b=sign===s?1:.849
   sidewall.surface(0,.252,0,d*2,H-.252,'hutTimber',b,[0,0,1.61,1.427])
   sidewall.surface(0,.256,-.083,d*2,H-.261,'hutTimber',.811,[0,0,1,1.54])
   for(let t of [-d,d])block(u,.165,t,.167,H-.035,.172,nut,amber)
   for(let t of [-.996,.996])block(u,.255,t,.117,H-.285,.142,roof)
   for(let y of [.349,.545,1.795,2.89])block(u,y,0,.182,.081,2*d+.151,timber,amber)
   quad(p(u,H-.118,-d),p(u,H-.118,d),p(u,top-.041,0),null,'solid',timber)
   for(let q of [-1,1])rod(u,H-.097,q*d,u,top-.051,0,.074,roof,5)
   // A small leaded window, warming the short end of the wooden hut.
   const win=sidewall
   win.block(0,1.19,.091,1.496,1.352,.088,'#54301e')
   win.surface(0,1.289,.139,1.291,1.173,'market',.969,[.152,.142,.534,.573])
   win.block(0,1.106,.179,1.661,.127,.254,timber,amber)
   win.block(0,2.499,.187,1.661,.1,.304,nut,snow)
   for(let m=-1;m<=1;m++)win.block(m*.68,1.196,.153,.064,1.338,.092,timber)
   for(let y of [1.213,1.832,2.422])win.block(0,y,.16,1.359,.059,.077,amber)
   for(let m of [-1,1]){
     win.block(m*1.031,1.181,.124,.482,1.354,.066,ribbon)
     for(let y of [1.392,2.296])win.block(m*1.031,y,.169,.482,.104,.049,roof)
   }
   festoon(win.p(-.836,1.218,.327),win.p(.836,1.218,.327),.203,1.014,s*sign<0?Math.PI:0)
 }
 surface(0,.228,-d,W,H-.197,'hutTimber',.829,[0,0,1.226,1.519])
 surface(0,.228,-d+.085,W,H-.178,'market',1.016)
 block(-.648,.212,-d-.073,1.004,2.128,.107,nut,amber)
 surface(-.648,.237,-d-.136,.875,2.024,'hutTimber',.912,[0,0,.42,1.083])
 for(let j=0;j<5;j++)block(-.648+.174*(j-2),.242,-d-.157,.023,1.971,.036,roof)
 block(-.648,2.309,-d-.177,1.25,.123,.483,timber,snow)
 gem3(...p(-.322,1.194,-d-.212),.056,'#dda651')
 for(let q of [-1,1])rod(q*(a-.128),.364,-d-.096,q*(a-1.247),2.793,-d-.096,.069,nut,5)
 for(let t of [-d,d])block(0,H-.147,t,W+.161,.211,.209,nut,amber)
 block(0,.23,d,W,.792,.156,timber,amber)
 surface(0,.224,d+.086,W-.088,.795,'hutTimber',1.009,[0,0,1.518,.434])
 for(let j=0;j<9;j++)block((j-4)*W*.116,.269,d+.116,.043,.692,.086,nut)
 for(let b of [.232,.91])block(0,b,d+.17,W+.03,.082,.152,roof,amber)
 block(0,.967,d-.009,W+.185,.106,.862,nut,'#bd7a41')
 block(0,1.024,d+.461,W+.205,.081,.079,amber,'#ebbb81')
 // Short projecting counter flap, hinged under the eave.
 const flap=(u,t)=>p(u,H-.095-t*.69,d+.046+t*1.203)
 for(let j=0;j<12;j++){
   const u=W*(j/12-.5),v=u+W/12
   quad(flap(u,0),flap(v,0),flap(v,1),flap(u,1),'hutTimber',j%2?1.042:1.17,0,[j/12,0,(j+1)/12,.73])
   rod(u,H-.084,d+.052,u,H-.779,d+1.26,.019,roof)
 }
 for(let u of [-a,a]){
   rod(u,H-1.234,d+.027,u,H-.759,d+1.151,.043,nut,6)
   rod(u,H-.081,d+.062,u,H-.766,d+1.243,.048,roof,6)
 }
 block(0,H-.808,d+1.246,W+.17,.119,.126,nut,amber)
 // Snow blanket with little rolls along the two eaves.
 for(let sign of [-1,1]){
   const e=d+over
   const point=(u,t,extra=0)=>p(u,top-t*(top-H+.035)+extra,sign*e*t)
   for(let j=0;j<19;j++){
      const u=(W+.632)*(j/19-.5),v=u+(W+.632)/19
      const snowLip=x=>.089+.038*cos(2.57*x+k)+.021*sin(x*12.97+s)
      const u0=snowLip(u),v0=snowLip(v)
      const uv=[j/19,0,(j+1)/19,1]
      quad(point(u,0,.13),point(v,0,.13),point(v,1,v0),point(u,1,u0),'hutsnow',1.126,0,uv)
      quad(point(u,1,u0),point(v,1,v0),point(v,1,-.023),point(u,1,-.023),'solid',blue)
      quad(point(u,0,-.051),point(v,0,-.051),point(v,1,-.062),point(u,1,-.062),'hutTimber',.793,0,uv)
      if(random()<.41)gem3(...point(u,1,.023),.087+.054*random(),snow)
      if(j%2===0){
         const a=point(u,.317,-.175)
         gem3(...a,.08,'#fff1af',3)
      }
   }
   for(const u of [-a-.317,a+.317]){
     quad(point(u,0,.133),point(u,1,.108),point(u,1,-.046),point(u,0,-.061),'solid',blue)
     rod(u,H-.122,sign*e,u,top-.059,0,.123,roof,5)
     rod(u,H-.175,sign*(e+.048),u,top-.113,0,.049,amber,5)
     for(let j=0;j<7;j++){
       const p=point(u,(j+.5)/7,-.175)
       gem3(...p,.124,pine)
       gem3(p[0],p[1]-.03,p[2]+.085*s*Math.sign(u),.071,j%3?'#fff0ad':'#a4322a',j%3?3:0)
     }
   }
   block(0,H-.161,sign*e,W+.719,.137,.134,roof,amber)
   festoon(p(-a-.342,H-.074,sign*(e+.044)),p(a+.342,H-.074,sign*(e+.044)),.094,1.102,-s*sign*Math.PI/2)
 }


 // Marzipan, mulled wine, wrapped boxes and painted wooden trees.
 const kind=(k+(s>0?1:0))%4,handles=[]
 const gift=(u,v,t,j,size)=>{
   const [X,Y,Z]=p(u,v,t)
   const q=size*(.867+.294*random()),i=(j+kind)%5
   const paint=['#a7362f','#db9745','#806346','#5c6848','#b87853'][i]
   if(kind===0){
     drum(X,Y,Z,q*.512,q*.214,q*.534,'#7b411f',7)
     drum(X,Y+q*.216,Z,q*.471,q*.133,q*.529,'#e6aa65',7)
     drum(X,Y+q*.344,Z,q*.498,q*.33,q*.34,'#c4803f',7)
     drum(X,Y+q*.675,Z,q*.357,q*.211,q*.146,'#ffe3b4',7)
     gem3(X,Y+q*.922,Z,q*.134,'#bb3431')
   }else if(kind===1){
     const h=q*1.49,w=q*.317
     drum(X,Y,Z,w,h*.582,w,['#4c4e36','#833b2e','#74583b'][j%3],6)
     drum(X,Y+h*.578,Z,w,h*.156,w*.44,paint,6)
     drum(X,Y+h*.732,Z,w*.436,h*.183,w*.427,'#6c5037',6)
     drum(X,Y+h*.916,Z,w*.46,h*.084,w*.452,'#fae497',6)
     drum(X,Y+h*.177,Z,w*1.024,h*.273,w*1.007,'#eacc8c',6)
   }else if(kind===2){
     block(u,v,t,q,q*.938,q,paint,'#cc9355')
     block(u,v,t,q*.18,q*.952,q+.016,'#f0c16f')
     block(u,v,t,q+.017,q*.952,q*.131,'#eac178')
     gem3(X,Y+q*.993,Z,q*.134,'#edd38b')
   }else{
     drum(X,Y,Z,q*.249,q*.36,q*.26,'#723b21',7)
     for(let i=0;i<3;i++){
       const r=q*(.516-i*.099)
       drum(X,Y+q*(.27+i*.353),Z,r,q*.599,.012,i%2?'#587048':'#3a4a2d',7)
     }
     gem3(X,Y+q*1.597,Z,q*.155,'#ffe191',3)
   }
 }
 for(let j=0;j<12;j++)gift((j-5.5)*(W-.398)/12,1.082,d+.148,j,.217+random()*.108)
 for(let side of [-1,1]){
   block(side*(a-.213),1.389,.714,.313,.054,1.561,roof,amber)
   for(let i=0;i<4;i++)gift(side*(a-.213),1.446,.22+.317*i,i+3,.226)
 }
 for(let j=-2;j<=2;j++){
   const u=j*W/5.476
   const b=H-.564-.114*(j%2)
   rod(u,H-.089,d-.106,u,b,d-.106,.013,umber)
   drum(...p(u,b-.051,d-.106),.109,.079,.059,amber,6)
   drum(...p(u,b-.197,d-.106),.062,.173,.118,'#ffecae',8)
   handles.push(P(u,b-.096,d-.106))
 }
 for(let u of [-a-.053,a+.053])silkBow(...p(u,H-.209,d+.224),.289,-s*Math.PI/2)
 plotTransform=saved
 const [X,h,Z]=P(.694*Math.sin(1.25*k),.276,.847)
 const merchant=Passi.wait(X,h,Z,s>0?Math.PI-turn:-turn,1.772+random()*.084,k*63+s)
 const [cx,cy,cz]=P(.862*s*Math.cos(k*1.67),.025,d+1.152)
 const customer=Passi.wait(cx,cy,cz,s>0?-turn:Math.PI-turn,1.784+random()*.134,k*72+s)
 const check=(cam,t,p,id,vendor)=>{
   const state=p(t)
   if(!isVisible(state.x,state.y+.918,state.z,1.643))return
   const reach=.5+.5*Math.sin(.84*t+k)
   const hand=[.416+.082*reach,1.109+.173*reach,.185]
   paintWalker(state,id,cam,{turn:state.turn*.817+s*.093,bend:.124,tilt:.236-.151*reach,grip:{1:hand}})
 }
 animate((t,cam)=>{
   if(!isVisible(x,1.676,z,5.344))return
   check(cam,t,merchant,((s+3)*2+k*3)%14,true)
   if(k!==0||s<0)check(cam,t,customer,((s+3)*3+k*5)%14,false)
   for(const [a,b,c] of handles){
     const yaw=Math.atan2(cam.x-origin[0]-a,cam.z-origin[2]-c)
     face(a,b-1.236,c,2.566,2.566,'lampHaze',[1.117,1.066,-.87],5,yaw)
   }
 })
}
function boothLine(s){
 const Z=[50.311,59.456,68.672,77.865,86.273,94.36,108.711]
 return Z.map((base,i)=>{
   const z=base+s*.294*Math.cos(1.894*i)
   const x=s*((i===6?12.362:11.688)+.403*Math.cos(i*1.056)+.347*Math.sin(i*2.724+s))
   return {x,z,i,angle:s*(.153+.094*Math.cos(i*.883))}
 })
}
function ChristmasMarket(s){
 for(let {x,z,i,angle} of boothLine(s)){
   marketCabin(s,x,z,angle,i,4.547+.297*Math.sin(i+s),3.186+.071*Math.sin(i*1.873))
 }
 for(const z of [48.351,81.788,97.532]){
   const x=10.416*s
   drum(x,.031,z,.294,.879,.293,'#302b29',12)
   for(let i=0;i<12;i++){
     const X=x+.282*Math.sin(TAU*i/12),Z=z+.282*Math.cos(TAU*i/12)
     beam(X,.088,Z,X,.878,Z,.022,'#67615b',5)
   }
   for(let y of [.089,.737,.891])drum(x,y,z,.341,.041,.343,'#352b26',12)
   drum(x,.912,z,.303,.047,.347,snow,12)
   drum(x,.963,z,.226,.012,.219,'#46362e',12)
 }
}

// Blocking is measured from the moment the bell tower first enters the cut.
// Paths are oblique to the lens so couples stay abreast, including the
// father and daughter whose inside mittens share a single contact point.
function marketWalkers(){
 const actors=[],H=[1.91,1.738,1.763,1.877,1.886,1.749,1.842,1.885,1.701,1.787,1.793,1.742,1.901,1.728,1.192,1.257]
 function party(x,z,dx,dz,ids,join=-1,run=4.984){
   const span=Math.hypot(dx,dz),A=Math.atan2(dz,dx),U=dx/span,V=dz/span
   const distance=span*4.33,X=x+distance*U,Z=z+distance*V,n=Math.round(2*run/.441)
   const step=2*run/n,rate=span/step
   const travellers=ids.map((id,i)=>{
     const off=i-(ids.length-1)*.5
     const a=off*.745,b=Math.sin(i*4.72+x)*.227
     const p=Array.from({length:n+1},(_,j)=>{
       const q=(j-n/2)*step+b
       return [X+U*q-V*a,.033,Z+V*q+U*a]
     })
     const path=Passi.route(p,A,n*.5+.11*i,rate,H[id],35.91+x+1.479*i)
     return {path,id}
   })
   actors.push((t,c)=>{
     if(!isVisible(X,.93,Z,run+2.747))return
     const q=travellers.map(k=>k.path(t))
     const look=Math.sin(.743*t+x)+.32*Math.cos(1.38*t+z)
     const grip=[]
     if(join>=0){
       const a=q[join],b=q[join+1],s=Math.sign(Math.cos(a.yaw-A))
       const scale=clamp((Math.abs(Math.cos(a.yaw-A))-.113)*2.976)
       const point=[mix(a.x,b.x,a.h>b.h?.586:.414)+.049*U*Math.sin(t*2.3),
           .876+.012*Math.sin(t*1.3),mix(a.z,b.z,a.h>b.h?.586:.414)+.049*V*Math.sin(t*2.3)]
       for(let i of [join,join+1]){
         const p=q[i],C=Math.cos(p.yaw),S=Math.sin(p.yaw)
         const dx=point[0]-p.x,dz=point[2]-p.z
         grip[i]={grip:{[i===join?s:-s]:[dx*C+dz*S,point[1]-p.y,dz*C-dx*S]},reaching:scale}
         p.tilt+=scale*(p.h<1.5?-.244:.215)*(.73+.27*look)
       }
     }
     for(let [i,p] of q.entries()){
       p.turn+=Math.cos(p.yaw-A)*(i===0?.173:-.173)*(.68+.49*look)
       paintWalker(p,ids[i],c,grip[i])
     }
   })
 }
 party(-6.257,102.78,.492,-.626,[7,1])
 party(6.671,103.264,-.355,.742,[2,3])
 party(-2.299,97.54,.166,.754,[0,11,14],1)
 party(3.574,100.22,-.418,-.718,[8,15],0)
 party(-6.014,94.815,-.235,-.743,[6,1])
 party(6.45,93.71,.074,-.668,[4,15,13],0)
 party(2.873,90.824,-.708,-.493,[5,7])
 party(-4.692,86.019,.216,.698,[11,4])
 party(5.593,81.637,-.411,.688,[3,9])
 party(-5.743,73.07,-.036,.718,[10,8,15],1)
 party(6.23,70.451,-.02,.721,[0,12])
 party(-3.551,60.19,.087,.87,[6,13])
 party(-4.368,49.61,.194,-.781,[9,1,4])
 party(5.82,46.119,.227,-.763,[2,12])
 party(-6.526,111.347,-.13,.691,[0,14],0)
 party(5.659,111.651,.129,.721,[10,9])
 party(-1.237,119.146,.493,-.61,[8,3])
 party(3.445,118.115,.283,.706,[15,4],0)
 for(let s of [-1,1]){
   party(15.147*s,59.419,.043*s,.791,[7,2])
   party(14.739*s,87.291,.119*s,-.82,[12])
   party(13.743*s,48.188,-.037*s,.867,[11,9])
 }
 animate((t,cam)=>{for(let A of actors)A(t-29.535,cam)})
}

// Short perpendicular streets run between the bell tower and the two
// palaces. The shop fronts look into those streets, not towards the lens.
function vicoloDellaFiera(){
 for(let s of [-1,1]){
   house(26.671*s,1.634,s<0?'arcade':'roma',11.46,s>0?23.68:21.971,10.168,0,1,[.978,.962,.94],s<0?1:3)
   house(27.022*s,16.927,s>0?'canal':'casa',9.583,s>0?18.94:18.163,9.668,0,1,[.922,.866,.836],s<0?1:3)
   lamp(s*21.426,9.731,5.731)
   pot(s*21.46,16.087,.028,2.864)
   pot(s*19.87,-1.682,.017,2.74)
   const W=cityWall(s*17.644,0,61,s<0?1:3)
   W.ledge(0,26.522,78.141,.651,.422,'#a78361')
   W.ledge(0,26.947,78.686,.836,.237,'#664d3a')
   W.ledge(0,27.226,78.442,.767,.159,'#d6be99')
   for(let i=0;i<126;i++)W.block((i-62.5)*.6153,26.014,.296,.231,.513,.459,'#94775d',cream)
   for(let j=0;j<14;j++){
     const u=(j-6.5)*78/14
     if(j%2===0)roofWindow(cityWall(18.879*s,27.262,61,s<0?1:3),u,1.299,-.873,1.933,1.341,2.269,true)
     for(const h of [7.61,14.42,21.184]){
      const b=h+4.762,L=2.766
      W.ledge(u,h,2.926,.326,.143,cream)
      if(h>21){
        W.ledge(u,b,L+.063,.464,.215,'#b7966b')
        W.ledge(u,b+.218,L+.25,.517,.11,cream)
      }else{
        for(let m of [-1,1]){
          const U=u+m*L*.539
          W.rod(U,b,.144,u,b+.928,.144,.151,'#684933',5)
          W.rod(U,b+.128,.204,u,b+1.054,.204,.118,snow,5)
          W.block(U,h+.035,.088,.124,4.817,.123,'#b99a75',cream)
        }
        W.ledge(u,b-.129,L*1.113,.385,.191,'#cfaf83')
      }
     }
   }
   for(let j=0;j<5;j++){
     const z=56.21+j*10.286,x=s*16.592
     const id=(j*3+2*s+4)%14
     const at=Passi.wait(x,.027,z,s>0?-.034:Math.PI,1.774+.111*(j%2),4*id+7)
     animate((t,c)=>paintWalker(at(t),id,c))
   }
 }
}
