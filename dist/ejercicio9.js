"use strict";
function procesarNumero(numero, callback) {
    const multiplicado = numero * 2;
    callback(multiplicado);
}
procesarNumero(5, resultado => console.log("Resultado:", resultado)); // 10
