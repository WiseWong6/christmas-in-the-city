// Piazza di Spagna. The two shops and the piano nobile are built in
// local coordinates measured from the first flight, then reflected as a block.
function romanBuildings(s){
  const ivory='#e8d7bf',shade='#594234',bronze='#483028';
  const rng=randomStream(7362);
  if(!mats.romaVia)makeMaterials();
  function makeMaterials(){
    texture('romaVia',900,1800,(c,w,h)=>via(c,w,h,false));
    texture('romaAnnesso',736,1472,(c,w,h)=>via(c,w,h,true));
    texture('romaPalace',1696,1584,palace);
    texture('romaRoof',1024,512,(c,w,h)=>{
      const {fill,line,dot}=brushes(c,w,h,1024,512);
      fill(0,0,1024,512,'#f9f6ec');
      for(let i=-1;i<25;i++){
        const x=i*43;
        for(let j=0;j<16;j++){
          const y=j*32,dx=rng()*4;
          line('#9170597c',7,x+4+dx,y,x+9+dx,y+26);
          line('#fffef1',11,x+11+dx,y,x+16+dx,y+25);
          if(rng()>.31)line(rng()>.5?'#4e3930':'#725346',2.9+rng()*4.1,x+dx,y+5,x+dx+4,y+5+rng()*22);
          if(rng()>.7)line('#695448b0',3,x+6,y+23,x+23,y+21)
        }
        for(let j=0;j<45;j++)dot(x+rng()*43,rng()*512,1+rng()*3,rng()>.5?'#96785b32':'#fffdfa')
      }
    },true)
  }
  function tools(c,w,h,W,H){
    c.save();c.scale(w/W,h/H);c.lineJoin='round';c.lineCap='round';
    function gradient(x,y,X,Y,...p){
      const g=c.createLinearGradient(x,y,X,Y);
      p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g
    }
    const vertical=(y,b,...colors)=>gradient(0,y,0,y+b,...colors);
    const hor=(x,a,...colors)=>gradient(x,0,x+a,0,...colors);
    function paint(p,l=shade,b=.79){if(p){c.fillStyle=p;c.fill()}if(l){c.strokeStyle=l;c.lineWidth=b;c.stroke()}}
    function rect(x,y,a,b,p,l,d){c.beginPath();c.rect(x,y,a,b);paint(p,l,d)}
    function dot(x,y,a,b,p,l,d){c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);paint(p,l,d)}
    function path(v,p,l,d){c.beginPath();c.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);if(p)c.closePath();paint(p,l,d)}
    const line=(x,y,u,v,p,d)=>path([x,y,u,v],null,p,d);
    function sill(x,y,a,b=3){
      rect(x+1.07,y+b-.61,a,b*1.38,vertical(y+b,b*1.38,'#2d110b94','#40211200'),null);
      rect(x,y,a,b,vertical(y,b,'#fff9e8',ivory,'#a18770'),shade,.61);
      line(x+.75,y+.2,x+a-.75,y+.2,'#fff8e8',.94)
    }
    function glow(x,y,a,p='#fff5cfcd'){
      const g=c.createRadialGradient(x,y,.01,x,y,a);
      g.addColorStop(0,p);g.addColorStop(.43,'#ffc86e69');g.addColorStop(1,'#ed8b3100');
      rect(x-a,y-a,2*a,2*a,g,null)
    }
    function arch(x,y,a,b,r,p,l,d){
      c.beginPath();c.moveTo(x-a,y+b);c.lineTo(x-a,y+r);
      c.ellipse(x,y+r,a,r,0,Math.PI,2*Math.PI);c.lineTo(x+a,y+b);c.closePath();paint(p,l,d)
    }
    function wear(x,y,a,b,n){
      for(let i=0;i<n;i++){
        const X=x+rng()*a,Y=y+rng()*b,R=.14+rng()**4*7.13;
        const points=[];
        for(let j=0;j<11;j++){
          const t=j*TAU/11,f=.51+rng()*.64;
          points.push(X+R*f*Math.sin(t),Y+R*f*1.48*Math.cos(t));
        }
        path(points,rng()>.51?'#8a44251a':'#ffefd72b',null)
      }
      for(let i=0;i<n*.041;i++){
        const X=x+rng()*a,Y=y+rng()*b;
        path([X,Y,X-1.5,Y+3,X+.7,Y+6,X-1,Y+8],null,'#7f43274d',.32)
      }
    }
    return {vertical,hor,rect,dot,path,line,sill,glow,arch,wear}
  }
  function via(c,w,h,annex){
    const {vertical,hor,rect,dot,path,line,sill,glow,arch,wear}=tools(c,w,h,226,450);
    rect(-2,-2,230,454,vertical(0,450,'#a56747','#d08e62','#dfaa7a','#eeb77e','#d69366','#ebb078','#dd9f71','#ce9167','#ebb27f','#bc8864'),null);
    wear(0,0,226,450,1744);
    for(let j=0;j<967;j++){
      const x=rng()*226,y=rng()*450;
      line(x,y,x+.55,y+1+rng()*6,rng()>.5?'#733d2e21':'#ffc48c42',.37+rng())
    }
    for(let x of [0,216]){
      rect(x,2,10,448,hor(x,10,'#e7cfb2','#f4e0bc','#c9a486'),'#7e533e',.74);
      for(let j=0;j<9;j++)line(x,450-j*15,x+10,450-j*15,'#785a48',.61)
    }
    for(let y of [88.6,197.8]){
      rect(1,y,224,7,vertical(y,7,'#f6dfbf','#e7c69e','#b68665'),'#714c39',.56);
      sill(.5,y-.4,224,1.5)
    }
    line(0,316.3,226,316.3,'#4e3828',.84);
    line(0,317.4,226,317.4,'#edcaa5',.61);
    path([0,314.8,66,318.1,109,316.7,219,319],null,'#442b1d',.81);
    for(let x of [57,165]){
      for(let j=0;j<3;j++){
        const top=[32.8,142,249][j],base=top+51;
        const lit=!annex||j!==2&&x>80;
        rect(x-21.6,top-6.4,43.2,65,vertical(top-6.4,66,'#cba985','#f8e2bf','#edd4af'),shade,.89);
        rect(x-18.9,top-3.9,37.8,61,'#a98262',shade,.52);
        const glass=vertical(top,51,...(lit?['#5e4234','#cea16f','#ffdb97','#c59562']:['#32292a','#72635e','#585458','#473532']));
        rect(x-14.1,top,28.2,51,glass,'#341c16',1.77);
        if(lit)glow(x+2,top+33,20);
        for(let a of [-1,1]){
          const u=x+a*13;
          path([u,top+1,u-a*5,top+1,u-a*1.6,top+31,u-a*6,base-1,u,base-1],'#ffded089','#7047319d',.47);
          line(u-a*3.3,top+2,u-a*.9,base-5,'#f7e5ce86',.47);
          const X=x+(a===1?14.8:-28.7);
          rect(X+1.47,top+1.3,14.2,54.2,'#34180a82',null);
          rect(X,top-.7,13.9,53.2,'#67402f','#261513',1.13);
          line(X+1.4,top+.4,X+1.4,base,'#bb845f',.54);
          for(let k=0;k<2;k++){
            const yy=top+1+k*25.6;
            rect(X+2,yy,9.42,23.3,'#563328','#2f1916',.74);
            if(j!==2||annex)for(let t=0;t<12;t++){
              line(X+2.8,yy+1+t*1.81,X+10.81,yy+1+t*1.81,'#ae7d5d',.59);
              line(X+2.8,yy+1.65+t*1.81,X+10.81,yy+1.65+t*1.81,'#23111b',.47)
            }
          }
        }
        line(x,top,x,base,'#3d241c',3.04);line(x,top,x,base,'#efdaba',1.71);
        line(x-13,base,x+13,base,'#ffedd4',1.27);
        if(j===1){
          rect(x-20,top-15,40,11,vertical(top-15,11,'#8a6247','#ffe7c9'));
          sill(x-25,top-19,50,5.17);
          sill(x-27,top-22,54,2.89);
          path([x-20,top-22,x-6,top-24.2,x+15,top-23.4,x+21,top-22],'#fff7ea',null)
        }else sill(x-21,base+3.42,42,2.74)
      }
    }
    function lamp(x){
      const y=357;
      glow(x,y,29);
      line(x,y-18,x,y+16,'#422219',1.29);
      path([x-6,y-6,x+6,y-6,x+3,y+5,x-3,y+5],'#ffeeba','#3e2418',1.02);
      path([x-7,y-6,x,y-14,x+7,y-6],'#835431',bronze,.93);
      line(x-3,y-6,x-2,y+4,'#734722',.72);
      dot(x,y+8,1.71,2.31,shade);glow(x,y,11)
    }
    for(let [x,a,shop] of [[57,26,true],[165,24,false]]){
      const rise=shop?8:25, spring=371, top=spring-rise;
      arch(x,top-12,a+12,463-top,rise+12,'#e6c9aa',shade,1.11);
      arch(x,top-8.4,a+8,458-top,rise+8,'#ccab89',shade,.47);
      arch(x,top-6.2,a+6,455-top,rise+5,'#fce4be',shade,.61);
      arch(x,top-2,a+2,452-top,rise+2,'#3a1f13',bronze,1.07);
      const dark=annex&&shop;
      arch(x,top,a,449-top,rise,vertical(top,449-top,dark?'#1a1411':'#7d4525',dark?'#533429':'#ffcb78','#452718'));
      if(!shop){
        glow(x,363,28);
        for(let j=0;j<14;j++)line(x,371,x+a*Math.cos(Math.PI*j/13),371-rise*Math.sin(Math.PI*j/13),bronze,1.17);
        for(let k=1;k<3;k++){
          c.beginPath();c.arc(x,371,k*7.4,Math.PI,2*Math.PI);c.strokeStyle=bronze;c.lineWidth=1.08;c.stroke()
        }
        path([x-4.7,top-12,x+4.7,top-12,x+2.2,top-2,x-2.2,top-2],ivory,shade,.74)
      }
      line(x-a,371,x+a,371,'#28170e',4);
      for(let q of [-1,1]){
        const X=x+(q<0?-a:0);
        rect(X+1,373,a-2,74,dark?'#603828':'#75482d','#331c13',1.2);
        if(dark){
          for(let i=0;i<3;i++)rect(X+4,376+i*23,a-8,19,'#49261c','#a06a49',.75);
          continue
        }
        rect(X+2,376,a-4,shop?53:64,vertical(376,59,'#7e5033','#ffcf87','#f0b76b','#7e461e'),'#2f140e',1.7);
        if(shop){
          for(let j=0;j<4;j++){
            const v=427-j*9;
            for(let k=0;k<3;k++){
              const u=X+4+k*5.56;
              rect(u,v-5,4.17,4.92,rng()>.5?'#b28048':'#723c21','#502714',.5);dot(u+2,v-6,1.97,1.43,'#fff3c4',null)
            }
            line(X+3,v,X+a-2,v,'#572c1a',1.72)
          }
        }else{
          const u=X+a*.5;
          line(u,373,u,397,'#6f3e1e',.82);
          dot(u,399,4.9,1.7,'#fff1ae');
          line(X,385,X+a,385,'#431f10',3.6);
          rect(X+5,413,a-8,26,'#9c6228','#653717');
          line(X+6,414,X+a-4,414,'#ffda85',1.47);
        }
        glow(X+a*.51,391,23);
        path([X+4,376,X+8,376,X+a-3,420,X+a-7,420],'#fff3c83e',null);
      }
      sill(x-a-3,446,2*a+6,3.5)
    }
    lamp(113);lamp(211);
    rect(0,0,226,27,vertical(0,27,'#3e231da6','#26160e00'),null);
    for(let j=0;j<3;j++)sill(0,j*4,226,3.25);
    for(let i=0;i<11;i++)line(222,33*i,222,33*i+23,'#38241a',1.23);
    c.restore()
  }
  function palace(c,w,h){
    const {vertical,hor,rect,dot,path,line,sill,glow,arch,wear}=tools(c,w,h,480,390);
    const gold='#aa8764',cream='#fae7cb',parchment='#d8c0a2';
    rect(0,0,480,391,vertical(0,390,'#755340','#cfa88b','#e6c5a7','#f3d2b6','#d2b495','#c1ab93'),null);
    wear(0,0,480,390,1088);
    for(let i=0;i<13;i++){
      const y=237+i*12.44;
      for(let j=-1;j<21;j++){
        const x=j*25+(i%2)*12.5;
        rect(x,y,25,12.44,rng()>.5?'#e0ceb9':'#decaaf','#87715a',.52);
        line(x+.8,y+.67,x+24,y+.67,'#fff3dc',.77)
      }
    }
    function curl(x,y,s,d){
      const p=[];
      for(let j=0;j<34;j++){
        const t=.291*j,a=d*(1-j/35);
        p.push(x+s*Math.cos(t)*a,y+Math.sin(t)*a)
      }
      path(p,null,shade,2.03);path(p,null,cream,1.04)
    }
    function shield(x,y,k){
      c.save();c.translate(x,y);c.scale(k,k);
      path([0,-14,7,-11,10,-2,7,5,0,14,-7,5,-10,-2,-7,-11],hor(-10,20,gold,cream,ivory,gold),bronze,.81);
      dot(0,-2,6.9,8.9,parchment,shade,.44);
      for(let s of [-1,1])curl(s*5,-9,s,3);
      c.restore()
    }
    function capital(x,y,a){
      const l=x-a*.5;
      rect(l-2,y,a+4,18,hor(l,a,'#9b7c61',cream,'#e1ceb2','#aa8766'),shade,.67);
      for(let t of [-1,1]){
        curl(x+t*a*.48,y+3,t,4.5);
        curl(x+t*a*.19,y+12,t,3.1);
        path([x,y+15,x+t*6,y+8,x+t*5,y+2,x+t*2,y+6],cream,shade,.54);
        line(x,y+13,x+t*3.8,y+5,'#755539',.67);
      }
      dot(x,y+5.46,1.61,4.31,ivory,shade,.52);
      sill(l-4,y-4,a+8,3.34);
      sill(l-1,y+16,a+2,2.41)
    }
    for(let i=0;i<6;i++){
      const x=10+i*92;
      rect(x-10,49,24,156,'#28190546',null);
      rect(x-8,49,16,155,hor(x-8,16,'#b89c80','#fff0d4','#edd9bc','#dbc4a7','#cbaf92'),shade,.83);
      line(x-5,50,x-5,204,'#a98b6d8c',.51);
      line(x+5,50,x+5,204,'#a98b6d8c',.51);
      capital(x,53,16);
      sill(x-11,194,22,4);sill(x-13,199,26,6);
      rect(x-11,205,22,27,hor(x-11,22,parchment,cream,'#a78365'),shade,.66);
      for(let j=0;j<13;j++){
        rect(x-12,238+j*12.47,24,12.47,hor(x-12,24,'#cab295','#f0dcc2','#dfcbb2','#d4b898'),'#785a45',.61)
      }
    }
    for(let i=0;i<5;i++){
      const x=56+i*92;
      // Carved scrolls along the cornice.
      rect(x-36,20,72,22,hor(x-36,72,'#b7987c',ivory,'#c4a185'),shade,.53);
      for(let s of [-1,1]){
        curl(x+s*25,30,s,5);
        curl(x+s*4,29,-s,3.8);
        const p=[x+s*22,26,x+s*16,32,x+s*11,34,x+s*5,32];
        path(p,null,shade,2.78);path(p,null,cream,1.41);
        dot(x+s*16,28,1.81,2.61,cream,shade,.5)
      }
      // Mezzanine windows use nearly square glazed panels.
      for(let k=0;k<2;k++){
        const a=k?16.1:12.1,top=k?146:65,bottom=k?203:91;
        rect(x-a-8,top-8,2*a+16,bottom-top+16,ivory,shade,.92);
        rect(x-a-6,top-5,2*a+12,bottom-top+10,parchment,shade,.74);
        rect(x-a-3,top-2.3,2*a+6,bottom-top+5,cream,shade,.84);
        rect(x-a,top,2*a,bottom-top,vertical(top,bottom-top,...(k&&i<2?['#5a3621','#ba8751','#e4b167','#ecb976']:['#282327','#666365','#80786f','#48403c'])),bronze,1.43);
        if(k&&i<2)glow(x,184,21);
        for(let s of [-1,1]){
          line(x+s*a*.82,top+1,x+s*a*.98,bottom-1,'#ffe4c1af',1.16);
          line(x+s*a*.6,top+1,x+s*a*.88,bottom-6,'#fee0be55',.86)
        }
        line(x,top,x,bottom,shade,2.37);line(x,top,x,bottom,cream,1.03);
        if(k){
          line(x-a,top+13,x+a,top+13,shade,2.17);line(x-a,top+13,x+a,top+13,cream,.86)
        }
      }
      const roof=121;
      if(i%2===1){
        for(let j=0;j<3;j++){
          c.beginPath();c.moveTo(x-29+j*4,roof);c.quadraticCurveTo(x,85+j*5,x+29-j*4,roof);c.closePath();
          c.fillStyle=[cream,gold,ivory][j];c.fill();c.lineWidth=.89;c.strokeStyle=shade;c.stroke()
        }
      }else{
        for(let j=0;j<3;j++){
          const a=29-j*4;
          path([x-a,roof,x,105+j*3,x+a,roof],j===1?gold:cream,shade,.84)
        }
      }
      sill(x-27,121,54,4.1);
      rect(x-22,125,44,12,vertical(125,12,'#8b6d4d',ivory),shade,.82);
      sill(x-24,137,48,3);
      for(let s of [-1,1]){
        const u=x+s*22;
        rect(u-2,143,4,58,hor(u-2,4,cream,gold),shade,.45);
        dot(u,141,3,3,parchment,shade,.71)
      }
      if(i===2)shield(x,107,1.281);
      else shield(x,98,.32);
      rect(x-30,206,60,24,ivory,shade,.71);
      rect(x-25,210,50,15,parchment,shade,.71);
      if(i===2){
        for(let j=0;j<5;j++){
          const a=39-j*2.4;
          arch(x,246+j*2.9,a,143-j*2.9,a,[ivory,gold,cream,'#987457','#292423'][j],shade,.83)
        }
        for(let j=0;j<=14;j++){
          const t=Math.PI*j/14;line(x,289,x+31*Math.cos(t),289-31*Math.sin(t),'#a89270',.64)
        }
        line(x-34,290,x+34,290,shade,6);
        for(let s of [-1,1]){
          const u=x+s*13;
          rect(u-12,296,24,89,'#67472f','#281d13',1.3);
          for(let j=0;j<3;j++)rect(u-8.4,301+j*28,16.8,21.8,'#4a3323',gold,.73);
        }
      }else{
        for(let j=0;j<9;j++){
          const t=Math.PI*j/8;
          line(x+21*Math.cos(t),278,x+37*Math.cos(t),241,'#72563f',.72)
        }
        rect(x-19,277,38,65,ivory,shade,1.01);
        rect(x-14,283,28,54,'#433933',bronze,1.12);
        for(let s of [-1,1])for(let j=0;j<=11;j++){
          const y=283+7*j;
          const d=Math.max(0,y-337);
          line(x+s*(-14+d),y-d,x+s*(-14+Math.min(28,y-283)),Math.max(y-28,283),'#dccfb1',.52)
        }
        sill(x-23,272,46,5);sill(x-21,341,42,4);
      }
    }
    for(let y of [3,10,43,48,201,229,234])sill(0,y,480,y===234?5:3.5);
    for(let x=2;x<480;x+=6)rect(x,14,3,5,vertical(14,5,ivory,'#785d47'),shade,.44);
    c.restore()
  }
  // A full hipped roof is split along the valleys so its UV courses
  // follow the downslope direction even at the corners.
  function pitched(x,y,z,w,d,r,upper=false){
    const a=w*.5,b=d*.5,hip=upper?2.01:1.91;
    // A steep tile skirt meets a shallow upper pitch, leaving snow visible
    // above the cornice to pedestrians as well as to the aerial camera.
    const e=a-hip,f=b-(upper?2.18:2.65),crown=r+(upper?.59:.41);
    box(x,y-.201,z,w,.221,d,'#775341',ivory);
    box(x,y-.283,z,w-.147,.086,d-.144,'#604739',ivory);
    for(let side of [-1,1]){
      const Z=z+side*b;
      const edge=(t,sign)=>[x+sign*mix(e,a,t),y+r*(1-t),z+side*mix(f,b,t)];
      quad([x-e,y+crown,z],[x+e,y+crown,z],edge(0,1),edge(0,-1),'romaRoof',side>0?.997:.948,0,[0,0,upper?1.85:.69,f/4.72]);
      beam(...edge(0,-1),...edge(0,1),.079,'#a88c74',6);
      beam(x-e,y+r+.042,z+side*f,x+e,y+r+.042,z+side*f,.066,snow,6);
      // Use affine UVs on the centre panels and two triangular returns.
      // This keeps the tile channels straight across each pitched plane.
      function courses(pt,width,run,drift,light){
        const edgeUV=(width+run)/9.64,L=(run+drift)/9.64,R=(run-drift)/9.64;
        const topL=pt(-width,r),topR=pt(width,r);
        const loL=pt(-width+drift,0),loR=pt(width+drift,0);
        quad(topL,topR,loR,loL,'romaRoof',light,0,[L,0,edgeUV*2-R,1]);
        quad(pt(-width-run,0),loL,topL,null,'romaRoof',light,0,[0,1,L,0]);
        quad(pt(width+run,0),loR,topR,null,'romaRoof',light,0,[edgeUV*2,1,edgeUV*2-R,0])
      }
      courses((u,v)=>[x+u,y+v,z+side*(v?f:b)],e,a-e,.298,side>0?1:.93);
      courses((u,v)=>[x+side*(v?e:a),y+v,z+u],f,b-f,.215,side>0?.86:.964);
      quad([x+side*e,y+crown,z],[x+side*e,y+r,z+f],[x+side*e,y,z+f],[x+side*e,y,z],'solid','#6d5342');
      quad([x+side*e,y+crown,z],[x+side*e,y+r,z-f],[x+side*e,y,z-f],[x+side*e,y,z],'solid','#6d5342');
      beam(x-a,y+.064,Z,x+a,y+.064,Z,.084,snow,5);
      beam(x+side*a,y+.064,z-b,x+side*a,y+.064,z+b,.084,snow,5);
      for(let sign of [-1,1])beam(...edge(0,sign),...edge(1,sign),.073,snow,6);
      const n=Math.round(w/.344);
      for(let i=0;i<n;i++){
        const X=x-a+(i+.5)*w/n;
        beam(X,y+.017,Z+side*.031,X,y+.098,Z-side*.146,.116,'#594132',5);
        beam(X,y+.104,Z+side*.031,X,y+.167,Z-side*.171,.091,snow,5)
      }
    }
    beam(x-e,y+crown,z,x+e,y+crown,z,.082,snow,6)
  }
  function stack(x,y,z,r){
    box(x,y,z,.596,r,.59,'#b98b65',ivory);
    for(let side of [-1,1]){
      box(x,y+r-.384,z+side*.287,.568,.082,.063,'#8b674e');
      box(x+side*.287,y,z,.062,r-.34,.61,side===1?'#81573b':'#e8ccb0');
    }
    box(x,y+r-.29,z,.674,.12,.664,shade,ivory);
    for(let t of [-1,0,1])box(x+t*.22,y+r-.19,z,.083,.329,.49,'#653929');
    box(x,y+r+.105,z,.716,.127,.679,shade);
    for(let i of [-1,1]){
      quad([x,y+r+.529,z-.359],[x+i*.436,y+r+.232,z-.359],[x+i*.436,y+r+.232,z+.362],[x,y+r+.529,z+.362],'solid',i>0?ivory:snow);
      for(let t of [-.359,.362])beam(x,y+r+.526,z+t,x+i*.436,y+r+.232,z+t,.049,snow,6);
      for(let t of [-.338,.338])quad([x,y+r+.515,z+t],[x+i*.436,y+r+.232,z+t],[x,y+r+.232,z+t],null,'solid',shade);
    }
  }
  function porchPot(x,z){
    drum(x,0,z,.328,.47,.439,'#915037',10);
    drum(x,.47,z,.479,.114,.47,'#7d4431',10);
    for(let i=0;i<14;i++){
      const a=i*2.399,r=.358*Math.sqrt(rng());
      const X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r,H=.443-.35*r+rng()*.164;
      drum(X,.52,Z,.139,H,.16,i%2?'#3d4430':'#243426',5);
      drum(X,.52+H,Z,.163,.099,.068,snow,5)
    }
    shadow(x,0,z,1.53,1.15)
  }
  function home(x,z,w,d,H,annex){
    footprint(s*x,z,w,d,H);
    const a=w*.5,b=d*.5,mat=annex?'romaAnnesso':'romaVia';
    const cap=H/450;
    for(let side=0;side<4;side++){
      const ns=side%2,q=side<2?1:-1;
      const long=ns?d:w;
      const wall=cityWall(x+(ns?q*a:0),0,z+(ns?0:q*b),side);
      const {p,block,rod,surface,ledge}=wall;
      const col=side===0?[1.011,.999,1.066]:side===3?.949:.908;
      if(!side)surface(0,0,0,long,H,mat,col,undefined,4);
      else{
        const count=ns?3:2, width=long/count;
        for(let n=0;n<count;n++){
          const pos=(n-(count-1)*.5)*width;
          const k=(n+side)%2;
          const left=k*.5;
          surface(pos,132*cap,0,width,318*cap,mat,col,[left,0,left+.5,318/450],4);
          if(side===2&&n===0)surface(pos,0,0,width,132*cap,'romaAnnesso',col,[0,318/450,.5,1],4);
          else surface(pos,0,0,width,132*cap,mat,col,[left,.488,left+.5,.706],4);
          for(let v of [2.1,145,253,363])ledge(pos,v*cap,width*.386,.159,.093,ivory)
        }
      }
      for(let pos of [131.38,247.21,357.49,H/cap-11]){
        ledge(0,pos*cap,long,.089,.074,ivory)
      }
      for(let t of [-1,1]){
        const u=t*(long/2-.139);
        block(u,0,.036,.297,H-.07,.093,'#dbc1a5',ivory);
        for(let i=0;i<9;i++)block(u,.543*i,.06,.367,.502,.107,i%2?'#d1b79d':'#e0c7a7',ivory);
        block(u,247*cap,.079,.401,.284,.131,'#e3c7a7',ivory);
        block(u,357*cap,.079,.401,.284,.131,'#e3c7a7',ivory)
      }
      if(side!==0)continue;
      for(let x0 of [57,165]){
        const X=(x0/226-.5)*w;
        for(let top of [32.8,142,249]){
          const Y=(450-top-51)*cap;
          ledge(X,Y-.16,1.68,.14,.106,ivory);
          if(top===142)ledge(X,(450-top+18.7)*cap,2.085,.235,.129);
          for(let sign of [-1,1]){
            const u=X+w*(sign*21.61)/226;
            const pw=13.8*w/226;
            const left=.5+(u-pw*.5)/w;
            surface(u,Y-.044,.091,pw,52.2*cap,mat,.94,[left,top/450,left+pw/w,(top+52.2)/450]);
            for(let e of [-1,1]){
              const t=u+e*pw*.5;
              quad(p(t,Y),p(t,Y,.091),p(t,Y+52.2*cap,.091),p(t,Y+52.2*cap),'solid','#513525')
            }
          }
        }
      }
      const axis=u=>long*(u/226-.5),yp=230*cap;
      if(!annex){
        const u=axis(165),wide=long*.418;
        ledge(u,yp-.246,wide+.135,.978,.227,ivory);
        block(u,yp+.031,.905,wide,.058,.081,bronze);
        block(u,yp+1.037,.905,wide,.087,.114,bronze,snow);
        for(let i=0;i<=20;i++){
          const px=u+wide*(i/20-.5);
          rod(px,yp+.045,.905,px,yp+1.067,.905,i%5?.018:.032,bronze,5);
        }
        for(let t of [-1,1]){
          const px=u+t*wide*.5;
          rod(px,yp+1.067,0,px,yp+1.067,.905,.046,bronze,5);
          for(let i=1;i<5;i++)rod(px,yp,.181*i,px,yp+1.067,.181*i,.023,bronze);
        }
        for(let t of [-1,1]){
          const x=u+t*(wide*.5-.32);
          block(x,yp-.496,.34,.242,.306,.786,'#c4a88c',ivory);
          rod(x,yp-.79,.015,x,yp-.274,.878,.146,'#d2b698',5)
        }
        for(let q of [-1,0,1]){
          const px=u+q*wide*.362;
          drum(...p(px,yp+.908,.819),.173,.149,.256,'#5d4133',8);
          drum(...p(px,yp+1.067,.819),.308,.136,.164,snow,9);
          for(let j=0;j<17;j++){
             const a=TAU*j/17,n=j%3
             const U=px+.453*Math.sin(a),Y=yp+1.113+.064*Math.cos(a*3),Z=.832+.223*Math.cos(a)
             gem3(...p(U,Y,Z),.159,n===0?'#384232':n===1?'#273826':'#485340')
             gem3(...p(U,Y+.102,Z+.018),.148,'#fff8ec')
          }
        }
        for(let m=0;m<12;m++)block(u+(.5-rng())*wide,yp+1.067,.924,.16+rng()*.461,.047+rng()*.074,.13,snow)
      }
      for(let v of [57,165]){
        const X=axis(v), half=v===57?1.159:1.091;
        const base=79*cap;
        porch(wall,X,0,half,base,(v===57?10.1:28)*cap,.215,'#f1dabc',16);
        for(let t of [-1,1]){
          const u=X+t*(half+.086);
          block(u,.045,.094,.151,base,.196,ivory);
          block(u,base,.091,.234,.166,.259,ivory,snow)
        }
        ledge(X,0,2*half+.172,.372,.114,'#cbb29d')
        if(!annex){
          block(X,.139,.061,half*2,.081,.181,bronze,ivory)
          block(X,base-.142,.044,half*2,.126,.111,bronze,ivory)
          for(const t of [-1,1]){
             block(X+t*half*.931,.171,.057,.081,base-.299,.117,'#845635',bronze)
             block(X+t*half*.485,.439,.055,half*.738,base*.173,.122,'#6a3e2a',bronze)
             block(X+t*half*.485,.497,.135,half*.641,base*.13,.038,'#966644',ivory)
             if(v===165){
               block(X+t*half*.069,.234,.063,.048,base-.376,.113,'#744324',bronze)
               rod(X+t*.147,1.292,.14,X+t*.147,1.687,.14,.021,'#e6bc6a')
               for(let j=0;j<3;j++)block(X+t*half*.485,1.117+.672*j,.065,half*.794,.044,.096,'#824e2f')
             }
          }
          if(v===165)for(let i=1;i<11;i++){
            const a=Math.PI*i/11
            rod(X,base-.034,.108,X+.948*Math.cos(a),base+cap*25*Math.sin(a),.108,.021,bronze)
          }
        }
      }
      for(let X of [axis(113),axis(211)]){
        const Y=93*cap;
        rod(X,Y-.374,.01,X,Y-.167,.35,.037,bronze);
        rod(X,Y-.361,.33,X,Y+.274,.33,.032,bronze);
        drum(...p(X,Y-.19,.329),.034,.103,.154,bronze,6);
        drum(...p(X,Y-.105,.329),.121,.351,.207,'#fff1b7',5);
        drum(...p(X,Y+.231,.329),.24,.217,.016,bronze,5);
        surface(X,Y-.762,.568,1.637,1.637,'glow',.84,undefined,5)
      }
      rod(a-.171,5.01,.131,a-.171,H-.259,.131,.054,'#4a3023');
      for(let i=0;i<4;i++)block(a-.171,i*3.87+5,.13,.138,.171,.137,'#513421');
    }
    if(!annex){
      porchPot(x+w*(116/226-.5),.723);
      porchPot(x+w*(211/226-.5),.709);
      shadow(x+w*.22,0,.13,4.6,1.8)
    }
    pitched(x,H,z,w+.583,d+.826,2.619);
    stack(x-.31,H,z+4.982,2.041);
    stack(x+w*.35,H,z+.012,2.843);
    chimney(x-w*.323,H,z-4.93,1.969,.585,true);
    if(annex){
      const narrow=cityWall(x,H,z+b,0);
      roofWindow(narrow,-1.461,1.023,-.579,1.412,1.216,1.875,true)
    }
  }
  function mansion(){
    const x=23.625,z=-23.1,w=20.55,d=21,a=w*.5,b=d*.5,base=15.95,H=19.51;
    footprint(x*s,z,w,d,base+H,'building',base);
    for(let j=0;j<4;j++){
      const q=j<2?1:-1,long=j%2?d:w;
      const wall=cityWall(x+(j%2?q*a:0),base,z+(j%2?0:q*b),j);
      const {surface,block,ledge,rod,p}=wall;
      surface(0,0,0,long,H,'romaPalace',j===0?[1.081,1.066,1.059]:j===3?.967:.893,undefined,4);
      const U=t=>long*(t/480-.5),Y=t=>H*(1-t/390);
      for(let t of [234,226,203,48,14,4])ledge(0,Y(t)-.076,long+.128,t<20?.379:.192,.111);
      for(let i=0;i<6;i++){
        const u=U(10+i*92);
        const uv=[(2+i*92)/480,53/390,(18+i*92)/480,201/390];
        block(u,Y(201),.11,.68,Y(54)-Y(201),.231,'#d9bfa1');
        surface(u,Y(201),.239,.683,Y(53)-Y(201),'romaPalace',1,uv);
        block(u,Y(69),.137,.903,.752,.371,'#e6d2bb',cream);
        surface(u,Y(69),.332,1.053,.961,'romaPalace',1,[(i*92-2)/480,49/390,(i*92+22)/480,69/390]);
        for(let v of [230,204,197,67,53,14,4])block(u,Y(v)-.077,.111,1.139,.204,v<20?.866:.531,'#dbc6ac',ivory);
        block(u,.041,.046,1.021,Y(238),.116,ivory);
        for(let v=0;v<12;v++)block(u,.053+v*.602,.112,1.112,.552,.172,'#d8c4ab',ivory);
        // Framed limestone parapet with four baluster sections per bay.
        block(u,H,.076,.692,1.34,.456,'#dbc1a4',cream);
        block(u,H+1.205,.076,.779,.236,.579,ivory,snow);
        if(i<5){
          const center=U(56+i*92);
          surface(center,H+.054,.098,long*92/480-.598,1.228,'railing');
          block(center,H+.112,.086,.196,1.117,.294,ivory,snow);
          for(let v of [21,40])block(center,H+v/34,.082,3.439,.044,.081,'#bfa88c');
          ledge(center,Y(122),2.453,.257,.127);
          ledge(center,Y(99),1.612,.183,.083);
          if(i!==2)ledge(center,Y(273),2.252,.236,.196)
        }
      }
      block(0,H+1.241,.096,long+.251,.168,.461,ivory,snow);
      block(0,H-.032,.094,long+.693,.204,.762,'#e1d0bb',snow);
      for(let i=0;i<5;i++){
         const m=U(56+i*92),corona=Y(56)
         for(let k=0;k<12;k++){
           const f=k/11
           gem3(...p(m+(f-.5)*3.026,corona-.406*Math.sin(f*Math.PI),.207),.128,k%2?'#d3b797':'#b29a81')
         }
         for(const X of [-1,1]){
           const u=m+X*1.28
           rod(u,Y(223),.141,u,Y(64),.141,.049,ivory,5)
           block(u,Y(211),.101,.159,.213,.223,'#cdb391',cream)
         }
       }
       const yp=Y(224);
      ledge(0,yp-.139,4.984,1.233,.207,ivory);
      rail(wall,0,yp+.062,4.785,1.16,.978,'railing',undefined,ivory);
      for(let s of [-1,1])rod(s*1.977,yp-.891,.038,s*1.977,yp-.094,1.016,.167,'#d0ba9d',6);
      porch(wall,0,0,1.529,Y(289),1.616,.419,'#ecd6ba',16)
    }
    const y=base+H;
    floorAt(x,y+.073,z,w,d,'solid',snow);
    box(x,y,z,w-1.87,1.001,d-1.87,'#c6af97',snow);
    pitched(x,y+1.119,z,w-2.19,d-2.47,3.046,true);
    for(let side of [-1,1]){
      const wall=cityWall(x,y,z+side*b,side>0?0:2);
      for(let t of [-1,1])roofWindow(wall,t*w*.192,2.391,-2.088,1.734,1.43,1.47,true);
      stack(x+side*w*.136,y,z+side*(b-2.697),4.375);
      stack(x-side*w*.352,y,z+side*(b-3.277),4.642);
      chimney(x-side*w*.273,y,z+side*(b-4.15),4.991,.661,true)
    }
  }
  const saved=plotTransform;
  try{
    if(s===-1)plotTransform=([x,y,z])=>[-x,y,z];
    home(19.619,-5.95,8.066,11.9,17.727,false);
    home(28.827,-5.996,10.284,11.90,19.036,true);
    mansion()
  } finally {plotTransform=saved}
}
