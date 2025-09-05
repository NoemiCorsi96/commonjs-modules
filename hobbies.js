/*Crea una funzione che accetta tre parametri: hobbyOne, hobbyTwo, hobbyThree. 
La funzione dovrebbe restituire  un array di stringhe contenenti gli hobby.
Esporta la funzione dal file.*/

function hobby(hobbyOne, hobbyTwo, hobbyThree) {
    return ['hobbyOne', 'HobbyTwo', 'hobbyThree']
}

//export con Commonjs

//module.exports = hobby;

//export con ESM 
export default hobby;
