// The two gondolas share a path calculation with the reflected-water shader.
// The returned azimuth is relative to the original handedness of the boat.
function barca(t,j){
 const v=j?.976:.742,side=j?-1:1,u=(t-5)*v/36
 const speed=Math.cos(u),turn=clamp((.19-speed)/.38)
 return {x:(j===0?-5.247:.439)+36*side*Math.sin(u),
   z:(j?23.114:16.397)+2.15*(1-speed)*(j?1:-1),
   k:j?.92:.984,side,phase:(t*.37+j*.41)%1,
   yaw:Math.PI*turn*turn*(3-2*turn)*Math.sign(Math.sin(u))}
}
function boatTraffic(t){
 for(let j of [0,1]){
   const {x,z,k,side,yaw,phase}=barca(t,j)
   if(!isVisible(x,.3,z,6))continue
   const ranges=new Map(Array.from(live.groups.values(),m=>[m,m.verts.length]))
   gondola(x,-.9+Math.sin(t*2.1+j)*.044,z,phase,side)
   const c=Math.cos(yaw),s=Math.sin(yaw)
   for(const m of live.groups.values()){
     const v=m.verts
     for(let i=ranges.get(m)||0;i<v.length;i+=9){
       const dx=v[i]-x-origin[0],dz=v[i+2]-z-origin[2]
       v[i]=x+origin[0]+k*(dx*c+dz*s)
       v[i+2]=z+origin[2]+k*(-dx*s+dz*c)
       v[i+1]=-.9+(v[i+1]+.9)*(.906+.083*j)
     }
   }
 }
}
function venezianQuay(){
 const rng=randomStream(26963),chalk='#eee6d9',granite='#bda993'
 texture('bricola',256,448,(c,w,h)=>{
    const {line,dot,fill}=brushes(c,w,h,256,448)
    fill(0,0,256,448,'#80624c')
    for(let i=0;i<1300;i++){
      const x=256*rng(),y=448*rng()
      line(i%2?'#39251568':'#dcb08c75',1+4*rng(),x,y,x+1,y+45*rng())
    }
    for(let j=0;j<1058;j++)dot(rng()*256,75*rng(),2+7*rng(),'#22191038')
 },true)
 texture('salsedine',1408,320,(c,w,h)=>{
    const {line,dot,fill}=brushes(c,w,h,1408,320)
    const stone=['#8d8072','#a49583','#a6917d','#9d8d77','#7b7367']
    fill(0,0,1408,320,'#534939')
    for(let j=0;j<4;j++){
      for(let i=-1;i<8;i++){
        const x=(i+j%2*.5)*176,y=80*j
        fill(x+1.5,y+3,172,75,stone[~~(5*rng())])
        line('#e3dac8cd',3.36,x+3,y+4,x+171,y+4)
      }
    }
    const g=c.createLinearGradient(0,0,0,320)
    g.addColorStop(.06,'#7e654d35');g.addColorStop(.34,'#6d483460')
    g.addColorStop(.54,'#2d311cb7');g.addColorStop(.89,'#161916f1')
    fill(0,0,1408,320,g)
    for(let j=0;j<8660;j++){
      const x=1408*rng(),y=320*rng(),r=.5+rng()**3*12
      dot(x,y,r,j%2?'#2614193b':y>152?'#877e452d':'#f7deb534')
      if(y<58&&j%6===0)line('#654d3c25',1+9*rng(),x,y,x+5,y+134*rng())
    }
 },true)
 for(const s of [-1,1]){
   // Wide steps on alternate stretches of the quay, down into the water.
   for(let j=0;j<19;j++){
     const a=3.51+3.25*j+(j===0?.958:0),b=3.51+3.25*j+3.241
     const X=s*(a+b)/2,steps=(s===-1?j%5===2:j%7===3)
     const D=steps?.04:.786
     box(X,-1.27,5.4+D*.5,b-a,1.165,D,'#62554a',chalk)
     face(X,-1.154,5.424+D,b-a,1.035,'salsedine',1,0,0,[0,0,1,1])
     box(X,-.178,5.384+D*.5,b-a,.199,D+.061,granite,snow)
     if(steps)for(let i=0;i<6;i++){
       box(X,-1.135,5.449+i*.197,b-a-.044,1.061-.154*i,.315,i<4?'#6d624f':'#38372c',i===0?snow:i<3?'#d2c2ae':'#858470')
     }
     if(j%3===0)drum(X,.03,5.834,.093,.117,.151,'#453124',8)
   }
   // Tapered landing around each end of the bridge.
   const r=.923
   for(let j=0;j<18;j++){
     const pt=(j,y,d=0)=>{
       const a=j*Math.PI/36
       return [s*(3.54+r-(r+d)*Math.cos(a)),y,5.29+(r+d)*Math.sin(a)]
     }
     quad(pt(j,-.159),pt(j+1,-.159),pt(j+1,-1.18),pt(j,-1.18),'salsedine',1,0,[j/48,0,(j+1)/48,1])
     quad(pt(j,.042,.077),pt(j+1,.042,.077),pt(j+1,-.173,.077),pt(j,-.173,.077),'solid',j%2?granite:'#d0bfae')
     quad(pt(j,.054,.079),pt(j+1,.054,.079),[s*4.485,.054,5.29],null,'solid',chalk)
   }
   for(let j=0;j<6;j++){
     const x=s*(6.628+j*3.873+.29*rng()),h=1.074+.291*rng(),z=6.43+.128*rng()
     drum(x,-1.231,z,.099,h+1.231,.073,'#f5f0df',9,'bricola')
     for(let y of [-.722,.682,.741])drum(x,y,z,.109,.046,.111,'#43372c',8)
     drum(x,h,z,.092,.048,.091,cream,9)
     if(j%3===0){
       beam(x,.589,z,x+.11,.31,z-.568,.022,'#af9672')
       beam(x+.11,.31,z-.568,x+.536,.092,z-1.21,.022,'#ae926b')
     }
   }
 }
 for(let j=0;j<2;j++){
   // Mooring poles painted in two intertwined helices.
   const X=10.162+j*1.253,Z=6.932
   const pt=(i,h)=>[X+.091*Math.sin(i*Math.PI*.25+h*5),h,Z+.091*Math.cos(i*Math.PI*.25+h*5)]
   for(let k=0;k<38;k++){
     const a=k*.084-.996
     for(let i=0;i<8;i++)quad(pt(i,a),pt(i+1,a),pt(i+1,a+.084),pt(i,a+.084),'solid',i<4?'#345268':cream)
   }
   drum(X,2.182,Z,.119,.153,.011,'#ac8747',8)
 }
}
function ponte(){
 const milk='#f6ebd8',grey='#ab9887',soft='#decfba',deep='#795d48'
 const height=u=>.074+1.404*(1-Math.min(1,Math.max(0,Math.abs(u)-1.136)/3.775))
 const arch=u=>{
   // The clear opening corresponds to the actual gap between the quays.
   const h=Math.abs(u)/3.484
   return h>=1?-.896:-.893+2.024*Math.sqrt(1-h*h)
 }
 const n=44
 for(let i=0;i<n;i++){
    const X=(i-n*.5)*9.858/n,U=X+9.858/n
    const A=arch(X),B=arch(U),T=height(X),Y=height(U)
    const M=(X+U)*.5,H=height(M)
    const crown=x=>.058*Math.cos(x*.732)+.003
    for(let Z of [1.073,3.541]){
       const d=Z>2?1:-1
       const P=(x,h,r=0)=>[x,h,Z+d*r]
       const line=(a,b,k,c)=>beam(...a,...b,k,c,5)
       quad(P(X,T),P(U,Y),P(U,B),P(X,A),'solid',postWash(soft,i%2?1:.946))
       line(P(X,A,.017),P(U,B,.017),.057,deep)
       line(P(X,A+.099,.046),P(U,B+.099,.046),.063,soft)
       line(P(X,T-.041,.073),P(U,Y-.041,.073),.051,grey)
       line(P(X,A+.159,.081),P(U,B+.159,.081),.053,milk)
       line(P(X,T+.039,.096),P(U,Y+.039,.096),.089,milk)
       line(P(X,T+.185,.069),P(U,Y+.185,.069),.049,grey)
       if(i%2===0)line(P(X,A+.135,.024),P(X,T-.122,.024),.009,deep)
       const base=P(M,H+.193,.052)
       if([0,6,16,27,37,43].includes(i)){
          box(M,H,Z,.224,.89+crown(M),.309,'#c7af96',milk)
          box(M,H+.719+crown(M),Z,.268,.169,.382,grey,milk)
       }else{
          for(const [y,h,r,q] of [[0,.066,.091,.073],[.058,.177,.079,.045],[.233,.108,.046,.082],[.345,.156,.081,.049],[.494,.092,.059,.085]])
             drum(base[0],base[1]+y*(1+crown(M)/.585),base[2],r*.92,h*(1+crown(M)/.585),q*.93,i%2?soft:milk,7)
       }
       line(P(X,T+.778+crown(X),.062),P(U,Y+.778+crown(U),.062),.067,grey)
       line(P(X,T+.861+crown(X),.059),P(U,Y+.861+crown(U),.059),.071,milk)
    }
    const Z=1.076,V=3.538
    // Solid transverse risers follow the run of the stone-stringer courses.
    if(H>.231){
      box(M,H-.132,2.302,U-X+.009,.121,2.377,'#b29782',cream)
      box(M,H-.017,2.302,U-X+.007,.028,2.398,'#cdb397',snow)
    }
    quad([X,T-.131,Z],[U,Y-.131,Z],[U,Y-.131,V],[X,T-.131,V],'solid',soft)
    quad([X,A,Z],[U,B,Z],[U,B,V],[X,A,V],'solid',i%2?'#655044':'#6c584d')
 }
 for(let s of [-1,1]){
    const X=s*4.722
    box(X,-.016,2.311,.83,.189,2.692,grey,cream)
    box(X+s*.464,-.039,2.311,.373,.112,2.721,grey,cream)
    for(let z of [1.086,3.53])box(s*4.904,0,z,.371,1.023,.387,'#d1bfa7',cream)
 }
}


function fondamentaLamp(x,z){
 const iron='#2a3731',bronze='#604d38'
 romanLamp(x,.046,z,.864)
 for(let s of [-1,1]){
   const P=(a,b,c=0)=>[x+a*s,b,z+c]
   let last=P(.016,2.383)
   for(let j=1;j<=9;j++){
     const t=j/9,a=t*Math.PI/2,Q=P(.496*Math.sin(a),2.383+.415*(1-Math.cos(a)))
     beam(...last,...Q,.029,iron,6);last=Q
   }
   beam(...P(.041,2.775),...P(.56,2.775),.027,bronze,5)
   beam(...P(.489,2.71),...P(.489,2.932),.038,bronze,6)
   const X=x+s*.494
   drum(X,2.818,z,.178,.059,.172,iron,6)
   drum(X,2.877,z,.117,.257,.169,'#ffdf99',6)
   drum(X,3.135,z,.196,.057,.201,iron,6)
   drum(X,3.191,z,.181,.131,.029,bronze,6)
   gem3(X,3.361,z,.049,'#af8257')
   for(let j=0;j<6;j++){
     const u=Math.sin(j*TAU/6),v=Math.cos(j*TAU/6)
     beam(X+.117*u,2.875,z+.117*v,X+.171*u,3.156,z+.171*v,.013,iron)
   }
 }
}
function lagoonWalls(){
 const white='#f0e4d5',warm='#d4b69e',slate='#533f37',linen='#e9d8c5',fawn='#aa8f73'
 function filigree(wall,u,y,t,r,petals){
   const {p,rod}=wall
   const point=(i,d)=>{const a=TAU*i/32,s=(1+.279*Math.cos(a*petals))*r+.009
     return p(u+s*Math.cos(a),y+s*Math.sin(a),t+d)}
   for(let j=0;j<32;j++){
     beam(...point(j,0),...point(j+1,0),.031,white,5)
     const a=j*Math.PI/16,b=(j+1)*Math.PI/16
     rod(u+r*1.374*Math.cos(a),y+r*1.374*Math.sin(a),t-.013,u+r*1.374*Math.cos(b),y+r*1.374*Math.sin(b),t-.013,.026,fawn,4)
   }
   for(let s of [-1,1])rod(u+s*r*.76,y-r*.76,t-.037,u-s*r*.76,y+r*.76,t-.037,.012,'#5c5045',4)
 }
 const f=cityWall(11.5,0,0,0)
 const {p,rod,block,surface,ledge}=f
 // Pink and ivory corner quoins wrap around the return face.
 for(let s of [-1,1]){
   const g=cityWall(11.5+8*s,0,-6,s>0?1:3)
   for(let i=0;i<44;i++){
     const u=i%2===0?.598:.361,c=i%3===1?'#ce9a84':i%2===0?'#f7e4cc':'#ebc4ae'
     const y=i*.471+.168
     block(s*(8-u/2),y,.061,u,.466,.157,c)
     g.block(-s*(6-u/2),y,.069,u,.466,.159,c)
   }
 }
 for(let i=0;i<3;i++){
   const level=15.98-4.94*i
   for(let s of [-1,1]){
     const x=6.537*s
     for(let t of [-1,1]){
       rod(x+t*.541,level+.611,.065,x+t*.541,level+3.011,.065,.039,white,5)
       for(let k=0;k<7;k++){
        const pt=j=>p(x+t*.56*(1-(j/7)**1.6),level+3.01+.929*j/7,.101)
        beam(...pt(k),...pt(k+1),.069,white,5)
       }
     }
     block(x,level-.041,.343,1.384,.116,.715,linen,white)
     if(i===1)ironLantern(...p(x+.938*s,level+1.43,.054),.729)
     block(x,level+3.921,.049,.192,.353,.095,'#e6c1a4',white)
     for(let k=0;k<3;k++){
       const X=x-s*.879
       const y=level+1.111+k*1.151
       for(let d of [-1,1]){
         rod(X,y-.467,.076,X+.294*d,y,.076,.029,'#be9a82')
         rod(X+.294*d,y,.076,X,y+.467,.076,.029,'#efdec9')
       }
     }
   }
   for(let j=0;j<6;j++){
     const X=(j-2.5)*1.6
     if(i>0){
       filigree(f,X,level+3.861,.091,.389,4)
       festoon(p(X-.802,level+.756,.444),p(X+.802,level+.756,.444),.284,1)
     }
     for(let s of [-1,1]){
       const low=i?2.317:2.862
       for(let k=0;k<10;k++){
         const pt=n=>p(X+s*.669*(1-(n*.1)**1.433),level+low+1.031*n*.1,.126)
         beam(...pt(k),...pt(k+1),.066,white,6)
       }
       rod(X+.623*s,level+.811,.102,X+.623*s,level+low,.102,.041,'#dbbf9c',6)
     }
     for(let k=-2;k<=2;k++){
        const u=X+k*.279
        rod(u,level+.029,.409,u,level+.772,.409,.038,white,5)
     }
   }
   for(let [b,t,h,c] of [[-.283,.143,.091,warm],[-.187,.318,.108,white],[-.038,.419,.109,linen],[.776,.461,.066,'#b6997c']])
      ledge(0,level+b,15.918,t,h,c)
 }
 // Traceried roof cresting, finials and sunken roundels over the loggia.
 for(let k=0;k<17;k++){
   const u=16*(k/17-.5),a=u+8/17
   for(let s of [-1,1]){
     rod(u+.469+s*.365,21.124,.053,a,21.849,.052,.053,slate)
     rod(u+.469+s*.407,21.134,.093,a,21.993,.091,.048,white)
   }
   if(k!==0){
     // Pierced quatrefoils and small lanceolate finials, in relief on
     // both sides of the parapet. Their inner holes remain open to the sky.
     filigree(f,a,21.544,.123,.205,4)
     for(const t of [-1,1]){
       rod(a,21.876,.07,a+.173*t,22.095,.094,.046,'#cbb9a6')
       rod(a+.173*t,22.095,.094,a,22.386,.081,.044,white)
       gem3(...p(a+.067*t,22.394,.104),.071,white)
     }
     gem3(...p(a,21.349,.089),.142,linen)
     drum(...p(a,21.876,.087),.116,.254,.017,white,6)
   }
 }
 for(const s of [-1,1]){
   const u=s*7.671
   for(const [Y,H,r,q,col] of [[20.973,.102,.462,.432,white],[21.068,.178,.366,.319,fawn],
     [21.217,1.343,.276,.242,linen],[22.501,.129,.373,.392,white],[22.631,.197,.29,.37,warm],
     [22.827,1.139,.326,.029,linen]])drum(...p(u,Y,-.164),r,H,q,col,8)
   for(let j=0;j<4;j++){
     const a=(j+.5)*TAU/4,X=u+.25*Math.cos(a),Z=-.164+.25*Math.sin(a)
     drum(...p(X,21.267,Z),.063,1.266,.058,white,6)
   }
   gem3(...p(u,23.992,-.164),.078,'#b5976a')
 }
 for(let k=0;k<47;k++)block((k-23)*.336,20.604,.162,.139,.249,.302,'#dfa98f',white)
 ledge(0,20.838,16.224,.427,.161,white)
 for(let j=-2;j<=2;j++){
   filigree(f,j*3.21,5.058,.074,.208,8)
   if(j%2!==0)continue
   const u=j*3.2
   if(j===0)continue
   block(u,.132,.08,1.086,.928,.151,'#574437',linen)
   block(u,.216,.178,.924,.731,.046,'#332f29')
 }
 // Under the bridge a sequence of staggered landings brings the far alley
 // closer. Their detailed backs are visible from the canal's reverse camera.
 for(let s of [-1,1]){
    const g=cityWall(3.458*s,0,-5.987,s>0?3:1)
    for(let j=0;j<3;j++){
      const u=(j-1)*3.759
      g.block(u,5.346,.563,2.769,.236,1.316,'#a98d74',cream)
      g.surface(u,5.595,1.216,2.741,.864,'ironBalcony')
      g.rod(u-1.397,6.438,1.176,u+1.395,6.438,1.176,.049,slate)
      for(let d of [-1,1]){
        g.rod(u+d*1.353,6.438,0,u+d*1.353,6.438,1.214,.039,slate)
        g.rod(u+d*.943,5.33,1.124,u+d*.943,4.506,0,.135,warm,6)
        g.surface(u+d*1.367,5.451,.579,1.123,.053,'solid',linen)
      }
      if(j%2===0)festoon(g.p(u-1.226,6.469,1.231),g.p(u+1.226,6.469,1.231),.478,.859,s*Math.PI*.5)
    }
    for(let j=0;j<5;j++){
       const Z=-12.916-j*4.312
       const a=cityWall(s*(3.621-(j%3)*.308),0,Z,s===1?3:1)
       const high=12.226+1.319*(j%3)
       a.surface(0,0,.461,4.339,high,j%2?'terra':'canal',j%2?[1.03,.838,.792]:[1.093,.957,.851],[.078,0,.597,1],4)
       a.block(0,-.829,.185,4.328,high+.791,.528,'#c08e70',cream)
       a.ledge(0,high-.065,4.53,.789,.153,linen)
       for(let h of [3.815,7.868])a.ledge(0,h,4.347,.602,.053,'#eeddbb')
       if(j%2)ironLantern(...a.p(1,3.39,.504),.966,-s*Math.PI/2)
       a.surface(0,-1.079,.52,4.329,1.17,'salsedine',.984,undefined,4)
    }
 }
 rioPorti()
 storeys(()=>{
 const left=cityWall(-10.516,0,.001,0)
 for(let j=0;j<4;j++)for(let i=0;i<3;i++){
    const u=(j-1.5)*3.5,v=[13.159,8.752,4.296][i]
    const w= i===1?.995:1.217
    festoon(left.p(u-w,v+.067,.496),left.p(u+w,v+.067,.496),.297,.826)
    if(i===0||i===1)left.ledge(u,v-.129,2.447,.472,.101,'#afa089')
 }
 // A canopy at the confectioner's and a trio of terracotta chimney pots.
 openShop(left,5.284,3.315,3.73,-.131,0)
 for(let i=0;i<3;i++){
    const u=-4.69-2.011*i,b=17.643,z=-2.039-(i%2)*1.433
    drum(u,b,z,.213,1.061,.291,'#c59974',6)
    drum(u,b+1.039,z,.344,.108,.339,'#754b37',6)
    drum(u,b+1.149,z,.271,.61,.382,'#bc896c',6)
    drum(u,b+1.769,z,.412,.127,.407,'#9b6a55',6)
 }
 },casaHeight)
}

// Water-side service doors, lifting beams and moorings in the narrow rio.
function rioPorti(){
 const stone='#bea589',terra='#aa7159',cream='#ede0cc',brown='#724734',iron='#473a32'
 for(let s of [-1,1]){
   const wall=cityWall(s*3.266,0,-5.942,s>0?3:1)
   const {p,rod,ledge,surface,block}=wall
   surface(0,-1.214,.032,11.758,1.481,'salsedine',1,undefined,4)
   block(0,.239,-.166,11.736,.104,.584,stone,cream)
   for(let j=-1;j<=1;j++){
      const u=j*3.682
      const door= j===s
      if(door){
        surface(u,-.233,.137,2.571,3.55,'canal',[.786,.871,.844],[.041,1-3.72/17,.209,1],4)
        for(let i=0;i<6;i++){
          const y=.285-i*.183
          block(u,y,.234+i*.133,2.744,.188,.326,i>2?'#575238':'#ab9c8a',i>2?'#797255':cream)
        }
      }else{
        surface(u,.247,.071,3.654,4.572,j===-1?'terra':'roma',[1,.907,.843],[.082,.291,.431,.624],4)
        for(let d of [-1,1]){
          const q=u+1.619*d
          block(q,.571,.096,.213,3.713,.149,'#b68977')
          for(let t=0;t<9;t++)block(q,.538+t*.431,.171,.279,.371,.116,t%2?stone:cream)
        }
      }
      if(j===1)ironLantern(...p(u-1.039,3.031,.221),.778,-s*Math.PI/2)
   }
   for(let j=0;j<4;j++){
      const X=s*(2.136+.086*j),Z=-3.081-2.117*j
      drum(X,-1.057,Z,.124,1.937,.099,'#ead7bc',8,'bricola')
      drum(X,.876,Z,.139,.12,.112,'#55443a',8)
      drum(X,.986,Z,.131,.051,.119,snow,8)
      if(j<3)beam(X,.603,Z,X+s*.087,.624,Z-2.117,.017,'#9a8257')
   }
   // Stepped party walls and projecting bays break the view down the lane.
   for(let j=0;j<3;j++){
     const t=-10.146-8.168*j-1.519*s
     const w=3.291+.513*j
     const a=s*(2.946-j*.618)
     const h=11.746+2.336*Math.sin(s+1.776*j)
     const facade=cityWall(a,0,t,s>0?3:1)
     const d=Math.max(.167,3.64-Math.abs(a))
     const typ=(s>0)===(j===1)?'canal':'terra',ink=j%2?[.974,.839,.756]:[1,.909,.871]
     facade.block(0,-1.173,-d*.5,w,h+1.497,d,j%2?terra:stone,cream)
     facade.surface(0,.073,.048,w,h,typ,ink,typ==='canal'?[.242,0,.51,1]:[0,0,.5,1],4)
     facade.surface(0,-1.121,.096,w,1.262,'salsedine',.996,undefined,4)
     facade.ledge(0,h-.071,w+.241,.422,.159,cream)
     for(let k of [-1,1]){
       const c=cityWall(a+s*d*.5,0,t+w*.5*k,k>0?0:2)
       const u=d*.867
       c.surface(0,.118,.042,u,h-.2,typ,ink,[.181,0,.181+.061*d,1],4)
       c.surface(0,-1.025,.098,u,1.288,'salsedine')
       for(let yy=1;yy<h;yy+=3.372)c.ledge(0,yy,d,.126,.09,cream)
     }
     for(let yy=3.889;yy<h;yy+=3.114)facade.ledge(0,yy,w,.263,.112,cream)
     const u=facade.p(0,3.993,0)
     if(j>0)ironLantern(...u,.962,-s*Math.PI/2)
   }
 }
 storeys(()=>{
 const L=cityWall(-10.5,0,.01,0)
 for(let j=-1;j<=0;j++){
   // A tall green water gate / narrow twin casements, giving the building an
   // older left wing instead of continuing storefronts around every corner.
   const x=-1.784+j*3.5
   L.surface(x,.039,.19,3.342,4.209,'canal',[1.113,1.056,1.079],[.011,.736,.239,1],4)
   for(let i=0;i<2;i++){
      const h=8.819+i*4.383
      L.surface(x,h-.25,.312,3.503,4.109,'fresco',[.996,.962,.933])
      for(let s of [-1,1]){
        const u=x+s*.755
        L.surface(u,h-.071,.337,1.389,3.323,'canal',1.002,[.559,.286,.713,.49],4)
        L.block(u,h-.266,.366,1.704,.141,.321,stone,cream)
        L.block(u,h+.018,.401,1.251,.078,.221,'#70543f',cream)
        L.rod(u,h+.89,.388,u,h+2.326,.388,.019,iron)
      }
      L.surface(x,h-.063,.598,3.111,.674,'ironBalcony')
      L.rod(x-1.583,h+.671,.633,x+1.583,h+.671,.633,.051,brown)
      festoon(L.p(x-1.597,h+.681,.651),L.p(x+1.597,h+.681,.653),.473,.811)
   }
 }
 // Terrace room with a divided casement behind the balustrade.
 box(-10.669,17.431,-3.01,3.362,1.728,4.73,'#dbc5a3',cream)
 hipRoof(-10.669,19.14,-3.01,3.673,4.993,.499,true)
 for(let j of [-1,1]){
    face(-10.669+.861*j,17.684,-.63,1.402,1.274,'canal',.953,0,0,[.227,.071,.507,.218])
    face(-10.669+.861*j,17.684,-5.387,1.402,1.274,'canal',.953,0,0,[.25,.071,.491,.218])
 }
 for(let i=0;i<16;i++)drum(-12.433+i*.231,17.358,-.168,.048,.766,.073,stone,6)
 box(-10.717,18.117,-.168,3.721,.137,.253,stone,snow)
 for(let x of [-14.617,-11.68]){
    beam(x,x<-13?18.77:19.18,-3.611,x,20.338,-3.61,.021,'#73594b')
    for(let j=0;j<3;j++)beam(x-.431,20.074+j*.107,-3.61,x+.478,20.074+j*.107,-3.61,.014,'#665345')
 }
 },casaHeight)
}
