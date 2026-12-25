// Passi. Distances in metres, local +X points down the road, Y is up.
// Sample the same contacts in any order, including scrubbing backwards.
const Passi=(()=>{
  const {PI,sin,cos,hypot,floor,abs,max,min}=Math
  const clamp=x=>max(0,min(1,x)),lerp=(a,b,k)=>a+(b-a)*k
  const smooth=t=>{t=clamp(t);return t*t*(3-2*t)}
  const mod=(n,d)=>n-d*floor(n/d)
  const wrap=r=>mod(r+PI,2*PI)-PI
  const registry=[]
  // Periodic motion on the spot. The soles stay still when the head turns.
  function wait(x,y,z,yaw,h,seed=0){
    const u=seed%31
    return t=>{
      const s=t*.91+u*3.5, inhale=sin(s*1.88)
      return {x,y,z,yaw,h,phase:0,drive:0,time:t,
        sway:1.34*sin(s*.64),hip:49.4+.12*inhale,
        turn:.24*sin(s*.54)+.098*sin(s*1.61),tilt:.067+.027*inhale,
        bend:.022+.024*cos(s*.9),twist:.047*sin(s),swing:0,
        soles:{'-1':[-h*.017,0,-h*.056,0,-.104],1:[h*.056,0,h*.056,0,.127]}}
    }
  }
  // Contact locations are authored in the ground's coordinate system.
  // Each return consists of several alternating steps around the same centre.
  function route(points,yaw,at,rate,h,seed=0,stair=false,loop=false){
    const end=points.length-1,turns=6,half=end+turns,n=loop?points.length:2*half
    const sign=sin(2.82*seed+.9)>0?1:-1
    const width=h*(stair?.044:.038+.004*sin(seed)),L=.0732*h
    const knots=[]
    for(let index=0;index<n;index++){
      const back=!loop&&index>=half,k=loop?index:index%half,i=min(end,k)
      const [x,y,z]=points[back?end-i:i]
      const angle=loop?points[i][3]:yaw+PI*((back?1:0)+smooth((k-end)/turns))
      const side=(index%2?-1:1)*sign
      const lift=loop?0:max(0,(k-end)/turns)
      const spread=width*(1+.43*sin(PI*lift)**2)
      knots.push({x,y,z,angle,side,
        X:x-sin(angle)*spread*side,Z:z+cos(angle)*spread*side,
        toe:angle+(.062+.027*cos(seed))*side})
    }
    const get=k=>knots[mod(k,n)]
    const offset=rate>0?at:half+end-at
    const modulation=2*PI*Math.round(n*1.64/(2*PI))/n
    // Each shoe may rock about its toe or its heel, never about its centre
    // while bearing weight. The same pivot is used to draw the outsole.
    function rock(x,y,z,angle,pitch,ground){
      const d=(pitch<0?L:-L)*(1-cos(pitch)),b=abs(sin(pitch))*L
      return {x:x+d*cos(angle),z:z+d*sin(angle),y:y+b,angle,pitch,ground}
    }
    function sample(t){
      const real=offset+t*abs(rate)
      const clock=real+.021*(sin(real*modulation+seed)-sin(offset*modulation+seed))
      const i=floor(clock),p=clock-i
      const a=get(i-1),b=get(i),c=get(i+1),prev=get(i-2),next=get(i+2)
      const extent=(a,b)=>hypot(a.x-b.x,a.z-b.z)
      const stride=(extent(a,b)+extent(b,c))*.5/h
      const pace=clamp(stride/.308)
      const elevation=(c.y-a.y)/h
      const slope=min(1,abs(elevation)*5.6)
      // Quadratic uniform spline through weight-transfer midpoints.
      const wa=.5*(1-p)**2,wc=.5*p*p,wb=1-wa-wc
      const knot=k=>wa*a[k]+wb*b[k]+wc*c[k]
      const yaw=b.angle+wa*wrap(a.angle-b.angle)+wc*wrap(c.angle-b.angle)
      const sa=sin(yaw),ca=cos(yaw)
      const x=knot('x')-.023*h*ca,z=knot('z')-.023*h*sa,y=knot('y')
      const gaze=lerp(wrap(c.angle-b.angle),wrap(next.angle-c.angle),smooth(p))
      const strength=k=>clamp(extent(k[0],k[1])/h/.285)
      const load=strength([a,b]),release=strength([b,c])
      const rollIn=(stair?.038:.192),rollOut=stair?.224:.475
      const supportPitch=rollIn*load*(1-smooth(p/.165))-rollOut*release*smooth((p-.745)/.432)
      const fixed=rock(b.X,b.y,b.Z,b.toe,supportPitch,true)
      const off=.177,u=clamp((p-off)/(1-off))
      const footLift=sin(PI*u)
      let swingPitch=-rollOut*load*smooth((p+.255)/.432)
      const entering=b.y-a.y,leaving=c.y-b.y
      const uphill=entering>0||leaving>0,downhill=entering<0||leaving<0
      if(p>=off){
        const arc=load*(stair?.052:.154)*sin(PI*clamp(u/.55))**2
        swingPitch=lerp(-rollOut*load,rollIn*release,smooth((u-.11)/.84))-arc
      }
      // First clear the nosing, then travel. Reverse the order downhill.
      const v=uphill?smooth((u-.278)/.722):downhill?smooth(u/.719):smooth((u-.046)/.948)
      const vh=uphill?smooth(u/.531):downhill?smooth((u-.471)/.529):v
      const air=h*((stair?.032:.019)+.011*pace+.009*cos(PI*u))*footLift**2
      const angle=a.toe+wrap(c.toe-a.toe)*smooth(u)
      const sweep=footLift**2*(.008+.029*abs(gaze))*h*a.side
      const free=rock(lerp(a.X,c.X,v)-sa*sweep,lerp(a.y,c.y,vh)+air,
        lerp(a.Z,c.Z,v)+ca*sweep,angle,swingPitch,p<=off)
      if(stair&&!free.ground&&sample.stairs)sample.stairs.clear(sample.stairs.flight,free,h,a.y,c.y)
      const soles={},contacts={}
      for(const foot of [fixed,free]){
        const dx=foot.x-x,dz=foot.z-z,side=foot===fixed?b.side:-b.side
        soles[side]=[ca*dx+sa*dz,foot.y-y,-sa*dx+ca*dz,foot.pitch,wrap(foot.angle-yaw)]
        contacts[side]=foot
      }
      const phase=mod((clock+(sign===1?0:1))*.5,1),cycle=2*PI*phase
      const k=clamp((wa*(strength([prev,a])+load)+wb*(load+release)+wc*(release+strength([c,next])))*.5)
      const climb=clamp((wa*abs(b.y-prev.y)+wb*abs(c.y-a.y)+wc*abs(next.y-b.y))*3.45)
      const lean=clamp(((b.y-a.y)*(1-p)+(c.y-b.y)*p)*5.2)
      const sway=(1.64+.37*climb)*sin(cycle-.19)
      const swing=cos(cycle-.24)*(.26+.74*k)*(1-.27*climb)
      const bend=.033+.028*k+.137*lean+.014*sin(2*cycle-.43)
      const tilt=.049*climb+.011*cos(cycle-.2)+.009*sin(1.89*t+seed)
      let hip=49.54-.94*k+(1.02+.65*k)*sin(cycle-.396)**2-3.49*climb
      // Smooth reach bound for the two knee solvers. No hard extension at
      // touchdown. The pelvis gives way when the trailing step is lower.
      for(const side of [-1,1]){
        const [fx,fy,fz,pitch,turn]=soles[side],q=-2.65*cos(pitch)-4.57*sin(pitch)
        const dx=100*fx/h+q*cos(turn)-1.05*side*cos(cycle)*k
        const dz=100*fz/h+q*sin(turn)-(side*4.5+sway)
        const ankle=fy*100/h-2.65*sin(pitch)+4.57*cos(pitch)
        const limit=ankle+Math.sqrt(max(4,46.53**2-dx*dx-dz*dz))
        const soft=max(0,.96-abs(hip-limit))
        hip=min(hip,limit)-soft*soft/3.84
      }
      return {x,y,z,h,yaw,phase,drive:k,time:t,sway,hip,bend,swing,tilt,soles,contacts,
        turn:.14*sin(.93*t+seed)+.29*gaze,twist:.126*swing,pelvis:1.05*cos(cycle)*k,
        step:i,support:b.side,stair,load:p<=off,interval:p}
    }
    Object.assign(sample,{duration:n/abs(rate),h,knots,stair,seed})
    registry.push(sample)
    return sample
  }
  function path(x,y,z,length,yaw,velocity,h,seed,delay=0){
    if(!velocity||length<.79)return wait(x,y,z,yaw+(velocity<0?PI:0),h,seed)
    const step=h*min(.359,.184+.116*abs(velocity)+.009*sin(3.16*seed))
    const n=max(4,Math.round(2*length/step)),pts=[]
    for(let j=0;j<=n;j++){
      const d=length*(2*j/n-1)
      pts.push([x+d*cos(yaw),y,z+d*sin(yaw)])
    }
    const rate=velocity*n/(2*length)
    return route(pts,yaw,n*.5+delay*Math.sign(rate),rate,h,seed)
  }
  function line(x,y,z,run,slope,velocity,h,seed,delay=0){
    const k=hypot(1,slope)
    return path(x,y,z,run*k,Math.atan(slope),velocity*k,h,seed,delay)
  }
  function verify(samples=3600){
    let locked=0,checked=0,drift=0,maxJump=0,stairCount=0,maxYaw=0,minHip=100
    let heightLoss=0,seam=0,pivotDrift=0,crossings=0,soleSamples=0,penetration=0,suspended=0
    // Check the bottom rim at three instants per output frame against
    // the rendered stairs, including swing, turns and both landings.
    function validateStairs(motion){
      const {floor,flight}=motion.stairs
      for(let j=0;j<motion.duration*72;j++){
        const p=motion(j/72)
        for(const k of [-1,1]){
          const f=p.contacts[k]
          let gap=Infinity
          for(let i=0;i<8;i++){
            const u=.0732*p.h*cos(i*PI/4),v=.0339*p.h*sin(i*PI/4)
            const x=f.x+u*cos(f.pitch)*cos(f.angle)-v*sin(f.angle)
            const z=f.z+u*cos(f.pitch)*sin(f.angle)+v*cos(f.angle)
            gap=min(gap,f.y+u*sin(f.pitch)-floor(flight,x,z))
            soleSamples++
          }
          penetration=max(penetration,-gap)
          if(f.ground)suspended=max(suspended,gap)
        }
      }
    }
    function sole(p,side){
      const [fx,fy,fz,pitch,q]=p.soles[side],yaw=p.yaw
      const x=p.x+fx*cos(yaw)-fz*sin(yaw),y=p.y+fy,z=p.z+fx*sin(yaw)+fz*cos(yaw)
      const L=p.h*.0732,shift=pitch<0?L:-L,heading=yaw+q
      return {x:x+shift*cos(heading)*cos(pitch),y:y+shift*sin(pitch),z:z+shift*sin(heading)*cos(pitch),shift}
    }
    for(const motion of registry){
      const start=motion(0),end=motion(motion.duration)
      if(motion.knots.length%2)throw Error('步态周期必须左右脚交替')
      for(const s of [-1,1]){
        const a=sole(start,s),b=sole(end,s)
        seam=max(seam,hypot(a.x-b.x,a.y-b.y,a.z-b.z))
      }
      if(motion.stair){stairCount++;validateStairs(motion)}
      const count=min(samples,Math.ceil(motion.duration*24)),dt=1/24
      let prior
      for(let i=-2;i<count;i++){
        const t=i*dt,s=motion(t)
        if(![s.yaw,s.x,s.z,s.y,s.hip,...Object.values(s.soles).flat()].every(Number.isFinite))throw Error('非数值动作')
        minHip=min(minHip,s.hip)
        if(prior)maxYaw=max(maxYaw,abs(wrap(s.yaw-prior.yaw)))
        for(const side of [-1,1]){
          const a=s.contacts[side],b=prior?.contacts[side]
          if(!b)continue
          maxJump=max(maxJump,hypot(a.x-b.x,a.y-b.y,a.z-b.z))
          if(a.ground&&b.ground){
            const k=motion.knots[mod(s.step-(side===s.support?0:1),motion.knots.length)]
            const L=.0732*s.h*(a.pitch<0?1:-1)
            const d=L*(1-cos(a.pitch))
            drift=max(drift,hypot(a.x-k.X-d*cos(a.angle),a.y-k.y-abs(L*sin(a.pitch)),a.z-k.Z-d*sin(a.angle)))
            // Reconstruct the bottom vertex from the exported boot pose
            // rather than trusting the contact planner's own coordinates.
            const bottom=sole(s,side)
            const xx=k.X+bottom.shift*cos(k.toe),zz=k.Z+bottom.shift*sin(k.toe)
            pivotDrift=max(pivotDrift,hypot(bottom.x-xx,bottom.y-k.y,bottom.z-zz))
            if(motion.stair)heightLoss=max(heightLoss,abs(bottom.y-k.y))
            if(prior.support!==s.support)crossings++
            locked++
          }
        }
        checked++
        prior=s
      }
    }
    if(drift>1e-6||seam>1e-5||pivotDrift>1e-5||!locked||!stairCount||maxYaw>.199||maxJump>.305||minHip<35)throw Error(JSON.stringify({drift,seam,pivotDrift,locked,stairCount,maxYaw,maxJump,minHip}))
    if(!soleSamples||penetration>.001||suspended>.001)throw Error(JSON.stringify({soleSamples,penetration,suspended}))
    return {walkers:registry.length,soleSamples,penetration,suspended,stairCount,checked,locked,drift,pivotDrift,heightLoss,seam,crossings,maxJump,maxYaw,minHip}
  }
  return {route,line,path,wait,verify,registry}
})()

function paintWalker(p,id,cam,props={}){
  const {x,y,z,h,phase}=p,dist=Math.hypot(cam.x-x-origin[0],cam.z-z-origin[2],cam.y-y-h*.5)
  if(!isVisible(x,y+h*.51,z,h*.751))return
  // Contact shadows follow each last, not the pelvis. A rocking shoe
  // casts its darkest mark under the heel or toe that still bears weight.
  if(!p.stair)shadow(x+.076*h,y-.014,z+.044*h,h*.836,h*.418,.89)
  for(const side of [-1,1]){
    const [dx,dy,dz,pitch,turn]=p.soles[side],f=p.contacts?.[side]
    if(p.stair&&f&&!f.ground)continue
    const sa=Math.sin(p.yaw),ca=Math.cos(p.yaw),a=p.yaw+turn
    const angle=Math.sin(pitch),height=h*.0732*Math.abs(angle)
    const lift=Math.max(0,dy-height),depth=clamp(1-lift/(h*.052))
    const across=.0647*h*(p.stair?1:.99)*(.629+.371*depth)
    const radius=.139*h*(.87+.13*depth)
    const roll=-.052*h*clamp(angle*3.32,-1,1)
    const X=x+ca*dx-sa*dz,Z=z+sa*dx+ca*dz
    const Y=y+(p.stair?dy-height:0)+.007
    const point=(u,v)=>[X+(u+roll)*Math.cos(a)-v*Math.sin(a),Y,Z+(u+roll)*Math.sin(a)+v*Math.cos(a)]
    if(depth>.023)quad(point(-radius,-across),point(radius,-across),point(radius,across),point(-radius,across),'shade',[.79,.791,-.02-depth*.945],5)
  }
  const hero=Number.isInteger(cam.shot)&&dist<186
  figure(x,y,z,id,h,phase,1,{...p,fine:hero||dist<99,distant:!hero&&dist>155&&!props.grip,...props})
}
