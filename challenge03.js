//15. Rodízio de São Paulo

// let sign = Number(prompt("Digite o numero do final da placa:"));
// let hours = Number(prompt("Que horas vai ser?"))
// let day = prompt("Qual é o dia da semana?").toLowerCase();

// if (hours >= 7 && hours <= 10 || hours >= 17 && hours <= 20) {
//     console.log("Tá liberado! Pode circular!");
// }
// else {
// switch (day) {
//     case "segunda":
//     case "segunda-feira":
//         if (sign === 1 || sign === 2) {
//             console.log("Bloqueado!");
//         } else {
//             console.log("Liberado!");
//         }
//         break

//     case "terça":
//     case "terça-feira":
//         if(sign === 3 || sign === 4) {
//             console.log("Bloqueado!");
//         } else {
//             console.log("Liberado!");
//         }
//         break
//     case "quarta":
//     case "quarta-feira":
//         if(sign === 5 || sign === 6) {
//             console.log("Bloqueado!");
//         }else {
//             console.log("Liberado!");
//         }
//         break
//     case "quinta":
//         case "quinta-feira":
//         if(sign === 7 || sign === 8) {
//             console.log("Bloqueado!");
//         }else {
//             console.log("Liberado!");
//         }
//         break
//     case "sexta":
//     case "sexta-feira":
//         if (sign === 9 || sign === 0) {
//             console.log("Bloqueado!");
//         }else {
//             console.log("Liberado!");
//         }
//         break

//         default:
//         console.log("Número inválido");
    
//     case "sábado":
//     case "sabado":
//     case "domingo":
//         console.log("Pode circular! Fim de semana não tem rodízio.");
//         break
//     }
// }

// 16. Status HTTP

// let code = prompt("Digite o código e direi o significado de status HTTP:")

// switch(code) {
//     case "200":
//         console.log("Processado com sucesso pelo servidor.");
//     break

//     case "201":
//         console.log("Solicitação concluída e resultou na criação de um recurso.");
//     break

//     case "301":
//         console.log("URL movida permanentemente para um novo endereço.");   
//     break

//     case "400":
//         console.log("Solicitação cancelada por erro na estrutura de comunicação pelo navegador ou aplicativo");  
//     break

//     case "401":
//         console.log("Credenciais de usuário inválida. Servidor não te reconhece.");  
//     break

//     case "403":
//         console.log("Usuário não possui autorização para visualizar a página."); 
//     break

//     case "404":
//         console.log("Solicitação foi aceita, mas conteúdo não existe na URL.");
//     break

//     case "500":
//         console.log("Erro interno do servidor não identificado.");
//     break

//     default:
//         if (code >= 200 && code < 300) {
//             console.log("Na categoria dos 200. O status HTTP consta como sucesso.");
//         }
//         else if (code >= 400 && code < 500) {
//             console.log("Na categoria dos 400. O status HTTP consta como erro do cliente.");
//         }
//         else if (code >= 500 && code < 600) {
//             console.log("Na categoria dos 500. O status HTTP consta como erro do servidor.");
//         }
//         else {
//             console.log("Digite um valor válido!!");
//         }
// }

// 17. Rastreio do delivery

// let order_status = prompt("Digite a letra do status do seu pedido:").toLowerCase();

// switch(order_status) {
//     case "p":
//         console.log("Seu status é pendente.");    
//     break

//     case "a":
//             console.log("Seu status é pedido aceito.");    
//     break
//     case "s":
//             console.log("Seu status é pedido saiu para entrega");    
//     break
//     case "e":
//             console.log("Seu status é pedido entregue");    
//     break
//     case "c":
//             console.log("Seu status é pedido cancelado.");    
//     break
//     default:
//         console.log("Digite um status válido!");
// }

//  let customer_cancellation = prompt("Gostaria de cancelar seu pedido? (s/n)").toLowerCase();

// if (customer_cancellation === "s") {
//     switch (order_status) {
//     case "p":
//     case "a":
//         console.log("Seu pedido ainda pode ser cancelado.");
//     break

//     case "s":
//     case "e":
//         console.log("Seu pedido não pode mais ser cancelado.");
//     break

//     case "c":
//         console.log("Seu pedido já foi cancelado.");       
//         }
//      default:
//          console.log("Digite um status válido.")
// }
// else {
//     console.log("Muito obrigado pela sua compra!");
//     }

//  18. Casa de câmbio

// let value = parseFloat(prompt("Digite o valor em reais:"))

// let code = prompt("Digite o código da moeda para conversão: (Ex: USD)").toLowerCase();

// switch (code) {
//     case "usd":
//         value /= (5.7 * 1.02)
//         console.log(`O valor que irá receber é $${value.toFixed(2)}`);
//     break

//     case "eur":
//         value /= (6.18 * 1.02)
//         console.log(`O valor que irá receber é $${value.toFixed(2)}`);
//     break

//     case "asr":
//         value /= (0.0035 * 1.02)
//         console.log(`O valor que irá receber é $${value.toFixed(2)}`);
//     break

//     case "jpy":
//         value /= (28 * 1.02)
//         console.log(`O valor que irá receber é $${value.toFixed(2)}`);
//     break

//     default:
//         console.log("Não temos essa moeda disponível.");
// }

// 19. Conta de luz

// let consume = Number(prompt("Digite o consumo em kWh:"))
// let flag = prompt("Digite a bandeira:").toLowerCase();
// let additional = consume / 100
// let price = consume * 0.8

// switch (flag) {
//     case "verde":
//     console.log(`Bandeira verde sem custo. Valor aproximado que irá pagar: R$${price}`);
//     break

//     case "amarelo":
//     case "amarela":
//         price += additional * (0.02 * 100)

//     console.log(`Valor aproximado que irá pagar: R$${price.toFixed(2)}`);
//     break

//     case "vermelha 1":
//     case "vermelho 1":
//     case "vermelha patamar 1":
//     case "vermelho patamar 1":
//         price += additional * (0.04 * 100)
//     console.log(`Valor aproximado que irá pagar: R$${price.toFixed(2)}`);
//     break

//     case "vermelha 2":
//     case "vermelho 2":
//     case "vermelha patamar 2":
//     case "vermelho patamar 2":
//         price += additional * (0.08 * 100)
//     console.log(`Valor aproximado que irá pagar: R$${price.toFixed(2)}`);
//     break

//     default:
//         console.log("Valor inválido!");
// }