// 8.1 Dado el siguiente javascript filtra los videojuegos por gender = 'RPG' usando 
// .filter() y usa .reduce() para conseguir la media de sus .score. 
// La función .find() también podría ayudarte para el contrar el genero 'RPG' en el 
// array .gender.

const videogames = [
     {name: 'Final Fantasy VII', genders: ['RPG'], score: 9.5},
     {name: 'Assasins Creed Valhala', genders: ['Aventura', 'RPG'], score: 4.5},
     {name: 'The last of Us 2', genders: ['Acción', 'Aventura'], score: 9.8},
     {name: 'Super Mario Bros', genders: ['Plataforma'], score: 8.5},
     {name: 'Genshin Impact', genders: ['RPG', 'Aventura'], score: 7.5},
     {name: 'Legend of Zelda: Breath of the wild', genders: ['RPG'], score: 10},
];
console.log("Filter de videojuegos por gender = 'RPG'");
const viodeogamesRPG = videogames.filter(genero => genero.genders.includes('RPG'));
console.log(viodeogamesRPG);

const sumaScore = videogames.map(juego => juego.score);
console.log("Sumatoria de Score: ");
console.log(sumaScore);
const mediaScore = sumaScore.reduce((acc, valor) => acc + valor/sumaScore.length, 0);
console.log("Media de Score: ");
console.log(mediaScore);
