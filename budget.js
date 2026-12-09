// CONFIG CENTRAL: confirmar a quantidade de dígitos com o proprietário antes de publicar.
const MP_CONFIG={whatsapp:"557481255678",tagline:"Soluções elétricas sem limites."};
const SERVICES=[
["Quadros de distribuição","Montagem e organização de quadros com disjuntores, barramentos e identificação dos circuitos."],
["Instalações residenciais","Circuitos, tomadas e iluminação para a sua casa, com segurança e acabamento limpo."],
["Instalações industriais","Infraestrutura elétrica, distribuição e equipamentos para ambientes industriais."],
["Sistemas solares","Instalação de painéis fotovoltaicos para gerar a sua própria energia."],
["Automação elétrica","Sistemas automatizados, painéis de controle, sensores e equipamentos conectados."],
["Montagem de painéis elétricos","Painéis de comando e controle montados com componentes bem dimensionados."],
["Manutenção elétrica","Inspeção, ajustes e reparos em instalações e equipamentos elétricos."],
["Iluminação","Projetos e instalação de iluminação para diferentes ambientes e usos."],
["Projetos elétricos","Plantas, diagramas e projetos técnicos para a sua obra ou reforma."],
["Outros serviços elétricos","Precisa de algo diferente? Descreva e veja como podemos ajudar."]];
const D={svc:0,name:"",phone:"",city:"",uf:"",area:"",addr:"",desc:""};
let step=1;const $=id=>document.getElementById(id),bm=$("bm"),bb=$("bb");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const TITLES=["Serviço","Identificação","Localização","Descrição","Revisão","Enviar"];
function save(){bb.querySelectorAll("[data-k]").forEach(e=>D[e.dataset.k]=e.value.trim())}
function open(i){if(i!=null)D.svc=i;step=1;bm.hidden=false;render();document.body.style.overflow="hidden"}
function close(){bm.hidden=true;document.body.style.overflow=""}
function render(){
 $("st").textContent="Etapa "+step+" de 6: "+TITLES[step-1];$("pg").style.width=step/6*100+"%";
 $("bk").style.visibility=step==1?"hidden":"visible";
 $("nx").style.display=step==6?"none":"";
 let h="";
 if(step==1)h='<h3>Qual serviço você precisa?</h3><label>Serviço selecionado<select data-k="svc">'+SERVICES.map((s,i)=>'<option value="'+i+'"'+(i==D.svc?" selected":"")+">"+s[0]+"</option>").join("")+"</select></label>";
 if(step==2)h='<h3>Quem vai receber o contato?</h3><label>Nome completo<input data-k="name" autocomplete="name" value="'+esc(D.name)+'"></label><label>Telefone para contato<input data-k="phone" type="tel" autocomplete="tel" placeholder="(74) 9 0000-0000" value="'+esc(D.phone)+'"></label>';
 if(step==3)h='<h3>Onde será o serviço?</h3><div class="row"><label>Cidade<input data-k="city" value="'+esc(D.city)+'"></label><label>UF<input data-k="uf" maxlength="2" value="'+esc(D.uf)+'"></label></div><label>Bairro ou região<input data-k="area" value="'+esc(D.area)+'"></label><label>Endereço (se necessário)<input data-k="addr" value="'+esc(D.addr)+'"></label>';
 if(step==4)h='<h3>O que você precisa?</h3><label>Explique o serviço e os detalhes<textarea data-k="desc">'+esc(D.desc)+"</textarea></label>";
 if(step==5){const r=[["Serviço",SERVICES[D.svc][0],1],["Nome",D.name,2],["Telefone",D.phone,2],["Local",loc(),3],["Descrição",D.desc||"Não informada",4]];
  h='<h3>Confira seus dados</h3><ul class="rev">'+r.map(x=>"<li><b>"+x[0]+"</b><span>"+esc(x[1])+'</span><button data-go="'+x[2]+'">Editar</button></li>').join("")+"</ul>"}
 if(step==6)h='<div class="ok"><div class="bolt">MP</div><h3>Tudo pronto, '+esc(D.name.split(" ")[0])+'.</h3><p>Ao enviar, o WhatsApp abre com a mensagem organizada. É só confirmar.</p><br><a class="btn" id="send" href="'+link()+'" target="_blank" rel="noopener">Enviar solicitação</a></div>';
 bb.innerHTML='<div class="step">'+h+'<p class="err" id="er"></p></div>';
 const f=bb.querySelector("input,select,textarea");if(f&&step<5)f.focus();
 bb.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{step=+b.dataset.go;render()});
}
const loc=()=>[D.city+(D.uf?"/"+D.uf.toUpperCase():""),D.area,D.addr].filter(Boolean).join(", ");
function link(){
 const m="SOLICITAÇÃO DE ORÇAMENTO — MP\n\nOlá! Gostaria de solicitar um orçamento.\n\nSERVIÇO: "+SERVICES[D.svc][0]+"\n\nNOME: "+D.name+"\n\nTELEFONE: "+D.phone+"\n\nLOCALIZAÇÃO: "+loc()+"\n\nDESCRIÇÃO: "+(D.desc||"Não informada")+"\n\nAguardo o contato. Obrigado!";
 return "https://wa.me/"+MP_CONFIG.whatsapp+"?text="+encodeURIComponent(m)}
function valid(){
 const need={2:[["name","o nome"],["phone","o telefone"]],3:[["city","a cidade"],["uf","o estado"]]}[step]||[];
 for(const [k,t] of need)if(!D[k]){$("er").textContent="Informe "+t+".";return false}
 if(step==2&&D.phone.replace(/\D/g,"").length<10){$("er").textContent="Telefone incompleto: inclua o DDD.";return false}
 return true}
$("nx").onclick=()=>{save();if(!valid())return;step++;render()};
$("bk").onclick=()=>{save();step--;render()};
$("bx").onclick=close;addEventListener("keydown",e=>{if(e.key=="Escape")close()});
bm.addEventListener("click",e=>{if(e.target==bm)close()});
document.querySelectorAll("[data-budget]").forEach(b=>b.onclick=()=>open());
$("wal").href="https://wa.me/"+MP_CONFIG.whatsapp;$("yr").textContent=new Date().getFullYear();
window.MP={open,SERVICES};
