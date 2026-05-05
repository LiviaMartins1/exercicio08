//Crie uma for que mostre a tabuada de um número, onde usúario informa qual numero será usado, o valor inicial e o valor final da tabuada

const readline = require('readline-sync')

let numero = readline.questionFloat('Informe o número que deseja para realizar para a tabuada:')
 
let numeroInicial = readline.questionFloat('Informe o número que deseja iniciar:')

let numeroFinal = readline.questionFloat('Informe o número final:')

for(let i = numeroInicial; i <= numeroFinal; i++){
    console.log(`${numero} x ${i} = ${numero*i}`)
}















