// 4.1 Dado el siguiente array, devuelve un array con sus nombres 
// utilizando .map().
const users = [
	{id: 1, name: 'Abel'},
 	{id:2, name: 'Julia'},
 	{id:3, name: 'Pedro'},
 	{id:4, name: 'Amanda'}
 ];
console.log("Ejercicio 4.1: ");
const nameUsers = users.map(user => user.name);
console.log(nameUsers);

// 4.2 Dado el siguiente array, devuelve una lista que contenga los valores 
// de la propiedad .name y cambia el nombre a 'Anacleto' en caso de que 
// empiece por 'A'.
const users1 = [
 {id: 1, name: 'Abel'},
 {id:2, name: 'Julia'},
 {id:3, name: 'Pedro'},
 {id:4, name: 'Amanda'}
];
console.log("Ejercicio 4.2: ");
for (const element of users1) {
 if (element.name[0]=="A") {
  element.name="Anacleto"
 }  
}
const nameUsers1 = users1.map(user1 => user1.name);
console.log(nameUsers1);

// 4.3 Dado el siguiente array, devuelve una lista que contenga los valores 
// de la propiedad .name y añade al valor de .name el string ' (Visitado)' 
// cuando el valor de la propiedad isVisited = true.
 const cities = [
    {isVisited:true, name: 'Tokyo'}, 
    {isVisited:false, name: 'Madagascar'},
    {isVisited:true, name: 'Amsterdam'}, 
    {isVisited:false, name: 'Seul'}
];
for (const element of cities) {
   if (element.isVisited==true) {
        element.name = element.name + " visitado";
   } 
}
console.log("Ejercicio 4.3: ");
const cities1 = cities.map(citie => citie.name);
console.log(cities1);