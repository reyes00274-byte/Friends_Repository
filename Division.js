function dividirEnteros (N, M) {

    if (M === 0) {
        return "Error: no se puede dividir por cero.";
    }

    const cociente = Math.floor(resultado);

    const resto = N % M;

    return {
        resultado: resultado,
        cociente: cociente,
        resto: resto,
    };
}

const numero1 = 50
const numero2 = 5
const resultado = dividirEnteros(numero1, numero2);
console.log("El resultado de la división de " + numero1 + " entre " + numero2 + " es: " + resultado);