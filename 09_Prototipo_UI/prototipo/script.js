"use strict";
/* ---------- Estado da demonstração (em memória) ---------- */
const STATUS={
 ABERTA:["Aberta","●","#1E40AF"],EM_DIAGNOSTICO:["Em diagnóstico","◐","#6D28D9"],AGUARDANDO_APROVACAO:["Aguardando aprovação","⏳","#B45309"],
 APROVADA:["Aprovada","✔","#166534"],AGUARDANDO_PECAS:["Aguardando peças","▣","#C2410C"],EM_EXECUCAO:["Em execução","⚙","#0B2447"],
 EM_VISTORIA:["Em vistoria","◎","#0F766E"],CONCLUIDA:["Concluída","✔✔","#166534"],ENTREGUE:["Entregue","⚑","#334155"],CANCELADA:["Cancelada","✖","#B91C1C"]};
const ORDER=["ABERTA","EM_DIAGNOSTICO","AGUARDANDO_APROVACAO","APROVADA","EM_EXECUCAO","EM_VISTORIA","CONCLUIDA","ENTREGUE"];
let S;
function init(){S={status:"AGUARDANDO_APROVACAO",pago:false,meioPago:null,diaSel:null,horaSel:null,nota:0,agendado:null,
 defeitos:["Freio dianteiro desgastado"],fiel:true,pedido:0,autorizado:false,orcEnviado:true,
 pecas:[{n:"Pastilha de freio",saldo:6,min:4,res:0},{n:"Disco de freio",saldo:1,min:2,res:0},{n:"Óleo 5W30 (litro)",saldo:3,min:10,res:0}],
 horas:0,log:[],osNova:null,injecaoCert:{Rafael:false,Jorge:true}};}
init();
const $=s=>document.querySelector(s);
const brl=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
function badge(st){const [t,i,c]=STATUS[st];return `<span class="badge" style="color:${c};border-color:${c};background:#fff"><span aria-hidden="true">${i}</span>${t}</span>`}
function msg(tipo,txt){const ic={bloq:"⛔",aviso:"⚠",info:"ℹ",ok:"✔"}[tipo];const lb={bloq:"Bloqueio",aviso:"Aviso",info:"Informação",ok:"Concluído"}[tipo];return `<div class="msg ${tipo}" role="${tipo=="bloq"?"alert":"status"}"><i aria-hidden="true">${ic}</i><div><b>${lb}:</b> ${txt}</div></div>`}
function log(a){const d=new Date();S.log.unshift(`${d.toLocaleTimeString("pt-BR")} · ${a}`)}
function resetDemo(){init();render()}
/* ---------- Regras ---------- */
function validaCPF(c){c=c.replace(/\D/g,"");if(c.length!=11||/^(\d)\1+$/.test(c))return false;for(let t=9;t<11;t++){let s=0;for(let i=0;i<t;i++)s+=c[i]*(t+1-i);let d=(s*10)%11%10;if(d!=c[t])return false}return true}
function validaPlaca(p){return /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/.test(p.toUpperCase().replace(/[^A-Z0-9]/g,""))}
const MO=800;
function totalPecas(){return 220}
function calcOrc(){const total=MO+totalPecas();const fid=S.fiel?0.10*MO:0;let ped=0,bloq=false;
 if(S.pedido>10&&!S.autorizado){bloq=true}else if(S.pedido>0){ped=Math.min(S.pedido,20)/100*total}
 const desc=Math.max(fid,ped);return{total,desc,final:total-Math.min(desc,0.2*total),fid,ped,bloq}}
/* ---------- Roteamento ---------- */
function go(h){location.hash=h}
window.addEventListener("hashchange",render);
function render(){const h=(location.hash||"#app/inicio").slice(1);const [ctx,tela]=h.split("/");
 $("#tApp").setAttribute("aria-pressed",ctx=="app");$("#tSite").setAttribute("aria-pressed",ctx=="site");
 $("#stat").textContent="OS #1042 · "+STATUS[S.status][0];
 $("#stage").innerHTML=ctx=="site"?siteShell(tela):appShell(tela);}
/* ---------- APP ---------- */
const APPNAV=[["inicio","Início"],["minhas-os","Minhas OS"],["perfil","Perfil"]];
function appShell(t){const titles={inicio:"Início",agendar:"Agendar visita","minhas-os":"Minhas OS",detalhes:"Detalhes da OS",orcamento:"Orçamento",pagamento:"Pagamento",avaliacao:"Avaliação",perfil:"Perfil"};
 const nav=APPNAV.map(([k,l])=>`<button ${(k==t||(k=="minhas-os"&&["detalhes","orcamento","pagamento","avaliacao"].includes(t)))?'aria-current="page"':''} onclick="go('app/${k}')">${l}</button>`).join("");
 return `<div class="phone"><div class="bar">OficinaTech · ${titles[t]||"Início"}</div><div class="body">${APP[t]?APP[t]():APP.inicio()}</div><nav aria-label="Menu inferior">${nav}</nav></div>`}
const APP={
inicio(){return `<h1>Olá, Mariana!</h1><p class="sub">Honda Fit · 2018</p>
<div class="card"><b>OS #1042</b><br>${badge(S.status)}<p class="small">Última atualização: hoje, 14:32</p>
<button class="btn alt" onclick="go('app/detalhes')">Acompanhar OS</button></div>
${S.status=="AGUARDANDO_APROVACAO"?msg("aviso","Seu orçamento aguarda resposta. Responda em até 5 dias úteis, senão a OS será cancelada.")+`<button class="btn or" onclick="go('app/orcamento')">Ver orçamento</button>`:""}
<button class="btn" onclick="go('app/agendar')">Agendar visita</button>
<button class="btn alt" onclick="go('app/orcamento')">Ver orçamentos</button>
${S.status=="CONCLUIDA"?`<button class="btn or" onclick="go('app/pagamento')">Pagar OS</button>`:""}
${S.agendado?msg("ok","Visita agendada para "+S.agendado+"."):""}`},
agendar(){const dias=[["Seg","15"],["Ter","16"],["Qua","17"],["Qui","18"],["Sex","19"],["Sáb","20"]];
 const ocup={"15":["09:00","14:00"],"16":["08:00","10:00","11:00"],"17":["09:00"],"18":[],"19":["07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00"],"20":["07:00","08:00"]};
 const horas=["07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00"];
 let h=`<h1>Agendar visita</h1><p class="sub">1. Veículo · 2. Data · 3. Horário</p><label>Veículo</label><select><option>Honda Fit · ABC1D23</option></select>
 <label>Escolha a data (dezembro)</label><div class="days">${dias.map(d=>`<button class="day ${S.diaSel==d[1]?"sel":""}" onclick="S.diaSel='${d[1]}';S.horaSel=null;render()">${d[0]}<br>${d[1]}</button>`).join("")}</div>`;
 if(S.diaSel){const oc=ocup[S.diaSel];const livres=horas.filter(x=>!oc.includes(x));
  h+=`<label>Horários (expediente das 7h às 19h)</label>`;
  if(!livres.length)h+=msg("info","Não há horários livres neste dia. Tente outro dia.");
  h+=`<div class="slots">${horas.map(x=>`<button class="slot ${S.horaSel==x?"sel":""}" ${oc.includes(x)?"disabled aria-label='"+x+" ocupado'":""} onclick="S.horaSel='${x}';render()">${x}</button>`).join("")}</div>
  <p class="small">Horários ocupados aparecem riscados e não podem ser escolhidos.</p>`}
 h+=`<button class="btn or" ${S.diaSel&&S.horaSel?"":"disabled"} onclick="S.agendado=S.diaSel+'/12 às '+S.horaSel;log('Agendamento '+S.agendado);go('app/inicio')">Confirmar agendamento</button>`;return h},
"minhas-os"(){return `<h1>Minhas OS</h1><div class="card"><b>OS #1042 · Honda Fit</b><br>${badge(S.status)}<button class="btn alt" onclick="go('app/detalhes')">Ver detalhes</button></div><div class="card"><b>OS #0987 · Honda Fit</b><br>${badge("ENTREGUE")}<p class="small">Troca de óleo · nota 5</p></div>`},
detalhes(){const idx=S.status=="CANCELADA"?-1:ORDER.indexOf(S.status==="AGUARDANDO_PECAS"?"APROVADA":S.status);
 const steps=["Recebimento do veículo","Diagnóstico","Orçamento","Aprovação","Execução do serviço","Vistoria final","Concluída","Entregue"];const map=[0,1,2,3,4,5,6,7];
 const cur=({ABERTA:0,EM_DIAGNOSTICO:1,AGUARDANDO_APROVACAO:2,APROVADA:3,AGUARDANDO_PECAS:3,EM_EXECUCAO:4,EM_VISTORIA:5,CONCLUIDA:6,ENTREGUE:7})[S.status];
 return `<h1>OS #1042 · Honda Fit</h1>${badge(S.status)}
 ${S.status=="CANCELADA"?msg("bloq","Esta OS foi cancelada."):`<ul class="tl">${steps.map((s,i)=>`<li data-i="${i+1}" class="${i<cur?"done":i==cur?"now":""}">${s}${i<cur?" ✔":i==cur?" (agora)":""}</li>`).join("")}</ul>`}
 <p class="small">Última atualização: hoje, 14:32 (atualiza em até 3 s)</p>
 <button class="btn alt" onclick="go('app/orcamento')">Ver orçamento</button>
 ${S.status=="CONCLUIDA"?`<button class="btn or" onclick="go('app/pagamento')">Pagar OS</button>`:""}
 ${["APROVADA","EM_EXECUCAO","EM_VISTORIA"].includes(S.status)?`<button class="btn alt" onclick="avancar()">Simular próxima etapa (demonstração)</button>`:""}
 ${S.status=="ENTREGUE"?`<button class="btn or" onclick="go('app/avaliacao')">Avaliar o serviço</button>`:""}`},
orcamento(){const o=calcOrc();const pend=S.status=="AGUARDANDO_APROVACAO";
 return `<h1>Orçamento · OS #1042</h1><p class="sub">Válido por 5 dias úteis</p>
 <div class="card"><b>Diagnóstico</b><br>${S.defeitos.map(d=>"• "+d).join("<br>")}</div>
 <table><tr><th>Item</th><th>Valor</th></tr><tr><td>Pastilha de freio (2)</td><td>${brl(120)}</td></tr><tr><td>Disco de freio (1)</td><td>${brl(100)}</td></tr><tr><td>Mão de obra</td><td>${brl(MO)}</td></tr><tr><td>Desconto</td><td>− ${brl(Math.min(o.desc,0.2*o.total))}</td></tr></table>
 <p class="tot">TOTAL: ${brl(o.final)}</p>
 ${S.fiel?msg("info","Desconto de fidelidade: 10% aplicado à mão de obra."):""}
 ${pend?`<button class="btn or" onclick="decide(true)">Aprovar orçamento</button><button class="btn alt" onclick="decide(false)">Não aprovar</button>`:msg("info","Decisão registrada: "+(S.status=="CANCELADA"?"não aprovado":"aprovado")+".")}`},
pagamento(){if(S.status!="CONCLUIDA"&&!S.pago)return `<h1>Pagamento</h1>`+msg("aviso","A OS ainda não foi concluída. O pagamento fica disponível quando o serviço terminar.")+`<button class="btn alt" onclick="go('app/detalhes')">Ver andamento</button>`;
 if(S.pago)return `<h1>Pagamento</h1>`+msg("ok","Pagamento confirmado por "+S.meioPago+". Comprovante enviado por WhatsApp.")+`<button class="btn or" onclick="go('app/inicio')">Voltar ao início</button>`;
 return `<h1>Pagamento</h1><p class="sub">OS #1042 · Total ${brl(calcOrc().final)}</p><label>Forma de pagamento</label>
 ${["Pix","Cartão","Boleto"].map(m=>`<label style="font-weight:500"><input type="radio" name="m" value="${m}" style="width:auto;min-height:0;margin-right:8px"> ${m}</label>`).join("")}
 <div id="pm"></div><button class="btn or" onclick="pagar()">Continuar para pagamento</button>
 <button class="btn alt" onclick="pagar(true)">Simular recusa do gateway</button><p class="small">Confirmação após o retorno do gateway.</p>`},
avaliacao(){return `<h1>Como foi seu atendimento?</h1><p class="sub">Escolha uma nota de 1 a 5</p><div class="stars">${[1,2,3,4,5].map(n=>`<button class="${S.nota>=n?"on":""}" aria-label="Nota ${n}" onclick="S.nota=${n};render()">★</button>`).join("")}</div><label>Comentário (opcional)</label><textarea rows="3"></textarea>
 <button class="btn or" ${S.nota?"":"disabled"} onclick="log('Avaliação '+S.nota);alert('Obrigado pela avaliação!');go('app/inicio')">Enviar avaliação</button>`},
perfil(){return `<h1>Perfil</h1><div class="card"><b>Mariana Souza</b><br>Honda Fit · ABC1D23<br><span class="small">Canal de aviso preferido:</span><select><option>WhatsApp</option><option>E-mail</option><option>SMS</option></select></div><button class="btn alt">Sair</button>`}
};
function decide(ok){const old=S.status;if(ok){S.status="APROVADA";log("Orçamento aprovado");const f=S.pecas[1];if(f.saldo<1){S.status="AGUARDANDO_PECAS"}else{S.status="EM_EXECUCAO"}}else{S.status="CANCELADA";log("Orçamento reprovado")}go('app/detalhes')}
function avancar(){const nx={APROVADA:"EM_EXECUCAO",EM_EXECUCAO:"EM_VISTORIA",EM_VISTORIA:"CONCLUIDA"};if(!nx[S.status])return;S.status=nx[S.status];log("Status → "+STATUS[S.status][0]);render()}
function pagar(recusa){const m=document.querySelector("input[name=m]:checked");if(!m){$("#pm").innerHTML=msg("bloq","Escolha uma forma de pagamento para continuar.");return}
 if(recusa){$("#pm").innerHTML=msg("bloq","Pagamento não concluído. Tente outra forma de pagamento. A OS continua aberta.");return}
 S.pago=true;S.meioPago=m.value;log("Pagamento confirmado ("+m.value+")");render()}
/* ---------- SITE ---------- */
const SNAV=[["painel","Painel"],["abrir-os","Abrir OS"],["orcamento-site","Diagnóstico e orçamento"],["estoque","Estoque"],["equipe","Equipe e horas"],["entrega","Pagamento e entrega"]];
function siteShell(t){t=t||"painel";return `<div class="site"><div class="side" role="navigation" aria-label="Menu lateral">${SNAV.map(([k,l])=>`<button ${k==t?'aria-current="page"':''} onclick="go('site/${k}')">${l}</button>`).join("")}</div><div class="main">${(SITE[t]||SITE.painel)()}</div></div>`}
const SITE={
painel(){const abertas=1;return `<h1>Painel da oficina</h1><p class="sub">Visão geral · perfil: Atendente</p>
<div class="row"><div class="card"><div class="kpi">${abertas}</div>OS abertas</div><div class="card"><div class="kpi">${S.status=="AGUARDANDO_APROVACAO"?1:0}</div>Aguardando aprovação</div><div class="card"><div class="kpi">${["EM_EXECUCAO","EM_VISTORIA"].includes(S.status)?1:0}</div>Em execução</div><div class="card"><div class="kpi">${S.status=="AGUARDANDO_PECAS"?1:0}</div>Aguardando peças</div></div>
${S.pecas.filter(p=>p.saldo<p.min).map(p=>msg("aviso",`Estoque abaixo do mínimo: ${p.n} (saldo ${p.saldo}, mínimo ${p.min}).`)).join("")}
${S.status=="AGUARDANDO_APROVACAO"?msg("aviso","OS #1042: orçamento vence em 4 dias úteis."):""}
<div class="row" style="max-width:640px"><button class="btn or" onclick="go('site/abrir-os')">Nova OS</button><button class="btn alt" onclick="go('site/estoque')">Ver estoque</button></div>
<h2>Registro de auditoria</h2><div class="card small">${S.log.length?S.log.map(l=>l+"<br>").join(""):"Nenhuma ação registrada ainda."}</div>`},
"abrir-os"(){if(S.osNova)return `<h1>Abertura da OS</h1>`+msg("ok","OS #"+S.osNova+" aberta com status Aberta. Dados gravados e ação registrada no log.")+`<button class="btn alt inl" onclick="S.osNova=null;render()">Abrir outra OS</button>`;
 return `<h1>Abertura da OS</h1><p class="sub">Atendente · RN10: CPF e placa são validados</p><div id="f" style="max-width:640px">
 <label for="cpf">CPF do cliente</label><input id="cpf" value="" placeholder="000.000.000-00" onblur="chk()">
 <div id="ecpf"></div><label for="placa">Placa do veículo</label><input id="placa" placeholder="ABC1D23" onblur="chk()"><div id="eplaca"></div>
 <label for="queixa">Queixa relatada</label><textarea id="queixa" rows="3"></textarea>
 <label>Fotos da chegada (até 10)</label><button class="btn alt inl" type="button" onclick="this.textContent='2 fotos anexadas (simulação)'">Anexar arquivos</button>
 <div id="eg"></div><div class="row"><button class="btn or" onclick="salvarOS()">Salvar OS</button><button class="btn alt" onclick="go('site/painel')">Cancelar</button></div></div>
 <p class="small">Dica para teste: CPF 529.982.247-25 e placa ABC1D23 são válidos.</p>`},
"orcamento-site"(){const o=calcOrc();return `<h1>Diagnóstico e orçamento</h1><p class="sub">OS #1042 · Honda Fit · Mariana Souza</p><div style="max-width:760px">
 <div class="card"><b>Defeitos encontrados</b><br>${S.defeitos.length?S.defeitos.map((d,i)=>`• ${d} <button class="btn alt inl" style="padding:4px 10px;min-height:32px" onclick="S.defeitos.splice(${i},1);render()">remover</button><br>`).join(""):'<span class="small">Nenhum defeito registrado.</span>'}
 <label for="nd">Novo defeito</label><div class="row"><input id="nd"><button class="btn alt" onclick="addDef()">Adicionar defeito</button></div></div>
 <table><tr><th>Item</th><th>Valor</th></tr><tr><td>Peças (pastilha ×2, disco ×1)</td><td>${brl(220)}</td></tr><tr><td>Mão de obra</td><td>${brl(MO)}</td></tr></table>
 <div class="row"><div><label for="ped">Desconto pedido (%)</label><input id="ped" type="number" min="0" max="20" value="${S.pedido}" onchange="S.pedido=+this.value;S.autorizado=false;render()"></div>
 <div><label><input type="checkbox" ${S.fiel?"checked":""} style="width:auto;min-height:0" onchange="S.fiel=this.checked;render()"> Cliente fiel (5+ serviços)</label></div></div>
 ${S.pedido>20?msg("bloq","O teto de desconto é 20%. Informe um valor até 20%."):""}
 ${o.bloq?msg("bloq","Desconto acima de 10% precisa de autorização do gerente. Peça a autorização ou reduza o desconto.")+`<button class="btn alt inl" onclick="S.autorizado=true;log('Gerente autorizou desconto de '+S.pedido+'%');render()">Gerente autoriza (simulação)</button>`:""}
 ${S.autorizado&&S.pedido>10?msg("info","Desconto de "+S.pedido+"% autorizado pelo gerente."):""}
 <p>Desconto aplicado: <b>− ${brl(Math.min(o.desc,0.2*o.total))}</b> (os descontos não se somam; vale o maior)</p><p class="tot">TOTAL: ${brl(o.final)}</p>
 <button class="btn or inl" onclick="gerarOrc()">Gerar orçamento</button><div id="eo"></div></div>`},
estoque(){return `<h1>Estoque e fornecedores</h1><p class="sub">Almoxarife</p><table><tr><th>Peça</th><th>Saldo</th><th>Mínimo</th><th>Situação</th><th></th></tr>
 ${S.pecas.map((p,i)=>`<tr><td>${p.n}</td><td>${p.saldo}</td><td>${p.min}</td><td>${p.saldo<p.min?'<span class="badge" style="color:#C2410C;border-color:#C2410C">⚠ Abaixo do mínimo</span>':'<span class="badge" style="color:#166534;border-color:#166534">✔ Normal</span>'}</td><td><button class="btn alt inl" style="padding:6px 12px;min-height:36px;margin:0" onclick="solic(${i})">Solicitar compra</button></td></tr>`).join("")}</table><div id="ec"></div>
 <p class="small">Reservas vinculadas à OS aprovada são feitas automaticamente. Sem saldo, a OS fica em Aguardando peças.</p>`},
equipe(){return `<h1>Equipe e horas</h1><p class="sub">Mecânico-chefe</p><div style="max-width:640px"><div class="card"><label for="mec">Atribuir serviço de injeção eletrônica a</label><select id="mec"><option>Rafael (sem certificação)</option><option>Jorge (certificado)</option></select><button class="btn alt inl" onclick="atrib()">Atribuir</button><div id="ea"></div></div>
 <div class="card"><label for="hh">Registrar horas na OS #1042</label><input id="hh" type="number" min="0" step="0.5" value="${S.horas}"><button class="btn alt inl" onclick="S.horas=+$('#hh').value;log('Horas registradas: '+S.horas);render()">Registrar horas</button><p class="small">Comissão = percentual sobre a mão de obra, dividido pelas horas de cada mecânico na OS (regra a confirmar com o Seu Marcos).</p></div></div>`},
entrega(){return `<h1>Pagamento e entrega</h1><p class="sub">OS #1042 · ${STATUS[S.status][0]}</p><div style="max-width:640px">
 <div class="card">Pagamento: ${S.pago?"<b>confirmado ("+S.meioPago+")</b>":"<b>pendente</b>"}<br>Status da OS: ${badge(S.status)}</div>
 <button class="btn or inl" onclick="encerrar()">Registrar entrega e encerrar OS</button><div id="ee"></div></div>`}
};
function chk(){const c=$("#cpf"),p=$("#placa");if(!c)return true;let ok=true;
 const okc=!c.value||validaCPF(c.value);const okp=!p.value||validaPlaca(p.value);
 $("#ecpf").innerHTML=okc?"":msg("bloq","CPF inválido. Confira os 11 números e tente de novo.");c.classList.toggle("bad",!okc);
 $("#eplaca").innerHTML=okp?"":msg("bloq","Placa inválida. Use o formato ABC1D23 ou ABC1234.");p.classList.toggle("bad",!okp);return okc&&okp}
function salvarOS(){const c=$("#cpf").value,p=$("#placa").value;const okc=validaCPF(c),okp=validaPlaca(p);
 if(!c||!p||!$("#queixa").value||!okc||!okp){chk();let m="";if(!c||!okc)m="CPF";else if(!p||!okp)m="placa";else m="queixa";
  $("#eg").innerHTML=msg("bloq","Não foi possível salvar. Corrija o campo: "+m+".");(m=="CPF"?$("#cpf"):m=="placa"?$("#placa"):$("#queixa")).focus();return}
 S.osNova=1043;log("OS #1043 aberta (Atendente)");render()}
function addDef(){const v=$("#nd").value.trim();if(!v)return;S.defeitos.push(v);log("Defeito registrado: "+v);render()}
function gerarOrc(){if(!S.defeitos.length){$("#eo").innerHTML=msg("bloq","Falta o diagnóstico. Registre os defeitos encontrados antes de gerar o orçamento.");return}
 const o=calcOrc();if(o.bloq||S.pedido>20){$("#eo").innerHTML=msg("bloq","Resolva o desconto acima antes de gerar o orçamento.");return}
 S.orcEnviado=true;log("Orçamento enviado por WhatsApp");$("#eo").innerHTML=msg("ok","Orçamento gerado e enviado ao cliente por WhatsApp. Prazo de resposta: 5 dias úteis.")}
function solic(i){$("#ec").innerHTML=msg("info","Solicitação de compra de "+S.pecas[i].n+" enviada ao gerente para aprovação.");log("Compra solicitada: "+S.pecas[i].n)}
function atrib(){const v=$("#mec").value;$("#ea").innerHTML=v.startsWith("Rafael")?msg("bloq","Rafael não tem certificação de injeção eletrônica. Escolha um mecânico certificado."):msg("ok","Serviço atribuído a Jorge.")}
function encerrar(){if(!S.pago){$("#ee").innerHTML=msg("bloq","A OS não pode ser encerrada sem pagamento confirmado. Aguarde o pagamento ou peça autorização do gerente.");return}
 if(S.horas<=0){$("#ee").innerHTML=msg("bloq","Faltam horas registradas. Registre as horas de cada mecânico antes de encerrar.");return}
 S.status="ENTREGUE";log("Entrega registrada, OS #1042 encerrada");render()}
if(!location.hash)location.hash="app/inicio";render();
