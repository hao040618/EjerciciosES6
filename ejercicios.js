//EJERCICIO 1
const suma = (a = 10, b = 5) => a + b;

//1.1
const sumaSinArgumentos = suma();
/* console.log(sumaSinArgumentos); */

//1.2
const sumaUnArgumento = suma(30);
/* console.log(sumaUnArgumento); */

//1.3
const sumaDosArgumentos = suma(25, 25);
/* console.log(sumaDosArgumentos); */

//2.1
const game = {title: 'The last us 2', gender: ['action', 'zombie', 'survival'], year: 2020};

const {title, gender, year} = game;
/* console.log(title, gender, year); */

//2.2
const fruits = ['Banana', 'Strawberry', 'Orange'];

const [fruit1, fruit2, fruit3] = fruits;
/* console.log(fruit1, fruit2, fruit3); */

//2.3
const animalFunction = () => {
    return {name: 'Bengal Tiger', race: 'Tiger'}
};

const {name: nameAnimal, race} = animalFunction();
/* console.log(`${nameAnimal} ${race}`); */

//2.4
const car = {name: 'Mazda 6', itv: [2015, 2011, 2020]};

const {name, itv} = car;
const [año1, año2, año3] = itv;
/* console.log(`${name} ${itv} ${año1} ${año2} ${año3}`); */

//3.1
const pointsList = [32, 54, 21, 64, 75, 43];

const newList = [...pointsList];
/* console.log(newList); */

//3.2
const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};

const newToyObject = {...toy};
/* console.log(newToyObject); */

//3.3
const newpointsList = [32, 54, 21, 64, 75, 43];
const newpointsLis2 = [54,87,99,65,32];

const fusionArrays = [...newpointsList, ...newpointsLis2];
/* console.log(fusionArrays); */

//3.4
const newtoy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']};

const newObject = {...newtoy, ...toyUpdate};
/* console.log(newObject); */

//3.5
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];

const newColors = [...colors];
newColors.splice(2, 1);
/* console.log(newColors); */

//4.1
/* const users = [
	{id: 1, name: 'Abel'},
	{id:2, name: 'Julia'},
	{id:3, name: 'Pedro'},
	{id:4, name: 'Amanda'}
];

const arrayNombres = users.map(user => user.name); */
/* console.log(arrayNombres); */

//4.2
const users = [
	{id: 1, name: 'Abel'},
	{id:2, name: 'Julia'},
	{id:3, name: 'Pedro'},
	{id:4, name: 'Amanda'}
];

const arrayCambioNombre = users.map(user => {
    if (user.name[0] === 'A') {
        user.name = 'Anacleto';
        return user.name;
    } return user.name; 
});

/* console.log(arrayCambioNombre); */

//4.3
const cities = [
	{isVisited:true, name: 'Tokyo'}, 
	{isVisited:false, name: 'Madagascar'},
	{isVisited:true, name: 'Amsterdam'}, 
	{isVisited:false, name: 'Seul'}
];

const arrayCiudadesVisitadas = cities.map(city => {
	if (city.isVisited === true) {
		return `${city.name}(Visitado)`;
	} return city.name;
});

/* console.log(arrayCiudadesVisitadas); */

//5.1
/* const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];

const edadesMayor18 = ages.filter(age => age > 18);

console.log(edadesMayor18); */

//5.2
const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];

const numerosPares = ages.filter(age => age % 2 === 0);

/* console.log(numerosPares); */

//5.3
/* const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'}, 
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
]; */

/* const streamersLoL = streamers.filter(streamer => streamer.gameMorePlayed === 'League of Legends'); */

/* console.log(streamersLoL); */

//5.4
const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

/* const streamersWithU = streamers.filter(streamer => streamer.name.includes('u'));

console.log(streamersWithU); */

//5.5
const streamersLegends = streamers.filter(streamer => {
	if (streamer.gameMorePlayed.includes('Legends') && streamer.age > 35) {
		streamer.gameMorePlayed = streamer.gameMorePlayed.toUpperCase();
		return streamer;
	} else if (streamer.gameMorePlayed.includes('Legends')) {
		return streamer;
	}
});

/* console.log(streamersLegends); */

//6.1
const numbers = [32, 21, 63, 95, 100, 67, 43];

const cien = numbers.find(number => number === 100);

/* console.log(cien); */

//6.2
/* const movies = [
	{title: 'Madagascar', stars: 4.5, date: 2015},
	{title: 'Origen', stars: 5, date: 2010},
	{title: 'Your Name', stars: 5, date: 2016}
]; */

/* const peliAño2010 = movies.find(movie => movie.date === 2010); */

/* console.log(peliAño2010); */

//6.3
const aliens = [
	{name: 'Zalamero', planet: 'Eden', age: 4029},
	{name: 'Paktu', planet: 'Andromeda', age: 32},
	{name: 'Cucushumushu', planet: 'Marte', age: 503021}
];
const mutations = [
	{name: 'Porompompero', description: 'Hace que el alien pueda adquirir la habilidad de tocar el tambor'},
	{name: 'Fly me to the moon', description: 'Permite volar, solo y exclusivamente a la luna'},
	{name: 'Andando que es gerundio', description: 'Invoca a un señor mayor como Personal Trainer'}
];

const cucushumushu = aliens.find(alien => alien.name === 'Cucushumushu');
const porompompero = mutations.find(mutation => mutation.name === 'Porompompero');

const alien = {...cucushumushu, mutation: {...porompompero}};

/* console.log(alien); */

//7.1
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

/* const totalNotas = exams.reduce((accumulator, exam) => accumulator + exam.score, 0);

console.log(totalNotas); */

//7.2
/* const totalNotas = exams.reduce((accumulator, exam) => {
	if (exam.score >= 5) {
		return accumulator + exam.score;
	} return accumulator;
}, 0); */

/* console.log(totalNotas); */

//7.3
/* const mediaNotas = exams.reduce((accumulator, exam) => {
	let suma = 0;
	suma = accumulator + exam.score;
	return suma;
},0); */

/* console.log(mediaNotas / exams.length); */

//8.1
const videogames = [
    {name: 'Final Fantasy VII', genders: ['RPG'], score: 9.5},
    {name: 'Assasins Creed Valhala', genders: ['Aventura', 'RPG'], score: 4.5},
    {name: 'The last of Us 2', genders: ['Acción', 'Aventura'], score: 9.8},
    {name: 'Super Mario Bros', genders: ['Plataforma'], score: 8.5},
    {name: 'Genshin Impact', genders: ['RPG', 'Aventura'], score: 7.5},
    {name: 'Legend of Zelda: Breath of the wild', genders: ['RPG'], score: 10},
];

const genderRPG = videogames.filter(videogame => videogame.genders.includes('RPG'));

const mediaRPG = genderRPG.reduce((accumulator, videogame) => accumulator + videogame.score, 0) / genderRPG.length;

/* console.log(mediaRPG); */

//9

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

let categorías = [];

for (const movie of movies) {
	if (movie.categories === "comedia" || "aventura" || "acción" || "thriller" || "animación") {
		categorías = [...categorías, ...movie.categories];
	}
}

const catSinDuplicados = [...new Set(categorías)];

/* console.log(categorías); */
/* console.log(catSinDuplicados); */

/* const newUsers = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 }
    }
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 }
    }
  },
  {
    name: "Pedro",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 }
    }
  },
  {
    name: "Cristina",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 }
    }
  }
]; */

/* let sumaTotal = 0;
let volumeArray = [];

for (const eachUser of newUsers) {
	let sounds = eachUser.favoritesSounds;
	for (const key in sounds) {
		sumaTotal = sumaTotal + sounds[key].volume;
		volumeArray.push(sounds[key].volume);
	}
} */

/* console.log(sumaTotal);
console.log(volumeArray); */

/* const mediaVolumen = sumaTotal / volumeArray.length;

console.log(mediaVolumen); */

//EJERCICIO 11

const newUsers = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 }
    }
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 }
    }
  },
  {
    name: "Pedro",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 }
    }
  },
  {
    name: "Cristina",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 }
    }
  }
];

let favoritesSoundsCount = {};

for (const eachUser of newUsers) {
  for (const key in eachUser.favoritesSounds) {
    if (favoritesSoundsCount[key] === undefined) {
      favoritesSoundsCount[key] = 1;
    } else if (favoritesSoundsCount[key] >= 1) {
      favoritesSoundsCount[key]++
    }
  }
}

/* console.log(favoritesSoundsCount); */

//EJERCICIO 12
const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

/* function findArrayIndex(array, text) {
  if (array.includes(text)) {
    console.log(`Se encuentra en la posición ${array.indexOf(text)}`);
  } else {
    console.log("No existe este personaje");
  }
} */

/* findArrayIndex(mainCharacters, "Anakin"); */

//EJERCICIO 13
/* function removeItem(array, text) {
  array.splice(array.indexOf(text), 1);
} */

/* removeItem(mainCharacters, "Anakin"); */
/* console.log(mainCharacters); */

//EJERCICIO 14
const rollDice = (numFaces) => {
  const randomValue = Math.floor(Math.random() * numFaces) + 1;
  return randomValue;
};

const result = rollDice(6);
/* console.log(result); */

//EJERCICIO 15
const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swap(array, indexOne, indexTwo) {
  [array[indexOne], array[indexTwo]] = [array[indexTwo], array[indexOne]];
  return array;
}

const intercambio = swap(fantasticFour, 3, 1);
console.log(intercambio);
/* console.log(fantasticFour); */