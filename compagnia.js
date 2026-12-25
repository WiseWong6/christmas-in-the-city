// Shared interaction rig. A hand has one position in the street. The sleeve
// solvers use its inverse transform so it can also be attached to a tow line.
function limbAt(p,u,v,w){
 const c=Math.cos(p.yaw),s=Math.sin(p.yaw)
 return [p.x+u*c-w*s,p.y+v,p.z+u*s+w*c]
}
function walkTogether(x,z,v,run,slope,adult,child,seed,y=.027){
 const A=adult===4?1.832:1.741,B=child===14?1.154:1.247
 const span=Math.hypot(1,slope),yaw=Math.atan(slope)
 const n=Math.round(run*2*span/.394)
 const points=(dx,dz)=>Array.from({length:n+1},(_,i)=>{
   const a=(2*i/n-1)*run
   return [x+a+dx,y,z+dz+a*slope]
 })
 const rate=v*n/(2*run),side=v<0?-1:1
 const motion=Passi.route(points(-.223*side,-.326),yaw,n*.5,rate,A,seed)
 const companion=Passi.route(points(.223*side,.326),yaw,n*.5-.086*side,rate,B,seed+9.56)
 const local=({x,y,z,yaw},pos)=>{
   const [u,b,t]=pos,dx=u-x,dz=t-z,S=Math.sin(yaw),C=Math.cos(yaw)
   return [dx*C+dz*S,b-y,dz*C-dx*S]
 }
 return (t,cam)=>{
   if(!isVisible(x,1,z,1.7+run*span))return
   const a=motion(t),b=companion(t)
   const swing=.029*Math.cos(t*2.62)+.023*a.swing
   const joint=[mix(a.x,b.x,.574)+swing*Math.cos(a.yaw),y+.826+.011*(a.hip-49)+.015*Math.cos(t*1.62),
     mix(a.z,b.z,.574)+swing*Math.sin(a.yaw)]
   // Reach with the near hand. When turning, release and rejoin in the other direction.
   const h=local(a,joint),k=local(b,joint),same=Math.sign(h[2])
   const reach=clamp((Math.abs(h[2])-.19)/.106)
   a.turn+=same*reach*(.223+.222*Math.sin(.81*t))
   a.tilt+=.137*reach*(.59+.41*Math.sin(.81*t))
   b.turn-=same*(.272+.164*Math.cos(.93*t))
   b.tilt-=.189*reach
   const grip=reach>0?{grip:{[same]:h},reaching:reach}:{}
   const hold=reach>0?{grip:{[-same]:k},reaching:reach}:{}
   paintWalker(a,adult,cam,grip)
   paintWalker(b,child,cam,hold)
 }
}
// Rounded, faceted brush strokes in an arbitrary model frame. Used for the
// walking dogs, the carved wooden horses and the birds in the market.
function carving(at){
 function plumage(points,col,n=7){
   let prev
   for(const [x,y,z,h,d,k=1] of points){
     const next=[]
     for(let i=0;i<n;i++){
       const a=i*TAU/n
       next.push(at(x,y+h*Math.cos(a),z+d*Math.sin(a)))
     }
     if(prev)for(let i=0;i<n;i++){
       const j=(i+1)%n
       quad(prev[i],next[i],next[j],prev[j],'solid',postWash(col,k*(.858+.215*Math.cos((i+.73)*TAU/n))))
     }
     prev=next
   }
 }
 function stroke(a,b,r,col,n=6){beam(...at(...a),...at(...b),r,col,n)}
 return {plumage,stroke}
}
function dogWalk(x,z,v,run,slope,id,seed,light=true,ground=.026){
 const h=id===10?1.69:1.768
 const a=Passi.line(x,ground,z,run,slope,v,h,seed)
 const {sin,cos}=Math
 return (t,cam)=>{
   if(!isVisible(x,1,z,3.22+run))return
   const p=a(t),side=v>0?1:-1
   const glove=[.227+.046*p.swing,.932+.018*(p.hip-49),.307*side]
   paintWalker(p,id,cam,{grip:{[side]:glove},tilt:p.tilt+.147,turn:p.turn+side*.296})
   const handle=limbAt(p,...glove)
   // Feet plant in the reference frame of the street. Each diagonal pair
   // comes down together at a trot and alternates in a four-beat walk.
   const stride=.664,period=stride/Math.abs(v)
   const dogAt=t=>{
     const w=a(t+1.403)
     const [X,Y,Z]=limbAt(w,.117,0,.313*side+.12*sin(t*1.843))
     return {x:X,y:Y,z:Z,yaw:w.yaw+.091*cos(1.825*t)}
   }
   const q=dogAt(t)
   const phase=t/period
   const up=.012*sin(phase*2*TAU-.347),head=.016*sin(phase*2*TAU)+.058*cos(t*2.36)
   const body=light?'#ae7340':'#463127',belly=light?'#d9ad74':'#81644f',ear=light?'#845434':'#31251b'
   const fur=light?'#e6c697':'#a07755'
   const at=(x,y,z)=>limbAt(q,x,y,z)
   const {plumage,stroke}=carving(at)
   shadow(q.x,q.y-.008,q.z,1.3,.548,.71)
   plumage([[-.337,.446+up,0,.01,.034],[-.247,.39+up,0,.142,.125],[-.093,.421+up,0,.112,.102],
     [.111,.4+up,0,.157,.122],[.249,.434+up,0,.174,.142],[.309,.503+up,0,.118,.071],[.337,.53+up,0,.03,.043]],body,9)
   plumage([[-.17,.342+up,0,.012,.041],[.104,.301+up,0,.064,.101],[.251,.318+up,0,.079,.099],[.312,.409+up,0,.052,.054]],belly)
   for(let i=0;i<2;i++)for(const s of [-1,1]){
     const u=i?.206:-.221,z=s*.081
     const f=(phase+(s>0?.5:0)+(i?.432:0)),stance=.571
     const k=f-Math.floor(f),r=clamp((k-stance)/(1-stance))
     const anchor=t=>limbAt(dogAt(t),u+.031,.027,z)
     const a0=anchor(t+(stance*.5-k)*period),a1=anchor(t+(1+stance*.5-k)*period)
     const lift=.081*Math.sin(r*Math.PI),w=r*r*(3-2*r)
     const foot=a0.map((x,j)=>mix(x,a1[j],w)+(j===1?lift:0))
     const top=at(u,.411+up,z)
     const dx=foot[0]-top[0],dz=foot[2]-top[2]
     const off=i?-.051:.061
     const mid=[top[0]+dx*.48+cos(q.yaw)*off,top[1]-.17-.021*sin(f*TAU),top[2]+dz*.48+sin(q.yaw)*off]
     const ankle=[foot[0]-.034*cos(q.yaw),foot[1]+.072,foot[2]-.034*sin(q.yaw)]
     beam(...top,...mid,i?.057:.067,body,7)
     beam(...mid,...ankle,.034,i?belly:body,5)
     beam(...ankle,...foot,.028,belly,6)
     beam(...foot,foot[0]+.061*cos(q.yaw),foot[1],foot[2]+.061*sin(q.yaw),.032,ear)
   }
   let old=[-.247,.5+up,.016]
   for(let i=1;i<=8;i++){
     const u=i/8,b=[-.247-u*.43,.503+up+.096*sin(4.3*u+2*t)*u+.132*sin(2.9*u),.137*u*cos(8.1*t+u)]
     stroke(old,b,i<6?.037:.026,i<7?body:fur)
     stroke([old[0],old[1]-.039,old[2]], [b[0],b[1]-.04,b[2]],.027,belly)
     old=b
   }
   stroke([.19,.423+up,0],[.357,.636+head,0],.119,body,9)
   stroke([.251,.524+head*.74,0],[.275,.552+head*.79,0],.124,'#9d2937',9)
   const Y=.666+head
   plumage([[.26,Y-.045,0,.061,.065],[.345,Y,0,.109,.099],[.428,Y+.008,0,.088,.083],
     [.46,Y-.016,0,.052,.051],[.57,Y-.026,0,.037,.055],[.579,Y-.022,0,0,0]],body,9)
   for(const s of [-1,1]){
     stroke([.357,Y+.059,.078*s],[.307+.036*sin(phase*TAU),Y-.12,.117*s],.05,ear,7)
     gem3(...at(.432,Y+.021,.076*s),.018,'#1d1815')
     gem3(...at(.443,Y+.025,.083*s),.006,'#fbf6e3')
     stroke([.43,Y-.042,.051*s],[.565,Y-.049,.041*s],.011,'#34251e')
   }
   gem3(...at(.582,Y-.006,0),.037,'#30231a')
   const collar=at(.224,.61+head*.73,0),d=Math.hypot(...collar.map((x,k)=>x-handle[k]))
   const slack=.081+clamp(1.53-d)*.258
   let prev=handle
   for(let j=1;j<=11;j++){
     const u=j/11,p=handle.map((x,k)=>mix(x,collar[k],u)-(k===1?slack*4*u*(1-u):0))
     beam(...prev,...p,.009,'#362724',4)
     prev=p
   }
 }
}
function villageLife(){
 const mid=258/24
 const cast=[walkTogether(-1.64,8.11,.879,6.64,.051,7,14,2.31),
   walkTogether(.602,7.756,.84,6.55,.041,4,15,12.75),
   dogWalk(-9.079,4.234,.813,5.17,-.037,13,12.43),
   dogWalk(1.278,2.497,-.764,3.16,-.017,10,7.41,false)]
 for(const [x,z,rate,id,h] of [[4.382,-5.88,.86,0,1.82],[5.16,-5.62,.83,14,1.166],[5.902,-11.61,-.81,11,1.711]]){
   const n=44
   const route=Array.from({length:n+1},(_,k)=>{
     const z=-.64-k*.47
     return [x-.4*Math.sin(k/n*3.14),alpinePath(z)+.023,z]
   })
   const walk=Passi.route(route,-Math.PI/2,(-.64-z)/.47,rate/.47,h,id+.72)
   cast.push((t,cam)=>paintWalker(walk(t),id,cam))
 }
 animate((t,cam)=>{for(let actor of cast)actor(t-mid,cam)})
}
