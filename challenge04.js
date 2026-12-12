// 20. Agenda de horários

// console.log("Horários de atendimentos disponíveis:")

// for (let h = 8; h <= 12; h++) {

//     for (let m = 0; m < 60; m+= 15) {
//         if(h <= 9) {
//             if (m === 0) {
//             console.log(`0${h}:0${m}`);
//             } else {
//                 console.log(`0${h}:${m}`);  
//             }
//         }
//         if(h >= 10 && h < 12) {
//             if (m === 0) {
//             console.log(`${h}:0${m}`);
//             } else {
//                 console.log(`${h}:${m}`);  
//             }
        
//         }
//         if(h === 12){
//             console.log(`Agora são ${h}:00. Sem horários de atendimento disponíveis.`);
//         }
            
//     }

// }

//21. Escada de blocos

// let height = Number(prompt("Digite uma altura:"))

// for (let s = height - 1; s >= 0; s--) {
//     const hash = height - s
//     let line = "";

//     for (let i = 0; i < s; i++) {
//         line += " ";
//         }
//         for (let h = 0; h < hash; h++){
//             line += "#";
        
//         }
//     console.log(line);
// }

//22. Palíndromo


// let word = prompt("Digite uma palavra:")
// let reverse = "";

// for (let i = word.length - 1; i >= 0; i--) {
//     reverse += word[i]
// }

// console.log(`Palavra original: ${word}`);
// console.log(`Palavra invertida: ${reverse}`);

// if(word === reverse) {
//     console.log("É um palíndromo!");
// } else {
//     console.log("Não é uma palíndromo!");
    
// }

// 23. Raio-X da frase

// let phrase = prompt("Digite uma frase:").toLowerCase()
// let vowel = 0;
// let consonants = 0;
// let spaces = 0;
// let numbers = 0;

// for (let i = 0; i < phrase.length; i++) {

//     let character = phrase[i]

//     switch(character) {
//         case "a":
//         case "e":
//         case "i":
//         case "o":
//         case "u":
//             vowel++
//             break
//     default:
//         if(character >= "0") {
//             numbers++
//         } else if (character === " ") {
//             spaces++
//         } else if (character >= "a") {
//             consonants++
//             }
//      break
//     }

// }

// console.log(`Número de vogais: ${vowel}`);
// console.log(`Número de consoantes: ${consonants}`);
// console.log(`Número de espaços: ${spaces}`);
// console.log(`Quantidade de números: ${numbers}`);


// 24. Poupança programada

// let deposit = Number(prompt("Digite o depósito mensal:"))
// let months = Number(prompt("Digite os meses:"))
// let balance = 0
// let total = 0

//     for (let i = 1; i <= months; i++) {
//         balance += deposit
//         total += deposit
//         balance += balance * 0.005

//         console.log(`Mês: ${i}. Total rendido esse mês: ${balance.toFixed(2)}`);
        
//     }

//     let total_deposit = balance - total

//     console.log(`Saldo final: R$${balance}`);
//     console.log(`Total que rendeu: R$${total_deposit.toFixed(2)}`);
    
    
// 25. Apuração da eleição do grêmio

// let candidate = 0;
// let candidate2 = 0;
// let candidate3 = 0;
// let none = 0;

// for(let i = 0; i < votes; i++) {
//     let vote = Number(prompt("Digite seu voto (1,2,3 ou 0):"));

//     if(vote === 1) {
//         candidate++
//     } else if (vote === 2) {
//         candidate2++
//     } else if(vote === 3) {
//         candidate3++
//     } else if(vote === 0) {
//         none++
//     }

// } if(candidate === candidate2 && candidate2 === candidate3) {
//     console.log("Empate!");
    
// } else if (candidate > candidate2 && candidate > candidate3) {
//     console.log("Candidato 1 venceu!");
    
// }  else if (candidate2 > candidate && candidate2 > candidate3) {
//     console.log("Candidato 2 venceu!");
    
// } else if (candidate3 > candidate2 && candidate3 > candidate) {
//     console.log("Candidato 3 venceu!");
    
// } else{
//     console.log("Empate entre dois candidatos");
    
// }
// console.log(`Candidato 1: ${candidate} votos`);
// console.log(`Candidato 2: ${candidate2} votos`);
// console.log(`Candidato 3: ${candidate3} votos`);
// console.log(`Votos nulos: ${none}`);


