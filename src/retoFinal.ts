function procesarNotas(notas: number[]): Promise<string> {
    return new Promise((resolve, reject) => {

        if (notas.length === 0) {
            reject("Error: El arreglo de notas está vacío");
            return;
        }

        const suma = notas.reduce((acumulador, notaActual) => acumulador + notaActual, 0);
        const promedio = suma / notas.length;

        if (promedio >= 3) {
            resolve(`¡Aprobado! Promedio: ${promedio.toFixed(2)}`);
        } else {
            reject(`Reprobado. Promedio: ${promedio.toFixed(2)}`);
        }
    });
}


procesarNotas([3.5, 4.0, 2.8, 3.2])
    .then(mensaje => console.log(" " + mensaje))
    .catch(error => console.error(" " + error));

procesarNotas([2.1, 2.9, 1.8])
    .then(mensaje => console.log(" " + mensaje))
    .catch(error => console.error(" " + error));

procesarNotas([])
    .then(mensaje => console.log(" " + mensaje))
    .catch(error => console.error(" " + error));

procesarNotas([4.7])
    .then(mensaje => console.log(" " + mensaje))
    .catch(error => console.error(" " + error));