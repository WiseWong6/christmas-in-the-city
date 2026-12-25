// Reuse the film's geometry, pigments, atmospheric shaders and animation paths.
// Keep the street model in spatial batches. A turn changes the visible set,
// never the world coordinates of the geometry or the procedural random seed.
function streetRenderer(){
  'use strict';
  const materialsByName=new Map(), pieces=[], visible=[], drawn=[];
  const info={rejected:0,calls:0,triangles:0,textures:0,stored:0,low:false};
  const originalTexture=texture, originalBeam=beam, originalDrum=drum, originalFigure=figure, originalPony=pony, originalTram=tramGear;
  let plan=null, segment=-1;
  let stopped=false, low=false, lastPose=null, selection=[], dynamicCount=0;
  const vertexBytes=36, stride=27;
  const stream=gl.createBuffer(), actors=gl.createBuffer();
  const staging=new Float32Array(83000*stride), moving=new Float32Array(24000*stride);
  const blank=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,blank);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
  // This renderer uses the baked plan instead of the film's 4096 shadow pass.
  const sun=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,sun);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT16,1,1,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_SHORT,new Uint16Array([65535]));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
  mats.sun=sun;
  const limits={dome:768,basilica:640,square:512,plain:512,townshade:512,sky:384,street:384,canal:512,venezia:512};
  texture=function(id,w,h,paint,repeat){
    if(mats[id])return;
    const side=limits[id]||226;
    const k=Math.min(1,side/Math.max(w,h)),W=Math.max(1,Math.round(w*k)),H=Math.max(1,Math.round(h*k));
    originalTexture(id,W,H,ctx=>{ctx.scale(W/w,H/h);paint(ctx,w,h)},repeat);
    info.textures+=Math.ceil(W*H*16/3);
  };
  beam=function(x,y,z,X,Y,Z,r,col,n){
    if(r<.015 && zone!==live)return;
    originalBeam(x,y,z,X,Y,Z,r,col,Math.min(n||5,r<.064?3:5))
  };
  drum=function(x,y,z,r,h,rt,col,n,tex){
    originalDrum(x,y,z,r,h,rt,col,Math.min(n||12,r<.21?5:r<1?9:20),tex)
  };
  // From above, keep the complete moving silhouettes, without switching
  // whole crowds off as the camera crosses the street's distance cutoff.
  function aerialWalker(x,y,z,id,h,seated,pose){
    const [coat,,hat,trousers]=postCostumes[id],base=seated?y-.43*h:y;
    const yaw=pose.yaw||0,c=Math.cos(yaw),s=Math.sin(yaw);
    for(const side of [-1,1]){
      const [dx,dy,dz]=pose.soles&&pose.soles[side]||[seated?.19:0,0,side*.051*h];
      beam(x+c*dx-s*dz,base+dy,z+s*dx+c*dz,x,base+.47*h,z,.047*h,trousers,3)
    }
    drum(x,base+.34*h,z,.142*h,.47*h,.125*h,coat,5);
    gem3(x,base+.894*h,z,.113*h,hat)
  }
  tramGear=function(x,z){
    if(zone!==live||segment<0)return originalTram(x,z);
    box(x,.34,z,11.53,2.78,2.32,'#805137','#e7ded0');
    for(const side of [-1,1]){
      face(x,.39,z+side*1.17,11.52,2.67,'tramside',1,0,side>0?0:Math.PI);
      face(x+side*5.78,.39,z,2.31,2.67,'tramfront',1,0,side*Math.PI/2)
    }
    box(x,3.12,z,7.93,.17,1.35,'#604c3e','#b19e88')
  };
  pony=function(x,y,z,a,i){
    if(zone!==live||segment<0)return originalPony(x,y,z,a,i);
    const at=(u,v)=>[x+Math.cos(a)*u,y+v,z-Math.sin(a)*u],color=i%3===2?'#ce864e':'#fff0ca';
    beam(...at(-.55,.04),...at(.49,.04),.216,color);
    beam(...at(.29,.04),...at(.58,.61),.139,color);
    beam(...at(.51,.59),...at(.9,.42),.11,color);
    for(const side of [-1,1])beam(...at(.36*side,0),...at(.67*side,-.56),.084,color)
  };
  figure=function(x,y,z,id,h,phase,dir,pose){
    if(zone===live){
      if(segment>=0)return aerialWalker(x,y,z,id,h,phase===null,pose||{});
      const d=Math.hypot(x+origin[0]-currentCamera.x,z+origin[2]-currentCamera.z);
      if(d>(low?32:64)||d<.47)return;
      pose=Object.assign({},pose,{fine:false,distant:low||d>5});
    }
    originalFigure(x,y,z,id,h,phase,dir,pose)
  };
  const crown=winterCrown, originalAlps=alps;
  winterCrown=function(x,y,z,h,width,levels,sectors,style,rng,fog){
    // The inner needles form a continuous mass even from the other bank.
    const decorated=style===0;
    for(let i=0;i<(decorated?4:2);i++){
      const t=i/(decorated?4:2);
      drum(x,y+h*(.09+.77*t),z,width*(.88-.73*t),h*(decorated?.32:.54),.035,
        decorated?'#25402f':style===3?'#9faea5':'#718377',decorated?8:4)
    }
    if(h>3&&style!==3)crown(x,y,z,h,width,Math.min(decorated?8:5,levels),Math.min(decorated?9:5,sectors),style,rng,fog)
  };
  // Sample the film's ridge function on a joined, coarser surface. Removing
  // individual facets of the film mountain would punch holes in the skyline.
  alps=function(){
    let previous;
    for(let j=0;j<=58;j++){
      const row=[],d=42+j*4.5;
      for(let i=0;i<=96;i++){
        const x=-188+i*2.88,y=ridge(x,-d);
        row.push([x,y,-d]);
        if(j&&i){
          const v=.87+.086*Math.sin(.51*x+.17*d);
          quad(previous[i-1],previous[i],row[i],row[i-1],'solid',[v,v*.994,v*.97],6)
        }
      }
      previous=row
    }
  };
  function shells(){
    district(0,0,440);
    for(const [x,z,w,d,top,kind,base] of footprints){
      if(kind!=='building'||w<4||d<4||w>36||top<=base)continue;
      const a=w-.55,b=d-.55,h=top-base-.33;
      if(h<1)continue;
      for(const sign of [-1,1]){
        face(x,base,z+b*sign/2,a,h,'casa',.93,4);
        face(x+sign*a/2,base,z,b,h,'casa',.88,4,Math.PI/2)
      }
      floorAt(x,top-.32,z,a,b,'solid',snow)
    }
  }
  // Each face is assigned to an area band within a 12 m cell. Fine engraving
  // falls out first, so a far-away wall doesn't compete with a nearby window.
  function storeMesh(m,shell){
    const groups=new Map(),alpha=m.mode===5;
    const name=(alpha?'a':'o')+m.tex;
    if(!materialsByName.has(name))materialsByName.set(name,{tex:m.tex,alpha,parts:[],id:materialsByName.size});
    const mat=materialsByName.get(name);
    m.parts.push(new Float32Array(m.verts));m.verts.length=0;
    for(const v of m.parts){
      for(let i=0;i+26<v.length;i+=stride){
        const ax=v[i],ay=v[i+1],az=v[i+2],u=v[i+9]-ax,b=v[i+10]-ay,c=v[i+11]-az;
        const l=v[i+18]-ax,f=v[i+19]-ay,g=v[i+20]-az;
        const area=(b*g-c*f)**2+(c*l-u*g)**2+(u*f-b*l)**2;
        if(!Number.isFinite(area)){info.rejected++;continue}
        const x=ax+(u+l)/3,z=az+(c+g)/3;
        const steeple=az< -72&&az> -120&&ay>23&&Math.abs(ax)<33;
        const lit=m.mode===3, pine=m.tex==='spray0',ridgeFace=m.mode===6;
        const strong=shell||ridgeFace||m.mode===1||m.mode===2||m.tex==='dome';
        if(!strong&&area<(lit?.000008:steeple?.0011:m.tex==='solid'?.0028:.00065))continue;
        const band=strong?0:(steeple&&area>.014)||pine||lit?1:
          area>64?0:area>2?1:area>.107?2:area>.007?3:4;
        const key=(Math.floor(x/12)*1024+Math.floor(z/12))*8+band;
        let p=groups.get(key);
        if(!p){
          p={mat,band,shell:shell||ridgeFace,x0:Infinity,x1:-Infinity,y0:Infinity,y1:-Infinity,z0:Infinity,z1:-Infinity,data:[]};
          groups.set(key,p)
        }
        for(let j=i;j<i+stride;j+=9){
          const x=v[j],y=v[j+1],z=v[j+2];
          p.x0=Math.min(p.x0,x);p.x1=Math.max(p.x1,x);
          p.y0=Math.min(p.y0,y);p.y1=Math.max(p.y1,y);
          p.z0=Math.min(p.z0,z);p.z1=Math.max(p.z1,z);
          p.data.push(x,y,z,v[j+3],v[j+4],v[j+5],v[j+6],v[j+7],v[j+8])
        }
      }
    }
    m.parts.length=0;
    for(const p of groups.values()){
      p.x=(p.x1+p.x0)/2;p.y=(p.y1+p.y0)/2;p.z=(p.z1+p.z0)/2;
      p.w=(p.x1-p.x0)/2;p.h=(p.y1-p.y0)/2;p.d=(p.z1-p.z0)/2;
      p.data=new Float32Array(p.data);p.n=p.data.length/stride;info.stored+=p.n;
      p.id=pieces.length;pieces.push(p)
    }
  }
  async function buildCity(step){
    const tasks=[materials,fabric,cathedral,canal,village,shopping,spanishSteps,fair,galleria,avenues,neighborhood,shells,bakePlan];
    for(let i=0;i<tasks.length;i++){
      if(stopped)return;
      step(i);
      await new Promise(resolve=>setTimeout(resolve,12));
      if(stopped)return;
      tasks[i]();
      for(const m of meshes)for(const group of m.groups.values())storeMesh(group,tasks[i]===shells);
      meshes.length=0;
    }
    if(gl.getError()!==gl.NO_ERROR)throw Error('城市资源初始化失败');
  }
  function size(){
    const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight);
    const r=Math.min(devicePixelRatio||1,low?1:1.5,Math.sqrt((low?720000:1450000)/(w*h)),(low?1024:1872)/Math.max(w,h));
    const W=Math.ceil(w*r),H=Math.ceil(h*r);
    if(surface.width===W&&surface.height===H&&!!finalBuffer!==low)return;
    surface.width=W;surface.height=H;
    if(finalBuffer){gl.deleteFramebuffer(finalBuffer.fb);gl.deleteTexture(finalBuffer.t);gl.deleteTexture(finalBuffer.z);finalBuffer=null}
    if(!low)finalBuffer=target(W,H);
    lastPose=plan=null;segment=-1;
  }
  // Both street culling and the air route use the same camera basis as the GPU.
  function projection(cam){
    const {yaw,pitch}=cam,sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
    const right=[cy,0,sy],up=[-sy*sp,cp,cy*sp],look=[sy*cp,sp,-cy*cp];
    const zoom=1/Math.tan(cam.fov*Math.PI/360),lens=[zoom*surface.height/surface.width,zoom,0,0];
    const planes=[];
    function add(a,b,c){planes.push([a,b,c,Math.abs(a),Math.abs(b),Math.abs(c)])}
    add(look[0],look[1],look[2]);
    for(let j=0;j<2;j++){
      const side=j?up:right;
      for(const s of [-1,1]){
        const k=lens[j]*s*.955;
        add(look[0]+side[0]*k,look[1]+side[1]*k,look[2]+side[2]*k)
      }
    }
    return {cam,planes,right,up,look,lens}
  }
  let view;
  function intersects(v,a,b,c,w,h,d){
    const x=a-v.cam.x,y=b-v.cam.y,z=c-v.cam.z;
    for(const plane of v.planes){
      if(plane[0]*x+plane[1]*y+plane[2]*z+plane[3]*w+plane[4]*h+plane[5]*d<-.7)return false
    }
    return true
  }
  function inView(a,b,c,w,h,d){return intersects(view,a,b,c,w,h,d)}
  const staticLimit=()=>low?39200:79750, materialLimit=()=>low?34:76;
  // Reserve a piece for its entire visible run, including both sides of each
  // boundary. A crowded frame cannot evict windows midway through a fly-by.
  function planFlight(){
    const n=flightDuration*2;
    const views=Array.from({length:n},(_,i)=>projection(flyover(i/2)));
    const frames=views.map(()=>({left:staticLimit(),used:new Set(),list:[]}));
    const runs=[],hits=new Uint8Array(n);
    for(const p of pieces){
      if(low&&p.mat.alpha)continue;
      let gap=-1,total=0;
      for(let i=0;i<n;i++){
        hits[i]=intersects(views[i],p.x,p.y,p.z,p.w+2,p.h+2,p.d+2);
        if(!hits[i])gap=i;
        else total++
      }
      if(!total)continue;
      // Start in a gap so a run through the end of the loop is never split.
      let start=-1,best=Infinity;
      for(let j=gap+1;j<=gap+n+1;j++){
        const i=j%n;
        if(j<=gap+n&&hits[i]){
          if(start<0)start=j;
          const cam=views[i].cam;
          const x=Math.max(0,Math.abs(p.x-cam.x)-p.w),y=Math.max(0,cam.y-p.y1),z=Math.max(0,Math.abs(p.z-cam.z)-p.d);
          best=Math.min(best,x*x+y*y+z*z)
        }else if(start>=0){
          const texture=p.mat.tex;
          const cost=texture==='solid'?1:texture.startsWith('spray')||texture==='bark'?1.35:.6;
          const rank=p.shell?-1:(Math.sqrt(best)+25)*weights[p.band]*cost;
          runs.push({p,rank,first:(start+n-1)%n,count:Math.min(n,j-start+1)});
          start=-1;best=Infinity
        }
      }
    }
    runs.sort((a,b)=>a.rank-b.rank||a.p.id-b.p.id);
    reserve:for(const {p,first,count} of runs){
      for(let i=0;i<count;i++){
        const f=frames[(first+i)%n];
        if(f.left<p.n||(f.used.size>=materialLimit()&&!f.used.has(p.mat)))continue reserve
      }
      for(let i=0;i<count;i++){
        const f=frames[(first+i)%n];
        f.list.push(p);f.used.add(p.mat);f.left-=p.n
      }
    }
    return frames.map(f=>f.list)
  }
  function select(cam,flightTime){
    if(flightTime!==null){
      if(!plan)plan=planFlight();
      const i=Math.floor((flightTime%flightDuration)*2);
      if(segment===i)return;
      segment=i;lastPose=null;
      upload(plan[i]);return
    }
    segment=-1;
    const a=lastPose;
    if(a&&Math.abs(a.x-cam.x)+Math.abs(a.z-cam.z)+Math.abs(a.y-cam.y)<.58&&
       Math.abs(cam.yaw-a.yaw)+Math.abs(cam.pitch-a.pitch)<.021&&Math.abs(cam.fov-a.fov)<.3)return;
    lastPose=Object.assign({},cam);
    visible.length=0;
    for(const p of pieces){
      if(!inView(p.x,p.y,p.z,p.w,p.h,p.d)||(low&&p.mat.alpha))continue;
      const dx=Math.max(0,Math.abs(p.x-cam.x)-p.w),dz=Math.max(0,Math.abs(p.z-cam.z)-p.d);
      const d=Math.sqrt(dx*dx+dz*dz)+.32*Math.max(0,p.y0-cam.y);
      if(!p.shell&&d>ranges[p.band]*(low?.72:1)+cam.y)continue;
      p.rank=p.shell?-1:(d+7)*weights[p.band]*(p.mat.alpha?1.6:1);
      visible.push(p)
    }
    visible.sort((a,b)=>a.rank-b.rank||a.id-b.id);
    upload(visible)
  }
  function upload(list){
    for(const mat of selection)mat.parts.length=0;
    let left=staticLimit();
    selection.length=0;
    for(const p of list){
      if(p.n>left)continue;
      if(!p.mat.parts.length){
        if(selection.length>=materialLimit())continue;
        selection.push(p.mat)
      }
      left-=p.n;p.mat.parts.push(p);
    }
    // Keep coincident surfaces in construction order, independent of distance.
    selection.sort((a,b)=>a.id-b.id);
    drawn.length=0;
    let offset=0;
    for(const mat of selection){
      mat.parts.sort((a,b)=>a.id-b.id);
      const begin=offset;
      for(const p of mat.parts){staging.set(p.data,offset);offset+=p.data.length}
      drawn.push({tex:mat.tex,alpha:mat.alpha,first:begin/9,count:(offset-begin)/9})
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,stream);
    gl.bufferData(gl.ARRAY_BUFFER,staging,gl.DYNAMIC_DRAW,0,offset);
  }
  const ranges=[340,185,114,69,32],weights=[.13,.45,1,2.3,5.2], animated=[];
  function airVisible(x,y,z,w,h,d){
    const dx=x-currentCamera.x,dz=z-currentCamera.z;
    const reach=(low?108:136)+w;
    return dx*dx+dz*dz<reach*reach&&inView(x,y,z,w,h,d)
  }
  function animateNear(time,cam){
    zone=live;insideLens=segment>=0?airVisible:inView;
    for(const m of motions){
      if(segment>=0){
        if(!airVisible(m.x,20,m.z,105,62,105))continue
      }else if(Math.abs(m.x-cam.x)>126||Math.abs(m.z-cam.z)>128)continue;
      origin=[m.x,0,m.z];m.fn(time,cam)
    }
    dynamicCount=0;animated.length=0;
    const max=low?10300:19800;info.skipped=0;
    for(const m of live.groups.values()){
      const n=m.verts.length/stride;
      if(n&&!(low&&m.mode===5)){
        if(animated.length>=(low?14:20)||dynamicCount+n>max)info.skipped++;
        if(animated.length>=(low?14:20)){m.verts.length=0;continue}
        const count=Math.min(n,max-dynamicCount);
        if(count>0){
          if(count===n)moving.set(m.verts,dynamicCount*stride);
          else for(let j=0;j<count*stride;j++)moving[dynamicCount*stride+j]=m.verts[j];
          animated.push({tex:m.tex,alpha:m.mode===5,first:dynamicCount*3,count:count*3});dynamicCount+=count;
        }
      }
      m.verts.length=0
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,actors);
    if(dynamicCount)gl.bufferData(gl.ARRAY_BUFFER,moving,gl.STREAM_DRAW,0,dynamicCount*stride)
  }
  function drawBuffer(buffer,list,alpha){
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.vertexAttribPointer(0,3,gl.FLOAT,false,vertexBytes,0);
    gl.vertexAttribPointer(1,2,gl.FLOAT,false,vertexBytes,12);
    gl.vertexAttribPointer(2,4,gl.FLOAT,false,vertexBytes,20);
    for(const m of list)if(m.alpha===alpha){
      if(!mats[m.tex])throw Error('材质缺失 '+m.tex);
      gl.bindTexture(gl.TEXTURE_2D,mats[m.tex]);
      gl.drawArrays(gl.TRIANGLES,m.first,m.count);
      info.calls++;info.triangles+=m.count/3
    }
  }
  function draw(cam,time,night,flightTime=null){
    if(stopped)return;
    currentCamera=cam;view=projection(cam);
    const {x,y,z}=cam,{look,right,up,lens}=view,w=surface.width,h=surface.height;
    select(cam,flightTime);animateNear(time,cam);
    function uniforms(p){
      gl.useProgram(p);gl.uniform1f(uni(p,'aerial'),flightTime===null?0:1);
      gl.uniform3f(uni(p,'eye'),x,y,z);gl.uniform3fv(uni(p,'forwardV'),look);
      gl.uniform3fv(uni(p,'rightV'),right);gl.uniform3fv(uni(p,'upV'),up);
      gl.uniform4fv(uni(p,'lens'),lens);gl.uniform1f(uni(p,'night'),night);gl.uniform1f(uni(p,'time'),time)
    }
    info.calls=info.triangles=0;
    gl.bindFramebuffer(gl.FRAMEBUFFER,low?null:finalBuffer.fb);
    gl.viewport(0,0,w,h);gl.depthMask(true);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
    gl.clearColor(.89-night*.5,.88-night*.39,.84-night*.25,0);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    uniforms(ink);
    // The film now has a cutaway / pencil pass. Street views always show the complete city.
    gl.uniform1f(uni(ink,'cutFloor'),1000);
    bindTex(ink,'occluders',3,sun);bindTex(ink,'townshade',2,mats.townshade);bindTex(ink,'reflection',1,blank);
    gl.uniform2f(uni(ink,'pixel'),1/w,1/h);
    for(let i=0;i<2;i++){
      const v=barca(time,i);gl.uniform4f(uni(ink,'barche['+i+']'),v.x,v.z,v.yaw,v.k*v.side)
    }
    gl.activeTexture(gl.TEXTURE0);
    for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);
    gl.disable(gl.BLEND);
    drawBuffer(stream,drawn,false);drawBuffer(actors,animated,false);
    if(low)return;
    gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
    drawBuffer(stream,drawn,true);drawBuffer(actors,animated,true);
    gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.useProgram(paper);gl.uniform1f(uni(paper,'aerial'),flightTime===null?0:1);
    bindTex(paper,'imageTex',0,finalBuffer.t);bindTex(paper,'skyTex',1,mats.sky);bindTex(paper,'depthPage',2,finalBuffer.z);
    bindTex(paper,'sectionPage',3,finalBuffer.t);bindTex(paper,'sectionZ',4,finalBuffer.z);
    gl.uniform3f(uni(paper,'study'),1000,0,1);
    gl.uniform3f(uni(paper,'eye'),x,y,z);gl.uniform3fv(uni(paper,'look'),look);gl.uniform2f(uni(paper,'px'),1/w,1/h);
    gl.uniform1f(uni(paper,'night'),night);gl.uniform1f(uni(paper,'fade'),1);
    gl.drawArrays(gl.TRIANGLES,0,3);info.calls++;info.triangles++;
    uniforms(flakes);
    gl.uniform1f(uni(flakes,'h'),1);gl.uniform1f(uni(flakes,'res'),h);
    gl.uniform2f(uni(flakes,'px'),1/w,1/h);bindTex(flakes,'depthPage',2,finalBuffer.z);
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArrays(gl.POINTS,0,21000);gl.disable(gl.BLEND);info.calls++
  }
  function stop(){
    if(stopped)return;
    stopped=true;plan=null;pieces.length=0;materialsByName.clear();visible.length=0;selection.length=0;
    gl.deleteBuffer(stream);gl.deleteBuffer(actors);gl.deleteTexture(blank);
    for(const name of Object.keys(mats))gl.deleteTexture(mats[name]);
    if(finalBuffer){gl.deleteFramebuffer(finalBuffer.fb);gl.deleteTexture(finalBuffer.t);gl.deleteTexture(finalBuffer.z)}
    for(const p of [ink,paper,flakes])gl.deleteProgram(p);
    motions.length=0;meshes.length=0;live.groups.clear();
    winterCrown=crown;alps=originalAlps;texture=originalTexture;beam=originalBeam;drum=originalDrum;figure=originalFigure;pony=originalPony;tramGear=originalTram
  }
  return {buildCity,size,draw,stop,info,reduce(){low=info.low=true;size()}}
}
