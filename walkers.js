// Blocking in metres, relative to each district's landmark. A row is a group
// [centre x, z, signed speed, costumes from left to right, half journey, z drift].
// Their coordinates are continuous in world time, even away from the film camera.
function crowd(n,cx,z0,span,depth,ground=0,pace=.85){
  const districtId=sites.findIndex(([x,z])=>x===origin[0]&&z===origin[2])
  const r=randomStream(Math.round(12347+districtId*7103+cx*401+z0*97+ground*380))
  const s=Math.sign(cx)||1
  // Preserve the shared city's seeded stream: the old scatter sampled seven
  // parameters and a coin flip for each group, then three more for a companion.
  for(let i=0;i<n;i++){
    for(let k=0;k<7;k++)rand()
    if(rand()<.51){rand();rand();rand()}
  }
  function routes(){
    if(!pace)return [[cx,z0,0,[Math.floor(r()*14)]]]
    switch(districtId){
      case 0: // Keep the nave axis open down to the tree. Lamps stand at |x| = 9.1.
        if(z0===10)return [[-9.2,12,.6,[8,4]],[-4.3,17,.57,[11]],[-.85,11,.65,[0,1]],
          [3.6,19,.69,[5,15]],[9.1,13,.56,[3,9]]]
        if(z0===22)return [[s*6.1,29,-s*.49,s<0?[1,7]:[10],1.65],
          [s*7.1,43+s*2,s*.34,s<0?[4]:[9,2],1.05],
          [s*5.7,59+s*1.7,-s*.59,s<0?[3,11]:[12],2.25,.46*s],
          [s*7.7,70-s,s*.42,s<0?[5]:[8,0],1.6]]
        if(z0===46)return [[-2.8,49,.51,[6,14],1.5],[2.5,52,.49,[1],1.75]]
        if(z0===80)return [[s*6.8,81.4-s*.5,-s*.66,s<0?[4,1]:[2,3],2.35]]
        if(z0>=90)return [[-6.018,z0+.31,.828,[7,1],4.32,.048],[5.98,z0+.496,-.87,[3,2],4.42,-.077]]
        break
      case 1: // Stay landward of the water and outside the bridge, fir and lanterns.
        return [[s*10.95,1.56,s*.62,s<0?[0,2]:[4],1.85],
          [s*6.856,4.093,-s*.55,s<0?[7,5]:[9,1],1.1],
          [s*15.45,1.27,s*.76,s<0?[3]:[12,5],1.21]]
      case 2: // The middle of the meadow is kept for the dog walks and toboggans.
        if(depth<0)return []
        if(z0===1)return [[-12.62,6.28,.722,[12,2]],[-6.35,2.68,.76,[5],1.781],
           [8.92,2.614,.751,[3,11],2.02],[11.79,6.18,.84,[7,9],2.719]]
        return [[4.34,5.32,-.7,[6,1],2.46],[9.39,9.07,-.645,[3,5],2.1]]
      case 3: // Couples enter from opposite sides in front of the arcades.
        if(cx!==0)return [[s*6.87,2.23,-.63,s<0?[0,2]:[12,1],2.25],
          [s<0?-9.85:3.55,1.01,0,s<0?[6]:[4]],
          // Rear doors open on a second street between the residential blocks.
          [s*9.75,-15.46,s*.91,s<0?[5,10]:[12],5.71],
          [s*17.35,-21.11,-s*.77,s<0?[0]:[6,15,1],6.44],
          [s*2.68,-18.02,-s*.68,s<0?[7,2]:[11],1.81,.45*s]]
        if(z0<6)return [[-1.91,6.63,.84,[4,9]], [1.15,5.63,-.84,[13]]]
        return [[-4.391,14.382,.819,[0,1],5.67,-.07],[4.538,13.819,-.897,[3,2],5.84,.067]]
      case 4:
        if(z0<4)return [[-7.04,2.68,.69,[0,13,4]],[5.92,2.5,-.63,[5]], [8.57,3.58,-.68,[3,9]],
          [-14.2,-17.63,.74,[12,1],5.44],[-22.44,-22.15,-.81,[0],5.87],
          [18.47,-17.54,-.69,[8,7],3.55],[24.58,-21.3,.81,[6],6.45]]
        if(z0<9)return [[-.395,10.41,.79,[4,13,1,2],6.11,.017],[2.74,5.129,-.85,[7,10],5.51,.092]]
        return [[-3.218,15.866,.842,[11,9],6.4,.026],[4.411,15.194,-.859,[2,0],6.2,-.033]]
      case 5: { // Four return landings and the hilltop. romanWalkers owns the square and front steps.
        const side=Math.round(ground)%2?1:-1
        if(n===2)return [[cx-1.7,z0+depth*.37,side*.87,[7],.64],
          [cx+1.32,z0+depth*.6,side*.83,[2],.65]]
        return [[-span*.3,z0+.96,side*.72,[3,1],.71],[.18,z0+.3,side*.91,[4],.71],
          [span*.299,z0+.89,side*.73,[11],.65]]
      }
      case 6:
        if(z0===22)return [[s*9.25,25,-s*.54,[3,13]], [s*13.61,32,s*.58,[4]]]
        if(z0===7)return [[-13,10,.72,[8]],[-5.52,16,.49,[3,11]],[2.13,11,.58,[1]],
            [9.84,12,.67,[12,5]], [-4.07,31,-.56,[7]],[2.04,28,-.57,[10,14]]]
        break
    }
    // New districts get staggered walking lanes with no modulo teleporting.
    return Array.from({length:n},(_,i)=>[cx+((i+.5)/n-.5)*span,z0+depth*(.15+.7*r()),
      .67,[Math.floor(r()*14)],Math.min(4,span/n*.4)])
  }
  const mid=districtId<0?17:(cuts[districtId]+cuts[districtId+1]-1)/48
  const road=routes().flatMap(([x,z,v,ids,run=3.55,slope=0],group)=>{
    let idle=ground>0?(x<0?1.12:2.04):-1.57+.31*(r()-.5)
    if(districtId===6&&n===1)idle=s>0?.11:3.04
    const browse=run<.79||!v
    // Keep slow couples together but let their lengths of stride differ.
    // Short marks at shop counters are standing customers.
    const velocity=Math.sign(v)*Math.min(1.36,Math.max(.678,Math.abs(v)*pace*1.12))
    const bob=(r()-.5)*.44
    return ids.map((id,i)=>{
      const h=(districtId===3||districtId===4?1.057:1)*[1.824,1.666,1.678,1.843,1.714,1.685,1.777,1.841,1.66,1.762,1.724,1.698,1.824,1.666,1.143,1.222][id]+.043*(r()-.5)
      const seed=r()*64+.613*i+id
      const off=i-(ids.length-1)*.5
      // A companion walks diagonally abreast, with enough lateral clearance
      // for a swinging shopping bag. Keep their lanes staggered across a cut.
      const wide=districtId===0&&z>=90,highStreet=(districtId===3||districtId===4)&&z>5
      const pairDepth=highStreet?(x<0?-.591:.591):((group+districtId)%2?.69:-.69)
      const lead=wide?.727:highStreet?(ids.length>2?.686:z>10?.536:.468):.454
      const X=x+off*lead,Z=z+off*pairDepth+off*lead*slope
      const a=districtId===1?.009:districtId===0&&z>=90?.054:.021
      const gait=browse?Passi.wait(X,ground+a,Z,idle+off*.391,h,seed):
        Passi.line(X,ground+a,Z,run,slope,velocity,h,seed,bob+off*.278)
      const glance=ids.length===2?Math.sign(-off*pairDepth):0
      return {gait,id,seed,glance,X,Z,run}
    })
  })
  animate((t,cam)=>{
    for(const a of road){
      if(!isVisible(a.X,ground+.94,a.Z,1.65+a.run*1.35))continue
      const p=a.gait(t-mid)
      p.turn+=a.glance*Math.cos(p.yaw)*.266*(.56+.44*Math.sin(t*1.85+a.seed))
      paintWalker(p,a.id,cam)
    }
  })
}
