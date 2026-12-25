'use strict';
(function(){
  const $=id=>document.getElementById(id),on=(el,event,fn)=>el.addEventListener(event,fn);
  const canvas=$('scene'),stick=$('stick'),hud=$('hud'),guide=$('guide');
  const titles=['大教堂广场','水巷石桥','雪山村镇','拱廊商街','老城石宫','阶梯广场','圣诞夜市','玻璃长廊'];
  const limit=(v,min,max)=>Math.max(min,Math.min(max,v));
  const area=[[0,-44],[-110,47],[-118,-85],[0,142],[64,142],[132,142],[106,-33],[55,-96]];
  const pins=[],rows=[],keys=new Set(),touches=new Map();
  let active=0,night=0,light=0,flight=false,elapsed=0,clock=1.5,mode='opening',renderer,street,cam;
  let frame=0,last=0,slow=0,lastHint=0,stickId=null,across=0,ahead=0,paused=false,clean=false,needSize=false;
  let pinch=0,manualLight=false,trigger=null,blocked=0;
  const coordinates=(el,x,z)=>{
    el.style.left=(100*(x+212)/425)+'%';el.style.top=(100*(z+177)/415)+'%'
  };
  function note(text,duration){
    $('hint').textContent=text;$('hint').style.opacity=1;lastHint=performance.now()+(duration||3400)
  }
  function release(){
    keys.clear();touches.clear();stickId=null;across=ahead=pinch=blocked=0;$('thumb').style.transform=''
  }
  function stop(){
    release();if(frame)cancelAnimationFrame(frame);frame=0;last=slow=0
  }
  function schedule(){
    if(!frame&&mode==='walk'&&guide.hidden&&!document.hidden&&!paused)frame=requestAnimationFrame(tick)
  }
  function caption(i){
    active=i;$('place').textContent=titles[i];
    pins.forEach((b,j)=>[b,rows[j]].forEach(el=>el.setAttribute('aria-current',String(j===i))));
  }
  function lights(n){
    night=n;
    // SVGElement.hidden does not reflect the HTML hidden attribute on all engines.
    $('moon').style.display=n?'none':'';$('sun').style.display=n?'':'none';$('sun').removeAttribute('hidden');
    const label=n?'白昼':'入夜';
    $('light').title=label;$('light').setAttribute('aria-label',label)
  }
  function showMap(open){
    if(open){
      trigger=document.activeElement;stop();
      $('here').hidden=mode!=='walk';if(cam)coordinates($('here'),cam.x,cam.z);
      guide.hidden=false;hud.hidden=true;$('close').focus()
    }else{
      guide.hidden=true;clean=false;hud.hidden=false;
      if(trigger&&trigger.focus)trigger.focus();
      trigger=null;schedule()
    }
  }
  function air(value){
    flight=value;stick.hidden=value;$('fly').querySelector('span').textContent=value?'落地':'飞越'
  }
  function visit(index){
    if(mode!=='walk')return;
    const i=(index+titles.length)%titles.length;
    release();air(false);caption(i);
    if(street)cam=Object.assign({},street.starts[i]);
    if(!manualLight)lights(i===6?1:0);
    light=night;showMap(false);
    $('hint').style.opacity=0;
  }
  function nearest(){
    let id=active,best=Infinity;
    for(let i=0;i<area.length;i++){
      const p=street.starts[i],d=Math.min(Math.hypot(p.x-cam.x,p.z-cam.z),Math.hypot(area[i][0]-cam.x,area[i][1]-cam.z));
      if(d+(i===active?-6:0)<best){id=i;best=d+(i===active?-6:0)}
    }
    if(id!==active)caption(id)
  }
  function fly(){
    if(mode!=='walk')return;
    if(flight){visit(active);return}
    release();air(true);
    let best=Infinity;
    for(let t=0;t<flightDuration;t+=.5){
      const c=flyover(t),d=Math.hypot(c.x-cam.x,c.z-cam.z);
      if(d<best){best=d;elapsed=t}
    }
    note('正在飞越全城 · 点「落地」回到附近街口')
  }
  function unavailable(message){
    if(mode==='unavailable')return;
    stop();mode='unavailable';
    if(renderer){renderer.stop();renderer=null}
    canvas.hidden=hud.hidden=guide.hidden=true;
    canvas.setAttribute('aria-busy','false');
    $('loading').hidden=$('retry').hidden=false;
    $('stage').textContent=message+'，请使用支持 WebGL 2 的浏览器';
    document.body.dataset.mode=mode
  }
  function initMap(){
    titles.forEach((name,i)=>{
      const pin=document.createElement('button'),row=document.createElement('button');
      const mark=document.createElement('b'),n=document.createElement('i');
      pin.setAttribute('aria-label',name);mark.textContent=i+1;pin.appendChild(mark);coordinates(pin,area[i][0],area[i][1]);
      n.textContent='0'+(i+1);row.appendChild(n);row.appendChild(document.createTextNode(name));
      on(pin,'click',()=>visit(i));on(row,'click',()=>visit(i));
      $('markers').appendChild(pin);$('directory').appendChild(row);pins.push(pin);rows.push(row)
    });
    for(const [id,fn] of Object.entries({station:()=>showMap(true),close:()=>showMap(false),fly,
      light:()=>{manualLight=true;lights(1-night)},clean:()=>{clean=true;hud.hidden=true}}))on($(id),'click',fn);
    on(guide,'click',e=>{if(e.target===guide)showMap(false)})
  }
  function turn(dx,dy){
    const factor=cam.fov*Math.PI/180/Math.min(innerHeight,innerWidth*1.35);
    cam.yaw-=dx*factor;cam.pitch=limit(cam.pitch+dy*factor,-1.32,1.36)
  }
  function joystick(e){
    const box=stick.getBoundingClientRect(),r=box.width*.31;
    const x=e.clientX-box.left-box.width/2,y=e.clientY-box.top-box.height/2;
    const length=Math.hypot(x,y),scale=1/Math.max(r,length);
    across=length>3?x*scale:0;ahead=length>3?-y*scale:0;
    $('thumb').style.transform='translate('+across*r+'px,'+(-ahead*r)+'px)'
  }
  function begin(e){
    if(mode!=='walk'||!guide.hidden||e.button>0)return;
    if(e.target===stick||stick.contains(e.target)){
      if(stickId!==null)return;
      stickId=e.pointerId;joystick(e)
    }else{
      touches.set(e.pointerId,{x:e.clientX,y:e.clientY,moved:false});
      if(touches.size>1)touches.forEach(p=>p.moved=true)
    }
    if(e.currentTarget.setPointerCapture)e.currentTarget.setPointerCapture(e.pointerId)
  }
  function move(e){
    if(e.pointerId===stickId){joystick(e);return}
    const p=touches.get(e.pointerId);if(!p)return;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    if(!p.moved&&Math.abs(dx)+Math.abs(dy)<3)return;
    p.x=e.clientX;p.y=e.clientY;p.moved=true;
    if(flight)return;
    if(touches.size===2){
      const [a,b]=Array.from(touches.values()),d=Math.hypot(a.x-b.x,a.y-b.y);
      if(pinch&&d>5)cam.fov=limit(cam.fov*pinch/d,32,88);
      pinch=d
    }else if(touches.size===1)turn(dx,dy)
  }
  function end(e){
    if(stickId===e.pointerId){stickId=null;across=ahead=0;$('thumb').style.transform='';return}
    const p=touches.get(e.pointerId);touches.delete(e.pointerId);pinch=0;
    if(p&&!p.moved&&clean&&e.type==='pointerup'){clean=false;hud.hidden=false}
  }
  function inputs(){
    for(const el of [canvas,stick]){
      on(el,'pointerdown',begin);on(el,'lostpointercapture',end)
    }
    on(window,'pointermove',move);on(window,'pointerup',end);on(window,'pointercancel',end);
    on(canvas,'wheel',e=>{
      if(mode==='walk'&&!flight&&guide.hidden){e.preventDefault();cam.fov=limit(cam.fov+e.deltaY*.04,32,88)}
    });
    on(window,'keydown',e=>{
      if(e.metaKey||e.ctrlKey||e.altKey||mode!=='walk')return;
      const k=e.key.toLowerCase();
      if(k==='escape'||k==='m'){
        if(e.repeat)return;
        if(!guide.hidden)showMap(false);
        else if(k==='m')showMap(true);
        else if(clean){clean=false;hud.hidden=false}
        else if(flight)visit(active);
        return
      }
      if(/^[1-8]$/.test(k)){if(!e.repeat)visit(+k-1);return}
      if(!guide.hidden||mode!=='walk')return;
      if(!e.repeat&&k==='h'){clean=!clean;hud.hidden=clean}
      if(!e.repeat&&k==='g')fly();
      if(!e.repeat&&k==='r')visit(active);
      if(!e.repeat&&k==='n')$('light').click();
      if(['w','s','a','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(k)){
        e.preventDefault();keys.add(k)
      }
    });
    on(window,'keyup',e=>keys.delete(e.key.toLowerCase()));
    on(window,'blur',release);on(window,'resize',()=>{needSize=true;release()});
    on(document,'visibilitychange',()=>{
      if(document.hidden)stop();else{needSize=true;schedule()}
    });
    on(window,'pagehide',e=>{paused=true;stop();if(!e.persisted&&renderer){renderer.stop();renderer=null}});
    on(window,'pageshow',()=>{paused=false;schedule()});
    on(canvas,'webglcontextlost',e=>{e.preventDefault();unavailable('三维画面已暂停')});
  }
  function walk(dt){
    const f=ahead+Number(keys.has('w')||keys.has('arrowup'))-Number(keys.has('s')||keys.has('arrowdown'));
    const r=across+Number(keys.has('d'))-Number(keys.has('a'));
    cam.yaw+=dt*1.42*(Number(keys.has('arrowright'))-Number(keys.has('arrowleft')));
    if(f||r){
      const speed=dt*(keys.has('shift')?7.2:3.9)/Math.max(1,Math.hypot(f,r));
      const x=cam.x,z=cam.z;
      street.move(cam,f*speed,r*speed);
      if(Math.hypot(cam.x-x,cam.z-z)<.001){
        blocked+=dt;
        if(blocked>.55){note('前面走不通，试试绕到旁边',1600);blocked=-2}
      }else{nearest();blocked=0}
    }else blocked=0
  }
  function tick(now){
    frame=0;
    if(mode!=='walk'||paused||document.hidden||!guide.hidden)return;
    if(last&&now-last<30){schedule();return}
    const gap=last?now-last:0,dt=Math.min(.11,gap/1000);last=now;
    try{
      if(needSize){renderer.size();needSize=false;slow=0}
      if(!renderer.info.low&&gap>0)slow=gap>59?slow+1:Math.max(0,slow-2);
      if(!renderer.info.low&&slow>=36){renderer.reduce();slow=0}
      if(now>lastHint)$('hint').style.opacity=0;
      if(flight){elapsed+=dt;cam=flyover(elapsed);nearest()}
      else walk(dt);
      clock+=dt;light+=limit(night-light,-dt*1.45,dt*1.45);
      renderer.draw(cam,clock,light,flight?elapsed:null);
      schedule()
    }catch(e){console.warn(e);unavailable('三维画面暂不可用')}
  }
  async function start(){
    initMap();inputs();
    if(!await window.prepareCity()||typeof gl==='undefined'||!gl||typeof flakes==='undefined')throw Error('WebGL 2 或场景脚本不可用');
    renderer=streetRenderer();
    const stages=['铺开雪景','绘制街巷','点亮广场','架起石桥','装点山村','布置橱窗','铺设石阶','点亮夜市','绘制玻璃穹顶','连通街道','绘制屋顶','整理远景','准备入城'];
    await renderer.buildCity(i=>{$('stage').textContent=stages[i]+'…'});
    if(mode!=='opening')return;
    street=createStreets(footprints,sites);
    $('blocks').setAttribute('d',footprints.filter(p=>p[5]==='building').map(p=>{
      const [x,z,w,d]=p;
      return 'M'+(x-w/2)+' '+(z-d/2)+'h'+w+'v'+d+'h'+(-w)+'Z'
    }).join(''));
    mode='walk';renderer.size();visit(0);
    renderer.draw(cam,clock,light);
    if(gl.getError()!==gl.NO_ERROR)throw Error('首次绘制失败');
    $('loading').hidden=true;canvas.setAttribute('aria-busy','false');
    note(innerWidth<720?'左下摇杆行走 · 拖动画面环顾':'WASD 行走 · 拖动环顾 · M 地图 · H 净屏',5300);
    window.ready=true;document.body.dataset.mode=mode;schedule()
  }
  start().catch(e=>{console.warn(e);unavailable('三维画面暂不可用')})
})();
