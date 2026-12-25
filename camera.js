const cuts=Score.cuts;
const names=['大教堂广场','水巷石桥','雪山村镇','拱廊商街','老城石宫','阶梯广场','圣诞夜市','玻璃长廊'];
// The lens stays level. Optical shift preserves the vertical lines of the façades.
// Local camera X, elevation, dolly distance, height at target plane, horizon from top, optional horizontal shift (clip coordinates)
const lenses=[
 [[0,13.43,132,131,.628],[0,10.67,121,105,.638]],
 [[-2.48,8.55,53,49,.579],[1.21,8.13,51,43.9,.487]],
 [[0,11.55,56,49,.619],[0,12.19,70,63,.568]],
 [[0,9.53,45,45.31,.626],[0,8.946,40,34.64,.639]],
 [[.21,9.001,49,45.336,.667],[.139,8.511,44,39.108,.674]],
 [[8.019,9.106,60,49.032,.687,-.361],[7.901,9.487,62,49.676,.569,-.368]],
 [[0,16.19,143,132.86,.5355],[0,20.174,159.8,156.93,.5142]]
];
const ease=q=>(q=clamp(q),q*q*(3-2*q))
const lerpShot=(a,b,u)=>a.map((v,i)=>mix(v,b[i],u))
function lookAtSite(shot,[a,y,c,x,Y,z,fov],night=0){
 const [X,Z]=sites[shot]
 return {shot,x:X+a,y,z:Z+c,yaw:Math.atan2(x-a,c-z),pitch:Math.atan2(Y-y,Math.hypot(x-a,c-z)),horizon:.5,fov,night}
}
function take(frame){
 const f=clamp(frame,0,Score.end-1),cue=Score.section(f)
 const {site:shot,start,out}=Score.shots[cue]
 const t=(f-start)/(out-start-1),u=t*.77+.23*ease(t),[X,Z]=sites[shot]
 let cam,sceneTime=f/24
 if(cue<=6){
   const [a,b]=lenses[shot],[x,y,z,span,h,shift=0]=lerpShot(a,b,u)
   cam={x:X+x,y,z:Z+z,shift,fov:360/Math.PI*Math.atan(span/(2*z)),horizon:1-h,shot,night:shot===6?1:0}
 }else if(cue===7){
   // The first 26 source frames end before the built-in dissolve.
   sceneTime=2.35+(f-813)/24
   cam={...galleryLens(sceneTime),z:Z+mix(38.094,36.181,u),fov:mix(69.93,69.362,u),horizon:mix(.272,.291,u)}
 }else if(cue===8){
   sceneTime=3.433+(f-839)/24
   const v=.57*t+.43*ease(t)
   cam={shot,x:X-.27+.332*v,y:mix(3.34,4.848,v),z:Z+mix(19.871,15.461,u),fov:mix(75.64,81.082,t),
     yaw:.0143-.023*v,pitch:mix(.228,.636,v),horizon:.437+.042*t,night:.278+.281*u}
 }else if(cue===9){
   const a=mix(-.722,.422,.53*t+.47*ease(t)),d=mix(61.7,38.174,.29*t+.71*ease(t))
   sceneTime=21.831+(f-start)/24
   cam=lookAtSite(shot,[Math.sin(a)*d,mix(54.9,12.429,ease(.061+.949*t)),Math.cos(a)*d-8.66,
     mix(-2.97,1.76,u),mix(16.12,14.166,u),-12.87,mix(56.961,52.371,u)])
   cam.structure=-3.41+48.19*ease((f-893)/58)
   cam.pencil=1-ease((f-932)/18)
   cam.wash=.82*clamp((f-937)/65)+.18*ease((f-937)/65)
 }else if(cue===10){
   const v=t-.5
   sceneTime=15.227+(f-(start+out)*.5)/24
   cam=lookAtSite(shot,[-6.06+2.08*v,1.334+.51*u,20.696-.51*u,-5.032+2.125*v,1.496+.426*u,13.955,48.892+2.74*u])
 }else if(cue===11){
   sceneTime=12.883+(f-start)/24
   const boat=barca(sceneTime,0)
   cam=lookAtSite(shot,[boat.x+mix(3.812,-2.267,u),mix(1.683,3.028,u),mix(33.661,32.183,u),
      boat.x-.317,mix(3.781,4.69,u),16.75,65.981+.821*u],.071)
 }else if(cue===12){
   sceneTime=12.864+(f-start)/24
   const dx=.906*(sceneTime-14.476)
   cam=lookAtSite(shot,[dx-2.168,1.22+.638*u,18.456-.51*t,dx-1.571,1.793+1.053*ease(t),10.36,60.055+4.695*u])
 }else if(cue===13){
   const a=mix(-.741,.669,.65*t+.35*ease(t)),r=52.178+29.693*ease(u)
   sceneTime=6.317+(f-start)/24
   cam=lookAtSite(shot,[r*Math.sin(a),mix(34.52,69.315,u),r*Math.cos(a)-10.125,0,mix(39.777,24.446,u),-13.1,mix(57.202,58.881,u)],ease((f-1236)/116)*.908)
 }else{
   // Continue the same orbit from the shaft of the last pinnacle, with a
   // smooth reversal as the bell tower falls back into the lights below.
   const v=(f-start+1)/(out-start)
   const r=clamp(v*1.165),step=.076*v+.924*ease(r)
   const a=.669+1.002*v*(1-v)**3-.891*ease(.987*v)
   const d=81.871*Math.pow(3.69,step),y=69.315*Math.pow(3.821,step)
   const target=-13.1+83.94*step
   sceneTime=6.317+(f-1224)/24
   const night=.908*ease((f-1236)/116)+.092*ease((f-1326)/39)
   cam=lookAtSite(shot,[d*Math.sin(a),y,target+d*Math.cos(a)+2.975*(1-step),0,mix(24.446,9.156,step),target,mix(58.881,60.793,step)],night)
 }
 const fade=ease(Math.min(f/6,(Score.end-1-f)/17))
 return {...cam,fade,cue,sceneTime}
}
function showFrame(frame){
 const cam=take(frame);render(cam,cam.sceneTime,cam.night,cam.fade)
}

// Three independent perspectives at each location. Values are relative to the landmark.
const perspectives=[
 [[-6.32,2.477,44.15,2.54,16.96,-1.34,65],[58.313,36.44,-81.528,3.3,30.94,-19.1,59],[-52.249,62.2,69.4,-.453,25.89,-16.88,61]],
 [[-21,2.3,19,2,5,0,58],[.18,2.41,-18.26,0,3.12,5,62],[29,26,26,-1,1,5,59]],
 [[4.5,1.7,14,-2,4,-1,56],[4.816,4.055,-23.62,4.91,1.31,-2.03,64],[34,29,24,0,9,-9,58]],
 [[-12,1.8,8,1,4,0,62],[20,26,-27,0,12,-6,63],[21,21,26,-3,9,-2,57]],
 [[9,1.7,8,-4,6,0,64],[-22.271,2.178,-16.101,-7.4,7.43,-19.61,63],[-24,17,29,3,10,-4,58]],
 [[-8.4,1.82,9,4,10.8,-8,64],[2.3,20.17,-26.95,0,9.5,-3,64],[27,43,27,0,14,-13,61]],
 [[-6,1.8,86,1,3,76,60],[2,4,37,0,5,72,61],[-12,30,111,5,6,55,60]],
 [[-3.28,1.853,18.64,1.027,5.994,-.771,61],[11.42,2.77,1.168,-3.79,5.673,-.259,68],[28.83,38.966,29.67,-.369,12.697,-2.85,59]]
];
function angleCamera(i,view){
 const [a,y,c,b,Y,d,fov]=perspectives[i][view],[X,Z]=sites[i];
 return {x:X+a,y,z:Z+c,yaw:Math.atan2(b-a,c-d),pitch:Math.atan2(Y-y,Math.hypot(b-a,c-d)),fov,horizon:.5}
}

// Closed camera path through the city. Spline the eye and its
// attention point independently, so the world stays level through turns.
const airRoute=[
 // x, elevation, z, subject x, subject elevation, subject z, vertical fov
 [24,79,33,0,23,-61,57],
 [-61,75,-12,-111,12,-92,54],
 [-135,57,-12,-118,8,-89,51],
 [-151,43,63,-110,5,44,59],
 [-91,68,128,-87,1,54,57],
 [-27,60,207,0,12,139,53],
 [55,53,204,63,13,139,51],
 [147,59,187,131,14,126,55],
 [178,78,93,139,15,77,61],
 [126,69,6,105,18,-49,56]
];
const flightDuration=68;
function flyover(t){
 const length=airRoute.length,key=(t%flightDuration)*length/flightDuration,i=Math.floor(key),u=key-i;
 const pt=n=>airRoute[(i+n+length)%length];
 const [a,b,c,d]=[-1,0,1,2].map(pt);
 const [x,y,z,X,Y,Z,fov]=b.map((v,j)=>{
   const p=a[j],q=c[j],r=d[j];
   return v+.5*u*(q-p+u*(2*p-5*v+4*q-r+u*(3*(v-q)+r-p)))
 });
 return {x,y,z,yaw:Math.atan2(X-x,z-Z),pitch:Math.atan2(Y-y,Math.hypot(X-x,Z-z)),fov,horizon:.5}
}
