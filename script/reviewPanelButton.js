const reviewBack = document.getElementById("back-button");

reviewBack.addEventListener("click",() =>{
    history.back();
})

//este apartado es para el botton de likes en los botones del panel de resrnas
const corazonButton = document.getElementById("like-button")
const corajon = document.getElementById("corazon")
const on = document.getElementById("1")
const off = document.getElementById("0")

corazonButton.addEventListener("click",() =>{
    const ready = corajon.classList.toggle('activo');//al presionar el boton se activa la clase alterna de corazon
    
    if(ready){//verifica,si es cierto aparece 1 si no aparece 0
    off.style.display = "none"
    on.style.display = "flex"
    }else{
    off.style.display = "flex"
    on.style.display = "none"
    }
})



//this is to get get the id attribute,and to go to the album
document.addEventListener("click",(t) =>{
    const card = t.target.closest("#go-to-album")
    if(!card) return;

    const parametros = new URLSearchParams(window.location.search);
    const id = card.getAttribute("materia-id") || Urlparams.get("id");

    if(id !== null){
       window.location.href = `albums.html?id=${id}`;
    }
})



