// Funções Math
console.log(Math.floor(3.14)); // retorna para mim um valor inteiro ou um numero inteiro.
console.log(Math.floor(Math.random() * 100)); // retorna um numero aleatorio como inteiro.
console.log(Math.floor(Math.random() * 100)); // retorna um numero aleatorio entre 100.
console.log(Math.max(10,20)) // retorna o maior valor.

//1- guarda  um numero aleattorio em uma variavel
let numeroAleatorio = Math.random() * 100;
//2-Faça o numero ser um inteiro
let numeroInteiro = Math.floor(numeroAleatorio);
//3-Perguntem se o numero e maior que 10
if (numeroInteiro > 10) {
    console.log(`O numero ${numeroInteiro} é maior que 10`);
}
//4-Se for verdade,pergunta se e par ou impar
if (numeroInteiro % 2 === 0) {
    console.log(`O numero ${numeroInteiro} é par`);
} else {
    console.log(`O numero ${numeroInteiro} é impar`);
}
//5-se for par,faça aparecer serviço nacional de aprendizagem comercial
if (numeroInteiro % 2 === 0) {
    console.log("Serviço Nacional de Aprendizagem Comercial");
}
//6-se for impar,faça aparecer serviço nacional de aprendizagem industrial
else {
    console.log("Serviço Nacional de Aprendizagem Industrial");
}
//7-Faça um prompt para guardar o nome;
let nome = prompt("Digite seu nome:");
//8-Faça um prompt perguntando o que ele gosta de fazer entre:ver filmes,comer ou durmir,e guarde o que ele gosta em uma variavel
let atividade = prompt("O que você gosta de fazer? (ver filmes, comer ou dormir)");
//9-Faça um alert mostranto o nome e o que ele gosta de fazer
alert(`Olá ${nome}, você gosta de ${atividade}.`);
