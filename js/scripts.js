"use strict";
const games=[
 ["The Witcher 3","5,0",5,"Embarque na aventura épica",1],
 ["GTA VI","5,0",5,"Viva o caos em Vice City",2],
 ["Battlefield 2042","4,2",4,"Embarque na aventura épica",3],
 ["Battlefield V","4,2",4,"Viva as maiores batalhas da Segunda Guerra",3],
 ["Assassin's Creed","4,9",5,"Descubra a origem dos Assassinos",4],
 ["The Sims 4","4,5",4,"Conquiste seus sonhos com seus Sims",5],
 ["Assassin's Creed Valhalla","4,5",4,"Conquiste a era viking!",4],
 ["Spider-Man","4,9",5,"Proteja Nova York com estilo",6],
 ["Need for Speed","4,8",5,"Corra pelas ruas",7],
 ["Batman: Arkham Knight","4,9",5,"Lute e proteja Gotham",8]
];
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;}
const cards=document.getElementById("cards");
games.forEach(([title,score,stars,desc,cover])=>{
  const card=el("article","card");
  const a=el("a","cover cover-"+cover);a.href="#assinatura";a.setAttribute("aria-label",title+" — ver planos de assinatura");
  a.append(el("span","",title));
  const body=el("div","card-body");
  body.append(el("h3","",title));
  const rating=el("div","rating","★".repeat(stars)+"☆".repeat(5-stars));
  rating.setAttribute("aria-label","Avaliação "+score+" de 5");
  rating.append(el("span","score",score));
  body.append(rating,el("p","",desc));
  card.append(a,body);cards.append(card);
});
// Tema
const root=document.documentElement,toggle=document.getElementById("theme-toggle");
function applyTheme(t){root.dataset.theme=t;toggle.setAttribute("aria-pressed",String(t==="dark"));}
let saved=null;try{saved=localStorage.getItem("unityplay-theme");}catch(e){}
applyTheme(saved==="light"||saved==="dark"?saved:(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"));
toggle.addEventListener("click",()=>{
  const next=root.dataset.theme==="dark"?"light":"dark";applyTheme(next);
  try{localStorage.setItem("unityplay-theme",next);}catch(e){}
});
// Menu mobile
const navToggle=document.querySelector(".nav-toggle"),menu=document.getElementById("menu");
navToggle.addEventListener("click",()=>{
  const open=menu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded",String(open));
  navToggle.setAttribute("aria-label",open?"Fechar menu":"Abrir menu");
});
menu.addEventListener("click",e=>{if(e.target.closest("a")){menu.classList.remove("open");navToggle.setAttribute("aria-expanded","false");}});
// Carrossel
const carousel=document.getElementById("carousel");
document.querySelectorAll("[data-carousel]").forEach(btn=>btn.addEventListener("click",()=>{
  carousel.scrollBy({left:(btn.dataset.carousel==="next"?1:-1)*carousel.clientWidth*.8,behavior:"smooth"});
}));
// CSRF + validação do formulário de contato
const form=document.getElementById("contact-form"),status=document.getElementById("form-status");
fetch("csrf.php",{credentials:"same-origin",headers:{Accept:"application/json"}})
  .then(r=>r.ok?r.json():Promise.reject(new Error("csrf")))
  .then(d=>{if(d&&typeof d.token==="string")document.getElementById("csrf-token").value=d.token;})
  .catch(()=>{status.textContent="Formulário indisponível sem servidor PHP — o processamento real está no repositório.";});
form.addEventListener("submit",e=>{
  const name=form.name.value.trim(),email=form.email.value.trim(),comment=form.comment.value.trim();
  if(!name||name.length>80||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>120||!comment||comment.length>1000){
    e.preventDefault();status.textContent="Confira nome, e-mail válido e comentário (até 1000 caracteres).";
  }
});
// Newsletter (demonstração local, sem envio)
const news=document.getElementById("newsletter-form"),newsStatus=document.getElementById("newsletter-status");
news.addEventListener("submit",e=>{
  e.preventDefault();
  const email=document.getElementById("newsletter-email").value.trim();
  newsStatus.textContent=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ?"Inscrição registrada nesta demonstração. Obrigado!"
    :"Digite um e-mail válido.";
  if(newsStatus.textContent.startsWith("Inscrição"))news.reset();
});
