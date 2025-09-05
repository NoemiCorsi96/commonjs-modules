//Importo con Commonjs la funzione 
/*const names = require('./names.js');
const person= names('Noemi', 'Corsi');
console.log(person);

const hobby = require('./hobbies.js');
const hobbies= hobby('nuoto', 'lettura', 'film');
console.log(hobbies);*/


//Import con ESM 
import names from "./names.js"
const person= names('Noemi', 'Corsi');
console.log(person);

import hobby from "./hobbies.js"
const hobbies= hobby('nuoto', 'lettura', 'film');
console.log(hobbies);