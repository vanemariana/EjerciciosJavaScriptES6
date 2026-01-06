// 2.1 En base al siguiente javascript, crea variables en base a las propiedades 
// del objeto usando object destructuring e imprimelas por consola. Cuidado, 
// no hace falta hacer destructuring del array, solo del objeto.
 const game = {title: 'The last us 2', gender: ['action', 'zombie', 'survival'], year: 2020}
 const { title, gender, year } = game; 
 console.log("Ejercicio 2.1 Películas: ");
 console.log("El titulo es: " + title);
 console.log("El género es: " + gender);
 console.log("El año es: " + year);

// 2.2 En base al siguiente javascript, usa destructuring para crear 3 variables 
// llamadas fruit1, fruit2 y fruit3, con los valores del array. Posteriormente
// imprimelo por consola.
  const fruits = ['Banana', 'Strawberry', 'Orange'];
  const[fruit1, fruit2, fruit3] = fruits;
  console.log("Ejercicio 2.2 Frutas: ");
  console.log("La primera fruta es: " + fruit1);
  console.log("La segunda fruta es: " + fruit2);
  console.log("La tercera fruta es: " + fruit3); 

// 2.3 En base al siguiente javascript, usa destructuring para crear 2 
// variables igualandolo a la función e imprimiendolo por consola.
  const animalFunction = () => {
      return {name: 'Bengal Tiger', race: 'Tiger'}
  };
  const {name, race} = animalFunction();
  console.log("Ejercicio 2.3 Animal: ");
  console.log("El nombre del animal es: " + name + " y la raza es: " + race);

// 2.4 En base al siguiente javascript, usa destructuring para crear las 
// variables name y itv con sus respectivos valores. Posteriormente crea 
// 3 variables usando igualmente el destructuring para cada uno de los años 
// y comprueba que todo esta bien imprimiendolo.
 const car = {name1: 'Mazda 6', itv: [2015, 2011, 2020] };
 const{name1, itv} = car;
 console.log("Ejercicio 2.4 Coche: ");
 console.log("El nombre del coche es: " + name1);
 console.log("Años de exposición del coche es: " + itv);
 const[año1, año2, año3] = itv;
 console.log("Años de exposición del coche con destructuring es: año1: " + año1 + " año2: " + año2 + " año3: " + año3);

