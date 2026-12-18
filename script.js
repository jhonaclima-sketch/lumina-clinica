
var WA="5542999999999";
var money=function(v){return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})};
var treatments=[
{id:"t1",cat:"Facial",name:"Limpeza de Pele LUMINA",price:189,dur:"75 min",img:"facial.webp",desc:"Limpeza profunda com extração delicada, máscara de orquídea e massagem facial relaxante.",points:["Avaliação da pele incluída","Extração sem marcas","Máscara calmante de orquídea"]},
{id:"t2",cat:"Facial",name:"Peeling de Orquídea",price:329,dur:"60 min",img:"gota.webp",desc:"Renovação celular suave que devolve viço e uniformidade, sem descamar em excesso.",points:["Ideal para manchas leves","Sem tempo de recuperação","Brilho imediato"]},
{id:"t3",cat:"Facial",name:"Hidratação Profunda",price:249,dur:"60 min",img:"creme.webp",desc:"Infusão de ácido hialurônico e ceramidas para pele macia, luminosa e viçosa.",points:["Para peles secas e sensíveis","Efeito glow na hora","Massagem com pedras frias"]},
{id:"t4",cat:"Tecnologia",name:"Laser Fracionado Suave",price:599,dur:"50 min",img:"tecnologia.webp",desc:"Estímulo de colágeno com tecnologia de luz para textura, poros e linhas finas.",points:["Protocolo personalizado","Resultados progressivos","Acompanhamento pós-sessão"]},
{id:"t5",cat:"Tecnologia",name:"Radiofrequência Facial",price:399,dur:"45 min",img:"tecnologia.webp",desc:"Firmeza e contorno com calor controlado que ativa o colágeno natural da pele.",points:["Sem agulhas","Efeito lifting imediato","Indicado a partir dos 30"]},
{id:"t6",cat:"Corporal",name:"Drenagem Linfática",price:169,dur:"60 min",img:"drenagem.webp",desc:"Manobras suaves que desincham, relaxam e melhoram a circulação do corpo todo.",points:["Alívio do inchaço","Relaxamento profundo","Óleo de orquídea morno"]},
{id:"t7",cat:"Corporal",name:"Massagem Modeladora",price:199,dur:"60 min",img:"drenagem.webp",desc:"Técnica vigorosa para contorno corporal e redução da sensação de peso.",points:["Foco em abdômen e pernas","Ativação circulatória","Pacotes com desconto"]},
{id:"t8",cat:"Facial",name:"Ritual Noiva LUMINA",price:549,dur:"2h30",img:"orquidea.webp",desc:"O ritual completo: limpeza, hidratação, máscara de ouro rosé e massagem — para o grande dia.",points:["Experiência completa","Chá de boas-vindas","Kit home care de presente"]}
];
var products=[
{id:"p1",cat:"Séruns",name:"Sérum Orquídea Vitamina C",price:189,img:"orquidea.webp",desc:"Nosso best-seller: vitamina C estabilizada + extrato de orquídea para brilho e uniformidade.",points:["30 ml · uso diário","Todos os tipos de pele","Não oleoso"]},
{id:"p2",cat:"Hidratação",name:"Creme Marfim Ceramidas",price:149,img:"creme.webp",desc:"Hidratação intensa com ceramidas e manteiga de karité, textura de nuvem.",points:["50 g","Peles secas e sensíveis","Uso dia e noite"]},
{id:"p3",cat:"Limpeza",name:"Óleo de Limpeza Dourado",price:119,img:"produtos.webp",desc:"Derrete maquiagem e protetor solar sem ressecar, com enxágue fácil.",points:["150 ml","Não comedogênico","Primeiro passo da dupla limpeza"]},
{id:"p4",cat:"Hidratação",name:"Bruma de Orquídea",price:89,img:"produtos.webp",desc:"Névoa refrescante que hidrata, acalma e fixa a maquiagem ao longo do dia.",points:["100 ml","Leve na bolsa","Água floral de orquídea"]},
{id:"p5",cat:"Séruns",name:"Sérum Noturno Retinal",price:229,img:"gota.webp",desc:"Renovação noturna com retinal encapsulado — eficácia com delicadeza.",points:["30 ml · uso noturno","Linhas e textura","Comece 2x por semana"]},
{id:"p6",cat:"Kits",name:"Kit Ritual LUMINA",price:399,img:"produtos.webp",desc:"Sérum, creme, óleo de limpeza e bruma em caixa presenteável verde sálvia.",points:["Rotina completa","Caixa de presente","Economize R$ 147"]}
];
var layers=[
["Análise de pele digital","Mapeamos hidratação, manchas e textura para montar seu protocolo com precisão."],
["Luz pulsada e laser suave","Tecnologia que estimula colágeno e uniformiza o tom, com parâmetros seguros para cada pele."],
["Ultrassom microfocado","Firmeza profunda sem cirurgia e sem tempo de recuperação."],
["Cosmecêuticos LUMINA","Fórmulas desenvolvidas na clínica para continuar o ritual em casa."]];
var quotes=[
["“Minha pele nunca esteve tão luminosa. O lugar é lindo, calmo, e ninguém tentou me empurrar nada — só cuidaram de mim.”","Mariana C. · Peeling de Orquídea"],
["“Faço drenagem toda semana e virou meu momento sagrado. Saio leve, desinchada e com a cabeça no lugar.”","Fernanda L. · Drenagem Linfática"],
["“O sérum de orquídea mudou minha rotina. Em um mês, as manchas clarearam e o brilho voltou.”","Juliana R. · Linha LUMINA"]];
var faqs=[
["Preciso de avaliação antes do primeiro tratamento?","Sim — e ela é gratuita. Analisamos sua pele, ouvimos suas queixas e montamos um protocolo sob medida, sem compromisso."],
["Os tratamentos doem?","A maioria é relaxante. Procedimentos com tecnologia podem causar leve calor ou formigamento, sempre explicado antes e ajustado ao seu conforto."],
["Vocês parcelam?","Sim: tratamentos e produtos em até 6x no cartão, e pacotes de sessões com desconto progressivo."],
["Posso presentear alguém?","Pode! Temos vale-presente físico e digital, além do Kit Ritual LUMINA em caixa presenteável."],
["Onde fica a clínica?","No Centro de Ponta Grossa, com estacionamento conveniado a poucos metros. O endereço completo está na seção de contato."]];
/* helpers */
function $(s){return document.querySelector(s)}
var toastTimer;
function toast(msg){var t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show")},2600)}
/* nav */
window.addEventListener("scroll",function(){$("#topbar").classList.toggle("scrolled",window.scrollY>40)},{passive:true});
$("#burger").onclick=function(){$("#mobileMenu").classList.toggle("open")};
document.querySelectorAll("#mobileMenu a").forEach(function(a){a.onclick=function(){$("#mobileMenu").classList.remove("open")}});
/* parallax hero */
var hero=$("#inicio");
hero.addEventListener("pointermove",function(e){
 var x=(e.clientX/window.innerWidth-.5),y=(e.clientY/window.innerHeight-.5);
 document.querySelectorAll("[data-par]").forEach(function(el){var f=+el.dataset.par;el.style.translate=(x*f)+"px "+(y*f)+"px"});
 $("#heroPhoto").style.transform="scale(1.08) translate("+(x*-14)+"px,"+(y*-14)+"px)";
});
window.addEventListener("scroll",function(){
 var y=window.scrollY;if(y<window.innerHeight)$("#heroImg").style.transform="translateY("+(y*.12)+"px)";
},{passive:true});
/* counters + reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(en){
 if(!en.isIntersecting)return;en.target.classList.add("in");
 en.target.querySelectorAll("[data-count]").forEach(function(el){
  if(el.dataset.done)return;el.dataset.done=1;var end=+el.dataset.count,suf=el.dataset.suffix||"",t0=null;
  function tick(t){if(!t0)t0=t;var p=Math.min((t-t0)/1600,1);el.textContent=Math.round(end*p).toLocaleString("pt-BR")+suf;if(p<1)requestAnimationFrame(tick)}
  requestAnimationFrame(tick)});
 io.unobserve(en.target)})},{threshold:.15});
document.querySelectorAll(".reveal,.stats").forEach(function(el){io.observe(el)});
/* cards */
function cardHTML(item,kind){
 return '<article class="card"><div class="ph"><img src="'+item.img+'" alt="'+item.name+'" loading="lazy"></div><div class="bd">'+
 '<span class="tag">'+item.cat+'</span><h3>'+item.name+'</h3><p>'+item.desc+'</p>'+
 '<div class="meta"><span class="price"><small>'+(kind==="treat"?"a partir de":"")+'</small>'+money(item.price)+'</span>'+(item.dur?'<span class="dur">◷ '+item.dur+'</span>':'')+'</div>'+
 '<div class="actions"><button class="btn-detail" data-detail="'+kind+':'+item.id+'">Detalhes</button>'+
 '<button class="btn-add" data-add="'+kind+':'+item.id+'">'+(kind==="treat"?"Agendar":"Adicionar")+'</button></div></div></article>';
}
function renderFilters(elId,items,gridId,kind){
 var cats=["Todos"].concat(items.map(function(i){return i.cat}).filter(function(v,i,a){return a.indexOf(v)===i}));
 var box=$(elId);box.innerHTML=cats.map(function(c,i){return '<button class="chip'+(i===0?" active":"")+'" data-cat="'+c+'">'+c+'</button>'}).join("");
 function draw(cat){$(gridId).innerHTML=items.filter(function(i){return cat==="Todos"||i.cat===cat}).map(function(i){return cardHTML(i,kind)}).join("");bindCards()}
 box.querySelectorAll(".chip").forEach(function(ch){ch.onclick=function(){box.querySelectorAll(".chip").forEach(function(c){c.classList.remove("active")});ch.classList.add("active");draw(ch.dataset.cat)}});
 draw("Todos");
}
function findItem(kind,id){return (kind==="treat"?treatments:products).filter(function(i){return i.id===id})[0]}
function bindCards(){
 document.querySelectorAll("[data-detail]").forEach(function(b){b.onclick=function(){var p=b.dataset.detail.split(":");openModal(p[0],findItem(p[0],p[1]))}});
 document.querySelectorAll("[data-add]").forEach(function(b){b.onclick=function(){var p=b.dataset.add.split(":");
  if(p[0]==="treat"){selectTreatment(p[1]);document.getElementById("agendar").scrollIntoView({behavior:"smooth"});toast("Tratamento selecionado — escolha dia e horário ✿")}
  else addToCart(p[1]);}});
}
renderFilters("#treatFilters",treatments,"#treatGrid","treat");
renderFilters("#prodFilters",products,"#prodGrid","prod");
/* modal */
var modalItem=null,modalKind=null;
function openModal(kind,item){
 modalKind=kind;modalItem=item;
 $("#mImg").src=item.img;$("#mImg").alt=item.name;$("#mTag").textContent=item.cat;
 $("#mTitle").textContent=item.name;$("#mDesc").textContent=item.desc;
 $("#mList").innerHTML=item.points.map(function(p){return "<li>"+p+"</li>"}).join("");
 $("#mPrice").textContent=money(item.price);$("#mDur").textContent=item.dur?"◷ "+item.dur:"";
 $("#mAction").textContent=kind==="treat"?"Agendar este tratamento":"Adicionar à sacola";
 $("#modal").classList.add("open");
}
$("#modalClose").onclick=function(){$("#modal").classList.remove("open")};
$("#modal").addEventListener("click",function(e){if(e.target===this)this.classList.remove("open")});
$("#mAction").onclick=function(){
 $("#modal").classList.remove("open");
 if(modalKind==="treat"){selectTreatment(modalItem.id);document.getElementById("agendar").scrollIntoView({behavior:"smooth"})}
 else addToCart(modalItem.id);
};
/* ritual */
var range=$("#ritualRange");
range.addEventListener("input",function(){
 var v=+range.value;
 $("#ritualOrchid").style.opacity=Math.max(0,(v-35)/65);
 var phase=v<34?0:(v<70?1:2);
 $("#phaseName").textContent=["01 · A Gota","02 · A Esfera","03 · A Orquídea"][phase];
 document.querySelectorAll("#ritualSteps .step").forEach(function(s,i){s.classList.toggle("on",i===phase)});
});
/* layers */
$("#layers").innerHTML=layers.map(function(l,i){return '<button class="layer'+(i===0?" open":"")+'"><b>'+l[0]+'</b><span>'+l[1]+'</span></button>'}).join("");
document.querySelectorAll(".layer").forEach(function(b){b.onclick=function(){
 var was=b.classList.contains("open");
 document.querySelectorAll(".layer").forEach(function(x){x.classList.remove("open")});
 if(!was)b.classList.add("open")}});
 /* quotes */
var qi=0,qTimer;
function showQuote(i){qi=i;$("#quoteText").textContent=quotes[i][0];$("#quoteWho").textContent=quotes[i][1];
 $("#quoteDots").innerHTML=quotes.map(function(_,j){return '<button class="'+(j===i?"on":"")+'" aria-label="Depoimento '+(j+1)+'">●</button>'}).join("");
 document.querySelectorAll("#quoteDots button").forEach(function(d,j){d.onclick=function(){showQuote(j);resetQ()}})}
function resetQ(){clearInterval(qTimer);qTimer=setInterval(function(){showQuote((qi+1)%quotes.length)},6000)}
showQuote(0);resetQ();
/* faq */
$("#faq").innerHTML=faqs.map(function(f){return "<details><summary>"+f[0]+"</summary><p>"+f[1]+"</p></details>"}).join("");
/* cart */
var cart={};
function cartList(){return Object.keys(cart).map(function(id){return{item:findItem("prod",id),qty:cart[id]}})}
function addToCart(id){cart[id]=(cart[id]||0)+1;renderCart();toast(findItem("prod",id).name+" na sacola ✿");openDrawer()}
function renderCart(){
 var list=cartList(),count=list.reduce(function(s,c){return s+c.qty},0),total=list.reduce(function(s,c){return s+c.qty*c.item.price},0);
 $("#cartCount").textContent=count;$("#cartTotal").textContent=money(total);
 var FREE=250;
 $("#freeFill").style.width=Math.min(total/FREE*100,100)+"%";
 $("#freeMsg").textContent=total>=FREE?"Você ganhou frete grátis ✿":(total>0?"Faltam "+money(FREE-total)+" para frete grátis":"Frete grátis em compras acima de "+money(FREE));
 $("#cartItems").innerHTML=list.length?list.map(function(c){
  return '<div class="ci"><img src="'+c.item.img+'" alt="'+c.item.name+'"><div><b>'+c.item.name+'</b><span style="color:var(--rose2)">'+money(c.item.price*c.qty)+'</span>'+
  '<div class="qty"><button data-dec="'+c.item.id+'" aria-label="Diminuir">−</button><span>'+c.qty+'</span><button data-inc="'+c.item.id+'" aria-label="Aumentar">+</button></div></div>'+
  '<button class="remove" data-rem="'+c.item.id+'">remover</button></div>'}).join("")
  :'<div class="empty">Sua sacola está vazia.<br>Que tal começar pelo Sérum Orquídea? ✿</div>';
 document.querySelectorAll("[data-inc]").forEach(function(b){b.onclick=function(){cart[b.dataset.inc]++;renderCart()}});
 document.querySelectorAll("[data-dec]").forEach(function(b){b.onclick=function(){var id=b.dataset.dec;cart[id]--;if(cart[id]<=0)delete cart[id];renderCart()}});
 document.querySelectorAll("[data-rem]").forEach(function(b){b.onclick=function(){delete cart[b.dataset.rem];renderCart()}});
}
function openDrawer(){$("#drawer").classList.add("open");$("#overlay").classList.add("open")}
function closeDrawer(){$("#drawer").classList.remove("open");$("#overlay").classList.remove("open")}
$("#cartBtn").onclick=openDrawer;$("#drawerClose").onclick=closeDrawer;$("#overlay").onclick=closeDrawer;
$("#checkout").onclick=function(){
 var list=cartList();if(!list.length){toast("Sua sacola está vazia ✿");return}
 var total=list.reduce(function(s,c){return s+c.qty*c.item.price},0);
 var lines=list.map(function(c){return "• "+c.qty+"x "+c.item.name+" — "+money(c.item.price*c.qty)});
 var msg="Olá, LUMINA! Quero comprar:\n"+lines.join("\n")+"\nTotal: "+money(total)+(total>=250?" (frete grátis)":"");
 window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg),"_blank");
};
renderCart();
/* booking */
var bkTreat=$("#bkTreat");
bkTreat.innerHTML='<option value="">Avaliação gratuita</option>'+treatments.map(function(t){return '<option value="'+t.id+'">'+t.name+" — "+money(t.price)+"</option>"}).join("");
function selectTreatment(id){bkTreat.value=id}
var times=["09:00","10:00","11:00","13:30","14:30","15:30","16:30","17:30","18:30"],selTime="";
$("#bkTimes").innerHTML=times.map(function(t){return '<button type="button" data-time="'+t+'">'+t+'</button>'}).join("");
document.querySelectorAll("#bkTimes button").forEach(function(b){b.onclick=function(){
 document.querySelectorAll("#bkTimes button").forEach(function(x){x.classList.remove("sel")});
 b.classList.add("sel");selTime=b.dataset.time}});
var dateInput=$("#bkDate");dateInput.min=new Date().toISOString().slice(0,10);
$("#bookForm").addEventListener("submit",function(e){
 e.preventDefault();
 var name=$("#bkName").value.trim(),phone=$("#bkPhone").value.trim(),date=dateInput.value,msg=$("#bkMsg");
 if(!name){msg.textContent="Conte pra gente seu nome ✿";$("#bkName").focus();return}
 if(phone.replace(/\D/g,"").length<10){msg.textContent="Confira seu WhatsApp com DDD, por favor.";$("#bkPhone").focus();return}
 if(!date){msg.textContent="Escolha uma data para o seu ritual.";dateInput.focus();return}
 if(!selTime){msg.textContent="Escolha um horário disponível.";return}
 var treat=bkTreat.value?findItem("treat",bkTreat.value).name:"Avaliação gratuita";
 var pretty=new Date(date+"T12:00:00").toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"});
 var text="Olá, LUMINA! Sou "+name+" e quero agendar:\n• Tratamento: "+treat+"\n• Data: "+pretty+" às "+selTime+"\n• Profissional: "+$("#bkPro").value+($("#bkObs").value.trim()?"\n• Obs.: "+$("#bkObs").value.trim():"")+"\nMeu WhatsApp: "+phone;
 msg.textContent="Tudo certo! Abrindo o WhatsApp para confirmar ✿";
 window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(text),"_blank");
});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeDrawer();$("#modal").classList.remove("open")}});
