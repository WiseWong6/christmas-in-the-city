'use strict';
const params=new URLSearchParams(location.search),$=s=>document.querySelector(s);
function initialize(){
 materials();build();
 if(params.has('render')){resize(540,960);showFrame(52)}
 else viewer();
 $('#wait').remove();window.ready=true
}
// Preserve the target of each perspective while the camera arcs around it.
function orbit(cam,r,dx,dy){
 const {yaw,pitch}=cam;
 const horizontal=r*Math.cos(pitch);
 const x=cam.x+Math.sin(yaw)*horizontal,y=cam.y+Math.sin(pitch)*r,z=cam.z-Math.cos(yaw)*horizontal;
 cam.yaw+=dx*.0045;
 const upper=Math.asin(clamp((y-1.47)/r,-1,1));
 cam.pitch=clamp(pitch-dy*.0045,-1.55,Math.min(1.4,upper));
 const next=r*Math.cos(cam.pitch);
 cam.x=x-Math.sin(cam.yaw)*next;
 cam.y=y-Math.sin(cam.pitch)*r;
 cam.z=z+Math.cos(cam.yaw)*next
}
function viewer(){
 let mode='film',playing=true,frame=1,last=performance.now(),night=0,flyTime=0,flight=0;
 const lens=()=>take(Math.floor(frame))
 const spot=()=>lens().shot
 let pose={},drag=null,focusDistance=0,changed=true,lastShot=-1,keys=new Set(),view=-1;
 const body=document.body,ui=$('#ui'),seek=$('input'),chooser=$('select'),pins=$('#pins');
 seek.max=Score.end-1
 const nums=i=>String(i+1).padStart(2,'0');
 const seconds=n=>'00∶'+String(Math.floor(n/Score.fps)).padStart(2,'0');
 const full=(Score.end/Score.fps).toFixed(2);
 const pinPts=[[0,27,-48],[-110,10,44],[-118,14,-85],[0,15,140],[60,14,140],[133,20,131],[106,20,-40],[54.88,28,-96]];
 const cameras=names.map((name,i)=>{
   const b=document.createElement('button');b.innerHTML='<i>'+nums(i)+'</i>'+name;
   b.onclick=()=>jump(i);$('nav').append(b);
   const op=new Option(nums(i)+'  '+name,i);chooser.add(op);
   const marker=document.createElement('button');marker.dataset.num=nums(i);marker.title=name;marker.setAttribute('aria-label',name);marker.innerText=nums(i)+'  '+name;marker.onclick=()=>jump(i);pins.append(marker);
   return b
 });
 function size(){
  const ratio=Math.min(devicePixelRatio,1.6);
  if(mode==='film'){
   const w=Math.min(1080,Math.max(360,Math.round(surface.clientWidth*ratio/9)*9));resize(w,w*16/9)
  }else{
   const w=Math.min(2240,Math.round(innerWidth*ratio));resize(w,Math.round(w*innerHeight/innerWidth));
   if(mode==='map')mapView();
   if(mode==='fly'&&pose.shift!==undefined)pose.shift=(lens().shift||0)*(9/16)/(surface.width/surface.height)
  }
  changed=true
 }
 function mapView(){
   const aspect=surface.width/surface.height;
   const a=aspect<.98?1.39:1.016,dist=476;
   pose={x:0,y:dist*Math.sin(a),z:dist*Math.cos(a)+20,yaw:0,pitch:-a,horizon:.5,fov:Math.atan(Math.max(.51,.514/aspect))*360/Math.PI};
   const k=1/Math.tan(pose.fov*Math.PI/360);
   Array.from(pins.children).forEach((b,i)=>{
    const [x,y,z]=pinPts[i],dy=y-pose.y,dz=z-pose.z,d=-Math.sin(a)*dy-Math.cos(a)*dz;
    b.style.left=clamp(50+50*x/d*k/aspect,11,89)+'%';
    b.style.top=clamp(50-50*(dy*Math.cos(a)-dz*Math.sin(a))*k/d,21,83)+'%'
   })
 }
 function jump(i){
  frame=Math.floor((cuts[i]+cuts[i+1])/2);
  playing=false;switchView('film')
 }
 function switchView(next,angle){
   const old=mode;mode=next;if(next!=='fly'||old!=='vantage')focusDistance=0;
   body.classList.toggle('wide',mode!=='film');
   $('#film').hidden=mode!=='film';$('#tools').hidden=mode==='film';$('#hint').hidden=mode==='film';pins.hidden=mode!=='map';
   if(mode!=='film'){
    if(old==='film'){flyTime=lens().sceneTime;night=mode==='map'?0:lens().night}
    if(mode==='fly'&&(old==='film'||old==='fly'))pose={yaw:0,pitch:0,...lens(),pencil:0,wash:1,structure:1000};
    $('#hint').textContent=mode==='map'?'点选地标切换到对应镜头  ·  拖动画面进入自由取景':'拖动转向　Shift 拖动环绕　滚轮推进　WASD 平移　Q / E 升降　H 净屏';
    if(mode==='vantage'){
     const i=spot();
     view=angle??(old==='vantage'?(view+1)%3:0);pose=angleCamera(i,view);
     const [a,b,c,x,y,z]=perspectives[i][view];
     focusDistance=Math.hypot(a-x,b-y,c-z);
     $('#hint').textContent=names[i]+' · '+['街道','反向','高处'][view]+'视角　V 换角度　拖动转向　按住 Shift 拖动环绕'
    }
    if(mode==='tour'){
     flight=0;$('#hint').textContent='沿城市上空连续飞行 · 拖动接管镜头 · H 隐藏界面'
    }
    $('#light').textContent=night>.5?'白昼':'入夜'
   }
   keys.clear();size();update()
 }
 function update(){
  changed=true;$('#play').textContent=playing?'暂停':'播放';
  seek.value=Math.floor(frame);$('#clock').textContent=seconds(frame)+' / 00∶'+full;
  seek.title=Score.shots[lens().cue].title;
  const i=spot();if(lastShot===i)return;
  lastShot=i;chooser.value=i;cameras.forEach((b,k)=>b.setAttribute('aria-current',String(i===k)))
 }
 function clean(){body.classList.toggle('clean')}
 function toggle(){if(mode!=='film')switchView('film');playing=!playing;update()}
 document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>switchView(b.dataset.go));
 chooser.onchange=()=>jump(Number(chooser.value));
 $('#play').onclick=toggle;
 $('#hide').onclick=clean;$('#light').onclick=()=>{night=night>.5?0:1;$('#light').textContent=night>.5?'白昼':'入夜';changed=true};
 $('#reset').onclick=()=>switchView(mode,view);
 seek.oninput=()=>{frame=+seek.value;playing=false;update()};
 window.addEventListener('resize',size);
 window.addEventListener('blur',()=>keys.clear());
 window.addEventListener('keydown',e=>{
  if(e.target.tagName==='SELECT'||e.altKey||e.metaKey||e.ctrlKey)return;
  let k=e.key.toLowerCase();
  if(k===' '){e.preventDefault();if(!e.repeat)toggle();return}
  if(k==='h'){if(!e.repeat)clean();return}
  if(k==='escape'){body.classList.remove('clean');switchView('film');return}
  if(k==='f')switchView('fly');
  if(k==='m')switchView('map');
  if(k==='v'&&!e.repeat)switchView('vantage');
  if(k==='g')switchView('tour');
  if(/^[1-8]$/.test(k))jump(+k-1);
  if(mode!=='film'&&['w','s','a','d','q','e'].includes(k)){if(mode!=='fly')switchView('fly');keys.add(k)}
  if(mode==='film'&&['arrowleft','arrowright'].includes(k)){

   e.preventDefault();frame=clamp(Math.floor(frame)+(k==='arrowleft'?-1:1),0,Score.end-1);playing=false;update()
  }
 });
 window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
 surface.onpointerdown=e=>{surface.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,moved:false}};
 surface.onpointermove=e=>{
  if(!drag||mode==='film')return;
  let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.abs(dx)+Math.abs(dy)<3)return;
  if(mode!=='fly')switchView('fly');
  if(e.shiftKey){
   focusDistance=focusDistance||clamp(pose.y*1.75,12,130);
   orbit(pose,focusDistance,dx,dy)
  }else{
   focusDistance=0;
   pose.yaw-=dx*.0031;pose.pitch=clamp(pose.pitch+dy*.0031,-1.55,1.4)
  }
  drag={x:e.clientX,y:e.clientY,moved:true};changed=true
 };
 surface.onpointerup=()=>{if(!drag?.moved){if(body.classList.contains('clean'))clean();else if(mode==='film')toggle()}drag=null};
 surface.onpointercancel=()=>drag=null;
 surface.onwheel=e=>{
  if(mode==='film')return;
  e.preventDefault();if(mode!=='fly')switchView('fly');
  let step=clamp(-e.deltaY,-95,95)*.0028*Math.max(9,pose.y);
  move(step*Math.cos(pose.pitch),0,step*Math.sin(pose.pitch))
 };
 function move(a,b,c){
   focusDistance=0;
   const {yaw}=pose;
   pose.x=clamp(pose.x+a*Math.sin(yaw)+b*Math.cos(yaw),-300,300);
   pose.z=clamp(pose.z-a*Math.cos(yaw)+b*Math.sin(yaw),-300,900);
   pose.y=clamp(pose.y+c,1.47,560);changed=true
 }
 function tick(now){
  const dt=clamp((now-last)/1000,0,.095);last=now;
  if(!document.hidden){
    if(mode==='film'){
     if(playing){
      const next=(frame+dt*Score.fps)%Score.end;
      if(Math.floor(next)!==Math.floor(frame)){frame=next;update()}else frame=next;
     }
     if(changed)showFrame(Math.floor(frame))
    }else{
     if(mode==='tour'){
      flight+=dt;
      pose=flyover(flight)
     }
     if(keys.size){
      const speed=dt*Math.max(7,pose.y*.86);
      move((keys.has('w')-keys.has('s'))*speed,(keys.has('d')-keys.has('a'))*speed,(keys.has('e')-keys.has('q'))*speed)
     }
     if(changed||Math.floor((flyTime+dt)*30)!==Math.floor(flyTime*30))render(pose,flyTime,night);
     flyTime+=dt
    }
    changed=false
  }
  requestAnimationFrame(tick)
 }
 const still=params.get('frame');
 if(still!==null&&/^\d+$/.test(still)){frame=clamp(+still,0,Score.end-1);playing=false}
 ui.hidden=false;switchView(params.has('map')?'map':params.has('tour')?'tour':'film');
 if(params.has('gallery'))jump(7);
 if(/^[1-3]$/.test(params.get('view')||'')){
   switchView('vantage',+params.get('view')-1)
 }
 requestAnimationFrame(tick)
}
try{initialize()}catch(e){$('#wait').textContent='无法启动城市，请使用支持 WebGL 2 的浏览器';throw e}
