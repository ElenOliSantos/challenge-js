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

let purchase = parseFloat(prompt("Digite o valor da compra:"))
let height = Number(prompt("Digite o peso do pacote (KG)"))

if (purchase > 250) {
    console.log("Parabéns! Frete Grátis");
    break
} 
else if (height <= 1) {
    console.log("Valor do frete: R$15,00");
}
else if (height <= 5) {
    console.log("Valor do frete: R$25,00");
}

    