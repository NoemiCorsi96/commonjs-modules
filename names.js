/* Crea una funzione che accetta due parametri: firstName, lastName.
 La funzione dovrebbe restituire un oggetto con le proprietà firstName e lastName.
Esporta la funzione dal file. */

function names (firstName, lastName) {
    return {
        firstName: firstName,
        lastName: lastName
    };
}

//export con Commonjs

//module.exports = names;



//export con ESM
export default names;