function ornaments(){
 texture('attic',1200,480,paintCrown);
 texture('loggia',1024,256,paintLoggia);
 texture('dormer',256,256,(c,w,h)=>{
 const {fill,path,line}=brushes(c,w,h,256,256);fill(32,88,192,168,'#c1b198');fill(54,89,148,170,'#332924');fill(65,95,126,169,'#685b4f');
 line('#b59f83',8,128,90,128,256);line('#c4ae93',6,51,165,206,165);
 path([10,93,128,5,249,93,237,114,128,48,20,117],'#6e503d','#31201b',5);
 line('#fff9ec',17,8,91,128,10,247,91)
 });
 texture('gable',672,300,(c,w,h)=>{
 const {fill,line,path,dot}=brushes(c,w,h,672,300);
 path([0,300,336,4,672,300],'#76513a','#40281b',9);
 for(let j=-21;j<=21;j++){let x=336+j*15;line('#4c301f',4,x,23+13*Math.abs(j),x,300);line('#ae835d',3,x+5,28+13*Math.abs(j),x+5,300)}
 line('#402b1f',22,13,295,336,10,662,294);line('#fff9e8',17,8,275,336,4,664,275);
 fill(293,150,86,113,'#d1c0ab');fill(302,161,68,98,'#322620');
 line('#c6ab8c',6,336,160,336,259);line('#c6ab8c',5,301,201,371,201);dot(336,92,17,'#d9c59d')
 });
 texture('stone',512,512,(c,w,h)=>{
 const {fill,line}=brushes(c,w,h,512,512);
 fill(0,0,512,512,'#947e6b');for(let j=0;j<16;j++)for(let i=-1;i<9;i++){
 let x=i*64+j%2*32,y=j*32;fill(x+1,y+1,63,31,['#dac9b5','#e0d0bb','#dbccb9','#d4c1ac'][Math.floor(rand()*4)]);line('#f5e8d7',2,x+2,y+2,x+62,y+2)
 }
 },true);
 texture('railing',512,120,(c,w,h)=>{
 const {fill,dot,line}=brushes(c,w,h,512,120);
 for(let i=0;i<12;i++){
 const x=(i+.5)*512/12;
 line('#907965',18,x,9,x,118);line('#f3e6d8',11,x-3,10,x-3,111);
 dot(x,53,15,'#998470');dot(x-3,51,12,'#e8dbc6');fill(x-15,80,30,14,'#c0a992')
 }
 for(let y of [0,92]){fill(0,y,512,27,'#624d3c');fill(0,y+1,512,20,'#e7d8c9');fill(0,y+1,512,7,'#fffdf0')}
 });
 texture('market',512,440,(c,w,h)=>{
 const {fill,path,line,dot,glow}=brushes(c,w,h,512,440);
 fill(0,0,512,440,'#633a26');
 for(let y=0;y<440;y+=19){line('#3a2118',3,0,y,512,y);line('#b37343',2,0,y+3,512,y+3)}
 fill(32,44,447,236,'#37201b');fill(50,61,412,206,'#aa5632');
 for(let i=0;i<3;i++){
  for(let j=0;j<23;j++){
   const x=48+j*17,y=110+i*68;
   fill(x,y-between(9,36),12,38,['#eec985','#d79c57','#d75032','#c27936','#603b24'][Math.floor(rand()*5)]);
   dot(x+7,y-18,4,'#ffe99c')
  }
  fill(32,109+i*68,450,16,'#553323')
 }
 fill(19,263,475,17,'#db995b');fill(15,282,482,11,'#3f231d');
 for(let x=18;x<512;x+=10){let y=27+22*Math.sin(x*.0185);dot(x,y,12,'#223225');if(x%30===18){dot(x,y,7,'#fffed3');glow(x,y,32,'#ffd268')}}
 for(let x=112;x<490;x+=142){glow(x,130,122,'#ffc665bf');dot(x,90,14,'#fffac4')}
 });
 texture('silk',256,256,(c,w,h)=>{
 const {fill,path,line,dot}=brushes(c,w,h,256,256);fill(0,0,256,256,'#eed8ac');
 path([0,0,256,0,201,256,54,256],'#9b2532','#b88634',8);
 for(let x of [15,244])line('#f9dc89',5,x,0,x,245)
 });
 texture('frieze',256,128,(c,w,h)=>{
 const {fill,path,line,dot}=brushes(c,w,h,256,128);
 fill(0,0,256,128,'#7d3325');fill(0,8,256,112,'#cd8942');
 path([0,24,68,46,127,13,188,46,256,24,252,92,127,114,0,92],'#ab3a27','#ffe28d',9);
 dot(128,62,34,'#e2a649');dot(128,60,22,'#8c522c');
 for(let i=0;i<8;i++)dot(16+32*i,104-7*Math.cos(i*.79),6,'#fff4be')
 });
}
const sizes={salon:[12,20],arcade:[12,17],venezia:[16,21],canal:[14,17],forte:[12,19],terra:[10,16],roma:[18,17],casa:[12,15]};
const cream='#f4ede0',snow='#f7f5ef',umber='#4d352c',sand='#c2ad95',sandLight='#e0ccb2';
function buildingPlots(){return footprints.filter(lot=>lot[5]==='building')}
function people(...args){crowd(...args)}
function pot(x,z,y=0,h=2){
 drum(x,y,z,.29,.52,.4,'#804732');drum(x,y+.4,z,.44,.13,.42,'#a26650');
 tree(x,z,h,true,y+.49,true,false)
 const r=randomStream(Math.round(x*1923+h*9334))
 for(let j=0;j<33;j++){
    const t=(j+.53)/34,a=TAU*(j*.3617+r()*.117),k=.26*h*(1-t)**.837,B=y+.529+h*(.101+t*.708)
    const X=x+Math.cos(a)*k,Z=z+Math.sin(a)*k
    gem3(X,B,Z,h*(.011+r()*.012),j%7?snow:'#efd5b1')
    if(j%3)gem3(X+.015,B+.016,Z+.021,h*.012,cream)
 }
 shadow(x,y+.006,z,1.32,.781,.73)
}
