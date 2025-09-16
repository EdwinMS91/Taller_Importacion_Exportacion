// Importamos la función esFinDeSemana
import { esFinDeSemana } from './finDeSemana.js';

// Definimos la función main
function main() {
  // Fecha de ejemplo
  const fecha = '2025-09-14'; // 14 de septiembre 2024 es domingo

  // Llamamos a la función para verificar
  const resultado = esFinDeSemana(fecha);

  // Mostramos el resultado
  console.log("La fecha:" + fecha + " cae en fin de semana?...=> " + resultado);
}

// Llamamos a main al final
main();