const btnEL = document.querySelector(".btn")
const inputEL = document.querySelector("input")
const messageEL = document.querySelector(".message")
const errorEL = document.querySelector(".error")

btnEL.addEventListener("click",displayMessage)

function displayMessage(){
    if (inputEL.value){
        messageEL.textContent = inputEL.value;
        inputEL.value= "";
    } else{
        errorEL.computedStyleMap.display = "block"
        setInterval(() =>{
            errorEL.style.display = "none"
        }, 10000)
    }
}