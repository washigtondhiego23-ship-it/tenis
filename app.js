const cursor=document.querySelector(".cursor");
const cursor2=document.querySelector(".cursor2");

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";
cursor.style.top=e.clientY+"px";

cursor2.style.left=e.clientX-14+"px";
cursor2.style.top=e.clientY-14+"px";

});

window.addEventListener("scroll",()=>{

let altura=document.documentElement.scrollHeight-window.innerHeight;

let progresso=(window.scrollY/altura)*100;

document.getElementById("progressBar").style.width=progresso+"%";

});

const botao=document.querySelector(".menu-btn");

const menu=document.querySelector(".menu");

botao.onclick=()=>{

menu.classList.toggle("active");

};
// Entrada dos cards

const produtos=document.querySelectorAll(".produto");

function aparecer(){

produtos.forEach(card=>{

let top=card.getBoundingClientRect().top;

if(top<window.innerHeight-120){

card.classList.add("show");

}

});

}

window.addEventListener("scroll",aparecer);

aparecer();

// Pesquisa

const pesquisa=document.getElementById("pesquisa");

pesquisa.addEventListener("keyup",()=>{

let valor=pesquisa.value.toLowerCase();

produtos.forEach(card=>{

let nome=card.querySelector("h3").textContent.toLowerCase();

card.style.display=nome.includes(valor)?"block":"none";

});

});

// Filtro

const marca=document.getElementById("marca");

marca.onchange=()=>{

produtos.forEach(card=>{

if(marca.value=="todos"){

card.style.display="block";

return;

}

card.style.display=

card.dataset.marca==marca.value

?

"block"

:

"none";

});

};

// 3D

produtos.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const x=e.offsetX/card.offsetWidth-.5;

const y=e.offsetY/card.offsetHeight-.5;

card.style.transform=

`rotateY(${x*18}deg) rotateX(${y*-18}deg)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="rotateY(0) rotateX(0)";

});

});