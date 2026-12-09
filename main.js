const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const WA_NUMBER="557481255678";
$("#year").textContent=new Date().getFullYear();

// Mobile navigation
$("#menuToggle").addEventListener("click",()=>$("#mobileMenu").classList.toggle("open"));
$$(".mobile-menu a").forEach(a=>a.addEventListener("click",()=>$("#mobileMenu").classList.remove("open")));

// Scroll progress
addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-innerHeight;$("#scrollProgress").style.width=(max>0?scrollY/max*100:0)+"%"},{passive:true});

// Lightweight electric particle canvas
const energyCanvas=$("#energyCanvas"), ectx=energyCanvas.getContext("2d");let particles=[],cw=0,ch=0;
function resizeEnergy(){const dpr=Math.min(devicePixelRatio||1,1.5);cw=energyCanvas.clientWidth;ch=energyCanvas.clientHeight;energyCanvas.width=cw*dpr;energyCanvas.height=ch*dpr;ectx.setTransform(dpr,0,0,dpr,0,0);particles=Array.from({length:Math.min(75,Math.floor(cw/13))},()=>({x:Math.random()*cw,y:Math.random()*ch,r:Math.random()*1.7+.3,v:Math.random()*.35+.08,a:Math.random()*.65+.12}))}
function drawEnergy(){ectx.clearRect(0,0,cw,ch);for(const p of particles){p.y-=p.v;if(p.y<0){p.y=ch;p.x=Math.random()*cw}ectx.beginPath();ectx.fillStyle=`rgba(255,211,46,${p.a})`;ectx.shadowBlur=10;ectx.shadowColor="#ffd52a";ectx.arc(p.x,p.y,p.r,0,Math.PI*2);ectx.fill()}ectx.shadowBlur=0;requestAnimationFrame(drawEnergy)}
resizeEnergy();drawEnergy();addEventListener("resize",resizeEnergy);

// Service selection leads to quote flow
let selectedService="";
function chooseService(name){selectedService=name;showStep(0);$$(".service-option").forEach(b=>b.classList.toggle("selected",b.dataset.value===name));document.querySelector("#orcamento").scrollIntoView({behavior:"smooth"});}
$$(".choose-service").forEach(btn=>btn.addEventListener("click",()=>chooseService(btn.closest(".service-card").dataset.service)));

// Quote wizard
let currentStep=0;
const form=$("#quoteForm"), steps=$$(".form-step",form);
function showStep(n){currentStep=n;steps.forEach((s,i)=>s.classList.toggle("active",i===n));$("#stepLabel").textContent=`ETAPA 0${n+1} / 04`;$("#progressFill").style.width=((n+1)*25)+"%";if(n===3)renderReview();if(n===0)$$(".service-option").forEach(b=>b.classList.toggle("selected",b.dataset.value===selectedService))}
$$(".service-option").forEach(b=>b.addEventListener("click",()=>{selectedService=b.dataset.value;$$(".service-option").forEach(x=>x.classList.toggle("selected",x===b));$("#serviceError").textContent=""}));
function stepError(){return $(".form-error",steps[currentStep])}
function validateStep(){const error=stepError();if(error)error.textContent="";if(currentStep===0){if(!selectedService){$("#serviceError").textContent="Selecione um serviço para continuar.";return false}return true}
 const fields=$$("input,textarea",steps[currentStep]);for(const field of fields){if(field.required&&!field.value.trim()){field.focus();if(error)error.textContent="Preencha os campos obrigatórios.";return false}}
 if(currentStep===1){const phone=$('input[name="phone"]').value.trim();if(phone.replace(/\D/g,"").length<8){$('input[name="phone"]').focus();error.textContent="Informe um telefone válido para contato.";return false}}
 return true}
$$(".next-step").forEach(b=>b.addEventListener("click",()=>{if(validateStep())showStep(Math.min(3,currentStep+1))}));
$$(".back-step").forEach(b=>b.addEventListener("click",()=>showStep(Math.max(0,currentStep-1))));
function values(){const fd=new FormData(form);return Object.fromEntries(fd.entries())}
function renderReview(){const v=values();const rows=[["Serviço",selectedService],["Nome",v.name],["Telefone",v.phone],["Cidade / estado",v.city],["Bairro / região",v.neighborhood||"Não informado"],["Descrição",v.details]];$("#reviewBox").innerHTML=rows.map(([k,val])=>`<div class="review-row"><span>${k}</span><b>${escapeHtml(val||"—")}</b></div>`).join("")}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
form.addEventListener("submit",e=>{e.preventDefault();if(!validateStep())return;const v=values();const message=`SOLICITAÇÃO DE ORÇAMENTO — MP\n\nOlá! Gostaria de solicitar um orçamento.\n\nSERVIÇO: ${selectedService}\nNOME: ${v.name}\nTELEFONE: ${v.phone}\nLOCALIZAÇÃO: ${v.city}${v.neighborhood? " — "+v.neighborhood:""}\nDESCRIÇÃO: ${v.details}\n\nAguardo o contato. Obrigado!`;const url=`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;window.open(url,"_blank","noopener,noreferrer")});

// Project image viewer
const modal=$("#projectModal");$$(".project-tile").forEach(tile=>tile.addEventListener("click",()=>{const img=$("img",tile);$("#modalImage").src=img.src;$("#modalTitle").textContent=tile.dataset.title;modal.classList.add("open");modal.setAttribute("aria-hidden","false")}));function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}$("#modalClose").addEventListener("click",closeModal);modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

// Interactive Three.js electrical distribution board
const mount=$("#panel3d"), loading=$("#canvasLoading");let breakerStates=[true,true,true,true],threeReady=false;
async function initPanel(){
 try{
  const THREE=await import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js");
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x151b1a);
  const camera=new THREE.PerspectiveCamera(36,mount.clientWidth/mount.clientHeight,.1,100);camera.position.set(5.3,3.1,7.7);
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(mount.clientWidth,mount.clientHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;mount.appendChild(renderer.domElement);
  scene.add(new THREE.AmbientLight(0xffffff,.85));const key=new THREE.DirectionalLight(0xffe5a1,3);key.position.set(4,7,5);key.castShadow=true;scene.add(key);const rim=new THREE.PointLight(0xffc928,65,12);rim.position.set(-3,2,2);scene.add(rim);const fill=new THREE.PointLight(0x7aa7a1,28,10);fill.position.set(3,1,-3);scene.add(fill);
  const panel=new THREE.Group();scene.add(panel);
  const mat=(color,metalness=.2,roughness=.45)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
  const dark=mat(0x202827,.75,.3),metal=mat(0xaab4ae,.8,.25),white=mat(0xdfe4dc,.35,.45),black=mat(0x111716,.4,.4),yellow=mat(0xffd32a,.5,.25),red=mat(0xe0442f,.3,.3),green=mat(0x93d64c,.3,.25);
  function cube(w,h,d,material,x,y,z,parent=panel){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
  // Main metal enclosure and inner backplate
  cube(4.2,3.25,.22,dark,0,0,0);cube(3.9,2.95,.07,metal,0,0,.15);cube(3.72,2.78,.06,black,0,0,.21);
  // enclosure rim
  for(const [x,y,w,h] of [[0,1.62,4.3,.12],[0,-1.62,4.3,.12],[-2.1,0,.12,3.2],[2.1,0,.12,3.2]])cube(w,h,.24,metal,x,y,.02);
  // bus bars and colored wiring paths
  for(let i=0;i<3;i++){cube(.09,2.25,.09,[red,yellow,mat(0x298bd0)][i],-1.45+i*.19,0,.34)}
  for(let i=0;i<4;i++){const wire= new THREE.Mesh(new THREE.TorusGeometry(.42,.035,8,32,Math.PI),[red,mat(0x2478d4),green,yellow][i]);wire.rotation.z=Math.PI/2;wire.position.set(-.8+i*.5,.8,.34);panel.add(wire)}
  // DIN rails
  for(const y of [.8,-.75]){cube(3.25,.11,.12,metal,0,y,.42);cube(3.25,.035,.15,white,0,y-.09,.43)}
  // four breaker bodies + pivoting toggle arms
  const breakers=[];
  for(let i=0;i<4;i++){
   const x=-1.2+i*.8,y=.15;
   cube(.59,1.12,.26,white,x,y,.53);
   cube(.48,.25,.07,dark,x,y+.39,.69);
   cube(.35,.34,.12,black,x,y+.02,.7);
   const lever=new THREE.Group();lever.position.set(x,y+.02,.79);panel.add(lever);
   cube(.12,.38,.1,metal,0,.06,0,lever);
   cube(.18,.16,.12,yellow,0,.2,.01,lever);
   const screwMat=mat(0x707d78,.8,.2);for(const sy of [-.45,.45]){const screw=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.025,12),screwMat);screw.rotation.x=Math.PI/2;screw.position.set(x,y+sy,.69);panel.add(screw)}
   breakers.push({lever,x,y,body:null,index:i});
  }
  // indicator lamps
  const lamps=[];for(let i=0;i<4;i++){const lamp=new THREE.Mesh(new THREE.SphereGeometry(.07,16,12),green.clone());lamp.position.set(-1.2+i*.8,-1.1,.55);panel.add(lamp);lamps.push(lamp);cube(.28,.18,.07,black,-1.2+i*.8,-1.32,.52)}
  // label and terminals
  for(let i=0;i<8;i++){const term=cube(.12,.13,.12,i%2?red:metal,-1.45+i*.4,1.28,.38);term.rotation.z=.15}
  // door edge / hinges
  cube(.08,2.9,.13,metal,2.02,0,.34);
  // small title plate
  cube(1.25,.28,.08,dark,0,1.36,.52);cube(.55,.045,.025,yellow,0,1.36,.57);
  // Ground plane
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),mat(0x121817,.1,.9));floor.rotation.x=-Math.PI/2;floor.position.y=-2.05;floor.receiveShadow=true;scene.add(floor);
  panel.rotation.y=-.12;panel.rotation.x=.02;
  function applyState(i,on){breakerStates[i]=on;const b=breakers[i];b.lever.rotation.x=on?-.23:.48;lamps[i].material=on?green:red;lamps[i].material.emissive=new THREE.Color(on?0x2f7a18:0x5d1208);lamps[i].material.emissiveIntensity=on?1.8:.5;const btn=$(`[data-breaker="${i}"]`);btn.classList.toggle("active",on);$("b",btn).textContent=on?"ON":"OFF"}
  breakers.forEach((_,i)=>applyState(i,true));
  // Pointer hit testing on the 3D toggle levers
  const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let down=null,dragging=false;
  renderer.domElement.addEventListener("pointerdown",e=>{down={x:e.clientX,y:e.clientY};dragging=false});
  renderer.domElement.addEventListener("pointermove",e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>5)dragging=true});
  renderer.domElement.addEventListener("pointerup",e=>{if(!down)return;if(!dragging){const rect=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(breakers.map(b=>b.lever.children[0]),true);if(hits.length){let obj=hits[0].object;const idx=breakers.findIndex(b=>b.lever===obj.parent||b.lever===obj.parent.parent);if(idx>=0)applyState(idx,!breakerStates[idx])}}down=null});
  $$("[data-breaker]").forEach(btn=>btn.addEventListener("click",()=>{const i=Number(btn.dataset.breaker);applyState(i,!breakerStates[i])}));
  // Orbit-like drag controls (lightweight, no dependency)
  let pointerDown=null;renderer.domElement.addEventListener("pointerdown",e=>{pointerDown={x:e.clientX,y:e.clientY,ry:panel.rotation.y,rx:panel.rotation.x}});
  renderer.domElement.addEventListener("pointermove",e=>{if(pointerDown&&down&&dragging){panel.rotation.y=pointerDown.ry+(e.clientX-pointerDown.x)*.008;panel.rotation.x=Math.max(-.45,Math.min(.45,pointerDown.rx+(e.clientY-pointerDown.y)*.006))}});
  renderer.domElement.addEventListener("pointerup",()=>{pointerDown=null});renderer.domElement.addEventListener("pointerleave",()=>{pointerDown=null;down=null});
  const resize=()=>{const w=mount.clientWidth,h=mount.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)};new ResizeObserver(resize).observe(mount);
  let frame=0;function animate(){frame=requestAnimationFrame(animate);if(!pointerDown&&!matchMedia("(prefers-reduced-motion: reduce)").matches)panel.rotation.y+=.0009;renderer.render(scene,camera)}animate();loading?.remove();threeReady=true;
 }catch(err){console.warn("3D indisponível:",err);if(loading)loading.innerHTML="Não foi possível carregar o 3D neste navegador.<br>Confira sua conexão e tente novamente."}
}
if(matchMedia("(prefers-reduced-motion: reduce)").matches){/* no auto rotation in reduced-motion preference */}
if("WebGLRenderingContext" in window)initPanel();else loading.textContent="Este navegador não oferece suporte a WebGL.";
