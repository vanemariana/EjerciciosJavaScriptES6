// Crea una arrow function que tenga dos parametros a y b y 
// que por defecto el valor de a = 10 y de b = 5. Haz que la función muestre 
// por consola la suma de los dos parametros.

// 1.1 Ejecuta esta función sin pasar ningún parametro
const sumNumeros = () => { 
    const a = 10;
    const b = 5;
    const c = a + b;
    console.log("El valor de la suma total sin parámetros es: " + c);
 };
sumNumeros();

// 1.2 Ejecuta esta función pasando un solo parametro
const sumNumeros1Param = (a) => { 
    const b = 5;
    const c = a + b;
    console.log("El valor de la suma total con 1 parámetro es: " + c);
 };
sumNumeros1Param(10);

// 1.3 Ejecuta esta función pasando dos parametros
const sumNumeros2Param = (a, b) => { 
    const c = a + b;
    console.log("El valor de la suma total con 2 parámetros es: " + c);
 };
sumNumeros2Param(10, 5);