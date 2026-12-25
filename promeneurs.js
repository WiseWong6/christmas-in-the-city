// Local choreography for Piazza di Spagna, measured in metres and seconds.
// The staircase supplies the same surveyed tread coordinates used by its mesh.
function romanWalkers(route){
  const mid=566/24, ground=.04, people=[]
  const height=[1.89,1.72,1.73,1.87,1.77,1.72,1.83,1.91,1.69,1.79,1.72,1.74,1.88,1.68,1.16,1.23]

  // Both feet meet on the first and last step. On each intervening step one
  // sole stays planted while the other swings past it and clears the nosing.
  function place(f,k,h){
    const ca=Math.cos(k.toe),sa=Math.sin(k.toe)
    // Fit the outsole, not just its centre. Slight toe overhang on
    // descent is preferable to a boot cutting through the higher riser.
    let low=-Infinity,high=Infinity
    for(let j=0;j<8;j++){
      const u=.0732*h*Math.cos(j*Math.PI/4),v=.0339*h*Math.sin(j*Math.PI/4)
      const bounds=route.interval(f,k.y,k.X+u*ca-v*sa)
      const dz=u*sa+v*ca
      low=Math.max(low,bounds[0]-dz+.012)
      high=Math.min(high,bounds[1]-dz-.004)
    }
    k.Z=Math.max(low,Math.min(high,k.Z+.046))
  }
  function ascent(f,lane,id,lo,hi,at,rate,lag=0){
    const h=height[id]*1.045, marks=[]
    let start=0
    for(let i=lo;i<=hi;i++){
      const d=route(f,i,lane)[2]-route(f,i+.9999,lane)[2]
      const count=Math.max(1,Math.round(d/.389))
      if(i===Math.floor(at))start=marks.length+(at-i)*count
      for(let j=0;j<count;j++)marks.push(route(f,i+(j+.5)/count,lane))
    }
    const walk=Passi.route(marks,-Math.PI/2,start-.5,rate*1.21,h,id+lane*2.05,true)
    walk.stairs={flight:f,floor:route.floor,clear:route.clear}
    for(const k of walk.knots)place(f,k,h)
    people.push((dt,cam)=>paintWalker(walk(dt+lag),id,cam))
  }
  function pause(f,lane,id,u,yaw){
    const [x,y,z]=route(f,u,lane),h=height[id]
    const wait=Passi.wait(x,y,z,yaw,h,id+u),station=wait(0)
    const a=Math.cos(yaw),b=Math.sin(yaw)
    for(const foot of Object.values(station.soles)){
      const [dx,dy,dz,pitch,turn]=foot
      const k={X:x+dx*a-dz*b,y,Z:z+dx*b+dz*a,toe:yaw+turn}
      const initial=k.Z
      place(f,k,h)
      foot[0]+=b*(k.Z-initial)
      foot[2]+=a*(k.Z-initial)
    }
    people.push((dt,cam)=>paintWalker({...wait(dt),soles:station.soles,stair:true},id,cam))
  }
  // A child stops with her father on the landing. Two pairs pass each other
  // on the lower flight, and another couple is just reaching the terrace.
  ascent(0,4.33,4,1,14,6.22,1.13)
  ascent(0,5.11,0,1,14,6.22,1.13,.4)
  pause(0,.02,14,13.38,.88)
  pause(0,.71,0,13.39,2.02)
  ascent(0,-1.116,3,3,20,10.15,.888)
  ascent(0,-1.932,8,3,20,10.15,.888,.48)
  ascent(0,-4.161,10,11,29,22.314,-.93)
  ascent(0,-3.38,6,11,29,22.314,-.93,.366)
  ascent(0,1.94,12,8,24,16.1,-1.01)
  ascent(0,2.64,13,8,24,16.1,-1.01,.54)
  ascent(0,3.4,0,19,29,28.48,.88)
  ascent(0,4.16,4,19,29,28.48,.88,-.81)
  ascent(1,-2.24,4,0,12,4.5,-.99)
  ascent(1,-1.48,8,0,12,4.5,-.99,-.37)
  pause(1,1.14,7,1.48,1.08)
  pause(1,1.87,9,1.49,1.97)
  pause(1,-.47,0,7.53,.25)
  pause(1,.33,10,7.56,1.93)

  // Ten gores, scalloped hem, brass cap and a bent wooden handle.
  function umbrella(x,y,z,angle){
    const dx=.034*Math.sin(angle),dz=.016*Math.cos(angle)
    const apex=[x+dx,y+1.25,z+dz],ink='#28252a'
    beam(x,y-.064,z,...apex,.015,ink)
    let prev=[x,y-.064,z]
    for(let i=1;i<=7;i++){
      const a=i*Math.PI/7
      const p=[x+.054*(Math.cos(a)-1),y-.064-.054*Math.sin(a),z]
      beam(...prev,...p,.021,'#69442f');prev=p
    }
    function rim(i,r){
      const a=TAU*i/20,mid=i%2,rad=r*(.775-.027*mid*r)
      return [apex[0]+rad*Math.cos(a),apex[1]-.235*r*r-.105*r**5+.037*mid*r*r+
        dx*.39*rad*Math.cos(a),apex[2]+rad*Math.sin(a)]
    }
    for(let i=0;i<20;i++){
      let a=apex,b=apex
      for(const r of [.41,.73,.9,1]){
        const p=rim(i,r),q=rim(i+1,r)
        const gain=1.33-.37*r-.14*Math.cos(i*TAU/20)
        quad(a,p,q,r===.41?null:b,'solid',postWash(i%2?'#39383d':'#33353d',gain))
        if(!(i%2))beam(...a,...p,.0065,ink,3)
        a=p;b=q
      }
      beam(...a,...b,.01,ink,3)
    }
    drum(...apex,.032,.066,.012,'#8e7658',6)
  }
  function pair(cx,cz,velocity,run,ids,spacing,depth,slant,cover=false){
    for(let k=0;k<2;k++){
      const side=k-.5,id=ids[k],h=height[id]
      const walk=Passi.line(cx+side*spacing,ground,cz+side*depth,run,slant,velocity*1.09,h,id+cx*.91,side*.25)
      people.push((dt,cam)=>{
        const p=walk(dt),{x,y,z,yaw,phase,drive}=p
        const yawCos=Math.cos(yaw),yawSin=Math.sin(yaw)
        p.turn-=Math.sign(depth*side)*yawCos*.221*(.63+.37*Math.cos(dt*1.58+id))
        if(cover&&k===0&&isVisible(x,y+h*.51,z,1.94)){
          const handX=.301,handZ=-.207,handY=1.09+.012*(p.hip-49)
          const grip={'-1':[handX,handY,handZ]}
          paintWalker(p,id,cam,{grip})
          umbrella(x+yawCos*handX-yawSin*handZ,y+handY,z+yawSin*handX+yawCos*handZ,dt*2.56)
        }else paintWalker(p,id,cam)
      })
    }
  }
  pair(3.21,4.5,.76,3.59,[0,10],.42,-.68,-.066)
  pair(10.247,3.076,.83,4.31,[12,11],.45,-.61,-.081,true)
  pair(8.636,9.558,.891,6.72,[1,7],.46,-.65,.047)
  pair(17.491,7.686,-.816,5.77,[7,13],.41,.63,.102)
  pair(-5.471,2.826,-.861,4.604,[13,6],.486,.789,.021)
  pair(-.309,10.61,.777,4.341,[4,2],.437,-.683,-.011)
  pair(12.126,14.383,-.803,6.474,[11,4],.398,.63,-.163)
  pair(7.027,22.85,.824,6.74,[7,1],.569,.78,.029)
  pair(17.484,20.802,-.93,5.95,[3,2],.642,.684,-.146)
  animate((t,cam)=>{for(const draw of people)draw(t-mid,cam)})
}
