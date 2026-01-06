// 5.1 Dado el siguiente array, utiliza .filter() para generar un nuevo array 
// con los valores que sean mayor que 18
const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const agesArray = ages.filter(age => age > 18 );
console.log("Ejercicio 5.1: ");
console.log(agesArray);

// 5.2 Dado el siguiente array, utiliza .filter() para generar un nuevo array 
// con los valores que sean par.
const ages1 = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const agesPar = ages1.filter(age1 => age1 % 2 === 0);
console.log("Ejercicio 5.2: ");
console.log(agesPar);

// 5.3 Dado el siguiente array, utiliza .filter() para generar un nuevo array 
// con los streamers que tengan el gameMorePlayed = 'League of Legends'.
const streamers = [
    {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
 	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'}, 
 	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
 	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];
const streamers2 = streamers.filter(streamer => streamer.gameMorePlayed === 'League of Legends');
console.log("Ejercicio 5.3: ");
console.log(streamers2);

// 5.4 Dado el siguiente array, utiliza .filter() para generar un nuevo array 
// con los streamers que incluyan el caracter 'u' en su propiedad .name. Recomendamos 
// usar la funcion .includes() para la comprobación.
const streamersOtro = [
 	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
 	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
 	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
 	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];
// const streamersOtro2 = [];
// for (const element of streamersOtro) {
//     if (element.name.includes("u")) {
//         streamersOtro2.push(element);
//     }    
// }
// console.log("Ejercicio 5.4: ");
// console.log(streamersOtro2);
const streamersOtro2 = streamersOtro.filter(elemento => elemento.name.includes('u'));
console.log("Ejercicio 5.4: ");
console.log(streamersOtro2);

// 5.5 utiliza .filter() para generar un nuevo array con los streamers que incluyan 
// el caracter 'Legends' en su propiedad .gameMorePlayed. Recomendamos usar la funcion 
// .includes() para la comprobación.
// Además, pon el valor de la propiedad .gameMorePlayed a MAYUSCULAS cuando 
// .age sea mayor que 35.

const streameers = [
 	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
 	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
 	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
 	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];
const streameers2 = streameers.filter(elemento => elemento.gameMorePlayed.includes('Legends'));
console.log("Ejercicio 5.5: ");
for (const element of streameers2) {
    if(element.age > 35) {
        element.gameMorePlayed = element.gameMorePlayed.toUpperCase();
    }
}
console.log(streameers2);