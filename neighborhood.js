// Infill is placed only after the existing plots have supplied their bounds.
// A local reservation accompanies every new object, including the tree canopy.
// The film streets and the outer banks of their walking routes stay clear.
function neighborhood(){
 district(0,0,331);
 const rng=randomStream(891212),bronze='#4a4336',clay='#b39177',timber='#704837',dark='#574238';
 const sitesTaken=footprints.map(([x,z,w,d])=>[x,z,w+1,d+1]);
 const protect=(x,z,w,d)=>sitesTaken.push([x,z,w,d]);
 for(const q of [
   [54.88,-96,27.66,82],[0,-28,67,107],[0,44,27,48],[-118,-77,106,108],[-118,-25,32,38],
   [-110,51,55,101],[0,154,58,26],[64,154,61,26],[132,126,83,100],
   [0,177,21,25],[64,180,21,28],[139,189,25,28],
   [106,-27,67,136],[106,55,26,46],[-110,64,166,28],
   [-112,114,24,17],[53,-48,24,17],[42,14,24,17],[-64,148,24,17],[-47,-83,24,17],
   [147,18,24,17],[-27,176,24,17],[120,173,24,17]
 ])protect(...q);
 for(let j=-11;j<=11;j++)for(let z of [93,151,193]){
   const X=j*16;
   if((z===193&&X>-28)||(z===93&&(X>68||Math.abs(X+110)<24))||(z===151&&Math.abs(X)<165))continue;
   protect(X,z+6,1.6,1.6);protect(X+6,z+6,3.2,3.2)
 }
 for(let i=0;i<sites.length;i++){
   for(const p of perspectives[i])protect(sites[i][0]+p[0],sites[i][1]+p[2],9,9);
   for(const p of lenses[i]||[])protect(sites[i][0]+p[0],sites[i][1]+p[2],10,10)
 }
 const overlaps=(x,z,w,d,list)=>list.some(([u,v,a,b])=>Math.abs(x-u)*2<w+a&&Math.abs(z-v)*2<d+b);
 const roads=[];
 for(const z of [-142,-36,11.75,94,152,195,226])roads.push([2,z,397,z===11.75?10:8]);
 roads.push([58,62,171,9],[-121.5,-65,153,8]);
 for(const x of [-161,-61])roads.push([x,-5.5,6,51],[x,151,6,146]);
 for(const x of [-38,37,172])roads.push([x,42,8,374]);
 roads.push([73,-22,8,240],[-187,-65,8,156]);
 const claim=(x,z,w,d)=>{
   if(overlaps(x,z,w,d,sitesTaken)||overlaps(x,z,w,d,roads))return false;
   protect(x,z,w,d);return true
 };
 // The same local axes are used for both sides of the street. A half turn
 // rotates furniture, kerb stones, stock and the snow resting on them.
 function plot(x,z,i){
   const dx=[1,0,-1,0][i],dz=[0,1,0,-1][i];
   const pt=(u,y,v)=>[x+u*dx-v*dz,y,z+v*dx+u*dz];
   const slab=(u,y,v,w,h,d,col,top=col)=>box(...pt(u,y,v),i%2?d:w,h,i%2?w:d,col,top);
   return {pt,slab}
 }
 function drift(x,z,w,d,h){
   const n=7,start=rng();
   let prev;
   for(let i=0;i<=n;i++){
     const a=i*TAU/n+start,u=Math.cos(a)*w*.5,v=Math.sin(a)*d*.5,
       ring=[[x+u,.015,z+v],[x+u*.8,h*.68,z+v*.8],[x+u*.52,h*.88,z+v*.42]];
     if(prev){
       quad(prev[0],ring[0],ring[1],prev[1],'solid',v<0?'#d7d3c9':'#e5e2db');
       quad(prev[1],ring[1],ring[2],prev[2],'solid',v<0?'#e6e4dc':'#f1eee6');
       quad(prev[2],ring[2],[x-.07*w,h,z+.06*d],null,'solid',snow)
     }
     prev=ring
   }
 }
 function bench(x,z,i){
   const {pt,slab}=plot(x,z,i);
   for(const q of [-.82,.82]){
     slab(q,.01,0,.102,.437,.516,bronze);
     slab(q,.41,-.29,.075,.594,.081,bronze);
     slab(q,.47,.202,.057,.18,.062,bronze);
     slab(q,.644,-.046,.071,.056,.54,bronze)
   }
   for(let j=-2;j<=2;j++)slab(0,.447,.119*j,2.19,.077,.108,timber,clay);
   for(let j=0;j<3;j++)slab(0,.59+j*.142,-.249,2.12,.121,.058,timber,j===2?snow:clay);
   slab(-.31,.527,-.175,1.42,.033,.155,snow);
   const [a,,b]=pt(.48,0,-.43);drift(a,b,1.02,.45,.163);
   shadow(x,0,z,i%2?1.35:3.5,i%2?3.5:1.35)
 }
 function wall(x,z,i,length,h=.72){
   const {slab,pt}=plot(x,z,i);
   slab(0,.004,0,length,h,.44,'#b3a08f',clay);
   for(let s of [-1,1])quad(pt(-length/2,h,s*.235),pt(length/2,h,s*.235),pt(length/2,0,s*.235),pt(-length/2,0,s*.235),'stone',.94,0,[0,0,length/6,h/6]);
   slab(0,h,0,length+.12,.125,.57,clay,snow);
   for(let s of [-1,1]){
     slab(s*length*.5,.01,0,.52,h+.285,.524,sandLight);
     slab(s*length*.5,h+.27,0,.625,.145,.625,sand,snow)
   }
 }
 function bare(x,z,h){
   const bark='#635548';
   shadow(x,0,z,3.6,2.6);
   drum(x,.02,z,.58,.21,.64,'#897467',8);
   drum(x,.211,z,.58,.087,.57,snow,8);
   drum(x,.22,z,.121,h*.603,.076,bark,6);
   for(let j=0;j<6;j++){
     const a=2.39*j,c=Math.cos(a),s=Math.sin(a),r=h*(.157+.097*rng());
     const p=(f,y)=>[x+f*r*c,y*h,z+f*r*s],u=.285+.046*j;
     beam(...p(0,u),...p(.7,u+.237),.063,bark,4);
     beam(...p(.7,u+.237),...p(.89,u+.429),.036,bark,4);
     beam(...p(.75,u+.297),...p(1.22,u+.397),.021,bark,4);
     beam(...p(.38,u+.142),...p(.74,u+.41),.023,bark,4);
     beam(...p(.15,u+.064),...p(.68,u+.246),.036,snow,4)
   }
 }
 function parterre(x,z,w,d){
   const k=Math.min(w,d),h=.53+rng()*.18;
   box(x,.015,z,w,h,d,'#8e8069',snow);
   box(x,h+.02,z,w-.17,.32,d-.17,'#344637','#666958');
   for(let s of [-1,1])drift(x+s*w*.184,z,w*.613,d*.95,h+.65);
   if(k>2.4)drum(x,h+.313,z,k*.33,.22,k*.238,'#43503c',8)
 }
 function court(x,z,type){
   if(!claim(x,z,16,12))return;
   floorAt(x,.017,z,15.2,11.15,'street',1.07,0,[0,0,1.22,1]);
   floorAt(x,.022,z,11.24,8.31,'square',.939);
   for(let s of [-1,1]){
     wall(x+4.49*s,z-4.99,0,5.1,.78);
     wall(x+7.21*s,z-.62,1,7.63,.46);
     parterre(x+5.94*s,z+.9,1.36,5.54);
     bench(x+s*4.36,z+.07,s===1?1:3);
     bare(x+s*4.66,z-3.34,4.26+rng());
     drift(x+s*6.25,z-3.76,1.41,1.34,.383)
   }
   if(type===0){
     drum(x,.037,z,1.78,.216,1.78,clay,12);
     drum(x,.254,z,1.61,.331,1.59,sandLight,12);
     drum(x,.59,z,1.66,.113,1.69,snow,12);
     drum(x,.71,z,1.54,.049,1.57,'#9aa09c',12);
     drum(x,.753,z,.397,1.76,.286,bronze,8);
     drum(x,1.818,z,.32,.44,.98,'#777363',12);
     drum(x,2.258,z,.98,.131,.994,snow,12);
     drum(x,2.51,z,.242,.64,.063,bronze,8)
   }else{
     for(let s of [-1,1])parterre(x+1.447*s,z,1.8,2.82);
     lamp(x,z,3.85)
   }
 }
 function stall(x,z,i){
   const {slab,pt}=plot(x,z,i);
   slab(0,.018,0,4.47,.106,2.998,dark,timber);
   slab(0,.122,-1.32,4.35,2.57,.19,timber);
   slab(0,.198,.99,4.149,.789,.57,'#76462c',clay);
   for(let s of [-1,1]){
     for(let a of [-1,1])slab(s*2.067,0,a*1.22,.129,2.658,.134,dark);
     slab(s*2.08,.09,0,.141,1.02,2.43,timber);
     quad(pt(-2.48,3.346,0),pt(2.48,3.346,0),pt(2.48,2.57,s*1.725),pt(-2.48,2.57,s*1.725),'tiles',s===1?.988:.874);
     quad(pt(s*2.215,2.557,-1.74),pt(s*2.215,3.352,0),pt(s*2.215,2.557,1.74),null,'solid',timber);
     slab(0,2.433,s*1.711,4.92,.158,.146,dark,snow)
   }
   const band=['#8b3a3c','#3e5748','#683839'][Math.floor(rng()*3)];
   for(let k=0;k<11;k++){
     slab(-2.01+k*.401,2.122,1.71,.391,.31,.066,k%2===1?band:cream);
     slab(-1.86+k*.37,.993,1,.298,.122+rng()*.18,.32,k%3?'#ae5733':'#c79947')
   }
   quad(pt(-2.05,2.52,-1.204),pt(2.05,2.52,-1.204),pt(2.05,.2,-1.204),pt(-2.05,.2,-1.204),'market');
   for(let j=-1;j<=1;j++)slab(j*1.34,2.143,.617,.119,.39,.119,'#ffcb69');
   shadow(x,.005,z,6.3,4.7)
 }
 // Mooring rings are connected only on the quay side. Two landing fillets
 // descend from each raised bridge without obstructing the canal boat lanes.
 for(let x of [-161,-61]){
   for(let s of [-1,1]){
     const z=64+s*15.5;
     for(let j=0;j<3;j++)box(x,0,z+s*(.17+j*.33),6.61,.327-j*.106,.34,'#b3a08c',snow);
     for(let sign of [-1,1]){
       const u=x+sign*3.26,v=z+s*.31;
       box(u,0,v,.447,1.22,.626,sandLight);
       box(u,1.175,v,.592,.148,.794,sand,snow);
       drum(u,1.326,v,.185,.29,.115,bronze,8);
       drum(u,1.608,v,.136,.268,.165,'#f8ce87',6);
       drum(u,1.875,v,.204,.148,.034,bronze,6)
     }
   }
 }
 for(let x of [-174.15,-147.45,-72.55,-36.95]){
   const z=51.61;
   for(let j=0;j<9;j++)box(x,-.16,z+.291*(j-4),6.11,.195,.282,timber,j%4?clay:cream);
   for(let dx of [-2.67,2.67])for(let dz of [-.87,.97]){
     drum(x+dx,-1.12,z+dz,.108,1.766,.102,dark,7);
     drum(x+dx,.64,z+dz,.128,.077,.128,bronze,7)
   }
   for(let j=0;j<3;j++){
     const X=x-1.93+j*.65,Z=z+.683;
     box(X,.04,Z,.57,.472,.565,'#885835',clay);
     for(let a of [-1,1])box(X,.04,Z+a*.281,.592,.077,.049,dark)
   }
 }
 for(const x of [-192.34,-27.66]){
   for(let i=0;i<=10;i++){
     const z=51.1+2.56*i;
     drum(x,-1,z,.104,1.77,.107,bronze,6);
     if(i===0)continue;
     for(let d of [0,1])beam(x,d?.496:.708,z-2.56+d*1.28,x,d?.708:.496,z-1.28+d*1.28,.027,bronze,4)
   }
 }
 // Smaller secondary plots between the long rows, set back for daylight.
 for(let [x,z,w,d] of [[-185,26,10,10],[-172,26,11,10],[-147,26,11,10],[-134,26,10,10],
   [-83,26,11,10],[-70,26,10,10],[-51,26,10,10],[-18,175,10,11],[18,176,10,11],
   [50,182,11,11],[81,180,11,11],[99,179,10,10],[155,180,11,11],[182,176,10,11],
   [57,-153,11,10],[91,-153,11,10],[103,-153,11,10],[138,-153,11,10],[150,-153,11,10],
   [143,68,10,10],[156,66,11,11],[57,70,10,11],[71,81,10,11]]){
   if(!claim(x,z,w+.71,d+.87))continue;
   house(x,z+d/2,['casa','canal','terra','roma'][Math.floor(4*rng())],w,9.1+rng()*4.56,d,0,0,[.979,.935,.899])
 }
 for(const [j,[x,z]] of [[-145,122],[-78,123],[-24,123],[17,123],[58,28],[-75,17],
    [-139,21],[7,-152],[21,-152],[107,-131],[84,-132],[129,-132],[145,-132],
    [58,-132],[49,203],[77,203],[87,62],[88,76],[60,43],[63,102],[180,125],[152,67],
    [-185,-25],[-50,124],[55,60],[25,185],[86,182],[98,163],[67,69]].entries())court(x,z,j%2);
 // Add perimeter blocks once the sight lines and pedestrian courts are reserved.
 // Parcel tests include public squares, waterways, street widths and building footprints.
 const lotRand=randomStream(4633);
 for(const r of [[0,11.5,82,10],[0,170,19,43],[64,171,20,47],[132,175,37,42],
   [0,-102,70,59],[106,-106,42,36],[-119,-160,203,85],[-127,-75,111,94],
   [0,124,55,14],[64,121,63,15],[106,35,26,84],[-110,14,26,42]])protect(...r);
 const colors=[[.985,.947,.881],[.862,.922,.91],[1,.973,.922],[.884,.869,.872],[.983,.907,.85]];
 for(const Z of [236,178,102,64,37,25,-7,-48,-84,-110,-132,-157,-186,202,163,119,85,51,-22,-62,-96]){
   for(let j=-17;j<18;j++){
    const X=(j+.23*Math.cos(Z))*12.64;
    if((Z>227&&Math.abs(X)>158)||(Z< -170&&X< -4)||Math.hypot(X,Z)>275||lotRand()<.127)continue;
    const w=10.68+lotRand()*.787,d=8.84+lotRand()*1.753;
    if(!claim(X,Z,w+.434,d+.467))continue;
    const kind=['terra','canal','roma','casa','arcade'][Math.floor(5*lotRand())];
    const h=9.1+lotRand()*7.85;
    house(X,Z+d/2,kind,w,h,d,0,0,colors[Math.floor(5*lotRand())])
   }
 }
 // Smaller lots finish short blocks along the cross streets. Keep the
 // sightline to each landmark, its water and its pedestrian courts clear.
 const secondary=randomStream(11424);
 for(const z of [184,163,104,-126,65,-85,202,132,37,-24,-49,-109,-7,-63,81,239,-151]){
   for(let i=-16;i<=16;i++){
     const x=i*11.55+(z%2?2.32:-3.6);
     if(Math.hypot(x,z)>271||secondary()<.17||(z<-58&&x<-35)||(z<-93&&x<40)
       ||(z>155&&x>109&&x<157)||(z>195&&x<19&&x>-28)||(z>40&&z<76&&x>83&&x<129))continue;
     const w=7.21+secondary()*2.81,d=6.76+secondary()*2.11;
     if(!claim(x,z,w+1.61,d+1.96))continue;
     const type=['casa','terra','canal','arcade'][Math.floor(secondary()*4)];
     house(x,z+d*.5,type,w,8.3+secondary()*7.36,d,0,0,colors[Math.floor(5*secondary())])
   }
 }
 // A row of winter stalls frames the fountain seen from the upper terrace.
 // Benches on the square face inwards, leaving the gathering space free.
 for(let s of [-1,1]){
   for(let k=0;k<4;k++){
     const x=s<0?104.4:161.4,z=153.7+k*9.64;
     if(!overlaps(x,z,6,6,footprints)){
       if(k===0||k===2)stall(x,z,s>0?3:1);
       else {parterre(x,z,2.19,4.5);lamp(x,z+3.12,4.53);bench(x-s*1.83,z,s>0?3:1)}
       protect(x,z,7.4,7.94)
     }
   }
 }
 for(const [x,z] of [[132,183],[144,184],[156,185],[101,188],[91,185],[117,185]]){
   if(!overlaps(x,z,5,7,footprints)){
     if(x!==144)lamp(x-2.8,z,4.61);
     bench(x,z,2);parterre(x,z+.92,3.2,1.32);
     tree(x+2.39,z+1.3,4.96);protect(x,z,7.21,4.25)
   }
 }
 // Lay narrow connectors on contiguous vacant ground. Clip each passage
 // at the outer wall or protected square, then keep kerbs outside its width.
 function alley(a,b,c,east=true,width=3.04){
   let next=a;
   const rect=(u,v)=>east?[(u+v)/2,c,v-u,width]:[c,(u+v)/2,width,v-u];
   for(let k=a;k<=b;k++){
     if(k<b&&!overlaps(...rect(k,k+1),sitesTaken))continue;
     if(k-next>=4){
       const lot=rect(next,k),v=width/2,uv=[0,0,(k-next)/10,1];
       roads.push(lot);
       if(east)floorAt(lot[0],.013,c,k-next,width,'street',.973,0,uv);
       else quad([c-v,.019,next],[c-v,.019,k],[c+v,.019,k],[c+v,.019,next],'street',.98,0,uv)
     }
     next=k+1
   }
 }
 for(const x of [-161,-61]){
   alley(18,48,x,false,4.24);
   protect(x,48,7.44,2.08);
   protect(x,80,7.44,2.08)
 }
 for(let [a,b] of [[-197,-137],[-83,-24]]){
   alley(a,b,47, true,2.79);
   alley(a,b,19,true,2.64)
 }
 for(const x of [-195,-25])alley(13,94,x,false,3.39);
 for(const [a,b,z] of [[-192,-40,127],[-38,81,118],[-193,81,88],[-182,-36,187],[37,177,190],
   [38,171,-121],[43,172,56],[-192,37,-149]])alley(a,b,z);
 // A few civic seats face the canal. Keep an opening to every pier.
 for(const x of [-187,-181,-168,-155,-141,-79,-67,-55,-43,-32]){
   if(claim(x,49.29,3.33,1.24))bench(x,49.29,0)
 }
 // Small arcaded market lanes. The central carriageway remains walkable.
 for(let [a,b,z,i] of [[-186,-67,122,0],[-30,89,123,2],[44,88,71,0],[-178,-32,24,0],
   [80,168,138,0],[-179,183,-154,0],[147,193,30,0],[45,165,203,2],[-180,-46,146,0]]){
   for(let x=a;x<=b;x+=8.2){
     if(rng()<.58||!claim(x,z,6.64,4.92))continue;
     stall(x,z,i)
   }
 }
 // Discontinuous snow banks, curbs and benches. Suppress the curb through
 // intersections, passages, and every reserved market or camera approach.
 for(const [x,z,w,d] of roads){
   const east=w>d,length=Math.max(w,d),span=Math.min(w,d),n=Math.floor(length/4);
   for(let s of [-1,1])for(let j=0;j<n;j++){
     let a=(j+.5)*4-length/2,b=s*(span/2+.396),X=x+(east?a:b),Z=z+(east?b:a);
     if(!claim(X,Z,east?3.98:.57,east?.57:3.98))continue;
     box(X,.001,Z,east?3.96:.23,.118,east?.23:3.96,clay,cream);
     let k=rng();
     if(k<.238){
       drift(X,Z,east?3.39:.525,east?.525:3.39,.208+.159*rng())
     }else if(k<.425){
       let u=X+(east?0:s*1.56),v=Z+(east?s*1.56:0);
       if(!claim(u,v,east?3.24:2.076,east?2.076:3.24))continue;
       if(k<.303)bench(u,v,east?(s===1?2:0):(s===1?1:3));
       else if(k<.372){
         parterre(u,v,east?2.88:1.11,east?1.11:2.88)
       }else {
         drum(u,0,v,.333,.88,.335,bronze,8);drum(u,.876,v,.36,.125,.291,clay,8);
         drum(u,1.01,v,.196,.056,.19,dark,8)
       }
     }
   }
 }
 // Finish the shorter streets after all squares, curbs and visitor routes.
 completeStreets(claim,protect,overlaps,roads,sitesTaken)
}

function completeStreets(claim,protect,overlaps,roads,taken){
 const r=randomStream(173131), types=['canal','terra','arcade','roma','casa']
 const colors=[[1.01,.884,.837],[.916,.958,.974],[.999,.961,.887],[.94,.889,.844],[.928,.943,.864],[1.061,.987,.913]]
 const choice=list=>list[Math.floor(r()*list.length)]
 const blocked=[
   [-110,49,167,60],[-110,21,11,27],[-118,-96,102,61],[-120,-173,178,73],
   [-118,-29,34,52],[-6.9,41,10,15],[0,-130,70,13],[106,-90,44,45],
   [64,121,63,15],[0,124,55,14],[132,98,43,53],[0,177,15,25],[64,174,18,34],[140,187,18,41],
   [0,120,8,31],[64,126,10,34],[-8,189,9,12],[55,-138,17,16],
   [-11,5,11,12],[3,7,17,12],[33,-40,9,17],[176,53,8,15]
 ]
 for(const b of blocked)protect(...b)
 for(const [X,Z] of sites)protect(X,Z,9,9)
 const coat=(x,z)=>.069*Math.sin(z*.037+x*.129)+.141*Math.cos(x*.047-z*.11)
 const cottages=[]
 // Build addresses on both sides of the existing through roads. Shorter
 // plots face across each block. Longer roofs face the nearest public way.
 function place(x,z,w,d,front,angle=0,edge=false,lease=claim){
   if(x<-27&&z<-135||Math.abs(x)>243||z>258||z< -224)return false
   if(x<-201&&z< -80||x>155&&z< -177||Math.hypot(x,z-15)>270+9*Math.cos(x*.06))return false
   const c=Math.cos(angle),s=Math.sin(angle),C=Math.abs(c),S=Math.abs(s)
   const A=w*C+d*S,B=d*C+w*S
   if(!lease(x,z,A+.663,B+.727))return false
   const kind=choice(types),color=choice(colors)
   const center=1-clamp(Math.hypot(x,z-7)/287)
   const height=(edge?7.89:8.44)+center*4.066+r()*(edge?4.043:6.82)
   cottages.push({x,z,w,d,A,B,c,s,front,kind,color,height,seed:Math.floor(r()*2147483647)})
   return true
 }
 for(const [x,z,w,d] of roads){
   const east=w>d,length=Math.max(w,d),span=Math.min(w,d)
   if(length<26)continue
   for(const side of [-1,1]){
     const start=(east?x:z)-length*.5,end=start+length
     let at=start+2*r()
     while(at<end-5.8){
       const dx=7.51+r()*5.26,depth=7.18+r()*3.89
       const center=at+.5*dx
       const v=side*(.5*span+1.557+depth*.5+r()*.712)
       const a=east?center:x+v,b=east?z+v:center
       const front=east?(side<0?0:2):(side<0?1:3)
       const built=place(a,b,east?dx:depth,east?depth:dx,front)
       at+=built?dx+1.028+(r()<.196?3.467:0):2.937
     }
   }
 }
 // A less regular outer ring of inns and terraced homes, with a belt of
 // trees beyond them. Each rotated building gets a conservative footprint.
 for(let row=0;row<3;row++){
   const radius=202+row*19.571
   for(let a=-Math.PI;a<Math.PI;a+=.0587){
     const theta=a+.016*r(),rho=radius+11.38*Math.sin(6*a)+4.79*Math.sin(a*11+row)+4.11*r()
     const x=rho*Math.sin(theta),z=22+rho*Math.cos(theta)
     if(z< -127&&x<8||r()<.186)continue
     place(x,z,7.884+3.451*r(),7.136+3.419*r(),2,-theta+.134*Math.cos(theta*11),true)
   }
 }
 for(const [x0,x1,z0,z1] of [[-90,184,-117,82],[-186,187,82,218],[-191,-48,-37,23],[-192,202,121,228],[-201,203,-167,112]]){
   for(let j=0;j<427;j++){
     const w=6.811+r()*4.745,d=6.709+r()*3.229
     const x=mix(x0,x1,r()),z=mix(z0,z1,r())
     const direction=coat(x,z)
     place(x,z,w,d,Math.floor(r()*4),direction)
   }
 }
 // Narrow party-wall lots and the outer ends of the Alpine lane. For the
 // film and map, retain the actual viewing cones and pedestrian forecourts.
 const clearance=footprints.map(([x,z,w,d])=>[x,z,w+.32,d+.32])
 clearance.push(...cottages.map(({x,z,A,B})=>[x,z,A+.326,B+.326]))
 for(const q of taken)if(q[2]<24&&q[3]<23)clearance.push(q)
 clearance.push(...roads,...blocked,[0,-31,55,97],[0,40,20.4,53],[0,11,83,12],
   [106,-26,56,141],[106,49,21,62],[-117,-82,37,105],[-110,25,27,68],
   [132,123,65,101],[0,150,57,26],[64,153,59,31],[55,-96,28,82],
   [132,189,42,30],[127,66,38,27],[-64,148,25,18],[147,18,25,18],[42,14,25,18],
   [-112,114,25,18],[53,-48,25,18],[-47,-83,25,18],[-27,176,25,18],[120,173,25,18],
   [-25,75,9,16],[64,172,20,43],[0,172,20,38],[-118,-32,36,55])
 const lease=(x,z,w,d)=>{
   if(overlaps(x,z,w,d,clearance))return false
   clearance.push([x,z,w,d]);protect(x,z,w,d)
   return true
 }
 for(const [u,v,X,Z,side] of [[-188,-52,-183,-76,1],[-70,-141,-62,-39,1],
  [-31,-139,-10,46,1],[11,-46,34,73,3],[57,-41,161,52,3],
  [-178,-32,-73,-17,0],[-176,20,-46,46,2],[-152,-35,-81,-15,0],
  [-190,87,177,138,0],[-182,155,158,215,2],[-196,-126,-140,-41,1],
  [-92,-124,-64,-36,3],[141,-124,215,163,1],[37,14,94,116,3]]){
   const vertical=side%2,from=vertical?v:u,last=vertical?Z:X
   for(let i=vertical?u:v;i<(vertical?X:Z);i+=6.875){
     for(let k=from;k<last;k+=1.876){
       const x=vertical?i:k,z=vertical?k:i
       if(x<-192&&z<-69||z>20&&z<78&&x<-27||x>81&&x<132&&z<81||z>50&&z<90&&x>100)continue
       const length=5.674+2.735*r(),span=5.914
       if(place(x,z,vertical?span:length,vertical?length:span,side,0,true,lease))k+=length-.89
     }
   }
 }
 // Group by neighbourhood for frustum and reflection culling.
 for(let row=-3;row<=3;row++){
   for(let col=-3;col<=3;col++){
     const block=cottages.filter(p=>Math.round(p.x/88)===col&&Math.round(p.z/88)===row)
     if(!block.length)continue
     district(0,0,360)
     for(const {x,z,w,d,c,s,A,B,kind,color,height,front,seed} of block){
       const old=plotTransform,rotate=([a,b,t])=>[x+(a-x)*c-(t-z)*s,b,z+(a-x)*s+(t-z)*c]
       const start=footprints.length
       plotTransform=rotate
       try{
         house(x,z+d/2,kind,w,height,d,0,0,color,front)
         const f=footprints[start]
         f[2]=A;f[3]=B
         const random=randomStream(seed)
         const side=Math.sign(front===0||front===1?1:-1)
         const along=front%2===0
         const L=along?w:d,wall=cityWall(x+(along?0:side*w/2),0,z+(along?side*d/2:0),front)
         const t=random()
         if(t<.559){
           const {block,p,rod}=wall
           const n=t<.263?7:4
           const shutter=choice(['#762e32','#2f443c','#814536','#776247','#394343'])
           for(let j=0;j<n;j++){
             const u=(j+.5-n*.5)*(L-.674)/n,a=(L-.677)/n*.501
             quad(p(u-a,3.334,.027),p(u+a,3.334,.027),p(u+a,2.924,.821),p(u-a,2.924,.821),'solid',j%2?shutter:'#f4deba')
             block(u,2.794,.798,2*a,.14,.067,j%2?shutter:'#ead3b9',snow)
           }
           for(const q of [-1,1])rod(q*(L*.5-.47),2.497,.05,q*(L*.5-.47),2.92,.834,.029,'#43342d')
           const u=side*(L*.5-.939)
           rod(u,3.02,.189,u,3.017,.759,.036,'#3e3024')
           block(u,2.399,.672,.249,.397,.226,'#ffdc86')
           block(u,2.787,.672,.31,.131,.317,'#563b2e',snow)
           const [px,,pz]=p(u,0,.769)
           spillAt(px,pz,5.879,.76)
         }
         if(random()<.716){
           // A ridge cap and a tiny rooftop stove chimney visible from above.
           const X=x+(random()>.5?-1:1)*w*.181
           const cap=Math.min(w*.176,2.412)
           chimney(X,height,z-d*.075,cap+.623,.453,true)
         }
       }finally{plotTransform=old}
     }
   }
 }
 district(0,0,417)
 // The gas standards stand inside the kerb, off the running and tram lanes.
 const lanterns=[]
 const lampLight=(x,z,k)=>{
   const h=4.319*k
   drum(x,.019,z,.179,.351,.122,'#2e302d',5)
   drum(x,.362,z,.084,h-.382,.043,'#352922',5)
   drum(x,h,z,.201,.512,.293,'#ffdf97',6)
   drum(x,h+.492,z,.352,.27,.033,'#352d27',6)
   for(let j=0;j<3;j++){
     const a=TAU*j/3,C=Math.cos(a),S=Math.sin(a)
     beam(x+.196*C,h,z+.196*S,x+.304*C,h+.517,z+.304*S,.023,'#422823',3)
   }
   spillAt(x,z,7.36*k,1.07)
   lanterns.push([x,z,h])
 }
 for(const [x,z,w,d] of roads){
   const east=w>d,L=Math.max(w,d),span=Math.min(w,d)
   if(span<3.97||L<24)continue
   for(let j=0,t=6.18;t<L-4;t+=12.756,j++){
     const side=j%2?-1:1,b=(span*.5-.423)*side,u=t-L*.5
     const X=x+(east?u:b),Z=z+(east?b:u)
     if(Z<-23&&X<-168||overlaps(X,Z,1.12,1.12,taken)||overlaps(X,Z,.621,.621,roads.filter(a=>a[0]!==x||a[1]!==z)))continue
     if(streetLights.some(([a,b])=>Math.hypot(X-a,Z-b)<5.568))continue
     lampLight(X,Z,.924+r()*.181)
   }
 }
 // A glow remains attached to each standard even when seen from the air.
 animate((t,cam)=>{
   for(const [x,z,h] of lanterns){
     if(!isVisible(x,h,z,2.711))continue
     const k=clamp((cam.y-8)/135)
     const span=2.261+3.171*k
     face(x,h+.249-span*.5,z,span,span,'glow',1,5,Math.atan2(cam.x-x,cam.z-z))
   }
 })
 const thicket=(x,z,height,field=false)=>{
   if(!field&&!claim(x,z,height*.371,height*.371))return
   const level=x<-34&&z<-129?ridge(x+118,z+85):0
   if(level>.3)return
   tree(x,z,height,false,0,false)
   if(!field){
     shadow(x,.021,z,height*.771,height*.329,.573)
     footprint(x,z,height*.134,height*.134,height*.682,'tree')
   }
 }
 // Small larches occupy the awkward corners of narrow parcels.
 for(let i=0;i<1184;i++){
   const x=mix(-208,209,r()),z=mix(-136,233,r())
   if(Math.hypot(x,z-14)>263||r()<.317)continue
   thicket(x,z,3.171+r()*6.731)
 }
 // Cold wind leaves open glades between clusters of firs around the town.
 for(let i=0;i<79;i++){
   const a=i*2.399963,dist=285+45*r()
   const x=dist*Math.sin(a),z=dist*Math.cos(a)
   for(let j=0;j<13;j++){
     let u=x+(r()-.5)*49,v=z+(r()-.5)*52
     if(Math.hypot(u,v)<277||Math.hypot(u,v)>352)continue
     thicket(u,v,6.757+r()*11.782,true)
   }
 }
}
