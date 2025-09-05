//Importo con Commonjs la funzione 
/*const names = require('./names.js');
const person= names('Noemi', 'Corsi');
console.log(person);

const hobby = require('./hobbies.js');
const hobbies= hobby('nuoto', 'lettura', 'film');
console.log(hobbies);*/


//Import con ESM 
import names from "./names.js"
//
//console.log(person);

import hobby from "./hobbies.js"
//const hobbies= hobby('nuoto', 'lettura', 'film');
//console.log(hobbies);



/*Importa la tua funzione da names.js
Importa la tua funzione da hobbies.js
Crea una funzione che non ha parametri. 
La funzione dovrebbe restituire un oggetto con due proprietà: fullName ed hobbies. 
All'interno della tua funzione, usa le tue due funzioni precedenti per costruire l'oggetto. */

function create_person() {
    const person = names('Noemi', 'Corsi');
    const person_hobbies= hobby('nuoto', 'lettura', 'film');
    return {
        fullName: person,
        hobbies: person_hobbies
    }
}
console.log(create_person());
