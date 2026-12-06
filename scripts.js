console.log("Script carregado com sucesso!"); 

/* Função para abrir o formulário de contato 

tipos de variáveis em JavaScript:
- var: é uma variável de escopo global ou de função, dependendo de onde é declarada. Pode ser redeclarada e atualizada.
- let: é uma variável de escopo de bloco, o que significa que só está disponível dentro do bloco em que foi declarada. Pode ser atualizada, mas não redeclarada no mesmo escopo.
- const: é uma variável de escopo de bloco que não pode ser atualizada ou redeclarada. Deve ser inicializada com um valor no momento da declaração.

const numero1=100
var numero2="1kg"
let numero3=10
var

const numero1 = 100;
var numero2 = "1kg" ;
let numero3 = 10;

console.log(numero1);
console.log(numero2);
console.log(numero3);

var soma = numero1 + numero3;

console.log(soma1);

const soma2 = numero1 * numero3 / 10;
console.log(soma2);

FUNÇÕES:

Um trecho de codigo que só é executado
quando tiver uma chamado a essa função.

const sal = "sal";
const arroz = "arroz";

console.log(sal, arroz + " estão muito caro!!!");

const feijao = 5.90;
const macarrao = 4.89;
const leite = 5.90;
const pastaDente = 3.87;
const paoForma = 5.50; 

function pdv(){
const soma = feijao + macarrao + leite + pastaDente + paoForma;
console.log(soma);
pdv();
}

Objetivos: Acões a ser feita.

1 - Qual botão ou botes será clicado?
2 - Qual formulário será mostrado?
3 - Qual máscara?
4 - O que mostrar?
    - Trazer o formulário.
    - Centralizar o formulário na tela.
    - Exibir a máscara.


*/

const formulario = document.querySelector(".formulario");
const mascara = document.querySelector(".mascara-formulario");


function mostrarFormulario(){

    formulario.style.left = "50%";
    formulario.style.transform = "translateX(-50%)";
    mascara.style.visibility = "visible"; 
}

function esconderFormulario(){

    formulario.style.left = "-260px";
    formulario.style.transform = "translateX(0%)";
    mascara.style.visibility = "hidden"; 
}






