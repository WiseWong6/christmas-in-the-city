// Gouache textures, sampled on walls, roofs, the landscape and street furniture.
function brushes(c,w,h,W=1000,H=1000){
 c.scale(w/W,h/H);c.lineJoin='round';c.lineCap='round';
 const fill=(x,y,a,b,p)=>{c.fillStyle=p;c.fillRect(x,y,a,b)};
 const path=(arr,p,s,sw=1)=>{c.beginPath();for(let i=0;i<arr.length;i+=2)c.lineTo(arr[i],arr[i+1]);if(p){c.fillStyle=p;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=sw;c.stroke()}};
 const line=(p,s,...pts)=>path(pts,null,p,s);
 const dot=(x,y,r,p)=>{c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=p;c.fill()};
 const glow=(x,y,r,p)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,p);g.addColorStop(1,'#ffd27a00');fill(x-r,y-r,r*2,r*2,g)};
 return {fill,path,line,dot,glow}
}
function paintSky(c,w,h){
 const {fill}=brushes(c,w,h,w,h);
 const g=c.createLinearGradient(0,0,0,h*.68);g.addColorStop(0,'#c8c6c4');g.addColorStop(.59,'#eae6df');g.addColorStop(1,'#fff9e9');fill(0,0,w,h,g);
 const r=randomStream(691);
 for(let i=0;i<1300;i++){
  const x=r()*w,y=r()*h,a=r()*95+12,q=c.createRadialGradient(x,y,0,x,y,a);
  q.addColorStop(0,r()<.6?'#fffeed1e':'#8879740f');q.addColorStop(1,'#eeeade00');
  fill(x-a,y-a,a*2,a*2,q)
 }
}
function snowfield(c,w,h,kind){
 const {line,path,dot,fill}=brushes(c,w,h,1200,1200),r=randomStream(337);
 fill(0,0,1200,1200,'#edeae2');
 for(let i=0;i<17000;i++){
  const x=r()*1200,y=r()*1200,d=2+r()*61;
  line(r()>.43?'#fefffa81':'#a5a09b24',r()*5,x,y,x+d*.3,y+2,x+d,y-4+r()*15)
 }
 const street=(x,y,a,b,size)=>{
  c.save();c.translate(x,y);c.rotate(Math.atan2(b-y,a-x));
  const l=Math.hypot(a-x,b-y);
  for(let j=-size;j<size;j+=7){
   for(let i=-r()*12;i<l;i+=13){
    if(r()*.6<Math.abs(j/size)-.5)continue;
    const fade=clamp(1-Math.abs(j)/size,0,1);
    c.globalAlpha=(.155+r()*.37)*fade;
    fill(i,j,13,7,'#4d443e');fill(i+.7,j+.8,11.7,5.8,r()>.5?'#887766':'#beb0a2')
   }
  }c.restore();
 };
 if(kind==='square'){
  street(-5,744,1240,744,171);street(600,-10,600,760,159);
  street(100,-20,1100,1250,103);street(1100,-20,100,1250,116);
  street(15,130,1200,130,116);street(-20,1100,1230,1100,99)
 }
 // Wind-blown clumps, soiled edges and broken pairs of boot impressions.
 for(let i=0;i<510;i++){
  const x=r()*1200,y=r()*1200,size=r()*43+7;
  if(kind==='square'&&r()>.59)continue;
  for(let j=0;j<17;j++){
   const X=x+size*(r()-.5)*2,Y=y+size*(r()-.5);
   line(j%2?'#fffcf0a3':'#5858591d',.25+r()*2,X,Y,X+13*r(),Y-.6+1.2*r())
  }
 }
 for(let i=0;i<25;i++){
  let x=r()*1200,y=r()*1200,dir=r()*6.28;
  for(let j=0;j<67;j++){
   const a=dir+(r()-.5)*.22,s=Math.sin(a),d=Math.cos(a),side=(j%2?1:-1)*2.86;
   const X=x+side*s,Y=y-side*d;
   if(r()>.157){
    line('#65594e56',1.51+r()*1.94,X,Y,X+3.3*d,Y+3.3*s);
    line('#fffdf9bf',.86,X-s*2,Y+d*2,X+d*3-s*2,Y+s*3+d*2)
   }
   dir+=(r()-.5)*.19;x+=8*d;y+=8*s
  }
 }
 for(let i=0;i<13;i++){
   const x=r()*1200,dx=r()*710-355,dt=r()*3,a=r()*6;
   if(i<4&&kind!=='square'){
    for(let d of [-18,18]){c.beginPath();c.moveTo(x+d,1200);c.bezierCurveTo(x+d+dx,660,x+d-dx,500,x+dx+d,0);c.lineWidth=3;c.strokeStyle='#746a6452';c.stroke();c.lineWidth=1;c.strokeStyle='#fffef3';c.stroke()}
   }else for(let j=0;j<137;j++){const X=x+dx*j/137+Math.sin(j*.049+a)*75+(j%2)*5,Y=j*9;line('#6660593b',2.5,X,Y,X+dt-1.5,Y+3.4)}
 }
}
function woodHouse(c,w,h,kind){
 const {line,fill,dot,path,glow}=brushes(c,w,h,660,840);
 const r=randomStream(388);
 fill(0,0,660,840,kind?'#eadcc4':'#f5e9d4');
 const wood=kind===2?257:kind?569:52;
 fill(0,0,660,wood,kind===1?'#684333':'#795240');
 for(let i=0;i<2768;i++){
   const x=r()*660,y=r()*840
   dot(x,y,1+Math.pow(r(),4)*11,r()>.5?'#65341a0d':'#fff7de23')
 }
 for(let i=0;i<660;i+=14){
  let h=wood;line('#381e1a',2,i,0,i,h);line('#996848',3,i+3,0,i+3,h);
  for(let j=0;j<5;j++)line('#bf8a5d57',r()*3,i+r()*10,0,i+r()*10,r()*h)
 }
 for(let b=0;b<3;b++){
  let base=40+b*222;
  for(let j=0;j<3;j++){
   const x=68+j*219,y=base+(b===2?99:2),a=b===2?183:132;
   if(y>wood&&b<2){
     path([x-29,y-10,x+14,y-16,x+44,y-34,x+73,y-17,x+116,y-11,x+109,y,x+84,y+10,x+4,y+10], '#c6a37c','#94684a',2)
     dot(x+44,y-18,10,'#775339');dot(x+44,y-18,5,'#ddc8a8')
     line('#fff1d9',3,x-24,y-11,x+15,y-18,x+44,y-34,x+77,y-17,x+111,y-12)
    }
    fill(x-8,y-9,105,a+18,'#503324');
   fill(x-3,y-5,95,a+10,'#b79b79');fill(x+2,y,86,a,'#35241e');
   if(b<2)for(let k of [-1,1]){
    let p=x+(k<0?-49:99);fill(p,y,39,a,'#754832');for(let t=2;t<a;t+=9)line('#ab7651',3,p+4,y+t,p+35,y+t)
   }
   const lit=b===2||j===1||j===kind&&b===1;
   for(let q=0;q<2;q++)for(let k=0;k<3;k++){
    const u=x+7+q*40,v=y+6+k*a*.322
    const g=c.createLinearGradient(u,v,u+35,v+a*.28)
    g.addColorStop(0,lit?'#b7824c':'#49342c');g.addColorStop(.77,lit?'#f0bd82':'#867361');g.addColorStop(1,lit?'#fee5a3':'#bea690')
    fill(u,v,35,a*.28,g);line('#ffeed7a1',1.58,u+2,v,u+2,v+a*.28,u+32,v+a*.28)
    if((q===0&&k<2)||(q&&k===0))line('#fae7cfa3',1,u+14,v,u+4,v+a*.28)
   }
   if(j===1||b===2)glow(x+43,y+63,102,'#ffd7749d');
   if(b===2){for(let t=0;t<20;t++){const a=x+r()*78;dot(a,y+105+r()*47,4+r()*7,t%2?'#945936':'#f8e586')}line('#49332a',6,x,y+118,x+90,y+118)}
  }
  if(b!==2){
   for(const x of [112,330,550]){
     const y=base+140
     fill(x-61,y,122,11,'#64432c')
     line('#f1dfc4',4,x-64,y,x+61,y);
     if(kind===2&&b===1)for(let j=0;j<65;j++){
       const t=r()*104-52
       dot(x+t,y-6-r()*8,3+r()*4,j%8?'#314324':'#992322')
     }
   }
  }
 }
 line('#534035',12,0,833,660,833);line('#704533',19,0,8,660,8)
}
function materials(){
 texture('solid',2,2,c=>{c.fillStyle='white';c.fillRect(0,0,2,2)});
 texture('steam',128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'#fffee927');g.addColorStop(1,'#fff8e300');
  c.fillStyle=g;c.fillRect(0,0,128,128)
 });
 texture('sky',768,1152,paintSky);
 texture('plain',1536,1536,(c,w,h)=>snowfield(c,w,h,'plain'),true);
 texture('square',1536,1536,(c,w,h)=>snowfield(c,w,h,'square'),true);
 texture('shade',128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#281808af');g.addColorStop(.57,'#39271e68');g.addColorStop(1,'#291b1500');c.fillStyle=g;c.fillRect(0,0,128,128)});
 texture('glow',128,128,(c,w,h)=>{const {glow,dot}=brushes(c,w,h,128,128);glow(64,64,64,'#ffbd4859');glow(64,64,18,'#ffe283ad');dot(64,64,4,'#fff8cc')});
 for(let j=0;j<3;j++)texture('wood'+j,1040,1344,(c,w,h)=>woodHouse(c,w,h,j));
 texture('tiles',512,512,(c,w,h)=>{
  const {fill,line}=brushes(c,w,h,512,512);
  fill(0,0,512,512,'#d4cabc');
  for(let i=0;i<512;i+=16)for(let j=0;j<512;j+=32){
    fill(i,j,16,32,rand()<.5?'#eee7dc':'#f7f2e7');line('#ada49c',2,i,j,i,j+32,i+16,j+32);line('#fffef7',4,i+4,j+5,i+4,j+29)
  }
 },true);
 texture('dome',2048,2160,paintDuomo);
 texture('basilica',1408,2324,paintBasilica);
 for(let [kind,[w,h]] of Object.entries(sizes)){
   const W=['casa','roma','canal'].includes(kind)?784:1120;
   texture(kind,W,Math.floor(W*h/w),(c,a,b)=>paintPalazzo(c,a,b,kind,31))
 }
 for(const part of ['side','front'])texture('tram'+part,part==='side'?1280:288,356,(c,w,h)=>paintTram(c,w,h,part));

 ornaments();architectureMaterials();winterBrushes();alpineMaterials();arcadePaint();
}
