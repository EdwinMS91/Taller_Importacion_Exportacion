import { formatearTiempo } from './formatearTiempo.js';

function main() {
  // Cantidad de segundos de ejemplo
  const segundos = 3661; // 1 hora, 1 minuto, 1 segundo

  // Llamamos la función importada
  const resultado = formatearTiempo(segundos);

  // Mostramos el resultado
  console.log("Tiempo formateado:" + resultado); 
  // Tiempo formateado: 01:01:01
}

main();