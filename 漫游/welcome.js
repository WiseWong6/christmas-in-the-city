'use strict';
// The app uses logical coordinates for both the safe area and header controls.
(function(){
  const root=document.documentElement, host=window.xhs;
  let request=0;
  async function layout(){
    if(!host||!host.miniTool)return;
    const bridge=host.miniTool, id=++request;
    try{
      let start=host.launchOptions;
      if((!start||!start.miniToolEnv||!start.miniToolEnv.buildVersion)&&typeof bridge.getLaunchOptions==='function')
        start=await bridge.getLaunchOptions();
      const version=Math.floor(Number(start&&start.miniToolEnv&&start.miniToolEnv.buildVersion)/1000);
      if(!(version>=9490)||typeof bridge.getWindowInfo!=='function')return;
      const info=await bridge.getWindowInfo();
      if(id!==request)return;
      const buttons=info.menuButtons||{}, safe=info.safeArea||{};
      const present=r=>r&&r.width>0&&r.height>0;
      const visible=version>=9550&&present(buttons.capsule)?[buttons.capsule]:[buttons.back,buttons.me,buttons.share].filter(present);
      const inset=(side,n)=>{if(Number.isFinite(n))root.style.setProperty('--'+side,Math.max(0,n)+'px')};
      inset('top',visible.reduce((a,b)=>Math.max(a,b.bottom),safe.top||0));
      inset('bottom',info.windowHeight-safe.bottom);
      inset('left',Math.max(safe.left||0,(info.gestureArea||{}).right||0));
      inset('right',info.windowWidth-safe.right)
    }catch(e){/* CSS safe-area values are also used outside the host. */}
  }
  layout();window.addEventListener('resize',layout);
  const canvas=document.getElementById('scene');
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();window.travelLost=true});
  const scripts=document.currentScript.dataset.scene.split(/\s+/);
  // Load only known classic script files, in the same order as the film.
  window.prepareCity=async function(){
    if(!window.PointerEvent||!canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:false}))return false;
    const load=path=>new Promise((resolve,reject)=>{
      const tag=document.createElement('script');
      tag.async=false;tag.addEventListener('load',resolve);tag.addEventListener('error',()=>reject(Error('无法加载 '+path)));
      tag.src=path;document.head.appendChild(tag)
    });
    await Promise.all(scripts.map(load));
    return !window.travelLost
  };
  document.getElementById('stage').textContent='正在绘制街景… 若未就绪请重新打开'
})();
