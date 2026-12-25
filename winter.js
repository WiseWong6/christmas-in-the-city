// Cast iron lamp standards, layered spruce boughs and the Alpine watershed.
function lamp(x,z,h=4.9,y=0){
 if(y<1)spillAt(x,z,h*1.59,1.13)
 const e=h/5,iron='#392f29',brass='#996840';
 const cast=(a,r,d,b,col=iron)=>drum(x,y+a*e,z,r*e,d*e,b*e,col,8);
 shadow(x,y,z,1.31,1.03);
 for(const part of [[0,.19,.14,.19],[.14,.15,.42,.111],[.56,.145,.06,.14,brass],[.62,.128,.35,.062],[.97,.068,2.88,.046],[3.77,.097,.13,.085],[3.9,.123,.19,.214],[4.09,.236,.055,.233],[4.13,.168,.48,.259,'#ffe598'],[4.6,.303,.065,.316],[4.66,.307,.201,.068],[4.86,.102,.153,.009,brass]])cast(...part);
 for(const a of [1.1,3.49,3.61,3.85,4.033])cast(a,.107,.042,.108,brass);
 for(let j=0;j<8;j++){
  const a=j*TAU/8,u=Math.sin(a)*e,v=Math.cos(a)*e;
  beam(x+u*.172,y+e*4.13,z+v*.172,x+u*.257,y+e*4.616,z+v*.257,.018*e,iron,4)
 }
 const a=origin[0]+x,b=origin[2]+z;
 animate((t,cam)=>{
  if(isVisible(x,y+4.4*e,z,2))face(x,y+3.19*e,z,2.4*e,2.4*e,'glow',1,5,Math.atan2(cam.x-a,cam.z-b))
 })
}
// Octahedral glass baubles have a cool lower rim and a gold highlight.
function gem3(x,y,z,r,col,lit=0){
 let v=[x+r,y,z];
 for(let j=1;j<=4;j++){
  const w=[x+r*Math.cos(j*TAU/4),y,z+r*Math.sin(j*TAU/4)];
  quad(v,w,[x,y+r,z],null,'solid',tint(col).map(v=>v*(j===2?1.24:1.04)),lit);
  quad(w,v,[x,y-r,z],null,'solid',tint(col).map(v=>v*.79),lit);v=w
 }
}
function tree(x,z,h,decor=false,y=0,full=true,gifts=true){
 const rng=randomStream((x*1389+z*7843+h*37103)|0);
 const valley=origin[0]===-118;
 const w=h*(decor?.57:.61);
 const lush=full&&(decor||Math.abs(x)<26);
 if(h>3&&full)footprint(x,z,w*.47,w*.42,h*.61,'tree');
 if(full){shadow(x,y,z,w*1.36,w*.93);drum(x,y,z,h*.021,h*.78,h*.006,'#4a352a',6)}
 const alpine=Math.abs(x)<56&&z<-37&&origin[0]===-118
 const levels=full?(decor&&h>3?18:valley?8:10):alpine?8:5
 const n=full?(decor&&h>3?15:valley?7:10):alpine?7:5
 const r=h*(decor?.268:full?(valley?.281:.253):alpine?.157:.203)
 const polar=(a,r,b)=>[x+Math.cos(a)*r*h,y+h*b,z+Math.sin(a)*r*h];
 if(!full)drum(x,y,z,.011*h,h*.848,.002*h,z<-52?'#aea299':'#766759',4,'bark')
 winterCrown(x,y,z,h*(decor?.935:1),r,levels,n,decor?0:valley?2:1,rng)
 if(!decor)return;
 // Each ornament is tied to a radial twig. Use the actual crown's taper.
 const reach=t=>.266*Math.pow(clamp(1-(t-.055)/.836),.792)+.009
 function stem(a,r,t){
   const p=polar(a,r,t)
   if(h>3){
     const far=.089,near=.034
     quad(polar(a-far,r*.572,t+.064),polar(a+far,r*.572,t+.064),
      polar(a+near,r*1.049,t-.012),polar(a-near,r*1.049,t-.012),'spray0',1.15)
   }
   return p
 }
 for(let i=0;i<9;i++){
   const m=i<5?15:9
   for(let j=0;j<m;j++){
     const u=(i+.16+rng()*.44)/9,a=(j+rng()*.83)*TAU/m+i*1.52
     const t=.103+u*.725
     const p=stem(a,reach(t)*(.944+.065*rng()),t)
     gem3(...p,h*(.0057+rng()*.0058),['#9e1c26','#a02627','#c9a44f','#ebc77e','#971d23'][(i+j)%5])
   }
 }
 if(h>2.41){
  for(let i=0;i<5;i++){
   const u=i/5,jobs=10-i*2
   for(let j=0;j<jobs;j++){
    const a=j*TAU/jobs+.624*i+1.51
    const t=.154+i*.143+.011*Math.cos(6*a)
    const p=stem(a,reach(t)*1.008,t)
    silkBow(...p,h*(.089-.019*u),a-Math.PI/2,.879)
   }
  }
 }
 const spruce=h>15,bulbs=spruce?536:h>3?344:92
 const point=(i)=>{
  const t=i/bulbs,a=t*TAU*(spruce?8.154:7.28),b=.115+t*.741+(spruce?.016:.023)*Math.cos(6*a)
  return polar(a,reach(b)*(spruce?1.046:.989),b)
 }
 for(let j=0;j<bulbs;j++){
   const p=point(j);
   if(j%2===0)gem3(...p,h*(spruce?j%6?.00749:.0089:j%6?.0058:.0068),spruce?'#fff1b1':'#ffe9aa',3);
   if(h>3)beam(...p,...point(j+1),h*(spruce?.001812:.00158),'#bd9453',4)
 }
 for(let j=0;j<10;j++){
  const pt=i=>[x+Math.sin(i*Math.PI/5)*h*(i%2?.015:.038),y+h*(.956+Math.cos(i*Math.PI/5)*(i%2?.015:.038)),z];
  for(let s of [-1,1])quad(pt(j),pt(j+1),[x,y+.956*h,z+h*.014*s],null,'solid',j%2?'#bb7c2a':'#f5c367',3)
 }
 for(let i=0;i<Math.floor(h*1.8);i++){
   const a=i*2.4,r=h*between(.184,.264),s=h*between(.031,.078),px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;
   if(!gifts)continue
   box(px,y,pz,s*1.4,s,s,i%3?'#962d2b':'#6d452f','#a45a34');
   box(px,y,pz,s*.137,s+.02,s+.013,'#ddaf65')
   box(px,y,pz,s*1.43,s+.014,s*.134,'#d1aa6d')
   if(h>7)silkBow(px,y+s+.068,pz,s*.51,i*1.613)
 }
 if(h>3)animate((t,cam)=>{
  if(!isVisible(x,y+.5*h,z,h))return;
  const yaw=Math.atan2(cam.x-origin[0]-x,cam.z-origin[2]-z);
  for(let i=0;i<=bulbs;i+=2){
   const [a,b,c]=point(i),size=h*(spruce?.046+.012*Math.sin(t*1.727+i*1.952):.028+.017*(.5+.5*Math.sin(t*2.6+i*1.24)));
   face(a,b-size*.5,c,size,size,spruce?'lampHaze':'glow',spruce?[1.079,1.107,-.882]:1,5,yaw)
  }
  face(x,y+(spruce?.84:.882)*h,z,(spruce?.227:.149)*h,(spruce?.227:.149)*h,'glow',1,5,yaw)
 })
}

// Shared terrain function for ground and forest roots, including the reverse slope.
function ridge(x,z){
 const d=-z;
 if(d<44||x>86||x<-187||d>301)return -.19;

 const noise=(x,z)=>{
   const a=Math.floor(x),b=Math.floor(z),m=x-a,n=z-b;
   const h=(i,j)=>{
     let k=Math.imul(i,1597334677)^Math.imul(j,3812015801);
     k=Math.imul(k^(k>>>16),2246822507);
     return ((k^(k>>>13))>>>0)/4294967296-.5
   };
   return mix(mix(h(a,b),h(a+1,b),m),mix(h(a,b+1),h(a+1,b+1),m),n)
 };
 // Fold the foot of each spur back behind the last houses. Corrugate both
 // flanks in world space, keeping the central saddle open from the village.
 const ease=u=>{u=clamp(u);return u*u*(3-2*u)};
 const outer=ease((Math.abs(x)-27)/29);
 const cut=13*noise(x*.041,d*.028)+6*noise(x*.12,d*.079);
 const toe=44+outer*(34+3.7*Math.cos(x*.27)+.76*cut);
 const near=mix(clamp((d-44)/33),ease((d-toe)/(45+7*Math.cos(x*.108))),outer);
 const rightBank=Math.min(86,86+4*Math.sin(d*.103)+.52*cut);
 const fade=near*ease((298-d+cut)/71)*ease((x+187+.64*cut)/82)*ease((rightBank-x)/48);
 // The two forested slopes meet obliquely, leaving a long view up the ravine.
 const x0=x+3.1*noise(x*.083,d*.074)+1.22*noise(x*.258,d*.177);
 const D=d+2.2*noise(x*.132,d*.107)+1.18*noise(x*.266,d*.212);
 const left=26.96-.891*x0-Math.abs(D-92+.13*x0)*.48+8.06*clamp((-x-22)/24);
 const right=20.8+.735*x0-Math.abs(D-116-.14*x0)*.394;
 let y=Math.max(0,Math.min(74,left),Math.min(60,right),
   19+.11*Math.abs(x0-6)-Math.abs(D-82)*.315,
   47+.15*Math.abs(x0-7)-Math.abs(D-169)*.497,
   86-Math.hypot((x0+92)*.913,(D-165)*.911),
   81-Math.hypot((x0+52)*1.26,(D-200)*1.03));
 // Each buttress has its own tilted summit table, fractured cliff and apron
 // of fallen snow. A chamfer softens the corners between the bedding planes.
 function spur(X,Z,H,W,tilt,angle,depth,slope,drop){
   const v=D-Z,u=x0-X-v*.115,side=Math.abs(u)-W;
   const front=-v+angle*u,back=v-depth;
   const edge=Math.max(side,front,back,side*.701+front*.637,back*.78+side*.67);
   const over=Math.max(0,edge);
   const cap=H-tilt*clamp(u,-W,W)-.37*Math.abs(v-2);
   const rib=(.23+.73*noise(x*.47,d*.164))*(1+Math.sin(1.181*u-.098*v));
   const stone=cap-slope*(over+.59*rib)+.73*Math.sin(.36*over*slope+.22*x0);
   const apron=H-drop*.867-.667*over-.135*Math.max(0,front);
   y=Math.max(y,stone,apron)
 }
 if(d>85){
   spur(25,157,92,7.36,.534,-.194,14,4.63,33);
   spur(17.4,153,87.4,1.16,.321,.512,6,6.17,30);
   spur(12.54,151,81,1.826,-.369,.29,7,5.739,31);
   spur(4,168,81,4.23,.65,-.32,12,3.37,31);
   spur(-6,181,78,5.41,.24,.56,17,2.86,25);
   spur(-19,189,78,2.94,-.45,-.34,11,3.72,24);
   spur(38,154,84.3,4.62,.31,.26,13,3.59,29);
   spur(47,149,84,5.2,.43,-.19,11,3.92,28);
   spur(54,155,82,4,-.41,-.52,14,3.27,23);
   spur(34,133,68.8,3.46,-.72,.433,10,2.8,21);
   spur(9.7,138,68.4,2.29,-.699,.252,9,3.52,22);
 }
 if(x<0&&d<142){
   spur(-22,86,50.2,6.96,.546,.4,11,4.37,21);
   spur(-12.7,90,48.4,2.1,.37,.44,7,2.85,17)
 }
 const g=clamp((y-35)/29),a=x0+.293*d;
 const crest=3.31*noise(x*.042,d*.046)+1.56*noise(a*.12,d*.063);
 const joints=1.81*noise(x0*.347,d*.213)+1.26*noise(x0*.824,d*.537);
 const ribs=2.11*(.16-Math.abs(noise(a*.24,d*.066)))+.87*(.21-Math.abs(noise(a*.74,d*.28)));
 const ravines=outer*(5.8*Math.sin(.183*x0+.045*d)+11*noise(.047*x0,.052*d)+2.7*cut*.36);
 return -.19+fade*Math.max(0,y+ravines+crest+joints*(.304+.773*g)+ribs*(.46+.783*g))
}
function alps(){
 const rng=randomStream(13591),grid=[];
 // Concentrate samples on the exposed cliffs, with coarser cells at the
 // outer watershed. All slopes meet on shared vertices, including the back.
 const axis=(start,runs)=>{
   const values=[start];
   for(const [end,n] of runs){
     const a=values[values.length-1];
     for(let i=1;i<=n;i++)values.push(mix(a,end,i/n))
   }
   return values
 };
 const xs=axis(-188,[[-55,89],[62,213],[87,21]]);
 const ds=axis(42,[[70,22],[176,189],[205,17],[302,24]]);
 for(let i=0;i<ds.length;i++){
   const row=[];
   for(let j=0;j<xs.length;j++){
     const x=xs[j]+(rng()-.5)*.239,d=ds[i]+(rng()-.5)*.235;
     row.push([x,ridge(x,-d),-d])
   }
   grid.push(row)
 }
 const mesh=batch('solid',6);
 function vertex(p,ink){
   const col=p[3];
   mesh.verts.push(p[0]+origin[0],p[1],p[2]+origin[2],0,0,col[0]+ink,col[1]+ink,col[2]+ink,6)
 }
 const at=(i,j)=>grid[clamp(i,0,ds.length-1)][clamp(j,0,xs.length-1)];
 for(let i=0;i<ds.length;i++)for(let j=0;j<xs.length;j++){
   const p=grid[i][j],[x,y,z]=p,d=-z;
   const grad=n=>{
     const a=at(i,j-n),b=at(i,j+n),c=at(i-n,j),e=at(i+n,j);
     return [(b[1]-a[1])/(b[0]-a[0]),(e[1]-c[1])/(c[2]-e[2])]
   };
   p[4]=y+.259*x-.072*d+1.273*Math.sin(.233*x+.172*d+.133*y)+.39*Math.sin(1.098*x+.097*d)+.133*Math.cos(3.657*x);
   const [u,v]=grad(1),[a,b]=grad(3),dx=mix(u,a,.43),dd=mix(v,b,.43);
   const inv=1/Math.hypot(dx,1,dd),light=(.73*dx+.25*dd+.68)*inv;
   const recess=clamp((at(i,j-3)[1]+at(i,j+3)[1]-2*y)*.232);
   const layer=y+.28*x+.037*z+Math.sin(.36*x+.099*z)*.69+.29*Math.sin(x*1.44+.32*y);
   const ledge=Math.sin(layer*1.41)+.46*Math.sin(layer*2.71+.8);
   const mineral=.041*Math.sin(layer*2.33)+.036*Math.sin(.893*layer)+.071*(rng()-.5);
   const shelf=clamp((ledge-.883)*2.61)*.459;
   const talus=clamp((inv-.364)*3.53+.12*light-.065*recess);
   const drift=clamp((47-y)*.106+clamp((44-y)*.117));
   const coat=clamp(Math.max(talus,shelf,drift*clamp((inv-.31)*3.87)));
   const stone=.433+.193*light+mineral-.184*recess+.067*Math.sin(x*2.76+y*.61);
   const ice=.926+.079*light-.037*recess+.014*(rng()-.5);
   const grey=mix(stone,ice,coat);
   const mist=.081+.318*clamp((61-y)*.042)*clamp((d-77)/32);
   p[3]=[mix(grey+.037-.019*coat,.937,mist),mix(grey,.929,mist),mix(grey-.029,.913,mist)]
 }
 let shelves=6700;
 function strata(a,b,c){
   const lo=Math.min(a[4],b[4],c[4]),hi=Math.max(a[4],b[4],c[4]);
   const level=4.35*Math.round((lo+hi)*.5/4.35);
   const width=.23+1.053*clamp(.313+.484*Math.sin(.672*a[0]+.53*level)+.372*Math.cos(.724*a[0]-.15*level)+.09*Math.sin(1.84*a[0]));
   if(lo>level+width||hi<level||width<.821||Math.sin(level*.61+a[0]*.291)>.642)return;
   function clip(poly,v,m){
     const out=[];
     for(let i=0;i<poly.length;i++){
       const p=poly[i],q=poly[(i+1)%poly.length];
       if((p[4]-v)*m>=0)out.push(p);
       if((p[4]-v)*(q[4]-v)<0){
         const t=(v-p[4])/(q[4]-p[4]);
         out.push([mix(p[0],q[0],t),mix(p[1],q[1],t),mix(p[2],q[2],t),null,v])
       }
     }
     return out
   }
   const poly=clip(clip([a,b,c],level,1),level+width,-1);
   for(let i=2;i<poly.length;i++){
     shelves--;
     for(const p of [poly[0],poly[i-1],poly[i]]){
       const s=.628+.228*(p[4]-level)/width;
       mesh.verts.push(p[0]+origin[0],p[1]+.063,p[2]+origin[2]+.024,0,0,s+.026,s+.015,s-.011,6)
     }
   }
 }
 function facet(a,b,c){
   const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2];
   const x=dy*w-dz*v,y=dz*u-dx*w,z=dx*v-dy*u;
   const inv=1/Math.hypot(x,y,z);
   const ink=(.45*y-.78*x+.22*z)*inv*(a[1]>44?.119:.009);
   if(mesh.verts.length>=196560){mesh.parts.push(new Float32Array(mesh.verts));mesh.verts.length=0}
   vertex(a,ink);vertex(b,ink);vertex(c,ink);
   if(a[1]>31&&y*inv<.555&&shelves>0)strata(a,b,c)
 }
 for(let i=1;i<ds.length;i++)for(let j=1;j<xs.length;j++){
   const a=grid[i-1][j-1],b=grid[i-1][j],c=grid[i][j],d=grid[i][j-1];
   if(Math.abs(a[1]-c[1])<Math.abs(b[1]-d[1])){facet(a,b,c);facet(c,d,a)}
   else {facet(a,b,d);facet(b,c,d)}
 }
 // Small three-dimensional firs follow the cross-slope contours. Shorter
 // trees and clean channels of snow alternate towards the upper tree line.
 function spruce(x,y,z,h,veil){
   const seed=randomStream((883*x+17513*z+151*h)|0)
   const crown=(.157+.081*seed())*h
   // Spiral the eaves. No face is aligned to the current camera.
   const levels=h>4.73?6:4
   winterCrown(x,y,z,h,crown,levels,h>4.73?6:5,3,seed,veil)
 }
 let budget=204000;
 for(let i=0;i<8300&&budget>=40;i++){
   const d=56+rng()*96,x=rng()*101-46,y=ridge(x,-d);
   const limit=51+Math.sin(.23*x+.080*d)*2.5;
   if(y<2||y>limit&&!(x<-22&&d<111&&y<68))continue;
   const slope=Math.abs(ridge(x,-d-1)-ridge(x,-d+1));
   if(slope>3.01)continue;
   const gap=Math.sin(.368*y-.322*x+.053*d+.512*Math.cos(.253*x));
   if((x>1&&d>72&&gap>.556)||(d>89&&Math.abs(x-9)<5&&rng()<.84))continue;
   const g=clamp((d-58)/48);
   const h=mix(2.69+4.24*rng(),1.42+1.86*rng(),g);
   const fog=.258+.343*g+.087*Math.sin(d*.212+x*.012)+.181*Math.exp(-(((d-87)*.131)**2));
   spruce(x,y-.142*h,-d,h,fog);budget-=h>4.73?72:40
 }
 // Root outlying trees on the actual triangulation, especially at lower
 // sampling density. Patchy hollows and streambeds separate the stands.
 const wood=randomStream(10263);
 let left=1680;
 for(let k=0;k<11400&&left;k++){
   const i=12+Math.floor(wood()*(ds.length-14)),j=wood()<.67?
     Math.floor(wood()*113):xs.length-2-Math.floor(wood()*65);
   const a=grid[i][j],b=grid[i][j+1],c=grid[i+1][j+1],d=grid[i+1][j];
   const [p,q,u]=Math.abs(a[1]-c[1])<Math.abs(b[1]-d[1])?[a,c,wood()<.5?b:d]:[b,d,wood()<.5?a:c];
   const m=wood(),n=(1-m)*wood();
   const [x,y,z]=[0,1,2].map(t=>p[t]*m+q[t]*n+u[t]*(1-m-n));
   if(Math.abs(x)<38||y<.65||y>45+5*Math.sin(x*.27)||-z<69)continue;
   if(Math.abs(x)<54&&-z<126&&wood()<.68)continue;
   const hollow=Math.sin(.227*x+.067*z+.6*Math.cos(.153*z))+Math.cos(.313*x-.087*z);
   if(hollow<-.42||Math.max(Math.abs(p[1]-q[1]),Math.abs(q[1]-u[1]))>3.6)continue;
   const h=3.1+wood()*4.85-.032*y;
   spruce(x,y-.123*h,z,h,.12+.26*wood()+.002*y);
   left--
 }
}
function hills(){
 const r=randomStream(9878);
 const p=(i,j)=>{
  const a=i*TAU/220;
  const d=281+39*j+Math.sin(a*11+j*.34)*15;
  const h=j?(8+7*Math.sin(a*17+j*.337)+8*Math.sin(a*6-j*.45)+4*j+r()*11)*Math.min(j/2,1):-.28;
  return [Math.sin(a)*d,h,Math.cos(a)*d]
 };
 let last;
 for(let i=0;i<=220;i++){
  const now=Array.from({length:8},(_,j)=>p(i,j));
  if(last)for(let k=1;k<now.length;k++)quad(last[k-1],last[k],now[k],now[k-1],'solid','#e6e6e1',6);
  last=now
 }
}
