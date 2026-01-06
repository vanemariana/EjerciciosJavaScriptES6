// 7.1 Dado el siguiente array, haz una suma de todos las notas de los examenes de 
// los alumnos usando la función .reduce().
const exams = [
     {name: 'Yuyu Cabeza Crack', score: 5}, 
     {name: 'Maria Aranda Jimenez', score: 1}, 
     {name: 'Cristóbal Martínez Lorenzo', score: 6}, 
     {name: 'Mercedez Regrera Brito', score: 7},
     {name: 'Pamela Anderson', score: 3},
     {name: 'Enrique Perez Lijó', score: 6},
     {name: 'Pedro Benitez Pacheco', score: 8},
     {name: 'Ayumi Hamasaki', score: 4},
     {name: 'Robert Kiyosaki', score: 2},
     {name: 'Keanu Reeves', score: 10}
];
const examsScore = exams.map(exam => exam.score);
const examsSum = examsScore.reduce((acc, valor) => acc + valor, 0);
console.log("Ejercicio 7.1: ");
console.log("Sumatoria de las notas de los exámenes: ");
console.log(examsSum);

// 7.2 Dado el mismo array, haz una suma de todos las notas de los examenes de los 
// alumnos que esten aprobados usando la función .reduce().
const summAllScore = examsScore.filter(scor => scor > 5 );
console.log("Ejercicio 7.2: ");
console.log(summAllScore);
const examsSumAllScore = summAllScore.reduce((accu, valorTotal) => accu + valorTotal, 0);
console.log("Sumatoria de las notas de los exámenes de alumnos aprobados: ");
console.log(examsSumAllScore);

// 7.3 Dado el mismo array, haz la media de las notas de todos los examenes .reduce().
const examsPromedio = examsScore.reduce((acc, valor) => acc + valor/examsScore.length, 0);
console.log("Ejercicio 7.3: ");
console.log("Media de las notas de los exámenes: ");
console.log(examsPromedio);