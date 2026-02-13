"use strict";
function evaluarNota(nota) {
    if (nota >= 4.5) {
        console.log("Excelente");
    }
    else if (nota >= 3 && nota < 4.5) {
        console.log("Aprobado");
    }
    else {
        console.log("Reprobado");
    }
}
evaluarNota(4.7);
evaluarNota(3.5);
evaluarNota(2.8);
