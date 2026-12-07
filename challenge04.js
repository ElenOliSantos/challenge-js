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

let height = Number(prompt("Digite uma altura:"))

for (let s = 0; s <= height; s++) {
    if (height > 0)
        console.log(" ");
    
}



