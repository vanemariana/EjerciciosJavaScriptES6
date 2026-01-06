// Dado el siguiente javascript usa forof para recorrer el array de películas, 
// genera un nuevo array con las categorías de las películas e imprime por 
// consola el array de categorías. Ten en cuenta que las categorías no deberían 
// repetirse.
// Para filtrar las categorías puedes ayudarte de la función .includes().

const movies = [
   {
     title: "Bracula: Condemor II",
     duration: 192,
     categories: ["comedia", "aventura"],
   },
   {
     title: "Spider-Man: No Way Home",
     duration: 122,
     categories: ["aventura", "acción"],
   },
   {
     title: "The Voices",
     duration: 223,
     categories: ["comedia", "thriller"],
   },
   {
     title: "Shrek",
     duration: 111,
     categories: ["comedia", "aventura", "animación"],
   },
];
const categoriaPeliculas = [];
const categoriaPeliculasSinRepetir = [];
let repetidoPeliculas = "";
let repetidoAdentro = "";
for (const element of movies) {
    repetidoPeliculas = element.categories;
    for (const elementAdentro of repetidoPeliculas) {
      repetidoAdentro = elementAdentro;
      categoriaPeliculas.push(repetidoAdentro); 
    }       
}
for (let i = 0; i < categoriaPeliculas.length; i++) {
  const elementOtro = categoriaPeliculas[i];
  if (!categoriaPeliculasSinRepetir.includes(elementOtro)) {
    categoriaPeliculasSinRepetir.push(elementOtro); 
    i--; 
  }  
}
console.log("Array de Categorias de Películas: ");
console.log(categoriaPeliculas);
console.log("Array de Categorias de Películas sin repetir: ");
console.log(categoriaPeliculasSinRepetir);
