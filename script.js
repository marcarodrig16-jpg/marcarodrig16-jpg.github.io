const btnAbrir = document.querySelector("#Abrir");
const btnCerrar = document.querySelector("#Cerrar");

//Abrir Carta
btnAbrir.addEventListener("click", ()=>{
    const ElementoSuperior = document.querySelector(".superior");
    ElementoSuperior.classList.add("abrir-superior");
    
    const IconoCorazon = document.querySelector(".bxr");
    IconoCorazon.classList.add("bx-rotada");

    setTimeout(() => {
    const ElementoMensaje = document.querySelector(".mensaje");
     ElementoMensaje.classList.add("abrir-mensaje");
     ElementoSuperior.style.zIndex = -1;
        }, 700);
    
});


//Cerrar Carta
btnCerrar.addEventListener("click", ()=>{
    const ElementoSuperior = document.querySelector(".superior");
     
     const ElementoMensaje = document.querySelector(".mensaje");
     ElementoMensaje.classList.remove("abrir-mensaje");
    

    
      setTimeout(() => {
    const IconoCorazon = document.querySelector(".bxr");
    IconoCorazon.classList.remove("bx-rotada");

     ElementoSuperior.style.zIndex = 0;
     ElementoSuperior.classList.remove("abrir-superior");
        }, 700);    
});

//Con Click Carta
const contenedor = document.querySelector("#AbrirContenedor")
contenedor.addEventListener("click", ()=>{



});
