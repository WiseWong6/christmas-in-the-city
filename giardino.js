// Garden ornaments of the Spanish Steps. Dimensions in metres, base centred
// on (x,y,z). The garden does not consume the city's shared random stream.
var {rosebed,stoneVase,romanLamp}=(()=>{
 const {sin,cos}=Math;
 const greens=['#23342a','#263b29','#414b2e','#3f513b','#32432c','#536043'];
 const reds=['#8a1627','#b02b39','#bd2f3d','#8e1d2e','#cb444b','#a52230','#772027'];
 const whites=['#f5f2e8','#dfddd2','#e9e8de','#fcf9f1'];
 const pick=(r,colors)=>colors[Math.floor(r()*colors.length)];

 // Revolve a continuous profile. A reduced radius on alternating ribs gives
 // the stone bowl its scalloped relief without extra intersecting cylinders.
 function turn(x,y,z,k,n,profile,phase=0){
   const ring=([h,r,,cut=0])=>Array.from({length:n},(_,i)=>{
     const a=phase+i*TAU/n, radius=(r-(i%2)*cut)*k;
     return [x+sin(a)*radius,y+h*k,z+cos(a)*radius]
   });
   let last=ring(profile[0]);
   for(let j=1;j<profile.length;j++){
     const next=ring(profile[j]),[h,r,c,groove]=profile[j],paint=tint(c);
     for(let i=0;i<n;i++){
       const q=(i+1)%n;
       const f=.914+.098*cos(phase+(i+.5)*TAU/n+1.25)+(groove?(i%2?-.107:.056):0);
       const ink=paint.map(v=>v*f);
       if(!r)quad(last[i],last[q],next[i],null,'solid',ink);
       else if(!profile[j-1][1])quad(next[q],next[i],last[i],null,'solid',ink);
       else quad(last[i],last[q],next[q],next[i],'solid',ink)
     }
     last=next
   }
 }

 // A star of red bracts around a tiny golden cyathium. The bracts bend
 // downwards on the outer slopes so their colour also reads from the street.
 function poinsettia(pt,azimuth,slope,radius,rng){
   const a=sin(azimuth),b=cos(azimuth),s=sin(slope),c=cos(slope);
   const p=(theta,l,h)=>{
     const u=cos(theta)*l,v=sin(theta)*l,t=u*c+h*s;
     return pt(a*t+b*v,h*c-u*s,b*t-a*v)
   };
   const rot=rng()*TAU,root=p(0,0,0);
   for(let i=0;i<8;i++){
     const angle=rot+i*TAU/8,r=radius*(.86+.21*rng())*(i%2?.72:1);
     const lift=.034+rng()*.043;
     quad(root,p(angle-.53,.51*r,lift),p(angle,r,i%2?lift:.012-rng()*.09),p(angle+.49,.57*r,lift-.013),'solid',pick(rng,reds))
   }
   const bud=p(0,0,.099);
   for(let i=0;i<3;i++)quad(bud,p(i*TAU/3,.043,.042),p((i+1)*TAU/3,.043,.042),null,'solid',i?'#d9a353':'#f6db8e')
 }

 function shrub(x,y,z,rx,rz,h,rng,flower,rich=false){
   const count=rich?12:9,phase=TAU*rng();
   const pt=(u,v,w)=>[x+u*rx,y+v*h,z+w*rz];
   const radial=(a,r,b)=>pt(sin(a)*r,b,cos(a)*r);
   const skirt=[],middle=[],shoulder=[],crown=pt(.023,.892,-.038);
   const leafRand=randomStream((41753*x+39017*z+8553*phase)|0);
   for(let i=0;i<count;i++){
     const a=phase+i*TAU/count,dist=.88+.14*rng();
     skirt.push(radial(a,.54,.0));
     middle.push(radial(a+.045,dist,.39+.094*rng()));
     shoulder.push(radial(a-.09,dist*.73,.703+rng()*.083))
   }
   for(let i=0;i<count;i++){
     const j=(i+1)%count,a=phase+(i+.5)*TAU/count;
     quad(skirt[i],skirt[j],middle[j],middle[i],'solid',i%2?'#1f3025':'#273024');
     quad(middle[i],middle[j],shoulder[j],shoulder[i],'solid',pick(rng,greens));
     quad(shoulder[i],shoulder[j],crown,null,'solid',flower?'#5d2626':pick(rng,greens));
     // Folded leaves at the rim, with a lighter ridge along the midrib.
     const tip=radial(a,1.02+rng()*.113,.177+rng()*.22);
     const ridge=radial(a,.923,.56+rng()*.063);
     quad(shoulder[i],middle[i],tip,ridge,'solid',pick(rng,greens));
     quad(shoulder[j],ridge,tip,middle[j],'solid',pick(rng,greens));
     const t=a-.31+.14*leafRand(),length=1.015+.098*leafRand();
     const blade=radial(t,length,.009+.245*leafRand());
     const back=radial(t-.284,.95,.308),front=radial(t+.284,.942,.338);
     const leaf=radial(t,.914,.481);
     quad(leaf,back,blade,null,'solid',pick(leafRand,greens));
     quad(leaf,blade,front,null,'solid',pick(leafRand,greens));
     if(rich){
       const root=radial(a,.752,.364),l=radial(a-.29,1.013,.449),r=radial(a+.29,1.013,.474);
       quad(root,l,tip,r,'solid',pick(leafRand,greens))
     }
     if(rng()<(flower?.12:.82)){
       const snowTip=radial(a,.966,.553),summit=radial(a,.59,.863+rng()*.048);
       const l=radial(a-.358,.651,.824),u=radial(a+.358,.691,.788);
       quad(snowTip,l,summit,u,'solid',pick(rng,whites));
       quad(l,crown,u,summit,'solid',pick(rng,whites));
       quad(l,snowTip,radial(a,.985,.471),u,'solid','#bbbfb6')
     }
   }
   if(!flower)return;
   const florets=rich?9:6;
   for(let i=0;i<florets;i++){
     const a=phase+(i+.2*rng())*TAU/florets,d=.718+.043*rng();
     const rel=(u,v,w)=>pt(sin(a)*d+u,.672+(i%2?.042:.0)+v,cos(a)*d+w);
     poinsettia(rel,a,.812+.22*rng(),rich?.381:.439,rng)
   }
   if(rich)for(let i=0;i<5;i++){
     const a=phase+i*TAU/5+.23;
     poinsettia((u,v,w)=>pt(sin(a)*.935+u,.517+v,cos(a)*.935+w),a,1.19,.315,leafRand)
   }
   for(let i=0;i<(rich?3:1);i++){
     const a=phase+i*TAU/3,d=rich?.283:0;
     poinsettia((u,v,w)=>pt(sin(a)*d+u,.89+v,cos(a)*d+w),a,.16,rich?.414:.52,rng)
   }
 }
 function rosebed(x,y,z,w,d,h,seed=419){
   if(!(w>0&&d>0&&h>0))return;
   const rng=randomStream(seed|0),lip=Math.min(h*.169,.142),edge=Math.min(.102,w*.074,d*.074);
   box(x,y,z,w-edge,lip*.78,d-edge,'#695141','#513d30');
   box(x,y+lip*.756,z,w,lip*.241,d,'#977969','#d3c0a9');
   floorAt(x,y+lip+.003,z,w-2*edge,d-2*edge,'solid','#3d3629');
   // Bound the number of crowns even for a single bed covering a terrace.
   let nx=Math.max(1,Math.round(w/.895)),nz=Math.max(1,Math.round(d/.895));
   while(nx*nz>16){if(nx>nz)nx--;else nz--}
   const dx=w/nx,dz=d/nz,parity=rng()<.5?1:-1;
   for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
     const u=(i+.5-nx/2)*dx,v=(j+.5-nz/2)*dz;
     const X=x+u+(rng()-.5)*dx*.083,Z=z+v+(rng()-.5)*dz*.083;
     const top=(h-lip)*(.71+.237*rng());
     const flower=(i===Math.floor(nx/2)&&j===nz-1)||rng()<(j===nz-1?.84:.57)+parity*.107*sin(i*1.8);
     shrub(X,y+lip,Z,dx*.716,dz*.719,top,rng,flower,true)
   }
 }
 function stoneVase(x,y,z,k=1,flowers=true){
   const rng=randomStream((x*5821+y*627+z*4117)|0);
   const lime='#dfceb6',ivory='#fff4df',shadow='#947860',sand='#bca48c';
   box(x,y,z,.55*k,.083*k,.55*k,sand,ivory);
   turn(x,y,z,k,16,[
    [.079,.254],[.126,.258,lime],[.147,.239,ivory],[.161,.213,shadow],
    [.216,.153,sand],[.249,.146,lime],[.278,.19,shadow],[.297,.19,ivory],
    [.312,.171,shadow],[.389,.294,sand,.014],[.476,.351,lime,.031],
    [.63,.368,lime,.021],[.665,.356,sand],[.685,.363,shadow],
    [.709,.397,sand],[.759,.403,lime],[.785,.39,ivory],[.786,.339,ivory],
    [.753,.333,shadow],[.751,0,'#433629']
   ]);
   shrub(x,y+.749*k,z,.514*k,.513*k,.652*k,rng,flowers,true)
 }
 function romanLamp(x,y,z,k=1){
  if(y<1)spillAt(x,z,k*7.23,1.13)
   const iron='#292421',black='#1f1d1b',edge='#53483c',gold='#b68c55',snow='#ede5d8';
   const cast=(n,rings,rot=0)=>turn(x,y,z,k,n,rings,rot);
   cast(10,[
    [0,.282],[.051,.29,black],[.094,.283,edge],[.108,.251,snow],
    [.139,.24,iron],[.178,.191,edge],[.207,.17,black],[.25,.192,iron],
    [.291,.159,edge],[.463,.121,iron,.018],[.518,.14,black],[.55,.131,edge],
    [.581,.1,iron],[.676,.074,edge],[.697,.092,black],[.724,.095,gold],
    [.751,.067,edge],[.959,.063,iron],[1.002,.107,black],[1.054,.076,edge],
    [1.093,.066,iron],[3.121,.048,iron],[3.161,.077,edge],[3.196,.101,black],
    [3.245,.07,gold],[3.286,.055,iron],[3.452,.061,iron],[3.524,.146,edge]
   ]);
   const rot=Math.PI/6;
   cast(6,[[3.514,.136],[3.555,.216,iron],[3.586,.225,black],[3.601,.203,gold]],rot);
   const polar=(a,r,b)=>[x+sin(a)*r*k,y+b*k,z+cos(a)*r*k];
   for(let i=0;i<6;i++){
     const a=rot+i*TAU/6,b=a+TAU/6;
     const line=(r,h,R,H,w,c)=>beam(...polar(a,r,h),...polar(a,R,H),k*w,c,4);
     line(.057,3.31,.122,3.395,.014,iron);
     line(.122,3.395,.144,3.527,.015,iron);
     const panes=[[.203,3.6],[.216,3.68],[.281,4.085],[.291,4.15]];
     for(let j=0;j<3;j++){
       const [r,h]=panes[j],[R,H]=panes[j+1];
       quad(polar(a,r,h),polar(b,r,h),polar(b,R,H),polar(a,R,H),'solid',j===0?'#ffda81':j===1?(i%2?'#fff3ba':'#fff9db'):'#f9cf78',3)
     }
     line(.203,3.59,.292,4.16,.018,black);
     line(.318,4.246,.087,4.431,.015,black)
   }
   cast(6,[[4.146,.289],[4.179,.342,black],[4.209,.358,edge],[4.226,.362,black],
     [4.247,.327,snow],[4.431,.083,iron],[4.449,0,edge]],rot);
   cast(8,[[4.419,.083],[4.467,.091,edge],[4.491,.046,iron],[4.527,.063,black],
     [4.567,.05,edge],[4.6,0,black]]);
   const X=x+origin[0],Z=z+origin[2],height=y+3.877*k;
   animate((t,cam)=>{
     if(!isVisible(x,height,z,1.33*k))return;
     const a=Math.atan2(cam.x-X,cam.z-Z);
     face(x,height-1.087*k,z,2.174*k,2.174*k,'glow',1,5,a)
   })
 }
 return {rosebed,stoneVase,romanLamp}
})();
