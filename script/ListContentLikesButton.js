//The same button system but to ListContent page(The list page)
const botonLike = document.getElementById("corajon-button");//boton like
const corazonSwitch = document.getElementById("corazon-roto")//corazon
const prendeToJoan = document.getElementById("positive")//1
const apagaToJoan = document.getElementById("negative")//0

botonLike.addEventListener("click",() =>{
    const tato = corazonSwitch.classList.toggle('activo');

    if(tato){
        prendeToJoan.style.display = "flex"
        apagaToJoan.style.display = "none"
    }else{
        prendeToJoan.style.display = "none"
        apagaToJoan.style.display = "flex"
    }
})

//the back button system

const backBro = document.getElementById("devuelvetePa");

backBro.addEventListener("click",() =>{
    history.back();
})