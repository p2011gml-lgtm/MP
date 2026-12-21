const intro=document.getElementById('intro');
const skip=document.getElementById('skip');
function finishIntro(){intro.classList.add('hidden');document.body.classList.remove('locked');setTimeout(()=>intro.remove(),800);}
skip.addEventListener('click',finishIntro);
// GIF duration is ~1.62 s; hold for its complete playback, then reveal the page.
setTimeout(finishIntro,1800);

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const serviceCards=document.querySelectorAll('.service-card');
serviceCards.forEach(card=>card.addEventListener('click',()=>{
  serviceCards.forEach(c=>c.classList.remove('selected'));
  card.classList.add('selected');
  const select=document.getElementById('service');
  select.value=card.dataset.service;
  document.getElementById('orcamento').scrollIntoView({behavior:'smooth'});
  setTimeout(()=>select.focus({preventScroll:true}),650);
}));

const basicServices=['Troca de chuveiro','Troca de tomadas / interruptores','Reparo elétrico simples'];
document.getElementById('quoteForm').addEventListener('submit',e=>{
  e.preventDefault();
  const service=document.getElementById('service').value;
  const name=document.getElementById('name').value.trim();
  const phone=document.getElementById('phone').value.trim();
  const location=document.getElementById('location').value.trim();
  const details=document.getElementById('details').value.trim();
  const number=basicServices.includes(service)?'5574999373023':'557481255678';
  const label=basicServices.includes(service)?'serviços básicos':'serviços especializados';
  const message=`Olá! Gostaria de solicitar um orçamento para a MP — Serviços Gerais de Elétrica.%0A%0A*Serviço:* ${encodeURIComponent(service)}%0A*Nome:* ${encodeURIComponent(name)}%0A*Telefone:* ${encodeURIComponent(phone||'Não informado')}%0A*Localização:* ${encodeURIComponent(location)}%0A*Detalhes:* ${encodeURIComponent(details||'Não informado')}%0A%0A*Atendimento:* ${encodeURIComponent(label)}`;
  window.open(`https://wa.me/${number}?text=${message}`,'_blank','noopener,noreferrer');
});
