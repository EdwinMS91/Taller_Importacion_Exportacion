// Importamos la función numeroFaltante
import { numeroFaltante } from './faltante.js';

// Definimos la función main
function main() {
  // Array de ejemplo
  const numeros = [1, 2, 3, 4, 5, 6, 7, 9];

  // Llamamos a la función para obtener el número faltante
  const faltante = numeroFaltante(numeros);

  // Mostramos el resultado
  console.log(" El número faltante es:" + faltante);
}

// Llamamos a main al final del archivo
main();