// Gradient Object Lab · 프린터 · 모양 36390 · 색 36429 (사용자가 준 임베드 코드, 프린터 템플릿만 남기고 복원)
import * as T from '../vendor/three.module.min.js';
const makeEngine=function makeEngine(T){
const RBox=(w,h,d,seg,r)=>{r=Math.max(1e-3,Math.min(r,w/2-1e-3,h/2-1e-3,d/2-1e-3));const m=6,sg=m*2+2,a=m/sg,g=new T.BoxGeometry(w,h,d,sg,sg,sg),p=g.attributes.position;
  const rm=(x,W)=>{const u=(x+W/2)/W;let q;if(u<a)q=u/a*r;else if(u>1-a)q=W-(1-u)/a*r;else q=r+(u-a)/(1-2*a)*(W-2*r);return q-W/2};
  const v=new T.Vector3(),c=new T.Vector3();
  for(let i=0;i<p.count;i++){v.set(rm(p.getX(i),w),rm(p.getY(i),h),rm(p.getZ(i),d));
    c.set(Math.max(r-w/2,Math.min(w/2-r,v.x)),Math.max(r-h/2,Math.min(h/2-r,v.y)),Math.max(r-d/2,Math.min(d/2-r,v.z)));
    v.sub(c);const L=v.length();if(L>1e-9)v.multiplyScalar(r/L);v.add(c);p.setXYZ(i,v.x,v.y,v.z)}
  return g};
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const lerp=(a,b,t)=>a+(b-a)*t;
const rgb=h=>[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];
const hexv=h=>{const c=rgb(h);return new T.Vector3(c[0]/255,c[1]/255,c[2]/255)};
const lum=h=>{const c=rgb(h);return(.299*c[0]+.587*c[1]+.114*c[2])/255};
const sat=h=>{const c=rgb(h).map(v=>v/255),mx=Math.max(...c),mn=Math.min(...c);return mx?(mx-mn)/mx:0};

/* ---------- shader ---------- */
const VS=`varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FS=`precision highp float;varying vec3 vP;
uniform vec3 uC[8];uniform float uB[8];uniform int uN;uniform int uField;uniform vec2 uRange;
uniform float uSoft,uWarp,uGrain,uSeed,uRep,uWF,uAlpha;uniform vec3 uCenter;
float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fld(vec3 p){
 if(uField==1)return length(p.xy-uCenter.xy);
 if(uField==2)return p.y*uRep+atan(p.z,p.x)/6.2831853;
 if(uField==3)return length(p-uCenter);
 if(uField==4)return p.y*uRep;
 if(uField==5)return p.z;
 if(uField==6)return p.x;
 return p.y;}
void main(){
 float v=fld(vP);
 if(uField!=2&&uField!=4)v=(v-uRange.x)/(uRange.y-uRange.x);
 v+=(vn(vP*uWF+uSeed)-.5)*uWarp;
 if(uField==2||uField==4)v=fract(v);
 vec3 c=uC[0];
 for(int i=1;i<8;i++){if(i>=uN)break;c=mix(c,uC[i],smoothstep(uB[i]-uSoft,uB[i]+uSoft,v));}
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+uSeed)*43758.5453)-.5)*uGrain;
 gl_FragColor=vec4(c,uAlpha);}`;
/* ---------- builder (printer only) ---------- */
function build(cfg){
  const R=mul(cfg.seed*7+13), C=mul(cfg.cseed*11+5), pal=cfg.pal.length?cfg.pal:['FFFFFF','000000'];
  const mats=[], content=new T.Group();let mainM=null,firstF0=null;const tpl=cfg.tpl;
  const pick=()=>pal[Math.floor(C()*pal.length)];
  const sorted=[...pal].sort((a,b)=>lum(b)-lum(a)), lightest=sorted[0], darkest=sorted[sorted.length-1];
  const bandCols=(n,top)=>{const o=[];for(let i=0;i<n;i++){let h,g=0;do{h=pick();g++}while(g<20&&pal.length>1&&o.length&&h===o[o.length-1]);o.push(h)}
    if(top&&pal.length>1){o[n-1]=lightest;if(n>1&&o[n-2]===lightest)o[n-2]=pal.find(x=>x!==lightest)}return o};
  const bounds=n=>{const b=[0];for(let i=1;i<n;i++)b.push((i+(C()-.5)*.6)/n);return b};
  const mat=o=>{const cols=o.cols,n=Math.min(cols.length,8),Cv=[],B=[];
    for(let i=0;i<8;i++){Cv.push(hexv(cols[Math.min(i,n-1)]));B.push(o.b?(o.b[i]??1):(i/n))}
    const m=new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,side:o.side||T.FrontSide,uniforms:{
      uC:{value:Cv},uB:{value:B},uN:{value:n},uField:{value:o.f||0},uRange:{value:new T.Vector2(...(o.r||[0,1]))},
      uSoft:{value:0},uWarp:{value:0},uGrain:{value:0},uSeed:{value:mats.length*7.13+cfg.cseed%97},uRep:{value:o.rep||1},
      uCenter:{value:new T.Vector3(...(o.c||[0,0,0]))},uWF:{value:o.wf||1.6},uAlpha:{value:o.alpha??1}}});
    if(o.alpha!=null&&o.alpha<1){m.transparent=true;m.depthWrite=false}
    m.userData.k={soft:o.ks??1,warp:o.kw??1};
    if(o.top){m.depthTest=false;m.depthWrite=false}
    if(o.main)mainM=m;else if(!firstF0&&(o.f||0)===0&&n>=2&&!o.top)firstF0=m;
    mats.push(m);return m};
  const solid=(h,top)=>mat({cols:[h],ks:0,kw:0,top});
  const add=(g,m,ro)=>{const me=new T.Mesh(g,m);if(ro)me.renderOrder=ro;content.add(me);return me};
  const n=cfg.bands;
  let rot=[0,0,0];
    const flatRibbon=(path,rw,th)=>{const L=[],Rr=[];for(let i=0;i<path.length;i++){const p0=path[Math.max(0,i-1)],p1=path[Math.min(path.length-1,i+1)];
        let tx=p1[0]-p0[0],tz=p1[1]-p0[1];const l=Math.hypot(tx,tz)||1;tx/=l;tz/=l;const nx=-tz*rw/2,nz=tx*rw/2;
        L.push(new T.Vector2(path[i][0]+nx,-(path[i][1]+nz)));Rr.push(new T.Vector2(path[i][0]-nx,-(path[i][1]-nz)))}
      const g=new T.ExtrudeGeometry(new T.Shape([...L,...Rr.reverse()]),{depth:th,bevelEnabled:false,curveSegments:2});g.rotateX(-Math.PI/2);return g};
    const standRibbon=(path,hs)=>{const pos=[],idx=[];path.forEach((p,i)=>{pos.push(p[0],0,p[1],p[0],hs[i],p[1]);if(i){const a=(i-1)*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}});
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);return g};
  const addTag=()=>{};
  {
    const half=Math.ceil(sorted.length/2),lt=sorted.slice(0,half+1),dk=sorted.slice(Math.max(0,half-1));
    const sub=(set,k,top)=>{const o=[];for(let i=0;i<k;i++){let h,g=0;do{h=set[Math.floor(C()*set.length)];g++}while(g<20&&set.length>1&&o.length&&h===o[o.length-1]);o.push(h)}
      if(top&&set.length>1){o[k-1]=set[0];if(k>1&&o[k-2]===set[0])o[k-2]=set[1]}return o};
    const lat=(pts,top,cols)=>add(new T.LatheGeometry(pts.map(q=>new T.Vector2(q[0],q[1])),96),mat({f:0,r:[0,top],cols,b:bounds(cols.length),side:T.DoubleSide}));
    const bw=lerp(2.8,3.4,R());
    /* bed: one flat colour, no stripes */
    const HERO=cfg.recipe==='hero'||cfg.recipe==='heroOrig',HO=cfg.recipe==='heroOrig',Q=i=>sorted[Math.min(i,sorted.length-1)];
    const bedC=cfg.bgHex===lightest?(sorted[1]||lightest):lightest;
    const bed=add(RBox(bw,.14,1.6,3,.04),solid(bedC));bed.position.y=-.07;
    /* voxel cake + ribbon topping (사진관 레이어) */
    const ribbonMat=w=>mat({f:6,r:[-w/2,w/2],cols:[lightest,sorted[1]||lightest],b:[0,.5],kw:.3,side:T.DoubleSide});
    function voxel(x,z,w,withTop){
      const h=w,k=Math.max(3,n),cols=[darkest,...bandCols(k-1,false)];
      const bb=[0,lerp(.06,.11,R())];for(let i=2;i<k;i++)bb.push(bb[1]+(1-bb[1])*((i-1+(C()-.5)*.5)/(k-1)));
      const hv=HERO&&x===0&&z===0,cb=add(RBox(w,w,w,4,w*.03),mat({f:0,r:[-h/2,h/2],cols:hv?(HO?[Q(4),Q(2),Q(3),Q(1)]:[Q(1),Q(0),Q(2)]):cols,b:hv?(HO?[0,.09,.36,.64]:[0,.38,.86]):bb,ks:hv?(HO?1.7:1.9):.45,kw:hv?.4:.5}));cb.position.set(x,h/2,z);
      if(!withTop)return h;
      const ty=Math.floor(R()*3),ang=lerp(-.5,.5,R())+(R()<.5?0:Math.PI/2);let g,top=h;
      if(ty===0){const rows=2+Math.floor(R()*2),sp=w*lerp(.17,.22,R()),lx=w*lerp(.62,.8,R()),rr=sp/2,path=[];
        for(let r=0;r<rows;r++){const zz=(r-(rows-1)/2)*sp,dir=r%2?-1:1;
          for(let i=0;i<=12;i++){const t=i/12;path.push([dir*(t-.5)*lx,zz])}
          if(r<rows-1)for(let i=1;i<12;i++){const a=i/12*Math.PI;path.push([dir*(lx/2+Math.sin(a)*rr),zz+rr-Math.cos(a)*rr])}}
        g=flatRibbon(path,sp*.55,w*.035);top=h+w*.035}
      else if(ty===1){const lx=w*lerp(.6,.85,R()),A=w*lerp(.1,.2,R()),per=lerp(1,2,R()),path=[];
        for(let i=0;i<=60;i++){const t=i/60;path.push([(t-.5)*lx,A*Math.sin(t*Math.PI*2*per)])}
        g=flatRibbon(path,w*lerp(.07,.11,R()),w*.035);top=h+w*.035}
      else{const lx=w*lerp(.5,.75,R()),rr=w*lerp(.08,.14,R()),loops=2+Math.floor(R()*2),hb=w*lerp(.1,.18,R()),path=[],hs=[];
        for(let i=0;i<=120;i++){const t=i/120,a=t*Math.PI*2*loops;path.push([(t-.5)*lx+rr*Math.sin(a)*.8,rr*Math.cos(a)-rr]);hs.push(hb*(.55+.45*Math.sin(t*Math.PI)))}
        g=standRibbon(path,hs);top=h+hb}
      const rb=add(g,ribbonMat(w));rb.position.set(x,h+.002,z);rb.rotation.y=ang;
      return top}
    const vw=lerp(.52,.66,R()),pTop=voxel(0,0,vw,cfg.deco.topping&&R()<.92&&(!HERO||HO));
    if(cfg.deco.garnish&&R()<.85&&!HERO){[[-bw*.33,.3],[bw*.33,.25],[-bw*.2,-.45],[bw*.24,-.5]].sort(()=>R()-.5).slice(0,1+Math.floor(R()*3))
      .forEach(([x,z])=>voxel(x,z,vw*lerp(.6,.85,R()),cfg.deco.topping&&R()<.8))}
    /* head: nozzle stack + body */
    const tipY=pTop+lerp(.12,.28,R()),hh=lerp(1.15,1.45,R()),hy=tipY+hh;
    const np=[[0,0],[.025,0],[.06,.12],[.13,.15],[.13,.28],[.11,.29],[.12,.3],[.36,.5],[.36,.86],[.42,.88],[.42,1],[0,1]].map(q=>[q[0],tipY+q[1]*hh]);
    add(new T.LatheGeometry(np.map(q=>new T.Vector2(q[0],q[1])),96),mat(HERO?{f:0,r:[tipY,hy],cols:[Q(3),Q(1),Q(0),Q(2),Q(2)],b:[0,.2,.38,.56,.8],ks:1.6,side:T.DoubleSide}:{f:0,r:[tipY,hy],cols:bandCols(Math.max(3,n),false),b:bounds(Math.max(3,n)),side:T.DoubleSide}));
    const bh=lerp(.85,1.05,R()),bd=add(RBox(1.45,bh,.95,6,.1),mat(HERO?{f:0,r:[-bh/2,bh/2],cols:[Q(2),Q(2),Q(3),Q(4)],b:[0,.3,.55,.78],ks:1.6}:{f:0,r:[-bh/2,bh/2],cols:sub(dk,Math.max(2,n-1),false),b:bounds(Math.max(2,n-1))}));bd.position.set(0,hy+bh/2,0);
    if(R()<.7&&!HERO){const mo=add(RBox(.55,.55,.5,4,.08),mat({f:0,r:[-.28,.28],cols:sub(dk,3,false),b:bounds(3)}));mo.position.set(lerp(-.4,.4,R()),hy+bh*.55,.62)}
    /* filament thread */
    const fl=tipY-pTop;if(fl>.01){const f=add(new T.CylinderGeometry(.014,.014,fl,8),solid(lightest));f.position.set(0,pTop+fl/2,0)}
    /* threaded rails */
    if(cfg.deco.straw&&R()<.9&&!HERO){const rc=[lightest,sorted[Math.min(sorted.length-1,Math.floor(sorted.length*.6))]];
      [hy+bh*.72,hy+bh*.28].slice(0,R()<.5?1:2).forEach(ry=>{const rl=add(new T.CylinderGeometry(.06,.06,bw+.9,24,1),mat({f:4,rep:16,cols:rc,b:[0,.5],ks:.35,kw:0}));rl.rotation.z=Math.PI/2;rl.position.set(0,ry,-.55)})}
    if(cfg.deco.tag&&R()<.45&&!HERO)addTag(-bw*.4,hy+bh*.35,-.72,hy+bh*.5);
    rot=[lerp(.12,.24,R()),lerp(-.3,.3,R()),0];
  }
  const box=new T.Box3().setFromObject(content),ctr=box.getCenter(new T.Vector3());content.position.sub(ctr);
  if(cfg.view==='voxel'||cfg.view==='topping')content.children.forEach(c=>{if(c.userData.part&&c.userData.part!==cfg.view)c.visible=false});
  const wrap=new T.Group();wrap.add(content);
  const main=mainM||firstF0;if(cfg.grad&&main)applyGrad(main,cfg.grad);
  return {wrap,mats,rot,tpl,main};
}

function applyGrad(m,g){const n=Math.max(1,Math.min(g.cols.length,8));for(let i=0;i<8;i++){m.uniforms.uC.value[i]=hexv(g.cols[Math.min(i,n-1)]);m.uniforms.uB.value[i]=g.b[i]??1}m.uniforms.uN.value=n}
function readGrad(m){const n=m.uniforms.uN.value,h=v=>[v.x,v.y,v.z].map(c=>Math.round(c*255).toString(16).padStart(2,'0')).join('').toUpperCase();return{cols:m.uniforms.uC.value.slice(0,n).map(h),b:m.uniforms.uB.value.slice(0,n).map(x=>+x)}}
function applyTex(mats,cfg){for(const m of mats){const k=m.userData.k;m.uniforms.uSoft.value=cfg.soft/100*.12*k.soft;m.uniforms.uWarp.value=cfg.warp/100*.5*k.warp;m.uniforms.uGrain.value=cfg.grain/100*.14}}
function fit(obj,rot,ext){
  obj.wrap.rotation.set(...rot);obj.wrap.scale.setScalar(1);obj.wrap.position.set(0,0,0);obj.wrap.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(obj.wrap),sz=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3());
  const s=Math.min(ext*2*.78/sz.y,ext*2*.78*obj.aspect/sz.x);obj.wrap.scale.setScalar(s);obj.wrap.position.set(-c.x*s,-c.y*s,0);
}
function dispose(o){o.wrap.traverse(x=>{if(x.geometry)x.geometry.dispose()});o.mats.forEach(m=>m.dispose())}
return {build,applyTex,fit,dispose,mul,lerp,lum,sat,applyGrad,readGrad};
};
const CFG={"tpl":"printer","pal":["FEFDE5","CDEAF9","C4B34A","F94D21","392A13"],"bands":4,"soft":100,"warp":0,"grain":17,"lightTop":false,"deco":{"straw":false,"garnish":false,"topping":true,"tag":false},"bgMode":"white","bg":"392A13","seed":36390,"cseed":36429,"state":"before","recipe":"heroOrig","view":"all","grad":null,"gradKey":"[\"cube\",36390,36429,[\"FEFDE5\",\"CDEAF9\",\"C4B34A\",\"F94D21\",\"392A13\"],4,\"before\",false,{\"straw\":false,\"garnish\":false,\"topping\":true,\"tag\":false},\"hero\"]","bgHex":"FFFFFF"};
const VIEW={"rot":[0.55,0.8,0],"sway":true,"drag":true};
export function mountPrinter(el, active=()=>true){
  if(!el)return;const E=makeEngine(T),EXT=1.9;let R;
  try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
  R.outputColorSpace=T.LinearSRGBColorSpace;R.setClearColor(0,0);R.domElement.style.cssText='display:block;width:100%;height:100%';el.appendChild(R.domElement);
  const sc=new T.Scene(),o=E.build(CFG);o.aspect=1;E.applyTex(o.mats,CFG);E.fit(o,VIEW.rot,EXT);sc.add(o.wrap);
  const cam=new T.OrthographicCamera(-1,1,1,-1,.1,100);cam.position.z=20;
  const size=()=>{const w=el.clientWidth||1,h=el.clientHeight||1,a=w/h,e=a<1?EXT/a:EXT;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);cam.left=-e*a;cam.right=e*a;cam.top=e;cam.bottom=-e;cam.updateProjectionMatrix()};
  new ResizeObserver(size).observe(el);size();
  let dx=0,dy=0,p=null,vis=true;const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(el);
  if(VIEW.drag){const c=R.domElement;c.style.cursor='grab';c.style.touchAction='pan-y';
    c.addEventListener('pointerdown',e=>{p={x:e.clientX,y:e.clientY,dx,dy};c.setPointerCapture(e.pointerId)});
    c.addEventListener('pointermove',e=>{if(p){dx=p.dx+(e.clientX-p.x)*.01;dy=p.dy+(e.clientY-p.y)*.01}});
    const up=()=>{p=null};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}
  /* 로딩 화면이 열릴 때마다 시점이 한 바퀴(360°) 돈다.
     회전하는 동안 어느 각도에서도 화면 밖으로 나가지 않게, 모든 각도 중 가장 큰 크기에 맞춰 축소하고
     각도마다 중심을 다시 맞춰 제자리에서 도는 것처럼 보이게 한다. */
  const SPIN={delay:250,dur:3500},N=72,ctr=[];
  const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  {const w=o.wrap;let sMin=Infinity;const b=new T.Box3(),v=new T.Vector3();
   w.scale.setScalar(1);w.position.set(0,0,0);
   for(let k=0;k<N;k++){w.rotation.set(VIEW.rot[0],VIEW.rot[1]+k/N*Math.PI*2,VIEW.rot[2]);w.updateMatrixWorld(true);
     b.setFromObject(w);const sz=b.getSize(v);sMin=Math.min(sMin,EXT*2*.78/sz.y,EXT*2*.78/sz.x);ctr.push(b.getCenter(new T.Vector3()))}
   w.scale.setScalar(sMin);ctr.forEach(c=>c.multiplyScalar(sMin))}
  const center=a=>{const f=((a/(Math.PI*2))%1+1)%1*N,i=Math.floor(f)%N,j=(i+1)%N,u=f-Math.floor(f);
    return [ctr[i].x+(ctr[j].x-ctr[i].x)*u, ctr[i].y+(ctr[j].y-ctr[i].y)*u]};
  const t0=performance.now();let was=false,ts=0;
  (function loop(t){requestAnimationFrame(loop);const on=active();if(on&&!was){ts=t;dx=0;dy=0}was=on;if(!vis||!on)return;
    const k=still?1:Math.min(1,Math.max(0,(t-ts-SPIN.delay)/SPIN.dur)),spin=ease(k)*Math.PI*2;
    const s=VIEW.sway&&!still&&k>=1?Math.sin((t-ts-SPIN.delay-SPIN.dur)/1000*.6)*.28:0;
    const yaw=VIEW.rot[1]+dx+s+spin;o.wrap.rotation.set(VIEW.rot[0]+dy,yaw,VIEW.rot[2]);
    const c=center(yaw-VIEW.rot[1]);o.wrap.position.set(-c[0],-c[1],0);R.render(sc,cam)})(t0);
}
