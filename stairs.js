// The climbing route, parapets and treads sample the same two fans. A flat
// landing belongs to the preceding tread. +Z is downhill, +Y is elevation.
function spanishSteps(){
 district(...sites[5],99);
 const marble='#e4d5bd',vein='#a98f76',line='#745c48',white='#fdf7ec';
 texture('tripleArch',960,640,(c,w,h)=>{
   const {ashlar,slab,arch,vert,hor,line,shaft,mould,gem,box,draw,oval,finish}=marbleWorkshop(c,w,h,960,0,640);
   ashlar(-480,0,960,640,43);
   for(let i=-1;i<=1;i++){
     const a=i*300;
     for(const [n,col] of [[0,'#b5a493'],[4,'#faf3e7'],[11,'#a08979'],[14,'#e1d0bc'],[23,'#89715d'],[28,'#e9d5c0'],[33,'#5a463a']])
       arch(a,61+n,304-2*n,535-n,false,col,'#5a4437',2.7);
     for(let j=-6;j<=6;j++){
       const t=Math.PI*j/14;
       line([a+121*Math.sin(t),213-121*Math.cos(t),a+153*Math.sin(t),213-153*Math.cos(t)],'#877362',2.3);
     }
     draw([a-18,55,a+18,55,a+12,100,a-12,100],'#e4ccb0','#5b4439',2.6);
     gem(a,75,10);
     arch(a,97,229,493,false,vert(101,510,'#493329','#937966','#ddc4a7','#b39a81'));
     arch(a,97,229,493,false,hor(a-115,a+115,'#452e2199','#ffead134','#432b20a1'));
     for(let y=214;y<590;y+=42) {
       line([a-113,y,a+114,y],'#57413277',2);line([a-113,y+2,a+114,y+2],'#fff5dc55',2);
       for(let x=-90+42*(y%84<42);x<113;x+=84)line([a+x,y,a+x,y+42],'#53453288',1.5);
     }
     if(i===0){
       line([a,97,a,157],'#35261d',4);
       const g=c.createRadialGradient(a,177,2,a,177,102);
       g.addColorStop(0,'#fff9ab');g.addColorStop(.27,'#ffd58991');g.addColorStop(1,'#ffaa4600');
       oval(a,177,102,102,g,null);oval(a,177,10,16,'#fffbcf','#fbdd98',4);
     }
   }
   for(let x of [-450,-150,150,450]){
     shaft(x,40,59,550);slab(x,104,43,432,'#ebdecd','#836e5d',2.2);
     for(let [y,w,h] of [[42,86,16],[62,72,15],[83,65,9],[540,66,12],[554,74,9],[562,88,32]])mould(x,y,w,h);
   }
   mould(0,0,960,20);mould(0,26,956,19);
   mould(0,590,960,19);mould(0,611,960,28);
   finish();
 });

 texture('traverso',1024,128,(c,w,h)=>{
   const {fill,line,dot}=brushes(c,w,h,w,h),r=randomStream(7209);
   fill(0,0,w,h,'#9d8674');
   for(let i=0;i<6;i++){
     const x=i*w/6;
     fill(x+2,0,w/6-3,h,['#b19e89','#b8a18b','#b7a28e','#bda898'][i%4]);
     fill(x+2,0,2,h,'#ead7c1')
   }
   for(let i=0;i<1500;i++){
     const x=r()*w,y=r()*h;
     line(i%3?'#fff8de1f':'#50362b22',r()*5,x,y,x+r()*58,y+1);
     dot(x,y,r()*2,'#5943353c')
   }
   fill(0,0,w,24,'#806957');fill(0,2,w,8,'#533f36');fill(0,h-14,w,14,'#6553499e');
   for(let i=0;i<320;i++){
     const x=r()*w,y=h-r()**3*38;
     line(i%2?'#fff9ef92':'#ebdecf81',r()*6,x,y,x+r()*39,y-1)
   }
 },true);
 texture('scalinata',1024,128,(c,w,h)=>{
   const {fill,line,dot}=brushes(c,w,h,w,h),r=randomStream(19);
   fill(0,0,w,h,'#eee5d8');
   for(let i=0;i<2700;i++){
     const x=r()*w,y=r()*h;
     line(i%5?'#fffdf2a0':'#977b5c39',r()*7,x,y,x+5+r()*47,y+1-r()*7);
     dot(x,y,r()*2,'#8b735532')
   }
   for(let i=0;i<6;i++)fill(w/6*i,0,2,h,'#9076639d');
   fill(0,0,w,13,'#ab948153');fill(0,118,w,10,'#fffdf5')
 },true);
 // A strip of travertine catches more snow by the cheeks of the stairs.
 // Different UV offsets break the repetition without altering a foot anchor.
 texture('naso',1536,88,(c,w,h)=>{
   const {fill,line,dot}=brushes(c,w,h,w,h),r=randomStream(3774)
   fill(0,0,w,h,'#caaf91')
   for(let i=0;i<12;i++){
     const a=i*w/12
     fill(a+3,0,124,h,['#d2bba1','#c3ad98','#dbccb3','#e7d7c3','#bca891'][i%5])
     line('#72503f98',3.5,a,0,a+.5,h)
     line('#fff0d9a1',2.9,a+4,0,a+2,h)
   }
   fill(0,72,w,16,'#8865469b')
   for(let i=0;i<2400;i++){
     const x=r()*w,y=r()*h
     line(i%4?'#fffae93a':'#6a453328',.8+r()*7,x,y,x+r()**2*77,y-4*r())
     dot(x,y,1+r()*2.8,'#5d453118')
   }
   for(let i=0;i<w;i++){
     const k=.5+.224*Math.sin(.0165*i)+.12*Math.sin(.061*i+1.8)+.11*Math.cos(.191*i)
     const y=h*(.061+k*.69+.1*(r()-.5))
     fill(i,0,1,y,'#fffcef');fill(i,y,1,3,'#f6e9d6a3')
   }
   for(let i=0;i<290;i++){
     const x=r()*w,y=5+r()**2*62
     line(i%5?'#fffdf3d2':'#f3e7d7ab',2+r()*7,x,y,x+r()*31,y-3*r())
   }
 },true);
 texture('festoons',480,720,(c,w,h)=>{
   const {fill,line,dot}=brushes(c,w,h,w,h),r=randomStream(43);
   fill(0,0,w,h,'#dfceb6');
   for(let i=0;i<17;i++){
     for(let j=-1;j<4;j++){
       const x=j*172+i%2*86;
       fill(x+1,i*44,171,43,['#eadcc9','#e5d3bc','#e4d4bf'][i%3]);
       line('#86634768',1.5,x,i*44,x+171,i*44,x+171,i*44+43)
     }
   }
   for(let [t,c0,s] of [[6,'#af9378',4],[14,'#fcf3da',7],[21,'#725947',4],[31,'#c2a990',6],[36,'#f8ecd6',5],[42,'#967963',2]]){
     const u=w-t,b=h-t;
     line(c0,s,t+57,t,u-57,t,u-54,t+29,u-30,t+29,u-30,t+55,u,t+58,u,b,t,b,t,t+57,t+30,t+54,t+30,t+28,t+56,t+28,t+57,t)
   }
   for(let i=0;i<5600;i++){const x=r()*w,y=r()*h;dot(x,y,1+r()**3*8,i%2?'#fffef522':'#49332410')}
 });
 // Profiled blocks with projecting capstones. The same coursing wraps
 // the sides and back so a high reverse view sees finished retaining walls.
 function dais(x,y,z,w,h,d,cap=true){
   const b=y+h;
   box(x,y,z-d/2,w,h,d,vein,snow);
   for(const s of [-1,1]){
     face(x,y,z-d/2+s*(d/2+.009),w,h,'stone',s<0?.9:1.015,0,0,[0,0,w/7.6,h/7.6]);
     face(x+s*(w/2+.01),y,z-d/2,d,h,'stone',s<0?.94:.91,0,Math.PI/2,[0,0,d/7.6,h/7.6])
   }
   if(cap){
     for(let [a,t,c] of [[0,.13,vein],[.13,.06,cream],[h-.47,.09,vein],[h-.37,.065,cream],[h-.28,.062,line],[h-.225,.166,marble],[h-.06,.07,white]])
       box(x,y+a,z+.048,w+.06,t,.185,c,white);
     floorAt(x,b+.012,z-d/2,w,d,'scalinata',1,0,[0,0,w/9,d/.55])
   }
 }
 function pier(x,y,z,k=1){
   const block=(v,w,h,c)=>box(x,y+v*k,z,w*k,h*k,w*k,c,cream);
   block(-.06,.56,1.32,marble);
   for(let [v,d,h,c] of [[-.09,.76,.18,vein],[.06,.74,.085,marble],[.15,.637,.07,line],[.22,.65,.079,cream],[1.02,.632,.06,vein],[1.08,.72,.134,marble],[1.2,.8,.079,line],[1.27,.81,.084,cream],[1.35,.78,.046,snow]])block(v,d,h,c);
   for(let s of [-1,1])face(x,y+.327*k,z+s*.283*k,.413*k,.65*k,'festoons')
 }
 function baluster(x,y,z){
   // Lathed profiles leave the openings in the balustrade transparent.
   const a=[[.19,.105],[.303,.089],[.328,.055],[.508,.13],[.57,.134],[.812,.062],[.889,.085],[.931,.075],[1.04,.105]];
   for(let i=1;i<a.length;i++){
     const [v,r]=a[i-1],[u,q]=a[i];
     drum(x,y+v,z,r,u-v,q,[2,5,7].includes(i)?'#c6af96':'#ebdcca',6)
   }
 }
 // Swept rectangular moulding along a polyline. At bends use a shared
 // tangent for the inner and outer ribbons, preventing cracks at joints.
 function ribbon(P,levels){
   const cell=P.map(([x,y,z],i)=>{
     const a=P[Math.max(0,i-1)],b=P[Math.min(i+1,P.length-1)],dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz);
     return (v,r)=>[x+r*dz/l,y+v,z-r*dx/l]
   });
   for(let i=1;i<cell.length;i++){
     let a=cell[i-1],b=cell[i];
     for(const [v,h,r,c,top] of levels){
       for(const s of [-1,1]){
         const p=r*s;
         quad(a(v+h,p),b(v+h,p),b(v,p),a(v,p),'solid',c);
         if(i===1||i===cell.length-1){
           const end=i===1?a:b;quad(end(v+h,-r),end(v+h,r),end(v,r),end(v,-r),'solid',c)
         }
       }
       quad(a(v+h,-r),b(v+h,-r),b(v+h,r),a(v+h,r),'solid',top||marble);
       quad(a(v,r),b(v,r),b(v,-r),a(v,-r),'solid',vein)
     }
   }
 }
 function rail(P,solid=false){
   const levels=[[-.17,.226,.228,vein],[.055,.095,.247,cream],[.15,.096,.189,'#b59f8b'],
     [.992,.06,.185,line],[1.052,.118,.226,marble],[1.17,.055,.24,vein],[1.225,.081,.254,cream],[1.306,.042,.246,white,'#fffcf5']];
   if(solid)levels.push([.243,.75,.16,marble],[.31,.045,.169,vein],[.356,.038,.17,cream],[.892,.061,.171,vein],[.953,.038,.18,marble]);
   ribbon(P,levels);
   if(!solid)for(let j=1;j<P.length;j++){
     const a=P[j-1],b=P[j],n=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[2]-a[2])/.34));
     for(let i=1;i<n;i++)baluster(...a.map((q,k)=>mix(q,b[k],i/n)))
   }
 }
 function gallery(x,y,z,X,Y,Z,n){
   const P=[];
   for(let i=0;i<=n;i++){
     const p=[mix(x,X,i/n),mix(y,Y,i/n),mix(z,Z,i/n)];
     P.push(p);pier(...p)
   }
   rail(P)
 }
 const fans=[
   {z:0,y:0,n:30,m:14,dy:6.6/30,dz:.302,rest:2.94,w:[13.38,10.06,6.28],bow:2.19},
   {z:-20.2,y:14.1,n:16,m:8,dy:3.68/16,dz:.346,rest:1.02,w:[5.84,4.97,4.25],bow:.69}
 ];
 function profile(f,u,after=false){
   const {z,y,n,m,dy,dz,rest,w,bow}=f,lo=u<m;
   const t=lo?u/m:(u-m)/(n-m),i=lo?0:1;
   const inside=u===m?after:u>m;
   const offset=inside&&!y?1.53:0;
   const width=mix(w[i]-offset,w[i+1],1-(1-t)*(1-(lo?.64:.2)*t));
   return {width,front:z-u*dz-(u>m||u===m&&after?rest:0),h:y+u*dy,arc:bow*(1-u/n)**2}
 }
 const depth=(q,x)=>q.front+q.arc*(1-(x/q.width)**2);
 function route(flight,u,lane){
   const f=fans[flight],i=clamp(Math.floor(u),0,f.n-1);
   const a=profile(f,i,true),b=profile(f,i+1,true);
   return [lane,b.h,mix(depth(a,lane),depth(b,lane),clamp(u-i))]
 }
 // Exact boundaries of the rendered nosing, including the 24 chords
 // of the fan. A landing following a tread is part of its usable depth.
 function nosing(q,x){
   const t=12*(1+x/q.width),i=Math.floor(t)
   const chord=k=>q.front+q.arc*(1-(k/12-1)**2)
   return mix(chord(i),chord(i+1),t-i)+.041
 }
 route.interval=(flight,y,x)=>{
   const f=fans[flight],i=Math.round((y-f.y)/f.dy)-1
   return [i+1>=f.n?-Infinity:nosing(profile(f,i+1,true),x),nosing(profile(f,i,true),x)]
 }
 route.floor=(flight,x,z)=>{
   const f=fans[flight]
   let lo=0,hi=f.n
   while(lo<hi){
     const m=(lo+hi)>>>1
     if(z<=nosing(profile(f,m,true),x))lo=m+1
     else hi=m
   }
   return f.y+lo*f.dy
 }
 route.clear=(flight,foot,h,start,end)=>{
   const f=fans[flight],Y=Math.min(start,end),H=Math.max(start,end),N=Math.round((H-Y)/f.dy)
   const a=Math.cos(foot.angle),b=Math.sin(foot.angle),c=Math.cos(foot.pitch),s=Math.sin(foot.pitch)
   let need=0
   for(let level=0;level<=N;level++){
     const height=Y+level*f.dy
     const j=Math.round((height-f.y)/f.dy)
     if(j>=f.n)break
     const q=profile(f,j,true),upper=height+f.dy
     for(let i=0;i<8;i++){
       const x=.0732*h*Math.cos(i*Math.PI/4),z=.0339*h*Math.sin(i*Math.PI/4)
       // The boot follows an arc around the edge. Blend in before reaching
       // each riser, and blend out once the entire outsole is above it.
       const u=clamp((foot.y+s*x-upper+.049)/.048)
       if(u>=1)continue
       const gap=nosing(q,foot.x+x*c*a-z*b)-foot.z-(x*c*b+z*a)+.008
       const d=clamp((gap+.005)/.01)
       const bound=gap>.005?gap:(d*d*.005)
       need=Math.max(need,bound*(1-u*u*(3-2*u)))
     }
   }
   foot.z+=need
 }
 function cascade(f){
   const {n,m,y}=f,rails=[[],[]],weather=randomStream(6127+n);
   let v=0;
   for(let j=0;j<n;j++){
     const a=profile(f,j,true),b=profile(f,j+1),ext=j===m-1?profile(f,m,true):b;
     const edge=(q,x,h)=>[x*q.width,h,q.front+q.arc*(1-x*x)];
     const slices=24,off=weather(),width=8.966+weather()*2.618;
     for(let k=0;k<slices;k++){
       const t=k*2/slices-1,u=(k+1)*2/slices-1;
       const front=d=>{let p=edge(a,d,b.h);return [p[0],b.h,p[2]+.041]};
       const start=t*a.width/width+off,end=u*a.width/width+off;
       const cap=.050+.017*weather(),sx=(t+u)*.5*a.width;
       const mist=.41+.261*Math.sin(.861*sx+j*.39)+.119*Math.sin(5.17*sx+j*1.71);
       const worn=Math.min(1,Math.abs(sx-3.38)*.659,Math.abs(sx+2.7)*.61);
       const snowDrift=clamp(.053+.52*mist+.21*weather()+worn*.173+.28*Math.abs(t)**6);
       const tone=.963+snowDrift*.128;
       const lip=d=>edge(a,d,b.h-cap);
       quad(edge(a,t,b.h-.04),edge(a,u,b.h-.04),edge(a,u,a.h-.007),edge(a,t,a.h-.007),'traverso',.823+.17*snowDrift,0,[start,0,end,1]);
       quad(front(t),front(u),lip(u),lip(t),'naso',tone,0,[start,0,end,1.01-.32*snowDrift]);
       quad(edge(b,t,b.h),edge(b,u,b.h),front(u),front(t),'scalinata',.825+.274*snowDrift,0,[start,0,end,1]);
       if(b!==ext)quad(edge(ext,t,b.h),edge(ext,u,b.h),edge(b,u,b.h),edge(b,t,b.h),'scalinata',1,0,[start,0,end,4])
     }
     for(let side=0;side<2;side++){
       const s=side?1:-1,P=rails[side],p=edge(a,s,a.h),q=edge(b,s,b.h);
       if(j===0){P.push(p);pier(...p,1.38);stoneVase(p[0],p[1]+1.926,p[2],1.12,false)}
       P.push(q);
       quad(edge(a,s,b.h),q,edge(b,s,y-.04),edge(a,s,y-.04),'stone',.946,0,[v,0,v+.055,(b.h-y)/7]);
       if(b!==ext){
         const e=edge(ext,s,b.h);P.push(e);
         quad(q,e,edge(ext,s,y-.04),edge(b,s,y-.04),'stone',.955,0,[v,0,v+.23,(b.h-y)/7]);
         pier(...q);pier(...e)
       }
       if(j===n-1)pier(...q)
     }
     v+=.055
   }
   for(let P of rails)rail(P,true)
 }
 for(let f of fans)cascade(f);
 romanWalkers(route);
 // Each side contains a full return with an outer half-landing. Its open
 // balustrade follows the grade, with the stepped masonry buried beneath.
 function turnout(s,x,X,y,z,rise,d,n){
   const H=rise/n;
   for(let i=0;i<n;i++){
     const a=s*mix(x,X,i/n),b=s*mix(x,X,(i+1)/n),h=y+(i+1)*H;
     const w=Math.abs(b-a);
     box((a+b)/2,y,z-d/2,w,h-y,d,'#c9b59c',snow);
     face(a+(x<X?-s:s)*.007,h-H,z-d/2,d,H-.042,'traverso',.981,0,Math.PI/2,[0,0,d/8,1]);
     floorAt((a+b)/2,h+.004,z-d/2,w,d,'scalinata',1,0,[0,0,.131,3.6]);
   }
   const a=s*x,b=s*X;
   for(let Z of [z+.012,z-d-.012])
     quad([a,y+.1,Z],[b,y+rise+.1,Z],[b,y-.013,Z],[a,y-.013,Z],'stone',.981,0,[0,0,Math.abs(x-X)/7.6,.528]);
   const P=[[a,y,z+.022],[b,y+rise,z+.022]];
   ribbon(P,[[-.63,.054,.15,vein],[-.57,.124,.153,marble],[-.446,.052,.145,line],[-.39,.181,.16,'#f1e2c9'],[-.21,.052,.176,line]]);
   rail(P);pier(b,y+rise,z+.022);
   const k=Math.floor(n*.55);
   const pos=s*mix(x,X,(k+.5)/n),h=y+(k+1)*H;
   animate((t,cam)=>{
     if(!isVisible(pos,h+.8,z-d*.44,1.6))return;
     figure(pos,h+.021,z-d*.44,(s>0?3:9)+(x>X?1:0),1.69,.08,1,{yaw:s*(X-x)>0?-.4:3.38,drive:0,fine:true})
   })
 }
 function returns(index,H,outer,limit,n){
   const f=fans[index],q=profile(f,f.n),inset=q.width,y=q.h,z=q.front;
   const ascent=H*.426,mid=y+ascent,stepUp=1.16,turn=mid+stepUp,top=y+H,A=index?4.1:5.84;
   const edge=z-.56,end=index?-35.64:-20.2,d=(edge-end-.84)*.5;
   dais(0,0,z-.016,2*limit,y,z-end,false);
   floorAt(0,y+.009,z-1.9,limit*2,3.85,'scalinata',1,0,[0,0,2.9,8]);
   const front=edge-d+.46;
   dais(0,y,front-.083,A*2,H,front-end-.083);
   if(!index){
     face(0,y,front+.104,2*A,H,'tripleArch',[1.035,1.002,.958]);
     for(let i=-1;i<=1;i++){
       const x=i*A*.625,r=A*.256;
       for(let j=0;j<20;j++){
         const p=a=>[x+r*Math.cos(a*Math.PI/20),y+H*.67+1.55*Math.sin(a*Math.PI/20),front+.151];
         beam(...p(j),...p(j+1),.094,'#eadac3',6)
       }
       for(const s of [-1,1]){
         drum(x+s*r,y+.371,front+.147,.105,H*.62,.117,'#e2cdb2',8);
         box(x+s*r,y+H*.66,front+.155,.362,.14,.349,vein,cream)
       }
       for(let j=0;j<3;j++)drum(x,y+.148*j,front+.328,(i===0?2.412:1.391)-j*.294,.149,(i===0?2.42:1.397)-j*.294,'#cbb79e',32);
       pot(x,front+.82,y+.447,i===0?4.52:3.16)
     }
   }else{
     for(let i of [-1,1]){
       face(i*2.01,y+.51,front+.083,3.05,H-1.39,'festoons');
       for(let k of [-1,1]){
         const x=i*2.01+k*1.737;
         box(x,y+.21,front+.069,.316,H-.526,.284,marble,cream);
         for(const [b,w,h,c] of [[.15,.593,.142,vein],[.292,.573,.126,marble],[.42,.467,.233,'#dac2a6'],[H-.769,.409,.087,vein],[H-.681,.521,.129,marble],[H-.552,.572,.104,cream]])
           box(x,y+b,front+.113,w,h,.336,c,snow)
       }
       const x=i*2.01;
       for(const [dx,t,g,c] of [[1.36,.086,.097,vein],[1.294,.142,.071,cream],[1.224,.119,.047,vein]]){
         const v=y+.716+(1.36-dx),w=H-1.856-2*(1.36-dx);
         for(const s of [-1,1])box(x+s*dx,v,front+t,g,w,.09,c,cream);
         for(const b of [v,v+w])box(x,b,front+t,dx*2,g,.09,c,cream)
       }
     }
   }
   gallery(-A,top,front+.1,A,top,front+.1,index?2:3);
   for(let s of [-1,1]){
     turnout(s,A,outer,y,edge,ascent,d,n);
     // The outer platform, elevated return and wall behind the upper flight.
     const M=s*(outer+limit)/2, L=limit-outer;
     dais(M,y,edge-.035,L,ascent,d*2+.01);
     // A shallow flight turns toward the hill before the returning run.
     // Keep its two curbs continuous around the open half-landing.
     const head=edge-.984;
     for(let i=0;i<6;i++){
       const b=mid+i*stepUp/6;
       box(M,mid+.011,head-(i+.5)*.34,L,(i+1)*stepUp/6,.34,vein,snow);
       face(M,b+.013,head-i*.34+.006,L,stepUp/6-.032,'traverso',.91,0,0,[0,0,L/9,1]);
     }
     dais(M,mid+.01,head-2.04,L,stepUp,2*d-3.025,false);
     for(const x of [outer+.08,limit-.168]){
       ribbon([[s*x,mid,edge],[s*x,mid,head],[s*x,turn,head-2.04],[s*x,turn,edge-d]],
         [[-.026,.335,.118,vein],[.309,.081,.158,marble],[.39,.068,.165,snow,snow]]);
     }
     dais(s*(A+outer)/2,y,edge-d,outer-A,turn-y,d,false);
     turnout(s,outer,A,turn,edge-d,top-turn,d,n);
     dais(s*(A+limit)/2,y,edge-2*d,limit-A,H,.84,false);
     gallery(s*A,top,edge-2*d+.022,s*(limit-.19),top,edge-2*d+.022,2);
     rail([[s*A,top,front+.035],[s*A,top,edge-d+.04]]);
     for(const p of [[A,y,edge],[outer,turn,edge-d],[limit-.21,mid,edge]])pier(s*p[0],p[1],p[2]);
     rail([[s*outer,mid,edge],[s*(limit-.21),mid,edge]]);
     face(s*(outer+limit)/2,y+.31,edge+.032,limit-outer-.42,H/2-.99,'festoons');
     if(limit>13.36)gallery(s*(limit-.21),mid,edge,s*(limit-.21),mid,edge-2*d,2);
     if(index){stoneVase(s*A,y+1.39,edge,1.21);romanLamp(s*(A-.38),top,front-.46,1.32)}
     else romanLamp(s*A,y+1.4,edge,.95);
     animate(t=>{
       if(!isVisible(M,mid+1,edge-1.3,2.8))return;
       for(let k=0;k<2;k++)figure(M+.78*(k-.5),turn+.032,head-2.26-k*.21,(index?3:6)+(s<0?2:0)+k,1.81+.131*k,.28,1,{yaw:1.5+s*(k-.5)*1.5,drive:0,fine:true})
     });
     if(index)stoneVase(s*inset,y+1.39,z,1.04);
   }
   // Visitors partly lean over the rail. Place them at its inside edge so
   // their silhouettes clear the stone cap from the lower square.
   if(index)animate(t=>{
     if(!isVisible(1.3,top+1,front-.6,2))return;
     for(let k=0;k<2;k++){
       const x=1.04+.726*k,a=front-.587-.04*k;
       shadow(x,top+.013,a,.77,.48);
       figure(x,top+.021,a,k?2:7,k?1.849:1.991,0,1,{yaw:1.3+k*.35+.2*Math.sin(.61*t+k),drive:0,fine:true})
     }
   });
   people(2,index?-.8:2.97,z-.75,4.21,.3,y,.43);
   people(2,index?.3:-1,front-1.81,5.41,.25,top,.48);
   return top
 }
 const balcony=returns(0,7.5,10.63,13.26,17);
 const hill=returns(1,8.16,10.05,13.26,19);
 romanLamp(3.76,balcony,-16.63,1.08);
 for(let s of [-1,1]){
   // Parterres sit against the inner cheeks of the two fans. The low red
   // flowers follow the curve of the steps, with conifers on the far edge.
   for(let [x,X,y,z,Z] of [[10.05,15.53,3.08,-4.43,-12.03],[5.94,13.31,14.1,-19.78,-26.78]]){
     const w=X-x,center=s*(x+X)/2;
     dais(center,0,z,w,y,z-Z);
     gallery(s*x,y,z+.02,s*(X-.2),y,z+.02,2);
     for(let j=0;j<2;j++)face(s*(x+w*(j+.5)/2),Math.max(.22,y-4.02),z+.028,w*.5-.54,Math.min(3.36,y-.85),'festoons');
     tree(s*(X-2.43),z-2.63,y<8?5.963:5.512,true,y+.021);
     tree(s*(X-1.14),z-4.66,3.18,false,y+.024);
     rosebed(s*(x+1.76),y+.02,z-1.25,3.42,1.65,y<8?2.29:1.62,y<8?86:54);
     rosebed(s*(X-1.24),y+.02,z-1.59,2.28,2.23,1.81,y<8?171:58)
   }
   // Covers the triangular strip between fan and hedge. The parapet above
   // the hedge is solid, while the return faces have separate turned spindles.
   for(let f of fans){
     const y=f.y+f.m*f.dy;
     const X=f===fans[0]?10.09:5.98;
     if(f===fans[0]){
       const a=profile(f,f.m),b=profile(f,f.m,true);
       quad([s*b.width,y,b.front],[s*X,y,b.front],[s*X,y,a.front],[s*a.width,y,a.front],'scalinata',1,0,[0,0,.23,5.4]);
       rosebed(s*9.35,y+.013,-7.98,1.34,1.48,1.81,921);
     }
     for(let j=f.m;j<f.n;j++){
       const a=profile(f,j,true),b=profile(f,j+1,true);
       quad([s*b.width,y,b.front],[s*X,y,b.front],[s*X,y,a.front],[s*a.width,y,a.front],'scalinata',1,0,[0,0,.52,1])
     }
     if(f===fans[0]){
       rosebed(s*8.17,y+.01,-10.93,1.86,1.75,1.31,97);
       stoneVase(s*9.42,y,-9.41,.95);
     }else{
       dais(s*9.19,14.1,-23.97,8.13,1.85,2.84);
       rosebed(s*8.06,y+.02,-25.12,4.8,1.85,1.18,193)
     }
   }
   // A leafless climbing shrub against the garden wall.
   const r=randomStream(s+1353);
   for(let k=0;k<7;k++){
     let last=[s*14.31,3.14,-10.84];
     const slant=k/6-.5;
     for(let i=1;i<8;i++){
       const p=[last[0]+slant*.674+.18*(r()-.5),last[1]+.44+r()*.39,last[2]+r()*.47-.2];
       beam(...last,...p,.041-i*.0041,'#554233',4);
       for(let q of [-1,1]){
         const end=[p[0]+q*(r()*.59+.12),p[1]+r()*.54,p[2]+.17*r()];
         beam(...p,...end,.013,'#746148',3);
         if(r()<.56)beam(end[0]+q*.14,end[1]+.21,end[2],...end,.012,'#67513d',3);
         if(r()<.49)gem3(...end,.073,snow)
       }
       last=p
     }
   }
   face(s*10.71,3.45,-11.89,3.46,2.59,'festoons');
   for(let k=0;k<3;k++)box(s*(7.11+k*2.86),3.09,-11.96,.28,3.43,.21,marble,cream);
   for(let [b,h,col] of [[6.08,.087,vein],[6.18,.19,marble],[6.37,.046,line],[6.42,.151,marble],[6.571,.043,snow]])
     box(s*9.85,b,-11.995,6.72,h,.34,col,snow);
   rosebed(s*14.61,3.11,-8.23,1.74,2.95,2.741,432);
   tree(s*14.414,-8.54,3.424,false,3.08);
   // Allow the oblique flights to be entered from the broad central landing.
   romanBuildings(s);
   rosebed(s*11.28,3.123,-9.128,1.746,1.303,.724,394);
   rosebed(s*10.623,3.137,-9.884,1.423,1.285,.841,874);
   dais(s*23.625,0,-12.53,20.55,15.95,21.13);
   // Rustication and shallow windows continue down the two flanks.
   const piano=cityWall(s*13.298,0,-23.149,s>0?3:1)
   piano.ledge(0,15.432,21.224,.271,.23,marble)
   for(let j=0;j<5;j++){
      const u=s*(j-2)*4.085,b=6.37+1.367*j
      piano.block(u,6.56,.078,.428,8.913,.188,marble,cream)
      for(let i=0;i<15;i++)piano.block(u,6.721+i*.571,.137,.477,.512,.156,i%2?'#d1bba0':'#e1cbb1',cream)
      if(j===4)continue
      const center=u+s*2.041
      piano.surface(center,b+.42,.074,3.115,14.765-b,'festoons',1.028)
      if(j<3){
        piano.ledge(center,11.907,1.726,.323,.219,marble)
        piano.surface(center,12.136,.169,1.439,2.168,'solid','#4e3d31')
        for(let i=-3;i<=3;i++)piano.rod(center+.199*i,12.126,.216,center+.199*i,14.319,.216,.029,line)
        for(let t of [12.496,13.18,13.872])piano.rod(center-.723,t,.246,center+.723,t,.246,.034,vein)
        piano.ledge(center,14.319,1.732,.283,.179,cream)
      }
   }
   const base=cityWall(s*23.625,0,-12.439,0)
   courtyard(base,20.478,15.86,[1.021,.993,.949],randomStream(90+s),1,true,1,'roma')
   dais(s*23.61,0,-33.69,20.58,hill,10.17);
   house(s*20.42,-35.71,'casa',10.42,9.95,7.98,hill);
   house(s*12.58,-35.82,s>0?'terra':'arcade',5.22,10.83,7.82,hill,1,[1.07,1.069,1.049]);
   house(s*7.454,-37.619,s>0?'terra':'casa',4.942,s>0?7.79:8.21,6.128,hill,1,[1.195,1.176,1.156],s>0?3:1);
   for(let j=0;j<3;j++)stoneVase(s*(5.57+j*1.17),hill,-37.75,.83,j===1);
   tree(s*11.69,-34.68,3.51,true,hill);
   stoneVase(s*8.73,hill,-34.85,1.27);
   tree(s*9.251,-35.561,3.894,true,hill);
   rosebed(s*7.673,hill+.021,-35.694,2.59,1.261,1.363,5287+s)
   romanLamp(s*4.53,hill,-40.76,1.079)
 }
 dais(0,0,-35.64,26.72,hill,8.22);
 for(const s of [-1,1])gallery(s*13.278,hill,-43.81,s*33.69,hill,-43.81,5);
 colleDiRoma(hill,{gallery,pier,dais,ribbon});
 people(4,0,-38.87,7.7,1.83,hill,.38);

 dais(0,0,-20.2,11.89,balcony,6.6,false);
 // Street frontage on the reverse of the hill. Rear portals, piers, ledges
 // and shops continue along the two flank roads below the palazzi.
 for(const s of [-1,1]){
   const wall=cityWall(s*33.935,0,-23.14,s>0?1:3);
   courtyard(wall,21.19,15.94,[.961,.948,.901],randomStream(400+s),1,true,1,'roma');
   const rear=cityWall(s*23.653,0,-43.93,2);
   streetElevation(rear,20.586,hill,'roma',[.967,.946,.914],1,randomStream(260+s));
   courtyard(cityWall(s*33.94,0,-38.81,s>0?1:3),10.09,hill,[.98,.907,.85],randomStream(782+s),1,true,1,'terra');
   for(let j=0;j<4;j++){
     const X=s*(3.83+j*8.5);
     if(j%2===0)romanLamp(X,0,-45.38,.87);
     else pot(X,-45.01,0,2.26);
   }
   for(let j=0;j<2;j++)pot(s*35.06,-14.74-j*13.4,0,2.87)
 }
 floorAt(0,.011,14,68,32,'square');
 piazzaSpagna();
 for(let s of [-1,1]){
   drum(s*14.78,.025,.71,.29,.92,.332,'#47433a');
   for(let y of [.071,.846,.953])drum(s*14.78,y,.71,.354,.063,.362,y>.9?snow:umber);
 }
}
