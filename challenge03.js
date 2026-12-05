//15. Rodízio de São Paulo

let sign = Number(prompt("Digite o numero do final da placa:"));
let hours = Number(prompt("Que horas vai ser?"))
let day = prompt("Qual é o dia da semana?").toLowerCase();

if (hours >= 7 && hours <= 10 || hours >= 17 && hours <= 20) {
    console.log("Tá liberado! Pode circular!");
}
else {
switch (day) {
    case "segunda":
        if (sign === 1 || sign === 2) {
            console.log("Bloqueado!");
        } else {
            console.log("Liberado!");
        }
        break

    case "terça":
        if(sign === 3 || sign === 4) {
            console.log("Bloqueado!");
        } else {
            console.log("Liberado!");
        }
        break
    case "quarta":
        if(sign === 5 || sign === 6) {
            console.log("Bloqueado!");
        }else {
            console.log("Liberado!");
        }
        break
    case "quinta":
        if(sign === 7 || sign === 8) {
            console.log("Bloqueado!");
        }else {
            console.log("Liberado!");
        }
        break
    case "sexta":
        if (sign === 9 || sign === 0) {
            console.log("Bloqueado!");
        }else {
            console.log("Liberado!");
        }
        break
        default:
        console.log("Número inválido");
    
    case "sábado":
    case "sabado":
    case "domingo":
        console.log("Pode circular! Fim de semana não tem rodízio.");
    }
}

