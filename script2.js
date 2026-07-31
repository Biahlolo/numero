//eclarar variavel e o palpite
let numSec;
let palpite;

//está solicitando o seu palpite
palpite = prompt("Digite o seu palpite");

///mensagens que ira aparecer se acertar o palpite
if(numSec != palpite){
    alert("Voce é pé frio")

    //mensagens que ira aparecer se errar o palpite
} else { 
alert("voce é pé quente")

}

//comando utilizado para o computador escolher um numero aleatorio 
numSec = Math.floor(Math.random() * 10) + 1;
console.log(numSec);