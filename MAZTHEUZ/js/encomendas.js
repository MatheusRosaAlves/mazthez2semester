//document.querySelector(".total").textContent = document.querySelector(".qtde").textContent * document.querySelector(".vu").textContent 

//captura as encomendas da tabela

var clientes = document.querySelectorAll(".cliente");

//passa por todas as encomendas e calcula um valor total

for (var count=0; count < clientes.length; count++){

clientes[count].querySelector(".total").textContent = clientes[count].querySelector(".qtde").textContent * clientes[count].querySelector(".vu").textContent;
}






//função de calculo do valor total

function calculaTotal(qtde,vu){
    var total=0;

    total = qtde * vu;

    return total;
}

// verifica se a quantidade é valida

if(qtde < 1 || isNaN(qtde)){
    //a  quantidade é menor q 1 ou nao é numerica
  clientes[count].querySelector(".qtde").textContent = "Quantidade inválida";  
  //texto da quantidade em vermelho
  clientes[count].style.color = "red";  

} else {



}





//var qtde = clientes[count].querySelector(".qtde").textContent

//var vu = clientes[count].querySelector(".vu").textContent

//clientes[count].querySelector(".total").textContent