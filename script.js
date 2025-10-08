function armazenarValor(){
//armazerna o valor
var userinput = document.getElementById("userinput").value;
//exibe valor
console.log("o valor da variavel e: "+ userinput);
//atualiza o conteudo
document.getElementById("ValorInserido").innerText = "o valor inserido e: " + userinput;
}