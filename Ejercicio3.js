// 3.1 Dado el siguiente array, crea una copia usando spread operators.
console.log("Ejercicio 3.1: ");
const pointsList = [32, 54, 21, 64, 75, 43];
const pointsListCopy = [...pointsList];
console.log(pointsListCopy);


// 3.2 Dado el siguiente objeto, crea una copia usando spread operators.
console.log("Ejercicio 3.2: ");
const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyCopy = {...toy};
console.log(toyCopy);

// 3.3 Dado los siguientes arrays, crea un nuevo array juntandolos usando 
// spread operatos.
console.log("Ejercicio 3.3: ");
const pointsList0 = [32, 54, 21, 64, 75, 43];
const pointsLis2 = [54,87,99,65,32];
const pointsListNuevo = [...pointsList0, ...pointsLis2];
console.log(pointsListNuevo);

// 3.4 Dado los siguientes objetos. Crea un nuevo objeto fusionando los dos 
// con spread operators.
console.log("Ejercicio 3.4: ");
const toy1 = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']}
const toyNew = {...toy1, ...toyUpdate}
console.log(toyNew);

// 3.5 Dado el siguiente array. Crear una copia de él eliminando la posición 2 
// pero sin editar el array inicial. De nuevo, usando spread operatos.
console.log("Ejercicio 3.5: ");
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const [pCero, pUno, , pTres, pCuatro] = colors;
const colorsCopy = [pCero, pUno, pTres, pCuatro];
console.log(...colorsCopy);


