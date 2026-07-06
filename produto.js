const principal=document.getElementById("imagemPrincipal");

const thumbs=document.querySelectorAll(".thumb");

thumbs.forEach(img=>{

img.onclick=()=>{

principal.src=img.src;

document.querySelector(".active").classList.remove("active");

img.classList.add("active");

}

});