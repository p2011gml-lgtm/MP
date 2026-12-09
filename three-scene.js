(function(){
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,mob=()=>innerWidth<820;
const sv=MP.SERVICES;let cur=0;
// seletor de serviços
const chips=document.getElementById("chips");
sv.forEach((s,i)=>{const b=document.createElement("button");b.className="chip";b.textContent=s[0];b.setAttribute("role","tab");b.onclick=()=>pick(i);chips.appendChild(b)});
document.getElementById("sel").onclick=()=>MP.open(cur);
const skip=document.getElementById("skip");let skipped=false;
skip.onclick=()=>{skipped=true;document.body.classList.add("skipped");skip.hidden=true};
if(reduce){skipped=true;document.body.classList.add("skipped");skip.hidden=true}
setTimeout(()=>skip.hidden=true,6000);
let rebuild=()=>{};
function pick(i){cur=i;[...chips.children].forEach((c,k)=>c.setAttribute("aria-selected",k==i));
 document.getElementById("sn").textContent=sv[i][0];document.getElementById("sd").textContent=sv[i][1];rebuild(i)}
let mode="bolt";
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)mode=e.target.dataset.mode}),{threshold:.4}).observe(document.querySelector(".hero"));
document.querySelectorAll("[data-mode]").forEach(el=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)mode=el.dataset.mode}),{threshold:.35}).observe(el));
try{
const cv=document.getElementById("gl"),R=new THREE.WebGLRenderer({canvas:cv,antialias:!mob(),alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,mob()?1.5:2));
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(45,1,.1,100);C.position.z=10;
const size=()=>{R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()};addEventListener("resize",size);size();
S.add(new THREE.AmbientLight(0x707a90,1));
const L1=new THREE.PointLight(0xffd60a,3,40);L1.position.set(3,3,6);S.add(L1);
const L2=new THREE.PointLight(0x5a85ff,1.4,40);L2.position.set(-6,-2,4);S.add(L2);
const mat=(c,m,r,e)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,emissive:e||0});
const Y=mat(0xffd60a,.7,.3,0x4a3d00),G=mat(0x777c85,.85,.35),K=mat(0x16171b,.5,.6),W=mat(0xf2f2f0,.2,.5),BL=mat(0x16305a,.6,.3),LT=new THREE.MeshBasicMaterial({color:0xffe45c});
// raio 3D
const sh=new THREE.Shape();[[.5,2.2],[-1,-.2],[-.15,-.2],[-.6,-2.2],[1,.4],[.15,.4],[.9,2.2]].forEach((p,i)=>i?sh.lineTo(...p):sh.moveTo(...p));
const geo=new THREE.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:true,bevelSize:.07,bevelThickness:.07,bevelSegments:3});geo.center();
const bolt=new THREE.Group(),bm=new THREE.Mesh(geo,mat(0xffd60a,.8,.2,0x6a5300));bolt.add(bm);
const cc=document.createElement("canvas");cc.width=cc.height=128;const x=cc.getContext("2d"),gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,"rgba(255,214,10,.9)");gr.addColorStop(1,"rgba(255,214,10,0)");x.fillStyle=gr;x.fillRect(0,0,128,128);
const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cc),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));halo.scale.set(9,9,1);halo.position.z=-.7;bolt.add(halo);
const rings=[0,1].map(i=>{const m=new THREE.Mesh(new THREE.TorusGeometry(3+i*.5,.015,8,160),new THREE.MeshBasicMaterial({color:0xffd60a,transparent:true,opacity:.5-i*.2}));m.rotation.x=1.2+i*.5;bolt.add(m);return m});
// descargas (arcos) regeneradas
const NA=14,ap=new Float32Array(NA*8*3),ag=new THREE.BufferGeometry();ag.setAttribute("position",new THREE.BufferAttribute(ap,3));
const arcs=new THREE.LineSegments(ag,new THREE.LineBasicMaterial({color:0xfff2a0,transparent:true,opacity:.9,blending:THREE.AdditiveBlending}));bolt.add(arcs);
function zap(){let k=0;for(let a=0;a<NA;a++){let ang=Math.random()*6.283,r=.5,px=Math.cos(ang)*r,py=Math.sin(ang)*r,pz=(Math.random()-.5)*.6;
 for(let s=0;s<4;s++){const nx=px+Math.cos(ang+(Math.random()-.5)*1.2)*.6,ny=py+Math.sin(ang+(Math.random()-.5)*1.2)*.6,nz=pz+(Math.random()-.5)*.3;
  ap.set([px,py,pz,nx,ny,nz],k);k+=6;px=nx;py=ny;pz=nz;ang+=(Math.random()-.5)}}ag.attributes.position.needsUpdate=true}
S.add(bolt);
// partículas
const N=mob()?300:800,pp=new Float32Array(N*3);for(let i=0;i<N;i++){const r=3+Math.random()*10,a=Math.random()*6.283,b=Math.acos(2*Math.random()-1);pp.set([r*Math.sin(b)*Math.cos(a),r*Math.sin(b)*Math.sin(a),r*Math.cos(b)-3],i*3)}
const pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pp,3));
const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xffd60a,size:.05,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));S.add(pts);
// modelos dos serviços
const M=new THREE.Group();S.add(M);
const bx=(g,w,h,d,px,py,pz,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(px,py,pz);g.add(o);return o};
const cy=(g,rt,rb,h,px,py,pz,m,s)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,s||24),m);o.position.set(px,py,pz);g.add(o);return o};
const sp=(g,r,px,py,pz,m)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,20,16),m);o.position.set(px,py,pz);g.add(o);return o};
const wf=(g,geo,px,py,pz)=>{const o=new THREE.LineSegments(new THREE.EdgesGeometry(geo),new THREE.LineBasicMaterial({color:0xffd60a}));o.position.set(px,py,pz);g.add(o);return o};
const B=[
g=>{bx(g,3.2,3.8,.6,0,0,0,G);bx(g,2.8,3.4,.1,0,0,.33,K);for(let r=0;r<3;r++)for(let c=0;c<5;c++){bx(g,.38,.72,.22,-1.1+c*.55,1-r*1.05,.45,W);bx(g,.3,.28,.12,-1.1+c*.55,1.18-r*1.05,.6,Y)}bx(g,2.7,.06,.1,0,.45,.4,Y);bx(g,2.7,.06,.1,0,-.6,.4,Y)},
g=>{bx(g,3,1.8,2.4,0,-.8,0,W);const r=new THREE.Mesh(new THREE.ConeGeometry(2.6,1.3,4),G);r.position.set(0,.75,0);r.rotation.y=.785;g.add(r);bx(g,.35,.6,.05,0,-1.25,1.22,K);bx(g,.5,.5,.05,-.9,-.6,1.22,BL);bx(g,.5,.5,.05,.9,-.6,1.22,BL);bx(g,3.05,.05,.05,0,-.1,1.22,Y);const l=sp(g,.2,0,.3,0,LT);l.userData.glow=1},
g=>{[-1.4,0,1.4].forEach((x,i)=>{cy(g,.5,.5,2.4+i*.4,x,-.4+i*.2,0,G);cy(g,.52,.52,.12,x,.5+i*.2,0,Y)});const p=cy(g,.12,.12,3.4,0,1.2,0,Y,12);p.rotation.z=1.57;bx(g,4.4,.3,1.6,0,-1.75,0,K);[-1.4,1.4].forEach(x=>{const q=cy(g,.1,.1,1.4,x,.3,.7,G,12)})},
g=>{for(let i=-1;i<=1;i++)for(let j=0;j<2;j++){const p=bx(g,1.25,.06,.85,i*1.35,-.4+j*.05,-.5+j*.95,BL);p.rotation.x=-.5;wf(p,new THREE.BoxGeometry(1.25,.06,.85),0,0,0)}const s=sp(g,.5,1.9,1.7,-.5,LT);s.userData.glow=1;cy(g,.05,.05,1.6,0,-1.1,-.2,G,8)},
g=>{const c=sp(g,.6,0,0,0,Y);for(let i=0;i<6;i++){const a=i/6*6.283,x=Math.cos(a)*2,y=Math.sin(a)*1.5,z=Math.sin(a*2)*.6;sp(g,.3,x,y,z,i%2?W:G);const l=cy(g,.03,.03,Math.hypot(x,y,z),x/2,y/2,z/2,Y,6);l.lookAt(x,y,z);l.rotateX(1.5708)}c.userData.glow=1},
g=>{bx(g,3,3.4,.9,0,0,0,G);bx(g,2.6,3,.05,0,0,.47,K);[-.8,0,.8].forEach(x=>{const k=cy(g,.28,.28,.2,x,.8,.55,W,20);k.rotation.x=1.57;bx(g,.05,.3,.05,x,.88,.66,Y)});[-.9,-.3,.3,.9].forEach((x,i)=>sp(g,.12,x,0,.55,i%2?LT:mat(0xff5030,0,.5,0x802010)));bx(g,2.2,.7,.1,0,-.9,.52,BL)},
g=>{const gr=cy(g,1.2,1.2,.5,0,0,0,Y,32);for(let i=0;i<10;i++){const a=i/10*6.283,t=bx(g,.5,.5,.5,Math.cos(a)*1.4,Math.sin(a)*1.4,0,Y);t.rotation.z=a}cy(g,.5,.5,.6,0,0,0,K,24);g.children.forEach(o=>o.rotation.x+=1.5708*(o.geometry.type=="CylinderGeometry"?1:0));g.userData.spinZ=1},
g=>{[-1.5,0,1.5].forEach((x,i)=>{cy(g,.02,.02,1.4,x,1.3,0,G,6);const s=new THREE.Mesh(new THREE.ConeGeometry(.55,.5,24,1,true),i==1?W:Y);s.position.set(x,.35,0);g.add(s);sp(g,.2,x,.2,0,LT).userData.glow=1});bx(g,4.6,.08,.2,0,2,0,G)},
g=>{g.add(new THREE.GridHelper(5,10,0xffd60a,0x3a3a40));g.children[0].position.y=-1.4;wf(g,new THREE.BoxGeometry(2,2.4,1.4),-.8,-.2,0);wf(g,new THREE.BoxGeometry(1.2,1.4,1.2),1.2,-.7,.4);wf(g,new THREE.BoxGeometry(1,.6,.8),-.8,1.3,0);const p=cy(g,.04,.04,2.6,0,-1.1,1.3,Y,6);p.rotation.z=1.57},
g=>{wf(g,new THREE.IcosahedronGeometry(1.6,1),0,0,0);const t=new THREE.Mesh(new THREE.TorusGeometry(2.2,.05,8,80),Y);t.rotation.x=1.2;g.add(t);sp(g,.45,0,0,0,Y).userData.glow=1}
];
let tx=0,ty=0,sc=1;
rebuild=i=>{while(M.children.length)M.remove(M.children[0]);const g=new THREE.Group();B[i](g);M.add(g)};
pick(0);
let mx=0,my=0;addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
let t0=performance.now(),lz=0,ry=0,rx=0;
function loop(){
 const t=(performance.now()-t0)/1000+(skipped?20:0),m=mob();
 const isSvc=mode=="svc";
 const P={bolt:[m?0:2.6,m?2.2:0,1],bolt2:[m?0:3.2,m?3:0,.6],bolt3:[0,m?2.5:1.5,1.1],svc:[m?0:3,m?1.9:.2,.0001]}[mode]||[0,0,1];
 const form=Math.min(1,Math.max(0,(t-2)/1.4)),fe=1-Math.pow(1-form,3);
 tx+=(P[0]-tx)*.06;ty+=(P[1]-ty)*.06;sc+=((isSvc?.0001:P[2])-sc)*.06;
 bolt.position.set(tx,ty,0);bolt.scale.setScalar(Math.max(.0001,sc*fe*(m?.7:1)));
 bolt.rotation.y=(reduce?0:t*.35)+mx*.8;bolt.rotation.x=my*.3;
 rings[0].rotation.z=t*.25;rings[1].rotation.z=-t*.2;
 const fl=1+Math.sin(t*9)*.15*(Math.random()),pu=form<1&&t>2?1+(1-form)*3:1;
 bm.material.emissiveIntensity=fl*pu;halo.material.opacity=.5+.3*Math.random()*(t>1?1:0);L1.intensity=3*fl*pu;
 if(t>1&&!reduce&&t-lz>.09){zap();lz=t}arcs.material.opacity=t>1?.9:0;arcs.visible=!isSvc;
 pts.material.opacity=Math.min(.8,t/2);pts.rotation.y=t*.03;
 // modelo do serviço
 const ms=isSvc?(m?.55:1):.0001;M.scale.x+=(ms-M.scale.x)*.08;M.scale.setScalar(M.scale.x);
 M.position.set(m?0:3,m?2:0,0);
 ry+=((reduce?0:t*.3)+mx*2.2-ry)*.07;rx+=(my*.8-rx)*.07;M.rotation.y=ry;M.rotation.x=rx;
 M.traverse(o=>{if(o.userData.glow)o.scale.setScalar(1+Math.sin(t*4)*.12)});
 if(M.children[0]&&M.children[0].userData.spinZ)M.children[0].rotation.z=t*.5;
 C.position.x=mx*.4;C.position.y=-my*.3;C.lookAt(0,0,0);
 R.render(S,C);requestAnimationFrame(loop)}
loop();
}catch(e){document.body.classList.add("nogl");if(!document.getElementById("chips").children.length)0}
if(document.body.classList.contains("nogl"))pick(0);
})();
