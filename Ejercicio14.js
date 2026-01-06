// Crea una función llamada rollDice() que reciba como parametro el numero de caras 
// que queramos que tenga el dado que deberá simular el codigo dentro de la función. 
// Como hemos dicho, que la función use el parametro para simular una tirada de dado 
// y retornar el resultado. Si no se te ocurre como hacer un numero aleatorio no te 
// preocupes! Busca información sobre la función de javascript Math.random()

function rollDice(numCaras) {
    const resultado = Math.floor(Math.random() * numCaras) + 1;  
    return resultado;      
}

const numCaras = 4;
const numDado = rollDice(numCaras);
console.log("El lanzamiento del dado genera como resultado: ");
console.log(numDado);