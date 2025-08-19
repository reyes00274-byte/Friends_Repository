function obtenerResto(N, M){

if (M === 0) {
    return "error: no se puede dividir entre cero";
}

const resto = N % M;
return resto;
}


const numero1 = 10;
divisor1 = 2;
const resultado1 = obtenerResto(numero1, divisor1);
console.log("El resto de la división de " + numero1 + " entre " + divisor1 + " es: " + resultado1);

const numero2 = 20;
divisor2 = 2;
const resultado2= obtenerResto(numero2, divisor2);
console.log("El resto de la división de " + numero2 + " entre " + divisor2 + " es: " + resultado2);

const numero3 = 15;
const divisor3 = 3;
const resultado3 = obtenerResto(numero3, divisor3);
console.log (resultado3); // salida: 0