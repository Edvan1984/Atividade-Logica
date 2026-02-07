// EXERCICIO 1

console.log("Quantos anos você tem?  ");


let idade = Number(prompt("Digite sua idade:")) ;

if (idade >= 18) {
  alert("Você é maior de idade.");
} else {
  alert("Você é menor de idade.");
}


// EXERCICIO 2

let numero = Number(prompt("Digite um número:")) ;

if (numero > 0) {
  alert("O número é POSITIVO.");
} else {
  // Aqui entram os negativos e o zero
  alert("O número é NEGATIVO.");
}


// EXERCICIO 3

let nota = Number(prompt("Digite a nota do aluno (0 a 100):")) ;

if (nota >= 60) {
  alert("Aprovado");
} else {
  alert("Reprovado");
}

// EXERCICIO 4

let classeDeIdade = Number(prompt("Inserir a idade para verificação:")) ;

if (idade > 0 && idade > 12) {
  alert("Criança");
} else if (idade > 13 && idade < 17) 
  alert("Adolescente");
 else {
   alert("Adulto");}


//EXERCICIO 05

let num = Number(prompt("Digite um número:"));

if (num % 2 === 0) {
  alert("O número é PAR.");
} else {
  alert("O número é ÍMPAR.");
}

// NIVEL INTERMEDIARIO
//EXERCICIO 06

const num1 = Number(prompt("Digite o primeiro número"));
const num2 = Number(prompt("Digite o segundo número"));
const op = prompt("Digite a operação (+, -, *, /");

let resultado;

if (Number.isNaN(num1) || Number.isNaN(num2)) {
    alert("Erro: Digite apenas numero válido!")
}else if(op ==="+"){
    resultado = num1 + num2;
    alert("Resultado da soma: " + resultado)
}else if(op ==="-"){
    resultado = num1 - num2;
    alert("Resultado da subtracao: " + resultado)
}else if(op ==="*"){
    resultado = num1 * num2;
    alert("Resultado da multiplicacao: " + resultado)
}else if(op ==="/"){
    resultado = num1 / num2;
    alert("Resultado da divisao: " + resultado)
}


// EXERCICIO 07

let n1 = Number(prompt("Digite o primeiro número:"));
let n2 = Number(prompt("Digite o segundo número:"));
let n3 = Number(prompt("Digite o terceiro número:"));

let maior;

if (n1 >= n2 && n1 >= n3) {
  maior = n1;
} else if (n2 >= n1 && n2 >= n3) {
  maior = n2;
} else {
  maior = n3;
}

alert("O maior número é: " + maior);



// EXERCICIO 08

let ValorDaCompra = Number(prompt("Digite o valor da compra:  "));
let valorFinal;

if(num => 100){
    valorFinal = ValorDaCompra * 0.9;
    alert("Desconto aplicado! Valor final: R$ " + valorFinal.toFixed(2));
} else {
        alert("Sem desconto! Valor final: R$ " + valorFinal.toFixed(2));
}

// EXERCICIO 09

for(let numer = 1; numer <=10 ; numer++){
    alert("7 X " + numer + " = " + (7 * numer))
}



