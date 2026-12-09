//26.  Carrinho de compras

// let total = 0
// let count = 0
// let expensive = 0

// while (true) {
//     let item = prompt("Digite o preço dos itens:");

//     if(item === "fim") {
//         console.log("Sua compra acabou");
//         break

//     } else {
//         count++
//         total += Number(item)
//     }
//    if (item > expensive)
//         expensive = Number(item)
// }

//     if (total >= 300) {
//         console.log(`Parabéns! Você ganhou 10% de desconto. Seu total foi: R$${total.toFixed(2) * 0.9}. Seu item mais caro foi:R$${expensive.toFixed(2)}. Quantidade de itens: ${count}`);
//     } else {
//         console.log(`Seu total foi: R$${total.toFixed(2)}. Seu item mais caro foi:R$${expensive.toFixed(2)}. Quantidade de itens: ${count}`);
//         }

// 27. Bateria do celular

// let batery = 100
// let e = false
// let hour = 0

// let consume = Number(prompt("Qual o consumo da sua bateria em horas:"))


// while (batery > 0) {
//     hour++

//     if (batery <= 15 && e === false) {
//         e = true
//         consume = consume / 2

//         console.log(`Modo economia ligado na hora: ${hour}`);
//     }

//     batery -= consume;
// }
// console.log(`A bateria acabou em ${hour} horas`);


// 28. Quando o dinheiro dobra?

// let money = Number(prompt("Digite o valor investido:"))
// let rate = Number(prompt("Digite a taxa de rendimento mensal:"))
// let months = 0
// let double = money * 2

// while (money < double) {
//     money = money + (money * rate / 100)
//     months++
// }

// console.log(`Seu dinheiro dobrou!! Total agora é R$${money.toFixed(2)}. Meses investidos: ${months}.`);


// 29. O computador adivinha.

// let min = 1
// let max = 100
// let attempts = 0

// while (true) {
//     let guess = Math.floor((min + max) / 2)

//     let divination = prompt("Pense um número e tentarei acertá-lo! Responda com maior, menor ou acertou");
//     attempts++

//     if(divination === "maior") {
//         min = guess + 1
//         attempts++

//     } else if (divination === "menor") {
//         max = guess - 1
//         attempts++

//     } else if (divination === "acertou"){
//         console.log(`Uhulll! Foram em ${attempts} tentativas.`);
//         break
//     }
// }

// 30.Desafio integrador: máquina de snacks


// let total = 0;
// let sales = 0;

// let water_stock = 3;
// let soda_stock = 2;
// let chips_stock = 2;
// let chocolate_stock = 1;

// let option = "";

// while (option !== "sair") {
//     option = prompt("Escolha: A1, A2, B1, B2 ou sair:");

// let price = 0;
// let product = "";
// let stock = 0;

// switch (option) {
//     case "A1":
//         product = "Água";
//         price = 3.50;
//         stock = water_stock;
//         break;

//     case "A2":
//         product = "Refrigerante";
//         price = 6.00;
//         stock = soda_stock;
//         break;
    
//     case "B1":
//         product = "Salgadinho";
//         price = 7.50;
//         stock = chips_stock;
//         break;

//     case "B2":
//         product = "Chocolate";
//         price = 5.00;
//         stock = chocolate_stock;
//         break;
    
//     case "sair":
//         break;

//     default:
//         console.log("Código inválido!");
//         break;
//     }

// if (price > 0) {
//     if (stock > 0) {
//     let money = 0;

//     while (money < price) {
//         let payment = Number(prompt("Preço: R$" + price.toFixed(2) + ". Insira o dinheiro:"));
//         money += payment;
//         }

//         let change = money - price;
//         total += price;
//         sales++;

//         if (option === "A1") {
//             water_stock--;
//         } else if (option === "A2") {
//             soda_stock--;
//         } else if (option === "B1") {
//             chips_stock--;
//         } else if (option === "B2") {
//                 chocolate_stock--;
//         }

//         console.log("Produto: " + product);
//         console.log("Troco: R$" + change.toFixed(2));
//         } else {
//             console.log("Produto esgotado!");
//         }
//     }
// }

// console.log("Faturamento total: R$" + total.toFixed(2));
// console.log("Quantidade de vendas: " + sales);


