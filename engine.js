'use strict';
// Coordinates are metres, +Y up, +Z towards the camera on the central avenues.
const surface=document.querySelector('canvas'), gl=surface.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});
if(!gl) throw Error('需要支持 WebGL 2 的浏览器');
const TAU=Math.PI*2, mix=(a,b,k)=>a+(b-a)*k, clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b));
function randomStream(n){return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
const rand=randomStream(181225), between=(a,b)=>mix(a,b,rand());
function shader(v,f){
 const p=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
  const s=gl.createShader(type); gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+src);
  gl.compileShader(s); if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(p,s);gl.deleteShader(s);
 }
 gl.linkProgram(p); if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 return p
}
const uni=(p,n)=>gl.getUniformLocation(p,n);
const ink=shader(`
layout(location=0) in vec3 p;
layout(location=1) in vec2 uv;
layout(location=2) in vec4 tone;
uniform vec3 eye, rightV, upV, forwardV;
uniform vec4 lens;
uniform float mirror;
// The roaming camera has no foreground in flight. Move its near plane
// from 15 cm to 4.8 m to separate the layers of snow, roofs and paving.
// The film and ground views leave this uniform at zero.
uniform float aerial;
out vec2 tc;
out vec4 pigment;
out vec3 loc;
out float distanceZ;
void main(){
 loc=p; tc=uv; pigment=tone;
 vec3 v=vec3(p.x,mix(p.y,-1.8-p.y,mirror),p.z)-eye;
 float z=dot(v,forwardV);distanceZ=z;
 gl_Position=vec4(dot(v,rightV)*lens.x+lens.w*z,dot(v,upV)*lens.y+lens.z*z,z*1.00032-.300048*(1.+31.*aerial),z);
}`,`
in vec2 tc;
in vec3 loc;
in vec4 pigment;
in float distanceZ;
uniform sampler2D tex, reflection, townshade;
uniform highp sampler2DShadow occluders;
uniform vec3 eye;
uniform vec2 pixel;
uniform float night, time, mirror;
uniform vec4 barche[2];
uniform float cutFloor;
out vec4 paint;
float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 q=floor(p),f=fract(p); f=f*f*(3.-2.*f);
return mix(mix(hash(q),hash(q+vec2(1,0)),f.x),mix(hash(q+vec2(0,1)),hash(q+1.),f.x),f.y);}
void main(){
 if(mirror>.5 && loc.y<-.89)discard;
 if(cutFloor<80.){
   vec2 study=loc.xz-vec2(132.,127.);
   float plane=loc.y+clamp(.081*study.x+.061*study.y,-1.63,1.57)+.671*sin(.23*study.x)-.518*cos(.19*study.y);
   if(plane>cutFloor||loc.y>46.)discard;
 }
 vec4 col=texture(tex,tc);
 float type=pigment.w;
 if((type<4.5||type>5.5) && col.a<.37)discard;

 float inkAlpha=1.;
 vec3 k=pigment.rgb;
 if(type==5. && k.b<0.){inkAlpha=min(1.,-k.b);k.b=.79;}
 vec3 rgb=col.rgb*k;
 if(type>.5&&type<1.5){
   float u=noise(loc.xz*.31)*.6+noise(loc.xz*.08)*.4;
   float d=1.-smoothstep(0.,3.,abs(loc.z-143.));
   rgb+=vec3(.046,.046,.04)*(u-.5);
   rgb=mix(rgb,vec3(.978,.972,.942),smoothstep(.35,.72,u)*.54);
   rgb*=1.-.06*d;
 }
 if(type>1.5&&type<2.5){
   // Surface gradients, boat wakes and lamplight use the quay's metre grid.
   vec2 p=loc.xz-vec2(-110.,45.);
   float t=time;
   float a=noise(p*vec2(.84,3.26)+vec2(.16,-.444)*t);
   float b=noise(p*vec2(1.39,12.82)+vec2(.36,.819)*t+vec2(.0,.89*a));
   float s=noise(p*vec2(3.71,26.89)+vec2(-.45,1.12)*t+vec2(a,.72*b));
   float cut=noise(p*vec2(6.4,65.17)-vec2(.47,1.25)*t);
   float wave=sin(p.y*10.2+a*3.+p.x*.681+t*1.55)+.54*sin(p.y*17.58+b*1.748+p.x*1.69-t*1.457);
   float wake=0.,crest=0.,boat=0.;
   for(int j=0;j<2;j++){
     vec4 info=barche[j];
     vec2 k=(p-info.xy);
     float co=cos(info.z),si=sin(info.z);
     vec2 q=vec2(dot(k,vec2(co,-si)),dot(k,vec2(si,co)))/abs(info.w);
     q.x*=sign(info.w);
     float row=abs(q.y-.055)-.129*(4.66-q.x);
     float wash=smoothstep(-12.8,-4.7,q.x)*(1.-smoothstep(1.2,4.25,q.x))*exp(-abs(row)*1.704);
     float v=sin(row*18.+(b-.5)*2.55-t*2.);
     wake+=v*wash;
     crest+=smoothstep(.761,1.135,v+.275*cut)*wash;
     float shadow=length((q-vec2(.15,.26))*vec2(.202,.956));
     boat+=1.-smoothstep(.412,1.257,shadow+.18*(a-.5));
     // Blade eddies appear only on the immersed part of the rowing stroke.
     float phase=fract(t*.37+float(j)*.41+.979);
     vec2 splash=vec2(-4.79+.763*phase,1.69);
     float ring=abs(length((q-splash)*vec2(.7,1.))-.099-.623*phase);
     crest+=(1.-smoothstep(.044,.132,ring))*(1.-phase)*(.384+.51*s);
   }
   vec2 uv=gl_FragCoord.xy*pixel+vec2(.019*(a-.5)+.012*(b-.5)+.002*wave+.003*wake,
      .0049*wave+.015*(s-.5)+.012*(b-.5)+.005*wake);
   vec4 rx=texture(reflection,uv);
   vec3 scene=vec3(.861,.856,.791)*(1.-rx.a)+rx.rgb;
   float r=.307+.171*a+.139*(b-.5);
   vec3 laguna=vec3(.307,.393,.327)+vec3(.056,.047,.056)*(a-.49);
   rgb=mix(laguna,scene,r);
   float sky=(1.-rx.a)*smoothstep(8.,23.,p.y);
   rgb+=vec3(.071,.072,.081)*sky;
   rgb+=.044*(b-.5)+.044*(s-.5)+.007*wave+.031*wake;
   float rio=1.-smoothstep(2.84,4.87,abs(p.x));
   rgb*=1.-.647*(1.-smoothstep(.72,6.46,p.y))*rio;
   rgb*=1.-.55*(1.-smoothstep(5.,7.521,p.y))*(1.-rio);
   float streak=abs(abs(p.x+.521*(b-.5)+.227*wave)-5.616);
   float gold=exp(-streak*streak*2.32)*(1.-smoothstep(7.1,28.16,p.y));
   gold+=.82*exp(-abs(p.x+7.97+.531*wave)*.86)*(1.-smoothstep(5.44,24.,p.y));
   float gild=smoothstep(.34,.77,b*.63+.191*s+.182*cut+.094*wave);
   rgb+=vec3(.371,.217,.064)*gold*gild;
   float sparkle=smoothstep(.664,.91,.424*b+.286*s+.182*cut+.141*a+.039*wave);
   rgb+=vec3(.194,.163,.114)*sparkle+.098*crest;
   rgb*=1.-.519*min(1.,boat);
   rgb+=vec3(.063,.073,.069)*crest;
 }
 if(loc.y>=-.001&&loc.y<.075&&type<1.5&&(type>.5||loc.y<.006)){
   vec2 q=loc.xz;
   float print=noise(q*vec2(4.1,3.7))*.56+noise(q*.84)*.44;
   rgb+=.128*(print-.48);
   float frost=noise(q*.43)*.55+noise(q*2.1)*.28+noise(q*7.)*.17;
   if(type<.5){
    rgb=mix(rgb,vec3(.999,.988,.965),smoothstep(.486,.723,frost)*.83);
    rgb-=.090*(1.-smoothstep(.21,.47,frost));
   }
   if(q.x>86. && q.x<126. && q.y>-69. && q.y<35.){
     float stalls=abs(abs(q.x-106.)-11.52);
     float path=exp(-stalls*stalls*.109);
     float stage=length(q-vec2(106.,-12.));
     rgb-=vec3(.25,.23,.212)*path;
     rgb-=vec3(.35,.34,.33)*(1.-smoothstep(4.32,5.61,stage));
     rgb+=vec3(.21,.091,.015)*(1.-smoothstep(4.3,7.7,stage));
     rgb+=vec3(.111,.063,.013)*exp(-pow(abs(stalls-3.5),2.)*.32)*smoothstep(.17,.6,print)*(1.-smoothstep(18.,28.,q.y));
     rgb-=.112*(1.-smoothstep(.24,.551,print));
     float lane=abs(q.x-106.+2.8*sin(q.y*.086));
     rgb-=.134*exp(-lane*lane*.083)*(1.-smoothstep(.37,.66,frost));
     rgb+=vec3(.088,.043,.015)*exp(-pow(abs(lane-8.7),2.)*.23)*(1.-smoothstep(18.,31.,q.y));
   }
 }
 float light=smoothstep(.189,.377,rgb.r-rgb.b)*smoothstep(.665,.96,rgb.r);
 if(type>2.5&&type<3.5)light=1.;
 if(type>3.5&&type<4.5){
   rgb*=1.-.15*(1.-smoothstep(0.,1.7,loc.y));
   rgb*=1.-.041*noise(loc.xy*1.1);
  }
 vec2 shadeUV=(loc.xz+loc.y*vec2(.59,.36))/512.+.5;
 if(type<4.5 && abs(type-2.)>.5 && max(abs(shadeUV.x-.5),abs(shadeUV.y-.5))<.498){
   float test=.5-(loc.y+.155)/320.;
   vec2 s=vec2(.000226,.000093);
   float penumbra=.25*(texture(occluders,vec3(shadeUV+s,test))+texture(occluders,vec3(shadeUV-s,test))+
          texture(occluders,vec3(shadeUV+vec2(-s.y,s.x),test))+texture(occluders,vec3(shadeUV+vec2(s.y,-s.x),test)));
   float shadow=(1.-penumbra)*(1.-light*.84)*(1.-night*.48);
   if(abs(loc.x-54.88)<13.66 && abs(loc.z+96.)<38.718)shadow*=.339;
   rgb*=1.-vec3(.178,.153,.122)*shadow;
   if(loc.y>.3 && light<.4){
     vec2 q=vec2(loc.x+loc.z*.742,loc.y+loc.z*.21);
     rgb+=(noise(q*1.24)-.5)*.047+(noise(q*7.5)-.5)*.039;
   }
 }
 if(type>7.5&&type<8.5){
  vec2 g=loc.xz;
  float salt=noise(g*vec2(2.62,4.49))*.44+noise(g*.475)*.56;
  rgb+=.094*(salt-.5);
  rgb=mix(rgb,vec3(.992,.978,.951),.43*smoothstep(.571,.692,salt));
  rgb*=.986;
 }
 // Blue-hour spill from shop windows, the strings and the carousel.
 vec2 fairQ=loc.xz-vec2(106.,-90.);
 float market=1.-smoothstep(32.,45.,abs(fairQ.x));
 market*=smoothstep(-37.,-21.,fairQ.y)*(1.-smoothstep(118.,131.,fairQ.y));
 float stone=market*smoothstep(.42,2.85,loc.y);
 float hearth=exp(-.096*abs(abs(fairQ.x)-10.67)-.228*abs(loc.y-1.42));
 float merry=1.-smoothstep(4.6,10.4,length(fairQ-vec2(0.,76.91)));
 float alley=market*smoothstep(11.,31.,fairQ.y)*(1.-smoothstep(92.,115.,fairQ.y));
 float fairLight=alley*(.121*hearth+.171*merry*(1.-smoothstep(3.141,5.17,loc.y)));
 vec3 dusk=rgb*mix(vec3(.64,.687,.76),vec3(.721,.665,.615),.84*stone)+vec3(.041,.034,.037);
 dusk+=vec3(1.,.632,.244)*fairLight*mix(vec3(1.),rgb,.608);
 dusk+=stone*vec3(.039,.014,.004)*exp(-.149*loc.y);
 float arcades=stone*smoothstep(15.3,17.27,abs(fairQ.x))*(1.-smoothstep(23.,32.,abs(fairQ.x)));
 dusk=mix(dusk,(dusk-vec3(.613,.501,.429))*1.123+vec3(.563,.461,.378),arcades);
 float court=1.-smoothstep(13.,18.,abs(fairQ.x));
 float snowPath=alley*court*(1.-smoothstep(.04,.31,loc.y));
 float spill=1.-smoothstep(9.3,25.644,length(fairQ-vec2(0.,76.91)));
 dusk+=snowPath*(mix(vec3(.019,.038,.061),vec3(.157,.098,.052),spill)
       -vec3(.105,.067,.053)*(1.-smoothstep(4.,5.87,length(fairQ-vec2(0.,76.91)))));
 float steeple=market*(1.-smoothstep(21.,29.,abs(fairQ.x)))*(1.-smoothstep(1.31,9.017,fairQ.y));
 dusk=mix(dusk,(dusk-vec3(.395,.333,.291))*1.197+vec3(.376,.314,.269),steeple);
 dusk-=steeple*vec3(.061,.039,.013)*smoothstep(34.,53.,loc.y);
 dusk=mix(dusk,vec3(dot(dusk,vec3(.24,.63,.13)))*vec3(.995,.992,1.023),steeple*.317);
 dusk+=steeple*vec3(.036,.026,.025)*step(0.,loc.y)*smoothstep(32.,60.,loc.y);
 dusk=mix(dusk,dusk*vec3(.786,.919,1.033)-vec3(.012,.007,.011),smoothstep(.871,.951,rgb.b)*alley);
 dusk-=.048*alley*(1.-smoothstep(.11,.439,loc.y))*smoothstep(96.,104.,fairQ.y);
 float overhead=smoothstep(23.,80.,eye.y);
 float cityLights=smoothstep(.091,.997,night)*(1.-market*(1.-overhead));
 vec3 day=rgb;
 rgb=mix(rgb,mix(dusk,rgb*vec3(1.25,1.04,.88)+.062,light),night);
 if(cityLights>0.){
   vec3 plan=texture(townshade,loc.xz/680.+.5).rgb;
   float H=max(0.,loc.y);
   float snowLight=plan.g*exp(-.218*H);
   float shopping=plan.b*exp(-.108*abs(H-2.411));
   float gas=snowLight+.667*shopping;
   // The secondary warm wash is projected from lights at street level.
   // The houses take on the colours of the sky, the roofs remain legible.
   vec3 moon=day*mix(vec3(.443,.501,.612),vec3(.292,.391,.529),.337+.663*overhead);
   moon+=vec3(.008,.018,.044);
   moon+=vec3(.127,.118,.096)*smoothstep(.78,1.,day.b)*smoothstep(4.,28.,H);
   moon+=vec3(.827,.449,.156)*gas*mix(vec3(.346),day,.69);
   float warm=light;
   if(type>3.5&&type<4.5){
     // Alpha contains a unique value below each arch. The amount of light
     // changes on a per-apartment basis and never swims with camera movement.
     float room=1.-col.a;
     float on=smoothstep(.211,.367,room+.067*night);
     float cellar=1.-smoothstep(2.38,5.94,H);
     float glass=smoothstep(.159,.322,col.r)*(.226+.774*smoothstep(.212,.436,col.r));
     warm=max(warm,on*glass*(.958+.043*sin(loc.y*3.12)));
     warm=max(warm,smoothstep(.199,.414,col.r-col.b)*smoothstep(.622,.89,col.r)*(.822+.178*cellar))
       ;
   }
   vec3 interior=vec3(1.19,.816,.359)*(.546+.657*day.r)+vec3(.117,.171,.37)*smoothstep(.677,.966,day.g);
   vec3 deep=mix(moon,interior,clamp(warm,.0,1.));
   // Small pools of warm light around each pier of the cathedral, with
   // highlight on the pinnacles and backlighting through the lancets.
   vec2 duomo=abs(loc.xz-vec2(0.,-102.));
   float basilica=(1.-smoothstep(31.6,35.34,duomo.x))*(1.-smoothstep(27.3,31.8,duomo.y));
   if(basilica>.0){
     float direct=abs(loc.z+74.91),aisle=abs(duomo.x-31.);
     float d=min(direct,aisle);
     float bay=direct<aisle?duomo.x+3.88:duomo.y+.163;
     float arc=.39+.61*pow(.5+.5*cos(bay*.809),2.);
     float tower=smoothstep(30.,52.,H)*(.57+.426*pow(.5+.5*sin(duomo.x*1.216),3.));
     float flood=exp(-.033*H)*(.242+arc*(.532+.631*exp(-.156*d)))+tower*.452;
     float tracery=(1.-smoothstep(.223,.326,col.r))*smoothstep(.094,.201,col.b)
       *smoothstep(1.3,9.,H)*(1.-smoothstep(37.,49.,H));
     vec3 stone=day*(vec3(.338,.384,.485)+vec3(.794,.482,.229)*flood)+vec3(.12,.069,.039)*flood;
     deep=mix(deep,stone,basilica*smoothstep(.2,3.16,H));
     deep+=basilica*vec3(1.,.481,.16)*tracery*.839;
     deep+=basilica*smoothstep(53.,62.,H)*vec3(.683,.398,.063)*day
       ;
   }
   if(type>1.5&&type<2.5)deep=deep*vec3(.573,.811,.994)+vec3(.019,.032,.046)+vec3(.454,.226,.081)*smoothstep(.5,.741,day.r);
   rgb=mix(rgb,deep,cityLights);
 }
 float haze=(1.-exp(-max(distanceZ-54.,0.)*mix(.00089,.00064,night)))*(1.-.79*overhead);
 // The sloping high street above the Spanish Steps recedes into snowfall.
 vec2 ridge=(loc.xz-vec2(132.,80.))/vec2(14.,31.);
 float slope=1.-smoothstep(.79,1.15,max(abs(ridge.x),abs(ridge.y)));
 haze+=slope*smoothstep(76.,116.,distanceZ)*.706*smoothstep(22.,27.,loc.y)*(1.-.76*overhead);
 if(type<1.5 && loc.y>=0. && loc.y<.48){
  vec2 topUV=loc.xz/680.+.5;
  float edge=max(abs(topUV.x-.5),abs(topUV.y-.5));
  float occlusion=mix(texture(townshade,topUV).r,1.,smoothstep(.43,.5,edge));
  rgb*=mix(vec3(1.),vec3(.95,.973,1.)*occlusion,.21+.34*overhead);
 }
 if(type>5.5&&type<6.5){
  // Split, bedded dolomite. All the washes and quartz veins are locked to
  // the rock in world space, including when the eye flies behind the peak.
  vec3 normal=normalize(cross(dFdx(loc),dFdy(loc)));
  float x=loc.x+118.,H=loc.y,D=-85.-loc.z;
  vec2 q=vec2(x-.067*D+.161*H,H);
  float cleft=noise(q*vec2(.44,.057))*.56+noise(q*vec2(1.65,.131))*.28+noise(q*vec2(3.35,.56))*.16;
  float block=noise(vec2(.037*x-.011*H,.115*H-.024*D));
  float shear=noise(vec2(x*.19-D*.04,H*.06))*.79+noise(vec2(x*.77,H*.41))*.21;
  float fault=floor(2.15*noise(q*vec2(.122,.022)))*.71;
  float level=H*1.12+x*.253-D*.053+block*1.981+.216*sin(.94*x+.59*H)+1.021*cleft+shear*1.58+fault;
  float furrow=noise(vec2(q.x*.052,level*1.134))*.56+noise(vec2(q.x*.171,level*3.65))*.24+.2*block;
  float crack=1.-smoothstep(.045,.076,abs(.288-cleft));
  float facet=clamp(dot(normal,normalize(vec3(-.92,.6,.6))),-.86,1.);
  float joint=.196*(block-.5)+.363*(cleft-.5)+.138*(furrow-.5)-.144*crack+.068*facet+.122*(shear-.5);
  float cliff=smoothstep(22.,49.,H)*smoothstep(6.,33.,D);
  vec3 mica=mix(vec3(1.012,.99,.954),vec3(1.107,.993,.92),smoothstep(.18,.64,block));
  float slope=smoothstep(.12,.93,abs(normal.y));
  float exposed=1.-smoothstep(.714,.936,rgb.g);
  vec3 dolomite=mix(rgb*.87+vec3(.011,.022,.041),rgb*.941*mica,.56);
  dolomite+=vec3(joint)*(.561+.51*exposed);
  float frost=smoothstep(.503,.62,furrow*.19+.278*cleft+.322*slope+.256*shear);
  dolomite=mix(dolomite,vec3(.941,.933,.904),frost*clamp(.691*exposed+.28*slope,0.,.716));
  vec2 bedding=vec2(x*.561+D*.079,level-.161*H-.623*x+1.31*block+.377*shear);
  float grit=noise(bedding*vec2(.77,1.086))*.534+noise(bedding*vec2(1.16,2.55))*.353+noise(bedding*3.5)*.113;
  float icefall=smoothstep(.576,.664,grit+.125*furrow);
  dolomite=mix(dolomite,vec3(.974,.964,.932),.347*exposed*icefall);
  dolomite+=(.072*(grit-.47)-.061*(1.-smoothstep(.317,.514,grit)))*exposed;
  rgb=mix(rgb,dolomite,.954*cliff);
  vec2 cloudbank=vec2(x+D*.121,H+.024*D);
  float mist=noise(cloudbank*vec2(.069,.15))*.77+noise(cloudbank*vec2(.22,.33))*.23;
  float belt=1.-smoothstep(37.,69.,H);
  haze=mix(.069+.623*smoothstep(205.,307.,distanceZ),.113,overhead);
  haze+=cliff*(.159+.389*mist)*smoothstep(95.,173.,D);
  haze+=belt*(.11+.23*mist)*smoothstep(70.,144.,D);
  haze+=smoothstep(77.,93.,H)*(.139+.301*mist);
  haze+=(1.-smoothstep(-11.,14.,x))*smoothstep(105.,155.,D)*.292;
  // Green and blue-grey reflected in the snow underneath a stand of trees.
  float pines=smoothstep(45.,69.,D)*(1.-smoothstep(34.,58.,H));
  rgb=mix(rgb,vec3(.656,.685,.666),(.244-.083*mist)*pines);
 }
 if(overhead>0.){
  haze+=smoothstep(248.,508.,length(loc.xz))*.88*overhead;
  haze+=smoothstep(131.,478.,distanceZ)*.112*overhead;
  if(type==6.)haze+=overhead*smoothstep(110.,268.,distanceZ)*.182;
 }
 vec3 fogNight=mix(vec3(.641,.659,.695),vec3(.182,.274,.403),overhead);
 rgb=mix(rgb,mix(vec3(.94,.923,.866),fogNight,night),min(haze,type>5.5?.98:mix(.66,.96,overhead)));
 // Distant ridges and crowns dissolve into the same wash as the sky.
 float cover=type>4.5?col.a*inkAlpha:1.;
 if(type!=5.){
   float wash=type>5.5&&type<6.5?smoothstep(213.,289.,distanceZ):smoothstep(176.,281.,distanceZ);
   cover*=1.-(1.-overhead)*wash*.976;
   cover*=1.-overhead*smoothstep(410.,571.,length(loc.xz));
 }
 if(type>6.5&&type<7.5){
   float D=-85.-loc.z,h=loc.y;
   float mountain=smoothstep(44.,76.,D)*smoothstep(10.,35.,-loc.x);
   vec2 q=vec2(loc.x,h-.056*loc.x+.083*D);
   float mist=noise(q*vec2(.073,.17))*.64+noise(q*vec2(.17,.64))*.36;
   float level=.75+.13*sin(.41*q.y);
   float veil=(.024+.187*smoothstep(80.,185.,distanceZ)+mountain*(.103*level+mist*.12+.082*smoothstep(61.,122.,D)+.34*smoothstep(.54,.78,mist)))*(1.-.85*overhead);
   rgb=mix(rgb*vec3(.861,.898,.896),vec3(.849,.842,.828),min(.839,veil));
   rgb+=vec3(.028,.025,.002)*(mist-.5);
 }
 // A true section through all the masonry, rendered from the same lens.
 if(cutFloor<80.){
   vec3 n=normalize(cross(dFdx(loc),dFdy(loc)));
   float facing=clamp(dot(n,normalize(vec3(-.58,.73,.38))),-.6,1.);
   float chalk=.642+.246*facing+.239*(dot(rgb,vec3(.235,.64,.125))-.5);
   rgb=mix(vec3(.203,.242,.288),vec3(1.04,1.013,.948),clamp(1.318*chalk-.272,.11,1.));
 }
 // Store premultiplied coverage, including distant opaque surfaces.
 // Mode 5 is premultiplied by the hardware blend equation.
 paint=vec4(type==5.?rgb:rgb*cover,cover);
}`);
const screenVS=`
out vec2 uv;
void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0,1);}
`;
const paper=shader(screenVS,`
in vec2 uv;
out vec4 color;
uniform sampler2D imageTex, skyTex;
uniform highp sampler2D depthPage;
uniform vec2 px;
uniform vec3 eye,look;
uniform float night,fade,aerial;
uniform sampler2D sectionPage;
uniform highp sampler2D sectionZ;
uniform vec3 study;
uniform vec3 cameraX,cameraY;
float grain(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float tooth(vec2 v){
 vec2 q=floor(v),t=fract(v);t=t*t*(3.-2.*t);
 return mix(mix(grain(q),grain(q+vec2(1,0)),t.x),mix(grain(q+vec2(0,1)),grain(q+1.),t.x),t.y)-.5;
}
vec3 readInk(vec2 v,vec3 sky){ vec4 c=texture(imageTex,v);return sky*(1.-c.a)+c.rgb;}
float intensity(vec3 v){return dot(v,vec3(.257,.639,.104));}
float inv(vec2 v){return 1.00016-texture(depthPage,v).r;}
void main(){
 vec2 page=gl_FragCoord.xy*min(1.,px.y*2370.);
 float g=grain(gl_FragCoord.xy)-.5;
 float fibre=tooth(page*vec2(.286,.72)),fuzz=tooth(page*vec2(.47,.111));
 vec2 m=vec2(fibre,fuzz)+.61*vec2(tooth(page*.119),tooth(-page*.101));
 float size=clamp(.00034/px.y,.74,1.58);
 vec2 v=uv+px*size*(.54*m+.24*vec2(g,grain(gl_FragCoord.yx)-.5));
 float region=1.-smoothstep(24.,99.,distance(eye.xz,vec2(-118.,-23.)));
 float south=1.-smoothstep(21.,81.,distance(eye.xz,vec2(139.,203.)));
 float blue=1.-smoothstep(4.,98.,distance(eye.xz,vec2(0.,184.)));
 float y=1.-uv.y;
 vec3 cloud=texture(skyTex,vec2(uv.x,y)).rgb;
 float hazy=clamp(.077*region+.056*south+.026*blue,0.,.084);
 vec3 skyDay=mix(vec3(.758,.749,.732)+hazy*vec3(1.08,1.,.74),vec3(.925,.904,.853),smoothstep(-.083,.53,y-.19*look.y));
 vec3 twilight=mix(vec3(.318,.416,.504),vec3(.678,.648,.65),smoothstep(-.039,.531,y-.143*look.y));
 twilight=mix(twilight,mix(vec3(.084,.164,.277),vec3(.231,.329,.472),smoothstep(-.073,.523,y-.133*look.y)),smoothstep(23.,80.,eye.y));
 vec3 sky=mix(skyDay,twilight,night)+(cloud-vec3(.89,.874,.84))*mix(.293,.302,night);
 vec4 original=texture(imageTex,v);
 vec3 base=sky*(1.-original.a)+original.rgb;
 vec2 stepUV=px*size;
 vec2 A=vec2(stepUV.x,0),B=vec2(0,stepUV.y);
 vec3 left=readInk(v-A,sky),right=readInk(v+A,sky);
 vec3 top=readInk(v+B,sky),bot=readInk(v-B,sky);
 vec3 mean=(left+right+top+bot)*.25;
 float detail=intensity(base-mean);
 float edge=length(right-left)+length(top-bot);
 // Reciprocal eye depth varies linearly on each planar face. Its second
 // difference separates true creases from foreshortening on roofs and roads.
 float z=inv(uv),R=1./max(z,.000206);
 vec2 ray=px*max(1.,floor(size+.55));
 float l=inv(uv-vec2(ray.x,0)),r=inv(uv+vec2(ray.x,0));
 float t=inv(uv+vec2(0,ray.y)),b=inv(uv-vec2(0,ray.y));
 float breaks=(abs(l+r-2.*z)+abs(t+b-2.*z))*R;
 float radius=.150024*(1.+31.*aerial)*R;
 float pen=smoothstep(.00135,.020,breaks);
 float silhouette=(1.-smoothstep(108.,268.,radius))*original.a;
 // Dark pigment pools inside contours. The paper stays visible between strokes.
 float rim=smoothstep(-.003,.029,(z-min(min(l,r),min(t,b)))*R);
 float strength=(.73+.43*fibre+.22*fuzz)*smoothstep(.44,1.57,size+.43);
 float flow=clamp(pen*silhouette*(.15+.33*rim)*strength,0.,.63);
 float dye=mix(.78,1.05,smoothstep(.21,.83,intensity(base)));
 // Aerial rooflines are often narrower than a pixel. Use the existing
 // four taps to soften subpixel contrast instead of sharpening it.
 vec3 c=base+(base-mean)*mix(.271,-.32,aerial);
 float contour=min(.093,edge*.108)*(.84+.145*fibre);
 c-=vec3(.968,1.02,1.015)*(contour+.132*max(0.,-detail));
 c=mix(c,vec3(.16,.096,.07),flow*dye*(1.-.43*aerial));
 float wall=original.a*smoothstep(.12,.38,intensity(c))*(1.-smoothstep(.7,.96,intensity(c)));
 float brush=tooth(page*vec2(.069,.112))+.65*tooth(page*.033);
 float hatch=tooth(vec2((page.x+.59*page.y)*.518,page.y*.056));
 c+=(.042*brush+.058*hatch+.039*fuzz)*wall;
 c=(c-.49)*1.027+.525;
 c=mix(c,vec3(intensity(c)),.039-.025*night);
 c+=vec3(.009,.002,-.008)*(1.-night)*wall;
 c+=(.022*g+.021*fibre+.021*fuzz+.009*tooth(page*.86))*(.42+.58*original.a);
 if(study.z<1.){
   // Locate the masonry in world space. Pigment is absorbed by plaster and
   // stone in one advancing wash, independent of the motion of the eye.
   vec3 W=eye+radius*(look+cameraX*(uv.x-.5)+cameraY*(uv.y-.5));
   vec3 P=W-vec3(132.,0.,127.);
   vec2 q=vec2(P.x+.63*P.z,P.y-.47*P.z);
   float line=tooth(q*.381)*.091+tooth(q*2.17)*.039+tooth(q*13.6)*.011;
   float k=clamp(.339+.0191*P.x+.0089*P.y+.0035*P.z+line,.084,.908);
   k=mix(.79+.146*uv.x,k,original.a);
   float colorEdge=study.z-k;
   float stain=smoothstep(-.073,.084,colorEdge);
   float wet=1.-smoothstep(.0,.065,abs(colorEdge));
   vec3 ivory=vec3(.981,.948,.875)+.026*fibre+.023*fuzz+.025*g+.023*brush;
   vec3 blueBlack=vec3(.137,.182,.203);
   // Visible outlines from eye depth, pencil creases and dry crosshatching.
   float graphite=.693*pen*silhouette+.283*smoothstep(.067,.53,edge)*original.a;
   float hatching=sin((page.x+.623*page.y)*1.487+.591*brush+.833*fuzz);
   graphite+=(.057+.164*smoothstep(-.21,.73,hatching))*smoothstep(.18,.72,1.-intensity(base))*original.a;
   vec3 draft=mix(ivory,blueBlack,clamp(graphite*(.938+.326*fibre+.19*g),0.,.957));
   // Ground plan in metres. Projection of the major grid and construction
   // axes follows the lens when it cranes down the steps.
   vec3 rayV=look+cameraX*(uv.x-.5)+cameraY*(uv.y-.5);
   vec2 gp=eye.xz-rayV.xz*eye.y/min(-.095,rayV.y)-vec2(132.,142.);
   vec2 fw=max(fwidth(gp),vec2(.003));
   vec2 grid=abs(fract(gp*.25+.5)-.5)*4./fw;
   vec2 axis=abs(gp)/fw;
   float rule=1.-smoothstep(.09,1.04,min(grid.x,grid.y));
   float red=1.-smoothstep(.43,1.76,min(axis.x,axis.y));
   float scale=1.-smoothstep(.18,1.,max(fw.x,fw.y));
   draft=mix(draft,vec3(.322,.449,.525),.193*rule*scale*(.87+.23*g));
   draft=mix(draft,vec3(.681,.219,.118),.492*red*scale);
   vec4 solid=texture(sectionPage,v);
   float sz=1.00016-texture(sectionZ,uv).r;
   vec2 du=vec2(ray.x,0.),dv=vec2(0.,ray.y);
   float depthDiff=abs(2.*sz-2.00032+texture(sectionZ,uv+du).r+texture(sectionZ,uv-du).r)
                  +abs(2.*sz-2.00032+texture(sectionZ,uv+dv).r+texture(sectionZ,uv-dv).r);
   float score=smoothstep(.00168,.0214,depthDiff/sz);
   float cut=1.-smoothstep(.0013,.017,abs(z-sz)/z);
   vec3 clay=mix(solid.rgb/max(.01,solid.a),blueBlack,score*(.391+.19*fibre));
   vec3 model=mix(draft,clay,solid.a*(.159+.841*cut));
   float rimLight=score*solid.a*(1.-cut)*mix(1.,.12,smoothstep(.01,.63,abs(z-sz)/z));
   model=mix(model,vec3(.737,.316,.138),.65*rimLight);
   vec3 strata=mix(ivory,vec3(.228,.263,.292),clamp(.693*(1.-intensity(c))+.225*pen*silhouette,.0,.93));
   strata=mix(ivory,strata,original.a);
   vec3 studyInk=mix(strata,model,study.y);
   studyInk+=.018*brush+.022*fibre;
   c=mix(studyInk,c,stain)-vec3(.052,.063,.077)*wet;
 }
 c*=1.-.069*dot(uv-.5,uv-.5);
 color=vec4(c*fade,1.);
}`);
// Snow travels in world space. Wrap an outer volume beyond its visibility
// radius so the same crystals pass a moving camera, with geometry occlusion.
const flakes=shader(`
uniform float time,night,h,res;
uniform vec3 eye, rightV, upV, forwardV;
uniform vec4 lens;
out float opacity,aspect,twist,layer;
float hash(float x){vec3 v=fract((x+13.891)*vec3(.1031,.11369,.13787));v+=dot(v,v.yzx+19.19);return fract((v.x+v.y)*v.z);}
void main(){
 float i=float(gl_VertexID+1);
 float q=hash(i+.471),speed=.43+1.06*hash(i+.292);
 float a=hash(i+.711)*27.3+time*(.67+q*.917);
 vec3 wind=vec3(.183*time+.189*sin(a)+.164*cos(1.075*time+q*33.),-speed*time,.173*cos(a*.79)+time*.151);
 vec3 period=vec3(106.,95.,106.);
 vec3 p=period*(fract(vec3(hash(i+7.1),hash(i+16.37),hash(i+4.897))+(wind-eye)/period)-.5);
 float z=dot(p,forwardV);
 gl_Position=vec4(dot(p,rightV)*lens.x+lens.w*z,dot(p,upV)*lens.y+lens.z*z,z*1.00032-.300048,z);
 float edge=1.-smoothstep(.37,.495,max(max(abs(p.x)/106.,abs(p.y)/95.),abs(p.z)/106.));
 float w=clamp((.015+.081*q*q)*.5*lens.y/max(2.1,z),.00108,.0085);
 gl_PointSize=clamp(w*res*(1.24+.39*night),1.,40.);
 opacity=edge*(.46+.51*hash(i+18.163))*h*(.89+.075*night)*smoothstep(.1,2.8,z);
 aspect=1.02+.66*hash(i+.578);twist=.24+.35*sin(a);layer=z;
 if(p.y+eye.y<.12)opacity=0.;
 vec3 world=p+eye;
 vec2 g=abs(world.xz-vec2(54.88,-96.));
 if(g.x<13.69&&g.y<38.739){
    float lid=(g.y<8.72&&g.x<8.72)?24.71+6.3*sqrt(max(0.,1.-dot(g,g)/76.)):
      g.y<8.72?24.71:18.29+6.05*sqrt(max(0.,1.-g.x*g.x/39.44));
    if(world.y<lid)opacity=0.;
 }
 if(world.y<6.24&&((abs(world.x)>14.41&&abs(world.x)<17.42&&world.z> -54.58&&world.z<.82)||
   (abs(world.x-106.)>17.75&&abs(world.x-106.)<20.66&&world.z> -68.1&&world.z<10.04)))opacity=0.;
}`,`
in float opacity,aspect,twist,layer;
uniform float aerial;
uniform highp sampler2D depthPage;
uniform vec2 px;
out vec4 color;
void main(){
 float z=texture(depthPage,gl_FragCoord.xy*px).r;
 if(.150024*(1.+31.*aerial)<(1.00016-z)*layer)discard;
 vec2 p=gl_PointCoord-.5;
 float a=length(vec2(p.x-twist*p.y,p.y/aspect)*2.*aspect);
 color=vec4(1.,.994,.956,opacity*(1.-smoothstep(.12,1.,a)));
}
`);
const mats={}, tintCache={}, footprints=[], streetLights=[];
function spillAt(x,z,radius,gain){
 let p=[x,0,z];
 if(plotTransform)p=plotTransform(p);
 streetLights.push([origin[0]+p[0],origin[2]+p[2],radius,gain])
}
function footprint(x,z,w,d,h,kind='building',base=0){
 footprints.push([origin[0]+x,origin[2]+z,w,d,h,kind,base])
}
function bakePlan(){
 // R stores the footprint shadows, G the sum of gaslight pools, B the
 // diffused light below painted shopfronts and apartment windows.
 texture('townshade',2048,2048,(c,w)=>{
  c.fillStyle='#f00';c.fillRect(0,0,w,w);c.translate(w/2,w/2);c.scale(w/680,w/680);
  for(const [x,z,a,d,h] of footprints){
    c.fillStyle='#2d000018';
    for(let j=1;j<=5;j++){
     const q=j*.067;
     c.fillRect(x-a/2+q*h,z-d/2+q*h*.73,a,d)
    }
    c.fillStyle='#3800001c';c.fillRect(x-a/2-.81,z-d/2-.81,a+1.62,d+1.62)
  }
  c.globalCompositeOperation='lighter';
  const light=(x,z,r,g,src='0,255,0,')=>{
    const rad=c.createRadialGradient(x,z,0,x,z,r);
    for(const [d,w] of [[0,1],[.119,.72],[.346,.331],[.682,.087],[1,0]])
      rad.addColorStop(d,'rgba('+src+Math.min(1,w*g)+')');
    c.fillStyle=rad;c.fillRect(x-r,z-r,2*r,2*r)
  };
  const rng=randomStream(544281);
  for(const [x,z,w,d,h,kind,b] of footprints){
    if(kind==='tree'||kind==='portico'||b>2.1)continue;
    const n=Math.max(2,Math.round(w/4.261)),m=Math.max(2,Math.round(d/5.537));
    for(const k of [-1,1]){
      for(let i=0;i<n;i++){
        if(rng()<.278)continue;
        light(x+w*((i+.5)/n-.5),z+k*(d*.5+.64),6.64,.31+rng()*.763,'0,0,255,')
      }
      for(let j=0;j<m;j++){
        if(rng()<.469)continue;
        light(x+k*(w*.5+.583),z+d*((j+.5)/m-.5),6.79,.241+rng()*.497,'0,0,255,')
      }
    }
  }
  for(const L of streetLights)light(...L);
  for(const s of [-1,1]){
    for(let j=0;j<4;j++)light(s*(3.7+j*7.814),-73.31,10.47,.816);
    for(let j=0;j<6;j++)light(s*31.457,-77.5-9.57*j,8.234,.913);
    for(let j=0;j<7;j++)light(106+s*9.731,-59+j*10.42,7.186,.931)
  }
  for(const [x,z] of [[0,1.5],[106,-13.09],[106,-42],[54.88,-96],[-118,-84],[-110,48],[132,150]])light(x,z,12.83,1.278)
 })
}
function tint(c){
 if(typeof c==='number')return [c,c,c];
 if(c instanceof Array)return c;
 if(!tintCache[c]){const n=parseInt(c.replace('#',''),16);tintCache[c]=[(n>>16)/255,((n>>8)&255)/255,(n&255)/255]}
 return tintCache[c]
}
const aniso=gl.getExtension('EXT_texture_filter_anisotropic');
function texture(id,w,h,fn,repeat=false){
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');
 fn(c,w,h);
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,repeat?gl.REPEAT:gl.CLAMP_TO_EDGE);
 if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
 gl.generateMipmap(gl.TEXTURE_2D);cv.width=1;cv.height=1;mats[id]=t;
}
function target(w,h){
 const fb=gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
 const z=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,z);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,w,h,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
 for(const a of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,gl.NEAREST);
 for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,gl.CLAMP_TO_EDGE);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,z,0);
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer');
 return {fb,t,z,w,h}
}
let finalBuffer,waterBuffer,modelBuffer;
function resize(w,h){
 if(finalBuffer&&surface.width===w&&surface.height===h)return;
 for(const a of [finalBuffer,waterBuffer,modelBuffer])if(a){gl.deleteTexture(a.t);gl.deleteFramebuffer(a.fb);gl.deleteTexture(a.z)}
 modelBuffer=null;
 surface.width=w;surface.height=h;
 finalBuffer=target(w,h);waterBuffer=target(Math.ceil(w/2),Math.ceil(h/2));
}
const bindTex=(p,name,slot,t)=>{gl.activeTexture(gl.TEXTURE0+slot);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(uni(p,name),slot)};
let origin=[0,0,0], zone, meshes=[], motions=[], currentCamera;
function district(x,z,r=65){origin=[x,0,z];zone={x,z,r,groups:new Map()};meshes.push(zone)}
function batch(tex,mode){
 const key=tex+'_'+mode;
 if(!zone.groups.has(key))zone.groups.set(key,{tex,mode,verts:[],count:0,vbo:null,parts:[],bounds:[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity]});
 return zone.groups.get(key)
}
let plotTransform=null;
function quad(a,b,c,d,tex='solid',color=1,mode=0,uv=[0,0,1,1]){
 const mesh=batch(tex,mode),v=mesh.verts,[u,t,r,s]=uv,[cr,cg,cb]=tint(color),[x,y,z]=origin;
 if(v.length>=196560&&zone!==live){mesh.parts.push(new Float32Array(v));v.length=0}
 function vertex(p,xx,yy){if(plotTransform)p=plotTransform(p);v.push(p[0]+x,p[1]+y,p[2]+z,xx,yy,cr,cg,cb,mode)}
 vertex(a,u,t); vertex(b,r,t); vertex(c,r,s);
 if(d){vertex(c,r,s);vertex(d,u,s);vertex(a,u,t)}
}
function face(x,y,z,w,h,tex,color=1,mode=0,rot=0,uv){
 const dx=Math.cos(rot)*w/2,dz=-Math.sin(rot)*w/2;
 quad([x-dx,y+h,z-dz],[x+dx,y+h,z+dz],[x+dx,y,z+dz],[x-dx,y,z-dz],tex,color,mode,uv)
}
function floorAt(x,y,z,w,d,tex='solid',color=1,mode=0,uv){
 quad([x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2],tex,color,mode,uv)
}
function box(x,y,z,w,h,d,col,top=col,side=.84){
 const c=tint(col);face(x,y,z+d/2,w,h,'solid',col);face(x,y,z-d/2,w,h,'solid',col);
 for(const s of [-1,1])face(x+s*w/2,y,z,d,h,'solid',c.map(v=>v*(side+.03*s)),0,Math.PI/2);
 floorAt(x,y+h,z,w,d,'solid',top);
 if(y>.15)floorAt(x,y,z,w,d,'solid',c.map(v=>v*.72))
}
function beam(ax,ay,az,bx,by,bz,r,col,n=5){
 const u=bx-ax,v=by-ay,w=bz-az,len=Math.hypot(u,v,w),d=Math.hypot(u,w);
 if(len===0)return;
 const ex=d?w/d:1,ez=d?-u/d:0;
 function ring(i){const a=i*TAU/n,s=Math.sin(a)*r,c=Math.cos(a)*r;
 return [c*ex+s*v*ez/len,s*(w*ex-u*ez)/len,c*ez-s*v*ex/len]}
 let p=ring(0);
 for(let i=1;i<=n;i++){const q=ring(i),pt=(a,b,c,t)=>[a+t[0],b+t[1],c+t[2]];
 quad(pt(ax,ay,az,p),pt(ax,ay,az,q),pt(bx,by,bz,q),pt(bx,by,bz,p),'solid',tint(col).map(k=>k*(.87+.17*Math.sin(i*TAU/n))));p=q}
}
function drum(x,y,z,r,h,rt,col,n=12,tex='solid'){
 const p=(i,r,y)=>[x+Math.sin(i*TAU/n)*r,y,z+Math.cos(i*TAU/n)*r];
 for(let i=0;i<n;i++){
 const c=tint(col).map(k=>k*(.88+.16*Math.cos((i+2)*TAU/n)));
 quad(p(i,rt,y+h),p(i+1,rt,y+h),p(i+1,r,y),p(i,r,y),tex,c);
 if(rt)quad(p(i,rt,y+h),p(i+1,rt,y+h),[x,y+h,z],null,'solid',col)}
}
function shadow(x,y,z,w,d,opacity=1){floorAt(x,y+.021,z,w,d,'shade',opacity,5)}
function animate(fn){motions.push({x:origin[0],z:origin[2],fn})}
function upload(group,changing=false){
 for(const m of group.groups.values()){
  if(!m.vbo)m.vbo=gl.createBuffer();
  m.count=m.parts.reduce((n,p)=>n+p.length,m.verts.length)/9;
  if(!m.count)continue;
  gl.bindBuffer(gl.ARRAY_BUFFER,m.vbo);
  if(changing)gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(m.verts),gl.DYNAMIC_DRAW);
  else{
   m.parts.push(new Float32Array(m.verts));
   gl.bufferData(gl.ARRAY_BUFFER,m.count*36,gl.STATIC_DRAW);
   let cursor=0;
   const b=m.bounds;
   for(let part of m.parts){
    gl.bufferSubData(gl.ARRAY_BUFFER,cursor,part);cursor+=part.byteLength;
    for(let i=0;i<part.length;i+=9)for(let k=0;k<3;k++){b[k]=Math.min(b[k],part[i+k]);b[k+3]=Math.max(b[k+3],part[i+k])}
   }
   m.parts.length=0;
   m.cx=(b[0]+b[3])*.5;m.cy=(b[1]+b[4])*.5;m.cz=(b[2]+b[5])*.5;
   m.rx=(b[3]-b[0])*.5;m.ry=(b[4]-b[1])*.5;m.rz=(b[5]-b[2])*.5
  }
  m.verts.length=0;
 }
}
const live={x:0,z:0,r:2000,groups:new Map()};
// Orthographic winter light. Keep depth in world space while the lens moves.
function bakeSun(){
 const shadowPass=shader(`
 layout(location=0) in vec3 p;
 layout(location=1) in vec2 st;
 out vec2 uv;
 void main(){uv=st; gl_Position=vec4((p.xz+p.y*vec2(.59,.36))/256.,-p.y/160.,1.);}
 `,`
 in vec2 uv;
 uniform sampler2D atlas;
 void main(){if(texture(atlas,uv).a<.4)discard;}
 `);
 const fb=gl.createFramebuffer(),t=gl.createTexture(),size=Math.min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE));
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.bindTexture(gl.TEXTURE_2D,t);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,size,size,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
 for(let key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR);
 for(let key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);
 gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Shadow buffer');
 gl.useProgram(shadowPass);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);
 gl.viewport(0,0,size,size);gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);
 for(const q of meshes)for(const m of q.groups.values()){
  if(!m.count||![0,4].includes(m.mode)||m.bounds[4]<.15)continue;
  bindTex(shadowPass,'atlas',0,mats[m.tex]);gl.bindBuffer(gl.ARRAY_BUFFER,m.vbo);
  gl.vertexAttribPointer(0,3,gl.FLOAT,false,36,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,36,12);
  gl.drawArrays(gl.TRIANGLES,0,m.count)
 }
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fb);gl.deleteProgram(shadowPass);mats.sun=t
}
let insideLens;
function isVisible(x,y,z,r){
 return insideLens(origin[0]+x,origin[1]+y,origin[2]+z,r,r,r)
}
function render(camera,time,night,fade=1){
 const {x,y,z,yaw=0,pitch=0,fov,horizon=.5,shift=0}=camera;
 currentCamera=camera;
 const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
 const right=[cy,0,sy],up=[-sy*sp,cp,cy*sp],forward=[sy*cp,sp,-cy*cp];
 const zoom=1/Math.tan(fov*Math.PI/360),aspect=surface.width/surface.height;
 function visible(q){
  const dx=q.x-x,dz=q.z-z,dist=dx*sy-dz*cy;
  return (dist+q.r>0||Math.abs(pitch)>.5)&&Math.abs(dx*cy+dz*sy)<q.r*1.6+(Math.max(0,dist)+y)*aspect*(1+Math.abs(shift))/zoom
 }
 const planes=[[...forward]];
 for(const s of [-1,1]){
  planes.push(forward.map((v,i)=>v*aspect*(1+s*shift)/zoom+s*right[i]));
  planes.push(forward.map((v,i)=>v*(1+s*(2*horizon-1))/zoom+s*up[i]))
 }
 insideLens=(a,b,c,w,h,d)=>{
  const A=a-x,B=b-y,C=c-z;
  for(const [u,v,t] of planes)if(u*A+v*B+t*C+Math.abs(u)*w+Math.abs(v)*h+Math.abs(t)*d<-.12)return false;
  return true
 };
 const nearby=meshes.slice();
 zone=live;
 for(const m of motions)if(visible({...m,r:104})){origin=[m.x,0,m.z];m.fn(time,camera)}
 upload(live,true);
 nearby.push(live);
 gl.useProgram(ink);bindTex(ink,'occluders',3,mats.sun);bindTex(ink,'townshade',2,mats.townshade);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 gl.uniform3f(uni(ink,'eye'),x,y,z);
 gl.uniform1f(uni(ink,'cutFloor'),1000);
 for(const [n,u] of [['rightV',right],['upV',up],['forwardV',forward]])gl.uniform3fv(uni(ink,n),u);
 gl.uniform4f(uni(ink,'lens'),zoom/aspect,zoom,horizon*2-1,shift);
 gl.uniform1f(uni(ink,'night'),night);gl.uniform1f(uni(ink,'time'),time);
 gl.uniform2f(uni(ink,'pixel'),1/surface.width,1/surface.height);
 gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.enableVertexAttribArray(2);
 const listed=(m,mirror)=>m.cx===undefined||insideLens(m.cx,mirror?-1.8-m.cy:m.cy,m.cz,m.rx,m.ry,m.rz);
 const water=nearby.some(q=>{const m=q.groups.get('solid_2');return m&&listed(m,false)});
 function paint(dst,reflect){
  gl.bindFramebuffer(gl.FRAMEBUFFER,dst.fb);gl.viewport(0,0,dst.w,dst.h);
  gl.depthMask(true);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform1f(uni(ink,'mirror'),reflect?1:0);
  bindTex(ink,'reflection',1,reflect?mats.solid:waterBuffer.t);
  for(const alpha of [false,true]){
   if(alpha){gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)}
   else gl.disable(gl.BLEND);
   gl.activeTexture(gl.TEXTURE0);
   for(const q of nearby)for(const m of q.groups.values()){
    if(!m.count||(m.mode===5)!==alpha||!listed(m,reflect)||(reflect&&[1,2,5].includes(m.mode)))continue;
    if(!mats[m.tex])throw Error('未知材质 '+m.tex);
    gl.bindTexture(gl.TEXTURE_2D,mats[m.tex]);gl.bindBuffer(gl.ARRAY_BUFFER,m.vbo);
    gl.vertexAttribPointer(0,3,gl.FLOAT,false,36,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,36,12);gl.vertexAttribPointer(2,4,gl.FLOAT,false,36,20);
    gl.drawArrays(gl.TRIANGLES,0,m.count)
   }
  }
 }
 if(water){
   const states=[0,1].flatMap(j=>{
     const {x,z,yaw,side,k}=barca(time,j)
     return [x,z,yaw,side*k]
   })
   gl.uniform4fv(uni(ink,'barche[0]'),states)
   paint(waterBuffer,true)
 }
 if(camera.pencil>0){
   if(!modelBuffer){ gl.activeTexture(gl.TEXTURE6);modelBuffer=target(surface.width,surface.height);gl.bindTexture(gl.TEXTURE_2D,null) }
   gl.uniform1f(uni(ink,'cutFloor'),camera.structure);
   paint(modelBuffer,false);
   gl.uniform1f(uni(ink,'cutFloor'),1000)
 }
 paint(finalBuffer,false);
 gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.useProgram(paper);
 bindTex(paper,'imageTex',0,finalBuffer.t);bindTex(paper,'skyTex',1,mats.sky);
 bindTex(paper,'depthPage',2,finalBuffer.z);
 const studyTarget=camera.pencil>0?modelBuffer:finalBuffer;
 bindTex(paper,'sectionPage',3,studyTarget.t);bindTex(paper,'sectionZ',4,studyTarget.z);
 gl.uniform3f(uni(paper,'study'),camera.structure??1000,camera.pencil??0,camera.wash??1);
 gl.uniform3fv(uni(paper,'cameraX'),right.map(a=>a*2*aspect/zoom));
 gl.uniform3fv(uni(paper,'cameraY'),up.map(a=>a*2/zoom));
 gl.uniform3f(uni(paper,'eye'),x,y,z);
 gl.uniform3f(uni(paper,'look'),...forward);
 gl.uniform2f(uni(paper,'px'),1/surface.width,1/surface.height);
 gl.uniform1f(uni(paper,'night'),night);gl.uniform1f(uni(paper,'fade'),fade);
 gl.drawArrays(gl.TRIANGLES,0,3);
 if(fade>0){
  gl.useProgram(flakes);gl.uniform1f(uni(flakes,'night'),night);gl.uniform1f(uni(flakes,'time'),time);
  gl.uniform1f(uni(flakes,'h'),fade*(camera.wash??1));gl.uniform1f(uni(flakes,'res'),surface.height);
  gl.uniform3f(uni(flakes,'eye'),x,y,z);
  for(const [n,u] of [['rightV',right],['upV',up],['forwardV',forward]])gl.uniform3fv(uni(flakes,n),u);
  gl.uniform4f(uni(flakes,'lens'),zoom/aspect,zoom,horizon*2-1,shift);
  gl.uniform2f(uni(flakes,'px'),1/surface.width,1/surface.height);
  bindTex(flakes,'depthPage',2,finalBuffer.z);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.drawArrays(gl.POINTS,0,Math.round(80400+night*56300));gl.disable(gl.BLEND)
 }
}
