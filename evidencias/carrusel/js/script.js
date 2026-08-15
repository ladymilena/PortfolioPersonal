const btnleft = document.querySelector(".btn-left")
const btnright = document.querySelector(".btn-right")
const imagenes = document.querySelector(".images")



let imgMuestras = ["001","002","003","004"];

let contador = 0;

btnleft.addEventListener("click", izquierda);
btnright.addEventListener("click", derecha);

function derecha(){
    contador++;
    if(contador > 0){
        contador = imgMuestras.length+1;
    }
    imagenes.style.background = `url("/imagenes/${imgMuestras[contador]}.jpg")`;
}


function izquierda(){
    contador--;
    if(contador < 0){
        contador = imgMuestras.length-1;
    }
    imagenes.style.background = `url("/imagenes/${imgMuestras[contador]}.jpg")`;
}

