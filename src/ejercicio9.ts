function procesarNumero(numero: number, callback: (resultado: number) => void): void {
    const multiplicado = numero * 2;
    callback(multiplicado);
}

procesarNumero(5, resultado => console.log("Resultado:", resultado)); // 10