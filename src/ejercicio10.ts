function verificarNumero(numero: number, callback: (num: number) => void): void {
    if (numero > 0) {
        callback(numero);
    } else {
        console.error("El número es negativo");
    }
}

verificarNumero(10, num => console.log(`Número positivo: ${num}`));
verificarNumero(-5, num => {});