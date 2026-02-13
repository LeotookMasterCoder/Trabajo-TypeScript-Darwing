export function procesarPromesa(numero: number): Promise<number> {
    return new Promise((resolve, reject) => {
        if (numero > 0) {
            resolve(numero * 5);
        } else {
            reject("El número no es mayor a 0");
        }
    });
}
procesarPromesa(3)
    .then((resultado: number) => console.log(`Éxito en consumo: ${resultado}`))
    .catch((error: string) => console.error(`Error en consumo: ${error}`));

procesarPromesa(-1)
    .then((resultado: number) => console.log(`Éxito en consumo: ${resultado}`))
    .catch((error: string) => console.error(`Error en consumo: ${error}`));