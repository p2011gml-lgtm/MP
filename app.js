const intro = document.getElementById('intro');
const canvas = document.getElementById('fx');
const ctx = canvas.getContext('2d');
const skip = document.getElementById('skip');
let w, h, dpr, particles = [], bolts = [], running = true, raf;
const rand=(a,b)=>Math.random()*(b-a)+a;
function resize(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0)}
addEventListener('resize',resize);resize();

function makeBolt(x1,y1,x2,y2,depth=0,spread=1){
  const points=[{x:x1,y:y1}];const steps=Math.max(8,Math.floor((y2-y1)/22));
  for(let i=1;i<steps;i++){const t=i/steps;points.push({x:x1+(x2-x1)*t+rand(-24,24)*spread,y:y1+(y2-y1)*t})}
  points.push({x:x2,y:y2});return points;
}
function drawBolt(points,alpha=1,width=3){
  ctx.save();ctx.globalCompositeOperation='screen';ctx.lineJoin='round';ctx.lineCap='round';
  for(const [color,lineWidth,blur,a] of [['#b87513',width*5,24,.24],['#ffd45b',width*2.2,12,.65],['#fffbe4',width,3,1]]){
    ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.strokeStyle=color;ctx.lineWidth=lineWidth;ctx.shadowColor=color;ctx.shadowBlur=blur;ctx.globalAlpha=alpha*a;ctx.stroke();
  }ctx.restore();
}
function spawnBurst(x,y,count=95){for(let i=0;i<count;i++){const a=rand(0,Math.PI*2),s=rand(1,8);particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rand(35,90),max:90,size:rand(1,3.5)})}}
function drawParticles(){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.vx*=.985;p.vy=p.vy*.985+.045;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=Math.random()>.25?'#ffc744':'#fff1a8';ctx.shadowColor='#ffb21e';ctx.shadowBlur=12;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();if(p.life<=0)particles.splice(i,1)}ctx.restore()}
let phase=0,start=performance.now(),impactAt=0,boltPoints=[];
function animate(now){
 if(!running)return;ctx.clearRect(0,0,w,h);const t=now-start;
 if(t<2100){
   const x=w*.5+Math.sin(t*.004)*w*.012;
   boltPoints=makeBolt(x,-30,w*.5+rand(-12,12),h*.69,0,1.2);
   drawBolt(boltPoints,.9+Math.sin(t*.04)*.1,3.2);
   if(Math.random()<.22){const branch=makeBolt(x+rand(-20,20),rand(h*.2,h*.48),x+rand(-150,150),rand(h*.45,h*.65),1,1.7);drawBolt(branch,.65,1.1)}
 }else if(t<2600){
   if(!impactAt){impactAt=now;intro.classList.add('hit');spawnBurst(w*.5,h*.72,190)}
   const fade=Math.max(0,1-(t-2100)/500);drawBolt(makeBolt(w*.5,h*.12,w*.5,h*.69),fade,3.5);
 }else if(t<3900){
   if(!intro.classList.contains('logo-show')){intro.classList.add('logo-show');spawnBurst(w*.5,h*.7,110)}
   if(Math.random()<.12){const b=makeBolt(w*.5+rand(-190,190),h*.65+rand(-30,50),w*.5+rand(-230,230),h*.78+rand(-50,50));drawBolt(b,.45,1)}
 }else if(t>6100){finishIntro()}
 drawParticles();raf=requestAnimationFrame(animate)
}
function finishIntro(){if(!running)return;running=false;cancelAnimationFrame(raf);intro.classList.add('done');setTimeout(()=>intro.remove(),1200)}
skip.addEventListener('click',finishIntro);
raf=requestAnimationFrame(animate);

document.getElementById('quoteForm').addEventListener('submit',e=>{
 e.preventDefault();
 const kind=document.getElementById('kind').value;
 const service=document.getElementById('service').value.trim();
 const details=document.getElementById('details').value.trim();
 if(!kind||!service)return;
 const number=kind==='simple'?'5574999373023':'5574812555678';
 const category=kind==='simple'?'Serviço simples':'Projeto ou serviço de maior porte';
 const msg=`Olá! Gostaria de solicitar um orçamento.%0A%0ACategoria: ${encodeURIComponent(category)}%0AServiço: ${encodeURIComponent(service)}%0ADetalhes: ${encodeURIComponent(details||'Não informado')}`;
 window.open(`https://wa.me/${number}?text=${msg}`,'_blank','noopener');
});
