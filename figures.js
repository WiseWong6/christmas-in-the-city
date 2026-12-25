// Measurements in each tailored pattern
// are percentages of stature; X is forward, Z is the wearer's right side.
const postCostumes=[
  // overcoat, scarf, hat, trousers, style, accessory
  ['#735346','#c6aa8b','#503832','#3a3434','cap'],
  ['#ba956d','#efcca2','#922d39','#49322e','long','strap'],
  ['#812b39','#c7aa97','#d9c9b2','#362730','long','bag'],
  ['#555648','#332b28','#453833','#39434d','tweed'],
  ['#344851','#cc9264','#443739','#2c3541','cap','bag'],
  ['#976b5c','#d19b7a','#61413c','#462d28','long','strap'],
  ['#675744','#47524c','#bba687','#302c2b','coat','bag'],
  ['#513934','#c5b29c','#493833','#373235','cap'],
  ['#aa7845','#8a4636','#742938','#422a25','long'],
  ['#533b38','#704132','#a8866f','#353237','wool'],
  ['#788178','#b98559','#493633','#353639','tweed'],
  ['#76363d','#e3ad8a','#823038','#3f2927','long','bag'],
  ['#494944','#81634e','#342c28','#33404c','cap'],
  ['#b38869','#e4d4bb','#6b4b3b','#392725','long','strap'],
  ['#b44a58','#e8c7ad','#af405a','#44333b','child'],
  ['#557487','#d4a169','#b7763a','#38414a','child'],
  ['#2c303c','#292833','#292630','#23222a','oar']
]
const postLight=new Map()
function postWash(color,k){
  let ramp=postLight.get(color)
  if(!ramp){
    const [r,g,b]=tint(color)
    ramp=Array.from({length:40},(_,i)=>{
      const q=i*.04
      return [r*q,g*q,b*q+.007*Math.max(0,1-q)]
    })
    postLight.set(color,ramp)
  }
  return ramp[Math.min(39,Math.max(0,Math.round(k*25)))]
}
const postRings=Array.from({length:21},(_,n)=>Array.from({length:n},(_,i)=>{
  const a=i*2*Math.PI/n
  return [Math.cos(a),Math.sin(a),.926+.182*Math.cos(a-1.38)+.058*Math.sin(3*a)]
}))

// A null phase places a traveller on a seat with the seat surface at y.
// pose.soles[side] gives [forward, height, lateral, pitch, yaw] in metres / radians from the body
// origin to the centre of each sole. A planted shoe rests flat on its tread.
// pose.grip[side] gives a fixed hand position in the same local coordinates.
function figure(x,y,z,id,h,phase,dir,pose={}){
  const seating=phase===null, rowing=id===16
  const [cloth,scarf,hat,trousers,style,extra]=postCostumes[id]
  const child=style==='child', long=style==='long', cap=style==='cap'||rowing
  const skin=id%3?'#d49f7a':'#c9916b', hair=id===1||id===11?'#874e33':'#49332c'
  const shoe='#302524', glove=rowing?'#9a654c':'#3e302b',trim='#ceb48a'
  const yaw=pose.yaw??(dir<0?Math.PI:0),co=Math.cos(yaw),si=Math.sin(yaw)
  const scale=h*.01, base=y-(seating?43.5*scale:0)
  const walk=seating||rowing ? 0 : pose.drive??1
  const stride=pose.stride??63.2
  const angle=(phase||0)*Math.PI*2, swing=pose.swing??Math.cos(angle)*walk
  const lift=walk*Math.sin(angle)**2
  const sway=pose.sway??.85*Math.sin(angle)*walk
  const hip=pose.hip??(seating?48:rowing?47.1:48.15+lift*2.17)
  const bounce=hip-48
  const size=child?1.15:long ? .951 : 1.018+(id%4)*.026
  const bend=rowing?pose.bend:seating?-.066:pose.bend??.054+.018*Math.sin(angle*2)*walk
  const lean=v=>(v-48)*bend
  const close=pose.fine!==false
  const distant=pose.distant
  const vbo=batch('solid',0).verts
  const px=x+origin[0],py=base+origin[1],pz=z+origin[2]
  const portrait=close&&!distant&&currentCamera&&Math.hypot(px-currentCamera.x,py+h*.89-currentCamera.y,pz-currentCamera.z)<28
  let turnPoint
  function point(a,b,c){
    if(turnPoint)[a,b,c]=turnPoint(a,b,c)
    return [px+(co*a-si*c)*scale,py+b*scale,pz+(si*a+co*c)*scale]
  }
  function inkVertex(p,col){
    vbo.push(p[0],p[1],p[2],0,0,col[0],col[1],col[2],0)
  }
  function panel(a,b,c,d,col,k=1){
    const pc=postWash(col,k),p=point(...a),q=point(...b),r=point(...c)
    inkVertex(p,pc);inkVertex(q,pc);inkVertex(r,pc)
    if(d){inkVertex(r,pc);inkVertex(point(...d),pc);inkVertex(p,pc)}
  }
  // Continuous garment sections. Each ring has centre, two radii, pigment,
  // strength, and optional shear for a sleeve or a trouser cuff.
  function cut(n,rows,folds=0){
    const ring=postRings[n]
    let prev,tip
    for(let j=0;j<rows.length;j++){
      const [a,b,c,u,v,color,power=1,shear=0]=rows[j]
      const end=!u,now=[]
      const apex=end?point(a,b,c):null
      for(let i=0;i<n;i++){
        const [ca,sa]=ring[i],q=1+folds*(i%2?1:-1)
        now.push(apex||point(a+ca*u*q,b+ca*shear,c+sa*v*q))
      }
      if(j){
        for(let i=0;i<n;i++){
          const k=(i+1)%n
          const pigment=color===skin && i>=n*.25&&i<n*.75 ? hair:color
          const gain=power*(i%2?1-folds*1.55:1+folds*.82)
          const aLight=ring[i][2]*gain,bLight=ring[k][2]*gain
          const continuous=color===skin||color===cloth||color===trousers||color===hair
          const previous=rows[j-1]
          const low=continuous&&previous[5]===color?(previous[6]??1)/power:continuous?.927:.925
          const high=continuous?1:1.08
          const a0=postWash(pigment,aLight*low),b0=postWash(pigment,bLight*low)
          const a1=postWash(pigment,aLight*high),b1=postWash(pigment,bLight*high)
          if(!end){
            inkVertex(prev[i],a0);inkVertex(now[i],a1);inkVertex(now[k],b1)
          }
          if(!tip){
            inkVertex(now[k],b1);inkVertex(prev[k],b0);inkVertex(prev[i],a0)
          }
        }
      }
      tip=end;prev=now
    }
  }
  function stitch(a,b,c,d,k=1){panel(a,b,c,null,d,k)}
  const thighs=[]
  // Both the ankle and the boot follow the same rigid foot transform.
  // Solve both legs in three dimensions using a forward knee pole.
  for(const side of [-1,1]){
    const sole=pose.soles?.[side]
    const X=sole?sole[0]/scale:(seating?31:rowing?side*9:side*2.4)+2.65
    const Y=sole?sole[1]/scale:seating?17.35:0
    const Z=sole?sole[2]/scale:side*(seating?5.2:rowing?7:4.63)
    const theta=sole?.[3]||0,heel=sole?.[4]||0
    const U=Math.cos(theta),V=Math.sin(theta),W=Math.cos(heel),R=Math.sin(heel)
    const shoePoint=(a,b,c)=>{
      const u=a*U-b*V
      return [X+u*W-c*R,Y+a*V+b*U,Z+u*R+c*W]
    }
    const [dx,ankle,dz]=shoePoint(-2.65,4.57,0)
    const px=side*(pose.pelvis||0),pz=side*4.5+sway
    const ux=dx-px,uy=ankle-hip,uz=dz-pz
    const d=Math.hypot(ux,uy,uz),q=(ux+.084*side*uz)/(d*d)
    const vx=1-q*ux,vy=-q*uy,vz=side*.084-q*uz
    const r=Math.sqrt(Math.max(.21,23.33**2-d*d*.25))/Math.hypot(vx,vy,vz)
    const kx=pose.ride?14.2:seating?22:px+ux*.5+vx*r
    const ky=pose.ride?33.17:seating?47:hip+uy*.5+vy*r
    const kz=pose.ride?dz+side*1.447:seating?dz:pz+uz*.5+vz*r
    const legCloth=long?(id===1?'#48302d':'#392d30'):trousers
    if(distant){
      cut(4,[[X,Y,Z,7.1,3.62],
        [dx,ankle+1.02,dz,3.61,3.31,shoe],
        [kx,ky,kz,4.57,3.94,legCloth],[px,hip+1,pz,5.73,4.7,legCloth]])
      continue
    }
    const leather=id===1||id===8?'#622e26':id===0?'#452f27':shoe
    const cuff=long?6.06:2.73
    const shin=(delta,u,v,color,gain=1,cut=0)=>{
      const k=delta/Math.max(7,ky-ankle)
      return [mix(dx,kx,k),ankle+delta,mix(dz,kz,k),u,v,color,gain,cut]
    }
    thighs.push({kx,ky,kz,px,pz})
    const leg=[
      [dx,ankle,dz,2.69,2.55],
      shin(cuff*.29,3.33,3.083,leather,.97),
      shin(cuff-.313,3.64,3.266,leather,1.156,-.311),
      shin(cuff,3.799,3.31,leather,.77,-.339),
      shin(cuff+.076,3.841,3.43,legCloth,.73,-.316),
      shin(cuff+.964,3.754,3.444,legCloth,1.166,-.309),
      [kx,ky,kz,3.89,3.63,legCloth,.94],
      [px,hip+1,pz,5.83,4.3,legCloth,.81]
    ]
    if(close){
      leg.splice(6,0,shin(Math.max(cuff+.966,(ky-ankle)*.705),3.915,3.579,legCloth,.94,-.47))
      leg.splice(8,0,[.53*kx+.47*px,.53*ky+.47*hip,.53*kz+.47*pz,4.82,4,legCloth,1.06])
    }
    cut(close?8:5,leg)
    turnPoint=shoePoint
    const boot=[
      [0,0,0,0,0],
      [0,0,0,7.32,3.39,shoe,.56],
      [0,1.07,0,7.32,3.42,'#342a28',.82],
      [.61,2.87,0,6.79,3.3,leather,1.06,-.48],
      [-2.65,4.516,0,3.813,3.081,leather,1.027,-.12],
      [-2.65,5.117,0,3.462,3.054,leather,1.139,-.11],
      [-2.65,5.471,0,0,0,leather,.876]
    ]
    if(!close)boot.splice(2,1)
    cut(close?8:6,boot)
    if(close){
      for(const e of [-1,1])panel([1,3,2.94*e],[-2.12,4.72,3.13*e],
        [-1.68,5.19,3.11*e],[1.7,3.11,2.78*e],leather,1.47)
    }
    turnPoint=null
  }
  // Bias-cut hem, flared below the waist. The front panel follows the leading leg.
  const hem=seating?43.5:rowing?42:child?38:long?30.7+id%3:35+id%4
  const tail=seating?0:Math.abs(swing)*(long?3.26:2.2)+1.46*(pose.stair?1:0)
  const chest=lean(72),shoulder=lean(78)
  if(distant){
    cut(6,[[0,hem+bounce,sway,10.6*size+tail,12.4*size],
      [1,61+bounce,sway,8.81*size,10.3*size,cloth,.91],
      [chest,76+bounce,sway,9.9*size,12*size,cloth],
      [shoulder,81+bounce,sway,6.6,6.6,cloth,1.12],
      [shoulder,86.7+bounce,sway,7,7,scarf],
      [shoulder+1,93.8+bounce,sway,6.4,6,skin],
      [shoulder+1,97.7+bounce,sway,6.3,6.1,hat],
      [shoulder+1,100+bounce,sway,0,0,hat,1.14]])
    for(const side of [-1,1]){
      const sx=shoulder-1.92*swing*side,sz=sway+side*10.92*size
      cut(4,[[sx,79+bounce,sz*.85,0,0],[sx,74+bounce,sz,5.2,4.2,cloth],
        [sx-5*swing*side,61+bounce,sz+side*2.3,4.05,3.86,cloth],
        [sx-10*swing*side+2,46+bounce,sz+side*2.98,3.21,2.86,cloth,.86]])
    }
    return
  }
  const flutter=walk*Math.sin(angle-.54)
  const clock=pose.time||0
  const belt=pose.twist||0
  turnPoint=(a,b,c)=>{
    const t=(b-bounce-48)/31,twist=belt*t,back=Math.max(0,(44-b+bounce)/11)
    let extra=0,rise=0
    if(!seating&&!rowing&&b<hip-.57){
      const forward=clamp(a/(9.11+tail*.698))
      for(const {kx,ky,kz,px,pz} of thighs){
        // With a bent knee the cloth rides up the thigh before it flares.
        // Sample the leg again at the lifted hem, so a stair step cannot
        // stretch a long pointed wedge of wool across the raised shin.
        const side=clamp(1.24-.06*Math.abs(c-.5*(kz+pz)))
        const fold=clamp((ky-(hem+bounce)+10.64)/13.62)
        const high=fold*fold*(3-2*fold)
        const gather=Math.min(Math.max(0,kx)*.517,Math.max(0,hip-b)*.746)
        const lift=high*gather*side*Math.pow(forward,.647)
        const q=clamp((hip-b-lift+2.23)/Math.max(7.21,hip-ky))
        const front=mix(px,kx,q)+5.453
        const height=clamp((hip-b)/8.62)
        const lateral=clamp(1.52-Math.abs(c-mix(pz,kz,q))*.087)
        extra=Math.max(extra,(front-(9.042*size+tail*.603))*lateral*height)
        rise=Math.max(rise,lift)
      }
      extra*=Math.pow(forward,.627)*(long?1.072:1.017)
    }
    return [a+extra-(c-sway)*twist-.36*back, b+.13*flutter*back*c+(a>0?.058*a*back:0)+rise,c+a*twist]
  }
  const coat=[
    [0,hem+bounce,sway,0,0],
    [0,hem+bounce,sway,10*size+tail,12.11*size,cloth,.54],
    [0,hem+1.34+bounce,sway,10.2*size+tail,12.12*size,cloth,.76],
    [-.13,.57*hem+.43*45+bounce,sway,10.21*size+tail*.882,12.167*size,cloth,.865],
    [-.42,45+bounce,sway,9.85*size+tail*.46,11.46*size,cloth,.96],
    [lean(56),56+bounce,sway,8.79*size,10.17*size,cloth,.98],
    [lean(63),63+bounce,sway,(long?7.25:8.61)*size,9.53*size,cloth,.89],
    [chest,73+bounce,sway,9.25*size,11.02*size,cloth,1.06],
    [shoulder,78.8+bounce,sway,7.52*size,11.25*size,cloth,.98],
    [lean(82),82+bounce,sway,4.71,5.3,cloth,1.18]
  ]
  if(!close){coat.splice(2,2)}
  cut(close?10:8,coat,.038)
  if(seating)cut(8,[[8,43,0,0,0],[8,44,0,15,10.44,cloth,.68],[8,51,0,13.92,9.8,cloth],[7,54,0,0,0,cloth,1.08]])
  if(close){
    // Lapels and engraved button row.
    for(const side of [-1,1]){
      stitch([chest+8.55*size,74+bounce,sway+side*4.1],
        [shoulder+5.5,80+bounce,sway+side*7.7],
        [lean(68)+9.3*size,68+bounce,sway+side*.24],cloth,1.25)
    }
    for(const yb of [54,60,66,72]){
      const bx=lean(yb)+(yb===60&&long?8:9.24)*size-.12,b=yb+bounce
      panel([bx,b+.7,sway],[bx,b,sway-.69],[bx,b-.7,sway],[bx,b,sway+.69],trim,.78)
    }
    if(long){
      // The dart follows the two actual rings of the moving hem.
      const bottom=hem+bounce+.76
      for(const side of [-1,1])stitch([9.52*size+tail*.406,45.2+bounce,sway+side*.34],
        [(10.18*size+tail)*.879,bottom,sway+side*4.27],[(10.18*size+tail)*.901,bottom,sway+side*3.63],cloth,.704)
    }
  }
  if(close&&!rowing&&!seating){
    // Side pockets, centre back seam, belt and a split hem.
    for(let k of [-1,1]){
      const r=k*size
      panel([4.5,56+bounce,sway+9.65*r],[-1.8,49+bounce,sway+11.64*r],
        [-.41,48.28+bounce,sway+11.93*r],[5.42,55.2+bounce,sway+9.2*r],cloth,.55)
      panel([-1.78,49+bounce,sway+11.66*r],[4.4,56.12+bounce,sway+9.76*r],
        [4.3,56.68+bounce,sway+9.5*r],[-2.27,49.21+bounce,sway+11.73*r],cloth,1.38)
      stitch([-.34,hem+2+bounce,sway+11.9*r],[.23,45+bounce,sway+11.48*r],
        [-.84,hem+1+bounce,sway+11.69*r],cloth,.67)
    }
    stitch([-9.45*size,72+bounce,sway],[-8.88*size,56+bounce,sway-.43],[-8.88*size,56+bounce,sway+.43],cloth,.64)
    if(long)cut(10,[[lean(58),58+bounce,sway,9*size,10.26*size],
      [lean(60),60+bounce,sway,8.49*size,10.13*size,cloth,.7]])
  }
  turnPoint=null
  // Normal sections follow the shoulder, elbow and wrist. The cuff remains
  // circular even when a child reaches sideways to take a parent's hand.
  const vec=(a,b,s=1)=>[a[0]+s*b[0],a[1]+s*b[1],a[2]+s*b[2]]
  const sub=(a,b)=>vec(a,b,-1),unit=v=>{const d=Math.hypot(...v)||1;return v.map(x=>x/d)}
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
  const middle=(a,b,q)=>vec(a,sub(b,a),q)
  function sleeve(side){
    const sx=shoulder-swing*1.44*side,sz=sway+side*10.12*size
    const grip=pose.grip?.[side]
    const inPocket=!grip&&!rowing&&!seating&&!child&&((id===0&&side>0)||(id===3&&side<0)||id===9||id===7&&side>0)
    const pendulum=pose.swing===undefined?swing:.68*swing+.32*walk*Math.cos(angle-.545)
    const strideArm=-(extra==='bag'&&side===1?4.13:child?11.43:long?8.15:9.47)*pendulum*side
    const S=[sx,76.25+bounce,sz]
    const free=[sx+strideArm+3.14,44.92+bounce+.0189*strideArm**2+.147*strideArm,sz+side*3.26]
    const W=grip?middle(free,grip.map(c=>c/scale),pose.reaching??1):rowing?pose.hands[side>0?1:0]:
      seating?[17.82,53.76,side*6.21]:inPocket?[2.68,52.54+bounce,sway+side*9.92*size]:free
    const T=sub(W,S),d=Math.hypot(...T),axis=unit(T)
    const pole=grip?[-.58,-.72,side*.273]:inPocket?[-1,-.319,side*.374]:[-.941,-.869,side*.19]
    const a=17.23,b=15.83
    const along=(a*a-b*b+d*d)/(2*d)
    const offset=unit(cross(axis,cross(pole,axis)))
    const E=vec(vec(S,axis,along),offset,Math.sqrt(Math.max(.85,a*a-along*along)))
    if(seating&&!pose.ride)E[0]=3.91
    const upper=unit(sub(E,S)),lower=unit(sub(W,E)),elbow=unit(vec(upper,lower))
    const n=portrait?12:close?9:6
    const weight=size*(long?.947:1.03)
    let prev,prevU
    function band(center,direction,radius,ink,gain=1,flat=1){
      const u=prevU?unit(cross(direction,cross(prevU,direction))):unit(cross([0,0,1],direction))
      const v=cross(direction,u),now=[]
      for(let k=0;k<n;k++){
        const [ca,sa]=postRings[n][k]
        const rr=weight*radius*(1+(k%2?.018:-.017))
        const normal=v.map((q,i)=>u[i]*ca+q*sa*flat)
        const P=point(...vec(center,normal,rr))
        const tone=gain*(.875-.121*normal[0]+.203*normal[1]+.118*normal[2]+(k%2?.014:-.011))
        now.push([P,tone])
      }
      if(prev)for(let i=0;i<n;i++){
        const j=(i+1)%n
        const send=([P,t])=>inkVertex(P,postWash(ink,t))
        send(prev[i]);send(prev[j]);send(now[j])
        send(now[j]);send(now[i]);send(prev[i])
      }
      prev=now;prevU=u
    }
    band([sx,80.73+bounce,sz*.84],upper,.01,cloth,1.14)
    if(close)band([sx,79.87+bounce,sz*.92],upper,3.48,cloth,1.11,.88)
    band([sx,77.18+bounce,sz],upper,4.606,cloth,1.05,.869)
    band(middle(S,E,.271),upper,4.47,cloth,1.018,.869)
    if(close){
      band(middle(S,E,.69),upper,4.17,cloth,1.03,.858)
      band(middle(S,E,.873),elbow,4.02,cloth,.871,.91)
    }
    band(E,elbow,4.14,cloth,.986,.917)
    if(close){
      band(middle(E,W,.127),lower,3.977,cloth,1.144,.964)
      band(middle(E,W,.206),lower,3.887,cloth,.988,.911)
      band(middle(E,W,.628),lower,3.543,cloth,1.096,.949)
      band(middle(E,W,.663),lower,3.694,cloth,.73,.955)
    }
    if(portrait){
      const seam=unit(cross(lower,cross([0,0,side],lower)))
      const dot=(m,a,k)=>vec(vec(middle(E,W,m),seam,a*weight),lower,k)
      band(middle(E,W,.694),lower,3.697,cloth,1.147,.913)
      band(middle(E,W,.747),lower,3.757,cloth,1.096,.915)
      band(middle(E,W,.792),lower,3.779,cloth,.901,.914)
      for(const k of [-.61,.59]){
        const m=dot(.725,3.48,k),q=unit(cross(lower,seam)),tip=vec(m,seam,.284)
        for(let j=0;j<8;j++){
          const disk=i=>vec(vec(m,q,Math.sin(TAU*i/8)*.423),lower,Math.cos(TAU*i/8)*.423)
          stitch(disk(j),disk(j+1),tip,j<3?'#d1a66c':'#5a3b27',j===1?1.1:.96)
        }
      }
    }
    band(middle(E,W,.832),lower,3.671,cloth,.931,.886)
    band(middle(E,W,.837),lower,2.462,cloth,.63)
    const mitten=unit(vec(lower,[.143,-.49,-side*.092]))
    band(W,mitten,grip?2.77:2.47,glove,.97,.884)
    band(vec(W,mitten,2.32),mitten,1.932,glove,1.14,.756)
    band(vec(W,mitten,3.361),mitten,0,glove,.81)
    if(close&&!inPocket){
      const thumb=vec(W,[1.65,-.495,-.831*side])
      cut(6,[[thumb[0],thumb[1]-1.49,thumb[2],0,0],
        [...thumb,1.218,1.078,glove,1.33],[thumb[0]-.29,thumb[1]+2.096,thumb[2],0,0,glove,.99]])
    }
    if(close&&side===1&&extra==='bag'&&!seating&&!grip){
      const [wx,wy,wz]=W,a=wx,b=wy-1.77,c=wz+1.27
      for(const k of [-1,1])panel([a,b,c],[a+1,b,c],[a+k*5+.84,b-7,c],[a+k*5,b-7,c],shoe)
      cut(8,[[a,b-19.76,c,0,0],[a,b-19.38,c,8.23,4.8,'#704933'],
        [a,b-7.41,c,7.3,4.77,'#ba8256'],[a,b-6.678,c,7.41,4.76,'#965b39'],
        [a,b-6.46,c,0,0,'#634131']])
    }
    if(close&&side===1&&extra==='strap'&&!seating&&!grip){
      const q=sway+10.37*size,pl=-7.61+.49*flutter
      panel([sx-2.91,78.59+bounce,q-.17],[sx-4.08,78.91+bounce,q-.17],[pl-2.96,54+bounce,q+2.19],[pl-1.425,54+bounce,q+2.19],'#53342c')
      cut(8,[[pl,42+bounce,q+1.53,0,0],[pl,42.54+bounce,q+1.53,5.96,2.98,'#654632'],
        [pl,52.4+bounce,q+1.53,6.11,3.08,'#835439'],[pl,52.69+bounce,q+1.53,6.51,3.19,'#44241d'],
        [pl,55.09+bounce,q+1.53,6.31,3.14,'#915d41'],[pl,55.35+bounce,q+1.53,0,0,'#bd916e']])
      panel([pl-.72,53.81+bounce,q+4.889],[pl+.72,53.81+bounce,q+4.889],[pl+.72,51.15+bounce,q+4.889],[pl-.72,51.15+bounce,q+4.889],'#d4a96c')
    }
  }
  sleeve(-1);sleeve(1)
  const hx=lean(86)+1.58,hy=85+bounce,hz=sway*.83
  const breadth=child?1.245:1.077
  const nod=pose.tilt||0,look=pose.turn||0
  const cA=Math.cos(look),sA=Math.sin(look)
  function head(a,b,c){
    const u=(a-hx)+nod*(b-hy),w=c-hz
    return [hx+u*cA-w*sA,b-(a-hx)*nod,hz+u*sA+w*cA]
  }
  turnPoint=head
  const b=breadth,cheek=id%3?'#c48a69':'#bd7853'
  cut(portrait?20:close?12:8,[
    [hx+2.47,hy+.34,hz,0,0],
    [hx+1.72,hy+1.04,hz,3.891*b,3.36*b,skin,.825],
    [hx+.92,hy+2.41,hz,4.925*b,4.39*b,skin,.962],
    [hx+.362,hy+4.58,hz,5.811*b,5.22*b,skin,1.05],
    [hx+.286,hy+6.26,hz,5.592*b,5.136*b,skin,1.066],
    [hx,hy+8.62,hz,6.17*b,5.24*b,skin,.979],
    [hx-.3,hy+10.46,hz,6.12*b,5.28*b,skin,.87]
  ])
  // Dash of ochre for the bridge of the nose, two small bean-shaped eyes
  // and a hairline cut to the face. All strokes turn with the head.
  if(close){
    const local=(x,y,z=0)=>[hx+x*b,hy+y,hz+z*b]
    const tri=(a,b,c,col,k)=>stitch(local(...a),local(...b),local(...c),col,k)
    for(const s of [-1,1]){
      const edge=s*b
      // Curve round the ear to the nape.
      cut(7,[[hx-.86,hy+2.54,hz+edge*4.43,0,0],
        [hx-.81,hy+4.213,hz+edge*5.03,1.32,1.17,cheek,1.22],
        [hx-.936,hy+5.691,hz+edge*5.02,1.29,1.19,cheek,1.04],
        [hx-.638,hy+6.147,hz+edge*5.13,0,0,cheek,1.265]])
      panel(local(-.8,8.78,5.13*s),local(3.24,8.24,4.55*s),
        local(.64,4.774,5.26*s),local(-2.47,5.19,4.97*s),hair,.82)
      panel(local(-.52,8.93,5.23*s),local(-3.743,8.77,4.733*s),local(-5.09,2.36,3.89*s),local(-1.79,.756,4.79*s),hair,1.09)
      tri([6.12,6.27,0],[7.038,4.489,0],[6.171,4.24,s*.938],cheek,s>0?1.24:1.09)
      tri([6.18,4.72,1.024*s],[7.013,4.45,0],[6.06,4.124,0],'#98543f',.98)
      tri([6.288,4.631,1.207*s],[5.203,4.542,3.438*s],[5.93,3.794,1.828*s],cheek,1.12)
      if(portrait){
        // Tiny pen marks on the actual ear, temple, cheekbone and lid.
        // Keep them radial so the same marks read at three-quarter angles.
        tri([.093,4.6,6.059*s],[-.686,5.465,6.207*s],[-1.479,4.441,6.057*s],'#ae6250',.915)
        tri([-.18,4.483,6.22*s],[-1.331,4.697,6.137*s],[-.94,3.763,6.116*s],cheek,1.244)
        for(let j=0;j<7;j++){
          const a=j*.284
          tri([.393+a,8.49,5.231*s],[1.81+.411*a,7.372,5.09*s],
             [.577+a*.337,5.221+Math.sin(j*.573),5.119*s],hair,1.12+.27*Math.sin(2.11*j))
        }
        for(let j=0;j<11;j++){
          const a=.767+j*.153,z=s*(3.154+Math.sin(a)*.61),u=5.101-.444*Math.sin(a)
          tri([u,4.483+.472*Math.cos(a),z],[u-.213,4.843+.401*Math.cos(a),z+s*.219],
            [u-.47,4.553+.603*Math.cos(a),z+s*.535],j%3?'#dc9976':'#df9a77',1.054)
        }
        tri([6.294,4.619,1.119*s],[6.808,4.351,.33*s],[6.271,4.196,.834*s],'#9b5847')
        tri([5.948,2.938,.268*s],[5.658,3.277,1.438*s],[5.904,3.012,.709*s],'#af6453')
        if(long||child){
          cut(8,[[hx-.67,hy+2.363,hz+s*5.22*b,0,0],
            [hx-.656,hy+2.776,hz+s*5.271*b,.379,.431,'#c8964a',.995],
            [hx-.67,hy+3.127,hz+s*5.22*b,0,0,'#ffe3ad',1.078]])
        }
      }
      // Eyes, brows, lower lids and a ruddy half smile.
      panel(local(5.879,7.197,s*1.495),local(5.111,7.208,s*2.989),
        local(5.05,6.938,s*3.069),local(5.913,6.968,s*1.544),hair,.66)
      const blink=Math.pow(Math.max(0,Math.cos(clock*1.421+id*5.39)),430)
      const hh=.413-.364*blink
      panel(local(5.736,6.23+hh,s*1.654),local(5.286,6.282+hh,s*2.561),local(5.48,6.249-hh,s*2.408),local(5.789,6.187-hh,s*1.819),'#40251e',.722)
      if(portrait)tri([5.622,6.246+hh,2.228*s],[5.21,6.253+hh,2.782*s],[4.864,6.443+hh,3.176*s],hair,.687)
      tri([5.489,6.213+hh,s*2.577],[5.86,6.201+hh,s*1.777],[5.661,6.339+hh,s*2.186],hair,.61)
      if(blink<.561)tri([5.76,6.397,2.071*s],[5.674,6.281,2.294*s],[5.748,6.18,2.062*s],'#f3dfc6')
      tri([5.943,2.968,0],[5.66,3.27,1.394*s],[5.883,2.727,.23*s],'#803f34')
      tri([5.887,2.63,s*.209],[5.694,2.925,1.067*s],[5.821,2.38,0],'#e3a082')
      if(long){
       cut(7,[[hx-5.27,hy-6.38,hz+edge*3.51,0,0],[hx-4.27,hy-3.51,hz+edge*4.22,3.78,1.81,hair],
         [hx-3.21,hy+2.759,hz+edge*4.425,2.71,1.67,hair,1.22],[hx-2.59,hy+6.98,hz+edge*4.31,2.63,1.276,hair,1.086]])
       for(let j=0;j<3;j++)tri([-2.41-j*.5,6.11,5.78*s],[-4.82-j*.65,-2.83,5.93*s],[-4.31-j*.551,3.014,6.09*s],hair,1.354)
      }
    }
  }
  turnPoint=null
  cut(8,[
    [hx-1,hy-5.88,hz,5.4,6.23],
    [hx-.9,hy-2.67,hz,8.57,7.61,scarf,.84,-.66],
    [hx+.16,hy+1.36,hz,7.9,7.44,scarf,1.08,-1.19],
    [hx+.21,hy+1.46,hz,4.54,4.35,scarf,1.19,-1.06]
  ],.043)
  if(close&&id%3!==1&&!rowing){
    panel([hx+5.1,hy-2.2,hz],[hx+4,hy-2.2,hz+4.53],[chest+10,70+bounce,hz+3.4],[chest+10.66,70+bounce,hz-1],scarf,1.1)
    panel([chest+10,70+bounce,hz+3.4],[chest+10.66,70+bounce,hz-1],[chest+9.27,61+bounce,hz],[chest+9.21,60+bounce,hz+5],scarf,.88)
  }
  if(close&&(id===1||id===2||id===10||child)&&!seating){
    const billow=1.35*Math.sin(3.83*clock+id),a=hx-6.25,b=hy-2,c=hz+4.14
    const w=2.23+billow*.19,tip=[a-6.17-2.1*walk+billow,b-13.5+.71*flutter,c+billow+1.18]
    panel([a,b,c-w],[a,b,c+w],[tip[0],tip[1],tip[2]+w],[tip[0],tip[1],tip[2]-w],scarf,1.09)
    panel([a,b,c+w],[a,b-1,c+w],[tip[0],tip[1]-1,tip[2]+w],[tip[0],tip[1],tip[2]+w],scarf,.79)
  }
  turnPoint=head
  cut(close?12:8,[
    [hx-.18,hy+7.7,hz,6.36*breadth,5.49*breadth],
    [hx-.11,hy+8.224,hz,7.023*breadth,5.916*breadth,hat,.746,.23],
    [hx-.222,hy+9.636,hz,7.218*breadth,6.201*breadth,hat,1.047,.411],
    [hx-.38,hy+9.913,hz,6.928*breadth,6.033*breadth,hat,.903,.328],
    [hx-.83,hy+(cap?12.53:13.26),hz,6.28*breadth,5.59*breadth,hat,1.12],
    [hx-1.19,hy+(cap?13.552:14.316),hz,4.096*b,3.893*b,hat,1.19],
    [hx-1.43,hy+(cap?13.91:15.17),hz,0,0,hat,1.19]
  ])
  if(close&&!cap)for(let i=0;i<26;i++){
    const p=(q,t)=>[hx-.297+7.224*b*Math.cos(q),hy+8.292+1.213*t+.356*Math.cos(q),hz+6.19*b*Math.sin(q)],a=i*TAU/26
    stitch(p(a,0),p(a+.066,0),p(a+.034,1),hat,i%2?1.18:.766)
  }
  if(cap){
    panel([hx+3,hy+9,hz-5.39],[hx+3,hy+9,hz+5.39],[hx+9.7,hy+8.42,hz+2.85],[hx+9.7,hy+8.42,hz-2.85],hat,1.27)
  }else if(child)cut(6,[[hx-2,hy+13,hz,0,0],[hx-2,hy+15.3,hz,2.3,2.3,scarf],[hx-2,hy+17.8,hz,0,0,scarf,1.1]])
}

// Symmetric moulding stations with a slightly offset keel. Gunwales, inner
// linings, decks, fittings and seats share these stations in every view.
function gondola(x,y,z,phase,dir=-1){
  if(typeof isVisible==='function'&&!isVisible(x,y+.8,z,5.84))return
  const m=-dir, a=phase*Math.PI*2, L=4.38
  const X=u=>x+m*u
  const at=(u,v,w)=>[X(u),y+v,z+w]
  const patch=(p,q,r,s,c)=>quad(p,q,r,s,'solid',c)
  const rod=(p,q,w,color,n=5)=>beam(...p,...q,w,color,n)
  const silver='#c3bcb0',ebony='#17161c',brass='#be9159',velvet='#893140'
  const border='#4c3b33',mahogany='#4b302a',shine='#ffe3a3'
  const height=t=>.346+.231*t*t+.576*Math.pow(t,16)
  const breadth=t=>.71*Math.pow(Math.max(0,1-t*t),.685)+.013
  const rake=t=>.092*(1-t*t)
  const station=t=>{
    const b=breadth(t),w=rake(t),v=height(t),u=t*L
    const side=s=>[
      at(u,v-.417-.104*(1-t*t),w),
      at(u,v-.365,w+s*b*.71),
      at(u,v-.214,w+s*b*.949),
      at(u,v-.081,w+s*b),
      at(u,v-.066,w+s*b),
      at(u,v-.027,w+s*b),
      at(u,v,w+s*b),
      at(u,v,w+s*b*.91),
      at(u,v-.04,w+s*b*.91),
      at(u,v-.338,w+s*b*.78)
    ]
    return [side(-1),side(1)]
  }
  const wood=['#151419','#1c1b20','#25242b','#675b59','#252028',silver,'#3f3c42','#977962','#21191a']
  const N=40
  let prev
  for(let i=0;i<=N;i++){
    const t=-Math.cos(i*Math.PI/N),next=station(t)
    if(prev){
      for(let j=0;j<2;j++){
        const A=prev[j],B=next[j]
        const grad=(j?.97:.84)+.17*Math.sin(t*5)+.065*Math.cos(t*7)
        for(let k=0;k<wood.length;k++)patch(A[k],B[k],B[k+1],A[k+1],postWash(wood[k],grad))
      }
      patch(prev[0][9],prev[1][9],next[1][9],next[0][9],i%2?'#24191b':'#312121')
      if(t<-.335||t>.52){
        patch(prev[0][8],prev[1][8],next[1][8],next[0][8],postWash('#474448',.94+.14*Math.sin(5*t)))
        if(i%3===1)rod(next[0][8],next[1][8],.009,'#968577',4)
      }
    }else patch(next[0][0],next[0][6],next[1][6],next[1][0],ebony)
    prev=next
  }
  patch(prev[0][0],prev[0][6],prev[1][6],prev[1][0],ebony)
  for(const u of [-1.94,-1.26,-.47,.31,1.49,2.33]){
    const t=u/L,v=height(t),w=rake(t),b=breadth(t)*.92
    const hue=u===-1.94||u===2.33?silver:border
    rod(at(u,v-.057,w-b),at(u,v-.057,w+b),.032,hue,5)
    if(u>-.5&&u<1.48)continue
    for(const s of [-1,1]){
      const p=w+s*b
      rod(at(u,v,p),at(u,v+.084,p),.015,brass,4)
      drum(X(u),y+v+.075,z+p,.036,.043,.017,shine,6)
    }
  }
  // Hand-forged ferro da prua with six tines, curved blade and counterweight.
  for(let side of [-1,1]){
    const b=side*.022
    patch(at(-4.36,.9,b),at(-4.42,1.37,b),at(-4.33,1.36,b),at(-4.305,.96,b),'#8d8a84')
    patch(at(-4.42,1.33,b),at(-4.53,1.59,b),at(-4.24,1.47,b),at(-4.33,1.29,b),silver)
  }
  rod(at(-4.53,1.59,0),at(-4.24,1.47,0),.019,'#efe2c1')
  for(let i=0;i<6;i++){
    const u=-4.36-i*.006,v=1.055+i*.045
    rod(at(u,v,0),at(u-.104,v+.008,0),.009,silver,4)
  }
  rod(at(4.37,1.05,0),at(4.34,1.21,.01),.024,silver,5)
  // Carved and gilded squabs, rolled arms, and scalloped tops.
  function chair(w){
    const u=.79
    box(X(u),y+.162,z+w,.61,.15,.529,mahogany,velvet)
    box(X(u),y+.31,z+w,.588,.073,.518,'#66202f','#a44b50')
    let last
    for(let j=-5;j<=5;j++){
      const t=j/5,d=w+t*.285,top=.895-.179*t*t
      const l=.993-.107*t*t
      const pts=[at(l,.274,d),at(l+.12,top,d),at(l+.19,top,d),at(l+.069,.271,d)]
      if(last){
        patch(last[0],last[1],pts[1],pts[0],j%2?'#933746':'#7a2436')
        patch(last[1],last[2],pts[2],pts[1],brass)
        patch(last[2],last[3],pts[3],pts[2],j%2?velvet:'#782636')
        rod(last[1],pts[1],.012,shine,4)
      }
      last=pts
    }
    for(const side of [-1,1]){
      const k=w+side*.284
      let p=at(1.018,.726,k)
      for(const [f,b] of [[.875,.551],[.744,.491],[.532,.522],[.433,.583],[.377,.537],[.436,.474],[.477,.311]]){
        const q=at(f,b,k)
        rod(p,q,.025,brass,5);p=q
      }
      drum(X(.423),y+.547,z+k,.044,.051,.031,shine,6)
    }
  }
  chair(-.224);chair(.361)
  // Leave one red velvet seat visible on the outward run.
  figure(X(.776),y+.382,z-.224,2,1.56,null,dir)
  if(dir>0)figure(X(.764),y+.386,z+.361,7,1.62,null,dir)
  // The oar pivots continuously on the fork. Both hands remain attached to
  // the same shaft while the chest leans into the working stroke.
  const ax=2.987,az=.648,ay=.934
  const lock=at(ax,ay,az)
  rod(at(ax,.463,.491),lock,.043,'#a97446',6)
  rod(at(ax,.841,.612),at(ax+.07,1.017,.718),.025,'#cf9758')
  rod(at(ax,.934,.636),at(ax-.07,1.035,.568),.024,'#c88d52')
  const pull=Math.cos(a),rise=Math.sin(a)
  const dx=.906+.142*pull,dy=.551+.179*rise,dz=.478+.169*pull
  const shaft=q=>at(ax-dx*q,ay+dy*q,az-dz*q)
  rod(shaft(1.22),shaft(-1.451),.028,'#a76c3b',7)
  rod(shaft(-1.94),shaft(-1.38),.039,'#9e632f',6)
  const cap=shaft(-1.93),neck=shaft(-1.43)
  for(const s of [-1,1]){
    const p=[cap[0],cap[1]+s*.073,cap[2]+s*.056]
    const q=[neck[0],neck[1]+s*.047,neck[2]+s*.026]
    patch(cap,p,q,neck,s>0?'#d09259':'#8f572d')
    rod(p,q,.011,'#b88047',4)
  }
  const fx=2.688,fy=.433,fz=.059,fh=1.694
  const hand=q=>{
    const [a,b,c]=shaft(q)
    return [(a-X(fx))*dir*100/fh,(b-y-fy)*100/fh,(c-z-fz)*dir*100/fh]
  }
  figure(X(fx),y+fy,z+fz,16,fh,phase,dir,{
    bend:.402+.179*pull,
    hands:dir<0?[hand(.867),hand(1.044)]:[hand(1.044),hand(.867)]
  })
}
