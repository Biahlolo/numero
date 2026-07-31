let numSec = Math.floor(Math.random() * 10) + 1;
console.log(numSec)
const acerto = new Audio("som/de.mp3");
const erro = new Audio("som/a.mp3");
const gameOver = new Audio("som/fah.mp3");

let tentativa = 0;

function jogoDaVida() {

    tentativa++;

    let palpite = Number(document.getElementById("palpite").value);
    let resultado = document.getElementById("texto");

    if (numSec === palpite) {

        acerto.play();

        resultado.innerText =
            `Acertou mizera!! Você usou ${tentativa} tentativa(s)!`;

        document.getElementById("img").src =
            "https://media1.tenor.com/m/FfnVJpILruEAAAAd/tigrinho-jogo-tigrinho.gif";

        numSec = Math.floor(Math.random() * 10) + 1;
        console.log(numSec);

        document.getElementById("palpite").value = "";
        tentativa = 0;

    } else {

        if (tentativa >= 5) {

            gameOver.play();

            document.getElementById("img").src =
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoD6FySptfO2QB2V_oBRs0YW98TmqDTvzM8Q&s";

            resultado.innerText =
                `Você perdeu, Pé frio!! O número era ${numSec}`;

            numSec = Math.floor(Math.random() * 10) + 1;
            console.log(numSec);

            document.getElementById("palpite").value = "";
            tentativa = 0;

        } else {

            erro.play();

            document.getElementById("img").src =
                "C:\Users\beatriz.8941\Documents\exemplo 8\pt.png";

            if (palpite > numSec) {

                resultado.innerText =
                    `Errou feio! O número secreto é menor que ${palpite}!`;

            } else {

                resultado.innerText =
                    `Errou feio! O número secreto é maior que ${palpite}!`;
            }
        }
    }
}