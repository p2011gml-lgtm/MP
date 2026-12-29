const $=q=>[...document.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,R=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
words.innerHTML=words.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');
// catálogo
const BASICO='5574999303023',MAIOR='557481255678';
const I={tom:'M20 15H80V85H20Z M38 40V55 M62 40V55 M45 70H55',int:'M25 12H75V88H25Z M40 30H60V70H40Z M40 50H60',luz:'M50 10a27 27 0 0 1 15 50V70H35V60a27 27 0 0 1 15-50 M38 80H62 M42 90H58',chu:'M15 20H55V35 M35 45H75L65 35H45Z M42 58V68 M55 62V80 M68 58V68',ven:'M50 50m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0 M50 43C30 10 70 5 57 45 M57 53C95 55 80 90 53 57 M43 53C25 90 0 55 43 47',q1:'M20 10H80V90H20Z M42 30V70H58V30Z',q2:'M20 10H80V90H20Z M30 30V70H44V30Z M56 30V70H70V30Z',q3:'M10 10H90V90H10Z M18 30V70H32V30Z M43 30V70H57V30Z M68 30V70H82V30Z',sol:'M22 45H88L76 90H10Z M44 45L32 90 M66 45L54 90 M16 67H82 M30 18m-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0 M50 18H62 M44 30L52 38',aut:'M30 10H70V90H30Z M45 78H55 M38 42Q50 28 62 42 M43 52Q50 45 57 52',obra:'M10 50L50 15L90 50 M20 45V90H80V45 M55 50L42 70H58L45 88',diag:'M42 15a27 27 0 1 0 .1 0 M61 61L90 90',per:'M50 12V88 M12 50H88 M50 50m-38 0a38 38 0 1 0 76 0a38 38 0 1 0-76 0'};
const L=[[0,'tom','Troca de tomadas'],[0,'int','Troca de interruptores'],[0,'luz','Instalação de luminárias'],[0,'chu','Instalação de chuveiro'],[0,'ven','Ventilador de teto'],
[1,'q1','Quadro monofásico'],[1,'q2','Quadro bifásico'],[1,'q3','Quadro trifásico'],[1,'sol','Sistema solar'],[1,'aut','Automação'],[1,'obra','Instalação em obra ou reforma'],[1,'diag','Manutenção e falhas'],[1,'per','Serviço personalizado']];
let atual;const vis=new Set();
const io=new IntersectionObserver(es=>es.forEach(e=>{const o=e.target.o;if(e.isIntersecting){vis.add(o);e.target.classList.add('on')}else{vis.delete(o);e.target.classList.remove('on');o.p.forEach(p=>{p.x=R()*200;p.y=R()*240})}}),{threshold:.2});
function abrir(v){atual=v;ft.textContent=v[2];custom.hidden=v[1]!='per';f.pedido.required=v[1]=='per';dlg.showModal()}
L.forEach(v=>{const b=document.createElement('button');b.className='svc';b.innerHTML=`<canvas></canvas><span>${v[2]}</span>`;document.getElementById('g'+v[0]).append(b);b.onclick=()=>abrir(v);
const c=b.firstChild;c.width=200;c.height=240;const t=document.createElement('canvas');t.width=t.height=100;const g=t.getContext('2d');g.lineWidth=5;g.lineCap='round';g.strokeStyle='#fff';g.stroke(new Path2D(I[v[1]]));
const d=g.getImageData(0,0,100,100).data,ic=[];for(let y=0;y<100;y+=2)for(let q=0;q<100;q+=2)if(d[(y*100+q)*4+3]>100)ic.push([50+q,35+y]);
const pts=[];for(let q=6;q<=194;q+=4)pts.push([q,6],[q,234]);for(let y=10;y<=230;y+=4)pts.push([6,y],[194,y]);
b.o={g:c.getContext('2d'),p:pts.concat(ic).map(([tx,ty],i)=>({tx,ty,x:R()*200,y:R()*240,w:i>=pts.length,k:.03+R()*.07}))};io.observe(b)});
final.onclick=e=>{e.preventDefault();abrir(L[L.length-1])};
send.onclick=e=>{if(!f.reportValidity()){e.preventDefault();return}const d=new FormData(f);
send.href=`https://wa.me/${atual[0]?MAIOR:BASICO}?text=`+encodeURIComponent(`Olá, MP! Quero: ${atual[2]}\n${atual[1]=='per'?'Pedido: '+d.get('pedido')+'\n':''}Nome: ${d.get('nome')}\nLocal: ${d.get('local')}\nReferência: ${d.get('ref')}\nImóvel: ${d.get('tipo')}\nPrazo: ${d.get('quando')}\nDetalhes: ${d.get('det')}`)};
function catalogo(t){for(const o of vis){o.g.clearRect(0,0,200,240);for(const p of o.p){p.x+=(p.tx-p.x)*(still?1:p.k);p.y+=(p.ty-p.y)*(still?1:p.k);o.g.fillStyle=p.w?'#eaf6ff':'#3d9bff';o.g.fillRect(p.x+Math.sin(t/300+p.ty),p.y+Math.cos(t/360+p.tx),2.4,2.4)}}}
// logo 3D com espessura real
let logo=()=>{};
if(window.THREE){const cv=document.getElementById('logo'),r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true}),sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,1,2000);cam.position.z=600;
const shape=p=>{const s=new THREE.Shape();p.forEach((v,i)=>i?s.lineTo(...v):s.moveTo(...v));return s};
const M=shape([[0,0],[0,100],[28,100],[55,58],[82,100],[110,100],[110,0],[84,0],[84,56],[55,18],[26,56],[26,0]]);
const P=shape([[138,0],[138,100],[193,100],[213,82],[213,56],[193,38],[164,38],[164,0]]),h=new THREE.Path();h.moveTo(164,60);h.lineTo(187,60);h.lineTo(187,79);h.lineTo(164,79);P.holes.push(h);
const g=new THREE.ExtrudeGeometry([M,P],{depth:48,bevelThickness:3,bevelSize:2,bevelSegments:3});g.center();
const tc=document.createElement('canvas'),tg=tc.getContext('2d');let tex=new THREE.CanvasTexture(tc);tex.minFilter=THREE.LinearFilter;
const U={tx:{value:tex},res:{value:new THREE.Vector2(1,1)}};
const vidro=lado=>new THREE.ShaderMaterial({uniforms:{tx:U.tx,res:U.res,lado:{value:lado}},transparent:true,
vertexShader:'varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-m.xyz;gl_Position=projectionMatrix*m;}',
fragmentShader:`uniform sampler2D tx;uniform vec2 res;uniform float lado;varying vec3 n,v;
void main(){vec3 N=normalize(n),V=normalize(v);vec2 u=gl_FragCoord.xy/res;
vec2 q=vec2(.5)+(u-.5)*.86+N.xy*.11+vec2(sin(u.y*22.)*.012,sin(u.x*30.)*.045);
vec3 t=vec3(texture2D(tx,q+vec2(.007,0.)).a,texture2D(tx,q).a,texture2D(tx,q-vec2(.007,0.)).a);
float f=pow(1.-abs(dot(N,V)),2.),l=max(dot(N,normalize(vec3(.8,-.5,.5))),0.),h=max(dot(N,normalize(vec3(-.7,.6,.6))),0.);
vec3 c=vec3(.008,.03,.07)+vec3(.02,.09,.2)*(1.-u.y)+vec3(.12,.5,1.)*(l*l*(.25+lado)+f*.6)+vec3(.8,.92,1.)*pow(h,8.)*(.25+lado*.5);
c=mix(c,vec3(.25,.65,1.),t.g*.55)+t*vec3(.55,.8,1.)*.6;
gl_FragColor=vec4(c,min(1.,.86+t.g+f));}`});
const mesh=new THREE.Mesh(g,[vidro(0.),vidro(.75)]);sc.add(mesh);
mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(g,30),new THREE.LineBasicMaterial({color:0xbfe4ff,transparent:true,opacity:.55})));
const size=()=>{r.setPixelRatio(Math.min(2,devicePixelRatio));r.setSize(innerWidth,300,false);cam.aspect=innerWidth/300;cam.updateProjectionMatrix();mesh.scale.setScalar(Math.min(1.25,cam.aspect*1.05))};addEventListener('resize',size);size();
const t0=performance.now();
let cy=null,cx=0,spin=0,turn=0;addEventListener('pointerdown',()=>spin+=Math.PI*2);
const palavras=$('main h1,main h2,main h3,main p').filter(e=>!e.closest('dialog')).map(e=>{const l=[],w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())for(const m of n.data.matchAll(/\S+/g)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);l.push([r,m[0]])}return{e,l}});
function textoAtras(top,mid,k){const W=innerWidth;if(tc.width!==W){tc.width=W;tc.height=300;tex.dispose()}
tg.setTransform(1,0,0,1,0,0);tg.clearRect(0,0,W,300);tg.setTransform(1/k,0,0,1/k,W/2-mid/k,150-(top+150)/k);tg.fillStyle='#fff';tg.textBaseline='middle';
for(const{e,l}of palavras){const b=e.getBoundingClientRect();if(b.bottom<top-40||b.top>top+340)continue;const c=getComputedStyle(e);tg.font=`${c.fontWeight} ${c.fontSize} ${c.fontFamily}`;
for(const[r,p]of l){const q=r.getBoundingClientRect();tg.fillText(p,q.left,q.top+q.height/2)}}tex.needsUpdate=true}
logo=t=>{const H=innerHeight,slot=document.querySelector('.slot').getBoundingClientRect(),end=document.querySelector('.logo3d').getBoundingClientRect(),p=cl(scrollY/(H*1.2),0,1),home=slot.top+scrollY-50;
let y=home+(H*.5-150-home)*p,x=Math.sin(scrollY/420)*innerWidth*.14*p,k=1-.3*p;if(end.top<H){y=end.top-40;x=0;k=1}
cy=cy===null?y:cy+(y-cy)*.09;cx+=(x-cx)*.07;turn+=(spin-turn)*.05;
const T=still?0:t/1000,e=still?1:1-Math.pow(1-cl((t-t0)/2200,0,1),3),top=cy+(still?0:Math.sin(T*1.4)*9);
cv.style.opacity=dlg.open?0:1;cv.style.transform=`translate(${cx}px,${top}px) scale(${k})`;
textoAtras(top,innerWidth/2+cx,k);r.getDrawingBufferSize(U.res.value);
mesh.rotation.set(.12+Math.sin(T*.8)*.14+(1-e)*1.2,-.35+Math.sin(T*.6)*.3+Math.sin(scrollY*.006)*.65+turn+(1-e)*Math.PI*8,Math.sin(T*.5)*.05);
mesh.position.z=-(1-e)*1400;mesh.scale.setScalar(Math.min(1.15,cam.aspect*.95));r.render(sc,cam)}}
// partículas que formam os desenhos
const pc=document.getElementById('pc'),px=pc.getContext('2d');pc.width=600;pc.height=440;
const N=innerWidth<700?3200:4500;
function shapeOf(k){const c=document.createElement('canvas');c.width=600;c.height=440;const g=c.getContext('2d');g.lineWidth=13;g.lineJoin=g.lineCap='round';
const W='#ffffff',B='#2b8cff',st=(d,col=W)=>{g.strokeStyle=col;g.stroke(new Path2D(d))},fl=(d,col=B)=>{g.fillStyle=col;g.fill(new Path2D(d))};
if(k==0){fl('M80 70H360V250H190L120 310V250H80Z');st('M130 130H310 M130 185H260');st('M300 280H520V380H300Z');for(const q of[355,410,465])fl(`M${q} 330a14 14 0 1 0 .1 0Z`,W)}
if(k==1){st('M150 40H450V400H150Z');st('M180 110H420',B);for(const q of[190,265,340]){st(`M${q} 160H${q+55}V300H${q}Z`);fl(`M${q+12} 172H${q+43}V225H${q+12}Z`)}st('M190 350H410',B)}
if(k==2){st('M60 60H540V390H60Z M60 115H540');st('M100 155H300 M100 195H270',B);st('M340 145H500V245H340Z M340 145L500 245 M500 145L340 245');for(const q of[95,240,385])st(`M${q} 280H${q+120}V355H${q}Z`)}
if(k==3){fl('M340 30L180 245H285L245 410L440 175H325Z');st('M340 30L180 245H285L245 410L440 175H325Z')}
if(k==4){g.fillStyle=B;g.font='800 210px Sora,sans-serif';g.textAlign='center';g.fillText('2027',300,370);for(const[a,b]of[[140,100],[300,75],[465,105]])for(let i=0;i<12;i++){const t=i*Math.PI/6;st(`M${a+25*Math.cos(t)} ${b+25*Math.sin(t)}L${a+58*Math.cos(t)} ${b+58*Math.sin(t)}`)}}
const d=g.getImageData(0,0,600,440).data,all=[];for(let y=0;y<440;y+=2)for(let x=0;x<600;x+=2){const i=(y*600+x)*4;if(d[i+3]>128)all.push([x,y,d[i]>150])}
return Array.from({length:N},()=>{const q=all[R()*all.length|0];return[q[0]+R()*5-2.5,q[1]+R()*5-2.5,q[2]]})}
const shapes=[0,1,2,3,4].map(shapeOf),pts=Array.from({length:N},()=>({x:R()*600,y:R()*440,z:R(),k:.04+R()*.07})),steps=$('.step');
function particles(t){const H=innerHeight;let idx=0,form=0;
steps.forEach((s,i)=>{const r=s.getBoundingClientRect(),f=1-Math.abs(r.top+r.height*.5-H*.6)/(H*.62);if(f>form){form=f;idx=i}});
const k=still?1:cl(form*2,0,1),S=shapes[idx];px.clearRect(0,0,600,440);
for(const white of[false,true]){px.fillStyle=white?'#eaf6ff':'#3d9bff';
for(let i=0;i<N;i++){const q=S[i];if(q[2]!==white)continue;const p=pts[i],sp=(1-k)*(1-k);
const tx=q[0]+(p.x-300)*sp*1.6,ty=q[1]+(p.y-220)*sp*1.6;p.cx=p.cx??p.x;p.cy=p.cy??p.y;p.cx+=(tx-p.cx)*(still?1:p.k*1.6);p.cy+=(ty-p.cy)*(still?1:p.k*1.6);
const s=1.4+p.z*2.4;px.fillRect(p.cx+Math.sin(t/350+i)*1.3,p.cy+Math.cos(t/420+i)*1.3,s,s)}}
pc.style.filter='drop-shadow(0 0 8px #2b8cff)'}
// fundo, frase e cartões
const bg=document.getElementById('c'),x=bg.getContext('2d');let D=[];
function size(){bg.width=innerWidth;bg.height=innerHeight;D=Array.from({length:70},(_,i)=>({x:R()*2-1,y:R()*2-1,z:R(),cube:i<30}))}addEventListener('resize',size);size();
const cards=$('.card'),cv=$('.card canvas');cv.forEach(c=>{c.width=300;c.height=400});let said=false;
const fotos=$('.foto');
function frame(t){const s=t/1000,H=innerHeight,W=bg.width,f=document.querySelector('.fly').getBoundingClientRect(),pr=cl(-f.top/(f.height-H),0,1);
x.clearRect(0,0,W,bg.height);
for(const b of D){const z=((b.z-s*.03-scrollY/2500)%1+1)%1+.1,a=W/2+b.x*W*.4/z,c=bg.height/2+b.y*bg.height*.35/z;x.globalAlpha=cl(1.1-z,0,.65);
if(b.cube){const w=18/z,h=7/z,d=5/z;x.fillStyle='#8fcaff';x.fillRect(a,c,w,d);x.fillStyle='#1d64b0';x.fillRect(a,c+d,w,h)}else{x.fillStyle='#bfe3ff';x.fillRect(a,c,1.6/z,1.6/z)}}
if(!said&&words.getBoundingClientRect().top<H*.8){said=true;$('#words span').forEach((e,i)=>setTimeout(()=>e.classList.add('on'),i*110))}
if(!still)cards.forEach((c,i)=>{const d=pr*3-i-.45,k=cl(d*1.3,-1,1),a=Math.abs(k)**3;c.style.transform=`translate3d(${k*a*40}vw,${-k*a*30}vh,${a*(k<0?-900:300)}px) rotateY(${k*a*55+Math.sin(s+i)*7}deg) rotateX(${Math.cos(s*.8+i)*4}deg)`;c.style.boxShadow='-10px 12px 0 #1b4f80,0 30px 60px #000a';c.style.opacity=Math.abs(d)<.9?1-a*.8:0});
cv.forEach((c,i)=>{const g=c.getContext('2d');g.clearRect(0,0,300,400);g.strokeStyle=g.fillStyle='#4da6ff';g.lineWidth=5;
for(let n=0;n<14;n++){const y=n*30+10;if(i==0){g.beginPath();g.moveTo(0,y);g.lineTo(100+n*9,y);g.lineTo(130+n*9,y+25);g.lineTo(300,y+25);g.stroke();g.fillRect((s*90+n*47)%300,y-4,10,8)}
else if(i==1){for(let j=0;j<4;j++)g.fillRect((j*90+n*31+s*40)%340-40,y,45,10)}
else{g.beginPath();for(let q=0;q<=300;q+=10)g.lineTo(q,y+Math.sin(q/45+s*2+n)*14);g.stroke()}}});
if(!still)for(const g of fotos){const b=g.getBoundingClientRect(),k=cl((b.top+b.height/2-H/2)/H,-1,1);g.style.setProperty('--rx',-k*18+'deg');g.style.setProperty('--ry',k*14+'deg');g.style.setProperty('--py',k*-4+'%')}
logo(t);particles(t);catalogo(t);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
const topo=document.querySelector('header'),mostrar=()=>topo.classList.toggle('oculto',scrollY<innerHeight*.6);
addEventListener('scroll',mostrar,{passive:true});mostrar();
// nome desenrolando a partir da logo
if(!still)document.fonts.ready.then(()=>{$('.lema i').forEach((l,i)=>{const b=l.getBoundingClientRect(),dx=innerWidth/2-(b.left+b.width/2);
l.animate([{opacity:0,transform:`translate(${dx}px,-90px) rotateX(-540deg) scale(.2)`},{opacity:1,transform:'none'}],{duration:900,delay:1300+i*45,easing:'cubic-bezier(.2,.9,.3,1.2)',fill:'forwards'})})});
// desenhos de partículas no fundo da entrada
{const hero=document.querySelector('.hero'),c=document.createElement('canvas'),g=c.getContext('2d');c.className='fundo-part';c.setAttribute('aria-hidden','true');hero.prepend(c);
const N=3200,forma=k=>{const o=document.createElement('canvas');o.width=400;o.height=700;const q=o.getContext('2d');q.strokeStyle=q.fillStyle='#fff';q.lineWidth=11;q.lineCap=q.lineJoin='round';const P=d=>q.stroke(new Path2D(d));
if(k==0){P('M145 370C145 310 70 270 70 180a130 130 0 0 1 260 0C330 270 255 310 255 370Z M145 405H255 M150 440H250 M175 475H225 M165 370V260L135 205 M235 370V260L265 205 M135 205L170 235L200 200L230 235L265 205');P('M20 70L55 95 M380 70L345 95 M200 0V25 M5 190H40 M360 190H395')}
if(k==1){P('M165 30H235L245 100L225 125V330H175V125L155 100Z M130 330H270V365H130Z M145 365H255C285 440 285 560 255 650H145C115 560 115 440 145 365Z M175 400V610 M225 400V610')}
if(k==2){P('M90 60H310V640H90Z M90 170H310 M90 530H310 M155 240H245V460H155Z M155 350H245');for(const y of[115,585])P(`M200 ${y-28}a28 28 0 1 0 .1 0 M185 ${y}H215`);q.fillRect(170,260,60,70)}
const d=q.getImageData(0,0,400,700).data,a=[];for(let y=0;y<700;y+=2)for(let x=0;x<400;x+=2)if(d[(y*400+x)*4+3]>128)a.push([x,y]);
return Array.from({length:N},()=>{const p=a[R()*a.length|0];return[p[0]+R()*7-3.5,p[1]+R()*7-3.5]})};
const F=[0,1,2].map(forma),P=Array.from({length:N},()=>({x:R()*400,y:R()*700,v:.035+R()*.06,s:R()}));
const tam=()=>{c.width=innerWidth;c.height=hero.offsetHeight};addEventListener('resize',tam);tam();
const ini=performance.now();
(function anima(t){if(scrollY<c.height){const s=Math.max(0,t-ini),f=F[Math.floor(s/3600)%3],solto=s%3600>3000,e=Math.min(c.width/440,c.height/760),ox=c.width/2-200*e,oy=c.height/2-360*e;
g.clearRect(0,0,c.width,c.height);g.globalCompositeOperation='lighter';
for(let i=0;i<N;i++){const p=P[i],tx=f[i][0]+(solto?(p.s-.5)*260:0),ty=f[i][1]+(solto?Math.sin(i)*130:0);if(!still){p.x+=(tx-p.x)*p.v;p.y+=(ty-p.y)*p.v}else{p.x=f[i][0];p.y=f[i][1]}
g.fillStyle=i%5?'rgba(60,150,255,.75)':'rgba(230,245,255,.85)';const r=1+p.s*1.6;g.fillRect(ox+(p.x+Math.sin(t/500+i)*1.5)*e,oy+(p.y+Math.cos(t/600+i)*1.5)*e,r,r)}}
if(!still)requestAnimationFrame(anima)})(ini)}
