// Two elevations, drawn at architectural scale. Origin is the centre line,
// with y increasing down the drawing. No external textures or fonts.
function marbleWorkshop(c, w, h, span, top, base) {
  c.save();
  c.beginPath(); c.rect(0,0,w,h); c.clip();
  c.scale(w / span, h / (base - top));
  c.translate(span / 2, -top);
  c.lineJoin = 'round'; c.lineCap = 'round';
  let seed = 1709;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const ink = '#493b36', edge = '#706055', dark = '#302927', smoke = '#614f43aa';
  const light = '#fffaf0', ivory = '#e6dbca', stone = '#c7b5a5', patina = '#958274';
  function gradient(x,y,X,Y, ...colors) {
    const g = c.createLinearGradient(x,y,X,Y);
    colors.forEach((color,i) => g.addColorStop(i/(colors.length-1),color));
    return g;
  }
  const hor = (a,b,...colors) => gradient(a,0,b,0,...colors);
  const vert = (a,b,...colors) => gradient(0,a,0,b,...colors);
  function render(fill,stroke,width=1.1) {
    if(fill) { c.fillStyle=fill; c.fill(); }
    if(stroke) { c.lineWidth=width; c.strokeStyle=stroke; c.stroke(); }
  }
  function draw(pts,fill,stroke=ink,th=1.1) {
    c.beginPath(); c.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;) {
      const p=pts[i++];
      if(Array.isArray(p)) c.quadraticCurveTo(...p);
      else c.lineTo(p,pts[i++]);
    }
    if(fill) c.closePath();
    render(fill,stroke,th);
  }
  const line=(p,s=ink,t=1)=>draw(p,null,s,t);
  function box(x,y,w,h,f,s=null,t=1.1){
    c.beginPath();c.rect(x,y,w,h);render(f,s,t);
  }
  const slab=(x,y,w,h,f,s,t)=>box(x-w/2,y,w,h,f,s,t);
  function oval(x,y,r,h,f,s=ink,t=1) {
    c.beginPath(); c.ellipse(x,y,r,h,0,0,2*Math.PI); render(f,s,t);
  }
  function local(x,y,sx,sy,fn) {
    c.save(); c.translate(x,y); c.scale(sx,sy); fn(); c.restore();
  }
  function arch(x,y,w,h,point,fill,s=ink,t=1) {
    const a=x-w/2,b=x+w/2,k=Math.min(h,w*(point ? .9 : .5)),m=y+k;
    c.beginPath(); c.moveTo(a,y+h); c.lineTo(a,m);
    c.bezierCurveTo(a,m-k*.6,x-w*.16,y+k*(point?.1:0),x,y);
    c.bezierCurveTo(x+w*.16,y+k*(point?.1:0),b,m-k*.6,b,m);
    c.lineTo(b,y+h);render(fill,s,t);
  }
  // Cut-stone courses with mismatched joints, warm veining and fine erosion.
  function ashlar(x,y,w,h,size=12) {
    const dyes=['#d4c7b9','#d8c9ba','#eedfd1','#ddd2c5','#c6b7ab','#e7d8c8','#c9baa9','#d5c6bc','#d6cabf'];
    c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip();
    for(let v=y;v<y+h;v+=size) {
      let u=x-size*rand();
      while(u<x+w) {
        const dx=size*(1+rand()*1.8);
        const color=dyes[Math.floor(rand()*dyes.length)];
        box(u,v,dx,size,color,'#72645361',.65);
        line([u,v+1,u+dx,v+1],'#fff8e983',.8);
        for(let j=0;j<4;j++){
          const a=u+rand()*dx,b=v+rand()*size;
          line([a,b,a+rand()*6,b+rand()*3-2],rand()<.5?'#53322522':'#fff6eb4d',.4+rand());
        }
        u+=dx;
      }
    }
    box(x,y,w,h,vert(y,y+Math.min(54,h),'#3d271fa6','#3d271f00'));
    c.restore();
  }
  function mould(x,y,w,h=10) {
    slab(x,y+2,w,h+4,'#40281d45');
    draw([x-w/2,y, x+w/2,y, x+w/2-3,y+h,x-w/2+3,y+h],
      vert(y,y+h,light,ivory,'#806b5e',stone,ivory),edge,.9);
    line([x-w/2+1,y+1,x+w/2-1,y+1],light,1.3);
    line([x-w/2+1,y+h*.55,x+w/2-1,y+h*.55],ink,.85);
  }
  function shaft(x,y,w,h) {
    slab(x,y,w,h,hor(x-w/2,x+w/2,patina,light,ivory,stone,'#8b7665'),edge,.9);
    for(let i=-1;i<=1;i+=2) {
      const a=x+i*w*.27;
      line([a,y+2,a,y+h-2],i<0?light:smoke,w*.065);
    }
  }
  function gem(x,y,r=4) {
    oval(x,y,r,r,patina);
    for(let j=0;j<6;j++) {
      const a=j*Math.PI/3;
      oval(x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,r*.28,r*.28,ivory,edge,.5);
    }
    oval(x,y,r*.26,r*.26,light,edge,.6);
  }
  function angel(x,y,height,gold=false) {
    local(x,y,height/40,height/40,()=>{
      const hi=gold?'#fff4ac':light, mid=gold?'#d4a34a':ivory, lo=gold?'#9b692a':patina;
      const cloth=hor(-7,7,mid,hi,mid,lo);
      oval(.7,4.8,3.5,4.6,cloth,edge);
      line([-2,4,.4,3,2,4],edge,.75);
      draw([-2,8,-6,10,-5,20,-3,21,-6,37,-3,39,1,37,5,39,4,29,3,23,7,18,5,11,2,8],cloth);
      line([-6,12,-2,18,4,12,4,16,0,21,-5,22],lo,1.7);
      line([-6,12,-2,17,4,11],hi,1.8);
      line([-3,35,-.3,22,1,34,2,26,4,36],lo,1.25);
      line([-4,35,-1,24],hi,1.3);
      slab(0,39,13,1.4,mid,edge);
    });
  }
  function relief(x,y,w,h) {
    slab(x,y,w,h,vert(y,y+h,patina,ivory),edge);
    slab(x,y+2,w-4,h-4,stone,light,.9);
    gem(x,y+h/2,Math.min(w,h)*.39);
    for(let d of [-1,1]) {
      const u=x+w*.39*d;
      line([u,y+4,[x+d*w*.23,y+7,x+d*5,y+h/2],[u,y+h-6,u,y+h-4]],edge,.85);
    }
  }
  function rail(x,y,w,h,n) {
    slab(x,y,w,h,'#55463f',edge);
    const q=w/n;
    for(let i=0;i<=n;i++){
      const a=x-w/2+i*q;
      shaft(a,y,q*.44,h);
      oval(a,y+h*.36,q*.32,h*.21,ivory,edge,.64);
    }
    mould(x,y-2,w+5,3.5);mould(x,y+h-2,w+6,4);
  }
  function finish(){
    c.globalCompositeOperation='source-atop';
    // Faded vertical stains, broken chalk hatching, and a wash of snow light.
    for(let i=0;i<span*.57;i++){
      const x=(rand()-.5)*span,y=top+rand()*(base-top);
      box(x,y,rand()*6,rand()*100,'#6342300e');
    }
    for(let i=0;i<span*15;i++){
      const x=(rand()-.5)*span,y=top+rand()*(base-top);
      line([x,y,x+rand()*4,y-rand()*4],rand()<.55?'#3825231a':'#fff9eb1e',rand()*1.3+.35);
    }
    slab(0,top,span,base-top,vert(top,base,'#e0e1f518','#fff2e10a','#51372211'));
    c.restore();
  }
  return {ink,edge,dark,smoke,light,ivory,stone,patina,rand,hor,vert,draw,line,box,slab,oval,local,arch,
    ashlar,mould,shaft,gem,angel,relief,rail,finish};
}

function paintDuomo(ctx,w,h) {
  const {ink,edge,dark,smoke,light,ivory,stone,patina,rand,hor,vert,draw,line,box,slab,oval,local,arch,
    ashlar,mould,shaft,gem,angel,relief,rail,finish} = marbleWorkshop(ctx,w,h,1040,313,1375);

  function pinnacle(x,y,bottom,width,gold=false) {
    local(x,y,width/38,(bottom-y)/240,()=>{
      angel(0,0,31,gold);
      mould(0,31,10,3);
      draw([-16,127,0,33,16,127],hor(-15,15,patina,light,ivory,stone,edge));
      for(const d of [-1,1]) {
        line([d*6,121,d,38],ink,1);
        line([d*13,122,d*2,48],edge,1);
        for(let j=0;j<6;j++){
          const a=d*(3+j*1.65), b=57+j*11;
          draw([a,b+5,a+d*2,b-5,a+d*2.6,b+2],ivory,ink,.8);
        }
      }
      shaft(0,124,29,116);
      for(const [v,k] of [[123,42],[165,35],[200,38]]){
        for(let d of [-1,0,1]){
          const a=d*10;
          arch(a,v+4,9,k-3,true,vert(v,v+k,ink,stone));
          shaft(a+4.4,v,1.8,k);
          if(!d)angel(a,v+11,k-11);
        }
        mould(0,v,34,4.7);
      }
      for(const d of [-1,1]) {
        const u=14*d;
        draw([u-3.6,147,u,98,u+3.6,147],ivory);
        line([u,118,u,159],edge,1.3);
      }
      mould(0,236,39,4);
    });
  }
  function crest(x,y,width,h) {
    local(x,y,width/26,h/100,()=>{
      box(-13,60,26,40,stone);
      draw([-13,65,0,5,13,65,13,99,-13,99],vert(20,94,ivory,stone,light,stone));
      draw([-12,65,0,28,12,65,0,48],ivory,edge);
      arch(0,48,22,49,true,vert(52,90,ink,stone),edge,1.4);
      arch(0,57,17,40,true,ivory,light);
      arch(0,69,14,27,true,vert(72,95,dark,patina));
      oval(0,62,4.2,4.8,dark);
      gem(0,62,2.4);
      for(const d of [-1,1]){
        line([d*11,59,d*.7,13],light,1);
        line([d*8,44,d*11,32],edge,1);
        oval(d*10,34,1.4,1.8,ivory);
      }
      line([0,22,0,0,-1,0],ink,1.25);
      line([-4,7,4,7],ink,1.5);
      oval(0,2,1.45,2.2,ivory);
    });
  }
  function buttress(x,top,foot,width) {
    local(x,top,width/49,(foot-top)/820,()=>{
      const st=hor(-24,24,patina,ivory,stone,light,ivory,stone,patina);
      slab(3,8,55,800,'#5a433450');
      slab(0,7,46,802,st,ink);
      ashlar(-22,13,44,795,12.6);
      for(const [y,end] of [[0,279],[279,392],[392,726]]) {
        const h=end-y;
        for(let d of [-1,0,1]){
          const a=17*d,r=d?5:10;
          arch(a,y+17,r*2,h-35,true,vert(y+25,y+66,edge,stone,ivory),edge);
          shaft(a-r,y+24,2.6,h-33);
          line([a+r-1,y+33,a+r-1,end-21],light,1);
        }
        if(y<392){
          const v=y===0?155:y+24, length=y===0?57:47;
          arch(0,v,16,length,true,vert(v,v+length,ink,patina));
          angel(0,v+11,length-10);
          mould(0,v+length,19,5);
        }
        if(y===0) {
          for(let d of [-1,1]){
            const a=d*12;
            draw([a-10,117,a,70,a+10,117,a,87],ivory,edge,1.2);
            line([a-9,112,a,65,a+9,112],light,1.1);
            gem(a,74,3.7);
            shaft(a+7*d,45,3.2,196);
            for(let j=0;j<5;j++) {
              const v=92+j*27, u=a+d*6;
              mould(u,v,6.3,3.3);
            }
          }
        }
        for(let v=y+46;v<end-28;v+=13) {
          if ((y===0 && v>140 && v<218) || (y===279 && v<350)) continue;
          const a=rand()*24-12;
          box(a-9,v,rand()*9+14,13,rand()<.5?'#73574b23':'#fffaf423','#846f6266',.65);
          line([-20,v+1,20,v+1],'#614d413b',.82);
        }
        for(let d of [-1,0,1]){
          const a=d*16;
          draw([a-8,y+7,a,y+27,a+8,y+7],ivory,edge);
          draw([a-8,end-1,a,end-(h>175?48:22),a+8,end-1],st,edge);
          line([a-6,end-2,a,end-23,a+6,end-2],light,.9);
        }
        mould(0,y+6,47,4);
      }
      for(let d of [-1,1]){
        shaft(d*21,94,4,627);
        for(const y of [101,279,392,551,704]) mould(d*21,y,7,3);
      }
      for(let i=0;i<3;i++) {
        const x=(i-1)*14;
        arch(x,552,10,48,true,stone,edge,.9);
        if(i===1) angel(x,565,35);
        mould(x,598,12,4);
      }
      angel(0,644,44); mould(0,689,19,6); relief(0,701,28,22);
      slab(0,727,49,83,st,edge);
      mould(0,726,55,9);mould(0,741,51,4);
      relief(0,751,27,25);
      mould(0,785,51,6);
      mould(0,792,55,14);mould(0,809,55,10);
    });
  }
  function gothic(x,y,width,height) {
    local(x,y,width/88,height/176,()=>{
      for(const [i,col] of [[0,ink],[2,stone],[5,light],[8,patina],[11,dark],[13,ivory],[16,'#1b2026']])
        arch(0,i*1.4,88-i*2,176-i*1.4,true,col,ink,1);
      for(let i=-1;i<=1;i++){
        const a=i*18;
        arch(a,75,17,101,true,null,ivory,2);
        line([a-9,136,a,89,a+9,136],ivory,2.4);
        arch(a,124,17,52,true,null,stone,1.9);
        gem(a,89,4);
      }
      oval(0,55,21,22,'#181e21',ivory,2.4);
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;
        line([0,55,[16*Math.cos(a-.3),55+16*Math.sin(a-.3),20*Math.cos(a),55+20*Math.sin(a)]],ivory,1.3);
      }
      gem(0,55,5);
      for(let d of [-1,1]){
        shaft(d*37,77,5,99); mould(d*37,76,11,6);
        angel(d*38,103,42);
        mould(d*38,145,15,5);
      }
      mould(0,174,110,8);
      for(let d of [-1,1]) relief(d*38,184,16,17);
    });
  }
  function pediment(y,w,round) {
    const a=w*.5;
    slab(0,y+3,w-5,15,'#311d145e');
    if(round) {
      for(let i=0;i<4;i++){
        const u=a-3*i;
        draw([-u,y,[0,y-a*1.1+i*9,u,y]], [ivory,patina,light,stone][i],ink);
      }
    } else{
      draw([-a,y,0,y-a*.47,a,y],ivory);
      line([-a+2,y+2,0,y-a*.47+2,a-2,y+2],edge,3);
      draw([-a*.78,y,0,y-a*.33,a*.78,y],stone);
    }
    mould(0,y,w,5);
  }
  function entry(x,y,width,door,big) {
    local(x,y,width/95,width/95,()=>{
      const high=door?142:98;
      slab(2,2,87,high+4,'#2f1b1288');
      slab(0,0,77,high,hor(-40,40,stone,patina,stone,ivory,patina),edge);
      for(let d of [-1,1]){
        shaft(d*35,0,10,high);
        mould(d*35,4,15,5);
        relief(d*35,10,10,12);
        mould(d*35,22,12,4);
        if(big&&door) for(let j=0;j<24;j++)gem(d*35,28+4.5*j,2.5);
      }
      pediment(0,95,door);
      if(big&&door){
        relief(0,-6,51,26);
        for(let j=-1;j<=1;j++)angel(j*13,-3,19);
      } else if(door) relief(0,11,37,14);
      else gem(0,7,9);
      mould(0,27,53,4);
      arch(0,32,45,high-32,false,door?'#1b191a':'#252e34',ink,2.4);
      if(door)slab(0,35,46,high-35,'#161517');
      ctx.save();
      arch(0,33,44,high-33,false,null,null);ctx.clip();
      for(let j=38;j<high;j+=door?32:15) {
        for(let d of [-1,1]) slab(d*11,j,20,door?29:14,door?'#272224':'#2a3239',dark,1.4);
        line([-21,j,21,j],'#d4c9b943',.8);
        if(door) {
          for(let d of [-1,1]){
            slab(d*11,j+3,16,24,'#211e20','#483832',.7);
            slab(d*11,j+6,11,17,'#282021','#121218',1);
          }
        }
      }
      line([0,33,0,high],dark,2);
      if(!door)for(let d of [-1,1])line([d*12,34,d*12,high],smoke,1.2);
      ctx.restore();
      if(!door) {
        rail(0,high,48,15,11);mould(0,high+16,92,8);
        for(let d of [-1,1]){
          relief(d*34,high+25,12,14);
          if(big)angel(d*38,high-33,33);
        }
      }
    });
  }
  for(const [width,y] of [[994,964],[598,852],[289,620]]){
    slab(0,y,width,1375-y,stone,ink);
    ashlar(-width/2,y,width,1375-y);
    slab(0,y,width,1375-y,hor(-width/2,width/2,'#3d2b2260','#fffaf000','#fff7ed15','#39281d55'));
  }
  pinnacle(0,314,602,49,true);
  for(let d of [-1,1]) {
    pinnacle(d*263,636,862,24);
    pinnacle(d*392,762,966,20);
    pinnacle(d*468,679,958,33);
    for(let i=0;i<6;i++) {
      crest(d*(163+i*20),646+i*15,22,210-i*15);
      crest(d*(327+i*19.6),791+i*19,22,177-i*19);
    }
    for(let i=0;i<4;i++) crest(d*(19.5+i*20),515+i*15,21,112-i*15);
  }
  crest(0,497,32,128);
  for(const [a,b,y] of [[-84,84,618],[152,282,848],[-282,-152,848],[315,446,960],[-446,-315,960]]) {
    rail((a+b)/2,y,b-a,16,Math.round((b-a)/14));
    mould((a+b)/2,y+16,b-a+6,10);
    for(let j=a+7;j<b;j+=19) relief(j,y+26,8,12);
  }
  gothic(0,668,91,175);
  entry(0,893,123,false,true);entry(0,1140,157,true,true);
  for(let d of [-1,1]){
    gothic(d*221,890,65,120);
    for(let a of [221,370]){
      entry(d*a,1049,90,false,false);
      entry(d*a,1221,103,true,false);
    }
    for(let [x,y,b,w] of [[98,363,554,49],[147,363,554,49],[298,514,704,49],[442,660,847,48],[491,649,847,48]]) {
      pinnacle(d*x,y,b+8,35);
      buttress(d*x,b,1375,w);
    }
  }
  finish();
}

function paintBasilica(ctx,w,h) {
  const {ink,edge,dark,smoke,light,ivory,stone,patina,rand,hor,vert,draw,line,box,slab,oval,local,arch,
    ashlar,mould,shaft,gem,angel,relief,rail,finish}=marbleWorkshop(ctx,w,h,538,328,1217);

  function oculus(x,y,r,n) {
    local(x,y,r/34,r/34,()=>{
      for(let j=0;j<6;j++){
        const color=[patina,light,ivory,edge,ivory,'#19181a'][j],r=35-2*j;
        oval(0,0,r,r,color,ink,.8);
      }
      for(let j=0;j<n;j++){
        ctx.rotate(Math.PI*2/n);
        const u=54/n;
        draw([0,-2,[-u,-17,-u,-19],[0,-27,u,-19],[u,-14,0,-2]],null,ivory,1.25);
        line([-1,-25,-1,-34],edge,.65);
      }
      gem(0,0,4.1);
    });
  }
  function niche(x,y,k) {
    local(x,y,k,k,()=>{
      arch(0,0,33,62,false,patina,dark);
      arch(0,3,27,58,false,'#493a32',ivory);
      angel(0,10,47);
      mould(0,58,30,5);
    });
  }
  function order(x,y,end,width) {
    local(x,y,width/18,(end-y)/132,()=>{
      shaft(0,0,14,132);
      slab(0,17,9,85,vert(17,100,patina,stone,ivory),edge,.75);
      mould(0,0,22,5);
      mould(0,6,18,2.5);
      for(const d of [-1,1]){
        gem(5.7*d,10,2.9);
        line([0,15,1.5*d,11,3.5*d,13],edge,1.4);
      }
      mould(0,15,16,2.5);
      mould(0,103,17,3);
      mould(0,107,19,4);
      slab(0,111,18,17,hor(-9,9,light,ivory,stone,patina),ink);
      mould(0,127,21,5);
    });
  }
  function arcade(x,y,end,i,lit) {
    local(x,y,1,1,()=>{
      const H=end-y;
      const shade=vert(0,H,lit?'#62422f':'#453832',lit?'#aa7960':'#8d7462',lit?'#735745':'#66574f');
      arch(0,0,85,H,false,stone);
      for(let j=-6;j<=6;j++) {
        const a=j*Math.PI/15;
        line([Math.sin(a)*31,42-Math.cos(a)*31,Math.sin(a)*42,42-Math.cos(a)*42],edge,.75);
      }
      arch(0,3,78,H-3,false,ivory);
      arch(0,7,71,H-7,false,shade);
      arch(0,11,66,H-11,false,null,dark,1.25);
      slab(0,44,68,1.5,smoke);
      if(i===0) {
        arch(0,17,52,H-17,false,'#504237',ink);
        for(let j=-6;j<=6;j++) {
          const a=j*Math.PI/13;
          line([0,43,Math.sin(a)*23,43-Math.cos(a)*23],ink,1);
        }
        slab(0,47,56,H-47,'#775e50',ink);
        slab(0,52,48,H-52,'#171619',dark);
        for(let u of [-11,11]) slab(u,55,19,H-56,'#272527',ink);
        if(!lit) {
          angel(0,70,38);
          mould(0,108,33,6);
        }
      } else if(Math.abs(i)===1) {
        niche(0,40,.84);
      } else {
        oculus(0,34,12,8);
        slab(0,66,33,H-66,patina,ink);
        slab(0,71,26,H-71,'#282527',dark);
        line([0,72,0,H],ink,2);
        draw([-19,63,0,54,19,63],stone);
        mould(0,62,41,4);
      }
      slab(0,42,65,H-42,hor(-33,33,'#1f170f77','#43241915','#150e0e44'));
      for(let d of [-1,1]){
        shaft(d*33,44,5,H-44);
        mould(d*33,41,9,5);
      }
      draw([-5,1,0,8,5,1],stone);gem(0,3,3.5);
      if(!lit) rail(0,H-19,71,16,12);
    });
  }
  function lantern(x,y,r) {
    line([x,y-38,x,y],dark,1.7);
    const glow=ctx.createRadialGradient(x,y,2,x,y,r);
    glow.addColorStop(0,'#fff7bd9e');glow.addColorStop(.18,'#ffca763c');
    glow.addColorStop(1,'#ff942300');
    oval(x,y,r,r,glow,null);
    local(x,y,1,1,()=>{
      draw([-5,-5,0,-10,5,-5,3,5,0,8,-3,5],dark);
      draw([-4,-4,4,-4,3,4,0,6,-3,4],'#fffad2','#ffda8c');
    });
  }
  function belfry(y,bottom,w,bell) {
    local(0,y,w/103,(bottom-y)/94,()=>{
      slab(0,0,93,94,hor(-47,47,patina,ivory,ivory,patina),ink);
      for(let i=-1;i<=1;i++){
        const x=i*32, span=i===0?26:18;
        arch(x,22,span,63,false,stone,ink,1.5);
        arch(x,26,span-5,59,false,'#231f21',dark);
        arch(x,29,span-7,55,false,null,edge);
        slab(x,44,span-8,40,vert(44,84,'#201e2100','#7f8084'),dark);
      }
      if(bell){
        line([0,28,0,43],dark,2.6);
        oval(0,65,2,4,ink);
        draw([-9,64,-6,59,[-8,44,0,44],[8,44,6,59],9,64],hor(-8,8,dark,'#666665',dark),dark);
        line([-5,49,5,49],edge);
        line([-8,62,8,62],patina);
      }
      for(let x of [-45,-18,18,45]) order(x,12,88,x===18||x===-18?11:6);
      mould(0,0,103,9);mould(0,9,97,6);
      for(let x=-42;x<43;x+=5)slab(x,11,2,4,ivory,edge,.8);
      rail(0,84,98,12,22);
    });
  }
  // Lantern, lead cupola, bell chamber and the clock.
  line([0,329,0,367],dark,1.8);
  line([-7,335,7,335],dark,1.8);
  line([-3,331,3,331],dark);
  oval(0,355,3.3,4,patina);
  draw([-11,375,0,360,11,375],hor(-11,11,ink,patina,dark));
  shaft(0,375,14,28);slab(0,378,6,14,dark,edge);
  mould(0,374,22,4);
  oval(0,422,29,27,hor(-29,29,'#504e4b','#cdd1d0','#9b9d9d','#514e4d'),dark,1.6);
  for(const d of [-1,1]) {
    line([0,395,[d*17,398,d*13,423]],dark,1.2);
    line([0,395,[d*25,400,d*26,423]],ink,.85);
  }
  mould(0,420,60,7);mould(0,427,64,6);
  belfry(433,501,71,false);
  mould(0,501,99,13);
  belfry(512,615,104,true);
  slab(0,619,111,119,ivory,ink);
  ashlar(-55,619,110,119,13);
  for(let d of [-1,1]) {
    local(0,0,d,1,()=>{
      draw([52,648,[67,704,120,712],119,734,50,734],stone);
      draw([52,656,[77,679,92,694],[99,704,118,709],[78,719,52,675]],ivory,ink,1.2);
      line([55,663,[74,713,118,712]],light,2.3);
      gem(58,661,7);gem(117,711,7);
      order(48,642,733,15);
    });
  }
  mould(0,618,125,11);mould(0,630,118,6);
  mould(0,637,113,6);
  for(let i=-51;i<=51;i+=4)slab(i,630,2,5,ivory,ink,.65);
  oval(0,682,39,39,patina,ink,1.5);
  oval(0,682,36,36,'#f3ebd8',ink,1.7);
  oval(0,682,33,33,null,edge,.8);
  oval(0,682,21,21,null,edge,.9);
  const numbers=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  local(0,682,1,1,()=>{
    for(const num of numbers) {
      local(0,-27,1,1,()=>{
        const s=3.7;
        for(let j=0;j<num.length;j++) {
          const a=s*(j-(num.length-1)/2),ch=num[j];
          if(ch==='I')line([a,-4,a,4],dark,1.3);
          else if(ch==='V')line([a-1.6,-4,a,4,a+1.6,-4],dark,1.1);
          else {line([a-1.5,-4,a+1.5,4],dark);line([a+1.5,-4,a-1.5,4],dark);}
        }
      });
      ctx.rotate(Math.PI/6);
    }
    line([-10,5,18,-11],dark,1.85);
    draw([-7,4,-14,6,-15,10,-11,9],ink);
    oval(0,0,2.4,2.4,patina,dark);
  });

  for(let d of [-1,1]){
    rail(d*182,721,130,18,24);
    for(let x of [138,227,245]) {
      angel(d*x,681,37);
      shaft(d*x,718,13,20);
      mould(d*x,717,16,3);
    }
  }
  slab(0,739,505,478,ivory,ink);
  ashlar(-252,739,504,478,13);
  slab(0,739,505,478,'#cfbbab63');
  for(const [y,end,lit] of [[1054,1215,true],[892,1022,false]]){
    for(let i=-2;i<=2;i++) arcade(i*90,y,end,i,lit);
    for(let x of [-246,-226,-136,-46,46,136,226,246]) order(x,y-2,end,19);
    slab(0,y-18,504,25,vert(y-18,y+7,'#432d22a7','#39251f00'));
    mould(0,y-22,511,8);
    mould(0,y-31,532,11);
    mould(0,y-3,508,4);
  }
  for(let x of [-246,-226,-136,-46,46,136,226,246]) {
    order(x,764,862,19);
    if(Math.abs(x)<160){
      angel(x,817,31);
      mould(x,849,18,6);
    }
  }
  for(let i of [-1,1]){
    const x=i*92;
    slab(x,791,45,46,stone,ink);
    slab(x,795,39,38,ivory,ink);
    relief(x,800,26,28);
    gem(x,790,5);
    gem(x,836,5);
    oculus(i*182,814,25,14);
    lantern(i*180,1101,24);
    lantern(i*86,1115,18);
  }
  oculus(0,814,35,12);
  draw([-12,871,12,871,8,888,0,898,-8,888],ivory,edge);
  gem(0,879,8);
  slab(0,746,504,47,vert(746,793,'#4d342680','#40251b00'));
  mould(0,739,536,12);
  mould(0,752,516,6);
  for(let j=-245;j<=245;j+=11) relief(j,751,7,11);
  mould(0,762,513,7);
  finish();
}
