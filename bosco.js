// Needle clusters painted onto whorls of pitched branches. Trunks, branch
// tips, strings of lights, gilded stars and curled ribbons exist in volume.
function winterBrushes(){
 for(let style=0;style<4;style++)texture('spray'+style,512,384,(c,w,h)=>{
   const rng=randomStream(5297+style*17),r=()=>rng()-.5
   const {line,fill,dot,path}=brushes(c,w,h,512,384)
   const ever=style===0
   const pine=ever?['#162117','#2c3922','#384326','#485334','#798046','#6c6f41']:
     style===3?['#263b39','#344745','#44504e','#59605b','#7c7c65','#495750']:
     ['#283936','#344943','#3d5146','#536354','#667058','#485744']
   const snowColor=['#aea99c','#c7cac3','#dfdfd6','#faf6ea','#fffcef']
   const ax=239+r()*40
   path([5,0,506,0,451,126,294,252,153,217,20,132],pine[0])
   function vein(x,y,X,Y,d,key){
     const snow=key>.58
     const A=X-x,B=Y-y
     const a=Math.atan2(B,A),m=Math.hypot(A,B)
     c.save();c.translate(x,y);c.rotate(a)
     const ink=pine[~~(rng()*3)],dark=pine[0]
     path([-2,-d*.43,m*.68,-d*.29,m,0,m*.62,d*.41,0,d*.42],ink,dark,1.71)
     for(let i=0;i<18;i++){
       const t=i/18,u=t*m,v=Math.sin(t*4.2)*3
       for(const s of [-1,1]){
         const l=d*(1-.58*t)*(.68+rng()*.63)
         const color=pine[Math.floor(rng()*5.89)]
         line(dark,3.23,u,v,u+l*.98,v+s*l*.64)
         line(color,2.42,u+.9,v+1,u+l,v+s*l*.72)
         if(rng()<.44)line(color,1.83,u,v+1,u+l*1.44,v+s*l*.37)
       }
     }
     if(snow){
       let end=0,drift=0
       for(let j=0;j<9;j++){
         const pos=m*(j+1)/10
         const t=d*(1-j*.066)*(.48+.47*rng())
         const u=drift+r()*d*.27
         line(snowColor[0],t+3,end,drift+3,pos,u+4)
         line(snowColor[1],t+1,end,drift,pos,u+1)
         line(snowColor[2],t*.76,end,drift-1,pos,u-1)
         line(snowColor[3],t*.45,end,drift-3,pos,u-3)
         dot(pos,u-4,t*.24,snowColor[4]);end=pos;drift=u
       }
     }
     c.restore()
   }
   for(let k=0;k<11;k++){
     const f=k/10,x=(f-.5)*436+ax,y=313-Math.abs(f-.5)*171+33*r()
     const xx=ax+(x-ax)*.72
     line(pine[0],14,xx,4,x,y)
     for(let j=0;j<13;j++){
       const t=j/13,u=mix(xx,x,t),v=y*t+18*r()
       const side=j%2?1:-1
       const L=41+32*r()+19*(1-t)
       const snowChance=style===0?.063:style===1?.41:style===2?.78:.52
       vein(u,v,u+L*(side*.85+r()*.62),v+43+rng()*29,17+rng()*10,rng()<snowChance?1:0)
     }
     vein(x,y-22,x+15*r(),y+37,22,style===2?.88:.45)
   }
   if(ever){
     for(let k=0;k<68;k++){
       const x=rng()*512,y=30+236*rng()-Math.abs(x-256)*.19
       dot(x,y,1+rng()*3.8,k%4?'#e5be7077':'#efddaa')
     }
   }
 })
 // An opaque woodcut trunk that is still visible through the branch gaps.
 texture('bark',128,384,(c,w,h)=>{
   const {line,fill}=brushes(c,w,h,128,384),rng=randomStream(3716)
   fill(0,0,128,384,'#593e2c')
   for(let i=0;i<170;i++){
     const x=rng()*128,y=rng()*384
     line(i%3?'#3b302bb0':'#b1876487',.4+rng()*3,x,y,x+3,y+22,x+2,y+89*rng())
   }
 },true)
}
function winterCrown(x,y,z,h,width,levels,sectors,style,rng,fog=0){
 const pm=style===0?0:7
 for(let a=0;a<levels;a++){
   const u=a/levels,base=.074+u*.847
   const drop=Math.min(.992-base,style===0?(1.37+.54*(1-u))/levels+.067:1.02/levels+.054*(1-u)+.027)
   const start=a*2.39+.6*rng()
   const R=width*Math.pow(1-u,.768)*(style===0?.94+.118*rng():.83+.31*rng())
   const knots=[]
   for(let j=0;j<sectors;j++){
     const phi=start+(j+rng()*.198)*TAU/sectors
     const X=R*Math.cos(phi),Z=R*Math.sin(phi)
     const n=.86+.327*rng(),r=.518+.213*rng()
     const lower=y+h*(base-.063/levels-.032*rng())
     const upper=y+h*(base+drop)+(.51-rng())*h*.031
     const d=clamp(.044+(1-u)*(style===0?.273:.155))
     knots.push([[x+d*X,upper,z+d*Z],[x+X*n,lower,z+Z*n],
       [x+r*X,lower+h*drop*.42,z+r*Z]])
   }
   for(let j=0;j<sectors;j++){
     const [A,D,P]=knots[j],[B,C,Q]=knots[(j+1)%sectors]
     const shade=(.876+.223*rng()+u*.063)*(.95+.076*Math.cos(start+TAU*j/sectors))
     const cl=[shade*(1-.054*fog),shade*(1-.026*fog),shade*(1+.016*fog)]
     if(style===2){
       // Snow tufts a hand's breadth above the dark lower edge of a bough.
       // Keep the ends clear of one another. Light shows between the whorls.
       const at=(k,H,u)=>[x+k*(D[0]-x)+u*(C[0]-D[0]),H,z+(D[2]-z)*k+u*(C[2]-D[2])]
       const k=h/levels,inner=at(.056,D[1]+k*.816,.025)
       const edge=(u,v,w)=>at(u,D[1]+k*v,w)
       const X=edge(.423,.293,-.171),Y=edge(.423,.293,.176)
       const T=edge(1.097,.133,.114),U=edge(.887,.067,-.061)
       const L=edge(.707,.139,-.301),M=edge(.707,.166,.277)
       const ink='#182a24'
       quad(inner,L,U,M,'solid',ink,7)
       quad(inner,X,L,T,'spray1',[.739,.832,.792],pm)
       quad(inner,T,M,Y,'spray2',[.731,.829,.778],pm)
       const cap=(r,w=.9)=>cl.map(v=>v*r*w)
       quad(edge(.141,.734,.048),X,edge(.696,.222,-.247),T,'solid',cap(1.06),7)
       quad(edge(.141,.734,.048),T,edge(.674,.231,.224),Y,'solid',cap(1.12),7)
       quad(edge(.398,.479,.042),edge(.783,.297,-.123),T,edge(.812,.257,.158),'solid',cap(1.12,1),7)
       const E=edge(.147,.656,.032)
       quad(E,edge(1.003,-.067,-.39),edge(1.18,.037,.136),edge(.934,.067,.458),'spray1',cap(.647),pm,[.097,.294,.943,.988])
       if(a<levels-1)continue
     }
     if(style!==0){
       // Narrow at the crotch, flare into individual secondary branchlets.
       const mid=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t))
       const ct=mid(C,D,.43+.135*rng()),cx=x+(ct[0]-x)*1.26,cz=z+(ct[2]-z)*1.26
       const root=mid(A,B,.5),tip=[cx,ct[1]+h*(.013-.027*rng()),cz]
       const near=mid(root,tip,.69)
       near[1]+=h*drop*.087
       const snowKind=style===3?'spray3':(rng()<(style===2?.187:.49)?'spray1':'spray2')
       const ink=c=>cl.map((q,i)=>q*c*(i===2?1.017:1))
       if(levels>6){
         quad(A,B,Q,P,snowKind,ink(.856),pm,[0,0,1,.491])
         quad(P,near,tip,D,snowKind,cl,pm,[.032,.4,.535,.986])
         quad(near,Q,C,tip,snowKind,ink(1.04),pm,[.422,.406,1,1])
         // Snow lies on the branch in short broken scallops.
         const u=mid(P,Q,.3)
         quad(mid(A,B,.57),mid(B,Q,.3),mid(near,C,.37),mid(u,D,.37),'spray2',ink(1.231),pm)
         if(a%2===0)quad(mid(A,B,.24),mid(A,B,.76),tip,mid(D,tip,.3),'spray1',ink(.803),pm)
       }else{
         quad(A,B,mid(C,tip,.53),mid(D,tip,.53),snowKind,cl,pm)
       }
       continue
     }
     const kind='spray0'
     if(levels>7||h>7&&levels>5){
       quad(A,B,Q,P,kind,cl,pm,[0,0,1,.566])
       quad(P,Q,C,D,kind,cl,pm,[0,.566,1,1])
       if(h>3){
        const W=.031*h*(.93-u*.63)
        const t=start+TAU*(j+.5)/sectors,r=R*(1.04+.094*Math.cos(j*2.46+a))
        const tip=(u,v)=>[x+r*Math.cos(t)-Math.sin(t)*u*W,(C[1]+D[1])*.5+W*v,z+r*Math.sin(t)+Math.cos(t)*u*W]
        quad(P,Q,tip(.93,-.208),tip(-.91,-.208),kind,cl.map(v=>v*1.19),pm)
        if((a+j)%3===1)quad(P,Q,tip(.764,.53),tip(-.77,.53),'spray1',cl.map(v=>v*.957),pm,[0,.32,1,1])
       }
     }else quad(A,B,C,D,kind,cl,pm)

   }
 }
}
function silkBow(x,y,z,size,yaw=0,shade=1){
 const sa=Math.sin(yaw),ca=Math.cos(yaw)
 const point=(u,v,w)=>[x+size*(u*ca-w*sa),y+v*size,z+size*(w*ca+u*sa)]
 const fabric=(col,k)=>tint(col).map(v=>v*shade*k)
 for(const s of [-1,1]){
   const at=(a,b,c)=>point(s*a,b,c)
   let last
   for(let j=0;j<=10;j++){
     const t=j/10,v=Math.sin(Math.PI*t),k=Math.sin(t*TAU)
     const u=.021+.459*v**.73,h=.014+.097*v+pulse(t)*.031
     const mid=.086*v+.06*Math.sin(t*Math.PI*.83),z=.106*k
     const now=[at(u,mid+h,z),at(u+.008,mid,z+.028),at(u,mid-h,z)]
     if(last)for(let i=0;i<2;i++)
       quad(last[i],now[i],now[i+1],last[i+1],'solid',fabric(i?'#912431':'#ba2631',.701+.436*v+.137*k))
     last=now
   }
   function pulse(t){return Math.cos(6.28*t)}
   last=null
   for(let j=0;j<=7;j++){
     const t=j/7,u=.037+t*.193+.048*Math.sin(t*7+s),v=-.573*t
     const w=.051+.041*t,Z=.054*Math.cos(t*TAU)-.03
     const now=[at(u-w,v-.026*t,Z),at(u,v+(j===7?.079:0),Z+.031),at(u+w,v-.013*t,Z)]
     if(last)for(let i=0;i<2;i++)quad(last[i],last[i+1],now[i+1],now[i],'solid',fabric(i?'#a91d29':'#741824',1+.23*Math.sin(7*t)))
     last=now
   }
 }
 gem3(...point(0,0,.078),size*.119,'#b2282a')
 gem3(...point(-.024,.03,.172),size*.033,'#f2c887')
}
function festoon(a,b,drop,density=1,yaw=0){
 const rng=randomStream(Math.round(341+a[0]*347+b[1]*621+drop*521))
 const n=Math.max(14,Math.round(Math.hypot(a[0]-b[0],a[2]-b[2])*density*7.4))
 let old
 for(let j=0;j<=n;j++){
  const t=j/n,point=a.map((v,k)=>mix(v,b[k],t)-(k===1?Math.sin(t*Math.PI)*drop:0))
  if(old)beam(...old,...point,.082,'#344229',4)
  old=point
  for(let k=0;k<4;k++){
    const [x,y,z]=point.map(u=>u+.159*(rng()-.5))
    gem3(x,y,z,(.064+rng()*.061)/density,k===0&&j%4===0?'#f6ead6':k%2?'#223221':'#43512c')
  }
  if(j%2===0)gem3(point[0]-.084*Math.sin(yaw),point[1]-.04,point[2]+.083*Math.cos(yaw),.053,j%6?'#ad1e23':'#ffdf8b',j%6?0:3)
 }
}

// Winter lime trees. Lighter caps face the sky on the larger, shallow forks.
function winterLime(x,y,z,h,w=1,seed=81){
 const rnd=randomStream((x*1351+z*7924+h*237+seed)|0)
 const grain=['#3f342d','#635343','#95806b','#765e47','#a08b6f']
 const bend=(a,len,phi,elev,thick,level)=>{
   const across=len*Math.cos(elev)
   const b=[a[0]+across*Math.cos(phi),a[1]+Math.sin(elev)*len,a[2]+across*Math.sin(phi)]
   const c=grain[~~(rnd()*4)]
   beam(...a,...b,thick,c,level<2?4:6)
   if(thick>.015&&elev<1.23&&rnd()<.716){
    const m=[a[0],a[1]+.84*thick,a[2]],n=[b[0],b[1]+.84*thick,b[2]]
    beam(...m,...n,thick*.458,snow,4)
   }
   if(!level)return
   const forks=rnd()>.73?3:2
   for(let k=0;k<forks;k++){
     const dir=phi+(k?1:-1)*(.42+rnd()*.83)
     const branch=clamp(elev+(rnd()-.47)*1.103,-.214,1.43)
     bend(b,len*(.526+.26*rnd()),dir,branch,thick*.615,level-1)
   }
 }
 drum(x,y,z,h*.023,h*.433,h*.011,'#574638',7,'bark')
 for(let k=0;k<7;k++){
   const elev=.47+rnd()*.946
   bend([x,y+h*(.243+k*.031),z],h*(.173+.071*rnd())*w,k*2.43,elev,.0111*h,h>7?4:3)
 }
 if(y<.5)shadow(x,y,z,h*.57,h*.316,.416)
}
function ironLantern(x,y,z,k=1,yaw=0){
 const s=Math.sin(yaw),c=Math.cos(yaw)
 const p=(a,b,t)=>[x+k*(a*c+t*s),y+k*b,z+k*(t*c-a*s)]
 const line=(a,b,r,col='#36281e')=>beam(...p(...a),...p(...b),r*k,col,6)
 line([0,0,0],[0,0,.793],.026)
 line([0,-.31,0],[0,0,.489],.023)
 line([0,.177,.002],[0,.109,.388],.014)
 line([0,.109,.388],[0,-.022,.533],.014)
 const a=p(0,-.179,.637),r=.21*k
 for(const [u,b,v,w,color] of [[-.386,.044,.72,.77,umber],[-.342,.36,.68,1,'#ffdf92'],[.016,.059,1.19,1.19,'#37261a'],[.075,.116,1.135,.216,'#694736'],[.186,.092,.16,.159,'#8e5a29']])
   drum(a[0],a[1]+u*k,a[2],r*v,b*k,w*r,color,6)
 for(let i=0;i<6;i++){
   const u=.2*Math.sin(i*TAU/6),v=.2*Math.cos(i*TAU/6)
   line([.721*u,-.536,.637+v*.721],[u,-.159,.637+v],.0162)
 }
 const X=origin[0]+a[0],Z=origin[2]+a[2]
 animate((t,cam)=>{
   if(isVisible(...a,1.43*k))face(a[0],a[1]-.886*k,a[2],1.478*k,1.478*k,'glow',1,5,Math.atan2(cam.x-X,cam.z-Z))
 })
}
