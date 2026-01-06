// Usando la función anterior beneficiate de poder conocer el indice del array 
// para crear una función llamada removeItem que pasandole un array y un texto 
// como parametros (los mismos parametros que en el anterior ejercicio) llame a 
// la función anteriormente creada findArrayIndex y obten el indice para 
// posteriormente usar la función de javascript .splice() para eliminar el 
// elemento del array.
// Finalmente retorna el array.
// De nuevo haz varios ejemplos para practicar y comprueba que funcionan 
// correctamente.
function findArrayIndex(array, text) {
    let indice = 0;
    for (const element of array) {
        indice = mainCharacters.findIndex(element => element === text);         
    }
    console.log("El índice es: ");
    console.log(indice);
    return indice;
}
function removeItem(mainCharacters, texto) {
    const indi = findArrayIndex(mainCharacters, texto); 
    //for (const elimina of mainCharacters) {
        let eliminado = mainCharacters.splice(indi,1);
    //}
    console.log("Elemento eliminado: ");
    console.log(eliminado);
    console.log("Arreglo mainCharacters modificado: ");
    console.log(mainCharacters);
}
//Ej array:
const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];
//Ej text
const texto = "Han Solo";
removeItem(mainCharacters, texto);
