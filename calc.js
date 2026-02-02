function calcularIMC() {
    let peso = parseFloat(document.getElementById('peso').value);
    let altura = parseFloat(document.getElementById('altura').value);
    let elementoIMC = document.getElementById('texto-imc');
    let elementoCategoria = document.getElementById('texto-categoria');

    if (isNaN(peso) || isNaN(altura)) {
        elementoCategoria.style.color = "red";
        elementoIMC.textContent = "";
        elementoCategoria.textContent = "Por favor, introduce valores válidos.";
        return;
    }

    let alturaMetros = altura / 100;
    let imc = peso / (alturaMetros * alturaMetros);
    imc = imc.toFixed(2);

    let mensaje = "";
    let color = "";

    if (imc < 18.5) {
        mensaje = "Bajo peso";
        color = "#e67e22"; 
    } else if (imc >= 18.5 && imc <= 24.9) {
        mensaje = "Peso saludable";
        color = "#27ae60"; 
    } else if (imc >= 25 && imc <= 29.9) {
        mensaje = "Sobrepeso";
        color = "#f39c12"; 
    } else {
        mensaje = "Obesidad";
        color = "#c0392b"; 
    }

    elementoIMC.textContent = `IMC: ${imc}`;
    elementoCategoria.textContent = `Categoría: ${mensaje}`;
    elementoCategoria.style.color = color;
}