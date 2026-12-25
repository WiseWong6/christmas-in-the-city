// Coordinates in metres. The two elevation drawings are used as UV atlases:
// piers, portals, tympana, gallery recesses and entablatures are separate solids.
function churchStoneworks(){
 const pale='#e4d7c5',milk='#f3e8d9',tan='#c6b3a2',rust='#947d6c',deep='#574840',chalk='#faf6ee';
 const sides=[-1,1];
 function basis(x,z,angle){
   const c=Math.cos(angle),s=Math.sin(angle);
   return (u,y,v)=>[x+c*u+s*v,y,z-s*u+c*v]
 }
 function cap(a,b,c,d,col){quad(a,b,c,d,'solid',col)}
 // A closed four-sided section. a,b are the end heights measured at u0,u1.
 function wedge(p,u0,u1,v0,v1,a,b,h,k,paint,front,top=milk,edge=tan,under=rust){
   const A=p(u0,h,v1),B=p(u1,k,v1),C=p(u1,b,v1),D=p(u0,a,v1),
         E=p(u0,h,v0),F=p(u1,k,v0),G=p(u1,b,v0),H=p(u0,a,v0);
   if(paint)quad(A,B,C,D,paint[0],paint[1],0,paint[2]);else cap(A,B,C,D,front);
   const returnWall=(u,v,w,m,d,t)=>{
     if(d>.41&&t>1.65)quad(u,v,w,m,'stone',.899,0,[0,0,d/7,t/7]);
     else cap(u,v,w,m,edge)
   };
   returnWall(F,E,H,G,Math.abs(u1-u0),Math.min(h-a,k-b));
   returnWall(A,E,H,D,v1-v0,h-a);returnWall(F,B,C,G,v1-v0,k-b);
   cap(H,G,C,D,under);
   if(Array.isArray(top)&&typeof top[0]==='string')quad(E,F,B,A,top[0],top[1],0,top[2]);
   else cap(E,F,B,A,top)
 }
 function block(p,x,y,z,w,h,d,color,top,side) {
   const tex=Array.isArray(color)&&typeof color[0]==='string'?color:null;
   wedge(p,x-w/2,x+w/2,z-d,z,y,y,y+h,y+h,tex,color,top,side)
 }
 // Turn a masonry profile around a vertical axis. Each step has its own
 // material, allowing a turned cornice to catch snow while its soffit stays dark.
 function turn(x,z,n,profile,phase=Math.PI/n){
   const pt=(i,v)=>[x+v[1]*Math.sin(phase+TAU*i/n),v[0],z+v[1]*Math.cos(phase+TAU*i/n)];
   for(let i=0;i<n;i++){
     const t=phase+TAU*(i+.5)/n,s=.905+.085*Math.cos(t+.99)+.036*Math.cos(t);
     for(let j=1;j<profile.length;j++){
       const a=profile[j-1],b=profile[j],shade=b[2]||tan;
       const c=tint(shade).map(v=>v*s);
       if(b[1]===0)cap(pt(i,b),pt(i+1,a),pt(i,a),null,c);
       else cap(pt(i,b),pt(i+1,b),pt(i+1,a),pt(i,a),c)
     }
     for(const v of [profile[0],profile.at(-1)])if(v[1]>0)
       cap(pt(i,v),pt(i+1,v),[x,v[0],z],null,v===profile[0]?rust:milk)
   }
 }
 function col(p,x,y,z,height,r=.22,n=8){
   const [a,,b]=p(x,0,z),h=height;
   turn(a,b,n,[[y,r*1.42],[y+.095*h,r*1.42,tan],[y+.11*h,r,pale],[y+.86*h,r*.92,milk],
      [y+.88*h,r*1.22,rust],[y+.94*h,r*1.43,pale],[y+h,r*1.5,tan]])
 }
 // Recessed arch. A perforated spandrel has a curved intrados and a straight
 // lintel. A separate architrave covers the reveal on its outer rim.
 function arch(p,x,y,z,r,high,thickness,depth,pointed=false,spandrel=false,n=16){
   const at=(u,a)=>x+(r+a)*Math.sin(u);
   const ht=(u,a)=>y+(high+a)*Math.cos(u)*(pointed?1-.34*Math.abs(Math.sin(u)):1);
   for(let i=0;i<n;i++){
     const a=Math.PI*(i/n-.5),b=Math.PI*((i+1)/n-.5);
     const A=at(a,0),B=at(b,0),L=ht(a,0),R=ht(b,0),a1=at(a,thickness),b1=at(b,thickness);
     if(spandrel)wedge(p,A,B,z-depth,z,L,R,y+high+.54,y+high+.54,null,pale,milk,tan,rust);
     for(let j=0;j<2;j++){
       const u=z+(j?.13:0),q=u-(j?.16:depth);
       const l=ht(a,thickness),r1=ht(b,thickness),t=j?.57:1;
       const P=p(mix(A,a1,t),mix(L,l,t),u),Q=p(mix(B,b1,t),mix(R,r1,t),u),
             M=p(A,L,u),N=p(B,R,u),S=p(A,L,q),T=p(B,R,q),
             V=p(mix(A,a1,t),mix(L,l,t),q),W=p(mix(B,b1,t),mix(R,r1,t),q);
       cap(P,Q,N,M,j?(i%4===2?pale:milk):(i%3===0?tan:rust));
       cap(V,S,T,W,rust);cap(M,N,T,S,j?tan:deep);cap(V,W,Q,P,milk);
       if(i===0)cap(V,P,M,S,tan);if(i===n-1)cap(Q,W,T,N,tan)
     }
   }
 }
 function archBay(p,y,z,w,h,tex,detail=1){
   block(p,0,y,z,w,h,.53,tex,milk,tan);
   const r=.307*w,v=y+h*.59,rise=h*.294;
   for(const s of sides){
     col(p,r*s,y+h*.13,z+.075,h*.46,.018*w,6);
     if(detail>1)col(p,(r+.04*w)*s,y+h*.13,z+.044,h*.46,.015*w,6)
   }
   arch(p,0,v,z+.105,r,rise,.048*w,.21,true,false,12);
   block(p,0,y+h*.114,z+.21,w*.795,h*.017,.42,tan,milk);
   block(p,0,y+h*.954,z+.12,w+.02,h*.036,.25,tan,chalk)
 }
 function apse(x,z,y,r,h,pitch,n,tex,pointed=true){
   for(let i=0;i<n;i++){
     const angle=TAU*(i+.5)/n, a=Math.PI/n, k=r*Math.cos(a), w=2*r*Math.sin(a);
     const p=basis(x+k*Math.sin(angle),z+k*Math.cos(angle),angle);
     const b=y+h;
     if(pointed)archBay(p,y,0,w+.02,h,tex,2);
     else block(p,0,y,0,w+.01,h,.66,tex);
     block(p,0,y+.03,.23,w+.28,.49,.82,tan,pale);
     block(p,0,b-.23,.32,w+.4,.4,.77,tan,chalk);
     col(p,-w/2,y,.05,h,.32,8);
     const A=p(-w/2,b,0),B=p(w/2,b,0),T=[x,b+pitch,z];
     cap(A,B,T,null,tint('#e8e5de').map(a=>a*(.94+.05*Math.cos(angle))));
     cap(p(-w/2,y,0),p(w/2,y,0),[x,y,z],null,rust);
     beam(...A,...T,.103,cream,5);
     const q=p(-w/2,b,0);
     turn(q[0],q[2],6,[[b,.36],[b+.54,.37,pale],[b+.72,.48,tan],[b+(pointed?3.62:1.06),0,milk]])
   }
 }
 function pitched(x,z,w,d,y,rise){
   const p=basis(x,z,0);
   // Frame the gable on the choir end. Two courses of dentils sit under the
   // inclined rake cornice, below the folded snow cap.
   const rear=basis(x,z-d*.5,Math.PI);
   block(rear,0,y-.04,.215,w+.18,.213,.49,pale,chalk);
   for(let s of sides){
     wedge(p,Math.min(0,s*w*.5),Math.max(0,s*w*.5),-d*.5,d*.5,y,y,
       y+.23+(s>0?rise:0),y+.23+(s<0?rise:0),null,tan,['tiles',s<0?.99:.91,[0,0,1.42,d/8]],tan,rust);
     for(let j=0;j<d-1;j+=4.2)beam(x,y+rise+.22,z-d/2+j,x+s*w/2,y+.22,z-d/2+j,.11,pale,5);
     block(p,s*w*.5,y-.14,d/2,.32,.24,d,rust,chalk)
     for(const [offset,r,c] of [[-.22,.085,rust],[-.083,.119,milk],[.066,.084,chalk]])
       beam(...rear(0,y+rise+.22+offset,.173),...rear(s*w/2,y+.22+offset,.173),r,c,5);
     for(let j=1;j<w*.5-.65;j+=.68){
       const h=rise*(1-2*j/w);
       block(rear,s*j,y+.04,.099,.183,h,.22,tan,milk)
     }
   }
   beam(x,y+rise+.23,z-d/2,x,y+rise+.23,z+d/2,.19,chalk,6)
 }
 function tracery(c,w,h){
   const {ink,edge,ivory,stone,patina,light,ashlar,mould,shaft,gem,angel,line,oval,slab,vert,hor,local,arch,finish}
     =marbleWorkshop(c,w,h,440,0,1000);
   ashlar(-220,0,440,1000,25);
   for(let i=0;i<7;i++) {
     const a=162-i*5;
     arch(0,91+i*8.33,a*2,790-i*8.33,true,[edge,light,ivory,patina,stone,ivory,'#30333b'][i],ink,2.5);
   }
   for(let i=-2;i<=2;i++) {
     const x=i*51.6,lo=324+31*Math.abs(i);
     arch(x,lo,48,877-lo,true,vert(lo,865,'#171e25','#3e4650','#262832'),ivory,5);
     for(let j=0;j<11;j++){
       const y=lo+48+j*42;if(y>858)break;
       line([x-21,y,x+21,y],'#1b1820',3.6);
       line([x-20,y,x,y+18,x+20,y,x,y-18,x-20,y],'#b99c734f',2);
     }
     gem(x,lo+37,11);line([x-22,lo+148,x,lo+55,x+22,lo+148],ivory,4)
   }
   for(let d of [-1,1]){
     shaft(d*157,318,10,564);shaft(d*174,272,8,609);
     for(let j=0;j<3;j++){
       const y=254+j*236;arch(d*197,y,39,130,true,vert(y,y+110,ink,stone),edge,2.7);
       angel(d*197,y+28,97);mould(d*197,y+124,43,8);
     }
     oval(d*83,328,35,35,'#232126',ivory,5);gem(d*83,328,18);
     mould(d*156,352,35,12)
   }
   oval(0,259,65,65,'#262b33',ivory,5.4);
   for(let i=0;i<12;i++)local(0,259,1,1,()=>{
     c.rotate(i*TAU/12);line([0,0,[-14,-21,-12,-39],[0,-74,12,-39],[14,-21,0,0]],ivory,3.2)
   });
   gem(0,259,15);mould(0,874,376,16);mould(0,923,441,19);mould(0,26,442,17);
   for(let i=-4;i<=4;i++) {
     slab(i*46,56,32,26,hor(i*46-16,i*46+16,stone,light,patina),edge,1.8);
     gem(i*46,70,11);gem(i*46,963,14)
   }
   finish()
 }
 return {pale,milk,tan,rust,deep,chalk,sides,basis,wedge,block,turn,col,arch,archBay,apse,pitched,tracery}
}

function cathedralShell(){
 const {pale,milk,tan,rust,deep,chalk,sides,basis,wedge,block,turn,col,arch,archBay,apse,pitched,tracery}=churchStoneworks();
 texture('lancet',512,1152,tracery);
 const front=basis(0,0,0),wall=['stone',.995,[0,0,1.1,2.2]],glass=['lancet',1,[0,0,1,1]];
 const X=u=>u*64/1040,Y=v=>1.62+(1375-v)*66/1062;
 function relief(a,b,t,v,z,d=.55){
   block(front,X((a+b)/2),Y(v),z,X(b-a),Y(t)-Y(v),d,
     ['dome',[1.095,1.073,1.054],[(a+520)/1040,(t-313)/1062,(b+520)/1040,(v-313)/1062]],milk,tan)
 }
 function spire(x,z,y,h,w,rich=false,gold=false){
   function lathe(rings,n=8){turn(x,z,n,rings.map(([v,r,c])=>[y+v*h,w*r,c]))}
   lathe([[0,.91],[.038,1.1,tan],[.063,1.07,milk],[.075,.8,rust],[.18,.77,pale],
     [.2,.94,tan],[.219,.93,milk],[.225,.72,rust],[.37,.69,pale],[.39,.89,tan],[.41,.86,milk],
     [.422,.63,rust],[.48,.62,pale],[.5,.8,tan],[.513,.78,milk],[.884,.089,pale],[.89,.21,tan],
     [.9,.21,milk],[.906,.09,deep],[1,.01,gold?'#d8a04e':pale]]);
   if(!rich)return;
   // Lead joints and stepped crockets, with a narrow recessed groove on
   // each face of the spire. The upper needles read against a pale winter sky.
   for(const f of [.107,.282,.433]){
     const radius=f<.2?.801:f<.4?.764:.678;
     lathe([[f,radius],[f+.011,radius,deep],[f+.022,radius+.016,pale]])
   }
   for(let i=0;i<6;i++){
     const a=TAU*i/6,c=Math.cos(a),s=Math.sin(a),p=basis(x,z,a);
     const px=x+s*w*.735,pz=z+c*w*.735;
     turn(px,pz,5,[[y+.054*h,.137*w],[y+.49*h,.118*w,milk],[y+.51*h,.162*w,tan],[y+.653*h,0,pale]]);
     block(p,0,y+.248*h,w*.676,w*.38,h*.112,w*.27,'#72635a',tan);
     beam(x+c*w*.765,y+.503*h,z+s*w*.765,x+c*w*.078,y+.88*h,z+s*w*.078,.055*w,'#796c62',5);
     for(let j=0;j<3;j++){
       const f=.581+j*.085,r=w*(.686-j*.151),v=y+f*h;
       turn(x+c*r,z+s*r,4,[[v,.09*w],[v+.138*w,.115*w,rust],[v+.61*w,0,milk]])
     }
   }
   lathe([[.9,.087],[.913,.181,gold?'#ffd477':pale],[.96,.112,gold?'#ecc06a':milk],[.965,.071,tan],
     [.972,.093,gold?'#e1ae55':pale],[.991,.097,gold?'#fad992':milk],[1,0,tan]],6)
 }
 // Inner and outer buttresses are free-spanning arcs, with a tapered web
 // above each intrados. The clerestory remains visible between them.
 function flyer(s,z,x0,x1,lo,hi){
   const p=basis(0,z,0);
   const point=t=>[s*mix(x0,x1,t),lo+(hi-lo)*t+.71*Math.sin(t*Math.PI),lo-3.1+(hi-lo+2.25)*Math.sqrt(t)];
   for(let i=0;i<10;i++){
     let [a,u,l]=point(i/10),[b,v,m]=point((i+1)/10);
     wedge(p,a,b,-.44,.44,l,m,u,v,['stone',i%3===0?.98:1.025,[i*.13,0,i*.13+.13,.27]],pale,chalk,tan,rust);
     for(let d of [-1,1])beam(a,l,z+d*.4,b,m,z+d*.4,.12,tan,4);
     beam(a,u,z,b,v,z,.188,chalk,5)
   }
 }
 // Five enclosed bays, each aisle stepping down from a tiled ridge.
 const depth=42.4,centre=-22.2;
 for(const [a,b,h,rise] of [[0,9.73,43.15,5.65],[9.73,19.14,31.93,3.2],[19.14,30.34,23.93,3.21]]){
   for(let s of sides){
     const x=s*(a+b)/2;
     block(front,x,0,-1,b-a,h,depth,wall,cream,tan);
     const rear=basis(x,-43.4,Math.PI);
     if(a!==0)archBay(rear,.13,.23,b-a,h-.17,glass,2);
     if(a!==0)pitched(x,centre,b-a+.22,depth+.11,h,rise);
     const base=a===0?32.7:a<11?24.78:.08;
     for(let j=0;j<5;j++){
       const z=-1-depth*(j+.5)/5;
       const p=basis(s*b,z,s*Math.PI/2);
       archBay(p,base,.12,depth/5,h-base,glass,a>15?2:1);
       if(a>15){
         block(p,0,0,.35,depth/5,1.14,.59,wall,pale);
         block(p,0,1.14,.41,depth/5,.17,.72,tan,milk)
       }
     }
   }
 }
 pitched(0,centre,19.86,42.51,43.15,5.65);
 for(const s of sides){
   for(let i=1;i<=5;i++){
     const z=-1-i*depth/5;
     const outer=basis(s*30.38,z,s*Math.PI/2);
     block(outer,0,.04,1.13,1.83,25.31,2.12,wall,milk);
     const strip=['dome',.992,[(520+279)/1040,(746-313)/1062,(520+317)/1040,(1354-313)/1062]];
     block(outer,0,1.54,1.211,1.34,23.62,.28,strip,milk);
     for(let d of sides){
       const side=basis(s*30.29,z+d*.949,d>0?0:Math.PI);
       block(side,0,1.52,.024,1.88,23.35,.23,strip,milk)
     }
     for(let y of [.06,1.61,4.39,16.6,22.92,25.1])block(outer,0,y,1.32,2.15,.28,2.34,tan,chalk);
     for(let q of sides)col(outer,q*.78,1.73,1.14,23.23,.197,6);
     for(let [x,b,h,w] of [[30.04,24.82,11.83,1.04],[19.08,31.37,12.48,.93],[9.49,42.52,8.18,.78]]){
       let p=basis(s*x,z,0);
       block(p,0,b-1.9,1.03,2*w,4.3,2.06,wall,milk);
       spire(x*s,z,b+2.31,h-2.31,w,i===5&&x>18)
     }
     flyer(s,z,30.18,19.02,26.91,32.32);
     flyer(s,z,19.03,9.42,34.32,42.42);
   }
 }
 // Polygonal choir with radial stone mullions, high lantern and lead cap.
 apse(0,-42.4,.015,11.64,37.86,7.65,12,glass);
 apse(0,-29,44.54,7.62,6.13,4.72,10,glass);
 turn(0,-29,10,[[54.45,2.72],[55.4,2.49,rust],[55.9,2.64,milk],[59.81,0,pale]]);
 for(let j=0;j<10;j++){
   const a=TAU*j/10;
   beam(2.58*Math.sin(a),55.84,-29+2.58*Math.cos(a),0,59.82,-29,.087,milk,5)
 }
 turn(0,-29,8,[[59.42,.34],[59.94,.26,tan],[60.2,.33,milk],[61.87,0,'#9e7b43']]);
 // Fold the elevation into five separate recesses. The faces terminate on
 // physical piers and window casings, never above a floating rectangular sheet.
 for(const [a,b,y] of [[-77,77,620],[-276,-170,848],[170,276,848],[-419,-319,961],[319,419,961]]){
   const x=(a+b)/2;
   relief(a,b,y,1375,.014,2.35);
   relief(a,b,y,y+37,.176,.43);
   const top=Y(y);
   block(front,X(x),top-.21,.244,X(b-a),.18,.68,tan,chalk);
   if(x===0){
     relief(-42,42,699,853,.134);
     relief(-59,59,864,1093,.198);
     arch(front,0,Y(747),.217,X(42),Y(667)-Y(747),.183,.31,true)
   }else if(Math.abs(x)<300){
     relief(x-34,x+34,911,1020,.156);
     arch(front,X(x),Y(947),.208,X(31),Y(892)-Y(947),.15,.25,true)
   }
   const gate=x===0?0:(x>0?1:-1)*(Math.abs(x)>300?370:221),a1=x===0?71:44,t=x===0?1105:1194;
   relief(gate-a1,gate+a1,t,1375,.356);
   const h=Y(t+39)-1.62;
   for(let d of sides)col(front,X(gate+d*a1*.743),1.62,.374,h,.175,8);
   block(front,X(gate),1.59,.82,X(a1*1.86),.19,.86,tan,milk)
 }
 for(const s of sides){
   for(let [x,y,b,w] of [[98,363,554,49],[147,363,554,49],[298,514,704,49],[442,660,847,48],[491,649,847,48]]){
     const z=x===98?.96:x===442?.61:.83;
     relief(s*x-w/2,s*x+w/2,b+7,1375,z,3.72);
     const shaft=['dome',.968,[(x+520-w/2)/1040,(b+7-313)/1062,(x+520+w/2)/1040,1]];
     for(let d of [-1,0,1]){
       if((x===98||x===442)&&d===1)continue;
       if((x===147||x===491)&&d===-1)continue;
       const p=basis(X(s*x),z-1.86,Math.PI-d*s*Math.PI/2);
       block(p,0,1.68,d===0?1.899:1.561,d===0?X(w):3.59,Y(b+7)-1.7,.25,shaft,milk);
     }
     for(let a of sides)col(front,X(s*x+a*w*.44),1.73,z+.028,Y(b+7)-1.75,.092,5);
     for(let v of [.01,.115,.553,.844,.993]) {
       const t=1.62+(Y(b+8)-1.67)*v;
       block(front,X(s*x),t,z+.19,3.27,.181,3.32,tan,milk)
     }
     spire(X(s*x),z-1.15,Y(b+8),Y(y)-Y(b+8),1.116,true)
   }
 }
 for(let d of sides)for(let i=0;i<6;i++){
   for(const [x,t,b] of [[163+i*20,646+i*15,855],[327+i*19.6,791+i*19,967],...(i<4?[[19.5+i*20,515+i*15,625]]:[])]){
     const h=Y(t)-Y(b),u=X(d*x);
     block(front,u,Y(b),-.014,1.21,h*.466,1.43,['dome',1,[(d*x+510)/1040,(t+(b-t)*.54-313)/1062,(d*x+530)/1040,(b-313)/1062]],milk,tan);
     spire(u,-.54,Y(b)+h*.45,h*.55,.534)
   }
 }
 for(let d of sides)for(let [x,y,b] of [[263,636,863],[392,762,967]])spire(d*X(x),-1.6,Y(b),Y(y)-Y(b),.68,true);
 // A filigree ridge connects the central pinnacle to the two western towers.
 for(const s of sides){
   for(let j=0;j<7;j++){
     const x=s*(.65+j*.774),y=54.92-.802*j;
     block(front,x,47.61,.14,.52,y-47.61,.73,pale,tan);
     spire(x,-.131,y-.21,2.7+.29*(j%3),.381);
     col(front,x,47.76,.167,y-47.51,.098,5);
     if(j>0)beam(x-.774*s,y+.862,.111,x,y+.094,.111,.119,tan,5)
   }
   for(let [u,v] of [[6.04,52.31],[9.04,52.31],[18.34,42.98],[27.24,34.05],[30.21,34.08]]){
    for(let a of [-1,1])for(let b of [-1,1]){
     const X=u*s+a*1.063,Z=b*.812-.576;
     spire(X,Z,v-.321,4.312+(a+b)*.31,.264)
    }
   }
   for(let y of [20.27,33.49,42.2])for(let j of [6.02,9.02]){
     const x=s*j;
     block(front,x,y,1.362,.81,.22,.75,tan,milk);
     turn(x,1.065,6,[[y+.19,.32],[y+.54,.296,tan],[y+1.58,.181,pale],[y+1.83,.241,milk],[y+2.23,.18,tan],[y+2.51,.04,milk]]);
     spire(x,1.063,y+2.664,2.46,.395)
   }
 }
 // The summit is an octagonal lantern, with a ring of slit windows and a
 // perforated gallery. Its short proportions distinguish it from the four flèches.
 const az=-1.61
 turn(0,az,8,[[47.18,1.49],[52.11,1.422,tan],[54.69,1.122,pale],[54.88,1.287,milk],[55.141,1.33,tan],
   [55.358,1.096,milk],[57.2,1.048,pale],[57.38,1.374,tan],[57.568,1.447,milk],[57.699,1.04,rust],
   [59.448,1.049,tan],[59.559,1.27,rust],[59.714,1.471,milk],[59.882,1.518,pale],[60.072,1.518,tan],
   [60.184,1.131,milk],[61.457,1.106,pale],[61.622,1.229,rust],[61.803,1.271,milk],[62.023,1.071,tan],
   [62.174,.899,pale],[66.479,.256,tan],[66.58,.423,deep],[66.824,.392,pale],[67.03,.274,rust]])
 for(let i=0;i<8;i++){
   const a=i*Math.PI/4,p=basis(0,az,a)
   for(let [b,h,r] of [[55.24,1.756,1.013],[57.929,1.36,1.006],[60.264,1.049,1.066]]){
     block(p,0,b,r,.496,h,.078,deep)
     block(p,0,b+.057,r+.011,.309,h-.244,.063,'#443932')
     for(let d of sides){
       const u=.294*d
       beam(...p(u,b,r+.012),...p(u,b+h,r+.015),.066,milk,5)
       beam(...p(u,b+h,r+.012),...p(0,b+h+.193,r+.043),.072,tan,5)
     }
   }
   for(let d of [-1,0,1]){
      const u=.291*d
      block(p,u,59.894,1.422,.165,.253,.046,'#62503e')
      block(p,u,61.873,1.222,.135,.115,.046,'#876c55')
   }
   beam(...p(0,62.052,.943),...p(0,66.482,.24),.057,deep,5)
   for(let j=0;j<6;j++)gem3(...p(0,62.3+.71*j,.956-.119*j),.082,milk)
 }
 // Small hammered-gold finial and its projecting staff, visible in silhouette.
 const au='#c48c31',shine='#ffdc80'
 turn(0,az,8,[[66.79,.287],[67.12,.254,au],[67.21,.328,shine],[67.42,.252,au],
   [67.991,.142,au],[68.31,.235,shine],[68.386,.166,au],[68.522,.107,au],[68.597,.189,shine],[68.821,.163,au],[68.85,.034,shine]])
 for(const d of sides){
   beam(d*.115,68.168,az,d*.443,68.428,az+.184,.078,au,6)
   beam(d*.119,68.058,az+.024,d*.251,67.306,az+.171,.056,shine,5)
 }
 beam(-.352,67.217,az+.227,-.62,69.415,az+.139,.042,au)
 beam(-.766,69.111,az+.139,-.398,69.117,az+.139,.046,au)
 // Deep light-catching crockets and paired pointed niches along the central gable.
 for(let j=-6;j<=6;j++){
   const u=j*.783,h=5.724-Math.abs(j)*.641
   block(front,u,47.91,.589,.573,h,.212,'#c6b29e',milk)
   block(front,u,48,.617,.362,h-.211,.065,'#6b5848',milk)
   for(let j=0;j<3;j++){
      const y=48.167+(h-.232)*j/3
      block(front,u,y,.672,.451,.116,.096,milk)
      for(const d of sides)beam(u+d*.219,y+.044,.684,u,y+.322,.659,.068,tan,5)
      gem3(u,y+.391,.714,.082,pale)
   }
   for(const d of sides){
     const a=u+d*.316
     beam(a,47.941,.664,a,47.99+h,.664,.083,milk,5)
     beam(a,47.99+h,.664,u,48.554+h,.677,.078,tan,5)
     beam(a,47.91+h,.691,u,48.42+h,.691,.044,milk,5)
   }
   if(Math.abs(j)<4)gem3(u,49.19,.715,.145,pale)
 }
 for(let d of sides){
   for(let j=0;j<2;j++){
    const x=(j?9.04:6.04)*d
    for(let k of [-1,1]){
      const a=x+k*.974
      beam(a,52.449,.985,x,48.742,.985,.104,rust,5)
      beam(a-.078*k,52.421,1.023,x+.144*k,48.924,1.023,.064,milk,5)
      beam(x,52.449,1.011,a,48.742,1.011,.076,tan,5)
      turn(a,.893,6,[[49,.087],[52.7,.118,tan],[53,.191,milk],[54.7,.027,tan]])
    }
    for(let h of [52.312,54.737,57.063,59.032])turn(x,-.224,8,[[h,1.237],[h+.116,1.255,deep],[h+.231,1.344,milk],[h+.31,1.164,tan]])
   }
 }

}

function marketChurch(){
 const {pale,milk,tan,rust,deep,chalk,sides,basis,wedge,block,turn,col,arch,apse,pitched}=churchStoneworks();
 const home=basis(0,0,0),X=a=>40*a/538,Y=b=>1.42+66*(1217-b)/889;
 const art=(a,b,t,v,tone=1)=>['basilica',[1.05*tone,1.023*tone,.99*tone],[(a+269)/538,(t-328)/889,(b+269)/538,(v-328)/889]];
 const wall=['stone',.98,[0,0,1.3,1.69]],zEnd=-24.01,w=X(251);
 function cornice(p,y,length,z=0,d=.5){
   let v=y;
   for(let [h,offset,c] of [[.09,.03,rust],[.195,.17,pale],[.083,.115,deep],[.153,.24,tan],[.089,.335,milk]]){
     block(p,0,v,z+offset,length+offset*2,h,d+offset,c,chalk);v+=h
   }
 }
 function balustrade(p,width,y,z,n){
   for(let i=0;i<n;i++){
     const [x,,Z]=p(width*((i+.5)/n-.5),y,z);
     turn(x,Z,5,[[y,.104],[y+.18,.11,tan],[y+.46,.067,milk],[y+.61,.137,pale],
       [y+.709,.108,tan],[y+.85,.062,pale],[y+.91,.136,tan]])
   }
   block(p,0,y-.1,z+.168,width,.22,.338,tan,milk);
   block(p,0,y+.89,z+.217,width,.156,.44,pale,chalk)
 }
 // The arcades wrap around the structure. Behind each soffit is a continuous
 // walkway with an inner elevation, floor and vaulted entrance.
 function loggia(p,n,span,front){
   const step=span/n;
   for(let k=0;k<2;k++){
     const lower=k===0,t=lower?1023:862,b=lower?1217:1023,y=Y(b),end=Y(t);
     const r=step*.379,spring=Y(lower?1097:936),height=Y(lower?1062:901)-spring;
     block(p,0,y-.18,.16,span+.98,.25,2.8,tan,chalk);
     block(p,0,spring+height+.455,-.07,span+.92,end-spring-height-.46,2.63,wall,milk);
     for(let i=0;i<n;i++){
       const m=i-(n-1)/2,u=m*step,source=front?i-2:[-1,1,0,2][i%4],j=source*90;
       block(p,u,y,-2.11,step,end-y,1.16,art(j-45,j+45,t,b,1.08));
       arch(p,u,spring,.094,r,height,.29,2.26,false,true,14);
       block(p,u,spring+height-.145,.371,.43,.815,.52,tan,milk);
       for(let j=0;j<=10;j++){
         const a=(j/10-.5)*Math.PI;
         const at=k=>p(u+(r+k)*Math.sin(a),spring+(height+k)*Math.cos(a),.247);
         beam(...at(.01),...at(.275),.026,rust,4)
       }
       if(k) {
         const a=p(u,0,0),b1=p(u+1,0,0);
         balustrade(basis(a[0],a[2],Math.atan2(a[2]-b1[2],b1[0]-a[0])),2*r,y+.08,.12,10);
       }
       if(i%2===0&&lower){
         const [x,,z]=p(u,0,-.82);
         turn(x,z,6,[[spring-.58,.029],[spring+height+.3,.03,deep]]);
         turn(x,z,6,[[spring-.93,.046],[spring-.69,.22,tan],[spring-.38,.24,'#fee597'],
           [spring-.25,.273,rust],[spring-.1,0,deep]]);
         face(x,spring-1.83,z+.1,2.4,2.4,'glow',1,5)
       }
     }
     for(let i=0;i<=n;i++){
       const u=(i-n*.5)*step,span1=step-2*r+.011;
       block(p,u,y,.062,span1,end-y-.065,2.45,wall,milk,tan);
       const sx=front?90*(i-2.5):(i%2?45:-45);
       block(p,u,y+.14,.279,span1*.89,end-y-.44,.395,art(sx-9,sx+9,t+8,b-4,1.04));
       for(let side of sides){
         const x=u+side*span1*.46;
         col(p,x,y+.09,.119,spring-y-.085,.161,7);
         block(p,x,spring-.21,.399,.476,.256,.528,tan,milk);
       }
       for(let [dy,high,col] of [[.08,.28,tan],[.38,.14,pale],[end-y-.81,.336,tan]])
         block(p,u,y+dy,.401,span1+.217,high,.735,col,milk);
     }
     cornice(p,end-.526,span+1.42,.25,2.61)
   }
   // An uninterrupted rose-window course above the galleries, each panel
   // cut from a different portion of the original drawing.
   for(let i=0;i<n;i++){
     const x=(i-(n-1)/2)*step,j=(front?i-2:[-2,-1,0,2][i%4])*90;
     block(p,x,Y(862),.037,step,Y(739)-Y(862),2.94,art(j-45,j+45,739,862));
     if(Math.abs(j)===180||j===0){
       const radius=j===0?2.67:1.93;
       for(let k=0;k<26;k++){
         const a1=TAU*k/26,a2=TAU*(k+1)/26;
         const pos=(a,r,z)=>p(x+r*Math.cos(a),Y(814)+r*Math.sin(a),z);
         beam(...pos(a1,radius,.118),...pos(a2,radius,.118),.143,milk,6);
         beam(...pos(a1,radius-.175,.098),...pos(a2,radius-.175,.098),.081,tan,5)
       }
     }
   }
   for(let i=0;i<=n;i++){
     const u=step*(i-n*.5);
     col(p,u,Y(860),.06,Y(767)-Y(860),.43,8);
     block(p,u,Y(861),.508,1.36,.496,.842,pale,milk);
     block(p,u,Y(780),.59,1.52,.66,.952,tan,chalk)
   }
   for(let d of sides){
     block(p,d*(span/2+.444),Y(861),.096,1.57,Y(739)-Y(861),2.42,wall,milk);
     col(p,d*(span/2+.961),Y(860),.17,Y(770)-Y(860),.284,7)
   }
   cornice(p,Y(743)-.31,span+2.36,.162,2.66);
   for(let j=0;j<span/.62;j++){
     const x=-span/2+j*.62;
     block(p,x,Y(758),.367,.218,.479,.492,tan,milk)
   }
   for(let i=0;i<=n;i++){
     const u=(i-n/2)*step;
     block(p,u,Y(740),.035,.82,1.27,.81,wall,chalk);
     block(p,u,Y(740)+1.17,.123,1,.18,1,tan,chalk);
     if(i===0||i===n){
       const [x,,z]=p(u,0,-.38),y=Y(740)+1.35;
       turn(x,z,8,[[y,.34],[y+.22,.26,tan],[y+.53,.39,pale],[y+.68,.28,milk],[y+1,.16,pale],[y+1.14,0,milk]])
     }
     if(i<n){
       const a=p(u+step/2,0,0),q=p(u+step/2+1,0,0);
       balustrade(basis(a[0],a[2],Math.atan2(a[2]-q[2],q[0]-a[0])),step-.43,Y(740)+.15,-.334,13)
     }
   }
 }
 // Core, rear chapels and ambulatory.
 block(home,0,0,-2.63,31.95,Y(740),21.31,wall,chalk);
 loggia(home,5,X(450),true);
 for(let side of sides){
   loggia(basis(side*w,-12.33,side*Math.PI/2),3,20.54,false);
   const p=basis(side*(w-.82),-1.18,side*Math.PI/2);
   block(p,0,.015,.642,2.51,Y(742),1.81,['stone',1,[0,0,.37,4.5]],chalk);
   const back=basis(side*13.91,zEnd,Math.PI);
   block(back,0,0,.291,9.54,Y(740),3.42,art(-224,-136,739,1217,.96));
   for(let d of sides)col(back,d*4.31,.15,.37,Y(741)-.17,.36);
   for(let level of [1023,862,745])cornice(back,Y(level)-.37,9.48,.485)
 }
 const relief=art(-132,-46,741,1217,.96);
 apse(0,-21.73,.063,9.24,31.87,4.6,12,relief,false);
 const west=basis(0,-24.08,Math.PI);
 for(let j=-4;j<=4;j++){
   block(west,j*1.99,31.36,.103,1.99,5.28,.47,art(-117,-67,765,857,.961));
   col(west,j*1.99-.93,31.42,.19,5.15,.155,6)
 }
 cornice(west,Y(743)-.446,18.19,.253);
 pitched(0,-12.24,37.04,23.5,Y(739)-.216,2.44);
 // A shallow segmented cupola sits behind the principal belfry.
 const capY=Y(739)+1.46;
 turn(0,-17.16,16,[[capY-1.4,5.8],[capY+.25,5.72,pale],[capY+.46,5.91,rust],[capY+.69,5.91,chalk],
   [capY+1.71,4.98,'#b8b4b2'],[capY+2.57,3.46,'#dadddb'],[capY+3.04,1.58,chalk],[capY+3.16,0,cream]]);
 for(let j=0;j<16;j++){
   const t=TAU*(j+.5)/16;
   beam(5.95*Math.sin(t),capY+.63,-17.16+5.95*Math.cos(t),3.46*Math.sin(t),capY+2.62,-17.16+3.46*Math.cos(t),.075,tan,4)
 }
 // Clock drum and flanking stone volutes, with matching faces on every side.
 const centreZ=-4.15,base=Y(742),high=Y(618),half=X(56);
 for(let i=0;i<4;i++){
   const p=basis(0,centreZ,i*Math.PI/2);
   block(p,0,base,half,half*2-.148,high-base,2.65,art(-55,55,618,742));
   for(let j=0;j<44;j++){
     const a=j*TAU/44,b=(j+1)*TAU/44;
     const pos=(u,r,z)=>p(r*Math.cos(u),Y(682)+r*Math.sin(u),half+z);
     beam(...pos(a,2.85,.09),...pos(b,2.85,.09),.084,pale,5);
     beam(...pos(a,2.735,.085),...pos(b,2.735,.085),.054,deep,5)
   }
   for(let d of sides)col(p,d*X(48),base+.04,half+.108,high-base-.27,.322,8);
   for(let y of [base+.98,high-.42])cornice(p,y,2*half,half+.126);
 }
 for(let s of sides){
   for(let i=0;i<12;i++){
     const t=i/12,q=t+1/12,w=u=>s*(4.01+u*5.14),h=u=>base+1.11+5.25*(1-u)**2;
     wedge(home,w(t),w(q),-1.26,-.233,base,base,h(t),h(q),['stone',1,[0,0,.09,.71]],tan,chalk);
     beam(w(t),h(t),-.138,w(q),h(q),-.138,.214,milk,6)
   }
   turn(s*9.17,-.71,8,[[base,.45],[base+1.54,.41,tan],[base+1.7,.54,milk],[base+2.12,.28,pale],[base+2.58,0,milk]])
 }
 function belfry(y,end,r){
   const sides=8,half=r*Math.cos(Math.PI/sides),width=r*2*Math.sin(Math.PI/sides),h=end-y;
   turn(0,centreZ,sides,[[y-.36,r*1.07],[y,r*1.167,rust],[y+.24,r*1.151,chalk],[y+.41,r*1.032,tan]]);
   for(let i=0;i<sides;i++){
     const a=TAU*i/sides,p=basis(0,centreZ,a);
     const x=width*.5,opening=width*.316,rise=opening*1.31,spring=end-.66-rise;
     col(p,x,y+.31,half,h-.74,width*.125,7);
     for(let s of [-1,1]){
       block(p,s*width*.408,y+.42,half,width*.191,h-.71,.64,wall);
       col(p,s*width*.334,y+.42,half+.135,spring-y-.43,width*.054,7)
     }
     block(p,0,y+.33,half,width,.18,.76,tan,chalk);
     arch(p,0,spring,half+.141,opening,rise,width*.108,.86,false,true,10);
     if(r>3){
       for(let j=0;j<5;j++)col(p,(j-2)*width/5,y+.34,half,.898,.074,5);
       block(p,0,y+1.19,half+.11,width,.127,.24,tan,milk)
     }
   }
   turn(0,centreZ,sides,[[end-.42,r],[end-.23,r*1.068,rust],[end-.09,r*1.12,pale],[end+.094,r*1.129,chalk]]);
   // Actual hanging bell, visible through the open arcade.
   const base=y+h*.27,size=h*.194;
   turn(0,centreZ,16,[[base-.52,.18],[base,.19,rust],[base,size,deep],[base+.22,size*1.05,'#886348'],
     [base+.45,size*.826,'#564339'],[base+h*.31,size*.625,'#3c3331'],[base+h*.415,size*.47,'#79604c'],
     [base+h*.46,.19,deep],[end,.17,deep]])
 }
 belfry(high,Y(506),3.88);belfry(Y(506)+.09,Y(429),2.69);
 const bottom=Y(429),metal='#736e70';
 let rings=[[bottom,2.39]];
 for(let i=0;i<=8;i++){
   const t=i*Math.PI/16;
   rings.push([bottom+.25+2.16*Math.sin(t),2.212*Math.cos(t),i<3?metal:'#b4b8bc'])
 }
 turn(0,centreZ,16,rings);
 for(let j=0;j<8;j++){
   const v=j*TAU/8;
   for(let i=0;i<6;i++){
     const p=t=>[Math.sin(v)*2.228*Math.cos(t),bottom+.265+2.164*Math.sin(t),centreZ+Math.cos(v)*2.228*Math.cos(t)];
     beam(...p(i*Math.PI/12),...p((i+1)*Math.PI/12),.057,deep,4)
   }
 }
 const y=bottom+2.3;
 turn(0,centreZ,10,[[y-.21,.67],[y+.09,.77,rust],[y+.21,.62,pale],[y+1.2,.48,tan],[y+1.45,.856,metal],
   [y+2.47,.217,metal],[y+2.7,.327,tan],[y+2.97,.185,deep],[y+3,.13,tan]]);
 block(home,0,y+2.98,centreZ+.08,.145,2.32,.16,deep,tan,rust);
 block(home,0,y+4.42,centreZ+.117,1.57,.143,.209,deep,tan,rust)
}
