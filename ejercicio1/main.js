// Importamos la función analizarGastos del módulo gastos.js
import { analizarGastos } from './gastos.js';

// Definimos la función main que usará analizarGastos
function main() {
  // Creamos un objeto de ejemplo con varios gastos
  const gastosPersona = {
    comida: 12000,
    transporte: 8000,
    entretenimiento: 10000
  };

  // Llamamos a la función analizarGastos y obtenemos el resultado
  const resultado = analizarGastos(gastosPersona);

  // Mostramos el resultado con el formato solicitado
  console.log(
    "El total de gastos es:" + resultado.total 
    + " la categoría con mayor gasto es:" + resultado.mayor);
}

// Llamamos a la función main al final del archivo
main();

