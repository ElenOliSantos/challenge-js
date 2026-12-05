// Bloco 2

// 6. Etanol ou gasolina?

// let gasoline = parseFloat(prompt("Digite o litro da gasolina:"))
// let etanol = parseFloat(prompt("Digite o litro do etanol:"))
// let diference = etanol / gasoline

// if (diference < 0.7) {

//     console.log("Mais vantajoso encher com etanol");
//     console.log(`Diferença porcentual: ${(diference * 100).toFixed(2)}%`);
// }
// else {
//     console.log("Mais vantajoso encher com gasolina");
//     console.log(`Diferença porcentual: ${(diference * 100).toFixed(2)}%`);
// }

// 7. Frete da loja virtual


// let purchase = parseFloat(prompt("Digite o valor da compra:"))
// let height = Number(prompt("Digite o peso do pacote (KG)"))

// if (purchase > 250) {
//     console.log("Parabéns! Frete Grátis");
// } 

// else if (height <= 1) {
//     console.log("Valor do frete: R$15,00");
// }

// else if (height <= 5) {
//     console.log("Valor do frete: R$25,00");
// }
// else {
//     let diference = (height - 5) * 4 + 25
//     console.log(`Valor do frete: R$${diference},00`);
// }

// 8. Bilheteria do cinema

// let ticket = 40
// let age = Number(prompt("Digite sua idade:"))
// let student = prompt("Você é estudante? (s/n)")
// let day = prompt("Que dia é hoje?")

// if (age < 12 || age >= 60 || student === "s" || student === "S") {
//     console.log(`Parabéns! seu valor é meia entrada. R$${ticket / 2},00`);
// }
// else if(day === "terça" || day === "terça feira" || day === "Terça"){
//     console.log(`Parabéns! seu valor é meia entrada. R$${ticket / 2},00`);
//     //divisão caso tenha alteração no preço do ingresso
// }
// else{
//     console.log(`Valor do ingresso: R$${ticket}`);
    
// }

//9. Saudação pelo horário

// const data = new Date();
// const minutes = data.getMinutes();
// const hours = data.getHours();

// const saudacao = hours <= 12 ? "Bom dia!" : hours <= 18 ? "Boa tarde!" : "Boa noite!";


// console.log(`Agora são ${hours} horas e ${minutes} minutos. ${saudacao}`);

// 10. Margem consignável

// let salary = parseFloat(prompt("Qual seu salário?"));
// let lending = parseFloat(prompt("Digite a parcela do empréstimo:"));
// let diference = salary * 0.3

// if (lending > diference) {
//     console.log(`NEGADO!! Parcela máxima permitida:R$${diference.toFixed(2)} `);
    
// }
// else {
//     console.log(`APROVADO!!`);
// }

//11. Plano de celular 

// let GB = Number(prompt("Digite quantos GB você usa por mês:"))

// if (GB <= 5) {
//     console.log("Use o plano B: são R$30,00 com 5 GB.");
    
// } else if (GB > 20) {
//     let diference = (GB - 5) * 3 + 30
//     console.log(`O plano mais adequado é o B. Ficando no total R$${diference.toFixed(2)}`);
// }
// else {
//     console.log("Use o plano A: são R$55 por até 20 GB");
    
// }

// 12. Prioridade no chamado
// let urgent = Number(prompt("Qual a sua urgência de 1 a 3:")) 
// let impact = Number(prompt("Qual o impacto de um chamado de suporte: (1 a 3)"))
// let total = urgent + impact

// if (total === 6) {
//     console.log("P1 Crítico!");
// } 

// else if(total === 5) {
//     console.log("P3 Alto");
// }

// else if (total === 3 || total === 4) {
//     console.log("P2 Médio");   
// }

// else {
//      console.log("P4 Baixo");
// }

// 13. Nota com bônus de presença

// let grade_one = parseFloat(prompt("Digite sua primeira nota:"))
// let grade_two = parseFloat(prompt("Digite sua segunda nota:"))
// let frequency = Number(prompt("Digite sua frequência em %"))
// let media = (grade_one + grade_two) / 2

// if (frequency < 75) {
//     console.log("Reprovado!!");
// }
// else if(frequency > 90) {
//     let total = Math.min(media + 0.5, 10)
//     console.log(`Sua média agora é: ${total}`); 
// }

// if (media >= 6) {
//     console.log("Aprovado!!");
// } 
// else {
//     console.log("Reprovado!!"); 
// }

// 14. Entrada à prova de erro

// let number = prompt("Digite um número:")

// if (number === "") {
//     console.log("Nada foi digitado.");
// }
// else if (number === null) {
//     console.log("Operação cancelada!");
// }
// //Não mudou nada ao usuário. Mudaria se o código tivesse o undefined.

// else {
//     let realnumber = Number(number)
   
// if (isNaN(number)) {
//     console.log("Valor inválido");
// }
//     else{
//     let double = number * 2
//     console.log(`Seu número dobrou!! Agora é ${double}`);
//     }
// }