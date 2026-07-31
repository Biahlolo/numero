let numSec = Math.floor(Math.random() *10) +1;
console.log(numSec);

function jogoDaVida() {
     let palpite = Number(document.getElementById("palpite").value);

    if (numSec === palpite) {
        document.getElementById("texto").innerText = "Acertou mizera!!!";
    } else {
        document.getElementById("texto").innerText =" Errou feiooooo!!!";
    }
}