const inicio = new Date("2023-02-11T00:00:00")

function atualizar(){

const agora = new Date()

let diff = agora - inicio

const s = Math.floor(diff/1000)%60
const m = Math.floor(diff/1000/60)%60
const h = Math.floor(diff/1000/60/60)%24
const d = Math.floor(diff/1000/60/60/24)

document.getElementById("contador").innerHTML =
d+" dias "+h+"h "+m+"m "+s+"s"

}

setInterval(atualizar,1000)


function abrirCarta(){

document.getElementById("carta").classList.remove("hidden")

}


let clicks = 0

document.getElementById("gameHeart").onclick = function(){

clicks++

document.getElementById("gameText").innerText =
"corações: "+clicks+"/10"

if(clicks >= 10){

document.getElementById("pergunta").classList.remove("hidden")

}

}


function sim(){

document.getElementById("final").classList.remove("hidden")

explosao()

}


function explosao(){

for(let i=0;i<30;i++){

const heart=document.createElement("div")

heart.className="floating-heart"

heart.innerHTML="💗"

heart.style.left=Math.random()*100+"vw"

heart.style.animationDuration=(3+Math.random()*2)+"s"

document.body.appendChild(heart)

setTimeout(()=>{

heart.remove()

},5000)

}

}


function mostrarSegredo(){

document.getElementById("segredo").classList.remove("hidden")

}