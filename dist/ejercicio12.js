"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.procesarPromesa = procesarPromesa;
function procesarPromesa(numero) {
    return new Promise((resolve, reject) => {
        if (numero > 0) {
            resolve(numero * 5);
        }
        else {
            reject("El número no es mayor a 0");
        }
    });
}
procesarPromesa(3)
    .then((resultado) => console.log(`Éxito en consumo: ${resultado}`))
    .catch((error) => console.error(`Error en consumo: ${error}`));
procesarPromesa(-1)
    .then((resultado) => console.log(`Éxito en consumo: ${resultado}`))
    .catch((error) => console.error(`Error en consumo: ${error}`));
