/* FUNCIONES (JavaScript): productos, carrito, portada, login y páginas de detalle */
const P=[
 ["Erba Pura EDP","Xerjoff","Nicho",649,899,"#167f86"],
 ["Dior Sauvage EDP","Dior","Diseñador",399,549,"#a4476b"],
 ["Khamrah Qahwa EDP","Lattafa","Árabes",249,399,"#3b2a14"],
 ["Valentino Uomo Born in Roma Intense","Valentino","Diseñador",499,699,"#2f3a5c"],
 ["Mandarin Sky","French Avenue","Árabes",199,329,"#b58a2a"],
 ["Montale Paris Arabian Tonka EDP","Montale","Nicho",579,799,"#8a8f99"],
 ["Asad Bourbon","Lattafa","Árabes",289,449,"#7a3b1d"],
 ["Versace Eros EDP","Versace","Diseñador",349,499,"#4d7a6a"]
];
const PRODUCT_IMAGES = {
0:["imagenes/perfumes%20nicho/erbapuraminiatura.jpeg","imagenes/perfumes%20nicho/erbapura2.jpeg","imagenes/perfumes%20nicho/erbapura3.jpeg","imagenes/perfumes%20nicho/erbapura4.jpeg"],
1:["imagenes/perfumes%20dise%C3%B1ador/Diorsauvageminiatura.jpeg","imagenes/perfumes%20dise%C3%B1ador/Diorsauvage2.jpeg","imagenes/perfumes%20dise%C3%B1ador/Diorsauvage3.jpeg","imagenes/perfumes%20dise%C3%B1ador/Diorsauvage4.jpeg"],
2:["imagenes/perfumes%20arabes/khamrahqahwaminiatura.jpeg","imagenes/perfumes%20arabes/khamrahqahwa2.jpeg","imagenes/perfumes%20arabes/khamrahqahwa3.jpeg","imagenes/perfumes%20arabes/khamrahqahwa4.jpeg"],
3:["imagenes/perfumes%20dise%C3%B1ador/ValentinoUomoBorninRoma%20IntenseMiniatura.jpeg","imagenes/perfumes%20dise%C3%B1ador/ValentinoUomoBorninRoma%20Intense2.jpeg","imagenes/perfumes%20dise%C3%B1ador/ValentinoUomoBorninRoma%20Intense3.jpeg","imagenes/perfumes%20dise%C3%B1ador/ValentinoUomoBorninRoma%20Intense4.jpeg"],
4:["imagenes/perfumes%20arabes/mandarinskyminiatura.jpeg","imagenes/perfumes%20arabes/mandarinsky2.jpeg","imagenes/perfumes%20arabes/mandarinsky3.jpeg","imagenes/perfumes%20arabes/mandarinsky4.jpeg"],
5:["imagenes/perfumes%20nicho/MontaleParis%20ArabiansTonkaEDPminiatura.jpeg","imagenes/perfumes%20nicho/MontaleParis%20ArabiansTonkaEDP2.jpeg","imagenes/perfumes%20nicho/MontaleParis%20ArabiansTonkaEDP3.jpeg","imagenes/perfumes%20nicho/MontaleParis%20ArabiansTonkaEDP4.jpeg"],
6:["imagenes/perfumes%20arabes/asadbourbonminiatura.jpeg","imagenes/perfumes%20arabes/asadbourbon2.jpeg","imagenes/perfumes%20arabes/asadbourbon3.jpeg","imagenes/perfumes%20arabes/asadbourbon4.jpeg"],
7:["imagenes/perfumes%20dise%C3%B1ador/VersaceErosEDPminiatura.jpeg","imagenes/perfumes%20dise%C3%B1ador/VersaceErosEDP2.jpeg","imagenes/perfumes%20dise%C3%B1ador/VersaceErosEDP3.jpeg","imagenes/perfumes%20dise%C3%B1ador/VersaceErosEDP4.jpeg"]};
const cats=["Todos","Lanzamientos","Nicho","Diseñador","Árabes"];
const $=s=>document.querySelector(s);
const money=n=>"S/ "+n.toFixed(2);
let cart={},cat="Todos";
const COUPONS={AURA5:5,AURA10:10};let coupon=null;
function bottle(c){return `<svg viewBox="0 0 100 120" width="46%" aria-hidden="true"><rect x="40" y="6" width="20" height="14" rx="2" fill="#b8924a"/><rect x="44" y="20" width="12" height="8" fill="#8a6c34"/><rect x="22" y="28" width="56" height="86" rx="8" fill="${c}"/><rect x="30" y="38" width="8" height="60" rx="4" fill="#fff" opacity=".22"/><rect x="38" y="62" width="34" height="22" rx="2" fill="#f3ecdc" opacity=".85"/></svg>`}
function renderFilters(){$("#filters").innerHTML=cats.map(c=>`<button class="chip ${c===cat?"on":""}" data-c="${c}">${c}</button>`).join("")}
const card=(p,i)=>`
   <div class="card rv"><a class="pic" href="#perfume-${i}"><img src="${PRODUCT_IMAGES[i][0]}" alt="${p[0]}" onerror="this.remove()"><span class="tag">-${Math.round((1-p[3]/p[4])*100)} %</span>${bottle(p[5])}</a>
   <div class="brand">${p[1]}</div><a class="name" href="#perfume-${i}">${p[0]}</a>
   <div><span class="old">${money(p[4])}</span><span class="now">${money(p[3])}</span></div>
   <div class="cuotas">6 cuotas de ${money(p[3]/6)} sin interés</div>
   <button class="btn" data-add="${i}">Añadir al carrito</button></div>`;
const list=c=>P.map((p,i)=>({p,i})).filter(o=>c==="Todos"||o.p[2]===c||(c==="Lanzamientos"&&o.i>=4));
function renderGrid(){$("#grid").innerHTML=list(cat).map(o=>card(o.p,o.i)).join("");watch()}
function renderCart(){
  const ids=Object.keys(cart);let n=0,t=0;
  $("#items").innerHTML=ids.length?ids.map(i=>{const q=cart[i],p=P[i];n+=q;t+=q*p[3];
    return `<div class="it"><div>${p[0]}<br><small>${money(p[3])}</small></div><div><button data-m="${i}">−</button> ${q} <button data-p="${i}">+</button></div></div>`}).join(""):`<div class="empty">Tu carrito está vacío</div>`;
  const pct=coupon?COUPONS[coupon]:0,off=Math.round(t*pct)/100,fin=t-off;
  $("#sub").textContent=money(t);$("#dsc-row").hidden=!off;$("#dsc").textContent="− "+money(off);
  $("#cpn-ok").hidden=!coupon;$("#cpn-f").hidden=!!coupon;$("#cpn-c").textContent=coupon||"";$("#cpn-p").textContent=pct+" %";
  $("#cnt").textContent=n;$("#total").textContent=money(fin);
  const msg=ids.map(i=>`${cart[i]} x ${P[i][0]}`).join(", ");
  $("#pay").href="https://wa.me/51912953555?text="+encodeURIComponent("Hola, quiero pedir: "+msg+"."+(coupon&&off?" Cupón "+coupon+" ("+pct+" %): -"+money(off)+".":"")+" Total: "+money(fin));
}
const drawer=$("#drawer");
document.addEventListener("click",e=>{
  const t=e.target;
  if(t.dataset.c){cat=t.dataset.c;renderFilters();renderGrid()}
  if(t.dataset.go){cat=t.dataset.go;renderFilters();renderGrid()}
  if(t.dataset.add){cart[t.dataset.add]=(cart[t.dataset.add]||0)+1;renderCart();drawer.classList.add("open")}
  if(t.dataset.p){cart[t.dataset.p]++;renderCart()}
  if(t.dataset.m){if(--cart[t.dataset.m]<=0)delete cart[t.dataset.m];renderCart()}
});
$("#open").onclick=()=>drawer.classList.add("open");
$("#close").onclick=()=>drawer.classList.remove("open");
const io=new IntersectionObserver(es=>{es.forEach((en,k)=>{if(en.isIntersecting){const el=en.target;el.style.transitionDelay=(k%4)*90+"ms";el.classList.add("in");setTimeout(()=>el.style.transitionDelay="",1000);io.unobserve(el)}})},{threshold:.12});
function watch(){document.querySelectorAll(".rv:not(.in)").forEach(e=>io.observe(e))}
document.querySelectorAll(".trust>div,.cat,.step,h2,.marq,.filters,.row,.about-t").forEach(e=>e.classList.add("rv"));
const slides=[...document.querySelectorAll(".slide")],dots=document.querySelector(".dots");let cur=0,timer;
slides.forEach((_,i)=>{const b=document.createElement("button");b.setAttribute("aria-label","Diapositiva "+(i+1));b.onclick=()=>{go(i);restart()};dots.appendChild(b)});
function go(i){cur=i;slides.forEach((s,k)=>s.classList.toggle("on",k===i));[...dots.children].forEach((d,k)=>d.classList.toggle("on",k===i))}
function restart(){clearInterval(timer);timer=setInterval(()=>go((cur+1)%slides.length),5000)}
go(0);restart();
const bar=document.getElementById("bar"),msgs=[bar.innerHTML,"Entrega en menos de 24 horas · <b>6 cuotas sin interés</b>","Paga con tarjeta o <b>Yape</b> · Compra 100 % segura"];let mi=0;
setInterval(()=>{bar.style.opacity=0;setTimeout(()=>{mi=(mi+1)%msgs.length;bar.innerHTML=msgs[mi];bar.style.opacity=1},400)},4000);
let mode="in",user=null;
const M=document.getElementById("modal"),g=id=>document.getElementById(id);
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
user=LS.get("ma_user");
const T={in:["Bienvenido de vuelta","Ingresa para ver tus pedidos y comprar más rápido.","Iniciar sesión"],up:["Crea tu cuenta","Es gratis y toma menos de un minuto.","Crear cuenta"]};
const okMail=v=>/^\S+@\S+\.\S+$/.test(v);
function score(p){let s=0;if(p.length>=6)s++;if(p.length>=10)s++;if(/[a-z]/.test(p)&&/[A-Z]/.test(p))s++;if(/\d/.test(p)&&/[^A-Za-z0-9]/.test(p))s++;return p?Math.max(1,s):0}
function check(){
 const n=g("i-name").value.trim(),m=g("i-mail").value.trim(),p=g("i-pass").value,p2=g("i-pass2").value;
 const f=(id,ok)=>{const w=g(id).parentElement;w.classList.toggle("valid",!!ok);w.classList.remove("err")};
 f("i-name",n.length>=2);f("i-mail",okMail(m));f("i-pass2",p2&&p2===p);g("i-pass").parentElement.classList.remove("err");
 const s=score(p),lv=[["",0,""],["Débil",25,"#c0392b"],["Regular",50,"#e08e2b"],["Buena",75,"#8bb33a"],["Excelente",100,"#2e8b57"]][s];
 g("str-b").style.width=lv[1]+"%";g("str-b").style.background=lv[2];g("str-t").textContent=lv[0]?"Seguridad: "+lv[0]:"";g("str-t").style.color=lv[2];
}
function setMode(m){mode=m;const up=m==="up";
 document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("on",t.dataset.t===m));g("tabs").classList.toggle("up",up);
 g("r-name").hidden=g("r-pass2").hidden=g("r-str").hidden=!up;g("r-opts").hidden=up;
 g("a-title").textContent=T[m][0];g("a-sub").textContent=T[m][1];g("go").querySelector(".bt").textContent=T[m][2];
 g("i-pass").autocomplete=up?"new-password":"current-password";g("msg").textContent="";g("msg").className="msg";check();
 const box=g("v-form");box.classList.remove("swap");void box.offsetWidth;box.classList.add("swap")}
function view(){g("v-form").hidden=!!user;g("v-out").hidden=!user;
 if(user){const first=user.split(" ")[0];g("who").textContent="Sesión iniciada como "+user;g("o-title").textContent="¡Hola, "+first+"!";g("av-i").textContent=user.charAt(0).toUpperCase()}
 g("login-open").textContent=user?"Hola, "+user.split(" ")[0]:"Ingresar"}
function openLogin(){view();M.classList.add("open");document.body.style.overflow="hidden";if(!user)setTimeout(()=>g(g("i-mail").value?"i-pass":"i-mail").focus(),150)}
function closeLogin(){M.classList.remove("open");document.body.style.overflow=""}
view();
const rm=LS.get("ma_mail");if(rm)g("i-mail").value=rm;
g("login-open").onclick=openLogin;
g("mx").onclick=closeLogin;g("keep").addEventListener("click",closeLogin);
M.onclick=e=>{if(e.target===M)closeLogin()};
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLogin()});
document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>setMode(t.dataset.t));
["i-name","i-mail","i-pass","i-pass2"].forEach(id=>g(id).addEventListener("input",check));
g("eye").onclick=()=>{const show=g("i-pass").type==="password";g("i-pass").type=g("i-pass2").type=show?"text":"password";g("eye").textContent=show?"🙈":"👁";g("eye").setAttribute("aria-label",show?"Ocultar contraseña":"Mostrar contraseña")};
g("forgot").onclick=e=>{e.preventDefault();const m=g("i-mail").value.trim(),s=g("msg");
 if(!okMail(m)){s.className="msg";s.textContent="Escribe tu correo arriba y vuelve a pulsar aquí.";g("i-mail").parentElement.classList.add("err");g("i-mail").focus();return}
 s.className="msg ok";s.textContent="Demostración: enviaríamos un enlace de recuperación a "+m+"."};
function fail(text,id){const s=g("msg"),b=M.querySelector(".box");s.className="msg";s.textContent=text;
 g(id).parentElement.classList.add("err");g(id).focus();b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake")}
g("a-form").addEventListener("submit",e=>{e.preventDefault();
 const n=g("i-name").value.trim(),m=g("i-mail").value.trim(),p=g("i-pass").value,btn=g("go");if(btn.disabled)return;
 if(mode==="up"&&!n)return fail("Escribe tu nombre.","i-name");
 if(!okMail(m))return fail("Ingresa un correo válido.","i-mail");
 if(p.length<6)return fail("La contraseña debe tener al menos 6 caracteres.","i-pass");
 if(mode==="up"&&p!==g("i-pass2").value)return fail("Las contraseñas no coinciden.","i-pass2");
 g("msg").textContent="";btn.disabled=true;btn.classList.add("loading");
 setTimeout(()=>{btn.classList.remove("loading");btn.classList.add("done");
  user=n||m.split("@")[0].replace(/[._-]+/g," ").replace(/\b\w/g,c=>c.toUpperCase());
  if(g("i-rem").checked||mode==="up"){LS.set("ma_user",user);LS.set("ma_mail",m)}else{LS.del("ma_user");LS.del("ma_mail")}
  g("i-pass").value=g("i-pass2").value="";
  const s=g("msg");s.className="msg ok";s.textContent=mode==="up"?"¡Cuenta creada! Bienvenido/a, "+user.split(" ")[0]+".":"¡Bienvenido/a de nuevo!";
  setTimeout(()=>{closeLogin();view();btn.disabled=false;btn.classList.remove("done");s.textContent="";check()},900)},1000)});
g("logout").onclick=()=>{user=null;LS.del("ma_user");view();setMode("in");closeLogin()};
check();
/* Datos de cada perfume (mismo orden que la lista P): descripción, acordes [nombre,%], género, duración, estela, intensidad (0-100), notas de salida, corazón y fondo, temporada y momento */
const CL={Ámbar:"#c58b2a",Especiado:"#a4552b",Amaderado:"#6b4a1c",Floral:"#d4608c",Dulce:"#8e6bd1",Frutal:"#7cb342",Oud:"#4a3320",Fresco:"#3fa6a0",Almizclado:"#9aa0a8",Cítrico:"#e0b72a",Aromático:"#ff8dd7", Ambar:"#FF7E00"};
const D=[
["Erba Pura de Xerjoff: una fragancia de carácter frutal, vibrante y envolvente.",[["Frutal",45],["Dulce",30],["Almizclado",25]],60,85,80,75,["Naranja siciliana"],["Acorde frutal"],["Almizcle blanco"],["Primavera y Verano","Día"]],
["Una fragancia floral elegante y femenina, con un corazón de rosas y un fondo suave y empolvado. Perfecta para el día a día y las ocasiones románticas.",[["Floral",50],["Dulce",30],["Frutal",20]],90,60,55,55,["Frambuesa","Lichi"],["Rosa","Peonía"],["Almizcle","Vainilla"],["Primavera · Verano","Día y noche"]],
["Un oud profundo y sofisticado de inspiración árabe, con matices resinosos y un fondo cálido que dura todo el día.",[["Dulce",45],["Aromático",30],["Ambar",25]],50,95,90,90,["Vainilla"],["Oud","Praliné"],["Vainilla","Café"],["Otoño · Invierno","Noche"]],
["Fragancia amaderada y moderna, con una salida fresca y un fondo elegante. Versátil para la oficina y las salidas.",[["Dulce",50],["Aromático",30],["Terroso",20]],20,70,65,70,["Bergamota","Menta"],["Lavanda","Geranio"],["Cedro","Vetiver"],["Todo el año","Día y noche"]],
["Una fragancia dulce y luminosa con notas de ámbar dorado, miel y vainilla. Cálida, adictiva y de gran duración.",[["Dulce",45],["Cítrico",35],["Ambar",20]],55,90,85,80,["Mandarina","Dátil"],["Caramelo","haba toonka"],["Vetiver","Cedro"],["Otoño · Invierno","Noche"]],
["Un floral blanco limpio y luminoso, con un toque de almizcle que deja una estela suave y refinada.",[["Floral",40],["Dulce",35],["Frutal",25]],80,50,45,45,["Pera","Ruibardo"],["Pétalos de rosa","Flores blancas"],[" Notas atalcadas","Almizcle"],["Primavera · Otoño","Día y Noche"]],
["Un oriental cremoso de vainilla y ámbar, con un fondo envolvente y reconfortante.",[["Cacao",40],["Dulce",35],["Dulce",25]],50,80,70,75,["Menta","Manzana verde"],["Geranio","Haba tonka"],["Vainilla de Madagascar","cedro de Virginia"],["Todo el año","Noche"]],
["Una rosa fresca y moderna, con acentos verdes y frutales y un fondo suave. Ligera y fácil de llevar.",[["Aromático",40],["Dulce",35],["Amaderado",25]],75,40,35,40,["Manzana verde","Menta"],["Haba tonka","Ambroxan"],["Vainilla de Madagascar"," Cedro del Atlas"],["Todo el año","Noche(versátil de día)"]]
];
const F=["none","brightness(1.35)","saturate(.3)","hue-rotate(30deg)"];
function showP(i){
 const p=P[i],d=D[i],pr=p[3],nm=p[0].replace(/ (EDP|EDT|Parfum).*/,"");
 const sl=(t,v,L)=>`<div class="fc"><b>${t}</b><div class="sl"><i style="left:${v}%"></i></div><div class="lb">${L.map((x,k)=>`<span class="${k===(v<34?0:v<67?1:2)?"cur":""}">${x}</span>`).join("")}</div></div>`;
 const gallery=PRODUCT_IMAGES[i];
g("ppc").innerHTML=`<a class="back" href="#productos">← Volver a la tienda</a>
<div class="pgrid"><div><div class="gmain" id="gm"><img id="main-product-image" src="${gallery[0]}" alt="${p[0]}" onerror="this.remove()">${bottle(p[5])}</div>
<div class="thumbs">${gallery.map((src,k)=>`<button class="th${k?"":" on"}" data-gallery-src="${src}" aria-label="Ver fotografía ${k+1}"><img src="${src}" alt="Vista ${k+1} de ${p[0]}"></button>`).join("")}</div></div>
<div class="pinfo"><h1>${p[0]}</h1><div class="pr"><s>${money(p[4])}</s><b>${money(pr)}</b></div>
<div class="cuo"><b>Hasta 6 cuotas sin interés</b><small>desde ${money(pr/6)} al mes</small></div>
<span class="mut">Tarjetas de crédito Visa, BBVA, Interbank, Scotiabank y Diners.</span>
<div class="bds"><span class="bd dk">ÚLTIMAS UNIDADES</span><span class="bd">DESPACHO INMEDIATO</span><span class="bd">100 % ORIGINAL</span></div>
<button class="add" data-add="${i}">Añadir al carrito</button><p>${d[0]}</p></div></div>
<div class="fh"><div><span class="mut up">FICHA OLFATIVA</span><h2>¿A qué huele ${nm}?</h2></div>
<div class="pf"><span class="mut up">PERFIL OLFATIVO</span><div class="bar">${d[1].map(a=>`<i style="flex:${a[1]};background:${CL[a[0]]}"></i>`).join("")}</div><div class="leg">${d[1].map(a=>`<span><u style="background:${CL[a[0]]}"></u>${a[0]} ${a[1]} %</span>`).join("")}</div></div></div>
<div class="fgr">${sl("Género",d[2],["Masculino","Unisex","Femenino"])}${sl("Duración",d[3],["Corta","Media","Larga"])}${sl("Estela",d[4],["Íntima","Moderada","Fuerte"])}${sl("Intensidad",d[5],["Suave","Intensa","Muy intensa"])}</div>
<div class="two"><div class="bx"><span class="mut up">PIRÁMIDE DE NOTAS</span>${[["Salida",d[6]],["Corazón",d[7]],["Fondo",d[8]]].map(([t,n])=>`<div class="nt"><b>${t}</b>${n.map(x=>`<span>${x}</span>`).join("")}</div>`).join("")}</div>
<div class="bx"><span class="mut up">¿CUÁNDO USARLO?</span><div class="nt"><b>Temporada</b><span>${d[9][0]}</span></div><div class="nt"><b>Momento</b><span>${d[9][1]}</span></div></div></div><section class="cm" id="cm"></section>`;
cmInit(i);
}
document.addEventListener("click",e=>{
 const galleryThumb=e.target.closest("[data-gallery-src]");
 const filterThumb=e.target.closest("[data-f]");
 const t=galleryThumb||filterThumb;
 if(!t)return;
 document.querySelectorAll(".th").forEach(x=>x.classList.toggle("on",x===t));
 if(galleryThumb){
   const main=g("main-product-image");
   if(main)main.src=t.dataset.gallerySrc;
 }else{
   const bottleSvg=g("gm").querySelector("svg");
   if(bottleSvg)bottleSvg.style.filter=F[t.dataset.f];
 }
});
const PG={"#quienes-somos":"pg-nosotros","#preguntas-frecuentes":"pg-faq","#libro-de-reclamaciones":"pg-reclamos"};
const CAT={"#lanzamientos":["Lanzamientos","Las últimas novedades de nuestra tienda","Lanzamientos"],"#todos-los-productos":["Todos los productos","Todo nuestro catálogo","Todos"],"#nicho":["Nicho","Perfumería exclusiva de autor","Nicho"],"#disenador":["Diseñador","Las casas de moda más reconocidas","Diseñador"],"#arabes":["Árabes y Medio Oriente","Oud, ámbar y especias de gran duración","Árabes"]};
function route(){
 const hs=location.hash,m=/^#perfume-(\d+)$/.exec(hs),was=g("home").hidden;
 ["home","pp","pg-nosotros","pg-faq","pg-cat","pg-reclamos"].forEach(id=>g(id).hidden=true);
 if(m&&P[m[1]]){g("pp").hidden=false;showP(+m[1]);window.scrollTo(0,0)}
 else if(PG[hs]){g(PG[hs]).hidden=false;window.scrollTo(0,0)}
 else if(CAT[hs]){const c=CAT[hs];g("pg-cat").hidden=false;g("ct").textContent=c[0];g("cs").textContent=c[1];g("cgrid").innerHTML=list(c[2]).map(o=>card(o.p,o.i)).join("");watch();window.scrollTo(0,0)}
 else{g("home").hidden=false;if(was){if(cat!=="Todos"){cat="Todos";renderFilters();renderGrid()}if(hs){const t=document.querySelector(hs);if(t)t.scrollIntoView()}}}
}
addEventListener("hashchange",route);
renderFilters();renderGrid();renderCart();watch();route();
/* ===== LIBRO DE RECLAMACIONES ===== */
const LR_URL="https://formspree.io/f/xnpdkoke";
g("lr-menor").addEventListener("change",()=>{
  g("lr-padre").disabled=!g("lr-menor").checked;
  if(!g("lr-menor").checked)g("lr-padre").value="";
});
g("lr-form").addEventListener("submit",async e=>{
  e.preventDefault();
  const err=g("lr-err");err.textContent="";
  for(const id of ["nombre","ndoc","tel","dom","email","prod","det","pedido"]){
    if(!g("lr-"+id).value.trim()){g("lr-"+id).focus();return err.textContent="Completa los campos obligatorios (*)."}
  }
  if(!/^\S+@\S+\.\S+$/.test(g("lr-email").value.trim())){g("lr-email").focus();return err.textContent="Ingresa un correo válido."}
  if(g("lr-menor").checked&&!g("lr-padre").value.trim()){g("lr-padre").focus();return err.textContent="Indica el nombre de tu padre o madre."}
  if(!g("lr-decl").checked)return err.textContent="Debes aceptar la declaración para continuar.";

  const now=new Date(),code="HR-"+now.getFullYear()+"-"+String(Math.floor(Math.random()*1e6)).padStart(6,"0");
  const tipo=document.querySelector('input[name="lr-tipo"]:checked').value;
  const txt=[
    "HOJA DE RECLAMACIÓN "+code,
    "Fecha: "+now.toLocaleDateString("es-PE"),
    "",
    "1. DATOS DEL CONSUMIDOR",
    "Nombre: "+g("lr-nombre").value.trim(),
    g("lr-tdoc").value+": "+g("lr-ndoc").value.trim(),
    "Teléfono: "+g("lr-tel").value.trim(),
    "Domicilio: "+g("lr-dom").value.trim(),
    "Correo: "+g("lr-email").value.trim(),
    g("lr-menor").checked?"Padre/madre: "+g("lr-padre").value.trim():"",
    "",
    "2. BIEN CONTRATADO",
    "Producto/servicio: "+g("lr-prod").value.trim(),
    "N.º de pedido: "+(g("lr-ped").value.trim()||"—"),
    "Monto reclamado: "+(g("lr-monto").value?"S/ "+g("lr-monto").value:"—"),
    "",
    "3. DETALLE ("+tipo+")",
    g("lr-det").value.trim(),
    "",
    "Pedido del consumidor: "+g("lr-pedido").value.trim()
  ].filter((l,i,a)=>l!==""||a[i-1]!=="").join("\n");

  let sent=false;
  if(!LR_URL.includes("TU_ID_AQUI")){
    const btn=document.querySelector(".lr-send");
    btn.disabled=true;btn.textContent="Enviando…";
    try{
      const r=await fetch(LR_URL,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify({_subject:"Libro de Reclamaciones "+code,codigo:code,tipo:tipo,nombre:g("lr-nombre").value.trim(),email:g("lr-email").value.trim(),mensaje:txt})});
      if(!r.ok)throw new Error("fallo");
      sent=true;
    }catch(_){
      btn.disabled=false;btn.textContent="Registrar hoja de reclamación";
      return err.textContent="No se pudo enviar la hoja. Revisa tu conexión e inténtalo de nuevo.";
    }
  }
  g("lr-okmsg").textContent=sent?"Tu hoja fue enviada a nuestro equipo. Te responderemos en un plazo máximo de 15 días hábiles. Guarda tu código.":"Envía tu hoja para que quede asentada y recibas tu copia.";
  g("lr-mail").style.display=g("lr-wa").style.display=sent?"none":"";
  g("lr-code").textContent=code;
  g("lr-mail").href="mailto:hola@maisonaura.pe?subject="+encodeURIComponent("Libro de Reclamaciones "+code)+"&body="+encodeURIComponent(txt);
  g("lr-wa").href="https://wa.me/51912953555?text="+encodeURIComponent(txt);
  g("lr-form").style.display="none";g("lr-ok").style.display="block";
  window.scrollTo({top:0,behavior:"smooth"});
});
/* al salir de la vista, el formulario vuelve a quedar limpio */
addEventListener("hashchange",()=>{
  if(location.hash!=="#libro-de-reclamaciones"){
    g("lr-form").reset();g("lr-padre").disabled=true;g("lr-err").textContent="";
    const b=document.querySelector(".lr-send");b.disabled=false;b.textContent="Registrar hoja de reclamación";
    g("lr-form").style.display="";g("lr-ok").style.display="none";
  }
});
/* ===== CUPÓN DE DESCUENTO (carrito) ===== */
function cpnMsg(t,ok){const m=$("#cpn-m");m.textContent=t;m.className="cpn-m"+(t?(ok?" ok":" err"):"")}
function cpnBad(t){cpnMsg(t,false);const f=$("#cpn-f");f.classList.remove("shake");void f.offsetWidth;f.classList.add("shake");$("#cpn-i").focus()}
$("#cpn-t").onclick=()=>{const c=$("#cpn").classList.toggle("closed");$("#cpn-t").setAttribute("aria-expanded",!c)};
$("#cpn-f").addEventListener("submit",e=>{
 e.preventDefault();
 const c=$("#cpn-i").value.trim().toUpperCase().replace(/\s+/g,"");
 if(!c)return cpnBad("Escribe tu código de cupón.");
 if(!Object.keys(cart).length)return cpnBad("Añade un perfume al carrito para usar tu cupón.");
 if(!COUPONS.hasOwnProperty(c))return cpnBad("El cupón «"+c+"» no es válido o ha vencido.");
 coupon=c;$("#cpn-i").value="";renderCart();
 cpnMsg("¡Cupón aplicado!",true);setTimeout(()=>cpnMsg(""),2500);
 const t=$("#total");t.classList.remove("pop");void t.offsetWidth;t.classList.add("pop");
});
$("#cpn-x").onclick=()=>{coupon=null;renderCart();cpnMsg("Cupón eliminado.",true);setTimeout(()=>cpnMsg(""),2000)};
$("#cpn-i").addEventListener("input",()=>cpnMsg(""));

/* ===== COMENTARIOS POR PERFUME ===== */
const cmKey=i=>"ma_cm_"+i;
const cmLoad=i=>{try{const a=JSON.parse(LS.get(cmKey(i))||"[]");return Array.isArray(a)?a:[]}catch(e){return[]}};
const cmSave=(i,a)=>LS.set(cmKey(i),JSON.stringify(a));
const escH=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const starsTxt=n=>"★".repeat(n)+"☆".repeat(5-n);
const RT=["","Malo","Regular","Bueno","Muy bueno","¡Excelente!"];
function ago(ts){const s=(Date.now()-ts)/1000;if(s<60)return"hace un momento";if(s<3600)return"hace "+Math.floor(s/60)+" min";if(s<86400)return"hace "+Math.floor(s/3600)+" h";if(s<2592000){const d=Math.floor(s/86400);return"hace "+d+(d===1?" día":" días")}return new Date(ts).toLocaleDateString("es-PE")}
function cmInit(i){
 const box=g("cm");if(!box)return;let rate=0,newId=null;
 box.innerHTML=`<div class="cm-h"><div><span class="mut up">OPINIONES</span><h2>Comentarios de clientes</h2></div><div class="cm-avg" id="cm-avg"></div></div>
 <div class="cm-grid">
  <form class="cm-f" id="cm-f" novalidate>
   <b>Deja tu comentario</b>
   <div class="cm-rate" id="cm-rate" role="radiogroup" aria-label="Tu calificación">${[1,2,3,4,5].map(n=>`<button type="button" data-r="${n}" role="radio" aria-checked="false" aria-label="${n} de 5 estrellas">★</button>`).join("")}<span id="cm-rt">Elige tu calificación</span></div>
   <input id="cm-n" placeholder="Tu nombre" maxlength="40" autocomplete="name" value="${escH(user||"")}">
   <textarea id="cm-t" placeholder="Cuéntanos tu experiencia con este perfume…" maxlength="400" rows="4"></textarea>
   <div class="cm-row"><small id="cm-c">0 / 400</small><button class="btn" type="submit">Publicar</button></div>
   <div class="cm-m" id="cm-m" role="status" aria-live="polite"></div>
  </form>
  <div id="cm-l"></div>
 </div>`;
 const btns=[...box.querySelectorAll("[data-r]")],rt=g("cm-rt"),msg=g("cm-m");
 const paint=n=>{btns.forEach((b,k)=>b.classList.toggle("on",k<n));rt.textContent=n?RT[n]:"Elige tu calificación"};
 const list=()=>{
  const a=cmLoad(i).sort((x,y)=>y.t-x.t),avg=a.length?a.reduce((s,c)=>s+c.r,0)/a.length:0;
  g("cm-avg").innerHTML=a.length?`<b>${avg.toFixed(1)}</b><span class="cm-st">${starsTxt(Math.round(avg))}</span><small>${a.length} ${a.length===1?"opinión":"opiniones"}</small>`:"<small>Aún sin opiniones</small>";
  g("cm-l").innerHTML=a.length?a.map(c=>`<article class="cm-i${c.id===newId?" new":""}"><div class="cm-av">${escH(c.n.charAt(0).toUpperCase())}</div><div class="cm-b"><div class="cm-top"><b>${escH(c.n)}</b><span class="cm-st">${starsTxt(c.r)}</span><time>${ago(c.t)}</time></div><p>${escH(c.x)}</p><div class="cm-act"><button type="button" data-like="${c.id}" class="${c.l?"on":""}">👍 Útil${c.k?" ("+c.k+")":""}</button><button type="button" data-del="${c.id}">Eliminar</button></div></div></article>`).join(""):`<div class="cm-empty">Todavía no hay comentarios. ¡Sé la primera persona en opinar sobre este perfume!</div>`;
 };
 btns.forEach(b=>{const n=+b.dataset.r;
  b.onmouseenter=()=>paint(n);b.onclick=()=>{rate=n;btns.forEach((x,k)=>x.setAttribute("aria-checked",k===n-1));paint(n);msg.textContent=""};
 });
 g("cm-rate").onmouseleave=()=>paint(rate);
 g("cm-t").addEventListener("input",e=>{g("cm-c").textContent=e.target.value.length+" / 400";msg.textContent=""});
 g("cm-f").addEventListener("submit",e=>{
  e.preventDefault();
  const n=g("cm-n").value.trim(),x=g("cm-t").value.trim(),bad=t=>{msg.className="cm-m err";msg.textContent=t};
  if(!rate)return bad("Elige una calificación de 1 a 5 estrellas.");
  if(!n){g("cm-n").focus();return bad("Escribe tu nombre.")}
  if(x.length<5){g("cm-t").focus();return bad("Escribe un comentario de al menos 5 caracteres.")}
  const a=cmLoad(i);newId="c"+Date.now()+Math.floor(Math.random()*1e3);
  a.unshift({id:newId,n,r:rate,x,t:Date.now(),k:0,l:0});cmSave(i,a.slice(0,100));
  rate=0;paint(0);btns.forEach(b=>b.setAttribute("aria-checked","false"));g("cm-t").value="";g("cm-c").textContent="0 / 400";
  list();msg.className="cm-m ok";msg.textContent="¡Gracias! Tu comentario fue publicado.";setTimeout(()=>{msg.textContent=""},3000);
 });
 g("cm-l").addEventListener("click",e=>{
  const lk=e.target.closest("[data-like]"),dl=e.target.closest("[data-del]");
  if(!lk&&!dl)return;
  const a=cmLoad(i),id=lk?lk.dataset.like:dl.dataset.del,c=a.find(o=>o.id===id);if(!c)return;
  newId=null;
  if(lk){c.l=c.l?0:1;c.k=Math.max(0,(c.k||0)+(c.l?1:-1));cmSave(i,a)}
  else if(confirm("¿Eliminar este comentario?"))cmSave(i,a.filter(o=>o.id!==id));
  list();
 });
 list();
}