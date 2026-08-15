const kits = ["kick", "tom", "crash", "snare"];
const containerEL = document.querySelector(".container")

kits.forEach((kits) =>{
    const btnEL = document.createElement("button");
    btnEL.classList.add("btn");
    containerEL.appendChild(btnEL)
    btnEL.innerText = kits
    btnEL.style.backgroundImage = `url(images/${kits}.png`
    const audioEL = document.createElement("audio");
    audioEL.src = `sounds/${kits}.mp3`
    containerEL.appendChild(audioEL)

    btnEL.addEventListener("click",()=>{
        audioEL.play()
    })

    document.addEventListener("keydown", (e)=>{
        if (e.key === kits.slice(0,1)){
            audioEL.play()
            btnEL.style.transform = "scale(0.9)";
        }
        setTimeout(() => {
            btnEL.style.transform = "scale(1)"
        })
    })
});