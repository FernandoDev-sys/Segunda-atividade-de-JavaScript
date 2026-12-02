const digitar = prompt("Digite 2 para consultar");
console.log(digitar);
console.log(typeof digitar);
console.log(digitar === "2");
console.log(digitar === 2);

/*
"2" e 2 são diferentes na comparação estrita porque um é do tipo string
e o outro é do tipo number
Ao cancelar o valor recebido é mull
typeof não identifica null, para reconhecer cancelamento é preciso ser feita uma comparação
*/
