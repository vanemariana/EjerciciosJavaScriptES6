// Crea una función llamada findArrayIndex que reciba como parametros un array de textos y un texto y devuelve 
// la posición del array cuando el valor del array sea igual al valor del texto que enviaste como parametro.
// Haz varios ejemplos y compruebalos.
// función:
function findArrayIndex(array, text) {
    let indice = 0;
    for (const element of array) {
        indice = mainCharacters.findIndex(element => element === text);         
    }
    console.log(indice);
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
const texto = "Chewbacca";
findArrayIndex(mainCharacters, texto);