const quantidade = 9;
const estoque = 8;
const disponivel = quantidade > 0 && quantidade <= estoque;
console.log(disponivel);
console.log(!disponivel);

const opcao = prompt("Digite uma opção: escolha 1 ou 2");

if(opcao === "1" || opcao === "2") {
  alert("Opção aceita.");
}else{
  alert("Opção não aceita");
}

/*
Usamos && quando as duas condições são satisfeitas
Usamos || quando pelo menos uma condição for verdadeira
! inverte o resultado booleano
*/