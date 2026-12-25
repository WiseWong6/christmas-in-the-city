// 古城外墙。尺寸均用米，原点在檐口左上角。光从左上方照来。
function paintPalazzo(ctx, w, h, kind, seed=1) {
  const c=ctx, pi=Math.PI, windows=[];
  let state=(Math.imul(seed, 1597334677)^0xfad30862)>>>0;
  const r=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
  const choose=a=>a[Math.floor(r()*a.length)];
  const [W,H,tone,bays]=({
    venezia:[16,21,'#e1c7b7',6],
    canal:[14,17,'#d9c9ad',4],
    salon:[12,20,'#ecdbc5',3],
    arcade:[12,17,choose(['#c8c6ad','#ded1bf','#c4c7b4']),3],
    forte:[12,19,'#c5aa8e',3],
    terra:[10,16,'#d19977',2],
    roma:[18,17,'#ddc3ac',5],
    casa:[12,15,choose(['#e4cba6','#d9b596','#d3beac','#e8dac4','#c1b4a1']),3]
  })[kind];
  c.save(); c.scale(w/W,h/H); c.lineJoin='round'; c.lineCap='round';
  const dark='#47332c', ink='#634e42', sep='#8d7562', pale='#eadbc6', lit='#fff6e7', shade='#4127204a';
  const forte=kind==='forte', salon=kind==='salon', terrace=kind==='terra', canal=kind==='canal', ven=kind==='venezia', roma=kind==='roma';
  const step=W/bays;
  function grad(x,y,X,Y,...colors) {
    const g=c.createLinearGradient(x,y,X,Y);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
    return g;
  }
  const vert=(y,h,...a)=>grad(0,y,0,y+h,...a);
  const hor=(x,w,...a)=>grad(x,0,x+w,0,...a);
  function stroke(col,l) {c.lineWidth=l;c.strokeStyle=col;c.stroke()}
  function paint(fill,col,l=.021){if(fill){c.fillStyle=fill;c.fill()}if(col)stroke(col,l)}
  function rect(x,y,w,h,fill,col,l=.02) {if(fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}if(col){c.strokeStyle=col;c.lineWidth=l;c.strokeRect(x,y,w,h)}}
  function dot(x,y,w,h,fill,col,l){c.beginPath(); c.ellipse(x,y,w,h,0,0,2*pi);paint(fill,col,l)}
  function path(p,fill,col,l) {
    c.beginPath(); c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
    if(fill)c.closePath();paint(fill,col,l)
  }
  const line=(x,y,u,v,col=ink,l=.017)=>path([x,y,u,v],null,col,l);
  const wrap=(draw)=>{c.save();c.clip();draw();c.restore()};
  const axes=(n,draw)=>{for(let i=0;i<n;i++)draw((i+.5)*W/n,i)};
  function glow(x,y,a,bright='#fff0bcbe',mid='#ffc56d55'){
    const g=c.createRadialGradient(x,y,.01,x,y,a);g.addColorStop(0,bright);g.addColorStop(.37,mid);g.addColorStop(1,'#ffcc7800');rect(x-a,y-a,2*a,2*a,g)
  }
  function shadow(x,y,w,h=.27){
    rect(x+.053,y,w,h,vert(y,h,'#2f171191','#4329232c','#45251500'))
  }
  function shelf(x,y,w,h=.13,color=pale) {
    shadow(x,y+h*.65,w,h*1.9);
    rect(x,y,w,h,vert(y,h,lit,color,'#c8ad90','#95816b'),ink,.022);
    line(x,y+.025,x+w,y+.025,'#fffbef',.029);
    line(x+.028,y+h*.73,x+w-.028,y+h*.73,'#755747af',.013);
  }
  function panel(x,y,a,b,fill,edge=sep){
    rect(x,y,a,b,fill,edge);line(x,y,x+a,y,edge,.035);line(x+a,y+.03,x+a,y+b,lit,.022);line(x,y+b,x+a,y+b,lit,.022)
  }
  function ashlar(y0,y1,dy,dx){
    const p=forte?['#af957b','#cdb491','#d4c09f','#b89f7f','#bc9b78','#c7ae8e','#b99c7b','#b29a85']:['#dccab6','#e1d1bd','#e5d7c8','#d9c7b5'];
    for(let y=y0;y<y1;y+=dy){
      const b=Math.min(y+dy,y1);
      for(let x=-r()*dx;x<W;){
        const a=dx*(.5+r()*.84), X=x+a, off=r()*.028;
        path([x+.01,y+.018,X-.01,y+.012,X-.017,b-.01,x+.01,b-.017],choose(p),'#6952467a',.012);
        path([x+.03,b-.008,x+.02,y+.048,X-.025,y+.021],null,'#fff6d88a',.037);
        path([x+.026,b-.016,X-.035,b-.025-off,X-.012,y+.038],null,forte?'#533321bd':'#84654977',.018);
        const u=x+.07+(a-.2)*r(),v=y+dy*r()*.8;
        path([u,v,u+.1,v+.025,u+.17,v+.024],null,'#58301f57',.016);
        x=X;
      }
    }
  }
  function weather(){
    const scale=Math.min(1,w/800);
    for(let i=0;i<1350*scale;i++){
      const x=r()*W,y=r()*H, a=.012+.32*r()**3, b=a*(.35+1.9*r());
      const p=[];for(let j=0;j<9;j++){const t=j/9*2*pi,f=.55+.7*r();p.push(x+a*f*Math.sin(t),y+b*f*Math.cos(t))}
      path(p,choose(['#6a3e2118','#ffefdb21','#fef4cb17','#49382d10','#8d4e3117']));
    }
    for(let i=0;i<2200*scale;i++){
      const x=r()*W,y=r()*H;
      rect(x,y,.014+r()*.038,.015+r()**4*.16,r()<.5?'#36231824':'#fffeea41')
    }
    for(let i=0;i<55*scale;i++){
      const x=r()*W,y=r()*H, p=[x,y];
      for(let j=1;j<7;j++)p.push(x+r()*.13-.065,y+.073*j);
      path(p,null,'#724c343d',.016)
    }
  }
  function shield(x,y,a){
    c.save();c.translate(x,y);c.scale(a,a);
    const emblem=[0,-.6,.3,-.49,.36,-.21,.28,.22,0,.54,-.25,.27,-.36,-.2,-.3,-.48];
    c.save();c.translate(.05,.08);path(emblem,shade,shade,.07);c.restore();
    path(emblem,hor(-.35,.7,'#bfa387',lit,'#c8ae96'),dark,.03);
    c.scale(.77,.8);path(emblem,'#ab886b',sep,.04);
    line(-.29,-.32,.28,.21,pale,.15);line(-.3,-.38,.31,.15,dark,.026);
    c.restore()
  }
  function column(x,y,height,a,capital=true){
    const left=x-a/2;
    rect(left+.083,y+.08,a+.066,height,'#50312336');
    rect(left,y,a,height,hor(left,a,'#b49a84',lit,'#e4d5c2','#bea897','#9a816d'),ink,.023);
    if(capital){
      line(left+.067,y+.32,left+.067,y+height-.17,'#967967ae');
      line(x+a*.23,y+.32,x+a*.23,y+height-.17,'#fffcf2');
      for(let s of [-1,1]){
        const u=x+s*a*.41;
        path([x,y+a*1.15,u+s*.1,y+.1,x,y+.24],pale,ink,.017);
        dot(u,y+.195,a*.22,a*.23,lit,ink,.019);
        dot(u,y+.195,a*.112,a*.119,'#ab8e72',ink,.014)
      }
      dot(x,y+.22,a*.15,a*.26,pale,ink,.02);
    }
    shelf(left-.11,y,a+.22,.105);
    shelf(left-.045,y+(capital?.47:.14),a+.09,.065);
    shelf(left-.05,y+height-.22,a+.1,.08);
    shelf(left-.12,y+height-.131,a+.24,.133);
  }
  function arch(x,y,a,b,rise,pointed=false){
    const left=x-a/2,right=x+a/2,spring=y+rise;
    c.beginPath();c.moveTo(left,y+b);c.lineTo(left,spring);
    if(pointed){
      c.bezierCurveTo(left,spring-rise*.55,x-.14*a,y+.22*rise,x,y);
      c.bezierCurveTo(x+.14*a,y+.22*rise,right,spring-rise*.55,right,spring)
    }else if(rise>0)c.ellipse(x,spring,a/2,rise,0,pi,2*pi);
    else c.lineTo(right,y);
    c.lineTo(right,y+b);c.closePath()
  }
  function archFrame(x,y,a,b,rise,pointed=false,trim=.23){
    arch(x+.056,y+.065,a,b,rise,pointed);stroke('#49302370',trim*2.36);
    arch(x,y,a,b,rise,pointed);
    for(let [color,scale] of [[ink,2.07],[lit,1.93],['#bfa48b',1.68],['#65534b',1.41],['#eee1cf',1.28],['#ddc9b0',.91],['#574032',.59],['#af9784',.43],['#392822',.22]])stroke(color,trim*scale)
  }
  function pane(x,y,a,b,rise,litRoom,pointed=false,drape=true,grid=false) {
    windows.push([x,y,a,b,rise,pointed,litRoom]);
    arch(x,y,a,b,rise,pointed);
    const left=x-a/2,right=x+a/2, middle=y+b*.58;
    paint(vert(y,b,...(litRoom?['#5e4336','#c39a78','#e6bb86','#9e6a49','#4d3327']:['#252326','#544d49','#686264','#555357','#382b29'])),dark,.046);
    wrap(()=>{
      if(litRoom){
        const lx=x+a*(r()-.5)*.53,ly=middle+b*(r()-.48)*.268;
        glow(lx,ly,a*.319,'#ffe6aa','#ffdf9961');
        for(let i=0;i<4;i++){const u=left+r()*a;rect(u,y+b-.43+r()*.22,.17+r()*.1,.5,'#6245328f')}
        if(r()<.61){
          line(lx,y,lx,ly-.1,'#67422285',.019);
          path([lx-.063,ly-.151,lx+.066,ly-.151,lx+.142,ly+.034,lx-.15,ly+.034],'#f6d59c','#90593977',.014);
          dot(lx,ly+.037,.132,.031,'#fff6c9');
        }else{
          dot(lx,ly,.055,.078,'#fff6c9');
          dot(lx-.105,ly+.033,.03,.054,'#fff6c9');
        }
      }
      if(!grid&&drape){
        const base=y+b, count=Math.round(r()*4);
        for(let i=0;i<count;i++){
          const sx=left+r()*a, sy=base-r()*.331;
          dot(sx,sy,.072,.128,'#43302777');
          path([sx-.156,base,sx-.119,sy+.147,sx,sy+.081,sx+.133,sy+.14,sx+.171,base],'#43291f77')
        }
      }
      if(drape)for(let s of [-1,1]){
        const u=x+s*a*.5;
        path([u,y,u-s*.26*a,y,u-s*.08*a,middle,u-s*.23*a,y+b,u,y+b],salon?'#ebd8bed3':'#f2d6ad82','#403232bf',.019);
        line(u-s*.21*a,y,u-s*.06*a,middle,'#ffebca83',.027);
        line(u-s*.05*a,middle,u-s*.16*a,y+b,'#ffebca83',.022)
      }
      path([left,y,x-.06,y,right,y+b,right-.18,y+b],'#fff8de12');
      const wood=salon||roma?'#b4977a':'#493025';
      if(a>.83&&!grid){
        line(x,y,x,y+b,'#2f211e',.08);line(x,y,x,y+b,wood,.046);line(x-.021,y,x-.021,y+b,'#ffebcc93',.014)
      }
      const ty=y+Math.max(rise,b*.265);
      line(left,ty,right,ty,'#271d1b',.077);line(left,ty-.01,right,ty,wood,.041);
      line(left,ty-.025,right,ty-.025,'#ffe6c293',.016);
      if(grid||terrace||forte){
        for(let u=left+.133;grid&&u<right;u+=.133)line(u,y,u,y+b,'#321e1ca8',.015);
        for(let v=ty+(grid?.16:.63);v<y+b;v+=grid?.16:.63)line(left,v,right,v,grid?'#311b17c2':'#2b1d19',grid?.017:.036)
      }
      rect(left,y,a,.25,vert(y,.25,'#180c0dd8','#23141300'));
      rect(left,y,.17,b,hor(left,.17,'#180c0dab','#180c0d00'));
    });
    arch(x,y,a,b,rise,pointed);stroke('#2f211c',.055);
  }
  function shutter(x,y,a,b,s,color){
    const u=s<0?x-a:x;
    rect(u+.052,y+.074,a,b,'#3c211856');
    rect(u,y,a,b,color,'#2d211b',.024);
    line(u+.026,y+.026,u+.026,y+b-.025,'#f0e7d4a8',.016);
    for(let i=0;i<2;i++){
      const top=y+.067+i*b*.5;
      rect(u+.068,top,a-.136,b*.5-.125,null,'#110e10ad',.026);
      for(let v=top+.057;v<top+b*.5-.14;v+=.066){
        line(u+.083,v,u+a-.083,v,'#0e1718aa',.022);
        line(u+.083,v-.018,u+a-.083,v-.018,'#ebdec58a',.012)
      }
    }
  }
  function bow(x,y,k=1){
    c.save();c.translate(x,y);c.scale(k,k);
    for(let s of [-1,1]){
      path([0,0,.14*s,.04,.29*s,.46,.13*s,.4,.095*s,.51,.037*s,.22],'#852331','#3a1517',.028);
      path([0,0,.25*s,-.16,.32*s,-.08,.33*s,.11,.21*s,.17],'#952337','#411317',.027);
      line(.07*s,0,.26*s,-.08,'#e59485',.027);
      line(.07*s,.03,.27*s,.1,'#611324',.04);
      line(.058*s,.081,.14*s,.336,'#cd6070',.022)
    }
    dot(0,.018,.084,.083,'#740f1f','#351315',.022);
    dot(-.023,-.018,.03,.026,'#ed9e85');c.restore()
  }
  function foliage(at,count,size){
    const p=[];for(let i=0;i<=count;i++)p.push(...at(i/count));
    path(p,null,'#201b12',size*.92);
    for(let i=0;i<count*3;i++){
      const [X,Y]=at(r()),x=X+size*(r()-.5),y=Y+size*(r()-.5);
      const a=r()*pi*2;
      line(x,y,x+size*.49*Math.cos(a),y+size*.39*Math.sin(a),choose(['#192117','#293124','#415234','#11201a','#687250','#888266']),size*.161);
      if(i%4===0)dot(x,y-.046,.029,.025,choose(['#ffd274','#fff6d9','#e7be87','#f6f4e7','#9e2033']));
      if(i%9===0)dot(x,y-size*.45,.057,.018,'#fffef2');
    }
  }
  function festoon(x,y,a,d,both=false){
    foliage(t=>[x+t*a,y+Math.sin(t*pi)*d],Math.ceil(a*14),a>3?.285:.165);
    if(both){bow(x,y,.86);bow(x+a,y,.86)}
  }
  function balcony(x,y,a,stone=false,garland=false){
    const left=x-a/2;
    for(const s of [-1,1]){
      const u=x+s*(a*.5-.24);
      path([u-.16,y,u+.16,y,u+.079,y+.48,u-.09,y+.48],hor(u-.1,.2,pale,'#ba9d87','#8c6b54'),dark,.025);
      line(u-.15,y+.25,u+.12,y+.25,dark);
    }
    shelf(left-.07,y,a+.14,.139);
    const n=Math.round(a/(stone?.194:.167));
    for(let i=0;i<=n;i++){
      const u=left+a*i/n;
      if(stone){
        path([u-.06,y-.66,u+.061,y-.66,u+.033,y-.48,u+.066,y-.21,u+.034,y-.041,u+.065,y,u-.065,y,u-.034,y-.041,u-.066,y-.21,u-.033,y-.48],hor(u-.068,.134,'#8d705a',lit,'#dfd0ba','#857265'),dark,.016);
      }else{
        line(u,y-.79,u,y,'#251e1d',i%4===0?.043:.023);
        if(i%2===0)dot(u,y-.39,.056,.126,null,'#342726',.016)
      }
    }
    if(stone)shelf(left-.02,y-.74,a+.04,.109);
    else{
      line(left,y-.77,left+a,y-.77,'#1b1717',.063);
      line(left,y-.714,left+a,y-.714,'#47372d',.019);
      line(left,y-.065,left+a,y-.065,'#332321',.027);
      for(let i=0;i<14;i++)dot(left+r()*a,y-.8,.08+r()*.08,.018+r()*.026,'#f7f5ed')
    }
    if(garland){
      festoon(left,y-.79,a/2,.22);festoon(x,y-.79,a/2,.22);bow(x,y-.817,.83)
    }
  }
  function pediment(x,y,a,round){
    const left=x-a/2;
    shelf(left,y,a,.116);
    for(let i=0;i<4;i++){
      const b=a/2-i*.103,v=y-i*.028,k=.55-i*.094;
      c.beginPath();c.moveTo(x-b,v);
      if(round)c.quadraticCurveTo(x,v-k*2,x+b,v);
      else {c.lineTo(x,v-k);c.lineTo(x+b,v)}
      c.closePath();paint([pale,'#ad927b',lit,'#d1bba4'][i],ink,.021);
    }
    if(round){dot(x,y-.39,.215,.31,pale,ink,.026);dot(x,y-.39,.174,.254,'#c3a88c',sep,.019)}
  }
  function lantern(x,y){
    glow(x,y,.99,'#fff7b6da','#ffbe6473');
    line(x,y-.48,x,y+.42,'#261817',.043);
    path([x-.16,y-.15,x+.16,y-.15,x+.105,y+.171,x-.105,y+.171],'#fff2bc','#321e16',.032);
    line(x-.091,y-.136,x-.057,y+.161,'#614024');
    path([x-.19,y-.158,x,y-.339,x+.19,y-.158],'#66492e','#29180e',.03);
    dot(x,y+.222,.057,.073,'#3e291c');
    glow(x,y,.29,'#fffad6d8','#ffe99763')
  }
  function vault(x,y,a,rise){
    const R=a*.5, trim=.348;
    for(let i=0;i<13;i++){
      const u=i*pi/13,v=u+pi/13;
      const p=(t,q)=>[x+(R+q)*Math.cos(t),y+rise-(rise+q)*Math.sin(t)];
      path([...p(u,0),...p(v,0),...p(v,trim),...p(u,trim)],choose(['#cdb499','#c3aa90','#d4bb9c','#bd9f84']),ink,.019);
      line(...p(u,.055),...p(u,trim-.025),'#ffe8b9be',.029)
    }
  }
  function shop(x,y,a,b,door=false,unlit=false){
    const left=x-a/2,right=x+a/2,bottom=y+b,rise=a*.452, spring=y+rise;
    archFrame(x,y,a,b,rise,false,salon||kind==='arcade'?.24:.13);
    arch(x,y,a,b,rise);
    paint(vert(y,b,'#211715','#5b392a','#955f41','#4e3126'),dark,.041);
    const timber=unlit?'#493228':'#693c27';
    wrap(()=>{
      rect(left,spring,a,b,'#68442f');
      rect(left,y,a,rise,vert(y,rise,'#4e3225',unlit?'#3e2d28':'#f3be7c'));
      if(!unlit)glow(x,spring-.168,1.09);
      for(let i=0;i<13;i++){
        const t=i*pi/12;
        line(x,spring,x+a*.5*Math.cos(t),spring-rise*Math.sin(t),'#3b211a',.031)
      }
      for(let j=0;j<3;j++){
        c.beginPath();c.arc(x,spring,.27+j*.34,pi,2*pi);stroke('#533124',.039)
      }
      rect(left,spring,a,.27,vert(spring,.27,'#301b16',timber,'#291716'),dark);
      line(left,spring+.07,right,spring+.07,'#cc9469',.02);
      if(door){
        const dx=a/2-.08;
        for(let i=0;i<2;i++){
          const X=left+.09+i*dx, top=spring+.31;
          rect(X,top,dx,bottom-top,timber,'#251811',.049);
          if(!unlit){
            const hh=bottom-.61-top;
            rect(X+.107,top+.09,dx-.214,hh,vert(top,hh,'#71412a','#fdd397','#b9804f','#f2bf7f','#553526'),'#22170f',.046);
            line(X+.1,top+.53,X+dx-.1,top+.53,'#301c14',.073);
            line(X+dx/2,top+.073,X+dx/2,top+hh,'#301c14',.046);
            // 暗处衣架和远处顾客。
            const u=X+dx*.4;
            if(i===0){
              dot(u,bottom-1.976,.123,.157,'#512d20d9');
              path([u-.282,bottom-.55,u-.19,bottom-1.57,u-.226,bottom-1.69,u,bottom-1.88,u+.172,bottom-1.73,u+.254,bottom-.55],'#5c3a29be',ink,.016);
              line(u-.101,bottom-1.63,u-.088,bottom-.677,'#d4a3638f',.032)
            }else{
              for(let k=0;k<3;k++){
                const yy=bottom-.797-k*.397;
                line(X+.116,yy,X+dx-.111,yy,'#6434198e',.066);
                for(let j=0;j<4;j++){
                  const xv=X+.144+j*dx*.166;
                  rect(xv,yy-.209,dx*.131,.183,(j+k)%2?'#60371fb8':'#f7d9999c','#6c391c99',.016)
                }
              }
            }
            path([X+.2,top+.1,X+.37,top+.1,X+dx-.11,top+hh,X+dx-.28,top+hh],'#fff1bf46');
          }
          const n=unlit?3:1, dy=unlit?(bottom-top-.1)/3:.395;
          for(let j=0;j<n;j++){
            const Y=bottom-.087-(j+1)*dy;
            rect(X+.09,Y,dx-.18,dy-.063,hor(X,dx,'#442a21','#865a40','#311f18'),'#291611',.043);
            rect(X+.156,Y+.073,dx-.312,dy-.192,'#553625','#bf8b59',.019)
          }
          dot(x+(i?-.102:.102),bottom-1.184,.055,.072,'#e4b465','#291911',.022)
        }
      }else{
        const top=spring+.32, hh=bottom-top-.47;
        rect(left+.1,top,a-.2,hh,vert(top,hh,'#5c3324','#bf8650','#fee7b8','#875034','#dea970','#5b3628'),'#281510',.06);
        for(let j=0;j<3;j++){
          const Y=top+hh-.063-j*hh*.24,n=5+j%2,dx=(a-.26)/n;
          for(let i=0;i<n;i++){
            const u=left+.14+dx*(i+.5),size=.136+r()*.065,color=choose(['#874729','#e5b77e','#552918','#eca85b','#805842','#ab7945']);
            if(salon||kind==='arcade'){
              const yy=Y-.134-r()*.086;
              dot(u,Y-.029,size+.036,.034,'#ffe5bc','#794a30',.023);
              rect(u-size,yy,size*2,Y-yy-.039,color,'#673619',.021);
              for(let k=0;k<3;k++)line(u-size+.022,yy+k*.049,u+size-.022,yy+k*.049,k===1?'#462012':'#fbdb99',.027);
              for(let k=0;k<5;k++)dot(u-size*.821+k*size*.416,yy-.018,.047,.038+r()*.056,k===2?'#8e2a15':'#ffe4a8','#966032',.013);
              dot(u-.052,yy-.093,.034,.036,'#ffe1cd');
            }else if(j===0){
              rect(u-size,Y-.234,2*size,.213,color,'#512515',.022);
              line(u,Y-.221,u,Y-.038,'#fff4c7',.04);
              line(u-size,Y-.168,u+size,Y-.168,'#fce6b7',.031);
              bow(u,Y-.261,.204);
            }else{
              dot(u,Y-.31,size*.52,.126,null,'#331c12',.025);
              path([u-size,Y,u+size,Y,u+size*.74,Y-.305,u-size*.7,Y-.305],color,'#5b311b',.019);
              line(u-size*.64,Y-.258,u+size*.66,Y-.28,'#ffdcad',.03);
            }
          }
          rect(left+.125,Y,a-.25,.067,'#6d3b24','#321d17');
          line(left+.125,Y,right-.125,Y,'#ffe7b3',.046);
          glow(x,Y-.17,a*.315,'#fff6c72c','#ffd08313')
        }
        const lampY=top+hh*.26,lampX=x+a*(r()-.5)*.39;
        line(lampX,top,lampX,lampY,dark,.029);
        glow(lampX,lampY,.73,'#fffbea','#ffc86581');
        path([lampX-.219,lampY,lampX-.084,lampY-.154,lampX+.091,lampY-.154,lampX+.211,lampY],'#754721','#472817',.026);
        dot(lampX,lampY,.213,.069,'#fff5c9','#9c5b2d',.016);
        for(let s of [-1,1]){
          const u=x+s*a*.345;
          line(u,top,u,lampY-.054,'#2e1813',.021);
          glow(u,lampY-.054,.341);
          dot(u,lampY-.054,.062,.094,'#fff4b8','#a36034',.014)
        }
        if(r()>.48){
          const u=left+a*.297;
          rect(left+.081,top,.21*a,hh,'#31170e46');
          line(u,top,u,top+hh,'#321c16',.08);
          line(u-.019,top,u-.019,top+hh,'#e6bf876a',.027);
          dot(u-.105,top+hh*.697,.034,.064,'#fde6b0','#382014',.018)
        }
        for(let i=0;i<2;i++){
          const u=left+.16+i*.55;
          path([u,top,u+.2,top,u+.68,top+hh,u+.504,top+hh],'#ffefd628');
        }
        line(left,top+.33,right,top+.33,'#3c2318',.083);
        line(left,top+.36,right,top+.36,'#edc697',.021);
        for(let j=0;j<3;j++)rect(left+j*a/3+.074,bottom-.386,a/3-.148,.28,'#5a372a','#ad7352',.022);
      }
      rect(left,y,.22,b,hor(left,.22,'#201515d8','#1b0e0e00'));
      rect(right-.24,y,.24,b,hor(right-.24,.24,'#20151500','#1b0e0edd'))
    });
    arch(x,y,a,b,rise);stroke('#321b14',.071);
    if(forte||terrace){
      vault(x,y-.097,a+.2,rise+.097);
      if(!unlit){
        foliage(t=>[x+a*.5*Math.cos(pi*t),spring-rise*Math.sin(pi*t)],56,.251);
        bow(x,y,.94)
      }
    }else if(!unlit)festoon(left+.044,spring+.164,a-.088,.193)
  }
  function tracery(x,y,a){
    dot(x,y,a*.57,a*.57,pale,ink,.018);
    for(let i=0;i<4;i++){
      const u=x+Math.cos(pi*i/2)*a*.207,v=y+Math.sin(pi*i/2)*a*.207;
      dot(u,v,a*.196,a*.196,'#31241f','#846954',.023)
    }
    dot(x,y,a*.169,a*.169,'#31241f')
  }
  function venezia(){
    ashlar(15.18,H,.422,.88);
    for(let j=0;j<3;j++){
      const y=j*4.94+.38, base=y+4.64;
      for(let s of [-1,1]){
        const x=W*.5+s*5.665;
        panel(x-.47,y+.54,.94,1.28,pale);
        panel(x-.32,y+.769,.64,.83,j===0?'#cba690':'#5e5047');
        for(let i=0;i<2;i++){
          const cy=y+2.51+i*1.225;
          path([x-.51,cy,x,cy-.628,x+.51,cy,x,cy+.628,x-.51,cy],null,'#fff4e188',.056);
        }
      }
      const top=y+(j===0?.73:1.36);
      for(let i=0;i<6;i++){
        const x=4+i*1.6;
        archFrame(x,top,1.32,base-top-.55,1.03,true,.199);
        pane(x,top,1.32,base-top-.55,1.03,r()>.739,true,false);
        if(j!==0)tracery(x,y+.779,1.24);
        balcony(x,base,1.545,true);
        if(j!==0)festoon(x-.794,base-.713,1.588,.28);
      }
      for(let i=0;i<=6;i++){
        const x=3.2+i*1.6;
        column(x,top+.85,base-top-1.55,.244,false);
        if(j===1&&i>0&&i<6)tracery(x,top-.04,.753)
      }
      for(let x of [1.46,W-1.46]){
        archFrame(x,y+.876,1.076,2.99,.967,true,.17);
        pane(x,y+.876,1.076,2.99,.967,r()>.57,true,false);
        balcony(x,base,1.26,true);
        line(x,y+.33,x,y+.821,lit,.088);
        dot(x,y+.67,.085,.173,pale,sep)
      }
      shelf(0,base,W,.145);
    }
    for(let i=0;i<3;i++){
      const x=4.8+i*3.2;
      archFrame(x,15.83,2.88,5.17,1.731,true,.148);
      arch(x,15.83,2.88,5.17,1.731,true);
      paint(vert(15.83,5.17,'#271e1b','#554437','#947763','#715c4c'));
      line(x-1.3,17.93,x+1.3,17.93,'#291d18',.068);
      rect(x-.65,18.25,1.3,2.75,'#302624','#b1987d',.08);
      for(let k=0;k<6;k++)line(x-.55+.202*k,18.31,x-.55+.202*k,21,'#150c09',.023);
      if(i!==1)lantern(x+.951,18.566)
    }
    for(let i=0;i<=3;i++){
      const x=3.2+i*3.2;
      column(x,17.38,3.62,.363,false);
      dot(x,15.95,.332,.332,pale,sep);
      dot(x,15.95,.249,.249,tone,sep)
    }
    for(let x of [1.46,W-1.46]){
      archFrame(x,16.13,1.17,1.96,.892,true,.129);
      pane(x,16.13,1.17,1.96,.892,false,true);
      shelf(x-.72,18.16,1.44);
      panel(x-.581,18.899,1.162,1.27,'#3b302a');
    }
  }
  function bifora(x,y,on){
    const base=y+2.94;
    archFrame(x,y,1.86,2.94,1.105,true,.224);
    arch(x,y,1.86,2.94,1.105,true);paint('#382c27');
    for(let s of [-1,1]){
      const u=x+s*.462;
      archFrame(u,y+.569,.758,2.365,.61,true,.079);
      pane(u,y+.569,.758,2.365,.61,on,true,false,true)
    }
    dot(x,y+.494,.197,.197,pale,ink,.027);
    dot(x,y+.494,.139,.139,'#433126');
    dot(x,y+.494,.079,.079,'#a89374');
    column(x,y+1.07,1.87,.117,false);
    for(let i=0;i<16;i++){
      const stone=(j,d)=>{
        const t=pi*j/16, k=Math.cos(t);
        return [x+(1.171+d)*k,y+1.104-(1.104+d)*Math.sin(t)-(.19+d*.52)*(1-Math.abs(k))]
      };
      path([...stone(i,0),...stone(i,.411),...stone(i+1,.411),...stone(i+1,0)],choose(['#c0a180','#c9ac85','#b79972','#d5b994']),ink,.025);
      line(...stone(i,.358),...stone(i+1,.358),'#ffeed055',.036)
    }
    for(let s of [-1,1]){
      const u=x+s*1.685;
      line(u,base-.14,u,base-.717,'#2b1d18',.029);
      path([u-.085,base-.549,u,base-.67,u+.085,base-.549,u,base-.476],'#33201a')
    }
  }
  function florence(){
    for(let i=0;i<16;i++){
      const x=(i+.5)*.75;
      archFrame(x,.52,.632,.93,.44,true,.066);
      arch(x,.52,.632,.93,.44,true);
      paint(vert(.52,.93,'#281b16','#a38a71','#c3ab90'));
      column(i*.75,.921,.562,.092,false)
    }
    shelf(0,1.434,W,.072);
    axes(3,(x,i)=>{
      archFrame(x,1.32,.945,1.366,.18,false,.182);
      pane(x,1.32,.945,1.366,.18,false,false,false);
      bifora(x,4.349,false);bifora(x,9.281,i<2);
      panel(x-.416,13.654,.832,.913,'#221c1a');
      for(let k=1;k<=5;k++){
        const dx=k*.14;
        line(x-.42+dx,13.665,x-.42+dx,14.55,'#86746a',.021);
        line(x-.41,13.674+dx,x+.412,13.674+dx,'#86746a',.021)
      }
    });
    for(let x of [4,8])shield(x,8.49,.861);
    shield(6,3.435,.795);
    for(let y of [7.305,12.246]){
      shelf(0,y,W,.169);shelf(0,y+.17,W,.088)
    }
  }
  const shutterTone=terrace?'#495846':canal?'#324546':kind==='arcade'?'#a1a390':choose(['#5d4e40','#405448','#777361']);
  function regular(){
    const zone=H-(salon||kind==='arcade'?5.5:terrace?5:roma?5.61:canal?3.73:3.67);
    const levels=terrace||roma?2:3;
    if(salon||roma){
      for(let i=0;i<=bays;i++){
        const x=.36+i*(W-.72)/bays;
        column(x,.695,zone-.696,.52);
        if(salon){
          shelf(x-.41,4.57,.82,.14);
          column(x,4.803,zone-4.798,.54);
          for(let k=0;k<15;k++)line(x-.266,5.469+k*.563,x+.266,5.469+k*.563,sep,.014);
        }
      }
      axes(bays,x=>{
        for(let s of [-1,1]){
          for(let k=0;k<17;k++){
            const u=x+s*(.23+k*.066),v=.666+.286*Math.sin(k*.188);
            dot(u,v,.057,.076,creamColor(k),ink,.017)
          }
          function creamColor(k){return k%2===0?'#a88d71':'#ebdbc1'}
          for(let j=0;j<3;j++){
            const u=x+s*1.22,v=1.658+j*.227;
            path([u-.114,v,u,v+.284,u+.114,v,u,v+.08],pale,sep,.021)
          }
        }
        shield(x,.694,.457)
      });
    }
    for(let j=0;j<levels;j++){
      const floor=zone/levels,base=(j+1)*floor-.16;
      const a=salon?1.265:terrace?1.576:1.253;
      const b=salon?(j===0?2.021:2.69):roma?(j===0?1.773:2.995):terrace?2.947:floor*.567;
      const y=base-b-(terrace?.394:roma?.7:salon&&j!==1?.784:.366);
      axes(bays,(x,i)=>{
        const rise=canal&&j===1?.638:terrace&&j===0?.764:0;
        const shutters=!salon&&!roma;
        const on=salon?(j===2||j===1&&i===1):terrace?(j===0||j===1):j>0?r()>.384:r()>.66;
        if(salon||roma){
          for(let s of [-1,1])panel(x+s*1.187-.19,y-.117,.38,b+.115,tone);
        }
        archFrame(x,y,a,b,rise,false,shutters?.139:.242);
        pane(x,y,a,b,rise,on);
        if(shutters){
          for(let s of [-1,1])shutter(x+s*(a*.5+.076),y+rise*.44,a*.455,b-rise*.44,s,shutterTone)
        }
        if((salon&&j===2)||(roma&&j===1)||(kind==='arcade'&&j===2&&i%2===1))pediment(x,y-.489,a+.977,salon||i%2===0);
        else if(j>0&&!rise){
          shelf(x-a*.5-.342,y-.488,a+.684,.12);
          path([x-.162,y-.356,x+.162,y-.356,x+.094,y-.01,x-.094,y-.01],pale,sep);
        }
        shelf(x-a*.5-.19,y+b,a+.38,.087);
        if(salon||roma&&j===1){
          if(j===1&&salon)balcony(x,base,2.27,false,true);
          else balcony(x,base,i===1&&j===2?3.49:1.54,true,j===2&&i===1)
        }else if(!terrace&&(j===1&&i%2===0||j===2&&i%2===1))balcony(x,base,2.04,canal,true);
        else if(canal)festoon(x-.708,y+b+.123,1.416,.26);
      });
      if(!terrace&&(salon&&j!==1||!salon))shelf(0,base+.045,W,.118);
    }
    if(terrace){
      shield(W*.5,5.458,.826);
      balcony(W*.5,zone-.187,W-.776,false,false)
    }
  }
  function shops(){
    const grand=salon||kind==='arcade';
    const y=H-(grand?5.5:forte||terrace?5:roma?5.61:canal?3.73:3.67);
    if(grand||roma)ashlar(y,H,.431,.869);
    if(!forte&&!terrace)shelf(0,y,W,.18);
    if(forte||terrace){
      const gap=(W-.586)/bays;
      for(let i=0;i<bays;i++)festoon(.293+gap*i,y+.337,gap,.745);
      for(let i=0;i<=bays;i++)bow(.293+gap*i,y+.337,.972);
      if(terrace){
        foliage(t=>[W*.5+.379*Math.cos(t*pi*2),y+1.158+.401*Math.sin(t*pi*2)],46,.242);
        bow(W*.5,y+.741,.477)
      }
    }
    axes(bays,(x,i)=>{
      const top=y+(grand?.646:forte||terrace?1.659:roma?1.041:.476);
      const a=grand?3.226:terrace?2.942:forte?2.526:roma?2.22:canal?2.245:2.454;
      const door=forte?i===2:terrace?i===0:canal?i===0:i===Math.floor(bays/2);
      shop(x,top,a,H-top,door,door&&(forte||canal||kind==='casa'))
    });
    if(grand){
      for(let i=0;i<=bays;i++){
        const x=i*step;
        column(x,y+2.032,H-y-2.03,.545,false);
        shelf(x-.37,y+2.29,.74,.127)
      }
      lantern(W*.5,y+2.244)
    }else{
      for(let i=1;i<bays;i++)lantern(i*step,y+(forte||terrace?1.773:1.18))
    }
    shelf(0,H-.082,W,.106)
  }
  rect(0,0,W,H,tone);
  if(forte)ashlar(0,H,.344,.783);
  if(ven||canal||terrace||salon||roma){
    for(let s of [-1,1]){
      const edge=s<0?0:W-.359;
      for(let i=0;i<H/.42;i++){
        const a=.359+(i%2===1?.127:0);
        rect(edge+(s>0?.359-a:0),i*.42,a,.411,i%2===1?'#eee3d49a':'#e3d9c575','#65534354',.016)
      }
    }
  }
  weather();
  if(ven)venezia();
  else {if(forte)florence();else regular();shops()}
  shadow(0,0,W,.988);
  for(let x=.115;x<W;x+=salon?.283:.483){
    rect(x+.062,.226,.131,.247,shade);
    rect(x,.09,.114,.241,hor(x,.114,lit,pale,'#937d6a'),dark,.016)
  }
  shelf(0,0,W,.17);
  rect(0,0,W,H,hor(0,W,'#3c261a35','#fbdeb107','#ffffff08','#f5d2af05','#38221935'));
  rect(0,H-.5,W,.5,vert(H-.5,.5,'#432e2000','#27180f65'));
  rect(0,0,W,H,null,'#443227',.051);
  // Store the profile of each recess in a spare range of the alpha channel.
  // This is an opaque wall in the renderer. Keep the mullions and drapery.
  c.globalCompositeOperation='destination-out';
  for(const [x,y,a,b,rise,pointed,lit] of windows){
    arch(x,y+.032,a-.062,b-.068,Math.max(0,rise-.024),pointed);
    const gain=lit?.53:.174+.263*((x*7.197+y*3.11)%1);
    c.fillStyle='rgba(0,0,0,'+gain+')';c.fill()
  }
  c.restore()
}

// 阁楼立面共用的钢笔、石膏线和石材晕染笔刷，单位为米。
function roofTools(c,w,h,H){
  let state=731;
  const r=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
  c.save(); c.scale(w/12,h/H); c.lineJoin='round';c.lineCap='round';
  const ink='#47342a', cream='#ede1ce', paper='#fffaf0';
  function grad(x,y,X,Y,...colors){
    const g=c.createLinearGradient(x,y,X,Y);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g
  }
  function color(p,s=ink,d=.024){
    if(p){c.fillStyle=p;c.fill()}
    if(s){c.strokeStyle=s;c.lineWidth=d;c.stroke()}
  }
  function rect(x,y,a,b,p,s,d){c.beginPath();c.rect(x,y,a,b);color(p,s,d)}
  function dot(x,y,a,b,p,s,d){c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);color(p,s,d)}
  function path(q,p,s,d){c.beginPath();c.moveTo(q[0],q[1]);for(let i=2;i<q.length;i+=2)c.lineTo(q[i],q[i+1]);if(p)c.closePath();color(p,s,d)}
  function line(x,y,u,v,col,d){path([x,y,u,v],null,col,d)}
  function slab(x,y,a,b){
    rect(x+.034,y+.053,a,b,'#2c160f6b',null);
    rect(x,y,a,b,grad(x,y,x,y+b,paper,cream,'#ac9380','#7b6855'));
    line(x+.025,y+.013,x+a-.025,y+.013,paper,.023);
  }
  function wash(x,y,a,b,count){
    for(let i=0;i<count;i++){
      const X=x+r()*a,Y=y+r()*b,q=r()*.086;
      path([X,Y,X+q,Y+q*.4,X+q*.44,Y+q*1.81,X-q*.72,Y+q],r()>.5?'#341e141a':'#fff2d22c',null)
    }
  }
  function pillar(x,y,b,w){
    const u=x-w/2;
    rect(u+.045,y,w+.017,b,'#27160e54',null);
    rect(u,y,w,b,grad(u,y,u+w,y,'#927765',paper,cream,'#c6ae99','#8e7560'));
    slab(u-.074,y,w+.148,.098);
    path([u-.044,y+.11,u+w+.044,y+.11,u+w,y+.271,u,y+.271],cream,ink,.016);
    slab(u-.035,y+.255,w+.07,.046);
    slab(u-.031,y+b-.172,w+.062,.061);
    slab(u-.088,y+b-.116,w+.176,.124);
  }
  return {r,ink,cream,paper,grad,rect,dot,path,line,slab,wash,pillar,color}
}

function paintLoggia(c,w,h){
  const {r,ink,grad,rect,dot,path,line,slab,wash,pillar}=roofTools(c,w,h,3);
  rect(0,0,12,3,grad(0,.1,0,2.96,'#261815','#745040','#ae7859','#7e5338'));
  wash(.1,.3,11.8,2.4,764);
  path([0,0,3.65,.22,3.08,1.46,.87,2.87,0,2.87],'#2e211f');
  path([.23,1.01,2.72,1.71,2.72,2.93,.23,2.93],grad(.1,1,2.72,2.9,'#30251e','#796350','#b89a77'));
  for(let i=0;i<14;i++){
    const x=i*.203;
    path([x,.264,3.24,.419+i*.08,3.15,.47+i*.085,x-.043,.337],'#755747','#241917',.029)
  }
  for(let i=0;i<14;i++){
    const y=.3+i*.127;
    line(3.31,y,3.44,y,'#3d201765',.021)
  }
  path([.31,.45,2.786,1.646,2.786,1.86,.31,.688],'#402821','#271719');
  pillar(1.49,1.152,1.523,.14);
  pillar(2.43,1.606,1.07,.137);
  rect(.67,1.02,.292,1.609,grad(.7,1,.9,1,'#49342a','#a27f64','#402a21'));
  for(const [x,a,on] of [[6.243,.911,false],[8.384,1.087,true],[10.13,.977,true]]){
    const y=on?1.167:1.246;
    if(on){
      for(let s of [-1,1]){
        const u=x+s*(a*.5+.31)-.19;
        rect(u,y,.38,1.428,'#36453f','#211818',.054);
        for(let j=0;j<19;j++)line(u+.03,y+.07+j*.07,u+.35,y+.07+j*.07,'#897b66',.022)
      }
    }else{
      dot(x,y+.422,a*.5+.098,.533,'#8c644c');
      dot(x,y+.423,a*.5,.448,'#4b3d37','#221512',.044);
      line(x-a*.5,y+.417,x+a*.5,y+.417,'#271815',.072)
    }
    const v=on?y:y+.425;
    rect(x-a*.5,v,a,2.68-v,on?grad(x,v,x,2.65,'#714431','#f2b574','#ffdf9b','#a0724d'):grad(x,v,x,2.65,'#574439','#746665','#493727'),'#261613',.066);
    line(x,y+.05,x,2.689,'#261613',.066);
    for(let j=1;j<3;j++)line(x-a*.5,v+j*.478,x+a*.5,v+j*.478,'#261613',.045)
  }
  for(let j=0;j<=5;j++)pillar(.307+j*2.277,.322,2.353,j%5===0?.422:.187);
  rect(0,.12,12,.191,'#5e4030');
  for(let x=.117;x<12;x+=.331)rect(x,.102,.128,.163,'#3b251d','#211618');
  rect(0,0,12,.14,'#483027');
  line(0,.029,12,.029,'#af8764',.027);
  rect(0,.019,12,1.14,grad(0,.01,0,1.13,'#160e0bd8','#21131150','#25161200'),null);
  slab(0,2.63,12,.138);
  rect(0,2.772,12,.228,'#c4aa89');
  wash(0,2.803,12,.156,188);
  line(0,2.89,12,2.89,'#674c39');
  c.restore()
}

function paintCrown(c,w,h){
  const {r,ink,cream,paper,grad,rect,dot,path,line,slab,wash,pillar,color}=roofTools(c,w,h,4.8);
  const light=grad(0,.94,0,4.8,'#eddcc3','#b6a693',cream,'#a89077');
  path([.067,4.765,1.471,.959,10.529,.959,11.933,4.765],grad(0,.96,0,4.8,'#403d3b','#616366','#838683','#585a59'));
  c.save();c.clip();
  for(let j=0;j<27;j++)for(let i=0;i<37;i++){
    const x=(i-.52*(j%2))*.334,y=j*.138+1.02;
    path([x,y,x+.034,y+.104,x+.268,y+.117,x+.331,y],r()<.5?'#0f13212d':'#e0e0d92c','#393735aa',.017);
    if(r()<.131)line(x+.041,y+.096,x+.239,y+.115,'#eee7d87d',.034);
  }
  for(let i=0;i<17;i++){
    let x=r()*12,y=1.369+r()*2.22;
    for(let j=0;j<9;j++)dot(x+r()*.535,y+r()*.254,r()*.201,.053+r()*.114,'#f9f5ef6f',null)
  }
  c.restore();
  path([1.409,1.019,6,.351,10.591,1.019],'#f6f2ec');
  for(let x=1.56;x<10.5;x+=.201)dot(x,.98,.111,.044,'#efe7d7',ink,.016);
  slab(1.417,1.037,9.166,.104);
  for(let s of [-1,1]){
    const x=6+s*5.17;
    rect(x-.216,.861,.432,2.906,light);
    slab(x-.268,.728,.536,.144);
    line(x-.154,.949,x-.154,3.26,paper,.04);
    line(6+s*4.58,1.091,6+s*5.591,3.909,ink,.083);
    line(6+s*4.58,1.091,6+s*5.591,3.909,cream,.053)
  }
  function curl(x,y,s,a){
    const p=[];
    for(let i=0;i<42;i++){
      const t=i*.223, radius=a*(1-i/44);
      p.push(x+s*Math.cos(t)*radius,y+Math.sin(t)*radius);
    }
    path(p,null,ink,.101);path(p,null,cream,.064)
  }
  for(const x of [2.472,6,9.528]){
    const m=x===6,y=m?1.296:1.995,a=m?1.055:.851,b=3.97-y;
    rect(x-a*.5-.319,y-.057,a+.638,b+.059,light);
    rect(x-a*.5,y,a,b,grad(x-a*.5,y,x+a*.5,y,'#302f2f','#888684','#464849','#79746d','#332c2a'),ink,.056);
    for(let s of [-1,1]){
      const u=x+s*(a*.5+.227);
      pillar(u,y-.092,b+.053,.167);
      line(x+s*a*.429,y+.037,x+s*a*.429,3.851,'#d5c8b9',.028);
      if(m) {
        path([u+s*.107,1.413,u+s*.268,2.301,u+s*.611,2.853,u+s*.663,3.598,u+s*.063,3.598],cream,ink);
        curl(u+s*.441,3.09,s,.264);
      }
    }
    line(x,y,x,3.981,ink,.113);line(x,y,x,3.981,cream,.065);
    if(m){
      c.beginPath();c.arc(x,y,.564,Math.PI,2*Math.PI);
      color('#494b4d',ink,.066);
      line(x-.526,y,x+.526,y,cream,.053);
      for(let i=0;i<3;i++){
        c.beginPath(); c.arc(x,1.34,1.026-i*.083,Math.PI*1.042,Math.PI*1.958);
        color(null,[ink,cream,'#b3957b'][i],.092)
      }
      for(let s of [-1,1])curl(x+s*.25,.567,s,.137);
      dot(x,.324,.127,.311,cream,ink);
      slab(x-.76,.735,1.52,.131)
    }else{
      path([x-1.01,y-.133,x,y-.739,x+1.01,y-.133],cream,ink,.043);
      path([x-.798,y-.17,x,y-.614,x+.798,y-.17],'#a9937f',ink);
      path([x-.63,y-.188,x,y-.51,x+.63,y-.188],cream,ink)
    }
    slab(x-a*.5-.373,y-.169,a+.746,.117);
  }
  rect(.118,3.649,11.764,1.121,light);
  for(let x=.406;x<11.975;x+=1.383){
    rect(x-.21,3.727,.42,.826,cream);
    rect(x-.132,3.823,.264,.476,null,'#ad967b',.022);
    slab(x-.264,3.632,.528,.116);
    if(x<11)for(let i=0;i<5;i++)pillar(x+.326+i*.176,3.749,.71,.065)
  }
  for(let x of [.392,3.909,8.091,11.608]){
    dot(x,3.389,.207,.23,grad(x-.2,3.38,x+.2,3.38,'#8d7058',paper,'#a38b73'));
    slab(x-.157,3.578,.314,.053)
  }
  slab(0,4.501,12,.244);
  for(let j=0;j<5;j++){
    const a=2.97-.224*j,y=4.743-j*.044,tip=3.189+j*.081;
    path([6-a,y,6,tip,6+a,y],[paper,ink,cream,'#8e7560','#c6b197'][j],ink,.027);
  }
  for(let s of [-1,1]){
    curl(6+s*.61,4.257,s,.172);
    for(let j=0;j<20;j++){
      const x=6+s*(.327+j*.075),y=3.689+j*.033;
      line(x,y,x,y+.136,'#524233',.032);
    }
  }
  dot(6,4.069,.257,.335,cream);dot(6,4.073,.182,.261,'#b8997e');
  c.restore()
}
