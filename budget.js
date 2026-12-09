(() => {
 const services=['Quadros de distribuição','Instalações residenciais','Instalações industriais','Sistemas solares','Automação elétrica','Montagem de painéis elétricos','Manutenção elétrica','Iluminação','Projetos elétricos','Outros serviços elétricos'];
 const data={service:'',name:'',phone:'',city:'',state:'BA',region:'',address:'',description:''};
 let step=0;
 const overlay=document.getElementById('budgetOverlay'), stage=document.getElementById('budgetStep');
 const title=document.getElementById('budgetTitle'), subtitle=document.getElementById('budgetSubtitle');
 const progress=document.getElementById('progressBar'), stepLabel=document.getElementById('stepLabel'), percent=document.getElementById('progressPercent');
 const back=document.getElementById('budgetBack'), next=document.getElementById('budgetNext'), toast=document.getElementById('toast');
 const titles=[['VAMOS COMEÇAR','PELO SERVIÇO.'],['QUEM ESTÁ','FALANDO?'],['ONDE SERÁ','O SERVIÇO?'],['CONTE MAIS','SOBRE O PROJETO.'],['CONFIRA','OS DETALHES.'],['PRONTO PARA','ENVIAR.']];
 const subs=['Escolha a solução que melhor representa o que você precisa.','Informe seus dados para que possamos retornar seu contato.','Conte onde o serviço deverá ser realizado.','Descreva sua necessidade. Quanto mais detalhes, melhor.','Confira as informações antes de abrir o WhatsApp.','Sua solicitação será aberta em uma conversa do WhatsApp.'];
 function notify(msg){toast.textContent=msg;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600);}
 function open(service=''){data.service=service||data.service;step=0;overlay.classList.add('open');overlay.setAttribute('aria-hidden','false');document.body.classList.add('locked');render();}
 function close(){overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');document.body.classList.remove('locked');}
 function field(label,key,placeholder='',type='text',full=false){return `<div class="field ${full?'full':''}"><label for="f-${key}">${label}</label><input id="f-${key}" name="${key}" type="${type}" placeholder="${placeholder}" value="${esc(data[key])}" autocomplete="${key==='name'?'name':key==='phone'?'tel':'off'}"></div>`;}
 function esc(v){return String(v||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
 function render(){
  title.innerHTML=titles[step][0]+'<br><em>'+titles[step][1]+'</em>';subtitle.textContent=subs[step];
  stepLabel.textContent=`ETAPA ${String(step+1).padStart(2,'0')} / 06`;percent.textContent=Math.round((step+1)/6*100)+'%';progress.style.width=((step+1)/6*100)+'%';
  back.disabled=step===0;next.innerHTML=step===5?'ENVIAR SOLICITAÇÃO <span>↗</span>':'CONTINUAR <span>→</span>';
  if(step===0){stage.innerHTML='<div class="choice-grid">'+services.map(s=>`<button class="choice ${data.service===s?'selected':''}" data-choice="${esc(s)}"><span>${esc(s)}</span><small>SELECIONAR</small></button>`).join('')+'</div>';stage.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{data.service=b.dataset.choice;render();});}
  if(step===1){stage.innerHTML='<div class="field-grid">'+field('NOME COMPLETO','name','Como podemos chamar você?','text',true)+field('TELEFONE PARA CONTATO','phone','(00) 00000-0000','tel',true)+'</div>';bindFields();}
  if(step===2){stage.innerHTML='<div class="field-grid">'+field('CIDADE','city','Sua cidade')+field('ESTADO','state','Ex.: BA')+field('BAIRRO OU REGIÃO','region','Bairro ou região')+field('ENDEREÇO (SE NECESSÁRIO)','address','Rua, número, referência','text',true)+'</div>';bindFields();}
  if(step===3){stage.innerHTML=`<div class="field-grid"><div class="field full"><label for="f-description">DESCRIÇÃO DO SERVIÇO</label><textarea id="f-description" placeholder="Explique o que precisa, dimensões, quantidade, objetivo ou outras informações importantes...">${esc(data.description)}</textarea></div></div>`;bindFields();}
  if(step===4){const rows=[['SERVIÇO',data.service],['NOME',data.name],['TELEFONE',data.phone],['CIDADE',data.city],['ESTADO',data.state],['BAIRRO / REGIÃO',data.region],['ENDEREÇO',data.address||'Não informado'],['DESCRIÇÃO',data.description]];stage.innerHTML='<div class="review-list">'+rows.map(r=>`<div class="review-row"><b>${r[0]}</b><span>${esc(r[1]||'—')}</span></div>`).join('')+'</div>';}
  if(step===5){stage.innerHTML='<div class="review-list"><div class="review-row"><b>STATUS</b><span>Solicitação pronta para ser aberta no WhatsApp.</span></div><div class="review-row"><b>PRÓXIMO PASSO</b><span>O WhatsApp abrirá com a mensagem preenchida. Revise e toque em enviar dentro do aplicativo.</span></div></div>';}
 }
 function bindFields(){stage.querySelectorAll('input,textarea').forEach(el=>el.addEventListener('input',()=>data[el.name||el.id.replace('f-','')]=el.value));}
 function valid(){
  if(step===0&&!data.service){notify('Selecione um serviço para continuar.');return false;}
  if(step===1&&(!data.name.trim()||!data.phone.trim())){notify('Preencha seu nome e telefone.');return false;}
  if(step===2&&(!data.city.trim()||!data.state.trim())){notify('Informe pelo menos cidade e estado.');return false;}
  if(step===3&&!data.description.trim()){notify('Conte um pouco sobre o serviço que precisa.');return false;}
  return true;
 }
 function send(){
  // Número centralizado. CONFIRMAR COM O PROPRIETÁRIO antes de publicar o link definitivo.
  const WHATSAPP_NUMBER='557481255678';
  const location=[data.city,data.state,data.region,data.address].filter(Boolean).join(', ');
  const message=`SOLICITAÇÃO DE ORÇAMENTO — MP\n\nOlá! Gostaria de solicitar um orçamento.\n\nSERVIÇO: ${data.service}\n\nNOME: ${data.name}\n\nTELEFONE: ${data.phone}\n\nLOCALIZAÇÃO: ${location}\n\nDESCRIÇÃO: ${data.description}\n\nAguardo o contato. Obrigado!`;
  // O número foi mantido exatamente como informado, mas o link não é ativado até confirmação.
  notify('Confirme o número de WhatsApp da empresa antes de ativar o envio.');
  const url='https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(message);
  const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.style.display='none';document.body.appendChild(a);
  // Prevent opening with an unconfirmed destination. Enable after number verification:
  // a.click();
  a.remove();
 }
 document.querySelectorAll('[data-open-budget]').forEach(b=>b.addEventListener('click',()=>open()));
 document.querySelectorAll('.select-service').forEach(b=>b.addEventListener('click',()=>open(b.closest('.service-card').dataset.service)));
 document.getElementById('closeBudget').addEventListener('click',close);
 overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
 back.addEventListener('click',()=>{if(step>0){step--;render();}});
 next.addEventListener('click',()=>{if(!valid())return;if(step<5){step++;render();}else send();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('open'))close();});
 window.MPBudget={open};
})();