function calcularIMC (peso, altura) {
    // Calcula el IMC
    const imc = peso / (altura * altura);


    let clasificacion;
    if (imc < 18.5) {
        clasificacion = "Bajo peso";
    } else if (imc >= 18.5 && imc < 25) {
        clasificacion = "Normal";
    } else if (imc >= 25 & imc < 30) {
        clasificacion = "Sobrepeso";
    } else {
        clasificacion = "Obesidad";
    }


    return {
        imc: imc.toFixed(2)
        ,clasificacion: clasificacion,
    };

    const persona = {
        Peso: 80, // kg
        Altura: 1.75, // m
    };

    const resultado = calcularIMC(persona.Peso, persona.Altura);
    console.log("El IMC de la persona es: " + resultado.imc);
    console.log("La clasificación del IMC es: " + resultado.clasificacion);
}
    